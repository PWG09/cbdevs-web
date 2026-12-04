import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageSwitcher } from "../../components/language-switcher";
import { isLocale, localizedPath } from "../../lib/i18n/config";
import { getDictionary } from "../../lib/i18n/dictionaries";
import { BRAND } from "../../lib/site";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const contactHref = localizedPath(locale, "/contacto");

  return (
    <main>
      <header className="nav">
        <Link href={localizedPath(locale, "/")} className="brand" aria-label={`${BRAND.name} — ${t.nav.homeLabel}`}>
          <Image src="/logo-mark.png" alt="" width={39} height={32} priority />
          <span>{BRAND.shortName}</span>
        </Link>
        <div className="navend">
          <nav className="navlinks" aria-label={t.nav.label}>
            <a href="#servicios">{t.nav.services}</a>
            <a href="#proceso">{t.nav.process}</a>
            <a href="#contacto">{t.nav.contact}</a>
          </nav>
          <LanguageSwitcher locale={locale} path="/" label={t.nav.language} />
        </div>
      </header>

      <section className="hero">
        <div className="eyebrow">{t.home.eyebrow}</div>
        <h1>
          {t.home.titleStart} <span>{t.home.titleHighlight}</span>
        </h1>
        <p>
          {t.home.introPrefix} {BRAND.name} {t.home.intro}
        </p>
        <div className="actions">
          <Link className="button primary" href={contactHref}>{t.home.ctaPrimary}</Link>
          <a className="button secondary" href="#servicios">{t.home.ctaSecondary}</a>
        </div>
      </section>

      <section id="servicios" className="section" aria-labelledby="servicios-titulo">
        <div className="sectionhead">
          <span>01</span>
          <h2 id="servicios-titulo">{t.home.servicesTitle}</h2>
        </div>
        <div className="grid">
          {t.services.map((service) => (
            <article className="card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="proceso" className="section process" aria-labelledby="proceso-titulo">
        <div className="sectionhead">
          <span>02</span>
          <h2 id="proceso-titulo">{t.home.processTitle}</h2>
        </div>
        <div className="steps">
          {t.home.steps.map((step, index) => (
            <div className="step" key={step.title}>
              <b>{String(index + 1).padStart(2, "0")}</b>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contacto" className="contact">
        <div>
          <div className="eyebrow">{t.home.contactEyebrow}</div>
          <h2>{t.home.contactTitle}</h2>
          <p>{t.home.contactText}</p>
        </div>
        <Link className="button primary" href={contactHref}>{t.home.contactCta} {BRAND.shortName} →</Link>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} {BRAND.name} · {t.home.footerTagline}</span>
        <Link href={contactHref}>{t.nav.contact}</Link>
      </footer>
    </main>
  );
}
