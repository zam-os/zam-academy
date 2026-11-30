import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import { LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { FIGURES, renderFigure } from "../src/figures";
import { LABS } from "../src/labs";
import { STORAGE_KEY } from "../src/storage/progress";
import { checkWorkshop, initialOrder } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";
import legacy7 from "./fixtures/de-by-gymnasium-7-biologie-sinnesorgane-auge-ohr-nervensystem-skelett-kvt.json";
import legacy8 from "./fixtures/de-by-gymnasium-8-biologie-verdauung-stoffwechsel-blutkreislauf-herz-kvt.json";

const lessonIds = [
  "b8-forschungsfrage",
  "b8-bestimmen",
  "b8-daten",
  "b8-modelle-quellen",
  "b8-abwaegen",
  "b8-reizreaktion",
  "b8-auge",
  "b8-wahrnehmung",
  "b8-gehoer",
  "b8-hormone",
  "b8-blutzucker",
  "b8-stress",
  "b8-pubertaet",
  "b8-zyklus",
  "b8-schwangerschaft",
  "b8-verhuetung",
  "b8-sti",
  "b8-selbstbestimmung",
  "b8-attrappen",
  "b8-praegung",
  "b8-konditionierung",
  "b8-genuss-abhaengigkeit",
  "b8-suchtkreislauf",
  "b8-lebenskompetenzen",
  "b8-sukzession",
  "b8-renaturierung",
  "b8-stoffstroeme",
];
const items = cell.atoms.flatMap((atom) => atom.practice_items);
const lessonById = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

describe("course contract", () => {
  it("pins every anchor and stage for card links and shared local progress", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(lessonIds);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(STORAGE_KEY).toBe("biologie_gy8_academy_progress_v1");
    for (const lesson of LESSONS) {
      expect(lesson.period).toMatch(new RegExp(`^B8 LB ${lesson.lb} · `));
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash)).toEqual({
        lessonId: lesson.id,
      });
    }
    expect(parseTrainingDeepLink("#lesson=b8-auge&level=2")).toEqual({
      lessonId: "b8-auge",
      level: 2,
    });
  });

  it("matches all 33 exact coverage rows to real lessons and names the remaining classroom work", () => {
    expect(coverage.areas.map((area) => area.hours)).toEqual([null, 20, 10, 10, 6, 10]);
    expect(
      coverage.areas.map((area) => coverage.rows.filter((row) => row.lb === area.lb).length),
    ).toEqual([10, 7, 7, 3, 3, 3]);
    expect(coverage.optional_lessons).toEqual([]);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(new Set(lessonIds));
    for (const row of coverage.rows) {
      expect(row.evidence.length).toBeGreaterThan(45);
      expect(row.lessons.some((id) => lessonById.get(id)?.lb === row.lb)).toBe(true);
      if (row.status === "supported") expect(row.in_class?.length).toBeGreaterThan(30);
      else expect(row.status).toBe("implemented");
    }
  });

  it("gives every lesson a linked source, explanation, example, two task levels and a labelled figure", () => {
    const figureIds = new Set(LESSONS.flatMap((lesson) => lesson.figures));
    expect(figureIds).toEqual(new Set(Object.keys(FIGURES)));
    expect(figureIds.size).toBe(27);
    expect(new Set(LESSONS.flatMap((lesson) => lesson.lab ?? []))).toEqual(
      new Set(Object.keys(LABS)),
    );
    expect(Object.keys(LABS)).toHaveLength(19);
    expect(new Set(LESSONS.flatMap((lesson) => lesson.sourceIds))).toEqual(
      new Set(SOURCES.map((source) => source.id)),
    );
    for (const lesson of LESSONS) {
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(lesson.example.length).toBeGreaterThan(35);
      expect(lesson.takeaway.length).toBeGreaterThan(20);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(25);
      expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
      for (const task of Object.values(lesson.tasks)) {
        expect(task.hints).toHaveLength(2);
        expect(new Set(task.criteria).size).toBe(3);
        expect(task.model.length).toBeGreaterThan(40);
      }
      for (const id of lesson.figures) {
        const markup = renderFigure(id);
        expect(markup).toMatch(/<figure .*<figcaption><strong>/s);
        expect(markup).toMatch(/aria-label=|<ol class="diagram-flow">/);
        expect(markup).not.toMatch(/NaN|undefined|<img[^>]+https?:/i);
      }
      expect(
        JSON.stringify({
          intro: lesson.intro,
          paragraphs: lesson.paragraphs,
          example: lesson.example,
          takeaway: lesson.takeaway,
          quiz: lesson.quiz,
          workshop: lesson.workshop,
          tasks: lesson.tasks,
        }),
      ).not.toMatch(/\d\.\d|\d\s+-\s*\d/u);
    }
  });

  it.each(LESSONS)("starts unsolved and accepts a complete correct workshop for $id", (lesson) => {
    const { workshop } = lesson;
    const initial =
      workshop.kind === "timeline"
        ? initialOrder(workshop, lesson.id)
        : workshop.entries.map(() => -1);
    const answer =
      workshop.kind === "timeline"
        ? workshop.entries.map((_, index) => index)
        : workshop.entries.map((entry) => entry.target);
    expect(workshop.entries.length).toBeGreaterThanOrEqual(4);
    expect(workshop.entries.every((entry) => entry.feedback.length > 15)).toBe(true);
    expect(checkWorkshop(workshop, initial).every(Boolean)).toBe(false);
    expect(checkWorkshop(workshop, answer)).toEqual(workshop.entries.map(() => true));
  });
});

describe("ZAM cell", () => {
  it("pins the cell, 27 atoms and 81 linked items with unique ULIDs and local prerequisites", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(lessonIds);
    expect(items).toHaveLength(81);
    const ids = [...cell.atoms, ...items].map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
    expect(new Set(items.map((item) => item.slug)).size).toBe(81);
    const earlier = new Set<string>();
    for (const atom of cell.atoms) {
      const lesson = lessonById.get(atom.slug)!;
      expect(atom.prerequisites.every((edge) => earlier.has(edge.atom_id))).toBe(true);
      earlier.add(atom.id);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.curricula).toContainEqual({
        provider: "lehrplanplus-bayern",
        school_type: "gymnasium",
        grade: 8,
        subject: "biologie",
        topic_code: `lb${lesson.lb}`,
        topic_title: coverage.areas[lesson.lb - 1].title,
        exam_relevant: false,
      });
      expect(atom.practice_items.map((item) => item.tier)).toEqual([
        "tier1_fast",
        "tier1_fast",
        "tier2_synthesis",
      ]);
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(lessonLink(lesson.id));
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0]).toBe(item.concept);
          expect(item.fast_check?.options[1]).not.toBe(item.concept);
        } else expect(item.sample_solution?.length).toBeGreaterThan(50);
      }
    }
  });

  it("transfers only the two approved Grade 7 histories and accounts for all legacy items", () => {
    const old = new Map(
      [legacy7, legacy8].flatMap((tile) =>
        tile.atoms.flatMap((atom) =>
          atom.practice_items.map((item) => [item.id, tile.tile_id] as const),
        ),
      ),
    );
    const approved = new Map([
      ["01K4B7S0000000000000000J01", "b8-wahrnehmung-zapfen"],
      ["01K4B7S0000000000000000J03", "b8-gehoer-knoechelchen"],
    ]);
    expect(mapping.approved).toBe("2026-11-29");
    expect(mapping.status).toBe("approved");
    expect(mapping.source).toContain("Codex chat for Academy PR #242");
    expect(new Set(mapping.rows.map((row) => row.de_by_id))).toEqual(new Set(old.keys()));
    expect(mapping.rows).toHaveLength(old.size);
    expect(mapping.rows.filter((row) => row.category === "A")).toHaveLength(2);
    expect(mapping.rows.filter((row) => row.category === "C")).toHaveLength(6);
    for (const row of mapping.rows) {
      expect(row.de_by_cell).toBe(old.get(row.de_by_id));
      if (approved.has(row.de_by_id)) {
        expect(row.category).toBe("A");
        expect(row.action).toBe("replace");
        expect(row.academy_slug).toBe(approved.get(row.de_by_id));
      } else {
        expect(row.category).toBe("C");
        expect(row.action).toBe("keep-active");
        expect(row.academy_slug).toBeNull();
      }
    }
    expect(cell).not.toHaveProperty("retired_items");
    expect(
      items.flatMap((item) => (item.replaces ?? []).map((oldId) => [oldId, item.slug])),
    ).toEqual([...approved]);
  });
});
