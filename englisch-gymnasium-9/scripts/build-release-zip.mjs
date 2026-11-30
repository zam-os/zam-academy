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
const bundleDirName = "ZAM-Academy-Englisch-Gymnasium-9";
const bundleDir = join(releaseRoot, bundleDirName);
const zipFilePath = join(
	releaseRoot,
	"ZAM-Academy-Englisch-Gymnasium-9-offline.zip",
);
const appFile = "ZAM-Academy-Englisch-Gymnasium-9.html";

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
	"title Englisch 9 Gymnasium (1. Fremdsprache) · ZAM Academy",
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

const readmeTxt = `ZAM ACADEMY · ENGLISH 9 GYMNASIUM (FIRST FOREIGN LANGUAGE) · BAVARIA

1. Extract this ZIP into a folder.
2. Open "${appFile}" in a modern browser, or use the included
   Windows, macOS or Linux launcher.

No installation, server or internet connection is needed for the lessons.
The teaching language is German with original English practice materials.
Progress and drafts stay in this browser. Some file:// browsers restrict
local storage; the app explains when saving is unavailable.

Level 1 counts towards core progress; Level 2 adds transfer practice.
The visual workshop and Level 1 tasks count towards core progress.
Listening uses only an already installed English voice. If none is available,
a partner can read the accessible transcript. Source links need internet.

The 88 linked ZAM cards are prepared in cell.json.
Using this offline app does not change a personal ZAM library.
`;
writeFileSync(join(bundleDir, "README-START.txt"), readmeTxt, "utf8");

try {
	execFileSync("zip", ["-r", "-q", zipFilePath, bundleDirName], {
		cwd: releaseRoot,
	});
} catch (error) {
	// Windows without Info-ZIP: the built-in bsdtar writes the same archive.
	if (error?.code !== "ENOENT" || process.platform !== "win32") throw error;
	const tar = join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe");
	execFileSync(tar, ["-a", "-c", "-f", zipFilePath, bundleDirName], {
		cwd: releaseRoot,
	});
}

console.log(`Created release package: ${zipFilePath}`);
