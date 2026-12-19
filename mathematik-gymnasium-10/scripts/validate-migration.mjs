// Disposable libraries only. Never open a configured or personal library.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url));
const cell = JSON.parse(read("cell.json"));
const mapping = JSON.parse(read("replaces-de-by.json"));
const zam = await import(process.env.ZAM_CORE ?? "zam-core");

assert.equal(mapping.status, "approved");
assert.match(mapping.approved, /^\d{4}-\d{2}-\d{2}$/);
function readLegacyTiles(sources, prefix = "") {
  return sources.map((source) => {
    const bytes = read(prefix + source.file);
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      source.sha256,
      source.file,
    );
    const tile = JSON.parse(bytes);
    assert.equal(tile.tile_id, source.tile_id);
    return tile;
  });
}

const legacyTiles = readLegacyTiles(mapping.sources);
const items = cell.atoms.flatMap((atom) => atom.practice_items);
const approved = new Map(
  mapping.rows
    .filter((row) => row.action === "replace")
    .map((row) => [
      row.de_by_id,
      items.find((item) => item.slug === row.academy_slug).id,
    ]),
);
const oldItems = legacyTiles.flatMap((tile) =>
  tile.atoms.flatMap((atom) => atom.practice_items),
);
const retained = mapping.rows.filter((row) => row.action === "keep-active");
const [previousTransfer] = mapping.handled_elsewhere;
assert.equal(approved.size, 5);
assert.equal(retained.length, 14);
assert.equal(mapping.handled_elsewhere.length, 1);
assert.deepEqual(
  [...mapping.rows, ...mapping.handled_elsewhere]
    .map((row) => row.de_by_id)
    .sort(),
  oldItems.map((item) => item.id).sort(),
);
assert.deepEqual(
  items
    .flatMap((item) => (item.replaces ?? []).map((id) => [id, item.id]))
    .sort(),
  [...approved].sort(),
);
assert.deepEqual(cell.retired_items ?? [], []);

// The PR originally offered this revision without history links. Use it to
// test a library where a learner has already reviewed a successor.
const unlinkedCell = {
  ...cell,
  version: "2026.12.1",
  atoms: cell.atoms.map((atom) => ({
    ...atom,
    practice_items: atom.practice_items.map(({ replaces, ...item }) => item),
  })),
};

const directory = mkdtempSync(
  join(tmpdir(), "zam-mathematik-gymnasium-10-migration-"),
);
const legacyLearner = cell.atoms[0].id;
const freshLearner = cell.atoms[1].id;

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
  for (const [day, rating] of [
    [26, 2],
    [27, 3],
  ]) {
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
  rows.map((row) => ({
    ...row,
    token_id: approved.get(row.token_id) ?? row.token_id,
  }));

try {
  await withLibrary("first-install", async (db) => {
    for (const { id } of oldItems) await review(db, id, legacyLearner);
    const before = await snapshot(db);
    assert.equal(before.cards.length, oldItems.length);
    assert.equal(before.reviews.length, 2 * oldItems.length);

    await zam.installKvtTile(db, cell);
    const after = await snapshot(db);
    assert.deepEqual(
      after.cards,
      rebind(before.cards),
      "card IDs and FSRS state must be preserved",
    );
    assert.deepEqual(
      after.reviews,
      rebind(before.reviews),
      "every review event must be preserved",
    );
    for (const { id } of oldItems) {
      const token = await zam.getTokenById(db, id);
      assert.ok(
        token,
        "legacy tokens must remain available for historical references",
      );
      assert.equal(Boolean(token.deprecated_at), approved.has(id), id);
    }
    for (const id of approved.values()) {
      const token = await zam.getTokenById(db, id);
      assert.equal(Boolean(token.deprecated_at), false);
      const card = await zam.ensureCard(db, id, legacyLearner);
      assert.ok(card.reps > 0, "the successor carries the moved history");
    }

    const due = await zam.getDueCards(
      db,
      legacyLearner,
      "2026-12-31T12:00:00.000Z",
    );
    assert.deepEqual(
      due.map((card) => card.token_id).sort(),
      oldItems.map(({ id }) => approved.get(id) ?? id).sort(),
      "the queue should contain the successors and the untouched legacy cards",
    );

    // Installing enrols nobody; a new learner starts all cards fresh.
    assert.equal((await snapshot(db)).cards.length, oldItems.length);
    for (const item of items) {
      const card = await zam.ensureCard(db, item.id, freshLearner);
      assert.equal(card.reps, 0);
      assert.equal(card.stability, 0);
      assert.equal(
        (await zam.getTokenById(db, item.id)).source_link,
        item.source_link,
      );
    }
    const enrolled = await snapshot(db);
    assert.equal(enrolled.cards.length, oldItems.length + items.length);

    for (let repeat = 0; repeat < 2; repeat++) {
      await zam.installKvtTile(db, cell);
      for (const item of items) await zam.ensureCard(db, item.id, freshLearner);
      assert.deepEqual(
        await snapshot(db),
        enrolled,
        "reinstallation must leave all histories intact",
      );
    }
  });

  await withLibrary("after-grade-nine", async (db) => {
    const gradeNine = "../mathematik-gymnasium-9/";
    const gradeNineMapping = JSON.parse(
      read(gradeNine + "replaces-de-by.json"),
    );
    const gradeNineCell = JSON.parse(read(gradeNine + "cell.json"));
    const otherLegacyTiles = readLegacyTiles(
      gradeNineMapping.sources,
      gradeNine,
    ).filter(
      (tile) =>
        !legacyTiles.some((installed) => installed.tile_id === tile.tile_id),
    );
    for (const tile of otherLegacyTiles) await zam.installKvtTile(db, tile);

    const migratedInGradeNine = previousTransfer.de_by_id;
    const gradeNineSuccessor = gradeNineCell.atoms
      .flatMap((atom) => atom.practice_items)
      .find((item) => item.slug === previousTransfer.academy_slug);
    assert.ok(gradeNineSuccessor?.replaces?.includes(migratedInGradeNine));
    for (const { id } of oldItems) await review(db, id, legacyLearner);

    await zam.installKvtTile(db, gradeNineCell);
    const before = await snapshot(db);
    const priorHistory = before.cards.find(
      (card) => card.token_id === gradeNineSuccessor.id,
    );
    assert.ok(priorHistory?.reps > 0);
    assert.ok((await zam.getTokenById(db, migratedInGradeNine)).deprecated_at);

    await zam.installKvtTile(db, cell);
    const after = await snapshot(db);
    assert.deepEqual(
      after.cards,
      rebind(before.cards),
      "Grade 10 must preserve the already transferred Grade 9 card",
    );
    assert.deepEqual(
      after.reviews,
      rebind(before.reviews),
      "Grade 9 review evidence must stay with its successor",
    );
    assert.ok((await zam.getTokenById(db, migratedInGradeNine)).deprecated_at);
  });

  for (const [oldId, successor] of approved) {
    await withLibrary(`collision-${oldId}`, async (db) => {
      await zam.installKvtTile(db, unlinkedCell);
      for (const id of approved.keys()) await review(db, id, legacyLearner);
      await review(db, successor, legacyLearner);
      const before = await snapshot(db);

      await assert.rejects(
        () => zam.installKvtTile(db, cell),
        /holds a card on both|merge/i,
      );
      assert.deepEqual(
        await snapshot(db),
        before,
        "a conflict must preserve both histories",
      );
      for (const id of approved.keys()) {
        const token = await zam.getTokenById(db, id);
        assert.equal(
          Boolean(token.deprecated_at),
          false,
          "a conflict must roll back legacy deactivation",
        );
      }
    });
  }
  console.log(
    "ok: 5 approved histories move and 14 keep-active cards remain; existing Grade 9 history is preserved, 66 cards enrol fresh, repeat installs are stable and all 5 collision cases roll back",
  );
} finally {
  rmSync(directory, { recursive: true, force: true });
}
