import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import { LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { FIGURES, renderFigure } from "../src/figures";
import { LABS } from "../src/labs";
import { STORAGE_KEY } from "../src/storage/progress";
import { checkWorkshop, initialOrder } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const lessonIds = [
  "bf11-basiskonzepte-modelle",
  "bf11-erkenntnisweg-grenzen",
  "bf11-experiment-validitaet",
  "bf11-quellen-fpa-bewerten",
  "bf11-kennzeichen-leben",
  "bf11-taxonomie-stammbaum",
  "bf11-evolution-artbildung",
  "bf11-procyte-eucyte",
  "bf11-mikroskopie-organellen",
  "bf11-biomembran-kompartiment",
  "bf11-membrantransport-osmose",
  "bf11-bakterien-vermehrung",
  "bf11-autotroph-heterotroph",
  "bf11-mikroben-wachstum-biotech",
  "bf11-pilze-fortpflanzung-nutzen",
  "bf11-kohlenhydrate",
  "bf11-lipide-phospholipide",
  "bf11-proteine-strukturebenen",
  "bf11-naehrwert-ernaehrung",
  "bf11-dna-chromatin-chromosomen",
  "bf11-zellzyklus-mitose-karyogramm",
  "bf11-replikation-meselson-stahl",
  "bf11-viren-bakteriophage",
  "bf11-infektionen-wirtschaft",
  "bf11-spezifische-immunabwehr",
  "bf11-immunisierung-impfschutz",
  "bf11-hiv-retrovirus",
  "bf11-fehlreaktionen-blutgruppen",
  "bf11-prak-mikroskopieren",
  "bf11-prak-mikrobiologie",
  "bf11-prak-fotosynthese-elodea",
  "bf11-prak-blattfarbstoffe",
  "bf11-prak-umweltfaktoren",
  "bf11-prak-pflanzensystematik",
];

const items = cell.atoms.flatMap((atom) => atom.practice_items);
const lessonById = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

describe("course contract", () => {
  it("pins anchors, eight stages and local storage", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(lessonIds);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(STORAGE_KEY).toBe("biologie_fos11_academy_progress_v1");
    for (const lesson of LESSONS) {
      expect(lesson.period).toMatch(new RegExp(`^B11 LB ${lesson.lb} · `));
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash)).toEqual({
        lessonId: lesson.id,
      });
    }
    expect(parseTrainingDeepLink("#lesson=bf11-membrantransport-osmose&level=2")).toEqual({
      lessonId: "bf11-membrantransport-osmose",
      level: 2,
    });
  });

  it("matches all 47 verbatim rows to real lessons and names supported classroom work", () => {
    expect(coverage.school_type).toBe("fos");
    expect(coverage.grade).toBe(11);
    expect(coverage.subject).toBe("biologie");
    expect(coverage.track).toBe("ABU");
    expect(coverage.areas.map((area) => area.hours)).toEqual([null, 6, 12, 10, 6, 10, 12, 28]);
    expect(
      coverage.areas.map((area) => coverage.rows.filter((row) => row.lb === area.lb).length),
    ).toEqual([11, 3, 3, 4, 3, 3, 6, 14]);
    expect(coverage.optional_lessons).toEqual([]);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(new Set(lessonIds));
    expect(coverage.rows).toHaveLength(47);
    expect(coverage.rows.filter((row) => row.status === "implemented")).toHaveLength(31);
    expect(coverage.rows.filter((row) => row.status === "supported")).toHaveLength(16);
    for (const row of coverage.rows) {
      expect(row.evidence.length).toBeGreaterThan(45);
      expect(row.lessons.some((id) => lessonById.get(id)?.lb === row.lb)).toBe(true);
      if (row.status === "supported") expect(row.in_class?.length).toBeGreaterThan(30);
      else expect(row.status).toBe("implemented");
    }
  });

  it("gives every lesson complete content, an explorer figure and a genuine workshop", () => {
    const figureIds = new Set(LESSONS.flatMap((lesson) => lesson.figures));
    expect(figureIds).toEqual(new Set(Object.keys(FIGURES)));
    expect(figureIds.size).toBe(34);
    expect(new Set(LESSONS.flatMap((lesson) => lesson.lab ?? []))).toEqual(
      new Set(Object.keys(LABS)),
    );
    expect(Object.keys(LABS)).toHaveLength(16);
    expect(new Set(LESSONS.flatMap((lesson) => lesson.sourceIds))).toEqual(
      new Set(SOURCES.map((source) => source.id)),
    );
    for (const lesson of LESSONS) {
      expect(lesson.paragraphs).toHaveLength(3);
      expect(lesson.example.length).toBeGreaterThan(35);
      expect(lesson.takeaway.length).toBeGreaterThan(35);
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
        expect(markup).toContain('class="bio-scene"');
        expect(markup).toContain(`data-scene="${id}"`);
        expect(markup).toMatch(/class="scene-hotspot\b/);
        expect((markup.match(/class="exp-btn\b/g) ?? []).length).toBe(4);
        expect((markup.match(/class="exp-part\b/g) ?? []).length).toBe(4);
        expect((markup.match(/class="scene-hotspot(?: |")/g) ?? []).length).toBe(4);
        expect(renderFigure(id, 2)).toContain('data-part="2" role="tab" aria-selected="true"');
        expect(markup).not.toMatch(/\b(NaN|undefined|Infinity)\b/);
        expect(markup).not.toMatch(/<img[^>]+https?:/i);
        expect(markup).not.toMatch(
          /class="(?:[^"]*\s)?(?:scene-microbe|scene-pulse|scene-flow|scene-bubble|scene-particle)(?:\s[^"]*)?"[^>]*transform=/,
        );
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
      ).not.toMatch(/\d\.\d{1,2}(?!\d)|\d\s+-\s*\d/u);
    }
  });

  it.each(LESSONS)("starts unsolved and accepts the correct workshop for $id", (lesson) => {
    const workshop = lesson.workshop;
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

describe("ZAM cell contract", () => {
  it("pins 34 atoms and 102 linked items with unique ULIDs and local prerequisites", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(lessonIds);
    expect(items).toHaveLength(102);
    expect(new Set(items.map((item) => item.slug)).size).toBe(102);
    const ids = [...cell.atoms, ...items].map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
    const earlier = new Set<string>();
    for (const atom of cell.atoms) {
      const lesson = lessonById.get(atom.slug)!;
      expect(atom.prerequisites.every((edge) => earlier.has(edge.atom_id))).toBe(true);
      earlier.add(atom.id);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.curricula).toContainEqual({
        provider: "lehrplanplus-bayern",
        school_type: "fos",
        grade: 11,
        subject: "biologie",
        track: "ABU",
        topic_code: `lb${lesson.lb}`,
        topic_title: coverage.areas[lesson.lb - 1].title,
        exam_relevant: false,
      });
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(lessonLink(lesson.id));
        expect(
          JSON.stringify({
            question: item.question,
            concept: item.concept,
            options: item.fast_check?.options,
            sample_solution: item.sample_solution,
          }),
        ).not.toMatch(/\d\.\d{1,2}(?!\d)|\d\s+-\s*\d/u);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0]).toBe(item.concept);
          expect(item).not.toHaveProperty("choice_distractors");
        } else {
          expect(item.sample_solution?.length ?? 0).toBeGreaterThan(50);
        }
      }
    }
    expect(cell).not.toHaveProperty("retired_items");
    expect(items.some((item) => "replaces" in item)).toBe(false);
  });
});
