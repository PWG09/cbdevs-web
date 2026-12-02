import type { Metadata, Viewport } from "next";
import { SITE_URL } from "../lib/site";
import "./globals.css";

const description = "Sitios web y soluciones digitales profesionales para negocios.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "CBDEVS — Desarrollo web para negocios", template: "%s — C.B.devs" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "/",
    siteName: "C.B.devs",
    title: "CBDEVS — Desarrollo web para negocios",
    description,
  },
  twitter: { card: "summary", title: "CBDEVS — Desarrollo web para negocios", description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
