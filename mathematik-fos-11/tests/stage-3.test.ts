import { describe, expect, it } from "vitest";
import { STAGE_DIFFERENZIAL } from "../src/curriculum/stage-3-differenzial";
import { fmt } from "../src/exercises/format";
import { createRng, seedFrom } from "../src/exercises/rng";
import { computeReadouts, defaultLabValues } from "../src/lab/engine";
import type { LabView } from "../src/lab/svg";
import { DIFFERENZIAL_VIEWS } from "../src/lab/views-differenzial";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_3 } from "./witnesses-stage-3";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_DIFFERENZIAL,
  views: DIFFERENZIAL_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_3,
  lb: { T: 3, NT: 3 },
  lessons: [
    { id: "d1-differenzenquotient", kind: "secant", tracks: ["T", "NT"] },
    { id: "d2-differenzialquotient", kind: "tangent-limit", tracks: ["T", "NT"] },
    { id: "d3-ableitungsfunktion", kind: "derivative-graph", tracks: ["T", "NT"] },
    { id: "d4-ableitungsregeln", kind: "derivative-rules", tracks: ["T", "NT"] },
    { id: "d5-tangente", kind: "tangent-line", tracks: ["T", "NT"] },
    { id: "d6-monotonie-extrempunkte", kind: "monotonic-extrema", tracks: ["T", "NT"] },
    { id: "d7-kruemmung-wendepunkte", kind: "curvature", tracks: ["T", "NT"] },
    { id: "d8-kurvendiskussion", kind: "curve-sketch", tracks: ["T", "NT"] },
    { id: "d9-parameter", kind: "deriv-parameter", tracks: ["T"] },
  ],
});

/* ─── Regressionen: die Fachfehler, die die Reviews gefunden haben ─────── */

/** The text as the learner reads it: without tags, with decoded entities. */
const asText = (html: string): string =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

/** Every sign of a second derivative a text names, with its place. */
const SIGNS = /[fy]″[^.;:]{0,14}?([<>])\s*0/g;

/** Every curvature a text names, in both word forms. */
const CURVATURES = /(links|rechts)(?:ge)?krümm(?:ung|t)/gi;

/** The parts of a text: one sentence, list item or paragraph each. */
function segments(html: string): string[] {
  // The entities are read before the text is cut: "&gt;" holds a semicolon.
  return asText(html.replace(/<\/(?:li|p|div|ul|ol)>/gi, " . ")).split(/[.;!?]+(?=\s|$)/);
}

/**
 * The curvature a text names next to a sign of f″: f″ > 0 is linksgekrümmt,
 * f″ < 0 is rechtsgekrümmt. Every word belongs to the sign before it, or,
 * when there is none, to the sign after it.
 */
function curvatureWords(text: string): Array<{ word: "links" | "rechts"; sign: "<" | ">" }> {
  const words: Array<{ word: "links" | "rechts"; sign: "<" | ">" }> = [];
  for (const plain of segments(text)) {
    const signs = [...plain.matchAll(SIGNS)].map((match) => ({
      at: match.index ?? 0,
      sign: match[1] as "<" | ">",
    }));
    if (!signs.length) continue;
    for (const match of plain.matchAll(CURVATURES)) {
      const at = match.index ?? 0;
      const before = signs.filter((sign) => sign.at < at).pop();
      const sign = before ?? signs[0];
      words.push({ word: (match[1] ?? "").toLowerCase() as "links" | "rechts", sign: sign.sign });
    }
  }
  return words;
}

/** f″ > 0 heißt linksgekrümmt, f″ < 0 rechtsgekrümmt. */
const SIGN_OF = { links: ">", rechts: "<" } as const;

/** One lesson of this stage. */
const lessonOf = (id: string) => {
  const lesson = STAGE_DIFFERENZIAL.lessons.find((candidate) => candidate.id === id);
  if (!lesson) throw new Error("Lektion " + id + " fehlt");
  return lesson;
};

/** One generator of a lesson. */
const generatorOf = (lessonId: string, generatorId: string) => {
  const lesson = lessonOf(lessonId);
  const generator = lesson.exercises.find((candidate) => candidate.id === generatorId);
  if (!generator) throw new Error("Aufgabengenerator " + generatorId + " fehlt");
  return generator;
};

describe("Etappe 3: Krümmung, Wendepunkte und Tangente", () => {
  const d4 = lessonOf("d4-ableitungsregeln");
  const d5 = lessonOf("d5-tangente");
  const d7 = lessonOf("d7-kruemmung-wendepunkte");

  it("d7: die Lektion verknüpft Krümmung und Vorzeichen von f″ richtig", () => {
    const texts = [
      d7.explanationHtml,
      ...d7.formulas.map((formula) => formula.html),
      ...d7.lab.readouts.map((readout) => readout.label),
      ...d7.lab.goals.map((goal) => goal.text),
    ];
    let pairs = 0;
    for (const text of texts) {
      for (const pair of curvatureWords(asText(text))) {
        expect(pair.sign, d7.id + ": " + pair.word + "gekrümmt bei f″ " + pair.sign + " 0").toBe(
          SIGN_OF[pair.word],
        );
        pairs++;
      }
    }
    expect(pairs, d7.id + ": die Lektion nennt keine Krümmung mit Vorzeichen").toBeGreaterThan(4);
  });

  it("d7: die gezogenen Aufgaben nennen die Krümmung richtig", () => {
    for (const level of [1, 2] as const) {
      for (let counter = 1; counter <= 80; counter++) {
        for (const generator of d7.exercises) {
          const task = generator.make(createRng(seedFrom(d7.id + ":" + level + ":" + counter)), level);
          const where = d7.id + "/" + generator.id + " L" + level + " #" + counter;
          const parts = [
            task.prompt,
            ...task.given,
            task.formulaHint ?? "",
            ...task.steps,
            ...task.fields.map((field) => field.label),
          ];
          for (const part of parts) {
            for (const pair of curvatureWords(asText(part))) {
              expect(pair.sign, where + ": " + pair.word + "gekrümmt bei f″ " + pair.sign + " 0").toBe(
                SIGN_OF[pair.word],
              );
            }
          }
          if (generator.id !== "kruemmung") continue;
          const field = task.fields.find((candidate) => candidate.label.startsWith("Linkskrümmung"));
          expect(field, where).toBeDefined();
          expect(field?.label, where).toBe("Linkskrümmung für x &gt;");
          if (field?.kind === "number") expect(field.answer, where).toBe(0);
          expect(task.steps[task.steps.length - 1], where).toContain(
            "Linkskrümmung für alle x größer als 0",
          );
        }
      }
    }
  });

  it("d7: das Labor zeigt und prüft die Linkskrümmung bei f″ > 0", () => {
    const lab = d7.lab;
    const at = (x0: number) => ({ ...defaultLabValues(lab), fkt: 0, x0 });
    const readouts = (x0: number) => computeReadouts(lab, at(x0));
    expect(readouts(1).kruemmung, d7.id).toBe("Linkskrümmung");
    expect(readouts(-1).kruemmung, d7.id).toBe("Rechtskrümmung");
    const goal = lab.goals.find((candidate) => candidate.id === "linkskurve");
    expect(goal?.text, d7.id).toContain("Linkskrümmung");
    expect(goal?.check(at(1), readouts(1)), d7.id).toBe(true);
    expect(goal?.check(at(-1), readouts(-1)), d7.id).toBe(false);
    const view = DIFFERENZIAL_VIEWS.curvature;
    expect(view.render(at(1), readouts(1)), d7.id).toContain("Linkskrümmung");
    expect(view.render(at(1), readouts(1)), d7.id).not.toContain("Rechtskrümmung");
    expect(view.render(at(-1), readouts(-1)), d7.id).toContain("Rechtskrümmung");
    expect(view.render(at(-1), readouts(-1)), d7.id).not.toContain("Linkskrümmung");
  });

  it("d5: die Tangente L2 rechnet an der Stelle, die die Frage nennt", () => {
    const generator = generatorOf(d5.id, "tangentengleichung");
    for (let counter = 1; counter <= 80; counter++) {
      const task = generator.make(createRng(seedFrom(d5.id + ":2:" + counter)), 2);
      const where = d5.id + "/tangentengleichung L2 #" + counter;
      const mentioned = /x = (−?[\d.,]+) m/.exec(task.prompt);
      expect(mentioned, where + ": die Frage nennt keine Stelle").not.toBeNull();
      const said = mentioned?.[1] ?? "";
      const x = Number(said.replace(",", ".").replace("−", "-"));
      expect(task.given.join(" "), where).toContain("Stelle: x = " + said + " m");
      const height = -x * x + 6 * x;
      const slope = -2 * x + 6;
      const answers = task.fields.map((field) => (field.kind === "number" ? field.answer : 0));
      expect(answers[0], where).toBeCloseTo(height, 9);
      expect(answers[1], where).toBeCloseTo(slope, 9);
      expect(answers[2], where).toBeCloseTo(9, 9);
      expect(answers[3], where).toBeCloseTo(3, 9);
      expect(task.steps[0], where).toContain("y(" + x + ")");
      expect(task.steps[0], where).toContain(fmt(height) + " m");
      expect(task.steps[1], where).toContain("y′(" + x + ") = " + fmt(slope));
    }
  });

  it("d5: die Tangente L1 schreibt die Klammer (x − x₀) richtig", () => {
    const generator = generatorOf(d5.id, "tangentengleichung");
    for (let counter = 1; counter <= 80; counter++) {
      const task = generator.make(createRng(seedFrom(d5.id + ":1:" + counter)), 1);
      const where = d5.id + "/tangentengleichung L1 #" + counter;
      const x0 = task.meta?.x0 ?? 0;
      const m = 2 * x0;
      const b = -x0 * x0;
      const bracket = x0 === 0 ? "x" : x0 > 0 ? "(x − " + x0 + ")" : "(x + " + -x0 + ")";
      expect(task.steps[1], where).toContain(fmt(m) + "·" + bracket);
      expect(task.steps[1], where).toContain("= " + fmt(m) + "x " + (b < 0 ? "− " + -b : "+ " + b));
    }
  });

  it("d4: die Zusammenfassung nennt die gezogene Stückzahl", () => {
    const generator = generatorOf(d4.id, "faktorregel");
    for (let counter = 1; counter <= 80; counter++) {
      const task = generator.make(createRng(seedFrom(d4.id + ":2:" + counter)), 2);
      const where = d4.id + "/faktorregel L2 #" + counter;
      const t = task.meta?.t ?? 0;
      const summary = task.steps[task.steps.length - 1];
      expect(summary, where).toContain("bei " + t + " Stück");
      expect(summary, where).toContain(fmt(3 * t * t - 12 * t + 9) + " Euro");
      expect(task.steps[2], where).toContain("K′(" + t + ")");
    }
  });
});
