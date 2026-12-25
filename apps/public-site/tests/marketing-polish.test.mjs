import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("the rejected Voice Access film is absent from both localized homepages and public media", () => {
  const englishPage = read("../app/page.tsx");
  const spanishPage = read("../app/es/page.tsx");
  assert.doesNotMatch(
    englishPage,
    /VoiceAccessFilm|media\/voice-access|"@type": "VideoObject"/,
  );
  assert.doesNotMatch(
    spanishPage,
    /VoiceAccessFilm|media\/voice-access|"@type": "VideoObject"/,
  );
  assert.equal(
    existsSync(
      new URL("../app/components/VoiceAccessFilm.tsx", import.meta.url),
    ),
    false,
  );
  assert.equal(
    existsSync(new URL("../public/media/voice-access/", import.meta.url)),
    false,
  );
});

test("future media publication remains fail closed", () => {
  const layout = read("../app/layout.tsx");
  const publisher = read("../../media/scripts/publish-web-assets.mjs");
  assert.doesNotMatch(layout, /"@type": "VideoObject"/);
  assert.match(publisher, /assertCurrentReleaseApproval/);
  assert.match(publisher, /RELEASE-APPROVAL\.json/);
  assert.match(publisher, /PRODUCTION-METHOD\.json/);
  assert.match(publisher, /manifestFiles\.get/);
  assert.match(publisher, /renderLock/);
  assert.match(publisher, /publication-manifest\.json/);
});
