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
import legacy9 from "./fixtures/de-by-gymnasium-9-biologie-molekulargenetik-mendel-proteinbiosynthese-kvt.json";
import legacy10 from "./fixtures/de-by-gymnasium-10-biologie-evolutionstheorie-belege-humanevolution-kvt.json";

const lessonIds = [
  "b9-frage-experiment",
  "b9-mikroskop-beobachten",
  "b9-vergleichen-bestimmen",
  "b9-daten-modelle",
  "b9-quellen-bewerten",
  "b9-prokaryoten-pilze",
  "b9-gaerung-atmung",
  "b9-lebensmittelhygiene",
  "b9-konservierung",
  "b9-proteine",
  "b9-dna-modell",
  "b9-proteinbiosynthese",
  "b9-chromosomen",
  "b9-replikation",
  "b9-zellzyklus-mitose",
  "b9-meiose",
  "b9-genommutationen",
  "b9-reproduktionsdiagnostik",
  "b9-gentechnik",
  "b9-evolutionsbelege",
  "b9-evolutionsfaktoren",
  "b9-selektionsvorteil",
  "b9-isolation-artbildung",
  "b9-skelett-bewegung",
  "b9-fortbewegung-lebensraeume",
  "b9-stofftransport-atmung",
  "b9-mundwerkzeuge",
  "b9-fortpflanzung-metamorphose",
  "b9-nerven-sinne-kommunikation",
  "b9-boden-biotop",
  "b9-humus-kohlenstoff",
  "b9-bodenschutz",
];

const items = cell.atoms.flatMap((atom) => atom.practice_items);
const lessonById = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

describe("course contract", () => {
  it("pins every anchor and stage for card links and shared local progress", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(lessonIds);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(STORAGE_KEY).toBe("biologie_gy9_academy_progress_v1");
    for (const lesson of LESSONS) {
      expect(lesson.period).toMatch(new RegExp(`^B9 LB ${lesson.lb} · `));
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash)).toEqual({
        lessonId: lesson.id,
      });
    }
    expect(parseTrainingDeepLink("#lesson=b9-dna-modell&level=2")).toEqual({
      lessonId: "b9-dna-modell",
      level: 2,
    });
  });

  it("matches all 42 exact coverage rows to real lessons and names the remaining classroom work", () => {
    expect(coverage.areas.map((area) => area.hours)).toEqual([null, 8, 18, 8, 16, 6]);
    expect(
      coverage.areas.map((area) => coverage.rows.filter((row) => row.lb === area.lb).length),
    ).toEqual([11, 3, 11, 4, 9, 4]);
    expect(coverage.optional_lessons).toEqual([]);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(new Set(lessonIds));
    for (const row of coverage.rows) {
      expect(row.evidence.length).toBeGreaterThan(45);
      expect(row.lessons.some((id) => lessonById.get(id)?.lb === row.lb)).toBe(true);
      if (row.status === "supported") expect(row.in_class?.length).toBeGreaterThan(30);
      else expect(row.status).toBe("implemented");
    }
  });

  it("gives every lesson a linked source, explanation, example, two task levels and an interactive 4-part SVG figure", () => {
    const figureIds = new Set(LESSONS.flatMap((lesson) => lesson.figures));
    expect(figureIds).toEqual(new Set(Object.keys(FIGURES)));
    expect(figureIds.size).toBe(32);
    expect(new Set(LESSONS.flatMap((lesson) => lesson.lab ?? []))).toEqual(
      new Set(Object.keys(LABS)),
    );
    expect(Object.keys(LABS)).toHaveLength(22);
    expect(new Set(LESSONS.flatMap((lesson) => lesson.sourceIds))).toEqual(
      new Set(SOURCES.map((source) => source.id)),
    );
    expect(SOURCES).toHaveLength(15);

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
        expect(markup).toContain("aria-label=");
        expect(markup).toContain('class="exp-panel"');
        expect(markup).toContain('class="exp-detail"');
        expect((markup.match(/class="exp-btn\b/g) ?? []).length).toBe(4);
        expect((markup.match(/class="exp-part\b/g) ?? []).length).toBe(4);
        expect(renderFigure(id, 2)).toContain('data-part="2" role="tab" aria-selected="true"');
        expect(markup).not.toMatch(/\b(NaN|undefined|Infinity)\b/);
        expect(markup).not.toMatch(/<img[^>]+https?:/i);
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
  it("pins the cell, 32 atoms and 96 linked items with unique ULIDs and local prerequisites", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(lessonIds);
    expect(items).toHaveLength(96);
    const ids = [...cell.atoms, ...items].map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
    expect(new Set(items.map((item) => item.slug)).size).toBe(96);

    const earlier = new Set<string>();
    for (const atom of cell.atoms) {
      const lesson = lessonById.get(atom.slug)!;
      expect(atom.prerequisites.every((edge) => earlier.has(edge.atom_id))).toBe(true);
      earlier.add(atom.id);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.curricula).toContainEqual({
        provider: "lehrplanplus-bayern",
        school_type: "gymnasium",
        grade: 9,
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
          expect(item.choice_distractors).toHaveLength(2);
        } else {
          expect(item.sample_solution?.length).toBeGreaterThan(50);
        }
      }
    }
  });

  it("transfers only the two approved Grade 9 and Grade 10 histories and accounts for all legacy items", () => {
    const old = new Map(
      [legacy9, legacy10].flatMap((tile) =>
        tile.atoms.flatMap((atom) =>
          atom.practice_items.map((item) => [item.id, tile.tile_id] as const),
        ),
      ),
    );
    const approved = new Map([
      ["01K8G9N0000000000000000J01", "b9-dna-basenpaarung"],
      ["01K8GAE0000000000000000J01", "b9-selektion-prinzip"],
    ]);
    const itemSlugs = new Set(items.map((item) => item.slug));

    expect(mapping.approved).toBe("2026-12-01");
    expect(mapping.status).toBe("approved");
    expect(mapping.source).toContain("Antigravity chat for Academy PR #249");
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
        expect(itemSlugs.has(row.academy_slug!)).toBe(true);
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
