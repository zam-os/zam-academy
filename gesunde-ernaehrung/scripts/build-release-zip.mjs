import { execFileSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distHtml = join(rootDir, "dist", "index.html");
const releaseRoot = join(rootDir, "release");
const bundleDirName = "ZAM-Academy-Gesunde-Ernaehrung";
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
  "title ZAM Academy - Gesunde Ernaehrung",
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
ZAM ACADEMY · GESUNDE ERNAEHRUNG (WELTWISSEN · VOLLAUSBAU · LB 1–LB 6)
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

Vollausbau (22 Kernlektionen in LB 1–LB 6, 8 Hauptlabore):
- Lernbereich 1: Energie, Saettigung & Fluessigkeit (4 Lektionen +
  Getraenke-/Koffein-/Schlaf-Simulator & Alltagsteller-Baukasten)
- Lernbereich 2: Kritische Mikronaehrstoffe, Kostformen & Grenzen
  (3 Lektionen + Mikronaehrstoff-/Kostform-Pruefstand, DGE Vegan 2024,
  SS 20/43 SGB V, BIOeG & Notruf 112)
- Lernbereich 3: Einkaufen, Etiketten-Detektiv & Budget-Kompetenz
  (4 Lektionen + Etiketten-/Nutri-Score-Detektiv & Grundpreis-/Budget-Pruefstand)
- Lernbereich 4: Schnelle Feierabendkueche, Vorrat & Kuechensicherheit
  (4 Lektionen + Feierabend-/Komponenten-Baukasten, BfR/WHO >= 70 C / < 7 C / 2 h & Acrylamid)
- Lernbereich 5: Fruehe Kindheit, 1 000 Tage & kindgerechte Sicherheit
  (3 Lektionen + Alters- & Lebensmittelsicherheits-Pruefstand 0–6 Jahre:
  Schwangerschaft/Beikost, Honig < 1 J., Nuesse/Karotten/Trauben, Quetschies & Brotdose)
- Lernbereich 6: Familienkueche, Responsive Feeding & Esskultur ohne Machtkampf
  (4 Lektionen + Familien-Esstisch-Pruefstand ohne kuenstlichen Eltern-Score:
  Satter sDOR, druckfreies Mere Exposure, Baukasten-Essen & 2-Anker-Woche)

Behalten mit ZAM: Die Zelle "Gesunde Ernaehrung (ZAM Academy)"
(88 atomare Karten in 22 Atomen) ist im Academy-Katalog verfuegbar.
Jede Karte fuehrt direkt zur passenden Lektion.
========================================================================
`;
writeFileSync(join(bundleDir, "README-START.txt"), readmeTxt, "utf8");

execFileSync("zip", ["-r", "-q", zipFilePath, bundleDirName], {
  cwd: releaseRoot,
});

console.log(`Created release package: ${zipFilePath}`);
