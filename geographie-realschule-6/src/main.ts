import "./styles.css";
import "./studio/studio.css";
import { findLesson, LESSONS, SOURCES, STAGES } from "./curriculum";
import type { Lesson } from "./model/types";
import { MOTION_KEY } from "./motion";
import { canReview, esc } from "./practice";
import type { ProjectField } from "./project";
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
import { renderStudioLesson, starsHtml } from "./studio/lesson";
import { starsOf } from "./studio/stars";
import { bindWay, wayHtml } from "./studio/way";
import {
	parseTrainingDeepLink,
	ZAM_CELL_ID,
	ZAM_CELL_TITLE,
	zamEnrolRequest,
} from "./zam/zam-link";

declare const __ZAM_CARD_COUNT__: number;

function element<T extends Element = HTMLElement>(selector: string): T {
	const found = document.querySelector<T>(selector);
	if (!found) throw new Error(`Missing page element: ${selector}`);
	return found;
}
const main = element<HTMLElement>("#main");
const dialog = element<HTMLDialogElement>("#dialog");
let progress = loadProgress();
let baseline = structuredClone(progress);
let view: "path" | "lesson" | "reference" = "path";
let routeNotice = "";
let arrival: Lesson | undefined;
let openStop = "";
let wantedStep: string | null = null;

function toTop(): void {
	const card = view === "lesson" ? main.querySelector(".studio") : null;
	const top = card ? card.getBoundingClientRect().top + scrollY - 4 : 0;
	window.scrollTo({ top, behavior: "instant" });
}

function stats(): void {
	const count = completion(progress);
	element("#progress-strip").innerHTML =
		`<label for="path-progress">${count.completed} von ${count.total} Lektionen geschafft</label><progress id="path-progress" value="${count.completed}" max="${count.total}">${count.percent}%</progress>`;
}

function persist(): void {
	const saved = saveProgress(progress, baseline);
	if (saved) baseline = structuredClone(progress);
	element<HTMLElement>("#storage-warning").hidden = saved;
	syncSavedState();
	stats();
}

/** Update open drafts or project fields after a cross-tab merge without blowing away the DOM. */
function syncSavedState(): void {
	const draft = main.querySelector<HTMLTextAreaElement>("#draft");
	if (view !== "lesson" || !draft) return;
	for (const field of main.querySelectorAll<
		HTMLInputElement | HTMLTextAreaElement
	>("[data-project]")) {
		const saved = progress.project[field.dataset.project as ProjectField];
		if (field.value !== saved) field.value = saved;
	}
	const key = draft.getAttribute("data-writing-key");
	if (!key) return;
	const saved = progress.drafts[key] ?? "";
	if (draft.value === saved) return;
	draft.value = saved;
	element<HTMLButtonElement>("#compare").disabled = !canReview(saved);
	element("#comparison").innerHTML = "";
	element("#writing-status").textContent =
		"Der Entwurf wurde in einem anderen Tab geändert. Bitte erneut vergleichen.";
}

const pageUrl = (): string => `${location.pathname}${location.search}`;

function navigate(id?: string): void {
	routeNotice = "";
	const lesson = id ? findLesson(id) : undefined;
	if (lesson) {
		progress.activeLessonId = lesson.id;
		openStop = String(lesson.lb);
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
	main.dataset.stage = view === "lesson" && lesson ? String(lesson.lb) : "";
	if (view === "lesson" && lesson) renderLesson(lesson);
	else if (view === "reference") renderReference();
	else renderPath();
	stats();
	main
		.querySelectorAll<HTMLButtonElement>("[data-lesson]")
		.forEach(
			(button) =>
				void button.addEventListener("click", () =>
					navigate(button.dataset.lesson),
				),
		);
	main.querySelector("#back")?.addEventListener("click", () => navigate());
}

function renderPath(): void {
	const next = LESSONS.find((lesson) => !isComplete(progress, lesson.id));
	main.innerHTML = `${wayHtml({
		stages: STAGES,
		lessons: LESSONS,
		done: (id) => isComplete(progress, id),
		stars: (lesson) => starsHtml(starsOf(progress, lesson)),
		next,
		begun: hasBegun(progress),
		arrival,
		open: openStop || String(next?.lb ?? STAGES[0].lb),
		notice: routeNotice
			? `<p class="notice" role="status">${esc(routeNotice)}</p>`
			: "",
	})}<details class="lesson-more"><summary>Für Eltern und Lehrkräfte</summary><p>Drei Werkstattziele, der Schnellcheck und drei Aufgaben mit Tipp reichen für den Stempel. Zwei schwerere Bonusaufgaben und der Extra-Text sind freiwillig. Die App bewertet eigene Texte nicht. Echte Wettermessungen, der Bodenversuch, die Verkehrszählung, das Länderplakat sowie Quellenrecherche und Präsentation gehören in den Unterricht. Ein Stempel zeigt bearbeitete Aufgaben, kein geprüftes Wissen. Teilen sich mehrere ein Benutzerkonto, löscht am Ende den Lernstand und die Texte: ganz unten auf der Seite.</p><button type="button" class="text-button" id="practice-info">Quellen und ergänzende Praxis ansehen →</button></details>`;
	bindWay(main, (stage) => {
		openStop = stage;
	});
	arrival = undefined;
	element("#continue").addEventListener("click", () =>
		navigate(next?.id ?? LESSONS[0].id),
	);
	element("#practice-info").addEventListener("click", () =>
		navigate("reference"),
	);
}

/** Next to every free-text field: explains local browser storage on shared accounts. */
const privacyNote = (): string =>
	`<details class="privacy"><summary>Wo bleibt mein Text?</summary><p>Nur in diesem Browser. Hast du dein eigenes Benutzerkonto oder teilst du es mit anderen? Falls du es teilst, lösche am Ende den Lernstand und die Texte. Das geht ganz unten auf der Seite.</p></details>`;

function renderLesson(lesson: Lesson): void {
	const step = wantedStep;
	wantedStep = null;
	renderStudioLesson(
		{
			main,
			progress: () => progress,
			persist,
			navigate,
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
		step,
	);
}

function renderReference(): void {
	main.innerHTML = `<div class="reference"><button type="button" class="text-button" id="back">← Zurück zur Expedition</button>
		<h1>Merksätze &amp; Praxis</h1>
		<p class="intro">Alle Merksätze für Europa, Klima, Landwirtschaft, Verkehr, Energie, Tourismus und aktuelle Fragen — plus Praxis-Aufträge für den Unterricht.</p>
		<section class="panel"><h2>So übst du</h2><p>Alle ${LESSONS.length} Lektionen sind frei zugänglich. Beim Üben startest du mit dem Schnellcheck, danach folgen drei Aufgaben mit Tipp.</p><p>Für die Werkstatt und fürs Üben bekommst du je einen Stern. Hast du alle drei Werkstattziele und die vier Pflichtaufgaben geschafft, ist die Lektion fertig und dein Stempel landet im Reisepass.</p><p>Für den dritten Stern gibt es zwei schwerere Bonusaufgaben ohne Tipp. Sie sind freiwillig. Bei „Zeigen“ kannst du zusätzlich den Extra-Text schreiben sowie dein Länderporträt und deinen Recherchebogen pflegen.</p></section>
		<section class="panel"><h2>Im Unterricht und außerhalb der App</h2><ul>
			<li>Führe über das Schuljahr dein eigenes Länderplakat zu einem europäischen Staat und zeige deine Befunde an der Karte.</li>
			<li>Miss Temperatur im Schatten, Niederschlag im Regenmesser und Windrichtung über eine Schulwoche zu festen Zeiten.</li>
			<li>Führe den Bodenversuch mit zwei gleich geneigten Schalen (bewachsen vs. unbedeckt) im Fachraum durch.</li>
			<li>Prüfe Herkunftsschilder von Lebensmitteln im Alltag, führe eine sichere 15-Minuten-Verkehrszählung vom Gehweg aus durch und erkunde einen Betrieb vor Ort.</li>
			<li>Untersuche die Wärme- und Stromversorgung deiner Schule (mit Erlaubnis), plane eine echte Reise mit Fahrplan und Luftbild und präsentiere ein selbst gewähltes aktuelles Ereignis aus zwei Quellen.</li>
		</ul></section>
		<section class="panel"><h2>Merksätze</h2>${STAGES.map(
			(stage) =>
				`<details><summary>LB ${stage.lb}: ${esc(stage.title)}</summary><ul class="source-list">${LESSONS.filter(
					(lesson) => lesson.lb === stage.lb,
				)
					.map(
						(lesson) =>
							`<li><button type="button" class="text-button" data-lesson="${lesson.id}">${esc(lesson.title)}</button><p>${esc(lesson.takeaway)}</p></li>`,
					)
					.join("")}</ul></details>`,
		).join("")}</section>
		<section class="panel"><h2>Quellen</h2><p class="small">Bilder und Karten sind vereinfachte Zeichnungen, nicht maßstabsgetreu. Kartengrundlage: Natural Earth (gemeinfrei). Lehrplanabgleich am 18. November 2026. Externe Quellen öffnen erst auf deinen Klick.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("")}</ul></section>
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
	const query = new URLSearchParams(location.search);
	const lesson = link.lessonId ? findLesson(link.lessonId) : undefined;
	routeNotice = "";
	if (lesson) {
		progress.activeLessonId = lesson.id;
		openStop = String(lesson.lb);
		wantedStep = hash.get("step") ?? query.get("step");
		view = "lesson";
	} else if (hash.has("lesson") || query.has("lesson")) {
		view = "path";
		routeNotice =
			"Diese Lektion ist nicht vorhanden. Wähle eine Station auf der Expedition.";
	} else view = hash.get("view") === "reference" ? "reference" : "path";
	if (view !== "lesson" && (hash.has("level") || query.has("level"))) {
		hash.delete("level");
		history.replaceState(null, "", pageUrl() + (hash.size ? `#${hash}` : ""));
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
		localStorage.setItem("geographie_rs6_theme", theme);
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
		/* Calm view still works for this visit. */
	}
});
showMotion();

element("#zam").addEventListener("click", () =>
	showDialog(
		"Mit ZAM behalten",
		`<p>Zu den ${LESSONS.length} Lektionen gehören zusammen ${__ZAM_CARD_COUNT__} Wiederholungskarten für ZAM. Jede Karte verlinkt direkt zurück zu ihrer Lektion.</p><p>Die Zelle heißt <strong>${esc(ZAM_CELL_ID)}</strong> („${esc(ZAM_CELL_TITLE)}“). In ZAM kannst du sagen: „${esc(zamEnrolRequest())}“</p><p>Hier kannst du ohne Konto und vollständig offline weiterüben. Die fachliche Lehrkraftprüfung ist noch offen.</p>`,
	),
);

element("#reset").addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen?",
		'<p>Deine Texte, dein Länderporträt, dein Recherchebogen, Sterne und Stempel dieses Geographie-6-Pakets werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button type="button" class="button danger" id="confirm-reset">Fortschritt löschen</button>',
	);
	element("#confirm-reset").addEventListener("click", () => {
		progress = resetProgress(progress);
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
	else syncSavedState();
	stats();
});
applyRoute();
