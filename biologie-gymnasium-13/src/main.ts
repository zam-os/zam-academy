import type { LabKind } from "./labs";
import {
  CURRICULUM_URLS,
  findLesson,
  LESSONS,
  lessonsFor,
  SOURCES,
  STAGES,
  TRACK_LABELS,
  TRACK_LONG_LABELS,
} from "./curriculum";
import { renderQuizFeedback, renderWorkshopFeedback } from "./feedback";
import {
  bindFigures,
  gesamtUebersicht,
  heroPanorama,
  renderFigure,
  stageIcon,
} from "./figures";
import { fmtDe } from "./labs/core";
import { freshLab, type LabState, mountLab, renderLab } from "./labs/index";
import type { Lesson, Level } from "./model/types";
import {
  completion,
  confirmWriting,
  invalidateWriting,
  recordQuizAnswer,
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
import { parseTrainingDeepLink, ZAM_CARD_COUNT, zamEnrolRequest } from "./zam/zam-link";

let progress = loadProgress();
let view: "path" | "lesson" | "reference" = "path";
const main = document.querySelector<HTMLElement>("#main")!;
const orders = new Map<string, number[]>();
const assignments = new Map<string, number[]>();
const workshopFeedback = new Set<string>();
const quizSelections = new Map<string, number>();
const comparisons = new Map<string, string>();
const rubricChecks = new Map<string, boolean[]>();
const figureSelections = new Map<string, number>();
const labStates = new Map<string, LabState>();
const labStateFor = (id: string, kind: LabKind): LabState => {
  let state = labStates.get(id);
  if (!state) {
    state = freshLab(kind);
    labStates.set(id, state);
  }
  return state;
};
let storageWarningShown = false;

function pageUrl(fragment = ""): string {
  const params = new URLSearchParams(location.search);
  params.delete("lesson");
  params.delete("level");
  const search = params.toString();
  return `${location.pathname}${search ? `?${search}` : ""}${fragment}`;
}

function switchView(next: typeof view): void {
  view = next;
  const fragment =
    next === "lesson"
      ? `#lesson=${progress.activeLessonId}&level=${progress.level}`
      : next === "reference"
        ? "#view=reference"
        : "";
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
      showToast("Fortschritt kann gerade nur für diese Sitzung behalten werden.", "warning");
    storageWarningShown = true;
  }
  // The asynchronous merge may have adopted another tab's newer draft.
  if (view === "path") render();
  const draft = main.querySelector<HTMLTextAreaElement>("#draft");
  if (view === "lesson" && draft) {
    const key = writingKey(progress.activeLessonId, progress.level);
    const current = progress.drafts[key] ?? "";
    if (draft.value !== current) {
      draft.value = current;
      comparisons.delete(key);
      rubricChecks.delete(key);
      main.querySelector(".model-answer")?.remove();
      (main.querySelector("#compare") as HTMLButtonElement).disabled = !canReviewDraft(current);
      main.querySelector("#draft-note")!.textContent =
        "Der Entwurf wurde in einem anderen Tab geändert. Bitte erneut vergleichen.";
    }
    main.querySelector("#writing-done")!.textContent = progress.writingDone.includes(key)
      ? "✓ Selbst eingeschätzt"
      : "";
    main.querySelector("#aside-writing")!.textContent = progress.writingDone.includes(
      writingKey(progress.activeLessonId, 1),
    )
      ? "✓ Level 1 selbst eingeschätzt"
      : "○ Level 1 selbst eingeschätzt";
  }
  const stats = completion(progress);
  document.getElementById("progress-label")!.textContent =
    `${stats.completed} / ${stats.total} Lektionen · ${TRACK_LABELS[progress.track]}`;
  (document.getElementById("progress") as HTMLProgressElement).value = stats.percent;
}

function openLesson(id: string): void {
  const lesson = findLesson(id);
  if (!lesson) return;
  progress.activeLessonId = id;
  view = "lesson";
  history.pushState(null, "", `#lesson=${encodeURIComponent(id)}`);
  void persist();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  main.focus({ preventScroll: true });
}

function status(lesson: Lesson): string {
  if (isComplete(progress, lesson.id)) return "Abgeschlossen";
  if (
    progress.quizDone.includes(lesson.id) ||
    progress.workshopDone.includes(lesson.id) ||
    progress.drafts[writingKey(lesson.id, 1)]
  )
    return "Begonnen";
  return "Starten";
}

const trackChips = (lesson: Lesson): string =>
  lesson.tracks.map((track) => `<span class="track-chip track-${track}">${TRACK_LABELS[track]}</span>`).join("");

function lessonLink(lesson: Lesson): string {
  const done = isComplete(progress, lesson.id);
  return `<li><button type="button" class="lesson-link ${done ? "complete" : ""}" data-open="${lesson.id}"><span class="lesson-dot" aria-hidden="true">${done ? "✓" : "·"}</span><span><strong>${esc(lesson.title)}</strong><small>${esc(lesson.period)} ${trackChips(lesson)}</small></span><span class="lesson-status">${status(lesson)}</span></button></li>`;
}

function renderPath(): string {
  const stats = completion(progress);
  const track = progress.track;
  const visible = lessonsFor(track);
  return `<section class="hero"><div class="hero-copy"><p class="eyebrow">GYMNASIUM BAYERN · JAHRGANGSSTUFE 13</p><h1>Biologie 13</h1><p class="hero-deck">Neuronale Informationsverarbeitung, Stoffwechselphysiologie, Ökologie und Biodiversität für das grundlegende und das erhöhte Anforderungsniveau</p><p>Verfolge einen Nervenimpuls, untersuche den Einfluss von Licht auf die Photosynthese und finde heraus, wie viele Tiere in einem Gebiet leben.</p><button type="button" class="button accent" data-open="${esc(progress.activeLessonId)}">${stats.completed ? "Weiterlernen" : "Loslegen"} <span aria-hidden="true">→</span></button></div><figure class="hero-art">${heroPanorama()}<figcaption>${visible.length} Lektionen im ${TRACK_LABELS[track]} · ${new Set(visible.filter((lesson) => lesson.lab).map((lesson) => lesson.lab)).size} interaktive Modelle</figcaption></figure></section>
  <div class="path-heading"><div><h2>Dein Lernpfad</h2><p>Wähle dein Anforderungsniveau und eine Lektion. Mit dem Schnellcheck, der Werkstatt und einer eigenen Begründung schließt du sie ab.</p></div><label class="track-select">Anforderungsniveau <select id="track"><option value="gA" ${track === "gA" ? "selected" : ""}>${esc(TRACK_LONG_LABELS.gA)}</option><option value="eA" ${track === "eA" ? "selected" : ""}>${esc(TRACK_LONG_LABELS.eA)}</option></select></label></div>
  <div class="stages">${STAGES.map((stage) => {
    const lessons = visible.filter((lesson) => lesson.lb === stage.lb);
    const extra = track === "gA" ? LESSONS.filter((lesson) => lesson.lb === stage.lb && !lesson.tracks.includes("gA")) : [];
    const complete = lessons.filter((lesson) => isComplete(progress, lesson.id)).length;
    return `<section class="stage" data-lb="${stage.lb}"><div class="stage-header"><span class="stage-icon" aria-hidden="true">${stageIcon(stage.lb)}</span><div><span class="eyebrow">${esc(stage.code)}</span><h3>${esc(stage.shortTitle)}</h3></div><span class="stage-count">${complete} / ${lessons.length}</span></div><ol>${lessons.map(lessonLink).join("")}</ol>${extra.length ? `<details class="ea-extra"><summary>${extra.length} Vertiefungen im erhöhten Anforderungsniveau (eA)</summary><p class="small">Diese Lektionen gehören nur zum eA; du kannst sie trotzdem öffnen. Sie zählen nicht zum gA-Fortschritt.</p><ol>${extra.map(lessonLink).join("")}</ol></details>` : ""}</section>`;
  }).join(
    "",
  )}</div><aside class="notice"><strong>Forschen im Unterricht</strong><p>Mit Modellen und Beispieldaten planst du Untersuchungen und wertest Befunde aus. Chromatographie, Enzymversuche und Freilandmessungen führst du im Unterricht mit der Lehrkraft durch.</p><a href="${CURRICULUM_URLS[track]}" target="_blank" rel="noopener">Zum offiziellen Lehrplan (${TRACK_LABELS[track]})</a></aside><button type="button" id="reset" class="text-button">Lokalen Fortschritt zurücksetzen</button>`;
}

function renderWorkshop(lesson: Lesson): string {
  const work = lesson.workshop;
  let order = orders.get(lesson.id);
  if (!order) {
    order = initialOrder(work, lesson.id);
    orders.set(lesson.id, order);
  }
  const answer =
    work.kind === "timeline" ? order : (assignments.get(lesson.id) ?? work.entries.map(() => -1));
  const feedback = workshopFeedback.has(lesson.id);
  return `<section class="panel workshop" aria-labelledby="workshop-heading"><div class="panel-heading"><span class="eyebrow">02 · WERKSTATT</span><span class="done-mark">${progress.workshopDone.includes(lesson.id) ? "✓ Einmal gelöst" : ""}</span></div><h2 id="workshop-heading">${esc(work.title)}</h2><p>${esc(work.instruction)}</p>
  ${work.material ? `<div class="document"><span class="small">${esc(work.materialLabel ?? "Darstellungstext für diese Übung")}</span><p>${esc(work.material)}</p></div>` : ""}
  ${work.dataTable ? `<div class="document"><table class="data-table"><caption>${esc(work.dataTable.title)}</caption><thead><tr><th scope="col">Messung</th><th scope="col">${esc(work.dataTable.unit)}</th></tr></thead><tbody>${work.dataTable.rows.map((row) => `<tr><th scope="row">${esc(row.label)}</th><td>${esc(fmtDe(row.value))}</td></tr>`).join("")}</tbody></table><p class="small">${esc(work.dataTable.note)}</p></div>` : ""}
  ${work.kind === "timeline" ? `<ol class="timeline">${order.map((entryIndex, position) => `<li><span class="position">${position + 1}</span><span class="event-text">${esc(work.entries[entryIndex].text)}</span><div class="move-buttons"><button type="button" data-move="${position}" data-delta="-1" aria-label="${esc(work.entries[entryIndex].text)} nach oben" ${position === 0 ? "disabled" : ""}>↑</button><button type="button" data-move="${position}" data-delta="1" aria-label="${esc(work.entries[entryIndex].text)} nach unten" ${position === order.length - 1 ? "disabled" : ""}>↓</button></div></li>`).join("")}</ol>` : work.categories.length <= 4 ? `<div class="classification">${work.entries.map((entry, index) => `<div class="entry" role="group" aria-label="${esc(entry.text)}"><span>${esc(entry.text)}</span><div class="chip-row">${work.categories.map((category, value) => `<button type="button" class="chip cat-${value}" data-assign="${index}" data-value="${value}" aria-pressed="${answer[index] === value}">${esc(category)}</button>`).join("")}</div></div>`).join("")}</div>` : `<div class="classification">${work.entries.map((entry, index) => `<label><span>${esc(entry.text)}</span><select data-assign="${index}"><option value="-1">Bitte zuordnen</option>${work.categories.map((category, value) => `<option value="${value}" ${answer[index] === value ? "selected" : ""}>${esc(category)}</option>`).join("")}</select></label>`).join("")}</div>`}
  <button type="button" id="check-workshop" class="button secondary">Zuordnung prüfen</button>
  ${feedback ? renderWorkshopFeedback(work, answer) : ""}</section>`;
}

function renderWriting(lesson: Lesson): string {
  const key = writingKey(lesson.id, progress.level);
  const task = lesson.tasks[progress.level];
  const draft = progress.drafts[key] ?? "";
  const comparing = comparisons.get(key) === draft;
  const checks = rubricChecks.get(key) ?? [false, false, false];
  return `<section class="panel writing" aria-labelledby="writing-heading"><div class="panel-heading"><span class="eyebrow">03 · SELBST BEGRÜNDEN</span><span class="done-mark" id="writing-done">${progress.writingDone.includes(key) ? "✓ Selbst eingeschätzt" : ""}</span></div><h2 id="writing-heading">${progress.level === 1 ? "Mit Leitfragen arbeiten" : "Auf einen neuen Fall übertragen"}</h2><p class="task-prompt">${esc(task.prompt)}</p>
  ${progress.level === 1 ? `<details><summary>Leitfragen anzeigen</summary><ul>${task.hints.map((hint) => `<li>${esc(hint)}</li>`).join("")}</ul></details>` : `<p class="small">Formuliere erst deinen eigenen Gedankengang. Die Vergleichsantwort folgt danach.</p>`}
  <label class="answer-label" for="draft">Deine Antwort</label><textarea id="draft" rows="5" maxlength="8000" placeholder="Schreibe zwei bis vier begründete Sätze …">${esc(draft)}</textarea><details class="draft-privacy"><summary>Wo bleibt mein Text?</summary><p>Dein Text bleibt in diesem Browser. Teilst du dein Benutzerkonto mit anderen? Lösche am Ende im Lernpfad den Fortschritt, damit auch deine Texte entfernt werden.</p></details><button type="button" id="compare" class="button secondary" ${canReviewDraft(draft) ? "" : "disabled"}>Mit einer möglichen Antwort vergleichen</button><span class="small" id="draft-note">${canReviewDraft(draft) ? "" : "Schreibe zunächst mindestens 20 Zeichen."}</span>
  ${comparing ? `<div class="model-answer"><h3>Eine mögliche Antwort</h3><p>${esc(task.model)}</p><p>Andere Formulierungen und begründete Urteile sind möglich. Vergleiche deinen Text anhand dieser Kriterien:</p><div class="rubric">${task.criteria.map((criterion, i) => `<label><input type="checkbox" data-rubric="${i}" ${checks[i] ? "checked" : ""}>${esc(criterion)}</label>`).join("")}</div><div class="self-actions"><button type="button" class="button accent" id="accept-writing" ${canAcceptSelfAssessment(draft, checks) ? "" : "disabled"}>Meine Antwort erfüllt die Kriterien</button><button type="button" class="text-button" id="revise-writing">Ich überarbeite noch</button></div><p class="small">Diese Einschätzung gibst du selbst ab. Sie ist keine automatische Prüfung und verändert keine ZAM-Karten.</p></div>` : ""}</section>`;
}

function renderLesson(): string {
  const lesson = findLesson(progress.activeLessonId)!;
  const stage = STAGES.find((entry) => entry.lb === lesson.lb)!;
  const options = shuffle([0, 1, 2], `${lesson.id}:quiz`);
  const labels = [lesson.quiz.answer, ...lesson.quiz.wrong];
  const selected = quizSelections.get(lesson.id);
  const visible = lesson.tracks.includes(progress.track) ? lessonsFor(progress.track) : LESSONS;
  const index = visible.indexOf(lesson);
  return `<article lang="de" data-lb="${lesson.lb}"><div class="lesson-top"><button type="button" class="text-button" data-view="path">← Zum Lernpfad</button><label class="level-select">Arbeitsweise <select id="level"><option value="1" ${progress.level === 1 ? "selected" : ""}>Level 1 · mit Leitfragen</option><option value="2" ${progress.level === 2 ? "selected" : ""}>Level 2 · Transfer</option></select></label></div>
  <header class="lesson-heading"><span class="eyebrow"><span class="stage-inline-icon" aria-hidden="true">${stageIcon(stage.lb)}</span> ${esc(stage.code)} · ${esc(stage.shortTitle)}</span><h1>${esc(lesson.title)}</h1><p class="lehrplan-tag">${trackChips(lesson)} <span>${esc(lesson.period)}</span></p>${lesson.tracks.includes(progress.track) ? "" : `<p class="review-note">Diese Lektion gehört nur zum erhöhten Anforderungsniveau (eA).</p>`}<p class="intro">${esc(lesson.intro)}</p>${lesson.review ? `<p class="review-note">↺ ${esc(lesson.review)}</p>` : ""}</header>
  <div class="lesson-columns"><div class="lesson-content"><section class="panel reading"><span class="eyebrow">01 · VERSTEHEN</span><p>${esc(lesson.paragraphs[0])}</p>${lesson.lab ? renderLab(lesson.lab, labStateFor(lesson.id, lesson.lab)) : ""}${lesson.paragraphs
    .slice(1)
    .map((paragraph) => `<p>${esc(paragraph)}</p>`)
    .join(
      "",
    )}${lesson.figures.map((id) => renderFigure(id, figureSelections.get(id) ?? 0)).join("")}<p class="worked-example"><strong>Beispiel</strong> ${esc(lesson.example)}</p><p class="takeaway"><strong>Merke</strong>${esc(lesson.takeaway)}</p></section>
  <section class="panel quiz"><div class="panel-heading"><h2>Schnellcheck</h2><span class="done-mark">${progress.quizDone.includes(lesson.id) ? "✓ Einmal richtig" : ""}</span></div><p>${esc(lesson.quiz.question)}</p><div class="quiz-options">${options.map((i) => `<button type="button" data-choice="${i}" class="quiz-choice ${selected === i ? "selected" : ""}" aria-pressed="${selected === i}">${esc(labels[i])}</button>`).join("")}</div>${renderQuizFeedback(lesson.quiz, selected)}</section>
  ${renderWorkshop(lesson)}${renderWriting(lesson)}</div><aside class="lesson-aside"><section class="aside-card"><h2>Dein Lernschritt</h2><ul class="checklist"><li>${progress.quizDone.includes(lesson.id) ? "✓" : "○"} Schnellcheck</li><li>${progress.workshopDone.includes(lesson.id) ? "✓" : "○"} Werkstatt gelöst</li><li id="aside-writing">${progress.writingDone.includes(writingKey(lesson.id, 1)) ? "✓" : "○"} Level 1 selbst eingeschätzt</li></ul><p class="small">Level 2 ist eine zusätzliche Vertiefung. Die Kernfortschritte zählen Level 1.</p></section><section class="aside-card"><h2>Belege & weiterlernen</h2><ul class="source-list">${lesson.sourceIds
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
  return `<section class="reference"><span class="eyebrow">NACHSCHLAGEN</span><h1>Orientierung behalten</h1><p>Die Merksätze helfen beim Wiederholen. Für Modelle, Übersichten und Aufgaben öffnest du die jeweilige Lektion.</p><figure class="lesson-figure"><div class="diagram-scroll" tabindex="0" role="region" aria-label="Übersicht der Lernbereiche">${gesamtUebersicht()}</div></figure>${STAGES.map(
    (stage) =>
      `<section class="panel" data-lb="${stage.lb}"><h2><span class="stage-inline-icon" aria-hidden="true">${stageIcon(stage.lb)}</span>${esc(stage.shortTitle)}</h2><dl>${LESSONS.filter(
        (lesson) => lesson.lb === stage.lb,
      )
        .map(
          (lesson) =>
            `<dt><button type="button" data-open="${lesson.id}" class="text-button">${esc(lesson.title)}</button></dt><dd>${esc(lesson.takeaway)}</dd>`,
        )
        .join("")}</dl></section>`,
  ).join(
    "",
  )}<section class="panel"><h2>Quellenbasis</h2><p>Lehrplanabgleich und Quellenprüfung: 12. Dezember 2026. Verlinkte Angebote öffnen erst, wenn du darauf klickst. Die App selbst benötigt keine externe Verbindung; alle Grafiken und Modelle sind in der App gespeichert.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.label)}</a></li>`).join("")}</ul></section></section>`;
}

function render(): void {
  main.innerHTML =
    view === "path" ? renderPath() : view === "lesson" ? renderLesson() : renderReference();
  document.querySelectorAll<HTMLButtonElement>("header nav [data-view]").forEach((button) => {
    button.setAttribute("aria-current", button.dataset.view === view ? "page" : "false");
  });
  main.querySelectorAll<HTMLButtonElement>("[data-open]").forEach((button) => {
    button.addEventListener("click", () => openLesson(button.dataset.open!));
  });
  main.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      switchView(button.dataset.view as typeof view);
    });
  });
  main.querySelector("#reset")?.addEventListener("click", showReset);
  main.querySelector("#track")?.addEventListener("change", (event) => {
    progress.track = (event.target as HTMLSelectElement).value === "gA" ? "gA" : "eA";
    void persist();
    render();
    main.querySelector<HTMLSelectElement>("#track")?.focus({ preventScroll: true });
  });
  if (view === "lesson") bindLesson(findLesson(progress.activeLessonId)!);
}

function bindLesson(lesson: Lesson): void {
  const labHost = main.querySelector<HTMLElement>("[data-lab]");
  if (lesson.lab && labHost) mountLab(labHost, lesson.lab, labStateFor(lesson.id, lesson.lab));
  bindFigures(main, figureSelections);
  const level = progress.level;
  const key = writingKey(lesson.id, level);
  const work = lesson.workshop;
  main.querySelector("#level")?.addEventListener("change", (event) => {
    progress.level = Number((event.target as HTMLSelectElement).value) as Level;
    history.replaceState(null, "", pageUrl(`#lesson=${lesson.id}&level=${progress.level}`));
    void persist();
    render();
    main.querySelector<HTMLSelectElement>("#level")?.focus({ preventScroll: true });
  });
  main.querySelectorAll<HTMLButtonElement>("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const choice = Number(button.dataset.choice);
      quizSelections.set(lesson.id, choice);
      if (choice === 0) recordQuizAnswer(progress, lesson.id, true);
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
        .querySelector<HTMLButtonElement>(`[data-move="${index + delta}"][data-delta="${-delta}"]`)
        ?.focus({ preventScroll: true });
    });
  });
  main.querySelectorAll<HTMLButtonElement>("button[data-assign]").forEach((chip) => {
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
  main.querySelectorAll<HTMLSelectElement>("select[data-assign]").forEach((select) => {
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
      work.kind === "timeline" ? orders.get(lesson.id)! : (assignments.get(lesson.id) ?? []);
    if (checkWorkshop(work, answer).every(Boolean)) recordWorkshopAnswer(progress, lesson.id, true);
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
    (main.querySelector("#compare") as HTMLButtonElement).disabled = !canReviewDraft(text);
    main.querySelector("#draft-note")!.textContent = canReviewDraft(text)
      ? ""
      : "Schreibe zunächst mindestens 20 Zeichen.";
    main.querySelector("#writing-done")!.textContent = "";
    if (progress.level === 1)
      main.querySelector("#aside-writing")!.textContent = "○ Level 1 selbst eingeschätzt";
    void persist();
  });
  main.querySelector("#compare")?.addEventListener("click", () => {
    if (!canReviewDraft(progress.drafts[key] ?? "")) return;
    comparisons.set(key, progress.drafts[key] ?? "");
    render();
    main.querySelector(".model-answer")?.scrollIntoView({
      block: "nearest",
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  });
  main.querySelectorAll<HTMLInputElement>("[data-rubric]").forEach((checkbox) => {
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
      !canAcceptSelfAssessment(progress.drafts[key] ?? "", rubricChecks.get(key) ?? [])
    )
      return;
    if (!confirmWriting(progress, lesson.id, level, comparisons.get(key) ?? "")) {
      comparisons.delete(key);
      rubricChecks.delete(key);
      render();
      showToast("Der Entwurf wurde geändert. Bitte erneut vergleichen.", "info");
      return;
    }
    void persist();
    render();
    showToast(
      isComplete(progress, lesson.id)
        ? "Lektion abgeschlossen. Du kannst weiterlernen oder Level 2 vertiefen."
        : "Deine Selbsteinschätzung wurde gespeichert.",
      "info",
    );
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
    "Biologie 13 mit ZAM behalten",
    `<p>Hier erarbeitest du Zusammenhänge. ZAM erinnert dich später mit kurzen Fragen daran. Jede Karte führt zur passenden Lektion zurück. Die Zelle enthält ${ZAM_CARD_COUNT} Karten, drei je Lektion; die Karten der eA-Vertiefungen gehören zum erhöhten Anforderungsniveau.</p><p>Die Karten bekommst du über den Academy-Katalog in ZAM Desktop. Suche unter „Aus der ZAM Academy“ nach „Biologie 13 Gymnasium (ZAM Academy)“. Ist das Paket noch nicht gelistet, kannst du bis zur Veröffentlichung hier weiterlernen.</p><p>Du kannst deinem Agenten auch sagen:</p><div class="request"><code>${esc(request)}</code><button type="button" class="button secondary" id="copy">Kopieren</button></div><p class="small" id="copy-status" role="status">Dein App-Fortschritt und deine Texte werden dabei nicht übertragen.</p><button type="button" class="button accent" data-close>Weiterlernen</button>`,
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
    figureSelections.clear();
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
  if (link.lessonId) {
    const lesson = findLesson(link.lessonId);
    if (lesson) {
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

document.querySelectorAll<HTMLButtonElement>(".header [data-view]").forEach((button) => {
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
    localStorage.setItem("biologie_gy13_theme", theme);
  } catch {
    /* The current page still changes theme. */
  }
});
window.addEventListener("hashchange", applyDeepLink);
applyDeepLink();
