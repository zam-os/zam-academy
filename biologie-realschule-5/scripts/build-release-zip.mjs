import { execFileSync } from "node:child_process";
import {
	chmodSync,
	copyFileSync,
	existsSync,
	mkdirSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const input = join(root, "dist/index.html");
if (!existsSync(input)) throw new Error("Run npm run build first.");
const release = join(root, "release");
const name = "ZAM-Academy-Biologie-5";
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
writeFileSync(
	join(bundle, "README-START.txt"),
	`ZAM ACADEMY · BIOLOGIE 5 REALSCHULE

1. ZIP entpacken.
2. ${app} im Browser öffnen oder den passenden Starter nutzen.

25 Lektionen in fünf Schritten mit Bildern zum Anfassen und 75 Werkstattrunden.
Beim Üben kommen ein Schnellcheck, drei Aufgaben mit Tipp und zwei freiwillige
Bonusaufgaben. Karten lassen sich ziehen oder antippen.
Keine Installation und kein Server nötig. Fortschritt und eigene Entwürfe
bleiben im Browser. Bei gesperrtem Speicher erscheint ein Hinweis.

Quellen & Praxis enthält die Druckansicht mit Aufgaben und getrennten Lösungen.
Eigene Antworten werden per Mustervergleich und Selbsteinschätzung geübt;
Mikroskopieren, echte Beobachtungen, Experimente und Unterrichtsfeedback kommen hinzu.

Die 50 zugehörigen ZAM-Karten stehen im Academy-Katalog.
Externe Quellen öffnen nur auf Klick und brauchen eine Verbindung.
`,
);
const zip = join(release, `${name}-offline.zip`);
execFileSync("zip", ["-r", "-q", zip, name], { cwd: release });
console.log(`Created ${zip}`);
