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
import { labView } from "../src/lab/visuals";
import { computeReadouts, defaultLabValues } from "../src/lab/engine";
import { GOAL_WITNESSES } from "./witnesses";
import html from "../index.html?raw";
import { MOTION_KEY } from "../src/motion";

describe("The three districts", () => {
  it("binds one building, lesson and atlas page per stop", () => {
    expect(STUDIO.map((row) => row.id)).toEqual(ALL_LESSONS.map((l) => l.id));
    for (const fn of [buildingName, building])
      expect(new Set(STUDIO.map((l) => fn(l.id))).size).toBe(47);
    expect(html).toContain("mathe_gy6_theme");
    expect(MOTION_KEY).toBe("mathe_gy6_motion");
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

describe("Workshop boundaries", () => {
  it("shows another whole for an improper fraction and uses the same scale on both rows", () => {
    const view = labView("compare-groesse");
    const diagram = view.render({ n1: 3, d1: 2, n2: 1, d2: 2 }, {});
    expect(diagram.match(/class="lab-shape"/g)).toHaveLength(3);
    expect(diagram.match(/class="lab-shape-2"/g)).toHaveLength(1);
    expect(diagram.match(/class="lab-ghost"/g)).toHaveLength(4);
  });
  it("checks hundredths when deciding whether a decimal is greater than five", () => {
    const lab = ALL_LESSONS.find((l) => l.id === "dz-1-stellen")!.lab;
    for (const hundredths of [0, 1]) {
      const v = { ones: 5, tenths: 0, hundredths };
      expect(lab.goals[2].check(v, computeReadouts(lab, v))).toBe(hundredths > 0);
    }
  });
  it("switches between a number line and an area for the same two tenths", () => {
    const l = ALL_LESSONS.find((l) => l.id === "vb-5-sachaufgaben")!;
    const values = { ...defaultLabValues(l.lab), a10: 7, b10: 20 };
    const view = labView(l.lab.kind);
    const images = [0, 1, 2].map((n) =>
      view.render(values, computeReadouts(l.lab, values), n),
    );
    expect(images[0]).toContain("0,7 + 2 = 2,7");
    expect(images[1]).toContain("0,7 · 2 = 1,4");
    expect(images[2]).toContain("0,7 − 2 = −1,3");
  });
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
    console.info("Quick checks", { longest, ties, positions });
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
    console.info("Guided choice fields", { longest, count });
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
      for (let seed = 1; seed <= 600; seed++)
        for (const p of [1, 2, 3]) prompts.add(plain(makeTask(l, p, seed).prompt));
      for (const text of prompts) {
        if (text === quiz) throw Error(text);
        if (operands && givens(text) === operands) {
          throw Error(quiz + " repeated in " + text);
        }
      }
      expect(prompts.size).toBeGreaterThan(3);
    });
});

describe("Worked examples", () => {
  it("writes the exact ninth and only adds a fraction when it simplifies", () => {
    const lesson = ALL_LESSONS.find((l) => l.id === "dz-5-umwandeln")!;
    const seen = new Set<number>();
    for (let seed = 1; seed <= 100; seed++) {
      const problem = makeTask(lesson, 2, seed);
      const digit = Number(problem.prompt.match(/0,(\d)/)?.[1]);
      const reduced: Record<number, string> = { 3: "1/3", 6: "2/3", 9: "1" };
      const last = reduced[digit] ? " = " + reduced[digit] : "";
      expect(problem.steps[0]).toBe(
        `0,${String(digit).repeat(3)}… = ${digit}/9${last}.`,
      );
      seen.add(digit);
    }
    expect(seen).toEqual(new Set([1, 3, 4, 5, 6, 7, 8, 9]));
  });

  it("keeps euro units out of pure arithmetic", () => {
    for (const lesson of ALL_LESSONS) {
      for (const page of [1, 2, 3]) {
        const problem = makeTask(lesson, page, page);
        if (!/€|Euro/.test(problem.prompt)) {
          expect(problem.steps.join(" "), lesson.id).not.toContain("€");
          expect(
            problem.fields.some((f) => f.kind === "number" && f.unit === "€"),
            lesson.id,
          ).toBe(false);
        }
      }
    }
  });

  it("can solve all three cropped charts from their visible ticks and column heights", () => {
    const lesson = ALL_LESSONS.find((l) => l.id === "da-3-manipulation")!;
    for (let seed = 1; seed <= 60; seed++) {
      for (const page of [1, 2, 3]) {
        const { prompt, fields } = makeTask(lesson, page, seed);
        const ticks = Array.from(prompt.matchAll(/<text [^>]+>(\d+)<\/text>/g), (m) =>
          Number(m[1]),
        );
        expect(ticks[0]).toBeGreaterThan(0);
        const [first, second] = Array.from(
          prompt.matchAll(/<rect [^>]+height="(\d+)"/g),
          (m) => Number(m[1]),
        );
        const ratio = second / first;
        const a = ticks[1],
          b = ticks[ratio];
        expect(prompt).toContain(`A hat ${a} Stimmen, B hat ${b} Stimmen.`);
        expect(ratio).toBeGreaterThan(b / a);
        expect(fields.map((f) => f.kind === "number" && f.answer)).toEqual(
          page === 2 ? [(100 * (b - a)) / a] : [ratio, b - a],
        );
      }
    }
  });
});
