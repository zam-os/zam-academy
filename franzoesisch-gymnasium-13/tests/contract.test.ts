import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import sourceChecks from "../source-checks.json";
import { ALL_EXPECTATIONS, findLesson, LESSONS, SOURCES, STAGES } from "../src/curriculum";
import type { Track } from "../src/model/types";
import { lessonLink } from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";
import legacy from "./fixtures/de-by-gymnasium-13-franzoesisch-francophonie-maghreb-quebec-ben-jelloun-kvt.json";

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

describe("public F13 contract", () => {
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
    expect(ids).toHaveLength(153);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => validUlid.test(id))).toBe(true);
  });

  it("has one atom per lesson with stable links and track-local prerequisites", () => {
    expect(atoms).toHaveLength(51);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    for (const atom of atoms) {
      const lesson = findLesson(atom.slug);
      expect(lesson).toBeDefined();
      expect(atom.title).toBe(lesson!.title);
      expect(atom.source_link).toBe(lessonLink(lesson!.id));
      expect(atom.namespace).toBe("zam-academy-franzoesisch-gymnasium-13");
      expect(atom.practice_items.map((item) => item.slug)).toEqual([
        `${lesson!.id}-check`,
        `${lesson!.id}-kern`,
      ]);
      const official = atom.curricula.filter((binding) => binding.provider === "lehrplanplus-bayern");
      expect(official.map((binding) => binding.track)).toEqual(lesson!.tracks);
      for (const binding of official) expect(binding.grade).toBe(13);
      expect(atom.curricula[0]).toMatchObject({
        provider: "zam-academy",
        subject: "franzoesisch-gymnasium-13",
        topic_code: `stage-${lesson!.lb}`,
      });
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
    expect(items).toHaveLength(102);
    for (const item of items) {
      expect(item.language).toBe("de");
      expect(item.concept.length).toBeGreaterThan(4);
      if (item.tier === "tier1_fast") {
        expect(item.fast_check?.options).toHaveLength(2);
        expect(item.fast_check?.correct_index).toBe(0);
        expect(item.choice_distractors).toHaveLength(2);
        expect(item.fast_check?.options[item.fast_check!.correct_index]).toBe(item.concept);
        expect(item.fast_check?.options[1]).toBe(item.choice_distractors?.[0].text);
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
    ).toBe(51);
    expect(cell).not.toHaveProperty("replaces");
    expect(cell).not.toHaveProperty("retired_items");
  });
});

describe("curriculum and legacy contracts", () => {
  it("maps 236 official rows bidirectionally across all three tracks", () => {
    expect(coverage.grade).toBe(13);
    expect(coverage.rows).toHaveLength(236);
    expect(coverage.rows.filter((row) => row.track === "gA")).toHaveLength(84);
    expect(coverage.rows.filter((row) => row.track === "eA")).toHaveLength(96);
    expect(coverage.rows.filter((row) => row.track === "spaet")).toHaveLength(56);
    expect(coverage.rows.filter((row) => row.kind === "content")).toHaveLength(23);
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
      const plans = { gA: "lp", eA: "lpea", spaet: "lpspaet" } as const;
      for (const track of lesson.tracks) expect(lesson.sourceIds).toContain(plans[track]);
    }
    for (const row of coverage.rows) expect(["implemented", "supported"]).toContain(row.status);
    expect(coverage.core_lessons).toBe(51);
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

  it("publishes exactly the approved Négritude transfer", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-13");
    expect(mapping.source).toContain("Freigabe für Kartenübernahmen erteilt");
    expect(mapping.rows).toHaveLength(4);
    expect(new Set(mapping.rows.map((row) => row.de_by_id)).size).toBe(4);
    const transfers = mapping.rows.filter((row) => row.category === "A" || row.category === "B");
    expect(transfers.map((row) => [row.de_by_id, row.academy_slug, row.action])).toEqual([
      ["01K8GDC0000000000000000J01", "fr13-francophonie-outre-mer-check", "replace"],
    ]);
    for (const row of mapping.rows.filter((entry) => entry.category === "C")) {
      expect(row.action).toBe("keep-active");
      expect(row.academy_slug).toBeNull();
    }
    expect(items.filter((item) => item.replaces).map((item) => [item.slug, item.replaces])).toEqual([
      ["fr13-francophonie-outre-mer-check", ["01K8GDC0000000000000000J01"]],
    ]);
    expect(cell).not.toHaveProperty("retired_items");
  });

  it("keeps the Négritude successor byte-identical to the old card", () => {
    const old = legacy.atoms
      .flatMap((atom) => atom.practice_items)
      .find((item) => item.id === "01K8GDC0000000000000000J01") as unknown as CellItem;
    const next = items.find((item) => item.slug === "fr13-francophonie-outre-mer-check")!;
    expect(next.question).toBe(old.question);
    expect(next.concept).toBe(old.concept);
    expect(next.fast_check).toEqual(old.fast_check);
    expect(findLesson("fr13-francophonie-outre-mer")!.quiz.question).toBe(old.question);
    expect(legacy.atoms.flatMap((atom) => atom.practice_items).map((item) => item.id).sort()).toEqual(
      mapping.rows.map((row) => row.de_by_id).sort(),
    );
  });
});
