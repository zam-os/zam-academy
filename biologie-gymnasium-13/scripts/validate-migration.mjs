import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { assertMappingApproved } from "../../scripts/mapping-approval.mjs";

const root = new URL("../", import.meta.url);
const read = (file) => readFileSync(new URL(file, root));
const cell = JSON.parse(read("cell.json"));
const mapping = JSON.parse(read("replaces-de-by.json"));
const zam = await import(process.env.ZAM_CORE ?? "zam-core");

assertMappingApproved(fileURLToPath(root), cell, "biologie-gymnasium-13");
assert.equal(mapping.status, "approved");
assert.equal(mapping.approved, "2026-12-13");
assert.deepEqual(cell.retired_items ?? [], []);

const oldTiles = mapping.sources.map((source) => {
  const bytes = read(source.file);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), source.sha256, source.file);
  return JSON.parse(bytes);
});
const itemsOf = (tile) => tile.atoms.flatMap((atom) => atom.practice_items);
const oldIds = oldTiles.flatMap(itemsOf).map((item) => item.id);
assert.equal(oldIds.length, 16);
assert.deepEqual(mapping.rows.map((row) => row.de_by_id).sort(), [...oldIds].sort());
const replacements = new Map(
  itemsOf(cell).flatMap((item) => (item.replaces ?? []).map((oldId) => [oldId, item.id])),
);
// Exactly the approved A rows transfer, each to the one successor it names.
const slugToId = new Map(itemsOf(cell).map((item) => [item.slug, item.id]));
const approved = mapping.rows.filter((row) => row.action === "replace");
assert.equal(approved.length, 3);
assert.ok(approved.every((row) => row.category === "A"));
assert.deepEqual(
  [...replacements].sort(),
  approved.map((row) => [row.de_by_id, slugToId.get(row.academy_slug)]).sort(),
);
assert.equal(mapping.rows.filter((row) => row.action === "keep-active").length, 13);

const earlierCell = structuredClone(cell);
earlierCell.version = "2026.12.0";
for (const item of itemsOf(earlierCell)) delete item.replaces;

const workingDir = mkdtempSync(join(tmpdir(), "zam-biologie-gym13-migration-"));
const learner = cell.atoms[0].id;
const otherLearner = cell.atoms[1].id;
const snapshot = async (db) => ({
  cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
  reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
  tokens: await db.prepare("SELECT * FROM tokens ORDER BY id").all(),
  replacements: await db
    .prepare(
      "SELECT old_item_id, new_item_id FROM practice_item_replacements ORDER BY old_item_id",
    )
    .all(),
});

async function review(db, tokenId, userId, rating, day) {
  const card = await zam.ensureCard(db, tokenId, userId);
  await zam.evaluateRating(db, {
    cardId: card.id,
    tokenId,
    userId,
    rating,
    answerFormat: "recall",
    responseTimeMs: 2400,
    now: new Date(Date.UTC(2026, 11, day, 12)),
  });
}

async function withLegacyLibrary(name, check) {
  const db = await zam.openDatabase({
    dbPath: join(workingDir, name),
    initialize: true,
    useConfiguredCloud: false,
  });
  try {
    for (const tile of oldTiles) await zam.installKvtTile(db, tile);
    for (const [index, id] of oldIds.entries()) {
      await review(db, id, learner, (index % 4) + 1, 1);
      await review(db, id, learner, index % 2 ? 4 : 3, 11);
    }
    await check(db);
  } finally {
    await db.close();
  }
}

async function assertTransfer(db, additionalCards) {
  const before = await snapshot(db);
  assert.equal(before.cards.length, oldIds.length + additionalCards);
  assert.equal(before.reviews.length, 2 * oldIds.length + additionalCards);
  const rebind = (rows) =>
    rows.map((row) => ({
      ...row,
      token_id: replacements.get(row.token_id) ?? row.token_id,
    }));
  const prior = new Map(before.replacements.map((row) => [row.old_item_id, row.new_item_id]));
  for (const id of replacements.keys()) assert.ok(!prior.has(id), `Already claimed: ${id}`);
  const expected = new Map([...prior, ...replacements]);
  await zam.installKvtTile(db, cell);
  const after = await snapshot(db);
  assert.deepEqual(after.cards, rebind(before.cards));
  assert.deepEqual(after.reviews, rebind(before.reviews));
  assert.deepEqual(
    new Map(after.replacements.map((row) => [row.old_item_id, row.new_item_id])),
    expected,
  );
  for (const oldId of oldIds) {
    const token = await zam.getTokenById(db, oldId);
    assert.ok(token, oldId);
    assert.equal(Boolean(token.deprecated_at), expected.has(oldId), oldId);
  }
  await zam.installKvtTile(db, cell);
  assert.deepEqual(await snapshot(db), after, "reinstall is idempotent");
}

try {
  await withLegacyLibrary("first-install.db", (db) => assertTransfer(db, 0));
  await withLegacyLibrary("after-neighbours.db", async (db) => {
    // Older Academy packages already own some histories in these four legacy tiles.
    for (const grade of [11, 12]) {
      const neighbour = JSON.parse(read(`../biologie-gymnasium-${grade}/cell.json`));
      await zam.installKvtTile(db, neighbour);
    }
    const before = await snapshot(db);
    assert.ok(before.replacements.some((row) => oldIds.includes(row.old_item_id)));
    await assertTransfer(db, 0);
  });
  await withLegacyLibrary("upgrade.db", async (db) => {
    await zam.installKvtTile(db, earlierCell);
    for (const successorId of replacements.values())
      await review(db, successorId, otherLearner, 3, 13);
    await assertTransfer(db, replacements.size);
  });
  for (const [oldId, successorId] of replacements) {
    await withLegacyLibrary(`collision-${oldId}.db`, async (db) => {
      await zam.installKvtTile(db, earlierCell);
      await review(db, successorId, learner, 2, 13);
      const before = await snapshot(db);
      await assert.rejects(
        () => zam.installKvtTile(db, cell),
        (error) =>
          error.message.includes(`Cannot move ${oldId} to ${successorId}`) &&
          error.message.includes("holds a card on both"),
      );
      assert.deepEqual(await snapshot(db), before, oldId);
    });
  }
  console.log(
    "ok: three histories transfer unchanged on first install and upgrade, prior B11/B12 transfers survive, repeat installs are idempotent and all three collisions roll back.",
  );
} finally {
  rmSync(workingDir, { recursive: true, force: true });
}
