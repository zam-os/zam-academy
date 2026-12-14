import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const name = "ZAM-Academy-Deutsch-BOS-12";
const zip = join(root, "release", `${name}-offline.zip`);
const html = readFileSync(join(root, "dist/index.html"));
assert.deepEqual(
	execFileSync("unzip", ["-p", zip, `${name}/${name}.html`], {
		maxBuffer: html.length + 1024,
	}),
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
for (const starter of ["Start-Mac.command", "start-linux.sh"])
	execFileSync("sh", ["-n", join(root, "release", name, starter)]);
const instructions = execFileSync(
	"unzip",
	["-p", zip, `${name}/README-START.txt`],
	{ encoding: "utf8" },
);
assert.match(instructions, /^ZAM ACADEMY · DEUTSCH 12 BERUFSOBERSCHULE\n/);
assert.doesNotMatch(
	instructions,
	/FACHOBERSCHULE|REALSCHULE|MITTELSCHULE|GYMNASIUM|DEUTSCH 5|DEUTSCH 6|DEUTSCH 7|DEUTSCH 8|DEUTSCH 9|DEUTSCH 10\b/i,
);
const lessons = ["lb1-sprechen", "lb2-lesen", "lb3-schreiben", "lb4-sprache"].flatMap(
	(file) => JSON.parse(readFileSync(join(root, `src/curriculum/${file}.json`), "utf8")),
);
assert.ok(
	instructions.includes(`The package contains ${lessons.length} lessons`),
	"the start notes name the real lesson count",
);
console.log(
	"ok: ZIP contains the exact self-contained HTML, all three starters and instructions; shell syntax passes.",
);
