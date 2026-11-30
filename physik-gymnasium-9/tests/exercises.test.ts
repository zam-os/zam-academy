import { expect, it } from "vitest";
import { findLesson } from "../src/curriculum";
import {
  createAttempt,
  revealSolution,
  skipAttempt,
  submitAnswer,
} from "../src/exercises/attempt";
import {
  checkAnswer,
  parseNumberCandidates,
  wrongAnswerHint,
} from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import type { CalculationKind } from "../src/model/types";
import {
  freshProgress,
  isComplete,
  parseProgress,
  PRACTICE_LEVELS,
  REQUIRED_CORRECT,
  writingKey,
} from "../src/storage/progress";

// Draws a = 4, b = 5, c = 3, calculated by hand from the task texts.
const samples = {
  energiegroessen: [
    [196.2, "J"],
    [20, "J"],
  ], // 4 kg lifted 5 m; 400 g thrown at 36 km/h = 10 m/s.
  energiebilanz: [
    [Math.sqrt(392.4), "m/s"],
    [Math.sqrt(1134.34), "m/s"],
  ], // Fall from 20 m; 4 m/s on a 60 m hill down to 3 m.
  arbeit: [
    [400, "J"],
    [98.1, "N"],
  ], // 80 N over 5 m; 40 kg up 1,5 m on a 6 m ramp.
  leistung: [
    [400, "W"],
    [15.45075, "s"],
  ], // 2000 J in 5 s; 700 kg lifted 9 m by 4 kW.
  treppenlauf: [
    [255.06, "W"],
    [9.33912, "s"],
  ], // 65 kg, 20 steps of 18 cm in 9 s; 70 kg, 24 steps of 17 cm at 300 W.
  ladung: [
    [120, "C"],
    [7200, "C"],
  ], // 0,5 A for 4 min; 2000 mAh.
  potential: [
    [40, "J"],
    [0.06, "A"],
  ], // 5 C at 8 V; 18 J across 6 V in 50 s.
  "drei-widerstaende": [
    [8 / 30, "A"],
    [50, "Ω"],
  ], // 8 V across 30 Ω; node at 4 V with two 50-Ω branches.
  leistungsbilanz: [
    [2, "W"],
    [0.675, "W"],
  ], // 4 V at 0,5 A; 12 V across 50 Ω + 30 Ω, power in 30 Ω.
  wirkungsgrad: [
    [12.5, "%"],
    [23.544, "W"],
  ], // 5 W light of 40 W; 3 kg lifted 2 m in 5 s at 50 %.
  energiestufen: [
    [1.2, "eV"],
    [1.9, "eV"],
  ], // Levels 2 eV and 3,2 eV; levels 1,9 eV and 2,7 eV.
  temperatur: [
    [283.15, "K"],
    [303.15, "°C"],
  ], // 10 °C; doubling the absolute temperature of 15 °C.
  gasdruck: [
    [1.6, "bar"],
    [218.75, "kN"],
  ], // 80 N on 5 cm²; 1 bar on 1,25 m by 1,75 m.
  druckaenderung: [
    [5, "bar"],
    [4.2, "bar"],
  ], // Half the volume at 2,5 bar; 3,5 bar heated from 280 K to 336 K.
  waermekapazitaet: [
    [209.5, "kJ"],
    [225.2125, "s"],
  ], // 2,5 kg water by 20 K; 1,25 kg water from 14 °C to 100 °C at 2000 W.
  "waerme-arbeit": [
    [65, "kJ"],
    [17, "kJ"],
  ], // 40 kJ work + 25 kJ heat; 40 kJ work − 23 kJ heat.
  strahlungsgleichgewicht: [
    [440, "W/m²"],
    [255, "W/m²"],
  ], // 240 + 200; half of 0,5 · 340 escapes plus 0,5 · 340.
  einsparung: [
    [14.6, "kWh"],
    [56.94, "kWh"],
  ], // 4 W for 10 h a day; (60 W − 8 W) for 3 h a day.
  ozean: [
    [838, "MJ"],
    [3.6, "cm"],
  ], // 400 m warmed by 0,5 K; 600 m warmed by 0,3 K.
  rueckkopplung: [
    [1.5, "K"],
    [195, "W/m²"],
  ], // 1 K plus half of it; 300 W/m² with 75 % instead of 10 % reflected.
  daemmung: [
    [48, "W"],
    [125, "W"],
  ], // 8 m², 10 cm, 15 K; 30 K across 0,04 K/W + 0,2 K/W.
} as const satisfies Record<
  CalculationKind,
  readonly [readonly [number, string], readonly [number, string]]
>;

it.each(Object.entries(samples))(
  "matches the independently calculated examples at both levels for %s",
  (id, expected) => {
    for (const [index, level] of PRACTICE_LEVELS.entries()) {
      const draws = [4, 5, 3];
      const task = makeExercise(
        id as CalculationKind,
        { int: () => draws.shift()! },
        level,
      );
      expect(task.unit).toBe(expected[index][1]);
      expect(task.answer).toBeCloseTo(expected[index][0], 8);
    }
  },
);

it.each([
  ["1.234,5 V", [1234.5]],
  ["−3", [-3]],
  ["1.500", [1.5, 1500]],
  ["1 200,75", [1200.75]],
  ["0,6 m/s²", [0.6]],
  ["2,,5", []],
  ["keine Zahl", []],
])("parses %s with German units and separators", (text, expected) => {
  expect(parseNumberCandidates(text)).toEqual(expected);
});

it.each([
  ["0,004", "Milliampere"],
  ["400", "100 cm"],
  ["14,4", "Tempoeinheit"],
  ["240", "Minuten"],
  ["−4", "Vorzeichen"],
  ["0,25", "geteilt"],
])("gives a targeted hint for %s when the answer is 4", (entered, hint) => {
  const task = {
    prompt: "",
    answer: 4,
    unit: "m/s",
    digits: 3,
    solutionHtml: "",
  };
  expect(wrongAnswerHint(checkAnswer(task, entered), task)).toContain(hint);
});

it("preserves serials, assisted answers and independent credit across reloads and levels", () => {
  const lesson = findLesson("hoehe-bewegung")!;
  const progress = freshProgress();
  const first = writingKey(lesson.id, 1);
  const second = writingKey(lesson.id, 2);
  const skipped = createAttempt(progress, lesson, 1);
  skipAttempt(progress, skipped);
  skipAttempt(progress, skipped);
  expect(progress.exerciseSerial[first]).toBe(1);
  expect(progress.calculationDone[first]).toBeUndefined();

  const revealed = createAttempt(progress, lesson, 1);
  revealSolution(progress, revealed);
  expect(
    submitAnswer(progress, revealed, String(revealed.task.answer)),
  ).toBeNull();
  expect(progress.exerciseSerial[first]).toBe(2);
  expect(progress.calculationDone[second]).toBeUndefined();
  const nextBeforeReload = createAttempt(progress, lesson, 1);
  const restored = parseProgress(JSON.stringify(progress));
  expect(createAttempt(restored, lesson, 1).task).toEqual(
    nextBeforeReload.task,
  );

  for (const level of PRACTICE_LEVELS) {
    for (let i = 0; i <= REQUIRED_CORRECT; i++) {
      const attempt = createAttempt(restored, lesson, level);
      expect(
        submitAnswer(restored, attempt, String(attempt.task.answer))?.status,
      ).toBe("correct");
      expect(
        submitAnswer(restored, attempt, String(attempt.task.answer)),
      ).toBeNull();
      skipAttempt(restored, attempt);
    }
    expect(restored.calculationDone[writingKey(lesson.id, level)]).toBe(
      REQUIRED_CORRECT,
    );
  }
  expect(restored.exerciseSerial[first]).toBe(2 + REQUIRED_CORRECT + 1);
  expect(restored.exerciseSerial[second]).toBe(REQUIRED_CORRECT + 1);
});

it("requires both levels for completion while preserving existing Level 1 credit", () => {
  const lesson = findLesson("hoehe-bewegung")!;
  const progress = freshProgress();
  progress.quizDone.push(lesson.id);
  progress.workshopDone.push(lesson.id);
  progress.explored[lesson.id] = ["1", "2"];
  const first = writingKey(lesson.id, 1);
  const second = writingKey(lesson.id, 2);
  progress.writingDone.push(first);
  progress.drafts[first] = "Die Höhenenergie wächst mit der Höhe.";
  progress.calculationDone[first] = REQUIRED_CORRECT;
  const restored = parseProgress(JSON.stringify(progress));
  expect(restored.calculationDone[first]).toBe(REQUIRED_CORRECT);
  expect(isComplete(restored, lesson.id)).toBe(false);
  restored.calculationDone[second] = REQUIRED_CORRECT;
  expect(isComplete(restored, lesson.id)).toBe(false);
  restored.writingDone.push(second);
  expect(isComplete(restored, lesson.id)).toBe(true);
});
