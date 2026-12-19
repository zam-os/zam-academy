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

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distHtml = join(rootDir, "dist", "index.html");
const releaseRoot = join(rootDir, "release");
const bundleDirName = "ZAM-Academy-Politik-12-FOS";
const bundleDir = join(releaseRoot, bundleDirName);
const zipFilePath = join(
  releaseRoot,
  "ZAM-Academy-Politik-12-FOS-offline.zip",
);
const appFile = "ZAM-Academy-Politik-12-FOS.html";

if (!existsSync(distHtml)) {
  throw new Error(
    `Missing built file at ${distHtml}. Please run "npm run build" first.`,
  );
}

rmSync(releaseRoot, { recursive: true, force: true });
mkdirSync(bundleDir, { recursive: true });

copyFileSync(distHtml, join(bundleDir, appFile));

const winBat = [
  "@echo off",
  "title Politik und Gesellschaft 12 FOS · ZAM Academy",
  `start "" "%~dp0${appFile}"`,
  "",
].join("\r\n");
writeFileSync(join(bundleDir, "Start-Windows.bat"), winBat, "utf8");

const macCommand = [
  "#!/bin/sh",
  'DIR="$(cd "$(dirname "$0")" && pwd)"',
  `open "$DIR/${appFile}"`,
  "",
].join("\n");
const macCommandPath = join(bundleDir, "Start-Mac.command");
writeFileSync(macCommandPath, macCommand, "utf8");
chmodSync(macCommandPath, 0o755);

const linuxSh = [
  "#!/bin/sh",
  'DIR="$(cd "$(dirname "$0")" && pwd)"',
  "if command -v xdg-open >/dev/null 2>&1; then",
  `  xdg-open "$DIR/${appFile}"`,
  "elif command -v gio >/dev/null 2>&1; then",
  `  gio open "$DIR/${appFile}"`,
  "else",
  `  echo "Open $DIR/${appFile} in your web browser."`,
  "fi",
  "",
].join("\n");
const linuxShPath = join(bundleDir, "start-linux.sh");
writeFileSync(linuxShPath, linuxSh, "utf8");
chmodSync(linuxShPath, 0o755);

const readmeTxt = `========================================================================
ZAM ACADEMY · POLITIK UND GESELLSCHAFT 12 FACHOBERSCHULE (LehrplanPLUS Bayern)
========================================================================

SOFORT-START OHNE INSTALLATION
1. Entpacke dieses ZIP-Archiv in einen beliebigen Ordner.
2. Starte die App per Doppelklick:
   - Windows: "Start-Windows.bat" oder "${appFile}"
   - macOS:   "${appFile}" oder "Start-Mac.command"
   - Linux:   "${appFile}" oder "./start-linux.sh"

Keine Installation, kein Server und kein Internet erforderlich.
Dein Fortschritt und deine eigenen Texte bleiben lokal im Browser gespeichert.

Hinweis für Eltern und Lehrkräfte (Mehrbenutzergeräte):
Der Browser trennt Lernstand und eigene Texte pro Benutzerkonto, Browser,
Profil und Herkunft. Wenn sich mehrere Schülerinnen und Schüler ein Gerät
mit demselben Benutzerkonto teilen, sollten am Ende über „Lokalen
Fortschritt zurücksetzen“ der Lernstand und alle Texte gelöscht werden.

Der Lernpfad folgt dem Fachlehrplan für alle Ausbildungsrichtungen:
29 Pflichtlektionen und 13 Lektionen zu Wahlthemen (LB 3), Wahlmodulen
(LB 4) und aktuellen Herausforderungen (LB 5). Bearbeite die Wahllektionen,
die deine Klasse gewählt hat; der Fortschritt zählt die Pflichtlektionen.

In einer Lektion wählst du unter „Arbeitsweise“ zwischen
- „Level 1 · mit Leitfragen“ und
- „Level 2 · Transfer“.

Behalten mit ZAM: Die Zelle "Politik und Gesellschaft 12 FOS (ZAM Academy)"
hält, was du hier geübt hast. Jede Karte verlinkt die Lektion, in der du geübt hast.
========================================================================
`;
writeFileSync(join(bundleDir, "README-START.txt"), readmeTxt, "utf8");

execFileSync("zip", ["-r", "-q", zipFilePath, bundleDirName], {
  cwd: releaseRoot,
});

console.log(`Created release package: ${zipFilePath}`);
