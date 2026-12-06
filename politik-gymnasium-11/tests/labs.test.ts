import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { LABS, freshLab, trackedGoals } from "../src/labs";
import { applyControl, fmtDe, type LabValue } from "../src/labs/core";
import { berechneDemografie } from "../src/labs/lb1-2";
import {
  pruefePlebiszitBayern,
  pruefeWehrhafteDemokratie,
} from "../src/labs/lb3-4";
import { pruefeUnSicherheitsrat } from "../src/labs/lb5";
import type { LabKind } from "../src/model/types";

type Step = [string, LabValue];

const WITNESSES: Record<LabKind, [Step[], Step[], Step[]]> = {
  demografiePyramideLab: [
    [["geburtenrate", 2.1]],
    [
      ["geburtenrate", 1.3],
      ["lebenserwartung", 85],
      ["zuwanderung", 50],
    ],
    [
      ["geburtenrate", 1.7],
      ["zuwanderung", 400],
    ],
  ],
  diagrammVerzerrungLab: [
    [
      ["achsenStart", "schnitt"],
      ["zeitfenster", "abstieg"],
    ],
    [
      ["achsenStart", "null"],
      ["zeitfenster", "erholung"],
    ],
    [
      ["bezug", "absolut"],
      ["achsenStart", "schnitt"],
    ],
  ],
  generationenSolidaritaetLab: [
    [
      ["beitragPct", 22],
      ["zuwanderungErwerb", "niedrig"],
    ],
    [
      ["rentenalter", 68],
      ["beitragPct", 19],
    ],
    [
      ["zuwanderungErwerb", "hoch"],
      ["beitragPct", 20],
      ["rentenalter", 67],
    ],
  ],
  medienInszenierungLab: [
    [
      ["sendedauer", 15],
      ["personalisierung", 80],
      ["faktencheck", false],
    ],
    [
      ["sendedauer", 90],
      ["faktencheck", true],
      ["personalisierung", 40],
    ],
    [
      ["sendedauer", 30],
      ["faktencheck", true],
    ],
  ],
  diskursDynamikLab: [
    [
      ["botsAnteil", 40],
      ["algoZuspitzung", 80],
    ],
    [
      ["wahlOMat", true],
      ["botsAnteil", 5],
    ],
    [
      ["wahlOMat", true],
      ["botsAnteil", 30],
      ["algoZuspitzung", 70],
    ],
  ],
  netzRegulierungLab: [
    [
      ["loeschFrist", "sofort_hart"],
      ["schrankenPruefung", "einfach"],
    ],
    [
      ["loeschFrist", "keine"],
      ["transparenzDsa", false],
    ],
    [
      ["loeschFrist", "standard"],
      ["schrankenPruefung", "gericht"],
      ["transparenzDsa", true],
    ],
  ],
  freiheitSicherheitLab: [
    [
      ["massnahme", "vorfeld_breit"],
      ["kontrolle", "keine"],
    ],
    [
      ["massnahme", "algorithmus"],
      ["kiTransparenz", false],
    ],
    [
      ["massnahme", "algorithmus"],
      ["kiTransparenz", true],
      ["kontrolle", "richtervorbehalt"],
    ],
  ],
  wehrhafteDemokratieLab: [
    [
      ["instrument", "verein_verbot"],
      ["tatbestand", "verfassungsfeindlich"],
      ["pruefung", "minister_gericht"],
    ],
    [
      ["instrument", "partei_finanz"],
      ["tatbestand", "aktiv_kaempferisch"],
      ["pruefung", "bverfg"],
    ],
    [
      ["instrument", "partei_verbot"],
      ["tatbestand", "aktiv_kaempferisch"],
      ["pruefung", "bverfg"],
    ],
  ],
  verbotAnreizLab: [
    [["modus", "verbot"]],
    [
      ["modus", "anreiz"],
      ["co2Preis", 95],
      ["klimageld", false],
    ],
    [
      ["modus", "mischung"],
      ["co2Preis", 80],
      ["klimageld", true],
    ],
  ],
  plebiszitBayernLab: [
    [
      ["ebene", "kommune"],
      ["einwohnerKat", "klein"],
      ["unterschriftenPct", 12],
      ["zustimmungJaPct", 60],
      ["beteiligungAnteilPct", 22],
    ],
    [
      ["ebene", "land"],
      ["verfassung", false],
      ["unterschriftenPct", 12],
      ["zustimmungJaPct", 60],
    ],
    [
      ["ebene", "land"],
      ["verfassung", true],
      ["unterschriftenPct", 12],
      ["zustimmungJaPct", 60],
      ["beteiligungAnteilPct", 20],
    ],
  ],
  bundesPlebiszitLab: [
    [
      ["quorumPct", 0],
      ["themenTabu", "offen"],
    ],
    [
      ["quorumPct", 25],
      ["laenderMehrheit", true],
    ],
    [
      ["themenTabu", "streng"],
      ["stufen", "dreistufig"],
      ["quorumPct", 20],
      ["laenderMehrheit", true],
    ],
  ],
  foederalismusVergleichLab: [
    [
      ["gewichtungVielfalt", 80],
      ["gewichtungTempo", 30],
    ],
    [
      ["gewichtungTempo", 80],
      ["gewichtungVielfalt", 30],
    ],
    [
      ["politikfeld", "katastrophe"],
      ["gewichtungTempo", 70],
    ],
  ],
  klimaKooperationLab: [
    [
      ["ebene", "national"],
      ["vorreiterAnteil", 4],
    ],
    [
      ["ebene", "multilateral"],
      ["transferFonds", false],
    ],
    [
      ["ebene", "multilateral"],
      ["vorreiterAnteil", 80],
      ["transferFonds", true],
    ],
  ],
  unSicherheitsratLab: [
    [
      ["jaStimmen", 10],
      ["p5Haltung", "ein_veto"],
    ],
    [
      ["jaStimmen", 9],
      ["p5Haltung", "enthaltung"],
    ],
    [
      ["jaStimmen", 11],
      ["p5Haltung", "alle_ja"],
      ["kapitel", "vii"],
    ],
  ],
  globalGovernanceLab: [
    [
      ["pruefPflicht", "bericht"],
      ["fondsAusgleich", false],
      ["sanktionsHebel", "keine"],
    ],
    [
      ["pruefPflicht", "unabhaengig"],
      ["fondsAusgleich", true],
      ["sanktionsHebel", "handel"],
    ],
    [
      ["pruefPflicht", "bericht"],
      ["fondsAusgleich", true],
      ["sanktionsHebel", "peer"],
    ],
  ],
};

describe("Politik und Gesellschaft 11 interactive labs", () => {
  it("formats German numbers with decimal comma and real minus sign", () => {
    expect(fmtDe(2.1, 1)).toBe("2,1");
    expect(fmtDe(-4.5, 1)).toBe("−4,5");
    expect(fmtDe(-0.001, 1)).toBe("0,0");
  });

  it("computes consistent demographic structure projections", () => {
    const young = berechneDemografie({
      geburtenrate: 2.2,
      lebenserwartung: 76,
      zuwanderung: 300,
    });
    const aging = berechneDemografie({
      geburtenrate: 1.3,
      lebenserwartung: 86,
      zuwanderung: 0,
    });
    expect(young.anteilJung + young.anteilErwerb + young.anteilAlt).toBe(100);
    expect(aging.anteilJung + aging.anteilErwerb + aging.anteilAlt).toBe(100);
    expect(aging.altenquotient).toBeGreaterThan(young.altenquotient);
    expect(aging.form).toContain("Urnenform");
  });

  it("enforces constitutional rules for wehrhafte Demokratie", () => {
    expect(
      pruefeWehrhafteDemokratie({
        instrument: "partei_verbot",
        tatbestand: "kritik",
        pruefung: "bverfg",
      }).status,
    ).toBe("abgewiesen");
    expect(
      pruefeWehrhafteDemokratie({
        instrument: "partei_verbot",
        tatbestand: "aktiv_kaempferisch",
        pruefung: "behoerde_ohne",
      }).status,
    ).toBe("missbrauch");
    expect(
      pruefeWehrhafteDemokratie({
        instrument: "verein_verbot",
        tatbestand: "verfassungsfeindlich",
        pruefung: "minister_gericht",
      }).zulaessig,
    ).toBe(true);
    expect(
      pruefeWehrhafteDemokratie({
        instrument: "verein_verbot",
        tatbestand: "verfassungsfeindlich",
        pruefung: "bverfg",
      }).zulaessig,
    ).toBe(false);
    const wrongOrganState = freshLab("wehrhafteDemokratieLab");
    applyControl(LABS.wehrhafteDemokratieLab, wrongOrganState, "instrument", "verein_verbot");
    applyControl(LABS.wehrhafteDemokratieLab, wrongOrganState, "tatbestand", "verfassungsfeindlich");
    applyControl(LABS.wehrhafteDemokratieLab, wrongOrganState, "pruefung", "bverfg");
    expect(LABS.wehrhafteDemokratieLab.goals(wrongOrganState)[0].met).toBe(false);
    expect(
      pruefeWehrhafteDemokratie({
        instrument: "partei_verbot",
        tatbestand: "verfassungsfeindlich",
        pruefung: "bverfg",
      }).zulaessig,
    ).toBe(false);
    expect(
      pruefeWehrhafteDemokratie({
        instrument: "partei_finanz",
        tatbestand: "aktiv_kaempferisch",
        pruefung: "bverfg",
      }).zulaessig,
    ).toBe(true);
  });

  it("enforces exact BayGO Art. 18a and Art. 74 BV / BayLWG thresholds", () => {
    const kleinOk = pruefePlebiszitBayern({
      ebene: "kommune",
      einwohnerKat: "klein",
      unterschriftenPct: 10,
      zustimmungJaPct: 55,
      beteiligungAnteilPct: 20,
      verfassung: false,
    });
    expect(kleinOk.zulaessig).toBe(true);
    expect(kleinOk.angenommen).toBe(true);

    const grossQuorumMiss = pruefePlebiszitBayern({
      ebene: "kommune",
      einwohnerKat: "gross",
      unterschriftenPct: 3,
      zustimmungJaPct: 60,
      beteiligungAnteilPct: 9,
      verfassung: false,
    });
    expect(grossQuorumMiss.zulaessig).toBe(true);
    expect(grossQuorumMiss.angenommen).toBe(false);

    const landVerfMiss = pruefePlebiszitBayern({
      ebene: "land",
      einwohnerKat: "klein",
      unterschriftenPct: 10,
      zustimmungJaPct: 70,
      beteiligungAnteilPct: 24,
      verfassung: true,
    });
    expect(landVerfMiss.zulaessig).toBe(true);
    expect(landVerfMiss.angenommen).toBe(false);
  });

  it("models UN Security Council voting under Art. 27 Abs. 3 UN-Charta", () => {
    expect(
      pruefeUnSicherheitsrat({
        jaStimmen: 8,
        p5Haltung: "alle_ja",
        kapitel: "vii",
      }).angenommen,
    ).toBe(false);
    expect(
      pruefeUnSicherheitsrat({
        jaStimmen: 14,
        p5Haltung: "ein_veto",
        kapitel: "vii",
      }).angenommen,
    ).toBe(false);
    const abstained = pruefeUnSicherheitsrat({
      jaStimmen: 9,
      p5Haltung: "enthaltung",
      kapitel: "vii",
    });
    expect(abstained.angenommen).toBe(true);
    expect(abstained.verbindlich).toBe(true);
  });

  it("registers 15 labs (3 per LB), starts with 0/3 goals met, and reaches all 45 goals via witnesses", () => {
    const labKinds = Object.keys(LABS) as LabKind[];
    expect(labKinds).toHaveLength(15);
    const byLb: Record<number, number> = {};
    for (const lesson of LESSONS) {
      if (lesson.lab) byLb[lesson.lb] = (byLb[lesson.lb] ?? 0) + 1;
    }
    expect(byLb).toEqual({ 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 });

    for (const kind of labKinds) {
      const def = LABS[kind];
      const start = freshLab(kind);
      const startGoals = def.goals(start);
      expect(startGoals).toHaveLength(3);
      for (const goal of startGoals) {
        expect(goal.met).toBe(false);
      }

      const sequential = freshLab(kind);
      const witnesses = WITNESSES[kind];
      for (let g = 0; g < 3; g++) {
        const s = freshLab(kind);
        for (const [key, val] of witnesses[g]) {
          applyControl(def, s, key, val);
          applyControl(def, sequential, key, val);
        }
        expect(def.goals(s)[g].met).toBe(true);
        const tracked = trackedGoals(def, sequential);
        expect(tracked[g].met).toBe(true);
      }
      expect(trackedGoals(def, sequential).every((g) => g.met)).toBe(true);
    }
  });

  it("renders valid SVGs and clean German readouts across all controls", () => {
    for (const kind of Object.keys(LABS) as LabKind[]) {
      const def = LABS[kind];
      const base = freshLab(kind);
      for (const ctrl of def.controls(base)) {
        const values: LabValue[] =
          ctrl.type === "range"
            ? [ctrl.min, ctrl.max]
            : ctrl.type === "toggle"
              ? [false, true]
              : ctrl.options.map((o) => o.value);
        for (const val of values) {
          const s = freshLab(kind);
          applyControl(def, s, ctrl.key, val);
          const svg = def.draw(s);
          const readout = def.readout(s);
          expect(svg).toContain("<svg");
          expect(svg).toContain("</svg>");
          expect(svg).not.toMatch(/NaN|undefined|Infinity/);
          expect(readout.length).toBeGreaterThan(20);
          expect(readout).not.toMatch(/\d\.\d|NaN|undefined|Infinity/);
        }
      }
    }
  });
});
