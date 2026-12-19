import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import { ALL_LESSONS, STAGES, findLessonById, lessonsForTrack, nextLesson, previousLesson, continuationLesson } from "../src/curriculum";
import { concentration, titreVolume } from "../src/chemistry/solutions";
import { ezConfiguration, formalCharge, h2PotentialEnergy, lookupEpa, waterDensity } from "../src/chemistry/model";
import type { Track } from "../src/model/types";
import { createRng } from "../src/exercises/rng";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

describe("The two LehrplanPLUS paths", () => {
  it.each([
    ["NTG", 22, 42, [1, 2, 3, 4]],
    ["CH", 34, 47, [1, 2, 3, 4, 5, 6]],
  ] as const)("maps %s lessons and competences", (track, count, rows, areas) => {
    const path = lessonsForTrack(track);
    expect(path).toHaveLength(count);
    expect([...new Set(path.map((l) => l.bindings[track]))]).toEqual(areas);
    const trackRows = coverage.rows.filter((row) => row.track === track);
    expect(trackRows).toHaveLength(rows);
    expect(new Set(trackRows.map((r) => r.competence)).size).toBe(rows);

    for (const [index, lesson] of path.entries()) {
      expect(nextLesson(lesson.id, track)?.id).toBe(path[index + 1]?.id);
      expect(previousLesson(lesson.id, track)?.id).toBe(path[index - 1]?.id);
      expect(trackRows.some((row) => row.lessons.includes(lesson.id))).toBe(true);
    }
    for (const row of trackRows) {
      expect(row.evidence.length).toBeGreaterThan(15);
      expect(row.lessons.some((id) => findLessonById(id)?.lesson.bindings[track] === row.lb)).toBe(true);
      for (const id of row.lessons) expect(findLessonById(id)?.lesson.tracks).toContain(track);
      expect(["implemented", "supported"]).toContain(row.status);
    }
  });

  it("keeps all 38 lessons, stage accents and deep links distinct", () => {
    expect(ALL_LESSONS).toHaveLength(38);
    expect(new Set(ALL_LESSONS.map((l) => l.id)).size).toBe(38);
    expect(new Set(STAGES.map((s) => s.accent)).size).toBe(STAGES.length);
    expect(continuationLesson("epa-molekuelbau", "NTG").id).toBe(lessonsForTrack("NTG")[0].id);
    expect(continuationLesson("fette-oele", "CH").id).toBe(lessonsForTrack("CH")[0].id);

    for (const lesson of ALL_LESSONS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash).lessonId).toBe(lesson.id);
      expect(lesson.explanationHtml).toContain('class="example"');
      expect(lesson.diagram.parts).toHaveLength(3);
      expect(lesson.formulas.length).toBeGreaterThan(1);
      expect(new Set(lesson.quiz.options).size).toBe(3);
      expect(new Set(lesson.exercises.map((g) => g.id)).size).toBeGreaterThanOrEqual(2);
      expect(lesson.requiredCorrect).toBe(3);
      expect(lesson.explanationHtml).not.toMatch(/\d\.\d|\bJahrgangsstufe 9\b/);
      expect(lesson.tracks).toEqual(Object.keys(lesson.bindings) as Track[]);
    }
  });

  it("gives guided scenes their reactants and reserves diprotic transfer calculations for the NTG path", () => {
    const indicator = findLessonById("ph-indikatoren")!.lesson;
    const tasks = indicator.exercises.flatMap((generator) =>
      Array.from({ length: 10 }, (_, seed) => generator.make(createRng(seed * 712), 1)),
    );
    for (const task of tasks.filter((candidate) => candidate.prompt.includes("Welche Ionen überwiegen?"))) {
      expect(task.prompt).toMatch(/pH (3|11)/);
    }
    const generator = findLessonById("saeure-base-titration")!.lesson.exercises[1];
    const ntg = generator.make(createRng(42), 2, "NTG");
    const other = generator.make(createRng(42), 2, "CH");
    expect(ntg.prompt).toContain("Schwefelsäureprobe");
    expect(other.prompt).toContain("Salzsäureprobe");
    if (other.fields[0].kind !== "number") throw new Error("Concentration exercise expected");
    expect(ntg.fields[0]).toMatchObject({ answer: other.fields[0].answer * 2 });
  });

  it("uses the same chemistry invariants in the models and the exercises", () => {
    expect(concentration(20, 250)).toBeCloseTo(0.08);
    expect(concentration(20, 500)).toBeCloseTo(0.04);
    expect(titreVolume(20, 0.05, 1, 0.1)).toBeCloseTo(10);
    expect(titreVolume(20, 0.05, 2, 0.1)).toBeCloseTo(20);
    expect(formalCharge(4, 2, 3)).toBe(-1);
    expect(h2PotentialEnergy(74)).toBeLessThan(-400);
    expect(lookupEpa(2, 2)?.angleDeg).toBe(104.5);
    expect(ezConfiguration(6, 1, 1, 6)).toBe("E");
    expect(waterDensity(4)).toBeGreaterThan(waterDensity(0, true));
  });
});
