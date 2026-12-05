import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import contract from "./fixtures/public-contract.json";
import { ALL_LESSONS } from "../src/curriculum";
import { lessonLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const cards = cell.atoms.flatMap((atom) => atom.practice_items);
const idPattern = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("Published cell contract", () => {
  it("pins lesson links, atom ULIDs and all 115 practice item ULIDs and slugs", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(ALL_LESSONS.length);
    expect(cards).toHaveLength(115);
    const atomIds = cell.atoms.map((atom) => atom.id);
    const allIds = [...atomIds, ...cards.map((item) => item.id)];
    expect(new Set(allIds).size).toBe(allIds.length);

    for (const [index, atom] of cell.atoms.entries()) {
      const lesson = ALL_LESSONS[index];
      expect(atom.id).toMatch(idPattern);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      for (const prerequisite of atom.prerequisites) {
        expect(atomIds.slice(0, index)).toContain(prerequisite.atom_id);
      }
      const curricula = atom.curricula.filter((binding) => binding.provider === "lehrplanplus-bayern");
      const expected = Object.entries(lesson.bindings).flatMap(([track, area]) =>
        (track === "NTG" ? ["NTG"] : ["HG", "SG", "MuG", "WWG", "SWG"]).map((label) => `10:${label}:lb${area}`),
      );
      expect(curricula.map((binding) => `${binding.grade}:${binding.track}:${binding.topic_code}`)).toEqual(expected);
      expect(curricula.every((binding) => coverage.learning_areas[binding.track === "NTG" ? "NTG" : "CH"].some(
        (area) => `lb${area.lb}` === binding.topic_code && area.title === binding.topic_title,
      ))).toBe(true);
      for (const item of atom.practice_items) {
        expect(item.id).toMatch(idPattern);
        expect(item.source_link).toBe(atom.source_link);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
        } else {
          expect(item.tier).toBe("tier2_synthesis");
          expect(item.sample_solution).toBeTruthy();
        }
      }
      expect({ lesson: lesson.id, atom: atom.id, items: atom.practice_items.map(({ id, slug }) => ({ id, slug })) }).toEqual(contract[index]);
    }
  });

  it("transfers exactly the seven approved history mappings", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-05");
    expect(mapping.rows).toHaveLength(20);
    expect(new Set(mapping.rows.map((row) => row.de_by_id)).size).toBe(mapping.rows.length);
    expect(new Set(cards.map((card) => card.slug)).size).toBe(cards.length);

    const approved = mapping.rows.filter((row) => row.category === "A");
    expect(approved).toHaveLength(7);
    expect(new Set(approved.map((row) => row.academy_slug)).size).toBe(7);
    for (const row of mapping.rows) {
      expect(row.reason.length).toBeGreaterThan(30);
      if (row.category === "A") {
        expect(row.action).toBe("replace");
        expect(cards.some((card) => card.slug === row.academy_slug)).toBe(true);
      } else {
        expect(row.category).toBe("C");
        expect(row.action).toBe("keep-active");
        expect(row.academy_slug).toBeNull();
      }
    }

    expect(cell).not.toHaveProperty("retired_items");
    const transfers = cards.flatMap((card: { slug: string; replaces?: string[] }) =>
      (card.replaces ?? []).map((oldId) => [oldId, card.slug]),
    );
    expect(transfers.sort()).toEqual(approved.map((row) => [row.de_by_id, row.academy_slug]).sort());
  });
});
