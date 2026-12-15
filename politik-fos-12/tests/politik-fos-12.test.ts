import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import replaces from "../replaces-de-by.json";
import {
  CHOICE_LESSONS,
  CORE_LESSONS,
  CURRICULUM_URL,
  LESSONS,
  SOURCES,
  STAGES,
  findLesson,
} from "../src/curriculum";
import {
  FIGURES,
  gesamtUebersicht,
  heroPanorama,
  renderFigure,
} from "../src/figures";
import { LABS } from "../src/labs";
import {
  STORAGE_KEY,
  completion,
  freshProgress,
  parseProgress,
  writingKey,
} from "../src/storage/progress";
import {
  canAcceptSelfAssessment,
  canReviewDraft,
  checkWorkshop,
  esc,
  initialOrder,
  moveEntry,
  shuffle,
} from "../src/workshop";
import {
  ZAM_ACADEMY_APP_URL,
  ZAM_CELL_ID,
  ZAM_CELL_TITLE,
  lessonLink,
  parseTrainingDeepLink,
  zamEnrolRequest,
} from "../src/zam/zam-link";
import publicContract from "./fixtures/public-contract.json";

const ULID_RE = /^[0-9A-HJKMNP-TV-Z]{26}$/;
const DIGIT_DOT_DIGIT_RE = /\d\.\d/;
const ASCII_MINUS_DIGIT_RE = /(?<![A-Za-z0-9ÄÖÜäöüß–−-])-\d/;

function collectLearnerTexts(lesson: (typeof LESSONS)[number]): string[] {
  const texts = [
    lesson.title,
    lesson.intro,
    ...lesson.paragraphs,
    ...(lesson.sourceExcerpt
      ? [
          lesson.sourceExcerpt.label,
          lesson.sourceExcerpt.quote,
          lesson.sourceExcerpt.attribution,
        ]
      : []),
    lesson.takeaway,
    lesson.quiz.question,
    lesson.quiz.answer,
    ...lesson.quiz.wrong,
    lesson.quiz.explanation,
    lesson.workshop.title,
    lesson.workshop.instruction,
    lesson.workshop.material ?? "",
    ...(lesson.workshop.dataTable
      ? [
          lesson.workshop.dataTable.title,
          lesson.workshop.dataTable.unit,
          lesson.workshop.dataTable.note,
          ...lesson.workshop.dataTable.rows.map((r) => r.label),
        ]
      : []),
    ...(lesson.workshop.categories ?? []),
    ...lesson.workshop.entries.flatMap((entry) => [entry.text, entry.feedback]),
    lesson.workshop.conclusion,
    lesson.tasks[1].prompt,
    ...lesson.tasks[1].hints,
    lesson.tasks[1].model,
    ...lesson.tasks[1].criteria,
    lesson.tasks[2].prompt,
    ...lesson.tasks[2].hints,
    lesson.tasks[2].model,
    ...lesson.tasks[2].criteria,
    ...(lesson.grundwissen ?? []),
    lesson.review ?? "",
    ...(lesson.kriterien
      ? [lesson.kriterien.title, ...lesson.kriterien.steps]
      : []),
    ...lesson.diagram.flatMap((part) => [part.head, part.body, part.detail]),
  ];
  return texts.filter(Boolean);
}

describe("Politik und Gesellschaft 12 FOS: curriculum, choices, figures, conventions", () => {
  it("defines 5 stages and 42 lessons (29 compulsory, 13 in Wahlthemen and Wahlmodulen)", () => {
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4, 5]);
    expect(STAGES.map((stage) => stage.code)).toEqual(["LB 1", "LB 2", "LB 3", "LB 4", "LB 5"]);
    expect(STAGES.map((stage) => stage.hours)).toEqual([
      "in alle Lernbereiche integriert",
      "ca. 16 Std.",
      "ca. 16 Std.",
      "ca. 8 Std.",
      "ca. 16 Std.",
    ]);
    for (const stage of STAGES) {
      expect(stage.title.length).toBeGreaterThan(5);
      expect(stage.shortTitle.length).toBeGreaterThan(3);
      expect(stage.icon).toContain("<svg");
    }
    expect(LESSONS).toHaveLength(42);
    const counts: Record<number, number> = {};
    const choiceCounts: Record<number, number> = {};
    for (const lesson of LESSONS) {
      counts[lesson.lb] = (counts[lesson.lb] ?? 0) + 1;
      if (lesson.choice) choiceCounts[lesson.lb] = (choiceCounts[lesson.lb] ?? 0) + 1;
      expect(lesson.id).toMatch(/^pf12-[a-z0-9-]+$/);
      expect(lesson.lehrplan).toMatch(/^PuG12 LB [1-5]/);
      expect(findLesson(lesson.id)).toBe(lesson);
      expect("teacherVideo" in lesson).toBe(false);
      expect("tracks" in lesson).toBe(false);
    }
    expect(counts).toEqual({ 1: 7, 2: 12, 3: 9, 4: 6, 5: 8 });
    // LB 3: four Wahlthemen; LB 4: all lessons belong to one of three Wahlmodule; LB 5: three Herausforderungen.
    expect(choiceCounts).toEqual({ 3: 4, 4: 6, 5: 3 });
    expect(new Set(LESSONS.filter((l) => l.lb === 4).map((l) => l.choice)).size).toBe(3);
    expect(CORE_LESSONS).toHaveLength(29);
    expect(CHOICE_LESSONS).toHaveLength(13);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(42);
  });

  it("counts only compulsory lessons as core progress", () => {
    const progress = freshProgress();
    const choice = CHOICE_LESSONS[0].id;
    progress.quizDone.push(choice);
    progress.workshopDone.push(choice);
    progress.drafts[writingKey(choice, 1)] = "Eine ausreichend lange eigene Antwort.";
    progress.writingDone.push(writingKey(choice, 1));
    expect(completion(progress)).toEqual({ completed: 0, total: 29, percent: 0, choiceCompleted: 1 });
  });

  it("references every source, starting with the Fachlehrplan", () => {
    expect(CURRICULUM_URL).toBe("https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/pug");
    const sourceIds = new Set(SOURCES.map((s) => s.id));
    expect(sourceIds.size).toBe(SOURCES.length);
    expect(new Set(SOURCES.map((s) => s.url)).size).toBe(SOURCES.length);
    expect(SOURCES.find((s) => s.id === "lehrplan")?.url).toBe(CURRICULUM_URL);
    for (const source of SOURCES) {
      expect(source.url).toMatch(/^https?:\/\//);
      expect(source.label.trim().length).toBeGreaterThan(3);
    }
    const used = new Set<string>();
    for (const lesson of LESSONS) {
      expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(3);
      expect(lesson.sourceIds[0]).toBe("lehrplan");
      for (const id of lesson.sourceIds) {
        expect(sourceIds.has(id)).toBe(true);
        used.add(id);
      }
    }
    expect(used.size).toBe(SOURCES.length);
  });

  it("validates 42 interactive SVG figures, overview SVGs, 10 labs and 8 Kriterienkataloge", () => {
    const figureKeys = Object.keys(FIGURES);
    expect(figureKeys).toHaveLength(42);
    const usedFigures = new Set<string>();
    let kriterienCount = 0;
    for (const lesson of LESSONS) {
      expect(lesson.figures).toEqual([lesson.id]);
      expect(lesson.diagram.length).toBeGreaterThanOrEqual(3);
      expect(lesson.diagram.length).toBeLessThanOrEqual(5);
      if (lesson.diagramKind === "spectrum") expect(lesson.diagramAxis).toHaveLength(2);
      for (const figId of lesson.figures) {
        expect(figId in FIGURES).toBe(true);
        usedFigures.add(figId);
        for (const idx of [0, 1, 2, 3, 4, 5]) {
          const rendered = renderFigure(figId, idx);
          expect(rendered).toContain("<figure");
          expect(rendered).toContain("<svg");
          expect(rendered).toContain("exp-panel");
          expect(rendered).toContain("data-part=");
          expect(rendered).not.toMatch(/NaN|undefined|Infinity/);
        }
      }
      if (lesson.lab) expect(lesson.lab in LABS).toBe(true);
      if (lesson.kriterien) {
        kriterienCount++;
        expect(lesson.kriterien.title.length).toBeGreaterThan(4);
        expect(lesson.kriterien.steps.length).toBeGreaterThanOrEqual(4);
      }
    }
    expect(usedFigures.size).toBe(figureKeys.length);
    const labs = LESSONS.flatMap((l) => (l.lab ? [l.lab] : []));
    expect(new Set(labs).size).toBe(10);
    expect(labs).toHaveLength(10);
    expect(Object.keys(LABS).sort()).toEqual([...labs].sort());
    expect(kriterienCount).toBe(8);
    for (const extraSvg of [heroPanorama(), gesamtUebersicht()]) {
      expect(extraSvg).toContain("<svg");
      expect(extraSvg).toContain("</svg>");
      expect(extraSvg).not.toMatch(/NaN|undefined|Infinity/);
    }
  });

  it.each(LESSONS)(
    "meets German typography, school-level, and exercise standards: $id",
    (lesson) => {
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(4);
      expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(1200);
      expect(lesson.takeaway.length).toBeGreaterThan(20);
      expect(lesson.grundwissen?.length ?? 0).toBeGreaterThanOrEqual(3);
      expect(lesson.quiz.wrong).toHaveLength(2);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.quiz.explanation).not.toBe(lesson.quiz.answer);
      expect(lesson.workshop.entries.length).toBeGreaterThanOrEqual(5);
      expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
      expect(lesson.tasks[1].hints).toHaveLength(2);
      expect(lesson.tasks[2].hints).toHaveLength(2);
      expect(lesson.tasks[1].criteria).toHaveLength(3);
      expect(lesson.tasks[2].criteria).toHaveLength(3);
      expect(lesson.tasks[1].model.length).toBeGreaterThan(200);
      expect(lesson.tasks[2].model.length).toBeGreaterThan(300);

      for (const text of collectLearnerTexts(lesson)) {
        expect(text).not.toMatch(DIGIT_DOT_DIGIT_RE);
        expect(text).not.toMatch(ASCII_MINUS_DIGIT_RE);
        expect(text).not.toMatch(/\bNaN\b|\bundefined\b|TODO|FIXME/);
        // No gA/eA or Gymnasium leftovers from the reference package.
        expect(text).not.toMatch(/\b(gA|eA)\b|Gymnasium 13|Jahrgangsstufe 13/);
      }
    },
  );

  it("validates workshop helpers and initial non-solved guarantee", () => {
    expect(esc(`<a>&"b"'c'`)).toBe("&lt;a&gt;&amp;&quot;b&quot;&#39;c&#39;");
    expect(shuffle([1, 2, 3, 4], "key")).toEqual(shuffle([1, 2, 3, 4], "key"));
    expect(canReviewDraft("  kurz  ")).toBe(false);
    expect(canReviewDraft("Ausführliche Erklärung über zwanzig Zeichen.")).toBe(
      true,
    );
    expect(
      canAcceptSelfAssessment(
        "Ausführliche Erklärung über zwanzig Zeichen.",
        [true, false, true],
      ),
    ).toBe(false);
    expect(
      canAcceptSelfAssessment(
        "Ausführliche Erklärung über zwanzig Zeichen.",
        [true, true, true],
      ),
    ).toBe(true);

    for (const lesson of LESSONS) {
      const work = lesson.workshop;
      if (work.kind === "timeline") {
        const order = initialOrder(work, lesson.id);
        expect(order).toHaveLength(work.entries.length);
        expect(checkWorkshop(work, order).every(Boolean)).toBe(false);
        const solved = work.entries.map((_, i) => i);
        expect(checkWorkshop(work, solved).every(Boolean)).toBe(true);
        const moved = moveEntry(solved, 0, 1);
        expect(moved[0]).toBe(1);
        expect(moved[1]).toBe(0);
        expect(moveEntry(solved, 0, -1)).toEqual(solved);
        expect(checkWorkshop(work, solved.slice(1)).some(Boolean)).toBe(false);
        expect(
          checkWorkshop(
            work,
            solved.map(() => 0),
          ).some(Boolean),
        ).toBe(false);
      } else {
        expect(work.categories.length).toBeGreaterThanOrEqual(2);
        const right = work.entries.map((e) => e.target);
        expect(checkWorkshop(work, right).every(Boolean)).toBe(true);
        expect(checkWorkshop(work, []).some(Boolean)).toBe(false);
      }
    }
  });
});

describe("Coverage matrix, ZAM cell, and legacy proposal contract", () => {
  it("covers all 28 verbatim Kompetenzerwartungen and binds every lesson", () => {
    expect(coverage.curriculum).toBe(CURRICULUM_URL);
    expect(coverage.curriculum_sha256).toBe(
      "887748de389fb6646c631c2544a4ba09a627fa399d948486fb9fdaf83144fdf5",
    );
    expect(coverage.school_type).toBe("fos");
    expect(coverage.grade).toBe(12);
    expect(coverage.subject).toBe("pug");
    expect(coverage.optional_lessons).toEqual([]);
    expect(coverage.rows).toHaveLength(28);
    const perLb: Record<string, number> = {};
    const statusCounts: Record<string, number> = {};
    const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
    const covered = new Set<string>();
    for (const row of coverage.rows) {
      perLb[row.lb] = (perLb[row.lb] ?? 0) + 1;
      statusCounts[row.status] = (statusCounts[row.status] ?? 0) + 1;
      expect(row.lessons.length).toBeGreaterThanOrEqual(1);
      expect(row.evidence.length).toBeGreaterThan(20);
      for (const id of row.lessons) {
        const lesson = lessonById.get(id);
        expect(lesson, id).toBeDefined();
        expect(String(lesson!.lb)).toBe(row.lb.split(".")[0]);
        if (row.lb.includes(".")) expect(lesson!.choice?.startsWith(`Wahlmodul ${row.lb}:`)).toBe(true);
        covered.add(id);
      }
    }
    expect(perLb).toEqual({ "1": 7, "2": 6, "3": 3, "4.1": 3, "4.2": 3, "4.3": 3, "5": 3 });
    expect(statusCounts).toEqual({ implemented: 26, supported: 2 });
    expect(covered.size).toBe(LESSONS.length);
  });

  it("matches publication 0.0, public-contract ULIDs, and FOS bindings", () => {
    expect(publication).toEqual({ schema: 1, status: "ready", version: "0.0" });
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.title).toBe(ZAM_CELL_TITLE);
    expect(publicContract.tileId).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(42);
    expect(publicContract.atomIds).toHaveLength(42);
    expect(publicContract.lessonIds).toHaveLength(42);
    expect(publicContract.itemIds).toHaveLength(84);

    const allUlids = new Set<string>();
    const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
    const atomById = new Map(cell.atoms.map((a) => [a.id, a]));
    const itemIds: string[] = [];
    for (let i = 0; i < cell.atoms.length; i++) {
      const atom = cell.atoms[i];
      const lesson = lessonById.get(atom.slug)!;
      expect(atom.slug).toBe(publicContract.lessonIds[i]);
      expect(atom.id).toBe(publicContract.atomIds[i]);
      expect(atom.id).toMatch(ULID_RE);
      expect(allUlids.has(atom.id)).toBe(false);
      allUlids.add(atom.id);
      expect(atom.title).toBe(lesson.title);
      expect(atom.typical_age_min).toBe(17);

      const curricula = atom.curricula as Array<{
        provider: string;
        school_type?: string;
        grade?: number;
        track?: string;
        topic_code: string;
        exam_relevant?: boolean;
      }>;
      expect(curricula).toHaveLength(2);
      expect(curricula[0]).toMatchObject({ provider: "zam-academy", topic_code: `lb${lesson.lb}` });
      const module = lesson.choice?.match(/^Wahlmodul (4\.[123]):/)?.[1];
      expect(curricula[1]).toMatchObject({
        provider: "lehrplanplus-bayern",
        school_type: "fos",
        grade: 12,
        subject: "pug",
        topic_code: module ? `lb${module}` : `lb${lesson.lb}`,
        exam_relevant: false,
      });
      expect("track" in curricula[1]).toBe(false);

      for (const prereq of atom.prerequisites) {
        const target = atomById.get(prereq.atom_id);
        expect(target).toBeDefined();
        expect(LESSONS.indexOf(lessonById.get(target!.slug)!)).toBeLessThan(LESSONS.indexOf(lesson));
      }

      expect(atom.practice_items).toHaveLength(2);
      const expectedLink = lessonLink(atom.slug);
      expect(atom.source_link).toBe(expectedLink);
      for (let j = 0; j < 2; j++) {
        const item = atom.practice_items[j] as Record<string, unknown>;
        const id = String(item.id);
        expect(id).toMatch(ULID_RE);
        expect(allUlids.has(id)).toBe(false);
        allUlids.add(id);
        itemIds.push(id);
        expect(item.source_link).toBe(expectedLink);
        expect("replaces" in item).toBe(false);
        for (const text of [String(item.question), String(item.concept)]) {
          expect(text).not.toMatch(DIGIT_DOT_DIGIT_RE);
          expect(text).not.toMatch(ASCII_MINUS_DIGIT_RE);
        }
        if (j === 0) {
          expect(item.slug).toBe(`${atom.slug}-check`);
          expect(item.tier).toBe("tier1_fast");
          const fc = item.fast_check as { options: string[]; correct_index: number };
          expect(fc.options).toHaveLength(2);
          expect(fc.correct_index).toBe(0);
          expect(fc.options[0]).toBe(item.concept);
          expect(fc.options[0]).not.toBe(fc.options[1]);
          const distractors = item.choice_distractors as Array<{ text: string; reason: string }>;
          expect(distractors).toHaveLength(2);
          expect(fc.options[1]).toBe(distractors[0].text);
          for (const d of distractors) {
            expect(d.reason.length).toBeGreaterThan(15);
            expect(d.text).not.toBe(item.concept);
            expect(d.text).not.toMatch(DIGIT_DOT_DIGIT_RE);
          }
        } else {
          expect(item.slug).toBe(`${atom.slug}-recall`);
          expect(item.tier).toBe("tier2_synthesis");
          expect(String(item.sample_solution).trim().length).toBeGreaterThan(20);
        }
      }
    }
    expect(cell.atoms.map((a) => a.slug)).toEqual(LESSONS.map((l) => l.id));
    expect(itemIds).toEqual(publicContract.itemIds);
    expect(allUlids.size).toBe(126);
    expect(JSON.stringify(cell)).not.toMatch(/"replaces"|"retired_items"/);
  });

  it("keeps the facts that reviews check most often consistent between lessons and cards", () => {
    const card = (slug: string) => cell.atoms.find((a) => a.slug === slug)!.practice_items;
    // Since the 2024 amendment, the court's jurisdiction is in Art. 94 GG.
    expect(JSON.stringify(LESSONS)).not.toMatch(/Art(ikel|\.) 93 Abs/);
    expect(findLesson("pf12-kontrolle")!.sourceIds).toContain("gg-art94");
    // 630 seats: a quarter is 158, a third 210.
    expect(card("pf12-kontrolle")[0].concept).toContain("158");
    expect(findLesson("pf12-kontrolle")!.paragraphs.join(" ")).toContain("158 beziehungsweise 210");
    // Poverty threshold: 60 % of the median.
    expect(card("pf12-ungleichheit")[0].concept).toContain("60 % des Medians");
    // Minimum wage since 1 January 2026.
    expect(findLesson("pf12-arbeitswelt")!.paragraphs.join(" ")).toContain("13,90 €");
  });

  it("records proposal-only replaces-de-by.json with empty legacy rows", () => {
    expect(replaces.status).toBe("proposal-only");
    expect(replaces.approved).toBeNull();
    expect(replaces.sources).toEqual([]);
    expect(replaces.rows).toEqual([]);
  });

  it("parses deep links, ZAM requests, and localStorage progress safely", () => {
    expect(ZAM_ACADEMY_APP_URL).toBe("https://academy.zam-os.org/politik-fos-12/");
    expect(zamEnrolRequest()).toContain(ZAM_CELL_TITLE);
    expect(parseTrainingDeepLink("#lesson=pf12-uno&level=2")).toEqual({
      lessonId: "pf12-uno",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=bad/id!&level=9")).toEqual({});

    expect(STORAGE_KEY).toBe("politik_fos12_academy_progress_v1");
    expect(parseProgress("not-json")).toEqual(freshProgress());
    expect(freshProgress().activeLessonId).toBe("pf12-textquellen");
    const parsed = parseProgress(
      JSON.stringify({
        activeLessonId: "pf12-uno",
        level: 2,
        track: "eA",
        quizDone: ["pf12-uno", "unbekannt"],
        workshopDone: ["pf12-wahlen"],
        writingDone: [writingKey("pf12-uno", 2), writingKey("pf12-wahlen", 1)],
        drafts: {
          [writingKey("pf12-uno", 2)]: "Ausführliche begründete Antwort auf Niveau 2.",
          [writingKey("pf12-wahlen", 1)]: "zu kurz",
        },
      }),
    );
    expect(parsed.activeLessonId).toBe("pf12-uno");
    expect(parsed.level).toBe(2);
    expect("track" in parsed).toBe(false);
    expect(parsed.quizDone).toEqual(["pf12-uno"]);
    expect(parsed.writingDone).toEqual(["pf12-uno:2"]);
  });
});
