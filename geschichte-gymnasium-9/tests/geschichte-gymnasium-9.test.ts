import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import migration from "../replaces-de-by.json";
import { LESSONS, SOURCES, STAGES, findLesson } from "../src/curriculum";
import { completion, freshProgress, parseProgress, writingKey } from "../src/storage/progress";
import { mapViewCount, renderOccupationSource, renderVisual } from "../src/visuals";
import { canAcceptSelfAssessment, checkWorkshop, initialOrder, moveEntry } from "../src/workshop";
import { ZAM_CELL_ID, lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import legacy9 from "./fixtures/de-by-gymnasium-9-geschichte-weimarer-republik-nationalsozialismus-shoah-kvt.json";
import legacy9Raw from "./fixtures/de-by-gymnasium-9-geschichte-weimarer-republik-nationalsozialismus-shoah-kvt.json?raw";
import legacy10 from "./fixtures/de-by-gymnasium-10-geschichte-nachkriegsdeutschland-kalter-krieg-deutsche-einheit-kvt.json";
import legacy10Raw from "./fixtures/de-by-gymnasium-10-geschichte-nachkriegsdeutschland-kalter-krieg-deutsche-einheit-kvt.json?raw";
import contract from "./lesson-contract.json";

const items = cell.atoms.flatMap((atom) => atom.practice_items);
const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("curriculum and lessons", () => {
  it("uses all five common learning areas and matches the curriculum matrix", () => {
    expect(STAGES.map(({ lb, hours }) => [lb, hours])).toEqual([[1, 13], [2, 18], [3, 6], [4, 9], [5, 10]]);
    expect(STAGES.map(({ lb }) => coverage.rows.filter((row) => row.lb === lb).length)).toEqual([9, 10, 6, 7, 7]);
    expect(coverage.curriculum_sha256).toMatch(/^[a-f0-9]{64}$/);
    expect(coverage.core_lessons).toBe(22);
    expect(LESSONS).toHaveLength(22);
    expect(new Set(coverage.rows.map((row) => row.competence)).size).toBe(39);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(new Set(LESSONS.map(({ id }) => id)));
    for (const row of coverage.rows) {
      expect(row.evidence.length).toBeGreaterThan(35);
      expect(["supported", "implemented"]).toContain(row.status);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) expect(findLesson(id)).toBeDefined();
    }
  });

  for (const lesson of LESSONS) {
    it(`${lesson.id} contains an explanation, checked links and two distinct tasks`, () => {
      expect(lesson.id).toMatch(/^[a-z0-9-]+$/);
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
      for (const task of Object.values(lesson.tasks)) {
        expect(task.criteria).toHaveLength(3);
        expect(new Set(task.criteria).size).toBe(3);
        expect(task.hints).toHaveLength(2);
        expect(task.model.length).toBeGreaterThan(80);
      }
      for (const id of lesson.sourceIds) expect(SOURCES.find((source) => source.id === id)?.url).toMatch(/^https:\/\//);
      for (const id of lesson.workshop.materials ?? []) expect(lesson.sourceIds).toContain(id);
      for (const excerpt of lesson.workshop.sourceExcerpts ?? []) {
        expect(lesson.sourceIds).toContain(excerpt.sourceId);
        expect(excerpt.text).not.toBe("");
      }
      if (lesson.workshop.dataTable) {
        expect(lesson.sourceIds).toContain(lesson.workshop.dataTable.sourceId);
        for (const { value } of lesson.workshop.dataTable.rows) expect(value).toBeGreaterThanOrEqual(0);
        for (const { value } of lesson.workshop.dataTable.rows) expect(value).toBeLessThanOrEqual(100);
      }
      const learnerText = JSON.stringify({ ...lesson, workshop: { ...lesson.workshop, dataTable: undefined } });
      expect(learnerText).not.toMatch(/\d\.\d/);
    });

    it(`${lesson.id} has a reachable workshop with an initially unsolved state`, () => {
      const workshop = lesson.workshop;
      expect(workshop.entries.length).toBeGreaterThanOrEqual(3);
      const initial = workshop.kind === "timeline" ? initialOrder(workshop, lesson.id) : workshop.entries.map(() => -1);
      expect(checkWorkshop(workshop, initial).every(Boolean)).toBe(false);
      expect(checkWorkshop(workshop, [])).toEqual(workshop.entries.map(() => false));
      const solution = workshop.entries.map(({ target }) => target);
      const wrong = workshop.kind === "timeline" ? solution.map(() => 0) : solution.map(() => -1);
      expect(checkWorkshop(workshop, solution).every(Boolean)).toBe(true);
      expect(checkWorkshop(workshop, wrong).every(Boolean)).toBe(false);
      if (workshop.kind === "classify") {
        expect(new Set(solution).size).toBe(workshop.categories.length);
      } else {
        expect(moveEntry(initial, 0, -1)).toEqual(initial);
        expect(moveEntry(initial, 1, -1).slice(0, 2)).toEqual([initial[1], initial[0]]);
      }
    });
  }

  it("changes each map’s labels and key with its selected historical viewpoint", () => {
    const views = [
      ["potsdam-besatzung", "Hamburg", "Französischer Sektor"],
      ["staatsgruendungen", "US-Zone", "Regierungssitz der Bundesrepublik"],
      ["blockbildung", "Beispiele für NATO-Mitglieder", "Beispiele für Mitglieder des Warschauer Pakts"],
      ["ostblock-umbruch", "teilweise freie Wahlen", "Auflösung Ende 1991"],
      ["entkolonialisierung", "Westpakistan", "Bangladesch"],
    ];
    for (const [id, first, second] of views) {
      expect(mapViewCount(id)).toBe(2);
      expect(renderVisual(id, 0)).toContain(first);
      expect(renderVisual(id, 1)).toContain(second);
      expect(renderVisual(id, 1)).not.toContain(first);
      expect(renderVisual(id, 99)).toBe(renderVisual(id, 0));
    }
    expect(renderVisual("weimarer-verfassung")).toContain("ernennt");
    expect(renderVisual("vietnam")).toContain("data:image/jpeg;base64,");
    expect(renderOccupationSource()).toContain("data:image/jpeg;base64,");
  });

  it("keeps the teaching data, source registry and stage metadata aligned", () => {
    expect(coverage.areas).toEqual(STAGES.map(({ lb, title, hours }) => ({ lb, title, hours })));
    expect(new Set(SOURCES.map(({ id }) => id)).size).toBe(SOURCES.length);
    expect(new Set(SOURCES.map(({ url }) => url))).toEqual(new Set(cell.sources.slice(1).map(({ uri }) => uri)));
    expect(LESSONS.find(({ id }) => id === "ende-weimar")?.workshop.dataTable?.rows.map(({ value }) => value))
      .toEqual([2.6, 18.3, 37.3, 33.1]);
  });
});

describe("local progress and Academy links", () => {
  it("accepts valid saved data, drops unknown ids and counts the guided level", () => {
    const id = LESSONS[0].id;
    const key = writingKey(id, 1);
    expect(completion(freshProgress())).toEqual({ completed: 0, total: 22, percent: 0 });
    expect(parseProgress("{broken")).toEqual(freshProgress());
    const progress = parseProgress(JSON.stringify({
      activeLessonId: "unknown", level: 2, quizDone: [id, "unknown", id], workshopDone: [id],
      writingDone: [key, writingKey(id, 2)], drafts: { [key]: "Eine begründete historische Antwort." },
    }));
    expect(progress.activeLessonId).toBe(id);
    expect(progress.level).toBe(2);
    expect(progress.quizDone).toEqual([id]);
    expect(progress.writingDone).toEqual([key]);
    expect(completion(progress)).toEqual({ completed: 1, total: 22, percent: 5 });
    expect(canAcceptSelfAssessment("Eine begründete historische Antwort.", [true, true, false])).toBe(false);
    expect(canAcceptSelfAssessment("Eine begründete historische Antwort.", [true, true, true])).toBe(true);
  });

  it("reads card anchors and optional level with sensible query fallback", () => {
    expect(parseTrainingDeepLink("#lesson=kuba-krise&level=2")).toEqual({ lessonId: "kuba-krise", level: 2 });
    expect(parseTrainingDeepLink("", "?lesson=widerstand&level=1")).toEqual({ lessonId: "widerstand", level: 1 });
    expect(parseTrainingDeepLink("#lesson=../bad&level=3")).toEqual({});
  });
});

describe("cell and approved history migration", () => {
  it("has one correctly bound atom per lesson and 66 stable linked practice items", () => {
    expect(publication).toEqual({ schema: 1, status: "ready", version: "0.0" });
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(items).toHaveLength(66);
    const ids = [...cell.atoms.map(({ id }) => id), ...items.map(({ id }) => id)];
    expect(ids.length).toBe(new Set(ids).size);
    expect(ids.every((id) => ulid.test(id))).toBe(true);
    expect(new Set(items.map(({ slug }) => slug)).size).toBe(items.length);
    expect(cell.atoms.map((atom) => ({
      lesson: atom.source_link.split("#lesson=")[1], atom: atom.id,
      items: atom.practice_items.map(({ id, slug }) => ({ id, slug })),
    }))).toEqual(contract);

    const precedingAtoms = new Set<string>();
    for (const [index, atom] of cell.atoms.entries()) {
      const lesson = LESSONS[index];
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.practice_items.map((item) => item.source_link)).toEqual(Array(3).fill(atom.source_link));
      expect(atom.curricula.find((entry) => entry.provider === "lehrplanplus-bayern")).toMatchObject({
        grade: 9, school_type: "gymnasium", subject: "geschichte", topic_code: `lb${lesson.lb}`,
      });
      expect(atom.prerequisites.every((edge) => precedingAtoms.has(edge.atom_id))).toBe(true);
      precedingAtoms.add(atom.id);
      for (const card of atom.practice_items) {
        if (card.tier === "tier1_fast") {
          expect(card.fast_check?.options).toHaveLength(2);
          expect(card.fast_check?.options[0]).toBe(card.concept);
          expect(card.fast_check?.options[1]).not.toBe(card.concept);
          expect(card.fast_check?.correct_index).toBe(0);
        } else expect(card.sample_solution?.length).toBeGreaterThan(50);
      }
    }
  });

  it("keeps the snapshots byte-exact and declares exactly the two approved transfers", async () => {
    expect(migration).toMatchObject({ status: "approved", approved: "2026-12-04" });
    expect(migration.source).toContain("Lernhistorien-Übernahmen genehmigt.");
    expect(cell.version).toBe("2026.12.2");
    const records = [legacy9, legacy10].flatMap((old) =>
      old.atoms.flatMap((atom) => atom.practice_items.map((item) => [old.tile_id, item.id])),
    );
    expect(migration.rows.map((row) => [row.de_by_cell, row.de_by_id])).toEqual(records);
    const raw = [legacy9Raw, legacy10Raw];
    for (const [index, source] of migration.sources.entries()) {
      const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw[index]));
      const digest = Array.from(new Uint8Array(bytes), (value) => value.toString(16).padStart(2, "0")).join("");
      expect(source.sha256).toBe(digest);
    }
    expect(migration.rows.filter((row) => row.category === "A")).toHaveLength(2);
    for (const row of migration.rows) {
      if (row.category === "A") {
        expect(row.action).toBe("replace");
        expect(items.filter((item) => item.slug === row.academy_slug)).toHaveLength(1);
      } else {
        expect(row.action).toBe("keep-active");
        expect(row.academy_slug).toBeNull();
      }
    }
    expect(cell).not.toHaveProperty("retired_items");
    const declared = items.flatMap((item) =>
      (item.replaces ?? []).map((oldId) => [oldId, item.slug]),
    );
    const approved = migration.rows
      .filter((row) => row.action === "replace")
      .map((row) => [row.de_by_id, row.academy_slug]);
    expect(declared).toEqual(approved);
    expect(migration.rows.filter(({ category }) => category === "C")).toHaveLength(6);
  });
});
