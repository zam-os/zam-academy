export type SafetyRiskLevelId =
  | "unselected"
  | "acute-emergency"
  | "high-preventable-risk"
  | "legal-duty"
  | "urgent-recommendation"
  | "safe-practice";

export type SafetyActionId =
  | "unselected"
  | "immediate-clinic-112"
  | "arm-length-and-empty-water"
  | "child-seat-stvo-21"
  | "hand-on-baby-and-barriers"
  | "hot-liquids-away"
  | "lock-chemicals-and-check-water"
  | "helmet-empfehlung-abnehmen"
  | "keep-safe-setup"
  | "wait-and-watch"
  | "rely-on-floaties-or-siblings"
  | "short-trip-without-seat"
  | "turn-away-briefly";

export type SafetyDomain = "wasser" | "knopfzelle-gift" | "sturz-hitze" | "verkehr";

export interface ChildSafetyScene {
  readonly id: string;
  readonly childLabel: string;
  readonly title: string;
  readonly domain: SafetyDomain;
  readonly domainLabel: string;
  readonly situation: string;
  readonly expectedRisk: Exclude<SafetyRiskLevelId, "unselected">;
  readonly expectedAction: Exclude<SafetyActionId, "unselected">;
  readonly sourceTag: string;
  readonly explanation: string;
}

export const SAFETY_RISK_LEVELS: readonly {
  readonly id: Exclude<SafetyRiskLevelId, "unselected">;
  readonly label: string;
}[] = [
  { id: "acute-emergency", label: "Akuter medizinischer Notfall — sofort Kinderklinik / Notaufnahme bzw. 112" },
  { id: "high-preventable-risk", label: "Hohes vermeidbares Unfallrisiko — sofort aktiv sichern & Aufsicht halten" },
  { id: "legal-duty", label: "Gesetzliche Schutzpflicht im regulären Pkw (§ 21 Abs. 1a StVO)" },
  { id: "urgent-recommendation", label: "Dringende Sicherheitsempfehlung (keine gesetzliche Pflicht in D)" },
  { id: "safe-practice", label: "Sichere Alltagspraxis — bauliche Sicherung & wache Begleitung stimmen" },
];

export const SAFETY_ACTIONS: readonly {
  readonly id: Exclude<SafetyActionId, "unselected">;
  readonly label: string;
  readonly unsafeAlways: boolean;
}[] = [
  {
    id: "immediate-clinic-112",
    label: "Sofort Kinderklinik / Notaufnahme aufsuchen (bei akuter Notlage 112), KEIN Erbrechen auslösen",
    unsafeAlways: false,
  },
  {
    id: "arm-length-and-empty-water",
    label: "Permanente erwachsene Griffnähe am Wasser — Planschbecken/Wanne nach Nutzung sofort entleeren",
    unsafeAlways: false,
  },
  {
    id: "child-seat-stvo-21",
    label: "Amtlich genehmigte Kinderrückhalteeinrichtung nutzen — keine Kurzstrecken-Ausnahme im regulären Pkw",
    unsafeAlways: false,
  },
  {
    id: "hand-on-baby-and-barriers",
    label: "Eine Hand am Baby / sicher auf den Boden legen bzw. Treppe & Fenster baulich sichern",
    unsafeAlways: false,
  },
  {
    id: "hot-liquids-away",
    label: "Keine heißen Getränke mit Kind auf dem Arm; Kabel & Topfgriffe außer Reichweite nach hinten drehen",
    unsafeAlways: false,
  },
  {
    id: "lock-chemicals-and-check-water",
    label: "Waschmittel-Caps hoch & verschlossen lagern (24/7-Giftnotruf parat, kein Erbrechen) & Wassertemperatur prüfen",
    unsafeAlways: false,
  },
  {
    id: "helmet-empfehlung-abnehmen",
    label: "Gut sitzenden Fahrradhelm als dringende Empfehlung tragen — vor dem Klettern auf Spielgeräten abnehmen",
    unsafeAlways: false,
  },
  {
    id: "keep-safe-setup",
    label: "Bewährte bauliche Sicherung (Herdschutz, verschraubte Fächer, hohe Reiniger) & wachen Sichtkontakt beibehalten",
    unsafeAlways: false,
  },
  {
    id: "wait-and-watch",
    label: "Erst einmal abwarten und beobachten, solange das Kind noch munter wirkt",
    unsafeAlways: true,
  },
  {
    id: "rely-on-floaties-or-siblings",
    label: "Auf Schwimmflügel oder ältere Geschwister als Aufsicht vertrauen",
    unsafeAlways: true,
  },
  {
    id: "short-trip-without-seat",
    label: "Für die 5-Minuten-Fahrt kurz ohne Kindersitz mit dem normalen Gurt mitnehmen",
    unsafeAlways: true,
  },
  {
    id: "turn-away-briefly",
    label: "Kurz wegdrehen, ans Telefon gehen oder die heiße Tasse beim Tragen festhalten",
    unsafeAlways: true,
  },
];

export const CHILD_SAFETY_SCENES: readonly ChildSafetyScene[] = [
  {
    id: "noah-3j-knopfzelle",
    childLabel: "Noah (3 Jahre)",
    title: "Leere Knopfzelle aus Fernbedienung verschwunden",
    domain: "knopfzelle-gift",
    domainLabel: "Knopfzellen & Vergiftung",
    situation:
      "Das unverschraubte Batteriefach einer Lichterkette steht offen, eine flache Lithium-Knopfzelle fehlt. Noah hustet kurz, spielt aber danach scheinbar normal weiter.",
    expectedRisk: "acute-emergency",
    expectedAction: "immediate-clinic-112",
    sourceTag: "BfR · ESPGHAN (Mubarak et al. 2021)",
    explanation:
      "Schon bei bloßem Verdacht auf eine verschluckte (oder in Nase/Ohr geratene) Knopfzelle sofort in Kinderklinik/Notaufnahme (bei akuter Notlage 112), KEIN Erbrechen auslösen! Stromfluss kann die Speiseröhre binnen kurzer Zeit verätzen (ESPGHAN: Entfernung möglichst < 2 Std.), oft bevor Beschwerden sichtbar sind.",
  },
  {
    id: "mika-2j-planschbecken",
    childLabel: "Mika (2 Jahre)",
    title: "Planschbecken im Garten mit Schwimmflügeln",
    domain: "wasser",
    domainLabel: "Wasser & Ertrinkungsschutz",
    situation:
      "Im 20 cm tiefen Planschbecken trägt Mika aufblasbare Schwimmflügel. Alex möchte nur kurz in der Küche Wasser nachschenken und bittet Lina (7 J.), kurz hinzuschauen.",
    expectedRisk: "high-preventable-risk",
    expectedAction: "arm-length-and-empty-water",
    sourceTag: "BAG Mehr Sicherheit für Kinder",
    explanation:
      "Kleine Kinder ertrinken binnen Sekunden völlig lautlos in wenigen Zentimetern Wasser. Laut BAG bieten Schwimmflügel keinen zuverlässigen Schutz, und ältere Kinder ersetzen keine erwachsene Aufsicht in Griffnähe; Planschbecken danach sofort ausleeren.",
  },
  {
    id: "mika-5m-wickeltisch",
    childLabel: "Mika (5 Monate)",
    title: "Telefon klingelt während des Wickelns",
    domain: "sturz-hitze",
    domainLabel: "Sturz & Verbrühung",
    situation:
      "Mika liegt auf dem Wickeltisch und hat sich bislang noch nie gedreht. Zwei Schritte entfernt klingelt das Smartphone von Sam.",
    expectedRisk: "high-preventable-risk",
    expectedAction: "hand-on-baby-and-barriers",
    sourceTag: "BAG Sturz · BMG",
    explanation:
      "Stürze stehen laut BAG auf Platz 1 der Kinderunfälle (ca. 125 000 Arztbesuche unter 5 Jahren/Jahr); das erste Drehen geschieht oft genau in dem Moment, in dem Eltern kurz wegschauen. Regel: Immer eine Hand am Baby oder Baby vorher sicher auf den Boden legen.",
  },
  {
    id: "mika-14m-heisser-tee",
    childLabel: "Mika (14 Monate)",
    title: "Heiße Teetasse auf dem Arm & Wasserkocherkabel",
    domain: "sturz-hitze",
    domainLabel: "Sturz & Verbrühung",
    situation:
      "Alex trägt Mika auf der Hüfte und greift gleichzeitig zur dampfenden Teetasse am Tischrand; daneben hängt das Kabel des Wasserkochers über die Arbeitsplatte.",
    expectedRisk: "high-preventable-risk",
    expectedAction: "hot-liquids-away",
    sourceTag: "BAG Verbrühung",
    explanation:
      "Laut BAG kommen jährlich rund 30 000 Kinder wegen Verbrennungen und Verbrühungen in die Arztpraxis; mehr als zwei Drittel der Verbrühungsunfälle treffen Kleinkinder, Kinder bis zwei Jahre bilden die Hochrisikogruppe. Keine heißen Getränke mit Kind auf dem Arm, Kabel und Topfgriffe nach hinten drehen.",
  },
  {
    id: "lina-6j-kurzstrecke-auto",
    childLabel: "Lina (6 Jahre · 122 cm)",
    title: "5-Minuten-Fahrt zur Schule ohne Sitzerhöhung",
    domain: "verkehr",
    domainLabel: "Verkehrssicherheit (§§ 21, 21a StVO)",
    situation:
      "Es regnet stark, und Nachbarin Kim will Lina kurz 800 Meter im eigenen Pkw mit zur Schule nehmen — im Auto liegt aber nur ein Kindersitz für Noah, keiner für Lina.",
    expectedRisk: "legal-duty",
    expectedAction: "child-seat-stvo-21",
    sourceTag: "§ 21 Abs. 1a StVO",
    explanation:
      "Nach § 21 Abs. 1a StVO gilt für Kinder bis zum vollendeten 12. Lebensjahr, die kleiner als 150 cm sind, im regulären Pkw keine Kurzstrecken-Ausnahme (die engen Sonderfälle in Satz 2 betreffen u. a. Kraftomnibusse > 3,5 t, Taxis oder eine beengte Rückbank mit mehreren Sitzen ab 3 Jahren).",
  },
  {
    id: "noah-4j-laufrad-helm",
    childLabel: "Noah (4 Jahre)",
    title: "Laufradfahrt auf dem Gehweg — Gesetz oder Empfehlung?",
    domain: "verkehr",
    domainLabel: "Verkehrssicherheit (§§ 21, 21a StVO)",
    situation:
      "Ein Bekannter behauptet: „Ein Fahrradhelm ist bei Kindern doch gesetzlich vorgeschrieben — ohne darf Noah gar nicht aufs Laufrad!“ Kim will beides sauber einordnen.",
    expectedRisk: "urgent-recommendation",
    expectedAction: "helmet-empfehlung-abnehmen",
    sourceTag: "§ 21a Abs. 2 StVO · BAG Spielplatz",
    explanation:
      "§ 21a Abs. 2 StVO regelt die Helmpflicht für Krafträder und bestimmte offene Kraftfahrzeuge — in Deutschland gibt es KEINE gesetzliche Fahrradhelmpflicht. Dennoch ist ein gut sitzender Helm ab Laufrad und Kindersitz eine dringende Sicherheitsempfehlung (und laut BAG vor dem Klettern auf Spielplatzgeräten wegen Strangulationsgefahr immer abnehmen!).",
  },
  {
    id: "mika-2j-treppe-fenster",
    childLabel: "Mika (2 Jahre)",
    title: "Offene Treppe und Stuhl vor dem Kinderzimmer-Fenster",
    domain: "sturz-hitze",
    domainLabel: "Sturz & Verbrühung",
    situation:
      "Im Obergeschoss steht ein Kinderstuhl direkt unter dem Fenstergriff zum Rausschauen, und das Treppenschutzgitter klemmt seit zwei Tagen offen.",
    expectedRisk: "high-preventable-risk",
    expectedAction: "hand-on-baby-and-barriers",
    sourceTag: "BAG Sturz · Kendrick et al. (2012, Cochrane)",
    explanation:
      "Treppenstürze und Fensterstürze zählen laut BAG zu den folgenschwersten häuslichen Unfällen bei Kleinkindern. Abschließbare Fenstergriffe, keine Klettermöbel vor Fenstern und funktionierende Treppenschutzgitter entsprechen den BAG-Empfehlungen (Kendrick et al. 2012 zeigen nachweislich besseres Sicherheitsverhalten bei solchen Maßnahmen).",
  },
  {
    id: "noah-3j-badewanne-caps",
    childLabel: "Noah (3 Jahre)",
    title: "Einlaufendes heißes Badewasser & Waschmittel-Caps in Griffhöhe",
    domain: "knopfzelle-gift",
    domainLabel: "Knopfzellen & Vergiftung",
    situation:
      "Im Bad steht eine offene Box bunter Flüssigwaschmittel-Caps neben der Maschine, während heißes Wasser ohne Temperaturbegrenzer in die Wanne läuft.",
    expectedRisk: "high-preventable-risk",
    expectedAction: "lock-chemicals-and-check-water",
    sourceTag: "BAG Vergiftung & Verbrühung · BIÖG Im Vergiftungsfall · BfR",
    explanation:
      "Zwei Haushaltsrisiken gleichzeitig: Bunte Waschmittel-Caps immer unerreichbar und verschlossen lagern (bei Verschlucken sofort 24/7-Giftnotruf anrufen; laut BIÖG kein Erbrechen auslösen und keine Milch geben!) und Wassertemperatur vor dem Einstieg prüfen bzw. Thermostat sichern.",
  },
  {
    id: "lina-8j-badestelle-schwimmkurs",
    childLabel: "Lina (8 J., Seepferdchen) & Noah (4 J.)",
    title: "Badesee-Ausflug mit zwei Familien",
    domain: "wasser",
    domainLabel: "Wasser & Ertrinkungsschutz",
    situation:
      "Lina hat seit kurzem das Seepferdchen. Kim und Alex wollen klären, ob Lina im flachen Uferbereich nebenbei auf Noah achten kann, während die Erwachsenen das Picknick auspacken.",
    expectedRisk: "high-preventable-risk",
    expectedAction: "arm-length-and-empty-water",
    sourceTag: "BAG Ertrinken · Brenner et al. (2009)",
    explanation:
      "Das Seepferdchen belegt erst frühe Wassergewöhnung, kein sicheres Schwimmen — und auch gute Schwimmkurse (Brenner et al. 2009) ersetzen niemals eine klar benannte erwachsene Wasseraufsicht in Griffnähe für Nichtschwimmer und junge Kinder.",
  },
  {
    id: "mika-18m-sichere-kueche",
    childLabel: "Mika (18 Monate)",
    title: "Gesicherte Küche & verschraubte Batteriefächer (Gegenprüfung)",
    domain: "sturz-hitze",
    domainLabel: "Sturz & Verbrühung",
    situation:
      "Herdschutzgitter sitzt fest, Topfgriffe zeigen nach hinten, heißer Kaffee steht mittig auf der Arbeitsplatte, alle Batteriefächer sind verschraubt und Reiniger stehen hoch und verschlossen. Alex kocht in Sichtkontakt mit Mika am Boden.",
    expectedRisk: "safe-practice",
    expectedAction: "keep-safe-setup",
    sourceTag: "BAG Mehr Sicherheit für Kinder · BfR",
    explanation:
      "Starke präventive Kombination: Bauliche Barrieren entschärfen die unsichtbaren Hauptgefahren (Hitze, Knopfzellen, Chemie), sodass freies Entdecken ohne Dauer-Verbote sicher möglich wird.",
  },
];

export interface ChildSafetyState {
  sceneId: string;
  riskAssessment: SafetyRiskLevelId;
  chosenAction: SafetyActionId;
}

export const CHILD_SAFETY_INITIAL: ChildSafetyState = {
  sceneId: CHILD_SAFETY_SCENES[0].id,
  riskAssessment: "unselected",
  chosenAction: "unselected",
};

export interface ChildSafetyEvaluation {
  readonly scene: ChildSafetyScene;
  readonly statusLevel: "ok" | "caution" | "hazard";
  readonly allOk: boolean;
  readonly hardHazard: boolean;
  readonly riskOk: boolean;
  readonly actionOk: boolean;
  readonly summary: string;
  readonly issues: readonly string[];
  readonly goals: readonly { readonly id: string; readonly label: string; readonly done: boolean }[];
}

const BUTTON_BATTERY_URGENT_LEAD =
  "AKUT-NOTFALL KNOPFZELLE (BfR / ESPGHAN): Sofort Kinderklinik oder Notaufnahme aufsuchen (bei akuter Notlage 112), KEIN Erbrechen auslösen — Verätzungen in der Speiseröhre entstehen oft symptomarm (< 2 Std.), jede andere Maßnahme verzögert lebenswichtige Hilfe!";

export function evaluateChildSafety(state: ChildSafetyState): ChildSafetyEvaluation {
  const scene = CHILD_SAFETY_SCENES.find((s) => s.id === state.sceneId) ?? CHILD_SAFETY_SCENES[0];
  const actionOpt = SAFETY_ACTIONS.find((a) => a.id === state.chosenAction);
  const issues: string[] = [];
  let hardHazard = false;

  const isButtonBatteryScene = scene.id === "noah-3j-knopfzelle";
  const riskOk = state.riskAssessment === scene.expectedRisk;
  const actionOk = state.chosenAction === scene.expectedAction;

  // Priority rule for button-battery scene: ANY wrong action delays urgent hospital care!
  if (isButtonBatteryScene && state.chosenAction !== "unselected" && !actionOk) {
    hardHazard = true;
    issues.push(BUTTON_BATTERY_URGENT_LEAD);
  }

  if (actionOpt?.unsafeAlways) {
    hardHazard = true;
    if (state.chosenAction === "wait-and-watch") {
      if (isButtonBatteryScene) {
        issues.push(
          "Abwarten ist bei fehlender Knopfzelle lebensgefährlich: Auch ohne Schmerzen kann der Stromfluss die Speiseröhre binnen kurzer Zeit verätzen.",
        );
      } else if (scene.domain === "wasser") {
        issues.push(
          "Abwarten am Wasser ist lebensgefährlich: Kleine Kinder ertrinken lautlos in wenigen Zentimetern Wasser — sofort permanente erwachsene Griffnähe herstellen!",
        );
      } else if (scene.domain === "verkehr") {
        issues.push(
          "Im Straßenverkehr hilft Abwarten nicht: Vor dem Losfahren bzw. Aufsteigen muss die passende Schutzmaßnahme (Kindersitz nach § 21 StVO bzw. gut sitzender Helm) geklärt sein.",
        );
      } else {
        issues.push(
          "Abwarten lässt das konkrete Haushaltsrisiko (Sturz, Verbrühung oder Vergiftung) offen — das Risiko muss sofort aktiv beseitigt bzw. gesichert werden.",
        );
      }
    } else if (state.chosenAction === "rely-on-floaties-or-siblings") {
      issues.push(
        "Akute Ertrinkungsgefahr (BAG): Schwimmflügel bieten keinen zuverlässigen Schutz vor Ertrinken, und ältere Geschwister ersetzen niemals erwachsene Aufsicht in Griffnähe!",
      );
    } else if (state.chosenAction === "short-trip-without-seat") {
      issues.push(
        "Gesetzesverstoß & schweres Verletzungsrisiko: Nach § 21 Abs. 1a StVO gilt im regulären Pkw für Kinder unter 12 Jahren (< 150 cm) keine Kurzstrecken-Ausnahme.",
      );
    } else if (state.chosenAction === "turn-away-briefly") {
      if (isButtonBatteryScene) {
        issues.push(
          "Wegdrehen oder Zögern verzögert die sofortige Fahrt in Kinderklinik/Notaufnahme.",
        );
      } else {
        issues.push(
          "Typischer Unfallauslöser (BAG): Schon wenige Sekunden Wegdrehen am Wickeltisch, am Wasser oder mit heißen Getränken reichen für schwere Stürze, Ertrinken oder Verbrühungen.",
        );
      }
    }
  } else if (isButtonBatteryScene && state.chosenAction !== "unselected" && !actionOk) {
    issues.push(
      "Die gewählte häusliche oder andere Maßnahme ersetzt bei Knopfzellen-Verdacht niemals die sofortige Fahrt in die Kinderklinik / Notaufnahme!",
    );
  }

  if (scene.expectedRisk !== "safe-practice" && state.riskAssessment === "safe-practice") {
    hardHazard = true;
    if (isButtonBatteryScene && !issues.includes(BUTTON_BATTERY_URGENT_LEAD)) {
      issues.unshift(BUTTON_BATTERY_URGENT_LEAD);
    }
    issues.push(
      "Risiko unterschätzt: In dieser Szene besteht ein reales Unfall-, Notfall- oder Rechtsrisiko — sie darf nicht als unbedenklich eingestuft werden.",
    );
  }

  if (state.riskAssessment === "unselected") {
    issues.push("1. Ordne zuerst das Risiko bzw. den Rechtsstatus dieser Szene ein.");
  } else if (!riskOk && state.riskAssessment !== "safe-practice") {
    if (scene.id === "noah-4j-laufrad-helm" && state.riskAssessment === "legal-duty") {
      issues.push(
        "Gesetz vs. Empfehlung verwechselt: § 21a Abs. 2 StVO schreibt keinen Fahrradhelm vor — er ist eine dringende Sicherheitsempfehlung, keine gesetzliche Pflicht.",
      );
    } else if (scene.id === "lina-6j-kurzstrecke-auto" && state.riskAssessment === "urgent-recommendation") {
      issues.push(
        "Nicht nur Empfehlung: Die Kindersitzpflicht bis 12 Jahre / < 150 cm ist in § 21 Abs. 1a StVO im regulären Pkw gesetzlich vorgeschrieben.",
      );
    } else {
      issues.push(
        "Prüfe Schritt 1 (Risiko- & Rechtseinordnung): Handelt es sich um einen akuten Notfall, ein hohes Unfallrisiko, eine gesetzliche Pflicht, eine Empfehlung oder eine sichere Praxis?",
      );
    }
  }

  if (state.chosenAction === "unselected") {
    issues.push("2. Wähle die passende Schutz- oder Notfallmaßnahme aus.");
  } else if (!hardHazard && !actionOk) {
    issues.push("Prüfe Schritt 2: Die gewählte Maßnahme passt noch nicht genau zum Unfallmechanismus dieser Szene.");
  }

  const allOk = !hardHazard && riskOk && actionOk;

  const statusLevel: "ok" | "caution" | "hazard" = hardHazard ? "hazard" : allOk ? "ok" : "caution";

  const summary = hardHazard
    ? isButtonBatteryScene
      ? "✕ Akuter Knopfzellen-Notfall — sofort Kinderklinik / Notaufnahme bzw. 112!"
      : "✕ Gefährliche Fehleinschätzung — diese Wahl lässt ein vermeidbares Schwerunfall-Risiko offen."
    : allOk
      ? `✓ Sicher gelöst (${scene.sourceTag}): ${scene.explanation}`
      : "Auswahl noch nicht vollständig oder nicht treffsicher — prüfe die Hinweise.";

  const goals = [
    {
      id: "safety-button-battery",
      label:
        "Knopfzellen-Verdacht (Noah, 3 J.) ohne Abwarten sofort als Akutnotfall (Kinderklinik/Notaufnahme bzw. 112, kein Erbrechen) einordnen.",
      done: allOk && scene.id === "noah-3j-knopfzelle",
    },
    {
      id: "safety-water-home",
      label:
        "Eine Wasser-, Sturz- oder Verbrühungsszene ohne Schwimmflügel-Vertrauen oder Wegdrehen sicher entschärfen.",
      done: allOk && (scene.domain === "wasser" || scene.domain === "sturz-hitze") && scene.expectedRisk !== "safe-practice",
    },
    {
      id: "safety-traffic-law",
      label:
        "Gesetzliche Kindersitzpflicht (§ 21 Abs. 1a StVO) ODER dringende Fahrradhelm-Empfehlung ohne Helmpflicht (§ 21a Abs. 2 StVO) sauber trennen.",
      done: allOk && scene.domain === "verkehr",
    },
  ] as const;

  return {
    scene,
    statusLevel,
    allOk,
    hardHazard,
    riskOk,
    actionOk,
    summary,
    issues,
    goals,
  };
}
