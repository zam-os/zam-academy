#!/usr/bin/env node
// Approved mapping: the published cell moves the five A histories, keeps the eleven
// C cards active and changes no other evidence. Uses disposable libraries only;
// no learner library or configuration is opened.
//
//   ZAM_CORE=<file URL of zam-core's dist/index.js> node chemie-gymnasium-12/scripts/validate-migration.mjs
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { assertMappingApproved } from "../../scripts/mapping-approval.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const cell = JSON.parse(readFileSync(join(root, "cell.json"), "utf8"));
const mapping = JSON.parse(
  readFileSync(join(root, "replaces-de-by.json"), "utf8"),
);

assertMappingApproved(root, cell, "chemie-gymnasium-12");
assert.equal(mapping.status, "approved");
assert.match(mapping.approved, /^\d{4}-\d{2}-\d{2}$/);
assert.equal(cell.retired_items, undefined, "C cards stay active");

const itemsOf = (tile) => tile.atoms.flatMap((atom) => atom.practice_items);
assert.deepEqual(
  itemsOf(cell)
    .filter((item) => item.replaces)
    .map((item) => [item.slug, item.replaces])
    .sort(),
  mapping.rows
    .filter((row) => row.category === "A" || row.category === "B")
    .map((row) => [row.academy_slug, [row.de_by_id]])
    .sort(),
  "the cell declares exactly the approved A/B transfers",
);

const itemCount = itemsOf(cell).length;
const oldCells = mapping.sources.map((source) => {
  const bytes = readFileSync(join(root, source.file));
  assert.equal(
    createHash("sha256").update(bytes).digest("hex"),
    source.sha256,
  );
  return JSON.parse(bytes.toString("utf8"));
});
const oldIds = oldCells.flatMap((tile) =>
  tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id)),
);

for (const item of oldCells.flatMap(itemsOf)) {
  assert.deepEqual(
    mapping.rows.find((row) => row.de_by_id === item.id).de_by_question,
    item.question_segments ?? item.question,
    `exact original question text or segments: ${item.id}`,
  );
}
assert.deepEqual(
  [...oldIds].sort(),
  mapping.rows.map((row) => row.de_by_id).sort(),
);

const dir = mkdtempSync(join(tmpdir(), "zam-chemie12-gym-history-"));
const withoutToken = ({ token_id, ...fields }) => fields;

const snapshot = async (db) => ({
  tokens: await db.prepare("SELECT * FROM tokens ORDER BY id").all(),
  replacements: await db
    .prepare(
      "SELECT * FROM practice_item_replacements ORDER BY old_item_id, new_item_id",
    )
    .all(),
  cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
  reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
});

const reviewed = async (db, tokenId, userId, rating, day) => {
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
};

function assertRepeatedInstall(before, after) {
  assert.deepEqual(after.cards, before.cards);
  assert.deepEqual(after.reviews, before.reviews);
  assert.deepEqual(after.replacements, before.replacements);
  assert.deepEqual(after.tokens, before.tokens);
}

try {
  const aRows = mapping.rows.filter(
    (row) => row.category === "A" || row.category === "B",
  );
  const cRows = mapping.rows.filter((row) => row.category === "C");
  const cellItems = itemsOf(cell);
  const expected = new Map();

  for (const row of aRows) {
    assert.equal(row.action, "replace", `row ${row.de_by_id} action`);
    const successor = cellItems.find((item) => item.slug === row.academy_slug);
    assert.ok(successor, `missing successor ${row.academy_slug}`);
    assert.deepEqual(successor.replaces, [row.de_by_id]);
    expected.set(row.de_by_id, successor.id);
  }
  for (const row of cRows) {
    assert.equal(row.action, "keep-active", `row ${row.de_by_id} action`);
    assert.equal(row.academy_slug, null);
  }
  assert.equal(new Set(expected.values()).size, aRows.length);

  // Hypothetical earlier install without replaces declarations for upgrade/collision checks.
  const prerelease = structuredClone(cell);
  prerelease.version = "0.0.0";
  for (const atom of prerelease.atoms)
    for (const item of atom.practice_items) delete item.replaces;

  const transfer = (rows) =>
    rows.map((row) => ({
      ...row,
      token_id: expected.get(row.token_id) ?? row.token_id,
    }));

  const learner = cell.atoms[0].id;
  const otherLearner = cell.atoms[1].id;
  const atoms = cell.atoms.map((atom) => atom.id);

  async function assertTransfer(db, dbName) {
    const before = {
      cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
      reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
    };
    await zam.installKvtTile(db, cell);
    const after = await snapshot(db);

    assert.equal(after.cards.length, before.cards.length, `${dbName}: card count`);
    assert.equal(after.reviews.length, before.reviews.length, `${dbName}: review count`);
    for (const table of ["cards", "reviews"]) {
      for (const old of before[table]) {
        const fresh = after[table].find((row) => row.id === old.id);
        assert.ok(fresh, `${dbName}: missing ${table} row ${old.id}`);
        assert.deepEqual(withoutToken(fresh), withoutToken(old));
        assert.equal(fresh.token_id, expected.get(old.token_id) ?? old.token_id);
      }
    }
    for (const id of oldIds) {
      const token = await zam.getTokenById(db, id);
      assert.ok(token, id);
      assert.equal(Boolean(token.deprecated_at), expected.has(id), id);
    }
    assert.deepEqual(
      after.replacements.map(({ old_item_id, new_item_id }) => [
        old_item_id,
        new_item_id,
      ]),
      [...expected.entries()].sort(([a], [b]) => a.localeCompare(b)),
      "exactly the approved A transfers, never a replacement for a C card",
    );

    const queue = await zam.buildReviewQueue(db, {
      userId: learner,
      tokenIds: oldIds,
      now: new Date("2030-01-01T00:00:00Z"),
      buryNewSiblings: false,
      buryReviewSiblings: false,
    });
    assert.equal(queue.items.length, oldIds.length - aRows.length);

    await zam.installKvtTile(db, cell);
    assertRepeatedInstall(after, await snapshot(db));

    for (let round = 0; round < 5; round++) {
      const result = await zam.materialiseKvtCards(db, learner, atoms);
      if (result.cardsCreated === 0) break;
    }
    const complete = await snapshot(db);
    const learnerCards = complete.cards.filter((c) => c.user_id === learner);
    assert.equal(learnerCards.length, itemCount + oldIds.length - aRows.length);
    for (const fresh of learnerCards.filter(
      (card) => !after.cards.some((old) => old.id === card.id),
    )) {
      assert.equal(fresh.state, "new");
      assert.equal(fresh.stability, 0);
      assert.equal(fresh.reps, 0);
    }
    assert.deepEqual(await zam.materialiseKvtCards(db, learner, atoms), {
      cardsCreated: 0,
      cardsReused: itemCount,
    });
    assertRepeatedInstall(complete, await snapshot(db));
  }

  // 1. First install directly from the 4 legacy cells
  const trial = await zam.openDatabase({
    dbPath: join(dir, "transfer.db"),
    initialize: true,
    useConfiguredCloud: false,
  });
  try {
    for (const tile of oldCells) await zam.installKvtTile(trial, tile);
    for (const [index, id] of oldIds.entries()) {
      await reviewed(trial, id, learner, (index % 4) + 1, 7);
      await reviewed(trial, id, learner, index % 2 ? 3 : 4, 18);
    }
    await assertTransfer(trial, "first-install");
  } finally {
    await trial.close();
  }

  // 2. Multi-learner upgrade from a pre-release install
  const multi = await zam.openDatabase({
    dbPath: join(dir, "multi-learner.db"),
    initialize: true,
    useConfiguredCloud: false,
  });
  try {
    for (const tile of oldCells) await zam.installKvtTile(multi, tile);
    for (const [index, id] of oldIds.entries()) {
      await reviewed(multi, id, learner, (index % 4) + 1, 7);
      await reviewed(multi, id, learner, index % 2 ? 3 : 4, 18);
    }
    await zam.installKvtTile(multi, prerelease);
    for (const id of expected.values()) {
      await reviewed(multi, id, otherLearner, 3, 21);
    }
    const beforeAll = await snapshot(multi);
    await assertTransfer(multi, "multi-learner");
    const afterTransfer = (await snapshot(multi)).cards.filter(
      (c) => c.user_id === otherLearner,
    );
    assert.deepEqual(
      afterTransfer,
      transfer(beforeAll.cards.filter((c) => c.user_id === otherLearner)),
    );
  } finally {
    await multi.close();
  }

  // 3. Collision checks for every approved A transfer
  for (const [oldId, successorId] of expected) {
    const collision = await zam.openDatabase({
      dbPath: join(dir, `collision-${oldId}.db`),
      initialize: true,
      useConfiguredCloud: false,
    });
    try {
      for (const tile of oldCells) await zam.installKvtTile(collision, tile);
      await zam.installKvtTile(collision, prerelease);
      await reviewed(collision, oldId, learner, 1, 7);
      await reviewed(collision, successorId, learner, 3, 21);
      const before = await snapshot(collision);
      assert.ok(before.cards.some((card) => card.token_id === oldId));
      assert.ok(before.cards.some((card) => card.token_id === successorId));
      await assert.rejects(
        () => zam.installKvtTile(collision, cell),
        /holds a card on both/i,
      );
      assert.deepEqual(await snapshot(collision), before, oldId);
    } finally {
      await collision.close();
    }
  }

  console.log(
    `ok   Chemie 12 Gymnasium approved transfer: ${aRows.length} histories moved with all FSRS fields and reviews; ${cRows.length} C cards active; ${itemCount} cards enrolled (${itemCount - aRows.length} fresh); multi-learner and ${aRows.length} collision cases verified`,
  );
} finally {
  rmSync(dir, { recursive: true, force: true });
}
