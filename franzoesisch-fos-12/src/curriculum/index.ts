import type { Course, Lesson } from "../model/types";
import { LESSON_OVERRIDES, UNITS } from "./lehrplan";
import { S1A } from "./s1a-verstehen-sprechen";
import { S1B } from "./s1b-schreiben-mitteln";
import { S2A } from "./s2a-beschreiben";
import { S2B } from "./s2b-conditionnel-verben";
import { S2C } from "./s2c-wiederholung";
import { S2D } from "./s2d-aufbaukurs";
import { S2E } from "./s2e-indirekte-rede";
import { S2F } from "./s2f-daten-mengen";
import { S2G } from "./s2g-grammatik-vertiefung";
import { S3A } from "./s3a-wortschatz";
import { S3B } from "./s3b-wendungen";
import { S4 } from "./s4-frankreich-europa";
import { S5 } from "./s5-texte-medien";
import { S6 } from "./s6-lernen";
import { S7 } from "./s7-themen";
import { S7B } from "./s7b-lebenswelt";
import { FACTORY_DEPTH } from "./factory-depth";
import { application } from "./application";
import { AHR_CASES } from "./f12-ahr";
import { WORK_CASES } from "./f12-beruf";
import { SPEAKING_CASES } from "./f12-gespraech";
import { COURSES } from "./sources";

export { ALL_EXPECTATIONS, LESSON_OVERRIDES, UNITS, UNIT_ORDER } from "./lehrplan";
export { COURSES, EDITORIAL_DATE, SOURCES, STAGES } from "./sources";

const sourceLessons = [
  ...S1A,
  ...S1B,
  ...S2A,
  ...S2B,
  ...S2C,
  ...S2D,
  ...S2E,
  ...S2F,
  ...S2G,
  ...S3A,
  ...S3B,
  ...S4,
  ...S5,
  ...S6,
  ...S7,
  ...S7B,
];

const applications = [SPEAKING_CASES[0], ...AHR_CASES, ...WORK_CASES, ...SPEAKING_CASES.slice(1)];
const applicationLessons = applications.map(application);

/** AHR and the IW Grundkurs name the same core forms, with different contexts. */
const AHR_GRAMMAR_SUPPLEMENTS = new Set([
  "frfos12-ce-qui-ce-que",
  "frfos12-ne-pas-non-plus-ne-que",
]);

const beginnerCovers: Record<string, string[]> = {
  "frfos12-umschreiben": ["1.2.1.3"],
  "frfos12-vokabelnetze": ["4.1"],
  "frfos12-sprachvergleich": ["4.3"],
  "frfos12-fehlerprotokoll": ["4.5", "4.6"],
  "frfos12-aussprache": ["1.1.12"],
  "frfos12-rechtschreibung": ["1.1.16"],
  "frfos12-aktuelle-themen": ["5.4"],
};

function additionalCoverage(lesson: Lesson, covers: string[]): string[] {
  const continued = covers.flatMap((code) => {
    // The elective omits the Aufbaukurs row on applying methods to sources.
    // The next two rows shift up, and the elective adds team planning at F-4.7.
    if (!code.startsWith("A-") || code === "A-4.5") return [];
    if (code === "A-4.6") return ["F-4.5"];
    if (code === "A-4.7") return ["F-4.6"];
    return [code.replace(/^A-/, "F-")];
  });
  const grammar = lesson.lb === 2 && !AHR_GRAMMAR_SUPPLEMENTS.has(lesson.id)
    ? covers.filter((code) => code.startsWith("G-")).map((code) => code.slice(2))
    : [];
  return [...continued, ...[...grammar, ...(beginnerCovers[lesson.id] ?? [])].map((code) => `AHR-${code}`)];
}

const foundationLessons: Lesson[] = sourceLessons
  .map((lesson) => {
    const override = LESSON_OVERRIDES[lesson.id];
    if (!override) throw new Error(`Lehrplanzuordnung fehlt: ${lesson.id}`);
    return {
      ...lesson,
      ...override,
      ...(FACTORY_DEPTH[lesson.id] ?? {}),
      covers: [...override.covers, ...additionalCoverage({ ...lesson, ...override }, override.covers)],
    };
  });

export const LESSONS: Lesson[] = [...applicationLessons, ...foundationLessons]
  .map((lesson) => {
    const unit = UNITS[lesson.unit];
    const tracks = COURSES.map(({ id }) => id).filter((id) =>
      lesson.covers.some((code) => code.startsWith(`${id}-`)),
    ) as Course[];
    return {
      ...lesson,
      tracks,
      sourceIds: tracks.map((track) => `lp-${track}`),
      lehrplan: `FOS12 LB ${unit.plan}: ${unit.title} (${tracks.join(" / ")})`,
    };
  })
  .sort((a, b) => a.lb - b.lb);

export const CORE_LESSONS = LESSONS;

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}
