import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/**
 * Installs the cell into a disposable library with the published zam-core and
 * checks what a learner would experience: every card enrols, a second install
 * changes nothing, every card still cites its lesson, every prerequisite points
 * at an atom of this cell without a cycle, and the cell declares neither
 * `replaces` nor `retired_items`.
 *
 *   ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cell.mjs
 */
const root = new URL("../", import.meta.url);
const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const tile = JSON.parse(readFileSync(new URL("cell.json", root), "utf8"));

assert.equal(tile.tile_id, "zam-academy:englisch-fos-12");
assert.ok(!("retired_items" in tile), "the cell retires nothing");
assert.ok(
	tile.atoms.every((atom) =>
		atom.practice_items.every((item) => !("replaces" in item)),
	),
	"no card replaces an older one",
);
assert.ok(
	tile.atoms.every((atom) => atom.curricula.every((entry) => !("track" in entry))),
	"one plan for all Ausbildungsrichtungen: no track",
);

// Every prerequisite edge points at an atom of this cell, and the graph is acyclic.
const byId = new Map(tile.atoms.map((atom) => [atom.id, atom]));
for (const atom of tile.atoms) {
	for (const edge of atom.prerequisites ?? []) {
		assert.ok(byId.has(edge.atom_id), atom.slug + ": unknown prerequisite " + edge.atom_id);
		assert.notEqual(edge.atom_id, atom.id, atom.slug + ": an atom cannot require itself");
	}
}
const visiting = new Set();
const done = new Set();
function visit(atom) {
	if (done.has(atom.id)) return;
	assert.ok(!visiting.has(atom.id), "prerequisite cycle at " + atom.slug);
	visiting.add(atom.id);
	for (const edge of atom.prerequisites ?? []) visit(byId.get(edge.atom_id));
	visiting.delete(atom.id);
	done.add(atom.id);
}
tile.atoms.forEach(visit);

const items = tile.atoms.flatMap((atom) => atom.practice_items);
assert.equal(tile.atoms.length, 39);
assert.equal(items.length, 78);
const dir = mkdtempSync(join(tmpdir(), "zam-englisch-fos-12-"));
const user = tile.atoms[0].id;
let db;
try {
	db = await zam.openDatabase({
		dbPath: join(dir, "library.db"),
		initialize: true,
		useConfiguredCloud: false,
	});
	await zam.installKvtTile(db, tile);
	for (const item of items) await zam.ensureCard(db, item.id, user);
	const before = await db.prepare("SELECT * FROM cards ORDER BY id").all();
	assert.equal(before.length, items.length, "every card enrols");
	await zam.installKvtTile(db, tile);
	const after = await db.prepare("SELECT * FROM cards ORDER BY id").all();
	assert.deepEqual(after, before, "a second install changes nothing");
	for (const item of items) {
		const token = await zam.getTokenById(db, item.id);
		assert.equal(token.source_link, item.source_link, item.slug + " cites its lesson");
	}
	const withPrerequisites = tile.atoms.filter(
		(atom) => (atom.prerequisites ?? []).length > 0,
	).length;
	console.log(
		"ok: " + tile.atoms.length + " atoms / " + items.length +
			" cards installed and verified idempotently; " +
			withPrerequisites + " atoms with prerequisites.",
	);
} finally {
	if (db) await db.close();
	rmSync(dir, { recursive: true, force: true });
}
