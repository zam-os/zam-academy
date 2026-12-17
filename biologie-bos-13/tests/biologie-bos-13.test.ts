import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import { stagesForLessons, curriculumUrl, LESSONS, lessonsForTrack, SOURCES, STAGES } from "../src/curriculum";
import { FIGURES, renderFigure } from "../src/figures";
import { LABS } from "../src/labs";
import { STORAGE_KEY } from "../src/storage/progress";
import { checkWorkshop, initialOrder } from "../src/workshop";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";

const lessonIds = [
  "bb13-modelle-erkenntnisweg",
  "bb13-experiment-quellen-daten",
  "bb13-ethik-bewertung-praxis",
  "bb13-sinne-reiz-reaktion",
  "bb13-neuron-ruhepotenzial",
  "bb13-aktionspotenzial-codierung",
  "bb13-erregungsleitung",
  "bb13-synapse-verrechnung",
  "bb13-neurotoxine-sucht",
  "bb13-skelettmuskel-sarkomer",
  "bb13-nervensystem-gliederung",
  "bb13-auge-phototransduktion",
  "bb13-sehstoerungen-augenmedizin",
  "bb13-hormone-hierarchie",
  "bb13-blutzucker-schilddruese",
  "bb13-weiblicher-zyklus",
  "bb13-disstress-regulation",
  "bb13-systematik-theorien",
  "bb13-evolutionsbelege-anatomie",
  "bb13-molekulare-stammbaeume",
  "bb13-synthetische-artbildung",
  "bb13-hardy-weinberg",
  "bb13-verhalten-soziobiologie",
  "bb13-evolution-mensch",
  "bb13-gentechnik-verfahren",
  "bb13-pcr-gelelektrophorese",
  "bb13-dna-analytik-diagnostik",
  "bb13-stammzellen-gentherapie",
  "bb13-epigenetik",
  "bb13-infektion-antibiotika",
  "bb13-immunabwehr-spezifisch",
  "bb13-impfschutz-fehlreaktionen",
  "bb13-assimilation-abiotik",
  "bb13-biotik-parasiten",
  "bb13-suesswassersee-kreislaeufe",
  "bb13-waldnutzung-ellenberg",
  "bb13-ozonschicht-luftschadstoffe",
  "bb13-gewaesserguete-saprobien",
  "bb13-landbau-gewaesserschutz",
  "bb13-neobiota-lebensraeume",
  "bb13-heilpflanzen-systematik",
];

const items = cell.atoms.flatMap((atom) => atom.practice_items);
const lessonById = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));

describe("course contract", () => {
  it("pins anchors, seven stages, three tracks and local storage", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(lessonIds);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(STORAGE_KEY).toBe("biologie_bos13_academy_progress_v1");
    expect(lessonsForTrack("alle")).toHaveLength(41);
    expect(lessonsForTrack("ABU")).toHaveLength(31);
    expect(lessonsForTrack("GH")).toHaveLength(23);
    expect(lessonsForTrack("S")).toHaveLength(18);
    for (const lesson of LESSONS) {
      expect(lesson.tracks.length).toBeGreaterThanOrEqual(1);
      expect(lesson.period).toMatch(/^B13 LB /);
      for (const track of lesson.tracks) {
        expect(lesson.bindings[track]).toBeGreaterThanOrEqual(1);
      }
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash)).toEqual({
        lessonId: lesson.id,
      });
    }
    expect(
      parseTrainingDeepLink("#lesson=bb13-hardy-weinberg&level=2"),
    ).toEqual({
      lessonId: "bb13-hardy-weinberg",
      level: 2,
    });
  });

  it("orders each path by its BOS learning areas and links the corresponding curriculum", () => {
    for (const track of ["ABU", "GH", "S"] as const) {
      const lessons = lessonsForTrack(track);
      const areas = lessons.map((lesson) => lesson.bindings[track]!);
      expect(areas).toEqual([...areas].sort((a, b) => a - b));
      expect([...new Set(areas)]).toEqual(coverage.learning_areas[track].map((area) => area.lb));
      expect(stagesForLessons(lessons).flatMap((stage) =>
        lessons.filter((lesson) => lesson.lb === stage.lb))).toEqual(lessons);
      expect(curriculumUrl(track)).toBe(coverage.curriculum[track]);
      for (const lesson of lessons) {
        expect(coverage.rows.some((row) => row.track === track &&
          row.lb === lesson.bindings[track] && row.lessons.includes(lesson.id))).toBe(true);
      }
    }
  });

  it("matches all 101 verbatim rows across ABU, GH and S to real lessons", () => {
    expect(coverage.school_type).toBe("bos");
    expect(coverage.grade).toBe(13);
    expect(coverage.subject).toBe("biologie");
    expect(Object.keys(coverage.tracks)).toEqual(["ABU", "GH", "S"]);
    expect(coverage.optional_lessons).toEqual([]);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(
      new Set(lessonIds),
    );
    expect(coverage.rows).toHaveLength(101);
    expect(coverage.rows.filter((r) => r.track === "ABU")).toHaveLength(47);
    expect(coverage.rows.filter((r) => r.track === "GH")).toHaveLength(28);
    expect(coverage.rows.filter((r) => r.track === "S")).toHaveLength(26);
    expect(coverage.rows.filter((r) => r.status === "implemented")).toHaveLength(
      87,
    );
    expect(coverage.rows.filter((r) => r.status === "supported")).toHaveLength(
      14,
    );
    for (const row of coverage.rows) {
      expect(row.evidence.length).toBeGreaterThan(45);
      const track = row.track as "ABU" | "GH" | "S";
      expect(
        row.lessons.some(
          (id) =>
            lessonById.get(id)?.tracks.includes(track) &&
            lessonById.get(id)?.bindings[track] === row.lb,
        ),
      ).toBe(true);
      if (row.status === "supported")
        expect(row.in_class?.length).toBeGreaterThan(30);
      else expect(row.status).toBe("implemented");
    }
  });

  it("gives every lesson complete content, an explorer figure and a genuine workshop", () => {
    const figureIds = new Set(LESSONS.flatMap((lesson) => lesson.figures));
    expect(figureIds).toEqual(new Set(Object.keys(FIGURES)));
    expect(figureIds.size).toBe(41);
    expect(new Set(LESSONS.flatMap((lesson) => lesson.lab ?? []))).toEqual(
      new Set(Object.keys(LABS)),
    );
    expect(Object.keys(LABS)).toHaveLength(22);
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
        expect((markup.match(/class="scene-hotspot(?: |")/g) ?? []).length).toBe(
          4,
        );
        expect(renderFigure(id, 2)).toContain(
          'data-part="2" role="tab" aria-selected="true"',
        );
        expect(markup).not.toMatch(/\b(NaN|undefined|Infinity)\b/);
        expect(markup).not.toMatch(/<img[^>]+https?:/i);
      }
      const { dataTable: _dt, ...workshopText } = lesson.workshop;
      expect(
        JSON.stringify({
          intro: lesson.intro,
          paragraphs: lesson.paragraphs,
          example: lesson.example,
          takeaway: lesson.takeaway,
          quiz: lesson.quiz,
          workshop: workshopText,
          tasks: lesson.tasks,
        }),
      ).not.toMatch(/\d\.\d{1,2}(?!\d)|\d\s+-\s*\d/u);
    }
  });

  it.each(LESSONS)(
    "starts unsolved and accepts the correct workshop for $id",
    (lesson) => {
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
      expect(
        workshop.entries.every((entry) => entry.feedback.length > 15),
      ).toBe(true);
      expect(checkWorkshop(workshop, initial).every(Boolean)).toBe(false);
      expect(checkWorkshop(workshop, answer)).toEqual(
        workshop.entries.map(() => true),
      );
    },
  );
});

describe("ZAM cell contract", () => {
  it("pins 41 atoms and 123 linked items with unique ULIDs, track bindings and local prerequisites", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(lessonIds);
    expect(items).toHaveLength(123);
    expect(new Set(items.map((item) => item.slug)).size).toBe(123);
    const ids = [...cell.atoms, ...items].map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(
      true,
    );
    const earlier = new Set<string>();
    for (const atom of cell.atoms) {
      const lesson = lessonById.get(atom.slug)!;
      expect(atom.prerequisites.every((edge) => earlier.has(edge.atom_id))).toBe(
        true,
      );
      earlier.add(atom.id);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      for (const track of lesson.tracks) {
        const trackLb = lesson.bindings[track]!;
        const area = coverage.learning_areas[track].find(
          (entry) => entry.lb === trackLb,
        )!;
        expect(atom.curricula).toContainEqual({
          provider: "lehrplanplus-bayern",
          school_type: "bos",
          grade: 13,
          subject: "biologie",
          track,
          topic_code: `lb${trackLb}`,
          topic_title: area.title,
          exam_relevant: true,
        });
      }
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

it("uses a complete, consistent set of pairwise sequence distances", () => {
  const task = lessonById.get("bb13-molekulare-stammbaeume")!.tasks[2];
  const distances = new Map<string, number>();
  for (const [, a, b, count] of task.prompt.matchAll(/([A-D])–([A-D]) (\d+)/g)) {
    distances.set(a + b, Number(count));
    distances.set(b + a, Number(count));
  }
  expect(distances.size).toBe(12);
  for (const [pair, direct] of distances) {
    for (const via of "ABCD") {
      if (pair.includes(via)) continue;
      expect(direct).toBeLessThanOrEqual(
        distances.get(pair[0] + via)! + distances.get(via + pair[1])!,
      );
    }
  }
});
