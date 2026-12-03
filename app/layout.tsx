import type { Metadata, Viewport } from "next";
import { BRAND, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "../lib/site";
import { buildStructuredData, serializeJsonLd } from "../lib/structured-data";
import { AttributionCapture } from "../components/AttributionCapture";
import { ConsentBanner } from "../components/ConsentBanner";
import { Tracking } from "../components/Tracking";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: BRAND.name,
  title: { default: SITE_TITLE, template: `%s — ${BRAND.name}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "/",
    siteName: BRAND.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#09090b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <script
          type="application/ld+json"
          // JSON-LD is data, not executable script; serializeJsonLd escapes "<" so it cannot break out of the tag.
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildStructuredData()) }}
        />
        {/* Placed before the page so the ad click is stored before any form reads it. */}
        <AttributionCapture />
        <Tracking />
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
