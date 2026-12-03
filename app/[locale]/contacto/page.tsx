import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguageSwitcher } from "../../../components/language-switcher";
import { isLocale, localizedPath } from "../../../lib/i18n/config";
import { getDictionary } from "../../../lib/i18n/dictionaries";
import { localizedMetadata } from "../../../lib/i18n/metadata";
import { BRAND } from "../../../lib/site";
import { ContactForm, type ContactFormCopy } from "./form";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  const localized = localizedMetadata(locale, "/contacto");
  const title = `${t.meta.contactTitle} — ${BRAND.name}`;
  return {
    title: t.meta.contactTitle,
    description: t.meta.contactDescription,
    alternates: localized.alternates,
    // Page-level openGraph/twitter replace the layout's (including the file-based share image),
    // so repeat the shared fields here.
    openGraph: {
      ...localized.openGraph,
      type: "website",
      siteName: BRAND.name,
      title,
      description: t.meta.contactDescription,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: BRAND.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t.meta.contactDescription,
      images: [{ url: "/twitter-image.png", width: 1200, height: 630, alt: BRAND.name }],
    },
  };
}

export default async function Contacto({ params }: { params: Params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const copy: ContactFormCopy = t.form;

  return (
    <main className="contactpage">
      <div className="contacttop">
        <a href={localizedPath(locale, "/")} className="back">{t.contactPage.back}</a>
        <LanguageSwitcher locale={locale} path="/contacto" label={t.nav.language} />
      </div>
      <div className="contactwrap">
        <div>
          <div className="eyebrow">{t.contactPage.eyebrow}</div>
          <h1>{t.contactPage.title}</h1>
          <p>{t.contactPage.intro}</p>
          <ol className="nextsteps">
            {t.contactPage.steps.map((step, index) => (
              <li key={step}><b>{String(index + 1).padStart(2, "0")}</b> {step}</li>
            ))}
          </ol>
        </div>
        <ContactForm locale={locale} copy={copy} />
      </div>
    </main>
  );
}
