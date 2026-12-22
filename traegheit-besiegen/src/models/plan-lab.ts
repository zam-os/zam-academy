/**
 * Hauptlabor 2b: build an if-then plan from parts. The feedback names the weak field. Many plans at once trigger a hint
 * and never count as a mistake, because the studies on the number of plans disagree (concept, section 5.3).
 */
export type PlanField = "trigger" | "action" | "obstacle";
export type TriggerKind = "time" | "juncture" | "feeling" | "vague";

export interface PlanPart {
  readonly id: string;
  readonly label: string;
  /** Lines for the picture, at most 26 characters each. */
  readonly lines: readonly string[];
  readonly strong: boolean;
  readonly feedback: string;
  readonly kind?: TriggerKind;
}

export interface PlanPerson {
  readonly id: string;
  readonly name: string;
  readonly label: string;
  readonly wish: string;
  readonly parts: Readonly<Record<PlanField, readonly PlanPart[]>>;
}

export interface PlanState {
  readonly personId: string;
  readonly trigger: string;
  readonly action: string;
  readonly obstacle: string;
  readonly plans: number;
  /** Persons with a strong plan so far, kept when the learner moves on. */
  readonly strongFor: readonly string[];
}

export const PLAN_FIELDS: readonly { readonly key: PlanField; readonly legend: string; readonly name: string }[] = [
  { key: "trigger", legend: "1. Wenn …", name: "Auslöser" },
  { key: "action", legend: "2. … dann", name: "Handlung" },
  { key: "obstacle", legend: "3. Und falls etwas dazwischenkommt?", name: "Hindernis" },
];

export const TRIGGER_KIND_LABEL: Record<TriggerKind, string> = {
  time: "Zeit und Ort",
  juncture: "Abschnitt der Aufgabe",
  feeling: "Gefühl",
  vague: "kein klarer Auslöser",
};

/** From this number on the lab shows a hint about many plans. */
export const MANY_PLANS = 4;
export const MAX_PLANS = 8;

export const PLAN_PERSONS: readonly PlanPerson[] = [
  {
    id: "kim",
    name: "Kim",
    label: "Kim und die Steuererklärung",
    wish: "Kim will endlich mit den Belegen anfangen.",
    parts: {
      trigger: [
        {
          id: "someday",
          label: "Wenn ich mal einen freien Kopf habe",
          lines: ["Wenn ich mal einen", "freien Kopf habe,"],
          strong: false,
          kind: "vague",
          feedback: "Kim merkt nie sicher, dass dieser Moment da ist. Nimm einen eindeutigen Auslöser.",
        },
        {
          id: "saturday",
          label: "Wenn ich am Samstag um 10 Uhr am Küchentisch sitze",
          lines: ["Wenn ich Samstag um 10 Uhr", "am Küchentisch sitze,"],
          strong: true,
          kind: "time",
          feedback: "Zeit und Ort stehen fest. Kim merkt sofort, wenn es so weit ist.",
        },
        {
          id: "overwhelmed",
          label: "Wenn ich merke, dass mich die Belege überfordern",
          lines: ["Wenn ich merke, dass mich", "die Belege überfordern,"],
          strong: true,
          kind: "feeling",
          feedback: "Genau das Gefühl, das sonst zum Ausweichen führt, wird zum Startsignal.",
        },
      ],
      action: [
        {
          id: "january",
          label: "nehme ich nur die Belege vom Januar aus der Mappe",
          lines: ["nehme ich nur die Belege", "vom Januar aus der Mappe."],
          strong: true,
          feedback: "Die Handlung ist sichtbar und nach wenigen Minuten fertig.",
        },
        {
          id: "care",
          label: "kümmere ich mich um die Steuer",
          lines: ["kümmere ich mich", "um die Steuer."],
          strong: false,
          feedback: "„Kümmern“ kann man nicht sehen. Was genau tut Kim zuerst?",
        },
        {
          id: "all",
          label: "mache ich die ganze Steuererklärung fertig",
          lines: ["mache ich die ganze", "Steuererklärung fertig."],
          strong: false,
          feedback: "Das ist ein ganzes Projekt. Nimm nur den ersten Handgriff.",
        },
      ],
      obstacle: [
        {
          id: "none",
          label: "Es wird schon nichts dazwischenkommen",
          lines: ["Es wird schon nichts", "dazwischenkommen."],
          strong: false,
          feedback: "Kims Kind könnte rufen, oder das Telefon klingelt. Plane die wahrscheinlichste Störung ein.",
        },
        {
          id: "effort",
          label: "Dann muss ich mich eben mehr anstrengen",
          lines: ["Dann muss ich mich", "eben mehr anstrengen."],
          strong: false,
          feedback: "Das nennt kein Hindernis und keine Handlung. Was hält Kim auf, und was tut Kim dann?",
        },
        {
          id: "child",
          label: "Wenn mein Kind ruft, dann lege ich einen Zettel ein und mache danach dort weiter",
          lines: ["Wenn mein Kind ruft, dann", "lege ich einen Zettel ein", "und mache danach weiter."],
          strong: true,
          feedback: "Die wahrscheinliche Störung hat einen eigenen Plan.",
        },
      ],
    },
  },
  {
    id: "sam",
    name: "Sam",
    label: "Sam und die Bewerbung",
    wish: "Sam will bei der Bewerbung weiterkommen.",
    parts: {
      trigger: [
        {
          id: "read",
          label: "Wenn ich die Stellenanzeige zu Ende gelesen habe",
          lines: ["Wenn ich die Anzeige", "zu Ende gelesen habe,"],
          strong: true,
          kind: "juncture",
          feedback: "Das Ende eines Abschnitts startet den nächsten Schritt.",
        },
        {
          id: "mood",
          label: "Wenn ich in der richtigen Stimmung bin",
          lines: ["Wenn ich in der richtigen", "Stimmung bin,"],
          strong: false,
          kind: "vague",
          feedback: "Auf die richtige Stimmung kann Sam lange warten. Nimm einen Moment, der sicher eintritt.",
        },
        {
          id: "breakfast",
          label: "Wenn ich am Dienstag nach dem Frühstück am Tisch sitze",
          lines: ["Wenn ich Dienstag nach dem", "Frühstück am Tisch sitze,"],
          strong: true,
          kind: "time",
          feedback: "Tag, Moment und Ort stehen fest.",
        },
      ],
      action: [
        {
          id: "apply",
          label: "bewerbe ich mich mehr",
          lines: ["bewerbe ich mich mehr."],
          strong: false,
          feedback: "„Mehr“ sagt nicht, was Sam tut. Welche Handlung kommt zuerst?",
        },
        {
          id: "keywords",
          label: "schreibe ich drei Stichworte für das Anschreiben auf",
          lines: ["schreibe ich drei Stich-", "worte für das Anschreiben."],
          strong: true,
          feedback: "Drei Stichworte sind sichtbar und haben ein klares Ende.",
        },
        {
          id: "five",
          label: "schreibe ich fünf Bewerbungen am Stück",
          lines: ["schreibe ich fünf", "Bewerbungen am Stück."],
          strong: false,
          feedback: "Das füllt mehrere Tage. Nimm nur den nächsten kleinen Schritt.",
        },
      ],
      obstacle: [
        {
          id: "series",
          label: "Wenn ich nach dem Handy greife, dann lege ich es in den Flur und schreibe weiter",
          lines: ["Wenn ich zum Handy greife,", "dann lege ich es in den Flur", "und schreibe weiter."],
          strong: true,
          feedback: "Sam weiß schon vorher, was bei der größten Ablenkung zu tun ist.",
        },
        {
          id: "none",
          label: "Diesmal kommt nichts dazwischen",
          lines: ["Diesmal kommt nichts", "dazwischen."],
          strong: false,
          feedback: "Das Handy lag auch die letzten Male daneben. Plane diese Störung ein.",
        },
        {
          id: "careful",
          label: "Ich passe besser auf mich auf",
          lines: ["Ich passe besser", "auf mich auf."],
          strong: false,
          feedback: "Es fehlt, was genau stört und was Sam dann tut.",
        },
      ],
    },
  },
  {
    id: "toni",
    name: "Toni",
    label: "Toni und der Dienstplan",
    wish: "Toni will die Stationsleitung um andere Dienste bitten.",
    parts: {
      trigger: [
        {
          id: "nervous",
          label: "Wenn ich beim Gedanken an die Nachricht nervös werde",
          lines: ["Wenn ich beim Gedanken an", "die Nachricht nervös werde,"],
          strong: true,
          kind: "feeling",
          feedback: "Die Nervosität kommt sicher. Jetzt startet sie den Plan.",
        },
        {
          id: "break",
          label: "Wenn ich am Freitag in der Pause im Aufenthaltsraum sitze",
          lines: ["Wenn ich Freitag in der Pause", "im Aufenthaltsraum sitze,"],
          strong: true,
          kind: "time",
          feedback: "Zeit und Ort sind eindeutig, auch bei wechselnden Diensten.",
        },
        {
          id: "chance",
          label: "Wenn es sich irgendwann ergibt",
          lines: ["Wenn es sich irgendwann", "ergibt,"],
          strong: false,
          kind: "vague",
          feedback: "Darauf wartet Toni schon länger. Nimm einen Moment, den Toni sicher erkennt.",
        },
      ],
      action: [
        {
          id: "clarify",
          label: "kläre ich das alles mal grundsätzlich",
          lines: ["kläre ich das alles", "mal grundsätzlich."],
          strong: false,
          feedback: "Das bleibt vage. Womit fängt Toni an?",
        },
        {
          id: "perfect",
          label: "schreibe ich einen perfekten Dienstplan für alle",
          lines: ["schreibe ich einen perfekten", "Dienstplan für alle."],
          strong: false,
          feedback: "Das ist viel zu groß und nicht Tonis Aufgabe.",
        },
        {
          id: "message",
          label: "tippe ich zwei Terminvorschläge in eine Nachricht",
          lines: ["tippe ich zwei Termin-", "vorschläge in eine Nachricht."],
          strong: true,
          feedback: "Das dauert zwei Minuten, und danach steht etwas da.",
        },
      ],
      obstacle: [
        {
          id: "effort",
          label: "Dann reiße ich mich zusammen",
          lines: ["Dann reiße ich mich", "zusammen."],
          strong: false,
          feedback: "Es fehlt, was dazwischenkommt und was Toni dann tut.",
        },
        {
          id: "called",
          label: "Wenn ich auf Station gerufen werde, dann schicke ich die Nachricht nach Dienstschluss ab",
          lines: ["Wenn ich auf Station muss,", "dann schicke ich sie nach", "Dienstschluss ab."],
          strong: true,
          feedback: "In der Pflege ist das die wahrscheinlichste Störung, und sie ist eingeplant.",
        },
        {
          id: "none",
          label: "In der Pause stört mich bestimmt niemand",
          lines: ["In der Pause stört mich", "bestimmt niemand."],
          strong: false,
          feedback: "Auf einer Station ist das unwahrscheinlich. Plane die Störung ein.",
        },
      ],
    },
  },
];

const EMPTY = { trigger: "unselected", action: "unselected", obstacle: "unselected" } as const;

export const PLAN_INITIAL: PlanState = { personId: "kim", ...EMPTY, plans: 1, strongFor: [] };

export function planPart(state: PlanState, field: PlanField): PlanPart | undefined {
  return PLAN_PERSONS.find((p) => p.id === state.personId)!.parts[field].find((o) => o.id === state[field]);
}

export function isStrongPlan(state: PlanState): boolean {
  return PLAN_FIELDS.every((f) => planPart(state, f.key)?.strong === true);
}

/** A new person starts with empty fields; persons with a strong plan stay on the list. */
export function changePlan(state: PlanState, key: "personId" | PlanField | "plans", value: string | number): PlanState {
  const next =
    key === "personId"
      ? { ...state, personId: String(value), ...EMPTY }
      : ({ ...state, [key]: key === "plans" ? Number(value) : value } as PlanState);
  return isStrongPlan(next) && !next.strongFor.includes(next.personId)
    ? { ...next, strongFor: [...next.strongFor, next.personId] }
    : next;
}

export function evaluatePlan(state: PlanState) {
  const person = PLAN_PERSONS.find((p) => p.id === state.personId)!;
  const fields = PLAN_FIELDS.map((f) => {
    const part = planPart(state, f.key);
    return { ...f, part, status: (part ? (part.strong ? "strong" : "weak") : "open") as "strong" | "weak" | "open" };
  });
  const weak = fields.filter((f) => f.status === "weak");
  const open = fields.filter((f) => f.status === "open");
  const strong = isStrongPlan(state);
  const kind = fields[0]!.part?.kind;
  const many = state.plans >= MANY_PLANS;

  const summary = strong
    ? "Der Plan trägt: Auslöser, Handlung und Hindernis sind klar."
    : weak.length > 0
      ? `Hier wackelt der Plan noch: ${weak.map((f) => f.name).join(" und ")}.`
      : open.length === fields.length
        ? "Wähle für jedes Feld einen Baustein."
        : `Das passt bisher. Offen: ${open.map((f) => f.name).join(" und ")}.`;

  const notes: string[] = [];
  for (const f of weak) notes.push(`${f.name}: ${f.part!.feedback}`);
  for (const f of fields) if (f.status === "strong") notes.push(`${f.name}: ${f.part!.feedback}`);
  if (strong) notes.push("Im Durchschnitt helfen solche Pläne ein Stück (d = 0,27 für Verhalten). Sicher macht dieser Plan den Erfolg nicht.");
  if (many) {
    notes.push(
      `${state.plans} Pläne auf einmal sind kein Fehler, die Studien dazu sind uneinheitlich. Vorsichtiger ist es, mit einem oder zwei zu beginnen.`,
    );
  }

  return {
    person,
    fields,
    kind,
    strong,
    many,
    statusLevel: (strong ? "ok" : "caution") as "ok" | "caution",
    pill: strong ? "trägt" : weak.length > 0 ? "wackelt noch" : "noch offen",
    summary,
    notes,
    goals: [
      {
        id: "ip-strong",
        label: "Baue einen Plan, in dem Auslöser, Handlung und Hindernis tragen.",
        done: strong,
      },
      {
        id: "ip-trigger",
        label: "Nutze in einem tragenden Plan ein Gefühl oder einen Abschnitt der Aufgabe als Auslöser.",
        done: strong && (kind === "feeling" || kind === "juncture"),
      },
      {
        id: "ip-all",
        label: "Baue für Kim, Sam und Toni je einen Plan, der trägt.",
        done: PLAN_PERSONS.every((p) => state.strongFor.includes(p.id)),
      },
    ],
  };
}

export type PlanEvaluation = ReturnType<typeof evaluatePlan>;
