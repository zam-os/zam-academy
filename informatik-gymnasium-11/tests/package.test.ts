import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import legacy from "../replaces-de-by.json";
import { ALL_LESSONS, continuationLesson, findLessonById, nextLesson, stagesFor } from "../src/curriculum";
import { checkTask } from "../src/exercises/checker";
import { createRng } from "../src/exercises/rng";
import { computeReadouts, defaultLabValues, enumerateLabGrid, reachedGoals, withChanges } from "../src/lab/engine";
import { mergeLearnerProgress, resetLearnerProgress, solvedCount } from "../src/storage/progress";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";
import databases from "./fixtures/de-by-gymnasium-11-informatik-datenbanken-normalisierung-sql-joins-acid-kvt.json";
import algorithms from "./fixtures/de-by-gymnasium-11-informatik-sortieralgorithmen-komplexitaet-graphen-dijkstra-kvt.json";
import cryptography from "./fixtures/de-by-gymnasium-12-informatik-kryptographie-rsa-diffie-hellman-digitale-signatur-kvt.json";
import networks from "./fixtures/de-by-gymnasium-12-informatik-rechnernetze-osi-modell-tcp-ip-routing-dns-kvt.json";

describe("curriculum and navigation", () => {
  it("keeps the correct stages and next lesson for each track", () => {
    const ntg = stagesFor("NTG");
    const late = stagesFor("late");
    expect(ntg.map(({ id }) => id)).toEqual(["graphen", "codierung", "netzwerke", "ki", "vertiefung"]);
    expect(late.map(({ id }) => id)).toEqual(["algorithmik", "codierung", "netzwerke", "ki"]);
    expect(ntg.flatMap(({ lessons }) => lessons)).toHaveLength(18);
    expect(late.flatMap(({ lessons }) => lessons)).toHaveLength(16);
    expect(continuationLesson("inf11-http-client", "late").id).toBe("inf11-variablen");
    expect(continuationLesson("inf11-perzeptron", "late").id).toBe("inf11-perzeptron");
    expect(nextLesson("inf11-web-datenschutz", "late")?.id).toBe("inf11-ki-verfahren");
    expect(nextLesson("inf11-web-datenschutz", "NTG")?.id).toBe("inf11-http-client");
  });

  it("varies the position of correct workshop choices, including within a lesson", () => {
    const positions = ALL_LESSONS.map(({ lab }) => lab.goals.map(({ id }) => {
      const control = lab.params.find((param) => param.key === id);
      if (control?.type !== "choice") throw new Error(`Missing choice for ${id}`);
      return control.options.findIndex((option) => option.value === lab.witnesses?.[id]?.[id]);
    }));
    expect(positions.flat()).not.toContain(-1);
    expect(new Set(positions.flat())).toEqual(new Set([0, 1]));
    expect(positions.some((lesson) => new Set(lesson).size > 1)).toBe(true);
  });

  it("covers every cited row with a lesson on its track and in its learning area", () => {
    for (const row of [...coverage.rows, ...coverage.contents]) {
      for (const id of row.lessons) {
        const { lesson } = findLessonById(id) ?? {};
        expect(lesson, id).toBeDefined();
        expect(lesson?.module, id).toBe(row.lb);
        expect(lesson?.tracks, id).toContain(row.track === "NTG" ? "NTG" : "HG");
      }
    }
  });

  it("merges distinct exercise completion across tabs without counting duplicates", () => {
    const first = resetLearnerProgress();
    const second = resetLearnerProgress();
    first.solved["inf11-graphen"] = { 1: ["predict"], 2: ["predict"] };
    second.solved["inf11-graphen"] = { 1: ["predict", "explain"], 2: [] };
    const merged = mergeLearnerProgress(first, second);
    expect(solvedCount(merged, "inf11-graphen", 1)).toBe(2);
    expect(solvedCount(merged, "inf11-graphen", 2)).toBe(1);
  });
});

describe.each(ALL_LESSONS)("$id", (lesson) => {
  it("has a worked example, rule, terms and unique quiz choices", () => {
    expect(lesson.explanationHtml).toContain('class="example"');
    expect(lesson.explanationHtml).toContain('class="merke"');
    expect(lesson.formulas.length).toBeGreaterThan(1);
    expect(new Set(lesson.quiz.options).size).toBe(3);
    expect(lesson.quiz.explanation).not.toBe("");
  });

  it("draws every legal workshop state and makes all objectives reachable from the controls", () => {
    const { lab } = lesson;
    const start = defaultLabValues(lab);
    expect(lab.goals).toHaveLength(3);
    expect(reachedGoals(lab, start)).toEqual([]);
    for (const values of enumerateLabGrid(lab)) {
      const readout = computeReadouts(lab, values);
      expect(readout.result).toBeTruthy();
      const svg = lab.view.render(values, readout);
      expect(svg).toContain("<svg");
      expect(svg).not.toMatch(/NaN|>undefined</);
    }
    for (const goal of lab.goals) {
      const witness = lab.witnesses?.[goal.id] ?? {};
      const values = withChanges(lab, start, witness);
      expect(values).toEqual(witness);
      expect(reachedGoals(lab, values).map((current) => current.id)).toEqual([goal.id]);
    }
  });

  it("varies guided and transfer prompts without mixing cases between exercises", () => {
    const prompts = new Set<string>();
    for (const generator of lesson.exercises) {
      for (const level of [1, 2] as const) {
        const variants = new Set<string>();
        for (let seed = 1; seed <= 40; seed++) {
          const task = generator.make(createRng(seed), level);
          variants.add(task.prompt);
          expect(generator.make(createRng(seed), level, task.prompt).prompt).not.toBe(task.prompt);
          const field = task.fields[0];
          if (field.kind !== "choice") throw new Error("Missing choice");
          expect(new Set(field.options).size).toBe(3);
          expect(checkTask(task, [String(field.correctIndex)]).status).toBe("correct");
          expect(checkTask(task, [String((field.correctIndex + 1) % 3)]).status).toBe("wrong");
          expect(task.steps).toHaveLength(3);
          expect([task.prompt, task.formulaHint, ...task.steps, ...field.options].join(" "))
            .not.toMatch(/\d\.\d|(?:^|\s)-\s?\d|\d\s+-\s+\d/u);
        }
        expect(variants.size).toBe(2);
        for (const prompt of variants) {
          expect(prompts.has(prompt)).toBe(false);
          prompts.add(prompt);
        }
      }
    }
  });

  it("uses decimal commas in learner explanations, with the documentation IPv4 address allowed", () => {
    const prose = [lesson.title, lesson.subtitle, lesson.whyItMatters, lesson.explanationHtml,
      ...lesson.formulas.flatMap((entry) => [entry.name, entry.html, entry.quantities]),
      lesson.quiz.question, ...lesson.quiz.options, lesson.quiz.explanation].join(" ");
    expect(prose.replaceAll("192.0.2.10", "")).not.toMatch(/\d\.\d/u);
  });
});

describe("ZAM review cell", () => {
  it("pins lesson and card IDs, deep links, track bindings and prerequisites", () => {
    const ids = new Set(cell.atoms.map((atom) => atom.id));
    const pinned: Record<string, string> = contract.ids;
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(ALL_LESSONS.map(({ id }) => id)).toEqual(contract.lessons);
    expect(cell.atoms.map(({ slug }) => slug)).toEqual(contract.lessons);
    const allIds = cell.atoms.flatMap((atom) => [atom.id, ...atom.practice_items.map(({ id }) => id)]);
    expect(new Set(allIds).size).toBe(66);
    expect(allIds.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
    for (const atom of cell.atoms) {
      const found = findLessonById(atom.slug);
      expect(atom.id).toBe(pinned[`atom:${atom.slug}`]);
      expect(atom.title).toBe(found?.lesson.title);
      expect(atom.source_link).toBe(lessonLink(atom.slug));
      const official = atom.curricula.filter(({ provider }) => provider === "lehrplanplus-bayern");
      expect(official.map(({ track }) => track)).toEqual(found?.lesson.tracks);
      expect(official.every(({ grade, topic_code }) => grade === 11 && topic_code === `lb${found?.stage.module}`)).toBe(true);
      for (const { atom_id } of atom.prerequisites) expect(ids.has(atom_id)).toBe(true);
      expect(atom.practice_items.map(({ tier }) => tier)).toEqual(["tier1_fast", "tier2_synthesis"]);
      for (const item of atom.practice_items) {
        expect(item.id).toBe(pinned[item.slug]);
        expect(item.source_link).toBe(atom.source_link);
        expect(parseTrainingDeepLink(new URL(item.source_link).hash)).toEqual({ lessonId: atom.slug });
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0]).toBe(item.concept);
        } else {
          expect(item.sample_solution?.length).toBeGreaterThan(60);
        }
      }
    }
  });

  it("accounts for every legacy item and declares only the approved transfers", () => {
    const old = [databases, algorithms, cryptography, networks].flatMap((tile) =>
      tile.atoms.flatMap((atom) => atom.practice_items.map((item) => [tile.tile_id, item.id].join("/"))));
    expect(legacy.sources.map(({ tile_id }) => tile_id)).toEqual(
      [databases, algorithms, cryptography, networks].map(({ tile_id }) => tile_id),
    );
    for (const { file, sha256, source_path, version } of legacy.sources) {
      expect(file).toMatch(/^tests\/fixtures\/de-by-/);
      expect(sha256).toMatch(/^[a-f0-9]{64}$/);
      expect(source_path).toBe(file.replace("/fixtures/", "/fixtures/curriculum/"));
      expect(version).toMatch(/^\d+\.\d+\.\d+$/);
    }
    expect(legacy.status).toBe("approved");
    expect(legacy.approved).toBe("2026-12-06");
    expect(legacy.rows.map((row) => [row.de_by_cell, row.de_by_id].join("/")).sort()).toEqual(old.sort());
    expect(legacy.summary).toEqual({ A: 2, B: 0, C: 14 });
    expect("retired_items" in cell).toBe(false);
    const newCards = cell.atoms.flatMap((atom) => atom.practice_items);
    for (const row of legacy.rows) {
      expect(row.reason).toBeTruthy();
      if (row.category === "C") {
        expect(row.action).toBe("keep-active");
        expect(row.academy_slug).toBeNull();
      } else {
        expect(["A", "B"]).toContain(row.category);
        expect(row.action).toBe("replace");
        expect(typeof row.academy_slug).toBe("string");
      }
    }
    expect(newCards.flatMap((item) => "replaces" in item ? [[item.slug, item.replaces]] : []).sort()).toEqual(
      legacy.rows.filter((row) => row.category === "A").map((row) => [row.academy_slug, [row.de_by_id]]).sort(),
    );
  });
});
