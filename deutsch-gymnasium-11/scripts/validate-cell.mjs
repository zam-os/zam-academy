// Disposable library only. Never open a configured or personal library.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root));
const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const tile = JSON.parse(read("cell.json").toString("utf8"));
const mapping = JSON.parse(read("replaces-de-by.json").toString("utf8"));

assert.equal(mapping.status, "approved");
assert.equal(mapping.approved, "2026-12-06");
assert.deepEqual(tile.retired_items ?? [], []);

const legacyBytes = read(mapping.sources[0].file);
assert.equal(
	createHash("sha256").update(legacyBytes).digest("hex"),
	mapping.sources[0].sha256,
);
const legacyTile = JSON.parse(legacyBytes.toString("utf8"));
const legacyItems = legacyTile.atoms.flatMap((atom) => atom.practice_items);

const dir = mkdtempSync(join(tmpdir(), "zam-german-gym11-"));
let db;
let legacyDb;
try {
	// 1. Fresh install + idempotent enrolment of all 100 cards.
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
	const items = tile.atoms.flatMap((a) => a.practice_items);
	assert.equal(items.length, 100);
	for (const item of items) {
		assert.equal(item.replaces, undefined);
		const card = await zam.ensureCard(db, item.id, user);
		assert.equal(card.reps, 0);
		assert.equal(card.stability, 0);
		assert.equal(
			(await zam.getTokenById(db, item.id)).source_link,
			item.source_link,
		);
	}
	const first = await zam.ensureCard(db, items[0].id, user);
	await zam.evaluateRating(db, {
		cardId: first.id,
		tokenId: items[0].id,
		userId: user,
		rating: 3,
		answerFormat: "recall",
		now: new Date("2026-12-06T12:00:00Z"),
	});
	const snapshot = async (handle) => ({
		cards: await handle.prepare("SELECT * FROM cards ORDER BY id").all(),
		reviews: await handle
			.prepare("SELECT * FROM review_logs ORDER BY id")
			.all(),
	});
	const before = await snapshot(db);
	assert.equal(before.cards.length, 100);
	assert.equal(before.reviews.length, 1);
	for (let repeat = 0; repeat < 2; repeat++) {
		await zam.installKvtTile(db, tile);
		for (const item of items) await zam.ensureCard(db, item.id, user);
		assert.deepEqual(await snapshot(db), before);
	}

	// 2. Legacy non-interference check: existing Grade 11 Romantik/Realismus cards
	// and reviews remain completely untouched when installing deutsch-gymnasium-11.
	legacyDb = await zam.openDatabase({
		dbPath: join(dir, "legacy.db"),
		initialize: true,
		useConfiguredCloud: false,
	});
	await zam.installKvtTile(legacyDb, legacyTile);
	for (const item of legacyItems) {
		const card = await zam.ensureCard(legacyDb, item.id, user);
		await zam.evaluateRating(legacyDb, {
			cardId: card.id,
			tokenId: item.id,
			userId: user,
			rating: 3,
			answerFormat: "recall",
			now: new Date("2026-12-06T12:00:00Z"),
		});
	}
	const legacyBefore = await snapshot(legacyDb);
	assert.equal(legacyBefore.cards.length, 4);
	assert.equal(legacyBefore.reviews.length, 4);
	for (let repeat = 0; repeat < 2; repeat++) {
		await zam.installKvtTile(legacyDb, tile);
		assert.deepEqual(await snapshot(legacyDb), legacyBefore);
	}
	for (const item of legacyItems) {
		const token = await zam.getTokenById(legacyDb, item.id);
		assert.ok(token);
		assert.equal(Boolean(token.deprecated_at), false);
	}

	console.log(
		"ok: install creates no cards; 100 fresh cards enrol; repeated install preserves recall; 4 legacy Romantik/Realismus cards stay untouched.",
	);
} finally {
	if (db) await db.close();
	if (legacyDb) await legacyDb.close();
	rmSync(dir, { recursive: true, force: true });
}
