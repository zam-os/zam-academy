import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { createAttempt, revealAttempt, skipAttempt, submitAttempt } from "../src/exercises/attempt";
import { checkExercise, numberMatches, parseNumbers, placesOf } from "../src/exercises/checker";
import { makeExercise, PRACTICE_KINDS } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import { freshProgress, parseProgress } from "../src/storage/progress";
import { fmt } from "../src/wirtschaft";

const typed = (task: ReturnType<typeof makeExercise>) => task.fields.map((f) => fmt(f.answer, placesOf(f)).replace(/\s/g, ""));
/** Generated text as a check sees it: German number words back to numbers. */
const numbers = (s: string) => [...s.matchAll(/−?\d[\d.]*(?:,\d+)?/g)].map((m) => Number(m[0].replaceAll(".", "").replace(",", ".").replace("−", "-")));

describe("answer checking", () => {
  it("accepts German and English notation with units and rejects a wrong hundredth", () => {
    for (const v of ["1.234,50 €", "1,234.50", "1234.50", "1 234,50"]) expect(numberMatches(v, 1234.5)).toBe(true);
    for (const v of ["12 T€", "12 Stück", "12 %", "12 Jahre", "12 Mrd. €", "12 Euro/Std.", "12 t", "12 kWh"]) expect(numberMatches(v, 12), v).toBe(true);
    expect(numberMatches("1.500", 1500)).toBe(true);
    expect(numberMatches("−12,50", -12.5)).toBe(true);
    expect(numberMatches("1234,51", 1234.5)).toBe(false);
    expect(numberMatches("0,849", 0.849, 3)).toBe(true);
    for (const bad of ["", "1,2,3", "NaN", "Infinity", "<script>", "12abc"]) expect(parseNumbers(bad)).toEqual([]);
  });
});

describe("generated tasks", () => {
  it("cover every practice key of the lessons and nothing else", () => {
    expect([...new Set(LESSONS.flatMap((l) => (l.practice ? [l.practice] : [])))].sort()).toEqual([...PRACTICE_KINDS].sort());
    expect(PRACTICE_KINDS).toHaveLength(32);
  });
  for (const kind of PRACTICE_KINDS)
    for (const level of [1, 2] as const)
      it(`${kind}, level ${level}: 80 solvable tasks in German notation`, () => {
        for (let seed = 1; seed <= 80; seed++) {
          const task = makeExercise(kind, createRng(seed), level);
          const text = [task.prompt, task.hint, task.solution, ...task.fields.map((f) => f.label)].join(" ");
          expect(text, `${seed}`).not.toMatch(/NaN|undefined|Infinity|null|\[object/);
          expect(text, "ASCII minus").not.toMatch(/(^|\s)-\s?\d/);
          expect(text, "decimal point").not.toMatch(/\d\.\d{1,2}(?!\d)/);
          expect(text, "sign clash").not.toMatch(/[+−·] −|  /);
          expect(task.prompt.length).toBeGreaterThan(60);
          expect(task.solution.startsWith(task.hint)).toBe(true);
          for (const f of task.fields) expect(Number.isFinite(f.answer), f.label).toBe(true);
          expect(checkExercise(task, typed(task)), `${seed}: ${JSON.stringify(task.fields)}`).toBe(true);
          expect(checkExercise(task, typed(task).map((v) => v.replace(/\./g, "").replace(",", ".")))).toBe(true);
          expect(checkExercise(task, [String(task.fields[0].answer + 1), ...typed(task).slice(1)])).toBe(false);
          // Every answer is spelled out in the worked solution.
          const shown = numbers(task.solution);
          for (const f of task.fields)
            expect(shown.some((n) => Math.abs(Math.abs(n) - Math.abs(f.answer)) < 0.0051), `${seed} ${f.label} ${f.answer} in: ${task.solution}`).toBe(true);
        }
      });
  it("change the task between the two levels", () => {
    for (const kind of PRACTICE_KINDS) {
      const [a, b] = [1, 2].map((l) => makeExercise(kind, createRng(7), l as 1 | 2));
      expect(a.fields.map((f) => f.label).join(), kind).not.toBe(b.fields.map((f) => f.label).join());
    }
  });
  it("keeps verdict sentences away from rounding borders", () => {
    for (let seed = 1; seed <= 300; seed++) {
      const b = makeExercise("bilanz", createRng(seed), 2);
      expect(b.solution.includes("nicht erfüllt")).toBe(b.fields[0].answer < 100);
      const k = makeExercise("kapitalwert", createRng(seed), 2);
      expect(k.solution.includes("nicht vorteilhaft")).toBe(k.fields[1].answer < 0);
      const lev = makeExercise("leverage", createRng(seed), 2);
      expect(lev.fields[1].answer).toBeLessThan(0);
      const ap = makeExercise("anpassung", createRng(seed), 1);
      expect(ap.fields[0].answer).toBeGreaterThan(0);
    }
  });
  it("never counts a shown answer or a repeated submit twice", () => {
    const p = freshProgress();
    const lesson = LESSONS.find((l) => l.practice === "kapitalwert");
    if (!lesson) throw new Error("Anker der Rechenlektion fehlt");
    const a = createAttempt(p, lesson, 1);
    revealAttempt(p, a);
    expect(submitAttempt(p, a, typed(a.task))).toBe(false);
    expect(p.solved[a.key] ?? 0).toBe(0);
    const recovered = parseProgress(JSON.stringify(p));
    const next = createAttempt(recovered, lesson, 1);
    expect(next.task).not.toEqual(a.task);
    expect(submitAttempt(recovered, next, typed(next.task))).toBe(true);
    expect(submitAttempt(recovered, next, typed(next.task))).toBe(false);
    expect(recovered.solved[next.key]).toBe(1);
    skipAttempt(recovered, next);
    expect(recovered.serial[next.key]).toBe(2);
  });
});
