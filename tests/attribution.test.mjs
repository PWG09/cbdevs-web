// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ATTRIBUTION_TTL_MS,
  nextStored,
  readStored,
  sanitizeAttribution,
  touchFromLocation,
} from "../lib/attribution.ts";

const NOW = 1_800_000_000_000;
const SITE = "https://cbdevstudio.com";

test("ad click on the home page is captured with landing page and click id", () => {
  const touch = touchFromLocation(
    `${SITE}/?utm_source=google&utm_medium=cpc&utm_campaign=sitios-web&gclid=Cj0KCQ_abc-123&email=a%40b.com`,
    "https://www.google.com/",
  );
  assert.deepEqual(touch, {
    utm_source: "google",
    utm_medium: "cpc",
    utm_campaign: "sitios-web",
    gclid: "Cj0KCQ_abc-123",
    landing_page: "/",
    referrer: "www.google.com",
  });
});

test("meta click id is captured on a service landing page", () => {
  const touch = touchFromLocation(`${SITE}/servicios/sitios-web?fbclid=IwAR0xyz_1`, "https://l.facebook.com/");
  assert.equal(touch.fbclid, "IwAR0xyz_1");
  assert.equal(touch.landing_page, "/servicios/sitios-web");
});

test("direct and internal visits carry no attribution", () => {
  assert.equal(touchFromLocation(`${SITE}/contacto`, ""), null);
  assert.equal(touchFromLocation(`${SITE}/contacto`, `${SITE}/?utm_source=google`), null);
  assert.equal(touchFromLocation("not a url", ""), null);
});

test("organic referral is captured without campaign keys", () => {
  assert.deepEqual(touchFromLocation(`${SITE}/`, "https://www.bing.com/search?q=x"), {
    landing_page: "/",
    referrer: "www.bing.com",
  });
});

test("sanitize drops unknown keys, malformed click ids, unsafe paths and long values", () => {
  const out = sanitizeAttribution({
    utm_source: "x".repeat(500),
    gclid: "<script>",
    fbclid: "a".repeat(201),
    wbraid: "ok_1",
    landing_page: "//evil.com/x",
    referrer: "https://user:pw@evil.com/path?q=1",
    evil: "nope",
  });
  assert.equal(out.utm_source.length, 120);
  assert.equal(out.gclid, undefined);
  assert.equal(out.fbclid, undefined);
  assert.equal(out.wbraid, "ok_1");
  assert.equal(out.landing_page, undefined);
  assert.equal(out.referrer, "evil.com");
  assert.equal(out.evil, undefined);
  assert.deepEqual(sanitizeAttribution({ landing_page: "/a?email=x#y" }), { landing_page: "/a" });
  for (const bad of [null, "x", 1, []]) assert.deepEqual(sanitizeAttribution(bad), {});
});

test("sanitized attribution fits the database's 2 KB limit even at maximum lengths", () => {
  const max = sanitizeAttribution({
    utm_source: "s".repeat(500), utm_medium: "m".repeat(500), utm_campaign: "c".repeat(500),
    utm_term: "t".repeat(500), utm_content: "x".repeat(500),
    gclid: "g".repeat(200), gbraid: "b".repeat(200), wbraid: "w".repeat(200), fbclid: "f".repeat(200),
    landing_page: "/" + "p".repeat(199), referrer: "r".repeat(120),
  });
  assert.ok(JSON.stringify(max).length < 1900, `size ${JSON.stringify(max).length}`);
});

test("a new campaign touch replaces the stored one; plain referrals and direct visits do not", () => {
  const paid = { v: 1, savedAt: NOW - 1000, data: { utm_source: "google", gclid: "abc" } };
  assert.equal(nextStored(paid, null, NOW), null);
  assert.equal(nextStored(paid, { referrer: "www.google.com", landing_page: "/" }, NOW), null);
  assert.deepEqual(nextStored(paid, { utm_source: "facebook" }, NOW), { v: 1, savedAt: NOW, data: { utm_source: "facebook" } });
  assert.deepEqual(nextStored(null, { referrer: "www.bing.com" }, NOW), { v: 1, savedAt: NOW, data: { referrer: "www.bing.com" } });
});

test("stored attribution expires after 90 days and rejects tampered data", () => {
  const fresh = JSON.stringify({ v: 1, savedAt: NOW - 1000, data: { utm_source: "google", evil: "x" } });
  assert.deepEqual(readStored(fresh, NOW), { v: 1, savedAt: NOW - 1000, data: { utm_source: "google" } });
  const old = JSON.stringify({ v: 1, savedAt: NOW - ATTRIBUTION_TTL_MS - 1, data: { utm_source: "google" } });
  assert.equal(readStored(old, NOW), null);
  assert.equal(readStored(JSON.stringify({ v: 1, savedAt: NOW + 60_000, data: { utm_source: "g" } }), NOW), null);
  assert.equal(readStored("{not json", NOW), null);
  assert.equal(readStored(JSON.stringify({ v: 2, savedAt: NOW, data: {} }), NOW), null);
  assert.equal(readStored(null, NOW), null);
});
