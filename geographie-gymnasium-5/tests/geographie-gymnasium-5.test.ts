import { describe, expect, it, vi } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import {
  CORE_LESSONS,
  findLesson,
  LESSONS,
  SOURCES,
  STAGES,
} from "../src/curriculum";
import {
  freshProgress,
  loadProgress,
  parseProgress,
  saveProgress,
  STORAGE_KEY,
  writingKey,
} from "../src/storage/progress";
import { canAccept, canReview, esc } from "../src/practice";
import { STUDIO, studioLesson } from "../src/studio/content";
import { crop, FARMS, TEMPS } from "../src/studio/scenes/farm";
import {
  COLUMNS,
  COUNTED,
  CROWD_SPOTS,
  PLACES,
} from "../src/studio/scenes/city";
import { MAPS } from "../src/studio/scenes/maps";
import { DROPS } from "../src/studio/scenes/relief";
import { RAIN } from "../src/studio/scenes/tools";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_ACADEMY_APP_URL,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";
import contract from "./fixtures/public-contract.json";
import oldCell from "./fixtures/de-by-gymnasium-5-geographie-erde-gradnetz-orientierung-kvt.json";
import oldCellRaw from "./fixtures/de-by-gymnasium-5-geographie-erde-gradnetz-orientierung-kvt.json?raw";

const items = cell.atoms.flatMap((a) => a.practice_items);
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
describe("Geographie 5 Gymnasium: curriculum and teaching material", () => {
  it("covers the five Lernbereiche of the Fachlehrplan in 44 lessons", () => {
    expect(LESSONS).toHaveLength(44);
    expect(CORE_LESSONS).toBe(LESSONS);
    expect(STAGES.map((s) => s.title)).toEqual([
      "Geographische Arbeitstechniken",
      "Planet Erde",
      "Naturräume in Bayern und Deutschland",
      "Ländliche Räume in Bayern und Deutschland",
      "Städtische Räume in Bayern und Deutschland",
    ]);
    expect(
      STAGES.map((s) => LESSONS.filter((l) => l.lb === s.lb).length),
    ).toEqual([5, 11, 13, 6, 9]);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(44);
  });

  it("traces all 28 verbatim expectations and every lesson to the official page", () => {
    expect(coverage.curriculum).toBe(
      "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/5/geographie",
    );
    expect(coverage.curriculum_sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(coverage.rows).toHaveLength(28);
    expect(
      [1, 2, 3, 4, 5].map(
        (lb) => coverage.rows.filter((r) => r.lb === lb).length,
      ),
    ).toEqual([10, 4, 5, 4, 5]);
    for (const r of coverage.rows) {
      expect(r.lessons.length).toBeGreaterThan(0);
      for (const id of r.lessons) expect(findLesson(id)).toBeDefined();
      // Lernbereich 1 is taught across the year; every other row cites its own LB.
      if (r.lb > 1)
        expect(r.lessons.some((id) => findLesson(id)!.lb === r.lb)).toBe(true);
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
    // Real measurements, experiments, field work and presentations are not claimed.
    expect(
      coverage.rows
        .filter((r) => r.status === "supported")
        .map((r) => [r.lb, r.position]),
    ).toEqual([
      [1, 6],
      [1, 8],
      [1, 9],
      [1, 10],
      [4, 2],
      [5, 4],
      [5, 5],
    ]);
    expect(coverage.contents).toHaveLength(16);
    for (const c of coverage.contents)
      for (const id of c.lessons) expect(findLesson(id)?.lb).toBe(c.lb);
  });

  it.each(LESSONS)(
    "provides explanation, checks and two distinct tasks: $id",
    (l) => {
      expect(l.id).toMatch(/^geogym5-[a-z0-9-]+$/);
      expect(l.paragraphs).toHaveLength(2);
      expect(l.paragraphs.join(" ").length).toBeGreaterThan(300);
      expect(l.takeaway.length).toBeGreaterThan(40);
      expect(new Set([l.quiz.answer, ...l.quiz.wrong]).size).toBe(3);
      expect(l.quiz.explanation.length).toBeGreaterThan(35);
      expect(l.sourceIds[0]).toBe("lehrplan");
      for (const id of l.sourceIds)
        expect(SOURCES.find((s) => s.id === id)?.url).toMatch(/^https:\/\//);
      expect(l.tasks[1].prompt).not.toBe(l.tasks[2].prompt);
      expect(l.tasks[1].model).not.toBe(l.tasks[2].model);
      for (const t of Object.values(l.tasks)) {
        expect(t.model.length).toBeGreaterThan(100);
        expect(t.hints).toHaveLength(2);
        expect(t.criteria).toHaveLength(3);
      }
    },
  );

  it.each(LESSONS)("follows the German writing conventions: $id", (l) => {
    const text = learnerText(l);
    // Decimal comma, no thousands point (6371 km; 320 000 cm).
    expect(text).not.toMatch(/\d\.\d/);
    // No ASCII hyphen as a minus sign before a number.
    expect(text).not.toMatch(/(^|[\s(])-\d/);
    // A space between number and unit.
    expect(text).not.toMatch(/\d(km|m|cm|mm|Prozent)\b/);
    // Learners are addressed with "du", never with "Sie".
    expect(text).not.toMatch(/\b(Ihr Ergebnis|Sie sollen|Ihre Antwort)\b/);
  });

  it("keeps the facts and calculations most likely to be mistyped", () => {
    const all = LESSONS.map(learnerText).join("\n");
    for (const fact of [
      "2962 m",
      "1456 m",
      "rund 6371 km",
      "etwa 2900 km Tiefe",
      "48° 8′ N und 11° 35′ O",
      "12 Stunden und 25 Minuten",
      "71 Landkreise und 25 kreisfreie Städte",
      "1158",
      "1970",
      "Seit 2009",
      "1 mm Niederschlag bedeutet, dass auf einen Quadratmeter 1 Liter Wasser gefallen ist",
    ])
      expect(all).toContain(fact);
    expect(findLesson("geogym5-massstab")!.paragraphs[1]).toContain(
      "6,4 cm mal 50 000 = 320 000 cm = 3200 m = 3,2 km",
    );
    expect(findLesson("geogym5-materialien")!.tasks[1].model).toContain(
      "Zusammen waren es 22 mm",
    );
    expect(findLesson("geogym5-wetter-messen")!.paragraphs[1]).toContain(
      "(4 + 11 + 6) : 3 = 7 °C",
    );
    expect(findLesson("geogym5-diagramm")!.tasks[1].model).toContain(
      "4 cm, 5 cm, 3,5 cm, 2,5 cm und 4,5 cm",
    );
    expect(findLesson("geogym5-kartierung")!.tasks[2].model).toContain(
      "15 von 20",
    );
    expect(findLesson("geogym5-hoehen")!.tasks[2].model).toContain(
      "200 Höhenmeter",
    );
  });
});

describe("models and maps behind the pictures", () => {
  it("keeps the trimmed map data to world, Germany and Bavaria", () => {
    expect(Object.keys(MAPS).sort()).toEqual(["bavaria", "germany", "world"]);
    expect(MAPS.germany.layers.states).toHaveLength(16);
  });

  it("measures weather as the lesson texts say", () => {
    // The values of the school week in the lessons on materials and diagrams.
    expect(RAIN).toEqual([3, 0, 11, 6, 2]);
    expect(RAIN.reduce((a, b) => a + b, 0)).toBe(22);
    // Sunny wall against shade, and the shade two metres up as the right value.
    expect(TEMPS[0][1]).toBeGreaterThan(TEMPS[1][1]);
    const { rounds } = studioLesson("geogym5-wetter-messen");
    const gauge = rounds[0];
    if (gauge.kind !== "tune") throw new Error("gauge");
    expect(gauge.read([5])).toContain("5 Liter");
  });

  it("lets the crops follow temperature, rain and relief", () => {
    // Gäuboden: mild, moderate rain, flat. Allgäu: cool, wet, hilly.
    expect(crop([1, 0, 0])).toBe(0);
    expect(crop([0, 1, 1])).toBe(1);
    for (const warm of [0, 1])
      for (const wet of [0, 1]) expect(crop([warm, wet, 2])).toBe(2);
    for (const way of [[0, 0, 0], [1, 1, 0], [1, 0, 1]])
      expect(crop(way)).toBe(1);
  });

  it("puts rivers, farming regions and crowded regions on the right side", () => {
    const seas = Object.fromEntries(DROPS.map(([name, , , sea]) => [name, sea]));
    expect(Object.values(seas).filter((s) => s === "Nordsee").length).toBeGreaterThan(0);
    expect(Object.values(seas).filter((s) => s === "Schwarzes Meer").length).toBeGreaterThan(0);
    const farm = Object.fromEntries(FARMS.map(([name, what, , , lon, lat]) => [name, { what, lon, lat }]));
    expect(farm["Gäuboden"].what).toContain("Weizen");
    expect(farm["Hallertau"].what).toContain("Hopfen");
    expect(farm["Allgäu"].lat).toBeLessThan(farm["Hallertau"].lat);
    expect(farm["Mainfranken"].lon).toBeLessThan(farm["Knoblauchsland"].lon);
    expect(farm["Gäuboden"].lon).toBeGreaterThan(farm["Hallertau"].lon);
    const sizes = CROWD_SPOTS.map(([, , , size]) => size);
    expect(CROWD_SPOTS[sizes.indexOf(Math.max(...sizes))][0]).toBe("Rhein-Ruhr");
  });

  it("finds every place of the town map in its square", () => {
    const { explore, rounds } = studioLesson("geogym5-stadtplan");
    if (explore.kind !== "tune") throw new Error("map");
    expect(PLACES.map(([name, c, r]) => `${name} ${COLUMNS[c]}${r + 1}`)).toEqual([
      "Museum B1",
      "Rathaus C2",
      "Stadtpark A4",
      "Bahnhof E3",
    ]);
    for (const [name, c, r] of PLACES)
      expect(explore.read([c, r])).toContain(name);
    expect(explore.goal([4, 2])).toBe(true);
    const search = rounds[0];
    if (search.kind !== "tune") throw new Error("search");
    expect(
      search.orders.map((o) =>
        COLUMNS.flatMap((c, i) =>
          [0, 1, 2, 3].filter((r) => o.fits([i, r])).map((r) => `${c}${r + 1}`),
        ),
      ),
    ).toEqual([["B1"], ["C2"], ["A4"]]);
  });

  it("counts the surveyed street like the written task", () => {
    expect(COUNTED.reduce((sum, [, n]) => sum + n, 0)).toBe(20);
    const prompt = findLesson("geogym5-kartierung")!.tasks[2].prompt;
    for (const [, n] of COUNTED) expect(prompt).toContain(String(n));
  });

  it("asks for all seven districts and gives them their seats", () => {
    const { explore, rounds } = studioLesson("geogym5-verwaltung");
    if (explore.kind !== "choose") throw new Error("districts");
    expect(
      explore.options.map(({ text, say }) => [text, /\*([^*]+)\*/.exec(say)?.[1]]),
    ).toEqual([
      ["Unterfranken", "Würzburg"],
      ["Oberfranken", "Bayreuth"],
      ["Mittelfranken", "Ansbach"],
      ["Oberpfalz", "Regensburg"],
      ["Niederbayern", "Landshut"],
      ["Oberbayern", "München"],
      ["Schwaben", "Augsburg"],
    ]);
    const find = rounds[0];
    if (find.kind !== "spot") throw new Error("map");
    expect(find.targets).toHaveLength(7);
  });

  it("keeps the lessons in the published order", () => {
    expect(STUDIO.map((s) => s.id)).toEqual(LESSONS.map((l) => l.id));
  });
});

describe("own texts", () => {
  it("compares only a real text and needs every criterion", () => {
    expect(canReview("   ")).toBe(false);
    const text = "Ein ausführlicher eigener Gedankengang.";
    expect(canAccept(text, [true, true, false])).toBe(false);
    expect(canAccept(text, [true, true, true])).toBe(true);
  });
});

describe("offline progress and links", () => {
  it("uses its own storage key on the shared Academy origin", () => {
    expect(STORAGE_KEY).toBe("geo_gym5_academy_progress_v1");
  });
  it.each([null, "null", "[]", "42", "invalid json"])(
    "recovers from invalid storage: %s",
    (raw) => expect(parseProgress(raw)).toEqual(freshProgress()),
  );
  it("round trips drafts and filters malformed storage", () => {
    const p = freshProgress(),
      key = writingKey(p.activeLessonId, 1);
    p.drafts[key] = "Eine begründete und selbst geschriebene Antwort.";
    p.writingDone.push(key);
    p.goals.push("geogym5-gradnetz:1");
    expect(parseProgress(JSON.stringify(p))).toEqual(p);
    const parsed = parseProgress(
      JSON.stringify({
        activeLessonId: "bad",
        quizDone: [p.activeLessonId, p.activeLessonId, "bad"],
        writingDone: [key],
        drafts: { [key]: "short", bad: "wrong" },
        labGoals: ["geogym5-hoehen:0", "geogym5-hoehen:7", "x:0", 3],
      }),
    );
    expect(parsed.quizDone).toEqual([p.activeLessonId]);
    expect(parsed.writingDone).toEqual([]);
    expect(parsed.drafts).toEqual({ [key]: "short" });
    expect(parsed).not.toHaveProperty("labGoals");
  });
  it("survives blocked storage and escapes entered text", async () => {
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
      "https://academy.zam-os.org/geographie-gymnasium-5/",
    );
    for (const l of LESSONS)
      expect(parseTrainingDeepLink(`#lesson=${l.id}&level=2`)).toEqual({
        lessonId: l.id,
        level: 2,
      });
    expect(parseTrainingDeepLink("#lesson=%3Cscript%3E&level=3")).toEqual({});
  });
});

describe("cell, pinned contract and mapping proposal", () => {
  it("binds 88 concise cards to real lessons, Gymnasium grade 5 and Geographie", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(items).toHaveLength(88);
    expect(cell.atoms.map((a) => a.slug)).toEqual(LESSONS.map((l) => l.id));
    for (const l of LESSONS) {
      const a = cell.atoms.find((a) => a.slug === l.id)!;
      expect(a.source_link).toBe(lessonLink(l.id));
      expect(a.title).toBe(l.title);
      const b = a.curricula.find((b) => b.provider === "lehrplanplus-bayern")!;
      expect(b).toMatchObject({
        school_type: "gymnasium",
        grade: 5,
        subject: "geographie",
        topic_code: `lb${l.lb}`,
        topic_title: STAGES.find((s) => s.lb === l.lb)!.title,
        exam_relevant: true,
      });
      expect("track" in b).toBe(false);
      expect(a.practice_items).toHaveLength(2);
      const [fast, recall] = a.practice_items;
      expect(fast.tier).toBe("tier1_fast");
      expect(fast.question).toBe(l.quiz.question);
      expect(fast.fast_check!.options).toEqual([l.quiz.answer, l.quiz.wrong[0]]);
      expect(fast.fast_check!.correct_index).toBe(0);
      expect(recall.tier).toBe("tier2_synthesis");
      expect(recall.question).not.toBe(l.quiz.question);
      expect(recall.question.length).toBeGreaterThan(15);
      expect(recall.concept.length).toBeLessThan(190);
      expect(recall.sample_solution).toBe(recall.concept);
      for (const i of a.practice_items) {
        expect(i.source_link).toBe(lessonLink(l.id));
        expect(i.language).toBe("de");
        expect(`${i.question} ${i.concept}`).not.toMatch(/\d\.\d|(^|\s)-\d/);
      }
    }
  });

  it("links soft prerequisites only to earlier atoms", () => {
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
    expect(linked).toBeGreaterThanOrEqual(25);
  });

  it("pins ids and anchors and transfers only the approved histories", () => {
    expect(
      cell.atoms.map((a) => ({
        id: a.id,
        slug: a.slug,
        lesson: a.source_link,
        items: a.practice_items.map((i) => ({ id: i.id, slug: i.slug })),
      })),
    ).toEqual(contract);
    const ids = [...cell.atoms, ...items].map((x) => x.id);
    expect(new Set(ids).size).toBe(132);
    for (const id of ids) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
    expect(JSON.stringify(cell)).not.toMatch(/"retired_items"/);
    const transfers = items.flatMap((i) =>
      "replaces" in i ? [[i.slug, i.replaces]] : [],
    );
    expect(transfers).toEqual(
      mapping.rows
        .filter((r) => r.category === "A")
        .map((r) => [r.academy_slug, [r.de_by_id]]),
    );
  });

  it("maps every old item exactly once with Thomas's recorded approval", async () => {
    expect(mapping.status).toBe("approved");
    expect(mapping.approved).toBe("2026-11-14");
    expect(mapping.source).toContain("Freigabe deines Vorschlages");
    expect(mapping.source_commit).toMatch(/^[0-9a-f]{40}$/);
    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(oldCellRaw),
    );
    const hex = [...new Uint8Array(digest)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    expect(mapping.sources).toEqual([
      expect.objectContaining({ tile_id: oldCell.tile_id, sha256: hex }),
    ]);
    const oldItems = oldCell.atoms.flatMap(
      (a) => a.practice_items as Array<{ id: string; tier: string }>,
    );
    const oldIds = oldItems.map((i) => i.id);
    expect(mapping.rows.map((r) => r.de_by_id)).toEqual(oldIds);
    expect(mapping.rows.map((r) => r.category)).toEqual([
      "A",
      "C",
      "A",
      "C",
      "C",
      "C",
      "A",
      "C",
    ]);
    const slugs = items.map((i) => i.slug);
    const successors = mapping.rows.flatMap((r) =>
      r.academy_slug ? [r.academy_slug] : [],
    );
    expect(new Set(successors).size).toBe(successors.length);
    for (const r of mapping.rows) {
      expect(r.reason.length).toBeGreaterThan(60);
      if (r.category === "A") {
        expect(r.action).toBe("replace");
        expect(slugs.filter((s) => s === r.academy_slug)).toHaveLength(1);
        const old = oldItems.find((i) => i.id === r.de_by_id)!;
        const successor = items.find((i) => i.slug === r.academy_slug)!;
        // Same atomic retrieval: both are binary fast checks.
        expect(old.tier).toBe("tier1_fast");
        expect(successor.tier).toBe("tier1_fast");
      } else {
        expect(r.academy_slug).toBeNull();
        expect(r.action).toBe("keep-active");
      }
    }
  });
});
