import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import contract from "./fixtures/public-contract.json";
import { ALL_LESSONS, findLessonById } from "../src/curriculum";
import { lessonLink, ZAM_CELL_ID } from "../src/zam/zam-link";

type Item = (typeof cell.atoms)[number]["practice_items"][number] & { replaces?: string[] };
const cards: Item[] = cell.atoms.flatMap((atom) => atom.practice_items);
const idPattern = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("Published cell contract", () => {
  it("pins lesson links, atom ULIDs and all 94 practice item ULIDs and slugs", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(ALL_LESSONS.length);
    expect(cards).toHaveLength(94);
    const atomIds = cell.atoms.map((atom) => atom.id);
    const allIds = [...atomIds, ...cards.map((item) => item.id)];
    expect(new Set(allIds).size).toBe(allIds.length);
    expect(new Set(cards.map((card) => card.slug)).size).toBe(cards.length);

    for (const [index, atom] of cell.atoms.entries()) {
      const lesson = ALL_LESSONS[index];
      expect(atom.id).toMatch(idPattern);
      expect(atom.atom_uri).toBe(`urn:zam:atom:${atom.id}`);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.practice_items.length).toBeGreaterThanOrEqual(3);
      for (const prerequisite of atom.prerequisites) {
        expect(atomIds.slice(0, index)).toContain(prerequisite.atom_id);
      }
      const [academy, lehrplan] = atom.curricula;
      expect(atom.curricula).toHaveLength(2);
      expect(academy).toMatchObject({ provider: "zam-academy", subject: "chemie-gymnasium-11", topic_code: lesson.stageId });
      expect(lehrplan).toMatchObject({ provider: "lehrplanplus-bayern", school_type: "gymnasium", grade: 11, track: "NTG", topic_code: `lb${lesson.bindings.NTG}` });
      expect(coverage.learning_areas.NTG.some((area) => `lb${area.lb}` === lehrplan.topic_code && area.title === lehrplan.topic_title)).toBe(true);
      for (const item of atom.practice_items) {
        expect(item.id).toMatch(idPattern);
        expect(item.source_link).toBe(atom.source_link);
        expect(item.question.length).toBeGreaterThan(10);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0]).toBe(item.concept);
        } else {
          expect(item.tier).toBe("tier2_synthesis");
          expect(item.sample_solution).toBeTruthy();
        }
        expect(`${item.question} ${item.concept} ${item.sample_solution ?? ""}`, item.slug).not.toMatch(/\d\.\d|(^|[\s(:=>])-\d/);
      }
      expect({ lesson: lesson.id, atom: atom.id, items: atom.practice_items.map(({ id, slug }) => ({ id, slug })) }).toEqual(contract[index]);
    }
  });

  it("binds LB 3 lessons to the right section of the coverage matrix", () => {
    for (const row of coverage.rows.filter((r) => r.lb === 3)) {
      expect(row.lessons.some((id) => findLessonById(id)?.lesson.lehrplan.includes(`LB ${row.section}`)), row.competence).toBe(true);
    }
  });

  it("keeps the legacy mapping a proposal until Thomas approves it", () => {
    expect(mapping.status).toBe("proposal-only");
    expect(mapping.approved).toBeNull();
    expect(mapping.rows).toHaveLength(8);
    expect(new Set(mapping.rows.map((row) => row.de_by_id)).size).toBe(mapping.rows.length);

    for (const row of mapping.rows) {
      expect(row.reason.length).toBeGreaterThan(30);
      if (row.category === "A" || row.category === "B") {
        expect(row.action).toBe("propose-replace-after-approval");
        expect(cards.filter((card) => card.slug === row.academy_slug)).toHaveLength(1);
      } else {
        expect(row.category).toBe("C");
        expect(["keep-active", "propose-retire-after-approval"]).toContain(row.action);
        expect(row.academy_slug).toBeNull();
      }
    }
    expect(mapping.rows.filter((row) => row.category === "A").map((row) => row.academy_slug)).toEqual(["c11g-disulfidbruecke"]);
    // Rows of the carbohydrate cell belong to chemie-gymnasium-10.
    expect(mapping.rows.some((row) => row.de_by_cell.includes("kohlenhydrate"))).toBe(false);

    expect(cell).not.toHaveProperty("retired_items");
    expect(cards.some((card) => card.replaces)).toBe(false);
  });
});
