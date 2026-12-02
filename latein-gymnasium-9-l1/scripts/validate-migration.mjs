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
const grade8 = JSON.parse(read("../latein-gymnasium-8-l1/cell.json"));
const zam = await import(process.env.ZAM_CORE ?? "zam-core");

assertMappingApproved(fileURLToPath(root), cell, "latein-gymnasium-9-l1");
assert.equal(mapping.status, "approved");
assert.deepEqual(cell.retired_items ?? [], []);

const [source] = mapping.sources;
const legacyBytes = read(source.fixture);
assert.equal(createHash("sha256").update(legacyBytes).digest("hex"), source.sha256);
const legacy = JSON.parse(legacyBytes);
assert.equal(legacy.tile_id, source.id);

const itemsOf = (tile) => tile.atoms.flatMap((atom) => atom.practice_items);
const legacyIds = itemsOf(legacy).map((item) => item.id);
assert.deepEqual(mapping.rows.map((row) => row.de_by_id).sort(), [...legacyIds].sort());

const caesarLegacyId = "01K8G9K0000000000000000J03";
const caesarSuccessor = itemsOf(cell).find((item) => item.slug === "l9-caesar-perspektive-check");
assert.deepEqual(
  itemsOf(cell).flatMap((item) => (item.replaces ?? []).map((oldId) => [oldId, item.id])),
  [[caesarLegacyId, caesarSuccessor.id]],
);
const gerundiveLegacyId = "01K8G9K0000000000000000J01";
const gerundiveSuccessor = itemsOf(grade8).find((item) => item.slug === "l8-gerundiv-praedikativ-check");
assert.deepEqual(gerundiveSuccessor.replaces, [gerundiveLegacyId]);

const caesarTransfer = new Map([[caesarLegacyId, caesarSuccessor.id]]);
const bothTransfers = new Map([...caesarTransfer, [gerundiveLegacyId, gerundiveSuccessor.id]]);
const learner = cell.atoms[0].id;
const directory = mkdtempSync(join(tmpdir(), "zam-latein-9-migration-"));

const history = async (db) => ({
  cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
  reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
});
const snapshot = async (db) => ({
  ...(await history(db)),
  tokens: await db.prepare("SELECT * FROM tokens ORDER BY id").all(),
  replacements: await db
    .prepare("SELECT * FROM practice_item_replacements ORDER BY old_item_id, new_item_id")
    .all(),
});

async function rate(db, tokenId, rating, day) {
  const card = await zam.ensureCard(db, tokenId, learner);
  await zam.evaluateRating(db, {
    cardId: card.id,
    tokenId,
    userId: learner,
    rating,
    answerFormat: "recall",
    responseTimeMs: 2400,
    now: new Date(Date.UTC(2026, 10, day, 12)),
  });
}

async function withLegacyLibrary(name, check) {
  const db = await zam.openDatabase({
    dbPath: join(directory, name),
    initialize: true,
    useConfiguredCloud: false,
  });
  try {
    await zam.installKvtTile(db, legacy);
    for (const [index, id] of legacyIds.entries()) {
      await rate(db, id, index + 1, 1);
      await rate(db, id, index % 2 ? 4 : 3, 11);
    }
    await check(db);
  } finally {
    await db.close();
  }
}

async function assertTransfer(db, tiles, expected) {
  const before = await history(db);
  assert.equal(before.cards.length, legacyIds.length);
  assert.equal(before.reviews.length, 2 * legacyIds.length);
  for (const tile of tiles) await zam.installKvtTile(db, tile);

  const rebind = (rows) => rows.map((row) => ({
    ...row,
    token_id: expected.get(row.token_id) ?? row.token_id,
  }));
  const after = await snapshot(db);
  assert.deepEqual(after.cards, rebind(before.cards));
  assert.deepEqual(after.reviews, rebind(before.reviews));
  for (const id of legacyIds) {
    const token = await zam.getTokenById(db, id);
    assert.ok(token, id);
    assert.equal(Boolean(token.deprecated_at), expected.has(id), id);
  }

  for (const tile of tiles) await zam.installKvtTile(db, tile);
  assert.deepEqual(await snapshot(db), after, "repeated installs preserve every row");
}

try {
  await withLegacyLibrary("grade-9.db", (db) => assertTransfer(db, [cell], caesarTransfer));
  await withLegacyLibrary("grade-8-first.db", (db) => assertTransfer(db, [grade8, cell], bothTransfers));
  await withLegacyLibrary("grade-9-first.db", (db) => assertTransfer(db, [cell, grade8], bothTransfers));

  await withLegacyLibrary("collision.db", async (db) => {
    // Model a library holding both cards by installing the pre-approval cell.
    const earlierCell = structuredClone(cell);
    earlierCell.version = "2026.12.1";
    for (const item of itemsOf(earlierCell)) delete item.replaces;
    await zam.installKvtTile(db, earlierCell);
    await rate(db, caesarSuccessor.id, 2, 13);

    const before = await snapshot(db);
    assert.ok(before.cards.some((card) => card.token_id === caesarLegacyId));
    assert.ok(before.cards.some((card) => card.token_id === caesarSuccessor.id));
    await assert.rejects(() => zam.installKvtTile(db, cell), /holds a card on both/i);
    assert.deepEqual(await snapshot(db), before, "a collision leaves the library intact");
  });

  console.log("ok: Caesar's full history transfers, Grade 8 and 9 install in either order, repeated installs preserve every row, and a collision preserves both cards.");
} finally {
  rmSync(directory, { recursive: true, force: true });
}
