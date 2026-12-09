import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { LABS, freshLab, trackedGoals } from "../src/labs";
import { applyControl, fmtDe, type LabValue } from "../src/labs/core";
import { instrumentPasst, phaseAt, pruefeEinsatz, stufeHybrid } from "../src/labs/lb1";
import { gaspBeschluss, pruefeQmv, trilogErgebnis } from "../src/labs/lb2";
import { bewerteGewalten, naechsteStroemung, pruefeUtopie } from "../src/labs/lb3";
import { freedomStatus, klassifiziereHerrschaft, systemTyp } from "../src/labs/lb4";
import { bewerteMix, stateBuildingChance, staatsTyp } from "../src/labs/lb5";
import type { LabKind } from "../src/model/types";

type Step = [string, LabValue];

/** One witness per goal; applied in order they also reach every goal on one shared state. */
const WITNESSES: Record<LabKind, [Step[], Step[], Step[]]> = {
  hybridEinstufungLab: [
    [["akteur", "einzel"]],
    [["akteur", "staat"], ["hemmung", 60]],
    [["akteur", "staat"], ["militaer", true]],
  ],
  bundeswehrEinsatzLab: [
    [["szenario", "inland"]],
    [["szenario", "ausland"], ["bewaffnet", true], ["eilig", false]],
    [["szenario", "ausland"], ["bewaffnet", true], ["eilig", true]],
  ],
  konfliktzyklusLab: [
    [["zeit", 10], ["instrument", "fruehwarnung"]],
    [["zeit", 50], ["instrument", "mediation"]],
    [["zeit", 80], ["instrument", "polizeiausbildung"]],
  ],
  qmvRatLab: [
    [["ja", 15], ["bevoelkerungJa", 60]],
    [["ja", 14], ["bevoelkerungJa", 70]],
    [["ja", 20], ["bevoelkerungJa", 70]],
  ],
  trilogLab: [
    [["garantie", "8"], ["frist", "1"], ["ausnahme", false]],
    [["garantie", "3"], ["frist", "3"], ["ausnahme", true]],
    [["garantie", "5"], ["frist", "1"], ["ausnahme", true]],
  ],
  gaspEntscheidLab: [
    [["nein", 1]],
    [["nein", 0], ["enthaltung", 2], ["bevoelkerungEnthaltung", 10]],
    [["nein", 0], ["enthaltung", 9], ["bevoelkerungEnthaltung", 40]],
  ],
  ideologieKompassLab: [
    [["umverteilung", 20], ["tradition", 30], ["menschenbild", "individuum"]],
    [["umverteilung", 45], ["tradition", 85], ["menschenbild", "gemeinschaft"]],
    [["umverteilung", 90], ["tradition", 20], ["menschenbild", "verhaeltnisse"]],
  ],
  gewaltenteilungLab: [
    [["legislative", "krone"], ["exekutive", "krone"], ["judikative", "krone"]],
    [["legislative", "parlament"], ["exekutive", "krone"], ["judikative", "gerichte"]],
    [["legislative", "parlament"], ["exekutive", "regierung"], ["judikative", "gerichte"], ["volk", true]],
  ],
  utopiePruefstandLab: [
    [["weg", "fuehrung"], ["opposition", false]],
    [["weg", "parlament"], ["opposition", true], ["tempo", "sofort"]],
    [["weg", "parlament"], ["opposition", true], ["tempo", "schrittweise"]],
  ],
  freedomStatusLab: [
    [["pr", 1], ["cl", 2]],
    [["pr", 6], ["cl", 6]],
    [["pr", 2], ["cl", 6]],
  ],
  herrschaftsDimensionenLab: [
    [["legitimation", "d"], ["zugang", "d"], ["monopol", "d"], ["struktur", "d"], ["anspruch", "d"], ["weise", "d"]],
    [["legitimation", "a"], ["zugang", "a"], ["monopol", "a"], ["struktur", "a"]],
    [["legitimation", "t"], ["zugang", "t"], ["monopol", "t"], ["struktur", "t"], ["anspruch", "t"], ["weise", "t"]],
  ],
  regierungssystemLab: [
    [["abberufbar", true], ["oberhaupt", "repraesentativ"], ["exekutive", "geteilt"]],
    [["abberufbar", false], ["oberhaupt", "direkt"], ["exekutive", "einheitlich"]],
    [["abberufbar", true], ["oberhaupt", "direkt"], ["exekutive", "geteilt"]],
  ],
  fragilitaetLab: [
    [["gewalt", 80], ["infrastruktur", 80], ["wohlfahrt", 80]],
    [["gewalt", 20], ["infrastruktur", 50], ["wohlfahrt", 50]],
    [["gewalt", 20], ["infrastruktur", 20], ["wohlfahrt", 20]],
  ],
  stateBuildingLab: [
    [["stabilitaet", 90], ["akzeptanz", 20]],
    [["stabilitaet", 70], ["akzeptanz", 70], ["kohaerenz", 20]],
    [["stabilitaet", 70], ["akzeptanz", 70], ["kohaerenz", 70]],
  ],
  demokratisierungsMixLab: [
    [["zivilgesellschaft", false], ["oeffentlichkeit", false], ["konditionalitaet", true], ["wahlbeobachtung", true]],
    [["zivilgesellschaft", true], ["konditionalitaet", false], ["wahlbeobachtung", false], ["militaer", false]],
    [["zivilgesellschaft", true], ["oeffentlichkeit", true], ["konditionalitaet", true], ["wahlbeobachtung", true]],
  ],
};

describe("Politik und Gesellschaft 12 interactive labs", () => {
  it("formats German numbers with decimal comma and real minus sign", () => {
    expect(fmtDe(2.5, 1)).toBe("2,5");
    expect(fmtDe(-4.5, 1)).toBe("−4,5");
    expect(fmtDe(-0.001, 1)).toBe("0,0");
  });

  it("classifies hybrid measures and keeps war tied to military force by a state", () => {
    expect(stufeHybrid({ hemmung: 20, destabilisierung: 20, akteur: "einzel", militaer: false }).stufe).toBe("auffaelligkeit");
    expect(stufeHybrid({ hemmung: 60, destabilisierung: 40, akteur: "staat", militaer: false }).stufe).toBe("bedrohung");
    expect(stufeHybrid({ hemmung: 100, destabilisierung: 100, akteur: "staat", militaer: false }).stufe).toBe("bedrohung");
    expect(stufeHybrid({ hemmung: 0, destabilisierung: 0, akteur: "staat", militaer: true }).stufe).toBe("krieg");
    expect(stufeHybrid({ hemmung: 100, destabilisierung: 100, akteur: "gruppe", militaer: true }).stufe).not.toBe("krieg");
  });

  it("applies the Grundgesetz and ParlBG to Bundeswehr deployments", () => {
    expect(pruefeEinsatz({ szenario: "verteidigung", bewaffnet: true, eilig: false }).regel).toBe("art115a");
    expect(pruefeEinsatz({ szenario: "inland", bewaffnet: true, eilig: true }).regel).toBe("kein_mandat");
    expect(pruefeEinsatz({ szenario: "ausland", bewaffnet: false, eilig: true }).regel).toBe("kein_mandat");
    expect(pruefeEinsatz({ szenario: "ausland", bewaffnet: true, eilig: false }).regel).toBe("vorher");
    expect(pruefeEinsatz({ szenario: "ausland", bewaffnet: true, eilig: true }).regel).toBe("nachtraeglich");
  });

  it("maps instruments to the phases of the conflict cycle", () => {
    expect(phaseAt(0)).toBe("praevention");
    expect(phaseAt(33)).toBe("praevention");
    expect(phaseAt(34)).toBe("management");
    expect(phaseAt(67)).toBe("nachbereitung");
    expect(instrumentPasst("fruehwarnung", "praevention")).toBe(true);
    expect(instrumentPasst("mediation", "nachbereitung")).toBe(false);
    expect(instrumentPasst("justizaufbau", "nachbereitung")).toBe(true);
  });

  it("enforces the double majority and blocking minority of Art. 16 Abs. 4 EUV", () => {
    expect(pruefeQmv({ ja: 15, bevoelkerungJa: 65 }).erreicht).toBe(true);
    expect(pruefeQmv({ ja: 15, bevoelkerungJa: 64 }).erreicht).toBe(false);
    expect(pruefeQmv({ ja: 14, bevoelkerungJa: 90 }).erreicht).toBe(false);
    // Three large states with more than 35 % cannot block: four members are required.
    expect(pruefeQmv({ ja: 24, bevoelkerungJa: 50 }).erreicht).toBe(true);
    expect(pruefeQmv({ ja: 23, bevoelkerungJa: 50 }).erreicht).toBe(false);
  });

  it("models unanimity and constructive abstention under Art. 31 EUV", () => {
    expect(gaspBeschluss({ nein: 1, enthaltung: 0, bevoelkerungEnthaltung: 0 }).status).toBe("blockiert");
    expect(gaspBeschluss({ nein: 0, enthaltung: 8, bevoelkerungEnthaltung: 50 }).status).toBe("erlassen");
    expect(gaspBeschluss({ nein: 0, enthaltung: 9, bevoelkerungEnthaltung: 33 }).status).toBe("erlassen");
    expect(gaspBeschluss({ nein: 0, enthaltung: 9, bevoelkerungEnthaltung: 34 }).status).toBe("nicht_erlassen");
    const s = freshLab("gaspEntscheidLab");
    applyControl(LABS.gaspEntscheidLab, s, "bevoelkerungEnthaltung", 50);
    expect(s.bevoelkerungEnthaltung).toBe(0);
    applyControl(LABS.gaspEntscheidLab, s, "enthaltung", 1);
    applyControl(LABS.gaspEntscheidLab, s, "bevoelkerungEnthaltung", 50);
    expect(s.bevoelkerungEnthaltung).toBe(19);
  });

  it("finds a trilogue package both Parliament and Council accept", () => {
    const ep = trilogErgebnis({ garantie: "8", frist: "1", ausnahme: false });
    expect([ep.epJa, ep.ratJa]).toEqual([true, false]);
    const rat = trilogErgebnis({ garantie: "3", frist: "3", ausnahme: true });
    expect([rat.epJa, rat.ratJa]).toEqual([false, true]);
    const deal = trilogErgebnis({ garantie: "5", frist: "3", ausnahme: false });
    expect([deal.epJa, deal.ratJa]).toEqual([true, true]);
  });

  it("classifies theories, separations of powers and utopias", () => {
    expect(naechsteStroemung({ umverteilung: 20, tradition: 30, menschenbild: "individuum" }).eindeutig).toBe(true);
    expect(naechsteStroemung({ umverteilung: 20, tradition: 30, menschenbild: "verhaeltnisse" }).eindeutig).toBe(false);
    expect(naechsteStroemung({ umverteilung: 85, tradition: 25, menschenbild: "verhaeltnisse" }).stroemung).toBe("sozialismus");
    expect(bewerteGewalten({ legislative: "krone", exekutive: "krone", judikative: "krone", volk: true })).toBe("absolutismus");
    expect(bewerteGewalten({ legislative: "parlament", exekutive: "krone", judikative: "krone", volk: false })).toBe("konzentration");
    expect(bewerteGewalten({ legislative: "parlament", exekutive: "regierung", judikative: "gerichte", volk: false })).toBe("gewaltenteilung");
    expect(pruefeUtopie({ weg: "experten", opposition: true, tempo: "schrittweise" }).fdgo).toBe(false);
    expect(pruefeUtopie({ weg: "parlament", opposition: false, tempo: "schrittweise" }).fdgo).toBe(false);
  });

  it("applies the Freedom House status bands and the six dimensions of Herrschaft", () => {
    expect(freedomStatus(2, 3).status).toBe("frei");
    expect(freedomStatus(3, 3).status).toBe("teilweise");
    expect(freedomStatus(5, 5).status).toBe("teilweise");
    expect(freedomStatus(5, 6).status).toBe("unfrei");
    const d = { legitimation: "d", zugang: "d", monopol: "d", struktur: "d", anspruch: "d", weise: "d" } as const;
    expect(klassifiziereHerrschaft(d)).toBe("demokratie");
    expect(klassifiziereHerrschaft({ ...d, zugang: "a", weise: "a" })).toBe("mischform");
    expect(klassifiziereHerrschaft({ legitimation: "t", zugang: "t", monopol: "t", struktur: "t", anspruch: "a", weise: "t" })).toBe("autoritaer");
    expect(systemTyp({ abberufbar: true, oberhaupt: "repraesentativ", exekutive: "geteilt" })).toBe("parlamentarisch");
    expect(systemTyp({ abberufbar: false, oberhaupt: "direkt", exekutive: "einheitlich" })).toBe("praesidentiell");
    expect(systemTyp({ abberufbar: true, oberhaupt: "direkt", exekutive: "geteilt" })).toBe("semipraesidentiell");
    expect(systemTyp({ abberufbar: true, oberhaupt: "direkt", exekutive: "einheitlich" })).toBe("sonderfall");
  });

  it("models fragile statehood, state-building bottlenecks and the measure mix", () => {
    expect(staatsTyp({ gewalt: 70, infrastruktur: 20, wohlfahrt: 20 })).toBe("schwach");
    expect(staatsTyp({ gewalt: 30, infrastruktur: 80, wohlfahrt: 80 })).toBe("verfallend");
    expect(staatsTyp({ gewalt: 30, infrastruktur: 30, wohlfahrt: 30 })).toBe("gescheitert");
    expect(stateBuildingChance({ stabilitaet: 90, kohaerenz: 80, akzeptanz: 20 })).toEqual({ chance: 20, engpass: "akzeptanz" });
    expect(bewerteMix({ zivilgesellschaft: false, oeffentlichkeit: false, konditionalitaet: false, wahlbeobachtung: true, militaer: true }).urteil).toBe("aufgesetzt");
    expect(bewerteMix({ zivilgesellschaft: true, oeffentlichkeit: true, konditionalitaet: false, wahlbeobachtung: false, militaer: false }).urteil).toBe("ungeschuetzt");
  });

  it("registers 15 labs (3 per stage), starts with 0/3 goals met, and reaches all 45 goals via witnesses", () => {
    const labKinds = Object.keys(LABS) as LabKind[];
    expect(labKinds).toHaveLength(15);
    const byLb: Record<number, number> = {};
    for (const lesson of LESSONS) {
      if (lesson.lab) byLb[lesson.lb] = (byLb[lesson.lb] ?? 0) + 1;
    }
    expect(byLb).toEqual({ 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 });

    for (const kind of labKinds) {
      const def = LABS[kind];
      const startGoals = def.goals(freshLab(kind));
      expect(startGoals).toHaveLength(3);
      for (const goal of startGoals) expect(goal.met).toBe(false);

      const sequential = freshLab(kind);
      const witnesses = WITNESSES[kind];
      for (let g = 0; g < 3; g++) {
        const s = freshLab(kind);
        for (const [key, val] of witnesses[g]) {
          applyControl(def, s, key, val);
          applyControl(def, sequential, key, val);
        }
        expect(def.goals(s)[g].met, `${kind} goal ${g}`).toBe(true);
        expect(trackedGoals(def, sequential)[g].met, `${kind} tracked ${g}`).toBe(true);
      }
      expect(trackedGoals(def, sequential).every((goal) => goal.met)).toBe(true);
    }
  });

  it("renders valid SVGs and clean German readouts across all controls", () => {
    for (const kind of Object.keys(LABS) as LabKind[]) {
      const def = LABS[kind];
      for (const ctrl of def.controls(freshLab(kind))) {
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
          expect(readout).not.toMatch(/(?<![A-Za-z0-9ÄÖÜäöüß–−-])-\d/);
        }
      }
    }
  });
});
