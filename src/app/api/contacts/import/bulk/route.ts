import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { checkRateLimit, rateLimitResponse, RATE_LIMITS } from '@/lib/rate-limit';
import { IMPORT_LIMITS } from '@/lib/import/import-limits';

interface BulkContact {
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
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
    const { contacts: rawContacts, updateContacts: rawUpdateContacts, tagName } = body as {
      contacts: BulkContact[];
      updateContacts?: BulkContact[];
      tagName?: string;
    };

    if (!Array.isArray(rawContacts) || rawContacts.length === 0) {
      return NextResponse.json(
        { error: 'contacts array is required and must not be empty' },
        { status: 400 },
      );
    }

    // Enforce bulk import limit
    const limit = IMPORT_LIMITS.session.maxContactsPerSession;
    const originalCount = rawContacts.length;
    let truncated = false;
    let warning: string | undefined;
    let contacts = rawContacts;

    if (contacts.length > limit) {
      warning = `Request contained ${originalCount.toLocaleString()} contacts. Only the first ${limit.toLocaleString()} were processed. Please submit the remaining contacts in a separate request.`;
      contacts = contacts.slice(0, limit);
      truncated = true;
    }

    const accountId = profile.account_id;
    const userId = user.id;

    let imported = 0;
    let updated = 0;
    let duplicates = 0;
    let failed = 0;
    const importedContactIds: string[] = [];
    const errors: { row: number; identifier: string; reason: string }[] = [];

    // Process contacts one by one to handle duplicates gracefully
    for (let idx = 0; idx < contacts.length; idx++) {
      const c = contacts[idx];
      if (!c.phone || c.phone.trim().length === 0) {
        failed++;
        errors.push({ row: idx + 1, identifier: c.name || '(no name)', reason: 'Missing phone number' });
        continue;
      }

      const phone = c.phone.trim();
      const phoneDigits = phone.replace(/\D/g, '');

      // Check for existing contact with same normalized phone in this account
      const { data: existing } = await supabase
        .from('contacts')
        .select('id')
        .eq('account_id', accountId)
        .eq('phone_normalized', phoneDigits)
        .limit(1)
        .maybeSingle();

      if (existing) {
        duplicates++;
        continue;
      }

      // Insert new contact
      const { data: inserted, error: insertErr } = await supabase
        .from('contacts')
        .insert({
          user_id: userId,
          account_id: accountId,
          phone,
          name: c.name?.trim() || null,
          email: c.email?.trim() || null,
          company: null,
          avatar_url: null,
        })
        .select('id')
        .single();

      if (insertErr) {
        // Handle unique constraint violation as duplicate
        if (
          insertErr.code === '23505' ||
          insertErr.message?.includes('unique') ||
          insertErr.message?.includes('duplicate')
        ) {
          duplicates++;
        } else {
          console.error('[bulk-import] insert error:', insertErr);
          failed++;
          errors.push({ row: idx + 1, identifier: c.name || phone, reason: insertErr.message || 'Insert failed' });
        }
        continue;
      }

      imported++;
      if (inserted?.id) {
        importedContactIds.push(inserted.id);
      }
    }

    // Handle update contacts if provided
    const updateList = Array.isArray(rawUpdateContacts) ? rawUpdateContacts : [];
    const updatedContactIds: string[] = [];

    for (const c of updateList) {
      if (!c.phone || c.phone.trim().length === 0) {
        failed++;
        continue;
      }

      const phone = c.phone.trim();
      const phoneDigits = phone.replace(/\D/g, '');

      // Find existing contact by normalized phone
      const { data: existing } = await supabase
        .from('contacts')
        .select('id')
        .eq('account_id', accountId)
        .eq('phone_normalized', phoneDigits)
        .limit(1)
        .maybeSingle();

      if (!existing) {
        // No existing contact found, skip
        failed++;
        continue;
      }

      // Build update payload with only non-empty fields
      const updatePayload: Record<string, string | null> = {};
      if (c.name?.trim()) updatePayload.name = c.name.trim();
      if (c.email?.trim()) updatePayload.email = c.email.trim();
      if (c.phone?.trim()) updatePayload.phone = c.phone.trim();

      if (Object.keys(updatePayload).length === 0) {
        // Nothing to update
        duplicates++;
        continue;
      }

      const { error: updateErr } = await supabase
        .from('contacts')
        .update(updatePayload)
        .eq('id', existing.id);

      if (updateErr) {
        console.error('[bulk-import] update error:', updateErr);
        failed++;
        continue;
      }

      updated++;
      updatedContactIds.push(existing.id);
    }

    // Combine all contact IDs for tag assignment
    const allContactIds = [...importedContactIds, ...updatedContactIds];

    // Handle tag assignment if tagName provided
    if (tagName && tagName.trim() && allContactIds.length > 0) {
      const trimmedTag = tagName.trim();

      // Find or create tag
      let tagId: string | null = null;

      const { data: existingTag } = await supabase
        .from('tags')
        .select('id')
        .eq('account_id', accountId)
        .ilike('name', trimmedTag)
        .limit(1)
        .maybeSingle();

      if (existingTag) {
        tagId = existingTag.id;
      } else {
        const { data: newTag } = await supabase
          .from('tags')
          .insert({
            user_id: userId,
            account_id: accountId,
            name: trimmedTag,
            color: '#f59e0b', // amber for import tags
          })
          .select('id')
          .single();

        tagId = newTag?.id ?? null;
      }

      // Assign tag to all imported and updated contacts
      if (tagId) {
        const tagAssignments = allContactIds.map((contactId) => ({
          contact_id: contactId,
          tag_id: tagId!,
        }));

        // Insert in batches of 100
        for (let i = 0; i < tagAssignments.length; i += 100) {
          const batch = tagAssignments.slice(i, i + 100);
          await supabase.from('contact_tags').insert(batch).throwOnError();
        }
      }
    }

    // Record import history (with both old and new column names for compatibility)
    await supabase.from('import_history').insert({
      account_id: accountId,
      source: 'csv',
      entity_type: 'contacts',
      source_type: 'csv',
      total_records: contacts.length,
      imported,
      duplicates,
      failed,
      items_imported: imported,
      items_updated: updated,
      items_failed: failed,
      items_duplicate: duplicates,
      import_tag: tagName?.trim() || null,
      status: 'completed',
      metadata: {
        tag: tagName?.trim() || null,
        imported_by: userId,
        updated,
      },
    });

    return NextResponse.json({ imported, updated, duplicates, failed, errors, originalCount, truncated, ...(warning && { warning }) });
  } catch (err) {
    console.error('[bulk-import] error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Bulk import failed' },
      { status: 500 },
    );
  }
}
