/** Canonical public origin. Override with NEXT_PUBLIC_SITE_URL (e.g. on Preview deployments). */
export const SITE_URL = (() => {
  const fallback = "https://cbdevstudio.com";
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || fallback);
    return url.protocol === "https:" || url.hostname === "localhost" ? url.origin : fallback;
  } catch {
    return fallback;
  }
})();

/**
 * Full business name plus the short name shown in the logo. Other spellings people may search for
 * are listed as alternates so search engines connect them to the same business.
 */
export const BRAND = {
  name: "CB Dev Studio",
  shortName: "CBDEVS",
  alternateNames: ["CBDEVS", "cbdevstudio", "CB Devs", "C.B.devs"],
} as const;

export const SITE_TITLE = "CB Dev Studio (CBDEVS) — Diseño y desarrollo web, apps y soluciones para negocios";

export const SITE_DESCRIPTION =
  "Diseñamos y desarrollamos sitios web, apps, sistemas a la medida y automatizaciones para negocios que quieren crecer en línea.";

export const SERVICES = [
  {
    title: "Sitios web",
    landing: "sitios-web",
    description:
      "Páginas web profesionales, rápidas y adaptadas a celular, pensadas para que tus visitantes te encuentren y se conviertan en clientes.",
  },
  {
    title: "Sistemas personalizados",
    landing: "sistemas-a-medida",
    description:
      "Herramientas internas, paneles y plataformas hechas a la medida de cómo trabaja tu negocio.",
  },
  {
    title: "Automatización",
    landing: "automatizacion",
    description:
      "Conectamos formularios, pagos, datos y procesos para que dediques menos tiempo a tareas manuales.",
  },
  {
    title: "Mantenimiento",
    landing: null,
    description:
      "Mejoras, seguridad, rendimiento y soporte continuo después del lanzamiento de tu sitio.",
  },
] as const;

export const STEPS = [
  ["01", "Entendemos", "Conocemos tu negocio, tus objetivos y lo que necesitas lograr en línea."],
  ["02", "Construimos", "Diseñamos y desarrollamos una solución enfocada en resultados."],
  ["03", "Lanzamos", "Probamos, optimizamos y dejamos todo listo para que tus clientes te encuentren."],
] as const;
