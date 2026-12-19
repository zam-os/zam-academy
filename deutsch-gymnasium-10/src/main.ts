import "./styles.css";
import { findLesson, LESSONS, SOURCES, STAGES } from "./curriculum";
import { renderMaterial } from "./material";
import {
	canAccept,
	canReview,
	caseOptions,
	checkCases,
	esc,
	quizOptions,
} from "./practice";
import {
	completion,
	confirmWriting,
	freshProgress,
	isComplete,
	loadProgress,
	recordQuizAnswer,
	saveProgress,
	submitCaseAnswers,
	updateDraft,
	writingKey,
} from "./storage/progress";
import type { Lesson, Level } from "./types";
import { bindVisual, renderVisual } from "./visuals";
import { parseTrainingDeepLink, trainingBaseUrl } from "./zam/zam-link";

function required<T>(value: T | undefined): T {
	if (value === undefined) throw new Error("Missing curriculum entry");
	return value;
}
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

function stats(): void {
	const count = completion(progress);
	element("#progress-strip").innerHTML =
		`<label for="path-progress">Level ${progress.level}: ${count.completed} von ${count.total} bearbeitet</label><progress id="path-progress" value="${count.completed}" max="${count.total}"></progress>`;
}
function captureMainFocus(): (() => void) | undefined {
	const active = document.activeElement as
		| (Element & { dataset?: DOMStringMap })
		| null;
	if (!active) return undefined;
	if (typeof main.contains === "function" && !main.contains(active))
		return undefined;
	if (active === main) return () => main.focus();
	const lesson = active.dataset?.lesson;
	if (lesson)
		return () =>
			[...main.querySelectorAll<HTMLElement>("[data-lesson]")]
				.find((el) => el.dataset.lesson === lesson)
				?.focus();
	const id = active.id;
	if (id) return () => main.querySelector<HTMLElement>(`#${id}`)?.focus();
	return undefined;
}
async function persist(): Promise<void> {
	const active = progress;
	const saved = await saveProgress(active);
	if (active !== progress) return;
	element<HTMLElement>("#storage-warning").hidden = saved;
	if (view === "path") {
		// Navigation rendered before the asynchronous merge. Refresh the path's
		// lesson marks, stage counts and next task from the adopted progress.
		const restoreFocus = captureMainFocus();
		render();
		restoreFocus?.();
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
	main.innerHTML = `${routeNotice ? `<p class="notice" role="status">${esc(routeNotice)}</p>` : ""}
    <section class="hero"><div><div class="eyebrow">Gymnasium 10 · LehrplanPLUS Bayern</div><h1>Selbst denken.<br> Begründet urteilen.</h1><p>Erschließe Aufklärung und Ringparabel, Novelle und Sonett. Analysiere Kommentare, erörtere mit Material oder als Essay und untersuche, wie Sprache sich wandelt und wirkt.</p><button class="button accent" id="continue">${next ? (completion(progress).completed ? "Weiterüben" : "Mit Deutsch starten") : "Noch einmal vertiefen"} ↗</button><p class="small">Vier gemeinsame Lernbereiche · Profilbereich für das Musische Gymnasium</p></div><aside class="hero-note"><svg class="hero-art" viewBox="0 0 420 230" role="img" aria-label="Ein Buch verbindet Textverständnis mit drei farbigen Bausteinen: These, Einwand und Urteil"><circle cx="210" cy="112" r="103" fill="#f2dca5"/><path d="M40 160q85-27 170 2 85-29 170-2v38q-85-21-170 3-85-24-170-3z" fill="#faf8ef" stroke="#3a726c" stroke-width="4"/><path d="M210 162v39" stroke="#3a726c" stroke-width="3"/><rect x="58" y="55" width="95" height="55" rx="12" fill="#5779ad"/><rect x="163" y="55" width="95" height="55" rx="12" fill="#b96b38"/><rect x="268" y="55" width="95" height="55" rx="12" fill="#3b8772"/><text x="105" y="90" text-anchor="middle" fill="white" font-size="20">These</text><text x="210" y="90" text-anchor="middle" fill="white" font-size="20">Einwand</text><text x="315" y="90" text-anchor="middle" fill="white" font-size="20">Urteil</text><path d="M105 115l105 35 105-35" fill="none" stroke="#3a726c" stroke-width="3"/><path d="M189 25l11-15 11 15-11 15zM340 140l10-14 10 14-10 14z" fill="#b66b1e"/></svg><div class="eyebrow">Dein nächster Schritt</div><strong>${esc(next?.title ?? "Deine Texte weiterentwickeln")}</strong><p>Erst verstehen und ausprobieren. Dann selbst schreiben, ein Muster vergleichen und gezielt überarbeiten.</p><span class="small">Ohne Konto · funktioniert auch offline</span></aside></section>
    <div class="path-heading"><div><h2>Dein Lernpfad</h2><p>Du kannst jede Lektion direkt öffnen. Dein Fortschritt zählt für die gewählte Aufgabenstufe.</p></div>${levelSelect()}</div>
    <div class="stages">${STAGES.map((stage) => {
			const lessons = LESSONS.filter((l) => l.stage === stage.id);
			return `<section class="stage" data-stage="${stage.id}"><div class="stage-header"><span class="stage-icon" aria-hidden="true">${stage.icon}</span><div><h3>${esc(stage.title)}</h3><span class="small">${esc(stage.subtitle)}</span></div><span class="stage-count">${lessons.filter((l) => isComplete(progress, l.id)).length}/${lessons.length}</span></div><ol>${lessons.map((l) => `<li><button class="lesson-link ${isComplete(progress, l.id) ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-dot" aria-hidden="true">${isComplete(progress, l.id) ? "✓" : ""}</span><span><strong>${esc(l.title)}</strong><small>${esc(l.skill)}</small></span><span class="lesson-status">Öffnen →</span></button></li>`).join("")}</ol></section>`;
		}).join(
			"",
		)}</div><aside class="notice"><strong>Deine Praxis gehört dazu.</strong><p>Eigene Texte werden hier nicht automatisch bewertet. Für manche Aufgaben brauchst du andere Menschen, zum Beispiel jemanden, der dir einen Hörtext vorliest, eine Ganzschrift oder Quellen aus der Bibliothek. Ein Häkchen dokumentiert bearbeitete Aufgaben und deine Selbsteinschätzung.</p><button class="text-button" id="practice-info">Quellen und ergänzende Praxis ansehen →</button></aside>`;
	element("#continue").addEventListener("click", () =>
		navigate(next?.id ?? LESSONS[0].id),
	);
	element("#practice-info").addEventListener("click", () =>
		navigate("reference"),
	);
}
function renderLesson(lesson: Lesson): void {
	const task = lesson.tasks[progress.level];
	const key = writingKey(lesson.id, progress.level);
	const stage = required(STAGES.find((s) => s.id === lesson.stage));
	const index = LESSONS.indexOf(lesson);
	const answers = progress.cases[lesson.id] ?? [];
	main.innerHTML = `<div class="lesson-top"><button class="text-button" id="back">← Zum Lernpfad</button>${levelSelect()}</div><div class="lesson-heading"><div class="eyebrow">${esc(stage.title)} · ${lesson.tracks ? "Musisches Gymnasium" : "Gymnasium"}</div><h1>${esc(lesson.title)}</h1><p class="intro">${esc(lesson.skill)}</p><p class="small">${esc(lesson.lehrplan)}</p></div>
    <div class="lesson-columns"><div class="lesson-content"><section class="panel"><h2>Verstehen</h2>${lesson.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}<aside class="takeaway"><strong>Merke</strong><p>${esc(lesson.takeaway)}</p></aside></section>${renderVisual(lesson)}<section class="panel"><h2>Dein Material</h2><p class="small">${esc(lesson.materialLabel)}</p>${renderMaterial(lesson)}</section>
    <section class="panel"><h2>1 · Schnellcheck</h2><p>${esc(lesson.quiz.question)}</p><div class="quiz-options">${quizOptions(
			lesson,
		)
			.map((o) => `<button class="quiz-choice">${esc(o)}</button>`)
			.join(
				"",
			)}</div><div id="quiz-feedback" role="status"></div>${progress.quizDone.includes(lesson.id) ? '<p class="done-mark" id="quiz-done">Schon richtig bearbeitet · du kannst erneut prüfen.</p>' : ""}</section>
    <section class="panel"><h2>2 · Am Fall entscheiden</h2><p class="small">Wähle für jeden Fall die passende Aussage. Du erhältst zu jeder Entscheidung eine Begründung.</p><form id="cases-form">${lesson.cases.map((c, i) => `<fieldset class="case" data-case="${i}"><legend>${esc(c.prompt)}</legend>${caseOptions(lesson, i).map((o) => `<label><input type="radio" name="case-${i}" required ${answers[i] === o ? "checked" : ""} value="${esc(o)}"><span>${esc(o)}</span></label>`).join("")}</fieldset>`).join("")}<button class="button secondary" type="submit">Entscheidungen prüfen</button></form><div id="case-feedback" role="status"></div></section>
    <section class="panel"><h2>3 · Mit eigenen Worten</h2><p class="task-prompt">${esc(task.prompt)}</p><label class="answer-label" for="draft">Dein Entwurf</label><textarea id="draft" maxlength="8000" rows="7" aria-describedby="draft-note">${esc(progress.drafts[key] ?? "")}</textarea><span id="draft-note" class="small">Mindestens 20 Zeichen öffnen den Mustervergleich. Das ist keine Qualitätsbewertung. Eigene gute Lösungen können anders aussehen.</span><details class="draft-info small"><summary><span aria-hidden="true">ⓘ</span> Wo bleibt mein Entwurf?</summary><p>Dein Entwurf bleibt nur in diesem Browser auf diesem Gerät. Der Browser trennt ihn nach Benutzerkonto, Browser und Profil und gleicht ihn nicht ab. Hast du dein eigenes Benutzerkonto oder teilst du es mit anderen? Falls du es teilst, lösche am Ende unten den lokalen Fortschritt und die Entwürfe.</p></details><div class="self-actions"><button class="button secondary" id="compare" ${canReview(progress.drafts[key] ?? "") ? "" : "disabled"}>Mit einem Muster vergleichen</button></div><div id="comparison"></div><p class="done-mark" id="writing-status" role="status">${progress.writingDone.includes(key) ? "Eigene Antwort verglichen und selbst eingeschätzt." : ""}</p></section>
    ${lesson.extension ? `<section class="panel"><h2>4 · In der Praxis weitergehen</h2><p>${esc(lesson.extension)}</p><p class="small">Diese zusätzliche Leistung wird hier nicht automatisch geprüft oder als erledigt bestätigt.</p></section>` : ""}</div>
    <aside class="lesson-aside"><section class="aside-card"><h2>Deine Schritte</h2><ol><li>Schnellcheck beantworten</li><li>Zwei Fälle entscheiden</li><li>Selbst schreiben und vergleichen</li></ol><p class="small">Level 1 und Level 2 haben eigene Entwürfe und Abschlüsse. Die Fallentscheidungen und der Schnellcheck gelten für beide.</p></section><section class="aside-card"><h2>Quellen und weiterlesen</h2><ul class="source-list">${lesson.sourceIds
			.map((id) => required(SOURCES.find((s) => s.id === id)))
			.map(
				(s) =>
					`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`,
			)
			.join(
				"",
			)}</ul><p class="small">Externe Quellen öffnen erst auf deinen Klick.</p></section></aside></div>
    <div class="lesson-navigation"><button class="button secondary" id="previous" ${index === 0 ? "disabled" : ""}>← Vorige Lektion</button><button class="button accent" id="next" ${index === LESSONS.length - 1 ? "disabled" : ""}>Nächste Lektion →</button></div>`;
	bindVisual(main, lesson);
	element("#previous").addEventListener("click", () =>
		navigate(LESSONS[index - 1]?.id),
	);
	element("#next").addEventListener("click", () =>
		navigate(LESSONS[index + 1]?.id),
	);
	main.querySelectorAll<HTMLButtonElement>(".quiz-choice").forEach(
		(button) =>
			void button.addEventListener("click", () => {
				const correct = button.textContent === lesson.quiz.answer;
				recordQuizAnswer(progress, lesson.id, correct);
				main.querySelector("#quiz-done")?.remove();
				main
					.querySelectorAll(".quiz-choice")
					.forEach((b) => void b.classList.toggle("selected", b === button));
				element("#quiz-feedback").innerHTML =
					`<p class="feedback ${correct ? "success" : "hint"}">${correct ? `Richtig. ${esc(lesson.quiz.explanation)}` : "Prüfe noch einmal. Lies die drei Antworten noch einmal."}</p>`;
				void persist();
			}),
	);
	// Only a submitted form replaces stored decisions. Unsubmitted selections
	// remain local to this view and leave the previous evidence untouched.
	const groups = () => [
		...main.querySelectorAll<HTMLFieldSetElement>("[data-case]"),
	];
	const decisions = () => [
		...main.querySelectorAll<HTMLInputElement>("[data-case] input"),
	];
	decisions().forEach(
		(select) =>
			void select.addEventListener("change", () => {
				element("#case-feedback").innerHTML = "";
				groups().forEach((s) => void s.removeAttribute("aria-invalid"));
			}),
	);
	element("#cases-form").addEventListener("submit", (event) => {
		event.preventDefault();
		const values = groups().map(
			(group) =>
				group.querySelector<HTMLInputElement>("input:checked")?.value ?? "",
		);
		const results = checkCases(lesson.cases, values);
		submitCaseAnswers(progress, lesson.id, values);
		element("#case-feedback").innerHTML =
			`<div class="feedback ${results.every(Boolean) ? "success" : "hint"}"><strong>${results.filter(Boolean).length} von ${results.length} richtig.</strong><ol>${results.map((correct, i) => `<li>${correct ? "✓ " : "Noch prüfen: "}${esc(lesson.cases[i].feedback)}</li>`).join("")}</ol></div>`;
		groups().forEach(
			(s, i) => void s.setAttribute("aria-invalid", String(!results[i])),
		);
		void persist();
	});
	const draft = element<HTMLTextAreaElement>("#draft");
	draft.addEventListener("input", () => {
		updateDraft(progress, lesson.id, progress.level, draft.value);
		element<HTMLButtonElement>("#compare").disabled = !canReview(draft.value);
		element("#comparison").innerHTML = "";
		element("#writing-status").textContent =
			"Entwurf geändert · bitte erneut vergleichen.";
		void persist();
	});
	element("#compare").addEventListener("click", () => {
		if (!canReview(draft.value)) return;
		element("#writing-status").textContent =
			"Vergleiche deinen Entwurf und schätze die drei Kriterien ein.";
		const comparedText = draft.value;
		element("#comparison").innerHTML =
			`<div class="model-answer"><h3>Eine mögliche Lösung</h3><p class="material">${esc(task.model)}</p><p class="small">Bei Recherche- und Praxisaufgaben ist das Muster eine Strukturhilfe. Eigene Fundstellen und echte Durchführung ergänzt du selbst.</p><fieldset class="rubric"><legend>Meine Selbsteinschätzung</legend>${task.criteria.map((c) => `<label><input type="checkbox" class="criterion">${esc(c)}</label>`).join("")}</fieldset><button class="button accent" id="accept" disabled>Vergleich speichern</button></div>`;
		const checks = () =>
			[...main.querySelectorAll<HTMLInputElement>(".criterion")].map(
				(c) => c.checked,
			);
		const accept = element<HTMLButtonElement>("#accept");
		main.querySelectorAll(".criterion").forEach(
			(c) =>
				void c.addEventListener("change", () => {
					accept.disabled = !canAccept(draft.value, checks());
				}),
		);
		accept.addEventListener("click", () => {
			if (!canAccept(draft.value, checks())) return;
			const confirmed = confirmWriting(
				progress,
				lesson.id,
				progress.level,
				comparedText,
			);
			element("#writing-status").textContent = confirmed
				? "Eigene Antwort verglichen und selbst eingeschätzt."
				: "Der Entwurf wurde geändert. Bitte erneut vergleichen.";
			accept.disabled = true;
			void persist();
		});
	});
}
function renderReference(): void {
	main.innerHTML = `<div class="reference"><button class="text-button" id="back">← Zum Lernpfad</button>
		<h1>Quellen &amp; Praxis</h1>
		<p class="intro">Hier findest du die Merksätze und Ideen zum Weiterüben.</p>
		<section class="panel"><h2>So übst du</h2><p>Alle ${LESSONS.length} Lektionen sind frei zugänglich. Level 1 führt dich Schritt für Schritt. In Level 2 wendest du das Gelernte in einer neuen Situation an.</p><p>Ein Häkchen bekommst du, wenn Schnellcheck und beide Fälle richtig sind und du deinen Entwurf mit dem Muster verglichen hast. Der Browser speichert Entwürfe und Häkchen nur lokal auf diesem Gerät und trennt sie nach Benutzerkonto, Browser und Profil ohne Abgleich. Bei einem gemeinsam genutzten Konto löscht „Lokalen Fortschritt zurücksetzen“ im Fußbereich am Ende alle Entwürfe und Häkchen.</p></section>
		<section class="panel"><h2>Mit anderen und außerhalb der App</h2><ul>
			<li>Lass dir Hörtexte vorlesen oder höre echte Radio- und Podcastbeiträge. Halte Referate, führe Debatten mit verteilten Rollen, übe ein Vorstellungsgespräch und hole Rückmeldung zu deinem Gesprächsverhalten ein.</li>
			<li>Lies ein Drama, etwa Lessings „Nathan der Weise“, und eine weitere Ganzschrift und setze dich im Unterricht mit ihnen auseinander; sieh dir, wenn möglich, eine Inszenierung an. Am MuG gestaltet ihr Texte fächerverbindend für das Schulleben.</li>
			<li>Nutze eine Bibliothek, ein Wörterbuch, eigene Internetrecherchen sowie Textverarbeitungs- und Präsentationsprogramme. Prüfe Webseiten selbst und denke über deine eigene Mediennutzung nach.</li>
			<li>Schreibe auch von Hand. Überarbeite eigene und fremde Texte im Team nach Textlogik und werte deine persönlichen Fehlerschwerpunkte aus.</li>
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
		<section class="panel"><h2>Quellen</h2><p class="small">Die Übungen verwenden eigene Texte sowie kurze Auszüge aus Werken von Kant, Lessing, Storm, Gryphius und Heym und aus Eckermanns Gesprächen mit Goethe in der Schreibweise der Fassungen bei Wikisource und Projekt Gutenberg. Lehrplanabgleich am 5. Dezember 2026. Die Quellen öffnen erst auf deinen Klick.</p><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("")}</ul></section>
	</div>`;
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
		view = "lesson";
	} else {
		view = hash.get("view") === "reference" ? "reference" : "path";
		if (
			hash.has("lesson") ||
			new URLSearchParams(location.search).has("lesson")
		) {
			view = "path";
			routeNotice =
				"Diese Lektion ist nicht vorhanden. Wähle eine Lektion aus dem Lernpfad.";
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
		localStorage.setItem("deutsch_gym10_theme", theme);
	} catch {
		/* Theme works for this visit. */
	}
});
element("#zam").addEventListener("click", () =>
	showDialog(
		"Mit ZAM behalten",
		"<p>Zu den Lektionen gehören 110 Wiederholungsfragen für ZAM. Sie stehen im Academy-Katalog; in ZAM findest du sie unter „Aus der ZAM Academy“, sobald ZAM die Academy-Zelle übernommen hat.</p>",
	),
);
element("#reset").addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen?",
		'<p>Deine lokalen Deutsch-10-Entwürfe und Häkchen werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button class="button danger" id="confirm-reset">Fortschritt löschen</button>',
	);
	element("#confirm-reset").addEventListener("click", () => {
		progress = freshProgress();
		dialog.close();
		navigate();
	});
});
window.addEventListener("hashchange", applyRoute);
applyRoute();
