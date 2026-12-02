import Image from "next/image";
import Link from "next/link";
import { BRAND, SERVICES } from "../lib/site";

const STEPS = [
  ["01", "Entendemos", "Conocemos tu negocio, tus objetivos y lo que necesitas lograr en línea."],
  ["02", "Construimos", "Diseñamos y desarrollamos una solución enfocada en resultados."],
  ["03", "Lanzamos", "Probamos, optimizamos y dejamos todo listo para que tus clientes te encuentren."],
] as const;

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Principal">
        <Link href="/" className="brand" aria-label={`${BRAND.name} — inicio`}>
          <Image src="/logo-mark.png" alt="" width={39} height={32} priority />
          <span>{BRAND.shortName}</span>
        </Link>
        <div className="navlinks">
          <a href="#servicios">Servicios</a>
          <a href="#proceso">Proceso</a>
          <a href="#contacto">Contacto</a>
        </div>
      </nav>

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
          <Link className="button primary" href="/contacto">Quiero mi sitio</Link>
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
        <Link className="button primary" href="/contacto">Contactar a {BRAND.shortName} →</Link>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} {BRAND.name} · Diseño y desarrollo web</span>
        <Link href="/contacto">Contacto</Link>
      </footer>
    </main>
  );
}
