import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distIndex = resolve(root, "dist/index.html");
const zipPath = resolve(
	root,
	"release/ZAM-Academy-Englisch-Mittelschule-10.zip",
);

if (!existsSync(distIndex)) throw new Error(`Missing ${distIndex}`);
if (!existsSync(zipPath)) throw new Error(`Missing ${zipPath}`);

const html = readFileSync(distIndex, "utf8");
for (const pattern of [
	/<script[^>]+src=["']https?:/i,
	/<link[^>]+rel=["']stylesheet["'][^>]+href=["']https?:/i,
	/<iframe[^>]+src=["']https?:/i,
	/<script[^>]+src=/i,
]) {
	if (pattern.test(html)) {
		throw new Error(
			`External runtime request tag found in dist/index.html: ${pattern}`,
		);
	}
}

for (const forbidden of [
	/englisch-mittelschule-9/i,
	/\be9-[a-z]/i,
	/Englisch 9\.? Klasse/i,
	/\bR9\b/,
]) {
	if (forbidden.test(html)) {
		throw new Error(`Copied package identifier found in dist/index.html: ${forbidden}`);
	}
}
for (const required of [
	"Englisch 10",
	"Lektionen · zwei Aufgabenstufen",
	"Lokal gespeichert",
]) {
	if (!html.includes(required)) {
		throw new Error(
			`dist/index.html is missing expected release text: ${required}`,
		);
	}
}

const listing = execFileSync("unzip", ["-l", zipPath], { encoding: "utf8" });
for (const entry of ["index.html", "README.txt"]) {
	if (!listing.includes(entry)) {
		throw new Error(`Release ZIP missing expected entry: ${entry}`);
	}
}
const readme = execFileSync("unzip", ["-p", zipPath, "README.txt"], {
	encoding: "utf8",
});
for (const required of [
	"Englisch 10. Klasse Mittelschule",
	"36 M10-Lektionen",
	"M-Zug (M10)",
]) {
	if (!readme.includes(required)) {
		throw new Error(`README.txt is missing expected release text: ${required}`);
	}
}

console.log(
	`verify-release: ${zipPath} OK (single-file dist, 0 external script/css/iframe tags)`,
);
