import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const name = "ZAM-Academy-Geschichte-12-Gymnasium";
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
const cellFilenames = html.toString().match(/geschichte-gymnasium-\d+-cell\.json/g) ?? [];
assert.deepEqual([...new Set(cellFilenames)], ["geschichte-gymnasium-12-cell.json"]);
const entries = execFileSync("unzip", ["-Z1", zip], { encoding: "utf8" })
  .trim()
  .split("\n");
for (const file of [
  `${name}.html`,
  "Start-Windows.bat",
  "Start-Mac.command",
  "start-linux.sh",
  "README-START.txt",
  "geschichte-gymnasium-12-cell.json",
])
  assert.ok(entries.includes(`${name}/${file}`));
const instructions = execFileSync(
  "unzip",
  ["-p", zip, `${name}/README-START.txt`],
  { encoding: "utf8" },
);
assert.match(instructions, /GESCHICHTE 12 GYMNASIUM/);
assert.ok(instructions.includes("Level 1 (geführt"));
assert.ok(instructions.includes("Level 2 (Transfer"));
assert.doesNotMatch(
  instructions,
  /GESCHICHTE 10|REALSCHULE|MITTELSCHULE|POLITIK UND GESELLSCHAFT/,
);
for (const starter of ["Start-Mac.command", "start-linux.sh"])
  execFileSync("sh", ["-n", join(root, "release", name, starter)]);
console.log(
  "ok: ZIP contains the exact self-contained HTML, cell, all three starters and matching instructions; shell syntax passes.",
);
