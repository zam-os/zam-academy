import { describe, expect, it } from "vitest";
import { findLessonById } from "../src/curriculum";
import { checkTask } from "../src/exercises/checker";
import { createRng, seedFrom } from "../src/exercises/rng";

/**
 * Seeds the reviewer named (app seeds `<lesson>:<level>:<counter>`), where the
 * earlier generators accepted a value that was not a solution of the task.
 */
function taskAt(lessonId: string, level: 1 | 2, counter: number, variant = 0) {
  const lesson = findLessonById(lessonId)!.lesson;
  const task = lesson.exercises[variant].make(
    createRng(seedFrom(`${lessonId}:${level}:${counter}`)),
    level,
  );
  return { lesson, task };
}

function answerText(task: ReturnType<typeof taskAt>["task"]): string[] {
  return task.fields.map((field) => {
    if (field.kind === "choice") return String(field.correctIndex);
    const factor = 10 ** field.digits;
    const fixed = (Math.round(field.answer * factor) / factor).toFixed(field.digits);
    return fixed.replace(".", ",").replace("-", "−");
  });
}

describe("Regressions from review #364", () => {
  it("t7 partial fractions: numerator is m·x − n and both coefficients match", () => {
    const { task } = taskAt("t7-substitution-partialbruch", 2, 1);
    expect(task.given[0]).toBe("(4x − 13)/((x − 3)(x − 4))");
    expect(task.meta).toMatchObject({ A: 1, B: 3, r1: 3, r2: 4 });
    expect(task.fields.map((f) => (f.kind === "number" ? f.answer : f.correctIndex))).toEqual([1, 3]);
    expect(checkTask(task, answerText(task)).status).toBe("correct");
    // Identity check independently of the generator's fields.
    const x = 0;
    const lhs = (4 * x - 13) / ((x - 3) * (x - 4));
    const rhs = 1 / (x - 3) + 3 / (x - 4);
    expect(lhs).toBeCloseTo(rhs, 12);
    expect(task.steps.join(" ")).toContain("4x − 13 = A(x − 4) + B(x − 3)");
    expect(task.steps.join(" ")).toContain("(−1)/(−1) = 1");
  });

  it("n13 linear combination: x-coordinate uses the x-component 1 of b, also with s = 1", () => {
    const first = taskAt("n13-linearkombination-lage", 1, 1);
    expect(first.task.given).toEqual(["a→ = (3; 2; 0)", "b→ = (1; 2; 0)", "c→ = 3·a→ − 2·b→"]);
    expect(first.task.meta).toMatchObject({ r: 3, s: 2, x: 3, y: 2, value: 7 });
    expect(first.task.fields[0]).toMatchObject({ kind: "number", answer: 7 });
    expect(checkTask(first.task, answerText(first.task)).status).toBe("correct");
    expect(first.task.steps.join(" ")).toContain("9 − 2 = <strong>7</strong>");
    const withOne = taskAt("n13-linearkombination-lage", 1, 2);
    expect(withOne.task.given[2]).toBe("c→ = 4·a→ − 1·b→");
    expect(withOne.task.meta).toMatchObject({ r: 4, s: 1, x: 1, y: 4, value: 3 });
    expect(withOne.task.fields[0]).toMatchObject({ kind: "number", answer: 3 });
    expect(withOne.task.steps.join(" ")).toContain("4 − 1 = <strong>3</strong>");
  });

  it("n2 polynomial division: shown remainder uses the divisor x + c, not baseC", () => {
    const { task } = taskAt("n2-definitionsluecken-asymptoten", 2, 2, 1);
    expect(task.given[0]).toBe("f(x) = (5x² + 1)/(x + 2)");
    expect(task.fields.map((f) => (f.kind === "number" ? f.answer : f.correctIndex))).toEqual([5, -10]);
    expect(task.steps.join(" ")).toContain("(5x − 10)(x + 2) + 21");
    expect(task.steps.join(" ")).not.toContain("76");
    expect((5 * 0 - 10) * (0 + 2) + 21).toBe(5 * 0 * 0 + 1);
  });

  it("n17 spatial product: solution text prints the concrete third vector", () => {
    const { task } = taskAt("n17-spatprodukt-parameter", 2, 1);
    expect(task.given).toContain("c→ = (0; 4; 1)");
    expect(task.meta).toMatchObject({ k: 4 });
    expect(task.fields[0]).toMatchObject({ kind: "number", answer: 4 });
    expect(task.steps.join(" ")).toContain("(1; 1; 0) × (0; 4; 1) = (1; −1; 4)");
    expect(task.steps.join(" ")).not.toMatch(/factor/i);
  });

  it("t13 intersection: the asked value is not already in the given data", () => {
    const { task } = taskAt("t13-zufallsexperiment-ereignisse", 1, 1);
    expect(task.given).toEqual(["|A| = 3", "|B| = 2", "|A ∪ B| = 3"]);
    expect(task.fields[0]).toMatchObject({ kind: "number", answer: 2 });
    expect(task.given.join(" ")).not.toContain("|A ∩ B|");
  });

  it("n6 zero of the logarithm uses the shown parameters and varies", () => {
    const first = taskAt("n6-ln-eigenschaften-parameter", 2, 1);
    const second = taskAt("n6-ln-eigenschaften-parameter", 2, 2);
    expect(first.task.fields[0]).toMatchObject({ kind: "number", answer: Math.exp(-1) / 2 });
    expect(second.task.fields[0]).toMatchObject({ kind: "number", answer: Math.exp(-1 / 3) });
    expect(first.task.given[0]).toBe("f(x) = 2·ln(2x) + 2");
  });
});
