import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Checks the approved mapping in throw-away libraries: the three A histories
// from the two Grade 8 cells move to their successors, the 13 C cards stay
// active, repeated installs change nothing, and a learner who already holds a
// successor card next to its old card makes the install refuse a merge.
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url));
const cell = JSON.parse(read("cell.json"));
const mapping = JSON.parse(read("replaces-de-by.json"));
const zam = await import(process.env.ZAM_CORE ?? "zam-core");

assert.equal(mapping.status, "approved");
assert.equal(mapping.approved, "2026-11-30");
const legacyTiles = mapping.sources.map((source) => {
  const bytes = read(source.file);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), source.sha256, source.file);
  return JSON.parse(bytes);
});
const items = cell.atoms.flatMap((atom) => atom.practice_items);
const approved = new Map(
  mapping.rows
    .filter((row) => row.action === "replace")
    .map((row) => [row.de_by_id, items.find((item) => item.slug === row.academy_slug).id]),
);
const oldItems = legacyTiles.flatMap((tile) => tile.atoms.flatMap((atom) => atom.practice_items));
assert.equal(approved.size, 3);
assert.equal(oldItems.length - approved.size, 13);
assert.deepEqual(mapping.rows.map((row) => row.de_by_id).sort(), oldItems.map((item) => item.id).sort());
assert.deepEqual(
  items.flatMap((item) => (item.replaces ?? []).map((id) => [id, item.id])).sort(),
  [...approved].sort(),
);
assert.deepEqual(cell.retired_items ?? [], []);

// The same cell without its replacements: a learner who already holds a
// successor card, for example from a local draft of this cell.
const withoutReplacements = {
  ...cell,
  version: "2026.11.0",
  atoms: cell.atoms.map((atom) => ({
    ...atom,
    practice_items: atom.practice_items.map(({ replaces, ...item }) => item),
  })),
};

const directory = mkdtempSync(join(tmpdir(), "zam-physik-gymnasium-9-migration-"));
const learner = cell.atoms[0].id;

async function withLibrary(name, check) {
  const db = await zam.openDatabase({
    dbPath: join(directory, `${name}.db`),
    initialize: true,
    useConfiguredCloud: false,
  });
  try {
    for (const tile of legacyTiles) await zam.installKvtTile(db, tile);
    await check(db);
  } finally {
    await db.close();
  }
}

async function review(db, tokenId, userId) {
  const card = await zam.ensureCard(db, tokenId, userId);
  for (const [day, rating] of [[26, 2], [27, 3]]) {
    await zam.evaluateRating(db, {
      cardId: card.id,
      tokenId,
      userId,
      rating,
      answerFormat: "recall",
      responseTimeMs: 1500,
      now: new Date(Date.UTC(2026, 10, day, 12)),
    });
  }
}

const snapshot = async (db) => ({
  cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
  reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
});
const rebind = (rows) =>
  rows.map((row) => ({ ...row, token_id: approved.get(row.token_id) ?? row.token_id }));

try {
  await withLibrary("first-install", async (db) => {
    for (const { id } of oldItems) await review(db, id, learner);
    const before = await snapshot(db);
    assert.equal(before.cards.length, oldItems.length);
    assert.equal(before.reviews.length, 2 * oldItems.length);

    await zam.installKvtTile(db, cell);
    const after = await snapshot(db);
    assert.deepEqual(after.cards, rebind(before.cards), "card IDs and FSRS state must be preserved");
    assert.deepEqual(after.reviews, rebind(before.reviews), "every review event must be preserved");
    for (const { id } of oldItems) {
      const token = await zam.getTokenById(db, id);
      assert.ok(token, "legacy tokens must remain available for historical references");
      assert.equal(Boolean(token.deprecated_at), approved.has(id), id);
    }
    for (const id of approved.values()) {
      const token = await zam.getTokenById(db, id);
      assert.equal(Boolean(token.deprecated_at), false);
    }
    await zam.installKvtTile(db, cell);
    assert.deepEqual(await snapshot(db), after, "reinstallation must leave all histories intact");
  });

  for (const [oldId, successor] of approved) {
    await withLibrary(`collision-${oldId}`, async (db) => {
      await zam.installKvtTile(db, withoutReplacements);
      await review(db, oldId, learner);
      await review(db, successor, learner);
      const before = await snapshot(db);

      await assert.rejects(() => zam.installKvtTile(db, cell), /holds a card on both|merge/i);
      assert.deepEqual(await snapshot(db), before, "a conflict must preserve both histories");
      for (const id of approved.keys()) {
        const token = await zam.getTokenById(db, id);
        assert.equal(Boolean(token.deprecated_at), false, "a conflict must roll back legacy deactivation");
      }
    });
  }
  console.log(
    "ok: 3 Grade 8 histories move to their Grade 9 successors, 13 C cards stay active, a repeat install preserves state and each collision rolls back",
  );
} finally {
  rmSync(directory, { recursive: true, force: true });
}
