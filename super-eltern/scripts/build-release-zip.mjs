import { execFileSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distHtml = join(rootDir, "dist", "index.html");
const releaseRoot = join(rootDir, "release");
const bundleDirName = "ZAM-Academy-Super-Eltern";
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
  "title ZAM Academy - Super-Mom / Super-Dad",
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
ZAM ACADEMY · SUPER-MOM / SUPER-DAD (WELTWISSEN · LB 1–LB 6)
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

Vollausbau (22 Kernlektionen in LB 1-LB 6, 8 Hauptlabore):
- Lernbereich 1: Entwicklung, Bindung & altersgerechte Beduerfnisse (0-10 J.)
  (4 Lektionen + Alters- & Beduerfnis-Kompass 0-10 J. sowie
  Schlaf- & SIDS-Sicherheits-Pruefstand inkl. Familienbett-Regeln,
  NZFH-Schuetteltrauma-Notfallkette und § 1631 Abs. 2 BGB)
- Lernbereich 2: Emotionale Co-Regulation, gewaltfreie Grenzen & Familienfrieden
  (4 Lektionen + Alltagskonflikt- & Co-Regulations-Pruefstand inkl.
  2-Uhr-Nachtkrise mit realen 24/7-Hilfen, autoritative Fuehrung,
  Reparatur ohne Beschamung und Scaffolding)
- Lernbereich 3: Spielen, Sprache & 0-Euro-Freizeit statt Event-Stress
  (4 Lektionen + 0-Euro-Spiel-, Bewegungs- & Freizeit-Baukasten mit
  altersgenauen BIOeG-/WHO-Richtwerten inkl. < 1 J. Bauchlage,
  dialogischem Vorlesen und 0-Euro-Freizeit)
- Lernbereich 4: Kindersicherheit, Unfallpraevention & Medienbegleitung
  (4 Lektionen + Akuter Kinder- & Haushaltssicherheits-Pruefstand sowie
  AWMF-S2k-Medien- & Bildschirmzeit-Pruefstand: Ertrinken, Knopfzellen,
  StVO §§ 21/21a, Vorsorge U1-U9 + neue U10, JuSchG §§ 12/14 & Sharenting)
- Lernbereich 5: Raus aus der Isolation: Familiengemeinschaft & Freundschaften
  (3 Lektionen + Gemeinschafts- & Spielverabredungs-Pruefstand: offene Treffs,
  Streit unter Kindern, 0-Euro-Waldtreff, Abhol-Tausch, § 832 BGB, § 43 SGB VIII)
- Lernbereich 6: Co-Parenting, Eltern-Energie & professionelle Hilfen
  (3 Lektionen + Eltern-Energie- & BR^2-Ressourcen-Waage: §§ 1627, 1684, 1687,
  1687b BGB, Fruehe Hilfen, § 28 SGB VIII, Depression nach der Geburt,
  Schutz vor sexualisierter Gewalt)

Behalten mit ZAM: Die Zelle "Super-Mom / Super-Dad (ZAM Academy)"
(88 atomare Karten in 22 Atomen) ist im Academy-Katalog verfuegbar.
Jede Karte fuehrt direkt zur passenden Lektion.
========================================================================
`;
writeFileSync(join(bundleDir, "README-START.txt"), readmeTxt, "utf8");

execFileSync("zip", ["-r", "-q", zipFilePath, bundleDirName], {
  cwd: releaseRoot,
});

console.log(`Created release package: ${zipFilePath}`);
