import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";

import { createRng, seedFrom } from "../src/exercises/rng";
import { makeTask } from "../src/studio/tasks";
import { checkTask } from "../src/exercises/checker";

// Read the operands in the order they appear in each prompt. No generator metadata.
type Solve = (...numbers: number[]) => number | number[];
const solve: Record<string, Solve[]> = {
  share: [(a, b, c) => (a * c) / b, (a, b) => Math.ceil(a / 2 - b)],
  "fraction-bar": [(a, b, c) => (a - b - c) / a, (a, b, c) => (a * (1 - b / c)) / 2],
  mixed: [(a, b, c, d) => a * c + b - d, (a, b) => 15 * (a + b)],
  "part-whole": [(a, b, c) => (a * c) / (c - b), (a, b, c, d) => (c * d * b) / (b - a)],
  expand: [(a, b, c) => (c * a) / (a + b), (a, b, c) => (c * b) / (a + b)],
  "place-value": [
    (a, b, c) => a + (b + c * 10) / 1000,
    (a, b) => (a * 1000 + b) / 1000,
  ],
  "long-division": [
    (a, b) => [b / a, [4, 8].includes(b / a) ? 0 : 1],
    (a, b) => 1000 * (b / 3 - a * b),
  ],
  rounding: [(a, b) => Math.ceil(b / a) * a - b, (a, b) => Math.ceil(a / b) * b - a],
  representations: [
    (a, b, c) => (100 * (a - b - c)) / a,
    (a, b) => 100 - (100 * b) / a,
  ],
  compare: [(a, b, c) => c - a / b, (a, b) => b - a],
  "number-line": [(a, b) => a + (b - a) / 2, (a, b) => 4 * (b - a) + 1],
  "add-fractions": [
    (a, b, c, d, e, f, g) => g - a - b / c - d - e / f,
    (a, b, c, d, e) => (a * e - d) / e - b / c,
  ],
  "mult-fractions": [
    (a, b, c, d, e) => ((a * b) / c) * (1 - d / e),
    (a, b, c, d, e) => (((a * c) / b) * (e - d)) / e,
  ],
  "div-fractions": [
    (a, b, c) => (a * 0.75 * c) / b,
    (a, b, c, d, e) => (((a * b) / c) * e) / d,
  ],
  "decimal-add": [(a, b, c, d) => d - (a + b + c), (a, b, c) => a - b - c],
  "decimal-mult": [
    (a, b, c, _d, _e) => c - Math.round((a * b + 1e-8) * 100) / 100,
    (a, b, c) => a / b - c,
  ],
  "sign-line": [(a, b) => (a + b) / 2, (a, b, c, d) => d - a + b * c],
  laws: [
    (a, b, c, d, e) => a * b + c * d - e,
    (a, b, c, d, e, f) => d * e - f - a * (b - c),
  ],
  recipe: [(a, b, c) => c * (a / 1000 + b), (a, b, c) => (a * b + c) / 60],
  "mirror-triangle": [(a, b) => 2 * (2 * a + b), (a, b) => a - 2 * b],
  "mirror-coords": [
    (a, _b, c, d) => 2 * d - (2 * c - a),
    (_a, b, _c, d, _e, f) => b + d - f,
  ],
  "construct-perp": [(a, b) => a / 2 + b, (a, b) => 2 * (a - b)],
  "construct-bisector": [(a) => a / 4, (a) => (180 - a) / 2],
  "symmetry-axes": [(a, b) => 2 * a + b, (a, b) => 4 * a + b],
  "special-figures": [(a, b) => (a - 2 * b) / 2, (a) => 2 * a - (2 * a) / 4],
  "area-parallelogram": [
    (a, b, c) => [a * b, (a * b) / c],
    (a, b, c) => [a * b, a * b * c],
  ],
  "area-triangle": [
    (a, b, c) => [(a * b) / 2, (a * b * c) / 2],
    (a, b, c) => [(a * b) / 2, (a * b) / c],
  ],
  "area-trapezoid": [
    (a, b, c, d) => [((a + b) * c) / 2, ((a + b) * c * d) / 2],
    (a, b, c) => [(2 * a) / b - c],
  ],
  "area-kite": [
    (a, b, c) => [(a * b) / 2, (a * b) / 200, (a * b * c) / 200],
    (a, b, c) => [a * b, (2 * a * b) / c],
  ],
  "area-polygon": [
    (a, b, c, d, e, f) => {
      const area = ((a * b - c * d) * (100 + f)) / 100;
      return [area, area * e];
    },
    (a, b, c, d, e) => {
      const area = a * b + (a * c) / 2 - d;
      return [area, Math.ceil(area / e)];
    },
  ],
  "surface-net": [
    (a, b, c) => [a * b + 2 * c * (a + b)],
    (a) => [a / 6, Math.sqrt(a / 6)],
  ],
  "unit-cubes": [
    (a, b, c, d) => (a * b * c) / (d * d * d),
    (a, b, _c) => Math.cbrt(b / a),
  ],
  "volume-units": [(a, b, c) => a * 1000 + b - c, (a, b, c) => 1000 * a - b * c],
  "volume-box": [(a, b, c) => (a * b * c) / 40, (a, b) => a ** 3 / b],
  "composite-solid": [
    (a, b, c, d, e, f) => [a * b * c + a * d * e, (a * b * c + a * d * e) / f],
    (a, b, c, d, e, f) => a * b * c - d * e * f,
  ],
  "term-build": [
    (a, b, c, d) => a * d + b - c,
    (a, b, c, d, e) => 2 * a + (d + e - 2 * b) * c,
  ],
  "term-table": [
    (a, b, c, d, e) => d + ((e - c) * (d - b)) / (c - a),
    (_a, b, c) => 4 * (c - b),
  ],
  "term-value": [
    (a, b, c, d) => a - b * c - (a - b * d),
    (a, b, c, d, e) => (a + b + c) * d + 3 * e,
  ],
  "term-equiv": [(a, b) => a * b, (a, b, c, d, e) => (c + d) * e - (a * e + b)],
  "equation-try": [
    (a, b) => (b * 2 - a) / 2,
    (a, b, c, d, e) => 2 * [a, b, c].find((x) => 3 * x + d === e)!,
  ],
  balance: [
    (a, b) => [b - a, Number(!Number.isInteger(b - a))],
    (a, b, c) => c / (b / a),
  ],
  "word-equation": [(a, b, c) => (a + c) / b, (a, b, c, d) => (c + d - a) % b],
  "fill-graph": [(_a, b, c, d, e) => d + ((d - b) * e) / c, (a, b) => (a * b) / 2],
  "proportion-check": [
    (a, b, c, d) => (b / a) * c - d,
    (a, b, c, d) => b - (a * (d - b)) / (c - a),
  ],
  "rule-of-three": [(a, b, c, d) => (b / a) * d - c, (a, b, c, d) => d - (b / a) * c],
  "percent-terms": [
    (a, b, c, d) => 100 * (c / d - a / b),
    (a, b, c) => [100 - b - c, (a * (100 - b - c)) / 100],
  ],
  "percent-calc": [
    (a, b, c) => (a * (100 - b - c)) / 100,
    (a, b) => (b * 100) / a - b,
    (a, b, c) => (100 * (a - b - c)) / a,
  ],
};
describe("Transfer problems", () => {
  for (const lesson of ALL_LESSONS) {
    it(lesson.id + " uses all generators in the row", () => {
      const count = lesson.exercises.length;
      const used = new Set();
      for (const seed of [17, 18]) {
        for (const [index, page] of [1, 2, 3, 4, 5].entries()) {
          const bonus = page > 3;
          const generator =
            lesson.exercises[
              bonus ? (page === 5 ? count - 1 : seed % (count - 1)) : index % count
            ];
          if (bonus) used.add(generator.id);
          const version = bonus ? 2 : 1;
          const rng = createRng(seedFrom(`${lesson.id}:${version}:${seed}`));
          const task = makeTask(lesson, page, seed);
          expect(task.prompt).toBe(generator.make(rng, version).prompt);
          expect(!!task.formulaHint).toBe(!bonus);
        }
      }
      expect(used.size).toBe(count);
    });
    for (const [index, g] of lesson.exercises.entries()) {
      it(lesson.id + "/" + g.id + " solves 300 stories from their text", () => {
        const answers = new Set<string>();
        for (let seed = 1; seed <= 300; seed++) {
          const task = g.make(createRng(seed), 2);
          const numbers = Array.from(
            task.prompt.replaceAll(/\.(?=\d{3})/g, "").matchAll(/−?\d+(?:,\d+)?/g),
            (match) => Number(match[0].replace("−", "-").replace(",", ".")),
          );
          const expected = solve[lesson.lab.kind][index](...numbers);
          const values = [expected].flat();
          expect(task.fields.length, task.prompt).toBe(values.length);
          const input = task.fields.map((field, i) => {
            if (field.kind === "choice") {
              expect(field.correctIndex, task.prompt).toBe(values[i]);
              return String(values[i]);
            }
            const scale = 10 ** (field.digits ?? 4);
            const value = Math.round((values[i] + 1e-10) * scale) / scale;
            expect(field.answer, task.prompt).toBeCloseTo(value, 7);
            return String(value).replace(".", ",");
          });
          expect(checkTask(task, input).status, task.prompt).toBe("correct");
          expect(task.feedbackHint).toBeTruthy();
          answers.add(input.join("/"));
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

it("keeps all generated filling curves physically possible", () => {
  const g = ALL_LESSONS.find((l) => l.lab.kind === "fill-graph")!.exercises[0];
  const pairs = new Set<string>();
  for (let seed = 1; seed <= 300; seed++) {
    const t = g.make(createRng(seed), 2);
    const [minutes, height, interval, next] = t.prompt.match(/\d+/g)!.map(Number);
    const rate = (next - height) / interval;
    expect(rate).toBeGreaterThan(0);
    expect(height - minutes * rate).toBeGreaterThanOrEqual(0);
    pairs.add(minutes + "/" + height);
  }
  expect(pairs.size).toBe(12);
});
it("covers both empty and singleton integer solution sets and both decimal expansions", () => {
  for (const kind of ["balance", "long-division"]) {
    const g = ALL_LESSONS.find((l) => l.lab.kind === kind)!.exercises[0];
    const outcomes = new Set<number>();
    for (let seed = 1; seed <= 100; seed++) {
      const field = g.make(createRng(seed), 2).fields[1];
      if (field.kind === "choice") outcomes.add(field.correctIndex);
    }
    expect(outcomes.size).toBe(2);
  }
});
it("formats the cash calculation consistently down to cents", () => {
  const g = ALL_LESSONS.find((l) => l.lab.kind === "decimal-add")!.exercises[0];
  for (let seed = 1; seed <= 100; seed++) {
    const t = g.make(createRng(seed), 2);
    const amounts = [t.prompt, ...t.steps].join(" ").match(/[\d,]+ €/g)!;
    expect(amounts.length).toBe(7);
    for (const amount of amounts) expect(amount).toMatch(/,\d{2} €/);
  }
});
