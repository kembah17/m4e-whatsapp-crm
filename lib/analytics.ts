// Analytics tracking helper for GA4
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || ''

export const trackEvent = (eventName: string, params?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, params)
  }
}

export const trackFormSubmit = (formType: string, sourcePage: string) => {
  trackEvent('form_submit', { form_type: formType, source_page: sourcePage })
}

export const trackCTAClick = (ctaText: string, ctaLocation: string) => {
  trackEvent('cta_click', { cta_text: ctaText, cta_location: ctaLocation })
}

export const trackWhatsAppClick = (sourcePage: string) => {
  trackEvent('whatsapp_click', { source_page: sourcePage })
}
