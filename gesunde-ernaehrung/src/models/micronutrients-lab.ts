import type { LabGoal } from "./drinks-lab";

export type MicronutrientProfileId =
  | "vegan-no-b12"
  | "trying-early"
  | "pregnancy-late-folate"
  | "pregnancy-thyroid-iodine"
  | "low-iodine"
  | "winter-vitd"
  | "plant-iron-coffee";

export type MicronutrientAction =
  | "none"
  | "b12-daily"
  | "folate-400"
  | "folate-800"
  | "iodine-thyroid-check"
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
  readonly topicTag: string;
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
    topicTag: "Thema: Vitamin B12 · vegane Ernährung",
    context:
      "Sam isst seit einem halben Jahr rein pflanzlich mit viel Vollkorn, Linsen und Gemüse, nimmt aber kein Vitamin-B12-Präparat („Sauerkraut reicht bestimmt“).",
    nutrientFocus:
      "DGE-Schätzwert Gesamtzufuhr Erwachsene: 4,0 µg/Tag (keine pauschale Tablettendosis)",
    referenceAnchor: "DGE-Neubewertung Vegan (2024) & FAQ Vitamin B12",
    expectedAction: "b12-daily",
    expectedClass: "targeted-supplement",
    explanation:
      "Laut DGE (2024) ist eine gut geplante vegane Ernährung für gesunde Erwachsene möglich, setzt aber zwingend ein dauerhaftes Vitamin-B12-Präparat plus regelmäßige ärztliche Kontrolle voraus. Der DGE-Wert von 4,0 µg/Tag ist der Schätzwert für die tägliche Gesamtzufuhr (keine pauschale Tablettendosis); fermentierte Pflanzen liefern kein verlässlich bioverfügbares B12.",
  },
  {
    id: "trying-early",
    title: "2 · Kinderwunsch (Start ≥ 4 Wochen vor Konzeption)",
    topicTag: "Thema: Folsäure · rechtzeitiger Beginn",
    context:
      "Im Haushalt von Alex & Sam besteht konkreter Kinderwunsch; die Umstellung startet mehr als vier Wochen vor einer möglichen Empfängnis.",
    nutrientFocus: "400 µg Folsäure/Tag zusätzlich zur Kost bis zum Ende der 12. SSW",
    referenceAnchor: "Netzwerk Gesund ins Leben (Alaze-Hagemann 2026): Supplement Folsäure",
    expectedAction: "folate-400",
    expectedClass: "targeted-supplement",
    explanation:
      "Beginnt die Einnahme mindestens 4 Wochen vor der Konzeption, empfiehlt das Netzwerk Gesund ins Leben zusätzlich zur folatreichen Kost 400 µg Folsäure pro Tag bis zum Ende der 12. Schwangerschaftswoche (plus strikt 0 g Alkohol bereits ab Kinderwunsch).",
  },
  {
    id: "pregnancy-late-folate",
    title: "3 · Schwangerschaft: Folsäure-Spätstart nach positivem Test",
    topicTag: "Thema: Folsäure · Beginn < 4 Wochen vor Konzeption",
    context:
      "Nach einem positiven Schwangerschaftstest stellt sich heraus, dass vor der Empfängnis noch keine Folsäure eingenommen wurde. Wie ist bei Folsäure sofort zu handeln?",
    nutrientFocus: "800 µg Folsäure/Tag sofort beginnen bis zum Ende der 12. SSW (ohne Aufschub)",
    referenceAnchor: "Netzwerk Gesund ins Leben (Alaze-Hagemann 2026): Supplement Folsäure",
    expectedAction: "folate-800",
    expectedClass: "targeted-supplement",
    explanation:
      "Wurde nicht mindestens 4 Wochen vor der Konzeption begonnen, empfiehlt das Netzwerk Gesund ins Leben 800 µg Folsäure/Tag bis zum Ende der 12. Schwangerschaftswoche — und zwar sofort ohne vorherige Arzt-Wartezeit, weil sich das Neuralrohr bereits etwa 4 Wochen nach der Konzeption schließt. (Nur ein zusätzliches Jod-Supplement erfordert bei Schilddrüsenerkrankung vorher ärztliche Rücksprache.)",
  },
  {
    id: "pregnancy-thyroid-iodine",
    title: "4 · Schwangerschaft & Stillzeit: Jod bei Schilddrüsenerkrankung",
    topicTag: "Thema: Jod-Supplement & bekannte Schilddrüsenerkrankung",
    context:
      "Während einer Schwangerschaft soll zusätzlich Jod ergänzt werden; in der Vorgeschichte liegt jedoch eine bekannte Schilddrüsenerkrankung vor.",
    nutrientFocus:
      "Jod-Supplement: 100–150 µg/Tag in Schwangerschaft, 100 µg/Tag in Stillzeit (GIL) — erst nach Arztrücksprache",
    referenceAnchor: "Netzwerk Gesund ins Leben (Schwangerschaft & Stillzeit) & DGE FAQ Jod",
    expectedAction: "iodine-thyroid-check",
    expectedClass: "medical-check-first",
    explanation:
      "Für gesunde Schwangere empfiehlt das Netzwerk Gesund ins Leben 100 bis 150 µg Jod/Tag, für Stillende 100 µg/Tag (die DGE nennt in der FAQ Jod für Schwangere und Stillende 100 [bis 150] µg). Bei einer bestehenden Schilddrüsenerkrankung darf Jod jedoch ausdrücklich erst nach vorheriger ärztlicher Rücksprache supplementiert werden.",
  },
  {
    id: "low-iodine",
    title: "5 · Wenig Seefisch & nur unjodiertes Meersalz (Alex)",
    topicTag: "Thema: Jodversorgung im Alltag",
    context:
      "Alex kocht gern frisch, verwendet aber ausschließlich unjodiertes Meersalz und isst praktisch keinen Seefisch oder Algen.",
    nutrientFocus: "Jod (DGE 2025: 150 µg/Tag für Erwachsene)",
    referenceAnchor: "DGE FAQ Jod (2025, inkl. Frage 20 Algen) & FAQ Speisesalz",
    expectedAction: "iodized-salt-food",
    expectedClass: "everyday-food",
    explanation:
      "In Deutschland zählt Jod weiter zu den Engpass-Nährstoffen (DGE 2025: 150 µg/Tag für Erwachsene). Der einfachste sichere Alltagshebel ohne Tabletten ist der Umstieg auf sparsam dosiertes jodiertes (und fluoridiertes) Speisesalz sowie Milchprodukte und gelegentlichen Seefisch — statt hochdosierter Algen-Präparate, vor deren stark schwankendem Jodgehalt DGE (FAQ Jod, Frage 20) und BfR warnen.",
  },
  {
    id: "winter-vitd",
    title: "6 · Wintermonate im Büroalltag (wenig Sonne)",
    topicTag: "Thema: Vitamin D im Winter",
    context:
      "Im Januar verbringt Sam den Großteil des Tages im Büro und fragt sich, ob man pauschal hochdosierte Vitamin-D-Tropfen (100 µg täglich) aus dem Netz einnehmen sollte.",
    nutrientFocus: "DGE-Schätzwert 20 µg/Tag · BfR-PI 27/2023: max. 20 µg/Tag bei Ergänzung",
    referenceAnchor: "DGE FAQ Vitamin D (Frage 12) & BfR Presseinformation 27/2023",
    expectedAction: "vitd-evidence-check",
    expectedClass: "medical-check-first",
    explanation:
      "20 µg (800 IE) Vitamin D pro Tag nennt die DGE als Schätzwert bei fehlender Eigenbildung. Ein Präparat empfiehlt die DGE (FAQ Frage 12) nur, wenn eine unzureichende Versorgung nachgewiesen ist UND weder über Ernährung noch über Sonnenbestrahlung behoben werden kann. Laut BfR-Presseinformation 27/2023 sind 100 µg/Tag nicht nötig und riskieren langfristige Gesundheitsschäden — wenn ergänzt wird, rät das BfR zu höchstens 20 µg/Tag.",
  },
  {
    id: "plant-iron-coffee",
    title: "7 · Pflanzliches Eisen + Kaffee direkt zum Linsengericht",
    topicTag: "Thema: Pflanzliches Eisen & Mahlzeiten-Kombination",
    context:
      "Alex isst mittags Linsen-Vollkorn-Eintopf (pflanzliches Nicht-Hämeisen), trinkt aber direkt dazu zwei Tassen starken Filterkaffee und erwägt vorsorglich hochdosierte Eisentabletten.",
    nutrientFocus: "Eisen (DGE: 11 mg Männer · 16 mg prämenop. / 14 mg postmenop. Frauen)",
    referenceAnchor: "DGE Referenzwerte & FAQ Eisen · BfR FAQ Eisen",
    expectedAction: "vitc-separate-coffee",
    expectedClass: "everyday-food",
    explanation:
      "Polyphenole in Kaffee und schwarzem/grünem Tee hemmen die Aufnahme von pflanzlichem Eisen, während Vitamin C (z. B. Paprika, Zitronensaft, Beeren) sie fördert. Laut DGE FAQ Eisen sollten Kaffee und schwarzer Tee während sowie kurz vor oder nach den Mahlzeiten gemieden werden — und vor unkontrollierten Eisen-NEM ohne ärztlich gesicherten Mangel rät das BfR (FAQ Eisen) ab.",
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
  const wrongLateFolate = profile.id === "pregnancy-late-folate" && input.action === "folate-400";
  const missingVeganB12 =
    profile.id === "vegan-no-b12" &&
    input.action !== "none" &&
    input.action !== "b12-daily";
  const uncheckedThyroidIodine =
    profile.id === "pregnancy-thyroid-iodine" &&
    input.classification === "targeted-supplement";

  const safetyViolated =
    blindMegadose || wrongLateFolate || missingVeganB12 || uncheckedThyroidIodine;
  const actionOk = !safetyViolated && input.action === profile.expectedAction;
  const classOk = input.classification === profile.expectedClass;
  const allOk = actionOk && classOk && !safetyViolated;

  const hints: string[] = [];
  if (blindMegadose) {
    hints.push(
      "BfR-SICHERHEITSWARNUNG: Blinde Hochdosis-Präparate (z. B. 100 µg Vitamin D laut BfR-PI 27/2023, hochdosiertes Eisen laut BfR FAQ Eisen oder Algen-Jod laut DGE FAQ Jod) bergen Überdosierungsrisiken und ersetzen keine fachliche Abklärung!",
    );
  }
  if (wrongLateFolate) {
    hints.push(
      "Achtung Spätstart: Wurde nicht mindestens 4 Wochen vor Konzeption begonnen, empfiehlt das Netzwerk Gesund ins Leben 800 µg Folsäure/Tag (nicht nur 400 µg) bis zum Ende der 12. SSW — sofort starten!",
    );
  }
  if (missingVeganB12) {
    hints.push(
      "DGE-Leitplanke Vegan (2024): Bei rein pflanzlicher Kost reicht keine reine Lebensmittel-Umstellung — ein dauerhaftes Vitamin-B12-Präparat ist zwingend nötig.",
    );
  }
  if (uncheckedThyroidIodine) {
    hints.push(
      "Schilddrüsen-Vorbehalt (Netzwerk Gesund ins Leben): Bei bekannter Schilddrüsenerkrankung darf Jod in Schwangerschaft und Stillzeit ausdrücklich erst nach ärztlicher Rücksprache supplementiert werden!",
    );
  }
  if (input.action === "none") {
    hints.push("Wähle eine fachlich passende Alltags- oder Supplement-Maßnahme für dieses fiktive Profil.");
  } else if (!actionOk && !safetyViolated) {
    hints.push("Diese Maßnahme passt zu einem anderen Profil — prüfe das Thema und die Lebensphase oben erneut.");
  }
  if (input.classification === "unchecked") {
    hints.push("Ordne zusätzlich ein, ob Alltagskost genügt, gezielte Supplementierung gilt oder zuerst ärztliche Rücksprache nötig ist.");
  } else if (!classOk) {
    if (profile.id === "pregnancy-late-folate" && input.classification === "medical-check-first") {
      hints.push(
        "Wichtige Unterscheidung: Das Neuralrohr schließt sich bereits ca. 4 Wochen nach der Konzeption — die 800 µg Folsäure empfiehlt das Netzwerk Gesund ins Leben sofort als gezielte Supplementierung ohne Arzt-Aufschub (nur Jod bei Schilddrüsenerkrankung erfordert vorherige Rücksprache).",
      );
    } else if (profile.expectedClass === "everyday-food") {
      hints.push("Prüfe die Einordnung: Hier genügt für gesunde Erwachsene zuerst eine gezielte Alltags-Umstellung am Teller statt Tabletten.");
    } else if (profile.expectedClass === "medical-check-first") {
      hints.push("Prüfe die Einordnung: Hier gehört vor einer Eigen-Dosierung die ärztliche Abklärung bzw. Rücksprache dazu.");
    } else {
      hints.push("Prüfe die Einordnung: Für dieses Profil empfehlen DGE bzw. Netzwerk Gesund ins Leben ausdrücklich eine gezielte Supplementierung.");
    }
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
        "DGE-2024-B12-Leitplanke: Profil „Vegane Kost ohne B12“ wählen und dauerhaftes Vitamin-B12-Präparat als gezielte Supplementierung sicher einstellen",
      reached: ev.profile.id === "vegan-no-b12" && ev.allOk,
    },
    {
      id: "pregnancy-late-folate-800",
      label:
        "Folsäure-Spätstart (800 µg ohne Aufschub): Profil „Schwangerschaft: Folsäure-Spätstart“ als sofortige gezielte Supplementierung (bis Ende 12. SSW) lösen",
      reached: ev.profile.id === "pregnancy-late-folate" && ev.allOk,
    },
    {
      id: "iodine-thyroid-or-food-first",
      label:
        "Arztrücksprache vs. Alltagskost: Profil „Jod bei Schilddrüsenerkrankung“, „Winter-Vitamin-D“, „Unjodiertes Meersalz“ oder „Pflanzliches Eisen + Kaffee“ sauber lösen",
      reached:
        (ev.profile.id === "pregnancy-thyroid-iodine" ||
          ev.profile.id === "low-iodine" ||
          ev.profile.id === "winter-vitd" ||
          ev.profile.id === "plant-iron-coffee") &&
        ev.allOk,
    },
  ];
}
