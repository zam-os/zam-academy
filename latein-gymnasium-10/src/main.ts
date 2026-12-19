import "./styles.css";
import maccariCicero from "./art/maccari-cicero.jpg?inline";
import delacroixOvid from "./art/delacroix-ovid.jpg?inline";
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
import type { Lesson, Level } from "./types";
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

/** Public-domain reproductions a lesson may show; the caption names the source. */
const ART = {
	"maccari-cicero": {
		src: maccariCicero,
		width: 960,
		height: 625,
		alt: "In einer halbkreisförmigen Halle sitzen Männer in weißen Togen auf gestuften Bänken. Links steht ein Redner in weißer Toga und hebt die rechte Hand. Rechts unten sitzt allein, nach vorn gebeugt, eine einzelne Gestalt.",
		caption: "Cesare Maccari, <i>Cicerone denuncia Catilina</i>, Fresko um 1880, Palazzo Madama, Rom · Wikimedia Commons (gemeinfrei). Das Bild zeigt Cicero im Senat, nicht vor Gericht.",
	},
	"delacroix-ovid": {
		src: delacroixOvid,
		width: 960,
		height: 583,
		alt: "Eine hügelige Landschaft mit Wasser im Hintergrund. Vorne sitzt links eine Gestalt in einem blauen Mantel, ein Kind und ein Hund neben ihr; andere Menschen stehen und hocken dazwischen, rechts ein dunkles Pferd.",
		caption: "Eugène Delacroix, <i>Ovide chez les Scythes</i>, 1862, Metropolitan Museum of Art, New York · Wikimedia Commons (gemeinfrei).",
	},
} as const;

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
		LESSONS.find((lesson) => !isComplete(progress, lesson.id)) ??
		LESSONS[0];
	main.innerHTML = `${routeNotice ? `<p class="notice" role="status">${esc(routeNotice)}</p>` : ""}
    <section class="hero"><div><div class="eyebrow">Gymnasium Bayern · 10. Klasse · 1./2. Fremdsprache</div><h1>Latein 10<br>Rede, Brief und Liebe</h1><p>Vor Gericht mit Cicero, im Postkasten des Plinius und zwischen Küssen und Flügelmythen bei Catull und Ovid. Übersetze, finde Stilmittel und prüfe, was antike Formen in Europa bewirkt haben.</p><button type="button" class="button accent" id="continue">${completion(progress).completed ? "Weiterüben" : "Erste Lektion öffnen"} <span aria-hidden="true">↗</span></button></div>
    <aside class="hero-note"><div class="eyebrow">Deine nächste Lektion</div><strong>${esc(next.title)}</strong><p><span lang="la">etsi vereor, iudices</span> – „Zwar fürchte ich, ihr Richter“: Cicero zeigt zu Beginn seiner Verteidigung die eigene Angst und gewinnt trotzdem die Aufmerksamkeit. Wie macht er das?</p><span class="small">Fortschritt in diesem Browser</span></aside></section>
    <div class="path-heading"><div><h2>Dein Lernpfad</h2><p>${LESSONS.length} Lektionen mit Schaubildern, Schnellchecks und zwei Aufgabenstufen.</p></div></div>
    <div class="stages">${STAGES
			.map((stage) => {
				const lessons = LESSONS.filter((lesson) => lesson.stage === stage.id);
				return `<section class="stage" style="--stage-hue:${stage.hue}"><div class="stage-header"><span class="stage-icon" aria-hidden="true">${esc(stage.icon)}</span><div><h3>${esc(stage.title)}</h3><span class="small">${esc(stage.subtitle)}</span></div><span class="stage-count">${lessons.filter((lesson) => isComplete(progress, lesson.id)).length}/${lessons.length}</span></div><ol>${lessons.map((lesson) => `<li><button type="button" class="lesson-link ${isComplete(progress, lesson.id) ? "complete" : ""}" data-lesson="${lesson.id}"><span class="lesson-dot" aria-hidden="true">${isComplete(progress, lesson.id) ? "✓" : ""}</span><span><strong>${esc(lesson.title)}</strong><small>${esc(lesson.skill)}</small></span><span class="lesson-status">${isComplete(progress, lesson.id) ? "Geübt" : "Öffnen →"}</span></button></li>`).join("")}</ol></section>`;
			})
			.join(
				"",
			)}</div>`;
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
	main.innerHTML = `<div class="reference"><h1>Rhetorik, Formen, Gattungen und Verse</h1>
	<section class="panel"><h2>Eine Rede: Aufgaben, Teile und Stilmittel</h2>
	<div class="ref-table-wrap"><table class="ref-table"><thead><tr><th>Merkmal</th><th>Beispiel</th><th>So gehst du vor</th></tr></thead><tbody>
	<tr><td>Fünf Aufgaben des Redners</td><td lang="la">inventio, dispositio, elocutio, memoria, pronuntiatio</td><td>Stoff finden, ordnen, sprachlich gestalten, behalten und vortragen (Cicero, De inventione 1,9).</td></tr>
	<tr><td>Sechs Teile der Rede</td><td lang="la">exordium, narratio, partitio, confirmatio, reprehensio, conclusio</td><td>Eingang, Sachbericht, Gliederung, Beweisführung, Widerlegung und Schluss (De inventione 1,19). Suche die Stelle, an der der Redner weitergeht.</td></tr>
	<tr><td>Ziel des Eingangs</td><td lang="la">benivolum, attentum, docilem</td><td>Der Eingang macht die Hörer wohlgesinnt, aufmerksam und lernbereit (De inventione 1,20).</td></tr>
	<tr><td>Anapher</td><td lang="la">si umquam … si umquam …</td><td>Gleiches Wort am Anfang aufeinanderfolgender Sätze (Pro Milone 4).</td></tr>
	<tr><td>Antithese</td><td lang="la">lugeamus … recreemur</td><td>Gegensätze werden sprachlich gegenübergestellt (Pro Milone 4).</td></tr>
	<tr><td>Trikolon</td><td lang="la">fidem, virtutem, sapientiamque</td><td>Drei gleich gebaute Glieder (Pro Milone 4).</td></tr>
	<tr><td>Parallelismus</td><td lang="la">nihil esse tam sanctum … nihil tam munitum</td><td>Zwei gleich gebaute Sätze (In Verrem 1,1).</td></tr>
	<tr><td>Ausruf und Apostrophe</td><td lang="la">O terram illam beatam</td><td>Ein Nichtanwesendes wird angeredet (Pro Milone 105).</td></tr>
	<tr><td>Rhetorische Frage</td><td lang="la">quis nunc te adibit?</td><td>Eine Frage, die keine Antwort will (Catull 8).</td></tr>
	</tbody></table></div></section>
	<section class="panel"><h2>Formen und Satzbau</h2>
	<div class="ref-table-wrap"><table class="ref-table"><thead><tr><th>Merkmal</th><th>Beispiel</th><th>So gehst du vor</th></tr></thead><tbody>
	<tr><td>Gerundivum mit esse</td><td lang="la">conquirendi non sunt</td><td>Notwendigkeit oder Verpflichtung, hier verneint (Plinius 10,97).</td></tr>
	<tr><td>Ablativus absolutus</td><td lang="la">omnibus forensibus negotiis intermissis</td><td>Nomen und Partizip im Ablativ; im Deutschen ein Nebensatz mit „nachdem“ (Pro Caelio 1).</td></tr>
	<tr><td>Indirekte Frage</td><td lang="la">quae sit tanta atrocitas</td><td>Konjunktiv nach einem Verb des Fragens oder Sich-Wunderns (Pro Caelio 1).</td></tr>
	<tr><td>Ablativ der Beschreibung</td><td lang="la">oculis praegrandibus ac vegetis</td><td>Nach fuit oder esse beschreibt der Ablativ eine Eigenschaft (Einhard 22).</td></tr>
	<tr><td>Akkusativ mit Infinitiv</td><td lang="la">eius constat habuisse mensuram</td><td>Akkusativ und Infinitiv als wiedergegebene Aussage (Einhard 22).</td></tr>
	<tr><td>ut mit Konjunktiv (Ziel)</td><td lang="la">non ut augerem …, sed ut … succurrerem</td><td>„um … zu“; non ut … sed ut …: „nicht um … zu, sondern um … zu“ (In Verrem 1,1).</td></tr>
	<tr><td>ut nach tam (Folge)</td><td lang="la">tam rara … ut ipsi nobis debeamus</td><td>tam … ut: „so … dass“ (Plinius 6,10).</td></tr>
	<tr><td>Doppelfrage</td><td lang="la">utrum … an</td><td>„ob … oder“ (Pro Milone 4).</td></tr>
	<tr><td>quamvis mit Konjunktiv</td><td lang="la">quamvis sit nocens</td><td>„obwohl“ (In Verrem 1,1).</td></tr>
	<tr><td>ne mit Konjunktiv (Absicht)</td><td lang="la">ne cui vestrum mirum esse videatur</td><td>„damit nicht“ (Pro Archia 3).</td></tr>
	</tbody></table></div></section>
	<section class="panel"><h2>Brief und Gattungen</h2><dl class="reference-terms">
	<dt>Briefaufbau</dt><dd>Absender und Empfänger stehen am Anfang: <span lang="la">C. PLINIUS SEPTICIO SUO S.</span> heißt „Gaius Plinius grüßt seinen Septicius“. Der Schluss heißt <span lang="la">Vale</span> („Leb wohl“).</dd>
	<dt>Elegie</dt><dd>Gedicht im elegischen Distichon über Liebe und Trennung, in der Ich-Form (Catull 85 und 109).</dd>
	<dt>Hendekasyllaben</dt><dd>Elfsilbige Verse ohne festes Fußschema (Catull 5, 8 und 51). Prüfe Satzbau und Gedankenführung statt der Füße.</dd>
	<dt>Lehrgedicht</dt><dd>Eine Anleitung in Versen. Ovids Ars amatoria verspricht eine Kunst des Liebens und spielt mit dem Ernst der Gattung (ars 1,1–8).</dd>
	<dt>Vita und Legende</dt><dd>Eine Vita beschreibt ein Leben nach dem Vorbild der antiken Biografien (Einhard); eine Legende erzählt, um Verehrung und Belehrung zu stiften (Legenda aurea).</dd>
	<dt>Inschrift</dt><dd>Öffentlicher Text auf Stein mit Abkürzungen. <span lang="la">In h(onorem) d(omus) d(ivinae)</span> heißt „zu Ehren des göttlichen Kaiserhauses“.</dd></dl></section>
	<section class="panel"><h2>Verse skandieren</h2><dl class="reference-terms">
	<dt>Hexameter</dt><dd>Sechs Füße: — ◡ ◡ oder — —; der fünfte Fuß ist meist ein Daktylus, der letzte zweisilbig (— ×).</dd>
	<dt>Pentameter</dt><dd>Zwei Hälften mit festem Einschnitt: — ◡ ◡ (oder — —) | — ◡ ◡ | — ‖ — ◡ ◡ | — ◡ ◡ | ×.</dd>
	<dt>Quantität</dt><dd>Eine Silbe ist von Natur lang (Diphthong, langer Vokal) oder durch Position lang (zwei folgende Konsonanten, auch x und z).</dd>
	<dt>Elision</dt><dd>Ein auslautender Vokal oder -m vor vokalisch beginnendem Wort wird nicht mitgezählt (Od(i) et, senti(o) et).</dd>
	<dt>Gekürztes -o</dt><dd>Das -ō der 1. Person Singular darf im Vers kurz sein (nescio in Catull 85).</dd></dl></section>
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
		localStorage.setItem("latein_gym10_theme", theme);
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
