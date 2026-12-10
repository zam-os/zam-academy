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

// Proposal-only: nothing is replaced or retired until Thomas approves.
assert.equal(mapping.status, "proposal-only");
assert.equal(mapping.approved, null);
assert.deepEqual(tile.retired_items ?? [], []);
const newItems = tile.atoms.flatMap((a) => a.practice_items);
for (const item of newItems) assert.equal(item.replaces, undefined);
const slugs = new Set(newItems.map((i) => i.slug));
for (const row of mapping.rows) {
	if (row.category === "C") {
		assert.ok(
			["keep-active", "propose-retire-after-approval"].includes(row.action),
			`C row action: ${row.action}`,
		);
	} else {
		assert.equal(row.action, "propose-replace-after-approval");
		assert.ok(slugs.has(row.academy_slug), `successor ${row.academy_slug} exists`);
	}
}

// Byte-exact snapshots of all three legacy Oberstufe cells.
const legacyTiles = mapping.sources.map((source) => {
	const bytes = read(source.file);
	assert.equal(
		createHash("sha256").update(bytes).digest("hex"),
		source.sha256,
	);
	return JSON.parse(bytes.toString("utf8"));
});
const legacyItems = legacyTiles.flatMap((t) =>
	t.atoms.flatMap((atom) => atom.practice_items),
);
assert.equal(legacyItems.length, 12);

const dir = mkdtempSync(join(tmpdir(), "zam-german-gym12-"));
let db;
let legacyDb;
try {
	// 1. Fresh install + idempotent enrolment of all 126 cards.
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
	assert.equal(newItems.length, 126);
	for (const item of newItems) {
		const card = await zam.ensureCard(db, item.id, user);
		assert.equal(card.reps, 0);
		assert.equal(card.stability, 0);
		assert.equal(
			(await zam.getTokenById(db, item.id)).source_link,
			item.source_link,
		);
	}
	const first = await zam.ensureCard(db, newItems[0].id, user);
	await zam.evaluateRating(db, {
		cardId: first.id,
		tokenId: newItems[0].id,
		userId: user,
		rating: 3,
		answerFormat: "recall",
		now: new Date("2026-12-10T12:00:00Z"),
	});
	const snapshot = async (handle) => ({
		cards: await handle.prepare("SELECT * FROM cards ORDER BY id").all(),
		reviews: await handle
			.prepare("SELECT * FROM review_logs ORDER BY id")
			.all(),
	});
	const before = await snapshot(db);
	assert.equal(before.cards.length, 126);
	assert.equal(before.reviews.length, 1);
	for (let repeat = 0; repeat < 2; repeat++) {
		await zam.installKvtTile(db, tile);
		for (const item of newItems) await zam.ensureCard(db, item.id, user);
		assert.deepEqual(await snapshot(db), before);
	}

	// 2. Legacy non-interference: the 12 Romantik/Moderne/Gegenwart cards and
	// their reviews stay untouched when installing deutsch-gymnasium-12.
	legacyDb = await zam.openDatabase({
		dbPath: join(dir, "legacy.db"),
		initialize: true,
		useConfiguredCloud: false,
	});
	for (const legacyTile of legacyTiles) await zam.installKvtTile(legacyDb, legacyTile);
	for (const item of legacyItems) {
		const card = await zam.ensureCard(legacyDb, item.id, user);
		await zam.evaluateRating(legacyDb, {
			cardId: card.id,
			tokenId: item.id,
			userId: user,
			rating: 3,
			answerFormat: "recall",
			now: new Date("2026-12-10T12:00:00Z"),
		});
	}
	const legacyBefore = await snapshot(legacyDb);
	assert.equal(legacyBefore.cards.length, 12);
	assert.equal(legacyBefore.reviews.length, 12);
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
		"ok: install creates no cards; 126 fresh cards enrol; repeated install preserves recall; 12 legacy Oberstufe cards stay untouched (proposal-only).",
	);
} finally {
	if (db) await db.close();
	if (legacyDb) await legacyDb.close();
	rmSync(dir, { recursive: true, force: true });
}
