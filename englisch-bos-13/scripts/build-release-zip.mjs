import { execFileSync } from "node:child_process";
import {
	chmodSync,
	copyFileSync,
	existsSync,
	mkdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const input = join(root, "dist/index.html");
if (!existsSync(input)) throw new Error("Run npm run build first.");
const release = join(root, "release");
const name = "ZAM-Academy-Englisch-BOS-13";
const bundle = join(release, name);
const app = name + ".html";

rmSync(release, { recursive: true, force: true });
mkdirSync(bundle, { recursive: true });
copyFileSync(input, join(bundle, app));

writeFileSync(
	join(bundle, "Start-Windows.bat"),
	"@echo off\r\ntitle Englisch 13 Berufsoberschule · ZAM Academy\r\n" +
		'start "" "%~dp0' + app + '"\r\n',
);
writeFileSync(
	join(bundle, "Start-Mac.command"),
	'#!/bin/sh\nDIR="$(cd "$(dirname "$0")" && pwd)"\nopen "$DIR/' + app + '"\n',
);
writeFileSync(
	join(bundle, "start-linux.sh"),
	'#!/bin/sh\nDIR="$(cd "$(dirname "$0")" && pwd)"\n' +
		"if command -v xdg-open >/dev/null 2>&1; then\n" +
		'  xdg-open "$DIR/' + app + '"\n' +
		"elif command -v gio >/dev/null 2>&1; then\n" +
		'  gio open "$DIR/' + app + '"\n' +
		"else\n" +
		'  echo "Open $DIR/' + app + ' in your web browser."\n' +
		"fi\n",
);
chmodSync(join(bundle, "Start-Mac.command"), 0o755);
chmodSync(join(bundle, "start-linux.sh"), 0o755);

// The counts in the start notes come from the package itself, never from memory.
const outline = JSON.parse(
	readFileSync(join(root, "src/curriculum/outline.json"), "utf8"),
);
const lessons = outline.stages.flatMap(({ id }) =>
	JSON.parse(readFileSync(join(root, "src/curriculum/stages/" + id + ".json"), "utf8")),
);
const cell = JSON.parse(readFileSync(join(root, "cell.json"), "utf8"));
const cards = cell.atoms.flatMap((atom) => atom.practice_items).length;

const notes = [
	"ZAM ACADEMY · ENGLISH 13 BERUFSOBERSCHULE (BAVARIA, ALL AUSBILDUNGSRICHTUNGEN)",
	"",
	"1. Extract this ZIP into a folder.",
	"2. Open " + app + " in a modern browser, or use the included",
	"   Windows, macOS or Linux launcher.",
	"",
	"No installation, server or internet connection is needed for the lessons.",
	"The teaching language is German with original English practice materials.",
	"The package contains " + lessons.length + " lessons across six stages.",
	"Progress and drafts stay in this browser. Some file:// browsers restrict",
	"local storage; the app explains when saving is unavailable.",
	"",
	"Level 1 counts towards core progress; Level 2 adds transfer practice.",
	"The visual workshop and Level 1 tasks count towards core progress.",
	"Listening uses only an already installed English voice. If none is available,",
	"a partner can read the accessible transcript. Source links need internet.",
	"",
	"The " + cards + " linked ZAM cards are prepared in cell.json.",
	"Using this offline app does not change a personal ZAM library.",
	"",
	"Version 0.0 indicates that teacher review is pending.",
	"",
].join("\n");
writeFileSync(join(bundle, "README-START.txt"), notes, "utf8");

const zipFile = join(release, name + "-offline.zip");
execFileSync("zip", ["-r", "-q", zipFile, name], { cwd: release });
console.log("Created " + zipFile);
