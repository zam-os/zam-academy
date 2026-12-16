import { describe, expect, it } from "vitest";
import { ALL_EXPECTATIONS, findLesson, LESSONS, SOURCES, STAGES, UNIT_ORDER, UNITS } from "../src/curriculum";
import { ROUND_SIZE } from "../src/exercises/practice";
import type { ChooseItem, CommaItem, Lesson } from "../src/model/types";
import {
  checkChoose,
  checkCommas,
  checkMarks,
  checkSort,
  markTargets,
  shownOptions,
} from "../src/workshop";

function texts(lesson: Lesson): string[] {
  const out: string[] = [
    lesson.title,
    lesson.intro,
    ...lesson.paragraphs,
    lesson.takeaway,
    lesson.diagram.title,
    lesson.diagram.caption,
  ];
  for (const part of lesson.diagram.parts) out.push(part.label, part.cue, part.detail);
  for (const t of lesson.terms) out.push(t.term, t.text);
  for (const x of lesson.examples ?? []) out.push(x.title, x.analysis, ...(x.source ? [x.source] : []));
  out.push(lesson.quiz.question, lesson.quiz.answer, ...lesson.quiz.wrong, lesson.quiz.explanation);
  out.push(lesson.workshop.title, lesson.workshop.instruction, lesson.workshop.conclusion);
  const w = lesson.workshop;
  if (w.kind === "classify" || w.kind === "timeline") {
    out.push(...w.categories);
    for (const e of w.entries) out.push(e.text, e.feedback);
  } else if (w.kind === "mark") {
    out.push(...w.labels);
    for (const s of w.text) if (s.feedback) out.push(s.feedback);
  } else if (w.kind === "commas") {
    for (const i of w.items) out.push(...i.words, i.feedback);
  } else {
    for (const i of w.items) out.push(...i.options, i.feedback);
  }
  out.push(lesson.casework.title, lesson.casework.story, lesson.casework.verdict);
  for (const s of lesson.casework.steps) out.push(s.question, ...s.options, s.explanation);
  for (const level of [1, 2] as const) {
    const t = lesson.tasks[level];
    out.push(t.prompt, ...t.hints, t.model, ...t.criteria);
  }
  if (lesson.practice) {
    out.push(lesson.practice.title, lesson.practice.instruction);
    for (const level of [1, 2] as const)
      for (const item of lesson.practice.pool[level]) {
        out.push(item.feedback);
        if ("words" in item) out.push(...item.words);
        else out.push(...item.options);
      }
  }
  return out;
}

const PLAIN = /[<>`_]|\s{2,}|\*\*\*/;

function checkCommaItem(item: CommaItem, where: string) {
  expect(item.words.length, where).toBeGreaterThanOrEqual(4);
  for (const word of item.words) {
    expect(word, where).not.toContain(",");
    expect(word.trim(), where).toBe(word);
    expect(word.length, where).toBeGreaterThan(0);
    expect(word, where).not.toMatch(/\s/);
  }
  expect(item.feedback.length, where).toBeGreaterThanOrEqual(30);
  expect(new Set(item.commas).size, where).toBe(item.commas.length);
  for (const gap of item.commas) {
    expect(Number.isInteger(gap), where).toBe(true);
    expect(gap, where).toBeGreaterThanOrEqual(0);
    expect(gap, where).toBeLessThanOrEqual(item.words.length - 2);
  }
  expect(checkCommas(item, item.commas), where).toBe(true);
  const free = item.words.map((_, i) => i).filter((i) => i <= item.words.length - 2 && !item.commas.includes(i));
  if (free.length) expect(checkCommas(item, [...item.commas, free[0]]), where).toBe(false);
  if (item.commas.length) expect(checkCommas(item, item.commas.slice(1)), where).toBe(false);
}

function checkChooseItem(item: ChooseItem, where: string) {
  expect(item.options.length, where).toBeGreaterThanOrEqual(2);
  expect(item.options.length, where).toBeLessThanOrEqual(3);
  expect(new Set(item.options).size, where).toBe(item.options.length);
  expect(Number.isInteger(item.answer), where).toBe(true);
  expect(item.answer, where).toBeGreaterThanOrEqual(0);
  expect(item.answer, where).toBeLessThan(item.options.length);
  expect((item.before + item.after).trim().length, where).toBeGreaterThan(8);
  expect(item.feedback.length, where).toBeGreaterThanOrEqual(25);
  for (const option of item.options) expect(option.trim().length, where).toBeGreaterThan(0);
  expect(checkChoose(item, item.answer), where).toBe(true);
  expect(checkChoose(item, -1), where).toBe(false);
  expect(checkChoose(item, (item.answer + 1) % item.options.length), where).toBe(false);
}

describe("BOS 13 lesson contract", () => {
  it("has 52 unique, well-formed ids and every lesson belongs to a known unit", () => {
    expect(LESSONS).toHaveLength(52);
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const l of LESSONS) {
      expect(l.id).toMatch(/^frbos13-[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(l.id.length).toBeLessThanOrEqual(40);
      expect(STAGES.some((s) => s.lb === l.lb)).toBe(true);
      expect(UNITS[l.unit], l.id).toBeDefined();
      expect(UNITS[l.unit].lb, l.id).toBe(l.lb);
      expect(l.tracks.length, l.id).toBeGreaterThan(0);
      expect(l.covers.length, l.id).toBeGreaterThan(0);
      for (const code of l.covers) expect(ALL_EXPECTATIONS, `${l.id}: ${code}`).toContain(code);
      expect(
        l.covers.some((code) => l.tracks.some((tr) => code.startsWith(`${tr}-${l.unit}.`))),
        `${l.id}: keine Kompetenzerwartung der Einheit ${l.unit}`,
      ).toBe(true);
    }
  });

  it("names its place in the BOS 13 Fachlehrplan on every lesson", () => {
    for (const l of LESSONS) {
      expect(l.lehrplan, l.id).toMatch(/^BOS13 LB \d(\.\d)?: .{8,}/);
      expect(l.lehrplan, l.id).toContain(`LB ${UNITS[l.unit].plan}:`);
    }
  });

  it("lists lessons in stage and unit order", () => {
    const lbs = LESSONS.map((l) => l.lb);
    expect(lbs).toEqual([...lbs].sort((a, b) => a - b));
    const rank: string[] = [...UNIT_ORDER];
    LESSONS.forEach((l, i) => {
      if (i && LESSONS[i - 1].lb === l.lb)
        expect(rank.indexOf(l.unit), `${l.id} steht vor einer früheren Einheit`).toBeGreaterThanOrEqual(
          rank.indexOf(LESSONS[i - 1].unit),
        );
    });
  });

  it("finds every lesson by id and covers all 231 verbatim curriculum codes", () => {
    for (const l of LESSONS) expect(findLesson(l.id)).toBe(l);
    expect(STAGES.map((s) => s.lb)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(ALL_EXPECTATIONS).toHaveLength(231);
  });

  it("gives every lesson an interactive 3-part SVG diagram spec", () => {
    for (const l of LESSONS) {
      expect(["flow", "timeline", "transform", "register", "compare", "scale"]).toContain(l.diagram.kind);
      expect(l.diagram.title.length, l.id).toBeGreaterThan(8);
      expect(l.diagram.parts, l.id).toHaveLength(3);
      for (const part of l.diagram.parts) {
        expect(part.label.length, l.id).toBeGreaterThan(2);
        expect(part.cue.length, l.id).toBeGreaterThan(2);
        expect(part.detail.length, l.id).toBeGreaterThan(25);
        if (l.diagram.kind === "scale") {
          expect(typeof part.value, l.id).toBe("number");
          expect(part.value ?? 0, l.id).toBeGreaterThan(0);
        }
      }
    }
  });

  it("checks every lesson's content, sources, quiz, workshop, casework, practice and writing tasks", () => {
    const sourceIds = new Set(SOURCES.map((s) => s.id));
    for (const l of LESSONS) {
      expect(l.paragraphs.length, l.id).toBeGreaterThanOrEqual(3);
      expect(l.terms.length, l.id).toBeGreaterThanOrEqual(3);
      expect(l.examples?.length ?? 0, l.id).toBeGreaterThanOrEqual(1);
      expect(l.takeaway.length, l.id).toBeGreaterThan(25);
      expect(l.sourceIds.length, l.id).toBeGreaterThan(0);
      for (const sid of l.sourceIds) expect(sourceIds.has(sid), `${l.id}: ${sid}`).toBe(true);

      // Quiz
      expect(l.quiz.wrong, l.id).toHaveLength(2);
      expect(new Set([l.quiz.answer, ...l.quiz.wrong]).size, l.id).toBe(3);
      expect(l.quiz.explanation.length, l.id).toBeGreaterThan(25);

      // Workshop reachability
      const w = l.workshop;
      if (w.kind === "timeline") {
        expect(w.entries.length, l.id).toBeGreaterThanOrEqual(3);
        const solved = w.entries.map((_, i) => w.entries.findIndex((e) => e.target === i));
        expect(checkSort(w, solved).every(Boolean), l.id).toBe(true);
      } else if (w.kind === "classify") {
        expect(w.categories.length, l.id).toBeGreaterThanOrEqual(2);
        expect(w.entries.length, l.id).toBeGreaterThanOrEqual(3);
        expect(checkSort(w, w.entries.map((e) => e.target)).every(Boolean), l.id).toBe(true);
      } else if (w.kind === "mark") {
        expect(markTargets(w).length, l.id).toBeGreaterThanOrEqual(2);
        expect(checkMarks(w, w.text.map((s) => s.label)).every(Boolean), l.id).toBe(true);
      } else if (w.kind === "commas") {
        expect(w.items.length, l.id).toBeGreaterThanOrEqual(3);
        w.items.forEach((item, idx) => checkCommaItem(item, `${l.id}:w:${idx}`));
      } else {
        expect(w.items.length, l.id).toBeGreaterThanOrEqual(3);
        w.items.forEach((item, idx) => checkChooseItem(item, `${l.id}:w:${idx}`));
      }

      // Casework
      expect(l.casework.steps, l.id).toHaveLength(3);
      l.casework.steps.forEach((step, idx) => {
        expect(step.options.length, `${l.id}:c:${idx}`).toBe(3);
        expect(new Set(step.options).size, `${l.id}:c:${idx}`).toBe(3);
        const shown = shownOptions(l.casework, idx, l.id);
        expect(shown.options[shown.answer], `${l.id}:c:${idx}`).toBe(step.options[step.answer]);
      });

      // Writing tasks on both levels
      expect(l.tasks[1].prompt, l.id).not.toBe(l.tasks[2].prompt);
      expect(l.tasks[1].model, l.id).not.toBe(l.tasks[2].model);
      for (const level of [1, 2] as const) {
        expect(l.tasks[level].prompt.length, `${l.id}:t${level}`).toBeGreaterThan(40);
        expect(l.tasks[level].model.length, `${l.id}:t${level}`).toBeGreaterThan(60);
        expect(l.tasks[level].hints, `${l.id}:t${level}`).toHaveLength(2);
        expect(l.tasks[level].criteria, `${l.id}:t${level}`).toHaveLength(3);
      }

      // Practice pools
      if (l.practice) {
        for (const level of [1, 2] as const) {
          expect(l.practice.pool[level].length, `${l.id}:p${level}`).toBeGreaterThanOrEqual(ROUND_SIZE + 2);
          if (l.practice.kind === "commas") {
            l.practice.pool[level].forEach((item, idx) => checkCommaItem(item, `${l.id}:p${level}:${idx}`));
          } else {
            l.practice.pool[level].forEach((item, idx) => checkChooseItem(item, `${l.id}:p${level}:${idx}`));
          }
        }
      }

      // No stray markup or double spaces
      for (const text of texts(l)) {
        expect(text, `${l.id}: stray markup in "${text.slice(0, 60)}"`).not.toMatch(PLAIN);
      }
    }
  });

  it("follows German number and minus-sign conventions in learner tasks", () => {
    for (const lesson of LESSONS) {
      const taskTexts = [
        lesson.title,
        lesson.intro,
        lesson.takeaway,
        lesson.quiz.explanation,
        ...lesson.casework.steps.flatMap((step) => [step.question, step.explanation]),
        ...([1, 2] as const).flatMap((level) => {
          const task = lesson.tasks[level];
          return [task.prompt, ...task.hints, task.model, ...task.criteria];
        }),
      ];
      for (const text of taskTexts) {
        expect(text, `${lesson.id}: Dezimalpunkt statt Komma in "${text.slice(0, 60)}"`).not.toMatch(
          /(?<!\d\.)\b\d+\.\d+\b/,
        );
        expect(text, `${lesson.id}: ASCII-Minus statt U+2212 in "${text.slice(0, 60)}"`).not.toMatch(
          /(?<=\s|^)-\d/,
        );
      }
    }
  });
});
