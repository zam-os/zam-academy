import "./styles.css";
import { stageIconSvg } from "./maps";
import { bindWorkshop, renderWorkshop } from "./workshop";
import { renderGrammarReference } from "./reference";
import { CORE_LESSONS, findLesson, LESSONS, SOURCES, STAGES } from "./curriculum";
import { readLocalScript, waitForLocalEnglishVoice } from "./listening";
import {
	canAccept,
	canReview,
	checkPractice,
	esc,
	quizOptions,
	quizFeedback,
	practiceFeedback,
} from "./practice";
import {
	completion,
	markSyntheticListening,
	mergeProgress,
	resetProgress,
	setPartnerListening,
	STORAGE_KEY,
	isComplete,
	loadProgress,
	saveProgress,
	updateDraft,
	writingKey,
} from "./storage/progress";
import type { Lesson, Level } from "./types";
import { parseTrainingDeepLink, trainingBaseUrl, ZAM_CELL_ID } from "./zam/zam-link";

function practicePrompt(prompt: string): string {
	const hint = prompt.match(/^(.*) \(([^)]*)\)$/);
	if (!hint) return `<span lang="en">${esc(prompt)}</span>`;
	return `<span lang="en">${esc(hint[1])}</span> <span lang="de">(${esc(hint[2])})</span>`;
}
function required<T>(value: T | undefined | null): T {
	if (value == null) throw new Error("An expected page element or lesson is missing.");
	return value;
}
function element<T extends Element = HTMLElement>(selector: string): T {
	return required(document.querySelector<T>(selector));
}

const main = element<HTMLElement>("#main");
const dialog = element<HTMLDialogElement>("#dialog");
let progress = loadProgress();
let baseline = structuredClone(progress);
let view: "path" | "lesson" | "reference" = "path";
let routeNotice = "";
const practiceAnswers = new Map<string, string[]>();
let speechSession = 0;
let voiceRequest: AbortController | undefined;

function persist(): void {
	const saved = saveProgress(progress, baseline);
	if (saved) baseline = structuredClone(progress);
	element<HTMLElement>("#storage-warning").hidden = saved;
	syncSavedState();
	renderStats();
}

/** Update saved evidence without replacing an open form or its focus. */
function syncSavedState(): void {
	if (view !== "lesson") return;
	const id = progress.activeLessonId;
	const draft = document.querySelector<HTMLTextAreaElement>("#draft");
	if (draft) {
		const key = writingKey(id, progress.level);
		const saved = progress.drafts[key] ?? "";
		if (draft.value !== saved) {
			draft.value = saved;
			element<HTMLButtonElement>("#compare").disabled = !canReview(saved);
			element("#comparison").innerHTML = "";
		}
		element("#writing-status").textContent = progress.writingDone.includes(key)
			? "Eigener Mustervergleich gespeichert."
			: canReview(saved)
				? "Entwurf geändert · bitte mit einem Muster vergleichen."
				: "";
	}
	const partner = document.querySelector<HTMLInputElement>("#partner-listened");
	if (partner) {
		const evidence = progress.listening[id];
		partner.checked = evidence?.partner === true;
		const modes = [
			evidence?.synthetic ? "lokale Computerstimme" : "",
			evidence?.partner ? "Partner hat vorgelesen" : "",
		].filter(Boolean);
		element("#listened-status").textContent = modes.length
			? `Zuhörübung gespeichert: ${modes.join(" und ")}.`
			: "Zuhörübung noch offen.";
	}
}
function renderStats(): void {
	const count = completion(progress);
	element("#progress-strip").innerHTML =
		`<label for="path-progress">Kernpfad: ${count.completed} von ${count.total} geübt</label><progress id="path-progress" value="${count.completed}" max="${count.total}">${count.percent}%</progress>`;
}
function cancelSpeech(): void {
	speechSession++;
	voiceRequest?.abort();
	voiceRequest = undefined;
}
function pageUrl(): string {
	return trainingBaseUrl(location.pathname, location.search);
}
function navigate(id?: string): void {
	routeNotice = "";
	cancelSpeech();
	if (id && findLesson(id)) {
		progress.activeLessonId = id;
		if (findLesson(id)?.optional) progress.includeFoundations = true;
		view = "lesson";
		history.replaceState(null, "", `${pageUrl()}#lesson=${id}&level=${progress.level}`);
	} else {
		view = id === "reference" ? "reference" : "path";
		history.replaceState(null, "", `${pageUrl()}${view === "reference" ? "#view=reference" : ""}`);
	}
	persist();
	render();
	main.focus();
	window.scrollTo({ top: 0, behavior: "instant" });
}
function render(): void {
	document.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((button) => {
		if (button.dataset.view === view || (view === "lesson" && button.dataset.view === "path"))
			button.setAttribute("aria-current", "page");
		else button.removeAttribute("aria-current");
	});
	renderStats();
	if (view === "lesson") renderLesson(required(findLesson(progress.activeLessonId)));
	else if (view === "reference") renderReference();
	else renderPath();
}
function renderPath(): void {
	const next = CORE_LESSONS.find((lesson) => !isComplete(progress, lesson.id)) ?? CORE_LESSONS[0];
	main.innerHTML = `${routeNotice ? `<p class="notice" role="status">${esc(routeNotice)}</p>` : ""}
    <section class="hero"><div><div class="eyebrow">Berufsoberschule Bayern · 12. Klasse · alle Ausbildungsrichtungen</div><h1>Englisch fürs Fachabitur</h1><p>Erschließe anspruchsvolle Texte, argumentiere mit Belegen und übe, wie du Gespräche auf Englisch weiterführst.</p><button type="button" class="button accent" id="continue">${completion(progress).completed ? "Weiterüben" : "Mit Englisch 12 starten"} <span aria-hidden="true">↗</span></button><p class="small">${CORE_LESSONS.length} Lektionen · zwei Aufgabenstufen</p></div>
    <aside class="hero-note"><div class="eyebrow">Dein nächster Schritt</div><strong lang="en">${esc(next.title)}</strong><p>Erst verstehen, dann ausprobieren. Schreibe oder sprich selbst, bevor du ein Muster vergleichst.</p><span class="small">Ohne Konto · Fortschritt in diesem Browser</span></aside></section>
    <section class="exam-practice" aria-labelledby="exam-practice-heading">
      <h2 id="exam-practice-heading">Prüfungstraining</h2>
      <div class="exam-links">
        <button type="button" class="exam-link" data-lesson="ebos12-exam-reading">${stageIconSvg("texts-media")}<span><strong lang="en">Reading Comprehension</strong><small>Belege in drei Texten finden</small></span></button>
        <button type="button" class="exam-link" data-lesson="ebos12-exam-writing">${stageIconSvg("language")}<span><strong lang="en">Material-Based Writing</strong><small>Mit Grafik und Texten argumentieren</small></span></button>
        <button type="button" class="exam-link" data-lesson="ebos12-exam-discussion">${stageIconSvg("skills")}<span><strong>Mündliche Gruppendiskussion</strong><small>Mit vier Rollen einen Kompromiss finden</small></span></button>
      </div>
    </section>
    <ol class="stage-ribbon" aria-label="Zu einer Etappe springen">${STAGES.filter((s) => !s.optional).map((stage) => `<li><button type="button" data-stage-jump="${esc(stage.id)}" style="--stage-hue:${stage.hue}" lang="en">${stageIconSvg(stage.id)}${esc(stage.title)}</button></li>`).join("")}</ol>
    <div class="path-heading"><div><h2>Dein Lernpfad</h2><p>Fertigkeiten, sprachliche Mittel, interkulturelle Kompetenzen, Text- und Medienkompetenzen, Methoden und Themengebiete greifen ineinander. Du kannst jede Lektion direkt öffnen.</p></div><label class="toggle" hidden><input id="foundations" type="checkbox" ${progress.includeFoundations ? "checked" : ""}>Grammatikergänzungen zeigen</label></div>
    <div class="stages">${STAGES.filter((stage) => !stage.optional || progress.includeFoundations)
			.map((stage) => {
				const lessons = LESSONS.filter((lesson) => lesson.stage === stage.id);
				return `<section class="stage" aria-labelledby="stage-${esc(stage.id)}" style="--stage-hue:${stage.hue}"><div class="stage-header"><span class="stage-icon" aria-hidden="true">${stageIconSvg(stage.id)}</span><div><h3 id="stage-${esc(stage.id)}" tabindex="-1" lang="en">${esc(stage.title)}</h3><span class="small">${esc(stage.subtitle)}</span></div><span class="stage-count">${lessons.filter((lesson) => isComplete(progress, lesson.id)).length}/${lessons.length}</span></div><ol>${lessons.map((lesson) => `<li><button type="button" class="lesson-link ${isComplete(progress, lesson.id) ? "complete" : ""}" data-lesson="${lesson.id}"><span class="lesson-dot" aria-hidden="true">${isComplete(progress, lesson.id) ? "✓" : ""}</span><span><strong lang="en">${esc(lesson.title)}</strong><small>${esc(lesson.skill)}</small></span><span class="lesson-status">${isComplete(progress, lesson.id) ? "Geübt" : "Öffnen →"}</span></button></li>`).join("")}</ol></section>`;
			})
			.join(
				"",
			)}</div><aside class="notice"><strong>Üben ist mehr als ein Häkchen.</strong><p>Der Fortschritt zählt deine App-Aufgaben und deinen Mustervergleich. Echte Gespräche, natürliche Hör- und Hörsehtexte und eigene Recherche gehören zusätzlich dazu.</p></aside>`;
	document.querySelector("#continue")?.addEventListener("click", () => navigate(next.id));
	for (const button of main.querySelectorAll<HTMLButtonElement>("[data-stage-jump]")) {
		button.addEventListener("click", () => {
			const heading = document.getElementById(`stage-${button.dataset.stageJump}`);
			heading?.focus({ preventScroll: true });
			heading?.scrollIntoView({ block: "start" });
		});
	}
	document.querySelector<HTMLInputElement>("#foundations")?.addEventListener("change", (event) => {
		progress.includeFoundations = (event.target as HTMLInputElement).checked;
		persist();
		renderPath();
	});
	main
		.querySelectorAll<HTMLButtonElement>("[data-lesson]")
		.forEach(
			(button) => void button.addEventListener("click", () => navigate(button.dataset.lesson)),
		);
}
function renderLesson(lesson: Lesson): void {
	const task = lesson.tasks[progress.level];
	const key = writingKey(lesson.id, progress.level);
	const stage = required(STAGES.find((entry) => entry.id === lesson.stage));
	const visible = progress.includeFoundations ? LESSONS : CORE_LESSONS;
	const index = visible.findIndex((entry) => entry.id === lesson.id);
	main.innerHTML = `<div class="lesson-top"><button type="button" class="text-button" id="back">← Zum Lernpfad</button><label class="level-select" for="level">Aufgabenstufe <select id="level"><option value="1" ${progress.level === 1 ? "selected" : ""}>Level 1 · Anwenden</option><option value="2" ${progress.level === 2 ? "selected" : ""}>Level 2 · Transfer</option></select></label></div>
    <div class="lesson-heading" style="--stage-hue:${stage.hue}"><div class="eyebrow">${esc(stage.title)}${lesson.optional ? " · freiwillige Ergänzung" : ""}</div><h1 lang="en">${esc(lesson.title)}</h1><p class="intro">${esc(lesson.skill)}</p></div>
    <div class="lesson-columns" style="--lesson-hue:${stage.hue}"><div class="lesson-content"><section class="panel"><h2>Verstehen</h2>${lesson.paragraphs.map((text) => `<p>${esc(text)}</p>`).join("")}<aside class="takeaway"><strong>Merke</strong><p>${esc(lesson.takeaway)}</p></aside></section>
    <section class="panel" aria-labelledby="material-heading"><h2 id="material-heading">${lesson.listening ? "Zuerst hören" : "Dein Material"}</h2><p class="small">${esc(lesson.materialLabel)}</p>${lesson.listening ? `<p>Höre zuerst ohne mitzulesen. Die lokale Computerstimme spricht ein Übungsskript; natürliche Stimmen und Hörsehtexte übst du zusätzlich.</p><div class="self-actions"><button type="button" class="button accent" id="listen">Skript anhören</button><button type="button" class="button secondary" id="stop-listen">Stoppen</button></div><p class="small" id="voice-status" role="status"></p><details id="transcript"><summary>Transkript / Text zum Vorlesen</summary><p class="material" lang="${lesson.materialLanguage}">${esc(lesson.material)}</p></details><label class="toggle"><input type="checkbox" id="partner-listened" ${progress.listening[lesson.id]?.partner ? "checked" : ""}>Ein Partner hat mir den Text vorgelesen; ich habe zuerst ohne Mitlesen zugehört.</label><p class="small" id="listened-status" role="status"></p>` : `<p class="material" lang="${lesson.materialLanguage}">${esc(lesson.material)}</p>${lesson.materials ? `<div class="material-sources">${lesson.materials.map(({ label, text, language }) => `<section lang="${language}" class="material-source"><h3>${esc(label)}</h3><p>${esc(text)}</p></section>`).join("")}</div>` : ""}`}</section>
    ${renderWorkshop(lesson)}
    <section class="panel"><h2>1 · Schnellcheck</h2><p>${esc(lesson.quiz.question)}</p><div class="quiz-options">${quizOptions(
			lesson,
		)
			.map(
				(option) =>
					`<button type="button" class="quiz-choice" lang="${lesson.quiz.optionLanguage}">${esc(option)}</button>`,
			)
			.join(
				"",
			)}</div><div id="quiz-feedback" role="status"></div>${progress.quizDone.includes(lesson.id) ? '<p class="done-mark">Bereits richtig geübt · du kannst es erneut versuchen.</p>' : ""}</section>
    <section class="panel"><h2>2 · Ausprobieren</h2><p class="small">Ergänze die Lücken. Die App prüft die Wörter in der jeweils gefragten Form. Großschreibung, Satzzeichen am Ende und die Form des Apostrophs spielen dabei keine Rolle.</p><form id="practice-form">${lesson.practice.map((item, itemIndex) => `<label class="practice-label" for="practice-${itemIndex}">${practicePrompt(item.prompt)}</label><input class="practice-input" id="practice-${itemIndex}" data-index="${itemIndex}" autocomplete="off" spellcheck="false" value="${esc(practiceAnswers.get(lesson.id)?.[itemIndex] ?? "")}" required>`).join("")}<button type="submit" class="button secondary">Antworten prüfen</button></form><div id="practice-feedback" role="status"></div>${progress.practiceDone.includes(lesson.id) ? '<p class="done-mark">Bereits richtig geübt.</p>' : ""}</section>
    <section class="panel"><h2>3 · ${lesson.speaking ? "Selbst sprechen und notieren" : "Mit eigenen Worten"}</h2><p class="task-prompt" lang="${task.language ?? "en"}">${esc(task.prompt)}</p>${lesson.speaking ? '<p class="small">Sprich laut oder mit einem Partner. Hier speicherst du deine Notizen. Es wird nichts aufgenommen; Aussprache und Flüssigkeit werden nicht automatisch bewertet.</p>' : ""}<label class="answer-label" for="draft">${lesson.speaking ? "Deine Notizen" : "Deine Antwort"}</label><textarea id="draft" rows="7" maxlength="8000">${esc(progress.drafts[key] ?? "")}</textarea><span class="small" id="draft-note">Mindestens 20 Zeichen, bevor du ein Muster vergleichst. Eigene Formulierungen dürfen abweichen.</span>
    <details class="draft-storage small"><summary>Wo bleibt dein Text?</summary><p>Deine Texte bleiben nur lokal in diesem Browserprofil. Hast du dein eigenes Benutzerkonto oder teilst du es mit anderen? Falls du es teilst, wähle am Ende „Lokalen Fortschritt zurücksetzen“, um den Lernstand und deine Texte zu löschen. Die App liest, bewertet und verschickt deine Texte nicht.</p></details>
    <div class="self-actions"><button type="button" class="button secondary" id="compare" ${canReview(progress.drafts[key] ?? "") ? "" : "disabled"}>Mit einem Muster vergleichen</button></div><div id="comparison"></div><p class="done-mark" id="writing-status" role="status">${progress.writingDone.includes(key) ? "Eigener Mustervergleich gespeichert." : ""}</p></section>
    </div><aside class="lesson-aside"><section class="aside-card"><h2>Deine Schritte</h2><ul class="checklist"><li>Entdeckerwerkstatt · 3 Ziele</li><li>1. Schnellcheck</li><li>2. Kurzaufgaben</li><li>3. Eigene Antwort + Vergleich</li>${lesson.listening ? "<li>Zusätzlich: zuerst zugehört</li>" : ""}</ul><p class="small">Werkstatt und Level 1 zählen zum Kernpfad. Level 2 ist zusätzliche Transferübung. Ein Häkchen bestätigt deine Übung, keine geprüfte Sprachkompetenz.</p></section><section class="aside-card"><h2>Quellen und weiterüben</h2><ul class="source-list">${lesson.sourceIds
			.map((id) => required(SOURCES.find((source) => source.id === id)))
			.map(
				(source) =>
					`<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`,
			)
			.join(
				"",
			)}</ul><p class="small">Quellen öffnen erst auf deinen Klick.</p></section></aside></div>
    <div class="lesson-navigation"><button type="button" class="button secondary" id="previous" ${index === 0 ? "disabled" : ""}>← Vorige Lektion</button><button type="button" class="button accent" id="next" ${index === visible.length - 1 ? "disabled" : ""}>Nächste Lektion →</button></div>`;
	bindWorkshop(lesson, main, () => {
		if (!progress.workshopDone.includes(lesson.id)) progress.workshopDone.push(lesson.id);
		persist();
	});
	document.querySelector("#back")?.addEventListener("click", () => navigate());
	document.querySelector<HTMLSelectElement>("#level")?.addEventListener("change", (event) => {
		progress.level = Number((event.target as HTMLSelectElement).value) as Level;
		navigate(lesson.id);
	});
	document
		.querySelector("#previous")
		?.addEventListener("click", () => navigate(visible[index - 1]?.id));
	document
		.querySelector("#next")
		?.addEventListener("click", () => navigate(visible[index + 1]?.id));
	main.querySelectorAll<HTMLButtonElement>(".quiz-choice").forEach(
		(button) =>
			void button.addEventListener("click", () => {
				const correct = button.textContent === lesson.quiz.answer;
				progress.quizDone = progress.quizDone.filter((id) => id !== lesson.id);
				if (correct) progress.quizDone.push(lesson.id);
				main
					.querySelectorAll(".quiz-choice")
					.forEach((entry) => void entry.classList.toggle("selected", entry === button));
				element("#quiz-feedback").innerHTML =
					`<div class="feedback ${correct ? "success" : "hint"}">${esc(quizFeedback(lesson, button.textContent ?? ""))}</div>`;
				persist();
			}),
	);
	document.querySelector("#practice-form")?.addEventListener("submit", (event) => {
		event.preventDefault();
		const answers = [...main.querySelectorAll<HTMLInputElement>(".practice-input")].map(
			(input) => input.value,
		);
		practiceAnswers.set(lesson.id, answers);
		const results = checkPractice(lesson.practice, answers);
		progress.practiceDone = progress.practiceDone.filter((id) => id !== lesson.id);
		if (results.every(Boolean)) progress.practiceDone.push(lesson.id);
		element("#practice-feedback").innerHTML =
			`<div class="feedback ${results.every(Boolean) ? "success" : "hint"}"><strong>${results.filter(Boolean).length} von ${results.length} richtig.</strong><ol>${results.map((correct, itemIndex) => `<li>${correct ? "✓ " : ""}${esc(practiceFeedback(lesson.practice[itemIndex], correct))}</li>`).join("")}</ol></div>`;
		main
			.querySelectorAll<HTMLInputElement>(".practice-input")
			.forEach(
				(input, itemIndex) => void input.setAttribute("aria-invalid", String(!results[itemIndex])),
			);
		persist();
	});
	main.querySelectorAll<HTMLInputElement>(".practice-input").forEach(
		(input) =>
			void input.addEventListener("input", () => {
				practiceAnswers.set(
					lesson.id,
					[...main.querySelectorAll<HTMLInputElement>(".practice-input")].map(
						(entry) => entry.value,
					),
				);
				progress.practiceDone = progress.practiceDone.filter((id) => id !== lesson.id);
				element("#practice-feedback").innerHTML = "";
				input.removeAttribute("aria-invalid");
				persist();
			}),
	);
	const draft = element<HTMLTextAreaElement>("#draft");
	draft.addEventListener("input", () => {
		updateDraft(progress, lesson.id, progress.level, draft.value);
		element<HTMLButtonElement>("#compare").disabled = !canReview(draft.value);
		element("#comparison").innerHTML = "";
		element("#writing-status").textContent = "Geänderter Entwurf · bitte erneut vergleichen.";
		persist();
	});
	document.querySelector("#compare")?.addEventListener("click", () => {
		if (!canReview(draft.value)) return;
		element("#comparison").innerHTML =
			`<div class="model-answer"><h3>Eine mögliche Lösung</h3><p class="material" lang="${task.language ?? "en"}">${esc(task.model)}</p><p class="small">Vergleiche deine eigene Antwort. Bei einem Projekt ist dieses Muster eine Strukturhilfe; die eigene Gestaltung und Recherche führst du selbst durch.</p><fieldset class="rubric"><legend>Meine Selbsteinschätzung</legend>${task.criteria.map((criterion) => `<label><input type="checkbox" class="criterion">${esc(criterion)}</label>`).join("")}</fieldset><button type="button" class="button accent" id="accept" disabled>Vergleich speichern</button><p class="small">Du bestätigst selbst, dass deine Antwort diese Punkte erfüllt.</p></div>`;
		const checks = () =>
			[...main.querySelectorAll<HTMLInputElement>(".criterion")].map((input) => input.checked);
		const accept = element<HTMLButtonElement>("#accept");
		main.querySelectorAll(".criterion").forEach(
			(input) =>
				void input.addEventListener("change", () => {
					accept.disabled = !canAccept(draft.value, checks());
				}),
		);
		accept.addEventListener("click", () => {
			if (!canAccept(draft.value, checks())) return;
			if (!progress.writingDone.includes(key)) progress.writingDone.push(key);
			element("#writing-status").textContent = "Eigener Mustervergleich gespeichert.";
			accept.disabled = true;
			persist();
		});
	});
	if (lesson.listening) bindListening(lesson);
}
function bindListening(lesson: Lesson): void {
	const status = element("#voice-status");
	syncSavedState();
	document.querySelector("#listen")?.addEventListener("click", async () => {
		cancelSpeech();
		const token = speechSession;
		if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
			status.textContent =
				"Vorlesen ist hier nicht verfügbar. Ein Partner kann dir den Text vorlesen; das Transkript bleibt zugänglich.";
			return;
		}
		const request = new AbortController();
		voiceRequest = request;
		status.textContent = "Installierte englische Stimmen werden geladen …";
		const voice = await waitForLocalEnglishVoice(
			window.speechSynthesis,
			request.signal,
			1500,
			lesson.accent,
		);
		if (token !== speechSession || request.signal.aborted) return;
		if (!voice) {
			voiceRequest = undefined;
			status.textContent =
				"Keine lokale englische Stimme gefunden. Versuche es später noch einmal oder bitte einen Partner, den Text vorzulesen.";
			return;
		}
		element<HTMLDetailsElement>("#transcript").open = false;
		status.textContent = `Lokale Computerstimme: ${voice.name} (${voice.lang}). Zuhören läuft …`;
		readLocalScript(
			window.speechSynthesis,
			(text) => new SpeechSynthesisUtterance(text),
			lesson.material,
			voice,
			request.signal,
			{
				complete: () => {
					if (token !== speechSession) return;
					voiceRequest = undefined;
					markSyntheticListening(progress, lesson.id);
					status.textContent =
						"Skript zu Ende vorgelesen. Natürliche Aufnahmen übst du zusätzlich.";
					persist();
				},
				failed: (reason) => {
					if (token !== speechSession) return;
					voiceRequest = undefined;
					status.textContent =
						reason === "timeout"
							? "Die Computerstimme reagiert nicht. Starte neu oder bitte einen Partner, den Text vorzulesen. Unvollständiges Vorlesen zählt nicht."
							: "Vorlesen wurde unterbrochen. Du kannst neu starten oder mit einem Partner üben.";
				},
			},
		);
	});
	document.querySelector("#stop-listen")?.addEventListener("click", () => {
		cancelSpeech();
		status.textContent =
			"Vorlesen gestoppt. Ein unvollständiges Vorlesen zählt nicht als neue Zuhörübung.";
	});
	document
		.querySelector<HTMLInputElement>("#partner-listened")
		?.addEventListener("change", (event) => {
			cancelSpeech();
			status.textContent =
				"Computerstimme gestoppt. Die Partnerbestätigung wird getrennt gespeichert.";
			const checked = (event.target as HTMLInputElement).checked;
			setPartnerListening(progress, lesson.id, checked);
			persist();
		});
}
function renderReference(): void {
	main.innerHTML = `<div class="reference"><div class="eyebrow">Nachschlagen und weiterüben</div><h1>Sprache, Analyse und Methode im Zusammenhang</h1>${renderGrammarReference()}<section class="panel"><h2>Sprachwerkstatt</h2><ul class="reference-links">${LESSONS.filter(
		(lesson) => lesson.bindings.some((b) => b.startsWith("1.2")) || lesson.optional,
	)
		.map(
			(lesson) =>
				`<li><button type="button" class="text-button" data-lesson="${lesson.id}" lang="en">${esc(lesson.title)}</button>${lesson.optional ? ' <span class="small">freiwillige Ergänzung</span>' : ""}</li>`,
		)
		.join(
			"",
		)}</ul></section><section class="panel"><h2>Hören, Sprechen und Recherchieren</h2><p>Hörübungen verwenden installierte englische Stimmen oder gehen zu zweit mit dem Transkript. Hör dir zusätzlich authentische Gespräche und komplexe Hörsehtexte im Unterricht an.</p><p>Das Paket übt einen ausgewählten Wortschatz. Dein Lehrwerk, der Unterricht und eigene Wörter ergänzen ihn. Aktuelle Recherche, authentische literarische Texte und Rückmeldung durch eine Lehrkraft bleiben weitere Aufgaben.</p><p>Lehrplanabgleich am 14. Dezember 2026.</p></section><section class="panel"><h2>Hinweis für Eltern und Lehrkräfte</h2><p>Antworten, eigene Texte und Häkchen speichert die App nur im Browser dieses Geräts (localStorage). Sie werden nicht verschickt, nicht ausgewertet und nicht mit anderen Geräten abgeglichen. Teilen sich mehrere Lernende ein Benutzerkonto, sollte am Ende „Lokalen Fortschritt zurücksetzen“ gewählt werden; das löscht auch die Texte. Die App ersetzt weder den Unterricht noch eine Rückmeldung durch eine Lehrkraft.</p></section><section class="panel"><h2>Quellen</h2><ul class="source-list">${SOURCES.map((source) => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`).join("")}</ul></section></div>`;
	main
		.querySelectorAll<HTMLButtonElement>("[data-lesson]")
		.forEach(
			(button) => void button.addEventListener("click", () => navigate(button.dataset.lesson)),
		);
}
function showDialog(title: string, content: string): void {
	dialog.innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${esc(title)}</h2><button type="button" class="icon-button" id="close-dialog" aria-label="Schließen">×</button></div>${content}`;
	document.querySelector("#close-dialog")?.addEventListener("click", () => dialog.close());
	dialog.showModal();
}
function applyRoute(): void {
	cancelSpeech();
	const link = parseTrainingDeepLink(location.hash, location.search);
	const rawParams = new URLSearchParams(location.hash.replace(/^#/, ""));
	const requestedLesson =
		rawParams.has("lesson") || new URLSearchParams(location.search).has("lesson");
	routeNotice = "";
	if (link.level) progress.level = link.level;
	if (link.lessonId && findLesson(link.lessonId)) {
		progress.activeLessonId = link.lessonId;
		if (findLesson(link.lessonId)?.optional) progress.includeFoundations = true;
		view = "lesson";
	} else if (requestedLesson) {
		view = "path";
		routeNotice = "Diese Lektion ist nicht vorhanden. Wähle eine Lektion aus dem Lernpfad.";
	} else view = rawParams.get("view") === "reference" ? "reference" : "path";
	persist();
	render();
}
document.querySelector("#home")?.addEventListener("click", (event) => {
	event.preventDefault();
	navigate();
});
document.querySelector(".skip-link")?.addEventListener("click", (event) => {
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
document.querySelector("#theme")?.addEventListener("click", () => {
	const current =
		document.documentElement.dataset.theme ??
		(matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
	const theme = current === "dark" ? "light" : "dark";
	document.documentElement.dataset.theme = theme;
	try {
		localStorage.setItem("englisch_bos12_theme", theme);
	} catch {
		/* Theme still changes for this visit. */
	}
});
document
	.querySelector("#zam")
	?.addEventListener("click", () =>
		showDialog(
			"Mit ZAM behalten",
			`<p>Für dieses Paket sind 88 Wiederholungsfragen vorbereitet. Jede führt zurück zu ihrer Lektion.</p><p>Die Karten liegen in der Zelle <strong>${esc(ZAM_CELL_ID)}</strong>. Sie erscheinen im ZAM-Import „Aus der ZAM Academy“, sobald die Zelle im Katalog steht. Üben in dieser App schreibt die Karten nicht in deine persönliche Bibliothek.</p><p>Du kannst hier ohne Konto weiterüben.</p>`,
		),
	);
document.querySelector("#reset")?.addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen?",
		'<p>Deine lokalen Antworten, eigenen Texte und Häkchen dieses Englisch-Pakets werden gelöscht. Das lässt sich nicht rückgängig machen.</p><button type="button" class="button danger" id="confirm-reset">Fortschritt löschen</button>',
	);
	document.querySelector("#confirm-reset")?.addEventListener("click", () => {
		progress = resetProgress(progress);
		practiceAnswers.clear();
		dialog.close();
		navigate();
	});
});
window.addEventListener("hashchange", applyRoute);
window.addEventListener("pagehide", cancelSpeech);
window.addEventListener("storage", (event) => {
	if (event.key !== null && event.key !== STORAGE_KEY) return;
	// Read the current value: an older queued event must not undo a newer save.
	const stored = loadProgress();
	const reset = stored.resetAt > progress.resetAt;
	if (reset) {
		cancelSpeech();
		practiceAnswers.clear();
	}
	progress = mergeProgress(stored, progress, baseline);
	baseline = structuredClone(stored);
	if (reset || view === "path") render();
	else syncSavedState();
	renderStats();
});

applyRoute();
