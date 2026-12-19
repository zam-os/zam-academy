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
/** Q12/Q13 PuG topics (EU institutions, monetary policy, Rawls/Hobbes theory) stay out of Grade 11 lessons. */
const LATER_GRADE_RE =
  /\b(Europäischer Rat|Kommissionspräsident|Gemeinsame Außen- und Sicherheitspolitik|GASP|Wirtschafts- und Währungsunion|EZB-Leitzins|Bretton-Woods|Gini-Koeffizient|Schleier des Nichtwissens)\b/i;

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

describe("Politik und Gesellschaft 11 Gymnasium: curriculum, tracks, figures, conventions", () => {
  it("defines 5 stages (LB 1–5) and 42 lessons (26 shared basis + 16 SWG extensions)", () => {
    expect(STAGES).toHaveLength(5);
    expect(STAGES.map((stage) => stage.lb)).toEqual([1, 2, 3, 4, 5]);
    for (const stage of STAGES) {
      expect(stage.hours.basis.length).toBeGreaterThan(3);
      expect(stage.hours.swg.length).toBeGreaterThan(3);
      expect(stage.title.length).toBeGreaterThan(5);
      expect(stage.shortTitle.length).toBeGreaterThan(3);
      expect(stage.icon).toContain("<svg");
    }
    expect(STAGES.map((stage) => stage.code)).toEqual([
      "LB 1",
      "LB 2",
      "LB 3",
      "LB 4",
      "LB 5",
    ]);

    expect(LESSONS).toHaveLength(42);
    const allCounts: Record<number, number> = {};
    const basisCounts: Record<number, number> = {};
    for (const lesson of LESSONS) {
      allCounts[lesson.lb] = (allCounts[lesson.lb] ?? 0) + 1;
      if (lesson.tracks.includes("basis")) {
        basisCounts[lesson.lb] = (basisCounts[lesson.lb] ?? 0) + 1;
      }
      expect(lesson.id).toMatch(/^pg11-[a-z0-9-]+$/);
      expect(lesson.lehrplan).toContain("PuG11 LB");
      expect(lesson.tracks.length).toBeGreaterThanOrEqual(1);
      expect(lesson.tracks.includes("swg")).toBe(true);
      expect(findLesson(lesson.id)).toBe(lesson);
      expect("teacherVideo" in lesson).toBe(false);
      expect("stage" in lesson).toBe(false);
    }
    expect(allCounts).toEqual({
      1: 8,
      2: 9,
      3: 9,
      4: 6,
      5: 10,
    });
    expect(basisCounts).toEqual({
      1: 5,
      2: 6,
      3: 5,
      4: 4,
      5: 6,
    });
    expect(CORE_LESSONS).toHaveLength(26);
    expect(lessonsForTrack("basis")).toHaveLength(26);
    expect(lessonsForTrack("swg")).toHaveLength(42);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(42);
  });

  it("verifies all 89 sources in SOURCES are referenced and formatted properly", () => {
    expect(CURRICULUM_URLS.basis).toBe(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/pug/zweistuendig",
    );
    expect(CURRICULUM_URLS.swg).toBe(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/pug/dreistuendig",
    );
    expect(CURRICULUM_URL).toBe(CURRICULUM_URLS.basis);
    expect(SOURCES.length).toBe(89);
    const sourceIds = new Set(SOURCES.map((s) => s.id));
    expect(sourceIds.size).toBe(SOURCES.length);
    expect(new Set(SOURCES.map((s) => s.url)).size).toBe(SOURCES.length);
    for (const source of SOURCES) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.label.trim().length).toBeGreaterThan(3);
    }

    const usedSources = new Set<string>();
    for (const lesson of LESSONS) {
      expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(3);
      expect(lesson.sourceIds[0]).toBe(
        lesson.tracks.includes("basis") ? "lehrplan-basis" : "lehrplan-swg",
      );
      for (const id of lesson.sourceIds) {
        expect(sourceIds.has(id)).toBe(true);
        usedSources.add(id);
      }
    }
    expect(usedSources.size).toBe(SOURCES.length);
  });

  it("validates all 42 interactive SVG figures, overview SVGs, 15 labs, and 7 Kriterienkataloge", () => {
    const figureKeys = Object.keys(FIGURES);
    expect(figureKeys).toHaveLength(42);

    const usedFigures = new Set<string>();
    const usedLabs = new Set<string>();
    const labCountsByLb: Record<number, number> = {};
    let kriterienCount = 0;

    for (const lesson of LESSONS) {
      expect(lesson.figures.length).toBeGreaterThanOrEqual(1);
      for (const figId of lesson.figures) {
        expect(figId in FIGURES).toBe(true);
        usedFigures.add(figId);
        for (const idx of [0, 1, 2]) {
          const rendered = renderFigure(figId, idx);
          expect(rendered).toContain("<figure");
          expect(rendered).toContain("<svg");
          expect(rendered).toContain("exp-panel");
          expect(rendered).toContain("data-part=");
          expect(rendered).not.toMatch(/NaN|undefined|Infinity/);
        }
      }
      if (lesson.lab) {
        expect(lesson.lab in LABS).toBe(true);
        usedLabs.add(lesson.lab);
        labCountsByLb[lesson.lb] = (labCountsByLb[lesson.lb] ?? 0) + 1;
      }
      if (lesson.kriterien) {
        kriterienCount++;
        expect(lesson.kriterien.title.length).toBeGreaterThan(4);
        expect(lesson.kriterien.steps.length).toBeGreaterThanOrEqual(4);
      }
    }

    expect(usedFigures.size).toBe(figureKeys.length);
    expect(usedLabs.size).toBe(Object.keys(LABS).length);
    expect(Object.keys(LABS)).toHaveLength(15);
    expect(labCountsByLb).toEqual({ 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 });
    expect(kriterienCount).toBe(7);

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

describe("Coverage matrix, dual-track ZAM cell, and legacy proposal contract", () => {
  it("covers all 75 verbatim Kompetenzerwartungen (30 basis, 45 swg) and binds every lesson", () => {
    expect(coverage.curriculum_basis).toBe(CURRICULUM_URLS.basis);
    expect(coverage.curriculum_swg).toBe(CURRICULUM_URLS.swg);
    expect(coverage.curriculum_basis_sha256).toBe(
      "7ecb75c7e75ce32b4b26b6672e5dbcf603423ff6b8eeef4cd889ca3bc59f21da",
    );
    expect(coverage.curriculum_swg_sha256).toBe(
      "a9e81e95d905cfa56ce6f565e89d8da0cc7674806da93aee4eb12e976aade497",
    );
    expect(coverage.school_type).toBe("gymnasium");
    expect(coverage.grade).toBe(11);
    expect(coverage.subject).toBe("pug");
    expect(coverage.tracks).toEqual(["basis", "swg"]);
    expect(coverage.optional_lessons).toEqual([]);
    expect(coverage.rows).toHaveLength(75);

    const perTrackLb: Record<string, Record<string, number>> = {
      basis: {},
      swg: {},
    };
    const statusCounts: Record<string, number> = {};
    const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
    const coveredLessons = new Set<string>();

    for (const row of coverage.rows) {
      perTrackLb[row.track][row.lb] = (perTrackLb[row.track][row.lb] ?? 0) + 1;
      statusCounts[row.status] = (statusCounts[row.status] ?? 0) + 1;
      expect(row.lessons.length).toBeGreaterThanOrEqual(1);
      expect(row.evidence.length).toBeGreaterThan(20);
      for (const lessonId of row.lessons) {
        const lesson = lessonById.get(lessonId);
        expect(lesson).toBeDefined();
        expect(lesson!.tracks.includes(row.track as "basis" | "swg")).toBe(
          true,
        );
        coveredLessons.add(lessonId);
      }
    }

    expect(perTrackLb).toEqual({
      basis: { "1": 5, "2": 7, "3": 6, "4": 5, "5": 7 },
      swg: { "1": 8, "2": 9, "3": 10, "4": 7, "5": 11 },
    });
    expect(statusCounts).toEqual({
      implemented: 64,
      supported: 11,
    });
    expect(coveredLessons.size).toBe(LESSONS.length);
  });

  it("matches publication 0.0, public-contract ULIDs, and track-aware ZAM cell standards", () => {
    expect(publication).toEqual({ schema: 1, status: "ready", version: "0.0" });
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.title).toBe(ZAM_CELL_TITLE);
    expect(publicContract.tileId).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(42);
    expect(publicContract.atomIds).toHaveLength(42);
    expect(publicContract.lessonIds).toHaveLength(42);
    expect(publicContract.itemIds).toHaveLength(84);

    const allUlids = new Set<string>();
    const lessonSlugs = LESSONS.map((l) => l.id);
    const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
    const atomById = new Map(cell.atoms.map((a) => [a.id, a]));
    const atomSlugs: string[] = [];
    const itemIds: string[] = [];
    let tracklessCount = 0;
    let swgOnlyCount = 0;

    for (let i = 0; i < cell.atoms.length; i++) {
      const atom = cell.atoms[i];
      const lesson = lessonById.get(atom.slug)!;
      expect(atom.slug).toBe(publicContract.lessonIds[i]);
      expect(atom.id).toBe(publicContract.atomIds[i]);
      expect(atom.id).toMatch(ULID_RE);
      expect(allUlids.has(atom.id)).toBe(false);
      allUlids.add(atom.id);
      atomSlugs.push(atom.slug);

      const curricula = atom.curricula as Array<{
        provider: string;
        track?: string;
        exam_relevant?: boolean;
      }>;
      expect(curricula).toHaveLength(2);
      expect(curricula[1].exam_relevant).toBe(true);
      const isSwgOnly =
        lesson.tracks.length === 1 && lesson.tracks[0] === "swg";
      if (isSwgOnly) {
        expect(curricula[1].track).toBe("SWG");
        swgOnlyCount++;
      } else {
        expect(curricula[1].track).toBeUndefined();
        tracklessCount++;
      }

      for (const prereq of atom.prerequisites) {
        const target = atomById.get(prereq.atom_id);
        expect(target).toBeDefined();
        const targetLesson = lessonById.get(target!.slug)!;
        if (!isSwgOnly) {
          expect(targetLesson.tracks.includes("basis")).toBe(true);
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
        expect(String(item.question)).not.toMatch(DIGIT_DOT_DIGIT_RE);
        expect(String(item.concept)).not.toMatch(DIGIT_DOT_DIGIT_RE);

        if (j === 0) {
          expect(item.slug).toBe(`${atom.slug}-check`);
          expect(item.tier).toBe("tier1_fast");
          const fc = item.fast_check as {
            options: string[];
            correct_index: number;
          };
          expect(fc.options).toHaveLength(2);
          expect(fc.correct_index).toBe(0);
          expect(fc.options[0]).toBe(item.concept);
          expect(fc.options[0]).not.toBe(fc.options[1]);
          const distractors = item.choice_distractors as Array<{
            text: string;
            reason: string;
          }>;
          expect(distractors).toHaveLength(2);
          for (const d of distractors) {
            expect(d.reason.length).toBeGreaterThan(15);
            expect(d.text).not.toMatch(DIGIT_DOT_DIGIT_RE);
          }
        } else {
          expect(item.slug).toBe(`${atom.slug}-recall`);
          expect(item.tier).toBe("tier2_synthesis");
          expect(typeof item.sample_solution).toBe("string");
          expect(String(item.sample_solution).trim().length).toBeGreaterThan(
            20,
          );
        }
      }
    }

    expect(tracklessCount).toBe(26);
    expect(swgOnlyCount).toBe(16);
    expect(atomSlugs).toEqual(lessonSlugs);
    expect(itemIds).toEqual(publicContract.itemIds);
    expect(allUlids.size).toBe(126);
    expect(JSON.stringify(cell)).not.toMatch(/"replaces"|"retired_items"/);
  });

  it("records proposal-only replaces-de-by.json with empty legacy rows", () => {
    expect(replaces.status).toBe("proposal-only");
    expect(replaces.approved).toBeNull();
    expect(replaces.sources).toEqual([]);
    expect(replaces.rows).toEqual([]);
  });

  it("parses deep links, ZAM requests, and localStorage progress safely", () => {
    expect(ZAM_ACADEMY_APP_URL).toBe(
      "https://academy.zam-os.org/politik-gymnasium-11/",
    );
    expect(zamEnrolRequest()).toContain(ZAM_CELL_TITLE);
    expect(
      parseTrainingDeepLink("#lesson=pg11-direkte-demokratie-bayern&level=2"),
    ).toEqual({
      lessonId: "pg11-direkte-demokratie-bayern",
      level: 2,
    });
    expect(parseTrainingDeepLink("#lesson=bad/id!&level=9")).toEqual({});

    expect(STORAGE_KEY).toBe("politik_gy11_academy_progress_v1");
    expect(parseProgress("not-json")).toEqual(freshProgress());
    const parsed = parseProgress(
      JSON.stringify({
        activeLessonId: "pg11-direkte-demokratie-bayern",
        level: 2,
        track: "swg",
        quizDone: ["pg11-direkte-demokratie-bayern", "unbekannt"],
        workshopDone: ["pg11-kommune-bayern-mitwirken"],
        writingDone: [
          writingKey("pg11-direkte-demokratie-bayern", 2),
          writingKey("pg11-kommune-bayern-mitwirken", 1),
        ],
        drafts: {
          [writingKey("pg11-direkte-demokratie-bayern", 2)]:
            "Ausführliche begründete Antwort auf Niveau 2.",
          [writingKey("pg11-kommune-bayern-mitwirken", 1)]: "zu kurz",
        },
      }),
    );
    expect(parsed.activeLessonId).toBe("pg11-direkte-demokratie-bayern");
    expect(parsed.level).toBe(2);
    expect(parsed.track).toBe("swg");
    expect(parsed.quizDone).toEqual(["pg11-direkte-demokratie-bayern"]);
    expect(parsed.writingDone).toEqual(["pg11-direkte-demokratie-bayern:2"]);

    const fallbackTrack = parseProgress(JSON.stringify({ track: "invalid" }));
    expect(fallbackTrack.track).toBe("basis");
  });
});
