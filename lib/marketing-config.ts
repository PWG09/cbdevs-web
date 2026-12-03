// Public marketing configuration read from NEXT_PUBLIC_* variables.
// Every ID is validated against its expected shape; anything else is treated as unset,
// so a typo disables a tag instead of injecting arbitrary text into an inline script.
// Pure module: the env object is passed in so it can be unit-tested.

export type MarketingEnv = {
  NEXT_PUBLIC_GA_MEASUREMENT_ID?: string;
  NEXT_PUBLIC_GOOGLE_ADS_ID?: string;
  NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL?: string;
  NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL?: string;
  NEXT_PUBLIC_META_PIXEL_ID?: string;
  NEXT_PUBLIC_WHATSAPP_NUMBER?: string;
};

export type MarketingConfig = {
  gaId: string | null;
  adsId: string | null;
  adsLeadLabel: string | null;
  adsWhatsappLabel: string | null;
  metaPixelId: string | null;
  whatsappNumber: string | null;
};

const GA_ID = /^G-[A-Z0-9]{4,20}$/;
const ADS_ID = /^AW-\d{6,15}$/;
const ADS_LABEL = /^[A-Za-z0-9_-]{4,64}$/;
const META_PIXEL = /^\d{8,20}$/;

function match(value: string | undefined, pattern: RegExp): string | null {
  const v = (value || "").trim();
  return pattern.test(v) ? v : null;
}

/**
 * International number for wa.me (digits only). A 10-digit number without a country code
 * is treated as Mexican (52), matching the CBDEVS Admin convention.
 */
export function normalizeWhatsappNumber(value: string | undefined): string | null {
  const trimmed = (value || "").trim();
  if (!trimmed || !/^[0-9+()\-.\s]+$/.test(trimmed)) return null;
  let digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  else if (!trimmed.startsWith("+") && digits.length === 10) digits = `52${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

export function readMarketingConfig(env: MarketingEnv): MarketingConfig {
  const adsId = match(env.NEXT_PUBLIC_GOOGLE_ADS_ID, ADS_ID);
  return {
    gaId: match(env.NEXT_PUBLIC_GA_MEASUREMENT_ID, GA_ID),
    adsId,
    // A conversion label is meaningless without its account ID.
    adsLeadLabel: adsId ? match(env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL, ADS_LABEL) : null,
    adsWhatsappLabel: adsId ? match(env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL, ADS_LABEL) : null,
    metaPixelId: match(env.NEXT_PUBLIC_META_PIXEL_ID, META_PIXEL),
    whatsappNumber: normalizeWhatsappNumber(env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  };
}

export function hasTracking(config: MarketingConfig): boolean {
  return !!(config.gaId || config.adsId || config.metaPixelId);
}

/** wa.me link with a prefilled message. */
export function whatsappUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// Next.js inlines NEXT_PUBLIC_* only when each variable is referenced literally.
export const MARKETING = readMarketingConfig({
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  NEXT_PUBLIC_GOOGLE_ADS_ID: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL,
  NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL: process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL,
  NEXT_PUBLIC_META_PIXEL_ID: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
});
