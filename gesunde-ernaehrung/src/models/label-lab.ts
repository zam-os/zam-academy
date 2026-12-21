import type { LabGoal } from "./drinks-lab";

export type CompareBasis = "portion" | "per100";
export type ProductPick = "none" | "a" | "b";
export type ClaimVerdict =
  | "unchecked"
  | "sugar-free"
  | "natural-sugar"
  | "marketing-trap"
  | "honest-convenience";
export type NutriGrade = "A" | "B" | "C" | "D" | "E";

export interface ProductSpec {
  readonly name: string;
  readonly claim: string;
  readonly portionLabel: string;
  readonly portionGrams: number;
  readonly nutriScore: NutriGrade;
  readonly energyKjPer100: number;
  readonly sugarPer100: number;
  readonly satFatPer100: number;
  readonly saltPer100: number;
  readonly fiberPer100: number;
  readonly proteinPer100: number;
  readonly fvlPercent: number;
  readonly isBeverage?: boolean;
  readonly isWater?: boolean;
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

const NS2024_THRESHOLDS = {
  energy: [335, 670, 1005, 1340, 1675, 2010, 2345, 2680, 3015, 3350],
  energyBev: [30, 90, 150, 210, 240, 270, 300, 330, 360, 390],
  sugars: [3.4, 6.8, 10, 14, 17, 20, 24, 27, 31, 34, 37, 41, 44, 48, 51],
  sugarsBev: [0.5, 2, 3.5, 5, 6, 7, 8, 9, 10, 11],
  satFat: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  salt: [0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.4, 2.6, 2.8, 3, 3.2, 3.4, 3.6, 3.8, 4],
  fvl: [40, 60, 80, 80, 80],
  fvlBev: [40, 40, 60, 60, 80, 80],
  fiber: [3.0, 4.1, 5.2, 6.3, 7.4],
  protein: [2.4, 4.8, 7.2, 9.6, 12, 14, 17],
  proteinBev: [1.2, 1.5, 1.8, 2.1, 2.4, 2.7, 3.0],
} as const;

function countPoints(value: number, thresholds: readonly number[]): number {
  let pts = 0;
  for (const t of thresholds) {
    if (value > t) pts++;
  }
  return pts;
}

/**
 * Computes the official updated European Nutri-Score (2023/2024 algorithm)
 * for general foods and beverages per 100 g / 100 ml.
 */
export function computeNutriScore2024(spec: ProductSpec): { score: number; grade: NutriGrade } {
  const isBev = Boolean(spec.isBeverage);
  const energyPts = countPoints(
    spec.energyKjPer100,
    isBev ? NS2024_THRESHOLDS.energyBev : NS2024_THRESHOLDS.energy,
  );
  const sugarPts = countPoints(
    spec.sugarPer100,
    isBev ? NS2024_THRESHOLDS.sugarsBev : NS2024_THRESHOLDS.sugars,
  );
  const satFatPts = countPoints(spec.satFatPer100, NS2024_THRESHOLDS.satFat);
  const saltPts = countPoints(spec.saltPer100, NS2024_THRESHOLDS.salt);
  const neg = energyPts + sugarPts + satFatPts + saltPts;

  const fiberPts = countPoints(spec.fiberPer100, NS2024_THRESHOLDS.fiber);
  const fvlPts = countPoints(
    spec.fvlPercent,
    isBev ? NS2024_THRESHOLDS.fvlBev : NS2024_THRESHOLDS.fvl,
  );
  const proteinPts = countPoints(
    spec.proteinPer100,
    isBev ? NS2024_THRESHOLDS.proteinBev : NS2024_THRESHOLDS.protein,
  );
  const countProteins = isBev || neg < 11;
  const pos = fiberPts + fvlPts + (countProteins ? proteinPts : 0);
  const score = neg - pos;

  let grade: NutriGrade;
  if (isBev) {
    if (spec.isWater) grade = "A";
    else if (score <= 2) grade = "B";
    else if (score <= 6) grade = "C";
    else if (score <= 9) grade = "D";
    else grade = "E";
  } else {
    if (score <= 0) grade = "A";
    else if (score <= 2) grade = "B";
    else if (score <= 10) grade = "C";
    else if (score <= 18) grade = "D";
    else grade = "E";
  }
  return { score, grade };
}

export const PRODUCT_PAIRS: readonly ProductPair[] = [
  {
    id: "muesli",
    category: "Frühstücks-Cerealien (derselbe Anlass)",
    title: "Knuspermüsli „Balance“ vs. Hafer-Beeren-Vollkornmüsli",
    unit: "g",
    productA: {
      name: "Knuspermüsli „Balance“",
      claim: "„Mit Vollkorn & Honig“ (Portion: 30 g)",
      portionLabel: "30 g (real oft 70 g)",
      portionGrams: 30,
      nutriScore: "D",
      energyKjPer100: 1860,
      sugarPer100: 24.0,
      satFatPer100: 4.2,
      saltPer100: 0.45,
      fiberPer100: 5.5,
      proteinPer100: 8.5,
      fvlPercent: 0,
      ingredients:
        "HAFERVOLLKORNFLOCKEN (42 %), Zucker, Glukosesirup, Sonnenblumenöl, Reismehl, Honig (3 %), GERSTENMALZEXTRAKT, Salz",
    },
    productB: {
      name: "Hafer-Beeren-Vollkornmüsli",
      claim: "Ohne Front-Slogan (Portion: 50 g)",
      portionLabel: "50 g",
      portionGrams: 50,
      nutriScore: "A",
      energyKjPer100: 1520,
      sugarPer100: 5.2,
      satFatPer100: 1.1,
      saltPer100: 0.04,
      fiberPer100: 10.4,
      proteinPer100: 12.5,
      fvlPercent: 12,
      ingredients:
        "HAFERVOLLKORNFLOCKEN (62 %), DINKELVOLLKORNFLOCKEN (24 %), Leinsamen, gefriergetrocknete Himbeeren (6 %), MANDELN",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "Im 30-g-Portionstrick wirkt Produkt A harmlos (7,2 g Zucker), pro 100 g enthält es aber 24 g Zucker durch aufgesplittete Zuckerarten (Zucker, Glukosesirup, Honig, GERSTENMALZEXTRAKT) und erreicht nach dem 2024-Algorithmus nur Nutri-Score D. Produkt B liefert doppelt so viele Ballaststoffe bei 5,2 g natürlichem Fruchtzucker (Nutri-Score A).",
  },
  {
    id: "drink",
    category: "Erfrischungsgetränke (Getränke-Nutri-Score · derselbe Anlass)",
    title: "Ungesüßter Früchtetee (heiß aufgebrüht, abgekühlt) vs. Apfel-Mango-Fruchtnektar („ohne Zuckerzusatz“)",
    unit: "ml",
    productA: {
      name: "Ungesüßter Beeren-Früchtetee (heiß aufgebrüht & abgekühlt)",
      claim: "Ohne Zucker & ohne Süßstoffe (BfR: sprudelnd kochend aufgießen)",
      portionLabel: "250 ml",
      portionGrams: 250,
      nutriScore: "B",
      energyKjPer100: 8,
      sugarPer100: 0.0,
      satFatPer100: 0.0,
      saltPer100: 0.0,
      fiberPer100: 0.0,
      proteinPer100: 0.0,
      fvlPercent: 0,
      isBeverage: true,
      ingredients: "Wasser (sprudelnd kochend aufgegossen, dann abgekühlt), Hibiskusblüten, Apfelstücke, Hagebutten",
    },
    productB: {
      name: "Apfel-Mango-Fruchtnektar (60 % Frucht)",
      claim: "„Ohne Zuckerzusatz“ (§ 3 Abs. 6 FrSaftErfrischGetrV & VO (EG) Nr. 1924/2006)",
      portionLabel: "150 ml",
      portionGrams: 150,
      nutriScore: "D",
      energyKjPer100: 155,
      sugarPer100: 8.4,
      satFatPer100: 0.0,
      saltPer100: 0.01,
      fiberPer100: 0.3,
      proteinPer100: 0.3,
      fvlPercent: 60,
      isBeverage: true,
      ingredients: "Apfelsaft (42 %), Wasser, Mangomark (18 %). Enthält von Natur aus Zucker.",
    },
    betterChoice: "a",
    expectedVerdict: "natural-sugar",
    explanation:
      "Bei Fruchtnektar ist „ohne Zuckerzusatz“ nach § 3 Abs. 6 FrSaftErfrischGetrV & VO (EG) Nr. 1924/2006 zulässig (bei reinem Fruchtsaft hingegen gilt wegen gesetzlichem Zuckerungsverbot nur „Fruchtsäfte enthalten nur von Natur aus vorkommende Zucker“). Trotz Claim liefert der Nektar 8,4 g freien Zucker pro 100 ml (~21 g pro 250-ml-Glas; Nutri-Score D auf der Getränkeskala). Heiß aufgebrühter, abgekühlter Früchtetee (BfR-Hygienehinweis!) hat 0 g Zucker (Nutri-Score B; nur Wasser erhält A).",
  },
  {
    id: "kid-bar",
    category: "Süße Snacks & Gebäck (Anlass Zwischenmahlzeit)",
    title: "Bunte „Kinder“-Schoko-Knusper-Sterne vs. Vollkorn-Hafer-Apfel-Riegel",
    unit: "g",
    productA: {
      name: "„Kinder“-Schoko-Knusper-Gebäck (Comic-Verpackung)",
      claim: "Comic-Figur & „Kleiner Pause-Spaß“ (Portion: 21 g)",
      portionLabel: "21 g (1 Mini-Riegel)",
      portionGrams: 21,
      nutriScore: "E",
      energyKjPer100: 2150,
      sugarPer100: 41.0,
      satFatPer100: 14.5,
      saltPer100: 0.35,
      fiberPer100: 1.4,
      proteinPer100: 5.5,
      fvlPercent: 0,
      ingredients:
        "Zucker, Sonnenblumen- und Palmfett, MAGERMILCHPULVER (14 %), WEIZENMEHL, Kakaobutter, Glukose-Fruktose-Sirup, Aroma",
    },
    productB: {
      name: "Vollkorn-Hafer-Apfel-Riegel (ohne Schoko-Glasur)",
      claim: "Schlichte Verpackung",
      portionLabel: "35 g",
      portionGrams: 35,
      nutriScore: "B",
      energyKjPer100: 1550,
      sugarPer100: 14.5,
      satFatPer100: 1.8,
      saltPer100: 0.15,
      fiberPer100: 6.8,
      proteinPer100: 8.5,
      fvlPercent: 22,
      ingredients:
        "HAFERVOLLKORNFLOCKEN (54 %), getrocknete Apfelstücke (22 %), Rapsöl, fein gemahlene HASELNÜSSE (8 %), Zimt",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "„Kinderlebensmittel“ sind rechtlich keine geschützte Qualitätskategorie (Marktcheck der Verbraucherzentrale Baden-Württemberg e. V., März 2025): Comic-Optik und Mini-Portionen (21 g) kaschieren 41 g Zucker und 14,5 g gesättigte Fette pro 100 g (Nutri-Score E). Produkt B liefert 6,8 g Ballaststoffe und Nutri-Score B.",
  },
  {
    id: "yogurt",
    category: "Milchprodukte (Joghurt)",
    title: "Naturjoghurt 1,5 % + echte Beeren vs. Fruchtjoghurt „Erdbeer-Traum“",
    unit: "g",
    productA: {
      name: "Naturjoghurt 1,5 % + frische/TK-Beeren",
      claim: "Selbst gemischt (20 % echte Beeren)",
      portionLabel: "150 g",
      portionGrams: 150,
      nutriScore: "A",
      energyKjPer100: 215,
      sugarPer100: 4.8,
      satFatPer100: 0.9,
      saltPer100: 0.11,
      fiberPer100: 1.0,
      proteinPer100: 4.9,
      fvlPercent: 20,
      ingredients: "JOGHURT (1,5 % Fett; 80 %), Erdbeeren/Himbeeren (20 %)",
    },
    productB: {
      name: "Fruchtjoghurt „Erdbeer-Traum“",
      claim: "„Mit fruchtigen Erdbeeren“ (QUID: 6 % Erdbeeren)",
      portionLabel: "100 g (Becher hat 150 g)",
      portionGrams: 100,
      nutriScore: "C",
      energyKjPer100: 420,
      sugarPer100: 13.8,
      satFatPer100: 2.1,
      saltPer100: 0.13,
      fiberPer100: 0.2,
      proteinPer100: 3.2,
      fvlPercent: 6,
      ingredients:
        "JOGHURT (3,5 % Fett), Zucker, Erdbeeren (6 %), modifizierte Stärke, Rote-Bete-Saftkonzentrat, natürliches Aroma",
    },
    betterChoice: "a",
    expectedVerdict: "marketing-trap",
    explanation:
      "Die QUID-Prozentangabe entlarvt den Fruchtjoghurt (Produkt B): Nur 6 % Erdbeeren, aber Zucker direkt an zweiter Stelle (13,8 g/100 g, Nutri-Score C). Naturjoghurt plus 20 % echte Beeren (Produkt A, Nutri-Score A) spart rund zwei Drittel Zucker.",
  },
  {
    id: "bread",
    category: "Brot & Backwaren",
    title: "Dunkles „Vital“-Körnerbrot (Malz) vs. Roggen-Vollkornbrot (≥ 90 % Vollkorn)",
    unit: "g",
    productA: {
      name: "Dunkles „Vital“-Körnerbrot",
      claim: "„Herzhaft dunkel mit Körnern“",
      portionLabel: "45 g (1 Scheibe)",
      portionGrams: 45,
      nutriScore: "C",
      energyKjPer100: 1050,
      sugarPer100: 3.4,
      satFatPer100: 0.8,
      saltPer100: 1.55,
      fiberPer100: 4.1,
      proteinPer100: 7.8,
      fvlPercent: 0,
      ingredients:
        "WEIZENMEHL Type 550, Wasser, Sonnenblumenkerne (5 %), ROGGENSAUERTEIG, GERSTENMALZEXTRAKT (färbend), Speisesalz, Hefe",
    },
    productB: {
      name: "Roggen-Vollkornbrot (nach Leitsätzen ≥ 90 % Vollkorngetreide)",
      claim: "Verkehrsbezeichnung „Vollkornbrot“",
      portionLabel: "55 g (1 Scheibe)",
      portionGrams: 55,
      nutriScore: "A",
      energyKjPer100: 840,
      sugarPer100: 1.8,
      satFatPer100: 0.3,
      saltPer100: 0.95,
      fiberPer100: 9.2,
      proteinPer100: 6.8,
      fvlPercent: 0,
      ingredients:
        "ROGGENVOLLKORNSCHROT (58 %), Wasser, ROGGENVOLLKORNMEHL (14 %), ROGGENSAUERTEIG, Jodsalz",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "Dunkle Farbe beweist kein Vollkorn: GERSTENMALZEXTRAKT färbt WEIZENMEHL Type 550 dunkel. Achte auf die Verkehrsbezeichnung „Vollkornbrot“ (nach Leitsätzen für Brot und Kleingebäck mindestens 90 % Vollkorngetreide) und die Getreideanteile — allein Platz 1 genügt bei einer 60/40-Mischung noch nicht!",
  },
  {
    id: "soup",
    category: "Schnelle Suppen & Eintöpfe",
    title: "Linsen-Gemüse-Eintopf (Dose) vs. Tütensuppe „Tomate-Creme“",
    unit: "ml",
    productA: {
      name: "Linsen-Gemüse-Eintopf (mild gesalzen)",
      claim: "Sinnvoll verarbeitetes Basis-Fertiggericht",
      portionLabel: "400 ml",
      portionGrams: 400,
      nutriScore: "A",
      energyKjPer100: 320,
      sugarPer100: 1.4,
      satFatPer100: 0.2,
      saltPer100: 0.58,
      fiberPer100: 4.5,
      proteinPer100: 5.2,
      fvlPercent: 46,
      ingredients:
        "Wasser, Linsen (28 %), Karotten (12 %), Kartoffeln, SELLERIE (6 %), Tomatenmark, Rapsöl, Jodsalz, Gewürze",
    },
    productB: {
      name: "Tütensuppe „Tomate-Creme“ (zubereitet)",
      claim: "„In 5 Minuten fertig“",
      portionLabel: "250 ml",
      portionGrams: 250,
      nutriScore: "C",
      energyKjPer100: 210,
      sugarPer100: 3.6,
      satFatPer100: 1.2,
      saltPer100: 1.15,
      fiberPer100: 0.6,
      proteinPer100: 1.1,
      fvlPercent: 12,
      ingredients:
        "Wasser, Tomatenpulver (12 %), WEIZENMEHL, Zucker, Stärke, Palmöl, Speisesalz, Hefeextrakt, SAHNEPULVER",
    },
    betterChoice: "a",
    expectedVerdict: "honest-convenience",
    explanation:
      "„In 5 Minuten fertig“ ist sachlich kein verbotener Health-Claim — aber der normierte 100-ml-Vergleich zeigt den echten Qualitätsabstand bei Salz (0,58 g vs. 1,15 g) und Ballaststoffen (4,5 g vs. 0,6 g) sowie Nutri-Score A vs. C.",
  },
  {
    id: "cereal",
    category: "Frühstücks-Cerealien (VZ BW Marktcheck 2025)",
    title: "Schoko-Kissen-Cerealien vs. Zarte Haferflocken",
    unit: "g",
    productA: {
      name: "Schoko-Kissen „Power-Start“",
      claim: "Comic-Optik & „Mit 7 Vitaminen & Eisen“ (Portion: 30 g)",
      portionLabel: "30 g",
      portionGrams: 30,
      nutriScore: "D",
      energyKjPer100: 1740,
      sugarPer100: 27.5,
      satFatPer100: 3.6,
      saltPer100: 0.55,
      fiberPer100: 3.4,
      proteinPer100: 7.2,
      fvlPercent: 0,
      ingredients:
        "WEIZENMEHL, Zucker, Sonnenblumenöl, fettarmes Kakaopulver (5 %), Glukosesirup, HASELNÜSSE (2 %), Salz, Vitaminmischung",
    },
    productB: {
      name: "Zarte Haferflocken (100 % Vollkorn)",
      claim: "Eine einzige Zutat",
      portionLabel: "50 g",
      portionGrams: 50,
      nutriScore: "A",
      energyKjPer100: 1550,
      sugarPer100: 0.8,
      satFatPer100: 1.2,
      saltPer100: 0.01,
      fiberPer100: 10.0,
      proteinPer100: 13.5,
      fvlPercent: 0,
      ingredients: "HAFERVOLLKORNFLOCKEN (100 %)",
    },
    betterChoice: "b",
    expectedVerdict: "marketing-trap",
    explanation:
      "Zugesetzte Vitamine machen süße Frühstückscerealien mit 27,5 g Zucker pro 100 g (Nutri-Score D) nicht zum alltagstauglichen Frühstück. Haferflocken (Nutri-Score A) liefern 10 g Ballaststoffe bei unter 1 g Zucker.",
  },
  {
    id: "frozen-veg",
    category: "Tiefkühl-Gemüse",
    title: "TK-Brokkoli-Röschen naturbelassen vs. TK-Brokkoli in Käse-Rahm-Soße",
    unit: "g",
    productA: {
      name: "TK-Brokkoli-Röschen naturbelassen",
      claim: "Schockgefrostet ohne Zusätze",
      portionLabel: "200 g",
      portionGrams: 200,
      nutriScore: "A",
      energyKjPer100: 130,
      sugarPer100: 1.5,
      satFatPer100: 0.1,
      saltPer100: 0.03,
      fiberPer100: 3.0,
      proteinPer100: 3.1,
      fvlPercent: 100,
      ingredients: "Brokkoli (100 %)",
    },
    productB: {
      name: "TK-Brokkoli in Käse-Rahm-Soße",
      claim: "„Cremig vorgewürzt“",
      portionLabel: "150 g",
      portionGrams: 150,
      nutriScore: "C",
      energyKjPer100: 410,
      sugarPer100: 2.8,
      satFatPer100: 3.6,
      saltPer100: 0.92,
      fiberPer100: 1.8,
      proteinPer100: 3.5,
      fvlPercent: 55,
      ingredients:
        "Brokkoli (55 %), Wasser, SAHNE (14 %), KÄSE (5 %), modifizierte Stärke, Speisesalz, Zucker, Gewürze",
    },
    betterChoice: "a",
    expectedVerdict: "honest-convenience",
    explanation:
      "„Cremig vorgewürzt“ ist keine verbotene Täuschung — aber pro 100 g sinkt der Brokkoli-Anteil auf 55 % bei deutlich mehr Salz (0,92 g) und gesättigtem Fett (3,6 g; Nutri-Score C). TK-Naturgemüse (Produkt A, Nutri-Score A) ist ein Paradebeispiel für sinnvolle Verarbeitung.",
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
    hints.push("Ordne auch das Front-Versprechen bzw. die Produktangabe rechtlich/fachlich ein.");
  } else if (!verdictOk) {
    if (pair.expectedVerdict === "natural-sugar") {
      hints.push(
        "Achtung bei „ohne Zuckerzusatz“ (VO (EG) Nr. 1924/2006 & § 3 Abs. 6 FrSaftErfrischGetrV): Bei Fruchtnektar zulässig, bedeutet aber NICHT zuckerfrei — natürlicher Fruchtzucker zählt voll weiter!",
      );
    } else if (pair.expectedVerdict === "honest-convenience") {
      hints.push(
        "Hier liegt kein irreführender Health-Claim vor („In 5 Minuten fertig“ / „Cremig vorgewürzt“ ist sachlich), aber der 100-g-/100-ml-Vergleich zeigt deutliche Nährwert-Unterschiede.",
      );
    } else {
      hints.push(
        "Prüfe, ob Front-Werbung, Mini-Portion oder Comic-Optik im Vergleich zu Zutatenliste (QUID) und 100-g-Werten eher ein Marketing-Trick ist.",
      );
    }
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
        "100-g-Brille statt Portions-Trick: Auf „pro 100 g / 100 ml“ schalten und beim gewählten Produktpaar das bessere Produkt treffen (mal A, mal B!)",
      reached: ev.basisOk && ev.pickOk,
    },
    {
      id: "no-added-sugar-claim",
      label:
        "Health-Claim „ohne Zuckerzusatz“ (§ 3 Abs. 6 FrSaftErfrischGetrV & VO (EG) Nr. 1924/2006): Getränke-Paar auf 100 ml vergleichen, besseres Produkt wählen und als „enthält von Natur aus Zucker (≠ zuckerfrei)“ einordnen",
      reached: ev.pair.id === "drink" && ev.allOk,
    },
    {
      id: "kids-marketing-trap",
      label:
        "Kinder-/Front-Marketing oder sachlichen Convenience-Unterschied erkennen: Kinder-Gebäck, Fruchtjoghurt, Schoko-Kissen, Eintopf oder TK-Gemüse auf 100 g/ml komplett richtig bewerten",
      reached:
        (ev.pair.id === "kid-bar" ||
          ev.pair.id === "yogurt" ||
          ev.pair.id === "cereal" ||
          ev.pair.id === "soup" ||
          ev.pair.id === "frozen-veg") &&
        ev.allOk,
    },
  ];
}
