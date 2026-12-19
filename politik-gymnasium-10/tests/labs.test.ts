import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { applyControl, fmtDe, type LabValue } from "../src/labs/core";
import { freshLab, LABS, trackedGoals } from "../src/labs/index";
import {
  berechneBundestagsSitze,
  pruefeVerfassungsAenderung,
} from "../src/labs/lb1-2";
import { pruefeGesetzgebung } from "../src/labs/lb3-4";
import type { LabKind } from "../src/model/types";

const KINDS = Object.keys(LABS) as LabKind[];

const WITNESSES: Record<LabKind, [string, LabValue][][]> = {
  inselspielRegelLab: [
    [["regel", "staerkeren"], ["konfliktdruck", 80]],
    [["regel", "mehrheit"], ["minderheitenschutz", false]],
    [["regel", "mehrheit"], ["minderheitenschutz", true]],
  ],
  grundrechteAbwaegungLab: [
    [["fall", "chat"], ["schutzbereich", true]],
    [["fall", "demo"], ["verbot", "auflage"], ["mildestesMittel", true]],
    [["fall", "rathaus"], ["verbot", "frei"], ["schutzbereich", true]],
  ],
  verfassungsPruefstandLab: [
    [["vorhaben", "wahlalter"], ["btPct", 70], ["brPct", 70]],
    [["vorhaben", "foederalismus"], ["btPct", 100], ["brPct", 100]],
    [["vorhaben", "wuerde"], ["btPct", 75], ["brPct", 75]],
  ],
  filterblasenFeedLab: [
    [["einseitigkeit", 20]],
    [["quellen", 4]],
    [["quellen", 4], ["einseitigkeit", 40], ["gegenblick", true]],
  ],
  lobbyEinflussLab: [
    [["gruppe", "umwelt"], ["transparenz", true]],
    [["strategie", "anhoerung"]],
    [["strategie", "kampagne"], ["transparenz", true]],
  ],
  bundestagswahlLab: [
    [["pctD", 4], ["klausel", "3"], ["grundmandateD", false]],
    [["pctD", 4], ["klausel", "5"], ["grundmandateD", true]],
    [["pctA", 42]],
  ],
  politikzyklusLab: [
    [["phase", "auseinandersetzung"], ["akteur", "opposition"]],
    [["phase", "bewertung"]],
    [["phase", "entscheidung"], ["kompromiss", true]],
  ],
  kanzlerSpielraumLab: [
    [["koalition", "dreier"], ["bundesrat", "gegen"]],
    [["geschlossenheit", 40], ["mediendruck", true]],
    [["koalition", "zweier"], ["bundesrat", "eigen"], ["geschlossenheit", 100]],
  ],
  gesetzgebungLab: [
    [["typ", "zustimmung"], ["brVotum", "ablehnung"], ["vermittlung", false]],
    [["typ", "einspruch"], ["brVotum", "einspruch"]],
    [["initiator", "bundesrat"], ["vermittlung", true]],
  ],
  organisationenKompassLab: [
    [["feld", "binnenmarkt"], ["org", "eu"]],
    [["feld", "menschenrechte"], ["org", "europarat"]],
    [["feld", "verteidigung"], ["org", "nato"]],
  ],
  multilateralismusLab: [
    [["staaten", 165], ["regel", "einstimmig"], ["konflikt", 70]],
    [["regel", "mehrheit"]],
    [["staaten", 45], ["regel", "mehrheit"], ["konflikt", 70]],
  ],
  medienFramingLab: [
    [["format", "agentur"], ["trennung", true]],
    [["format", "kommentar"], ["primaer", true], ["gegenpos", true]],
    [["primaer", true], ["gegenpos", true], ["trennung", true]],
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

describe("Politik und Gesellschaft 10 interactive labs", () => {
  it("formats German numbers with decimal comma and real minus sign", () => {
    expect(fmtDe(-12.5, 1)).toBe("−12,5");
    expect(fmtDe(-0, 1)).toBe("0,0");
    expect(fmtDe(630)).toBe("630");
  });

  it("registers all 12 labs uniquely across lessons and covers all 4 Lernbereiche", () => {
    expect(KINDS).toHaveLength(12);
    const labLessons = LESSONS.filter((lesson) => Boolean(lesson.lab));
    expect(labLessons).toHaveLength(12);
    expect(new Set(labLessons.map((lesson) => lesson.lab)).size).toBe(12);
    expect(new Set(labLessons.map((lesson) => lesson.lb)).size).toBe(4);
  });

  it("enforces Art. 79 Abs. 2 and 3 GG constitutional amendment checks accurately", () => {
    expect(pruefeVerfassungsAenderung("wahlalter", 66, 90).status).toBe("abgelehnt");
    expect(pruefeVerfassungsAenderung("wahlalter", 67, 67).status).toBe("angenommen");
    expect(pruefeVerfassungsAenderung("foederalismus", 100, 100)).toMatchObject({
      status: "gesperrt",
      zulaessig: false,
    });
    expect(pruefeVerfassungsAenderung("wuerde", 100, 100)).toMatchObject({
      status: "gesperrt",
      zulaessig: false,
    });
  });

  it("computes fixed 630 Bundestag seats with Sperrklausel and Grundmandatsklausel", () => {
    const out = berechneBundestagsSitze({
      pctA: 28,
      pctD: 4,
      klausel: 5,
      grundmandateD: false,
    });
    expect(out.dImBundestag).toBe(false);
    expect(out.seatsD).toBe(0);
    expect(out.unberuecksichtigtPct).toBe(4);
    expect(
      out.seatsA + out.seatsB + out.seatsC + out.seatsD + out.seatsE,
    ).toBe(630);

    const rescued = berechneBundestagsSitze({
      pctA: 28,
      pctD: 4,
      klausel: 5,
      grundmandateD: true,
    });
    expect(rescued.dImBundestag).toBe(true);
    expect(rescued.seatsD).toBeGreaterThan(0);
    expect(rescued.unberuecksichtigtPct).toBe(0);
    expect(
      rescued.seatsA +
        rescued.seatsB +
        rescued.seatsC +
        rescued.seatsD +
        rescued.seatsE,
    ).toBe(630);

    // Regression against § 5 BWahlG (Sainte-Laguë/Schepers): distinguishes
    // the statutory divisor method (275/112) from largest-remainder (276/111).
    const divisorCase = berechneBundestagsSitze({
      pctA: 42,
      pctD: 4,
      klausel: 5,
      grundmandateD: false,
    });
    expect(divisorCase).toMatchObject({
      seatsA: 275,
      seatsB: 112,
      seatsC: 125,
      seatsD: 0,
      seatsE: 118,
    });

    const initialCase = berechneBundestagsSitze({
      pctA: 22,
      pctD: 4,
      klausel: 5,
      grundmandateD: false,
    });
    expect(initialCase).toMatchObject({
      seatsA: 144,
      seatsB: 158,
      seatsC: 171,
      seatsD: 0,
      seatsE: 157,
    });
  });

  it("models Einspruchsgesetz vs. Zustimmungsgesetz and Vermittlungsausschuss accurately", () => {
    expect(
      pruefeGesetzgebung({
        initiator: "regierung",
        typ: "zustimmung",
        brVotum: "ablehnung",
        vermittlung: false,
      }).status,
    ).toBe("gescheitert");
    expect(
      pruefeGesetzgebung({
        initiator: "bundestag",
        typ: "einspruch",
        brVotum: "einspruch",
        vermittlung: true,
      }).status,
    ).toBe("ueberstimmbar");
    expect(
      pruefeGesetzgebung({
        initiator: "bundesrat",
        typ: "zustimmung",
        brVotum: "ablehnung",
        vermittlung: true,
      }).status,
    ).toBe("kompromiss_offen");
    expect(
      pruefeGesetzgebung({
        initiator: "regierung",
        typ: "zustimmung",
        brVotum: "zustimmung",
        vermittlung: false,
      }).status,
    ).toBe("tritt_in_kraft");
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
