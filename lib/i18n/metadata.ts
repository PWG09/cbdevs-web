import type { Metadata } from "next";
import { LOCALES, languageAlternates, localizedPath, OPEN_GRAPH_LOCALE, type Locale } from "./config";

/** Canonical URL, hreflang alternates and Open Graph locale for `path` in `locale`. */
export function localizedMetadata(locale: Locale, path: string): Pick<Metadata, "alternates" | "openGraph"> {
  const url = localizedPath(locale, path);
  return {
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      url,
      locale: OPEN_GRAPH_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OPEN_GRAPH_LOCALE[l]),
    },
  };
}
