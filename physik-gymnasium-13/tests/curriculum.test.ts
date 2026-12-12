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
  STORAGE_KEY,
  writingKey,
} from "../src/storage/progress";
import {
  canAcceptSelfAssessment,
  checkWorkshop,
  initialOrder,
  moveEntry,
} from "../src/workshop";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";
import atomLegacy from "./fixtures/de-by-gymnasium-12-physik-atomphysik-bohrsches-atommodell-linien-spektren-kernspaltung-kvt.json";
import quantumLegacy from "./fixtures/de-by-gymnasium-12-physik-quantenphysik-lichtelektrischer-effekt-de-broglie-heisenberg-kvt.json";
import astroLegacy from "./fixtures/de-by-gymnasium-13-physik-astrophysik-hrd-sternentwicklung-kosmologie-hubble-kvt.json";
import relLegacy from "./fixtures/de-by-gymnasium-13-physik-relativitaetstheorie-zeitdilatation-laengenkontraktion-e-mc2-kvt.json";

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
  choice_distractors?: unknown[];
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
  tile_id: string;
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
  checked: string;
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
  atomLegacy,
  quantumLegacy,
  astroLegacy,
  relLegacy,
] as unknown as Array<{
  tile_id: string;
  atoms: Array<{ practice_items: Array<{ id: string }> }>;
}>;

/** Published identifiers are a contract: lesson ids in the order of the path. */
const PINNED_IDS = [
  "qo-elektronenbeugung",
  "qo-de-broglie",
  "qo-doppelspalt-elektron",
  "qo-photon",
  "qo-photonenimpuls",
  "qo-roentgen-h",
  "qo-mach-zehnder",
  "qo-photoeffekt",
  "qw-wellenfunktion",
  "qw-komplementaritaet",
  "qw-messprozess",
  "qw-nichtlokalitaet",
  "qw-unbestimmtheit",
  "qw-quantenradierer",
  "qw-dekohaerenz",
  "qw-quantentechnik",
  "at-potentialtopf",
  "at-schroedinger",
  "at-weitere-potentiale",
  "at-orbitale",
  "at-wasserstoffspektrum",
  "at-wasserstoffaehnlich",
  "at-emission-absorption",
  "at-pauli",
  "at-franck-hertz",
  "st-methoden",
  "st-standardmodell",
  "st-grundlagenforschung",
  "st-roentgenstruktur",
  "kp-bindungsenergie",
  "kp-energiebilanz",
  "kp-impulsbilanz",
  "kp-kernmodell",
  "kp-strahlungsentstehung",
  "kp-spektren",
  "kp-nuklidkarte",
  "kp-erhaltungssaetze",
  "kp-geiger-mueller",
  "kp-zerfallsgesetz",
  "kp-zerfall-dgl",
  "kp-anwendungen",
  "kp-strahlenschutz",
  "kp-kernreaktor",
  "ex-polarisation",
  "ex-lichtuebertragung",
  "ex-elektronenbeugung-h",
  "ex-gegenfeld",
  "ex-spektrometer",
  "ex-absorption",
  "ex-alltagsradioaktivitaet",
];

describe("LehrplanPLUS Physik 13 Gymnasium lessons", () => {
  it("contains 50 pinned lessons across 5 stages (29 gA, 49 eA)", () => {
    expect(STAGES.map((s) => s.lb)).toEqual([1, 2, 3, 4, 5]);
    expect(LESSONS.map((l) => l.id)).toEqual(PINNED_IDS);
    expect(CORE_LESSONS).toHaveLength(50);
    expect(lessonsFor("gA")).toHaveLength(29);
    expect(lessonsFor("eA")).toHaveLength(49);
    for (const l of LESSONS) {
      expect(l.tracks.length).toBeGreaterThan(0);
      if (l.lb === 5) expect(l.tracks).toEqual(["eA"]);
      expect(l.model, l.id).toBeTruthy();
      expect(MODEL_SCENARIOS[l.model!].length).toBeGreaterThanOrEqual(3);
      expect(l.period).toContain(`Lernbereich ${l.lb}`);
    }
    expect(LESSONS.filter((l) => l.tracks.length === 1 && l.tracks[0] === "gA").map((l) => l.id)).toEqual(["qo-roentgen-h"]);
    expect(LESSONS.filter((l) => l.calculation)).toHaveLength(46);
    expect(new Set(LESSONS.map((l) => l.model)).size).toBe(50);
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
      expect(new Set([l.quiz.answer, ...l.quiz.wrong]).size).toBe(3);
      expect(l.workshop.entries.length).toBeGreaterThanOrEqual(4);
      for (const entry of l.workshop.entries) {
        expect(entry.target).toBeLessThan(l.workshop.categories.length);
      }
      for (const lvl of [1, 2] as const) {
        expect(l.tasks[lvl].hints).toHaveLength(2);
        expect(l.tasks[lvl].criteria).toHaveLength(3);
        expect(l.tasks[lvl].model.length).toBeGreaterThan(80);
      }
      expect(l.tasks[1].prompt).not.toBe(l.tasks[2].prompt);
      // German number formatting and real minus sign
      const blob = JSON.stringify(l);
      for (const m of blob.matchAll(/(?<!\d)\d+(?:\.\d+)+/g)) {
        expect(m[0], `${l.id}: ${m[0]}`).toMatch(/^\d{1,3}(?:\.\d{3})+$/);
      }
      expect(blob, l.id).not.toMatch(/[\s("=]-\d/);
      expect(blob, l.id).not.toMatch(/\d\s?\*\s?\d/);
    }
  });

  it("uses every source somewhere and only https links", () => {
    const used = new Set(LESSONS.flatMap((l) => l.sourceIds));
    for (const s of SOURCES) {
      expect(s.url).toMatch(/^https:\/\//);
      expect(used.has(s.id), s.id).toBe(true);
    }
  });

  it("contains no retired preview wording, grade-12 leftovers or wrong storage keys", () => {
    const retired =
      /Vorschau:|Erprobungsfassung|Entwurf|nach Veröffentlichung|after publication/i;
    for (const sample of [indexHtml, mainTs, buildZipScript]) {
      expect(sample).not.toMatch(retired);
      expect(sample).not.toMatch(/Physik 12|physik-gymnasium-12|gym12|Ph12/);
    }
    expect(indexHtml).toContain("physik_gym13_theme");
    expect(mainTs).toContain("physik_gym13_theme");
    expect(STORAGE_KEY).toBe("physik_gym13_academy_progress_v1");
    expect(mainTs).toContain('class="small writing-privacy"');
    expect(mainTs).toContain("Für Eltern und Lehrkräfte");
    expect(mainTs).toContain("150 Karten zu allen 50 Lektionen");
  });
});

describe("ZAM cell structure and prerequisite DAG", () => {
  it("holds 50 atoms (28 shared, 21 eA-only, 1 gA-only) with 150 valid ULID cards and 4 approved replaces", () => {
    const ulid = /^[0-9A-HJKMNP-TV-Z]{26}$/;
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(50);
    expect(cell.retired_items).toBeUndefined();

    const atomIds = new Set(cell.atoms.map((a) => a.id));
    const itemIds = new Set<string>();
    const slugs = new Set<string>();
    const tracks = { shared: 0, eA: 0, gA: 0 };
    const replaced: Array<[string, string[]]> = [];

    for (const atom of cell.atoms) {
      expect(atom.id).toMatch(ulid);
      const lessonId = atom.slug.replace(/^ph13-/, "");
      const lesson = findLesson(lessonId);
      expect(lesson, atom.slug).toBeDefined();
      expect(atom.source_link).toBe(lessonLink(lessonId));
      const own = atom.curricula.find((b) => b.provider === "zam-academy");
      expect(own?.topic_code).toBe(`lb${lesson!.lb}`);
      const lp = atom.curricula.find(
        (b) => b.provider === "lehrplanplus-bayern",
      );
      expect(lp).toBeDefined();
      expect(lp?.school_type).toBe("gymnasium");
      expect(lp?.grade).toBe(13);
      expect(lp?.subject).toBe("physik");
      expect(lp?.exam_relevant).toBe(true);
      expect(lp?.topic_code).toBe(`lb${lesson!.lb}`);

      if (lesson!.tracks.length === 2) {
        expect(lp?.track, atom.slug).toBeUndefined();
        tracks.shared++;
      } else {
        expect(lp?.track, atom.slug).toBe(lesson!.tracks[0]);
        tracks[lesson!.tracks[0]]++;
      }

      expect(atom.practice_items).toHaveLength(3);
      expect(atom.practice_items.filter((i) => i.tier === "tier1_fast")).toHaveLength(2);
      for (const item of atom.practice_items) {
        expect(item.id).toMatch(ulid);
        expect(itemIds.has(item.id)).toBe(false);
        expect(slugs.has(item.slug)).toBe(false);
        expect(item.slug).toMatch(/^ph13-[a-z0-9-]+$/);
        itemIds.add(item.id);
        slugs.add(item.slug);
        if (item.replaces) replaced.push([item.slug, item.replaces]);
        expect(item.choice_distractors).toBeUndefined();
        expect(item.source_link).toBe(lessonLink(lessonId));
        expect(Boolean(item.question) !== Boolean(item.question_segments)).toBe(
          true,
        );
        expect(Boolean(item.concept) !== Boolean(item.concept_segments)).toBe(
          true,
        );
        // TeX keeps its own minus; learner text uses the real minus sign.
        const text = JSON.stringify(item).replace(/"tex":"(?:[^"\\]|\\.)*"/g, "");
        expect(text, item.slug).not.toMatch(/[\s("=]-\d/);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(JSON.stringify(item.fast_check?.options[0])).not.toBe(
            JSON.stringify(item.fast_check?.options[1]),
          );
        } else {
          expect(item.tier).toBe("tier2_synthesis");
          expect(item.sample_solution?.length ?? 0).toBeGreaterThanOrEqual(80);
        }
      }
      for (const prereq of atom.prerequisites) {
        expect(atomIds.has(prereq.atom_id)).toBe(true);
        const targetAtom = cell.atoms.find((a) => a.id === prereq.atom_id)!;
        const targetLesson = findLesson(targetAtom.slug.replace(/^ph13-/, ""))!;
        // Every learner of the atom's track must also meet its prerequisites.
        for (const track of lesson!.tracks) {
          expect(
            targetLesson.tracks,
            `${atom.slug} -> ${targetAtom.slug}`,
          ).toContain(track);
        }
      }
    }
    expect(tracks).toEqual({ shared: 28, eA: 21, gA: 1 });
    expect(itemIds.size).toBe(150);
    expect(replaced.sort(([a], [b]) => a.localeCompare(b))).toEqual([
      ["ph13-de-broglie-beziehung", ["01K8GC30000000000000000J03"]],
      ["ph13-franck-hertz-diskrete-energie", ["01K8GC40000000000000000J01"]],
      ["ph13-massendefekt-ursache", ["01K8GC40000000000000000J03"]],
      ["ph13-photoeffekt-ekin-abhaengigkeit", ["01K8GC30000000000000000J01"]],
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
  it("maps every legacy item once as approved (4 A / 0 B / 12 C)", () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-12-12");
    expect(mapping.source).toContain("Mapping approved");
    expect(mapping.sources).toHaveLength(4);
    expect(new Set(mapping.sources.map((s) => s.tile_id))).toEqual(
      new Set(legacyTiles.map((t) => t.tile_id)),
    );

    const expectedIds = new Set(
      legacyTiles.flatMap((t) =>
        t.atoms.flatMap((a) => a.practice_items.map((i) => i.id)),
      ),
    );
    expect(expectedIds.size).toBe(16);
    expect(mapping.rows).toHaveLength(16);
    expect(new Set(mapping.rows.map((r) => r.de_by_id))).toEqual(expectedIds);

    const cellSlugs = cell.atoms.flatMap((a) =>
      a.practice_items.map((p) => p.slug),
    );
    const counts = { A: 0, B: 0, C: 0 };
    for (const row of mapping.rows) {
      counts[row.category]++;
      expect(row.reason.length).toBeGreaterThan(20);
      if (row.category === "A" || row.category === "B") {
        expect(row.action).toBe("replace");
        expect(cellSlugs.filter((s) => s === row.academy_slug)).toHaveLength(1);
        const successor = cell.atoms
          .flatMap((a) => a.practice_items)
          .find((i) => i.slug === row.academy_slug);
        expect(successor?.replaces).toEqual([row.de_by_id]);
      } else {
        expect(row.action).toBe("keep-active");
        expect(row.academy_slug).toBeNull();
      }
    }
    expect(counts).toEqual({ A: 4, B: 0, C: 12 });
    expect(cell.retired_items).toBeUndefined();
  });

  it("covers all 62 LehrplanPLUS competences and every Ph13 lesson without cross-track leaks", () => {
    expect(coverage.checked).toBe("2026-12-12");
    expect(coverage.curriculum).toContain("/13/physik/grundlegend");
    expect(coverage.curriculum_ea).toContain("/13/physik/erhoeht");
    expect(coverage.curriculum_sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(coverage.curriculum_ea_sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(coverage.rows).toHaveLength(62);
    expect(coverage.rows.filter((r) => r.track === "gA")).toHaveLength(24);
    expect(coverage.rows.filter((r) => r.track === "eA")).toHaveLength(38);
    const coveredLessons = new Set<string>();
    for (const row of coverage.rows) {
      expect(row.lessons.length).toBeGreaterThan(0);
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.evidence.length).toBeGreaterThan(20);
      expect(row.competence).toContain("Prozessbezogene Kompetenzen:");
      for (const id of row.lessons) {
        const l = findLesson(id);
        expect(l, id).toBeDefined();
        expect(l!.tracks, `${row.track}:${id}`).toContain(row.track);
        expect(l!.lb, `${row.track}:${id}`).toBe(row.lb);
        coveredLessons.add(id);
      }
    }
    expect(coveredLessons.size).toBe(50);
    expect(coverage.optional_lessons).toEqual([]);
  });
});

describe("progress, workshops, experiments, and deep-links", () => {
  it("tracks completion per Anforderungsniveau, experiment counts, and full reset", () => {
    const p = freshProgress();
    expect(p.track).toBe("gA");
    expect(completion(p)).toEqual({ completed: 0, total: 29, percent: 0 });
    expect(experimentSummary(p.experiments, "gA")).toEqual({
      count: 0,
      total: 3,
      ready: false,
    });
    expect(experimentSummary(p.experiments, "eA")).toEqual({
      count: 0,
      total: 7,
      ready: false,
    });
    expect(EXPERIMENT_SLOTS).toHaveLength(10);
    expect(EXPERIMENT_SLOTS.filter((s) => s.lb === 5)).toHaveLength(7);

    const lesson = findLesson("at-potentialtopf")!;
    for (const s of MODEL_SCENARIOS[lesson.model!]) {
      p.explored[lesson.id] = [...(p.explored[lesson.id] ?? []), s.id];
    }
    p.quizDone.push(lesson.id);
    p.workshopDone.push(lesson.id);
    const wKey = writingKey(lesson.id, 1);
    p.drafts[wKey] = "Die Energie wächst mit dem Quadrat von n.";
    p.writingDone.push(wKey);
    p.calculationDone[wKey] = 3;
    expect(isComplete(p, lesson.id)).toBe(true);
    expect(completion(p).completed).toBe(1);

    p.experiments = EXPERIMENT_SLOTS.map((slot) => ({
      ...freshExperiment(slot),
      status: "done",
      question: "Wie hängt die gemessene Größe ab?",
      setup: "Schulaufbau nach Anleitung und Sicherheitshinweisen.",
      data: "Mehrere Messreihen mit Einheiten aufgenommen.",
      conclusion: "Abweichung innerhalb der abgeschätzten Unsicherheit.",
    }));
    expect(experimentSummary(p.experiments, "gA")).toEqual({
      count: 3,
      total: 3,
      ready: true,
    });
    expect(experimentSummary(p.experiments, "eA")).toEqual({
      count: 7,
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
    const timelines = LESSONS.filter((l) => l.workshop.kind === "timeline");
    expect(timelines.length).toBeGreaterThan(3);
    for (const timelineLesson of timelines) {
      const order = initialOrder(timelineLesson.workshop, timelineLesson.id);
      expect(order.every((entry, index) => entry === index)).toBe(false);
      const moved = moveEntry(order, 0, 1);
      expect(moved[1]).toBe(order[0]);
      const solved = timelineLesson.workshop.entries.map((_, i) => i);
      expect(checkWorkshop(timelineLesson.workshop, solved).every(Boolean)).toBe(true);
    }
    for (const classifyLesson of LESSONS.filter((l) => l.workshop.kind === "classify")) {
      const targetAns = classifyLesson.workshop.entries.map((e) => e.target);
      expect(
        checkWorkshop(classifyLesson.workshop, targetAns).every(Boolean),
      ).toBe(true);
      const wrong = targetAns.map((t) => (t + 1) % classifyLesson.workshop.categories.length);
      expect(checkWorkshop(classifyLesson.workshop, wrong).every(Boolean)).toBe(false);
    }

    expect(
      canAcceptSelfAssessment("Mindestens zwanzig Zeichen lang.", [
        true,
        true,
        true,
      ]),
    ).toBe(true);
    expect(canAcceptSelfAssessment("zu kurz", [true, true, true])).toBe(false);

    expect(parseTrainingDeepLink("#lesson=kp-zerfallsgesetz&level=2", "")).toEqual({
      lessonId: "kp-zerfallsgesetz",
      level: 2,
    });
  });
});
