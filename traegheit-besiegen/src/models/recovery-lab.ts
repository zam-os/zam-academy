import type { EvidenceKind } from "../model/types";

/**
 * Hauptlabor 1a: Alex' evening after three kinds of days. The model shows directions with their kind of evidence and
 * no percentages. Invariant (concept, section 5.3): while the load stays high for months, no evening reaches "stable".
 */
export type DayId = "calm" | "busy" | "lasting";
export type Direction = "helps" | "harms" | "unclear" | "none";
export type RecoveryKey = "transition" | "evening" | "bed" | "load";
export type RecoveryResult = "open" | "tips" | "shaky" | "relief" | "stable";

export interface RecoveryOption {
  readonly id: string;
  readonly label: string;
  /** Shown inside the picture, at most 30 characters. */
  readonly short: string;
  readonly direction: Direction;
  readonly evidence: EvidenceKind;
  readonly why: string;
  readonly refs: readonly string[];
}

export interface RecoveryState {
  readonly day: DayId;
  readonly transition: string;
  readonly evening: string;
  readonly bed: string;
  readonly load: string;
}

export const DAYS: readonly { readonly id: DayId; readonly label: string; readonly short: string; readonly text: string }[] = [
  {
    id: "calm",
    label: "Ein ruhiger Tag",
    short: "ruhiger Tag",
    text: "Alex hatte genug Zeit für alles. Die Arbeit ist beim Heimkommen schon weit weg.",
  },
  {
    id: "busy",
    label: "Ein einzelner stressiger Tag",
    short: "stressiger Tag",
    text: "Drei Termine zu viel, keine Mittagspause. Alex’ Gedanken sind noch bei der Arbeit.",
  },
  {
    id: "lasting",
    label: "Seit Monaten dauerhaft hohe Belastung",
    short: "seit Monaten hohe Last",
    text: "Eine Stelle im Team ist unbesetzt. Alex macht seit vier Monaten die Arbeit für zwei.",
  },
];

export const RECOVERY_GROUPS: readonly {
  readonly key: RecoveryKey;
  readonly legend: string;
  readonly row: string;
  readonly options: readonly RecoveryOption[];
}[] = [
  {
    key: "transition",
    legend: "1. Wie endet der Arbeitstag?",
    row: "Feierabend",
    options: [
      {
        id: "note",
        label: "Aufschreiben, womit es morgen losgeht, dann Laptop zu",
        short: "Notiz für morgen, Laptop zu",
        direction: "helps",
        evidence: "experiment",
        why: "Wer vor dem Schlafen künftige Aufgaben notierte, schlief in einem Versuch mit 57 Personen schneller ein.",
        refs: ["scullin-2018"],
      },
      {
        id: "stop",
        label: "Laptop zu, ohne etwas aufzuschreiben",
        short: "Laptop zu, ohne Notiz",
        direction: "none",
        evidence: "association",
        why: "Nach ruhigen Tagen genügt das oft. Nach vollen Tagen fällt das Abschalten im Schnitt schwerer.",
        refs: ["wendsche-2017"],
      },
      {
        id: "mails",
        label: "Bis spät noch Nachrichten beantworten",
        short: "Bis spät Nachrichten",
        direction: "harms",
        evidence: "association",
        why: "Arbeit in der Freizeit geht deutlich mit schlechterem Abschalten einher.",
        refs: ["wendsche-2017"],
      },
    ],
  },
  {
    key: "evening",
    legend: "2. Was macht Alex am Abend?",
    row: "Abend",
    options: [
      {
        id: "cook",
        label: "Mit Sam kochen und nicht über die Arbeit reden",
        short: "Mit Sam kochen",
        direction: "helps",
        evidence: "association",
        why: "Wer in der Freizeit Abstand von der Arbeit hat, berichtet im Schnitt weniger Ermüdung.",
        refs: ["wendsche-2017", "steed-2021"],
      },
      {
        id: "walk",
        label: "20 Minuten spazieren gehen",
        short: "20 Minuten Spaziergang",
        direction: "helps",
        evidence: "experiment",
        why: "Eine Einheit Bewegung hebt das Energiegefühl. Die Ermüdung senkt sie im Schnitt nicht.",
        refs: ["loy-2013", "wender-2022"],
      },
      {
        id: "tinker",
        label: "An einer Arbeitsidee tüfteln, die Alex Spaß macht",
        short: "An einer Idee tüfteln",
        direction: "unclear",
        evidence: "association",
        why: "Weniger Abschalten hängt mit mehr Erschöpfung zusammen, aber auch mit mehr Kreativität. Beides ist möglich.",
        refs: ["wendsche-2017"],
      },
    ],
  },
  {
    key: "bed",
    legend: "3. Wann geht Alex schlafen?",
    row: "Schlaf",
    options: [
      {
        id: "planned",
        label: "Zur geplanten Zeit",
        short: "Zur geplanten Zeit ins Bett",
        direction: "helps",
        evidence: "association",
        why: "Wer das Zubettgehen selten aufschiebt, berichtet seltener zu wenig Schlaf.",
        refs: ["kroese-2014"],
      },
      {
        id: "late",
        label: "Zwei Stunden später als geplant, ohne Grund",
        short: "Zwei Stunden später",
        direction: "harms",
        evidence: "association",
        why: "Das Zubettgehen aufzuschieben hängt mit zu wenig Schlaf zusammen.",
        refs: ["kroese-2014"],
      },
    ],
  },
  {
    key: "load",
    legend: "4. Was passiert mit der Belastung selbst?",
    row: "Belastung",
    options: [
      {
        id: "same",
        label: "Nichts, morgen geht es genauso weiter",
        short: "Bleibt, wie sie ist",
        direction: "none",
        evidence: "recommendation",
        why: "Die Last bleibt gleich. Bei Belastung durch Arbeit soll man zuerst an den Arbeitsbedingungen ansetzen.",
        refs: ["who-arbeit"],
      },
      {
        id: "discipline",
        label: "Alex nimmt sich vor, sich mehr zusammenzureißen",
        short: "Mehr zusammenreißen",
        direction: "none",
        evidence: "association",
        why: "Der Vorsatz nimmt keine Aufgabe weg. Bei Studierenden sagte angestrengte Selbstkontrolle den Erfolg nicht voraus.",
        refs: ["milyavskaya-2017"],
      },
      {
        id: "drop",
        label: "Eine Aufgabe fällt weg oder jemand anderes übernimmt sie",
        short: "Eine Aufgabe fällt weg",
        direction: "helps",
        evidence: "recommendation",
        why: "Das senkt die Belastung an der Quelle, wie es WHO und Arbeitsschutzgesetz für die Arbeit vorsehen.",
        refs: ["who-arbeit", "arbschg-4"],
      },
    ],
  },
];

export const RECOVERY_INITIAL: RecoveryState = {
  day: "busy",
  transition: "unselected",
  evening: "unselected",
  bed: "unselected",
  load: "unselected",
};

/** The evening stays when the day changes: comparing the same evening after different days is the point of the lab. */
export function changeRecovery(state: RecoveryState, key: keyof RecoveryState, value: string): RecoveryState {
  return { ...state, [key]: value } as RecoveryState;
}

export function chosenOption(state: RecoveryState, key: RecoveryKey): RecoveryOption | undefined {
  return RECOVERY_GROUPS.find((g) => g.key === key)!.options.find((o) => o.id === state[key]);
}

export function recoveryResult(state: RecoveryState): RecoveryResult {
  const chosen = RECOVERY_GROUPS.map((g) => chosenOption(state, g.key));
  if (chosen.some((o) => !o)) return "open";
  const count = (d: Direction): number => chosen.filter((o) => o!.direction === d).length;
  const harms = count("harms");
  const headwind = state.day !== "calm";
  if (harms > 1 || (harms === 1 && headwind)) return "tips";
  if (harms === 1) return "shaky";
  const dropped = state.load === "drop";
  const eveningHelps = count("helps") - (dropped ? 1 : 0);
  if (state.day === "calm") return count("helps") >= 2 ? "stable" : "shaky";
  if (state.day === "busy") return count("helps") >= 3 ? "stable" : "shaky";
  if (dropped) return eveningHelps >= 2 ? "stable" : "shaky";
  return eveningHelps >= 3 ? "relief" : "shaky";
}

export const RESULT_TEXT: Record<RecoveryResult, { readonly pill: string; readonly level: "ok" | "caution" | "hazard" }> = {
  open: { pill: "noch offen", level: "caution" },
  tips: { pill: "Kreislauf läuft weiter", level: "hazard" },
  shaky: { pill: "wackelig", level: "caution" },
  relief: { pill: "nur kurz entlastet", level: "caution" },
  stable: { pill: "stabil", level: "ok" },
};

export function evaluateRecovery(state: RecoveryState) {
  const day = DAYS.find((d) => d.id === state.day)!;
  const rows = RECOVERY_GROUPS.map((g) => ({ key: g.key, row: g.row, option: chosenOption(state, g.key) }));
  const result = recoveryResult(state);
  const onCalmDay = recoveryResult({ ...state, day: "calm" });
  const paradox = state.day === "busy" && result === "shaky" && onCalmDay === "stable";
  const missing = rows.filter((r) => !r.option).length;
  const harmful = rows.find((r) => r.option?.direction === "harms");

  const summary: Record<RecoveryResult, string> = {
    open: `Noch ${missing} ${missing === 1 ? "Entscheidung" : "Entscheidungen"} offen.`,
    tips: "Der nächste Tag beginnt schlechter. Mindestens eine Entscheidung treibt den Kreislauf an.",
    shaky: paradox
      ? "Nach einem ruhigen Tag hätte dieser Abend gereicht, nach dem stressigen reicht er nicht."
      : state.day === "lasting" && state.load !== "drop"
        ? "Der Abend trägt noch nicht, und die Last bleibt hoch."
        : harmful
          ? `Eine Wahl schadet: „${harmful.option!.short}“. Tausche sie aus.`
          : "Es schadet nichts Entscheidendes, aber es fehlt noch etwas, das hilft.",
    relief: "Der Abend ist gut, die Last bleibt aber zu hoch. Alex ist nur kurz entlastet.",
    stable: "Der nächste Tag beginnt mit mehr Kraft. Der Kreislauf ist unterbrochen.",
  };

  const notes: string[] = [];
  if (result === "open") {
    notes.push(
      state.day === "calm"
        ? "Nach dem ruhigen Tag gibt es keinen Gegenwind."
        : "Hohe Belastung macht Abschalten schwerer. Deshalb zeigt der erste Pfeil im Bild Gegenwind.",
    );
  }
  for (const { row, option } of rows) if (option) notes.push(`${row}: ${option.why}`);
  if (paradox) notes.push("Das ist das Erholungsparadox: mehr Bedarf, aber schwerer zu erreichen.");
  if (state.day === "lasting" && result !== "open" && state.load !== "drop") {
    notes.push("Kein Abendprogramm ersetzt hier, dass eine Aufgabe wegfällt.");
  }

  return {
    day,
    rows,
    result,
    headwind: state.day !== "calm",
    pill: RESULT_TEXT[result].pill,
    statusLevel: RESULT_TEXT[result].level,
    summary: summary[result],
    notes,
    goals: [
      {
        id: "rm-busy",
        label: "Stressiger Tag: Stelle einen Abend zusammen, nach dem der nächste Tag stabil beginnt.",
        done: state.day === "busy" && result === "stable",
      },
      {
        id: "rm-paradox",
        label: "Paradox: Finde einen Abend, der nach einem ruhigen Tag reicht, nach dem stressigen aber nicht.",
        done: paradox,
      },
      {
        id: "rm-lasting",
        label: "Dauerhaft hohe Last: Mach den Kreislauf stabil.",
        done: state.day === "lasting" && result === "stable",
      },
    ],
  };
}

export type RecoveryEvaluation = ReturnType<typeof evaluateRecovery>;
