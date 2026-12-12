import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import legacy from "../replaces-de-by.json";
import {
  ALL_LESSONS,
  continuationLesson,
  findLessonById,
  nextLesson,
  stagesFor,
} from "../src/curriculum";
import { checkTask, wrongAnswerHint } from "../src/exercises/checker";
import { createRng } from "../src/exercises/rng";
import {
  applyAction,
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
  reachedGoals,
  withChanges,
} from "../src/lab/engine";
import { cluster, train, ancestors } from "../src/lab/learning";
import { suffix, tape } from "../src/lab/languages";
import { sortCount, searchCount } from "../src/lab/models";
import { registerTrace } from "../src/lab/register";
import { PATHS, isPath } from "../src/model/types";
import {
  isLessonComplete,
  mergeLearnerProgress,
  resetLearnerProgress,
  solvedCount,
} from "../src/storage/progress";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

describe("curriculum and navigation", () => {
  it("uses the published area order and course-specific lesson totals", () => {
    for (const [path, stages, count] of [
      ["gA", 4, 14],
      ["eA", 4, 23],
    ] as const) {
      expect(stagesFor(path)).toHaveLength(stages);
      expect(stagesFor(path).flatMap(({ lessons }) => lessons)).toHaveLength(count);
      expect(stagesFor(path).map(({ title }) => title)).toEqual(
        coverage.areas.filter((area) => area.track === path).map(({ title }) => title),
      );
    }
    expect(nextLesson("inf13-dea", "gA")?.id).toBe("inf13-klammern");
    expect(nextLesson("inf13-dea", "eA")?.id).toBe("inf13-nea");
    expect(continuationLesson("inf13-register", "eA").id).toBe("inf13-sensor");
    expect(continuationLesson("inf13-register", "gA").id).toBe("inf13-register");
    expect(findLessonById("inf13-lernen", "eA")?.lesson.lehrplan).toMatch(/LB 2/u);
  });

  it("maps official rows in both directions inside the right course and area", () => {
    const mapped = new Set<string>();
    for (const row of [...coverage.rows, ...coverage.contents]) {
      if (!isPath(row.track)) throw new Error(`Unknown course ${row.track}`);
      for (const id of row.lessons) {
        expect(findLessonById(id, row.track)?.lesson.module, id).toBe(row.lb);
        mapped.add(id);
      }
    }
    expect(mapped).toEqual(new Set(ALL_LESSONS.map(({ id }) => id)));
  });

  it("requires the check, workshop and both exercise levels", () => {
    const lesson = ALL_LESSONS[0];
    const p = resetLearnerProgress();
    p.quizDone.push(lesson.id);
    p.labGoals[lesson.id] = lesson.lab.goals.map((g) => g.id);
    p.solved[lesson.id] = { 1: ["trace", "justify"], 2: ["trace"] };
    expect(isLessonComplete(p, lesson)).toBe(false);
    p.solved[lesson.id][2].push("justify");
    expect(isLessonComplete(p, lesson)).toBe(true);
  });

  it("merges completion across tabs without counting exercises twice", () => {
    const first = resetLearnerProgress();
    const second = resetLearnerProgress();
    first.solved["inf13-sprache"] = { 1: ["trace"], 2: ["trace"] };
    second.solved["inf13-sprache"] = { 1: ["trace", "justify"], 2: [] };
    const merged = mergeLearnerProgress(first, second);
    expect(solvedCount(merged, "inf13-sprache", 1)).toBe(2);
    expect(solvedCount(merged, "inf13-sprache", 2)).toBe(1);
  });
});

describe.each(ALL_LESSONS)("$id", (lesson) => {
  it("includes a worked example, a rule, terms and an explained short check", () => {
    expect(lesson.explanationHtml).toContain('class="example"');
    expect(lesson.explanationHtml).toContain('class="merke"');
    expect(lesson.formulas).toHaveLength(3);
    expect(new Set(lesson.quiz.options).size).toBe(3);
    expect(lesson.quiz.explanation).not.toBe("");
    expect(lesson.explanationHtml).not.toMatch(/\d\.\d/u);
  });

  it("renders legitimate model states and reaches all three goals through controls", () => {
    const { lab } = lesson;
    const start = defaultLabValues(lab);
    expect(lab.goals).toHaveLength(3);
    expect(reachedGoals(lab, start)).toEqual([]);
    for (const values of enumerateLabGrid(lab)) {
      const readout = computeReadouts(lab, values);
      expect(readout.result).toBeTruthy();
      const svg = lab.view.render(values, readout);
      expect(svg).toContain("<svg");
      expect(svg).not.toMatch(/NaN|undefined/u);
    }
    for (const goal of lab.goals) {
      const witness = lab.witnesses?.[goal.id] ?? {};
      let state = withChanges(lab, start, witness);
      for (const action of goal.witnessActions ?? []) {
        expect(reachedGoals(lab, state)).toEqual([]);
        state = applyAction(lab, state, action);
      }
      expect(reachedGoals(lab, state).map(({ id }) => id)).toEqual([goal.id]);
    }
  });

  it("offers and checks distinct guided and transfer cases for both tasks", () => {
    const allPrompts = new Set<string>();
    for (const generator of lesson.exercises) {
      for (const level of [1, 2] as const) {
        let previous: string | undefined;
        for (const seed of [42, 43, 44, 45]) {
          const task = generator.make(createRng(seed), level, previous);
          expect(task.prompt).not.toBe(previous);
          previous = task.prompt;
          allPrompts.add(task.prompt);
          const field = task.fields[0];
          if (field.kind !== "choice") throw new Error("Missing choice");
          expect(new Set(field.options).size).toBe(3);
          expect(checkTask(task, [String(field.correctIndex)]).status).toBe("correct");
          const hints = new Set<string>();
          for (const [index, option] of field.options.entries()) {
            if (index === field.correctIndex) continue;
            const result = checkTask(task, [String(index)]);
            expect(result.status).toBe("wrong");
            const hint = wrongAnswerHint(task, result);
            expect(hint).toBe(field.slips.find((slip) => slip.value === option)?.hint);
            expect(hint.length).toBeGreaterThan(10);
            hints.add(hint);
          }
          expect(hints.size).toBe(2);
          expect(task.steps).toHaveLength(3);
          expect([task.prompt, task.formulaHint, ...task.steps, ...field.options].join(" ")).not.toMatch(
            /\d\.\d|(?:^|\s)-\s?\d|\d\s+-\s+\d/u,
          );
        }
      }
    }
    expect(allPrompts.size).toBe(8);
  });
});

describe("computed workshop models", () => {
  it("recognizes the suffix and exposes the bad transition", () => {
    for (let i = 1; i < 256; i++) {
      const word = i.toString(2).slice(1).replaceAll("0", "a").replaceAll("1", "b");
      expect(suffix(word).at(-1) === 2).toBe(word.endsWith("ab"));
    }
    expect(suffix("aab", true).at(-1)).not.toBe(2);
  });

  it("checks parity and carry propagation including left extension", () => {
    for (let n = 0; n < 128; n++) {
      const word = n.toString(2);
      expect(tape(word, false).at(-1)?.state).toBe(word.split("1").length % 2 ? "Ja" : "Nein");
      expect(tape(word, true).at(-1)?.cells.join("").replaceAll("□", "")).toBe((n + 1).toString(2));
    }
  });

  it("traces grouping, inference and held-out predictions", () => {
    expect(cluster([1, 2, 8, 9], 2, 5).centers).toEqual([1.5, 8.5]);
    expect(cluster([1, 2, 8, 15], 2, 1).centers).toEqual([1, 25 / 3]);
    expect(cluster([1, 2, 8, 15], 3, 5).groups).toEqual([0, 1, 2, 2]);
    expect(ancestors(["AB", "BC", "AD"], "A")).toEqual(["B", "C", "D"]);
    const mse = (b: boolean) => train(1, 4, b).reduce((s, p) => s + (p.y - p.target) ** 2, 0) / 4;
    expect(mse(false)).toBeLessThan(mse(true));
  });

  it("checks key comparisons, early exit and the measurement action", () => {
    expect(sortCount([3, 1, 4, 2], true)).toEqual({ sorted: [1, 2, 3, 4], count: 5 });
    expect(sortCount([1, 2, 3, 4], false).count).toBe(3);
    expect(sortCount([4, 3, 2, 1], false).count).toBe(6);
    expect(searchCount(32, 32)).toBe(32);
    const lab = findLessonById("inf13-laufzeit")!.lesson.lab;
    const measured = applyAction(lab, defaultLabValues(lab), "measure");
    expect(measured.micros).toBeGreaterThanOrEqual(0);
    expect(withChanges(lab, measured, { p0: 1 }).micros).toBe(-1);
  });

  it("traces conditional and unconditional branches and handles entry on the boundary", () => {
    expect(
      registerTrace(3, 1)
        .filter(({ instruction }) => instruction === "SUB 11")
        .map(({ accumulator }) => accumulator),
    ).toEqual([2, 1, 0]);
    expect(registerTrace(3, 1).at(-1)?.instruction).toBe("HALT");
    expect(registerTrace(0, 1).map(({ instruction }) => instruction)).toEqual([
      "LOAD 10",
      "JZ 4",
      "HALT",
    ]);
    expect(registerTrace(3, 2, 12)).toHaveLength(12);
    expect(registerTrace(3, 2, 12).some(({ instruction }) => instruction === "HALT")).toBe(false);
  });
  it.each([
    [0, "first", 1, "LOAD 10. Akkumulator 12"],
    [1, "second", 3, "HALT. Akkumulator 0"],
    [2, "third", 2, "SUB 11. Akkumulator 2"],
  ] as const)(
    "credits register station %i only after its instruction executes",
    (trial, key, steps, result) => {
      const lab = findLessonById("inf13-register")!.lesson.lab;
      const start = defaultLabValues(lab);
      for (const option of [0, 1, 2]) {
        // Inactive stations may still have the correct program selected.
        let state = withChanges(lab, start, { trial, first: 2, second: 2, third: 2, [key]: option });
        for (let cycle = 0; cycle <= 12; cycle++) {
          const completed = option === 2 && cycle >= steps;
          expect(reachedGoals(lab, state).map((g) => g.id)).toEqual(completed ? [key] : []);
          if (option === 2 && cycle === steps)
            expect(computeReadouts(lab, state).result).toContain(result);
          state = applyAction(lab, state, "next-instruction");
        }
        expect(reachedGoals(lab, applyAction(lab, state, "restart-program"))).toEqual([]);
        expect(reachedGoals(lab, withChanges(lab, state, { trial: (trial + 1) % 3 }))).toEqual([]);
      }
    },
  );

  it("uses the chosen program and memory in each register workshop station", () => {
    const lab = findLessonById("inf13-register")!.lesson.lab;
    const start = defaultLabValues(lab);
    const observe = (values: ReturnType<typeof defaultLabValues>) => computeReadouts(lab, values).result;
    const step = (values: ReturnType<typeof defaultLabValues>) =>
      applyAction(lab, values, "next-instruction");

    expect(observe(step(start))).toMatch(/LOAD \[10\].*Akkumulator 7/u);
    expect(observe(step(withChanges(lab, start, { first: 2 })))).toMatch(/LOAD 10.*Akkumulator 12/u);

    const zero = withChanges(lab, start, { trial: 1, second: 2 });
    expect(observe(step(zero))).toMatch(/LOAD 10.*Akkumulator 0.*Status Z 1/u);
    expect(observe(step(step(zero)))).toMatch(/JZ 4.*Nächste Adresse 4/u);
    const halted = step(step(step(zero)));
    expect(observe(halted)).toMatch(/Befehl HALT.*Akkumulator 0/u);
    expect(step(halted)).toEqual(halted);

    const zeroWrong = withChanges(lab, halted, { second: 1 });
    expect(zeroWrong.cycle).toBe(0);
    expect(observe(step(step(zeroWrong)))).toMatch(/SUB 11.*Akkumulator −1/u);
    expect(observe(step(step(step(zeroWrong))))).toMatch(/JZ 4.*Nächste Adresse 3/u);

    const three = withChanges(lab, halted, { trial: 2, third: 2 });
    expect(observe(step(three))).toMatch(/LOAD 10.*Akkumulator 3/u);
    expect(observe(step(step(three)))).toMatch(/SUB 11.*Akkumulator 2/u);
    const addition = withChanges(lab, three, { third: 0 });
    expect(observe(step(step(addition)))).toMatch(/ADD 11.*Akkumulator 4/u);
    expect(applyAction(lab, halted, "restart-program")).toEqual(zero);
  });
});

describe("review cell and legacy planning", () => {
  it("pins lesson IDs, ULIDs, prerequisite references and deep links", () => {
    const pinned: Record<string, string> = contract.ids;
    const ids = new Set(cell.atoms.map(({ id }) => id));
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(ALL_LESSONS.map(({ id }) => id)).toEqual(contract.lessons);
    const allIds = cell.atoms.flatMap((atom) => [atom.id, ...atom.practice_items.map(({ id }) => id)]);
    expect(new Set(allIds).size).toBe(75);
    expect(allIds.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
    for (const atom of cell.atoms) {
      expect(atom.id).toBe(pinned[`atom:${atom.slug}`]);
      expect(atom.title).toBe(findLessonById(atom.slug)?.lesson.title);
      expect(atom.source_link).toBe(lessonLink(atom.slug));
      const official = atom.curricula.filter(({ provider }) => provider === "lehrplanplus-bayern");
      expect(official.map(({ track, topic_code }) => [track, topic_code])).toEqual(
        PATHS.flatMap((path) => {
          const found = findLessonById(atom.slug, path);
          return found ? [[path, `lb${found.lesson.module}`]] : [];
        }),
      );
      for (const { atom_id } of atom.prerequisites) expect(ids.has(atom_id)).toBe(true);
      for (const item of atom.practice_items) {
        expect(item.id).toBe(pinned[item.slug]);
        expect(item.source_link).toBe(atom.source_link);
        if ("fast_check" in item) expect(item.fast_check?.options[0]).toBe(item.concept);
        if (item.tier === "tier2_synthesis") expect(item.sample_solution).toBeTruthy();
      }
    }
    expect(parseTrainingDeepLink("#lesson=inf13-register&level=2")).toEqual({
      lessonId: "inf13-register",
      level: 2,
    });
  });

  it("transfers only the approved atomic retrievals and keeps all other histories active", () => {
    expect(legacy.status).toBe("approved");
    expect(legacy.approved).toBe("2026-12-12");
    expect(legacy.summary).toEqual({ A: 3, B: 0, C: 5 });
    expect(new Set(legacy.rows.map((r) => r.de_by_id)).size).toBe(8);
    const items: Array<{ slug: string; replaces?: string[] }> = cell.atoms.flatMap(
      ({ practice_items }) => practice_items,
    );
    const transfers = items.flatMap((item) => (item.replaces ?? []).map((old) => [old, item.slug]));
    expect(transfers.sort()).toEqual([
      ["01K8GD70000000000000000J03", "inf13-dea-abruf"],
      ["01K8GD80000000000000000J01", "inf13-halten-abruf"],
      ["01K8GD80000000000000000J03", "inf13-np-abruf"],
    ]);
    expect(cell).not.toHaveProperty("retired_items");
    const approved = legacy.rows.filter((row) => row.category === "A");
    expect(approved.map((r) => r.academy_slug)).toEqual([
      "inf13-halten-abruf",
      "inf13-np-abruf",
      "inf13-dea-abruf",
    ]);
    for (const row of approved) {
      expect(row.action).toBe("replace");
      expect(transfers).toContainEqual([row.de_by_id, row.academy_slug]);
      expect(items.filter((i) => i.slug === row.academy_slug)).toHaveLength(1);
    }
    expect(legacy.rows.filter((r) => r.category === "C" && r.action === "keep-active")).toHaveLength(5);
  });
});
