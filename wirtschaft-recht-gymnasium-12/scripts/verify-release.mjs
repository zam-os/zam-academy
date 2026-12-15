import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const name = "ZAM-Academy-WR-12-Gymnasium";
const zip = fileURLToPath(new URL(`../release/${name}-offline.zip`, import.meta.url));
const html = readFileSync(new URL("../dist/index.html", import.meta.url));
assert.deepEqual(execFileSync("unzip", ["-p", zip, `${name}/${name}.html`]), html);
assert.doesNotMatch(
  html.toString(),
  /<script[^>]+src\s*=|<link[^>]+rel=["']stylesheet["']|@import\s|<img[^>]+src=["']https?:/i,
);
const entry = (file) => execFileSync("unzip", ["-p", zip, `${name}/${file}`]);
assert.match(entry("README-START.txt").toString(), /WIRTSCHAFT UND RECHT 12 GYMNASIUM/);
assert.match(entry("README-START.txt").toString(), /Anforderungsniveau: gA oder eA/);
assert.match(entry("Start-Windows.bat").toString(), /WR-12-Gymnasium\.html/);
for (const starter of ["Start-Mac.command", "start-linux.sh"]) {
  const input = entry(starter);
  assert.match(input.toString(), /WR-12-Gymnasium\.html/);
  execFileSync("sh", ["-n"], { input });
}
console.log("Offline ZIP contains the exact self-contained app, instructions and all three launchers.");
