import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL(file, import.meta.url));
const json = (file) => JSON.parse(read(file));
const proposal = json("../replaces-de-by.json");
const priorProposal = json("../../wirtschaft-recht-gymnasium-11/replaces-de-by.json");
const priorCell = json("../../wirtschaft-recht-gymnasium-11/cell.json");

for (const legacy of proposal.sources) {
  const bytes = read(`../${legacy.file}`);
  const fixture = JSON.parse(bytes);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), legacy.sha256, legacy.file);
  assert.equal(fixture.tile_id, legacy.tile_id, legacy.file);
  assert.equal(fixture.version, legacy.version, legacy.file);
}

assert.equal(priorProposal.status, "approved");
assert.match(priorProposal.approved, /^\d{4}-\d{2}-\d{2}$/);
const priorCards = priorCell.atoms.flatMap((atom) => atom.practice_items);
for (const mapped of proposal.previously_mapped) {
  const row = priorProposal.rows.find(
    (row) => row.de_by_cell === mapped.de_by_cell && row.de_by_id === mapped.de_by_id,
  );
  assert.equal(row?.action, "replace", mapped.de_by_id);
  assert.equal(row.academy_slug, mapped.academy_slug, mapped.de_by_id);
  const successors = priorCards.filter((card) => card.replaces?.includes(mapped.de_by_id));
  assert.deepEqual(
    successors.map(({ slug }) => slug),
    [mapped.academy_slug],
    mapped.de_by_id,
  );
}

console.log(
  `Legacy fixtures: ${proposal.sources.length} matching source digests and ${proposal.previously_mapped.length} approved Grade 11 successors.`,
);
