import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import sourceChecks from "../source-checks.json";
import { ALL_EXPECTATIONS, findLesson, LESSONS, SOURCES, STAGES, UNITS } from "../src/curriculum";
import { lessonLink } from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

type ContractItem = {
  id: string;
  slug: string;
  language: string;
  tier: string;
  source_link: string;
  concept: string;
  question?: string;
  replaces?: string[];
  fast_check?: {
    options: string[];
    correct_index: number;
  };
  choice_distractors?: { text: string; reason: string }[];
  sample_solution?: unknown;
};
const ITEMS = (
  cell.atoms as unknown as { practice_items: ContractItem[] }[]
).flatMap((atom) => atom.practice_items);
/** The stage of the learning path (zam-academy provider) and the Lernbereich of the plan (lehrplanplus-bayern provider). */
const STAGE_CODES: Record<number, [string, string]> = {
  1: ["stage-1", "Verstehen und sich mitteilen"],
  2: ["stage-2", "Grammatik"],
  3: ["stage-3", "Wortschatz und Aussprache"],
  4: ["stage-4", "Frankreich, Maghreb und Europa"],
  5: ["stage-5", "Texte und Medien"],
  6: ["stage-6", "Lernen lernen"],
  7: ["stage-7", "Themengebiete"],
};
const PLAN_CODES: Record<string, [string, string]> = {
  "1.1": ["lb1-1", "Kommunikative Fertigkeiten"],
  "1.2.1": ["lb1-2", "Verfügen über sprachliche Mittel"],
  "1.2.2": ["lb1-2", "Verfügen über sprachliche Mittel"],
  "1.2.3": ["lb1-2", "Verfügen über sprachliche Mittel"],
  "2": ["lb2", "Interkulturelle Kompetenzen"],
  "3": ["lb3", "Text- und Medienkompetenzen"],
  "4": ["lb4", "Methodische Kompetenzen"],
  "5": ["lb5", "Themengebiete"],
};

describe("public learning contract", () => {
  it("pins every lesson id and every atom and card id that ZAM cites", () => {
    expect(LESSONS.map((l) => l.id)).toEqual(contract.lessons);
    expect(contract.tile_id).toBe(cell.tile_id);
    expect(
      cell.atoms.map((a) => ({
        id: a.id,
        slug: a.slug,
        items: a.practice_items.map((i) => ({ id: i.id, slug: i.slug, source_link: i.source_link })),
      })),
    ).toEqual(contract.atoms);
  });
  it("has one atom per lesson, in lesson order, citing that lesson", () => {
    expect(cell.atoms).toHaveLength(LESSONS.length);
    cell.atoms.forEach((atom, i) => {
      const lesson = LESSONS[i];
      expect(atom.slug).toBe(`fr10-${lesson.id.slice("fr-".length)}`);
      expect(atom.title).toBe(lesson.title);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(new URL(atom.source_link).hash).toBe(`#lesson=${lesson.id}`);
      expect(atom.namespace).toBe("zam-academy-franzoesisch-gymnasium-10");
    });
  });
  it("binds every lesson to its stage and to its Lernbereich for 1. und 2. Fremdsprache", () => {
    for (const atom of cell.atoms) {
      const lesson = findLesson(new URL(atom.source_link).hash.slice("#lesson=".length));
      if (!lesson) throw new Error("Unbekannter Lektionsanker");
      expect(atom.curricula).toEqual([
        {
          provider: "zam-academy",
          subject: "franzoesisch-gymnasium-10",
          topic_code: STAGE_CODES[lesson.lb][0],
          topic_title: STAGE_CODES[lesson.lb][1],
        },
        ...(lesson.optional
          ? []
          : [{
              provider: "lehrplanplus-bayern",
              school_type: "gymnasium",
              grade: 10,
              subject: "franzoesisch",
              topic_code: PLAN_CODES[lesson.unit][0],
              topic_title: PLAN_CODES[lesson.unit][1],
              exam_relevant: true,
            }]),
      ]);
    }
  });
  it("gives each lesson three single-point cards, plus the whole B-row successor", () => {
    const ids = new Set<string>();
    for (const atom of cell.atoms) {
      const lesson = findLesson(new URL(atom.source_link).hash.slice("#lesson=".length));
      const suffixes = ["check", "kern", "extra"];
      if (lesson?.id === "fr-subjonctif-formes") suffixes.push("system");
      expect(atom.practice_items.map((i) => i.slug.slice(atom.slug.length + 1))).toEqual(suffixes);
      for (const item of atom.practice_items) {
        expect(item.slug.startsWith(`${atom.slug}-`)).toBe(true);
        expect(item.source_link).toBe(atom.source_link);
        expect(item.id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
        expect(ids.has(item.id)).toBe(false);
        ids.add(item.id);
        expect(item.language).toBe("de");
        expect(item.concept.trim().length).toBeGreaterThan(0);
        expect(item.concept).not.toBe(lesson?.takeaway);
        expect(`${item.question ?? ""} ${item.concept}`).not.toMatch(/\*\*|Lektion|im Text|siehe oben/);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options[item.fast_check.correct_index]).toBe(item.concept);
          expect(item.choice_distractors).toHaveLength(2);
          for (const distractor of item.choice_distractors ?? []) {
            expect(distractor.reason.length).toBeGreaterThan(35);
            expect(distractor.reason).toContain(distractor.text);
            expect(distractor.reason).not.toMatch(
              /^Verwechselt einen häufigen Oberflächenhinweis|^Vermischt eine plausible/,
            );
          }
        } else {
          expect(JSON.stringify(item.sample_solution).length).toBeGreaterThan(60);
        }
        if (item.slug.endsWith("-kern"))
          expect(item.concept).not.toMatch(/(?:\b3\.|\b22\.)$/);
      }
      expect(atom.practice_items[0].tier).toBe("tier1_fast");
      expect(atom.practice_items[1].tier).toBe("tier2_synthesis");
    }
    expect(new Set([...cell.atoms.map((a) => a.id), ...ids]).size).toBe(cell.atoms.length + ITEMS.length);
  });
  it("uses real ULIDs, generated once: a date of this year and random tails", () => {
    const alphabet = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
    const time = (id: string) => [...id.slice(0, 10)].reduce((n, ch) => n * 32 + alphabet.indexOf(ch), 0);
    const ids = [...cell.atoms.map((a) => a.id), ...ITEMS.map((i) => i.id)];
    for (const id of ids) {
      expect(time(id)).toBeGreaterThan(Date.UTC(2026, 9, 1));
      expect(time(id)).toBeLessThan(Date.UTC(2026, 11, 31));
    }
    // Sixteen random characters: no id repeats its tail, and none is a pattern.
    expect(new Set(ids.map((id) => id.slice(10))).size).toBe(ids.length);
    for (const id of ids) expect(new Set(id.slice(10)).size).toBeGreaterThan(5);
  });
  it("links each lesson to the lessons it builds on, without a cycle", () => {
    const ids = new Set(cell.atoms.map((atom) => atom.id));
    const edges = new Map<string, string[]>();
    let count = 0;
    for (const atom of cell.atoms) {
      edges.set(atom.id, atom.prerequisites.map((pre) => pre.atom_id));
      for (const pre of atom.prerequisites) {
        count += 1;
        expect(["hard", "soft"]).toContain(pre.type);
        expect(pre.rationale.length).toBeGreaterThan(20);
        expect(ids.has(pre.atom_id), atom.slug).toBe(true);
        expect(pre.atom_id, atom.slug).not.toBe(atom.id);
      }
    }
    // Walking the prerequisites of each atom never returns to it.
    for (const atom of cell.atoms) {
      const seen = new Set<string>();
      const stack = [...(edges.get(atom.id) ?? [])];
      while (stack.length) {
        const next = stack.pop() as string;
        expect(next, `${atom.slug}: Kreis in den Voraussetzungen`).not.toBe(atom.id);
        if (seen.has(next)) continue;
        seen.add(next);
        stack.push(...(edges.get(next) ?? []));
      }
    }
    expect(count).toBe(LESSONS.length - 1);
  });
  it("files the grammar lessons under the area ZAM's Wissensatlas already has for Französisch", () => {
    // `franzoesisch/grammatik` is an alias of the atlas area "grammaire". The other segments (kommunikation,
    // wortschatz, landeskunde, methodik) have no area in the Französisch seed yet; they are new domains.
    const counts: Record<string, number> = {};
    for (const atom of cell.atoms) counts[atom.domain] = (counts[atom.domain] ?? 0) + 1;
    expect(counts).toEqual({
      "franzoesisch/kommunikation": 13,
      "franzoesisch/grammatik": 16,
      "franzoesisch/wortschatz": 10,
      "franzoesisch/landeskunde": 16,
      "franzoesisch/texte-medien": 7,
      "franzoesisch/methodik": 6,
    });
  });
  it("describes itself with the real count and links its sources", () => {
    expect(cell.description).toContain(`${LESSONS.length} Lektionen`);
    expect(cell.sources.map((s) => s.uri)).toContain("https://academy.zam-os.org/franzoesisch-gymnasium-10/");
    expect(cell.sources.map((s) => s.uri)).toContain("https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/franzoesisch/1-2-fremdsprache");
  });
  it("pins the real title and URL of every displayed source", () => {
    expect(sourceChecks.map(({ id, url }) => ({ id, url }))).toEqual(
      SOURCES.map(({ id, url }) => ({ id, url })),
    );
    for (const check of sourceChecks) expect(check.title.length).toBeGreaterThan(10);
    const used = new Set(LESSONS.flatMap((lesson) => lesson.sourceIds));
    for (const source of SOURCES) expect(used.has(source.id), source.id).toBe(true);
  });
});

describe("curriculum coverage", () => {
  const rows = coverage.rows as Array<{
    lb: number;
    unit: string;
    code: string;
    competence: string;
    lessons: string[];
    evidence: string;
    status: "implemented" | "supported";
  }>;
  it("accounts for all 51 expectations and seven explicit topic entries in plan order", () => {
    expect(rows).toHaveLength(58);
    expect(rows.map((r) => r.code)).toEqual(ALL_EXPECTATIONS);
    const perUnit: Record<string, number> = {};
    for (const row of rows) perUnit[row.unit] = (perUnit[row.unit] ?? 0) + 1;
    expect(perUnit).toEqual(Object.fromEntries(Object.entries(UNITS).map(([unit, u]) => [unit, u.expectations])));
  });
  it("uses the row form of the package standard: Lernbereich, competence, lessons, evidence", () => {
    for (const row of rows) {
      expect(row.lb).toBe(UNITS[row.unit].lb);
      expect(row.code.startsWith(`${row.unit}.`)).toBe(true);
      expect(row.competence.length).toBeGreaterThan(30);
      expect(row.evidence.length).toBeGreaterThan(30);
      expect(row.lessons.length).toBeGreaterThan(0);
    }
    expect(coverage.core_lessons).toBe(
      LESSONS.length - coverage.optional_lessons.length,
    );
    expect(coverage.curriculum).toBe("https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/franzoesisch/1-2-fremdsprache");
    expect(coverage.sequences).toEqual(["F1", "F2"]);
  });
  it("lists for every competence exactly the lessons that name it, and every lesson at least once", () => {
    const optional = new Set(coverage.optional_lessons);
    for (const row of rows) {
      const taught = LESSONS
        .filter((l) => !optional.has(l.id) && l.covers.includes(row.code))
        .map((l) => l.id);
      expect(row.lessons, row.code).toEqual(taught);
      for (const id of row.lessons) expect(findLesson(id), id).toBeDefined();
    }
    const covered = new Set(rows.flatMap((r) => r.lessons));
    expect(covered).toEqual(
      new Set(LESSONS.filter((l) => !optional.has(l.id)).map((l) => l.id)),
    );
    expect(coverage.optional_lessons).toEqual([
      "fr-soziales-engagement",
      "fr-stars",
      "fr-errungenschaften",
      "fr-frankophonie",
    ]);
    for (const id of coverage.optional_lessons) {
      expect(findLesson(id), id).toBeDefined();
      expect(covered.has(id), id).toBe(false);
    }
    expect(coverage.optional_note.length).toBeGreaterThan(80);
  });
  it("names the seven stages and says what stays outside the app", () => {
    expect(STAGES.map((s) => s.title)).toHaveLength(7);
    expect(coverage.outside_app.length).toBeGreaterThanOrEqual(3);
    // Listening and speaking are not checked by the app, and the matrix says so on the rows concerned.
    const rowOf = (code: string) => rows.find((r) => r.code === code)?.evidence ?? "";
    expect(rowOf("1.1.1")).toMatch(/Audio/);
    expect(rowOf("1.2.3.1")).toMatch(/Audio/);
    expect(rowOf("4.6")).toMatch(/authentischen Medien|Partnern/);
    expect(rowOf("5.1")).toMatch(/Unterricht/);
    expect(rows.find((row) => row.code === "4.6")?.status).toBe("supported");
    expect(rows.find((row) => row.code === "5.1")?.status).toBe("supported");
  });
});

describe("approved legacy mapping", () => {
  it("publishes exactly the approved A and B transfers", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-05");
    expect(mapping.source).toContain("Freigabe für Kartenübernahme erteilt.");
    expect(mapping.rows.map((row) => row.category).sort()).toEqual(["A", "B", "C", "C", "C", "C", "C", "C"]);
    expect(cell).not.toHaveProperty("retired_items");
    expect(
      ITEMS.filter((item) => item.replaces).map((item) => [item.slug, item.replaces]),
    ).toEqual([
      ["fr10-subjonctif-formes-check", ["01K8G9M0000000000000000J01"]],
      ["fr10-subjonctif-formes-system", ["01K8G9M0000000000000000J02"]],
    ]);
    expect(cell.version).toBe("2026.12.1");
  });
});
