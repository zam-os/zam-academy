// The step-by-step lesson: Entdecken, Verstehen, Werkstatt, Üben, Zeigen.
// One step is on screen at a time and each can be opened freely.
import { heading, SOURCES, STAGES } from "../curriculum";
import { calm, replay } from "../motion";
import { canAccept, canReview, esc } from "../practice";
import {
	confirmWriting,
	isComplete,
	isWritten,
	type Progress,
	recordGoal,
	recordTask,
	updateDraft,
	writingKey,
} from "../storage/progress";
import type { Lesson, Level as TextNumber } from "../model/types";
import { library, bindLibrary, table } from "./library";
import {
	laidOut,
	optionsOf,
	type RoundState,
	solves,
	startRound,
} from "./engine";

import { type Mood, NAMES, portrait, type Who } from "./people";
import { print } from "./prints";
import { narrow, plain, praise, rich } from "./rich";
import { pictureHtml, setLook } from "./scenes/picture";
import {
	bonusSolved,
	goalReached,
	goalsReached,
	isBonus,
	rowMarks,
	starsOf,
	taskRow,
	taskSolved,
	tasksOpen,
	tasksSolved,
} from "./stars";
import {
	type Explore,
	type OrderTask,
	type PracticeTask,
	STEPS,
	type StepId,
	type StudioLesson,
} from "./types";
import { bindTarget, drawRound, targetHtml, type Tone } from "./workshop";

export interface StudioHost {
	main: HTMLElement;
	progress: () => Progress;
	persist: () => void;
	navigate: (id?: string) => void;
	privacyNote: () => string;
	/** Keeps the open step in the address so a reload returns to it. */
	address: (step: StepId) => void;
	/** Back to the camp, which then shows the print of this lesson. */
	arrive: () => void;
}
/** Answers a try; `hint` stands in for the usual help. */
type Settle = (right: boolean, pressed: Element | null, hint?: string) => void;
interface Place {
	lesson: string;
	step: StepId;
	piece: number;
	round: number;
	task: number;
	/** Page 2 of the last step is the second text. */
	text: number;
	rounds: (RoundState | null)[];
}
let place: Place = freshPlace("");
function freshPlace(lesson: string, step: StepId = "discover"): Place {
	return {
		lesson,
		step,
		piece: 0,
		round: 0,
		task: 0,
		text: 0,
		rounds: [null, null, null],
	};
}
const isStep = (value: string | null): value is StepId =>
	STEPS.some((s) => s.id === value);

const star = (on: boolean, label: string): string =>
	`<svg class="star ${on ? "on" : ""}" viewBox="0 0 24 24" role="img" aria-label="${label}: ${on ? "geschafft" : "noch offen"}"><path d="M12 2.2l2.9 6.2 6.7.8-5 4.6 1.3 6.7L12 17.2l-5.9 3.3 1.3-6.7-5-4.6 6.7-.8Z"/></svg>`;
export const starsHtml = (stars: [boolean, boolean, boolean]): string =>
	`<span class="stars">${star(stars[0], "Werkstatt")}${star(stars[1], "Aufgaben")}${star(stars[2], "Bonus")}</span>`;

const bubble = (who: Who, text: string, mood: Mood = "happy"): string =>
	`<div class="bubble">${portrait(who, mood)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;

/** Scrolls just far enough to show all of an element, never over anything. */
export function keepVisible(element: Element | null): void {
	if (!element) return;
	const below = element.getBoundingClientRect().bottom + 12 - innerHeight;
	if (below > 0)
		scrollBy({ top: below, behavior: calm() ? "instant" : "smooth" });
}

export function renderStudioLesson(
	host: StudioHost,
	lesson: Lesson,
	studio: StudioLesson,
	wanted: string | null,
): void {
	const { main } = host;
	place = freshPlace(lesson.id);
	if (isStep(wanted)) place.step = wanted;
	main.innerHTML = `<article class="studio" data-stage="${lesson.lb}"><header class="studio-head"><button type="button" class="text-button" id="back">← Camp</button><div class="studio-title"><p class="eyebrow">${esc(STAGES.find((s) => s.lb === lesson.lb)?.shortTitle ?? "")}</p><h1>${rich(heading(lesson))}</h1></div><div id="stars"></div></header>
	<nav aria-label="Schritte dieser Lektion"><ol class="stepper">${STEPS.map((s, i) => `<li><button type="button" data-step="${s.id}"><i>${i + 1}</i><span>${s.label}</span></button></li>`).join("")}</ol></nav>
	<section class="step" id="step" tabindex="-1"></section>
	<div class="step-nav"><button type="button" class="button secondary" id="step-back">← Zurück</button><button type="button" class="button accent" id="step-next">Weiter</button></div></article>
	<details class="lesson-more"><summary>Quellen und Hinweise</summary><p>Die Bilder sind vereinfachte Zeichnungen, nicht maßstabsgetreu und keine Fotos. Romy und Malik sind erfunden. Versuchsreihen und Dialoge sind Beispiele. Echte Versuche und Beobachtungen gehören in den Unterricht und nach draußen. Die App bewertet eigene Texte nicht. Vergleiche sie mit dem Muster oder zeig sie jemandem.</p><ul class="source-list">${lesson.sourceIds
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
		if (place.step === "understand")
			return [place.piece, this.studio.pieces.length + 1];
		if (place.step === "workshop") return [place.round, 3];
		if (place.step === "practice")
			return [place.task, taskRow(this.lesson).length];
		// From either text the way leads on; nobody has to pass the second one.
		if (place.step === "show") return [place.text, place.text + 1];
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
		if (page + direction >= 0 && page + direction < count) {
			this.turn(page + direction);
			this.show(true);
			return;
		}
		const step = STEPS[index + direction];
		if (!step) {
			// The next lesson always starts from the camp with its new print.
			this.host.arrive();
			return;
		}
		place.step = step.id;
		this.turn(direction > 0 ? 0 : this.pages()[1] - 1);
		this.show(true);
	}
	show(moved = false): void {
		const { step } = place;
		this.root.dataset.step = step;
		if (step === "discover") this.discover();
		else if (step === "understand") this.understand();
		else if (step === "workshop") this.workshop();
		else if (step === "practice") this.practice();
		else this.present();
		if (step === "understand" || step === "discover") {
			this.root.insertAdjacentHTML(
				"beforeend",
				library(this.lesson, step === "understand"),
			);
			bindLibrary(this.root, this.lesson);
		}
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
			show:
				isWritten(progress, lesson.id, 1) || isWritten(progress, lesson.id, 2),
		};
		for (const button of this.host.main.querySelectorAll<HTMLElement>(
			"[data-step]",
		)) {
			const id = button.dataset.step as StepId;
			if (id === place.step) button.setAttribute("aria-current", "step");
			else button.removeAttribute("aria-current");
			button.classList.toggle("finished", finished[id] === true);
		}
		const stars = this.find("#stars");
		if (stars) stars.innerHTML = starsHtml(starsOf(progress, lesson));
		const next = this.find("#step-next");
		if (next)
			next.textContent =
				page + 1 < count
					? place.step === "practice" &&
						!isBonus(lesson, page) &&
						isBonus(lesson, page + 1)
						? "Zum Bonus →"
						: "Weiter →"
					: STEPS[index + 1]
						? `Weiter: ${STEPS[index + 1].label} →`
						: isComplete(progress, lesson.id)
							? "Bild an die Leine →"
							: "Zurück zum Camp →";
		const back = this.find("#step-back");
		if (back) back.hidden = index === 0;
	}
	private say(text: string, tone: Tone = "plain"): void {
		const line = this.root.querySelector<HTMLElement>("#say");
		if (!line) return;
		line.className = `say-line ${tone}`;
		line.innerHTML = `${portrait(this.guide, tone === "hint" ? "think" : "happy")}<p>${rich(text)}</p>`;
		if (line.getBoundingClientRect().top < 0)
			line.scrollIntoView({
				block: "start",
				behavior: calm() ? "instant" : "smooth",
			});
		keepVisible(line);
		replay(line, "speak");
	}
	/** The two companions take turns from place to place. */
	private get guide(): Who {
		return this.lesson.lb % 2 ? "romy" : "malik";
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
	private discover(): void {
		this.explore(
			this.studio.explore,
			bubble(this.guide, this.studio.hook),
			`<div id="found" class="found" role="status"></div>`,
		);
	}
	private reveal(): void {
		const box = this.root.querySelector<HTMLElement>("#found");
		if (!box || box.innerHTML) return;
		box.innerHTML = `<p>${rich(this.studio.found)}</p>`;
		keepVisible(box);
		replay(box, "enter");
	}
	private picture(look: string, inside = ""): string {
		return pictureHtml(this.studio.picture, look, inside);
	}
	/**
	 * Set the picture and its caption, and count what was tried. The picture
	 * itself answers a tap; the buttons beside it do the same by key.
	 */
	private explore(way: Explore, head: string, found: string): void {
		const stage = (look: string, controls: string, inside = "") => {
			this.root.innerHTML = `<div class="split">${head}<div class="frame">${this.picture(look, inside)}</div><div class="do">${controls}${found}</div></div>`;
		};
		const line = '<p class="caption" id="caption" role="status"></p>';
		const turn = (look: string, caption: string) => {
			setLook(this.root.querySelector(".scene"), look);
			const box = this.root.querySelector<HTMLElement>("#caption");
			if (!box || box.textContent === plain(caption)) return;
			box.innerHTML = rich(caption);
			keepVisible(box);
			replay(box, "enter");
		};
		stage(
			"0",
			`<div class="choices tries">${way.options.map((o, i) => `<button type="button" class="word" data-try="${i}" aria-pressed="false">${rich(o.text)}</button>`).join("")}</div>${line}`,
			way.options
				.map(({ at, text }, i) =>
					targetHtml(
						{
							id: String(i),
							x: at[0],
							y: at[1],
							r: at[2],
							w: at[3],
							label: text,
						},
						false,
						"data-spot",
					),
				)
				.join(""),
		);
		const buttons = [...this.root.querySelectorAll<HTMLElement>("[data-try]")];
		const tried = new Set<number>();
		const pick = (i: number) => {
			buttons.forEach(
				(b, k) => void b.setAttribute("aria-pressed", String(k === i)),
			);
			buttons[i].classList.add("tried");
			turn(String(i + 1), way.options[i].say);
			tried.add(i);
			if (tried.size === buttons.length) this.reveal();
		};
		buttons.forEach(
			(button, i) => void button.addEventListener("click", () => pick(i)),
		);
		for (const spot of this.root.querySelectorAll<SVGElement>("[data-spot]"))
			bindTarget(spot, () => {
				spot.classList.replace("waiting", "found");
				pick(Number(spot.dataset.spot));
			});
	}

	/* ---------- 2 Verstehen ---------- */
	private understand(): void {
		const { studio, lesson } = this;
		const dots = this.dots(
			place.piece,
			Array.from({ length: studio.pieces.length + 1 }, () => false),
			"Abschnitt",
		);
		const piece = studio.pieces[place.piece];
		if (!piece) {
			this.root.innerHTML = `${dots}<div class="memo"><div class="memo-card"><h2>Merkkarte</h2><p>${rich(lesson.takeaway)}</p>${portrait(this.guide)}</div></div>`;
			this.bindDots();
			return;
		}
		const drawing = pictureHtml(
			piece.picture ?? studio.picture,
			piece.look ?? (piece.picture ? "0" : studio.finalLook),
		);
		this.root.innerHTML = `${dots}<h2>${rich(piece.title)}</h2><div class="split"><div class="frame">${drawing}</div><div class="do"><p class="lead">${rich(piece.text)}</p></div></div>`;
		this.bindDots();
	}

	/* ---------- 3 Werkstatt ---------- */
	private material(): string {
		return `<details class="story"><summary>Alles noch einmal lesen</summary><p><b>${rich(this.lesson.intro)}</b></p>${this.lesson.paragraphs.map((p) => `<p>${rich(p)}</p>`).join("")}</details>`;
	}
	private workshop(): void {
		const { lesson, studio } = this;
		const round = studio.rounds[place.round];
		const done = [1, 2, 3].map((g) => goalReached(this.progress, lesson.id, g));
		this.root.innerHTML = `${this.dots(place.round, done, "Ziel")}<h2>${narrow(round.title)}</h2><p class="lead">${rich(round.prompt)}${round.kind === "place" ? " Karte wählen, dann Ziel." : ""}</p><div id="say" class="say-line" role="status"></div><div id="bench" class="bench"></div>${round.kind === "place" ? table(lesson) : ""}`;
		this.bindDots();
		const body = this.root.querySelector<HTMLElement>("#bench");
		if (!body) return;
		const number = place.round;
		drawRound(
			{
				body,
				picture: studio.picture,
				say: (text, tone) => this.say(text, tone),
				changed: (state, reached) => {
					place.rounds[number] = state;
					if (!reached) return;
					const fresh = !goalReached(this.progress, lesson.id, number + 1);
					if (fresh) {
						recordGoal(this.progress, lesson.id, number + 1);
						this.host.persist();
						this.earned();
					}
					this.say(
						isComplete(this.progress, lesson.id)
							? round.done + " Lektion geschafft!"
							: round.done,
						"good",
					);
				},
			},
			round,
			place.rounds[number] ?? startRound(round),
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
			replay(dot, "pop");
		}
		this.burst(now.length > before ? now[now.length - 1] : dot);
		if (now.length > before) replay(now[now.length - 1], "pop");
	}

	/* ---------- 4 Üben ---------- */
	/** The quick check, tasks 1 to 3 and, set apart, the bonus tasks 4 and 5. */
	private row(): string {
		const { lesson } = this;
		const dots = rowMarks(this.progress, lesson).map((done, page) => {
			const bonus = isBonus(lesson, page);
			const name = page
				? `${bonus ? "Bonus, " : ""}Aufgabe ${page}`
				: "Schnellcheck";
			const word =
				bonus && !isBonus(lesson, page - 1)
					? '<li class="bonus-word">Bonus</li>'
					: "";
			return `${word}<li><button type="button" data-page="${page}" class="${done ? "on" : ""}" ${page === place.task ? 'aria-current="true"' : ""} aria-label="${name}${done ? ", geschafft" : ""}">${done ? "★" : page || "?"}</button></li>`;
		});
		return `<ol class="dots" aria-label="Aufgaben">${dots.join("")}</ol>`;
	}
	private drawRow(): void {
		const box = this.root.querySelector<HTMLElement>("#row");
		if (!box) return;
		box.innerHTML = this.row();
		this.bindDots();
	}
	/** Says below the answer that the tasks are done and the bonus is extra. */
	private rowNote(): void {
		const box = this.root.querySelector<HTMLElement>("#row-note");
		const { lesson, progress } = this;
		if (!box || isBonus(lesson, place.task) || !tasksSolved(progress, lesson))
			return;
		const missing = this.missing();
		box.innerHTML = `<p class="row-note"><b>Aufgaben geschafft!</b> ${missing ? `Noch offen: ${missing}.` : "Bild verdient!"} Bonus freiwillig.</p>`;
	}
	private taskBody(task: PracticeTask): string {
		const check =
			'<div class="center"><button type="button" class="button secondary" id="check">Prüfen</button></div>';
		if (task.kind === "choice")
			return `<div class="answers">${optionsOf(
				this.lesson.id + task.id,
				task.answer,
				task.wrong,
			)
				.map(
					(o) =>
						`<button type="button" class="answer" data-answer="${esc(o)}">${rich(o)}</button>`,
				)
				.join("")}</div>`;
		return `<div class="sheet text pick in-order">${laidOut(task)
			.map(
				(part) =>
					`<button type="button" class="segment" data-segment="${part}" aria-pressed="false"><b class="rank"></b>${rich(task.parts[part])}</button>`,
			)
			.join("")}</div>${check}`;
	}
	private practice(): void {
		const { lesson } = this;
		const page = place.task;
		const task = taskRow(lesson)[page];
		const bonus = isBonus(lesson, page);
		const given = task.question.split("\n");
		const asked = given.pop() ?? "";
		this.root.innerHTML = `<div id="row"></div>${bonus ? '<p class="row-note" id="bonus-note"><b>Bonus</b> Schwerer und ohne Tipp. Deine Lektion zählt auch ohne ihn.</p>' : ""}${given.length ? `<p class="given">${given.map((line) => `<span>${rich(line)}</span>`).join("")}</p>` : ""}<h2 class="question">${narrow(asked)}</h2>${bonus ? "" : `<p class="tip"><b>Tipp</b> ${rich(task.tip)}</p>`}${this.taskBody(task)}<div id="say" class="say-line" role="status"></div><div id="row-note" role="status"></div>${bonus ? "" : this.material()}`;
		this.drawRow();
		this.rowNote();
		const settle: Settle = (right, pressed, hint) => {
			if (!right) {
				const help = bonus
					? task.tip
					: "Schau auf den Tipp und versuch es noch einmal.";
				this.say(hint || `Noch nicht. ${help}`, "hint");
				replay(pressed, "shake");
				return;
			}
			this.say(praise(task.explain), "good");
			if (taskSolved(this.progress, lesson, page)) return;
			recordTask(this.progress, lesson.id, bonus ? "bonus" : "1", task.id);
			this.host.persist();
			this.drawRow();
			this.rowNote();
			keepVisible(this.root.querySelector("#row-note p"));
			this.earned();
		};
		for (const button of this.root.querySelectorAll<HTMLElement>(".answer"))
			button.addEventListener("click", () => {
				if (task.kind !== "choice") return;
				const answer = button.dataset.answer ?? "";
				const right = solves(task, answer);
				button.classList.add(right ? "right" : "wrong");
				settle(right, button, task.hints?.[task.wrong.indexOf(answer)]);
			});
		if (task.kind === "order") this.bindSegments(task, settle);
	}
	/** Tap all parts in order. Tap a selected part again to undo it. */
	private bindSegments(task: OrderTask, settle: Settle): void {
		const segments = [...this.root.querySelectorAll<HTMLElement>(".segment")];
		const at = (segment: HTMLElement) => Number(segment.dataset.segment);
		/** What is tapped, in the order of the taps. */
		let tapped: number[] = [];
		for (const segment of segments)
			segment.addEventListener("click", () => {
				const part = at(segment);
				tapped = tapped.includes(part)
					? tapped.filter((other) => other !== part)
					: [...tapped, part];
				for (const other of segments) {
					const rank = tapped.indexOf(at(other)) + 1;
					other.setAttribute("aria-pressed", String(rank > 0));
					other.classList.remove("marked");
					const number = other.querySelector(".rank");
					if (number) number.textContent = rank ? `${rank}. ` : "";
				}
			});
		this.root.querySelector("#check")?.addEventListener("click", () => {
			const right = solves(task, tapped);
			if (right)
				for (const segment of segments)
					segment.classList.toggle("marked", tapped.includes(at(segment)));
			settle(right, this.root.querySelector(".sheet"));
		});
	}

	/* ---------- 5 Zeigen ---------- */
	/** Text 1 belongs to the lesson, text 2 is voluntary and earns no star. */
	private drawTexts(): void {
		const box = this.root.querySelector<HTMLElement>("#row");
		if (!box) return;

		const names = ["Text 1", "Extra, Text 2"];

		const dots = names.map((name, page) => {
			const done = isWritten(this.progress, this.lesson.id, page ? 2 : 1);
			return `<li><button type="button" data-page="${page}" class="${done ? "on" : ""}" ${page === place.text ? 'aria-current="true"' : ""} aria-label="${name}${done ? ", geschafft" : ""}">${done ? "★" : page === 2 ? "✎" : page + 1}</button></li>`;
		});
		dots.splice(1, 0, '<li class="bonus-word">Extra</li>');
		box.innerHTML = `<ol class="dots" aria-label="Texte">${dots.join("")}</ol>`;
		this.bindDots();
	}
	private present(): void {
		const { lesson, studio } = this;
		const number: TextNumber = place.text ? 2 : 1;
		const task = lesson.tasks[number];
		const key = writingKey(lesson.id, number);
		const draft = this.progress.drafts[key] ?? "";
		const job = studio.jobs[number - 1];
		this.root.innerHTML = `<div id="row"></div>${number === 2 ? '<p class="row-note" id="bonus-note"><b>Extra</b> Freiwilliger Schreibauftrag.</p>' : ""}<h2 class="job">${rich(job)}</h2><details class="full-task"><summary>Leitfragen</summary><ul>${task.hints.map((hint) => `<li>${esc(hint)}</li>`).join("")}</ul></details><div class="split"><div class="frame">${this.picture(studio.finalLook)}</div><div class="do">
		<label class="answer-label" for="draft">Dein Text</label><textarea id="draft" data-key="${key}" maxlength="8000" rows="5"></textarea>${this.host.privacyNote()}
		<div class="self-actions"><button type="button" class="button secondary" id="compare" ${canReview(draft) ? "" : "disabled"}>Mit einem Muster vergleichen</button></div></div></div>${this.material()}<div id="comparison"></div><p class="done-mark" id="writing-status" role="status">${this.progress.writingDone.includes(key) ? "Verglichen und selbst eingeschätzt ✓" : ""}</p><div id="card"></div>`;
		this.drawTexts();
		const text = this.root.querySelector<HTMLTextAreaElement>("#draft");
		const compare = this.root.querySelector<HTMLButtonElement>("#compare");
		const status = this.root.querySelector<HTMLElement>("#writing-status");
		const comparison = this.root.querySelector<HTMLElement>("#comparison");
		if (!text || !compare || !status || !comparison) return;
		text.value = draft;
		const changed = () => {
			updateDraft(this.progress, lesson.id, number, text.value);
			compare.disabled = !canReview(text.value);
			comparison.innerHTML = "";
			status.textContent = "";
			this.host.persist();
			this.frame();
			this.drawTexts();
		};
		text.addEventListener("input", changed);
		compare.addEventListener("click", () => {
			if (!canReview(text.value)) return;
			const compared = text.value;
			comparison.innerHTML = `<div class="model-answer"><h3>Eine mögliche Lösung</h3><p class="material">${rich(task.model)}</p><fieldset class="rubric"><legend>Hake ab, was dir gelungen ist.</legend>${task.criteria.map((c) => `<label><input type="checkbox" class="criterion">${esc(c)}</label>`).join("")}</fieldset><button type="button" class="button accent" id="accept" disabled>Fertig</button></div>`;
			const boxes = [
				...comparison.querySelectorAll<HTMLInputElement>(".criterion"),
			];
			const accept = comparison.querySelector<HTMLButtonElement>("#accept");
			for (const box of boxes)
				box.addEventListener("change", () => {
					if (accept)
						accept.disabled = !canAccept(
							text.value,
							boxes.map((b) => b.checked),
						);
				});
			accept?.addEventListener("click", () => {
				if (!confirmWriting(this.progress, lesson.id, number, compared)) return;
				status.textContent = "Verglichen und selbst eingeschätzt ✓";
				accept.disabled = true;
				this.host.persist();
				this.frame();
				this.drawTexts();
				this.card(true);
			});
		});
		this.card(false);
	}
	/** The print this lesson hangs on the line, or what it still needs. */
	private card(fresh: boolean): void {
		const box = this.root.querySelector<HTMLElement>("#card");
		if (!box) return;
		const { lesson, progress, studio } = this;
		if (isComplete(progress, lesson.id)) {
			box.innerHTML = `${print(lesson, studio)}${bonusSolved(progress, lesson) ? "" : '<div class="other-star"><p>Ein Stern ist noch offen: der Bonus. Das sind zwei schwerere Aufgaben.</p><button type="button" class="button secondary" id="to-bonus">Zum Bonus</button></div>'}`;
			if (fresh) {
				replay(box.firstElementChild, "print");
				this.burst(box);
			}
			box.querySelector("#to-bonus")?.addEventListener("click", () => {
				place.step = "practice";
				place.task = rowMarks(progress, lesson).findIndex(
					(done, page) => !done && isBonus(lesson, page),
				);
				this.show(true);
			});
			return;
		}
		box.innerHTML = `<p class="missing">Für dein Bild an der Leine fehlt noch: ${this.missing()}.</p>`;
	}
	/** What the print still waits for; empty once the lesson is finished. */
	private missing(): string {
		const { lesson, progress } = this;
		if (isComplete(progress, lesson.id)) return "";
		const goals = 3 - goalsReached(progress, lesson.id);
		const tasks = tasksOpen(progress, lesson);
		return [
			goals
				? `${goals} ${goals === 1 ? "Ziel" : "Ziele"} in der Werkstatt`
				: "",
			tasks ? `${tasks} ${tasks === 1 ? "Aufgabe" : "Aufgaben"} beim Üben` : "",
		]
			.filter(Boolean)
			.join(" und ");
	}
}
