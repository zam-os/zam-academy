import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import replaces from "../replaces-de-by.json";
import {
  CORE_LESSONS,
  CURRICULUM_URL,
  CURRICULUM_URLS,
  LESSONS,
  SOURCES,
  STAGES,
  findLesson,
  lessonsForTrack,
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
/** PuG 13 topics (Völkerrecht-Schutzverantwortung, soziale Ungleichheit, Sozialstaat, soziologische Theorien) stay out of Grade 12 lessons. */
const LATER_GRADE_RE =
  /\b(Schutzverantwortung|Responsibility to Protect|Gini-Koeffizient|Bourdieu|Habitus|Sinus-Milieu|Bürgergeld|Kapitalsorten)\b/i;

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
  ];
  return texts.filter(Boolean);
}

describe("Politik und Gesellschaft 12 Gymnasium: curriculum, tracks, figures, conventions", () => {
  it("defines 5 stages and 48 lessons (28 for gA and eA + 20 eA extensions)", () => {
    expect(STAGES).toHaveLength(5);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4, 5]);
    expect(STAGES.map((stage) => stage.code)).toEqual([
      { gA: "LB 1", eA: "LB 1" },
      { gA: "LB 2", eA: "LB 2" },
      { gA: "—", eA: "LB 3" },
      { gA: "LB 3", eA: "LB 4" },
      { gA: "LB 4", eA: "LB 5" },
    ]);
    expect(STAGES.map((stage) => stage.hours)).toEqual([
      { gA: "ca. 12 Std.", eA: "ca. 24 Std." },
      { gA: "ca. 16 Std.", eA: "ca. 32 Std." },
      { gA: "nur eA", eA: "ca. 12 Std." },
      { gA: "ca. 20 Std.", eA: "ca. 34 Std." },
      { gA: "ca. 8 Std.", eA: "ca. 10 Std." },
    ]);
    for (const stage of STAGES) {
      expect(stage.title.length).toBeGreaterThan(5);
      expect(stage.shortTitle.length).toBeGreaterThan(3);
      expect(stage.icon).toContain("<svg");
    }

    expect(LESSONS).toHaveLength(48);
    const allCounts: Record<number, number> = {};
    const gaCounts: Record<number, number> = {};
    for (const lesson of LESSONS) {
      allCounts[lesson.lb] = (allCounts[lesson.lb] ?? 0) + 1;
      if (lesson.tracks.includes("gA")) gaCounts[lesson.lb] = (gaCounts[lesson.lb] ?? 0) + 1;
      expect(lesson.id).toMatch(/^pg12-[a-z0-9-]+$/);
      expect(lesson.lehrplan).toContain("PuG12 LB");
      expect(lesson.tracks.includes("eA")).toBe(true);
      expect([["gA", "eA"], ["eA"]]).toContainEqual(lesson.tracks);
      if (lesson.lb === 3) expect(lesson.tracks).toEqual(["eA"]);
      expect(findLesson(lesson.id)).toBe(lesson);
      expect("teacherVideo" in lesson).toBe(false);
    }
    expect(allCounts).toEqual({ 1: 12, 2: 14, 3: 5, 4: 13, 5: 4 });
    expect(gaCounts).toEqual({ 1: 6, 2: 10, 4: 9, 5: 3 });
    expect(CORE_LESSONS).toHaveLength(28);
    expect(lessonsForTrack("gA")).toHaveLength(28);
    expect(lessonsForTrack("eA")).toHaveLength(48);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(48);
  });

  it("references every source, starting with the plan of the lesson's level", () => {
    expect(CURRICULUM_URLS.gA).toBe(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/pug/grundlegend",
    );
    expect(CURRICULUM_URLS.eA).toBe(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/pug/erhoeht",
    );
    expect(CURRICULUM_URL).toBe(CURRICULUM_URLS.gA);
    const sourceIds = new Set(SOURCES.map((s) => s.id));
    expect(sourceIds.size).toBe(SOURCES.length);
    expect(new Set(SOURCES.map((s) => s.url)).size).toBe(SOURCES.length);
    for (const source of SOURCES) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.label.trim().length).toBeGreaterThan(3);
    }
    const used = new Set<string>();
    for (const lesson of LESSONS) {
      expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(3);
      expect(lesson.sourceIds[0]).toBe(lesson.tracks.includes("gA") ? "lehrplan-ga" : "lehrplan-ea");
      for (const id of lesson.sourceIds) {
        expect(sourceIds.has(id)).toBe(true);
        used.add(id);
      }
    }
    expect(used.size).toBe(SOURCES.length);
  });

  it("validates 48 interactive SVG figures, overview SVGs, 15 labs and 8 Kriterienkataloge", () => {
    const figureKeys = Object.keys(FIGURES);
    expect(figureKeys).toHaveLength(48);
    const usedFigures = new Set<string>();
    let kriterienCount = 0;
    for (const lesson of LESSONS) {
      expect(lesson.figures.length).toBeGreaterThanOrEqual(1);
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
    expect(new Set(LESSONS.flatMap((l) => (l.lab ? [l.lab] : []))).size).toBe(15);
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
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(600);
      expect(lesson.takeaway.length).toBeGreaterThan(20);
      expect(lesson.grundwissen?.length ?? 0).toBeGreaterThanOrEqual(3);
      expect(lesson.quiz.wrong).toHaveLength(2);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.quiz.explanation).not.toBe(lesson.quiz.answer);
      expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
      expect(lesson.tasks[1].hints).toHaveLength(2);
      expect(lesson.tasks[2].hints).toHaveLength(2);
      expect(lesson.tasks[1].criteria).toHaveLength(3);
      expect(lesson.tasks[2].criteria).toHaveLength(3);

      for (const text of collectLearnerTexts(lesson)) {
        expect(text).not.toMatch(DIGIT_DOT_DIGIT_RE);
        expect(text).not.toMatch(ASCII_MINUS_DIGIT_RE);
        expect(text).not.toMatch(LATER_GRADE_RE);
        expect(text).not.toMatch(/\bNaN\b|\bundefined\b|TODO|FIXME/);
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

describe("Coverage matrix, gA/eA ZAM cell, and legacy proposal contract", () => {
  it("covers all 79 verbatim Kompetenzerwartungen (30 gA, 49 eA) and binds every lesson", () => {
    expect(coverage.curriculum).toBe(CURRICULUM_URLS.gA);
    expect(coverage.curriculum_ea).toBe(CURRICULUM_URLS.eA);
    expect(coverage.curriculum_sha256).toBe(
      "7affc0d848dc13bb33c656691fa3385f838ff0cae5d75e08abdea0976dd06b94",
    );
    expect(coverage.curriculum_ea_sha256).toBe(
      "23540e8e2bfd02aaeba230aeacdb53fd4fd039ce06b75ae47fb0914ca7dc02b9",
    );
    expect(coverage.school_type).toBe("gymnasium");
    expect(coverage.grade).toBe(12);
    expect(coverage.subject).toBe("pug");
    expect(Object.keys(coverage.tracks)).toEqual(["gA", "eA"]);
    expect(coverage.optional_lessons).toEqual([]);
    expect(coverage.rows).toHaveLength(79);

    const perTrackLb: Record<string, Record<string, number>> = { gA: {}, eA: {} };
    const statusCounts: Record<string, number> = {};
    const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
    const covered = new Set<string>();
    for (const row of coverage.rows) {
      perTrackLb[row.track][row.lb] = (perTrackLb[row.track][row.lb] ?? 0) + 1;
      statusCounts[row.status] = (statusCounts[row.status] ?? 0) + 1;
      expect(row.lessons.length).toBeGreaterThanOrEqual(1);
      expect(row.evidence.length).toBeGreaterThan(20);
      for (const id of row.lessons) {
        const lesson = lessonById.get(id);
        expect(lesson, id).toBeDefined();
        expect(lesson!.tracks.includes(row.track as "gA" | "eA")).toBe(true);
        covered.add(id);
      }
    }
    expect(perTrackLb).toEqual({
      gA: { "1": 7, "2": 9, "3": 10, "4": 4 },
      eA: { "1": 12, "2": 13, "3": 6, "4": 13, "5": 5 },
    });
    expect(statusCounts).toEqual({ implemented: 67, supported: 12 });
    expect(covered.size).toBe(LESSONS.length);
  });

  it("matches publication 0.0, public-contract ULIDs, and level-aware ZAM bindings", () => {
    expect(publication).toEqual({ schema: 1, status: "ready", version: "0.0" });
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.title).toBe(ZAM_CELL_TITLE);
    expect(publicContract.tileId).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(48);
    expect(publicContract.atomIds).toHaveLength(48);
    expect(publicContract.lessonIds).toHaveLength(48);
    expect(publicContract.itemIds).toHaveLength(96);

    const allUlids = new Set<string>();
    const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
    const atomById = new Map(cell.atoms.map((a) => [a.id, a]));
    const stageByLb = new Map(STAGES.map((s) => [s.lb, s]));
    const itemIds: string[] = [];
    let eaOnly = 0;
    for (let i = 0; i < cell.atoms.length; i++) {
      const atom = cell.atoms[i];
      const lesson = lessonById.get(atom.slug)!;
      const stage = stageByLb.get(lesson.lb)!;
      expect(atom.slug).toBe(publicContract.lessonIds[i]);
      expect(atom.id).toBe(publicContract.atomIds[i]);
      expect(atom.id).toMatch(ULID_RE);
      expect(allUlids.has(atom.id)).toBe(false);
      allUlids.add(atom.id);

      const curricula = atom.curricula as Array<{
        provider: string;
        track?: string;
        topic_code: string;
        exam_relevant?: boolean;
      }>;
      expect(curricula[0]).toMatchObject({ provider: "zam-academy", topic_code: `lb${lesson.lb}` });
      const official = curricula.slice(1);
      for (const b of official) {
        expect(b.provider).toBe("lehrplanplus-bayern");
        expect(b.exam_relevant).toBe(true);
      }
      const bindings = official.map((b) => `${b.track ?? "*"}:${b.topic_code}`);
      const lbOf = (code: string) => `lb${code.split(" ")[1]}`;
      if (lesson.tracks.length === 1) {
        eaOnly++;
        expect(bindings).toEqual([`eA:${lbOf(stage.code.eA)}`]);
      } else if (stage.code.gA === stage.code.eA) {
        expect(bindings).toEqual([`*:${lbOf(stage.code.gA)}`]);
      } else {
        expect(bindings).toEqual([`gA:${lbOf(stage.code.gA)}`, `eA:${lbOf(stage.code.eA)}`]);
      }

      for (const prereq of atom.prerequisites) {
        const target = atomById.get(prereq.atom_id);
        expect(target).toBeDefined();
        if (lesson.tracks.includes("gA")) {
          expect(lessonById.get(target!.slug)!.tracks.includes("gA")).toBe(true);
        }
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
    expect(eaOnly).toBe(20);
    expect(cell.atoms.map((a) => a.slug)).toEqual(LESSONS.map((l) => l.id));
    expect(itemIds).toEqual(publicContract.itemIds);
    expect(allUlids.size).toBe(144);
    expect(JSON.stringify(cell)).not.toMatch(/"replaces"|"retired_items"/);
  });

  it("records proposal-only replaces-de-by.json with empty legacy rows", () => {
    expect(replaces.status).toBe("proposal-only");
    expect(replaces.approved).toBeNull();
    expect(replaces.sources).toEqual([]);
    expect(replaces.rows).toEqual([]);
  });

  it("parses deep links, ZAM requests, and localStorage progress safely", () => {
    expect(ZAM_ACADEMY_APP_URL).toBe("https://academy.zam-os.org/politik-gymnasium-12/");
    expect(zamEnrolRequest()).toContain(ZAM_CELL_TITLE);
    expect(parseTrainingDeepLink("#lesson=pg12-gasp-gsvp&level=2")).toEqual({
      lessonId: "pg12-gasp-gsvp",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=bad/id!&level=9")).toEqual({});

    expect(STORAGE_KEY).toBe("politik_gy12_academy_progress_v1");
    expect(parseProgress("not-json")).toEqual(freshProgress());
    const parsed = parseProgress(
      JSON.stringify({
        activeLessonId: "pg12-gasp-gsvp",
        level: 2,
        track: "eA",
        quizDone: ["pg12-gasp-gsvp", "unbekannt"],
        workshopDone: ["pg12-eu-institutionen"],
        writingDone: [writingKey("pg12-gasp-gsvp", 2), writingKey("pg12-eu-institutionen", 1)],
        drafts: {
          [writingKey("pg12-gasp-gsvp", 2)]: "Ausführliche begründete Antwort auf Niveau 2.",
          [writingKey("pg12-eu-institutionen", 1)]: "zu kurz",
        },
      }),
    );
    expect(parsed.activeLessonId).toBe("pg12-gasp-gsvp");
    expect(parsed.level).toBe(2);
    expect(parsed.track).toBe("eA");
    expect(parsed.quizDone).toEqual(["pg12-gasp-gsvp"]);
    expect(parsed.writingDone).toEqual(["pg12-gasp-gsvp:2"]);
    expect(parseProgress(JSON.stringify({ track: "invalid" })).track).toBe("gA");
  });
});
