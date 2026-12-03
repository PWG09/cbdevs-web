// Validation and normalization for public website inquiries.
// Pure module (no framework imports) so it can be unit-tested with `node --test`.
// The database function cbdevs_submit_inquiry re-validates everything server-side.

import { DEFAULT_LOCALE, isLocale, type Locale } from "./i18n/config.ts";

export const SERVICE_OPTIONS = [
  "Sitio Web",
  "Aplicación Web",
  "Software Personalizado/Automatización",
  "Otro",
] as const;

export const BUDGET_OPTIONS = [
  { value: "lt_10k", label: "Menos de $10,000 MXN" },
  { value: "10k_30k", label: "$10,000 – $30,000 MXN" },
  { value: "30k_80k", label: "$30,000 – $80,000 MXN" },
  { value: "gt_80k", label: "Más de $80,000 MXN" },
  { value: "unknown", label: "Aún no lo sé" },
] as const;

export const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "referrer"] as const;

// Submissions faster than this after the form rendered are treated as automated.
export const MIN_FILL_MS = 2500;

export type InquiryField = "name" | "email" | "phone" | "company" | "service" | "budget" | "message" | "consent";

export type InquiryInput = {
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  serviceInterest: string | null;
  budgetRange: string | null;
  message: string;
  attribution: Record<string, string>;
};

export type ParseResult =
  | { kind: "valid"; data: InquiryInput }
  | { kind: "invalid"; fieldErrors: Partial<Record<InquiryField, string>> }
  | { kind: "bot" };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[0-9+()\-.\s]{7,40}$/;
// Strip C0/C1 control characters except tab/newline (kept for multi-line messages).
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g;

function text(value: unknown): string {
  return typeof value === "string" ? value.replace(CONTROL, "").trim() : "";
}

function oneLine(value: unknown): string {
  return text(value).replace(/\s+/g, " ");
}

function cleanAttribution(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const source = value as Record<string, unknown>;
  const out: Record<string, string> = {};
  for (const key of ATTRIBUTION_KEYS) {
    const raw = oneLine(source[key]);
    if (!raw) continue;
    if (key === "referrer") {
      // Keep only the referring host; full URLs can carry personal data.
      try {
        const host = new URL(raw).hostname.toLowerCase();
        if (host) out.referrer = host.slice(0, 120);
      } catch {
        // Ignore malformed referrers.
      }
      continue;
    }
    out[key] = raw.slice(0, 120);
  }
  return out;
}

type FieldMessages = Record<"name" | "email" | "phone" | "company" | "option" | "messageShort" | "messageLong" | "consent", string>;

// Field errors are shown next to the inputs, so they use the visitor's language.
const FIELD_MESSAGES: Record<Locale, FieldMessages> = {
  es: {
    name: "Escribe tu nombre (2 a 100 caracteres).",
    email: "Escribe un email válido.",
    phone: "Usa solo números, espacios y + ( ) -.",
    company: "Máximo 160 caracteres.",
    option: "Selecciona una opción de la lista.",
    messageShort: "Cuéntanos un poco más (mínimo 10 caracteres).",
    messageLong: "Máximo 3000 caracteres.",
    consent: "Necesitamos tu autorización para contactarte.",
  },
  en: {
    name: "Enter your name (2 to 100 characters).",
    email: "Enter a valid email address.",
    phone: "Use only numbers, spaces and + ( ) -.",
    company: "160 characters maximum.",
    option: "Choose an option from the list.",
    messageShort: "Tell us a bit more (at least 10 characters).",
    messageLong: "3000 characters maximum.",
    consent: "We need your permission to contact you.",
  },
  pt: {
    name: "Digite seu nome (2 a 100 caracteres).",
    email: "Digite um e-mail válido.",
    phone: "Use apenas números, espaços e + ( ) -.",
    company: "Máximo de 160 caracteres.",
    option: "Selecione uma opção da lista.",
    messageShort: "Conte-nos um pouco mais (mínimo de 10 caracteres).",
    messageLong: "Máximo de 3000 caracteres.",
    consent: "Precisamos da sua autorização para entrar em contato.",
  },
  fr: {
    name: "Saisissez votre nom (2 à 100 caractères).",
    email: "Saisissez une adresse e-mail valide.",
    phone: "Utilisez uniquement des chiffres, des espaces et + ( ) -.",
    company: "160 caractères maximum.",
    option: "Choisissez une option dans la liste.",
    messageShort: "Dites-nous-en un peu plus (10 caractères minimum).",
    messageLong: "3000 caractères maximum.",
    consent: "Nous avons besoin de votre autorisation pour vous contacter.",
  },
};

export type ResponseMessage = "originDenied" | "badRequest" | "tooLarge" | "checkFields" | "checkData" | "rateLimited" | "generic";

// Messages the API returns to the browser (shown in the form), per locale.
export const RESPONSE_MESSAGES: Record<Locale, Record<ResponseMessage, string>> = {
  es: {
    originDenied: "Origen no permitido.",
    badRequest: "Solicitud no válida.",
    tooLarge: "La solicitud es demasiado grande.",
    checkFields: "Revisa los campos marcados.",
    checkData: "Revisa los datos enviados.",
    rateLimited: "Recibimos varios mensajes desde tu conexión. Intenta de nuevo en una hora.",
    generic: "No fue posible enviar tu solicitud. Intenta de nuevo o escríbenos directamente.",
  },
  en: {
    originDenied: "Origin not allowed.",
    badRequest: "Invalid request.",
    tooLarge: "The request is too large.",
    checkFields: "Please check the highlighted fields.",
    checkData: "Please check the information you sent.",
    rateLimited: "We received several messages from your connection. Please try again in an hour.",
    generic: "We couldn't send your request. Please try again or write to us directly.",
  },
  pt: {
    originDenied: "Origem não permitida.",
    badRequest: "Solicitação inválida.",
    tooLarge: "A solicitação é grande demais.",
    checkFields: "Verifique os campos marcados.",
    checkData: "Verifique os dados enviados.",
    rateLimited: "Recebemos várias mensagens da sua conexão. Tente novamente em uma hora.",
    generic: "Não foi possível enviar sua solicitação. Tente novamente ou escreva para nós diretamente.",
  },
  fr: {
    originDenied: "Origine non autorisée.",
    badRequest: "Requête invalide.",
    tooLarge: "La requête est trop volumineuse.",
    checkFields: "Vérifiez les champs signalés.",
    checkData: "Vérifiez les informations envoyées.",
    rateLimited: "Nous avons reçu plusieurs messages depuis votre connexion. Réessayez dans une heure.",
    generic: "Votre demande n'a pas pu être envoyée. Réessayez ou écrivez-nous directement.",
  },
};

/** Locale the form was filled in, from the request body; anything unexpected falls back to the default. */
export function requestLocale(body: unknown): Locale {
  if (!body || typeof body !== "object" || Array.isArray(body)) return DEFAULT_LOCALE;
  const value = (body as Record<string, unknown>).locale;
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function parseInquiry(body: unknown, now: number = Date.now(), locale: Locale = DEFAULT_LOCALE): ParseResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { kind: "invalid", fieldErrors: {} };
  }
  const b = body as Record<string, unknown>;

  // Honeypot: real visitors never see or fill this field.
  if (text(b.website)) return { kind: "bot" };
  if (typeof b.startedAt === "number" && Number.isFinite(b.startedAt) && now - b.startedAt < MIN_FILL_MS) {
    return { kind: "bot" };
  }

  const name = oneLine(b.name);
  const email = oneLine(b.email).toLowerCase();
  const phone = oneLine(b.phone);
  const company = oneLine(b.company);
  const service = oneLine(b.service);
  const budget = oneLine(b.budget);
  const message = text(b.message);

  const m = FIELD_MESSAGES[locale];
  const errors: Partial<Record<InquiryField, string>> = {};
  if (name.length < 2 || name.length > 100) errors.name = m.name;
  if (!EMAIL.test(email) || email.length > 254) errors.email = m.email;
  if (phone && !PHONE.test(phone)) errors.phone = m.phone;
  if (company.length > 160) errors.company = m.company;
  if (service && !(SERVICE_OPTIONS as readonly string[]).includes(service)) errors.service = m.option;
  if (budget && !BUDGET_OPTIONS.some((o) => o.value === budget)) errors.budget = m.option;
  if (message.length < 10) errors.message = m.messageShort;
  else if (message.length > 3000) errors.message = m.messageLong;
  if (b.consent !== true) errors.consent = m.consent;

  if (Object.keys(errors).length) return { kind: "invalid", fieldErrors: errors };

  return {
    kind: "valid",
    data: {
      name,
      email,
      phone: phone || null,
      company: company || null,
      serviceInterest: service || null,
      budgetRange: budget || null,
      message,
      attribution: cleanAttribution(b.attribution),
    },
  };
}

// Same-origin check for browser submissions. Requests without an Origin header
// (non-browser clients) are allowed through and remain subject to rate limiting.
export function isAllowedOrigin(origin: string | null, requestHost: string | null, extraOrigins: string[] = []): boolean {
  if (!origin) return true;
  let host: string;
  try {
    host = new URL(origin).host.toLowerCase();
  } catch {
    return false;
  }
  if (requestHost && host === requestHost.toLowerCase()) return true;
  return extraOrigins.some((allowed) => {
    try {
      return new URL(allowed).host.toLowerCase() === host;
    } catch {
      return false;
    }
  });
}

export function clientIp(headers: { get(name: string): string | null }): string {
  const real = headers.get("x-real-ip")?.trim();
  if (real) return real;
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "unknown";
}

// PostgREST reports an unknown RPC as PGRST202; Postgres itself as 42883.
export function isMissingFunction(error: { code?: string | null } | null | undefined): boolean {
  return !!error && (error.code === "PGRST202" || error.code === "42883");
}

// Row for the original cbdevs_inquiries schema (before the leads CRM migration).
// Fields that schema has no columns for are appended to the message so nothing is lost.
export function legacyInsertRow(lead: InquiryInput, locale: Locale = DEFAULT_LOCALE) {
  const budget = BUDGET_OPTIONS.find((o) => o.value === lead.budgetRange)?.label;
  const extras = [
    lead.company && `Empresa: ${lead.company}`,
    lead.serviceInterest && `Servicio: ${lead.serviceInterest}`,
    budget && `Presupuesto: ${budget}`,
    locale !== DEFAULT_LOCALE && `Idioma del formulario: ${locale}`,
  ].filter(Boolean);
  return {
    app_key: "web",
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    message: extras.length ? `${lead.message}\n\n${extras.join("\n")}` : lead.message,
    status: "new",
  };
}
