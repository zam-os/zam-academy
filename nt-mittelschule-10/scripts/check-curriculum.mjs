// Checks coverage.json against the official LehrplanPLUS pages of
// Natur und Technik 10 (Mittelschule, Mittlere-Reife-Klasse; there is no
// Regelklasse in Grade 10): the SHA-256 of the snapshot and, for every
// covered section, the exact wording and order of each Kompetenzerwartung.
// Usage (from the package folder):
//   node scripts/check-curriculum.mjs             # the snapshot in tests/fixtures (CI)
//   node scripts/check-curriculum.mjs <M10.html>
// The committed snapshot was fetched on 2026-12-05. To check the live page,
// download it with a browser User-Agent first:
//   curl -sL --compressed -A "Mozilla/5.0" -o M10.html https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/10/nt/mittlere-reife-klasse
// A changed page fails the SHA-256 check: read it, update coverage.json, and
// replace the snapshot and curriculum_sha256 together.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const coverage = JSON.parse(readFileSync(new URL("../coverage.json", import.meta.url), "utf8"));
const given = process.argv.slice(2);
assert.ok(given.length <= 1, "Pass no argument (committed snapshot) or the M10 curriculum HTML snapshot.");
const paths = given.length ? given : [new URL("../tests/fixtures/curriculum-m10.html", import.meta.url)];

// The page lists one "Kompetenzerwartungen" block per section, in this order.
const SECTIONS = ["1", "2", "3.1", "3.2", "3.3", "3.4", "4.1", "4.2", "4.3"];

const normalize = (text) =>
	text
		.replace(/&#x([\da-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
		.replace(/&#(\d+);/g, (_, decimal) => String.fromCodePoint(Number(decimal)))
		.replace(/&(nbsp|amp|ndash|mdash|quot|rsquo);/g, (_, entity) => ({ nbsp: " ", amp: "&", ndash: "–", mdash: "—", quot: '"', rsquo: "’" })[entity])
		.replace(/\s+/g, " ")
		.trim();

for (const [i, track] of ["M"].entries()) {
	const source = readFileSync(paths[i]);
	assert.equal(createHash("sha256").update(source).digest("hex"), coverage.curriculum_sha256[track], `${track}10: snapshot differs from the one checked`);
	const raw = source.toString("utf8");
	assert.match(raw.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] ?? "", /LehrplanPLUS.*Mittelschule.*10.*Natur und Technik/);
	const html = raw.replace(/<(dialog|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
	const blocks = [...html.matchAll(/Kompetenzerwartungen<\/h[34]>\s*<p>[^<]*<\/p>\s*<ul>([\s\S]*?)<\/ul>/g)].map(([, list]) =>
		[...list.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, item]) => normalize(item.replace(/<[^>]*>/g, ""))),
	);
	assert.equal(blocks.length, SECTIONS.length, `${track}10: expected ${SECTIONS.length} sections`);
	const official = coverage.scope.sections.flatMap((section) => {
		const list = blocks[SECTIONS.indexOf(section)];
		return list.map((competence) => ({ lb: section, competence }));
	});
	const rows = coverage.rows.filter((row) => row.track === track).map(({ lb, competence }) => ({ lb, competence }));
	assert.deepEqual(rows, official);
	console.log(`${track}10: ${rows.length} verbatim expectations in ${coverage.scope.sections.length} sections; zero missing or changed.`);
}
