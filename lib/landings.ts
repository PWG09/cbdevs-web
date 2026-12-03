// Service landing pages, one per ad group, so each ad lands on a page that matches its promise.
// Copy only describes what the studio offers; no prices, timelines or results are promised.

import type { SERVICE_OPTIONS } from "./inquiry.ts";

export type Landing = {
  slug: string;
  /** Short name used in navigation, cards and WhatsApp messages. */
  name: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  intro: string;
  includes: readonly string[];
  idealFor: string;
  /** Value preselected in the contact form. */
  formService: (typeof SERVICE_OPTIONS)[number];
};

export const LANDINGS: readonly Landing[] = [
  {
    slug: "sitios-web",
    name: "Sitios web",
    metaTitle: "Diseño de páginas web para negocios",
    metaDescription:
      "Sitios web profesionales, rápidos y adaptados a celular, hechos a la medida de tu negocio para que quien te encuentre te contacte.",
    eyebrow: "SITIOS WEB PARA NEGOCIOS",
    headline: "Un sitio web que convierte visitas en",
    highlight: "clientes.",
    intro:
      "Diseñamos y desarrollamos tu sitio a la medida: rápido, adaptado a celular y pensado para que quien te encuentre en Google o en redes sociales te escriba.",
    includes: [
      "Diseño a la medida de tu marca, no una plantilla genérica.",
      "Se ve y funciona bien en celular, tablet y computadora.",
      "Carga rápida y bases de SEO para que te encuentren en Google.",
      "Formulario de contacto y WhatsApp para recibir clientes.",
      "Mantenimiento y soporte después del lanzamiento, si lo necesitas.",
    ],
    idealFor:
      "Negocios locales, profesionistas y empresas que necesitan su primer sitio o quieren renovar uno que ya no les trae clientes.",
    formService: "Sitio Web",
  },
  {
    slug: "sistemas-a-medida",
    name: "Sistemas a la medida",
    metaTitle: "Sistemas y aplicaciones web a la medida",
    metaDescription:
      "Paneles, portales para clientes, cotizadores y herramientas internas hechas a la medida de cómo trabaja tu negocio.",
    eyebrow: "APLICACIONES Y SISTEMAS",
    headline: "Software hecho a la medida de",
    highlight: "cómo trabajas.",
    intro:
      "Cuando las hojas de cálculo y las apps genéricas ya no alcanzan, construimos la herramienta que tu equipo y tus clientes necesitan.",
    includes: [
      "Paneles con la información de tu negocio en un solo lugar.",
      "Portales para clientes, cotizadores y herramientas internas.",
      "Usuarios con permisos por rol y datos protegidos.",
      "Conexión con pagos, correo y los sistemas que ya usas.",
      "Mejoras y soporte continuo después del lanzamiento.",
    ],
    idealFor:
      "Empresas que dependen de procesos manuales, hojas de cálculo o varias apps que no se comunican entre sí.",
    formService: "Aplicación Web",
  },
  {
    slug: "automatizacion",
    name: "Automatización",
    metaTitle: "Automatización de procesos para negocios",
    metaDescription:
      "Conectamos formularios, pagos, datos y procesos para que tu equipo dedique menos tiempo a tareas manuales.",
    eyebrow: "AUTOMATIZACIÓN",
    headline: "Menos captura manual,",
    highlight: "más tiempo para vender.",
    intro:
      "Conectamos tus formularios, pagos, datos y procesos para que la información llegue sola a donde tiene que llegar.",
    includes: [
      "Formularios que llegan directo a tu equipo o a tu CRM.",
      "Pagos en línea conectados a tus registros.",
      "Reportes que se actualizan sin copiar y pegar.",
      "Avisos automáticos cuando algo necesita atención.",
      "Menos pasos manuales y menos errores de captura.",
    ],
    idealFor: "Equipos que repiten las mismas tareas todos los días o pasan datos a mano de un sistema a otro.",
    formService: "Software Personalizado/Automatización",
  },
];

export function findLanding(slug: string | undefined | null): Landing | undefined {
  return LANDINGS.find((landing) => landing.slug === slug);
}
