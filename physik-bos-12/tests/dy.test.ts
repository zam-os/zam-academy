import { describe, expect, it } from "vitest";
import { SOURCES } from "../src/curriculum/sources";
import lessons from "../src/curriculum/lessons-dy.json";
import { checkAnswer } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import type {
  CalculationKind,
  Lesson,
  Level,
  ModelKind,
} from "../src/model/types";
import {
  applyScenario,
  initialModelState,
  MODEL_SCENARIOS,
  modelReady,
  modelValues,
  PARAMS,
  recordExploration,
} from "../src/models";
import * as dy from "../src/models/dy";
import { bodies, figures, illustrations } from "../src/ui/dy";
import { frameFigure } from "../src/ui/figure-kit";
import { checkWorkshop, initialOrder } from "../src/workshop";

/** Die Lektionen dieser Etappe mit dem Typ der Lektion aus dem Paket. */
const etappe = lessons as unknown as Lesson[];

const MODEL_KINDS: ModelKind[] = [
  "aufzug",
  "kraefteplan",
  "reibung",
  "ebene",
  "stoss",
  "stoss2d",
  "knautsch",
];
const CALCULATION_KINDS: CalculationKind[] = [
  "aufzug",
  "kraefteplan",
  "reibung",
  "ebene",
  "stoss",
  "knautsch",
];

describe("physikalische Invarianten und Grenzfälle", () => {
  it("trennt Gewichtskraft, Bodenkraft und Seilkraft im Aufzug", () => {
    const ruhig = dy.aufzugZustand(70, 3, 600, 0);
    expect(ruhig.fG).toBeCloseTo(686.7, 9);
    expect(ruhig.fN).toBeCloseTo(686.7, 9);
    expect(ruhig.masse).toBe(810);
    expect(ruhig.fSeil).toBeCloseTo(810 * 9.81, 9);
    expect(ruhig.anzeige).toBeCloseTo(70, 9);
    const hoch = dy.aufzugZustand(70, 3, 600, 0.8);
    expect(hoch.fN).toBeCloseTo(742.7, 9);
    expect(hoch.fN).toBeGreaterThan(ruhig.fN);
    expect(hoch.anzeige).toBeCloseTo(75.7085, 3);
    expect(hoch.fSeil).toBeGreaterThan(ruhig.fSeil);
    const runter = dy.aufzugZustand(70, 3, 600, -1.2);
    expect(runter.fN).toBeCloseTo(602.7, 9);
    expect(runter.fN).toBeLessThan(ruhig.fN);
    expect(runter.anzeige).toBeCloseTo(61.4373, 3);
    expect(runter.fSeil).toBeLessThan(ruhig.fSeil);
  });
  it("zerlegt die Zugkraft und bestimmt die Beschleunigung", () => {
    const z = dy.kraefteplanZustand(50, 200, 30);
    expect(z.fG).toBeCloseTo(490.5, 9);
    expect(z.fN).toBeCloseTo(390.5, 9);
    expect(z.fX).toBeCloseTo(200 * Math.cos(Math.PI / 6), 9);
    expect(z.fRes).toBeCloseTo(z.fX, 9);
    expect(z.a).toBeCloseTo(3.4641, 4);
    const waagerecht = dy.kraefteplanZustand(80, 300, 0);
    expect(waagerecht.fN).toBeCloseTo(waagerecht.fG, 9);
    expect(waagerecht.fX).toBeCloseTo(300, 9);
    // Ein steiler Zug verkleinert die Normalkraft.
    expect(dy.kraefteplanZustand(50, 200, 60).fN).toBeLessThan(z.fN);
  });
  it("unterscheidet Haftreibung und Gleitreibung", () => {
    const ruht = dy.reibungZustand(200, 0.3, 300);
    expect(ruht.gleitet).toBe(false);
    expect(ruht.fR).toBe(300);
    expect(ruht.fRes).toBe(0);
    expect(ruht.a).toBe(0);
    const rutscht = dy.reibungZustand(200, 0.3, 800);
    expect(rutscht.gleitet).toBe(true);
    expect(rutscht.fR).toBeCloseTo(588.6, 9);
    expect(rutscht.a).toBeCloseTo((800 - 588.6) / 200, 9);
    // F_R ist proportional zur Masse, unabhängig von der Berührungsfläche.
    expect(dy.reibungZustand(400, 0.3, 800).fRmax).toBeCloseTo(
      2 * ruht.fRmax,
      9,
    );
    expect(dy.reibungZustand(200, 0.6, 800).fRmax).toBeCloseTo(
      2 * ruht.fRmax,
      9,
    );
    // Ohne Zugkraft wirkt keine Reibung.
    const frei = dy.reibungZustand(200, 0.3, 0);
    expect(frei.fR).toBe(0);
    expect(frei.a).toBe(0);
  });
  it("rechnet auf der geneigten Ebene und kennt den Reibungswinkel", () => {
    const flach = dy.ebeneZustand(1200, 0, 0.1, 0);
    expect(flach.fPar).toBeCloseTo(0, 9);
    // Ohne Hang und ohne Antrieb ruht der Wagen: keine Reibung, keine
    // Beschleunigung. Die Reibungsgrenze wäre μ · F_N.
    expect(flach.fRmax).toBeCloseTo(0.1 * 1200 * 9.81, 9);
    expect(flach.fR).toBe(0);
    expect(flach.aAb).toBe(0);
    expect(flach.aAuf).toBe(0);
    const hang = dy.ebeneZustand(1200, 15, 0.1, 0);
    expect(hang.fPar).toBeCloseTo(1200 * 9.81 * Math.sin(Math.PI / 12), 9);
    expect(hang.fN).toBeCloseTo(1200 * 9.81 * Math.cos(Math.PI / 12), 9);
    expect(hang.fRmax).toBeCloseTo(0.1 * hang.fN, 9);
    expect(hang.fR).toBeCloseTo(hang.fRmax, 9);
    expect(hang.aAb).toBeCloseTo(
      9.81 * (Math.sin(Math.PI / 12) - 0.1 * Math.cos(Math.PI / 12)),
      9,
    );
    expect(hang.fAntMin).toBeCloseTo(hang.fPar + hang.fRmax, 9);
    // Unter dem Reibungswinkel bleibt der Wagen stehen; die Haftreibung gleicht
    // die Hangabtriebskraft aus.
    const flacherHang = dy.ebeneZustand(1000, 5, 0.2, 0);
    expect(flacherHang.aAb).toBe(0);
    expect(flacherHang.fR).toBeCloseTo(flacherHang.fPar, 9);
    // Am Reibungswinkel bleibt der Wagen stehen.
    const winkel = (Math.atan(0.2) * 180) / Math.PI;
    expect(dy.ebeneZustand(1000, winkel, 0.2, 0).aAb).toBeCloseTo(0, 9);
    // Am Reibungswinkel sind Hangabtrieb und Reibung gleich groß.
    expect(dy.ebeneZustand(1000, winkel, 0.2, 0).fR).toBeCloseTo(
      dy.ebeneZustand(1000, winkel, 0.2, 0).fPar,
      9,
    );
    expect(dy.ebeneZustand(1000, winkel, 0.2, 0).fAntMin).toBeCloseTo(
      2 * dy.ebeneZustand(1000, winkel, 0.2, 0).fPar,
      9,
    );
    // Mehr Motorkraft bedeutet mehr Beschleunigung bergauf.
    expect(dy.ebeneZustand(1200, 15, 0.1, 8000).aAuf).toBeGreaterThan(
      dy.ebeneZustand(1200, 15, 0.1, 5000).aAuf,
    );
    // Eine kleine Motorkraft setzt den Wagen nicht in Bewegung, solange die
    // Reibungsgrenze die Antriebstendenz überwiegt.
    expect(dy.ebeneZustand(1200, 0, 0.1, 500).aAuf).toBe(0);
  });
  it("erhält beim Stoß den Gesamtimpuls und kehrt die Impulsänderungen um", () => {
    const gemeinsam = dy.stossZustand(0.5, 6, 1.5, 0, 0);
    expect(gemeinsam.pGes).toBeCloseTo(3, 9);
    expect(gemeinsam.v1).toBeCloseTo(1.5, 9);
    expect(gemeinsam.v2).toBeCloseTo(1.5, 9);
    expect(gemeinsam.dp1).toBeCloseTo(-gemeinsam.dp2, 9);
    expect(gemeinsam.dp1).toBeCloseTo(0.5 * (1.5 - 6), 9);
    expect(gemeinsam.fMittel).toBeCloseTo(Math.abs(gemeinsam.dp1) / 0.05, 9);
    expect(gemeinsam.moeglich).toBe(true);
    const steht = dy.stossZustand(0.5, 6, 1.5, 0, 1);
    expect(steht.v1).toBe(0);
    expect(steht.v2).toBeCloseTo(2, 9);
    expect(steht.dp1).toBeCloseTo(-3, 9);
    expect(steht.dp2).toBeCloseTo(3, 9);
    expect(steht.moeglich).toBe(true);
    const zweiter = dy.stossZustand(0.5, 6, 1.5, 2, 2);
    expect(zweiter.v2).toBe(0);
    expect(zweiter.v1).toBeCloseTo(12, 9);
    expect(zweiter.dp1).toBeCloseTo(3, 9);
    expect(zweiter.dp2).toBeCloseTo(-3, 9);
    // Der zweite Körper kann hier nicht stehen bleiben: Die kinetische Energie
    // wäre nachher dreimal so groß wie vorher.
    expect(zweiter.moeglich).toBe(false);
    expect(zweiter.eNach).toBeCloseTo(3 * zweiter.eVor, 9);
    // Gleiche Massen und gleiche Geschwindigkeiten: Der erste Körper kann nicht
    // stehen bleiben, die Energie würde sich verdoppeln.
    const gleich = dy.stossZustand(1, 4, 1, 4, 1);
    expect(gleich.moeglich).toBe(false);
    expect(gleich.eNach).toBeCloseTo(2 * gleich.eVor, 9);
    // Gegenläufige Körper: der Gesamtimpuls kann auch klein sein.
    expect(dy.stossZustand(0.5, -4, 1.5, 2, 0).pGes).toBeCloseTo(1, 9);
  });
  it("hält den Impuls zweidimensional und lenkt den treffenden Körper ab", () => {
    const z = dy.stoss2dZustand(0.5, 8, 30, 0.5);
    expect(z.p1).toBeCloseTo(4, 9);
    expect(z.p1nx).toBeCloseTo(0, 9);
    expect(z.p1ny).toBeCloseTo(2, 9);
    expect(z.v1n).toBeCloseTo(4, 9);
    expect(z.winkel).toBeCloseTo(90, 6);
    expect(z.v2n).toBeCloseTo(6.9282, 4);
    expect(z.j).toBeCloseTo(z.p2n, 9);
    // Impulserhaltung in beiden Komponenten.
    expect(z.p1nx + z.p2n).toBeCloseTo(z.p1x, 9);
    expect(z.p1ny).toBeCloseTo(z.p1y, 9);
    // Der Stoß ist elastisch, die kinetische Energie bleibt erhalten.
    const vorher = 0.5 * 0.5 * 8 * 8;
    const nachher = 0.5 * 0.5 * z.v1n ** 2 + 0.5 * 0.5 * z.v2n ** 2;
    expect(nachher).toBeCloseTo(vorher, 9);
    // Ein leichterer Körper lenkt den treffenden stärker ab.
    const leicht = dy.stoss2dZustand(0.3, 10, 45, 1.2);
    expect(Math.abs(leicht.winkel)).toBeGreaterThan(90);
    expect(leicht.v1n).toBeLessThan(10);
  });
  it("senkt die Kraft, wenn der Weg des Aufpralls länger wird", () => {
    const kurz = dy.knautschZustand(1500, 50, 0.05);
    const lang = dy.knautschZustand(1500, 50, 0.5);
    expect(kurz.v).toBeCloseTo(13.8889, 4);
    expect(lang.a).toBeCloseTo(kurz.a / 10, 9);
    expect(lang.f).toBeCloseTo(kurz.f / 10, 9);
    expect(lang.t).toBeCloseTo(kurz.t * 10, 9);
    expect(kurz.f).toBeCloseTo(kurz.m * kurz.a, 9);
    expect(kurz.dp).toBeCloseTo(1500 * kurz.v, 9);
    expect(lang.t).toBeCloseTo(0.072, 3);
  });
});

describe("Modellsteuerung und Vergleiche", () => {
  for (const kind of MODEL_KINDS)
    it(`${kind}: kein Vergleich am Anfang, jeder Vergleich erreichbar und darstellbar`, () => {
      const params = PARAMS[kind];
      const scenarios = MODEL_SCENARIOS[kind];
      expect(params.length).toBeGreaterThanOrEqual(2);
      expect(params.length).toBeLessThanOrEqual(5);
      expect(scenarios.length).toBeGreaterThanOrEqual(2);
      expect(modelReady(kind, [])).toBe(false);
      const states = scenarios.map((s) => JSON.stringify(s.values));
      expect(new Set(states).size).toBe(scenarios.length);
      let seen: string[] = [];
      for (const scenario of scenarios) {
        expect(modelReady(kind, seen)).toBe(false);
        const state = applyScenario(kind, initialModelState(), scenario.id);
        expect(state.selected).toBe(scenario.id);
        seen = recordExploration(kind, seen, scenario.id);
        expect(Object.keys(scenario.values).sort()).toEqual(
          params.map((p) => p.key).sort(),
        );
        for (const param of params) {
          const value = scenario.values[param.key];
          expect(value).toBeGreaterThanOrEqual(param.min);
          expect(value).toBeLessThanOrEqual(param.max);
          const steps = (value - param.min) / param.step;
          expect(Math.abs(steps - Math.round(steps))).toBeLessThan(1e-9);
        }
        expect(modelValues(kind, state)).toEqual(scenario.values);
      }
      expect(modelReady(kind, seen)).toBe(true);
    });

  it("rendert jedes Modell ohne ungültige Werte, auch im Raster aller Schieber", () => {
    for (const kind of MODEL_KINDS) {
      const params = PARAMS[kind];
      for (const scenario of MODEL_SCENARIOS[kind]) {
        const values = modelValues(
          kind,
          applyScenario(kind, initialModelState(), scenario.id),
        );
        const figure = figures[kind]!(values);
        const html = frameFigure(figure, false);
        expect(html, `${kind} ${scenario.id}`).not.toMatch(
          /NaN|Infinity|undefined/,
        );
        expect(html).toContain('role="img"');
        expect(html).toContain("aria-label=");
        expect(figure.label.length).toBeGreaterThan(60);
        expect(figure.label).not.toMatch(/NaN|Infinity|undefined/);
        expect(bodies[kind]!(values)).not.toMatch(/NaN|Infinity|undefined/);
      }
      const points = params.length >= 4 ? 3 : params.length === 3 ? 4 : 6;
      const grid = params.map((param) => {
        const count = Math.round((param.max - param.min) / param.step);
        return [
          ...new Set(
            Array.from({ length: points }, (_, i) =>
              Number(
                (
                  param.min +
                  Math.round((count * i) / (points - 1)) * param.step
                ).toFixed(6),
              ),
            ),
          ),
        ];
      });
      const walk = (index: number, values: Record<string, number>): void => {
        if (index === params.length) {
          const html = frameFigure(figures[kind]!(values), false);
          expect(html, `${kind} ${JSON.stringify(values)}`).not.toMatch(
            /NaN|Infinity|undefined/,
          );
          expect(bodies[kind]!(values)).not.toMatch(/NaN|Infinity|undefined/);
          return;
        }
        for (const value of grid[index])
          walk(index + 1, { ...values, [params[index].key]: value });
      };
      walk(0, {});
    }
  });

  it("zeichnet die Lektion ohne Modelllabor mit einer festen Zeichnung", () => {
    expect(Object.keys(illustrations)).toEqual(["dy-traegheit"]);
    const figure = illustrations["dy-traegheit"]();
    const html = frameFigure(figure, false);
    expect(html).not.toMatch(/NaN|Infinity|undefined/);
    expect(html).toContain('role="img"');
    expect(html).toContain("aria-label=");
    expect(figure.label.length).toBeGreaterThan(60);
  });
});

describe("Rechenaufgaben und Prüfung", () => {
  it("gibt jeder Rechenart genau eine Lektion dieser Etappe", () => {
    const genutzt = etappe
      .filter((lesson) => lesson.calculation)
      .map((lesson) => lesson.calculation);
    expect([...genutzt].sort()).toEqual(
      [...CALCULATION_KINDS, "dy-atwood"].sort(),
    );
    expect(new Set(genutzt).size).toBe(genutzt.length);
  });
  for (const kind of CALCULATION_KINDS)
    for (const level of [1, 2] as Level[])
      it(`${kind} Level ${level}: 80 Aufgaben sind prüfbar`, () => {
        const prompts = new Set<string>();
        for (let seed = 1; seed <= 80; seed++) {
          const task = makeExercise(kind, createRng(seed), level);
          prompts.add(task.prompt);
          expect(Number.isFinite(task.answer)).toBe(true);
          expect(task.answer).not.toBe(0);
          expect(task.prompt.length).toBeGreaterThan(60);
          expect(task.formulaHint?.length).toBeGreaterThan(3);
          expect(task.solutionHtml.length).toBeGreaterThan(15);
          expect(task.unit.length).toBeGreaterThan(0);
          expect(task.digits).toBeGreaterThanOrEqual(0);
          expect(task.digits).toBeLessThanOrEqual(3);
          // Deutscher Lerntext: Dezimalkomma, kein Stern, kein Dezimalpunkt.
          expect(task.prompt).not.toMatch(/\d\.\d/);
          expect(task.solutionHtml).not.toMatch(/\d\.\d/);
          expect(task.prompt).not.toContain("*");
          expect(task.solutionHtml).not.toContain("*");
          expect(task.prompt).not.toMatch(/ - \d/);
          const gerundet = task.answer.toFixed(task.digits);
          expect(checkAnswer(task, gerundet.replace(".", ",")).status).toBe(
            "correct",
          );
          expect(checkAnswer(task, gerundet).status).toBe("correct");
          expect(
            checkAnswer(
              task,
              String(task.answer + Math.max(1, Math.abs(task.answer)) * 10),
            ).status,
          ).toBe("wrong");
          expect(checkAnswer(task, "").status).toBe("invalid");
        }
        expect(prompts.size).toBeGreaterThanOrEqual(4);
      });
  for (const kind of CALCULATION_KINDS)
    it(`${kind}: Level 2 ändert die Aufgabe und bleibt physikalisch plausibel`, () => {
      for (let seed = 1; seed <= 80; seed++) {
        const eins = makeExercise(kind, createRng(seed), 1);
        const zwei = makeExercise(kind, createRng(seed), 2);
        expect(eins.prompt).not.toBe(zwei.prompt);
        expect(eins.formulaHint).not.toBe(zwei.formulaHint);
      }
    });
  it("hält die Werte der Aufgabe in sinnvollen Grenzen", () => {
    for (let seed = 1; seed <= 80; seed++) {
      for (const kind of CALCULATION_KINDS) {
        const eins = makeExercise(kind, createRng(seed), 1);
        const zwei = makeExercise(kind, createRng(seed), 2);
        for (const task of [eins, zwei]) {
          expect(Math.abs(task.answer)).toBeLessThan(100000);
          expect(task.prompt).toMatch(/kg|N|s|m\/s|°|km\/h|kN|N·s/);
        }
        expect(Math.abs(eins.answer)).toBeLessThan(1000);
        expect(Math.abs(zwei.answer)).toBeLessThan(1000);
      }
    }
  });
});

describe("Lektionen, Werkstätten und Aufgaben", () => {
  it("umfasst die acht Lektionen der Etappe mit den gesetzten Etappen", () => {
    expect(etappe.map((lesson) => lesson.id)).toEqual([
      "dy-traegheit",
      "dy-newton2",
      "dy-kraefteplan",
      "dy-reibung",
      "dy-ebene",
      "dy-atwood",
      "dy-impuls",
      "dy-stoss2d",
      "dy-knautschzone",
    ]);
    expect(etappe.find((l) => l.id === "dy-impuls")!.stages).toEqual({
      T: "dy",
    });
    expect(etappe.find((l) => l.id === "dy-stoss2d")!.stages).toEqual({
      T: "dy",
    });
    expect(etappe.find((l) => l.id === "dy-knautschzone")!.stages).toEqual({
      ABU: "dy",
    });
  });
  for (const lesson of etappe)
    it(`${lesson.id}: Erklärung, Beispiel, Formeln, Schnellcheck und lösbare Werkstatt`, () => {
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
      for (const paragraph of lesson.paragraphs)
        expect(paragraph.length).toBeGreaterThan(20);
      expect(
        lesson.paragraphs.filter((p) => p.startsWith("Beispiel: ")).length,
      ).toBe(1);
      expect(lesson.takeaway.length).toBeGreaterThan(20);
      expect((lesson.formulas ?? []).length).toBeGreaterThanOrEqual(2);
      expect(lesson.quiz.wrong).toHaveLength(2);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.quiz.question.trim().endsWith("?")).toBe(true);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(40);
      expect(lesson.sourceIds.length).toBe(Object.keys(lesson.stages).length);
      for (const id of lesson.sourceIds)
        expect(
          SOURCES.some((source) => source.id === id),
          id,
        ).toBe(true);
      expect(lesson.sourceIds).toContain(
        lesson.stages.T ? "lp-t-dy" : "lp-abu-dy",
      );
      if (lesson.stages.T && lesson.stages.ABU)
        expect(lesson.sourceIds).toContain("lp-abu-dy");
      // Werkstatt: lösbar und zu Beginn nicht gelöst.
      const work = lesson.workshop;
      const solution =
        work.kind === "timeline"
          ? work.entries.map((_, i) => i)
          : work.entries.map((entry) => entry.target);
      expect(checkWorkshop(work, solution).every(Boolean)).toBe(true);
      expect(checkWorkshop(work, []).some(Boolean)).toBe(false);
      // Ohne Zuordnung ist die Werkstatt nicht gelöst.
      expect(
        checkWorkshop(
          work,
          work.entries.map(() => -1),
        ).some(Boolean),
      ).toBe(false);
      if (work.kind === "timeline") {
        expect(work.entries.map((entry) => entry.target)).toEqual(solution);
        expect(initialOrder(work, lesson.id)).not.toEqual(solution);
      } else {
        expect(work.entries.length).toBeGreaterThanOrEqual(4);
        expect(work.entries.length).toBeLessThanOrEqual(6);
        expect(work.categories.length).toBeGreaterThanOrEqual(2);
        expect(work.categories.length).toBeLessThanOrEqual(4);
        expect(new Set(work.entries.map((e) => e.target)).size).toBe(
          work.categories.length,
        );
        for (const entry of work.entries)
          expect(entry.target).toBeLessThan(work.categories.length);
        expect(entryFeedback(work)).toBe(true);
      }
      // Beide Schreibaufgaben.
      for (const level of [1, 2] as const) {
        const task = lesson.tasks[level];
        expect(task.prompt.length).toBeGreaterThan(60);
        expect(task.hints).toHaveLength(2);
        expect(task.criteria).toHaveLength(3);
        expect(task.model.length).toBeGreaterThan(80);
      }
      expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
      // Deutscher Lerntext: Dezimalkomma, echtes Minus, kein Stern.
      const text = JSON.stringify({ ...lesson, period: "" });
      expect(text).not.toMatch(/\d\.\d/);
      expect(text).not.toMatch(/\d \* \d|\d x \d/);
      expect(text).not.toMatch(/ - \d/);
      expect(text).not.toMatch(/<[a-z/]/i);
    });
  it("rejects a momentum-only solution that would create kinetic energy", () => {
    const collision = dy.stossZustand(0.6, 8, 0.3, 0, 1);
    expect(collision.v2).toBeCloseTo(16);
    expect(collision.eVor).toBeCloseTo(19.2);
    expect(collision.eNach).toBeCloseTo(38.4);
    expect(collision.moeglich).toBe(false);
  });

  it("bindet die Zahlen der Beispiele an die Modellfunktionen", () => {
    // Die Werte des Aufzugbeispiels stammen aus derselben Rechnung wie das Modell.
    expect(dy.aufzugZustand(70, 1, 600, 0.8).fN).toBeCloseTo(742.7, 9);
    expect(dy.aufzugZustand(70, 1, 600, -1.2).fN).toBeCloseTo(602.7, 9);
    expect(dy.aufzugZustand(70, 1, 600, 0.8).anzeige).toBeCloseTo(75.7, 1);
    expect(dy.aufzugZustand(70, 1, 600, -1.2).anzeige).toBeCloseTo(61.4, 1);
    expect(dy.kraefteplanZustand(50, 200, 30).fN).toBeCloseTo(390.5, 9);
    expect(dy.kraefteplanZustand(50, 200, 30).a).toBeCloseTo(3.46, 2);
    expect(dy.reibungZustand(500, 0.2, 1200).fR).toBeCloseTo(981, 9);
    expect(dy.reibungZustand(500, 0.2, 1200).a).toBeCloseTo(0.438, 3);
    expect(dy.ebeneZustand(1200, 15, 0.1, 0).aAb).toBeCloseTo(1.59, 2);
    expect(dy.ebeneZustand(1200, 15, 0.1, 0).fAntMin).toBeCloseTo(4183.9, 1);
    expect(dy.stossZustand(0.2, 5, 0.3, 0, 1).v2).toBeCloseTo(3.3333, 4);
    // Der leichtere Ball bleibt liegen, die Energie nimmt dabei ab.
    expect(dy.stossZustand(0.2, 5, 0.3, 0, 1).moeglich).toBe(true);
    expect(dy.stoss2dZustand(0.2, 8, 30, 0.2).v1n).toBeCloseTo(4, 9);
    expect(dy.stoss2dZustand(0.2, 8, 30, 0.2).v2n).toBeCloseTo(6.9282, 4);
    expect(dy.knautschZustand(1500, 50, 0.05).f).toBeCloseTo(2894000, -3);
    expect(dy.knautschZustand(1500, 50, 0.5).f).toBeCloseTo(289400, -2);
  });
});

/** Jeder Eintrag der Werkstatt erklärt seine Zuordnung. */
function entryFeedback(work: {
  entries: Array<{ feedback: string }>;
}): boolean {
  return work.entries.every((entry) => entry.feedback.length > 30);
}
