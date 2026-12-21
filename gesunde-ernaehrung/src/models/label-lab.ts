import type { LabGoal } from "./drinks-lab";

export type CompareBasis = "portion" | "per100";
export type ProductPick = "none" | "a" | "b";
export type ClaimVerdict = "unchecked" | "sugar-free" | "natural-sugar" | "marketing-trap";
export type NutriGrade = "A" | "B" | "C" | "D" | "E";

export interface ProductSpec {
  readonly name: string;
  readonly claim: string;
  readonly portionLabel: string;
  readonly portionGrams: number;
  readonly nutriScore: NutriGrade;
  readonly sugarPer100: number;
  readonly satFatPer100: number;
  readonly saltPer100: number;
  readonly fiberPer100: number;
  readonly ingredients: string;
}

export interface ProductPair {
  readonly id: string;
  readonly category: string;
  readonly title: string;
  readonly unit: "g" | "ml";
  readonly productA: ProductSpec;
  readonly productB: ProductSpec;
  readonly betterChoice: "a" | "b";
  readonly expectedVerdict: Exclude<ClaimVerdict, "unchecked">;
  readonly explanation: string;
}

export const PRODUCT_PAIRS: readonly ProductPair[] = [
  {
    id: "muesli",
    category: "Frühstücks-Cerealien",
    title: "Knuspermüsli „Balance“ vs. Hafer-Vollkornmüsli",
    unit: "g",
    productA: {
      name: "Knuspermüsli „Balance“",
      claim: "„Mit Vollkorn & Honig“ (Portion: 30 g)",
      portionLabel: "30 g (real oft 70 g)",
      portionGrams: 30,
      nutriScore: "C",
      sugarPer100: 24.0,
      satFatPer100: 4.2,
      saltPer100: 0.45,
      fiberPer100: 5.5,
      ingredients:
        "HAFERVOLLKORNFLOCKEN (42 %), Zucker, Glukosesirup, Sonnenblumenöl, Reismehl, Honig (3 %), Gerstenmalzextrakt, Salz",
    },
    productB: {
      name: "Hafer-Beeren-Vollkornmüsli",
      claim: "Ohne Front-Slogan (Portion: 50 g)",
      portionLabel: "50 g",
      portionGrams: 50,
      nutriScore: "A",
      sugarPer100: 5.2,
      satFatPer100: 1.1,
      saltPer100: 0.04,
      fiberPer100: 10.4,
      ingredients:
        "HAFERVOLLKORNFLOCKEN (62 %), DINKELVOLLKORNFLOCKEN (24 %), Leinsamen, gefriergetrocknete Himbeeren (6 %), MANDELN",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "Im 30-g-Portionstrick wirkt Produkt A harmlos (7,2 g Zucker), pro 100 g enthält es aber 24 g Zucker durch aufgesplittete Zuckerarten (Zucker, Glukosesirup, Honig, Malzextrakt). Produkt B liefert doppelt so viele Ballaststoffe bei 5,2 g natürlichem Fruchtzucker.",
  },
  {
    id: "drink",
    category: "Fruchtgetränke",
    title: "Apfel-Mango-Direktsaft („ohne Zuckerzusatz“) vs. ungesüßter Früchtetee",
    unit: "ml",
    productA: {
      name: "Apfel-Mango-Direktsaft",
      claim: "„Ohne Zuckerzusatz“ (VO (EG) Nr. 1924/2006)",
      portionLabel: "150 ml",
      portionGrams: 150,
      nutriScore: "C",
      sugarPer100: 11.2,
      satFatPer100: 0.0,
      saltPer100: 0.01,
      fiberPer100: 0.2,
      ingredients: "Apfelsaft (75 %), Mangopüree (25 %). Enthält von Natur aus Zucker.",
    },
    productB: {
      name: "Ungesüßter Beeren-Früchtetee (kalt aufgegossen)",
      claim: "Ohne Zucker & ohne Süßstoffe",
      portionLabel: "250 ml",
      portionGrams: 250,
      nutriScore: "B",
      sugarPer100: 0.0,
      satFatPer100: 0.0,
      saltPer100: 0.0,
      fiberPer100: 0.0,
      ingredients: "Wasser, Hibiskusblüten, Apfelstücke, Hagebutten, Himbeerblätter",
    },
    betterChoice: "b",
    expectedVerdict: "natural-sugar",
    explanation:
      "„Ohne Zuckerzusatz“ (Health-Claims-Verordnung (EG) Nr. 1924/2006) heißt nicht zuckerfrei: Der Saft enthält 11,2 g freien Fruchtzucker pro 100 ml (~28 g in einem 250-ml-Glas). Zum Süßen zugesetztes Fruchtsaftkonzentrat wäre für den Claim rechtlich sogar unzulässig.",
  },
  {
    id: "kid-bar",
    category: "Kinder-Snacks (VZ Marktcheck 2025)",
    title: "„Kinder“-Milch-Knusperriegel vs. Hafer-Apfel-Nuss-Stange",
    unit: "g",
    productA: {
      name: "„Kinder“-Milch-Knusperriegel",
      claim: "„Mit extra Calcium & Milch für Schulkinder“",
      portionLabel: "21 g (1 Mini-Riegel)",
      portionGrams: 21,
      nutriScore: "E",
      sugarPer100: 41.0,
      satFatPer100: 14.5,
      saltPer100: 0.35,
      fiberPer100: 1.4,
      ingredients:
        "Zucker, Palmöl, MAGERMILCHPULVER (14 %), WEIZENMEHL, Kakaobutter, Glukose-Fruktose-Sirup, Calciumcarbonat, Aroma",
    },
    productB: {
      name: "Vollkorn-Hafer-Apfel-Riegel (ohne Schoko-Glasur)",
      claim: "Schlichte Verpackung",
      portionLabel: "35 g",
      portionGrams: 35,
      nutriScore: "B",
      sugarPer100: 14.0,
      satFatPer100: 1.8,
      saltPer100: 0.12,
      fiberPer100: 8.6,
      ingredients:
        "HAFERVOLLKORNFLOCKEN (54 %), getrocknete Apfelstücke (22 %), Rapsöl, fein gemahlene HASELNÜSSE (8 %), Zimt",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "„Kinderlebensmittel“ sind rechtlich keine geschützte Qualitätskategorie (Verbraucherzentralen Marktcheck 2025): Produkt A steht mit Zucker an Platz 1 bei 41 g Zucker und 14,5 g gesättigtem Fett pro 100 g — trotz Calcium-Werbung.",
  },
  {
    id: "yogurt",
    category: "Milchprodukte",
    title: "Fruchtjoghurt „Erdbeer-Traum“ vs. Naturjoghurt + frische Beeren",
    unit: "g",
    productA: {
      name: "Fruchtjoghurt „Erdbeer-Traum“",
      claim: "„Mit fruchtigen Erdbeeren“ (QUID: 6 % Erdbeeren)",
      portionLabel: "100 g (Becher hat 150 g)",
      portionGrams: 100,
      nutriScore: "C",
      sugarPer100: 13.8,
      satFatPer100: 2.1,
      saltPer100: 0.13,
      fiberPer100: 0.2,
      ingredients:
        "JOGHURT (3,5 % Fett), Zucker, Erdbeeren (6 %), modifizierte Stärke, Rote-Bete-Saftkonzentrat, natürliches Aroma",
    },
    productB: {
      name: "Naturjoghurt 1,5 % + frische/TK-Beeren",
      claim: "Selbst gemischt (20 % Beeren)",
      portionLabel: "150 g",
      portionGrams: 150,
      nutriScore: "A",
      sugarPer100: 4.8,
      satFatPer100: 0.9,
      saltPer100: 0.11,
      fiberPer100: 1.0,
      ingredients: "JOGHURT (1,5 % Fett; 80 %), Erdbeeren/Himbeeren (20 %)",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "Die QUID-Prozentangabe entlarvt den Fruchtjoghurt: Nur 6 % Erdbeeren, aber Zucker direkt an zweiter Stelle (13,8 g/100 g). Naturjoghurt plus echte Beeren spart rund zwei Drittel Zucker.",
  },
  {
    id: "bread",
    category: "Brot & Backwaren",
    title: "Dunkles „Vital“-Körnerbrot (Malz) vs. 100-%-Roggen-Vollkornbrot",
    unit: "g",
    productA: {
      name: "Dunkles „Vital“-Körnerbrot",
      claim: "„Herzhaft dunkel mit Körnern“",
      portionLabel: "45 g (1 Scheibe)",
      portionGrams: 45,
      nutriScore: "C",
      sugarPer100: 3.4,
      satFatPer100: 0.8,
      saltPer100: 1.55,
      fiberPer100: 4.1,
      ingredients:
        "WEIZENMEHL Type 550, Wasser, Sonnenblumenkerne (5 %), Roggensauerteig, GERSTENMALZEXTRAKT (färbend), Speisesalz, Hefe",
    },
    productB: {
      name: "Roggen-Vollkornbrot (echtes Vollkorn)",
      claim: "Vollkornmehl an Platz 1",
      portionLabel: "55 g (1 Scheibe)",
      portionGrams: 55,
      nutriScore: "A",
      sugarPer100: 1.8,
      satFatPer100: 0.3,
      saltPer100: 1.15,
      fiberPer100: 9.2,
      ingredients:
        "ROGGENVOLLKORNSCHROT (58 %), Wasser, ROGGENVOLLKORNMEHL (14 %), Natursauerteig, Jodsalz",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "Dunkle Farbe beweist kein Vollkorn: Malzextrakt färbt Weißmehl (WEIZENMEHL Type 550 an Platz 1) dunkel. Erst „Vollkornmehl/-schrot“ ganz vorn sichert über 9 g Ballaststoffe pro 100 g.",
  },
  {
    id: "soup",
    category: "Schnelle Suppen & Eintöpfe",
    title: "Tütensuppe „Tomate-Creme“ vs. Linsen-Gemüse-Eintopf (Dose)",
    unit: "ml",
    productA: {
      name: "Tütensuppe „Tomate-Creme“ (zubereitet)",
      claim: "„In 5 Minuten fertig“",
      portionLabel: "250 ml",
      portionGrams: 250,
      nutriScore: "C",
      sugarPer100: 3.6,
      satFatPer100: 1.2,
      saltPer100: 1.15,
      fiberPer100: 0.6,
      ingredients:
        "Wasser, Tomatenpulver (12 %), WEIZENMEHL, Zucker, Stärke, Palmöl, Speisesalz, Hefeextrakt, SAHNEPULVER",
    },
    productB: {
      name: "Linsen-Gemüse-Eintopf (mild gesalzen)",
      claim: "Sinnvoll verarbeitetes Basis-Fertiggericht",
      portionLabel: "400 ml",
      portionGrams: 400,
      nutriScore: "A",
      sugarPer100: 1.4,
      satFatPer100: 0.2,
      saltPer100: 0.58,
      fiberPer100: 4.5,
      ingredients:
        "Wasser, Linsen (28 %), Karotten, Kartoffeln, SELLERIE, Tomatenmark, Rapsöl, Jodsalz, Gewürze",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "Der 100-ml-Vergleich zeigt den Unterschied bei Salz (1,15 g vs. 0,58 g) und Ballaststoffen (0,6 g vs. 4,5 g). Nicht jedes Fertigprodukt ist gleich — der Nutri-Score innerhalb derselben Kategorie hilft beim schnellen Griff.",
  },
  {
    id: "cereal",
    category: "Frühstücks-Flakes",
    title: "Schoko-Kissen-Cerealien vs. Zarte Haferflocken",
    unit: "g",
    productA: {
      name: "Schoko-Kissen „Power-Start“",
      claim: "„Mit 7 Vitaminen & Eisen“ (Portion: 30 g)",
      portionLabel: "30 g",
      portionGrams: 30,
      nutriScore: "D",
      sugarPer100: 29.5,
      satFatPer100: 4.8,
      saltPer100: 0.72,
      fiberPer100: 3.4,
      ingredients:
        "WEIZENMEHL, Zucker, Sonnenblumenöl, fettarmes Kakaopulver (5 %), Glukosesirup, HASELNÜSSE (2 %), Salz, Vitaminmischung",
    },
    productB: {
      name: "Zarte Haferflocken (100 % Vollkorn)",
      claim: "Eine einzige Zutat",
      portionLabel: "50 g",
      portionGrams: 50,
      nutriScore: "A",
      sugarPer100: 0.8,
      satFatPer100: 1.2,
      saltPer100: 0.01,
      fiberPer100: 10.0,
      ingredients: "HAFERVOLLKORNFLOCKEN (100 %)",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "Zugesetzte Vitamine machen eine Süßigkeit mit 29,5 g Zucker pro 100 g nicht zum gesunden Frühstück. Haferflocken liefern 10 g Ballaststoffe bei unter 1 g Zucker.",
  },
  {
    id: "frozen-veg",
    category: "Tiefkühl-Gemüse",
    title: "TK-Rahm-Brokkoli gewürzt vs. TK-Natur-Brokkoli",
    unit: "g",
    productA: {
      name: "TK-Brokkoli in Käse-Rahm-Soße",
      claim: "„Cremig vorgewürzt“",
      portionLabel: "150 g",
      portionGrams: 150,
      nutriScore: "C",
      sugarPer100: 2.8,
      satFatPer100: 3.6,
      saltPer100: 0.92,
      fiberPer100: 1.8,
      ingredients:
        "Brokkoli (55 %), Wasser, SAHNE (14 %), KÄSE (5 %), modifizierte Stärke, Speisesalz, Zucker, Gewürze",
    },
    productB: {
      name: "TK-Brokkoli-Röschen naturbelassen",
      claim: "Schockgefrostet ohne Zusätze",
      portionLabel: "200 g",
      portionGrams: 200,
      nutriScore: "A",
      sugarPer100: 1.5,
      satFatPer100: 0.1,
      saltPer100: 0.03,
      fiberPer100: 3.0,
      ingredients: "Brokkoli (100 %)",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "TK-Naturgemüse ist ein Paradebeispiel für sinnvolle Verarbeitung (100 % Gemüse, kaum Salz/gesättigtes Fett). In Fertig-Rahmsoßen schrumpft der Gemüseanteil auf 55 % bei deutlich mehr Salz und gesättigtem Fett.",
  },
];

export interface LabelLabInput {
  readonly pairId: string;
  readonly compareBasis: CompareBasis;
  readonly selectedProduct: ProductPick;
  readonly claimVerdict: ClaimVerdict;
}

export interface LabelEvaluation {
  readonly pair: ProductPair;
  readonly basisOk: boolean;
  readonly pickOk: boolean;
  readonly verdictOk: boolean;
  readonly allOk: boolean;
  readonly feedback: string;
}

export const INITIAL_LABEL_INPUT: LabelLabInput = {
  pairId: "muesli",
  compareBasis: "portion",
  selectedProduct: "none",
  claimVerdict: "unchecked",
};

export function findProductPair(id: string): ProductPair {
  return PRODUCT_PAIRS.find((p) => p.id === id) ?? PRODUCT_PAIRS[0];
}

export function displayedNutrient(per100: number, portionGrams: number, basis: CompareBasis): number {
  return basis === "per100" ? per100 : (per100 * portionGrams) / 100;
}

export function evaluateLabel(input: LabelLabInput): LabelEvaluation {
  const pair = findProductPair(input.pairId);
  const basisOk = input.compareBasis === "per100";
  const pickOk = input.selectedProduct === pair.betterChoice;
  const verdictOk = input.claimVerdict === pair.expectedVerdict;
  const allOk = basisOk && pickOk && verdictOk;

  const hints: string[] = [];
  if (!basisOk) {
    hints.push(
      "Du vergleichst noch Hersteller-Portionen — schalte auf „pro 100 g / 100 ml“ um, um Portions-Tricks auszuschließen.",
    );
  }
  if (input.selectedProduct === "none") {
    hints.push("Wähle Produkt A oder Produkt B als nährstoffdichtere Alltagswahl.");
  } else if (!pickOk) {
    hints.push("Prüfe Zucker, Salz, gesättigte Fette, Ballaststoffe und Zutatenreihenfolge pro 100 g/ml erneut.");
  }
  if (input.claimVerdict === "unchecked") {
    hints.push("Ordne auch das Werbeversprechen (LMIV / Health-Claims-Verordnung) ein.");
  } else if (!verdictOk) {
    hints.push(
      pair.id === "drink"
        ? "Achtung bei „ohne Zuckerzusatz“ (VO (EG) Nr. 1924/2006): Es bedeutet NICHT zuckerfrei — von Natur aus enthaltener Fruchtzucker zählt voll weiter!"
        : "Prüfe, ob das Front-Versprechen im Vergleich zu Zutatenliste (QUID) und 100-g-Werten eher ein Marketing-Trick ist.",
    );
  }

  return {
    pair,
    basisOk,
    pickOk,
    verdictOk,
    allOk,
    feedback: allOk ? pair.explanation : hints.join(" "),
  };
}

export function evaluateLabelGoals(input: LabelLabInput): readonly LabGoal[] {
  const ev = evaluateLabel(input);
  return [
    {
      id: "per100-compare",
      label:
        "100-g-Brille statt Portions-Trick: Auf „pro 100 g / 100 ml“ schalten und beim gewählten Produktpaar das bessere Produkt treffen",
      reached: ev.basisOk && ev.pickOk,
    },
    {
      id: "no-added-sugar-claim",
      label:
        "Health-Claim „ohne Zuckerzusatz“ (VO (EG) Nr. 1924/2006) klären: Fruchtgetränke-Paar wählen, auf 100 ml vergleichen und korrekt als „enthält von Natur aus Zucker (≠ zuckerfrei)“ einordnen",
      reached: ev.pair.id === "drink" && ev.allOk,
    },
    {
      id: "kids-marketing-trap",
      label:
        "Kinder-/Front-Marketing entlarven: Kinder-Riegel, Fruchtjoghurt oder Schoko-Kissen auf 100 g prüfen, das bessere Produkt wählen und den Werbetrick benennen",
      reached:
        (ev.pair.id === "kid-bar" || ev.pair.id === "yogurt" || ev.pair.id === "cereal") &&
        ev.allOk,
    },
  ];
}
