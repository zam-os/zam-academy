import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import {
  areaFor,
  CURRICULUM_URLS,
  findLesson,
  lbOf,
  LESSONS,
  lessonsFor,
  periodFor,
  planLabel,
  planValidity,
  PLANS,
  SOURCES,
  sourcesForLesson,
  STAGES,
  TRACKS,
} from "../src/curriculum";
import { type Level, type Plan } from "../src/model/types";
import { LABS } from "../src/models/labs";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";
import { CELL_STATS } from "../src/zam/cell-stats";
import { checkWorkshop } from "../src/workshop";

const newLessonIds = [
  "ef-beschleunigen",
  "ef-lorentz",
  "ef-filter",
  "ef-massenspektrometer",
  "ef-bucherer",
  "ef-beschleuniger",
  "ew-schwingkreis",
  "ew-energie",
  "ew-daempfung",
  "ew-dipol",
  "ew-abstrahlung",
  "ew-dipol-interferenz",
  "ew-lichtwelle",
  "ew-gitter",
  "ew-spektren",
  "qa-doppelspalt",
  "qa-welcher-weg",
  "qa-elektronenbeugung",
  "qa-fotoeffekt",
  "qa-compton",
  "qa-atomanregung",
  "qa-wasserstoff",
  "qa-potenzialtopf",
  "qa-mehrelektronen",
  "qa-potenziale",
  "qa-roentgen",
  "kp-kernaufbau",
  "kp-radioaktivitaet",
  "kp-kernreaktionen",
  "kp-zerfallsspektren",
  "kp-zerfallsgesetz",
  "kp-abschirmung",
];
const oldLessonIds = [
  ...newLessonIds.slice(0, 6),
  "ef-ladung",
  "ef-forschung",
  ...newLessonIds.slice(6, 15),
  "ew-rueckkopplung",
  "ew-gekoppelt",
  "ew-strahlung",
  "ew-anwendung",
  ...newLessonIds.slice(15, 26),
  "qa-mehrdimensional",
  ...newLessonIds.slice(26, 32),
  "kp-streuung",
  "kp-strahlenschutz",
];
const stageFor = new Map(
  LESSONS.map((lesson) => [lesson.id, Object.values(lesson.stages)[0]]),
);
const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("Curriculum and lesson contracts", () => {
  it("pins lesson anchors and keeps both curriculum plans separate", () => {
    expect(TRACKS).toEqual(["T"]);
    expect(PLANS).toEqual(["alt", "neu"]);
    expect(planLabel("alt")).toContain("2019/20");
    expect(planLabel("neu")).toContain("2028/29");
    expect(planValidity("alt")).toContain("bis 2027/28");
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(oldLessonIds);
    expect(lessonsFor("neu").map((lesson) => lesson.id)).toEqual(newLessonIds);
    expect(lessonsFor("alt").map((lesson) => lesson.id)).toEqual(oldLessonIds);
    expect(Object.keys(LABS).sort()).toEqual([...oldLessonIds].sort());
    for (const lesson of LESSONS) {
      expect(lessonTitlePlans(lesson)).toEqual(
        lesson.plans ?? ["alt", "neu"],
      );
    }
  });

  it("maps all 55 outcomes and eight areas to the right plan and stage", () => {
    const quantities = { alt: [3, 11, 8, 7], neu: [4, 8, 9, 5] };
    const expectedStatuses = {
      alt: { implemented: 21, supported: 8 },
      neu: { implemented: 20, supported: 6 },
    };
    expect(coverage.rows).toHaveLength(55);
    expect(coverage.areas).toHaveLength(STAGES.length * PLANS.length);
    for (const plan of PLANS) {
      const source = coverage.curricula[plan];
      expect(source.sha256).toMatch(/^[a-f0-9]{64}$/);
      expect(source.url).toBe(CURRICULUM_URLS[plan]);
      const areas = coverage.areas.filter((area) => area.plan === plan);
      expect(areas).toHaveLength(4);
      const planRows = coverage.rows.filter((row) => row.plan === plan);
      for (const status of ["implemented", "supported"] as const) {
        expect(
          planRows.filter((row) => row.status === status),
        ).toHaveLength(expectedStatuses[plan][status]);
      }
      for (const [index, area] of areas.entries()) {
        const rows = planRows.filter((row) => row.lb === area.lb);
        expect(rows).toHaveLength(quantities[plan][index]);
        expect(new Set(rows.map((row) => row.competence)).size).toBe(
          rows.length,
        );
        const stage = STAGES[index];
        expect(areaFor(plan, stage.id).title).toBe(area.title);
        expect(areaFor(plan, stage.id).hours).toBe(area.hours);
        expect(areaFor(plan, stage.id).anchor).toBe(area.anchor);
        for (const row of rows) {
          expect(row.track).toBe("T");
          expect(row.evidence.length).toBeGreaterThan(20);
          expect(row.lessons.length).toBeGreaterThan(0);
          for (const id of row.lessons) {
            const lesson = findLesson(id)!;
            expect(lesson, id).toBeDefined();
            expect(planOf(lesson)).toContain(plan);
            expect(lbOf(lesson.stages.T!)).toBe(area.lb);
            expect(periodFor(lesson, plan)).toBe(
              `Ph13 LB ${area.lb} (T) · ${area.title}`,
            );
            expect(
              sourcesForLesson(lesson, plan).some(
                (entry) => entry.url === `${source.url}#${area.anchor}`,
              ),
            ).toBe(true);
          }
        }
      }
      const covered = new Set(planRows.flatMap((row) => row.lessons));
      expect(covered).toEqual(
        new Set(lessonsFor(plan).map((lesson) => lesson.id)),
      );
    }
  });

  it.each(LESSONS)(
    "$id has a worked example, feedback and reachable workshop",
    (lesson) => {
      expect(lesson.stages.T).toBeTruthy();
      expect(lesson.paragraphs.at(-1)).toMatch(/^Beispiel\. .{24}/);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      const workshop = lesson.workshop;
      expect(
        checkWorkshop(
          workshop,
          workshop.entries.map(() => -1),
        ),
      ).toEqual(workshop.entries.map(() => false));
      expect(
        checkWorkshop(
          workshop,
          workshop.entries.map((entry) => entry.target),
        ),
      ).toEqual(workshop.entries.map(() => true));
      expect(new Set(workshop.entries.map((entry) => entry.target)).size).toBe(
        workshop.categories.length,
      );
      for (const level of [1, 2] as Level[]) {
        const task = lesson.tasks[level];
        expect(task.model.length).toBeGreaterThan(30);
        expect(task.criteria).toHaveLength(3);
      }
      const guided = lesson.tasks[1];
      const transfer = lesson.tasks[2];
      expect(guided.prompt.replace(/^Nutze dieses Beispiel:\s*/, "")).not.toBe(
        transfer.prompt,
      );
      expect(guided.model).not.toBe(transfer.model);
      expect(guided.criteria).not.toEqual(transfer.criteria);
      const learnerText = JSON.stringify([
        lesson.paragraphs,
        lesson.takeaway,
        lesson.quiz,
        lesson.tasks,
        workshop,
      ]);
      expect(learnerText).not.toMatch(/\d\.\d{1,2}(?!\d)|[= (]-\d/);
      expect(learnerText).not.toMatch(/Physik 12|Ph12|FOS 12/);
    },
  );

  it("has verified source entries and every lesson cites its plan's Lernbereich source", () => {
    const urls = SOURCES.map((source) => source.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const source of SOURCES) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.label.length).toBeGreaterThan(5);
    }
    for (const plan of PLANS) {
      expect(CURRICULUM_URLS[plan]).toBe(coverage.curricula[plan].url);
      expect(
        SOURCES.some(
          (source) =>
            source.plan === plan &&
            source.url.startsWith(CURRICULUM_URLS[plan]),
        ),
      ).toBe(true);
    }
    for (const lesson of LESSONS) {
      for (const id of lesson.sourceIds) {
        expect(SOURCES.find((source) => source.id === id), id).toBeDefined();
      }
      for (const plan of planOf(lesson)) {
        const area = coverage.areas.find(
          (entry) =>
            entry.plan === plan && entry.lb === lbOf(lesson.stages.T!),
        )!;
        expect(
          sourcesForLesson(lesson, plan).some(
            (source) =>
              source.url ===
              `${coverage.curricula[plan].url}#${area.anchor}`,
          ),
        ).toBe(true);
        expect(sourcesForLesson(lesson, plan).length).toBeGreaterThanOrEqual(2);
      }
    }
  });
});

describe("ZAM cell", () => {
  it("has one atom and three different cards per pinned lesson", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(
      oldLessonIds.map((id) => `phfos13-${id}`),
    );
    const ids = new Set<string>();
    const slugs = new Set<string>();
    for (const [index, atom] of cell.atoms.entries()) {
      const id = oldLessonIds[index];
      expect(atom.source_link).toBe(lessonLink(id));
      expect(parseTrainingDeepLink(new URL(atom.source_link).hash)).toEqual({
        lessonId: id,
      });
      expect(atom.atom_uri).toBe(`urn:zam:atom:${atom.id}`);
      for (const prereq of atom.prerequisites)
        expect(ids.has(prereq.atom_id)).toBe(true);
      expect(
        atom.curricula.find(
          (binding) => binding.provider === "lehrplanplus-bayern",
        ),
      ).toMatchObject({
        school_type: "fos",
        grade: 13,
        subject: "physik",
        track: "T",
        exam_relevant: true,
        topic_code: `lb${lbOf(stageFor.get(id)!)}`,
      });
      expect(atom.practice_items.map((item) => item.tier)).toEqual([
        "tier1_fast",
        "tier1_fast",
        "tier2_synthesis",
      ]);
      for (const entry of [atom, ...atom.practice_items]) {
        expect(entry.id).toMatch(ulid);
        expect(ids.has(entry.id)).toBe(false);
        expect(slugs.has(entry.slug)).toBe(false);
        ids.add(entry.id);
        slugs.add(entry.slug);
        expect(entry).not.toHaveProperty("replaces");
      }
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(atom.source_link);
        expect(item.question.length).toBeGreaterThan(12);
        if (item.fast_check) {
          expect(item.fast_check.correct_index).toBe(0);
          expect(item.fast_check.options).toHaveLength(2);
          expect(item.fast_check.options[0]).toEqual(
            item.concept ?? item.concept_segments,
          );
          expect(item.fast_check.options[0]).not.toEqual(
            item.fast_check.options[1],
          );
        } else {
          expect(item.sample_solution?.length).toBeGreaterThan(40);
        }
      }
    }
    expect(cell).not.toHaveProperty("retired_items");
    expect(CELL_STATS).toEqual({
      lessons: cell.atoms.length,
      cards: cell.atoms.flatMap((atom) => atom.practice_items).length,
      cardsT: 3 * lessonsFor("alt").length,
    });
  });
});

function planOf(lesson: (typeof LESSONS)[number]): Plan[] {
  return lesson.plans ?? ["alt", "neu"];
}
function lessonTitlePlans(lesson: (typeof LESSONS)[number]): Plan[] {
  return planOf(lesson);
}
