import "./styles.css";
import "./studio/studio.css";
import { findLesson, LESSONS, SOURCES, STAGES } from "./curriculum";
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
	writingKey,
} from "./storage/progress";
import { bindCity, cityHtml } from "./studio/city";
import { studioLesson } from "./studio/content";
import {
	forgetPlace,
	renderStudioLesson,
	starsHtml,
	stopReciting,
} from "./studio/lesson";
import { starsOf } from "./studio/stars";
import { tablesHtml } from "./studio/tables";
import { bindVoice, offerVoice } from "./studio/voice";
import type { Lesson, TextSlot } from "./types";
import {
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "./zam/zam-link";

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
/** The lesson the learner has just come back from, shown once in the city. */
let arrival: Lesson | undefined;
/** The site whose lessons the start page lists. */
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
/** Update open drafts without replacing the step. */
function syncSavedState(): void {
	if (view !== "lesson") return;
	for (const slot of [1, 2] as TextSlot[]) {
		const suffix = slot === 1 ? "" : "-2";
		const draft = main.querySelector<HTMLTextAreaElement>(`#draft${suffix}`);
		if (!draft) continue;
		const key = writingKey(progress.activeLessonId, slot);
		const saved = progress.drafts[key] ?? "";
		if (draft.value === saved) continue;
		draft.value = saved;
		const compare = main.querySelector<HTMLButtonElement>(`#compare${suffix}`);
		if (compare) compare.disabled = !canReview(saved);
		const comparison = main.querySelector<HTMLElement>(`#comparison${suffix}`);
		if (comparison) comparison.innerHTML = "";
		const status = main.querySelector<HTMLElement>(`#writing-status${suffix}`);
		if (status)
			status.textContent =
				"Der Entwurf wurde in einem anderen Tab geändert. Bitte erneut vergleichen.";
		if (slot === 2 && saved) {
			const second = main.querySelector<HTMLDetailsElement>("#second-text");
			if (second) second.open = true;
		}
	}
}
const pageUrl = (): string =>
	trainingBaseUrl(location.pathname, location.search);
function navigate(id?: string): void {
	stopReciting();
	routeNotice = "";
	const lesson = id ? findLesson(id) : undefined;
	if (lesson) {
		progress.activeLessonId = lesson.id;
		openStop = lesson.stage;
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
	main.dataset.stage = view === "lesson" ? lesson?.stage : "";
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
	main.innerHTML = `${cityHtml({
		stages: STAGES,
		lessons: LESSONS,
		done: (id) => isComplete(progress, id),
		stars: (lesson) => starsHtml(starsOf(progress, lesson)),
		next,
		begun: hasBegun(progress),
		arrival,
		open: openStop || next?.stage || STAGES[0].id,
		notice: routeNotice
			? `<p class="notice" role="status">${esc(routeNotice)}</p>`
			: "",
	})}<details class="lesson-more"><summary>Für Eltern und Lehrkräfte</summary><p>Die App bewertet weder Aussprache noch eigene Texte. Lautes Lesen vor anderen, Unterrichtsgespräche und ein eigenes Vokabelheft gehören zusätzlich dazu. Ein fertiges Bauwerk zeigt bearbeitete Aufgaben, keine geprüften Lateinkenntnisse. Teilen sich mehrere ein Benutzerkonto, löscht am Ende den Lernstand und die Texte: ganz unten auf der Seite.</p><button type="button" class="text-button" id="practice-info">Quellen und ergänzende Praxis ansehen →</button></details>`;
	bindCity(main, (stage) => {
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
	main.innerHTML = `<div class="reference"><button type="button" class="text-button" id="back">← Zurück nach Rom</button>
		<h1>Merksätze &amp; Praxis</h1>
		<p class="intro">Hier findest du alle Merksätze, Formentabellen und Ideen zum Weiterüben für Latein 6 (1. Fremdsprache).</p>
		<section class="panel"><h2>So übst du</h2><p>Alle ${LESSONS.length} Lektionen sind frei zugänglich. Beim Üben bearbeitest du eine Aufgabenreihe: zuerst den Kurzcheck und drei Aufgaben mit Tipp, danach zwei schwerere freiwillige Bonusaufgaben ohne Tipp.</p><p>In jeder Lektion sammelst du drei Sterne: Werkstatt, Aufgaben und Bonus.</p><p>Sind die Werkstatt und die Aufgaben mit Tipp geschafft, wächst ein Bauwerk in Rom weiter und du bekommst ein neues Fresko – der Bonus ist freiwillig. Bei drei Lektionen gehört dazu, dass du einen Text laut liest. Bei „Zeigen“ wartet unter deiner Schreibaufgabe ein freiwilliges Extra.</p></section>
		<section class="panel"><h2>Formen auf einen Blick</h2>${tablesHtml()}</section>
		<section class="panel"><h2>Mit anderen und außerhalb der App</h2><ul>
			<li>Lies die lateinischen Texte jemandem laut vor. Eine Rückmeldung zur Aussprache gibt dir nur ein Mensch.</li>
			<li>Die Computerstimme deines Geräts klingt oft italienisch oder deutsch. Sie hilft beim Mitlesen, ist aber kein Vorbild für die Betonung.</li>
			<li>Führe ein Vokabelheft mit Genitiv, Stammformen und Eselsbrücken (Grundwortschatz ca. 900 Wörter bis Ende Klasse 6).</li>
			<li>Standbild, Hörszene, Lernplakat und Museumsbesuch (z. B. Glyptothek / Antikensammlungen) planst du mit deiner Klasse.</li>
		</ul></section>
		<section class="panel"><h2>Merksätze</h2>${STAGES.map(
			(stage) =>
				`<details><summary>${esc(stage.title)}</summary><ul class="source-list">${LESSONS.filter(
					(lesson) => lesson.stage === stage.id,
				)
					.map(
						(lesson) =>
							`<li><button type="button" class="text-button" data-lesson="${lesson.id}">${esc(lesson.title)}</button><p>${esc(lesson.takeaway)}</p></li>`,
					)
					.join("")}</ul></details>`,
		).join("")}</section>
		<section class="panel"><h2>Quellen</h2><p class="small">Die Übungssätze sind eigens geschrieben; Zitate antiker Autoren (z. B. Plinius, Ovid) sind gekennzeichnet. Lehrplanabgleich am 24. November 2026. Die Quellen öffnen erst auf deinen Klick.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("")}</ul></section>
	</div>`;
}
function showDialog(title: string, html: string): void {
	dialog.innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${esc(title)}</h2><button type="button" class="icon-button" id="close-dialog" aria-label="Schließen">×</button></div>${html}`;
	element("#close-dialog").addEventListener("click", () => dialog.close());
	dialog.showModal();
}
function applyRoute(): void {
	stopReciting();
	const link = parseTrainingDeepLink(location.hash, location.search);
	const hash = new URLSearchParams(location.hash.replace(/^#/, ""));
	const search = new URLSearchParams(location.search);
	const lesson = link.lessonId ? findLesson(link.lessonId) : undefined;
	routeNotice = "";
	if (lesson) {
		progress.activeLessonId = lesson.id;
		openStop = lesson.stage;
		wantedStep = hash.get("step");
		view = "lesson";
		if (hash.has("level") || search.has("lesson") || search.has("level")) {
			const stepPart = wantedStep
				? `&step=${encodeURIComponent(wantedStep)}`
				: "";
			history.replaceState(
				null,
				"",
				`${pageUrl()}#lesson=${lesson.id}${stepPart}`,
			);
		}
	} else if (hash.has("lesson") || search.has("lesson")) {
		view = "path";
		routeNotice =
			"Diese Lektion ist nicht vorhanden. Wähle eine Lektion in Rom.";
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
		localStorage.setItem("latein_gym6_theme", theme);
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
		`<p>Zu jeder Lektion gehören drei Wiederholungsfragen für ZAM, zusammen ${LESSONS.length * 3}. Jede führt zurück zu ihrer Lektion.</p><p>Sie stehen im Academy-Katalog. In ZAM findest du sie unter „Aus der ZAM Academy“, sobald ZAM die Academy-Zelle übernommen hat. Die Zelle heißt <strong>${esc(ZAM_CELL_ID)}</strong>.</p><p>Hier kannst du ohne Konto weiterüben.</p>`,
	),
);
element("#reset").addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen?",
		'<p>Deine Texte, Sterne und Fresken dieses Latein-Pakets werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button type="button" class="button danger" id="confirm-reset">Fortschritt löschen</button>',
	);
	element("#confirm-reset").addEventListener("click", () => {
		progress = resetProgress(progress);
		forgetPlace();
		dialog.close();
		navigate();
	});
});
window.addEventListener("hashchange", applyRoute);
window.addEventListener("pagehide", stopReciting);
window.addEventListener("storage", (event) => {
	if (event.key !== null && event.key !== STORAGE_KEY) return;
	// Read the current value: an older queued event must not undo a newer save.
	const stored = loadProgress();
	const wasReset = stored.resetAt > progress.resetAt;
	progress = mergeProgress(stored, progress, baseline);
	baseline = structuredClone(stored);
	if (wasReset) {
		forgetPlace();
		render();
	} else if (view === "path") render();
	else syncSavedState();
	stats();
});
bindVoice(main);
void offerVoice();
applyRoute();
