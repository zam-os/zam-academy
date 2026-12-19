import { describe, expect, it } from "vitest";
import { STAGE_VEKTORPRODUKTE } from "../src/curriculum/stage-5-vektorprodukte";
import { fmt } from "../src/exercises/format";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { LabView } from "../src/lab/svg";
import { VEKTORPRODUKTE_VIEWS } from "../src/lab/views-vektorprodukte";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_5 } from "./witnesses-stage-5";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_VEKTORPRODUKTE,
  views: VEKTORPRODUKTE_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_5,
  lb: { T: 5 },
  lessons: [
    { id: "p1-skalarprodukt", kind: "dot-product", tracks: ["T"] },
    { id: "p2-orthogonal-parameter", kind: "dot-parameter", tracks: ["T"] },
    { id: "p3-kreuzprodukt", kind: "cross-product", tracks: ["T"] },
    { id: "p4-flaechen", kind: "cross-area", tracks: ["T"] },
    { id: "p5-spatprodukt", kind: "scalar-triple", tracks: ["T"] },
  ],
});

describe("p2-orthogonal-parameter: Der Schritt nennt dieselbe Konstante wie der Hinweis", () => {
  const generator = STAGE_VEKTORPRODUKTE.lessons
    .find((lesson) => lesson.id === "p2-orthogonal-parameter")
    ?.exercises.find((exercise) => exercise.id === "orthogonal-parameter");

  it("rechnet mit p + 2r und nicht mit einem Vielfachen davon", () => {
    expect(generator).toBeDefined();
    for (let counter = 1; counter <= 200; counter++) {
      const task = generator!.make(createRng(seedFrom(`p2-orthogonal-parameter:1:${counter}`)), 1);
      const konstante = task.meta!.p + 2 * task.meta!.r;
      const schritt = task.steps.find((step) => step.includes("Ausmultiplizieren"));
      expect(schritt, `Seed ${counter}`).toBeTruthy();
      const match = /5t\s*([+−])\s*(\d+)\s*=\s*0/.exec(schritt!);
      expect(match, `Seed ${counter}: ${schritt}`).toBeTruthy();
      const imSchritt = match![1] === "+" ? Number(match![2]) : -Number(match![2]);
      expect(imSchritt, `Seed ${counter}: die Konstante im Schritt`).toBe(konstante);
      expect(task.formulaHint).toContain("(p + 2r)");
      const feld = task.fields[0];
      if (feld.kind !== "number") throw new Error("orthogonal-parameter fragt eine Zahl");
      expect(feld.answer).toBeCloseTo(-konstante / 5, 9);
      expect(feld.answer).toBe(task.meta!.t);
    }
  });
});

describe("p1-skalarprodukt: Die Deutung der Arbeit folgt dem Vorzeichen", () => {
  const generator = STAGE_VEKTORPRODUKTE.lessons
    .find((lesson) => lesson.id === "p1-skalarprodukt")
    ?.exercises.find((exercise) => exercise.id === "skalarprodukt");

  it("nennt die Arbeit positiv, negativ oder 0 passend zum Ergebnis", () => {
    expect(generator).toBeDefined();
    let nullGesehen = 0;
    let positivGesehen = 0;
    let negativGesehen = 0;
    for (let counter = 1; counter <= 600; counter++) {
      const task = generator!.make(createRng(seedFrom(`p1-skalarprodukt:2:${counter}`)), 2);
      const feld = task.fields[0];
      if (feld.kind !== "number") throw new Error("skalarprodukt fragt eine Zahl");
      const arbeit = feld.answer;
      const text = task.steps.join(" ");
      if (arbeit > 0) {
        positivGesehen++;
        expect(text).toContain("positiv");
        expect(text).not.toContain("negativ");
      } else if (arbeit < 0) {
        negativGesehen++;
        expect(text).toContain("negativ");
        expect(text).not.toContain("positiv");
      } else {
        nullGesehen++;
        expect(text).not.toContain("positiv");
        expect(text).not.toContain("negativ");
        expect(text).toContain("0");
      }
      for (const slip of feld.slips ?? []) {
        expect(Math.abs(slip.value - arbeit), `Seed ${counter}: der Slip ${slip.value}`).toBeGreaterThan(1e-9);
        if (slip.hint.includes("Arbeit ist positiv")) expect(arbeit).toBeGreaterThan(0);
        if (slip.hint.includes("Arbeit ist negativ")) expect(arbeit).toBeLessThan(0);
      }
    }
    expect(nullGesehen, "Es gibt Aufgaben mit W = 0").toBeGreaterThan(0);
    expect(positivGesehen, "Es gibt Aufgaben mit W > 0").toBeGreaterThan(0);
    expect(negativGesehen, "Es gibt Aufgaben mit W < 0").toBeGreaterThan(0);
  });
});

describe("p4-flaechen: Die Länge der Grundseite steht im Aufgabentext", () => {
  const generator = STAGE_VEKTORPRODUKTE.lessons
    .find((lesson) => lesson.id === "p4-flaechen")
    ?.exercises.find((exercise) => exercise.id === "flaeche-parameter");

  it("nennt die Grundseite so lang, wie sie in den Angaben steht", () => {
    expect(generator).toBeDefined();
    for (let counter = 1; counter <= 80; counter++) {
      const task = generator!.make(createRng(seedFrom(`p4-flaechen:2:${counter}`)), 2);
      const grundseite = task.meta!.grundseite;
      expect(task.prompt, `Seed ${counter}`).toContain(`${fmt(grundseite)} m lang`);
      const angaben = task.given.join(" ");
      expect(angaben).toContain(`Grundseite: ${fmt(grundseite)} m`);
      const ziel = Number(/Flächeninhalt: (\d+) m²/.exec(angaben)![1]);
      const feld = task.fields[0];
      if (feld.kind !== "number") throw new Error("flaeche-parameter fragt eine Zahl");
      expect(feld.answer).toBeCloseTo((2 * ziel) / grundseite, 9);
    }
  });
});

describe("Etappe 5: Die Schreibweise der Lektionen", () => {
  it("schreibt „Schräbild“ statt „SchräBillboard“", () => {
    const alle = JSON.stringify(STAGE_VEKTORPRODUKTE.lessons);
    expect(alle).not.toContain("SchräBillboard");
    expect(alle).toContain("Schräbild");
  });

  it("nennt die lineare Gleichung", () => {
    const quantitaeten = STAGE_VEKTORPRODUKTE.lessons.flatMap((lesson) =>
      lesson.formulas.map((formula) => formula.quantities ?? ""),
    );
    for (const text of quantitaeten) expect(text).not.toContain("linearen Gleichung");
    expect(quantitaeten.join(" ")).toContain("lineare Gleichung");
  });

  it("nennt 180° − α als Supplementwinkel", () => {
    const generator = STAGE_VEKTORPRODUKTE.lessons
      .find((lesson) => lesson.id === "p1-skalarprodukt")
      ?.exercises.find((exercise) => exercise.id === "winkel");
    expect(generator).toBeDefined();
    let geprueft = 0;
    for (let counter = 1; counter <= 60; counter++) {
      const task = generator!.make(createRng(seedFrom(`p1-skalarprodukt:1:${counter}`)), 1);
      const feld = task.fields[0];
      if (feld.kind !== "number") throw new Error("winkel fragt eine Zahl");
      const supplement = (feld.slips ?? []).find(
        (slip) => Math.abs(slip.value - (180 - feld.answer)) < 1e-9,
      );
      // Bei 90° ist 180° − α die Antwort selbst; dann gibt es den Slip nicht.
      if (!supplement) continue;
      geprueft++;
      expect(supplement.hint, `Seed ${counter}`).toContain("Supplement");
      expect(supplement.hint, `Seed ${counter}`).not.toContain("Komplement");
    }
    expect(geprueft, "Der Slip 180° − α kommt vor").toBeGreaterThan(0);
  });
});
