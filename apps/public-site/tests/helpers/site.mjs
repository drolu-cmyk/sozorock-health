import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { buildSync } from "esbuild";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { sitePages } from "../../app/_site/pages.ts";

const app = fileURLToPath(new URL("../../app/", import.meta.url));
const require = createRequire(import.meta.url);
const component = (name) => name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("");

const names = Object.keys(sitePages);
const entry = [
  'export { SitePage } from "./_site/SitePage";',
  ...names.map((name) => `export { ${component(name)} } from "./_site/content/${name}";`),
].join("\n");
const code = buildSync({
  stdin: { contents: entry, resolveDir: app, loader: "tsx" },
  bundle: true, platform: "node", format: "cjs", jsx: "automatic", packages: "external", write: false, loader: { ".css": "empty" },
}).outputFiles[0].text;
const site = { exports: {} };
vm.runInNewContext(code, { module: site, exports: site.exports, require, console, process });

/** The HTML each public page sends, by page name. */
export const pages = Object.fromEntries(
  names.map((name) => [
    name,
    renderToStaticMarkup(React.createElement(site.exports.SitePage, { page: name }, React.createElement(site.exports[component(name)]))),
  ]),
);
export const words = (html) =>
  html.replace(/<(script|style|noscript)[\s\S]*?<\/\1>/g, " ").replace(/<sup>®<\/sup>/g, "®").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/\s+/g, " ");
