import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL(file, import.meta.url));
const json = (file) => JSON.parse(read(file));
const mapping = json("../replaces-de-by.json");

for (const legacy of mapping.sources) {
  const bytes = read(`../${legacy.file}`);
  const fixture = JSON.parse(bytes);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), legacy.sha256, legacy.file);
  assert.equal(fixture.tile_id, legacy.tile_id, legacy.file);
  assert.equal(fixture.version, legacy.version, legacy.file);
}

// Items already owned by an earlier package keep their approved successor there.
for (const mapped of mapping.previously_mapped) {
  const priorProposal = json(`../../${mapped.owner}/replaces-de-by.json`);
  const priorCell = json(`../../${mapped.owner}/cell.json`);
  assert.equal(priorProposal.status, "approved", mapped.owner);
  assert.match(priorProposal.approved, /^\d{4}-\d{2}-\d{2}$/);
  const row = priorProposal.rows.find(
    (row) => row.de_by_cell === mapped.de_by_cell && row.de_by_id === mapped.de_by_id,
  );
  assert.equal(row?.action, "replace", mapped.de_by_id);
  assert.equal(row.academy_slug, mapped.academy_slug, mapped.de_by_id);
  const successors = priorCell.atoms
    .flatMap((atom) => atom.practice_items)
    .filter((card) => card.replaces?.includes(mapped.de_by_id));
  assert.deepEqual(
    successors.map(({ slug }) => slug),
    [mapped.academy_slug],
    mapped.de_by_id,
  );
}

console.log(
  `Legacy fixtures: ${mapping.sources.length} matching source digest, ${mapping.previously_mapped.length} approved successors in Grade 11 and 12, ${mapping.rows.length} rows retired with the old cell.`,
);
