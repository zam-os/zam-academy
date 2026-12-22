import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import {
  CORE_LESSONS,
  findLesson,
  findRef,
  HELPLINES,
  LESSONS,
  refIdsOf,
  SOURCES,
  STAGES,
  STUDIES_WITHOUT_PAGE,
  TERMS,
} from "../src/curriculum";
import { FIGURES, renderFigure } from "../src/figures";
import { LAB_REFS } from "../src/labs";
import { HABIT_DAYS, habitCurve } from "../src/figures/lb6";
import type { Lesson } from "../src/model/types";
import { FRICTION_TASKS } from "../src/models/friction-lab";
import { claimsHtml, EVIDENCE, refsHtml } from "../src/refs";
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
  workshopStatus,
} from "../src/workshop";
import { renderWorkshopViz } from "../src/workshop-viz";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const PINNED_IDS = [
  "erholungsparadox-teufelskreis",
  "muedigkeit-richtig-lesen",
  "willenskraft-und-umgebung",
  "warnzeichen-und-hilfe",
  "aufschieben-gefuehle",
  "erster-handgriff",
  "wenn-dann-plaene",
  "zeit-fristen-streichen",
  "medien-erholung-oder-flucht",
  "serien-spiele-schlusspunkt",
  "smartphone-umgebung",
  "feierabend-alkohol",
  "vier-erholungserfahrungen",
  "pausen-mikropausen",
  "bewegung-natur",
  "menschen-hobby-sinn",
  "feierabend-uebergang",
  "offene-aufgaben-gruebeln",
  "zubettgehen-sekundenschlaf",
  "gewohnheiten-schlechte-tage",
  "wochenrhythmus-neustart",
  "belastung-senken-rechte",
] as const;

const ULID_RE = /^[0-9A-HJKMNP-TV-Z]{26}$/;

/** Every text of a lesson that a learner reads. */
const learnerTexts = (l: Lesson): string[] => [
  l.title,
  l.subtitle,
  l.intro,
  ...l.paragraphs.flatMap((p) => [p.text, ...p.claims.map((c) => c.statement)]),
  l.takeaway,
  ...(l.safetyNotes ?? []).flatMap((n) => [n.title, n.body]),
  l.quiz.question,
  l.quiz.answer,
  ...l.quiz.wrong,
  l.quiz.explanation,
  l.workshop.title,
  l.workshop.instruction,
  ...(l.workshop.categories ?? []),
  ...l.workshop.entries.flatMap((e) => [e.text, e.feedback]),
  ...([1, 2] as const).flatMap((level) => [l.tasks[level].prompt, ...l.tasks[level].hints, l.tasks[level].model, ...l.tasks[level].criteria]),
];
const textOf = (id: string): string => learnerTexts(findLesson(id)!).join("\n");
const cardTexts = cell.atoms.flatMap((a) =>
  a.practice_items.flatMap((i) => [i.question, i.concept, i.sample_solution, ...i.choice_distractors.flatMap((d) => [d.text, d.reason]), ...(i.fast_check?.options ?? [])]),
);
const figureTexts = Object.keys(FIGURES).flatMap((id) => FIGURES[id]!.parts.map((_, i) => renderFigure(id, i).replace(/<[^>]*>/g, "\n")));
const everything = [...LESSONS.flatMap(learnerTexts), ...cardTexts, ...figureTexts, ...TERMS.map((t) => JSON.stringify(t))].join("\n");

/** Checks that all parts appear in this order. */
const expectInOrder = (text: string, parts: readonly string[]): void => {
  let last = -1;
  for (const part of parts) {
    const at = text.indexOf(part, last + 1);
    expect(at, part).toBeGreaterThan(last);
    last = at;
  }
};

describe("curriculum & German learner-text conventions", () => {
  it("pins all 22 semantic lesson IDs (LB 1 to LB 6) and attaches the 8 main labs", () => {
    expect(LESSONS.map((l) => l.id)).toEqual([...PINNED_IDS]);
    expect(CORE_LESSONS).toHaveLength(22);
    expect(LESSONS.map((l) => l.lb)).toEqual([1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 6, 6, 6]);
    expect(STAGES.map((s) => [s.lb, s.topicCode, s.title])).toEqual([
      [1, "etappe-1", "Erschöpfung verstehen"],
      [2, "etappe-2", "Anfangen statt aufschieben"],
      [3, "etappe-3", "Scheinerholung erkennen"],
      [4, "etappe-4", "Echte Erholung"],
      [5, "etappe-5", "Feierabend & Abend"],
      [6, "etappe-6", "Stabil bleiben & Belastung senken"],
    ]);
    expect(LESSONS.map((l) => l.lab).filter(Boolean)).toEqual([
      "recovery-model",
      "help-guide",
      "start-friction",
      "if-then-plan",
      "media-friction",
      "recovery-mix",
      "rest-planner",
      "load-balance",
    ]);
  });

  it("gives every lesson a figure, a quiz, a workshop and two distinct task levels", () => {
    expect(new Set(LESSONS.map((l) => l.figureId)).size).toBe(LESSONS.length);
    expect(Object.keys(FIGURES).sort()).toEqual(LESSONS.map((l) => l.figureId).sort());
    for (const lesson of LESSONS) {
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(4);
      expect(lesson.takeaway.length).toBeGreaterThan(20);
      FIGURES[lesson.figureId]!.parts.forEach((_, i) => expect(renderFigure(lesson.figureId, i)).toContain("<svg"));

      expect(lesson.quiz.wrong).toHaveLength(2);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);

      expect(lesson.workshop.entries.length).toBeGreaterThanOrEqual(4);
      for (const entry of lesson.workshop.entries) expect(entry.feedback).not.toMatch(/^Richtig:/i);
      if (lesson.workshop.kind === "timeline") {
        for (const entry of lesson.workshop.entries) expect(entry.text).not.toMatch(/^\d+\./);
        const order = initialOrder(lesson.workshop, lesson.id);
        expect(checkWorkshop(lesson.workshop, order).every(Boolean)).toBe(false);
        const solved = lesson.workshop.entries.map((_, i) => i);
        expect(checkWorkshop(lesson.workshop, solved).every(Boolean)).toBe(true);
        expect(renderWorkshopViz(lesson, order, null)).toContain("<svg");
      } else {
        const cats = lesson.workshop.categories ?? [];
        expect(cats.length).toBeGreaterThanOrEqual(3);
        const solved = lesson.workshop.entries.map((e) => e.target);
        // Every category is the answer at least once.
        expect([...new Set(solved)].sort()).toEqual(cats.map((_, i) => i));
        expect(checkWorkshop(lesson.workshop, solved).every(Boolean)).toBe(true);
        const displayOrder = shuffle(lesson.workshop.entries.map((_, i) => i), `${lesson.id}:work`);
        const firstOnly = lesson.workshop.entries.map(() => -1);
        firstOnly[displayOrder[0]!] = 0;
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
    }
    expect(TERMS.length).toBeGreaterThanOrEqual(12);
  });

  it("backs every paragraph and every safety note with a source whose page was checked", () => {
    const linked = new Set(SOURCES.map((s) => s.id));
    const known = new Set([...linked, ...STUDIES_WITHOUT_PAGE.map((s) => s.id)]);
    expect(known.size).toBe(SOURCES.length + STUDIES_WITHOUT_PAGE.length);
    expect(new Set(SOURCES.map((s) => s.url)).size).toBe(SOURCES.length);
    for (const s of SOURCES) expect(s.url).toMatch(/^https:\/\//);
    // Studies without a page we could check are named, never linked.
    for (const s of STUDIES_WITHOUT_PAGE) {
      expect(s).not.toHaveProperty("url");
      expect(refsHtml([s.id])).not.toContain("<a ");
    }

    const used = new Set<string>();
    for (const l of LESSONS) {
      for (const p of l.paragraphs) {
        expect(p.claims.length, l.id).toBeGreaterThan(0);
        for (const c of p.claims) {
          expect(Object.keys(EVIDENCE)).toContain(c.kind);
          expect(c.refs.some((id) => linked.has(id)), `${l.id}: ${c.statement}`).toBe(true);
          expect(claimsHtml([c])).toContain(EVIDENCE[c.kind].label);
        }
      }
      for (const n of l.safetyNotes ?? []) expect(n.refs.some((id) => linked.has(id)), n.title).toBe(true);
      expect(refIdsOf(l).length, l.id).toBeGreaterThanOrEqual(3);
      refIdsOf(l).forEach((id) => used.add(id));
    }
    for (const refs of Object.values(LAB_REFS)) refs.forEach((id) => used.add(id));
    for (const id of used) {
      expect(known.has(id), id).toBe(true);
      expect(findRef(id), id).toBeDefined();
    }
    expect([...known].filter((id) => !used.has(id))).toEqual([]);
  });

  it("writes German decimals, real minus signs and no leftovers", () => {
    expect(everything).not.toMatch(/\bpreview\b|Vorschau/i);
    expect(everything).not.toMatch(/\d\.\d/);
    expect(everything).not.toMatch(/(?:^|\s)-\d/);
    expect(everything).not.toMatch(/\*[A-Za-zÄÖÜäöü]/);
    expect(everything).not.toMatch(/undefined|NaN|100 %/);
    expect(everything).not.toMatch(/Baby|Kinderschlaf|Eltern-Energie/);
    expect(fmt(3.5)).toBe("3,5");
    expect(fmt(-12.5)).toBe("−12,5");
    expect(fmt(-0)).toBe("0");
  });

  it("does not give any quick check away by answer length", () => {
    const longest = (l: Lesson) => Math.max(...l.quiz.wrong.map((w) => w.length));
    const shortest = (l: Lesson) => Math.min(...l.quiz.wrong.map((w) => w.length));
    // With three options the right one is the longest in about a third of the lessons by chance.
    const third = LESSONS.length / 3;
    expect(LESSONS.filter((l) => l.quiz.answer.length >= longest(l)).length).toBeLessThanOrEqual(third);
    expect(LESSONS.filter((l) => l.quiz.answer.length <= shortest(l)).length).toBeLessThanOrEqual(third);
    for (const l of LESSONS) {
      expect(l.quiz.answer.length / longest(l), l.id).toBeLessThanOrEqual(1.05);
      expect(Math.min(l.quiz.answer.length, shortest(l)) / longest(l), l.id).toBeGreaterThanOrEqual(0.85);
    }
  });
});

describe("safety and honesty of the content", () => {
  it("puts the four safety notes of the warning-sign lesson first, the most urgent one on top", () => {
    const lesson = findLesson("warnzeichen-und-hilfe")!;
    expect(lesson.safetyFirst).toBe(true);
    const notes = lesson.safetyNotes!;
    expect(notes).toHaveLength(4);
    const [suicide, alcohol, driving, twoWeeks] = notes.map((n) => `${n.title}\n${n.body}`);
    expectInOrder(suicide!, ["Suizid", "112", "0800 1110111"]);
    expectInOrder(alcohol!, ["Krampfanfall", "Verwirrtheit", "112"]);
    expect(alcohol).toMatch(/nicht allein/);
    expectInOrder(driving!, ["sofort sicher an", "10 bis 20 Minuten schlafen", "noch schläfrig", "gibst die Fahrt ab"]);
    expect(driving).toMatch(/Kaffee, frische Luft und Musik er/);
    expect(twoWeeks).toMatch(/zwei Wochen/);
    expect(twoWeeks).toMatch(/Diagnose/);
    // Other lessons show their note after the text.
    for (const l of LESSONS) if (l.id !== lesson.id) expect(l.safetyFirst ?? false).toBe(false);
    expect(LESSONS.filter((l) => l.safetyNotes?.length).map((l) => l.id)).toEqual([
      "muedigkeit-richtig-lesen",
      "warnzeichen-und-hilfe",
      "aufschieben-gefuehle",
      "serien-spiele-schlusspunkt",
      "feierabend-alkohol",
      "bewegung-natur",
      "feierabend-uebergang",
      "offene-aufgaben-gruebeln",
      "zubettgehen-sekundenschlaf",
      "belastung-senken-rechte",
    ]);
  });

  it("states the limits of the lessons on alcohol, gaming and exercise", () => {
    const [withdrawal, pills] = findLesson("feierabend-alkohol")!.safetyNotes!.map((n) => `${n.title}\n${n.body}`);
    expectInOrder(withdrawal!, ["hört nicht allein", "lebensgefährlich", "zuerst in eine Arztpraxis", "Krampfanfall", "Verwirrtheit", "sofort 112", "0221 892031"]);
    expect(pills).toMatch(/Schlafmittel nie zusammen/);
    const quitting = findLesson("feierabend-alkohol")!.tasks[2].model;
    expectInOrder(quitting, ["nicht allein", "Krampfanfällen", "lebensgefährlich", "Hausarztpraxis", "112"]);
    // Nothing here sells alcohol as a sleeping aid or names a safe amount.
    expect(textOf("feierabend-alkohol")).toContain("Eine sichere Menge gibt es nicht.");
    const alcohol = textOf("feierabend-alkohol");
    expect(alcohol).toMatch(/Bei kleinen widersprechen sie sich/);
    expect(alcohol).toContain("Schneller eingeschlafen heißt aber nicht besser geschlafen.");
    expect(alcohol).not.toMatch(/eingeschlafen (wurde|sind die Leute) erst/);
    // 20 g covers practices and emergency departments together (Kaner 2018, analysis 1.10).
    expect(alcohol).toMatch(/34 Studien aus Hausarztpraxen und Notaufnahmen[^.]*20 g[^.]*\. In den Studien aus Hausarztpraxen waren es 26 g/);
    const wine = findLesson("feierabend-alkohol")!.workshop.entries.find((e) => e.text.startsWith("Schon ein Glas Wein"))!;
    expect(wine.target).toBe(1);

    const gaming = textOf("serien-spiele-schlusspunkt");
    expect(gaming).toMatch(/Kontrolle über das Spielen fehlt.*verdrängt.*trotz Schäden.*deutlich darunter leiden.*in der Regel über mindestens zwölf Monate/s);
    expect(findLesson("serien-spiele-schlusspunkt")!.safetyNotes![0]!.body).toMatch(/klären Fachleute/);
    for (const [, months] of `${everything} ${JSON.stringify([TERMS, cell])}`.matchAll(/mindestens (\S+) Monate/g)) expect(months).toBe("zwölf");

    const [stop] = findLesson("bewegung-natur")!.safetyNotes!.map((n) => n.body);
    expectInOrder(stop!, ["Schmerz oder Druck in der Brust", "leicht", "Atemnot", "Hör auf", "112", "schone dich", "Hausarztpraxis"]);
    expect(stop).not.toMatch(/[Ss]tarker Schmerz/);
  });

  it("keeps cause and correlation apart in the lessons on recovery", () => {
    const claims = LESSONS.filter((l) => l.lb >= 3).flatMap((l) => l.paragraphs.flatMap((p) => p.claims));
    const kindsOf = (id: string) => new Set(claims.filter((c) => c.refs.includes(id)).map((c) => c.kind));
    for (const id of ["valkenburg-2022", "collins-2014", "bennett-2018", "tenbrummelhuis-2012", "white-2019", "mak-2023", "sharif-2021", "wendsche-2017", "aeon-2021", "grant-2025", "dai-2014", "lally-2010", "thoerel-2022", "kroese-2014", "fritz-2010"]) {
      expect([...kindsOf(id)], id).toEqual(["association"]);
    }
    for (const id of ["schaffner-2025", "allcott-2022", "gruening-2023", "stothart-2015", "loy-2013", "wender-2022", "kaner-2018", "scullin-2018", "schmidt-2023-lehrkraefte", "schmidt-2023-mcii", "panagioti-2017"]) {
      expect([...kindsOf(id)], id).toEqual(["experiment"]);
    }
    expect(textOf("medien-erholung-oder-flucht")).toMatch(/Die meisten fanden den behaupteten Unterschied nicht/);
    // Studies that also back a piece of advice: what they found is still labelled as what it is.
    for (const id of ["syrek-2017", "singh-2024"]) {
      expect([...kindsOf(id)].sort(), id).toEqual(["association", "recommendation"]);
    }
    for (const id of ["smit-2016", "masicampo-2011"]) expect([...kindsOf(id)].sort(), id).toEqual(["experiment", "recommendation"]);
    // Interviews and practical guides carry advice, never a measured effect.
    for (const id of ["nauts-2019", "nauts-2016", "vbg-erreichbarkeit", "dguv-erholungszeiten", "spektrum-bett", "cleveland-bett", "gvat-erholung", "tk-zeitmanagement", "bpr-ueberlastung", "komnet-fahrzeit"]) {
      expect([...kindsOf(id)], id).toEqual(["recommendation"]);
    }
    // Statutes and rulings are neither advice nor a finding: a duty must not look optional.
    const isLaw = (id: string) => /^(arbzg|arbschg|arbmedvv|burlg|sgb|stgb|bag)-/.test(id) || id.startsWith("sgb");
    for (const c of claims) {
      if (c.refs.every(isLaw)) expect(c.kind, c.statement).toBe("law");
      if (c.kind === "law") expect(c.refs.every(isLaw), c.statement).toBe(true);
      if (/§/.test(c.statement)) expect(c.kind, c.statement).toBe("law");
    }
    expect(claims.filter((c) => c.kind === "law")).toHaveLength(13);
    // A model built from collected theories is no measured association.
    expect([...kindsOf("newman-2014")]).toEqual(["recommendation"]);
    const phone = textOf("smartphone-umgebung");
    expect(phone).toContain("119 von 467 Personen");
    expect(phone).toMatch(/Ob ein bereitgelegter Ersatz beim Durchhalten hilft, hat der Versuch nicht geprüft/);
    expect(phone).toMatch(/Zusatzversuch prüfte die Bausteine einzeln, und zwar vor Videoclips/);
    expect(textOf("smartphone-umgebung")).toContain("Der Erfinder der App hat an der Studie mitgearbeitet.");
    expect(textOf("bewegung-natur")).toMatch(/keine Dosis/);
    expect(everything).not.toMatch(/Digital Detox|Glückshormon|Sucht(stoff|droge) Handy/i);
  });

  it("keeps workshop, model answer and takeaway of the series lesson in the same order", () => {
    const lesson = findLesson("serien-spiele-schlusspunkt")!;
    const steps = [...lesson.workshop.entries].sort((a, b) => a.target - b.target).map((e) => e.text);
    expect(steps[0]).toContain("nimmt sich zwei Folgen vor");
    expect(steps[1]).toContain("automatische Wiedergabe aus");
    expectInOrder(lesson.tasks[1].model, ["legt zuerst zwei Folgen fest", "Dann", "automatische Wiedergabe aus"]);
    expectInOrder(lesson.takeaway, ["Leg das Ende vorher fest", "automatische Wiedergabe aus"]);
  });

  it("pins the solutions of the workshops from LB 3 on", () => {
    const solutions = Object.fromEntries(LESSONS.filter((l) => l.lb >= 3).map((l) => [l.id, l.workshop.entries.map((e) => e.target).join("")]));
    expect(solutions).toEqual({
      "medien-erholung-oder-flucht": "001122",
      "serien-spiele-schlusspunkt": "01234",
      "smartphone-umgebung": "001123",
      "feierabend-alkohol": "001122",
      "vier-erholungserfahrungen": "011223",
      "pausen-mikropausen": "001122",
      "bewegung-natur": "011233",
      "menschen-hobby-sinn": "001223",
      "feierabend-uebergang": "001122",
      "offene-aufgaben-gruebeln": "001122",
      "zubettgehen-sekundenschlaf": "001122",
      "gewohnheiten-schlechte-tage": "001122",
      "wochenrhythmus-neustart": "01234",
      "belastung-senken-rechte": "001122",
    });
  });

  it("tells the learner whether an order or an assignment is right", () => {
    expect(workshopStatus("timeline", [true, true])).toEqual({ tone: "ok", text: "Die Reihenfolge stimmt." });
    expect(workshopStatus("classify", [true, true])).toEqual({ tone: "ok", text: "Alle Fälle richtig gelöst." });
    for (const kind of ["timeline", "classify"] as const) {
      expect(workshopStatus(kind, [true, false]).tone).toBe("warn");
      expect(workshopStatus(kind, null).tone).toBeNull();
    }
    expect(workshopStatus("timeline", null).text).toMatch(/^Bring alle Schritte/);
    expect(workshopStatus("classify", null).text).toMatch(/^Ordne alle Einträge zu/);
  });

  it("quotes the legal rest breaks exactly", () => {
    const text = findLesson("pausen-mikropausen")!.paragraphs[3]!.text;
    expect(text).toMatch(/mehr als sechs Stunden arbeitet, hat 30 Minuten Ruhepause, bei mehr als neun Stunden 45 Minuten/);
    expect(text).toMatch(/Abschnitte von mindestens 15 Minuten/);
    expect(text).toMatch(/Tarifverträge können davon abweichen/);
    expect(textOf("pausen-mikropausen")).not.toMatch(/ausnahmslos|immer 30 Minuten/);
  });

  it("keeps help lines around the clock apart from those with fixed hours", () => {
    const is247 = (nr: string) => HELPLINES.find((h) => h.contact.includes(nr))?.is24_7;
    for (const nr of ["112", "0800 1110111", "116 117"]) expect(is247(nr), nr).toBe(true);
    for (const nr of ["0800 3344533", "0221 892031", "01806 313031"]) expect(is247(nr), nr).toBe(false);
    for (const h of HELPLINES) {
      expect(h.availability.startsWith("24/7")).toBe(h.is24_7);
      expect(h.url).toMatch(/^https:\/\//);
    }
    expect(HELPLINES[0]!.contact).toBe("112");
  });

  it("says what each cited figure measures and never advises waiting for the next stop", () => {
    const statements = LESSONS.flatMap((l) => l.paragraphs.flatMap((p) => p.claims));
    const bianchi = statements.find((c) => c.refs.includes("bianchi-2021"))!;
    expect(bianchi.statement).toMatch(/^Die Erschöpfung beim Burnout .*r = 0,80/);
    const training = statements.find((c) => c.statement.includes("0,374"))!;
    expect(training.statement).toContain("37 Effektschätzungen");
    const nodding = findLesson("warnzeichen-und-hilfe")!.workshop.entries.find((e) => e.text.includes("Autobahn"))!;
    expect(nodding.feedback).toMatch(/^Sofort an einer sicheren Stelle anhalten/);
    const row = coverage.rows.find((r) => r.evidence.includes("Hauptlabor 2a"))!;
    expect(FRICTION_TASKS).toHaveLength(2);
    expect(row.evidence).toContain("Startschwellen-Werkstatt mit zwei Aufgaben");
  });

  it("separates tiredness while driving, long fatigue and worsening after exertion", () => {
    const note = findLesson("muedigkeit-richtig-lesen")!.safetyNotes![0]!.body;
    expectInOrder(note, ["am Steuer", "hält sofort sicher an", "über Wochen", "Arztpraxis"]);
    for (const id of ["muedigkeit-richtig-lesen", "warnzeichen-und-hilfe"]) {
      expect(textOf(id), id).toMatch(/nach (kleiner |einer |der )?(körperlicher |geistiger )?Anstrengung/i);
    }
    const adhd = findLesson("aufschieben-gefuehle")!.safetyNotes![0]!.body;
    expect(adhd).toMatch(/seit der Kindheit/);
    expect(adhd).toMatch(/Eine Diagnose stellst nicht du/);
  });

  it("states the rest period with its exceptions and never claims a certain violation", () => {
    const text = textOf("feierabend-uebergang");
    expect(text).toMatch(/liegt in der Regel eine ununterbrochene Ruhezeit von mindestens elf Stunden/);
    expect(findLesson("feierabend-uebergang")!.takeaway).toMatch(/in der Regel elf Stunden.*Ausnahme/s);
    expectInOrder(text, ["um bis zu eine Stunde kürzer", "innerhalb von vier Wochen oder eines Kalendermonats", "mindestens zwölf Stunden", "Tarifverträge", "bis zu zwei Stunden", "Betriebs- oder Personalrat"]);
    expect(text).toMatch(/Weg zwischen Wohnung und Betrieb gehört grundsätzlich zur Ruhezeit/);
    expect(text).toContain("Entschieden wurde nur über das Lesen.");
    expect(text).toMatch(/Ob die Erreichbarkeit die Ursache ist, lässt sich daran nicht ablesen/);
    expect(findLesson("feierabend-uebergang")!.safetyNotes![0]!.body).toMatch(/Beamtinnen und Beamte haben eigene Regeln.*Jugendarbeitsschutzgesetz.*keine Rechtsberatung/s);
    // The word appears only where the learner is asked not to jump to it.
    for (const [context] of everything.matchAll(/[^.?!\n]*Verstoß[^.?!\n]*/g)) expect(context).toMatch(/ohne vorschnell|statt eines sicheren/);
  });

  it("does the arithmetic of Toni's night right wherever it appears", () => {
    const text = textOf("feierabend-uebergang");
    expect(24 - 21.5 + 8.5).toBe(11);
    expect(24 - 21.5 + 6).toBe(8.5);
    expect(text).toContain("sind elf Stunden um 8:30 Uhr um");
    expect(text).toContain("Bei 45 Minuten je Strecke bleiben von elf Stunden also neuneinhalb");
    expect(findLesson("feierabend-uebergang")!.tasks[2].model).toMatch(/achteinhalb Stunden Ruhezeit.*zweimal 45 Minuten Weg ab, bleiben sieben Stunden/s);
    const card = cell.atoms.flatMap((a) => a.practice_items).find((i) => i.slug === "tb-feierabend-heimweg")!;
    expect(card.sample_solution).toBe("Bei elf Stunden Ruhezeit und zweimal 45 Minuten Weg bleiben neuneinhalb Stunden.");
  });

  it("never lets a sleepy driver go on, in any part of the lesson on late bedtimes", () => {
    const lesson = findLesson("zubettgehen-sekundenschlaf")!;
    const note = `${lesson.safetyNotes![0]!.title} ${lesson.safetyNotes![0]!.body}`;
    expectInOrder(note, ["sofort sicher anhalten", "10 bis 20 Minuten schlafen", "noch schläfrig", "gibst du die Fahrt ab"]);
    expectInOrder(lesson.paragraphs[4]!.text, ["nächsten sicheren Platz", "10 bis 20 Minuten", "noch schläfrig", "gibst die Fahrt ab", "Offene Fenster und laute Musik helfen nicht"]);
    expect(lesson.quiz.answer).toMatch(/^Nicht weiterfahren/);
    expect(lesson.takeaway).toMatch(/hältst du sofort sicher an/);
    expectInOrder(lesson.tasks[2].model, ["Fenster verhindert keinen Sekundenschlaf", "fährt heute nicht selbst", "sicheren Platz anhalten", "die Fahrt abgeben"]);
    expect(textOf(lesson.id)).toMatch(/Nicht jede kurze Nacht ist aber selbst gemacht/);
    expect(textOf(lesson.id)).toMatch(/mindestens drei Nächten pro Woche und länger als einen Monat/);
    expect(textOf(lesson.id)).toContain("Die Belege sind gemischt.");
    // 69 is the number of both groups together, and nobody drew lots.
    expect(textOf(lesson.id)).toMatch(/Versuch mit 69 Lehrkräften schlief die Gruppe mit solchen Plänen länger als die Vergleichsgruppe\. Eingeteilt wurde dort nach Schulen, nicht per Los/);
  });

  it("names no fixed number of days for habits and keeps to what the study on missed days measured", () => {
    const text = textOf("gewohnheiten-schlechte-tage");
    expect(text).toContain("zwischen 4 und 335 Tagen");
    expect(text).toContain("Eine feste Zahl, nach der es klappt, gibt es nicht.");
    expect(text).toMatch(/eine verpasste Gelegenheit dem Aufbau der Gewohnheit nicht wesentlich/);
    expect(findLesson("gewohnheiten-schlechte-tage")!.tasks[2].model).toContain("Zwei Wochen sind länger als das, was die Studie untersucht hat");
    // The household package already asks for these; here they are only repeated in the text.
    const questions = cell.atoms.slice(16).flatMap((a) => a.practice_items.map((i) => `${i.question} ${i.concept}`)).join(" ");
    expect(questions).not.toMatch(/335|Wie lange dauert|Monatserst|0,65|Benachrichtigung/);
  });

  it("parks the same three things at the same times in the picture and in the model answer", () => {
    const model = findLesson("offene-aufgaben-gruebeln")!.tasks[1].model;
    expectInOrder(model, ["Angebot: Montag um 9 Uhr die Zahlen heraussuchen", "Elternabend: Mittwoch in der Mittagspause eine andere Familie bitten", "Waschmaschine: Samstag um 10 Uhr den Kundendienst anrufen"]);
    const picture = renderFigure("thought-parking", 0).replace(/<[^>]*>/g, "|").replace(/\|+/g, "|");
    for (const row of [["Angebot", "Montag, 9 Uhr", "Zahlen heraussuchen"], ["Elternabend", "Mittwoch, 12:30 Uhr", "andere Familie bitten"], ["Waschmaschine", "Samstag, 10 Uhr", "Kundendienst anrufen"]]) {
      for (const text of row) expect(picture, text).toContain(`|${text}|`);
    }
  });

  it("plans recovery and buffer before the duties in every part of the week lesson", () => {
    const lesson = findLesson("wochenrhythmus-neustart")!;
    const steps = [...lesson.workshop.entries].sort((a, b) => a.target - b.target).map((e) => e.text);
    expectInOrder(steps.join(" "), ["Erholung eintragen", "Puffer", "Arbeit, Schule", "Tablet in die Küche", "Toni anrufen"]);
    expectInOrder(lesson.paragraphs[0]!.text, ["zuerst zwei Zeiten für Erholung", "dann einen Puffer", "erst danach Arbeit und Pflichten"]);
    expectInOrder(lesson.takeaway, ["zuerst die Erholung", "dann einen Puffer", "dann die Pflichten"]);
    expectInOrder(lesson.tasks[1].model, ["Zuerst trägt Toni die Erholung ein", "als Puffer frei", "Danach kommen die vier Spätdienste"]);
    const card = cell.atoms.flatMap((a) => a.practice_items).find((i) => i.slug === "tb-woche-reihenfolge")!;
    expect(card.concept).toBe("Erst Erholung, dann einen Puffer, zum Schluss Pflichten.");
    expect(FIGURES["week-grid"]!.parts.map((p) => p.label)).toEqual(["1 · Erholung", "2 · Puffer", "3 · Pflichten", "4 · Neustart"]);
    const badges = [...renderFigure("week-grid", 0).matchAll(/data-slot="(\w+)".*?class="svg-badge-num">(\d)</gs)].map((m) => `${m[1]} ${m[2]}`);
    expect(badges).toEqual(["recovery 1", "duty 3", "buffer 2", "restart 4"]);
    expect(textOf(lesson.id)).toMatch(/untersuchten die Forschenden an acht Studien\. Dort hingen Abschalten und Bewegung/);
    expect(textOf(lesson.id)).toMatch(/24 Werktage Urlaub im Jahr sind das gesetzliche Minimum, das sind vier Wochen/);
  });

  it("puts the employer first and keeps the order of complaint, authority and immediate danger", () => {
    const lesson = findLesson("belastung-senken-rechte")!;
    expectInOrder(lesson.paragraphs[2]!.text, ["nach dem Arbeitsschutzgesetz zuerst bei ihm", "Hilft er nicht ab", "Arbeitsschutzbehörde", "Nachteile dürfen dir daraus nicht entstehen", "unmittelbare erhebliche Gefahr", "sofort", "Pflicht"]);
    expectInOrder(lesson.paragraphs[3]!.text, ["Auf deinen Wunsch", "in der Regel", "länger als sechs Wochen", "nur, wenn du zustimmst", "Eine Entlastung ersetzen sie nicht"]);
    expect(lesson.paragraphs[1]!.text).toMatch(/an der Quelle bekämpfen.*erst danach.*auch seelisch/s);
    expectInOrder(lesson.tasks[2].model, ["Beispiel:", "Folge:", "Vorschlag:", "Termin:", "Betriebsrat", "Arbeitsschutzbehörde"]);
    expect(lesson.safetyNotes![0]!.body).toMatch(/auch für Beamtinnen und Beamte.*Beamtenrecht.*Hausangestellte in privaten Haushalten.*keine Rechtsberatung/s);
    expect(lesson.safetyNotes![1]!.body).toMatch(/Hausarztpraxis/);
  });

  it("repeats none of the claims the concept rules out", () => {
    expect(everything).not.toMatch(/\b(21|66) Tage/);
    expect(everything).not.toMatch(/Zeigarnik|Ariely|Marshmallow|Dopamin/i);
    // The battery is only mentioned as the idea that two large studies did not confirm.
    expect(textOf("willenskraft-und-umgebung")).toMatch(/23 Labore mit 2 141 Personen und später 36 Labore mit 3 531 Personen/);
    expect(textOf("willenskraft-und-umgebung")).toContain("d = 0,04 und 0,06");
    // The old, larger effect never stands without today's.
    for (const text of [...LESSONS.flatMap((l) => l.paragraphs.map((p) => p.text)), ...cell.atoms.flatMap((a) => a.practice_items.map((i) => `${i.concept} ${i.sample_solution}`))]) {
      if (text.includes("0,65")) expect(text).toContain("0,27");
    }
    expect(textOf("wenn-dann-plaene")).toContain("etwa 0,15");
    expect(textOf("zeit-fristen-streichen")).toContain("2026 zurückgezogen");
    expect(textOf("erster-handgriff")).toMatch(/Unerledigtes besser merken, bestätigte sich in derselben Auswertung nicht/);
    // Window, music and coffee are never offered as help against sleepiness.
    for (const e of findLesson("warnzeichen-und-hilfe")!.workshop.entries) expect(e.text).not.toMatch(/Musik|Fenster/);
  });

  it("draws effect sizes and minutes to scale", () => {
    const bars = (id: string, attr: string) =>
      FIGURES[id]!.parts.flatMap((_, i) =>
        [...renderFigure(id, i).matchAll(new RegExp(`<rect ${attr}="([\\d.]+)"[^>]*? width="([\\d.]+)"`, "g"))].map((m) => [Number(m[1]), Number(m[2])] as const),
      );
    const effects = bars("plan-anatomy", "data-effect");
    expect([...new Set(effects.map(([d]) => d))].sort()).toEqual([0.15, 0.27, 0.65]);
    for (const [d, width] of effects) expect(width / d).toBeCloseTo(200, 0);
    const minutes = bars("time-bars", "data-minutes");
    expect(new Set(minutes.map(([m]) => m))).toEqual(new Set([45, 80, 90, 95, 30, 40]));
    for (const [m, width] of minutes) expect(width / m).toBeCloseTo(3.2, 5);

    const scaled = (id: string, attr: string, values: readonly number[], pxPerUnit: number) => {
      const found = bars(id, attr);
      expect(new Set(found.map(([v]) => v)), `${id} ${attr}`).toEqual(new Set(values));
      for (const [v, width] of found) expect(width / v, `${id} ${v}`).toBeCloseTo(pxPerUnit, 1);
    };
    scaled("evening-exits", "data-episode", [50], 2.4);
    scaled("workday-breaks", "data-break", [5, 30, 10], 1.31);
    scaled("workday-breaks", "data-puzzles", [8.1, 6.4, 5.3], 46);
    const movement = [...renderFigure("movement-effects", 0).matchAll(/data-effect-(energy|tired)="(-?[\d.]+)"[^>]*? y="([\d.]+)"[^>]*? height="([\d.]+)"/g)].map((m) => [m[1]!, ...m.slice(2).map(Number)] as [string, number, number, number]);
    expect(movement.map(([kind, value]) => [kind, value])).toEqual([["energy", 0.47], ["tired", 0.03], ["energy", 0.42], ["tired", -0.37]]);
    for (const [, value, y, height] of movement) {
      expect(height).toBeCloseTo(Math.abs(value) * 150, 0);
      // More points up from the zero line, less points down.
      if (value > 0) expect(y + height).toBeCloseTo(162, 0);
      else expect(y).toBe(162);
    }
    const blocks = [...renderFigure("recovery-blocks", 0).matchAll(/data-minutes-at="(\d+)" cx="([\d.]+)"/g)].map((m) => [Number(m[1]), Number(m[2])] as const);
    expect(blocks.map(([m]) => m)).toEqual([5, 20, 60, 90, 120]);
    for (const [m, x] of blocks) expect(x).toBeCloseTo(86 + m * 4.6, 5);
    // The alcohol picture is a drawing: each night has less dream sleep than the one before, and no minutes.
    const night = renderFigure("alcohol-night", 0);
    const rem = [0, 1, 2].map((i) => [...night.matchAll(new RegExp(`data-rem="${i}" x="(\\d+)" y="\\d+" width="(\\d+)"`, "g"))].map((m) => [Number(m[1]), Number(m[2])] as const));
    const sums = rem.map((r) => r.reduce((sum, [, width]) => sum + width, 0));
    expect(sums[0]).toBeGreaterThan(sums[1]!);
    expect(sums[1]).toBeGreaterThan(sums[2]!);
    expect(rem[0]![0]![0]).toBeLessThan(rem[1]![0]![0]);
    expect(rem[1]![0]![0]).toBeLessThan(rem[2]![0]![0]);
    expect(night.replace(/<[^>]*>/g, " ")).not.toMatch(/\d+ Minuten/);
  });

  it("draws rest periods, evenings and the habit curve to scale", () => {
    const rects = (id: string, attr: string) =>
      [...renderFigure(id, 0).matchAll(new RegExp(`<rect ${attr}="([\\d.]+)" x="([\\d.]+)"[^>]*? width="([\\d.]+)"`, "g"))].map((m) => [Number(m[1]), Number(m[2]), Number(m[3])] as const);
    const [[hours, x0, width]] = rects("after-work-gate", "data-rest-hours") as [readonly [number, number, number]];
    const px = width / hours;
    expect(hours).toBe(11);
    const ways = rects("after-work-gate", "data-way-hours");
    expect(ways.map(([h, x, w]) => [h, w / px, (x - x0) / px])).toEqual([[0.75, 0.75, 0], [0.75, 0.75, 10.25]]);
    const shift = /data-next-shift="([\d.]+)" x1="([\d.]+)"/.exec(renderFigure("after-work-gate", 0))!;
    expect((Number(shift[2]) - x0) / px).toBeCloseTo(Number(shift[1]), 5);
    const rules = rects("after-work-gate", "data-rule-hours");
    expect(rules.map(([h]) => h)).toEqual([11, 10, 9]);
    for (const [h, , w] of rules) expect(w / h).toBeCloseTo(18, 5);

    const evening = "late-bedtime-and-drive";
    const late = rects(evening, "data-late-hours");
    expect(late.map(([h]) => h)).toEqual([1.5, 2, 2]);
    for (const [h, , w] of [...late, ...rects(evening, "data-own-time")]) expect(w / h).toBeCloseTo(38, 5);

    const curve = habitCurve(HABIT_DAYS);
    expect(curve).toHaveLength(HABIT_DAYS.length);
    const missed = HABIT_DAYS.indexOf("m");
    expect([...HABIT_DAYS].filter((d) => d === "m")).toHaveLength(1);
    // The missed day adds nothing and takes nothing away; every other day adds a little.
    curve.forEach((v, i) => {
      if (i === 0) return;
      if (i === missed) expect(v).toBe(curve[i - 1]);
      else expect(v).toBeGreaterThan(curve[i - 1]!);
    });
    expect(renderFigure("habit-curve", 0).match(/data-day="k"/g)).toHaveLength([...HABIT_DAYS].filter((d) => d === "k").length);
    expect(renderFigure("habit-curve", 0).replace(/<[^>]*>/g, " ")).not.toMatch(/\d+ (Tage|Wochen)/);

    const week = renderFigure("week-grid", 0);
    expect(["recovery", "buffer", "restart"].map((slot) => week.match(new RegExp(`data-slot="${slot}"`, "g"))!.length)).toEqual([2, 1, 1]);
    const steps = rects("load-stairs", "data-step-height").map(([h]) => h);
    expect([...steps].sort((a, b) => a - b)).toEqual(steps);
    expect(new Set(steps).size).toBe(steps.length);
  });
});

describe("coverage.json & cell.json contracts", () => {
  it("maps every lesson and every linked source to coverage.json", () => {
    expect(coverage.core_lessons).toBe(LESSONS.length);
    const covered = new Set<string>();
    for (const row of coverage.rows) {
      expect(["implemented", "supported"]).toContain(row.status);
      expect(row.evidence.length).toBeGreaterThan(40);
      expect(row.lessons.length).toBeGreaterThan(0);
      for (const id of row.lessons) {
        expect(findLesson(id)?.lb).toBe(row.lb);
        if (row.status === "implemented") covered.add(id);
      }
    }
    expect(covered.size).toBe(LESSONS.length);
    expect(coverage.sources.map((s) => [s.id, s.url, s.title])).toEqual(SOURCES.map((s) => [s.id, s.url, s.label]));
  });

  it("has 22 atoms with 4 cards each, 110 independent ULIDs and valid curricula", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.version).toBe("2026.12.3");
    expect(cell.atoms.map((a) => a.slug)).toEqual(PINNED_IDS.map((id) => `tb-${id}`));
    const seenIds = new Set<string>();
    const entropy = new Set<string>();
    const slugs = new Set<string>();
    const atomIds = new Set<string>();
    const remember = (id: string) => {
      expect(id).toMatch(ULID_RE);
      seenIds.add(id);
      entropy.add(id.slice(10, 18));
    };
    cell.atoms.forEach((atom, i) => {
      const lesson = LESSONS[i]!;
      remember(atom.id);
      expect(atom.atom_uri).toBe(`urn:zam:atom:${atom.id}`);
      expect(atom.source_link).toBe(lessonLink(lesson.id));
      expect(atom.typical_age_min).toBe(18);
      expect(atom.curricula).toEqual([
        {
          provider: "zam-academy",
          subject: "traegheit-besiegen",
          topic_code: `etappe-${lesson.lb}`,
          topic_title: STAGES[lesson.lb - 1]!.title,
        },
      ]);
      // A prerequisite stands before the atom that builds on it.
      for (const pre of atom.prerequisites) {
        expect(atomIds.has(pre.atom_id)).toBe(true);
        expect(pre.rationale.length).toBeGreaterThan(15);
      }
      atomIds.add(atom.id);
      expect(atom.practice_items.map((x) => x.tier)).toEqual(["tier1_fast", "tier1_fast", "tier2_recall", "tier2_recall"]);
      for (const item of atom.practice_items) {
        remember(item.id);
        slugs.add(item.slug);
        expect(item.slug).toMatch(/^tb-/);
        expect(item.source_link).toBe(atom.source_link);
        expect(item).not.toHaveProperty("replaces");
        expect(item.sample_solution.length).toBeGreaterThan(20);
        expect(item.choice_distractors).toHaveLength(2);
        for (const d of item.choice_distractors) expect(d.reason.length).toBeGreaterThan(10);
        if (item.tier === "tier1_fast") {
          expect(item.fast_check?.options).toHaveLength(2);
          expect(item.fast_check?.correct_index).toBe(0);
          expect(item.fast_check?.options[0]).toBe(item.concept);
        } else {
          expect(item).not.toHaveProperty("fast_check");
        }
      }
    });
    expect(cell).not.toHaveProperty("retired_items");
    expect(seenIds.size).toBe(110);
    expect(entropy.size).toBe(110);
    expect(slugs.size).toBe(88);
  });

  it("keeps the safety cards exact and free of phone numbers that can change", () => {
    const bySlug = new Map(cell.atoms.flatMap((a) => a.practice_items).map((i) => [i.slug, i] as const));
    expect(bySlug.get("tb-warnzeichen-entzug-notfall")!.concept).toMatch(/^Sofort die 112 rufen und bei der Person bleiben/);
    expect(bySlug.get("tb-warnzeichen-sekundenschlaf")!.concept).toBe("Sofort sicher anhalten und 10 bis 20 Minuten schlafen.");
    expect(bySlug.get("tb-warnzeichen-hauptsymptome")!.concept).toMatch(/zwei Wochen/);
    expect(bySlug.get("tb-warnzeichen-hauptsymptome")!.sample_solution).toMatch(/noch keine Diagnose/);
    expect(bySlug.get("tb-warnzeichen-sekundenschlaf")!.sample_solution).toMatch(/noch schläfrig, fährst du nicht weiter und gibst die Fahrt ab/);
    expect(bySlug.get("tb-bett-vor-der-fahrt")!.concept).toBe("Nicht selbst fahren, sondern Bus, Taxi oder Mitfahrt nehmen.");
    expect(bySlug.get("tb-feierabend-elf-stunden")!.question).toContain("in der Regel");
    expect(bySlug.get("tb-feierabend-elf-stunden")!.sample_solution).toMatch(/Ausnahmen mit Ausgleich möglich/);
    expect(bySlug.get("tb-last-beschwerde")!.question).toContain("sieht das Arbeitsschutzgesetz vor");
    expect(bySlug.get("tb-last-beschwerde")!.sample_solution).toMatch(/nicht abhilft.*unmittelbare erhebliche Gefahr meldest du sofort/s);
    expect(cardTexts.join(" ")).not.toMatch(/0800|01806|0221|116 ?1\d\d/);
  });

  it("cites only checked pages in the cell", () => {
    const urls = new Set(SOURCES.map((s) => s.url));
    expect(cell.sources[0]!.uri).toBe("https://academy.zam-os.org/traegheit-besiegen/");
    for (const s of cell.sources.slice(1)) expect(urls.has(s.uri), s.uri).toBe(true);
  });
});

describe("storage, deep links & workshop helpers", () => {
  it("uses unique storage, reset-epoch and theme keys for traegheit-besiegen", () => {
    expect(STORAGE_KEY).toBe("traegheit_besiegen_progress_v1");
    expect(RESET_EPOCH_KEY).toBe("traegheit_besiegen_reset_epoch_v1");
    expect(THEME_KEY).toBe("traegheit_besiegen_theme");
  });

  it("parses valid deep links and ignores malformed values", () => {
    expect(parseTrainingDeepLink("#lesson=warnzeichen-und-hilfe&level=2")).toEqual({
      lessonId: "warnzeichen-und-hilfe",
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
    const text = "Nach belastenden Tagen fällt Abschalten schwerer, obwohl Erholung dann nötiger ist.";
    p.drafts[key] = text;
    p.assessedDrafts[key] = text;
    p.draftVersions[key] = 1;
    p.writingDone.push(key);
    expect(isComplete(p, id)).toBe(true);
    expect(completion(p).completed).toBe(1);

    const restored = parseProgress(JSON.stringify(p));
    expect(isComplete(restored, id)).toBe(true);
    expect(moveEntry([0, 1, 2], 1, -1)).toEqual([1, 0, 2]);
  });
});
