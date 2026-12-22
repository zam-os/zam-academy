/**
 * Flagship lab 6: a thinking model inspired by BR² (Mikolajczak & Roskam 2018).
 * All points are invented model units for fictional households. This is no test and no diagnosis.
 */

export type FirstHelpId = "unselected" | "everyday" | "medical" | "emergency";
export type ResourceId = "village" | "pause" | "coparent" | "early-help" | "counselling";
export type LoadLevel = 0 | 1 | 2 | 3;

export interface EnergyProfile {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly situation: string;
  /** Load that cannot be changed right now. */
  readonly fixedLoad: number;
  readonly fixedLabel: string;
  readonly startPerfection: LoadLevel;
  readonly startEvents: LoadLevel;
  readonly baseResources: number;
  readonly baseLabel: string;
  /** Points per resource; a missing entry means that it does not fit this household. */
  readonly points: Partial<Record<ResourceId, number>>;
  readonly unavailable: Partial<Record<ResourceId, string>>;
  readonly expectedHelp: Exclude<FirstHelpId, "unselected">;
  readonly helpFeedback: Record<Exclude<FirstHelpId, "unselected">, string>;
  readonly singleParent: boolean;
}

export interface EnergyBalanceState {
  profileId: string;
  firstHelp: FirstHelpId;
  perfection: LoadLevel;
  events: LoadLevel;
  resources: Record<ResourceId, boolean>;
}

export interface BalanceRow {
  readonly id: string;
  readonly label: string;
  readonly points: number;
  readonly fits: boolean;
}

export interface EnergyBalanceEvaluation {
  readonly profile: EnergyProfile;
  readonly loadRows: readonly BalanceRow[];
  readonly resourceRows: readonly BalanceRow[];
  readonly load: number;
  readonly resources: number;
  /** resources − load; positive means the resource side is heavier. */
  readonly difference: number;
  readonly balanced: boolean;
  readonly activeCount: number;
  readonly hasWarningSign: boolean;
  readonly helpOk: boolean;
  readonly allOk: boolean;
  readonly statusLevel: "ok" | "caution" | "hazard";
  readonly pill: string;
  readonly summary: string;
  readonly notes: readonly string[];
  readonly goals: readonly { readonly id: string; readonly label: string; readonly done: boolean }[];
}

/** More than this many new helpers at once costs organisation in the model. */
export const MAX_NEW_STEPS = 3;

export const FIRST_HELP_OPTIONS: readonly {
  readonly id: Exclude<FirstHelpId, "unselected">;
  readonly label: string;
}[] = [
  { id: "everyday", label: "Kein Warnzeichen erkennbar: Entlastung im Alltag planen" },
  { id: "medical", label: "Warnzeichen: zeitnah Hebamme oder Arztpraxis einbeziehen" },
  { id: "emergency", label: "Akute Gefahr: nicht allein lassen und sofort 112 rufen" },
];

export const RESOURCE_OPTIONS: readonly {
  readonly id: ResourceId;
  readonly label: string;
  readonly short: string;
}[] = [
  { id: "village", label: "Soziales Dorf: fester Abhol-Tausch oder Treff", short: "Soziales Dorf" },
  { id: "pause", label: "Geschützte Pause: 10 bis 15 Minuten am Tag", short: "Geschützte Pause" },
  { id: "coparent", label: "Eltern-Team: Abende vollständig aufteilen", short: "Eltern-Team" },
  { id: "early-help", label: "Frühe Hilfen: Familienhebamme oder Familienpatin", short: "Frühe Hilfen" },
  { id: "counselling", label: "Erziehungsberatung nach § 28 SGB VIII", short: "Beratung § 28" },
];

export const PERFECTION_LABELS: readonly string[] = ["gut genug", "etwas erhöht", "hoch", "sehr hoch"];
export const EVENTS_LABELS: readonly string[] = [
  "keine Zusatztermine",
  "1 Zusatztermin",
  "2 Zusatztermine",
  "3 Zusatztermine",
];

const EARLY_HELP_AGE =
  "Frühe Hilfen sind für die Zeit ab der Schwangerschaft und für Kinder bis 3 Jahre gedacht. Für diese Familie passt die Erziehungsberatung nach § 28 SGB VIII.";

export const ENERGY_PROFILES: readonly EnergyProfile[] = [
  {
    id: "alex-sam",
    label: "Alex & Sam mit Mika (5 Monate) und Lina (7 Jahre)",
    title: "Kurze Nächte und hoher Anspruch",
    situation:
      "Mika wacht nachts dreimal auf. Alex kocht trotzdem jeden Abend frisch und bastelt für Linas Klassenfest. Beide sind müde und gereizt, lachen aber auch miteinander und freuen sich über die Kinder.",
    fixedLoad: 6,
    fixedLabel: "Nächte & Beruf",
    startPerfection: 3,
    startEvents: 1,
    baseResources: 2,
    baseLabel: "Schon da: ihr zwei",
    points: { village: 3, pause: 2, coparent: 3, "early-help": 3, counselling: 2 },
    unavailable: {},
    expectedHelp: "everyday",
    helpFeedback: {
      everyday:
        "Müdigkeit bei kurzen Nächten ist zu erwarten, und Freude ist noch da. Hier hilft Entlastung im Alltag. Wird die Stimmung über Tage dunkel, gehört das in eine Praxis.",
      medical:
        "Ärztlich nachzufragen ist nie verboten. In dieser Beschreibung fehlt aber ein Warnzeichen wie anhaltende Niedergeschlagenheit; der passende erste Schritt ist Entlastung im Alltag.",
      emergency:
        "112 ist für akute Gefahr da. Alex und Sam sind müde, aber niemand ist in Gefahr. Hier hilft Entlastung im Alltag.",
    },
    singleParent: false,
  },
  {
    id: "kim",
    label: "Kim, alleinerziehend, mit Noah (4 Jahre)",
    title: "Alles hängt an einer Person",
    situation:
      "Kim arbeitet in Teilzeit und trägt alle Entscheidungen allein. Abends ist sie erschöpft, schläft aber gut ein und freut sich auf die Samstage mit Noah. Ein Netz im Viertel gibt es noch nicht.",
    fixedLoad: 7,
    fixedLabel: "Allein & Beruf",
    startPerfection: 1,
    startEvents: 1,
    baseResources: 1,
    baseLabel: "Schon da: Kita-Platz",
    points: { village: 4, pause: 2, counselling: 3 },
    unavailable: {
      coparent:
        "Im Alltag gibt es bei Kim keinen zweiten Elternteil. Verlässliche Menschen zählen hier zum sozialen Dorf, und das trägt genauso.",
      "early-help": EARLY_HELP_AGE,
    },
    expectedHelp: "everyday",
    helpFeedback: {
      everyday:
        "Kim ist erschöpft, schläft und freut sich aber. Ohne Warnzeichen beginnt Hilfe im Alltag, und Unterstützung von außen wiegt bei Alleinerziehenden besonders viel.",
      medical:
        "Hält die Erschöpfung an, ist die Hausarztpraxis richtig. In dieser Beschreibung fehlt vor allem Unterstützung; der passende erste Schritt liegt im Alltag.",
      emergency:
        "Kim beschreibt Erschöpfung und keine akute Gefahr. 112 ist für Lebensgefahr da. Plane hier Entlastung im Alltag.",
    },
    singleParent: true,
  },
  {
    id: "mira-event-stress",
    label: "Mira & Jonas, neu zugezogen, mit Emil (2 Jahre)",
    title: "Drei Kurse pro Woche, aber niemand zum Reden",
    situation:
      "Damit Emil nichts verpasst, fährt Mira ihn zu Musik, Turnen und Schwimmen. In den Kursen redet kaum jemand miteinander. Jonas arbeitet viel. Mira ist angespannt, hat aber an ruhigen Tagen Energie.",
    fixedLoad: 5,
    fixedLabel: "Umzug & Beruf",
    startPerfection: 2,
    startEvents: 3,
    baseResources: 1,
    baseLabel: "Schon da: ruhige Tage",
    points: { village: 4, pause: 2, coparent: 2, "early-help": 3, counselling: 2 },
    unavailable: {},
    expectedHelp: "everyday",
    helpFeedback: {
      everyday:
        "Mira ist angespannt und kann sich an ruhigen Tagen erholen. Hier lohnt es sich, Termine zu streichen und stattdessen einen festen Kontakt aufzubauen.",
      medical:
        "Ein Warnzeichen wie Leere oder Hoffnungslosigkeit wird hier nicht beschrieben. Der naheliegende erste Schritt ist ein leichterer Kalender.",
      emergency:
        "In dieser Beschreibung ist niemand in Gefahr. 112 wäre hier falsch; beginne mit Entlastung im Alltag.",
    },
    singleParent: false,
  },
  {
    id: "couple-double-load",
    label: "Paar in Doppelbelastung mit Kindern (5 und 9 Jahre)",
    title: "Beide geben alles, aber nebeneinander her",
    situation:
      "Beide arbeiten viel, abends wird um Zuständigkeiten gestritten. Freie Zeit hat niemand. Sie sind genervt voneinander, es gibt keine Drohung und keine Angst, und beide wollen etwas ändern.",
    fixedLoad: 6,
    fixedLabel: "Zwei Berufe",
    startPerfection: 2,
    startEvents: 2,
    baseResources: 2,
    baseLabel: "Schon da: Wille zu zweit",
    points: { village: 3, pause: 2, coparent: 3, counselling: 3 },
    unavailable: { "early-help": EARLY_HELP_AGE },
    expectedHelp: "everyday",
    helpFeedback: {
      everyday:
        "Streit über Zuständigkeiten ohne Angst und Drohung lässt sich gemeinsam angehen: Abende aufteilen, Termine kürzen, bei Bedarf Beratung nach § 17 oder § 28 SGB VIII.",
      medical:
        "Körperliche Beschwerden gehören in die Praxis. Beschrieben ist hier aber ein Streit über Aufgaben; der erste Schritt ist eine klare Aufteilung.",
      emergency:
        "Niemand wird bedroht oder verletzt. Bei Gewalt wäre es 110, bei Lebensgefahr 112. Hier hilft zuerst eine klare Aufteilung im Alltag.",
    },
    singleParent: false,
  },
  {
    id: "jana-postpartum",
    label: "Jana, vier Wochen nach der Geburt",
    title: "Seit fast drei Wochen nur noch Leere",
    situation:
      "Jana weint seit fast drei Wochen täglich, fühlt sich leer und schuldig und schläft auch dann nicht, wenn das Baby schläft. Auf direkte Nachfrage verneint sie Gedanken, sich oder dem Baby etwas anzutun.",
    fixedLoad: 7,
    fixedLabel: "Wochenbett & Leere",
    startPerfection: 2,
    startEvents: 0,
    baseResources: 1,
    baseLabel: "Schon da: Partner",
    points: { village: 2, pause: 2, coparent: 3, "early-help": 3, counselling: 1 },
    unavailable: {},
    expectedHelp: "medical",
    helpFeedback: {
      everyday:
        "Zuerst zeitnah Hebamme, Frauenarzt- oder Hausarztpraxis einbeziehen: Ein Baby Blues klingt nach spätestens etwa zwei Wochen ab, hier dauert es länger. Entlastung im Alltag kommt dazu und ersetzt die Behandlung nicht.",
      medical:
        "Fast drei Wochen Leere, Schuldgefühle und Schlaflosigkeit können auf eine Depression nach der Geburt hinweisen, und die ist gut behandelbar. Ruf zeitnah gemeinsam mit Jana in der Praxis oder bei der Hebamme an. Kommen Gedanken dazu, sich oder dem Baby etwas anzutun: sofort 112.",
      emergency:
        "Jana verneint Gedanken, sich oder dem Baby etwas anzutun. Dann ist zeitnah die Hebamme oder Arztpraxis der richtige Weg. Ändert sich das oder bist du unsicher, ob akute Gefahr besteht, ruf 112.",
    },
    singleParent: false,
  },
  {
    id: "tom-crisis",
    label: "Tom, Vater von zwei Schulkindern",
    title: "„Ich will nicht mehr leben“",
    situation:
      "Es ist 22:30 Uhr. Tom sagt leise: „Ich will nicht mehr leben. Heute Nacht mache ich Schluss.“ Seine Schwester ist bei ihm, die Kinder schlafen.",
    fixedLoad: 8,
    fixedLabel: "Akute Krise",
    startPerfection: 2,
    startEvents: 2,
    baseResources: 1,
    baseLabel: "Schon da: Schwester",
    points: { village: 2, pause: 1, coparent: 2, counselling: 1 },
    unavailable: { "early-help": EARLY_HELP_AGE },
    expectedHelp: "emergency",
    helpFeedback: {
      everyday:
        "Jetzt sofort 112 rufen und bei Tom bleiben. Er kündigt an, sich heute Nacht das Leben zu nehmen. Entlastungspläne haben Zeit, bis er in Sicherheit ist.",
      medical:
        "Jetzt sofort 112 rufen und bei Tom bleiben. Ein Praxistermin kommt zu spät, denn er spricht von heute Nacht.",
      emergency:
        "Richtig ist: bei Tom bleiben, 112 rufen und die Kinder von einer zweiten Person betreuen lassen. Nach der akuten Hilfe folgen Behandlung und Entlastung. Zum Reden ist die TelefonSeelsorge rund um die Uhr da (0800 111 0 111), sie ersetzt den Notruf nicht.",
    },
    singleParent: false,
  },
];

function emptyResources(): Record<ResourceId, boolean> {
  return { village: false, pause: false, coparent: false, "early-help": false, counselling: false };
}

/** Fresh state for a household, used at the start and whenever the learner switches profiles. */
export function energyStateFor(profileId: string): EnergyBalanceState {
  const p = ENERGY_PROFILES.find((x) => x.id === profileId) ?? ENERGY_PROFILES[0]!;
  return {
    profileId: p.id,
    firstHelp: "unselected",
    perfection: p.startPerfection,
    events: p.startEvents,
    resources: emptyResources(),
  };
}

export type EnergyChange =
  | { readonly key: "profileId"; readonly value: string }
  | { readonly key: "firstHelp"; readonly value: FirstHelpId }
  | { readonly key: "perfection" | "events"; readonly value: LoadLevel }
  | { readonly key: "resource"; readonly id: ResourceId; readonly on: boolean };

/** Pure transition: a new household always starts from its own initial state. */
export function changeEnergyBalance(state: EnergyBalanceState, change: EnergyChange): EnergyBalanceState {
  if (change.key === "profileId") return energyStateFor(change.value);
  if (change.key === "resource") {
    return { ...state, resources: { ...state.resources, [change.id]: change.on } };
  }
  return { ...state, [change.key]: change.value };
}

export function evaluateEnergyBalance(state: EnergyBalanceState): EnergyBalanceEvaluation {
  const profile = ENERGY_PROFILES.find((p) => p.id === state.profileId) ?? ENERGY_PROFILES[0]!;
  const hasWarningSign = profile.expectedHelp !== "everyday";
  const active = RESOURCE_OPTIONS.filter((r) => state.resources[r.id] && profile.points[r.id] !== undefined);
  const activeCount = active.length;
  const overhead = Math.max(0, activeCount - MAX_NEW_STEPS);

  const loadRows: BalanceRow[] = [
    { id: "fixed", label: profile.fixedLabel, points: profile.fixedLoad, fits: true },
    { id: "perfection", label: "Eigener Anspruch", points: state.perfection, fits: true },
    { id: "events", label: "Zusatztermine", points: state.events, fits: true },
    { id: "overhead", label: "Zu viel auf einmal", points: overhead, fits: true },
  ];
  const resourceRows: BalanceRow[] = [
    { id: "base", label: profile.baseLabel, points: profile.baseResources, fits: true },
    ...RESOURCE_OPTIONS.map((r) => ({
      id: r.id,
      label: r.short,
      points: state.resources[r.id] ? (profile.points[r.id] ?? 0) : 0,
      fits: profile.points[r.id] !== undefined,
    })),
  ];
  const sum = (rows: readonly BalanceRow[]) => rows.reduce((acc, r) => acc + r.points, 0);
  const load = sum(loadRows);
  const resources = sum(resourceRows);
  const difference = resources - load;
  const balanced = difference >= 0;

  const helpOk = state.firstHelp === profile.expectedHelp;
  const withinSteps = activeCount <= MAX_NEW_STEPS;
  const allOk = hasWarningSign ? helpOk : helpOk && balanced && withinSteps;
  const delaysHelp =
    hasWarningSign &&
    !helpOk &&
    state.firstHelp !== "unselected" &&
    !(profile.expectedHelp === "medical" && state.firstHelp === "emergency");
  const statusLevel = allOk ? "ok" : delaysHelp ? "hazard" : "caution";

  const missing = -difference;
  const pointsWord = (n: number) => (n === 1 ? "1 Modellpunkt" : `${n} Modellpunkte`);
  let pill: string;
  let summary: string;
  if (state.firstHelp === "unselected") {
    pill = "○ Schritt 1 offen: Warnzeichen?";
    summary = "Lies die Lage und entscheide zuerst: Gibt es ein Warnzeichen, das sofort oder zeitnah Hilfe braucht?";
  } else if (!helpOk) {
    pill = delaysHelp ? "✕ Schritt 1 sofort ändern" : "○ Schritt 1 prüfen";
    summary = delaysHelp
      ? "Stopp: Dieses Warnzeichen geht vor. Die Waage ist jetzt nebensächlich."
      : "Schritt 1 passt noch nicht zu dieser Beschreibung.";
  } else if (hasWarningSign) {
    pill = "✓ Passende erste Hilfe";
    summary = "Die erste Hilfe passt. Was die Waage zeigt, ist hier zweitrangig.";
  } else if (allOk) {
    pill = "✓ Ressourcen tragen die Last";
    summary = `Im Modell tragen die Ressourcen die Belastungen (${resources} zu ${load}).`;
  } else if (!withinSteps) {
    pill = "○ Zu viele Schritte zugleich";
    summary = `${activeCount} neue Entlastungen auf einmal kosten im Modell selbst Kraft. Wähle höchstens ${MAX_NEW_STEPS}.`;
  } else {
    pill = `○ Noch ${missing} ${missing === 1 ? "Punkt" : "Punkte"} Übergewicht`;
    summary = `Die Belastungen wiegen im Modell noch ${pointsWord(missing)} mehr als die Ressourcen.`;
  }

  const notes: string[] = [];
  if (state.firstHelp !== "unselected") notes.push(profile.helpFeedback[state.firstHelp]);
  if (!hasWarningSign && helpOk && !allOk) {
    if (state.perfection >= 2) {
      notes.push("Der eigene Anspruch ist hoch. Welche Sache darf diese Woche einfach „gut genug“ sein?");
    }
    if (state.events >= 2) {
      notes.push("Mehrere Zusatztermine brauchen Fahrten und Absprachen. Einer weniger schafft sofort Luft.");
    }
    if (activeCount === 0) {
      notes.push("Noch zählt keine neue Entlastung. Beginne mit einer, die zu dieser Familie passt.");
    }
  }
  for (const r of RESOURCE_OPTIONS) {
    const reason = profile.unavailable[r.id];
    if (state.resources[r.id] && reason) notes.push(`${r.short} zählt hier nicht: ${reason}`);
  }

  const goals = [
    {
      id: "balance",
      label: `Haushalt ohne Warnzeichen: mit höchstens ${MAX_NEW_STEPS} neuen Entlastungen tragen die Ressourcen die Belastungen`,
      done: !hasWarningSign && allOk,
    },
    {
      id: "single-parent",
      label: "Kim: Auch ohne zweiten Elternteil tragen die Ressourcen die Belastungen",
      done: profile.singleParent && allOk,
    },
    {
      id: "warning",
      label: "Bei einem Warnzeichen (Jana oder Tom) die passende erste Hilfe wählen",
      done: hasWarningSign && helpOk,
    },
  ];

  return {
    profile,
    loadRows,
    resourceRows,
    load,
    resources,
    difference,
    balanced,
    activeCount,
    hasWarningSign,
    helpOk,
    allOk,
    statusLevel,
    pill,
    summary,
    notes,
    goals,
  };
}
