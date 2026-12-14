import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { checkExercise, numberMatches, parseNumbers, placesOf } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import { fmt } from "../src/wirtschaft";
import { freshProgress, parseProgress } from "../src/storage/progress";
import { createAttempt, revealAttempt, skipAttempt, submitAttempt } from "../src/exercises/attempt";

const KINDS = [...new Set(LESSONS.flatMap((l) => (l.practice ? [l.practice] : [])))];

describe("answer checking", () => {
  it("accepts German and English notation and rejects a one-cent error", () => {
    for (const value of ["1.234,50 €", "1,234.50", "1234.50", "1 234,50"])
      expect(numberMatches(value, 1234.5)).toBe(true);
    expect(numberMatches("1.500", 1500)).toBe(true);
    expect(numberMatches("−12,50", -12.5)).toBe(true);
    expect(numberMatches("1234,51", 1234.5)).toBe(false);
    expect(numberMatches("0,312", 0.312, 3)).toBe(true);
    expect(numberMatches("1,150 USD", 1.15, 3)).toBe(true);
    for (const invalid of ["", "1,2,3", "NaN", "Infinity", "<script>", "12abc"])
      expect(parseNumbers(invalid)).toEqual([]);
  });
});

describe("generated tasks", () => {
  it("covers 38 exercise families", () => {
    expect(KINDS).toHaveLength(38);
  });
  it("creates solvable, exact tasks across 80 seeds per level and family", () => {
    for (const kind of KINDS)
      for (const level of [1, 2] as const)
        for (let seed = 1; seed <= 80; seed++) {
          const task = makeExercise(kind, createRng(seed), level);
          expect(task.prompt.length, `${kind}/${level}/${seed}`).toBeGreaterThan(20);
          expect(task.hint.length).toBeGreaterThan(10);
          expect(task.fields.length).toBeGreaterThan(0);
          const values = task.fields.map((f) => fmt(f.answer, placesOf(f)).replace(/\s/g, ""));
          expect(checkExercise(task, values), `${kind}/${level}/${seed}`).toBe(true);
          const wrong = [String(task.fields[0].answer + 1), ...values.slice(1)];
          expect(checkExercise(task, wrong)).toBe(false);
          expect(task.solution).toContain(task.hint);
          for (const f of task.fields) expect(Number.isFinite(f.answer)).toBe(true);
        }
  });
  it("changes the task between the two levels", () => {
    for (const kind of KINDS) {
      const a = makeExercise(kind, createRng(7), 1);
      const b = makeExercise(kind, createRng(7), 2);
      const differs =
        a.prompt !== b.prompt ||
        a.fields.map((f) => f.label).join() !== b.fields.map((f) => f.label).join();
      expect(differs, `${kind} levels must differ`).toBe(true);
    }
  });
  it("never counts a shown answer or a repeated submit twice", () => {
    const p = freshProgress();
    const lesson = LESSONS.find((l) => l.practice === "breakeven");
    if (!lesson) throw new Error("Anker der Rechenlektion fehlt");
    const a = createAttempt(p, lesson, 1);
    revealAttempt(p, a);
    expect(submitAttempt(p, a, a.task.fields.map((f) => String(f.answer)))).toBe(false);
    expect(p.solved[a.key] ?? 0).toBe(0);
    const recovered = parseProgress(JSON.stringify(p));
    expect(recovered.serial[a.key]).toBe(1);
    const next = createAttempt(recovered, lesson, 1);
    expect(next.task).not.toEqual(a.task);
    expect(
      submitAttempt(
        recovered,
        next,
        next.task.fields.map((f) => fmt(f.answer, placesOf(f)).replace(/\s/g, "")),
      ),
    ).toBe(true);
    expect(submitAttempt(recovered, next, next.task.fields.map((f) => String(f.answer)))).toBe(false);
    expect(recovered.solved[next.key]).toBe(1);
    skipAttempt(recovered, next);
    expect(recovered.serial[next.key]).toBe(2);
  });
  it("keeps generator hints, quintile order, dividend cap, DB II sign and Ricardo advantage exact across 200 seeds", () => {
    for (let seed = 1; seed <= 200; seed++) {
      const lager1 = makeExercise("lager", createRng(seed), 1);
      expect(lager1.hint).toContain("(Durchschnitt · 360) / Verbrauch");
      const bestell2 = makeExercise("bestellmenge", createRng(seed), 2);
      expect(bestell2.hint).toContain("(Lagerhaltungssatz / 100)");
      const abw2 = makeExercise("abweichung", createRng(seed), 2);
      expect(abw2.hint).toContain("(Zuschlagssatz / 100)");

      const vert2 = makeExercise("verteilung", createRng(seed), 2);
      const qMatch = vert2.prompt.match(/(\d+) Prozent, (\d+) Prozent, (\d+) Prozent, (\d+) Prozent und (\d+) Prozent/);
      expect(qMatch).not.toBeNull();
      if (qMatch) {
        const qs = qMatch.slice(1).map(Number);
        expect(qs.reduce((a, b) => a + b, 0)).toBe(100);
        for (let i = 1; i < qs.length; i++) expect(qs[i]).toBeGreaterThan(qs[i - 1]);
        expect(vert2.fields[0].answer).toBe(qs[0] + qs[1] + qs[2]);
      }

      const erg2 = makeExercise("ergebnisverwendung", createRng(seed), 2);
      expect(erg2.fields[0].answer).toBeGreaterThanOrEqual(0);
      expect(erg2.solution).toContain("Gewinnvortrag neu");

      const mdb2 = makeExercise("mehrstufigdb", createRng(seed), 2);
      expect(mdb2.fields[0].answer).toBeLessThan(0);
      const aMatch = mdb2.prompt.match(/Produkt A erzielt bei (\d+) Stück \(p = ([\d.,]+) Euro, kv = ([\d.,]+) Euro\) und ([\d.,]+) Euro/);
      expect(aMatch).not.toBeNull();
      if (aMatch) {
        const parseDe = (s: string) => Number(s.replace(/\./g, "").replace(",", "."));
        const db2A = Number(aMatch[1]) * (parseDe(aMatch[2]) - parseDe(aMatch[3])) - parseDe(aMatch[4]);
        expect(db2A).toBeGreaterThan(0);
      }

      const ric2 = makeExercise("kostenvorteile", createRng(seed), 2);
      expect(ric2.prompt).toContain("je die Hälfte");
      const nums = ric2.prompt.match(/Land A \((\d+) Std\. Maschine, (\d+) Std\. Stoff\), Land B \((\d+) Std\. Maschine, (\d+) Std\. Stoff\)/);
      expect(nums).not.toBeNull();
      if (nums) {
        const [a1, a2, b1, b2] = nums.slice(1).map(Number);
        expect(b2 / b1).toBeLessThan(a2 / a1);
      }
    }
  });
});
