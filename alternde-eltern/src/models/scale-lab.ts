/**
 * Hauptlabor 8 · Belastungswaage. One week of 168 hours for Alex and for Sam. Six tasks for Gerda can go to Alex, Sam,
 * Alex's brother or a service. Every hour of care is taken in equal parts from sleep, free time and time with the
 * children. That split, the hours of the tasks and the target of the lab are assumptions of the model, not findings.
 * The scale compares hours; it never shows a value for strain or health.
 */
export const WEEK_HOURS = 168;
/** Above this many hours of care a week the lab names the association found by Xue et al. (2025). */
export const CARE_HINT = 20;
/** Target of the lab, chosen for the exercise: seven hours of sleep a night and two free hours a day. */
export const TARGET = { sleep: 49, free: 14 } as const;
export const SCALE_REFS = ["xue-2025", "kraemer-2024", "bei-2023", "gb-belastung"] as const;

export type HelperId = "alex" | "sam" | "bruder" | "dienst";
export const HELPERS: readonly { readonly id: HelperId; readonly name: string }[] = [
  { id: "alex", name: "Alex" },
  { id: "sam", name: "Sam" },
  { id: "bruder", name: "Bruder, 300 km entfernt" },
  { id: "dienst", name: "ein Dienst" },
];

export type TaskId = "morgens" | "tags" | "abends" | "haushalt" | "papiere" | "anruf";
export interface CareTask {
  readonly id: TaskId;
  readonly label: string;
  readonly short: string;
  /** Hours a week, always a multiple of three, so the split stays in whole hours. */
  readonly hours: number;
  /** The service that can take the task, or why none can. */
  readonly service: { readonly name: string } | { readonly not: string };
  /** Can be done from far away. */
  readonly remote: boolean;
}
export const CARE_TASKS: readonly CareTask[] = [
  { id: "morgens", label: "Morgens beim Waschen und Anziehen helfen", short: "Morgens helfen", hours: 6, service: { name: "Pflegedienst" }, remote: false },
  { id: "tags", label: "An zwei Tagen in der Woche da sein", short: "Zwei Tage da sein", hours: 9, service: { name: "Tagespflege" }, remote: false },
  { id: "abends", label: "Abendessen und ins Bett bringen", short: "Abends helfen", hours: 6, service: { name: "Pflegedienst" }, remote: false },
  { id: "haushalt", label: "Einkaufen, putzen, Wäsche waschen", short: "Gerdas Haushalt", hours: 6, service: { name: "Alltagshilfe" }, remote: false },
  { id: "papiere", label: "Rechnungen, Anträge und Termine", short: "Papiere und Termine", hours: 3, service: { not: "Beratungsstellen helfen beim Antrag, den laufenden Papierkram nehmen sie euch nicht ab." }, remote: true },
  { id: "anruf", label: "Jeden Tag ausführlich anrufen", short: "Täglicher Anruf", hours: 3, service: { not: "Der Anruf ist Familie. Den ersetzt kein Dienst." }, remote: true },
];

export type PersonId = "alex" | "sam";
/** The week without any care. Each row adds up to 168 hours. */
export const BASE_WEEK: Readonly<Record<PersonId, { readonly name: string; readonly work: number; readonly home: number; readonly sleep: number; readonly free: number; readonly kids: number }>> = {
  alex: { name: "Alex", work: 40, home: 14, sleep: 54, free: 19, kids: 41 },
  sam: { name: "Sam", work: 30, home: 22, sleep: 54, free: 19, kids: 43 },
};
export type PartId = "care" | "work" | "home" | "sleep" | "free" | "kids";
export const PARTS: readonly { readonly id: PartId; readonly name: string; readonly side: "left" | "right" }[] = [
  { id: "work", name: "Beruf", side: "left" },
  { id: "home", name: "Haushalt", side: "left" },
  { id: "care", name: "Gerda", side: "left" },
  { id: "sleep", name: "Schlaf", side: "right" },
  { id: "free", name: "freie Zeit", side: "right" },
  { id: "kids", name: "Kinder", side: "right" },
];
export type Week = Readonly<Record<PartId, number>>;

export type ScaleKey = "view" | `aufgabe-${TaskId}`;
export interface ScaleState {
  /** Whose week the scale shows. */
  readonly view: PersonId;
  readonly who: Readonly<Record<TaskId, HelperId>>;
}
export const SCALE_INITIAL: ScaleState = {
  view: "alex",
  who: { morgens: "alex", tags: "alex", abends: "alex", haushalt: "alex", papiere: "alex", anruf: "alex" },
};

export const changeScale = (state: ScaleState, key: ScaleKey, value: string): ScaleState =>
  key === "view" ? { ...state, view: value as PersonId } : { ...state, who: { ...state.who, [key.slice(8)]: value as HelperId } };

/** Why a task cannot go to this helper, or null if it can. */
export function refusal(task: CareTask, helper: HelperId): string | null {
  if (helper === "bruder" && !task.remote) return "Dafür muss jemand vor Ort sein, der Bruder wohnt zu weit weg.";
  if (helper === "dienst" && "not" in task.service) return task.service.not;
  return null;
}

export function weekOf(person: PersonId, care: number): Week {
  const base = BASE_WEEK[person];
  const share = care / 3;
  return { work: base.work, home: base.home, care, sleep: base.sleep - share, free: base.free - share, kids: base.kids - share };
}
export const sideHours = (week: Week, side: "left" | "right"): number => PARTS.filter((p) => p.side === side).reduce((n, p) => n + week[p.id], 0);

export function evaluateScale(state: ScaleState) {
  const tasks = CARE_TASKS.map((t) => {
    const chosen = state.who[t.id];
    const reason = refusal(t, chosen);
    // A task nobody can take over stays where it was: with Alex.
    return { ...t, chosen, reason, doneBy: reason ? ("alex" as const) : chosen };
  });
  const careOf = (p: PersonId): number => tasks.filter((t) => t.doneBy === p).reduce((n, t) => n + t.hours, 0);
  const weeks = { alex: weekOf("alex", careOf("alex")), sam: weekOf("sam", careOf("sam")) } as const;
  const refused = tasks.filter((t) => t.reason);
  const given = tasks.filter((t) => t.doneBy === "bruder" || t.doneBy === "dienst");
  const people = ["alex", "sam"] as const;
  const short = people.filter((p) => weeks[p].sleep < TARGET.sleep || weeks[p].free < TARGET.free);
  const heavy = people.filter((p) => weeks[p].care > CARE_HINT);
  const kept = short.length === 0;
  const moved = CARE_TASKS.some((t) => state.who[t.id] !== "alex");
  const hours = (n: number): string => `${n} ${n === 1 ? "Stunde" : "Stunden"}`;

  let summary: string;
  if (!moved) summary = "Alex macht alles allein. Verteil die Aufgaben neu.";
  else if (refused.length) summary = refused.length === 1 ? "Eine Aufgabe kommt so nicht an und bleibt bei Alex." : `${refused.length} Aufgaben kommen so nicht an und bleiben bei Alex.`;
  else if (kept) summary = "Alex und Sam behalten beide ihren Schlaf und freie Zeit.";
  else {
    // Hours moved between Alex and Sam are no relief: only the brother or a service takes something off both.
    const loss = `${short.map((p) => BASE_WEEK[p].name).join(" und ")} ${short.length === 1 ? "verliert" : "verlieren"} zu viel Schlaf und freie Zeit.`;
    summary = given.length ? `Das reicht noch nicht: ${loss}` : `Alex und Sam haben nur untereinander getauscht. ${loss}`;
  }

  const names = (list: typeof tasks): string => list.map((t) => ("name" in t.service && t.doneBy === "dienst" ? `${t.short} (${t.service.name})` : t.short)).join(", ");
  return {
    tasks,
    weeks,
    refused,
    given,
    kept,
    moved,
    heavy,
    statusLevel: (refused.length ? "hazard" : kept ? "ok" : "caution") as "ok" | "caution" | "hazard",
    pill: refused.length ? "kommt so nicht an" : kept ? "Zeit für beide" : !moved ? "alles bei Alex" : given.length ? "reicht noch nicht" : "nur getauscht",
    summary,
    notes: [
      ...refused.map((t) => `${t.short}: ${t.reason}`),
      ...(given.length ? [`Abgegeben: ${names(given)}. Das sind ${hours(given.reduce((n, t) => n + t.hours, 0))} in der Woche.`] : []),
      ...people.map((p) => `${BASE_WEEK[p].name}: ${hours(weeks[p].care)} für Gerda, ${weeks[p].sleep} Stunden Schlaf und ${weeks[p].free} freie Stunden in der Woche.`),
    ],
    side: heavy.length
      ? {
          level: "caution" as const,
          text: `${heavy.map((p) => `${BASE_WEEK[p].name}: ${weeks[p].care} Stunden Pflege`).join(", ")}. In einer britischen Studie ging es Eltern, die mehr als ${CARE_HINT} Stunden in der Woche pflegten, seelisch im Durchschnitt schlechter. Das ist ein Zusammenhang in Daten und keine Grenze, die für alle gilt.`,
        }
      : null,
    goals: [
      { id: "zeit", label: `Schlaf und freie Zeit erhalten: Alex und Sam haben beide mindestens ${TARGET.sleep} Stunden Schlaf und ${TARGET.free} freie Stunden in der Woche`, done: kept && !refused.length },
      { id: "abgeben", label: "Mindestens zwei Aufgaben an den Bruder oder einen Dienst abgegeben", done: given.length >= 2 },
      { id: "fern", label: "Eine Aufgabe gefunden, die der Bruder aus der Ferne übernehmen kann", done: tasks.some((t) => t.doneBy === "bruder") },
    ],
  };
}
