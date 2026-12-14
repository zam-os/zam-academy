import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import { findLesson, LESSONS, PATHS, SOURCES, UNIT_TITLES, stagesOf } from "../src/curriculum";
import { ZAM_CELL_ID, lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import { TRACKS, type Track } from "../src/model/types";
import { checkCase, checkWorkshop, shownOptions } from "../src/workshop";
import pinned from "./fixtures/public-contract.json";
import legacy13 from "./fixtures/de-by-gymnasium-13-wirtschaft-recht-wirtschaftspolitik-stabilitaetsgesetz-aussenhandel-kvt.json";

const cardAnswers = new Set(
  cell.atoms.flatMap((atom) => atom.practice_items.map((card) => card.concept)),
);

describe("curriculum and lesson contract", () => {
  it("maps each curriculum expectation and every lesson in each of its tracks", () => {
    expect(LESSONS.length).toBe(34);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(34);
    expect(PATHS.gA).toHaveLength(22);
    expect(PATHS.eA).toHaveLength(34);
    expect(coverage.rows).toHaveLength(36);
    for (const track of TRACKS) {
      expect(stagesOf(track)).toHaveLength(track === "gA" ? 4 : 5);
      expect(coverage.rows.filter((row) => row.track === track)).toHaveLength(track === "gA" ? 14 : 22);
      const mapped = new Set(
        coverage.rows.filter((row) => row.track === track).flatMap((row) => row.lessons),
      );
      expect([...mapped].sort()).toEqual(PATHS[track].map((l) => l.id).sort());
    }
    for (const row of coverage.rows) {
      const track = row.track as Track;
      expect(UNIT_TITLES[track][row.lb]).toBeTruthy();
      expect(row.competence.length).toBeGreaterThan(30);
      expect(row.evidence.length).toBeGreaterThan(25);
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.lessons.some((id) => findLesson(id)?.places[track] === row.lb)).toBe(true);
    }
  });

  it.each(LESSONS)(
    "$id has a worked example, visual, correctable workshop, and two distinct tasks",
    (l) => {
      expect(l.paragraphs.some((p) => p.startsWith("Beispiel:"))).toBe(true);
      expect(l.visual!.steps.length).toBeGreaterThan(1);
      expect(l.sourceIds.every((id) => SOURCES.some((s) => s.id === id))).toBe(true);
      expect(l.tracks).toEqual(TRACKS.filter((track) => l.places[track]));
      for (const track of l.tracks ?? []) {
        expect(l.lehrplan).toContain(
          `WR13 LB ${l.places[track]} (${track}): ${UNIT_TITLES[track][l.places[track]!]}`,
        );
      }
      expect(l.takeaway.length).toBeGreaterThan(50);
      expect(l.quiz.wrong).not.toContain(l.takeaway);
      expect(cardAnswers.has(l.takeaway)).toBe(false);
      expect(new Set([l.quiz.answer, ...l.quiz.wrong]).size).toBe(3);
      expect(checkWorkshop(l.workshop, [-1, -1, -1])).toEqual([false, false, false]);
      const choices = l.workshop.entries.map((entry) => entry.target);
      expect([...choices].sort()).toEqual([0, 1, 2]);
      expect(checkWorkshop(l.workshop, choices)).toEqual([true, true, true]);
      const answers = l.casework.steps.map((_, i) => shownOptions(l.casework, i, l.id).answer);
      expect(checkCase(l.casework, l.id, answers)).toEqual(answers.map(() => true));
      const incorrect = answers.map((correct) => (correct + 1) % 3);
      expect(checkCase(l.casework, l.id, incorrect)).toEqual(answers.map(() => false));
      for (const step of l.casework.steps) expect(new Set(step.options).size).toBe(3);
      for (const task of [l.tasks[1], l.tasks[2]]) {
        expect(task.model.length).toBeGreaterThan(50);
        expect(task.criteria).toHaveLength(3);
      }
      expect(l.tasks[1].prompt).not.toBe(l.tasks[2].prompt);
    },
  );
});

it("writes all learner text with decimal comma, real minus signs and a space before units", () => {
  const strings = (value: unknown): string[] =>
    typeof value === "string"
      ? [value]
      : Array.isArray(value)
        ? value.flatMap(strings)
        : value && typeof value === "object"
          ? Object.entries(value)
              .filter(([key]) => !["id", "sourceIds", "url", "lab", "practice", "places", "tracks", "lehrplan"].includes(key))
              .flatMap(([, v]) => strings(v))
          : [];
  const cards = cell.atoms.flatMap((atom) =>
    atom.practice_items.flatMap((card) => [card.question, card.concept, "sample_solution" in card ? String(card.sample_solution) : ""]),
  );
  for (const text of [...LESSONS.flatMap(strings), ...cards]) {
    expect(text, text).not.toMatch(/\d\.\d/);
    expect(text, text).not.toMatch(/\s-\s|\s-\d|\d-\d/);
    expect(text, text).not.toMatch(/\d(?:€|%)/);
    expect(text, text).not.toMatch(/ {2}/);
  }
});

describe("ZAM cell and legacy history", () => {
  it("preserves pins and one atom per lesson, with prerequisites and course bindings", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(LESSONS.length);
    expect(cell.atoms.flatMap((a) => a.practice_items)).toHaveLength(68);
    const ids = new Set<string>();
    cell.atoms.forEach((atom, i) => {
      const lesson = LESSONS[i];
      expect(atom.title).toBe(lesson.title);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(pinned[i]).toEqual({
        lesson: lesson.id,
        atom: atom.id,
        items: atom.practice_items.map((item) => [item.slug, item.id]),
      });
      expect(parseTrainingDeepLink(new URL(atom.source_link).hash)).toEqual({ lessonId: lesson.id });
      for (const p of atom.prerequisites) expect(ids.has(p.atom_id)).toBe(true);
      for (const id of [atom.id, ...atom.practice_items.map((item) => item.id)]) {
        expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
        expect(ids.has(id)).toBe(false);
        ids.add(id);
      }
      const official = atom.curricula.filter((binding) => binding.provider === "lehrplanplus-bayern");
      for (const track of TRACKS) {
        expect(
          official.some(
            (b) =>
              (!("track" in b) || b.track === track) && b.topic_code === `lb${lesson.places[track]}`,
          ),
        ).toBe(Boolean(lesson.places[track]));
      }
      for (const card of atom.practice_items) {
        expect(card.source_link).toBe(atom.source_link);
        if (card.tier === "tier2_synthesis") expect(card.sample_solution).toBeTruthy();
        else {
          expect(card.fast_check?.options).toHaveLength(2);
          expect(card.fast_check?.correct_index).toBe(0);
          expect(card.fast_check?.options[0]).toBe(card.concept);
        }
      }
    });
  });
  it("records the approved retirement with the cell and accounts for every legacy item", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-12");
    expect(mapping.source).toContain("„Mit Zelle stilllegen“");
    expect(cell).not.toHaveProperty("retired_items");
    expect(cell).not.toHaveProperty("replaces");
    const practice: { slug: string; replaces?: string[] }[] = cell.atoms.flatMap(
      (a) => a.practice_items,
    );
    expect(practice.some((item) => "replaces" in item)).toBe(false);
    const legacy = legacy13.atoms.flatMap((atom) =>
      atom.practice_items.map((item) => `${legacy13.tile_id}:${item.id}`),
    );
    const reviewed = [...mapping.rows, ...mapping.previously_mapped].map(
      (r) => `${r.de_by_cell}:${r.de_by_id}`,
    );
    expect([...reviewed].sort()).toEqual(legacy.sort());
    expect(new Set(reviewed).size).toBe(reviewed.length);
    for (const row of mapping.rows) {
      expect(row.reason.length).toBeGreaterThan(40);
      expect(row.category).toBe("C");
      expect(row.action).toBe("retire-with-cell");
      expect(row.academy_slug).toBeNull();
    }
  });
});
