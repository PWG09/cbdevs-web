// Conversion events for Google (GA4 + Ads) and Meta. Browser-only.
// No personal data (name, email, phone, message) is ever sent to ad platforms.
// Calls are no-ops when a tag is not configured; Google tags respect Consent Mode,
// and the Meta pixel only exists after the visitor accepts.

import { MARKETING } from "./marketing-config";

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    fbq?: Fbq;
  }
}

function gtag(...args: unknown[]) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") window.gtag(...args);
}

function fbq(...args: unknown[]) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") window.fbq(...args);
}

/** A contact form was accepted by the server. */
export function trackLead(details: { service?: string | null; budget?: string | null }) {
  const params = {
    form: "contacto",
    ...(details.service ? { service: details.service } : {}),
    ...(details.budget ? { budget_range: details.budget } : {}),
  };
  gtag("event", "generate_lead", params);
  if (MARKETING.adsId && MARKETING.adsLeadLabel) {
    gtag("event", "conversion", { send_to: `${MARKETING.adsId}/${MARKETING.adsLeadLabel}` });
  }
  fbq("track", "Lead", details.service ? { content_name: details.service } : {});
}

/** A visitor opened a WhatsApp chat with the studio. */
export function trackWhatsappClick(placement: string) {
  gtag("event", "contact", { method: "whatsapp", placement });
  if (MARKETING.adsId && MARKETING.adsWhatsappLabel) {
    gtag("event", "conversion", { send_to: `${MARKETING.adsId}/${MARKETING.adsWhatsappLabel}` });
  }
  fbq("track", "Contact", { content_name: "whatsapp" });
}
