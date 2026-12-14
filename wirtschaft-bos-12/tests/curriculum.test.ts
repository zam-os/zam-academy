import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import contract from "./fixtures/public-contract.json";
import coverage from "../coverage.json";
import { CORE_LESSONS, findLesson, LESSONS, SOURCES } from "../src/curriculum";
import { LESSON_DIAGRAMS } from "../src/diagrams";
import {
  completion,
  freshProgress,
  isComplete,
  keyOf,
  noteDocumented,
  parseProgress,
} from "../src/storage/progress";
import { canAcceptSelfAssessment, checkWorkshop } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import { fmt } from "../src/wirtschaft";

const CARD_CONCEPTS = cell.atoms.flatMap((a) => a.practice_items.map((i) => i.concept));
const KINDS = [...new Set(LESSONS.flatMap((l) => (l.practice ? [l.practice] : [])))];

describe("public learning contract", () => {
  it("accounts for every curriculum competence and every core lesson", () => {
    expect(coverage.rows).toHaveLength(62);
    expect(coverage.rows.filter((r) => r.subject === "bwl")).toHaveLength(38);
    expect(coverage.rows.filter((r) => r.subject === "vwl")).toHaveLength(24);
    const covered = new Set(coverage.rows.flatMap((row) => row.lessons));
    expect(new Set(CORE_LESSONS.map((l) => l.id))).toEqual(covered);
    for (const row of coverage.rows) {
      expect(row.lessons.length).toBeGreaterThan(0);
      expect(row.track).toBe("W");
      expect(["implemented", "supported"]).toContain(row.status);
      for (const id of row.lessons) {
        const lesson = findLesson(id);
        expect(lesson).toBeDefined();
        expect(lesson?.subject).toBe(row.subject);
        expect(lesson?.lb).toBe(row.lb);
      }
    }
  });
  it("pins the actual curriculum: 62 lessons in 14 Lernbereiche and 186 cards", () => {
    expect(LESSONS.map((l) => l.id)).toEqual(contract.lessons);
    expect(CORE_LESSONS).toHaveLength(62);
    const count = (subject: string, lb: number) =>
      CORE_LESSONS.filter((l) => l.subject === subject && l.lb === lb).length;
    expect([1, 2, 3, 4, 5, 6, 7].map((lb) => count("bwl", lb))).toEqual([4, 5, 6, 7, 7, 4, 5]);
    expect([1, 2, 3, 4, 5, 6, 7].map((lb) => count("vwl", lb))).toEqual([4, 4, 4, 3, 3, 3, 3]);
    expect(
      cell.atoms.map((a) => ({
        id: a.id,
        slug: a.slug,
        items: a.practice_items.map((i) => ({ id: i.id, slug: i.slug, source_link: i.source_link })),
      })),
    ).toEqual(contract.atoms);
    expect(cell.atoms.flatMap((a) => a.practice_items)).toHaveLength(186);
    expect(new Set(cell.atoms.flatMap((a) => [a.id, ...a.practice_items.map((i) => i.id)])).size).toBe(248);
    expect("retired_items" in cell).toBe(false);
    for (const atom of cell.atoms) {
      expect(atom.practice_items.every((i) => !("replaces" in i))).toBe(true);
      const lesson = findLesson(new URL(atom.source_link).hash.slice(8));
      expect(lesson).toBeDefined();
      if (!lesson) throw new Error("Unbekannter Lektionsanker");
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      const bindings = atom.curricula.filter((c) => c.provider === "lehrplanplus-bayern");
      expect(bindings).toHaveLength(1);
      for (const b of bindings)
        expect(b).toMatchObject({
          school_type: "bos",
          grade: 12,
          track: "W",
          subject: lesson.subject,
          topic_code: `lb${lesson.lb}`,
          exam_relevant: lesson.subject === "bwl",
        });
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(atom.source_link);
        expect(item.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
        expect(item.concept.trim().length).toBeGreaterThan(0);
      }
    }
    expect(JSON.stringify(LESSONS)).not.toContain('"practice_items"');
  });
  for (const lesson of LESSONS)
    it(`${lesson.id}: sourced explanations, interactive diagram and unambiguous workshop`, () => {
      expect(lesson.paragraphs).toHaveLength(2);
      expect(LESSON_DIAGRAMS[lesson.id]).toBeDefined();
      expect(LESSON_DIAGRAMS[lesson.id].parts).toHaveLength(3);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.takeaway.length).toBeGreaterThan(50);
      expect(lesson.quiz.wrong).not.toContain(lesson.takeaway);
      expect(CARD_CONCEPTS).not.toContain(lesson.takeaway);
      for (const id of lesson.sourceIds) expect(SOURCES.some((s) => s.id === id)).toBe(true);
      const solution = lesson.workshop.entries.map((e) => e.target);
      expect(checkWorkshop(lesson.workshop, solution).every(Boolean)).toBe(true);
      expect(checkWorkshop(lesson.workshop, []).some(Boolean)).toBe(false);
      for (const level of [1, 2] as const) {
        expect(lesson.tasks[level].model.length).toBeGreaterThan(80);
        expect(lesson.tasks[level].criteria).toHaveLength(3);
        expect(lesson.tasks[level].hints).toHaveLength(2);
      }
    });
});

describe("German learner-text conventions", () => {
  it("writes the real minus sign and never an ASCII minus before a digit in tasks", () => {
    expect(fmt(-12.5)).toContain("−");
    expect(fmt(-12.5)).not.toContain("-");
    for (const kind of KINDS)
      for (const level of [1, 2] as const)
        for (let seed = 1; seed <= 20; seed++) {
          const task = makeExercise(kind, createRng(seed), level);
          expect(/-\d/.test(task.prompt + task.solution), `${kind}/${level}/${seed}`).toBe(false);
        }
  });
  it("uses the decimal comma, never a decimal point, in lesson text", () => {
    for (const lesson of LESSONS) {
      const text = [
        ...lesson.paragraphs,
        lesson.takeaway,
        lesson.intro,
        lesson.quiz.question,
        lesson.quiz.answer,
        ...lesson.quiz.wrong,
        lesson.quiz.explanation,
        lesson.tasks[1].prompt,
        lesson.tasks[1].model,
        lesson.tasks[2].prompt,
        lesson.tasks[2].model,
      ].join(" ");
      expect(/\d\.\d{1,2}(?!\d)/.test(text), `${lesson.id} decimal point`).toBe(false);
    }
  });
});

describe("learning evidence and local recovery", () => {
  it("requires three independent tasks and an explicit written self-assessment", () => {
    const p = freshProgress(),
      id = "bw5-breakeven",
      key = keyOf(id, 1);
    p.quiz.push(id);
    p.workshop.push(id);
    p.assessed.push(key);
    p.drafts[key] = "An der Gewinnschwelle deckt der Gesamtdeckungsbeitrag genau die Fixkosten.";
    expect(isComplete(p, id)).toBe(false);
    p.solved[key] = 2;
    expect(isComplete(p, id)).toBe(false);
    p.solved[key] = 3;
    expect(isComplete(p, id)).toBe(true);
    expect(completion(p).total).toBe(62);
    expect(canAcceptSelfAssessment(p.drafts[key], [true, true, false])).toBe(false);
    expect(canAcceptSelfAssessment("kurz", [true, true, true])).toBe(false);
  });
  it("sanitizes corrupt storage and keeps the denominator at 62", () => {
    expect(parseProgress("bad")).toEqual(freshProgress());
    expect(parseProgress("[]")).toEqual(freshProgress());
    const p = parseProgress(
      JSON.stringify({
        active: "vw7-devisenmarkt",
        quiz: ["vw7-devisenmarkt", "vw7-devisenmarkt", "bad"],
        drafts: { "bw5-breakeven:1": "x".repeat(9000), bad: "x" },
        assessed: ["bw5-breakeven:1", "bw3-rechnungslegung:1"],
        solved: { "bw5-breakeven:1": 900, "bw3-rechnungslegung:1": -1 },
        serial: { "bw5-breakeven:1": 999999999 },
      }),
    );
    expect(p.active).toBe("vw7-devisenmarkt");
    expect(p.quiz).toEqual(["vw7-devisenmarkt"]);
    expect(p.drafts["bw5-breakeven:1"]).toHaveLength(8000);
    expect(p.assessed).toEqual(["bw5-breakeven:1"]);
    expect(p.solved).toEqual({ "bw5-breakeven:1": 3 });
    expect(p.serial).toEqual({ "bw5-breakeven:1": 1000000 });
    expect(completion(p).total).toBe(62);
    expect(parseTrainingDeepLink("#lesson=vw7-devisenmarkt&level=2")).toEqual({
      lessonId: "vw7-devisenmarkt",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=<script>&level=7")).toEqual({});
  });
  it("keeps a documented external activity separate from lesson completion", () => {
    const p = freshProgress();
    p.note = {
      question: "x".repeat(25),
      source: "x".repeat(25),
      observation: "x".repeat(25),
      conclusion: "x".repeat(25),
      performed: false,
    };
    expect(noteDocumented(p.note)).toBe(false);
    p.note.performed = true;
    expect(noteDocumented(p.note)).toBe(true);
    expect(completion(p).done).toBe(0);
  });
});
