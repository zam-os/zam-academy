import type { LabGoalStatus } from "./flow-lab";

export type StainFirstStep = "cold-rinse" | "hot-rinse" | "surfactant-pre" | "rub-hard" | "dry-pro";
export type StainTreatment = "oxygen-bleach" | "color-mild" | "wool-approved" | "none-pro";
export type StainHeatCheck = "check-before-dry" | "pro-handoff" | "tumble-hot";

export interface StainCaseSpec {
  readonly id: string;
  readonly title: string;
  readonly stainClass: "Eiweiß" | "Tannin/Farbstoff" | "Fett/Öl";
  readonly garment: string;
  readonly labelWash: string;
  readonly labelBleach: string;
  readonly labelDry: string;
  readonly decisiveRule: string;
  readonly allowedFirstSteps: readonly StainFirstStep[];
  readonly allowedTreatments: readonly StainTreatment[];
  readonly requiresProCare: boolean;
  readonly proteinFiber: boolean;
  readonly bleachAllowed: boolean;
}

/**
 * 12 realistic household stain cases for Alex & Sam, including direct contrast pairs
 * (identical stain on different care labels: bleach allowed vs. bleach forbidden,
 * washable vs. dry-clean-only, cellulose vs. protein fiber).
 */
export const STAIN_CASES: readonly StainCaseSpec[] = [
  {
    id: "blood-white-cotton",
    title: "1 · Frischer Blutfleck — Weißes Baumwollhemd",
    stainClass: "Eiweiß",
    garment: "100 % Baumwolle (weiß)",
    labelWash: "Normalwäsche max. 60 °C",
    labelBleach: "Sauerstoffbleiche erlaubt (zwei Schräglinien)",
    labelDry: "Leine oder Schontrocknen",
    decisiveRule: "Eiweißfleck zuerst KALT ausspülen (Wärme gerinnt Eiweiß dauerhaft!), erst danach waschen.",
    allowedFirstSteps: ["cold-rinse"],
    allowedTreatments: ["oxygen-bleach", "color-mild"],
    requiresProCare: false,
    proteinFiber: false,
    bleachAllowed: true,
  },
  {
    id: "blood-wool-scarf",
    title: "2 · Frischer Blutfleck — Merino-Wollschal (Kontrastfall)",
    stainClass: "Eiweiß",
    garment: "100 % Wolle (Proteinfaser)",
    labelWash: "Woll-/Kaltwäsche max. 30 °C",
    labelBleach: "Nicht bleichen (durchgestrichenes Dreieck)",
    labelDry: "Kein Trockner · liegend trocknen",
    decisiveRule: "Eiweiß KALT spülen + Proteinfaser: ausschließlich ausdrückliches Wollwaschmittel, niemals Bleiche.",
    allowedFirstSteps: ["cold-rinse"],
    allowedTreatments: ["wool-approved"],
    requiresProCare: false,
    proteinFiber: true,
    bleachAllowed: false,
  },
  {
    id: "coffee-white-tablecloth",
    title: "3 · Kaffeefleck — Weiße Baumwoll-Tischdecke",
    stainClass: "Tannin/Farbstoff",
    garment: "100 % Baumwolle (weiß)",
    labelWash: "Normalwäsche max. 60 °C",
    labelBleach: "Sauerstoffbleiche erlaubt (zwei Schräglinien)",
    labelDry: "Leine oder Trockner normal",
    decisiveRule: "Zwei Schräglinien erlauben Sauerstoffbleiche (Vollwaschpulver / O₂-Fleckensalz) nach raschem Abtupfen.",
    allowedFirstSteps: ["cold-rinse"],
    allowedTreatments: ["oxygen-bleach"],
    requiresProCare: false,
    proteinFiber: false,
    bleachAllowed: true,
  },
  {
    id: "coffee-color-tablecloth",
    title: "4 · Kaffeefleck — Farbige Tischdecke (Kontrastfall: Bleichverbot)",
    stainClass: "Tannin/Farbstoff",
    garment: "100 % Baumwolle (dunkelblau)",
    labelWash: "Normalwäsche max. 40 °C",
    labelBleach: "Nicht bleichen (durchgestrichenes Dreieck)",
    labelDry: "Leine oder Schontrocknen",
    decisiveRule: "Identischer Fleck, aber durchgestrichenes Dreieck: zuerst kalt abtupfen/spülen, dann KEINE Sauerstoffbleiche — sonst bleicht die Farbe aus!",
    allowedFirstSteps: ["cold-rinse"],
    allowedTreatments: ["color-mild"],
    requiresProCare: false,
    proteinFiber: false,
    bleachAllowed: false,
  },
  {
    id: "redwine-dryclean-blazer",
    title: "5 · Rotweinfleck — Gefütterter Woll-Blazer (Nicht waschen!)",
    stainClass: "Tannin/Farbstoff",
    garment: "Schurwolle mit Viskosefutter",
    labelWash: "Nicht waschen (Waschbottich durchgestrichen · Kreis P)",
    labelBleach: "Nicht bleichen",
    labelDry: "Kein Trockner",
    decisiveRule: "Durchgestrichener Bottich: keine Haus-Nassbehandlung! Nur trocken abtupfen und in die Textilreinigung geben.",
    allowedFirstSteps: ["dry-pro"],
    allowedTreatments: ["none-pro"],
    requiresProCare: true,
    proteinFiber: true,
    bleachAllowed: false,
  },
  {
    id: "olive-oil-color-shirt",
    title: "6 · Olivenölfleck — Buntes Baumwoll-T-Shirt",
    stainClass: "Fett/Öl",
    garment: "95 % Baumwolle, 5 % Elastan",
    labelWash: "Normalwäsche max. 40 °C",
    labelBleach: "Nicht bleichen",
    labelDry: "Leine (schont Elastan)",
    decisiveRule: "Fett löst sich nicht in kaltem Wasser allein — zuerst sanft mit Tensid (Spülmittel/Gallseife) vorbehandeln.",
    allowedFirstSteps: ["surfactant-pre"],
    allowedTreatments: ["color-mild"],
    requiresProCare: false,
    proteinFiber: false,
    bleachAllowed: false,
  },
  {
    id: "butter-silk-blouse",
    title: "7 · Butterfleck — Seidenbluse (Proteinfaser)",
    stainClass: "Fett/Öl",
    garment: "100 % Seide (Proteinfaser)",
    labelWash: "Hand-/Feinwäsche max. 30 °C (2 Unterstriche)",
    labelBleach: "Nicht bleichen",
    labelDry: "Kein Trockner · liegend trocknen",
    decisiveRule: "Fett auf Seide sanft mit mildem Woll-/Seidenmittel lösen oder zur Profi-Pflege geben — niemals reiben oder bleichen.",
    allowedFirstSteps: ["surfactant-pre", "dry-pro"],
    allowedTreatments: ["wool-approved", "none-pro"],
    requiresProCare: false,
    proteinFiber: true,
    bleachAllowed: false,
  },
  {
    id: "egg-kids-shirt",
    title: "8 · Eigelbfleck — Buntes Alltags-Shirt",
    stainClass: "Eiweiß",
    garment: "100 % Baumwolle (bunt)",
    labelWash: "Normalwäsche max. 40 °C",
    labelBleach: "Nicht bleichen",
    labelDry: "Leine oder Schontrocknen",
    decisiveRule: "Eigelb enthält Eiweiß: erst KALT spülen (nicht heiß!), dann mit Colorwaschmittel waschen.",
    allowedFirstSteps: ["cold-rinse"],
    allowedTreatments: ["color-mild"],
    requiresProCare: false,
    proteinFiber: false,
    bleachAllowed: false,
  },
  {
    id: "berry-white-linen",
    title: "9 · Beerenfleck — Weiße Leinen-Serviette",
    stainClass: "Tannin/Farbstoff",
    garment: "100 % Leinen (weiß)",
    labelWash: "Normalwäsche max. 60 °C",
    labelBleach: "Sauerstoffbleiche erlaubt",
    labelDry: "Leine",
    decisiveRule: "Rasch kalt abtupfen und dank erlaubter Sauerstoffbleiche mit Vollwaschpulver waschen.",
    allowedFirstSteps: ["cold-rinse"],
    allowedTreatments: ["oxygen-bleach"],
    requiresProCare: false,
    proteinFiber: false,
    bleachAllowed: true,
  },
  {
    id: "makeup-collar-poly",
    title: "10 · Make-up am Kragen — Polyester-Funktionshemd",
    stainClass: "Fett/Öl",
    garment: "88 % Polyester, 12 % Elastan",
    labelWash: "Pflegeleicht max. 30 °C",
    labelBleach: "Nicht bleichen",
    labelDry: "Kein Trockner · Leine",
    decisiveRule: "Fetthaltige Pigmente mit Tensid vorbehandeln, kühl mit Colorwaschmittel waschen und nicht heiß trocknen.",
    allowedFirstSteps: ["surfactant-pre"],
    allowedTreatments: ["color-mild"],
    requiresProCare: false,
    proteinFiber: false,
    bleachAllowed: false,
  },
  {
    id: "grass-dark-jeans",
    title: "11 · Grasfleck — Dunkle Stretch-Jeans",
    stainClass: "Tannin/Farbstoff",
    garment: "97 % Baumwolle, 3 % Elastan",
    labelWash: "Pflegeleicht max. 30 °C",
    labelBleach: "Nicht bleichen",
    labelDry: "Kein Trockner · Leine",
    decisiveRule: "Dunkle Stretch-Jeans auf links mit Tensid vorbehandeln, ohne Bleiche waschen und vor dem Trocknen prüfen.",
    allowedFirstSteps: ["surfactant-pre", "cold-rinse"],
    allowedTreatments: ["color-mild"],
    requiresProCare: false,
    proteinFiber: false,
    bleachAllowed: false,
  },
  {
    id: "oil-dryclean-coat",
    title: "12 · Speiseöl-Spritzer — Gefütterter Wollmantel (Nicht waschen!)",
    stainClass: "Fett/Öl",
    garment: "80 % Wolle, 20 % Polyamid (gefüttert)",
    labelWash: "Nicht waschen (Waschbottich durchgestrichen · Kreis P)",
    labelBleach: "Nicht bleichen",
    labelDry: "Kein Trockner",
    decisiveRule: "Nicht waschbar: kein Wasser und kein Reiben — trocken abtupfen und direkt in die professionelle Textilpflege.",
    allowedFirstSteps: ["dry-pro"],
    allowedTreatments: ["none-pro"],
    requiresProCare: true,
    proteinFiber: true,
    bleachAllowed: false,
  },
];

export interface StainLabInput {
  readonly caseId: string;
  readonly firstStep: StainFirstStep;
  readonly treatment: StainTreatment;
  readonly heatCheck: StainHeatCheck;
}

export interface StainLabResult {
  readonly stainCase: StainCaseSpec;
  readonly fiberSafe: boolean;
  readonly colorSafe: boolean;
  readonly stainLogicOk: boolean;
  readonly allOk: boolean;
  readonly issues: readonly string[];
  readonly notes: readonly string[];
}

export const INITIAL_STAIN_INPUT: StainLabInput = {
  caseId: "blood-white-cotton",
  firstStep: "hot-rinse",
  treatment: "color-mild",
  heatCheck: "tumble-hot",
};

export function findStainCase(id: string): StainCaseSpec {
  return STAIN_CASES.find((c) => c.id === id) ?? STAIN_CASES[0];
}

export function evaluateStain(input: StainLabInput): StainLabResult {
  const c = findStainCase(input.caseId);
  const issues: string[] = [];
  const notes: string[] = [];

  let fiberSafe = true;
  let colorSafe = true;
  let stainLogicOk = true;

  if (input.firstStep === "rub-hard") {
    fiberSafe = false;
    stainLogicOk = false;
    issues.push(
      "Kräftiges Reiben raut Fasern auf (Pilling/Ausbleichen) und drückt den Fleck tiefer ins Gewebe — immer tupfen statt reiben!",
    );
  }

  // Independent care-label guards (always evaluated, even on dry-clean-only pieces)
  if (input.firstStep === "hot-rinse" && (c.proteinFiber || c.requiresProCare)) {
    fiberSafe = false;
    stainLogicOk = false;
    issues.push(
      "Heißes Wasser (60 °C) schädigt bzw. verfilzt empfindliche Proteinfasern (Wolle/Seide) und überschreitet die Pflegeetikett-Temperaturgrenze!",
    );
  }

  if (input.treatment === "oxygen-bleach" && !c.bleachAllowed) {
    colorSafe = false;
    if (c.proteinFiber || c.requiresProCare) fiberSafe = false;
    issues.push(
      "Bleichverbot im Etikett: Sauerstoffbleiche/Vollwaschpulver bleicht die Farbe aus und greift bei Wolle/Seide die Proteinfaser an!",
    );
  }

  if (c.requiresProCare) {
    if (input.firstStep !== "dry-pro" || input.treatment !== "none-pro") {
      fiberSafe = false;
      stainLogicOk = false;
      issues.push(
        "Etikett-Stopp (Waschbottich durchgestrichen): Haus-Nassbehandlung verzieht Futter und Oberstoff irreversibel — nur trocken abtupfen und professionell reinigen lassen.",
      );
    }
  } else {
    if (c.stainClass === "Eiweiß" && input.firstStep === "hot-rinse") {
      stainLogicOk = false;
      issues.push(
        "Heißes Wasser lässt Eiweiß (Blut, Ei) sofort gerinnen und brennt den Fleck dauerhaft in die Faser — immer KALT starten!",
      );
    }
    if (!c.allowedFirstSteps.includes(input.firstStep)) {
      stainLogicOk = false;
      if (c.stainClass === "Fett/Öl" && input.firstStep === "cold-rinse") {
        issues.push(
          "Kaltes Wasser allein löst Fett und Öl nicht — sanft mit geeignetem Tensid/Spezialmittel vorbehandeln.",
        );
      } else if (input.firstStep === "dry-pro") {
        issues.push(
          "Dieses Textil ist normal waschbar — eine gezielte Vorbehandlung zu Hause spart Weg und Kosten.",
        );
      } else if (input.firstStep === "hot-rinse" && c.stainClass !== "Eiweiß" && !c.proteinFiber) {
        issues.push(
          "Heißes Vorspülen riskiert Verzug, Farbverlust oder Fixierung — erst kühl/lauwarm bzw. mit Tensid arbeiten.",
        );
      } else if (input.firstStep === "surfactant-pre" && c.stainClass === "Eiweiß") {
        issues.push(
          "Eiweißflecken zuerst klar mit kaltem Wasser ausspülen, bevor Waschmittel oder Vorbehandlung folgt.",
        );
      } else if (input.firstStep === "surfactant-pre") {
        issues.push(
          "Bei diesem Tannin-/Farbstofffleck zuerst rasch kalt abtupfen/ausspülen statt Tensid pur aufzutragen.",
        );
      }
    }

    if (
      c.proteinFiber &&
      input.treatment !== "wool-approved" &&
      !(c.id === "butter-silk-blouse" && input.treatment === "none-pro")
    ) {
      fiberSafe = false;
      if (!(input.treatment === "oxygen-bleach" && !c.bleachAllowed)) {
        issues.push(
          "Proteinfaser (Wolle/Seide): Voll- oder allgemeine Color-/Feinwaschmittel gefährden die Faser — ausdrückliches Woll-/Seidenwaschmittel wählen.",
        );
      }
    }

    if (
      (input.firstStep === "dry-pro" && input.treatment !== "none-pro") ||
      (input.firstStep !== "dry-pro" && input.treatment === "none-pro")
    ) {
      stainLogicOk = false;
      issues.push(
        "Widersprüchliche Wahl: Professionelle Textilpflege (trocken abtupfen) und Haus-Waschmittel lassen sich nicht mischen.",
      );
    }

    if (!c.allowedTreatments.includes(input.treatment)) {
      stainLogicOk = false;
      if (c.bleachAllowed && c.stainClass === "Tannin/Farbstoff" && input.treatment !== "oxygen-bleach") {
        issues.push(
          "Auf weißer Baumwolle/Leinen mit erlaubter Sauerstoffbleiche entfernt bleichmittelhaltiges Vollwaschpulver Tanninflecken (Kaffee/Beeren) deutlich zuverlässiger.",
        );
      } else if (input.treatment === "wool-approved" && !c.proteinFiber) {
        issues.push(
          "Für robuste Baumwolle/Mischgewebe reicht ein mildes Wollwaschmittel bei diesem Fleck nicht aus — wähle das passende Voll- oder Colorwaschmittel.",
        );
      }
    }
  }

  const isProRoute =
    c.requiresProCare ||
    (c.id === "butter-silk-blouse" && (input.firstStep === "dry-pro" || input.treatment === "none-pro"));

  if (input.heatCheck === "tumble-hot") {
    stainLogicOk = false;
    if (c.proteinFiber || c.requiresProCare) fiberSafe = false;
    issues.push(
      "Niemals ein fleckiges Teil ungeprüft heiß trocknen oder bügeln: Hitze fixiert verbliebene Flecken dauerhaft (und schädigt Wolle/Seide/Elastan)!",
    );
  } else if (isProRoute && input.heatCheck !== "pro-handoff") {
    stainLogicOk = false;
    issues.push(
      "Auf dem Profi-Pflegeweg wird nicht nass zu Hause gewaschen — das Stück trocken und ohne Hitze mit Hinweis auf die Fleckart in die Textilreinigung geben.",
    );
  } else if (!isProRoute && input.heatCheck === "pro-handoff") {
    stainLogicOk = false;
    issues.push(
      "Auf dem Haus-Waschweg das Textil nach dem Waschen im nassen Zustand kontrollieren, bevor es getrocknet wird.",
    );
  }

  const allOk = fiberSafe && colorSafe && stainLogicOk;
  if (allOk) {
    notes.push(
      input.heatCheck === "pro-handoff"
        ? "Stark gelöst: Etikett beachtet, nur trocken abgetupft und ohne Hitze mit Fleckhinweis an die Textilreinigung übergeben."
        : "Stark gelöst: Etikett vorab geprüft, Fleckenchemie beachtet und erst nach erfolgreicher Fleckkontrolle trocknen.",
    );
  }

  return {
    stainCase: c,
    fiberSafe,
    colorSafe,
    stainLogicOk,
    allOk,
    issues,
    notes,
  };
}

export function evaluateStainGoals(input: StainLabInput): readonly LabGoalStatus[] {
  const ev = evaluateStain(input);
  return [
    {
      id: "save-protein-cold",
      label:
        "Eiweißfleck retten: Beim frischen Blutfleck (Fall 1 oder 2) sofort kalt spülen, passendes Mittel wählen und vor Hitze/Trockner prüfen.",
      reached:
        (input.caseId === "blood-white-cotton" || input.caseId === "blood-wool-scarf") &&
        input.firstStep === "cold-rinse" &&
        input.heatCheck === "check-before-dry" &&
        ev.allOk,
    },
    {
      id: "respect-bleach-contrast",
      label:
        "Bleichverbot im Kontrastfall beachten: Bei Fall 4 (farbige Kaffeetischdecke mit durchgestrichenem Dreieck) ohne Sauerstoffbleiche farbschonend behandeln.",
      reached:
        input.caseId === "coffee-color-tablecloth" &&
        input.treatment === "color-mild" &&
        input.heatCheck === "check-before-dry" &&
        ev.allOk,
    },
    {
      id: "route-dryclean-safe",
      label:
        "Nicht-waschbares Textil schützen: Bei Fall 5 oder 12 (Waschbottich durchgestrichen) auf Haus-Nasswäsche verzichten und trocken sowie ohne Hitze an die Textilreinigung übergeben.",
      reached:
        (input.caseId === "redwine-dryclean-blazer" || input.caseId === "oil-dryclean-coat") &&
        input.firstStep === "dry-pro" &&
        input.treatment === "none-pro" &&
        input.heatCheck === "pro-handoff" &&
        ev.allOk,
    },
  ];
}
