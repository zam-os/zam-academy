import { describe, expect, it } from "vitest";
import tile from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import {
  CURRICULUM_URL,
  findLesson,
  LESSONS,
  lessonsFor,
  SOURCES,
  STAGES,
} from "../src/curriculum";
import {
  createAttempt,
  revealSolution,
  submitAnswer,
} from "../src/exercises/attempt";
import { checkAnswer } from "../src/exercises/checker";
import { makeExercise } from "../src/exercises/generators";
import { createRng } from "../src/exercises/rng";
import type { Level } from "../src/model/types";
import { MODEL_SCENARIOS } from "../src/models";
import { pathLesson, visitLesson } from "../src/navigation";
import {
  EXPERIMENT_SLOTS,
  experimentSummary,
  freshProgress,
  parseProgress,
  STORAGE_KEY,
  writingKey,
} from "../src/storage/progress";
import { checkWorkshop, initialOrder } from "../src/workshop";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";
import curriculumHtml from "./fixtures/curriculum.html?raw";

const pinned = [
  "energieformen",
  "hoehe-bewegung",
  "energiebilanz",
  "arbeit",
  "kraft-energie-leistung",
  "leistung-messen",
  "ladung",
  "potential",
  "drei-widerstaende",
  "leistungsbilanz",
  "wirkungsgrad",
  "photonen",
  "spektren",
  "energiestufen",
  "atmosphaere",
  "temperatur",
  "innere-energie",
  "aggregatzustand",
  "gasdruck",
  "druckaenderung",
  "waermekapazitaet",
  "waerme-arbeit",
  "waermetransport",
  "treibhausversuch",
  "strahlungsgleichgewicht",
  "klimaquelle",
  "klimaschutz",
  "ozeane",
  "rueckkopplungen",
  "klimadebatte",
  "daemmung",
];

/**
 * The text of the fetched Fachlehrplan. Inline marks such as
 * <mark class="decision"> sit inside a sentence and are removed without a
 * space; every other tag becomes a space.
 */
const curriculumText = curriculumHtml
  .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, " ")
  .replace(/<dialog[\s\S]*?<\/dialog>/g, " ")
  .replace(/<\/?(mark|i|b|em|strong|span|a|sup|sub)\b[^>]*>/g, "")
  .replace(/<[^>]+>/g, " ")
  .replace(/&nbsp;/g, " ")
  .replace(/&amp;/g, "&")
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, " ");
const normal = (text: string) => text.replace(/\s+/g, " ").trim();
async function sha256(text: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}
const SECTION_LB: Record<string, number> = {
  "1.1": 1,
  "1.2": 1,
  "2": 2,
  "3.1": 3,
  "3.2": 3,
  "4.1": 4,
  "4.2": 4,
};

describe("Curriculum and lessons", () => {
  it("keeps the common, NTG and project paths aligned with the curriculum", () => {
    expect(LESSONS.map((l) => l.id)).toEqual(pinned);
    expect(lessonsFor("ANDERE")).toHaveLength(27);
    expect(lessonsFor("NTG")).toHaveLength(30);
    expect(lessonsFor("NTG", true).map((l) => l.id)).toEqual(pinned);
    expect(CURRICULUM_URL).toBe(coverage.curriculum);
    expect(STORAGE_KEY).toBe("physik_gym9_academy_progress_v1");
    expect(STAGES.map((s) => s.lb)).toEqual([1, 2, 3, 4]);
    for (const lesson of LESSONS) {
      expect(SECTION_LB[lesson.section], lesson.id).toBe(lesson.lb);
      expect(lesson.period.startsWith(`Ph9 ${lesson.section} · `)).toBe(true);
      expect(lesson.tracks).toEqual(
        lesson.lb === 4 ? ["NTG"] : ["ANDERE", "NTG"],
      );
    }
  });

  it("maps every verbatim competence to lessons and every lesson to a competence", async () => {
    expect(await sha256(curriculumHtml)).toBe(coverage.curriculum_sha256);
    expect(coverage.core_lessons).toBe(30);
    expect(coverage.rows).toHaveLength(29);
    expect(coverage.optional_lessons).toEqual(
      LESSONS.filter((lesson) => lesson.optional).map((lesson) => lesson.id),
    );
    expect(coverage.learning_areas.map((l) => l.hours)).toEqual([
      15, 11, 8, 10, 12, 10, 18,
    ]);
    const perSection: Record<string, number> = {};
    for (const row of coverage.rows) {
      perSection[row.lb] = (perSection[row.lb] ?? 0) + 1;
      expect(
        curriculumText.includes(normal(row.competence)),
        row.competence.slice(0, 70),
      ).toBe(true);
      expect(row.track).toBe(row.lb.startsWith("4") ? "NTG" : "alle");
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.evidence.length).toBeGreaterThan(80);
      for (const id of row.lessons) {
        const lesson = findLesson(id);
        expect(lesson, id).toBeDefined();
        expect(lesson!.section).toBe(row.lb);
      }
    }
    expect(perSection).toEqual({
      "1.1": 5,
      "1.2": 4,
      "2": 3,
      "3.1": 5,
      "3.2": 7,
      "4.1": 2,
      "4.2": 3,
    });
    // Real experiments, research, presentations and discussions stay in class.
    expect(coverage.rows.filter((r) => r.status === "supported")).toHaveLength(
      12,
    );
    const covered = new Set(coverage.rows.flatMap((row) => row.lessons));
    expect([...covered].sort()).toEqual([...pinned].sort());
  });

  it.each(LESSONS)(
    "teaches with an example, terms, a quick check, a model and a solvable workshop ($id)",
    (lesson) => {
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
      for (const paragraph of lesson.paragraphs) {
        expect(paragraph.length).toBeGreaterThan(150);
        expect(paragraph).not.toMatch(/<[a-z/]/i);
      }
      expect(
        lesson.paragraphs.filter((text) => text.startsWith("Beispiel: ")),
      ).toHaveLength(1);
      expect(lesson.takeaway.length).toBeGreaterThan(40);
      expect(lesson.formulas.length).toBeGreaterThanOrEqual(3);
      expect(lesson.sourceIds[0]).toBe("lp");
      expect(
        lesson.sourceIds.every((id) => SOURCES.some((s) => s.id === id)),
      ).toBe(true);
      expect(lesson.quiz.question.trim().endsWith("?")).toBe(true);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(40);
      expect(MODEL_SCENARIOS[lesson.model]).toHaveLength(2);
      const work = lesson.workshop;
      expect(work.entries.length).toBeGreaterThanOrEqual(4);
      const solution =
        work.kind === "timeline"
          ? work.entries.map((_, i) => i)
          : work.entries.map((e) => e.target);
      const initial =
        work.kind === "timeline"
          ? initialOrder(work, lesson.id)
          : work.entries.map(() => -1);
      expect(checkWorkshop(work, initial).every(Boolean)).toBe(false);
      expect(checkWorkshop(work, solution).every(Boolean)).toBe(true);
      if (work.kind === "timeline")
        expect(work.entries.map((e) => e.target)).toEqual(solution);
      else
        expect(new Set(work.entries.map((e) => e.target)).size).toBe(
          work.categories.length,
        );
      for (const level of [1, 2] as const) {
        const task = lesson.tasks[level];
        expect(task.prompt.length).toBeGreaterThan(60);
        expect(task.model.length).toBeGreaterThan(120);
        expect(task.hints).toHaveLength(2);
        expect(task.criteria).toHaveLength(3);
      }
      expect(lesson.tasks[1].prompt).not.toEqual(lesson.tasks[2].prompt);
      // German learner text: decimal comma, real minus sign, "·" for products.
      // The period label carries section numbers such as "1.1".
      const text = JSON.stringify({ ...lesson, period: "", section: "" });
      expect(text).not.toMatch(/\d\.\d/);
      expect(text).not.toMatch(/\d \* \d|\d x \d/);
      expect(text).not.toMatch(/ - \d|[=(] ?-\d/);
      expect(text).not.toMatch(/\d(cm|kg|km|kJ|kW|nm|eV|bar)\b/);
      expect(text).not.toMatch(/_[a-z]/);
    },
  );

  it("gives every lesson its own model and the calculation lessons two task levels", () => {
    const models = LESSONS.map((l) => l.model);
    expect(new Set(models).size).toBe(models.length);
    expect(models).toHaveLength(Object.keys(MODEL_SCENARIOS).length);
    const calculations = LESSONS.flatMap((l) =>
      l.calculation ? [l.calculation] : [],
    );
    expect(calculations).toHaveLength(21);
    expect(new Set(calculations).size).toBe(21);
  });

  it("generates plausible tasks that accept a rounded answer with comma or point", () => {
    for (const lesson of LESSONS.filter((l) => l.calculation)) {
      const kind = lesson.calculation!;
      for (const level of [1, 2] as const) {
        const prompts = new Set<string>();
        for (let seed = 1; seed <= 80; seed++) {
          const task = makeExercise(kind, createRng(seed), level);
          expect(Number.isFinite(task.answer), kind).toBe(true);
          expect(task.answer, kind).not.toBe(0);
          expect(task.prompt).not.toMatch(/\d\.\d/);
          expect(task.solutionHtml).not.toMatch(/\d\.\d/);
          expect(task.prompt + task.solutionHtml).not.toMatch(/-\d/);
          const rounded = task.answer.toFixed(task.digits);
          expect(checkAnswer(task, rounded).status).toBe("correct");
          expect(checkAnswer(task, rounded.replace(".", ",")).status).toBe(
            "correct",
          );
          expect(checkAnswer(task, String(task.answer * 1000)).status).toBe(
            "wrong",
          );
          prompts.add(task.prompt);
        }
        expect(prompts.size, `${kind} ${level}`).toBeGreaterThan(3);
      }
      expect(makeExercise(kind, createRng(1), 1).prompt).not.toBe(
        makeExercise(kind, createRng(1), 2).prompt,
      );
    }
  });

  it("keeps the stair tasks at a climbing speed a pupil can reach", () => {
    // Height per second from the numbers in the task text: between a brisk
    // walk and a fast run up the stairs (0,25 m/s to 0,8 m/s).
    const number = (text: string) => Number(text.replace(",", "."));
    for (let seed = 1; seed <= 200; seed++) {
      const one = makeExercise("treppenlauf", createRng(seed), 1);
      const [, steps, cm, seconds] = one.prompt.match(
        /(\d+) Stufen zu je (\d+) cm in (\d+) s/,
      )!;
      const speed1 = (number(steps) * number(cm)) / 100 / number(seconds);
      expect(speed1).toBeGreaterThan(0.25);
      expect(speed1).toBeLessThan(0.8);
      const two = makeExercise("treppenlauf", createRng(seed), 2);
      const [, steps2, cm2, watts] = two.prompt.match(
        /(\d+) Stufen zu je (\d+) cm eine Hubleistung von (\d+) W/,
      )!;
      expect(number(watts)).toBeLessThanOrEqual(400);
      const speed2 = (number(steps2) * number(cm2)) / 100 / two.answer;
      expect(speed2).toBeGreaterThan(0.25);
      expect(speed2).toBeLessThan(0.8);
    }
  });

  it("keeps independent exercise credit and counts the notebook per track", () => {
    const progress = freshProgress();
    const lesson = findLesson("hoehe-bewegung")!;
    const assisted = createAttempt(progress, lesson, 1);
    revealSolution(progress, assisted);
    expect(
      submitAnswer(progress, assisted, String(assisted.task.answer)),
    ).toBeNull();
    for (const level of [1, 2] as Level[]) {
      const attempt = createAttempt(progress, lesson, level);
      expect(
        submitAnswer(progress, attempt, attempt.task.answer.toFixed(3))?.status,
      ).toBe("correct");
      expect(progress.calculationDone[writingKey(lesson.id, level)]).toBe(1);
    }
    expect(EXPERIMENT_SLOTS.filter((slot) => slot.lb !== 4)).toHaveLength(4);
    const fields = {
      question: "Welche Frage soll untersucht werden?",
      setup: "Diese Größen halten wir dabei konstant.",
      data: "Hier stehen die eigenen Messwerte.",
      conclusion: "Die Messwerte bestätigen die Vermutung.",
    };
    for (const experiment of progress.experiments.filter((e) => e.lb === 1))
      Object.assign(experiment, fields, { status: "done" });
    const saved = parseProgress(JSON.stringify(progress));
    expect(experimentSummary(saved.experiments, "ANDERE")).toEqual({
      count: 2,
      total: 4,
    });
    expect(experimentSummary(saved.experiments, "NTG")).toEqual({
      count: 2,
      total: 5,
    });
    expect(parseProgress("no json")).toEqual(freshProgress());
  });
});

describe("ZAM", () => {
  const items = tile.atoms.flatMap((atom) => atom.practice_items) as Array<{
    id: string;
    slug: string;
    tier: string;
    source_link: string;
    question: string;
    concept?: string;
    concept_segments?: unknown[];
    sample_solution?: string;
    fast_check?: { options: unknown[]; correct_index: number };
    replaces?: string[];
  }>;

  it("links one atom and three stable cards to each lesson", () => {
    expect(tile.tile_id).toBe(ZAM_CELL_ID);
    expect(tile.atoms.map((atom) => atom.source_link)).toEqual(
      pinned.map(lessonLink),
    );
    expect(tile.atoms.map((atom) => atom.slug)).toEqual(
      pinned.map((id) => `ph9-${id}`),
    );
    const seen = new Set<string>();
    for (const atom of tile.atoms) {
      const lesson = findLesson(new URL(atom.source_link).hash.slice(8))!;
      expect(atom.title).toBe(lesson.title);
      expect(atom.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
      for (const prerequisite of atom.prerequisites)
        expect(seen.has(prerequisite.atom_id)).toBe(true);
      seen.add(atom.id);
      const ntg = lesson.lb === 4;
      for (const binding of atom.curricula) {
        expect(binding.topic_code).toBe(`lb${lesson.section}`);
        expect("track" in binding ? binding.track : undefined).toBe(
          ntg ? "NTG" : undefined,
        );
      }
      expect(atom.curricula[1]).toMatchObject({
        provider: "lehrplanplus-bayern",
        school_type: "gymnasium",
        grade: 9,
        subject: "physik",
      });
      expect(atom.practice_items).toHaveLength(3);
      expect(
        atom.practice_items.filter((item) => item.tier === "tier1_fast"),
      ).toHaveLength(2);
    }
    const ids = new Set([
      ...tile.atoms.map((atom) => atom.id),
      ...items.map((item) => item.id),
    ]);
    expect(ids.size).toBe(124);
    expect(new Set(items.map((item) => item.slug)).size).toBe(93);
    for (const item of items) {
      expect(item.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
      expect(item.slug.startsWith("ph9-")).toBe(true);
      expect(item.question.trim().endsWith("?")).toBe(true);
      expect(item.question).not.toMatch(/\d\.\d|\\[a-z]|<[a-z]/i);
      expect(Boolean(item.concept) !== Boolean(item.concept_segments)).toBe(
        true,
      );
      if (item.tier === "tier1_fast") {
        expect(item.fast_check?.options).toHaveLength(2);
        expect(item.fast_check?.correct_index).toBe(0);
        expect(item.fast_check?.options[1]).not.toEqual(
          item.fast_check?.options[0],
        );
      } else {
        expect(item.tier).toBe("tier2_synthesis");
        expect(item.sample_solution!.length).toBeGreaterThan(80);
        expect(item.sample_solution).not.toMatch(/\d\.\d/);
      }
    }
    expect(JSON.stringify(LESSONS)).not.toContain('"practice_items"');
  });

  it("opens card deep links without switching the learner's curriculum", () => {
    const progress = freshProgress();
    const parsed = parseTrainingDeepLink("#lesson=daemmung&level=2");
    expect(parsed.level).toBe(2);
    expect(visitLesson(progress, parsed.lessonId!)?.id).toBe("daemmung");
    expect(progress.track).toBe("ANDERE");
    expect(pathLesson(progress).id).toBe("energieformen");
  });

  it("matches the byte hashes of the recorded legacy snapshots", async () => {
    const fixtures = import.meta.glob<string>("./fixtures/de-by-*.json", {
      eager: true,
      import: "default",
      query: "?raw",
    });
    expect(Object.keys(fixtures)).toHaveLength(mapping.sources.length);
    expect(mapping.source_commit).toMatch(/^[0-9a-f]{40}$/);
    for (const source of mapping.sources) {
      const contents = fixtures[source.file.replace(/^tests/, ".")];
      expect(contents, source.file).toBeDefined();
      expect(contents).not.toContain("\r");
      expect(await sha256(contents)).toBe(source.sha256);
      expect(JSON.parse(contents).tile_id).toBe(source.tile_id);
    }
  });

  it("transfers exactly the three approved histories and keeps the C cards active", () => {
    const fixtures = Object.values(
      import.meta.glob("./fixtures/de-by-*.json", {
        eager: true,
        import: "default",
      }),
    ) as { atoms: { practice_items: { id: string }[] }[] }[];
    const oldIds = fixtures.flatMap((cell) =>
      cell.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id)),
    );
    expect(oldIds).toHaveLength(16);
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-11-30");
    expect(mapping.source).toContain("Ich gebe die Kartenzuordnung frei");
    expect(mapping.source).toContain(
      "ich nehme auch die Vorschläge zur Nachbarschaft an",
    );
    expect(mapping.rows.map((row) => row.de_by_id).sort()).toEqual(
      oldIds.sort(),
    );
    for (const row of mapping.rows) {
      expect(row.reason.length).toBeGreaterThan(60);
      expect(row.action).toBe(row.category === "A" ? "replace" : "keep-active");
      expect(row.academy_slug === null).toBe(row.category === "C");
      // Grade 9 items that physik-gymnasium-8 already moves stay C here.
      if (row.reason.startsWith("Already replaced"))
        expect(row.reason).toContain("physik-gymnasium-8");
    }
    const approved = mapping.rows
      .filter((row) => row.category === "A")
      .map((row) => [row.de_by_id, row.academy_slug]);
    expect(approved).toHaveLength(3);
    expect(new Set(approved.map(([, slug]) => slug)).size).toBe(3);
    for (const [, slug] of approved)
      expect(items.filter((item) => item.slug === slug)).toHaveLength(1);
    const replacements = items.flatMap((item) =>
      (item.replaces ?? []).map((id) => [id, item.slug]),
    );
    expect(replacements.sort()).toEqual(approved.sort());
    expect(items.every((item) => (item.replaces?.length ?? 0) <= 1)).toBe(true);
    expect(tile).not.toHaveProperty("retired_items");
  });
});
