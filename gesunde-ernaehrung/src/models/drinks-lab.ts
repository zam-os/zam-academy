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
  readonly allOk: boolean;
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
 * - WHO (2015 / 2023): free sugars strictly < 10 % (< 50 g at 2 000 kcal) / conditional < 5 % (< 25 g),
 *   without substituting non-sugar sweeteners for weight control or NCD prevention.
 * - Gardiner et al. (2023): meta-analytic model estimate ~8.8 h for 107 mg coffee and ≥ 13.2 h for 217.5 mg.
 * - Gardiner et al. (2025, SLEEP): crossover RCT (n = 23 men) found no significant effect for a 100 mg
 *   single dose up to 4 h before bed, whereas a 400 mg single dose impaired sleep initiation and architecture
 *   within 12 h and significantly increased sleep fragmentation within 8 h.
 * - Netzwerk Gesund ins Leben / BfR: 0 g alcohol already from Kinderwunsch & throughout pregnancy;
 *   in pregnancy ≤ 200 mg caffeine/day total and avoid energy drinks.
 */
export function evaluateDrinks(input: DrinksLabInput): DrinksEvaluation {
  const waterOk = input.waterLiters >= 1.5;
  const freeSugarGrams = Math.max(0, Math.round(input.sugaryDrinkServings * 25));
  // WHO (2015): strict inequality (< 5 % / < 10 % of 2 000 kcal → < 25 g / < 50 g).
  const whoSugarStatus: DrinksEvaluation["whoSugarStatus"] =
    freeSugarGrams < 25 ? "optimal" : freeSugarGrams < 50 ? "limit" : "excess";
  const sweetenerFree = input.sweetenerServings === 0;

  let caffeineSleepRisk: DrinksEvaluation["caffeineSleepRisk"] = "none";
  let caffeineNote = "Kein Koffein (0 mg) — kein koffeinbedingter Schlafverlust.";

  if (input.caffeineDoseMg === 100) {
    if (input.caffeineHoursBeforeBed >= 9) {
      caffeineSleepRisk = "low";
      caffeineNote =
        "100 mg Einzeldosis (~1 Tasse Kaffee) mit ≥ 9 h Abstand: über dem meta-analytischen 8,8-h-Schätzwert für 107 mg (Gardiner 2023).";
    } else if (input.caffeineHoursBeforeBed >= 4) {
      caffeineSleepRisk = "moderate";
      caffeineNote =
        "Unter dem meta-analytischen 8,8-h-Schätzwert (Gardiner 2023); in der Crossover-RCT (Gardiner 2025) zeigte eine 100-mg-Einzeldosis allerdings bis 4 h vor dem Schlaf keinen signifikanten Effekt — individuell beobachten.";
    } else {
      caffeineSleepRisk = "high";
      caffeineNote =
        "Sehr spät (< 4 h vor dem Schlaf): selbst 100 mg können individuell das Einschlafen verzögern.";
    }
  } else if (input.caffeineDoseMg === 200) {
    if (input.caffeineHoursBeforeBed >= 13) {
      caffeineSleepRisk = "low";
      caffeineNote =
        "200 mg (~2 Tassen Kaffee) sehr früh am Tag (≥ 13 h Abstand): im Bereich des meta-analytischen 13,2-h-Schätzwerts für 217,5 mg (Gardiner 2023).";
    } else if (input.caffeineHoursBeforeBed >= 8) {
      caffeineSleepRisk = "moderate";
      caffeineNote =
        "200 mg innerhalb von 8–12 h vor dem Schlaf: unter dem meta-analytischen 13,2-h-Richtwert für ~218 mg (Gardiner 2023) — Schlafdauer und Tiefschlaf können verkürzt werden.";
    } else {
      caffeineSleepRisk = "high";
      caffeineNote =
        "200 mg weniger als 8 h vor dem Schlafen: hohes Risiko für späteres Einschlafen und verkürzten Tiefschlaf.";
    }
  } else if (input.caffeineDoseMg === 400) {
    if (input.caffeineHoursBeforeBed >= 13) {
      caffeineSleepRisk = "low";
      caffeineNote =
        "Hohe Einzeldosis (400 mg), aber sehr früh (≥ 13 h Abstand): außerhalb des 12-h-Fensters der Crossover-RCT (Gardiner 2025).";
    } else if (input.caffeineHoursBeforeBed > 8) {
      caffeineSleepRisk = "high";
      caffeineNote =
        "Hohe Einzeldosis (400 mg) innerhalb von 12 h vor dem Schlaf: in der Crossover-RCT (Gardiner 2025) waren Einschlafen und Schlafarchitektur beeinträchtigt (stärkere Schlaffragmentierung ab ≤ 8 h).";
    } else {
      caffeineSleepRisk = "high";
      caffeineNote =
        "Hohe Einzeldosis (400 mg) innerhalb von 8 h vor dem Schlaf: in der Crossover-RCT (Gardiner 2025) waren Einschlafen, Schlafarchitektur und Schlaffragmentierung signifikant verschlechtert.";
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

  const caffeineOk = caffeineSleepRisk === "none" || caffeineSleepRisk === "low";
  const alcoholOk = alcoholStatus === "zero" || alcoholStatus === "low-risk";

  const notes: string[] = [];
  if (!pregnancySafe) {
    notes.push(
      "SICHERHEITS-LEITPLANKE: Alkohol strikt 0 g (bereits ab Kinderwunsch und in der Schwangerschaft); in der Schwangerschaft höchstens 200 mg Koffein/Tag und auf Energy-Drinks ganz verzichten (Netzwerk Gesund ins Leben / BfR).",
    );
  }
  if (!waterOk) {
    notes.push("Wasser liegt unter dem DGE-Richtwert von rund 1,5 l pro Tag.");
  }
  if (whoSugarStatus === "excess") {
    notes.push(
      `Freie Zucker aus Getränken (${freeSugarGrams} g) erreichen oder überschreiten bereits allein die WHO-10-%-Grenze (unter 50 g bei 2 000 kcal).`,
    );
  } else if (whoSugarStatus === "limit") {
    notes.push(
      `Freie Zucker (${freeSugarGrams} g) liegen unter 50 g (< 10 %), erreichen aber bereits die bedingte WHO-5-%-Grenze (unter 25 g).`,
    );
  }
  if (!sweetenerFree) {
    notes.push(
      "WHO (2023): Freie Zucker nicht pauschal durch Süßstoffe ersetzen — besser schrittweise an ungesüßtes Wasser oder Tee gewöhnen.",
    );
  }
  if (caffeineSleepRisk === "high") {
    notes.push(`Koffein-Timing kritisch: ${caffeineNote}`);
  } else if (caffeineSleepRisk === "moderate") {
    notes.push(`Koffein-Timing beachten: ${caffeineNote}`);
  }
  if (alcoholStatus === "elevated") {
    notes.push(
      "DGE (2024): Es gibt keinen risikofreien Alkoholkonsum; erst Mengen unter 27 g/Woche gelten für gesunde, nicht schwangere Erwachsene als risikoarm.",
    );
  }

  const allOk =
    waterOk &&
    whoSugarStatus === "optimal" &&
    sweetenerFree &&
    caffeineOk &&
    alcoholOk &&
    pregnancySafe;

  if (allOk) {
    notes.push(
      alcoholStatus === "zero"
        ? "Starkes Alltagsprofil: genug Wasser, unter 25 g freie Zucker ohne Süßstoff-Ersatz, schlafschonendes Koffein-Timing, 0 g Alkohol und eingehaltene Sicherheitsgrenzen."
        : "Gutes Alltagsprofil im risikoarmen Bereich (< 27 g Alkohol/Woche) — komplett risikofrei ist laut DGE (2024) jedoch nur 0 g Alkohol.",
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
    allOk,
    summary: notes.join(" "),
  };
}

export function evaluateDrinksGoals(input: DrinksLabInput): readonly LabGoal[] {
  const ev = evaluateDrinks(input);
  return [
    {
      id: "hydration-sugar-clean",
      label:
        "Zucker- & Wasser-Basis (DGE & WHO): ≥ 1,5 l Wasser, unter 25 g freie Zucker (WHO < 5 %) und 0 Süßstoff-Gläser (WHO 2023)",
      reached: ev.waterOk && ev.whoSugarStatus === "optimal" && ev.sweetenerFree,
    },
    {
      id: "sleep-and-alcohol",
      label:
        "Schlaf- & Alkohol-Schutz: Koffein-Schlafrisiko niedrig/kein (dosis- & zeitabhängig, bei 200 mg ≥ 13 h) und Alkohol 0 g oder < 27 g/Woche (in Schwangerschaft/ab Kinderwunsch strikt 0 g)",
      reached:
        (ev.caffeineSleepRisk === "none" || ev.caffeineSleepRisk === "low") &&
        (ev.alcoholStatus === "zero" || ev.alcoholStatus === "low-risk") &&
        ev.pregnancySafe,
    },
    {
      id: "pregnancy-guardrail",
      label:
        "Schwangerschafts-Leitplanke prüfen: Schwangerschafts-Modus aktivieren und 0 g Alkohol (ab Kinderwunsch) sowie ≤ 200 mg Koffein/Tag schlafschonend einstellen",
      reached:
        input.pregnantOrTrying &&
        ev.pregnancySafe &&
        (ev.caffeineSleepRisk === "none" || ev.caffeineSleepRisk === "low") &&
        ev.waterOk,
    },
  ];
}
