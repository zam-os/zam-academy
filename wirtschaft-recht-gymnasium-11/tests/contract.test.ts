import { expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import contract from "./fixtures/public-contract.json";
import legacyEleven from "./fixtures/de-by-gymnasium-11-wirtschaft-recht-vwl-vgr-ezb-geldpolitik-fiskalpolitik-kvt.json?raw";
import legacyTwelve from "./fixtures/de-by-gymnasium-12-wirtschaft-recht-mikrooekonomie-marktformen-monopol-marktversagen-kvt.json?raw";
import legacyThirteen from "./fixtures/de-by-gymnasium-13-wirtschaft-recht-wirtschaftspolitik-stabilitaetsgesetz-aussenhandel-kvt.json?raw";
import { CURRICULUM_URLS, LESSONS, PATHS, SOURCES, STAGES, stageOf, UNIT_TITLES } from "../src/curriculum";
import { TRACKS } from "../src/model/types";
import { checkCase, checkWorkshop, initialOrder, shownOptions } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const OTHER_TRACKS = ["HG", "SG", "NTG", "MuG", "SWG"];

it("follows both Fachlehrpläne in their order; the other plan is the shared part of the WWG plan", () => {
  expect(PATHS.WWG).toHaveLength(43);
  expect(PATHS.andere).toHaveLength(28);
  expect(LESSONS).toHaveLength(43);
  expect(new Set(LESSONS.map((lesson) => lesson.id)).size).toBe(LESSONS.length);
  // Every lesson of the other plan is a WWG lesson with the same contents; only WWG LB 4, 5 and 7 are WWG-only.
  for (const lesson of LESSONS) {
    expect(lesson.places.WWG, lesson.id).toBeDefined();
    const wwg = lesson.places.WWG!.split(".")[0];
    const andere = lesson.places.andere;
    if (["1", "2", "3"].includes(wwg)) expect(andere).toBe(wwg);
    else if (wwg === "6") expect(andere).toBe("4");
    else expect(andere).toBeUndefined();
  }
  for (const track of TRACKS) {
    const units = PATHS[track].map((lesson) => lesson.places[track] ?? "");
    expect(units.every((unit) => unit in UNIT_TITLES[track])).toBe(true);
    // Each path runs through its Lernbereiche in ascending order.
    const numbers = units.map((unit) => Number(unit.split(".")[0]));
    expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
    for (const lesson of PATHS[track]) {
      expect(lesson.tracks).toContain(track);
      expect(stageOf(lesson, track).track).toBe(track);
      expect(lesson.lehrplan).toContain(`WR11 LB ${lesson.places[track]}`);
    }
  }
  expect(STAGES.map((stage) => [stage.track, stage.lb, stage.hours])).toEqual([
    ["WWG", 1, 24],
    ["WWG", 2, 12],
    ["WWG", 3, 12],
    ["WWG", 4, 10],
    ["WWG", 5, 17],
    ["WWG", 6, 6],
    ["WWG", 7, null],
    ["andere", 1, 24],
    ["andere", 2, 12],
    ["andere", 3, 12],
    ["andere", 4, 6],
  ]);
  // Each WWG Lernbereich has its own colour; the other plan keeps the colour of the same WWG content.
  const wwg = STAGES.filter((stage) => stage.track === "WWG");
  expect(new Set(wwg.map((stage) => stage.accent)).size).toBe(wwg.length);
  const sameAs: Record<number, number> = { 1: 1, 2: 2, 3: 3, 4: 6 };
  for (const stage of STAGES.filter((s) => s.track === "andere")) {
    const twin = wwg.find((w) => w.lb === sameAs[stage.lb])!;
    expect([stage.accent, stage.title]).toEqual([twin.accent, twin.title]);
  }
});

it("maps every competence and content of both plans to lessons of that plan", () => {
  expect(coverage.curriculum).toEqual(CURRICULUM_URLS);
  expect(Object.keys(coverage.curriculum_sha256)).toEqual(["WWG", "andere"]);
  expect(coverage.areas.map((area) => [area.track, area.lb, area.hours])).toEqual(
    STAGES.map((stage) => [stage.track, String(stage.lb), stage.hours]),
  );
  expect(coverage.rows.filter((row) => row.track === "WWG")).toHaveLength(28);
  expect(coverage.rows.filter((row) => row.track === "andere")).toHaveLength(16);
  expect(coverage.contents.filter((row) => row.track === "WWG")).toHaveLength(57);
  expect(coverage.contents.filter((row) => row.track === "andere")).toHaveLength(22);
  const lessons = new Map(LESSONS.map((lesson) => [lesson.id, lesson]));
  for (const row of [...coverage.rows, ...coverage.contents]) {
    const track = row.track as "WWG" | "andere";
    expect(["implemented", "supported"]).toContain(row.status);
    expect(row.evidence.length, JSON.stringify(row)).toBeGreaterThan(20);
    if (row.lessons.length === 0) {
      // Only project contents left to the class (WWG 7.7) may have no lesson.
      expect(row.status, JSON.stringify(row)).toBe("supported");
      expect(row.lb).toBe("7.7");
    }
    for (const id of row.lessons) {
      const lesson = lessons.get(id);
      expect(lesson, id).toBeDefined();
      expect(lesson!.places[track], `${id} in ${track}`).toBeDefined();
      // The WWG project (7.7) builds on lessons of other Lernbereiche; every other row stays in its own.
      if (row.lb !== "7.7") {
        expect(lesson!.places[track], `${id} in ${track}`).toBe(row.lb);
      }
    }
  }
  for (const track of TRACKS) {
    const covered = new Set(
      coverage.rows.filter((row) => row.track === track).flatMap((row) => row.lessons),
    );
    expect(covered, track).toEqual(new Set(PATHS[track].map((lesson) => lesson.id)));
  }
  expect(coverage.optional_lessons).toEqual([]);
});

it("gives every lesson a source, a visual, at least two case decisions and distinct written tasks", () => {
  for (const lesson of LESSONS) {
    expect(lesson.paragraphs.length, lesson.id).toBeGreaterThanOrEqual(2);
    expect(lesson.terms.length).toBeGreaterThanOrEqual(2);
    expect(lesson.visual?.steps.length).toBeGreaterThanOrEqual(2);
    expect(lesson.quiz.wrong).toHaveLength(2);
    expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
    expect(lesson.sourceIds.every((id) => SOURCES.some((source) => source.id === id))).toBe(true);
    for (const track of lesson.tracks ?? []) {
      expect(lesson.sourceIds, lesson.id).toContain(track === "WWG" ? "lp-wwg" : "lp-andere");
    }
    expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
    expect(lesson.casework.steps.length).toBeGreaterThanOrEqual(2);
    expect(
      checkCase(
        lesson.casework,
        lesson.id,
        lesson.casework.steps.map((_, i) => shownOptions(lesson.casework, i, lesson.id).answer),
      ),
    ).toEqual(lesson.casework.steps.map(() => true));
    const workshop = lesson.workshop;
    const assignments = workshop.entries.map((entry) => entry.target);
    expect(
      checkWorkshop(
        workshop,
        workshop.kind === "timeline" ? [...assignments].sort((a, b) => a - b) : assignments,
      ).every(Boolean),
    ).toBe(true);
    if (workshop.kind === "timeline") expect(initialOrder(workshop, lesson.id)).not.toEqual(assignments);
  }
});

// Lessons whose explanation works a concrete case without the words "Beispiel:", "zum Beispiel" or
// "Ein Beispiel". Every other lesson uses one of them.
const EMBEDDED_EXAMPLES: Record<string, RegExp> = {
  zukunftstrends: /Beispiel Arbeitswelt:/,
};

it("works a concrete example in every lesson's explanation", () => {
  for (const lesson of LESSONS) {
    const text = lesson.paragraphs.join(" ");
    const embedded = EMBEDDED_EXAMPLES[lesson.id];
    if (embedded) expect(text, lesson.id).toMatch(embedded);
    else expect(text, lesson.id).toMatch(/(^|\s)Beispiel:|zum Beispiel|Ein Beispiel/);
  }
  // Pinned so that a lesson can't silently fall back on the exception list.
  expect(Object.keys(EMBEDDED_EXAMPLES).every((id) => LESSONS.some((lesson) => lesson.id === id))).toBe(true);
});

it("writes learner text with German conventions", () => {
  for (const lesson of LESSONS) {
    const text = [
      lesson.intro,
      ...lesson.paragraphs,
      lesson.takeaway,
      lesson.quiz.question,
      lesson.quiz.answer,
      ...lesson.quiz.wrong,
      lesson.quiz.explanation,
      ...lesson.terms.flatMap((term) => [term.term, term.text]),
      lesson.tasks[1].prompt,
      lesson.tasks[2].prompt,
    ].join(" ");
    // Decimal comma; paragraph numbers such as "§ 2" or "5.3" never appear in learner text.
    expect(text, lesson.id).not.toMatch(/\d\.\d/);
    // A real minus sign before numbers, never the ASCII hyphen.
    expect(text, lesson.id).not.toMatch(/(^|\s)-\s?\d/);
  }
});

it("pins the cell's ULIDs, prerequisite links, curricula and lesson deep links", () => {
  expect(cell.tile_id).toBe(ZAM_CELL_ID);
  expect(cell.atoms).toHaveLength(LESSONS.length);
  expect(Object.keys(contract)).toEqual(LESSONS.map((lesson) => lesson.id));
  const ids = cell.atoms.flatMap((atom) => [atom.id, ...atom.practice_items.map((item) => item.id)]);
  expect(ids).toHaveLength(43 + 129);
  expect(new Set(ids).size).toBe(ids.length);
  expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
  const slugs = cell.atoms.flatMap((atom) => [atom.slug, ...atom.practice_items.map((item) => item.slug)]);
  expect(new Set(slugs).size).toBe(slugs.length);
  expect(slugs.every((slug) => slug.startsWith("wrg11-"))).toBe(true);
  expect(cell.description).toContain(`${LESSONS.length} Lektionen`);
  expect(cell.description).toContain(`${ids.length - LESSONS.length} Lernkarten`);
  const previous = new Set<string>();
  for (const [index, atom] of cell.atoms.entries()) {
    const lesson = LESSONS[index];
    const record = contract[lesson.id as keyof typeof contract];
    expect(atom.id).toBe(record.atom);
    expect(atom.slug).toBe(`wrg11-${lesson.id}`);
    expect(atom.title).toBe(lesson.title);
    expect(atom.source_link).toBe(lessonLink(lesson.id));
    expect(atom.prerequisites.every((entry) => previous.has(entry.atom_id))).toBe(true);
    const plans = atom.curricula.filter((c) => c.provider === "lehrplanplus-bayern");
    const expected = [
      ...(lesson.places.WWG ? [["WWG", `lb${lesson.places.WWG}`]] : []),
      ...(lesson.places.andere ? OTHER_TRACKS.map((track) => [track, `lb${lesson.places.andere}`]) : []),
    ];
    expect(plans.map((c) => [c.track, c.topic_code])).toEqual(expected);
    for (const plan of plans) {
      expect(plan).toMatchObject({ grade: 11, school_type: "gymnasium", subject: "wirtschaft-und-recht" });
      expect(plan.exam_relevant).toBe(!plan.topic_code.startsWith("lb7"));
    }
    previous.add(atom.id);
    expect(atom.practice_items.length).toBeGreaterThanOrEqual(2);
    expect(atom.practice_items.map((item) => item.slug)).toEqual(Object.keys(record.items));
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
      const text = [item.question, item.concept, item.sample_solution ?? ""].join(" ");
      expect(text, item.slug).not.toMatch(/(^|\s)-\s?\d|\d\.\d/);
    }
  }
});

it("applies the approved mapping: four histories move, eight cards stay active, nothing is retired", async () => {
  expect(mapping.status).toBe("approved");
  expect(mapping.approved).toBe("2026-12-07");
  expect(mapping.source).toContain(mapping.approved);
  expect(mapping.source).toContain("Zuordnung freigeben");
  expect("retired_items" in cell).toBe(false);
  const items = cell.atoms.flatMap((atom) => atom.practice_items) as Array<{ slug: string; replaces?: string[] }>;
  const fixtures = new Map([
    ["de-by:gymnasium-11-wirtschaft-recht-vwl-vgr-ezb-geldpolitik-fiskalpolitik", legacyEleven],
    ["de-by:gymnasium-12-wirtschaft-recht-mikrooekonomie-marktformen-monopol-marktversagen", legacyTwelve],
    ["de-by:gymnasium-13-wirtschaft-recht-wirtschaftspolitik-stabilitaetsgesetz-aussenhandel", legacyThirteen],
  ]);
  expect(mapping.sources.map((source) => source.tile_id)).toEqual([...fixtures.keys()]);
  const oldItems: string[] = [];
  for (const source of mapping.sources) {
    const raw = fixtures.get(source.tile_id)!;
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
    expect(
      Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join(""),
    ).toBe(source.sha256);
    const old = JSON.parse(raw) as {
      tile_id: string;
      version: string;
      atoms: { practice_items: { id: string }[] }[];
    };
    expect(old.version).toBe(source.version);
    for (const atom of old.atoms) {
      oldItems.push(...atom.practice_items.map((item) => `${old.tile_id}/${item.id}`));
    }
  }
  // Every old item has exactly one row.
  expect(mapping.rows.map((row) => `${row.de_by_cell}/${row.de_by_id}`).sort()).toEqual(oldItems.sort());
  const slugs = items.map((item) => item.slug);
  for (const row of mapping.rows) {
    expect(row.reason.length).toBeGreaterThan(40);
    if (row.category === "C") {
      expect(row.academy_slug).toBeNull();
      // Grade 11 J02 and J04 leave with the Grade 11 cell when ZAM bundles this one (Thomas, 2026-12-07).
      const withCell = row.de_by_cell.startsWith("de-by:gymnasium-11-") && /J0[24]$/.test(row.de_by_id);
      expect(row.action).toBe(withCell ? "retire-with-cell" : "keep-active");
    } else {
      expect(row.action).toBe("replace");
      expect(slugs.filter((slug) => slug === row.academy_slug)).toHaveLength(1);
    }
  }
  const byPair = (a: [unknown, unknown], b: [unknown, unknown]) => String(a[0]).localeCompare(String(b[0]));
  expect(
    items
      .filter((item) => item.replaces)
      .map((item) => [item.slug, item.replaces] as [unknown, unknown])
      .sort(byPair),
  ).toEqual(
    mapping.rows
      .filter((row) => row.action === "replace")
      .map((row) => [row.academy_slug, [row.de_by_id]] as [unknown, unknown])
      .sort(byPair),
  );
  expect(mapping.rows.filter((row) => row.category === "A").map((row) => row.academy_slug)).toEqual([
    "wrg11-bruttoinlandsprodukt-real",
    "wrg11-waehrungsunion-ezb",
    "wrg11-oeffentliche-gueter-merkmale",
    "wrg11-kostenvorteile-komparativ",
  ]);
  expect(mapping.rows.filter((row) => row.category === "B")).toHaveLength(0);
});
