import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import publication from "../publication.json";
import { CURRICULUM_URL, LESSONS, SOURCES, STAGES, findLesson } from "../src/curriculum";
import { GLOSSARY } from "../src/curriculum/glossary";
import { completion, freshProgress, parseProgress, STORAGE_KEY, writingKey } from "../src/storage/progress";
import { hasVisual, renderHeroAtlas, renderVisual, visualKind } from "../src/visuals";
import { canAcceptSelfAssessment, canReviewDraft, checkWorkshop, esc, initialOrder, moveEntry, shuffle } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const expectedIds = [
  "erinnern-und-orientieren",
  "digitale-geschichtsnarrationen",
  "mittelalter-im-heute",
  "koloniale-erinnerung",
  "holocaust-erinnern",
  "holocaustleugnung",
  "ddr-zeitzeugnisse",
  "individuelles-kollektives-gedaechtnis",
  "grunddaten-erinnern",
  "migration-grundlagen",
  "migration-glaubensflucht",
  "bayern-19-jahrhundert",
  "biografien-gewaltmigration",
  "integration-nach-1945",
  "migrationsdaten-begriffe",
];

const ULID_CHARS = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function decodeUlidTime(id: string): number {
  return [...id.slice(0, 10)].reduce(
    (value, char) => value * 32 + ULID_CHARS.indexOf(char),
    0,
  );
}

describe("curriculum and source integrity", () => {
  it("pins all lesson anchors and the two official learning areas", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(expectedIds);
    expect(STAGES.map(({ lb, hours }) => ({ lb, hours }))).toEqual(coverage.areas);
    expect(STAGES.map(({ lb }) => LESSONS.filter((lesson) => lesson.lb === lb).length)).toEqual([9, 6]);
    expect(CURRICULUM_URL).toBe("https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/geschichte");
  });

  it("maps all 15 verbatim expectations and every lesson to usable evidence", () => {
    expect(coverage.rows.filter((row) => row.lb === 1)).toHaveLength(9);
    expect(coverage.rows.filter((row) => row.lb === 2)).toHaveLength(6);
    expect(coverage.rows.filter((row) => row.status === "supported")).toHaveLength(3);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(new Set(expectedIds));
    for (const row of coverage.rows) {
      expect(row.competence.length).toBeGreaterThan(35);
      expect(row.evidence.length).toBeGreaterThan(35);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) expect(findLesson(id)?.lb).toBe(row.lb);
    }
    expect(coverage.curriculum_sha256).toMatch(/^[a-f0-9]{64}$/);
  });

  it("uses a unique local source registry for all lesson links and the cell", () => {
    const sourceIds = new Set(SOURCES.map(({ id }) => id));
    expect(sourceIds.size).toBe(SOURCES.length);
    expect(cell.sources.slice(1).map(({ uri, label }) => ({ uri, label })))
      .toEqual(SOURCES.map(({ url, label }) => ({ uri: url, label })));
    const used = new Set<string>();
    for (const lesson of LESSONS) {
      expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(2);
      for (const id of lesson.sourceIds) {
        expect(sourceIds.has(id)).toBe(true);
        used.add(id);
      }
      for (const id of lesson.workshop.materials ?? []) expect(lesson.sourceIds).toContain(id);
      for (const excerpt of lesson.workshop.sourceExcerpts ?? []) expect(lesson.sourceIds).toContain(excerpt.sourceId);
    }
    expect(used.size).toBe(SOURCES.length);
  });

  it("links all reference terms to valid public lesson anchors", () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(30);
    for (const [label, definition, id] of GLOSSARY) {
      expect(label).toBeTruthy();
      expect(definition).toBeTruthy();
      expect(findLesson(id)).toBeDefined();
    }
    for (const term of [
      "König und Kaiser",
      "Adel, Bürger und Stände",
      "Ghetto",
      "Vertrag von Versailles",
      "Mauerbau",
      "„Volksgemeinschaft“",
    ]) {
      expect(GLOSSARY.some(([label]) => label === term)).toBe(true);
    }
  });
});

describe("workshops, lesson depth and writing", () => {
  it.each(LESSONS)("$id starts unsolved, has a reachable solution, and renders a visual", (lesson) => {
    const work = lesson.workshop;
    const start = work.kind === "timeline" ? initialOrder(work, lesson.id) : work.entries.map(() => -1);
    expect(work.entries.length).toBeGreaterThanOrEqual(4);
    expect(checkWorkshop(work, start).every(Boolean)).toBe(false);
    expect(checkWorkshop(work, [])).toEqual(work.entries.map(() => false));
    if (work.kind === "timeline") {
      let state = start;
      for (let target = 0; target < state.length; target++) {
        while (state.indexOf(target) > target) state = moveEntry(state, state.indexOf(target), -1);
      }
      expect(checkWorkshop(work, state).every(Boolean)).toBe(true);
    } else {
      for (const entry of work.entries) {
        expect(work.categories[entry.target]).toBeTruthy();
        expect(entry.feedback.length).toBeGreaterThan(20);
      }
      expect(checkWorkshop(work, work.entries.map((entry) => entry.target)).every(Boolean)).toBe(true);
    }
    expect(hasVisual(lesson.id)).toBe(true);
    const visual = renderVisual(lesson.id);
    expect(visual).toContain("history-visual");
    expect(visual).toContain(`visual-${visualKind(lesson.id)}`);
    expect(visual).toContain("aria-labelledby=");
    expect(visual).toContain("role=\"group\"");
    expect(visual).not.toMatch(/NaN|undefined/);
  });

  it("uses several visual grammars for genuinely different historical questions", () => {
    expect(new Set(LESSONS.map((lesson) => visualKind(lesson.id))).size).toBeGreaterThanOrEqual(7);
    expect(visualKind("erinnern-und-orientieren")).toBe("flow");
    expect(visualKind("digitale-geschichtsnarrationen")).toBe("lens");
    expect(visualKind("grunddaten-erinnern")).toBe("chronicle");
    expect(visualKind("migration-glaubensflucht")).toBe("route");
  });

  it("keeps route, chronology, and perspective visuals faithful to the lesson", () => {
    const migration = renderVisual("migration-glaubensflucht");
    expect(migration.match(/class="visual-route-lane"/g)).toHaveLength(2);
    expect(migration.match(/class="visual-route-board" role="list"/g)).toHaveLength(2);
    expect(migration).toContain("Hugenotten");
    expect(migration).toContain("Salzburger Exulanten");

    const chronology = renderVisual("migrationsdaten-begriffe");
    for (const date of ["ab 1945", "1946", "1955", "1990"]) {
      expect(chronology).toContain(`<time>${date}</time>`);
    }

    const dates = renderVisual("grunddaten-erinnern");
    for (const question of ["Datum", "Akteure", "Folge", "Erinnerung"]) {
      expect(dates).toContain(`<strong>${question}</strong>`);
    }
    for (const date of ["1914–1918", "1933", "1945", "1972", "1989", "1990"]) {
      expect(dates).toContain(`<time>${date}</time>`);
    }

    const colonial = renderVisual("koloniale-erinnerung");
    expect(colonial).toContain("Kolonialherrschaft");
    expect(colonial).toContain("1884–1919");
    expect(colonial).toContain("Völkermord");
    expect(colonial).toContain("1904–1908");
    expect(renderVisual("ddr-zeitzeugnisse")).toContain("Vier Perspektiven auf Leipzig 1989");
  });

  it("renders the hero as an accessible, progress-aware overview of both learning areas", () => {
    const empty = renderHeroAtlas(0, 0);
    const progressing = renderHeroAtlas(9, 2);
    expect(empty.match(/class="atlas-dot /g)).toHaveLength(15);
    expect(empty.match(/atlas-dot complete/g)).toBeNull();
    expect(progressing.match(/atlas-dot complete/g)).toHaveLength(11);
    expect(progressing).toContain("11 / 15");
    expect(progressing).toContain("9 von 9 abgeschlossenen Lektionen");
    expect(progressing).toContain("2 von 6 abgeschlossenen Lektionen");

    const derived = renderHeroAtlas(1, 1, 3, 2);
    expect(derived.match(/class="atlas-dot /g)).toHaveLength(5);
    expect(derived).toContain("2 / 5");
    expect(derived).toContain("1 von 3 abgeschlossenen Lektionen");
    expect(derived).toContain("1 von 2 abgeschlossenen Lektionen");
  });

  it.each(LESSONS)("$id meets learner-text and exercise standards", (lesson) => {
    expect(lesson.paragraphs).toHaveLength(3);
    expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(500);
    expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
    expect(lesson.quiz.explanation).toBeTruthy();
    expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
    for (const task of Object.values(lesson.tasks)) {
      expect(task.hints).toHaveLength(2);
      expect(task.model.length).toBeGreaterThan(70);
      expect(task.criteria).toHaveLength(3);
    }
    for (const text of [
      lesson.title,
      lesson.intro,
      ...lesson.paragraphs,
      lesson.takeaway,
      lesson.quiz.question,
      lesson.quiz.answer,
      ...lesson.quiz.wrong,
      lesson.quiz.explanation,
      lesson.workshop.title,
      lesson.workshop.instruction,
      lesson.workshop.conclusion,
      ...lesson.workshop.entries.flatMap((entry) => [entry.text, entry.feedback]),
      ...Object.values(lesson.tasks).flatMap((task) => [task.prompt, ...task.hints, task.model, ...task.criteria]),
    ]) {
      expect(text).not.toMatch(/\d\.\d/);
      expect(text).not.toMatch(/(?<![A-Za-zÄÖÜäöüß])-\d/);
      expect(text).not.toMatch(/NaN|undefined|TODO|FIXME/);
    }
  });

  it("guards deterministic ordering and writing self-assessment boundaries", () => {
    expect(shuffle([0, 1, 2, 3], "demo")).toEqual(shuffle([0, 1, 2, 3], "demo"));
    expect(moveEntry([0, 1, 2], 0, -1)).toEqual([0, 1, 2]);
    expect(moveEntry([0, 1, 2], 1, -1)).toEqual([1, 0, 2]);
    expect(esc('<p>"Text" & mehr</p>')).toBe("&lt;p&gt;&quot;Text&quot; &amp; mehr&lt;/p&gt;");
    expect(canReviewDraft("         ")).toBe(false);
    expect(canAcceptSelfAssessment("Ausführliche Antwort.", [true, false, true])).toBe(false);
    expect(canAcceptSelfAssessment("Ausführliche Antwort.", [true, true, true])).toBe(true);
  });
});

describe("progress and publication contract", () => {
  it("keeps local progress and drafts in the Grade 11 namespace", () => {
    const first = expectedIds[0];
    const draft = "Meine Antwort verbindet zwei Quellen mit einer klaren Deutung.";
    const key = writingKey(first, 1);
    expect(STORAGE_KEY).toBe("geschichte_gym11_academy_progress_v1");
    expect(parseProgress("{bad")).toEqual(freshProgress());
    const loaded = parseProgress(JSON.stringify({
      quizDone: [first, first, "other"],
      workshopDone: [first],
      writingDone: [key],
      drafts: { [key]: draft, "other:1": "text" },
    }));
    expect(loaded.quizDone).toEqual([first]);
    expect(loaded.drafts).toEqual({ [key]: draft });
    expect(loaded.writingDone).toEqual([key]);
    expect(completion(loaded).completed).toBe(1);
  });

  it("resolves lesson links and Studio training deep links", () => {
    expect(parseTrainingDeepLink("#lesson=ddr-zeitzeugnisse&level=2")).toEqual({
      lessonId: "ddr-zeitzeugnisse",
      level: 2,
    });
    expect(parseTrainingDeepLink("", "?lesson=migration-grundlagen&level=1")).toEqual({
      lessonId: "migration-grundlagen",
      level: 1,
    });
    expect(parseTrainingDeepLink("#lesson=<invalid>&level=3")).toEqual({});
    expect(lessonLink("ddr-zeitzeugnisse")).toBe(
      "https://academy.zam-os.org/geschichte-gymnasium-11/#lesson=ddr-zeitzeugnisse",
    );
  });

  it("publishes 15 atoms and 45 unique cards with valid prerequisites", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms).toHaveLength(15);
    const seen = new Set<string>();
    const preceding = new Set<string>();
    const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
    for (const [index, atom] of cell.atoms.entries()) {
      const lesson = LESSONS[index];
      expect(atom.id).toMatch(ulid);
      expect(decodeUlidTime(atom.id)).toBeGreaterThanOrEqual(Date.UTC(2020, 0, 1));
      expect(decodeUlidTime(atom.id)).toBeLessThanOrEqual(Date.now() + 86_400_000);
      expect(seen.has(atom.id)).toBe(false);
      expect(atom.title).toBe(lesson.title);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      for (const edge of atom.prerequisites) {
        expect(preceding.has(edge.atom_id)).toBe(true);
        expect(edge.rationale).not.toBe(
          "Die frühere Lektion erklärt einen Begriff oder einen historischen Zusammenhang für diese Lektion.",
        );
        expect(edge.rationale.length).toBeGreaterThan(35);
      }
      expect(atom.curricula).toContainEqual(expect.objectContaining({
        provider: "lehrplanplus-bayern",
        grade: 11,
        topic_code: `lb${lesson.lb}`,
      }));
      seen.add(atom.id);
      preceding.add(atom.id);
      expect(atom.practice_items.map((item) => item.tier)).toEqual([
        "tier1_fast",
        "tier1_fast",
        "tier2_synthesis",
      ]);
      for (const item of atom.practice_items) {
        expect(item.id).toMatch(ulid);
        expect(decodeUlidTime(item.id)).toBeGreaterThanOrEqual(Date.UTC(2020, 0, 1));
        expect(decodeUlidTime(item.id)).toBeLessThanOrEqual(Date.now() + 86_400_000);
        expect(seen.has(item.id)).toBe(false);
        expect(item.source_link).toBe(atom.source_link);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.options[0]).toBe(item.concept);
          expect(item.fast_check?.correct_index).toBe(0);
        } else {
          expect(item.sample_solution).toBeTruthy();
        }
        seen.add(item.id);
      }
    }
    expect(seen.size).toBe(60);
    expect(cell).not.toHaveProperty("replaces");
    expect(cell).not.toHaveProperty("retired_items");
  });

  it("keeps the mapping proposal empty and the major version unapproved", () => {
    expect(mapping.status).toBe("proposal-only");
    expect(mapping.approved).toBeNull();
    expect(mapping.rows).toEqual([]);
    expect(publication).toEqual({ schema: 1, status: "ready", version: "0.1" });
    expect(cell.atoms.flatMap((atom) => atom.practice_items).every((item) => !("replaces" in item))).toBe(true);
  });
});
