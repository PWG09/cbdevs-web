// Visitor's choice about advertising/analytics cookies, kept in localStorage.
// Pure parsing helpers plus thin browser wrappers.

export type ConsentChoice = "granted" | "denied";

export const CONSENT_KEY = "cbdevs_consent";
export const CONSENT_EVENT = "cbdevs:consent";
export const CONSENT_OPEN_EVENT = "cbdevs:consent-open";
// Ask again after a year.
export const CONSENT_TTL_MS = 365 * 24 * 60 * 60 * 1000;

export function parseConsent(raw: string | null, now: number): ConsentChoice | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { v?: unknown; choice?: unknown; at?: unknown };
    if (parsed.v !== 1 || (parsed.choice !== "granted" && parsed.choice !== "denied")) return null;
    if (typeof parsed.at !== "number" || parsed.at > now || now - parsed.at > CONSENT_TTL_MS) return null;
    return parsed.choice;
  } catch {
    return null;
  }
}

export function readConsent(): ConsentChoice | null {
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_KEY), Date.now());
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: 1, choice, at: Date.now() }));
  } catch {
    // If storage is blocked the choice still applies for this page view.
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_EVENT, { detail: choice }));
}
