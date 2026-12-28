// The step-by-step lesson: Entdecken, Verstehen, Werkstatt, Üben, Zeigen.
// One step is on screen at a time and each can be opened freely.
import { SOURCES, STAGES } from "../curriculum";
import { readLocalScript, waitForLocalEnglishVoice } from "../listening";
import {
	explorer,
	bindExplorer,
	readingIllustration,
	writingMaterial,
} from "../workshop";
import { calm, replay } from "../motion";
import { canAccept, canReview, esc } from "../practice";
import {
	confirmWriting,
	isComplete,
	markSyntheticListening,
	type Progress,
	recordGoal,
	recordTask,
	setPartnerListening,
	updateDraft,
	writingKey,
} from "../storage/progress";
import type { Lesson, Level } from "../types";
import { optionsOf, type RoundState, solves } from "./engine";
import { type Mood, NAMES, portrait, type Who } from "./people";
import { postcard } from "./postcard";
import { bare, hear, isGerman, langOf, rich, word, title } from "./rich";
import { pictureHtml, bindPicture } from "./picture";
import {
	bonusPages,
	goalReached,
	goalsReached,
	isBonus,
	pageSolved,
	practiceTasks,
	requiredPages,
	starsOf,
	tasksSolved,
} from "./stars";
import {
	type PracticeTask,
	STEPS,
	type StepId,
	type StudioLesson,
} from "./types";
import { stopVoice } from "./voice";
import { drawRound, type Tone } from "./workshop";

export interface StudioHost {
	main: HTMLElement;
	progress: () => Progress;
	persist: () => void;
	navigate: (id?: string) => void;
	privacyNote: () => string;
	/** Keeps the open step in the address so a reload returns to it. */
	address: (step: StepId) => void;
	/** Back to the map, which then shows what this lesson has added. */
	arrive: () => void;
}
interface Place {
	lesson: string;
	step: StepId;
	piece: number;
	round: number;
	task: number;
	rounds: (RoundState | null)[];
	text: number;
}
let place: Place = freshPlace("");
/** Drops cached workshop rounds and step position on a full reset. */
export function forgetPlace(): void {
	place = freshPlace("");
}
function freshPlace(lesson: string, step: StepId = "discover"): Place {
	return {
		lesson,
		step,
		piece: 0,
		round: 0,
		task: 0,
		rounds: [null, null, null],
		text: 0,
	};
}
const isStep = (value: string | null): value is StepId =>
	STEPS.some((s) => s.id === value);

const star = (on: boolean, label: string): string =>
	`<svg class="star ${on ? "on" : ""}" viewBox="0 0 24 24" role="img" aria-label="${label}: ${on ? "geschafft" : "noch offen"}"><path d="M12 2.200l2.900 6.200 6.700.8-5 4.600 1.300 6.700L12 17.200l-5.900 3.300 1.300-6.700-5-4.600 6.700-.8Z"/></svg>`;
export const starsHtml = (stars: [boolean, boolean, boolean]): string =>
	`<span class="stars">${star(stars[0], "Werkstatt")}${star(stars[1], "Aufgaben")}${star(stars[2], "Bonus")}</span>`;

const languageLabel = (language?: string) =>
	language === "de" ? "Schreibe auf Deutsch." : "Schreibe auf Englisch.";

const bubble = (who: Who, text: string, mood: Mood = "happy"): string =>
	`<div class="bubble">${portrait(who, mood)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;

/** Scrolls just far enough to show all of an element, never over anything. */
export function keepVisible(element: Element | null): void {
	if (!element) return;
	const below = element.getBoundingClientRect().bottom + 12 - innerHeight;
	if (below > 0)
		scrollBy({ top: below, behavior: calm() ? "instant" : "smooth" });
}

/** Ends a running recording when the lesson, the step or the page changes. */
let listening: AbortController | undefined;
export function stopListening(): void {
	listening?.abort();
	listening = undefined;
	stopVoice();
}

export function renderStudioLesson(
	host: StudioHost,
	lesson: Lesson,
	studio: StudioLesson,
	wanted: string | null,
): void {
	const { main } = host;
	if (place.lesson !== lesson.id || wanted) place = freshPlace(lesson.id);
	if (isStep(wanted)) place.step = wanted;
	const stage = STAGES.find((s) => s.id === lesson.stage);
	main.innerHTML = `<article class="studio" data-stage="${lesson.stage}"><header class="studio-head"><button type="button" class="text-button" id="back">← Karte</button><div class="studio-title"><p class="eyebrow" lang="en">${esc(stage?.title ?? "")}</p><h1 lang="en">${title(lesson.title)}</h1></div><div id="stars"></div></header>
	<nav aria-label="Schritte dieser Lektion"><ol class="stepper">${STEPS.map((s, i) => `<li><button type="button" data-step="${s.id}"><i>${i + 1}</i><span>${s.label}</span></button></li>`).join("")}</ol></nav>
	<section class="step" id="step" tabindex="-1"></section>
	<div id="finished" role="status"></div><div class="step-nav"><button type="button" class="button secondary" id="step-back">← Zurück</button><button type="button" class="button accent" id="step-next">Weiter</button></div></article>
	<p class="small center">Reisefiguren, Dialoge und Beispielwerte sind erfunden.</p><details class="lesson-more"><summary>Lernziel und Quellen</summary><p>${rich(lesson.skill)}</p><p>${lesson.speaking ? "Sprich zusätzlich mit einem Partner. Die App nimmt nichts auf und bewertet weder Aussprache noch Flüssigkeit." : "Die App bewertet eigene Texte nicht. Vergleiche sie mit dem Muster oder zeig sie jemandem."}</p><ul class="source-list">${lesson.sourceIds
		.map((id) => SOURCES.find((s) => s.id === id))
		.map((s) =>
			s
				? `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`
				: "",
		)
		.join("")}</ul></details>`;
	const app = new LessonApp(host, lesson, studio);
	for (const button of main.querySelectorAll<HTMLElement>("[data-step]"))
		button.addEventListener("click", () => {
			if (isStep(button.dataset.step ?? null))
				app.open(button.dataset.step as StepId);
		});
	main.querySelector("#step-next")?.addEventListener("click", () => app.go(1));
	main.querySelector("#step-back")?.addEventListener("click", () => app.go(-1));
	app.show();
}

class LessonApp {
	private readonly root: HTMLElement;
	constructor(
		private readonly host: StudioHost,
		private readonly lesson: Lesson,
		private readonly studio: StudioLesson,
	) {
		this.root = host.main.querySelector("#step") as HTMLElement;
	}
	private get progress(): Progress {
		return this.host.progress();
	}
	private find<T extends Element = HTMLElement>(selector: string): T | null {
		return this.host.main.querySelector<T>(selector);
	}

	/* ---------- moving between steps ---------- */
	open(step: StepId): void {
		if (step === place.step) this.turn(0);
		place.step = step;
		this.show(true);
	}
	/** Pages inside the current step, and the page that is open. */
	private pages(): [number, number] {
		if (place.step === "understand") return [place.piece, 4];
		if (place.step === "workshop") return [place.round, 3];
		if (place.step === "practice")
			return [place.task, practiceTasks(this.lesson).length];
		if (place.step === "show") return [place.text, 2];
		return [0, 1];
	}
	private turn(page: number): void {
		if (place.step === "understand") place.piece = page;
		if (place.step === "workshop") place.round = page;
		if (place.step === "practice") place.task = page;
		if (place.step === "show") place.text = page;
	}
	go(direction: 1 | -1): void {
		const [page, count] = this.pages();
		const index = STEPS.findIndex((s) => s.id === place.step);
		if (direction === 1 && place.step === "practice" && page === 3) {
			this.open("show");
			return;
		}
		if (page + direction >= 0 && page + direction < count) {
			this.turn(page + direction);
			this.show(true);
			return;
		}
		const step = STEPS[index + direction];
		if (!step) {
			// The way on always leads across the map, where the album has grown.
			this.host.arrive();
			return;
		}
		place.step = step.id;
		this.turn(direction > 0 ? 0 : this.pages()[1] - 1);
		this.show(true);
	}
	show(moved = false): void {
		const { step } = place;
		stopListening();
		this.root.dataset.step = step;
		if (step === "discover") this.discover();
		else if (step === "understand") this.understand();
		else if (step === "workshop") this.workshop();
		else if (step === "practice") this.practice();
		else this.present();
		if (step === "understand") {
			this.root.insertAdjacentHTML(
				"beforeend",
				`<details class="story"><summary>Alles noch einmal lesen</summary>${this.lesson.paragraphs.map((p) => `<p>${rich(p)}</p>`).join("")}${readingIllustration(this.lesson.id)}<p>${rich(this.lesson.takeaway)}</p></details>${this.material()}`,
			);
		}
		bindExplorer(this.root);
		this.frame();
		this.host.address(step);
		if (moved) {
			replay(this.root, "enter");
			this.root.focus({ preventScroll: true });
			const top = this.find(".studio")?.getBoundingClientRect().top ?? 0;
			if (Math.abs(top) > 8)
				scrollBy({ top: top - 4, behavior: calm() ? "instant" : "smooth" });
		}
	}
	/** Everything around the step: stars, tabs and the two buttons. */
	private frame(): void {
		const index = STEPS.findIndex((s) => s.id === place.step);
		const [page, count] = this.pages();
		const { progress, lesson } = this;
		const finished: Partial<Record<StepId, boolean>> = {
			workshop: goalsReached(progress, lesson.id) === 3,
			practice: tasksSolved(progress, lesson),
			show: ([1, 2] as const).some((slot) =>
				progress.writingDone.includes(writingKey(lesson.id, slot)),
			),
		};
		for (const button of this.host.main.querySelectorAll<HTMLElement>(
			"button[data-step]",
		)) {
			const id = button.dataset.step as StepId;
			if (id === place.step) button.setAttribute("aria-current", "step");
			else button.removeAttribute("aria-current");
			button.classList.toggle("finished", finished[id] === true);
		}
		const finishedNote = this.find("#finished");
		if (finishedNote)
			finishedNote.textContent = isComplete(progress, lesson.id)
				? "Lektion geschafft! Deine Postkarte ist im Album."
				: "";
		const stars = this.find("#stars");
		if (stars) stars.innerHTML = starsHtml(starsOf(progress, lesson));
		const next = this.find("#step-next");
		if (next) {
			const toBonus =
				place.step === "practice" &&
				page + 1 < count &&
				!isBonus(lesson, page) &&
				isBonus(lesson, page + 1);
			next.textContent = toBonus
				? "Weiter zu Zeigen →"
				: page + 1 < count
					? "Weiter →"
					: STEPS[index + 1]
						? `Weiter: ${STEPS[index + 1].label} →`
						: isComplete(progress, lesson.id)
							? "Weiterreisen →"
							: "Zur Karte →";
		}
		const back = this.find("#step-back");
		if (next && place.step === "show" && page === 0)
			next.textContent = "Extra (freiwillig) →";
		if (back) back.hidden = index === 0;
	}
	private say(text: string, tone: Tone = "plain"): void {
		const line = this.root.querySelector<HTMLElement>("#say");
		if (!line) return;
		line.className = `say-line ${tone}`;
		line.innerHTML = `${portrait(this.guide, tone === "hint" ? "think" : "happy")}<p>${rich(text)}</p>`;
		// The line stands below the cards and never floats over them.
		keepVisible(line);
		replay(line, "speak");
	}
	/** Ivy and Max take turns from stop to stop. */
	private get guide(): Who {
		const at = STAGES.findIndex((s) => s.id === this.lesson.stage);
		return at % 2 ? "max" : "ivy";
	}
	/** A star or goal was earned: a short burst of confetti. */
	private burst(from: Element | null): void {
		if (!from || calm()) return;
		const box = from.getBoundingClientRect();
		const layer = document.createElement("div");
		layer.className = "burst";
		layer.setAttribute("aria-hidden", "true");
		layer.style.left = `${box.left + box.width / 2}px`;
		layer.style.top = `${box.top + box.height / 2}px`;
		layer.innerHTML = Array.from({ length: 18 }, (_, i) => {
			const angle = (i / 18) * Math.PI * 2;
			const reach = 60 + ((i * 37) % 60);
			return `<i style="--x:${Math.round(Math.cos(angle) * reach)}px;--y:${Math.round(Math.sin(angle) * reach - 30)}px;--turn:${(i * 67) % 360}deg;--c:${i % 5}"></i>`;
		}).join("");
		document.body.append(layer);
		setTimeout(() => layer.remove(), 1100);
	}
	private dots(current: number, done: boolean[], label: string): string {
		return `<ol class="dots" aria-label="${label}">${done.map((d, i) => `<li><button type="button" data-page="${i}" class="${d ? "on" : ""}" ${i === current ? 'aria-current="true"' : ""} aria-label="${label} ${i + 1}${d ? ", geschafft" : ""}">${d ? "★" : i + 1}</button></li>`).join("")}</ol>`;
	}
	private bindDots(): void {
		for (const dot of this.root.querySelectorAll<HTMLElement>("[data-page]"))
			dot.addEventListener("click", () => {
				this.turn(Number(dot.dataset.page));
				this.show(true);
			});
	}

	/* ---------- 1 Entdecken ---------- */
	private discover() {
		const { studio, lesson } = this;
		this.root.innerHTML = `<div class="split">${bubble(this.guide, studio.find.prompt)}<div class="frame">${pictureHtml(studio, -1, true)}</div><div class="do"><div class="choices">${studio.frames.map((f, i) => `<button type="button" class="word" data-try="${i}" aria-pressed="false" lang="en">${esc(f.term)}</button>`).join("")}</div><div id="caption" role="status"></div></div></div>${explorer(lesson.id)}`;
		bindPicture(this.root, studio);
	}
	private understand(): void {
		const { studio, lesson } = this;
		const dots = this.dots(
			place.piece,
			[false, false, false, false],
			"Abschnitt",
		);
		const piece = studio.frames[place.piece];
		if (!piece) {
			this.root.innerHTML = `${dots}<div class="memo"><div class="memo-card"><h2>Merksatz</h2><p>${rich(lesson.takeaway)}</p>${portrait(this.guide)}</div></div>`;
			this.bindDots();
			return;
		}
		if (lesson.listening && place.piece === 0) {
			this.root.innerHTML = `${dots}<h2>${esc(piece.label)}</h2><p class="lead">${rich(piece.text)}</p><div class="ears"><div class="center">${portrait(this.guide)}</div><span class="bars" aria-hidden="true">${Array.from({ length: 13 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</span></div><div class="self-actions center"><button type="button" class="button accent" id="listen">▶ Anhören</button><button type="button" class="button secondary" id="stop-listen">Stoppen</button></div><p class="small center" id="voice-status" role="status"></p><details id="transcript"><summary>Text zum Mitlesen oder Vorlesen</summary><p class="material" lang="${lesson.materialLanguage}">${esc(lesson.material)}</p></details><label class="toggle"><input type="checkbox" id="partner-listened">Jemand hat mir den Text vorgelesen.</label><p class="small" id="listened-status" role="status"></p>`;
			this.bindDots();
			this.bindListening();
			return;
		}
		this.root.innerHTML = `${dots}<h2>${esc(piece.label)}</h2><div class="split"><div class="frame">${pictureHtml(studio, place.piece)}</div><div class="do"><p class="lead">${rich(piece.text)}</p><p lang="en"><b>${esc(piece.term)}</b>${hear(piece.term)}</p></div></div>`;
		this.bindDots();
	}
	/** Repaints what is saved, also after another tab has changed it. */
	showListened(): void {
		const box = this.root.querySelector<HTMLInputElement>("#partner-listened");
		const line = this.root.querySelector("#listened-status");
		if (!box || !line) return;
		const evidence = this.progress.listening[this.lesson.id];
		box.checked = evidence?.partner === true;
		const modes = [
			evidence?.synthetic ? "Computerstimme" : "",
			evidence?.partner ? "vorgelesen" : "",
		].filter(Boolean);
		line.textContent = modes.length
			? `Zugehört ✓ (${modes.join(", ")})`
			: "Noch nicht zugehört.";
	}
	private bindListening(): void {
		const { lesson, root } = this;
		const status = root.querySelector<HTMLElement>("#voice-status");
		const ears = root.querySelector(".ears");
		if (!status) return;
		this.showListened();
		this.frame();
		const tell = (text: string, playing = false) => {
			status.textContent = text;
			ears?.classList.toggle("playing", playing);
		};
		root.querySelector("#listen")?.addEventListener("click", async () => {
			stopListening();
			if (
				!("speechSynthesis" in window) ||
				!("SpeechSynthesisUtterance" in window)
			) {
				tell("Hier gibt es keine Computerstimme. Lass dir den Text vorlesen.");
				return;
			}
			const request = new AbortController();
			listening = request;
			tell("Die Stimme wird geladen …");
			const voice = await waitForLocalEnglishVoice(
				window.speechSynthesis,
				request.signal,
				1500,
				lesson.listeningAccent,
			);
			if (request.signal.aborted) return;
			if (!voice) {
				tell(
					"Auf diesem Gerät ist keine englische Stimme installiert. Lass dir den Text vorlesen.",
				);
				return;
			}
			const transcript = root.querySelector<HTMLDetailsElement>("#transcript");
			if (transcript) transcript.open = false;
			tell("Hör gut zu …", true);
			readLocalScript(
				window.speechSynthesis,
				(text) => new SpeechSynthesisUtterance(text),
				lesson.material,
				voice,
				request.signal,
				{
					complete: () => {
						markSyntheticListening(this.progress, lesson.id);
						this.host.persist();
						this.showListened();
						this.frame();
						tell("Fertig! Echte Stimmen übst du zusätzlich.");
					},
					failed: () =>
						tell(
							"Die Stimme wurde unterbrochen. Starte noch einmal oder lass dir den Text vorlesen.",
						),
				},
			);
		});
		root.querySelector("#stop-listen")?.addEventListener("click", () => {
			stopListening();
			tell("Gestoppt. Zum Zählen brauchst du den ganzen Text.");
		});
		root
			.querySelector<HTMLInputElement>("#partner-listened")
			?.addEventListener("change", (event) => {
				stopListening();
				tell("");
				setPartnerListening(
					this.progress,
					lesson.id,
					(event.target as HTMLInputElement).checked,
				);
				this.host.persist();
				this.showListened();
				this.frame();
			});
	}

	/* ---------- 3 Werkstatt ---------- */
	private material(): string {
		const l = this.lesson;
		return `<details class="story"><summary>${l.listening ? "Hörtext nachlesen" : "Übungstext lesen"}</summary><p class="small">${esc(l.materialLabel)}</p><p lang="${l.materialLanguage}" class="material">${esc(l.material)}</p></details>`;
	}
	private workshop() {
		const { lesson, studio } = this;
		const n = place.round;
		const done = [1, 2, 3].map((g) => goalReached(this.progress, lesson.id, g));
		const lead = [
			"Ziehe die Kärtchen oder tippe erst ein Kärtchen und dann sein Ziel an.",
			rich(studio.mark.prompt),
			"Wie antwortest du im erfundenen Gespräch?",
		][n];
		this.root.innerHTML = `${this.dots(n, done, "Ziel")}<h2>${["Paare finden", "Spuren markieren", "Mit Max sprechen"][n]}</h2><p class="lead">${lead}</p><div id="bench" class="bench"></div><div id="say" class="say-line" role="status"></div>${n === 2 && ["picture", "directions"].includes(lesson.kind) ? readingIllustration(lesson.id) : ""}${this.material()}`;
		this.bindDots();
		drawRound(
			{
				body: this.find<HTMLElement>("#bench")!,
				say: (text, tone) => this.say(text, tone),
				changed: (state, reached) => {
					place.rounds[n] = state;
					if (!reached) return;
					if (!done[n]) {
						recordGoal(this.progress, lesson.id, n + 1);
						this.host.persist();
						this.earned();
					}
					this.say(
						n === 2
							? studio.talk.tip
							: n === 1
								? "Alle gesuchten Stellen markiert!"
								: "Alle drei Paare passen!",
						"good",
					);
				},
			},
			studio,
			n,
			place.rounds[n] ?? [],
		);
	}
	/** Repaint dots and stars after a goal or task, and celebrate a star. */
	private earned(): void {
		const before = this.host.main.querySelectorAll("#stars .on").length;
		this.frame();
		const now = this.host.main.querySelectorAll("#stars .on");
		const [page] = this.pages();
		const dot = this.root.querySelector<HTMLElement>(`[data-page="${page}"]`);
		if (dot) {
			dot.classList.add("on");
			dot.textContent = "★";
			const label = dot.getAttribute("aria-label") ?? "";
			if (label && !label.endsWith(", geschafft"))
				dot.setAttribute("aria-label", `${label}, geschafft`);
			replay(dot, "pop");
		}
		this.burst(now.length > before ? now[now.length - 1] : dot);
		if (now.length > before) replay(now[now.length - 1], "pop");
	}

	/* ---------- 4 Üben ---------- */
	/** One row of tasks: quick check, tasks with a tip, then voluntary bonus. */
	private row(): string {
		const { lesson } = this;
		const tasks = practiceTasks(lesson);
		const firstBonus = bonusPages(lesson)[0];

		const items = tasks.map((_, page) => {
			const bonus = isBonus(lesson, page);
			const done = pageSolved(this.progress, lesson, page);
			const label =
				page === 0
					? "Schnellcheck"
					: bonus
						? `Bonus ${page - firstBonus + 1}`
						: `Aufgabe ${page}`;
			const text = done ? "★" : page === 0 ? "?" : String(page);
			const word =
				page === firstBonus
					? '<li class="bonus-word" aria-hidden="true">Bonus</li>'
					: "";
			return `${word}<li><button type="button" data-page="${page}" class="${done ? "on" : ""}" ${page === place.task ? 'aria-current="true"' : ""} aria-label="${label}${done ? ", geschafft" : ""}">${text}</button></li>`;
		});
		return `<ol class="dots" aria-label="Aufgaben">${items.join("")}</ol>`;
	}
	/** Shown below the answer once the required tasks are solved. */
	private rowNote(): void {
		const box = this.root.querySelector<HTMLElement>("#row-note");
		if (
			!box ||
			isBonus(this.lesson, place.task) ||
			!tasksSolved(this.progress, this.lesson)
		)
			return;
		const missing = this.missing();
		box.innerHTML = `<p class="row-note"><b>Aufgaben geschafft!</b> ${missing ? `Für deine Postkarte fehlt noch: ${missing}.` : "Deine Postkarte ist fertig."} Der Bonus ist freiwillig.</p>`;
	}
	private taskBody(task: PracticeTask): string {
		if ("answers" in task)
			return `<form class="typed" id="typed"><input id="short"${langOf(task.answers[0])} aria-label="Deine Antwort" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120"><button type="submit" class="button accent">Prüfen</button></form>`;

		return `<div class="answers">${optionsOf(
			this.lesson.id + task.id,
			task.answer,
			task.wrong,
		)
			.map(
				(o) =>
					`<button type="button" class="answer" data-answer="${esc(o)}"${langOf(o)}>${word(o)}</button>`,
			)
			.join("")}</div>`;
	}
	private practice(): void {
		const { lesson } = this;
		const tasks = practiceTasks(lesson);
		place.task = Math.min(place.task, tasks.length - 1);
		const page = place.task;
		const task = tasks[page];
		const bonus = isBonus(lesson, page);
		this.root.innerHTML = `${this.row()}${bonus ? '<p class="row-note" id="bonus-note"><b>Bonus</b> Freiwillig. Hilfe nach einem Fehlversuch.</p>' : ""}${page === 3 ? '<button type="button" class="text-button" id="bonus-link">Zum freiwilligen Bonus →</button>' : ""}${task.excerpt ? `<p class="excerpt"><span>Aus dem Beispiel</span> <span lang="en">${esc(task.excerpt)}</span></p>` : ""}<h2 class="question">${rich(task.question)}</h2>${!bonus && task.tip ? `<p class="tip"><b>Tipp</b> ${rich(task.tip)}</p>` : ""}${this.taskBody(task)}<div id="say" class="say-line" role="status"></div><div id="row-note" role="status"></div>${this.material()}`;
		this.bindDots();
		this.rowNote();
		this.find<HTMLElement>("#bonus-link")?.addEventListener("click", () => {
			place.task = 4;
			this.show(true);
		});
		const settle = (right: boolean, pressed: Element | null) => {
			if (!right) {
				this.say(
					bonus ? task.tip : "Versuch es noch einmal. " + task.tip,
					"hint",
				);
				replay(pressed, "shake");
				return;
			}
			this.say(
				`Richtig! ${"explanation" in task && task.explanation ? task.explanation : "answers" in task ? (isGerman(task.answers[0]) ? bare(task.answers[0]) : "*" + task.answers[0] + "*") : isGerman(task.answer) ? bare(task.answer) : "*" + task.answer + "*"}`,
				"good",
			);
			if (pageSolved(this.progress, lesson, page)) return;
			recordTask(this.progress, lesson, page);
			this.host.persist();
			this.earned();
			this.rowNote();
		};
		for (const button of this.root.querySelectorAll<HTMLElement>(".answer"))
			button.addEventListener("click", () => {
				const answer = button.dataset.answer ?? "";
				const right = solves(task, answer);
				button.classList.add(right ? "right" : "wrong");
				settle(right, button);
			});
		this.root
			.querySelector<HTMLFormElement>("#typed")
			?.addEventListener("submit", (event) => {
				event.preventDefault();
				const input = this.root.querySelector<HTMLInputElement>("#short");
				if (!input?.value.trim()) {
					this.say("Schreib zuerst deine Antwort in das Feld.", "plain");
					return;
				}
				const right = solves(task, input.value);
				input.setAttribute("aria-invalid", String(!right));
				input.classList.toggle("right", right);
				settle(right, input);
			});
	}
	/* ---------- 5 Zeigen ---------- */
	private bindWriter(slot: Level, suffix: "" | "-2"): void {
		const { lesson } = this;
		const task = lesson.tasks[slot];
		const key = writingKey(lesson.id, slot);
		const language = task.language ?? "en";
		const text = this.root.querySelector<HTMLTextAreaElement>(
			`#draft${suffix}`,
		);
		const compare = this.root.querySelector<HTMLButtonElement>(
			`#compare${suffix}`,
		);
		const status = this.root.querySelector<HTMLElement>(
			`#writing-status${suffix}`,
		);
		const comparison = this.root.querySelector<HTMLElement>(
			`#comparison${suffix}`,
		);
		if (!text || !compare || !status || !comparison) return;
		// Set via DOM property so leading blank lines survive rendering.
		text.value = this.progress.drafts[key] ?? "";
		const changed = () => {
			updateDraft(this.progress, lesson.id, slot, text.value);
			compare.disabled = !canReview(text.value);
			comparison.innerHTML = "";
			status.textContent = "";
			this.host.persist();
			this.frame();
			this.card(false);
		};
		text.addEventListener("input", changed);
		compare.addEventListener("click", () => {
			if (!canReview(text.value)) return;
			const compared = text.value;
			comparison.innerHTML = `<div class="model-answer"><h3>Eine mögliche Lösung</h3><p class="material" lang="${language}">${esc(task.model)}</p><fieldset class="rubric"><legend>Hake ab, was dir gelungen ist.</legend>${task.criteria.map((c) => `<label><input type="checkbox" class="criterion">${rich(c)}</label>`).join("")}</fieldset><button type="button" class="button accent" id="accept${suffix}" disabled>Fertig</button></div>`;
			const boxes = [
				...comparison.querySelectorAll<HTMLInputElement>(".criterion"),
			];
			const accept = comparison.querySelector<HTMLButtonElement>(
				`#accept${suffix}`,
			);
			for (const box of boxes)
				box.addEventListener("change", () => {
					if (accept)
						accept.disabled = !canAccept(
							text.value,
							boxes.map((b) => b.checked),
						);
				});
			accept?.addEventListener("click", () => {
				if (!confirmWriting(this.progress, lesson.id, slot, compared)) return;
				status.textContent = "Verglichen und selbst eingeschätzt ✓";
				accept.disabled = true;
				this.host.persist();
				this.frame();
				this.card(true);
			});
		});
	}
	private present() {
		const { lesson, studio } = this;
		const slot = place.text === 0 ? 1 : 2;
		const suffix = slot === 1 ? "" : "-2";
		const task = lesson.tasks[slot];
		const key = writingKey(lesson.id, slot);
		const done = [1, 2].map((n) =>
			this.progress.writingDone.includes(writingKey(lesson.id, n as Level)),
		);
		this.root.innerHTML = `${this.dots(place.text, done, "Text")}<h2>${slot === 1 ? "Dein Text" : "Extra · freiwillig"}</h2><p class="task-prompt" lang="${task.prompt.match(/^(Write|Choose|Compare|Look|Use|Imagine|Mark|Create|Prepare|Build|Analysing|Describe|Rewrite)/) ? "en" : "de"}">${rich(task.prompt)}</p>
			<div class="split"><div class="frame">${writingMaterial(lesson, slot) || pictureHtml(studio, -1)}</div><div class="do">
			<label for="draft${suffix}">${lesson.speaking ? "Sprich und schreibe." : languageLabel(task.language)}</label><textarea id="draft${suffix}" lang="${task.language ?? "en"}" maxlength="8000" rows="5"></textarea>${this.host.privacyNote()}
			<button type="button" class="button secondary" id="compare${suffix}" ${canReview(this.progress.drafts[key] ?? "") ? "" : "disabled"}>Mit einem Muster vergleichen</button></div></div>
			<div id="comparison${suffix}"></div><p class="done-mark" id="writing-status${suffix}" role="status">${done[place.text] ? "Verglichen und selbst eingeschätzt ✓" : ""}</p>${slot === 1 && lesson.id === "e6-poem" ? "" : this.material()}<div id="card"></div>`;
		this.bindDots();
		this.bindWriter(slot, suffix);
		this.card(false);
	}
	/** The postcard this lesson adds to the album, or what it still needs. */
	private card(fresh: boolean): void {
		const box = this.root.querySelector<HTMLElement>("#card");
		if (!box) return;
		const { lesson, progress, studio } = this;
		if (isComplete(progress, lesson.id)) {
			const [, , bonus] = starsOf(progress, lesson);
			const invite = bonus
				? ""
				: '<div class="other-star"><p>Ein Stern ist noch offen: der Bonus. Das sind zwei schwerere Aufgaben.</p><button type="button" class="button secondary" id="to-bonus">Zum Bonus</button></div>';
			box.innerHTML = `${postcard(lesson, studio)}${invite}`;
			if (fresh) {
				replay(box.firstElementChild, "print");
				this.burst(box);
			}
			box.querySelector("#to-bonus")?.addEventListener("click", () => {
				const pages = bonusPages(lesson);
				place.step = "practice";
				place.task =
					pages.find((page) => !pageSolved(this.progress, lesson, page)) ??
					pages[0];
				this.show(true);
			});
			return;
		}
		box.innerHTML = `<p class="missing">Für deine Postkarte fehlt noch: ${this.missing()}.</p>`;
	}
	/** What the postcard still waits for; empty once the lesson is finished. */
	private missing(): string {
		const { lesson, progress } = this;
		if (isComplete(progress, lesson.id)) return "";
		const goals = 3 - goalsReached(progress, lesson.id);
		const tasks = tasksSolved(progress, lesson)
			? 0
			: requiredPages(lesson).filter(
					(page) => !pageSolved(progress, lesson, page),
				).length;
		const heard = progress.listening[lesson.id];
		const items = [
			goals
				? `${goals} ${goals === 1 ? "Ziel" : "Ziele"} in der Werkstatt`
				: "",
			tasks ? `${tasks} ${tasks === 1 ? "Aufgabe" : "Aufgaben"} beim Üben` : "",
			lesson.listening && !heard?.synthetic && !heard?.partner
				? "einmal zuhören bei „Verstehen“"
				: "",
		].filter(Boolean);
		if (items.length <= 2) return items.join(" und ");
		return `${items.slice(0, -1).join(", ")} und ${items[items.length - 1]}`;
	}
}
