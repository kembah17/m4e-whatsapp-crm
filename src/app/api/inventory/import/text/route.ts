import { NextRequest, NextResponse } from 'next/server';
import { requireRole, toErrorResponse } from '@/lib/auth/account';
import { processTextForInventory } from '@/lib/import/inventory-ocr-processor';
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  try {
    const rlIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const rl = checkRateLimit(`inventoryImport:${rlIp}`, RATE_LIMITS.contactImport);
    if (!rl.success) return rateLimitResponse(rl);

    const { accountId } = await requireRole('admin');

    const body = await req.json();
    const { content } = body;

    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: 'content (string) is required' },
        { status: 400 },
      );
    }

    if (content.length > 100_000) {
      return NextResponse.json(
        { error: 'Text content too large. Maximum 100,000 characters.' },
        { status: 400 },
      );
    }

    const result = await processTextForInventory(content, accountId);

    return NextResponse.json({
      ...result,
      source: 'text',
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}
