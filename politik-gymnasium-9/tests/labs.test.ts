import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import {
  applyControl,
  fmtDe,
  type LabValue,
} from "../src/labs/core";
import { freshLab, LABS, trackedGoals } from "../src/labs/index";
import { jugendschutzCheck } from "../src/labs/lb1-2";
import { haushaltStatus } from "../src/labs/lb3-4";
import type { LabKind } from "../src/model/types";

const KINDS = Object.keys(LABS) as LabKind[];

const WITNESSES: Record<LabKind, [string, LabValue][][]> = {
  jugendInteresseLabor: [
    [["diskussion", 80]],
    [["thema", "klima_schule"]],
    [["alter", 17]],
  ],
  konfliktMethodenLab: [
    [["methode", "demo"], ["gewaltfrei", true], ["loesungsvorschlag", true]],
    [["methode", "petition"], ["gewaltfrei", true]],
    [["gewaltfrei", false]],
  ],
  jugendschutzPruefer: [
    [["alter", "14_15"], ["situation", "bier"], ["begleitung", true]],
    [["alter", "16_17"], ["situation", "tabak"], ["begleitung", true]],
    [["alter", "10"], ["situation", "kino"], ["begleitung", true]],
  ],
  lebenslaufVergleichLab: [
    [["epoche", "1965"], ["bildungsjahre", 10]],
    [["epoche", "heute"], ["bildungsjahre", 14], ["wechsel", 3]],
    [["wechsel", 4]],
  ],
  gleichheitFallLabor: [
    [["fall", "sehhilfe"], ["pruefMasstab", "chancen"]],
    [["fall", "haushalt"], ["pruefMasstab", "generationen"], ["gegenmassnahme", true]],
    [["fall", "betrieb"], ["gegenmassnahme", true]],
  ],
  erhebungQualitaetLab: [
    [["n", 60], ["suggestiv", false]],
    [["geburtsdatum", false]],
    [["achseNull", true]],
  ],
  bayernOrganeLab: [
    [["verfahren", "volksbegehren"], ["eintragungPct", 10]],
    [["verfahren", "kontrolle"]],
    [["verfassungsPruefung", true]],
  ],
  aufgabenVerteilungLab: [
    [["aufgabe", "jugendtreff"], ["ebene", "gemeinde"]],
    [["aufgabe", "abitur"], ["ebene", "freistaat"]],
    [["aufgabe", "oepnv"], ["ebene", "landkreis"]],
  ],
  kommunalHaushaltLab: [
    [["pflicht", 65], ["freizeit", 15], ["jugendtreff", 10]],
    [["pflicht", 65], ["freizeit", 15], ["jugendtreff", 20]],
    [["pflicht", 65], ["freizeit", 15], ["jugendtreff", 20]],
  ],
  globalisierungPerspektivenLab: [
    [["branche", "textil"], ["perspektive", "beschaeftigte"]],
    [["branche", "elektronik"], ["perspektive", "umwelt"]],
    [["regeln", true]],
  ],
  sdgKooperationLab: [
    [["ziel", "sdg13"], ["kooperierend", 20]],
    [["kooperierend", 80]],
    [["kontrolle", true]],
  ],
  akteureGlobalLab: [
    [["krise", "nothilfe"], ["ngo", true]],
    [["krise", "lieferkette"], ["staat", true], ["ngo", true]],
    [["staat", true], ["kirche", true], ["ngo", true]],
  ],
};

function controlValues(
  control: ReturnType<(typeof LABS)[LabKind]["controls"]>[number],
): LabValue[] {
  if (control.type === "toggle") return [false, true];
  if (control.type === "choice" || control.type === "actions")
    return control.options.map((option) => option.value);
  const values: number[] = [];
  for (
    let value = control.min;
    value <= control.max + 1e-9;
    value += control.step
  ) {
    values.push(Number(value.toFixed(6)));
  }
  return values;
}

describe("Politik und Gesellschaft 9 interactive labs", () => {
  it("formats German numbers with decimal comma and real minus sign", () => {
    expect(fmtDe(-12.5, 1)).toBe("−12,5");
    expect(fmtDe(-0, 1)).toBe("0,0");
    expect(fmtDe(82)).toBe("82");
  });

  it("registers all 12 labs uniquely across lessons and covers all 4 Lernbereiche", () => {
    expect(KINDS).toHaveLength(12);
    const labLessons = LESSONS.filter((lesson) => Boolean(lesson.lab));
    expect(labLessons).toHaveLength(12);
    expect(new Set(labLessons.map((lesson) => lesson.lab)).size).toBe(12);
    expect(new Set(labLessons.map((lesson) => lesson.lb)).size).toBe(4);
  });

  it("enforces JuSchG age thresholds and parental-accompaniment rules accurately", () => {
    expect(jugendschutzCheck("14_15", "bier", false).status).toBe("verboten");
    expect(jugendschutzCheck("14_15", "bier", true).status).toBe("begleitet");
    expect(jugendschutzCheck("16_17", "bier", false).status).toBe("erlaubt");
    expect(jugendschutzCheck("16_17", "tabak", true).status).toBe("verboten");
    expect(jugendschutzCheck("10", "kino", true).status).toBe("begleitet");
    expect(jugendschutzCheck("14_15", "spiel", true).status).toBe("verboten");
  });

  it("validates municipal budget minimum mandatory duties and 100-point limit", () => {
    expect(haushaltStatus(60, 20, 20).valid).toBe(false);
    expect(haushaltStatus(70, 20, 20).valid).toBe(false);
    expect(haushaltStatus(65, 15, 20).valid).toBe(true);
  });

  it.each(KINDS)("%s starts with 3 unmet goals", (kind) => {
    const def = LABS[kind];
    const state = freshLab(kind);
    const goals = def.goals(state);
    expect(goals).toHaveLength(3);
    expect(goals.every((goal) => !goal.met)).toBe(true);
  });

  it.each(KINDS)("%s has an explicit witness for every goal", (kind) => {
    const def = LABS[kind];
    const witnesses = WITNESSES[kind];
    expect(witnesses).toHaveLength(3);

    witnesses.forEach((steps, index) => {
      const state = freshLab(kind);
      for (const [key, value] of steps) {
        applyControl(def, state, key, value);
      }
      const goals = trackedGoals(def, state);
      expect(goals[index]?.met).toBe(true);
      const svg = def.draw(state);
      const readout = def.readout(state);
      expect(svg).toContain("<svg");
      expect(svg).not.toMatch(/NaN|undefined|Infinity/);
      expect(readout.length).toBeGreaterThan(20);
      expect(readout).not.toMatch(/\d\.\d/);
    });
  });

  it.each(KINDS)(
    "%s keeps sequential tracked goals reached and renders valid SVG across controls",
    (kind) => {
      const def = LABS[kind];
      const state = freshLab(kind);

      for (const steps of WITNESSES[kind]) {
        for (const [key, value] of steps) {
          applyControl(def, state, key, value);
          trackedGoals(def, state);
        }
      }
      expect(trackedGoals(def, state).every((goal) => goal.met)).toBe(true);

      const probe = freshLab(kind);
      for (const control of def.controls(probe)) {
        for (const value of controlValues(control)) {
          const next = freshLab(kind);
          applyControl(def, next, control.key, value);
          const svg = def.draw(next);
          const readout = def.readout(next);
          expect(svg).toContain("<svg");
          expect(svg).toContain("</svg>");
          expect(svg).not.toMatch(/NaN|undefined|Infinity/);
          expect(readout.length).toBeGreaterThan(20);
          expect(readout).not.toMatch(/\d\.\d|NaN|undefined|Infinity/);
        }
      }
    },
  );
});
