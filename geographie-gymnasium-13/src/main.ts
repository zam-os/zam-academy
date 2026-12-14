import {
  CURRICULUM_URLS,
  findLesson,
  LESSONS,
  SOURCES,
  STAGES,
  TRACK_LABELS,
  lessonsFor,
} from "./curriculum";
import { renderQuizFeedback, renderWorkshopFeedback } from "./feedback";
import { renderFigure } from "./figures";
import { stageIconSvg, stepIconSvg } from "./figures/icons";
import { worldHeroMap } from "./figures/maps";
import {
  LABS,
  type LabState,
  reachedGoals,
  renderLab,
} from "./labs";
import type { Lesson, Level } from "./model/types";
import {
  completion,
  labGoalKey,
  recordLabGoal,
  confirmWriting,
  invalidateWriting,
  recordQuizAnswer,
  quizKey,
  recordWorkshopAnswer,
  updateDraft,
  freshProgress,
  isComplete,
  loadProgress,
  saveProgress,
  writingKey,
} from "./storage/progress";
import { showToast } from "./ui/toast";
import {
  canAcceptSelfAssessment,
  canReviewDraft,
  checkWorkshop,
  esc,
  initialOrder,
  moveEntry,
  shuffle,
} from "./workshop";
import { CARD_COUNT, parseTrainingDeepLink, zamEnrolRequest } from "./zam/zam-link";

let progress = loadProgress();
let view: "path" | "lesson" | "reference" = "path";
const main = document.querySelector<HTMLElement>("#main")!;
const orders = new Map<string, number[]>();
const assignments = new Map<string, number[]>();
const workshopFeedback = new Set<string>();
const quizSelections = new Map<string, number>();
const comparisons = new Map<string, string>();
const rubricChecks = new Map<string, boolean[]>();
const labStates = new Map<string, LabState>();
let storageWarningShown = false;

function pageUrl(fragment = ""): string {
  const params = new URLSearchParams(location.search);
  params.delete("lesson");
  params.delete("level");
  params.delete("track");
  const search = params.toString();
  return `${location.pathname}${search ? `?${search}` : ""}${fragment}`;
}

function switchView(next: typeof view): void {
  view = next;
  const fragment =
    next === "lesson"
      ? lessonFragment()
      : next === "reference"
        ? `#view=reference&track=${progress.track}`
        : `#track=${progress.track}`;
  history.pushState(null, "", pageUrl(fragment));
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  main.focus({ preventScroll: true });
}

async function persist(): Promise<void> {
  const active = progress;
  const saved = await saveProgress(active);
  if (active !== progress) return;
  if (!saved) {
    document.getElementById("storage-note")!.textContent =
      "Speichern ist in diesem Browser gerade nicht möglich. Dein Fortschritt bleibt nur bis zum Schließen der Seite erhalten.";
    if (!storageWarningShown)
      showToast(
        "Fortschritt kann gerade nur für diese Sitzung behalten werden.",
        "warning",
      );
    storageWarningShown = true;
  }
  const draft = main.querySelector<HTMLTextAreaElement>("#draft");
  if (view === "lesson" && draft) {
    const key = writingKey(progress.activeLessonId, progress.level);
    const current = progress.drafts[key] ?? "";
    if (draft.value !== current) {
      draft.value = current;
      comparisons.delete(key);
      rubricChecks.delete(key);
      main.querySelector(".model-answer")?.remove();
      (main.querySelector("#compare") as HTMLButtonElement).disabled =
        !canReviewDraft(current);
      main.querySelector("#draft-note")!.textContent =
        "Der Entwurf wurde in einem anderen Tab geändert. Bitte erneut vergleichen.";
    }
    main.querySelector("#writing-done")!.textContent =
      progress.writingDone.includes(key) ? "✓ Selbst eingeschätzt" : "";
    updateWritingChecklist();
  }
  updateProgressBar();
}

function updateProgressBar(): void {
  const stats = completion(progress);
  document.getElementById("progress-label")!.textContent =
    `${stats.completed} / ${stats.total} Lektionen`;
  (document.getElementById("progress") as HTMLProgressElement).value =
    stats.percent;
}

function lessonFragment(): string {
  return `#lesson=${progress.activeLessonId}&level=${progress.level}&track=${progress.track}`;
}

function openLesson(id: string): void {
  const lesson = findLesson(id);
  if (!lesson) return;
  if (!lesson.tracks.includes(progress.track)) progress.track = lesson.tracks[0];
  progress.activeLessonId = id;
  view = "lesson";
  history.pushState(null, "", pageUrl(lessonFragment()));
  void persist();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  main.focus({ preventScroll: true });
}

function status(lesson: Lesson): string {
  if (isComplete(progress, lesson.id)) return "Abgeschlossen";
  if (
    progress.quizDone.includes(quizKey(lesson.id, 1)) ||
    progress.quizDone.includes(quizKey(lesson.id, 2)) ||
    progress.workshopDone.includes(lesson.id) ||
    progress.labGoals.some((key) => key.startsWith(`${lesson.id}:`)) ||
    levels.some((level) => progress.drafts[writingKey(lesson.id, level)])
  )
    return "Begonnen";
  return "Starten";
}

function renderPath(): string {
  const stats = completion(progress);
  const visible = lessonsFor(progress.track);
  return `<section class="hero"><div><span class="eyebrow">GYMNASIUM · JAHRGANGSSTUFE 13</span><h1>Wie wir Räume <br>verändern</h1><p>Wo bleibt das Geld einer Fernreise? Warum wächst das Umland, während die Kernstadt Menschen verliert? Untersuche mit Karten und Modellen, wie Handel, Energie und Migration unseren Alltag prägen.</p><fieldset class="track-chooser"><legend>Dein Anforderungsniveau</legend>${(["gA", "eA"] as const).map((track) => `<button type="button" class="button ${track === progress.track ? "accent" : "secondary"}" data-track="${track}" aria-pressed="${track === progress.track}">${esc(TRACK_LABELS[track])}</button>`).join("")}</fieldset><button type="button" class="button accent" data-open="${esc(progress.activeLessonId)}">${stats.completed ? "Weiterlernen" : "Loslegen"}</button></div><aside class="hero-note"><div class="geo-hero-map">${worldHeroMap()}</div><p>${visible.length} Lektionen · ${STAGES.length} Lernbereiche · ${visible.filter((lesson) => lesson.lab).length} Modelle</p></aside></section>
  <div class="path-heading"><div><h2>Dein Lernpfad</h2><p>Löse pro Lektion die Werkstatt und beide Schnellchecks. In den Schreibaufgaben kannst du deine Begründung mit einem Beispiel vergleichen.</p></div></div>
  <div class="stages">${STAGES.map((stage) => {
      const lessons = visible.filter((lesson) => lesson.lb === stage.lb);
      const complete = lessons.filter((lesson) =>
        isComplete(progress, lesson.id),
      ).length;
      return `<section class="stage" data-lb="${stage.lb}"><div class="stage-header"><span class="stage-icon" aria-hidden="true">${stageIconSvg(stage.lb, 22)}</span><div><span class="eyebrow">LERNBEREICH ${stage.lb}</span><h3>${esc(stage.shortTitle)}</h3></div><span class="stage-count">${complete} / ${lessons.length}</span></div><ol>${lessons.map((lesson) => `<li><button type="button" class="lesson-link ${isComplete(progress, lesson.id) ? "complete" : ""}" data-open="${lesson.id}"><span class="lesson-dot" aria-hidden="true">${isComplete(progress, lesson.id) ? "✓" : "·"}</span><span><strong>${esc(lesson.title)}</strong>${lesson.tracks.length === 1 ? "<small>Vertiefung eA</small>" : ""}</span><span class="lesson-status">${status(lesson)}</span></button></li>`).join("")}</ol></section>`;
    })
    .join(
      "",
    )}</div><aside class="notice"><strong>Vom Modell zur eigenen Erkundung</strong><p>Nutze die Lektionen, um eine eigene Geländemessung oder Exkursion vorzubereiten. Aktuelle Quellen, Feldarbeit und Präsentationen vertiefst du im Unterricht.</p><a href="${CURRICULUM_URLS[progress.track]}" target="_blank" rel="noopener">Zum offiziellen Lehrplan</a></aside><button type="button" id="reset" class="text-button">Lokalen Fortschritt zurücksetzen</button>`;
}

function renderWorkshop(lesson: Lesson): string {
  const work = lesson.workshop;
  let order = orders.get(lesson.id);
  if (!order) {
    order = initialOrder(work, lesson.id);
    orders.set(lesson.id, order);
  }
  const answer =
    work.kind === "timeline"
      ? order
      : (assignments.get(lesson.id) ?? work.entries.map(() => -1));
  const feedback = workshopFeedback.has(lesson.id);
  return `<section class="panel workshop" aria-labelledby="workshop-heading"><div class="panel-heading"><span class="eyebrow">${stepIconSvg("workshop")} WERKSTATT</span><span class="done-mark">${progress.workshopDone.includes(lesson.id) ? "✓ Einmal gelöst" : ""}</span></div><h2 id="workshop-heading">${esc(work.title)}</h2><p>${esc(work.instruction)}</p>
  ${work.material ? `<div class="document"><span class="small">${esc(work.materialLabel ?? "Darstellungstext für diese Übung")}</span><p>${esc(work.material)}</p></div>` : ""}
  ${work.kind === "timeline" ? `<ol class="timeline">${order.map((entryIndex, position) => `<li><span class="position">${position + 1}</span><span class="event-text">${esc(work.entries[entryIndex].text)}</span><div class="move-buttons"><button type="button" data-move="${position}" data-delta="-1" aria-label="${esc(work.entries[entryIndex].text)} nach oben" ${position === 0 ? "disabled" : ""}>↑</button><button type="button" data-move="${position}" data-delta="1" aria-label="${esc(work.entries[entryIndex].text)} nach unten" ${position === order.length - 1 ? "disabled" : ""}>↓</button></div></li>`).join("")}</ol>` : work.categories.length <= 4 ? `<div class="classification">${order.map((index) => `<div class="entry" role="group" aria-label="${esc(work.entries[index].text)}"><span>${esc(work.entries[index].text)}</span><div class="chip-row">${work.categories.map((category, value) => `<button type="button" class="chip cat-${value}" data-assign="${index}" data-value="${value}" aria-pressed="${answer[index] === value}">${esc(category)}</button>`).join("")}</div></div>`).join("")}</div>` : `<div class="classification">${order.map((index) => `<label><span>${esc(work.entries[index].text)}</span><select data-assign="${index}"><option value="-1">Bitte zuordnen</option>${work.categories.map((category, value) => `<option value="${value}" ${answer[index] === value ? "selected" : ""}>${esc(category)}</option>`).join("")}</select></label>`).join("")}</div>`}
  <button type="button" id="check-workshop" class="button secondary">Zuordnung prüfen</button>
  ${feedback ? renderWorkshopFeedback(work, answer, order) : ""}</section>`;
}

const levels = [1, 2] as const;

function writingStatus(lessonId: string, level: Level): string {
  const done = progress.writingDone.includes(writingKey(lessonId, level));
  return `${done ? "✓" : "○"} Schreibaufgabe Level ${level} ${done ? "eingeschätzt" : "offen"}`;
}

function updateWritingChecklist(): void {
  for (const level of levels) {
    const item = main.querySelector(`[data-writing-status="${level}"]`);
    if (item) item.textContent = writingStatus(progress.activeLessonId, level);
  }
}

function renderWriting(lesson: Lesson): string {
  const key = writingKey(lesson.id, progress.level);
  const task = lesson.tasks[progress.level];
  const draft = progress.drafts[key] ?? "";
  const comparing = comparisons.get(key) === draft;
  const checks = rubricChecks.get(key) ?? [false, false, false];
  return `<section class="panel writing" aria-labelledby="writing-heading"><div class="panel-heading"><span class="eyebrow">${stepIconSvg("writing")} SELBST BEGRÜNDEN</span><span class="done-mark" id="writing-done">${progress.writingDone.includes(key) ? "✓ Selbst eingeschätzt" : ""}</span></div><h2 id="writing-heading">${progress.level === 1 ? "Mit Leitfragen arbeiten" : "Auf einen neuen Fall übertragen"}</h2><p class="task-prompt">${esc(task.prompt)}</p>
  ${progress.level === 1 ? `<details><summary>Leitfragen anzeigen</summary><ul>${task.hints.map((hint) => `<li>${esc(hint)}</li>`).join("")}</ul></details>` : `<p class="small">Formuliere erst deinen eigenen Gedankengang. Die Vergleichsantwort folgt danach.</p>`}
  <label class="answer-label" for="draft">Deine Antwort</label><textarea id="draft" rows="5" maxlength="8000" placeholder="Schreibe zwei bis vier begründete Sätze …">${esc(draft)}</textarea><details class="small writing-privacy"><summary>Wo bleibt mein Text?</summary><p>Dein Text bleibt in deinem Browserprofil. Du vergleichst ihn selbst mit der Beispielantwort. Teilst du dein Benutzerkonto mit anderen? Lösche zum Schluss über „Lokalen Fortschritt zurücksetzen“ deinen Lernstand und deine Texte.</p></details><button type="button" id="compare" class="button secondary" ${canReviewDraft(draft) ? "" : "disabled"}>Mit einer möglichen Antwort vergleichen</button><span class="small" id="draft-note">${canReviewDraft(draft) ? "" : "Schreibe zunächst mindestens 20 Zeichen."}</span>
  ${comparing ? `<div class="model-answer"><h3>Eine mögliche Antwort</h3><p>${esc(task.model)}</p><p>Andere Formulierungen und begründete Urteile sind möglich. Vergleiche deinen Text anhand dieser Kriterien:</p><div class="rubric">${task.criteria.map((criterion, i) => `<label><input type="checkbox" data-rubric="${i}" ${checks[i] ? "checked" : ""}>${esc(criterion)}</label>`).join("")}</div><div class="self-actions"><button type="button" class="button accent" id="accept-writing" ${canAcceptSelfAssessment(draft, checks) ? "" : "disabled"}>Meine Antwort erfüllt die Kriterien</button><button type="button" class="text-button" id="revise-writing">Ich überarbeite noch</button></div><p class="small">Diese Einschätzung gibst du selbst ab. Sie ist keine automatische Prüfung und verändert keine ZAM-Karten.</p></div>` : ""}</section>`;
}

function renderLesson(): string {
  const lesson = findLesson(progress.activeLessonId)!;
  const stage = STAGES.find((entry) => entry.lb === lesson.lb)!;
  const quiz = progress.level === 1 ? lesson.quiz : lesson.transferCheck;
  const key = quizKey(lesson.id, progress.level);
  const options = shuffle([0, 1, 2], `${key}:quiz`);
  const labels = [quiz.answer, ...quiz.wrong];
  const selected = quizSelections.get(key);
  const visible = lessonsFor(progress.track);
  const index = visible.indexOf(lesson);
  return `<article lang="de" data-lb="${lesson.lb}"><div class="lesson-top"><button type="button" class="text-button" data-view="path">← Zum Lernpfad</button><label class="level-select">Arbeitsweise <select id="level"><option value="1" ${progress.level === 1 ? "selected" : ""}>Level 1 · mit Leitfragen</option><option value="2" ${progress.level === 2 ? "selected" : ""}>Level 2 · Transfer</option></select></label></div>
  <header class="lesson-heading"><span class="eyebrow">${stageIconSvg(stage.lb, 15)} LERNBEREICH ${stage.lb} · ${esc(stage.shortTitle)}</span><h1>${esc(lesson.title)}</h1>${lesson.review ? `<p class="review-note">↺ ${esc(lesson.review)}</p>` : ""}</header>
  <div class="lesson-columns"><div class="lesson-content"><section class="panel reading"><span class="eyebrow">${stepIconSvg("understand")} VERSTEHEN</span><p>${esc(lesson.paragraphs[0])}</p>${renderFigure(lesson)}${lesson.paragraphs
    .slice(1)
    .map((paragraph) => `<p>${esc(paragraph)}</p>`)
    .join("")}<div class="document worked-example"><h2>Beispiel</h2><p>${esc(lesson.workedExample)}</p></div><p class="takeaway"><strong>Merke</strong>${esc(lesson.takeaway)}</p></section>
  ${lesson.lab ? renderLab(LABS[lesson.lab], labState(lesson), labDone(lesson)) : ""}
  <section class="panel quiz"><div class="panel-heading"><h2>${stepIconSvg("quiz")} Schnellcheck · Level ${progress.level}</h2><span class="done-mark">${progress.quizDone.includes(key) ? "✓ Einmal richtig" : ""}</span></div><p>${esc(quiz.question)}</p><div class="quiz-options">${options.map((i) => `<button type="button" data-choice="${i}" class="quiz-choice ${selected === i ? "selected" : ""}" aria-pressed="${selected === i}">${esc(labels[i])}</button>`).join("")}</div>${renderQuizFeedback(quiz, selected)}</section>
  ${renderWorkshop(lesson)}${renderWriting(lesson)}</div><aside class="lesson-aside"><section class="aside-card"><h2>Dein Lernschritt</h2><ul class="checklist"><li>${progress.quizDone.includes(quizKey(lesson.id, 1)) ? "✓" : "○"} Schnellcheck Level 1</li><li>${progress.quizDone.includes(quizKey(lesson.id, 2)) ? "✓" : "○"} Schnellcheck Level 2</li><li>${progress.workshopDone.includes(lesson.id) ? "✓" : "○"} Werkstatt gelöst</li>${levels.map((level) => `<li data-writing-status="${level}">${writingStatus(lesson.id, level)}</li>`).join("")}${lesson.lab ? `<li id="aside-lab">${labLine(lesson)}</li>` : ""}</ul><p class="small">Für den Abschluss zählen beide Schnellchecks und die Werkstatt.</p></section><section class="aside-card"><h2>Belege & weiterlernen</h2><ul class="source-list">${lesson.sourceIds
    .map((id) => SOURCES.find((source) => source.id === id)!)
    .map(
      (source) =>
        `<li><a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.label)} ↗</a></li>`,
    )
    .join(
      "",
    )}</ul><p class="small">Die Erklärungen und Übungssätze sind eigens verfasste Darstellungen. Originalquellen sind ausdrücklich gekennzeichnet.</p></section><section class="aside-card"><h2>Damit es bleibt</h2><p class="small">ZAM hält das Wissen mit kurzen Wiederholungen fest. Jede Karte führt hierher zurück.</p><button type="button" class="button secondary" data-zam>In ZAM festigen</button></section></aside></div>
  <nav class="lesson-navigation" aria-label="Lektionen">${index > 0 ? `<button type="button" data-open="${visible[index - 1].id}" class="button secondary">← Vorherige Lektion</button>` : "<span></span>"}${index >= 0 && index < visible.length - 1 ? `<button type="button" data-open="${visible[index + 1].id}" class="button accent">Nächste Lektion →</button>` : `<button type="button" data-view="path" class="button accent">Zum Lernpfad</button>`}</nav></article>`;
}

function renderReference(): string {
  return `<section class="reference"><span class="eyebrow">NACHSCHLAGEN</span><h1>Orientierung behalten</h1><p>Die Merksätze helfen beim Wiederholen. Für Zusammenhänge, Quellenkritik und Urteile öffnest du die jeweilige Lektion.</p>${STAGES.map(
    (stage) =>
      `<section class="panel" data-lb="${stage.lb}"><h2>${stageIconSvg(stage.lb, 18)} ${esc(stage.shortTitle)}</h2><dl>${lessonsFor(progress.track).filter(
        (lesson) => lesson.lb === stage.lb,
      )
        .map(
          (lesson) =>
            `<dt><button type="button" data-open="${lesson.id}" class="text-button">${esc(lesson.title)}</button></dt><dd>${esc(lesson.takeaway)}</dd>`,
        )
        .join("")}</dl></section>`,
  ).join(
    "",
  )}<section class="panel"><h2>Quellenbasis</h2><p>Die Lektionen folgen dem LehrplanPLUS für Geographie 13 am bayerischen Gymnasium. Verlinkte Angebote öffnen erst, wenn du darauf klickst. Die App funktioniert offline. Alle Karten verwenden lokal gespeicherte, gemeinfreie Kartengrundlagen von Natural Earth.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.label)}</a></li>`).join("")}</ul></section><section class="panel"><h2>Für Eltern und Lehrkräfte</h2><p>Lernstand und eigene Texte bleiben im lokalen Browserprofil. Lernende vergleichen ihre Texte selbst mit den Beispielantworten. Wer ein Benutzerkonto mit anderen teilt, kann im Lernpfad über „Lokalen Fortschritt zurücksetzen“ seinen Lernstand und alle Texte dieses Pakets löschen.</p></section></section>`;
}

function render(): void {
  main.innerHTML =
    view === "path"
      ? renderPath()
      : view === "lesson"
        ? renderLesson()
        : renderReference();
  document
    .querySelectorAll<HTMLButtonElement>("header nav [data-view]")
    .forEach((button) => {
      button.setAttribute(
        "aria-current",
        button.dataset.view === view ? "page" : "false",
      );
    });
  main.querySelectorAll<HTMLButtonElement>("[data-open]").forEach((button) => {
    button.addEventListener("click", () => openLesson(button.dataset.open!));
  });
  main.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      switchView(button.dataset.view as typeof view);
    });
  });
  main.querySelectorAll<HTMLButtonElement>("[data-track]").forEach((button) => {
    button.addEventListener("click", () => {
      progress.track = button.dataset.track === "eA" ? "eA" : "gA";
      const available = lessonsFor(progress.track);
      if (!available.some((lesson) => lesson.id === progress.activeLessonId)) {
        progress.activeLessonId = available[0].id;
      }
      switchView("path");
      main.querySelector<HTMLButtonElement>(`[data-track="${progress.track}"]`)?.focus();
      void persist();
    });
  });
  main.querySelector("#reset")?.addEventListener("click", showReset);
  if (view === "lesson") bindLesson(findLesson(progress.activeLessonId)!);
  updateProgressBar();
}

function bindLesson(lesson: Lesson): void {
  const level = progress.level;
  const key = writingKey(lesson.id, level);
  const work = lesson.workshop;
  main.querySelector("#level")?.addEventListener("change", (event) => {
    progress.level = Number((event.target as HTMLSelectElement).value) as Level;
    history.replaceState(
      null,
      "",
      pageUrl(lessonFragment()),
    );
    void persist();
    render();
    main
      .querySelector<HTMLSelectElement>("#level")
      ?.focus({ preventScroll: true });
  });
  main
    .querySelectorAll<HTMLButtonElement>("[data-choice]")
    .forEach((button) => {
      button.addEventListener("click", () => {
        const choice = Number(button.dataset.choice);
        quizSelections.set(quizKey(lesson.id, progress.level), choice);
        if (choice === 0) recordQuizAnswer(progress, lesson.id, true, progress.level);
        void persist();
        render();
        main
          .querySelector<HTMLButtonElement>(`[data-choice="${choice}"]`)
          ?.focus({ preventScroll: true });
      });
    });
  main.querySelectorAll<HTMLButtonElement>("[data-move]").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.move),
        delta = Number(button.dataset.delta) as -1 | 1;
      orders.set(lesson.id, moveEntry(orders.get(lesson.id)!, index, delta));
      workshopFeedback.delete(lesson.id);
      render();
      main
        .querySelector<HTMLButtonElement>(
          `[data-move="${index + delta}"][data-delta="${-delta}"]`,
        )
        ?.focus({ preventScroll: true });
    });
  });
  main
    .querySelectorAll<HTMLButtonElement>("button[data-assign]")
    .forEach((chip) => {
      chip.addEventListener("click", () => {
        const answer = assignments.get(lesson.id) ?? work.entries.map(() => -1);
        const entry = Number(chip.dataset.assign);
        answer[entry] = Number(chip.dataset.value);
        assignments.set(lesson.id, answer);
        workshopFeedback.delete(lesson.id);
        render();
        main
          .querySelector<HTMLButtonElement>(
            `button[data-assign="${entry}"][data-value="${chip.dataset.value}"]`,
          )
          ?.focus({ preventScroll: true });
      });
    });
  main
    .querySelectorAll<HTMLSelectElement>("select[data-assign]")
    .forEach((select) => {
      select.addEventListener("change", () => {
        const answer = assignments.get(lesson.id) ?? work.entries.map(() => -1);
        answer[Number(select.dataset.assign)] = Number(select.value);
        assignments.set(lesson.id, answer);
        workshopFeedback.delete(lesson.id);
        main.querySelector(".workshop .feedback")?.remove();
      });
    });
  main.querySelector("#check-workshop")?.addEventListener("click", () => {
    const answer =
      work.kind === "timeline"
        ? orders.get(lesson.id)!
        : (assignments.get(lesson.id) ?? []);
    if (checkWorkshop(work, answer).every(Boolean))
      recordWorkshopAnswer(progress, lesson.id, true);
    workshopFeedback.add(lesson.id);
    void persist();
    render();
  });
  main.querySelector("#draft")?.addEventListener("input", (event) => {
    const text = (event.target as HTMLTextAreaElement).value;
    updateDraft(progress, lesson.id, level, text);
    rubricChecks.delete(key);
    comparisons.delete(key);
    main.querySelector(".model-answer")?.remove();
    (main.querySelector("#compare") as HTMLButtonElement).disabled =
      !canReviewDraft(text);
    main.querySelector("#draft-note")!.textContent = canReviewDraft(text)
      ? ""
      : "Schreibe zunächst mindestens 20 Zeichen.";
    main.querySelector("#writing-done")!.textContent = "";
    updateWritingChecklist();
    void persist();
  });
  main.querySelector("#compare")?.addEventListener("click", () => {
    if (!canReviewDraft(progress.drafts[key] ?? "")) return;
    comparisons.set(key, progress.drafts[key] ?? "");
    render();
    main.querySelector(".model-answer")?.scrollIntoView({
      block: "nearest",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  });
  main
    .querySelectorAll<HTMLInputElement>("[data-rubric]")
    .forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const checks = rubricChecks.get(key) ?? [false, false, false];
        checks[Number(checkbox.dataset.rubric)] = checkbox.checked;
        rubricChecks.set(key, checks);
        (main.querySelector("#accept-writing") as HTMLButtonElement).disabled =
          !canAcceptSelfAssessment(progress.drafts[key] ?? "", checks);
      });
    });
  main.querySelector("#accept-writing")?.addEventListener("click", () => {
    if (
      !comparisons.has(key) ||
      !canAcceptSelfAssessment(
        progress.drafts[key] ?? "",
        rubricChecks.get(key) ?? [],
      )
    )
      return;
    if (
      !confirmWriting(progress, lesson.id, level, comparisons.get(key) ?? "")
    ) {
      comparisons.delete(key);
      rubricChecks.delete(key);
      render();
      showToast(
        "Der Entwurf wurde geändert. Bitte erneut vergleichen.",
        "info",
      );
      return;
    }
    void persist();
    render();
    showToast("Deine Selbsteinschätzung wurde gespeichert.", "info");
  });
  main.querySelector("#revise-writing")?.addEventListener("click", () => {
    comparisons.delete(key);
    rubricChecks.delete(key);
    invalidateWriting(progress, lesson.id, level);
    void persist();
    render();
    main.querySelector<HTMLTextAreaElement>("#draft")?.focus();
  });
  main.querySelectorAll("[data-zam]").forEach((button) => {
    button.addEventListener("click", showZam);
  });
  if (lesson.lab) bindLab(lesson);
}

function labState(lesson: Lesson): LabState {
  let state = labStates.get(lesson.id);
  if (!state) {
    state = LABS[lesson.lab!].initial();
    labStates.set(lesson.id, state);
  }
  return state;
}

function labDone(lesson: Lesson): boolean[] {
  return [0, 1, 2].map((goal) =>
    progress.labGoals.includes(labGoalKey(lesson.id, goal)),
  );
}

function labLine(lesson: Lesson): string {
  const done = labDone(lesson).filter(Boolean).length;
  return `${done === 3 ? "✓" : "○"} Labor: ${done} / 3 Ziele`;
}

function focusedLabControl(): string | undefined {
  const active = document.activeElement;
  if (!active || !main.querySelector("#lab")?.contains(active)) return undefined;
  const range = active.getAttribute("data-lab-range");
  if (range) return `[data-lab-range="${range}"]`;
  const key = active.getAttribute("data-lab-set");
  return key
    ? `[data-lab-set="${key}"][data-lab-value="${active.getAttribute("data-lab-value")}"]`
    : undefined;
}

function refreshLab(lesson: Lesson): void {
  const section = main.querySelector<HTMLElement>("#lab");
  if (!section) return;
  const focus = focusedLabControl();
  const template = document.createElement("template");
  template.innerHTML = renderLab(LABS[lesson.lab!], labState(lesson), labDone(lesson));
  const fresh = template.content.firstElementChild!;
  section.querySelector(".lab-goals")!.replaceWith(fresh.querySelector(".lab-goals")!);
  section.querySelector(".done-mark")!.replaceWith(fresh.querySelector(".done-mark")!);
  const oldBody = section.querySelector("#lab-body")!;
  const newBody = fresh.querySelector("#lab-body")!;
  const olds = [...oldBody.children];
  const news = [...newBody.children];
  if (olds.length !== news.length) oldBody.replaceWith(newBody);
  else
    news.forEach((node, i) => {
      const old = olds[i];
      const oldInput = old.querySelector<HTMLInputElement>("input[data-lab-range]");
      const newInput = node.querySelector<HTMLInputElement>("input[data-lab-range]");
      if (oldInput && newInput && oldInput.dataset.labRange === newInput.dataset.labRange) {
        old.querySelector("output")!.textContent = node.querySelector("output")!.textContent;
        if (oldInput.value !== newInput.value) oldInput.value = newInput.value;
      } else old.replaceWith(node);
    });
  const aside = main.querySelector("#aside-lab");
  if (aside) aside.textContent = labLine(lesson);
  if (focus) main.querySelector<HTMLElement | SVGElement>(`#lab ${focus}`)?.focus({ preventScroll: true });
}

function changeLab(lesson: Lesson, state: LabState): void {
  const lab = LABS[lesson.lab!];
  labStates.set(lesson.id, state);
  let reached = 0;
  reachedGoals(lab, state).forEach((ok, goal) => {
    if (ok && recordLabGoal(progress, labGoalKey(lesson.id, goal))) reached++;
  });
  refreshLab(lesson);
  if (reached) {
    void persist();
    if (labDone(lesson).every(Boolean)) showToast("Alle drei Laborziele erreicht!", "success");
  }
}

function bindLab(lesson: Lesson): void {
  const section = main.querySelector<HTMLElement>("#lab");
  if (!section) return;
  section.addEventListener("input", (event) => {
    const input = (event.target as Element).closest<HTMLInputElement>("input[data-lab-range]");
    if (input)
      changeLab(lesson, { ...labState(lesson), [input.dataset.labRange!]: Number(input.value) });
  });
  section.addEventListener("click", (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>("button[data-lab-set]");
    if (button)
      changeLab(lesson, { ...labState(lesson), [button.dataset.labSet!]: button.dataset.labValue! });
  });
}

function dialog(title: string, body: string): HTMLDialogElement {
  document.querySelector("dialog")?.remove();
  const element = document.createElement("dialog");
  element.innerHTML = `<div class="dialog-heading"><h2>${esc(title)}</h2><button type="button" class="icon-button" data-close aria-label="Schließen">×</button></div>${body}`;
  document.body.append(element);
  element.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => element.close());
  });
  element.addEventListener("close", () => element.remove(), { once: true });
  element.showModal();
  return element;
}

function showZam(): void {
  const request = zamEnrolRequest();
  const element = dialog(
    "Geographie 13 mit ZAM behalten",
    `<p>Hier erarbeitest du Zusammenhänge. ZAM erinnert dich später mit kurzen Fragen daran. Jede Karte führt zur passenden Lektion zurück. Die Zelle enthält ${CARD_COUNT} Karten zu den ${LESSONS.length} Lektionen.</p><p>Die Karten bekommst du über den Academy-Katalog in ZAM Desktop. Suche unter „Aus der ZAM Academy“ nach „Geographie 13 Gymnasium (ZAM Academy)“.</p><p>Du kannst deinem Agenten auch sagen:</p><div class="request"><code>${esc(request)}</code><button type="button" class="button secondary" id="copy">Kopieren</button></div><p class="small" id="copy-status" role="status">Dein App-Fortschritt und deine Texte werden dabei nicht übertragen.</p><button type="button" class="button accent" data-close>Weiterlernen</button>`,
  );
  element.querySelector("#copy")!.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(request);
      element.querySelector("#copy-status")!.textContent = "Kopiert.";
    } catch {
      element.querySelector("#copy-status")!.textContent =
        "Bitte markiere und kopiere den Satz selbst.";
    }
  });
}

function showReset(): void {
  const element = dialog(
    "Fortschritt zurücksetzen?",
    `<p>Die Schnellchecks, Werkstattabschlüsse, Selbsteinschätzungen und eigenen Texte dieser App werden gelöscht. Das lässt sich nicht rückgängig machen.</p><div class="self-actions"><button type="button" class="button secondary" data-close>Abbrechen</button><button type="button" class="button danger" id="confirm-reset">Zurücksetzen</button></div>`,
  );
  element.querySelector("#confirm-reset")!.addEventListener("click", () => {
    progress = freshProgress();
    orders.clear();
    assignments.clear();
    workshopFeedback.clear();
    quizSelections.clear();
    comparisons.clear();
    rubricChecks.clear();
    labStates.clear();
    history.replaceState(null, "", pageUrl());
    void persist();
    render();
    element.close();
  });
}

function applyDeepLink(): void {
  const link = parseTrainingDeepLink(location.hash, location.search);
  if (link.level) progress.level = link.level;
  if (link.track) progress.track = link.track;
  if (!lessonsFor(progress.track).some((lesson) => lesson.id === progress.activeLessonId)) {
    progress.activeLessonId = lessonsFor(progress.track)[0].id;
  }
  if (link.lessonId) {
    const lesson = findLesson(link.lessonId);
    if (lesson) {
      if (!lesson.tracks.includes(progress.track)) progress.track = lesson.tracks[0];
      progress.activeLessonId = lesson.id;
      view = "lesson";
    } else {
      view = "path";
      showToast(
        "Diese Lektion ist nicht vorhanden. Wähle eine Lektion aus dem Lernpfad.",
        "warning",
      );
    }
  } else
    view =
      new URLSearchParams(location.hash.slice(1)).get("view") === "reference"
        ? "reference"
        : "path";
  void persist();
  render();
}

document
  .querySelectorAll<HTMLButtonElement>(".header [data-view]")
  .forEach((button) => {
    button.addEventListener("click", () => {
      switchView(button.dataset.view as typeof view);
    });
  });
document.getElementById("home")!.addEventListener("click", (event) => {
  event.preventDefault();
  switchView("path");
});
document.getElementById("zam")!.addEventListener("click", showZam);
document.getElementById("theme")!.addEventListener("click", () => {
  const current =
    document.documentElement.dataset.theme ??
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const theme = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("geo_gym13_theme", theme);
  } catch {
    /* The current page still changes theme. */
  }
});
window.addEventListener("hashchange", applyDeepLink);
applyDeepLink();
