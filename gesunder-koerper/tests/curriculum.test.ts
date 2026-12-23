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
import { temperatureAt, uvAt } from "../src/figures/lb5";
import { LAB_REFS } from "../src/labs";
import type { Lesson } from "../src/model/types";
import { GRAVITY, loadMoment } from "../src/models/lever-lab";
import { SLEEP_GUIDE } from "../src/models/sleep-guide-lab";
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
  "schlafdruck-innere-uhr",
  "schlafbedarf-schlafmythen",
  "schlafprobleme-hilfe",
  "schlaf-schichtdienst",
  "sicher-beginnen-warnzeichen",
  "bewegungswoche",
  "schritte-intensitaet",
  "sitzen-wege-snacks",
  "kraft-kleine-dosis",
  "grundbewegungen-zuhause",
  "kraft-steigern",
  "gleichgewicht-knochen",
  "rueckenschmerz-verstehen",
  "ruecken-aktiv-bleiben",
  "heben-tragen",
  "arbeitsplatz-gelenke",
  "steigern-muskelkater",
  "infekt-wiedereinstieg",
  "hitze-uv",
  "herzinfarkt-schlaganfall",
  "blutdruck-rauchstopp",
  "vorsorge-entscheiden",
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
  it("pins all 22 semantic lesson IDs (LB 1 to LB 6) and attaches the 8 main labs", () => {
    expect(LESSONS.map((l) => l.id)).toEqual([...PINNED_IDS]);
    expect(CORE_LESSONS).toHaveLength(22);
    expect(LESSONS.map((l) => l.lb)).toEqual([1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 6, 6, 6]);
    expect(STAGES.map((s) => [s.lb, s.topicCode, s.title])).toEqual([
      [1, "etappe-1", "Schlafen"],
      [2, "etappe-2", "In Bewegung kommen"],
      [3, "etappe-3", "Grundkraft"],
      [4, "etappe-4", "Rücken & Gelenke"],
      [5, "etappe-5", "Belastung steuern"],
      [6, "etappe-6", "Notfälle & Vorsorge"],
    ]);
    expect(LESSONS.map((l) => l.lab).filter(Boolean)).toEqual(["sleep-model", "sleep-guide", "warning-guide", "week-budget", "strength-planner", "lever-bench", "load-planner", "screening-compass"]);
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
    // The only numbers with a point are a section of the ArbStättV and the date of the table of offers.
    expect(everything.replaceAll("Anhang Nr. 6.1", "").replace(/Stand \d{2}\.\d{2}\.\d{4}/g, "")).not.toMatch(/\d\.\d/);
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
    for (const l of LESSONS.filter((x) => x.lb >= 2)) {
      expect(l.safetyFirst, l.id).toBe(true);
      // rueckenschmerz-verstehen asks for no exertion; its note is the back emergency.
      const chest = noteText(l.id).find((n) => /Brust/.test(n) && /112/.test(n));
      expect(chest !== undefined, l.id).toBe(l.id !== "rueckenschmerz-verstehen");
      expect(noteText(l.id).join("\n"), l.id).toMatch(/112/);
    }
    expect(LESSONS.filter((l) => l.safetyNotes?.length).map((l) => l.id)).toEqual([
      "schlafprobleme-hilfe",
      "sicher-beginnen-warnzeichen",
      "bewegungswoche",
      "schritte-intensitaet",
      "sitzen-wege-snacks",
      ...PINNED_IDS.slice(8),
    ]);
    for (const id of ["sicher-beginnen-warnzeichen", "bewegungswoche"]) expect(noteText(id), id).toHaveLength(5);
    // Heavy exertion shows the whole list again, whoever opens the lesson directly (concept, section 5.3).
    for (const id of ["grundbewegungen-zuhause", "kraft-steigern"]) {
      expect(findLesson(id)!.safetyNotes!.slice(0, 5), id).toEqual(findLesson("sicher-beginnen-warnzeichen")!.safetyNotes);
    }
    // Every lesson of LB 3 names who asks first.
    for (const l of LESSONS.filter((x) => x.lb === 3)) {
      expectInOrder(noteText(l.id).at(-1)!, ["Schwangerschaft, Geburt, Operation, Osteoporose", "kein neues anstrengendes Training", "Hebamme oder die Praxis", "Kaiserschnitt", "Mit Osteoporose", "Beckenboden", "Herzkrankheit"]);
    }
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
      expect(html, l.id).not.toMatch(/undefined|NaN|\[object/);
      if (l.safetyFirst) expect(html, l.id).toContain(`>${safetyHeading(l.safetyNotes!.length)}</h2>`);
      expect(html.match(/class="safety-callout"/g)?.length ?? 0, l.id).toBe(l.safetyNotes?.length ?? 0);
      for (const note of l.safetyNotes ?? []) {
        for (const text of [note.title, note.body]) {
          expect(html.indexOf(esc(text)), `${l.id}: ${text}`).toBeGreaterThan(html.indexOf("ZUERST LESEN"));
          expect(html.indexOf(esc(text)), `${l.id}: ${text}`).toBeLessThan(read);
        }
      }
      for (const p of l.paragraphs) expect(html.indexOf(esc(p.text)), l.id).toBeGreaterThan(read);
    }
    expect([1, 2, 6, 7].map(safetyHeading)).toEqual(["Ein Hinweis, bevor du loslegst", "Zwei Hinweise, bevor du loslegst", "Sechs Hinweise, bevor du loslegst", "7 Hinweise, bevor du loslegst"]);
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
    for (const id of ["yin-2017", "windred-2024", "arem-2015", "dossantos-2022", "paluch-2022", "ekelund-2016", "ekelund-2019", "celis-2017", "stamatakis-2022", "holtermann-2021", "torquati-2018", "vanoosterhout-2020", "hasselqvist-2015", "momma-2022", "garcia-hermoso-2018", "menezes-costa-2012", "brinjikji-2015", "coenen-2014", "saraceni-2020", "swain-2020", "dhillon-2023", "schuster-2025", "winklmayr-2022", "jha-2013", "mons-2015"]) {
      expect(kindsOf(id), id).toEqual(["association"]);
    }
    for (const id of ["chang-2015", "vandongen-2003", "dutheil-2021", "stutz-2019", "haghayegh-2019", "sherrington-2019", "chaudhry-2020", "buffey-2022", "duran-2023", "shrestha-2018", "rodriguez-2026", "vanstraten-2018", "cochrane-muskelkater", "currier-2023", "grgic-2022", "peterson-2010", "kikuchi-2017", "plotkin-2022", "coleman-2024", "halonen-2024", "howe-2011", "woodley-2020", "dahm-2010", "hayden-2021", "steffens-2016", "pocovi-2024", "wilke-1999", "vonarx-2021", "hoe-2018", "lawford-2024", "dupuy-2018", "grande-2020", "emberson-2014", "cornelissen-2013", "ettehad-2016", "stead-2016", "lindson-2023", "krogsboll-2019", "bretthauer-2022", "thomalla-2018", "nogueira-2018"]) {
      expect(kindsOf(id), id).toEqual(["experiment"]);
    }
    // Statutes are neither advice nor a finding.
    const isLaw = (id: string) => /^(arbzg|lasthandhabv|arbstaettv|sgb5)-/.test(id);
    for (const c of claims) {
      // A right stands in the statute; the pages after it only give its present limits.
      expect(c.kind === "law", c.statement).toBe(isLaw(c.refs[0]!));
      if (c.kind !== "law") expect(c.refs.some(isLaw), c.statement).toBe(false);
      if (/§/.test(c.statement)) expect(c.kind, c.statement).toBe("law");
      // A risk ratio from watching people never sounds like an effect.
      if (c.kind === "association") expect(c.statement).not.toMatch(/\b(senkt|verhindert|verlängert|schützt)\b/);
    }
    expect(claims.filter((c) => c.kind === "law")).toHaveLength(9);
    for (const id of ["schlafbedarf-schlafmythen", "bewegungswoche"]) expect(textOf(id), id).toMatch(/keine Ursache/);
    expect(textOf("schritte-intensitaet")).toMatch(/ein beobachteter Zusammenhang/);
    expect(textOf("sitzen-wege-snacks")).toMatch(/Ob daraus über Jahre weniger Krankheit wird, haben diese Versuche nicht geprüft/);
  });

  it("repeats none of the claims the concept rules out", () => {
    // 10 000 steps appear only where the lesson takes the number apart; in vorsorge-entscheiden 10 000 are people.
    for (const l of LESSONS) if (l.id !== "schritte-intensitaet") expect(textOf(l.id).replace(/(von|oder) 10 000/g, ""), l.id).not.toMatch(/10 000/);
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

  it("repeats none of the myths on strength and backs that the concept rules out", () => {
    const lb = (n: number) => LESSONS.filter((l) => l.lb === n).map((l) => textOf(l.id)).join("\n");
    expect(everything).not.toMatch(/10[- ]?(%|Prozent)[- ]Regel/i);
    expect(everything).not.toMatch(/schadet deinem Rücken|macht (den|deinen) Rücken kaputt|falsch gehoben|falsches Heben/i);
    // A round back is no enemy, a bed no cure, a belt no protection.
    // No proof of harm is no proof of safety, least of all with weak bones.
    expectInOrder(textOf("heben-tragen"), ["kein erkennbarer Risikofaktor, die Beweissicherheit ist allerdings niedrig", "Welche Haltung besser schützt, ist damit offen.", "Mit Osteoporose ist mehr Vorsicht nötig"]);
    expect(textOf("heben-tragen")).not.toMatch(/Angst vor dem runden Rücken|unbedenklich/);
    expect(textOf("heben-tragen")).toMatch(/Dass solche Schulungen Rückenschmerzen verhindern, ließ sich aber nicht zeigen/);
    expect(textOf("ruecken-aktiv-bleiben")).toMatch(/Aufklärung allein, Rückengurte und Einlagen halfen nicht erkennbar/);
    expect(card("chronisch-training").sample_solution).toMatch(/beugt regelmäßiges Training vor, ein Rückengurt dagegen nicht erkennbar/);
    expect(card("ruecken-form").concept).toBe("Sie senkten Rückenschmerzen nicht erkennbar.");
    // Failure, soreness and pain are no measure of good training; the one-leg stand is no test of life expectancy.
    expect(lb(3)).toContain("Schmerz ist kein Zeichen für gutes Training.");
    expect(lb(3)).not.toMatch(/Muskelkater/);
    expect(renderFigure("balance-ladder", 4) + FIGURES["balance-ladder"]!.parts[4]!.detail).toContain("Wie lange du stehst, sagt dir nicht, wie alt du wirst.");
    // Bone density: small effect, fractures not settled.
    expect(textOf("gleichgewicht-knochen")).toMatch(/an der Wirbelsäule um knapp 1 %.*mehrere Trainingsarten mischten.*rund 3 %/);
    expect(card("knochendichte").concept).toBe("Nur wenig, meist um rund 1 %.");
    expect(textOf("gleichgewicht-knochen")).toMatch(/Der Effekt ist klein\. Ob dadurch weniger Knochen brechen, ließ sich in diesen Studien nicht sicher zeigen/);
    // Resistance training and a longer life stay an observation everywhere.
    expect(textOf("kraft-kleine-dosis")).toMatch(/Es bleibt deshalb ein Zusammenhang/);
    expect(findLesson("kraft-kleine-dosis")!.takeaway).toMatch(/nur als Zusammenhang beobachtet/);
    expect(card("vierzig-minuten").concept).toMatch(/die Ursache ist offen/);
    // The withdrawn guideline on back pain is no source; the one on blood pressure is valid.
    expect(SOURCES.filter((s) => /VersorgungsLeitlinie|leitlinien\.de/i.test(s.label + s.url)).map((s) => s.id)).toEqual(["nvl-hypertonie-3"]);
  });

  it("sends a numb seat, a lame leg or a failing bladder to the hospital at once, wherever backs are the topic", () => {
    for (const id of ["rueckenschmerz-verstehen", "ruecken-aktiv-bleiben", "heben-tragen"]) {
      const back = noteText(id)[0]!;
      expectInOrder(back, ["Genital- oder Gesäßbereich", "sofort ins Krankenhaus", "Warte nicht bis später am Tag", "ruf die 112"]);
      expect(back, id).not.toMatch(/noch heute|heute noch/);
    }
    const lesson = findLesson("ruecken-aktiv-bleiben")!;
    expectInOrder(lesson.paragraphs[3]!.text, ["dulden keinen Aufschub", "Sofort ins Krankenhaus", "Taubheit", "Wasserlassen", "schwach oder gelähmt"]);
    // Pain down to the foot with a numb or tingling foot is no case for waiting.
    expectInOrder(lesson.paragraphs[4]!.text, ["Schnell in die Praxis", "Fieber", "Nachtschweiß", "Osteoporose", "in den Fuß", "kribbelt", "taub", "bei starken Beschwerden sofort"]);
    expect(lesson.paragraphs[5]!.text).toMatch(/^Ohne solche Zeichen darfst du abwarten/);
    for (const id of ["sicher-beginnen-warnzeichen", "ruecken-aktiv-bleiben"]) expect(noteText(id).join(" "), id).toMatch(/bis in den Fuß zieht und der Fuß kribbelt oder taub ist, bei starken Beschwerden sofort/);
    expect(card("bein-kribbeln").concept).toMatch(/^In der Praxis untersuchen lassen, bei starken Beschwerden sofort/);
    expect(card("bein-kribbeln").sample_solution).toMatch(/schwach oder gelähmt, fährst du sofort ins Krankenhaus oder rufst die 112/);
    expect(card("ruecken-taubheit").concept).toMatch(/^Sofort ins Krankenhaus/);
    expect(lesson.takeaway).toMatch(/fährst du sofort ins Krankenhaus oder rufst die 112/);
    expectInOrder(lesson.tasks[2].model, ["Warte nicht bis Montag", "Notaufnahme", "112"]);
    const light = FIGURES["back-traffic-light"]!.parts;
    expectInOrder(light[0]!.detail, ["Taubheit", "ruf die 112", "Warte nicht bis zum nächsten Morgen"]);
    expect(light[1]!.detail).not.toMatch(/Gesäß|Genital|gelähmt/);
    expect(light[1]!.detail).toMatch(/bis in den Fuß zieht/);
    // A stiff neck with severe headache is an emergency in the exercise, too.
    expect(findLesson("arbeitsplatz-gelenke")!.workshop.entries.find((e) => e.text.includes("Kopf nicht mehr zur Brust"))!.feedback).toContain("ruft die 112");
    // Fever belongs to the practice, not to waiting.
    expect(card("ruecken-fieber").concept).toMatch(/^Schnell ärztlich abklären/);
    expect(card("ruecken-fieber").sample_solution).toMatch(/Taubheit am Gesäß[^.]*sofort ins Krankenhaus/);
  });

  it("lets nobody train with shortness of breath after an infection", () => {
    const lesson = findLesson("kraft-steigern")!;
    expectInOrder(lesson.paragraphs[4]!.text, ["ohne Beschwerden", "Luftnot, Brustschmerz oder Herzstolpern", "ärztlich abklären", "bevor du wieder trainierst", "112"]);
    expectInOrder(lesson.tasks[2].model, ["fang heute noch nicht an, auch nicht leichter", "noch heute ärztlich", "112", "Wenn die Praxis"]);
    expect(card("nach-infekt").concept).toMatch(/^Kein Training, auch kein leichtes\./);
    expect(card("nach-urlaub").sample_solution).toMatch(/Faustregel, kein Studienergebnis/);
    expect(lesson.paragraphs[3]!.text).toContain("Das ist eine vorsichtige Faustregel und kein Studienergebnis.");
  });

  it("gives a hold within reach wherever balance is practised", () => {
    expect(noteText("gleichgewicht-knochen")[0]).toMatch(/^Üb nur mit Halt in Reichweite/);
    for (const e of findLesson("gleichgewicht-knochen")!.workshop.entries) expect(e.text).toMatch(/Küchenzeile|Halt/);
    expect(card("gleichgewicht-absichern").concept).toMatch(/sofort zugreifen/);
    expect(FIGURES["balance-ladder"]!.parts.every((p) => /Halt|Küchenzeile|Linie/.test(p.subtitle + p.detail + p.label) || p.id === "single")).toBe(true);
  });

  it("states the duties of the employer in the order of the law", () => {
    const p = findLesson("heben-tragen")!.paragraphs[2]!;
    expectInOrder(p.text, ["zuerst vermeiden", "andere Abläufe oder Hilfsmittel", "Geht das nicht", "beurteilen", "möglichst gering halten"]);
    expect(card("lasthandhabv").concept).toMatch(/zu vermeiden, durch andere Abläufe oder Hilfsmittel/);
    expect(textOf("arbeitsplatz-gelenke")).toMatch(/Anhang Nr\. 6\.1 ArbStättV/);
    expect(card("bildschirm-pflicht").concept).toBe("Andere Tätigkeiten oder regelmäßige Erholungszeiten müssen sie unterbrechen.");
  });

  it("sends everybody with fever, heart signs or a sudden stabbing pain out of training", () => {
    const [heart] = noteText("infekt-wiedereinstieg") as [string];
    expectInOrder(heart, ["kein Sport", "noch heute ärztlich", "auch wenn es nur bei Anstrengung kommt", "in Ruhe", "sofort die 112", "Kein Trainingsplan und keine Zahl von Tagen ersetzt die Untersuchung"]);
    const lesson = findLesson("infekt-wiedereinstieg")!;
    expectInOrder(lesson.paragraphs[0]!.text, ["Mit Fieber oder Gliederschmerzen ist Sport tabu"]);
    expect(lesson.paragraphs[1]!.text).toMatch(/fachliche Empfehlungen und keine Messwerte/);
    expect(lesson.paragraphs[2]!.text).toMatch(/„Halb so lang“ ist eine Faustregel dieses Kurses/);
    expectInOrder(lesson.paragraphs[3]!.text, ["gar keinen Sport, auch keinen leichten", "noch heute ärztlich", "In Ruhe gilt die 112"]);
    expectInOrder(lesson.paragraphs[4]!.text, ["mindestens drei Monate", "noch einmal untersucht", "Eine Frist abzuwarten reicht also nicht"]);
    expect(lesson.tasks[2].model).toMatch(/^Bitte lauf am Sonntag nicht mit, auch nicht die kurze Runde/);
    expect(card("herzmuskel-zeichen").sample_solution).toMatch(/kein Sport, auch kein leichter, und noch heute ärztlich.*in Ruhe rufst du die 112/);
    expect(card("fieber-lauf").concept).toBe("Du streichst den Lauf und ruhst dich aus.");
    // Training is no shield against colds.
    expect(lesson.paragraphs[5]!.text).toMatch(/Mit und ohne Training steckten sich gleich viele Menschen an.*Beweissicherheit ist aber niedrig/);
    expect(card("training-erkaeltungen").concept).toMatch(/^Nein, mit und ohne Training steckten sich gleich viele an/);
    expectInOrder(noteText("steigern-muskelkater")[1]!, ["Trainier nicht weiter", "ärztlich untersuchen"]);
  });

  it("calls the 112 and cools at once whenever somebody in the heat is confused", () => {
    const [heat] = noteText("hitze-uv") as [string];
    expectInOrder(heat, ["verwirrt, benommen oder bewusstlos", "Ruf zuerst die 112", "Schatten", "so schnell wie möglich", "nur, wenn sie ganz wach ist", "Reagiert sie nicht", "Atmet sie normal", "stabile Seitenlage", "Atmet sie nicht normal, fang sofort an zu drücken"]);
    expectInOrder(findLesson("hitze-uv")!.paragraphs[5]!.text, ["Hitzeerschöpfung", "trinkst", "verwirrt oder benommen", "sofort die 112", "Reagiert die Person nicht mehr", "stabile Seitenlage, sonst drücken"]);
    expect(card("hitzschlag-handeln").concept).toMatch(/^Die 112 rufen, .* sofort kühlen/);
    expect(card("hitzschlag-handeln").sample_solution).toMatch(/nur, wer ganz wach ist.*atmet nicht normal, fängst du an zu drücken/);
    // Both dangers have their own hour: the sun at noon, the heat in the afternoon.
    expect(findLesson("hitze-uv")!.paragraphs[2]!.text).toMatch(/mittags am höchsten, während es oft erst am Nachmittag am heißesten wird/);
    expect(card("uv-mittags").concept).toMatch(/mittags am stärksten, am heißesten wird es oft erst am Nachmittag/);
  });

  it("names the signs without pain in the chest and keeps the order after a collapse", () => {
    const lesson = findLesson("herzinfarkt-schlaganfall")!;
    expect(noteText("herzinfarkt-schlaganfall")).toHaveLength(4);
    expect(noteText("herzinfarkt-schlaganfall")[0]).toMatch(/^Passiert es gerade\? Hör auf zu lesen und ruf die 112/);
    // The same notes as in the lesson on starting, word for word.
    expect(lesson.safetyNotes!.slice(1)).toEqual(findLesson("sicher-beginnen-warnzeichen")!.safetyNotes!.slice(0, 3));
    expect(card("infarkt-ohne-schmerz").concept).toBe("Ja, Luftnot und Übelkeit können die einzigen Zeichen sein.");
    expectInOrder(lesson.paragraphs[4]!.text, ["prüfen, rufen, drücken", "erst die Atmung zu prüfen", "Heute kommt der Notruf vorher", "die Leitstelle hilft dir"]);
    expect(lesson.workshop.entries.map((e) => /112 rufen|Atmung beurteilen|Herzdruckmassage/.exec(e.text)?.[0] ?? "")).toEqual(["", "112 rufen", "Atmung beurteilen", "Herzdruckmassage", ""]);
    expectInOrder(lesson.paragraphs[1]!.text, ["Face", "Arms", "Speech", "Time", "sofort die 112", "findet nicht jeden Schlaganfall"]);
    expect(card("zeichen-verschwunden").concept).toMatch(/^Trotzdem sofort die 112 rufen/);
    // The benefit of the drug is told together with its harm.
    expectInOrder(lesson.paragraphs[2]!.text, ["33 von 100", "ohne das Mittel 23", "35 gegen 30", "kein sicherer Vorteil", "7 von 100", "1 von 100"]);
    expect(card("uhrzeit-schlaganfall").sample_solution).toContain("33 statt 23 von 100");
    // No time window may keep anybody from calling.
    expectInOrder(lesson.paragraphs[3]!.text, ["Zu spät für den Anruf ist es trotzdem nie", "sofort die 112", "schon Stunden her", "mit den Zeichen aufwacht"]);
    expect(card("uhrzeit-schlaganfall").sample_solution).toMatch(/Die 112 rufst du auch, wenn es schon Stunden her ist/);
    expect(FIGURES["first-minutes"]!.parts[3]!.detail).toMatch(/Die 112 rufst du aber auch viele Stunden später und wenn jemand mit den Zeichen aufwacht/);
  });

  it("names place and period with every limit of the blood pressure and never stops a medicine", () => {
    const lesson = findLesson("blutdruck-rauchstopp")!;
    expectInOrder(lesson.paragraphs[1]!.text, ["In der Praxis", "140 zu 90", "Zu Hause", "Mittelwert einer Woche", "135 zu 85"]);
    expect(lesson.takeaway).toMatch(/140 zu 90 in der Praxis und ab 135 zu 85 im Wochenmittel zu Hause/);
    expect(card("grenze-zuhause").concept).toBe("Ab 135 zu 85 mmHg im Mittel einer Woche.");
    expect(card("grenze-zuhause").sample_solution).toMatch(/In der Praxis liegt die Grenze bei 140 zu 90/);
    expectInOrder(noteText("blutdruck-rauchstopp")[0]!, ["sofort 112", "mehr als 180", "mehr als 110", "nach 30 Minuten noch einmal", "noch heute", "Ist nur einer der beiden Werte so hoch"]);
    // All six signs of the source come before the advice to rest and measure again.
    const [beforeRest] = noteText("blutdruck-rauchstopp")[0]!.split("ohne solche Beschwerden");
    for (const sign of ["Luftnot", "Enge in der Brust", "Lähmung", "Krampfanfall", "Verwirrtheit", "Seh- oder Sprechstörungen"]) expect(beforeRest).toContain(sign);
    expect(noteText("blutdruck-rauchstopp")[1]).toMatch(/^Verordnete Medikamente setzt du nie allein ab/);
    expect(card("tabletten-weiter").concept).toMatch(/^Du nimmst sie weiter/);
    const days = [141, 138, 136, 134, 140, 137, 133];
    expect(lesson.tasks[1].prompt).toContain("141, 138, 136, 134, 140, 137 und 133");
    const sum = days.reduce((a, b) => a + b, 0);
    expect(lesson.tasks[1].model).toContain(`Die Summe ist ${sum}. Geteilt durch sieben ergibt das ${sum / 7}.`);
    // Years gained by stopping are observed, the help to stop is tested.
    expect(lesson.paragraphs[4]!.text).toMatch(/Das sind Beobachtungen/);
    expect(textOf("blutdruck-rauchstopp")).toMatch(/harmlos sind sie aber nicht/);
  });

  it("leaves the decision on screening to the learner, with absolute numbers", () => {
    const text = textOf("vorsorge-entscheiden");
    // "Muss ich da hin?" is the question of the exercise, and the answer is no.
    expect(text.replace("Muss ich da hin?", "")).not.toMatch(/\bdu (musst|solltest)\b|unbedingt|geh auf jeden Fall/i);
    expect(findLesson("vorsorge-entscheiden")!.tasks[2].model).toMatch(/^Nein, du entscheidest selbst/);
    expectInOrder(findLesson("vorsorge-entscheiden")!.paragraphs[1]!.text, ["98 von 10 000", "120", "18 % weniger", "22 von 10 000 weniger", "nicht einmal die Hälfte", "nicht sicher"]);
    expect([120 - 98, Math.round(((120 - 98) / 120) * 100)]).toEqual([22, 18]);
    expectInOrder(findLesson("vorsorge-entscheiden")!.paragraphs[2]!.text, ["3 bis 8 weniger", "11 bis 15"]);
    expectInOrder(findLesson("vorsorge-entscheiden")!.paragraphs[0]!.text, ["Anspruch", "Empfehlung", "belegter Nutzen", "genauso viele Menschen wie ohne", "Prostata", "raten aber inzwischen davon ab"]);
    // Every age limit carries its date, and none of them is learnt by heart from a card.
    expect(findLesson("vorsorge-entscheiden")!.paragraphs[3]!.text).toMatch(/Stand \d{2}\.\d{2}\.\d{4}\. Solche Grenzen ändern sich/);
    const cards = JSON.stringify(cell.atoms.slice(19).flatMap((a) => a.practice_items.map((i) => [i.question, i.concept, i.sample_solution, i.choice_distractors])));
    expect(cards).not.toMatch(/\bab (18|20|35|45|50|60|75)\b|Jahren? Anspruch/);
    expect(noteText("vorsorge-entscheiden")[0]).toMatch(/^Beschwerden sind kein Fall für die Früherkennung/);
    expect(card("beschwerden-abklaeren").concept).toMatch(/^Bald ärztlich untersuchen lassen/);
  });

  it("steps up the long run by a tenth at most", () => {
    const lesson = findLesson("steigern-muskelkater")!;
    const runs = [10, 11, 12, 13, 14, 15];
    for (const [i, km] of runs.entries()) if (i) expect(km / runs[i - 1]!).toBeLessThanOrEqual(1.1 + 1e-9);
    expect(lesson.paragraphs[2]!.text).toContain("Bis 15 km braucht Alex so fünf lange Läufe.");
    expect(lesson.tasks[1].model).toContain("Woche 1: 11 km, Woche 2: 12 km, Woche 3: 13 km, Woche 4: 14 km, Woche 5: 15 km");
    expect(card("zehn-auf-fuenfzehn").concept).toContain("11, 12, 13, 14 und 15 km");
    // Three steps of ten per cent in one week add up to a third.
    expect(10 * 1.1 ** 3).toBeGreaterThan(13);
    expect(lesson.paragraphs[2]!.text).toMatch(/Faustregel dieses Kurses, untersucht wurde nur das Laufen/);
    expect(lesson.paragraphs[1]!.text).toMatch(/die Studie hat nur beobachtet/);
  });

  it("asks nothing in the cards that a neighbouring package already asks", () => {
    const questions = cell.atoms.flatMap((a) => a.practice_items.map((i) => i.question)).join("\n");
    expect(questions).not.toMatch(/Koffein|Alkohol|Sekundenschlaf|Mikropause|Ruhezeit|geistiger? Ermüdung/);
    // Vaccines, harms of smoking and the questions of an emergency call belong to the science and primary-school packages.
    expect(questions).not.toMatch(/Impfung|Impfstoff|Langzeitschäden|W-Fragen|Wer ruft an|Lichtschutzfaktor|Ozon/);
    // How to lift a box is asked by biologie-realschule-5 and nt-mittelschule-5; here it is distance, order and duty.
    expect(questions).not.toMatch(/Wie hebst du|rückenschonend|Getränkekiste/);
  });

  it("does the arithmetic of weeks, days and steps right wherever it appears", () => {
    expect(findLesson("bewegungswoche")!.tasks[1].model).toMatch(/Fünfmal 20 Minuten Rad sind 100 Minuten, dazu 30 Minuten Fangen\. Das macht 130 Minuten\. Bis zu den empfohlenen 150 fehlen 20/);
    expect(findLesson("schlafdruck-innere-uhr")!.quiz.explanation).toContain("nur viereinhalb Stunden");
    expect(23 - 18.5).toBe(4.5);
    expect(findLesson("schlafdruck-innere-uhr")!.tasks[1].model).toContain("um 23 Uhr erst 13 Stunden wach");
    expect(findLesson("schritte-intensitaet")!.tasks[1].model).toContain(`Sam geht 2 ${6200 - 3500 - 2000} Schritte mehr`);
  });

  it("does the arithmetic of sets, minutes and load moments right wherever it appears", () => {
    // Six sets of one minute and five breaks of two minutes.
    expect(6 * 1 + 5 * 2).toBe(16);
    expect(findLesson("kraft-kleine-dosis")!.paragraphs[1]!.text).toMatch(/sechs Sätze von einer Minute und fünf Pausen von zwei Minuten, also etwa eine Viertelstunde/);
    const text = findLesson("heben-tragen")!.paragraphs[0]!.text;
    expect(text).toContain(`rund ${fmt(Math.round(15 * GRAVITY))} Newton`);
    expect(text).toContain(`In 60 cm Abstand ergibt das ${Math.round(loadMoment(15, 60))} Newtonmeter, in 30 cm nur noch ${Math.round(loadMoment(15, 30))}.`);
    expect(findLesson("heben-tragen")!.quiz.explanation).toContain(`um etwa ${Math.round((2 / 15) * 100)} %`);
    expect(findLesson("heben-tragen")!.tasks[1].model).toMatch(/160 N · 0,6 m = 96 Nm.*160 N · 0,3 m = 48 Nm/);
    expect(card("halber-abstand").concept).toContain(`von ${Math.round(loadMoment(20, 60))} auf ${Math.round(loadMoment(20, 30))} Nm`);
    expect(findLesson("kraft-steigern")!.tasks[1].model).toContain("neun Wiederholungen, dann elf, dann 13 und in der vierten Woche 15");
    expect(findLesson("arbeitsplatz-gelenke")!.tasks[1].model).toMatch(/ersten 25 Minuten.*zehn Minuten.*fünf Minuten.*letzten 20 Minuten/);
  });

  it("draws the bars and points of LB 3 and LB 4 to scale, with the numbers of the text", () => {
    const attrs = (svg: string, name: string) =>
      [...svg.matchAll(new RegExp(`<\\w+ ${name}="([\\d.]+)"([^>]*)>`, "g"))].map((m) => ({
        value: Number(m[1]),
        get: (key: string) => Number(new RegExp(` ${key}="([\\d.]+)"`).exec(m[2]!)![1]),
      }));
    const gains = attrs(renderFigure("strength-evidence", 0), "data-gain");
    expect(gains.map((g) => g.value)).toEqual([29, 24, 33, 25]);
    for (const g of gains) expect(g.get("width") / g.value).toBeCloseTo(gains[0]!.get("width") / 29, 2);
    expect(findLesson("kraft-kleine-dosis")!.paragraphs[3]!.claims[0]!.statement).toMatch(/Beinpresse 29 %, Brustpresse 24 %, Kniestrecken 33 %, Latzug 25 %/);
    const risk = [...renderFigure("strength-evidence", 0).matchAll(/data-minutes="(\d+)" data-risk="([\d.]+)" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
    expect(risk.map((r) => r.slice(0, 2))).toEqual([[0, 1], [40, 0.83], [140, 1]]);
    // One scale for the minutes, and the axis of the risk starts at nought.
    expect((risk[1]![2]! - risk[0]![2]!) / 40).toBeCloseTo((risk[2]![2]! - risk[0]![2]!) / 140, 2);
    expect((246 - risk[1]![3]!) / 0.83).toBeCloseTo(246 - risk[0]![3]!, 0);
    const shares = attrs(renderFigure("disc-findings", 0), "data-share");
    expect(shares.map((s) => s.value)).toEqual([37, 30, 68, 50, 88, 69, 96, 84]);
    for (const s of shares) {
      expect(s.get("height") / s.value).toBeCloseTo(1.9, 1);
      expect(s.get("y") + s.get("height")).toBeCloseTo(246, 0);
    }
    for (const [i] of FIGURES["back-traffic-light"]!.parts.entries()) {
      const light = renderFigure("back-traffic-light", i);
      for (const row of ["Rot: sofort ins Krankenhaus, sonst 112", "Taubheit am Genital, am Gesäß oder um den After", "Blase oder Darm plötzlich gestört, ein Bein neu schwach oder gelähmt", "Schmerz bis in den Fuß, der dort kribbelt oder sich taub anfühlt", "Gelb: schnell ärztlich abklären", "Grün: aktiv bleiben und beobachten"])
        expect(light).toContain(`>${row}<`);
    }
    const hour = attrs(renderFigure("posture-switch", 0), "data-minutes");
    expect(hour.map((h) => h.value)).toEqual([25, 10, 5, 20]);
    expect(hour.reduce((sum, h) => sum + h.value, 0)).toBe(60);
    for (const h of hour) expect((h.get("width") + 4) / h.value).toBeCloseTo(11.4, 1);
    expect([...renderFigure("set-end", 0).matchAll(/data-rep="(\d+)"/g)].map((m) => Number(m[1]))).toEqual(Array.from({ length: 12 }, (_, i) => i + 1));
  });

  it("says the same limits in text, card and workshop", () => {
    expect(findLesson("bewegungswoche")!.takeaway).toMatch(/^150 bis 300 mäßig anstrengende Minuten oder die Hälfte sehr anstrengend, dazu zwei Krafttage\. Ab 65 an drei Tagen/);
    expect(card("who-minuten").concept).toBe("150 bis 300 Minuten, bei sehr anstrengender reicht die Hälfte.");
    expect(card("ab-65-gleichgewicht").concept).toMatch(/an mindestens drei Tagen pro Woche/);
    expect(card("sprechtest-maessig").concept).toBe("Du kannst noch sprechen, aber nicht mehr singen.");
    expect(textOf("schritte-intensitaet")).toMatch(/Kannst du noch sprechen, aber nicht mehr singen, ist es mäßig anstrengend/);
    expect(card("geteilter-schlaf").concept).toMatch(/^Drei bis vier Stunden am Vormittag und noch einmal drei bis vier am späteren Nachmittag/);
    expect(textOf("schlaf-schichtdienst")).toMatch(/drei bis vier Stunden am Vormittag und drei bis vier am späteren Nachmittag/);
    for (const text of [findLesson("kraft-kleine-dosis")!.paragraphs[1]!.text, card("saetze-pro-woche").concept]) expect(text).toMatch(/vier Sätze.* mit (je )?6 bis 15 Wiederholungen/i);
    expect(card("satz-ende").concept).toBe("Wenn noch ein oder zwei saubere Wiederholungen möglich wären.");
    expect(textOf("kraft-steigern")).toContain("Hör auf, solange noch ein oder zwei saubere Wiederholungen möglich wären.");
    expect(textOf("gleichgewicht-knochen")).toMatch(/um 24 %.*39 Studien, und die Beweissicherheit ist hoch/);
    expect(card("sturzrate").sample_solution).toMatch(/um etwa ein Viertel \(39 Studien, hohe Beweissicherheit\)/);
    expect(card("bandscheibe-befund").concept).toMatch(/bei etwa 80 %/);
    expect(card("verlauf").sample_solution).toMatch(/von 52 auf 23 .* auf 6 nach einem Jahr/);
    expect(textOf("rueckenschmerz-verstehen")).toMatch(/52 von 100 Punkten an\. Nach sechs Wochen waren es 23, nach einem halben Jahr 12 und nach einem Jahr 6/);
    expect(textOf("ruecken-aktiv-bleiben")).toMatch(/45 %.*35 %/);
    expect(card("arthrose-nutzen").sample_solution).toMatch(/knapp 9 von 100 Punkten/);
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
      "kraft-kleine-dosis": "012102",
      "grundbewegungen-zuhause": "01234",
      "kraft-steigern": "012345",
      "gleichgewicht-knochen": "01234",
      "rueckenschmerz-verstehen": "012012",
      "ruecken-aktiv-bleiben": "0011122",
      "heben-tragen": "01234",
      "arbeitsplatz-gelenke": "012201",
      "steigern-muskelkater": "012012",
      "infekt-wiedereinstieg": "01234",
      "hitze-uv": "012102",
      "herzinfarkt-schlaganfall": "01234",
      "blutdruck-rauchstopp": "012310",
      "vorsorge-entscheiden": "012012",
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

  it("draws runs, hours, people and shares of LB 5 and LB 6 to scale", () => {
    const runs = all("longest-run", /data-km="([\d.]+)"[^>]*? height="([\d.]+)"/g);
    expect(new Set(runs.map(([km]) => km)).has(10)).toBe(true);
    for (const [km, height] of runs) expect(height! / km!, `${km}`).toBeCloseTo(runs[0]![1]! / runs[0]![0]!, 5);
    expect(FIGURES["longest-run"]!.parts.slice(1).map((p) => p.label)).toEqual(["11 km", "13 km", "15 km", "21 km"]);
    // The rates of the study belong to these steps, in this order (schuster-2025).
    expectInOrder(renderFigure("longest-run", 0), ["10 % mehr", "Vergleich", "30 % mehr", "1,64-mal", "50 % mehr", "1,52-mal", "110 % mehr", "2,28-mal"]);

    // The curves say what the text says: 17 °C at six, 34 °C at half past four, the sun strongest shortly after one.
    expect([temperatureAt(6), temperatureAt(16.5)].map((t) => Math.round(t))).toEqual([17, 34]);
    expect(Math.round(temperatureAt(20))).toBe(28);
    const hours = Array.from({ length: 65 }, (_, i) => 6 + i / 4);
    const top = (f: (h: number) => number) => hours.reduce((a, b) => (f(b) > f(a) ? b : a));
    expect([top(temperatureAt), top(uvAt)]).toEqual([16.5, 13.5]);
    expect(Math.round(uvAt(13.5))).toBe(8);
    expect(uvAt(8)).toBeLessThan(3);

    const people = all("first-minutes", /data-people="(\d+)"[^>]*? width="([\d.]+)"/g);
    expect(people.slice(0, 6).map(([n]) => n)).toEqual([33, 23, 35, 30, 33, 31]);
    for (const [n, width] of people) expect(width! / n!).toBeCloseTo(4.6, 1);

    const levers = all("heart-levers", /data-value="([\d.]+)"[^>]*? width="([\d.]+)"/g).slice(0, 12);
    expect(levers.map(([v]) => v)).toEqual([3.5, 1.8, 10.9, 27, 20, 13, 10, 9, 6, 8, 8, 2]);
    // One scale per card.
    for (let i = 0; i < 12; i += 3) for (const [v, width] of levers.slice(i, i + 3)) expect(width! / v!).toBeCloseTo(levers[i]![1]! / levers[i]![0]!, 1);

    const ill = all("risk-translation", /data-ill="(\d+)"[^>]*? width="([\d.]+)"/g).slice(0, 2);
    expect(ill).toEqual([[120, 3.6], [98, 2.94]]);
    const relative = all("risk-translation", /data-relative="(\d+)"[^>]*? width="([\d.]+)"/g).slice(0, 2);
    expect(relative[1]![0]).toBe(Math.round((98 / 120) * 100));
    for (const [share, width] of relative) expect(width! / share!).toBeCloseTo(2.3, 1);
    expect(renderFigure("risk-translation", 0).match(/data-alarm="true"/g)).toHaveLength(24);
    expect(renderFigure("risk-translation", 0).match(/data-alarm="false"/g)).toHaveLength(6);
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

  it("has 22 atoms with 4 cards each, 110 independent ULIDs and valid curricula", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.version).toBe("2026.12.3");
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
    expect(seenIds.size).toBe(110);
    expect(entropy.size).toBe(110);
    expect(slugs.size).toBe(88);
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
