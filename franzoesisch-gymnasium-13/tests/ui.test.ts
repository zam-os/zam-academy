// @vitest-environment jsdom
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { LESSONS, lessonsForTrack } from "../src/curriculum";
import type { Lesson } from "../src/model/types";
import {
  completion,
  isComplete,
  parseProgress,
  STORAGE_KEY,
} from "../src/storage/progress";
import { shownOptions } from "../src/workshop";

const $ = <T extends Element = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector) as T;
const all = <T extends Element = HTMLElement>(selector: string) =>
  [...document.querySelectorAll<T>(selector)];
const fire = (element: Element, type: string) =>
  element.dispatchEvent(new Event(type, { bubbles: true, cancelable: true }));
const submit = (element: Element) =>
  element.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
const click = (element: Element) => (element as HTMLElement).click();

function open(id: string) {
  window.location.hash = `#lesson=${id}`;
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

function solveWorkshop(lesson: Lesson) {
  if (lesson.workshop.kind === "classify") {
    lesson.workshop.entries.forEach((entry, index) => {
      $<HTMLSelectElement>(`[name="case-${index}"]`).value = String(entry.target);
    });
    submit($("#workshop"));
  } else if (lesson.workshop.kind === "timeline") {
    const desired = [...lesson.workshop.entries]
      .sort((a, b) => a.target - b.target)
      .map((entry) => entry.text);
    for (let index = 0; index < desired.length; index++) {
      let rows = all(".order-row > span:first-child").map((span) => span.textContent);
      let current = rows.indexOf(desired[index]);
      while (current > index) {
        click($(`[data-move="${current}:-1"]`));
        rows = all(".order-row > span:first-child").map((span) => span.textContent);
        current = rows.indexOf(desired[index]);
      }
    }
    click($("#check-order"));
  } else if (lesson.workshop.kind === "choose") {
    lesson.workshop.items.forEach((item, index) => {
      const select = document.querySelector<HTMLSelectElement>(`select[name="w-choose-${index}"]`);
      if (select) select.value = String(item.answer);
      all<HTMLInputElement>(`input[name="w-choose-${index}"]`).forEach((input) => {
        input.checked = Number(input.value) === item.answer;
      });
    });
    click($("#check-choose"));
  } else if (lesson.workshop.kind === "mark") {
    const workshop = lesson.workshop;
    workshop.text.forEach((segment, index) => {
      if (segment.label === undefined) return;
      const radio = $<HTMLInputElement>(`input[name="mark-label"][value="${segment.label}"]`);
      radio.checked = true;
      fire(radio, "change");
      click($(`[data-seg="${index}"]`));
    });
    click($("#check-marks"));
  } else {
    throw new Error(`${lesson.id}: unsupported F13 workshop ${lesson.workshop.kind}`);
  }
}

function complete(lesson: Lesson) {
  open(lesson.id);
  const right = all<HTMLLabelElement>("#quiz .option").find(
    (label) => label.textContent?.trim() === lesson.quiz.answer,
  );
  (right?.querySelector("input") as HTMLInputElement).checked = true;
  submit($("#quiz"));
  expect($("#quiz-feedback").textContent).toContain("Richtig");

  solveWorkshop(lesson);
  expect($("#workshop-feedback").textContent).toContain("Alles richtig");

  lesson.casework.steps.forEach((_, index) => {
    const { answer } = shownOptions(lesson.casework, index, lesson.id);
    all<HTMLInputElement>(`input[name="step-${index}"]`)[answer].checked = true;
  });
  submit($("#casework"));
  expect($("#case-feedback").textContent).toContain("Textfall gelöst");

  if (lesson.practice) {
    const practice = lesson.practice;
    if (practice.kind !== "choose") throw new Error(`${lesson.id}: expected choose practice`);
    for (let round = 0; round < 2; round++) {
      const pool = practice.pool[1];
      all("#practice-items .choose-item").forEach((entry, index) => {
        const item = pool.find((candidate) =>
          entry.textContent?.includes(candidate.before),
        );
        if (!item) throw new Error(`${lesson.id}: visible practice item not found: ${entry.textContent}`);
        const select = entry.querySelector<HTMLSelectElement>(`select[name="p-choose-${index}"]`);
        if (select) select.value = String(item.answer);
        entry.querySelectorAll<HTMLInputElement>(`input[name="p-choose-${index}"]`).forEach(
          (input) => { input.checked = Number(input.value) === item.answer; },
        );
      });
      click($("#check-practice"));
      if (round === 0) click($("#new-round"));
    }
  }

  const draft = $<HTMLTextAreaElement>("#draft");
  draft.value = `Mein begründeter F13-Text zu ${lesson.title}: Ich prüfe Material, Perspektive und einen konkreten nächsten Schritt.`;
  fire(draft, "input");
  click($("#compare-writing"));
  all<HTMLInputElement>('[name="criterion"]').forEach((criterion) => {
    criterion.checked = true;
  });
  click($("#accept-writing"));
  expect($("#completion-note").textContent).toContain("abgeschlossen");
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

beforeEach(() => {
  open(LESSONS[0].id);
});

describe("the F13 app is operable through its page", () => {
  it("opens lesson deep links and exposes the local-text notice", () => {
    expect($(".lesson-title").textContent).toBe(LESSONS[0].title);
    expect($("#progress-count").textContent).toMatch(/^0 \/ 36$/);
    expect(document.querySelector("#sources-note")?.textContent).toContain(
      "Hinweis für Eltern und Lehrkräfte",
    );
    expect(document.querySelector("#sources-note")?.textContent).toContain(
      "Teilst du dieses Gerät oder Benutzerkonto",
    );
    expect(all(".lesson-link")).toHaveLength(36);
  });

  it("keeps the stage navigation accessible on narrow screens", () => {
    const button = $<HTMLButtonElement>("#menu-button");
    expect($("#sidebar").classList.contains("open")).toBe(false);
    click(button);
    expect($("#sidebar").classList.contains("open")).toBe(true);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    click($<HTMLButtonElement>("[data-lesson]"));
    expect($("#sidebar").classList.contains("open")).toBe(false);
  });

  it("does not reveal or count wrong quick and timeline answers", () => {
    const lesson = LESSONS.find((entry) => entry.workshop.kind === "timeline");
    if (!lesson) throw new Error("a timeline lesson is required");
    open(lesson.id);
    click($("#check-order"));
    expect($("#workshop-feedback").textContent).toContain("noch nicht an der richtigen Stelle");
    expect(parseProgress(localStorage.getItem(STORAGE_KEY)).workshop).not.toContain(lesson.id);
    const quizInputs = all<HTMLInputElement>('input[name="quiz"]');
    const right = quizInputs.findIndex((input) => {
      const label = input.closest("label");
      return label?.textContent?.trim() === lesson.quiz.answer;
    });
    quizInputs[(right + 1) % quizInputs.length].checked = true;
    submit($("#quiz"));
    expect($("#quiz-feedback").textContent).toBe(
      "Noch nicht. Lies die Frage und alle Antworten noch einmal.",
    );
    expect(parseProgress(localStorage.getItem(STORAGE_KEY)).quiz).not.toContain(lesson.id);
  });

  for (const lesson of LESSONS) {
    it(`${lesson.id}: completes all required activities and own text`, () => {
      complete(lesson);
      expect(isComplete(parseProgress(localStorage.getItem(STORAGE_KEY)), lesson.id)).toBe(true);
    });
  }

  it("counts the selected 36-lesson gA path and renders the learning map", () => {
    expect(completion(parseProgress(localStorage.getItem(STORAGE_KEY)))).toMatchObject({
      done: 36,
      total: 36,
      percent: 100,
    });
    click($("#map-button"));
    expect(all(".map-card")).toHaveLength(7);
    expect(all(".map-lesson.done:not(.optional)")).toHaveLength(lessonsForTrack("gA").length);
    expect(all(".map-lesson.optional")).toHaveLength(0);
    expect(document.body.textContent).toContain("Alle Kernlektionen sind geschafft");
  });
});
