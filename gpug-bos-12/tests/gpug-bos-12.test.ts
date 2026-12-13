import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import { CORE_LESSONS, CURRICULUM_URL, LESSONS, SOURCES, STAGES, findLesson } from "../src/curriculum";
import { GLOSSARY } from "../src/curriculum/glossary";
import { completion, freshProgress, parseProgress, STORAGE_KEY, writingKey } from "../src/storage/progress";
import { hasVisual, renderHeroAtlas, renderVisual, VETO_CASES, vetoResult, visualKind } from "../src/visuals";
import { canAcceptSelfAssessment, canReviewDraft, checkWorkshop, esc, initialOrder, moveEntry, shuffle } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID, ZAM_CELL_TITLE } from "../src/zam/zam-link";

/** Public contract: every ZAM card cites one of these anchors. */
const expectedIds = [
  "textquellen-erschliessen",
  "bilder-plakate-statistiken",
  "karikaturen-deuten",
  "geschichtskarten-lesen",
  "film-und-tondokumente",
  "fachsprache-recherche",
  "reden-diskutieren",
  "regionalgeschichte-fragen",
  "epochengrenzen",
  "neue-epoche",
  "leitideen-usa",
  "marxismus-sowjetsystem",
  "bipolare-welt",
  "krisen-kalter-krieg",
  "entspannungspolitik",
  "ende-kalter-krieg",
  "doppelte-staatsgruendung",
  "marktwirtschaft-planwirtschaft",
  "politik-bundesrepublik-ddr",
  "alltag-gesellschaft-kultur",
  "deutsche-frage",
  "deutungen-west-ost",
  "friedliche-revolution-einheit",
  "deutschland-seit-1990",
  "ns-aufarbeitung-bundesrepublik",
  "ns-erinnerung-ddr",
  "erinnerung-gegenwart",
  "ddr-aufarbeitung",
  "revisionismus-pruefen",
  "diskurs-und-demokratie",
  "pluralismus",
  "soziale-ungleichheit",
  "geschlechterrollen",
  "migration-teilhabe",
  "lebensalter",
  "sozialisation-bildung",
  "medien",
  "kunst-kultur",
  "wirtschaft-arbeitswelt",
  "eu-entscheidungen",
  "un-sicherheitsrat",
  "ngos-humanitaere-hilfe",
  "klima-handeln"
];
const lessonsPerArea = [7, 3, 6, 8, 6, 6, 3, 4];

const ULID_CHARS = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function decodeUlidTime(id: string): number {
  return [...id.slice(0, 10)].reduce((value, char) => value * 32 + ULID_CHARS.indexOf(char), 0);
}

function lessonTexts(lesson: (typeof LESSONS)[number]): string[] {
  return [
    lesson.title,
    lesson.period,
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
    ...lesson.workshop.categories,
    ...lesson.workshop.entries.flatMap((entry) => [entry.text, entry.feedback]),
    ...(lesson.workshop.sourceExcerpts ?? []).flatMap((excerpt) => [excerpt.title, excerpt.text, excerpt.context]),
    ...Object.values(lesson.tasks).flatMap((task) => [task.prompt, ...task.hints, task.model, ...task.criteria]),
  ];
}

describe("curriculum and source integrity", () => {
  it("pins the lesson anchors, eight learning areas and three alternatives in area 7", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(expectedIds);
    expect(STAGES.map(({ lb, hours }) => ({ lb: String(lb), hours }))).toEqual(
      coverage.areas.filter(({ lb }) => !lb.includes(".")).map(({ lb, hours }) => ({ lb, hours })),
    );
    expect(STAGES.map(({ lb }) => LESSONS.filter((lesson) => lesson.lb === lb).length)).toEqual(lessonsPerArea);
    expect(CORE_LESSONS).toHaveLength(36);
    expect(LESSONS.filter(({ lb, optional }) => lb === 6 && optional)).toHaveLength(4);
    expect(LESSONS.filter(({ lb }) => lb === 7).map(({ module }) => module)).toEqual(["7.1", "7.2", "7.3"]);
    expect(coverage.areas.filter(({ lb }) => lb.startsWith("7.")).map(({ hours }) => hours)).toEqual([8, 8, 8]);
    expect(CURRICULUM_URL).toBe("https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/gpug-fosbos");
    expect(coverage.curriculum).toBe(CURRICULUM_URL);
  });

  it("maps all 35 expectations and every lesson with usable evidence", () => {
    expect(coverage.areas.map(({ lb }) => coverage.rows.filter((row) => row.lb === lb).length))
      .toEqual([7, 3, 3, 3, 4, 3, 0, 3, 3, 3, 3]);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(new Set(expectedIds));
    for (const row of coverage.rows) {
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.competence.length).toBeGreaterThan(35);
      expect(row.evidence.length).toBeGreaterThan(35);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        const lesson = findLesson(id)!;
        expect(lesson.module ?? String(lesson.lb)).toBe(row.lb);
      }
    }
    expect(coverage.curriculum_sha256).toMatch(/^[a-f0-9]{64}$/);
  });

  it("uses a unique local source registry for all lesson links and the cell", () => {
    const sourceIds = new Set(SOURCES.map(({ id }) => id));
    expect(sourceIds.size).toBe(SOURCES.length);
    expect(cell.sources[0]).toEqual({ uri: "https://academy.zam-os.org/gpug-bos-12/", label: ZAM_CELL_TITLE });
    expect(cell.sources.slice(1).map(({ uri, label }) => ({ uri, label })))
      .toEqual(SOURCES.map(({ url, label }) => ({ uri: url, label })));
    const used = new Set<string>();
    for (const lesson of LESSONS) {
      expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(2);
      expect(new Set(lesson.sourceIds).size).toBe(lesson.sourceIds.length);
      for (const id of lesson.sourceIds) {
        expect(sourceIds.has(id)).toBe(true);
        used.add(id);
      }
      for (const id of lesson.workshop.materials ?? []) expect(lesson.sourceIds).toContain(id);
      for (const excerpt of lesson.workshop.sourceExcerpts ?? []) expect(lesson.sourceIds).toContain(excerpt.sourceId);
    }
    expect(used.size).toBe(SOURCES.length);
    for (const { url } of SOURCES) expect(url).toMatch(/^https:\/\//);
  });

  it("links all reference terms to valid lesson anchors and covers every lesson", () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(50);
    expect(new Set(GLOSSARY.map(([label]) => label)).size).toBe(GLOSSARY.length);
    for (const [label, definition, id] of GLOSSARY) {
      expect(label).toBeTruthy();
      expect(definition.length).toBeGreaterThan(20);
      expect(findLesson(id)).toBeDefined();
    }
    expect(new Set(GLOSSARY.map(([, , id]) => id))).toEqual(new Set(expectedIds));
  });
});

describe("historical facts that reviews must not lose", () => {
  const text = (id: string) => lessonTexts(findLesson(id)!).join(" ");

  it("keeps the key dates of the double foundation and the unification", () => {
    expect(text("doppelte-staatsgruendung")).toContain("23. Mai 1949");
    expect(text("doppelte-staatsgruendung")).toContain("7. Oktober 1949");
    expect(text("doppelte-staatsgruendung")).toContain("20. Juni 1948");
    const unity = text("friedliche-revolution-einheit");
    for (const date of ["9. Oktober 1989", "9. November", "18. März 1990", "1. Juli 1990", "31. August 1990", "12. September 1990", "3. Oktober 1990"]) {
      expect(unity).toContain(date);
    }
    expect(unity).toContain("Artikel 23");
    expect(findLesson("friedliche-revolution-einheit")!.quiz.wrong.join(" ")).toContain("Artikel 146");
    // The accession used Article 23 as worded until 1990; today's Article 23 is the Europe article.
    expect(unity).toContain("damals geltende Fassung");
    expect(unity).toContain("Europa-Artikel");
    expect(findLesson("friedliche-revolution-einheit")!.sourceIds).toEqual(
      expect.arrayContaining(["einigvtr-art-1", "einigvtr-art-4", "gg-1949"]),
    );
    const gg23 = SOURCES.find(({ id }) => id === "gg-23")!;
    expect(gg23.label).toContain("nicht die Beitrittsgrundlage");
    // LeMO "Treuhand": companies with almost four million employees, mass unemployment.
    const treuhand = text("deutschland-seit-1990");
    expect(treuhand).toContain("fast vier Millionen Beschäftigten");
    expect(treuhand).not.toContain("Hunderttausende");
  });

  it("keeps the Cold War chronology consistent across lesson, visual and cards", () => {
    expect(text("leitideen-usa")).toContain("8. Januar 1918");
    expect(text("leitideen-usa")).toContain("12. März 1947");
    expect(text("entspannungspolitik")).toContain("1. August 1975");
    expect(text("ende-kalter-krieg")).toContain("1. Juli 1991");
    expect(text("marxismus-sowjetsystem")).toContain("7. November");
    const detente = renderVisual("entspannungspolitik");
    for (const year of ["1963", "1972", "1975", "1979", "1987"]) expect(detente).toContain(`<time>${year}</time>`);
  });

  it("states the SED and western readings of 17 June 1953 and the Wall side by side", () => {
    const visual = renderVisual("deutungen-west-ost");
    expect(visual.match(/class="visual-split-lane /g)).toHaveLength(2);
    expect(visual).toContain("„Faschistischer Putschversuch“");
    expect(visual).toContain("„Antifaschistischer Schutzwall“");
    expect(visual).toContain("„Republikflucht“");
    expect(text("deutungen-west-ost")).toContain("faschistischen Putschversuch");
  });

  it("describes the Helsinki commitments consistently in the lesson and recall card", () => {
    const lesson = findLesson("entspannungspolitik")!;
    const atom = cell.atoms.find(({ slug }) => slug === "gpug12-entspannungspolitik")!;
    const card = atom.practice_items.find(({ slug }) => slug.endsWith("-helsinki-kompromiss"))!;
    for (const explanation of [lesson.paragraphs[1], lesson.quiz.explanation, card.concept, card.sample_solution]) {
      expect(explanation).toContain("Unverletzlichkeit bestehender Grenzen");
      expect(explanation).toContain("Menschenrechte");
    }
    expect(lesson.paragraphs[1]).toContain("friedliche Änderung im gegenseitigen Einvernehmen");
  });

  it("names the criminal-law limit and the three test questions for revisionist theses", () => {
    const revision = text("revisionismus-pruefen");
    for (const term of ["Perspektivität", "Plausibilität", "Triftigkeit", "§ 130"]) expect(revision).toContain(term);
    expect(findLesson("revisionismus-pruefen")!.sourceIds).toContain("stgb-130");
  });

  it("anchors Bavarian regional examples in the lessons", () => {
    expect(text("regionalgeschichte-fragen")).toMatch(/Geretsried.*Waldkraiburg.*Traunreut.*Neutraubling.*Neugablonz/);
    expect(text("doppelte-staatsgruendung")).toContain("Bayerische Landtag");
    expect(text("deutsche-frage")).toContain("Bayerische Staatsregierung");
    expect(text("deutschland-seit-1990")).toContain("Mödlareuth");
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
      expect(work.categories.length).toBeGreaterThanOrEqual(2);
      for (const [category] of work.categories.entries()) {
        expect(work.entries.some((entry) => entry.target === category)).toBe(true);
      }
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
    expect(visual).toContain('role="group"');
    expect(visual).not.toMatch(/NaN|undefined/);
  });

  it("uses all visual grammars, including the West-East split", () => {
    expect(new Set(LESSONS.map((lesson) => visualKind(lesson.id))).size).toBe(8);
    expect(visualKind("textquellen-erschliessen")).toBe("flow");
    expect(visualKind("revisionismus-pruefen")).toBe("lens");
    expect(visualKind("doppelte-staatsgruendung")).toBe("chronicle");
    expect(visualKind("marktwirtschaft-planwirtschaft")).toBe("split");
    expect(visualKind("krisen-kalter-krieg")).toBe("route");
    const crises = renderVisual("krisen-kalter-krieg");
    expect(crises.match(/class="visual-route-lane"/g)).toHaveLength(3);
    for (const lane of ["Korea", "Kuba", "Vietnam"]) expect(crises).toContain(`<h3>${lane}</h3>`);
  });

  it("renders the hero as an accessible, progress-aware overview of all eight learning areas", () => {
    const stages = STAGES.map((stage, index) => ({
      lb: stage.lb,
      title: stage.shortTitle,
      subtitle: stage.subtitle,
      complete: index === 3 ? 2 : 0,
      total: lessonsPerArea[index],
    }));
    const empty = renderHeroAtlas(stages.map((stage) => ({ ...stage, complete: 0 })));
    expect(empty.match(/class="atlas-dot /g)).toHaveLength(43);
    expect(empty.match(/atlas-dot complete/g)).toBeNull();
    expect(empty.match(/class="atlas-lane"/g)).toHaveLength(8);
    const progressing = renderHeroAtlas(stages);
    expect(progressing.match(/atlas-dot complete/g)).toHaveLength(2);
    expect(progressing).toContain("2 / 43");
    expect(progressing).toContain("2 von 8 abgeschlossenen Lektionen");
    expect(progressing).toContain('data-lb="5"');
  });

  it.each(LESSONS)("$id meets learner-text and exercise standards", (lesson) => {
    expect(lesson.paragraphs).toHaveLength(3);
    expect(lesson.paragraphs.join(" ").length).toBeGreaterThan(700);
    expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
    expect(lesson.quiz.explanation.length).toBeGreaterThan(40);
    expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
    for (const task of Object.values(lesson.tasks)) {
      expect(task.hints).toHaveLength(2);
      expect(task.model.length).toBeGreaterThan(150);
      expect(task.criteria).toHaveLength(3);
    }
    for (const text of lessonTexts(lesson)) {
      expect(text).not.toMatch(/\d\.\d/);
      expect(text).not.toMatch(/(?<![A-Za-zÄÖÜäöüß])-\d/);
      expect(text).not.toMatch(/NaN|undefined|TODO|FIXME/);
      expect(text).not.toMatch(/"/);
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
  it("keeps local progress and drafts in the BOS 12 namespace", () => {
    const first = expectedIds[0];
    const draft = "Meine Antwort verbindet zwei Quellen mit einer klaren Deutung.";
    const key = writingKey(first, 1);
    expect(STORAGE_KEY).toBe("gpug_bos12_academy_progress_v1");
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
    expect(completion(loaded)).toEqual({ completed: 1, total: 36, percent: 3 });
  });

  it("resolves lesson links and Studio training deep links", () => {
    expect(parseTrainingDeepLink("#lesson=deutsche-frage&level=2")).toEqual({ lessonId: "deutsche-frage", level: 2 });
    expect(parseTrainingDeepLink("", "?lesson=neue-epoche&level=1")).toEqual({ lessonId: "neue-epoche", level: 1 });
    expect(parseTrainingDeepLink("#lesson=<invalid>&level=3")).toEqual({});
    expect(lessonLink("deutsche-frage")).toBe("https://academy.zam-os.org/gpug-bos-12/#lesson=deutsche-frage");
  });

  it("publishes 43 atoms and 129 unique cards with valid prerequisites", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.title).toBe(ZAM_CELL_TITLE);
    expect(cell.atoms).toHaveLength(43);
    const seen = new Set<string>();
    const slugs = new Set<string>();
    const preceding = new Set<string>();
    const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
    for (const [index, atom] of cell.atoms.entries()) {
      const lesson = LESSONS[index];
      const stage = coverage.areas.find((entry) => entry.lb === (lesson.module ?? String(lesson.lb)))!;
      expect(atom.id).toMatch(ulid);
      expect(atom.atom_uri).toBe(`urn:zam:atom:${atom.id}`);
      expect(decodeUlidTime(atom.id)).toBeGreaterThanOrEqual(Date.UTC(2026, 11, 1));
      expect(decodeUlidTime(atom.id)).toBeLessThanOrEqual(Date.now() + 86_400_000);
      expect(seen.has(atom.id)).toBe(false);
      expect(atom.slug).toBe(`gpug12-${lesson.id}`);
      expect(atom.title).toBe(lesson.title);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      for (const edge of atom.prerequisites) {
        expect(preceding.has(edge.atom_id)).toBe(true);
        expect(edge.rationale.length).toBeGreaterThan(35);
      }
      expect(atom.curricula).toEqual([
        { provider: "zam-academy", subject: "gpug-bos-12", topic_code: expect.any(String), topic_title: stage.title },
        {
          provider: "lehrplanplus-bayern",
          school_type: "bos",
          grade: 12,
          subject: "gpug-bos",
          topic_code: `lb${lesson.module ?? lesson.lb}`,
          topic_title: stage.title,
          exam_relevant: false,
        },
      ]);
      seen.add(atom.id);
      preceding.add(atom.id);
      expect(atom.practice_items.map((item) => item.tier)).toEqual(["tier1_fast", "tier1_fast", "tier2_synthesis"]);
      for (const item of atom.practice_items) {
        expect(item.id).toMatch(ulid);
        expect(seen.has(item.id)).toBe(false);
        expect(slugs.has(item.slug)).toBe(false);
        expect(item.slug.startsWith(`${atom.slug}-`)).toBe(true);
        expect(item.source_link).toBe(atom.source_link);
        expect(item.question.length).toBeGreaterThan(15);
        expect(item.concept.length).toBeGreaterThan(5);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.options[0]).toBe(item.concept);
          expect(item.fast_check?.options[1]).not.toBe(item.concept);
          expect(item.fast_check?.correct_index).toBe(0);
        } else {
          expect(item.sample_solution?.length).toBeGreaterThan(100);
        }
        for (const text of [item.question, item.concept, item.sample_solution ?? "", ...(item.fast_check?.options ?? [])]) {
          expect(text).not.toMatch(/\d\.\d/);
          expect(text).not.toMatch(/"/);
        }
        seen.add(item.id);
        slugs.add(item.slug);
      }
    }
    expect(seen.size).toBe(43 + 129);
    expect(cell).not.toHaveProperty("replaces");
    expect(cell).not.toHaveProperty("retired_items");
  });

  it("publishes version 0.0 without transfers from other school types", () => {
    expect(publication).toEqual({ schema: 1, status: "ready", version: "0.0" });
    for (const atom of cell.atoms) {
      for (const item of atom.practice_items) expect(item).not.toHaveProperty("replaces");
    }
  });

  it("distinguishes all three Security Council scenarios and starts with no selection", () => {
    expect(VETO_CASES.map(vetoResult).map((text) => text.split(":")[0])).toEqual([
      "Angenommen", "Blockiert", "Abgelehnt",
    ]);
    expect(renderVisual("un-sicherheitsrat")).toContain('value="-1" selected');
    expect(renderVisual("un-sicherheitsrat", 1)).toContain("Blockiert:");
  });
});
