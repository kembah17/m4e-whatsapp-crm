/**
 * Analytics event tracking utility for Marketing4Effect
 * Tracks key conversion events via GA4 gtag
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/** Track a custom GA4 event */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params)
  }
}

// Pre-built conversion events

/** User starts the WhatsApp Leakage Audit */
export function trackAuditStart(industry?: string) {
  trackEvent('audit_start', {
    event_category: 'engagement',
    event_label: industry || 'unknown',
  })
}

/** User completes the audit and sees results */
export function trackAuditComplete(industry: string, totalLeakage: number) {
  trackEvent('audit_complete', {
    event_category: 'conversion',
    event_label: industry,
    value: totalLeakage,
  })
}

/** User submits lead capture form (name, phone, business) */
export function trackLeadCapture(source: string) {
  trackEvent('lead_capture', {
    event_category: 'conversion',
    event_label: source,
  })
}

/** User downloads the audit report PDF */
export function trackPDFDownload(reportType: string) {
  trackEvent('pdf_download', {
    event_category: 'conversion',
    event_label: reportType,
  })
}

/** User clicks WhatsApp CTA */
export function trackWhatsAppClick(page: string) {
  trackEvent('whatsapp_click', {
    event_category: 'engagement',
    event_label: page,
  })
}

/** User clicks any CTA button */
export function trackCTAClick(ctaText: string, page: string) {
  trackEvent('cta_click', {
    event_category: 'engagement',
    event_label: `${ctaText} | ${page}`,
  })
}

/** User opens the chat widget */
export function trackChatOpen() {
  trackEvent('chat_open', {
    event_category: 'engagement',
  })
}

/** User reads a blog article */
export function trackBlogRead(articleSlug: string) {
  trackEvent('blog_read', {
    event_category: 'content',
    event_label: articleSlug,
  })
}

/** User views a package page */
export function trackPackageView(packageName: string) {
  trackEvent('package_view', {
    event_category: 'interest',
    event_label: packageName,
  })
}

/** User views the pricing page */
export function trackPricingView() {
  trackEvent('pricing_view', {
    event_category: 'interest',
  })
}
