import { execFileSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distHtml = join(rootDir, "dist", "index.html");
const releaseRoot = join(rootDir, "release");
const bundleDirName = "ZAM-Academy-Franzoesisch-12";
const bundleDir = join(releaseRoot, bundleDirName);
const zipFilePath = join(releaseRoot, "ZAM-Academy-Franzoesisch-12-offline.zip");
const appFile = "ZAM-Academy-Franzoesisch-12.html";

if (!existsSync(distHtml)) {
  throw new Error(`Missing built file at ${distHtml}. Please run "npm run build" first.`);
}

rmSync(releaseRoot, { recursive: true, force: true });
mkdirSync(bundleDir, { recursive: true });

copyFileSync(distHtml, join(bundleDir, appFile));

const winBat = [
  "@echo off",
  "title Französisch 12 Fachoberschule · ZAM Academy",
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
ZAM ACADEMY · FRANZÖSISCH 12 FACHOBERSCHULE (LehrplanPLUS Bayern)
========================================================================

SOFORT-START OHNE INSTALLATION
1. Entpacke dieses ZIP-Archiv in einen beliebigen Ordner.
2. Starte die App per Doppelklick:
   - Windows: "Start-Windows.bat" oder "${appFile}"
   - macOS:   "${appFile}" oder "Start-Mac.command"
   - Linux:   "${appFile}" oder "./start-linux.sh"

Die App benötigt keine Installation, keinen Server und keine externe Verbindung.
Zum Öffnen der verlinkten Quellen brauchst du eine Internetverbindung.
Fortschritt und deine eigenen Texte bleiben in diesem Browser, sofern er
lokales Speichern erlaubt. Bei gesperrtem Speicher zeigt die App einen Hinweis.

Wähle AHR, Grundkurs, Aufbaukurs oder Französisch fortgeführt auf der Lernlandkarte.
Die Hörübungen und Transkripte sind in der HTML-Datei enthalten.
Synthetic French speech: Piper fr_FR-siwis-medium, based on the SIWIS French
Speech Synthesis Database by Junichi Yamagishi, Pierre-Edouard Honnet,
Philip Garner and Alexandros Lazaridis, University of Edinburgh (2017).
https://doi.org/10.7488/ds/1705 · https://creativecommons.org/licenses/by/4.0/

In jeder Lektion wechselst du oben zwischen
- Niveau 1 (Schreibaufgabe mit Leitfragen) und
- Niveau 2 (Übertragen auf eine neue Situation, mit Hinweisen).

Behalten mit ZAM: Die Zelle "Französisch 12 Fachoberschule (ZAM Academy)" ist im
Academy-Katalog verfügbar. Jede Karte führt direkt zur passenden Lektion.
========================================================================
`;
writeFileSync(join(bundleDir, "README-START.txt"), readmeTxt, "utf8");

execFileSync("zip", ["-r", "-q", zipFilePath, bundleDirName], {
  cwd: releaseRoot,
});

console.log(`Created release package: ${zipFilePath}`);
