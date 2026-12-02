// Run with: npm test  (Node 22+ strips TypeScript types natively)
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildStructuredData, serializeJsonLd } from "../lib/structured-data.ts";
import { BRAND, SERVICES, SITE_URL } from "../lib/site.ts";

test("structured data describes the organization and website with absolute URLs", () => {
  const data = buildStructuredData();
  assert.equal(data["@context"], "https://schema.org");
  const [org, site] = data["@graph"];
  assert.equal(org["@type"], "Organization");
  assert.equal(org.name, BRAND.name);
  assert.equal(org.url, `${SITE_URL}/`);
  assert.match(org.logo.url, /^https:\/\/.+\/logo-512\.png$/);
  assert.equal(org.makesOffer.length, SERVICES.length);
  assert.equal(site["@type"], "WebSite");
  assert.deepEqual(site.publisher, { "@id": org["@id"] });
});

test("structured data invents no contact or location facts", () => {
  const json = JSON.stringify(buildStructuredData());
  for (const key of ["address", "telephone", "email", "aggregateRating", "geo"]) {
    assert.ok(!json.includes(`"${key}"`), `unexpected ${key}`);
  }
});

test("serializeJsonLd cannot close the surrounding script tag", () => {
  const out = serializeJsonLd({ x: "</script><script>alert(1)</script>" });
  assert.ok(!out.includes("<"));
  assert.deepEqual(JSON.parse(out), { x: "</script><script>alert(1)</script>" });
});

test("full business name and logo short name are both searchable", () => {
  const [org] = buildStructuredData()["@graph"];
  assert.equal(org.name, "CB Dev Studio");
  assert.ok(org.alternateName.includes("CBDEVS"));
  assert.ok(org.alternateName.includes("cbdevstudio"));
});
