import "./styles.css";
import geromeCaesar from "./art/gerome-caesar.jpg?inline";
import bruegelIcarus from "./art/bruegel-icarus.jpg?inline";
import davidSocrates from "./art/david-socrates.jpg?inline";
import raffaelAthen from "./art/raffael-athen.jpg?inline";
import { heroBannerSvg, stageIconSvg } from "./icons";
import { bindWorkshop, renderWorkshop } from "./workshop";
import {
	findLesson,
	LESSONS,
	SOURCES,
	STAGES,
} from "./curriculum";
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
	mergeProgress,
	resetProgress,
	STORAGE_KEY,
	isComplete,
	loadProgress,
	saveProgress,
	updateDraft,
	writingKey,
} from "./storage/progress";
import type { ArtId, Lesson, Level } from "./types";
import {
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "./zam/zam-link";

function required<T>(value: T | undefined | null): T {
	if (value == null)
		throw new Error("An expected page element or lesson is missing.");
	return value;
}
function element<T extends Element = HTMLElement>(selector: string): T {
	return required(document.querySelector<T>(selector));
}

/** Public-domain reproductions embedded in the build; captions name the source. */
const ART: Record<
	ArtId,
	{ src: string; width: number; height: number; alt: string; caption: string }
> = {
	"gerome-caesar": {
		src: geromeCaesar,
		width: 960,
		height: 564,
		alt: "Eine hohe römische Säulenhalle. Vorne links liegt ein Mann im weißen Gewand tot am Sockel einer Statue; dahinter zieht eine Gruppe von Senatoren mit erhobenen Dolchen durch die leeren Sitzreihen davon.",
		caption:
			"Jean-Léon Gérôme, <i>The Death of Caesar</i>, 1859–1867, Walters Art Museum, Baltimore · Wikimedia Commons (gemeinfrei).",
	},
	"bruegel-icarus": {
		src: bruegelIcarus,
		width: 960,
		height: 613,
		alt: "Eine weite Küstenlandschaft mit Pflüger im Vordergrund, einem Hirten und einem Angler am Ufer sowie einem großen Segelschiff; rechts unten ragen nahe beim Schiff nur noch zwei kleine Beine aus dem Meer.",
		caption:
			"Pieter Bruegel d. Ä. (Umkreis), <i>Landschaft mit dem Sturz des Ikarus</i>, um 1558, Königliche Museen der Schönen Künste, Brüssel · Wikimedia Commons (gemeinfrei).",
	},
	"david-socrates": {
		src: davidSocrates,
		width: 960,
		height: 630,
		alt: "In einer dunklen Steinkammer sitzt ein älterer bärtiger Mann auf einem Lager und zeigt mit der linken Hand nach oben, während die rechte Hand nach dem Schierlingsbecher greift; Schüler und Freunde trauern um ihn.",
		caption:
			"Jacques-Louis David, <i>Der Tod des Sokrates</i>, 1787, Metropolitan Museum of Art, New York · Wikimedia Commons (gemeinfrei).",
	},
	"raffael-athen": {
		src: raffaelAthen,
		width: 960,
		height: 744,
		alt: "Unter hohen antiken Tonnengewölben versammeln sich Philosophen und Gelehrte; in der Mitte schreiten Platon und Aristoteles im Gespräch, vorne auf den Stufen lehnt halbliegend Diogenes.",
		caption:
			"Raffael, <i>Die Schule von Athen</i>, 1509–1511, Stanza della Segnatura, Vatikan · Wikimedia Commons (gemeinfrei).",
	},
};

const main = element<HTMLElement>("#main");
const dialog = element<HTMLDialogElement>("#dialog");
let progress = loadProgress();
let baseline = structuredClone(progress);
let view: "path" | "lesson" | "reference" = "path";
let routeNotice = "";
const practiceAnswers = new Map<string, string[]>();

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
}

function renderStats(): void {
	const count = completion(progress);
	element("#progress-strip").innerHTML =
		`<label for="path-progress">Kernpfad: ${count.completed} von ${count.total} geübt</label><progress id="path-progress" value="${count.completed}" max="${count.total}">${count.percent}%</progress>`;
}

function pageUrl(): string {
	return trainingBaseUrl(location.pathname, location.search);
}

function navigate(id?: string): void {
	routeNotice = "";
	if (id && findLesson(id)) {
		progress.activeLessonId = id;
		view = "lesson";
		history.replaceState(
			null,
			"",
			`${pageUrl()}#lesson=${id}&level=${progress.level}`,
		);
	} else {
		view = id === "reference" ? "reference" : "path";
		history.replaceState(
			null,
			"",
			`${pageUrl()}${view === "reference" ? "#view=reference" : ""}`,
		);
	}
	persist();
	render();
	main.focus();
	window.scrollTo({ top: 0, behavior: "instant" });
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
	renderStats();
	if (view === "lesson")
		renderLesson(required(findLesson(progress.activeLessonId)));
	else if (view === "reference") renderReference();
	else renderPath();
}

function renderPath(): void {
	const next =
		LESSONS.find((lesson) => !isComplete(progress, lesson.id)) ?? LESSONS[0];
	main.innerHTML = `${routeNotice ? `<p class="notice" role="status">${esc(routeNotice)}</p>` : ""}
    <section class="hero"><div><div class="eyebrow">Gymnasium Bayern · 11. Klasse · 1./2. Fremdsprache</div><h1>Latein 11<br> Politik, Mythos und Denken</h1><p>Mit Sallust und Ciceros Philippischen Reden in die Krise der späten Republik, mit Ovids Metamorphosen in Verse und Verwandlungssagen sowie mit Cicero und Erasmus zu den Fragen antiker Philosophie.</p><button type="button" class="button accent" id="continue">${completion(progress).completed ? "Weiterüben" : "Erste Lektion öffnen"} <span aria-hidden="true">↗</span></button></div>
    <aside class="hero-note">${heroBannerSvg()}<div class="eyebrow">Deine nächste Lektion</div><strong>${esc(next.title)}</strong><p><span lang="la">In nova fert animus mutatas dicere formas</span> – ob politische Krisenanalyse, daktylischer Hexameter oder philosophisches Fragen: Erschließe Originaltexte und prüfe ihre Wirkung bis heute.</p><span class="small">Fortschritt in diesem Browser</span></aside></section>
    <div class="path-heading"><div><h2>Dein Lernpfad</h2><p>${LESSONS.length} Lektionen mit interaktiven SVG-Schaubildern, Schnellchecks und zwei Aufgabenstufen.</p></div></div>
    <div class="stages">${STAGES.map((stage) => {
			const lessons = LESSONS.filter((lesson) => lesson.stage === stage.id);
			return `<section class="stage" style="--stage-hue:${stage.hue}"><div class="stage-header"><span class="stage-icon" aria-hidden="true">${stageIconSvg(stage.iconId)}</span><div><h3>${esc(stage.title)}</h3><span class="small">${esc(stage.subtitle)}</span></div><span class="stage-count">${lessons.filter((lesson) => isComplete(progress, lesson.id)).length}/${lessons.length}</span></div><ol>${lessons.map((lesson) => `<li><button type="button" class="lesson-link ${isComplete(progress, lesson.id) ? "complete" : ""}" data-lesson="${lesson.id}"><span class="lesson-dot" aria-hidden="true">${isComplete(progress, lesson.id) ? "✓" : ""}</span><span><strong>${esc(lesson.title)}</strong><small>${esc(lesson.skill)}</small></span><span class="lesson-status">${isComplete(progress, lesson.id) ? "Geübt" : "Öffnen →"}</span></button></li>`).join("")}</ol></section>`;
		}).join("")}</div>`;
	document
		.querySelector("#continue")
		?.addEventListener("click", () => navigate(next.id));
	main
		.querySelectorAll<HTMLButtonElement>("[data-lesson]")
		.forEach(
			(button) =>
				void button.addEventListener("click", () =>
					navigate(button.dataset.lesson),
				),
		);
}

function renderLesson(lesson: Lesson): void {
	const task = lesson.tasks[progress.level];
	const key = writingKey(lesson.id, progress.level);
	const stage = required(STAGES.find((entry) => entry.id === lesson.stage));
	const index = LESSONS.findIndex((entry) => entry.id === lesson.id);
	const art = lesson.art ? ART[lesson.art] : undefined;
	main.innerHTML = `<div class="lesson-top"><button type="button" class="text-button" id="back">← Zum Lernpfad</button><label class="level-select" for="level">Aufgabenstufe <select id="level"><option value="1" ${progress.level === 1 ? "selected" : ""}>Level 1 · Anwenden</option><option value="2" ${progress.level === 2 ? "selected" : ""}>Level 2 · Transfer</option></select></label></div>
    <div class="lesson-heading" style="--stage-hue:${stage.hue}"><div class="eyebrow">${esc(stage.title)}</div><h1>${esc(lesson.title)}</h1><p class="intro">${esc(lesson.skill)}</p></div>
    <div class="lesson-columns" style="--lesson-hue:${stage.hue}"><div class="lesson-content"><section class="panel"><h2>Verstehen</h2>${lesson.paragraphs.map((text) => `<p>${esc(text)}</p>`).join("")}<aside class="takeaway"><strong>Merke</strong><p>${esc(lesson.takeaway)}</p></aside></section>
    <section class="panel" aria-labelledby="material-heading"><h2 id="material-heading">Dein Material</h2><p class="small">${esc(lesson.materialLabel)}</p><p class="material" lang="${lesson.materialLanguage}">${esc(lesson.material)}</p>
    ${lesson.relatedText ? `<p class="small material-label">${esc(lesson.relatedText.label)}</p><p class="material" lang="${lesson.relatedText.language}">${esc(lesson.relatedText.text)}</p>` : ""}
    ${art ? `<figure class="artwork"><img src="${art.src}" width="${art.width}" height="${art.height}" alt="${esc(art.alt)}"><figcaption>${art.caption}</figcaption></figure>` : ""}
    </section>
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
    <section class="panel"><h2>2 · Ausprobieren</h2><p class="small">Ergänze die kurzen Antworten. Großschreibung, Längenzeichen (Makrons) und ein Satzpunkt am Ende spielen keine Rolle.</p><form id="practice-form">${lesson.practice.map((item, itemIndex) => `<label class="practice-label" for="practice-${itemIndex}">${esc(item.prompt)}</label><input class="practice-input" id="practice-${itemIndex}" data-index="${itemIndex}" autocomplete="off" spellcheck="false" value="${esc(practiceAnswers.get(lesson.id)?.[itemIndex] ?? "")}" required>`).join("")}<button type="submit" class="button secondary">Antworten prüfen</button></form><div id="practice-feedback" role="status"></div>${progress.practiceDone.includes(lesson.id) ? '<p class="done-mark">Bereits richtig geübt.</p>' : ""}</section>
    <section class="panel"><h2>3 · Mit eigenen Worten</h2><p class="task-prompt">${esc(task.prompt)}</p><div class="answer-label-row"><label class="answer-label" for="draft">Deine Antwort</label><button type="button" class="text-button small" id="storage-info">Speicherhinweis</button></div><textarea id="draft" rows="7" maxlength="8000">${esc(progress.drafts[key] ?? "")}</textarea><span class="small" id="draft-note">Mindestens 20 Zeichen, bevor du ein Muster vergleichst. Treffende eigene Formulierungen dürfen vom Muster abweichen.</span><div class="self-actions"><button type="button" class="button secondary" id="compare" ${canReview(progress.drafts[key] ?? "") ? "" : "disabled"}>Mit einem Muster vergleichen</button></div><div id="comparison"></div><p class="done-mark" id="writing-status" role="status">${progress.writingDone.includes(key) ? "Eigener Mustervergleich gespeichert." : ""}</p></section>
    </div><aside class="lesson-aside"><section class="aside-card"><h2>Deine Schritte</h2><ul class="checklist"><li>Entdeckerwerkstatt · 3 Ziele</li><li>1. Schnellcheck</li><li>2. Kurzaufgaben</li><li>3. Eigene Antwort + Vergleich</li></ul><p class="small">Werkstatt und Level 1 zählen zum Kernpfad. Level 2 ist zusätzliche Transferübung.</p></section><section class="aside-card"><h2>Quellen und weiterüben</h2><ul class="source-list">${lesson.sourceIds
			.map((id) => required(SOURCES.find((source) => source.id === id)))
			.map(
				(source) =>
					`<li><a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a></li>`,
			)
			.join(
				"",
			)}</ul><p class="small">Quellen öffnen erst auf deinen Klick.</p></section></aside></div>
    <div class="lesson-navigation"><button type="button" class="button secondary" id="previous" ${index === 0 ? "disabled" : ""}>← Vorige Lektion</button><button type="button" class="button accent" id="next" ${index === LESSONS.length - 1 ? "disabled" : ""}>Nächste Lektion →</button></div>`;
	bindWorkshop(lesson, main, () => {
		if (!progress.workshopDone.includes(lesson.id))
			progress.workshopDone.push(lesson.id);
		persist();
	});
	document.querySelector("#back")?.addEventListener("click", () => navigate());
	document
		.querySelector<HTMLSelectElement>("#level")
		?.addEventListener("change", (event) => {
			progress.level = Number(
				(event.target as HTMLSelectElement).value,
			) as Level;
			navigate(lesson.id);
		});
	document
		.querySelector("#previous")
		?.addEventListener("click", () => navigate(LESSONS[index - 1]?.id));
	document
		.querySelector("#next")
		?.addEventListener("click", () => navigate(LESSONS[index + 1]?.id));
	document
		.querySelector("#storage-info")
		?.addEventListener("click", () =>
			showDialog(
				"Speicherhinweis",
				"<p>Deine Antworten bleiben lokal in diesem Browser und werden weder ausgewertet noch versendet. Hast du dein eigenes Benutzerkonto oder teilst du es mit anderen? Falls du es teilst, lösche am Ende den Lernstand und die Texte über „Lokalen Fortschritt zurücksetzen“ in der Fußzeile.</p>",
			),
		);
	main.querySelectorAll<HTMLButtonElement>(".quiz-choice").forEach(
		(button) =>
			void button.addEventListener("click", () => {
				const correct = button.textContent === lesson.quiz.answer;
				progress.quizDone = progress.quizDone.filter((id) => id !== lesson.id);
				if (correct) progress.quizDone.push(lesson.id);
				main
					.querySelectorAll(".quiz-choice")
					.forEach(
						(entry) =>
							void entry.classList.toggle("selected", entry === button),
					);
				element("#quiz-feedback").innerHTML =
					`<div class="feedback ${correct ? "success" : "hint"}">${esc(quizFeedback(lesson, button.textContent ?? ""))}</div>`;
				persist();
			}),
	);
	document
		.querySelector("#practice-form")
		?.addEventListener("submit", (event) => {
			event.preventDefault();
			const answers = [
				...main.querySelectorAll<HTMLInputElement>(".practice-input"),
			].map((input) => input.value);
			practiceAnswers.set(lesson.id, answers);
			const results = checkPractice(lesson.practice, answers);
			progress.practiceDone = progress.practiceDone.filter(
				(id) => id !== lesson.id,
			);
			if (results.every(Boolean)) progress.practiceDone.push(lesson.id);
			element("#practice-feedback").innerHTML =
				`<div class="feedback ${results.every(Boolean) ? "success" : "hint"}"><strong>${results.filter(Boolean).length} von ${results.length} richtig.</strong><ol>${results.map((correct, itemIndex) => `<li>${correct ? "✓ " : ""}${esc(practiceFeedback(lesson.practice[itemIndex], correct))}</li>`).join("")}</ol></div>`;
			main
				.querySelectorAll<HTMLInputElement>(".practice-input")
				.forEach(
					(input, itemIndex) =>
						void input.setAttribute(
							"aria-invalid",
							String(!results[itemIndex]),
						),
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
				progress.practiceDone = progress.practiceDone.filter(
					(id) => id !== lesson.id,
				);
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
		element("#writing-status").textContent =
			"Geänderter Entwurf · bitte erneut vergleichen.";
		persist();
	});
	document.querySelector("#compare")?.addEventListener("click", () => {
		if (!canReview(draft.value)) return;
		element("#comparison").innerHTML =
			`<div class="model-answer"><h3>Eine mögliche Lösung</h3><p class="material" lang="${task.language ?? "de"}">${esc(task.model)}</p><p class="small">Vergleiche deine eigene Antwort. Eigene Formulierungen und gleichwertige Übersetzungsvarianten sind willkommen.</p><fieldset class="rubric"><legend>Meine Selbsteinschätzung</legend>${task.criteria.map((criterion) => `<label><input type="checkbox" class="criterion">${esc(criterion)}</label>`).join("")}</fieldset><button type="button" class="button accent" id="accept" disabled>Vergleich speichern</button><p class="small">Du bestätigst selbst, dass deine Antwort diese Punkte erfüllt.</p></div>`;
		const checks = () =>
			[...main.querySelectorAll<HTMLInputElement>(".criterion")].map(
				(input) => input.checked,
			);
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
			element("#writing-status").textContent =
				"Eigener Mustervergleich gespeichert.";
			accept.disabled = true;
			persist();
		});
	});
}

function renderReference(): void {
	main.innerHTML = `<div class="reference"><h1>Politik, Hexameter, Philosophie und Syntax</h1>
	<section class="panel"><h2>Politik, Historiographie und Rhetorik</h2>
	<div class="ref-table-wrap"><table class="ref-table"><thead><tr><th>Merkmal</th><th>Beispiel</th><th>Bedeutung für die Lektüre</th></tr></thead><tbody>
	<tr><td>Brevitas</td><td lang="la">Alieni appetens, sui profusus</td><td>Prägnante Kürze bei Sallust: Weglassen entbehrlicher Wörter und Hilfsverben (Cat. 5,4).</td></tr>
	<tr><td>Inconcinnitas</td><td lang="la">animus audax, subdolus, varius, cuius rei lubet simulator</td><td>Bewusste Asymmetrie und wechselnde Satzglieder statt Ciceros ausgewogener Symmetrie (Cat. 5,4).</td></tr>
	<tr><td>Dekadenzmodell</td><td lang="la">metus hostilis · avaritia · ambitio</td><td>Nach Karthagos Fall 146 v. Chr. schwindet die äußere Furcht; Habsucht und Machtgier zersetzen die Republik (Cat. 10).</td></tr>
	<tr><td>Historischer Infinitiv</td><td lang="la">domi militiaeque boni mores colebantur …</td><td>Steht neben Imperfekt-Schilderungen für drängende oder typische Zustände in der Geschichtsschreibung (vgl. Cat. 6; 60).</td></tr>
	<tr><td>Invektive &amp; Anapher</td><td lang="la">Nihil est detestabilius …, nihil foedius …</td><td>Scharfe politische Polemik in Ciceros Philippicae gegen Antonius (Phil. 3,36).</td></tr>
	<tr><td>Chiasmus &amp; Antithese</td><td lang="la">Contempsi Catilinae gladios, non pertimescam tuos</td><td>Gekreuzter oder gegensätzlicher Bau spitzt den politischen Gegensatz zu (Phil. 2,118).</td></tr>
	<tr><td>Klimax</td><td lang="la">si vincimus, omnia nobis tuta erunt …</td><td>Steigerung von Argumenten zur Entscheidung zwischen Freiheit und Knechtschaft (Cat. 58 / Phil. 3).</td></tr>
	</tbody></table></div></section>
	<section class="panel"><h2>Epos und daktylischer Hexameter</h2>
	<dl class="reference-terms">
	<dt>Aufbau des Hexameters</dt><dd>Sechs Versfüße: Daktylus (— ◡ ◡) oder Spondeus (— —) in den ersten vier Füßen; der fünfte Fuß ist fast immer ein Daktylus, der sechste zweisilbig (— ×).</dd>
	<dt>Quantität (Länge)</dt><dd>Eine Silbe ist naturlang (langer Vokal oder Diphthong wie ae, au, oe) oder positionslang (auf den Vokal folgen zwei oder mehr Konsonanten, auch x und z).</dd>
	<dt>Elision</dt><dd>Auslautender Vokal oder auslautendes -m vor vokalisch anlautendem Wort fällt beim Skandieren weg: <span lang="la">primaqu(e) ab</span> (Met. 1,3).</dd>
	<dt>Zäsuren</dt><dd>Die Hauptzäsur <span lang="la">Penthemimeres</span> schneidet nach 2½ Füßen (nach der 5. Hebung); daneben stehen Trithemimeres (1½) und Hephthemimeres (3½).</dd>
	<dt>Metrische Gestaltung</dt><dd>Viele Spondeen verlangsamen den Vers (Anstrengung, Würde), viele Daktylen beschleunigen Bewegung, Flucht oder Sturz.</dd>
	</dl></section>
	<section class="panel"><h2>Philosophie und römische Wertbegriffe</h2>
	<div class="ref-table-wrap"><table class="ref-table"><thead><tr><th>Begriff / Schule</th><th>Kernidee</th><th>Einordnung</th></tr></thead><tbody>
	<tr><td>Vorsokratiker (Thales)</td><td>Suche nach dem Urprinzip (<span lang="la">initium rerum</span>) aus Vernunft statt Mythos</td><td>Wasser als Ursprung aller Dinge bei Thales von Milet (Cicero, De nat. deor. 1,25).</td></tr>
	<tr><td>Sokrates</td><td>Wende von den Sternen zur menschlichen Ethik und Selbsterkenntnis</td><td>Cicero: <span lang="la">philosophiam devocavit e caelo</span> (Tusc. 5,10).</td></tr>
	<tr><td>Diogenes (Kynismus)</td><td>Bedürfnislosigkeit und innere Freiheit gegenüber Macht und Reichtum</td><td><span lang="la">Nunc quidem paululum a sole</span> gegenüber Alexander (Tusc. 5,92).</td></tr>
	<tr><td>Schulen (Akademie, Peripatos, Stoa, Kepos)</td><td>Erkenntnis, Tugendmitte, Vernunft und Affektkontrolle, maßvolle Lust</td><td>Von Cicero als philosophischer Vermittler ins Lateinische übertragen (Tusc. 1; De fin. 1).</td></tr>
	<tr><td>Wertbegriffe der Politik</td><td><span lang="la">res publica · libertas · virtus · fides · dignitas</span></td><td>Maßstäbe republikanischer Ordnung bei Sallust und Cicero im Wandel der Krise.</td></tr>
	</tbody></table></div></section>
	<section class="panel"><h2>Formen- und Satzlehre der Lektüre</h2>
	<div class="ref-table-wrap"><table class="ref-table"><thead><tr><th>Merkmal</th><th>Beispiel</th><th>So gehst du vor</th></tr></thead><tbody>
	<tr><td>Kurzform des Perfekts</td><td lang="la">mutavere, fuere</td><td>Die Endung -ēre ersetzt -ērunt in Dichtung und Geschichtsschreibung.</td></tr>
	<tr><td>Dichterischer Plural</td><td lang="la">ora, pectora, lumina</td><td>Bei Ovid steht der Plural auch für ein einzelnes Gesicht, Herz oder Auge.</td></tr>
	<tr><td>Griechische Kasusendung</td><td lang="la">Orphea, Penthea, Icaron</td><td>Griechische Namen behalten bei Ovid teils ihre griechische Endung im Akkusativ.</td></tr>
	<tr><td>Ablativus absolutus</td><td lang="la">omnibus rebus comparatis</td><td>Partizipialkonstruktion als temporaler, kausaler oder konzessiver Nebensatz.</td></tr>
	<tr><td>Participium coniunctum</td><td lang="la">haec locutus …</td><td>Eng an ein Bezugswort gebunden; oft vorzeitige oder begleitende Handlung.</td></tr>
	<tr><td>Relativer Satzanschluss</td><td lang="la">Quae cum ita sint …</td><td>Ein Relativpronomen am Satzanfang übersetzt du im Deutschen demonstrativ („Dies …“).</td></tr>
	<tr><td>Gerundivum &amp; Gerundium</td><td lang="la">res publica defendenda est</td><td>Prädikatives Gerundivum mit esse drückt Notwendigkeit aus („muss verteidigt werden“).</td></tr>
	</tbody></table></div></section>
	<section class="panel"><h2>Zu den Lektionen</h2><ul class="reference-links">${LESSONS.map((lesson) => `<li><button type="button" class="text-button" data-lesson="${lesson.id}">${esc(lesson.title)}</button></li>`).join("")}</ul></section></div>`;

	main
		.querySelectorAll<HTMLButtonElement>("[data-lesson]")
		.forEach(
			(button) =>
				void button.addEventListener("click", () =>
					navigate(button.dataset.lesson),
				),
		);
}

function showDialog(title: string, content: string): void {
	dialog.innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${esc(title)}</h2><button type="button" class="icon-button" id="close-dialog" aria-label="Schließen">×</button></div>${content}`;
	document
		.querySelector("#close-dialog")
		?.addEventListener("click", () => dialog.close());
	dialog.showModal();
}

function applyRoute(): void {
	const link = parseTrainingDeepLink(location.hash, location.search);
	const rawParams = new URLSearchParams(location.hash.replace(/^#/, ""));
	const requestedLesson =
		rawParams.has("lesson") ||
		new URLSearchParams(location.search).has("lesson");
	routeNotice = "";
	if (link.level) progress.level = link.level;
	if (link.lessonId && findLesson(link.lessonId)) {
		progress.activeLessonId = link.lessonId;
		view = "lesson";
	} else if (requestedLesson) {
		view = "path";
		routeNotice =
			"Diese Lektion ist nicht vorhanden. Wähle eine Lektion aus dem Lernpfad.";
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
		localStorage.setItem("latein_gym11_theme", theme);
	} catch {
		/* Theme still changes for this visit. */
	}
});
document
	.querySelector("#zam")
	?.addEventListener("click", () =>
		showDialog(
			"Mit ZAM behalten",
			`<p>Die Wiederholungsfragen zu diesem Paket findest du in ZAM im Import „Aus der ZAM Academy“. Die Zelle heißt <strong>${esc(ZAM_CELL_ID)}</strong>. Dein Lernfortschritt in dieser App bleibt im Browser.</p>`,
		),
	);
document.querySelector("#reset")?.addEventListener("click", () => {
	showDialog(
		"Fortschritt zurücksetzen?",
		'<p>Deine lokalen Antworten, Texte und Häkchen dieses Latein-Pakets werden gelöscht. Das lässt sich nicht rückgängig machen.</p><form method="dialog" class="dialog-actions"><button type="submit" value="cancel" class="button secondary" autofocus>Abbrechen</button><button type="button" class="button danger" id="confirm-reset">Fortschritt löschen</button></form>',
	);
	document.querySelector("#confirm-reset")?.addEventListener("click", () => {
		progress = resetProgress(progress);
		practiceAnswers.clear();
		dialog.close();
		navigate();
	});
});
window.addEventListener("hashchange", applyRoute);
window.addEventListener("storage", (event) => {
	if (event.key !== STORAGE_KEY) return;
	const stored = loadProgress();
	if (stored.resetAt > progress.resetAt) {
		practiceAnswers.clear();
	}
	progress = mergeProgress(stored, progress, baseline);
	baseline = structuredClone(stored);
	if (view === "path") renderPath();
	else syncSavedState();
	renderStats();
});

applyRoute();
