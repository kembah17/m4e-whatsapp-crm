import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { processImageForContacts } from '@/lib/import/ocr-processor';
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
    const rl = checkRateLimit(`contactImport:${rlIp}`, RATE_LIMITS.contactImport);
    if (!rl.success) return rateLimitResponse(rl);

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get account_id from profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('account_id')
      .eq('user_id', user.id)
      .single();

    if (!profile?.account_id) {
      return NextResponse.json(
        { error: 'No account found' },
        { status: 403 },
      );
    }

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
          contacts: [],
          rawText: '',
          confidence: 0,
          warnings: validation.errors,
          validation: validation.metadata,
        },
        { status: 422 },
      );
    }

    const result = await processImageForContacts({
      imageBase64,
      mimeType,
      accountId: profile.account_id,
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
    console.error('[ocr-import] error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'OCR processing failed' },
      { status: 500 },
    );
  }
}
