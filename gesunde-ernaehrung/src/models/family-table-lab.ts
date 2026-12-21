import type { LabGoal } from "./drinks-lab";

export type FamilyConflictId =
  | "broccoli-refused"
  | "dessert-bargain"
  | "barely-eats-today"
  | "short-order-cook"
  | "tablet-at-table"
  | "grazing-between-meals";

export type ParentResponseId =
  | "none"
  | "neutral-mere-exposure"
  | "no-bribe-equal-dessert"
  | "respect-satiety-end-calmly"
  | "deconstructed-safe-food"
  | "screen-free-calm-routine"
  | "structured-meal-pauses"
  | "pressure-three-bites"
  | "bribe-with-sweets"
  | "cook-extra-meal"
  | "allow-tablet-distraction"
  | "allow-afternoon-grazing";

export type ResponsibilityLane =
  | "unchecked"
  | "parents-what-when-where"
  | "child-whether-how-much"
  | "parents-control-amount";

export type IndicatorLevel = "good" | "mixed" | "risk";

export interface QualitativeIndicator {
  readonly label: string;
  readonly stateText: string;
  readonly level: IndicatorLevel;
}

export interface FamilyConflict {
  readonly id: FamilyConflictId;
  readonly title: string;
  readonly topicTag: string;
  readonly context: string;
  readonly expectedResponse: Exclude<
    ParentResponseId,
    | "none"
    | "pressure-three-bites"
    | "bribe-with-sweets"
    | "cook-extra-meal"
    | "allow-tablet-distraction"
    | "allow-afternoon-grazing"
  >;
  readonly expectedLane: Exclude<ResponsibilityLane, "unchecked" | "parents-control-amount">;
  readonly evidenceAnchor: string;
  readonly explanation: string;
}

export const FAMILY_CONFLICTS: readonly FamilyConflict[] = [
  {
    id: "broccoli-refused",
    title: "1 · „Ich mag keinen Brokkoli!“ (3 Jahre, Neophobie-Phase)",
    topicTag: "Situation: Neues Gemüse abgelehnt · 3 Jahre",
    context:
      "Auf dem Familientisch stehen Vollkornnudeln, milde Linsensoße und gedünsteter Brokkoli. Das 3-jährige Kind schiebt den Brokkoli sofort weg und ruft: „Bäh, grün!“",
    expectedResponse: "neutral-mere-exposure",
    expectedLane: "child-whether-how-much",
    evidenceAnchor: "Nekitsing 2018 (n = 4 017) · Wardle 2003 · Netzwerk Gesund ins Leben",
    explanation:
      "Zwischen 2 und 6 Jahren erreicht die Neophobie (Vorsicht gegenüber Neuem) ihren Höhepunkt. Laut Netzwerk Gesund ins Leben (moderate Evidenz) und der Metaanalyse von Nekitsing et al. (2018; 30 Studien / 44 Interventionsarme) steigert wiederholtes, druckfreies Anbieten und Probieren (oft 8–10 oder mehr Probierversuche) die Akzeptanz, während Aufess-Druck in Experimenten (Galloway 2006) in der Situation mehr Abwehr und weniger Verzehr auslöste. Ob das Kind heute probiert, liegt in der Kind-Bahn.",
  },
  {
    id: "dessert-bargain",
    title: "2 · „Wenn du drei Löffel Erbsen isst, gibt es Eis!“ (4 Jahre)",
    topicTag: "Situation: Nachtisch-Verhandlung am Tisch · 4 Jahre",
    context:
      "Das 4-jährige Kind schielt auf das geplante Beeren-Joghurt-Dessert und rührt die Erbsen nicht an. Alex ist versucht zu verhandeln: „Erst noch drei Löffel Erbsen, sonst kein Nachtisch!“",
    expectedResponse: "no-bribe-equal-dessert",
    expectedLane: "parents-what-when-where",
    evidenceAnchor: "Birch et al. 1984 (Konzept-Übertragung) · Netzwerk Gesund ins Leben",
    explanation:
      "Im klassischen Experiment von Birch et al. (1984) mit ungewohnten Getränken im Vorschulalter senkte eine „Wenn-dann“-Belohnung die Beliebtheit der als Pflicht eingesetzten Speise. Auch wenn das Netzwerk Gesund ins Leben die Studienlage insgesamt als heterogen einstuft, empfiehlt es klar: Essen weder zur Belohnung noch zur Bestrafung nutzen! Ob und wann es ein kleines Dessert gibt, entscheiden Eltern neutral im Angebot (Eltern-Bahn Was/Wann).",
  },
  {
    id: "barely-eats-today",
    title: "3 · Kind isst heute Abend kaum etwas (2,5 Jahre, gesund & munter)",
    topicTag: "Situation: Schwankender Appetit · 2,5 Jahre",
    context:
      "Das 2,5-jährige Kind hat mittags in der Kita gut gegessen, nimmt abends aber nur drei Bissen Brot und klettert dann unruhig vom Stuhl („Satt!“). Sam sorgt sich, ob es nachts hungrig aufwacht.",
    expectedResponse: "respect-satiety-end-calmly",
    expectedLane: "child-whether-how-much",
    evidenceAnchor: "Satter 1986/1990 (sDOR) · Netzwerk Gesund ins Leben (Hunger & Sättigung)",
    explanation:
      "Gesunde Kleinkinder regulieren ihre Energieaufnahme über Tage hinweg erstaunlich verlässlich. Laut Netzwerk Gesund ins Leben genügt 1–2× freundliches Ermutigen ohne Tricks oder Spiele; lehnt das Kind weiter ab, respektieren Eltern das Sättigungssignal, beenden die Mahlzeit ruhig und schieben keine Extraspeisen als Ersatz nach. Ob und wie viel gegessen wird, gehört in die Kind-Bahn.",
  },
  {
    id: "short-order-cook",
    title: "4 · Drei Wünsche um 18:15 Uhr („Ich will aber extra Nudeln mit Ketchup!“)",
    topicTag: "Situation: Unterschiedliche Vorlieben · 18:15 Uhr",
    context:
      "Es gibt eine salzarm gekochte Gemüse-Kichererbsen-Pfanne mit Naturreis; das 5-jährige Kind fordert wütend ein komplett eigenes Extra-Gericht („Nudeln mit Ketchup, sonst esse ich nichts!“).",
    expectedResponse: "deconstructed-safe-food",
    expectedLane: "parents-what-when-where",
    evidenceAnchor: "Satter sDOR · Baukasten-Familienessen (Deconstructed Meals)",
    explanation:
      "Statt als erschöpfte Kurzbestell-Küche für jedes Familienmitglied extra zu kochen, liegt das „Was“ klar in der Eltern-Bahn: Ein modulares Baukasten-Gericht (Reis, milde Kichererbsen, Gemüsesorten, Joghurt-Dip getrennt in Schüsseln — Kinderportion vor dem Salzen abnehmen) stellt sicher, dass immer mindestens eine vertraute, gern gegessene Komponente auf dem Tisch steht.",
  },
  {
    id: "tablet-at-table",
    title: "5 · Unruhe am Tisch: „Darf ich beim Essen eine Folge schauen?“",
    topicTag: "Situation: Ablenkung & Bildschirmmedien · 4 Jahre",
    context:
      "Nach einem langen Tag ist das 4-jährige Kind zappelig. Mit dem Tablet neben dem Teller würde es zwar still sitzen und nebenbei mehr essen — aber ist das hilfreich?",
    expectedResponse: "screen-free-calm-routine",
    expectedLane: "parents-what-when-where",
    evidenceAnchor: "Netzwerk Gesund ins Leben (Gemeinsame Mahlzeiten) · Dallacker 2019",
    explanation:
      "Bildschirmmedien lenken von den eigenen Hunger- und Sättigungssignalen ab und verdrängen das soziale Vorbild am Tisch. Laut Netzwerk Gesund ins Leben und der Metaanalyse von Dallacker et al. (2019 — überwiegend Beobachtungsstudien, kleine Effektstärke) hängen ausgeschaltete Bildschirme, ruhige Atmosphäre und positives Vorbild positiv mit der Ernährungsqualität zusammen. Das „Wo und Wie“ gestalten die Eltern.",
  },
  {
    id: "grazing-between-meals",
    title: "6 · Dauer-Snacking am Nachmittag — und um 18:00 Uhr „keinen Hunger“",
    topicTag: "Situation: Zwischenmahlzeiten & Rhythmus · 3 Jahre",
    context:
      "Zwischen 15:00 und 17:30 Uhr knabbert das 3-jährige Kind immer wieder Salzstangen, Kekse und trinkt zwischendurch Kakao. Um 18:00 Uhr am Familientisch verweigert es das Abendessen.",
    expectedResponse: "structured-meal-pauses",
    expectedLane: "parents-what-when-where",
    evidenceAnchor: "Netzwerk Gesund ins Leben (Gemeinsame Mahlzeiten & Kariesprävention)",
    explanation:
      "Verlässliche Essenszeiten (z. B. 3 Hauptmahlzeiten und 2 kleinere Zwischenmahlzeiten) mit 2–3 Stunden essensfreien Pausen — in denen es außer Wasser oder ungesüßtem Tee auch keine Milch oder Snacks gibt — sorgen dafür, dass Kinder mit echtem Appetit an den Tisch kommen und schützen nebenbei die Zähne. Das „Wann“ ist Eltern-Aufgabe.",
  },
];

export interface FamilyTableLabInput {
  readonly conflictId: FamilyConflictId;
  readonly response: ParentResponseId;
  readonly laneCheck: ResponsibilityLane;
}

export interface FamilyTableEvaluation {
  readonly conflict: FamilyConflict;
  readonly responseOk: boolean;
  readonly laneOk: boolean;
  readonly counterproductive: boolean;
  readonly allOk: boolean;
  readonly indicators: readonly [
    QualitativeIndicator,
    QualitativeIndicator,
    QualitativeIndicator,
    QualitativeIndicator,
  ];
  readonly feedback: string;
}

export const INITIAL_FAMILY_TABLE_INPUT: FamilyTableLabInput = {
  conflictId: "broccoli-refused",
  response: "none",
  laneCheck: "unchecked",
};

export function findFamilyConflict(id: string): FamilyConflict {
  return FAMILY_CONFLICTS.find((c) => c.id === id) ?? FAMILY_CONFLICTS[0];
}

export function evaluateFamilyTable(input: FamilyTableLabInput): FamilyTableEvaluation {
  const conflict = findFamilyConflict(input.conflictId);
  const isPressure = input.response === "pressure-three-bites";
  const isBribe = input.response === "bribe-with-sweets";
  const isExtraCook = input.response === "cook-extra-meal";
  const isTablet = input.response === "allow-tablet-distraction";
  const isGrazing = input.response === "allow-afternoon-grazing";
  const breaksLane = input.laneCheck === "parents-control-amount";

  const counterproductive =
    isPressure || isBribe || isExtraCook || isTablet || isGrazing || breaksLane;
  const responseOk = !counterproductive && input.response === conflict.expectedResponse;
  const laneOk = !breaksLane && input.laneCheck === conflict.expectedLane;
  const allOk = responseOk && laneOk && !counterproductive;

  const pressureInd: QualitativeIndicator =
    isPressure || isBribe || breaksLane
      ? { label: "Druckfreiheit", stateText: "Belastet (Druck/Handel)", level: "risk" }
      : input.response === "none"
        ? { label: "Druckfreiheit", stateText: "Noch offen", level: "mixed" }
        : isExtraCook || isTablet || isGrazing
          ? { label: "Druckfreiheit", stateText: "Kurzfristig ruhig", level: "mixed" }
          : { label: "Druckfreiheit", stateText: "Hoch · entspannt", level: "good" };

  const splitInd: QualitativeIndicator =
    breaksLane || isPressure || isBribe
      ? { label: "Verantwortungsteilung", stateText: "Durchbrochen", level: "risk" }
      : isExtraCook || isTablet || isGrazing
        ? { label: "Verantwortungsteilung", stateText: "Eltern-Bahn geschwächt", level: "risk" }
        : allOk
          ? { label: "Verantwortungsteilung", stateText: "Klar (sDOR)", level: "good" }
          : { label: "Verantwortungsteilung", stateText: "Zuordnung prüfen", level: "mixed" };

  const exposureInd: QualitativeIndicator =
    isPressure || isBribe
      ? { label: "Probierchance", stateText: "Blockiert (Abwehr)", level: "risk" }
      : isExtraCook || isTablet || isGrazing
        ? { label: "Probierchance", stateText: "Geschwächt (Ablenkung/Ersatz)", level: "risk" }
        : responseOk
          ? { label: "Probierchance", stateText: "Offen · druckfrei", level: "good" }
          : { label: "Probierchance", stateText: "Unklar", level: "mixed" };

  const reliefInd: QualitativeIndicator = isExtraCook
    ? { label: "Eltern-Entlastung", stateText: "Erschöpfend (Doppelkoch)", level: "risk" }
    : isPressure || isBribe
      ? { label: "Eltern-Entlastung", stateText: "Machtkampf am Tisch", level: "risk" }
      : isTablet || isGrazing
        ? { label: "Eltern-Entlastung", stateText: "Verzögert Konflikt nur", level: "risk" }
        : allOk
          ? { label: "Eltern-Entlastung", stateText: "Entlastend & planbar", level: "good" }
          : { label: "Eltern-Entlastung", stateText: "In Prüfung", level: "mixed" };

  const hints: string[] = [];
  if (isPressure) {
    hints.push(
      "DRUCK-WARNUNG (Galloway et al., 2006 / Gesund ins Leben): Aufess-Druck löste im Experiment mehr negative Kommentare und geringeren Verzehr aus und durchbricht die Kind-Bahn!",
    );
  }
  if (isBribe) {
    hints.push(
      "BELOHNUNGSHANDEL-WARNUNG (Birch et al., 1984 / Gesund ins Leben): „Erst Gemüse, dann Nachtisch“ wertet das Gemüse ab und den Nachtisch auf — Essen niemals als Belohnung oder Bestrafung einsetzen!",
    );
  }
  if (isExtraCook) {
    hints.push(
      "KURZBESTELL-WARNUNG (Netzwerk Gesund ins Leben / Satter): Sofort ein Extra-Gericht zu kochen, gibt die Eltern-Bahn („Was“) auf, erschöpft Eltern dauerhaft und verhindert Gewöhnung an die Familienkost.",
    );
  }
  if (isTablet) {
    hints.push(
      "BILDSCHIRM-WARNUNG (Netzwerk Gesund ins Leben): Bildschirmmedien beim Essen lenken von Hunger- und Sättigungssignalen ab und verdrängen das soziale Vorbild am Tisch.",
    );
  }
  if (isGrazing) {
    hints.push(
      "RHYTHMUS-WARNUNG (Netzwerk Gesund ins Leben): Dauer-Snacking und Kakao zwischen den Mahlzeiten dämpfen den Appetit am Familientisch und belasten die Milchzähne — 2–3 h Essenspausen (nur Wasser/ungesüßter Tee) helfen!",
    );
  }
  if (breaksLane) {
    hints.push(
      "VERANTWORTUNGSTEILUNG DURCHBROCHEN (Satter sDOR): Eltern bestimmen Was, Wann und Wo — NICHT, ob und wie viel ein gesundes Kind davon isst!",
    );
  }

  if (input.response === "none") {
    hints.push("Wähle zuerst eine konkrete Eltern-Reaktion für diesen Tischkonflikt.");
  } else if (!responseOk && !counterproductive) {
    hints.push(
      "Diese Reaktion ist zwar grundsätzlich freundlich, passt aber gezielter zu einem anderen Tischkonflikt — lies die Situation oben noch einmal genau.",
    );
  }

  if (input.laneCheck === "unchecked") {
    hints.push("Ordne außerdem zu, welche Bahn der Verantwortungsteilung (Eltern-Bahn vs. Kind-Bahn) hier im Mittelpunkt steht.");
  } else if (!laneOk && !breaksLane) {
    hints.push(
      conflict.expectedLane === "child-whether-how-much"
        ? "Schau genau hin: Geht es hier primär darum, das Ob und Wie viel (Appetit, Sättigung, Probier-Tempo) in der Kind-Bahn zu respektieren?"
        : "Schau genau hin: Geht es hier primär um Struktur, Auswahl, Rhythmus oder Umgebung — also die Eltern-Bahn (Was, Wann, Wo)?",
    );
  }

  return {
    conflict,
    responseOk,
    laneOk,
    counterproductive,
    allOk,
    indicators: [pressureInd, splitInd, exposureInd, reliefInd],
    feedback: allOk ? conflict.explanation : hints.join(" "),
  };
}

export function evaluateFamilyTableGoals(input: FamilyTableLabInput): readonly LabGoal[] {
  const ev = evaluateFamilyTable(input);
  return [
    {
      id: "pressure-free-exposure",
      label:
        "Neophobie & Nachtisch-Konflikt: Konflikt 1 („Brokkoli abgelehnt“) oder Konflikt 2 („Nachtisch-Verhandlung“) stimmig lösen",
      reached:
        (ev.conflict.id === "broccoli-refused" || ev.conflict.id === "dessert-bargain") &&
        ev.allOk,
    },
    {
      id: "protect-satiety-lane",
      label: "Schwankender Kinder-Appetit: Konflikt 3 („Kind isst heute kaum“) stimmig lösen",
      reached: ev.conflict.id === "barely-eats-today" && ev.allOk,
    },
    {
      id: "parent-lane-structure",
      label:
        "Alltagsstruktur am Familientisch: Konflikt 4 („Drei Wünsche“), Konflikt 5 („Tablet beim Essen“) oder Konflikt 6 („Dauer-Snacking“) stimmig lösen",
      reached:
        (ev.conflict.id === "short-order-cook" ||
          ev.conflict.id === "tablet-at-table" ||
          ev.conflict.id === "grazing-between-meals") &&
        ev.allOk,
    },
  ];
}
