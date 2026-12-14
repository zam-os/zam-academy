import { describe, expect, it } from "vitest";
import { ALL_EXPECTATIONS, findLesson, LESSONS, STAGES, UNITS, UNIT_ORDER } from "../src/curriculum";
import { fmt } from "../src/format";
import { checkChoose, checkMarks, checkSort, initialOrder, markTargets } from "../src/workshop";

const PLAIN = /[<>`_]|\s{2,}|\*\*\*/;

function authoredText(lesson: (typeof LESSONS)[number]) {
  return [
    lesson.title,
    lesson.intro,
    ...lesson.paragraphs,
    lesson.takeaway,
    ...lesson.terms.flatMap((term) => [term.term, term.text]),
    ...(lesson.examples ?? []).flatMap((example) => [example.title, example.text, example.analysis]),
    lesson.quiz.question,
    lesson.quiz.answer,
    ...lesson.quiz.wrong,
    lesson.quiz.explanation,
    lesson.workshop.title,
    lesson.workshop.instruction,
    lesson.workshop.conclusion,
    ...(lesson.workshop.kind === "timeline" || lesson.workshop.kind === "classify"
      ? lesson.workshop.entries.flatMap((entry) => [entry.text, entry.feedback])
      : []),
    ...(lesson.workshop.kind === "choose"
      ? lesson.workshop.items.flatMap((item) => [...item.options, item.feedback])
      : []),
    ...(lesson.workshop.kind === "mark"
      ? [...lesson.workshop.labels, ...lesson.workshop.text.flatMap((segment) => segment.feedback ?? [])]
      : []),
    lesson.casework.title,
    lesson.casework.story,
    lesson.casework.verdict,
    ...lesson.casework.steps.flatMap((step) => [
      step.question,
      ...step.options,
      step.explanation,
    ]),
    ...([1, 2] as const).flatMap((level) => {
      const task = lesson.tasks[level];
      return [task.prompt, ...task.hints, task.model, ...task.criteria];
    }),
  ];
}

describe("F13 lesson structure", () => {
  it("formats German numbers and has stable, curriculum-bound IDs", () => {
    expect(fmt(-12.5)).toBe("−12,5");
    expect(LESSONS).toHaveLength(51);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(new Set(LESSONS.map((lesson) => lesson.id)).size).toBe(LESSONS.length);
    for (const lesson of LESSONS) {
      expect(lesson.id).toMatch(/^fr13-[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(lesson.id.length).toBeLessThanOrEqual(48);
      expect(findLesson(lesson.id)).toBe(lesson);
      expect(UNITS[lesson.unit].lb).toBe(lesson.lb);
      expect(lesson.lehrplan).toMatch(
        /^(?:F12\/13 LB \d(?:\.\d)?(?: · F13 LB \d(?:\.\d)? \(spät\))?|F13 LB \d(?:\.\d)? \(spät\)): /,
      );
      expect(lesson.lehrplan?.includes("F12/13")).toBe(
        lesson.tracks.some((track) => track === "gA" || track === "eA"),
      );
      expect(lesson.lehrplan?.includes("(spät)")).toBe(lesson.tracks.includes("spaet"));
      expect(lesson.covers.length).toBeGreaterThan(0);
      expect(lesson.tracks.length).toBeGreaterThan(0);
      for (const track of lesson.tracks) expect(["gA", "eA", "spaet"]).toContain(track);
      for (const code of lesson.covers) expect(ALL_EXPECTATIONS).toContain(code);
    }
  });

  it("keeps lesson and unit order in the learning path", () => {
    const lbs = LESSONS.map((lesson) => lesson.lb);
    expect(lbs).toEqual([...lbs].sort((a, b) => a - b));
    const rank: string[] = [...UNIT_ORDER];
    LESSONS.forEach((lesson, index) => {
      if (index > 0 && LESSONS[index - 1].lb === lesson.lb) {
        expect(rank.indexOf(lesson.unit)).toBeGreaterThanOrEqual(
          rank.indexOf(LESSONS[index - 1].unit),
        );
      }
    });
    expect(ALL_EXPECTATIONS).toHaveLength(236);
  });

  it("varies the interactive form and never pads a lesson with copied filler", () => {
    const kinds = LESSONS.map((lesson) => lesson.workshop.kind);
    for (const kind of ["timeline", "classify", "choose", "mark"] as const)
      expect(kinds.filter((entry) => entry === kind).length, kind).toBeGreaterThanOrEqual(5);
    // Most workshops work with the lesson's own French material, not with its four steps.
    const handMade = LESSONS.filter(
      (lesson) => !lesson.workshop.title.startsWith("Arbeitsweg für:") &&
        !lesson.workshop.title.startsWith("Begriffe der Lektion:"),
    );
    expect(handMade.length).toBeGreaterThanOrEqual(30);
    for (const lesson of LESSONS) {
      const text = authoredText(lesson).join(" ");
      expect(text).not.toContain(
        "Am Beispiel erkennst du, wie sich Fachbegriff, Textbeleg und Formulierung",
      );
      expect(text).not.toContain("Halte nach jedem Schritt fest, welcher Beleg");
      expect(
        lesson.casework.steps.filter((step) =>
          step.question.includes(lesson.casework.title),
        ).length,
      ).toBeGreaterThanOrEqual(2);
    }
  });

  it("gives every grammar lesson practice rounds on two distinct levels", () => {
    const grammar = LESSONS.filter((lesson) => lesson.unit === "1.2.grammar");
    expect(grammar).toHaveLength(7);
    for (const lesson of grammar) {
      const practice = lesson.practice;
      if (practice?.kind !== "choose") throw new Error(`${lesson.id}: grammar needs a choose practice`);
      const sentences = (level: 1 | 2) =>
        practice.pool[level].map((item) => `${item.before}|${item.after}`);
      for (const level of [1, 2] as const) {
        const pool = practice.pool[level];
        expect(pool.length, `${lesson.id} level ${level}`).toBeGreaterThanOrEqual(6);
        expect(new Set(sentences(level)).size).toBe(pool.length);
        for (const item of pool) {
          expect(item.answer).toBeGreaterThanOrEqual(0);
          expect(item.answer).toBeLessThan(item.options.length);
          expect(item.options.length).toBe(3);
          expect(new Set(item.options).size).toBe(item.options.length);
          expect(item.feedback.length).toBeGreaterThan(15);
          expect(checkChoose(item, item.answer)).toBe(true);
          expect(`${item.before}${item.after}`).not.toMatch(/(?<![\d\s])-\d/);
        }
      }
      // The level changes the task: no sentence appears on both levels.
      expect(sentences(1).some((sentence) => sentences(2).includes(sentence))).toBe(false);
    }
    expect(LESSONS.filter((lesson) => lesson.practice)).toHaveLength(7);
  });

  for (const lesson of LESSONS) {
    describe(lesson.id, () => {
      it("explains, exemplifies and teaches with plain learner text", () => {
        expect(lesson.intro.length).toBeGreaterThan(25);
        expect(lesson.intro.length).toBeLessThan(190);
        expect(lesson.paragraphs).toHaveLength(2);
        expect(lesson.paragraphs).not.toContain(lesson.examples?.[0].analysis);
        for (const paragraph of lesson.paragraphs) {
          expect(paragraph.length).toBeGreaterThan(70);
          expect(paragraph.length).toBeLessThan(1500);
        }
        expect(lesson.terms).toHaveLength(3);
        for (const term of lesson.terms) {
          expect(term.term.length).toBeGreaterThan(1);
          expect(term.text.length).toBeGreaterThan(25);
        }
        expect(lesson.examples).toHaveLength(1);
        expect(lesson.examples?.[0].text.length).toBeGreaterThan(40);
        expect(lesson.examples?.[0].analysis.length).toBeGreaterThan(80);
        expect(lesson.takeaway.length).toBeGreaterThan(60);
        for (const text of authoredText(lesson)) {
          expect(text, lesson.id).not.toMatch(PLAIN);
          expect(text.replace(/\*\*[^*]+\*\*/g, ""), lesson.id).not.toContain("*");
          expect(text.trim(), lesson.id).toBe(text);
          expect(text.length, lesson.id).toBeGreaterThan(0);
        }
        for (const text of [
          lesson.title,
          lesson.intro,
          ...lesson.paragraphs,
          lesson.takeaway,
          lesson.tasks[1].prompt,
          lesson.tasks[2].prompt,
        ]) {
          expect(text).not.toMatch(/\d\.\d/);
          expect(text).not.toMatch(/-\d/);
        }
      });

      it("has a plausible check and an unsolved reachable workshop", () => {
        expect(lesson.quiz.question.endsWith("?")).toBe(true);
        expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
        expect(lesson.quiz.explanation.length).toBeGreaterThan(30);
        const workshop = lesson.workshop;
        expect(workshop.title.length).toBeGreaterThan(8);
        expect(workshop.conclusion.length).toBeGreaterThan(40);
        if (workshop.kind === "timeline") {
          expect(workshop.entries).toHaveLength(4);
          expect(workshop.categories).toEqual([]);
          const target = workshop.entries.map((entry) => entry.target);
          expect([...target].sort()).toEqual([0, 1, 2, 3]);
          const solved = [...workshop.entries.keys()].sort(
            (a, b) => workshop.entries[a].target - workshop.entries[b].target,
          );
          expect(checkSort(workshop, solved).every(Boolean)).toBe(true);
          const start = initialOrder(workshop, lesson.id);
          expect(checkSort(workshop, start).every(Boolean)).toBe(false);
        } else if (workshop.kind === "classify") {
          expect(workshop.entries.length).toBeGreaterThanOrEqual(3);
          expect(workshop.categories.length).toBeGreaterThanOrEqual(2);
          expect(workshop.categories.length).toBeLessThanOrEqual(4);
          const target = workshop.entries.map((entry) => entry.target);
          // Every category is needed, and each one is a real choice.
          expect(new Set(target).size).toBe(workshop.categories.length);
          expect(checkSort(workshop, target).every(Boolean)).toBe(true);
          expect(checkSort(workshop, []).every(Boolean)).toBe(false);
        } else if (workshop.kind === "choose") {
          expect(workshop.items.length).toBeGreaterThanOrEqual(4);
          for (const item of workshop.items) {
            expect(item.options.length).toBe(3);
            expect(new Set(item.options).size).toBe(3);
            expect(checkChoose(item, item.answer)).toBe(true);
            expect(checkChoose(item, -1)).toBe(false);
          }
        } else if (workshop.kind === "mark") {
          expect(workshop.labels.length).toBeGreaterThanOrEqual(2);
          const targets = markTargets(workshop);
          expect(targets.length).toBeGreaterThanOrEqual(workshop.labels.length);
          for (let label = 0; label < workshop.labels.length; label++)
            expect(workshop.text.some((segment) => segment.label === label)).toBe(true);
          for (const i of targets) expect(workshop.text[i].feedback?.length ?? 0).toBeGreaterThan(15);
          const solved = workshop.text.map((segment) => segment.label);
          expect(checkMarks(workshop, solved).every(Boolean)).toBe(true);
          expect(checkMarks(workshop, []).every(Boolean)).toBe(false);
        } else {
          throw new Error(`${lesson.id}: unsupported workshop`);
        }
      });

      it("has a three-step text case and two distinct transfer tasks", () => {
        expect(lesson.casework.story.length).toBeGreaterThan(90);
        expect(lesson.casework.verdict.length).toBeGreaterThan(50);
        expect(lesson.casework.steps).toHaveLength(3);
        for (const step of lesson.casework.steps) {
          expect(step.question.endsWith("?")).toBe(true);
          expect(step.options).toHaveLength(3);
          expect(new Set(step.options).size).toBe(3);
          expect(step.explanation.length).toBeGreaterThan(25);
          expect(step.answer).toBeGreaterThanOrEqual(0);
          expect(step.answer).toBeLessThan(step.options.length);
        }
        expect(lesson.casework.steps[0].options).not.toEqual([
          lesson.quiz.answer,
          ...lesson.quiz.wrong,
        ]);
        expect(lesson.casework.steps[0].question).toContain(
          lesson.casework.story.split(/(?<=[.!?])\s+/)[0],
        );
        for (const level of [1, 2] as const) {
          expect(lesson.tasks[level].prompt.length).toBeGreaterThan(40);
          expect(lesson.tasks[level].hints).toHaveLength(2);
          expect(lesson.tasks[level].criteria).toHaveLength(3);
          expect(lesson.tasks[level].model.length).toBeGreaterThan(100);
        }
        expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
        expect(lesson.tasks[1].model).not.toBe(lesson.tasks[2].model);
      });
    });
  }
});
