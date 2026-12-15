import { NextRequest, NextResponse } from 'next/server';
import { requireRole, toErrorResponse } from '@/lib/auth/account';
import { parseInventoryExcel } from '@/lib/import/inventory-excel-parser';
import { IMPORT_LIMITS } from '@/lib/import/import-limits';
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  try {
    const rlIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const rl = checkRateLimit(`inventoryImport:${rlIp}`, RATE_LIMITS.contactImport);
    if (!rl.success) return rateLimitResponse(rl);

    await requireRole('admin');

    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided. Upload an .xlsx or .xls file.' },
        { status: 400 },
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = parseInventoryExcel(buffer);
    const limit = IMPORT_LIMITS.inventory.excel.perFile;
    let items = result.items;
    const originalCount = result.originalCount;
    let truncated = result.truncated;
    let warning: string | undefined;

    if (items.length > limit) {
      warning = `File contained ${originalCount.toLocaleString()} stock entries. Only the first ${limit.toLocaleString()} were imported. Please upload the remaining entries in a separate file.`;
      items = items.slice(0, limit);
      truncated = true;
    }

    return NextResponse.json({
      items,
      warnings: result.warnings,
      total: items.length,
      originalCount,
      truncated,
      ...(warning && { warning }),
      source: 'excel',
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}
