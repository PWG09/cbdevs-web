import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteNav } from "../../../components/SiteChrome";
import { WhatsappButton } from "../../../components/WhatsappButton";
import { findLanding, LANDINGS } from "../../../lib/landings";
import { BRAND, STEPS } from "../../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDINGS.map((landing) => ({ slug: landing.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const landing = findLanding((await params).slug);
  if (!landing) return {};
  const path = `/servicios/${landing.slug}`;
  return {
    title: landing.metaTitle,
    description: landing.metaDescription,
    alternates: { canonical: path },
    openGraph: { url: path, title: `${landing.metaTitle} — ${BRAND.name}`, description: landing.metaDescription },
  };
}

export default async function ServiceLanding({ params }: Props) {
  const landing = findLanding((await params).slug);
  if (!landing) notFound();

  const contactHref = `/contacto?servicio=${landing.slug}`;
  const whatsappMessage = `Hola, me interesa ${landing.name.toLowerCase()} para mi negocio. ¿Me pueden dar más información?`;

  return (
    <main>
      <SiteNav links="landing" />

      <section className="hero hero-landing">
        <div className="eyebrow">{landing.eyebrow}</div>
        <h1>
          {landing.headline} <span>{landing.highlight}</span>
        </h1>
        <p>{landing.intro}</p>
        <div className="actions">
          <Link className="button primary" href={contactHref}>Cotizar mi proyecto</Link>
          <WhatsappButton message={whatsappMessage} placement={`landing_${landing.slug}_hero`} />
        </div>
      </section>

      <section className="section" aria-labelledby="incluye-titulo">
        <div className="sectionhead">
          <span>01</span>
          <h2 id="incluye-titulo">Qué incluye</h2>
        </div>
        <ul className="checklist">
          {landing.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="idealfor"><b>Ideal para:</b> {landing.idealFor}</p>
      </section>

      <section className="section process" aria-labelledby="proceso-titulo">
        <div className="sectionhead">
          <span>02</span>
          <h2 id="proceso-titulo">Cómo trabajamos</h2>
        </div>
        <div className="steps">
          {STEPS.map(([n, t, d]) => (
            <div className="step" key={n}>
              <b>{n}</b>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contact">
        <div>
          <div className="eyebrow">03 • EMPECEMOS</div>
          <h2>Cuéntanos de tu proyecto.</h2>
          <p>Te respondemos para conocer los detalles y prepararte una propuesta.</p>
        </div>
        <div className="actions">
          <Link className="button primary" href={contactHref}>Solicitar cotización →</Link>
          <WhatsappButton message={whatsappMessage} placement={`landing_${landing.slug}_contact`} label="WhatsApp" />
        </div>
      </section>

      <SiteFooter />
      <WhatsappButton message={whatsappMessage} placement={`landing_${landing.slug}_float`} variant="float" />
    </main>
  );
}
