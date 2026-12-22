import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import { CORE_LESSONS, findLesson, LESSONS, SOURCES, STAGES, TERMS } from "../src/curriculum";
import { FIGURES, renderFigure } from "../src/figures";
import {
  completion,
  freshProgress,
  isComplete,
  parseProgress,
  RESET_EPOCH_KEY,
  STORAGE_KEY,
  THEME_KEY,
  writingKey,
} from "../src/storage/progress";
import {
  canAcceptSelfAssessment,
  canReviewDraft,
  checkWorkshop,
  fmt,
  initialOrder,
  moveEntry,
  shuffle,
} from "../src/workshop";
import { renderWorkshopViz } from "../src/workshop-viz";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const PINNED_IDS = [
  "energie-saettigung-alltag",
  "trinken-koffein-alkohol",
  "upf-verarbeitungsgrad",
  "alltagsteller-makros",
  "mikronaehrstoffe-alltag",
  "kostformen-vegan-trends",
  "grenzen-essstoerungen-allergien",
  "zutatenliste-lmiv",
  "naehrwerttabelle-nutriscore",
  "budget-naehrstoffdichte",
  "einkaufs-umgebungsdesign",
  "basisvorrat-komponenten",
  "feierabend-low-energy",
  "gar-kuehl-sicherheit",
  "naehrstoffschonung-acrylamid",
  "schwangerschaft-beikost",
  "sicherheit-kleinkind-essen",
  "getraenke-quetschies-brotdose",
  "verantwortungsteilung-satter",
  "picky-eating-ohne-druck",
  "baukasten-familienessen",
  "familien-wochenrhythmus",
] as const;

const ULID_RE = /^[0-9A-HJKMNP-TV-Z]{26}$/;

describe("curriculum & German learner-text conventions", () => {
  it("pins all 22 semantic lesson IDs for Vollausbau (LB 1–LB 6) and attaches all 8 flagship labs", () => {
    expect(LESSONS.map((l) => l.id)).toEqual([...PINNED_IDS]);
    expect(CORE_LESSONS).toHaveLength(22);
    expect(STAGES.map((s) => s.lb)).toEqual([1, 2, 3, 4, 5, 6]);
    const labs = LESSONS.map((l) => l.lab).filter(Boolean);
    expect(labs).toEqual([
      "drinks",
      "plate",
      "micronutrients",
      "label",
      "budget",
      "kitchen",
      "child-safety",
      "family-table",
    ]);
  });

  it("ensures every lesson has figure, quiz, workshop, two distinct task levels and valid sources", () => {
    const sourceIds = new Set(SOURCES.map((s) => s.id));
    const usedSources = new Set<string>();
    for (const lesson of LESSONS) {
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(3);
      expect(lesson.takeaway.length).toBeGreaterThan(20);
      expect(FIGURES[lesson.figureId]).toBeDefined();
      expect(renderFigure(lesson.figureId, 0)).toContain("<svg");
      expect(renderFigure(lesson.figureId, 2)).toContain("<svg");

      expect(lesson.quiz.wrong).toHaveLength(2);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);

      expect(lesson.workshop.entries.length).toBeGreaterThanOrEqual(4);
      if (lesson.workshop.kind === "timeline") {
        for (const entry of lesson.workshop.entries) {
          expect(entry.text).not.toMatch(/^\d+\./);
        }
        const order = initialOrder(lesson.workshop, lesson.id);
        expect(checkWorkshop(lesson.workshop, order).every(Boolean)).toBe(false);
        const solved = lesson.workshop.entries.map((_, i) => i);
        expect(checkWorkshop(lesson.workshop, solved).every(Boolean)).toBe(true);
        expect(renderWorkshopViz(lesson, order, null)).toContain("<svg");
      } else {
        const cats = lesson.workshop.categories ?? [];
        expect(cats.length).toBeGreaterThanOrEqual(3);
        const solved = lesson.workshop.entries.map((e) => e.target);
        expect(solved.every((t) => t >= 0 && t < cats.length)).toBe(true);
        expect(checkWorkshop(lesson.workshop, solved).every(Boolean)).toBe(true);
        const displayOrder = shuffle(
          lesson.workshop.entries.map((_, i) => i),
          `${lesson.id}:work`,
        );
        const firstOnly = lesson.workshop.entries.map(() => -1);
        firstOnly[displayOrder[0]] = 0;
        const svg = renderWorkshopViz(lesson, firstOnly, null, displayOrder);
        expect(svg).toContain("Fall 1 ●");
        expect(svg).toContain("Fall 2 ○");
      }

      for (const level of [1, 2] as const) {
        const task = lesson.tasks[level];
        expect(task.prompt.length).toBeGreaterThan(30);
        expect(task.hints).toHaveLength(3);
        expect(task.criteria).toHaveLength(3);
        expect(task.model.length).toBeGreaterThan(40);
      }
      expect(lesson.tasks[1].prompt).not.toBe(lesson.tasks[2].prompt);
      expect(lesson.tasks[1].model).not.toBe(lesson.tasks[2].model);

      expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(1);
      for (const sid of lesson.sourceIds) {
        expect(sourceIds.has(sid)).toBe(true);
        usedSources.add(sid);
      }
    }
    expect(usedSources.size).toBe(SOURCES.length);
    expect(SOURCES.length).toBe(76);
    expect(TERMS.length).toBeGreaterThanOrEqual(24);
  });

  it("includes all mandatory Stufe-1, Stufe-2 and Stufe-3 safety guardrails and follows German prose rules (including hints)", () => {
    const allTexts: string[] = [];
    for (const l of LESSONS) {
      allTexts.push(
        l.title,
        l.subtitle,
        l.intro,
        ...l.paragraphs,
        l.takeaway,
        l.safetyNote?.title ?? "",
        l.safetyNote?.body ?? "",
        l.quiz.question,
        l.quiz.answer,
        ...l.quiz.wrong,
        l.quiz.explanation,
        l.workshop.title,
        l.workshop.instruction,
        ...l.workshop.entries.flatMap((e) => [e.text, e.feedback]),
        l.tasks[1].prompt,
        ...l.tasks[1].hints,
        l.tasks[1].model,
        ...l.tasks[1].criteria,
        l.tasks[2].prompt,
        ...l.tasks[2].hints,
        l.tasks[2].model,
        ...l.tasks[2].criteria,
      );
    }
    const joined = allTexts.join("\n");
    expect(joined).not.toMatch(/\bpreview\b|Vorschau/i);
    expect(joined).not.toMatch(/\d\.\d/);
    expect(joined).not.toMatch(/(?:^|\s)-\d/);
    expect(joined).toContain("essstoerungen.bioeg.de");
    expect(joined).toContain("200 mg Koffein");
    expect(joined).toContain("Energy-Drinks");
    expect(joined).toContain("Vitamin-B12-Präparat");
    expect(joined).toContain("400 mg Natrium");
    expect(joined).toContain("112");
    expect(joined).toContain("Verbraucherzentrale Baden-Württemberg");
    expect(joined).toContain("800 µg");
    expect(joined).toContain("150 µg");
    expect(joined).toContain("§ 20 SGB V");
    expect(joined).toContain("§ 43 SGB V");
    expect(joined).toContain("70 °C");
    expect(joined).toContain("60 °C");
    expect(joined).toContain("180 °C");
    expect(joined).toContain("120 °C");
    expect(joined).toContain("Autoinjektor");
    expect(joined).toContain("12. Schwangerschaftswoche");
    expect(joined).toContain("15 g");
    expect(joined).toContain("10 bis 60 °C");
    expect(joined).toContain("5 bis 60 °C");
    expect(joined).toContain("Vergolden statt verkohlen");
    expect(joined).toContain("Clostridium botulinum");
    expect(joined).toContain("fein gerieben");
    expect(joined).toContain("längs geviertelt");
    expect(joined).toContain("90 °C");
    expect(joined).toContain("Rückenschläge");
    expect(joined).toContain("Bruststöße");
    expect(joined).toContain("Bauchstöße");
    expect(joined).toContain("Erste Hilfe am Kind");
    expect(joined).toContain("Blauschimmelkäse");
    expect(joined).toContain("50 µg Jod");
    expect(joined).toContain("100 µg Jod/Tag");
    expect(joined).toContain("820 ml");
    expect(joined).toContain("Quetschbeutel");
    expect(joined).toContain("Verantwortungsteilung");
    expect(joined).toContain("Galloway");
    expect(joined).toContain("Birch");
    expect(joined).toContain("Nekitsing");
    expect(joined).toContain("30 Studien");
    expect(joined).toContain("44 Interventionsarmen");
    expect(joined).toContain("4 017");
    expect(joined).toContain("Dallacker");
    expect(joined).not.toContain("4 × 3");
    expect(joined).not.toContain("Wegwurfpflicht");
    expect(joined).not.toMatch(/\*[A-Za-zÄÖÜäöü]/);
    // Regression guard: Marktcheck Kinderlebensmittel 2025 must not be cited for Grundpreis
    const brotdoseLesson = findLesson("getraenke-quetschies-brotdose")!;
    expect(brotdoseLesson.paragraphs.join(" ")).not.toContain("Grundpreis");
  });

  it("formats German decimals with comma and real minus sign", () => {
    expect(fmt(3.5)).toBe("3,5");
    expect(fmt(-12.5)).toBe("−12,5");
    expect(fmt(-0)).toBe("0");
  });
});

describe("coverage.json & cell.json contracts", () => {
  it("maps every lesson and every app source cleanly to coverage.json", () => {
    expect(coverage.core_lessons).toBe(LESSONS.length);
    const covered = new Set<string>();
    for (const row of coverage.rows) {
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        expect(findLesson(id)).toBeDefined();
        covered.add(id);
      }
    }
    expect(covered.size).toBe(LESSONS.length);

    expect(coverage.sources.map((s) => s.id)).toEqual(SOURCES.map((s) => s.id));
    for (const src of coverage.sources) {
      expect(src.url.startsWith("https://")).toBe(true);
      expect(src.title.length).toBeGreaterThan(5);
    }
  });

  it("validates cell.json atoms, independent random ULIDs, prerequisites, tier2 solutions and distractors", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.version).toBe("2026.12.3");
    expect(cell.atoms).toHaveLength(LESSONS.length);
    const totalCards = cell.atoms.reduce((sum, atom) => sum + atom.practice_items.length, 0);
    expect(totalCards).toBe(88);

    const atomIds = new Set(cell.atoms.map((a) => a.id));
    const seenIds = new Set<string>();
    const entropyPrefixes = new Set<string>();
    const atomLinks = new Set<string>();

    for (const atom of cell.atoms) {
      expect(atom.id).toMatch(ULID_RE);
      expect(seenIds.has(atom.id)).toBe(false);
      seenIds.add(atom.id);
      entropyPrefixes.add(atom.id.slice(10, 18));
      expect(atom.typical_age_min).toBe(18);
      expect(atom.curricula[0]?.provider).toBe("zam-academy");
      expect(atom.curricula[0]?.subject).toBe("gesunde-ernaehrung");
      expect(["etappe-1", "etappe-2", "etappe-3", "etappe-4", "etappe-5", "etappe-6"]).toContain(
        atom.curricula[0]?.topic_code,
      );
      expect(atom.practice_items.length).toBe(4);
      atomLinks.add(atom.source_link);

      for (const pre of atom.prerequisites) {
        expect(atomIds.has(pre.atom_id)).toBe(true);
        expect(pre.rationale.length).toBeGreaterThan(15);
      }

      for (const item of atom.practice_items) {
        expect(item.id).toMatch(ULID_RE);
        expect(seenIds.has(item.id)).toBe(false);
        seenIds.add(item.id);
        entropyPrefixes.add(item.id.slice(10, 18));
        expect(item.source_link).toBe(atom.source_link);
        expect(item.choice_distractors).toHaveLength(2);
        for (const d of item.choice_distractors) {
          expect(d.reason.length).toBeGreaterThan(10);
        }
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0]).toBe(item.concept);
        } else {
          expect(item.sample_solution.length).toBeGreaterThan(20);
        }
      }
    }

    // All 110 ULIDs (22 atoms + 88 cards) must carry independent random entropy
    expect(seenIds.size).toBe(110);
    expect(entropyPrefixes.size).toBe(110);

    for (const lesson of LESSONS) {
      expect(atomLinks.has(lessonLink(lesson.id))).toBe(true);
    }
  });
});

describe("storage, deep links & workshop helpers", () => {
  it("uses unique storage, reset-epoch and theme keys for gesunde-ernaehrung", () => {
    expect(STORAGE_KEY).toBe("gesunde_ernaehrung_progress_v1");
    expect(RESET_EPOCH_KEY).toBe("gesunde_ernaehrung_reset_epoch_v1");
    expect(THEME_KEY).toBe("gesunde_ernaehrung_theme");
  });

  it("parses valid deep links and ignores malformed values", () => {
    expect(parseTrainingDeepLink("#lesson=trinken-koffein-alkohol&level=2")).toEqual({
      lessonId: "trinken-koffein-alkohol",
      level: 2,
    });
    expect(parseTrainingDeepLink("#view=reference")).toEqual({ view: "reference" });
    expect(parseTrainingDeepLink("#lesson=../bad")).toEqual({});
  });

  it("tracks lesson completion and validates self-assessment thresholds", () => {
    const p = freshProgress();
    const id = LESSONS[0].id;
    expect(isComplete(p, id)).toBe(false);
    expect(canReviewDraft("zu kurz")).toBe(false);
    expect(canAcceptSelfAssessment("Ein ausreichend langer erklärender Satz.", [true, true, false])).toBe(false);
    expect(canAcceptSelfAssessment("Ein ausreichend langer erklärender Satz.", [true, true, true])).toBe(true);

    p.quizDone.push(id);
    p.workshopDone.push(id);
    const key = writingKey(id, 1);
    p.drafts[key] = "Niedrige Energiedichte und Vollkorn halten stabiler satt als Weißmehl.";
    p.assessedDrafts[key] = p.drafts[key]!;
    p.writingDone.push(key);
    expect(isComplete(p, id)).toBe(true);
    expect(completion(p).completed).toBe(1);

    const restored = parseProgress(JSON.stringify(p));
    expect(isComplete(restored, id)).toBe(true);
    expect(moveEntry([0, 1, 2], 1, -1)).toEqual([1, 0, 2]);
  });
});
