import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import {
  areaFor,
  CURRICULUM_URLS,
  findLesson,
  LESSONS,
  lessonsFor,
  periodFor,
  PLAN_AREAS,
  planLabel,
  PLANS,
  planValidity,
  SOURCES,
  sourcesForLesson,
  trackOf,
} from "../src/curriculum";
import type { Level, Plan } from "../src/model/types";
import { LABS } from "../src/models/labs";
import { SCENES } from "../src/ui/scenes";
import { checkWorkshop, rich } from "../src/workshop";
import { CELL_STATS } from "../src/zam/cell-stats";
import {
  lessonLink,
  parseTrainingDeepLink,
  ZAM_CELL_ID,
} from "../src/zam/zam-link";

/** Public anchors: every card cites one. `alt` holds the lessons only the plan until 2027/28 has. */
const ef =
  "ef-beschleunigen ef-lorentz ef-ladung ef-filter ef-massenspektrometer ef-bucherer ef-beschleuniger ef-forschung".split(
    " ",
  );
const ew =
  "ew-schwingkreis ew-energie ew-daempfung ew-rueckkopplung ew-gekoppelt ew-dipol ew-abstrahlung ew-dipol-interferenz ew-lichtwelle ew-strahlung ew-gitter ew-spektren ew-anwendung".split(
    " ",
  );
const qa =
  "qa-doppelspalt qa-welcher-weg qa-elektronenbeugung qa-fotoeffekt qa-compton qa-atomanregung qa-wasserstoff qa-potenzialtopf qa-mehrdimensional qa-mehrelektronen qa-potenziale qa-roentgen".split(
    " ",
  );
const ms =
  "ms-kenngroessen ms-gleichungen ms-zeitpunkte ms-rueckstellkraft ms-pendel ms-energie ms-daempfung".split(
    " ",
  );
const mw = "mw-ausbreitung mw-huygens mw-interferenz mw-licht".split(" ");
const kp =
  "kp-streuung kp-kernaufbau kp-radioaktivitaet kp-kernreaktionen kp-kernenergie kp-umwandlungen kp-nachweis kp-zerfallsspektren kp-zerfallsgesetz kp-abschirmung kp-abstand kp-strahlenschutz".split(
    " ",
  );
const allIds = [...ef, ...ew, ...qa, ...ms, ...mw, ...kp];
const oldOnly = new Set(
  "ef-ladung ef-forschung ew-rueckkopplung ew-gekoppelt ew-strahlung ew-anwendung qa-mehrdimensional kp-streuung kp-strahlenschutz".split(
    " ",
  ),
);
const abuOnly = new Set(
  "kp-kernenergie kp-umwandlungen kp-nachweis kp-abstand".split(" "),
);
const expectedIds: Record<Plan, string[]> = {
  alt: [...ef, ...ew, ...qa, ...kp].filter((id) => !abuOnly.has(id)),
  neu: [...ef, ...ew, ...qa, ...kp].filter(
    (id) => !abuOnly.has(id) && !oldOnly.has(id),
  ),
  abu: [
    ...ms,
    ...mw,
    ...kp.filter(
      (id) =>
        !"kp-streuung kp-radioaktivitaet kp-zerfallsspektren"
          .split(" ")
          .includes(id),
    ),
  ],
};
const ulid = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;

describe("Curriculum and lesson contracts", () => {
  it("pins lesson anchors and the three learning paths", () => {
    expect(PLANS).toEqual(["alt", "neu", "abu"]);
    expect(PLANS.map(trackOf)).toEqual(["T", "T", "ABU"]);
    expect(planLabel("alt")).toContain("2027/28");
    expect(planLabel("neu")).toContain("2028/29");
    expect(planValidity("alt")).toContain("bis 2027/28");
    expect(LESSONS.map((lesson) => lesson.id)).toEqual(allIds);
    for (const plan of PLANS)
      expect(lessonsFor(plan).map((lesson) => lesson.id)).toEqual(
        expectedIds[plan],
      );
    expect(PLANS.map((plan) => lessonsFor(plan).length)).toEqual([41, 32, 20]);
    expect(Object.keys(LABS).sort()).toEqual([...allIds].sort());
    expect(Object.keys(SCENES).sort()).toEqual([...allIds].sort());
  });

  it("maps all 69 outcomes to the right plan, stage and lessons", () => {
    const quantities = { alt: [3, 11, 8, 7], neu: [4, 8, 9, 5], abu: [5, 4, 5] };
    const supported = { alt: 8, neu: 4, abu: 4 };
    expect(coverage.rows).toHaveLength(69);
    expect(coverage.optional_lessons).toEqual([]);
    for (const plan of PLANS) {
      const source = coverage.curricula[plan];
      expect(source.sha256).toMatch(/^[a-f0-9]{64}$/);
      expect(source.url).toBe(CURRICULUM_URLS[plan]);
      const areas = coverage.areas.filter((area) => area.plan === plan);
      expect(
        areas.map(({ lb, title, hours, anchor }) => ({
          lb,
          title,
          hours,
          anchor,
        })),
      ).toEqual(PLAN_AREAS[plan].map(({ stage: _stage, ...area }) => area));
      const planRows = coverage.rows.filter((row) => row.plan === plan);
      expect(
        planRows.filter((row) => row.status === "supported"),
      ).toHaveLength(supported[plan]);
      for (const [index, area] of areas.entries()) {
        const rows = planRows.filter((row) => row.lb === area.lb);
        expect(rows).toHaveLength(quantities[plan][index]);
        const { stage } = PLAN_AREAS[plan][index];
        for (const row of rows) {
          expect(row.track).toBe(trackOf(plan));
          expect(["implemented", "supported"]).toContain(row.status);
          // A supported row names the part that stays in class.
          expect(row.evidence.includes("im Unterricht")).toBe(
            row.status === "supported",
          );
          expect(row.lessons.length).toBeGreaterThan(0);
          for (const id of row.lessons) {
            const lesson = findLesson(id)!;
            expect(lesson, id).toBeDefined();
            expect(lesson.plans).toContain(plan);
            expect(lesson.stage).toBe(stage);
          }
        }
      }
      expect(new Set(planRows.flatMap((row) => row.lessons))).toEqual(
        new Set(expectedIds[plan]),
      );
    }
    expect(periodFor(findLesson("kp-kernaufbau")!, "alt")).toBe(
      "Ph13 LB 4 (T) · Kernphysik",
    );
    expect(periodFor(findLesson("kp-kernaufbau")!, "abu")).toBe(
      "Ph13 LB 3 (ABU) · Kernphysik",
    );
  });

  it.each(LESSONS)(
    "$id has a worked example, feedback and reachable workshop",
    (lesson) => {
      expect(lesson.plans.length).toBeGreaterThan(0);
      expect(lesson.formulas?.length).toBeGreaterThan(2);
      expect(lesson.paragraphs.at(-1)).toMatch(/^Beispiel\. .{24}/);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      const workshop = lesson.workshop;
      expect(
        checkWorkshop(
          workshop,
          workshop.entries.map(() => -1),
        ),
      ).toEqual(workshop.entries.map(() => false));
      expect(
        checkWorkshop(
          workshop,
          workshop.entries.map((entry) => entry.target),
        ),
      ).toEqual(workshop.entries.map(() => true));
      expect(new Set(workshop.entries.map((entry) => entry.target)).size).toBe(
        workshop.categories.length,
      );
      for (const level of [1, 2] as Level[]) {
        const task = lesson.tasks[level];
        expect(task.model.length).toBeGreaterThan(30);
        expect(task.criteria).toHaveLength(3);
      }
      const guided = lesson.tasks[1];
      const transfer = lesson.tasks[2];
      expect(guided.prompt).not.toBe(transfer.prompt);
      expect(guided.model).not.toBe(transfer.model);
      expect(guided.criteria).not.toEqual(transfer.criteria);
      const learnerText = JSON.stringify([
        lesson.paragraphs,
        lesson.takeaway,
        lesson.quiz,
        lesson.tasks,
        workshop,
      ]);
      expect(learnerText).not.toMatch(/\d\.\d{1,2}(?!\d)|[= (]-\d/);
      expect(learnerText).not.toMatch(/Fachoberschule|FOS|Physik 12|Ph12/);
      // Indices and exponents are set by rich(); none of their markup is left over.
      const shown = [
        ...lesson.paragraphs,
        lesson.takeaway,
        ...(lesson.formulas ?? []),
        lesson.quiz.answer,
        guided.model,
        transfer.model,
        guided.prompt,
        transfer.prompt,
      ]
        .map(rich)
        .join(" ");
      expect(shown).not.toMatch(/[_^{}]/);
    },
  );

  it("cites sources that exist and the Lernbereich of every plan", () => {
    const urls = SOURCES.map((source) => source.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(new Set(SOURCES.map(({ id }) => id)).size).toBe(SOURCES.length);
    const used = new Set(LESSONS.flatMap((lesson) => lesson.sourceIds));
    expect(new Set(SOURCES.map(({ id }) => id))).toEqual(used);
    for (const source of SOURCES) expect(source.url).toMatch(/^https:\/\//);
    for (const lesson of LESSONS)
      for (const plan of lesson.plans) {
        const shown = sourcesForLesson(lesson, plan);
        expect(shown.length).toBeGreaterThanOrEqual(2);
        expect(shown.map(({ url }) => url)).toContain(
          `${CURRICULUM_URLS[plan]}#${areaFor(plan, lesson.stage)!.anchor}`,
        );
      }
  });
});

describe("Typography", () => {
  it("sets indices and exponents and leaves everything else alone", () => {
    expect(rich("½ m v_max² = e U_G")).toBe(
      "½ m v<sub>max</sub>² = e U<sub>G</sub>",
    );
    expect(rich("E_kin,max, E_n₂ und E_(n−1)")).toBe(
      "E<sub>kin,max</sub>, E<sub>n₂</sub> und E<sub>n−1</sub>",
    );
    expect(rich("e^{−λt} < ^{A}_{Z}X")).toBe(
      "e<sup>−λt</sup> &lt; <sup>A</sup><sub>Z</sub>X",
    );
  });
});

describe("ZAM cell", () => {
  it("has one atom and three different cards per pinned lesson", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.atoms.map((atom) => atom.slug)).toEqual(
      allIds.map((id) => `phbos13-${id}`),
    );
    const ids = new Set<string>();
    const slugs = new Set<string>();
    for (const [index, atom] of cell.atoms.entries()) {
      const id = allIds[index];
      const lesson = findLesson(id)!;
      expect(atom.source_link).toBe(lessonLink(id));
      expect(parseTrainingDeepLink(new URL(atom.source_link).hash)).toEqual({
        lessonId: id,
      });
      expect(atom.atom_uri).toBe(`urn:zam:atom:${atom.id}`);
      for (const prereq of atom.prerequisites)
        expect(ids.has(prereq.atom_id)).toBe(true);
      const official = atom.curricula.filter(
        (binding) => binding.provider === "lehrplanplus-bayern",
      );
      const tracks = [...new Set(lesson.plans.map(trackOf))];
      expect(official).toHaveLength(tracks.length);
      for (const [k, track] of tracks.entries()) {
        const plan = lesson.plans.find((entry) => trackOf(entry) === track)!;
        const area = areaFor(plan, lesson.stage)!;
        expect(official[k]).toMatchObject({
          school_type: "bos",
          grade: 13,
          subject: "physik",
          track,
          exam_relevant: track === "T",
          topic_code: `lb${area.lb}`,
          topic_title: area.title,
        });
      }
      expect(atom.practice_items.map((item) => item.tier)).toEqual([
        "tier1_fast",
        "tier1_fast",
        "tier2_synthesis",
      ]);
      for (const entry of [atom, ...atom.practice_items]) {
        expect(entry.id).toMatch(ulid);
        expect(ids.has(entry.id)).toBe(false);
        expect(slugs.has(entry.slug)).toBe(false);
        ids.add(entry.id);
        slugs.add(entry.slug);
        expect(entry).not.toHaveProperty("replaces");
      }
      for (const item of atom.practice_items) {
        expect(item.source_link).toBe(atom.source_link);
        expect(item.question.length).toBeGreaterThan(12);
        if (item.fast_check) {
          expect(item.fast_check.correct_index).toBe(0);
          expect(item.fast_check.options).toHaveLength(2);
          expect(item.fast_check.options[0]).toEqual(
            item.concept ?? item.concept_segments,
          );
          expect(item.fast_check.options[0]).not.toEqual(
            item.fast_check.options[1],
          );
        } else {
          expect(item.sample_solution?.length).toBeGreaterThan(40);
          // The answer is short; the worked reasoning stays in the solution.
          expect(item.concept!.length).toBeLessThan(170);
          expect(item.concept).not.toBe(item.sample_solution);
        }
      }
    }
    expect(cell).not.toHaveProperty("retired_items");
    expect(CELL_STATS).toEqual({
      lessons: cell.atoms.length,
      cards: cell.atoms.flatMap((atom) => atom.practice_items).length,
    });
  });
});
