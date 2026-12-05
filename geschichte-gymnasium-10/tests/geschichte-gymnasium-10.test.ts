import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import legacy from "./fixtures/de-by-gymnasium-10-geschichte-nachkriegsdeutschland-kalter-krieg-deutsche-einheit-kvt.json";
import { findLesson, LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { GLOSSARY } from "../src/curriculum/glossary";
import { completion, freshProgress, parseProgress, STORAGE_KEY, writingKey } from "../src/storage/progress";
import { hasVisual, renderVisual } from "../src/visuals";
import { canAcceptSelfAssessment, canReviewDraft, checkWorkshop, esc, initialOrder, moveEntry, shuffle } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const expectedIds = [
  "zwei-staaten", "sed-alltag", "berliner-mauer", "migration-aufbau", "juedisches-leben",
  "gesellschaft-im-wandel", "politische-werbung", "deutsch-deutsche-beziehungen",
  "friedliche-revolution", "deutsche-einheit", "europaeische-integration", "eu-osterweiterung",
  "weltpolitik-uno", "globalisierung", "terrorismus-2001", "deutschland-international",
];

describe("curriculum and sources", () => {
  it("pins lesson anchors and common curriculum stages", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(expectedIds);
    expect(STAGES.map(({ lb, hours }) => ({ lb, hours }))).toEqual(coverage.areas);
    expect(STAGES.map(({ lb }) => LESSONS.filter((lesson) => lesson.lb === lb).length)).toEqual([10, 6]);
  });

  it("maps each of the 11 and 6 expectations to usable evidence and every lesson back to its area", () => {
    expect(coverage.rows.filter((row) => row.lb === 1)).toHaveLength(11);
    expect(coverage.rows.filter((row) => row.lb === 2)).toHaveLength(6);
    expect(coverage.rows.filter((row) => row.status === "supported")).toHaveLength(2);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(new Set(expectedIds));
    for (const row of coverage.rows) {
      expect(row.competence.length).toBeGreaterThan(35);
      expect(row.lessons.length).toBeGreaterThan(0);
      expect(row.evidence.length).toBeGreaterThan(35);
      for (const id of row.lessons) expect(findLesson(id)?.lb).toBe(row.lb);
    }
  });

  it("uses a single local registry for lesson evidence and all cell sources", () => {
    expect(new Set(SOURCES.map(({ id }) => id)).size).toBe(SOURCES.length);
    expect(cell.sources.slice(1).map(({ uri, label }) => ({ uri, label })))
      .toEqual(SOURCES.map(({ url, label }) => ({ uri: url, label })));
    const sourceIds = new Set(SOURCES.map(({ id }) => id));
    for (const lesson of LESSONS) {
      expect(lesson.sourceIds.length).toBeGreaterThan(0);
      for (const id of lesson.sourceIds) expect(sourceIds.has(id)).toBe(true);
      for (const id of lesson.workshop.materials ?? []) expect(lesson.sourceIds).toContain(id);
      for (const excerpt of lesson.workshop.sourceExcerpts ?? []) expect(lesson.sourceIds).toContain(excerpt.sourceId);
    }
  });

  it("links every reference term to a published lesson anchor", () => {
    expect(GLOSSARY).toHaveLength(20);
    for (const [label, definition, id] of GLOSSARY) {
      expect(label).toBeTruthy();
      expect(definition).toBeTruthy();
      expect(findLesson(id)).toBeDefined();
    }
  });
});

describe("workshop and writing exercises", () => {
  it.each(LESSONS)("$id starts unsolved and has a reachable completed state", (lesson) => {
    const work = lesson.workshop;
    const start = work.kind === "timeline" ? initialOrder(work, lesson.id) : work.entries.map(() => -1);
    expect(work.entries.length).toBeGreaterThanOrEqual(3);
    expect(checkWorkshop(work, start).every(Boolean)).toBe(false);
    expect(checkWorkshop(work, [])).toEqual(work.entries.map(() => false));
    if (work.kind === "timeline") {
      let state = start;
      for (let target = 0; target < state.length; target++) {
        while (state.indexOf(target) > target) state = moveEntry(state, state.indexOf(target), -1);
      }
      expect(checkWorkshop(work, state).every(Boolean)).toBe(true);
      expect(checkWorkshop(work, work.entries.map(() => 0)).every(Boolean)).toBe(false);
    } else {
      for (const entry of work.entries) {
        expect(work.categories[entry.target]).toBeTruthy();
        expect(entry.feedback).toBeTruthy();
      }
      expect(checkWorkshop(work, work.entries.map((entry) => entry.target)).every(Boolean)).toBe(true);
    }
  });

  it.each(LESSONS)("$id has a visual, feedback, and two distinct writing tasks", (lesson) => {
    expect(hasVisual(lesson.id)).toBe(true);
    expect(renderVisual(lesson.id)).toContain("history-visual");
    expect(lesson.paragraphs).toHaveLength(3);
    expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
    expect(lesson.quiz.explanation).toBeTruthy();
    expect(lesson.tasks[1].prompt).not.toEqual(lesson.tasks[2].prompt);
    for (const task of Object.values(lesson.tasks)) {
      expect(task.hints).toHaveLength(2);
      expect(task.model.length).toBeGreaterThan(50);
      expect(new Set(task.criteria).size).toBe(3);
    }
  });

  it("switches the Berlin, EU and Kuwait comparisons and retains accessible labels", () => {
    expect(renderVisual("berliner-mauer", 0)).toContain("berlin-crossing open");
    expect(renderVisual("berliner-mauer", 1)).toContain("berlin-crossing closed");
    expect(renderVisual("eu-osterweiterung", 0).match(/eu-tile joined/g)).toBeNull();
    expect(renderVisual("eu-osterweiterung", 1).match(/eu-tile joined/g)).toHaveLength(10);
    expect(renderVisual("eu-osterweiterung", 2).match(/eu-tile joined/g)).toHaveLength(12);
    expect(renderVisual("weltpolitik-uno", 0)).toContain('aria-label="Kartenskizze');
    expect(renderVisual("weltpolitik-uno", 1)).toContain("12 Ja-Stimmen");
    expect(renderVisual("weltpolitik-uno", 10)).toBe(renderVisual("weltpolitik-uno", 0));
    expect(renderVisual("politische-werbung")).toContain("CC BY-SA 3.0 DE");
  });

  it("offers deterministic shuffling and guards boundaries", () => {
    expect(shuffle([0, 1, 2, 3], "demo")).toEqual(shuffle([0, 1, 2, 3], "demo"));
    expect(moveEntry([0, 1, 2], 0, -1)).toEqual([0, 1, 2]);
    expect(moveEntry([0, 1, 2], 1, -1)).toEqual([1, 0, 2]);
    expect(esc('<p>"Text" & mehr</p>')).toBe("&lt;p&gt;&quot;Text&quot; &amp; mehr&lt;/p&gt;");
  });

  it("requires a draft and all three criteria for a learner's self-assessment", () => {
    const draft = "Mein Urteil stützt sich auf zwei Quellen.";
    expect(canReviewDraft("         ")).toBe(false);
    expect(canAcceptSelfAssessment(draft, [true, true])).toBe(false);
    expect(canAcceptSelfAssessment(draft, [true, false, true])).toBe(false);
    expect(canAcceptSelfAssessment(draft, [true, true, true])).toBe(true);
  });
});

describe("progress and Studio integration", () => {
  it("keeps local drafts in the correct versioned namespace", () => {
    const first = expectedIds[0];
    const draft = "Mein Urteil stützt sich auf zwei Quellen.";
    const key = writingKey(first, 1);
    expect(STORAGE_KEY).toBe("geschichte_gym10_academy_progress_v1");
    expect(parseProgress("{bad")).toEqual(freshProgress());
    const loaded = parseProgress(JSON.stringify({
      quizDone: [first, first, "other"],
      workshopDone: [first],
      writingDone: [key, writingKey(first, 2)],
      drafts: { [key]: draft, "other:1": "text" },
    }));
    expect(loaded.quizDone).toEqual([first]);
    expect(loaded.drafts).toEqual({ [key]: draft });
    expect(loaded.writingDone).toEqual([key]);
    expect(completion(loaded).completed).toBe(1);
  });

  it("resolves URLs with anchors and levels from Studio or offline links", () => {
    expect(parseTrainingDeepLink("#lesson=berliner-mauer&level=2")).toEqual({ lessonId: "berliner-mauer", level: 2 });
    expect(parseTrainingDeepLink("", "?lesson=eu-osterweiterung&level=1")).toEqual({ lessonId: "eu-osterweiterung", level: 1 });
    expect(parseTrainingDeepLink("#lesson=<invalid>&level=3")).toEqual({});
    expect(lessonLink("berliner-mauer")).toBe("https://academy.zam-os.org/geschichte-gymnasium-10/#lesson=berliner-mauer");
  });

  it("publishes 48 unique items with valid ids, prerequisites and lesson links", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(16);
    const seen = new Set<string>();
    const preceding = new Set<string>();
    const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
    for (const [index, atom] of cell.atoms.entries()) {
      const lesson = LESSONS[index];
      expect(atom.id).toMatch(ulid);
      expect(seen.has(atom.id)).toBe(false);
      expect(atom.title).toBe(lesson.title);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      for (const edge of atom.prerequisites) expect(preceding.has(edge.atom_id)).toBe(true);
      expect(atom.curricula).toContainEqual(expect.objectContaining({ provider: "lehrplanplus-bayern", grade: 10, topic_code: `lb${lesson.lb}` }));
      seen.add(atom.id);
      preceding.add(atom.id);
      expect(atom.practice_items.map((item) => item.tier)).toEqual(["tier1_fast", "tier1_fast", "tier2_synthesis"]);
      for (const item of atom.practice_items) {
        expect(item.id).toMatch(ulid);
        expect(seen.has(item.id)).toBe(false);
        expect(item.source_link).toBe(atom.source_link);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.options[0]).toBe(item.concept);
          expect(item.fast_check?.correct_index).toBe(0);
        } else {
          expect(item.sample_solution).toBeTruthy();
        }
        seen.add(item.id);
      }
    }
    expect(seen.size).toBe(64);
    expect(cell).not.toHaveProperty("retired_items");
  });

  it("declares exactly the two approved transfers and keeps the compound cards active", () => {
    const old = legacy.atoms.flatMap((atom) => atom.practice_items);
    const items = cell.atoms.flatMap((atom) => atom.practice_items);
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-05");
    expect(mapping.rows.map((row) => row.de_by_id)).toEqual(old.map((item) => item.id));
    expect(mapping.rows.map((row) => [row.category, row.action])).toEqual([
      ["A", "replace"], ["C", "keep-active"],
      ["A", "replace"], ["C", "keep-active"],
    ]);
    expect(items.flatMap((item) => (item.replaces ?? []).map((oldId) => [oldId, item.slug])).sort())
      .toEqual(mapping.rows.filter((row) => row.action === "replace")
        .map((row) => [row.de_by_id, row.academy_slug]).sort());
    for (const row of mapping.rows) {
      expect(row.de_by_cell).toBe(legacy.tile_id);
      if (row.academy_slug) expect(items.filter((item) => item.slug === row.academy_slug)).toHaveLength(1);
    }
  });
});
