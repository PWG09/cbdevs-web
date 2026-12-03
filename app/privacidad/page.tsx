import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteNav } from "../../components/SiteChrome";
import { BRAND } from "../../lib/site";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: `Qué datos recaba ${BRAND.name} en este sitio, para qué los usa y cómo puedes ejercer tus derechos.`,
  alternates: { canonical: "/privacidad" },
};

// Describes what this site's code actually collects. Review with legal counsel before relying on it
// as the full notice required by Mexican data-protection law (it must also name the responsible
// party's legal identity and domicile).
export default function Privacidad() {
  return (
    <main>
      <SiteNav links="landing" />
      <article className="legal">
        <div className="eyebrow">AVISO DE PRIVACIDAD</div>
        <h1>Cómo usamos tus datos</h1>

        <h2>Responsable</h2>
        <p>
          {BRAND.name} es responsable del tratamiento de los datos personales que nos compartes a través de este sitio.
        </p>

        <h2>Datos que recabamos</h2>
        <ul>
          <li>
            <b>Formulario de contacto:</b> nombre, email y, si los proporcionas, teléfono, empresa, servicio de interés,
            presupuesto estimado y el mensaje que escribas.
          </li>
          <li>
            <b>Origen de tu visita:</b> la campaña o anuncio que te trajo (parámetros UTM e identificadores de clic de
            Google o Meta), la primera página que visitaste y el dominio del sitio desde el que llegaste. Se guardan en
            tu navegador hasta por 90 días y se envían junto con el formulario si nos escribes.
          </li>
          <li>
            <b>Seguridad:</b> una huella cifrada e irreversible de tu dirección IP, para limitar envíos abusivos. No
            guardamos la IP.
          </li>
          <li>
            <b>Cookies de publicidad y medición:</b> solo si las aceptas, usamos Google Analytics, Google Ads y el píxel
            de Meta para saber qué anuncios funcionan. Si las rechazas, no se guardan cookies de publicidad; Google puede
            recibir señales sin cookies ni identificadores para medir resultados de forma agregada.
          </li>
        </ul>

        <h2>Para qué los usamos</h2>
        <ul>
          <li>Responder tu solicitud, preparar una propuesta y darle seguimiento por email, teléfono o WhatsApp.</li>
          <li>Saber qué campañas y canales nos traen clientes, para invertir mejor en publicidad.</li>
          <li>Proteger el sitio contra spam y abuso.</li>
        </ul>
        <p>No vendemos tus datos. No enviamos tu nombre, email, teléfono ni mensaje a Google o Meta.</p>

        <h2>Con quién se comparten</h2>
        <p>
          Con los proveedores que alojan el sitio y la base de datos donde se guardan las solicitudes, y, si aceptas las
          cookies, con Google y Meta para la medición descrita arriba.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Puedes pedir acceso, corrección o eliminación de tus datos, u oponerte a su uso, escribiéndonos desde la página
          de <Link href="/contacto">contacto</Link>. Puedes cambiar tu decisión sobre cookies en cualquier momento desde
          el enlace «Cookies» al pie de la página.
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}
