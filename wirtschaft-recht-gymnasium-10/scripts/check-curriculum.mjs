// Pass both official pages saved as HTML: the WWG Fachlehrplan first, then the one of the other
// Ausbildungsrichtungen. No network request is made by this check.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";

const [wwgPath, anderePath] = process.argv.slice(2);
assert.ok(wwgPath && anderePath, "Usage: node scripts/check-curriculum.mjs <wwg.html> <andere.html>");
const coverage = JSON.parse(readFileSync(new URL("../coverage.json", import.meta.url), "utf8"));
const normalise = (value) => value.replace(/\s+/gu, " ").trim();

/** Every Lernbereich of a plan in page order: its competences, then its contents. */
function expectedOf(track) {
  const units = [...new Set(coverage.rows.filter((row) => row.track === track).map((row) => row.lb))];
  return units.flatMap((lb) => [
    coverage.rows.filter((row) => row.track === track && row.lb === lb).map((row) => row.competence),
    coverage.contents.filter((row) => row.track === track && row.lb === lb).map((row) => row.content),
  ]);
}

for (const [track, path, heading] of [
  ["WWG", wwgPath, /Wirtschaft und Recht 10 \(WWG\)/],
  ["andere", anderePath, /Wirtschaft und Recht 10 \(HG, SG, NTG, MuG, SWG\)/],
]) {
  const html = readFileSync(path);
  const { window } = new JSDOM(html.toString("utf8"));
  try {
    assert.match(window.document.querySelector("h1")?.textContent ?? "", heading);
    const actual = [...window.document.querySelectorAll(".thema_absch")]
      .filter((section) => section.querySelector(":scope > ul"))
      .map((section) =>
        [...section.querySelectorAll(":scope > ul > li")].map((item) => {
          item.querySelectorAll("dialog, button").forEach((meta) => meta.remove());
          return normalise(item.textContent);
        }),
      );
    const expected = expectedOf(track);
    assert.deepEqual(actual, expected);
    const sha = createHash("sha256").update(html).digest("hex");
    const rows = coverage.rows.filter((row) => row.track === track).length;
    const contents = coverage.contents.filter((row) => row.track === track).length;
    console.log(`${track}: ${rows} competence rows and ${contents} content rows, 0 not found`);
    console.log(
      `${track}: source SHA-256 ${sha}${sha === coverage.curriculum_sha256[track] ? " (matches the editorial snapshot)" : " (current download differs from the editorial snapshot)"}`,
    );
  } finally {
    window.close();
  }
}
