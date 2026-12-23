import { execFileSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distHtml = join(rootDir, "dist", "index.html");
const releaseRoot = join(rootDir, "release");
const bundleDirName = "ZAM-Academy-Traegheit-Besiegen";
const bundleDir = join(releaseRoot, bundleDirName);
const zipFilePath = join(releaseRoot, `${bundleDirName}-offline.zip`);
const appFile = `${bundleDirName}.html`;

if (!existsSync(distHtml)) {
  throw new Error(`Missing built file at ${distHtml}. Please run "npm run build" first.`);
}

rmSync(releaseRoot, { recursive: true, force: true });
mkdirSync(bundleDir, { recursive: true });

copyFileSync(distHtml, join(bundleDir, appFile));

const winBat = [
  "@echo off",
  "title ZAM Academy - Traegheit besiegen",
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
ZAM ACADEMY · TRAEGHEIT BESIEGEN & ECHTE ERHOLUNG (WELTWISSEN)
========================================================================

SOFORT-START OHNE INSTALLATION
1. Entpacke dieses ZIP-Archiv in einen beliebigen Ordner.
2. Starte die App per Doppelklick:
   - Windows: "Start-Windows.bat" oder "${appFile}"
   - macOS:   "${appFile}" oder "Start-Mac.command"
   - Linux:   "${appFile}" oder "./start-linux.sh"

Die App benoetigt keine Installation, keinen Server und keine externe
Verbindung. Verlinkte Quellen oeffnen sich im Browser, sobald eine
Internetverbindung besteht.
Fortschritt und eigene Texte bleiben lokal in diesem Browserprofil.
Auf geteilten Geraeten loeschst du am Ende beides ueber
"Lokalen Fortschritt zuruecksetzen" im Lernpfad.

In einer Lektion wechselst du zwischen beiden Arbeitsweisen:
- Level 1 · mit Leitfragen
- Level 2 · Transfer (neuer Alltagsfall)

Inhalt (22 Lektionen, 8 Hauptlabore):
- Lernbereich 1: Erschoepfung verstehen
  Das Erholungsparadox; Muede, leer oder unterfordert?; Umgebung schlaegt
  Willenskraft; Warnzeichen erkennen, Hilfe holen.
  Labore: Erholungs-Modell, Warnzeichen- und Hilfe-Lotse
- Lernbereich 2: Anfangen statt aufschieben
  Aufschieben ist kein Charakterfehler; Der erste Handgriff;
  Wenn-Dann-Plaene, die halten; Zeit schaetzen, Puffer, Streichen.
  Labore: Startschwellen-Werkstatt, Wenn-Dann-Plan-Werkstatt
- Lernbereich 3: Scheinerholung erkennen
  Erholung oder Flucht?; Serien und Spiele mit Schlusspunkt; Das Handy
  unattraktiver machen; Das Glas am Abend.
  Labor: Handy- und Reibungs-Pruefstand
- Lernbereich 4: Echte Erholung
  Vier Wege, sich zu erholen; Pausen, die etwas bringen; Bewegung und
  Natur als Energiequelle; Menschen, Hobby, Sinn.
  Labor: Erholungs-Mix-Planer
- Lernbereich 5: Feierabend & Abend
  Wirklich Feierabend machen; Offenes parken, Gruebeln unterbrechen;
  Zu spaet ins Bett, zu muede am Steuer.
  Labor: Feierabend-, Ruhezeit- & Heimweg-Planer
- Lernbereich 6: Stabil bleiben & Belastung senken
  Gewohnheiten fuer schlechte Tage; Eine Woche mit Erholung und Neustart;
  Wenn die Last das Problem ist.
  Labor: Belastungs-Waage & Wochen-Planer

Wenn es ernst ist: Bei Lebensgefahr 112. Zum Reden Tag und Nacht:
TelefonSeelsorge 0800 1110111, 0800 1110222 oder 116 123.
Das Lernpaket ersetzt keine aerztliche, therapeutische oder rechtliche
Beratung.

Behalten mit ZAM: Die Zelle "Trägheit besiegen & echte Erholung (ZAM Academy)"
(88 Karten in 22 Atomen) ist im Academy-Katalog verfuegbar.
Jede Karte fuehrt direkt zur passenden Lektion.
========================================================================
`;
writeFileSync(join(bundleDir, "README-START.txt"), readmeTxt, "utf8");

execFileSync("zip", ["-r", "-q", zipFilePath, bundleDirName], {
  cwd: releaseRoot,
});

console.log(`Created release package: ${zipFilePath}`);
