import { describe, expect, it } from "vitest";
import { STAGE_FUNKTIONEN } from "../src/curriculum/stage-1-funktionen";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { LabView } from "../src/lab/svg";
import { FUNKTIONEN_VIEWS } from "../src/lab/views-funktionen";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_1 } from "./witnesses-stage-1";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_FUNKTIONEN,
  views: FUNKTIONEN_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_1,
  lb: { T: 1, NT: 1 },
  lessons: [
    { id: "f1-funktionsbegriff", kind: "mapping", tracks: ["T", "NT"] },
    { id: "f2-linear", kind: "line-params", tracks: ["T", "NT"] },
    { id: "f3-quadratisch", kind: "parabola-forms", tracks: ["T", "NT"] },
    { id: "f4-nullstellen", kind: "roots", tracks: ["T", "NT"] },
    { id: "f5-vorzeichen", kind: "sign-chart", tracks: ["T", "NT"] },
    { id: "f6-term", kind: "term-fit", tracks: ["T", "NT"] },
    { id: "f7-schnitt-parameter", kind: "intersections", tracks: ["T", "NT"] },
    { id: "f8-sachkontext", kind: "context-model", tracks: ["T", "NT"] },
  ],
});

/** Der Generator einer Lektion. */
function generatorOf(lessonId: string, generatorId: string) {
  const generator = STAGE_FUNKTIONEN.lessons
    .find((lesson) => lesson.id === lessonId)
    ?.exercises.find((entry) => entry.id === generatorId);
  if (!generator) throw new Error(`${lessonId}/${generatorId} gibt es nicht`);
  return generator;
}

/** Die Zahl eines deutschen Textes als Zahl: "−1,5" → −1,5. */
function zahl(text: string): number {
  return Number(text.replace(/−/g, "-").replace(",", "."));
}

describe("f2-linear: die Gleichung im Lösungsschritt", () => {
  it("stimmt für t₂ < 0 und für t₂ > 0", () => {
    const generator = generatorOf("f2-linear", "gerade");
    let negative = 0;
    let positive = 0;

    for (let counter = 1; counter <= 80; counter++) {
      const where = `f2-linear/gerade L2 #${counter}`;
      const task = generator.make(createRng(seedFrom(`f2-linear:2:${counter}`)), 2);
      const t2 = task.meta?.t2;
      const m2 = task.meta?.m2;
      expect(t2, `${where}: die gezogenen Werte`).toBeDefined();
      expect(m2, `${where}: die gezogenen Werte`).toBeDefined();

      // Der Schritt rechnet die Nullstelle von g₂: "x₀ = −t₂ : m₂ = A : B = C".
      const schritt = task.steps.find((step) => step.includes("x₀ = −t₂ : m₂"));
      expect(schritt, `${where}: der Schritt nennt die Gleichung`).toBeTruthy();
      const treffer = /x₀ = −t₂ : m₂ = (−?[\d,]+) : (−?[\d,]+) = (−?[\d,]+)/.exec(schritt ?? "");
      expect(treffer, `${where}: "x₀ = −t₂ : m₂ = A : B = C"`).toBeTruthy();
      if (!treffer) continue;
      const [, a, b, c] = treffer;
      // A : B = C muss gelten, und C ist die eingezeichnete Nullstelle.
      expect(zahl(a) / zahl(b), `${where}: A : B = C`).toBeCloseTo(zahl(c), 6);
      expect(zahl(c), `${where}: die Nullstelle von g₂`).toBeCloseTo(
        -(t2 as number) / (m2 as number),
        6,
      );
      const feld = task.fields.find(
        (field) => field.kind === "number" && field.label.startsWith("x₀"),
      );
      expect(feld, `${where}: das Feld x₀`).toBeTruthy();
      if (feld && feld.kind === "number") {
        expect(zahl(c), `${where}: das Antwortfeld`).toBeCloseTo(feld.answer, 6);
      }
      if ((t2 as number) < 0) negative++;
      if ((t2 as number) > 0) positive++;
    }

    expect(negative, "die Aufgabe zieht auch ein negatives t₂").toBeGreaterThan(0);
    expect(positive, "die Aufgabe zieht auch ein positives t₂").toBeGreaterThan(0);
  });
});
