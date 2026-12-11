// Disposable libraries only. Never open a configured or personal library.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url));
const cell = JSON.parse(read("cell.json"));
const mapping = JSON.parse(read("replaces-de-by.json"));
const zam = await import(process.env.ZAM_CORE ?? "zam-core");

// The mapping record preserves Thomas's approval of these two specific histories.
assert.equal(mapping.status, "approved");
assert.match(mapping.approved, /^\d{4}-\d{2}-\d{2}$/);
assert.ok(mapping.source);
const legacyTiles = mapping.sources.map((source) => {
	const bytes = read(source.file);
	assert.equal(createHash("sha256").update(bytes).digest("hex"), source.sha256, source.file);
	const tile = JSON.parse(bytes);
	assert.equal(tile.tile_id, source.tile_id);
	assert.equal(tile.version, source.version);
	return tile;
});
const items = cell.atoms.flatMap((atom) => atom.practice_items);
for (const row of mapping.rows) {
	assert.ok(["replace", "keep-active"].includes(row.action), row.de_by_id);
	if (row.action === "replace") {
		assert.equal(row.category, "A");
		assert.equal(items.filter((item) => item.slug === row.academy_slug).length, 1, row.academy_slug);
	} else {
		assert.equal(row.category, "C");
		assert.equal(row.academy_slug, null, row.de_by_id);
	}
}
const approved = new Map(
	mapping.rows
		.filter((row) => row.action === "replace")
		.map((row) => [row.de_by_id, items.find((item) => item.slug === row.academy_slug).id]),
);
const oldItems = legacyTiles.flatMap((tile) => tile.atoms.flatMap((atom) => atom.practice_items));
assert.equal(approved.size, 2);
assert.equal(oldItems.length - approved.size, 2);
assert.deepEqual(mapping.rows.map((row) => row.de_by_id).sort(), oldItems.map((item) => item.id).sort());
assert.deepEqual(
	items.flatMap((item) => (item.replaces ?? []).map((id) => [id, item.id])).sort(),
	[...approved].sort(),
);
assert.ok(!("replaces" in cell));
assert.deepEqual(cell.retired_items ?? [], []);
assert.equal(cell.atoms.length, 30);
assert.equal(items.length, 60);

// A hypothetical edition without the history links, as a development build
// would have it. It lets the collision check give a learner both cards.
const unlinkedCell = {
	...cell,
	atoms: cell.atoms.map((atom) => ({
		...atom,
		practice_items: atom.practice_items.map(({ replaces, ...item }) => item),
	})),
};

const directory = mkdtempSync(join(tmpdir(), "zam-geschichte-gymnasium-12-migration-"));
const legacyLearner = cell.atoms[0].id;
const freshLearner = cell.atoms[1].id;

async function withLibrary(name, check) {
	const db = await zam.openDatabase({
		dbPath: join(directory, `${name}.db`),
		initialize: true,
		useConfiguredCloud: false,
	});
	try {
		for (const tile of legacyTiles) await zam.installKvtTile(db, tile);
		await check(db);
	} finally {
		await db.close();
	}
}

async function review(db, tokenId, userId) {
	const card = await zam.ensureCard(db, tokenId, userId);
	for (const [day, rating] of [
		[1, 2],
		[2, 3],
	]) {
		await zam.evaluateRating(db, {
			cardId: card.id,
			tokenId,
			userId,
			rating,
			answerFormat: "recall",
			responseTimeMs: 1500,
			now: new Date(Date.UTC(2026, 11, day, 12)),
		});
	}
}

const snapshot = async (db) => ({
	cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
	reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
});
const rebind = (rows) =>
	rows.map((row) => ({
		...row,
		token_id: approved.get(row.token_id) ?? row.token_id,
	}));

try {
	await withLibrary("first-install", async (db) => {
		for (const { id } of oldItems) await review(db, id, legacyLearner);
		const before = await snapshot(db);
		assert.equal(before.cards.length, oldItems.length);
		assert.equal(before.reviews.length, 2 * oldItems.length);

		await zam.installKvtTile(db, cell);
		const after = await snapshot(db);
		assert.deepEqual(after.cards, rebind(before.cards), "card IDs and FSRS state must be preserved");
		assert.deepEqual(after.reviews, rebind(before.reviews), "every review event must be preserved");
		const queue = await zam.buildReviewQueue(db, {
			userId: legacyLearner,
			tokenIds: [...oldItems.map((item) => item.id), ...approved.values()],
			now: new Date(Math.max(...after.cards.map((card) => Date.parse(card.due_at))) + 86_400_000),
			buryNewSiblings: false,
			buryReviewSiblings: false,
		});
		assert.deepEqual(
			queue.items.map(({ tokenId }) => tokenId).sort(),
			oldItems.map(({ id }) => approved.get(id) ?? id).sort(),
			"old IDs for replaced items must leave the active review queue",
		);
		for (const { id } of oldItems) {
			const token = await zam.getTokenById(db, id);
			assert.ok(token, "legacy tokens must remain available for historical references");
			assert.equal(Boolean(token.deprecated_at), approved.has(id), id);
		}
		for (const id of approved.values()) {
			const token = await zam.getTokenById(db, id);
			assert.equal(Boolean(token.deprecated_at), false);
			const card = await zam.ensureCard(db, id, legacyLearner);
			assert.ok(card.reps > 0, "the successor carries the moved history");
		}

		// Installing enrols nobody; a new learner starts all 60 cards fresh.
		assert.equal((await snapshot(db)).cards.length, oldItems.length);
		for (const item of items) {
			const card = await zam.ensureCard(db, item.id, freshLearner);
			assert.equal(card.reps, 0);
			assert.equal(card.stability, 0);
			assert.equal((await zam.getTokenById(db, item.id)).source_link, item.source_link);
		}
		const enrolled = await snapshot(db);
		assert.equal(enrolled.cards.length, oldItems.length + items.length);

		for (let repeat = 0; repeat < 2; repeat++) {
			await zam.installKvtTile(db, cell);
			for (const item of items) await zam.ensureCard(db, item.id, freshLearner);
			assert.deepEqual(await snapshot(db), enrolled, "reinstallation must leave all histories intact");
		}
	});

	for (const [oldId, successor] of approved) {
		await withLibrary(`collision-${oldId}`, async (db) => {
			await zam.installKvtTile(db, unlinkedCell);
			for (const id of approved.keys()) await review(db, id, legacyLearner);
			await review(db, successor, legacyLearner);
			const before = await snapshot(db);

			await assert.rejects(() => zam.installKvtTile(db, cell), /holds a card on both|merge/i);
			assert.deepEqual(await snapshot(db), before, "a conflict must preserve both histories");
			for (const id of approved.keys()) {
				const token = await zam.getTokenById(db, id);
				assert.equal(Boolean(token.deprecated_at), false, "a conflict must roll back legacy deactivation");
			}
		});
	}
	console.log(
		`ok: ${approved.size} approved histories move on install (Gymnasium 12 J01 and J03), ${oldItems.length - approved.size} C cards stay active (J02, J04), ${items.length} cards enrol fresh, repeat installs preserve state and each collision rolls back`,
	);
} finally {
	rmSync(directory, { recursive: true, force: true });
}
