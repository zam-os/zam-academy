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
import legacy from "./fixtures/de-by-gymnasium-10-biologie-evolutionstheorie-belege-humanevolution-kvt.json";

const lessonIds = [
  "b10-erkenntnisweg",
  "b10-untersuchung-daten",
  "b10-modell-grenzen",
  "b10-quellen-sprache",
  "b10-gesundheit-entscheiden",
  "b10-oekosystem-mensch",
  "b10-bakterien-viren",
  "b10-immunsystem-allergien",
  "b10-immunisierung",
  "b10-antibiotika",
  "b10-offenes-system",
  "b10-makronaehrstoffe",
  "b10-ernaehrung",
  "b10-enzyme",
  "b10-verdauung",
  "b10-resorption",
  "b10-gasaustausch",
  "b10-herz-kreislauf",
  "b10-gesundheitsvorsorge",
  "b10-atp-zellatmung",
  "b10-aerob-anaerob",
  "b10-geschichte-des-lebens",
  "b10-mensch-im-natursystem",
  "b10-humanevolution-kulturevolution",
];

const items = cell.atoms.flatMap((atom) => atom.practice_items);
const lessonById = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

describe("course contract", () => {
  it("pins anchors, four stages and local storage", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(lessonIds);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4]);
    expect(STORAGE_KEY).toBe("biologie_gy10_academy_progress_v1");
    for (const lesson of LESSONS) {
      expect(lesson.period).toMatch(new RegExp(`^B10 LB ${lesson.lb} · `));
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash)).toEqual({
        lessonId: lesson.id,
      });
    }
    expect(parseTrainingDeepLink("#lesson=b10-enzyme&level=2")).toEqual({
      lessonId: "b10-enzyme",
      level: 2,
    });
  });

  it("matches all 28 verbatim rows to real lessons and names supported classroom work", () => {
    expect(coverage.areas.map((area) => area.hours)).toEqual([null, 16, 33, 7]);
    expect(
      coverage.areas.map((area) => coverage.rows.filter((row) => row.lb === area.lb).length),
    ).toEqual([8, 5, 12, 3]);
    expect(coverage.optional_lessons).toEqual([]);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(new Set(lessonIds));
    expect(coverage.rows).toHaveLength(28);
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
    expect(figureIds.size).toBe(24);
    expect(new Set(LESSONS.flatMap((lesson) => lesson.lab ?? []))).toEqual(
      new Set(Object.keys(LABS)),
    );
    expect(Object.keys(LABS)).toHaveLength(10);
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
        expect(markup).not.toMatch(/class="(?:[^"]*\s)?(?:scene-microbe|scene-pulse|scene-runner|scene-hominin)(?:\s[^"]*)?"[^>]*transform=/);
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

  it("keeps the six reviewed biology scenes semantically aligned with their lessons", () => {
    const timeline = renderFigure("b10-geschichte-des-lebens");
    expect(timeline).toContain("Zoom: 300.000 Jahre vergrößert");
    expect(timeline).toContain("300.000 Jahre");

    const system = renderFigure("b10-mensch-im-natursystem");
    expect(system).toContain("gemeinsamer Vorfahr");
    expect(system).toContain("Mensch");
    expect(system).toContain("Schimpanse");
    expect(system).toContain("keine Rangordnung");

    const evolution = renderFigure("b10-humanevolution-kulturevolution");
    expect(evolution).toContain("Fossilbefund");
    expect(evolution).toContain("verzweigte Hypothese");
    expect(evolution).toContain("kulturelle Weitergabe");
    expect(evolution).not.toContain("Australopithecus</text>");

    const enzyme = renderFigure("b10-enzyme");
    expect(enzyme).toContain("Aktivierungsenergie");
    expect(enzyme).toContain("Sättigung");
    expect(enzyme).toContain("Temperaturoptimum");

    const nutrition = renderFigure("b10-ernaehrung");
    expect(nutrition).toContain("Makronährstoffe");
    expect(nutrition).toContain("Mikronährstoffe");
    expect(nutrition).toContain("Praxis &amp; Wasser");

    const circulation = renderFigure("b10-herz-kreislauf");
    expect(circulation).toContain("zur Lunge");
    expect(circulation).toContain("in den Körper");
    expect(circulation).toContain("Klappen &amp; Druck");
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

describe("ZAM cell and approved legacy mapping", () => {
  it("pins 24 atoms and 73 linked items with unique ULIDs and local prerequisites", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(lessonIds);
    expect(items).toHaveLength(73);
    expect(new Set(items.map((item) => item.slug)).size).toBe(73);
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
        school_type: "gymnasium",
        grade: 10,
        subject: "biologie",
        topic_code: `lb${lesson.lb}`,
        topic_title: coverage.areas[lesson.lb - 1].title,
        exam_relevant: false,
      });
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(lessonLink(lesson.id));
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0]).toBe(item.concept);
          expect(item).not.toHaveProperty("choice_distractors");
        } else {
          const solutionLength = Array.isArray(item.sample_solution)
            ? JSON.stringify(item.sample_solution).length
            : item.sample_solution?.length ?? 0;
          expect(solutionLength).toBeGreaterThan(50);
        }
      }
    }
    expect(cell).not.toHaveProperty("retired_items");
    expect(items.flatMap((item) => item.replaces ?? [])).toEqual([
      "01K8GAE0000000000000000J04",
    ]);
  });

  it("approves one whole composite transfer and leaves the other three legacy items active", () => {
    const oldIds = legacy.atoms.flatMap((atom) =>
      atom.practice_items.map((item) => item.id),
    );
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-05");
    expect(mapping.source).toContain("Freigabe für das Mapping erteilt");
    expect(mapping.rows.map((row) => row.de_by_id).sort()).toEqual([...oldIds].sort());
    expect(mapping.rows.filter((row) => row.category === "B")).toHaveLength(1);
    expect(mapping.rows.filter((row) => row.category === "C")).toHaveLength(3);
    const approved = mapping.rows.find((row) => row.category === "B")!;
    expect(approved.action).toBe("replace");
    expect(approved.academy_slug).toBe("b10-humanevolution-altfrage");
    expect(
      items.filter(
        (item) =>
          item.slug === approved.academy_slug &&
          item.replaces?.includes(approved.de_by_id),
      ),
    ).toHaveLength(1);
    expect(approved.de_by_id).toBe("01K8GAE0000000000000000J04");
    expect(approved.reason).toContain("whole composite");
  });
});
