import { describe, expect, it } from "vitest";
import cellData from "../cell.json";
import coverageData from "../coverage.json";
import indexHtml from "../index.html?raw";
import mappingData from "../replaces-de-by.json";
import buildZipScript from "../scripts/build-release-zip.mjs?raw";
import {
  CORE_LESSONS,
  findLesson,
  LESSONS,
  lessonsFor,
  SOURCES,
  STAGES,
} from "../src/curriculum";
import mainTs from "../src/main.ts?raw";
import { MODEL_SCENARIOS } from "../src/models";
import {
  completion,
  EXPERIMENT_SLOTS,
  experimentSummary,
  freshExperiment,
  freshProgress,
  isComplete,
  parseProgress,
  writingKey,
} from "../src/storage/progress";
import {
  canAcceptSelfAssessment,
  checkWorkshop,
  initialOrder,
  moveEntry,
} from "../src/workshop";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import fieldLegacy from "./fixtures/de-by-gymnasium-11-physik-elektrisches-feld-kondensator-millikan-kvt.json";
import inductionLegacy from "./fixtures/de-by-gymnasium-11-physik-induktion-schwingkreis-wechselstrom-kvt.json";
import magnetLegacy from "./fixtures/de-by-gymnasium-11-physik-magnetfeld-lorentz-massenspektrometer-zyklotron-kvt.json";
import atomLegacy from "./fixtures/de-by-gymnasium-12-physik-atomphysik-bohrsches-atommodell-linien-spektren-kernspaltung-kvt.json";
import quantumLegacy from "./fixtures/de-by-gymnasium-12-physik-quantenphysik-lichtelektrischer-effekt-de-broglie-heisenberg-kvt.json";

interface Item {
  id: string;
  slug: string;
  tier: string;
  source_link: string;
  question?: string;
  question_segments?: unknown[];
  concept?: string;
  concept_segments?: unknown[];
  sample_solution?: string;
  fast_check?: { options: unknown[]; correct_index: number };
  replaces?: string[];
}
interface Binding {
  provider: string;
  track?: string;
  school_type?: string;
  grade?: number;
  subject?: string;
  exam_relevant?: boolean;
  topic_code?: string;
}
interface Tile {
  atoms: Array<{
    id: string;
    slug: string;
    title: string;
    source_link: string;
    prerequisites: Array<{ atom_id: string }>;
    curricula: Binding[];
    practice_items: Item[];
  }>;
  retired_items?: Array<{ id: string }>;
}
interface Mapping {
  schema: number;
  status: string;
  approved: string | null;
  source: string | null;
  sources: Array<{ file: string; sha256: string; tile_id: string }>;
  rows: Array<{
    de_by_cell: string;
    de_by_id: string;
    de_by_question: string;
    category: "A" | "B" | "C";
    academy_slug: string | null;
    action: string;
    reason: string;
  }>;
}
interface Coverage {
  curriculum: string;
  curriculum_sha256: string;
  curriculum_ea: string;
  curriculum_ea_sha256: string;
  optional_lessons: string[];
  rows: Array<{
    lb: number;
    track: "gA" | "eA";
    competence: string;
    lessons: string[];
    status: string;
    evidence: string;
  }>;
}

const cell = cellData as unknown as Tile;
const mapping = mappingData as unknown as Mapping;
const coverage = coverageData as unknown as Coverage;
const legacyTiles = [
  fieldLegacy,
  inductionLegacy,
  magnetLegacy,
  atomLegacy,
  quantumLegacy,
] as unknown as Array<{
  tile_id: string;
  atoms: Array<{ practice_items: Array<{ id: string }> }>;
}>;

describe("LehrplanPLUS Physik 12 Gymnasium lessons", () => {
  it("contains 42 unique lessons across 4 stages (21 gA, 42 eA)", () => {
    expect(STAGES.map((s) => s.lb)).toEqual([1, 2, 3, 4]);
    expect(LESSONS).toHaveLength(42);
    expect(CORE_LESSONS).toHaveLength(42);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(42);
    expect(lessonsFor("gA")).toHaveLength(21);
    expect(lessonsFor("eA")).toHaveLength(42);
    for (const l of LESSONS) {
      expect(l.tracks.includes("eA")).toBe(true);
      if (l.lb === 4) expect(l.tracks).toEqual(["eA"]);
      expect(l.model).toBeTruthy();
      expect(MODEL_SCENARIOS[l.model!].length).toBeGreaterThanOrEqual(3);
    }
    expect(LESSONS.filter((l) => l.calculation)).toHaveLength(38);
  });

  it("satisfies JSON shell prose, formula, example, and typography rules", () => {
    const sourceIds = new Set(SOURCES.map((s) => s.id));
    for (const l of LESSONS) {
      expect(l.paragraphs.length, l.id).toBeGreaterThanOrEqual(3);
      for (const p of l.paragraphs) {
        expect(p.length, l.id).toBeGreaterThanOrEqual(200);
        expect(p, l.id).not.toMatch(/<\/?[a-z]/i);
      }
      if (l.calculation) {
        expect(
          l.paragraphs.some((p) => p.startsWith("Beispiel: ")),
          l.id,
        ).toBe(true);
      }
      expect(l.takeaway.length, l.id).toBeGreaterThanOrEqual(40);
      expect(l.formulas?.length ?? 0, l.id).toBeGreaterThanOrEqual(2);
      expect(l.sourceIds.length, l.id).toBeGreaterThanOrEqual(2);
      for (const sid of l.sourceIds) expect(sourceIds.has(sid), sid).toBe(true);
      expect(l.quiz.wrong).toHaveLength(2);
      expect(l.workshop.entries.length).toBeGreaterThanOrEqual(4);
      for (const lvl of [1, 2] as const) {
        expect(l.tasks[lvl].hints).toHaveLength(2);
        expect(l.tasks[lvl].criteria).toHaveLength(3);
        expect(l.tasks[lvl].model.length).toBeGreaterThan(80);
      }
      // German number formatting and real minus sign
      const blob = JSON.stringify(l);
      for (const m of blob.matchAll(/(?<!\d)\d+(?:\.\d+)+/g)) {
        expect(m[0], `${l.id}: ${m[0]}`).toMatch(/^\d{1,3}(?:\.\d{3})+$/);
      }
      expect(blob, l.id).not.toMatch(/[\s("=]-\d/);
    }
  });

  it("contains no retired preview wording or unapproved UI strings", () => {
    const retired =
      /Vorschau:|Erprobungsfassung|Entwurf|nach Veröffentlichung|after publication/i;
    for (const sample of [indexHtml, mainTs, buildZipScript]) {
      expect(sample).not.toMatch(retired);
    }
    expect(mainTs).toContain('class="small writing-privacy"');
    expect(mainTs).toContain("Für Eltern und Lehrkräfte");
  });
});

describe("ZAM cell structure and prerequisite DAG", () => {
  it("holds 42 atoms (21 shared, 21 eA-only), 126 valid ULID cards, 3 approved replaces and no retired_items", () => {
    const ulid = /^[0-9A-HJKMNP-TV-Z]{26}$/;
    expect(cell.atoms).toHaveLength(42);
    expect(cell.retired_items).toBeUndefined();

    const atomIds = new Set(cell.atoms.map((a) => a.id));
    const itemIds = new Set<string>();
    const slugs = new Set<string>();
    const replaced: Array<[string, string[]]> = [];
    let eaAtoms = 0;

    for (const atom of cell.atoms) {
      expect(atom.id).toMatch(ulid);
      const lessonId = atom.slug.replace(/^ph12-/, "");
      const lesson = findLesson(lessonId);
      expect(lesson, atom.slug).toBeDefined();
      expect(atom.source_link).toBe(lessonLink(lessonId));

      const lp = atom.curricula.find(
        (b) => b.provider === "lehrplanplus-bayern",
      );
      expect(lp).toBeDefined();
      expect(lp?.school_type).toBe("gymnasium");
      expect(lp?.grade).toBe(12);
      expect(lp?.subject).toBe("physik");
      expect(lp?.exam_relevant).toBe(true);

      const isEaOnly = lesson!.tracks.length === 1 && lesson!.tracks[0] === "eA";
      if (isEaOnly) {
        expect(lp?.track, atom.slug).toBe("eA");
        eaAtoms++;
      } else {
        expect(lp?.track, atom.slug).toBeUndefined();
      }

      expect(atom.practice_items).toHaveLength(3);
      for (const item of atom.practice_items) {
        expect(item.id).toMatch(ulid);
        expect(itemIds.has(item.id)).toBe(false);
        expect(slugs.has(item.slug)).toBe(false);
        itemIds.add(item.id);
        slugs.add(item.slug);
        if (item.replaces) replaced.push([item.slug, item.replaces]);
        expect(item.source_link).toBe(lessonLink(lessonId));
        expect(Boolean(item.question) !== Boolean(item.question_segments)).toBe(
          true,
        );
        expect(Boolean(item.concept) !== Boolean(item.concept_segments)).toBe(
          true,
        );
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
        } else {
          expect(item.tier).toBe("tier2_synthesis");
          expect(item.sample_solution?.length ?? 0).toBeGreaterThanOrEqual(80);
        }
      }
      for (const prereq of atom.prerequisites) {
        expect(atomIds.has(prereq.atom_id)).toBe(true);
        const targetAtom = cell.atoms.find((a) => a.id === prereq.atom_id)!;
        const targetLesson = findLesson(targetAtom.slug.replace(/^ph12-/, ""))!;
        if (!isEaOnly) {
          expect(
            targetLesson.tracks,
            `${atom.slug} -> ${targetAtom.slug}`,
          ).toContain("gA");
        }
      }
    }
    expect(eaAtoms).toBe(21);
    expect(itemIds.size).toBe(126);
    expect(replaced.sort(([a], [b]) => a.localeCompare(b))).toEqual([
      ["ph12-lenzsche-regel", ["01K8GB60000000000000000J01"]],
      ["ph12-lorentzkraft-keine-arbeit", ["01K8GB50000000000000000J01"]],
      ["ph12-wien-filter-bedingung", ["01K8GB50000000000000000J03"]],
    ]);

    // Acyclic prerequisites
    const adj = new Map(
      cell.atoms.map((a) => [a.id, a.prerequisites.map((p) => p.atom_id)]),
    );
    const state = new Map<string, number>();
    const hasCycle = (u: string): boolean => {
      state.set(u, 1);
      for (const v of adj.get(u) ?? []) {
        if (state.get(v) === 1) return true;
        if (!state.has(v) && hasCycle(v)) return true;
      }
      state.set(u, 2);
      return false;
    };
    for (const a of cell.atoms) {
      expect(hasCycle(a.id)).toBe(false);
    }
  });
});

describe("approved legacy card mapping and curriculum coverage", () => {
  it("maps every legacy de-by card once as approved (3 A / 0 B / 17 C)", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-09");
    expect(mapping.source?.length ?? 0).toBeGreaterThan(20);
    expect(mapping.sources).toHaveLength(5);

    const expectedIds = new Set(
      legacyTiles.flatMap((t) =>
        t.atoms.flatMap((a) => a.practice_items.map((i) => i.id)),
      ),
    );
    expect(expectedIds.size).toBe(20);
    expect(mapping.rows).toHaveLength(20);
    expect(new Set(mapping.rows.map((r) => r.de_by_id))).toEqual(expectedIds);

    const cellItems = new Map(
      cell.atoms.flatMap((a) => a.practice_items.map((p) => [p.slug, p])),
    );
    const counts = { A: 0, B: 0, C: 0 };
    for (const row of mapping.rows) {
      counts[row.category]++;
      expect(row.reason.length).toBeGreaterThan(20);
      if (row.category === "A" || row.category === "B") {
        expect(row.action).toBe("replace");
        expect(row.academy_slug).toBeTruthy();
        const successor = cellItems.get(row.academy_slug!);
        expect(successor, row.academy_slug ?? "").toBeDefined();
        expect(successor?.replaces).toEqual([row.de_by_id]);
      } else {
        expect(row.action).toBe("keep-active");
        expect(row.academy_slug).toBeNull();
      }
    }
    expect(counts).toEqual({ A: 3, B: 0, C: 17 });
  });

  it("covers all 64 LehrplanPLUS competences and every Ph12 lesson without cross-track leaks", () => {
    expect(coverage.rows).toHaveLength(64);
    expect(coverage.rows.filter((r) => r.track === "gA")).toHaveLength(20);
    expect(coverage.rows.filter((r) => r.track === "eA")).toHaveLength(44);
    const coveredLessons = new Set<string>();
    for (const row of coverage.rows) {
      expect(row.lessons.length).toBeGreaterThan(0);
      expect(["implemented", "supported"]).toContain(row.status);
      for (const id of row.lessons) {
        const l = findLesson(id);
        expect(l, id).toBeDefined();
        expect(l!.tracks, `${row.track}:${id}`).toContain(row.track);
        coveredLessons.add(id);
      }
    }
    expect(coveredLessons.size).toBe(42);
  });
});

describe("progress, workshops, experiments, and deep-links", () => {
  it("tracks completion per Anforderungsniveau, experiment counts, and full reset", () => {
    const p = freshProgress();
    expect(p.track).toBe("gA");
    expect(completion(p)).toEqual({ completed: 0, total: 21, percent: 0 });
    expect(experimentSummary(p.experiments, "gA")).toEqual({
      count: 0,
      total: 4,
      ready: false,
    });
    expect(experimentSummary(p.experiments, "eA")).toEqual({
      count: 0,
      total: 7,
      ready: false,
    });
    expect(EXPERIMENT_SLOTS).toHaveLength(10);

    // Complete first shared calculation lesson
    const lesson = findLesson("ef-kondensator")!;
    for (const s of MODEL_SCENARIOS[lesson.model!]) {
      p.explored[lesson.id] = [...(p.explored[lesson.id] ?? []), s.id];
    }
    p.quizDone.push(lesson.id);
    p.workshopDone.push(lesson.id);
    const wKey = writingKey(lesson.id, 1);
    p.drafts[wKey] = "Die Energie verdoppelt sich durch Arbeit.";
    p.writingDone.push(wKey);
    p.calculationDone[wKey] = 3;
    expect(isComplete(p, lesson.id)).toBe(true);
    expect(completion(p).completed).toBe(1);

    // Document all eA experiments & test reset clears drafts + experiments
    p.experiments = EXPERIMENT_SLOTS.map((slot) => ({
      ...freshExperiment(slot),
      status: "done",
      question: "Wie hängt die gemessene Größe ab?",
      setup: "Schulaufbau nach Schaltplan und Sicherheitshinweisen.",
      data: "Mehrere Messreihen mit Einheiten aufgenommen.",
      conclusion: "Abweichung innerhalb der abgeschätzten Unsicherheit.",
    }));
    expect(experimentSummary(p.experiments, "gA").ready).toBe(true);
    expect(experimentSummary(p.experiments, "eA")).toEqual({
      count: 10,
      total: 7,
      ready: true,
    });

    const restored = parseProgress(JSON.stringify(p));
    expect(restored.drafts[wKey]).toBe(p.drafts[wKey]);
    expect(restored.experiments[0].status).toBe("done");

    const reset = freshProgress();
    expect(reset.drafts).toEqual({});
    expect(reset.experiments.every((e) => e.status === "planned")).toBe(true);
  });

  it("handles workshops, deep-links, and rubric checks cleanly", () => {
    const timelineLesson = LESSONS.find((l) => l.workshop.kind === "timeline")!;
    const order = initialOrder(timelineLesson.workshop, timelineLesson.id);
    const moved = moveEntry(order, 0, 1);
    expect(moved[1]).toBe(order[0]);

    const classifyLesson = LESSONS.find((l) => l.workshop.kind === "classify")!;
    const targetAns = classifyLesson.workshop.entries.map((e) => e.target);
    expect(
      checkWorkshop(classifyLesson.workshop, targetAns).every(Boolean),
    ).toBe(true);

    expect(
      canAcceptSelfAssessment("Mindestens zwanzig Zeichen lang.", [
        true,
        true,
        true,
      ]),
    ).toBe(true);
    expect(canAcceptSelfAssessment("zu kurz", [true, true, true])).toBe(false);

    expect(parseTrainingDeepLink("#lesson=em-gitter-led&level=2", "")).toEqual({
      lessonId: "em-gitter-led",
      level: 2,
    });
  });
});
