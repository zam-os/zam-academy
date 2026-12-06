import { findLesson, LESSONS, lessonsFor } from "../curriculum";
import type { Level, StageId, Track } from "../model/types";
import { MODEL_SCENARIOS, modelReady } from "../models";
export const STORAGE_KEY = "physik_fos11_academy_progress_v1";

/**
 * The experiments of the Versuchsnotizbuch. The Fachlehrplan of Technik names no
 * mandatory experiment in Lernbereiche 1 to 3 and makes Lernbereich 4 the
 * experimental work itself. The plan of ABU asks for a planned experiment on
 * linear motion (Lernbereich 1) and for the evaluation of a measurement series
 * on circular motion (Lernbereich 3).
 */
export interface ExperimentSlot {
  id: string;
  stage: StageId;
  title: string;
}
export const EXPERIMENT_SLOTS: ExperimentSlot[] = [
  {
    id: "bw",
    stage: "bw",
    title:
      "Geradlinige Bewegung: Messreihe zu gleichförmiger und gleichmäßig beschleunigter Bewegung",
  },
  {
    id: "dy",
    stage: "dy",
    title: "Kräfte: Reibungskraft und Hangabtriebskraft an der geneigten Ebene",
  },
  {
    id: "kb",
    stage: "kb",
    title:
      "Kreisbewegung: Radialbeschleunigung in Abhängigkeit von Winkelgeschwindigkeit und Radius",
  },
  {
    id: "en",
    stage: "en",
    title: "Energie: Wirkungsgrad einer Energieumwandlung im Alltag",
  },
  {
    id: "ex-messreihe",
    stage: "ex",
    title:
      "Experimentelles Arbeiten: Messreihe mit digitaler Messwerterfassung und Ausgleichsgerade",
  },
  {
    id: "ex-video",
    stage: "ex",
    title: "Experimentelles Arbeiten: Videoanalyse eines Bewegungsablaufs",
  },
];
/** The experiments a learner of one Ausbildungsrichtung has to document. */
export const REQUIRED_EXPERIMENTS: Record<Track, string[]> = {
  T: ["ex-messreihe", "ex-video"],
  ABU: ["bw", "kb"],
};
export interface Experiment {
  id: string;
  status: "planned" | "done";
  question: string;
  setup: string;
  data: string;
  conclusion: string;
}
export const freshExperiment = (id: string): Experiment => ({
  id,
  status: "planned",
  question: "",
  setup: "",
  data: "",
  conclusion: "",
});
export interface Progress {
  activeLessonId: string;
  level: Level;
  track: Track;
  includeExtra: boolean;
  explored: Record<string, string[]>;
  quizDone: string[];
  workshopDone: string[];
  writingDone: string[];
  drafts: Record<string, string>;
  calculationDone: Record<string, number>;
  exerciseSerial: Record<string, number>;
  experiments: Experiment[];
}
export const writingKey = (id: string, level: Level): string =>
  `${id}:${level}`;
const ids = new Set(LESSONS.map((l) => l.id));
const keys = new Set(
  LESSONS.flatMap((l) => [writingKey(l.id, 1), writingKey(l.id, 2)]),
);
const strings = (v: unknown, allowed: Set<string>): string[] =>
  Array.isArray(v)
    ? [
        ...new Set(
          v.filter((x): x is string => typeof x === "string" && allowed.has(x)),
        ),
      ]
    : [];
export function freshProgress(): Progress {
  return {
    activeLessonId: LESSONS[0].id,
    level: 1,
    track: "T",
    includeExtra: false,
    explored: {},
    quizDone: [],
    workshopDone: [],
    writingDone: [],
    drafts: {},
    calculationDone: {},
    exerciseSerial: {},
    experiments: EXPERIMENT_SLOTS.map((slot) => freshExperiment(slot.id)),
  };
}
export function parseProgress(raw: string | null): Progress {
  const base = freshProgress();
  try {
    const parsed: unknown = JSON.parse(raw ?? "null");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      return base;
    const v = parsed as Record<string, unknown>;
    const object = (x: unknown): Record<string, unknown> =>
      x && typeof x === "object" && !Array.isArray(x)
        ? (x as Record<string, unknown>)
        : {};
    const drafts: Record<string, string> = {};
    for (const [key, value] of Object.entries(object(v.drafts)))
      if (keys.has(key) && typeof value === "string")
        drafts[key] = value.slice(0, 8000);
    const explored: Record<string, string[]> = {};
    for (const lesson of LESSONS)
      if (lesson.model)
        explored[lesson.id] = strings(
          object(v.explored)[lesson.id],
          new Set(MODEL_SCENARIOS[lesson.model].map((s) => s.id)),
        );
    const counters = (input: unknown, limit: number) => {
      const output: Record<string, number> = {};
      for (const [key, value] of Object.entries(object(input)))
        if (
          keys.has(key) &&
          typeof value === "number" &&
          Number.isInteger(value) &&
          value >= 0
        )
          output[key] = Math.min(value, limit);
      return output;
    };
    const track: Track = v.track === "ABU" ? "ABU" : "T",
      includeExtra = v.includeExtra === true;
    const visible = lessonsFor(track, includeExtra);
    // A stored notebook entry keeps its slot, whatever order the slots have.
    const stored = new Map(
      (Array.isArray(v.experiments) ? v.experiments : []).map((entry) => [
        String(object(entry).id ?? ""),
        object(entry),
      ]),
    );
    const experiments = base.experiments.map((fallback) => {
      const entry = stored.get(fallback.id) ?? {};
      return {
        ...fallback,
        status:
          entry.status === "done" ? ("done" as const) : ("planned" as const),
        ...Object.fromEntries(
          ["question", "setup", "data", "conclusion"].map((key) => [
            key,
            typeof entry[key] === "string" ? entry[key].slice(0, 4000) : "",
          ]),
        ),
      };
    });
    return {
      ...base,
      track,
      includeExtra,
      activeLessonId:
        typeof v.activeLessonId === "string" &&
        visible.some((l) => l.id === v.activeLessonId)
          ? v.activeLessonId
          : visible[0].id,
      level: v.level === 2 ? 2 : 1,
      drafts,
      explored,
      experiments,
      quizDone: strings(v.quizDone, ids),
      workshopDone: strings(v.workshopDone, ids),
      writingDone: strings(v.writingDone, keys).filter(
        (key) => (drafts[key]?.trim().length ?? 0) >= 20,
      ),
      calculationDone: counters(v.calculationDone, 3),
      exerciseSerial: counters(v.exerciseSerial, 1_000_000),
    };
  } catch {
    return base;
  }
}
export function loadProgress(): Progress {
  try {
    return parseProgress(localStorage.getItem(STORAGE_KEY));
  } catch {
    return freshProgress();
  }
}
export function saveProgress(progress: Progress): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}
export function isComplete(progress: Progress, id: string): boolean {
  const lesson = findLesson(id);
  if (!lesson) return false;
  return (
    (!lesson.model || modelReady(lesson.model, progress.explored[id] ?? [])) &&
    (!lesson.calculation ||
      (progress.calculationDone[writingKey(id, 1)] ?? 0) >= 3) &&
    progress.quizDone.includes(id) &&
    progress.workshopDone.includes(id) &&
    progress.writingDone.includes(writingKey(id, 1))
  );
}
export function completion(progress: Progress) {
  const lessons = lessonsFor(progress.track).filter((l) => !l.optional),
    completed = lessons.filter((l) => isComplete(progress, l.id)).length;
  return {
    completed,
    total: lessons.length,
    percent: Math.round((100 * completed) / lessons.length),
  };
}
export const experimentDocumented = (e: Experiment): boolean =>
  e.status === "done" &&
  [e.question, e.setup, e.data, e.conclusion].every(
    (x) => x.trim().length >= 20,
  );
export const requiredExperiments = (track: Track): string[] =>
  REQUIRED_EXPERIMENTS[track];
export function experimentSummary(experiments: Experiment[], track: Track) {
  const required = requiredExperiments(track),
    covered = required.filter((id) =>
      experiments.some((e) => e.id === id && experimentDocumented(e)),
    );
  return {
    count: covered.length,
    total: required.length,
    ready: covered.length === required.length,
  };
}
