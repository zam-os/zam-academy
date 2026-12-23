import { GRADE_RULES, type ModuleKey, R, type RuleVersion, WEIGHTED } from "../data/rechtsstand";
import { fmt } from "../workshop";
import type { Verdict } from "./verdict";

/**
 * Hauptlabor 5 · Pflegegrad-Rechner. Single points of invented people become ranges, weighted points and a total, by the
 * tables of Anlage 2 SGB XI in the version that applies on the day of the application. The result is an example, never
 * a forecast. Of the modules on understanding and on behaviour only the higher value counts.
 */
export const MODULES: readonly { readonly id: ModuleKey; readonly label: string; readonly max: number }[] = [
  { id: "mobility", label: "Mobilität", max: 15 },
  { id: "mind", label: "Verstehen und Reden", max: 33 },
  { id: "behaviour", label: "Verhalten und Psyche", max: 65 },
  { id: "selfCare", label: "Selbstversorgung", max: 54 },
  { id: "illness", label: "Umgang mit Krankheit", max: 15 },
  { id: "daily", label: "Alltag und Kontakte", max: 18 },
];

export type Points = Readonly<Record<ModuleKey, number>>;

/** Range 0 to 4 that the single points of a module fall into. */
export function rangeOf(version: RuleVersion, module: ModuleKey, points: number): number {
  return GRADE_RULES[version].ranges[module].findIndex((highest) => points <= highest);
}

export interface GradeRow {
  readonly id: ModuleKey;
  readonly points: number;
  readonly range: number;
  /** Weighted points of the range, also when they do not count. */
  readonly weighted: number;
  readonly counts: boolean;
}

/** Weighted rows for given ranges. Of mind and behaviour only one row counts, the higher one; on a tie the first. */
function rowsFor(points: Points, ranges: Readonly<Record<ModuleKey, number>>): readonly GradeRow[] {
  const weighted = (id: ModuleKey): number => WEIGHTED[id][ranges[id]]!;
  const second: ModuleKey = weighted("behaviour") > weighted("mind") ? "mind" : "behaviour";
  return MODULES.map(({ id }) => ({ id, points: points[id], range: ranges[id], weighted: weighted(id), counts: id !== second }));
}

const totalOf = (rows: readonly GradeRow[]): number => rows.reduce((sum, r) => sum + (r.counts ? r.weighted : 0), 0);

/** Pflegegrad for a weighted total; 0 means none. */
export const gradeOf = (version: RuleVersion, total: number): number => GRADE_RULES[version].grades.filter((lowest) => total >= lowest).length;

export function calculate(version: RuleVersion, points: Points) {
  const ranges = Object.fromEntries(MODULES.map(({ id }) => [id, rangeOf(version, id, points[id])])) as Record<ModuleKey, number>;
  const rows = rowsFor(points, ranges);
  const total = totalOf(rows);
  return { rows, ranges, total, grade: gradeOf(version, total) };
}

/** Weighted points that one range more in one module adds to the total. */
export function gainOf(version: RuleVersion, points: Points, module: ModuleKey): number {
  const { ranges, total } = calculate(version, points);
  return totalOf(rowsFor(points, { ...ranges, [module]: Math.min(4, ranges[module] + 1) })) - total;
}

export interface GradePerson {
  readonly id: string;
  readonly nr: number;
  readonly title: string;
  readonly text: string;
  readonly points: Points;
}

export const PERSONS: readonly GradePerson[] = [
  {
    id: "mehmet",
    nr: 1,
    title: "Mehmet",
    text: "Mehmet hat eine Demenz. Beim Waschen, Anziehen und auf der Toilette hilft Ayşe jeden Tag. Den Weg durch die Wohnung findet Mehmet meistens allein.",
    points: { mobility: 5, mind: 6, behaviour: 1, selfCare: 19, illness: 2, daily: 4 },
  },
  {
    id: "hilde",
    nr: 2,
    title: "Hilde",
    text: "Hilde kann die Hände kaum schließen. Morgens hilft die Nachbarin beim Waschen und Anziehen. Essen und zur Toilette gehen kann Hilde allein.",
    points: { mobility: 3, mind: 3, behaviour: 0, selfCare: 8, illness: 1, daily: 1 },
  },
  {
    id: "walter",
    nr: 3,
    title: "Walter",
    text: "Walter braucht seit einem Sturz Hilfe beim Aufstehen, Duschen und Anziehen. Nachts hat Walter oft Angst und läuft unruhig umher.",
    points: { mobility: 4, mind: 2, behaviour: 3, selfCare: 10, illness: 1, daily: 2 },
  },
];

export const VERSIONS: readonly { readonly id: RuleVersion; readonly label: string; readonly short: string }[] = [
  { id: "old", label: `Bis zum ${R.letzterAlterTag}: bisherige Grenzen`, short: `bis ${R.letzterAlterTag}` },
  { id: "new", label: `Ab dem ${R.stichtag}: neue Grenzen`, short: `ab ${R.stichtag}` },
];

export const REASONS: readonly { readonly id: string; readonly label: string; readonly verdict: Verdict; readonly text: string }[] = [
  { id: "darf", label: "Der Medizinische Dienst darf Diagnosen nicht erfahren.", verdict: "caution", text: "Doch, Arztbriefe und Diagnosen gehören zu den Unterlagen. Sie bringen nur für sich allein keine Punkte." },
  { id: "hilfe", label: "Gezählt wird, wobei jemand Hilfe braucht, und das ist bei gleicher Krankheit verschieden.", verdict: "right", text: "So ist es. Zwei Menschen mit derselben Diagnose können ganz verschieden viel Hilfe brauchen." },
  { id: "mobil", label: "Die Diagnose steckt schon in den Punkten für die Mobilität.", verdict: "caution", text: "In der Mobilität stecken nur Dinge wie Aufstehen, Gehen und Treppensteigen. Eine Diagnose steht in keinem der Bereiche." },
];

export const GRADE_REFS = ["sgb11-15", "sgb11-anlage2", "pnog-727", "sgb11-14"] as const;

export interface GradeState {
  readonly personId: string;
  readonly version: RuleVersion | "unselected";
  /** Answer to "does the key date change the grade of this person?" */
  readonly changes: "ja" | "nein" | "unselected";
  readonly extra: ModuleKey | "unselected";
  readonly reason: string;
  readonly solved: readonly string[];
}
export type GradeKey = "personId" | "version" | "changes" | "extra" | "reason";

export const GRADE_INITIAL: GradeState = { personId: PERSONS[0]!.id, version: "unselected", changes: "unselected", extra: "unselected", reason: "unselected", solved: [] };

export const dateMatters = (points: Points): boolean => calculate("old", points).grade !== calculate("new", points).grade;

/** A new person opens the question about the key date again; day, extra module and reason stay as they are. */
export function changeGrade(state: GradeState, key: GradeKey, value: string): GradeState {
  const next = (key === "personId" ? { ...state, personId: value, changes: "unselected" } : { ...state, [key]: value }) as GradeState;
  const person = PERSONS.find((p) => p.id === next.personId)!;
  const right = next.version !== "unselected" && next.changes === (dateMatters(person.points) ? "ja" : "nein");
  return right && !next.solved.includes(person.id) ? { ...next, solved: [...next.solved, person.id] } : next;
}

export const gradeName = (grade: number): string => (grade ? `Pflegegrad ${grade}` : "kein Pflegegrad");
export const pointsText = (value: number): string => fmt(value, 2);

export function evaluateGrade(state: GradeState) {
  const person = PERSONS.find((p) => p.id === state.personId)!;
  const version = state.version === "unselected" ? null : state.version;
  const result = version && calculate(version, person.points);
  const matters = dateMatters(person.points);
  const answered = state.changes !== "unselected";
  const right = answered && (state.changes === "ja") === matters;
  const solvedNow = version !== null && right;
  const gain = version && state.extra !== "unselected" ? gainOf(version, person.points, state.extra) : null;
  const module = MODULES.find((m) => m.id === state.extra);
  const reason = REASONS.find((r) => r.id === state.reason);
  const line = (v: RuleVersion): string => {
    const { total, grade } = calculate(v, person.points);
    return `Antrag ${VERSIONS.find((x) => x.id === v)!.short}: ${pointsText(total)} gewichtete Punkte, ${gradeName(grade)}.`;
  };

  let summary: string;
  if (!version) summary = answered ? "Wähl zuerst den Tag des Antrags. Dann rechnet das Labor." : "Wähl den Tag des Antrags. Dann rechnet das Labor.";
  else if (!answered) summary = `Beispielrechnung für ${person.title}: ${pointsText(result!.total)} gewichtete Punkte, ${gradeName(result!.grade)}.`;
  else if (right) summary = matters ? `Stimmt: Bei ${person.title} ändert der Stichtag den Pflegegrad.` : `Stimmt: Bei ${person.title} bleibt der Pflegegrad gleich.`;
  else summary = "Schalt zwischen den beiden Tagen hin und her und vergleich den Pflegegrad.";

  const most = gain !== null && MODULES.every((m) => gainOf(version!, person.points, m.id) <= gain);
  /** Answers to the questions 3 and 4; they do not depend on the verdict about the key date. */
  const answers: { readonly level: "ok" | "caution"; readonly text: string }[] = [];
  if (module) {
    const more = `Eine Stufe mehr Hilfe bei „${module.label}“`;
    answers.push({
      level: most ? "ok" : "caution",
      text:
        gain === null
          ? "Wähl zuerst bei Frage 1 den Tag des Antrags. Dann rechnet das Labor aus, was eine Stufe mehr bringt."
          : !gain
            ? `${more} ändert hier nichts, denn von Verstehen und Verhalten zählt nur der höhere Wert.`
            : `${more} bringt ${pointsText(gain)} Punkte dazu${most ? ", mehr als in jedem anderen Bereich." : ". In einem anderen Bereich zählt sie mehr."}`,
    });
  }
  if (reason) answers.push({ level: reason.verdict === "right" ? "ok" : "caution", text: `Frage zur Diagnose: ${reason.text}` });

  return {
    person,
    version,
    result,
    gain,
    answers,
    solvedNow,
    statusLevel: (solvedNow ? "ok" : "caution") as "ok" | "caution" | "hazard",
    pill: solvedNow ? "gelöst" : version ? gradeName(result!.grade) : "noch offen",
    summary,
    notes: solvedNow ? [line("old"), line("new")] : [],
    goals: [
      { id: "gewicht", label: "Den Bereich gefunden, in dem eine Stufe mehr Hilfe am meisten zählt", done: most },
      { id: "stichtag", label: "Bei allen drei Personen entschieden, ob der Stichtag den Pflegegrad ändert", done: PERSONS.every((p) => state.solved.includes(p.id)) },
      { id: "diagnose", label: "Den Grund gefunden, warum die Diagnose in der Rechnung fehlt", done: reason?.verdict === "right" },
    ],
  };
}
