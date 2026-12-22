import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import { CORE_LESSONS, findLesson, HELPLINES, LESSONS, SOURCES, STAGES, TERMS } from "../src/curriculum";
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
  "bindung-feinfuehligkeit",
  "entwicklungsfenster-beduerfnisse",
  "kinderschlaf-sids-routinen",
  "selbstwirksamkeit-alltag",
  "coregulation-autonomiephase",
  "autoritative-grenzen-gewaltfrei",
  "geschwister-konflikte-reparieren",
  "frustration-autonomie-mut",
  "freies-spiel-weniger-spielzeug",
  "dialogisches-vorlesen-sprache",
  "bewegung-natur-null-euro",
  "spielimpuls-ohne-animateur",
  "unfallschutz-wasser-knopfzellen",
  "verkehr-vorsorge-notfall",
  "bildschirmzeit-awmf-vorbild",
  "medienregeln-sharenting-schutz",
  "elternnetzwerk-modernes-dorf",
  "kinderfreundschaften-ausserhalb-kita",
  "mehrfamilien-rituale-entlastung",
  "coparenting-familienformen",
  "parental-burnout-energie",
  "fruehe-hilfen-grenzen-anlaufstellen",
] as const;

const ULID_RE = /^[0-9A-HJKMNP-TV-Z]{26}$/;

describe("curriculum & German learner-text conventions", () => {
  it("pins all 22 semantic lesson IDs (LB 1–LB 6) and attaches all 8 flagship labs", () => {
    expect(LESSONS.map((l) => l.id)).toEqual([...PINNED_IDS]);
    expect(CORE_LESSONS).toHaveLength(22);
    expect(STAGES.map((s) => s.lb)).toEqual([1, 2, 3, 4, 5, 6]);
    const labs = LESSONS.map((l) => l.lab).filter(Boolean);
    expect(labs).toEqual([
      "dev-compass",
      "sleep-sids",
      "conflict-coregulation",
      "play-leisure",
      "child-safety",
      "media-awmf",
      "community-playdate",
      "energy-balance",
    ]);
  });

  it("ensures every lesson has figure, quiz, workshop, two distinct task levels and valid sources", () => {
    const sourceIds = new Set(SOURCES.map((s) => s.id));
    const usedSources = new Set<string>();
    for (const lesson of LESSONS) {
      expect(lesson.paragraphs.length).toBeGreaterThanOrEqual(4);
      expect(lesson.takeaway.length).toBeGreaterThan(20);
      expect(FIGURES[lesson.figureId]).toBeDefined();
      expect(renderFigure(lesson.figureId, 0)).toContain("<svg");
      expect(renderFigure(lesson.figureId, 2)).toContain("<svg");

      expect(lesson.quiz.wrong).toHaveLength(2);
      expect(new Set([lesson.quiz.answer, ...lesson.quiz.wrong]).size).toBe(3);

      expect(lesson.workshop.entries.length).toBeGreaterThanOrEqual(4);
      for (const entry of lesson.workshop.entries) {
        expect(entry.feedback).not.toMatch(/^Richtig:/i);
      }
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

      expect(lesson.sourceIds.length).toBeGreaterThanOrEqual(3);
      for (const sid of lesson.sourceIds) {
        expect(sourceIds.has(sid)).toBe(true);
        usedSources.add(sid);
      }
    }
    expect(usedSources.size).toBe(SOURCES.length);
    expect(SOURCES.length).toBe(111);
    expect(TERMS.length).toBeGreaterThanOrEqual(32);
  });

  it("enforces all safety guardrails, legal distinctions, exact source citations and German prose conventions", () => {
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

    // Typography, clean prose & grammar guards
    expect(joined).not.toMatch(/\bpreview\b|Vorschau/i);
    expect(joined).not.toMatch(/\d\.\d/);
    expect(joined).not.toMatch(/(?:^|\s)-\d/);
    expect(joined).not.toMatch(/\*[A-Za-zÄÖÜäöü]/);
    expect(joined).not.toContain("14. Juli 2028");
    expect(joined).not.toContain("hast drangeblieben");
    expect(joined).not.toContain("Das Beiläufige Erweitern");
    expect(joined).not.toContain("Schreibelastung");
    const verkehrText = [
      ...findLesson("verkehr-vorsorge-notfall")!.paragraphs,
      findLesson("verkehr-vorsorge-notfall")!.takeaway,
      findLesson("verkehr-vorsorge-notfall")!.tasks[1].model,
    ].join(" ");
    expect(verkehrText).not.toContain("ausnahmslos");
    expect(verkehrText).not.toContain("ohne Ausnahme");

    // Guardrail 1: NZFH Schütteltrauma emergency chain in exact order, § 1631 Abs. 2 BGB, BIÖG 18 °C, pre-rolling, Flaschennahrung & Familienbett exclusions
    const bindung = findLesson("bindung-feinfuehligkeit")!;
    const schlaf = findLesson("kinderschlaf-sids-routinen")!;
    const nzfhBody = bindung.safetyNote?.body ?? "";
    const nzfhSteps = ["sicheren Ort legen", "Raum kurz verlassen", "durchatmen", "alle paar Minuten", "Hilfe holen", "112"];
    let lastPos = -1;
    for (const step of nzfhSteps) {
      const pos = nzfhBody.indexOf(step);
      expect(pos).toBeGreaterThan(lastPos);
      lastPos = pos;
    }
    expect(nzfhBody).toContain("§ 1631 Abs. 2 BGB");
    expect(schlaf.safetyNote?.body).toContain("Sofa, Sessel oder Wasserbett");
    expect(schlaf.safetyNote?.body).toContain("Flaschennahrung");
    expect(schlaf.safetyNote?.body).toContain("sanft auf den Rücken zurückdrehen");
    expect(schlaf.safetyNote?.body).toContain("alle paar Minuten nach dem Kind schauen");
    expect(schlaf.paragraphs.join(" ")).toContain("18 °C");
    expect(schlaf.paragraphs.join(" ")).toContain("kein Mützchen");
    expect(schlaf.paragraphs.join(" ")).toContain("Schnuller");

    // Guardrail 2: BAG stilles Ertrinken & BfR/ESPGHAN Knopfzellen (including Nase/Ohr)
    const spiel = findLesson("freies-spiel-weniger-spielzeug")!;
    const bewegung = findLesson("bewegung-natur-null-euro")!;
    expect(spiel.safetyNote?.body).toContain("Knopfzellen");
    expect(spiel.safetyNote?.body).toContain("Nase");
    expect(spiel.safetyNote?.body).toContain("ESPGHAN");
    expect(spiel.safetyNote?.body).toContain("112");
    expect(spiel.safetyNote?.body).toContain("Griffnähe");
    expect(bewegung.safetyNote?.body).toContain("lautlos");
    expect(bewegung.safetyNote?.body).toContain("Schwimmflügel");
    expect(bewegung.safetyNote?.body).toContain("Knopfzellen");

    // Guardrail 3: AWMF S2k 027-075 — MUST require "an einzelnen Tagen" for BOTH 3–6 and 6–9 years (never "täglich" < 9 J.)
    const entwicklung = findLesson("entwicklungsfenster-beduerfnisse")!;
    const impuls = findLesson("spielimpuls-ohne-animateur")!;
    for (const l of [entwicklung, impuls]) {
      const box = l.safetyNote?.body ?? "";
      expect(box).toContain("027-075");
      expect(box).toContain("0 Min.");
      expect(box).toMatch(/3–6 Jahre höchstens 30 Min\.[^;]*an einzelnen Tagen/);
      expect(box).toMatch(/6–9 Jahre höchstens 30–45 Min\. an einzelnen Tagen/);
      expect(box).toMatch(/9–12 Jahre höchstens 45–60 Min\. täglich/);
      expect(box).not.toContain("30 Min. täglich");
      expect(box).not.toContain("30–45 Min. täglich");
    }

    // Guardrail 4: Real German 24/7 vs. daytime helplines cleanly separated; 112 not linked to 116117.de
    const h24 = HELPLINES.filter((h) => h.is24_7).map((h) => h.contact).join(" ");
    const hDay = HELPLINES.filter((h) => !h.is24_7).map((h) => h.contact).join(" ");
    expect(h24).toContain("112");
    expect(h24).toContain("116 117");
    expect(h24).toContain("0800 111 0 111");
    expect(h24).toContain("116 016");
    expect(hDay).toContain("0800 111 0 550");
    expect(hDay).toContain("116 111");
    expect(hDay).toContain("0800 1239900");
    expect(hDay).toContain("0800 22 55 530");
    expect(hDay).toContain("elternsein.info");
    expect(h24).not.toContain("0800 111 0 550");
    expect(h24).not.toContain("0800 1239900");
    expect(h24).not.toContain("0800 22 55 530");
    const emergency112 = HELPLINES.find((h) => h.contact === "112")!;
    expect(emergency112.url).toBeUndefined();

    // Epistemic & legal accuracy guards across Stage 1 & Stage 2
    expect(joined).toContain("Sisk et al. (2018)");
    expect(joined).toContain("n = 36");
    expect(joined).toContain("sehr niedrige");
    expect(joined).toContain("small sized");
    expect(joined).toContain("Dosis");
    expect(joined).toContain("Kindesalter nicht");
    expect(joined).toContain("Korrelationsstudie");
    expect(joined).toContain("etwa der Hälfte der ausgewerteten Befunde");
    expect(joined).toContain("Brenner et al. 2009");
    expect(joined).toContain("noch nicht mobile");
    expect(joined).toContain("wache Bauchlage");
    expect(joined).toContain("KEIN 180-Minuten-Ziel");

    // Stage 2 legal, medical & methodological accuracy guards (LB 2 & LB 4)
    expect(joined).toContain("Pinquart");
    expect(joined).toContain("Gershoff");
    expect(joined).toContain("Heilmann et al. (2021");
    expect(joined).toContain("Kendrick et al. 2012");
    expect(joined).toContain("Sicherheitsverhalten");
    expect(joined).toContain("§ 21 Abs. 1a StVO");
    expect(joined).toContain("Kraftomnibusse");
    expect(joined).toContain("Taxis");
    expect(joined).toContain("§ 21a Abs. 2 StVO");
    expect(joined).toMatch(/keine gesetzliche Fahrradhelmpflicht/i);
    expect(joined).toContain("18. Dezember 2026");
    expect(joined).toContain("EBM");
    expect(joined).toContain("Empfehlung 5");
    expect(joined).toContain("Empfehlung 28");
    expect(joined).toContain("Empfehlung 29");
    expect(joined).toContain("kausale Wirkrichtung offen");
    expect(joined).toContain("Orben & Przybylski");
    expect(joined).toContain("§ 14 Abs. 2 JuSchG");
    expect(joined).toContain("§ 22 KunstUrhG");
    expect(joined).toContain("Einwilligungsnorm");
    expect(joined).toContain("8 und 17 Jahren");
    expect(joined).toContain("WhatsApp");
    expect(joined).toContain("keine Milch");
    expect(joined).toContain("überwiegend auf Basis korrelativer Befunde");
    expect(joined).toContain("pädagogische Praxisempfehlung");
    expect(joined).not.toContain("belegt Madigan et al. (2020), dass Hintergrund-TV Sprache hemmt");
    expect(joined).not.toContain("wirkt laut Meta-Analyse (Leijten et al. 2019) nachhaltiger");

    // Preserve AWMF qualifiers & exact time spans in figures
    const awmfSvg = renderFigure("awmf-screen-bands", 1);
    expect(awmfSvg).toContain("30–45");
    expect(awmfSvg).toContain("45–60");
    expect(awmfSvg).toContain("eig. Konsole");
    expect(awmfSvg).toContain("kein freier Internetzugang");
  });

  it("keeps Stage 3 facts on help lines, law and studies exact (LB 5 & LB 6)", () => {
    const text = (id: string) => JSON.stringify(findLesson(id));

    // 24/7 services and services with fixed hours stay separated.
    const is247 = (nr: string) => HELPLINES.find((h) => h.contact.includes(nr))?.is24_7;
    for (const nr of ["112", "110", "116 117", "0800 111 0 111", "116 016"]) expect(is247(nr)).toBe(true);
    for (const nr of ["0800 22 55 530", "0800 111 0 550", "116 111", "0800 1239900"]) expect(is247(nr)).toBe(false);
    const help = findLesson("fruehe-hilfen-grenzen-anlaufstellen")!;
    const [aroundClock, fixedHours] = help.safetyNote!.body.split("Zu festen Zeiten:");
    for (const n of ["112", "110", "116 117", "0800 111 0 111", "116 016"]) expect(aroundClock).toContain(n);
    for (const n of ["0800 22 55 530", "0800 111 0 550", "116 111", "0800 1239900"]) {
      expect(aroundClock).not.toContain(n);
      expect(fixedHours).toContain(n);
    }

    const burnout = text("parental-burnout-energie");
    for (const fact of ["923 Eltern", "17 409 Eltern", "Beobachtungsstudie", "nach einem Jahr nichts mehr", "sofort 112"]) {
      expect(burnout).toContain(fact);
    }
    expect(text("elternnetzwerk-modernes-dorf")).toContain("keine Studie über Eltern");

    const rituals = text("mehrfamilien-rituale-entlastung");
    for (const fact of ["mehr als 15 Stunden pro Woche, gegen Entgelt und länger als drei Monate", "Einzelfall", "§ 21 Abs. 1a StVO", "keine Rechtsberatung"]) {
      expect(rituals).toContain(fact);
    }
    const coparenting = text("coparenting-familienformen");
    for (const fact of ["erheblicher Bedeutung", "allein sorgeberechtigten Elternteil verheiratet", "116 016", "110"]) {
      expect(coparenting).toContain(fact);
    }
    const abuse = text("fruehe-hilfen-grenzen-anlaufstellen");
    for (const fact of ["Kein Kind kann sich alleine schützen", "Versprich nicht", "§ 8a SGB VIII", "1 bis 2 von 1 000"]) {
      expect(abuse).toContain(fact);
    }
    expect(abuse).toContain("Auch wenn ein Kind selbst um Obhut bittet, muss das Jugendamt es aufnehmen (§ 42 SGB VIII)");
    // Only the police guidance supports this advice, so the quiz must not credit the Hilfe-Portal alone.
    expect(abuse).toContain("polizei-handeln");
    expect(findLesson("elternnetzwerk-modernes-dorf")!.safetyNote!.body).toMatch(/^Denkst du daran.*sofort 112\./);
    expect(help.takeaway).toMatch(/^Suizidgedanken oder Lebensgefahr: 112\. Akute Gewalt: 110\./);

    // Dead or redirecting sites must never return.
    for (const s of SOURCES) expect(s.url).not.toMatch(/trau-dich|vamv/);
  });

  it("does not give any quick check away by answer length", () => {
    const longest = (l: (typeof LESSONS)[number]) => Math.max(...l.quiz.wrong.map((w) => w.length));
    const shortest = (l: (typeof LESSONS)[number]) => Math.min(...l.quiz.wrong.map((w) => w.length));
    // With three options the right one is the longest in about a third of the lessons by chance.
    const third = LESSONS.length / 3;
    expect(LESSONS.filter((l) => l.quiz.answer.length >= longest(l)).length).toBeLessThanOrEqual(third);
    expect(LESSONS.filter((l) => l.quiz.answer.length <= shortest(l)).length).toBeLessThanOrEqual(third);
    for (const l of LESSONS) expect(l.quiz.answer.length / longest(l), l.id).toBeLessThanOrEqual(1.05);
    // LB 1 to LB 4: all three options of a lesson are about equally long.
    for (const l of LESSONS.filter((x) => x.lb <= 4)) {
      expect(shortest(l) / longest(l), l.id).toBeGreaterThanOrEqual(0.85);
    }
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

  it("validates cell.json atoms, 110 independent ULIDs, safety-card steps in order, StVO/AWMF/Sharenting rules", () => {
    expect(cell.tile_id).toBe(ZAM_CELL_ID);
    expect(cell.version).toBe("2026.12.3");
    expect(cell.atoms).toHaveLength(LESSONS.length);
    const totalCards = cell.atoms.reduce((sum, atom) => sum + atom.practice_items.length, 0);
    expect(totalCards).toBe(88);

    const atomIds = new Set(cell.atoms.map((a) => a.id));
    const seenIds = new Set<string>();
    const entropyPrefixes = new Set<string>();
    const atomLinks = new Set<string>();
    const bySlug = new Map<string, (typeof cell.atoms)[number]["practice_items"][number]>();

    for (const atom of cell.atoms) {
      expect(atom.id).toMatch(ULID_RE);
      expect(seenIds.has(atom.id)).toBe(false);
      seenIds.add(atom.id);
      entropyPrefixes.add(atom.id.slice(10, 18));
      expect(atom.typical_age_min).toBe(18);
      expect(atom.curricula[0]?.provider).toBe("zam-academy");
      expect(atom.curricula[0]?.subject).toBe("super-eltern");
      const lessonOfAtom = LESSONS.find((l) => lessonLink(l.id) === atom.source_link)!;
      expect(atom.curricula[0]?.topic_code).toBe(`etappe-${lessonOfAtom.lb}`);
      expect(atom.curricula[0]?.topic_title).toBe(STAGES[lessonOfAtom.lb - 1]!.title);
      expect(atom.practice_items.length).toBe(4);
      atomLinks.add(atom.source_link);

      for (const pre of atom.prerequisites) {
        expect(atomIds.has(pre.atom_id)).toBe(true);
        expect(pre.rationale.length).toBeGreaterThan(15);
      }

      for (const item of atom.practice_items) {
        bySlug.set(item.slug, item);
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

    // Critical scored-answer regressions across Stage 1 & Stage 2
    const nzfhCard = bySlug.get("se-bindung-nzfh-schuetteltrauma-notfall")!;
    const cardSteps = ["sicher ablegen", "Raum verlassen", "durchatmen", "alle paar Minuten", "Hilfe holen", "112"];
    let pos = -1;
    for (const s of cardSteps) {
      const idx = nzfhCard.concept.indexOf(s);
      expect(idx).toBeGreaterThan(pos);
      pos = idx;
    }

    const awmfCard = bySlug.get("se-entwicklung-awmf-stufen-3-12")!;
    expect(awmfCard.concept).toContain("3–6 J.: höchstens 30 Min. begleitet an einzelnen Tagen");
    expect(awmfCard.concept).toContain("6–9 J.: höchstens 30–45 Min. an einzelnen Tagen");
    expect(awmfCard.concept).toContain("9–12 J.: höchstens 45–60 Min. täglich");

    const whoInfantCard = bySlug.get("se-bewegung-who-unter-ein-jahr")!;
    expect(whoInfantCard.question).toContain("noch nicht mobile");
    expect(whoInfantCard.concept).toContain("noch nicht mobile");
    expect(whoInfantCard.fast_check?.options[0]).toContain("noch nicht mobile");

    const stvoCarCard = bySlug.get("se-verkehr-stvo-21-kindersitz")!;
    expect(stvoCarCard.concept).not.toContain("ausnahmslos");
    expect(stvoCarCard.concept).toContain("ohne Kurzstrecken-Ausnahme");
    expect(stvoCarCard.sample_solution).toContain("Taxis");

    const stvoHelmCard = bySlug.get("se-verkehr-stvo-21a-fahrradhelm")!;
    expect(stvoHelmCard.concept).toContain("Keine gesetzliche Fahrradhelmpflicht");
    expect(stvoHelmCard.concept).toContain("Klettern");

    const sharentingCard = bySlug.get("se-medien-sharenting-kunsturhg")!;
    expect(sharentingCard.concept).toContain("Einwilligungsnorm");
    expect(sharentingCard.concept).toContain("ab ca. 8 Jahren");
    expect(sharentingCard.sample_solution).toContain("8 und 17 Jahren");

    const madiganCard = bySlug.get("se-medien-coviewing-vs-hintergrundtv")!;
    expect(madiganCard.concept).toContain("Bildschirmzeit-Dauer");
    expect(madiganCard.concept).not.toContain("Unbegleitete");

    // Stage 3 regressions
    const suicideCard = bySlug.get("se-burnout-suizidankuendigung")!;
    expect(suicideCard.concept).toContain("bei ihm bleiben und sofort 112 rufen");
    const liabilityCard = bySlug.get("se-rituale-haftung-832-bgb")!;
    expect(liabilityCard.concept).toContain("Aufsichtspflicht erfüllt");
    expect(liabilityCard.concept).toContain("auch bei gehöriger Aufsicht entstanden");
    const permitCard = bySlug.get("se-rituale-erlaubnis-43-sgb8")!;
    for (const part of ["mehr als 15 Stunden", "gegen Entgelt", "länger als drei Monate"]) {
      expect(permitCard.concept).toContain(part);
    }
    const stepParentCard = bySlug.get("se-coparenting-1687b-stiefeltern")!;
    expect(stepParentCard.concept).toContain("Ehegatte eines allein sorgeberechtigten Elternteils");
    const youthOfficeCard = bySlug.get("se-hilfen-jugendamt-8a")!;
    expect(youthOfficeCard.sample_solution).toContain("wenn das Kind selbst um Obhut bittet (§ 42 SGB VIII)");
    const cochraneCard = bySlug.get("se-burnout-cochrane-dauer")!;
    expect(cochraneCard.concept).toContain("nach einem Jahr war nichts mehr nachweisbar");
  });
});

describe("storage, deep links & workshop helpers", () => {
  it("uses unique storage, reset-epoch and theme keys for super-eltern", () => {
    expect(STORAGE_KEY).toBe("super_eltern_progress_v1");
    expect(RESET_EPOCH_KEY).toBe("super_eltern_reset_epoch_v1");
    expect(THEME_KEY).toBe("super_eltern_theme");
  });

  it("parses valid deep links and ignores malformed values", () => {
    expect(parseTrainingDeepLink("#lesson=kinderschlaf-sids-routinen&level=2")).toEqual({
      lessonId: "kinderschlaf-sids-routinen",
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
    const text = "Bindungssicherheit wächst aus Serve-and-Return und ehrlicher Reparatur nach Fehlern.";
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
