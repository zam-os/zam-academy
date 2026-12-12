import { describe, expect, it } from "vitest";
import { ALL_LESSONS } from "../src/curriculum";
import { checkTask } from "../src/exercises/checker";
import { createRng } from "../src/exercises/rng";
import type { ExerciseTask } from "../src/model/types";
import { checkLab, checkTasks, checkWriting } from "./contract";

/**
 * The suite of the reference package, one test per lesson so a single lesson
 * can be run on its own:  npx vitest run tests/labs-tasks.test.ts -t "f1-"
 */
describe("Labore", () => {
  for (const lesson of ALL_LESSONS) {
    it(`${lesson.id}: Labor`, () => checkLab(lesson));
  }
});

describe("Aufgaben", () => {
  for (const lesson of ALL_LESSONS) {
    it(`${lesson.id}: Aufgaben`, () => checkTasks(lesson));
  }
});

describe("Schreibweise", () => {
  for (const lesson of ALL_LESSONS) {
    it(`${lesson.id}: Schreibweise`, () => checkWriting(lesson));
  }
});

describe("Exact answers of any size", () => {
  const numberTask = (
    answer: number,
    digits: number,
    tolerances: { tolerance?: number; absTolerance?: number } = {},
  ): ExerciseTask => ({
    prompt: "",
    given: [],
    steps: [],
    fields: [{ kind: "number", label: "x =", answer, unit: "", digits, ...tolerances }],
  });
  const statusOf = (task: ExerciseTask, typed: string) => checkTask(task, [typed]).status;

  it("rejects a neighbouring whole number at any size", () => {
    for (const answer of [999999999, 2999999999, 4000000001, 990000000000]) {
      const task = numberTask(answer, 0);
      expect(statusOf(task, String(answer))).toBe("correct");
      for (const off of [answer - 1, answer + 1, answer - 2, answer + 3])
        expect(statusOf(task, String(off)), String(off)).toBe("wrong");
    }
  });

  it("rejects a neighbouring last digit but accepts floating-point noise", () => {
    expect(statusOf(numberTask(9000000, 6), "9000000,000001")).toBe("wrong");
    expect(statusOf(numberTask(16, 8), "16,00000001")).toBe("wrong");
    const noisy = (0.1 + 0.2) * 1e7;
    expect(noisy).not.toBe(3000000);
    expect(statusOf(numberTask(noisy, 0), "3000000")).toBe("correct");
    expect(statusOf(numberTask(noisy, 0), "3000001")).toBe("wrong");
  });

  it("accepts one third rounded to nine decimal places", () => {
    const task = numberTask(1 / 3, 9);
    expect(statusOf(task, "0,333333333")).toBe("correct");
    expect(statusOf(task, "0.333333333")).toBe("correct");
    expect(statusOf(task, "1/3")).toBe("correct");
    expect(statusOf(task, "0,34")).toBe("wrong");
  });

  it("leaves deliberately tolerant and rounded answers as they are", () => {
    const relative = numberTask(2000000000, 0, { tolerance: 0.01 });
    expect(statusOf(relative, "2020000000")).toBe("correct");
    expect(statusOf(relative, "2030000000")).toBe("wrong");
    const absolute = numberTask(2000000000, 0, { absTolerance: 5 });
    expect(statusOf(absolute, "2000000005")).toBe("correct");
    expect(statusOf(absolute, "2000000006")).toBe("wrong");
    const rounded = numberTask(Math.sqrt(52), 1);
    expect(statusOf(rounded, "7,2")).toBe("correct");
    expect(statusOf(rounded, "7,3")).toBe("wrong");
    const largeRounded = numberTask(1234567.5678, 2);
    expect(statusOf(largeRounded, "1234567,57")).toBe("correct");
    expect(statusOf(largeRounded, "1240000")).toBe("correct");
    expect(statusOf(largeRounded, "1300000")).toBe("wrong");
  });
});

describe("Modelling a sloping ramp", () => {
  it("uses the plane normal at level 1 and separates both distances at level 2", () => {
    const lesson = ALL_LESSONS.find(({ id }) => id === "r7-modellierung-raum")!;
    const seen = new Set<number>();
    for (let seed = 1; seed <= 30; seed++) {
      const tasks = ([1, 2] as const).map((level) =>
        lesson.exercises[0].make(createRng(seed), level),
      );
      const [guided, transfer] = tasks;
      const { slope, x, z } = guided.meta!;
      const [footX, footZ, distance] = guided.fields.map((field) => {
        if (field.kind !== "number") throw new Error("Expected a numeric answer");
        return field.answer;
      });
      const height = z - slope * x;
      seen.add(Math.sign(height));
      expect(footZ).toBeCloseTo(slope * footX);
      expect(footX - x + slope * (footZ - z)).toBeCloseTo(0);
      expect(distance).toBeCloseTo(Math.hypot(footX - x, footZ - z));
      expect(transfer.fields[0]).toMatchObject({ kind: "number", answer: height });
      expect(transfer.fields[1]).toMatchObject({ kind: "number", answer: distance });
      expect(transfer.fields[2]).toMatchObject({
        kind: "choice",
        correctIndex: height > 0 ? 0 : height < 0 ? 1 : 2,
      });
    }
    expect(seen).toEqual(new Set([-1, 0, 1]));
  });
});
