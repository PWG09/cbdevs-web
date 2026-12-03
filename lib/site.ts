import { DICTIONARIES } from "./i18n/dictionaries.ts";

/** Canonical public origin. Override with NEXT_PUBLIC_SITE_URL (e.g. on Preview deployments). */
export const SITE_URL = (() => {
  const fallback = "https://cbdevstudio.com";
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || fallback);
    return url.protocol === "https:" || url.hostname === "localhost" ? url.origin : fallback;
  } catch {
    return fallback;
  }
})();

/**
 * Full business name plus the short name shown in the logo. Other spellings people may search for
 * are listed as alternates so search engines connect them to the same business.
 */
export const BRAND = {
  name: "CB Dev Studio",
  shortName: "CBDEVS",
  alternateNames: ["CBDEVS", "cbdevstudio", "CB Devs", "C.B.devs"],
} as const;

// Spanish (default locale) copy, kept here for callers that are not locale-aware.
// Every locale's copy lives in lib/i18n/dictionaries.ts.
export const SITE_TITLE = DICTIONARIES.es.meta.title;

export const SITE_DESCRIPTION = DICTIONARIES.es.meta.description;

export const SERVICES = DICTIONARIES.es.services;
