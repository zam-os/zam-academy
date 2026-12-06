import { describe, expect, it } from "vitest";
import { STAGE_WAHRSCHEINLICHKEIT } from "../src/curriculum/stage-6-wahrscheinlichkeit";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { LabView } from "../src/lab/svg";
import { WAHRSCHEINLICHKEIT_VIEWS } from "../src/lab/views-wahrscheinlichkeit";
import { checkStage } from "./stage-harness";
import { GOAL_WITNESSES_STAGE_6 } from "./witnesses-stage-6";

/**
 * The contract of this stage (Lernbereich, lesson ids, lab kinds and
 * Ausbildungsrichtungen) lives in the stage file's header comment.
 */
checkStage({
  stage: STAGE_WAHRSCHEINLICHKEIT,
  views: WAHRSCHEINLICHKEIT_VIEWS as unknown as Record<string, LabView>,
  witnesses: GOAL_WITNESSES_STAGE_6,
  lb: { NT: 4 },
  lessons: [
    { id: "w1-zufallsexperiment", kind: "sample-space", tracks: ["NT"] },
    { id: "w2-ereignisse", kind: "venn-events", tracks: ["NT"] },
    { id: "w3-haeufigkeiten", kind: "frequency-sim", tracks: ["NT"] },
    { id: "w4-laplace", kind: "laplace", tracks: ["NT"] },
    { id: "w5-baumdiagramm", kind: "tree-paths", tracks: ["NT"] },
    { id: "w6-vierfeldertafel", kind: "four-field", tracks: ["NT"] },
  ],
});

describe("w2-ereignisse: Das Beispiel rechnet richtig", () => {
  const lesson = STAGE_WAHRSCHEINLICHKEIT.lessons.find((l) => l.id === "w2-ereignisse")!;
  const example = /<div class="example">([\s\S]*?)<\/div>/.exec(lesson.explanationHtml)![1];

  it("nennt zu jeder Anzahl die passende Wahrscheinlichkeit", () => {
    const n = Number(/mit (\d+) Schülerinnen/.exec(example)![1]);
    const a = Number(/sind (\d+) Mädchen/.exec(example)![1]);
    const b = Number(/und (\d+) Mitglieder/.exec(example)![1]);
    const schnitt = Number(/; (\d+) Mädchen sind im Ausschuss/.exec(example)![1]);
    expect([n, a, b, schnitt]).toEqual([30, 18, 12, 9]);
    // Jedes Verhältnis „a : b = c“ im Beispiel muss aufgehen.
    for (const match of example.matchAll(/(\d+)\s*:\s*(\d+)\s*=\s*(\d+,\d+)/g)) {
      const wert = Number(match[3].replace(",", "."));
      expect(Number(match[1]) / Number(match[2]), match[0]).toBeCloseTo(wert, 2);
    }
    // Das Gegenereignis Ā hat n − a Elemente, nicht die Zahl des Rests.
    const gegen = /P\(Ā\)\s*=\s*(\d+)\s*:\s*(\d+)\s*=\s*(\d+,\d+)/.exec(example)!;
    expect(Number(gegen[1])).toBe(n - a);
    expect(Number(gegen[2])).toBe(n);
    expect(Number(gegen[3].replace(",", "."))).toBeCloseTo((n - a) / n, 2);
    // Der Rest liegt in Ā ∩ B̄, nicht in Ā.
    const rest = /Der Rest \((\d+)\)[^.]*Ā ∩ B̄/.exec(example)!;
    expect(Number(rest[1])).toBe(n - (a + b - schnitt));
  });
});

describe("w6-vierfeldertafel: Die vier Felder heißen A und B̄, nicht A und Ā", () => {
  const lesson = STAGE_WAHRSCHEINLICHKEIT.lessons.find((l) => l.id === "w6-vierfeldertafel")!;

  /** Alle Texte der Lektion, auch die der erzeugten Aufgaben. */
  const alleTexte = (): string[] => {
    const texte: string[] = [
      lesson.title,
      lesson.subtitle,
      lesson.whyItMatters,
      lesson.explanationHtml,
      ...lesson.formulas.flatMap((formula) => [formula.name, formula.html, formula.quantities ?? ""]),
      lesson.quiz.question,
      ...lesson.quiz.options,
      lesson.quiz.explanation,
      lesson.lab.title,
      lesson.lab.intro,
      ...lesson.lab.params.map((param) => (param as { label?: string }).label ?? ""),
      ...lesson.lab.readouts.map((readout) => readout.label),
      ...lesson.lab.goals.map((goal) => goal.text),
    ];
    for (const exercise of lesson.exercises) {
      for (const level of [1, 2] as const) {
        for (let counter = 1; counter <= 20; counter++) {
          const task = exercise.make(createRng(seedFrom(`w6-vierfeldertafel:${level}:${counter}`)), level);
          texte.push(task.prompt, ...task.given, task.formulaHint ?? "", ...task.steps);
          for (const field of task.fields) {
            texte.push(field.label);
            if (field.kind === "choice") texte.push(...field.options);
          }
        }
      }
    }
    return texte;
  };

  it("kommt ohne „A und Ā“ und „P(A ∩ Ā)“ aus", () => {
    for (const text of alleTexte()) {
      expect(text, "A und Ā").not.toContain("A und Ā");
      expect(text, "P(A ∩ Ā)").not.toContain("P(A ∩ Ā)");
    }
  });

  it("nennt die Felder mit B̄", () => {
    const texte = alleTexte().join(" ");
    expect(texte).toContain("A und B̄");
    expect(texte).toContain("Ā und B̄");
  });
});

describe("Etappe 6: Schreibweise und Slip-Werte", () => {
  it("schreibt „Das empirische Gesetz der großen Zahlen“", () => {
    const haeufigkeiten = STAGE_WAHRSCHEINLICHKEIT.lessons.find((l) => l.id === "w3-haeufigkeiten")!;
    expect(haeufigkeiten.explanationHtml).toContain("Das <strong>empirische Gesetz der großen Zahlen</strong>");
    expect(haeufigkeiten.explanationHtml).not.toContain("empirisches Gesetz");
    expect(haeufigkeiten.explanationHtml).toContain("zählt im Tabellenkalkulationsprogramm die Spalten aus");
    expect(haeufigkeiten.explanationHtml).not.toContain("auszählen");
  });

  it("bietet in der Urnenaufgabe nur Wahrscheinlichkeiten als Slip an", () => {
    const laplace = STAGE_WAHRSCHEINLICHKEIT.lessons.find((l) => l.id === "w4-laplace")!;
    const urnenmodell = laplace.exercises.find((exercise) => exercise.id === "urnenmodell")!;
    for (const level of [1, 2] as const) {
      for (let counter = 1; counter <= 20; counter++) {
        const task = urnenmodell.make(createRng(seedFrom(`w4-laplace:${level}:${counter}`)), level);
        for (const field of task.fields) {
          if (field.kind !== "number") continue;
          for (const slip of field.slips ?? []) {
            const wo = `urnenmodell L${level}: ${field.label}`;
            expect(slip.value, wo).toBeGreaterThanOrEqual(0);
            expect(slip.value, wo).toBeLessThanOrEqual(1);
          }
        }
      }
    }
  });

  it("nennt n · n als Anzahl der Paare, nicht als Wahrscheinlichkeit", () => {
    const laplace = STAGE_WAHRSCHEINLICHKEIT.lessons.find((l) => l.id === "w4-laplace")!;
    for (const exercise of laplace.exercises) {
      for (const level of [1, 2] as const) {
        for (let counter = 1; counter <= 20; counter++) {
          const task = exercise.make(createRng(seedFrom(`w4-laplace:${level}:${counter}`)), level);
          for (const field of task.fields) {
            if (field.kind !== "number") continue;
            for (const slip of field.slips ?? []) {
              if (!slip.hint.includes("n · n")) continue;
              // n · n ist die Anzahl der geordneten Paare, keine Wahrscheinlichkeit.
              expect(slip.hint, `${exercise.id} L${level}`).toContain("Paare");
              expect(slip.hint, `${exercise.id} L${level}`).toContain("n − 1");
            }
          }
        }
      }
    }
  });
});
