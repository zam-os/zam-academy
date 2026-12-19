import { describe, expect, it } from "vitest";
import coverage from "../coverage.json";
import {
  ALL_LESSONS,
  continuationLesson,
  findLessonById,
  nextLesson,
  previousLesson,
  STAGES,
} from "../src/curriculum";
import { quizOrder } from "../src/exercises/quiz-order";
import { FIGURES } from "../src/figures";
import { heroBannerSvg, stageIconSvg } from "../src/figures/icons";
import {
  applyAction,
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
  reachedGoals,
  withChanges,
} from "../src/lab/engine";
import type { LabValues } from "../src/model/types";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import { LESSON_IDS } from "./lesson-ids";

const MODULES = ["1", "2", "3"] as const;

describe("LehrplanPLUS Informatik R9 and M9", () => {
  it("has twelve stable lessons and one differently coloured stage per Lernbereich", () => {
    expect(STAGES.map((stage) => stage.module)).toEqual([...MODULES]);
    expect(new Set(STAGES.map((stage) => stage.accent)).size).toBe(3);
    expect(ALL_LESSONS.map((lesson) => lesson.id)).toEqual([...LESSON_IDS]);
    expect(new Set(ALL_LESSONS.map((lesson) => lesson.lab.kind)).size).toBe(12);
    expect(heroBannerSvg()).toContain("<svg");
    for (const stage of STAGES) {
      expect(stage.stageNumber).toBe(MODULES.indexOf(stage.module) + 1);
      expect(stageIconSvg(stage.icon)).toContain("<svg");
      for (const lesson of stage.lessons) {
        expect(lesson.module).toBe(stage.module);
        expect(lesson.stageId).toBe(stage.id);
        expect(lesson.tracks).toEqual(["R", "M"]);
      }
    }
  });

  it("has explanations, interactive 3-part SVG figures, quick checks, key terms and two practice strands per lesson", () => {
    const usedFigures = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      expect(lesson.lehrplan).toMatch(/^R9 und M9 · LB [1-3] · /);
      expect(lesson.explanationHtml).toContain('<div class="example">');
      expect(lesson.explanationHtml).toContain('<div class="merke">');
      expect(lesson.explanationHtml).not.toMatch(/<iframe|youtube|vimeo/i);
      expect(lesson.formulas.length).toBeGreaterThanOrEqual(3);
      expect(new Set(lesson.exercises.map((generator) => generator.id)).size).toBe(2);
      expect(lesson.requiredCorrect).toBe(3);
      expect(new Set(lesson.quiz.options).size).toBe(3);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(40);
      expect([...quizOrder(lesson)].sort((a, b) => a - b)).toEqual([0, 1, 2]);
      // Strip inline <code> blocks and dotted IPv4 literals before checking German decimal comma & minus conventions.
      const cleanProse = (raw: string) =>
        raw
          .replace(/<code>[\s\S]*?<\/code>/g, " ")
          .replace(/<[^>]+>/g, " ")
          .replace(/\b\d{1,3}(?:\.\d{1,3}){2,3}\b/g, " ");
      const proseTexts = [
        lesson.explanationHtml,
        lesson.quiz.question,
        ...lesson.quiz.options,
        lesson.quiz.explanation,
        ...lesson.formulas.flatMap((f) => [f.name, f.html, f.quantities]),
        lesson.lab.title,
        lesson.lab.intro,
        ...lesson.lab.goals.map((g) => g.text),
      ];
      for (const text of proseTexts) {
        expect(cleanProse(text), lesson.id).not.toMatch(/\d\.\d|(^|[\s(:=>])-\d/);
      }

      const fig = FIGURES[lesson.figureId];
      expect(fig, `${lesson.id}: figureId ${lesson.figureId}`).toBeDefined();
      usedFigures.add(lesson.figureId);
      const markup = fig.draw();
      expect(markup).toContain("<svg");
      expect(markup).not.toMatch(/NaN|undefined|Infinity/);
      expect([...markup.matchAll(/data-part="/g)]).toHaveLength(3);
      expect(cleanProse(fig.defaultPartInfo), lesson.figureId).not.toMatch(/\d\.\d|(^|[\s(:=>])-\d/);
    }
    expect(usedFigures.size).toBe(Object.keys(FIGURES).length);
  });

  it("maps all seven competencies and seven content bullets in each track to the right stage", () => {
    expect(coverage.optional_lessons).toEqual([]);
    for (const track of ["R", "M"]) {
      const rows = coverage.rows.filter((row) => row.track === track);
      const contents = coverage.contents.filter((row) => row.track === track);
      expect(rows).toHaveLength(7);
      expect(contents).toHaveLength(7);
      expect(rows.filter((row) => row.status === "implemented")).toHaveLength(4);
      expect(rows.filter((row) => row.status === "supported")).toHaveLength(3);
      for (const row of rows) expect(["implemented", "supported"]).toContain(row.status);
      for (const [index, lb] of MODULES.entries()) {
        expect(rows.filter((row) => row.lb === lb)).toHaveLength([3, 2, 2][index]);
        expect(contents.filter((row) => row.lb === lb)).toHaveLength([3, 2, 2][index]);
      }
      for (const row of [...rows, ...contents]) {
        expect(row.lessons.length).toBeGreaterThan(0);
        const lessons = row.lessons.map((id) => findLessonById(id)?.lesson);
        expect(lessons.map((lesson) => lesson?.module)).toContain(row.lb);
        for (const lesson of lessons)
          expect(lesson?.curriculumModules, lesson?.id).toContain(row.lb);
      }
      expect(new Set(rows.flatMap((row) => row.lessons))).toEqual(new Set(LESSON_IDS));
    }
  });

  it("resolves each Academy link to a lesson and handles navigation at both ends", () => {
    expect(previousLesson(LESSON_IDS[0])).toBeUndefined();
    expect(nextLesson(LESSON_IDS[0])?.id).toBe(LESSON_IDS[1]);
    expect(nextLesson(LESSON_IDS.at(-1)!)).toBeUndefined();
    expect(continuationLesson("unknown-id").id).toBe(LESSON_IDS[0]);
    for (const id of LESSON_IDS) {
      expect(parseTrainingDeepLink(new URL(lessonLink(id)).hash + "&level=2")).toEqual({
        lessonId: id,
        level: 2,
      });
    }
    expect(parseTrainingDeepLink("#lesson=<script>&level=9")).toEqual({});
  });
});

type Move = [Partial<LabValues>, ...string[]];

const witnesses: Record<(typeof LESSON_IDS)[number], Move[]> = {
  "ms9-lokales-netzwerk": [
    [{ auftrag: 0, geraet: 1, medium: 0 }, "test"],
    [{ auftrag: 1, geraet: 2, medium: 1 }, "test"],
    [{ auftrag: 2, geraet: 3, medium: 2 }, "test"],
  ],
  "ms9-ip-adressen": [
    [{ pcB: 2, ziel: 0 }, "send"],
    [{ pcB: 1, ziel: 0 }, "send"],
    [{ pcB: 2, ziel: 1 }, "send"],
  ],
  "ms9-vermeintliche-anonymitaet": [
    [{ modus: 0, aktion: 0 }, "trace"],
    [{ modus: 1, aktion: 0 }, "trace"],
    [{ modus: 1, name: 1, aktion: 1 }, "trace"],
  ],
  "ms9-url-dns-http-https": [
    [{}, "step", "step", "step"],
    [{ proto: 0, seite: 1, mitleser: 1 }, "step", "step", "step", "step"],
    [{ proto: 1, seite: 1, mitleser: 1 }, "run"],
  ],
  "ms9-tabellen-funktionen": [
    [{ fn: 1, menge: 8, preis: 3 }],
    [{ fn: 0, menge: 8, preis: 3 }],
    [{ fn: 3, menge: 7, preis: 2.5 }],
  ],
  "ms9-prozent-haeufigkeit-geometrie": [
    [{ modell: 0, preis: 80, rabatt: 25 }],
    [{ modell: 1, stimmenA: 10, stimmenB: 4 }],
    [{ modell: 2, seiteA: 3, seiteB: 4 }],
  ],
  "ms9-wenn-funktion": [
    [{ szenario: 0, wert: 50, op: 1 }],
    [{ szenario: 1, wert: 12, op: 0 }],
    [{ szenario: 2, wert: 40, op: 1 }],
  ],
  "ms9-diagramme-waehlen": [
    [{ datensatz: 0, typ: 3, radAnteil: 50 }],
    [{ datensatz: 1, typ: 4 }],
    [{ datensatz: 2, typ: 1 }],
  ],
  "ms9-objekte-bausteine": [
    [{}, "step"],
    [{ schritte: 2, ausweichen: 1 }, "run"],
    [{ schritte: 4, ausweichen: 1, sammeln: 1 }, "run"],
  ],
  "ms9-variablen-ein-ausgabe": [
    [{ geheim: 0, tipp: 5 }, "submit"],
    [{ geheim: 0, tipp: 15 }, "submit"],
    [{ geheim: 0, tipp: 12 }, "submit"],
  ],
  "ms9-teilmethoden-strukturieren": [
    [{ bauweise: 0, runden: 3 }, "run"],
    [{ bauweise: 1, runden: 2 }, "step", "step"],
    [{ bauweise: 1, runden: 3, bonus: 1 }, "run"],
  ],
  "ms9-spiel-testen-optimieren": [
    [{ grenzeFix: 1 }, "runTest"],
    [{ eingabeFix: 1 }, "runTest"],
    [{ grenzeFix: 1, eingabeFix: 1, resetFix: 1 }, "runTest"],
  ],
};

function operate(id: (typeof LESSON_IDS)[number], [changes, ...actions]: Move) {
  const lab = findLessonById(id)!.lesson.lab;
  const setup = withChanges(lab, defaultLabValues(lab), changes);
  const values = actions.reduce((state, button) => applyAction(lab, state, button), setup);
  const readouts = computeReadouts(lab, values);
  const drawing = lab.view.render(values, readouts);
  return { values, readouts, drawing, reached: reachedGoals(lab, values, readouts) };
}

describe("Live inline-SVG workshops", () => {
  for (const id of LESSON_IDS) {
    it(`${id} starts with no goal reached and reaches all three goals via learner controls`, () => {
      const lab = findLessonById(id)!.lesson.lab;
      expect(reachedGoals(lab, defaultLabValues(lab))).toEqual([]);
      expect(lab.goals).toHaveLength(3);
      expect(witnesses[id]).toHaveLength(3);
      witnesses[id].forEach((move, index) => {
        expect(operate(id, move).reached.map((entry) => entry.id)).toContain(lab.goals[index].id);
      });
    });

    it(`${id} renders finite readouts and valid SVG across sampled settings and actions`, () => {
      const lab = findLessonById(id)!.lesson.lab;
      for (const setup of enumerateLabGrid(lab, 3)) {
        const states = [
          setup,
          ...(lab.actions ?? []).map((action) => applyAction(lab, setup, action.id)),
        ];
        for (const state of states) {
          const readouts = computeReadouts(lab, state);
          for (const value of Object.values(readouts)) {
            if (typeof value === "number") expect(Number.isFinite(value)).toBe(true);
            else expect(value).not.toMatch(/NaN|undefined|Infinity/);
          }
          const svgMarkup = lab.view.render(state, readouts);
          expect(svgMarkup).toContain("<svg");
          expect(svgMarkup).not.toMatch(/NaN|undefined|Infinity/);
        }
      }
    });
  }

  it("verifies domain behaviour of network, spreadsheet, chart and programming workshops", () => {
    // IP conflict vs WAN public IP
    expect(operate("ms9-ip-adressen", [{ pcB: 1 }, "send"]).readouts.pruefung).toContain(
      "Adresskonflikt",
    );
    expect(operate("ms9-ip-adressen", [{ pcB: 2, ziel: 1 }, "send"]).readouts.absender).toContain(
      "198.51.100.7",
    );

    // DNS + HTTP leak vs HTTPS cipher
    expect(
      operate("ms9-url-dns-http-https", [{ proto: 0, seite: 1, mitleser: 1 }, "run"]).drawing,
    ).toContain("pw=geheim9");
    expect(
      operate("ms9-url-dns-http-https", [{ proto: 1, seite: 1, mitleser: 1 }, "run"]).drawing,
    ).toContain("Zertifikat geprüft");

    // Spreadsheet function cells cleanly separated: D2 (PRODUKT), D5 (SUMME), D6 (QUOTIENT/RUNDEN)
    expect(operate("ms9-tabellen-funktionen", [{ fn: 1 }]).readouts.formel).toBe("D2: =PRODUKT(B2; C2)");
    expect(operate("ms9-tabellen-funktionen", [{ fn: 0 }]).readouts.formel).toBe("D5: =SUMME(D2:D4)");
    expect(operate("ms9-tabellen-funktionen", [{ fn: 2 }]).readouts.formel).toBe("D6: =QUOTIENT(D5; 10)");
    expect(operate("ms9-tabellen-funktionen", [{ fn: 3 }]).readouts.formel).toBe("D6: =RUNDEN(D5/3; 2)");

    // Discount model states decimal percent-format storage ($C$1 = 0,25) consistently with =B2*(1-$C$1)
    const discount = operate("ms9-prozent-haeufigkeit-geometrie", [{ modell: 0, preis: 80, rabatt: 25 }]);
    expect(discount.readouts.hauptwert).toBe("60 €");
    expect(discount.readouts.zusatz).toContain("$C$1 = 0,25");
    expect(discount.drawing).toContain("$C$1=0,25 (25 %)");

    // Survey strip uses identical 1-decimal precision as formula bar (8/2/6 => 50 % · 12,5 % · 37,5 %, never 101 %)
    const survey = operate("ms9-prozent-haeufigkeit-geometrie", [{ modell: 1, stimmenA: 8, stimmenB: 2 }]);
    expect(survey.reached.map((g) => g.id)).toContain("haeufigkeit-50");
    expect(survey.drawing).toContain(">A: 50 %<");
    expect(survey.drawing).toContain(">12,5 %<");
    expect(survey.drawing).toContain(">C: 37,5 %<");
    expect(survey.drawing).not.toContain(">B: 13 %<");
    expect(survey.drawing).not.toContain(">C: 38 %<");

    // Proportional 50% = 180° in pie chart AND 1:1 temperature slider without scaling mismatch
    expect(
      operate("ms9-diagramme-waehlen", [{ datensatz: 0, typ: 3, radAnteil: 50 }]).readouts.kennzahl,
    ).toContain("180°");
    const temp = operate("ms9-diagramme-waehlen", [{ datensatz: 1, typ: 4, tempMo: 25 }]);
    expect(temp.readouts.kennzahl).toBe("Mo: 25 °C");
    expect(temp.drawing).toContain(">25°C<");

    // WENN boundary > vs >=
    expect(operate("ms9-wenn-funktion", [{ szenario: 1, wert: 12, op: 0 }]).readouts.ausgabe).toBe(
      "üben",
    );
    expect(operate("ms9-wenn-funktion", [{ szenario: 1, wert: 12, op: 1 }]).readouts.ausgabe).toBe(
      "bestanden",
    );

    // Submethod edit count 1 vs 3 and total points 6
    const sub = operate("ms9-teilmethoden-strukturieren", [
      { bauweise: 1, runden: 3, bonus: 1 },
      "run",
    ]);
    expect(sub.readouts.punkte).toBe("6 Punkte");
    expect(sub.readouts.stellen).toContain("1 Stelle");

    // Game debug test suite 0/3 -> 3/3
    expect(operate("ms9-spiel-testen-optimieren", [{}, "runTest"]).readouts.quote).toBe(
      "0 von 3 Tests grün",
    );
    expect(
      operate("ms9-spiel-testen-optimieren", [
        { grenzeFix: 1, eingabeFix: 1, resetFix: 1 },
        "runTest",
      ]).readouts.quote,
    ).toBe("3 von 3 Tests grün");
  });
});
