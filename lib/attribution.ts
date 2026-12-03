// Ad attribution: which campaign, ad click or referring site brought a visitor.
// Pure module (no framework or DOM imports) so it runs in the browser, on the server
// and under `node --test`. The browser keeps the latest touch in localStorage so it
// survives navigation from the landing page to /contacto; the server re-sanitizes it.

export const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

// Ad-click identifiers. Google Ads and Meta use them to match a lead back to the click,
// including for offline conversion uploads.
export const CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid", "fbclid"] as const;

export const ATTRIBUTION_KEYS = [...CAMPAIGN_KEYS, ...CLICK_ID_KEYS, "landing_page", "referrer"] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

export type StoredAttribution = { v: 1; savedAt: number; data: Attribution };

export const STORAGE_KEY = "cbdevs_attribution";
// Google Ads accepts offline conversions up to 90 days after the click.
export const ATTRIBUTION_TTL_MS = 90 * 24 * 60 * 60 * 1000;

const MAX_TEXT = 120;
const MAX_CLICK_ID = 200;
const MAX_PATH = 200;
// Click IDs are URL-safe tokens; anything else is dropped rather than stored.
const CLICK_ID = /^[A-Za-z0-9._~-]+$/;
// Strip C0/C1 control characters.
const CONTROL = /[\u0000-\u001F\u007F-\u009F]/g;

function oneLine(value: unknown): string {
  return typeof value === "string" ? value.replace(CONTROL, " ").replace(/\s+/g, " ").trim() : "";
}

function cleanPath(value: unknown): string {
  const raw = oneLine(value);
  // Only same-site paths: "/x", never "//host" or a full URL. Query and hash can carry personal data.
  if (!raw.startsWith("/") || raw.startsWith("//")) return "";
  const path = raw.split(/[?#]/)[0];
  return path.length <= MAX_PATH ? path : "";
}

function cleanReferrerHost(value: unknown): string {
  const raw = oneLine(value);
  if (!raw) return "";
  // Accept a bare host (already reduced in the browser) or a full URL (reduced here).
  if (/^[a-z0-9.-]+$/i.test(raw)) return raw.toLowerCase().slice(0, MAX_TEXT);
  try {
    return new URL(raw).hostname.toLowerCase().slice(0, MAX_TEXT);
  } catch {
    return "";
  }
}

/** Keeps only known keys, each normalized and length-limited. Safe to call on untrusted input. */
export function sanitizeAttribution(value: unknown): Attribution {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const source = value as Record<string, unknown>;
  const out: Attribution = {};
  for (const key of CAMPAIGN_KEYS) {
    const v = oneLine(source[key]).slice(0, MAX_TEXT);
    if (v) out[key] = v;
  }
  for (const key of CLICK_ID_KEYS) {
    const v = oneLine(source[key]);
    if (v && v.length <= MAX_CLICK_ID && CLICK_ID.test(v)) out[key] = v;
  }
  const landing = cleanPath(source.landing_page);
  if (landing) out.landing_page = landing;
  const referrer = cleanReferrerHost(source.referrer);
  if (referrer) out.referrer = referrer;
  return out;
}

function hasCampaignData(data: Attribution): boolean {
  return [...CAMPAIGN_KEYS, ...CLICK_ID_KEYS].some((key) => !!data[key]);
}

/**
 * Reads the attribution carried by one page view. Returns null for direct or internal
 * visits, which must not overwrite an earlier ad click.
 */
export function touchFromLocation(href: string, referrer: string): Attribution | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const raw: Record<string, string> = { landing_page: url.pathname };
  for (const key of [...CAMPAIGN_KEYS, ...CLICK_ID_KEYS]) {
    const value = url.searchParams.get(key);
    if (value) raw[key] = value;
  }
  let externalReferrer = "";
  if (referrer) {
    try {
      const host = new URL(referrer).hostname.toLowerCase();
      if (host && host !== url.hostname.toLowerCase()) externalReferrer = host;
    } catch {
      // Ignore malformed referrers.
    }
  }
  if (externalReferrer) raw.referrer = externalReferrer;
  const data = sanitizeAttribution(raw);
  return hasCampaignData(data) || data.referrer ? data : null;
}

/** Parses what was saved in localStorage; expired or malformed entries count as nothing. */
export function readStored(raw: string | null, now: number): StoredAttribution | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<StoredAttribution>;
    if (parsed?.v !== 1 || typeof parsed.savedAt !== "number" || !Number.isFinite(parsed.savedAt)) return null;
    if (parsed.savedAt > now || now - parsed.savedAt > ATTRIBUTION_TTL_MS) return null;
    const data = sanitizeAttribution(parsed.data);
    return Object.keys(data).length ? { v: 1, savedAt: parsed.savedAt, data } : null;
  } catch {
    return null;
  }
}

/**
 * Last paid/campaign touch wins. A plain referral (e.g. organic Google) is kept only when
 * nothing is stored, so a later organic revisit does not erase the ad click that started it.
 * Returns null when storage should stay as it is.
 */
export function nextStored(current: StoredAttribution | null, touch: Attribution | null, now: number): StoredAttribution | null {
  if (!touch) return null;
  if (hasCampaignData(touch) || !current) return { v: 1, savedAt: now, data: touch };
  return null;
}
