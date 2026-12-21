import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { sendTransactionalEmail } from '@/lib/email/brevo-api'
import { logEmailActivity } from '@/lib/email/activity-logger'
import { checkFrequencyCap, recordMessageSent } from '@/lib/campaigns/frequency-cap'
import { decrypt } from '@/lib/whatsapp/encryption'
import { buildClientBrandedHtml, BRANDED_WRAPPER_MARKER } from '@/lib/email/branded-wrapper'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
)

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      account_id,
      name,
      template_id,
      subject,
      html_body,
      text_body,
      segment_id,
      scheduled_at,
    } = body as {
      account_id: string
      name: string
      template_id?: string
      subject: string
      html_body: string
      text_body?: string
      segment_id?: string
      scheduled_at?: string
    }

    if (!account_id || !name || !subject || !html_body) {
      return NextResponse.json(
        { error: 'Missing required fields: account_id, name, subject, html_body' },
        { status: 400 },
      )
    }

    // Get email config for sender info + API key (use correct column names)
    const { data: emailConfig } = await supabaseAdmin
      .from('email_config')
      .select('sender_name, sender_email, api_key, daily_limit, status')
      .eq('account_id', account_id)
      .single()

    if (!emailConfig || emailConfig.status !== 'connected') {
      return NextResponse.json(
        { error: 'Email (Brevo) not configured or disconnected for this account' },
        { status: 400 },
      )
    }

    if (!emailConfig.sender_email) {
      return NextResponse.json(
        { error: 'No sender email configured — set up email in Settings' },
        { status: 400 },
      )
    }

    const fromName = emailConfig.sender_name || 'Business'
    const fromEmail = emailConfig.sender_email
    const dailyLimit = emailConfig.daily_limit || 300

    // Use the per-account encrypted API key
    let apiKey: string
    try {
      apiKey = decrypt(emailConfig.api_key)
    } catch {
      return NextResponse.json(
        { error: 'Failed to decrypt email API key — reconfigure in Settings' },
        { status: 500 },
      )
    }

    // Fetch account info for logo and business name
    const { data: account } = await supabaseAdmin
      .from('accounts')
      .select('name, logo_url, business_email')
      .eq('id', account_id)
      .maybeSingle()

    const businessName = account?.name || fromName
    const logoUrl = account?.logo_url || null
    const bizEmail = account?.business_email?.trim() || undefined

    // Build contact query
    let contactQuery = supabaseAdmin
      .from('contacts')
      .select('id, name, email, phone, tags, custom_fields')
      .eq('account_id', account_id)
      .not('email', 'is', null)

    // Apply segment filter if provided
    if (segment_id) {
      const { data: segment } = await supabaseAdmin
        .from('segments')
        .select('filter_criteria')
        .eq('id', segment_id)
        .single()
      if (segment?.filter_criteria) {
        const criteria = segment.filter_criteria as Record<string, unknown>
        if (criteria.tags && Array.isArray(criteria.tags)) {
          contactQuery = contactQuery.contains('tags', criteria.tags as string[])
        }
      }
    }

    const { data: contacts, error: contactError } = await contactQuery
    if (contactError) throw contactError

    if (!contacts || contacts.length === 0) {
      return NextResponse.json(
        { error: 'No contacts with email addresses found' },
        { status: 400 },
      )
    }

    // Respect daily limit
    const recipients = contacts.slice(0, dailyLimit)

    // Create broadcast record
    const { data: broadcast, error: broadcastError } = await supabaseAdmin
      .from('broadcasts')
      .insert({
        account_id,
        name,
        template_name: template_id || 'custom_email',
        template_language: 'en',
        channel: 'email',
        status: scheduled_at ? 'scheduled' : 'sending',
        total_recipients: recipients.length,
        sent_count: 0,
        delivered_count: 0,
        read_count: 0,
        replied_count: 0,
        failed_count: 0,
        scheduled_at: scheduled_at || null,
        email_subject: subject,
        email_html_body: html_body,
      })
      .select()
      .single()

    if (broadcastError) throw broadcastError

    if (scheduled_at) {
      return NextResponse.json({
        broadcast,
        message: `Email broadcast scheduled for ${scheduled_at}`,
        recipient_count: recipients.length,
      })
    }

    // Pre-compute logo HTML for variable injection
    const logoHtml = logoUrl
      ? `<img src="${logoUrl}" alt="${businessName}" style="max-height: 48px; max-width: 200px; display: block; margin: 0 auto 8px;" />`
      : ''

    // Send emails in batches
    let sentCount = 0
    let failedCount = 0
    let skippedCount = 0
    const BATCH_SIZE = 10

    for (let i = 0; i < recipients.length; i += BATCH_SIZE) {
      const batch = recipients.slice(i, i + BATCH_SIZE)
      const promises = batch.map(async (contact) => {
        try {
          // Replace variables
          let personalizedHtml = html_body
          let personalizedSubject = subject
          const vars: Record<string, string> = {
            name: contact.name || 'Valued Customer',
            email: contact.email || '',
            phone: contact.phone || '',
            business_name: businessName,
            business_logo_html: logoHtml,
          }
          for (const [key, val] of Object.entries(vars)) {
            const pattern = new RegExp(`\{\{${key}\}\}`, 'gi')
            personalizedHtml = personalizedHtml.replace(pattern, val)
            personalizedSubject = personalizedSubject.replace(pattern, val)
          }

          // Wrap with branded HTML if not already wrapped
          if (!personalizedHtml.includes(BRANDED_WRAPPER_MARKER)) {
            personalizedHtml = buildClientBrandedHtml({
              innerHtml: personalizedHtml,
              businessName,
              logoUrl,
            })
          }

          // Frequency capping — skip contacts that exceed weekly limits
          const freqCap = await checkFrequencyCap(account_id, contact.id, 'email')
          if (!freqCap.allowed) {
            skippedCount++
            return // skip this contact
          }

          const result = await sendTransactionalEmail({
            apiKey,
            senderName: fromName,
            senderEmail: fromEmail,
            toEmail: contact.email!,
            toName: contact.name || undefined,
            subject: personalizedSubject,
            htmlContent: personalizedHtml,
            textContent: text_body || undefined,
            // Use business_email as reply-to so customer replies go to the client
            ...(bizEmail ? { replyTo: { email: bizEmail } } : {}),
          })

          await logEmailActivity({
            accountId: account_id,
            contactId: contact.id,
            brevoMessageId: result.messageId,
            recipientEmail: contact.email!,
            recipientName: contact.name || undefined,
            subject: personalizedSubject,
            source: 'broadcast',
            status: 'sent',
          })
          sentCount++
          void recordMessageSent(account_id, contact.id, 'email', 'broadcast')
        } catch {
          failedCount++
          await logEmailActivity({
            accountId: account_id,
            contactId: contact.id,
            recipientEmail: contact.email || 'unknown',
            subject,
            source: 'broadcast',
            status: 'failed',
          }).catch(() => {})
        }
      })
      await Promise.all(promises)
    }

    // Update broadcast counts
    await supabaseAdmin
      .from('broadcasts')
      .update({
        status: 'completed',
        sent_count: sentCount,
        failed_count: failedCount,
      })
      .eq('id', broadcast.id)

    // Increment template usage
    if (template_id) {
      const { error: tmplErr } = await supabaseAdmin
        .from('email_templates')
        .update({ usage_count: sentCount, last_used_at: new Date().toISOString() })
        .eq('id', template_id)
      if (tmplErr) console.warn('Template usage update failed:', tmplErr.message)
    }

    return NextResponse.json({
      broadcast: { ...broadcast, status: 'completed', sent_count: sentCount, failed_count: failedCount },
      message: `Email broadcast complete: ${sentCount} sent, ${failedCount} failed, ${skippedCount} skipped (frequency cap)`,
      recipient_count: recipients.length,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to send email broadcast'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
