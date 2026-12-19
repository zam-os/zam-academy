import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import contract from "./fixtures/public-contract.json";
import { findLesson, LESSONS, lehrplanLabel, lessonsFor, PLANS, SOURCES, STAGES, stageById, stagesFor } from "../src/curriculum";
import { diagramHtml } from "../src/diagrams";
import { FORMULAS } from "../src/formulas";
import type { Plan } from "../src/model/types";
import { completion, freshProgress, isComplete, keyOf, noteDocumented, parseProgress } from "../src/storage/progress";
import { canAcceptSelfAssessment, checkWorkshop } from "../src/workshop";
import { lessonLink, parseTrainingDeepLink } from "../src/zam/zam-link";
import { fmt, num, roundTo } from "../src/wirtschaft";

type Item = { id: string; slug: string; tier: string; source_link: string; concept?: string; concept_segments?: unknown[] };
const items = (atom: (typeof cell.atoms)[number]) => atom.practice_items as Item[];
const CARD_CONCEPTS = cell.atoms.flatMap((a) => items(a).map((i) => i.concept));

describe("curriculum contract", () => {
  it("covers every competence of the three Fachlehrpläne and every lesson", () => {
    const count = (c: string) => coverage.rows.filter((r) => r.curriculum === c).length;
    expect([count("bwr"), count("bwl"), count("vwl")]).toEqual([20, 24, 15]);
    expect(new Set(coverage.rows.flatMap((r) => r.lessons))).toEqual(new Set(LESSONS.map((l) => l.id)));
    expect(coverage.core_lessons).toBe(LESSONS.length);
    for (const row of coverage.rows) {
      expect(row.lessons.length).toBeGreaterThan(0);
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.evidence.length).toBeGreaterThan(30);
      for (const id of row.lessons) {
        const l = findLesson(id);
        expect(l, id).toBeDefined();
        if (!l) continue;
        for (const plan of row.plans as Plan[]) {
          expect(l.plans, `${id} in ${plan}`).toContain(plan);
          expect(stageById(l.stage).lb[plan], `${id} LB in ${plan}`).toBe(row.lb);
        }
        expect(stageById(l.stage).subject).toBe(row.subject);
      }
    }
  });
  it("gives every lesson of a plan a competence of that plan", () => {
    for (const plan of PLANS) {
      const covered = new Set(coverage.rows.filter((r) => r.plans.includes(plan)).flatMap((r) => r.lessons));
      expect(new Set(lessonsFor(plan).map((l) => l.id))).toEqual(covered);
    }
  });
  it("orders both plans by their own Lernbereiche", () => {
    expect(stagesFor("alt", "bwl").map((s) => s.id)).toEqual(["ja", "co", "pr", "pe"]);
    expect(stagesFor("neu", "bwl").map((s) => s.id)).toEqual(["ja", "mk", "pr", "co"]);
    expect(stagesFor("alt", "vwl").map((s) => s.id)).toEqual(stagesFor("neu", "vwl").map((s) => s.id));
    expect(lessonsFor("alt")).toHaveLength(46);
    expect(lessonsFor("neu")).toHaveLength(52);
    expect(LESSONS).toHaveLength(58);
    for (const plan of PLANS)
      for (const s of STAGES)
        if (s.lb[plan] !== undefined) {
          const curriculum = s.subject === "vwl" ? "vwl" : plan === "alt" ? "bwr" : "bwl";
          const area = coverage.areas.find((a) => a.curriculum === curriculum && a.lb === s.lb[plan]);
          expect(area?.hours, `${s.id}/${plan}`).toBe(s.hours[plan]);
        }
    expect(lehrplanLabel("co", ["alt", "neu"])).toBe("BwR 13 LB 2 (bis 2027/28) · BWL 13 LB 4 (ab 2028/29): Controlling");
  });
  it("pins lesson ids and the ids, slugs and links of 58 atoms and 174 cards", () => {
    expect(LESSONS.map((l) => l.id)).toEqual(contract.lessons);
    expect(cell.atoms.map((a) => ({ id: a.id, slug: a.slug, items: items(a).map((i) => ({ id: i.id, slug: i.slug })) }))).toEqual(contract.atoms);
    const ids = cell.atoms.flatMap((a) => [a.id, ...items(a).map((i) => i.id)]);
    expect(ids).toHaveLength(58 + 174);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
    expect("retired_items" in cell).toBe(false);
  });
  it("binds one atom per lesson to the Lernbereich of every plan it serves", () => {
    expect(cell.atoms.map((a) => a.source_link)).toEqual(LESSONS.map((l) => lessonLink(l.id)));
    cell.atoms.forEach((atom, i) => {
      const lesson = LESSONS[i];
      const stage = stageById(lesson.stage);
      const bindings = atom.curricula.filter((c) => c.provider === "lehrplanplus-bayern");
      const expected =
        stage.subject === "vwl"
          ? [{ subject: "vwl", topic_code: `lb${stage.lb.alt}`, exam_relevant: false }]
          : lesson.plans.map((p) => ({ subject: p === "alt" ? "bwr" : "bwl", topic_code: `lb${stage.lb[p]}`, exam_relevant: true }));
      expect(bindings).toHaveLength(expected.length);
      expected.forEach((e, k) => expect(bindings[k]).toMatchObject({ school_type: "bos", grade: 13, track: "W", ...e }));
      expect(items(atom).map((x) => x.tier)).toEqual(["tier1_fast", "tier1_fast", "tier2_synthesis"]);
      for (const x of items(atom)) {
        expect(x.source_link).toBe(atom.source_link);
        expect("replaces" in x).toBe(false);
        expect((x.concept === undefined) !== (x.concept_segments === undefined)).toBe(true);
      }
      const earlier = new Set(cell.atoms.slice(0, i).map((a) => a.id));
      for (const p of atom.prerequisites) expect(earlier.has(p.atom_id)).toBe(true);
    });
  });
});

describe("lesson content", () => {
  for (const lesson of LESSONS)
    it(`${lesson.id}: explanation, example, check, workshop, tasks and diagram`, () => {
      expect(lesson.paragraphs).toHaveLength(2);
      for (const p of lesson.paragraphs) expect(p.length).toBeGreaterThan(250);
      expect([lesson.intro, ...lesson.paragraphs, lesson.example, lesson.takeaway].join(" ")).not.toMatch(/<\/?[a-z]/i);
      expect(lesson.quiz.explanation.length).toBeGreaterThan(40);
      for (const e of lesson.workshop.entries) expect(e.feedback.length).toBeGreaterThan(10);
      expect(lesson.example.length).toBeGreaterThan(120);
      expect(lesson.takeaway.length).toBeGreaterThan(60);
      expect(CARD_CONCEPTS).not.toContain(lesson.takeaway);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);
      expect(lesson.sourceIds.length).toBeGreaterThan(0);
      for (const id of lesson.sourceIds) expect(SOURCES.some((s) => s.id === id), id).toBe(true);
      const { entries, categories } = lesson.workshop;
      expect(entries.length).toBeGreaterThanOrEqual(4);
      for (const e of entries) expect(categories[e.target], e.text).toBeDefined();
      expect(new Set(entries.map((e) => e.target)).size).toBeGreaterThan(1);
      for (let c = 0; c < categories.length; c++) expect(entries.some((e) => e.target === c), categories[c]).toBe(true);
      expect(checkWorkshop(lesson.workshop, entries.map((e) => e.target)).every(Boolean)).toBe(true);
      expect(checkWorkshop(lesson.workshop, []).some(Boolean)).toBe(false);
      for (const level of [1, 2] as const) {
        expect(lesson.tasks[level].model.length).toBeGreaterThan(200);
        expect(lesson.tasks[level].criteria).toHaveLength(3);
      }
      const html = diagramHtml(lesson.diagram);
      expect(html).not.toMatch(/undefined|NaN|…<\/tspan>/);
      for (const p of lesson.diagram.parts) expect(p.detail.length).toBeGreaterThan(20);
    });
  it("follows the German conventions: decimal comma, real minus, no leftovers of the reference", () => {
    const text = JSON.stringify(LESSONS.map(({ sourceIds: _, ...l }) => ({ ...l, diagram: { ...l.diagram, weights: 0 } }))) + JSON.stringify(FORMULAS);
    expect(text.match(/\d\.\d{1,2}(?!\d)/g)?.filter((x) => !/^[159]\.[159]$/.test(x)) ?? []).toEqual([]);
    expect(text).not.toMatch(/[\s"(=]-\d/);
    expect(text).not.toMatch(/Fachoberschule|Fachabitur|Wirtschaft 11|Wirtschaft 12|Klasse 11|Klasse 12|Berufsoberschule 12|Jahrgangsstufe 11|Jahrgangsstufe 12|FOS/);
    expect(text).not.toMatch(/\d(€|T€|%)/);
    expect(fmt(-12.5)).toBe("−12,50");
    expect(num(-3)).toBe("−3");
    expect(roundTo(1.005)).toBe(1.01);
  });
  it("cites each source at least once and offers formulas for every Lernbereich of both plans", () => {
    const used = new Set(LESSONS.flatMap((l) => l.sourceIds));
    expect(SOURCES.filter((s) => !used.has(s.id)).map((s) => s.id)).toEqual(["lp-vwl"]);
    for (const plan of PLANS)
      for (const s of [...stagesFor(plan, "bwl"), ...stagesFor(plan, "vwl")])
        expect(FORMULAS[s.id].some((f) => f.plans.includes(plan)), `${s.id}/${plan}`).toBe(true);
  });
});

describe("progress", () => {
  it("needs check, workshop, reasoning and three solved tasks", () => {
    const p = freshProgress();
    const id = "ja-kapitalwert";
    const key = keyOf(id, 1);
    p.quiz.push(id);
    p.workshop.push(id);
    p.assessed.push(key);
    p.drafts[key] = "Spätere Überschüsse sind heute weniger wert, weil Geld Zinsen bringt.";
    p.solved[key] = 2;
    expect(isComplete(p, id)).toBe(false);
    p.solved[key] = 3;
    expect(isComplete(p, id)).toBe(true);
    expect(completion(p)).toMatchObject({ done: 1, total: 46 });
    p.plan = "neu";
    expect(completion(p)).toMatchObject({ done: 1, total: 52 });
    expect(canAcceptSelfAssessment(p.drafts[key], [true, true, false])).toBe(false);
  });
  it("survives corrupt storage and keeps the chosen plan", () => {
    expect(parseProgress("bad")).toEqual(freshProgress());
    expect(parseProgress("[]")).toEqual(freshProgress());
    const p = parseProgress(
      JSON.stringify({
        active: "ep-welthandel",
        plan: "neu",
        quiz: ["ep-welthandel", "ep-welthandel", "bad"],
        drafts: { "ja-kapitalwert:1": "x".repeat(9000), bad: "x" },
        assessed: ["ja-kapitalwert:1", "mk-scoring:1"],
        solved: { "ja-kapitalwert:1": 900, "mk-scoring:1": -1 },
      }),
    );
    expect(p).toMatchObject({ active: "ep-welthandel", plan: "neu", quiz: ["ep-welthandel"], assessed: ["ja-kapitalwert:1"], solved: { "ja-kapitalwert:1": 3 } });
    expect(p.drafts["ja-kapitalwert:1"]).toHaveLength(8000);
    expect(parseProgress(JSON.stringify({ plan: "x" })).plan).toBe("alt");
  });
  it("reads lesson, level and plan from a link and ignores anything else", () => {
    expect(parseTrainingDeepLink("#lesson=mk-scoring&level=2", "?plan=neu")).toEqual({ lessonId: "mk-scoring", level: 2, plan: "neu" });
    expect(parseTrainingDeepLink("#lesson=<script>&level=7&plan=x")).toEqual({});
  });
  it("keeps a documented activity separate from lesson completion", () => {
    const p = freshProgress();
    const text = "x".repeat(25);
    p.note = { question: text, source: text, observation: text, conclusion: text, performed: false };
    expect(noteDocumented(p.note)).toBe(false);
    p.note.performed = true;
    expect(noteDocumented(p.note)).toBe(true);
    expect(completion(p).done).toBe(0);
  });
});
