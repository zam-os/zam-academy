import "./styles.css";
import "./studio/studio.css";
import { findLesson, LESSONS, SOURCES, STAGES } from "./curriculum";
import type { CriteriaCatalog, Lesson } from "./model/types";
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
import { bindDig, digHtml } from "./studio/dig";
import { forgetPlace, renderStudioLesson, starsHtml } from "./studio/lesson";
import { starsOf } from "./studio/stars";
import { stripHtml } from "./timeline";
import {
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "./zam/zam-link";

const THEME_STORAGE_KEY = "geschichte_gy6_theme";

const REFERENCE_KRITERIEN: CriteriaCatalog[] = [
	{
		title: "1. Geschichtskarte erschließen",
		steps: [
			"Thema, Raum und Zeitraum der Karte nennen.",
			"Farben, Flächen, Linien und Pfeile mithilfe der Legende entschlüsseln.",
			"Einfluss von Flüssen, Meeren und Gebirgen auf Siedlung oder Macht deuten.",
			"Unterschied zwischen historischen Räumen und heutigen Staatsgrenzen beachten.",
		],
	},
	{
		title: "2. Bau- und Kunstwerk untersuchen",
		steps: [
			"Gattung, Standort, Entstehungszeit und Material bestimmen.",
			"Aufbau, Größe, Formensprache (z. B. Säulen) und Symbole genau beschreiben.",
			"Auftraggeber und Zweck in Religion, Alltag oder Politik klären.",
			"Rückschlüsse auf Technik, Gesellschaftsordnung und Werte ziehen.",
		],
	},
	{
		title: "3. Verfassungsschaubild lesen",
		steps: [
			"Thema und Staat/Epoche an der Überschrift festmachen.",
			"Alle Organe, Ämter und Gruppen sowie ihre Besetzung (Wahl, Los, Erbe) ablesen.",
			"Pfeile für Kontrolle, Mitwirkung oder Gesetzgebung verfolgen.",
			"Prüfen, welche Bevölkerungsgruppen beteiligt oder ausgeschlossen sind.",
		],
	},
	{
		title: "4. Herrscherbildnis auswerten",
		steps: [
			"Dargestellte Person, Entstehungszeit und Auftraggeber klären.",
			"Körperhaltung, Kleidung und Gesichtsausdruck (Ideal vs. Alltag) beschreiben.",
			"Herrschaftszeichen (Krone, Bart, Zepter, Inschrift) deuten.",
			"Politische Aussageabsicht gegenüber Untertanen oder Rivalen beurteilen.",
		],
	},
];

const IMPORTANT_DATES: Array<{
	year: number;
	label: string;
	lessonId: string;
	text: string;
}> = [
	{
		year: -3000,
		label: "ab ca. 3000 v. Chr. · Hochkultur in Ägypten",
		lessonId: "gg6-merkmale-hochkultur",
		text: "Hieroglyphen, Bewässerung, Staat und Großbauten am Nil.",
	},
	{
		year: -1479,
		label: "ca. 1479–1458 v. Chr. · Hatschepsut",
		lessonId: "gg6-hatschepsut-herrscherin",
		text: "Pharaonin zwischen traditionellen Königssymbolen und eigenem Spielraum.",
	},
	{
		year: -776,
		label: "776 v. Chr. · Erste Olympische Spiele",
		lessonId: "gg6-kultur-olympia-theater",
		text: "Heiliger Gottesfriede und gemeinsamer Kulturraum der griechischen Poleis.",
	},
	{
		year: -753,
		label: "753 v. Chr. · Mythische Gründung Roms",
		lessonId: "gg6-rom-gruendung-mythos",
		text: "Sage von Romulus und Remus gegenüber frühen Hügeldörfern an der Tiberfurt.",
	},
	{
		year: -508,
		label: "508/507 v. Chr. · Reformen des Kleisthenes",
		lessonId: "gg6-weg-zur-demokratie-solon",
		text: "Neue Bezirke, Rat der 500 und Scherbengericht (Ostrakismos) in Athen.",
	},
	{
		year: -480,
		label: "480 v. Chr. · Seeschlacht bei Salamis",
		lessonId: "gg6-perserkriege-demokratie",
		text: "Sieg der Trieren-Flotte stärkt das Gewicht der Ruderer (Theten) in Athen.",
	},
	{
		year: -450,
		label: "5. Jh. v. Chr. · Blütezeit Athens",
		lessonId: "gg6-attische-demokratie-perikles",
		text: "Attische Demokratie mit Volksversammlung, Los und Tagegeldern – ohne Frauen, Metöken und Sklaven.",
	},
	{
		year: -336,
		label: "336–323 v. Chr. · Alexander der Große",
		lessonId: "gg6-alexander-weltreich",
		text: "Feldzug bis an den Indus, Hellenismus und Zerfall nach frühem Tod.",
	},
	{
		year: -27,
		label: "27 v. Chr. · Prinzipat des Augustus",
		lessonId: "gg6-caesar-augustus-prinzipat",
		text: "Übergang von der Römischen Republik zur Kaiserzeit um Christi Geburt.",
	},
	{
		year: 70,
		label: "70 n. Chr. · Tempelzerstörung in Jerusalem",
		lessonId: "gg6-juden-im-reich-diaspora",
		text: "Jüdische Diaspora rund um das Mittelmeer, zusammengehalten durch Synagoge und Tora.",
	},
	{
		year: 179,
		label: "179 n. Chr. · Castra Regina (Regensburg)",
		lessonId: "gg6-provinzen-bayern-limes",
		text: "Römisches Legionslager in Raetien; Romanisierung und Limes in Bayern.",
	},
	{
		year: 313,
		label: "313 n. Chr. · Mailänder Vereinbarung",
		lessonId: "gg6-christen-staatsreligion",
		text: "Kaiser Konstantin beendet die Christenverfolgungen; 380/391 Staatsreligion.",
	},
	{
		year: 476,
		label: "476 n. Chr. · Ende des Weströmischen Reichs",
		lessonId: "gg6-voelkerwanderung-zerfall",
		text: "Absetzung des letzten weströmischen Kaisers; Ostrom (Byzanz) besteht fort.",
	},
	{
		year: 500,
		label: "um 500 n. Chr. · Reichsbildung der Franken",
		lessonId: "gg6-frankenreich-traditionen",
		text: "Verbindung von germanischer, römischer und christlicher Tradition.",
	},
	{
		year: 632,
		label: "ab 632 n. Chr. · Ausbreitung des Islam",
		lessonId: "gg6-ausbreitung-islam-dreiteilung",
		text: "Dreiteilung der Mittelmeerwelt in Frankenreich, Byzanz und islamische Welt.",
	},
	{
		year: 800,
		label: "800 n. Chr. · Kaiserkrönung Karls des Großen",
		lessonId: "gg6-karl-der-grosse-kaisertum",
		text: "Mittelalterliches Kaisertum und Reisekönigtum über Pfalzen wie Aachen.",
	},
];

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
/** The lesson the learner has just come back from, shown once on the dig. */
let arrival: Lesson | undefined;
/** The layer whose lessons the start page lists. */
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
	});
}
function refreshLessonStars(): void {
	if (view !== "lesson") return;
	const lesson = findLesson(progress.activeLessonId);
	const starBox = main.querySelector("#stars");
	if (lesson && starBox) starBox.innerHTML = starsHtml(starsOf(progress, lesson));
}
function persist(): void {
	void saveProgress(progress, baseline, (saved) => {
		baseline = structuredClone(saved);
	}).then((saved) => {
		element<HTMLElement>("#storage-warning").hidden = saved;
		syncSavedState();
		refreshLessonStars();
		stats();
	});
	stats();
}
/** Update a draft without replacing an open form. */
function syncSavedState(): void {
	const draft = main.querySelector<HTMLTextAreaElement>("#draft");
	if (view !== "lesson" || !draft) return;
	const saved = progress.drafts[draft.dataset.key ?? ""] ?? "";
	if (draft.value === saved) return;
	draft.value = saved;
	element<HTMLButtonElement>("#compare").disabled = !canReview(saved);
	element("#comparison").innerHTML = "";
	element("#writing-status").textContent =
		"Der Entwurf wurde in einem anderen Tab geändert. Bitte erneut vergleichen.";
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
	main.innerHTML = `${digHtml({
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
	})}<details class="lesson-more"><summary>Für Eltern und Lehrkräfte</summary><p>Die App bewertet eigene Texte nicht. Die Arbeit am gedruckten Schulgeschichtsbuch, Exkursionen oder Filme zu den Römern in Bayern und ein eigenes Familienprojekt gehören zusätzlich in den Unterricht. Ein Fund im Museum zeigt bearbeitete Aufgaben, kein geprüftes Wissen. Teilen sich mehrere ein Benutzerkonto, löscht am Ende den Lernstand und die Texte: ganz unten auf der Seite.</p><button type="button" class="text-button" id="practice-info">Kriterienkataloge, Quellen und Praxis ansehen →</button></details>`;
	bindDig(main, (stage) => {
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
	main.innerHTML = `<div class="reference"><button type="button" class="text-button" id="back">← Zurück zur Grabung</button>
		<h1>Nachschlagen</h1>
		<p class="intro">Hier findest du die vier Kriterienkataloge, wichtige Daten, Grundwissen und alle Merksätze.</p>
		<section class="panel"><h2>So übst du</h2><p>Alle ${LESSONS.length} Lektionen sind frei zugänglich. Beim Üben löst du den Schnellcheck und drei Aufgaben mit Tipp. Danach kommen zwei Bonusaufgaben: Sie sind schwerer und freiwillig.</p><p>In jeder Lektion kannst du drei Sterne sammeln: für die Werkstatt, für die Aufgaben und für den Bonus.</p><p>Sind die Werkstatt und die Aufgaben geschafft, kommt ein Fund in dein Museum. Den Bonus brauchst du dafür nicht.</p></section>
		<section class="panel"><h2>Mit anderen und außerhalb der App</h2><ul>
			<li>Schlag im gedruckten Schulgeschichtsbuch eine Doppelseite auf und trenne Quellen vom Darstellungstext.</li>
			<li>Besucht ein Römermuseum, ein Limes-Kastell (z. B. Weißenburg) oder das römische Regensburg oder schaut dazu einen kurzen Film.</li>
			<li>Frag in deiner Familie nach einem alten Foto oder Gegenstand und vergleiche das Familienleben früher und heute.</li>
			<li>Spielt eine athenische Volksversammlung nach: Wer darf auf der Pnyx abstimmen, wer bleibt ausgeschlossen?</li>
		</ul></section>
		<section class="panel"><h2>Vier Kriterienkataloge</h2>${REFERENCE_KRITERIEN.map(
			(cat) =>
				`<details><summary>${esc(cat.title)}</summary><ol>${cat.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></details>`,
		).join("")}</section>
		<section class="panel"><h2>Wichtige Daten</h2><ol class="dates">${IMPORTANT_DATES.map(
			(item) =>
				`<li>${stripHtml([item.year, item.year])}<button type="button" class="text-button" data-lesson="${item.lessonId}">${esc(item.label)}</button><p>${esc(item.text)}</p></li>`,
		).join("")}</ol></section>
		<section class="panel"><h2>Grundwissen und Merksätze</h2>${STAGES.map(
			(stage) =>
				`<details><summary>${esc(stage.title)}</summary><ul class="source-list">${LESSONS.filter(
					(lesson) => lesson.lb === stage.lb,
				)
					.map(
						(lesson) =>
							`<li><button type="button" class="text-button" data-lesson="${lesson.id}">${esc(lesson.title)}</button><p>${esc(lesson.takeaway)}</p>${lesson.grundwissen?.length ? `<p class="small">${esc(lesson.grundwissen.join(" · "))}</p>` : ""}</li>`,
					)
					.join("")}</ul></details>`,
		).join("")}</section>
		<section class="panel"><h2>Quellen</h2><p class="small">Alle Bilder sind vereinfachte Zeichnungen, nicht maßstabsgetreu und keine Fotos. Die Karten beruhen auf freien Daten von Natural Earth; historische Grenzen und Wege sind grob eingezeichnet. Lehrplanabgleich am 18. November 2026. Die Quellen öffnen erst auf deinen Klick.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("")}</ul></section>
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
		openStop = String(lesson.lb);
		wantedStep = hash.get("step");
		view = "lesson";
	} else if (
		hash.has("lesson") ||
		new URLSearchParams(location.search).has("lesson")
	) {
		view = "path";
		routeNotice =
			"Diese Lektion ist nicht vorhanden. Wähle eine Lektion in der Grabung.";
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
		'<p>Deine Texte, Sterne und Funde in diesem Geschichtspaket werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button type="button" class="button danger" id="confirm-reset">Fortschritt löschen</button>',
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
			if (before !== after) refreshLessonStars();
			syncSavedState();
		}
	}
	stats();
});
applyRoute();
