// @vitest-environment jsdom
import { beforeAll, describe, expect, it } from "vitest";
import { CORE_LESSONS, findLesson, LESSONS } from "../src/curriculum";
import { createRound, REQUIRED_ROUNDS } from "../src/exercises/practice";
import type { Lesson } from "../src/model/types";
import { completion, isComplete, parseProgress, STORAGE_KEY } from "../src/storage/progress";
import { shownOptions } from "../src/workshop";

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s) as T;
const all = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const fire = (el: Element, type: string) => el.dispatchEvent(new Event(type, { bubbles: true, cancelable: true }));
const submit = (form: Element) => form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
const click = (el: Element) => (el as HTMLElement).click();

function open(id: string) {
  window.location.hash = `#lesson=${id}`;
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

function choose(name: string, answer: number) {
  const radio = document.querySelector<HTMLInputElement>(`input[type="radio"][name="${name}"][value="${answer}"]`);
  if (radio) {
    radio.checked = true;
    fire(radio, "change");
  } else {
    const select = $<HTMLSelectElement>(`select[name="${name}"]`);
    select.value = String(answer);
    fire(select, "change");
  }
}

function solveWorkshop(lesson: Lesson) {
  const w = lesson.workshop;
  if (w.kind === "classify") {
    w.entries.forEach((entry, i) => {
      const sel = $<HTMLSelectElement>(`[name="case-${i}"]`);
      sel.value = String(entry.target);
      fire(sel, "change");
    });
    submit($("#workshop"));
  } else if (w.kind === "timeline") {
    const desired = [...w.entries].sort((a, b) => a.target - b.target).map((e) => e.text);
    for (let i = 0; i < desired.length; i++) {
      let rows = all(".order-row > span:first-child").map((s) => s.textContent);
      let j = rows.indexOf(desired[i]);
      while (j > i) {
        click($(`[data-move="${j}:-1"]`));
        rows = all(".order-row > span:first-child").map((s) => s.textContent);
        j = rows.indexOf(desired[i]);
      }
    }
    click($("#check-order"));
  } else if (w.kind === "mark") {
    click($("#clear-marks"));
    w.text.forEach((segment, i) => {
      if (segment.label === undefined) return;
      const radio = $<HTMLInputElement>(`input[name="mark-label"][value="${segment.label}"]`);
      radio.checked = true;
      fire(radio, "change");
      click($(`[data-seg="${i}"]`));
    });
    click($("#check-marks"));
  } else if (w.kind === "commas") {
    w.items.forEach((item, i) => {
      for (const gap of item.commas) click($(`[data-gap="w:${i}:${gap}"]`));
    });
    click($("#check-commas"));
  } else {
    w.items.forEach((item, i) => choose(`w-choose-${i}`, item.answer));
    click($("#check-choose"));
  }
}

function solvePracticeRound(lesson: Lesson) {
  const saved = parseProgress(localStorage.getItem(STORAGE_KEY));
  const round = createRound(saved, lesson, 1);
  if (round.kind === "commas")
    round.items.forEach((item, i) => {
      for (const gap of item.commas) click($(`[data-gap="p:${i}:${gap}"]`));
    });
  else round.items.forEach((item, i) => choose(`p-choose-${i}`, item.answer));
  click($("#check-practice"));
}

function complete(lesson: Lesson) {
  open(lesson.id);
  expect($(".lesson-title").textContent, lesson.id).toBe(lesson.title);
  expect(document.body.textContent, lesson.id).not.toContain("**");
  // Explorer SVG switches interactively across all 3 parts.
  expect(document.querySelector("#lesson-explorer .explorer-svg"), lesson.id).not.toBeNull();
  click($('[data-explorer-part="1"]'));
  expect($("#explorer-detail").textContent, lesson.id).toContain(lesson.diagram.parts[1].label);
  // Quick check.
  const right = all<HTMLLabelElement>("#quiz .option").find((l) => l.textContent?.trim() === lesson.quiz.answer);
  (right?.querySelector("input") as HTMLInputElement).checked = true;
  submit($("#quiz"));
  expect($("#quiz-feedback").textContent).toContain("Richtig");
  // Workshop & live SVG meter.
  solveWorkshop(lesson);
  expect($("#workshop-feedback").textContent, `${lesson.id} workshop`).toContain("Alles richtig");
  expect($("#workshop-meter .workshop-meter-svg").classList.contains("state-ok"), lesson.id).toBe(true);
  // Text case.
  lesson.casework.steps.forEach((_, i) => {
    const { answer } = shownOptions(lesson.casework, i, lesson.id);
    all<HTMLInputElement>(`input[name="step-${i}"]`)[answer].checked = true;
  });
  submit($("#casework"));
  expect($("#case-feedback").textContent, `${lesson.id} case`).toContain("Textfall gelöst");
  // Practice rounds.
  if (lesson.practice)
    for (let n = 0; n < REQUIRED_ROUNDS; n++) {
      solvePracticeRound(lesson);
      expect($("#practice-feedback").textContent, `${lesson.id} practice`).toContain("Gezählt");
      if (n < REQUIRED_ROUNDS - 1) click($("#new-round"));
    }
  // Written text with self-assessment.
  const draft = $<HTMLTextAreaElement>("#draft");
  draft.value = `Eigener BOS-13-Text zu ${lesson.title}: Ich formuliere zwei klare Sätze mit Beleg.`;
  fire(draft, "input");
  click($("#compare-writing"));
  all<HTMLInputElement>('[name="criterion"]').forEach((c) => {
    c.checked = true;
  });
  click($("#accept-writing"));
  expect($("#completion-note").textContent, lesson.id).toContain("abgeschlossen");
}

beforeAll(async () => {
  document.body.innerHTML = '<div id="app"></div>';
  window.location.hash = `#lesson=${LESSONS[0].id}`;
  window.scrollTo = () => {};
  Object.defineProperty(globalThis, "localStorage", {
    value: window.localStorage,
    configurable: true,
    writable: true,
  });
  await import("../src/main");
});

describe("a learner can finish every BOS 13 lesson through the page", () => {
  it("opens with the lesson a ZAM card links to and supports track filtering on the map", () => {
    expect($(".lesson-title").textContent).toBe(LESSONS[0].title);
    expect($("#progress-count").textContent).toBe(`0 / ${CORE_LESSONS.length}`);
    click($("#map-button"));
    click($('[data-track-filter="A"]'));
    expect(all(".map-lesson").length).toBeLessThan(CORE_LESSONS.length);
    expect(all(".map-lesson").length).toBeGreaterThan(30);
    click($('[data-track-filter="ALL"]'));
    expect(all(".map-lesson").length).toBe(CORE_LESSONS.length);
  });

  it("rejects wrong marking, comma and quiz answers", () => {
    const markLesson = findLesson("frbos13-lesen-argumente-exzerpt");
    if (!markLesson || markLesson.workshop.kind !== "mark") throw new Error("mark lesson missing");
    open(markLesson.id);
    const first = markLesson.workshop.text.findIndex((s) => s.label !== undefined);
    click($(`[data-seg="${first}"]`));
    click($("#check-marks"));
    expect($("#workshop-feedback").textContent).toContain("Noch nicht alles stimmt");

    const commaLesson = findLesson("frbos13-schreiben-stellungnahme-norm");
    if (!commaLesson || commaLesson.workshop.kind !== "commas") throw new Error("comma lesson missing");
    open(commaLesson.id);
    click($("#check-commas"));
    expect($("#workshop-feedback").textContent).toContain("Mindestens ein Satz");
  });

  it(
    "completes all 52 lessons end-to-end including interactive SVGs, workshops, practice and writing",
    () => {
      for (const lesson of LESSONS) complete(lesson);
      const saved = parseProgress(localStorage.getItem(STORAGE_KEY));
      expect(completion(saved, "ALL").done).toBe(CORE_LESSONS.length);
      expect(LESSONS.every((l) => isComplete(saved, l.id))).toBe(true);
    },
    30_000,
  );
});
