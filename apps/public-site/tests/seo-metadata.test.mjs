import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import nextConfig from "../next.config.ts";

test("the Spanish route emits a server-side Content-Language header", async () => {
  const headers = await nextConfig.headers?.();
  const spanishRoute = headers?.find((entry) => entry.source === "/es");

  assert.deepEqual(spanishRoute?.headers, [
    { key: "Content-Language", value: "es-US" },
  ]);
});

test("the document language is selected on the server for Spanish routes", async () => {
  const layout = await readFile(
    new URL("../app/layout.tsx", import.meta.url),
    "utf8",
  );
  const middleware = await readFile(
    new URL("../middleware.ts", import.meta.url),
    "utf8",
  );
  assert.match(layout, /<html lang=\{language\}>/);
  assert.match(layout, /x-sozorock-language/);
  assert.match(middleware, /pathname === "\/es"/);
  assert.match(middleware, /isSpanish \? "es" : "en"/);
});

test("the shared document names the publisher and allows search verification", async () => {
  const layout = await readFile(
    new URL("../app/layout.tsx", import.meta.url),
    "utf8",
  );
  assert.match(layout, /The SozoRock Foundation, Inc\./);
  assert.match(layout, /NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION/);
  // Each page brings its own linked data, so the document adds none that could conflict.
  assert.doesNotMatch(layout, /ld\+json/);
});
