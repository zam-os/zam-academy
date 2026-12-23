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
import { ANGABEN, R, RECHTSSTAND_GEPRUEFT } from "../src/data/rechtsstand";
import { FIGURES, renderFigure } from "../src/figures";
import { NOISE, TEMPO_ROWS, tempoX } from "../src/figures/lb1";
import { POWER_ROWS } from "../src/figures/lb3";
import { LAB_REFS } from "../src/labs";
import type { Lesson } from "../src/model/types";
import { CALLS } from "../src/models/call-lab";
import { COMPASS_CASES } from "../src/models/compass-lab";
import { SIGN_SCENES } from "../src/models/sign-lab";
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
  "vollmacht-und-betreuung",
  "patientenverfuegung-wuensche",
  "notfallmappe-digital",
  "telefonbetrug-erkennen",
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
/** Every sentence of the three labs, so that the rules for texts hold there too. */
const labTexts = [...JSON.stringify([SIGN_SCENES, COMPASS_CASES, CALLS]).matchAll(/"(?:title|text|label|sign|capable|urgent|proxy|spouse)":"([^"]+)"/g)].map((m) => m[1]!);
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
  it("pins the 8 semantic lesson IDs (LB 1 and LB 3) and attaches the 3 main labs", () => {
    expect(LESSONS.map((l) => l.id)).toEqual([...PINNED_IDS]);
    expect(CORE_LESSONS).toHaveLength(8);
    expect(LESSONS.map((l) => l.lb)).toEqual([1, 1, 1, 1, 3, 3, 3, 3]);
    expect(STAGES.map((s) => [s.lb, s.topicCode, s.title])).toEqual([
      [1, "etappe-1", "Veränderungen und Notfälle erkennen"],
      [3, "etappe-3", "Vorsorge und Ordnung"],
    ]);
    expect(LESSONS.map((l) => l.lab).filter(Boolean)).toEqual(["sign-guide", "care-compass", "call-bench"]);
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
      "vollmacht-und-betreuung": 2,
      "patientenverfuegung-wuensche": 2,
      "notfallmappe-digital": 3,
      "telefonbetrug-erkennen": 1,
    });
    // Sudden confusion comes first wherever changes of the mind or an emergency are the topic.
    for (const l of LESSONS.filter((x) => x.lb === 1)) expect(noteTitles(l.id)[0], l.id).toBe(sudden);
    expect(noteTitles("vergesslichkeit-abklaeren")).toContain("Jemand spricht davon, nicht mehr leben zu wollen");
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

  it("keeps phone numbers, amounts and periods in one dated table", () => {
    const files = import.meta.glob("../src/**/*.ts", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
    expect(Object.keys(files).length).toBeGreaterThan(20);
    const known: Record<string, string[]> = {};
    for (const [name, text] of Object.entries(files)) {
      if (name.endsWith("/rechtsstand.ts")) continue;
      expect(text, name).not.toMatch(/\b11[02]\b/);
      expect(text, name).not.toMatch(/116[\s ](?:1\d\d|0)|&nbsp;11\d|0800|030[\s ]?20|0180/);
      expect(text, name).not.toMatch(/sechs (?:Monate|Wochen)|\d+(?:[\s ]|&nbsp;)?(?:Euro|€) (?:je|pro)|\b10 Euro\b|mindestens drei\b/);
      const spans = [...text.matchAll(/(?<![\wäöü])((?:zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf|\d+)(?:[\s ]|&nbsp;)(?:Monaten?|Wochen|Tagen?))(?![\wäöü])/g)].map((m) => m[1]!);
      if (spans.length) known[name.split("/").pop()!] = [...new Set(spans)].sort();
    }
    // Every other span in days, weeks or months is known by place: none of these is a legal period.
    expect(known).toEqual({
      "lb1-erkennen.ts": ["acht Wochen", "drei Monaten"],
      "lb1.ts": ["zwei Wochen"],
      "lb3-vorsorge.ts": ["vier Wochen", "zwei Tage", "zwei Tagen"],
      "sign-lab.ts": ["acht Wochen", "fünf Wochen", "vier Wochen", "zwei Tagen", "zwei Wochen"],
    });
    const linked = new Set(SOURCES.map((s) => s.id));
    for (const [key, a] of Object.entries(ANGABEN)) {
      expect(a.wert.length, key).toBeGreaterThan(1);
      expect(linked.has(a.quelle), `${key}: ${a.quelle}`).toBe(true);
      expect(a.gueltigBis, key).toBeNull();
    }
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
    for (const id of ["kusoro-2025", "quinn-2021", "simpson-2019", "nakou-2025", "shalowitz-2006", "burnes-2017"]) expect(kindsOf(id), id).toEqual(["association"]);
    for (const id of ["burton-2021", "ferguson-2026", "lin-2023", "detering-2010", "goetze-2025", "scheibe-2014"]) expect(kindsOf(id), id).toEqual(["experiment"]);
    const isLaw = (id: string) => /^(bgb|gbo|lpartg|btog|stgb|sgb5)-/.test(id);
    for (const c of claims) {
      // Statutes are neither advice nor a finding; a page that explains one may follow it.
      expect(c.kind === "law", c.statement).toBe(isLaw(c.refs[0]!));
      if (c.kind !== "law") expect(c.refs.some(isLaw), c.statement).toBe(false);
      if (/§/.test(c.statement)) expect(c.kind, c.statement).toBe("law");
      if (c.kind === "association") expect(c.statement).not.toMatch(/\b(senkt|senkte|verhindert|verlängert|schützt)\b/);
    }
    expect(claims.filter((c) => c.kind === "law")).toHaveLength(21);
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
      "vollmacht-und-betreuung": "01233",
      "patientenverfuegung-wuensche": "01221",
      "notfallmappe-digital": "0011022",
      "telefonbetrug-erkennen": "01223",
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

  it("has 8 atoms with 4 cards each, 40 independent ULIDs and valid curricula", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.version).toBe("2026.12.1");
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
    expect(seenIds.size).toBe(40);
    expect(entropy.size).toBe(40);
    expect(slugs.size).toBe(32);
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
