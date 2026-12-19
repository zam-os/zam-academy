import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import { ALL_LESSONS, STAGES, continuationLesson, findLessonById, lessonsForTrack, nextLesson, previousLesson, stageNumberForTrack } from "../src/curriculum";
import { LB_TITLES } from "../src/curriculum/helpers";
import {
  ANIONS,
  BALANCE_REACTIONS,
  CATIONS,
  SALT_FORMATIONS,
  STOICH_SCENARIOS,
  alcoholName,
  avogadroEstimate,
  co2FromPetrol,
  configText,
  deltaEN,
  filmThicknessNm,
  hydrocarbonName,
  ionCharge,
  isBalanced,
  massShare,
  saltFormula,
  saltMolarMass,
  shellConfig,
  stoichMass,
  unpairedElectrons,
  vseprShape,
} from "../src/chemistry/model";
import { TRACKS, type Track } from "../src/model/types";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";

const LESSON_IDS = [
  // Etappe 1: LB 1
  "gefahrstoffe-laborregeln", "erkenntnisweg-fehler", "stoff-teilchen-modelle", "formelsprache-darstellung", "quellen-bewerten",
  // Etappe 2: LB 2
  "atombau-isotope", "energiestufen-pse", "orbitale-kaestchen", "edelgas-ionenladung",
  // Etappe 3: LB 3
  "reaktionsgleichungen", "kennzeichen-energie", "salzbildung-redox", "verhaeltnisformeln", "ionengitter-eigenschaften", "elektrolyse-akku",
  // Etappe 4: LB 4 (Destillation: LB 7 in T und ABU)
  "elektronenpaarbindung", "valenzstrichformeln", "molekuele-benennen", "kohlenwasserstoffe-iupac", "alkohole", "epa-raeumlicher-bau",
  "polaritaet-dipol", "zwischenmolekulare-wechselwirkungen", "loeslichkeit", "destillation", "schmier-loesemittel",
  // Etappe 5: LB 5 (T, ABU)
  "stoffmenge-molare-masse", "molares-volumen", "stoffmengenverhaeltnis", "stoechiometrie-nachhaltig",
  // Etappe 6: LB 6 (T, ABU) · LB 5 (S)
  "saure-basische-loesungen", "indikatoren-ph", "broensted-saeuren-basen", "saeure-saure-loesung", "korrespondierende-paare", "neutralisation",
  // Etappe 7: LB 6 (S)
  "kondensation-biomolekuele", "fette-oele", "seifen", "proteine-denaturierung", "kohlenhydrate", "naehrstoffe-bewerten",
  // Etappe 8: LB 7 (T, ABU)
  "laborgeraete", "oelfleckversuch", "ionennachweise", "blattfarbstoffe", "massloesungen", "titration-entsorgung", "aciditaet-alkohole-carbonsaeuren",
];

const ROWS: Record<Track, number> = { T: 52, ABU: 51, S: 40 };
const PATH_LENGTH: Record<Track, number> = { T: 43, ABU: 41, S: 36 };

describe("The three learning paths of Chemie 11 FOS", () => {
  it("pins the 49 lesson ids in curriculum order", () => {
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual(LESSON_IDS);
    expect(STAGES.map((stage) => [stage.id, stage.lessons.length])).toEqual([
      ["arbeiten", 5], ["atombau", 4], ["salze", 6], ["molekuele", 11], ["stoechiometrie", 4], ["saeure-base", 6], ["biomolekuele", 6], ["praktikum", 7],
    ]);
  });

  it("gives each Ausbildungsrichtung exactly the lessons of its Fachlehrplan", () => {
    for (const track of TRACKS) expect(lessonsForTrack(track), track).toHaveLength(PATH_LENGTH[track]);
    const only = (id: string) => findLessonById(id)!.lesson.tracks;
    expect(only("schmier-loesemittel")).toEqual(["T", "ABU"]);
    expect(only("korrespondierende-paare")).toEqual(["T", "ABU"]);
    expect(only("blattfarbstoffe")).toEqual(["T"]);
    expect(only("aciditaet-alkohole-carbonsaeuren")).toEqual(["T"]);
    expect(only("destillation")).toEqual(["T", "ABU", "S"]);
    for (const id of ["kondensation-biomolekuele", "naehrstoffe-bewerten"]) expect(only(id)).toEqual(["S"]);
    for (const id of ["stoffmenge-molare-masse", "titration-entsorgung"]) expect(only(id)).toEqual(["T", "ABU"]);
    // S has no Stöchiometrie and no Chemisches Praktikum; its stages stay numbered consecutively.
    expect(stageNumberForTrack("saeure-base", "S")).toBe(5);
    expect(stageNumberForTrack("biomolekuele", "S")).toBe(6);
    expect(stageNumberForTrack("praktikum", "T")).toBe(7);
    expect(stageNumberForTrack("praktikum", "S")).toBeUndefined();
  });

  it("maps every competence of every Fachlehrplan and every lesson of every path", () => {
    expect(coverage.rows).toHaveLength(143);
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
        // LB 7 (Chemisches Praktikum) is woven into LB 1 to 6; its rows may cite lessons of those areas.
        if (row.lb !== 7) {
          expect(row.lessons.some((id) => findLessonById(id)!.lesson.bindings[track] === row.lb), `${track} LB ${row.lb}: ${row.competence}`).toBe(true);
        } else {
          expect(row.status).toBe("supported");
        }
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
    expect(continuationLesson("stoffmenge-molare-masse", "S").id).toBe(LESSON_IDS[0]);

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
      expect(lesson.lehrplan).toMatch(/^C11 LB [1-7] \((T|ABU|S)(, (ABU|S))*\)/);
      const text = lesson.explanationHtml.replace(/<[^>]+>/g, " ");
      expect(text, lesson.id).not.toMatch(/\d\.\d/);
      expect(text, `${lesson.id}: real minus sign`).not.toMatch(/(^|[\s(:=>])-\d/);
      expect(text, lesson.id).not.toMatch(/Gymnasium|NTG|Jahrgangsstufe 1[02]/);
    }
  });

  it("uses chemically consistent values in the models", () => {
    expect(shellConfig(11)).toEqual([2, 8, 1]);
    expect(shellConfig(20)).toEqual([2, 8, 8, 2]);
    expect(configText(8)).toBe("1s² 2s² 2p⁴");
    expect([5, 6, 7, 8, 9, 10].map(unpairedElectrons)).toEqual([1, 2, 3, 2, 1, 0]);
    expect(unpairedElectrons(19)).toBe(1);
    expect([11, 12, 13, 7, 8, 17].map(ionCharge)).toEqual([1, 2, 3, -3, -2, -1]);
    expect(ionCharge(6)).toBeNull();
    for (const reaction of BALANCE_REACTIONS) expect(isBalanced(reaction, reaction.coefficients), reaction.words).toBe(true);
    expect(isBalanced(BALANCE_REACTIONS[2], [2, 3, 2])).toBe(false);
    const salt = (c: string, a: string) => saltFormula(CATIONS.find((x) => x.name === c)!, ANIONS.find((x) => x.name === a)!);
    expect(salt("Aluminium-Ion", "Oxid-Ion")).toBe("Al₂O₃");
    expect(salt("Calcium-Ion", "Phosphat-Ion")).toBe("Ca₃(PO₄)₂");
    expect(salt("Ammonium-Ion", "Sulfat-Ion")).toBe("(NH₄)₂SO₄");
    expect(salt("Eisen(III)-Ion", "Sulfat-Ion")).toBe("Fe₂(SO₄)₃");
    expect(salt("Magnesium-Ion", "Nitrat-Ion")).toBe("Mg(NO₃)₂");
    expect(saltMolarMass(CATIONS[0], ANIONS[0])).toBeCloseTo(58.44, 2);
    expect(SALT_FORMATIONS.map((s) => s.electrons)).toEqual([2, 4, 2, 6]);
    expect(deltaEN("O", "H")).toBe(1.4);
    expect(deltaEN("C", "H")).toBe(0.4);
    expect(vseprShape(2, 2)).toEqual({ name: "gewinkelt", angle: 104.5 });
    expect(vseprShape(3, 1)?.name).toBe("trigonal-pyramidal");
    expect(hydrocarbonName(4, 2, 2).name).toBe("But-2-en");
    expect(hydrocarbonName(6, 2, 4).name).toBe("Hex-2-en");
    expect(hydrocarbonName(3, 3, 1)).toMatchObject({ name: "Propin", formula: "C₃H₄" });
    expect(alcoholName(3, 2)).toBe("Propan-2-ol");
    expect(alcoholName(4, 4)).toBe("Butan-1-ol");
    expect(stoichMass(101.96, 101.96, 2, 4, 26.98)).toBeCloseTo(53.96, 2);
    expect(co2FromPetrol(1)).toBeCloseTo(2.28, 2);
    expect(co2FromPetrol(6)).toBeCloseTo(13.7, 1);
    expect(massShare({ N: 2, H: 4, O: 3 }, "N")).toBeCloseTo(35.0, 1);
    expect(massShare({ C: 1, O: 1, N: 2, H: 4 }, "N")).toBeCloseTo(46.7, 1);
    expect(STOICH_SCENARIOS.map((s) => s.context)).toEqual(["T", "alle", "ABU", "ABU", "alle"]);
    expect(filmThicknessNm(0.02, 15)).toBeCloseTo(1.13, 2);
    expect(avogadroEstimate(1.13)).toBeGreaterThan(1e23);
    expect(avogadroEstimate(1.13)).toBeLessThan(1e24);
  });
});
