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
} from "./storage/progress";
import { studioLesson } from "./studio/content";
import { bindJourney, journeyHtml } from "./studio/journey";
import {
	forgetPlace,
	renderStudioLesson,
	starsHtml,
	stopListening,
} from "./studio/lesson";
import { starsOf } from "./studio/stars";
import { bindVoice, offerVoice } from "./studio/voice";
import type { Lesson } from "./types";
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
/** The second-language path moved to its own package in 2026-11; its lesson ids stay valid there. */
const SECOND_LANGUAGE_APP =
	"https://academy.zam-os.org/franzoesisch-2fs-gymnasium-6/";
let movedLesson = "";
/** The lesson the child has just come back from, shown once on the map. */
let arrival: Lesson | undefined;
/** The stop of the journey whose lessons the start page lists. */
let openStop = "";
/** A step named in the address, used once when the lesson opens. */
let wantedStep: string | null = null;

function toTop(): void {
	const card = view === "lesson" ? main.querySelector(".studio") : null;
	const top = card ? card.getBoundingClientRect().top + scrollY - 4 : 0;
	window.scrollTo({ top, behavior: "instant" });
}

function stats(): void {
	const count = completion(progress);
	element("#progress-strip").innerHTML =
		`<label for="path-progress">1. Fremdsprache · ${count.completed} von ${count.total} Lektionen geschafft</label><progress id="path-progress" value="${count.completed}" max="${count.total}">${count.percent}%</progress>`;
}

function persist(): void {
	const saved = saveProgress(progress, baseline);
	if (saved) baseline = structuredClone(progress);
	element<HTMLElement>("#storage-warning").hidden = saved;
	syncSavedState();
	stats();
}

/** Update an open draft or listening state from another tab without replacing the page. */
function syncSavedState(): void {
	if (view !== "lesson") return;
	const draft = main.querySelector<HTMLTextAreaElement>("#draft");
	if (draft && draft.dataset.key) {
		const saved = progress.drafts[draft.dataset.key] ?? "";
		if (draft.value !== saved) {
			draft.value = saved;
			const compare = main.querySelector<HTMLButtonElement>("#compare");
			if (compare) compare.disabled = !canReview(saved);
			const comparison = main.querySelector<HTMLElement>("#comparison");
			if (comparison) comparison.innerHTML = "";
			const status = main.querySelector<HTMLElement>("#writing-status");
			if (status)
				status.textContent =
					"Der Entwurf wurde in einem anderen Tab geändert. Bitte erneut vergleichen.";
		}
	}
	const partner = main.querySelector<HTMLInputElement>("#partner-listened");
	const line = main.querySelector<HTMLElement>("#listened-status");
	if (partner && line) {
		const evidence = progress.listening[progress.activeLessonId];
		partner.checked = evidence?.partner === true;
		const modes = [
			evidence?.synthetic ? "Computerstimme" : "",
			evidence?.partner ? "vorgelesen" : "",
		].filter(Boolean);
		line.textContent = modes.length
			? `Zugehört ✓ (${modes.join(", ")})`
			: "Noch nicht zugehört.";
	}
}

const pageUrl = (): string =>
	trainingBaseUrl(location.pathname, location.search);

function navigate(id?: string): void {
	stopListening();
	routeNotice = "";
	movedLesson = "";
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
	const moved = movedLesson
		? `<p class="notice" role="status">Diese Lektion gehört zu Französisch als 2. Fremdsprache und hat jetzt ein eigenes Paket: <a href="${esc(`${SECOND_LANGUAGE_APP}#lesson=${movedLesson}`)}">Französisch 6 (2. Fremdsprache) öffnen</a>.</p>`
		: "";
	const notice = `${moved}${routeNotice ? `<p class="notice" role="status">${esc(routeNotice)}</p>` : ""}`;
	main.innerHTML = `${journeyHtml({
		stages: STAGES,
		lessons: LESSONS,
		done: (id) => isComplete(progress, id),
		stars: (lesson) => starsHtml(starsOf(progress, lesson)),
		next,
		begun: hasBegun(progress),
		arrival,
		open: openStop || next?.stage || STAGES[0].id,
		notice,
	})}<details class="lesson-more"><summary>Für Eltern und Lehrkräfte</summary><p>Die App bewertet weder Aussprache noch eigene Texte. Echte Gespräche, natürliche Aufnahmen und ein eigenes Vokabelheft gehören zusätzlich dazu. Ein Reise-Ticket zeigt bearbeitete Aufgaben, keine geprüfte Sprachkompetenz. Antworten und Texte bleiben nur in diesem Browser (localStorage). Teilen sich mehrere ein Benutzerkonto, löscht am Ende den Lernstand und die Texte: ganz unten auf der Seite.</p><p>Du hast in Klasse 6 mit Französisch begonnen? Dann übe mit <a href="${SECOND_LANGUAGE_APP}">Französisch 6 (2. Fremdsprache)</a>.</p><button type="button" class="text-button" id="practice-info">Quellen und ergänzende Praxis ansehen →</button></details>`;
	bindJourney(main, (stage) => {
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
	main.innerHTML = `<div class="reference"><button type="button" class="text-button" id="back">← Zur Karte</button>
		<h1>Merksätze &amp; Praxis</h1>
		<p class="intro">Hier findest du alle Merksätze und Ideen zum Weiterüben für dein zweites Jahr Französisch.</p>
		<section class="panel"><h2>So übst du</h2><p>Alle ${LESSONS.length} Lektionen sind frei zugänglich. Beim Üben startest du mit dem Schnellcheck und drei Aufgaben mit Tipp. Danach folgen zwei schwerere Bonusaufgaben ohne Tipp – sie sind freiwillig.</p><p>In jeder Lektion sammelst du drei Sterne: einen für die Werkstatt, einen für die Aufgaben und einen für den Bonus.</p><p>Sind die Werkstatt und die Aufgaben mit Tipp geschafft, bekommst du ein neues Reise-Ticket – auch ohne Bonus. Bei den drei Hörlektionen gehört das Zuhören dazu. Beim Zeigen schreibst du deinen Text und kannst freiwillig einen zweiten Extra-Text probieren.</p></section>
		<section class="panel"><h2>Mit anderen und außerhalb der App</h2><ul>
			<li>Die drei Hörtexte liest eine Computerstimme deines Geräts vor. Höre zusätzlich echte Aufnahmen mit verschiedenen Stimmen.</li>
			<li>Sprich die Dialoge mit einem Partner. Eine Rückmeldung zur Aussprache gibt dir nur ein Mensch.</li>
			<li>Führe ein Vokabelheft mit Artikel, Plural, Verbformen und Beispielsatz. Die App zeigt nur einen ausgewählten Wortschatz.</li>
			<li>Für aktuelle Ereignisse und Fahrpläne brauchst du geprüfte Quellen und eine erwachsene Person.</li>
		</ul></section>
		<section class="panel"><h2>Hinweis für Eltern und Lehrkräfte</h2><p>Antworten, eigene Texte und Häkchen speichert die App nur im Browser dieses Geräts (localStorage). Sie werden nicht verschickt, nicht ausgewertet und nicht mit anderen Geräten abgeglichen. Teilen sich mehrere Kinder ein Benutzerkonto, sollte am Ende „Lokalen Fortschritt zurücksetzen“ gewählt werden; das löscht auch die Texte. Die App ersetzt weder den Unterricht noch eine Rückmeldung durch eine Lehrkraft.</p><p>Französisch als 2. Fremdsprache (Beginn in Klasse 6) hat ein eigenes Paket: <a href="${SECOND_LANGUAGE_APP}">Französisch 6 (2. Fremdsprache)</a>.</p></section>
		<section class="panel"><h2>Merksätze</h2>${STAGES.map(
			(stage) =>
				`<details><summary lang="fr">${esc(stage.title)}</summary><ul class="source-list">${LESSONS.filter(
					(lesson) => lesson.stage === stage.id,
				)
					.map(
						(lesson) =>
							`<li><button type="button" class="text-button" data-lesson="${lesson.id}" lang="fr">${esc(lesson.title)}</button><p>${esc(lesson.takeaway)}</p></li>`,
					)
					.join("")}</ul></details>`,
		).join("")}</section>
		<section class="panel"><h2>Quellen</h2><p class="small">Die Übungstexte und Dialoge sind eigens geschrieben; Personen, Zeiten und Fahrpläne sind erfunden. Lehrplanabgleich am 20. November 2026. Die Quellen öffnen erst auf deinen Klick.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("")}</ul></section>
	</div>`;
}

function showDialog(title: string, html: string): void {
	dialog.innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${esc(title)}</h2><button type="button" class="icon-button" id="close-dialog" aria-label="Schließen">×</button></div>${html}`;
	element("#close-dialog").addEventListener("click", () => dialog.close());
	dialog.showModal();
}

function applyRoute(): void {
	stopListening();
	const link = parseTrainingDeepLink(location.hash, location.search);
	const hash = new URLSearchParams(location.hash.replace(/^#/, ""));
	const search = new URLSearchParams(location.search);
	routeNotice = "";
	movedLesson = "";
	if (link.lessonId?.startsWith("f6-2-")) {
		const target = `${SECOND_LANGUAGE_APP}#lesson=${link.lessonId}`;
		// Online the old address forwards; the offline copy shows the link instead.
		if (
			location.protocol === "https:" &&
			location.hostname === "academy.zam-os.org"
		) {
			location.replace(target);
			return;
		}
		movedLesson = link.lessonId;
		view = "path";
	} else {
		const lesson = link.lessonId ? findLesson(link.lessonId) : undefined;
		if (lesson) {
			progress.activeLessonId = lesson.id;
			openStop = lesson.stage;
			wantedStep = hash.get("step");
			view = "lesson";
		} else if (hash.has("lesson") || search.has("lesson")) {
			view = "path";
			routeNotice =
				"Diese Lektion ist nicht vorhanden. Wähle eine Lektion auf der Karte.";
		} else view = hash.get("view") === "reference" ? "reference" : "path";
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
		localStorage.setItem("franzoesisch_gym6_theme", theme);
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
		`<p>Für die ${LESSONS.length} Lektionen sind ${LESSONS.length * 3} Wiederholungsfragen vorbereitet. Jede führt zurück zu ihrer Lektion.</p><p>Wenn die Zelle veröffentlicht und in ZAM verfügbar ist, findest du sie unter „Aus der ZAM Academy“. Die Zelle heißt <strong>${esc(ZAM_CELL_ID)}</strong>. Die Karten für Französisch als 2. Fremdsprache gehören jetzt zur Zelle des Pakets „Französisch 6 (2. Fremdsprache)“ und behalten ihren Lernstand.</p><p>Du kannst hier auch ohne Konto alle Lektionen offline üben.</p>`,
	),
);
element("#reset").addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen?",
		'<p>Deine Texte, Sterne und Reise-Tickets dieses Französisch-Pakets werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button type="button" class="button danger" id="confirm-reset">Fortschritt löschen</button>',
	);
	element("#confirm-reset").addEventListener("click", () => {
		progress = resetProgress(progress);
		forgetPlace();
		dialog.close();
		navigate();
	});
});
window.addEventListener("hashchange", applyRoute);
window.addEventListener("pagehide", stopListening);
window.addEventListener("storage", (event) => {
	if (event.key !== STORAGE_KEY) return;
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
