import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import sourceChecks from "../source-checks.json";
import { ALL_EXPECTATIONS, findLesson, LESSONS, SOURCES, STAGES } from "../src/curriculum";
import type { Track } from "../src/model/types";
import { lessonLink } from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

type CellItem = {
  id: string;
  slug: string;
  language: string;
  tier: string;
  source_link: string;
  concept: string;
  question?: string;
  replaces?: string[];
  fast_check?: { options: string[]; correct_index: number };
  choice_distractors?: { text: string; reason: string }[];
  sample_solution?: unknown;
};
const atoms = cell.atoms as unknown as {
  id: string;
  slug: string;
  title: string;
  namespace: string;
  source_link: string;
  domain: string;
  prerequisites: { atom_id: string; type: string; rationale: string }[];
  curricula: {
    provider: string;
    subject: string;
    grade?: number;
    track?: Track;
    topic_code: string;
    topic_title: string;
  }[];
  practice_items: CellItem[];
}[];
const items = atoms.flatMap((atom) => atom.practice_items);
const validUlid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("public F12 contract", () => {
  it("pins every lesson, atom and item exactly once", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(contract.lessons);
    expect(contract.tile_id).toBe(cell.tile_id);
    expect(
      atoms.map((atom) => ({
        id: atom.id,
        slug: atom.slug,
        items: atom.practice_items.map((item) => ({
          id: item.id,
          slug: item.slug,
          source_link: item.source_link,
        })),
      })),
    ).toEqual(contract.atoms);
    const ids = [
      ...atoms.map((atom) => atom.id),
      ...items.map((item) => item.id),
    ];
    expect(ids).toHaveLength(177);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => validUlid.test(id))).toBe(true);
  });

  it("has one atom per lesson with stable links and track-local prerequisites", () => {
    expect(atoms).toHaveLength(59);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    for (const atom of atoms) {
      const lesson = findLesson(atom.slug);
      expect(lesson).toBeDefined();
      expect(atom.title).toBe(lesson!.title);
      expect(atom.source_link).toBe(lessonLink(lesson!.id));
      expect(atom.namespace).toBe("zam-academy-franzoesisch-gymnasium-12");
      expect(atom.practice_items.map((item) => item.slug)).toEqual([
        `${lesson!.id}-check`,
        `${lesson!.id}-kern`,
      ]);
      const officialTracks = atom.curricula
        .filter((binding) => binding.provider === "lehrplanplus-bayern")
        .map((binding) => binding.track);
      expect(officialTracks).toEqual(lesson!.tracks);
      for (const prerequisite of atom.prerequisites) {
        const target = atoms.find((candidate) => candidate.id === prerequisite.atom_id);
        expect(target).toBeDefined();
        const trackOverlap = findLesson(target!.slug)!.tracks.some(
          (track) => lesson!.tracks.includes(track),
        );
        expect(trackOverlap).toBe(true);
      }
    }
  });

  it("contains two useful retrieval cards per lesson", () => {
    expect(items).toHaveLength(118);
    for (const item of items) {
      expect(item.language).toBe("de");
      expect(item.concept.length).toBeGreaterThan(4);
      if (item.tier === "tier1_fast") {
        expect(item.fast_check?.options).toHaveLength(2);
        expect(item.fast_check?.correct_index).toBe(0);
        expect(item.choice_distractors).toHaveLength(2);
        if (
          item.slug !== "fr12-la-haine-leitmotiv-check" &&
          item.slug !== "fr12-laicite-modeles-check"
        )
          expect(item.fast_check?.options[item.fast_check!.correct_index]).toBe(item.concept);
        for (const distractor of item.choice_distractors ?? []) {
          expect(distractor.reason).toContain(distractor.text);
          expect(distractor.reason.length).toBeGreaterThan(80);
        }
      } else {
        expect(item.tier).toBe("tier2_synthesis");
        expect(item.question!.length).toBeGreaterThan(20);
        expect(JSON.stringify(item.sample_solution).length).toBeGreaterThan(300);
      }
    }
    expect(
      new Set(items.filter((item) => item.tier === "tier2_synthesis").map((item) => item.question)).size,
    ).toBe(59);
    expect(cell).not.toHaveProperty("replaces");
    expect(cell).not.toHaveProperty("retired_items");
  });
});

describe("curriculum and legacy contracts", () => {
  it("maps 240 official rows bidirectionally across all three tracks", () => {
    expect(coverage.rows).toHaveLength(240);
    expect(coverage.rows.filter((row) => row.track === "gA")).toHaveLength(84);
    expect(coverage.rows.filter((row) => row.track === "eA")).toHaveLength(96);
    expect(coverage.rows.filter((row) => row.track === "spaet")).toHaveLength(60);
    expect(coverage.rows.filter((row) => row.kind === "content")).toHaveLength(24);
    expect(coverage.rows.map((row) => row.code)).toEqual(ALL_EXPECTATIONS);
    for (const row of coverage.rows) {
      expect(row.competence.length).toBeGreaterThan(20);
      expect(row.evidence.length).toBeGreaterThan(35);
      expect(row.lb).toBe(Number(row.unit.split(".")[0]));
      const expected = LESSONS.filter((lesson) => lesson.covers.includes(row.code)).map(
        (lesson) => lesson.id,
      );
      expect(row.lessons).toEqual(expected);
      for (const id of row.lessons) expect(findLesson(id)!.tracks).toContain(row.track);
    }
    for (const lesson of LESSONS) {
      expect(lesson.covers.some((code) => coverage.rows.some((row) => row.code === code))).toBe(true);
      expect(lesson.sourceIds).toContain("lp");
    }
    expect(coverage.core_lessons).toBe(59);
    expect(coverage.optional_lessons).toEqual([]);
  });

  it("uses only displayed sources with verified titles and hashes", () => {
    expect(sourceChecks.map(({ id, url }) => ({ id, url }))).toEqual(
      SOURCES.map(({ id, url }) => ({ id, url })),
    );
    const used = new Set(LESSONS.flatMap((lesson) => lesson.sourceIds));
    for (const source of SOURCES) expect(used.has(source.id), source.id).toBe(true);
    for (const check of sourceChecks) {
      expect(check.title.length).toBeGreaterThan(8);
      expect(check.sha256).toMatch(/^[0-9a-f]{64}$/);
    }
  });

  it("publishes exactly the two explicitly approved transfers", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-09");
    expect(mapping.source).toContain("Mapping freigegeben");
    expect(mapping.rows).toHaveLength(4);
    expect(mapping.rows.filter((row) => row.category === "A")).toHaveLength(2);
    expect(mapping.rows.filter((row) => row.category === "C")).toHaveLength(2);
    expect(mapping.rows.some((row) => row.de_by_cell.includes("gymnasium-13"))).toBe(false);
    expect(mapping.rows.filter((row) => row.category === "A").map((row) => row.action)).toEqual([
      "replace",
      "replace",
    ]);
    expect(items.filter((item) => item.replaces).map((item) => [item.slug, item.replaces])).toEqual([
      ["fr12-la-haine-leitmotiv-check", ["01K8GCD0000000000000000J01"]],
      ["fr12-laicite-modeles-check", ["01K8GCD0000000000000000J03"]],
    ]);
    expect(cell).not.toHaveProperty("retired_items");
  });
});
