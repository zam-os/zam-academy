import {
  ALL_SAFETY,
  EDITORIAL_DATE,
  findLesson,
  findRef,
  HELPLINES,
  LESSONS,
  refIdsOf,
  SOURCES,
  STAGES,
  STUDIES_WITHOUT_PAGE,
  TERMS,
} from "./curriculum";
import { R, RECHTSSTAND_GEPRUEFT } from "./data/rechtsstand";
import { renderFigure } from "./figures";
import { svgIcon } from "./figures/icons";
import { type AllLabStates, bindLab, initialLabStates, LAB_REFS, labHtml } from "./labs";
import { lessonTextHtml, safetyHtml } from "./lesson-text";
import type { Lesson } from "./model/types";
import {
  completion,
  editDraft,
  freshProgress,
  hasExternalReset,
  isComplete,
  loadProgress,
  lacksEntries,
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
  workshopStatus,
} from "./workshop";
import { renderWorkshopViz } from "./workshop-viz";
import { parseTrainingDeepLink, zamEnrolRequest, ZAM_CELL_TITLE } from "./zam/zam-link";

/** Counted, so that no text falls behind when lessons are added. Every lesson has one atom with four cards. */
const LAB_COUNT = LESSONS.filter((l) => l.lab).length;
const CARD_COUNT = LESSONS.length * 4;

const initial = loadProgress();
let progress = initial.progress;
let persistent = initial.persistent;
let view: "path" | "lesson" | "reference" = "path";
let labStates: AllLabStates = initialLabStates();

const dateText = (iso: string): string => iso.split("-").reverse().join(".");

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
  } else {
    view = "path";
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

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const lessonsOf = (lb: number): Lesson[] => LESSONS.filter((l) => l.lb === lb);

function heroBannerSvg(): string {
  const house = (x: number, fill: string): string =>
    `<path d="M${x - 58} 92L${x} 48L${x + 58} 92" fill="none" stroke="${fill}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x - 46} 90V164H${x + 46}V90" fill="var(--surface)" stroke="${fill}" stroke-width="3"/>`;
  // Two stages per row below the picture; the frame grows with them.
  const height = 192 + Math.ceil(STAGES.length / 2) * 60;
  return `<svg class="hero-svg" viewBox="0 0 388 ${height}" role="img" aria-label="Bild: Zwei Häuser weit auseinander. Links steht ein alter Mensch mit Gehstock, rechts ein jüngerer. Eine Telefonverbindung mit einem Herz verbindet beide. Darunter ${STAGES.length} Lernbereiche mit zusammen ${LESSONS.length} Lektionen und ${LAB_COUNT} Laboren.">
    <rect x="0" y="0" width="388" height="${height}" rx="14" class="svg-canvas"/>
    <path d="M1 164Q98 146 194 158T387 150V178H1Z" fill="var(--viz-c)" opacity="0.3"/>
    ${house(78, "var(--viz-a)")}${house(310, "var(--viz-b)")}
    <path d="M118 74Q194 6 270 74" fill="none" stroke="var(--accent)" stroke-width="3.4" stroke-dasharray="2 9" stroke-linecap="round"/>
    <circle cx="194" cy="40" r="19" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.4"/>
    <path d="M194 51L184 41A6 6 0 0 1 194 33.5A6 6 0 0 1 204 41Z" fill="var(--accent)"/>
    <circle cx="74" cy="111" r="9" fill="var(--viz-a)"/><path d="M60 162V136A14 14 0 0 1 88 136V162Z" fill="var(--viz-a)"/>
    <path d="M99 162V136A5 5 0 0 0 89.5 135" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="310" cy="104" r="10" fill="var(--viz-b)"/><path d="M294 162V134A16 16 0 0 1 326 134V162Z" fill="var(--viz-b)"/>
    ${STAGES.map((stage, i) => {
      const [x, y] = [8 + (i % 2) * 190, 190 + Math.floor(i / 2) * 60];
      const lessons = lessonsOf(stage.lb);
      return `<g data-lb="${stage.lb}"><rect x="${x}" y="${y}" width="182" height="52" rx="10" class="svg-card" style="stroke:var(--accent);stroke-width:2.2"/>
        <text x="${x + 10}" y="${y + 21}" class="svg-tiny">${esc(stage.shortTitle)}</text>
        <text x="${x + 10}" y="${y + 40}" class="svg-sub-tiny">LB ${stage.lb} · ${plural(lessons.length, "Lektion", "Lektionen")} · ${plural(lessons.filter((l) => l.lab).length, "Labor", "Labore")}</text></g>`;
    }).join("")}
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
        <span class="eyebrow">WELTWISSEN · FAMILIE &amp; FÜRSORGE</span>
        <h1>Fürsorge für alternde Eltern</h1>
        <p>Deine Eltern werden älter, und du fragst dich, was normal ist, was in die Praxis gehört und wann du sofort Hilfe holst? Hier lernst du, Veränderungen am Tempo zu erkennen, brauchbar zu beobachten und nach dem Hören, dem Sehen und der Stimmung zu fragen. Danach ordnest du mit deinen Eltern, wer entscheiden darf, was gewünscht ist und was in die Notfallmappe gehört, und ihr übt, bei Betrugsanrufen aufzulegen.</p>
        <p>Alex und Sam mit Gerda, 79, Kim mit Walter, 84, Toni mit Ayşe und Mehmet und Renate mit Tante Hilde, 91, begleiten dich durch ${LESSONS.length} Lektionen und ${LAB_COUNT} Labore. An jeder Kernaussage steht, wie gut sie belegt ist.</p>
        <p class="small">Die Lernbereiche 2, 4, 5 und 6 folgen: gut miteinander reden, das Pflegesystem nutzen, sicher zu Hause leben, eigene Grenzen und Abschied.</p>
        <div class="self-actions hero-actions">
          <button type="button" class="button accent" data-open="${esc(progress.activeLessonId)}">${svgIcon("compass", 16)} Weiterlernen</button>
          <button type="button" class="button secondary" id="open-ref">${svgIcon("book", 16)} Begriffe, Hilfen &amp; Quellen</button>
        </div>
      </div>
      ${heroBannerSvg()}
    </section>
    <div class="stages">${STAGES.map((stage) => {
      const lessons = lessonsOf(stage.lb);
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
      <strong>${svgIcon("shield", 15)} Hilfe, wenn es ernst ist</strong>
      <p class="small">Neun Hinweise für den Ernstfall. Über jeder Lektion stehen die, die zu ihr passen. Alle Nummern stehen auch unter „Nachschlagen“.</p>
      <div class="safety-grid">${safetyHtml(ALL_SAFETY)}</div>
    </aside>
    <aside class="notice" style="margin-top:16px">
      <strong>So schließt du eine Lektion ab</strong>
      <p>Löse den Schnellcheck und die Werkstatt. Prüfe danach deine eigene Begründung auf Level 1 anhand der drei Kriterien. Auf Level 2 überträgst du dein Wissen auf einen neuen Alltagsfall, das ist freiwillig. In den ${LAB_COUNT} Hauptlaboren gibt es zusätzlich je drei Experimentierziele.</p>
      <p class="small">Alle Fälle sind erfunden. Die App fragt nicht nach deinen Eltern, nach Diagnosen oder Papieren und vergibt keine persönlichen Punkte.</p>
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

  const status = workshopStatus(work.kind, results);
  const statusMsg = `<p id="workshop-status" class="${status.tone ? `feedback ${status.tone}` : "small"}" role="status">${status.text}</p>`;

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

function sourceItem(id: string): string {
  const ref = findRef(id);
  if (!ref) return "";
  return "url" in ref
    ? `<li><a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">${esc(ref.label)}</a></li>`
    : `<li>${esc(ref.label)}</li>`;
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
  const sourceIds = [...new Set([...refIdsOf(lesson), ...(lesson.lab ? LAB_REFS[lesson.lab] : [])])];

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

    ${lessonTextHtml(lesson)}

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
      <ul class="source-list">${sourceIds.map(sourceItem).join("")}</ul>
      <p class="small">Stand der Quellenprüfung: ${dateText(EDITORIAL_DATE)}. Studien ohne Link sind mit ihrer DOI genannt, weil wir keine Seite dazu automatisch prüfen konnten. Alle Fallgeschichten mit Alex, Sam, Kim, Toni, Renate und ihren Angehörigen sind erfunden.</p>
    </details>

    <nav class="lesson-nav" aria-label="Lektionsnavigation">
      ${prev ? `<button type="button" class="button secondary" data-open="${prev.id}">← ${esc(prev.title)}</button>` : "<span></span>"}
      ${next ? `<button type="button" class="button accent" data-open="${next.id}">${esc(next.title)} →</button>` : `<button type="button" class="button accent" id="finish-to-path">Zurück zur Übersicht</button>`}
    </nav>
  </article>`;
}

function renderReference(): string {
  return `<section>
    <h1>Nachschlagen, Hilfen &amp; Fachbegriffe</h1>
    <section class="panel">
      <h2 class="eyebrow-icon">${svgIcon("shield", 18)} Hilfe und Notruf in Deutschland</h2>
      <p class="small">Bei Lebensgefahr gilt immer die ${R.notruf}. Bist du unsicher, ob es ein Notfall ist, ruf sie an.</p>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Anlaufstelle</th>
              <th>Kontakt</th>
              <th>Erreichbarkeit</th>
              <th>Wofür?</th>
            </tr>
          </thead>
          <tbody>
            ${HELPLINES.map(
              (h) => `<tr>
                <td>${h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener noreferrer"><strong>${esc(h.name)}</strong></a>` : `<strong>${esc(h.name)}</strong>`}</td>
                <td><strong>${esc(h.contact)}</strong></td>
                <td>${h.is24_7 ? `<strong>Tag und Nacht</strong>${h.availability.length > 4 ? `, ${esc(h.availability.replace(/^24\/7,?\s*/, ""))}` : ""}` : esc(h.availability)}</td>
                <td>${esc(h.purpose)}</td>
              </tr>`,
            ).join("")}
          </tbody>
        </table>
      </div>
    </section>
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
      <h2 class="eyebrow-icon">${svgIcon("info", 18)} Datenschutz, Grenzen &amp; Umfang</h2>
      <p>Fortschritt und eigene Texte speichert die App nur in diesem Browserprofil (<code>localStorage</code>). Sie fragt nicht nach der Gesundheit deiner Eltern und vergibt keine persönlichen Punkte. Falls du ein Benutzerkonto mit anderen teilst, lösche am Ende Lernstand und Texte über „Lokalen Fortschritt zurücksetzen“ im Lernpfad.</p>
      <p>Dieses Lernpaket ersetzt keine ärztliche, psychotherapeutische oder rechtliche Beratung und stellt keine Diagnosen. Aussagen zum Recht gelten für Deutschland und wurden am ${dateText(RECHTSSTAND_GEPRUEFT)} geprüft. Leben deine Eltern im Ausland, gelten dort andere Regeln, und Notruf- und Beratungsnummern können anders lauten. Erkundige dich vor Ort. Verwandte Themen findest du in anderen Paketen: Herzinfarkt, Schlaganfall-Test, Blutdruck und Gleichgewicht in <strong>Gesunder Körper im Alltag</strong>, Papierkram und Aufbewahrungsfristen in <strong>Meister der Klarheit und Ordnung</strong>, eigene Erschöpfung und Erholung in <strong>Trägheit besiegen &amp; echte Erholung</strong>.</p>
      <p class="small">Umfang: ${STAGES.length} Lernbereiche, ${LESSONS.length} Lektionen, ${LAB_COUNT} Hauptlabore, ${CARD_COUNT} ZAM-Karten. Die Labore arbeiten mit erfundenen Fällen und gekennzeichneten Modellannahmen.</p>
    </section>
    <section class="panel">
      <h2>Quellen</h2>
      <p class="small">Die App und alle Übungen laufen vollständig offline. Verlinkte Quellen öffnen sich erst bei Klick im Browser.</p>
      <ul class="source-list">${SOURCES.map((s) => sourceItem(s.id)).join("")}</ul>
      <h3>Studien ohne frei prüfbare Seite</h3>
      <ul class="source-list">${STUDIES_WITHOUT_PAGE.map((s) => sourceItem(s.id)).join("")}</ul>
    </section>
  </section>`;
}

/**
 * Native <dialog> modal following Modern Web Guidance:
 * uses showModal(), closedby="any" (plus pointer-rect light-dismiss fallback
 * for browsers without closedBy), top-layer focus return and clean close handling.
 */
function openNativeDialog(title: string, bodyHtml: string): HTMLDialogElement {
  document.querySelectorAll<HTMLDialogElement>("dialog.app-dialog").forEach((existing) => {
    if (existing.open) existing.close();
    existing.remove();
  });
  const dialog = document.createElement("dialog");
  dialog.className = "app-dialog";
  dialog.setAttribute("closedby", "any");
  dialog.setAttribute("aria-labelledby", "dialog-title");
  dialog.innerHTML = `<h1 id="dialog-title">${esc(title)}</h1>${bodyHtml}`;

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    });
  }

  dialog.addEventListener("close", () => {
    dialog.returnValue = "";
    dialog.remove();
  });

  document.body.append(dialog);
  dialog.showModal();
  return dialog;
}

function showZamModal(): void {
  const req = zamEnrolRequest();
  const dialog = openNativeDialog(
    "Mit ZAM langfristig behalten",
    `<p>Die zugehörige ZAM-Zelle <strong>${esc(ZAM_CELL_TITLE)}</strong> festigt das Wissen aus ${STAGES.length} Lernbereichen mit ${CARD_COUNT} Wiederholungskarten in ${LESSONS.length} Atomen. Jede Karte führt zur passenden Lektion.</p>
    <div class="quote-box">${esc(req)}</div>
    <form method="dialog" class="self-actions">
      <button type="button" class="button accent" id="copy-zam" autofocus>Satz kopieren</button>
      <button type="submit" value="close" class="button secondary">Schließen</button>
    </form>
    <p class="small" id="copy-status" role="status"></p>`,
  );
  dialog.querySelector("#copy-zam")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(req);
      dialog.querySelector("#copy-status")!.textContent = "In die Zwischenablage kopiert.";
    } catch {
      dialog.querySelector("#copy-status")!.textContent = "Bitte markiere und kopiere den Satz selbst.";
    }
  });
}

function showResetModal(): void {
  const dialog = openNativeDialog(
    "Lokalen Fortschritt zurücksetzen?",
    `<p>Alle Schnellchecks, Werkstattabschlüsse, Selbsteinschätzungen und eigenen Texte in diesem Browserprofil werden gelöscht. Das lässt sich nicht rückgängig machen.</p>
    <p id="reset-error" class="feedback warn" role="alert" hidden></p>
    <form method="dialog" class="self-actions">
      <button type="submit" value="cancel" class="button secondary" autofocus>Abbrechen</button>
      <button type="button" class="button danger" id="confirm-reset">Alles löschen</button>
    </form>`,
  );
  dialog.querySelector("#confirm-reset")?.addEventListener("click", () => {
    const ok = resetStoredProgress();
    if (!ok) {
      const errEl = dialog.querySelector<HTMLElement>("#reset-error");
      if (errEl) {
        errEl.hidden = false;
        errEl.textContent =
          "Löschen konnte im lokalen Browserspeicher nicht bestätigt werden. Bitte versuche es erneut oder entferne die Website-Daten manuell über die Browser-Einstellungen.";
      }
      const btn = dialog.querySelector<HTMLButtonElement>("#confirm-reset");
      if (btn) btn.textContent = "Erneut versuchen";
      return;
    }
    progress = freshProgress();
    clearTransientUiState();
    dialog.close("delete");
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
    const incoming = loadProgress().progress;
    adoptProgress(mergeExternalProgress(progress, incoming));
    // Put back what an open tab with an earlier app version has just dropped.
    if (lacksEntries(incoming, progress) && !persist()) return;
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
