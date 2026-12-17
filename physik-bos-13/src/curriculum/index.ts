import type { Lesson, Plan, StageId } from "../model/types";
import ef from "./lessons-ef.json";
import ew from "./lessons-ew.json";
import kp from "./lessons-kp.json";
import ms from "./lessons-ms.json";
import mw from "./lessons-mw.json";
import qa from "./lessons-qa.json";
import { areaFor, PLAN_AREAS, SOURCES, STAGES, trackOf } from "./sources";

export {
  areaFor,
  CURRICULUM_URLS,
  curriculumUrl,
  DEFAULT_PLAN,
  isPlan,
  PLAN_AREAS,
  planLabel,
  planShortLabel,
  planSubject,
  planValidity,
  PLANS,
  SOURCES,
  STAGES,
  trackOf,
} from "./sources";

/** One file per stage, in the order of the stages. */
export const LESSONS = [...ef, ...ew, ...qa, ...ms, ...mw, ...kp] as Lesson[];
export const findLesson = (id: string) =>
  LESSONS.find((lesson) => lesson.id === id);
export const stageById = (id: StageId) =>
  STAGES.find((stage) => stage.id === id)!;
/** Whether the lesson belongs to the selected Fachlehrplan. */
export const lessonInPlan = (lesson: Lesson, plan: Plan): boolean =>
  lesson.plans.includes(plan);
/** The lessons of one Fachlehrplan in the order of its Lernbereiche. */
export const lessonsFor = (plan: Plan): Lesson[] =>
  PLAN_AREAS[plan].flatMap(({ stage }) =>
    LESSONS.filter(
      (lesson) => lesson.stage === stage && lessonInPlan(lesson, plan),
    ),
  );
/** The Lehrplan label of a lesson, e.g. "Ph13 LB 1 (T) · Geladene Teilchen …". */
export const periodFor = (lesson: Lesson, plan: Plan): string => {
  const { lb, title } = areaFor(plan, lesson.stage)!;
  return `Ph13 LB ${lb} (${trackOf(plan)}) · ${title}`;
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
  const used = new Set(lessonsFor(plan).flatMap((lesson) => lesson.sourceIds));
  return SOURCES.filter(
    (source) =>
      used.has(source.id) && (!source.plan || source.plan === plan),
  );
};
