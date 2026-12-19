import { execFileSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const distHtml = join(rootDir, "dist", "index.html");
const releaseRoot = join(rootDir, "release");
const bundleDirName = "ZAM-Academy-Geschichte-Politik-13-Berufsoberschule";
const bundleDir = join(releaseRoot, bundleDirName);
const zipFilePath = join(
  releaseRoot,
  "ZAM-Academy-Geschichte-Politik-13-Berufsoberschule-offline.zip",
);
const appFile = "ZAM-Academy-Geschichte-Politik-13-Berufsoberschule.html";

if (!existsSync(distHtml)) {
  throw new Error(`Missing built file at ${distHtml}. Please run "npm run build" first.`);
}

rmSync(releaseRoot, { recursive: true, force: true });
mkdirSync(bundleDir, { recursive: true });

copyFileSync(distHtml, join(bundleDir, appFile));
copyFileSync(join(rootDir, "cell.json"), join(bundleDir, "gpug-bos-13-cell.json"));

const winBat = [
  "@echo off",
  "title Geschichte/Politik und Gesellschaft 13 Berufsoberschule · ZAM Academy",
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
ZAM ACADEMY · GESCHICHTE/POLITIK UND GESELLSCHAFT 13 BERUFSOBERSCHULE (LehrplanPLUS Bayern)
========================================================================

SOFORT-START OHNE INSTALLATION
1. Entpacke dieses ZIP-Archiv in einen beliebigen Ordner.
2. Starte die App per Doppelklick:
   - Windows: "Start-Windows.bat" oder "${appFile}"
   - macOS:   "${appFile}" oder "Start-Mac.command"
   - Linux:   "${appFile}" oder "./start-linux.sh"

Keine Installation, kein Server und kein Internet erforderlich.
Lernstand und eigene Texte bleiben im aktuellen Browserprofil. Bei einem
geteilten Benutzerkonto löscht „Lokalen Fortschritt zurücksetzen“ im
Lernpfad am Ende der Sitzung den Lernstand und die Texte.

Oben in der App wechselst du zwischen
- Level 1 (geführt: Leitfragen helfen) und
- Level 2 (Transfer: selbständig begründen).

Die Datei "gpug-bos-13-cell.json" enthält die 99 Lernkarten zum Paket.
Jede Karte ist mit ihrer Lektion verknüpft.
========================================================================
`;
writeFileSync(join(bundleDir, "README-START.txt"), readmeTxt, "utf8");

execFileSync("zip", ["-r", "-q", zipFilePath, bundleDirName], { cwd: releaseRoot });

console.log(`Created release package: ${zipFilePath}`);
