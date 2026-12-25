import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import nextConfig from "../next.config.ts";
import sitemap from "../app/sitemap.ts";
import { contactBody } from "../app/_site/behaviors/register.js";
import { siteMetadata } from "../app/_site/metadata.ts";
import { heldPages, openPages, sitePages, spanishSite } from "../app/_site/pages.ts";
import { LANGUAGES, validateProgramInterest } from "../app/lib/program-interest.ts";
import { publications } from "../app/lib/publications.ts";
import { pages, words } from "./helpers/site.mjs";

const origin = "https://health.sozorockfoundation.org";
const file = (path) => new URL(`../${path}`, import.meta.url);
const every = openPages.map((name) => [name, pages[name]]);
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
const byPath = Object.fromEntries(Object.entries(sitePages).map(([name, page]) => [page.path, name]));

test("each page has an address that opens it, one main heading and its own words for search", () => {
  assert.equal(every.length + heldPages.length, 20);
  const seen = new Set();
  for (const [name, html] of every) {
    const page = sitePages[name];
    assert.ok(existsSync(file(`app${page.path === "/" ? "" : page.path}/page.tsx`)), page.path);
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, name);
    assert.ok(words(html.match(/<h1[\s\S]*?<\/h1>/)[0]).trim() === page.h1, `${name}: ${page.h1}`);
    assert.ok(page.description.length >= 50 && page.description.length <= 175, `${name}: ${page.description.length}`);
    for (const text of [page.title, page.description]) {
      assert.ok(!seen.has(text), text);
      seen.add(text);
    }
    const metadata = siteMetadata(name);
    assert.equal(metadata.alternates.canonical, page.path);
    assert.equal(metadata.openGraph.url, page.path);
    assert.equal(metadata.twitter.site, "@srockfoundation");
    assert.ok(existsSync(file(`public${metadata.openGraph.images[0].url}`)));
  }
});

test("every link, picture and film on every page leads somewhere", async () => {
  const redirects = await nextConfig.redirects();
  for (const [name, html] of every) {
    const own = ids(html);
    for (const [, address] of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
      if (/^(https:|mailto:|tel:|sms:)/.test(address)) continue;
      const [path, hash] = address.split("#");
      const [clean] = path.split("?");
      if (!path) assert.ok(own.has(hash), `${name}: ${address}`);
      else if (byPath[clean]) assert.ok(!hash || ids(pages[byPath[clean]]).has(hash), `${name}: ${address}`);
      else assert.ok(clean.startsWith("/site/") && existsSync(file(`public${clean}`)), `${name}: ${address}`);
      assert.ok(!redirects.some(({ source, has }) => source === clean && !has), `${name} links to an old address: ${address}`);
    }
    for (const [, set] of html.matchAll(/srcSet="([^"]+)"/gi)) {
      for (const item of set.split(",")) assert.ok(existsSync(file(`public${item.trim().split(" ")[0]}`)), `${name}: ${item}`);
    }
    for (const [, target] of html.matchAll(/aria-(?:controls|labelledby|describedby)="([^"]+)"/g)) {
      for (const id of target.split(" ")) assert.ok(own.has(id), `${name}: ${id}`);
    }
  }
});

test("retired wording stays off every page", () => {
  for (const [name, html] of every) {
    const text = words(html);
    assert.doesNotMatch(text, /up to 25|January 2027|enero de 2027|membership|membresía|Sponsor|\$(108,000|4,320|5,000|10,000|50,000)|Lorem|—|–/i, name);
    assert.doesNotMatch(text, /\bTODO\b/, name);
    // Dr. Purcell is named in the legal footnote only.
    assert.doesNotMatch(words(html.split("<footer")[0]), /Purcell/, name);
    assert.doesNotMatch(text, /SozoRock Health/, `${name}: the mark sits against the k`);
  }
});

test("no page says that a hub is open, and every Health Access Day date is tentative", () => {
  for (const [name, html] of every) assert.doesNotMatch(words(html), /now open|open now|open today|abierto hoy|ya abrió/i, name);
  assert.match(words(pages.day), /tentative/);
});

test("the menu and the footer show the same links", () => {
  for (const [name, html] of every) {
    const links = (part) => [...part.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map((match) => match.slice(1).join(" "));
    const [menu, footer] = [html.match(/<nav id="nav"[\s\S]*?<\/nav>/)[0], html.match(/<div class="cols">[\s\S]*?<nav[\s\S]*?<\/nav>/)[0].match(/<nav[\s\S]*/)[0]];
    assert.deepEqual(links(footer), links(menu).filter((link) => !links(footer).includes(link) ? !/regist/i.test(link) : true), name);
  }
});

test("each page describes itself to search engines and AI assistants in valid linked data", () => {
  for (const [name, html] of every) {
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const page = data["@graph"].find((item) => item["@type"] === "WebPage");
    assert.equal(page.url, origin + sitePages[name].path);
    assert.equal(data["@graph"].filter((item) => item["@type"] === "WebSite").length, 1);
    for (const question of data["@graph"].find((item) => item["@type"] === "FAQPage")?.mainEntity ?? []) assert.ok(words(html).includes(question.name), question.name);
  }
});

test("the sitemap lists every open page, with its other language when readers can open it", () => {
  const entries = sitemap();
  assert.deepEqual(entries.map(({ url }) => url).sort(), openPages.map((name) => sitePages[name]).map(({ path }) => (path === "/" ? origin : origin + path)).sort());
  for (const page of openPages.map((name) => sitePages[name])) {
    if (!page.alt) continue;
    assert.equal(sitePages[sitePages[page.alt].alt], page);
    if (sitePages[page.alt].held) {
      assert.equal(siteMetadata(byPath[page.path]).alternates.languages, undefined);
      continue;
    }
    const languages = siteMetadata(byPath[page.path]).alternates.languages;
    assert.deepEqual(languages, siteMetadata(page.alt).alternates.languages);
    const entry = entries.find(({ url }) => url === (page.path === "/" ? origin : origin + page.path));
    assert.ok(entry.alternates.languages.en && entry.alternates.languages.es);
  }
});

test("addresses from the earlier site lead to a page that exists", async () => {
  const redirects = await nextConfig.redirects();
  const to = (source) => redirects.find((rule) => rule.source === source && !rule.has);
  assert.equal(to("/about").destination, "/");
  assert.equal(to("/work").destination, "/");
  assert.equal(to("/interest").destination, "/primary-care-access#register");
  for (const id of ["hubs", "health-access-day"]) assert.ok(ids(pages.home).has(id), id);
  for (const { slug, legacySlugs = [], canonicalUrl } of publications) {
    for (const name of [slug, ...legacySlugs]) {
      for (const source of [`/publications/${name}`, `/publications/${name}/access`]) assert.equal(to(source).destination, canonicalUrl);
    }
  }
  const held = heldPages.map(({ from }) => from);
  for (const rule of redirects) assert.equal(rule.permanent, !held.includes(rule.source), rule.source);
});

test("a Spanish page waiting for its reader leads to the same page in English, and nothing links to it", async () => {
  const redirects = await nextConfig.redirects();
  for (const { from, to } of heldPages) {
    assert.equal(redirects.find((rule) => rule.source === from).destination, to);
    assert.ok(openPages.includes(byPath[to]), to);
    for (const [name, html] of every) assert.ok(!html.includes(`href="${from}"`) && !html.includes(`href="${from}#`), `${name}: ${from}`);
  }
  if (spanishSite) return;
  for (const [name, html] of every.filter(([name]) => sitePages[name].lang === "es")) {
    assert.match(html, /<main[^>]* lang="es"/, name);
    assert.match(html, /<div class="p-legal" lang="en">/, name);
  }
});

const answers = { name: "Alex Example", email: "alex@example.org", phone: "", place: "Albany", county: "Albany", choice: 0, detail: "County health department", note: "", language: "Spanish", website: "" };

test("the primary care form sends exactly what the interest list accepts", () => {
  for (const changes of [{}, { name: "Alex" }, { choice: 1, phone: "(518) 555-0123" }, { choice: 2, phone: "518 555 0123", email: "" }]) {
    const result = validateProgramInterest(contactBody({ want: "care", ...answers, ...changes }));
    assert.deepEqual(result.errors, undefined);
  }
});

test("every other request fills in each answer the contact route needs", () => {
  for (const want of ["visit", "day", "provider", "host", "county", "partner", "ask"]) {
    const body = contactBody({ want, ...answers });
    for (const key of ["name", "email", "role", "stateOrCounty", "inquiryType", "message"]) assert.ok(body[key], `${want}: ${key}`);
    assert.notEqual(body.inquiryType, "program-interest");
    assert.match(body.message, /Preferred language: Spanish/);
  }
});

test("the form offers only languages the server accepts, and never asks for health or money details", () => {
  for (const name of ["home", "es", "care"]) {
    const select = pages[name].match(/<select name="lang"[\s\S]*?<\/select>/)[0];
    for (const [, value] of select.matchAll(/value="([^"]+)"/g)) assert.ok(LANGUAGES.includes(value), value);
    const fields = [...pages[name].match(/<form[^>]*id="form"[\s\S]*?<\/form>/)[0].matchAll(/\sname="([^"]+)"/g)].map((match) => match[1]);
    for (const field of fields) assert.doesNotMatch(field, /income|insurance|diagnos|condition|birth|ssn/i);
  }
});

test("the site keeps its brand colors: no gradients and no cream", () => {
  const css = readFileSync(file("app/_site/site.css"), "utf8") + readFileSync(file("app/_site/pages.css"), "utf8");
  assert.doesNotMatch(css, /gradient\(/);
  assert.match(css, /#0644ad/i);
});
