import type { LabGoal } from "./drinks-lab";

export type MicronutrientProfileId =
  | "vegan-no-b12"
  | "trying-early"
  | "pregnancy-late"
  | "low-iodine"
  | "winter-vitd"
  | "plant-iron-coffee";

export type MicronutrientAction =
  | "none"
  | "b12-daily"
  | "folate-400"
  | "folate-800-iodine"
  | "iodized-salt-food"
  | "vitd-evidence-check"
  | "vitc-separate-coffee"
  | "blind-megadose";

export type SupplementClassification =
  | "unchecked"
  | "everyday-food"
  | "targeted-supplement"
  | "medical-check-first";

export interface MicronutrientProfile {
  readonly id: MicronutrientProfileId;
  readonly title: string;
  readonly context: string;
  readonly nutrientFocus: string;
  readonly referenceAnchor: string;
  readonly expectedAction: Exclude<MicronutrientAction, "none" | "blind-megadose">;
  readonly expectedClass: Exclude<SupplementClassification, "unchecked">;
  readonly explanation: string;
}

export const MICRONUTRIENT_PROFILES: readonly MicronutrientProfile[] = [
  {
    id: "vegan-no-b12",
    title: "1 · Vegane Kost ohne B12-Präparat (Sam)",
    context:
      "Sam isst seit einem halben Jahr rein pflanzlich mit viel Vollkorn, Linsen und Gemüse, nimmt aber kein Vitamin-B12-Präparat („Sauerkraut reicht bestimmt“).",
    nutrientFocus: "Vitamin B12 (DGE-Schätzwert Erwachsene: 4,0 µg/Tag)",
    referenceAnchor: "DGE-Neubewertung Vegan (2024) & FAQ Vitamin B12",
    expectedAction: "b12-daily",
    expectedClass: "targeted-supplement",
    explanation:
      "Laut DGE (2024) ist eine gut geplante vegane Ernährung für gesunde Erwachsene möglich, setzt aber zwingend und dauerhaft ein Vitamin-B12-Präparat (plus regelmäßige ärztliche Kontrolle) voraus — fermentierte Pflanzen liefern kein verlässlich bioverfügbares B12.",
  },
  {
    id: "trying-early",
    title: "2 · Kinderwunsch (Start ≥ 4 Wochen vor Konzeption)",
    context:
      "Im Haushalt von Alex & Sam besteht konkreter Kinderwunsch; die Umstellung startet mehr als vier Wochen vor einer möglichen Empfängnis.",
    nutrientFocus: "Folsäure 400 µg/Tag (zusätzlich zur folatreichen Kost)",
    referenceAnchor: "Netzwerk Gesund ins Leben (2026): Supplement Folsäure",
    expectedAction: "folate-400",
    expectedClass: "targeted-supplement",
    explanation:
      "Beginnt die Einnahme mindestens 4 Wochen vor der Konzeption, empfiehlt das Netzwerk Gesund ins Leben zusätzlich zur ausgewogenen Ernährung 400 µg Folsäure pro Tag bis mindestens zum Ende des 1. Schwangerschaftsdrittels (plus strikt 0 g Alkohol bereits ab Kinderwunsch).",
  },
  {
    id: "pregnancy-late",
    title: "3 · Schwangerschaft: Spätstart nach positivem Test",
    context:
      "Eine Schwangerschaft wird festgestellt, ohne dass mindestens 4 Wochen vor Konzeption Folsäure eingenommen wurde; außerdem liegt eine bekannte Schilddrüsenerkrankung in der Vorgeschichte vor.",
    nutrientFocus: "Folsäure 800 µg/Tag (Spätstart) + 100–150 µg Jod nach Arztrücksprache",
    referenceAnchor: "Netzwerk Gesund ins Leben (2026): Folsäure & Jod",
    expectedAction: "folate-800-iodine",
    expectedClass: "medical-check-first",
    explanation:
      "Wurde nicht mindestens 4 Wochen vor Konzeption begonnen, empfiehlt das Netzwerk Gesund ins Leben 800 µg Folsäure/Tag (Spätstart) sowie in der Schwangerschaft 100–150 µg Jod/Tag — bei einer Schilddrüsenerkrankung zwingend nach vorheriger ärztlicher Rücksprache!",
  },
  {
    id: "low-iodine",
    title: "4 · Wenig Seefisch & nur unjodiertes Meersalz (Alex)",
    context:
      "Alex kocht gern frisch, verwendet aber ausschließlich unjodiertes Meersalz und isst praktisch keinen Seefisch oder Algen.",
    nutrientFocus: "Jod (DGE 2025: 150 µg/Tag für Erwachsene)",
    referenceAnchor: "DGE FAQ Jod (2025) & FAQ Speisesalz",
    expectedAction: "iodized-salt-food",
    expectedClass: "everyday-food",
    explanation:
      "In Deutschland zählt Jod weiter zu den Engpass-Nährstoffen (DGE 2025: 150 µg/Tag für Erwachsene). Der einfachste, sichere Alltagshebel ohne Tabletten ist der konsequente Umstieg auf sparsam dosiertes jodiertes (und fluoridiertes) Speisesalz sowie Milchprodukte und gelegentlichen Seefisch — statt hochdosierter Algen-NEM (BfR).",
  },
  {
    id: "winter-vitd",
    title: "5 · Wintermonate im Büroalltag (wenig Sonne)",
    context:
      "Im Januar verbringt Sam den Großteil des Tages im Büro und fragt sich, ob man pauschal hochdosierte Vitamin-D-Tropfen (z. B. 100 µg täglich) aus dem Netz einnehmen sollte.",
    nutrientFocus: "Vitamin D (DGE-Schätzwert 20 µg/Tag bei fehlender Eigenbildung)",
    referenceAnchor: "DGE FAQ Vitamin D (2025) & BfR Bewertung von NEM",
    expectedAction: "vitd-evidence-check",
    expectedClass: "medical-check-first",
    explanation:
      "20 µg (800 IE) Vitamin D pro Tag nennt die DGE als Schätzwert bei fehlender körpereigener Bildung — keine pauschale Hochdosis-Empfehlung für alle. Eine Einnahme ist laut DGE nur angezeigt, wenn eine ausreichende Versorgung über Sonne/Nahrung nicht erreicht oder ärztlich festgestellt wird; blinde Hochdosis-Präparate warnt das BfR wegen Überdosierungsrisiken ab.",
  },
  {
    id: "plant-iron-coffee",
    title: "6 · Pflanzliches Eisen + Kaffee direkt zum Linsengericht",
    context:
      "Alex isst mittags Linsen-Vollkorn-Eintopf (pflanzliches Nicht-Hämeisen), trinkt aber direkt dazu zwei Tassen starken Filterkaffee und erwägt vorsorglich hochdosierte Eisentabletten.",
    nutrientFocus: "Eisen (DGE: 11 mg Männer · 16 mg prämenop. / 14 mg postmenop. Frauen)",
    referenceAnchor: "DGE Referenzwerte Eisen & BfR NEM-Bewertung",
    expectedAction: "vitc-separate-coffee",
    expectedClass: "everyday-food",
    explanation:
      "Polyphenole in Kaffee und schwarzem/grünem Tee hemmen die Aufnahme von pflanzlichem Eisen, während Vitamin C (z. B. Paprika, Zitronensaft, Beeren) sie deutlich verbessert. Kaffee zeitlich versetzt zur Mahlzeit zu trinken ist der sichere Alltagshebel — Eisensupplemente gehören laut BfR nur in ärztlich abgeklärte Mangelbefunde.",
  },
];

export interface MicronutrientsLabInput {
  readonly profileId: MicronutrientProfileId;
  readonly action: MicronutrientAction;
  readonly classification: SupplementClassification;
}

export interface MicronutrientsEvaluation {
  readonly profile: MicronutrientProfile;
  readonly actionOk: boolean;
  readonly classOk: boolean;
  readonly safetyViolated: boolean;
  readonly allOk: boolean;
  readonly feedback: string;
}

export const INITIAL_MICRONUTRIENTS_INPUT: MicronutrientsLabInput = {
  profileId: "vegan-no-b12",
  action: "none",
  classification: "unchecked",
};

export function findMicronutrientProfile(id: string): MicronutrientProfile {
  return MICRONUTRIENT_PROFILES.find((p) => p.id === id) ?? MICRONUTRIENT_PROFILES[0];
}

export function evaluateMicronutrients(input: MicronutrientsLabInput): MicronutrientsEvaluation {
  const profile = findMicronutrientProfile(input.profileId);
  const blindMegadose = input.action === "blind-megadose";
  const wrongLateFolate = profile.id === "pregnancy-late" && input.action === "folate-400";
  const missingVeganB12 =
    profile.id === "vegan-no-b12" &&
    input.action !== "none" &&
    input.action !== "b12-daily";

  const safetyViolated = blindMegadose || wrongLateFolate || missingVeganB12;
  const actionOk = !safetyViolated && input.action === profile.expectedAction;
  const classOk = input.classification === profile.expectedClass;
  const allOk = actionOk && classOk && !safetyViolated;

  const hints: string[] = [];
  if (blindMegadose) {
    hints.push(
      "BfR-SICHERHEITSWARNUNG: Blinde Hochdosis-Nahrungsergänzungsmittel (z. B. hochdosiertes Vitamin D, Eisen oder Algen-Jod ohne Indikation) bergen Überdosierungsrisiken und ersetzen keine fachliche Abklärung!",
    );
  }
  if (wrongLateFolate) {
    hints.push(
      "Achtung Spätstart: Wurde nicht mindestens 4 Wochen vor Konzeption begonnen, empfiehlt das Netzwerk Gesund ins Leben 800 µg Folsäure/Tag (nicht nur 400 µg) plus 100–150 µg Jod nach ärztlicher Rücksprache bei Schilddrüsenerkrankung.",
    );
  }
  if (missingVeganB12) {
    hints.push(
      "DGE-Leitplanke Vegan (2024): Bei rein pflanzlicher Kost reicht keine reine Lebensmittel-Umstellung — ein dauerhaftes Vitamin-B12-Präparat ist zwingend nötig.",
    );
  }
  if (input.action === "none") {
    hints.push("Wähle eine fachlich passende Alltags- oder Supplement-Maßnahme für dieses fiktive Profil.");
  } else if (!actionOk && !safetyViolated) {
    hints.push("Diese Maßnahme passt zu einem anderen Engpass — prüfe den Nährstoff-Fokus des gewählten Profils erneut.");
  }
  if (input.classification === "unchecked") {
    hints.push("Ordne zusätzlich ein, ob Alltagskost genügt, gezielte Supplementierung gilt oder zuerst ärztliche Abklärung nötig ist.");
  } else if (!classOk) {
    hints.push(
      profile.expectedClass === "everyday-food"
        ? "Prüfe die Einordnung: Hier genügt für gesunde Erwachsene zuerst eine gezielte Alltags-Umstellung am Teller statt Tabletten."
        : profile.expectedClass === "medical-check-first"
          ? "Prüfe die Einordnung: Hier gehört vor einer Eigen-Dosierung die ärztliche Abklärung bzw. Rücksprache dazu."
          : "Prüfe die Einordnung: Für dieses Profil empfehlen DGE bzw. Netzwerk Gesund ins Leben ausdrücklich eine gezielte Supplementierung.",
    );
  }

  return {
    profile,
    actionOk,
    classOk,
    safetyViolated,
    allOk,
    feedback: allOk ? profile.explanation : hints.join(" "),
  };
}

export function evaluateMicronutrientsGoals(input: MicronutrientsLabInput): readonly LabGoal[] {
  const ev = evaluateMicronutrients(input);
  return [
    {
      id: "vegan-b12-rule",
      label:
        "DGE-2024-B12-Leitplanke prüfen: Profil „Vegane Kost ohne B12“ wählen und dauerhaftes Vitamin-B12-Präparat + gezielte Supplementierung sicher einstellen",
      reached: ev.profile.id === "vegan-no-b12" && ev.allOk,
    },
    {
      id: "pregnancy-folate-400-800",
      label:
        "Folsäure 400 vs. 800 µg & Jod-Vorbehalt: Profil „Kinderwunsch (≥ 4 Wo.)“ ODER „Schwangerschaft Spätstart“ fachlich und medizinisch sauber lösen",
      reached:
        (ev.profile.id === "trying-early" || ev.profile.id === "pregnancy-late") && ev.allOk,
    },
    {
      id: "food-first-no-megadose",
      label:
        "Alltag statt blinder Hochdosis-NEM: Ein Alltags- oder Vitamin-D-Profil („Wenig Seefisch/Meersalz“, „Winter-Vitamin-D“ oder „Pflanzliches Eisen + Kaffee“) korrekt lösen",
      reached:
        (ev.profile.id === "low-iodine" ||
          ev.profile.id === "winter-vitd" ||
          ev.profile.id === "plant-iron-coffee") &&
        ev.allOk,
    },
  ];
}
