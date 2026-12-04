// Disposable libraries only. Never open a configured or personal library.
//
//   ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cell.mjs
//
// 1. A fresh install creates no cards, every card enrols, and repeating install
//    and enrolment changes neither cards nor the review record.
// 2. The first publication declares no `replaces` and no `retired_items`
//    (replaces-de-by.json is proposal-only): installed next to both legacy
//    de-by cells (Grade 9 and Grade 10), all three cells keep their cards
//    active and a learner's legacy reviews stay untouched.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const read = (file) =>
	JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url)));
const tile = read("cell.json");
const mapping = read("replaces-de-by.json");
const legacies = mapping.sources.map((source) => read(source.file));
const items = tile.atoms.flatMap((atom) => atom.practice_items);
const legacyItems = legacies.flatMap((legacy) =>
	legacy.atoms.flatMap((atom) => atom.practice_items),
);
assert.equal(mapping.status, "proposal-only");
assert.equal(mapping.approved, null);
assert.ok(!("retired_items" in tile));
assert.ok(items.every((item) => !("replaces" in item)));

const dir = mkdtempSync(join(tmpdir(), "zam-french10-gym-"));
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
	const user = "learner-french-10-gym";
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
	assert.equal(before.cards.length, 205);
	assert.equal(before.reviews.length, 1);
	for (let repeat = 0; repeat < 2; repeat++) {
		await zam.installKvtTile(db, tile);
		for (const item of items) await zam.ensureCard(db, item.id, user);
		assert.deepEqual(await snapshot(db), before);
	}
	await db.close();
	db = undefined;

	for (const order of [
		["legacy", "new"],
		["new", "legacy"],
	]) {
		db = await open(`beside-${order.join("-")}.db`);
		const learner = "learner-with-legacy-history";
		for (const which of order) {
			if (which === "legacy") {
				for (const legacy of legacies) {
					await zam.installKvtTile(db, legacy);
					for (const item of legacy.atoms.flatMap(
						(atom) => atom.practice_items,
					))
						await review(
							db,
							await zam.ensureCard(db, item.id, learner),
							item.id,
							learner,
						);
				}
			} else {
				await zam.installKvtTile(db, tile);
			}
		}
		const legacyBefore = await snapshot(db);
		await zam.installKvtTile(db, tile);
		for (const legacy of legacies) await zam.installKvtTile(db, legacy);
		assert.deepEqual(
			await snapshot(db),
			legacyBefore,
			"reinstalling any cell changes nothing",
		);
		for (const item of [...legacyItems, ...items])
			assert.equal(
				(await zam.getTokenById(db, item.id)).deprecated_at ?? null,
				null,
				item.id,
			);
		assert.equal(legacyBefore.reviews.length, legacyItems.length);
		await db.close();
		db = undefined;
	}
	console.log(
		"ok: install creates no cards; 205 cards enrol; repeat install and enrolment keep the review record; beside both legacy cells (Grade 9 and Grade 10) in both orders, all 213 cards stay active and the 8 legacy reviews stay unchanged.",
	);
} finally {
	await db?.close();
	rmSync(dir, { recursive: true, force: true });
}
