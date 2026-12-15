import { describe, expect, it } from "vitest";
import { LABS, renderLab, trackedGoals } from "../src/labs";
import {
  ACHSE_WERTE,
  BUNDESTAG_SITZE,
  KREISE,
  MODELLPARTEIEN,
  SCHWELLEN,
  STAENDIGE,
  THESEN,
  armutsSchwelle,
  dunkleKreise,
  gesetzErgebnis,
  pruefePartei,
  scheinVerhaeltnis,
  sicherheitsratErgebnis,
  uebereinstimmung,
  verteileSitze,
  wachstum,
} from "../src/labs/models";
import { applyControl, fmtDe, type LabState } from "../src/labs/core";
import type { LabKind } from "../src/model/types";

describe("PuG 12 FOS interactive models", () => {
  it("uses German typography", () => {
    expect(fmtDe(-3.5, 1)).toBe("−3,5");
    expect(fmtDe(1234)).toBe("1\u202f234");
  });

  it("shows the visual exaggeration of a truncated axis", () => {
    expect(scheinVerhaeltnis(0)).toBeCloseTo(ACHSE_WERTE.a / ACHSE_WERTE.b);
    expect(scheinVerhaeltnis(28)).toBe(3);
    expect(LABS.achse.readout({ start: 28, bruch: false })).toContain("3,0-mal");
  });

  it("changes only the class break, never the data, on the model map", () => {
    expect(KREISE.map(([, v]) => v)).toEqual([58, 61, 63, 66, 70, 74]);
    expect(dunkleKreise(68)).toBe(2);
    expect(dunkleKreise(64)).toBe(3);
    expect(dunkleKreise(72)).toBe(1);
  });

  it("follows Art. 21 GG and the 2017 ruling for party bans", () => {
    expect(pruefePartei({ ziele: "feindlich", planvoll: true, gewicht: "potenzial" })).toBe("verbot");
    expect(pruefePartei({ ziele: "feindlich", planvoll: true, gewicht: "gering" })).toBe("finanzierung");
    expect(pruefePartei({ ziele: "feindlich", planvoll: false, gewicht: "potenzial" })).toBe("keine");
    expect(pruefePartei({ ziele: "treu", planvoll: true, gewicht: "potenzial" })).toBe("keine");
  });

  it("follows Art. 77 Abs. 4 GG for overriding the Bundesrat", () => {
    const r = (art: string, bundesrat: string, bundestag: string) => gesetzErgebnis({ art, bundesrat, bundestag });
    expect(r("zustimmung", "einspruch23", "zweidrittel")).toBe("gescheitert");
    expect(r("einspruch", "einspruch", "kanzler")).toBe("zustande");
    expect(r("einspruch", "einspruch", "keine")).toBe("gescheitert");
    expect(r("einspruch", "einspruch23", "kanzler")).toBe("gescheitert");
    expect(r("einspruch", "einspruch23", "zweidrittel")).toBe("zustande");
    expect(r("zustimmung", "zustimmung", "keine")).toBe("zustande");
    // The two-thirds option includes the majority of members; the readout must not claim otherwise.
    const twoThirds = LABS.gesetz.readout({ art: "einspruch", bundesrat: "einspruch", bundestag: "zweidrittel" });
    expect(twoThirds).not.toContain("mit der Mehrheit seiner Mitglieder zurück");
    expect(twoThirds).toContain("schließt sie ein");
    const control = LABS.gesetz.controls({ art: "einspruch", bundesrat: "einspruch", bundestag: "keine" })[2];
    expect(control.type === "choice" && control.options[2].label).toBe("zwei Dritteln der Abstimmenden, mindestens der Mehrheit der Mitglieder");
  });

  it("uses the minority thresholds of a Bundestag with 630 members", () => {
    expect(BUNDESTAG_SITZE).toBe(630);
    expect(SCHWELLEN).toEqual({ fraktion: 32, viertel: 158, drittel: 210 });
    expect(LABS.opposition.goals({ sitze: 157 }).map((g) => g.met)).toEqual([true, false, false]);
    expect(LABS.opposition.goals({ sitze: 158 }).map((g) => g.met)).toEqual([true, true, false]);
    expect(LABS.opposition.goals({ sitze: 210 }).map((g) => g.met)).toEqual([true, true, true]);
  });

  it("scores agreement with the Wahl-O-Mat rule and keeps the model parties fictional", () => {
    expect(uebereinstimmung(["ja", "ja", "ja", "ja"], ["ja", "ja", "ja", "ja"])).toBe(100);
    expect(uebereinstimmung(["ja", "nein", "neutral", "ja"], ["nein", "nein", "ja", "neutral"])).toBe(50);
    expect(MODELLPARTEIEN.map((p) => p.name)).toEqual(["Partei Nord", "Partei Süd", "Partei Ost", "Partei West"]);
    expect(THESEN).toHaveLength(4);
  });

  it("covers Wahlkreis winners only as far as Zweitstimmen reach (§ 6 BWahlG)", () => {
    expect(verteileSitze(5, 7)).toEqual({ direkt: 5, liste: 0, ohneSitz: 2 });
    expect(verteileSitze(6, 4)).toEqual({ direkt: 4, liste: 2, ohneSitz: 0 });
    expect(verteileSitze(0, 3)).toEqual({ direkt: 0, liste: 0, ohneSitz: 3 });
  });

  it("measures poverty risk at 60 % of the median, which ignores top incomes", () => {
    for (let spitze = 3200; spitze <= 12000; spitze += 400) {
      const m = armutsSchwelle(spitze, "median");
      expect(m.median).toBe(2100);
      expect(m.schwelle).toBeCloseTo(1260);
      expect(m.unter).toBe(2);
    }
    expect(armutsSchwelle(3200, "mittel").unter).toBe(2);
    expect(armutsSchwelle(12000, "mittel").unter).toBe(4);
  });

  it("treats a P5 abstention as no veto in the Security Council", () => {
    expect(sicherheitsratErgebnis(["ja", "enthaltung", "ja", "ja", "ja"], 5)).toEqual({ ja: 9, veto: false, angenommen: true });
    expect(sicherheitsratErgebnis(["ja", "ja", "nein", "ja", "ja"], 10)).toEqual({ ja: 14, veto: true, angenommen: false });
    expect(sicherheitsratErgebnis(["ja", "ja", "ja", "ja", "ja"], 3)).toEqual({ ja: 8, veto: false, angenommen: false });
    expect(STAENDIGE).toHaveLength(5);
  });

  it("computes natural growth from birth and death rates per 1 000", () => {
    expect(wachstum(20, 10)).toBe(1);
    expect(wachstum(8, 12)).toBe(-0.4);
    expect(LABS.transition.readout({ geburten: 20, sterbe: 10 })).toContain("etwa 70 Jahren");
    expect(LABS.transition.readout({ geburten: 8, sterbe: 12 })).toContain("−0,4 %");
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
