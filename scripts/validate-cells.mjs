#!/usr/bin/env node
// Installs the selected `<app>/cell.json` files into a throw-away ZAM library with the
// published zam-core, so a cell fails here before it reaches a learner, and
// checks that every card's curated distractors survive zam-core's own
// choice-option checks (`checkCandidate`, `checkShownSet`): a distractor
// outside the length band, or one that normalises to the answer, is dropped
// at review time and the curation is wasted.
//
//   ZAM_CORE=<file URL of zam-core's dist/index.js> node scripts/validate-cells.mjs [<app> ...]
// With no package arguments, validates every cell.
//
// CI installs zam-core at a pinned exact version (see .github/workflows/ci.yml).

import { mkdtempSync, readdirSync, readFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const zam = await import(process.env.ZAM_CORE ?? "zam-core");
const selected = process.argv.slice(2);
const apps = selected.length ? selected : readdirSync(root).sort();

/** Every reason zam-core would refuse a card's curated distractors. */
function distractorProblems(tile) {
  const problems = [];
  for (const atom of tile.atoms) {
    for (const item of atom.practice_items) {
      const distractors = item.choice_distractors ?? [];
      if (distractors.length === 0) continue;
      const { question, concept } = zam.kvtItemPlainTexts(item);
      const accepted = [];
      for (const distractor of distractors) {
        const text = distractor.text ?? "";
        const rejection = zam.checkCandidate(concept, text, accepted, question);
        if (rejection) {
          problems.push(`${item.id} (${item.slug}): "${text}" → ${rejection} against "${concept}"`);
        } else {
          accepted.push(text);
        }
      }
      if (accepted.length === distractors.length) {
        const cue = zam.checkShownSet([concept, ...accepted], 0);
        if (cue) {
          problems.push(`${item.id} (${item.slug}): shown set gives the answer away → ${cue} ("${concept}" beside ${accepted.map((t) => `"${t}"`).join(", ")})`);
        }
      }
    }
  }
  return problems;
}

/**
 * A question or concept is plain text or segments, never both: ZAM's bundle
 * check (`tests/kernel/bundled-tiles-card-text.test.ts` in zam-os/zam) refuses
 * a cell that carries both, so it would fail only when ZAM bundles it.
 */
function cardTextProblems(tile) {
  const problems = [];
  for (const atom of tile.atoms) {
    for (const item of atom.practice_items) {
      for (const field of ["question", "concept"]) {
        if ((item[field] === undefined) === (item[`${field}_segments`] === undefined)) {
          problems.push(`${item.id} (${item.slug}): ${field} needs exactly one of ${field} or ${field}_segments`);
        }
      }
      // ZAM's bundle check reads plain question, concept and sample-solution
      // text with zam-core's markup rules: two `$` with math-like text between
      // them (spreadsheet references such as `$E$1` twice in one sentence)
      // count as LaTeX.
      if (typeof zam.findPlainTextMarkup !== "function") continue;
      for (const field of ["question", "concept", "sample_solution"]) {
        if (typeof item[field] !== "string") continue;
        for (const markup of zam.findPlainTextMarkup(item[field])) {
          problems.push(`${item.id} (${item.slug}): ${field} has ${markup.code} ${markup.text.slice(0, 40)}`);
        }
      }
    }
  }
  return problems;
}

const dir = mkdtempSync(join(tmpdir(), "zam-academy-cells-"));
let failures = 0;
try {
  for (const app of apps) {
    const file = join(root, app, "cell.json");
    if (!existsSync(file)) continue;
    const tile = JSON.parse(readFileSync(file, "utf8"));
    const db = await zam.openDatabase({
      dbPath: join(dir, `${app}.db`),
      initialize: true,
      useConfiguredCloud: false,
    });
    try {
      await zam.installKvtTile(db, tile);
      const items = tile.atoms.reduce((n, atom) => n + atom.practice_items.length, 0);
      console.log(`ok   ${app}/cell.json  ${tile.tile_id} ${tile.version} (${items} items)`);
    } catch (error) {
      failures += 1;
      console.error(`FAIL ${app}/cell.json: ${error instanceof Error ? error.message : error}`);
    } finally {
      await db.close();
    }

    const textProblems = cardTextProblems(tile);
    if (textProblems.length > 0) {
      console.error(`FAIL ${app}/cell.json: ${textProblems.length} card text field(s) ZAM refuses`);
      for (const problem of textProblems) console.error(`     ${problem}`);
      failures += 1;
    }

    const problems = distractorProblems(tile);
    if (problems.length > 0) {
      console.error(
        `FAIL ${app}/cell.json: ${problems.length} curated distractor(s) zam-core would drop`,
      );
      for (const problem of problems) console.error(`     ${problem}`);
      failures += 1;
    } else {
      console.log(`ok   ${app}/cell.json  curated distractors pass zam-core's choice checks`);
    }
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
process.exit(failures === 0 ? 0 : 1);
