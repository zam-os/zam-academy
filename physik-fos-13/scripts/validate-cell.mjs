import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/**
 * Installs the cell into a disposable library with the published zam-core and
 * checks what a learner would experience: every card enrols, a second install
 * changes nothing, every card still cites its lesson, and the cell declares
 * neither `replaces` nor `retired_items`.
 *
 *   ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cell.mjs
 */
const root = new URL("../", import.meta.url);
const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const tile = JSON.parse(readFileSync(new URL("cell.json", root), "utf8"));

assert.ok(!("retired_items" in tile), "the cell retires nothing");
assert.ok(
  tile.atoms.every((atom) =>
    atom.practice_items.every((item) => !("replaces" in item)),
  ),
  "no card replaces an older one",
);

const items = tile.atoms.flatMap((atom) => atom.practice_items);
const dir = mkdtempSync(join(tmpdir(), "zam-physik-fos-13-"));
const user = tile.atoms[0].id;
let db;
try {
  db = await zam.openDatabase({
    dbPath: join(dir, "library.db"),
    initialize: true,
    useConfiguredCloud: false,
  });
  await zam.installKvtTile(db, tile);
  for (const item of items) await zam.ensureCard(db, item.id, user);
  const before = await db.prepare("SELECT * FROM cards ORDER BY id").all();
  assert.equal(before.length, items.length, "every card enrols");
  await zam.installKvtTile(db, tile);
  const after = await db.prepare("SELECT * FROM cards ORDER BY id").all();
  assert.deepEqual(after, before, "a second install changes nothing");
  for (const item of items) {
    const token = await zam.getTokenById(db, item.id);
    assert.equal(
      token.source_link,
      item.source_link,
      `${item.slug} cites its lesson`,
    );
  }
  console.log(
    `ok: ${tile.atoms.length} atoms / ${items.length} cards installed and verified idempotently.`,
  );
} finally {
  if (db) await db.close();
  rmSync(dir, { recursive: true, force: true });
}
