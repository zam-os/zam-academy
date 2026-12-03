import { expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import migration from "../replaces-de-by.json";
import contract from "./fixtures/public-contract.json";
import legacyNine from "./fixtures/de-by-gymnasium-9-wirtschaft-recht-arbeitsrecht-soziale-marktwirtschaft-konjunktur-kvt.json?raw";
import legacyTen from "./fixtures/de-by-gymnasium-10-wirtschaft-recht-bgb-vertragsrecht-unternehmen-kvt.json?raw";
import { LESSONS, SOURCES, STAGES } from "../src/curriculum";
import { checkCase, checkWorkshop, initialOrder, shownOptions } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

it("maps every lesson and point of the official curriculum", () => {
  expect(STAGES.map((stage) => stage.hours)).toEqual([14, 18, 24]);
  expect(coverage.areas.map((area) => [area.lb, area.hours])).toEqual([
    ["1", 14],
    ["2", 42],
    ["2.1", 18],
    ["2.2", 24],
  ]);
  expect(coverage.rows).toHaveLength(13);
  expect(coverage.contents).toHaveLength(17);
  expect(coverage.rows.filter((row) => row.status === "supported")).toHaveLength(3);
  const lessons = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));
  for (const row of [...coverage.rows, ...coverage.contents]) {
    expect(row.lessons.length).toBeGreaterThan(0);
    for (const id of row.lessons) {
      expect(lessons.get(id)?.unit).toBe(row.lb);
      expect(lessons.get(id)?.tracks).toEqual([row.track]);
    }
  }
  expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(new Set(lessons.keys()));
});

it("gives every lesson a source, a visual, two case decisions and distinct written tasks", () => {
  for (const lesson of LESSONS) {
    expect(lesson.paragraphs.length, lesson.id).toBeGreaterThanOrEqual(2);
    expect(lesson.terms.length).toBeGreaterThanOrEqual(2);
    expect(lesson.visual?.steps.length).toBeGreaterThanOrEqual(2);
    expect(lesson.quiz.wrong).toHaveLength(2);
    expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
    expect(lesson.sourceIds.every((id) => SOURCES.some((source) => source.id === id))).toBe(true);
    expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
    expect(lesson.casework.steps).toHaveLength(2);
    expect(
      checkCase(
        lesson.casework,
        lesson.id,
        lesson.casework.steps.map((_, i) => shownOptions(lesson.casework, i, lesson.id).answer),
      ),
    ).toEqual([true, true]);
    const workshop = lesson.workshop;
    const assignments = workshop.entries.map((entry) => entry.target);
    expect(
      checkWorkshop(
        workshop,
        workshop.kind === "timeline" ? [...assignments].sort((a, b) => a - b) : assignments,
      ).every(Boolean),
    ).toBe(true);
    if (workshop.kind === "timeline") expect(initialOrder(workshop, lesson.id)).not.toEqual(assignments);
    expect(lesson.paragraphs.join(" ")).not.toMatch(/\d\.\d/);
  }
});

it("pins the cell's ULIDs, prerequisite links and lesson deep links", () => {
  expect(cell.tile_id).toBe(ZAM_CELL_ID);
  expect(cell.atoms).toHaveLength(LESSONS.length);
  const ids = cell.atoms.flatMap((atom) => [atom.id, ...atom.practice_items.map((item) => item.id)]);
  expect(ids).toHaveLength(84);
  expect(new Set(ids).size).toBe(ids.length);
  expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
  const previous = new Set<string>();
  for (const [index, atom] of cell.atoms.entries()) {
    const lesson = LESSONS[index];
    const record = contract[lesson.id as keyof typeof contract];
    expect(atom.id).toBe(record.atom);
    expect(atom.title).toBe(lesson.title);
    expect(atom.source_link).toBe(lessonLink(lesson.id));
    expect(atom.prerequisites.every((entry) => previous.has(entry.atom_id))).toBe(true);
    expect(atom.curricula.find((c) => c.provider === "lehrplanplus-bayern")).toMatchObject({
      grade: 9,
      school_type: "gymnasium",
      subject: "wirtschaft-und-recht",
      track: "WWG",
      topic_code: `lb${lesson.unit}`,
    });
    previous.add(atom.id);
    for (const item of atom.practice_items) {
      expect(item.id).toBe((record.items as Record<string, string>)[item.slug]);
      expect(item.source_link).toBe(atom.source_link);
      expect(parseTrainingDeepLink(new URL(item.source_link).hash)).toEqual({ lessonId: lesson.id });
      if (item.tier === "tier1_fast") {
        expect(item.fast_check?.options).toHaveLength(2);
        expect(item.fast_check?.options[0]).toBe(item.concept);
        expect(item.fast_check?.correct_index).toBe(0);
      } else {
        expect(item.sample_solution?.length).toBeGreaterThan(20);
      }
    }
  }
});

it("applies the approved retirements to exactly the mapped legacy items", async () => {
  expect(migration.status).toBe("approved");
  expect(migration.approved).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(migration.source).toContain(migration.approved);
  expect(cell.atoms.flatMap((atom) => atom.practice_items).every((item) => !("replaces" in item))).toBe(
    true,
  );
  const fixtures = new Map([
    ["de-by:gymnasium-9-wirtschaft-recht-arbeitsrecht-soziale-marktwirtschaft-konjunktur", legacyNine],
    ["de-by:gymnasium-10-wirtschaft-recht-bgb-vertragsrecht-unternehmen", legacyTen],
  ]);
  const oldItems: string[] = [];
  for (const source of migration.sources) {
    const raw = fixtures.get(source.tile_id);
    expect(raw).toBeDefined();
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
    expect(
      Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join(""),
    ).toBe(source.sha256);
    const old = JSON.parse(raw!) as {
      tile_id: string;
      version: string;
      atoms: { practice_items: { id: string }[] }[];
    };
    expect(old.tile_id).toBe(source.tile_id);
    expect(old.version).toBe(source.version);
    for (const atom of old.atoms) {
      oldItems.push(...atom.practice_items.map((item) => `${old.tile_id}/${item.id}`));
    }
  }
  expect(migration.rows.map((row) => `${row.de_by_cell}/${row.de_by_id}`).sort()).toEqual(
    oldItems.sort(),
  );
  for (const row of migration.rows) {
    expect(row.category).toBe("C");
    expect(row.academy_slug).toBeNull();
    expect(["keep-active", "retire"]).toContain(row.action);
    expect(row.reason.length).toBeGreaterThan(20);
  }
  const retirements = migration.rows
    .filter((row) => row.action === "retire")
    .map((row) => ({ id: row.de_by_id, reason: row.reason }));
  expect(retirements).toHaveLength(3);
  expect(cell.retired_items).toEqual(retirements);
});
