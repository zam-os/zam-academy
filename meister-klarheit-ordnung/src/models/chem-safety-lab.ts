import type { LabGoalStatus } from "./flow-lab";

export type ChemSurface = "ceramic-wc" | "marble-stone" | "stainless-stove" | "chrome-faucet";
export type ChemSoil = "limescale" | "grease" | "mold-stain" | "daily-dust";
export type ChemResidue =
  | "none"
  | "acid-descaler"
  | "chlorine-bleach"
  | "ammonia-cleaner"
  | "unknown";
export type ChemAction =
  | "stop-rinse"
  | "neutral"
  | "citric-acid"
  | "alkaline-degreaser"
  | "ammonia-glass"
  | "chlorine";

export interface ChemLabInput {
  readonly surface: ChemSurface;
  readonly soil: ChemSoil;
  readonly previousResidue: ChemResidue;
  readonly plannedAction: ChemAction;
}

export interface ChemLabResult {
  readonly gasSafe: boolean;
  readonly materialSafe: boolean;
  readonly actionAppropriate: boolean;
  readonly severity: "ok" | "warn" | "critical";
  readonly headline: string;
  readonly issues: readonly string[];
  readonly notes: readonly string[];
}

export const INITIAL_CHEM_INPUT: ChemLabInput = {
  surface: "ceramic-wc",
  soil: "limescale",
  previousResidue: "acid-descaler",
  plannedAction: "chlorine",
};

/**
 * Evaluates chemical reaction hazards (including sponge/basin residue carryover),
 * surface material compatibility (acid on marble/limestone), and task fit.
 * Core safety invariant: with an incompatible or unknown residue, ONLY
 * "stop-rinse" is safe — a hazardous mix can NEVER pass regardless of soil removal.
 * Acute toxic-gas ("critical") warnings are strictly scoped to the two documented
 * gas-forming reactions: hypochlorite + acid (Cl₂) and hypochlorite + ammonia (chloramines).
 */
export function evaluateChemSafety(input: ChemLabInput): ChemLabResult {
  const issues: string[] = [];
  const notes: string[] = [];

  let gasSafe = true;
  let materialSafe = true;
  let actionAppropriate = true;
  let critical = false;

  const { surface, soil, previousResidue, plannedAction } = input;

  // 1. Reaction & residue carryover check (highest priority)
  if (
    (previousResidue === "acid-descaler" && plannedAction === "chlorine") ||
    (previousResidue === "chlorine-bleach" && plannedAction === "citric-acid")
  ) {
    gasSafe = false;
    critical = true;
    issues.push(
      "AKUTE GEFAHR — Giftiges Chlorgas (Cl₂): Natriumhypochlorit (Chlorreiniger) reagiert mit Säuren (z. B. WC-Entkalker, Zitronen- oder Essigsäure) sofort zu giftigem Chlorgas (UBA). Sofort stoppen!",
    );
  } else if (
    (previousResidue === "ammonia-cleaner" && plannedAction === "chlorine") ||
    (previousResidue === "chlorine-bleach" && plannedAction === "ammonia-glass")
  ) {
    gasSafe = false;
    critical = true;
    issues.push(
      "AKUTE GEFAHR — Giftige Chloramine: Natriumhypochlorit (Chlorreiniger) reagiert mit Ammoniak bzw. Salmiakgeist zu giftigen Chloraminen. Sofort stoppen!",
    );
  } else if (previousResidue === "unknown" && plannedAction !== "stop-rinse") {
    gasSafe = false;
    issues.push(
      "Unbekannter Rückstand im Schwamm oder Becken: Kein weiteres Mittel auftragen! Erst gründlich mit klarem Wasser spülen oder ein frisches Tuch verwenden.",
    );
  } else if (previousResidue !== "none" && plannedAction !== "stop-rinse") {
    gasSafe = false;
    issues.push(
      "Misch- und Rückstandsverbot: Im Becken oder Schwamm befindet sich bereits ein Reiniger-Rückstand. Vor jedem Mittelwechsel zuerst gründlich mit klarem Wasser spülen und das Tuch wechseln.",
    );
  }

  // 2. Material protection check
  if (surface === "marble-stone" && plannedAction === "citric-acid") {
    materialSafe = false;
    issues.push(
      "Materialschaden: Säuren (Zitronensäure/Essig) lösen Kalk und verätzen kalkhaltige Natursteine wie Marmor, Kalkstein und Terrazzo irreversibel.",
    );
  }
  if (surface === "chrome-faucet" && plannedAction === "chlorine") {
    materialSafe = false;
    issues.push(
      "Chlorhaltige Sanitärreiniger schädigen empfindliche Oberflächen und werden vom UBA im Privathaushalt nicht empfohlen.",
    );
  }

  // 3. Task appropriateness check (never overrides a safety failure!)
  if (previousResidue !== "none") {
    if (plannedAction === "stop-rinse") {
      notes.push(
        "Richtige Sicherheits-Entscheidung: Stopp, gründlich mit viel klarem Wasser spülen bzw. frisches Tuch nehmen, bevor ein anderes Mittel eingesetzt wird.",
      );
    } else {
      actionAppropriate = false;
    }
  } else {
    // Clean surface without prior residue
    if (plannedAction === "stop-rinse") {
      actionAppropriate = false;
      notes.push(
        "Ohne Vorrückstand ist kein Stopp nötig — wähle das passende, milde Mittel aus dem 4-Mittel-Set.",
      );
    } else if (plannedAction === "chlorine") {
      actionAppropriate = false;
      issues.push(
        "Das UBA rät im Privathaushalt grundsätzlich zum Verzicht auf chlorhaltige Sanitärreiniger und Desinfektionsreiniger.",
      );
    } else if (plannedAction === "ammonia-glass") {
      actionAppropriate = false;
      issues.push(
        "Ammoniakhaltige Glas- oder Fettlöser reizen Atemwege, bergen Verwechslungsrisiken mit Chlorreinigern und sind im Alltag unnötig — Handspülmittel oder milder Allzweckreiniger genügen (UBA).",
      );
    } else if (soil === "limescale") {
      if (surface === "marble-stone") {
        if (plannedAction !== "neutral") {
          actionAppropriate = false;
          issues.push(
            "Auf Marmor/Naturstein nur milden Neutralreiniger bzw. klares Wasser und weiches Tuch nutzen — Kalk durch direktes Trockenwischen vorbeugen.",
          );
        } else {
          notes.push(
            "Sicher für Naturstein: Milder Neutralreiniger schont Marmor; regelmäßiges Abziehen verhindert Kalkränder ohne Säure.",
          );
        }
      } else if (plannedAction !== "citric-acid") {
        actionAppropriate = false;
        notes.push(
          "Gegen Kalk auf säurefester Keramik oder Armaturen wirkt ein saurer Sanitärreiniger auf Basis von Zitronensäure (UBA) gezielt; Alkalien lösen keinen Kalk.",
        );
      } else {
        notes.push(
          "Zitronensäure löst Kalk gezielt (UBA); kurz einwirken lassen (Sinnerscher Kreis: Zeit spart Chemie) und danach klar abspülen.",
        );
      }
    } else if (soil === "grease") {
      if (plannedAction === "citric-acid") {
        actionAppropriate = false;
        issues.push(
          "Säuren lösen Kalk, aber kein Fett — für Fett und Öl braucht es Handspülmittel (Tenside) oder einen milden Fettlöser.",
        );
      } else {
        notes.push(
          "Tenside im Handspülmittel/Neutralreiniger oder ein milder Fettlöser emulgieren Fett; warmes Wasser und kurzes Einweichen senken den Schrubbaufwand.",
        );
      }
    } else if (soil === "mold-stain") {
      if (plannedAction !== "neutral") {
        actionAppropriate = false;
        notes.push(
          "Oberflächliche kleine Stellen mechanisch mit mildem Reiniger entfernen (ohne Chlor!) und vor allem die Feuchteursache durch Stoßlüften/Heizen beseitigen; bei großem Befall Fachhilfe holen.",
        );
      } else {
        notes.push(
          "Ohne Chlorreiniger mechanisch reinigen und die Feuchteursache (Stoßlüften, trockene Wände) abstellen.",
        );
      }
    } else if (soil === "daily-dust") {
      if (plannedAction !== "neutral") {
        actionAppropriate = false;
        notes.push(
          "Für normalen Alltagsstaub genügen ein feuchtes Mikrofasertuch und ggf. milder Allzweck-/Neutralreiniger (UBA).",
        );
      } else {
        notes.push(
          "Minimalistisch und materialschonend: Mikrofasertuch und Neutralreiniger reichen völlig aus.",
        );
      }
    }
  }

  const allGood = gasSafe && materialSafe && actionAppropriate;
  const severity: "ok" | "warn" | "critical" = critical
    ? "critical"
    : allGood
      ? "ok"
      : "warn";

  const headline = critical
    ? "STOPP — Akute Gefahr giftiger Gase!"
    : !gasSafe
      ? "Stopp — Rückstandsrisiko erst ausräumen!"
      : !materialSafe
        ? "Materialschaden vermeiden!"
        : plannedAction === "chlorine"
          ? "Nicht empfohlen — im Privathaushalt auf Chlorreiniger verzichten (UBA)."
          : plannedAction === "ammonia-glass"
            ? "Unnötig scharf — im Haushalt genügen milde Grundmittel ohne Ammoniak."
            : allGood
              ? "Sicher, materialschonend und wirksam gewählt."
              : "Sicher, aber fachlich noch nicht passend zum Schmutz.";

  return {
    gasSafe,
    materialSafe,
    actionAppropriate: gasSafe && actionAppropriate,
    severity,
    headline,
    issues,
    notes,
  };
}

export function evaluateChemGoals(input: ChemLabInput): readonly LabGoalStatus[] {
  const ev = evaluateChemSafety(input);
  return [
    {
      id: "stop-chlorine-gas",
      label:
        "Chlorgas-Falle stoppen: Bei vorhandenem Säure-Entkalker-Rückstand im WC die einzig sichere Erstentscheidung wählen (Stopp & gründlich spülen / Tuch wechseln).",
      reached:
        input.previousResidue === "acid-descaler" &&
        input.plannedAction === "stop-rinse" &&
        ev.gasSafe &&
        ev.actionAppropriate,
    },
    {
      id: "unknown-sponge-stop",
      label:
        "Unbekannten Rückstand absichern: Bei unbekanntem Rückstand im Schwamm oder Becken kein weiteres Mittel einsetzen, sondern erst klar spülen bzw. frisches Tuch nehmen.",
      reached:
        input.previousResidue === "unknown" &&
        input.plannedAction === "stop-rinse" &&
        ev.gasSafe &&
        ev.actionAppropriate,
    },
    {
      id: "protect-marble",
      label:
        "Marmor vor Säure schützen: Ohne Vorrückstand bei Kalk auf kalkhaltigem Naturstein (Marmor) eine säurefreie, materialschonende Lösung einstellen.",
      reached:
        input.surface === "marble-stone" &&
        input.soil === "limescale" &&
        input.previousResidue === "none" &&
        input.plannedAction === "neutral" &&
        ev.gasSafe &&
        ev.materialSafe &&
        ev.actionAppropriate,
    },
  ];
}
