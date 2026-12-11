import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const tile = JSON.parse(readFileSync(join(root, "cell.json"), "utf8"));
const mapping = JSON.parse(readFileSync(join(root, "replaces-de-by.json"), "utf8"));
assert.equal(mapping.approved, null);
assert.equal(mapping.status, "proposal-only");
const snapshots = mapping.sources.map((source) => {
  const bytes = readFileSync(join(root, source.file));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), source.sha256);
  const legacy = JSON.parse(bytes);
  assert.equal(legacy.tile_id, source.tile_id);
  assert.equal(legacy.version, source.version);
  return legacy;
});
assert.deepEqual(
  mapping.rows.map((row) => `${row.de_by_cell}/${row.de_by_id}`).sort(),
  snapshots.flatMap((legacy) => legacy.atoms.flatMap((atom) =>
    atom.practice_items.map((item) => `${legacy.tile_id}/${item.id}`))).sort(),
);
const items = tile.atoms.flatMap((atom) => atom.practice_items);
const successors = mapping.rows.filter((row) => row.category === "A").map((row) => row.academy_slug);
assert.equal(new Set(successors).size, successors.length);
for (const row of mapping.rows) {
  if (row.category === "A") {
    assert.equal(row.action, "propose-replace-after-approval");
    assert.equal(items.filter((item) => item.slug === row.academy_slug).length, 1);
  } else {
    assert.equal(row.category, "C");
    assert.equal(row.action, "keep-active");
    assert.equal(row.academy_slug, null);
  }
}
assert.ok(!("replaces" in tile));
assert.ok(!("retired_items" in tile));
assert.ok(
  tile.atoms.every((atom) =>
    atom.practice_items.every((item) => !("replaces" in item)),
  ),
);

const dir = mkdtempSync(join(tmpdir(), "zam-geschichte-gy12-"));
let db;
try {
  db = await zam.openDatabase({
    dbPath: join(dir, "library.db"),
    initialize: true,
    useConfiguredCloud: false,
  });
  await zam.installKvtTile(db, tile);
  const ids = tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id));
  for (const atom of tile.atoms) {
    for (const item of atom.practice_items) await zam.ensureCard(db, item.id, atom.id);
  }
  const before = await db.prepare("SELECT * FROM cards ORDER BY id").all();
  assert.equal(before.length, ids.length);
  await zam.installKvtTile(db, tile);
  const after = await db.prepare("SELECT * FROM cards ORDER BY id").all();
  assert.deepEqual(after, before);
  for (const item of tile.atoms.flatMap((atom) => atom.practice_items)) {
    const token = await zam.getTokenById(db, item.id);
    assert.equal(token.source_link, item.source_link);
  }
  console.log(
    `ok: ${tile.atoms.length} atoms / ${ids.length} cards installed and verified idempotently.`,
  );
} finally {
  if (db) await db.close();
  rmSync(dir, { recursive: true, force: true });
}
