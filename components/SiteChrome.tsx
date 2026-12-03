import Image from "next/image";
import Link from "next/link";
import { LANDINGS } from "../lib/landings";
import { BRAND } from "../lib/site";
import { ConsentSettingsLink } from "./ConsentBanner";

export function SiteNav({ links = "home" }: { links?: "home" | "landing" }) {
  return (
    <nav className="nav" aria-label="Principal">
      <Link href="/" className="brand" aria-label={`${BRAND.name} — inicio`}>
        <Image src="/logo-mark.png" alt="" width={39} height={32} priority />
        <span>{BRAND.shortName}</span>
      </Link>
      <div className="navlinks">
        {links === "home" ? (
          <>
            <a href="#servicios">Servicios</a>
            <a href="#proceso">Proceso</a>
          </>
        ) : (
          <Link href="/#servicios">Servicios</Link>
        )}
        <Link href="/contacto" className="navcta">Cotizar proyecto</Link>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} {BRAND.name} · Diseño y desarrollo web</span>
      <div className="footerlinks">
        {LANDINGS.map((landing) => (
          <Link key={landing.slug} href={`/servicios/${landing.slug}`}>{landing.name}</Link>
        ))}
        <Link href="/contacto">Contacto</Link>
        <Link href="/privacidad">Privacidad</Link>
        <ConsentSettingsLink />
      </div>
    </footer>
  );
}
