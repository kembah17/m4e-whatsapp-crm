import { NextRequest, NextResponse } from 'next/server';
import { requireRole, toErrorResponse } from '@/lib/auth/account';
import { processImageForProducts } from '@/lib/import/product-ocr-processor';
import { trackAIUsage, extractTokensFromResponse } from '@/lib/ai/usage-tracker';
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit';

export const maxDuration = 60;

// Supported image formats for OCR processing
const SUPPORTED_IMAGE_MIMES = new Set([
  'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp',
  'image/bmp', 'image/tiff', 'image/heic', 'image/heif',
  'image/avif', 'image/svg+xml', 'image/x-icon',
]);

function isImageMimeSupported(mime: string): boolean {
  return SUPPORTED_IMAGE_MIMES.has(mime.toLowerCase()) || mime.toLowerCase().startsWith('image/');
}


export async function POST(req: NextRequest) {
  try {
    const rlIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const rl = checkRateLimit(`productImport:${rlIp}`, RATE_LIMITS.contactImport);
    if (!rl.success) return rateLimitResponse(rl);

    const { accountId } = await requireRole('admin');

    const body = await req.json();
    const { imageBase64, mimeType } = body;

    if (!imageBase64 || !mimeType) {
      return NextResponse.json(
        { error: 'imageBase64 and mimeType are required' },
        { status: 400 },
      );
    }
    if (!isImageMimeSupported(mimeType)) {
      return NextResponse.json(
        { error: `Unsupported image format: ${mimeType}. Supported: JPG, PNG, GIF, WebP, BMP, TIFF, HEIC, HEIF, AVIF, SVG` },
        { status: 400 },
      );
    }


    const result = await processImageForProducts({
      imageBase64,
      mimeType,
      accountId,
    });

    return NextResponse.json(result);
  } catch (err) {
    return toErrorResponse(err);
  }
}
