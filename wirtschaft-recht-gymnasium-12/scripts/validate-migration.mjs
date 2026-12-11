// Exercise the published tile on disposable databases without configured cloud access.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const read = (file) => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), "utf8"));
const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const cell = read("cell.json");
const mapping = read("replaces-de-by.json");
const legacyTiles = mapping.sources.map(({ file }) => read(file));
const legacyItems = legacyTiles.flatMap((tile) => tile.atoms.flatMap((atom) => atom.practice_items));
const cards = cell.atoms.flatMap((atom) => atom.practice_items);
const [transfer] = mapping.rows.filter((row) => row.action === "replace");
const oldId = transfer.de_by_id;
const successor = cards.find(({ slug }) => slug === transfer.academy_slug);
assert.deepEqual(successor.replaces, [oldId]);
assert.equal(legacyItems.length, 8);
assert.equal(cards.length, 65);

const unlinkedCell = {
  ...cell,
  atoms: cell.atoms.map((atom) => ({
    ...atom,
    practice_items: atom.practice_items.map(({ replaces, ...item }) => item),
  })),
};
const directory = mkdtempSync(join(tmpdir(), "zam-wr12-migration-"));
const learner = cell.atoms[0].id;
const newcomer = cell.atoms[1].id;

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

async function review(db, tokenId) {
  const card = await zam.ensureCard(db, tokenId, learner);
  for (const [day, rating] of [
    [26, 2],
    [27, 3],
  ]) {
    await zam.evaluateRating(db, {
      cardId: card.id,
      tokenId,
      userId: learner,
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
  rows.map((row) => (row.token_id === oldId ? { ...row, token_id: successor.id } : row));

try {
  await withLibrary("first-install", async (db) => {
    for (const item of legacyItems) await review(db, item.id);
    const before = await snapshot(db);
    assert.equal(before.cards.length, legacyItems.length);
    assert.equal(before.reviews.length, 2 * legacyItems.length);

    await zam.installKvtTile(db, cell);
    const installed = await snapshot(db);
    assert.deepEqual(installed.cards, rebind(before.cards), "card IDs and FSRS state");
    assert.deepEqual(installed.reviews, rebind(before.reviews), "review events");
    for (const item of legacyItems) {
      const token = await zam.getTokenById(db, item.id);
      assert.ok(token, "legacy token remains available as a historical reference");
      assert.equal(Boolean(token.deprecated_at), item.id === oldId, item.id);
    }
    const moved = await zam.ensureCard(db, successor.id, learner);
    assert.ok(moved.reps > 0);
    for (const item of cards) {
      const fresh = await zam.ensureCard(db, item.id, newcomer);
      assert.equal(fresh.reps, 0);
      assert.equal(fresh.stability, 0);
    }
    const enrolled = await snapshot(db);
    assert.equal(enrolled.cards.length, legacyItems.length + cards.length);

    await zam.installKvtTile(db, cell);
    assert.deepEqual(await snapshot(db), enrolled, "repeat install preserves both learners' state");
  });

  await withLibrary("both-cards", async (db) => {
    await zam.installKvtTile(db, unlinkedCell);
    await review(db, oldId);
    await review(db, successor.id);
    const before = await snapshot(db);
    await assert.rejects(() => zam.installKvtTile(db, cell), /holds a card on both|merge/i);
    assert.deepEqual(await snapshot(db), before, "the failed install must preserve both histories");
    assert.equal(Boolean((await zam.getTokenById(db, oldId)).deprecated_at), false);
  });

  console.log(
    "One approved card and its reviews transfer. Other histories and repeat installs stay intact. A collision rolls back.",
  );
} finally {
  rmSync(directory, { recursive: true, force: true });
}
