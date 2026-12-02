import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { checkExercise } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import { fmt } from "../src/format";
import { clampState, goalsReached, initialState } from "../src/labs/engine";
import { chartData } from "../src/labs/models";
import { goalsOf, LABS } from "../src/labs/registry";

describe("interactive models", () => {
  for (const lab of Object.values(LABS)) {
    it(`${lab.kind}: starts with open goals and all have reachable witnesses`, () => {
      expect(goalsReached(lab, initialState(lab))).toEqual([]);
      expect(
        LESSONS.filter((lesson) => lesson.lab === lab.kind)
          .flatMap(goalsOf)
          .map((goal) => goal.id)
          .sort(),
      ).toEqual(lab.goals.map((goal) => goal.id).sort());
      for (const goal of lab.goals) {
        expect(lab.witness[goal.id]).toBeDefined();
        const raw = { ...initialState(lab), ...lab.witness[goal.id] };
        expect(clampState(lab, raw)).toEqual(raw);
        expect(goalsReached(lab, raw)).toContain(goal.id);
      }
    });

    it(`${lab.kind}: renders the control ranges with finite output`, () => {
      const axes = [
        ...lab.sliders.map(({ key, min, max, value }) => ({
          key,
          values: [...new Set([min, value, max])],
        })),
        ...lab.selects.map(({ key, options }) => ({ key, values: options.map(({ value }) => value) })),
      ];
      const samples = axes.reduce<Array<Record<string, number>>>(
        (states, { key, values }) =>
          states.flatMap((state) => values.map((value) => ({ ...state, [key]: value }))),
        [{}],
      );
      for (const sample of samples) {
        const view = lab.view(clampState(lab, sample));
        expect(view.figure + view.note + JSON.stringify(view.readouts)).not.toMatch(
          /NaN|Infinity|undefined/,
        );
      }
    });
  }

  it("balances all four movements and applies the correct amount", () => {
    for (let amount = 20; amount <= 140; amount += 20) {
      for (const [index, sum] of [1000, 1000, 1000, 1000 + amount, 1000 - amount].entries()) {
        const view = LABS.bilanz.view({ vorgang: index, betrag: amount });
        expect(view.figure.split(`<strong>${fmt(sum)} €</strong>`).length - 1).toBe(2);
      }
    }
  });

  it("explains changes to the balance sheet total separately from equality of its sides", () => {
    const notes = [0, 1, 2, 3, 4].map((vorgang) => LABS.bilanz.view({ vorgang, betrag: 100 }).note);
    expect(notes.every((note) => note.includes("Aktiva und Passiva haben dieselbe Summe."))).toBe(true);
    expect(notes[1]).toContain("Die Bilanzsumme bleibt unverändert.");
    expect(notes[2]).toContain("Die Bilanzsumme bleibt unverändert.");
    expect(notes[3]).toContain(`steigt die Bilanzsumme um 100 € auf ${fmt(1100)} €`);
    expect(notes[4]).toContain(`sinkt die Bilanzsumme um 100 € auf ${fmt(900)} €`);
  });

  it("exports the plotted data without changing annual results", () => {
    const view = LABS.diagramm.view({ ansicht: 1, jahr: 1 });
    const data = decodeURIComponent(
      view.figure.match(/data:text\/csv;charset=utf-8,([^"]+)/)?.[1] ?? "",
    );
    expect(data.split("\r\n").slice(1)).toEqual([
      "1;1000;880;120",
      "2;1400;1200;200",
      "3;1800;1440;360",
    ]);
    expect(chartData.map((year) => year.revenue - year.expenses)).toEqual([120, 200, 360]);
  });
});

describe("generated exercises", () => {
  for (const lesson of LESSONS) {
    const kind = lesson.practice;
    if (!kind) continue;
    it(`${kind}: 80 seeds per level accept correctly rounded answers in both formats`, () => {
      const prompts = new Set<string>();
      for (let seed = 1; seed <= 80; seed++) {
        const tasks = ([1, 2] as const).map((level) => makeExercise(kind, createRng(seed), level));
        expect(tasks[0].prompt).not.toBe(tasks[1].prompt);
        for (const task of tasks) {
          expect(task.hint).not.toBe("");
          expect(task.prompt + task.hint + task.solution).not.toMatch(
            /\d\s*-\s*\d|NaN|Infinity|undefined/,
          );
          expect(task.fields.length).toBeGreaterThanOrEqual(2);
          expect(task.fields.every((field) => Number.isFinite(field.answer))).toBe(true);
          expect(
            checkExercise(
              task,
              task.fields.map((field) => field.answer.toFixed(2)),
            ),
          ).toBe(true);
          expect(
            checkExercise(
              task,
              task.fields.map((field) => field.answer.toFixed(2).replace(".", ",")),
            ),
          ).toBe(true);
          expect(
            checkExercise(
              task,
              task.fields.map((field) => (field.answer + 1).toFixed(2)),
            ),
          ).toBe(false);
          prompts.add(task.prompt);
        }
      }
      expect(prompts.size).toBeGreaterThan(80);
    });
  }
});
