/**
 * Branded HTML email wrapper.
 *
 * Provides two wrappers:
 * 1. buildBrandedHtml()       – for platform-level emails (M4E → client/user)
 * 2. buildClientBrandedHtml() – for client-to-customer emails (client → customer)
 *
 * Both use inline CSS for maximum email client compatibility.
 * M4E brand colors: #1B1F3B (indigo), #C9A84C (gold).
 */

// Marker comment injected into wrapped HTML so callers can detect
// whether content has already been wrapped (prevents double-wrapping).
export const BRANDED_WRAPPER_MARKER = '<!-- m4e-branded-wrapper -->'

export interface BrandedHtmlParams {
  /** The inner HTML content to wrap */
  innerHtml: string
  /** Business name shown in header */
  businessName: string
  /** Optional logo URL for the header */
  logoUrl: string | null
  /** Optional custom footer text */
  footerText?: string
}

export interface ClientBrandedHtmlParams {
  /** The inner HTML content to wrap */
  innerHtml: string
  /** Client business name shown in header */
  businessName: string
  /** Optional logo URL for the header */
  logoUrl: string | null
}

/**
 * Build a branded HTML email for platform-level emails.
 * Footer says "Sent by {businessName} via Marketing4Effect".
 */
export function buildBrandedHtml(params: BrandedHtmlParams): string {
  const { innerHtml, businessName, logoUrl, footerText } = params

  const headerContent = logoUrl
    ? `<img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(businessName)}" style="max-height:48px;max-width:200px;display:block;margin:0 auto 8px;" />
       <h1 style="color:#C9A84C;margin:0;font-size:22px;text-align:center;">${escapeHtml(businessName)}</h1>`
    : `<h1 style="color:#C9A84C;margin:0;font-size:22px;text-align:center;">${escapeHtml(businessName)}</h1>`

  const footer = footerText
    || `Sent by ${escapeHtml(businessName)} via <a href="https://marketing4effect.com" style="color:#C9A84C;text-decoration:none;">Marketing4Effect</a>`

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f4f4f7;font-family:Arial,Helvetica,sans-serif;">
${BRANDED_WRAPPER_MARKER}
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f7;padding:32px 16px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.1);">
      <!-- Header -->
      <tr><td style="background:#1B1F3B;padding:28px 32px;text-align:center;">
        ${headerContent}
      </td></tr>
      <!-- Body -->
      <tr><td style="padding:32px;color:#333333;font-size:15px;line-height:1.6;">
        ${innerHtml}
      </td></tr>
      <!-- Footer -->
      <tr><td style="background:#f9fafb;padding:20px 32px;border-top:1px solid #e5e7eb;text-align:center;">
        <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.5;">
          ${footer}
        </p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`
}

/**
 * Build a branded HTML email for client-to-customer emails.
 * Footer says "Sent by {businessName}" (no M4E mention).
 */
export function buildClientBrandedHtml(params: ClientBrandedHtmlParams): string {
  const { innerHtml, businessName, logoUrl } = params

  const headerContent = logoUrl
    ? `<img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(businessName)}" style="max-height:48px;max-width:200px;display:block;margin:0 auto 8px;" />
       <h1 style="color:#C9A84C;margin:0;font-size:22px;text-align:center;">${escapeHtml(businessName)}</h1>`
    : `<h1 style="color:#C9A84C;margin:0;font-size:22px;text-align:center;">${escapeHtml(businessName)}</h1>`

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f4f4f7;font-family:Arial,Helvetica,sans-serif;">
${BRANDED_WRAPPER_MARKER}
<table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f7;padding:32px 16px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.1);">
      <!-- Header -->
      <tr><td style="background:#1B1F3B;padding:28px 32px;text-align:center;">
        ${headerContent}
      </td></tr>
      <!-- Body -->
      <tr><td style="padding:32px;color:#333333;font-size:15px;line-height:1.6;">
        ${innerHtml}
      </td></tr>
      <!-- Footer -->
      <tr><td style="background:#f9fafb;padding:20px 32px;border-top:1px solid #e5e7eb;text-align:center;">
        <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.5;">
          Sent by ${escapeHtml(businessName)} &bull; Reply to this email to get in touch
        </p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`
}

/**
 * Check if HTML content already contains the branded wrapper.
 */
export function isAlreadyWrapped(html: string): boolean {
  return html.includes(BRANDED_WRAPPER_MARKER)
}

/** Simple HTML entity escaping for dynamic values in templates. */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
