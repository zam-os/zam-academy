import { describe, expect, it } from "vitest";
import { evaluateLab, LABS, labDefaults, labHtml, type LabValues } from "../src/labs";
import { LESSONS } from "../src/curriculum";
import type { LabKind } from "../src/model/types";

const KINDS = Object.keys(LABS) as LabKind[];
/** One reachable setting per goal, as a change to the start values. */
const WITNESS: Record<LabKind, Record<string, LabValues>> = {
  struktur: { einbehalten: { aus: 0 }, "ek-halb": { rueck: 1600 }, "kurz-klein": { lang: 1800, pension: 900 } },
  bilanz: { regel: { av: 3000 }, quote: { ek: 2200 }, wc: { lang: 2500, av: 3000 } },
  liquiditaet: { l1: { fl: 250 }, l2: { fl: 500 }, dyn: { cf: 1000 } },
  rentabilitaet: { ekr: { jue: 300 }, umschlag: { um: 11000 }, roi: { jue: 400 } },
  leverage: { hebel: { fk: 80 }, falle: { zins: 9 }, verlust: { gkr: 2, fk: 80, zins: 6 } },
  leasing: { jahr1: { ab: 0 }, gleich: { rate: 45 }, leasing: { rate: 40 } },
  factoring: { quote: { fo: 1500 }, erfolg: { er: 200 }, geld: { fo: 1500 } },
  kapitalwert: { positiv: { u1: 60 }, grenze: { i: 4.5 }, hochzins: { i: 12, u1: 60 } },
  risiko: { wechsel: { i: 16 }, "b-kippt": { sb: -30 }, beide: { i: 20, sa: -20, sb: -20 } },
  kapazitaet: { faktor: { nd: 8 }, hoehepunkt: { jahr: 4 }, abgang: { jahr: 6 } },
  portfolio: { wachsen: { a1: 9, a2: 9, v1: 9 }, ernten: { a1: 1, a2: 1, v1: 2 }, frage: { a1: 10, a2: 9, a3: 8, v1: 0, v2: 2, v3: 3 } },
  produktivitaet: { prod: { menge: 130 }, wirt: { wert: 150 }, falle: { menge: 120, wert: 60 } },
  verbrauch: { opt: { d: 30 }, schnell: { d: 55 }, preis: { q: 0.4 } },
  einfluss: { degression: { x: 6000 }, preis: { pr: 25 }, qualitaet: { qu: 12 } },
  zeitlich: { mehr: { x: 2450 }, verlust: { zu: 30 }, gewinn: { x: 2000, kv: 45 } },
  quantitativ: { leer: { x: 1000 }, voll: { x: 2000 }, remanenz: { x: 1200, ab: 100 } },
  mutativ: { "b-lohnt": { x: 5000 }, krit: { fa: 80 }, "krit-hoch": { fb: 250 } },
  anpassung: { miete: { mi: 2 }, tempo: { x: 2700, dk: 1, mi: 25 }, nichts: { x: 2050, zu: 40, dk: 12, mi: 25 } },
  bsc: { prozess: { pro: 2 }, treiber: { pro: 1, mit: 70 }, alle: { fin: 12, kun: 46, pro: 2, mit: 60 } },
  zielkosten: { geschlossen: { prog: 2000 }, gross: { prog: 3000 }, premium: { rendite: 25 } },
  zielkostenindex: { passt: { k: 41 }, guenstig: { k: 25 }, teuer: { k: 80 } },
  plankosten: { nutzen: { ist: 1200 }, sparsam: { ik: 45000 }, verdeckt: { ist: 1200, ik: 55000 } },
  fuehrung: { team: { s: 9, m: 9 }, befehl: { s: 9, m: 1 }, glace: { s: 1, m: 9 } },
  fiskal: { doppelt: { k: 60 }, verpufft: { k: 0 }, gross: { g: 40 } },
  schulden: { sinkt: { w: 6 }, sechzig: { q: 40, w: 4 }, explodiert: { i: 8, p: -5 } },
  quote: { niedrig: { a: 40 }, versteckt: { m: 80 }, krise: { a: 200 } },
  arbeitsmarkt: { klassisch: { w: 26 }, keynes: { g: -20 }, mangel: { w: 15 } },
  lohnstueck: { neutral: { l: 1 }, real: { l: 6 }, kaufkraft: { l: 1 } },
  sektoren: { gelungen: { r: 10, w: 90 }, krise: { r: 15, w: 10, j: 18 }, dienst: { r: 10, w: 90 } },
  foerderung: { effizient: { s: 10 }, teuer: { m: 85 }, viel: { i: 300 } },
  marktmacht: { einzeln: { a: 45 }, oligopol: { a: 25, b: 20 }, fuenf: { a: 17, b: 16, d: 16, e: 15, f: 10 } },
  emission: { gleich: { k2: 1 }, vorteil: { k2: 5 }, preis: { z: 200, k1: 3, k2: 3 } },
  hdi: { hoch: { l: 82, s: 12, e: 17, b: 40000 }, "reich-arm": { b: 40000, s: 2 }, bildung: { l: 78, s: 11, e: 15, b: 10000 } },
  handel: { besser: { k: 150 }, falle: { k: 70, m: 150 }, verarbeitung: { z: 0 } },
};
const clean = (r: ReturnType<typeof evaluateLab>) => {
  const text = r.svg + JSON.stringify(r.rows) + r.note;
  expect(text).not.toMatch(/NaN|undefined|Infinity|∞/);
  expect(JSON.stringify(r.rows) + r.note).not.toMatch(/(^|[^\d\wäöü])-\d/);
};

describe("labs", () => {
  it("never shows a negative balance sheet item, in any corner of the sliders", () => {
    for (const kind of ["struktur", "bilanz"] as const) {
      const { controls } = LABS[kind];
      for (let i = 0; i < 2 ** controls.length; i++) {
        const values = Object.fromEntries(controls.map((c, j) => [c.id, (i >> j) & 1 ? c.max : c.min]));
        const r = evaluateLab(kind, values);
        for (const [name, value] of r.rows)
          if (/^(Eigenkapital|Fremdkapital)/.test(name)) expect(value, `${name} ${JSON.stringify(values)}`).not.toContain("−");
        expect(r.svg).not.toContain("−");
      }
    }
    const full = evaluateLab("struktur", { aus: 400, rueck: 1600, pension: 900, lang: 1800 });
    expect(full.rows).toContainEqual(["Fremdkapital kurzfristig", "400 T€"]);
  });
  it("are all used by a lesson and have three goals each", () => {
    const used = new Set(LESSONS.flatMap((l) => (l.lab ? [l.lab] : [])));
    expect([...used].sort()).toEqual([...KINDS].sort());
    expect(KINDS).toHaveLength(34);
    for (const k of KINDS) expect(new Set(LABS[k].goals.map((g) => g.id)).size).toBe(3);
  });
  for (const kind of KINDS) {
    const { controls, goals } = LABS[kind];
    it(`${kind}: starts on the slider grid with no goal reached`, () => {
      for (const c of controls) {
        expect(c.start).toBeGreaterThanOrEqual(c.min);
        expect(c.start).toBeLessThanOrEqual(c.max);
        for (const edge of [c.start, c.max]) {
          const steps = (edge - c.min) / c.step;
          expect(Math.abs(steps - Math.round(steps)), `${c.id} on grid`).toBeLessThan(1e-6);
        }
      }
      const r = evaluateLab(kind, labDefaults(kind));
      clean(r);
      expect(r.reached).toEqual([]);
      expect(labHtml(kind)).toContain(`id="lab-${controls[0].id}"`);
    });
    it(`${kind}: every goal is reachable on the slider grid`, () => {
      for (const g of goals) {
        const patch = WITNESS[kind][g.id];
        expect(patch, g.id).toBeDefined();
        for (const [id, v] of Object.entries(patch)) {
          const c = controls.find((x) => x.id === id);
          expect(c, `${id} exists`).toBeDefined();
          if (!c) continue;
          const steps = (v - c.min) / c.step;
          expect(v >= c.min && v <= c.max && Math.abs(steps - Math.round(steps)) < 1e-6, `${id}=${v}`).toBe(true);
        }
        expect(evaluateLab(kind, { ...labDefaults(kind), ...patch }).reached, g.id).toContain(g.id);
      }
    });
    it(`${kind}: shows finite values on a sampled slider grid`, () => {
      const per = controls.length <= 2 ? 9 : controls.length === 3 ? 6 : controls.length === 4 ? 4 : 3;
      const total = per ** controls.length;
      for (let i = 0; i < total; i++) {
        const values: LabValues = {};
        controls.forEach((c, j) => {
          const k = Math.floor(i / per ** j) % per;
          const raw = c.min + ((c.max - c.min) * k) / (per - 1);
          values[c.id] = Number((c.min + Math.round((raw - c.min) / c.step) * c.step).toFixed(6));
        });
        clean(evaluateLab(kind, values));
      }
    });
  }
});
