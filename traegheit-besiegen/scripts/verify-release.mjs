import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const name = "ZAM-Academy-Traegheit-Besiegen";
const zip = join(root, "release", `${name}-offline.zip`);
const html = readFileSync(join(root, "dist/index.html"));

assert.deepEqual(execFileSync("unzip", ["-p", zip, `${name}/${name}.html`]), html);
assert.doesNotMatch(
  html.toString(),
  /<script[^>]+src\s*=|<link[^>]+rel=["']stylesheet["']|@import\s|<img[^>]+src=["']https?:|<iframe\b|<video\b|url\(\s*["']?https?:/i,
);
const entries = execFileSync("unzip", ["-Z1", zip], { encoding: "utf8" }).trim().split("\n");
for (const file of [
  `${name}.html`,
  "Start-Windows.bat",
  "Start-Mac.command",
  "start-linux.sh",
  "README-START.txt",
]) {
  assert.ok(entries.includes(`${name}/${file}`), `Missing ${file} in offline ZIP`);
}
const instructions = execFileSync("unzip", ["-p", zip, `${name}/README-START.txt`], {
  encoding: "utf8",
});
assert.match(instructions, /TRAEGHEIT BESIEGEN & ECHTE ERHOLUNG/);
assert.ok(instructions.includes("Level 1 · mit Leitfragen"));
assert.ok(instructions.includes("Level 2 · Transfer"));
const windowsStarter = execFileSync("unzip", ["-p", zip, `${name}/Start-Windows.bat`], {
  encoding: "utf8",
});
assert.ok(windowsStarter.includes(`start "" "%~dp0${name}.html"`));
// cmd.exe ends a command at a bare & | < >, and shows non-ASCII titles garbled.
assert.doesNotMatch(windowsStarter.replace(/"[^"\r\n]*"|\^./g, ""), /[&|<>]/);
assert.match(windowsStarter, /^[\x20-\x7e\r\n]*$/);
for (const starter of ["Start-Mac.command", "start-linux.sh"]) {
  execFileSync("sh", ["-n", join(root, "release", name, starter)]);
}
console.log(
  "ok: ZIP contains the exact self-contained HTML, all three starters and instructions; shell and batch syntax pass.",
);
