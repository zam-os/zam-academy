import cell from "../cell.json";
import { CURRICULUM_URLS, findLesson, lessonsForTrack, LESSONS, SOURCES, STAGES } from "./curriculum";
import type { Lesson, Level } from "./model/types";
import { sourceUrl } from "./curriculum/sources";
import { GLOSSARY } from "./curriculum/glossary";
import {
  completion,
  freshProgress,
  isComplete,
  loadProgress,
  saveProgress,
  writingKey,
} from "./storage/progress";
import { bindVisuals, renderCity, renderCouncil, renderVisual } from "./visuals";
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
import { parseTrainingDeepLink, ZAM_CELL_TITLE, zamEnrolRequest } from "./zam/zam-link";

let progress = loadProgress();
let view: "path" | "lesson" | "reference" = "path";
const main = document.querySelector<HTMLElement>("#main")!;
const orders = new Map<string, number[]>();
const assignments = new Map<string, number[]>();
const workshopFeedback = new Set<string>();
const quizSelections = new Map<string, number>();
const comparisons = new Set<string>();
const rubricChecks = new Map<string, boolean[]>();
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

function persist(): void {
  if (!saveProgress(progress)) {
    document.getElementById("storage-note")!.textContent =
      "Speichern ist in diesem Browser gerade nicht möglich. Dein Fortschritt bleibt nur bis zum Schließen der Seite erhalten.";
    if (!storageWarningShown)
      showToast("Fortschritt kann gerade nur für diese Sitzung behalten werden.", "warning");
    storageWarningShown = true;
  }
  const stats = completion(progress);
  document.getElementById("progress-label")!.textContent =
    `${stats.completed} / ${stats.total} Kernlektionen`;
  (document.getElementById("progress") as HTMLProgressElement).value = stats.percent;
}

function openLesson(id: string): void {
  const lesson = findLesson(id);
  if (!lesson) return;
  if (lesson.advanced) progress.track = "eA";
  progress.activeLessonId = id;
  view = "lesson";
  history.pushState(null, "", pageUrl(`#lesson=${encodeURIComponent(id)}&level=${progress.level}`));
  persist();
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

function renderPath(): string {
  const stats = completion(progress);
  const visible = lessonsForTrack(progress.track);
  const stages = STAGES.filter((stage) => stage.hours[progress.track] !== undefined);
  const next = visible.find((lesson) => lesson.id === progress.activeLessonId && !isComplete(progress, lesson.id))
    ?? visible.find((lesson) => !isComplete(progress, lesson.id)) ?? visible[0];
  return `<section class="hero"><div class="hero-copy"><h1>Wer entscheidet?</h1><p>Vergleiche, wer in Athen, im Reich und heute eine Stimme hat. Untersuche an Verträgen und Abstimmungen, wie Staaten um Einfluss ringen und Wege zum Frieden suchen.</p><fieldset class="track-switch"><legend>Anforderungsniveau</legend><div>${(["gA", "eA"] as const).map((track) => `<button type="button" class="button secondary" data-track="${track}" aria-pressed="${track === progress.track}">${track === "gA" ? "Grundlegend (gA)" : "Erhöht (eA)"}</button>`).join("")}</div></fieldset><div class="hero-actions"><button type="button" class="button accent" data-open="${next.id}">${stats.completed ? "Weiterlernen" : "Loslegen"}</button><button type="button" class="button secondary" data-view="reference">Begriffe nachschlagen</button></div></div><div class="hero-visual">${renderCouncil("lernweg")}</div></section>
  <div class="path-heading"><h2>Dein Lernpfad</h2><p>${stats.total} Lektionen</p></div>
  <div class="stages">${stages.map((stage) => {
    const lessons = visible.filter((lesson) => lesson.lb === stage.lb);
    const complete = lessons.filter((lesson) => isComplete(progress, lesson.id)).length;
    return `<section class="stage" data-lb="${stage.lb}"><div class="stage-header"><span class="stage-icon" aria-hidden="true">${stage.icon}</span><div><span class="stage-kicker">G13 ${stage.lb} · ca. ${stage.hours[progress.track]} Stunden im Lehrplan</span><h3>${esc(stage.shortTitle)}</h3></div><span class="stage-count">${complete} / ${lessons.length}</span></div><div class="stage-progress" role="progressbar" aria-label="${esc(stage.shortTitle)} abgeschlossen" aria-valuemin="0" aria-valuemax="${lessons.length}" aria-valuenow="${complete}"><span style="--progress:${complete / lessons.length}"></span></div><ol>${lessons.map((lesson) => `<li><button type="button" class="lesson-link ${isComplete(progress, lesson.id) ? "complete" : ""}" data-open="${lesson.id}"><span class="lesson-dot" aria-hidden="true">${isComplete(progress, lesson.id) ? "✓" : "·"}</span><span><strong>${esc(lesson.title)}</strong><small>${esc(lesson.period)}${lesson.advanced ? " · eA" : ""}</small></span><span class="lesson-status">${status(lesson)}</span></button></li>`).join("")}</ol></section>`;
  }).join("")}</div><aside class="notice"><strong>Quellen im Unterricht vertiefen</strong><p>Vergleiche bei längeren Quellen den gesamten Kontext und besprecht eure begründeten Urteile. Die Werkstätten führen mit ausgewählten Belegen und Aufgaben in diese Arbeit ein.</p><a href="${CURRICULUM_URLS[progress.track]}" target="_blank" rel="noopener">Zum offiziellen Lehrplan (${progress.track})</a></aside><button type="button" id="reset" class="text-button">Lokalen Fortschritt zurücksetzen</button>`;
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
  const results = checkWorkshop(work, answer);
  return `<section class="panel workshop" aria-labelledby="workshop-heading"><div class="panel-heading"><span class="eyebrow">Werkstatt</span><span class="done-mark">${progress.workshopDone.includes(lesson.id) ? "✓ Einmal gelöst" : ""}</span></div><h2 id="workshop-heading">${esc(work.title)}</h2><p>${esc(work.instruction)}</p>
  ${work.materials?.length ? `<ul class="source-list workshop-materials" aria-label="Material für die Aufgabe">${work.materials.map((id) => {
    const source = SOURCES.find((entry) => entry.id === id)!;
    return `<li><a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.label)} ↗</a></li>`;
  }).join("")}</ul>` : ""}
  ${work.sourceExcerpts?.map((excerpt) => `<figure class="document"><figcaption><strong>${esc(excerpt.title)}</strong><dl class="source-metadata"><dt>Urheber</dt><dd>${esc(excerpt.author)}</dd><dt>Datum</dt><dd>${esc(excerpt.date)}</dd><dt>Adressaten</dt><dd>${esc(excerpt.audience)}</dd></dl></figcaption>${excerpt.kind === "summary" ? `<p><strong>Sinngemäß</strong> · ${esc(excerpt.text)}</p>` : `<blockquote>${esc(excerpt.text)}</blockquote>`}<p class="small">${esc(excerpt.context)}</p><a class="small" href="${esc(sourceUrl(excerpt.sourceId))}" target="_blank" rel="noopener">Quelle öffnen ↗</a></figure>`).join("") ?? ""}
  ${work.kind === "timeline" ? `<ol class="timeline">${order.map((entryIndex, position) => `<li><span class="position">${position + 1}</span><span class="event-text">${esc(work.entries[entryIndex].text)}</span><div class="move-buttons"><button type="button" data-move="${position}" data-delta="-1" aria-label="${esc(work.entries[entryIndex].text)} nach oben" ${position === 0 ? "disabled" : ""}>↑</button><button type="button" data-move="${position}" data-delta="1" aria-label="${esc(work.entries[entryIndex].text)} nach unten" ${position === order.length - 1 ? "disabled" : ""}>↓</button></div></li>`).join("")}</ol>` : `<div class="classification">${work.entries.map((entry, index) => `<label><span>${esc(entry.text)}</span><select data-assign="${index}"><option value="-1">Bitte zuordnen</option>${work.categories.map((category, value) => `<option value="${value}" ${answer[index] === value ? "selected" : ""}>${esc(category)}</option>`).join("")}</select></label>`).join("")}</div>`}
  <button type="button" id="check-workshop" class="button secondary">Zuordnung prüfen</button>
  ${feedback ? `<div class="feedback ${results.every(Boolean) ? "success" : "hint"}" role="status"><strong>${results.every(Boolean) ? "Die Zuordnung stimmt." : `${results.filter(Boolean).length} von ${results.length} stimmen. Prüfe die übrigen noch einmal.`}</strong><ul>${(work.kind === "timeline" ? order : work.entries.map((_, i) => i)).map((entryIndex, position) => `<li>${results[position] ? "✓" : "→"} ${esc(work.entries[entryIndex].feedback)}</li>`).join("")}</ul><p>${esc(work.conclusion)}</p></div>` : ""}</section>`;
}

function renderWriting(lesson: Lesson): string {
  const key = writingKey(lesson.id, progress.level);
  const task = lesson.tasks[progress.level];
  const draft = progress.drafts[key] ?? "";
  const comparing = comparisons.has(key);
  const checks = rubricChecks.get(key) ?? [false, false, false];
  return `<section class="panel writing" aria-labelledby="writing-heading"><div class="panel-heading"><span class="eyebrow">Selbst begründen</span><span class="done-mark" id="writing-done">${progress.writingDone.includes(key) ? "✓ Selbst eingeschätzt" : ""}</span></div><h2 id="writing-heading">${progress.level === 1 ? "Mit Leitfragen arbeiten" : "Auf einen neuen Fall übertragen"}</h2><p class="task-prompt">${esc(task.prompt)}</p>
  ${progress.level === 1 ? `<details><summary>Leitfragen anzeigen</summary><ul>${task.hints.map((hint) => `<li>${esc(hint)}</li>`).join("")}</ul></details>` : `<p class="small">Formuliere erst deinen eigenen Gedankengang. Die Vergleichsantwort folgt danach.</p>`}
  <label class="answer-label" for="draft">Deine Antwort</label><textarea id="draft" rows="5" maxlength="8000" placeholder="Schreibe zwei bis vier begründete Sätze …">${esc(draft)}</textarea><details class="draft-privacy small"><summary>Wo bleibt mein Text?</summary><p>Dein Text bleibt in diesem Browserprofil. Hast du dein eigenes Benutzerkonto oder teilst du es mit anderen? Wenn du es teilst, wähle am Ende im Lernpfad „Lokalen Fortschritt zurücksetzen“. Das löscht deinen Lernstand und deine Texte.</p></details><button type="button" id="compare" class="button secondary" ${canReviewDraft(draft) ? "" : "disabled"}>Mit einer möglichen Antwort vergleichen</button><span class="small" id="draft-note">${canReviewDraft(draft) ? "" : "Schreibe zunächst mindestens 20 Zeichen."}</span>
  ${comparing ? `<div class="model-answer"><h3>Eine mögliche Antwort</h3><p>${esc(task.model)}</p><p>Andere Formulierungen und begründete Urteile sind möglich. Vergleiche deinen Text anhand dieser Kriterien:</p><div class="rubric">${task.criteria.map((criterion, i) => `<label><input type="checkbox" data-rubric="${i}" ${checks[i] ? "checked" : ""}>${esc(criterion)}</label>`).join("")}</div><div class="self-actions"><button type="button" class="button accent" id="accept-writing" ${canAcceptSelfAssessment(draft, checks) ? "" : "disabled"}>Meine Antwort erfüllt die Kriterien</button><button type="button" class="text-button" id="revise-writing">Ich überarbeite noch</button></div><p class="small">Diese Einschätzung gibst du selbst ab. Sie ist keine automatische Prüfung und verändert keine ZAM-Karten.</p></div>` : ""}</section>`;
}

function renderLesson(): string {
  const lesson = findLesson(progress.activeLessonId)!;
  const stage = STAGES.find((entry) => entry.lb === lesson.lb)!;
  const options = shuffle([0, 1, 2], `${lesson.id}:quiz`);
  const labels = [lesson.quiz.answer, ...lesson.quiz.wrong];
  const selected = quizSelections.get(lesson.id);
  const visible = lessonsForTrack(lesson.advanced ? "eA" : progress.track);
  const index = visible.indexOf(lesson);
  return `<article data-lb="${lesson.lb}"><div class="lesson-top"><button type="button" class="text-button" data-view="path">← Zum Lernpfad</button><label class="level-select">Arbeitsweise <select id="level"><option value="1" ${progress.level === 1 ? "selected" : ""}>Level 1 · mit Leitfragen</option><option value="2" ${progress.level === 2 ? "selected" : ""}>Level 2 · Transfer</option></select></label></div>
  <header class="lesson-heading"><span class="eyebrow">G13 ${stage.lb} · ${esc(stage.shortTitle)}${lesson.advanced ? " · eA" : ""}</span><h1>${esc(lesson.title)}</h1><p class="period">${esc(lesson.period)}</p><p class="intro">${esc(lesson.intro)}</p></header>
  <div class="lesson-columns"><div class="lesson-content"><section class="panel reading"><span class="eyebrow">Verstehen</span>${lesson.id === "sicherheitsrat" ? renderCouncil(lesson.id) : ""}${renderVisual(lesson.diagram, lesson.id)}${lesson.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}${lesson.id === "teilung" ? renderCity() : ""}<p class="takeaway"><strong>Merke</strong>${esc(lesson.takeaway)}</p></section>
  <section class="panel quiz"><div class="panel-heading"><h2>Schnellcheck</h2><span class="done-mark">${progress.quizDone.includes(lesson.id) ? "✓ Einmal richtig" : ""}</span></div><p>${esc(lesson.quiz.question)}</p><div class="quiz-options">${options.map((i) => `<button type="button" data-choice="${i}" class="quiz-choice ${selected === i ? "selected" : ""}" aria-pressed="${selected === i}">${esc(labels[i])}</button>`).join("")}</div>${selected !== undefined ? `<p class="feedback ${selected === 0 ? "success" : "hint"}" role="status"><strong>${selected === 0 ? "Richtig. " : "Prüfe noch einmal. "}</strong>${esc(lesson.quiz.explanation)}</p>` : ""}</section>
  ${renderWorkshop(lesson)}${renderWriting(lesson)}</div><aside class="lesson-aside"><section class="aside-card"><h2>Dein Lernschritt</h2><ul class="checklist"><li>${progress.quizDone.includes(lesson.id) ? "✓" : "○"} Schnellcheck</li><li>${progress.workshopDone.includes(lesson.id) ? "✓" : "○"} Werkstatt gelöst</li><li id="aside-writing">${progress.writingDone.includes(writingKey(lesson.id, 1)) ? "✓" : "○"} Level 1 selbst eingeschätzt</li></ul><p class="small">Level 2 ist eine zusätzliche Vertiefung. Die Kernfortschritte zählen Level 1.</p></section><section class="aside-card"><h2>Belege & weiterlernen</h2><ul class="source-list">${lesson.sourceIds
    .map((id) => SOURCES.find((source) => source.id === id)!)
    .map(
      (source) =>
        `<li><a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.label)} ↗</a></li>`,
    )
    .join(
      "",
    )}</ul><p class="small">Die Erklärungen und Übungssätze sind eigens verfasste Darstellungen. Originalquellen sind ausdrücklich gekennzeichnet.</p></section><section class="aside-card"><h2>Damit es bleibt</h2><p class="small">ZAM hält das Wissen mit kurzen Wiederholungen fest. Jede Karte führt hierher zurück.</p><button type="button" class="button secondary" data-zam>ZAM-Lernkarten</button></section></aside></div>
  <nav class="lesson-navigation" aria-label="Lektionen">${index > 0 ? `<button type="button" data-open="${visible[index - 1].id}" class="button secondary">← Vorherige Lektion</button>` : "<span></span>"}${index >= 0 && index < visible.length - 1 ? `<button type="button" data-open="${visible[index + 1].id}" class="button accent">Nächste Lektion →</button>` : `<button type="button" data-view="path" class="button accent">Zum Lernpfad</button>`}</nav></article>`;
}

function renderReference(): string {
  return `<section class="reference"><span class="eyebrow">NACHSCHLAGEN</span><h1>Orientierung behalten</h1><p>Öffne über die Daten und Begriffe die passende Lektion. Bei einer eA-Vertiefung wechselt der Lernpfad zum erhöhten Niveau.</p><section class="panel"><h2>Daten und Begriffe</h2><dl>${GLOSSARY.map(([term, definition, id]) => `<dt><button type="button" class="text-button" data-open="${id}">${esc(term)}${findLesson(id)?.advanced ? " · eA" : ""}</button></dt><dd>${esc(definition)}</dd>`).join("")}</dl></section>${STAGES.map(
    (stage) =>
      `<section class="panel"><h2>${esc(stage.shortTitle)}</h2><dl>${LESSONS.filter(
        (lesson) => lesson.lb === stage.lb,
      )
        .map(
          (lesson) =>
            `<dt><button type="button" data-open="${lesson.id}" class="text-button">${esc(lesson.title)}${lesson.advanced ? " · eA" : ""}</button></dt><dd>${esc(lesson.takeaway)}</dd>`,
        )
        .join("")}</dl></section>`,
  ).join(
    "",
  )}<section class="panel"><h2>Quellenbasis</h2><p>Lehrplanabgleich und Quellenprüfung vom 13. Dezember 2026. Verlinkte Angebote öffnen erst, wenn du darauf klickst. Die App selbst benötigt keine externe Verbindung.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.label)}</a></li>`).join("")}</ul></section><section class="panel"><h2>Für Eltern und Lehrkräfte</h2><p>Texte und Lernstand bleiben im aktuellen Browserprofil. Bei einem geteilten Benutzerkonto löscht „Lokalen Fortschritt zurücksetzen“ am Ende der Sitzung auch die Texte. Die Lernenden vergleichen ihre Antworten selbst mit dem Beispiel.</p></section></section>`;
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
  main.querySelectorAll<HTMLButtonElement>("[data-track]").forEach((button) => {
    button.addEventListener("click", () => {
      progress.track = button.dataset.track === "eA" ? "eA" : "gA";
      if (progress.track === "gA" && findLesson(progress.activeLessonId)?.advanced)
        progress.activeLessonId = lessonsForTrack("gA")[0].id;
      persist();
      render();
      main.querySelector<HTMLButtonElement>(`[data-track="${progress.track}"]`)?.focus({ preventScroll: true });
    });
  });
  main.querySelector("#reset")?.addEventListener("click", showReset);
  bindVisuals(main);
  if (view === "lesson") bindLesson(findLesson(progress.activeLessonId)!);
}

function bindLesson(lesson: Lesson): void {
  const key = writingKey(lesson.id, progress.level);
  const work = lesson.workshop;
  main.querySelector("#level")?.addEventListener("change", (event) => {
    progress.level = Number((event.target as HTMLSelectElement).value) as Level;
    history.replaceState(null, "", pageUrl(`#lesson=${lesson.id}&level=${progress.level}`));
    persist();
    render();
    main.querySelector<HTMLSelectElement>("#level")?.focus({ preventScroll: true });
  });
  main.querySelectorAll<HTMLButtonElement>("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const choice = Number(button.dataset.choice);
      quizSelections.set(lesson.id, choice);
      if (choice === 0 && !progress.quizDone.includes(lesson.id)) progress.quizDone.push(lesson.id);
      persist();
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
  main.querySelectorAll<HTMLSelectElement>("[data-assign]").forEach((select) => {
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
    if (checkWorkshop(work, answer).every(Boolean) && !progress.workshopDone.includes(lesson.id))
      progress.workshopDone.push(lesson.id);
    workshopFeedback.add(lesson.id);
    persist();
    render();
  });
  main.querySelector("#draft")?.addEventListener("input", (event) => {
    const text = (event.target as HTMLTextAreaElement).value;
    progress.drafts[key] = text;
    progress.writingDone = progress.writingDone.filter((entry) => entry !== key);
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
    persist();
  });
  main.querySelector("#compare")?.addEventListener("click", () => {
    if (!canReviewDraft(progress.drafts[key] ?? "")) return;
    comparisons.add(key);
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
    if (!progress.writingDone.includes(key)) progress.writingDone.push(key);
    persist();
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
    progress.writingDone = progress.writingDone.filter((entry) => entry !== key);
    persist();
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
  const cardCount = cell.atoms.reduce((count, atom) => count + atom.practice_items.length, 0);
  const introduction = `<p>Die Zelle enthält ${cardCount} Lernkarten. Jede Karte verweist auf die passende Lektion.</p>`;
  const request = zamEnrolRequest();
  const element = dialog(
    "Geschichte mit ZAM behalten",
    `${introduction}<ol><li>Öffne ZAM Studio → Lern-Karten → Importieren → „Aus der ZAM Academy“.</li><li>Wähle „${esc(ZAM_CELL_TITLE)}“ und „Aufnehmen“.</li></ol><p>Oder sage deinem Agenten in ZAM:</p><div class="request"><code>${esc(request)}</code><button type="button" class="button secondary" id="copy">Kopieren</button></div><p class="small" id="copy-status" role="status">Dein App-Fortschritt und deine Texte werden dabei nicht übertragen.</p><div class="self-actions"><button type="button" class="button accent" data-close>Weiterlernen</button><button type="button" class="text-button" id="download-cell">ZAM-Zelle als Datei speichern</button></div>`,
  );
  element.querySelector("#download-cell")!.addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(cell, null, 2) + "\n"], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "geschichte-gymnasium-13-cell.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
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
    progress = { ...freshProgress(), track: progress.track };
    orders.clear();
    assignments.clear();
    workshopFeedback.clear();
    quizSelections.clear();
    comparisons.clear();
    rubricChecks.clear();
    history.replaceState(null, "", pageUrl());
    persist();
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
      if (lesson.advanced) progress.track = "eA";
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
  persist();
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
    localStorage.setItem("geschichte_gym13_theme", theme);
  } catch {
    /* The current page still changes theme. */
  }
});
window.addEventListener("hashchange", applyDeepLink);
applyDeepLink();
