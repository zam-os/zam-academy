import type { Lesson, Plan, StageId, Track } from "../model/types";
import ef from "./lessons-ef.json";
import ew from "./lessons-ew.json";
import qa from "./lessons-qa.json";
import kp from "./lessons-kp.json";
import { areaFor, SOURCES, STAGES, TRACK_STAGES } from "./sources";

export {
  areaFor,
  CURRICULUM_URLS,
  curriculumUrl,
  DEFAULT_PLAN,
  lbOf,
  PLAN_AREAS,
  planLabel,
  planShortLabel,
  planValidity,
  PLANS,
  SOURCES,
  STAGES,
  TRACKS,
  TRACK_STAGES,
  trackLabel,
} from "./sources";

/** One file per Etappe, in the order of the stages. */
export const LESSONS = [...ef, ...ew, ...qa, ...kp] as Lesson[];
export const CORE_LESSONS = LESSONS.filter((lesson) => !lesson.optional);
export const findLesson = (id: string) =>
  LESSONS.find((lesson) => lesson.id === id);
export const stageById = (id: StageId) =>
  STAGES.find((stage) => stage.id === id)!;
/** The stage of a lesson in the Ausbildungsrichtung, or nothing when it has none there. */
export const stageOf = (lesson: Lesson, track: Track = "T"): StageId | undefined =>
  lesson.stages[track];
/** The first stage a lesson belongs to, for a lesson opened from a card. */
export const anyStageOf = (lesson: Lesson): StageId =>
  lesson.stages.T!;
/** Whether the lesson belongs to the selected curriculum plan. */
export const lessonInPlan = (lesson: Lesson, plan: Plan): boolean =>
  !lesson.plans || lesson.plans.includes(plan);
/** The lessons of one plan in the order of its Lernbereiche. */
export const lessonsFor = (plan: Plan, extra = false) => {
  const order = new Map(
    TRACK_STAGES.T.map((entry, i) => [entry.stage, i]),
  );
  return LESSONS.filter(
    (lesson) =>
      lesson.stages.T !== undefined &&
      lessonInPlan(lesson, plan) &&
      (!lesson.optional || extra),
  ).sort(
    (a, b) =>
      order.get(a.stages.T!)! - order.get(b.stages.T!)!,
  );
};
/** Full LB title of a lesson for the selected plan. */
export const periodFor = (lesson: Lesson, plan: Plan): string => {
  const stage = lesson.stages.T!;
  return `Ph13 LB ${areaFor(plan, stage).lb} (T) · ${areaFor(plan, stage).title}`;
};
/** Sources a lesson shows for the selected plan. */
export const sourcesForLesson = (lesson: Lesson, plan: Plan) =>
  lesson.sourceIds
    .map((id) => SOURCES.find((source) => source.id === id))
    .filter(
      (source): source is (typeof SOURCES)[number] =>
        source !== undefined && (!source.plan || source.plan === plan),
    );
/** All sources used by the lessons of a plan, for the reference page. */
export const sourcesForPlan = (plan: Plan) => {
  const used = new Set(lessonsFor(plan, true).flatMap((lesson) => lesson.sourceIds));
  return SOURCES.filter(
    (source) =>
      used.has(source.id) && (!source.plan || source.plan === plan),
  );
};
