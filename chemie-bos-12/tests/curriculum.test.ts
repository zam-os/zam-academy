import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import { ALL_LESSONS, STAGES, continuationLesson, findLessonById, lessonsForTrack, nextLesson, previousLesson, stageNumberForTrack } from "../src/curriculum";
import { LB_TITLES } from "../src/curriculum/helpers";
import {
  ANIONS,
  BALANCE_REACTIONS,
  CATIONS,
  SALT_FORMATIONS,
  alcoholName,
  co2FromPetrol,
  configText,
  deltaEN,
  esterEquilibriumExtent,
  esterInfo,
  hydrocarbonName,
  ionCharge,
  isBalanced,
  meanRate,
  molarity,
  phStrongAcid,
  phStrongBase,
  phWeakAcid,
  phWeakBase,
  reactionQuotient,
  rgtFactor,
  saltFormula,
  saltMolarMass,
  shellConfig,
  unpairedElectrons,
  vseprShape,
} from "../src/chemistry/model";
import { TRACKS, type Track } from "../src/model/types";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

const LESSON_IDS = [
  // Etappe 1: LB 1
  "gefahrstoffe-laborregeln", "erkenntnisweg-fehler", "stoff-teilchen-modelle", "formelsprache-darstellung", "reaktionen-bewerten",
  // Etappe 2: LB 2
  "atombau-isotope", "energiestufen-pse", "orbitale-kaestchen", "edelgas-ionenladung",
  // Etappe 3: LB 3
  "reaktionsgleichungen", "kennzeichen-energie", "salzbildung-redox", "verhaeltnisformeln", "ionengitter-eigenschaften", "elektrolyse-akku",
  // Etappe 4: LB 4
  "elektronenpaarbindung", "valenzstrichformeln", "molekuele-benennen", "kohlenwasserstoffe-iupac", "alkohole", "epa-raeumlicher-bau",
  "polaritaet-dipol", "zwischenmolekulare-wechselwirkungen", "loeslichkeit", "destillation", "schmier-loesemittel",
  // Etappe 5: LB 5
  "saure-basische-loesungen", "indikatoren-ph", "broensted-saeuren-basen", "saeure-saure-loesung", "korrespondierende-paare", "neutralisation",
  // Etappe 6: LB 6 (T, ABU: Funktionelle Gruppen und Reaktionsmechanismen · GH: Grundlagen der organischen Chemie)
  "funktionelle-gruppen", "organik-nomenklatur", "loesungsmittel-organik", "erdoel-produkte", "esterkondensation", "esterhydrolyse-verseifung",
  "kondensation-fette", "proteine-peptidbindung", "kohlenhydrate-zucker", "ernaehrung-biomolekuele",
  // Etappe 7: LB 7 (ABU: Reaktionsgeschwindigkeit und chemisches Gleichgewicht)
  "stoffmenge-konzentration", "reaktionsgeschwindigkeit", "stoss-temperatur-katalysator", "chemisches-gleichgewicht",
  "massenwirkungsgesetz", "saeure-basen-konstanten", "ionenprodukt-ph-berechnung",
];

const ROWS: Record<Track, number> = { T: 40, ABU: 49, GH: 37 };
const PATH_LENGTH: Record<Track, number> = { T: 36, ABU: 45, GH: 36 };

describe("The three learning paths of Chemie 12 BOS", () => {
  it("pins the 49 lesson ids in curriculum order", () => {
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual(LESSON_IDS);
    expect(STAGES.map((stage) => [stage.id, stage.lessons.length])).toEqual([
      ["arbeiten", 5], ["atombau", 4], ["salze", 6], ["molekuele", 11], ["saeure-base", 6], ["organik", 10], ["gleichgewicht", 7],
    ]);
  });

  it("gives each Ausbildungsrichtung exactly the lessons of its Fachlehrplan", () => {
    for (const track of TRACKS) expect(lessonsForTrack(track), track).toHaveLength(PATH_LENGTH[track]);
    const only = (id: string) => findLessonById(id)!.lesson.tracks;
    expect(only("schmier-loesemittel")).toEqual(["T", "ABU"]);
    expect(only("korrespondierende-paare")).toEqual(["ABU"]);
    expect(only("destillation")).toEqual(["T", "ABU", "GH"]);
    expect(only("funktionelle-gruppen")).toEqual(["T", "ABU", "GH"]);
    expect(only("loesungsmittel-organik")).toEqual(["T", "ABU"]);
    expect(only("esterhydrolyse-verseifung")).toEqual(["ABU"]);
    for (const id of ["kondensation-fette", "proteine-peptidbindung", "kohlenhydrate-zucker", "ernaehrung-biomolekuele"]) {
      expect(only(id)).toEqual(["GH"]);
    }
    for (const id of ["stoffmenge-konzentration", "massenwirkungsgesetz", "ionenprodukt-ph-berechnung"]) {
      expect(only(id)).toEqual(["ABU"]);
    }
    expect(stageNumberForTrack("organik", "T")).toBe(6);
    expect(stageNumberForTrack("organik", "GH")).toBe(6);
    expect(stageNumberForTrack("gleichgewicht", "ABU")).toBe(7);
    expect(stageNumberForTrack("gleichgewicht", "T")).toBeUndefined();
    expect(stageNumberForTrack("gleichgewicht", "GH")).toBeUndefined();
  });

  it("maps every competence of every Fachlehrplan and every lesson of every path", () => {
    expect(coverage.rows).toHaveLength(126);
    for (const track of TRACKS) {
      const rows = coverage.rows.filter((r) => r.track === track);
      expect(rows, track).toHaveLength(ROWS[track]);
      expect(new Set(rows.map((r) => r.competence)).size).toBe(rows.length);
      const path = lessonsForTrack(track);
      for (const [index, lesson] of path.entries()) {
        expect(nextLesson(lesson.id, track)?.id).toBe(path[index + 1]?.id);
        expect(previousLesson(lesson.id, track)?.id).toBe(path[index - 1]?.id);
        expect(rows.some((row) => row.lessons.includes(lesson.id)), `${track} ${lesson.id}`).toBe(true);
      }
      for (const row of rows) {
        expect(row.evidence.length).toBeGreaterThan(40);
        expect(["implemented", "supported"]).toContain(row.status);
        expect(row.lessons.length).toBeGreaterThan(0);
        for (const id of row.lessons) {
          expect(findLessonById(id), id).toBeDefined();
          expect(findLessonById(id)!.lesson.tracks, `${track}: ${id}`).toContain(track);
        }
        expect(
          row.lessons.some((id) => findLessonById(id)!.lesson.bindings[track] === row.lb),
          `${track} LB ${row.lb}: ${row.competence}`,
        ).toBe(true);
      }
      const areas = coverage.learning_areas[track];
      for (const lesson of path) {
        const lb = lesson.bindings[track]!;
        expect(areas.some((area) => area.lb === lb && area.title === LB_TITLES[track][lb]), `${track} LB ${lb}`).toBe(true);
      }
    }
  });

  it("keeps lessons complete, deep links distinct and the text conventions", () => {
    expect(new Set(ALL_LESSONS.map((l) => l.id)).size).toBe(ALL_LESSONS.length);
    expect(new Set(STAGES.map((s) => s.accent)).size).toBe(STAGES.length);
    expect(continuationLesson("unbekannt", "T").id).toBe(LESSON_IDS[0]);
    expect(continuationLesson("massenwirkungsgesetz", "T").id).toBe(LESSON_IDS[0]);
    expect(continuationLesson("kondensation-fette", "ABU").id).toBe(LESSON_IDS[0]);

    for (const lesson of ALL_LESSONS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash).lessonId).toBe(lesson.id);
      expect(lesson.explanationHtml).toContain('class="example"');
      expect(lesson.explanationHtml).toContain('class="merke"');
      expect(lesson.diagram.parts).toHaveLength(3);
      expect(lesson.formulas.length).toBeGreaterThan(1);
      expect(new Set(lesson.quiz.options).size).toBe(3);
      expect(new Set(lesson.exercises.map((g) => g.id)).size).toBeGreaterThanOrEqual(2);
      expect(lesson.requiredCorrect).toBe(3);
      expect(lesson.lab.goals).toHaveLength(3);
      expect(lesson.lehrplan).toMatch(/^C12 LB [1-7] \((T|ABU|GH)(, (ABU|GH))*\)/);
      const text = lesson.explanationHtml.replace(/<[^>]+>/g, " ");
      expect(text, lesson.id).not.toMatch(/\d\.\d/);
      expect(text, `${lesson.id}: real minus sign`).not.toMatch(/(^|[\s(:=>])-\d/);
      expect(text, lesson.id).not.toMatch(/Gymnasium|NTG|Fachoberschule|Sozialwesen|Jahrgangsstufe 1[01]/);
    }
  });

  it("uses chemically consistent values in the models", () => {
    expect(shellConfig(11)).toEqual([2, 8, 1]);
    expect(shellConfig(20)).toEqual([2, 8, 8, 2]);
    expect(configText(8)).toBe("1s² 2s² 2p⁴");
    expect([5, 6, 7, 8, 9, 10].map(unpairedElectrons)).toEqual([1, 2, 3, 2, 1, 0]);
    expect([11, 12, 13, 7, 8, 17].map(ionCharge)).toEqual([1, 2, 3, -3, -2, -1]);
    for (const reaction of BALANCE_REACTIONS) expect(isBalanced(reaction, reaction.coefficients), reaction.words).toBe(true);
    const salt = (c: string, a: string) => saltFormula(CATIONS.find((x) => x.name === c)!, ANIONS.find((x) => x.name === a)!);
    expect(salt("Aluminium-Ion", "Oxid-Ion")).toBe("Al₂O₃");
    expect(salt("Calcium-Ion", "Phosphat-Ion")).toBe("Ca₃(PO₄)₂");
    expect(salt("Ammonium-Ion", "Sulfat-Ion")).toBe("(NH₄)₂SO₄");
    expect(saltMolarMass(CATIONS[0], ANIONS[0])).toBeCloseTo(58.44, 2);
    expect(SALT_FORMATIONS.map((s) => s.electrons)).toEqual([2, 4, 2, 6]);
    expect(deltaEN("O", "H")).toBe(1.4);
    expect(vseprShape(2, 2)).toEqual({ name: "gewinkelt", angle: 104.5 });
    expect(hydrocarbonName(4, 2, 2).name).toBe("But-2-en");
    expect(alcoholName(3, 2)).toBe("Propan-2-ol");
    expect(co2FromPetrol(1)).toBeCloseTo(2.28, 2);
    // Stage 6: Ester
    expect(esterInfo(2, 2)).toMatchObject({ name: "Ethansäureethylester", formula: "C₄H₈O₂" });
    expect(esterInfo(2, 2).molarMass).toBeCloseTo(88.1, 1);
    expect(esterInfo(4, 2).name).toBe("Butansäureethylester");
    // Stage 7: Kinetik, MWG, pH
    expect(molarity(0.5, 0.5)).toBeCloseTo(1.0, 5);
    expect(meanRate(-0.4, 20)).toBeCloseTo(0.02, 5);
    expect(rgtFactor(30, 2)).toBe(8);
    expect(esterEquilibriumExtent(1, 1, 4)).toBeCloseTo(2 / 3, 4);
    expect(esterEquilibriumExtent(1, 2, 4)).toBeCloseTo(0.8453, 3);
    expect(reactionQuotient(0.5, 0.5, 1, 1)).toBeCloseTo(4, 5);
    expect(phStrongAcid(0.01)).toBeCloseTo(2.0, 5);
    expect(phWeakAcid(4.75, 0.1)).toBeCloseTo(2.875, 3);
    expect(phStrongBase(0.001)).toBeCloseTo(11.0, 5);
    expect(phWeakBase(4.75, 0.1)).toBeCloseTo(11.125, 3);
  });
});
