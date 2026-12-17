import { NextRequest, NextResponse } from 'next/server';
import { getCurrentAccount } from '@/lib/auth/account';
import {
  classifyDocument,
  type ClassificationResult,
} from '@/lib/import/document-classifier';

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { accountId } = await getCurrentAccount();

    const body = await req.json();
    const { imageBase64, mimeType, text, headers } = body as {
      imageBase64?: string;
      mimeType?: string;
      text?: string;
      headers?: string[];
    };

    if (!imageBase64 && !text && (!headers || headers.length === 0)) {
      return NextResponse.json(
        { error: 'Provide imageBase64+mimeType, text, or headers for classification' },
        { status: 400 },
      );
    }

    const result: ClassificationResult = await classifyDocument({
      imageBase64,
      mimeType,
      text,
      headers,
      accountId,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error('[classify] error:', err);
    const message = err instanceof Error ? err.message : 'Classification failed';
    const status = message.includes('Unauthorized') ? 401
      : message.includes('Forbidden') ? 403
      : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
