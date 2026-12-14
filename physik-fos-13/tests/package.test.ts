import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import {
  CURRICULUM_URLS,
  findLesson,
  lbOf,
  LESSONS,
  lessonsFor,
  SOURCES,
  STAGES,
  TRACKS,
} from "../src/curriculum";
import { type Level, type Track } from "../src/model/types";
import { LABS } from "../src/models/labs";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";
import { CELL_STATS } from "../src/zam/cell-stats";
import { checkWorkshop } from "../src/workshop";

const stageFor = new Map(
  LESSONS.map((lesson) => [lesson.id, Object.values(lesson.stages)[0]]),
);
const lessonIds = [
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
const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("Curriculum and lesson contracts", () => {
  it("pins lesson anchors and the single Technik path", () => {
    expect(TRACKS).toEqual(["T"]);
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(lessonIds);
    expect(lessonsFor("T").map((lesson) => lesson.id)).toEqual(lessonIds);
    expect(Object.keys(LABS).sort()).toEqual([...lessonIds].sort());
  });

  it("maps all 26 outcomes and four areas to the right stage", () => {
    const quantities = { T: [4, 8, 9, 5] };
    expect(coverage.rows).toHaveLength(26);
    expect(coverage.areas).toHaveLength(STAGES.length);
    expect(
      coverage.rows.filter((row) => row.status === "implemented"),
    ).toHaveLength(22);
    expect(
      coverage.rows.filter((row) => row.status === "supported"),
    ).toHaveLength(4);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(
      new Set(LESSONS.map((lesson) => lesson.id)),
    );
    for (const track of TRACKS) {
      expect(coverage.curriculum_sha256[track]).toMatch(/^[a-f0-9]{64}$/);
      const areas = coverage.areas.filter((area) => area.track === track);
      for (const [index, area] of areas.entries()) {
        const rows = coverage.rows.filter(
          (row) => row.track === track && row.lb === area.lb,
        );
        expect(rows).toHaveLength(quantities[track][index]);
        expect(new Set(rows.map((row) => row.competence)).size).toBe(
          rows.length,
        );
        for (const row of rows) {
          expect(row.evidence.length).toBeGreaterThan(20);
          expect(row.lessons.length).toBeGreaterThan(0);
          for (const id of row.lessons) {
            const lesson = findLesson(id)!;
            expect(lbOf(track, lesson.stages[track]!), id).toBe(area.lb);
            expect(lesson.period).toBe(
              `Ph13 LB ${area.lb} (T) · ${area.title}`,
            );
            const url = SOURCES.find((source) =>
              lesson.sourceIds.includes(source.id),
            )?.url;
            expect(url).toBe(`${coverage.curriculum[track]}#${area.anchor}`);
          }
        }
      }
    }
  });

  it.each(LESSONS)(
    "$id has a worked example, feedback and reachable workshop",
    (lesson) => {
      expect(lesson.stages).toEqual({ T: expect.any(String) });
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
      expect(learnerText).not.toMatch(/Physik 12|Ph12|FOS 12|ABU/);
    },
  );

  it("has verified source entries and every lesson cites its Lernbereich source", () => {
    const urls = SOURCES.map((source) => source.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const source of SOURCES) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.label.length).toBeGreaterThan(5);
    }
    expect(Object.keys(CURRICULUM_URLS)).toEqual(["T"]);
    expect(CURRICULUM_URLS.T).toBe(coverage.curriculum.T);
    expect(
      SOURCES.some((source) => source.url.startsWith(CURRICULUM_URLS.T)),
    ).toBe(true);
    for (const lesson of LESSONS) {
      const stage = stageFor.get(lesson.id)!;
      const area = coverage.areas.find(
        (entry) => entry.lb === lbOf("T", stage),
      )!;
      expect(
        lesson.sourceIds.some(
          (id) =>
            SOURCES.find((source) => source.id === id)?.url ===
            `${coverage.curriculum.T}#${area.anchor}`,
        ),
      ).toBe(true);
      expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("ZAM cell", () => {
  it("has one atom and three different cards per pinned lesson", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(
      lessonIds.map((id) => `phfos13-${id}`),
    );
    const ids = new Set<string>();
    const slugs = new Set<string>();
    for (const [index, atom] of cell.atoms.entries()) {
      const id = lessonIds[index];
      expect(atom.source_link).toBe(lessonLink(id));
      expect(parseTrainingDeepLink(new URL(atom.source_link).hash)).toEqual({
        lessonId: id,
      });
      expect(atom.atom_uri).toBe(`urn:zam:atom:${atom.id}`);
      for (const prereq of atom.prerequisites)
        expect(ids.has(prereq.atom_id)).toBe(true);
      const track = Object.keys(LESSONS[index].stages)[0] as Track;
      expect(
        atom.curricula.find(
          (binding) => binding.provider === "lehrplanplus-bayern",
        ),
      ).toMatchObject({
        school_type: "fos",
        grade: 13,
        subject: "physik",
        track,
        exam_relevant: true,
        topic_code: `lb${lbOf(track, stageFor.get(id)!)}`,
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
      cardsT: 3 * lessonsFor("T").length,
    });
  });
});
