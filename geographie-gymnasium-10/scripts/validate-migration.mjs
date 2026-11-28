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

assertMappingApproved(fileURLToPath(root), cell, "geographie-gymnasium-10");
assert.equal(mapping.status, "approved");
assert.deepEqual(cell.retired_items ?? [], []);

const oldTiles = mapping.sources.map((source) => {
  const file = source.file ?? source.fixture ?? source.path;
  const bytes = read(file);
  assert.equal(
    createHash("sha256").update(bytes).digest("hex"),
    source.sha256,
    file,
  );
  return JSON.parse(bytes);
});
const itemsOf = (tile) => tile.atoms.flatMap((atom) => atom.practice_items);
const oldIds = oldTiles.flatMap(itemsOf).map((item) => item.id);
assert.equal(oldIds.length, 12);
assert.deepEqual(
  mapping.rows.map((row) => row.de_by_id).sort(),
  [...oldIds].sort(),
);
const replacements = new Map(
  itemsOf(cell).flatMap((item) =>
    (item.replaces ?? []).map((oldId) => [oldId, item.id]),
  ),
);
assert.equal(replacements.size, 5);
assert.equal(new Set(replacements.values()).size, replacements.size);
const targets = new Map(itemsOf(cell).map((item) => [item.slug, item.id]));
const approvedPairs = mapping.rows
  .filter((row) => row.action === "replace")
  .map((row) => [row.de_by_id, targets.get(row.academy_slug)]);
assert.deepEqual([...replacements].sort(), approvedPairs.sort());
assert.equal(
  mapping.rows.filter((row) => row.action === "keep-active").length,
  7,
);

// Reconstruct the published first version, whose only differences are the
// cell version and the approved replacement declarations.
const earlierCell = structuredClone(cell);
earlierCell.version = "2026.11.1";
for (const item of itemsOf(earlierCell)) delete item.replaces;

const workingDir = mkdtempSync(join(tmpdir(), "zam-geographie-gymnasium-10-migration-"));
const learner = cell.atoms[0].id;
const otherLearner = cell.atoms[1].id;
const snapshotHistory = async (db) => ({
  cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
  reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
});
const snapshot = async (db) => ({
  ...(await snapshotHistory(db)),
  tokens: await db.prepare("SELECT * FROM tokens ORDER BY id").all(),
  replacements: await db
    .prepare(
      "SELECT * FROM practice_item_replacements ORDER BY old_item_id, new_item_id",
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
    now: new Date(Date.UTC(2026, 10, day, 12)),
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
  const before = await snapshotHistory(db);
  assert.equal(before.cards.length, oldIds.length + additionalCards);
  assert.equal(before.reviews.length, 2 * oldIds.length + additionalCards);
  const rebind = (rows) =>
    rows.map((row) => ({
      ...row,
      token_id: replacements.get(row.token_id) ?? row.token_id,
    }));
  await zam.installKvtTile(db, cell);
  const after = await snapshot(db);
  assert.deepEqual(after.cards, rebind(before.cards));
  assert.deepEqual(after.reviews, rebind(before.reviews));
  for (const oldId of oldIds) {
    const token = await zam.getTokenById(db, oldId);
    assert.ok(token, oldId);
    assert.equal(Boolean(token.deprecated_at), replacements.has(oldId), oldId);
  }
  await zam.installKvtTile(db, cell);
  assert.deepEqual(await snapshot(db), after, "reinstall is idempotent");
}

try {
  await withLegacyLibrary("fresh-install.db", (db) => assertTransfer(db, 0));
  await withLegacyLibrary("upgrade.db", async (db) => {
    await zam.installKvtTile(db, earlierCell);
    // A different learner already holds the successor cards. That learner's
    // reviews survive the upgrade and do not block the legacy learner.
    for (const successorId of replacements.values())
      await review(db, successorId, otherLearner, 3, 13);
    await assertTransfer(db, replacements.size);
  });
  for (const [oldId, successorId] of replacements) {
    await withLegacyLibrary(`collision-${oldId}.db`, async (db) => {
      await zam.installKvtTile(db, earlierCell);
      await review(db, successorId, learner, 2, 13);
      const before = await snapshot(db);
      assert.ok(before.cards.some((card) => card.token_id === oldId));
      assert.ok(before.cards.some((card) => card.token_id === successorId));
      await assert.rejects(
        () => zam.installKvtTile(db, cell),
        /holds a card on both/i,
      );
      assert.deepEqual(await snapshot(db), before, oldId);
    });
  }
  console.log(
    "ok: all 5 approved histories transfer unchanged on install and upgrade, 7 other legacy cards stay active, reinstall is idempotent, and collisions preserve both histories.",
  );
} finally {
  rmSync(workingDir, { recursive: true, force: true });
}
