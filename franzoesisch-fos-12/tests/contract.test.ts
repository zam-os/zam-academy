import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import sourceChecks from "../source-checks.json";
import { ALL_EXPECTATIONS, findLesson, LESSONS, SOURCES, STAGES, UNITS } from "../src/curriculum";
import { lessonLink } from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

type CellItem = {
  id: string;
  slug: string;
  language: string;
  tier: string;
  source_link: string;
  concept: string;
  question: string;
  replaces?: string[];
  fast_check?: { options: string[]; correct_index: number };
  choice_distractors?: { text: string; reason: string }[];
  sample_solution?: unknown;
};
type Curriculum = {
  provider: string;
  subject: string;
  grade?: number;
  track?: string;
  topic_code: string;
  topic_title: string;
};
const atoms = cell.atoms as unknown as {
  id: string;
  slug: string;
  title: string;
  namespace: string;
  source_link: string;
  domain: string;
  prerequisites: { atom_id: string; type: string; rationale: string }[];
  curricula: Curriculum[];
  practice_items: CellItem[];
}[];
const items = atoms.flatMap((atom) => atom.practice_items);
const planCodes: Record<number, [string, string]> = {
  1: ["lb1-1", "Kommunikative Fertigkeiten"],
  2: ["lb1-2", "Sprachliche Mittel: Grammatik"],
  3: ["lb1-2", "Sprachliche Mittel: Wortschatz"],
  4: ["lb2", "Interkulturelle Kompetenzen"],
  5: ["lb3", "Text- und Medienkompetenzen"],
  6: ["lb4", "Methodische Kompetenzen"],
  7: ["lb5", "Themengebiete"],
};

describe("public FOS French contract", () => {
  it("pins lesson, atom and item identifiers exactly once", () => {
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
    const ids = [...atoms.map((atom) => atom.id), ...items.map((item) => item.id)];
    expect(ids).toHaveLength(261);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
  });

  it("has one atom and two cards per lesson", () => {
    expect(atoms).toHaveLength(87);
    expect(items).toHaveLength(174);
    for (const [index, atom] of atoms.entries()) {
      const lesson = LESSONS[index];
      expect(atom.slug).toBe(lesson.id);
      expect(atom.title).toBe(lesson.title);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.namespace).toBe("zam-academy-franzoesisch-fos-12");
      expect(atom.practice_items.map((item) => item.slug)).toEqual([
        `${lesson.id}-check`,
        `${lesson.id}-kern`,
      ]);
      for (const edge of atom.prerequisites) {
        const parent = atoms.find((candidate) => candidate.id === edge.atom_id);
        expect(parent).toBeDefined();
        expect(parent?.id).not.toBe(atom.id);
        const prerequisite = parent && findLesson(parent.slug);
        expect(lesson.tracks?.every((track) => prerequisite?.tracks?.includes(track))).toBe(true);
      }

    }
  });

  it("binds every atom to the seven stages and its FOS course tracks", () => {
    for (const atom of atoms) {
      const lesson = findLesson(atom.slug);
      if (!lesson) throw new Error(`Missing lesson ${atom.slug}`);
      const stage = STAGES.find((candidate) => candidate.lb === lesson.lb);
      const [topicCode, topicTitle] = planCodes[lesson.lb];
      expect(atom.curricula).toEqual([
        {
          provider: "zam-academy",
          subject: "franzoesisch-fos-12",
          topic_code: `stage-${lesson.lb}`,
          topic_title: stage?.title,
        },
        ...(lesson.tracks ?? []).map((track) => ({
          provider: "lehrplanplus-bayern",
          school_type: "fos",
          grade: 12,
          subject: "franzoesisch",
          track,
          topic_code: topicCode,
          topic_title: topicTitle,
          exam_relevant: track === "A" || track === "G",
        })),
      ]);
    }
  });

  it("keeps learner-facing card text specific to the current grade and closes quotations", () => {
    for (const item of items) {
      const text = JSON.stringify([item.question, item.concept, item.sample_solution]);
      expect(text, item.slug).not.toMatch(/FOS[- ]11|dixième classe|320 millions|320 Millionen|Abschließend prüfst du Adressat/);
      expect(item.question.match(/«/g)?.length ?? 0, item.slug).toBe(item.question.match(/»/g)?.length ?? 0);
    }
  });
  it("keeps both useful retrieval tiers valid and migration-free", () => {
    for (const item of items) {
      expect(item.question.length).toBeGreaterThan(12);
      expect(item.source_link).toContain(item.slug.replace(/-(check|kern)$/, ""));
      if (item.tier === "tier1_fast") {
        expect(item.fast_check?.options).toHaveLength(2);
        expect(item.fast_check?.options[item.fast_check.correct_index]).toBe(item.concept);
      } else {
        expect(item.tier).toBe("tier2_synthesis");
        expect(item.concept.length).toBeGreaterThan(7);
        expect(JSON.stringify(item.sample_solution).length).toBeGreaterThan(60);
      }
      expect(item.replaces).toBeUndefined();
    }
    expect(cell).not.toHaveProperty("replaces");
    expect(cell).not.toHaveProperty("retired_items");
    expect(mapping).toMatchObject({ status: "proposal-only", approved: null, sources: [], rows: [] });
  });
});

describe("curriculum contract", () => {
  it("maps every official row bidirectionally", () => {
    const rows = coverage.rows;
    expect(rows).toHaveLength(222);
    expect(rows.filter((row) => row.kind === "expectation")).toHaveLength(207);
    expect(rows.filter((row) => row.kind === "content")).toHaveLength(15);
    expect(rows.map((row) => row.code)).toEqual(ALL_EXPECTATIONS);
    for (const row of rows) {
      expect(row.competence.length).toBeGreaterThan(20);
      expect(row.competence).not.toMatch(/\[\/?lang/i);
      expect(row.evidence.length).toBeGreaterThan(35);
      const expected = LESSONS.filter((lesson) => lesson.covers.includes(row.code)).map((lesson) => lesson.id);
      expect(expected.length).toBeGreaterThan(0);
      expect(row.lessons).toEqual(expected);
      for (const id of row.lessons) expect(findLesson(id)?.tracks).toContain(row.track);
      expect(UNITS[row.unit].lb).toBe(row.lb);
    }
    for (const lesson of LESSONS) {
      expect(lesson.covers.some((code) => rows.some((row) => row.code === code))).toBe(true);
      expect(lesson.sourceIds).toEqual(lesson.tracks?.map((track) => `lp-${track}`));
    }
    expect(coverage.core_lessons).toBe(87);
    expect(coverage.optional_lessons).toEqual([]);
  });

  it("assigns the continued-course methods rows by competence instead of by Aufbaukurs number", () => {
    expect(coverage.rows.filter((row) => ["F-4.5", "F-4.6", "F-4.7"].includes(row.code))
      .map(({ code, status, lessons }) => ({ code, status, lessons }))).toEqual([
        { code: "F-4.5", status: "implemented", lessons: ["frfos12-fehlerprotokoll"] },
        { code: "F-4.6", status: "supported", lessons: ["frfos12-fehlerprotokoll"] },
        { code: "F-4.7", status: "supported", lessons: ["frfos12-equipe-deadline"] },
      ]);
  });
  it("uses only displayed curriculum sources with hashes", () => {
    expect(sourceChecks.map(({ id, url }) => ({ id, url }))).toEqual(
      SOURCES.map(({ id, url }) => ({ id, url })),
    );
    const used = new Set(LESSONS.flatMap((lesson) => lesson.sourceIds));
    for (const source of SOURCES) expect(used.has(source.id), source.id).toBe(true);
    for (const check of sourceChecks) expect(check.sha256).toMatch(/^[0-9a-f]{64}$/);
  });
});
