import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import contract from "./fixtures/public-contract.json";
import { ALL_LESSONS } from "../src/curriculum";
import { TRACKS } from "../src/model/types";
import { lessonLink, ZAM_CELL_ID } from "../src/zam/zam-link";

type Item = (typeof cell.atoms)[number]["practice_items"][number];
const cards: Item[] = cell.atoms.flatMap((atom) => atom.practice_items);
const idPattern = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("Published cell contract", () => {
  it("pins lesson links, atom ULIDs and all 147 practice item ULIDs and slugs", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(ALL_LESSONS.length);
    expect(cards).toHaveLength(147);
    const atomIds = cell.atoms.map((atom) => atom.id);
    const allIds = [...atomIds, ...cards.map((item) => item.id)];
    expect(new Set(allIds).size).toBe(allIds.length);
    expect(new Set(cards.map((card) => card.slug)).size).toBe(cards.length);

    for (const [index, atom] of cell.atoms.entries()) {
      const lesson = ALL_LESSONS[index];
      expect(atom.id).toMatch(idPattern);
      expect(atom.atom_uri).toBe(`urn:zam:atom:${atom.id}`);
      expect(atom.slug).toBe(`c11f-${lesson.id}`);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.practice_items).toHaveLength(3);
      for (const prerequisite of atom.prerequisites) {
        expect(atomIds.slice(0, index)).toContain(prerequisite.atom_id);
      }
      const [academy, ...lehrplan] = atom.curricula;
      expect(academy).toMatchObject({ provider: "zam-academy", subject: "chemie-fos-11", topic_code: lesson.stageId });
      expect(lehrplan.map((c) => c.track)).toEqual(lesson.tracks);
      for (const binding of lehrplan) {
        const track = binding.track as (typeof TRACKS)[number];
        expect(binding).toMatchObject({ provider: "lehrplanplus-bayern", school_type: "fos", grade: 11, subject: "chemie", topic_code: `lb${lesson.bindings[track]}`, exam_relevant: false });
        const areas = coverage.learning_areas[track];
        expect(areas.some((area) => `lb${area.lb}` === binding.topic_code && area.title === binding.topic_title)).toBe(true);
      }
      for (const item of atom.practice_items) {
        expect(item.id).toMatch(idPattern);
        expect(item.slug).toMatch(/^c11f-/);
        expect(item.source_link).toBe(atom.source_link);
        expect(item.question.length).toBeGreaterThan(10);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0]).toBe(item.concept);
          expect(item.fast_check?.options[1]).not.toBe(item.concept);
        } else {
          expect(item.tier).toBe("tier2_synthesis");
          expect(item.sample_solution).toBeTruthy();
        }
        expect(`${item.question} ${item.concept} ${item.sample_solution ?? ""}`, item.slug).not.toMatch(/\d\.\d|(^|[\s(:=>])-\d/);
      }
      expect({ lesson: lesson.id, atom: atom.id, items: atom.practice_items.map(({ id, slug }) => ({ id, slug })) }).toEqual(contract[index]);
    }
  });

  it("ships without a legacy mapping: no replaces and no retired items", () => {
    expect(cell).not.toHaveProperty("retired_items");
    expect(cards.some((card) => "replaces" in card)).toBe(false);
  });
});
