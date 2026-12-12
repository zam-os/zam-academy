// Run with the Academy's pinned zam-core. All databases are disposable.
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
assertMappingApproved(fileURLToPath(root), cell, "informatik-gymnasium-13");
assert.equal(cell.retired_items, undefined);
const zam = await import(process.env.ZAM_CORE ?? "zam-core");

const legacy = mapping.sources.map((source) => {
  const bytes = read(source.file);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), source.sha256, source.file);
  const tile = JSON.parse(bytes);
  assert.equal(tile.tile_id, source.tile_id);
  assert.equal(tile.version, source.version);
  return tile;
});
const items = cell.atoms.flatMap((atom) => atom.practice_items);
const approved = new Map(
  items.flatMap((item) => (item.replaces ?? []).map((oldId) => [oldId, item.id])),
);
assert.equal(approved.size, 3);
const retained = mapping.rows.filter((row) => row.action === "keep-active").map((row) => row.de_by_id);
assert.equal(retained.length, 5);
const oldIds = [...approved.keys(), ...retained];
assert.deepEqual(
  oldIds.toSorted(),
  legacy.flatMap((tile) => tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id))).toSorted(),
);

const userId = cell.atoms[0].id;
const secondUser = cell.atoms[1].id;
const directory = mkdtempSync(join(tmpdir(), "zam-inf13-migration-"));
const sql = {
  cards: "SELECT * FROM cards ORDER BY id",
  reviews: "SELECT * FROM review_logs ORDER BY id",
  replacements: "SELECT * FROM practice_item_replacements ORDER BY old_item_id, new_item_id",
  tokens: "SELECT * FROM tokens ORDER BY id",
};
const snapshot = async (db) => Object.fromEntries(
  await Promise.all(Object.entries(sql).map(async ([name, query]) => [name, await db.prepare(query).all()])),
);
const expectedRows = (rows) => rows.map((row) => ({
  ...row, token_id: approved.get(row.token_id) ?? row.token_id,
}));

async function reviewed(db, tokenId, user, rating) {
  const card = await zam.ensureCard(db, tokenId, user);
  for (const [time, result] of [[0, rating], [2, 3]]) {
    await zam.evaluateRating(db, {
      cardId: card.id,
      tokenId,
      userId: user,
      rating: result,
      answerFormat: "recall",
      responseTimeMs: 1200 + 300 * time,
      now: new Date(Date.UTC(2026, 8, 10 + time)),
    });
  }
}

async function trial(name, verify) {
  const db = await zam.openDatabase({
    dbPath: join(directory, name + ".db"), initialize: true, useConfiguredCloud: false,
  });
  try {
    for (const tile of legacy) await zam.installKvtTile(db, tile);
    await verify(db);
  } finally {
    await db.close();
  }
}

try {
  await trial("history", async (db) => {
    for (const [index, id] of oldIds.entries()) {
      await reviewed(db, id, userId, index % 2 ? 3 : 1);
    }
    for (const id of approved.keys()) await reviewed(db, id, secondUser, 4);
    const before = await snapshot(db);
    assert.equal(before.cards.length, 11);
    assert.equal(before.reviews.length, 22);

    await zam.installKvtTile(db, cell);
    const after = await snapshot(db);
    assert.deepEqual(after.cards, expectedRows(before.cards), "FSRS schedules and card IDs are preserved");
    assert.deepEqual(after.reviews, expectedRows(before.reviews), "review events and their data are preserved");
    assert.deepEqual(
      after.replacements.map(({ old_item_id, new_item_id }) => [old_item_id, new_item_id]).sort(),
      [...before.replacements.map(({ old_item_id, new_item_id }) => [old_item_id, new_item_id]),
        ...approved.entries()].sort(),
    );
    for (const id of oldIds) {
      const token = await zam.getTokenById(db, id);
      assert.ok(token);
      assert.equal(Boolean(token.deprecated_at), approved.has(id), id);
    }
    const queue = await zam.buildReviewQueue(db, {
      userId, tokenIds: oldIds, now: new Date("2030-01-01T00:00:00Z"),
      buryNewSiblings: false, buryReviewSiblings: false,
    });
    assert.equal(queue.items.length, retained.length);

    await zam.installKvtTile(db, cell);
    const repeated = await snapshot(db);
    for (const table of ["cards", "reviews", "replacements"]) {
      assert.deepEqual(repeated[table], after[table], `repeated install must preserve ${table}`);
    }

    const atoms = cell.atoms.map((atom) => atom.id);
    assert.deepEqual(await zam.materialiseKvtCards(db, userId, atoms), { cardsCreated: 47, cardsReused: 3 });
    const enrolled = await snapshot(db);
    assert.deepEqual(enrolled.reviews, after.reviews);
    const reviewedIds = new Set(after.cards.map((card) => card.id));
    for (const card of enrolled.cards) {
      if (reviewedIds.has(card.id)) continue;
      assert.equal(card.state, "new");
      assert.equal(card.reps, 0);
    }
    assert.deepEqual(await zam.materialiseKvtCards(db, userId, atoms), { cardsCreated: 0, cardsReused: 50 });
    assert.deepEqual(await snapshot(db), enrolled);
    console.log("Three transfers preserve card IDs, FSRS schedules and 22 review events across two learners. Five legacy cards stay active. Reinstall and enrolment are idempotent.");
  });

  // Simulate a learner who installed the first draft and reviewed both cards.
  const prerelease = structuredClone(cell);
  prerelease.version = "2026.12.1";
  for (const atom of prerelease.atoms) {
    for (const item of atom.practice_items) delete item.replaces;
  }
  for (const [oldId, successorId] of approved) {
    await trial(`collision-${oldId}`, async (db) => {
      await zam.installKvtTile(db, prerelease);
      await reviewed(db, oldId, userId, 3);
      await reviewed(db, successorId, userId, 4);
      const before = await snapshot(db);
      await assert.rejects(() => zam.installKvtTile(db, cell), (error) => {
        assert.match(error.message, /holds a card on both/i);
        assert.ok(error.message.includes(oldId) && error.message.includes(successorId));
        return true;
      });
      assert.deepEqual(await snapshot(db), before, "a collision must roll back all three transfers");
    });
  }
  console.log("A collision on any approved mapping rejects the install and rolls back all three transfers.");
} finally {
  rmSync(directory, { recursive: true, force: true });
}
