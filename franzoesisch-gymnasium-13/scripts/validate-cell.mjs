// Disposable library only. Never open a configured or personal library.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const tile = JSON.parse(
  readFileSync(new URL("../cell.json", import.meta.url), "utf8"),
);
const items = tile.atoms.flatMap((atom) => atom.practice_items);
const dir = mkdtempSync(join(tmpdir(), "zam-french13-gym-"));
let db;
try {
  db = await zam.openDatabase({
    dbPath: join(dir, "library.db"),
    initialize: true,
    useConfiguredCloud: false,
  });
  await zam.installKvtTile(db, tile);
  assert.equal(
    (await db.prepare("SELECT id FROM cards").all()).length,
    0,
    "installation must not enrol",
  );
  const user = "learner-french-13-gym";
  for (const item of items) {
    const card = await zam.ensureCard(db, item.id, user);
    assert.equal(card.reps, 0);
    const token = await zam.getTokenById(db, item.id);
    assert.equal(token.source_link, item.source_link);
    assert.equal(token.slug, item.slug);
    assert.equal(token.deprecated_at ?? null, null);
  }
  const first = await zam.ensureCard(db, items[0].id, user);
  await zam.evaluateRating(db, {
    cardId: first.id,
    tokenId: items[0].id,
    userId: user,
    rating: 3,
    answerFormat: "recall",
    now: new Date("2026-12-13T12:00:00Z"),
  });
  const snapshot = async () => ({
    cards: await db.prepare("SELECT * FROM cards ORDER BY id").all(),
    reviews: await db.prepare("SELECT * FROM review_logs ORDER BY id").all(),
  });
  const before = await snapshot();
  assert.equal(before.cards.length, items.length);
  assert.equal(before.reviews.length, 1);
  for (let repeat = 0; repeat < 2; repeat++) {
    await zam.installKvtTile(db, tile);
    for (const item of items) await zam.ensureCard(db, item.id, user);
    assert.deepEqual(await snapshot(), before);
  }
  console.log(
    `ok: install creates no cards; ${items.length} fresh cards enrol; repeat install/enrol preserves all cards and the recall record.`,
  );
} finally {
  await db?.close();
  rmSync(dir, { recursive: true, force: true });
}
