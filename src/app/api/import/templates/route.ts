import { NextRequest, NextResponse } from 'next/server';
import { getCurrentAccount } from '@/lib/auth/account';

export async function GET(req: NextRequest) {
  try {
    const { accountId, supabase } = await getCurrentAccount();

    const url = new URL(req.url);
    const entityType = url.searchParams.get('entityType');

    let query = supabase
      .from('import_templates')
      .select('*')
      .eq('account_id', accountId)
      .order('last_used_at', { ascending: false, nullsFirst: false });

    if (entityType) {
      query = query.eq('entity_type', entityType);
    }

    const { data, error } = await query;

    if (error) {
      console.error('[templates] GET error:', error);
      return NextResponse.json({ error: 'Failed to fetch templates' }, { status: 500 });
    }

    return NextResponse.json({ templates: data || [] });
  } catch (err) {
    console.error('[templates] GET error:', err);
    const message = err instanceof Error ? err.message : 'Failed to fetch templates';
    const status = message.includes('Unauthorized') ? 401
      : message.includes('Forbidden') ? 403
      : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { accountId, supabase } = await getCurrentAccount();

    const body = await req.json();
    const { name, entityType, sourceType, columnMapping, defaultTags, confidenceThreshold, autoSkipDuplicates, notes } = body as {
      name: string;
      entityType: string;
      sourceType: string;
      columnMapping?: Record<string, string>;
      defaultTags?: string[];
      confidenceThreshold?: number;
      autoSkipDuplicates?: boolean;
      notes?: string;
    };

    if (!name || !entityType || !sourceType) {
      return NextResponse.json(
        { error: 'name, entityType, and sourceType are required' },
        { status: 400 },
      );
    }

    if (!['contacts', 'products', 'inventory'].includes(entityType)) {
      return NextResponse.json(
        { error: 'entityType must be contacts, products, or inventory' },
        { status: 400 },
      );
    }

    const { data, error } = await supabase
      .from('import_templates')
      .insert({
        account_id: accountId,
        name,
        entity_type: entityType,
        source_type: sourceType,
        column_mapping: columnMapping || {},
        default_tags: defaultTags || [],
        confidence_threshold: confidenceThreshold ?? 0.5,
        auto_skip_duplicates: autoSkipDuplicates ?? false,
        notes: notes || null,
      })
      .select()
      .single();

    if (error) {
      console.error('[templates] POST error:', error);
      return NextResponse.json({ error: 'Failed to create template' }, { status: 500 });
    }

    return NextResponse.json({ template: data }, { status: 201 });
  } catch (err) {
    console.error('[templates] POST error:', err);
    const message = err instanceof Error ? err.message : 'Failed to create template';
    const status = message.includes('Unauthorized') ? 401
      : message.includes('Forbidden') ? 403
      : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { accountId, supabase } = await getCurrentAccount();

    const body = await req.json();
    const { id, ...updates } = body as {
      id: string;
      name?: string;
      notes?: string;
      columnMapping?: Record<string, string>;
      defaultTags?: string[];
      confidenceThreshold?: number;
      autoSkipDuplicates?: boolean;
      incrementUseCount?: boolean;
    };

    if (!id) {
      return NextResponse.json({ error: 'id is required' }, { status: 400 });
    }

    const updateData: Record<string, unknown> = { updated_at: new Date().toISOString() };

    if (updates.name !== undefined) updateData.name = updates.name;
    if (updates.notes !== undefined) updateData.notes = updates.notes;
    if (updates.columnMapping !== undefined) updateData.column_mapping = updates.columnMapping;
    if (updates.defaultTags !== undefined) updateData.default_tags = updates.defaultTags;
    if (updates.confidenceThreshold !== undefined) updateData.confidence_threshold = updates.confidenceThreshold;
    if (updates.autoSkipDuplicates !== undefined) updateData.auto_skip_duplicates = updates.autoSkipDuplicates;

    if (updates.incrementUseCount) {
      updateData.last_used_at = new Date().toISOString();
      // We'll increment use_count via RPC or a separate query
    }

    const { data, error } = await supabase
      .from('import_templates')
      .update(updateData)
      .eq('id', id)
      .eq('account_id', accountId)
      .select()
      .single();

    if (error) {
      console.error('[templates] PATCH error:', error);
      return NextResponse.json({ error: 'Failed to update template' }, { status: 500 });
    }

    // Increment use_count separately if needed
    if (updates.incrementUseCount && data) {
      await supabase.rpc('increment_counter', {
        row_id: id,
        table_name: 'import_templates',
        column_name: 'use_count',
      }).then(() => {}).catch(() => {
        // Fallback: just update directly
        supabase
          .from('import_templates')
          .update({ use_count: (data.use_count || 0) + 1 })
          .eq('id', id)
          .eq('account_id', accountId)
          .then(() => {});
      });
    }

    return NextResponse.json({ template: data });
  } catch (err) {
    console.error('[templates] PATCH error:', err);
    const message = err instanceof Error ? err.message : 'Failed to update template';
    const status = message.includes('Unauthorized') ? 401
      : message.includes('Forbidden') ? 403
      : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { accountId, supabase } = await getCurrentAccount();

    const url = new URL(req.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'id query param is required' }, { status: 400 });
    }

    const { error } = await supabase
      .from('import_templates')
      .delete()
      .eq('id', id)
      .eq('account_id', accountId);

    if (error) {
      console.error('[templates] DELETE error:', error);
      return NextResponse.json({ error: 'Failed to delete template' }, { status: 500 });
    }

    return NextResponse.json({ deleted: true });
  } catch (err) {
    console.error('[templates] DELETE error:', err);
    const message = err instanceof Error ? err.message : 'Failed to delete template';
    const status = message.includes('Unauthorized') ? 401
      : message.includes('Forbidden') ? 403
      : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
