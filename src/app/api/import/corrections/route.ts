import { NextRequest, NextResponse } from 'next/server';
import { getCurrentAccount } from '@/lib/auth/account';
import {
  trackCorrections,
  getCommonCorrections,
  type CorrectionEntityType,
} from '@/lib/import/correction-tracker';

export async function POST(req: NextRequest) {
  try {
    const { accountId } = await getCurrentAccount();

    const body = await req.json();
    const { entityType, originalItems, correctedItems, sourceType, documentType } = body as {
      entityType: CorrectionEntityType;
      originalItems: Record<string, unknown>[];
      correctedItems: Record<string, unknown>[];
      sourceType?: string;
      documentType?: string;
    };

    if (!entityType || !originalItems || !correctedItems) {
      return NextResponse.json(
        { error: 'entityType, originalItems, and correctedItems are required' },
        { status: 400 },
      );
    }

    if (!['contacts', 'products', 'inventory'].includes(entityType)) {
      return NextResponse.json(
        { error: 'entityType must be contacts, products, or inventory' },
        { status: 400 },
      );
    }

    const count = await trackCorrections(
      accountId,
      entityType,
      originalItems,
      correctedItems,
      sourceType,
      documentType,
    );

    return NextResponse.json({ saved: count });
  } catch (err) {
    console.error('[corrections] POST error:', err);
    const message = err instanceof Error ? err.message : 'Failed to save corrections';
    const status = message.includes('Unauthorized') ? 401
      : message.includes('Forbidden') ? 403
      : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { accountId } = await getCurrentAccount();

    const url = new URL(req.url);
    const entityType = url.searchParams.get('entityType') as CorrectionEntityType | null;

    if (!entityType || !['contacts', 'products', 'inventory'].includes(entityType)) {
      return NextResponse.json(
        { error: 'entityType query param required (contacts, products, or inventory)' },
        { status: 400 },
      );
    }

    const patterns = await getCommonCorrections(accountId, entityType);
    return NextResponse.json({ patterns });
  } catch (err) {
    console.error('[corrections] GET error:', err);
    const message = err instanceof Error ? err.message : 'Failed to get corrections';
    const status = message.includes('Unauthorized') ? 401
      : message.includes('Forbidden') ? 403
      : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
