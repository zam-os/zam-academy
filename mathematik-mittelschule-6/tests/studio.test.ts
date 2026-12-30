import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { quizOrder } from "../src/exercises/quiz-order";
import { STUDIO, studioLesson } from "../src/studio/content";
import { building, buildingName } from "../src/studio/buildings";
import { ruleOf } from "../src/studio/lesson";
import { planPage } from "../src/studio/folder";
import { makeTask } from "../src/studio/tasks";
import { starsOf, studioDone, practicePages } from "../src/studio/stars";
import { freshProgress, parseProgress, recordTask } from "../src/storage/progress";
import { parseTrainingDeepLink, trainingBaseUrl } from "../src/zam/zam-link";
import { GOAL_WITNESSES } from "./witnesses";
import html from "../index.html?raw";
import { MOTION_KEY } from "../src/motion";

describe("The seven quays", () => {
  it("binds one building, lesson and harbour page per stop", () => {
    expect(STUDIO.map((row) => row.id)).toEqual(ALL_LESSONS.map((l) => l.id));
    for (const fn of [buildingName, building])
      expect(new Set(STUDIO.map((l) => fn(l.id))).size).toBe(35);
    expect(html).toContain("mathe_ms6_theme");
    expect(MOTION_KEY).toBe("mathe_ms6_motion");
    expect(html).toContain(MOTION_KEY);
    expect(trainingBaseUrl("/", "?lesson=old&level=2&keep=y")).toBe("/?keep=y");
  });
  for (const l of ALL_LESSONS) {
    const { id, lab, quiz } = l;
    it(id + " has a labelled diagram at each stop and keeps its rule", () => {
      const page = studioLesson(id);
      const views = ["0", "1", "2"].map((n) => page.picture.art(n));
      expect(new Set(views).size).toBe(3);
      for (const svg of views) {
        expect(svg).toContain('class="diagram-caption"');
        expect(svg).not.toMatch(/NaN|undefined|Infinity/);
      }
      expect(page.explore.calls).toHaveLength(2);
      expect(new Set(page.explore.captions).size).toBe(3);
      expect(new Set(page.pieces.map((p) => p.text)).size).toBe(3);
      expect(ruleOf(l).length).toBeGreaterThan(5);
      expect(page.orders).toHaveLength(lab.goals.length);
      expect(page.slips).toHaveLength(quiz.options.length - 1);
      expect(new Set(page.orders.map((o) => o.hint)).size).toBe(3);
      expect(practicePages(l)).toEqual([0, 1, 2, 3, 4, 5]);
      expect(page.sample.length).toBeGreaterThan(15);
      for (const goal of lab.goals) {
        const drawing = planPage(l, page, GOAL_WITNESSES[id][goal.id]);
        expect(drawing).toContain(buildingName(id));
        expect(drawing).not.toMatch(/data-handle|NaN|undefined|Infinity/);
      }
      for (const level of [1, 2]) {
        expect(parseTrainingDeepLink("#lesson=" + id + "&level=" + level)).toEqual({
          lessonId: id,
        });
        expect(parseTrainingDeepLink("", "?lesson=" + id + "&level=" + level)).toEqual({
          lessonId: id,
        });
      }
    });
    it(id + " keeps the bonus separate on reload in either order", () => {
      const state = freshProgress();
      state.labGoals[id] = lab.goals.map((g) => g.id);
      state.quizDone.push(id);
      for (const n of [5, 4, 5, 4]) recordTask(state, l, n);
      const copy = parseProgress(JSON.stringify(state));
      expect(starsOf(copy, l)).toEqual([true, false, true]);
      expect(studioDone(copy, l)).toBe(false);
      for (const n of [3, 2, 1]) recordTask(copy, l, n);
      expect(studioDone(copy, l)).toBe(true);
      state.places = [];
      for (const n of [2, 3, 1]) recordTask(state, l, n);
      expect(starsOf(state, l)).toEqual([true, true, false]);
      expect(studioDone(state, l)).toBe(true);
    });
  }
});

describe("Independent prompts", () => {
  it("mixes answer positions and avoids a length cue", () => {
    let longest = 0,
      ties = 0;
    const positions = [0, 0, 0];
    for (const l of ALL_LESSONS) {
      const { correctIndex, options } = l.quiz;
      positions[quizOrder(l).indexOf(correctIndex)]++;
      const other = Math.max(
        ...options.map((o, i) => (i === correctIndex ? 0 : o.length)),
      );
      if (options[correctIndex].length > other) longest++;
      if (options[correctIndex].length === other) ties++;
      expect(new Set(options).size).toBe(options.length);
      expect([...studioLesson(l.id).slips, l.quiz.explanation].join(" ")).not.toMatch(
        /(?:erste|zweite|dritte) (Antwort|Auswahl|Option|Aussage)/i,
      );
    }
    expect(ties + longest).toBeLessThan(ALL_LESSONS.length);
    expect(longest).toBeLessThan(ALL_LESSONS.length / 2);
    expect(Math.min(...positions)).toBeGreaterThan(0);
  });
  it("avoids a length cue in generated multiple choice fields", () => {
    let count = 0;
    let longest = 0;
    for (const lesson of ALL_LESSONS) {
      for (let i = 0; i < 300; i++) {
        const task = makeTask(lesson, (i % 3) + 1, i + 1);
        for (const field of task.fields) {
          if (field.kind !== "choice") continue;
          const { options, correctIndex } = field;
          expect(new Set(options).size).toBe(options.length);
          count++;
          if (
            options.every(
              (option, n) =>
                n === correctIndex || option.length < options[correctIndex].length,
            )
          )
            longest++;
        }
      }
    }
    expect(count).toBeGreaterThan(0);
    expect(longest).toBeLessThan(count / 2);
  });
  // In maths, different operands make a different problem even if the verb
  // is the same. Keep fractions, decimal commas and signs when comparing.
  const plain = (s: string) =>
    s
      .replace(/<\/span><span>/g, "/")
      .replace(/<[^>]+>/g, "")
      .toLowerCase()
      .trim();
  const givens = (s: string) =>
    plain(s)
      .match(/−?\d+(?:,\d+)?/g)
      ?.join("|");
  for (const l of ALL_LESSONS)
    it(l.id + " keeps the quick check out of the three tasks", () => {
      const quiz = plain(l.quiz.question),
        operands = givens(quiz);
      const prompts = new Set<string>();
      for (let seed = 1; seed <= 300; seed++)
        for (const p of [1, 2, 3]) prompts.add(plain(makeTask(l, p, seed).prompt));
      for (const text of prompts) {
        if (text === quiz) throw Error(text);
        if (operands?.includes("|") && givens(text) === operands) {
          // With signed steps the direction is an operand, too. Finding the
          // part and finding the whole are inverse questions.
          if (l.lab.kind === "number-line" && text.includes("rechts")) continue;
          if (l.lab.kind === "part-whole" && text.startsWith("berechne")) continue;
          throw Error(quiz + " repeated in " + text);
        }
        if (l.lab.kind === "circle-ms" && text.includes("durchmesser 10 cm"))
          throw Error(text);
        if (l.lab.kind === "cube-net" && text.includes("oben 2 augen"))
          throw Error(text);
        if (
          l.lab.kind === "oblique" &&
          text.includes("6 cm tief") &&
          !text.includes("16 cm tief")
        )
          throw Error(text);
        if (
          l.lab.kind === "chart" &&
          text.includes("2 volle Fünferbündel und 3".toLowerCase())
        )
          throw Error(text);
      }
      expect(prompts.size).toBeGreaterThan(3);
    });
});
