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
    cognitiveExample:
      "Füllstand & Wetter merken (Antizipieren), Waschmittel/Lücken prüfen (Identifizieren), Waschtag festlegen (Entscheiden), Fertigstellung nachhalten (Überwachen)",
    executionExample: "Maschine anstellen, aufhängen und einräumen",
  },
  {
    id: "appointments",
    title: "Termine & Vorsorge",
    cognitiveExample:
      "Impf-/Arzttermine & Kita-Fristen im Blick behalten (Antizipieren), Praxen/Termine suchen (Identifizieren), Termin abstimmen (Entscheiden), Fristen nachhalten (Überwachen)",
    executionExample: "Termin wahrnehmen und Kind bringen/abholen",
  },
  {
    id: "groceries",
    title: "Einkauf & Vorrat",
    cognitiveExample:
      "Vorräte & Verbrauchsdaten vorab sichten (Antizipieren), Zutaten/Alternativen zusammenstellen (Identifizieren), Essensplan wählen (Entscheiden), Einkaufsliste prüfen (Überwachen)",
    executionExample: "Mit der Liste im Supermarkt einkaufen",
  },
  {
    id: "bills",
    title: "Post, Fristen & Nebenkosten",
    cognitiveExample:
      "Kündigungs- & Zahlungsfristen voraussehen (Antizipieren), Tarife/Optionen vergleichen (Identifizieren), Wechsel oder Zahlung festlegen (Entscheiden), Beleg & Abbuchung prüfen (Überwachen)",
    executionExample: "Überweisung ausführen und Beleg abheften",
  },
];

export interface ChainAssignment {
  readonly anticipate: HouseholdOwner;
  readonly identify: HouseholdOwner;
  readonly decide: HouseholdOwner;
  readonly monitor: HouseholdOwner;
  readonly execute: HouseholdOwner;
  readonly hasChecklist: boolean;
}

export interface MentalLoadLabInput {
  readonly absence: AbsenceScenario;
  readonly chains: Readonly<Record<MentalLoadChainSpec["id"], ChainAssignment>>;
}

export type ChainStatus = "uncovered" | "split" | "backup-covered" | "stable";

export interface ChainDiagnosis {
  readonly spec: MentalLoadChainSpec;
  readonly splitResponsibility: boolean;
  readonly uncoveredInAbsence: boolean;
  readonly backupCoveredInAbsence: boolean;
  readonly affectedPhasesInAbsence: readonly string[];
  readonly status: ChainStatus;
  readonly statusLabel: string;
  readonly uncoveredReason: string | null;
}

export interface MentalLoadLabResult {
  readonly samCognitiveCount: number;
  readonly alexCognitiveCount: number;
  readonly sharedCognitiveCount: number;
  readonly splitChainsCount: number;
  readonly uncoveredCount: number;
  readonly backupCoveredCount: number;
  readonly diagnoses: readonly ChainDiagnosis[];
  readonly summary: string;
  readonly notes: readonly string[];
}

/**
 * Starting scenario for Alex & Sam: visible execution is already split 50/50 (2 Alex, 2 Sam),
 * but all 4 invisible cognitive phases (Anticipate, Identify, Decide, Monitor; Daminger 2019)
 * rest entirely on Sam without documented handoffs — so Sam being away for 1 week exposes 4 gaps,
 * and Alex being away exposes 2 execution gaps.
 */
export const INITIAL_MENTALLOAD_INPUT: MentalLoadLabInput = {
  absence: "none",
  chains: {
    laundry: {
      anticipate: "sam",
      identify: "sam",
      decide: "sam",
      monitor: "sam",
      execute: "alex",
      hasChecklist: false,
    },
    appointments: {
      anticipate: "sam",
      identify: "sam",
      decide: "sam",
      monitor: "sam",
      execute: "sam",
      hasChecklist: false,
    },
    groceries: {
      anticipate: "sam",
      identify: "sam",
      decide: "sam",
      monitor: "sam",
      execute: "alex",
      hasChecklist: false,
    },
    bills: {
      anticipate: "sam",
      identify: "sam",
      decide: "sam",
      monitor: "sam",
      execute: "sam",
      hasChecklist: false,
    },
  },
};

const PHASE_ENTRIES: readonly (readonly [keyof Omit<ChainAssignment, "hasChecklist">, string])[] = [
  ["anticipate", "Antizipieren"],
  ["identify", "Identifizieren"],
  ["decide", "Entscheiden"],
  ["monitor", "Überwachen"],
  ["execute", "Ausführen"],
];

function isFullChainOwnedBy(a: ChainAssignment, owner: HouseholdOwner): boolean {
  return (
    a.anticipate === owner &&
    a.identify === owner &&
    a.decide === owner &&
    a.monitor === owner &&
    a.execute === owner
  );
}

/**
 * Evaluates all 4 cognitive household labor phases (Daminger, 2019) plus visible execution
 * strictly in terms of observable structural properties — split chains (including cognitive
 * sole ownership paired with shared execution, or split cognitive phases) and uncovered gaps
 * across ALL 5 phases (including execution!) during one person's absence — intentionally
 * avoiding any artificial "stress score" or "fairness index" (concept § 2.7 & § 5.3).
 */
export function evaluateMentalLoad(input: MentalLoadLabInput): MentalLoadLabResult {
  let samCognitiveCount = 0;
  let alexCognitiveCount = 0;
  let sharedCognitiveCount = 0;

  const awayPerson: "sam" | "alex" | null =
    input.absence === "sam-away" ? "sam" : input.absence === "alex-away" ? "alex" : null;
  const awayName = awayPerson === "sam" ? "Sam" : awayPerson === "alex" ? "Alex" : "";
  const backupName = awayPerson === "sam" ? "Alex" : awayPerson === "alex" ? "Sam" : "";

  const diagnoses: ChainDiagnosis[] = MENTAL_LOAD_CHAINS.map((spec) => {
    const a = input.chains[spec.id];
    const cognitiveOwners: readonly HouseholdOwner[] = [
      a.anticipate,
      a.identify,
      a.decide,
      a.monitor,
    ];
    for (const owner of cognitiveOwners) {
      if (owner === "sam") samCognitiveCount++;
      else if (owner === "alex") alexCognitiveCount++;
      else sharedCognitiveCount++;
    }

    // A chain is cleanly closed ONLY when all 4 cognitive phases AND execution share one consistent owner
    // (all "sam", all "alex", or genuinely all "shared"). Otherwise one person still thinks/decides for another.
    const splitResponsibility = !(
      isFullChainOwnedBy(a, "sam") ||
      isFullChainOwnedBy(a, "alex") ||
      isFullChainOwnedBy(a, "shared")
    );

    const affectedPhasesInAbsence: string[] = [];
    if (awayPerson !== null) {
      for (const [key, label] of PHASE_ENTRIES) {
        if (a[key] === awayPerson) {
          affectedPhasesInAbsence.push(label);
        }
      }
    }

    const uncoveredInAbsence = affectedPhasesInAbsence.length > 0 && !a.hasChecklist;
    const backupCoveredInAbsence = affectedPhasesInAbsence.length > 0 && a.hasChecklist;

    let uncoveredReason: string | null = null;
    if (uncoveredInAbsence) {
      const verb = affectedPhasesInAbsence.length === 1 ? "liegt" : "liegen";
      uncoveredReason = `${awayName} fällt 1 Woche aus: ${affectedPhasesInAbsence.join(", ")} ${verb} allein bei ${awayName} ohne sichtbare Übergabe-Checkliste.`;
    } else if (backupCoveredInAbsence) {
      uncoveredReason = `${backupName} vertritt ${awayName} während der Abwesenheit per Übergabe-Checkliste (${affectedPhasesInAbsence.join(", ")}).`;
    }

    const status: ChainStatus = uncoveredInAbsence
      ? "uncovered"
      : splitResponsibility
        ? "split"
        : backupCoveredInAbsence
          ? "backup-covered"
          : "stable";

    const statusLabel =
      status === "uncovered"
        ? "✕ Ausfall-Lücke"
        : status === "split"
          ? "● Gespalten"
          : status === "backup-covered"
            ? "↻ Vertretung (Checkliste)"
            : "✓ Ganz & stabil";

    return {
      spec,
      splitResponsibility,
      uncoveredInAbsence,
      backupCoveredInAbsence,
      affectedPhasesInAbsence,
      status,
      statusLabel,
      uncoveredReason,
    };
  });

  const splitNames = diagnoses.filter((d) => d.splitResponsibility).map((d) => d.spec.title);
  const uncoveredNames = diagnoses.filter((d) => d.uncoveredInAbsence).map((d) => d.spec.title);
  const backupNames = diagnoses.filter((d) => d.backupCoveredInAbsence).map((d) => d.spec.title);

  const splitChainsCount = splitNames.length;
  const uncoveredCount = uncoveredNames.length;
  const backupCoveredCount = backupNames.length;

  const notes: string[] = [];
  if (splitChainsCount > 0) {
    notes.push(
      `Gespaltene Zuständigkeit in ${splitChainsCount} ${splitChainsCount === 1 ? "Kette" : "Ketten"} (${splitNames.join(", ")}): Die vier Kopfarbeits-Phasen (Antizipieren, Identifizieren, Entscheiden, Überwachen) und die Ausführung liegen nicht geschlossen in einer Hand bzw. wirklich gemeinsam.`,
    );
  }
  if (awayPerson !== null && uncoveredCount > 0) {
    notes.push(
      `Ausfall-Stresstest (${awayName} unterwegs): ${uncoveredCount} ${uncoveredCount === 1 ? "Kette hat" : "Ketten haben"} unvorbereitete Ausfall-Lücken in Planung oder Ausführung ohne sichtbare Checkliste (${uncoveredNames.join(", ")}).`,
    );
  }
  if (awayPerson !== null && uncoveredCount === 0 && backupCoveredCount > 0) {
    notes.push(
      `Vertretung vorbereitet (${awayName} unterwegs): ${4 - backupCoveredCount} ${4 - backupCoveredCount === 1 ? "Kette läuft" : "Ketten laufen"} regulär weiter; ${backupCoveredCount} ${backupCoveredCount === 1 ? "Kette" : "Ketten"} (${backupNames.join(", ")}) übernimmt ${backupName} vorübergehend anhand der sichtbaren Übergabe-Checkliste.`,
    );
  }
  if (splitChainsCount === 0 && uncoveredCount === 0) {
    notes.push(
      awayPerson === null
        ? "Geschlossene 4-Phasen-Ketten: In keiner Aufgabe muss eine Person still für die andere mitdenken oder nachhaken. Prüfe jetzt den Ausfall-Stresstest!"
        : `Keine gespaltenen Ketten und 0 unvorbereitete Ausfall-Lücken — alle betroffenen Planungs- und Ausführungsschritte von ${awayName} sind über sichtbare Checklisten vertretungsfähig.`,
    );
  }

  const summary =
    uncoveredCount > 0
      ? `Ausfall-Lücke erkannt: ${uncoveredCount} von 4 Ketten geraten ohne Übergabe ins Stocken (${uncoveredNames.join(", ")}).`
      : splitChainsCount > 0
        ? `Unsichtbare Last sichtbar: ${splitChainsCount} gespaltene ${splitChainsCount === 1 ? "Kette" : "Ketten"} (${splitNames.join(", ")}).`
        : backupCoveredCount > 0
          ? `Vertretung vorbereitet: 0 unvorbereitete Ausfall-Lücken (${backupCoveredCount} ${backupCoveredCount === 1 ? "Kette" : "Ketten"} per Checkliste vertreten).`
          : "Geschlossene, transparente 4-Phasen-Zuständigkeiten ohne unbesetzte Lücken.";

  return {
    samCognitiveCount,
    alexCognitiveCount,
    sharedCognitiveCount,
    splitChainsCount,
    uncoveredCount,
    backupCoveredCount,
    diagnoses,
    summary,
    notes,
  };
}

export function evaluateMentalLoadGoals(input: MentalLoadLabInput): readonly LabGoalStatus[] {
  const ev = evaluateMentalLoad(input);
  const alexFullChain = MENTAL_LOAD_CHAINS.some((spec) =>
    isFullChainOwnedBy(input.chains[spec.id], "alex"),
  );
  const samFullChain = MENTAL_LOAD_CHAINS.some((spec) =>
    isFullChainOwnedBy(input.chains[spec.id], "sam"),
  );

  return [
    {
      id: "expose-absence-gap",
      label:
        "Unsichtbare Ausfall-Lücken aufdecken: Den Stresstest „Sam ist 1 Woche unterwegs“ einschalten und mindestens 2 unvorbereitete Lücken in den 4 Kopfarbeits-Phasen oder der Ausführung sichtbar machen.",
      reached: input.absence === "sam-away" && ev.uncoveredCount >= 2,
    },
    {
      id: "close-split-chains",
      label:
        "Gespaltene 4-Phasen-Ketten schließen: Alle 4 Ketten so ordnen, dass alle vier Kopfarbeits-Phasen und die Ausführung geschlossen zusammenliegen (0 gespaltene Ketten) und sowohl Alex als auch Sam mindestens je eine komplette Kette tragen.",
      reached: ev.splitChainsCount === 0 && alexFullChain && samFullChain,
    },
    {
      id: "resilient-handoff",
      label:
        "Vertretung ausfallsicher vorbereiten: Bei aktiviertem Ausfall-Stresstest („Sam unterwegs“ oder „Alex unterwegs“) 0 gespaltene Ketten und 0 unvorbereitete Ausfall-Lücken erreichen (inkl. Checkliste für die betroffenen Ketten).",
      reached:
        input.absence !== "none" &&
        ev.splitChainsCount === 0 &&
        ev.uncoveredCount === 0 &&
        alexFullChain &&
        samFullChain,
    },
  ];
}
