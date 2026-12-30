import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";

import { createRng, seedFrom } from "../src/exercises/rng";
import { makeTask } from "../src/studio/tasks";
import { checkTask } from "../src/exercises/checker";

// Read the operands in the order they appear in each prompt. No generator metadata.
type Solve = (...numbers: number[]) => number | number[];
const solve: Record<string, Solve[]> = {
  "share-anteile": [(a, b, c) => (a - b - c) / a, (a, b, c) => (a * (1 - b / c)) / 2],
  "share-ganzes": [
    (a, b, c) => (a * c) / (c - b),
    (a, b, c, d) => (c * d * b) / (b - a),
  ],
  "share-erweitern": [(a, b, c) => (c * a) / (a + b), (a, b, c) => (c * b) / (a + b)],
  "compare-groesse": [
    (a, b, c, d, e) => c * (d / e - a / b),
    (a, b, c, d, e) => e / (a / b - c / d),
  ],
  "percent-schreibweise": [
    (a, b, c) => (100 * (a - b - c)) / a,
    (a, b) => 100 - (100 * b) / a,
  ],
  "ray-rational": [(a, b) => a + (b - a) / 2, (a, b) => 4 * (b - a) + 1],
  "digits-stellen": [
    (a, b, c) => a + (b + c * 10) / 1000,
    (a, b) => (a * 1000 + b) / 1000,
  ],
  "round-dezimal": [
    (a, b) => Math.ceil(b / a) * a - b,
    (a, b) => Math.ceil(a / b) * b - a,
  ],
  "share-vorstellung": [(a, b, c) => (a * c) / b, (a, b) => Math.ceil(a / 2 - b)],
  "share-endlich": [
    (a, b) => [b / a, [4, 8].includes(b / a) ? 0 : 1],
    (a, b) => 1000 * (b / 3 - a * b),
  ],
  "tenth-umwandeln": [
    (a, b) => (Math.floor(10 * a) * b) / 9,
    (a, b) => 1000 * b * (a - 2 / 3),
  ],
  "sum-gleichnamig": [(a, b, c) => b - a - c, (a, _b, c, _d, e) => e + c - a],
  "compare-ungleich": [
    (a, b, c, d, e, f, g) => g - a - b / c - d - e / f,
    (a, b, c, d, e) => (a * e - d) / e - b / c,
  ],
  "mixed-gemischt": [(a, b, c, d) => a * c + b - d, (a, b) => 15 * (a + b)],
  "tenth2-dezimal": [(a, b, c, d) => d - (a + b + c), (a, b, c) => a - b - c],
  "tenth2-vorteile": [(a, b, c, d, e) => e - (a + c / d) - b, (a, b, c) => b + c - a],
  "tenth2-terme": [
    (_a, _b, c, d) => 2 * c * d,
    (a, b, c, d, e, f, g, h) => a * (b - (c - d)) - e * (f - g - h),
  ],
  "compare-mal": [
    (a, b, c, d, e) => ((a * b) / c) * (1 - d / e),
    (a, b, c, d, e) => (((a * c) / b) * (e - d)) / e,
  ],
  "compare-div": [
    (a, b, c) => (a * 0.75 * c) / b,
    (a, b, c, d, e) => (((a * b) / c) * e) / d,
  ],
  "tenth2-dezimal-mal": [
    (a, b, c, _d, _e) => c - Math.round((a * b + 1e-8) * 100) / 100,
    (a, b, c) => a / b - c,
  ],
  "power-potenz": [(a) => 2 ** 4 * a, (a, b, c, d) => d - a * b ** c * 1000],
  "tenth2-mal-vorteil": [
    (a, b, c) => a * b * 4 - c,
    (a, b, c) => Math.floor((a * b * c) / 100),
  ],
  "tenth2-struktur": [
    (a, b, c, d) => a + b * c - d,
    (a, b, c, _d, _e) => Math.round(((a + b) * c + 1e-8) * 100) / 100,
  ],
  "tenth2-kopf": [(a, b, c, d) => d - (a * b + c), (a, b) => (b - a) / 2],
  "dist-gesetz": [
    (a, b, c, d, e) => a * b + c * d - e,
    (a, b, c, d, e, f) => d * e - f - a * (b - c),
  ],
  "compare-anteil": [
    (a, b, c, d, e) => c * (1 - a / b + ((a / b) * d) / e),
    (a) => (a / (0.25 * 0.5)) * 0.75,
  ],
  "tenth2-sach": [
    (a, b, c, d) => ((a * b) / c) * (1 - d / 100),
    (a, b, c, d) => (((d * 100) / c) * b) / a,
  ],
  "para-herleitung": [(a, b) => (2 * a) / b - a / b, (a, b) => (a * b) / (b / 2)],
  "tri-herleitung": [(a, b) => (2 * a) / b, (a, b, c, d) => a * b - (3 * c * d) / 2],
  "trap-herleitung": [
    (a, b, c) => (2 * a) / b - c,
    (a, b, c, d) => (2 * c * d) / (a + b),
  ],
  "para-anwenden": [(a, b, c, d) => a * b - (c * d) / 2, (a, b, c) => c - a * b],
  "tri-vergleich": [
    (a, b, c) => b * c - (a * b) / 2,
    (a, b, c, d, e) => (a * b - c * d) / e,
  ],
  "box-oberflaeche": [
    (a, b, c) => 2 * (a * b + a * c + b * c) - a * b,
    (a) => Math.sqrt(a / 6),
  ],
  "box-messen": [
    (a, b, c, d) => (a * b * c) / (d * d * d),
    (a, b, _c) => Math.cbrt(b / a),
  ],
  "box-einheiten": [(a, b, c) => a * 1000 + b - c, (a, b, c) => 1000 * a - b * c],
  "box-quader": [(a, b, c) => (a * b * c) / 40, (a, b) => a ** 3 / b],
  "box-naeherung": [(a, b, c, d) => a * b * c - d, (a, b, c) => (a * b * c) / 2],
  "cut-zerlegen": [(a, b, c, d) => (a - 2 * d) * b * c, (a, b, c) => b / a - c],
  "cut-kopf": [(a, b, c, d, e) => 3 * c * (a * b - d * e), (a, b, c) => (a - b) / c],
  "percent-grund": [
    (a, b, c) => (a * b * c) / 100,
    (a, b, c) => (100 * (a - b - c)) / a,
  ],
  "percent-schluss": [
    (a, b, c) => (a * (100 - b - c)) / 100,
    (a, b) => (b * 100) / a - b,
  ],
  "percent-rabatt": [(a, b) => (a * b) / (100 - a), (a, b) => (a * b) / (100 + a)],
  "percent-text": [(a, b, c, d) => 100 * (c / d - a / b), (a) => 100 * (a / 25 - 1)],
  "bars-haeufig": [(a, b, c) => (c - a - b) / 2, (a, b, c) => c - 5 * a - b],
  "bars-diagramm": [
    (a, b, c) => ((360 - a - b) * c) / 360,
    (a, b, c) => (360 * (a + c)) / b,
  ],
  "bars-trick": [(a, b) => 2 * b - a, (a, b) => b - (a - b)],
  "bars-mittel": [(a, b) => (3 * a + b) / 4, (a, b, c, d) => 4 * a - b - c - d],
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
  const lesson = ALL_LESSONS.find((l) => l.lab.kind === "digits-stellen")!;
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

it("formats the cash calculation consistently down to cents", () => {
  const g = ALL_LESSONS.find((l) => l.lab.kind === "tenth2-dezimal")!.exercises[0];
  for (let seed = 1; seed <= 100; seed++) {
    const t = g.make(createRng(seed), 2);
    const amounts = [t.prompt, ...t.steps].join(" ").match(/[\d,]+ €/g)!;
    expect(amounts.length).toBe(7);
    for (const amount of amounts) expect(amount).toMatch(/,\d{2} €/);
  }
});
