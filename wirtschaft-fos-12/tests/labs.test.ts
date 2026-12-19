import { describe, expect, it } from "vitest";
import { evaluateLab, LAB_DEFAULTS, LAB_GOALS, type LabValues } from "../src/labs";
import type { LabKind } from "../src/model/types";

const LAB_KINDS = Object.keys(LAB_DEFAULTS) as LabKind[];

/** Explicit witness setting per lab goal proving every single one of the 57 goals is reachable. */
const GOAL_WITNESSES: Record<LabKind, Record<string, LabValues>> = {
  anschaffung: {
    "ak-unter-95": { kaufpreis: 90000, nebenkosten: 5000 },
    "afa-unter-10": { monate: 6 },
    "skonto-sparen": { skonto: 4 },
  },
  bewertung: {
    aufholung: { art: "finanz-av", ak: 80000, buchwert: 65000, stichtag: 85000 },
    "abwertung-uv": { art: "umlauf", ak: 80000, buchwert: 65000, stichtag: 55000 },
    "voruebergehend-av": { art: "abnutzbar-av", ak: 80000, buchwert: 65000, stichtag: 55000, dauerhaft: "nein" },
  },
  ergebnisverwendung: {
    "ges-voll": { gesAlt: 80000 },
    "hohe-div": { vorstand: 0, div: 3 },
    "ek-schonen": { div: 0.5 },
  },
  kostenfunktion: {
    degression: { menge: 2500 },
    "stueckfix-klein": { menge: 3000 },
    "var-ueber-fix": { menge: 2000 },
  },
  breakeven: {
    gewinnzone: { menge: 2500 },
    "bep-senken": { preis: 75 },
    "sicherheit-30": { menge: 3000 },
  },
  preisuntergrenze: {
    "zusatz-gewinn": { zPreis: 45 },
    "kapazitaet-eng": { zMenge: 600 },
    "unter-pug": { zPreis: 32, zFix: 2000 },
  },
  makeorbuy: {
    "eigen-vorteil": { bedarf: 2600 },
    "fremd-vorteil": { bedarf: 1200 },
    "krit-senken": { fremd: 50 },
  },
  nutzwert: {
    "eigen-siegt": { g1: 60, g2: 20, g3: 20 },
    "esg-stark": { g1: 30, g2: 25, g3: 45 },
    "abstand-1": { a1: 9, a2: 9, a3: 9, b1: 5, b2: 5, b3: 5 },
  },
  mehrstufigdb: {
    "db2-negativ": { f2: 15000 },
    "be-hoch": { m1: 2000 },
    verlust: { m1: 400 },
  },
  investition: {
    "rendite-30": { preis: 45 }, // check below if default already >=30!
    "amort-unter-2": { preis: 55 },
    "stueckkosten-unter-30": { menge: 3000 },
  },
  investvergleich: {
    "anlage-a": { menge: 2500 },
    "anlage-b": { menge: 5500 },
    "krit-unter-3000": { fixB: 48000 },
  },
  annuitaet: {
    "schnell-tilgen": { annuitaet: 30000 },
    "zins-hoch": { zins: 9 },
    "tilgung-verdoppelt": { annuitaet: 32000 },
  },
  portfolio: {
    star: { leistung: 8, potenzial: 8 },
    fragezeichen: { leistung: 3, potenzial: 8 },
    arbeitspferd: { leistung: 8, potenzial: 3 },
  },
  verhaltensgitter: {
    team: { sach: 9, mensch: 9 },
    autoritaer: { sach: 9, mensch: 1 },
    glace: { sach: 1, mensch: 9 },
  },
  bip: {
    rezession: { c: 1700 },
    defizit: { m: 1700 },
    "wachstum-3": { c: 2100 },
  },
  lorenz: {
    gleichheit: { q1: 20, q2: 20, q3: 20, q4: 20, q5: 20 },
    "ungleich-hoch": { q1: 2, q2: 5, q3: 10, q4: 20, q5: 63 },
    "q1-stark": { q1: 18, q2: 19, q3: 20, q4: 21, q5: 22 },
  },
  geldschoepfung: {
    "mult-20": { mr: 5 },
    "mr-bremsen": { mr: 25 },
    "hoch-gesamt": { einzahlung: 5000, mr: 10 },
  },
  inflation: {
    deflation: { aktuell: 1020 },
    "realzins-neg": { aktuell: 1090 },
    "stabil-2": { aktuell: 1058 },
  },
  devisenmarkt: {
    aufwertung: { a: 260 },
    abwertung: { a: 180 },
    "import-billig": { a: 260 },
  },
};

describe("interactive SVG labs", () => {
  it("covers 19 labs with 3 goals each", () => {
    expect(LAB_KINDS).toHaveLength(19);
    for (const kind of LAB_KINDS) expect(LAB_GOALS[kind]).toHaveLength(3);
  });

  for (const kind of LAB_KINDS) {
    it(`${kind}: starts with valid live SVG and zero goals reached`, () => {
      const res = evaluateLab(kind, LAB_DEFAULTS[kind]);
      expect(res.svg).toContain("<svg");
      expect(res.svg).not.toContain("NaN");
      expect(res.svg).not.toContain("undefined");
      expect(res.html).not.toContain("NaN");
      expect(res.html).not.toContain("undefined");
      expect(res.reachedGoals, `${kind} must have 0 goals reached at default`).toEqual([]);
    });

    it(`${kind}: proves every goal reachable with a finite witness`, () => {
      for (const goal of LAB_GOALS[kind]) {
        const patch = GOAL_WITNESSES[kind][goal.id];
        expect(patch, `missing witness for ${kind}:${goal.id}`).toBeDefined();
        const res = evaluateLab(kind, { ...LAB_DEFAULTS[kind], ...patch });
        expect(res.svg).toContain("<svg");
        expect(res.svg).not.toContain("NaN");
        expect(res.html).not.toContain("NaN");
        expect(res.reachedGoals, `${kind}:${goal.id} witness failed`).toContain(goal.id);
      }
    });
  }
});
