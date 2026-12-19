// Disposable libraries only. Never open a configured or personal library.
//
//   ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cell.mjs
//
// 1. A fresh install creates no cards, every card enrols, and repeating install
//    and enrolment changes neither cards nor the review record.
// The approved history transfer from the legacy cells is checked by
// scripts/validate-migration.mjs.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const read = (file) =>
	JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url)));
const tile = read("cell.json");
const items = tile.atoms.flatMap((atom) => atom.practice_items);
assert.ok(!("retired_items" in tile));

const dir = mkdtempSync(join(tmpdir(), "zam-french9-1fs-"));
const open = (name) =>
	zam.openDatabase({
		dbPath: join(dir, name),
		initialize: true,
		useConfiguredCloud: false,
	});
const snapshot = async (db) => ({
	cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
	reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
});
const review = (db, card, tokenId, userId) =>
	zam.evaluateRating(db, {
		cardId: card.id,
		tokenId,
		userId,
		rating: 3,
		answerFormat: "recall",
		now: new Date("2026-12-04T12:00:00Z"),
	});
let db;
try {
	db = await open("library.db");
	await zam.installKvtTile(db, tile);
	assert.equal(
		(await db.prepare("SELECT id FROM cards").all()).length,
		0,
		"installation must not enrol",
	);
	const user = "learner-french-9-f1";
	for (const item of items) {
		const card = await zam.ensureCard(db, item.id, user);
		assert.equal(card.reps, 0);
		const token = await zam.getTokenById(db, item.id);
		assert.equal(token.source_link, item.source_link);
		assert.equal(token.slug, item.slug);
		assert.equal(token.deprecated_at ?? null, null);
	}
	await review(
		db,
		await zam.ensureCard(db, items[0].id, user),
		items[0].id,
		user,
	);
	const before = await snapshot(db);
	assert.equal(before.cards.length, 108);
	assert.equal(before.reviews.length, 1);
	for (let repeat = 0; repeat < 2; repeat++) {
		await zam.installKvtTile(db, tile);
		for (const item of items) await zam.ensureCard(db, item.id, user);
		assert.deepEqual(await snapshot(db), before);
	}
	console.log(
		"ok: install creates no cards; 108 cards enrol; repeat install and enrolment keep the review record.",
	);
} finally {
	await db?.close();
	rmSync(dir, { recursive: true, force: true });
}
