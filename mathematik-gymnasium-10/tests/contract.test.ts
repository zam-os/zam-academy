/// <reference types="vite/client" />

import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import legacy from "../replaces-de-by.json";
import { ALL_LESSONS, STAGES, findLessonById } from "../src/curriculum";
import {
  ZAM_CELL_ID,
  lessonLink,
  parseTrainingDeepLink,
} from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

const fixtureText = import.meta.glob<string>("./fixtures/de-by-*.json", {
  eager: true,
  import: "default",
  query: "?raw",
});
const idPattern = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("Lehrplan and public lesson contract", () => {
  it("binds every lesson to a verified curriculum row and a lab, quick check and practice", () => {
    expect(STAGES.map((stage) => stage.lessons.length)).toEqual([
      4, 4, 5, 3, 6,
    ]);
    expect(coverage.rows).toHaveLength(26);
    expect(coverage.areas.map((area) => area.hours)).toEqual([
      18, 15, 17, 12, 22,
    ]);
    expect(
      coverage.rows
        .filter((row) => row.status === "supported")
        .map((row) => row.id),
    ).toEqual(["M10-1-5", "M10-5-7"]);
    for (const row of coverage.rows) {
      expect(row.competence.length, row.id).toBeGreaterThan(45);
      expect(row.lessons.length, row.id).toBeGreaterThan(0);
      for (const id of row.lessons) {
        expect(findLessonById(id)?.stage.stageNumber, id).toBe(Number(row.lb));
      }
    }
    const covered = new Set(coverage.rows.flatMap((row) => row.lessons));
    for (const lesson of ALL_LESSONS) {
      expect(covered.has(lesson.id), lesson.id).toBe(true);
      expect(lesson.lab.goals, lesson.id).toHaveLength(3);
      expect(lesson.exercises, lesson.id).toHaveLength(2);
      expect(lesson.requiredCorrect).toBe(3);
      expect(new Set(lesson.quiz.options).size).toBe(3);
      expect(lesson.explanationHtml).toContain('class="example"');
      expect(lesson.explanationHtml).toContain('class="merke"');
      const learnerText = [
        lesson.title,
        lesson.subtitle,
        lesson.whyItMatters,
        lesson.explanationHtml,
        lesson.quiz.question,
        lesson.quiz.explanation,
        ...lesson.quiz.options,
        ...lesson.formulas.flatMap((formula) => [
          formula.name,
          formula.html,
          formula.quantities,
        ]),
        lesson.lab.title,
        lesson.lab.intro,
        ...lesson.lab.goals.map((goal) => goal.text),
        ...lesson.lab.params.flatMap((param) =>
          param.type === "state"
            ? []
            : [
                param.label,
                ...(param.type === "choice"
                  ? param.options.map((option) => option.label)
                  : []),
              ],
        ),
        ...lesson.lab.readouts.map((readout) => readout.label),
        ...(lesson.lab.actions ?? []).map((action) => action.label),
      ];
      for (const text of learnerText) {
        expect(text.replace(/<[^>]+>/g, " "), lesson.id).not.toMatch(
          /\d\.\d|(?<=[\s(=])-\d/,
        );
      }
      expect(lesson.formulas.length).toBeGreaterThan(0);
    }
  });

  it("keeps stable ULIDs and slugs and deep links every card to its own lesson", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(
      ALL_LESSONS.map((lesson) => lesson.id),
    );
    const ids = cell.atoms.flatMap((atom) => [
      atom.id,
      ...atom.practice_items.map((item) => item.id),
    ]);
    expect(ids).toHaveLength(88);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(idPattern);
    expect(
      cell.atoms.map((atom) => ({
        lesson: atom.slug,
        atom: atom.id,
        items: atom.practice_items.map(({ id, slug }) => ({ id, slug })),
      })),
    ).toEqual(contract);

    const positions = new Map(cell.atoms.map((atom, i) => [atom.id, i]));
    const allSlugs = new Set<string>();
    for (const [index, atom] of cell.atoms.entries()) {
      const match = findLessonById(atom.slug);
      expect(atom.source_link).toBe(lessonLink(atom.slug));
      const hash = new URL(atom.source_link).hash;
      expect(parseTrainingDeepLink(`${hash}&level=2`, "").lessonId).toBe(
        atom.slug,
      );
      expect(parseTrainingDeepLink(`${hash}&level=2`, "").level).toBe(2);
      expect(
        atom.curricula.find((binding) => binding.grade === 10)?.topic_code,
      ).toBe(`lb${match?.stage.stageNumber}`);
      for (const ref of atom.prerequisites) {
        expect(positions.get(ref.atom_id)).toBeLessThan(index);
      }
      for (const item of atom.practice_items) {
        expect(allSlugs.has(item.slug)).toBe(false);
        allSlugs.add(item.slug);
        expect(item.source_link).toBe(atom.source_link);
        expect(item.choice_distractors).toHaveLength(2);
        for (const distractor of item.choice_distractors) {
          expect(distractor.reason.trim().length, item.slug).toBeGreaterThan(0);
        }
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
        } else {
          expect(item.sample_solution).toBeTruthy();
        }
      }
    }
  });
});

describe("Approved legacy card mapping", () => {
  it("accounts for every source id and applies the five approved transfers", async () => {
    expect(legacy.status).toBe("approved");
    expect(legacy.approved).toBe("2026-12-05");
    expect(cell).not.toHaveProperty("retired_items");
    expect(cell).not.toHaveProperty("replaces");
    const oldIds = new Map<string, string>();
    for (const source of legacy.sources) {
      const raw = fixtureText[`./${source.file.replace(/^tests\//, "")}`];
      expect(raw, source.file).toBeTruthy();
      const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(raw),
      );
      expect(
        Array.from(new Uint8Array(digest), (byte) =>
          byte.toString(16).padStart(2, "0"),
        ).join(""),
      ).toBe(source.sha256);
      const sourceTile = JSON.parse(raw) as {
        tile_id: string;
        atoms: { practice_items: { id: string }[] }[];
      };
      expect(sourceTile.tile_id).toBe(source.tile_id);
      for (const atom of sourceTile.atoms) {
        for (const item of atom.practice_items) {
          expect(oldIds.has(item.id)).toBe(false);
          oldIds.set(item.id, source.tile_id);
        }
      }
    }

    const items = cell.atoms.flatMap<{ slug: string; replaces?: string[] }>(
      (atom) => atom.practice_items,
    );
    const candidates = legacy.rows.filter((row) => row.category === "A");
    expect(candidates).toHaveLength(5);
    expect(
      legacy.rows.filter((row) => row.action === "keep-active"),
    ).toHaveLength(14);
    expect(legacy.handled_elsewhere).toHaveLength(1);
    expect(new Set(candidates.map((row) => row.academy_slug)).size).toBe(5);
    for (const row of candidates) {
      expect(row.action).toBe("replace");
      expect(
        items.filter((item) => item.slug === row.academy_slug),
      ).toHaveLength(1);
    }
    expect(
      items
        .flatMap((item) =>
          (item.replaces ?? []).map((oldId) => [oldId, item.slug]),
        )
        .sort(),
    ).toEqual(candidates.map((row) => [row.de_by_id, row.academy_slug]).sort());
    const inventory = [...legacy.rows, ...legacy.handled_elsewhere];
    expect(inventory.map((row) => row.de_by_id).sort()).toEqual(
      [...oldIds.keys()].sort(),
    );
    for (const row of inventory) {
      expect(row.de_by_cell).toBe(oldIds.get(row.de_by_id));
      expect(row.reason.length).toBeGreaterThan(20);
    }
  });
});
