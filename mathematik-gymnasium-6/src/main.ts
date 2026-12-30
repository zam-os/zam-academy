import "./styles.css";
import "./lab/styles.css";
import "./studio/studio.css";
import { ALL_LESSONS, findLessonById, STAGES } from "./curriculum";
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
import type { Lesson } from "./model/types";
import { studioLesson } from "./studio/content";
import {
	forgetPlace,
	formulasHtml,
	renderStudioLesson,
	ruleOf,
	stageNumber,
	starsHtml,
} from "./studio/lesson";
import { starsOf } from "./studio/stars";
import { forgetTasks } from "./studio/tasks";
import { AREAS, bindWay, wayHtml } from "./studio/way";
import { parseTrainingDeepLink, trainingBaseUrl, ZAM_CELL_ID } from "./zam/zam-link";

function element<T extends Element = HTMLElement>(selector: string): T {
	const found = document.querySelector<T>(selector);
	if (!found) throw new Error(`Missing page element: ${selector}`);
	return found;
}
const main = element<HTMLElement>("#main");
const dialog = element<HTMLDialogElement>("#dialog");
const findLesson = (id: string): Lesson | undefined => findLessonById(id)?.lesson;
let progress = loadProgress();
let baseline = structuredClone(progress);
let view: "path" | "lesson" | "reference" = "path";
let routeNotice = "";
/** The lesson the child has just come back from, shown once on the way. */
let arrival: Lesson | undefined;
/** The area whose lessons the start page lists. */
let openStop = "";
/** A step named in the address, used once when the lesson opens. */
let wantedStep: string | null = null;
/** A lesson starts with its card at the top edge, so the first step fits. */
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
/** Update a draft without replacing an open form. */
function syncSavedState(): void {
	const draft = main.querySelector<HTMLTextAreaElement>("#draft");
	if (view !== "lesson" || !draft) return;
	const saved = progress.drafts[progress.activeLessonId] ?? "";
	if (draft.value === saved) return;
	draft.value = saved;
	element<HTMLButtonElement>("#compare").disabled = !canReview(saved);
	element("#comparison").innerHTML = "";
	element("#writing-status").textContent =
		"Der Entwurf wurde in einem anderen Tab geändert. Bitte erneut vergleichen.";
}
const pageUrl = (): string => trainingBaseUrl(location.pathname, location.search);
function navigate(id?: string): void {
	routeNotice = "";
	const lesson = id ? findLesson(id) : undefined;
	if (lesson) {
		progress.activeLessonId = lesson.id;
		openStop = String(stageNumber(lesson));
		view = "lesson";
	} else view = id === "reference" ? "reference" : "path";
	const hash =
		view === "lesson" ? `#lesson=${id}` : view === "reference" ? "#view=reference" : "";
	history.replaceState(null, "", `${pageUrl()}${hash}`);
	persist();
	render();
	main.focus({ preventScroll: true });
	toTop();
}
function render(): void {
	document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((button) => {
		if (
			button.dataset.view === view ||
			(view === "lesson" && button.dataset.view === "path")
		)
			button.setAttribute("aria-current", "page");
		else button.removeAttribute("aria-current");
	});
	const lesson = findLesson(progress.activeLessonId);
	main.dataset.stage = view === "lesson" && lesson ? String(stageNumber(lesson)) : "";
	if (view === "lesson" && lesson) renderLesson(lesson);
	else if (view === "reference") renderReference();
	else renderPath();
	stats();
	main
		.querySelectorAll<HTMLButtonElement>("[data-lesson]")
		.forEach(
			(button) =>
				void button.addEventListener("click", () => navigate(button.dataset.lesson)),
		);
	main.querySelector("#back")?.addEventListener("click", () => navigate());
}
function renderPath(): void {
	const next = ALL_LESSONS.find((lesson) => !isComplete(progress, lesson.id));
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
	})}<details class="lesson-more"><summary>Für Eltern und Lehrkräfte</summary><p>Jede Lektion hat fünf Schritte: Entdecken, Verstehen, Werkstatt, Üben, Zeigen. Die App rechnet Aufgaben nach, eigene Texte bewertet sie nicht. Zeichnen, Messen, Recherchieren und das Vorstellen eigener Lösungen übt ihr zusätzlich im Unterricht. Ein Bauwerk zeigt bearbeitete Aufgaben, kein geprüftes Wissen. Teilen sich mehrere ein Benutzerkonto, löscht am Ende den Lernstand und die Texte: ganz unten auf der Seite.</p><button type="button" class="text-button" id="practice-info">Merksätze und Ideen für draußen ansehen →</button></details>`;
	bindWay(main, (stage) => {
		openStop = stage;
	});
	arrival = undefined;
	element("#continue").addEventListener("click", () =>
		navigate(next?.id ?? ALL_LESSONS[0].id),
	);
	element("#practice-info").addEventListener("click", () => navigate("reference"));
}
/** Next to every text field: where the text stays, and who can see it. */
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
			privacyNote,
			address: (open) =>
				history.replaceState(null, "", `${pageUrl()}#lesson=${lesson.id}&step=${open}`),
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
	main.innerHTML = `<div class="reference"><button type="button" class="text-button" id="back">← Zurück zur Stadt</button>
		<h1>Formeln &amp; Merksätze</h1>
		<p class="intro">Hier schlägst du nach. Jede Überschrift führt zu ihrer Lektion.</p>
		<section class="panel"><h2>Zum Nachschlagen</h2>${STAGES.map(
			(stage) =>
				`<details><summary>${esc(stage.title)}</summary><ul class="source-list rules">${stage.lessons
					.map(
						(lesson) =>
							`<li><button type="button" class="text-button" data-lesson="${lesson.id}">${esc(lesson.title)}</button><p>${ruleOf(lesson)}</p>${formulasHtml(lesson)}</li>`,
					)
					.join("")}</ul></details>`,
		).join("")}</section>
		<section class="panel"><h2>So übst du</h2><p>Alle ${ALL_LESSONS.length} Lektionen sind frei zugänglich. Beim Üben kommen erst ein Schnellcheck und drei Aufgaben mit Tipp. Danach warten zwei schwerere Aufgaben als Bonus.</p><p>In jeder Lektion sammelst du drei Sterne: einen in der Werkstatt, einen für die Aufgaben und einen für den Bonus.</p><p>Sind die Werkstatt und die Aufgaben geschafft, steht ein neues Bauwerk in deiner Stadt. Den Bonus brauchst du dafür nicht. Dein Plan kommt in den Stadtatlas.</p></section>
		<section class="panel"><h2>Mit anderen und außerhalb der App</h2><ul>
			<li>Zeichne ein Parallelogramm. Schneide ein Dreieck ab und lege die Fläche zu einem Rechteck um.</li>
			<li>Baue einen Körper aus Würfeln. Zerlege ihn auf zwei Arten und vergleiche die Volumina.</li>
			<li>Schätze zuerst, wie lang, schwer oder voll etwas ist. Miss oder wiege dann nach.</li>
			<li>Falte dein gezeichnetes Quadernetz. Wo treffen sich die Kanten?</li>
			<li>Sammle Daten zu eurem Schulweg. Zeichne ein Kreisdiagramm und prüfe die Anteile mit einer Tabellenkalkulation.</li>
			<li>Erkläre jemandem deinen Rechenweg. Vergleicht, wer anders gerechnet hat.</li>
		</ul></section>
		<section class="panel"><h2>Quelle</h2><p class="small">Alle Bilder sind vereinfachte Zeichnungen, nicht maßstabsgetreu. Nora, Tariq und die Flussstadt sind erfunden. Preise, Fahrzeiten und Umfragedaten sind ausgedacht. Lehrplanabgleich am 30. Dezember 2026.</p><ul class="source-list"><li><a href="https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/6/mathematik" target="_blank" rel="noopener noreferrer">LehrplanPLUS Bayern · Mathematik 6 Gymnasium</a></li></ul></section>
	</div>`;
}
function showDialog(title: string, html: string): void {
	dialog.innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${esc(title)}</h2><button type="button" class="icon-button" id="close-dialog" aria-label="Schließen">×</button></div>${html}`;
	element("#close-dialog").addEventListener("click", () => dialog.close());
	dialog.showModal();
}
main.addEventListener("click", (event) => {
	const button = (event.target as Element).closest<HTMLElement>("button[data-plan]");
	const drawing = button?.querySelector("svg");
	const lesson = findLessonById(button?.dataset.plan ?? "")?.lesson;
	if (drawing && lesson)
		showDialog(
			lesson.title,
			`<div class="plan-detail" tabindex="0" role="region" aria-label="Plan, auf schmalen Bildschirmen seitlich verschiebbar">${drawing.outerHTML}</div>`,
		);
});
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
	} else if (hash.has("lesson") || new URLSearchParams(location.search).has("lesson")) {
		view = "path";
		routeNotice = "Diese Lektion ist nicht vorhanden. Wähle eine Lektion in der Stadt.";
	} else view = hash.get("view") === "reference" ? "reference" : "path";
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
		localStorage.setItem("mathe_gy6_theme", theme);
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
		`<p>Zu jeder Lektion gehören drei Wiederholungsfragen für ZAM, zusammen ${ALL_LESSONS.length * 3}. Jede führt zurück zu ihrer Lektion.</p><p>Sie stehen im Academy-Katalog. In ZAM findest du sie unter „Aus der ZAM Academy“, sobald ZAM die Academy-Zelle übernommen hat. Die Zelle heißt <strong>${esc(ZAM_CELL_ID)}</strong>.</p><p>Hier kannst du ohne Konto weiterüben.</p>`,
	),
);
function clearOpenWork(): void {
	forgetPlace();
	forgetTasks();
	arrival = undefined;
	dialog.close();
}
element("#reset").addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen?",
		'<p>Deine Texte, Sterne, Bauwerke und Pläne in diesem Mathematik-Paket werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button type="button" class="button danger" id="confirm-reset">Fortschritt löschen</button>',
	);
	element("#confirm-reset").addEventListener("click", () => {
		progress = resetProgress(progress);
		clearOpenWork();
		navigate();
	});
});
window.addEventListener("hashchange", applyRoute);
window.addEventListener("storage", (event) => {
	if (event.key !== STORAGE_KEY) return;
	// Read the current value: an older queued event must not undo a newer save.
	const stored = loadProgress();
	const reset = stored.resetAt > progress.resetAt;
	progress = mergeProgress(stored, progress, baseline);
	baseline = structuredClone(stored);
	if (reset) clearOpenWork();
	if (reset || view === "path") render();
	else {
		syncSavedState();
		stats();
	}
});
applyRoute();
