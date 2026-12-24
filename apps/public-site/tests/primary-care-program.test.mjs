import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";
import { buildSync } from "esbuild";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
const require = createRequire(import.meta.url);
function component(file, name, props = {}) {
 const compiled=buildSync({entryPoints:[new URL(`../app/components/${file}`,import.meta.url).pathname],bundle:true,platform:"node",format:"cjs",jsx:"automatic",packages:"external",write:false}).outputFiles[0].text;
 const componentModule={exports:{}};vm.runInNewContext(compiled,{module:componentModule,exports:componentModule.exports,require,console});
 return renderToStaticMarkup(React.createElement(componentModule.exports[name],props));
}
const html=component("PrimaryCareAccessPage.jsx","PrimaryCareAccessPage");
test("the dedicated program page retains the approved facts and working next steps",()=>{
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
 for(const fact of ["12 months","64 or younger","financial need","per household","62 counties","Dr. Michael Purcell","Purcell Integrative Osteopathic Care","Clifton Park","other licensed providers across New York State","not health insurance"] ) assert.ok(html.includes(fact),fact);
 assert.doesNotMatch(html,/Proposed|proposed|Fireside|planned series/);
 assert.match(html,/A doctor for the whole year\./);
 assert.doesNotMatch(html,/January\s+\d{1,2}(?:,|\s)+2027|TODO|deployment|editorial|review cut|implementation|concept/);
 assert.match(html,/href="\/interest"/);
 for(const value of ["46.75%","35.42%","83.2%","82.6%","60.0%","58.7%","55.5%","11.5%","1.8M"])assert.ok(html.includes(value),value);
 assert.ok(html.includes("National total includes New York"));assert.ok(html.includes("SozoRock population-weighted calculation"));
});
test("the map has a keyboard and touch equivalent for every county",()=>{
 const data=JSON.parse(readFileSync(new URL("../app/lib/ny-county-map.json",import.meta.url)));
 assert.equal(data.counties.length,62);assert.equal(new Set(data.counties.map(c=>c.fips)).size,62);
 assert.equal((html.match(/<option value="36/g)||[]).length,62);
 assert.equal((html.match(/<th scope="row">/g)||[]).length,62);
 assert.match(html,/aria-pressed="true"/);assert.match(html,/aria-pressed="false"/);
 assert.equal((html.match(/<path /g)||[]).length,62);
 for(const metric of ['diabetes','bphigh']){
  const v=data.counties.reduce((sum,c)=>sum+c.adults*c[metric],0)/data.counties.reduce((sum,c)=>sum+c.adults,0);
  assert.equal(v.toFixed(1),metric==='diabetes'?'11.5':'32.6');
  for(const c of data.counties){const ci=c[metric+'CI'];assert.ok(ci[0]<=c[metric]&&ci[1]>=c[metric]);}
 }
});
test("retired program wording stays off every page, in English and Spanish",()=>{
 const retired=/up to 25|hasta 25|January 2027|enero de 2027|membership|membres[ií]a|sponsor|patrocin|\$4,320|\$108,000/i;
 for(const [file,name,props] of [["PrimaryCareAccessPage.jsx","PrimaryCareAccessPage",{}],["PrimaryCareAccessPage.jsx","PrimaryCareAccessPage",{spanish:true}],["HealthStory.jsx","HealthStory",{}],["HealthStory.jsx","HealthStory",{spanish:true}],["WorkPage.jsx","WorkPage",{}],["AudienceContact.jsx","AudienceContact",{}],["HealthSiteFooter.jsx","HealthSiteFooter",{}],["HealthSiteFooter.jsx","HealthSiteFooter",{spanish:true}]]) assert.doesNotMatch(component(file,name,props),retired,name);
 for(const file of ["layout.tsx","page.tsx","es/page.tsx","interest/page.tsx","primary-care-access/page.tsx","es/primary-care-access/page.tsx","lib/health-metadata.ts","components/ApprovedHealthPages.jsx"]) assert.doesNotMatch(readFileSync(new URL(`../app/${file}`,import.meta.url),"utf8"),retired,file);
 assert.equal((html.match(/Purcell/g)||[]).length,2);
});
test("the homepage tells the health access story and links to every program",()=>{
 const home=component("HealthStory.jsx","HealthStory");
 assert.equal((home.match(/<h1[ >]/g)||[]).length,1);
 for(const href of ["/primary-care-access","/interest","/explore","/contact?audience=providers","/publications","/work#hubs"])assert.ok(home.includes(`"${href}"`),href);
 for(const fact of ["Too few","Too far","Too hard","Health Equity Hubs","Health Access Day","Place Intelligence","licensed providers"])assert.ok(home.includes(fact),fact);
 assert.doesNotMatch(home,/Proposed|proposed|navigator|BYOP|Bring Your Own Platform| \u2014 | \u2013 /);
 assert.match(readFileSync(new URL("../app/components/HealthSiteFooter.jsx",import.meta.url),"utf8"),/does not provide medical care/);
});
