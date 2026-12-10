import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import contract from "./fixtures/public-contract.json";
import legacyGleichgewicht from "./fixtures/de-by-gymnasium-12-chemie-chemisches-gleichgewicht-massenwirkungsgesetz-le-chatelier-kvt.json";
import legacyElektrochemie from "./fixtures/de-by-gymnasium-12-chemie-elektrochemie-galvanische-zelle-nernst-gleichung-elektrolyse-kvt.json";
import legacySaeureBase from "./fixtures/de-by-gymnasium-12-chemie-saeure-base-gleichgewichte-ph-wert-titration-puffer-kvt.json";
import legacyKomplexe from "./fixtures/de-by-gymnasium-13-chemie-komplexchemie-ligandenfeldtheorie-chelate-haemoglobin-kvt.json";
import { ALL_LESSONS } from "../src/curriculum";
import { lessonLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const cards = cell.atoms.flatMap((atom) => atom.practice_items);
const idPattern = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("Published cell contract and proposal-only legacy mapping", () => {
  it("pins lesson links, atom ULIDs and all 132 practice item ULIDs and slugs", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(ALL_LESSONS.length);
    expect(cell.atoms).toHaveLength(44);
    expect(cards).toHaveLength(132);

    const atomIds = cell.atoms.map((atom) => atom.id);
    const allIds = [...atomIds, ...cards.map((item) => item.id)];
    expect(new Set(allIds).size).toBe(allIds.length);
    expect(new Set(cards.map((card) => card.slug)).size).toBe(cards.length);
    expect(cell.atoms[0].id.slice(10, 13)).not.toBe("000");

    for (const [index, atom] of cell.atoms.entries()) {
      const lesson = ALL_LESSONS[index];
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

  it("declares the approved A transfers in cell.json and matches replaces-de-by.json", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-10");
    expect(typeof mapping.source === "string" && mapping.source.includes("Thomas")).toBe(true);
    expect(mapping.sources).toHaveLength(4);
    expect(mapping.rows).toHaveLength(16);
    expect(new Set(mapping.rows.map((row) => row.de_by_id)).size).toBe(mapping.rows.length);

    const legacyIds = [
      legacyGleichgewicht,
      legacyElektrochemie,
      legacySaeureBase,
      legacyKomplexe,
    ].flatMap((legacyCell) =>
      legacyCell.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id)),
    );
    expect([...mapping.rows.map((row) => row.de_by_id)].sort()).toEqual([...legacyIds].sort());

    expect("retired_items" in cell).toBe(false);

    const approvedA = mapping.rows.filter((row) => row.category === "A");
    const keepC = mapping.rows.filter((row) => row.category === "C");
    expect(approvedA).toHaveLength(5);
    expect(keepC).toHaveLength(11);
    expect(new Set(approvedA.map((row) => row.academy_slug)).size).toBe(5);

    const replacesBySlug = new Map<string, string[]>();
    const allReplacedIds: string[] = [];
    for (const card of cards) {
      const replaces = "replaces" in card ? (card.replaces as string[] | undefined) : undefined;
      if (replaces && replaces.length > 0) {
        replacesBySlug.set(card.slug, replaces);
        allReplacedIds.push(...replaces);
      }
    }
    expect(allReplacedIds).toHaveLength(5);

    for (const row of mapping.rows) {
      expect(row.reason.length).toBeGreaterThan(30);
      if (row.category === "A") {
        expect(row.action).toBe("replace");
        expect(row.academy_slug).not.toBeNull();
        expect(replacesBySlug.get(row.academy_slug!)).toEqual([row.de_by_id]);
      } else {
        expect(row.category).toBe("C");
        expect(row.action).toBe("keep-active");
        expect(row.academy_slug).toBeNull();
        expect(allReplacedIds).not.toContain(row.de_by_id);
      }
    }
  });
});
