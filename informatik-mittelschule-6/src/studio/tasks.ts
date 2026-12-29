// The practice step: quick check, 3 required tasks with tip, and 2 harder
// voluntary bonus tasks without tip. Supports choice, number and text fields.
import { checkTask, wrongAnswerHint } from "../exercises/checker";
import { shuffleTaskChoices } from "../exercises/choice-order";
import { quizOrder } from "../exercises/quiz-order";
import { createRng, seedFrom } from "../exercises/rng";
import type { AnswerField, ExerciseTask, Lesson } from "../model/types";
import { replay } from "../motion";
import { esc } from "../practice";
import { narrow, praise, rich, taskHtml } from "./rich";
import { BONUS_TASKS, isBonus, placeOf } from "./stars";
import type { StudioLesson } from "./types";

/**
 * Task number `attempt` for one page. Tasks 1 to 3 rotate across all generators.
 * Bonus tasks 4 and 5 cover both generators on level 2.
 */
export function makeTask(
  lesson: Lesson,
  page: number,
  attempt: number,
): ExerciseTask {
  const { level, place } = placeOf(lesson, page);
  const kinds = lesson.exercises;
  const last = kinds.length - 1;
  const bonus = place === BONUS_TASKS ? last : attempt % last;
  const generator =
    kinds[isBonus(lesson, page) ? bonus : (place - 1) % kinds.length];
  const rng = createRng(seedFrom(`${lesson.id}:${level}:${attempt}`));
  return shuffleTaskChoices(generator.make(rng, level), rng);
}

interface Open {
  task: ExerciseTask;
  inputs: string[];
  state: "open" | "solved" | "shown";
}

/** Tasks stay open while the learner switches steps. */
const opened = new Map<string, Open>();
export const forgetTasks = (): void => opened.clear();

export interface PracticeHost {
  body: HTMLElement;
  lesson: Lesson;
  studio: StudioLesson;
  page: number;
  attempt: () => number;
  say: (html: string, tone: "good" | "hint" | "plain") => void;
  solved: () => void;
}

const answers = (options: string[]): string =>
  `<div class="answers">${options.map((o, i) => `<button type="button" class="answer" data-answer="${i}">${rich(o)}</button>`).join("")}</div>`;

const buttonsIn = (body: HTMLElement): HTMLButtonElement[] => [
  ...body.querySelectorAll<HTMLButtonElement>("[data-answer]"),
];

function quickCheck(host: PracticeHost): void {
  const { body, lesson, studio, say } = host;
  const { quiz } = lesson;
  const order = quizOrder(lesson);
  body.innerHTML = `<h2 class="question">${narrow(quiz.question)}</h2><p class="tip"><b>Tipp</b> ${rich(studio.tip)}</p>${answers(order.map((i) => quiz.options[i]))}`;
  const wrong = quiz.options
    .map((_, i) => i)
    .filter((i) => i !== quiz.correctIndex);
  for (const button of buttonsIn(body))
    button.addEventListener("click", () => {
      const option = order[Number(button.dataset.answer)];
      const right = option === quiz.correctIndex;
      button.classList.add(right ? "right" : "wrong");
      if (right) {
        say(rich(praise(quiz.explanation)), "good");
        host.solved();
        return;
      }
      say(rich(studio.slips[wrong.indexOf(option)]), "hint");
      replay(button, "shake");
    });
}

function fieldHtml(field: AnswerField, index: number, open: Open): string {
  const locked = open.state === "open" ? "" : "disabled";
  if (field.kind === "choice")
    return `<div class="mixer-line" role="group" aria-label="${esc(field.label.replace(/<[^>]+>/g, ""))}" data-field-box="${index}"><span>${field.label}</span>${field.options.map((option, i) => `<button type="button" class="word" data-choice="${index}" data-option="${i}" aria-pressed="${open.inputs[index] === String(i)}" ${locked}>${rich(option)}</button>`).join("")}</div>`;
  if (field.kind === "text")
    return `<label class="number-field text-field" data-field-box="${index}"><span>${field.label}</span><span class="entry"><input type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(field.placeholder)}" data-field="${index}" value="${esc(open.inputs[index])}" ${locked}></span></label>`;
  return `<label class="number-field" data-field-box="${index}"><span>${field.label}</span><span class="entry"><input type="text" inputmode="decimal" autocomplete="off" data-field="${index}" value="${esc(open.inputs[index])}" ${locked}>${field.unit ? `<span>${esc(field.unit)}</span>` : ""}</span></label>`;
}

const wayHtml = (task: ExerciseTask): string =>
  `<div class="worked"><h3>Lösungsweg</h3><ol>${task.steps.map((step) => `<li>${taskHtml(step)}</li>`).join("")}</ol></div>`;

export function drawPractice(host: PracticeHost): void {
  const { body, lesson, page, say } = host;
  if (page === 0) {
    quickCheck(host);
    return;
  }
  const key = `${lesson.id}:${page}`;
  const asked = (task: ExerciseTask): boolean =>
    [...opened].some(
      ([other, { task: shown }]) =>
        other.startsWith(`${lesson.id}:`) &&
        shown.prompt === task.prompt &&
        shown.given.join("|") === task.given.join("|") &&
        shown.steps[0] === task.steps[0],
    );
  const fresh = (): Open => {
    let task = makeTask(lesson, page, host.attempt());
    for (let i = 0; i < 12 && asked(task); i++)
      task = makeTask(lesson, page, host.attempt());
    return { task, inputs: task.fields.map(() => ""), state: "open" };
  };
  const open = opened.get(key) ?? fresh();
  opened.set(key, open);
  const { task, inputs } = open;
  const only = task.fields.length === 1 ? task.fields[0] : null;
  const quick = only?.kind === "choice" && open.state === "open" ? only : null;
  const again = () => {
    opened.set(key, fresh());
    say("", "plain");
    drawPractice(host);
    body
      .querySelector<HTMLElement>("[data-field], [data-answer], [data-choice]")
      ?.focus({ preventScroll: true });
  };
  body.innerHTML = `<h2 class="question">${taskHtml(task.prompt)}</h2>${task.given.length ? `<ul class="given-list">${task.given.map((line) => `<li>${taskHtml(line)}</li>`).join("")}</ul>` : ""}${
    !isBonus(lesson, page) && task.formulaHint
      ? `<p class="tip"><b>Tipp</b> ${taskHtml(task.formulaHint)}</p>`
      : ""
  }<form class="task-form" id="task-form" novalidate>${quick ? `<p class="ask">${quick.label}</p>${answers(quick.options)}` : task.fields.map((field, i) => fieldHtml(field, i, open)).join("")}<div class="task-buttons">${
    open.state === "open"
      ? `${quick ? "" : '<button type="submit" class="button accent">Prüfen</button>'}<button type="button" class="button secondary" id="show-way">Lösungsweg zeigen</button>`
      : `<button type="button" class="button secondary" id="again">${open.state === "solved" ? "Noch so eine Aufgabe" : "Neue Aufgabe"}</button>`
  }</div></form>${open.state === "shown" ? wayHtml(task) : ""}`;

  body.querySelector("#again")?.addEventListener("click", again);
  body.querySelector("#show-way")?.addEventListener("click", () => {
    open.state = "shown";
    drawPractice(host);
    say(
      "Lies den Lösungsweg Schritt für Schritt. Danach löst du eine neue Aufgabe.",
      "plain",
    );
    body.querySelector<HTMLElement>("#again")?.focus({ preventScroll: true });
  });

  const check = (pressed: Element | null) => {
    const result = checkTask(task, inputs);
    for (const [i, field] of result.fields.entries()) {
      const box = body.querySelector(`[data-field-box="${i}"]`);
      box?.classList.toggle("right", field.status === "correct");
      box?.classList.toggle("wrong", field.status === "wrong");
      box
        ?.querySelector("input")
        ?.setAttribute("aria-invalid", String(field.status === "wrong"));
    }
    if (result.status !== "correct") {
      say(
        taskHtml(esc(wrongAnswerHint(task, result))),
        result.status === "invalid" ? "plain" : "hint",
      );
      if (result.status === "wrong") replay(pressed, "shake");
      return;
    }
    open.state = "solved";
    drawPractice(host);
    const explain = task.steps[1] ?? task.steps[0];
    say(`Richtig! ${taskHtml(explain)}`, "good");
    host.solved();
  };

  for (const button of buttonsIn(body))
    button.addEventListener("click", () => {
      inputs[0] = button.dataset.answer ?? "";
      button.classList.add(
        quick?.correctIndex === Number(inputs[0]) ? "right" : "wrong",
      );
      check(button);
    });
  for (const input of body.querySelectorAll<HTMLInputElement>("[data-field]"))
    input.addEventListener("input", () => {
      inputs[Number(input.dataset.field)] = input.value;
      input.closest(".number-field")?.classList.remove("right", "wrong");
    });
  for (const button of body.querySelectorAll<HTMLElement>("[data-choice]"))
    button.addEventListener("click", () => {
      const field = Number(button.dataset.choice);
      inputs[field] = button.dataset.option ?? "";
      for (const other of body.querySelectorAll(`[data-choice="${field}"]`))
        other.setAttribute("aria-pressed", String(other === button));
      button.closest(".mixer-line")?.classList.remove("right", "wrong");
    });
  body.querySelector("#task-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (open.state === "open" && !quick)
      check(body.querySelector(".number-field, .mixer-line"));
  });
}
