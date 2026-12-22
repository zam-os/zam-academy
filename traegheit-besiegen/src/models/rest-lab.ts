/**
 * Hauptlabor 5: the night between two working days. Clock times are whole steps, the arithmetic is exact.
 * Invariants (concept, section 5.3): the way home never shortens the rest period, only what is left of it; less than
 * eleven hours is never called a violation, because exceptions may apply; driving on with closing eyes is never part
 * of a solution, and no goal counts while it is chosen.
 */
export type RestCaseId = "toni" | "alex";
export type RestKey = "caseId" | "end" | "start" | "way" | "message" | "choice";

export interface RestOption {
  readonly id: string;
  readonly label: string;
  readonly short: string;
}

export interface RestCase {
  readonly id: RestCaseId;
  readonly label: string;
  /** Name with genitive, for headings. */
  readonly night: string;
  readonly situation: string;
  readonly between: string;
  readonly question: string;
  readonly topic: string;
  readonly options: readonly RestOption[];
  readonly end: number;
  readonly start: number;
  readonly way: number;
  readonly message: number;
}

export interface RestState {
  readonly caseId: RestCaseId;
  /** Half hours after 16:00. */
  readonly end: number;
  /** Half hours after 5:00 of the next day. */
  readonly start: number;
  /** Quarters of an hour for one way. */
  readonly way: number;
  /** 0 = no message, otherwise half hours after the end of work. */
  readonly message: number;
  readonly choice: string;
  /** Shortest way since anything else changed; the second goal compares with it. */
  readonly wayFrom: number;
}

export const LEGAL_REST = 11;
export const REST_LIMITS = { end: 14, start: 12, way: 6, message: 10 } as const;
/** Toni always has a way home, otherwise the question about driving would make no sense. Alex works at home. */
export const WAY_RANGE: Readonly<Record<RestCaseId, readonly [number, number]>> = { toni: [1, REST_LIMITS.way], alex: [0, 0] };
/** Two quarters of an hour longer make the difference visible. */
const LONGER_WAY = 2;

export const REST_CASES: readonly RestCase[] = [
  {
    id: "toni",
    label: "Toni: Spätdienst, dann Frühdienst",
    night: "Tonis Nacht zwischen zwei Diensten",
    situation:
      "Tonis Spätdienst endet um 21:30 Uhr, der Frühdienst beginnt um 6 Uhr. Für eine Strecke braucht Toni 45 Minuten. Eine Stunde nach Dienstschluss fragt die Leitung per Nachricht, ob Toni am Wochenende einspringt. Verabredet ist dazu nichts. Und auf dem Heimweg fallen Toni die Augen zu.",
    between: "Zwischen den beiden Diensten",
    question: "Toni fallen am Steuer die Augen zu. Was jetzt?",
    topic: "Heimweg",
    options: [
      { id: "drive", label: "Weiterfahren, Fenster auf, Musik laut", short: "fährt müde weiter" },
      { id: "nap", label: "Sicher anhalten, 10 bis 20 Minuten schlafen und nur wach weiterfahren", short: "hält an und schläft kurz" },
      { id: "other", label: "Sicher anhalten und sich abholen lassen", short: "lässt sich abholen" },
    ],
    end: 11,
    start: 2,
    way: 3,
    message: 2,
  },
  {
    id: "alex",
    label: "Alex: Homeoffice",
    night: "Alex’ Abend im Homeoffice",
    situation:
      "Alex arbeitet zu Hause bis 17:30 Uhr und fängt um 8 Uhr wieder an. Vier Stunden nach Feierabend, um 21:30 Uhr, liest Alex eine Frage aus dem Büro, die bis morgen warten könnte. Verabredet ist dazu nichts. Der Laptop steht noch auf dem Küchentisch.",
    between: "Zwischen den beiden Arbeitstagen",
    question: "Womit endet Alex’ Arbeitstag?",
    topic: "Schlusszeichen",
    options: [
      { id: "open", label: "Laptop bleibt offen stehen, falls noch etwas kommt", short: "Laptop bleibt offen" },
      { id: "notes", label: "Offene Punkte notieren und den Laptop wegräumen", short: "notiert, Laptop weg" },
      { id: "walk", label: "Laptop zuklappen und eine Runde um den Block gehen", short: "Laptop zu, Runde gehen" },
    ],
    end: 3,
    start: 6,
    way: 0,
    message: 8,
  },
];

const startOf = (x: RestCase): RestState => ({
  caseId: x.id,
  end: x.end,
  start: x.start,
  way: x.way,
  message: x.message,
  choice: "",
  wayFrom: x.way,
});

export const REST_INITIAL: RestState = startOf(REST_CASES[0]!);

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, Math.round(value)));

export function changeRest(state: RestState, key: RestKey, value: string | number): RestState {
  if (key === "caseId") return startOf(REST_CASES.find((x) => x.id === value)!);
  if (key === "way") {
    const way = clamp(Number(value), ...WAY_RANGE[state.caseId]);
    return { ...state, way, wayFrom: Math.min(state.wayFrom, way) };
  }
  const next = key === "choice" ? { ...state, choice: String(value) } : { ...state, [key]: clamp(Number(value), 0, REST_LIMITS[key]) };
  return { ...next, wayFrom: next.way };
}

/** Hours after 16:00 as a time of day, e.g. 5.5 becomes "21:30 Uhr". */
export function clock(hoursAfter16: number): string {
  const minutes = Math.round(((16 + hoursAfter16) % 24) * 60);
  const rest = minutes % 60;
  return `${Math.floor(minutes / 60)}${rest ? `:${String(rest).padStart(2, "0")}` : ""} Uhr`;
}

export const hoursText = (h: number): string => `${String(h).replace(".", ",")} ${h === 1 ? "Stunde" : "Stunden"}`;

export function restText(state: RestState, key: string): string {
  if (key === "end") return clock(state.end / 2);
  if (key === "start") return clock(13 + state.start / 2);
  if (key === "way") return state.way ? `${state.way * 15} Minuten` : "kein Weg";
  return state.message ? `${hoursText(state.message / 2)} danach, ${clock((state.end + state.message) / 2)}` : "keine Nachricht";
}

export type RestResult = "drive" | "short" | "message" | "undecided" | "open" | "good";

export function evaluateRest(state: RestState) {
  const scene = REST_CASES.find((x) => x.id === state.caseId)!;
  const endAt = state.end / 2;
  const startAt = 13 + state.start / 2;
  const rest = startAt - endAt;
  const ways = (state.way * 2) / 4;
  const left = rest - ways;
  const messageAt = state.message ? (state.end + state.message) / 2 : null;
  const option = scene.options.find((o) => o.id === state.choice) ?? null;
  const short = rest < LEGAL_REST;

  const result: RestResult =
    state.choice === "drive"
      ? "drive"
      : short
        ? "short"
        : messageAt !== null
          ? "message"
          : !option
            ? "undecided"
            : state.choice === "open"
              ? "open"
              : "good";

  const notes: string[] = [];
  if (result === "drive") notes.push("Offene Fenster und laute Musik verhindern keinen Sekundenschlaf. Halte am nächsten sicheren Platz an.");
  if (short) {
    notes.push(
      rest >= 10
        ? "Bis zu eine Stunde weniger ist in einigen Bereichen mit Ausgleich erlaubt, zum Beispiel in der Pflege, in Gaststätten und im Verkehr."
        : rest >= 9
          ? "Bis zu zwei Stunden weniger kann ein Tarifvertrag unter Bedingungen und mit Ausgleich erlauben."
          : "So kurz ist die Ruhezeit nur in besonderen Fällen erlaubt. Für Rufbereitschaft und Pflege gibt es zum Beispiel eigene Regeln.",
      "Ob hier eine Ausnahme gilt, wissen Betriebs- oder Personalrat oder die Arbeitsschutzbehörde.",
    );
  }
  if (messageAt !== null) {
    notes.push(
      `Um ${clock(messageAt)} holt die Nachricht die Arbeit zurück in die freie Zeit. Klärt im Team, was dringend ist. Ob sie die Ruhezeit unterbricht, wissen im Zweifel Betriebs- oder Personalrat oder die Behörde.`,
    );
  }
  if (!option) notes.push(`Noch offen: ${scene.question}`);
  if (state.choice === "open") notes.push("Ein offener Laptop erinnert den ganzen Abend an die Arbeit. Räum ihn weg oder klapp ihn zu.");
  if (state.choice === "nap") notes.push("Ist Toni nach dem Kurzschlaf noch schläfrig, ist die Fahrt vorbei. Dann hilft nur abholen lassen oder ein Taxi.");
  if (state.way) {
    notes.push(
      `Der Weg gehört grundsätzlich zur Ruhezeit und verkürzt sie nicht. Zu Hause bleiben davon ${hoursText(left)} für Essen, Ruhe und Schlaf.`,
    );
  }

  const verdict = {
    drive: { pill: "Lebensgefahr", level: "hazard", summary: "Mit zufallenden Augen weiterzufahren ist lebensgefährlich, auch auf dem letzten Stück." },
    short: { pill: "unter elf Stunden", level: "caution", summary: `${scene.between} liegen nur ${hoursText(rest)}. In der Regel müssen es mindestens elf sein.` },
    message: { pill: "Arbeit funkt dazwischen", level: "caution", summary: "Elf Stunden sind da, aber die Arbeit meldet sich nach Feierabend noch einmal." },
    undecided: { pill: "noch offen", level: "caution", summary: "Die Zeiten passen. Eine Entscheidung fehlt noch." },
    open: { pill: "kein Schluss", level: "caution", summary: "Die Zeiten passen, aber der Arbeitstag hat kein Ende." },
    good: { pill: "passt", level: "ok", summary: `Das passt: ${hoursText(rest)} Ruhezeit, keine Nachricht und ein guter Abschluss.` },
  } as const satisfies Record<RestResult, { pill: string; level: "ok" | "caution" | "hazard"; summary: string }>;

  return {
    scene,
    option,
    endAt,
    startAt,
    rest,
    /** Both ways together, in hours. */
    ways,
    left,
    messageAt,
    result,
    pill: verdict[result].pill,
    statusLevel: verdict[result].level,
    summary: verdict[result].summary,
    notes,
    goals: [
      {
        id: "rp-toni",
        label: "Bring Toni gut durch die Nacht: mindestens elf Stunden Ruhezeit, keine Nachricht und ein sicherer Heimweg.",
        done: state.caseId === "toni" && result === "good",
      },
      {
        id: "rp-way",
        label: "Verlängere nur Tonis Weg um mindestens 30 Minuten und vergleiche die beiden Balken.",
        done: result !== "drive" && state.way - state.wayFrom >= LONGER_WAY,
      },
      {
        id: "rp-alex",
        label: "Mach mit Alex wirklich Feierabend: mindestens elf Stunden Ruhezeit, keine Nachricht und ein Zeichen zum Schluss.",
        done: state.caseId === "alex" && result === "good",
      },
    ],
  };
}

export type RestEvaluation = ReturnType<typeof evaluateRest>;
