import { describe, expect, it, vi } from "vitest";
import cell from "../cell.json";
import { ALL_LESSONS, findLessonById, STAGES } from "../src/curriculum";
import { createRng, seedFrom } from "../src/exercises/rng";
import {
  clampParam,
  computeReadouts,
  defaultLabValues,
  enumerateLabGrid,
} from "../src/lab/engine";
import type { ExerciseTask, LabValues, Lesson } from "../src/model/types";
import {
  completion,
  freshProgress,
  isComplete,
  loadProgress,
  type Progress,
  parseProgress,
  recordGoal,
  recordTask,
  STORAGE_KEY,
  saveProgress,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { planPage } from "../src/studio/folder";
import { ruleOf } from "../src/studio/lesson";
import { moduleArt, moduleName } from "../src/studio/modules";
import { plain, rich } from "../src/studio/rich";
import { labView } from "../src/studio/scenes/labs";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import { siteHtml, siteOf } from "../src/studio/site";
import {
  bonusPages,
  placeKey,
  practicePages,
  requiredPages,
  starsOf,
  tasksSolved,
} from "../src/studio/stars";
import { makeTask } from "../src/studio/tasks";
import type { Explore } from "../src/studio/types";
import { AREAS, STOPS, type WayState, wayHtml } from "../src/studio/way";
import finishedBefore from "./fixtures/progress-v0.0.json";

const lessonOf = (id: string): Lesson => {
  const lesson = ALL_LESSONS.find((l) => l.id === id);
  if (!lesson) throw new Error(`Missing lesson ${id}`);
  return lesson;
};
const words = (text: string): number => text.trim().split(/\s+/).length;
const pages = STUDIO.map((studio) => ({
  id: studio.id,
  studio,
  lesson: lessonOf(studio.id),
}));

const sampled = ({ lab }: Lesson): LabValues[] => {
  const grid = enumerateLabGrid(lab, 4);
  const step = Math.max(1, Math.floor(grid.length / 240));
  return grid.filter((_, i) => i % step === 0);
};

const looksOf = (way: Explore): string[] => {
  if (way.kind === "beats")
    return Array.from({ length: way.calls.length + 1 }, (_, i) => `${i}`);
  if (way.kind === "choose")
    return ["0", ...way.options.map((_, i) => `${i + 1}`)];
  if (way.kind === "slide") return way.stops.map((_, i) => `${i}`);
  if (way.kind === "finds")
    return way.spots.map((_, i) =>
      ["0", ...way.spots.slice(0, i + 1).map((s) => s.id)].join(" "),
    );
  return [];
};

const artOf = (picture: Picture, look: string): string =>
  typeof picture.art === "string" ? picture.art : picture.art(look);

function expectWellFormed(art: string): void {
  expect(art).not.toMatch(/NaN|undefined|Infinity|\bnull\b|\[object/);
  const open: string[] = [];
  for (const [, close, tag, self] of art.matchAll(
    /<(\/?)([a-z][\w-]*)[^>]*?(\/?)>/gi,
  )) {
    if (close) expect(open.pop()).toBe(tag);
    else if (!self) open.push(tag);
  }
  expect(open).toEqual([]);
}

describe("the five-step Code-Werkstatt form", () => {
  it("exists exactly once for every lesson of the package", () => {
    expect(STUDIO.map((s) => s.id)).toEqual(ALL_LESSONS.map((l) => l.id));
  });

  it.each(pages)("$id: a first step the learner can finish", ({ studio, lesson }) => {
    const { explore } = studio;
    if (explore.kind === "beats")
      expect(explore.captions).toHaveLength(explore.calls.length + 1);
    if (explore.kind === "choose")
      expect(explore.options.length).toBeGreaterThanOrEqual(2);
    if (explore.kind === "slide") {
      expect(explore.goal).toBeGreaterThan(0);
      expect(explore.goal).toBeLessThan(explore.stops.length);
    }
    if (explore.kind === "lab") {
      const start = { ...defaultLabValues(lesson.lab), ...explore.start };
      expect(explore.goal(start)).toBe(false);
    }
    const spots =
      explore.kind === "finds"
        ? explore.spots
        : explore.kind === "choose"
          ? explore.options.flatMap(({ at }) =>
              at ? [{ x: at[0], y: at[1], r: at[2], w: at[3] }] : [],
            )
          : [];
    for (const { x, y, r = 52, w = r } of spots) {
      expect(x - w).toBeGreaterThanOrEqual(-12);
      expect(x + w).toBeLessThanOrEqual(812);
      expect(y - r).toBeGreaterThanOrEqual(-12);
      expect(y + r).toBeLessThanOrEqual(412);
    }
  });

  it.each(pages)("$id: the line below the model follows every setting", ({ studio, lesson }) => {
    const said = new Set<string>();
    for (const values of sampled(lesson)) {
      const text = studio.read(values, computeReadouts(lesson.lab, values));
      expect(text).not.toMatch(/NaN|undefined|Infinity/);
      expect(text).not.toMatch(/(^|[\s(=])-\d/);
      expect(words(text), text).toBeLessThanOrEqual(18);
      said.add(text);
    }
    expect(said.size).toBeGreaterThan(1);
  });

  it.each(pages)("$id: own plan and model values lie on the model's scales", ({ studio, lesson }) => {
    const settings = [
      studio.plan,
      ...studio.pieces.flatMap((piece) => (piece.lab ? [piece.lab] : [])),
    ];
    for (const setting of settings)
      for (const [key, value] of Object.entries(setting)) {
        const param = lesson.lab.params.find((p) => p.key === key);
        expect(param, key).toBeDefined();
        if (param) expect(clampParam(param, value), key).toBe(value);
      }
  });

  it("says for each order what is missing and what is shown", () => {
    for (const { studio, lesson } of pages) {
      expect(studio.orders).toHaveLength(lesson.lab.goals.length);
      for (const { hint, done } of studio.orders) {
        expect(words(hint), hint).toBeLessThanOrEqual(20);
        expect(words(done), done).toBeLessThanOrEqual(20);
        expect(hint).not.toBe(done);
      }
      expect(studio.slips).toHaveLength(lesson.quiz.options.length - 1);
    }
  });
});

describe("practice tasks & choice-length balance", () => {
  const kindsOf = (
    lesson: Lesson,
    pageNumbers: number[],
    attempt = 1,
  ): [string, number][] =>
    pageNumbers.map((page) => {
      const calls: [string, number][] = [];
      const exercises = lesson.exercises.map((g) => ({
        ...g,
        make: (...[rng, level]: Parameters<typeof g.make>): ExerciseTask => {
          calls.push([g.id, level]);
          return g.make(rng, level);
        },
      }));
      makeTask({ ...lesson, exercises }, page, attempt);
      expect(calls).toHaveLength(1);
      return calls[0];
    });

  it("has three required tasks with a tip and two harder bonus tasks without a tip", () => {
    for (const lesson of ALL_LESSONS) {
      expect(practicePages(lesson)).toEqual([0, 1, 2, 3, 4, 5]);
      const tasks = kindsOf(lesson, requiredPages(lesson).slice(1));
      const bonus = kindsOf(lesson, bonusPages(lesson));
      expect(tasks.map(([, level]) => level)).toEqual([1, 1, 1]);
      expect(bonus.map(([, level]) => level)).toEqual([2, 2]);
      expect(new Set(tasks.map(([id]) => id)).size, lesson.id).toBe(
        lesson.exercises.length,
      );
      expect(new Set(bonus.map(([id]) => id)).size, lesson.id).toBe(2);
    }
  });

  it("lets every generator appear in both required and bonus slots", () => {
    for (const lesson of ALL_LESSONS) {
      const met = (p: number[]) =>
        new Set(
          [1, 2, 3, 4].flatMap((attempt) =>
            kindsOf(lesson, p, attempt).map(([id]) => id),
          ),
        );
      const all = new Set(lesson.exercises.map((g) => g.id));
      expect(met(requiredPages(lesson).slice(1)), lesson.id).toEqual(all);
      expect(met(bonusPages(lesson)), lesson.id).toEqual(all);
    }
  });

  it("gives a tip to every required task and none to the bonus, which has feedbackHint instead", () => {
    for (const lesson of ALL_LESSONS)
      for (const page of practicePages(lesson).slice(1))
        for (let attempt = 1; attempt <= 12; attempt++) {
          const task = makeTask(lesson, page, attempt);
          const where = `${lesson.id}:${page}`;
          expect(Boolean(task.formulaHint), where).toBe(page <= 3);
          expect(task.feedbackHint?.length ?? 0, where).toBeGreaterThan(20);
        }
  });

  it("has no bonus task that is guessing between two buttons and differs from required tasks", () => {
    const frame = (task: ExerciseTask) =>
      task.prompt.replace(/<[^>]*>/g, " ").replace(/[\d.,−]+/g, "#");
    for (const lesson of ALL_LESSONS) {
      const reqFrames = new Set(
        requiredPages(lesson)
          .slice(1)
          .flatMap((page) =>
            Array.from({ length: 24 }, (_, i) =>
              frame(makeTask(lesson, page, i + 1)),
            ),
          ),
      );
      for (const page of bonusPages(lesson)) {
        for (let i = 1; i <= 24; i++) {
          const task = makeTask(lesson, page, i);
          expect(reqFrames.has(frame(task)), `${lesson.id}:${page}`).toBe(false);
          expect(
            task.fields.every(
              (f) => f.kind === "choice" && f.options.length < 3,
            ),
            `${lesson.id}:${page}`,
          ).toBe(false);
        }
      }
    }
  });

  it("balances correct-option lengths across quick checks, required cases and bonus cases", () => {
    const rank = (opts: string[], ci: number): "short" | "mid" | "long" => {
      const len = opts[ci].length;
      const sorted = [...opts.map((o) => o.length)].sort((a, b) => a - b);
      if (len === sorted[0] && len < sorted[1]) return "short";
      if (len === sorted[sorted.length - 1] && len > sorted[sorted.length - 2])
        return "long";
      return "mid";
    };
    const q = { short: 0, mid: 0, long: 0 };
    const l1 = { short: 0, mid: 0, long: 0 };
    const l2 = { short: 0, mid: 0, long: 0 };
    const seen = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      q[rank(lesson.quiz.options, lesson.quiz.correctIndex)] += 1;
      for (const g of lesson.exercises) {
        for (const lv of [1, 2] as const) {
          for (let s = 1; s <= 40; s++) {
            const task = g.make(createRng(seedFrom(`${lesson.id}:${g.id}:${lv}:${s}`)), lv);
            const f = task.fields[0];
            if (f.kind !== "choice" || f.label !== "Deine Entscheidung") continue;
            const key = `${lesson.id}|${g.id}|${lv}|${task.prompt}`;
            if (seen.has(key)) continue;
            seen.add(key);
            (lv === 1 ? l1 : l2)[rank(f.options, f.correctIndex)] += 1;
          }
        }
      }
    }
    expect(q.long).toBeLessThanOrEqual(4);
    expect(q.short).toBeLessThanOrEqual(5);
    for (const bucket of [l1, l2]) {
      const total = bucket.short + bucket.mid + bucket.long;
      expect(bucket.long / total).toBeLessThan(0.45);
      expect(bucket.short / total).toBeLessThan(0.45);
      expect(bucket.long / total).toBeGreaterThanOrEqual(0.2);
      expect(bucket.short / total).toBeGreaterThanOrEqual(0.2);
    }
  });
});

describe("text, curriculum alignment and ZAM card visibility", () => {
  it("keeps a number and its unit on one line", () => {
    expect(rich("genau *20 °C* und 3 · 4")).toBe(
      'genau <b class="term">20\u00a0°C</b> und 3\u00a0·\u00a04',
    );
    expect(plain("genau *600 MB*")).toBe("genau 600\u00a0MB");
  });

  const strings = (value: unknown, key = ""): string[] =>
    key === "picture"
      ? []
      : typeof value === "string"
        ? [value]
        : value && typeof value === "object"
          ? Object.entries(value).flatMap(([k, v]) => strings(v, k))
          : [];

  it("writes numbers and signs the German way and marks terms in pairs", () => {
    for (const text of strings(STUDIO)) {
      for (const [number] of text.matchAll(/\d+(?:\.\d+)+/g))
        expect(number).toMatch(/^\d{1,3}(\.\d{3})+$/);
      expect(text).not.toMatch(/(^|[\s(=])-\d/);
      expect(text).not.toMatch(/undefined|NaN/);
      expect((text.match(/\*/g) ?? []).length % 2).toBe(0);
    }
  });

  it("stays short in hooks, explanations, topics and folder notes", () => {
    for (const s of STUDIO) {
      expect(words(s.hook), s.hook).toBeLessThanOrEqual(20);
      expect(words(s.found), s.found).toBeLessThanOrEqual(32);
      expect([3, 4]).toContain(s.pieces.length);
      for (const piece of s.pieces)
        expect(words(piece.text), piece.text).toBeLessThanOrEqual(32);
      expect(words(s.note), s.note).toBeLessThanOrEqual(12);
      expect(words(s.topic), s.topic).toBeLessThanOrEqual(9);
    }
  });

  it("keeps every core concept of all 36 ZAM cards visible in Entdecken + Verstehen + Merkkarte", () => {
    const keywordsByLesson: Record<string, string[]> = {
      "ms6-suchstrategien": ["Anführungszeichen", "ohne Leerzeichen", "site:bayern.de", "filetype:pdf", "Zeitraum"],
      "ms6-informationsqualitaet": ["Impressum", "Informationsgehalt", "Aktualität", "Zweitquelle", "Medienwirkung"],
      "ms6-urheberrecht-lizenzen": ["Urheberrecht", "CC0", "BY", "SA", "NC", "ND", "Abrufdatum"],
      "ms6-personenbezogene-daten": ["personenbezogen", "Einwilligung", "Datensparsamkeit", "Spitznamen", "abmelden"],
      "ms6-passwoerter-virenschutz": ["BSI", "Merksatz", "Passphrase", "Virenschutz", "Updates", "Sicherheitslücken"],
      "ms6-datensicherung": ["Festplatte", "getrennt", "Schulcloud", "Sicherungsabstand", "Probe"],
      "ms6-ablaeufe-sequenz": ["eindeutig", "Sequenz", "Reihenfolge", "Struktogramm", "von oben nach unten"],
      "ms6-bedingungen": ["wahr", "falsch", "≥", "nicht"],
      "ms6-alternative": ["einseitige", "zweiseitige", "Dreieck", "wahr", "falsch"],
      "ms6-bedingte-wiederholung": ["wiederhole", "solange", "0-mal", "Endlosschleife", "L-Rahmen"],
      "ms6-schachtelung": ["Schachteln", "außen nach innen", "Alternative", "Kurve"],
      "ms6-testen-optimieren": ["Randfälle", "Abstand 0", "Einzelschritt", "links · rechts", "Schleife"],
    };
    expect(cell.atoms).toHaveLength(12);
    for (const atom of cell.atoms) {
      const studio = studioLesson(atom.slug);
      const lesson = lessonOf(atom.slug);
      const visible = [
        studio.hook,
        studio.found,
        ...studio.pieces.flatMap((p) => [
          p.title,
          p.text,
          ...(p.chips ?? []).flat().flatMap((c) => [c.text, c.label ?? ""]),
        ]),
        ruleOf(lesson),
      ]
        .join(" ")
        .toLowerCase();
      for (const kw of keywordsByLesson[atom.slug] ?? []) {
        expect(visible, `${atom.slug} missing visible concept "${kw}"`).toContain(
          kw.toLowerCase(),
        );
      }
    }
  });

  it("introduces no Grade 7+ Mittelschule informatics topics", () => {
    const allStudioText = strings(STUDIO).join(" ");
    for (const forbidden of [
      /\bSpam\b/i,
      /\bPhishing\b/i,
      /\bRastergrafik\b/i,
      /\bVektorgrafik\b/i,
      /\bAttribute\b/i,
      /\bMethoden\b/i,
      /\bVariablen\b/i,
      /\bDatentypen\b/i,
    ]) {
      expect(allStudioText).not.toMatch(forbidden);
    }
  });
});

describe("pictures and 800-wide studio lab views", () => {
  const looks = (studio: (typeof STUDIO)[number]): string[] => [
    ...new Set([
      ...looksOf(studio.explore),
      studio.finalLook,
      ...studio.pieces.flatMap((p) =>
        p.lab ? [] : [p.look ?? studio.finalLook],
      ),
    ]),
  ];

  it("draws a distinct picture for every lesson", () => {
    expect(new Set(STUDIO.map((s) => s.picture.label)).size).toBe(STUDIO.length);
    expect(new Set(STUDIO.map((s) => s.picture.art)).size).toBe(STUDIO.length);
  });

  it.each(pages)("$id: every look is well-formed and distinct", ({ studio }) => {
    const own = looks(studio);
    const drawings = own.map((look) => pictureHtml(studio.picture, look));
    expect(new Set(drawings).size).toBe(own.length);
    expect(studio.picture.label).not.toMatch(/[<>"]/);
    for (const look of own) expectWellFormed(artOf(studio.picture, look));
  });

  it("letters all opening scenes and studio lab models >= 36 units (>= 14.4 px at 320 px)", () => {
    const small = (art: string) =>
      [...art.matchAll(/font-size="([\d.]+)"/g)].filter(
        ([, size]) => Number(size) < 36,
      ).length;
    for (const { id, studio, lesson } of pages) {
      for (const look of looks(studio))
        expect(small(artOf(studio.picture, look)), `${id} look ${look}`).toBe(0);
      const { render } = labView(lesson.lab.kind);
      for (const values of sampled(lesson)) {
        const svg = render(values, computeReadouts(lesson.lab, values));
        expect(small(svg), `${id} lab`).toBe(0);
        expectWellFormed(svg);
      }
    }
  });

  it("lets every studio lab drag handle map SVG points to finite clamped parameters", () => {
    let handleLabs = 0;
    for (const lesson of ALL_LESSONS) {
      const view = labView(lesson.lab.kind);
      if (!view.handles || Object.keys(view.handles).length === 0) continue;
      handleLabs += 1;
      for (const spec of Object.values(view.handles)) {
        for (const pt of [
          { x: 60, y: 60 },
          { x: 400, y: 200 },
          { x: 740, y: 360 },
        ]) {
          const raw = spec.drag(pt, defaultLabValues(lesson.lab));
          for (const [key, value] of Object.entries(raw)) {
            const param = lesson.lab.params.find((p) => p.key === key);
            expect(param, `${lesson.id}:${key}`).toBeDefined();
            if (param)
              expect(Number.isFinite(clampParam(param, value ?? 0))).toBe(true);
          }
        }
      }
    }
    expect(handleLabs).toBeGreaterThanOrEqual(7);
  });
});

function solve(
  progress: Progress,
  lesson: Lesson,
  parts: { goals?: number; pages?: number[] },
): void {
  for (const goal of lesson.lab.goals.slice(0, parts.goals ?? 0))
    recordGoal(progress, lesson.id, goal.id);
  for (const page of parts.pages ?? []) recordTask(progress, lesson, page);
}

describe("stars and v0.0 stored progress migration", () => {
  const story = lessonOf("ms6-passwoerter-virenschutz");

  it("gives stars only for solved tasks", () => {
    const progress = freshProgress();
    expect(starsOf(progress, story)).toEqual([false, false, false]);
    solve(progress, story, { goals: 2 });
    expect(starsOf(progress, story)).toEqual([false, false, false]);
    solve(progress, story, { goals: 3 });
    expect(starsOf(progress, story)).toEqual([true, false, false]);
    expect(isComplete(progress, story.id)).toBe(false);
    solve(progress, story, { pages: requiredPages(story) });
    expect(starsOf(progress, story)).toEqual([true, true, false]);
    expect(isComplete(progress, story.id)).toBe(true);
    solve(progress, story, { pages: bonusPages(story) });
    expect(starsOf(progress, story)).toEqual([true, true, true]);
  });

  it("keeps everything stored by version 0.0 intact", () => {
    const ids = ALL_LESSONS.map((l) => l.id);
    const old = finishedBefore;
    expect(old.quizDone).toEqual(ids);
    expect(Object.values(old.labGoals).flat()).toHaveLength(36);
    const progress = parseProgress(JSON.stringify(old));
    const { celebratedLessonIds, celebratedStageIds, difficultyLevel, ...kept } =
      old;
    expect(difficultyLevel).toBe(2);
    expect(celebratedLessonIds).toHaveLength(12);
    expect(celebratedStageIds).toHaveLength(2);
    expect(progress).toEqual({
      ...freshProgress(),
      ...kept,
      places: ids.flatMap((id) =>
        ([1, 2] as const).flatMap((level) =>
          [1, 2, 3].map((place) => placeKey(id, level, place)),
        ),
      ),
    });
    expect(completion(progress).completed).toBe(12);
    for (const lesson of ALL_LESSONS)
      expect(starsOf(progress, lesson), lesson.id).toEqual([true, true, true]);
    const half = parseProgress(
      JSON.stringify({ ...old, solved: { [story.id]: { 1: 2, 2: 0 } } }),
    );
    expect(half.places).toEqual([`${story.id}:1:1`, `${story.id}:1:2`]);
    expect(starsOf(half, story)).toEqual([true, false, false]);
  });

  it("keeps a lesson finished that was solved on former level 2 only", () => {
    const progress = freshProgress();
    solve(progress, story, { goals: 3 });
    const places = [1, 2, 3].map((place) => placeKey(story.id, 2, place));
    progress.places = places;
    const again = parseProgress(
      JSON.stringify({ ...progress, difficultyLevel: 2 }),
    );
    expect(again).not.toHaveProperty("difficultyLevel");
    expect(isComplete(again, story.id)).toBe(true);
    expect(starsOf(again, story)).toEqual([true, true, true]);
    expect(siteOf(again, story)).toEqual({ built: 1, lamps: [2, 2] });
    const open = { ...again, labGoals: {} };
    expect(starsOf(open, story)).toEqual([false, true, true]);
    expect(siteOf(open, story).built).toBeCloseTo(4 / 7);
    again.places = places.slice(0, 2);
    expect(tasksSolved(again, story)).toBe(false);
    expect(isComplete(again, story.id)).toBe(false);
  });

  it("does not let a bonus answer finish a half-done former level 2", () => {
    const level2 = (p: number[]) =>
      p.map((place) => placeKey(story.id, 2, place));
    for (const [before, after] of [
      [[1], [1]],
      [[2], [2]],
      [[3], [1]],
      [[1, 2], [1, 2]],
      [[1, 3], [1, 2]],
      [[2, 3], [1, 2]],
    ]) {
      const old = freshProgress();
      solve(old, story, { goals: 3 });
      old.places = level2(before);
      const progress = parseProgress(
        JSON.stringify({ ...old, difficultyLevel: 2 }),
      );
      expect([...progress.places].sort(), String(before)).toEqual(
        level2(after),
      );
      solve(progress, story, { pages: bonusPages(story) });
      const later = parseProgress(JSON.stringify(progress));
      for (const state of [progress, later]) {
        expect(starsOf(state, story)).toEqual([true, false, true]);
        expect(isComplete(state, story.id)).toBe(false);
      }
      solve(later, story, { pages: requiredPages(story) });
      expect(isComplete(later, story.id)).toBe(true);
    }
  });

  it("drops unknown goals, places and settings from a damaged state", () => {
    const { id } = story;
    const goal = story.lab.goals[0].id;
    const progress = parseProgress(
      JSON.stringify({
        labGoals: { [id]: [goal, goal, "nope", 7], fremd: ["x"] },
        places: [`${id}:2:1`, `${id}:3:1`, `${id}:1:4`, "nope:1:1"],
        solved: { [id]: { 1: -4, 2: "viele" } },
        plans: { [id]: { laenge: 1e99, fremd: 3 }, fremd: {} },
      }),
    );
    expect(progress.labGoals).toEqual({ [id]: [goal] });
    expect(progress.places).toEqual([`${id}:2:1`]);
    expect(progress.solved).toEqual({ [id]: { 1: 0, 2: 0 } });
    expect(Object.keys(progress.plans)).toEqual([id]);
    expect(progress.plans[id]).not.toHaveProperty("fremd");
    for (const param of story.lab.params)
      expect(clampParam(param, progress.plans[id][param.key])).toBe(
        progress.plans[id][param.key],
      );
  });

  it("merges goals and tasks from two open tabs", async () => {
    const stored = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => void stored.set(key, value),
    });
    const [one, two] = [loadProgress(), loadProgress()];
    const start = freshProgress();
    const [first, second] = story.lab.goals;
    recordGoal(one, story.id, first.id);
    await saveProgress(one, start);
    recordGoal(two, story.id, second.id);
    recordTask(two, story, bonusPages(story)[0]);
    await saveProgress(two, start);
    const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
    expect([...merged.labGoals[story.id]].sort()).toEqual(
      [first.id, second.id].sort(),
    );
    expect(merged.places).toEqual([`${story.id}:2:1`]);
    vi.unstubAllGlobals();
  });
});

describe("the module dock and Code-Werkstatt world", () => {
  const lesson = lessonOf("ms6-schachtelung");

  it("grows the module dock with every solved order and required task", () => {
    const progress = freshProgress();
    const shares = [siteOf(progress, lesson).built];
    for (const goal of lesson.lab.goals) {
      recordGoal(progress, lesson.id, goal.id);
      shares.push(siteOf(progress, lesson).built);
    }
    for (const page of requiredPages(lesson)) {
      expect(isComplete(progress, lesson.id)).toBe(false);
      recordTask(progress, lesson, page);
      shares.push(siteOf(progress, lesson).built);
    }
    expect(shares[0]).toBe(0);
    expect(shares.at(-1)).toBe(1);
    for (let i = 1; i < shares.length; i++)
      expect(shares[i]).toBeGreaterThan(shares[i - 1]);
    recordTask(progress, lesson, bonusPages(lesson)[0]);
    expect(siteOf(progress, lesson)).toEqual({ built: 1, lamps: [1, 2] });
  });

  it("draws every module dock cleanly", () => {
    for (const own of ALL_LESSONS)
      for (const [built, before] of [
        [0, 0],
        [0.4, 0.2],
        [1, 0.8],
        [1, 1],
      ]) {
        const html = siteHtml(own, { built, lamps: [1, 2] }, before);
        expectWellFormed(html.replace(/<\/?figcaption>/g, ""));
        expect(html).toContain(moduleName(own.id));
        expect(html.includes("aktiv!")).toBe(built === 1);
      }
  });

  const page = (done: string[], more: Partial<WayState> = {}) =>
    wayHtml({
      stages: STAGES,
      lessons: ALL_LESSONS,
      done: (id) => done.includes(id),
      begun: done.length > 0,
      stars: () => "",
      plan: () => undefined,
      next: ALL_LESSONS[0],
      open: "1",
      notice: "",
      ...more,
    });
  const count = (html: string, part: string) => html.split(part).length - 1;

  it("places one socket per lesson cleanly inside its deck", () => {
    expect(STOPS).toHaveLength(ALL_LESSONS.length);
    let top = 0;
    const rowOf = new Map<number, number>();
    for (const { stageNumber: n } of STAGES) {
      rowOf.set(n, top);
      top += AREAS[n].rows.length;
    }
    ALL_LESSONS.forEach((own, i) => {
      const [x, y] = STOPS[i];
      const n = findLessonById(own.id)?.stage.stageNumber ?? 0;
      const { rows } = AREAS[n];
      const first = rowOf.get(n) ?? -1;
      expect(y).toBeGreaterThan(first * 98);
      expect(y).toBeLessThan((first + rows.length) * 98);
      expect(x - 36).toBeGreaterThanOrEqual(0);
      expect(x + 36).toBeLessThanOrEqual(420);
      for (const [ox, oy] of STOPS.slice(0, i))
        expect(Math.hypot(x - ox, y - oy)).toBeGreaterThan(80);
    });
    for (const { stageNumber: n, lessons } of STAGES)
      expect(AREAS[n].rows.reduce((a, b) => a + b)).toBe(lessons.length);
  });

  it("introduces Mila and Tarik once and mounts modules & cards on completion", () => {
    const first = page([]);
    expect(first).toContain("Ich bin Mila");
    expect(first).toContain("ich bin Tarik");
    expect(first).toContain("Los geht’s");
    expect(count(first, 'class="plan-page"')).toBe(0);

    const later = page([ALL_LESSONS[0].id], { next: ALL_LESSONS[1] });
    expect(later).not.toContain("Ich bin Mila");
    expect(later).toContain("Weiter");
    expect(later).toContain(studioLesson(ALL_LESSONS[1].id).topic);

    const allDone = page(
      ALL_LESSONS.map((l) => l.id),
      { next: undefined },
    );
    expect(count(allDone, 'class="plan-page"')).toBe(ALL_LESSONS.length);
    expect(count(allDone, 'class="lot"')).toBe(0);
    expect(allDone).not.toMatch(/NaN|undefined/);

    const own = STAGES[0].lessons;
    expect(page([own[0].id], { arrival: own[0], next: own[1] })).toContain(
      `Neu gebaut: ${moduleName(own[0].id)}!`,
    );
    expect(
      page(
        own.map((l) => l.id),
        { arrival: own[own.length - 1] },
      ),
    ).toContain("Informationsaustausch: alles aktiv!");
  });

  it("gives every lesson its own module icon and a Werkstattkarte reflecting learner settings", () => {
    const ids = ALL_LESSONS.map((l) => l.id);
    expect(new Set(ids.map(moduleName)).size).toBe(ids.length);
    expect(new Set(ids.map(moduleArt)).size).toBe(ids.length);
    for (const { id, studio, lesson: own } of pages) {
      const baseCard = planPage(own, studio);
      expect(baseCard).toContain(moduleName(id));
      expect(baseCard).toMatch(/<svg[^>]*role="img"/);
      expect(baseCard).not.toMatch(/NaN|undefined|data-handle/);
      const witness = Object.values(own.lab.witnesses ?? {})[0];
      expect(witness, id).toBeDefined();
      if (witness)
        expect(planPage(own, studio, witness), id).not.toBe(baseCard);
    }
  });
});
