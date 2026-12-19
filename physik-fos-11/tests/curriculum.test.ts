import { describe, expect, it } from "vitest";
import coverageData from "../coverage.json";
import {
  CORE_LESSONS,
  CURRICULUM_URLS,
  findLesson,
  lbOf,
  LESSONS,
  lessonsFor,
  SOURCES,
  STAGES,
  TRACK_STAGES,
  TRACKS,
  trackLabel,
} from "../src/curriculum";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import type { CalculationKind, ModelKind, Track } from "../src/model/types";
import { MODEL_SCENARIOS, PARAMS } from "../src/models";
import {
  completion,
  EXPERIMENT_SLOTS,
  experimentSummary,
  freshExperiment,
  freshProgress,
  isComplete,
  parseProgress,
  REQUIRED_EXPERIMENTS,
  writingKey,
} from "../src/storage/progress";
import { canAcceptSelfAssessment, checkWorkshop, initialOrder } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

/** The published scope: every lesson and the Ausbildungsrichtungen that have it. */
const LESSON_TRACKS: Record<string, Track[]> = {
  "bw-stroboskop": ["T", "ABU"],
  "bw-gleichfoermig": ["T", "ABU"],
  "bw-beschleunigt": ["T", "ABU"],
  "bw-diagramme": ["T", "ABU"],
  "bw-nicht-konstant": ["T"],
  "bw-verkehr": ["T", "ABU"],
  "bw-freier-fall": ["T", "ABU"],
  "bw-wurf": ["T"],
  "bw-versuch": ["ABU"],
  "dy-traegheit": ["T", "ABU"],
  "dy-newton2": ["T", "ABU"],
  "dy-kraefteplan": ["T", "ABU"],
  "dy-reibung": ["T", "ABU"],
  "dy-ebene": ["T", "ABU"],
  "dy-impuls": ["T"],
  "dy-stoss2d": ["T"],
  "dy-knautschzone": ["ABU"],
  "en-energieformen": ["T", "ABU"],
  "en-arbeit": ["T", "ABU"],
  "en-flaeche": ["T", "ABU"],
  "en-erhaltung": ["T", "ABU"],
  "en-kombi": ["T"],
  "en-leistung": ["ABU"],
  "en-wirkungsgrad": ["ABU"],
  "en-effizienz": ["ABU"],
  "kb-groessen": ["ABU"],
  "kb-zentripetal": ["ABU"],
  "kb-messreihe": ["ABU"],
  "kb-kurve": ["ABU"],
  "kb-schutz": ["ABU"],
  "ex-messreihen": ["T"],
  "ex-versuche": ["T"],
  "ex-aufbau": ["T"],
  "ex-digital": ["T"],
  "ex-protokoll": ["T"],
  "ex-hypothesen": ["T"],
  "ex-video": ["T"],
};
/** The Lehrplan-Kennung of every lesson: the Lernbereich of each Ausbildungsrichtung that has it. */
const PERIODS: Record<string, string> = {
  "bw-stroboskop": "Ph11 LB 1 (T) · Ph11 LB 1 (ABU): Bewegung",
  "bw-gleichfoermig": "Ph11 LB 1 (T) · Ph11 LB 1 (ABU): Bewegung",
  "bw-beschleunigt": "Ph11 LB 1 (T) · Ph11 LB 1 (ABU): Bewegung",
  "bw-diagramme": "Ph11 LB 1 (T) · Ph11 LB 1 (ABU): Bewegung",
  "bw-nicht-konstant": "Ph11 LB 1 (T): Beschreibung von Bewegungen",
  "bw-verkehr": "Ph11 LB 1 (T) · Ph11 LB 1 (ABU): Bewegung",
  "bw-freier-fall": "Ph11 LB 1 (T) · Ph11 LB 1 (ABU): Bewegung",
  "bw-wurf": "Ph11 LB 1 (T): Beschreibung von Bewegungen",
  "bw-versuch": "Ph11 LB 1 (ABU): Geradlinige Bewegung",
  "dy-traegheit": "Ph11 LB 2 (T) · Ph11 LB 2 (ABU): Dynamik, Newton'sche Gesetze",
  "dy-newton2": "Ph11 LB 2 (T) · Ph11 LB 2 (ABU): Dynamik, Newton'sche Gesetze",
  "dy-kraefteplan": "Ph11 LB 2 (T) · Ph11 LB 2 (ABU): Dynamik, Newton'sche Gesetze",
  "dy-reibung": "Ph11 LB 2 (T) · Ph11 LB 2 (ABU): Dynamik, Newton'sche Gesetze",
  "dy-ebene": "Ph11 LB 2 (T) · Ph11 LB 2 (ABU): Dynamik, Newton'sche Gesetze",
  "dy-impuls": "Ph11 LB 2 (T): Dynamik, Newton'sche Gesetze",
  "dy-stoss2d": "Ph11 LB 2 (T): Dynamik, Newton'sche Gesetze",
  "dy-knautschzone": "Ph11 LB 2 (ABU): Dynamik, Newton'sche Gesetze",
  "en-energieformen": "Ph11 LB 3 (T) · Ph11 LB 4 (ABU): Energie und Arbeit",
  "en-arbeit": "Ph11 LB 3 (T) · Ph11 LB 4 (ABU): Energie und Arbeit",
  "en-flaeche": "Ph11 LB 3 (T) · Ph11 LB 4 (ABU): Energie und Arbeit",
  "en-erhaltung": "Ph11 LB 3 (T) · Ph11 LB 4 (ABU): Energie und Arbeit",
  "en-kombi": "Ph11 LB 3 (T): Energie und Arbeit",
  "en-leistung": "Ph11 LB 4 (ABU): Energie, Arbeit und Leistung",
  "en-wirkungsgrad": "Ph11 LB 4 (ABU): Energie, Arbeit und Leistung",
  "en-effizienz": "Ph11 LB 4 (ABU): Energie, Arbeit und Leistung",
  "kb-groessen": "Ph11 LB 3 (ABU): Kreisbewegung",
  "kb-zentripetal": "Ph11 LB 3 (ABU): Kreisbewegung",
  "kb-messreihe": "Ph11 LB 3 (ABU): Kreisbewegung",
  "kb-kurve": "Ph11 LB 3 (ABU): Kreisbewegung",
  "kb-schutz": "Ph11 LB 3 (ABU): Kreisbewegung",
  "ex-messreihen": "Ph11 LB 4 (T): Experimentelles Arbeiten",
  "ex-versuche": "Ph11 LB 4 (T): Experimentelles Arbeiten",
  "ex-aufbau": "Ph11 LB 4 (T): Experimentelles Arbeiten",
  "ex-digital": "Ph11 LB 4 (T): Experimentelles Arbeiten",
  "ex-protokoll": "Ph11 LB 4 (T): Experimentelles Arbeiten",
  "ex-hypothesen": "Ph11 LB 4 (T): Experimentelles Arbeiten",
  "ex-video": "Ph11 LB 4 (T): Experimentelles Arbeiten",
};
/** The path of Technik: Bewegung, Dynamik, Energie, experimentelles Arbeiten. */
const T_PATH = [
  "bw-stroboskop",
  "bw-gleichfoermig",
  "bw-beschleunigt",
  "bw-diagramme",
  "bw-nicht-konstant",
  "bw-verkehr",
  "bw-freier-fall",
  "bw-wurf",
  "dy-traegheit",
  "dy-newton2",
  "dy-kraefteplan",
  "dy-reibung",
  "dy-ebene",
  "dy-impuls",
  "dy-stoss2d",
  "en-energieformen",
  "en-arbeit",
  "en-flaeche",
  "en-erhaltung",
  "en-kombi",
  "ex-messreihen",
  "ex-versuche",
  "ex-aufbau",
  "ex-digital",
  "ex-protokoll",
  "ex-hypothesen",
  "ex-video",
];
/** The path of ABU: Bewegung, Dynamik, Kreisbewegung, Energie. */
const ABU_PATH = [
  "bw-stroboskop",
  "bw-gleichfoermig",
  "bw-beschleunigt",
  "bw-diagramme",
  "bw-verkehr",
  "bw-freier-fall",
  "bw-versuch",
  "dy-traegheit",
  "dy-newton2",
  "dy-kraefteplan",
  "dy-reibung",
  "dy-ebene",
  "dy-knautschzone",
  "kb-groessen",
  "kb-zentripetal",
  "kb-messreihe",
  "kb-kurve",
  "kb-schutz",
  "en-energieformen",
  "en-arbeit",
  "en-flaeche",
  "en-erhaltung",
  "en-leistung",
  "en-wirkungsgrad",
  "en-effizienz",
];
/** Every model of the package; one lesson each. */
const MODEL_KINDS: ModelKind[] = [
  "strobo",
  "gleichfoermig",
  "beschleunigt",
  "diagramm",
  "sprint",
  "begegnung",
  "fall",
  "wurf",
  "proportional",
  "aufzug",
  "kraefteplan",
  "reibung",
  "ebene",
  "stoss",
  "stoss2d",
  "knautsch",
  "energieformen",
  "arbeit",
  "xf",
  "energiebilanz",
  "looping",
  "leistung",
  "wirkungsgrad",
  "circular",
  "centripetal",
  "centriexp",
  "curve",
  "drehzahl",
  "ausgleich",
  "messgeraet",
  "unsicherheit",
  "regression",
  "videoanalyse",
];
/** Every kind of calculation task; one lesson each. */
const CALCULATION_KINDS: CalculationKind[] = MODEL_KINDS.filter(
  (kind): kind is CalculationKind => kind !== "stoss2d",
);

interface CoverageRow {
  track: string;
  lb: number;
  competence: string;
  lessons: string[];
  status: string;
  evidence: string;
}
interface Coverage {
  school_type: string;
  grade: number;
  subject: string;
  curriculum: Record<string, string>;
  curriculum_sha256: Record<string, string>;
  core_lessons: number;
  optional_lessons: string[];
  rows: CoverageRow[];
}
const coverage = coverageData as unknown as Coverage;

describe("Lernpfad und Lehrplan", () => {
  it("pins every lesson, its Ausbildungsrichtungen and the order of both paths", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(Object.keys(LESSON_TRACKS));
    expect(LESSONS).toHaveLength(37);
    expect(CORE_LESSONS).toHaveLength(37);
    for (const lesson of LESSONS)
      expect(Object.keys(lesson.stages).sort(), lesson.id).toEqual(
        [...LESSON_TRACKS[lesson.id]!].sort(),
      );
    expect(lessonsFor("T").map((lesson) => lesson.id)).toEqual(T_PATH);
    expect(lessonsFor("ABU").map((lesson) => lesson.id)).toEqual(ABU_PATH);
    expect(lessonsFor("T")).toHaveLength(27);
    expect(lessonsFor("ABU")).toHaveLength(25);
  });
  it("gives every Etappe of every Ausbildungsrichtung lessons", () => {
    expect(TRACK_STAGES.T.map((entry) => entry.stage)).toEqual([
      "bw",
      "dy",
      "en",
      "ex",
    ]);
    expect(TRACK_STAGES.ABU.map((entry) => entry.stage)).toEqual([
      "bw",
      "dy",
      "kb",
      "en",
    ]);
    for (const track of TRACKS) {
      expect(TRACK_STAGES[track].map((entry) => entry.lb)).toEqual([1, 2, 3, 4]);
      for (const { stage } of TRACK_STAGES[track]) {
        const lessons = LESSONS.filter((lesson) => lesson.stages[track] === stage);
        expect(lessons.length, `${track} ${stage}`).toBeGreaterThan(0);
        expect(STAGES.some((entry) => entry.id === stage)).toBe(true);
      }
    }
    // No Etappe exists without a Ausbildungsrichtung that reaches it.
    for (const stage of STAGES)
      expect(
        TRACKS.some((track) =>
          TRACK_STAGES[track].some((entry) => entry.stage === stage.id),
        ),
        stage.id,
      ).toBe(true);
  });
  it("keeps the two Fachlehrpläne apart and names every source", () => {
    expect(CURRICULUM_URLS.T).toMatch(/fos\/11\/physik\/t_gueltig_ab_26_27$/);
    expect(CURRICULUM_URLS.ABU).toMatch(/fos\/11\/physik\/abu$/);
    expect(CURRICULUM_URLS.T).not.toBe(CURRICULUM_URLS.ABU);
    expect(trackLabel("T")).toBe("Technik");
    expect(trackLabel("ABU")).toContain("Agrarwirtschaft");
    expect(SOURCES.find((source) => source.id === "lp-t")?.url).toBe(
      CURRICULUM_URLS.T,
    );
    expect(SOURCES.find((source) => source.id === "lp-abu")?.url).toBe(
      CURRICULUM_URLS.ABU,
    );
    expect(new Set(SOURCES.map((source) => source.id)).size).toBe(
      SOURCES.length,
    );
    for (const source of SOURCES) {
      expect(source.url, source.id).toMatch(/^https:\/\//);
      expect(source.label.length, source.id).toBeGreaterThan(10);
    }
  });
  it("covers every competence expectation with lessons of that Ausbildungsrichtung", () => {
    expect(coverage.rows).toHaveLength(33);
    expect(coverage.core_lessons).toBe(LESSONS.length);
    expect(coverage.optional_lessons).toEqual([]);
    expect([coverage.school_type, coverage.grade, coverage.subject]).toEqual([
      "fos",
      11,
      "physik",
    ]);
    for (const track of TRACKS) {
      expect(coverage.curriculum[track]).toBe(CURRICULUM_URLS[track]);
      expect(coverage.curriculum_sha256[track]).toMatch(/^[0-9a-f]{64}$/);
    }
    const used = new Set<string>();
    for (const row of coverage.rows) {
      const track = row.track as Track;
      expect(TRACKS, row.competence).toContain(track);
      expect(row.competence.length).toBeGreaterThan(60);
      expect(row.evidence.length).toBeGreaterThan(40);
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        const lesson = findLesson(id);
        expect(lesson, id).toBeDefined();
        const stage = lesson!.stages[track];
        expect(stage, `${id} in ${track}`).toBeDefined();
        expect(lbOf(track, stage!), `${id} in ${track}`).toBe(row.lb);
        used.add(id);
      }
    }
    expect([...used].sort()).toEqual(LESSONS.map((lesson) => lesson.id).sort());
  });
});

describe("Lektionen", () => {
  for (const lesson of LESSONS)
    it(`${lesson.id}: Erklärung, Beispiel, Formeln, Schnellcheck, Werkstatt und zwei Schreibaufgaben`, () => {
      const tracks = Object.keys(lesson.stages) as Track[];
      // The label names the Lernbereich of every Ausbildungsrichtung that has the lesson.
      const segments = [...lesson.period.matchAll(/Ph11 LB (\d) \((T|ABU)\)/g)];
      expect(segments).toHaveLength(tracks.length);
      expect(segments.map((match) => match[2]).sort()).toEqual([...tracks].sort());
      for (const [, lb, track] of segments)
        expect(Number(lb), lesson.period).toBe(
          lbOf(track as Track, lesson.stages[track as Track]!),
        );
      expect(lesson.period).toMatch(/^Ph11 LB \d \((T|ABU)\)( · Ph11 LB \d \((T|ABU)\))?: .+$/);
      expect(lesson.period).toBe(PERIODS[lesson.id]);

      expect(lesson.intro.length).toBeGreaterThan(30);
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
      for (const paragraph of lesson.paragraphs) {
        expect(paragraph.length).toBeGreaterThan(120);
        // The JSON shell escapes its text: plain text only.
        expect(paragraph).not.toMatch(/<[a-z/]/i);
      }
      expect(
        lesson.paragraphs.filter((paragraph) => paragraph.startsWith("Beispiel: ")),
      ).toHaveLength(1);
      expect(lesson.takeaway.length).toBeGreaterThan(40);
      expect(lesson.formulas?.length).toBeGreaterThanOrEqual(2);

      expect(lesson.quiz.wrong).toHaveLength(2);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.quiz.question.trim().endsWith("?")).toBe(true);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(40);

      for (const track of TRACKS) {
        const id = track === "T" ? "lp-t" : "lp-abu";
        if (tracks.includes(track)) expect(lesson.sourceIds).toContain(id);
        else expect(lesson.sourceIds).not.toContain(id);
      }
      for (const source of lesson.sourceIds)
        expect(SOURCES.some((entry) => entry.id === source), source).toBe(true);
      expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(2);
      expect(lesson.sourceIds.length).toBeLessThanOrEqual(5);

      const work = lesson.workshop,
        solution =
          work.kind === "timeline"
            ? work.entries.map((_, index) => index)
            : work.entries.map((entry) => entry.target);
      expect(work.entries.length).toBeGreaterThanOrEqual(4);
      expect(work.entries.length).toBeLessThanOrEqual(6);
      expect(work.instruction.length).toBeGreaterThan(20);
      expect(work.conclusion.length).toBeGreaterThan(20);
      expect(checkWorkshop(work, solution).every(Boolean)).toBe(true);
      expect(checkWorkshop(work, []).some(Boolean)).toBe(false);
      if (work.kind === "timeline") {
        expect(work.entries.map((entry) => entry.target)).toEqual(solution);
        expect(initialOrder(work, lesson.id)).not.toEqual(solution);
        expect(
          checkWorkshop(
            work,
            work.entries.map(() => 0),
          ).some(Boolean),
        ).toBe(false);
      } else {
        expect(work.categories.length).toBeGreaterThanOrEqual(2);
        expect(work.categories.length).toBeLessThanOrEqual(4);
        // Every category is used, so no pile stays empty.
        expect(new Set(work.entries.map((entry) => entry.target)).size).toBe(
          work.categories.length,
        );
        for (const entry of work.entries)
          expect(entry.target).toBeLessThan(work.categories.length);
      }
      for (const entry of work.entries)
        expect(entry.feedback.length, entry.text).toBeGreaterThan(20);

      for (const level of [1, 2] as const) {
        const task = lesson.tasks[level];
        expect(task.prompt.length).toBeGreaterThan(60);
        expect(task.model.length).toBeGreaterThan(120);
        expect(task.criteria).toHaveLength(3);
        expect(task.hints).toHaveLength(2);
      }
      expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);

      // German learner text: decimal comma, real minus, "·" for products.
      const text = JSON.stringify({ ...lesson, period: "" });
      expect(text).not.toMatch(/\d\.\d/);
      expect(text).not.toMatch(/\d \* \d|\d x \d/);
      expect(text).not.toMatch(/ - \d/);
      expect(text).not.toMatch(/<[a-z/]/i);
    });
});

describe("Modelle und Rechenaufgaben", () => {
  it("gives every model and every kind of calculation to exactly one lesson", () => {
    const models = LESSONS.filter((lesson) => lesson.model).map(
      (lesson) => lesson.model!,
    );
    const calculations = LESSONS.filter((lesson) => lesson.calculation).map(
      (lesson) => lesson.calculation!,
    );
    expect(new Set(models).size).toBe(models.length);
    expect(new Set(calculations).size).toBe(calculations.length);
    expect([...models].sort()).toEqual([...MODEL_KINDS].sort());
    expect([...calculations].sort()).toEqual([...CALCULATION_KINDS].sort());
    expect(Object.keys(PARAMS).sort()).toEqual([...MODEL_KINDS].sort());
    expect(Object.keys(MODEL_SCENARIOS).sort()).toEqual([...MODEL_KINDS].sort());
    expect(CALCULATION_KINDS).toHaveLength(32);
    // The two-dimensional collision is the one model lab without a calculation.
    expect(
      LESSONS.filter((lesson) => lesson.model && !lesson.calculation).map(
        (lesson) => lesson.model,
      ),
    ).toEqual(["stoss2d"]);
    for (const lesson of LESSONS)
      if (lesson.calculation) {
        const task = makeExercise(lesson.calculation, createRng(1), 1);
        expect(Number.isFinite(task.answer), lesson.id).toBe(true);
      }
  });
});

describe("Fortschritt", () => {
  it("starts with nothing reached and counts the lessons of the chosen Ausbildungsrichtung", () => {
    const progress = freshProgress();
    expect(progress.track).toBe("T");
    expect(progress.activeLessonId).toBe(lessonsFor("T")[0]!.id);
    expect(progress.experiments.map((entry) => entry.id)).toEqual(
      EXPERIMENT_SLOTS.map((slot) => slot.id),
    );
    for (const lesson of LESSONS)
      expect(isComplete(progress, lesson.id), lesson.id).toBe(false);
    expect(completion(progress)).toEqual({
      completed: 0,
      total: 27,
      percent: 0,
    });
    progress.track = "ABU";
    expect(completion(progress).total).toBe(25);
  });
  it("requires Schnellcheck, Werkstatt, Schreibaufgabe, Rechenaufgaben und alle Vergleiche", () => {
    const lesson = LESSONS.find(
      (entry) => entry.model && entry.calculation,
    )!;
    const progress = freshProgress(),
      key = writingKey(lesson.id, 1);
    progress.quizDone = [lesson.id];
    progress.workshopDone = [lesson.id];
    progress.writingDone = [key];
    progress.drafts[key] = "Eine eigene ausführliche Begründung zu den Messwerten.";
    expect(isComplete(progress, lesson.id)).toBe(false);
    progress.explored[lesson.id] = MODEL_SCENARIOS[lesson.model!].map(
      (scenario) => scenario.id,
    );
    expect(isComplete(progress, lesson.id)).toBe(false);
    progress.calculationDone[key] = 2;
    expect(isComplete(progress, lesson.id)).toBe(false);
    progress.calculationDone[key] = 3;
    expect(isComplete(progress, lesson.id)).toBe(true);
    expect(completion(progress).completed).toBe(1);

    // A lesson without a model lab and without a calculation needs neither.
    const plain = LESSONS.find(
      (entry) => !entry.model && !entry.calculation,
    )!;
    const other = freshProgress(),
      plainKey = writingKey(plain.id, 1);
    other.quizDone = [plain.id];
    other.workshopDone = [plain.id];
    other.writingDone = [plainKey];
    other.drafts[plainKey] = "x".repeat(30);
    expect(isComplete(other, plain.id)).toBe(true);
    expect(isComplete(other, "unknown")).toBe(false);
  });
  it("recovers corrupt storage, sanitizes counters and fixes hidden active lessons", () => {
    expect(parseProgress("broken")).toEqual(freshProgress());
    expect(parseProgress("[]")).toEqual(freshProgress());
    expect(parseProgress(null)).toEqual(freshProgress());
    const withModel = LESSONS.find((entry) => entry.model)!;
    const second = LESSONS.find((entry) => entry.id !== withModel.id)!;
    const scenario = MODEL_SCENARIOS[withModel.model!][0]!.id;
    // bw-wurf is a lesson of Technik only: ABU must not open it.
    expect(findLesson("bw-wurf")?.stages.ABU).toBeUndefined();
    const progress = parseProgress(
      JSON.stringify({
        track: "ABU",
        activeLessonId: "bw-wurf",
        level: 2,
        includeExtra: true,
        drafts: {
          [`${withModel.id}:1`]: "x".repeat(9000),
          unknown: "bad",
        },
        writingDone: [
          `${withModel.id}:1`,
          `${withModel.id}:2`,
          "unknown",
        ],
        calculationDone: {
          [`${withModel.id}:1`]: 99,
          [`${second.id}:1`]: -1,
          [`${second.id}:2`]: 2.5,
        },
        explored: { [withModel.id]: [scenario, "unknown", scenario] },
        experiments: [
          { id: "bw", status: "done", question: "x".repeat(30) },
          { id: "nope" },
        ],
      }),
    );
    expect(progress.track).toBe("ABU");
    expect(progress.level).toBe(2);
    expect(progress.activeLessonId).toBe(lessonsFor("ABU", true)[0]!.id);
    expect(progress.drafts[`${withModel.id}:1`]).toHaveLength(8000);
    expect(progress.drafts.unknown).toBeUndefined();
    // A written task counts only with a draft of at least 20 characters.
    expect(progress.writingDone).toEqual([`${withModel.id}:1`]);
    expect(progress.calculationDone).toEqual({ [`${withModel.id}:1`]: 3 });
    expect(progress.explored[withModel.id]).toEqual([scenario]);
    expect(progress.experiments.map((entry) => entry.id)).toEqual(
      EXPERIMENT_SLOTS.map((slot) => slot.id),
    );
    expect(progress.experiments[0]!.status).toBe("done");
    expect(progress.experiments[0]!.question).toHaveLength(30);
    expect(parseProgress(JSON.stringify({ track: "I" })).track).toBe("T");
    expect(parseProgress(JSON.stringify({ track: "ABU" })).track).toBe("ABU");
  });
  it("counts the experiments each Ausbildungsrichtung has to document", () => {
    const done = (id: string) => ({
      ...freshExperiment(id),
      status: "done" as const,
      question: "x".repeat(20),
      setup: "x".repeat(20),
      data: "x".repeat(20),
      conclusion: "x".repeat(20),
    });
    expect(REQUIRED_EXPERIMENTS).toEqual({
      T: ["ex-messreihe", "ex-video"],
      ABU: ["bw", "kb"],
    });
    expect(experimentSummary([], "T")).toEqual({
      count: 0,
      total: 2,
      ready: false,
    });
    expect(experimentSummary([done("ex-messreihe")], "T")).toEqual({
      count: 1,
      total: 2,
      ready: false,
    });
    expect(
      experimentSummary([done("ex-messreihe"), done("ex-video")], "T").ready,
    ).toBe(true);
    expect(experimentSummary([done("bw"), done("kb")], "ABU").ready).toBe(
      true,
    );
    expect(experimentSummary([done("bw"), done("dy")], "ABU").ready).toBe(
      false,
    );
    expect(experimentSummary([{ ...done("bw"), data: "" }], "ABU").count).toBe(
      0,
    );
    expect(
      experimentSummary([{ ...done("bw"), status: "planned" }], "ABU").count,
    ).toBe(0);
    expect(EXPERIMENT_SLOTS).toHaveLength(6);
  });
  it("accepts published deep links without permitting arbitrary lesson strings", () => {
    expect(parseTrainingDeepLink("#lesson=bw-stroboskop&level=2")).toEqual({
      lessonId: "bw-stroboskop",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=<script>&level=7")).toEqual({});
    expect(parseTrainingDeepLink("?lesson=ex-video")).toEqual({
      lessonId: "ex-video",
    });
    expect(parseTrainingDeepLink("")).toEqual({});
    for (const lesson of LESSONS) {
      const link = lessonLink(lesson.id);
      expect(
        parseTrainingDeepLink(link.slice(link.indexOf("#"))).lessonId,
        lesson.id,
      ).toBe(lesson.id);
    }
    expect(canAcceptSelfAssessment("Kurz", [true, true, true])).toBe(false);
    expect(canAcceptSelfAssessment("x".repeat(30), [true, true, false])).toBe(
      false,
    );
    expect(canAcceptSelfAssessment("x".repeat(30), [true, true, true])).toBe(
      true,
    );
  });
});