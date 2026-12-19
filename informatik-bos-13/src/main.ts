import {
  continuationLesson,
  findLessonById,
  lessonServesPath,
  nextLesson,
  previousLesson,
  stagesFor,
} from "./curriculum";
import { checkTask, type TaskResult, wrongAnswerHint } from "./exercises/checker";
import { esc, fmt, fmtUnit } from "./exercises/format";
import { quizOrder } from "./exercises/quiz-order";
import { createRng, seedFrom } from "./exercises/rng";
import {
  applyAction,
  computeReadouts,
  defaultLabValues,
  reachedGoals,
  withChanges,
} from "./lab/engine";
import type {
  DifficultyLevel,
  ExerciseTask,
  LabParam,
  LabValues,
  Lesson,
  Path,
  Stage,
} from "./model/types";
import { isPath, PATH_LABELS, PATHS } from "./model/types";
import {
  goalsReached,
  isLessonComplete,
  isQuizDone,
  isStageComplete,
  isTransferDone,
  type LearnerProgress,
  loadLearnerProgress,
  overallStats,
  resetLearnerProgress,
  saveLearnerProgress,
  solvedCount,
  stageStats,
  STORAGE_KEY,
} from "./storage/progress";
import { confirmReset, showStageCelebration, showZamDialog } from "./ui/dialogs";
import { modulePicker, planSummary, readModules, saveModules } from "./ui/modules";
import { showToast } from "./ui/toast";
import { lessonLink, parseTrainingDeepLink } from "./zam/zam-link";

type ActiveView = "path" | "lesson" | "formulas";

const PATH_KEY = "informatik_bos13_path";
const THEME_KEY = "informatik_bos13_theme";

class InformatikApp {
  private readonly modules = { W: readModules("W"), T: readModules("T") };
  private path: Path = readPath();
  private progress: LearnerProgress;
  private view: ActiveView = "path";
  private readonly labValues = new Map<string, LabValues>();
  private dragging: { handle: string; pointer: number } | null = null;
  private task: ExerciseTask | null = null;
  private taskLessonId = "";
  private taskGeneratorId = "";
  private taskLevel: DifficultyLevel = 1;
  private taskInputs: string[] = [];
  private taskWrongAttempts = 0;
  private taskTips = 0;
  private taskRevealed = false;
  private taskSolved = false;

  constructor() {
    this.progress = loadLearnerProgress();
    this.ensurePathLesson();
    this.applyTheme(readStoredTheme());
    this.applyDeepLink();
    this.setupHeader();
    this.syncHeader();
    this.render();
    window.addEventListener("hashchange", () => {
      if (this.applyDeepLink()) {
        this.syncHeader();
        this.render();
        window.scrollTo({ top: 0 });
      }
    });
    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      const incoming = loadLearnerProgress();
      this.progress = {
        ...incoming,
        activeLessonId: this.progress.activeLessonId,
        difficultyLevel: this.progress.difficultyLevel,
      };
      this.syncHeader();
      if (this.view === "path") this.render();
    });
  }

  /** Opens the lesson a ZAM card cites (`#lesson=<id>`, optionally `&level=2`). */
  private applyDeepLink(): boolean {
    const parsed = parseTrainingDeepLink(window.location.hash, window.location.search);
    let changed = false;
    if (parsed.level && parsed.level !== this.progress.difficultyLevel) {
      this.progress.difficultyLevel = parsed.level;
      this.resetTask();
      changed = true;
    }
    const linked = parsed.lessonId ? findLessonById(parsed.lessonId, this.path) ?? findLessonById(parsed.lessonId) : undefined;
    if (linked && parsed.lessonId) {
      if (!lessonServesPath(linked.lesson, this.path)) {
        this.setPath(PATHS.find((path) => lessonServesPath(linked.lesson, path)) ?? "W");
        changed = true;
      }
      if (parsed.lessonId !== this.progress.activeLessonId || this.view !== "lesson") {
        this.progress.activeLessonId = parsed.lessonId;
        this.view = "lesson";
        this.resetTask();
        changed = true;
      }
    }
    if (changed) saveLearnerProgress(this.progress);
    return changed;
  }

  private setPath(path: Path): void {
    this.path = path;
    try {
      localStorage.setItem(PATH_KEY, path);
    } catch {
      // A blocked storage backend still allows switching paths in this tab.
    }
  }

  private ensurePathLesson(): void {
    this.progress.activeLessonId = continuationLesson(this.progress.activeLessonId, this.path).id;
  }

  private setupHeader(): void {
    document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((button) => {
      button.addEventListener("click", () => {
        const view = button.dataset.view as ActiveView;
        this.switchView(view);
      });
    });
    document.querySelectorAll<HTMLButtonElement>("[data-level]").forEach((button) => {
      button.addEventListener("click", () => {
        const level = Number(button.dataset.level) === 2 ? 2 : 1;
        if (level === this.progress.difficultyLevel) return;
        this.progress.difficultyLevel = level;
        saveLearnerProgress(this.progress);
        this.resetTask();
        this.syncHeader();
        if (this.view === "lesson") this.render();
        showToast(
          level === 2
            ? "Level 2: Transferaufgaben ohne vorgegebene Hilfe."
            : "Level 1: Hinweise und Zwischenschritte helfen beim Lösen.",
          "info",
          2600,
        );
      });
    });
    document.getElementById("zam-btn")?.addEventListener("click", () => showZamDialog());
    document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme ?? systemTheme();
      const next = current === "dark" ? "light" : "dark";
      this.applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // ignore
      }
    });
  }

  private applyTheme(theme: "light" | "dark" | null): void {
    if (theme) document.documentElement.dataset.theme = theme;
    else delete document.documentElement.dataset.theme;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) meta.content = theme ?? "light dark";
  }

  private syncHeader(): void {
    document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.view === this.view);
    });
    document.querySelectorAll<HTMLButtonElement>("[data-level]").forEach((button) => {
      button.classList.toggle(
        "is-active",
        Number(button.dataset.level) === this.progress.difficultyLevel,
      );
    });
    const stats = overallStats(this.progress, stagesFor(this.path));
    const text = document.getElementById("header-progress-text");
    const bar = document.getElementById("header-progress-bar");
    if (text) text.textContent = `${stats.completed} / ${stats.total} Lektionen`;
    if (bar) bar.style.width = `${stats.percent}%`;
    const pill = document.getElementById("header-progress");
    if (pill)
      pill.title = `${stats.percent} % des Lernpfads, ${stats.completedStages} von ${stats.totalStages} Etappen abgeschlossen`;
  }

  private switchView(view: ActiveView): void {
    this.view = view;
    if (view === "lesson") {
      this.setLessonHash(this.progress.activeLessonId);
    } else if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    this.syncHeader();
    this.render();
  }

  private setLessonHash(lessonId: string): void {
    const target = `#lesson=${encodeURIComponent(lessonId)}`;
    if (window.location.hash !== target) {
      history.replaceState(null, "", target);
    }
  }

  private openLesson(lessonId: string): void {
    if (!findLessonById(lessonId, this.path)) return;
    this.progress.activeLessonId = lessonId;
    saveLearnerProgress(this.progress);
    this.resetTask();
    this.view = "lesson";
    this.setLessonHash(lessonId);
    this.syncHeader();
    this.render();
    window.scrollTo({ top: 0 });
  }

  private resetTask(): void {
    this.task = null;
    this.taskLessonId = "";
    this.taskInputs = [];
    this.taskWrongAttempts = 0;
    this.taskTips = 0;
    this.taskRevealed = false;
    this.taskSolved = false;
  }

  private render(): void {
    const host = document.getElementById("main-view-host");
    if (!host) return;
    if (this.view === "path") this.renderPath(host);
    else if (this.view === "lesson") this.renderLesson(host);
    else this.renderFormulas(host);
  }

  // ─── View 1: Lernpfad ───────────────────────────────────────────────────

  private renderPath(host: HTMLElement): void {
    const stats = overallStats(this.progress, stagesFor(this.path));
    const active = { lesson: continuationLesson(this.progress.activeLessonId, this.path) };

    host.innerHTML = `
      <div class="path">
        <section class="hero">
          <div class="hero-copy">
            <h2>Informatik 13 an der Berufsoberschule</h2>
            <p>Wähle deine Ausbildungsrichtung und finde die Module deines Kurses. In jeder Lektion kannst du ein Modell ausprobieren und Aufgaben auf zwei Stufen lösen.</p>
            <p class="muted">${this.path === "T"
              ? "In Technik sind Modellbildung und Simulation sowie Objektorientierte Analyse Pflicht. Deine Schule ergänzt 32 Stunden mit Wahlmodulen."
              : "Deine Schule wählt die Module für 56 Unterrichtsstunden frei aus. Der Lehrplan empfiehlt Objektorientierte Analyse."}</p>
            <div class="hero-row">
              <label class="track-select">Ausbildungsrichtung
                <select id="path-select" class="lesson-select">
                  ${PATHS.map((path) => `<option value="${path}" ${this.path === path ? "selected" : ""}>${PATH_LABELS[path]}</option>`).join("")}
                </select>
              </label>
              <button type="button" class="btn btn-primary" id="continue-btn">▶ Weiter mit ${esc(active.lesson.title)}</button>
            </div>
          </div>
          <div class="hero-stats">
            <div class="ring" style="--percent:${stats.percent}">
              <span>${stats.percent}%</span>
            </div>
            <p>${stats.completed} von ${stats.total} Lektionen<br>${stats.completedStages} von ${stats.totalStages} Etappen</p>
            <div class="badge-rack" aria-label="Abzeichen">
              ${stagesFor(this.path).map((stage) => {
                const stageDone = isStageComplete(this.progress, stage);
                return `<span class="badge ${stageDone ? "is-earned" : ""}" title="${esc(stage.badgeTitle)}">${stage.icon}</span>`;
              }).join("")}
            </div>
            <button type="button" class="btn btn-ghost btn-sm" id="reset-progress-btn">Fortschritt zurücksetzen</button>
          </div>
        </section>

        ${modulePicker(this.path, this.modules[this.path])}
        ${stagesFor(this.path).map((stage) => this.renderStageCard(stage)).join("")}
      </div>
    `;

    const picker = host.querySelector<HTMLElement>(".year-plan")!;
    const summary = picker.querySelector<HTMLElement>("#year-summary")!;
    picker.addEventListener("change", () => {
      const ids = Array.from(picker.querySelectorAll<HTMLInputElement>("input:checked:enabled"), (box) => box.value);
      this.modules[this.path] = ids;
      saveModules(this.path, ids);
      summary.innerHTML = planSummary(this.path, ids);
    });
    summary.addEventListener("click", (event) => {
      const button = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-go]") : null;
      if (button) document.getElementById(`stage-${button.dataset.go}`)?.focus();
    });
    host.querySelector<HTMLSelectElement>("#path-select")?.addEventListener("change", (event) => {
      const selector = event.currentTarget as HTMLSelectElement;
      if (!isPath(selector.value)) return;
      this.setPath(selector.value);
      this.progress.activeLessonId = stagesFor(this.path)[0].lessons[0].id;
      this.resetTask();
      saveLearnerProgress(this.progress);
      this.syncHeader();
      this.render();
      host.querySelector<HTMLSelectElement>("#path-select")?.focus();
    });
    host
      .querySelector("#continue-btn")
      ?.addEventListener("click", () => this.openLesson(active.lesson.id));
    host.querySelector("#reset-progress-btn")?.addEventListener("click", () => {
      confirmReset(() => {
        this.progress = resetLearnerProgress();
        for (const path of PATHS) {
          this.modules[path] = [];
          saveModules(path, []);
        }
        this.progress.activeLessonId = stagesFor(this.path)[0].lessons[0].id;
        this.labValues.clear();
        this.resetTask();
        this.syncHeader();
        this.render();
        showToast("Fortschritt zurückgesetzt.", "info");
      });
    });
    host.querySelectorAll<HTMLElement>("[data-open-lesson]").forEach((element) => {
      element.addEventListener("click", () => this.openLesson(element.dataset.openLesson ?? ""));
    });
  }

  private renderStageCard(stage: Stage): string {
    const stats = stageStats(this.progress, stage);
    const progressLabel = `${stats.completed} / ${stats.total}`;
    return `
      <section class="stage-card" id="stage-${stage.id}" tabindex="-1" data-lb="${stage.stageNumber}">
        <header class="stage-head">
          <span class="stage-icon" aria-hidden="true">${stage.icon}</span>
          <div>
            <h3>Etappe ${stage.module}: ${esc(stage.title)} <span class="chip ${stage.optional ? "" : "chip-track"}">${stage.optional ? "Wahlmodul" : "Pflichtmodul"}</span></h3>
            <p>${esc(stage.subtitle)} · <span class="muted">${esc(stage.lehrplanLabel)}</span></p>
          </div>
          <div class="stage-progress">
            <strong>${progressLabel}</strong>
            <div class="bar"><div style="width:${stats.percent}%"></div></div>
          </div>
        </header>
        <ol class="lesson-list">
          ${stage.lessons
            .map((lesson) => {
              const complete = isLessonComplete(this.progress, lesson);
              const transfer = isTransferDone(this.progress, lesson);
              const solved2 = solvedCount(this.progress, lesson.id, 2);
              const quiz = isQuizDone(this.progress, lesson.id);
              const goals = goalsReached(this.progress, lesson.id).length;
              const solved1 = solvedCount(this.progress, lesson.id, 1);
              return `
              <li class="lesson-row ${complete ? "is-complete" : ""} ${lesson.id === this.progress.activeLessonId ? "is-active" : ""}">
                <button type="button" class="lesson-link" data-open-lesson="${lesson.id}">
                  <span class="lesson-state" aria-hidden="true">${complete ? "✅" : "○"}</span>
                  <span class="lesson-text">
                    <strong>${esc(lesson.title)}</strong>
                    <small>${esc(lesson.subtitle)}</small>
                  </span>
                  <span class="lesson-meta">
                    <span class="chip chip-track">LB ${lesson.module}</span>
                    <span class="chip ${quiz ? "is-done" : ""}" title="Schnellcheck">❓</span>
                    <span class="chip ${goals === lesson.lab.goals.length ? "is-done" : ""}" title="Werkstattaufträge">🛠️ ${goals}/${lesson.lab.goals.length}</span>
                    <span class="chip ${solved1 >= lesson.requiredCorrect ? "is-done" : ""}" title="Aufgaben Level 1">🧮 ${Math.min(solved1, lesson.requiredCorrect)}/${lesson.requiredCorrect}</span>
                    <span class="chip ${transfer ? "is-done" : ""}" title="Aufgaben Level 2">🦅 ${Math.min(solved2, lesson.requiredCorrect)}/${lesson.requiredCorrect}</span>
                  </span>
                </button>
              </li>`;
            })
            .join("")}
        </ol>
      </section>
    `;
  }

  // ─── View 2: Lektion ────────────────────────────────────────────────────

  private renderLesson(host: HTMLElement): void {
    const found = findLessonById(this.progress.activeLessonId, this.path);
    if (!found) return;
    const { lesson } = found;
    const stage = stagesFor(this.path).find((entry) => entry.id === found.stage.id) ?? found.stage;
    const level = this.progress.difficultyLevel;
    const prev = previousLesson(lesson.id, this.path);
    const next = nextLesson(lesson.id, this.path);
    const quizDone = isQuizDone(this.progress, lesson.id);

    host.innerHTML = `
      <div class="lesson-grid" data-lb="${stage.stageNumber}">
        <section class="guide">
          <div class="stage-pill">${stage.icon} Etappe ${stage.module} · Lektion ${stage.lessons.findIndex((entry) => entry.id === lesson.id) + 1} von ${stage.lessons.length}</div>
          <h2 class="lesson-title">${esc(lesson.title)}</h2>
          <p class="lesson-subtitle">${esc(lesson.subtitle)}</p>
          <select id="lesson-select" class="lesson-select" aria-label="Lektion wählen">
            ${stagesFor(this.path).map(
              (st) =>
                `<optgroup label="Etappe ${st.module}: ${esc(st.title)}">${st.lessons
                  .map(
                    (l) =>
                      `<option value="${l.id}" ${l.id === lesson.id ? "selected" : ""}>${isLessonComplete(this.progress, l) ? "✓ " : ""}${esc(l.title)}</option>`,
                  )
                  .join("")}</optgroup>`,
            ).join("")}
          </select>
          <p class="lehrplan-tag"><span class="chip chip-track">LB ${lesson.module}</span> <span class="muted">${esc(lesson.lehrplan)}</span></p>

          <div class="why-box"><strong>Warum das wichtig ist:</strong> ${esc(lesson.whyItMatters)}</div>
          <div class="explanation">${lesson.explanationHtml}</div>

          <div class="formula-box">
            <h4>Merksatz und Fachbegriffe</h4>
            <dl>
              ${lesson.formulas.map((f) => `<div><dt>${esc(f.name)}</dt><dd><span class="formula">${f.html}</span>${f.quantities ? `<small>${esc(f.quantities)}</small>` : ""}</dd></div>`).join("")}
            </dl>
          </div>

          <div class="card quiz-card">
            <h4>❓ Schnellcheck ${quizDone ? "✅" : ""}</h4>
            <p class="quiz-question">${esc(lesson.quiz.question)}</p>
            <div class="quiz-options" id="quiz-options">
              ${quizOrder(lesson)
                .map(
                  (optionIndex, shown) =>
                    `<button type="button" class="quiz-option ${quizDone && optionIndex === lesson.quiz.correctIndex ? "is-correct" : ""}" data-quiz="${shown}" ${quizDone ? "disabled" : ""}>${esc(lesson.quiz.options[optionIndex])}</button>`,
                )
                .join("")}
            </div>
            <p class="quiz-feedback" id="quiz-feedback">${quizDone ? `✅ ${esc(lesson.quiz.explanation)}` : "Wähle eine Antwort. Erst denken, dann klicken."}</p>
          </div>

          <div class="card exercise-card" id="exercise-card"></div>

          <nav class="lesson-nav">
            <button type="button" class="btn btn-secondary btn-sm" id="prev-lesson-btn" ${prev ? "" : "disabled"}>← ${prev ? esc(prev.title) : "Anfang"}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="next-lesson-btn" ${next ? "" : "disabled"}>${next ? esc(next.title) : "Ende"} →</button>
          </nav>
        </section>

        <section class="lab-column">
          <div class="card lab-card" id="lab-card"></div>
          <div class="card status-card" id="status-card"></div>
          <div class="card zam-card">
            <h4>🧠 In ZAM behalten</h4>
            <p>Die ZAM-Karten zu dieser Lektion verlinken genau hierher: <code>${esc(lessonLink(lesson.id))}</code></p>
            <button type="button" class="btn btn-secondary btn-sm" id="lesson-zam-btn">So nimmst du die Zelle in ZAM auf</button>
          </div>
        </section>
      </div>
    `;

    host.querySelector<HTMLSelectElement>("#lesson-select")?.addEventListener("change", (event) => {
      this.openLesson((event.target as HTMLSelectElement).value);
    });
    host
      .querySelector("#prev-lesson-btn")
      ?.addEventListener("click", () => prev && this.openLesson(prev.id));
    host
      .querySelector("#next-lesson-btn")
      ?.addEventListener("click", () => next && this.openLesson(next.id));
    host.querySelector("#lesson-zam-btn")?.addEventListener("click", () => showZamDialog());
    host.querySelectorAll<HTMLButtonElement>("[data-quiz]").forEach((button) => {
      button.addEventListener("click", () => this.answerQuiz(lesson, Number(button.dataset.quiz)));
    });

    const labHost = host.querySelector<HTMLElement>("#lab-card");
    if (labHost) this.renderLab(labHost, lesson);
    const statusHost = host.querySelector<HTMLElement>("#status-card");
    if (statusHost) this.renderStatus(statusHost, lesson);
    if (this.taskLessonId !== lesson.id || this.taskLevel !== level || !this.task) {
      this.startTask(lesson, level);
    }
    const exerciseHost = host.querySelector<HTMLElement>("#exercise-card");
    if (exerciseHost) this.renderExercise(exerciseHost, lesson);
  }

  private answerQuiz(lesson: Lesson, shown: number): void {
    const feedback = document.getElementById("quiz-feedback");
    const buttons = document.querySelectorAll<HTMLButtonElement>("[data-quiz]");
    if (quizOrder(lesson)[shown] === lesson.quiz.correctIndex) {
      if (!isQuizDone(this.progress, lesson.id)) {
        this.progress.quizDone.push(lesson.id);
        this.afterProgressChange(lesson);
      }
      buttons.forEach((button) => {
        button.disabled = true;
        button.classList.toggle("is-correct", Number(button.dataset.quiz) === shown);
      });
      if (feedback) feedback.textContent = `✅ ${lesson.quiz.explanation}`;
      showToast("Schnellcheck richtig!", "success", 2200);
    } else {
      buttons[shown]?.classList.add("is-wrong");
      if (feedback)
        feedback.textContent =
          "Noch nicht. Lies die Erklärung oben noch einmal und versuche es erneut.";
    }
    this.refreshStatus(lesson);
  }

  // ─── Werkstatt ──────────────────────────────────────────────────────────

  private renderLab(container: HTMLElement, lesson: Lesson): void {
    const lab = lesson.lab;
    const values = this.labValues.get(lesson.id) ?? defaultLabValues(lab);
    this.labValues.set(lesson.id, values);
    const view = lab.view;
    const hasHandles = Object.keys(view.handles ?? {}).length > 0;

    container.innerHTML = `
      <div class="lab-head">
        <h4>🛠️ ${esc(lab.title)}</h4>
        <button type="button" class="btn btn-ghost btn-sm" id="lab-reset-btn" title="Alles auf den Anfang">↺ Neu</button>
      </div>
      <p class="lab-intro">${esc(lab.intro)}</p>
      ${hasHandles ? `<p class="lab-drag-hint">✋ Die runden Punkte in der Zeichnung kannst du ziehen.</p>` : ""}
      <div class="lab-visual" id="lab-visual"></div>
      ${lab.actions?.length ? `<div class="lab-actions">${lab.actions.map((action) => `<button type="button" class="btn btn-secondary btn-sm" data-action="${action.id}">${esc(action.label)}</button>`).join("")}</div>` : ""}
      <div class="lab-controls">
        ${lab.params.map((param) => controlHtml(param, values)).join("")}
      </div>
      <dl class="readouts" id="lab-readouts" aria-live="polite"></dl>
      <div class="goals">
        <h5>Werkstattaufträge</h5>
        <ul id="lab-goals">
          ${lab.goals.map((goal) => `<li data-goal="${goal.id}"><span class="goal-state">○</span> ${esc(goal.text)}</li>`).join("")}
        </ul>
      </div>
    `;

    const set = (changes: Partial<LabValues>) => {
      const current = this.labValues.get(lesson.id) ?? defaultLabValues(lab);
      this.labValues.set(lesson.id, withChanges(lab, current, changes));
      this.updateLab(container, lesson);
    };

    container
      .querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-param]")
      .forEach((input) => {
        const key = input.dataset.param ?? "";
        input.addEventListener("input", () => set({ [key]: Number(input.value) }));
        input.addEventListener("change", () => set({ [key]: Number(input.value) }));
      });
    container.querySelectorAll<HTMLButtonElement>("[data-action]").forEach((button) => {
      button.addEventListener("click", () => {
        const current = this.labValues.get(lesson.id) ?? defaultLabValues(lab);
        this.labValues.set(lesson.id, applyAction(lab, current, button.dataset.action ?? ""));
        this.updateLab(container, lesson);
      });
    });
    container.querySelector("#lab-reset-btn")?.addEventListener("click", () => {
      this.labValues.set(lesson.id, defaultLabValues(lab));
      this.updateLab(container, lesson);
    });

    const visual = container.querySelector<HTMLElement>("#lab-visual");
    if (visual && view.handles) {
      const handles = view.handles;
      const dragTo = (event: PointerEvent) => {
        if (!this.dragging) return;
        const spec = handles[this.dragging.handle];
        const svg = visual.querySelector("svg");
        const matrix = svg?.getScreenCTM();
        if (!spec || !svg || !matrix) return;
        const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
        const current = this.labValues.get(lesson.id) ?? defaultLabValues(lab);
        set(spec.drag({ x: point.x, y: point.y }, current));
      };
      visual.addEventListener("pointerdown", (event) => {
        const target = (event.target as Element).closest<SVGGElement>("[data-handle]");
        if (!target) return;
        event.preventDefault();
        this.dragging = { handle: target.dataset.handle ?? "", pointer: event.pointerId };
        visual.setPointerCapture(event.pointerId);
        visual.classList.add("is-dragging");
        dragTo(event);
      });
      visual.addEventListener("pointermove", (event) => {
        if (this.dragging?.pointer === event.pointerId) dragTo(event);
      });
      const stop = (event: PointerEvent) => {
        if (this.dragging?.pointer !== event.pointerId) return;
        this.dragging = null;
        visual.classList.remove("is-dragging");
        if (visual.hasPointerCapture(event.pointerId))
          visual.releasePointerCapture(event.pointerId);
      };
      visual.addEventListener("pointerup", stop);
      visual.addEventListener("pointercancel", stop);
      visual.addEventListener("keydown", (event) => {
        const target = (event.target as Element).closest<SVGGElement>("[data-handle]");
        const spec = target ? handles[target.dataset.handle ?? ""] : undefined;
        if (!target || !spec) return;
        const axis =
          event.key === "ArrowLeft" || event.key === "ArrowRight"
            ? spec.x
            : event.key === "ArrowUp" || event.key === "ArrowDown"
              ? spec.y
              : undefined;
        if (!axis) return;
        const param = lab.params.find((p) => p.key === axis);
        if (!param || param.type === "state") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" || event.key === "ArrowUp" ? 1 : -1;
        const current = this.labValues.get(lesson.id) ?? defaultLabValues(lab);
        set({ [axis]: stepParam(param, current[axis], direction) });
        visual.querySelector<SVGGElement>(`[data-handle="${target.dataset.handle}"]`)?.focus();
      });
    }
    this.updateLab(container, lesson);
  }

  private updateLab(container: HTMLElement, lesson: Lesson): void {
    const lab = lesson.lab;
    const values = this.labValues.get(lesson.id) ?? defaultLabValues(lab);
    const readouts = computeReadouts(lab, values);

    for (const param of lab.params) {
      if (param.type === "state") continue;
      const wrap = container.querySelector<HTMLElement>(`[data-wrap="${param.key}"]`);
      if (wrap) wrap.hidden = param.showIf ? !param.showIf(values) : false;
      const input = container.querySelector<HTMLInputElement | HTMLSelectElement>(
        `[data-param="${param.key}"]`,
      );
      if (input && input.value !== String(values[param.key]))
        input.value = String(values[param.key]);
      if (param.type !== "range") continue;
      const output = container.querySelector<HTMLOutputElement>(`[data-output="${param.key}"]`);
      if (output) output.textContent = fmtUnit(values[param.key], param.unit, param.digits ?? 0);
    }
    const visual = container.querySelector<HTMLElement>("#lab-visual");
    if (visual) {
      const focused = (document.activeElement as Element | null)
        ?.closest?.("[data-handle]")
        ?.getAttribute("data-handle");
      visual.innerHTML = lab.view.render(values, readouts);
      if (focused) visual.querySelector<SVGGElement>(`[data-handle="${focused}"]`)?.focus();
    }
    const list = container.querySelector<HTMLElement>("#lab-readouts");
    if (list) {
      list.innerHTML = lab.readouts
        .map((readout) => {
          const value = readouts[readout.key];
          const text =
            typeof value === "number"
              ? fmtUnit(value, readout.unit ?? "", readout.digits ?? 2)
              : String(value);
          return `<div class="${readout.emphasis ? "is-emphasis" : ""}"><dt>${esc(readout.label)}</dt><dd>${esc(text)}</dd></div>`;
        })
        .join("");
    }

    const reached = reachedGoals(lab, values, readouts).map((goal) => goal.id);
    const stored = goalsReached(this.progress, lesson.id);
    const newlyReached = reached.filter((id) => !stored.includes(id));
    if (newlyReached.length > 0) {
      this.progress.labGoals[lesson.id] = [...stored, ...newlyReached];
      for (const id of newlyReached) {
        const goal = lab.goals.find((g) => g.id === id);
        if (goal) showToast(`Werkstattauftrag erfüllt: ${goal.text}`, "success", 3200);
      }
      this.afterProgressChange(lesson);
    }
    const all = goalsReached(this.progress, lesson.id);
    container.querySelectorAll<HTMLElement>("[data-goal]").forEach((item) => {
      const id = item.dataset.goal ?? "";
      const done = all.includes(id);
      const now = reached.includes(id);
      item.classList.toggle("is-done", done);
      item.classList.toggle("is-now", now);
      const state = item.querySelector(".goal-state");
      if (state) state.textContent = done ? "✅" : now ? "◉" : "○";
    });
    this.refreshStatus(lesson);
  }

  // ─── Aufgaben ───────────────────────────────────────────────────────────

  private startTask(lesson: Lesson, level: DifficultyLevel): void {
    const counter = (this.progress.attempts[lesson.id] ?? 0) + 1;
    this.progress.attempts[lesson.id] = counter;
    saveLearnerProgress(this.progress);
    const completed = this.progress.solved[lesson.id]?.[level] ?? [];
    const remaining = lesson.exercises.filter((entry) => !completed.includes(entry.id));
    const available = remaining.length ? remaining : lesson.exercises;
    const generator = available[(counter - 1) % available.length];
    this.taskGeneratorId = generator.id;
    const rng = createRng(seedFrom(`${lesson.id}:${level}:${counter}`));
    const previousPrompt = this.taskLessonId === lesson.id && this.taskLevel === level
      ? this.task?.prompt
      : undefined;
    this.task = generator.make(rng, level, previousPrompt);
    this.taskLessonId = lesson.id;
    this.taskLevel = level;
    this.taskInputs = this.task.fields.map(() => "");
    this.taskWrongAttempts = 0;
    this.taskTips = 0;
    this.taskRevealed = false;
    this.taskSolved = false;
  }

  private renderExercise(container: HTMLElement, lesson: Lesson): void {
    const task = this.task;
    if (!task) return;
    const level = this.taskLevel;
    const solved = solvedCount(this.progress, lesson.id, level);
    const done = solved >= lesson.requiredCorrect;
    const locked = this.taskSolved || this.taskRevealed;
    container.innerHTML = `
      <div class="exercise-head">
        <h4>🧮 Aufgaben · ${level === 1 ? "Level 1: geführt" : "Level 2: Transfer"} ${done ? "✅" : ""}</h4>
        <span class="exercise-count">${Math.min(solved, lesson.requiredCorrect)} / ${lesson.requiredCorrect} gelöst${solved > lesson.requiredCorrect ? ` (+${solved - lesson.requiredCorrect})` : ""}</span>
      </div>
      <p class="task-prompt">${task.prompt}</p>
      ${task.given.length ? `<ul class="task-given">${task.given.map((line) => `<li>${line}</li>`).join("")}</ul>` : ""}
      ${level === 1 && task.formulaHint ? `<p class="task-hint">Hilfe: <span class="formula">${task.formulaHint}</span></p>` : ""}
      <form class="task-form" id="task-form">
        <div class="task-fields">
          ${task.fields
            .map((field, index) => {
              if (field.kind === "choice") {
                return `<fieldset class="task-choice" data-choice-field="${index}">
                  <legend>${field.label}</legend>
                  ${field.options.map((option, optionIndex) => `<button type="button" class="choice-btn ${this.taskInputs[index] === String(optionIndex) ? "is-selected" : ""}" data-option="${optionIndex}" ${locked ? "disabled" : ""}>${esc(option)}</button>`).join("")}
                </fieldset>`;
              }
              const isText = field.kind === "text";
              return `<label class="task-input ${isText ? "task-input-code" : ""}">
                <span class="task-label">${field.label}</span>
                <input type="text" inputmode="${isText ? "text" : "decimal"}" autocomplete="off" spellcheck="false" data-field="${index}" value="${esc(this.taskInputs[index] ?? "")}" placeholder="${isText ? esc(field.placeholder) : "z. B. 2,5"}" ${locked ? "disabled" : ""} />
                ${field.kind === "number" && field.unit ? `<span class="task-unit">${esc(field.unit)}</span>` : ""}
              </label>`;
            })
            .join("")}
        </div>
        <div class="task-buttons">
          <button type="submit" class="btn btn-primary" id="task-check-btn" ${locked ? "disabled" : ""}>Prüfen</button>
          <button type="button" class="btn btn-secondary" id="task-new-btn">Neue Aufgabe</button>
          <button type="button" class="btn btn-ghost btn-sm" id="task-tip-btn" ${locked || this.taskTips >= task.steps.length - 1 ? "hidden" : ""}>💡 Tipp</button>
          <button type="button" class="btn btn-ghost btn-sm" id="task-reveal-btn" ${locked ? "hidden" : ""}>Lösungsweg zeigen</button>
        </div>
      </form>
      <p class="task-feedback" id="task-feedback">${this.taskSolved ? "✅ Richtig!" : this.taskRevealed ? "Lösungsweg angezeigt. Diese Aufgabe zählt nicht, die nächste schon." : "Fülle alle Felder aus. Dezimalzahlen kannst du mit Komma schreiben, Groß- und Kleinschreibung zählt bei Texteingaben meist nicht."}</p>
      <div class="task-solution" id="task-solution" ${locked || this.taskTips > 0 ? "" : "hidden"}>
        <strong>${locked ? "Lösungsweg" : "Tipp"}</strong>
        <ol>${task.steps
          .slice(0, locked ? task.steps.length : this.taskTips)
          .map((step) => `<li>${step}</li>`)
          .join("")}</ol>
      </div>
    `;

    const form = container.querySelector<HTMLFormElement>("#task-form");
    container.querySelectorAll<HTMLInputElement>("[data-field]").forEach((input) => {
      input.addEventListener("input", () => {
        this.taskInputs[Number(input.dataset.field)] = input.value;
        input.classList.remove("is-wrong", "is-correct");
      });
    });
    container.querySelectorAll<HTMLElement>("[data-choice-field]").forEach((set) => {
      const index = Number(set.dataset.choiceField);
      set.querySelectorAll<HTMLButtonElement>("[data-option]").forEach((button) => {
        button.addEventListener("click", () => {
          this.taskInputs[index] = button.dataset.option ?? "";
          set.querySelectorAll("[data-option]").forEach((other) => {
            other.classList.toggle("is-selected", other === button);
          });
          set.classList.remove("is-wrong", "is-correct");
        });
      });
    });
    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      this.checkCurrentTask(lesson);
    });
    container.querySelector("#task-new-btn")?.addEventListener("click", () => {
      this.startTask(lesson, this.progress.difficultyLevel);
      this.renderExercise(container, lesson);
      container.querySelector<HTMLInputElement>("[data-field]")?.focus();
    });
    container.querySelector("#task-tip-btn")?.addEventListener("click", () => {
      this.taskTips = Math.min(this.taskTips + 1, task.steps.length - 1);
      this.renderExercise(container, lesson);
    });
    container.querySelector("#task-reveal-btn")?.addEventListener("click", () => {
      this.taskRevealed = true;
      this.renderExercise(container, lesson);
    });
  }

  private checkCurrentTask(lesson: Lesson): void {
    const task = this.task;
    const container = document.getElementById("exercise-card");
    const feedback = document.getElementById("task-feedback");
    if (!task || !container || !feedback) return;
    const result = checkTask(task, this.taskInputs);
    this.markFields(container, result);
    if (result.status === "invalid") {
      feedback.textContent = wrongAnswerHint(task, result);
      feedback.className = "task-feedback is-warning";
      return;
    }
    if (result.status === "correct") {
      this.taskSolved = true;
      const entry = this.progress.solved[lesson.id] ?? { 1: [], 2: [] };
      entry[this.taskLevel] = [...new Set([...entry[this.taskLevel], this.taskGeneratorId])];
      this.progress.solved[lesson.id] = entry;
      this.afterProgressChange(lesson);
      this.renderExercise(container, lesson);
      const count = solvedCount(this.progress, lesson.id, this.taskLevel);
      const firstNumber = task.fields.find((field) => field.kind === "number");
      showToast(
        count === lesson.requiredCorrect
          ? `Richtig! ${lesson.requiredCorrect} Aufgaben auf Level ${this.taskLevel} gelöst.`
          : firstNumber && firstNumber.kind === "number" && task.fields.length === 1
            ? `Richtig! ${fmt(firstNumber.answer, firstNumber.digits)}${firstNumber.unit ? ` ${firstNumber.unit}` : ""}`
            : "Richtig!",
        "success",
        2600,
      );
      this.refreshStatus(lesson);
      return;
    }
    this.taskWrongAttempts += 1;
    feedback.textContent = `❌ ${wrongAnswerHint(task, result)}${this.taskWrongAttempts >= 2 ? " Ein Tipp zeigt dir den nächsten Schritt." : ""}`;
    feedback.className = "task-feedback is-warning";
    const tip = container.querySelector<HTMLButtonElement>("#task-tip-btn");
    if (tip && this.taskWrongAttempts >= 2) tip.classList.add("btn-secondary");
  }

  private markFields(container: HTMLElement, result: TaskResult): void {
    result.fields.forEach((field, index) => {
      const element =
        container.querySelector<HTMLElement>(`[data-field="${index}"]`) ??
        container.querySelector<HTMLElement>(`[data-choice-field="${index}"]`);
      if (!element) return;
      element.classList.toggle("is-correct", field.status === "correct");
      element.classList.toggle("is-wrong", field.status === "wrong");
    });
  }

  // ─── Status und Abschluss ───────────────────────────────────────────────

  private renderStatus(container: HTMLElement, lesson: Lesson): void {
    container.innerHTML = `<h4>Lektion abschließen</h4><ul class="status-list" id="status-list"></ul><p class="status-done" id="status-done" hidden>🎉 Lektion abgeschlossen. ${esc(lesson.celebrationMessage)}</p>`;
    this.refreshStatus(lesson);
  }

  private refreshStatus(lesson: Lesson): void {
    const list = document.getElementById("status-list");
    const done = document.getElementById("status-done");
    if (!list || !done) return;
    const quiz = isQuizDone(this.progress, lesson.id);
    const goals = goalsReached(this.progress, lesson.id).length;
    const total = lesson.lab.goals.length;
    const solved1 = solvedCount(this.progress, lesson.id, 1);
    const solved2 = solvedCount(this.progress, lesson.id, 2);
    const item = (ok: boolean, text: string) =>
      `<li class="${ok ? "is-done" : ""}"><span>${ok ? "✅" : "○"}</span> ${text}</li>`;
    list.innerHTML =
      item(quiz, "Schnellcheck richtig beantwortet") +
      item(goals === total, `Werkstattaufträge erfüllt (${goals} von ${total})`) +
      item(
        solved1 >= lesson.requiredCorrect,
        `${lesson.requiredCorrect} Aufgaben auf Level 1 gelöst (${Math.min(solved1, lesson.requiredCorrect)} von ${lesson.requiredCorrect})`,
      ) +
      item(
        solved2 >= lesson.requiredCorrect,
        `🦅 ${lesson.requiredCorrect} Transferaufgaben auf Level 2 (${Math.min(solved2, lesson.requiredCorrect)} von ${lesson.requiredCorrect})`,
      );
    done.hidden = !isLessonComplete(this.progress, lesson);
  }

  private afterProgressChange(lesson: Lesson): void {
    saveLearnerProgress(this.progress);
    this.syncHeader();
    const stage = stagesFor(this.path).find((entry) => entry.id === lesson.stageId);
    if (!stage) return;
    if (
      isStageComplete(this.progress, stage) &&
      !this.progress.celebratedStageIds.includes(stage.id)
    ) {
      this.progress.celebratedStageIds.push(stage.id);
      saveLearnerProgress(this.progress);
      window.setTimeout(() => showStageCelebration(stage, () => this.syncHeader()), 400);
    }
    if (
      isLessonComplete(this.progress, lesson) &&
      !this.progress.celebratedLessonIds.includes(lesson.id)
    ) {
      this.progress.celebratedLessonIds.push(lesson.id);
      saveLearnerProgress(this.progress);
      showToast(`Lektion abgeschlossen: ${lesson.title}`, "success", 4000);
    }
  }

  // ─── View 3: Formelsammlung ─────────────────────────────────────────────

  private renderFormulas(host: HTMLElement): void {
    host.innerHTML = `
      <div class="formulas">
        <section class="hero hero-compact">
          <div class="hero-copy">
            <h2>Merksätze und Fachbegriffe · Informatik 13 BOS</h2>
            <p>Die Merksätze und Fachbegriffe aus deinem Lernpfad. Jede Zeile führt direkt zur Lektion mit Werkstatt und Aufgaben.</p>
          </div>
        </section>
        ${stagesFor(this.path).map(
          (stage) => `
          <section class="stage-card" id="stage-${stage.id}" tabindex="-1" data-lb="${stage.stageNumber}">
            <header class="stage-head"><span class="stage-icon" aria-hidden="true">${stage.icon}</span><div><h3>Etappe ${stage.module}: ${esc(stage.title)}</h3><p class="muted">${esc(stage.lehrplanLabel)}</p></div></header>
            <table class="formula-table">
              <thead><tr><th>Merksatz / Fachbegriff</th><th>Lektion</th></tr></thead>
              <tbody>
                ${stage.lessons
                  .flatMap((lesson) =>
                    lesson.formulas.map(
                      (formula) => `<tr>
                        <td><strong>${esc(formula.name)}</strong><br><span class="formula">${formula.html}</span></td>
                        <td><button type="button" class="btn btn-ghost btn-sm" data-open-lesson="${lesson.id}">${esc(lesson.title)}</button></td>
                      </tr>`,
                    ),
                  )
                  .join("")}
              </tbody>
            </table>
          </section>`,
        ).join("")}
      </div>
    `;
    host.querySelectorAll<HTMLElement>("[data-open-lesson]").forEach((element) => {
      element.addEventListener("click", () => this.openLesson(element.dataset.openLesson ?? ""));
    });
  }
}

/** The slider or choice for one parameter; state has no control. */
function controlHtml(param: LabParam, values: LabValues): string {
  if (param.type === "state") return "";
  if (param.type === "choice") {
    return `<label class="lab-control" data-wrap="${param.key}">
      <span class="lab-label">${esc(param.label)}</span>
      <select data-param="${param.key}">
        ${param.options.map((option) => `<option value="${option.value}" ${option.value === values[param.key] ? "selected" : ""}>${esc(option.label)}</option>`).join("")}
      </select>
    </label>`;
  }
  return `<label class="lab-control" data-wrap="${param.key}">
    <span class="lab-label">${esc(param.label)} <output data-output="${param.key}">${fmtUnit(values[param.key], param.unit, param.digits ?? 0)}</output></span>
    <input type="range" data-param="${param.key}" min="${param.min}" max="${param.max}" step="${param.step}" value="${values[param.key]}" />
  </label>`;
}

/** One arrow-key step: the next slider position, or the next option of a choice. */
function stepParam(
  param: Exclude<LabParam, { type: "state" }>,
  value: number,
  direction: number,
): number {
  if (param.type === "range") return value + direction * param.step;
  const index = param.options.findIndex((option) => option.value === value);
  const next = Math.min(param.options.length - 1, Math.max(0, index + direction));
  return param.options[next].value;
}

function systemTheme(): "light" | "dark" {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function readStoredTheme(): "light" | "dark" | null {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export const app = new InformatikApp();

function readPath(): Path {
  try {
    const stored = localStorage.getItem(PATH_KEY);
    return isPath(stored) ? stored : "W";
  } catch {
    return "W";
  }
}
