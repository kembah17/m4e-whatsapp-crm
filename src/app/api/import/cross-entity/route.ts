import { NextRequest, NextResponse } from 'next/server';
import { getCurrentAccount } from '@/lib/auth/account';
import { extractAllEntities } from '@/lib/import/cross-entity-extractor';
import { validateImageForOCR } from '@/lib/import/image-validator';

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { accountId } = await getCurrentAccount();

    const body = await req.json();
    const { imageBase64, mimeType } = body as {
      imageBase64?: string;
      mimeType?: string;
    };

    if (!imageBase64 || !mimeType) {
      return NextResponse.json(
        { error: 'imageBase64 and mimeType are required' },
        { status: 400 },
      );
    }

    // Validate image quality
    const validation = validateImageForOCR(imageBase64, mimeType);
    if (!validation.valid) {
      return NextResponse.json(
        {
          contacts: [],
          products: [],
          inventory: [],
          documentType: 'unknown',
          rawText: '',
          confidence: 0,
          warnings: validation.errors,
        },
        { status: 422 },
      );
    }

    const result = await extractAllEntities({
      imageBase64,
      mimeType,
      accountId,
    });

    // Merge validation warnings
    if (validation.warnings.length > 0) {
      result.warnings = [...validation.warnings, ...result.warnings];
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error('[cross-entity] error:', err);
    const message = err instanceof Error ? err.message : 'Cross-entity extraction failed';
    const status = message.includes('Unauthorized') ? 401
      : message.includes('Forbidden') ? 403
      : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
