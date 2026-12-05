import initSqlJs from "sql.js";
import { describe, expect, it } from "vitest";
import tile from "../cell.json";
import mapping from "../replaces-de-by.json";
import { ALL_LESSONS, initializeCurriculum } from "../src/curriculum";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

initializeCurriculum(await initSqlJs());

describe("Informatik M10 ZAM cell", () => {
  it("links one atom per lesson and sticks to the Mittlere-Reife curriculum", () => {
    expect(tile.tile_id).toBe(ZAM_CELL_ID);
    expect(tile.atoms.map((atom) => atom.slug)).toEqual(ALL_LESSONS.map((lesson) => lesson.id));
    const knownAtoms = new Set(tile.atoms.map((atom) => atom.id));
    const allIds = new Set<string>();
    for (const atom of tile.atoms) {
      expect(atom.source_link).toBe(lessonLink(atom.slug));
      for (const { atom_id } of atom.prerequisites) {
        expect(knownAtoms.has(atom_id) && allIds.has(atom_id)).toBe(true);
      }
      expect(atom.curricula.find((binding) => binding.provider === "lehrplanplus-bayern")).toMatchObject({
        school_type: "mittelschule", grade: 10, track: "M", subject: "informatik", topic_code: "lb1",
      });
      allIds.add(atom.id);
      expect(atom.practice_items).toHaveLength(3);
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(atom.source_link);
        expect(item.language).toBe("de");
        allIds.add(item.id);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(new Set(item.fast_check?.options).size).toBe(2);
          expect(item.fast_check?.options[item.fast_check.correct_index]).toBe(item.concept);
        } else {
          expect(item.sample_solution).toBeTruthy();
        }
      }
    }
    expect(allIds.size).toBe(28);
    for (const id of allIds) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
  });

  it("does not migrate existing cards and accepts card deep links at either level", () => {
    expect(mapping).toMatchObject({ status: "proposal-only", approved: null, sources: [], rows: [] });
    expect(tile).not.toHaveProperty("retired_items");
    for (const atom of tile.atoms) {
      for (const item of atom.practice_items) expect(item).not.toHaveProperty("replaces");
      const { hash } = new URL(atom.source_link);
      for (const level of [1, 2]) {
        expect(parseTrainingDeepLink(`${hash}&level=${level}`)).toEqual({ lessonId: atom.slug, level });
      }
    }
  });
});
