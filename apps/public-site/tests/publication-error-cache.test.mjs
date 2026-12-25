import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { transformSync } from "esbuild";

const source = readFileSync(new URL("../app/api/publications/access/[slug]/route.ts", import.meta.url), "utf8");
const routeModule = { exports: {} };
vm.runInNewContext(transformSync(source, { loader: "ts", format: "cjs" }).code, {
  module: routeModule, exports: routeModule.exports,
  // The route may load nothing else, so it cannot store a request or send an email.
  require(name) {
    assert.equal(name, "next/server");
    return { NextResponse: { json: (body, init) => Response.json(body, init) } };
  },
});

test("the report sign-up is switched off and points to the free reports", async () => {
  const response = routeModule.exports.POST();
  assert.equal(response.status, 410);
  assert.equal(response.headers.get("cache-control"), "private, no-store");
  assert.equal(response.headers.get("referrer-policy"), "no-referrer");
  assert.equal(response.headers.get("set-cookie"), null);
  assert.equal((await response.json()).url, "https://www.sozorockfoundation.org/publications");
});
