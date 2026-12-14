import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import {
  ALL_LESSONS,
  continuationLesson,
  findLessonById,
  nextLesson,
  STAGES,
  stagesFor,
} from "../src/curriculum";
import { checkTask } from "../src/exercises/checker";
import { createRng } from "../src/exercises/rng";
import {
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
  reachedGoals,
  withChanges,
} from "../src/lab/engine";
import { lbForPath, TRACKS } from "../src/model/types";
import { mergeLearnerProgress, resetLearnerProgress, solvedCount } from "../src/storage/progress";
import { renderConceptExplorerHtml } from "../src/ui/concept-explorer";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

describe("curriculum and track navigation", () => {
  it("orders compulsory Lernbereiche first for each BOS 12 track", () => {
    const wStages = stagesFor("W");
    const tStages = stagesFor("T");
    expect(wStages).toHaveLength(16);
    expect(tStages).toHaveLength(14);
    expect(wStages[0].id).toBe("db-entwurf");
    expect(wStages[1].id).toBe("db-sql");
    expect(tStages[0].id).toBe("softwareentwicklung");
    expect(tStages[1].id).toBe("db-entwurf");
    expect(wStages.flatMap((s) => s.lessons)).toHaveLength(32);
    expect(tStages.flatMap((s) => s.lessons)).toHaveLength(29);
    expect(tStages.some((s) => s.id === "modellbildung" || s.id === "ooa")).toBe(false);
    expect(continuationLesson("inf12-mod-wirkungsplan-systeme", "T").id).toBe(
      "inf12-se-analyse-darstellung",
    );
    expect(continuationLesson("inf12-db-listen-anomalien", "T").id).toBe(
      "inf12-db-listen-anomalien",
    );
    expect(nextLesson("inf12-se-doku-tests", "T")?.id).toBe("inf12-db-listen-anomalien");
    expect(nextLesson("inf12-db-normalformen", "W")?.id).toBe("inf12-sql-tabellen-select");
  });

  it("uses unique stage numbers 1..16 and consistent inline SVG icons", () => {
    expect(STAGES.map((s) => s.stageNumber).sort((a, b) => a - b)).toEqual(
      Array.from({ length: 16 }, (_, i) => i + 1),
    );
    for (const stage of STAGES) {
      expect(stage.icon).toContain("<svg");
      expect(stage.hours).toBeGreaterThan(0);
    }
  });

  it("covers every cited row with a lesson on its track and official LB", () => {
    for (const row of [...coverage.rows, ...coverage.contents]) {
      const path = row.track === "T" ? "T" : "W";
      for (const id of row.lessons) {
        const found = findLessonById(id);
        expect(found, id).toBeDefined();
        if (!found) continue;
        expect(lbForPath(found.lesson, path), `${id} (${row.track})`).toBe(row.lb);
        expect(found.lesson.tracks, id).toContain(TRACKS[path][0]);
      }
    }
  });

  it("merges distinct exercise completion across tabs without duplicates", () => {
    const first = resetLearnerProgress();
    const second = resetLearnerProgress();
    first.solved["inf12-db-listen-anomalien"] = { 1: ["anomalien-erkennen"], 2: ["redundanz-rechnen"] };
    second.solved["inf12-db-listen-anomalien"] = {
      1: ["anomalien-erkennen", "redundanz-rechnen"],
      2: [],
    };
    const merged = mergeLearnerProgress(first, second);
    expect(solvedCount(merged, "inf12-db-listen-anomalien", 1)).toBe(2);
    expect(solvedCount(merged, "inf12-db-listen-anomalien", 2)).toBe(1);
  });
});

describe.each(ALL_LESSONS)("$id", (lesson) => {
  it("has worked example, merke rule, 3-part SVG concept explorer, terms and 3 unique quiz choices", () => {
    expect(lesson.explanationHtml).toContain('class="example"');
    expect(lesson.explanationHtml).toContain('class="merke"');
    expect(lesson.conceptDiagram.parts).toHaveLength(3);
    const explorerHtml = renderConceptExplorerHtml(lesson.conceptDiagram);
    expect(explorerHtml).toContain("<svg");
    expect(explorerHtml).toContain('data-concept-node="0"');
    expect(explorerHtml).toContain('data-concept-node="2"');
    expect(lesson.formulas.length).toBeGreaterThan(1);
    expect(new Set(lesson.quiz.options).size).toBe(3);
    expect(lesson.quiz.explanation).not.toBe("");
  });

  it("renders valid SVG across sampled states, starts with 0 goals reached, and reaches all 3 goals via witnesses", () => {
    const { lab } = lesson;
    const start = defaultLabValues(lab);
    expect(lab.goals).toHaveLength(3);
    expect(reachedGoals(lab, start)).toEqual([]);
    for (const values of enumerateLabGrid(lab)) {
      const readouts = computeReadouts(lab, values);
      for (const value of Object.values(readouts)) {
        if (typeof value === "number") expect(Number.isFinite(value)).toBe(true);
        else expect(value.length).toBeGreaterThan(0);
      }
      const svg = lab.view.render(values, readouts);
      expect(svg).toContain("<svg");
      expect(svg).not.toMatch(/NaN|>undefined</);
    }
    for (const goal of lab.goals) {
      const witness = lab.witnesses?.[goal.id];
      expect(witness, `missing witness for ${lesson.id}:${goal.id}`).toBeDefined();
      const values = withChanges(lab, start, witness ?? {});
      const hit = reachedGoals(lab, values).map((g) => g.id);
      expect(hit, `${lesson.id}:${goal.id}`).toContain(goal.id);
    }
  });

  it("generates valid Level 1 and Level 2 exercises across 40 seeds", () => {
    expect(lesson.exercises.length).toBeGreaterThanOrEqual(2);
    for (const generator of lesson.exercises) {
      const levelPrompts: Record<1 | 2, Set<string>> = { 1: new Set(), 2: new Set() };
      for (const level of [1, 2] as const) {
        for (let seed = 1; seed <= 40; seed++) {
          const task = generator.make(createRng(seed), level);
          levelPrompts[level].add(task.prompt);
          expect(task.steps.length).toBeGreaterThanOrEqual(2);
          const field = task.fields[0];
          if (field.kind === "choice") {
            expect(new Set(field.options).size).toBe(3);
            expect(checkTask(task, [String(field.correctIndex)]).status).toBe("correct");
            expect(checkTask(task, [String((field.correctIndex + 1) % 3)]).status).toBe("wrong");
          } else if (field.kind === "number") {
            const rounded = field.answer.toFixed(field.digits);
            expect(checkTask(task, [rounded]).status).toBe("correct");
            expect(checkTask(task, [rounded.replace(".", ",")]).status).toBe("correct");
            expect(checkTask(task, [String(field.answer + 9999)]).status).toBe("wrong");
            for (const slip of field.slips ?? []) {
              const tol = field.absTolerance ?? 1e-9;
              expect(
                Math.abs(slip.value - field.answer),
                `${lesson.id}:${generator.id} L${level} seed ${seed} slip equals answer`,
              ).toBeGreaterThan(tol);
            }
          } else {
            expect(checkTask(task, [field.answers[0]]).status).toBe("correct");
            expect(checkTask(task, ["___falsch___"]).status).toBe("wrong");
          }
          const combined = [task.prompt, task.formulaHint ?? "", ...task.steps].join(" ");
          expect(combined).not.toMatch(/(?:^|\s)-\s?\d|\d\s+-\s+\d/u);
        }
        expect(levelPrompts[level].size).toBeGreaterThanOrEqual(2);
      }
      // Level 1 and Level 2 produce distinct tasks
      const overlap = [...levelPrompts[1]].filter((p) => levelPrompts[2].has(p));
      expect(overlap.length).toBeLessThan(levelPrompts[1].size);
    }
  });

  it("uses German decimal commas in prose (allowing documented IPv4/SQL/code tokens)", () => {
    const prose = [
      lesson.title,
      lesson.subtitle,
      lesson.whyItMatters,
      lesson.explanationHtml.replace(/<pre>[\s\S]*?<\/pre>/gu, "").replace(/<code>[\s\S]*?<\/code>/gu, ""),
      ...lesson.formulas.flatMap((entry) => [entry.name, entry.quantities]),
      lesson.quiz.question,
      ...lesson.quiz.options,
      lesson.quiz.explanation,
    ].join(" ");
    const allowed = prose
      .replaceAll("10.0.0.10", "")
      .replaceAll("14.12.2026", "")
      .replaceAll("15.05.", "")
      .replaceAll("CC BY-SA 4.0", "")
      .replaceAll("1.000", "")
      .replaceAll("1.190", "")
      .replaceAll("1.752", "")
      .replaceAll("1.900", "")
      .replaceAll("2.000", "")
      .replaceAll("2.500", "")
      .replaceAll("2.850", "")
      .replaceAll("2.975", "")
      .replaceAll("4.750", "")
      .replaceAll("5.000", "")
      .replaceAll("8.400", "");
    expect(allowed).not.toMatch(/\d\.\d/u);
  });
});

describe("ZAM review cell", () => {
  it("pins 32 atoms and 96 cards with valid ULIDs, BOS 12 track bindings, deep links and DAG prerequisites", () => {
    const atomIds = new Set(cell.atoms.map((a) => a.id));
    const pinned: Record<string, string> = contract.ids;
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(ALL_LESSONS.map((l) => l.id)).toEqual(contract.lessons);
    expect(cell.atoms.map((a) => a.slug)).toEqual(contract.lessons);

    const allIds = cell.atoms.flatMap((a) => [a.id, ...a.practice_items.map((i) => i.id)]);
    expect(allIds).toHaveLength(128);
    expect(new Set(allIds).size).toBe(128);
    expect(allIds.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);

    for (const atom of cell.atoms) {
      const found = findLessonById(atom.slug);
      expect(found, atom.slug).toBeDefined();
      if (!found) continue;
      expect(atom.id).toBe(pinned[`atom:${atom.slug}`]);
      expect(atom.title).toBe(found.lesson.title);
      expect(atom.source_link).toBe(lessonLink(atom.slug));

      const official = atom.curricula.filter((c) => c.provider === "lehrplanplus-bayern");
      expect(official.map((c) => c.track)).toEqual(found.lesson.tracks);
      for (const binding of official) {
        expect(binding.school_type).toBe("bos");
        expect(binding.grade).toBe(12);
        expect(binding.subject).toBe("informatik");
        const path = binding.track === "T" ? "T" : "W";
        expect(binding.topic_code).toBe(`lb${lbForPath(found.lesson, path)}`);
      }
      for (const { atom_id } of atom.prerequisites) {
        expect(atomIds.has(atom_id)).toBe(true);
      }

      expect(atom.practice_items.map((i) => i.tier)).toEqual([
        "tier1_fast",
        "tier1_fast",
        "tier2_synthesis",
      ]);
      for (const item of atom.practice_items) {
        expect(item.id).toBe(pinned[item.slug]);
        expect(item.source_link).toBe(atom.source_link);
        expect(parseTrainingDeepLink(new URL(item.source_link).hash)).toEqual({
          lessonId: atom.slug,
        });
        expect(item.choice_distractors).toHaveLength(2);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0]).toBe(item.concept);
        } else {
          expect(item.sample_solution?.length).toBeGreaterThan(80);
        }
      }
    }
  });
});
