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
const name = "ZAM-Academy-Deutsch-BOS-13";
const bundle = join(release, name);
const app = `${name}.html`;
rmSync(release, { recursive: true, force: true });
mkdirSync(bundle, { recursive: true });
copyFileSync(input, join(bundle, app));
writeFileSync(
	join(bundle, "Start-Windows.bat"),
	`@echo off\r\nstart "" "%~dp0${app}"\r\n`,
);
writeFileSync(
	join(bundle, "Start-Mac.command"),
	`#!/bin/sh\nDIR="$(cd "$(dirname "$0")" && pwd)"\nopen "$DIR/${app}"\n`,
);
writeFileSync(
	join(bundle, "start-linux.sh"),
	`#!/bin/sh\nDIR="$(cd "$(dirname "$0")" && pwd)"\nif command -v xdg-open >/dev/null 2>&1; then\n  xdg-open "$DIR/${app}"\nelif command -v gio >/dev/null 2>&1; then\n  gio open "$DIR/${app}"\nelse\n  echo "Öffne $DIR/${app} im Browser."\nfi\n`,
);
chmodSync(join(bundle, "Start-Mac.command"), 0o755);
chmodSync(join(bundle, "start-linux.sh"), 0o755);

// The counts in the start notes come from the package itself, never from memory.
const lessonFiles = ["lb1-sprechen", "lb2-lesen", "lb3-schreiben", "lb4-sprache"];
const lessons = lessonFiles.flatMap((file) =>
	JSON.parse(readFileSync(join(root, `src/curriculum/${file}.json`), "utf8")),
);
const cell = JSON.parse(readFileSync(join(root, "cell.json"), "utf8"));
const cards = cell.atoms.flatMap((atom) => atom.practice_items).length;
writeFileSync(
	join(bundle, "README-START.txt"),
	`ZAM ACADEMY · DEUTSCH 13 BERUFSOBERSCHULE\n\n1. Extract this ZIP.\n2. Open ${app} in your browser or use the matching starter.\n\nNo installation, server or account is needed. The package contains ${lessons.length} lessons,\n${lessons.length * 2} case decisions and guided and transfer tasks across all four curriculum\nareas. All visuals and SVG diagrams are embedded. Drafts and progress remain in\nthis browser.\n\nThe app uses model answers and self-assessment for writing. Class discussions,\ndebates, presentations, scenic play, reading a complete work and independent\nresearch complement the app.\n\nVersion 0.0 indicates that teacher review is pending. The Academy catalog lists\n${cards} ZAM practice cards. Source links require a connection and open on a click.\n`,
);
const zipFile = join(release, `${name}-offline.zip`);
execFileSync("zip", ["-r", "-q", zipFile, name], { cwd: release });
console.log(`Created ${zipFile}`);
