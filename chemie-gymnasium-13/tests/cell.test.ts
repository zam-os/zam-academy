import { describe, expect, it } from "vitest";
import dyes from "./fixtures/de-by-gymnasium-13-chemie-farbstoffe-mesomerie-chromophore-azofarbstoffe-spektroskopie-kvt.json";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import contract from "./fixtures/public-contract.json";
import legacySaeureBase from "./fixtures/de-by-gymnasium-12-chemie-saeure-base-gleichgewichte-ph-wert-titration-puffer-kvt.json";
import { ALL_LESSONS } from "../src/curriculum";
import { lessonLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const cards = cell.atoms.flatMap((atom) => atom.practice_items);
const idPattern = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("Published cell contract and proposal-only legacy mapping", () => {
  it("pins lesson links, atom ULIDs and all 82 practice item ULIDs and slugs", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(ALL_LESSONS.length);
    expect(cell.atoms).toHaveLength(39);
    expect(cards).toHaveLength(82);

    const atomIds = cell.atoms.map((atom) => atom.id);
    const allIds = [...atomIds, ...cards.map((item) => item.id)];
    expect(new Set(allIds).size).toBe(allIds.length);
    expect(new Set(cards.map((card) => card.slug)).size).toBe(cards.length);
    expect(cell.atoms[0].id.slice(10, 13)).not.toBe("000");

    for (const [index, atom] of cell.atoms.entries()) {
      const lesson = ALL_LESSONS[index];
      expect(atom.title).toBe(lesson.title);
      expect(atom.id).toMatch(idPattern);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      for (const prerequisite of atom.prerequisites) {
        expect(atomIds.slice(0, index)).toContain(prerequisite.atom_id);
      }

      const lpBindings = atom.curricula.filter(
        (binding) => binding.provider === "lehrplanplus-bayern",
      );
      expect(lpBindings).toHaveLength(1);
      const lp = lpBindings[0] as {
        track?: string;
        topic_code: string;
        topic_title: string;
      };
      const isEaOnly = !lesson.tracks.includes("gA");
      if (isEaOnly) {
        expect(lp.track).toBe("eA");
        expect(lp.topic_code).toBe(`lb${lesson.bindings.eA}`);
        expect(
          coverage.learning_areas.eA.some(
            (area) => `lb${area.lb}` === lp.topic_code && area.title === lp.topic_title,
          ),
        ).toBe(true);
      } else {
        expect(lp).not.toHaveProperty("track");
        expect(lp.topic_code).toBe(`lb${lesson.bindings.gA}`);
        expect(
          coverage.learning_areas.gA.some(
            (area) => `lb${area.lb}` === lp.topic_code && area.title === lp.topic_title,
          ),
        ).toBe(true);
      }

      for (const item of atom.practice_items) {
        expect(item.id).toMatch(idPattern);
        expect(item.source_link).toBe(atom.source_link);
        if (item.tier === "tier1_fast") {
          const fc = "fast_check" in item ? item.fast_check : undefined;
          expect(fc?.options).toHaveLength(2);
          expect(fc?.correct_index).toBe(0);
        } else {
          expect(item.tier).toBe("tier2_synthesis");
          expect("sample_solution" in item && Boolean(item.sample_solution)).toBe(true);
        }
      }

      expect({
        lesson: lesson.id,
        atom: atom.id,
        items: atom.practice_items.map(({ id, slug }) => ({ id, slug })),
      }).toEqual(contract[index]);
    }
  });

  it("keeps all eight legacy histories active without automatic transfer", () => {
    const ids = [dyes, legacySaeureBase].flatMap((tile) =>
      tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id)),
    );
    expect(mapping.rows.map((row) => row.de_by_id).sort()).toEqual(ids.sort());
    expect(new Set(ids).size).toBe(8);
    expect(mapping.status).toBe("proposal-only");
    expect(mapping.approved).toBeNull();
    expect(cell).not.toHaveProperty("retired_items");
    for (const item of cards) expect(item).not.toHaveProperty("replaces");
    for (const row of mapping.rows) {
      expect(row.action).toBe("keep-active");
      expect(row.reason.length).toBeGreaterThan(30);
    }
  });
});
