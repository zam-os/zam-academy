import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import legacy from "../replaces-de-by.json";
import { ALL_LESSONS, continuationLesson, findLessonById, nextLesson, stagesFor } from "../src/curriculum";
import { checkTask } from "../src/exercises/checker";
import { createRng } from "../src/exercises/rng";
import { applyAction, computeReadouts, defaultLabValues, enumerateLabGrid, reachedGoals, withChanges } from "../src/lab/engine";
import { addBits, dfsOrder, euclidTrace, fullAdder, hanoiMoves } from "../src/lab/models";
import { registerTrace } from "../src/lab/register";
import { PATHS, isPath } from "../src/model/types";
import { mergeLearnerProgress, resetLearnerProgress, solvedCount } from "../src/storage/progress";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

describe("curriculum and navigation", () => {
  it("uses the published area order and course-specific lesson totals", () => {
    for (const [path, stages, count] of [["gA", 6, 15], ["eA", 7, 22], ["spaet", 6, 14]] as const) {
      expect(stagesFor(path)).toHaveLength(stages);
      expect(stagesFor(path).flatMap(({ lessons }) => lessons)).toHaveLength(count);
      expect(stagesFor(path).map(({ title }) => title)).toEqual(
        coverage.areas.filter((area) => area.track === path).map(({ title }) => title),
      );
    }
    expect(nextLesson("inf12-tiefensuche", "gA")?.id).toBe("inf12-listen");
    expect(nextLesson("inf12-tiefensuche", "spaet")?.id).toBe("inf12-dijkstra");
    expect(continuationLesson("inf12-register", "spaet").id).toBe("inf12-klassen");
    expect(continuationLesson("inf12-register", "eA").id).toBe("inf12-register");
    expect(findLessonById("inf12-schutzziele", "eA")?.lesson.lehrplan).toMatch(/LB 6/u);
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

  it("merges completion across tabs without counting exercises twice", () => {
    const first = resetLearnerProgress();
    const second = resetLearnerProgress();
    first.solved["inf12-rekursion"] = { 1: ["trace"], 2: ["trace"] };
    second.solved["inf12-rekursion"] = { 1: ["trace", "justify"], 2: [] };
    const merged = mergeLearnerProgress(first, second);
    expect(solvedCount(merged, "inf12-rekursion", 1)).toBe(2);
    expect(solvedCount(merged, "inf12-rekursion", 2)).toBe(1);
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
      expect(reachedGoals(lab, withChanges(lab, start, witness)).map(({ id }) => id)).toEqual([goal.id]);
    }
  });

  it("offers and checks distinct guided and transfer cases for both tasks", () => {
    const allPrompts = new Set<string>();
    for (const generator of lesson.exercises) {
      for (const level of [1, 2] as const) {
        const task = generator.make(createRng(42), level);
        allPrompts.add(task.prompt);
        const field = task.fields[0];
        if (field.kind !== "choice") throw new Error("Missing choice");
        expect(new Set(field.options).size).toBe(3);
        expect(checkTask(task, [String(field.correctIndex)]).status).toBe("correct");
        expect(checkTask(task, [String((field.correctIndex + 1) % 3)]).status).toBe("wrong");
        expect(task.steps).toHaveLength(3);
        expect([task.prompt, task.formulaHint, ...task.steps, ...field.options].join(" "))
          .not.toMatch(/\d\.\d|(?:^|\s)-\s?\d|\d\s+-\s+\d/u);
      }
    }
    expect(allPrompts.size).toBe(4);
  });
});

describe("computed workshop models", () => {
  it("uses decreasing Euclid arguments and returns a reachable basis", () => {
    expect(euclidTrace(18, 12)).toEqual([[18, 12], [12, 6], [6, 0]]);
    expect(euclidTrace(6, 0)).toEqual([[6, 0]]);
  });

  it("moves each Hanoi disk legally and empties the start peg", () => {
    for (const n of [0, 1, 2, 3, 4]) {
      const pegs: Record<string, number[]> = { A: Array.from({ length: n }, (_, i) => n - i), B: [], C: [] };
      const moves = hanoiMoves(n);
      expect(moves).toHaveLength(2 ** n - 1);
      for (const move of moves) {
        const [from, to] = move.split(" → ");
        const disk = pegs[from].pop();
        expect(disk).toBeDefined();
        expect(disk!).toBeLessThan(pegs[to].at(-1) ?? Infinity);
        pegs[to].push(disk!);
      }
      expect(pegs.A).toEqual([]);
      expect(pegs.C).toHaveLength(n);
    }
  });

  it("marks graph cycles and follows the selected neighbour order", () => {
    expect(dfsOrder(0, false)).toEqual([0, 1, 3, 2]);
    expect(dfsOrder(0, true)).toEqual([0, 2, 1, 3]);
    expect(dfsOrder(2, false)).toEqual([2]);
  });

  it("distinguishes carry and signed overflow and checks the full-adder truth table", () => {
    expect(addBits(5, 4, 4)).toEqual({ bits: 9, value: -7, carry: false, overflow: true });
    expect(addBits(15, 1, 4)).toEqual({ bits: 0, value: 0, carry: true, overflow: false });
    expect(addBits(10, 11, 4)).toEqual({ bits: 5, value: 5, carry: true, overflow: true });
    for (let mask = 0; mask < 8; mask++) {
      const input = [mask & 1, (mask >> 1) & 1, (mask >> 2) & 1] as const;
      const result = fullAdder(...input);
      expect(result.sum + 2 * result.carry).toBe(input.reduce((sum, bit) => sum + bit, 0));
    }
  });

  it("traces conditional and unconditional branches and handles entry on the boundary", () => {
    expect(registerTrace(3, 1).filter(({ instruction }) => instruction === "SUB 11").map(({ accumulator }) => accumulator)).toEqual([2, 1, 0]);
    expect(registerTrace(3, 1).at(-1)?.instruction).toBe("HALT");
    expect(registerTrace(0, 1).map(({ instruction }) => instruction)).toEqual(["LOAD 10", "JZ 4", "HALT"]);
    expect(registerTrace(3, 2, 12)).toHaveLength(12);
    expect(registerTrace(3, 2, 12).some(({ instruction }) => instruction === "HALT")).toBe(false);
  });
  it("uses the chosen program and memory in each register workshop station", () => {
    const lab = findLessonById("inf12-register")!.lesson.lab;
    const start = defaultLabValues(lab);
    const observe = (values: ReturnType<typeof defaultLabValues>) => computeReadouts(lab, values).result;
    const step = (values: ReturnType<typeof defaultLabValues>) => applyAction(lab, values, "next-instruction");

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
    expect(new Set(allIds).size).toBe(86);
    expect(allIds.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
    for (const atom of cell.atoms) {
      expect(atom.id).toBe(pinned[`atom:${atom.slug}`]);
      expect(atom.title).toBe(findLessonById(atom.slug)?.lesson.title);
      expect(atom.source_link).toBe(lessonLink(atom.slug));
      const official = atom.curricula.filter(({ provider }) => provider === "lehrplanplus-bayern");
      expect(official.map(({ track, topic_code }) => [track, topic_code])).toEqual(PATHS.flatMap((path) => {
        const found = findLessonById(atom.slug, path);
        return found ? [[path, `lb${found.lesson.module}`]] : [];
      }));
      for (const { atom_id } of atom.prerequisites) expect(ids.has(atom_id)).toBe(true);
      for (const item of atom.practice_items) {
        expect(item.id).toBe(pinned[item.slug]);
        expect(item.source_link).toBe(atom.source_link);
        if ("fast_check" in item) expect(item.fast_check?.options[0]).toBe(item.concept);
        if (item.tier === "tier2_synthesis") expect(item.sample_solution).toBeTruthy();
      }
    }
    expect(parseTrainingDeepLink("#lesson=inf12-register&level=2")).toEqual({ lessonId: "inf12-register", level: 2 });
  });

  it("transfers only the two approved retrievals to their pinned successors", () => {
    expect(legacy.status).toBe("approved");
    expect(legacy.approved).toBe("2026-12-11");
    expect(legacy.summary).toEqual({ A: 2, B: 0, C: 12 });
    expect(legacy.existing_transfers).toHaveLength(2);
    const items = cell.atoms.flatMap(({ practice_items }) => practice_items);
    const transfers = items.flatMap((item) => (item.replaces ?? []).map((oldId) => [oldId, item.slug]));
    expect(transfers.sort()).toEqual(legacy.rows.filter(({ action }) => action === "replace")
      .map((row) => [row.de_by_id, row.academy_slug]).sort());
    expect(transfers).toHaveLength(2);
    expect(legacy.rows.filter(({ action }) => action === "keep-active")).toHaveLength(12);
    expect(cell).not.toHaveProperty("retired_items");
  });
});
