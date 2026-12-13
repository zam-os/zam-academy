import "./styles.css";
import {
  CORE_LESSONS,
  EDITORIAL_DATE,
  findLesson,
  LESSONS,
  SOURCES,
  STAGES,
} from "./curriculum";
import { bindDiagram, diagramHtml } from "./diagrams";
import {
  type Attempt,
  createAttempt,
  revealAttempt,
  skipAttempt,
  submitAttempt,
} from "./exercises/attempt";
import { FORMULA_GROUPS } from "./formulas";
import { sidebarBannerSvg, stageIconSvg, stepIconSvg } from "./icons";
import { bindLab, labHtml } from "./labs";
import type { Lesson } from "./model/types";
import {
  completion,
  freshProgress,
  isComplete,
  keyOf,
  loadProgress,
  noteDocumented,
  saveProgress,
  STORAGE_KEY,
} from "./storage/progress";
import { canAcceptSelfAssessment, checkWorkshop, esc, shuffle } from "./workshop";
import { parseTrainingDeepLink, zamEnrolRequest } from "./zam/zam-link";

const THEME_KEY = "wirtschaft_bos12_theme";
const loaded = loadProgress();
const p = loaded.progress;
let persistent = loaded.persistent;
const attempts = new Map<string, Attempt>();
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
/** Freie Lerntexte bleiben lokal; bei geteiltem Konto müssen sie löschbar sein. */
const SHARED_WARNING =
  "Hast du dein eigenes Benutzerkonto oder teilst du es mit anderen? Falls du es teilst, lösche am Ende den Lernstand und die Texte.";
const sharedMarker = () =>
  `<details class="shared-note"><summary>ⓘ Gemeinsam genutztes Konto?</summary><p>${SHARED_WARNING} Die App liest, bewertet und versendet deine Texte nicht.</p></details>`;
function resetProgress() {
  if (
    !window.confirm(
      "Fortschritt zurücksetzen? Das löscht deinen Lernstand und alle eigenen Texte (Begründungen und Praxisnotizen) in diesem Browser.",
    )
  )
    return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
  const active = p.active;
  Object.assign(p, freshProgress());
  p.active = findLesson(active) ? active : LESSONS[0].id;
  attempts.clear();
  render();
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
function applyTheme(theme: "light" | "dark" | null) {
  if (theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) meta.content = theme ?? "light dark";
}
function deepLink() {
  const link = parseTrainingDeepLink(location.hash, location.search);
  if (link.lessonId && findLesson(link.lessonId)) p.active = link.lessonId;
  if (link.level) p.level = link.level;
}
deepLink();
function navigate(id: string) {
  if (!findLesson(id)) return;
  p.active = id;
  history.replaceState(null, "", `#lesson=${encodeURIComponent(id)}`);
  persist();
  render();
  $("#lesson").focus();
  window.scrollTo({ top: 0, behavior: "instant" });
}
const stageOf = (l: Lesson) => STAGES.find((s) => s.subject === l.subject && s.lb === l.lb);
const subjectLabel = (subject: string) => (subject === "bwl" ? "BWL" : "VWL");

function formulaSheetHtml(): string {
  return `<details id="formula-sheet" class="panel formula-sheet"><summary>Formelsammlung &amp; Begriffsübersicht (BWL 1–7 &amp; VWL 1–7)</summary><p class="small">Alle zentralen Formeln und Begriffe für Wirtschaft 12 (BOS, Ausbildungsrichtung W) auf einen Blick.</p>${FORMULA_GROUPS.map(
    (g) => `<div class="formula-group" data-lb="${g.subject}-${g.lb}"><h3>${stageIconSvg(g.subject, g.lb)} ${esc(g.stage)}</h3><div class="formula-list">${g.entries
      .map(
        (e) =>
          `<div class="formula-card"><strong>${esc(e.term)}</strong>${e.formulas.map((f) => `<code>${esc(f)}</code>`).join("")}<span class="small">${esc(e.note)}</span></div>`,
      )
      .join("")}</div></div>`,
  ).join("")}</details>`;
}

function render() {
  const lesson = findLesson(p.active) ?? LESSONS[0];
  const c = completion(p);
  const visible = LESSONS;
  const stage = stageOf(lesson);
  app.innerHTML = `<a class="skip-link" href="#lesson">Zum Lerninhalt</a><header class="topbar"><a class="brand" href="../">ZAM <span>ACADEMY</span></a><span class="course-label">Bayern · Berufsoberschule 12 · Wirtschaft (W)</span><button id="theme-toggle" class="quiet" title="Hell / Dunkel umschalten" aria-label="Farbschema umschalten">◐</button><button id="formulas-button" class="quiet">Formeln &amp; Begriffe</button><button id="sources-button" class="quiet">Quellen &amp; Praxis</button></header>
    <div class="shell"><aside class="sidebar" aria-label="Lernpfad" data-lb="${lesson.subject}-${lesson.lb}"><div class="sidebar-heading">${sidebarBannerSvg()}<span class="eyebrow">Dein Lernpfad</span><h1>Wirtschaft <span>12</span></h1><p>BWL (ab 2027/28) und VWL · verstehen, rechnen, begründen.</p></div><div class="progress-box"><div><strong id="progress-count">${c.done} / ${c.total}</strong><span>Lektionen</span></div><progress id="progress" max="${c.total}" value="${c.done}" aria-label="Abgeschlossene Lektionen"></progress></div><nav>${(["bwl", "vwl"] as const)
      .map((subject) => {
        const stages = STAGES.filter((s) => s.subject === subject);
        return `<div class="subject-block"><span class="subject-label">${subjectLabel(subject)}${subject === "bwl" ? " · Fachabiturfach" : " · Profilfach"}</span>${stages
          .map((s) => {
            const entries = visible.filter((l) => l.subject === s.subject && l.lb === s.lb);
            if (!entries.length) return "";
            const open = s.subject === lesson.subject && s.lb === lesson.lb;
            return `<details class="stage" data-lb="${s.subject}-${s.lb}" ${open ? "open" : ""}><summary>${stageIconSvg(s.subject, s.lb)} ${subjectLabel(subject)} ${s.lb} <span>${esc(s.title)}</span></summary>${entries
              .map(
                (l) =>
                  `<button class="lesson-link ${l.id === lesson.id ? "active" : ""}" data-lesson="${l.id}" ${l.id === lesson.id ? 'aria-current="step"' : ""}><span class="lesson-dot" aria-hidden="true">${isComplete(p, l.id) ? "✓" : "·"}</span>${esc(l.title)}</button>`,
              )
              .join("")}</details>`;
          })
          .join("")}</div>`;
      })
      .join("")}</nav><p class="small">62 Lektionen · 14 Lernbereiche · 31 Labore<br>Ohne Anmeldung. Lokal gespeichert.</p></aside>
    <main id="lesson" tabindex="-1" data-lb="${lesson.subject}-${lesson.lb}"><div id="storage-warning" class="notice" ${persistent ? "hidden" : ""}>Dieser Browser erlaubt das Speichern gerade nicht. Du kannst weiterlernen; dein Fortschritt bleibt nur bis zum Schließen erhalten.</div><div class="lesson-top"><span class="eyebrow">${stageIconSvg(lesson.subject, lesson.lb)} ${subjectLabel(lesson.subject)} · Lernbereich ${lesson.lb} · ${esc(stage?.title ?? "")}</span><label class="level-switch">Übungsniveau <select id="level"><option value="1" ${p.level === 1 ? "selected" : ""}>1 · Mit Leitfragen</option><option value="2" ${p.level === 2 ? "selected" : ""}>2 · Fachabitur-Transfer</option></select></label></div><h2 class="lesson-title">${esc(lesson.title)}</h2><p class="intro">${esc(lesson.intro)}</p><div class="reading">${lesson.paragraphs.map((x) => `<p>${esc(x)}</p>`).join("")}</div><div class="takeaway"><span>Zum Mitnehmen</span><p>${esc(lesson.takeaway)}</p></div>
    ${diagramHtml(lesson.id)}<div class="evidence" id="evidence"></div>${lesson.lab ? labHtml(lesson.lab, p.labGoals[lesson.lab] ?? []) : ""}${quizHtml(lesson)}${workshopHtml(lesson)}${lesson.practice ? practiceHtml(lesson) : ""}${writingHtml(lesson)}<div class="lesson-end"><p id="completion-note"></p><button id="next" class="primary">Nächste Lektion →</button></div><details class="source-details"><summary>Quellen zu dieser Lektion</summary><ul>${lesson.sourceIds
      .map((id) => {
        const s = SOURCES.find((x) => x.id === id);
        return s
          ? `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`
          : "";
      })
      .join("")}</ul><p class="small">Lehrplan- und Quellenabgleich: ${EDITORIAL_DATE}. Alle Fallwerte und Texte sind eigens verfasste Lernbeispiele.</p></details>${formulaSheetHtml()}${footerHtml()}</main></div>`;
  document.querySelectorAll<HTMLButtonElement>("[data-lesson]").forEach((b) => {
    b.addEventListener("click", () => navigate(b.dataset.lesson ?? ""));
  });
  $("#theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.dataset.theme ?? systemTheme();
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  });
  $("#level").addEventListener("change", (e) => {
    p.level = (e.target as HTMLSelectElement).value === "2" ? 2 : 1;
    persist();
    render();
  });
  $("#formulas-button").addEventListener("click", () => {
    const d = $<HTMLDetailsElement>("#formula-sheet");
    d.open = true;
    d.scrollIntoView({ behavior: "smooth" });
  });
  $("#sources-button").addEventListener("click", () => {
    const d = $<HTMLDetailsElement>("#practice-note");
    d.open = true;
    d.scrollIntoView({ behavior: "smooth" });
  });
  $("#next").addEventListener("click", () => {
    const index = visible.findIndex((l) => l.id === lesson.id);
    navigate(visible[(index + 1) % visible.length].id);
  });
  bindDiagram(lesson.id);
  bindQuiz(lesson);
  bindWorkshop(lesson);
  bindWriting(lesson);
  bindNote();
  $("#reset-progress").addEventListener("click", resetProgress);
  if (lesson.practice) bindPractice(lesson);
  if (lesson.lab) {
    const labKind = lesson.lab;
    bindLab(labKind, p.labGoals[labKind] ?? [], (nextGoals) => {
      p.labGoals[labKind] = nextGoals;
      persist();
      updateEvidence();
    });
  }
  updateEvidence();
}
function updateEvidence() {
  const l = findLesson(p.active) ?? LESSONS[0],
    key = keyOf(l.id, 1),
    c = completion(p);
  const flags: Array<[string, boolean]> = [
    ["Schnellcheck", p.quiz.includes(l.id)],
    ["Fallwerkstatt", p.workshop.includes(l.id)],
    ...(l.lab
      ? [
          [
            `Laborziele: ${(p.labGoals[l.lab] ?? []).length}/3`,
            (p.labGoals[l.lab] ?? []).length >= 3,
          ] as [string, boolean],
        ]
      : []),
    ...(l.practice
      ? [
          [`Selbst gelöst · Niveau 1: ${p.solved[key] ?? 0}/3`, (p.solved[key] ?? 0) >= 3] as [
            string,
            boolean,
          ],
        ]
      : []),
    ["Eigene Begründung", p.assessed.includes(key)],
  ];
  $("#evidence").innerHTML = flags
    .map(([label, done]) => `<span class="${done ? "done" : ""}">${done ? "✓" : "○"} ${esc(label)}</span>`)
    .join("");
  $("#progress-count").textContent = `${c.done} / ${c.total}`;
  $<HTMLProgressElement>("#progress").value = c.done;
  $("#completion-note").textContent = isComplete(p, l.id)
    ? "Diese Lektion ist abgeschlossen. Laborziele und Transferaufgaben auf Niveau 2 vertiefen dein Wissen."
    : "Für den Abschluss: Schnellcheck, Fallwerkstatt und eigene Begründung auf Niveau 1; bei Rechenlektionen zusätzlich drei selbst gelöste Aufgaben.";
  document.querySelectorAll<HTMLButtonElement>("[data-lesson]").forEach((b) => {
    const dot = b.querySelector(".lesson-dot");
    if (dot) dot.textContent = isComplete(p, b.dataset.lesson ?? "") ? "✓" : "·";
  });
}
function quizHtml(l: Lesson) {
  const options = shuffle([l.quiz.answer, ...l.quiz.wrong], l.id);
  return `<section class="panel"><div class="eyebrow">${stepIconSvg("quiz")} 01 · Abrufen</div><h2>Schnellcheck</h2><form id="quiz"><fieldset><legend>${esc(l.quiz.question)}</legend>${options.map((option, i) => `<label class="option"><input type="radio" name="quiz" value="${i}"> <span>${esc(option)}</span></label>`).join("")}</fieldset><button type="submit">Antwort prüfen</button></form><p id="quiz-feedback" class="feedback" role="status"></p></section>`;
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
      addOnce(p.quiz, l.id);
      persist();
      updateEvidence();
    }
    $("#quiz-feedback").textContent = `${right ? "Richtig." : "Prüfe noch einmal."} ${l.quiz.explanation}`;
  });
}
function workshopHtml(l: Lesson) {
  return `<section class="panel"><div class="eyebrow">${stepIconSvg("workshop")} 02 · Untersuchen</div><h2>Fallwerkstatt</h2><p>${esc(l.workshop.instruction)}</p><form id="workshop">${shuffle(
    l.workshop.entries.map((entry, i) => ({ entry, i })),
    `${l.id}:cases`,
  )
    .map(
      ({ entry, i }) =>
        `<label class="work-entry"><span>${esc(entry.text)}</span><select name="case-${i}" aria-label="Zuordnung für Fall ${i + 1}"><option value="">Zuordnung wählen</option>${l.workshop.categories.map((cat, j) => `<option value="${j}">${esc(cat)}</option>`).join("")}</select></label><p class="small" id="case-feedback-${i}"></p>`,
    )
    .join("")}<button type="submit">Fälle prüfen</button></form><p id="workshop-feedback" role="status"></p></section>`;
}
function bindWorkshop(l: Lesson) {
  $("#workshop").addEventListener("submit", (e) => {
    e.preventDefault();
    const choices = l.workshop.entries.map((_, i) => {
      const value = $<HTMLSelectElement>(`[name="case-${i}"]`).value;
      return value === "" ? -1 : Number(value);
    });
    const results = checkWorkshop(l.workshop, choices);
    results.forEach((correct, i) => {
      $(`#case-feedback-${i}`).textContent = `${correct ? "Richtig." : "Noch einmal prüfen."} ${l.workshop.entries[i].feedback}`;
    });
    if (results.every(Boolean)) {
      addOnce(p.workshop, l.id);
      persist();
      updateEvidence();
      $("#workshop-feedback").textContent = "Alle Fälle richtig zugeordnet.";
    } else
      $("#workshop-feedback").textContent = "Mindestens eine Zuordnung fehlt oder passt noch nicht.";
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
  return `<section class="panel" id="practice"><div class="eyebrow">${stepIconSvg("practice")} 03 · Rechnen · Niveau ${p.level}</div><h2>Deine Rechnung zählt</h2><p>${esc(a.task.prompt)}</p><form id="calculation"><div class="number-fields">${a.task.fields.map((f, i) => `<label>${esc(f.label)} (${esc(f.unit)})<input name="number-${i}" value="${esc(a.values[i] ?? "")}" inputmode="decimal" autocomplete="off" maxlength="60" required ${a.finished ? "disabled" : ""}></label>`).join("")}</div><div class="actions"><button type="submit" ${a.finished ? "disabled" : ""}>Rechnung prüfen</button><button type="button" id="solution-button" class="quiet" ${a.finished ? "disabled" : ""}>Lösung ansehen</button><button type="button" id="new-exercise" class="quiet">Neue Aufgabe</button></div></form><details><summary>Rechenhilfe</summary><p>${esc(a.task.hint)}</p></details><p id="calculation-feedback" role="status">${a.finished ? (a.credited ? (p.level === 1 ? "Selbst gelöst und gezählt." : "Transferaufgabe selbst gelöst und gespeichert. Für den Abschluss zählen drei Aufgaben auf Niveau 1.") : "Lösung angesehen; dieser Versuch zählt nicht als selbst gelöst.") : "Dezimalkomma und Dezimalpunkt sind möglich. Geldbeträge werden auf Cent geprüft."}</p><p id="solution" class="solution" ${a.finished ? "" : "hidden"}>${esc(a.task.solution)}</p></section>`;
}
function bindPractice(l: Lesson) {
  const a = attemptFor(l);
  $("#calculation").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = $<HTMLFormElement>("#calculation");
    const values = a.task.fields.map(
      (_, i) => (form.elements.namedItem(`number-${i}`) as HTMLInputElement).value,
    );
    if (submitAttempt(p, a, values)) {
      persist();
      refreshPractice(l);
      updateEvidence();
    } else
      $("#calculation-feedback").textContent =
        "Noch nicht vollständig richtig. Prüfe die Rechenwege und runde auf zwei (bei Elastizität, Gini oder Wechselkurs auf drei) Dezimalstellen.";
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
function writingHtml(l: Lesson) {
  const task = l.tasks[p.level],
    key = keyOf(l.id, p.level),
    draft = p.drafts[key] ?? "";
  return `<section class="panel"><div class="eyebrow">${stepIconSvg("writing")} ${l.practice ? "04" : "03"} · Begründen · Niveau ${p.level}</div><h2>In deinen eigenen Worten</h2><p>${esc(task.prompt)}</p><details><summary>Leitfragen</summary><ul>${task.hints.map((h) => `<li>${esc(h)}</li>`).join("")}</ul></details><label for="draft">Deine Begründung</label><textarea id="draft" maxlength="8000" rows="5" placeholder="Erkläre den Zusammenhang und begründe dein Urteil …">${esc(draft)}</textarea><p class="small">Dein Text wird lokal gespeichert und nicht automatisch bewertet.</p>${sharedMarker()}<button id="compare-writing" ${draft.trim().length < 20 ? "disabled" : ""}>Mit dem Beispiel vergleichen</button><div id="self-review" ${p.assessed.includes(key) ? "" : "hidden"}><div class="solution"><strong>Ein mögliches Beispiel</strong><p>${esc(task.model)}</p></div><p>Prüfe deinen eigenen Text an diesen Kriterien:</p>${task.criteria.map((criterion, i) => `<label class="criterion"><input type="checkbox" name="criterion" value="${i}" ${p.assessed.includes(key) ? "checked" : ""}> ${esc(criterion)}</label>`).join("")}<button id="accept-writing">Eigene Einschätzung speichern</button><p id="writing-feedback" role="status"></p></div></section>`;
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
    $("#writing-feedback").textContent = "Text geändert. Prüfe deine Begründung erneut an den Kriterien.";
    $<HTMLButtonElement>("#compare-writing").disabled = value.trim().length < 20;
    persist();
    updateEvidence();
  });
  $("#compare-writing").addEventListener("click", () => {
    $("#self-review").hidden = false;
  });
  $("#accept-writing").addEventListener("click", () => {
    const criteria = [...document.querySelectorAll<HTMLInputElement>('[name="criterion"]')].map((x) => x.checked);
    if (canAcceptSelfAssessment(p.drafts[key] ?? "", criteria)) {
      addOnce(p.assessed, key);
      persist();
      updateEvidence();
      $("#writing-feedback").textContent = "Deine eigene Einschätzung ist gespeichert. Das ist keine automatische fachliche Bewertung.";
    } else
      $("#writing-feedback").textContent = "Schreibe zuerst mindestens einen erklärenden Satz und prüfe alle drei Kriterien an deinem Text.";
  });
}
function footerHtml() {
  const note = p.note;
  return `<details id="practice-note" class="panel"><summary>Quellen, Praxis und Behalten mit ZAM</summary><h2>Eine echte Praxismaßnahme</h2><p>Der Lehrplan sieht praxisorientierte Aufgaben vor, etwa die Auswertung eines Geschäftsberichts, eine eigene Tabellenkalkulation, eine PE-Präsentation oder eine Auswertung amtlicher Konjunktur- und Inflationsdaten. Vereinbare sie mit deiner Lehrkraft. Ein App-Modell und die Fallaufgaben ersetzen diese Durchführung nicht.</p><p>Notiere eine eigene Frage, datierte Quellen oder Ansprechpersonen, Beobachtungen und ein begründetes Ergebnis. Keine Konto-, Kunden- oder anderen vertraulichen Daten eintragen. Die App prüft nur ausgefüllte Felder und deine eigene Angabe.</p>${(
    [
      ["question", "Meine Frage"],
      ["source", "Quelle, Datum oder Gesprächskontext"],
      ["observation", "Meine Beobachtungen"],
      ["conclusion", "Mein begründetes Ergebnis"],
    ] as const
  )
    .map(([key, label]) => `<label>${label}<textarea data-note="${key}" rows="2" maxlength="4000">${esc(note[key])}</textarea></label>`)
    .join("")}<label class="criterion"><input id="performed" type="checkbox" ${note.performed ? "checked" : ""}> Ich habe die Maßnahme selbst durchgeführt.</label><p id="note-status" role="status"></p>${sharedMarker()}<p class="small">Hinweis für Eltern und Lehrkräfte: Fortschritt und freie Texte bleiben lokal in diesem Browser und werden nicht synchronisiert. Bei einem gemeinsam genutzten Benutzerkonto bitte am Ende den Lernstand und die Texte über „Fortschritt zurücksetzen“ löschen.</p><button id="reset-progress" class="quiet">Fortschritt zurücksetzen</button><h2>Mit ZAM behalten</h2><p>Die zugehörige Zelle hält das Gelernte mit Wiederholungskarten fest. Karten führen direkt zur passenden Lektion.</p><p class="small">Die Anfrage an deinen ZAM-Agenten lautet: „${esc(zamEnrolRequest())}“</p><h2>Nachschlagen</h2><ul>${SOURCES.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join("")}</ul><p class="small">Wirtschaft 12 an der Berufsoberschule, Ausbildungsrichtung Wirtschaft (W): Betriebswirtschaftslehre (gültig ab 2027/28) und Volkswirtschaftslehre. Keine externen Laufzeitanfragen, Konten oder Telemetrie. Stand: ${EDITORIAL_DATE}.</p></details>`;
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
applyTheme(readStoredTheme());
render();
persist();
// The progress denominator is the curriculum core.
if (CORE_LESSONS.length !== 62) throw new Error("Unexpected curriculum core");
