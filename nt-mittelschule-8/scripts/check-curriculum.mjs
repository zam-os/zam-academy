// Checks coverage.json against the official LehrplanPLUS pages of
// Natur und Technik 8 (Mittelschule): the SHA-256 of each snapshot and,
// for every covered section, the exact wording and order of each
// Kompetenzerwartung. Usage (from the package folder):
//   node scripts/check-curriculum.mjs <R8.html> <M8.html>
// Download both pages with a browser User-Agent first, for example
//   curl -sL --compressed -A "Mozilla/5.0" -o R8.html https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/8/nt/regelklasse
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const coverage = JSON.parse(readFileSync(new URL("../coverage.json", import.meta.url), "utf8"));
const paths = process.argv.slice(2);
assert.equal(paths.length, 2, "Pass the R8 and M8 curriculum HTML snapshots, in that order.");

// The page lists one "Kompetenzerwartungen" block per section, in this order.
const SECTIONS = ["1", "2.1", "2.2", "2.3", "2.4", "2.5", "3.1", "3.2", "3.3", "3.4", "3.5", "4.1", "4.2", "4.3", "4.4"];

const normalize = (text) =>
	text
		.replace(/&#x([\da-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
		.replace(/&#(\d+);/g, (_, decimal) => String.fromCodePoint(Number(decimal)))
		.replace(/&(nbsp|amp|ndash|mdash|quot|rsquo);/g, (_, entity) => ({ nbsp: " ", amp: "&", ndash: "–", mdash: "—", quot: '"', rsquo: "’" })[entity])
		.replace(/\s+/g, " ")
		.trim();

for (const [i, track] of ["R", "M"].entries()) {
	const source = readFileSync(paths[i]);
	assert.equal(createHash("sha256").update(source).digest("hex"), coverage.curriculum_sha256[track], `${track}8: snapshot differs from the one checked`);
	const raw = source.toString("utf8");
	assert.match(raw.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] ?? "", /LehrplanPLUS.*Mittelschule.*8.*Natur und Technik/);
	const html = raw.replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
	const blocks = [...html.matchAll(/Kompetenzerwartungen<\/h[34]>\s*<p>[^<]*<\/p>\s*<ul>([\s\S]*?)<\/ul>/g)].map(([, list]) =>
		[...list.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, item]) => normalize(item.replace(/<[^>]*>/g, ""))),
	);
	assert.equal(blocks.length, SECTIONS.length, `${track}8: expected ${SECTIONS.length} sections`);
	const official = coverage.scope.sections.flatMap((section) => {
		const list = blocks[SECTIONS.indexOf(section)];
		return list.map((competence) => ({ lb: section, competence }));
	});
	const rows = coverage.rows.filter((row) => row.track === track).map(({ lb, competence }) => ({ lb, competence }));
	assert.deepEqual(rows, official);
	console.log(`${track}8: ${rows.length} verbatim expectations in ${coverage.scope.sections.length} sections; zero missing or changed.`);
}
