/**
 * Hauptlabor 6: load and strength of one week. All points are examples for the model, not measurements.
 * Invariants (concept, section 5.3): recovery alone never carries the load, something has to go, be moved or be handed
 * over; shifting a load to the evening or to tired colleagues changes nothing; a week without recovery is no solution.
 */
export type LoadPersonId = "kim" | "toni";
export type TaskKey = "t1" | "t2" | "t3" | "t4";
export type RecoveryKey = "r1" | "r2" | "r3";
export type Target = "employer" | "others" | "later";
/** Points from Monday to Sunday. */
export type Days = readonly [number, number, number, number, number, number, number];

export interface TaskOption {
  readonly id: string;
  readonly label: string;
  readonly days: Days;
  /** Where the points go that no longer lie on the scale. */
  readonly to?: Target;
  readonly note?: string;
}

export interface LoadTask {
  readonly key: TaskKey;
  readonly nr: number;
  readonly title: string;
  readonly options: readonly TaskOption[];
}

export interface LoadPerson {
  readonly id: LoadPersonId;
  readonly label: string;
  /** Name with genitive, for headings. */
  readonly week: string;
  readonly situation: string;
  readonly fixed: readonly { readonly title: string; readonly days: Days }[];
  readonly tasks: readonly LoadTask[];
  readonly recovery: readonly { readonly key: RecoveryKey; readonly label: string; readonly day: number }[];
}

export type LoadState = { readonly personId: LoadPersonId } & Readonly<Record<TaskKey, string>> & Readonly<Record<RecoveryKey, boolean>>;

export const BASE_STRENGTH = 9;
export const TASK_KEYS: readonly TaskKey[] = ["t1", "t2", "t3", "t4"];
export const RECOVERY_KEYS: readonly RecoveryKey[] = ["r1", "r2", "r3"];
export const TARGETS: readonly { readonly id: Target; readonly label: string }[] = [
  { id: "employer", label: "Zum Arbeitgeber" },
  { id: "others", label: "An andere" },
  { id: "later", label: "Später oder gar nicht" },
];
export const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] as const;

const NONE: Days = [0, 0, 0, 0, 0, 0, 0];
export const pointsOf = (days: Days): number => days.reduce((sum, n) => sum + n, 0);

export const LOAD_PERSONS: readonly LoadPerson[] = [
  {
    id: "kim",
    label: "Kim",
    week: "Kims Woche",
    situation:
      "Kim hat ein Kind und eine Teilzeitstelle. In letzter Zeit kommen jede Woche Überstunden dazu, außerdem das Kuchenbuffet für das Schulfest, die Fahrten zum Training und ein voller Keller. Erholung ist nirgends eingetragen.",
    fixed: [
      { title: "Kind, Haushalt", days: [1, 0, 1, 0, 1, 0, 1] },
      { title: "Büro", days: [1, 1, 0, 1, 0, 0, 0] },
    ],
    tasks: [
      {
        key: "t1",
        nr: 1,
        title: "Überstunden im Büro",
        options: [
          { id: "keep", label: "Weiter mitmachen", days: [0, 1, 0, 1, 1, 0, 0] },
          {
            id: "evening",
            label: "Abends zu Hause fertig machen",
            days: [0, 1, 0, 1, 1, 0, 0],
            note: "Die Überstunden sind nur umgezogen. Am Küchentisch wiegen sie genauso viel.",
          },
          {
            id: "boss",
            label: "Mit der Chefin klären, was liegen bleibt",
            days: NONE,
            to: "employer",
            note: "Im echten Leben ändert ein Gespräch nicht alles sofort. Verabrede einen Termin, an dem ihr noch einmal darauf schaut.",
          },
        ],
      },
      {
        key: "t2",
        nr: 2,
        title: "Kuchenbuffet fürs Schulfest",
        options: [
          { id: "keep", label: "Allein organisieren", days: [0, 0, 0, 0, 1, 1, 0] },
          { id: "parents", label: "Zwei anderen Familien übergeben", days: NONE, to: "others" },
        ],
      },
      {
        key: "t3",
        nr: 3,
        title: "Fahrten zum Training",
        options: [
          { id: "keep", label: "Immer selbst fahren", days: [0, 1, 0, 1, 0, 0, 0] },
          { id: "share", label: "Mit einer anderen Familie abwechseln", days: [0, 1, 0, 0, 0, 0, 0], to: "others" },
        ],
      },
      {
        key: "t4",
        nr: 4,
        title: "Keller aufräumen",
        options: [
          { id: "keep", label: "Am Samstag erledigen", days: [0, 0, 0, 0, 0, 1, 0] },
          { id: "holidays", label: "Auf die Ferien verschieben", days: NONE, to: "later" },
        ],
      },
    ],
    recovery: [
      { key: "r1", label: "Mittwochabend: Toni anrufen, sobald das Kind schläft", day: 2 },
      { key: "r2", label: "Freitagabend: Tee und Musik, das Handy liegt im Flur", day: 4 },
      { key: "r3", label: "Samstagvormittag: mit dem Kind Rad fahren", day: 5 },
    ],
  },
  {
    id: "toni",
    label: "Toni",
    week: "Tonis Woche",
    situation:
      "Auf Tonis Station fehlen seit Monaten zwei Leute, und Pausen fallen aus. Dazu soll Toni eine neue Kollegin einarbeiten. Die Leitung fragt, ob Toni am freien Wochenende einen Zusatzdienst übernimmt, und ein Freund braucht Hilfe beim Umzug.",
    fixed: [
      { title: "Dienste", days: [1, 1, 0, 1, 1, 0, 0] },
      { title: "Haushalt", days: [0, 0, 1, 0, 0, 0, 1] },
    ],
    tasks: [
      {
        key: "t1",
        nr: 1,
        title: "Zu wenig Leute, keine Pausen",
        options: [
          { id: "keep", label: "Weiter aushalten", days: [1, 1, 0, 1, 0, 0, 0] },
          {
            id: "colleague",
            label: "Eine Kollegin bitten, mehr aufzufangen",
            days: [1, 1, 0, 1, 0, 0, 0],
            note: "Im ganzen Team fehlen Leute. Die Kollegin kann das nicht auffangen, und zuständig ist der Arbeitgeber.",
          },
          {
            id: "report",
            label: "Der Leitung schriftlich melden und eine Lösung verlangen",
            days: NONE,
            to: "employer",
            note: "Im echten Leben wirkt eine Meldung nicht sofort. Leg einen Termin zum Nachfragen fest, und hol den Betriebs- oder Personalrat dazu.",
          },
        ],
      },
      {
        key: "t2",
        nr: 2,
        title: "Zusatzdienst am freien Wochenende",
        options: [
          { id: "keep", label: "Zusagen", days: [0, 0, 0, 0, 0, 2, 1] },
          { id: "decline", label: "Freundlich absagen", days: NONE, to: "later" },
        ],
      },
      {
        key: "t3",
        nr: 3,
        title: "Neue Kollegin einarbeiten",
        options: [
          { id: "keep", label: "Nebenbei erledigen", days: [1, 0, 0, 0, 1, 0, 0] },
          { id: "time", label: "Bei der Leitung feste Zeit dafür verlangen", days: [1, 0, 0, 0, 0, 0, 0], to: "employer" },
        ],
      },
      {
        key: "t4",
        nr: 4,
        title: "Umzug eines Freundes",
        options: [
          { id: "keep", label: "Am Sonntag mithelfen", days: [0, 0, 0, 0, 0, 0, 1] },
          { id: "unpack", label: "Absagen und in zwei Wochen beim Auspacken helfen", days: NONE, to: "later" },
        ],
      },
    ],
    recovery: [
      { key: "r1", label: "Mittwochvormittag: ausschlafen und Rad fahren", day: 2 },
      { key: "r2", label: "Freitagabend: Tee bei Kim", day: 4 },
      { key: "r3", label: "Sonntagabend: in die Kletterhalle", day: 6 },
    ],
  },
];

const startOf = (personId: LoadPersonId): LoadState => ({
  personId,
  t1: "keep",
  t2: "keep",
  t3: "keep",
  t4: "keep",
  r1: false,
  r2: false,
  r3: false,
});

export const LOAD_INITIAL: LoadState = startOf("kim");

/** A new person starts with every task on the scale and no recovery. */
export function changeLoad(state: LoadState, key: "personId" | TaskKey | RecoveryKey, value: string | boolean): LoadState {
  if (key === "personId") return startOf(value as LoadPersonId);
  return { ...state, [key]: (RECOVERY_KEYS as readonly string[]).includes(key) ? value === true : String(value) };
}

export const pointsText = (n: number): string => (n === 1 ? "1 Punkt" : `${n} Punkte`);

export type LoadResult = "heavy" | "bare" | "good";

export function evaluateLoad(state: LoadState) {
  const person = LOAD_PERSONS.find((p) => p.id === state.personId)!;
  const tasks = person.tasks.map((task) => {
    const option = task.options.find((o) => o.id === state[task.key])!;
    const full = pointsOf(task.options[0]!.days);
    const points = pointsOf(option.days);
    return { task, option, points, moved: full - points };
  });
  const recovery = person.recovery.filter((r) => state[r.key]);
  const fixed = person.fixed.map((f) => ({ title: f.title, points: pointsOf(f.days) }));
  const load = fixed.reduce((sum, f) => sum + f.points, 0) + tasks.reduce((sum, t) => sum + t.points, 0);
  const strength = BASE_STRENGTH + recovery.length;
  const moved = tasks.filter((t) => t.moved > 0);
  const days = WEEKDAYS.map((label, d) => ({
    label,
    fixed: person.fixed.reduce((sum, f) => sum + f.days[d]!, 0),
    tasks: tasks.flatMap((t) => Array.from({ length: t.option.days[d]! }, () => t.task.nr)),
    recovery: recovery.filter((r) => r.day === d).length,
  }));
  const result: LoadResult = load > strength ? "heavy" : recovery.length ? "good" : "bare";

  const notes: string[] = [];
  if (result === "heavy") {
    if (recovery.length === RECOVERY_KEYS.length) {
      notes.push(
        moved.length
          ? "Mehr Erholung ist nicht vorgesehen. Es muss noch eine Aufgabe weg."
          : "Alle drei Erholungszeiten sind eingetragen, und es reicht trotzdem nicht. Jetzt muss eine Aufgabe weg.",
      );
    } else if (!moved.length) notes.push("Fang bei Nummer 1 an. Wer ist dafür zuständig?");
    else notes.push("Es wird leichter. Gib noch etwas ab, oder trag Erholung ein.");
  }
  if (result === "bare") notes.push("Trag mindestens eine Erholungszeit ein, sonst wird jede Störung sofort zu viel.");
  for (const t of tasks) if (t.option.note) notes.push(`${t.task.nr} · ${t.task.title}: ${t.option.note}`);
  if (state.personId === "toni" && result === "good" && state.t1 !== "report") {
    notes.push("Tonis Woche geht so auf. Auf der Station fehlen aber weiter zwei Leute, und das bleibt Aufgabe des Arbeitgebers.");
  }

  const verdict = {
    heavy: { pill: `${pointsText(load - strength)} zu viel`, level: "hazard", summary: `Auf der Waage liegen ${load} Punkte, ${person.label} trägt aber nur ${strength}.` },
    bare: { pill: "ohne Erholung", level: "caution", summary: "Die Last ist tragbar, aber in der ganzen Woche steht keine Erholung." },
    good: { pill: "im Lot", level: "ok", summary: `Im Lot: ${load} Punkte Last, ${strength} Punkte Tragkraft.` },
  } as const satisfies Record<LoadResult, { pill: string; level: "ok" | "caution" | "hazard"; summary: string }>;

  return {
    person,
    tasks,
    fixed,
    recovery,
    load,
    strength,
    moved,
    days,
    result,
    pill: verdict[result].pill,
    statusLevel: verdict[result].level,
    summary: verdict[result].summary,
    notes,
    goals: [
      {
        id: "lb-kim",
        label: "Bring Kims Waage ins Lot, mit mindestens einer Erholungszeit.",
        done: state.personId === "kim" && result === "good",
      },
      {
        id: "lb-toni",
        label: "Bring Tonis Waage ins Lot, und melde dabei der Leitung, dass Leute fehlen.",
        done: state.personId === "toni" && result === "good" && state.t1 === "report",
      },
      {
        id: "lb-recovery-only",
        label: "Trag alle drei Erholungszeiten ein, ohne eine Aufgabe abzugeben, und lies die Rückmeldung.",
        done: recovery.length === RECOVERY_KEYS.length && !moved.length,
      },
    ],
  };
}

export type LoadEvaluation = ReturnType<typeof evaluateLoad>;
