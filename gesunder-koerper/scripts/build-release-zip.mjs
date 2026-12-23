import { execFileSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distHtml = join(rootDir, "dist", "index.html");
const releaseRoot = join(rootDir, "release");
const bundleDirName = "ZAM-Academy-Gesunder-Koerper";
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
  "title ZAM Academy - Gesunder Koerper",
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
ZAM ACADEMY · GESUNDER KOERPER IM ALLTAG (WELTWISSEN)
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
- Lernbereich 1: Schlafen
  Schlafdruck und innere Uhr; Genug Schlaf, weniger Mythen; Wenn Schlaf
  zum Problem wird; Schlafen im Schichtdienst.
  Labore: Schlafdruck & innere Uhr, Schlafproblem-Lotse
- Lernbereich 2: In Bewegung kommen
  Sicher starten, rechtzeitig stoppen; Deine Bewegungswoche; Schritte,
  Puste und Uhren; Weniger sitzen, kurz und kraeftig.
  Labore: Warnzeichen-Lotse, Wochen-Bewegungsbudget
- Lernbereich 3: Grundkraft
  Wie wenig Krafttraining reicht?; Fuenf Bewegungen ohne Geraete;
  Schritt fuer Schritt schwerer; Sicher stehen, stark altern.
  Labor: Kraft-Steigerungs-Planer
- Lernbereich 4: Ruecken & Gelenke
  Warum der Ruecken schmerzt; Aktiv bleiben, Warnzeichen kennen; Lasten
  klug bewegen; Schreibtisch, Nacken, Knie.
  Labor: Hebel- & Ruecken-Pruefstand
- Lernbereich 5: Belastung steuern
  Mehr machen, ohne sich zu ueberladen; Nach dem Infekt zurueck;
  Bewegung bei Hitze und Sonne.
  Labor: Belastungs-, Infekt- & Hitze-Planer
- Lernbereich 6: Notfaelle & Vorsorge
  Die ersten Minuten; Die grossen Hebel fuers Herz; Vorsorge informiert
  waehlen.
  Labor: Vorsorge- & Frueherkennungs-Kompass

Wenn es ernst ist: Bei Lebensgefahr 112, zum Beispiel bei Druck in der
Brust, ploetzlicher Laehmung oder Zusammenbruch. Rueckenschmerz mit
Taubheit am Gesaess oder gestoerter Blase: sofort ins Krankenhaus,
sonst 112. Dringende Beschwerden
ohne Lebensgefahr ausserhalb der Sprechzeiten: 116 117.
Das Lernpaket ersetzt keine aerztliche oder rechtliche Beratung und
keinen Erste-Hilfe-Kurs.

Behalten mit ZAM: Die Zelle "Gesunder Körper im Alltag (ZAM Academy)"
(88 Karten in 22 Atomen) ist im Academy-Katalog verfuegbar.
Jede Karte fuehrt direkt zur passenden Lektion.
========================================================================
`;
writeFileSync(join(bundleDir, "README-START.txt"), readmeTxt, "utf8");

execFileSync("zip", ["-r", "-q", zipFilePath, bundleDirName], {
  cwd: releaseRoot,
});

console.log(`Created release package: ${zipFilePath}`);
