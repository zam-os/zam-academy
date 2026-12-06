// Disposable library only. Never open a configured or personal library.
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const tile = JSON.parse(
	readFileSync(new URL("../cell.json", import.meta.url), "utf8"),
);
const mapping = JSON.parse(
	readFileSync(new URL("../replaces-de-by.json", import.meta.url), "utf8"),
);
const legacies = mapping.sources.map((src) =>
	JSON.parse(readFileSync(new URL(`../${src.fixture}`, import.meta.url), "utf8")),
);

assert.deepEqual(tile.retired_items ?? [], []);
for (const atom of tile.atoms)
	for (const item of atom.practice_items)
		assert.equal(
			item.replaces,
			undefined,
			`${item.slug} must not replace before approval`,
		);

const dir = mkdtempSync(join(tmpdir(), "zam-latein11-"));
const items = tile.atoms.flatMap((a) => a.practice_items);
const legacyItems = legacies.flatMap((l) => l.atoms.flatMap((a) => a.practice_items));
let db;
try {
	db = await zam.openDatabase({
		dbPath: join(dir, "library.db"),
		initialize: true,
		useConfiguredCloud: false,
	});
	await zam.installKvtTile(db, tile);
	assert.equal(
		(await db.prepare("SELECT id FROM cards").all()).length,
		0,
		"installation must not enrol",
	);
	const user = tile.atoms[0].id;
	for (const item of items) {
		const card = await zam.ensureCard(db, item.id, user);
		assert.equal(card.reps, 0);
		assert.equal(card.stability, 0);
		assert.equal(
			(await zam.getTokenById(db, item.id)).source_link,
			item.source_link,
		);
	}
	assert.equal(items.length, 123);
	const first = await zam.ensureCard(db, items[0].id, user);
	await zam.evaluateRating(db, {
		cardId: first.id,
		tokenId: items[0].id,
		userId: user,
		rating: 3,
		answerFormat: "recall",
		now: new Date("2026-12-06T12:00:00Z"),
	});
	const snapshot = async () => ({
		cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
		reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
	});
	const before = await snapshot();
	assert.equal(before.cards.length, 123);
	assert.equal(before.reviews.length, 1);
	for (let repeat = 0; repeat < 2; repeat++) {
		await zam.installKvtTile(db, tile);
		for (const item of items) await zam.ensureCard(db, item.id, user);
		assert.deepEqual(await snapshot(), before);
	}
	console.log(
		"ok: install creates no cards; 123 fresh cards enrol; repeat install/enrol preserves all cards and the recall record.",
	);
} finally {
	if (db) await db.close();
	rmSync(dir, { recursive: true, force: true });
}

// The proposal moves no history: installed beside the Grade 11 and Grade 13 de-by cells, all 8 old cards stay active.
const beside = mkdtempSync(join(tmpdir(), "zam-latein11-legacy-"));
let db2;
try {
	db2 = await zam.openDatabase({
		dbPath: join(beside, "library.db"),
		initialize: true,
		useConfiguredCloud: false,
	});
	for (const legacy of legacies) await zam.installKvtTile(db2, legacy);
	await zam.installKvtTile(db2, tile);
	for (const item of legacyItems) {
		const token = await zam.getTokenById(db2, item.id);
		assert.ok(token, item.id);
		assert.equal(
			token.deprecated_at,
			null,
			`${item.id} stays active while the mapping is a proposal`,
		);
	}
	console.log(
		`ok: beside both legacy cells all ${legacyItems.length} old Grade 11 and Grade 13 cards stay active; the cell declares no replaces and no retired_items.`,
	);
} finally {
	if (db2) await db2.close();
	rmSync(beside, { recursive: true, force: true });
}
