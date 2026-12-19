import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

/**
 * Checks the offline bundle: the built single-file page names the package,
 * carries no external script or stylesheet and no third-party player, and the
 * release ZIP holds exactly this build next to its start scripts.
 *
 *   node scripts/verify-release.mjs
 */
const root = new URL("../", import.meta.url);
const folder = "ZAM-Academy-Mathematik-12-BOS";
const app = `${folder}.html`;
const zip = new URL(`release/${folder}-offline.zip`, root);
const html = readFileSync(new URL("dist/index.html", root), "utf8");

assert.ok(
  html.includes("Mathematik 12 Berufsoberschule"),
  "the built page names the package",
);
assert.ok(
  !/<script\b[^>]*\bsrc\s*=/i.test(html),
  "offline scripts must be inline",
);
assert.ok(
  !/<link\b[^>]*\brel="stylesheet"/i.test(html),
  "offline styles must be inline",
);
assert.ok(!/<(?:iframe|video)\b/i.test(html), "no third-party media player");

const files = execFileSync("unzip", ["-Z1", zip.pathname], { encoding: "utf8" })
  .trim()
  .split("\n");
for (const file of [
  app,
  "README-START.txt",
  "Start-Windows.bat",
  "Start-Mac.command",
  "start-linux.sh",
])
  assert.ok(files.includes(`${folder}/${file}`), file);

const packed = execFileSync("unzip", ["-p", zip.pathname, `${folder}/${app}`], {
  encoding: "utf8",
});
assert.equal(packed, html, "the ZIP must contain the current build");
console.log(
  `Verified self-contained HTML and ${zip.pathname.split("/").pop()}.`,
);
