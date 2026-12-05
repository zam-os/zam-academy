import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const packageUrl = new URL("../", import.meta.url);
export const mapping = JSON.parse(readFileSync(new URL("replaces-de-by.json", packageUrl)));
const covered = new Set();

export const legacyTiles = mapping.sources.map((source) => {
  const snapshot = readFileSync(new URL(source.file, packageUrl));
  assert.equal(createHash("sha256").update(snapshot).digest("hex"), source.sha256, source.file);
  const oldTile = JSON.parse(snapshot);
  assert.equal(oldTile.tile_id, source.tile_id);
  assert.equal(oldTile.version, source.version);

  for (const atom of oldTile.atoms) {
    for (const item of atom.practice_items) {
      assert.ok(!covered.has(item.id), `Duplicate snapshot item ${item.id}`);
      covered.add(item.id);
      const rows = mapping.rows.filter((row) => row.de_by_id === item.id);
      assert.equal(rows.length, 1, item.id);
      assert.equal(rows[0].de_by_cell, source.tile_id, item.id);
      const prompt = item.question ?? item.question_segments.map((s) => s.text ?? s.speech ?? s.tex).join("");
      assert.equal(rows[0].de_by_question, prompt, item.id);
    }
  }
  return oldTile;
});

assert.equal(covered.size, mapping.rows.length);
console.log(`Verified ${mapping.sources.length} byte-exact legacy snapshots and ${covered.size} mapped items.`);
