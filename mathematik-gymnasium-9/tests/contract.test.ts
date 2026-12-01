import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import replacesDeBy from "../replaces-de-by.json";
import source from "../src/curriculum/source.json";
import legacyQuad from "./fixtures/de-by-gymnasium-9-mathematik-quadratische-funktionen-pythagoras-trigonometrie-kvt.json";
import legacyRaum from "./fixtures/de-by-gymnasium-9-mathematik-raumgeometrie-koerper-bedingte-wahrscheinlichkeit-kvt.json";
import legacyTrig10 from "./fixtures/de-by-gymnasium-10-mathematik-trigonometrie-sinus-kosinussatz-bogenmass-kvt.json";
import publicContract from "./fixtures/public-contract.json";
import { ALL_LESSONS, STAGES, findLessonById } from "../src/curriculum";
import { quizOrder } from "../src/exercises/quiz-order";
import { createRng } from "../src/exercises/rng";
import {
  isLessonComplete,
  isStageComplete,
  isTransferDone,
  overallStats,
  type LearnerProgress,
} from "../src/storage/progress";
import {
  ACADEMY_BASE_URL,
  ZAM_CELL_ID,
  lessonLink,
  parseTrainingDeepLink,
} from "../src/zam/zam-link";

const ULID_RE = /^[0-9A-HJKMNP-TV-Z]{26}$/;
/** Topics that LehrplanPLUS teaches only from Grade 10 on, or not at all at the Gymnasium. */
const LATER_GRADES =
  /\b(bogenmaß|radiant|sinusfunktion|kosinusfunktion|logarithmus|exponentialfunktion|kugelvolumen|kugeloberfläche|kegel|pyramide|bedingte wahrscheinlichkeit|stochastisch unabhängig|pfadregel|ganzrationale|ableitung|höhensatz|kathetensatz|cavalieri)\b/i;

/** An HTML tag or entity: wrong in a field the app escapes, where it would show up literally. */
const PLAIN_TEXT_MARKUP = /<[a-z/!]|&[a-z#0-9]+;/i;

type Seg = { type: string; text?: string; tex?: string; speech?: string };

function plainTextOf(item: { question?: string; question_segments?: Seg[]; concept?: string; concept_segments?: Seg[] }) {
  const join = (fallback: string | undefined, segs: Seg[] | undefined) =>
    segs ? segs.map((s) => (s.type === "text" ? (s.text ?? "") : (s.tex ?? ""))).join("") : (fallback ?? "");
  return {
    question: join(item.question, item.question_segments),
    concept: join(item.concept, item.concept_segments),
  };
}

const STAGE_IDS = [
  "stage-1-wurzeln",
  "stage-2-quadratisch",
  "stage-3-ereignisse",
  "stage-4-aehnlichkeit",
  "stage-5-potenzen",
  "stage-6-pythagoras",
  "stage-7-trigonometrie",
];

describe("Lehrplan und Lektionsvertrag M9", () => {
  it("defines 7 stages and 43 complete lessons without content of later grades", () => {
    expect(STAGES.map((s) => s.id)).toEqual(STAGE_IDS);
    expect(STAGES.map((s) => s.lessons.length)).toEqual([8, 12, 3, 5, 4, 4, 7]);
    expect(ALL_LESSONS).toHaveLength(43);

    const lessonIds = new Set<string>();
    const exerciseIds = new Set<string>();
    for (const lesson of ALL_LESSONS) {
      expect(lessonIds.has(lesson.id)).toBe(false);
      lessonIds.add(lesson.id);

      expect(lesson.lehrplan.startsWith("M9 LB ")).toBe(true);
      expect(lesson.explanationHtml).toContain('<div class="example">');
      expect(lesson.explanationHtml).toContain('<div class="merke">');
      expect(lesson.quiz.options.length).toBeGreaterThanOrEqual(3);
      expect(lesson.formulas.length, lesson.id).toBeGreaterThan(0);
      expect(lesson.teacherVideo).toBeUndefined();
      expect(lesson.requiredCorrect).toBe(3);
      expect(lesson.lab.goals).toHaveLength(3);
      expect(lesson.exercises).toHaveLength(2);

      for (const ex of lesson.exercises) {
        expect(exerciseIds.has(ex.id)).toBe(false);
        exerciseIds.add(ex.id);
        const t1 = ex.make(createRng(17), 1);
        const t2 = ex.make(createRng(17), 2);
        expect(t1.formulaHint, `${lesson.id}/${ex.id} L1 formulaHint`).toBeTruthy();
        expect(t1.prompt, `${lesson.id}/${ex.id} L1 vs L2 prompt`).not.toBe(t2.prompt);
      }

      const combinedText = `${lesson.title} ${lesson.subtitle} ${lesson.whyItMatters} ${lesson.explanationHtml}`;
      expect(combinedText, lesson.id).not.toMatch(LATER_GRADES);
      expect(lesson.title).not.toMatch(/\b\d+\.\d+\.\d+\b/);
      const proseOnly = lesson.explanationHtml.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ");
      expect(proseOnly, `${lesson.id}: decimal point`).not.toMatch(/\b\d+\.\d+\b/);

      const lessonTexts = [
        lesson.title,
        lesson.subtitle,
        lesson.whyItMatters,
        proseOnly,
        ...lesson.formulas.flatMap((f) => [f.name, f.html.replace(/<[^>]+>/g, " "), f.quantities ?? ""]),
        lesson.quiz.question,
        ...lesson.quiz.options,
        lesson.quiz.explanation,
        lesson.lab.title,
        lesson.lab.intro,
        ...lesson.lab.params.flatMap((p) =>
          p.type === "state" ? [] : p.type === "choice" ? [p.label, ...p.options.map((o) => o.label)] : [p.label],
        ),
        ...(lesson.lab.actions ?? []).map((a) => a.label),
        ...lesson.lab.goals.map((g) => g.text),
      ];
      // main.ts escapes these fields, so a tag or an entity would show up literally.
      const plainTexts = [
        lesson.title,
        lesson.subtitle,
        lesson.whyItMatters,
        lesson.lehrplan,
        lesson.celebrationMessage,
        ...lesson.formulas.flatMap((f) => [f.name, f.quantities ?? ""]),
        lesson.quiz.question,
        ...lesson.quiz.options,
        lesson.quiz.explanation,
        lesson.lab.title,
        lesson.lab.intro,
        ...lesson.lab.params.flatMap((p) =>
          p.type === "state" ? [] : p.type === "choice" ? [p.label, ...p.options.map((o) => o.label)] : [p.label],
        ),
        ...lesson.lab.readouts.map((r) => r.label),
        ...(lesson.lab.actions ?? []).map((a) => a.label),
        ...lesson.lab.goals.map((g) => g.text),
      ];
      for (const txt of plainTexts) {
        expect(txt, `${lesson.id}: markup in a plain-text field`).not.toMatch(PLAIN_TEXT_MARKUP);
        // Exponents in plain text are superscript digits (x⁵⁄⁶), never calculator notation.
        expect(txt, `${lesson.id}: caret exponent in "${txt}"`).not.toMatch(/\^/);
      }
      for (const txt of lessonTexts) {
        const cleaned = txt.replace(/=[A-Za-z0-9*^+\-/$.,()]+/g, "");
        expect(cleaned, `${lesson.id}: ASCII minus in "${txt}"`).not.toMatch(/(^|[\s(|=])-(?=[\s\d(a-zα-ω])/);
        expect(cleaned, `${lesson.id}: decimal point in "${txt}"`).not.toMatch(/\b\d+\.\d+\b/);
      }
    }
  });

  it("names the Lernbereich and section of every lesson", () => {
    const sections = ALL_LESSONS.map((l) => l.lehrplan.split(":")[0]);
    expect(new Set(sections)).toEqual(
      new Set(["M9 LB 1", "M9 LB 2.1", "M9 LB 2.2", "M9 LB 3", "M9 LB 4", "M9 LB 5", "M9 LB 6", "M9 LB 7.1", "M9 LB 7.2"]),
    );
    for (const stage of STAGES) {
      stage.lessons.forEach((lesson, i) => expect(lesson.stepNumber).toBe(i + 1));
    }
  });

  it("shows the right quick-check answer at different positions across lessons", () => {
    const shownAt = new Set<number>();
    for (const lesson of ALL_LESSONS) {
      expect(new Set(lesson.quiz.options).size).toBe(lesson.quiz.options.length);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(20);
      const order = quizOrder(lesson);
      expect([...order].sort()).toEqual(lesson.quiz.options.map((_, i) => i));
      shownAt.add(order.indexOf(lesson.quiz.correctIndex));
    }
    expect([...shownAt].sort()).toEqual([0, 1, 2]);
  });

  it("requires quick check, all lab goals and both levels before marking a lesson complete", () => {
    const progress: LearnerProgress = {
      activeLessonId: ALL_LESSONS[0].id,
      difficultyLevel: 1,
      quizDone: [],
      labGoals: {},
      solved: {},
      attempts: {},
      celebratedStageIds: [],
      celebratedLessonIds: [],
    };
    const lesson = ALL_LESSONS[0];
    expect(isLessonComplete(progress, lesson)).toBe(false);
    progress.quizDone.push(lesson.id);
    progress.labGoals[lesson.id] = lesson.lab.goals.map((g) => g.id);
    progress.solved[lesson.id] = { 1: 3, 2: 2 };
    expect(isLessonComplete(progress, lesson)).toBe(false);
    progress.solved[lesson.id] = { 1: 2, 2: 3 };
    expect(isLessonComplete(progress, lesson)).toBe(false);
    progress.solved[lesson.id] = { 1: 3, 2: 3 };
    expect(isLessonComplete(progress, lesson)).toBe(true);
    expect(isTransferDone(progress, lesson)).toBe(true);

    const stage = STAGES[0];
    expect(isStageComplete(progress, stage)).toBe(false);
    for (const entry of stage.lessons) {
      if (!progress.quizDone.includes(entry.id)) progress.quizDone.push(entry.id);
      progress.labGoals[entry.id] = entry.lab.goals.map((g) => g.id);
      progress.solved[entry.id] = { 1: 3, 2: 3 };
    }
    expect(isStageComplete(progress, stage)).toBe(true);
    const stats = overallStats(progress, STAGES);
    expect(stats.completedStages).toBe(1);
    expect(stats.totalStages).toBe(7);
    expect(stats.total).toBe(43);
  });

  it("opens every lesson from its ZAM deep link", () => {
    for (const lesson of ALL_LESSONS) {
      const link = lessonLink(lesson.id);
      expect(link.startsWith(`${ACADEMY_BASE_URL}#lesson=`)).toBe(true);
      expect(parseTrainingDeepLink(link.slice(link.indexOf("#"))).lessonId).toBe(lesson.id);
      expect(findLessonById(lesson.id)?.lesson.id).toBe(lesson.id);
    }
    expect(parseTrainingDeepLink("#lesson=qw-1-definition&level=2")).toEqual({ lessonId: "qw-1-definition", level: 2 });
    expect(parseTrainingDeepLink("#lesson=%3Cscript%3E")).toEqual({});
  });

  it("keeps the 31 Kompetenzerwartungen of the fetched Fachlehrplan and maps them to all 43 lessons", () => {
    const competences = source.areas.flatMap((area) => area.competences.map((c) => ({ lb: area.lb, ...c })));
    expect(source.areas.map((a) => a.hours)).toEqual([17, 36, 8, 14, 9, 11, 17]);
    expect(competences).toHaveLength(31);
    expect(coverage.schema).toBe(1);
    expect(coverage.school_type).toBe("gymnasium");
    expect(coverage.grade).toBe(9);
    expect(coverage.subject).toBe("mathematik");
    expect(coverage.curriculum_sha256).toBe(source.html_sha256);
    expect(coverage.optional_lessons).toEqual([]);
    expect(coverage.rows).toHaveLength(31);

    const validIds = new Set<string>();
    for (const l of ALL_LESSONS) {
      validIds.add(l.id);
      validIds.add(l.lab.kind);
      for (const e of l.exercises) validIds.add(e.id);
    }
    const covered = new Set<string>();
    coverage.rows.forEach((row, i) => {
      expect(row.competence).toBe(competences[i].text);
      expect(row.lb).toBe(competences[i].lb);
      expect(row.section).toBe(competences[i].section);
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.evidence.length).toBeGreaterThan(20);
      for (const lid of row.lessons) {
        const lesson = ALL_LESSONS.find((l) => l.id === lid);
        expect(lesson, lid).toBeDefined();
        expect(lesson!.lehrplan.startsWith(`M9 LB ${row.section}:`), `${lid} in LB ${row.section}`).toBe(true);
        covered.add(lid);
      }
      for (const m of row.evidence.matchAll(/\b[a-z]+(?:-[a-z0-9]+)+\b/g)) {
        expect(validIds.has(m[0]), `Unknown token ${m[0]}`).toBe(true);
      }
    });
    expect(covered.size).toBe(43);
  });
});

type Item = {
  id: string;
  slug: string;
  tier: string;
  bloom_level: number;
  source_link: string;
  choice_distractors: Array<{ text: string; reason: string }>;
  fast_check?: { type: string; options: string[]; correct_index: number };
  sample_solution?: string;
  replaces?: string[];
  question?: string;
  question_segments?: Seg[];
  concept?: string;
  concept_segments?: Seg[];
};

describe("ZAM-Zelle und freigegebene Kartenzuordnung M9", () => {
  const items = cell.atoms.flatMap((a) => a.practice_items as Item[]);

  it("aligns cell.json with 43 atoms, 129 cards and the pinned public contract", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(43);
    expect(publicContract).toHaveLength(43);

    const atomIds = new Set<string>();
    const cardIds = new Set<string>();
    const cardSlugs = new Set<string>();
    let segmentedItems = 0;
    const stagesWithSegments = new Set<string>();

    ALL_LESSONS.forEach((lesson, i) => {
      const stage = STAGES.find((s) => s.lessons.some((l) => l.id === lesson.id))!;
      const atom = cell.atoms[i];
      const pinned = publicContract[i];
      expect(atom.slug).toBe(lesson.id);
      expect(atom.title).toBe(lesson.title);
      expect(atom.id).toMatch(ULID_RE);
      expect(atomIds.has(atom.id)).toBe(false);
      atomIds.add(atom.id);
      expect(pinned).toEqual({ lesson: lesson.id, slug: atom.slug, atom_id: atom.id, items: atom.practice_items.map((p) => ({ id: p.id, slug: p.slug })) });
      expect(atom.source_link).toBe(`https://academy.zam-os.org/mathematik-gymnasium-9/#lesson=${lesson.id}`);
      expect(atom.curricula).toHaveLength(2);
      expect(atom.curricula[0].topic_code).toBe(stage.id);
      expect(atom.curricula[1].school_type).toBe("gymnasium");
      expect(atom.curricula[1].grade).toBe(9);
      expect(atom.curricula[1].topic_code).toBe(`lb${stage.stageNumber}`);
      expect((atom.curricula[1] as Record<string, unknown>).track).toBeUndefined();
      expect(atom.practice_items).toHaveLength(3);

      for (const item of atom.practice_items as Item[]) {
        expect(item.id).toMatch(ULID_RE);
        expect(cardIds.has(item.id)).toBe(false);
        cardIds.add(item.id);
        expect(cardSlugs.has(item.slug)).toBe(false);
        cardSlugs.add(item.slug);
        expect(item.slug.startsWith(lesson.id.split("-").slice(0, 2).join("-"))).toBe(true);
        expect(item.source_link).toBe(`https://academy.zam-os.org/mathematik-gymnasium-9/#lesson=${lesson.id}`);
        expect([1, 2, 3]).toContain(item.bloom_level);
        expect((item.question !== undefined) !== (item.question_segments !== undefined)).toBe(true);
        expect((item.concept !== undefined) !== (item.concept_segments !== undefined)).toBe(true);
        for (const segs of [item.question_segments, item.concept_segments]) {
          if (!segs) continue;
          for (const seg of segs) {
            if (seg.type === "math") {
              expect(seg.tex?.trim().length, item.slug).toBeGreaterThan(0);
              expect(seg.speech?.trim().length, `${item.slug} speech`).toBeGreaterThan(0);
              expect(seg.speech, `${item.slug} speech markup`).not.toMatch(/[\\$<]/);
            } else {
              expect(seg.type).toBe("text");
              expect(seg.text?.length, item.slug).toBeGreaterThan(0);
            }
          }
        }
        if (item.question_segments || item.concept_segments) {
          segmentedItems++;
          stagesWithSegments.add(stage.id);
        }
        expect(item.choice_distractors).toHaveLength(2);
        for (const d of item.choice_distractors) {
          expect(d.text.trim().length).toBeGreaterThan(0);
          expect(d.reason.trim().length).toBeGreaterThan(5);
        }
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.type).toBe("binary_choice");
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
        } else {
          expect(item.tier).toBe("tier2_synthesis");
          expect((item.sample_solution ?? "").length).toBeGreaterThan(20);
        }
        const plain = plainTextOf(item);
        expect(plain.question.trim().length, item.slug).toBeGreaterThan(10);
        expect(plain.concept.trim().length, item.slug).toBeGreaterThan(3);
        expect(`${plain.question} ${plain.concept}`, item.slug).not.toMatch(LATER_GRADES);
        const learnerTexts = [
          item.question,
          item.concept,
          item.sample_solution,
          ...(item.question_segments ?? []).filter((s) => s.type !== "math").map((s) => s.text),
          ...(item.concept_segments ?? []).filter((s) => s.type !== "math").map((s) => s.text),
          ...(item.fast_check?.options ?? []),
          ...item.choice_distractors.flatMap((d) => [d.text, d.reason]),
        ];
        for (const txt of learnerTexts) {
          if (!txt) continue;
          expect(txt, `${item.slug}: ASCII minus in "${txt}"`).not.toMatch(/(^|[\s(|=])-(?=[\s\d(a-zα-ω])/);
          expect(txt, `${item.slug}: decimal point in "${txt}"`).not.toMatch(/\b\d+\.\d+\b/);
        }
      }
    });
    expect(segmentedItems).toBeGreaterThanOrEqual(40);
    expect(stagesWithSegments.size).toBe(7);

    const deps = new Map(cell.atoms.map((a) => [a.id, a.prerequisites.map((p) => p.atom_id)]));
    const state = new Map<string, number>();
    const visit = (id: string) => {
      const s = state.get(id) ?? 0;
      if (s === 2) return;
      if (s === 1) throw new Error(`Cycle in prerequisites at ${id}`);
      state.set(id, 1);
      for (const dep of deps.get(id) ?? []) {
        expect(atomIds.has(dep)).toBe(true);
        visit(dep);
      }
      state.set(id, 2);
    };
    for (const id of atomIds) visit(id);
  });

  it("records Thomas's approval and maps every one of the twelve legacy items exactly once", () => {
    expect(replacesDeBy.status).toBe("approved");
    expect(replacesDeBy.approved).toBe("2026-12-01");
    expect(replacesDeBy.source).toContain("Freigabe zur Kartenübernahme erteilt");
    expect(replacesDeBy.source).toContain("Ich gebe die Kartenzuordnung frei");
    expect(replacesDeBy.source).toContain("ich nehme auch die Vorschläge zur Nachbarschaft an");
    expect(replacesDeBy.source_repository).toBe("zam-os/zam");
    expect(replacesDeBy.source_commit).toBe("9befcb949a97ebdf9fc95c3cfa8a3befabc31244");
    const legacy = [legacyQuad, legacyRaum, legacyTrig10];
    expect(replacesDeBy.sources.map((s) => s.tile_id)).toEqual(legacy.map((t) => t.tile_id));
    const legacyIds = legacy.flatMap((t) => t.atoms.flatMap((a) => a.practice_items.map((p) => p.id)));
    expect(legacyIds).toHaveLength(12);
    expect(replacesDeBy.rows.map((r) => r.de_by_id).sort()).toEqual([...legacyIds].sort());

    const slugs = new Map(items.map((i) => [i.slug, i]));
    const successors = new Set<string>();
    for (const row of replacesDeBy.rows) {
      expect(row.reason.trim().length).toBeGreaterThan(30);
      if (row.category === "A" || row.category === "B") {
        expect(row.action).toBe("replace");
        const successor = slugs.get(row.academy_slug!);
        expect(successor, row.academy_slug!).toBeDefined();
        expect(successor!.replaces).toEqual([row.de_by_id]);
        expect(successors.has(row.academy_slug!)).toBe(false);
        successors.add(row.academy_slug!);
      } else {
        expect(row.category).toBe("C");
        expect(["keep-active", "retire"]).toContain(row.action);
        expect(row.academy_slug).toBeNull();
      }
    }
    expect(replacesDeBy.rows.filter((r) => r.category === "A")).toHaveLength(3);
    expect(replacesDeBy.rows.filter((r) => r.action === "retire").map((r) => r.de_by_id)).toEqual(
      (cell.retired_items ?? []).map((r) => r.id),
    );
    // The cell and the mapping give the retirement the same reason, word for word.
    expect(replacesDeBy.rows.filter((r) => r.action === "retire").map((r) => r.reason)).toEqual(
      (cell.retired_items ?? []).map((r) => r.reason),
    );
    // Only the documented successors transfer a history.
    expect(items.filter((i) => i.replaces).map((i) => i.slug).sort()).toEqual([...successors].sort());
  });
});
