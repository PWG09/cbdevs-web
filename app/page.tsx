import Link from "next/link";
import { SiteFooter, SiteNav } from "../components/SiteChrome";
import { WhatsappButton } from "../components/WhatsappButton";
import { BRAND, SERVICES, STEPS } from "../lib/site";

const WHATSAPP_MESSAGE = `Hola, vi su sitio y me gustaría cotizar un proyecto con ${BRAND.name}.`;

export default function Home() {
  return (
    <main>
      <SiteNav />

      <section className="hero">
        <div className="eyebrow">WEB • APPS • SOLUCIONES</div>
        <h1>
          Tu negocio merece una presencia digital que <span>trabaje por ti.</span>
        </h1>
        <p>
          En {BRAND.name} diseñamos y desarrollamos sitios web y apps modernos, rápidos y hechos a la medida, además de
          sistemas y automatizaciones para negocios que quieren crecer en línea.
        </p>
        <div className="actions">
          <Link className="button primary" href="/contacto">Cotizar mi proyecto</Link>
          <WhatsappButton message={WHATSAPP_MESSAGE} placement="home_hero" />
          <a className="button secondary" href="#servicios">Ver servicios</a>
        </div>
      </section>

      <section id="servicios" className="section" aria-labelledby="servicios-titulo">
        <div className="sectionhead">
          <span>01</span>
          <h2 id="servicios-titulo">Lo que hacemos</h2>
        </div>
        <div className="grid">
          {SERVICES.map((service) => (
            <article className="card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              {service.landing && (
                <Link className="cardlink" href={`/servicios/${service.landing}`}>
                  Ver más<span className="sr-only"> sobre {service.title.toLowerCase()}</span> →
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="proceso" className="section process" aria-labelledby="proceso-titulo">
        <div className="sectionhead">
          <span>02</span>
          <h2 id="proceso-titulo">Un proceso claro</h2>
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

      <section id="contacto" className="contact">
        <div>
          <div className="eyebrow">03 • EMPECEMOS</div>
          <h2>¿Tienes una idea?</h2>
          <p>Cuéntanos qué necesitas y nos ponemos en contacto contigo.</p>
        </div>
        <div className="actions">
          <Link className="button primary" href="/contacto">Contactar a {BRAND.shortName} →</Link>
          <WhatsappButton message={WHATSAPP_MESSAGE} placement="home_contact" label="WhatsApp" />
        </div>
      </section>

      <SiteFooter />
      <WhatsappButton message={WHATSAPP_MESSAGE} placement="home_float" variant="float" />
    </main>
  );
}
