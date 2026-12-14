import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import { findLesson, lessonsForTrack, LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { GLOSSARY } from "../src/curriculum/glossary";
import type { Track } from "../src/model/types";
import { completion, freshProgress, isComplete, parseProgress, writingKey } from "../src/storage/progress";
import { renderVisual } from "../src/visuals";
import { canAcceptSelfAssessment, canReviewDraft, checkWorkshop, esc, initialOrder, moveEntry } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

describe("curriculum and navigation", () => {
  it.each([["gA", 18, 5, 32], ["eA", 30, 7, 53]] as const)(
    "%s maps every expectation and lesson to its path",
    (track, lessons, areas, expectations) => {
      const visible = lessonsForTrack(track);
      const rows = coverage.rows.filter((row) => row.track === track);
      const sections = coverage.areas.filter((area) => area.track === track);
      expect(visible).toHaveLength(lessons);
      expect(sections).toHaveLength(areas);
      expect(rows).toHaveLength(expectations);
      expect(new Set(rows.flatMap((row) => row.lessons))).toEqual(new Set(visible.map((lesson) => lesson.id)));
      for (const row of rows) {
        expect(row.lessons.length).toBeGreaterThan(0);
        expect(row.evidence.length).toBeGreaterThan(20);
        const linked = row.lessons.map((id) => visible.find((lesson) => lesson.id === id));
        expect(linked.every(Boolean)).toBe(true);
        expect(linked.some((lesson) => lesson?.lb === row.lb)).toBe(true);
      }
      for (const area of sections) expect(STAGES.find((stage) => stage.lb === area.lb)?.hours[track]).toBe(area.hours);
    },
  );

  it("keeps unique lesson IDs and valid glossary and source references", () => {
    expect(new Set(LESSONS.map((lesson) => lesson.id)).size).toBe(LESSONS.length);
    const sources = new Set(SOURCES.map((source) => source.id));
    expect(sources.size).toBe(SOURCES.length);
    for (const source of SOURCES) expect(new URL(source.url).protocol).toBe("https:");
    for (const lesson of LESSONS) {
      expect(lesson.sourceIds.length).toBeGreaterThan(0);
      for (const id of lesson.sourceIds) expect(sources.has(id)).toBe(true);
      for (const id of lesson.workshop.materials ?? []) expect(sources.has(id)).toBe(true);
      for (const excerpt of lesson.workshop.sourceExcerpts ?? []) expect(lesson.sourceIds).toContain(excerpt.sourceId);
    }
    for (const [, , id] of GLOSSARY) expect(findLesson(id)).toBeDefined();
  });

  it("reads hash and query deep links, preferring the hash", () => {
    expect(parseTrainingDeepLink("#lesson=paulskirche&level=2", "?lesson=vormaerz")).toEqual({
      lessonId: "paulskirche", level: 2,
    });
    expect(parseTrainingDeepLink("", "?lesson=weimarer-verfassung&level=1")).toEqual({
      lessonId: "weimarer-verfassung", level: 1,
    });
    expect(parseTrainingDeepLink("#lesson=../../test&level=3")).toEqual({});
  });
});

describe("lessons", () => {
  it.each(LESSONS)("gives reachable workshop goals and separate writing tasks for $id", (lesson) => {
    const { workshop, tasks, quiz, diagram, id } = lesson;
    expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
    expect(new Set([quiz.answer, ...quiz.wrong]).size).toBe(3);
    expect(workshop.entries.length).toBeGreaterThanOrEqual(3);
    const order = initialOrder(workshop, id);
    const start = workshop.kind === "timeline" ? order : workshop.entries.map(() => -1);
    expect(checkWorkshop(workshop, start).every(Boolean)).toBe(false);
    const solution = workshop.entries.map((entry) => entry.target);
    expect(checkWorkshop(workshop, solution).every(Boolean)).toBe(true);
    expect(checkWorkshop(workshop, solution.slice(1)).some(Boolean)).toBe(false);
    if (workshop.kind === "classify") {
      expect(new Set(solution)).toEqual(new Set(workshop.categories.map((_, index) => index)));
    } else {
      expect(checkWorkshop(workshop, Array<number>(solution.length).fill(0)).some(Boolean)).toBe(false);
    }
    expect(tasks[1].prompt).not.toBe(tasks[2].prompt);
    expect(tasks[1].model).not.toBe(tasks[2].model);
    for (const task of Object.values(tasks)) {
      expect(task.criteria).toHaveLength(3);
      expect(task.model.length).toBeGreaterThan(90);
    }
    expect(diagram.steps.length).toBeGreaterThanOrEqual(2);
    expect(renderVisual(diagram, id)).toContain(esc(diagram.title));
  });

  it("moves timeline items without mutating state or crossing boundaries", () => {
    const answer = [2, 0, 1];
    expect(moveEntry(answer, 0, -1)).toEqual(answer);
    expect(moveEntry(answer, 2, 1)).toEqual(answer);
    expect(moveEntry(answer, 1, -1)).toEqual([0, 2, 1]);
    expect(answer).toEqual([2, 0, 1]);
  });

  it("escapes draft and story text and requires deliberate self-assessment", () => {
    expect(esc('<img onerror="x">&')).toBe("&lt;img onerror=&quot;x&quot;&gt;&amp;");
    expect(canReviewDraft("  zu kurz  ")).toBe(false);
    const draft = "Diese begründete Antwort ist lang genug.";
    expect(canAcceptSelfAssessment(draft, [true, true])).toBe(false);
    expect(canAcceptSelfAssessment(draft, [true, true, false])).toBe(false);
    expect(canAcceptSelfAssessment(draft, [true, true, true])).toBe(true);
  });
});

describe("progress", () => {
  it("keeps eA work across path changes without counting it towards gA", () => {
    const id = "feier-und-gedenktage";
    const key = writingKey(id, 1);
    const progress = parseProgress(JSON.stringify({
      ...freshProgress(), activeLessonId: id, level: 2, track: "eA",
      quizDone: [id, id, "bad"], workshopDone: [id], writingDone: [key, writingKey(id, 2)],
      drafts: { [key]: "Eine eigenständig begründete Antwort.", "bad:1": "remove me" },
    }));
    expect(isComplete(progress, id)).toBe(true);
    expect(progress.quizDone).toEqual([id]);
    expect(progress.writingDone).toEqual([key]);
    expect(Object.keys(progress.drafts)).toEqual([key]);
    expect(completion(progress)).toEqual({ completed: 1, total: 30, percent: 3 });
    expect(completion({ ...progress, track: "gA" })).toEqual({ completed: 0, total: 18, percent: 0 });
    expect(parseProgress("{missing").track).toBe("gA");
  });

  it("starts at the default path with no completion", () => {
    const progress = freshProgress();
    expect(progress.activeLessonId).toBe("vormaerz");
    expect(progress.track).toBe("gA");
    expect(completion(progress).completed).toBe(0);
  });
});

describe("ZAM export", () => {
  const items = cell.atoms.flatMap((atom) => atom.practice_items);

  it("binds two unique items and one atom per lesson with valid ULIDs and anchors", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(LESSONS.length);
    expect(items).toHaveLength(60);
    const ids = [...cell.atoms, ...items].map((record) => record.id);
    expect(new Set(ids).size).toBe(90);
    for (const id of ids) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
    for (const lesson of LESSONS) {
      const atoms = cell.atoms.filter((atom) => atom.source_link === lessonLink(lesson.id));
      expect(atoms).toHaveLength(1);
      const [atom] = atoms;
      expect(atom.title).toBe(lesson.title);
      expect(atom.practice_items).toHaveLength(2);
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(atom.source_link);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.options[0]).toBe(item.concept);
        } else expect(item.sample_solution?.length).toBeGreaterThan(80);
      }
      const bindings = atom.curricula.filter((entry) => entry.provider === "lehrplanplus-bayern");
      expect(bindings.map((entry) => entry.track)).toEqual(lesson.advanced ? ["eA"] : ["gA", "eA"]);
      for (const binding of bindings) {
        expect(binding.grade).toBe(12);
        expect(binding.subject).toBe("geschichte");
        expect(binding.topic_code).toBe(`lb${lesson.lb}`);
        expect(coverage.areas.some((area) => area.lb === lesson.lb && area.track === binding.track as Track)).toBe(true);
      }
    }
  });

  it("preserves the quoted constitutional rule in the practice item and fast check", () => {
    const excerpt = findLesson("paulskirche")?.workshop.sourceExcerpts?.find((source) => source.sourceId === "paul");
    const item = items.find((item) => item.slug === "g12-paulskirche-wissen");
    expect(excerpt?.text).toBe("Vor dem Gesetze gilt kein Unterschied der Stände.");
    expect(item?.concept).toBe(excerpt?.text);
    expect(item?.fast_check?.options[0]).toBe(excerpt?.text);
  });

  it("links prerequisites to earlier atoms in the same path", () => {
    const seen = new Map<string, boolean>();
    for (const atom of cell.atoms) {
      const shared = atom.curricula.some((entry) => entry.track === "gA");
      for (const { atom_id: id } of atom.prerequisites) {
        expect(seen.has(id)).toBe(true);
        if (shared) expect(seen.get(id)).toBe(true);
      }
      seen.set(atom.id, shared);
    }
  });

  it("declares exactly the two approved card replacements", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(mapping.rows).toHaveLength(4);
    expect(mapping.rows.map((row) => row.category)).toEqual(["A", "C", "A", "C"]);
    const bySlug = new Map(items.map((item) => [item.slug, item]));
    const approved = mapping.rows.filter((row) => row.action === "replace").map((row) => {
      expect(row.category).toBe("A");
      expect(row.academy_slug).not.toBeNull();
      const successor = bySlug.get(row.academy_slug!);
      expect(successor).toHaveProperty("replaces", [row.de_by_id]);
      return [row.de_by_id, successor?.id];
    });
    const replacements = items.flatMap((item) =>
      "replaces" in item && Array.isArray(item.replaces)
        ? item.replaces.map((oldId: string) => [oldId, item.id])
        : [],
    );
    expect(replacements).toEqual(approved);
    for (const record of [cell, ...cell.atoms]) expect(record).not.toHaveProperty("replaces");
    for (const record of [cell, ...cell.atoms, ...items]) expect(record).not.toHaveProperty("retired_items");
  });
});
