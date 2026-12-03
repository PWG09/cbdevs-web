// Locale configuration and detection. Pure module (no framework imports) so it runs
// in middleware (Edge), server components and `node --test`.

export const LOCALES = ["es", "en", "pt", "fr"] as const;
export type Locale = (typeof LOCALES)[number];

/** Spanish lives at the unprefixed URLs ("/", "/contacto"); other locales are prefixed ("/en/contacto"). */
export const DEFAULT_LOCALE: Locale = "es";

/** Locale used when the browser asks only for languages the site does not offer. */
export const INTERNATIONAL_LOCALE: Locale = "en";

/** Remembers a language the visitor picked explicitly with the language switcher. */
export const LOCALE_COOKIE = "cbdevs_locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Query parameter the language switcher uses to record an explicit choice. */
export const LOCALE_QUERY_PARAM = "lang";

export const LOCALE_NAMES: Record<Locale, string> = {
  es: "Español",
  en: "English",
  pt: "Português",
  fr: "Français",
};

export const OPEN_GRAPH_LOCALE: Record<Locale, string> = {
  es: "es_MX",
  en: "en_US",
  pt: "pt_BR",
  fr: "fr_FR",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/**
 * Country (ISO 3166-1 alpha-2, as sent by Vercel in `x-vercel-ip-country`) → site locale.
 * Only used when the browser's own language preferences match no site locale.
 */
const COUNTRY_LOCALE: Record<string, Locale> = Object.fromEntries([
  ...["MX", "ES", "AR", "CO", "CL", "PE", "VE", "EC", "GT", "CU", "BO", "DO", "HN", "PY", "SV", "NI", "CR", "PA", "UY", "PR", "GQ"].map(
    (c) => [c, "es" as Locale],
  ),
  ...["BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL"].map((c) => [c, "pt" as Locale]),
  ...["FR", "MC", "LU", "SN", "CI", "CM", "ML", "BF", "NE", "TG", "BJ", "GA", "CG", "CD", "MG", "HT", "GN", "BI", "RW", "DJ", "TD", "CF", "KM"].map(
    (c) => [c, "fr" as Locale],
  ),
]);

export function localeForCountry(country: string | null | undefined): Locale | null {
  if (!country) return null;
  return COUNTRY_LOCALE[country.trim().toUpperCase()] ?? null;
}

/** Parses an Accept-Language header into language tags ordered by preference (q > 0 only). */
export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return [];
  return header
    .slice(0, 512)
    .split(",")
    .map((part, index) => {
      const [rawTag, ...params] = part.trim().split(";");
      let q = 1;
      for (const param of params) {
        const [key, value] = param.trim().split("=");
        if (key === "q") {
          const parsed = Number(value);
          q = Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), 1) : 0;
        }
      }
      return { tag: (rawTag || "").trim().toLowerCase(), q, index };
    })
    .filter((entry) => entry.tag && entry.tag !== "*" && entry.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index)
    .map((entry) => entry.tag);
}

/** First site locale whose language matches the visitor's ordered preferences. */
export function matchAcceptLanguage(header: string | null | undefined): Locale | null {
  for (const tag of parseAcceptLanguage(header)) {
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }
  return null;
}

/**
 * Decides which language to show a visitor who opened an unprefixed URL.
 *
 * 1. A language they chose with the switcher (cookie) always wins.
 * 2. Otherwise the browser's language preferences (what the visitor actually reads).
 * 3. If the browser only lists languages we do not offer, the country they browse from.
 * 4. If that is not mapped either, English as the international fallback.
 *
 * Requests with no Accept-Language at all (search-engine crawlers, scripts) keep the
 * default locale so crawlers always index the Spanish pages at their canonical URLs.
 */
export function pickLocale(input: {
  cookie?: string | null;
  acceptLanguage?: string | null;
  country?: string | null;
}): Locale {
  if (isLocale(input.cookie)) return input.cookie;
  if (!input.acceptLanguage || !parseAcceptLanguage(input.acceptLanguage).length) return DEFAULT_LOCALE;
  return matchAcceptLanguage(input.acceptLanguage) ?? localeForCountry(input.country) ?? INTERNATIONAL_LOCALE;
}

/** Splits "/en/contacto" into { locale: "en", path: "/contacto" }; unprefixed paths have locale null. */
export function splitLocalePath(pathname: string): { locale: Locale | null; path: string } {
  const match = /^\/([a-z]{2})(?=\/|$)(.*)$/.exec(pathname);
  if (match && isLocale(match[1])) return { locale: match[1], path: match[2] || "/" };
  return { locale: null, path: pathname || "/" };
}

/** Public URL path of `path` (always starting with "/") in `locale`. */
export function localizedPath(locale: Locale, path: string = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** hreflang map for metadata/sitemaps: every locale plus x-default (the auto-detecting URL). */
export function languageAlternates(path: string = "/"): Record<string, string> {
  const out: Record<string, string> = {};
  for (const locale of LOCALES) out[locale] = localizedPath(locale, path);
  out["x-default"] = localizedPath(DEFAULT_LOCALE, path);
  return out;
}
