import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { isLocale, LOCALES } from "../../lib/i18n/config";
import { getDictionary } from "../../lib/i18n/dictionaries";
import { localizedMetadata } from "../../lib/i18n/metadata";
import { BRAND, SITE_URL } from "../../lib/site";
import { buildStructuredData, serializeJsonLd } from "../../lib/structured-data";
import "../globals.css";

type Params = Promise<{ locale: string }>;

// Every language is prerendered. Unknown locales never reach this segment in practice (the
// middleware rewrites unprefixed paths to /es/…), and the isLocale check below 404s them anyway.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  const localized = localizedMetadata(locale, "/");
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: BRAND.name,
    title: { default: t.meta.title, template: `%s — ${BRAND.name}` },
    description: t.meta.description,
    alternates: localized.alternates,
    openGraph: {
      ...localized.openGraph,
      type: "website",
      siteName: BRAND.name,
      title: t.meta.title,
      description: t.meta.description,
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#09090b" };

export default async function RootLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Params }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale}>
      <body>
        <script
          type="application/ld+json"
          // JSON-LD is data, not executable script; serializeJsonLd escapes "<" so it cannot break out of the tag.
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildStructuredData(locale)) }}
        />
        {children}
      </body>
    </html>
  );
}
