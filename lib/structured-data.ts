import { DEFAULT_LOCALE, LOCALES, type Locale } from "./i18n/config.ts";
import { getDictionary } from "./i18n/dictionaries.ts";
import { BRAND, SITE_URL } from "./site.ts";

/**
 * schema.org data for search engines. Only facts the site itself states are included:
 * no address, phone or ratings until the business provides real ones.
 */
export function buildStructuredData(locale: Locale = DEFAULT_LOCALE) {
  const t = getDictionary(locale);
  const orgId = `${SITE_URL}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: BRAND.name,
        alternateName: BRAND.alternateNames,
        url: `${SITE_URL}/`,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-512.png`, width: 512, height: 512 },
        description: t.meta.description,
        knowsLanguage: [...LOCALES],
        makesOffer: t.services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.title, description: service.description },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: BRAND.name,
        alternateName: BRAND.alternateNames,
        // One site, published in several languages; this copy is in `locale`.
        inLanguage: locale,
        publisher: { "@id": orgId },
      },
    ],
  };
}

/** Serialises JSON-LD safely for an inline <script>: no `<` can close the tag early. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
