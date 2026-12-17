import { NextRequest, NextResponse } from 'next/server';
import { requireRole, toErrorResponse } from '@/lib/auth/account';
import { processImageForInventory } from '@/lib/import/inventory-ocr-processor';
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit';
import { validateImageForOCR } from '@/lib/import/image-validator';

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
    const rl = checkRateLimit(`inventoryImport:${rlIp}`, RATE_LIMITS.contactImport);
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


    // Validate image quality before sending to AI
    const validation = validateImageForOCR(imageBase64, mimeType);
    if (!validation.valid) {
      return NextResponse.json(
        {
          items: [],
          rawText: '',
          confidence: 0,
          warnings: validation.errors,
          validation: validation.metadata,
        },
        { status: 422 },
      );
    }

    const result = await processImageForInventory({
      imageBase64,
      mimeType,
      accountId,
    });

    // Merge validation warnings into result
    if (validation.warnings.length > 0) {
      result.warnings = [...validation.warnings, ...result.warnings];
    }

    return NextResponse.json({
      ...result,
      validation: validation.metadata,
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}
