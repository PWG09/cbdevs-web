// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { hasTracking, normalizeWhatsappNumber, readMarketingConfig, whatsappUrl } from "../lib/marketing-config.ts";
import { CONSENT_TTL_MS, parseConsent } from "../lib/consent.ts";
import { findLanding, LANDINGS } from "../lib/landings.ts";
import { SERVICE_OPTIONS } from "../lib/inquiry.ts";

test("valid IDs are accepted", () => {
  const config = readMarketingConfig({
    NEXT_PUBLIC_GA_MEASUREMENT_ID: " G-ABC123XYZ ",
    NEXT_PUBLIC_GOOGLE_ADS_ID: "AW-1234567890",
    NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL: "AbC-dEf_123",
    NEXT_PUBLIC_META_PIXEL_ID: "123456789012345",
    NEXT_PUBLIC_WHATSAPP_NUMBER: "55 1234 5678",
  });
  assert.equal(config.gaId, "G-ABC123XYZ");
  assert.equal(config.adsId, "AW-1234567890");
  assert.equal(config.adsLeadLabel, "AbC-dEf_123");
  assert.equal(config.adsWhatsappLabel, null);
  assert.equal(config.metaPixelId, "123456789012345");
  assert.equal(config.whatsappNumber, "525512345678");
  assert.equal(hasTracking(config), true);
});

test("malformed IDs are ignored so they can never reach an inline script", () => {
  const config = readMarketingConfig({
    NEXT_PUBLIC_GA_MEASUREMENT_ID: "G-1');alert(1);//",
    NEXT_PUBLIC_GOOGLE_ADS_ID: "AW-12",
    NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL: "label",
    NEXT_PUBLIC_META_PIXEL_ID: "12ab",
    NEXT_PUBLIC_WHATSAPP_NUMBER: "call me",
  });
  assert.deepEqual(config, { gaId: null, adsId: null, adsLeadLabel: null, adsWhatsappLabel: null, metaPixelId: null, whatsappNumber: null });
  assert.equal(hasTracking(config), false);
  assert.equal(hasTracking(readMarketingConfig({})), false);
});

test("whatsapp numbers are normalized to international digits", () => {
  assert.equal(normalizeWhatsappNumber("+1 (305) 555-0100"), "13055550100");
  assert.equal(normalizeWhatsappNumber("0052 55 1234 5678"), "525512345678");
  assert.equal(normalizeWhatsappNumber("12345"), null);
  assert.equal(normalizeWhatsappNumber(undefined), null);
  assert.equal(whatsappUrl("525512345678", "Hola & adiós?"), "https://wa.me/525512345678?text=Hola%20%26%20adi%C3%B3s%3F");
});

test("consent is read only from a well-formed, recent record", () => {
  const NOW = 1_800_000_000_000;
  assert.equal(parseConsent(JSON.stringify({ v: 1, choice: "granted", at: NOW - 1 }), NOW), "granted");
  assert.equal(parseConsent(JSON.stringify({ v: 1, choice: "denied", at: NOW - 1 }), NOW), "denied");
  assert.equal(parseConsent(JSON.stringify({ v: 1, choice: "granted", at: NOW - CONSENT_TTL_MS - 1 }), NOW), null);
  assert.equal(parseConsent(JSON.stringify({ v: 1, choice: "yes", at: NOW }), NOW), null);
  assert.equal(parseConsent("garbage", NOW), null);
  assert.equal(parseConsent(null, NOW), null);
});

test("every landing has a unique URL-safe slug and preselects a real form option", () => {
  const slugs = LANDINGS.map((l) => l.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const landing of LANDINGS) {
    assert.match(landing.slug, /^[a-z0-9-]+$/);
    assert.ok(SERVICE_OPTIONS.includes(landing.formService));
    assert.ok(landing.metaDescription.length <= 160, `${landing.slug} meta description too long`);
  }
  assert.equal(findLanding("sitios-web")?.formService, "Sitio Web");
  assert.equal(findLanding("../etc"), undefined);
  assert.equal(findLanding(null), undefined);
});
