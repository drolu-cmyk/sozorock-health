import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { countyKey } from "../app/design/interactions.js";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const { en, es } = JSON.parse(read("app/design/content.json"));
const gallery = read("app/design/showcase.tsx");
const script = read("app/design/interactions.js");
const css = read("app/design/design.css");

// Check the date that a reader actually sees. A month without a day uses its first day.
function sourceDay(label, lang, today = new Date()) {
  const parts = label.split(" · ");
  assert.ok(parts.length >= 3 && parts.every(s => s.trim()), label);
  const match = parts.at(-1).match(lang === "es"
    ? /^(?:(\d{1,2}) de )?(\p{L}+) de (\d{4})$/u
    : /^([A-Za-z]+) (?:(\d{1,2}), )?(\d{4})$/);
  assert.ok(match, label);
  const [, first, second, year] = match;
  const [month, day = 1] = lang === "es" ? [second, first] : [first, second];
  const fmt = new Intl.DateTimeFormat(lang, { month: "long", timeZone: "UTC" });
  const m = Array.from({ length: 12 }, (_, i) => fmt.format(Date.UTC(2000, i)).toLowerCase()).indexOf(month.toLowerCase());
  const date = Date.UTC(+year, m, +day);
  assert.equal(new Date(date).getUTCMonth(), m, label);
  const now = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  const last = Math.min(Date.UTC(+year + 1, m, +day), Date.UTC(+year + 1, m + 1, 0));
  assert.ok(date <= now && now <= last, "Future or expired source: " + label);
  return date;
}

test("source age uses UTC calendar days and includes the anniversary", () => {
  const check = now => sourceDay("Publisher · Title · February 29, 2024", "en", new Date(now));
  check("2025-02-28T23:59:59Z");
  assert.throws(() => check("2025-03-01T00:00:00Z"));
  assert.throws(() => check("2024-02-28T23:59:59Z"));
});

test("both language editions carry current, matching dates and chart values", () => {
  for (const [group, key] of [["stat", "source"], ["chart", "source"], ["county", "credit"], ["county", "boundary"]]) {
    assert.equal(sourceDay(en[group][key], "en"), sourceDay(es[group][key], "es"));
  }
  assert.deepEqual(en.chart.rows.map(row => row[1]), es.chart.rows.map(row => row[1]));
  assert.equal(en.stat.value, es.stat.value);
  for (const { event } of [en, es]) {
    if (event.date) assert.ok(event.date >= new Date().toISOString().slice(0, 10), "Past event");
  }
});

test("the search accepts both editions of the highlighted county and its FIPS code", () => {
  const entries = Object.entries(JSON.parse(read("public/design/county-names.json")))
    .map(([fips, name]) => [fips, countyKey(name.replace(/, New York$/, ", New York State") + " " + fips)]);
  const find = query => entries
    .filter(([, key]) => countyKey(query).split(" ").every(word => key.includes(word)))
    .map(([fips]) => fips);
  for (const text of [es.county.highlight, en.county.highlight, "36041"]) {
    assert.deepEqual(find(text), ["36041"]);
  }
  assert.equal(find("Estado de Nueva York").length, 62);
});

test("the map, lookup and both national tables agree", () => {
  const { rows } = JSON.parse(read("public/design/counties.json"));
  const names = JSON.parse(read("public/design/county-names.json"));
  const byId = new Map();
  const totals = [0, 0, 0, 0];
  for (const [id, group, rings] of rows) {
    assert.match(id, /^\d{5}$/);
    assert.ok(names[id] && !byId.has(id), id);
    assert.ok(Number.isInteger(group) && group in totals, id);
    assert.ok(rings.length && rings.every(r => r.length >= 6 && !(r.length % 2) && r.every(Number.isFinite)), id);
    byId.set(id, group);
    totals[group]++;
  }
  assert.equal(byId.size, Object.keys(names).length);
  assert.equal(byId.size, 3144);
  assert.match(names["36041"], /^Hamilton County, New York/);
  assert.deepEqual(["01003", "01015", "02100", "36041"].map(id => byId.get(id)), [0, 1, 2, 3]);
  for (const { county } of [en, es]) {
    assert.equal(county.legend.length, totals.length);
    assert.deepEqual(county.counts, totals);
  }
});

test("preserve the provider, privacy, program and release commitments", () => {
  assert.equal(en.privacy.title, "Your provider. Your platform. A private place.");
  assert.equal(en.quote.text, "BYOP means Bring Your Own Platform. You see your own licensed provider on the telehealth platform they already use.");
  assert.equal(en.privacy.body, "Nothing stays on the SozoRock tablet. We never see your health information. Your visit and your record stay with your provider.");
  assert.match(en.offer.body, /in development.*partners/i);
  assert.match(es.offer.body, /desarrollando.*colaboradores/i);
  assert.match(en.panel.body, /planning workspace is coming soon/i);
  assert.match(en.footer.boundary, /does not provide medical care.*licensed providers.*not health insurance/i);
  assert.match(en.form.consent, /may contact me.*does not enroll me/);
  assert.match(es.form.consent, /Autorizo.*no me inscribe/);
  for (const copy of [en, es]) {
    assert.ok(copy.panel.body.includes("County Based Community Access Platform (CB-CAP)"));
    assert.ok(copy.form.labels.length <= 5 && copy.form.age && copy.form.resident);
  }
});

test("copy stays short and avoids excluded wording and punctuation", () => {
  function check(value, key) {
    if (typeof value === "object") return Object.entries(value).forEach(([k, v]) => check(v, k));
    if (typeof value !== "string") return;
    const words = value.trim().split(/\s+/).length;
    assert.ok(words <= (key === "title" ? 8 : key === "lead" ? 20 : 45), value);
    const prose = value.replace(/\b(?:CB-CAP|Home-Based|Wi-Fi|de-identified)\b/gi, "");
    assert.doesNotMatch(prose, /[:–—-]|\b(?:note|proposed|navigator|leverage|empower|unlock|seamless|innovative|transformative|holistic|robust|journey|ecosystem|harness|solutions|ORCID|HIPAA|sound on|watch with sound|cutting edge|world class|game changer)\b/i);
  }
  check({ en, es });
});

test("design routes stay unindexed and cannot submit an interest request", () => {
  for (const path of ["app/design/page.tsx", "app/es/design/page.tsx"]) {
    assert.match(read(path), /export const metadata\s*=\s*designMetadata\(/);
  }
  assert.match(gallery, /robots:\s*\{[^}]*index:\s*false/);
  assert.match(gallery, /<button\b[^>]*disabled[^>]*>\{form.action\}/);
  assert.doesNotMatch(gallery + script, /<form\b|<script\b|\/api\/|sendBeacon|localStorage|sessionStorage|XMLHttpRequest/i);
  for (const [, url] of script.matchAll(/fetch\(\s*["']([^"']+)["']/g)) {
    assert.match(url, /^\/design\/[\w-]+\.json$/);
  }
});

test("actions remain unboxed and motion has an accessible alternative", () => {
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /:focus-visible/);
  assert.doesNotMatch(css, /gradient\(/i);
  for (const [, rules] of css.matchAll(/\.sr-(?:action|secondary)\b[^{}]*\{([^}]*)\}/g)) {
    assert.doesNotMatch(rules, /(?:background(?:-color)?|border|box-shadow):\s*(?!\s*(?:none|transparent|0)\b)\S/i);
  }
});
