import "./styles.css";
import {
  CURRICULUM_URLS,
  EDITORIAL_DATE,
  findLesson,
  LESSONS,
  PATHS,
  SOURCES,
  stageOf,
  stagesOf,
  TRACK_LABELS,
  TRACK_SHORT,
} from "./curriculum";
import {
  type Attempt,
  createAttempt,
  revealAttempt,
  skipAttempt,
  submitAttempt,
} from "./exercises/attempt";
import { esc, fmt, rich, shuffle } from "./format";
import { bindLab, goalsOf, labHtml } from "./labs";
import type { Lesson, Stage, Track } from "./model/types";
import { TRACKS } from "./model/types";
import {
  completion,
  freshProgress,
  goalKey,
  isComplete,
  keyOf,
  loadProgress,
  noteDocumented,
  saveProgress,
} from "./storage/progress";
import {
  canAcceptSelfAssessment,
  checkCase,
  checkWorkshop,
  initialOrder,
  moveEntry,
  shownOptions,
} from "./workshop";
import { parseTrainingDeepLink, zamEnrolRequest } from "./zam/zam-link";

const THEME_KEY = "wr_gy13_academy_theme";
const themeOptions = { system: "System", light: "Hell", dark: "Dunkel" };

function applyTheme(theme: string | null) {
  const mode = theme === "light" || theme === "dark" ? theme : "system";
  if (mode === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = mode;
  return mode;
}

try {
  applyTheme(localStorage.getItem(THEME_KEY));
} catch {
  // A locked browser ignores saved options and follows its system setting.
}

const loaded = loadProgress();
const p = loaded.progress;
let persistent = loaded.persistent;
const attempts = new Map<string, Attempt>();
const orders = new Map<string, number[]>();
let view: "lesson" | "map" = "lesson";
/** On a narrow screen the lesson list sits behind a button and closes after a choice. */
let menuOpen = false;

const $ = <T extends Element = HTMLElement>(selector: string): T => {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Bedienelement fehlt: ${selector}`);
  return element;
};
const app = $("#app");

function persist() {
  persistent = saveProgress(p);
  const warning = document.querySelector<HTMLElement>("#storage-warning");
  if (warning) warning.hidden = persistent;
}
function addOnce(list: string[], id: string) {
  if (!list.includes(id)) list.push(id);
}
const isFresh = () =>
  !p.quiz.length && !p.workshop.length && !p.casework.length && !p.goals.length && !p.assessed.length;

/** The lessons of the learner's own Fachlehrplan, in its order. */
const path = () => PATHS[p.track];

/** A lesson outside the chosen plan (for example from a ZAM card) switches to the plan that teaches it. */
function followLesson(id: string) {
  const lesson = findLesson(id);
  if (!lesson) return;
  if (!lesson.places[p.track]) p.track = lesson.tracks?.[0] ?? p.track;
  p.active = id;
}

function deepLink() {
  const link = parseTrainingDeepLink(location.hash, location.search);
  if (link.lessonId && findLesson(link.lessonId)) {
    followLesson(link.lessonId);
    view = "lesson";
  }
  if (link.level) p.level = link.level;
}
if (!location.hash && isFresh()) view = "map";
deepLink();

function navigate(id: string) {
  if (!findLesson(id)) return;
  followLesson(id);
  view = "lesson";
  menuOpen = false;
  history.replaceState(null, "", `#lesson=${encodeURIComponent(id)}`);
  persist();
  render();
  $("#lesson").focus();
  window.scrollTo({ top: 0, behavior: "instant" });
}

const lessonsOf = (stage: Stage) =>
  path().filter((l) => stage.units.includes(l.places[p.track] ?? ""));
function stageDone(stage: Stage) {
  const entries = lessonsOf(stage);
  return { done: entries.filter((l) => isComplete(p, l.id)).length, total: entries.length };
}

function switchTrack(track: Track) {
  if (track === p.track) return;
  p.track = track;
  if (!findLesson(p.active)?.places[track]) {
    p.active = path()[0].id;
    if (view === "lesson") {
      const url = new URL(location.href);
      url.searchParams.delete("lesson");
      url.hash = `lesson=${p.active}`;
      history.replaceState(null, "", url);
    }
  }
  persist();
  render();
}

/** A short, non-blocking message that confirms an achievement. */
function celebrate(message: string) {
  const host = $("#celebrate");
  host.textContent = message;
  host.classList.remove("show");
  void host.offsetWidth;
  host.classList.add("show");
}

function render() {
  const lesson = findLesson(p.active) ?? path()[0];
  const c = completion(p);
  const visible = path();
  const stage = stageOf(lesson, p.track);
  app.innerHTML = `<a class="skip-link" href="#lesson">Zum Lerninhalt</a>
    <header class="topbar"><a class="brand" href="https://academy.zam-os.org/">ZAM <span>ACADEMY</span></a><span class="course-label">Bayern · Gymnasium · ${esc(TRACK_SHORT[p.track])}</span><button id="menu-button" class="quiet menu-only" aria-controls="sidebar" aria-expanded="${menuOpen}">☰ Lernpfad ${c.done}/${c.total}</button><button id="map-button" class="quiet">🗺️ Lernlandkarte</button><button id="sources-button" class="quiet">Quellen & Praxis</button><select id="theme" aria-label="Farbschema">${Object.entries(themeOptions).map(([id, label]) => `<option value="${id}" ${id === (document.documentElement.dataset.theme ?? "system") ? "selected" : ""}>${label}</option>`).join("")}</select></header>
    <div class="shell"><aside id="sidebar" class="sidebar ${menuOpen ? "open" : ""}" aria-label="Lernpfad"><div class="sidebar-heading"><span class="eyebrow">Dein Lernpfad</span><h1>Wirtschaft <span>&amp;</span> Recht 13</h1><label class="small track-select">Anforderungsniveau <select id="track">${TRACKS.map((t) => `<option value="${t}" ${t === p.track ? "selected" : ""}>${esc(TRACK_LABELS[t])}</option>`).join("")}</select></label></div>
      <div class="progress-box"><div><strong id="progress-count">${c.done} / ${c.total}</strong><span>Lektionen</span></div><progress id="progress" max="${c.total}" value="${c.done}" aria-label="Abgeschlossene Lektionen"></progress></div>
      <nav>${stagesOf(p.track).map((s) => {
        const entries = lessonsOf(s);
        if (!entries.length) return "";
        const d = stageDone(s);
        return `<details class="stage" data-lb="${s.accent}" ${s === stage ? "open" : ""}><summary><span class="stage-glyph" aria-hidden="true">${s.glyph}</span><span class="stage-name">${esc(s.title)}</span><span class="stage-count">${d.done}/${d.total}</span></summary>${entries
          .map(
            (l) =>
              `<button class="lesson-link ${l.id === lesson.id && view === "lesson" ? "active" : ""}" data-lesson="${l.id}" ${l.id === lesson.id && view === "lesson" ? 'aria-current="step"' : ""}><span class="lesson-dot" aria-hidden="true">${isComplete(p, l.id) ? "✓" : "·"}</span>${esc(l.title)}</button>`,
          )
          .join("")}</details>`;
      }).join("")}</nav>
      <p class="small">${visible.length} Lektionen in diesem Lernpfad, ${LESSONS.length} im ganzen Paket<br>Ohne Anmeldung. Lokal gespeichert.</p></aside>
    <main id="lesson" tabindex="-1" data-lb="${view === "map" ? 0 : stage.accent}"><div id="storage-warning" class="notice" ${persistent ? "hidden" : ""}>Dieser Browser erlaubt das Speichern gerade nicht. Du kannst weiterlernen; dein Fortschritt bleibt nur bis zum Schließen erhalten.</div>
    ${view === "map" ? mapHtml() : lessonHtml(lesson)}${footerHtml()}</main></div><div id="celebrate" class="celebrate" role="status" aria-live="polite"></div>`;
  document.querySelectorAll<HTMLButtonElement>("[data-lesson]").forEach((b) => {
    b.addEventListener("click", () => navigate(b.dataset.lesson ?? ""));
  });
  $("#menu-button").addEventListener("click", () => {
    menuOpen = !menuOpen;
    $("#sidebar").classList.toggle("open", menuOpen);
    $("#menu-button").setAttribute("aria-expanded", String(menuOpen));
  });
  $("#map-button").addEventListener("click", () => {
    view = "map";
    menuOpen = false;
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  $<HTMLSelectElement>("#theme").addEventListener("change", (event) => {
    const mode = applyTheme((event.target as HTMLSelectElement).value);
    try {
      if (mode === "system") localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, mode);
    } catch {
      // The selected palette still works on this page without storage.
    }
  });
  $("#sources-button").addEventListener("click", () => {
    const d = $<HTMLDetailsElement>("#practice-note");
    d.open = true;
    d.scrollIntoView({ behavior: "smooth" });
  });
  $<HTMLSelectElement>("#track").addEventListener("change", (e) => {
    switchTrack((e.target as HTMLSelectElement).value === "eA" ? "eA" : "gA");
  });
  document.querySelectorAll<HTMLButtonElement>("[data-track]").forEach((b) => {
    b.addEventListener("click", () => switchTrack(b.dataset.track === "eA" ? "eA" : "gA"));
  });
  bindNote();
  $("#reset-progress").addEventListener("click", resetProgress);
  if (view === "map") return;
  $("#level").addEventListener("change", (e) => {
    p.level = (e.target as HTMLSelectElement).value === "2" ? 2 : 1;
    persist();
    render();
  });
  $("#next").addEventListener("click", () => {
    const index = visible.findIndex((l) => l.id === lesson.id);
    navigate(visible[(index + 1) % visible.length].id);
  });
  bindQuiz(lesson);
  bindWorkshop(lesson);
  bindCase(lesson);
  bindWriting(lesson);
  if (lesson.practice) bindPractice(lesson);
  if (lesson.lab) bindLab(lesson, p, () => afterProgress(lesson));
  updateEvidence();
}

/** Saves and, when a lesson or a whole Lernbereich just became complete, says so. */
function afterProgress(lesson: Lesson, wasComplete = false) {
  persist();
  const nowComplete = isComplete(p, lesson.id);
  updateEvidence();
  if (nowComplete && !wasComplete) {
    const stage = stageOf(lesson, p.track);
    const d = stageDone(stage);
    celebrate(
      d.done === d.total
        ? `${stage.glyph} Lernbereich „${stage.title}“ geschafft!`
        : `✓ Lektion geschafft: ${lesson.title}`,
    );
  }
}

function mapHtml(): string {
  const c = completion(p);
  const cards = stagesOf(p.track)
    .map((s) => {
      const entries = lessonsOf(s);
      const d = stageDone(s);
      const percent = d.total ? Math.round((d.done / d.total) * 100) : 0;
      return `<section class="map-card" data-lb="${s.accent}"><div class="map-head"><span class="map-glyph" aria-hidden="true">${s.glyph}</span><div><h2>LB ${esc(s.units.join(" und "))} · ${esc(s.title)}</h2><p>${esc(s.subtitle)}${s.hours ? ` · ${s.hours} Std.` : ""}</p></div><span class="ring" style="--pct:${percent}" role="img" aria-label="${percent} Prozent geschafft"><b>${d.done}/${d.total}</b></span></div>
        <ul class="map-lessons">${entries.map((l) => `<li><button data-lesson="${l.id}" class="map-lesson ${isComplete(p, l.id) ? "done" : ""}"><span aria-hidden="true">${isComplete(p, l.id) ? "✓" : "·"}</span>${esc(l.title)}</button></li>`).join("")}</ul></section>`;
    })
    .join("");
  const next = path().find((l) => !isComplete(p, l.id));
  const chooser = `<div class="track-chooser" role="group" aria-label="Anforderungsniveau wählen">${TRACKS.map((t) => `<button type="button" class="${t === p.track ? "primary" : "quiet"}" data-track="${t}" aria-pressed="${t === p.track}">${esc(TRACK_LABELS[t])}</button>`).join("")}</div>`;
  return `<div class="hero"><span class="eyebrow">Lernlandkarte</span><h2>Dein Weg durch Wirtschaft und Recht 13</h2><p>Beide Pfade verbinden Kaufrecht, Strafrecht, Geldpolitik und Außenwirtschaft. Im erhöhten Niveau kommen unter anderem weitere Vertragstypen, Unmöglichkeit, AGB, Rechtfertigungsgründe, Spieltheorie und vernetzte Problemlösungen dazu.</p>${chooser}<p>${c.total} Lektionen. ${c.done ? `Bisher geschafft: ${c.done}.` : "Starte, wo du willst."}</p>${next ? `<button class="primary" data-lesson="${next.id}">${c.done ? "Weiterlernen" : "Los geht’s"}: ${esc(next.title)} →</button>` : '<p class="notice">Alle Lektionen sind geschafft. Wiederhole mit ZAM, was du behalten willst.</p>'}</div><div class="map-grid">${cards}</div>`;
}

function termsHtml(terms: Lesson["terms"]) {
  if (!terms.length) return "";
  return `<dl class="terms">${terms.map(({ term, text }) => `<div><dt>${esc(term)}</dt><dd>${rich(text)}</dd></div>`).join("")}</dl>`;
}

function lessonHtml(lesson: Lesson): string {
  const stage = stageOf(lesson, p.track);
  const advanced = p.track === "eA" ? lesson.advanced : undefined;
  return `<div class="lesson-band"><span class="band-glyph" aria-hidden="true">${stage.glyph}</span><div><span class="eyebrow">Lernbereich ${esc(lesson.places[p.track] ?? String(stage.lb))} · ${esc(stage.title)}</span><h2 class="lesson-title">${esc(lesson.title)}</h2></div><label class="level-switch">Übungsniveau <select id="level"><option value="1" ${p.level === 1 ? "selected" : ""}>1 · Mit Leitfragen</option><option value="2" ${p.level === 2 ? "selected" : ""}>2 · Übertragen</option></select></label></div>
    <p class="lehrplan-tag">${(lesson.tracks ?? []).map((t) => `<span class="chip">${esc(TRACK_SHORT[t])}</span>`).join("")}<span>${esc(lesson.lehrplan ?? "")}</span></p>
    <p class="intro">${esc(lesson.intro)}</p>
    <div class="reading">${lesson.paragraphs.map((x) => `<p>${rich(x)}</p>`).join("")}</div>
    ${lesson.visual ? visualHtml(lesson.visual) : ""}
    ${termsHtml(lesson.terms)}
    ${advanced ? `<section class="panel advanced-lesson"><div class="eyebrow">Vertiefung · eA</div><h3>${esc(advanced.title)}</h3><div class="reading">${advanced.paragraphs.map((text) => `<p>${rich(text)}</p>`).join("")}</div>${termsHtml(advanced.terms)}</section>` : ""}
    ${(lesson.law ?? []).map((l) => `<aside class="law"><span class="law-tag">Im Gesetz</span><strong>${esc(l.ref)}</strong><p>${rich(l.text)}</p>${l.url ? `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">Gesetzestext öffnen ↗</a>` : ""}</aside>`).join("")}
    <div class="takeaway"><span>Zum Mitnehmen</span><p>${rich(lesson.takeaway)}</p></div>
    <div class="evidence" id="evidence"></div>
    ${quizHtml(lesson)}${lesson.lab ? labHtml(lesson, p) : ""}${workshopHtml(lesson)}${caseHtml(lesson)}${lesson.practice ? practiceHtml(lesson) : ""}${writingHtml(lesson)}
    <div class="lesson-end"><p id="completion-note"></p><button id="next" class="primary">Nächste Lektion →</button></div>
    <details class="source-details"><summary>Quellen zu dieser Lektion</summary><ul>${lesson.sourceIds
      .map((id) => {
        const s = SOURCES.find((x) => x.id === id);
        return s
          ? `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`
          : "";
      })
      .join(
        "",
      )}</ul><p class="small">Lehrplan- und Quellenabgleich: ${EDITORIAL_DATE}. Alle Fälle, Namen und Zahlen sind eigens verfasste Lernbeispiele. Gesetzestexte werden sinngemäß wiedergegeben; maßgeblich ist der Gesetzestext selbst.</p></details>`;
}

function visualHtml(visual: NonNullable<Lesson["visual"]>): string {
  const comparison = visual.layout === "comparison";
  const list = comparison ? "ul" : "ol";
  return `<figure class="lesson-visual ${comparison ? "comparison" : "sequence"}"><figcaption>${esc(visual.title)}</figcaption><${list}>${visual.steps.map((step) => `<li>${esc(step)}</li>`).join("")}</${list}></figure>`;
}

function updateEvidence() {
  const l = findLesson(p.active) ?? path()[0],
    c = completion(p);
  const goals = goalsOf(l);
  const reachedGoals = goals.filter((g) => p.goals.includes(goalKey(l.id, g.id))).length;
  const flags: Array<[string, boolean]> = [
    ["Schnellcheck", p.quiz.includes(l.id)],
    ...(l.lab ? ([[`Laboraufträge ${reachedGoals}/${goals.length}`, reachedGoals === goals.length]] as Array<[string, boolean]>) : []),
    ["Sortieren", p.workshop.includes(l.id)],
    ["Fall gelöst", p.casework.includes(l.id)],
    ...([1, 2] as const).flatMap((level): Array<[string, boolean]> => {
      const key = keyOf(l.id, level);
      const solved = p.solved[key] ?? 0;
      const writing: [string, boolean] = [`Begründung · Niveau ${level}`, p.assessed.includes(key)];
      return l.practice ? [[`Gerechnet · Niveau ${level}: ${solved}/3`, solved >= 3], writing] : [writing];
    }),
  ];
  const evidence = document.querySelector("#evidence");
  if (!evidence) return;
  evidence.innerHTML = flags
    .map(
      ([label, done]) =>
        `<span class="${done ? "done" : ""}">${done ? "✓" : "○"} ${esc(label)}</span>`,
    )
    .join("");
  $("#progress-count").textContent = `${c.done} / ${c.total}`;
  $("#menu-button").textContent = `☰ Lernpfad ${c.done}/${c.total}`;
  $<HTMLProgressElement>("#progress").value = c.done;
  $("#completion-note").textContent = isComplete(p, l.id)
    ? "Diese Lektion ist abgeschlossen."
    : `Für den Abschluss: ${["Schnellcheck", l.lab ? "alle Laboraufträge" : "", "Sortieren", "den Fall", l.practice ? "je drei selbst gerechnete Aufgaben auf Niveau 1 und 2" : "", "eigene Begründung auf beiden Niveaus"].filter(Boolean).join(", ")}.`;
  document.querySelectorAll<HTMLButtonElement>("[data-lesson]").forEach((b) => {
    const dot = b.querySelector(".lesson-dot");
    if (dot) dot.textContent = isComplete(p, b.dataset.lesson ?? "") ? "✓" : "·";
  });
}

function quizHtml(l: Lesson) {
  const options = shuffle([l.quiz.answer, ...l.quiz.wrong], l.id);
  return `<section class="panel"><div class="eyebrow">Abrufen</div><h2>Schnellcheck</h2><form id="quiz"><fieldset><legend>${esc(l.quiz.question)}</legend>${options.map((option, i) => `<label class="option"><input type="radio" name="quiz" value="${i}"> <span>${esc(option)}</span></label>`).join("")}</fieldset><button type="submit">Antwort prüfen</button></form><p id="quiz-feedback" class="feedback" role="status"></p></section>`;
}
function bindQuiz(l: Lesson) {
  $("#quiz").addEventListener("submit", (e) => {
    e.preventDefault();
    const checked = document.querySelector<HTMLInputElement>('input[name="quiz"]:checked');
    if (!checked) {
      $("#quiz-feedback").textContent = "Wähle zuerst eine Antwort.";
      return;
    }
    const right =
      shuffle([l.quiz.answer, ...l.quiz.wrong], l.id)[Number(checked.value)] === l.quiz.answer;
    if (right) {
      const was = isComplete(p, l.id);
      addOnce(p.quiz, l.id);
      afterProgress(l, was);
    }
    $("#quiz-feedback").textContent =
      `${right ? "Richtig." : "Prüfe noch einmal."} ${l.quiz.explanation}`;
  });
}

function workshopHtml(l: Lesson) {
  const w = l.workshop;
  const head = `<section class="panel"><div class="eyebrow">${w.kind === "timeline" ? "Ordnen" : "Zuordnen"}</div><h2>${esc(w.title)}</h2><p>${esc(w.instruction)}</p>`;
  if (w.kind === "timeline") {
    const order = orders.get(l.id) ?? initialOrder(w, l.id);
    orders.set(l.id, order);
    return `${head}<ol class="order-list" id="workshop">${order
      .map(
        (entry, position) =>
          `<li class="order-item"><div class="order-row"><span>${esc(w.entries[entry].text)}</span><span class="order-buttons"><button type="button" class="quiet" data-move="${position}:-1" aria-label="Eintrag nach oben" ${position === 0 ? "disabled" : ""}>↑</button><button type="button" class="quiet" data-move="${position}:1" aria-label="Eintrag nach unten" ${position === order.length - 1 ? "disabled" : ""}>↓</button></span></div><p class="small" id="case-feedback-${position}"></p></li>`,
      )
      .join("")}</ol><button type="button" id="check-order">Reihenfolge prüfen</button><p id="workshop-feedback" role="status"></p></section>`;
  }
  return `${head}<form id="workshop">${shuffle(
    w.entries.map((entry, i) => ({ entry, i })),
    `${l.id}:cases`,
  )
    .map(
      ({ entry, i }) =>
        `<label class="work-entry"><span>${esc(entry.text)}</span><select name="case-${i}" aria-label="Zuordnung für Eintrag ${i + 1}"><option value="">Zuordnung wählen</option>${w.categories.map((cat, j) => `<option value="${j}">${esc(cat)}</option>`).join("")}</select></label><p class="small" id="case-feedback-${i}"></p>`,
    )
    .join("")}<button type="submit">Zuordnung prüfen</button></form><p id="workshop-feedback" role="status"></p></section>`;
}
function bindWorkshop(l: Lesson) {
  const w = l.workshop;
  const finish = (results: boolean[], feedbackFor: (i: number) => string) => {
    results.forEach((correct, i) => {
      const el = document.querySelector(`#case-feedback-${i}`);
      if (el) el.textContent = `${correct ? "Richtig." : "Noch einmal prüfen."} ${feedbackFor(i)}`;
    });
    if (results.every(Boolean)) {
      const was = isComplete(p, l.id);
      addOnce(p.workshop, l.id);
      afterProgress(l, was);
      $("#workshop-feedback").textContent = `Alles richtig. ${w.conclusion}`;
    } else
      $("#workshop-feedback").textContent =
        "Mindestens ein Eintrag fehlt oder passt noch nicht.";
  };
  if (w.kind === "timeline") {
    document.querySelectorAll<HTMLButtonElement>("[data-move]").forEach((b) => {
      b.addEventListener("click", () => {
        const [position, delta] = (b.dataset.move ?? "0:0").split(":").map(Number);
        orders.set(l.id, moveEntry(orders.get(l.id) ?? [], position, delta === 1 ? 1 : -1));
        const section = $("#workshop").closest("section");
        if (!section) return;
        section.outerHTML = workshopHtml(l);
        bindWorkshop(l);
      });
    });
    $("#check-order").addEventListener("click", () => {
      const order = orders.get(l.id) ?? [];
      finish(checkWorkshop(w, order), (position) => w.entries[order[position]].feedback);
    });
    return;
  }
  $("#workshop").addEventListener("submit", (e) => {
    e.preventDefault();
    const choices = w.entries.map((_, i) => {
      const value = $<HTMLSelectElement>(`[name="case-${i}"]`).value;
      return value === "" ? -1 : Number(value);
    });
    finish(checkWorkshop(w, choices), (i) => w.entries[i].feedback);
  });
}

function caseHtml(l: Lesson) {
  const file = l.casework;
  return `<section class="panel case"><div class="eyebrow">Fall lösen</div><h2>${esc(file.title)}</h2><blockquote class="story">${rich(file.story)}</blockquote><form id="casework">${file.steps
    .map((step, i) => {
      const shown = shownOptions(file, i, l.id);
      return `<fieldset class="case-step"><legend>${esc(step.question)}</legend>${shown.options.map((option, j) => `<label class="option"><input type="radio" name="step-${i}" value="${j}"> <span>${esc(option)}</span></label>`).join("")}<p class="small step-feedback" id="step-feedback-${i}"></p></fieldset>`;
    })
    .join("")}<button type="submit">Fall prüfen</button></form><p id="case-feedback" role="status"></p></section>`;
}
function bindCase(l: Lesson) {
  const file = l.casework;
  $("#casework").addEventListener("submit", (e) => {
    e.preventDefault();
    const choices = file.steps.map((_, i) => {
      const checked = document.querySelector<HTMLInputElement>(`input[name="step-${i}"]:checked`);
      return checked ? Number(checked.value) : -1;
    });
    const results = checkCase(file, l.id, choices);
    results.forEach((correct, i) => {
      $(`#step-feedback-${i}`).textContent = correct
        ? `Richtig. ${file.steps[i].explanation}`
        : choices[i] === -1
          ? "Wähle eine Antwort."
          : "Noch nicht. Lies Fall und Frage noch einmal.";
    });
    if (results.every(Boolean)) {
      const was = isComplete(p, l.id);
      addOnce(p.casework, l.id);
      afterProgress(l, was);
      $("#case-feedback").textContent = `Fall gelöst. ${file.verdict}`;
    } else $("#case-feedback").textContent = "Mindestens ein Schritt stimmt noch nicht.";
  });
}

function attemptFor(l: Lesson) {
  const key = keyOf(l.id, p.level);
  let a = attempts.get(key);
  if (!a) {
    a = createAttempt(p, l, p.level);
    attempts.set(key, a);
  }
  return a;
}
function practiceHtml(l: Lesson) {
  const a = attemptFor(l);
  const table = a.task.table
    ? `<div class="table-scroll"><table><thead><tr>${a.task.table.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${a.task.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${typeof cell === "number" ? fmt(cell) : esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
    : "";
  return `<section class="panel" id="practice"><div class="eyebrow">Rechnen · Niveau ${p.level}</div><h2>Deine Rechnung zählt</h2><p>${esc(a.task.prompt)}</p>${table}<form id="calculation"><div class="number-fields">${a.task.fields.map((f, i) => `<label>${esc(f.label)}${f.unit ? ` (${esc(f.unit)})` : ""}<input name="number-${i}" value="${esc(a.values[i] ?? "")}" inputmode="decimal" autocomplete="off" maxlength="60" required ${a.finished ? "disabled" : ""}></label>`).join("")}</div><div class="actions"><button type="submit" ${a.finished ? "disabled" : ""}>Rechnung prüfen</button><button type="button" id="solution-button" class="quiet" ${a.finished ? "disabled" : ""}>Lösung ansehen</button><button type="button" id="new-exercise" class="quiet">Neue Aufgabe</button></div></form><details><summary>Rechenhilfe</summary><p>${esc(a.task.hint)}</p></details><p id="calculation-feedback" role="status">${a.finished ? (a.credited ? "Selbst gelöst und gezählt." : "Lösung angesehen; dieser Versuch zählt nicht als selbst gelöst.") : "Dezimalkomma und Dezimalpunkt sind möglich. Runde bei Bedarf auf zwei Nachkommastellen."}</p><p id="solution" class="solution" ${a.finished ? "" : "hidden"}>${esc(a.task.solution)}</p></section>`;
}
function bindPractice(l: Lesson) {
  const a = attemptFor(l);
  $("#calculation").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = $<HTMLFormElement>("#calculation");
    const values = a.task.fields.map(
      (_, i) => (form.elements.namedItem(`number-${i}`) as HTMLInputElement).value,
    );
    const was = isComplete(p, l.id);
    if (submitAttempt(p, a, values)) {
      refreshPractice(l);
      afterProgress(l, was);
    } else
      $("#calculation-feedback").textContent =
        "Noch nicht ganz richtig. Prüfe Rechenweg, Einheit und Rundung.";
  });
  $("#solution-button").addEventListener("click", () => {
    revealAttempt(p, a);
    persist();
    refreshPractice(l);
  });
  $("#new-exercise").addEventListener("click", () => {
    skipAttempt(p, a);
    persist();
    attempts.delete(a.key);
    refreshPractice(l);
  });
}
function refreshPractice(l: Lesson) {
  $("#practice").outerHTML = practiceHtml(l);
  bindPractice(l);
}

function storageHint() {
  return `<details class="small storage-hint"><summary>Wo bleibt mein Text?</summary><p>Dein Lernstand und deine Texte bleiben in diesem Browserprofil. Teilst du das Benutzerkonto mit anderen? Wähle am Ende unter „Quellen &amp; Praxis“ die Schaltfläche „Fortschritt zurücksetzen“, um beides zu löschen.</p></details>`;
}

function resetProgress() {
  if (!window.confirm("Fortschritt zurücksetzen und alle eigenen Texte dieses Pakets löschen?")) return;

  Object.assign(p, freshProgress());
  attempts.clear();
  orders.clear();
  view = "map";
  menuOpen = false;
  const url = new URL(location.href);
  url.hash = "";
  url.searchParams.delete("lesson");
  url.searchParams.delete("level");
  history.replaceState(null, "", url);
  persist();
  render();
  $("#lesson").focus();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function writingHtml(l: Lesson) {
  const task = l.tasks[p.level],
    key = keyOf(l.id, p.level),
    draft = p.drafts[key] ?? "";
  return `<section class="panel"><div class="eyebrow">Begründen · Niveau ${p.level}</div><h2>In deinen eigenen Worten</h2><p>${esc(task.prompt)}</p><details><summary>Leitfragen</summary><ul>${task.hints.map((h) => `<li>${esc(h)}</li>`).join("")}</ul></details><label for="draft">Deine Begründung</label><textarea id="draft" maxlength="8000" rows="5" placeholder="Erkläre den Zusammenhang und begründe dein Urteil …">${esc(draft)}</textarea>${storageHint()}<button id="compare-writing" ${draft.trim().length < 20 ? "disabled" : ""}>Mit dem Beispiel vergleichen</button><div id="self-review" ${p.assessed.includes(key) ? "" : "hidden"}><div class="solution"><strong>Ein mögliches Beispiel</strong><p>${rich(task.model)}</p></div><p>Prüfe deinen eigenen Text an diesen Kriterien:</p>${task.criteria.map((criterion, i) => `<label class="criterion"><input type="checkbox" name="criterion" value="${i}" ${p.assessed.includes(key) ? "checked" : ""}> ${esc(criterion)}</label>`).join("")}<button id="accept-writing">Eigene Einschätzung speichern</button><p id="writing-feedback" role="status"></p></div></section>`;
}
function bindWriting(l: Lesson) {
  const key = keyOf(l.id, p.level);
  $("#draft").addEventListener("input", (e) => {
    const value = (e.target as HTMLTextAreaElement).value;
    p.drafts[key] = value;
    p.assessed = p.assessed.filter((x) => x !== key);
    document.querySelectorAll<HTMLInputElement>('[name="criterion"]').forEach((x) => {
      x.checked = false;
    });
    $("#writing-feedback").textContent =
      "Text geändert. Prüfe deine Begründung erneut an den Kriterien.";
    $<HTMLButtonElement>("#compare-writing").disabled = value.trim().length < 20;
    persist();
    updateEvidence();
  });
  $("#compare-writing").addEventListener("click", () => {
    $("#self-review").hidden = false;
  });
  $("#accept-writing").addEventListener("click", () => {
    const criteria = [...document.querySelectorAll<HTMLInputElement>('[name="criterion"]')].map(
      (x) => x.checked,
    );
    if (canAcceptSelfAssessment(p.drafts[key] ?? "", criteria)) {
      const was = isComplete(p, l.id);
      addOnce(p.assessed, key);
      afterProgress(l, was);
      $("#writing-feedback").textContent =
        "Deine eigene Einschätzung ist gespeichert. Das ist keine automatische fachliche Bewertung.";
    } else
      $("#writing-feedback").textContent =
        "Schreibe zuerst mindestens einen erklärenden Satz und prüfe alle drei Kriterien an deinem Text.";
  });
}

function footerHtml() {
  const note = p.note;
  return `<details id="practice-note" class="panel"><summary>Quellen, Praxis und Behalten mit ZAM</summary><h2>Mit Daten und Fällen arbeiten</h2><p>Besuche eine öffentliche Gerichtsverhandlung am Amtsgericht und beobachte, wie das Gericht Strafzwecke und Umstände der Strafzumessung abwägt. Verfolge eine Pressekonferenz der EZB und notiere, mit welchen Größen sie ihre Entscheidung begründet. Suche aktuelle Zahlen zu Inflation und Leistungsbilanz bei Statistischem Bundesamt und Bundesbank und vergleiche sie mit den Modellen. Besprich eine offene Abwägung anschließend mit anderen.</p><p>Notiere eine eigene Frage, die Quelle oder Ansprechperson, Beobachtungen und ein begründetes Ergebnis. Trage keine personenbezogenen oder vertraulichen Angaben ein. Die App prüft nur ausgefüllte Felder und deine eigene Angabe.</p>${(
    [
      ["question", "Meine Frage"],
      ["source", "Quelle, Datum oder Gesprächskontext"],
      ["observation", "Meine Beobachtungen"],
      ["conclusion", "Mein begründetes Ergebnis"],
    ] as const
  )
    .map(
      ([key, label]) =>
        `<label>${label}<textarea data-note="${key}" rows="2" maxlength="4000">${esc(note[key])}</textarea></label>`,
    )
    .join(
      "",
    )}${storageHint()}<label class="criterion"><input id="performed" type="checkbox" ${note.performed ? "checked" : ""}> Ich habe die Maßnahme selbst durchgeführt.</label><p id="note-status" role="status"></p><h2>Mit ZAM behalten</h2><p>Die zugehörige Zelle hält das Gelernte mit Wiederholungskarten fest. Jede Karte führt direkt zur passenden Lektion.</p><p class="small">Die Anfrage an deinen ZAM-Agenten lautet: „${esc(zamEnrolRequest())}“</p><h2>Begriffe und Formeln</h2><div class="reference-lessons">${path().map((lesson) => `<details><summary>${esc(lesson.title)}</summary>${termsHtml(p.track === "eA" ? [...lesson.terms, ...(lesson.advanced?.terms ?? [])] : lesson.terms)}<button type="button" class="quiet" data-lesson="${lesson.id}">Zur Lektion</button></details>`).join("")}</div><h2>Quellen</h2><ul>${SOURCES.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join("")}</ul><p class="small">Bayerischer LehrplanPLUS, Gymnasium, Wirtschaft und Recht 13: <a href="${esc(CURRICULUM_URLS.gA)}" target="_blank" rel="noopener noreferrer">Fachlehrplan gA</a> und <a href="${esc(CURRICULUM_URLS.eA)}" target="_blank" rel="noopener noreferrer">Fachlehrplan eA</a>. Stand: ${EDITORIAL_DATE}.</p><section aria-labelledby="for-adults"><h2 id="for-adults">Für Eltern und Lehrkräfte</h2><p>Lernstand, Begründungen und Praxisnotizen bleiben im Browserprofil auf diesem Gerät. Lernende schätzen ihre eigenen Antworten anhand der Beispiele ein. Bei geteilten Benutzerkonten löscht „Fortschritt zurücksetzen“ die Texte und den Lernstand dieses Pakets.</p></section><button type="button" id="reset-progress" class="quiet">Fortschritt zurücksetzen</button></details>`;
}
function bindNote() {
  const update = () => {
    $("#note-status").textContent = noteDocumented(p.note)
      ? "Praxisnotiz vollständig dokumentiert und von dir als durchgeführt angegeben. Die Durchführung wurde nicht unabhängig geprüft."
      : "Praxisnotiz noch unvollständig oder Durchführung noch nicht angegeben. Dieser Status ist vom Lektionsfortschritt getrennt.";
  };
  document.querySelectorAll<HTMLTextAreaElement>("[data-note]").forEach((x) => {
    x.addEventListener("input", () => {
      const key = x.dataset.note as "question" | "source" | "observation" | "conclusion";
      p.note[key] = x.value;
      persist();
      update();
    });
  });
  $("#performed").addEventListener("change", (e) => {
    p.note.performed = (e.target as HTMLInputElement).checked;
    persist();
    update();
  });
  update();
}

window.addEventListener("hashchange", () => {
  deepLink();
  persist();
  render();
});
render();
persist();
