import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import {
  ALL_LESSONS,
  STAGES,
  continuationLesson,
  findLessonById,
  lessonsForTrack,
  nextLesson,
  previousLesson,
  stageNumberForTrack,
} from "../src/curriculum";
import {
  balmerWavelengthNm,
  bondOrder,
  calorimetryEnthalpyKjMol,
  edtaHardness,
  electronConfig,
  gibbsFreeEnthalpyKj,
  hessReactionEnthalpy,
  lambertBeerExtinction,
  manganometryConcentration,
  massActionQuotient,
  mesomerieEnergyKjMol,
  molarSolubility,
  nernstPotential,
  rfValue,
  standardCellVoltage,
  tippingTempK,
} from "../src/chemistry/model";
import { createRng } from "../src/exercises/rng";
import type { Track } from "../src/model/types";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

describe("The two LehrplanPLUS paths (gA & eA)", () => {
  it.each([
    ["gA", 32, 75, [1, 2, 3, 4, 5, 6, 7, 8]],
    ["eA", 44, 92, [1, 2, 3, 4, 5, 6, 7, 8]],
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
      expect(row.lessons.length).toBeGreaterThan(0);
      if (row.lb !== 1) {
        expect(row.lessons.some((id) => findLessonById(id)?.lesson.bindings[track] === row.lb)).toBe(true);
      }
      for (const id of row.lessons) {
        expect(findLessonById(id)?.lesson.tracks).toContain(track);
      }
      expect(["implemented", "supported"]).toContain(row.status);
    }
  });

  it("keeps all 44 lessons, stage accents, deep links and typography distinct", () => {
    expect(ALL_LESSONS).toHaveLength(44);
    expect(STAGES).toHaveLength(8);
    expect(new Set(ALL_LESSONS.map((l) => l.id)).size).toBe(44);
    expect(new Set(STAGES.map((s) => s.accent)).size).toBe(STAGES.length);
    expect(continuationLesson("komplexe-koordinative-bindung", "gA").id).toBe(lessonsForTrack("gA")[0].id);
    expect(continuationLesson("loeslichkeitsprodukt-kl", "eA").id).toBe("loeslichkeitsprodukt-kl");
    expect(stageNumberForTrack("elektrochemie", "gA")).toBe(8);
    expect(stageNumberForTrack("elektrochemie", "eA")).toBe(8);

    for (const lesson of ALL_LESSONS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash).lessonId).toBe(lesson.id);
      expect(lesson.explanationHtml).toContain('class="example"');
      expect(lesson.explanationHtml).toContain('class="merke"');
      expect(lesson.diagram.parts).toHaveLength(3);
      expect(lesson.formulas.length).toBeGreaterThanOrEqual(2);
      expect(new Set(lesson.quiz.options).size).toBe(3);
      expect(new Set(lesson.exercises.map((g) => g.id)).size).toBeGreaterThanOrEqual(2);
      expect(lesson.requiredCorrect).toBe(3);
      expect(lesson.explanationHtml, `${lesson.id} decimal dot`).not.toMatch(/\d\.\d/);
      expect(lesson.explanationHtml, `${lesson.id} ascii minus`).not.toMatch(/(^|[\s(:=>])-\d/);
      expect(lesson.explanationHtml).not.toMatch(/\bJahrgangsstufe 10\b|\bChemie 10\b|\bNTG\b/);
      expect(lesson.tracks).toEqual(Object.keys(lesson.bindings) as Track[]);
    }
  });

  it("keeps the gA entropy/Gibbs lesson strictly qualitative without numeric calculation fields", () => {
    const qualLesson = findLessonById("entropie-gibbs-qualitativ")!.lesson;
    expect(qualLesson.tracks).toContain("gA");
    for (const level of [1, 2] as const) {
      for (const generator of qualLesson.exercises) {
        for (let seed = 0; seed < 20; seed++) {
          const task = generator.make(createRng(seed + level * 100), level);
          expect(task.fields.every((field) => field.kind === "choice")).toBe(true);
        }
      }
    }
  });

  it("satisfies core chemistry model invariants across LB 2–8", () => {
    expect(balmerWavelengthNm(3)).toBeCloseTo(656.1, 0);
    expect(electronConfig(24).shortNotation).toContain("3d⁵ 4s¹");
    expect(rfValue(3.6, 8.0)).toBeCloseTo(0.45);
    expect(manganometryConcentration(16, 0.02, 20, 5)).toBeCloseTo(0.08);
    expect(edtaHardness(25, 0.01, 100).cMmolL).toBeCloseTo(2.5);
    expect(lambertBeerExtinction(120, 0.005, 1)).toBeCloseTo(0.6);
    expect(bondOrder(8, 2)).toBe(3);
    expect(calorimetryEnthalpyKjMol(200, 10, 0.02)).toBeCloseTo(-418);
    expect(
      hessReactionEnthalpy(
        [
          { coeff: 1, dHf: -393.5 },
          { coeff: 2, dHf: -285.8 },
        ],
        [
          { coeff: 1, dHf: -74.8 },
          { coeff: 2, dHf: 0 },
        ],
      ),
    ).toBeCloseTo(-890.3);
    expect(mesomerieEnergyKjMol(-360, -208)).toBe(152);
    expect(massActionQuotient([{ c: 1.2, nu: 2 }], [{ c: 0.2, nu: 1 }, { c: 0.4, nu: 1 }])).toBeCloseTo(18);
    expect(molarSolubility(1.8e-10, "AB")).toBeCloseTo(1.3416e-5, 8);
    expect(standardCellVoltage(0.34, -0.76)).toBeCloseTo(1.1);
    expect(nernstPotential(0.34, 2, 0.01)).toBeCloseTo(0.281, 3);
    expect(gibbsFreeEnthalpyKj(178.0, 160.5, 298)).toBeCloseTo(130.17, 1);
    expect(tippingTempK(178.0, 160.5)).toBeCloseTo(1109.03, 1);
  });
});
