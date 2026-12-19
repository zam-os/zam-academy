import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import {
  findLesson,
  lbOf,
  LESSONS,
  lessonsFor,
  SOURCES,
  STAGES,
  TRACKS,
} from "../src/curriculum";
import { type Level, type Track } from "../src/model/types";
import { PARAMS } from "../src/models";
import {
  parseTrainingDeepLink,
  lessonLink,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";
import { CELL_STATS } from "../src/zam/cell-stats";
import { checkWorkshop } from "../src/workshop";

const lessonIds = [
  "bw-stroboskop",
  "bw-gleichfoermig",
  "bw-beschleunigt",
  "bw-diagramme",
  "bw-nicht-konstant",
  "bw-verkehr",
  "bw-freier-fall",
  "bw-wurf",
  "bw-schraeg",
  "bw-versuch",
  "dy-traegheit",
  "dy-newton2",
  "dy-kraefteplan",
  "dy-reibung",
  "dy-ebene",
  "dy-atwood",
  "dy-impuls",
  "dy-stoss2d",
  "dy-knautschzone",
  "en-energieformen",
  "en-arbeit",
  "en-flaeche",
  "en-erhaltung",
  "en-kombi",
  "en-leistung",
  "en-wirkungsgrad",
  "en-effizienz",
  "kb-groessen",
  "kb-zentripetal",
  "kb-messreihe",
  "kb-kurve",
  "kb-schutz",
  "kb-ueberhoehung",
  "kb-orbit",
  "sw-messen",
  "sw-phase",
  "sw-pendel",
  "sw-energie",
  "sw-welle",
  "sw-beugung",
  "sw-interferenz",
  "sw-resonator",
  "fe-feldlinien",
  "fe-coulomb",
  "fe-potenzial",
  "fe-magnet",
  "fe-bewegung",
  "fe-kondensator",
  "fe-entladung",
  "in-fluss",
  "in-generator",
  "in-spule",
];
const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("Curriculum and lesson contracts", () => {
  it("pins lesson anchors and keeps the track paths separate", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(lessonIds);
    expect(lessonsFor("T").map((lesson) => lesson.id)).toEqual([
      "bw-stroboskop",
      "bw-gleichfoermig",
      "bw-beschleunigt",
      "bw-diagramme",
      "bw-nicht-konstant",
      "bw-verkehr",
      "bw-freier-fall",
      "bw-wurf",
      "bw-schraeg",
      "bw-versuch",
      "dy-traegheit",
      "dy-newton2",
      "dy-kraefteplan",
      "dy-reibung",
      "dy-ebene",
      "dy-atwood",
      "dy-impuls",
      "dy-stoss2d",
      "en-energieformen",
      "en-arbeit",
      "en-flaeche",
      "en-erhaltung",
      "en-kombi",
      "kb-groessen",
      "kb-zentripetal",
      "kb-messreihe",
      "kb-ueberhoehung",
      "kb-orbit",
      "sw-messen",
      "sw-phase",
      "sw-pendel",
      "sw-energie",
      "sw-welle",
      "sw-beugung",
      "sw-interferenz",
      "sw-resonator",
      "fe-feldlinien",
      "fe-coulomb",
      "fe-potenzial",
      "fe-magnet",
      "fe-bewegung",
      "fe-kondensator",
      "fe-entladung",
      "in-fluss",
      "in-generator",
      "in-spule",
    ]);
    expect(lessonsFor("ABU").map((lesson) => lesson.id)).toEqual([
      "bw-stroboskop",
      "bw-gleichfoermig",
      "bw-beschleunigt",
      "bw-diagramme",
      "bw-verkehr",
      "bw-freier-fall",
      "bw-versuch",
      "dy-traegheit",
      "dy-newton2",
      "dy-kraefteplan",
      "dy-reibung",
      "dy-ebene",
      "dy-knautschzone",
      "kb-groessen",
      "kb-zentripetal",
      "kb-messreihe",
      "kb-kurve",
      "kb-schutz",
      "en-energieformen",
      "en-arbeit",
      "en-flaeche",
      "en-erhaltung",
      "en-leistung",
      "en-wirkungsgrad",
      "en-effizienz",
    ]);
    expect(Object.keys(PARAMS).sort()).toEqual(
      LESSONS.map((l) => l.model!).sort(),
    );
  });

  it("maps all 50 outcomes and eleven track areas to the right track and stage", () => {
    const quantities = { T: [5, 4, 3, 4, 10, 6, 3], ABU: [4, 3, 4, 4] };
    expect(coverage.rows).toHaveLength(50);
    expect(coverage.areas).toHaveLength(11);
    expect(STAGES).toHaveLength(7);
    expect(
      coverage.rows.filter((row) => row.status === "supported"),
    ).toHaveLength(7);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(
      new Set(lessonIds),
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
            expect(lesson.period).toContain(
              `Ph12 LB ${area.lb} (${track}) · ${area.title}`,
            );
            const url = SOURCES.find(
              (source) =>
                lesson.sourceIds.includes(source.id) &&
                source.id.startsWith(`lp-${track.toLowerCase()}-`),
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
      expect(lesson.paragraphs).toContainEqual(
        expect.stringMatching(/^Beispiel: .{24}/),
      );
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
      if (workshop.kind === "classify")
        expect(
          new Set(workshop.entries.map((entry) => entry.target)).size,
        ).toBe(workshop.categories.length);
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
    },
  );
});

describe("Formula notation", () => {
  it("keeps the Coulomb force magnitude and the plate field relation intact", () => {
    const coulomb = findLesson("fe-coulomb")!;
    expect(coulomb.formulas).toContain("F = k |Qq|/r² (Kraftbetrag)");
    expect(coulomb.formulas).not.toContain("Qq");
    const plate = findLesson("fe-potenzial")!;
    expect(plate.formulas).toContain("|E| = |U|/d (homogenes Plattenfeld)");
    expect(plate.paragraphs).toContainEqual(
      expect.stringContaining(
        "Zwischen idealen Platten mit Abstand d gilt |E| = |U|/d.",
      ),
    );
  });

  it("puts the absolute path difference in the interference explanation", () => {
    const lesson = findLesson("sw-interferenz")!;
    expect(lesson.paragraphs).toContainEqual(
      expect.stringContaining("Δs = |s₂ − s₁| die Phasendifferenz"),
    );
    expect(lesson.paragraphs).not.toContain("s₂ − s₁");
  });
});

describe("ZAM cell", () => {
  it("has one atom and three different cards per pinned lesson", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(
      lessonIds.map((id) => `phbos12-${id}`),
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
      const tracks = Object.keys(LESSONS[index].stages) as Track[];
      expect(atom.curricula.length).toBe(tracks.length + 1);
      for (const track of tracks) {
        expect(
          atom.curricula.find((binding) => binding.track === track),
        ).toMatchObject({
          provider: "lehrplanplus-bayern",
          school_type: "bos",
          grade: 12,
          subject: "physik",
          exam_relevant: track === "T",
          topic_code: `lb${lbOf(track, LESSONS[index].stages[track]!)}`,
        });
      }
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
      cardsABU: 3 * lessonsFor("ABU").length,
    });
  });
});
