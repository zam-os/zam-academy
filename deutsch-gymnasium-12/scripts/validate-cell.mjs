// Disposable library only. Never open a configured or personal library.
// Approved mapping: the twelve Oberstufe histories transfer (checked in
// validate-migration.mjs); here we check the fresh install and idempotence.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { assertMappingApproved } from "../../scripts/mapping-approval.mjs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root));
const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const tile = JSON.parse(read("cell.json").toString("utf8"));
const mapping = JSON.parse(read("replaces-de-by.json").toString("utf8"));

assertMappingApproved(fileURLToPath(root), tile, "deutsch-gymnasium-12");
assert.equal(mapping.status, "approved");
assert.equal(mapping.approved, "2026-12-10");
assert.deepEqual(tile.retired_items ?? [], []);

// Byte-exact snapshots of all three legacy Oberstufe cells.
for (const source of mapping.sources) {
	assert.equal(
		createHash("sha256").update(read(source.file)).digest("hex"),
		source.sha256,
	);
}
const newItems = tile.atoms.flatMap((a) => a.practice_items);
const replacements = new Map(
	newItems.flatMap((i) => (i.replaces ?? []).map((id) => [id, i.slug])),
);
assert.equal(replacements.size, 12);
const slugs = new Set(newItems.map((i) => i.slug));
for (const row of mapping.rows) {
	if (row.category === "C") {
		assert.ok(["keep-active", "propose-retire-after-approval"].includes(row.action));
	} else {
		assert.equal(row.action, "replace");
		assert.equal(replacements.get(row.de_by_id), row.academy_slug);
		assert.ok(slugs.has(row.academy_slug));
	}
}

const dir = mkdtempSync(join(tmpdir(), "zam-german-gym12-"));
let db;
try {
	// Fresh install + idempotent enrolment of all 126 cards (no legacy present).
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
	console.log(
		"ok: approved mapping; install creates no cards; 126 fresh cards enrol; repeated install preserves recall; 12 replaces documented (transfer checked in validate-migration).",
	);
} finally {
	if (db) await db.close();
	rmSync(dir, { recursive: true, force: true });
}
