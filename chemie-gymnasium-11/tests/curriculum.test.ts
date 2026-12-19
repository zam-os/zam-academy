import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import { ALL_LESSONS, STAGES, continuationLesson, findLessonById, lessonsForTrack, nextLesson, previousLesson } from "../src/curriculum";
import {
  ANTACIDS,
  DOSAGE_FORMS,
  EFFECT_THRESHOLD,
  MOLAR_MASS,
  SPECIFIC_ROTATION,
  acidMassMg,
  alphaAnomerShare,
  bloodLevel,
  energyKj,
  energyShare,
  maxStereoisomers,
  neutralisedMmol,
  peptideMass,
  rotationAngle,
} from "../src/chemistry/model";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

const LESSON_IDS = [
  // LB 1
  "gefahrstoffe-entsorgung", "erkenntnisweg-messfehler", "modelle-darstellungen", "quellen-entscheidungen",
  // LB 2
  "lebensmittel-inhaltsstoffe", "nachweise-lebensmittel", "saeure-base-titration-ph", "vitamin-c-redoxtitration",
  "duennschichtchromatographie", "polarimetrie", "chiralitaet-stereoisomere", "fischer-projektion-dl",
  "monosaccharide-ringform", "disaccharide", "polysaccharide-ernaehrung", "fette-oele", "aminosaeuren-proteine",
  "hydrophil-lipophil-vitamine", "verdauungssaefte", "enzyme-hemmung", "verdauung-individuell", "ernaehrung-bewerten",
  // LB 3.1
  "magensaeure-ppi", "antazida", "verdauungshilfen",
  // LB 3.2
  "schmerzmittel-ueberblick", "kondensation-ester-amid", "retrosynthese", "ass-synthese-analyse", "cox-hemmung",
  "darreichungsformen",
];

describe("The NTG learning path of Chemie 11", () => {
  it("pins the 31 lesson ids in curriculum order", () => {
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual(LESSON_IDS);
    expect(STAGES.map((stage) => [stage.id, stage.lessons.length])).toEqual([
      ["arbeiten", 4], ["lebensmittel", 18], ["verdauung", 3], ["schmerzmittel", 6],
    ]);
  });

  it("maps every lesson and every competence of LB 1 to LB 3", () => {
    const path = lessonsForTrack("NTG");
    expect(path).toHaveLength(31);
    expect([...new Set(path.map((l) => l.bindings.NTG))]).toEqual([1, 2, 3]);
    expect(coverage.rows).toHaveLength(38);
    expect(new Set(coverage.rows.map((r) => r.competence)).size).toBe(38);
    expect(coverage.rows.filter((r) => r.lb === 1)).toHaveLength(11);
    expect(coverage.rows.filter((r) => r.lb === 2)).toHaveLength(17);
    expect(coverage.rows.filter((r) => r.lb === 3)).toHaveLength(10);

    for (const [index, lesson] of path.entries()) {
      expect(nextLesson(lesson.id, "NTG")?.id).toBe(path[index + 1]?.id);
      expect(previousLesson(lesson.id, "NTG")?.id).toBe(path[index - 1]?.id);
      expect(coverage.rows.some((row) => row.lessons.includes(lesson.id)), lesson.id).toBe(true);
    }
    for (const row of coverage.rows) {
      expect(row.track).toBe("NTG");
      expect(row.evidence.length).toBeGreaterThan(15);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) expect(findLessonById(id), id).toBeDefined();
      expect(row.lessons.some((id) => findLessonById(id)?.lesson.bindings.NTG === row.lb)).toBe(true);
      expect(["implemented", "supported"]).toContain(row.status);
    }
  });

  it("keeps lessons complete, deep links distinct and the text conventions", () => {
    expect(new Set(ALL_LESSONS.map((l) => l.id)).size).toBe(ALL_LESSONS.length);
    expect(new Set(STAGES.map((s) => s.accent)).size).toBe(STAGES.length);
    expect(continuationLesson("unbekannt", "NTG").id).toBe(LESSON_IDS[0]);

    for (const lesson of ALL_LESSONS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash).lessonId).toBe(lesson.id);
      expect(lesson.explanationHtml).toContain('class="example"');
      expect(lesson.explanationHtml).toContain('class="merke"');
      expect(lesson.diagram.parts).toHaveLength(3);
      expect(lesson.formulas.length).toBeGreaterThan(1);
      expect(new Set(lesson.quiz.options).size).toBe(3);
      expect(new Set(lesson.exercises.map((g) => g.id)).size).toBeGreaterThanOrEqual(2);
      expect(lesson.requiredCorrect).toBe(3);
      expect(lesson.tracks).toEqual(["NTG"]);
      expect(lesson.lehrplan).toMatch(/^C11 LB [123](\.[12])? \(NTG\): /);
      const text = lesson.explanationHtml.replace(/<[^>]+>/g, " ");
      expect(text, lesson.id).not.toMatch(/\d\.\d/);
      expect(text, `${lesson.id}: real minus sign`).not.toMatch(/(^|[\s(:=>])-\d/);
      expect(text, lesson.id).not.toMatch(/Chemie 10|Jahrgangsstufe 10/);
    }
  });

  it("uses chemically consistent values in the models", () => {
    expect(energyKj({ carbohydrate: 59, fat: 7, protein: 13 })).toBe(1483);
    expect(energyShare({ carbohydrate: 59, fat: 7, protein: 13 }, "fat")).toBeCloseTo(17.5, 1);
    expect(rotationAngle(SPECIFIC_ROTATION.sucrose, 0.1, 2)).toBeCloseTo(13.3);
    expect(alphaAnomerShare(SPECIFIC_ROTATION.glucoseEquilibrium)).toBeCloseTo(0.36, 2);
    expect(peptideMass([75.07, 89.09])).toBeCloseTo(146.14, 2);
    expect(neutralisedMmol(ANTACIDS[0], 500)).toBeCloseTo(10, 1);
    expect(acidMassMg(0.1, 8.3, 1, MOLAR_MASS.ethanoicAcid)).toBeCloseTo(49.8, 1);
    expect(acidMassMg(0.1, 27.8, 1, MOLAR_MASS.ass)).toBeCloseTo(500.8, 1);
    expect(maxStereoisomers(4)).toBe(16);
    expect(bloodLevel(DOSAGE_FORMS[0], 0.5)).toBeGreaterThan(EFFECT_THRESHOLD);
    expect(bloodLevel(DOSAGE_FORMS[2], 1)).toBe(0);
    expect(bloodLevel(DOSAGE_FORMS[3], 8)).toBeGreaterThan(EFFECT_THRESHOLD);
    expect(bloodLevel(DOSAGE_FORMS[1], 8)).toBeLessThan(EFFECT_THRESHOLD);
  });
});
