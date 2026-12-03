// Run with: npm test  (Node 22+ strips TypeScript types natively)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_LOCALE,
  languageAlternates,
  localeForCountry,
  localizedPath,
  LOCALES,
  matchAcceptLanguage,
  parseAcceptLanguage,
  pickLocale,
  splitLocalePath,
} from "../lib/i18n/config.ts";
import { DICTIONARIES } from "../lib/i18n/dictionaries.ts";
import { parseInquiry, requestLocale, RESPONSE_MESSAGES } from "../lib/inquiry.ts";
import { buildStructuredData } from "../lib/structured-data.ts";

test("Accept-Language is ordered by q and ignores q=0 and *", () => {
  assert.deepEqual(parseAcceptLanguage("fr-CA;q=0.5, en-US, de;q=0.9, *;q=0.1, pt;q=0"), ["en-us", "de", "fr-ca"]);
  assert.deepEqual(parseAcceptLanguage(""), []);
  assert.deepEqual(parseAcceptLanguage(null), []);
  assert.deepEqual(parseAcceptLanguage("en;q=abc"), []);
});

test("browser language picks the first supported locale", () => {
  assert.equal(matchAcceptLanguage("en-GB,en;q=0.9"), "en");
  assert.equal(matchAcceptLanguage("de-DE,fr-CA;q=0.8,en;q=0.5"), "fr");
  assert.equal(matchAcceptLanguage("pt-BR,en;q=0.5"), "en");
  assert.equal(matchAcceptLanguage("es-419,es;q=0.9"), "es");
  assert.equal(matchAcceptLanguage("ja,zh;q=0.9"), null);
});

test("saved choice beats browser language and country", () => {
  assert.equal(pickLocale({ cookie: "fr", acceptLanguage: "en-US", country: "MX" }), "fr");
  assert.equal(pickLocale({ cookie: "xx", acceptLanguage: "en-US", country: "MX" }), "en");
});

test("browser language beats country", () => {
  // A Spanish speaker browsing from the US sees Spanish; an English browser in Mexico sees English.
  assert.equal(pickLocale({ acceptLanguage: "es-US,es;q=0.9", country: "US" }), "es");
  assert.equal(pickLocale({ acceptLanguage: "en-US", country: "MX" }), "en");
});

test("country is the fallback when the browser language is not offered", () => {
  assert.equal(pickLocale({ acceptLanguage: "de-DE", country: "BE" }), "en");
  assert.equal(pickLocale({ acceptLanguage: "pt-BR", country: "BR" }), "en");
  assert.equal(pickLocale({ acceptLanguage: "ca-ES", country: "ES" }), "es");
  assert.equal(pickLocale({ acceptLanguage: "wo", country: "SN" }), "fr");
  assert.equal(pickLocale({ acceptLanguage: "ja-JP", country: "JP" }), "en");
  assert.equal(pickLocale({ acceptLanguage: "ja-JP", country: null }), "en");
});

test("requests without Accept-Language (crawlers) keep the default locale", () => {
  assert.equal(pickLocale({ country: "US" }), DEFAULT_LOCALE);
  assert.equal(pickLocale({ acceptLanguage: "", country: "FR" }), DEFAULT_LOCALE);
});

test("country lookup is case-insensitive and unknown countries map to nothing", () => {
  assert.equal(localeForCountry("mx"), "es");
  assert.equal(localeForCountry("ZZ"), null);
  assert.equal(localeForCountry(undefined), null);
});

test("paths: Spanish unprefixed, others prefixed, and back", () => {
  assert.equal(localizedPath("es", "/"), "/");
  assert.equal(localizedPath("es", "/contacto"), "/contacto");
  assert.equal(localizedPath("en", "/"), "/en");
  assert.equal(localizedPath("fr", "/contacto"), "/fr/contacto");
  assert.deepEqual(splitLocalePath("/en/contacto"), { locale: "en", path: "/contacto" });
  assert.deepEqual(splitLocalePath("/fr"), { locale: "fr", path: "/" });
  assert.deepEqual(splitLocalePath("/es"), { locale: "es", path: "/" });
  assert.deepEqual(splitLocalePath("/contacto"), { locale: null, path: "/contacto" });
  assert.deepEqual(splitLocalePath("/de/contacto"), { locale: null, path: "/de/contacto" });
  assert.deepEqual(splitLocalePath("/english"), { locale: null, path: "/english" });
});

test("hreflang alternates cover every locale plus x-default", () => {
  assert.deepEqual(languageAlternates("/contacto"), {
    es: "/contacto",
    en: "/en/contacto",
    fr: "/fr/contacto",
    "x-default": "/contacto",
  });
});

function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((k) => [k, shape(value[k])]));
  }
  return typeof value;
}

test("every dictionary has exactly the Spanish keys and no empty strings", () => {
  const reference = shape(DICTIONARIES.es);
  for (const locale of LOCALES) {
    assert.deepEqual(shape(DICTIONARIES[locale]), reference, `${locale} keys differ from es`);
    const empty = JSON.stringify(DICTIONARIES[locale]).match(/:""/);
    assert.equal(empty, null, `${locale} has an empty string`);
  }
});

test("form validation errors follow the form's language", () => {
  const bad = { name: "A", email: "x", message: "hola", consent: false };
  const es = parseInquiry(bad, 0, "es");
  const en = parseInquiry(bad, 0, "en");
  assert.equal(es.kind, "invalid");
  assert.equal(en.kind, "invalid");
  assert.deepEqual(Object.keys(en.fieldErrors).sort(), Object.keys(es.fieldErrors).sort());
  assert.match(en.fieldErrors.email, /valid email/);
  assert.match(es.fieldErrors.email, /email válido/);
});

test("request locale only accepts known locales", () => {
  assert.equal(requestLocale({ locale: "fr" }), "fr");
  assert.equal(requestLocale({ locale: "pt" }), "es");
  assert.equal(requestLocale({ locale: "<script>" }), "es");
  assert.equal(requestLocale({}), "es");
  assert.equal(requestLocale(null), "es");
  for (const locale of LOCALES) assert.equal(Object.keys(RESPONSE_MESSAGES[locale]).length, Object.keys(RESPONSE_MESSAGES.es).length);
});

test("structured data is written in the page's language", () => {
  const [orgEn, siteEn] = buildStructuredData("en")["@graph"];
  assert.equal(siteEn.inLanguage, "en");
  assert.equal(orgEn.makesOffer[0].itemOffered.name, DICTIONARIES.en.services[0].title);
  assert.deepEqual(orgEn.knowsLanguage, [...LOCALES]);
  assert.equal(buildStructuredData()["@graph"][1].inLanguage, "es");
});
