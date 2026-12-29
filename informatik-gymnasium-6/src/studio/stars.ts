// One place for what earns each of the three stars of a lesson:
// 1. Werkstatt (all 3 lab goals), 2. Aufgaben (quick check + 3 required tasks),
// 3. Bonus (both voluntary bonus tasks — never required to complete a lesson).
import type { DifficultyLevel, Lesson } from "../model/types";
import type { Progress } from "../storage/progress";

export const BONUS_TASKS = 2;

export const placeKey = (
  lesson: string,
  level: DifficultyLevel,
  place: number,
): string => `${lesson}:${level}:${place}`;

/** Page 0 is the quick check, 1..required are tasks, the rest are bonus. */
export const practicePages = (lesson: Lesson): number[] =>
  Array.from(
    { length: 1 + lesson.requiredCorrect + BONUS_TASKS },
    (_, i) => i,
  );

export const requiredPages = (lesson: Lesson): number[] =>
  Array.from({ length: 1 + lesson.requiredCorrect }, (_, i) => i);

export const bonusPages = (lesson: Lesson): number[] =>
  Array.from(
    { length: BONUS_TASKS },
    (_, i) => 1 + lesson.requiredCorrect + i,
  );

export const isBonus = (lesson: Lesson, page: number): boolean =>
  page > lesson.requiredCorrect;

export const placeOf = (
  lesson: Lesson,
  page: number,
): { level: DifficultyLevel; place: number } =>
  isBonus(lesson, page)
    ? { level: 2, place: page - lesson.requiredCorrect }
    : { level: 1, place: page };

/** How many of the three workshop goals have been reached. */
export const goalsReached = (progress: Progress, lesson: Lesson): number => {
  const reached = progress.labGoals[lesson.id] ?? [];
  return lesson.lab.goals.filter((g) => reached.includes(g.id)).length;
};

export const goalReached = (
  progress: Progress,
  lesson: Lesson,
  index: number,
): boolean =>
  (progress.labGoals[lesson.id] ?? []).includes(
    lesson.lab.goals[index]?.id ?? "",
  );

export const pageSolved = (
  progress: Progress,
  lesson: Lesson,
  page: number,
): boolean => {
  if (page === 0) return progress.quizDone.includes(lesson.id);
  const { level, place } = placeOf(lesson, page);
  return progress.places.includes(placeKey(lesson.id, level, place));
};

const levelDone = (
  progress: Progress,
  lesson: Lesson,
  level: DifficultyLevel,
): boolean =>
  Array.from({ length: lesson.requiredCorrect }, (_, i) =>
    placeKey(lesson.id, level, i + 1),
  ).every((key) => progress.places.includes(key));

/**
 * Quick check and all required tasks — or all three tasks of a finished
 * former level 2 from version 0.0 (place 3 comes only from migrated v0.0).
 */
export const tasksSolved = (progress: Progress, lesson: Lesson): boolean =>
  (progress.quizDone.includes(lesson.id) && levelDone(progress, lesson, 1)) ||
  levelDone(progress, lesson, 2);

export const bonusSolved = (progress: Progress, lesson: Lesson): boolean =>
  bonusPages(lesson).every((page) => pageSolved(progress, lesson, page));

export const starsOf = (
  progress: Progress,
  lesson: Lesson,
): [boolean, boolean, boolean] => [
  goalsReached(progress, lesson) === lesson.lab.goals.length,
  tasksSolved(progress, lesson),
  bonusSolved(progress, lesson),
];

export const studioDone = (progress: Progress, lesson: Lesson): boolean => {
  const [workshop, tasks] = starsOf(progress, lesson);
  return workshop && tasks;
};
