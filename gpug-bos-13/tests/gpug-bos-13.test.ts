import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import publication from "../publication.json";
import { CORE_LESSONS, CURRICULUM_URL, LESSONS, SOURCES, STAGES, findLesson } from "../src/curriculum";
import { GLOSSARY } from "../src/curriculum/glossary";
import {
  completion,
  freshProgress,
  parseProgress,
  STORAGE_KEY,
  writingKey,
} from "../src/storage/progress";
import {
  hasVisual,
  OSLO_ISSUES,
  osloCorridorWidth,
  POLIS_DATA,
  renderHeroAtlas,
  renderVisual,
  scaleDistortionMetrics,
  stageIconSvg,
  visualKind,
} from "../src/visuals";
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
  lessonLink,
  parseTrainingDeepLink,
  ZAM_CELL_ID,
  ZAM_CELL_TITLE,
} from "../src/zam/zam-link";

/** Public contract: every ZAM card cites one of these anchors. */
const expectedIds = [
  "wissenschaftstexte-quellen",
  "visuelle-quellen-analysieren",
  "karikaturen-argumentation",
  "thematische-karten-thesen",
  "medienkritik-nachrichten",
  "politische-reden-diskussion",
  "attische-polis-demokratie",
  "isonomie-und-erbe-griechenlands",
  "rom-republik-prinzipat",
  "rom-gesellschaft-pax-romana",
  "mittelalter-reiche-kirche",
  "mittelalter-alltag-stadt-kultur",
  "renaissance-reformation-frieden",
  "europa-und-die-welt-fruehe-neuzeit",
  "aufklaerung-franzoesische-revolution",
  "napoleon-und-montgelas-bayern",
  "neunzehntes-jahrhundert-herrschaft",
  "neunzehntes-jahrhundert-wandel-kultur",
  "laengsschnitt-herrschaft",
  "laengsschnitt-individuum-gesellschaft",
  "laengsschnitt-kultur",
  "nahost-wurzeln-weichenstellungen",
  "nahost-staatsgruendung-kriege",
  "nahost-narrative-lebensbedingungen",
  "nahost-internationale-dimension",
  "nahost-friedensprozess-radikalisierung",
  "weltregionen-analysekompass",
  "weltregion-nordamerika",
  "weltregion-lateinamerika",
  "weltregion-osteuropa",
  "weltregion-arabische-welt",
  "weltregion-afrika",
  "weltregion-asien-pazifik",
];

const lessonsPerStage = [6, 15, 5, 7];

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
    ...(lesson.workshop.sourceExcerpts ?? []).flatMap((excerpt) => [
      excerpt.title,
      excerpt.text,
      excerpt.context,
    ]),
    ...Object.values(lesson.tasks).flatMap((task) => [
      task.prompt,
      ...task.hints,
      task.model,
      ...task.criteria,
    ]),
  ];
}

describe("curriculum and source integrity", () => {
  it("pins all 33 lesson anchors, 4 stages, all 7 epoch modules and all 6 world regions", () => {
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(expectedIds);
    expect(STAGES.map(({ id }) => LESSONS.filter((lesson) => lesson.stage === id).length)).toEqual(
      lessonsPerStage,
    );
    expect(CORE_LESSONS).toHaveLength(12);
    expect(LESSONS.filter((lesson) => lesson.stage === "2" && lesson.optional)).toHaveLength(15);
    expect(
      new Set(LESSONS.filter((lesson) => lesson.stage === "2").map((lesson) => lesson.lb)),
    ).toEqual(new Set(["2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7"]));
    expect(LESSONS.filter((lesson) => lesson.stage === "3.2" && lesson.optional)).toHaveLength(6);
    expect(CURRICULUM_URL).toBe("https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/gpug-fosbos");
    expect(coverage.curriculum).toBe(CURRICULUM_URL);
  });

  it("maps all 40 verbatim competence expectations and covers every lesson", () => {
    expect(coverage.rows).toHaveLength(40);
    expect(coverage.areas.map(({ lb }) => coverage.rows.filter((row) => row.lb === lb).length)).toEqual([
      6, 0, 3, 4, 4, 3, 4, 3, 3, 0, 5, 5,
    ]);
    expect(new Set(coverage.rows.flatMap((row) => row.lessons))).toEqual(new Set(expectedIds));
    for (const row of coverage.rows) {
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.competence.length).toBeGreaterThan(35);
      expect(row.evidence.length).toBeGreaterThan(35);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        const lesson = findLesson(id)!;
        expect(lesson.lb).toBe(row.lb);
      }
    }
    expect(coverage.curriculum_sha256).toMatch(/^[a-f0-9]{64}$/);
  });

  it("uses a unique verified source registry across lessons and cell", () => {
    const sourceIds = new Set(SOURCES.map(({ id }) => id));
    expect(sourceIds.size).toBe(SOURCES.length);
    expect(cell.sources[0]).toEqual({
      uri: "https://academy.zam-os.org/gpug-bos-13/",
      label: ZAM_CELL_TITLE,
    });
    expect(cell.sources.slice(1).map(({ uri, label }) => ({ uri, label }))).toEqual(
      SOURCES.map(({ url, label }) => ({ uri: url, label })),
    );
    const used = new Set<string>();
    for (const lesson of LESSONS) {
      expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(2);
      expect(new Set(lesson.sourceIds).size).toBe(lesson.sourceIds.length);
      for (const id of lesson.sourceIds) {
        expect(sourceIds.has(id)).toBe(true);
        used.add(id);
      }
      for (const id of lesson.workshop.materials ?? []) expect(lesson.sourceIds).toContain(id);
      for (const excerpt of lesson.workshop.sourceExcerpts ?? []) {
        expect(sourceIds.has(excerpt.sourceId)).toBe(true);
        used.add(excerpt.sourceId);
      }
    }
    expect(used.size).toBe(SOURCES.length);
    for (const { url } of SOURCES) expect(url).toMatch(/^https:\/\//);
  });

  it("links all glossary terms to valid lesson anchors and covers all 33 lessons", () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(55);
    expect(new Set(GLOSSARY.map(([label]) => label)).size).toBe(GLOSSARY.length);
    for (const [label, definition, id] of GLOSSARY) {
      expect(label).toBeTruthy();
      expect(definition.length).toBeGreaterThan(20);
      expect(findLesson(id)).toBeDefined();
    }
    expect(new Set(GLOSSARY.map(([, , id]) => id))).toEqual(new Set(expectedIds));
  });
});

describe("historical accuracy anchors", () => {
  const text = (id: string) => lessonTexts(findLesson(id)!).join(" ");

  it("preserves key dates and constitutional concepts across epochs", () => {
    expect(text("attische-polis-demokratie")).toContain("594 v. Chr.");
    expect(text("attische-polis-demokratie")).toContain("508/07 v. Chr.");
    expect(text("rom-republik-prinzipat")).toContain("27 v. Chr.");
    expect(text("mittelalter-reiche-kirche")).toContain("1122");
    expect(text("mittelalter-reiche-kirche")).toContain("1356");
    expect(text("renaissance-reformation-frieden")).toContain("1648");
    expect(text("aufklaerung-franzoesische-revolution")).toContain("1789");
    expect(text("napoleon-und-montgelas-bayern")).toContain("1803");
    expect(text("napoleon-und-montgelas-bayern")).toContain("1806");
    expect(text("napoleon-und-montgelas-bayern")).toContain("1808");
    expect(text("napoleon-und-montgelas-bayern")).toContain("1818");
    expect(text("napoleon-und-montgelas-bayern")).toContain("Westphalen (1807)");
    expect(text("neunzehntes-jahrhundert-herrschaft")).toContain("1848/49");
    expect(text("neunzehntes-jahrhundert-herrschaft")).toContain("Karlsbader Beschlüsse (1819)");
    expect(text("nahost-narrative-lebensbedingungen")).not.toContain("rund ein Fünftel");
    const glossaryMap = new Map(GLOSSARY.map(([term, def]) => [term, def]));
    expect(glossaryMap.get("Investiturstreit")).toContain("Heinrich V.");
    expect(glossaryMap.get("Investiturstreit")).toContain("Calixtus II.");
    expect(glossaryMap.get("Säkularisation und Mediatisierung (1803)")).toContain("der meisten freien Reichsstädte");
    expect(glossaryMap.get("Sechstagekrieg (Juni 1967)")).toContain("1979 an Ägypten zurückgegeben");
  });

  it("preserves key Middle East milestones and balanced multiperspectivity", () => {
    expect(text("nahost-wurzeln-weichenstellungen")).toContain("1916");
    expect(text("nahost-wurzeln-weichenstellungen")).toContain("2. November 1917");
    expect(text("nahost-staatsgruendung-kriege")).toContain("14. Mai 1948");
    expect(text("nahost-staatsgruendung-kriege")).toContain("1967");
    expect(text("nahost-staatsgruendung-kriege")).toContain("1978");
    expect(text("nahost-narrative-lebensbedingungen")).toContain("Unabhängigkeitskrieg");
    expect(text("nahost-narrative-lebensbedingungen")).toContain("Nakba");
    expect(text("nahost-friedensprozess-radikalisierung")).toContain("Oslo");
    expect(text("nahost-friedensprozess-radikalisierung")).toContain("7. Oktober 2023");
  });
});

describe("interactive SVG visuals, live models, workshops and text quality", () => {
  it.each(LESSONS)("$id starts unsolved, has a reachable solution, and renders an interactive inline SVG", (lesson) => {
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
    const visual = renderVisual(lesson.id, 0);
    expect(visual).toContain('<svg class="lesson-svg"');
    expect(visual).toContain(`visual-${visualKind(lesson.id)}`);
    expect(visual).toContain('data-part="0"');
    expect(visual).toContain('data-part="3"');
    expect(visual).toContain('class="svg-detail"');
    expect(visual).not.toMatch(/NaN|undefined/);
  });

  it("uses all five inline SVG diagram grammars and renders inline SVG stage icons and hero", () => {
    expect(new Set(LESSONS.map((lesson) => visualKind(lesson.id))).size).toBe(5);
    for (const stage of STAGES) {
      expect(stageIconSvg(stage.id)).toContain("<svg ");
    }
    const hero = renderHeroAtlas(
      STAGES.map((stage, i) => ({
        id: stage.id,
        title: stage.shortTitle,
        subtitle: stage.subtitle,
        complete: i === 0 ? 2 : 0,
        total: lessonsPerStage[i],
      })),
    );
    expect(hero).toContain('<svg class="hero-svg"');
    expect(hero).toContain("2 / 33");
    expect(hero).toContain('data-lb="3.1"');
  });

  it("verifies all three live interactive SVG models across their input states", () => {
    // 1. Scale distortion model (0..45 %)
    const fair = scaleDistortionMetrics(0);
    const extreme = scaleDistortionMetrics(45);
    expect(fair.visualRatio).toBeCloseTo(52 / 48, 5);
    expect(extreme.visualRatio).toBeCloseTo(7 / 3, 5);
    for (let b = 0; b <= 45; b += 5) {
      const m = scaleDistortionMetrics(b);
      expect(Number.isFinite(m.visualRatio)).toBe(true);
      expect(m.heightB).toBeGreaterThan(m.heightA);
    }
    expect(renderVisual("visuelle-quellen-analysieren", 0, { scaleBaseline: 45, polisMode: "athen", osloIssue: -1, osloEscalation: false }))
      .toContain("2,33 : 1");

    // 2. Polis vs. Basic Law participation model (no unattributed current percentages on GG)
    expect(POLIS_DATA.athen.segments.reduce((s, x) => s + x.share, 0)).toBe(100);
    expect(POLIS_DATA.gg.rules).toHaveLength(2);
    const ggHtml = renderVisual("isonomie-und-erbe-griechenlands", 0, {
      scaleBaseline: 0,
      polisMode: "gg",
      osloIssue: -1,
      osloEscalation: false,
    });
    expect(ggHtml).toContain("Art. 38 GG");
    expect(ggHtml).not.toMatch(/72 %|28 %/);

    // 3. Oslo core issues & escalation model
    expect(OSLO_ISSUES).toHaveLength(4);
    expect(osloCorridorWidth(-1, false)).toBe(0);
    expect(osloCorridorWidth(0, false)).toBeGreaterThan(osloCorridorWidth(0, true));
    expect(renderVisual("nahost-friedensprozess-radikalisierung", 0, { scaleBaseline: 0, polisMode: "athen", osloIssue: 1, osloEscalation: true }))
      .toContain("Ost-Jerusalem");
  });

  it.each(LESSONS)("$id meets German learner-text and two-level writing standards", (lesson) => {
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
      // Allow curriculum references like "Lernbereich 3.2" only outside numbers; check no decimal point numbers
      const stripped = text.replace(/Lernbereich 3\.2/g, "");
      expect(stripped).not.toMatch(/\d\.\d/);
      expect(text).not.toMatch(/(?<![A-Za-zÄÖÜäöüß])-\d/);
      expect(text).not.toMatch(/NaN|undefined|TODO|FIXME/);
      expect(text).not.toMatch(/"/);
    }
  });

  it("guards deterministic workshop ordering and self-assessment boundaries", () => {
    expect(shuffle([0, 1, 2, 3], "demo")).toEqual(shuffle([0, 1, 2, 3], "demo"));
    expect(moveEntry([0, 1, 2], 0, -1)).toEqual([0, 1, 2]);
    expect(moveEntry([0, 1, 2], 1, -1)).toEqual([1, 0, 2]);
    expect(esc('<p>"Text" & mehr</p>')).toBe("&lt;p&gt;&quot;Text&quot; &amp; mehr&lt;/p&gt;");
    expect(canReviewDraft("         ")).toBe(false);
    expect(canAcceptSelfAssessment("Ausführliche Antwort.", [true, false, true])).toBe(false);
    expect(canAcceptSelfAssessment("Ausführliche Antwort.", [true, true, true])).toBe(true);
  });
});

describe("progress, deep links and ZAM cell publication contract", () => {
  it("keeps local progress in the BOS 13 namespace and requires LB 2 + LB 3.2 choices for 100 %", () => {
    const first = expectedIds[0];
    const draft = "Meine Antwort verbindet Quelle und historischen Kontext schlüssig.";
    const done = (ids: string[]) =>
      parseProgress(
        JSON.stringify({
          quizDone: ids,
          workshopDone: ids,
          writingDone: ids.map((id) => writingKey(id, 1)),
          drafts: Object.fromEntries(ids.map((id) => [writingKey(id, 1), draft])),
        }),
      );
    expect(STORAGE_KEY).toBe("gpug_bos13_academy_progress_v1");
    expect(parseProgress("{bad")).toEqual(freshProgress());

    // 12 core lessons alone must stay below 100 % until one LB 2 module and one LB 3.2 region are done.
    const coreIds = CORE_LESSONS.map((lesson) => lesson.id);
    const onlyCore = completion(done(coreIds));
    expect(onlyCore).toEqual({
      completed: 12,
      total: 12,
      requiredCompleted: 12,
      requiredTotal: 14,
      lb2ModuleDone: false,
      lb32RegionDone: false,
      optionalCompleted: 0,
      percent: 86,
    });

    // Only one of the two lessons in Module 2.1 does not complete the LB 2 module yet.
    const halfLb2 = completion(done([...coreIds, "attische-polis-demokratie"]));
    expect(halfLb2.lb2ModuleDone).toBe(false);
    expect(halfLb2.percent).toBe(86);

    // Completing both lessons of Module 2.1 plus one LB 3.2 world region reaches 100 %.
    const fullWith21 = completion(
      done([
        ...coreIds,
        "attische-polis-demokratie",
        "isonomie-und-erbe-griechenlands",
        "weltregion-afrika",
      ]),
    );
    expect(fullWith21).toEqual({
      completed: 12,
      total: 12,
      requiredCompleted: 14,
      requiredTotal: 14,
      lb2ModuleDone: true,
      lb32RegionDone: true,
      optionalCompleted: 3,
      percent: 100,
    });

    // One longitudinal lesson in Module 2.7 satisfies LB 2 per curriculum wording.
    const fullWith27 = completion(
      done([...coreIds, "laengsschnitt-herrschaft", "weltregion-osteuropa"]),
    );
    expect(fullWith27.lb2ModuleDone).toBe(true);
    expect(fullWith27.lb32RegionDone).toBe(true);
    expect(fullWith27.percent).toBe(100);

    // Single lesson check
    expect(completion(done([first])).completed).toBe(1);
  });

  it("resolves lesson links and deep links", () => {
    expect(parseTrainingDeepLink("#lesson=nahost-staatsgruendung-kriege&level=2")).toEqual({
      lessonId: "nahost-staatsgruendung-kriege",
      level: 2,
    });
    expect(parseTrainingDeepLink("", "?lesson=weltregion-afrika&level=1")).toEqual({
      lessonId: "weltregion-afrika",
      level: 1,
    });
    expect(parseTrainingDeepLink("#lesson=<invalid>&level=3")).toEqual({});
    expect(lessonLink("nahost-staatsgruendung-kriege")).toBe(
      "https://academy.zam-os.org/gpug-bos-13/#lesson=nahost-staatsgruendung-kriege",
    );
  });

  it("publishes 33 atoms and 99 unique cards with real ULIDs, valid prerequisites and no transfers", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.title).toBe(ZAM_CELL_TITLE);
    expect(cell.atoms).toHaveLength(33);
    const seen = new Set<string>();
    const slugs = new Set<string>();
    const preceding = new Set<string>();
    const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
    for (const [index, atom] of cell.atoms.entries()) {
      const lesson = LESSONS[index];
      const stage = coverage.areas.find((entry) => entry.lb === lesson.lb)!;
      expect(atom.id).toMatch(ulid);
      expect(atom.atom_uri).toBe(`urn:zam:atom:${atom.id}`);
      expect(decodeUlidTime(atom.id)).toBeGreaterThanOrEqual(Date.UTC(2026, 11, 1));
      expect(decodeUlidTime(atom.id)).toBeLessThanOrEqual(Date.now() + 86_400_000);
      expect(seen.has(atom.id)).toBe(false);
      expect(atom.slug).toBe(`gpugbos13-${lesson.id}`);
      expect(atom.title).toBe(lesson.title);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      for (const edge of atom.prerequisites) {
        expect(preceding.has(edge.atom_id)).toBe(true);
        expect(edge.rationale.length).toBeGreaterThan(35);
      }
      expect(atom.curricula).toEqual([
        {
          provider: "zam-academy",
          subject: "gpug-bos-13",
          topic_code: `lb${lesson.lb}`,
          topic_title: stage.title,
        },
        {
          provider: "lehrplanplus-bayern",
          school_type: "bos",
          grade: 13,
          subject: "gpug-bos",
          topic_code: `lb${lesson.lb}`,
          topic_title: stage.title,
          exam_relevant: false,
        },
      ]);
      seen.add(atom.id);
      preceding.add(atom.id);
      expect(atom.practice_items.map((item) => item.tier)).toEqual([
        "tier1_fast",
        "tier1_fast",
        "tier2_synthesis",
      ]);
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
          expect(item.choice_distractors).toHaveLength(2);
        } else {
          expect(item.sample_solution?.length).toBeGreaterThan(100);
        }
        for (const text of [
          item.question,
          item.concept,
          item.sample_solution ?? "",
          ...(item.fast_check?.options ?? []),
        ]) {
          expect(text).not.toMatch(/\d\.\d/);
          expect(text).not.toMatch(/"/);
        }
        expect(item).not.toHaveProperty("replaces");
        seen.add(item.id);
        slugs.add(item.slug);
      }
    }
    expect(seen.size).toBe(33 + 99);
    expect(cell).not.toHaveProperty("replaces");
    expect(cell).not.toHaveProperty("retired_items");
    expect(publication).toEqual({ schema: 1, status: "ready", version: "0.0" });
  });
});
