#!/usr/bin/env node
// Test the approved retirements and check that original FSRS data survives.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url));
const cell = JSON.parse(read("cell.json"));
const mapping = JSON.parse(read("replaces-de-by.json"));
const legacy = mapping.sources.map((source) => {
  const bytes = read(source.file);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), source.sha256);
  const tile = JSON.parse(bytes);
  assert.equal(tile.tile_id, source.tile_id);
  assert.equal(tile.version, source.version);
  return tile;
});
const originalIds = legacy.flatMap((tile) =>
  tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id)),
);
const retired = mapping.rows.filter((row) => row.action === "retire").map((row) => row.de_by_id);
const kept = mapping.rows.filter((row) => row.action === "keep-active").map((row) => row.de_by_id);
const newItems = cell.atoms.flatMap((atom) => atom.practice_items);
const userId = cell.atoms[0].id;

assert.deepEqual([...retired, ...kept].sort(), [...originalIds].sort());
assert.deepEqual(retired, [
  "01K8GAH0000000000000000J01",
  "01K8GAH0000000000000000J02",
  "01K8GAH0000000000000000J03",
]);
assert.deepEqual(cell.retired_items.map((item) => item.id), retired);
assert.ok(newItems.every((item) => !("replaces" in item)));

const dir = mkdtempSync(join(tmpdir(), "zam-wr9-migration-"));
async function inLibrary(name, check) {
  const db = await zam.openDatabase({
    dbPath: join(dir, name),
    initialize: true,
    useConfiguredCloud: false,
  });
  try {
    await check(db);
  } finally {
    await db.close();
  }
}

async function review(db, tokenId, index) {
  const { id: cardId } = await zam.ensureCard(db, tokenId, userId);
  const base = { cardId, tokenId, userId, answerFormat: "recall" };
  const now = new Date();
  await zam.evaluateRating(db, {
    ...base,
    rating: index % 3 === 0 ? 1 : 3,
    responseTimeMs: 1000 + index * 300,
    now,
  });
  await zam.evaluateRating(db, {
    ...base,
    rating: index % 2 === 0 ? 3 : 4,
    responseTimeMs: 1600 + index * 200,
    now: new Date(now.getTime() + (index + 1) * 86_400_000),
  });
}

async function snapshot(db) {
  return {
    cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
    reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
  };
}

async function dueTokens(db, cards) {
  const now = new Date(Math.max(...cards.map((card) => Date.parse(card.due_at))) + 86_400_000);
  const queue = await zam.buildReviewQueue(db, {
    userId, tokenIds: originalIds, now, buryNewSiblings: false, buryReviewSiblings: false,
  });
  return queue.items.map((item) => item.tokenId).sort();
}

try {
  await inLibrary("legacy.db", async (db) => {
    for (const tile of legacy) await zam.installKvtTile(db, tile);
    for (const [index, tokenId] of originalIds.entries()) await review(db, tokenId, index);
    const before = await snapshot(db);
    assert.equal(before.cards.length, 8);
    assert.equal(before.reviews.length, 16);
    assert.deepEqual(await dueTokens(db, before.cards), [...originalIds].sort());

    for (let install = 0; install < 2; install++) {
      await zam.installKvtTile(db, cell);
      assert.deepEqual(await snapshot(db), before, "original cards, FSRS state and reviews must survive");
      for (const tokenId of retired) {
        const token = await zam.getTokenById(db, tokenId);
        assert.ok(token?.deprecated_at, `${tokenId} must remain in storage in a deprecated state`);
        assert.equal(token.editorial_state, "deprecated");
      }
      for (const tokenId of kept) {
        const token = await zam.getTokenById(db, tokenId);
        assert.equal(token?.deprecated_at, null, `${tokenId} must stay active`);
      }
      assert.deepEqual(await dueTokens(db, before.cards), [...kept].sort());
    }
    console.log("ok   WR 9 Gymnasium: 3 cards retire, 5 stay active, all 16 reviews survive two installs");
  });

  await inLibrary("without-legacy.db", async (db) => {
    await zam.installKvtTile(db, cell);
    await zam.materialiseKvtCards(db, userId, cell.atoms.map((atom) => atom.id));
    await review(db, newItems[0].id, 2);
    const before = await snapshot(db);
    assert.equal(before.cards.length, newItems.length);
    assert.equal(before.reviews.length, 2);
    await zam.installKvtTile(db, cell);
    assert.deepEqual(await snapshot(db), before, "learners without the legacy tiles keep their progress");
    console.log(`ok   WR 9 Gymnasium: all ${newItems.length} Academy cards and their reviews survive reinstall in a fresh library`);
  });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
