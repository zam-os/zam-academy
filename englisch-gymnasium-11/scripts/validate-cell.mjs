// Disposable library only. Never open a configured or personal library.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const read = (path) =>
	JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"));
const tile = read("cell.json");
const legacy = read(
	"tests/fixtures/de-by-gymnasium-11-englisch-shakespeare-dramatic-conventions-global-challenges-kvt.json",
);
const items = tile.atoms.flatMap((atom) => atom.practice_items);
const legacyItems = legacy.atoms.flatMap((atom) => atom.practice_items);
const dir = mkdtempSync(join(tmpdir(), "zam-english11-first-"));
let db;
try {
	db = await zam.openDatabase({
		dbPath: join(dir, "library.db"),
		initialize: true,
		useConfiguredCloud: false,
	});
	await zam.installKvtTile(db, legacy);
	await zam.installKvtTile(db, tile);
	assert.equal(
		(await db.prepare("SELECT id FROM cards").all()).length,
		0,
		"installing either cell must not enrol cards",
	);

	const user = "learner-english-11-gym";
	for (const item of legacyItems) await zam.ensureCard(db, item.id, user);
	const legacyBefore = await db
		.prepare("SELECT * FROM cards WHERE token_id LIKE '01K8GBD%' ORDER BY id")
		.all();
	for (const item of items) {
		const card = await zam.ensureCard(db, item.id, user);
		assert.equal(card.reps, 0);
		assert.equal(card.stability, 0);
		const token = await zam.getTokenById(db, item.id);
		assert.equal(token.source_link, item.source_link);
		assert.equal(token.slug, item.slug);
		assert.equal(token.deprecated_at ?? null, null);
	}
	assert.deepEqual(
		await db.prepare("SELECT * FROM cards WHERE token_id LIKE '01K8GBD%' ORDER BY id").all(),
		legacyBefore,
		"proposal-only install must preserve every legacy card",
	);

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
	assert.equal(before.cards.length, 97);
	assert.equal(before.reviews.length, 1);
	for (let repeat = 0; repeat < 2; repeat++) {
		await zam.installKvtTile(db, legacy);
		await zam.installKvtTile(db, tile);
		for (const item of [...legacyItems, ...items]) await zam.ensureCard(db, item.id, user);
		assert.deepEqual(await snapshot(), before);
	}
	console.log(
		"ok: proposal-only install creates no cards; 93 fresh and 4 legacy cards enrol; repeated install preserves every card and recall record.",
	);
} finally {
	await db?.close();
	rmSync(dir, { recursive: true, force: true });
}
