import "./styles.css";
import "./studio/studio.css";
import { findLesson, LESSONS, SOURCES, STAGES } from "./curriculum";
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
	ZAM_ACADEMY_APP_URL,
	ZAM_CELL_ID,
} from "./zam/zam-link";

type View = "path" | "lesson" | "reference";
type Theme = "light" | "dark";
const THEME_STORAGE_KEY = "latein_gym6_l2_theme";
const MOTION_KEY = "latein_gym6_l2_motion";

const element = <T extends Element = HTMLElement>(selector: string): T => {
	const found = document.querySelector<T>(selector);
	if (!found) throw new Error(`Missing element ${selector}`);
	return found;
};

const main = element<HTMLElement>("#main");
const dialog = element<HTMLDialogElement>("#dialog");
const themeButton = element<HTMLButtonElement>("#theme");
const motionButton = element<HTMLButtonElement>("#motion");
let progress = loadProgress();
let baseline = structuredClone(progress);
let view: View = "path";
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
		<p class="intro">Hier findest du alle Merksätze, Formentabellen und Ideen zum Weiterüben für Latein 6 (2. Fremdsprache).</p>
		<section class="panel"><h2>So übst du</h2><p>Alle ${LESSONS.length} Lektionen starten bei null und sind frei zugänglich. Beim Üben bearbeitest du eine Aufgabenreihe: zuerst den Kurzcheck und drei Aufgaben mit Tipp, danach zwei schwerere freiwillige Bonusaufgaben ohne Tipp.</p><p>In jeder Lektion sammelst du drei Sterne: Werkstatt, Aufgaben und Bonus.</p><p>Sind die Werkstatt und die Aufgaben mit Tipp geschafft, wächst ein Bauwerk in Rom weiter und du bekommst ein neues Fresko – der Bonus ist freiwillig. Bei zwei Lektionen gehört dazu, dass du einen Text laut liest. Bei „Zeigen“ wartet unter deiner Schreibaufgabe ein freiwilliges Extra.</p></section>
		<section class="panel"><h2>Formen auf einen Blick</h2>${tablesHtml()}</section>
		<section class="panel"><h2>Mit anderen und außerhalb der App</h2><ul>
			<li>Lies die lateinischen Texte jemandem laut vor. Eine Rückmeldung zur Aussprache gibt dir nur ein Mensch.</li>
			<li>Die Computerstimme deines Geräts klingt oft italienisch oder deutsch. Sie hilft beim Mitlesen, ist aber kein Vorbild für die Betonung.</li>
			<li>Führe ein eigenes Vokabelheft mit Genitiv, Genus und Stammformen (Zielumfang Klasse 6 L2: rund 450 Wörter).</li>
			<li>Museumsbesuch (z. B. Glyptothek / Antikensammlungen), Standbild und Vorleserunden planst du mit deiner Klasse.</li>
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
		<section class="panel"><h2>Quellen</h2><p class="small">Die Übungssätze sind eigens geschrieben; historische und mythologische Stoffe folgen den verlinkten Fachquellen. Lehrplanabgleich am 25. November 2026. Die Quellen öffnen erst auf deinen Klick.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("")}</ul></section>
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
	toTop();
}
const darkScheme = () => matchMedia("(prefers-color-scheme: dark)");
const activeTheme = (): Theme => {
	const chosen = document.documentElement.dataset.theme;
	if (chosen === "light" || chosen === "dark") return chosen;
	return darkScheme().matches ? "dark" : "light";
};
function syncTheme(): void {
	const dark = activeTheme() === "dark";
	const stored = document.documentElement.dataset.theme;
	const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
	if (meta)
		meta.content =
			stored === "light" || stored === "dark" ? stored : "light dark";
	themeButton.textContent = dark ? "☀" : "☾";
	themeButton.setAttribute(
		"aria-label",
		dark ? "Helles Design einschalten" : "Dunkles Design einschalten",
	);
}
function applyStoredTheme(): void {
	let stored: string | null = null;
	try {
		stored = localStorage.getItem(THEME_STORAGE_KEY);
	} catch {}
	if (stored === "light" || stored === "dark")
		document.documentElement.dataset.theme = stored;
	else delete document.documentElement.dataset.theme;
	syncTheme();
}
function applyMotion(): void {
	let stored: string | null = null;
	try {
		stored = localStorage.getItem(MOTION_KEY);
	} catch {}
	if (stored === "calm") document.documentElement.dataset.motion = "calm";
	else delete document.documentElement.dataset.motion;
	const calm = document.documentElement.dataset.motion === "calm";
	motionButton.setAttribute("aria-pressed", String(calm));
	motionButton.setAttribute(
		"aria-label",
		calm ? "Animationen wieder einschalten" : "Animationen beruhigen",
	);
}
element("#home").addEventListener("click", (event) => {
	event.preventDefault();
	navigate();
});
document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach(
	(button) =>
		void button.addEventListener("click", () =>
			navigate(button.dataset.view === "reference" ? "reference" : undefined),
		),
);
element("#zam").addEventListener("click", () =>
	showDialog(
		"Verknüpfte ZAM-Karten",
		`<p>Zu allen 40 Lektionen gehören 120 ZAM-Karten im Academy-Katalog (<code>${ZAM_CELL_ID}</code>). Jede Karte verlinkt direkt auf ihre Lektion unter <code>${ZAM_ACADEMY_APP_URL}</code>.</p><p>Diese Seite funktioniert ohne Anmeldung und verändert keine ZAM-Bibliothek. Die Karten übernimmst du direkt in ZAM aus der Academy.</p>`,
	),
);
themeButton.addEventListener("click", () => {
	const next: Theme = activeTheme() === "dark" ? "light" : "dark";
	document.documentElement.dataset.theme = next;
	try {
		localStorage.setItem(THEME_STORAGE_KEY, next);
	} catch {}
	syncTheme();
});
motionButton.addEventListener("click", () => {
	const next = document.documentElement.dataset.motion !== "calm";
	try {
		if (next) localStorage.setItem(MOTION_KEY, "calm");
		else localStorage.removeItem(MOTION_KEY);
	} catch {}
	applyMotion();
});
darkScheme().addEventListener("change", syncTheme);
element("#reset").addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen",
		`<p>Alle Häkchen, Sterne, Fresken und deine gespeicherten Textentwürfe in diesem Browser werden gelöscht.</p><div class="self-actions"><button type="button" class="button accent" id="confirm-reset">Ja, alles zurücksetzen</button><button type="button" class="button secondary" id="cancel-reset">Abbrechen</button></div>`,
	);
	element("#cancel-reset").addEventListener("click", () => dialog.close());
	element("#confirm-reset").addEventListener("click", () => {
		progress = resetProgress(progress);
		openStop = "";
		arrival = undefined;
		persist();
		dialog.close();
		render();
	});
});
window.addEventListener("hashchange", applyRoute);
window.addEventListener("pagehide", stopReciting);
window.addEventListener("storage", (event) => {
	if (event.key === THEME_STORAGE_KEY) {
		applyStoredTheme();
		return;
	}
	if (event.key === MOTION_KEY) {
		applyMotion();
		return;
	}
	if (event.key !== null && event.key !== STORAGE_KEY) return;
	const stored = loadProgress();
	const wasReset = stored.resetAt > progress.resetAt;
	progress = mergeProgress(stored, progress, baseline);
	baseline = structuredClone(stored);
	if (wasReset) {
		forgetPlace();
		openStop = "";
		arrival = undefined;
		render();
	} else if (view === "path") render();
	else syncSavedState();
	stats();
});

applyStoredTheme();
applyMotion();
bindVoice(main);
void offerVoice();
applyRoute();
