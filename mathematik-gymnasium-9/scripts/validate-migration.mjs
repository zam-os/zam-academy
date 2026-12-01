#!/usr/bin/env node
// Exercise the approved Mathematik 9 Gymnasium mapping with the CI-pinned
// zam-core in disposable libraries: three histories move to their one named
// successor, one old card retires, eight stay active, a reinstall changes
// nothing, and a learner holding cards on both an old id and its successor
// makes the install refuse an automatic merge.
//
//   ZAM_CORE=<file URL of zam-core's dist/index.js> node mathematik-gymnasium-9/scripts/validate-migration.mjs
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { assertMappingApproved } from "../../scripts/mapping-approval.mjs";

const root = new URL("../", import.meta.url);
// The repository stores LF; a Windows checkout may turn it into CRLF.
const read = (file) => readFileSync(new URL(file, root), "utf8").replaceAll("\r\n", "\n");
const cell = JSON.parse(read("cell.json"));
const mapping = JSON.parse(read("replaces-de-by.json"));
const zam = await import(process.env.ZAM_CORE ?? "zam-core");

assertMappingApproved(fileURLToPath(root), cell, "mathematik-gymnasium-9");
assert.equal(mapping.status, "approved");
assert.match(mapping.approved, /^\d{4}-\d{2}-\d{2}$/);

const oldTiles = mapping.sources.map((source) => {
  const bytes = read(source.file);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), source.sha256, source.file);
  const tile = JSON.parse(bytes);
  assert.equal(tile.tile_id, source.tile_id);
  assert.equal(tile.version, source.version);
  return tile;
});
const itemsOf = (tile) => tile.atoms.flatMap((atom) => atom.practice_items);
const oldIds = oldTiles.flatMap(itemsOf).map((item) => item.id);
assert.equal(oldIds.length, 12);
assert.deepEqual(mapping.rows.map((row) => row.de_by_id).sort(), [...oldIds].sort());

const replacements = new Map(
  itemsOf(cell).flatMap((item) => (item.replaces ?? []).map((oldId) => [oldId, item.id])),
);
assert.equal(replacements.size, 3);
assert.equal(new Set(replacements.values()).size, replacements.size, "one history per successor");
const targets = new Map(itemsOf(cell).map((item) => [item.slug, item.id]));
const approvedPairs = mapping.rows
  .filter((row) => row.action === "replace")
  .map((row) => [row.de_by_id, targets.get(row.academy_slug)]);
assert.deepEqual([...replacements].sort(), approvedPairs.sort());
const retired = mapping.rows.filter((row) => row.action === "retire").map((row) => row.de_by_id);
const kept = mapping.rows.filter((row) => row.action === "keep-active").map((row) => row.de_by_id);
assert.deepEqual(retired, ["01K8G9A0000000000000000J02"]);
assert.equal(kept.length, 8);
assert.deepEqual((cell.retired_items ?? []).map((item) => item.id), retired);

// A version of this cell without any history declaration, to rehearse a
// learner who already holds the successor cards (collision case).
const plainCell = structuredClone(cell);
for (const item of itemsOf(plainCell)) delete item.replaces;
delete plainCell.retired_items;

const workingDir = mkdtempSync(join(tmpdir(), "zam-mathematik-gymnasium-9-migration-"));
const learner = cell.atoms[0].id;
const snapshotHistory = async (db) => ({
  cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
  reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
});
const snapshot = async (db) => ({
  ...(await snapshotHistory(db)),
  // zam-core re-stamps updated_at of a retired token on every install; every
  // other column, every card and every review must stay identical.
  tokens: (await db.prepare("SELECT * FROM tokens ORDER BY id").all()).map(({ updated_at: _u, ...row }) => row),
  replacements: await db
    .prepare("SELECT * FROM practice_item_replacements ORDER BY old_item_id, new_item_id")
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
    now: new Date(Date.UTC(2026, 10, day, 12)),
  });
}

async function withLibrary(name, check, legacy = true) {
  const db = await zam.openDatabase({
    dbPath: join(workingDir, name),
    initialize: true,
    useConfiguredCloud: false,
  });
  try {
    if (legacy) {
      for (const tile of oldTiles) await zam.installKvtTile(db, tile);
      for (const [index, id] of oldIds.entries()) {
        await review(db, id, learner, (index % 4) + 1, 1);
        await review(db, id, learner, index % 2 ? 4 : 3, 11);
      }
    }
    await check(db);
  } finally {
    await db.close();
  }
}

try {
  await withLibrary("legacy.db", async (db) => {
    const before = await snapshotHistory(db);
    assert.equal(before.cards.length, oldIds.length);
    assert.equal(before.reviews.length, 2 * oldIds.length);
    const rebind = (rows) =>
      rows.map((row) => ({ ...row, token_id: replacements.get(row.token_id) ?? row.token_id }));
    await zam.installKvtTile(db, cell);
    const after = await snapshot(db);
    assert.deepEqual(after.cards, rebind(before.cards), "cards and FSRS state move unchanged to the successors");
    assert.deepEqual(after.reviews, rebind(before.reviews), "every review survives unchanged");
    for (const oldId of oldIds) {
      const token = await zam.getTokenById(db, oldId);
      assert.ok(token, `${oldId} stays in storage`);
      const leaves = replacements.has(oldId) || retired.includes(oldId);
      assert.equal(Boolean(token.deprecated_at), leaves, `${oldId} ${leaves ? "leaves" : "stays in"} active reviews`);
    }
    await zam.installKvtTile(db, cell);
    assert.deepEqual(await snapshot(db), after, "a repeated install changes nothing");
  });

  for (const [oldId, successorId] of replacements) {
    await withLibrary(`collision-${oldId}.db`, async (db) => {
      await zam.installKvtTile(db, plainCell);
      await review(db, successorId, learner, 2, 13);
      const before = await snapshot(db);
      assert.ok(before.cards.some((card) => card.token_id === oldId));
      assert.ok(before.cards.some((card) => card.token_id === successorId));
      await assert.rejects(() => zam.installKvtTile(db, cell), /holds a card on both/i);
      assert.deepEqual(await snapshot(db), before, `${oldId}: a refused install changes nothing`);
    });
  }

  await withLibrary(
    "without-legacy.db",
    async (db) => {
      await zam.installKvtTile(db, cell);
      await zam.materialiseKvtCards(db, learner, cell.atoms.map((atom) => atom.id));
      await review(db, itemsOf(cell)[0].id, learner, 3, 2);
      const before = await snapshot(db);
      assert.equal(before.cards.length, itemsOf(cell).length);
      await zam.installKvtTile(db, cell);
      assert.deepEqual(await snapshot(db), before, "learners without the old cells keep their progress");
    },
    false,
  );

  console.log(
    `ok: 3 approved histories move unchanged, 1 old card retires, 8 stay active, all ${2 * oldIds.length} reviews survive, reinstall is idempotent, collisions are refused, and learners without the old cells keep all ${itemsOf(cell).length} cards.`,
  );
} finally {
  rmSync(workingDir, { recursive: true, force: true });
}
