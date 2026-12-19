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
import { LB_TITLES } from "../src/curriculum/helpers";
import { TRACKS, type Track } from "../src/model/types";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import { escRich } from "../src/text";

const LESSON_IDS = [
  // Etappe 1: LB 1 (T, ABU)
  "gefahrstoffe-laborregeln", "erkenntnisweg-fehler", "versuche-dokumentieren-auswerten", "stoff-teilchen-modelle",
  "modelle-organische-molekuele", "formelsprache-gleichgewichte", "teil-gesamtgleichungen", "quantitative-gesetzmaessigkeiten",
  "quellen-bewerten",
  // Etappe 2: LB 2 (T, ABU; vier Lektionen nur ABU)
  "funktionelle-gruppen-nomenklatur", "elementnachweis-organik", "erdoel-kohlenwasserstoffe", "loesemittel-wechselwirkungen",
  "halogenierung-mechanismen", "halogenkohlenwasserstoffe-bewerten", "aciditaet-alkohole-carbonsaeuren", "ester-veresterung",
  "ester-reversibilitaet",
  // Etappe 3: LB 3 (T, ABU; Puffer nur ABU)
  "reaktionsgeschwindigkeit", "reaktionsbedingungen", "katalysator", "chemisches-gleichgewicht", "massenwirkungsgesetz",
  "saeure-base-gleichgewichte", "saeurestaerke-alltagsprodukte", "ionenprodukt-ph-wert", "puffer-biologische-systeme",
  // Etappe 4: LB 4 (T, ABU; Korrosion nur ABU)
  "oxidationszahlen", "redoxteilgleichungen", "redox-vs-saeure-base", "alkohole-oxidieren", "aldehyde-ketone-nachweis",
  "edle-unedle-metalle", "korrosion-kontaktkorrosion", "korrosionsschutz", "spannungsreihe", "galvanische-zelle",
  "batterien-akkus",
];
const ABU_ONLY = [
  "elementnachweis-organik", "erdoel-kohlenwasserstoffe", "loesemittel-wechselwirkungen", "aciditaet-alkohole-carbonsaeuren",
  "puffer-biologische-systeme", "korrosion-kontaktkorrosion", "korrosionsschutz",
];
const ROWS: Record<Track, number> = { T: 32, ABU: 40 };
const PATH_LENGTH: Record<Track, number> = { T: 31, ABU: 38 };

/** ASCII-Notation, die in Lerntexten nicht mehr vorkommen darf. */
const ASCII_NOTATION = /(?:pK_[SB]|K_[cSBW]|E_A)/;

/** Alle Zeichenketten eines Lektionsobjekts, ohne Funktionen und ohne Zyklen. */
function stringsOf(value: unknown, seen = new WeakSet<object>(), out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (value && typeof value === "object") {
    if (seen.has(value)) return out;
    seen.add(value);
    for (const entry of Array.isArray(value) ? value : Object.values(value)) {
      stringsOf(entry, seen, out);
    }
  }
  return out;
}

describe("The two learning paths of Chemie 12 FOS", () => {
  it("shows indices as subscripts and never as ASCII notation", () => {
    for (const lesson of ALL_LESSONS) {
      for (const text of stringsOf(lesson)) {
        expect(text, lesson.id).not.toMatch(ASCII_NOTATION);
      }
    }
  });

  it("carries only balanced subscripts and superscripts", () => {
    for (const lesson of ALL_LESSONS) {
      for (const text of stringsOf(lesson)) {
        expect(escRich(text), `${lesson.id}: ${text.slice(0, 60)}`).not.toMatch(/&lt;\/?(?:sub|sup)&gt;/);
      }
    }
  });

  it("pins the 38 lesson ids in curriculum order", () => {
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual(LESSON_IDS);
    expect(STAGES.map((stage) => [stage.id, stage.lessons.length])).toEqual([
      ["arbeiten", 9], ["organik", 9], ["gleichgewicht", 9], ["redox", 11],
    ]);
  });

  it("gives each Ausbildungsrichtung exactly the lessons of its Fachlehrplan", () => {
    for (const track of TRACKS) expect(lessonsForTrack(track), track).toHaveLength(PATH_LENGTH[track]);
    for (const lesson of ALL_LESSONS) {
      expect(lesson.tracks, lesson.id).toEqual(ABU_ONLY.includes(lesson.id) ? ["ABU"] : ["T", "ABU"]);
    }
    for (const [index, stage] of STAGES.entries()) {
      expect(stageNumberForTrack(stage.id, "T")).toBe(index + 1);
      expect(stageNumberForTrack(stage.id, "ABU")).toBe(index + 1);
    }
    expect(lessonsForTrack("T").some((lesson) => ABU_ONLY.includes(lesson.id))).toBe(false);
  });

  it("maps every competence of every Fachlehrplan and every lesson of every path", () => {
    expect(coverage.rows).toHaveLength(72);
    for (const track of TRACKS) {
      const rows = coverage.rows.filter((row) => row.track === track);
      expect(rows, track).toHaveLength(ROWS[track]);
      expect(new Set(rows.map((row) => row.competence)).size).toBe(rows.length);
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
      expect(areas.map((area) => [area.lb, area.title])).toEqual(
        Object.entries(LB_TITLES[track]).map(([lb, title]) => [Number(lb), title]),
      );
      for (const lesson of path) {
        const lb = lesson.bindings[track]!;
        expect(areas.some((area) => area.lb === lb && area.title === LB_TITLES[track][lb]), `${track} LB ${lb}`).toBe(true);
      }
    }
  });

  it("keeps lessons complete, deep links distinct and the text conventions", () => {
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.id)).size).toBe(ALL_LESSONS.length);
    expect(new Set(STAGES.map((stage) => stage.accent)).size).toBe(STAGES.length);
    expect(continuationLesson("unbekannt", "T").id).toBe(LESSON_IDS[0]);
    expect(continuationLesson("puffer-biologische-systeme", "T").id).toBe(LESSON_IDS[0]);

    for (const lesson of ALL_LESSONS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(lesson.id)).hash).lessonId).toBe(lesson.id);
      expect(lesson.explanationHtml).toContain('class="example"');
      expect(lesson.explanationHtml).toContain('class="merke"');
      expect(lesson.diagram.parts).toHaveLength(3);
      expect(lesson.formulas.length).toBeGreaterThan(1);
      expect(new Set(lesson.quiz.options).size).toBe(3);
      expect(new Set(lesson.exercises.map((generator) => generator.id)).size).toBeGreaterThanOrEqual(2);
      expect(lesson.requiredCorrect).toBe(3);
      expect(lesson.lab.goals).toHaveLength(3);
      expect(lesson.lehrplan).toMatch(/^C12 LB [1-4] \((T|ABU)(, ABU)*\)/);
      expect(lesson.subtitle.length, lesson.id).toBeGreaterThan(10);
      expect(lesson.whyItMatters.length, lesson.id).toBeGreaterThan(40);
      const text = lesson.explanationHtml.replace(/<[^>]+>/g, " ");
      expect(text, lesson.id).not.toMatch(/\d\.\d/);
      expect(text, `${lesson.id}: real minus sign`).not.toMatch(/(^|[\s(:=>])-\d/);
      expect(text, lesson.id).not.toMatch(/Gymnasium|NTG|Sozialwesen|Jahrgangsstufe 1[13]/);
    }
  });
});
