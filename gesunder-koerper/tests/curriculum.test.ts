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
import { RING_PARTS } from "../src/figures/lb1";
import { LAB_REFS } from "../src/labs";
import type { Lesson } from "../src/model/types";
import { SLEEP_GUIDE } from "../src/models/sleep-guide-lab";
import { lessonTextHtml } from "../src/lesson-text";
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
  "schlafdruck-innere-uhr",
  "schlafbedarf-schlafmythen",
  "schlafprobleme-hilfe",
  "schlaf-schichtdienst",
  "sicher-beginnen-warnzeichen",
  "bewegungswoche",
  "schritte-intensitaet",
  "sitzen-wege-snacks",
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

const bySlug = new Map(cell.atoms.flatMap((a) => a.practice_items).map((i) => [i.slug, i] as const));
const card = (slug: string) => bySlug.get(`gk-${slug}`)!;

describe("curriculum & German learner-text conventions", () => {
  it("pins all 8 semantic lesson IDs (LB 1 and LB 2) and attaches the 4 main labs", () => {
    expect(LESSONS.map((l) => l.id)).toEqual([...PINNED_IDS]);
    expect(CORE_LESSONS).toHaveLength(8);
    expect(LESSONS.map((l) => l.lb)).toEqual([1, 1, 1, 1, 2, 2, 2, 2]);
    expect(STAGES.map((s) => [s.lb, s.topicCode, s.title])).toEqual([
      [1, "etappe-1", "Schlafen"],
      [2, "etappe-2", "In Bewegung kommen"],
    ]);
    expect(LESSONS.map((l) => l.lab).filter(Boolean)).toEqual(["sleep-model", "sleep-guide", "warning-guide", "week-budget"]);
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
    expect(everything).not.toMatch(/\d{5}/);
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
  const noteText = (id: string): string[] => findLesson(id)!.safetyNotes!.map((n) => `${n.title}\n${n.body}`);

  it("puts stop signs and the 112 before the text of every lesson that asks for exertion", () => {
    for (const l of LESSONS.filter((x) => x.lb === 2)) {
      expect(l.safetyFirst, l.id).toBe(true);
      const first = noteText(l.id)[0]!;
      expect(first, l.id).toMatch(/Brust/);
      expect(first, l.id).toMatch(/112/);
    }
    expect(LESSONS.filter((l) => l.safetyNotes?.length).map((l) => l.id)).toEqual([
      "schlafprobleme-hilfe",
      "sicher-beginnen-warnzeichen",
      "bewegungswoche",
      "schritte-intensitaet",
      "sitzen-wege-snacks",
    ]);
    for (const id of ["sicher-beginnen-warnzeichen", "bewegungswoche"]) expect(noteText(id), id).toHaveLength(5);
    for (const id of ["schritte-intensitaet", "sitzen-wege-snacks"]) {
      expect(noteText(id), id).toHaveLength(1);
      expectInOrder(noteText(id)[0]!, ["Brust", "fünf Minuten oder in Ruhe", "Zusammenbruch", "Lähmung oder Taubheit", "Sprache", "Sehen", "sofort 112", "auch wenn es wieder verschwindet", "nur bei Anstrengung", "noch heute", "Fieber", "Sicher starten, rechtzeitig stoppen"]);
    }
  });

  it("renders every safety note above the text, or none at all", () => {
    for (const l of LESSONS) {
      const html = lessonTextHtml(l);
      const read = html.indexOf("VERSTEHEN");
      expect(read, l.id).toBeGreaterThan(0);
      expect(html.includes("ZUERST LESEN"), l.id).toBe(l.safetyFirst === true);
      expect(html.match(/class="safety-callout"/g)?.length ?? 0, l.id).toBe(l.safetyNotes?.length ?? 0);
      for (const note of l.safetyNotes ?? []) {
        for (const text of [note.title, note.body]) {
          expect(html.indexOf(esc(text)), `${l.id}: ${text}`).toBeGreaterThan(html.indexOf("ZUERST LESEN"));
          expect(html.indexOf(esc(text)), `${l.id}: ${text}`).toBeLessThan(read);
        }
      }
      for (const p of l.paragraphs) expect(html.indexOf(esc(p.text)), l.id).toBeGreaterThan(read);
    }
  });

  it("limits the four weeks to benzodiazepines and Z-drugs", () => {
    // Other prescribed drugs follow other rules (iqwig-schlafmittel), so a sentence with the limit names its drugs.
    const text = JSON.stringify([LESSONS, SLEEP_GUIDE.cases, FIGURES, cell.atoms]);
    const limits = text.split(/(?<=[.?!])\s|"/).filter((s) => /(höchstens|Höchstens)[^.]*vier Wochen/.test(s));
    expect(limits.length).toBeGreaterThanOrEqual(4);
    for (const s of limits) expect(s).toMatch(/Benzodiazepine|Z-Substanz|dieser Mittel|^Empfohlen werden sie|^Deshalb sollen sie/);
  });

  it("draws the shift ring at the hours its text names", () => {
    const clock = (h: number): string => `${Math.floor(h % 24)}${h % 1 ? ":30" : ""}`;
    for (const p of RING_PARTS.filter((x) => /\d/.test(x.text))) expect(p.text).toContain(`${clock(p.from)} bis ${clock(p.to)} Uhr`);
    for (const [i, p] of RING_PARTS.entries()) if (i) expect(p.from, p.title).toBeGreaterThanOrEqual(RING_PARTS[i - 1]!.to);
    expect(RING_PARTS.find((p) => p.title === "Tageslicht")!.to - 37).toBe(0.5);
  });

  it("keeps the order inside the five notes on exertion", () => {
    const [chest, stroke, collapse, back, ill] = noteText("sicher-beginnen-warnzeichen") as [string, string, string, string, string];
    expectInOrder(chest, ["sofort 112", "länger als fünf Minuten", "in Ruhe", "Ruf sofort die 112", "Fahr nicht selbst", "Bereitschaftsdienst"]);
    expectInOrder(stroke, ["Mundwinkel", "sofort 112", "plötzlich", "Taubheit auf einer Körperseite", "Schwindel mit unsicherem Gang", "starke Kopfschmerzen", "Ruf sofort die 112", "auch wenn die Zeichen nach einigen Minuten wieder verschwinden"]);
    expectInOrder(collapse, ["112 und drücken", "Ruf die 112", "Telefon laut", "Prüf die Atmung mit Hilfe der Leitstelle", "nur schnappend", "Herzdruckmassage", "Defibrillator"]);
    expectInOrder(back, ["Genital- oder Gesäßbereich", "sofort ins Krankenhaus", "Wasserlassen", "Warte nicht bis später am Tag", "ruf die 112", "Fieber"]);
    expect(back).not.toMatch(/noch heute|heute noch/);
    expect(ill).toMatch(/Fieber/);
    expect(ill).toMatch(/112/);
  });

  it("puts the emergency call before the breathing check wherever a collapse is described", () => {
    const lesson = findLesson("sicher-beginnen-warnzeichen")!;
    expectInOrder(lesson.paragraphs[3]!.text, ["Reagiert die Person nicht", "112", "Telefon laut", "Atmung mit Hilfe der Leitstelle", "drückst"]);
    expectInOrder(lesson.tasks[1].model, ["ruft jemand sofort die 112", "Atmung zu beurteilen", "Herzdruckmassage", "Defibrillator"]);
    expect(card("zusammenbruch-reihenfolge").concept).toBe("Die 112 anrufen, dann die Atmung mit Hilfe der Leitstelle prüfen.");
    expect(card("brust-112").concept).toBe("Sofort die 112 rufen und bei der Person bleiben.");
    expectInOrder(card("ruecken-taubheit").concept, ["Sofort ins Krankenhaus", "112"]);
    expectInOrder(card("enge-bei-anstrengung").concept, ["Training beenden", "noch heute ärztlich"]);
    expect(card("enge-bei-anstrengung").sample_solution).toMatch(/in Ruhe oder hält sie länger als fünf Minuten an, gilt sofort die 112/);
    expect(cardTexts.join(" ")).not.toMatch(/0800|116 ?1\d\d/);
  });

  it("names both positions where experts disagree about a check before starting", () => {
    const text = findLesson("sicher-beginnen-warnzeichen")!.paragraphs[1]!.text;
    expectInOrder(text, ["nicht einig", "Deutsche Herzstiftung", "über 45", "US-Fachleute", "Einig sind sich beide", "Herzkrankheit oder Beschwerden"]);
  });

  it("limits sleeping pills and never suggests stopping them at once", () => {
    const text = textOf("schlafprobleme-hilfe");
    expect(text).toMatch(/höchstens für vier Wochen, das langsame Absetzen eingerechnet/);
    expect(text).toMatch(/setzt sie nicht plötzlich ab/);
    expect(findLesson("schlafprobleme-hilfe")!.takeaway).toMatch(/nie plötzlich ab/);
    expect(card("schlafmittel-dauer").concept).toBe("Vier Wochen, das langsame Absetzen schon eingerechnet.");
    expect(card("schlafmittel-absetzen").concept).toMatch(/^Nicht plötzlich absetzen/);
    expect(text).toMatch(/Ob es bei dir so ist, klärt die Praxis und nicht diese App/);
    // The market figure names who paid for it.
    const claim = findLesson("schlafprobleme-hilfe")!.paragraphs.flatMap((p) => p.claims).find((c) => c.refs.includes("benjafield-2019"))!;
    expect(claim.statement).toMatch(/Gerätehersteller ResMed bezahlt/);
    expectInOrder(noteText("schlafprobleme-hilfe")[0]!, ["Halte sofort", "10 bis 20 Minuten", "fahr nicht weiter"]);
  });

  it("states the rights of night workers with their conditions", () => {
    const text = textOf("schlaf-schichtdienst");
    expectInOrder(text, ["mindestens 48 Tagen im Jahr", "alle drei Jahre", "ab 50 jedes Jahr", "Die Kosten trägt der Arbeitgeber"]);
    expectInOrder(findLesson("schlaf-schichtdienst")!.paragraphs[5]!.text, ["arbeitsmedizinischer Feststellung", "Kind unter zwölf Jahren", "sonst niemand", "schwerpflegebedürftigen Angehörigen", "Dringende betriebliche Erfordernisse", "Betriebs- oder Personalrat"]);
    expect(card("untersuchung-nachtarbeit").sample_solution).toMatch(/alle drei Jahre, ab 50 jedes Jahr/);
  });

  it("keeps cause and correlation apart", () => {
    const claims = LESSONS.flatMap((l) => l.paragraphs.flatMap((p) => p.claims));
    const kindsOf = (id: string) => [...new Set(claims.filter((c) => c.refs.includes(id)).map((c) => c.kind))].sort();
    for (const id of ["yin-2017", "windred-2024", "arem-2015", "dossantos-2022", "paluch-2022", "ekelund-2016", "ekelund-2019", "celis-2017", "stamatakis-2022", "holtermann-2021", "torquati-2018", "vanoosterhout-2020", "hasselqvist-2015"]) {
      expect(kindsOf(id), id).toEqual(["association"]);
    }
    for (const id of ["chang-2015", "vandongen-2003", "dutheil-2021", "stutz-2019", "haghayegh-2019", "sherrington-2019", "chaudhry-2020", "buffey-2022", "duran-2023", "shrestha-2018", "rodriguez-2026", "vanstraten-2018", "cochrane-muskelkater"]) {
      expect(kindsOf(id), id).toEqual(["experiment"]);
    }
    // Statutes are neither advice nor a finding.
    const isLaw = (id: string) => id.startsWith("arbzg-");
    for (const c of claims) {
      expect(c.kind === "law", c.statement).toBe(c.refs.every(isLaw));
      if (/§/.test(c.statement)) expect(c.kind, c.statement).toBe("law");
      // A risk ratio from watching people never sounds like an effect.
      if (c.kind === "association") expect(c.statement).not.toMatch(/\b(senkt|verhindert|verlängert|schützt)\b/);
    }
    expect(claims.filter((c) => c.kind === "law")).toHaveLength(2);
    for (const id of ["schlafbedarf-schlafmythen", "bewegungswoche"]) expect(textOf(id), id).toMatch(/keine Ursache/);
    expect(textOf("schritte-intensitaet")).toMatch(/ein beobachteter Zusammenhang/);
    expect(textOf("sitzen-wege-snacks")).toMatch(/Ob daraus über Jahre weniger Krankheit wird, haben diese Versuche nicht geprüft/);
  });

  it("repeats none of the claims the concept rules out", () => {
    // 10 000 steps appear only where the lesson takes the number apart.
    for (const l of LESSONS) if (l.id !== "schritte-intensitaet") expect(textOf(l.id), l.id).not.toMatch(/10 000/);
    expect(textOf("schritte-intensitaet")).toMatch(/10 000 Schritte sind keine Grenze der Medizin/);
    expect(findLesson("schritte-intensitaet")!.takeaway).toContain("Es gibt keine magische Schrittzahl.");
    expect(everything).not.toMatch(/neue[sn]? Rauchen/i);
    expect(everything).not.toMatch(/atypisch/i);
    // The word is explained once in the glossary; no text sells it as a cure.
    expect([...LESSONS.flatMap(learnerTexts), ...cardTexts].join("\n")).not.toMatch(/Schlafhygiene/);
    expect(everything).not.toMatch(/ohne Muskelkater/i);
    expect(everything).not.toMatch(/schützt vor (Erkältung|Infekt)/i);
    expect(everything).not.toMatch(/Wundermittel|garantiert (gesund|schlank)|Anti-Aging/i);
    // The ten-minute rule is named only to say that it is gone.
    expect(textOf("bewegungswoche")).toMatch(/alte Regel[^.]*zehn Minuten[^.]*, hat die WHO gestrichen/);
    expect(card("zehn-minuten-regel").concept).toMatch(/^Die Regel ist gestrichen/);
    expect(card("sport-am-abend").concept).toMatch(/^Im Allgemeinen nicht/);
    // Stretching is no remedy for sore muscles.
    expect(textOf("sicher-beginnen-warnzeichen")).toContain("Dehnen ändert an Muskelkater fast nichts.");
  });

  it("asks nothing in the cards that a neighbouring package already asks", () => {
    const questions = cell.atoms.flatMap((a) => a.practice_items.map((i) => i.question)).join("\n");
    expect(questions).not.toMatch(/Koffein|Alkohol|Sekundenschlaf|Mikropause|Ruhezeit|geistiger? Ermüdung|Heben|Impfung|Früherkennung/);
  });

  it("does the arithmetic of weeks, days and steps right wherever it appears", () => {
    expect(findLesson("bewegungswoche")!.tasks[1].model).toMatch(/Fünfmal 20 Minuten Rad sind 100 Minuten, dazu 30 Minuten Fangen\. Das macht 130 Minuten\. Bis zu den empfohlenen 150 fehlen 20/);
    expect(findLesson("schlafdruck-innere-uhr")!.quiz.explanation).toContain("nur viereinhalb Stunden");
    expect(23 - 18.5).toBe(4.5);
    expect(findLesson("schlafdruck-innere-uhr")!.tasks[1].model).toContain("um 23 Uhr erst 13 Stunden wach");
    expect(findLesson("schritte-intensitaet")!.tasks[1].model).toContain(`Sam geht 2 ${6200 - 3500 - 2000} Schritte mehr`);
  });

  it("says the same limits in text, card and workshop", () => {
    expect(findLesson("bewegungswoche")!.takeaway).toMatch(/^150 bis 300 mäßig anstrengende Minuten oder die Hälfte sehr anstrengend, dazu zwei Krafttage\. Ab 65 an drei Tagen/);
    expect(card("who-minuten").concept).toBe("150 bis 300 Minuten, bei sehr anstrengender reicht die Hälfte.");
    expect(card("ab-65-gleichgewicht").concept).toMatch(/an mindestens drei Tagen pro Woche/);
    expect(card("sprechtest-maessig").concept).toBe("Du kannst noch sprechen, aber nicht mehr singen.");
    expect(textOf("schritte-intensitaet")).toMatch(/Kannst du noch sprechen, aber nicht mehr singen, ist es mäßig anstrengend/);
    expect(card("geteilter-schlaf").concept).toMatch(/^Drei bis vier Stunden am Vormittag und noch einmal drei bis vier am späteren Nachmittag/);
    expect(textOf("schlaf-schichtdienst")).toMatch(/drei bis vier Stunden am Vormittag und drei bis vier am späteren Nachmittag/);
    expect(card("steh-sitz-tisch").sample_solution).toMatch(/rund 100 Minuten pro Arbeitstag weniger, später rund 57/);
  });

  it("pins the solutions of the workshops", () => {
    expect(Object.fromEntries(LESSONS.map((l) => [l.id, l.workshop.entries.map((e) => e.target).join("")]))).toEqual({
      "schlafdruck-innere-uhr": "01231",
      "schlafbedarf-schlafmythen": "001222",
      "schlafprobleme-hilfe": "01234",
      "schlaf-schichtdienst": "01234",
      "sicher-beginnen-warnzeichen": "001122",
      bewegungswoche: "00120",
      "schritte-intensitaet": "0121",
      "sitzen-wege-snacks": "01210",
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

  it("lists only help lines that answer around the clock, the 112 on top", () => {
    expect(HELPLINES.map((h) => h.contact.replace(/[^\d ]/g, "").trim().slice(0, 7).trim())).toEqual(["112", "116 117", "116 117"]);
    for (const h of HELPLINES) {
      expect(h.is24_7).toBe(true);
      expect(h.availability.startsWith("24/7")).toBe(true);
      expect(h.url).toMatch(/^https:\/\//);
    }
  });

  it("never guesses the pronouns of the invented persons", () => {
    // Alex, Sam, Kim, Toni and Renate go by their names.
    for (const text of [...LESSONS.flatMap(learnerTexts), ...cardTexts]) {
      expect(text).not.toMatch(/\b(Alex|Sam|Kim|Toni|Renate)\b[^.?!:]*\b(ihm|ihn|ihrem|seinem|seinen)\b/);
    }
  });
});

describe("figures", () => {
  const all = (id: string, re: RegExp) => FIGURES[id]!.parts.flatMap((_, i) => [...renderFigure(id, i).matchAll(re)].map((m) => m.slice(1).map(Number)));

  it("draws published values to scale", () => {
    const dose = all("dose-curve", /data-risk="([\d.]+)"[^>]*? height="([\d.]+)"/g);
    expect(new Set(dose.map(([r]) => r))).toEqual(new Set([1, 0.8, 0.69, 0.63, 0.61]));
    for (const [risk, height] of dose) expect(height! / risk!).toBeCloseTo(200, 0);

    const steps = all("step-curve", /data-steps="(\d+)" data-risk="([\d.]+)" cx="([\d.]+)" cy="([\d.]+)"/g);
    expect(new Map(steps.map(([s, r]) => [s, r]))).toEqual(new Map([[3553, 1], [5801, 0.6], [7842, 0.55], [10901, 0.47]]));
    for (const [s, r, x, y] of steps) {
      expect(x!).toBeCloseTo(64 + s! * 0.052, 0);
      expect(y!).toBeCloseTo(262 - r! * 200, 0);
    }

    const minutes = all("workday-bars", /data-minutes="(\d+)"[^>]*? width="([\d.]+)"/g);
    expect(minutes.length).toBeGreaterThan(5);
    for (const [m, width] of minutes) expect(width! / m!).toBeCloseTo(1.05, 1);
  });

  it("gives every part of a picture a label that says what changes", () => {
    for (const l of LESSONS) {
      const figure = FIGURES[l.figureId]!;
      expect(figure.parts.length, l.id).toBeGreaterThanOrEqual(3);
      expect(new Set(figure.parts.map((p) => p.label)).size, l.id).toBe(figure.parts.length);
      const pictures = figure.parts.map((_, i) => renderFigure(l.figureId, i));
      expect(new Set(pictures).size, l.id).toBe(pictures.length);
    }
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
    expect(cell.atoms.map((a) => a.slug)).toEqual(PINNED_IDS.map((id) => `gk-${id}`));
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
          subject: "gesunder-koerper",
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
        expect(item.slug).toMatch(/^gk-/);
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
    expect(cell.sources[0]!.uri).toBe("https://academy.zam-os.org/gesunder-koerper/");
    for (const s of cell.sources.slice(1)) expect(urls.has(s.uri), s.uri).toBe(true);
  });
});

describe("storage, deep links & workshop helpers", () => {
  it("uses unique storage, reset-epoch and theme keys for gesunder-koerper", () => {
    expect(STORAGE_KEY).toBe("gesunder_koerper_progress_v1");
    expect(RESET_EPOCH_KEY).toBe("gesunder_koerper_reset_epoch_v1");
    expect(THEME_KEY).toBe("gesunder_koerper_theme");
  });

  it("parses valid deep links and ignores malformed values", () => {
    expect(parseTrainingDeepLink("#lesson=sicher-beginnen-warnzeichen&level=2")).toEqual({
      lessonId: "sicher-beginnen-warnzeichen",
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
    const text = "Ein langes Nickerchen am späten Nachmittag baut Schlafdruck ab, der am Abend fehlt.";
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
