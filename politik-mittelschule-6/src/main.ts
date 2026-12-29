import "./styles.css";
import "./studio/studio.css";
import { findLesson, LESSONS, SOURCES, STAGES, TERMS } from "./curriculum";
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
	renderStudioLesson,
	starsHtml,
	syncStudioShow,
} from "./studio/lesson";
import { starsOf } from "./studio/stars";
import { bindTrail, trailHtml } from "./studio/trail";
import {
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "./zam/zam-link";

const THEME_STORAGE_KEY = "politik_ms6_theme";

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
/** The lesson the child has just come back from, shown once on the trail. */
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

function lessonProgressSignature(lesson: Lesson | undefined): string {
	if (!lesson) return "";
	return JSON.stringify({
		resetAt: progress.resetAt,
		stars: starsOf(progress, lesson),
		goals: progress.goals.filter((g) => g.startsWith(`${lesson.id}:`)),
		solved: progress.solved.filter((s) => s.startsWith(`${lesson.id}:`)),
		quiz: progress.quizDone.includes(lesson.id),
		workshop: progress.workshopDone.includes(lesson.id),
		writing: progress.writingDone.filter((w) => w.startsWith(`${lesson.id}:`)),
	});
}

function refreshLessonStars(): void {
	if (view !== "lesson") return;
	const lesson = findLesson(progress.activeLessonId);
	const starBox = main.querySelector("#stars");
	if (lesson && starBox)
		starBox.innerHTML = starsHtml(starsOf(progress, lesson));
}

function persist(): void {
	void saveProgress(progress, baseline, (saved) => {
		baseline = structuredClone(saved);
	}).then((saved) => {
		element<HTMLElement>("#storage-warning").hidden = saved;
		const draftChanged = syncSavedState();
		if (view === "lesson" && main.querySelector("#draft"))
			syncStudioShow(draftChanged);
		else refreshLessonStars();
		stats();
	});
	stats();
}

/** Update a draft without replacing an open form. Returns true if the textarea changed. */
function syncSavedState(): boolean {
	const draft = main.querySelector<HTMLTextAreaElement>("#draft");
	if (view !== "lesson" || !draft) return false;
	const saved = progress.drafts[draft.dataset.key ?? ""] ?? "";
	if (draft.value === saved) return false;
	draft.value = saved;
	element<HTMLButtonElement>("#compare").disabled = !canReview(saved);
	element("#comparison").innerHTML = "";
	element("#writing-status").textContent =
		"Der Entwurf wurde in einem anderen Tab geändert. Bitte erneut vergleichen.";
	return true;
}

const pageUrl = (): string =>
	trainingBaseUrl(location.pathname, location.search);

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
	main.innerHTML = `${trailHtml({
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
	})}<details class="lesson-more"><summary>Für Eltern und Lehrkräfte</summary><p>Drei Werkstattziele, der Schnellcheck und drei Aufgaben mit Tipp reichen für das Fundstück. Zwei schwierigere Bonusaufgaben und der zweite Text sind freiwillig. Die App bewertet eigene Texte nicht. Stadtspuren vor Ort, das freiwillige Familiengespräch und echte Beteiligung in der Gemeinde gehören zusätzlich in den Unterricht. Ein Fundstück zeigt bearbeitete Aufgaben, kein geprüftes Wissen. Teilen sich mehrere ein Benutzerkonto, löscht am Ende den Lernstand und die Texte: ganz unten auf der Seite.</p><button type="button" class="text-button" id="practice-info">Begriffe, Merksätze und Quellen ansehen →</button></details>`;
	bindTrail(main, (stage) => {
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
	main.innerHTML = `<div class="reference"><button type="button" class="text-button" id="back">← Zurück zur Reisekarte</button>
		<h1>Nachschlagen</h1>
		<p class="intro">Hier findest du alle wichtigen Begriffe, Merksätze und Ideen für den Unterricht.</p>
		<section class="panel"><h2>So übst du</h2><p>Alle ${LESSONS.length} Lektionen sind frei zugänglich. Beim Üben löst du den Schnellcheck und drei Aufgaben mit Tipp. Danach kommen zwei Bonusaufgaben: Sie sind schwerer und freiwillig.</p><p>In jeder Lektion kannst du drei Sterne sammeln: für die Werkstatt, für die Aufgaben und für den Bonus.</p><p>Sind die Werkstatt und die Aufgaben geschafft, kommt ein Fundstück auf deine Zeitleiste. Den Bonus brauchst du dafür nicht.</p></section>
		<section class="panel"><h2>Mit anderen und außerhalb der App</h2><ul>
			<li>Erkunde mit deiner Klasse historische Stadtspuren vor Ort oder auf einem aktuellen Stadtplan (z. B. Stadttor, Mauerverlauf, Marktplatz).</li>
			<li>Führe freiwillig ein Gespräch in deiner Familie über die Wahl des Wohnorts – ohne private Daten in der App zu speichern.</li>
			<li>Schau mit deiner Klasse in ein aktuelles Gemeindeblatt oder eine öffentliche Tagesordnung und erprobt einen Beteiligungsweg vor Ort.</li>
			<li>Besucht eine Burg oder ein Kloster in Bayern, um Spuren weltlicher und geistlicher Herrschaft selbst zu prüfen.</li>
		</ul></section>
		<section class="panel"><h2>Wichtige Begriffe</h2><dl class="glossary">${TERMS.map(
			([term, explanation]) =>
				`<dt><strong>${esc(term)}</strong></dt><dd>${esc(explanation)}</dd>`,
		).join("")}</dl></section>
		<section class="panel"><h2>Merksätze</h2>${STAGES.map(
			(stage) =>
				`<details><summary>${esc(stage.title)}</summary><ul class="source-list">${LESSONS.filter(
					(lesson) => lesson.lb === stage.lb,
				)
					.map(
						(lesson) =>
							`<li><button type="button" class="text-button" data-lesson="${lesson.id}">${esc(lesson.title)}</button><p>${esc(lesson.takeaway)}</p></li>`,
					)
					.join("")}</ul></details>`,
		).join("")}</section>
		<section class="panel"><h2>Quellen</h2><p class="small">Alle Bilder sind vereinfachte Zeichnungen, nicht maßstabsgetreu und keine Fotos. Die Karten beruhen auf freien Daten von Natural Earth (v5.1.1, 1:110m); Flüsse, Gebirge und der Stadtplan sind schematisch. Lehrplanabgleich am 18. Dezember 2026. Die Quellen öffnen erst auf deinen Klick.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("")}</ul></section>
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
			"Diese Lektion ist nicht vorhanden. Wähle eine Lektion auf der Reisekarte.";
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
		localStorage.setItem(THEME_STORAGE_KEY, theme);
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
		`<p>Zu jeder Lektion gehören zwei Wiederholungsfragen für ZAM, zusammen ${LESSONS.length * 2}. Jede führt zurück zu ihrer Lektion.</p><p>Sie stehen im Academy-Katalog. In ZAM findest du sie unter „Aus der ZAM Academy“, sobald ZAM die Academy-Zelle übernommen hat. Die Zelle heißt <strong>${esc(ZAM_CELL_ID)}</strong>.</p><p>Hier kannst du ohne Konto weiterüben.</p>`,
	),
);
element("#reset").addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen?",
		'<p>Deine Texte, Sterne und Fundstücke in diesem GPG-Paket werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button type="button" class="button danger" id="confirm-reset">Fortschritt löschen</button>',
	);
	element("#confirm-reset").addEventListener("click", () => {
		progress = resetProgress(progress);
		forgetPlace();
		dialog.close();
		navigate();
	});
});
window.addEventListener("hashchange", applyRoute);
window.addEventListener("storage", (event) => {
	if (event.key !== STORAGE_KEY && event.key !== null) return;
	// Read the current value: an older queued event must not undo a newer save.
	const previousResetAt = progress.resetAt;
	const lesson =
		view === "lesson" ? findLesson(progress.activeLessonId) : undefined;
	const before = lessonProgressSignature(lesson);
	const stored = loadProgress();
	const wasReset =
		stored.resetAt > previousResetAt ||
		(event.key === null && stored.resetAt === 0 && hasBegun(progress));
	progress = wasReset
		? { ...stored, activeLessonId: progress.activeLessonId }
		: mergeProgress(stored, progress, baseline);
	baseline = structuredClone(stored);
	if (wasReset) {
		const openStep =
			view === "lesson"
				? (main
						.querySelector<HTMLElement>('.stepper [aria-current="step"]')
						?.dataset.step ?? null)
				: null;
		forgetPlace();
		wantedStep = openStep;
		render();
	} else if (view === "path") {
		render();
	} else if (view === "lesson") {
		const after = lessonProgressSignature(lesson);
		const draft = main.querySelector<HTMLTextAreaElement>("#draft");
		if (before !== after && !draft) render();
		else {
			const draftChanged = syncSavedState();
			if (before !== after) {
				if (draft) syncStudioShow(draftChanged);
				else refreshLessonStars();
			}
		}
	}
	stats();
});
applyRoute();
