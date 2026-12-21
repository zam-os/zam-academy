import type { LabGoalStatus } from "./flow-lab";

export type HouseholdOwner = "sam" | "alex" | "shared";
export type AbsenceScenario = "none" | "sam-away" | "alex-away";

export interface MentalLoadChainSpec {
  readonly id: "laundry" | "appointments" | "groceries" | "bills";
  readonly title: string;
  readonly cognitiveExample: string;
  readonly executionExample: string;
}

export const MENTAL_LOAD_CHAINS: readonly MentalLoadChainSpec[] = [
  {
    id: "laundry",
    title: "Wäsche & Nachkauf",
    cognitiveExample: "Füllstand & Wetter merken, Waschmittel nachbestellen, 60-°C-Lappen im Blick behalten",
    executionExample: "Maschine anstellen und Wäsche aufhängen",
  },
  {
    id: "appointments",
    title: "Termine & Vorsorge",
    cognitiveExample: "Impf-/Arzttermine, Kita-/Schulfristen rechtzeitig im Voraus planen & erinnern",
    executionExample: "Termin wahrnehmen und Kind bringen/abholen",
  },
  {
    id: "groceries",
    title: "Einkauf & Vorrat",
    cognitiveExample: "Vorräte prüfen, Verbrauchsdaten sichten, Essensplan & Einkaufsliste erstellen",
    executionExample: "Mit der Liste im Supermarkt einkaufen",
  },
  {
    id: "bills",
    title: "Post, Fristen & Nebenkosten",
    cognitiveExample: "Briefkasten sichten, Kündigungs- und Zahlungsfristen überwachen, Belege ablegen",
    executionExample: "Überweisung ausführen",
  },
];

export interface ChainAssignment {
  readonly anticipate: HouseholdOwner;
  readonly monitor: HouseholdOwner;
  readonly execute: HouseholdOwner;
  readonly hasChecklist: boolean;
}

export interface MentalLoadLabInput {
  readonly absence: AbsenceScenario;
  readonly chains: Readonly<Record<MentalLoadChainSpec["id"], ChainAssignment>>;
}

export interface ChainDiagnosis {
  readonly spec: MentalLoadChainSpec;
  readonly splitResponsibility: boolean;
  readonly uncoveredInAbsence: boolean;
  readonly uncoveredReason: string | null;
}

export interface MentalLoadLabResult {
  readonly samCognitiveCount: number;
  readonly alexCognitiveCount: number;
  readonly sharedCognitiveCount: number;
  readonly splitChainsCount: number;
  readonly uncoveredCount: number;
  readonly diagnoses: readonly ChainDiagnosis[];
  readonly summary: string;
  readonly notes: readonly string[];
}

/**
 * Starting scenario for Alex & Sam: execution is already split 50/50 (2 Alex, 2 Sam),
 * but invisible cognitive phases (Anticipate + Monitor, Daminger 2019) rest heavily on Sam
 * without documented handoffs — so Sam being away for 1 week leaves multiple blind spots.
 */
export const INITIAL_MENTALLOAD_INPUT: MentalLoadLabInput = {
  absence: "none",
  chains: {
    laundry: { anticipate: "sam", monitor: "sam", execute: "alex", hasChecklist: false },
    appointments: { anticipate: "sam", monitor: "sam", execute: "sam", hasChecklist: false },
    groceries: { anticipate: "sam", monitor: "sam", execute: "alex", hasChecklist: false },
    bills: { anticipate: "sam", monitor: "sam", execute: "sam", hasChecklist: false },
  },
};

/**
 * Evaluates cognitive household labor phases (Daminger, 2019) strictly in terms of
 * observable structural properties — split cognitive/execution chains and uncovered
 * planning/monitoring gaps during one person's absence — intentionally avoiding any
 * artificial "stress score" or "fairness index" (concept § 2.7 & § 5.3).
 */
export function evaluateMentalLoad(input: MentalLoadLabInput): MentalLoadLabResult {
  let samCognitiveCount = 0;
  let alexCognitiveCount = 0;
  let sharedCognitiveCount = 0;

  const diagnoses: ChainDiagnosis[] = MENTAL_LOAD_CHAINS.map((spec) => {
    const a = input.chains[spec.id];
    for (const owner of [a.anticipate, a.monitor]) {
      if (owner === "sam") samCognitiveCount++;
      else if (owner === "alex") alexCognitiveCount++;
      else sharedCognitiveCount++;
    }

    // A chain is "split" when one person executes while the other still holds the mental planning/monitoring
    const splitResponsibility =
      (a.execute === "alex" && (a.anticipate === "sam" || a.monitor === "sam")) ||
      (a.execute === "sam" && (a.anticipate === "alex" || a.monitor === "alex"));

    let uncoveredInAbsence = false;
    let uncoveredReason: string | null = null;
    if (input.absence === "sam-away") {
      const samSoleCognitive = a.anticipate === "sam" || a.monitor === "sam";
      if (samSoleCognitive && !a.hasChecklist) {
        uncoveredInAbsence = true;
        uncoveredReason =
          "Sam fällt 1 Woche aus: Planungs- oder Überwachungsschritt liegt allein bei Sam und hat keine sichtbare Übergabe/Checkliste.";
      }
    } else if (input.absence === "alex-away") {
      const alexSoleCognitive = a.anticipate === "alex" || a.monitor === "alex";
      if (alexSoleCognitive && !a.hasChecklist) {
        uncoveredInAbsence = true;
        uncoveredReason =
          "Alex fällt 1 Woche aus: Planungs- oder Überwachungsschritt liegt allein bei Alex und hat keine sichtbare Übergabe/Checkliste.";
      }
    }

    return {
      spec,
      splitResponsibility,
      uncoveredInAbsence,
      uncoveredReason,
    };
  });

  const splitChainsCount = diagnoses.filter((d) => d.splitResponsibility).length;
  const uncoveredCount = diagnoses.filter((d) => d.uncoveredInAbsence).length;

  const notes: string[] = [];
  if (splitChainsCount > 0) {
    notes.push(
      `Gespaltene Zuständigkeit in ${splitChainsCount} ${splitChainsCount === 1 ? "Kette" : "Ketten"}: Eine Person führt aus, aber die andere Person muss noch mitdenken, erinnern oder nachkaufen.`,
    );
  }
  if (input.absence !== "none" && uncoveredCount > 0) {
    notes.push(
      `Ausfall-Stresstest (${input.absence === "sam-away" ? "Sam unterwegs" : "Alex unterwegs"}): ${uncoveredCount} ${uncoveredCount === 1 ? "Kette hat" : "Ketten haben"} unbesetzte Erinnerungs- oder Überwachungslücken ohne sichtbare Checkliste.`,
    );
  }
  if (splitChainsCount === 0 && uncoveredCount === 0) {
    notes.push(
      input.absence === "none"
        ? "Geschlossene Ketten: In keiner Aufgabe muss eine Person für die Ausführung der anderen mitdenken. Prüfe jetzt den Ausfall-Stresstest!"
        : "Ausfallsicher gelöst: Keine gespaltenen Ketten und alle laufenden Planungs- und Überwachungsschritte bleiben auch bei einwöchiger Abwesenheit abgedeckt.",
    );
  }

  const summary =
    uncoveredCount > 0
      ? `Ausfall-Lücke erkannt: ${uncoveredCount} von 4 Ketten geraten ohne Übergabe ins Stocken.`
      : splitChainsCount > 0
        ? `Unsichtbare Last sichtbar: ${splitChainsCount} gespaltene ${splitChainsCount === 1 ? "Kette" : "Ketten"} (Ausführung ≠ Planung/Überwachung).`
        : "Geschlossene, transparente Zuständigkeiten ohne unbesetzte Lücken.";

  return {
    samCognitiveCount,
    alexCognitiveCount,
    sharedCognitiveCount,
    splitChainsCount,
    uncoveredCount,
    diagnoses,
    summary,
    notes,
  };
}

export function evaluateMentalLoadGoals(input: MentalLoadLabInput): readonly LabGoalStatus[] {
  const ev = evaluateMentalLoad(input);
  const alexFullChain = MENTAL_LOAD_CHAINS.some((spec) => {
    const a = input.chains[spec.id];
    return a.anticipate === "alex" && a.monitor === "alex" && a.execute === "alex";
  });
  const samFullChain = MENTAL_LOAD_CHAINS.some((spec) => {
    const a = input.chains[spec.id];
    return a.anticipate === "sam" && a.monitor === "sam" && a.execute === "sam";
  });

  return [
    {
      id: "expose-absence-gap",
      label:
        "Unsichtbare Ausfall-Lücken aufdecken: Den Stresstest „Sam ist 1 Woche unterwegs“ einschalten und mindestens 2 unbesetzte Planungs-/Überwachungslücken sichtbar machen.",
      reached: input.absence === "sam-away" && ev.uncoveredCount >= 2,
    },
    {
      id: "close-split-chains",
      label:
        "Gespaltene Zuständigkeiten schließen: Alle 4 Ketten so ordnen, dass niemand mehr für die Ausführung der anderen Person im Kopf mitüberwachen muss (0 gespaltene Ketten) und beide Personen mindestens je eine komplette Kette tragen.",
      reached: ev.splitChainsCount === 0 && alexFullChain && samFullChain,
    },
    {
      id: "resilient-handoff",
      label:
        "Vertretung ausfallsicher machen: Bei aktiviertem Ausfall-Stresstest („Sam unterwegs“ oder „Alex unterwegs“) alle 4 Ketten auf 0 unbesetzte Lücken und 0 gespaltene Ketten bringen.",
      reached:
        input.absence !== "none" &&
        ev.splitChainsCount === 0 &&
        ev.uncoveredCount === 0 &&
        alexFullChain &&
        samFullChain,
    },
  ];
}
