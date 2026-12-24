import { execFileSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distHtml = join(rootDir, "dist", "index.html");
const releaseRoot = join(rootDir, "release");
const bundleDirName = "ZAM-Academy-Alternde-Eltern";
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
  "title ZAM Academy - Alternde Eltern",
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
ZAM ACADEMY · FUERSORGE FUER ALTERNDE ELTERN (WELTWISSEN)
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
- Lernbereich 1: Veraenderungen und Notfaelle erkennen
  Ploetzlich verwirrt ist ein Notfall; Beobachten statt deuten;
  Vergesslich, dement oder depressiv?; Hoeren, Sehen und Kontakt.
  Labor: Zeichen-Lotse
- Lernbereich 2: Auf Augenhoehe reden
  Deine Eltern entscheiden; Hilfe anbieten, ohne zu bestimmen; Reden,
  wenn die Erinnerung nicht stimmt; Autofahren ansprechen.
  Labor: Gespraechswerkstatt
- Lernbereich 3: Vorsorge und Ordnung
  Wer darf entscheiden?; Was soll geschehen?; Die Mappe fuer fuenf
  Minuten; Auflegen ist erlaubt.
  Labore: Vorsorge-Kompass, Anruf-Pruefstand
- Lernbereich 4: Das Pflegesystem nutzen
  Pflegegrad beantragen; Leistungen kombinieren; Im Beruf bleiben; Vom
  Krankenhaus nach Hause.
  Labore: Pflegegrad-Rechner, Freistellungs- und Leistungsplaner
- Lernbereich 5: Zu Hause sicher und selbstbestimmt
  Stuerzen vorbeugen; Medikamente, Trinken, Hitze; Wenn es zu Hause
  nicht mehr geht.
  Labor: Zuhause-Check
- Lernbereich 6: Eigene Grenzen, Krise und Abschied
  Aufgaben teilen, Entlastung holen; Bevor es kippt; Abschied und
  Trauer.
  Labor: Belastungswaage

Wenn es ernst ist: Neu und ploetzlich verwirrt, teilnahmslos, einseitig
schwach oder nicht weckbar: 112, auch wenn es wieder vergeht. Dringende
Beschwerden ohne Lebensgefahr ausserhalb der Sprechzeiten: 116 117.
Anruf mit Schock, Eile und Geldforderung: auflegen, die bekannte Nummer
selbst waehlen, 110.
Das Lernpaket ersetzt keine aerztliche oder rechtliche Beratung.

Behalten mit ZAM: Die Zelle "Fürsorge für alternde Eltern (ZAM Academy)"
(88 Karten in 22 Atomen) ist im Academy-Katalog verfuegbar.
Jede Karte fuehrt direkt zur passenden Lektion.
========================================================================
`;
writeFileSync(join(bundleDir, "README-START.txt"), readmeTxt, "utf8");

execFileSync("zip", ["-r", "-q", zipFilePath, bundleDirName], {
  cwd: releaseRoot,
});

console.log(`Created release package: ${zipFilePath}`);
