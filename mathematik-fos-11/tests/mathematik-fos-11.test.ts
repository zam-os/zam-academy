import { describe, expect, it } from "vitest";
import cellJson from "../cell.json";
import coverage from "../coverage.json";
import { ALL_LESSONS, findLessonById, lessonsForTrack, nextLesson, previousLesson, STAGES } from "../src/curriculum";
import {
  checkTask,
  parseNumber,
  parseNumberCandidates,
  wrongAnswerHint,
} from "../src/exercises/checker";
import { factorForm, linear, quadratic, vertexForm } from "../src/exercises/format";
import { quizOrder } from "../src/exercises/quiz-order";
import { createRng, seedFrom } from "../src/exercises/rng";
import type { ExerciseTask, NumberField, Track } from "../src/model/types";
import {
  isLessonComplete,
  isStageComplete,
  isTransferDone,
  type LearnerProgress,
  overallStats,
  relevantLessons,
} from "../src/storage/progress";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_ACADEMY_APP_URL,
  ZAM_CELL_ID,
  ZAM_CELL_TITLE,
} from "../src/zam/zam-link";
import { LESSON_IDS } from "./witnesses";

/**
 * LehrplanPLUS Mathematik 11 (Fachoberschule, Fachlehrpläne gültig ab
 * Schuljahr 2026/27): the Lernbereich of each lesson family per
 * Ausbildungsrichtung. Both share LB 1 to LB 3 (Analysis); Technik adds
 * LB 4 (Vektoren und lineare Gleichungssysteme) and LB 5 (Produkte von
 * Vektoren), the other Ausbildungsrichtungen LB 4 (Wahrscheinlichkeit),
 * LB 5 (bedingte Wahrscheinlichkeit) and LB 6 (Kombinatorik).
 */
const LERNBEREICH: Record<string, Partial<Record<Track, number>>> = {
  f: { T: 1, NT: 1 },
  g: { T: 2, NT: 2 },
  d: { T: 3, NT: 3 },
  v: { T: 4 },
  p: { T: 5 },
  w: { NT: 4 },
  b: { NT: 5 },
  k: { NT: 6 },
};
const TRACK_TEXT: Record<Track, string> = { T: "(T)", NT: "(NT)" };
const T_ONLY = ["g9-parameter", "d9-parameter", "v", "p"];
const NT_ONLY = ["w", "b", "k"];

describe("Lernpfad", () => {
  it("has eight stages in LehrplanPLUS order and lessons with stable ids", () => {
    expect(STAGES.map((stage) => stage.stageNumber)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual(LESSON_IDS);
    expect(new Set(LESSON_IDS).size).toBe(LESSON_IDS.length);
    for (const stage of STAGES) {
      stage.lessons.forEach((lesson, index) => {
        expect(lesson.stageId).toBe(stage.id);
        expect(lesson.stepNumber).toBe(index + 1);
        expect(lesson.title, `${lesson.id}: ohne Nummer im Titel`).not.toMatch(/^\d/);
        expect(lesson.tracks.length).toBeGreaterThan(0);
        expect(lesson.lehrplan.length).toBeGreaterThan(10);
        expect(lesson.formulas.length).toBeGreaterThan(0);
        expect(lesson.requiredCorrect).toBe(3);
        expect(lesson.exercises.length).toBeGreaterThanOrEqual(2);
        expect(lesson.lab.goals.length).toBe(3);
        expect(new Set(lesson.exercises.map((e) => e.id)).size).toBe(lesson.exercises.length);
        expect(lesson.teacherVideo, `${lesson.id}: ein neues Paket liefert keine Videos`).toBeUndefined();
      });
    }
  });

  it("gives each Ausbildungsrichtung exactly its Lernbereiche, as LehrplanPLUS does", () => {
    for (const lesson of ALL_LESSONS) {
      const family = LERNBEREICH[lesson.id.slice(0, 1)];
      expect(family, lesson.id).toBeDefined();
      for (const track of lesson.tracks) {
        expect(family[track], `${lesson.id} in Ausbildungsrichtung ${track}`).toBeDefined();
        expect(lesson.lehrplan, `${lesson.id} names its Lernbereich`).toContain(
          `M11 LB ${family[track]} ${TRACK_TEXT[track]}`,
        );
      }
    }
    const trackT = lessonsForTrack("T").map((lesson) => lesson.id);
    const trackNT = lessonsForTrack("NT").map((lesson) => lesson.id);
    expect(trackT).toHaveLength(39);
    expect(trackNT).toHaveLength(37);
    for (const id of trackT) {
      for (const prefix of NT_ONLY) expect(id.startsWith(prefix), id).toBe(false);
    }
    for (const id of trackNT) {
      for (const prefix of ["v", "p"]) expect(id.startsWith(prefix), id).toBe(false);
    }
    for (const id of T_ONLY) {
      if (id.length === 1) continue;
      expect(trackT, id).toContain(id);
      expect(trackNT, id).not.toContain(id);
    }
    expect(trackT).toContain("g9-parameter");
    expect(trackT).toContain("d9-parameter");
    for (const stage of STAGES) {
      expect(
        relevantLessons(stage, "T").length + relevantLessons(stage, "NT").length,
        stage.id,
      ).toBeGreaterThan(0);
    }
  });

  it("keeps the arrows of a lesson inside the chosen Ausbildungsrichtung", () => {
    const order = ALL_LESSONS.map((lesson) => lesson.id);
    for (const track of ["alle", "T", "NT"] as const) {
      const ids = lessonsForTrack(track).map((lesson) => lesson.id);
      for (const lesson of ALL_LESSONS) {
        const at = order.indexOf(lesson.id);
        const expectedNext = ids.find((id) => order.indexOf(id) > at);
        const expectedPrevious = [...ids].reverse().find((id) => order.indexOf(id) < at);
        expect(nextLesson(lesson.id, track)?.id, `${lesson.id}: next in ${track}`).toBe(expectedNext);
        expect(previousLesson(lesson.id, track)?.id, `${lesson.id}: previous in ${track}`).toBe(expectedPrevious);
      }
    }
    // A card link may open a lesson of the other Ausbildungsrichtung; the arrows then skip it.
    expect(nextLesson("g9-parameter", "NT")?.id).toBe("d1-differenzenquotient");
    expect(previousLesson("g9-parameter", "NT")?.id).toBe("g8-sachkontext");
    expect(nextLesson("v1-schraegbild", "NT")?.id).toBe("w1-zufallsexperiment");
    expect(previousLesson("w1-zufallsexperiment", "T")?.id).toBe("p5-spatprodukt");
    expect(nextLesson("d8-kurvendiskussion", "NT")?.id).toBe("w1-zufallsexperiment");
    // The last lesson of a Ausbildungsrichtung has no arrow, and the next one skips the other's lessons.
    expect(nextLesson("d9-parameter", "T")?.id).toBe("v1-schraegbild");
    expect(previousLesson("v1-schraegbild", "NT")?.id).toBe("d8-kurvendiskussion");
    expect(nextLesson("v8-loesungsmenge", "T")?.id).toBe("p1-skalarprodukt");
    expect(nextLesson("p5-spatprodukt", "NT")?.id).toBe("w1-zufallsexperiment");
    expect(nextLesson("p5-spatprodukt", "T")).toBeUndefined();
    expect(nextLesson("k3-kombinatorik-wahrscheinlichkeit", "T")).toBeUndefined();
  });

  it("maps every Kompetenzerwartung of both Ausbildungsrichtungen to lessons, and every lesson to a competence of each of its Ausbildungsrichtungen", () => {
    const rows = coverage.rows as Array<{
      track: Track;
      lb: number;
      competence: string;
      lessons: string[];
      status: string;
    }>;
    expect(rows.filter((row) => row.track === "T")).toHaveLength(44);
    expect(rows.filter((row) => row.track === "NT")).toHaveLength(40);
    expect(new Set(rows.map((row) => `${row.track}:${row.lb}:${row.competence}`)).size).toBe(rows.length);
    for (const row of rows) {
      expect(row.lessons.length, row.competence).toBeGreaterThan(0);
      expect(["implemented", "supported"]).toContain(row.status);
      for (const id of row.lessons) {
        const lesson = findLessonById(id)?.lesson;
        expect(lesson, `${id} in coverage.json`).toBeDefined();
        expect(lesson!.tracks, `${id} serves Ausbildungsrichtung ${row.track}`).toContain(row.track);
        expect(LERNBEREICH[id.slice(0, 1)][row.track], `${id} in LB ${row.lb} (${row.track})`).toBe(row.lb);
      }
    }
    for (const lesson of ALL_LESSONS) {
      for (const track of lesson.tracks) {
        expect(
          rows.some((row) => row.track === track && row.lessons.includes(lesson.id)),
          `${lesson.id} covers a competence of Ausbildungsrichtung ${track}`,
        ).toBe(true);
      }
    }
    expect(coverage.optional_lessons).toEqual([]);
    expect(Object.keys(coverage.curriculum_sha256).sort()).toEqual(["NT", "T"]);
  });

  it("never uses the multiplication dot to separate formulas, so no list reads as a product", () => {
    // A label ("Kegel:") ends in a letter; a division (r : s) has a space before the colon.
    const separator = /· [A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß, ]*[A-Za-zÄÖÜäöüß]:/;
    for (const lesson of ALL_LESSONS) {
      const lines = [
        ...lesson.formulas.map((formula) => formula.html),
        ...[...lesson.explanationHtml.matchAll(/<p class="formula-line">([\s\S]*?)<\/p>/g)].map((match) => match[1]),
      ];
      for (const line of lines) expect(line, `${lesson.id}: ${line}`).not.toMatch(separator);
      for (const exercise of lesson.exercises) {
        for (const level of [1, 2] as const) {
          const hint = exercise.make(createRng(seedFrom(`${lesson.id}:${exercise.id}:dot`)), level).formulaHint ?? "";
          expect(hint, `${lesson.id}/${exercise.id}: ${hint}`).not.toMatch(separator);
        }
      }
    }
  });

  it("shows the right quick-check answer at different positions across lessons", () => {
    const shownAt = new Set<number>();
    for (const lesson of ALL_LESSONS) {
      expect(lesson.quiz.options.length).toBeGreaterThanOrEqual(3);
      expect(new Set(lesson.quiz.options).size).toBe(lesson.quiz.options.length);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(20);
      const order = quizOrder(lesson);
      expect([...order].sort()).toEqual(lesson.quiz.options.map((_, i) => i));
      shownAt.add(order.indexOf(lesson.quiz.correctIndex));
    }
    for (const position of [0, 1, 2]) expect(shownAt.has(position), `right answer shown at position ${position}`).toBe(true);
  });
});

describe("Prüfen der Eingabe", () => {
  const field = (answer: number, digits = 2, unit = ""): NumberField => ({ kind: "number", label: "x =", answer, unit, digits });
  const task = (...fields: NumberField[]): ExerciseTask => ({ prompt: "", given: [], fields, steps: ["", "<strong></strong>"] });

  it("reads numbers, fractions, multiples of π and percentages the way learners type them", () => {
    expect(parseNumber("2,5")).toBe(2.5);
    expect(parseNumber("2.5")).toBe(2.5);
    expect(parseNumberCandidates("1.500")).toEqual([1.5, 1500]);
    expect(parseNumber("1.234,5")).toBe(1234.5);
    expect(parseNumber("−3,2")).toBe(-3.2);
    expect(parseNumber("x = 4")).toBe(4);
    expect(parseNumber("12 cm²")).toBe(12);
    expect(parseNumber("3/5")).toBeCloseTo(0.6);
    expect(parseNumber("-7/2")).toBeCloseTo(-3.5);
    expect(parseNumber("60 %")).toBeCloseTo(0.6);
    expect(parseNumber("60 %", "%")).toBe(60);
    expect(parseNumber("4π")).toBeCloseTo(4 * Math.PI);
    expect(parseNumber("pi")).toBeCloseTo(Math.PI);
    expect(parseNumber("abc")).toBeNull();
    expect(parseNumber("1/0")).toBeNull();
    expect(parseNumber("")).toBeNull();
  });

  it("wants exact answers exact and accepts rounding for the others", () => {
    expect(checkTask(task(field(3, 0)), ["3"]).status).toBe("correct");
    expect(checkTask(task(field(3, 0)), ["3,4"]).status).toBe("wrong");
    expect(checkTask(task(field(Math.sqrt(52), 2)), ["7,21"]).status).toBe("correct");
    expect(checkTask(task(field(Math.sqrt(52), 2)), ["7,3"]).status).toBe("wrong");
    expect(checkTask(task(field(1 / 3, 2)), ["1/3"]).status).toBe("correct");
    expect(checkTask(task(field(0.6, 2)), ["60 %"]).status).toBe("correct");
  });

  it("accepts both solutions in any order only where the task says so", () => {
    const solutions = { ...task(field(30, 0), field(150, 0)), anyOrder: [0, 1] };
    expect(checkTask(solutions, ["150", "30"]).status).toBe("correct");
    const point = task(field(2, 0), field(-5, 0));
    const swapped = checkTask(point, ["-5", "2"]);
    expect(swapped.status).toBe("wrong");
    expect(wrongAnswerHint(point, swapped)).toContain("vertauscht");
  });

  it("names the predicted slip and the sign", () => {
    const slip = task({ ...field(5, 2), slips: [{ value: 25, hint: "Das ist c². Ziehe noch die Wurzel." }] });
    expect(wrongAnswerHint(slip, checkTask(slip, ["25"]))).toContain("Wurzel");
    const sign = task(field(4, 0));
    expect(wrongAnswerHint(sign, checkTask(sign, ["-4"]))).toContain("Vorzeichen");
    const empty = task(field(1, 0), field(2, 0));
    expect(checkTask(empty, ["1", ""]).status).toBe("invalid");
  });

  it("writes terms the way the blackboard does", () => {
    expect(linear(0.5, -2)).toBe("0,5x − 2");
    expect(quadratic(2, -4, -6)).toBe("2x² − 4x − 6");
    expect(vertexForm(-0.5, -2, 0)).toBe("−0,5(x + 2)²");
    expect(factorForm(1, 2, -5)).toBe("(x − 2)(x + 5)");
  });
});

describe("Lektionsabschluss", () => {
  const blank = (): LearnerProgress => ({
    activeLessonId: LESSON_IDS[0],
    difficultyLevel: 1,
    trackFilter: "alle",
    quizDone: [],
    labGoals: {},
    solved: {},
    attempts: {},
    celebratedStageIds: [],
    celebratedLessonIds: [],
  });

  it("needs the quick check, every lab goal and the required Level-1 tasks; the transfer badge needs Level 2 too", () => {
    const progress = blank();
    const lesson = ALL_LESSONS[0];
    expect(isLessonComplete(progress, lesson)).toBe(false);
    progress.quizDone.push(lesson.id);
    progress.labGoals[lesson.id] = lesson.lab.goals.map((goal) => goal.id);
    progress.solved[lesson.id] = { 1: lesson.requiredCorrect - 1, 2: lesson.requiredCorrect };
    expect(isLessonComplete(progress, lesson)).toBe(false);
    progress.solved[lesson.id] = { 1: lesson.requiredCorrect, 2: 0 };
    expect(isLessonComplete(progress, lesson)).toBe(true);
    expect(isTransferDone(progress, lesson)).toBe(false);
    progress.solved[lesson.id] = { 1: lesson.requiredCorrect, 2: lesson.requiredCorrect };
    expect(isTransferDone(progress, lesson)).toBe(true);
  });

  it("counts only the lessons of the chosen Ausbildungsrichtung: five stages for Technik, six for the others, eight for all", () => {
    const progress = blank();
    const byId = (id: string) => STAGES.find((stage) => stage.id === id)!;
    expect(relevantLessons(byId("stage-4-vektoren"), "NT")).toHaveLength(0);
    expect(relevantLessons(byId("stage-5-vektorprodukte"), "NT")).toHaveLength(0);
    expect(relevantLessons(byId("stage-6-wahrscheinlichkeit"), "T")).toHaveLength(0);
    expect(relevantLessons(byId("stage-7-bedingt"), "T")).toHaveLength(0);
    expect(relevantLessons(byId("stage-8-kombinatorik"), "T")).toHaveLength(0);
    expect(overallStats(progress, STAGES, "T").totalStages).toBe(5);
    expect(overallStats(progress, STAGES, "NT").totalStages).toBe(6);
    expect(overallStats(progress, STAGES, "alle").totalStages).toBe(8);
    expect(overallStats(progress, STAGES, "T").total).toBe(39);
    expect(overallStats(progress, STAGES, "NT").total).toBe(37);
    expect(overallStats(progress, STAGES, "alle").total).toBe(LESSON_IDS.length);
    const funktionen = byId("stage-1-funktionen");
    expect(isStageComplete(progress, funktionen, "T")).toBe(false);
    for (const lesson of relevantLessons(funktionen, "T")) {
      progress.quizDone.push(lesson.id);
      progress.labGoals[lesson.id] = lesson.lab.goals.map((goal) => goal.id);
      progress.solved[lesson.id] = { 1: lesson.requiredCorrect, 2: 0 };
    }
    // Etappe 1 besteht nur aus gemeinsamen Lektionen: Sie ist damit für beide
    // Ausbildungsrichtungen abgeschlossen.
    expect(isStageComplete(progress, funktionen, "T")).toBe(true);
    expect(isStageComplete(progress, funktionen, "NT")).toBe(true);
    // Etappe 2 hat mit g9-parameter eine Lektion nur für Technik: Wer die
    // Stufe für die nichttechnischen Ausbildungsrichtungen abschließt, hat
    // diese Lektion nicht gelöst, und die Stufe bleibt für Technik offen.
    const ganzrational = byId("stage-2-ganzrational");
    expect(relevantLessons(ganzrational, "NT").map((lesson) => lesson.id)).not.toContain("g9-parameter");
    for (const lesson of relevantLessons(ganzrational, "NT")) {
      progress.quizDone.push(lesson.id);
      progress.labGoals[lesson.id] = lesson.lab.goals.map((goal) => goal.id);
      progress.solved[lesson.id] = { 1: lesson.requiredCorrect, 2: 0 };
    }
    expect(isStageComplete(progress, ganzrational, "NT")).toBe(true);
    expect(isStageComplete(progress, ganzrational, "T")).toBe(false);
  });
});

describe("Links from ZAM cards", () => {
  it("opens every lesson from the link a card cites", () => {
    for (const lesson of ALL_LESSONS) {
      const link = lessonLink(lesson.id);
      expect(link.startsWith(`${ZAM_ACADEMY_APP_URL}#lesson=`)).toBe(true);
      const hash = link.slice(link.indexOf("#"));
      expect(parseTrainingDeepLink(hash).lessonId).toBe(lesson.id);
      expect(findLessonById(lesson.id)?.lesson.id).toBe(lesson.id);
    }
  });

  it("reads the level next to the lesson and ignores values that are no lesson id", () => {
    expect(parseTrainingDeepLink("#lesson=f1-funktionsbegriff&level=2")).toEqual({
      lessonId: "f1-funktionsbegriff",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=%3Cscript%3E")).toEqual({});
    expect(parseTrainingDeepLink("")).toEqual({});
  });
});

describe("ZAM-Zelle (cell.json)", () => {
  interface CellBinding {
    provider: string;
    school_type?: string;
    grade?: number;
    track?: string;
    subject?: string;
    topic_code: string;
    topic_title?: string;
    exam_relevant?: boolean;
  }
  interface CellSegment {
    type: string;
    text?: string;
    tex?: string;
    speech?: string;
  }
  interface CellItem {
    id: string;
    slug: string;
    tier?: string;
    bloom_level: number;
    source_link?: string;
    question?: string;
    concept?: string;
    question_segments?: CellSegment[];
    concept_segments?: CellSegment[];
    sample_solution?: string;
    fast_check?: { options: unknown[]; correct_index: number };
    choice_distractors?: Array<{ text: string; reason?: string }>;
    replaces?: string[];
  }
  interface CellAtom {
    id: string;
    slug: string;
    namespace?: string;
    title?: string;
    domain?: string;
    reduction?: string;
    typical_age_min?: number;
    source_link?: string;
    prerequisites?: Array<{ atom_id: string }>;
    curricula?: CellBinding[];
    practice_items: CellItem[];
  }
  const cell = cellJson as unknown as {
    $schema: string;
    tile_id: string;
    version: string;
    title: string;
    description: string;
    publisher: string;
    published_at: string;
    sources: Array<{ uri: string; checked: string; label: string }>;
    atoms: CellAtom[];
    retired_items?: unknown[];
  };
  const items = cell.atoms.flatMap((atom) => atom.practice_items);
  const prefix = `${ZAM_ACADEMY_APP_URL}#lesson=`;
  const ULID = /^[0-9A-HJKMNP-TV-Z]{26}$/;
  const lessonOf = (link: string | undefined) => (link?.startsWith(prefix) ? link.slice(prefix.length) : "");

  it("is the cell of this app, cites its sources and replaces nothing", () => {
    expect(cell.$schema).toBe("https://zam.app/schemas/v1/kvt-tile.json");
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.title).toBe(ZAM_CELL_TITLE);
    expect(cell.publisher).toBe("ZAM Academy");
    expect(cell.version).toMatch(/^\d{4}\.\d{2}\.\d+$/);
    expect(cell.published_at).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
    expect(cell.description.length).toBeGreaterThan(100);
    expect(cell.retired_items ?? []).toEqual([]);
    const uris = cell.sources.map((source) => source.uri);
    expect(uris).toContain(ZAM_ACADEMY_APP_URL);
    expect(uris).toContain("https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/mathematik/t_gueltig_ab_26_27");
    expect(uris).toContain("https://www.lehrplanplus.bayern.de/fachlehrplan/fos/11/mathematik/abu-g-s-w-gh-iw_gueltig_ab_26_27");
    for (const source of cell.sources) {
      expect(source.checked, source.uri).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(source.label.length, source.uri).toBeGreaterThan(10);
    }
  });

  it("has one atom per lesson, in lesson order", () => {
    expect(cell.atoms.map((atom) => lessonOf(atom.source_link))).toEqual(ALL_LESSONS.map((lesson) => lesson.id));
    for (const atom of cell.atoms) {
      const id = lessonOf(atom.source_link);
      const lesson = findLessonById(id)?.lesson;
      expect(lesson, id).toBeDefined();
      expect(atom.slug, id).toBe(`mfos11-${id}`);
      expect(atom.title, id).toBe(lesson!.title);
      expect(atom.namespace, id).toBe("zam-academy-mathematik-fos-11");
      expect(atom.reduction, id).toBe("axiomatic");
      expect(atom.typical_age_min, id).toBe(16);
      expect(atom.domain, id).toMatch(/^mathematik\//);
      expect(atom.practice_items.length, id).toBe(3);
    }
  });

  it("cites for every card the lesson of its atom, and binds the atom to its stage and Lernbereich", () => {
    for (const atom of cell.atoms) {
      const lessonId = lessonOf(atom.source_link);
      const found = findLessonById(lessonId);
      expect(found, `${atom.id} cites ${atom.source_link}`).toBeDefined();
      const { stage, lesson } = found!;
      const academy = atom.curricula?.find((binding) => binding.provider === "zam-academy");
      expect(academy?.subject, `${atom.slug} names the package`).toBe("mathematik-fos-11");
      expect(academy?.topic_code, `${atom.slug} is bound to its stage`).toBe(stage.id);
      expect(academy?.topic_title?.length ?? 0, atom.slug).toBeGreaterThan(3);
      const plans = (atom.curricula ?? []).filter((binding) => binding.provider === "lehrplanplus-bayern");
      expect(plans.map((binding) => binding.track).sort(), `${atom.slug} carries the lesson's Ausbildungsrichtungen`).toEqual(
        [...lesson.tracks].sort(),
      );
      for (const binding of plans) {
        const track = binding.track as Track;
        expect([binding.school_type, binding.grade, binding.subject], `${lesson.id} ${track}`).toEqual(["fos", 11, "mathematik"]);
        expect(binding.exam_relevant, `${lesson.id} ${track}`).toBe(false);
        expect(binding.topic_code, `${atom.slug} in Ausbildungsrichtung ${track}`).toBe(
          `lb${LERNBEREICH[lessonId.slice(0, 1)][track]}`,
        );
        expect(binding.topic_title?.length ?? 0, `${lesson.id} ${track}`).toBeGreaterThan(3);
      }
      for (const item of atom.practice_items) {
        expect(lessonOf(item.source_link), `${item.id} cites its atom's lesson`).toBe(lessonId);
      }
    }
  });

  it("uses generated ULIDs, never hand-made id patterns (AGENTS.md, section 5)", () => {
    // The first ten characters of a ULID are its creation time in milliseconds.
    const created = (id: string) =>
      [...id.slice(0, 10)].reduce((time, char) => time * 32 + "0123456789ABCDEFGHJKMNPQRSTVWXYZ".indexOf(char), 0);
    for (const id of [...cell.atoms.map((atom) => atom.id), ...items.map((item) => item.id)]) {
      expect(id, id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
      expect(new Date(created(id)).getUTCFullYear(), `${id} was generated, not composed`).toBe(2026);
      expect(id.slice(10), `${id} has random bits`).not.toMatch(/0{6}/);
    }
    expect(new Set(cell.atoms.map((atom) => atom.id)).size).toBe(cell.atoms.length);
    expect(new Set(items.map((item) => item.id)).size).toBe(items.length);
  });

  it("has well-formed cards: unique slugs, valid fast checks, formulas with speech, two distractors with reasons", () => {
    const slugs = new Set<string>();
    for (const atom of cell.atoms) {
      const lessonId = lessonOf(atom.source_link);
      expect(slugs.has(atom.slug), `${atom.slug} is unique`).toBe(false);
      slugs.add(atom.slug);
      const tiers = atom.practice_items.map((item) => item.tier);
      expect(tiers.filter((tier) => tier === "tier1_fast").length, lessonId).toBe(2);
      expect(tiers.filter((tier) => tier === "tier2_synthesis").length, lessonId).toBe(1);
      for (const prereq of atom.prerequisites ?? []) {
        expect(cell.atoms.some((other) => other.id === prereq.atom_id), `${atom.slug} needs ${prereq.atom_id}`).toBe(true);
      }
      for (const item of atom.practice_items) {
        expect(ULID.test(item.id), item.id).toBe(true);
        expect(item.slug.startsWith("mfos11-"), item.slug).toBe(true);
        expect(item.slug, item.slug).toMatch(/^mfos11-[a-z0-9][a-z0-9-]{0,59}$/);
        expect(slugs.has(item.slug), `${item.slug} is unique`).toBe(false);
        slugs.add(item.slug);
        expect(item.bloom_level).toBeGreaterThanOrEqual(1);
        expect(item.bloom_level).toBeLessThanOrEqual(3);
        const hasQuestion = Boolean(item.question) || Boolean(item.question_segments?.length);
        const hasConcept = Boolean(item.concept) || Boolean(item.concept_segments?.length);
        expect(hasQuestion && hasConcept, `${item.slug} has question and answer`).toBe(true);
        expect(Boolean(item.question) !== Boolean(item.question_segments), `${item.slug}: question plain or segments`).toBe(true);
        expect(Boolean(item.concept) !== Boolean(item.concept_segments), `${item.slug}: concept plain or segments`).toBe(true);
        for (const segment of [...(item.question_segments ?? []), ...(item.concept_segments ?? [])]) {
          if (segment.type === "math") {
            expect(segment.speech, `${item.slug}: formula ${segment.tex} is spoken`).toBeTruthy();
            expect(segment.speech).not.toMatch(/[\\$<]/);
          } else {
            expect(segment.text, `${item.slug}: text segment`).toBeTruthy();
            expect(segment.text).not.toMatch(/[$\\]|<[a-z]/);
          }
        }
        for (const plain of [item.question, item.concept, item.sample_solution]) {
          if (plain) expect(plain, `${item.slug}: no markup in plain text`).not.toMatch(/\$|\\[a-z]|\*\*/);
        }
        if (item.tier === "tier1_fast") {
          expect(item.bloom_level, item.slug).toBe(1);
          expect(item.fast_check, `${item.slug} has a fast check`).toBeDefined();
          expect(item.fast_check?.options.length).toBe(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0], item.slug).toEqual(item.concept ?? item.concept_segments);
          expect(item.fast_check?.options[1], item.slug).not.toEqual(item.fast_check?.options[0]);
        } else {
          expect(item.tier, item.slug).toBe("tier2_synthesis");
          expect(item.fast_check, item.slug).toBeUndefined();
          expect(item.sample_solution?.length ?? 0, item.slug).toBeGreaterThan(80);
        }
        expect(item.choice_distractors?.length, `${item.slug} has distractors`).toBe(2);
        for (const distractor of item.choice_distractors ?? []) {
          expect(distractor.reason, `${item.slug}: every distractor says why`).toBeTruthy();
          expect(distractor.text, `${item.slug}: a distractor is not the answer`).not.toEqual(item.concept);
        }
        expect(item.replaces, item.slug).toBeUndefined();
      }
    }
  });

  it("lets every prerequisite point to an atom earlier in the path", () => {
    const position = new Map(cell.atoms.map((atom, index) => [atom.id, index]));
    for (const [index, atom] of cell.atoms.entries()) {
      expect(atom.prerequisites?.length ?? 0, atom.slug).toBeLessThanOrEqual(2);
      for (const prerequisite of atom.prerequisites ?? []) {
        const at = position.get(prerequisite.atom_id);
        expect(at, `${atom.slug}: ${prerequisite.atom_id}`).toBeDefined();
        expect(at!, `${atom.slug}: ${prerequisite.atom_id} is earlier`).toBeLessThan(index);
      }
    }
  });

  it("writes minus signs as − in every text a learner reads", () => {
    for (const item of items) {
      const texts = [
        item.question,
        item.concept,
        item.sample_solution,
        ...(item.question_segments ?? []).map((segment) => segment.text),
        ...(item.concept_segments ?? []).map((segment) => segment.text),
        ...(item.fast_check?.options ?? []).filter((option): option is string => typeof option === "string"),
        ...(item.choice_distractors ?? []).flatMap((distractor) => [distractor.text, distractor.reason]),
      ];
      for (const text of texts) {
        if (text) expect(text, item.slug).not.toMatch(/(^|[\s(|=])-(?=[\s\d(a-zα-ω])/);
      }
    }
  });
});
