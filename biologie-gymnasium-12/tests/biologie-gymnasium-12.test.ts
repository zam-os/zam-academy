import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import { findLesson, LESSONS, lessonsFor, SOURCES, STAGES } from "../src/curriculum";
import { FIGURES, renderFigure } from "../src/figures";
import topics from "../src/figures/topics.json";
import { GLYPHS } from "../src/figures/glyphs";
import { LABS } from "../src/labs";
import { STORAGE_KEY } from "../src/storage/progress";
import { checkWorkshop, initialOrder } from "../src/workshop";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_CARD_COUNT,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";
import gentechnik from "./fixtures/de-by-gymnasium-12-biologie-gentechnik-crispr-cas-pcr-stammzellen-bioethik-kvt.json";
import molekular from "./fixtures/de-by-gymnasium-12-biologie-molekulargenetik-dna-proteinbiosynthese-epigenetik-kvt.json";
import evolution from "./fixtures/de-by-gymnasium-13-biologie-evolutionsbiologie-synthetische-theorie-artbildung-hominisation-kvt.json";
import verhalten from "./fixtures/de-by-gymnasium-13-biologie-verhaltensbiologie-oekologie-altruismus-biodiversitaet-kvt.json";

/** Published anchors: every card links to one of them. */
const lessonIds = [
  "b12-basiskonzepte",
  "b12-erkenntnisweg",
  "b12-wissenschaft-reflektieren",
  "b12-quellen-kommunizieren",
  "b12-bewerten",
  "b12-dna-rna",
  "b12-genetischer-code",
  "b12-proteinbiosynthese",
  "b12-genwirkkette",
  "b12-alternatives-spleissen",
  "b12-viren-hiv",
  "b12-antisense-knockout",
  "b12-antibiotika-ribosomen",
  "b12-genregulation",
  "b12-epigenetik",
  "b12-stammzellen",
  "b12-rnai-histone",
  "b12-replikation-pcr",
  "b12-zellzyklus-mitose",
  "b12-dna-reparatur",
  "b12-apoptose-krebs",
  "b12-meiose",
  "b12-neukombination-vielfalt",
  "b12-genommutationen",
  "b12-genmutationen",
  "b12-crispr",
  "b12-gentechnik-bewerten",
  "b12-gonosomen-polyploidie",
  "b12-monohybrid",
  "b12-dihybrid",
  "b12-mendel-erkenntnis",
  "b12-kreuzung-statistik",
  "b12-genkopplung",
  "b12-epigenetische-vererbung",
  "b12-stammbaumanalyse",
  "b12-familienberatung",
  "b12-dna-analytik",
  "b12-pid-personalisierte-medizin",
  "b12-molekulare-homologien",
  "b12-kladogramm",
  "b12-systematik-artbegriff",
  "b12-arten-bestimmen",
  "b12-evolution-mensch",
  "b12-darwin-lamarck",
  "b12-evolutionsfaktoren",
  "b12-selektionsformen",
  "b12-artbildung",
  "b12-koevolution",
  "b12-kulturelle-evolution",
  "b12-mensch-eingriff-evolution",
  "b12-fitness-adaptiv",
  "b12-kosten-nutzen",
  "b12-kooperation-altruismus",
  "b12-aggression",
  "b12-partnerwahl",
  "b12-elternaufwand",
  "b12-kommunikation-signale",
  "b12-primaten-sozialverhalten",
];

const eAOnly = [
  "b12-alternatives-spleissen",
  "b12-viren-hiv",
  "b12-antisense-knockout",
  "b12-antibiotika-ribosomen",
  "b12-rnai-histone",
  "b12-dna-reparatur",
  "b12-apoptose-krebs",
  "b12-gonosomen-polyploidie",
  "b12-kreuzung-statistik",
  "b12-genkopplung",
  "b12-epigenetische-vererbung",
  "b12-pid-personalisierte-medizin",
  "b12-evolution-mensch",
  "b12-kulturelle-evolution",
  "b12-mensch-eingriff-evolution",
  "b12-kommunikation-signale",
  "b12-primaten-sozialverhalten",
];

interface Item {
  id: string;
  slug: string;
  tier: string;
  source_link: string;
  concept?: string;
  concept_segments?: unknown[];
  fast_check?: { options: unknown[]; correct_index: number };
  sample_solution?: unknown;
  replaces?: string[];
}
const cardsOf = (atom: (typeof cell.atoms)[number]) => atom.practice_items as unknown as Item[];
const items = cell.atoms.flatMap(cardsOf);
const lessonById = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

describe("course contract", () => {
  it("pins anchors, stages, tracks and local storage", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(lessonIds);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4]);
    expect(STORAGE_KEY).toBe("biologie_gy12_academy_progress_v1");
    expect(LESSONS.filter((lesson) => lesson.tracks.length === 1).map((lesson) => lesson.id)).toEqual(eAOnly);
    expect(lessonsFor("gA")).toHaveLength(41);
    expect(lessonsFor("eA")).toHaveLength(58);
    for (const lesson of LESSONS) {
      expect(lesson.tracks).toContain("eA");
      expect(lesson.period).toMatch(new RegExp(`^B12 LB ${lesson.section.replace(".", "\\.")} · `));
      expect(lesson.section.startsWith(String(lesson.lb))).toBe(true);
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash)).toEqual({
        lessonId: lesson.id,
      });
    }
    expect(parseTrainingDeepLink("#lesson=b12-crispr&level=2")).toEqual({
      lessonId: "b12-crispr",
      level: 2,
    });
    expect(findLesson("b10-enzyme")).toBeUndefined();
  });

  it("matches every verbatim competence of gA and eA to lessons of that track", () => {
    expect(coverage.curriculum_sha256.gA).toMatch(/^[0-9a-f]{64}$/);
    expect(coverage.learning_areas.gA.map((area) => area.hours)).toEqual([null, 51, 18, 15]);
    expect(coverage.learning_areas.eA.map((area) => area.hours)).toEqual([null, 86, 30, 24]);
    const count = (track: string) =>
      [1, 2, 3, 4].map((lb) => coverage.rows.filter((row) => row.track === track && row.lb === lb).length);
    expect(count("gA")).toEqual([32, 18, 6, 2]);
    expect(count("eA")).toEqual([32, 25, 8, 3]);
    expect(coverage.optional_lessons).toEqual([]);
    for (const track of ["gA", "eA"] as const) {
      const rows = coverage.rows.filter((row) => row.track === track);
      expect(new Set(rows.flatMap((row) => row.lessons))).toEqual(
        new Set(lessonsFor(track).map((lesson) => lesson.id)),
      );
    }
    for (const row of coverage.rows) {
      expect(row.evidence.length).toBeGreaterThan(45);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        const lesson = lessonById.get(id);
        expect(lesson, id).toBeDefined();
        expect(lesson!.tracks).toContain(row.track);
      }
      expect(row.lessons.some((id) => lessonById.get(id)?.lb === row.lb)).toBe(true);
      if (row.status === "supported") expect((row as { in_class?: string }).in_class?.length).toBeGreaterThan(30);
      else expect(row.status).toBe("implemented");
    }
  });

  it("gives every lesson complete content, a four-part figure and a genuine workshop", () => {
    expect(new Set(LESSONS.flatMap((lesson) => lesson.figures))).toEqual(new Set(Object.keys(FIGURES)));
    expect(Object.keys(FIGURES)).toHaveLength(58);
    expect(new Set(LESSONS.flatMap((lesson) => lesson.lab ?? []))).toEqual(new Set(Object.keys(LABS)));
    expect(Object.keys(LABS)).toHaveLength(19);
    expect(new Set(LESSONS.flatMap((lesson) => lesson.sourceIds))).toEqual(
      new Set(SOURCES.map((source) => source.id)),
    );
    for (const topic of topics) {
      expect(topic.parts).toHaveLength(4);
      for (const part of topic.parts) {
        expect(Object.keys(GLYPHS)).toContain(part.glyph);
        expect(part.detail.length).toBeGreaterThan(20);
      }
    }
    for (const lesson of LESSONS) {
      expect(lesson.paragraphs).toHaveLength(3);
      expect(lesson.example.length).toBeGreaterThan(35);
      expect(lesson.takeaway.length).toBeGreaterThan(35);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(25);
      expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
      expect(lesson.sourceIds).toContain(lesson.tracks.includes("gA") ? "lehrplan-ga" : "lehrplan-ea");
      for (const task of Object.values(lesson.tasks)) {
        expect(task.hints).toHaveLength(2);
        expect(new Set(task.criteria).size).toBe(3);
        expect(task.model.length).toBeGreaterThan(40);
      }
      for (const id of lesson.figures) {
        const markup = renderFigure(id);
        expect(markup).toMatch(/<figure .*<figcaption><strong>/s);
        expect(markup).toContain(`data-scene="${id}"`);
        expect((markup.match(/class="exp-btn\b/g) ?? []).length).toBe(4);
        expect((markup.match(/class="exp-part\b/g) ?? []).length).toBe(4);
        expect((markup.match(/class="scene-tile\b/g) ?? []).length).toBe(4);
        expect(renderFigure(id, 2)).toContain('data-part="2" role="tab" aria-selected="true"');
        expect(markup).not.toMatch(/\b(NaN|undefined|Infinity)\b/);
        expect(markup).not.toMatch(/<img[^>]+https?:/i);
      }
      const text = JSON.stringify({
        intro: lesson.intro,
        paragraphs: lesson.paragraphs,
        example: lesson.example,
        takeaway: lesson.takeaway,
        quiz: lesson.quiz,
        workshop: lesson.workshop,
        tasks: lesson.tasks,
      });
      // Decimal comma, real minus sign, no section numbers inside lesson text.
      expect(text).not.toMatch(/\d\.\d|\d\s+-\s*\d/u);
      expect(text).not.toMatch(/(^|[\s(])-\d/u);
    }
  });

  it.each(LESSONS)("starts unsolved and accepts the correct workshop for $id", (lesson) => {
    const workshop = lesson.workshop;
    const initial =
      workshop.kind === "timeline" ? initialOrder(workshop, lesson.id) : workshop.entries.map(() => -1);
    const answer =
      workshop.kind === "timeline"
        ? workshop.entries.map((_, index) => index)
        : workshop.entries.map((entry) => entry.target);
    expect(workshop.entries.length).toBeGreaterThanOrEqual(4);
    expect(workshop.entries.every((entry) => entry.feedback.length > 15)).toBe(true);
    expect(workshop.entries.every((entry) => entry.target < workshop.categories.length)).toBe(true);
    expect(checkWorkshop(workshop, initial).every(Boolean)).toBe(false);
    expect(checkWorkshop(workshop, answer)).toEqual(workshop.entries.map(() => true));
  });
});

describe("ZAM cell", () => {
  it("pins 58 atoms and 174 linked cards with unique ULIDs and gA-safe prerequisites", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(lessonIds);
    expect(items).toHaveLength(174);
    expect(ZAM_CARD_COUNT).toBe(items.length);
    expect(new Set(items.map((item) => item.slug)).size).toBe(174);
    const ids = [...cell.atoms.map((atom) => atom.id), ...items.map((item) => item.id)];
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
    const earlier = new Map<string, boolean>();
    for (const atom of cell.atoms) {
      const lesson = lessonById.get(atom.slug)!;
      const eA = !lesson.tracks.includes("gA");
      for (const edge of atom.prerequisites) {
        expect(earlier.has(edge.atom_id)).toBe(true);
        // A gA learner never depends on an atom that only eA learners meet.
        if (!eA) expect(earlier.get(edge.atom_id)).toBe(false);
      }
      earlier.set(atom.id, eA);
      expect(atom.practice_items).toHaveLength(3);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.curricula).toEqual([
        {
          provider: "zam-academy",
          subject: "biologie-gymnasium-12",
          topic_code: `lb${lesson.lb}`,
          topic_title: STAGES[lesson.lb - 1].title,
        },
        {
          provider: "lehrplanplus-bayern",
          school_type: "gymnasium",
          grade: 12,
          subject: "biologie",
          exam_relevant: true,
          ...(eA ? { track: "eA" } : {}),
          topic_code: `lb${lesson.lb}`,
          topic_title: STAGES[lesson.lb - 1].title,
        },
      ]);
      for (const item of cardsOf(atom)) {
        expect(item.source_link).toBe(lessonLink(lesson.id));
        expect(item.slug.startsWith(`${lesson.id}-`)).toBe(true);
        expect(item).not.toHaveProperty("choice_distractors");
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0]).toEqual(item.concept ?? item.concept_segments);
          expect(item.fast_check?.options[1]).not.toEqual(item.fast_check?.options[0]);
        } else {
          expect(item.tier).toBe("tier2_synthesis");
          expect(String(item.sample_solution).length).toBeGreaterThan(50);
        }
      }
    }
    expect(cell).not.toHaveProperty("retired_items");
  });
});

describe("approved legacy de-by mapping", () => {
  const legacy = [gentechnik, molekular, evolution, verhalten];
  const oldIds = legacy.flatMap((tile) =>
    tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id)),
  );

  it("records Thomas's approval and transfers exactly the seven A rows", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-12");
    expect(mapping.source).toContain("Mapping approved");
    expect(mapping.sources.map((source) => source.tile_id)).toEqual(legacy.map((tile) => tile.tile_id));
    const transfers = items.flatMap((item) => (item.replaces ?? []).map((oldId) => [oldId, item.slug]));
    expect(transfers.sort()).toEqual(
      mapping.rows
        .filter((row) => row.category === "A")
        .map((row) => [row.de_by_id, row.academy_slug])
        .sort(),
    );
    expect(items.filter((item) => item.replaces).every((item) => item.replaces!.length === 1)).toBe(true);
  });

  it("maps every old item exactly once and names existing successors", () => {
    expect(mapping.rows.map((row) => row.de_by_id).sort()).toEqual([...oldIds].sort());
    expect(new Set(mapping.rows.map((row) => row.de_by_id)).size).toBe(16);
    const counts = { A: 0, B: 0, C: 0 } as Record<string, number>;
    for (const row of mapping.rows) {
      counts[row.category] += 1;
      expect(row.reason.length).toBeGreaterThan(60);
      if (row.category === "C") {
        expect(row.action).toBe("keep-active");
        expect(row.academy_slug).toBeNull();
      } else {
        expect(row.action).toBe("replace");
        expect(items.filter((item) => item.slug === row.academy_slug)).toHaveLength(1);
      }
    }
    expect(counts).toEqual({ A: 7, B: 0, C: 9 });
  });
});
