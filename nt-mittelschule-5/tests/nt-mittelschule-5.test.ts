import { describe, expect, it, vi } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import replacesMapping from "../replaces-de-by.json";
import outline from "../src/curriculum/outline.json";
import { findLesson, LESSONS, SOURCES, STAGES } from "../src/curriculum";
import mainSource from "../src/main.ts?raw";
import { canAccept, canReview, esc } from "../src/practice";
import {
  freshProgress,
  loadProgress,
  parseProgress,
  saveProgress,
  STORAGE_KEY,
  writingKey,
} from "../src/storage/progress";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_ACADEMY_APP_URL,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

const ULID_RE = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
/** Everything a learner reads in a lesson, without ids and URLs. */
const learnerText = (l: (typeof LESSONS)[number]) =>
  [
    l.title,
    l.period,
    l.intro,
    l.review ?? "",
    ...l.paragraphs,
    l.takeaway,
    l.quiz.question,
    l.quiz.answer,
    ...l.quiz.wrong,
    l.quiz.explanation,
    ...Object.values(l.tasks).flatMap((t) => [
      t.prompt,
      t.model,
      ...t.hints,
      ...t.criteria,
    ]),
  ].join("\n");

describe("nt-mittelschule-5 curriculum and content", () => {
  it("covers all 41 verbatim LehrplanPLUS rows across 32 lessons in 4 stages", () => {
    expect(STAGES).toHaveLength(4);
    expect(LESSONS).toHaveLength(32);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(32);
    expect(coverage.curriculum_sha256).toBe(
      "456b05f9d83b5b7b79e6723ebe892bb63f65890bd807947bd29f52a0a213d9b0",
    );
    expect(coverage.rows).toHaveLength(41);
    for (const r of coverage.rows) {
      expect(r.lessons.length).toBeGreaterThan(0);
      expect(findLesson(r.lessons[0])?.lb).toBe(r.lb);
      for (const id of r.lessons) expect(findLesson(id)).toBeDefined();
      expect(["implemented", "supported"]).toContain(r.status);
      expect(r.evidence.length).toBeGreaterThan(60);
      expect(r.additional.length).toBeGreaterThan(25);
    }
    const cited = new Set(coverage.rows.flatMap((r) => r.lessons));
    expect(
      LESSONS.filter(
        (l) =>
          !cited.has(l.id) &&
          !(coverage.optional_lessons as string[]).includes(l.id),
      ),
    ).toEqual([]);
    expect(
      coverage.rows
        .filter((r) => r.status === "supported")
        .map((r) => [r.lb, r.position]),
    ).toEqual([
      [1, 1],
      [1, 2],
      [1, 4],
      [2, 5],
      [2, 6],
      [2, 7],
      [2, 9],
      [2, 12],
      [3, 7],
      [3, 9],
      [4, 3],
      [4, 4],
    ]);
    expect(outline.stages).toHaveLength(4);
    expect(SOURCES.length).toBeGreaterThanOrEqual(50);
  });

  it.each(LESSONS)(
    "provides explanation, checks and two distinct tasks: $id",
    (l) => {
      expect(l.id).toMatch(/^nt5-[a-z0-9-]+$/);
      expect(l.paragraphs).toHaveLength(2);
      expect(l.paragraphs.join(" ").length).toBeGreaterThan(300);
      expect(l.takeaway.length).toBeGreaterThan(40);
      expect(new Set([l.quiz.answer, ...l.quiz.wrong]).size).toBe(3);
      expect(l.quiz.explanation.length).toBeGreaterThan(35);
      expect(l.sourceIds[0]).toBe("lehrplan");
      for (const id of l.sourceIds) {
        expect(SOURCES.find((s) => s.id === id)?.url).toMatch(/^https:\/\//);
      }
      expect("teacherVideo" in l).toBe(false);
      expect(l.tasks[1].prompt).not.toBe(l.tasks[2].prompt);
      expect(l.tasks[1].model).not.toBe(l.tasks[2].model);
      for (const t of Object.values(l.tasks)) {
        expect(t.model.length).toBeGreaterThan(100);
        expect(t.hints).toHaveLength(2);
        expect(t.criteria).toHaveLength(3);
      }
    },
  );

  it.each(LESSONS)("follows German writing conventions: $id", (l) => {
    const text = learnerText(l);
    expect(text).not.toMatch(/\d\.\d/);
    expect(text).not.toMatch(/(?<![A-Za-z0-9ÄÖÜäöüß])-\d/);
    expect(text).not.toMatch(/\b(TODO|TBD|Lorem|undefined|NaN)\b/i);
  });

  it("keeps the facts most likely to be mistyped", () => {
    const all = LESSONS.map(learnerText).join("\n");
    for (const fact of ["23,5°", "365 Tagen", "24 Stunden", "10 bis 15 %", "3,8 bis 5,7 kg"])
      expect(all).toContain(fact);
    // Corrected with the new form: the day in the Australian summer is long,
    // but not 16 hours, and a lowered bottle is braked by the biceps.
    expect(findLesson("nt5-jahreszeiten")!.tasks[2].model).not.toContain("16 Stunden");
    expect(findLesson("nt5-gelenke-und-muskeln")!.tasks[1].model).toContain("bremst");
    expect(all).not.toMatch(/interaktive[nm] Modell|Teilchenkästchen/);
  });
  it("says in the app that pictures are simplified and where the coastlines come from", () => {
    expect(mainSource).toContain("vereinfachte Zeichnungen, nicht maßstabsgetreu");
    expect(mainSource).toContain("Natural Earth (gemeinfrei)");
  });
});

describe("own texts", () => {
  it("can be compared only when there is a text and all criteria are checked", () => {
    expect(canReview("   ")).toBe(false);
    const text = "Ein ausführlicher eigener Gedankengang.";
    expect(canAccept(text, [true, true, false])).toBe(false);
    expect(canAccept(text, [true, true, true])).toBe(true);
  });
});

describe("offline progress and links", () => {
  it("uses its own storage key on the shared Academy origin", () => {
    expect(STORAGE_KEY).toBe("nt_ms5_academy_progress_v1");
  });
  it.each([null, "null", "[]", "42", "invalid json"])(
    "recovers from invalid storage: %s",
    (raw) => expect(parseProgress(raw)).toEqual(freshProgress()),
  );
  it("round trips independent drafts and filters malformed storage", () => {
    const p = freshProgress(),
      key = writingKey(p.activeLessonId, 1);
    p.drafts[key] = "Eine begründete und selbst geschriebene Antwort.";
    p.writingDone.push(key);
    expect(parseProgress(JSON.stringify(p))).toEqual(p);
    const parsed = parseProgress(
      JSON.stringify({
        activeLessonId: "bad",
        quizDone: [p.activeLessonId, p.activeLessonId, "bad"],
        writingDone: [key],
        drafts: { [key]: "short", bad: "wrong" },
      }),
    );
    expect(parsed.quizDone).toEqual([p.activeLessonId]);
    expect(parsed.writingDone).toEqual([]);
    expect(parsed.drafts).toEqual({ [key]: "short" });
    expect(
      parseProgress(JSON.stringify({ drafts: { [key]: "a".repeat(9000) } }))
        .drafts[key],
    ).toHaveLength(8000);
  });
  it("survives blocked storage and escapes entered text", () => {
    vi.stubGlobal("localStorage", {
      getItem() {
        throw Error("blocked");
      },
      setItem() {
        throw Error("blocked");
      },
    });
    try {
      expect(loadProgress()).toEqual(freshProgress());
      expect(saveProgress(freshProgress(), freshProgress())).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
    expect(esc('<img src=x onerror="x">')).toBe(
      "&lt;img src=x onerror=&quot;x&quot;&gt;",
    );
  });
  it("resolves every cited lesson and rejects unsafe or invalid links", () => {
    expect(ZAM_ACADEMY_APP_URL).toBe(
      "https://academy.zam-os.org/nt-mittelschule-5/",
    );
    for (const l of LESSONS)
      expect(parseTrainingDeepLink(`#lesson=${l.id}&level=2`)).toEqual({
        lessonId: l.id,
        level: 2,
      });
    expect(parseTrainingDeepLink("#lesson=%3Cscript%3E&level=3")).toEqual({});
    expect(
      parseTrainingDeepLink(
        "#lesson=nt5-trennverfahren&level=2",
        "?lesson=nt5-licht-und-schatten&level=1",
      ),
    ).toEqual({ lessonId: "nt5-trennverfahren", level: 2 });
  });
});

describe("ZAM cell and public contract", () => {
  it("contains 32 atoms and 64 cards synced with lessons and ULID contract", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(32);
    expect(contract).toHaveLength(32);

    const allIds = new Set<string>();
    const atomById = new Map<string, number>();

    cell.atoms.forEach((atom, idx) => {
      const lesson = LESSONS[idx];
      expect(atom.slug).toBe(lesson.id);
      expect(atom.id).toMatch(ULID_RE);
      expect(allIds.has(atom.id)).toBe(false);
      allIds.add(atom.id);
      atomById.set(atom.id, idx);
      expect(atom.source_link).toBe(
        `https://academy.zam-os.org/nt-mittelschule-5/#lesson=${lesson.id}`,
      );
      expect("replaces" in atom).toBe(false);
      expect(atom.practice_items).toHaveLength(2);
      expect(atom.curricula).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            provider: "lehrplanplus-bayern",
            school_type: "mittelschule",
            grade: 5,
            subject: "nt",
            topic_code: `lb${lesson.lb}`,
          }),
        ]),
      );

      for (const prereq of atom.prerequisites) {
        const reqIdx = atomById.get(prereq.atom_id);
        expect(reqIdx).toBeDefined();
        expect(reqIdx!).toBeLessThan(idx);
      }

      const [t1, t2] = atom.practice_items;
      expect("replaces" in t1).toBe(false);
      expect("replaces" in t2).toBe(false);
      expect(t1.id).toMatch(ULID_RE);
      expect(t2.id).toMatch(ULID_RE);
      expect(allIds.has(t1.id)).toBe(false);
      allIds.add(t1.id);
      expect(allIds.has(t2.id)).toBe(false);
      allIds.add(t2.id);

      expect(t1.tier).toBe("tier1_fast");
      expect(t1.question).toBe(lesson.quiz.question);
      expect(t1.concept).toBe(lesson.quiz.answer);
      expect(t1.fast_check?.options).toEqual([
        lesson.quiz.answer,
        lesson.quiz.wrong[0],
      ]);
      expect(t1.fast_check?.correct_index).toBe(0);

      expect(t2.tier).toBe("tier2_synthesis");
      expect(t2.question).not.toBe(t1.question);
      expect(t2.concept.length).toBeLessThan(190);
      expect(t2.sample_solution).toBe(t2.concept);
      expect(t2.concept).not.toMatch(/\d\.\d/);
      expect(t2.concept).not.toMatch(/(?<![A-Za-z0-9ÄÖÜäöüß])-\d/);

      expect(contract[idx]).toEqual({
        id: atom.id,
        slug: atom.slug,
        lesson: atom.source_link,
        items: [
          { id: t1.id, slug: t1.slug },
          { id: t2.id, slug: t2.slug },
        ],
      });
    });

    expect(allIds.size).toBe(96);
    const totalPrereqs = cell.atoms.reduce(
      (sum, a) => sum + a.prerequisites.length,
      0,
    );
    expect(totalPrereqs).toBeGreaterThanOrEqual(18);
  });

  it("builds the deep link of every lesson", () => {
    for (const l of LESSONS) expect(lessonLink(l.id)).toBe(`${ZAM_ACADEMY_APP_URL}#lesson=${l.id}`);
  });

  it("keeps replaces-de-by.json proposal-only without active overrides", () => {
    expect(replacesMapping.status).toBe("proposal-only");
    expect(replacesMapping.approved).toBeNull();
    expect(replacesMapping.rows).toEqual([]);
    expect("retired_items" in cell).toBe(false);
  });
});
