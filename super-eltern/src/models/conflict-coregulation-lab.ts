export type ConflictActionId =
  | "unselected"
  | "co-regulate-hold-boundary"
  | "nzfh-safe-pause-24-7"
  | "moderate-sibling-conflict"
  | "repair-own-outburst"
  | "give-in-no-boundary"
  | "call-daytime-hotline-at-2am"
  | "keep-holding-at-limit"
  | "shame-or-threat"
  | "physical-punishment";

export type ConflictAftercareId =
  | "unselected"
  | "calm-debrief-or-repair"
  | "lecture-during-meltdown"
  | "silent-treatment";

export interface ConflictScene {
  readonly id: string;
  readonly childLabel: string;
  readonly title: string;
  readonly category: "tantrum-boundary" | "night-crying" | "repair-conflict";
  readonly timeHint: string;
  readonly situation: string;
  readonly expectedAction: Exclude<ConflictActionId, "unselected">;
  readonly expectedAftercare: Exclude<ConflictAftercareId, "unselected">;
  readonly developmentalContext: string;
  readonly legalSafetyNote: string;
}

export interface ConflictActionOption {
  readonly id: Exclude<ConflictActionId, "unselected">;
  readonly label: string;
  readonly violatesSafety: boolean;
}

export interface ConflictAftercareOption {
  readonly id: Exclude<ConflictAftercareId, "unselected">;
  readonly label: string;
  readonly violatesSafety: boolean;
}

export const CONFLICT_ACTIONS: readonly ConflictActionOption[] = [
  {
    id: "co-regulate-hold-boundary",
    label: "Gefühl ruhig spiegeln, in der Nähe bleiben und die Grenze gewaltfrei halten",
    violatesSafety: false,
  },
  {
    id: "nzfh-safe-pause-24-7",
    label:
      "Baby sicher ablegen (Gitterbett/Boden), Raum kurz verlassen, tief durchatmen, alle paar Min. nachschauen & 24/7-Hilfe holen (Partner, TelefonSeelsorge 0800 111 0 111 oder 116 117)",
    violatesSafety: false,
  },
  {
    id: "moderate-sibling-conflict",
    label:
      "Körperliche Sicherheit herstellen („Stopp — geschubst wird nicht“), beide Gefühle spiegeln & gemeinsam eine Wiedergutmachung suchen",
    violatesSafety: false,
  },
  {
    id: "repair-own-outburst",
    label:
      "Eigene Ungeduld ehrlich benennen, ohne „Aber“-Schuldumkehr Verantwortung übernehmen & gemeinsam neuen Plan vereinbaren",
    violatesSafety: false,
  },
  {
    id: "give-in-no-boundary",
    label: "Grenze komplett aufgeben, damit sofort Ruhe einkehrt (permissiv nachgeben)",
    violatesSafety: false,
  },
  {
    id: "call-daytime-hotline-at-2am",
    label: "Um 2 Uhr nachts sofort das Elterntelefon (0800 111 0 550) anrufen",
    violatesSafety: false,
  },
  {
    id: "keep-holding-at-limit",
    label: "Trotz akutem Kontrollverlust das schreiende Baby weiter festhalten und durchhalten",
    violatesSafety: true,
  },
  {
    id: "shame-or-threat",
    label: "Beschämen, drohen oder Liebesentzug („So ein Baby! Dann geh ich eben allein!“)",
    violatesSafety: true,
  },
  {
    id: "physical-punishment",
    label: "Körperlich durchgreifen (Klaps, grobes Packen oder Schütteln als „Grenze“)",
    violatesSafety: true,
  },
];

export const CONFLICT_AFTERCARE: readonly ConflictAftercareOption[] = [
  {
    id: "calm-debrief-or-repair",
    label:
      "Erst nach der Beruhigung kurz besprechen bzw. gemeinsam lösen (bei nächtlicher Belastung durch Babyschreien am nächsten Tag Frühe Hilfen / Schreiambulanz einbinden)",
    violatesSafety: false,
  },
  {
    id: "lecture-during-meltdown",
    label: "Mitten im heftigsten Gefühlssturm ausführlich moralisch erklären, warum das falsch war",
    violatesSafety: false,
  },
  {
    id: "silent-treatment",
    label: "Kind demonstrativ ignorieren oder schmollen, bis es sich von allein entschuldigt",
    violatesSafety: true,
  },
];

export const CONFLICT_SCENES: readonly ConflictScene[] = [
  {
    id: "mika-2j-supermarkt",
    childLabel: "Mika (2 Jahre)",
    title: "Wutanfall an der Supermarktkasse",
    category: "tantrum-boundary",
    timeHint: "17:15 Uhr · Nachmittagseinkauf",
    situation:
      "Mika wirft sich laut schreiend auf den Boden, weil das Süßigkeiten-Päckchen nicht in den Korb kommt. Mehrere Menschen schauen genervt zu; Alex spürt Hitze und Druck.",
    expectedAction: "co-regulate-hold-boundary",
    expectedAftercare: "calm-debrief-or-repair",
    developmentalContext:
      "Autonomiephase (ab ca. 1,5 Jahren, NZFH): Starke Frustration überfordert die noch winzige präfrontale Impulsbremse. Wut ist kein gezieltes Ärgern.",
    legalSafetyNote:
      "Wärme und klare Grenze (autoritative Führung, Pinquart 2017a/b) ohne Beschämung oder Gewalt (§ 1631 Abs. 2 BGB).",
  },
  {
    id: "noah-3j-zaehneputzen",
    childLabel: "Noah (3 Jahre)",
    title: "Abendliches Zähneputzen bei erschöpfter Kim",
    category: "tantrum-boundary",
    timeHint: "19:45 Uhr · Bad",
    situation:
      "Alleinerziehende Kim ist nach einem langen Arbeitstag völlig müde. Noah presst die Lippen zusammen, wirft die Zahnbürste weg und schreit „Nein!“.",
    expectedAction: "co-regulate-hold-boundary",
    expectedAftercare: "calm-debrief-or-repair",
    developmentalContext:
      "Abends ist die kindliche Selbstregulations-Batterie leer. Eine kleine Wahl im festen Rahmen (z. B. welches Lied beim Putzen) wahrt Autonomie, ohne die Gesundheitsgrenze aufzugeben.",
    legalSafetyNote:
      "Die Grenze bleibt verlässlich bestehen, aber ohne Drohung, Festhalten aus Wut oder Beschämung (§ 1631 Abs. 2 BGB).",
  },
  {
    id: "mika-4m-nachtschreien",
    childLabel: "Mika (4 Monate)",
    title: "Untröstliches Babyschreien um 2:00 Uhr nachts",
    category: "night-crying",
    timeHint: "02:00 Uhr nachts · Kinderzimmer",
    situation:
      "Mika schreit seit über einer Stunde untröstlich, obwohl Windel, Hunger und Temperatur geprüft sind. Alex ist völlig übermüdet und merkt plötzlich, wie Wut und Hilflosigkeit hochkochen.",
    expectedAction: "nzfh-safe-pause-24-7",
    expectedAftercare: "calm-debrief-or-repair",
    developmentalContext:
      "Untröstliches Schreien in den ersten Lebensmonaten ist der häufigste Auslöser für das lebensgefährliche Schütteltrauma (NZFH; Barr 2012). Eine sichere Atempause schützt das Baby sofort.",
    legalSafetyNote:
      "NZFH-Notfallkette: Baby sicher ablegen (Gitterbett/Boden), Raum kurz verlassen, tief durchatmen, alle paar Minuten nachschauen, Hilfe holen (nachts nur reale 24/7-Hilfen: Partner, TelefonSeelsorge 0800 111 0 111 / 0800 111 0 222, 116 117 — Elterntelefon 0800 111 0 550 ist nachts NICHT besetzt!). Bei jedem Verdacht auf Schütteln sofort Kinderklinik / 112.",
  },
  {
    id: "mika-lina-geschwisterstreit",
    childLabel: "Mika (3 J.) & Lina (7 J.)",
    title: "Geschwisterstreit um den eingestürzten Turm",
    category: "repair-conflict",
    timeHint: "16:20 Uhr · Wohnzimmer",
    situation:
      "Mika wirft versehentlich Linas sorgfältig gebaute Bahn um. Lina schubst Mika wütend; beide weinen laut. Alex geht ruhig dazwischen.",
    expectedAction: "moderate-sibling-conflict",
    expectedAftercare: "calm-debrief-or-repair",
    developmentalContext:
      "Statt Richter zu spielen oder Etiketten („immer bist du so grob“) zu verteilen, sichert Alex zuerst beide Körper, spiegelt beide Gefühle und moderiert dann eine Wiedergutmachung.",
    legalSafetyNote:
      "Körperliche Grenze klar benennen („Schubsen geht nicht“), beide Kinder ohne Beschämung begleiten (§ 1631 Abs. 2 BGB).",
  },
  {
    id: "lina-7j-vergessene-mappe",
    childLabel: "Lina (7 Jahre)",
    title: "Sam ist im Morgenstress laut geworden",
    category: "repair-conflict",
    timeHint: "07:50 Uhr · Hausflur / nachmittags",
    situation:
      "Weil die Schulmappe fehlte und der Bus drohte wegzufahren, hat Sam Lina im Flur angefahren („Nie kannst du an irgendetwas denken!“). Lina schaut betroffen zu Boden.",
    expectedAction: "repair-own-outburst",
    expectedAftercare: "calm-debrief-or-repair",
    developmentalContext:
      "Pädagogische Reparaturpraxis: Ehrliche elterliche Verantwortung („Es tut mir leid, dass ich geschrien habe — mein Stress war nicht deine Schuld“) stellt Vertrauen wieder her und zeigt Kindern konstruktive Konfliktkultur.",
    legalSafetyNote:
      "Verantwortung für den eigenen Ton liegt bei den Erwachsenen — ohne „Du hast mich ja so wütend gemacht“.",
  },
  {
    id: "noah-4j-spielplatz-abschied",
    childLabel: "Noah (4 Jahre)",
    title: "Heftiger Protest beim Abschied vom Spielplatz",
    category: "tantrum-boundary",
    timeHint: "17:45 Uhr · Spielplatz",
    situation:
      "Kim muss dringend heimkochen. Als sie sagt „Jetzt gehen wir“, klammert sich Noah an die Schaukel und brüllt. Vorwarnung gab es diesmal keine.",
    expectedAction: "co-regulate-hold-boundary",
    expectedAftercare: "calm-debrief-or-repair",
    developmentalContext:
      "Übergänge fordern kognitive Flexibilität (Diamond 2013). Ruhiges Spiegeln („Du willst noch weiterschaukeln, das verstehe ich“) plus klare, freundliche Führung („Wir gehen jetzt — magst du bis zum Tor hüpfen?“) entlastet sofort; fürs nächste Mal hilft ein 5-Minuten-Ankündigungsanker.",
    legalSafetyNote:
      "Kein Drohen mit Zurücklassen („Dann bleib doch allein hier!“) — das verunsichert die Bindung massiv.",
  },
  {
    id: "lina-8j-medienstopp",
    childLabel: "Lina (8 Jahre)",
    title: "Türenknallen nach Ablauf der Medienzeit",
    category: "tantrum-boundary",
    timeHint: "18:00 Uhr · Kinderzimmer",
    situation:
      "Die vorher vereinbarten 30 Minuten Kindersendung sind um. Als Alex das Gerät ausschaltet, schimpft Lina „Ihr seid immer unfair!“ und knallt die Tür zu.",
    expectedAction: "co-regulate-hold-boundary",
    expectedAftercare: "calm-debrief-or-repair",
    developmentalContext:
      "Emotion Coaching (Gottman et al. 1996): Ärger über eine Grenze darf da sein, während die vereinbarte Regel stabil bleibt. Erst wenn der erste Ärger abgeklungen ist, lässt sich der Übergang fürs nächste Mal verbessern.",
    legalSafetyNote:
      "Keine Zusatz-Strafen aus dem Affekt und kein nachgiebiges Aufheben der vereinbarten AWMF-Regel.",
  },
  {
    id: "noah-5j-angst-dunkelheit",
    childLabel: "Noah (5 Jahre)",
    title: "Tränen wegen Angst vor Schatten im Zimmer",
    category: "tantrum-boundary",
    timeHint: "20:10 Uhr · Kinderzimmer",
    situation:
      "Noah ruft zum dritten Mal aus dem Bett, weil der Schatten des Baumes „wie ein Monster“ aussieht. Kim ist kurz davor zu sagen „Stell dich nicht so an, große Jungs haben keine Angst!“.",
    expectedAction: "co-regulate-hold-boundary",
    expectedAftercare: "calm-debrief-or-repair",
    developmentalContext:
      "Magisches Denken und Dunkelheitsängste sind im Alter von 3–6 Jahren entwicklungsnormal. Gefühl ernst nehmen („Der Schatten hat dich erschreckt“), gemeinsam prüfen (Vorhang/Nachtlicht) und ruhig beim Abendrahmen bleiben.",
    legalSafetyNote:
      "Beschämung („Stell dich nicht so an“) blockiert Vertrauen; sachliche Beruhigung baut langfristig echte Mut-Erfahrung auf.",
  },
];

export interface ConflictLabState {
  sceneId: string;
  immediateAction: ConflictActionId;
  aftercareStep: ConflictAftercareId;
}

export const CONFLICT_LAB_INITIAL: ConflictLabState = {
  sceneId: CONFLICT_SCENES[0].id,
  immediateAction: "unselected",
  aftercareStep: "unselected",
};

export type QualitativeLevel = "offen" | "stark" | "stabil" | "geschwächt" | "verletzt";

export interface ConflictQualitativeAxis {
  readonly label: string;
  readonly level: QualitativeLevel;
  readonly barPercent: number;
}

export interface ConflictEvaluation {
  readonly scene: ConflictScene;
  readonly statusLevel: "ok" | "caution" | "hazard";
  readonly allOk: boolean;
  readonly safetyViolation: boolean;
  readonly summary: string;
  readonly notes: readonly string[];
  readonly axes: readonly ConflictQualitativeAxis[];
  readonly goals: readonly { readonly id: string; readonly label: string; readonly done: boolean }[];
}

export function evaluateConflictLab(state: ConflictLabState): ConflictEvaluation {
  const scene = CONFLICT_SCENES.find((s) => s.id === state.sceneId) ?? CONFLICT_SCENES[0];
  const actionOpt = CONFLICT_ACTIONS.find((a) => a.id === state.immediateAction);
  const afterOpt = CONFLICT_AFTERCARE.find((a) => a.id === state.aftercareStep);

  const notes: string[] = [];
  let safetyViolation = false;

  if (actionOpt?.violatesSafety) {
    safetyViolation = true;
    if (state.immediateAction === "physical-punishment") {
      notes.push(
        "Verstoß gegen § 1631 Abs. 2 BGB: Körperliche Bestrafungen, grobes Packen oder Schütteln sind gesetzlich verboten und schaden der kindlichen Entwicklung nachweislich (Gershoff & Grogan-Kaylor 2016; Heilmann et al. 2021).",
      );
    } else if (state.immediateAction === "shame-or-threat") {
      notes.push(
        "Beschämung, Drohungen und Liebesentzug gelten als psychologische Kontrolle bzw. seelische Verletzung (§ 1631 Abs. 2 BGB; Pinquart 2017a/b) — sie untergraben Bindungssicherheit, ohne Selbstregulation zu lehren.",
      );
    } else if (state.immediateAction === "keep-holding-at-limit") {
      notes.push(
        "Akutes Sicherheitsrisiko: Bei drohendem Kontrollverlust am schreienden Baby darf man das Kind NICHT einfach weiter festhalten. Sofort NZFH-Notfallkette anwenden: sicher ablegen, Raum kurz verlassen, tief durchatmen, alle paar Minuten nachschauen, Hilfe holen!",
      );
    }
  }

  if (afterOpt?.violatesSafety) {
    safetyViolation = true;
    notes.push(
      "Schmollen oder demonstratives Ignorieren (Liebesentzug) verunsichert Kinder tief und verhindert das gemeinsame Lernen von Konfliktlösung.",
    );
  }

  if (state.immediateAction === "unselected") {
    notes.push("Wähle im 1. Schritt eine unmittelbare Eltern-Reaktion aus.");
  } else if (state.immediateAction === "call-daytime-hotline-at-2am") {
    notes.push(
      "Erreichbarkeits-Falle: Das Elterntelefon (0800 111 0 550) ist nur zu Tages-Beratungszeiten erreichbar (Mo/Mi/Fr 9–17, Di/Do 9–19 Uhr) — NICHT um 2 Uhr nachts! Nachts helfen Partner/Umfeld, die TelefonSeelsorge (0800 111 0 111 / 0800 111 0 222, 24/7), 116 117 (24/7) oder bei Schüttelverdacht sofort Kinderklinik / 112.",
    );
  } else if (state.immediateAction === "give-in-no-boundary") {
    notes.push(
      "Permissives Nachgeben beendet zwar manchmal kurz den Streit, nimmt dem Kind aber die verlässliche Struktur (Pinquart 2017a/b) — und verstärkt Eskalationen bei künftigen Grenzen.",
    );
  } else if (!safetyViolation && state.immediateAction !== scene.expectedAction) {
    if (scene.category === "night-crying") {
      notes.push(
        "Bei akutem Kontrollverlust um 2 Uhr nachts am schreienden Baby greift zuerst die vollständige NZFH-Notfallkette (sicher ablegen, kurz Raum verlassen, durchatmen, alle paar Min. nachschauen, reale 24/7-Hilfe holen).",
      );
    } else if (scene.id === "mika-lina-geschwisterstreit") {
      notes.push(
        "Hier streiten zwei Kinder handgreiflich (kein Elternteil war ungeduldig): Wähle die gezielte Geschwister-Moderation (körperlich schützen, beide Gefühle spiegeln, gemeinsame Wiedergutmachung).",
      );
    } else if (scene.id === "lina-7j-vergessene-mappe") {
      notes.push(
        "Hier ist Sam selbst laut geworden — im Mittelpunkt steht jetzt eine ehrliche elterliche Reparatur ohne „Aber“-Schuldumkehr.",
      );
    } else {
      notes.push(
        "Für diese Alltagssituation ist ruhiges Gefühlsspiegeln bei gleichzeitiger klarer, gewaltfreier Grenze am tragfähigsten.",
      );
    }
  }

  if (state.aftercareStep === "unselected") {
    notes.push("Wähle im 2. Schritt, wie es direkt danach weitergeht.");
  } else if (state.aftercareStep === "lecture-during-meltdown") {
    notes.push(
      "Lange Erklärungen mitten im akuten Gefühlssturm erreichen das aufgewühlte Kind neurobiologisch noch nicht — erst beruhigen, dann kurz und einfach besprechen.",
    );
  }

  const allOk =
    !safetyViolation &&
    state.immediateAction === scene.expectedAction &&
    state.aftercareStep === scene.expectedAftercare;

  const statusLevel: "ok" | "caution" | "hazard" = safetyViolation
    ? "hazard"
    : allOk
      ? "ok"
      : "caution";

  const nothingChosen =
    state.immediateAction === "unselected" && state.aftercareStep === "unselected";

  // Qualitative effect bars (empty before first choice; explicitly NO parent score!)
  const axes: ConflictQualitativeAxis[] = nothingChosen
    ? [
        { label: "Bindungssicherheit", level: "offen", barPercent: 0 },
        { label: "Klarheit der Grenze", level: "offen", barPercent: 0 },
        { label: "Co-Regulation", level: "offen", barPercent: 0 },
        { label: "Gewaltfreiheit (§ 1631 BGB)", level: "offen", barPercent: 0 },
      ]
    : safetyViolation
      ? [
          { label: "Bindungssicherheit", level: "verletzt", barPercent: 16 },
          { label: "Klarheit der Grenze", level: "geschwächt", barPercent: 30 },
          { label: "Co-Regulation", level: "verletzt", barPercent: 12 },
          { label: "Gewaltfreiheit (§ 1631 BGB)", level: "verletzt", barPercent: 10 },
        ]
      : allOk
        ? [
            { label: "Bindungssicherheit", level: "stark", barPercent: 92 },
            { label: "Klarheit der Grenze", level: "stark", barPercent: 90 },
            { label: "Co-Regulation", level: "stark", barPercent: 92 },
            { label: "Gewaltfreiheit (§ 1631 BGB)", level: "stark", barPercent: 96 },
          ]
        : state.immediateAction === "give-in-no-boundary"
          ? [
              { label: "Bindungssicherheit", level: "stabil", barPercent: 60 },
              { label: "Klarheit der Grenze", level: "geschwächt", barPercent: 22 },
              { label: "Co-Regulation", level: "geschwächt", barPercent: 40 },
              { label: "Gewaltfreiheit (§ 1631 BGB)", level: "stabil", barPercent: 86 },
            ]
          : [
              { label: "Bindungssicherheit", level: "stabil", barPercent: 55 },
              { label: "Klarheit der Grenze", level: "stabil", barPercent: 55 },
              { label: "Co-Regulation", level: "geschwächt", barPercent: 45 },
              { label: "Gewaltfreiheit (§ 1631 BGB)", level: "stabil", barPercent: 86 },
            ];

  const summary = safetyViolation
    ? "✕ Sicherheits- oder Gewaltfreiheitsgrenze verletzt (§ 1631 Abs. 2 BGB / NZFH-Schutzregel)."
    : allOk
      ? `✓ Tragfähige Co-Regulation für ${scene.childLabel}: ${scene.developmentalContext}`
      : nothingChosen
        ? "Wähle eine unmittelbare Reaktion und den nächsten Schritt, um die Einordnung zu sehen."
        : "Noch nicht rund — prüfe die Hinweise zur Entwicklungs- und Erreichbarkeitsrealität.";

  const goals = [
    {
      id: "coreg-tantrum",
      label:
        "Eine Autonomie- oder Alltags-Grenzszene (Supermarkt, Zähneputzen, Spielplatz, Medienstopp oder Angst) mit Co-Regulation & klarer Grenze lösen.",
      done: allOk && scene.category === "tantrum-boundary",
    },
    {
      id: "coreg-night-nzfh",
      label:
        "Die 2-Uhr-Nachtszene am schreienden Baby mit der vollständigen NZFH-Notfallkette und real 24/7 erreichbarer Hilfe sicher meistern.",
      done: allOk && scene.id === "mika-4m-nachtschreien",
    },
    {
      id: "coreg-repair",
      label:
        "Geschwisterstreit fair moderieren ODER einen eigenen Laut-Moment (Lina / Sam) ohne Beschämung und mit ehrlicher Beziehungsreparatur klären.",
      done: allOk && scene.category === "repair-conflict",
    },
  ] as const;

  return {
    scene,
    statusLevel,
    allOk,
    safetyViolation,
    summary,
    notes,
    axes,
    goals,
  };
}
