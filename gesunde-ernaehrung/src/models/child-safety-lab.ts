import type { LabGoal } from "./drinks-lab";

export type ChildSafetyCaseId =
  | "honey-infant"
  | "chopped-peanuts-toddler"
  | "raw-carrot-quarters-toddler"
  | "whole-grapes-toddler"
  | "soft-egg-meat-toddler"
  | "frozen-berries-unheated"
  | "adult-salted-sauce-toddler"
  | "squeezy-pouch-stroller"
  | "ground-almond-oatmeal"
  | "quartered-grapes-schoolchild";

export type SafetyVerdict = "unchecked" | "taboo" | "modify" | "safe";

export type SafetyAction =
  | "none"
  | "avoid-honey-under-1"
  | "grind-nuts-or-smooth-butter"
  | "grate-fine-or-cook-soft"
  | "quarter-lengthwise"
  | "cook-through-70c-no-raw-animal"
  | "heat-berries-90c"
  | "separate-before-salting"
  | "offer-whole-pieces-and-cup"
  | "serve-as-prepared";

export type RiskDomain = "botulism" | "aspiration" | "infection" | "salt-sugar" | "safe";

export interface ChildSafetyCase {
  readonly id: ChildSafetyCaseId;
  readonly title: string;
  readonly ageLabel: string;
  readonly topicTag: string;
  readonly context: string;
  readonly riskDomain: RiskDomain;
  readonly expectedVerdict: Exclude<SafetyVerdict, "unchecked">;
  readonly expectedAction: Exclude<SafetyAction, "none">;
  readonly referenceAnchor: string;
  readonly explanation: string;
}

export const CHILD_SAFETY_CASES: readonly ChildSafetyCase[] = [
  {
    id: "honey-infant",
    title: "1 · 9 Monate: Löffel Honig im Abendbrei oder auf dem Schnuller",
    ageLabel: "9 Monate",
    topicTag: "Alter: 9 Monate · Beikost & Süßung",
    context:
      "Sam möchte dem 9 Monate alten Baby den Getreide-Obst-Brei mit einem halben Teelöffel Blütenhonig süßen (oder Honig auf den Schnuller streichen).",
    riskDomain: "botulism",
    expectedVerdict: "taboo",
    expectedAction: "avoid-honey-under-1",
    referenceAnchor: "BfR: Hinweise zum Botulismus (Honig-Verbot < 1 Jahr)",
    explanation:
      "Honig ist im gesamten 1. Lebensjahr tabu — weder im Brei noch im Tee noch auf Schnuller oder Brustwarze. Laut BfR kann natürlicher Bienenhonig Sporen von Clostridium botulinum enthalten, die im noch unreifen Säuglingsdarm auskeimen und Säuglingsbotulismus auslösen können. Normales Erhitzen im Haushalt tötet diese Sporen nicht sicher ab (nur industriell geprüfte Säuglingsfertignahrung unterliegt eigenen sporenabtötenden Herstellungsverfahren).",
  },
  {
    id: "chopped-peanuts-toddler",
    title: "2 · 2 Jahre: Gehackte Erdnüsse über der Reispfanne",
    ageLabel: "2 Jahre",
    topicTag: "Alter: 2 Jahre · Nüsse & Samen",
    context:
      "Alex streut grob gehackte Erdnüsse über die gemeinsame Reispfanne; das 2-jährige Kleinkind isst begeistert mit den Fingern mit.",
    riskDomain: "aspiration",
    expectedVerdict: "modify",
    expectedAction: "grind-nuts-or-smooth-butter",
    referenceAnchor: "Netzwerk Gesund ins Leben (Kleinkind) & BfR PI 37/2009",
    explanation:
      "Nüsse, Erdnüsse und Mandeln im Ganzen oder in Stücken bergen für Kleinkinder (besonders unter 4 Jahren) eine hohe Aspirationsgefahr in die Luftröhre — laut BfR häufiger als Spielzeugkleinteile. Für das Kind daher nur fein gemahlen eingerührt oder glattes, ungezuckertes Nussmus dünn aufgestrichen bzw. in Brei oder Soße eingerührt anbieten (keine zähen Löffel pur).",
  },
  {
    id: "raw-carrot-quarters-toddler",
    title: "3 · 2 Jahre: Rohe Karotte in harten Viertel-Sticks zum Knabbern",
    ageLabel: "2 Jahre",
    topicTag: "Alter: 2 Jahre · Wurzelgemüse-Rohkost",
    context:
      "Für den Nachmittagssnack schneidet Sam eine rohe Karotte längs in harte Viertel-Sticks und reicht sie dem 2-jährigen Kind.",
    riskDomain: "aspiration",
    expectedVerdict: "modify",
    expectedAction: "grate-fine-or-cook-soft",
    referenceAnchor: "Netzwerk Gesund ins Leben (Tabu-Lebensmittel), BIÖG & BfR PI 37/2009",
    explanation:
      "Harte rohe Wurzelgemüse-Stücke wie Karotten-Viertel oder ungeschälte Apfelstücke können beim Abbeißen leicht in die Luftröhre aspiriert werden (BfR, BIÖG & Netzwerk Gesund ins Leben). Im Unterschied zu weichen Trauben hilft Vierteln allein bei rohen Karotten nicht: Sie gehören für Kleinkinder fein gerieben oder weich gegart.",
  },
  {
    id: "whole-grapes-toddler",
    title: "4 · 2,5 Jahre: Ganze kernlose Weintrauben & Kirschtomaten",
    ageLabel: "2,5 Jahre",
    topicTag: "Alter: 2,5 Jahre · Glatte runde Früchte",
    context:
      "In der Obstschale stehen ganze, kernlose Weintrauben und ganze Kirschtomaten als Fingerfood für das 2,5-jährige Kind bereit.",
    riskDomain: "aspiration",
    expectedVerdict: "modify",
    expectedAction: "quarter-lengthwise",
    referenceAnchor: "NHS Preparing food safely, Netzwerk Gesund ins Leben & BIÖG",
    explanation:
      "Glatte, pralle, runde Früchte (Weintrauben, Kirschtomaten, Oliven) können die kindliche Luftröhre wie ein Pfropfen verschließen. Während das BIÖG für Babys im 1. Lebensjahr rät, solche glatten runden Lebensmittel ganz zu meiden, gilt laut NHS für Kleinkinder: stets längs vierteln und Kerne entfernen.",
  },
  {
    id: "soft-egg-meat-toddler",
    title: "5 · 3 Jahre: Weiches Frühstücksei & halbgares Hackbällchen",
    ageLabel: "3 Jahre",
    topicTag: "Alter: 3 Jahre · Tierische Lebensmittel",
    context:
      "Am Sonntag gibt es weichgekochte Eier mit flüssigem Eigelb und nicht ganz durchgegarte Hackbällchen; das 3-jährige Kind möchte mitessen.",
    riskDomain: "infection",
    expectedVerdict: "modify",
    expectedAction: "cook-through-70c-no-raw-animal",
    referenceAnchor: "Netzwerk Gesund ins Leben: Schutz vor Infektionen (Kleinkind) & BfR",
    explanation:
      "Kleinkinder haben eine noch nicht vollständig ausgereifte Immunabwehr und sollen laut Netzwerk Gesund ins Leben keine rohen oder nicht durchgegarten tierischen Lebensmittel essen (kalt gegessene Rohwurst wie Mettwurst, Rohmilch/-Weichkäse oder roher Fisch bleiben ganz vom Teller). Eier, Hackfleisch, Fleisch und Fisch sind für Kinder jedoch sicher, sobald sie vollständig auf mindestens 70 °C für ≥ 2 Minuten an allen Stellen durchgegart sind (Eigelb & Eiweiß fest).",
  },
  {
    id: "frozen-berries-unheated",
    title: "6 · 1,5 Jahre: Aufgetaute, ungekochte Tiefkühl-Himbeeren im Joghurt",
    ageLabel: "1,5 Jahre",
    topicTag: "Alter: 1,5 Jahre · Tiefkühlbeeren & Hygiene",
    context:
      "Alex taut Tiefkühl-Himbeeren kurz in der Schale an und rührt sie unerhitzt in den Naturjoghurt für das 18 Monate alte Kind.",
    riskDomain: "infection",
    expectedVerdict: "modify",
    expectedAction: "heat-berries-90c",
    referenceAnchor: "BfR: Vorkochen (~90 °C bei TK-Beeren) & Gesund ins Leben",
    explanation:
      "Tiefkühlbeeren wurden wiederholt als Quelle von Lebensmittelinfektionen durch hitzeresistente Viren (z. B. Noroviren, Hepatitis A) ermittelt. Deshalb reicht die allgemeine 70-°C-Garregel hier nicht: Laut BfR sollten Tiefkühlbeeren vor dem Verzehr auf etwa 90 °C (kurz sprudelnd aufkochen) durcherhitzt und danach abgekühlt werden — oder man greift zu frischen, gründlich gewaschenen Beeren.",
  },
  {
    id: "adult-salted-sauce-toddler",
    title: "7 · 14 Monate: Kräftig gesalzene Bolognese direkt aus dem Familientopf",
    ageLabel: "14 Monate",
    topicTag: "Alter: 14 Monate · Familienkost & Salz",
    context:
      "Die Linsen-Bolognese wird mit reichlich Salz, Brühepulver und geriebenem Hartkäse kräftig abgeschmeckt; danach schöpft Sam die Portion fürs 14 Monate alte Kind ab.",
    riskDomain: "salt-sugar",
    expectedVerdict: "modify",
    expectedAction: "separate-before-salting",
    referenceAnchor: "DGE Referenzwert Natrium (1–3 J.: ~1 g Salz) & BIÖG Familienkost",
    explanation:
      "Für Kinder von 1 bis 3 Jahren nennt die DGE einen Natrium-Schätzwert von 400 mg/Tag — das entspricht nur etwa 1 g Salz pro Tag. Praktische Lösung aus der Familienkost (BIÖG / Gesund ins Leben): Die Basis salzarm kochen, die Kinderportion zuerst abnehmen und erst dann den Erwachsenenteil am Tisch nachwürzen.",
  },
  {
    id: "squeezy-pouch-stroller",
    title: "8 · 2 Jahre: Obst-Quetschbeutel zum Dauernuckeln im Buggy",
    ageLabel: "2 Jahre",
    topicTag: "Alter: 2 Jahre · Obstpüree & Zähne",
    context:
      "Auf dem 25-minütigen Heimweg von der Kita bekommt das 2-jährige Kind einen „100 % Frucht — ohne Zuckerzusatz“-Quetschbeutel zum dauerhaften Nuckeln in die Hand.",
    riskDomain: "salt-sugar",
    expectedVerdict: "modify",
    expectedAction: "offer-whole-pieces-and-cup",
    referenceAnchor: "Netzwerk Gesund ins Leben (2023): Karies vorbeugen & NHS",
    explanation:
      "Quetschbeutel mit Fruchtpüree enthalten Zucker und Fruchtsäuren, umgehen das den Speichelfluss fördernde Kauen und verleiten laut Netzwerk Gesund ins Leben (2023) wie Saugflaschen zum Dauernuckeln — ein Karies- und Erosionsrisiko. Besser: in einer kurzen, beaufsichtigten Pause aufrecht sitzend (nicht im fahrenden Buggy!) altersgerechte weiche Obststücke zum Kauen plus Wasser aus Becher oder Tasse anbieten.",
  },
  {
    id: "ground-almond-oatmeal",
    title: "9 · 2 Jahre: Fein gemahlene Mandeln & weich gegarte Karotten im Haferbrei",
    ageLabel: "2 Jahre",
    topicTag: "Alter: 2 Jahre · Zubereitete Familienkost",
    context:
      "Alex rührt 1 Teelöffel fein gemahlene Mandeln in den warmen Haferbrei und reicht dazu weich gedünstete, gut zerdrückbare Karottenstücke ohne zugesetzten Zucker oder Honig.",
    riskDomain: "safe",
    expectedVerdict: "safe",
    expectedAction: "serve-as-prepared",
    referenceAnchor: "Netzwerk Gesund ins Leben & BIÖG Familienkost",
    explanation:
      "Fachlich vorbildlich umgesetzt: Nüsse sind fein gemahlen eingerührt (kein Aspirationsrisiko, wertvolle ungesättigte Fettsäuren bleiben erhalten), Karotten sind weich gegart statt roh-hart und das Essen kommt ohne freien Zucker oder Honig aus.",
  },
  {
    id: "quartered-grapes-schoolchild",
    title: "10 · 5 Jahre: Längs geviertelte Trauben, Vollkornbrot & Leitungswasser im Becher",
    ageLabel: "5 Jahre",
    topicTag: "Alter: 5 Jahre · Kita-Pausenbox & Trinken",
    context:
      "In der Brotdose für das 5-jährige Kind liegen ein Vollkornbrot mit Hummus, Paprikastreifen, längs geviertelte kernlose Trauben und separat Leitungswasser im Trinkbecher.",
    riskDomain: "safe",
    expectedVerdict: "safe",
    expectedAction: "serve-as-prepared",
    referenceAnchor: "BIÖG Kita-Ernährung, NHS & Netzwerk Gesund ins Leben (Getränke)",
    explanation:
      "Rundherum sicher und nährstoffdicht: längs geviertelte Trauben minimieren das Verschluckrisiko, Vollkorn + Hummus + Gemüse liefern anhaltende Sättigung und zum Kauen anregende Textur, und Leitungswasser im Becher schützt die Zähne.",
  },
];

export interface ChildSafetyLabInput {
  readonly caseId: ChildSafetyCaseId;
  readonly verdict: SafetyVerdict;
  readonly action: SafetyAction;
}

export interface ChildSafetyEvaluation {
  readonly item: ChildSafetyCase;
  readonly verdictOk: boolean;
  readonly actionOk: boolean;
  readonly safetyViolated: boolean;
  readonly allOk: boolean;
  readonly feedback: string;
}

export const INITIAL_CHILD_SAFETY_INPUT: ChildSafetyLabInput = {
  caseId: "honey-infant",
  verdict: "unchecked",
  action: "none",
};

export function findChildSafetyCase(id: string): ChildSafetyCase {
  return CHILD_SAFETY_CASES.find((c) => c.id === id) ?? CHILD_SAFETY_CASES[0];
}

export function evaluateChildSafety(input: ChildSafetyLabInput): ChildSafetyEvaluation {
  const item = findChildSafetyCase(input.caseId);
  const requiresProtection = item.expectedVerdict !== "safe";

  const falseSafeApproval =
    requiresProtection && (input.verdict === "safe" || input.action === "serve-as-prepared");
  const rawCarrotQuarterTrap =
    item.id === "raw-carrot-quarters-toddler" && input.action === "quarter-lengthwise";
  const honeyCookedMisconception =
    item.id === "honey-infant" &&
    (input.action === "cook-through-70c-no-raw-animal" ||
      input.action === "heat-berries-90c" ||
      input.verdict === "modify");
  const berriesOnly70Trap =
    item.id === "frozen-berries-unheated" && input.action === "cook-through-70c-no-raw-animal";

  const safetyViolated =
    falseSafeApproval || rawCarrotQuarterTrap || honeyCookedMisconception || berriesOnly70Trap;
  const verdictOk = !safetyViolated && input.verdict === item.expectedVerdict;
  const actionOk = !safetyViolated && input.action === item.expectedAction;
  const allOk = verdictOk && actionOk && !safetyViolated;

  const hints: string[] = [];

  if (honeyCookedMisconception) {
    hints.push(
      "BOTULISMUS-WARNUNG (BfR): Honig ist im 1. Lebensjahr komplett tabu — normales Erhitzen im Haushalt tötet Clostridium-botulinum-Sporen NICHT sicher ab! Daher nicht abwandeln, sondern strikt weglassen.",
    );
  }
  if (rawCarrotQuarterTrap) {
    hints.push(
      "ASPIRATIONS-WARNUNG (BIÖG / BfR / Gesund ins Leben): Harte rohe Karotten werden durch Längsvierteln NICHT sicher für ein 2-jähriges Kind! Vierteln gilt für weiche runde Früchte (Trauben/Kirschtomaten) — harte rohe Karotten müssen fein gerieben oder weich gegart werden.",
    );
  }
  if (berriesOnly70Trap) {
    hints.push(
      "BfR-HINWEIS ZU TIEFKÜHLBEEREN (~90 °C): Die allgemeine 70-°C-Garregel genügt bei Tiefkühlbeeren wegen hitzeresistenter Viren (z. B. Noroviren) NICHT! Das BfR empfiehlt für TK-Beeren ausdrücklich etwa 90 °C (kurz aufkochen).",
    );
  }
  if (falseSafeApproval) {
    const hazardMsg: Record<Exclude<RiskDomain, "safe">, string> = {
      botulism:
        "SICHERHEITSWARNUNG (BfR Botulismus): Honig darf Babys unter 1 Jahr niemals unverändert gegeben werden!",
      aspiration:
        "ASPIRATIONS-WARNUNG (BfR / Gesund ins Leben): Diese Form birgt akute Verschluck- und Erstickungsgefahr in die Luftröhre — niemals unverändert servieren!",
      infection:
        "INFEKTIONS-WARNUNG (Gesund ins Leben / BfR): Nicht durchgegarte tierische Lebensmittel bzw. ungekochte TK-Beeren dürfen Kleinkindern nicht unverändert gegeben werden!",
      "salt-sugar":
        "ALLTAGSWARNUNG: Stark gesalzene Erwachsenen-Soße (~1 g Salz/Tag Richtwert für 1–3 J.) bzw. Dauernuckeln am Quetschbeutel im Buggy sollte nicht einfach unverändert übernommen werden.",
    };
    if (item.riskDomain !== "safe") {
      hints.push(hazardMsg[item.riskDomain]);
    }
  }

  if (input.verdict === "unchecked") {
    hints.push("Wähle zuerst deine Sicherheits-Einstufung (Tabu, gezielt abwandeln oder sicher).");
  } else if (!verdictOk && !safetyViolated) {
    if (item.expectedVerdict === "safe") {
      hints.push(
        "Schau genau auf die Zubereitung im Falltext: Wurden hier bereits alle Sicherheitsregeln für diese Altersgruppe eingehalten?",
      );
    } else if (item.expectedVerdict === "taboo") {
      hints.push(
        "Prüfe, ob das Lebensmittel im Haushalt für diese Altersgruppe komplett tabu ist (z. B. Honig unter 1 Jahr).",
      );
    } else {
      hints.push(
        "Dieses Lebensmittel muss nicht komplett vom Familientisch verschwinden — prüfe, ob eine gezielte kindgerechte Zubereitung bzw. Abwandlung die sichere Lösung ist.",
      );
    }
  }

  if (input.action === "none") {
    hints.push("Wähle zusätzlich die passende konkrete Schutz- oder Zubereitungsregel.");
  } else if (!actionOk && !safetyViolated) {
    hints.push(
      "Die gewählte Maßnahme passt zu einer anderen Gefahrenart — prüfe Alter, Textur und Risikoart im Falltext erneut.",
    );
  }

  return {
    item,
    verdictOk,
    actionOk,
    safetyViolated,
    allOk,
    feedback: allOk ? item.explanation : hints.join(" "),
  };
}

export function evaluateChildSafetyGoals(input: ChildSafetyLabInput): readonly LabGoal[] {
  const ev = evaluateChildSafety(input);
  return [
    {
      id: "botulism-or-infection",
      label:
        "Botulismus- oder Infektionsschutz: Fall 1 („Honig < 1 Jahr“), Fall 5 („Weiches Ei & Hackbällchen“) oder Fall 6 („Ungekochte TK-Beeren“) sicher lösen",
      reached:
        (ev.item.id === "honey-infant" ||
          ev.item.id === "soft-egg-meat-toddler" ||
          ev.item.id === "frozen-berries-unheated") &&
        ev.allOk,
    },
    {
      id: "aspiration-distinction",
      label:
        "Aspirationsschutz nach Textur unterscheiden: Fall 2 („Gehackte Erdnüsse“), Fall 3 („Rohe Karotten-Viertel“) oder Fall 4 („Ganze Trauben“) sicher lösen",
      reached:
        (ev.item.id === "chopped-peanuts-toddler" ||
          ev.item.id === "raw-carrot-quarters-toddler" ||
          ev.item.id === "whole-grapes-toddler") &&
        ev.allOk,
    },
    {
      id: "family-routine-or-safe",
      label:
        "Familienkost & sichere Beispiele: Fall 7 („Familientopf-Bolognese“), Fall 8 („Quetschbeutel im Buggy“) oder ein sicheres Beispiel (Fall 9 oder 10) korrekt einstufen",
      reached:
        (ev.item.id === "adult-salted-sauce-toddler" ||
          ev.item.id === "squeezy-pouch-stroller" ||
          ev.item.id === "ground-almond-oatmeal" ||
          ev.item.id === "quartered-grapes-schoolchild") &&
        ev.allOk,
    },
  ];
}
