import { yearPlan } from "../src/ui/modules";
import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import { ALL_LESSONS, continuationLesson, findLessonById, nextLesson, stagesFor } from "../src/curriculum";
import { checkTask } from "../src/exercises/checker";
import { fmt } from "../src/exercises/format";
import { createRng } from "../src/exercises/rng";
import { computeReadouts, defaultLabValues, enumerateLabGrid, reachedGoals, withChanges, applyAction } from "../src/lab/engine";
import { durchlaeufe, diskriminante } from "../src/lab/labs-programming";
import { groupRows, joinRows, selectArtikel } from "../src/lab/shop";
import { kontrast, dauerSekunden } from "../src/lab/labs-society";
import { extrema, raeuberBeute, bestand, median } from "../src/lab/labs-data";
import { druckerStatus, moore, leitungen } from "../src/lab/labs-systems";
import { bedarf, plan } from "../src/lab/labs-business";
import type { ExerciseTask } from "../src/model/types";
import { PATHS, PATH_TRACKS, isPath } from "../src/model/types";
import { isLessonComplete, mergeLearnerProgress, resetLearnerProgress, solvedCount } from "../src/storage/progress";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

/** Official area titles as the app shows them: without "(optional)" and with a uniform dash. */
const areaTitle = (title: string) =>
  title.replace(/ \(optional\)$/u, "").replace(" - ", " – ").replace("Material-und", "Material- und");

/**
 * Prose must use the decimal comma. Code (SQL, Python, Java) and IPv4
 * addresses legitimately contain points between digits, so they are removed
 * before the check.
 */
function prose(html: string): string {
  return html
    .replace(/<pre>[\s\S]*?<\/pre>/gu, " ")
    .replace(/<code>[\s\S]*?<\/code>/gu, " ")
    .replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b/gu, " ")
    .replace(/\*\s?\d+\.\d+/gu, " ");
}

describe("curriculum and navigation", () => {
  it("follows the official order, hours and compulsory modules of both courses", () => {
    for (const [path, stages, lessons] of [["W", 14, 35], ["T", 15, 38]] as const) {
      const course = stagesFor(path);
      expect(course).toHaveLength(stages);
      expect(course.flatMap((stage) => stage.lessons)).toHaveLength(lessons);
      const areas = coverage.areas.filter((area) => area.track === path);
      expect(course.map((stage) => stage.title)).toEqual(areas.map((area) => areaTitle(area.title)));
      expect(course.map((stage) => stage.module)).toEqual(areas.map((area) => area.lb));
      expect(course.map((stage) => stage.lehrplanLabel.match(/ca\. (\d+) Std\./u)?.[1])).toEqual(areas.map((area) => String(area.hours)));
      expect(course.filter((stage) => !stage.optional).map((stage) => stage.module)).toEqual(path === "W" ? [] : ["1", "2"]);
    }
    expect(ALL_LESSONS).toHaveLength(43);
    expect(nextLesson("bi13-formulare", "W")?.id).toBe("bi13-berichte");
    expect(nextLesson("bi13-diagramme", "W")?.id).toBe("bi13-struktogramm");
    expect(nextLesson("bi13-diagramme", "T")?.id).toBe("bi13-funktionen");
    expect(nextLesson("bi13-simulation", "T")?.id).toBe("bi13-ooa-klassen");
    expect(continuationLesson("bi13-testen", "T").id).toBe("bi13-wirkungsdiagramm");
    expect(continuationLesson("bi13-anomalien", "W").id).toBe("bi13-formulare");
    expect(continuationLesson("bi13-simulation", "W").id).toBe("bi13-simulation");
    expect(findLessonById("bi13-anomalien", "T")?.lesson.lehrplan).toMatch(/^Inf13 LB 3 \(T\)/u);
    expect(findLessonById("bi13-anomalien", "W")).toBeUndefined();
    expect(findLessonById("bi13-formulare", "W")?.lesson.lehrplan).toMatch(/^Inf13 LB 1 \(W, IW, S, ABU, GH\)/u);
    expect(findLessonById("bi13-formulare", "T")?.lesson.lehrplan).toMatch(/^Inf13 LB 5 \(T\)/u);
  });

  it("maps every official row to lessons of the right module and every lesson to a row", () => {
    const mapped = new Set<string>();
    for (const row of [...coverage.rows, ...coverage.contents]) {
      if (!isPath(row.track)) throw new Error(`Unknown course ${row.track}`);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        expect(findLessonById(id, row.track)?.lesson.module, `${row.track} ${id}`).toBe(row.lb);
        mapped.add(id);
      }
    }
    expect(mapped).toEqual(new Set(ALL_LESSONS.map(({ id }) => id)));
    for (const row of coverage.rows) {
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.evidence.length).toBeGreaterThan(40);
    }
    expect(coverage.rows).toHaveLength(96);
    expect(coverage.contents).toHaveLength(111);
  });

  it("requires the quick check, workshop and both exercise levels", () => {
    const progress = resetLearnerProgress();
    const lesson = ALL_LESSONS[0];
    const solved = lesson.exercises.map(({ id }) => id);
    progress.quizDone.push(lesson.id);
    progress.labGoals[lesson.id] = lesson.lab.goals.map(({ id }) => id);
    progress.solved[lesson.id] = { 1: solved, 2: [] };
    expect(isLessonComplete(progress, lesson)).toBe(false);
    progress.solved[lesson.id][2] = solved;
    expect(isLessonComplete(progress, lesson)).toBe(true);
    progress.labGoals[lesson.id] = [];
    expect(isLessonComplete(progress, lesson)).toBe(false);
  });

  it("merges completion across tabs without counting exercises twice", () => {
    const first = resetLearnerProgress();
    const second = resetLearnerProgress();
    first.solved["bi13-anomalien"] = { 1: ["verstehen"], 2: ["verstehen"] };
    second.solved["bi13-anomalien"] = { 1: ["verstehen", "anwenden"], 2: [] };
    const merged = mergeLearnerProgress(first, second);
    expect(solvedCount(merged, "bi13-anomalien", 1)).toBe(2);
    expect(solvedCount(merged, "bi13-anomalien", 2)).toBe(1);
  });
});

/** The input a learner would type for a correct answer, German style. */
function correctInputs(task: ExerciseTask): string[] {
  return task.fields.map((field) => {
    if (field.kind === "choice") return String(field.correctIndex);
    if (field.kind === "text") return field.answers[0];
    return fmt(field.answer, field.digits);
  });
}

function wrongInputs(task: ExerciseTask): string[] {
  return task.fields.map((field) => {
    if (field.kind === "choice") return String((field.correctIndex + 1) % field.options.length);
    if (field.kind === "text") return "falsch";
    return fmt(field.answer * 3 + 7, field.digits);
  });
}

describe.each(ALL_LESSONS)("$id", (lesson) => {
  it("has a worked example, a rule, terms and an explained quick check in German notation", () => {
    expect(lesson.explanationHtml).toContain('class="example"');
    expect(lesson.explanationHtml).toContain('class="merke"');
    expect(lesson.formulas.length).toBeGreaterThanOrEqual(4);
    expect(new Set(lesson.quiz.options).size).toBe(3);
    expect(lesson.quiz.explanation.length).toBeGreaterThan(20);
    expect(prose(lesson.explanationHtml)).not.toMatch(/\d\.\d/u);
    expect(lesson.explanationHtml).not.toMatch(/NaN|undefined/u);
    expect(lesson.whyItMatters.length).toBeGreaterThan(30);
  });

  it("starts the workshop with no goal reached, renders cleanly and proves every goal reachable", () => {
    const { lab } = lesson;
    const start = defaultLabValues(lab);
    expect(lab.goals).toHaveLength(3);
    expect(reachedGoals(lab, start)).toEqual([]);
    for (const values of enumerateLabGrid(lab, 5)) {
      const readout = computeReadouts(lab, values);
      expect(readout.result).toBeTruthy();
      for (const value of Object.values(readout)) expect(String(value)).not.toMatch(/NaN|undefined|Infinity/u);
      const svg = lab.view.render(values, readout);
      expect(svg).toContain("<svg");
      expect(svg).not.toMatch(/NaN|undefined|Infinity/u);
    }
    for (const goal of lab.goals) {
      const witness = lab.witnesses?.[goal.id] ?? {};
      expect(reachedGoals(lab, withChanges(lab, start, witness)).map(({ id }) => id)).toEqual([goal.id]);
    }
  });

  it("offers at least two task generators whose level changes the task and whose answers check", () => {
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(2);
    expect(lesson.requiredCorrect).toBe(lesson.exercises.length);
    for (const generator of lesson.exercises) {
      const prompts = { 1: new Set<string>(), 2: new Set<string>() };
      for (let seed = 1; seed <= 40; seed++) {
        for (const level of [1, 2] as const) {
          const task = generator.make(createRng(seed * 7919 + level), level);
          prompts[level].add(`${task.prompt} ${task.given.join(" ")}`);
          expect(task.fields.length).toBeGreaterThan(0);
          expect(task.steps.length).toBeGreaterThanOrEqual(3);
          expect(task.steps.at(-1)).toContain("<strong>");
          for (const field of task.fields) {
            if (field.kind === "choice") expect(new Set(field.options).size).toBe(field.options.length);
            if (field.kind === "number") {
              expect(Number.isFinite(field.answer)).toBe(true);
              for (const slip of field.slips ?? []) expect(Math.abs(slip.value - field.answer)).toBeGreaterThan(1e-6);
            }
          }
          expect(checkTask(task, correctInputs(task)).status).toBe("correct");
          expect(checkTask(task, wrongInputs(task)).status).toBe("wrong");
          const text = prose([task.prompt, task.formulaHint ?? "", ...task.steps, ...task.given,
            ...task.fields.flatMap((f) => (f.kind === "choice" ? f.options : [f.label]))].join(" "));
          expect(text).not.toMatch(/\d\.\d|(?:^|\s)-\s?\d|\d\s+-\s+\d|NaN|undefined/u);
        }
      }
      // Level 1 and Level 2 draw from different case pools.
      for (const prompt of prompts[1]) expect(prompts[2].has(prompt)).toBe(false);
      expect(prompts[1].size + prompts[2].size).toBeGreaterThanOrEqual(4);
    }
  });
});

describe("computed workshop models", () => {
  it("evaluates the shop queries the SQL workshops build", () => {
    expect(selectArtikel({ spalten: 1, bedingung: 1, grenze: 40, ordnung: 1 }).map((a) => a.bezeichnung)).toEqual(["Maus", "Lautsprecher", "Tastatur"]);
    expect(joinRows(0, 0)).toHaveLength(25);
    expect(joinRows(1, 0)).toHaveLength(5);
    expect(joinRows(2, 2).map((r) => r.kunde.name)).toEqual(["Lenz"]);
    expect(groupRows(2, 1, 0)).toEqual([
      { key: "Eingabe", value: 118.6 },
      { key: "Audio", value: 159.6 },
      { key: "Anzeige", value: 189 },
      { key: "Video", value: 59 },
    ]);
    expect(groupRows(1, 2, 3)).toEqual([{ key: "104", value: 5 }]);
    expect(groupRows(2, 1, 100).map((r) => r.key)).toEqual(["Eingabe", "Audio", "Anzeige"]);
    const mindest = findLessonById("bi13-sql-gruppen")!.lesson.lab.params.find((p) => p.key === "mindest");
    expect(mindest?.type === "range" && mindest.max).toBeGreaterThanOrEqual(189);
  });

  it("computes subnet addresses from the mask and shows net requirements in the bill of materials", () => {
    expect(druckerStatus({ oktett: 10, host: 255, maske: 16 }).ok).toBe(true);
    expect(druckerStatus({ oktett: 10, host: 255, maske: 24 }).text).toContain("Broadcast-Adresse");
    expect(druckerStatus({ oktett: 20, host: 255, maske: 24 }).text).toContain("anderen Netz");
    expect(druckerStatus({ oktett: 10, host: 0, maske: 24 }).text).toContain("Netzadresse");
    expect(druckerStatus({ oktett: 20, host: 50, maske: 16 }).ok).toBe(true);
    const lab = findLessonById("bi13-stueckliste")!.lesson.lab;
    const values = withChanges(lab, defaultLabValues(lab), { auftrag: 20, lagerLR: 20, lagerSp: 800 });
    const svg = lab.view.render(values, computeReadouts(lab, values));
    expect(svg).toContain("Speiche × 0");
    expect(svg).toContain("brutto 640");
    expect(svg).not.toContain("Speiche × 640");
  });

  it("computes contrast, brute force, growth, simulation and planning models", () => {
    expect(kontrast(0, 255)).toBeCloseTo(21, 6);
    expect(kontrast(110, 255)).toBeGreaterThan(4.5);
    expect(kontrast(150, 255)).toBeLessThan(3);
    expect(dauerSekunden(10, 6, 1)).toBeCloseTo(1e-4, 10);
    expect(moore(1989)).toBe(1177600);
    expect(leitungen(3, 6)).toBe(15);
    expect(bestand(1, 0.07, 10)).toBeCloseTo(196.715, 2);
    expect(bestand(2, 0.1, 21)).toBeGreaterThanOrEqual(900);
    expect(durchlaeufe(5, 2)).toBe(15);
    expect(durchlaeufe(8, 2)).toBe(10);
    expect(diskriminante(2, 4, 2)).toBe(0);
    expect(median([15, 25, 10, 40, 15, 999, 20, 30, 35])).toBe(25);
    const zyklus = extrema(raeuberBeute(0.6, 0.05, 10));
    expect(zyklus.minB).toBeGreaterThan(1);
    expect(zyklus.minR).toBeGreaterThan(1);
    expect(extrema(raeuberBeute(1, 1, 10)).minB).toBeLessThan(0);
    expect(bedarf({ auftrag: 30, lagerLR: 10, lagerSp: 400 })).toMatchObject({ laufraederNetto: 50, speichenNetto: 1200 });
    expect(plan({ b: 2, c: 5, d: 2 }).dauer).toBe(10);
  });

  it("steps the interest loop with its action buttons and stops at the end condition", () => {
    const lab = findLessonById("bi13-schleifen")!.lesson.lab;
    let values = withChanges(lab, defaultLabValues(lab), { p: 5, faktor: 1 });
    for (let i = 0; i < 30; i++) values = applyAction(lab, values, "durchlauf");
    expect(values.n).toBe(15);
    expect(reachedGoals(lab, values).map(({ id }) => id)).toEqual(["doppelt"]);
    expect(applyAction(lab, values, "neu").n).toBe(0);
  });
});

describe("ZAM cell", () => {
  it("pins lesson ids, ULIDs, curricula per course, prerequisites and deep links", () => {
    const pinned: Record<string, string> = contract.ids;
    const ids = new Set(cell.atoms.map(({ id }) => id));
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(ALL_LESSONS.map(({ id }) => id)).toEqual(contract.lessons);
    expect(cell.atoms.map(({ slug }) => slug)).toEqual(contract.lessons);
    const allIds = cell.atoms.flatMap((atom) => [atom.id, ...atom.practice_items.map(({ id }) => id)]);
    expect(new Set(allIds).size).toBe(43 + 131);
    expect(allIds.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/u.test(id))).toBe(true);
    for (const atom of cell.atoms) {
      expect(atom.id).toBe(pinned[`atom:${atom.slug}`]);
      expect(atom.title).toBe(findLessonById(atom.slug)?.lesson.title);
      expect(atom.source_link).toBe(lessonLink(atom.slug));
      expect(atom.practice_items.length).toBeGreaterThanOrEqual(3);
      const official = atom.curricula.filter(({ provider }) => provider === "lehrplanplus-bayern");
      expect(official.map((entry) => [entry.track, entry.topic_code])).toEqual(PATHS.flatMap((path) => {
        const found = findLessonById(atom.slug, path);
        return found ? PATH_TRACKS[path].map((track) => [track, `lb${found.lesson.module}`]) : [];
      }));
      for (const { atom_id } of atom.prerequisites) expect(ids.has(atom_id)).toBe(true);
      for (const item of atom.practice_items) {
        expect(item.id).toBe(pinned[item.slug]);
        expect(item.source_link).toBe(atom.source_link);
        expect(item.question.length).toBeGreaterThan(10);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.options[0]).toBe(item.concept);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[1]).not.toBe(item.concept);
        } else {
          expect(item.sample_solution).toBeTruthy();
        }
      }
    }
    expect(cell).not.toHaveProperty("retired_items");
    expect(cell.atoms.flatMap(({ practice_items }) => practice_items).some((item) => "replaces" in item)).toBe(false);
    expect(parseTrainingDeepLink("#lesson=bi13-sql-join&level=2")).toEqual({ lessonId: "bi13-sql-join", level: 2 });
  });
});

describe("BOS module selection", () => {
  it("counts mandatory hours once and ignores modules from other courses", () => {
    expect(yearPlan("W", ["db-sql", "unknown"]).hours).toBe(0);
    expect(yearPlan("T", ["modellbildung", "software"]).remaining).toBe(32);
    expect(yearPlan("T", ["db-entwicklung", "db-sql", "db-sql"]).remaining).toBe(0);
    expect(yearPlan("W", ["projekt", "software", "ooa"]).remaining).toBe(0);
    expect(yearPlan("T", ["projekt", "netze"]).remaining).toBe(-8);
  });

  it("keeps every prerequisite and curriculum binding within the learner's track", () => {
    expect(PATH_TRACKS).toEqual({ W: ["W", "IW", "S", "ABU", "GH"], T: ["T"] });
    expect(coverage.tracks).toEqual(PATH_TRACKS);
    for (const path of PATHS) {
      for (const stage of stagesFor(path)) {
        for (const lesson of stage.lessons) expect(lesson.tracks).toEqual(PATH_TRACKS[path]);
      }
    }
    for (const atom of cell.atoms) {
      for (const binding of atom.curricula.filter((entry) => entry.track)) {
        expect(binding).toMatchObject({ school_type: "bos", grade: 13, subject: "informatik" });
        for (const edge of atom.prerequisites) {
          const prerequisite = cell.atoms.find((candidate) => candidate.id === edge.atom_id)!;
          expect(prerequisite.curricula.some((entry) => entry.track === binding.track)).toBe(true);
        }
      }
    }
  });
});
