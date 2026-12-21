export type CaffeineDoseMg = 0 | 100 | 200 | 400;

export interface DrinksLabInput {
  readonly waterLiters: number;
  readonly sugaryDrinkServings: number;
  readonly sweetenerServings: number;
  readonly caffeineDoseMg: CaffeineDoseMg;
  readonly caffeineHoursBeforeBed: number;
  readonly alcoholGramsWeek: number;
  readonly pregnantOrTrying: boolean;
}

export interface DrinksEvaluation {
  readonly waterOk: boolean;
  readonly freeSugarGrams: number;
  readonly whoSugarStatus: "optimal" | "limit" | "excess";
  readonly sweetenerFree: boolean;
  readonly caffeineSleepRisk: "none" | "low" | "moderate" | "high";
  readonly caffeineNote: string;
  readonly alcoholStatus: "zero" | "low-risk" | "elevated" | "pregnancy-unsafe";
  readonly pregnancySafe: boolean;
  readonly summary: string;
}

export interface LabGoal {
  readonly id: string;
  readonly label: string;
  readonly reached: boolean;
}

export const INITIAL_DRINKS_INPUT: DrinksLabInput = {
  waterLiters: 1.0,
  sugaryDrinkServings: 2,
  sweetenerServings: 1,
  caffeineDoseMg: 200,
  caffeineHoursBeforeBed: 5,
  alcoholGramsWeek: 40,
  pregnantOrTrying: false,
};

/**
 * Pure didactic model for Hauptlabor 1a (Drinks, Free Sugars, Non-Sugar Sweeteners,
 * Dose-/Timing-Dependent Caffeine Sleep Model & Alcohol + Pregnancy Guardrail).
 *
 * Evidence anchors:
 * - DGE: ~1.5 l/day unsweetened drinks; alcohol Aug 2024: 0 g risk-free, < 27 g/week low-risk
 *   for healthy non-pregnant/non-lactating adults.
 * - WHO (2015 / 2023): free sugars < 10 % (~50 g) / conditional < 5 % (~25 g) of 2 000 kcal,
 *   without substituting non-sugar sweeteners for weight control or NCD prevention.
 * - Gardiner et al. (2023): meta-analytic model estimate ~8.8 h for 107 mg coffee (≥ 13.2 h high dose).
 * - Gardiner et al. (2025, SLEEP): crossover RCT (n = 23 men) found no significant effect for 100 mg
 *   up to 4 h before bed, whereas 400 mg impaired sleep even 12 h before bed.
 * - Netzwerk Gesund ins Leben / Alaze-Hagemann et al. (2026): pregnancy/trying = 0 g alcohol, ≤ 200 mg caffeine/day.
 */
export function evaluateDrinks(input: DrinksLabInput): DrinksEvaluation {
  const waterOk = input.waterLiters >= 1.5;
  const freeSugarGrams = Math.max(0, Math.round(input.sugaryDrinkServings * 25));
  const whoSugarStatus: DrinksEvaluation["whoSugarStatus"] =
    freeSugarGrams <= 25 ? "optimal" : freeSugarGrams <= 50 ? "limit" : "excess";
  const sweetenerFree = input.sweetenerServings === 0;

  let caffeineSleepRisk: DrinksEvaluation["caffeineSleepRisk"] = "none";
  let caffeineNote = "Kein Koffein — kein koffeinbedingter Schlafverlust.";

  if (input.caffeineDoseMg === 100) {
    if (input.caffeineHoursBeforeBed >= 9) {
      caffeineSleepRisk = "low";
      caffeineNote =
        "100 mg (ca. 1 Tasse Kaffee) mit ≥ 9 h Abstand: über dem meta-analytischen 8,8-h-Modell-Schätzwert (Gardiner 2023).";
    } else if (input.caffeineHoursBeforeBed >= 4) {
      caffeineSleepRisk = "moderate";
      caffeineNote =
        "Unter dem 8,8-h-Modell-Schätzwert (Gardiner 2023), aber 100 mg zeigten in der Crossover-RCT (Gardiner 2025) bis 4 h vor dem Schlaf im Mittel keinen signifikanten Effekt — individuell prüfen.";
    } else {
      caffeineSleepRisk = "high";
      caffeineNote =
        "Sehr spät (< 4 h vor dem Schlaf): selbst moderate Koffeindosen können individuell das Einschlafen verzögern.";
    }
  } else if (input.caffeineDoseMg === 200) {
    if (input.caffeineHoursBeforeBed >= 10) {
      caffeineSleepRisk = "low";
      caffeineNote =
        "200 mg (ca. 2 Tassen Kaffee) früh am Tag (≥ 10 h Abstand): deutlich geringeres Schlafrisiko als am späten Nachmittag.";
    } else if (input.caffeineHoursBeforeBed >= 6) {
      caffeineSleepRisk = "moderate";
      caffeineNote =
        "200 mg am Nachmittag (6–9 h vor dem Schlaf): kann je nach individueller Empfindlichkeit Schlafdauer und Tiefschlaf verkürzen.";
    } else {
      caffeineSleepRisk = "high";
      caffeineNote =
        "200 mg weniger als 6 h vor dem Schlafen: hohes Risiko für späteres Einschlafen und unruhigere Nacht.";
    }
  } else if (input.caffeineDoseMg === 400) {
    if (input.caffeineHoursBeforeBed >= 13) {
      caffeineSleepRisk = "low";
      caffeineNote =
        "Hohe Dosis (400 mg), aber sehr früh (≥ 13 h Abstand): außerhalb des 12-h-Effektfensters der Crossover-RCT (Gardiner 2025).";
    } else {
      caffeineSleepRisk = "high";
      caffeineNote =
        "Hohe Dosis (400 mg) innerhalb von 12 h vor dem Schlaf: in der Crossover-RCT (Gardiner 2025) selbst 12 h vorher signifikant schlaffragmentierend.";
    }
  }

  const pregnancySafe =
    !input.pregnantOrTrying || (input.alcoholGramsWeek === 0 && input.caffeineDoseMg <= 200);

  let alcoholStatus: DrinksEvaluation["alcoholStatus"];
  if (input.pregnantOrTrying && input.alcoholGramsWeek > 0) {
    alcoholStatus = "pregnancy-unsafe";
  } else if (input.alcoholGramsWeek === 0) {
    alcoholStatus = "zero";
  } else if (input.alcoholGramsWeek < 27) {
    alcoholStatus = "low-risk";
  } else {
    alcoholStatus = "elevated";
  }

  const notes: string[] = [];
  if (!pregnancySafe) {
    notes.push(
      "SICHERHEITS-LEITPLANKE SCHWANGERSCHAFT / KINDERWUNSCH: Strikt 0 g Alkohol und höchstens 200 mg Koffein pro Tag (Netzwerk Gesund ins Leben).",
    );
  }
  if (!waterOk) {
    notes.push("Wasser liegt unter dem DGE-Richtwert von rund 1,5 l pro Tag.");
  }
  if (whoSugarStatus === "excess") {
    notes.push(
      `Freie Zucker aus Getränken (${freeSugarGrams} g) überschreiten bereits allein die WHO-10-%-Grenze (~50 g bei 2 000 kcal).`,
    );
  } else if (whoSugarStatus === "limit") {
    notes.push(
      `Freie Zucker (${freeSugarGrams} g) liegen im WHO-10-%-Rahmen, aber über dem bedingten 5-%-Ziel (~25 g).`,
    );
  }
  if (!sweetenerFree) {
    notes.push(
      "WHO (2023): Freie Zucker nicht pauschal durch Süßstoffe ersetzen — besser schrittweise an ungesüßtes Wasser oder Tee gewöhnen.",
    );
  }
  if (alcoholStatus === "elevated") {
    notes.push(
      "DGE (2024): Es gibt keinen risikofreien Alkoholkonsum; erst Mengen unter 27 g/Woche gelten für gesunde, nicht schwangere Erwachsene als risikoarm.",
    );
  }
  if (notes.length === 0) {
    notes.push(
      "Starkes Alltagsprofil: genug Wasser, wenig freie Zucker ohne Süßstoff-Ersatz, schlafschonendes Koffein-Timing und eingehaltene Sicherheitsgrenzen.",
    );
  }

  return {
    waterOk,
    freeSugarGrams,
    whoSugarStatus,
    sweetenerFree,
    caffeineSleepRisk,
    caffeineNote,
    alcoholStatus,
    pregnancySafe,
    summary: notes.join(" "),
  };
}

export function evaluateDrinksGoals(input: DrinksLabInput): readonly LabGoal[] {
  const ev = evaluateDrinks(input);
  return [
    {
      id: "hydration-sugar-clean",
      label:
        "Zucker- & Wasser-Basis (DGE & WHO): ≥ 1,5 l Wasser, ≤ 25 g freie Zucker (WHO < 5 %) und 0 Süßstoff-Gläser (WHO 2023)",
      reached: ev.waterOk && ev.whoSugarStatus === "optimal" && ev.sweetenerFree,
    },
    {
      id: "sleep-and-alcohol",
      label:
        "Schlaf- & Alkohol-Schutz: Koffein-Schlafrisiko niedrig/kein (dosis- & zeitabhängig) und Alkohol 0 g oder < 27 g/Woche (bei Schwangerschaft strikt 0 g)",
      reached:
        (ev.caffeineSleepRisk === "none" || ev.caffeineSleepRisk === "low") &&
        (ev.alcoholStatus === "zero" || ev.alcoholStatus === "low-risk") &&
        ev.pregnancySafe,
    },
    {
      id: "pregnancy-guardrail",
      label:
        "Schwangerschafts-Leitplanke prüfen: Modus „Kinderwunsch / Schwangerschaft“ aktivieren und 0 g Alkohol sowie ≤ 200 mg Koffein sicher einstellen",
      reached:
        input.pregnantOrTrying &&
        ev.pregnancySafe &&
        (ev.caffeineSleepRisk === "none" || ev.caffeineSleepRisk === "low") &&
        ev.waterOk,
    },
  ];
}
