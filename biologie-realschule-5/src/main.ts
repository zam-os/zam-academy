import "./styles.css";
import "./studio/studio.css";
import { findLesson, LESSONS, SOURCES, STAGES } from "./curriculum";
import { MOTION_KEY } from "./motion";
import { canReview, esc } from "./practice";
import {
	completion,
	freshProgress,
	isComplete,
	loadProgress,
	saveProgress,
	writingKey,
} from "./storage/progress";
import { studioLesson } from "./studio/content";
import { renderStudioLesson, starsHtml } from "./studio/lesson";
import { starsOf } from "./studio/stars";
import { bindStation, stationHtml } from "./studio/station";
import type { Lesson, Level } from "./types";
import { parseTrainingDeepLink, trainingBaseUrl } from "./zam/zam-link";

function element<T extends Element = HTMLElement>(selector: string): T {
	const found = document.querySelector<T>(selector);
	if (!found) throw new Error(`Missing page element: ${selector}`);
	return found;
}
const main = element<HTMLElement>("#main");
const dialog = element<HTMLDialogElement>("#dialog");
let progress = loadProgress();
let view: "path" | "lesson" | "reference" = "path";
let lessonId = LESSONS[0].id;
let routeNotice = "";
/** The place of the station whose lessons the start page lists. */
let openPlace = "";
/** A step named in the address, used once when the lesson opens. */
let wantedStep: string | null = null;

function stats(): void {
	const count = completion(progress);
	element("#progress-strip").innerHTML =
		`<label for="path-progress">Level ${progress.level}: ${count.completed} von ${count.total} bearbeitet</label><progress id="path-progress" value="${count.completed}" max="${count.total}"></progress>`;
}
async function persist(): Promise<void> {
	const active = progress;
	const saved = await saveProgress(active);
	if (active !== progress) return;
	element<HTMLElement>("#storage-warning").hidden = saved;
	if (view === "path") {
		// Navigation rendered before the asynchronous merge. Refresh the path's
		// lesson marks, stage counts and next task from the adopted progress.
		render();
		return;
	}
	const draft = main.querySelector<HTMLTextAreaElement>("#draft");
	if (view === "lesson" && draft) {
		const current = progress.drafts[writingKey(lessonId, progress.level)] ?? "";
		if (draft.value !== current) {
			draft.value = current;
			element<HTMLButtonElement>("#compare").disabled = !canReview(current);
			element("#comparison").innerHTML = "";
			element("#writing-status").textContent =
				"Der Entwurf wurde in einem anderen Tab geändert. Bitte erneut vergleichen.";
		}
	}
	stats();
}
function navigate(id?: string): void {
	routeNotice = "";
	if (id && findLesson(id)) {
		lessonId = id;
		openPlace = findLesson(id)?.stage ?? "";
		view = "lesson";
	} else view = id === "reference" ? "reference" : "path";
	const hash =
		view === "lesson"
			? `#lesson=${lessonId}&level=${progress.level}`
			: view === "reference"
				? "#view=reference"
				: "";
	history.replaceState(
		null,
		"",
		`${trainingBaseUrl(location.pathname, location.search)}${hash}`,
	);
	void persist();
	render();
	main.focus();
	window.scrollTo({ top: 0, behavior: "instant" });
}
const levelSelect = (): string =>
	`<label class="level-select">Aufgabenstufe <select id="level"><option value="1" ${progress.level === 1 ? "selected" : ""}>Level 1 · Anwenden</option><option value="2" ${progress.level === 2 ? "selected" : ""}>Level 2 · Transfer</option></select></label>`;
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
	const lesson = findLesson(lessonId);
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
	main
		.querySelector<HTMLSelectElement>("#level")
		?.addEventListener("change", (event) => {
			progress.level = Number(
				(event.target as HTMLSelectElement).value,
			) as Level;
			navigate(view === "lesson" ? lessonId : undefined);
		});
}
function renderPath(): void {
	const next = LESSONS.find((l) => !isComplete(progress, l.id));
	main.innerHTML = `${stationHtml({
		stages: STAGES,
		lessons: LESSONS,
		done: (id) => isComplete(progress, id),
		stars: (lesson) => starsHtml(starsOf(progress, lesson)),
		next,
		open: openPlace || next?.stage || STAGES[0].id,
		notice: routeNotice
			? `<p class="notice" role="status">${esc(routeNotice)}</p>`
			: "",
		levelSelect: levelSelect(),
	})}<details class="lesson-more"><summary>Für Eltern und Lehrkräfte</summary><p>Die App bewertet eigene Texte nicht. Mikroskopieren, Versuche mit echten Pflanzen, Unterrichtsgänge und Vorträge gehören in den Unterricht; die App bereitet darauf vor. Eine fertige Seite im Feldbuch zeigt bearbeitete Aufgaben, keine Note.</p><button class="text-button" id="practice-info">Quellen und ergänzende Praxis ansehen →</button></details>`;
	bindStation(main, (stage) => {
		openPlace = stage;
	});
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
	const at = LESSONS.indexOf(lesson);
	const step = wantedStep;
	wantedStep = null;
	renderStudioLesson(
		{
			main,
			progress: () => progress,
			persist: () => void persist(),
			navigate,
			levelSelect,
			privacyNote,
			address: (open) =>
				history.replaceState(
					null,
					"",
					`${trainingBaseUrl(location.pathname, location.search)}#lesson=${lesson.id}&level=${progress.level}&step=${open}`,
				),
			next: LESSONS[at + 1],
		},
		lesson,
		studioLesson(lesson.id),
		step,
	);
}
function renderReference(): void {
	main.innerHTML = `<div class="reference"><button class="text-button" id="back">← Zur Station</button>
		<h1>Quellen &amp; Praxis</h1>
		<p class="intro">Hier findest du die Merksätze, Ideen für draußen und die Quellen.</p>
		<section class="panel"><h2>So übst du</h2><p>Alle ${LESSONS.length} Lektionen sind frei zugänglich. Level 1 führt dich Schritt für Schritt. In Level 2 wendest du dein Wissen in einer neuen Situation an.</p><p>In jeder Lektion sammelst du drei Sterne: einen in der Werkstatt und je einen für die Aufgaben auf Level 1 und Level 2.</p><p>Sind Werkstatt und Aufgaben geschafft, bekommt dein Feldbuch eine neue Seite. Beim Protokoll gehört auch dein eigener Text dazu, den du mit einem Muster vergleichst. Dein Browser speichert deine Entwürfe, Sterne und Häkchen. Teilen sich mehrere Kinder ein Benutzerkonto, lösche am Ende den Lernstand und die Texte.</p></section>
		<section class="panel"><h2>Im Unterricht und draußen</h2><ul>
			<li>Benutze Lupe, Messgeräte und Mikroskop selbst und stelle ein echtes Präparat her.</li>
			<li>Untersuche Pflanzen am Original. Bestimme draußen Arten und achte dabei auf geschützte Pflanzen und Tiere.</li>
			<li>Führe einen geplanten Keimversuch durch und schreibe dazu ein Protokoll.</li>
			<li>Beobachte Tiere geduldig und sprich in der Klasse über gute Tierhaltung.</li>
			<li>Halte einen kurzen Vortrag und begründe deine Entscheidungen.</li>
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
		<section class="panel"><h2>Lernkarten und Unterlagen</h2><p>50 ZAM-Karten gehören zu den ${LESSONS.length} Lektionen und führen direkt dorthin zurück.</p><button class="button secondary" id="print-material">Aufgaben und Lösungen drucken</button><p class="small">Die Druckansicht enthält alle Erklärungen, beide Aufgabenstufen und getrennte Musterlösungen, aber keine eigenen Texte.</p></section>
		<section class="panel"><h2>Quellen</h2><p class="small">Die Bilder sind vereinfachte Zeichnungen. Übungstexte und Fallbeispiele sind eigens geschrieben. Lehrplanabgleich am 13. November 2026. Die Quellen öffnen erst auf deinen Klick.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("")}</ul></section>
	</div>`;
	element("#print-material").addEventListener("click", () => {
		const pages = LESSONS.map(
			(lesson) =>
				`<section class="print-unit"><h2>${esc(lesson.title)}</h2>${lesson.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}<p>${esc(lesson.material)}</p>${([1, 2] as const).map((level) => `<h3>Level ${level}</h3><p>${esc(lesson.tasks[level].prompt)}</p><div class="print-space"></div>`).join("")}</section>`,
		).join("");
		const answers = LESSONS.map(
			(lesson) =>
				`<section class="print-unit"><h2>${esc(lesson.title)}</h2>${([1, 2] as const).map((level) => `<h3>Mögliche Lösung · Level ${level}</h3><p>${esc(lesson.tasks[level].model)}</p><ul>${lesson.tasks[level].criteria.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`).join("")}</section>`,
		).join("");
		element("#print-area").innerHTML =
			`<h1>Biologie 5 · Aufgaben</h1><p>Realschule Bayern · 25 Lektionen · Lösungen im zweiten Teil</p>${pages}<h1 class="print-break">Musterlösungen und Kriterien</h1>${answers}<h2>Quellen</h2><ul>${SOURCES.map((s) => `<li>${esc(s.label)}: ${esc(s.url)}</li>`).join("")}</ul>`;
		window.print();
	});
}
function showDialog(title: string, html: string): void {
	dialog.innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${esc(title)}</h2><button class="icon-button" id="close-dialog" aria-label="Schließen">×</button></div>${html}`;
	element("#close-dialog").addEventListener("click", () => dialog.close());
	dialog.showModal();
}
function applyRoute(): void {
	const link = parseTrainingDeepLink(location.hash, location.search);
	const hash = new URLSearchParams(location.hash.replace(/^#/, ""));
	routeNotice = "";
	if (link.level) progress.level = link.level;
	if (link.lessonId && findLesson(link.lessonId)) {
		lessonId = link.lessonId;
		openPlace = findLesson(link.lessonId)?.stage ?? "";
		wantedStep = hash.get("step");
		view = "lesson";
	} else {
		view = hash.get("view") === "reference" ? "reference" : "path";
		if (
			hash.has("lesson") ||
			new URLSearchParams(location.search).has("lesson")
		) {
			view = "path";
			routeNotice =
				"Diese Lektion ist nicht vorhanden. Wähle eine Lektion an der Station.";
		}
	}
	void persist();
	render();
	main.focus();
	window.scrollTo({ top: 0, behavior: "instant" });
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
		(b) =>
			void b.addEventListener("click", () =>
				navigate(b.dataset.view === "reference" ? "reference" : undefined),
			),
	);
element("#theme").addEventListener("click", () => {
	const current =
		document.documentElement.dataset.theme ??
		(matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
	const theme = current === "dark" ? "light" : "dark";
	document.documentElement.dataset.theme = theme;
	try {
		localStorage.setItem("biologie_rs5_theme", theme);
	} catch {
		/* Theme works for this visit. */
	}
});
const motionButton = document.querySelector<HTMLButtonElement>("#motion");
const showMotion = (): void =>
	motionButton?.setAttribute(
		"aria-pressed",
		String(document.documentElement.dataset.motion === "calm"),
	);
motionButton?.addEventListener("click", () => {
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
		"<p>Zu den Lektionen gehören 50 Wiederholungsfragen für ZAM. Sie stehen im Academy-Katalog; in ZAM findest du sie unter „Aus der ZAM Academy“, sobald ZAM die Academy-Zelle übernommen hat.</p>",
	),
);
element("#reset").addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen?",
		'<p>Deine lokalen Biologie-5-Texte, Sterne und Häkchen werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button class="button danger" id="confirm-reset">Fortschritt löschen</button>',
	);
	element("#confirm-reset").addEventListener("click", () => {
		progress = freshProgress();
		dialog.close();
		navigate();
	});
});
window.addEventListener("hashchange", applyRoute);
applyRoute();
