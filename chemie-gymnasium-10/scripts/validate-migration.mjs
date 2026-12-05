import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { assertMappingApproved } from "../../scripts/mapping-approval.mjs";
import { legacyTiles, mapping } from "./verify-legacy-snapshots.mjs";

const packageUrl = new URL("../", import.meta.url);
const readTile = (relativePath) => JSON.parse(readFileSync(new URL(relativePath, packageUrl)));
const cell = readTile("cell.json");
const zam = await import(process.env.ZAM_CORE ?? "zam-core");

assertMappingApproved(fileURLToPath(packageUrl), cell, "chemie-gymnasium-10");
assert.equal(mapping.status, "approved");
assert.deepEqual(cell.retired_items ?? [], []);

const itemsOf = (tile) => tile.atoms.flatMap((atom) => atom.practice_items);
const oldIds = legacyTiles.flatMap(itemsOf).map((item) => item.id);
const transfersOf = (tile) => new Map(
  itemsOf(tile).flatMap((item) => (item.replaces ?? []).map((oldId) => [oldId, item.id])),
);
const approved = transfersOf(cell);
const earlierCells = [readTile("../chemie-gymnasium-8/cell.json"), readTile("../chemie-gymnasium-9/cell.json")];
const earlierTransfers = new Map(
  earlierCells.flatMap((tile) => Array.from(transfersOf(tile))).filter(([id]) => oldIds.includes(id)),
);

assert.equal(oldIds.length, 20);
assert.equal(approved.size, 7);
assert.equal(mapping.rows.filter((row) => row.action === "keep-active").length, 13);
assert.equal(earlierTransfers.size, 2);
for (const id of earlierTransfers.keys()) assert.ok(!approved.has(id), id);

const candidate = {
  ...cell,
  version: "2026.12.1",
  atoms: cell.atoms.map((atom) => ({
    ...atom,
    practice_items: atom.practice_items.map(({ replaces, ...item }) => item),
  })),
};

const work = mkdtempSync(join(tmpdir(), "zam-chemie-gymnasium-10-migration-"));
const learner = cell.atoms[0].id;
const otherLearner = cell.atoms[1].id;

async function history(db) {
  return {
    cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
    reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
  };
}

async function snapshot(db) {
  return {
    ...(await history(db)),
    tokens: await db.prepare("SELECT * FROM tokens ORDER BY id").all(),
    replacements: await db.prepare(
      "SELECT * FROM practice_item_replacements ORDER BY old_item_id, new_item_id",
    ).all(),
  };
}

async function review(db, tokenId, userId, day, rating) {
  const card = await zam.ensureCard(db, tokenId, userId);
  await zam.evaluateRating(db, {
    cardId: card.id,
    tokenId,
    userId,
    rating,
    answerFormat: "recall",
    responseTimeMs: 1800,
    now: new Date(Date.UTC(2026, 10, day, 12)),
  });
}

async function withLegacyLibrary(name, check) {
  const db = await zam.openDatabase({
    dbPath: join(work, name + ".db"),
    initialize: true,
    useConfiguredCloud: false,
  });
  try {
    for (const tile of legacyTiles) await zam.installKvtTile(db, tile);
    for (const [index, id] of oldIds.entries()) {
      await review(db, id, learner, 7, (index % 4) + 1);
      await review(db, id, learner, 18, index % 2 ? 3 : 4);
    }
    await check(db);
  } finally {
    await db.close();
  }
}

const transfer = (rows) => rows.map((row) => ({
  ...row,
  token_id: approved.get(row.token_id) ?? row.token_id,
}));

async function assertTransfer(db, previouslyTransferred = new Map()) {
  const before = await history(db);
  await zam.installKvtTile(db, cell);
  const after = await snapshot(db);

  assert.deepEqual(after.cards, transfer(before.cards), "card IDs and FSRS state");
  assert.deepEqual(after.reviews, transfer(before.reviews), "all review events");
  for (const id of oldIds) {
    const token = await zam.getTokenById(db, id);
    assert.ok(token, id);
    assert.equal(Boolean(token.deprecated_at), approved.has(id) || previouslyTransferred.has(id), id);
  }

  const due = await zam.getDueCards(db, learner, "2027-12-31T12:00:00.000Z");
  assert.deepEqual(
    due.map((card) => card.token_id).sort(),
    oldIds.map((id) => approved.get(id) ?? previouslyTransferred.get(id) ?? id).sort(),
    "the review queue retains only active source cards and successors",
  );
  await zam.installKvtTile(db, cell);
  assert.deepEqual(await snapshot(db), after, "reinstall is idempotent");
}

try {
  await withLegacyLibrary("first-install", async (db) => {
    const before = await history(db);
    assert.equal(before.cards.length, 20);
    assert.equal(before.reviews.length, 40);
    await assertTransfer(db);
  });

  await withLegacyLibrary("after-earlier-cells", async (db) => {
    for (const tile of earlierCells) await zam.installKvtTile(db, tile);
    const before = await history(db);
    for (const [oldId, successorId] of earlierTransfers) {
      assert.ok((await zam.getTokenById(db, oldId)).deprecated_at, oldId);
      assert.ok(before.cards.some((card) => card.token_id === successorId && card.reps > 0), successorId);
    }
    await assertTransfer(db, earlierTransfers);
  });

  await withLegacyLibrary("upgrade-different-learners", async (db) => {
    await zam.installKvtTile(db, candidate);
    for (const id of approved.values()) await review(db, id, otherLearner, 21, 3);
    await assertTransfer(db);
  });

  for (const [oldId, successorId] of approved) {
    await withLegacyLibrary(`collision-${oldId}`, async (db) => {
      await zam.installKvtTile(db, candidate);
      await review(db, successorId, learner, 21, 3);
      const before = await snapshot(db);
      assert.ok(before.cards.some((card) => card.token_id === oldId));
      assert.ok(before.cards.some((card) => card.token_id === successorId));
      await assert.rejects(() => zam.installKvtTile(db, cell), /holds a card on both/i);
      assert.deepEqual(await snapshot(db), before, oldId);
    });
  }
  console.log("Verified seven history transfers, both earlier sibling transfers, repeat installs and all seven collision cases.");
} finally {
  rmSync(work, { recursive: true, force: true });
}
