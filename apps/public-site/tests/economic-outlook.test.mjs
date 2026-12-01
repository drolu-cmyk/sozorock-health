import assert from "node:assert/strict";
import test from "node:test";
import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { getPublication, publications } from "../app/lib/publications.ts";

test("the approved outlook is delivered privately with one Foundation canonical page", () => {
  const record = getPublication("economic-outlook-october-2026");
  assert.ok(record);
  assert.equal(record.canonicalUrl, "https://www.sozorockfoundation.org/publication/economic-outlook-october-2026");
  assert.equal(record.doi, undefined);
  assert.equal(record.author, "Dr. Oluwabiyi Adeyemo");
  assert.equal(record.assetKey, "economic-outlook-october-2026.pdf");
  assert.ok(!publications.some(p => p.slug === record.slug), "delivery registration does not add a duplicate Health series");
  const pdf = readFileSync(new URL(`../../../infrastructure/assets/publications/${record.assetKey}`, import.meta.url));
  assert.equal(createHash("sha256").update(pdf).digest("hex"), "68d37c4ed099129afe4e569af4e64fa68c493be08b65afd1670c1368b91b23b0");
  assert.equal(existsSync(new URL(`../public/publications/${record.assetKey}`, import.meta.url)), false);
});

test("the December 2026 outlook is delivered privately with one Foundation canonical page", () => {
  const record = getPublication("economic-outlook-december-2026");
  assert.ok(record);
  assert.equal(record.canonicalUrl, "https://www.sozorockfoundation.org/publication/economic-outlook-december-2026");
  assert.equal(record.doi, undefined);
  assert.equal(record.author, "Dr. Oluwabiyi Adeyemo");
  assert.equal(record.assetKey, "economic-outlook-december-2026.pdf");
  assert.ok(!publications.some(p => p.slug === record.slug), "delivery registration does not add a duplicate Health series");
  const pdf = readFileSync(new URL(`../../../infrastructure/assets/publications/${record.assetKey}`, import.meta.url));
  assert.equal(createHash("sha256").update(pdf).digest("hex"), "7bda5bac9c71ccb2eda62d5c0334bdbb8818f20bf3bc536100d11ef1623691ba");
  assert.equal(existsSync(new URL(`../public/publications/${record.assetKey}`, import.meta.url)), false);
});
