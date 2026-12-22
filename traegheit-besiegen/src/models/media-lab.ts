/**
 * Hauptlabor 3: how strongly does the phone pull, and what takes its place? The points are invented for the model.
 * Invariants (concept, section 5.3): a mere reminder never lowers the pull, a brake without an alternative is not
 * enough, and an evening on which nobody can get through in an emergency is never a good result.
 */
export type EveningId = "usual" | "care" | "child";
export type MediaKey = "place" | "brake" | "alerts" | "alternative";

interface MediaOption {
  readonly id: string;
  readonly label: string;
  /** Short form for the picture. */
  readonly short: string;
  readonly feedback: string;
  readonly refs: readonly string[];
}

export interface PullOption extends MediaOption {
  /** Pull towards the phone, 0 to 3. */
  readonly pull: 0 | 1 | 2 | 3;
}

export interface Evening {
  readonly id: EveningId;
  readonly label: string;
  readonly situation: string;
  /** Person who has to get through this evening; `null`: only the warning app has to. */
  readonly caller: { readonly name: string; readonly why: string } | null;
}

export interface MediaState {
  readonly eveningId: EveningId;
  readonly place: string;
  readonly brake: string;
  readonly alerts: string;
  readonly alternative: string;
}

/** Up to this many points the phone hardly pulls in the model. */
export const PULL_LIMIT = 3;
export const PULL_MAX = 9;

export const EVENINGS: readonly Evening[] = [
  {
    id: "usual",
    label: "Ein gewöhnlicher Abend",
    situation: "Sam möchte endlich wieder lesen oder Gitarre spielen. Anrufe können bis morgen warten, nur die Warn-App soll sich melden können.",
    caller: null,
  },
  {
    id: "care",
    label: "Der Pflegedienst ruft vielleicht an",
    situation: "Sams Vater geht es heute nicht gut. Der Pflegedienst schaut abends nach ihm und ruft Sam an, falls etwas ist.",
    caller: { name: "Pflegedienst", why: "Der Pflegedienst käme heute nicht durch, falls es dem Vater schlechter geht." },
  },
  {
    id: "child",
    label: "Sam ist Notfallkontakt",
    situation: "Kim ist im Kino und hat das Handy aus. Falls mit dem Kind etwas ist, ruft die Babysitterin bei Sam an.",
    caller: { name: "Babysitterin", why: "Die Babysitterin käme heute nicht durch, falls mit Kims Kind etwas ist." },
  },
];

export const PLACES: readonly PullOption[] = [
  {
    id: "sofa",
    label: "Neben Sam auf dem Sofa",
    short: "auf dem Sofa",
    pull: 3,
    feedback: "In Griffweite nimmt Sam das Handy, ohne groß nachzudenken.",
    refs: ["duckworth-2016"],
  },
  {
    id: "drawer",
    label: "In der Schublade im selben Zimmer",
    short: "in der Schublade",
    pull: 2,
    feedback: "Aus den Augen ist schon besser. Der Weg ist aber noch kurz.",
    refs: ["duckworth-2016"],
  },
  {
    id: "hall",
    label: "Im Flur am Ladekabel, Klingelton laut",
    short: "im Flur, laut",
    pull: 1,
    feedback: "Sam muss aufstehen. Klingelt es laut, ist das trotzdem zu hören.",
    refs: ["duckworth-2016"],
  },
  {
    id: "off",
    label: "Ausgeschaltet im Keller",
    short: "aus, im Keller",
    pull: 0,
    feedback: "Ausgeschaltet zieht das Handy nicht mehr, es empfängt aber auch keine Warnung und keinen Anruf.",
    refs: ["bbk-cell-broadcast"],
  },
];

export const BRAKES: readonly PullOption[] = [
  {
    id: "none",
    label: "Keine Bremse",
    short: "keine",
    pull: 3,
    feedback: "Ein Tipp, und die App ist offen.",
    refs: ["gruening-2023"],
  },
  {
    id: "message",
    label: "Nur ein Satz beim Öffnen: „Muss das jetzt sein?“",
    short: "nur ein Satz",
    pull: 3,
    feedback: "Der Satz allein ändert am Zug nichts. Auch im Versuch blieb eine bloße Mahnung ohne messbare Wirkung.",
    refs: ["gruening-2023"],
  },
  {
    id: "wait",
    label: "10 Sekunden warten, dann ein Knopf „Doch nicht“",
    short: "warten + Ausstieg",
    pull: 1,
    feedback: "Warten bremst, und der Knopf macht das Aufhören leicht. Im Versuch mit Videoclips wirkte der Ausstieg am stärksten.",
    refs: ["gruening-2023"],
  },
  {
    id: "deleted",
    label: "Die Video-App ist gelöscht",
    short: "App gelöscht",
    pull: 0,
    feedback: "Ohne die App führt kein schneller Weg zu den Videos.",
    refs: ["duckworth-2016"],
  },
];

export const ALERTS: readonly PullOption[] = [
  {
    id: "all",
    label: "Alle Apps dürfen sich melden",
    short: "alle Apps",
    pull: 3,
    feedback: "Jeder Hinweis lenkt ab, auch wenn Sam nicht nachsieht.",
    refs: ["stothart-2015", "kushlev-2016"],
  },
  {
    id: "contacts",
    label: "„Nicht stören“, erlaubt sind Warn-App und wichtige Kontakte",
    short: "nur Wichtiges",
    pull: 1,
    feedback: "Wichtige Anrufe klingeln durch, der Rest wartet. Ein Testanruf zeigt, ob die Ausnahme klappt.",
    refs: ["android-dnd", "apple-focus"],
  },
  {
    id: "warning",
    label: "„Nicht stören“, erlaubt ist nur die Warn-App",
    short: "nur Warn-App",
    pull: 0,
    feedback: "Es bleibt still, bis eine amtliche Warnung kommt. Anrufe klingeln dann nicht.",
    refs: ["bbk-nina", "apple-focus"],
  },
  {
    id: "flight",
    label: "Flugmodus, auch das WLAN ist aus",
    short: "Flugmodus",
    pull: 0,
    feedback: "Im Flugmodus kommt gar nichts an, auch keine amtliche Warnung.",
    refs: ["bbk-cell-broadcast"],
  },
];

export interface Alternative extends MediaOption {
  readonly ready: boolean;
}

export const ALTERNATIVES: readonly Alternative[] = [
  {
    id: "none",
    label: "Noch nichts, das ergibt sich schon",
    short: "nichts geplant",
    ready: false,
    feedback: "Ohne Plan ist das Handy schnell wieder die bequemste Idee. Leg vorher etwas bereit.",
    refs: ["duckworth-2016"],
  },
  {
    id: "shelf",
    label: "Lesen, das Buch steht irgendwo im Regal",
    short: "Buch im Regal",
    ready: false,
    feedback: "Die Idee ist gut, aber Sam müsste erst suchen. Leg das Buch vorher bereit.",
    refs: ["duckworth-2016"],
  },
  {
    id: "book",
    label: "Lesen, das Buch liegt aufgeschlagen auf dem Sofa",
    short: "Buch liegt offen",
    ready: true,
    feedback: "Das Buch liegt in Griffweite, Sam kann sofort weiterlesen.",
    refs: ["castelo-2025", "duckworth-2016"],
  },
  {
    id: "guitar",
    label: "Musik machen, die Gitarre steht gestimmt neben dem Sofa",
    short: "Gitarre bereit",
    ready: true,
    feedback: "Ein Griff, und Sam kann spielen.",
    refs: ["castelo-2025", "duckworth-2016"],
  },
];

export const MEDIA_GROUPS = [
  { key: "place", legend: "1. Wo liegt das Handy?", options: PLACES },
  { key: "brake", legend: "2. Welche Bremse steckt in der App?", options: BRAKES },
  { key: "alerts", legend: "3. Was darf sich melden?", options: ALERTS },
  { key: "alternative", legend: "4. Was macht Sam stattdessen?", options: ALTERNATIVES },
] as const;

const OPEN = { place: "unselected", brake: "unselected", alerts: "unselected", alternative: "unselected" } as const;

export const MEDIA_INITIAL: MediaState = { eveningId: "usual", ...OPEN };

/** A new evening starts without answers. */
export function changeMedia(state: MediaState, key: "eveningId" | MediaKey, value: string): MediaState {
  if (key === "eveningId") return { eveningId: value as EveningId, ...OPEN };
  return { ...state, [key]: value };
}

export type MediaResult = "open" | "unreachable" | "phone" | "empty" | "good";

const FIELD_NAME: Record<MediaKey, string> = {
  place: "Ort",
  brake: "Bremse",
  alerts: "Hinweise",
  alternative: "Alternative",
};

/** Dative: "liegt bei 3 Punkten". */
const points = (n: number): string => `${n} ${n === 1 ? "Punkt" : "Punkten"}`;

export function evaluateMedia(state: MediaState) {
  const evening = EVENINGS.find((e) => e.id === state.eveningId)!;
  const place = PLACES.find((o) => o.id === state.place);
  const brake = BRAKES.find((o) => o.id === state.brake);
  const alerts = ALERTS.find((o) => o.id === state.alerts);
  const alternative = ALTERNATIVES.find((o) => o.id === state.alternative);

  const rows = [
    { id: "place", label: FIELD_NAME.place, option: place },
    { id: "brake", label: FIELD_NAME.brake, option: brake },
    { id: "alerts", label: FIELD_NAME.alerts, option: alerts },
  ] as const;
  const total = place && brake && alerts ? place.pull + brake.pull + alerts.pull : null;
  const openFields = [...rows.map((r) => [r.label, r.option] as const), [FIELD_NAME.alternative, alternative] as const]
    .filter(([, option]) => !option)
    .map(([label]) => label);

  /** `null`: not decided yet, because the answer that matters is still open. */
  const passes = (call: boolean): boolean | null => {
    if (place?.id === "off" || alerts?.id === "flight") return false;
    if (!place || !alerts) return null;
    return call ? alerts.id !== "warning" : true;
  };
  const reach: { readonly name: string; readonly arrives: boolean | null }[] = [{ name: "Warn-App", arrives: passes(false) }];
  if (evening.caller) reach.push({ name: evening.caller.name, arrives: passes(true) });

  const result: MediaResult = openFields.length
    ? "open"
    : reach.some((r) => r.arrives === false)
      ? "unreachable"
      : total! > PULL_LIMIT
        ? "phone"
        : alternative!.ready
          ? "good"
          : "empty";

  const notes: string[] = [];
  const chosen = [place, brake, alerts, alternative].filter((o) => o !== undefined);
  if (result === "open") {
    // Switched off in the cellar, the phone makes every choice about apps and alerts meaningless.
    const idle = place?.id === "off" && (brake || alerts);
    notes.push(...chosen.filter((o) => !idle || (o !== brake && o !== alerts)).map((o) => o.feedback));
    if (idle) notes.push("Solange das Handy aus ist, spielen Bremse und Hinweise keine Rolle.");
    if (chosen.length) notes.push(`Noch offen: ${openFields.join(", ")}.`);
  } else {
    if (result === "unreachable") {
      const silent = place!.id === "off" || alerts!.id === "flight";
      if (place!.id === "off") notes.push(place!.feedback);
      if (alerts!.id === "flight") notes.push(alerts!.feedback);
      if (!silent) notes.push(alerts!.feedback);
      if (evening.caller) notes.push(evening.caller.why);
    }
    if (result === "phone") {
      const worst = rows.map((r) => ({ label: r.label, option: r.option! })).sort((a, b) => b.option.pull - a.option.pull)[0]!;
      notes.push(`Am stärksten zieht gerade: ${worst.label}. ${worst.option.feedback}`);
      if (brake!.id === "message" && worst.option !== brake) notes.push(brake!.feedback);
    }
    if (result === "good") notes.push(brake!.feedback, alerts!.feedback);
    if (result !== "unreachable") notes.push(alternative!.feedback);
  }

  const verdict = {
    open: {
      pill: "noch offen",
      level: "caution",
      summary: "Wähle in allen vier Feldern etwas aus. Dann siehst du, wohin der Abend führt.",
    },
    unreachable: {
      pill: "nicht erreichbar",
      level: "hazard",
      summary: "So kommt heute Abend auch Wichtiges nicht bei Sam an.",
    },
    phone: {
      pill: "Handy zieht stärker",
      level: "caution",
      summary: `Der Zug zum Handy liegt bei ${points(total ?? 0)}, die Linie bei ${PULL_LIMIT}. Vermutlich landet Sam wieder dort.`,
    },
    empty: {
      pill: "Lücke bleibt",
      level: "caution",
      summary: "Das Handy ist gut gebremst, aber es liegt nichts anderes bereit.",
    },
    good: {
      pill: "Abend kann gelingen",
      level: "ok",
      summary: `Der Zug zum Handy liegt bei ${points(total ?? 0)}, die Alternative ist bereit, und Wichtiges kommt an.`,
    },
  } as const satisfies Record<MediaResult, { pill: string; level: "ok" | "caution" | "hazard"; summary: string }>;

  return {
    evening,
    rows,
    alternative,
    total,
    reach,
    result,
    pill: verdict[result].pill,
    statusLevel: verdict[result].level,
    summary: verdict[result].summary,
    notes,
    refs: [...new Set(chosen.flatMap((o) => o.refs))],
    goals: [
      {
        id: "mf-usual",
        label: "Gewöhnlicher Abend: Bring den Zug auf höchstens 3 Punkte, leg etwas bereit und lass die Warn-App durch.",
        done: state.eveningId === "usual" && result === "good",
      },
      {
        id: "mf-reachable",
        label: "Pflegedienst oder Babysitterin: Schaff einen ruhigen Abend, an dem der wichtige Anruf durchkommt.",
        done: evening.caller !== null && result === "good",
      },
      {
        id: "mf-gap",
        label: "Bremse das Handy auf höchstens 3 Punkte, ohne etwas anderes bereitzulegen. Was sagt das Labor dazu?",
        done: result === "empty",
      },
    ],
  };
}

export type MediaEvaluation = ReturnType<typeof evaluateMedia>;
