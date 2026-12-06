import { describe, expect, it } from "vitest";
import { STAGE_VEKTOREN } from "../src/curriculum/stage-4-vektoren";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { LabView } from "../src/lab/svg";
import { VEKTOREN_VIEWS } from "../src/lab/views-vektoren";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_4 } from "./witnesses-stage-4";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_VEKTOREN,
  views: VEKTOREN_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_4,
  lb: { T: 4 },
  lessons: [
    { id: "v1-schraegbild", kind: "space-points", tracks: ["T"] },
    { id: "v2-besondere-lagen", kind: "point-locus", tracks: ["T"] },
    { id: "v3-vektoren", kind: "vector-arrow", tracks: ["T"] },
    { id: "v4-ortsvektoren", kind: "vector-chain", tracks: ["T"] },
    { id: "v5-linearkombination", kind: "linear-combination", tracks: ["T"] },
    { id: "v6-kollinear-komplanar", kind: "collinear-coplanar", tracks: ["T"] },
    { id: "v7-lgs", kind: "gauss", tracks: ["T"] },
    { id: "v8-loesungsmenge", kind: "lgs-cases", tracks: ["T"] },
  ],
});

/** "2x + 3y = 5" as the coefficients a, b and c of a row of a linear system. */
function parseRow(row: string): { a: number; b: number; c: number } {
  const match = /^(?:(\d*)x)?\s*\+\s*(?:(\d*)y)?\s*=\s*(\d+)$/.exec(row.trim());
  if (!match) throw new Error(`Systemzeile nicht lesbar: ${row}`);
  return {
    a: match[1] ? Number(match[1]) : 1,
    b: match[2] ? Number(match[2]) : 1,
    c: Number(match[3]),
  };
}

describe("v7-lgs: Der Schlüssel von „loesungsfall“ passt zur Determinante", () => {
  const generator = STAGE_VEKTOREN.lessons
    .find((lesson) => lesson.id === "v7-lgs")
    ?.exercises.find((exercise) => exercise.id === "loesungsfall");

  it("nennt nur dann „genau eine Lösung“, wenn die Zeilen linear unabhängig sind", () => {
    expect(generator).toBeDefined();
    let faelleMitEinerLoesung = 0;
    for (let counter = 1; counter <= 400; counter++) {
      const task = generator!.make(createRng(seedFrom(`v7-lgs:1:${counter}`)), 1);
      const [erste, zweite] = task.given.map(parseRow);
      const det = erste.a * zweite.b - zweite.a * erste.b;
      const feld = task.fields[0];
      if (feld.kind !== "choice") throw new Error("loesungsfall fragt eine Auswahl");
      const key = feld.options[feld.correctIndex];
      const text = task.steps.join(" ");
      if (det !== 0) {
        expect(key, `Seed ${counter}: unabhängige Zeilen`).toBe("genau eine Lösung");
        expect(text).toContain("nicht linear abhängig");
      } else {
        expect(key, `Seed ${counter}: abhängige Zeilen`).not.toBe("genau eine Lösung");
        expect(text).not.toContain("nicht linear abhängig");
        // Abhängige Zeilen: die zweite ist das Doppelte der ersten (unendlich viele
        // Lösungen) oder sie widerspricht ihr (keine Lösung).
        const proportional = zweite.a === 2 * erste.a && zweite.b === 2 * erste.b;
        const widerspruch = zweite.c !== 2 * erste.c;
        expect(key, `Seed ${counter}`).toBe(
          proportional && widerspruch ? "keine Lösung" : "unendlich viele Lösungen",
        );
      }
      if (task.meta?.fall === 0) {
        faelleMitEinerLoesung++;
        expect(det, `Seed ${counter}: der Fall „genau eine Lösung“ braucht a₁b₂ − a₂b₁ ≠ 0`).not.toBe(0);
      }
    }
    expect(faelleMitEinerLoesung, "Der Fall „genau eine Lösung“ kommt vor").toBeGreaterThan(50);
  });
});
