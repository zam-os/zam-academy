import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import {
  ALL_SAFETY,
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
import { ANGABEN, GRADE_RULES, LIMITS, R, RECHTSSTAND_GEPRUEFT, WEIGHTED } from "../src/data/rechtsstand";
import { FIGURES, renderFigure } from "../src/figures";
import { NOISE, TEMPO_ROWS, tempoX } from "../src/figures/lb1";
import { FREEDOM_STEPS, TRIPS } from "../src/figures/lb2";
import { POWER_ROWS } from "../src/figures/lb3";
import { CARE_DAY, dayX, LB4_FIGURES, LEAVES, monthX, WEEK_BRICKS } from "../src/figures/lb4";
import { dayArc, HEAT_CURVE, heatX, heatY, HOUSING, PACKS, UNUSED_ROOMS } from "../src/figures/lb5";
import { BOARD, stepTop } from "../src/figures/lb6";
import { PATHS, PLAN, ROOMS } from "../src/figures/plan";
import { LAB_REFS } from "../src/labs";
import type { Lesson } from "../src/model/types";
import { CALLS } from "../src/models/call-lab";
import { COMPASS_CASES } from "../src/models/compass-lab";
import { PERSONS, REASONS } from "../src/models/grade-lab";
import { GRIP, RISKS, RUG, SPOTS } from "../src/models/home-lab";
import { BLOCKS, FAMILIES, judgeBlock } from "../src/models/leave-lab";
import { CARE_TASKS } from "../src/models/scale-lab";
import { SIGN_SCENES } from "../src/models/sign-lab";
import { TALKS } from "../src/models/talk-lab";
import { lessonTextHtml, safetyHeading } from "../src/lesson-text";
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
  esc,
  fmt,
  initialOrder,
  moveEntry,
  shuffle,
  workshopStatus,
} from "../src/workshop";
import { renderWorkshopViz } from "../src/workshop-viz";
import { lessonLink, parseTrainingDeepLink, ZAM_CELL_ID } from "../src/zam/zam-link";

const PINNED_IDS = [
  "ploetzlich-verwirrt-notfall",
  "veraenderungen-beobachten",
  "vergesslichkeit-abklaeren",
  "hoeren-sehen-kontakt",
  "selbstbestimmung-achten",
  "hilfe-anbieten",
  "reden-bei-demenz",
  "autofahren-ansprechen",
  "vollmacht-und-betreuung",
  "patientenverfuegung-wuensche",
  "notfallmappe-digital",
  "telefonbetrug-erkennen",
  "pflegegrad-beantragen",
  "leistungen-kombinieren",
  "beruf-und-pflege",
  "klinik-und-entlassung",
  "sturz-und-wohnung",
  "medikamente-trinken-hitze",
  "wohnen-wenn-es-nicht-mehr-geht",
  "aufgaben-teilen-entlastung",
  "krise-und-gewalt",
  "abschied-und-trauer",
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
/** Every sentence of the eight labs, so that the rules for texts hold there too. */
const labTexts = [
  ...JSON.stringify([SIGN_SCENES, COMPASS_CASES, CALLS, TALKS, PERSONS, REASONS, BLOCKS, FAMILIES, RISKS, SPOTS, RUG, GRIP, CARE_TASKS]).matchAll(
    /"(?:title|text|label|sign|capable|urgent|proxy|spouse|scene|feedback|need|note|hint|name|sub|short|not)":"([^"]+)"/g,
  ),
].map((m) => m[1]!);
const everything = [...LESSONS.flatMap(learnerTexts), ...cardTexts, ...figureTexts, ...TERMS.map((t) => t.join("\n")), ...labTexts].join("\n");

/** Checks that all parts appear in this order. */
const expectInOrder = (text: string, parts: readonly string[]): void => {
  let last = -1;
  for (const part of parts) {
    const at = text.indexOf(part, last + 1);
    expect(at, part).toBeGreaterThan(last);
    last = at;
  }
};

const bySlug = new Map(cell.atoms.flatMap((a) => a.practice_items).map((i) => [i.slug, i] as const));
const card = (slug: string) => bySlug.get(`ae-${slug}`)!;

describe("curriculum & German learner-text conventions", () => {
  it("pins the 22 semantic lesson IDs (LB 1 to LB 6) and attaches the 8 main labs", () => {
    expect(LESSONS.map((l) => l.id)).toEqual([...PINNED_IDS]);
    expect(CORE_LESSONS).toHaveLength(22);
    expect(LESSONS.map((l) => l.lb)).toEqual([1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 6, 6, 6]);
    expect(STAGES.map((s) => [s.lb, s.topicCode, s.title])).toEqual([
      [1, "etappe-1", "Veränderungen und Notfälle erkennen"],
      [2, "etappe-2", "Auf Augenhöhe reden"],
      [3, "etappe-3", "Vorsorge und Ordnung"],
      [4, "etappe-4", "Das Pflegesystem nutzen"],
      [5, "etappe-5", "Zu Hause sicher und selbstbestimmt"],
      [6, "etappe-6", "Eigene Grenzen, Krise und Abschied"],
    ]);
    expect(LESSONS.map((l) => l.lab).filter(Boolean)).toEqual(["sign-guide", "talk-lab", "care-compass", "call-bench", "grade-lab", "leave-lab", "home-check", "load-scale"]);
  });

  it("states the same counts in the page, the ZIP text and the README as the curriculum has", () => {
    const raw = import.meta.glob(["../index.html", "../README.md", "../scripts/build-release-zip.mjs"], { query: "?raw", import: "default", eager: true }) as Record<string, string>;
    const labs = LESSONS.filter((l) => l.lab).length;
    const cards = cell.atoms.flatMap((a) => a.practice_items).length;
    const page = raw["../index.html"]!;
    expect(page).toContain(`${LESSONS.length} Lektionen, ${labs} Labore`);
    expect(page).toContain(`Weltwissen · ${LESSONS.length} Lektionen`);
    expect(page).toContain(`Lernbereiche 1 bis ${STAGES.length}`);
    expect(raw["../scripts/build-release-zip.mjs"]).toContain(`${LESSONS.length} Lektionen, ${labs} Hauptlabore`);
    expect(raw["../scripts/build-release-zip.mjs"]).toContain(`(${cards} Karten in ${cell.atoms.length} Atomen)`);
    expect(raw["../README.md"]).toContain(`${STAGES.length} Lernbereiche, ${LESSONS.length} Lektionen, ${labs} Hauptlabore und ${cards} ZAM-Karten in ${cell.atoms.length} Atomen`);
    expect(cell.description).toContain(`Lernbereiche 1 bis ${STAGES.length}`);
    expect(cell.description).toContain(`${cards} Karten in ${cell.atoms.length} Atomen`);
    const registry = import.meta.glob("../../academy.json", { import: "default", eager: true }) as Record<string, { faecher: unknown; world_subjects: unknown }>;
    const entry = /"app":"alternde-eltern".*?"desc":"([^"]*)"/.exec(JSON.stringify(registry["../../academy.json"]))?.[1];
    expect(entry).toContain(`LB 1 bis LB ${STAGES.length}`);
  });

  /** Read against the sources by hand. A right and a wrong answer that change places would teach the opposite. */
  it("marks the right answer of every quick check as right", () => {
    const right: Readonly<Record<string, string>> = {
      "ploetzlich-verwirrt-notfall": "Die 112 rufen",
      "veraenderungen-beobachten": "„Am 3. und am 9. November",
      "vergesslichkeit-abklaeren": "Einen Termin in der Hausarztpraxis",
      "hoeren-sehen-kontakt": "Das Radio ausschalten",
      "selbstbestimmung-achten": "Offen sagen, was dir Sorgen macht",
      "hilfe-anbieten": "„Möchtest du den Einkauf lieber",
      "reden-bei-demenz": "„Dir ist wichtig",
      "autofahren-ansprechen": "Walter bald in Ruhe darauf ansprechen",
      "vollmacht-und-betreuung": "Niemand aus der Familie von selbst",
      "patientenverfuegung-wuensche": "Es bleibt offen, in welcher Lage",
      "notfallmappe-digital": "Eine dünne Mappe am festen Platz",
      "telefonbetrug-erkennen": "Auflegen und die Polizei selbst",
      "pflegegrad-beantragen": "„Beim Waschen und Anziehen hilft",
      "leistungen-kombinieren": "Es bleibt gleich",
      "beruf-und-pflege": "Dem Betrieb gleich Bescheid geben",
      "klinik-und-entlassung": "Heute noch den Sozialdienst anrufen",
      "sturz-und-wohnung": "Mit Hilde die täglichen Wege abgehen",
      "medikamente-trinken-hitze": "Alle Packungen mitnehmen",
      "wohnen-wenn-es-nicht-mehr-geht": "Eine Person allein darf das nicht leisten",
      "aufgaben-teilen-entlastung": "„Übernimm ab Montag",
      "krise-und-gewalt": "Aufhören, kurz aus dem Zimmer gehen",
      "abschied-und-trauer": "Nach einer Verordnung für ein SAPV-Team",
    };
    expect(Object.keys(right)).toEqual(LESSONS.map((l) => l.id));
    for (const l of LESSONS) expect(l.quiz.answer.startsWith(right[l.id]!), l.id).toBe(true);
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
    // Thousands are written with a space: 10 000, not 10.000 or 10000.
    expect(everything.replaceAll(R.seelsorge1, "").replaceAll(R.seelsorge2, "")).not.toMatch(/\d{5}/);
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
  const noteTitles = (id: string): string[] => findLesson(id)!.safetyNotes!.map((n) => n.title);
  const claims = LESSONS.flatMap((l) => l.paragraphs.flatMap((p) => p.claims));

  it("carries the nine notes of the concept, each with the step that comes first", () => {
    expect(ALL_SAFETY).toHaveLength(9);
    const [sudden, head, weary, losing, call, medicines, driving, restraint, onCall] = ALL_SAFETY.map((n) => `${n.title}\n${n.body}`) as [string, string, string, string, string, string, string, string, string];
    expectInOrder(sudden, ["verwirrt, teilnahmslos oder nicht weckbar: 112", "einseitiger Schwäche", "Mundwinkel", "auch, wenn es wieder vergeht", "prüf die Atmung", "Leitstelle", "bleib bei ihr", "Uhrzeit", "Medikamentenliste"]);
    expectInOrder(head, ["Kopf", "112 bei Bewusstlosigkeit", "auch kurzer", "Gedächtnislücken", "Erbrechen", "starker Müdigkeit", "Benommenheit", "ungewohntem Verhalten", "Pupillen", "Krampfanfall", "Ohr oder Nase", "blutenden Kopfwunde", "Blutverdünner", "gleich ärztlichen Rat", "116 117", "24 Stunden"]);
    expectInOrder(weary, ["Nimm es ernst", "frag ruhig nach", "unsicher bist: 112", "nicht allein", "Termin", "116 117", "0800 1110111", "0800 1110222", "116 123", "dir selbst"]);
    expectInOrder(losing, ["Verlass kurz den Raum, wenn die Person allein sein kann", "auf Abstand", "auch du selbst: 112 oder 110", "030 20 17 91 31", "Montag bis Donnerstag", "zu allen anderen Zeiten die TelefonSeelsorge"]);
    expectInOrder(call, ["auflegen", "bekannten Nummer", "übergib nie Geld", "110", "sofort die 110 und die Bank", "116 116"]);
    expectInOrder(medicines, ["nichts eigenmächtig ab", "Praxis oder Apotheke", "Giftnotruf", "Bei Lebensgefahr", "sofort 112", "Hitzschlag", "zuerst die 112", "in den Schatten", "feuchten Tüchern", "ganz wach"]);
    expectInOrder(driving, ["ärztlich klären", "Ab mittelschwerer Demenz", "110"]);
    expectInOrder(restraint, ["keine Notlösung", "In Klinik und Heim", "Gericht", "Zu Hause", "Hilfe holen"]);
    expectInOrder(onCall, ["Nicht lebensbedrohlich", "116 117", "unsicher", "112"]);
  });

  it("shows every note above the text in the lessons it concerns", () => {
    const sudden = ALL_SAFETY[0]!.title;
    expect(Object.fromEntries(LESSONS.map((l) => [l.id, l.safetyNotes?.length]))).toEqual({
      "ploetzlich-verwirrt-notfall": 4,
      "veraenderungen-beobachten": 4,
      "vergesslichkeit-abklaeren": 5,
      "hoeren-sehen-kontakt": 5,
      "selbstbestimmung-achten": 3,
      "hilfe-anbieten": 2,
      "reden-bei-demenz": 3,
      "autofahren-ansprechen": 2,
      "vollmacht-und-betreuung": 2,
      "patientenverfuegung-wuensche": 2,
      "notfallmappe-digital": 3,
      "telefonbetrug-erkennen": 1,
      "pflegegrad-beantragen": 2,
      "leistungen-kombinieren": 2,
      "beruf-und-pflege": 2,
      "klinik-und-entlassung": 3,
      "sturz-und-wohnung": 2,
      "medikamente-trinken-hitze": 3,
      "wohnen-wenn-es-nicht-mehr-geht": 2,
      "aufgaben-teilen-entlastung": 2,
      "krise-und-gewalt": 3,
      "abschied-und-trauer": 2,
    });
    // Sudden confusion comes first wherever changes of the mind or an emergency are the topic.
    for (const l of LESSONS.filter((x) => x.lb === 1)) expect(noteTitles(l.id)[0], l.id).toBe(sudden);
    expect(noteTitles("reden-bei-demenz")[0]).toBe(sudden);
    expect(noteTitles("klinik-und-entlassung")[0]).toBe(sudden);
    expect(noteTitles("autofahren-ansprechen")[0]).toBe("Autofahren");
    // Those who care at home read first what to do before their own strength runs out.
    for (const id of ["reden-bei-demenz", "pflegegrad-beantragen", "leistungen-kombinieren", "beruf-und-pflege", "wohnen-wenn-es-nicht-mehr-geht", "aufgaben-teilen-entlastung", "krise-und-gewalt"]) expect(noteTitles(id), id).toContain(ALL_SAFETY[3]!.title);
    expect(noteTitles("vergesslichkeit-abklaeren")).toContain("Jemand spricht davon, nicht mehr leben zu wollen");
    // Falls, medicines and the end of life each open with the note that belongs to them.
    expect(noteTitles("sturz-und-wohnung")[0]).toBe(ALL_SAFETY[1]!.title);
    expect(noteTitles("medikamente-trinken-hitze")[0]).toBe(ALL_SAFETY[5]!.title);
    for (const id of ["aufgaben-teilen-entlastung", "krise-und-gewalt", "abschied-und-trauer"]) expect(noteTitles(id), id).toContain(ALL_SAFETY[2]!.title);
    expect(noteTitles("telefonbetrug-erkennen")).toEqual(["Anruf mit Schock, Eile und Geldforderung: auflegen"]);
    expect(noteTitles("vollmacht-und-betreuung")).toContain("Einsperren, Festbinden, Ruhigstellen sind keine Notlösung");
    for (const l of LESSONS) {
      expect(l.safetyFirst, l.id).toBe(true);
      const html = lessonTextHtml(l);
      const read = html.indexOf("VERSTEHEN");
      expect(read, l.id).toBeGreaterThan(0);
      expect(html, l.id).not.toMatch(/undefined|NaN|\[object/);
      expect(html, l.id).toContain(`>${safetyHeading(l.safetyNotes!.length)}</h2>`);
      expect(html.match(/class="safety-callout"/g), l.id).toHaveLength(l.safetyNotes!.length);
      for (const note of l.safetyNotes!) {
        // The same object as on the start page, so a correction reaches every place.
        expect(ALL_SAFETY, note.title).toContain(note);
        for (const text of [note.title, note.body]) {
          expect(html.indexOf(esc(text)), `${l.id}: ${text}`).toBeGreaterThan(html.indexOf("ZUERST LESEN"));
          expect(html.indexOf(esc(text)), `${l.id}: ${text}`).toBeLessThan(read);
        }
      }
      for (const p of l.paragraphs) expect(html.indexOf(esc(p.text)), l.id).toBeGreaterThan(read);
    }
    expect([1, 2, 6, 9].map(safetyHeading)).toEqual(["Ein Hinweis, bevor du loslegst", "Zwei Hinweise, bevor du loslegst", "Sechs Hinweise, bevor du loslegst", "9 Hinweise, bevor du loslegst"]);
  });

  it("keeps phone numbers, amounts, thresholds and periods in one dated table", () => {
    const files = import.meta.glob("../src/**/*.ts", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
    expect(Object.keys(files).length).toBeGreaterThan(20);
    const known: Record<string, string[]> = {};
    for (const [name, text] of Object.entries(files)) {
      if (name.endsWith("/rechtsstand.ts")) continue;
      const prose = text.replace(/https:\/\/[^"\s]+/g, "");
      expect(text, name).not.toMatch(/\b11[02]\b/);
      expect(prose, name).not.toMatch(/116[\s ](?:1\d\d|0)|&nbsp;11\d|0800|030[\s ]?20|0180/);
      // Amounts of the care insurance are written with the sign, invented sums in a story with the word.
      if (!name.endsWith("/sources.ts")) expect(text, name).not.toMatch(/\d[\d\s\u00a0\u202f]*€/);
      expect(text, name).not.toMatch(/\b(?:12,5|27|47,5|70|90)(?:\s|\u00a0)Punkte/);
      expect(text, name).not.toMatch(/sechs (?:Monate|Wochen)|\b36 Stunden|\d+(?:[\s ]|&nbsp;)?(?:Euro|€) (?:je|pro)|\b10 Euro\b|mindestens drei\b/);
      const spans = [...text.matchAll(/(?<![\wäöü])((?:zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf|\d+)(?:[\s ]|&nbsp;)(?:Monaten?|Wochen|Tagen?))(?![\wäöü])/g)].map((m) => m[1]!);
      if (spans.length) known[name.split("/").pop()!] = [...new Set(spans)].sort();
    }
    // Every other span in days, weeks or months is known by place: none of these is a legal period.
    expect(known).toEqual({
      "lb1-erkennen.ts": ["acht Wochen", "drei Monaten"],
      "lb1.ts": ["zwei Wochen"],
      "lb2-reden.ts": ["vier Wochen"],
      "lb3-vorsorge.ts": ["vier Wochen", "zwei Tage", "zwei Tagen"],
      // "73 Tage" is the end of "0,73 Tage", the finding of a review.
      "lb4-pflegesystem.ts": ["73 Tage", "sieben Tage", "vier Monate", "vier Wochen"],
      // Stories only: a second try, a trial stay, the follow-up of a study.
      "lb5-zuhause.ts": ["zwei Tage", "zwei Wochen", "zwölf Monate"],
      "lb6-grenzen.ts": ["vier Wochen"],
      "leave-lab.ts": ["drei Monate", "vier Monate"],
      "scale-lab.ts": ["zwei Tagen"],
      "sign-lab.ts": ["acht Wochen", "fünf Wochen", "vier Wochen", "zwei Tagen", "zwei Wochen"],
      "talk-lab.ts": ["vier Wochen", "zwei Wochen"],
    });
    const linked = new Set(SOURCES.map((s) => s.id));
    for (const [key, a] of Object.entries(ANGABEN)) {
      expect(a.wert.length, key).toBeGreaterThan(1);
      expect(linked.has(a.quelle), `${key}: ${a.quelle}`).toBe(true);
      // Nothing in the table is unused, so a changed law leaves no forgotten line behind.
      const used = Object.entries(files).some(([name, text]) => !name.endsWith("/rechtsstand.ts") && new RegExp(`\\bR\\.${key}\\b`).test(text));
      expect(used, key).toBe(true);
      if (a.gueltigBis) expect(a.gueltigBis > RECHTSSTAND_GEPRUEFT, key).toBe(true);
    }
    expect(Object.entries(ANGABEN).filter(([, a]) => a.gueltigBis).map(([key, a]) => [key, a.gueltigBis])).toEqual([
      ["letzterAlterTag", "2026-12-31"],
      ["bescheidAusnahme", "2027-04-30"],
      ["entlastungAlt", "2026-12-31"],
      ["entlastungGrad1Bis", "2028-06-30"],
    ]);
    expect(Object.entries(ANGABEN).filter(([, a]) => a.gueltigAb).map(([key, a]) => [key, a.gueltigAb])).toEqual([
      ["notvertretungDauer", "2023-01-01"],
      ...["stichtag", "bescheidAusnahme", "entlastungNeu", "entlastungGrad1Bis", "vertretungNeu2", "vertretungNeu5"].map((key) => [key, "2027-01-01"]),
      ["hausnotruf", "2026-04-01"],
    ]);
    // Written down a second time from the statutes, so a slip of the finger in the table does not go unnoticed.
    expect(Object.entries(ANGABEN).filter(([, a]) => /€|Euro/.test(a.wert)).map(([key, a]) => `${key}: ${a.wert}`)).toEqual([
      "beglaubigung: 10 Euro",
      "geld2: 347 €", "geld3: 599 €", "geld4: 800 €", "geld5: 990 €",
      "dienst2: 796 €", "dienst3: 1 497 €", "dienst4: 1 859 €", "dienst5: 2 299 €",
      "tag2: 721 €", "tag3: 1 357 €", "tag4: 1 685 €", "tag5: 2 085 €",
      "entlastungAlt: 131 € im Monat", "entlastungNeu: 393 € im Vierteljahr",
      "vertretung: 3 539 € im Kalenderjahr", "vertretungNeu2: 1 100 €", "vertretungNeu5: 3 000 €",
      "wohnumfeld: 4 180 €", "hausnotruf: 27 €",
      "heim2: 805 €", "heim3: 1 319 €", "heim4: 1 855 €", "heim5: 2 096 €",
      "elternunterhalt: 100 000 €",
    ]);
    expect(RECHTSSTAND_GEPRUEFT).toBe(coverage.checked);
  });

  it("asks for no amount, threshold, period or opening hour in the cards", () => {
    const text = cardTexts.join("\n");
    expect(text).not.toMatch(/Euro|Prozent|%|\d+ (?:Tage|Wochen|Monate|Jahre)|sechs|Montag|\d Uhr/);
    // Emergency numbers are the exception the concept names.
    expect([...new Set(text.match(/\b\d{3}(?: \d{3})?\b/g))].sort()).toEqual(["110", "112", "116 116"]);
    expect(text).not.toMatch(/§/);
  });

  it("keeps cause and correlation apart", () => {
    const kindsOf = (id: string) => [...new Set(claims.filter((c) => c.refs.includes(id)).map((c) => c.kind))].sort();
    for (const id of ["kusoro-2025", "quinn-2021", "simpson-2019", "nakou-2025", "shalowitz-2006", "burnes-2017", "heid-2016", "heid-2017", "williams-2009", "chihuri-2016", "schmitz-2017", "kolodziej-2018", "loyd-2020", "suitor-2014", "bei-2023", "kraemer-2024", "xue-2025", "schmitz-2015", "roth-2013", "gaugler-2010", "cooper-2009", "zqp-analyse", "davies-2021"]) expect(kindsOf(id), id).toEqual(["association"]);
    for (const id of ["burton-2021", "ferguson-2026", "lin-2023", "detering-2010", "goetze-2025", "scheibe-2014", "goncalves-2022", "clemson-2023", "sherrington-2019", "cole-2023", "hooper-2015", "livingston-2020", "maayan-2014", "gomes-2013"]) expect(kindsOf(id), id).toEqual(["experiment"]);
    // The training cut the baby talk by lot; that less baby talk went along with less resistance is a correlation.
    expect(kindsOf("williams-2017")).toEqual(["association", "experiment"]);
    const isLaw = (id: string) => /^(bgb|gbo|lpartg|btog|stgb|sgb5|sgb7|sgb11|sgb12|sgg|pflegezg|fpfzg|fev|pnog|wbvg|pstg|bag|bverfg)-/.test(id);
    for (const c of claims) {
      // Statutes are neither advice nor a finding; a page that explains one may follow it.
      expect(c.kind === "law", c.statement).toBe(isLaw(c.refs[0]!));
      if (c.kind !== "law") expect(c.refs.some(isLaw), c.statement).toBe(false);
      if (/§/.test(c.statement)) expect(c.kind, c.statement).toBe("law");
      if (c.kind === "association") expect(c.statement).not.toMatch(/\b(senkt|senkte|verhindert|verlängert|schützt)\b/);
    }
    expect(claims.filter((c) => c.kind === "law")).toHaveLength(72);
    expect(textOf("hoeren-sehen-kontakt")).toMatch(/Ob die Einsamkeit der Grund war, lässt sich daraus nicht ablesen/);
  });

  it("repeats none of the claims the concept rules out", () => {
    expect(everything).not.toMatch(/Demenztest/);
    expect(everything).not.toMatch(/Hörgerät[^.]*(?:verhindert|schützt vor) /);
    expect(everything).not.toMatch(/wieder zu Kindern|selbst schuld/i);
    expect(everything).not.toMatch(/Führerschein weg|24-Stunden-(?:Kraft|Pflege)/);
    // Cards and lessons quote these ideas only as wrong answers.
    expect(findLesson("vollmacht-und-betreuung")!.takeaway).toMatch(/^Kinder brauchen eine Vollmacht\./);
    expect(textOf("vollmacht-und-betreuung")).toMatch(/Kinder haben kein automatisches Vertretungsrecht/);
    // What the statutes add to the short rule: urgent rehabilitation, land register, conditions for the plan.
    expect(textOf("vollmacht-und-betreuung")).toMatch(/Vertrag mit der Klinik oder über eine eilige Reha/);
    expect(textOf("vollmacht-und-betreuung")).toMatch(/Haus oder ein Grundstück gelten, muss sie öffentlich beglaubigt sein/);
    expect(everything).not.toMatch(/Reha-Vertrag/);
    expect(textOf("notfallmappe-digital")).toContain(`mindestens ${R.medikationsplan} verordnete Medikamente, die im ganzen Körper wirken, gleichzeitig nehmen, und das mindestens ${R.medikationsplanDauer} lang`);
    expect(textOf("hoeren-sehen-kontakt")).toMatch(/bremsten Hörgeräte den geistigen Abbau in drei Jahren insgesamt nicht/);
    expect(textOf("vergesslichkeit-abklaeren")).toMatch(/Ein Test aus dem Internet ersetzt diesen Weg nicht/);
    expect(textOf("notfallmappe-digital")).toMatch(/Das Zentrale Vorsorgeregister verwahrt keine Originale/);
  });

  it("calls the emergency number for every sudden change at home, in text, card and lab", () => {
    expect(findLesson("ploetzlich-verwirrt-notfall")!.takeaway).toMatch(/^Neu und plötzlich verwirrt, teilnahmslos oder einseitig schwach: 112\./);
    expect(findLesson("ploetzlich-verwirrt-notfall")!.quiz.answer).toMatch(/^Die 112 rufen/);
    // The guideline names no number; the lesson says whose rule the number is.
    expect(textOf("ploetzlich-verwirrt-notfall")).toMatch(/Eine Nummer nennt sie nicht\. Dieser Kurs macht daraus/);
    expect(card("verwirrt-zu-hause").concept).toMatch(/^Die 112 rufen/);
    expect(card("delir-klinik").concept).toBe("Sofort dem Personal auf der Station.");
    expect(card("sehen-ploetzlich").concept).toMatch(/112/);
    expect(textOf("veraenderungen-beobachten")).toMatch(/ist das kein Eintrag für den Bogen\. Dann rufst du die 112/);
  });

  it("asks about weariness of life only for the next step of help", () => {
    const lesson = findLesson("vergesslichkeit-abklaeren")!;
    expectInOrder(lesson.paragraphs.at(-1)!.text, ["nimm es ernst", "frag ruhig nach", "entlastet", "112", "bleibst da", "Termin", "TelefonSeelsorge"]);
    const c = card("lebensmuede-ernst-nehmen");
    expect(c.question).toMatch(/erster Schritt/);
    expect(c.concept).toMatch(/ernst nehmen und ruhig nachfragen/);
    expectInOrder(c.sample_solution, ["112", "nicht allein lassen", "Praxis"]);
    expect(everything).not.toMatch(/Selbstmord|Freitod|umbringen|erhäng|Überdosis/i);
  });

  it("states the limits of the law with their conditions", () => {
    const text = textOf("vollmacht-und-betreuung");
    expectInOrder(findLesson("vollmacht-und-betreuung")!.paragraphs[1]!.text, ["eingetragene Lebenspartner", "nur für Gesundheitsfragen", R.notvertretungDauer, "Trennung", "Ablehnung", "Vollmacht oder Betreuung"]);
    expect(text).toMatch(/Eine Notfallbehandlung wartet (?:darauf nicht|auf nichts davon)/);
    expect(text).toMatch(/nach Bundesrecht 10 Euro, die Länder können davon abweichen/);
    expect(text).toMatch(/auch wenn eine bevollmächtigte Person zustimmt/);
    expect(textOf("patientenverfuegung-wuensche")).toMatch(/Niemand darf dazu gezwungen werden, auch nicht für einen Heimplatz/);
    expect(textOf("veraenderungen-beobachten")).toMatch(/ohne Walters Einverständnis grundsätzlich nichts/);
    // Mixed evidence stays mixed.
    expectInOrder(textOf("patientenverfuegung-wuensche"), ["25 von 29", "8 von 27", "In 44 deutschen Pflegeheimen", "keinen messbaren Unterschied", "keine Garantie"]);
    expect([25 / 29, 8 / 27].map((x) => Math.round(x * 100))).toEqual([86, 30]);
  });

  it("leaves the decision with the parents and names where that ends", () => {
    const text = textOf("selbstbestimmung-achten");
    expect(findLesson("selbstbestimmung-achten")!.takeaway).toMatch(/^Deine Eltern entscheiden, auch wenn du es anders machen würdest\./);
    expectInOrder(findLesson("selbstbestimmung-achten")!.paragraphs[4]!.text, ["Andere sind in Gefahr", "Eine Krankheit nimmt das Verstehen", "holst du Hilfe", "zählen Gerdas Wünsche", "kleinste Eingriff"]);
    expect(text).toMatch(/Sagt Gerda Nein, ist das für sich genommen kein Zeichen von Krankheit/);
    expect(card("nein-erwachsen").concept).toMatch(/^Sie selbst/);
    expect(card("grenze-andere").concept).toBe("Wenn andere in Gefahr sind oder eine Krankheit das Verstehen nimmt.");
    // Nobody knows the sentence that persuades for sure.
    expect(textOf("hilfe-anbieten")).toMatch(/Einen Satz, der Eltern sicher überzeugt, kennt niemand/);
    expect(everything).not.toMatch(/Sturkopf|Altersstarrsinn|überreden/i);
  });

  it("answers feelings without inventing anything, and never talks to adults like children", () => {
    const text = textOf("reden-bei-demenz");
    expect(text).toMatch(/Damit musst du nichts behaupten, was nicht stimmt/);
    expect(text).toMatch(/Beides wurde in Heimen untersucht, nicht in Familien/);
    expectInOrder(findLesson("reden-bei-demenz")!.paragraphs[4]!.text, ["Nicht jede Veränderung ist die Demenz", "Stunden oder Tagen", "Delir", "schnelle Hilfe"]);
    expect(card("demenz-ploetzlich-anders").concept).toMatch(/112/);
  });

  it("teaches an open way to end unsafe driving and names the secret ones as a conflict", () => {
    const text = textOf("autofahren-ansprechen");
    expect(text).toMatch(/Dieser Kurs lehrt solche Tricks nicht/);
    expect(text).toMatch(/Ab einer mittelschweren Demenz ist Schluss/);
    expect(text).toMatch(/Das Recht schließt die Eignung bei schwerer Altersdemenz aus/);
    expect(text).toMatch(/Ob das Aufhören der Grund war oder eine Krankheit dahinter, bleibt offen/);
    expect(everything).not.toMatch(/(?:Menschen )?über (?:70|75|80) (?:dürfen|müssen)(?! nicht mehr fahren dürfen)/);
    expect(card("alter-kein-warnzeichen").concept).toMatch(/Warnzeichen beim Fahren und nicht auf das Geburtsjahr/);
    expectInOrder(card("fahren-trotz-warnzeichen").concept, ["Praxis", "Fahrerlaubnisbehörde", "110"]);
  });

  it("dates every rule that changes with the new law, and calls it a decision of parliament", () => {
    const both = ["pflegegrad-beantragen", "leistungen-kombinieren"].map((id) => findLesson(id)!);
    for (const l of both) {
      const texts = l.paragraphs.map((p) => p.text).join("\n");
      expect(texts, l.id).toContain(R.pnogStand);
      expect(texts, l.id).toContain(R.letzterAlterTag);
    }
    // Until it is promulgated the new law is quoted as such and never as valid law.
    const quoted = claims.filter((c) => c.refs.includes("pnog-727"));
    expect(quoted.length).toBeGreaterThanOrEqual(4);
    for (const c of quoted) expect(c.statement).toMatch(/^Nach dem Gesetzesbeschluss/);
    expect(textOf("pflegegrad-beantragen")).toMatch(/Wer schon einen Pflegegrad hat, verliert ihn nicht allein wegen der neuen Grenzen/);
    expect(textOf("pflegegrad-beantragen")).toMatch(/mit hoher Wahrscheinlichkeit zu erwarten sein, nicht mehr nur voraussichtlich/);
    expect(textOf("pflegegrad-beantragen")).toMatch(/Wird ein Pflegegrad später noch einmal überprüft, zählt der Tag dieser Begutachtung/);
    expect(cardTexts.join("\n")).not.toMatch(/2026|2027|Stichtag|Überbrückungsbetrag/);
  });

  it("states care benefits and time off with their conditions", () => {
    const grade = textOf("pflegegrad-beantragen");
    expect(grade).toContain(`${R.gewichte}`);
    // The weights add up, and mind and behaviour share one share.
    expect(WEIGHTED.selfCare[4] + WEIGHTED.illness[4] + WEIGHTED.mind[4] + WEIGHTED.daily[4] + WEIGHTED.mobility[4]).toBe(100);
    expect(grade).toMatch(/Eine einfache E-Mail reicht nicht/);
    expect(GRADE_RULES.new.grades.every((g, i) => g >= GRADE_RULES.old.grades[i]!)).toBe(true);

    const money = textOf("leistungen-kombinieren");
    expect(money).toMatch(/Pflegegeld und Pflegedienst werden deswegen nicht gekürzt/);
    expect(money).toMatch(/Braucht ihr 40 % des Betrags für den Dienst auf, bleiben 60 % des Pflegegelds/);
    expect(money).toMatch(/Der Entlastungsbetrag ist kein Geld auf das Konto/);
    expect(card("tagespflege-ohne-kuerzung").concept).toMatch(/^Es bleibt gleich/);
    expect(card("mischung-geld-dienst").concept).toBe("Es wird anteilig weniger.");

    // Only a carer away for whole days loses half of the Pflegegeld.
    expect(money).toMatch(/Bei tage- oder wochenweiser Vertretung läuft die Hälfte des Pflegegelds weiter/);
    expect(money).toContain(`für weniger als ${R.vertretungStundenweise} aus, wird das Pflegegeld nicht gekürzt`);
    expect(money).toContain(R.vertretungAntrag);

    const job = textOf("beruf-und-pflege");
    expect(findLesson("beruf-und-pflege")!.takeaway).toMatch(/^Kündige nicht als Erstes\. Im Akutfall darfst du für nahe Angehörige kurz fehlen, in jedem Betrieb\./);
    // No place names the short leave as a right without saying for whom.
    const acute = LB4_FIGURES["leave-timeline"]!;
    const planner = Object.fromEntries((["akut", "pflegezeit", "familienzeit"] as const).map((id) => [id, judgeBlock(id, { staff: 900, grade: 2, acute: true, months: 3, partTime: true }).reason]));
    for (const text of [
      findLesson("beruf-und-pflege")!.paragraphs[1]!.text,
      findLesson("beruf-und-pflege")!.quiz.explanation,
      findLesson("beruf-und-pflege")!.workshop.entries[0]!.feedback,
      acute.caption,
      acute.parts[0]!.detail,
      LEAVES[0]!.rule,
      planner.akut!,
      card("akutfall-jeder-betrieb").sample_solution!,
    ]) expect(text).toMatch(/nahe Angehörige/);
    expect(job).toMatch(/Tanten, Onkel, Nachbarn und Freunde gehören nicht dazu/);
    // The long models need proof of the need of care, the short leave does not.
    expect(job).toMatch(/Nachweis der Pflegekasse oder des Medizinischen Dienstes/);
    for (const text of [planner.pflegezeit!, planner.familienzeit!, acute.parts[1]!.detail, acute.parts[2]!.detail]) expect(text).toMatch(/nachweisen|weist .* nach|Nachweis/);
    expect(job).toMatch(/statistisch gesichert ist er nicht/);
    expect(LIMITS.pflegezeitStaff).toBeLessThan(LIMITS.familienpflegezeitStaff);

    const clinic = textOf("klinik-und-entlassung");
    expect(clinic).toMatch(/Ein Unterschied bei den Todesfällen zeigte sich nicht/);
    expect(clinic).toMatch(/Beides lässt sich nicht sicher vermeiden/);
    // The review found its effects for people with an illness, not for those in for an operation such as Gerda.
    expect(clinic).toMatch(/Ob das nach einer Hüftoperation genauso ist, lässt sich daraus nicht ablesen/);
    expect(clinic).toMatch(/ändert nichts selbst/);
    expect(clinic).toMatch(/sagt es sofort dem Personal/);
  });

  it("asks for the risk before the flat, and gives no single spot an effect", () => {
    const falls = findLesson("sturz-und-wohnung")!;
    expect(falls.takeaway).toMatch(/^Erst das Risiko, dann die Wohnung\./);
    expectInOrder(falls.paragraphs[1]!.text, ["Bei erhöhtem Risiko", "115 statt 185", "nicht nach ihrem Risiko ausgewählt", "kein Unterschied", "das ganze Paket", "weiß niemand", "nicht gesichert"]);
    // The figures of the review: 1 847 and 1 145 falls per 1 000 people and year are 38 % fewer.
    expect(Math.round((1 - 1145 / 1847) * 100)).toBe(38);
    expect(falls.paragraphs[3]!.text).toMatch(/Hilde sagt bei jeder Stelle Ja oder Nein, denn es ist Hildes Wohnung/);
    expect(falls.paragraphs[4]!.text).toMatch(/Ein Hausnotruf verhindert keinen Sturz/);
    expectInOrder(falls.paragraphs[5]!.text, ["ziehst du niemanden sofort hoch", "verkürztes oder nach außen gedrehtes Bein", "nicht auftreten", R.notruf, "lass die Person liegen", "obwohl jemand noch gehen kann"]);
    expect(card("huefte-nach-sturz").concept).toMatch(/112 rufen und die Person liegen lassen/);
    expect(everything).not.toMatch(/Stürze (?:lassen sich|sind) (?:alle |immer )?vermeid/);
  });

  it("changes no dose and names no safe sign for thirst", () => {
    const text = textOf("medikamente-trinken-hitze");
    expect(findLesson("medikamente-trinken-hitze")!.takeaway).toMatch(/Setzt nichts eigenmächtig ab, teilt und ergänzt nichts/);
    expect(text).toMatch(/keiner, es wegzulassen/);
    // Hooper 2015 lists the amount somebody drank among the signs that prove nothing on their own.
    const thirst = findLesson("medikamente-trinken-hitze")!.paragraphs.find((p) => p.claims.some((c) => c.refs.includes("hooper-2015")))!;
    expectInOrder(thirst.text, ["kein einzelnes Zeichen sicher", "Durst", "trockene Mund", "Farbe des Urins", "auch nicht die Trinkmenge", "schwach oder schwindlig", R.bereitschaft, "plötzlich verwirrt", R.notruf]);
    expect(thirst.claims[0]!.statement).toMatch(/noch die Trinkmenge zeigen für sich allein zuverlässig/);
    expect(card("wassermangel-kein-einzelzeichen").concept).toMatch(/^Auf kein einzelnes Zeichen, auch nicht auf die Trinkmenge/);
    expect(FIGURES["plan-and-heat"]!.parts[4]!.detail).toMatch(/Eine leere Kanne beweist aber nicht/);
    expect(`${everything}\n${JSON.stringify(cell)}`).not.toMatch(/Achte deshalb auf die Menge|sagt mehr als die Frage/);
    // Every amount to drink comes with its exception.
    for (const p of findLesson("medikamente-trinken-hitze")!.paragraphs) if (/Liter/.test(p.text)) expect(p.text).toMatch(/Herz- oder Nierenschwäche/);
    for (const m of text.matchAll(/Hitzschlag[^.]*\.([^.]*)/g)) expect(m[0]).not.toMatch(/abwarten/);
    expect(card("schwindel-neues-mittel").concept).toMatch(/nichts eigenmächtig absetzen/);
    expect(card("trinkmenge-herzschwaeche").concept).toMatch(/ärztliche Praxis/);
  });

  it("compares the ways of living without a ranking and states the rule on maintenance with its limits", () => {
    const text = textOf("wohnen-wenn-es-nicht-mehr-geht");
    expect(text).toMatch(/eine einzige Person ist rechtlich nicht möglich/);
    expect(text).toMatch(/Zwischen Eheleuten gilt die Grenze nicht/);
    expect(text).toMatch(/kein Versagen/);
    // The two offices behind this paragraph name different sums, so the lesson names none.
    expect(text).toMatch(/Zu den Kosten nennen Fachstellen verschiedene Spannen/);
    // Gifts are another matter than maintenance; both stand in the same paragraph.
    expectInOrder(text, [R.elternunterhalt, "Jedes Kind wird für sich betrachtet", "Etwas anderes sind Geschenke", R.schenkungFrist, "lasst euch beraten"]);
    expect(FIGURES["living-options"]!.caption).toMatch(/keine Rangliste/);
    expect(card("elternunterhalt-grenze").concept).toBe("Erst ab einem sehr hohen eigenen Einkommen im Jahr.");
  });

  it("says that care strains, and that nobody falls ill of it by necessity", () => {
    const text = textOf("aufgaben-teilen-entlastung");
    expectInOrder(text, ["besonders bei mehr als 20 Stunden", "Eine Grenze, ab der es kippt, ist das nicht", "keine höhere Sterblichkeit", "nicht zwangsläufig krank"]);
    // Respite gives time back; an effect on the mood is not shown, and not ruled out either.
    expect(text).toMatch(/weder Nutzen noch Schaden/);
    expect(text).toMatch(/ein Nutzen ist damit nicht ausgeschlossen/);
    expect(everything).not.toMatch(/Pflege(?:n)? macht krank/);
  });

  it("puts distance first when it tips over, and never asks for methods or numbers in a crisis", () => {
    const crisis = findLesson("krise-und-gewalt")!;
    expectInOrder(crisis.paragraphs[1]!.text, ["hörst du auf", "sicher allein sein", "aus dem Zimmer", "Sonst tritt zurück", "ruf jemanden dazu"]);
    expectInOrder(crisis.paragraphs[2]!.text, ["Halte nicht fest", "plötzlich ganz anders", R.notruf, "Bist du in Gefahr, geh weg"]);
    expect(crisis.paragraphs[3]!.text).toMatch(/Eindeutig sind sie selten/);
    expectInOrder(crisis.paragraphs[4]!.text, ["Frag ruhig und direkt", R.notruf, "bleib da", "wenn dir selbst solche Gedanken kommen"]);
    expect(card("wut-beim-pflegen").question).toMatch(/sitzt sicher/);
    expect(card("wut-beim-pflegen").concept).toMatch(/^Aufhören/);
    expect(card("akute-suizidgefahr").concept).toBe("112 rufen und die Person nicht allein lassen.");
    const asked = cell.atoms.find((a) => a.slug === "ae-krise-und-gewalt")!.practice_items.map((i) => `${i.question} ${i.concept}`).join("\n");
    expect(asked).not.toMatch(/Wie (?:viele|oft|häufig)|Prozent|Methode/);
  });

  it("explains the help at the end of life without promising a painless death", () => {
    const text = textOf("abschied-und-trauer");
    expect(findLesson("abschied-und-trauer")!.takeaway).toMatch(/^Palliativ heißt lindern, nicht aufgeben\./);
    expect(everything).not.toMatch(/schmerzfrei/i);
    // Every place says that volunteers do not nurse.
    expect(text).toMatch(/Pflegen und Medikamente geben ist nicht ihre Aufgabe/);
    expect(FIGURES["care-signpost"]!.parts[2]!.detail).toMatch(/Sie pflegen nicht/);
    expect(card("hospizdienst-aufgabe").concept).toMatch(/hören zu/);
    // A niece is no close relative in the sense of the act.
    expect(text).toMatch(/Eine Nichte wie Renate gehört nach dem Gesetz nicht zu den nahen Angehörigen/);
    const [, , , , hours, days, grief] = findLesson("abschied-und-trauer")!.paragraphs.map((p) => p.text) as [string, string, string, string, string, string, string];
    // Time to say goodbye is only there when the death was expected and is certain.
    expectInOrder(hours, ["unerwartet leblos", "nicht sicher", R.notruf, "War Hildes Tod erwartet", "nichts in Minuten", R.bereitschaft, "regelt das Bundesland", R.ueberfuehrung, "am nächsten Tag ein Bestattungsunternehmen"]);
    expectInOrder(days, [R.sterbefallFrist, "Schulden", R.ausschlagung, "Verkauft, verschenkt und verteilt bis zur Entscheidung nichts"]);
    const plan = findLesson("abschied-und-trauer")!.tasks[2];
    expect(plan.prompt).toMatch(/wie es alle erwartet hatten/);
    expectInOrder(plan.model, ["Bereitschaftsdienst", "Am Samstagvormittag", "beauftragt noch am Samstag", "überführt", "Am Montag", "Testament", "Schulden", "wer erbt"]);
    // Gomes 2013 counted deaths at home, not wishes fulfilled.
    expect(text).not.toMatch(/wo sie sein wollten/);
    expectInOrder(grief, ["keine Krankheit", "mehr als einem halben Jahr", "selbst nicht mehr leben zu wollen", "gleich Hilfe"]);
  });

  it("tells the same about Hilde in quiz, calculator and picture of the day", () => {
    expect(findLesson("pflegegrad-beantragen")!.quiz.answer).toMatch(/essen kann Hilde allein/);
    expect(PERSONS.find((p) => p.id === "hilde")!.text).toMatch(/Essen und zur Toilette gehen kann Hilde allein/);
    expect(CARE_DAY.flatMap((r) => r.marks.map((m) => m[1])).join(" ")).not.toMatch(/\bessen\b|Toilette/i);
    expect(textOf("pflegegrad-beantragen")).not.toMatch(/Hilde findet nicht allein von der Toilette/);
  });

  it("gives the same rule against fraud in lesson, note, card and lab", () => {
    expectInOrder(findLesson("telefonbetrug-erkennen")!.paragraphs[1]!.text, ["auflegen, die bekannte Nummer selbst wählen und nichts übergeben", "nie aus dem Gespräch und nicht über die Rückruftaste", "Display", "fälschen", "110"]);
    expect(card("schockanruf-auflegen").concept).toBe("Auflegen und die bekannte Nummer selbst wählen.");
    expectInOrder(card("geld-schon-weg").concept, ["110", "Bank"]);
    expect(card("polizei-wertsachen").concept).toMatch(/^Nein, nie/);
  });

  it("asks nothing in the cards that a neighbouring package already asks", () => {
    const questions = cell.atoms.flatMap((a) => a.practice_items.map((i) => `${i.question} ${i.concept}`)).join("\n");
    // gesunder-koerper asks for the FAST test, balance and heatstroke; traegheit-besiegen for the main signs of a depression.
    expect(questions).not.toMatch(/FAST|Mundwinkel|Gleichgewicht|Hitzschlag|zwei Wochen|Hauptsymptom/);
    // meister-klarheit-ordnung asks how long papers are kept.
    expect(questions).not.toMatch(/aufheben|aufbewahren|Aufbewahrungsfrist/i);
  });

  it("pins the solutions of the workshops", () => {
    expect(Object.fromEntries(LESSONS.map((l) => [l.id, l.workshop.entries.map((e) => e.target).join("")]))).toEqual({
      "ploetzlich-verwirrt-notfall": "012345",
      "veraenderungen-beobachten": "012021",
      "vergesslichkeit-abklaeren": "01202",
      "hoeren-sehen-kontakt": "01201",
      "selbstbestimmung-achten": "00112",
      "hilfe-anbieten": "01234",
      "reden-bei-demenz": "10210",
      "autofahren-ansprechen": "01102",
      "vollmacht-und-betreuung": "01233",
      "patientenverfuegung-wuensche": "01221",
      "notfallmappe-digital": "0011022",
      "telefonbetrug-erkennen": "01223",
      "pflegegrad-beantragen": "001122",
      "leistungen-kombinieren": "01233",
      "beruf-und-pflege": "01212",
      "klinik-und-entlassung": "01234",
      "sturz-und-wohnung": "01201",
      "medikamente-trinken-hitze": "01021",
      "wohnen-wenn-es-nicht-mehr-geht": "10212",
      "aufgaben-teilen-entlastung": "012021",
      "krise-und-gewalt": "012345",
      "abschied-und-trauer": "01231",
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

  it("lists the help lines, the 112 on top, and says which ones do not answer at night", () => {
    expect(HELPLINES.map((h) => h.name)).toHaveLength(7);
    expect(HELPLINES.slice(0, 3).map((h) => h.contact)).toEqual([R.notruf, R.polizei, R.bereitschaft]);
    for (const h of HELPLINES) {
      expect(h.url).toMatch(/^https:\/\//);
      expect(h.availability.startsWith("24/7"), h.name).toBe(h.is24_7);
    }
    expect(HELPLINES.filter((h) => !h.is24_7).map((h) => h.name)).toEqual(["Pflegetelefon", "Giftnotruf"]);
    expect(HELPLINES.find((h) => h.name === "Pflegetelefon")!.availability).toContain(R.pflegetelefonZeiten);
  });

  it("never guesses the pronouns of the invented persons", () => {
    for (const text of [...LESSONS.flatMap(learnerTexts), ...cardTexts, ...labTexts]) {
      expect(text).not.toMatch(/\b(Alex|Sam|Kim|Toni|Renate|Gerda|Walter|Hilde|Ayşe|Mehmet)\b[^.?!:]*\b(ihm|ihn|ihrem|seinem|seinen)\b/);
    }
  });
});

describe("figures", () => {
  it("gives every part of a picture a label that says what changes", () => {
    for (const l of LESSONS) {
      const figure = FIGURES[l.figureId]!;
      expect(figure.parts.length, l.id).toBeGreaterThanOrEqual(3);
      expect(new Set(figure.parts.map((p) => p.label)).size, l.id).toBe(figure.parts.length);
      const pictures = figure.parts.map((_, i) => renderFigure(l.figureId, i));
      expect(new Set(pictures).size, l.id).toBe(pictures.length);
    }
  });

  it("puts every cause on one compressed axis, the emergencies left of the slow changes", () => {
    const hour = 1;
    const day = 24;
    // Equal factors are equal distances.
    expect(tempoX(day * 10) - tempoX(day)).toBeCloseTo(tempoX(hour * 10) - tempoX(hour), 6);
    const ranges = [...renderFigure("tempo-axis", 0).matchAll(/data-range="(\w+)" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)];
    expect(ranges.map((m) => m[1])).toEqual(TEMPO_ROWS.map((r) => r.id));
    ranges.forEach((m, i) => {
      expect(Number(m[2]), m[1]).toBeCloseTo(tempoX(TEMPO_ROWS[i]!.from), 0);
      expect(Number(m[2]) + Number(m[3]), m[1]).toBeCloseTo(tempoX(TEMPO_ROWS[i]!.to), 0);
    });
    expect(TEMPO_ROWS.map((r) => r.id)).toEqual(["stroke", "delir", "depression", "dementia"]);
    expect(TEMPO_ROWS[1]!.to).toBeLessThan(TEMPO_ROWS[2]!.from);
  });

  it("draws less noise from step to step while the voice stays the same", () => {
    const html = renderFigure("table-talk", 0);
    const heights = (bar: string) => [...html.matchAll(new RegExp(`data-bar="${bar}"[^>]*? height="([\\d.]+)"`, "g"))].map((m) => Number(m[1]));
    const noise = heights("noise");
    expect(noise).toHaveLength(NOISE.length);
    noise.slice(1).forEach((h, i) => expect(h).toBeLessThan(noise[i]!));
    noise.forEach((h, i) => expect(h / NOISE[i]!.noise).toBeCloseTo(noise[0]! / NOISE[0]!.noise, 6));
    expect(new Set(heights("voice")).size).toBe(1);
  });

  it("shows the living will as a refusal where it applies", () => {
    const html = renderFigure("situation-match", 2);
    expect(html).toContain("Es gilt: nicht beatmen");
    expect(html).not.toMatch(/Beatmung beginnen|umsetzen</);
  });

  it("shows freedom and danger as counted steps, and calls them unmeasured", () => {
    const html = renderFigure("freedom-scale", 0);
    const count = (kind: string) => [...html.matchAll(new RegExp(`data-step="${kind}"`, "g"))].length;
    expect(count("freedom")).toBe(FREEDOM_STEPS.reduce((n, s) => n + s.freedom, 0));
    expect(count("danger")).toBe(FREEDOM_STEPS.reduce((n, s) => n + s.danger, 0));
    expect(FIGURES["freedom-scale"]!.caption).toMatch(/gemessen ist hier nichts/);
    // The shared solution costs no freedom; taking the ladder away does.
    expect(FREEDOM_STEPS.map((s) => s.freedom)).toEqual([4, 4, 4, 1]);
    expect(FREEDOM_STEPS.map((s) => s.danger)).toEqual([4, 3, 1, 1]);
  });

  it("finds a replacement for every trip of the week", () => {
    const html = renderFigure("trip-week", 0);
    expect(new Set(TRIPS.map((t) => t.day)).size).toBe(TRIPS.length);
    for (const t of TRIPS) for (const word of [t.trip, ...t.way]) expect(html).toContain(word);
  });

  it("draws the weights of the assessment to scale and every help at its hour", () => {
    const html = renderFigure("care-day", 0);
    const bars = [...html.matchAll(/data-weight="([\d.]+)" x="\d+" y="[\d.]+" width="(\d+)"/g)].map((m) => [Number(m[1]), Number(m[2])]);
    expect(bars.map(([w]) => w)).toEqual(CARE_DAY.map((r) => WEIGHTED[r.module][4]));
    for (const [w, px] of bars) expect(px! / w!).toBeCloseTo(2, 6);
    const dots = [...html.matchAll(/data-hour="([\d.]+)" cx="([\d.]+)"/g)];
    expect(dots).toHaveLength(CARE_DAY.reduce((n, r) => n + r.marks.length, 0));
    for (const m of dots) expect(Number(m[2])).toBeCloseTo(dayX(Number(m[1])), 6);
  });

  it("fills the week without two bricks in one cell", () => {
    const cells = WEEK_BRICKS.flatMap((b) => b.cells.flatMap((c) => Array.from({ length: c.rows }, (_, i) => `${c.day}/${c.from + i}`)));
    expect(new Set(cells).size).toBe(cells.length);
    expect(cells.every((c) => /^[0-6]\/[0-2]$/.test(c))).toBe(true);
    const own = [...renderFigure("week-bricks", 0).matchAll(/class="svg-sub">Ayşe</g)].length;
    expect(own).toBe(7 * 3 - cells.length);
  });

  it("draws the leaves to scale with the months of the dated table", () => {
    const html = renderFigure("leave-timeline", 0);
    const bars = [...html.matchAll(/data-months="([\d.]+)" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
    expect(bars.map(([m]) => m)).toEqual(LEAVES.map((l) => l.months));
    for (const [m, x, w] of bars) {
      expect(x).toBe(monthX(0));
      expect(x! + w!).toBeCloseTo(monthX(m!), 0);
    }
    expect(LEAVES[1]!.months).toBe(LIMITS.pflegezeitMonths);
    expect(R.familienpflegezeitDauer).toBe(`${LEAVES[2]!.months} Monate`);
    // Ten working days are two weeks.
    expect(LEAVES[0]!.months * 30.4).toBeCloseTo(14, 0);
  });

  it("leads every daily path through the doors of the flat and none into the unused rooms", () => {
    const roomAt = ([x, y]: readonly [number, number]) => ROOMS.find((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h)!.id;
    expect(ROOMS.reduce((n, r) => n + r.w * r.h, 0)).toBe(PLAN.w * PLAN.h);
    const walked = new Set<string>();
    for (const path of PATHS) {
      path.points.slice(1).forEach((to, i) => {
        const from = path.points[i]!;
        for (let k = 0; k <= 200; k++) walked.add(roomAt([from[0] + ((to[0] - from[0]) * k) / 200, from[1] + ((to[1] - from[1]) * k) / 200]));
      });
    }
    expect([...walked].sort()).toEqual(["bad", "flur", "kueche", "schlafen", "wohnen"]);
    expect(UNUSED_ROOMS.filter((r) => walked.has(r))).toEqual([]);
    PATHS.forEach((p, i) => expect(renderFigure("daily-paths", i)).toContain(`data-active-path="${p.id}"`));
    // The last card shows the rooms that can wait instead of a path.
    expect(renderFigure("daily-paths", 4)).not.toContain("data-active-path");
    expect(renderFigure("daily-paths", 4).match(/fill="var\(--gold-soft\)"/g)).toHaveLength(UNUSED_ROOMS.length);
  });

  it("counts the packs of the text and draws the hot day to scale", () => {
    const html = renderFigure("plan-and-heat", 0);
    expect([...html.matchAll(/data-pack="plan"/g)]).toHaveLength(PACKS.plan);
    expect([...html.matchAll(/data-pack="open"/g)]).toHaveLength(PACKS.box - PACKS.plan);
    expect(findLesson("medikamente-trinken-hitze")!.intro).toMatch(/elf Packungen, auf dem Medikationsplan stehen sieben Mittel/);
    expect([PACKS.box, PACKS.plan]).toEqual([11, 7]);
    const curve = html.match(/data-heat-curve d="M([^"]+)"/)![1]!.split("L").map((p) => p.split(" ").map(Number));
    expect(curve).toHaveLength(HEAT_CURVE.length);
    HEAT_CURVE.forEach(([hour, degrees], i) => {
      expect(curve[i]![0]).toBeCloseTo(heatX(hour), 0);
      expect(curve[i]![1]).toBeCloseTo(heatY(degrees), 6);
    });
    // Five degrees are the same distance everywhere on the axis.
    expect(heatY(20) - heatY(25)).toBe(heatY(30) - heatY(35));
    expect(Math.max(...HEAT_CURVE.map(([, d]) => d))).toBe(35);
    const jugs = [...html.matchAll(/data-jug="([\d.]+)"/g)].map((m) => Number(m[1]));
    expect([...jugs].sort((a, b) => b - a)).toEqual(jugs);
  });

  it("draws as many hours in each ring as the number in its middle", () => {
    const html = renderFigure("living-options", 0);
    expect(html.match(/data-span="/g)).toHaveLength(HOUSING.reduce((n, h) => n + h.spans.length, 0));
    for (const h of HOUSING) expect(h.spans.reduce((n, s) => n + s.to - s.from, 0), h.name.join(" ")).toBe(Number(h.center[0]));
    // One carer in the household works no more than the law allows on average.
    expect(`${HOUSING[1]!.center[0]} Stunden`).toBe(R.betreuungskraftZeit);
    // Six in the morning is on the right, six in the evening on the left.
    expect(dayArc(0, 0, 10, 6, 18).replace("-0.00", "0.00")).toBe("M10.00 0.00A10 10 0 0 1 -10.00 0.00");
  });

  it("gives every task on the board a name and every step an exit", () => {
    const board = renderFigure("task-board", 0);
    for (const c of BOARD) expect(board.match(new RegExp(`data-task="${c.name}"`, "g")), c.name).toHaveLength(c.tasks.length);
    // On a phone the text below the picture has to carry what the small print says.
    const told = (id: string): string => FIGURES[id]!.parts.map((x) => x.detail).join(" ");
    for (const word of ["Abendessen", "Zubettgehen", "Samstag", "Augenarztpraxis", "Rechnungen", "um sieben", "Waschen und Anziehen", "dienstags und freitags", "Urlaub", "nächsten Termin"]) expect(told("task-board"), word).toContain(word);
    for (const word of ["Hausnotruf", "Bereitschaft in der Nacht ist Arbeitszeit", "Notruf", "einen eigenen", "Auch nachts ist Personal da"]) expect(told("living-options"), word).toContain(word);
    const stairs = renderFigure("escalation-steps", 0);
    const heights = [...stairs.matchAll(/data-step-height="(\d+)"/g)].map((m) => Number(m[1]));
    expect(heights).toHaveLength(4);
    heights.slice(1).forEach((h, i) => expect(h - heights[i]!).toBe(stepTop(0) - stepTop(1)));
    expect(stairs.match(/>Ausgang</g)).toHaveLength(4);
    const signs = renderFigure("care-signpost", 0);
    for (const name of ["Hausarztpraxis und Pflegedienst", "SAPV-Team", "Ambulanter Hospizdienst", "Stationäres Hospiz"]) expect(signs).toContain(`>${name}<`);
  });

  it("shows no child without a power of attorney as someone who may decide", () => {
    expect(POWER_ROWS[0]!.cells.map(([kind]) => kind)).toEqual(["no", "no", "no"]);
    // Spouses: health only, and only for a time.
    expect(POWER_ROWS[1]!.cells).toEqual([["limited", "befristet"], ["no", "nein"], ["no", "nein"]]);
    const cells = [...renderFigure("who-decides", 0).matchAll(/data-cell="(\w+)"/g)].map((m) => m[1]);
    expect(cells).toEqual(POWER_ROWS.flatMap((r) => r.cells.map(([kind]) => kind)));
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
    expect(cell.atoms.map((a) => a.slug)).toEqual(PINNED_IDS.map((id) => `ae-${id}`));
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
          subject: "alternde-eltern",
          topic_code: `etappe-${lesson.lb}`,
          topic_title: STAGES.find((s) => s.lb === lesson.lb)!.title,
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
        expect(item.slug).toMatch(/^ae-/);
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

  it("cites only checked pages in the cell", () => {
    const urls = new Set(SOURCES.map((s) => s.url));
    expect(cell.sources[0]!.uri).toBe("https://academy.zam-os.org/alternde-eltern/");
    for (const s of cell.sources.slice(1)) expect(urls.has(s.uri), s.uri).toBe(true);
  });
});

describe("storage, deep links & workshop helpers", () => {
  it("uses unique storage, reset-epoch and theme keys for alternde-eltern", () => {
    expect(STORAGE_KEY).toBe("alternde_eltern_progress_v1");
    expect(RESET_EPOCH_KEY).toBe("alternde_eltern_reset_epoch_v1");
    expect(THEME_KEY).toBe("alternde_eltern_theme");
  });

  it("parses valid deep links and ignores malformed values", () => {
    expect(parseTrainingDeepLink("#lesson=vollmacht-und-betreuung&level=2")).toEqual({
      lessonId: "vollmacht-und-betreuung",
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
    const text = "Kinder brauchen eine Vollmacht, denn von selbst rücken sie nicht nach.";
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
