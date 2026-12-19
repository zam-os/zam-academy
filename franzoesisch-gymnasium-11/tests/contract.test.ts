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
const atoms = cell.atoms as unknown as {
  id: string;
  slug: string;
  title: string;
  namespace: string;
  source_link: string;
  domain: string;
  prerequisites: { atom_id: string; type: string; rationale: string }[];
  curricula: { provider: string; subject: string; grade?: number; topic_code: string; topic_title: string }[];
  practice_items: CellItem[];
}[];
const items = atoms.flatMap((atom) => atom.practice_items);
const stageCodes = new Map(STAGES.map((stage) => [stage.lb, [`stage-${stage.lb}`, stage.title]]));
const planCodes: Record<number, [string, string]> = {
  1: ["lb1-1", "Kommunikative Fertigkeiten"],
  2: ["lb1-2", "Verfügen über sprachliche Mittel"],
  3: ["lb1-2", "Verfügen über sprachliche Mittel"],
  4: ["lb2", "Interkulturelle Kompetenzen"],
  5: ["lb3", "Text- und Medienkompetenzen"],
  6: ["lb4", "Methodische Kompetenzen"],
  7: ["lb5", "Themengebiete"],
};

describe("public F11 contract", () => {
  it("pins all lesson, atom and item identifiers exactly once", () => {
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
    expect(ids).toHaveLength(168);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
  });

  it("has one atom per lesson with a stable deep link and prerequisite chain", () => {
    expect(atoms).toHaveLength(56);
    for (const [index, atom] of atoms.entries()) {
      const lesson = LESSONS[index];
      expect(atom.slug).toBe(lesson.id);
      expect(atom.title).toBe(lesson.title);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.namespace).toBe("zam-academy-franzoesisch-gymnasium-11");
      expect(atom.practice_items.map((item) => item.slug)).toEqual([
        `${lesson.id}-check`,
        `${lesson.id}-kern`,
      ]);
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(atom.source_link);
        expect(item.language).toBe("de");
        expect(item.concept.length).toBeGreaterThan(4);
      }
      expect(atom.prerequisites).toEqual(
        index === 0
          ? []
          : [{
              atom_id: atoms[index - 1].id,
              type: "soft",
              rationale: "Baut auf der vorhergehenden Lektion des gemeinsamen F11-Lernpfads auf.",
            }],
      );
    }
  });

  it("binds every atom to the seven-stage app path and the F11 Fachlehrplan", () => {
    for (const atom of atoms) {
      const lesson = findLesson(atom.slug);
      if (!lesson) throw new Error(`Missing lesson ${atom.slug}`);
      expect(atom.curricula).toEqual([
        {
          provider: "zam-academy",
          subject: "franzoesisch-gymnasium-11",
          topic_code: stageCodes.get(lesson.lb)?.[0],
          topic_title: stageCodes.get(lesson.lb)?.[1],
        },
        {
          provider: "lehrplanplus-bayern",
          school_type: "gymnasium",
          grade: 11,
          subject: "franzoesisch",
          topic_code: planCodes[lesson.lb][0],
          topic_title: planCodes[lesson.lb][1],
          exam_relevant: true,
        },
      ]);
    }
  });

  it("contains two useful, valid retrieval cards per lesson", () => {
    expect(items).toHaveLength(112);
    for (const item of items) {
      expect(item.question.length).toBeGreaterThan(20);
      if (item.tier === "tier1_fast") {
        expect(item.concept.length).toBeGreaterThan(4);
        if (item.slug !== "fr11-gerondif-check")
          expect(item.fast_check?.options[item.fast_check.correct_index]).toBe(item.concept);
        expect(item.fast_check?.options).toHaveLength(2);
        expect(item.choice_distractors).toHaveLength(2);
        for (const distractor of item.choice_distractors ?? []) {
          expect(distractor.reason).toContain(distractor.text);
          expect(distractor.reason.length).toBeGreaterThan(80);
        }
      } else {
        expect(item.tier).toBe("tier2_synthesis");
        expect(item.concept.length).toBeGreaterThan(20);
        expect(JSON.stringify(item.sample_solution).length).toBeGreaterThan(300);
      }
      expect(item.replaces, item.slug).toEqual(
        item.slug === "fr11-gerondif-check"
          ? ["01K8GAD0000000000000000J01"]
          : undefined,
      );
    }
    expect(
      new Set(
        items
          .filter((item) => item.tier === "tier2_synthesis")
          .map((item) => item.question),
      ).size,
    ).toBe(56);
    expect(
      items
        .flatMap((item) => item.choice_distractors ?? [])
        .filter((distractor) =>
          distractor.reason.endsWith(
            "Diese Option verfehlt die entscheidende Beziehung und ist deshalb im konkreten Fall unzutreffend.",
          ),
        ),
    ).toHaveLength(0);
    const domains: Record<string, number> = {};
    for (const atom of atoms) domains[atom.domain] = (domains[atom.domain] ?? 0) + 1;
    expect(domains).toEqual({
      "franzoesisch/kommunikation": 15,
      "franzoesisch/grammatik": 8,
      "franzoesisch/wortschatz": 7,
      "franzoesisch/landeskunde": 14,
      "franzoesisch/texte-medien": 7,
      "franzoesisch/methodik": 5,
    });
  });
});

describe("curriculum and legacy contracts", () => {
  it("maps 42 expectations and 11 contents bidirectionally", () => {
    const rows = coverage.rows;
    expect(rows).toHaveLength(53);
    expect(rows.filter((row) => row.kind === "expectation")).toHaveLength(42);
    expect(rows.filter((row) => row.kind === "content")).toHaveLength(11);
    expect(rows.map((row) => row.code)).toEqual(ALL_EXPECTATIONS);
    for (const row of rows) {
      expect(row.competence.length).toBeGreaterThan(20);
      expect(row.evidence.length).toBeGreaterThan(35);
      const expected = LESSONS.filter((lesson) => lesson.covers.includes(row.code)).map((lesson) => lesson.id);
      expect(row.lessons).toEqual(expected);
      expect(UNITS[row.unit].lb).toBe(row.lb);
    }
    for (const lesson of LESSONS) {
      expect(lesson.covers.some((code) => rows.some((row) => row.code === code))).toBe(true);
      expect(lesson.sourceIds).toContain("lp");
    }
    expect(coverage.core_lessons).toBe(56);
    expect(coverage.optional_lessons).toEqual([]);
  });

  it("uses only displayed sources with checked real titles and hashes", () => {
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

  it("publishes exactly the one explicitly approved A transfer", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-07");
    expect(mapping.source).toContain("erteile ich sie hiermit");
    expect(mapping.rows).toHaveLength(8);
    expect(mapping.rows.filter((row) => row.category === "A")).toHaveLength(1);
    expect(mapping.rows.filter((row) => row.category === "C")).toHaveLength(7);
    expect(cell).not.toHaveProperty("retired_items");
    expect(
      items.filter((item) => item.replaces).map((item) => [item.slug, item.replaces]),
    ).toEqual([
      ["fr11-gerondif-check", ["01K8GAD0000000000000000J01"]],
    ]);
    const approved = mapping.rows.find((row) => row.category === "A");
    expect(approved?.academy_slug).toBe("fr11-gerondif-check");
    expect(approved?.action).toBe("replace");
  });
});
