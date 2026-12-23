import {
  EDITORIAL_DATE,
  findLesson,
  LESSONS,
  SOURCES,
  STAGES,
  TERMS,
} from "./curriculum";
import { renderFigure } from "./figures";
import { svgIcon } from "./figures/icons";
import { type AllLabStates, bindLab, initialLabStates, labHtml } from "./labs";
import type { Lesson } from "./model/types";
import {
  completion,
  editDraft,
  freshProgress,
  hasExternalReset,
  isComplete,
  loadProgress,
  mergeExternalProgress,
  type Progress,
  RESET_EPOCH_KEY,
  resetStoredProgress,
  saveProgress,
  STORAGE_KEY,
  THEME_KEY,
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
import { renderWorkshopViz } from "./workshop-viz";
import { parseTrainingDeepLink, zamEnrolRequest, ZAM_CELL_TITLE } from "./zam/zam-link";

const initial = loadProgress();
let progress = initial.progress;
let persistent = initial.persistent;
let view: "path" | "lesson" | "reference" = "path";
let labStates: AllLabStates = initialLabStates();

const main = document.querySelector<HTMLElement>("#main")!;
const orders = new Map<string, number[]>();
const assignments = new Map<string, number[]>();
const checkedResults = new Map<string, boolean[]>();
const quizSelections = new Map<string, number>();
const quizFeedbackText = new Map<string, { ok: boolean; text: string }>();
const comparisons = new Map<string, string>();
const rubricChecks = new Map<string, boolean[]>();
const figureParts = new Map<string, number>();

function clearTransientUiState(): void {
  orders.clear();
  assignments.clear();
  checkedResults.clear();
  quizSelections.clear();
  quizFeedbackText.clear();
  comparisons.clear();
  rubricChecks.clear();
  figureParts.clear();
  labStates = initialLabStates();
}

function handleExternalReset(notify = true): void {
  const reloaded = loadProgress();
  progress = reloaded.progress;
  persistent = reloaded.persistent;
  clearTransientUiState();
  // The cleared state starts at the first lesson; the page stays where its address points.
  applyDeepLink();
  render();
  if (notify) {
    showToast("Lernstand und Texte wurden in einem anderen Tab gelöscht.", "info");
  }
}

/** Takes over merged progress; a comparison belongs to the text it was made for. */
function adoptProgress(next: Progress): void {
  const prevDrafts = progress.drafts;
  progress = next;
  for (const [key, text] of Object.entries(progress.drafts)) {
    if (prevDrafts[key] !== text) {
      comparisons.delete(key);
      rubricChecks.delete(key);
    }
  }
}

function persist(editedDraftKey: string | null = null): boolean {
  const res = saveProgress(progress, editedDraftKey);
  persistent = res.persistent;
  if (res.staleReset) {
    handleExternalReset(true);
    return false;
  }
  adoptProgress(res.progress);
  const note = document.getElementById("storage-note");
  if (note) {
    note.textContent = persistent
      ? ""
      : "Speichern ist in diesem Browser gerade gesperrt. Dein Fortschritt bleibt nur bis zum Schließen erhalten.";
  }
  updateHeaderProgress();
  return true;
}

function updateHeaderProgress(): void {
  const stats = completion(progress);
  const label = document.getElementById("progress-label");
  if (label) label.textContent = `${stats.completed} / ${stats.total} Lektionen abgeschlossen`;
  const bar = document.getElementById("progress") as HTMLProgressElement | null;
  if (bar) bar.value = stats.percent;
}

function addOnce(list: string[], value: string): void {
  if (!list.includes(value)) list.push(value);
}

function applyDeepLink(): void {
  const parsed = parseTrainingDeepLink(location.hash, location.search);
  if (parsed.level) progress.level = parsed.level;
  if (parsed.lessonId && findLesson(parsed.lessonId)) {
    progress.activeLessonId = parsed.lessonId;
    view = "lesson";
  } else if (parsed.view) {
    view = parsed.view;
  }
}

function setUrl(): void {
  const fragment =
    view === "lesson"
      ? `#lesson=${encodeURIComponent(progress.activeLessonId)}&level=${progress.level}`
      : view === "reference"
        ? "#view=reference"
        : "";
  history.replaceState(null, "", `${location.pathname}${fragment}`);
}

function openLesson(id: string): void {
  if (!findLesson(id)) return;
  if (hasExternalReset()) {
    handleExternalReset(true);
    return;
  }
  progress.activeLessonId = id;
  view = "lesson";
  setUrl();
  if (!persist()) return;
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  main.focus({ preventScroll: true });
}

function switchView(next: typeof view): void {
  view = next;
  setUrl();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  main.focus({ preventScroll: true });
}

function heroBannerSvg(): string {
  return `<svg class="hero-svg" viewBox="0 0 360 276" role="img" aria-label="Schema aller sechs Etappen: Klarheit als System, Raumklima und Hygiene, Textilpflege, Form und Flecken, Papier und Digital sowie Mental Load und Rhythmus">
    <rect x="0" y="0" width="360" height="276" rx="14" class="svg-canvas"/>
    <rect x="14" y="12" width="160" height="76" rx="10" class="svg-card" stroke="hsl(184 65% 38%)" stroke-width="2"/>
    <text x="26" y="34" class="svg-small-strong">LB 1 · Klarheit</text>
    <text x="26" y="52" class="svg-sub-tiny">Fluss · 5S · 12-Min-Reset</text>
    <text x="26" y="74" class="svg-tiny">4 Lektionen + Labor 1</text>

    <rect x="186" y="12" width="160" height="76" rx="10" class="svg-card" stroke="hsl(146 60% 36%)" stroke-width="2"/>
    <text x="198" y="34" class="svg-small-strong">LB 2 · Lebensraum</text>
    <text x="198" y="52" class="svg-sub-tiny">Klima · Chemie · Hygiene</text>
    <text x="198" y="74" class="svg-tiny">4 Lektionen + 2 Labore</text>

    <rect x="14" y="100" width="160" height="76" rx="10" class="svg-card" stroke="hsl(230 65% 46%)" stroke-width="2"/>
    <text x="26" y="122" class="svg-small-strong">LB 3 · Textilpflege</text>
    <text x="26" y="140" class="svg-sub-tiny">Fasern · ISO 3758 · Dosis</text>
    <text x="26" y="162" class="svg-tiny">4 Lektionen + Labor 3</text>

    <rect x="186" y="100" width="160" height="76" rx="10" class="svg-card" stroke="hsl(34 74% 40%)" stroke-width="2"/>
    <text x="198" y="122" class="svg-small-strong">LB 4 · Form &amp; Flecken</text>
    <text x="198" y="140" class="svg-sub-tiny">Triage · Motten · Schrank</text>
    <text x="198" y="162" class="svg-tiny">3 Lektionen + Labor 4</text>

    <rect x="14" y="188" width="160" height="76" rx="10" class="svg-card" stroke="hsl(264 58% 48%)" stroke-width="2"/>
    <text x="26" y="210" class="svg-small-strong">LB 5 · Papier &amp; Digital</text>
    <text x="26" y="228" class="svg-sub-tiny">Fristen · NINA · 3-2-1</text>
    <text x="26" y="250" class="svg-tiny">4 Lektionen + 2 Labore</text>

    <rect x="186" y="188" width="160" height="76" rx="10" class="svg-card" stroke="hsl(12 72% 46%)" stroke-width="2"/>
    <text x="198" y="210" class="svg-small-strong">LB 6 · Gemeinsam</text>
    <text x="198" y="228" class="svg-sub-tiny">Mental Load · FIFO · Takt</text>
    <text x="198" y="250" class="svg-tiny">3 Lektionen + Labor 6</text>
  </svg>`;
}

function statusText(lesson: Lesson): string {
  if (isComplete(progress, lesson.id)) return "Abgeschlossen";
  const parts =
    Number(progress.quizDone.includes(lesson.id)) +
    Number(progress.workshopDone.includes(lesson.id)) +
    Number(progress.writingDone.includes(writingKey(lesson.id, 1)));
  return parts > 0 ? `${parts}/3 erledigt` : "Offen";
}

function renderPath(): string {
  return `<section class="hero-card">
      <div>
        <span class="eyebrow">WELTWISSEN · ALLTAG &amp; LEBENSFÜHRUNG</span>
        <h1>Meister der Klarheit und Ordnung</h1>
        <p>Sechs praxisnahe Etappen für ganzheitliche Alltags-Klarheit — von einem ruhigen, gesunden Lebensraum über langlebige Kleidung bis zu Fristen, digitaler Resilienz und geteiltem Mental Load: <strong>LB 1–6 (22 Lektionen · 8 interaktive Hauptlabore)</strong> am fiktiven Beispielhaushalt von Alex &amp; Sam.</p>
        <div class="self-actions">
          <button type="button" class="button accent" data-open="${esc(progress.activeLessonId)}">${svgIcon("compass", 16)} Weiterlernen</button>
          <button type="button" class="button secondary" id="open-ref">${svgIcon("book", 16)} Begriffe &amp; Quellen</button>
        </div>
      </div>
      ${heroBannerSvg()}
    </section>
    <div class="stages">${STAGES.map((stage) => {
      const lessons = LESSONS.filter((l) => l.lb === stage.lb);
      const done = lessons.filter((l) => isComplete(progress, l.id)).length;
      return `<section class="stage" data-lb="${stage.lb}">
        <div class="stage-header">
          <span class="stage-icon" aria-hidden="true">${svgIcon(stage.icon, 22)}</span>
          <div>
            <span class="eyebrow">LERNBEREICH ${stage.lb}</span>
            <h3>${esc(stage.shortTitle)}</h3>
          </div>
          <span class="stage-count">${done} / ${lessons.length}</span>
        </div>
        <ol>${lessons
          .map(
            (lesson) =>
              `<li><button type="button" class="lesson-link ${isComplete(progress, lesson.id) ? "complete" : ""}" data-open="${lesson.id}">
                <span class="lesson-dot" aria-hidden="true">${isComplete(progress, lesson.id) ? svgIcon("check", 16) : svgIcon("circle", 9)}</span>
                <span><strong>${esc(lesson.title)}</strong><small>${esc(lesson.subtitle)}</small></span>
                <span class="lesson-status">${esc(statusText(lesson))}</span>
              </button></li>`,
          )
          .join("")}</ol>
      </section>`;
    }).join("")}</div>
    <aside class="notice">
      <strong>So schließt du eine Lektion ab</strong>
      <p>Löse den Schnellcheck und die Werkstatt. Prüfe danach deine eigene Begründung auf Level 1 anhand der drei Kriterien. Auf Level 2 überträgst du dein Wissen auf einen neuen Alltagsfall (optionaler Transfer-Nachweis). Die acht interaktiven Hauptlabore in LB 1 bis LB 6 bieten zusätzlich je drei erreichbare Experimentierziele.</p>
      <p class="small">Vollausbau (LB 1 bis LB 6 · 22 Kernlektionen): Alle Übungen arbeiten mit fiktiven Beispielen (Alex &amp; Sam). Fortschritt und eigene Texte bleiben ausschließlich lokal in diesem Browserprofil.</p>
      <button type="button" id="reset" class="text-button">Lokalen Fortschritt zurücksetzen</button>
    </aside>`;
}

function getWorkshopChoices(lesson: Lesson): number[] {
  if (lesson.workshop.kind === "timeline") {
    let order = orders.get(lesson.id);
    if (!order) {
      order = initialOrder(lesson.workshop, lesson.id);
      orders.set(lesson.id, order);
    }
    return order;
  }
  let assigned = assignments.get(lesson.id);
  if (!assigned) {
    assigned = lesson.workshop.entries.map(() => -1);
    assignments.set(lesson.id, assigned);
  }
  return assigned;
}

function classifyDisplayOrder(lesson: Lesson): number[] {
  return shuffle(
    lesson.workshop.entries.map((_, idx) => idx),
    `${lesson.id}:work`,
  );
}

function renderWorkshop(lesson: Lesson): string {
  const work = lesson.workshop;
  const choices = getWorkshopChoices(lesson);
  const results = checkedResults.get(lesson.id) ?? null;
  const displayOrder = work.kind === "classify" ? classifyDisplayOrder(lesson) : undefined;

  const body =
    work.kind === "timeline"
      ? `<ol class="timeline-list">${choices
          .map((entryIndex, pos) => {
            const entry = work.entries[entryIndex];
            const fb = results
              ? `<p class="case-feedback">${results[pos] ? "✓ Richtig platziert." : "✕ Noch prüfen."} ${esc(entry.feedback)}</p>`
              : "";
            return `<li class="timeline-item">
              <span class="timeline-num">${pos + 1}.</span>
              <div><span>${esc(entry.text)}</span>${fb}</div>
              <div class="move-buttons">
                <button type="button" data-move="${pos}" data-delta="-1" aria-label="Schritt ${pos + 1} nach oben" ${pos === 0 ? "disabled" : ""}>↑</button>
                <button type="button" data-move="${pos}" data-delta="1" aria-label="Schritt ${pos + 1} nach unten" ${pos === choices.length - 1 ? "disabled" : ""}>↓</button>
              </div>
            </li>`;
          })
          .join("")}</ol>`
      : `<div>${(displayOrder ?? [])
          .map((idx, pos) => {
            const entry = work.entries[idx];
            const val = choices[idx] ?? -1;
            const fb = results
              ? `<p class="case-feedback">${results[idx] ? "✓ Richtig." : "✕ Noch einmal prüfen."} ${esc(entry.feedback)}</p>`
              : "";
            return `<div class="work-row">
              <div><label for="case-${idx}"><strong>Fall ${pos + 1}:</strong> ${esc(entry.text)}</label>${fb}</div>
              <select id="case-${idx}" data-case="${idx}">
                <option value="-1" ${val === -1 ? "selected" : ""}>Zuordnung wählen</option>
                ${(work.categories ?? []).map((cat, cIdx) => `<option value="${cIdx}" ${val === cIdx ? "selected" : ""}>${esc(cat)}</option>`).join("")}
              </select>
            </div>`;
          })
          .join("")}</div>`;

  const statusMsg = results
    ? results.every(Boolean)
      ? `<p id="workshop-status" class="feedback ok" role="status">Alle Fälle richtig gelöst.</p>`
      : `<p id="workshop-status" class="feedback warn" role="status">Mindestens ein Eintrag passt noch nicht — prüfe die Hinweise oben.</p>`
    : `<p id="workshop-status" class="small" role="status">Ordne alle Einträge zu und klicke auf „Werkstatt prüfen“.</p>`;

  return `<section class="panel" id="workshop-panel" aria-labelledby="workshop-heading">
    <div class="panel-heading">
      <span class="eyebrow eyebrow-icon">${svgIcon("layers", 14)} 02 · WERKSTATT</span>
      <span class="done-mark">${progress.workshopDone.includes(lesson.id) ? "✓ Gelöst" : ""}</span>
    </div>
    <h2 id="workshop-heading">${esc(work.title)}</h2>
    <p>${esc(work.instruction)}</p>
    ${renderWorkshopViz(lesson, choices, results, displayOrder)}
    ${body}
    <div class="self-actions">
      <button type="button" class="button accent" id="check-workshop">Werkstatt prüfen</button>
    </div>
    ${statusMsg}
  </section>`;
}

function renderWriting(lesson: Lesson): string {
  const key = writingKey(lesson.id, progress.level);
  const task = lesson.tasks[progress.level];
  const draft = progress.drafts[key] ?? "";
  const comparing = comparisons.get(key) === draft && canReviewDraft(draft);
  const checks = rubricChecks.get(key) ?? [false, false, false];
  const done = progress.writingDone.includes(key);

  return `<section class="panel" aria-labelledby="writing-heading">
    <div class="panel-heading">
      <span class="eyebrow eyebrow-icon">${svgIcon("pen", 14)} 03 · SELBST BEGRÜNDEN · LEVEL ${progress.level}</span>
      <span class="done-mark" id="writing-done">${done ? "✓ Selbst eingeschätzt" : ""}</span>
    </div>
    <h2 id="writing-heading">${progress.level === 1 ? "Mit Leitfragen begründen" : "Auf einen neuen Alltagsfall übertragen"}</h2>
    <p>${esc(task.prompt)}</p>
    ${
      progress.level === 1
        ? `<details><summary>Leitfragen anzeigen</summary><ul>${task.hints.map((h) => `<li>${esc(h)}</li>`).join("")}</ul></details>`
        : `<p class="small">Formuliere zuerst deinen eigenen Gedankengang; die Vergleichsantwort folgt danach.</p>`
    }
    <label for="draft"><strong>Deine Begründung</strong></label>
    <textarea id="draft" rows="5" maxlength="8000" placeholder="Erkläre den Zusammenhang und begründe deine Entscheidung in zwei bis vier Sätzen …">${esc(draft)}</textarea>
    <details class="draft-privacy small">
      <summary>${svgIcon("info", 14)} Wo bleibt dein Text?</summary>
      <p>Hast du dein eigenes Benutzerkonto oder teilst du es mit anderen? Falls du es teilst, lösche am Ende den Lernstand und die Texte über „Lokalen Fortschritt zurücksetzen“ im Lernpfad. Die App liest, bewertet oder verschickt deine Texte nicht.</p>
    </details>
    <div class="self-actions">
      <button type="button" id="compare" class="button secondary" ${canReviewDraft(draft) ? "" : "disabled"}>Mit einer möglichen Antwort vergleichen</button>
      <span class="small" id="draft-note">${canReviewDraft(draft) ? "" : "Schreibe zunächst mindestens 20 Zeichen."}</span>
    </div>
    ${
      comparing
        ? `<div class="model-answer">
            <h3>Eine mögliche Antwort</h3>
            <p>${esc(task.model)}</p>
            <p class="small">Andere Formulierungen sind ebenso möglich. Prüfe deinen Text an diesen drei Kriterien:</p>
            <div class="rubric">${task.criteria
              .map(
                (criterion, i) =>
                  `<label><input type="checkbox" data-rubric="${i}" ${checks[i] ? "checked" : ""}/> <span>${esc(criterion)}</span></label>`,
              )
              .join("")}</div>
            <div class="self-actions">
              <button type="button" class="button accent" id="accept-writing" ${canAcceptSelfAssessment(draft, checks) ? "" : "disabled"}>Meine Antwort erfüllt die Kriterien</button>
              <button type="button" class="text-button" id="revise-writing">Ich überarbeite noch</button>
            </div>
            <p class="small">Diese Einschätzung gibst du selbst ab. Sie ist keine automatische fachliche Prüfung.</p>
          </div>`
        : ""
    }
  </section>`;
}

function evidencePillsHtml(lesson: Lesson): string {
  const pills: readonly (readonly [boolean, string])[] = [
    [progress.quizDone.includes(lesson.id), "Schnellcheck"],
    [progress.workshopDone.includes(lesson.id), "Werkstatt"],
    [progress.writingDone.includes(writingKey(lesson.id, 1)), "Level 1 begründet"],
    [progress.writingDone.includes(writingKey(lesson.id, 2)), "Level 2 Transfer (optional)"],
  ];
  return `<div class="evidence-pills">${pills
    .map(([done, label]) => `<span class="${done ? "done" : ""}">${done ? "✓" : "○"} ${label}</span>`)
    .join("")}</div>`;
}

/** Updates the checklist in place, so the textarea keeps its focus and cursor. */
function refreshEvidencePills(): void {
  const lesson = findLesson(progress.activeLessonId);
  const pills = main.querySelector(".evidence-pills");
  if (lesson && pills) pills.outerHTML = evidencePillsHtml(lesson);
}

function renderLesson(): string {
  const lesson = findLesson(progress.activeLessonId) ?? LESSONS[0];
  const stage = STAGES.find((s) => s.lb === lesson.lb)!;
  const idx = LESSONS.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? LESSONS[idx - 1] : null;
  const next = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
  const quizOrder = shuffle([0, 1, 2], `${lesson.id}:quiz`);
  const quizTexts = [lesson.quiz.answer, ...lesson.quiz.wrong];
  const selectedQuiz = quizSelections.get(lesson.id);
  const qfb = quizFeedbackText.get(lesson.id);
  const figSel = figureParts.get(lesson.figureId) ?? 0;

  return `<article data-lb="${lesson.lb}">
    <div class="lesson-top">
      <button type="button" class="button secondary" id="back-to-path">← Zum Lernpfad</button>
      <div class="level-toggle" role="group" aria-label="Übungsniveau wählen">
        <button type="button" data-level="1" class="${progress.level === 1 ? "active" : ""}">Level 1 · mit Leitfragen</button>
        <button type="button" data-level="2" class="${progress.level === 2 ? "active" : ""}">Level 2 · Transfer</button>
      </div>
    </div>

    <header class="lesson-heading">
      <span class="eyebrow">LERNBEREICH ${stage.lb} · ${esc(stage.shortTitle)}</span>
      <h1>${esc(lesson.title)}</h1>
      <p class="lesson-intro">${esc(lesson.intro)}</p>
      ${evidencePillsHtml(lesson)}
    </header>

    <section class="panel">
      <div class="panel-heading"><span class="eyebrow">VERSTEHEN</span></div>
      ${lesson.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
      <div class="takeaway">
        <strong>Zum Mitnehmen</strong>
        <p>${esc(lesson.takeaway)}</p>
      </div>
    </section>

    ${renderFigure(lesson.figureId, figSel)}
    ${lesson.lab ? labHtml(lesson.lab, labStates) : ""}

    <section class="panel" aria-labelledby="quiz-heading">
      <div class="panel-heading">
        <span class="eyebrow eyebrow-icon">${svgIcon("spark", 14)} 01 · SCHNELLCHECK</span>
        <span class="done-mark">${progress.quizDone.includes(lesson.id) ? "✓ Gelöst" : ""}</span>
      </div>
      <h2 id="quiz-heading">Kurz abrufen</h2>
      <form id="quiz-form">
        <fieldset>
          <legend>${esc(lesson.quiz.question)}</legend>
          ${quizOrder
            .map(
              (origIdx) =>
                `<label class="option"><input type="radio" name="quiz" value="${origIdx}" ${selectedQuiz === origIdx ? "checked" : ""}/> <span>${esc(quizTexts[origIdx])}</span></label>`,
            )
            .join("")}
        </fieldset>
        <button type="submit" class="button accent">Antwort prüfen</button>
      </form>
      ${qfb ? `<p id="quiz-feedback" class="feedback ${qfb.ok ? "ok" : "warn"}" role="status">${esc(qfb.text)}</p>` : ""}
    </section>

    ${renderWorkshop(lesson)}
    ${renderWriting(lesson)}

    <details class="panel">
      <summary><strong>Quellen zu dieser Lektion</strong></summary>
      <ul class="source-list">${lesson.sourceIds
        .map((id) => {
          const src = SOURCES.find((s) => s.id === id);
          return src
            ? `<li><a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.label)}</a></li>`
            : "";
        })
        .join("")}</ul>
      <p class="small">Stand der Quellenprüfung: ${EDITORIAL_DATE}. Alle Fallgeschichten (Alex &amp; Sam) sind eigens verfasste Lernbeispiele.</p>
    </details>

    <nav class="lesson-nav" aria-label="Lektionsnavigation">
      ${prev ? `<button type="button" class="button secondary" data-open="${prev.id}">← ${esc(prev.title)}</button>` : "<span></span>"}
      ${next ? `<button type="button" class="button accent" data-open="${next.id}">${esc(next.title)} →</button>` : `<button type="button" class="button accent" id="finish-to-path">Zurück zur Übersicht</button>`}
    </nav>
  </article>`;
}

function renderReference(): string {
  return `<section>
    <h1>Nachschlagen &amp; Fachbegriffe</h1>
    ${STAGES.map(
      (stage) => `<section class="panel" data-lb="${stage.lb}">
        <span class="eyebrow">LERNBEREICH ${stage.lb}</span>
        <h2>${esc(stage.title)}</h2>
        <dl>${LESSONS.filter((l) => l.lb === stage.lb)
          .map(
            (l) =>
              `<dt><button type="button" class="text-button" data-open="${l.id}">${esc(l.title)}</button></dt><dd>${esc(l.takeaway)}</dd>`,
          )
          .join("")}</dl>
      </section>`,
    ).join("")}
    <section class="panel">
      <h2>Wichtige Fachbegriffe</h2>
      <dl>${TERMS.map(([term, def]) => `<dt>${esc(term)}</dt><dd>${esc(def)}</dd>`).join("")}</dl>
    </section>
    <section class="panel">
      <h2 class="eyebrow-icon">${svgIcon("shield", 18)} Hinweise zu Datenschutz &amp; Grenzen</h2>
      <p>Fortschritt und eigene Texte speichert die App ausschließlich lokal in diesem Browserprofil (<code>localStorage</code>). Sie werden weder verschickt noch ausgewertet oder synchronisiert. Falls du ein Benutzerkonto mit anderen teilst, lösche am Ende Lernstand und Texte über „Lokalen Fortschritt zurücksetzen“ im Lernpfad.</p>
      <p>Dieses Lernpaket vermittelt praxisnahes Alltagswissen, ersetzt aber keine medizinische, psychotherapeutische oder rechtliche Beratung. Bei anhaltender starker Erschöpfung oder Trennungsschwierigkeiten wende dich frühzeitig an deine Hausarztpraxis oder eine Beratungsstelle.</p>
    </section>
    <section class="panel">
      <h2>Quellenbasis (Stufen 1–3 · LB 1–6)</h2>
      <p class="small">Die App und alle Übungen laufen vollständig offline. Verlinkte Quellen öffnen sich erst bei Klick im Browser.</p>
      <ul class="source-list">${SOURCES.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join("")}</ul>
    </section>
  </section>`;
}

function openModal(title: string, bodyHtml: string): HTMLElement {
  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <h2 id="modal-title">${esc(title)}</h2>
    ${bodyHtml}
  </div>`;
  const close = () => {
    backdrop.remove();
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  };
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop || (e.target as HTMLElement).closest("[data-close]")) close();
  });
  document.addEventListener("keydown", onKey);
  document.body.append(backdrop);
  return backdrop;
}

function showZamModal(): void {
  const req = zamEnrolRequest();
  const modal = openModal(
    "Mit ZAM langfristig behalten",
    `<p>Die zugehörige ZAM-Zelle <strong>${esc(ZAM_CELL_TITLE)}</strong> festigt das Handlungs- und Entscheidungswissen aus allen sechs Lernbereichen (LB 1 bis LB 6) mit 88 Wiederholungskarten (22 Atome). Jede Karte verlinkt direkt zur passenden Lektion.</p>
    <div class="quote-box">${esc(req)}</div>
    <div class="self-actions">
      <button type="button" class="button accent" id="copy-zam">Satz kopieren</button>
      <button type="button" class="button secondary" data-close>Schließen</button>
    </div>
    <p class="small" id="copy-status" role="status"></p>`,
  );
  modal.querySelector("#copy-zam")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(req);
      modal.querySelector("#copy-status")!.textContent = "In die Zwischenablage kopiert.";
    } catch {
      modal.querySelector("#copy-status")!.textContent = "Bitte markiere und kopiere den Satz selbst.";
    }
  });
}

function showResetModal(): void {
  const modal = openModal(
    "Lokalen Fortschritt zurücksetzen?",
    `<p>Alle Schnellchecks, Werkstattabschlüsse, Selbsteinschätzungen und eigenen Texte in diesem Browserprofil werden gelöscht. Das lässt sich nicht rückgängig machen.</p>
    <p id="reset-error" class="feedback warn" role="alert" hidden></p>
    <div class="self-actions">
      <button type="button" class="button secondary" data-close>Abbrechen</button>
      <button type="button" class="button danger" id="confirm-reset">Alles löschen</button>
    </div>`,
  );
  modal.querySelector("#confirm-reset")?.addEventListener("click", () => {
    const ok = resetStoredProgress();
    if (!ok) {
      const errEl = modal.querySelector<HTMLElement>("#reset-error");
      if (errEl) {
        errEl.hidden = false;
        errEl.textContent =
          "Löschen konnte im lokalen Browserspeicher nicht bestätigt werden. Bitte versuche es erneut oder entferne die Website-Daten manuell über die Browser-Einstellungen.";
      }
      const btn = modal.querySelector<HTMLButtonElement>("#confirm-reset");
      if (btn) btn.textContent = "Erneut versuchen";
      return;
    }
    progress = freshProgress();
    clearTransientUiState();
    modal.remove();
    render();
    showToast("Lernstand und eigene Texte wurden gelöscht.", "info");
  });
}

function bindLessonEvents(): void {
  const lesson = findLesson(progress.activeLessonId) ?? LESSONS[0];
  const displayOrder =
    lesson.workshop.kind === "classify" ? classifyDisplayOrder(lesson) : undefined;

  main.querySelector("#back-to-path")?.addEventListener("click", () => switchView("path"));
  main.querySelector("#finish-to-path")?.addEventListener("click", () => switchView("path"));

  main.querySelectorAll<HTMLButtonElement>("[data-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (hasExternalReset()) {
        handleExternalReset(true);
        return;
      }
      progress.level = btn.dataset.level === "2" ? 2 : 1;
      setUrl();
      if (!persist()) return;
      render();
    });
  });

  const selectFigurePart = (figId: string, partIdx: number, el: HTMLElement) => {
    figureParts.set(figId, partIdx);
    // The panel is redrawn, so keyboard focus moves to the same control in the new panel.
    const selector = `${el.matches(".svg-hotspot") ? ".svg-hotspot" : "button"}[data-figure="${figId}"][data-part="${partIdx}"]`;
    const hadFocus = document.activeElement === el;
    const panel = main.querySelector(".figure-panel");
    if (panel) {
      panel.outerHTML = renderFigure(figId, partIdx);
      bindFigureControls();
      if (hadFocus) main.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });
    }
  };

  const bindFigureControls = () => {
    main.querySelectorAll<HTMLElement>("[data-figure][data-part]").forEach((el) => {
      const figId = el.dataset.figure ?? "";
      const partIdx = Number(el.dataset.part ?? 0);
      el.addEventListener("click", () => selectFigurePart(figId, partIdx, el));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectFigurePart(figId, partIdx, el);
        }
      });
    });
  };
  bindFigureControls();

  if (lesson.lab) {
    bindLab(lesson.lab, main, labStates);
  }

  // Quiz: a verdict belongs to the answer it was given for.
  main.querySelectorAll<HTMLInputElement>('input[name="quiz"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      quizSelections.set(lesson.id, Number(radio.value));
      quizFeedbackText.delete(lesson.id);
      main.querySelector("#quiz-feedback")?.remove();
    });
  });
  main.querySelector<HTMLFormElement>("#quiz-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const checked = main.querySelector<HTMLInputElement>('input[name="quiz"]:checked');
    if (!checked) {
      quizFeedbackText.set(lesson.id, { ok: false, text: "Bitte wähle zuerst eine Antwort aus." });
      render();
      return;
    }
    const val = Number(checked.value);
    quizSelections.set(lesson.id, val);
    const ok = val === 0;
    if (ok) {
      addOnce(progress.quizDone, lesson.id);
      if (!persist()) return;
    }
    quizFeedbackText.set(lesson.id, {
      ok,
      text: `${ok ? "Richtig." : "Noch nicht richtig."} ${lesson.quiz.explanation}`,
    });
    render();
  });

  // Workshop
  main.querySelectorAll<HTMLSelectElement>("[data-case]").forEach((sel) => {
    sel.addEventListener("change", () => {
      const choices = getWorkshopChoices(lesson);
      choices[Number(sel.dataset.case)] = Number(sel.value);
      checkedResults.delete(lesson.id);
      const panel = main.querySelector("#workshop-panel");
      if (panel) {
        panel.querySelectorAll(".case-feedback").forEach((el) => el.remove());
        const status = panel.querySelector("#workshop-status");
        if (status) {
          status.className = "small";
          status.textContent = "Auswahl geändert — klicke erneut auf „Werkstatt prüfen“.";
        }
        const viz = panel.querySelector(".workshop-viz");
        if (viz) viz.outerHTML = renderWorkshopViz(lesson, choices, null, displayOrder);
      }
    });
  });

  main.querySelectorAll<HTMLButtonElement>("[data-move]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const from = Number(btn.dataset.move);
      const delta = Number(btn.dataset.delta) as -1 | 1;
      orders.set(lesson.id, moveEntry(getWorkshopChoices(lesson), from, delta));
      checkedResults.delete(lesson.id);
      render();
      // The list is new: follow the moved step, so the keyboard keeps its place.
      const moved = [delta, -delta].map((d) => main.querySelector<HTMLButtonElement>(`[data-move="${from + delta}"][data-delta="${d}"]`));
      moved.find((b) => b && !b.disabled)?.focus();
    });
  });

  main.querySelector("#check-workshop")?.addEventListener("click", () => {
    const choices = getWorkshopChoices(lesson);
    const res = checkWorkshop(lesson.workshop, choices);
    checkedResults.set(lesson.id, res);
    if (res.every(Boolean)) {
      addOnce(progress.workshopDone, lesson.id);
      if (!persist()) return;
      showToast("Werkstatt abgeschlossen.", "success");
    }
    render();
  });

  // Writing
  const key = writingKey(lesson.id, progress.level);
  main.querySelector<HTMLTextAreaElement>("#draft")?.addEventListener("input", (e) => {
    const value = (e.target as HTMLTextAreaElement).value;
    if (hasExternalReset()) {
      handleExternalReset(true);
      return;
    }
    editDraft(progress, key, value);
    comparisons.delete(key);
    rubricChecks.delete(key);
    main.querySelector(".model-answer")?.remove();
    const compareBtn = main.querySelector<HTMLButtonElement>("#compare");
    if (compareBtn) compareBtn.disabled = !canReviewDraft(value);
    const note = main.querySelector("#draft-note");
    if (note) note.textContent = canReviewDraft(value) ? "" : "Schreibe zunächst mindestens 20 Zeichen.";
    const doneMark = main.querySelector("#writing-done");
    if (doneMark) doneMark.textContent = "";
    if (persist(key)) refreshEvidencePills();
  });

  main.querySelector("#compare")?.addEventListener("click", () => {
    const draft = progress.drafts[key] ?? "";
    if (!canReviewDraft(draft)) return;
    comparisons.set(key, draft);
    if (!rubricChecks.has(key)) rubricChecks.set(key, [false, false, false]);
    render();
  });

  main.querySelectorAll<HTMLInputElement>("[data-rubric]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const arr = rubricChecks.get(key) ?? [false, false, false];
      arr[Number(cb.dataset.rubric)] = cb.checked;
      rubricChecks.set(key, arr);
      const acceptBtn = main.querySelector<HTMLButtonElement>("#accept-writing");
      if (acceptBtn) {
        acceptBtn.disabled = !canAcceptSelfAssessment(progress.drafts[key] ?? "", arr);
      }
    });
  });

  main.querySelector("#accept-writing")?.addEventListener("click", () => {
    const arr = rubricChecks.get(key) ?? [false, false, false];
    const currentDraft = progress.drafts[key] ?? "";
    if (!canAcceptSelfAssessment(currentDraft, arr)) return;
    addOnce(progress.writingDone, key);
    progress.assessedDrafts[key] = currentDraft;
    if (!persist()) return;
    // Another tab may have saved a newer text, which this assessment does not cover.
    if (progress.writingDone.includes(key)) showToast("Eigene Einschätzung gespeichert.", "success");
    render();
  });

  main.querySelector("#revise-writing")?.addEventListener("click", () => {
    comparisons.delete(key);
    render();
    main.querySelector<HTMLTextAreaElement>("#draft")?.focus();
  });
}

function render(): void {
  main.innerHTML =
    view === "path" ? renderPath() : view === "lesson" ? renderLesson() : renderReference();

  document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === view);
  });

  main.querySelectorAll<HTMLButtonElement>("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openLesson(btn.dataset.open ?? ""));
  });
  main.querySelector("#open-ref")?.addEventListener("click", () => switchView("reference"));
  main.querySelector("#reset")?.addEventListener("click", showResetModal);

  if (view === "lesson") bindLessonEvents();
  updateHeaderProgress();
}

// The skip link moves the focus only. As a hash route, "#main" would leave the lesson.
document.querySelector(".skip-link")?.addEventListener("click", (e) => {
  e.preventDefault();
  main.focus();
});

// Header controls
document.getElementById("home")?.addEventListener("click", (e) => {
  e.preventDefault();
  switchView("path");
});
document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.view as typeof view;
    if (target === "lesson") openLesson(progress.activeLessonId);
    else switchView(target);
  });
});
document.getElementById("zam")?.addEventListener("click", showZamModal);
document.getElementById("theme")?.addEventListener("click", () => {
  const root = document.documentElement;
  const current =
    root.dataset.theme ??
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    window.localStorage.setItem(THEME_KEY, next);
  } catch {}
});

window.addEventListener("storage", (e) => {
  if (e.key === RESET_EPOCH_KEY) {
    handleExternalReset(true);
  } else if (e.key === STORAGE_KEY && e.newValue === null) {
    // A reset first removes the progress, then raises the epoch: two events, one message.
    handleExternalReset(false);
  } else if (e.key === STORAGE_KEY && e.newValue !== null) {
    adoptProgress(mergeExternalProgress(progress, loadProgress().progress));
    const activeEl = document.activeElement;
    const draft = activeEl instanceof HTMLTextAreaElement && activeEl.id === "draft" ? activeEl : null;
    const key = writingKey(progress.activeLessonId, progress.level);
    if (draft && draft.value === (progress.drafts[key] ?? "")) {
      // Same text: leave the textarea alone.
      refreshEvidencePills();
      updateHeaderProgress();
      return;
    }
    const cursor = draft?.selectionStart ?? 0;
    render();
    if (draft) {
      const redrawn = main.querySelector<HTMLTextAreaElement>("#draft");
      redrawn?.focus({ preventScroll: true });
      redrawn?.setSelectionRange(cursor, cursor);
    }
  }
});

window.addEventListener("hashchange", () => {
  applyDeepLink();
  render();
});

applyDeepLink();
render();
