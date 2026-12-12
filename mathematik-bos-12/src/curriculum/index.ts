import type { Lesson, Stage, Track } from "../model/types";
import { STAGE_DIFFERENTIAL } from "./stage-1-differential";
import { STAGE_INTEGRAL } from "./stage-2-integral";
import { STAGE_EXPONENTIAL } from "./stage-3-exponential";
import { STAGE_COMPOSITE_EXPONENTIAL } from "./stage-4-composite-exponential";
import { STAGE_SPACE } from "./stage-5-space";
import { STAGE_BERNOULLI } from "./stage-6-bernoulli";
import { STAGE_RANDOM_VARIABLES } from "./stage-7-random-variables";
import { STAGE_HYPOTHESIS } from "./stage-8-hypothesis";

import { AREA_BETWEEN, COMPOSED_INTEGRAL, COMPOSITE, DERIVATIVE_START, EXPONENTIAL_INTEGRAL, POLYNOMIALS } from "./bos-analysis";
import { PRODUCTS, TRACES, VECTORS } from "./bos-geometry";
import { ADVANCED_CHANCE, COMBINATORICS, EXPERIMENTS, LEFT_TEST, PROBABILITY } from "./bos-probability";
import { scenarios, type Scenario } from "./scenario";

const COMMON: Track[] = ["T", "NT"];
const TECH: Track[] = ["T"];
const NONTECH: Track[] = ["NT"];

function stage(
  stageNumber: number, lb: number, tracks: Track[], info: Pick<Stage, "id" | "title" | "subtitle" | "icon" | "accent">,
  lessons: Lesson[] = [], before: Scenario[] = [], after: Scenario[] = [], onlyTech: Scenario[] = [],
): Stage {
  const result: Stage = {
    ...info,
    stageNumber,
    badgeTitle: info.title,
    lehrplanLabel: tracks.map(track => `M12 LB ${lb} (${track})`).join(" · "),
    lessons: [],
  };
  result.lessons = [
    ...scenarios(result, lb, tracks, before), ...lessons, ...scenarios(result, lb, tracks, after),
    ...scenarios(result, lb, TECH, onlyTech),
  ].map((lesson, i) => ({
    ...lesson, stageId: result.id, stepNumber: i + 1,
    lehrplan: lesson.tracks.map(track => `M12 LB ${lb} (${track})`).join(" · "),
  }));
  return result;
}

/** Analysis is shared. The two LehrplanPLUS paths diverge at Lernbereich 6. */
export const STAGES: Stage[] = [
  stage(1, 1, COMMON, { id: "polynome", title: "Ganzrationale Funktionen", subtitle: "Von den Koeffizienten zur Kurve", icon: "∿", accent: "#3454b4" }, [], POLYNOMIALS),
  stage(2, 2, COMMON, { ...STAGE_DIFFERENTIAL, id: "differenzial", accent: "#166775", title: "Differenzialrechnung" }, STAGE_DIFFERENTIAL.lessons, DERIVATIVE_START),
  stage(3, 3, COMMON, { ...STAGE_EXPONENTIAL, id: "exponential", accent: "#7a3a99" }, STAGE_EXPONENTIAL.lessons.filter(({ id }) => !id.startsWith("e8-"))),
  stage(4, 4, COMMON, { ...STAGE_COMPOSITE_EXPONENTIAL, id: "kurvendiskussion-exponential", accent: "#9b4524" },
    STAGE_COMPOSITE_EXPONENTIAL.lessons.filter(({ id }) => !/^k[15]-/.test(id)).map(lesson => ({ ...lesson, tracks: COMMON })), [], [], COMPOSITE,
  ),
  stage(5, 5, COMMON, { ...STAGE_INTEGRAL, id: "integral", accent: "#287347" },
    STAGE_INTEGRAL.lessons.filter(({ id }) => /^i[1245]-/.test(id)), [], [...AREA_BETWEEN, ...EXPONENTIAL_INTEGRAL], COMPOSED_INTEGRAL),
  stage(6, 6, TECH, { id: "vektoren", title: "Vektoren und Gleichungssysteme", subtitle: "Kräfte, Basen und Gauß-Verfahren", icon: "↗", accent: "#3d689c" }, [], VECTORS),
  stage(7, 7, TECH, { id: "vektorprodukte", title: "Produkte von Vektoren", subtitle: "Winkel, Flächen und Volumen", icon: "×", accent: "#8a3964" }, [], PRODUCTS),
  stage(8, 8, TECH, { ...STAGE_SPACE, id: "raumgeometrie", accent: "#35534b" }, STAGE_SPACE.lessons, [], TRACES),
  stage(9, 6, NONTECH, { id: "zufall", title: "Zufallsexperiment und Ereignis", subtitle: "Ergebnismengen, Urnen und Venn-Diagramme", icon: "◇", accent: "#88462e" }, [], EXPERIMENTS),
  stage(10, 7, NONTECH, { id: "wahrscheinlichkeit", title: "Häufigkeit und Wahrscheinlichkeit", subtitle: "Vierfeldertafeln, Pfade und Unabhängigkeit", icon: "⅔", accent: "#2b6f63" }, [], PROBABILITY),
  stage(11, 8, NONTECH, { id: "kombinatorik", title: "Grundlagen der Kombinatorik", subtitle: "Anordnungen und Auswahlen zählen", icon: "!", accent: "#584898" }, [], COMBINATORICS),
  stage(12, 9, NONTECH, { ...STAGE_BERNOULLI, id: "bernoulli", accent: "#9a3e48" }, STAGE_BERNOULLI.lessons),
  stage(13, 10, NONTECH, { ...STAGE_RANDOM_VARIABLES, id: "zufallsgroessen", accent: "#426727" }, STAGE_RANDOM_VARIABLES.lessons, [], ADVANCED_CHANCE),
  stage(14, 11, NONTECH, { ...STAGE_HYPOTHESIS, id: "hypothesentests", accent: "#555080" }, STAGE_HYPOTHESIS.lessons, [], LEFT_TEST),
];

export const ALL_LESSONS: Lesson[] = STAGES.flatMap((stage) => stage.lessons);

export function findLessonById(
  id: string,
): { stage: Stage; lesson: Lesson } | undefined {
  for (const stage of STAGES) {
    const lesson = stage.lessons.find((l) => l.id === id);
    if (lesson) return { stage, lesson };
  }
  return undefined;
}

export function findStageById(id: string): Stage | undefined {
  return STAGES.find((stage) => stage.id === id);
}

/** Lessons a learner of the given Ausbildungsrichtung needs; "alle" keeps every lesson. */
export function lessonsForTrack(track: Track | "alle"): Lesson[] {
  if (track === "alle") return ALL_LESSONS;
  return ALL_LESSONS.filter((lesson) => lesson.tracks.includes(track));
}

/**
 * The lesson after `id` in the given Ausbildungsrichtung; "alle" walks every
 * lesson. A lesson of the other Ausbildungsrichtung (a card link may open
 * one) continues with the next lesson that belongs to the chosen one.
 */
export function nextLesson(id: string, track: Track | "alle" = "alle"): Lesson | undefined {
  const at = ALL_LESSONS.findIndex((lesson) => lesson.id === id);
  if (at < 0) return undefined;
  return lessonsForTrack(track).find((lesson) => ALL_LESSONS.indexOf(lesson) > at);
}

/** The lesson before `id` in the given Ausbildungsrichtung; "alle" walks every lesson. */
export function previousLesson(id: string, track: Track | "alle" = "alle"): Lesson | undefined {
  const at = ALL_LESSONS.findIndex((lesson) => lesson.id === id);
  if (at < 0) return undefined;
  const before = lessonsForTrack(track).filter((lesson) => ALL_LESSONS.indexOf(lesson) < at);
  return before[before.length - 1];
}
