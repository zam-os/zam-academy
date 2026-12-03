import { describe, expect, it, vi } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import {
  CORE_LESSONS,
  findLesson,
  GEOGRAPHY_AREA,
  LESSONS,
  lessonsForTrack,
  SOURCES,
  STAGES,
} from "../src/curriculum";
import { FIGURES, renderFigure } from "../src/figures";
import {
  at,
  GEDENKSTAETTEN_MARKERS,
  KLIMA_MARKERS,
  MAPS,
} from "../src/figures/maps";
import {
  bindLab,
  CO2_DEFAULT,
  EU_JOIN_DEFAULT,
  evaluateCo2Budget,
  evaluateEuJoin,
  evaluateMigration,
  evaluatePeaceMission,
  evaluatePyramid,
  evaluateSupplyChain,
  evaluateSystemScale,
  fmt,
  MIGRATION_DEFAULT,
  PEACE_DEFAULT,
  PYRAMID_DEFAULT,
  renderLab,
  SUPPLY_DEFAULT,
  SYSTEM_DEFAULT,
} from "../src/labs";
import type { LabId } from "../src/model/types";
import {
  completion,
  freshProgress,
  isComplete,
  loadProgress,
  parseProgress,
  saveProgress,
  STORAGE_KEY,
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
  lessonLink,
  parseTrainingDeepLink,
  ZAM_ACADEMY_APP_URL,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";

const items = cell.atoms.flatMap((a) => a.practice_items);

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
    l.workshop.title,
    l.workshop.instruction,
    ...l.workshop.categories,
    ...l.workshop.entries.flatMap((e) => [e.text, e.feedback]),
    l.workshop.conclusion,
    ...Object.values(l.tasks).flatMap((t) => [
      t.prompt,
      t.model,
      ...t.hints,
      ...t.criteria,
    ]),
  ].join("\n");

describe("GPG 9 curriculum and teaching material", () => {
  it("covers the four Lernbereiche of the Fachlehrplan in 30 lessons (28 R, 30 M)", () => {
    expect(LESSONS).toHaveLength(30);
    expect(CORE_LESSONS).toBe(LESSONS);
    expect(lessonsForTrack("R")).toHaveLength(28);
    expect(lessonsForTrack("M")).toHaveLength(30);
    expect(STAGES.map((s) => s.lb)).toEqual([1, 2, 3, 4]);
    expect(STAGES.map((s) => s.title)).toEqual([
      "Lebensraum Erde",
      "Zeit und Wandel",
      "Politik und Gesellschaft",
      "Lebenswelt",
    ]);
    expect(
      STAGES.map((s) => LESSONS.filter((l) => l.lb === s.lb).length),
    ).toEqual([8, 9, 7, 6]);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(30);
  });

  it("keeps the Geographie path and progress scoped to Lebensraum Erde", () => {
    const regular = lessonsForTrack("R", GEOGRAPHY_AREA);
    const middle = lessonsForTrack("M", GEOGRAPHY_AREA);
    expect(regular).toHaveLength(7);
    expect(middle).toHaveLength(8);
    expect(middle.map((lesson) => lesson.lb)).toEqual(Array(8).fill(1));
    expect(
      middle.filter((lesson) => !regular.includes(lesson)).map((lesson) => lesson.id),
    ).toEqual(["gpg9-eu-erweiterung"]);

    const progress = freshProgress();
    progress.track = "R";
    const geography = regular[0].id;
    const history = LESSONS.find((lesson) => lesson.lb === 2)!.id;
    for (const id of [geography, history]) {
      progress.quizDone.push(id);
      progress.workshopDone.push(id);
      progress.writingDone.push(writingKey(id, 1));
    }
    expect(completion(progress, GEOGRAPHY_AREA)).toEqual({
      completed: 1,
      total: 7,
      percent: 14,
    });
    expect(completion(progress)).toEqual({
      completed: 2,
      total: 28,
      percent: 7,
    });
  });

  it("traces all 29 verbatim R/M expectations and every lesson to the official pages", () => {
    expect(coverage.curriculum_r).toBe(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/gpg/regelklasse",
    );
    expect(coverage.curriculum_m).toBe(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/mittelschule/9/gpg/mittlere-reife-klasse",
    );
    expect(coverage.curriculum_r_sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(coverage.curriculum_m_sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(coverage.rows).toHaveLength(29);
    expect(coverage.rows.filter((r) => r.track === "R")).toHaveLength(14);
    expect(coverage.rows.filter((r) => r.track === "M")).toHaveLength(15);
    for (const r of coverage.rows) {
      expect(r.lessons.length).toBeGreaterThan(0);
      for (const id of r.lessons) {
        const lesson = findLesson(id);
        expect(lesson?.lb).toBe(r.lb);
        expect(lesson?.tracks).toContain(r.track);
      }
      expect(["implemented", "supported"]).toContain(r.status);
      expect(r.evidence.length).toBeGreaterThan(40);
    }
    const cited = new Set(coverage.rows.flatMap((r) => r.lessons));
    expect(LESSONS.filter((l) => !cited.has(l.id))).toEqual([]);
  });

  it.each(LESSONS)(
    "provides explanation, checks, a figure and two distinct tasks: $id",
    (l) => {
      expect(l.id).toMatch(/^gpg9-[a-z0-9-]+$/);
      expect(l.tracks.length).toBeGreaterThan(0);
      expect(l.lehrplan).toContain(`LB ${l.lb}`);
      expect(l.paragraphs.length).toBeGreaterThanOrEqual(2);
      expect(l.paragraphs.join(" ").length).toBeGreaterThan(300);
      expect(l.takeaway.length).toBeGreaterThan(40);
      expect(new Set([l.quiz.answer, ...l.quiz.wrong]).size).toBe(3);
      expect(l.quiz.explanation.length).toBeGreaterThan(35);
      expect(l.sourceIds[0]).toBe(l.tracks.includes("R") ? "lehrplan-r" : "lehrplan-m");
      for (const id of l.sourceIds)
        expect(SOURCES.find((s) => s.id === id)?.url).toMatch(/^https:\/\//);
      expect(l.figures.length).toBeGreaterThan(0);
      for (const id of l.figures) expect(FIGURES[id]).toBeDefined();
      expect(l.tasks[1].prompt).not.toBe(l.tasks[2].prompt);
      expect(l.tasks[1].model).not.toBe(l.tasks[2].model);
      expect(l.tasks[1].hints).toHaveLength(2);
      expect(l.tasks[2].hints).toHaveLength(0);
      for (const t of Object.values(l.tasks)) {
        expect(t.model.length).toBeGreaterThan(100);
        expect(t.criteria).toHaveLength(3);
      }
    },
  );

  it.each(LESSONS)("follows the German writing conventions: $id", (l) => {
    const text = learnerText(l);
    expect(text).not.toMatch(/\d\.\d/);
    expect(text).not.toMatch(/(^|[\s(])-\d/);
    expect(text).not.toMatch(/\d(km|m|cm|Prozent|%|€|°C|kWh|ha|kg|g|ct)\b/);
    expect(text).not.toMatch(/\b(Ihr Ergebnis|Sie sollen|Ihre Antwort)\b/);
  });

  it("checks core historical dates and curriculum distinctions", () => {
    const all = LESSONS.map(learnerText).join("\n");
    expect(all).toContain("8. Mai 1945");
    expect(all).toContain("9. November 1989");
    expect(all).toContain("3. Oktober 1990");
    expect(all).toContain("11. September 2001");
    expect(all).toContain("Maastricht");
    expect(all).toContain("Kopenhagener Kriterien");
    expect(all).toContain("Dachau");
    expect(all).toContain("Flossenbürg");
    expect(all).toContain("Glasnost");
    expect(all).toContain("Perestroika");
    expect(all).toContain("Verhältnismäßigkeit");
    expect(all).toContain("Sachurteil");
    expect(all).toContain("Werturteil");
    expect(all).toContain("Problemgehalt");
    expect(all).toContain("100 000");
    expect(all).toContain("SM-70");
    expect(all).toContain("Parlamentsbeteiligungsgesetz");
    expect(all).toContain("2024/1351");
    expect(findLesson("gpg9-eu-erweiterung")?.tracks).toEqual(["M"]);
    expect(findLesson("gpg9-politisches-ereignis")?.tracks).toEqual(["M"]);
  });
});

describe("figures and maps", () => {
  it.each(Object.keys(FIGURES))("renders an accessible, finite SVG: %s", (id) => {
    const html = renderFigure(id);
    expect(html).toMatch(/^<figure class="lesson-figure"/);
    expect(html).toMatch(/<svg class="figure-svg" viewBox="0 0 \d+ \d+"/);
    expect(html).toMatch(/role="img" aria-label="[^"]{35,}"/);
    expect(html).not.toMatch(/NaN|undefined|Infinity/);
    expect(FIGURES[id].caption.length).toBeGreaterThan(20);
  });

  it("uses every figure in a lesson and keeps simplified drawings labelled", () => {
    const used = new Set(LESSONS.flatMap((l) => l.figures));
    expect([...used].sort()).toEqual(Object.keys(FIGURES).sort());
    for (const id of [
      "eu-organe-binnenmarkt",
      "globalisierung-weltkarte",
      "bayern-global-kette",
      "treibhauseffekt-schema",
      "ddr-deutschland-karte",
      "glasnost-perestroika-schema",
      "alterspyramide-formen",
      "uno-organe-schema",
      "push-pull-migration",
    ])
      expect(FIGURES[id].caption).toMatch(/vereinfacht|Skizze/i);
    expect(renderFigure("missing")).toBe("");
  });

  it("places Natural Earth map markers inside view bounds and aligns workshop labels", () => {
    for (const [lon, lat] of KLIMA_MARKERS) {
      const [x, y] = at(MAPS.world, lon, lat);
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(MAPS.world.proj.width);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(MAPS.world.proj.height);
    }
    for (const [lon, lat] of GEDENKSTAETTEN_MARKERS) {
      const [x, y] = at(MAPS.bavaria, lon, lat);
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(MAPS.bavaria.proj.width);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(MAPS.bavaria.proj.height);
    }
    const klima = findLesson("gpg9-klimawandel-folgen")!.workshop;
    expect(klima.entries.some((e) => e.text.includes("Nummer 5"))).toBe(true);
    expect(klima.entries.some((e) => e.text.includes("Nummer 6"))).toBe(true);
    const kz = findLesson("gpg9-gedenkstaetten-ns")!.workshop;
    expect(kz.entries.some((e) => e.text.includes("Nummer 1"))).toBe(true);
    expect(kz.entries.some((e) => e.text.includes("Nummer 2"))).toBe(true);

    expect(MAPS.europe.layers.countries).toHaveLength(60);
    expect(MAPS.germany.layers.states).toHaveLength(16);
    expect(MAPS.bavaria.layers.states).toHaveLength(5);
    expect(MAPS.world.layers.continents).toHaveLength(7);
  });
});

describe("interactive labs and workshops", () => {
  it("formats German numbers with comma and true minus sign", () => {
    expect(fmt(-360, 0)).toBe("−360");
    expect(fmt(12.34, 1)).toBe("12,3");
    expect(fmt(-0, 1)).toBe("0");
  });

  it("has seven labs with 0 goals met at start and finite readouts", () => {
    const labIds: LabId[] = [
      "eu-beitritt",
      "lieferkette",
      "co2-budget",
      "alterspyramide",
      "systemvergleich-waage",
      "friedensmission-mandat",
      "migration-push-pull",
    ];
    expect(LESSONS.filter((l) => l.labId).map((l) => l.labId)).toEqual(labIds);
    for (const id of labIds) {
      const html = renderLab(id);
      expect(html).toContain('class="figure-svg lab-svg"');
      expect(html).not.toMatch(/NaN|undefined|Infinity/);
    }
    expect(evaluateEuJoin(EU_JOIN_DEFAULT).goals.some((g) => g.met)).toBe(false);
    expect(evaluateSupplyChain(SUPPLY_DEFAULT).goals.some((g) => g.met)).toBe(false);
    expect(evaluateCo2Budget(CO2_DEFAULT).goals.some((g) => g.met)).toBe(false);
    expect(evaluatePyramid(PYRAMID_DEFAULT).goals.some((g) => g.met)).toBe(false);
    expect(evaluateSystemScale(SYSTEM_DEFAULT).goals.some((g) => g.met)).toBe(false);
    expect(evaluatePeaceMission(PEACE_DEFAULT).goals.some((g) => g.met)).toBe(false);
    expect(evaluateMigration(MIGRATION_DEFAULT).goals.some((g) => g.met)).toBe(false);
    expect(typeof bindLab).toBe("function");
  });

  it("proves every goal in all seven labs reachable by witnesses and finite across grids", () => {
    // 1. EU-Beitrittsprüfung
    for (const democracy of [20, 55, 85, 100])
      for (const economy of [20, 60, 75, 100])
        for (const acquis of [20, 50, 90, 100])
          for (const euReform of [false, true]) {
            const res = evaluateEuJoin({ democracy, economy, acquis, euReform });
            expect(Number.isFinite(res.overallScore)).toBe(true);
            expect(res.goals).toHaveLength(3);
          }
    expect(
      evaluateEuJoin({ democracy: 90, economy: 80, acquis: 95, euReform: true }).goals.every(
        (g) => g.met,
      ),
    ).toBe(true);

    // 2. Bayerns Lieferketten
    for (const farEastPct of [0, 40, 70, 100])
      for (const bufferDays of [5, 15, 25, 40])
        for (const energySolar of [false, true]) {
          const res = evaluateSupplyChain({ farEastPct, bufferDays, energySolar });
          expect(Number.isFinite(res.euPct)).toBe(true);
          expect(Number.isFinite(res.unitCost)).toBe(true);
          expect(Number.isFinite(res.supplyRisk)).toBe(true);
          expect(Number.isFinite(res.co2Kg)).toBe(true);
          expect(res.goals).toHaveLength(3);
        }
    expect(
      evaluateSupplyChain({ farEastPct: 40, bufferDays: 20, energySolar: true }).goals.every(
        (g) => g.met,
      ),
    ).toBe(true);

    // 3. Globales CO₂-Budget
    for (const coalShare of [0, 15, 35, 50])
      for (const renewPace of [1, 5, 10])
        for (const forestStop of [false, true]) {
          const res = evaluateCo2Budget({ coalShare, renewPace, forestStop });
          expect(Number.isFinite(res.annualGt)).toBe(true);
          expect(Number.isFinite(res.yearsLeft)).toBe(true);
          expect(Number.isFinite(res.tempPath)).toBe(true);
          expect(res.goals).toHaveLength(3);
        }
    expect(
      evaluateCo2Budget({ coalShare: 5, renewPace: 9, forestStop: true }).goals.every(
        (g) => g.met,
      ),
    ).toBe(true);

    // 4. Alterspyramide & Demographie
    const defPyr = evaluatePyramid(PYRAMID_DEFAULT);
    expect(defPyr.pctOld).toBeGreaterThan(23);
    expect(defPyr.pctOld).toBeLessThan(29);
    expect(defPyr.oldRatio).toBeGreaterThan(42);
    expect(defPyr.oldRatio).toBeLessThan(54);
    for (const birthRate of [1.0, 1.4, 2.0, 2.8])
      for (const lifeExp of [70, 76, 82, 90])
        for (const migrationNet of [0, 50, 400, 500]) {
          const res = evaluatePyramid({ birthRate, lifeExp, migrationNet });
          expect(Number.isFinite(res.pctYoung)).toBe(true);
          expect(Number.isFinite(res.pctMid)).toBe(true);
          expect(Number.isFinite(res.pctOld)).toBe(true);
          expect(Number.isFinite(res.oldRatio)).toBe(true);
          expect(res.goals).toHaveLength(3);
        }
    expect(evaluatePyramid({ birthRate: 1.4, lifeExp: 82, migrationNet: 350 }).goals[0].met).toBe(true);
    expect(evaluatePyramid({ birthRate: 1.6, lifeExp: 78, migrationNet: 300 }).goals[1].met).toBe(true);
    expect(evaluatePyramid({ birthRate: 2.2, lifeExp: 78, migrationNet: 250 }).goals[2].met).toBe(true);
    expect(
      evaluatePyramid({ birthRate: 2.0, lifeExp: 72, migrationNet: 300 }).goals.every(
        (g) => g.met,
      ),
    ).toBe(true);

    // 5. Wirtschaftssystem-Waage
    for (const marketShare of [0, 30, 75, 100])
      for (const socialNet of [0, 40, 70, 100]) {
        const res = evaluateSystemScale({ marketShare, socialNet });
        expect(Number.isFinite(res.innovation)).toBe(true);
        expect(Number.isFinite(res.socialSecurity)).toBe(true);
        expect(Number.isFinite(res.supplyVariety)).toBe(true);
        expect(res.goals).toHaveLength(3);
      }
    expect(
      evaluateSystemScale({ marketShare: 80, socialNet: 70 }).goals.every((g) => g.met),
    ).toBe(true);

    // 6. Friedensmission & Parlamentsmandat
    for (const mandate of ["none", "un", "nato", "eu"] as const)
      for (const bundestag of ["no", "yes"] as const)
        for (const missionType of ["humanitarian", "peacekeeping", "deterrence"] as const)
          for (const diplomacy of [false, true]) {
            const res = evaluatePeaceMission({ mandate, bundestag, missionType, diplomacy });
            expect(typeof res.deployed).toBe("boolean");
            expect(res.statusText.length).toBeGreaterThan(10);
            expect(res.goals).toHaveLength(3);
          }
    const disasterAid = evaluatePeaceMission({
      mandate: "none",
      bundestag: "no",
      missionType: "humanitarian",
      diplomacy: false,
    });
    expect(disasterAid.lawful).toBe(true);
    expect(disasterAid.parliamentOk).toBe(true);
    expect(disasterAid.deployed).toBe(true);
    expect(disasterAid.goals.some((g) => g.met)).toBe(false);
    expect(
      evaluatePeaceMission({
        mandate: "un",
        bundestag: "yes",
        missionType: "peacekeeping",
        diplomacy: true,
      }).goals.every((g) => g.met),
    ).toBe(true);
    expect(
      evaluatePeaceMission({
        mandate: "eu",
        bundestag: "yes",
        missionType: "peacekeeping",
        diplomacy: true,
      }).goals.every((g) => g.met),
    ).toBe(true);

    // 7. Migration: Push- und Pull-Dynamik
    for (const pushCrisis of [10, 40, 80, 100])
      for (const pushEcon of [10, 40, 80, 100])
        for (const aidSupport of [0, 50, 100])
          for (const borderControl of [0, 50, 100]) {
            const res = evaluateMigration({
              pushCrisis,
              pushEcon,
              aidSupport,
              borderControl,
            });
            expect(Number.isFinite(res.effectivePush)).toBe(true);
            expect(Number.isFinite(res.forcedShare)).toBe(true);
            expect(Number.isFinite(res.irregularRisk)).toBe(true);
            expect(res.goals).toHaveLength(3);
          }
    expect(
      evaluateMigration({
        pushCrisis: 30,
        pushEcon: 40,
        aidSupport: 60,
        borderControl: 20,
      }).goals.every((g) => g.met),
    ).toBe(true);
  });

  it.each(LESSONS)(
    "workshop is solvable, not solved at start and rejects wrong input: $id",
    (l) => {
      const work = l.workshop;
      const right =
        work.kind === "timeline"
          ? work.entries.map((_, i) => i)
          : work.entries.map((e) => e.target);
      expect(checkWorkshop(work, right).every(Boolean)).toBe(true);
      for (const wrong of [
        [],
        right.map(() => -1),
        right.map(() => 999),
        [...right, 0],
      ])
        expect(checkWorkshop(work, wrong).every(Boolean)).toBe(false);
      expect(work.entries.length).toBeGreaterThanOrEqual(4);
      const countMatch = work.instruction.toLowerCase().match(/\b(vier|fünf|sechs)\b/);
      if (countMatch) {
        const expectedCount =
          countMatch[1] === "vier" ? 4 : countMatch[1] === "fünf" ? 5 : 6;
        expect(work.entries).toHaveLength(expectedCount);
      }
      if (work.kind === "timeline") {
        expect(work.categories).toEqual([]);
        expect(
          checkWorkshop(
            work,
            right.map(() => 0),
          ).every(Boolean),
        ).toBe(false);
        for (let seed = 0; seed < 20; seed++) {
          const order = initialOrder(work, `${l.id}:${seed}`);
          expect([...order].sort((a, b) => a - b)).toEqual(right);
          expect(checkWorkshop(work, order).every(Boolean)).toBe(false);
        }
      } else {
        expect(work.categories.length).toBeGreaterThanOrEqual(2);
        expect(new Set(right).size).toBe(work.categories.length);
        for (let c = 0; c < work.categories.length; c++)
          expect(checkWorkshop(work, right.map(() => c)).every(Boolean)).toBe(false);
      }
    },
  );

  it("moves timeline entries and handles writing completion per track", () => {
    const order = [2, 0, 1];
    expect(moveEntry(order, 0, 1)).toEqual([0, 2, 1]);
    expect(moveEntry(order, 0, -1)).toEqual(order);
    expect(shuffle([0, 1, 2], "seed")).toEqual(shuffle([0, 1, 2], "seed"));
    expect(canReviewDraft("   ")).toBe(false);
    expect(canAcceptSelfAssessment("Ein ausführlicher Gedankengang.", [true, true, false])).toBe(
      false,
    );
    expect(canAcceptSelfAssessment("Ein ausführlicher Gedankengang.", [true, true, true])).toBe(
      true,
    );
    const p = freshProgress(),
      id = p.activeLessonId;
    p.quizDone.push(id);
    p.workshopDone.push(id);
    p.writingDone.push(writingKey(id, 2));
    expect(isComplete(p, id)).toBe(false);
    p.writingDone.push(writingKey(id, 1));
    expect(completion(p)).toEqual({ completed: 1, total: 30, percent: 3 });
    p.track = "R";
    expect(completion(p)).toEqual({ completed: 1, total: 28, percent: 4 });
  });
});

describe("offline progress and links", () => {
  it("uses its own storage key on the shared Academy origin", () => {
    expect(STORAGE_KEY).toBe("gpg_ms9_academy_progress_v1");
  });
  it.each([null, "null", "[]", "42", "invalid json"])(
    "recovers from invalid storage: %s",
    (raw) => expect(parseProgress(raw)).toEqual(freshProgress()),
  );
  it("survives blocked storage and resolves deep links", async () => {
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
      expect(await saveProgress(freshProgress())).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
    expect(esc('<img src=x onerror="x">')).toBe(
      "&lt;img src=x onerror=&quot;x&quot;&gt;",
    );
    expect(ZAM_ACADEMY_APP_URL).toBe(
      "https://academy.zam-os.org/gpg-mittelschule-9/",
    );
    for (const l of LESSONS)
      expect(parseTrainingDeepLink(`#lesson=${l.id}&level=2`)).toEqual({
        lessonId: l.id,
        level: 2,
      });
    expect(parseTrainingDeepLink("#lesson=%3Cscript%3E&level=3")).toEqual({});
  });
});

describe("independent cell and pinned contract", () => {
  it("keeps the empty legacy inventory unapproved and proposal-only", () => {
    expect(mapping.status).toBe("proposal-only");
    expect(mapping.approved).toBeNull();
    expect(mapping.sources).toEqual([]);
    expect(mapping.rows).toEqual([]);
    expect(mapping.source_commit).toMatch(/^[0-9a-f]{40}$/);
  });

  it("binds 60 concise cards to real lessons, Mittelschule grade 9 and GPG R/M tracks", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(items).toHaveLength(60);
    expect(cell.atoms.map((a) => a.slug)).toEqual(LESSONS.map((l) => l.id));
    for (const l of LESSONS) {
      const a = cell.atoms.find((a) => a.slug === l.id)!;
      expect(a.source_link).toBe(lessonLink(l.id));
      expect(a.title).toBe(l.title);
      const lppBindings = a.curricula.filter(
        (b) => b.provider === "lehrplanplus-bayern",
      );
      expect(lppBindings.map((b) => b.track)).toEqual(l.tracks);
      for (const b of lppBindings) {
        expect(b).toMatchObject({
          school_type: "mittelschule",
          grade: 9,
          subject: "gpg",
          topic_code: `lb${l.lb}`,
          topic_title: STAGES.find((s) => s.lb === l.lb)!.title,
          exam_relevant: true,
        });
      }
      expect(a.practice_items).toHaveLength(2);
      const [fast, recall] = a.practice_items;
      expect(fast.tier).toBe("tier1_fast");
      expect(fast.fast_check!.options).toHaveLength(2);
      expect(fast.fast_check!.correct_index).toBe(0);
      expect(fast.fast_check!.options[0]).toBe(l.quiz.answer);
      expect(l.quiz.wrong).toContain(fast.fast_check!.options[1]);
      expect(fast.choice_distractors).toHaveLength(2);
      expect(recall.tier).toBe("tier2_synthesis");
      expect(recall.question).not.toBe(l.quiz.question);
      expect(recall.question.length).toBeGreaterThan(15);
      expect(recall.concept.length).toBeLessThan(190);
      expect(recall.sample_solution).toBe(recall.concept);
      expect(recall.choice_distractors).toHaveLength(2);
      for (const i of a.practice_items) {
        expect(i.source_link).toBe(lessonLink(l.id));
        expect(i.language).toBe("de");
        expect(i.concept).not.toMatch(/\d\.\d/);
        const reasons = (i.choice_distractors ?? []).map((d) => d.reason);
        expect(reasons.every((r) => r.length > 20)).toBe(true);
        expect(new Set(reasons).size).toBe(reasons.length);
      }
    }
  });

  it("links prerequisites strictly to earlier atoms and pins ULIDs", () => {
    const order = cell.atoms.map((a) => a.id);
    let linked = 0;
    for (const [i, a] of cell.atoms.entries())
      for (const pre of a.prerequisites as Array<{
        atom_id: string;
        type: string;
        rationale: string;
      }>) {
        expect(order.indexOf(pre.atom_id)).toBeGreaterThanOrEqual(0);
        expect(order.indexOf(pre.atom_id)).toBeLessThan(i);
        expect(pre.type).toBe("soft");
        expect(pre.rationale.length).toBeGreaterThan(30);
        linked++;
      }
    expect(linked).toBeGreaterThanOrEqual(20);
    expect(
      cell.atoms.map((a) => ({
        id: a.id,
        slug: a.slug,
        lesson: a.source_link,
        items: a.practice_items.map((i) => ({ id: i.id, slug: i.slug })),
      })),
    ).toEqual(contract);
    const ids = [...cell.atoms, ...items].map((x) => x.id);
    expect(new Set(ids).size).toBe(90);
    for (const id of ids) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
    expect(JSON.stringify(cell)).not.toMatch(/"replaces"|"retired_items"/);
  });
});
