import type { MetadataRoute } from "next";
import { LOCALES, languageAlternates, localizedPath } from "../lib/i18n/config";
import { SITE_URL } from "../lib/site";

const PAGES = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/contacto", changeFrequency: "yearly", priority: 0.8 },
] as const;

const absolute = (path: string) => `${SITE_URL}${path}`;

// One entry per page and language, each listing every translation (hreflang) for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(page.path)).map(([lang, path]) => [lang, absolute(path)]),
    );
    return LOCALES.map((locale) => ({
      url: absolute(localizedPath(locale, page.path)),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: { languages },
    }));
  });
}
