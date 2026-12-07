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
// The mapping stays a proposal until Thomas approves it (AGENTS.md hard rule 1).
assert.equal(mapping.approved, null);
assert.equal(mapping.status, "proposal-only");
for (const source of mapping.sources) {
  const bytes = readFileSync(join(root, source.file));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), source.sha256, source.file);
}
const slugs = tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.slug));
for (const row of mapping.rows) {
  assert.ok(["propose-replace-after-approval", "keep-active"].includes(row.action), row.de_by_id);
  if (row.action === "propose-replace-after-approval")
    assert.equal(slugs.filter((slug) => slug === row.academy_slug).length, 1, row.academy_slug);
  else assert.equal(row.academy_slug, null);
}
assert.ok(!("replaces" in tile));
assert.ok(!("retired_items" in tile));
assert.ok(
  tile.atoms.every((atom) =>
    atom.practice_items.every((item) => !("replaces" in item)),
  ),
);

const dir = mkdtempSync(join(tmpdir(), "zam-geschichte-fos11-"));
let db;
try {
  db = await zam.openDatabase({
    dbPath: join(dir, "library.db"),
    initialize: true,
    useConfiguredCloud: false,
  });
  await zam.installKvtTile(db, tile);
  const ids = tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id));
  for (const id of ids) await zam.ensureCard(db, id, tile.atoms[0].id);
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
