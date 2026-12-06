import { describe, expect, it } from "vitest";
import { STAGE_BEDINGT } from "../src/curriculum/stage-7-bedingt";
import { fmt } from "../src/exercises/format";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { LabView } from "../src/lab/svg";
import { BEDINGT_VIEWS } from "../src/lab/views-bedingt";
import type { ExerciseTask, NumberField } from "../src/model/types";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_7 } from "./witnesses-stage-7";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_BEDINGT,
  views: BEDINGT_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_7,
  lb: { NT: 5 },
  lessons: [
    { id: "b1-bedingt", kind: "conditional", tracks: ["NT"] },
    { id: "b2-drei-wahrscheinlichkeiten", kind: "three-probs", tracks: ["NT"] },
    { id: "b3-unabhaengigkeit", kind: "independence", tracks: ["NT"] },
    { id: "b4-fehlinterpretationen", kind: "simpson", tracks: ["NT"] },
  ],
});

/** Die Zahlfelder einer Aufgabe. */
const zahlFelder = (task: ExerciseTask): NumberField[] =>
  task.fields.filter((field): field is NumberField => field.kind === "number");

describe("b3-unabhaengigkeit: Der Slip-Hinweis zum Gegenereignis", () => {
  const generator = STAGE_BEDINGT.lessons
    .find((lesson) => lesson.id === "b3-unabhaengigkeit")
    ?.exercises.find((exercise) => exercise.id === "baum");

  it("nennt 1 − P(A ∩ B) das Gegenereignis, nicht P(A ∪ B)", () => {
    expect(generator).toBeDefined();
    for (let counter = 1; counter <= 80; counter++) {
      const task = generator!.make(createRng(seedFrom(`b3-unabhaengigkeit:2:${counter}`)), 2);
      const feld = zahlFelder(task).find((number) => number.label.includes("nicht A"));
      expect(feld, `Seed ${counter}`).toBeDefined();
      const schnitt = task.meta!.pA * task.meta!.pB;
      const slip = (feld!.slips ?? []).find((s) => Math.abs(s.value - (1 - schnitt)) < 1e-9);
      expect(slip, `Seed ${counter}: der Slip 1 − P(A ∩ B)`).toBeDefined();
      expect(slip!.hint).toContain("Gegenereignis");
      expect(slip!.hint).not.toContain("P(A ∪ B)");
    }
  });
});

/** "P<sub>B</sub>(A)" und "P_B(A)" heißen beide "P|B|A", "P(A)" heißt "P|A". */
function normalisieren(text: string): string {
  return text
    .replace(/P<sub>([AB])<\/sub>\(([AB])\)/g, "P|$1|$2")
    .replace(/P_([AB])\(([AB])\)/g, "P|$1|$2")
    .replace(/P\(([AB])\)/g, "P|$1");
}

/** Die Wahrscheinlichkeiten, die ein Rechenweg ausrechnet. */
function berechnete(text: string): Map<string, number> {
  const map = new Map<string, number>();
  const muster = /P\|([AB])\|([AB])\s*=\s*(\d+)\s*:\s*(\d+)(?:\s*=\s*(\d+,\d+))?/g;
  for (const match of text.matchAll(muster)) {
    const wert = match[5] ? Number(match[5].replace(",", ".")) : Number(match[3]) / Number(match[4]);
    map.set(`P|${match[1]}|${match[2]}`, wert);
  }
  return map;
}

/** Welchen Wert behauptet ein Hinweis für welche Wahrscheinlichkeit? */
function behaupteteWerte(hint: string, slip: number): Map<string, number> {
  const map = new Map<string, number>();
  for (const match of hint.matchAll(/(?:Das ist|Das sind)\s*(P\|[AB](?:\|[AB])?)/g)) {
    map.set(match[1], slip);
  }
  for (const match of hint.matchAll(/(\d+(?:,\d+)?)\s*%\s*ist\s*(P\|[AB](?:\|[AB])?)/g)) {
    map.set(match[2], Number(match[1].replace(",", ".")) / 100);
  }
  return map;
}

describe("b4-fehlinterpretationen: Die Schreibweise", () => {
  it("schreibt „bei leichten Fällen“", () => {
    const lesson = STAGE_BEDINGT.lessons.find((l) => l.id === "b4-fehlinterpretationen")!;
    const texte: string[] = [lesson.explanationHtml, lesson.whyItMatters, lesson.quiz.explanation];
    for (const exercise of lesson.exercises) {
      for (const level of [1, 2] as const) {
        for (let counter = 1; counter <= 20; counter++) {
          const task = exercise.make(createRng(seedFrom(`b4-fehlinterpretationen:${level}:${counter}`)), level);
          texte.push(task.prompt, ...task.given, ...task.steps);
        }
      }
    }
    for (const text of texte) expect(text).not.toContain("leichen Fällen");
    expect(texte.join(" ")).toContain("leichten Fällen");
  });
});

describe("b4-fehlinterpretationen: Erwarteter Wert, Einheit und Hinweis passen zusammen", () => {
  const generator = STAGE_BEDINGT.lessons
    .find((lesson) => lesson.id === "b4-fehlinterpretationen")
    ?.exercises.find((exercise) => exercise.id === "behauptung");

  it("zeigt jeden erwarteten Wert im Lösungsweg mit derselben Einheit", () => {
    expect(generator).toBeDefined();
    for (let counter = 1; counter <= 200; counter++) {
      const task = generator!.make(createRng(seedFrom(`b4-fehlinterpretationen:1:${counter}`)), 1);
      const loesungsweg = task.steps.join(" ");
      for (const feld of zahlFelder(task)) {
        expect(
          loesungsweg,
          `Seed ${counter}: ${feld.label} = ${feld.answer} steht nicht im Lösungsweg`,
        ).toContain(fmt(feld.answer, feld.digits));
      }
    }
  });

  it("widerspricht den Slip-Hinweisen nicht", () => {
    expect(generator).toBeDefined();
    for (let counter = 1; counter <= 200; counter++) {
      const task = generator!.make(createRng(seedFrom(`b4-fehlinterpretationen:1:${counter}`)), 1);
      const map = berechnete(normalisieren(task.steps.join(" ")));
      for (const feld of zahlFelder(task)) {
        for (const slip of feld.slips ?? []) {
          for (const [key, wert] of behaupteteWerte(normalisieren(slip.hint), slip.value)) {
            if (!map.has(key)) continue;
            expect(
              Math.abs(map.get(key)! - wert),
              `Seed ${counter}: ${key} ist ${map.get(key)}, der Hinweis behauptet ${wert}`,
            ).toBeLessThanOrEqual(0.005);
          }
        }
      }
    }
  });

  it("nennt beim Werbespruch die Quote unter den positiv Getesteten", () => {
    expect(generator).toBeDefined();
    let geprueft = 0;
    for (let counter = 1; counter <= 200; counter++) {
      const task = generator!.make(createRng(seedFrom(`b4-fehlinterpretationen:1:${counter}`)), 1);
      if (!task.prompt.includes("99 % Wahrscheinlichkeit krank")) continue;
      geprueft++;
      const feld = zahlFelder(task)[0];
      expect(feld).toBeDefined();
      const slip = (feld.slips ?? [])[0];
      expect(slip.hint).not.toMatch(/P_A\(B\)/);
      expect(slip.hint).toContain("P_B(A)");
    }
    expect(geprueft, "Der Werbespruch kommt vor").toBeGreaterThan(0);
  });

  it("rechnet den Unterschied der Anteile in derselben Einheit wie der Wert", () => {
    expect(generator).toBeDefined();
    let geprueft = 0;
    for (let counter = 1; counter <= 200; counter++) {
      const task = generator!.make(createRng(seedFrom(`b4-fehlinterpretationen:1:${counter}`)), 1);
      if (!task.prompt.includes("Kaffee")) continue;
      geprueft++;
      const feld = zahlFelder(task)[0];
      expect(feld).toBeDefined();
      expect(feld.answer).toBe(0.1);
      expect(feld.label).toContain("Dezimalzahl");
      expect(task.steps.join(" ")).toContain("0,1");
    }
    expect(geprueft, "Die Kaffee-Erhebung kommt vor").toBeGreaterThan(0);
  });
});
