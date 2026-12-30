import "./styles.css";
import "./studio/studio.css";
import { findLesson, LESSONS, SOURCES, STAGES } from "./curriculum";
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
import { bindLab, labHtml } from "./studio/lab";
import { renderStudioLesson, starsHtml } from "./studio/lesson";
import { starsOf } from "./studio/stars";
import {
	parseTrainingDeepLink,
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
/** The lesson the learner has just come back from, shown once in the lab. */
let arrival: Lesson | undefined;
/** The room whose lessons the start page lists. */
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
		`<label for="path-progress">${count.completed} von ${count.total} Lektionen geschafft</label><progress id="path-progress" value="${count.completed}" max="${count.total}">${count.percent}%</progress>`;
}

let saveQueue: Promise<void> = Promise.resolve();
function persist(): void {
	const active = progress;
	const base = baseline;
	saveQueue = saveQueue.then(async () => {
		const saved = await saveProgress(active, base);
		if (active !== progress) return;
		if (saved) baseline = structuredClone(progress);
		element<HTMLElement>("#storage-warning").hidden = saved;
		syncSavedState();
		stats();
	});
}

/** Update a draft without replacing an open form. */
function syncSavedState(): void {
	const draft = main.querySelector<HTMLTextAreaElement>("#draft");
	if (view !== "lesson" || !draft) return;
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

const pageUrl = (): string => {
	const params = new URLSearchParams(location.search);
	params.delete("lesson");
	params.delete("level");
	params.delete("step");
	const search = params.toString();
	return `${location.pathname}${search ? `?${search}` : ""}`;
};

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
	main.innerHTML = `${labHtml({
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
	})}<details class="lesson-more"><summary>Für Eltern und Lehrkräfte</summary><p>Nach drei Werkstattzielen, dem Schnellcheck und drei Aufgaben mit Tipp ist die Lektion fertig. Zwei schwierigere Bonusaufgaben und der Extra-Text sind freiwillig. Die App bewertet eigene Texte nicht. Echte Versuche, Mikroskopieren, Gewässeruntersuchungen, Gasproben und Werkzeuggebrauch gehören unter Aufsicht in den Fachraum. Die Lektionen zu Pubertät und Entwicklung nutzen neutrale Schemata und allgemeine Beispiele; die App fragt keine persönlichen Körperdaten ab und ersetzt keine ärztliche Beratung. Teilen sich mehrere ein Benutzerkonto, löscht am Ende den Lernstand und die Texte ganz unten auf der Seite.</p><button type="button" class="text-button" id="practice-info">Quellen und ergänzende Praxis ansehen →</button></details>`;
	bindLab(main, (stage) => {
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
	main.innerHTML = `<div class="reference"><button type="button" class="text-button" id="back">← Zurück ins Versuchslabor</button>
		<h1>Merksätze &amp; Praxis</h1>
		<p class="intro">Hier findest du alle ${LESSONS.length} Merksätze aus Natur und Technik 6 und Hinweise für echte Versuche.</p>
		<section class="panel"><h2>So übst du</h2><p>Alle ${LESSONS.length} Lektionen sind frei zugänglich. Beginne beim Üben mit dem Schnellcheck. Dann folgen drei Aufgaben mit Tipp.</p><p>Für die Werkstatt und fürs Üben bekommst du je einen Stern. Hast du alle drei Werkstattziele und alle vier Pflichtaufgaben geschafft, ist die Lektion fertig und dein Versuch steht auf dem Versuchstisch.</p><p>Für den dritten Stern warten zwei schwierigere Bonusaufgaben ohne Vorab-Tipp. Sie sind freiwillig. Bei „Zeigen“ kannst du außerdem einen freiwilligen Extra-Text schreiben.</p></section>
		<section class="panel"><h2>Mit anderen und außerhalb der App</h2><ul>
			<li>Führt Versuche, Gasnachweise, Mikroskopieren, Kraft- und Hebelmessungen im Fachraum unter Aufsicht wirklich durch.</li>
			<li>Bestimmt Kleintiere an einem Bach oder im Waldboden gemeinsam mit geeigneten Bestimmungshilfen und lasst die Tiere wieder frei.</li>
			<li>Nutzt beim Heben und Tragen passende Transporthilfen und körperschonende Technik.</li>
			<li>Rechnet Faustformeln zum Anhalteweg nur als Überschlag: Im Straßenverkehr zählen immer Sicht, Wetter, Fahrbahn und vorausschauendes Verhalten.</li>
			<li>Bei Fragen zu Körper, Pubertät oder Verhütung helfen Vertrauenspersonen, Fachlehrkräfte oder medizinische Beratungsstellen weiter.</li>
		</ul></section>
		<section class="panel"><h2>Merksätze</h2>${STAGES.map(
			(stage) =>
				`<details><summary>${esc(stage.lehrplan)}: ${esc(stage.title)}</summary><ul class="source-list">${LESSONS.filter(
					(lesson) => lesson.lb === stage.lb,
				)
					.map(
						(lesson) =>
							`<li><button type="button" class="text-button" data-lesson="${lesson.id}">${esc(lesson.title)}</button><p>${esc(lesson.takeaway)}</p></li>`,
					)
					.join("")}</ul></details>`,
		).join("")}</section>
		<section class="panel"><h2>Quellen</h2><p class="small">Die Zeichnungen sind vereinfachte Schemata, keine maßstabsgetreuen Fotos. Lehrplanabgleich am 14. November 2026. Quellen öffnen erst auf deinen Klick.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("")}</ul></section>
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
			"Diese Lektion ist nicht vorhanden. Wähle eine Lektion im Versuchslabor.";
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
		localStorage.setItem("nt_ms6_theme", theme);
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
		/* Calm view works for this visit. */
	}
});
showMotion();
element("#zam").addEventListener("click", () =>
	showDialog(
		"Mit ZAM behalten",
		`<p>Zu jeder der ${LESSONS.length} Lektionen gehören drei Wiederholungsfragen für ZAM, zusammen ${LESSONS.length * 3}. Jede führt zurück zu ihrer Lektion.</p><p>Sie stehen im Academy-Katalog unter <strong>${esc(ZAM_CELL_ID)}</strong>. Die Lehrkraftprüfung und geprüfte Erklärvideos sind noch offen.</p><p>Hier kannst du ohne Konto weiterüben.</p>`,
	),
);
element("#reset").addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen?",
		'<p>Deine Texte, Sterne und Versuche dieses Natur-und-Technik-Pakets werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button type="button" class="button danger" id="confirm-reset">Fortschritt löschen</button>',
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
