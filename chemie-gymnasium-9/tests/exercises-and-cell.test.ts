import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import cell from "../cell.json";
import mapping from "../replaces-de-by.json";
import { ALL_LESSONS, findLessonById, lessonsForTrack, STAGES } from "../src/curriculum/index";
import { checkTask, parseNumber, wrongAnswerHint } from "../src/exercises/checker";
import { createRng, seedFrom } from "../src/exercises/rng";
import {
  isLessonComplete,
  isStageComplete,
  loadLearnerProgress,
  mergeLearnerProgress,
  overallStats,
  resetLearnerProgress,
  saveLearnerProgress,
  STORAGE_KEY,
} from "../src/storage/progress";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";
import { LESSON_IDS } from "./lesson-ids";
import legacyPseRaw from "./fixtures/de-by-gymnasium-8-chemie-pse-ionenbindung-elektronenpaarbindung-kvt.json?raw";
import legacyRedoxRaw from "./fixtures/de-by-gymnasium-9-chemie-redoxreaktionen-oxidationszahlen-elektrochemie-kvt.json?raw";
import legacyPse from "./fixtures/de-by-gymnasium-8-chemie-pse-ionenbindung-elektronenpaarbindung-kvt.json";
import legacyRedox from "./fixtures/de-by-gymnasium-9-chemie-redoxreaktionen-oxidationszahlen-elektrochemie-kvt.json";
import contract from "./fixtures/public-contract.json";
import type { ExerciseTask } from "../src/model/types";

function must<T>(value: T | undefined | null, label = "expected value"): T {
  if (value === undefined || value === null) throw new Error(label);
  return value;
}

type Segment = { type: "text"; text: string } | { type: "math"; tex: string; speech?: string };
type CellItem = {
  id: string;
  slug: string;
  tier: string;
  question?: string;
  question_segments?: Segment[];
  concept?: string;
  concept_segments?: Segment[];
  sample_solution?: string;
  source_link: string;
  replaces?: string[];
  fast_check?: { options: string[]; correct_index: number };
  choice_distractors?: Array<{ text: string; reason: string }>;
};

const atoms = cell.atoms;
const items: CellItem[] = atoms.flatMap((atom) => atom.practice_items as unknown as CellItem[]);

describe("All exercise generators across varied seeds and both levels", () => {
  for (const lesson of ALL_LESSONS) {
    it(lesson.id, () => {
      for (const generator of lesson.exercises) {
        const prompts = { 1: new Set<string>(), 2: new Set<string>() };
        for (const level of [1, 2] as const) {
          for (let seed = 0; seed < 40; seed++) {
            const task = generator.make(
              createRng(seedFrom(`${seed}:${level}:${lesson.id}`)),
              level,
            );
            prompts[level].add(task.prompt);
            for (const text of [task.prompt, ...task.given, ...task.steps]) {
              expect(text, `${lesson.id} ${generator.id}: real minus sign`).not.toMatch(
                /(^|[\s(:=>])-\d/,
              );
            }
            expect(task.fields.length).toBeGreaterThan(0);
            expect(task.steps.length).toBeGreaterThanOrEqual(3);
            expect(task.prompt).not.toMatch(/\bNaN\b|undefined|Infinity/);
            const answers = task.fields.map((field) =>
              field.kind === "choice"
                ? String(field.correctIndex)
                : field.answer.toFixed(field.digits).replace(".", ","),
            );
            expect(
              checkTask(task, answers).status,
              `${lesson.id} ${generator.id} seed=${seed} level=${level}`,
            ).toBe("correct");
            const withUnits = task.fields.map((field, index) =>
              field.kind === "number" && field.unit
                ? `${answers[index]} ${field.unit}`
                : answers[index],
            );
            expect(checkTask(task, withUnits).status).toBe("correct");
            expect(checkTask(task, answers.map((a) => a.replace(",", "."))).status).toBe("correct");
            expect(
              checkTask(
                task,
                answers.map(() => ""),
              ).status,
            ).toBe("invalid");
            for (const [index, field] of task.fields.entries()) {
              if (field.kind === "choice") {
                expect(field.options.length).toBeGreaterThanOrEqual(2);
                expect(new Set(field.options).size, `${lesson.id} ${generator.id}`).toBe(
                  field.options.length,
                );
              } else {
                expect(Number.isFinite(field.answer)).toBe(true);
              }
              const wrong = [...answers];
              wrong[index] =
                field.kind === "choice"
                  ? String((field.correctIndex + 1) % field.options.length)
                  : String(field.answer + Math.max(10, Math.abs(field.answer) * 2));
              expect(checkTask(task, wrong).status).toBe("wrong");
              expect(wrongAnswerHint(task, checkTask(task, wrong))).toBeTruthy();
              for (const slip of field.kind === "number" ? (field.slips ?? []) : []) {
                const typed = [...answers];
                typed[index] = String(slip.value).replace(".", ",");
                const result = checkTask(task, typed);
                expect(result.status, `${lesson.id} ${generator.id}: slip ${slip.value}`).toBe(
                  "wrong",
                );
                expect(wrongAnswerHint(task, result)).toBe(slip.hint);
              }
            }
          }
        }
        const overlap = [...prompts[2]].filter((p) => [...prompts[1]].includes(p));
        expect(overlap, `${lesson.id} ${generator.id}: distinct L1 vs L2`).toHaveLength(0);
      }
    });
  }

  it("provides targeted slip hints on quantitative calculation lessons and parses German numbers", () => {
    expect(parseNumber("1,5")).toBe(1.5);
    expect(parseNumber("−196 °C", "°C")).toBe(-196);
    const withSlips = ALL_LESSONS.filter((lesson) =>
      lesson.exercises.some((generator) =>
        [1, 2].some((level) =>
          Array.from({ length: 10 }, (_, k) =>
            generator
              .make(createRng(seedFrom(`slips:${k}:${lesson.id}:${level}`)), level as 1 | 2)
              .fields.some((field) => field.kind === "number" && field.slips?.length),
          ).some(Boolean),
        ),
      ),
    );
    expect(withSlips.map((lesson) => lesson.id)).toEqual(
      expect.arrayContaining([
        "erkenntnisweg-fehler",
        "gekuerztes-pse",
        "isotope-modellvergleich",
        "edelgasregel-ionenladung",
        "salzbildung-gitterenergie",
        "metalle-salzloesungen",
        "formalladung-mesomerie",
        "epa-molekuelbau",
        "formeldarstellungen",
        "elektronegativitaet-bindungspolaritaet",
        "salze-loesen-hydratation",
      ]),
    );
  });
});

describe("Learner progress persistence", () => {
  const memory = new Map<string, string>();
  beforeEach(() => {
    memory.clear();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => memory.set(key, value),
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("persists progress across NTG (35) and CH (10), requires quick check + all lab goals + 3 Level-1 tasks, and survives corrupt storage", () => {
    const progress = loadLearnerProgress();
    expect(progress.trackFilter).toBe("NTG");
    expect(progress.difficultyLevel).toBe(1);
    for (const lesson of lessonsForTrack("NTG")) {
      progress.quizDone.push(lesson.id);
      progress.labGoals[lesson.id] = lesson.lab.goals.map((g) => g.id);
      progress.solved[lesson.id] = { 1: 3, 2: 0 };
    }
    progress.trackFilter = "CH";
    saveLearnerProgress(progress);
    const reloaded = loadLearnerProgress();
    expect(reloaded).toEqual(progress);
    expect(overallStats(reloaded, STAGES, "NTG")).toMatchObject({
      total: 35,
      completed: 35,
      percent: 100,
    });
    expect(overallStats(reloaded, STAGES, "CH")).toMatchObject({
      total: 10,
      completed: 10,
      percent: 100,
    });
    expect(isStageComplete(reloaded, STAGES[0], "NTG")).toBe(true);
    expect(isStageComplete(reloaded, STAGES[0], "CH")).toBe(true);
    expect(isLessonComplete(reloaded, ALL_LESSONS[0])).toBe(true);

    memory.set(STORAGE_KEY, "{corrupt");
    expect(loadLearnerProgress().activeLessonId).toBe("gefahrstoffe-sicherheit");
  });

  it("merges concurrent progress across open browser tabs without overwriting newer completions", () => {
    const tabA = loadLearnerProgress();
    const tabB = loadLearnerProgress();

    tabA.quizDone.push("gefahrstoffe-sicherheit");
    tabA.labGoals["gefahrstoffe-sicherheit"] = ["case-0", "case-1"];
    tabA.solved["gefahrstoffe-sicherheit"] = { 1: 3, 2: 0 };
    tabA.attempts["gefahrstoffe-sicherheit"] = 4;
    saveLearnerProgress(tabA);

    tabB.activeLessonId = "galvanische-elemente";
    tabB.difficultyLevel = 2;
    tabB.trackFilter = "CH";
    tabB.quizDone.push("galvanische-elemente");
    tabB.labGoals["gefahrstoffe-sicherheit"] = ["case-2"];
    tabB.labGoals["galvanische-elemente"] = ["cell-1"];
    tabB.solved["gefahrstoffe-sicherheit"] = { 1: 1, 2: 2 };
    tabB.solved["galvanische-elemente"] = { 1: 0, 2: 1 };
    tabB.attempts["gefahrstoffe-sicherheit"] = 2;
    saveLearnerProgress(tabB);

    const reload = loadLearnerProgress();
    expect(reload.activeLessonId).toBe("galvanische-elemente");
    expect(reload.difficultyLevel).toBe(2);
    expect(reload.trackFilter).toBe("CH");
    expect(reload.quizDone).toEqual(["gefahrstoffe-sicherheit", "galvanische-elemente"]);
    expect(reload.labGoals["gefahrstoffe-sicherheit"]).toEqual(["case-0", "case-1", "case-2"]);
    expect(reload.labGoals["galvanische-elemente"]).toEqual(["cell-1"]);
    expect(reload.solved["gefahrstoffe-sicherheit"]).toEqual({ 1: 3, 2: 2 });
    expect(reload.solved["galvanische-elemente"]).toEqual({ 1: 0, 2: 1 });
    expect(reload.attempts["gefahrstoffe-sicherheit"]).toBe(4);
    expect(mergeLearnerProgress(tabA, tabB).solved["gefahrstoffe-sicherheit"]).toEqual({
      1: 3,
      2: 2,
    });

    const cleared = resetLearnerProgress();
    expect(cleared.quizDone).toEqual([]);
    expect(loadLearnerProgress().solved).toEqual({});
  });
});

describe("ZAM cell and approved legacy mapping", () => {
  it("contains 35 atoms (1:1 with lessons), 105 cards with frozen ULIDs, NTG + CH bindings, and the 3 approved replaces", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.version).toBe("2026.12.1");
    expect("retired_items" in cell).toBe(false);
    expect("replaces" in cell).toBe(false);
    expect(atoms).toHaveLength(35);
    expect(items).toHaveLength(105);
    const ids = [...atoms.map((a) => a.id), ...items.map((i) => i.id)];
    expect(new Set(ids).size).toBe(140);
    for (const id of ids) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
    expect(ALL_LESSONS.map((l) => l.id)).toEqual(contract.lessons);
    expect([...ids].sort()).toEqual(Object.values(contract.ids).sort());
    expect(new Set(ids.map((id) => id.slice(10))).size).toBe(140);
    expect(new Set(items.map((i) => i.slug)).size).toBe(items.length);
    expect(new Set(atoms.map((a) => a.slug)).size).toBe(atoms.length);
    expect(atoms.map((a) => a.source_link)).toEqual(LESSON_IDS.map((id) => lessonLink(id)));
    const atomIds = new Set(atoms.map((a) => a.id));

    for (const atom of atoms) {
      expect(atom.practice_items.length).toBe(3);
      const lessonId = must(parseTrainingDeepLink(new URL(atom.source_link).hash).lessonId);
      const lesson = must(findLessonById(lessonId)?.lesson);
      expect(atom.title).toBe(lesson.title);

      const lpp = atom.curricula.filter(
        (c) => c.provider === "lehrplanplus-bayern",
      ) as Array<Record<string, unknown>>;
      const ntg = must(lpp.find((c) => c.track === "NTG"));
      expect(ntg).toMatchObject({
        school_type: "gymnasium",
        grade: 9,
        subject: "chemie",
        topic_code: `lb${lesson.bindings.NTG}`,
      });
      const chEntries = lpp.filter((c) => c.track !== "NTG");
      if (lesson.bindings.CH !== undefined) {
        expect(chEntries.map((c) => c.track)).toEqual(["HG", "SG", "MuG", "WWG", "SWG"]);
        for (const c of chEntries) {
          expect(c).toMatchObject({
            school_type: "gymnasium",
            grade: 9,
            subject: "chemie",
            topic_code: `lb${lesson.bindings.CH}`,
          });
        }
      } else {
        expect(chEntries).toHaveLength(0);
      }

      for (const pre of atom.prerequisites) expect(atomIds.has(pre.atom_id)).toBe(true);
      for (const item of atom.practice_items as unknown as CellItem[]) {
        expect(item.source_link).toBe(lessonLink(lesson.id));
      }
    }
    expect(
      items
        .flatMap((i) => (i.replaces ?? []).map((oldId) => [oldId, i.slug]))
        .sort((a, b) => a[0].localeCompare(b[0])),
    ).toEqual([
      ["01K8G8F0000000000000000J01", "c9g-edelgase-hauptgruppe"],
      ["01K8G8F0000000000000000J03", "c9g-fluor-elektronegativitaet"],
      ["01K8G9F0000000000000000J03", "c9g-daniell-minuspol-oxidation"],
    ]);
  });

  it("enforces segment XOR plain text, speech on math segments, typography and curated distractors on tier 1", () => {
    for (const item of items) {
      for (const field of ["question", "concept"] as const) {
        const plain = item[field];
        const segs = item[`${field}_segments`];
        expect(plain === undefined, `${item.slug}.${field}: plain XOR segments`).toBe(segs !== undefined);
      }
      for (const seg of [...(item.question_segments ?? []), ...(item.concept_segments ?? [])]) {
        if (seg.type === "math") expect(seg.speech).toBeTruthy();
        else expect(seg.text).not.toMatch(/\\|\$|<[a-z]/i);
      }
      const texts = [item.question ?? "", item.concept ?? "", item.sample_solution ?? ""];
      for (const text of texts) {
        expect(text, `${item.slug} minus`).not.toMatch(/(^|[\s(=:])-\d/);
        expect(text, `${item.slug} decimal dot`).not.toMatch(/\d\.\d/);
      }
      if (item.tier === "tier1_fast") {
        expect(item.fast_check?.options).toHaveLength(2);
        expect(item.fast_check?.correct_index).toBe(0);
        expect(item.choice_distractors).toHaveLength(2);
        expect(item.fast_check?.options[1]).toBe(item.choice_distractors?.[0].text);
        for (const d of item.choice_distractors ?? []) {
          expect(d.reason.length).toBeGreaterThan(10);
          expect(d.text, `${item.slug} dist dot`).not.toMatch(/\d\.\d/);
          expect(d.text, `${item.slug} dist minus`).not.toMatch(/(^|[\s(=:])-\d/);
        }
      } else {
        expect(item.tier).toBe("tier2_synthesis");
        expect(item.sample_solution).toBeTruthy();
      }
    }
    expect(items.filter((i) => i.tier === "tier1_fast")).toHaveLength(70);
    expect(items.filter((i) => i.tier === "tier2_synthesis")).toHaveLength(35);
  });

  it("records Thomas's mapping approval (approved: 2026-12-03, 3 A replace / 5 C keep-active) matching cell.json", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-03");
    type Legacy = { tile_id: string; atoms: Array<{ practice_items: Array<{ id: string }> }> };
    const fixtures = [legacyRedox, legacyPse] as unknown as Legacy[];
    expect(mapping.sources.map((s) => s.tile_id)).toEqual(fixtures.map((t) => t.tile_id));
    const originalIds = fixtures.flatMap((tile) =>
      tile.atoms.flatMap((atom) => atom.practice_items.map((item) => item.id)),
    );
    expect(mapping.rows.map((r) => r.de_by_id).sort()).toEqual(originalIds.sort());
    expect(new Set(mapping.rows.map((r) => r.de_by_id)).size).toBe(mapping.rows.length);
    const slugs = items.map((i) => i.slug);
    for (const row of mapping.rows) {
      expect(row.reason.length).toBeGreaterThan(40);
      if (row.category === "A" || row.category === "B") {
        expect(row.action).toBe("replace");
        expect(slugs.filter((slug) => slug === row.academy_slug)).toHaveLength(1);
        expect(items.find((i) => i.slug === row.academy_slug)?.replaces).toEqual([row.de_by_id]);
      } else {
        expect(row.category).toBe("C");
        expect(row.action).toBe("keep-active");
        expect(row.academy_slug).toBeNull();
      }
    }
    expect(mapping.rows.filter((r) => r.category === "A")).toHaveLength(3);
    expect(mapping.rows.filter((r) => r.category === "C")).toHaveLength(5);
  });

  it("keeps the legacy fixtures byte-exact: their SHA-256 matches replaces-de-by.json", async () => {
    const raws: Record<string, string> = {
      "tests/fixtures/de-by-gymnasium-9-chemie-redoxreaktionen-oxidationszahlen-elektrochemie-kvt.json":
        legacyRedoxRaw,
      "tests/fixtures/de-by-gymnasium-8-chemie-pse-ionenbindung-elektronenpaarbindung-kvt.json":
        legacyPseRaw,
    };
    expect(mapping.sources.map((s) => s.file).sort()).toEqual(Object.keys(raws).sort());
    for (const source of mapping.sources) {
      const raw = must(raws[source.file], source.file);
      expect(raw.includes("\r\n"), `${source.file} stores LF`).toBe(false);
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
      const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
      expect(hex, source.file).toBe(source.sha256);
    }
  });
});

describe("Exact answers of any size", () => {
  const numberTask = (
    answer: number,
    digits: number,
    tolerances: { tolerance?: number; absTolerance?: number } = {},
  ): ExerciseTask => ({
    prompt: "",
    given: [],
    steps: [],
    fields: [{ kind: "number", label: "x =", answer, unit: "", digits, ...tolerances }],
  });
  const statusOf = (task: ExerciseTask, typed: string) => checkTask(task, [typed]).status;

  it("rejects neighbouring integers and validates German rounding/fractions", () => {
    for (const answer of [1, 14, -81, 3791]) {
      const task = numberTask(answer, 0);
      expect(statusOf(task, String(answer).replace("-", "−"))).toBe("correct");
      expect(statusOf(task, String(answer + 1))).toBe("wrong");
      expect(statusOf(task, String(answer - 1))).toBe("wrong");
    }
    const rounded = numberTask(35.45, 2);
    expect(statusOf(rounded, "35,45")).toBe("correct");
    expect(statusOf(rounded, "35.45")).toBe("correct");
    expect(statusOf(rounded, "35,5")).toBe("wrong");
  });
});
