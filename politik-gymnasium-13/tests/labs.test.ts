import { describe, expect, it } from "vitest";
import { LABS, renderLab, trackedGoals } from "../src/labs";
import { gap } from "../src/labs/models";
import { applyControl, fmtDe, type LabState } from "../src/labs/core";
import type { LabKind } from "../src/model/types";

describe("PuG 13 interactive models", () => {
  it("uses German typography and the men's earnings as the denominator", () => {
    expect(fmtDe(-3.5, 1)).toBe("−3,5");
    expect(gap(25, 20)).toBe(20);
    expect(gap(20, 25)).toBe(-25);
  });

  it("distinguishes a difference in changes from a relative change", () => {
    expect(LABS.wirkung.readout({ other: 55 })).toContain("3 Prozentpunkte");
    expect(LABS.wirkung.readout({ other: 60 })).toContain("−2 Prozentpunkte");
  });

  it("divides only the remaining pension cost", () => {
    expect(LABS.rente.readout({ count: 3, tax: 300 })).toContain("300,00 €");
    expect(LABS.rente.readout({ count: 3, tax: 0 })).toContain("400,00 €");
  });

  it("shows the same cent-rounded amount per person in the chart and readout", () => {
    for (let count = 2; count <= 6; count++) {
      for (let tax = 0; tax <= 600; tax += 100) {
        const amount = ((1200 - tax) / count).toFixed(2).replace(".", ",") + " €";
        const chart = LABS.rente.draw({ count, tax });
        expect(chart.split(">" + amount + "</text>").length - 1).toBe(count);
        expect(LABS.rente.readout({ count, tax })).toContain(amount);
      }
    }
  });

  it("distinguishes inherited rank from a horizontal job change", () => {
    const model = LABS.mobilitaet;
    expect(model.readout(model.init())).toContain(
      "Intragenerationenmobilität · horizontaler Stellenwechsel",
    );
    expect(model.readout({ ...model.init(), base: "Elternteil" })).toContain(
      "Intergenerationenmobilität · Status bleibt über Generationen gleich",
    );
  });

  it.each(Object.keys(LABS) as LabKind[])(
    "visits every control combination and proves all goals reachable in %s",
    (kind) => {
      const def = LABS[kind];
      const start = def.init();
      expect(def.goals(start).map((g) => g.met)).toEqual([false, false, false]);
      const reached = new Set<number>();
      let states: LabState[] = [start];
      for (const control of def.controls(start)) {
        const values =
          control.type === "range"
            ? Array.from(
                { length: 1 + (control.max - control.min) / control.step },
                (_, i) => control.min + i * control.step,
              )
            : control.type === "toggle"
              ? [true, false]
              : control.options.map((o) => o.value);
        states = states.flatMap((s) =>
          values.map((v) => {
            const next = { ...s };
            applyControl(def, next, control.key, v);
            return next;
          }),
        );
      }
      for (const state of states) {
        const html = renderLab(kind, state);
        expect(html).toContain("<svg");
        expect(html).not.toMatch(/NaN|undefined|Infinity/);
        expect(def.readout(state)).not.toMatch(/\d\.\d|-\d/);
        def.goals(state).forEach((g, i) => {
          if (g.met) reached.add(i);
        });
        Object.assign(start, state, { __reached: start.__reached });
        trackedGoals(def, start);
      }
      expect(reached.size).toBe(3);
      expect(trackedGoals(def, start).every((g) => g.met)).toBe(true);
    },
  );
});
