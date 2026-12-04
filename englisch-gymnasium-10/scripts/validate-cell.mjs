// Disposable library only. Never open a configured or personal library.
// Proposal-only: the cell declares no replaces, so installing it must leave
// every legacy card untouched and enrol the new cards fresh.
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const read = (rel) => JSON.parse(readFileSync(new URL(`../${rel}`, import.meta.url), "utf8"));
const tile = read("cell.json");
const legacy10 = read(
	"tests/fixtures/de-by-gymnasium-10-englisch-rhetorik-stil-usa-21st-century-kvt.json",
);
const legacy8 = read(
	"tests/fixtures/de-by-gymnasium-8-englisch-past-perfect-passive-indirect-speech-usa-kvt.json",
);
const LEGACY = "(token_id LIKE '01K8GAB%' OR token_id LIKE '01K8G8J%')";
const NEW = "(token_id NOT LIKE '01K8GAB%' AND token_id NOT LIKE '01K8G8J%')";

const dir = mkdtempSync(join(tmpdir(), "zam-english10-"));
let db;
try {
	db = await zam.openDatabase({
		dbPath: join(dir, "library.db"),
		initialize: true,
		useConfiguredCloud: false,
	});

	// 1. Install both legacy cells and record learner reviews on two of their items
	await zam.installKvtTile(db, legacy10);
	await zam.installKvtTile(db, legacy8);
	const user = tile.atoms[0].id;
	const legacyItems = [legacy10, legacy8].flatMap((t) => t.atoms.flatMap((a) => a.practice_items));
	assert.equal(legacyItems.length, 8);
	for (const item of legacyItems) await zam.ensureCard(db, item.id, user);
	for (const item of [legacyItems[0], legacyItems[4]]) {
		const card = await zam.ensureCard(db, item.id, user);
		await zam.evaluateRating(db, {
			cardId: card.id,
			tokenId: item.id,
			userId: user,
			rating: 3,
			answerFormat: "recall",
			now: new Date("2026-12-01T10:00:00Z"),
		});
	}
	const legacySnapshot = await db.prepare(`SELECT * FROM cards WHERE ${LEGACY} ORDER BY id`).all();
	assert.equal(legacySnapshot.length, 8);

	// 2. Install the new cell; verify no auto-enrol and legacy cards untouched
	await zam.installKvtTile(db, tile);
	assert.equal(
		(await db.prepare(`SELECT id FROM cards WHERE ${NEW}`).all()).length,
		0,
		"installation must not enrol new cards",
	);
	assert.deepEqual(
		await db.prepare(`SELECT * FROM cards WHERE ${LEGACY} ORDER BY id`).all(),
		legacySnapshot,
		"installing the proposal cell must preserve all legacy cards untouched",
	);

	// 3. Enrol all 92 cards fresh, evaluate recall, verify idempotent re-installs
	const items = tile.atoms.flatMap((a) => a.practice_items);
	assert.equal(items.length, 92);
	for (const item of items) {
		const card = await zam.ensureCard(db, item.id, user);
		assert.equal(card.reps, 0);
		assert.equal(card.stability, 0);
		assert.equal((await zam.getTokenById(db, item.id)).source_link, item.source_link);
	}
	const first = await zam.ensureCard(db, items[0].id, user);
	await zam.evaluateRating(db, {
		cardId: first.id,
		tokenId: items[0].id,
		userId: user,
		rating: 3,
		answerFormat: "recall",
		now: new Date("2026-12-04T12:00:00Z"),
	});
	const snapshot = async () => ({
		cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
		reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
	});
	const before = await snapshot();
	assert.equal(before.cards.length, 100);
	assert.equal(before.reviews.length, 3);
	for (let repeat = 0; repeat < 2; repeat++) {
		await zam.installKvtTile(db, tile);
		for (const item of items) await zam.ensureCard(db, item.id, user);
		assert.deepEqual(await snapshot(), before);
	}
	console.log(
		"ok: install creates no cards; 92 fresh cards enrol; all 8 legacy Grade 10/Grade 8 cards stay intact; repeat install/enrol preserves all cards and recall records.",
	);
} finally {
	if (db) await db.close();
	rmSync(dir, { recursive: true, force: true });
}