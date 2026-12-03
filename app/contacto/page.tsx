import type { Metadata } from "next";
import { WhatsappButton } from "../../components/WhatsappButton";
import { findLanding } from "../../lib/landings";
import { ContactForm } from "./form";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Cuéntanos sobre tu proyecto y te contactamos para conocer los detalles.",
  alternates: { canonical: "/contacto" },
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Contacto({ searchParams }: Props) {
  const servicio = (await searchParams).servicio;
  // Only known landing slugs preselect a service; anything else is ignored.
  const landing = findLanding(typeof servicio === "string" ? servicio : null);

  return (
    <main className="contactpage">
      <a href="/" className="back">← CB Dev Studio</a>
      <div className="contactwrap">
        <div>
          <div className="eyebrow">HABLEMOS</div>
          <h1>Cuéntanos sobre tu proyecto.</h1>
          <p>Déjanos tus datos y una breve descripción. Te contactaremos para conocer los detalles.</p>
          <ol className="nextsteps">
            <li><b>01</b> Revisamos tu mensaje.</li>
            <li><b>02</b> Te contactamos por el medio que nos dejes.</li>
            <li><b>03</b> Agendamos una llamada y te enviamos una propuesta.</li>
          </ol>
          <div className="contactalt">
            <WhatsappButton
              message={landing ? `Hola, me interesa ${landing.name.toLowerCase()} para mi negocio.` : "Hola, me gustaría cotizar un proyecto."}
              placement="contact_page"
              label="¿Prefieres WhatsApp? Escríbenos"
            />
          </div>
        </div>
        <ContactForm defaultService={landing?.formService ?? ""} />
      </div>
    </main>
  );
}
