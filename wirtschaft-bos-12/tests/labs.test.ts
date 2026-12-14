import { describe, expect, it } from "vitest";
import { evaluateLab, LAB_DEFAULTS, LAB_GOALS, type LabValues } from "../src/labs";
import type { LabKind } from "../src/model/types";

const LAB_KINDS = Object.keys(LAB_DEFAULTS) as LabKind[];

/** Explicit witness setting per lab goal proving every single one of the 93 goals is reachable. */
const GOAL_WITNESSES: Record<LabKind, Record<string, LabValues>> = {
  /* BWL 2–4 */
  abc: {
    "gut2-a": { wert1: 15000, wert2: 75000, wert3: 10000 },
    "dominanz-85": { wert1: 88000, wert2: 9000, wert3: 3000 },
    "zwei-a": { wert1: 42000, wert2: 35000, wert3: 23000 },
  },
  bezug: {
    "einstand-unter-8500": { rabatt: 20, skonto: 3, bezug: 100 },
    "hohe-bezug": { rabatt: 5, skonto: 1, bezug: 1000 },
    "skonto-300": { liste: 12000, rabatt: 5, skonto: 3 },
  },
  bestellmenge: {
    "nahe-optimum": { menge: 315 },
    "bestell-hoch": { menge: 150 },
    "optimum-400": { bedarf: 4000 },
  },
  lieferantnutzwert: {
    "a-siegt": { g1: 80, g2: 10, g3: 10 },
    "esg-40": { g1: 30, g2: 30, g3: 40 },
    "abstand-1": { a1: 9, a2: 9, a3: 9, b1: 5, b2: 5, b3: 5 },
  },
  guv: {
    "brutto-500k": { umsatz: 1200000 },
    fehlbetrag: { herstellung: 950000 },
    "finanz-pos": { finanz: 25000 },
  },
  bab: {
    "mgk-unter-15": { mgk: 12000 },
    "fgk-ueber-70": { fgk: 68000 },
    "vw-vt-gleich": { vwgk: 12000, vtgk: 12000 },
  },
  maschine: {
    "satz-unter-15": { stunden: 2200 },
    "satz-ueber-30": { stunden: 800 },
    "afa-ueber-20k": { wbw: 180000, nd: 8 },
  },
  kalkulation: {
    "liste-unter-650": { mek: 140, fek: 110 },
    "liste-ueber-900": { mek: 300 },
    "gewinn-ueber-150": { gewinns: 30 },
  },
  /* BWL 3 & 5–7 */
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
    "rendite-30": { preis: 45 },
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
  /* VWL 2–3 */
  nachfrage: {
    prohibitiv: { preis: 50 },
    "menge-80": { preis: 10 },
    "umsatz-1200": { preis: 25 },
  },
  markt: {
    mangel: { preis: 14 },
    ueberschuss: { preis: 26 },
    "kr-1200": { a: 120 },
  },
  polypol: {
    abwanderung: { preis: 26 },
    "unter-p0": { preis: 19 },
    "spielraum-10": { delta: 12 },
  },
  preisgrenze: {
    hoechstpreis: { preis: 14 },
    mindestpreis: { preis: 26 },
    "eq-25": { a: 130 },
  },
  /* VWL 4–7 */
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
  it("covers 31 labs with 3 goals each (93 reachable goals)", () => {
    expect(LAB_KINDS).toHaveLength(31);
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
