import "./styles.css";
import "./studio/studio.css";
import { ALL_LESSONS, findLessonById, STAGES } from "./curriculum";
import type { Lesson } from "./model/types";
import { MOTION_KEY } from "./motion";
import { canReview, esc } from "./practice";
import {
  completion,
  hasBegun,
  isComplete,
  loadProgress,
  mergeProgress,
  resetProgress,
  STORAGE_KEY,
  saveProgress,
} from "./storage/progress";
import { studioLesson } from "./studio/content";
import {
  forgetPlace,
  formulasHtml,
  renderStudioLesson,
  ruleOf,
  stageNumber,
  starsHtml,
  syncStudioFromStorage,
} from "./studio/lesson";
import { starsOf } from "./studio/stars";
import { forgetTasks } from "./studio/tasks";
import { AREAS, bindWay, wayHtml } from "./studio/way";
import {
  parseTrainingDeepLink,
  trainingBaseUrl,
  ZAM_CELL_ID,
} from "./zam/zam-link";

export const THEME_KEY = "informatik_gym6_theme";

function element<T extends Element = HTMLElement>(selector: string): T {
  const found = document.querySelector<T>(selector);
  if (!found) throw new Error(`Missing page element: ${selector}`);
  return found;
}

const main = element<HTMLElement>("#main");
const dialog = element<HTMLDialogElement>("#dialog");
const findLesson = (id: string): Lesson | undefined =>
  findLessonById(id)?.lesson;

let progress = loadProgress();
let baseline = structuredClone(progress);
let view: "path" | "lesson" | "reference" = "path";
let routeNotice = "";
let arrival: Lesson | null = null;
let openStop = "";
let wantedStep: string | null = null;
let saveQueue: Promise<void> = Promise.resolve();

function toTop(): void {
  const card = view === "lesson" ? main.querySelector(".studio") : null;
  const lot = matchMedia("(min-width: 861px)").matches
    ? main.querySelector(".stop:has(.drop) rect")
    : null;
  let top = card ? card.getBoundingClientRect().top + scrollY - 4 : 0;
  if (lot) {
    const height = document.documentElement.clientHeight;
    const foot = lot.getBoundingClientRect().bottom + scrollY;
    if (foot > height) top = foot - height * 0.85;
  }
  window.scrollTo({ top, behavior: "instant" });
}

function stats(): void {
  const count = completion(progress);
  element("#progress-strip").innerHTML =
    `<label for="path-progress">${count.completed} von ${count.total} Lektionen geschafft</label><progress id="path-progress" value="${count.completed}" max="${count.total}">${count.percent}%</progress>`;
}

function persist(): void {
  saveQueue = saveQueue
    .then(() =>
      saveProgress(progress, baseline, (saved) => {
        baseline = structuredClone(saved);
      }),
    )
    .then((saved) => {
      element<HTMLElement>("#storage-warning").hidden = saved;
      syncSavedState();
      stats();
    });
}

/** Update an open draft without replacing an unedited form or clobbering active typing. */
function syncSavedState(): void {
  const draft = main.querySelector<HTMLTextAreaElement>("#draft");
  if (view !== "lesson" || !draft) return;
  const saved = progress.drafts[progress.activeLessonId] ?? "";
  if (draft.value === saved) return;
  draft.value = saved;
  const compare = main.querySelector<HTMLButtonElement>("#compare");
  if (compare) compare.disabled = !canReview(saved);
  const comparison = main.querySelector<HTMLElement>("#comparison");
  if (comparison) {
    comparison.innerHTML = "";
    comparison.hidden = true;
  }
  const status = main.querySelector("#writing-status");
  if (status)
    status.textContent =
      "Der Entwurf wurde in einem anderen Tab geändert. Bitte erneut vergleichen.";
}

const pageUrl = (): string =>
  trainingBaseUrl(location.pathname, location.search);

function navigate(id?: string): void {
  routeNotice = "";
  const lesson = id ? findLesson(id) : undefined;
  if (lesson) {
    progress.activeLessonId = lesson.id;
    openStop = String(stageNumber(lesson));
    view = "lesson";
  } else view = id === "reference" ? "reference" : "path";
  const hash =
    view === "lesson"
      ? `#lesson=${id}`
      : view === "reference"
        ? "#view=reference"
        : "";
  history.replaceState(null, "", `${pageUrl()}${hash}`);
  persist();
  render();
  main.focus({ preventScroll: true });
  toTop();
}

function render(): void {
  document
    .querySelectorAll<HTMLButtonElement>("[data-view]")
    .forEach((button) => {
      if (
        button.dataset.view === view ||
        (view === "lesson" && button.dataset.view === "path")
      )
        button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  const lesson = findLesson(progress.activeLessonId);
  main.dataset.stage =
    view === "lesson" && lesson ? String(stageNumber(lesson)) : "";
  if (view === "lesson" && lesson) renderLesson(lesson);
  else if (view === "reference") renderReference();
  else renderPath();
  stats();
  main
    .querySelectorAll<HTMLElement>("[data-lesson]")
    .forEach(
      (button) =>
        void button.addEventListener("click", () =>
          navigate(button.dataset.lesson),
        ),
    );
  main.querySelector("#back")?.addEventListener("click", () => navigate());
}

function renderPath(): void {
  const next =
    ALL_LESSONS.find((lesson) => !isComplete(progress, lesson.id)) ?? null;
  main.innerHTML = `${wayHtml({
    stages: STAGES,
    lessons: ALL_LESSONS,
    done: (id) => isComplete(progress, id),
    stars: (lesson) => starsHtml(starsOf(progress, lesson)),
    plan: (id) => progress.plans[id],
    next,
    begun: hasBegun(progress),
    arrival,
    open: openStop || (next ? String(stageNumber(next)) : "1"),
    notice: routeNotice
      ? `<p class="notice" role="status">${esc(routeNotice)}</p>`
      : "",
  })}<details class="lesson-more"><summary>Für Eltern und Lehrkräfte</summary><p>Jede Lektion hat fünf Schritte: entdecken, verstehen, ausprobieren, üben und zeigen. Die App prüft Aufgaben und Werkstätten, eigene Texte bewertet sie nicht. Eigene Vektorgrafiken, formatierte Textdokumente, Präsentationen und Ordnerbäume in echter Schulsoftware gehören zusätzlich in den Unterricht. Ein aktives Modul zeigt bearbeitete Aufgaben, kein geprüftes Wissen. Teilen sich mehrere ein Benutzerkonto, löscht am Ende den Lernstand und die Texte: ganz unten auf der Seite.</p><button type="button" class="text-button" id="practice-info">Fachbegriffe und Hinweise für den Unterricht ansehen →</button></details>`;
  bindWay(main, (stage) => {
    openStop = stage;
  });
  arrival = null;
  element("#continue").addEventListener("click", () =>
    navigate(next?.id ?? ALL_LESSONS[0].id),
  );
  element("#practice-info").addEventListener("click", () =>
    navigate("reference"),
  );
}

const privacyNote = (): string =>
  "Nur in diesem Browser. Hast du dein eigenes Benutzerkonto oder teilst du es mit anderen? Falls du es teilst, lösche am Ende den Lernstand und die Texte. Das geht ganz unten auf der Seite.";

function renderLesson(lesson: Lesson): void {
  const step = wantedStep;
  wantedStep = null;
  renderStudioLesson(
    {
      main,
      progress: () => progress,
      persist,
      privacyNote,
      address: (open) =>
        history.replaceState(
          null,
          "",
          `${pageUrl()}#lesson=${lesson.id}&step=${open}`,
        ),
      arrive: () => {
        if (isComplete(progress, lesson.id)) arrival = lesson;
        openStop = "";
        navigate();
      },
    },
    lesson,
    studioLesson(lesson.id),
    AREAS[stageNumber(lesson)].name,
    step,
  );
}

function renderReference(): void {
  main.innerHTML = `<div class="reference"><button type="button" class="text-button" id="back">← Zurück zur Objekt-Werkstatt</button>
    <h1>Fachbegriffe &amp; Merksätze</h1>
    <p class="intro">Hier schlägst du nach. Jede Überschrift führt direkt zu ihrer Lektion.</p>
    <section class="panel"><h2>Zum Nachschlagen</h2>${STAGES.map(
      (stage) =>
        `<details><summary>${esc(stage.title)} (${esc(stage.lehrplanLabel)})</summary><ul class="source-list rules">${stage.lessons
          .map(
            (lesson) =>
              `<li><button type="button" class="text-button" data-lesson="${lesson.id}">${esc(lesson.title)}</button><p>${ruleOf(lesson)}</p>${formulasHtml(lesson)}</li>`,
          )
          .join("")}</ul></details>`,
    ).join("")}</section>
    <section class="panel"><h2>So übst du</h2><p>Alle ${ALL_LESSONS.length} Lektionen sind frei zugänglich. Beim Üben kommen zuerst ein Schnellcheck und drei Aufgaben mit Tipp. Danach warten zwei schwerere Bonusaufgaben ohne Tipp.</p><p>In jeder Lektion sammelst du drei Sterne: einen für die Werkstatt, einen für die Aufgaben und einen für den Bonus.</p><p>Sind Werkstatt und Pflichtaufgaben geschafft, wird ein neues Modul in deiner Objekt-Werkstatt aktiv und deine Werkstattkarte landet im Ordner. Der Bonus ist freiwillig.</p></section>
    <section class="panel"><h2>Im Unterricht und außerhalb der App</h2><ul>
      <li>Erstelle eigene Vektorgrafiken mit Rechtecken, Ellipsen, Linien und Textfeldern, ändere Ebenen und gruppiere Einzelteile in einem Grafikprogramm.</li>
      <li>Formatiere eigene Textdokumente gezielt auf ZEICHEN- und ABSATZ-Ebene und binde Bilder sowie Tabellen sauber ein.</li>
      <li>Plane und halte eine kurze Präsentation im Team, prüfe Lesbarkeit im Klassenzimmer und belege alle Medien mit vollständigen Quellenangaben.</li>
      <li>Lege im Dateimanager deines Schulrechners oder Netzlaufwerks eine übersichtliche Ordnerstruktur mit sprechenden Dateinamen an und vergleiche absolute und relative Pfade.</li>
    </ul></section>
    <section class="panel"><h2>Quelle</h2><p class="small">Alle Figuren, Dokumente, Präsentationsentwürfe und Dateibäume sind erfundene Unterrichtsbeispiele.</p><ul class="source-list"><li><a href="https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/nt_gym" target="_blank" rel="noopener noreferrer">LehrplanPLUS Bayern · Natur und Technik 6 Gymnasium (Schwerpunkt Informatik, NT6 2.1–2.3)</a></li></ul></section>
  </div>`;
}

function showDialog(title: string, html: string): void {
  dialog.innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${esc(title)}</h2><button type="button" class="icon-button" id="close-dialog" aria-label="Schließen">×</button></div>${html}`;
  element("#close-dialog").addEventListener("click", () => dialog.close());
  dialog.showModal();
}

function applyRoute(): void {
  const link = parseTrainingDeepLink(location.hash, location.search);
  const hash = new URLSearchParams(location.hash.replace(/^#/, ""));
  const lesson = link.lessonId ? findLesson(link.lessonId) : undefined;
  routeNotice = "";
  if (lesson) {
    progress.activeLessonId = lesson.id;
    openStop = String(stageNumber(lesson));
    wantedStep = hash.get("step");
    view = "lesson";
  } else if (
    hash.has("lesson") ||
    new URLSearchParams(location.search).has("lesson")
  ) {
    view = "path";
    routeNotice =
      "Diese Lektion ist nicht vorhanden. Wähle eine Lektion in der Objekt-Werkstatt.";
  } else {
    const requestedView = hash.get("view");
    view =
      requestedView === "reference" || requestedView === "formulas"
        ? "reference"
        : "path";
  }
  persist();
  render();
  main.focus({ preventScroll: true });
  toTop();
}

element("#home").addEventListener("click", (event) => {
  event.preventDefault();
  navigate();
});

element(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});

document
  .querySelectorAll<HTMLButtonElement>("[data-view]")
  .forEach(
    (button) =>
      void button.addEventListener("click", () =>
        navigate(button.dataset.view === "reference" ? "reference" : undefined),
      ),
  );

element("#theme").addEventListener("click", () => {
  const current =
    document.documentElement.dataset.theme ??
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const theme = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* Theme still changes for this visit. */
  }
});

const motionButton = element<HTMLButtonElement>("#motion");
const showMotion = (): void =>
  motionButton.setAttribute(
    "aria-pressed",
    String(document.documentElement.dataset.motion === "calm"),
  );
motionButton.addEventListener("click", () => {
  const root = document.documentElement;
  if (root.dataset.motion === "calm") delete root.dataset.motion;
  else root.dataset.motion = "calm";
  showMotion();
  try {
    localStorage.setItem(MOTION_KEY, root.dataset.motion ?? "");
  } catch {
    /* The calm view works for this visit. */
  }
});
showMotion();

element("#zam").addEventListener("click", () =>
  showDialog(
    "Mit ZAM behalten",
    `<p>Zu jeder Lektion gehören drei Wiederholungsfragen für ZAM, zusammen ${ALL_LESSONS.length * 3}. Jede führt direkt zurück zu ihrer Lektion.</p><p>Sie stehen im Academy-Katalog. In ZAM findest du sie unter „Aus der ZAM Academy“, sobald ZAM die Academy-Zelle übernommen hat. Die Zelle heißt <strong>${esc(ZAM_CELL_ID)}</strong>.</p><p>Hier kannst du ohne Konto weiterüben.</p>`,
  ),
);

element("#reset").addEventListener("click", () => {
  showDialog(
    "Fortschritt zurücksetzen?",
    '<p>Deine Texte, Sterne, Module und Werkstattkarten in diesem Informatik-Paket werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button type="button" class="button danger" id="confirm-reset">Fortschritt löschen</button>',
  );
  element("#confirm-reset").addEventListener("click", () => {
    progress = resetProgress(progress);
    forgetPlace();
    forgetTasks();
    dialog.close();
    navigate();
  });
});

window.addEventListener("hashchange", applyRoute);
window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY) return;
  const stored = loadProgress();
  progress = mergeProgress(stored, progress, baseline);
  baseline = structuredClone(stored);
  if (view === "path") render();
  else {
    syncSavedState();
    syncStudioFromStorage();
  }
  stats();
});

applyRoute();
