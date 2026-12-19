import type { LabDefinition, LabKind } from "../model/types";
import { choice, goal, read } from "./kit";

export interface ExperimentCase {
  name: string;
  observation: string;
  /** Index der richtigen Antwort in `options`. */
  answer: number;
}

export interface Experiment {
  title: string;
  options: string[];
  cases: ExperimentCase[];
}

/** Die Anleitung, wenn eine Lernbereichs-Datei keine eigene nennt. */
export const DEFAULT_EXPERIMENT_INTRO =
  "Wähle einen Fall, entscheide, was du erwartest, und starte den Modellversuch.";

/**
 * Ein Modellversuch: Der Lernende wählt einen Fall und eine Vermutung, startet
 * den Versuch und liest erst dann die Beobachtung. Die Auswertung vergleicht
 * die Vermutung mit dem Modell. Die drei Ziele verlangen je einen richtig
 * vorausgesagten und geprüften Fall; ohne Start ist keines erreicht.
 */
export function experimentLab(kind: LabKind, exp: Experiment, intro: string): LabDefinition {
  return {
    kind,
    title: exp.title,
    intro,
    params: [
      choice("case", "Fall / Probe", exp.cases.map((c, i) => `Fall ${i + 1}: ${c.name}`)),
      choice("prediction", "Deine Vermutung", ["Noch nicht gewählt", ...exp.options]),
      { type: "state", key: "observed", value: 0, resetOnChange: true },
    ],
    readouts: [
      read("status", "Versuchsstand", (v) =>
        v.observed === 0
          ? "Vermutung wählen, dann „Modellversuch starten“ klicken."
          : exp.cases[v.case].observation,
      ),
      read("verdict", "Auswertung", (v) =>
        v.observed === 0
          ? "noch nicht geprüft"
          : v.prediction - 1 === exp.cases[v.case].answer
            ? "Vermutung bestätigt"
            : "Vermutung passt nicht – Erklärung vergleichen",
      ),
    ],
    goals: [0, 1, 2].map((i) =>
      goal(
        `case-${i}`,
        `Fall ${i + 1} richtig voraussagen und prüfen`,
        (v) => v.case === i && v.observed === 1 && v.prediction - 1 === exp.cases[i].answer,
      ),
    ),
    actions: [
      {
        id: "run",
        label: "Modellversuch starten",
        apply: (v) => (v.prediction === 0 ? v : { ...v, observed: 1 }),
      },
    ],
  };
}

/** Alle Modellversuche einer Lernbereichs-Datei als Labore, mit eigener Anleitung je Versuch. */
export function experimentLabs(
  experiments: Record<string, Experiment>,
  intros: Record<string, string> = {},
): Record<string, LabDefinition> {
  return Object.fromEntries(
    Object.entries(experiments).map(([kind, exp]) => [
      kind,
      experimentLab(kind, exp, intros[kind] ?? DEFAULT_EXPERIMENT_INTRO),
    ]),
  );
}

/** Gültige Werte für Tests der Modellversuche. */
export function experimentWitness(exp: Experiment, goalIndex: number): Record<string, number> {
  return { case: goalIndex, prediction: exp.cases[goalIndex].answer + 1, observed: 1 };
}
