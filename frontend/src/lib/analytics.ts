export const GA4_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID || "";
export const GTM_ID = import.meta.env.VITE_GTM_CONTAINER_ID || "";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  if (window.gtag) {
    window.gtag("event", eventName, params);
  }
  if (window.dataLayer) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

export function trackWhatsAppClick(context: string) {
  trackEvent("whatsapp_click", { context });
}

export function trackFormSubmission(formType: string, subject?: string) {
  trackEvent("form_submission", { form_type: formType, subject: subject || "" });
}

export function trackDemoRequest(productName: string) {
  trackEvent("demo_request", { product_name: productName });
}
