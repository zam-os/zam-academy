import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { fmt } from "../src/exercises/format";
import { createRng, seedFrom } from "../src/exercises/rng";
import { makeTask } from "../src/studio/tasks";
import { checkTask } from "../src/exercises/checker";

// Read the operands in the order they appear in each prompt. No generator metadata.
type Solve = (...numbers: number[]) => number;
const solve: Record<string, [Solve, Solve]> = {
  "fraction-bar": [(a, b, c) => (a - b - c) / a, (a, b, c) => (a * (1 - b / c)) / 2],
  mixed: [(a, b, c, d) => a * c + b - d, (a, b) => 15 * (a + b)],
  "part-whole": [(a, b, c) => (a * c) / (c - b), (a, b, c, d) => (c * d * b) / (b - a)],
  expand: [(a, b, c) => (c * a) / (a + b), (a, b, c) => (c * b) / (a + b)],
  "place-value": [
    (a, b, c) => a + (b + c * 10) / 1000,
    (a, b) => (a * 1000 + b) / 1000,
  ],
  representations: [
    (a, b, c) => (100 * (a - b - c)) / a,
    (a, b) => 100 - (100 * b) / a,
  ],
  "add-fractions": [
    (a, b, c, d, e, f, g) => g - a - b / c - d - e / f,
    (a, b, c, d, e) => (a * e - d) / e - b / c,
  ],
  "mult-fractions": [
    (a, b, c, d, e) => ((a * b) / c) * (1 - d / e),
    (a, b, c, d, e) => (((a * c) / b) * (e - d)) / e,
  ],
  "decimal-mult": [
    (a, b, c, _d, _e) => c - Math.round((a * b + 1e-8) * 100) / 100,
    (a, b, c) => a / b - c,
  ],
  recipe: [(a, b, c) => c * (a / 1000 + b), (a, b, c) => (a * b + c) / 60],
  "decimal-add": [(a, b, c, d) => d - (a + b + c), (a, b, c) => a - b - c],
  "divide-natural": [
    (a, b, c) => (a * 1000) / b / c,
    (a, b, c) => (1000 * a) / (2 * b * c),
  ],
  order: [
    (a, b, c, d) => a + b * c - d,
    (a, b, c, _d, _e) => Math.round(((a + b) * c + 1e-8) * 100) / 100,
  ],
  compare: [(a, b, c) => c - a / b, (a, b) => b - a],
  "number-line": [(a, b) => a + (b - a) / 2, (a, b) => 4 * (b - a) + 1],
  "rational-change": [(a, b, c) => c + b - a, (a, b, c) => c + b - a],
  "repeated-change": [(a, b, c) => c - a * b, (a, b, c) => (c - b) / a],
  "quad-types": [(a, b) => a / 2 - b, (a, b) => (b - 2 * a) / 2],
  "circle-ms": [(a, b) => a + 2 * b, (a, b) => a / 2 - b],
  coords: [(a, b, c, d) => (c - a) * (d - b), (a, b, c, d) => c - a + b - d],
  solids: [(a, b) => 12 * a + 9 * b, (a, b) => (a - b * 5) / 8],
  "box-net": [(a, b, c) => a / 4 - b - c, (a, b, c) => 2 * a + 2 * b + c],
  oblique: [(a) => (a / 4) * 2, (a, b, c) => 4 * (a + b + c / 2)],
  "cube-net": [(a) => a * (21 - 7), (a, b) => a * (6 * 4 - 2 * 5) * b],
  "surface-net": [
    (a, b, c) => 2 * (a * b + a * c + b * c) - a * b,
    (a) => Math.sqrt(a / 6),
  ],
  "contact-surface": [
    (a, b) => (6 * a - 2 * (a - 1)) * b * b,
    (a, b, c) => 2 * (a - b * c),
  ],
  "unit-cubes": [
    (a, b, c, d) => (a * b * c) / (d * d * d),
    (a, b, _c) => Math.cbrt(b / a),
  ],
  "volume-units": [(a, b, c) => a * 1000 + b - c, (a, b, c) => 1000 * a - b * c],
  "volume-box": [(a, b, c) => (a * b * c) / 40, (a, b) => a ** 3 / b],
  "composite-solid": [
    (a, b, c, d, e, f) => (a * b * c + a * d * e) / f,
    (a, b, c, d, e, f) => a * b * c - d * e * f,
  ],
  "cube-stacks": [
    (a, b, c, d) => Math.min(a, c) + Math.min(b, d),
    (a, b, c, d) => d - a - b - c,
  ],
  chart: [(a, b, c) => (c - a - b) / 2, (a, b, c) => c - 5 * a - b],
  "truncated-axis": [(a, b) => 2 * b - a, (a, b) => b - (a - b)],
  mean: [(a, b) => (3 * a + b) / 4, (a, b, c, d) => 4 * a - b - c - d],
  "inverse-volume": [
    (a, b, c, d) => (10 * (c + d)) / (a * b),
    (a, b, c) => (2 * a) / (b * c) - a / (b * c),
  ],
};
describe("Transfer problems", () => {
  for (const lesson of ALL_LESSONS) {
    it(lesson.id + " uses both generators in the row", () => {
      expect(lesson.exercises.length).toBe(2);
      const seed = 17;
      for (const [index, page] of [1, 2, 3, 4, 5].entries()) {
        const bonus = page > 3;
        const generator = lesson.exercises[bonus ? page - 4 : index % 2];
        const version = bonus ? 2 : 1;
        const rng = createRng(seedFrom(`${lesson.id}:${version}:${seed}`));
        const task = makeTask(lesson, page, seed);
        expect(task.prompt).toBe(generator.make(rng, version).prompt);
        expect(!!task.formulaHint).toBe(!bonus);
      }
    });
    for (const [index, g] of lesson.exercises.entries()) {
      it(lesson.id + "/" + g.id + " solves 300 stories from their text", () => {
        const answers = new Set<number>();
        for (let seed = 1; seed <= 300; seed++) {
          const task = g.make(createRng(seed), 2);
          const numbers = Array.from(
            task.prompt.replaceAll(/\.(?=\d{3})/g, "").matchAll(/−?\d+(?:,\d+)?/g),
            (match) => Number(match[0].replace("−", "-").replace(",", ".")),
          );
          const expected = solve[lesson.lab.kind][index](...numbers);
          const field = task.fields[0];
          if (field.kind !== "number") throw Error(task.prompt);
          expect(field.answer, task.prompt).toBeCloseTo(expected, 7);
          expect(checkTask(task, [String(field.answer).replace(".", ",")]).status).toBe(
            "correct",
          );
          expect(task.steps.at(-1)).toContain(fmt(field.answer, 4));
          expect(task.feedbackHint).toBeTruthy();
          answers.add(field.answer);
        }
        expect(answers.size).toBeGreaterThan(1);
      });
    }
  }
});

it("explains the carry for ten hundredths in the place value bonus", () => {
  const lesson = ALL_LESSONS.find((l) => l.lab.kind === "place-value")!;
  const branches = new Set<boolean>();
  for (let seed = 1; seed <= 400; seed++) {
    const task = makeTask(lesson, 4, seed);
    const carry = task.prompt.includes("10 Hundertstel");
    expect(task.feedbackHint).toContain(
      carry ? "zu einem Zehntel" : "Zehntelstelle bleibt 0",
    );
    branches.add(carry);
  }
  expect(branches.size).toBe(2);
});
