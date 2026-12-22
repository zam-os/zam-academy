/**
 * Hauptlabor 2a: how high is the threshold to start? The points are invented for the model.
 * Invariant (concept, section 5.3): "just be more motivated" never lowers the threshold.
 */
export type FrictionTaskId = "tax" | "application";
export type SliderKey = "distance" | "prep" | "distraction";
export type SliderValue = 0 | 1 | 2 | 3;

export interface FrictionStep {
  readonly id: string;
  readonly label: string;
  readonly points: number;
  readonly kind: "handle" | "project" | "vow";
  readonly feedback: string;
}

export interface FrictionTask {
  readonly id: FrictionTaskId;
  readonly label: string;
  readonly situation: string;
  readonly steps: readonly FrictionStep[];
  /** Value texts of the three sliders, index = slider value. */
  readonly texts: Readonly<Record<SliderKey, readonly [string, string, string, string]>>;
}

export interface FrictionState {
  readonly taskId: FrictionTaskId;
  readonly stepId: string;
  readonly distance: SliderValue;
  readonly prep: SliderValue;
  readonly distraction: SliderValue;
  readonly motivation: boolean;
}

/** Up to this many points the start counts as easy in the model. */
export const EASY_LIMIT = 4;

export const FRICTION_TASKS: readonly FrictionTask[] = [
  {
    id: "tax",
    label: "Kims Steuererklärung",
    situation:
      "Die Belegmappe liegt im Keller hinter den Winterreifen, der Küchentisch ist voll, und auf dem Tisch läuft eine Serie auf dem Handy.",
    steps: [
      {
        id: "whole",
        label: "Die Steuererklärung machen",
        points: 6,
        kind: "project",
        feedback: "Das ist ein ganzes Projekt. Such den allerersten sichtbaren Schritt heraus.",
      },
      {
        id: "sort",
        label: "Alle Belege des Jahres sortieren",
        points: 5,
        kind: "project",
        feedback: "Sichtbar ist das schon, es dauert aber einen ganzen Nachmittag. Es geht noch kleiner.",
      },
      {
        id: "folder",
        label: "Die Belegmappe auf den Küchentisch legen",
        points: 1,
        kind: "handle",
        feedback: "Man sieht, ob es getan ist, und es dauert wenige Minuten.",
      },
      {
        id: "vow",
        label: "Mir fest vornehmen, heute endlich anzufangen",
        points: 6,
        kind: "vow",
        feedback: "Ein Vorsatz ist noch keine Handlung. Vor Kim steht weiter die ganze Aufgabe.",
      },
    ],
    texts: {
      distance: ["Mappe liegt auf dem Tisch", "Mappe im selben Zimmer", "Mappe in einem anderen Zimmer", "Mappe im Keller"],
      prep: ["Tisch ist voll, nichts liegt bereit", "Tisch ist frei", "Tisch frei, Stift und Zettel da", "Alles liegt bereit"],
      distraction: ["Handy im Flur", "Handy in der Tasche", "Handy auf dem Tisch", "Serie läuft auf dem Handy"],
    },
  },
  {
    id: "application",
    label: "Sams Bewerbung",
    situation:
      "Der Laptop steckt unten im Rucksack im Keller, das Zeugnis ist noch nicht eingescannt, und nebenan läuft eine Serie.",
    steps: [
      {
        id: "whole",
        label: "Die Bewerbung fertig schreiben",
        points: 6,
        kind: "project",
        feedback: "Darin stecken Anzeige, Lebenslauf, Anschreiben und Versand. Womit fängt Sam konkret an?",
      },
      {
        id: "research",
        label: "Alles über die Firma herausfinden",
        points: 5,
        kind: "project",
        feedback: "„Alles“ hat kein Ende. Ein erster Handgriff ist nach wenigen Minuten fertig.",
      },
      {
        id: "open",
        label: "Den alten Lebenslauf am Laptop öffnen",
        points: 1,
        kind: "handle",
        feedback: "Eine klare Handlung mit einem klaren Ende.",
      },
      {
        id: "vow",
        label: "Mich ab heute mehr anstrengen",
        points: 6,
        kind: "vow",
        feedback: "Anstrengung ist kein Schritt. Vor Sam steht weiter die ganze Bewerbung.",
      },
    ],
    texts: {
      distance: ["Laptop steht auf dem Tisch", "Laptop im selben Zimmer", "Laptop in einem anderen Zimmer", "Laptop im Keller"],
      prep: ["Nichts liegt bereit", "Anzeige ist ausgedruckt", "Anzeige und Zeugnis liegen bereit", "Alles liegt bereit"],
      distraction: ["Handy im Flur, Serie aus", "Handy in der Tasche", "Handy auf dem Tisch", "Serie läuft nebenan"],
    },
  },
];

const START = { stepId: "unselected", distance: 3, prep: 0, distraction: 3, motivation: false } as const;

export const FRICTION_INITIAL: FrictionState = { taskId: "tax", ...START };

export type FrictionChange =
  | { readonly key: "taskId"; readonly value: string }
  | { readonly key: "stepId"; readonly value: string }
  | { readonly key: SliderKey; readonly value: SliderValue }
  | { readonly key: "motivation"; readonly value: boolean };

/** A new task starts with its own situation. */
export function changeFriction(state: FrictionState, change: FrictionChange): FrictionState {
  if (change.key === "taskId") return { taskId: change.value as FrictionTaskId, ...START };
  return { ...state, [change.key]: change.value } as FrictionState;
}

export function evaluateFriction(state: FrictionState) {
  const task = FRICTION_TASKS.find((t) => t.id === state.taskId)!;
  const step = task.steps.find((s) => s.id === state.stepId);
  const rows = [
    { id: "step", label: "Größe des Schritts", points: step?.points ?? 0, text: step ? step.label : "noch offen" },
    { id: "distance", label: "Weg", points: state.distance as number, text: task.texts.distance[state.distance] },
    { id: "prep", label: "Vorbereitung", points: 3 - state.prep, text: task.texts.prep[state.prep] },
    { id: "distraction", label: "Ablenkung", points: state.distraction as number, text: task.texts.distraction[state.distraction] },
  ];
  // `motivation` is left out on purpose: a resolution changes neither the step nor the surroundings.
  const total = step ? rows.reduce((sum, r) => sum + r.points, 0) : null;
  const easy = total !== null && total <= EASY_LIMIT;
  const points = (n: number): string => `${n} ${n === 1 ? "Punkt" : "Punkte"}`;

  const notes: string[] = [];
  if (step) notes.push(step.feedback);
  if (step && !easy) {
    const worst = rows.filter((r) => r.id !== "step" && r.points > 0).sort((a, b) => b.points - a.points)[0];
    if (worst) notes.push(`Am meisten bremst außer dem Schritt gerade: ${worst.label} (${worst.text}).`);
  }
  if (easy && state.distraction > 0) notes.push("Eine kleine Ablenkung bleibt. Perfekt muss es nicht sein.");
  if (state.motivation) {
    notes.push(
      total === null
        ? "„Einfach motivierter sein“ ist angekreuzt. Wähle einen Schritt, dann siehst du, ob das etwas ändert."
        : `„Einfach motivierter sein“ ändert nichts: ohne den Vorsatz ${points(total)}, mit ihm ${points(total)}.`,
    );
  }

  return {
    task,
    step,
    rows,
    total,
    easy,
    pill: total === null ? "noch offen" : easy ? "Start ist leicht" : total <= 9 ? "Schwelle noch zu hoch" : "Schwelle sehr hoch",
    statusLevel: (total === null ? "caution" : easy ? "ok" : total <= 9 ? "caution" : "hazard") as "ok" | "caution" | "hazard",
    summary:
      total === null
        ? "Wähle zuerst einen Schritt. Danach wird die Schwelle sichtbar."
        : easy
          ? `${points(total)}: Die Schwelle ist niedrig genug, um einfach anzufangen.`
          : `${points(total)}: Bis zur Linie bei ${EASY_LIMIT} Punkten fehlt noch etwas.`,
    notes,
    goals: [
      {
        id: "sf-tax",
        label: "Kim: Senke die Startschwelle für die Steuererklärung auf höchstens 4 Punkte.",
        done: state.taskId === "tax" && easy,
      },
      {
        id: "sf-application",
        label: "Sam: Komm auf höchstens 4 Punkte, obwohl eine Ablenkung bleibt.",
        done: state.taskId === "application" && easy && state.distraction > 0,
      },
      {
        id: "sf-motivation",
        label: "Prüfe bei einer hohen Schwelle, was „Einfach motivierter sein“ verändert.",
        done: state.motivation && total !== null && !easy,
      },
    ],
  };
}

export type FrictionEvaluation = ReturnType<typeof evaluateFriction>;
