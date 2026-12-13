import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const name = "ZAM-Academy-Politik-12-FOS";
const zip = join(root, "release", `${name}-offline.zip`);
const html = readFileSync(join(root, "dist/index.html"));
assert.deepEqual(
  execFileSync("unzip", ["-p", zip, `${name}/${name}.html`]),
  html,
);
assert.doesNotMatch(
  html.toString(),
  /<script[^>]+src\s*=|<link[^>]+rel=["']stylesheet["']|@import\s|<img[^>]+src=["']https?:/i,
);
const entries = execFileSync("unzip", ["-Z1", zip], { encoding: "utf8" })
  .trim()
  .split("\n");
for (const file of [
  `${name}.html`,
  "Start-Windows.bat",
  "Start-Mac.command",
  "start-linux.sh",
  "README-START.txt",
])
  assert.ok(entries.includes(`${name}/${file}`));
const instructions = execFileSync(
  "unzip",
  ["-p", zip, `${name}/README-START.txt`],
  { encoding: "utf8" },
);
assert.match(instructions, /POLITIK UND GESELLSCHAFT 12 FACHOBERSCHULE/);
assert.match(instructions, /In einer Lektion.*Arbeitsweise/);
assert.ok(instructions.includes("Level 1 · mit Leitfragen"));
assert.ok(instructions.includes("Level 2 · Transfer"));
assert.ok(instructions.includes("Lokalen\nFortschritt zurücksetzen") || instructions.includes("Lokalen Fortschritt zurücksetzen"));
const lessons = [1, 2, 3, 4, 5].flatMap((n) =>
  JSON.parse(
    readFileSync(join(root, `src/curriculum/lessons-lb${n}.json`), "utf8"),
  ),
);
const choice = lessons.filter((lesson) => lesson.choice).length;
const core = lessons.length - choice;
assert.ok(instructions.includes(`${core} Pflichtlektionen und ${choice} Lektionen`), "lesson counts");
assert.ok(
  html.toString().includes(`): ${lessons.length} Lektionen zu`),
  "page description lesson count",
);
assert.doesNotMatch(
  instructions,
  /GESCHICHTE|BIOLOGIE|GPG|REALSCHULE|MITTELSCHULE|GYMNASIUM|NATUR UND TECHNIK|ANFORDERUNGSNIVEAU/,
);
for (const starter of ["Start-Mac.command", "start-linux.sh"])
  execFileSync("sh", ["-n", join(root, "release", name, starter)]);
console.log(
  "ok: ZIP contains the exact self-contained HTML, all three starters and instructions; shell syntax passes.",
);
