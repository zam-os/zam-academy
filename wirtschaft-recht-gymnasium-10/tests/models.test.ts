import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { checkExercise } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import { fmt } from "../src/format";
import { clampState, goalsReached, initialState } from "../src/labs/engine";
import { accepts, participation } from "../src/labs/behaviour";
import { apparentGrowth } from "../src/labs/companies";
import { juvenileLaw, theft } from "../src/labs/law";
import { demand, elasticOutcome, equilibrium, supply, triangle } from "../src/labs/markets";
import { goalsOf, LABS } from "../src/labs/registry";

describe("interactive models", () => {
  for (const lab of Object.values(LABS)) {
    it(`${lab.kind}: starts with open goals and all have reachable witnesses`, () => {
      expect(goalsReached(lab, initialState(lab))).toEqual([]);
      expect(
        [
          ...new Set(
            LESSONS.filter((lesson) => lesson.lab === lab.kind)
              .flatMap(goalsOf)
              .map((goal) => goal.id),
          ),
        ].sort(),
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

  it("finds the market equilibrium at 22 € and 52 units", () => {
    expect(equilibrium(0, 0)).toEqual({ p: 22, q: 52 });
    expect(demand(22, 0)).toBe(supply(22, 0));
    // More demand raises the equilibrium price; less supply raises it as well.
    expect(equilibrium(1, 0).p).toBeGreaterThan(22);
    expect(equilibrium(0, 2).p).toBeGreaterThan(22);
    expect(equilibrium(2, 0).p).toBeLessThan(22);
  });

  it("checks every element of theft and the age of criminal responsibility", () => {
    const all = { sache: 1, wegnahme: 1, absicht: 1, alter: 1 };
    expect(theft(all)).toMatchObject({ tatbestand: true, strafbar: true });
    for (const key of ["sache", "wegnahme", "absicht"] as const) {
      expect(theft({ ...all, [key]: 0 }).tatbestand).toBe(false);
    }
    expect(theft({ ...all, alter: 0 })).toMatchObject({ tatbestand: true, strafbar: false });
  });

  it("applies the JGG to young people and, depending on development, to young adults", () => {
    const law = (alter: number, entwicklung: number, tat = 0) => juvenileLaw({ alter, entwicklung, tat });
    expect(law(0, 0)).toMatchObject({ jgg: false, responsible: false }); // 13: a child
    expect(law(1, 0)).toMatchObject({ jgg: true, responsible: true }); // 16, mature
    // 16 without the maturity of § 3 JGG: still under the JGG, but not punished.
    expect(law(1, 1)).toMatchObject({ jgg: true, responsible: false });
    expect(law(2, 1)).toMatchObject({ jgg: true, law: "Jugendgerichtsgesetz" }); // 19, § 105 Nr. 1
    expect(law(2, 0).law).toBe("Allgemeines Strafrecht");
    expect(law(2, 0, 2)).toMatchObject({ jgg: true, law: "Jugendgerichtsgesetz" }); // § 105 Nr. 2
    expect(law(3, 1, 2).law).toBe("Allgemeines Strafrecht"); // 23
    const immature = LABS.jgg.view({ alter: 1, entwicklung: 1, tat: 0 });
    expect(immature.figure).not.toContain("Das JGG gilt hier nicht");
    expect(immature.figure).toContain("§ 3 Satz 2 JGG");
    expect(immature.note).not.toContain("Erwachsene");
  });

  it("models elastic and inelastic demand with the right revenue effect", () => {
    const up = (good: number) => elasticOutcome(good, 10);
    expect(up(1).revenue).toBeGreaterThan(up(1).before); // bread, inelastic
    expect(up(0).revenue).toBeLessThan(up(0).before); // cinema, elastic
    expect(elasticOutcome(0, -10).revenue).toBeGreaterThan(elasticOutcome(0, -10).before);
  });

  it("shows the trade-off of the investment triangle", () => {
    const safe = triangle({ tagesgeld: 1000, festgeld: 0, aktien: 0 });
    const risky = triangle({ tagesgeld: 0, festgeld: 0, aktien: 1000 });
    expect(safe.sicherheit).toBeGreaterThan(risky.sicherheit);
    expect(risky.rendite).toBeGreaterThan(safe.rendite);
    expect(safe.liquiditaet).toBeGreaterThan(risky.liquiditaet);
  });

  it("lets a default raise participation and keeps a fair nudge open", () => {
    expect(participation({ regel: 0, aufwand: 2, info: 0 })).toBe(38);
    expect(participation({ regel: 1, aufwand: 2, info: 0 })).toBe(80);
    expect(accepts({ gegenueber: 0, angebot: 1 })).toBe(true);
    expect(accepts({ gegenueber: 1, angebot: 2 })).toBe(false);
    expect(apparentGrowth(95)).toBeCloseTo(8); // bars of 1 and 9: "ninefold"
    expect(apparentGrowth(0)).toBeCloseTo(8 / 96);
  });
});

describe("generated exercises", () => {
  it("zinsen and erwartungswert: factors keep their decimals and a ticket costs less than its prize", () => {
    for (let seed = 1; seed <= 200; seed++) {
      const growth = makeExercise("zinsen", createRng(seed), 2);
      const rate = Number(growth.prompt.match(/zu ([\d,]+) % Zinsen/)![1].replace(",", "."));
      expect(growth.solution).toContain(`${String(1 + rate / 100).replace(".", ",")}^`);
      const lottery = makeExercise("erwartungswert", createRng(seed), 1);
      const [, prize, stake] = lottery.prompt.match(/Wahrscheinlichkeit ([\d.,]+) €.*kostet ([\d.,]+) €/)!;
      const value = (text: string) => Number(text.replace(/\./g, "").replace(",", "."));
      expect(value(stake)).toBeLessThan(value(prize));
    }
  });

  it("elastizitaet: the revenue sentence follows the sign of the computed change", () => {
    const seen = new Set<string>();
    for (let seed = 1; seed <= 400; seed++) {
      const task = makeExercise("elastizitaet", createRng(seed), 2);
      const change = task.fields[1].answer;
      const verdict = change > 0 ? "Der Umsatz steigt" : change < 0 ? "Der Umsatz sinkt" : "Der Umsatz bleibt gleich";
      expect(task.solution, task.prompt).toContain(verdict);
      seen.add(verdict);
    }
    expect(seen.size).toBe(3);
  });

  it("markt: supply lines start above a minimum price and the price cap leaves a positive supply", () => {
    for (let seed = 1; seed <= 200; seed++) {
      for (const level of [1, 2] as const) {
        const task = makeExercise("markt", createRng(seed), level);
        const supply = task.prompt.match(/Angebot: x = (\d+) · p − (\d+)/);
        expect(supply, task.prompt).not.toBeNull();
        expect(Number(supply![2])).toBeGreaterThanOrEqual(10);
        if (level === 2) expect(task.fields[1].answer).toBeGreaterThan(0);
      }
    }
  });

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
          prompts.add(task.prompt + JSON.stringify(task.table ?? null));
        }
      }
      expect(prompts.size).toBeGreaterThan(80);
    });
  }
});
