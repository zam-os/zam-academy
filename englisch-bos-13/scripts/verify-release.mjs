import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const name = "ZAM-Academy-Englisch-BOS-13";
const zip = join(root, "release", name + "-offline.zip");
const html = readFileSync(join(root, "dist/index.html"));
assert.deepEqual(
	execFileSync("unzip", ["-p", zip, name + "/" + name + ".html"], {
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
	name + ".html",
	"Start-Windows.bat",
	"Start-Mac.command",
	"start-linux.sh",
	"README-START.txt",
])
	assert.ok(entries.includes(name + "/" + file), "missing " + file);
for (const starter of ["Start-Mac.command", "start-linux.sh"])
	execFileSync("sh", ["-n", join(root, "release", name, starter)]);

const instructions = execFileSync(
	"unzip",
	["-p", zip, name + "/README-START.txt"],
	{ encoding: "utf8" },
);
assert.match(
	instructions,
	/^ZAM ACADEMY · ENGLISH 13 BERUFSOBERSCHULE \(BAVARIA, ALL AUSBILDUNGSRICHTUNGEN\)\n/,
);
assert.doesNotMatch(
	instructions,
	/GYMNASIUM|REALSCHULE|MITTELSCHULE|ENGLISH 12|ENGLISH 11|ENGLISH 10\b/i,
);
const outline = JSON.parse(
	readFileSync(join(root, "src/curriculum/outline.json"), "utf8"),
);
const lessons = outline.stages.flatMap(({ id }) =>
	JSON.parse(readFileSync(join(root, "src/curriculum/stages/" + id + ".json"), "utf8")),
);
const cell = JSON.parse(readFileSync(join(root, "cell.json"), "utf8"));
const cards = cell.atoms.flatMap((atom) => atom.practice_items).length;
assert.ok(
	instructions.includes("The package contains " + lessons.length + " lessons"),
	"the start notes name the real lesson count",
);
assert.ok(
	instructions.includes("The " + cards + " linked ZAM cards"),
	"the start notes name the real card count",
);
console.log(
	"ok: ZIP contains the exact self-contained HTML, all three starters and instructions; shell syntax passes.",
);
