import { describe, expect, it } from "vitest";
import { STAGE_GANZRATIONAL } from "../src/curriculum/stage-2-ganzrational";
import { fmt } from "../src/exercises/format";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { LabView } from "../src/lab/svg";
import { GANZRATIONAL_VIEWS } from "../src/lab/views-ganzrational";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_2 } from "./witnesses-stage-2";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_GANZRATIONAL,
  views: GANZRATIONAL_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_2,
  lb: { T: 2, NT: 2 },
  lessons: [
    { id: "g1-ganzrational", kind: "poly-degree", tracks: ["T", "NT"] },
    { id: "g2-nullstellen", kind: "multiplicity", tracks: ["T", "NT"] },
    { id: "g3-formen", kind: "poly-forms", tracks: ["T", "NT"] },
    { id: "g4-schnitt", kind: "poly-intersect", tracks: ["T", "NT"] },
    { id: "g5-symmetrie", kind: "symmetry", tracks: ["T", "NT"] },
    { id: "g6-globalverlauf", kind: "global-behaviour", tracks: ["T", "NT"] },
    { id: "g7-ungleichungen", kind: "poly-inequality", tracks: ["T", "NT"] },
    { id: "g8-sachkontext", kind: "poly-context", tracks: ["T", "NT"] },
    { id: "g9-parameter", kind: "poly-parameter", tracks: ["T"] },
  ],
});

/** Der Generator einer Lektion. */
function generatorOf(lessonId: string, generatorId: string) {
  const generator = STAGE_GANZRATIONAL.lessons
    .find((lesson) => lesson.id === lessonId)
    ?.exercises.find((entry) => entry.id === generatorId);
  if (!generator) throw new Error(`${lessonId}/${generatorId} gibt es nicht`);
  return generator;
}

/** Der Faktor (x − r) eines ganzrationalen Terms. */
function faktor(r: number): string {
  if (r === 0) return "x";
  return r > 0 ? `(x − ${fmt(r)})` : `(x + ${fmt(-r)})`;
}

/** Die Anzahl der zusammenhängenden Intervalle mit q(x) ≤ 0 auf x ≥ 0. */
function intervalle(q: (x: number) => number, bis: number): number {
  let anzahl = 0;
  let drin = false;
  for (let x = 0; x <= bis; x += 0.01) {
    const jetzt = q(x) <= 0;
    if (jetzt && !drin) anzahl++;
    drin = jetzt;
  }
  return anzahl;
}

describe("g2-nullstellen: Vielfachheit, Berührung und Schnitt", () => {
  it("passen zum gezogenen Term", () => {
    const generator = generatorOf("g2-nullstellen", "nullstellen-finden");
    let gerade = 0;
    let ungerade = 0;

    for (let counter = 1; counter <= 80; counter++) {
      const where = `g2-nullstellen/nullstellen-finden L2 #${counter}`;
      const task = generator.make(createRng(seedFrom(`g2-nullstellen:2:${counter}`)), 2);
      const r1 = task.meta?.r1;
      const r2 = task.meta?.r2;
      const mult = task.meta?.mult;
      expect(r1, `${where}: die gezogenen Werte`).toBeDefined();
      expect(r2, `${where}: die gezogenen Werte`).toBeDefined();
      expect(mult, `${where}: die gezogenen Werte`).toBeDefined();

      // Der Faktor zu x₁ wird potenziert, der zu x₂ steht nur einmal.
      expect(task.given[0], `${where}: der Term`).toContain(
        `${faktor(r1 as number)}${mult === 2 ? "²" : "³"}${faktor(r2 as number)}`,
      );

      const vielfach = task.fields.find(
        (field) => field.kind === "number" && field.label.includes("Vielfachheit"),
      );
      const einfach = task.fields.find(
        (field) => field.kind === "number" && field.label.includes("einfache"),
      );
      expect(vielfach, `${where}: das Feld der mehrfachen Nullstelle`).toBeTruthy();
      expect(einfach, `${where}: das Feld der einfachen Nullstelle`).toBeTruthy();
      if (!vielfach || vielfach.kind !== "number" || !einfach || einfach.kind !== "number") continue;
      // Das Label nennt die Vielfachheit, die Antwort ist die passende Nullstelle.
      expect(vielfach.label, `${where}: das Label nennt die Vielfachheit`).toContain(
        String(mult),
      );
      expect(vielfach.answer, `${where}: die potenzierte Nullstelle`).toBe(r1);
      expect(einfach.answer, `${where}: die einfache Nullstelle`).toBe(r2);

      const beruehrt = task.fields.find(
        (field) => field.kind === "choice" && field.label.includes("berührt"),
      );
      const schnitt = task.fields.find(
        (field) => field.kind === "choice" && field.label.includes("schneidet"),
      );
      expect(beruehrt, `${where}: das Feld zur Berührung`).toBeTruthy();
      expect(schnitt, `${where}: das Feld zum Schnitt`).toBeTruthy();
      if (!beruehrt || beruehrt.kind !== "choice" || !schnitt || schnitt.kind !== "choice") continue;

      const schluss = task.steps[task.steps.length - 1];
      if ((mult as number) % 2 === 0) {
        gerade++;
        expect(beruehrt.options[beruehrt.correctIndex], `${where}: die Berührung`).toBe(
          `x = ${fmt(r1 as number)}`,
        );
        expect(schnitt.options[schnitt.correctIndex], `${where}: der Schnitt`).toBe(
          `x = ${fmt(r2 as number)}`,
        );
        expect(schluss, `${where}: der Lösungsschritt`).toContain("Berührung");
      } else {
        ungerade++;
        // Eine ungerade Vielfachheit berührt die x-Achse nicht.
        expect(beruehrt.options[beruehrt.correctIndex], `${where}: keine Berührung`).toBe(
          "nirgends",
        );
        expect(schnitt.options[schnitt.correctIndex], `${where}: Schnitt in beiden Nullstellen`).toBe(
          "bei beiden Nullstellen",
        );
        expect(schluss, `${where}: der Lösungsschritt`).toContain("keine Berührung");
      }
    }

    expect(gerade, "die Aufgabe zieht auch eine gerade Vielfachheit").toBeGreaterThan(0);
    expect(ungerade, "die Aufgabe zieht auch eine ungerade Vielfachheit").toBeGreaterThan(0);
  });
});

describe("g7-ungleichungen: Randwerte und Intervalle", () => {
  it("passen zur Frage nach x ≥ 0", () => {
    const generator = generatorOf("g7-ungleichungen", "vorzeichen-deuten");

    for (let counter = 1; counter <= 80; counter++) {
      const where = `g7-ungleichungen/vorzeichen-deuten L2 #${counter}`;
      const task = generator.make(createRng(seedFrom(`g7-ungleichungen:2:${counter}`)), 2);
      const r1 = task.meta?.r1;
      const r2 = task.meta?.r2;
      const r3 = task.meta?.r3;
      expect(r1, `${where}: die gezogenen Werte`).toBeDefined();
      expect(r2, `${where}: die gezogenen Werte`).toBeDefined();
      expect(r3, `${where}: die gezogenen Werte`).toBeDefined();
      // Die Aufgabe gilt nur für x ≥ 0.
      expect(task.prompt, `${where}: die Aufgabe nennt x ≥ 0`).toContain("x ≥ 0");

      // Jeder Randwert der Lösungsmenge liegt in 𝔻 = [0; +∞).
      const randwerte = task.fields.filter((field) => field.kind === "number");
      expect(randwerte.length, `${where}: die Randwerte`).toBeGreaterThan(0);
      for (const feld of randwerte) {
        if (feld.kind !== "number") continue;
        expect(feld.answer, `${where}: der Randwert liegt in 𝔻`).toBeGreaterThanOrEqual(0);
      }

      // Die Lösungsmenge {x ≥ 0 : q(x) ≤ 0} hat so viele Intervalle, wie die Antwort sagt.
      const q = (x: number) =>
        (x - (r1 as number)) * (x - (r2 as number)) * (x - (r3 as number));
      const anzahl = task.fields.find(
        (field) => field.kind === "choice" && field.label.includes("Intervalle"),
      );
      expect(anzahl, `${where}: das Feld mit der Anzahl`).toBeTruthy();
      if (!anzahl || anzahl.kind !== "choice") continue;
      const behauptet = ["eines", "zwei", "drei"].indexOf(anzahl.options[anzahl.correctIndex]) + 1;
      expect(behauptet, `${where}: die behauptete Intervalldahl`).toBe(
        intervalle(q, (r3 as number) + 3),
      );
      // Jedes Intervall hat zwei Randwerte.
      expect(randwerte.length, `${where}: zwei Randwerte je Intervall`).toBe(2 * behauptet);
    }
  });
});

describe("die Terme der Aufgaben", () => {
  it("haben keinen Faktor in doppelten Klammern", () => {
    for (const lesson of STAGE_GANZRATIONAL.lessons) {
      for (const generator of lesson.exercises) {
        for (const level of [1, 2] as const) {
          for (let counter = 1; counter <= 80; counter++) {
            const where = `${lesson.id}/${generator.id} L${level} #${counter}`;
            const task = generator.make(
              createRng(seedFrom(`${lesson.id}:${level}:${counter}`)),
              level,
            );
            const text = [
              task.prompt,
              ...task.given,
              ...task.steps,
              task.formulaHint ?? "",
            ].join(" ");
            expect(text, `${where}: ein Faktor in doppelten Klammern`).not.toMatch(
              /\(\s*[a-zA-Z]\s+\(\s*[a-zA-Z]/,
            );
            expect(text, `${where}: ein Faktor in doppelten Klammern`).not.toMatch(
              /\(\s*(x|t)\s+(x|t)\b/,
            );
          }
        }
      }
    }
  });

  it("stellen die Menge m(t) ohne x dar", () => {
    const generator = generatorOf("g2-nullstellen", "definitionsmenge");
    const task = generator.make(createRng(seedFrom("g2-nullstellen:2:1")), 2);
    const term = task.given.find((line) => line.startsWith("m(t) ="));
    expect(term, "die Menge m(t)").toBeTruthy();
    expect(term, "im Term steht keine Variable x").not.toMatch(/\bx\b/);
  });
});
