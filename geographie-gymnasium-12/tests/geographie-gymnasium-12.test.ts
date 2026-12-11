import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publicContract from "./fixtures/public-contract.json";
import { findLesson, LESSONS, lessonsFor, SOURCES, STAGES } from "../src/curriculum";
import { renderFigure } from "../src/figures";
import { LABS, reachedGoals, renderLab } from "../src/labs";
import {
  completion, confirmWriting, freshProgress, parseProgress, quizKey,
  recordQuizAnswer, recordWorkshopAnswer, updateDraft, writingKey,
} from "../src/storage/progress";
import { checkWorkshop, initialOrder } from "../src/workshop";
import { CARD_COUNT, lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

const ids = LESSONS.map((lesson) => lesson.id);

describe("The two LehrplanPLUS paths", () => {
  it("keeps all seven stages in both course paths", () => {
    expect(LESSONS).toHaveLength(28);
    expect(new Set(ids).size).toBe(LESSONS.length);
    expect(lessonsFor("gA")).toHaveLength(21);
    expect(lessonsFor("eA")).toHaveLength(28);
    for (const track of ["gA", "eA"] as const) {
      expect([...new Set(lessonsFor(track).map((lesson) => lesson.lb))])
        .toEqual(STAGES.map((stage) => stage.lb));
    }
  });

  it("maps every lesson, competence and content item to the right track and learning area", () => {
    const mapped = new Set<string>();
    for (const row of [...coverage.rows, ...coverage.contents]) {
      expect(row.lessons.length).toBeGreaterThan(0);
      expect(row.lessons.some((id) => findLesson(id)?.lb === row.lb)).toBe(true);

      for (const id of row.lessons) {
        const lesson = findLesson(id)!;
        expect(lesson.tracks).toContain(row.track);
        mapped.add(id);
      }
    }
    expect(mapped).toEqual(new Set(ids));
    expect(coverage.rows.filter((row) => row.status === "supported")).toHaveLength(13);
    for (const row of coverage.rows) expect(row.evidence.length).toBeGreaterThan(20);
  });

  it.each(LESSONS)("supplies complete evidence and exercises for $id", (lesson) => {
    expect(lesson.paragraphs).toHaveLength(2);
    expect(lesson.workedExample.length).toBeGreaterThan(40);
    expect(lesson.sourceIds.every((id) => SOURCES.some((source) => source.id === id))).toBe(true);
    for (const check of [lesson.quiz, lesson.transferCheck]) {
      expect(new Set([check.answer, ...check.wrong]).size).toBe(3);
      expect(check.explanation).not.toBe(check.answer);
    }
    expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
    for (const task of Object.values(lesson.tasks)) {
      expect(task.model.length).toBeGreaterThan(50);
      expect(task.criteria).toHaveLength(3);
    }
    expect(renderFigure(lesson)).toContain("concept-diagram");
    expect(renderFigure(lesson)).not.toMatch(/NaN|undefined/);
    const answers = lesson.workshop.entries.map((entry) => entry.target);
    expect(checkWorkshop(lesson.workshop, answers)).toEqual([true, true, true]);
    expect(checkWorkshop(lesson.workshop, [])).toEqual([false, false, false]);
    expect(initialOrder(lesson.workshop, lesson.id).sort()).toEqual([0, 1, 2]);
  });

  it("uses decimal commas and a true minus sign for negative quantities", () => {
    for (const lesson of LESSONS) {
      const reading = [
        ...lesson.paragraphs, lesson.workedExample, lesson.takeaway,
        ...Object.values(lesson.tasks).flatMap((task) => [task.prompt, task.model, ...task.hints]),
      ].join(" ");
      expect(reading).not.toMatch(/\d\.\d|(?:^|\s)-\d/);
    }
  });
});

describe("Interactive models", () => {
  it("connects every model to a lesson and every learning area to a model", () => {
    const lessons = LESSONS.filter((lesson) => lesson.lab);
    expect(new Set(lessons.map((lesson) => lesson.lab))).toEqual(new Set(Object.keys(LABS)));
    expect(new Set(lessons.map((lesson) => lesson.lb))).toEqual(new Set(STAGES.map((stage) => stage.lb)));
  });

  it.each(Object.values(LABS))("keeps all three goals reachable in $id", (lab) => {
    const initial = lab.initial();
    expect(reachedGoals(lab, initial)).toEqual([false, false, false]);
    for (const [i, witness] of lab.witnesses.entries()) {
      expect(lab.goals[i].reached(witness)).toBe(true);
    }
    for (const state of [initial, ...lab.witnesses]) {
      expect(renderLab(lab, state, reachedGoals(lab, state))).not.toMatch(/undefined|NaN|Infinity/);
    }
  });

  it("keeps the water budgets and graphic thresholds consistent", () => {
    expect(LABS.albedo.render({ cover: 100 })).toContain("34 werden aufgenommen");
    expect(LABS.eisalbedo.render({ cover: 0 })).toContain("94 werden aufgenommen");
    expect(LABS.wasserbilanz.render({ area: 5, water: 90 })).toContain("300 Einheiten über");
    expect(LABS.erosion.render({ cover: 0, retention: "nein" })).toContain("80 von 100");
    expect(LABS.klimavergleich.render({ rain: 44, temp: 22 })).toContain("am Schwellenwert");
  });
});

describe("Offline progress and deep links", () => {
  it("counts shared progress in both paths and keeps eA lessons out of gA totals", () => {
    const progress = freshProgress();
    for (const id of ["karten", "jetstream-zonen"]) {
      recordQuizAnswer(progress, id, true, 1);
      recordQuizAnswer(progress, id, true, 2);
      recordWorkshopAnswer(progress, id, true);
    }
    expect(completion(progress)).toMatchObject({ completed: 1, total: 21 });
    progress.track = "eA";
    expect(completion(progress)).toMatchObject({ completed: 2, total: 28 });
    progress.activeLessonId = "jetstream-zonen";
    const parsed = parseProgress(JSON.stringify(progress));
    expect(parsed.activeLessonId).toBe("jetstream-zonen");
    expect(parsed.track).toBe("eA");
    expect(parseProgress(JSON.stringify({ ...parsed, track: "gA" })).activeLessonId).toBe("karten");
    expect(quizKey("karten", 1)).not.toBe(quizKey("karten", 2));
  });

  it("keeps writing levels independent and clears a stale self-assessment", () => {
    const progress = freshProgress();
    const text = "Die dunkle Fläche verläuft neben dem Fluss.";
    updateDraft(progress, "karten", 1, text);
    expect(confirmWriting(progress, "karten", 1, text)).toBe(true);
    updateDraft(progress, "karten", 2, text);
    expect(progress.writingDone).toEqual([writingKey("karten", 1)]);
    updateDraft(progress, "karten", 1, "Geänderte Beobachtung am linken Ufer.");
    expect(progress.writingDone).toEqual([]);
  });

  it("accepts lesson links and rejects invalid level and track parameters", () => {
    expect(parseTrainingDeepLink("#lesson=jetstream-zonen&level=2&track=eA")).toEqual({
      lessonId: "jetstream-zonen", level: 2, track: "eA",
    });
    expect(parseTrainingDeepLink("#lesson=<strong>&level=4&track=unknown")).toEqual({});
  });
});

describe("ZAM cell", () => {
  it("pins lesson anchors, atom IDs and practice item IDs and slugs", () => {
    expect(ids).toEqual(publicContract.map((entry) => entry.lesson));
    expect(cell.atoms.map((atom) => ({
      lesson: new URL(atom.source_link).hash.slice("#lesson=".length),
      atom: atom.id,
      slug: atom.slug,
      items: atom.practice_items.map(({ id, slug }) => ({ id, slug })),
    }))).toEqual(publicContract);
  });

  it("uses distinct ULIDs and a routable atom per lesson with the same track bindings", () => {
    const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
    const allIds = cell.atoms.flatMap((atom) => [atom.id, ...atom.practice_items.map((item) => item.id)]);
    expect(allIds.every((id) => ulid.test(id))).toBe(true);
    expect(new Set(allIds).size).toBe(allIds.length);
    expect(cell.atoms).toHaveLength(LESSONS.length);
    expect(cell.atoms.flatMap((atom) => atom.practice_items)).toHaveLength(CARD_COUNT);
    for (const [i, lesson] of LESSONS.entries()) {
      const atom = cell.atoms[i];
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.curricula.filter((binding) => binding.provider === "lehrplanplus-bayern").map((binding) => binding.track))
        .toEqual(lesson.tracks);
      for (const edge of atom.prerequisites) expect(cell.atoms.some((entry) => entry.id === edge.atom_id)).toBe(true);
      const [fast, transfer] = atom.practice_items;
      expect(fast.fast_check?.options).toHaveLength(2);
      expect(fast.fast_check?.options[0]).toBe(fast.concept);
      expect(transfer.sample_solution).toContain(transfer.concept);
      for (const item of atom.practice_items) expect(item.source_link).toBe(atom.source_link);
    }
  });
});
