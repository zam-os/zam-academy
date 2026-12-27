// The step-by-step lesson: Entdecken, Verstehen, Werkstatt, Üben, Zeigen.
// One step is on screen at a time and each can be opened freely.
import { SOURCES, STAGES } from "../curriculum";
import { calm, replay } from "../motion";
import { canAccept, canReview, esc } from "../practice";
import {
	confirmWriting,
	isComplete,
	isWritten,
	type Progress,
	recordGoal,
	recordQuizAnswer,
	recordSolved,
	submitCaseAnswers,
	updateDraft,
	writingKey,
} from "../storage/progress";
import type { Lesson, TextNumber } from "../types";
import {
	laidOut,
	optionsOf,
	type RoundState,
	solves,
	startRound,
} from "./engine";
import { fieldPage } from "./fieldbook";
import { type Mood, portrait, type Who } from "./people";
import { plain, rich } from "./rich";
import { pictureHtml, setLook } from "./scenes/picture";
import {
	bonusSolved,
	goalKey,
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
	type Chip,
	type Explore,
	type OrderTask,
	type PracticeTask,
	type Spot,
	STEPS,
	type StepId,
	type StudioLesson,
	type TapTask,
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
	next?: Lesson;
}
/** Answers a try; `hint` stands in for the usual help. */
type Settle = (right: boolean, pressed: Element | null, hint?: string) => void;
interface Place {
	lesson: string;
	step: StepId;
	piece: number;
	round: number;
	task: number;
	/** Page 2 of the last step holds the second, voluntary text. */
	text: number;
	rounds: (RoundState | null)[];
	found: string[];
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
		found: [],
	};
}
const isStep = (value: string | null): value is StepId =>
	STEPS.some((s) => s.id === value);

const star = (on: boolean, label: string): string =>
	`<svg class="star ${on ? "on" : ""}" viewBox="0 0 24 24" role="img" aria-label="${label}: ${on ? "geschafft" : "noch offen"}"><path d="M12 2.200l2.900 6.200 6.700.8-5 4.600 1.300 6.700L12 17.200l-5.900 3.300 1.300-6.700-5-4.600 6.700-.8Z"/></svg>`;
export const starsHtml = (stars: [boolean, boolean, boolean]): string =>
	`<span class="stars">${star(stars[0], "Werkstatt")}${star(stars[1], "Aufgaben")}${star(stars[2], "Bonus")}</span>`;

const chipHtml = (chip: Chip, i: number): string =>
	`<span class="chip" data-role="${chip.role}" style="--i:${i}">${chip.label ? `<small>${esc(chip.label)}</small>` : ""}<span>${rich(chip.text)}</span></span>`;
const chipRow = (row: Chip[]): string =>
	`<div class="chip-row">${row.map(chipHtml).join("")}</div>`;
const bubble = (who: Who, text: string, mood: Mood = "happy"): string =>
	`<div class="bubble">${portrait(who, mood)}<p>${rich(text)}</p></div>`;

export function renderStudioLesson(
	host: StudioHost,
	lesson: Lesson,
	studio: StudioLesson,
	wanted: string | null,
): void {
	const { main } = host;
	if (place.lesson !== lesson.id) place = freshPlace(lesson.id);
	if (isStep(wanted)) place.step = wanted;
	const stage = STAGES.find((s) => s.id === lesson.stage);
	main.innerHTML = `<div class="lesson-top"><button type="button" class="text-button" id="back">← Zur Karte</button></div>
	<article class="studio" data-stage="${lesson.stage}"><header class="studio-head"><div><p class="eyebrow">${esc(stage?.title ?? "")}</p><h1>${esc(lesson.title)}</h1></div><div id="stars"></div></header>
	<nav aria-label="Schritte dieser Lektion"><ol class="stepper">${STEPS.map((s, i) => `<li><button type="button" data-step="${s.id}"><i>${i + 1}</i><span>${s.label}</span></button></li>`).join("")}</ol></nav>
	<section class="step" id="step" tabindex="-1"></section>
	<div class="step-nav"><button type="button" class="button secondary" id="step-back">← Zurück</button><button type="button" class="button accent" id="step-next">Weiter</button></div></article>
	<details class="lesson-more"><summary>Einstieg, Quellen und Praxis</summary><p>${esc(lesson.skill)}</p>${lesson.extension ? `<p><b>Im Unterricht und draußen:</b> ${esc(lesson.extension)}</p>` : ""}<p>Die App bewertet eigene Texte nicht. Vergleiche sie mit dem Muster oder zeig sie jemandem.</p><ul class="source-list">${lesson.sourceIds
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
		return [place.text, place.text + 1];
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
			if (direction > 0) this.host.navigate(this.host.next?.id);
			else this.host.navigate();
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
		this.frame();
		this.host.address(step);
		if (moved) {
			replay(this.root, "enter");
			this.root.focus({ preventScroll: true });
			const top = this.find(".studio")?.getBoundingClientRect().top ?? 0;
			if (top < 0)
				scrollBy({ top: top - 12, behavior: calm() ? "instant" : "smooth" });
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
						: this.host.next
							? "Nächste Lektion →"
							: "Zur Karte →";
		const back = this.find("#step-back");
		if (back) back.hidden = index === 0;
	}
	private say(text: string, tone: Tone = "plain"): void {
		const line = this.root.querySelector<HTMLElement>("#say");
		if (!line) return;
		line.className = `say-line ${tone}`;
		line.innerHTML = `${portrait(this.guide, tone === "hint" ? "think" : "happy")}<p>${rich(text)}</p>`;
		replay(line, "speak");
	}
	/** Romy and Malik take turns from place to place. */
	private get guide(): Who {
		const at = STAGES.findIndex((s) => s.id === this.lesson.stage);
		return at % 2 ? "malik" : "romy";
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
		replay(box, "enter");
	}
	private picture(look: string, inside = ""): string {
		return pictureHtml(this.studio.picture, look, inside);
	}
	/** Set the picture and its caption, and count what was tried. */
	private explore(way: Explore, head: string, found: string): void {
		const stage = (look: string, controls: string, inside = "") => {
			this.root.innerHTML = `${head}<div class="frame">${this.picture(look, inside)}</div>${controls}${found}`;
		};
		const line = '<p class="caption" id="caption" role="status"></p>';
		const turn = (look: string, caption: string) => {
			setLook(this.root.querySelector(".scene"), look);
			const box = this.root.querySelector<HTMLElement>("#caption");
			if (!box || box.textContent === plain(caption)) return;
			box.innerHTML = rich(caption);
			replay(box, "enter");
		};
		if (way.kind === "beats") {
			stage(
				"0",
				`${line}<div class="center"><button type="button" class="button accent" id="beat">${rich(way.calls[0])}</button></div>`,
			);
			const button = this.root.querySelector<HTMLButtonElement>("#beat");
			const last = way.calls.length;
			let beat = 0;
			button?.addEventListener("click", () => {
				beat = beat === last ? 0 : beat + 1;
				turn(String(beat), way.captions[beat - 1] ?? "");
				button.innerHTML = rich(way.calls[beat] ?? "Noch einmal von vorn");
				if (beat === last) this.reveal();
			});
			return;
		}
		if (way.kind === "choose") {
			stage(
				"0",
				`<div class="choices tries">${way.options.map((o, i) => `<button type="button" class="word" data-try="${i}" aria-pressed="false">${rich(o.text)}</button>`).join("")}</div>${line}`,
			);
			const buttons = [...this.root.querySelectorAll<HTMLElement>("[data-try]")];
			const tried = new Set<number>();
			buttons.forEach((button, i) => {
				button.addEventListener("click", () => {
					for (const b of buttons)
						b.setAttribute("aria-pressed", String(b === button));
					button.classList.add("tried");
					turn(String(i + 1), way.options[i].say);
					tried.add(i);
					if (tried.size === buttons.length) this.reveal();
				});
			});
			return;
		}
		if (way.kind === "slide") {
			const { stops } = way;
			stage(
				"0",
				`<label class="slider"><span>${rich(way.from)}</span><input type="range" id="slide" min="0" max="${stops.length - 1}" step="1" value="0" aria-label="${esc(way.label)}"><span>${rich(way.to)}</span></label><p class="caption" id="caption" role="status">${rich(stops[0])}</p>`,
			);
			this.root
				.querySelector<HTMLInputElement>("#slide")
				?.addEventListener("input", (event) => {
					const stop = Number((event.target as HTMLInputElement).value);
					turn(String(stop), stops[stop]);
					if (stop === way.goal) this.reveal();
				});
			return;
		}
		this.exploreFinds(way.spots, stage);
	}
	private exploreFinds(
		spots: Spot[],
		stage: (look: string, controls: string, inside: string) => void,
	): void {
		const has = (id: string) => place.found.includes(id);
		const list = () =>
			spots
				.map(
					(s) =>
						`<li class="${has(s.id) ? "on" : ""}"><b>${rich(s.ask)}</b> ${has(s.id) ? rich(s.answer) : "…"}</li>`,
				)
				.join("");
		const look = () => ["0", ...place.found].join(" ");
		stage(
			look(),
			`<ul class="finds" id="finds" aria-live="polite">${list()}</ul>`,
			spots.map((s) => targetHtml(s, has(s.id), "data-find")).join(""),
		);
		const scene = this.root.querySelector(".scene");
		if (place.found.length === spots.length) this.reveal();
		for (const spot of this.root.querySelectorAll<SVGElement>("[data-find]"))
			bindTarget(spot, () => {
				const id = spot.dataset.find ?? "";
				if (has(id)) return;
				place.found.push(id);
				spot.classList.replace("waiting", "found");
				setLook(scene, look());
				const box = this.root.querySelector("#finds");
				if (box) box.innerHTML = list();
				if (place.found.length === spots.length) this.reveal();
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
			this.root.innerHTML = `${dots}<div class="memo"><div class="memo-card"><h2>Merkkarte</h2><p>${esc(lesson.takeaway)}</p>${portrait(this.guide)}</div></div><details class="story"><summary>Alles genau nachlesen</summary>${lesson.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</details>`;
			this.bindDots();
			return;
		}
		const rows = piece.chips ?? [];
		const drawn = piece.picture
			? pictureHtml(piece.picture, "0")
			: piece.look && this.picture(piece.look);
		const shown = drawn
			? `<div class="frame small-frame">${drawn}</div>`
			: "";
		this.root.innerHTML = `${dots}<h2>${rich(piece.title)}</h2><p class="lead">${rich(piece.text)}</p>${shown}<div class="board" ${rows.length ? "" : "hidden"}>${rows.map(chipRow).join("")}</div>`;
		this.bindDots();
	}
	/* ---------- 3 Werkstatt ---------- */
	private material(): string {
		return `<details class="story"><summary>${rich(this.studio.again)}</summary><p class="small">${esc(this.lesson.materialLabel)}</p><p class="material">${esc(this.lesson.material)}</p></details>`;
	}
	private workshop(): void {
		const { lesson, studio } = this;
		const round = studio.rounds[place.round];
		const done = [1, 2, 3].map((g) =>
			this.progress.goals.includes(goalKey(lesson.id, g)),
		);
		this.root.innerHTML = `${this.dots(place.round, done, "Ziel")}<h2>${rich(round.title)}</h2><p class="lead">${rich(round.prompt)}</p><div id="bench" class="bench"></div><div id="say" class="say-line" role="status"></div>`;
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
					const fresh = !this.progress.goals.includes(
						goalKey(lesson.id, number + 1),
					);
					if (fresh) {
						recordGoal(this.progress, lesson.id, number + 1);
						this.host.persist();
						this.earned();
					}
					this.say(round.done, "good");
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
		box.innerHTML = `<p class="row-note"><b>Aufgaben geschafft!</b> ${missing ? `Für die neue Seite im Feldbuch fehlt noch: ${missing}.` : "Dein Feldbuch hat eine neue Seite."} Der Bonus ist freiwillig.</p>`;
	}
	private taskBody(task: PracticeTask): string {
		const check =
			'<div class="center"><button type="button" class="button secondary" id="check">Prüfen</button></div>';
		if (task.kind === "type")
			return `<form class="typed" id="typed"><input id="short" aria-label="Deine Antwort" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120"><button type="submit" class="button accent">Prüfen</button></form>`;
		if (task.kind === "choice")
			return `<div class="answers">${optionsOf(this.lesson.id + task.id, task.answer, task.wrong)
				.map(
					(o) =>
						`<button type="button" class="answer" data-answer="${esc(o)}">${rich(o)}</button>`,
				)
				.join("")}</div>`;
		if (task.kind === "order")
			return `<div class="sheet text pick in-order">${laidOut(task)
				.map(
					(part) =>
						`<button type="button" class="segment" data-segment="${part}" aria-pressed="false"><b class="rank"></b>${rich(task.parts[part])}</button>`,
				)
				.join("")}</div>${check}`;
		return `<div class="sheet text pick">${task.segments.map((s, i) => `<button type="button" class="segment" data-segment="${i}" aria-pressed="false">${rich(s)}</button>`).join(" ")}</div>${task.answers.length > 1 ? check : ""}`;
	}
	private practice(): void {
		const { lesson } = this;
		const page = place.task;
		const task = taskRow(lesson)[page];
		const bonus = isBonus(lesson, page);
		const given = task.question.split("\n");
		const asked = given.pop() ?? "";
		this.root.innerHTML = `<div id="row"></div>${bonus ? '<p class="row-note" id="bonus-note"><b>Bonus</b> Schwerer und ohne Tipp. Deine Lektion zählt auch ohne ihn.</p>' : ""}${given.length ? `<p class="given">${given.map((line) => `<span>${rich(line)}</span>`).join("")}</p>` : ""}<h2 class="question">${rich(asked)}</h2>${bonus ? "" : `<p class="tip"><b>Tipp</b> ${rich(task.tip)}</p>`}${this.taskBody(task)}<div id="say" class="say-line" role="status"></div><div id="row-note" role="status"></div>${this.material()}`;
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
			this.say(`Richtig! ${task.explain}`, "good");
			if (taskSolved(this.progress, lesson, page)) return;
			this.record(task.id, bonus);
			this.host.persist();
			this.drawRow();
			this.rowNote();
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
		if (task.kind === "tap" || task.kind === "order")
			this.bindSegments(task, settle);
	}
	/** Words and sentences to tap: some of them, or all of them in order. */
	private bindSegments(task: TapTask | OrderTask, settle: Settle): void {
		const segments = [
			...this.root.querySelectorAll<HTMLElement>(".segment"),
		];
		const at = (segment: HTMLElement) => Number(segment.dataset.segment);
		const single = task.kind === "tap" && task.answers.length === 1;
		/** What is tapped, in the order of the taps. */
		let tapped: number[] = [];
		for (const segment of segments)
			segment.addEventListener("click", () => {
				const part = at(segment);
				if (single) {
					const right = solves(task, [part]);
					segment.classList.toggle("marked", right);
					settle(right, segment);
					return;
				}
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

	/** The quick check and the cases keep their own place in the progress. */
	private record(task: string, bonus: boolean): void {
		const { lesson, progress } = this;
		const index = /^case-(\d)$/.exec(task);
		if (task === "quiz")
			recordQuizAnswer(progress, lesson.id, true);
		else if (index) {
			const answers = lesson.cases.map((item, i) =>
				i === Number(index[1])
					? item.answer
					: (progress.cases[lesson.id]?.[i] ?? ""),
			);
			submitCaseAnswers(progress, lesson.id, answers);
		} else recordSolved(progress, lesson.id, bonus ? "bonus" : "1", task);
	}

	/* ---------- 5 Zeigen ---------- */
	/** Text 1 belongs to the lesson, text 2 is voluntary and earns no star. */
	private drawTexts(): void {
		const box = this.root.querySelector<HTMLElement>("#row");
		if (!box) return;
		const dots = ["Text 1", "Extra, Text 2"].map((name, page) => {
			const done = isWritten(this.progress, this.lesson.id, page ? 2 : 1);
			return `<li><button type="button" data-page="${page}" class="${done ? "on" : ""}" ${page === place.text ? 'aria-current="true"' : ""} aria-label="${name}${done ? ", geschafft" : ""}">${done ? "★" : page + 1}</button></li>`;
		});
		box.innerHTML = `<ol class="dots" aria-label="Texte">${dots.join('<li class="bonus-word">Extra</li>')}</ol>`;
		this.bindDots();
	}
	private present(): void {
		const { lesson, studio } = this;
		const number: TextNumber = place.text ? 2 : 1;
		const task = lesson.tasks[number];
		const key = writingKey(lesson.id, number);
		const draft = this.progress.drafts[key] ?? "";
		const job = studio.jobs[number - 1];
		const starts =
			number === 1 && studio.starts.length
				? `<div class="starts" role="group" aria-label="Satzanfänge"><span class="small">So kannst du anfangen:</span>${studio.starts.map((s) => `<button type="button" class="word" data-start="${esc(s)}">${esc(s)}</button>`).join("")}</div>`
				: "";
		// The short job comes first; the full task and its hints are one tap away.
		const head = `<div id="row"></div>${number === 2 ? '<p class="row-note" id="bonus-note"><b>Extra</b> Noch ein Text, wenn du magst. Deine Lektion zählt auch ohne ihn.</p>' : ""}<h2>${rich(job)}</h2><details class="full-task"><summary>Genaue Aufgabe und Tipps</summary><p class="task-prompt">${esc(task.prompt)}</p><ul>${task.hints.map((hint) => `<li>${esc(hint)}</li>`).join("")}</ul></details>`;
		this.root.innerHTML = `${head}<div class="frame small-frame">${this.picture(studio.finalLook)}</div>${this.material()}
		${starts}<label class="answer-label" for="draft">${studio.ownText ? "Dein Protokoll" : "Schreib es auf. Kurze Sätze reichen."}</label><textarea id="draft" data-key="${key}" maxlength="8000" rows="${studio.ownText ? 8 : 4}">${esc(draft)}</textarea>${this.host.privacyNote()}
		<div class="self-actions"><button type="button" class="button secondary" id="compare" ${canReview(draft) ? "" : "disabled"}>Mit einem Muster vergleichen</button></div><div id="comparison"></div><p class="done-mark" id="writing-status" role="status">${this.progress.writingDone.includes(key) ? "Verglichen und selbst eingeschätzt ✓" : ""}</p><div id="card"></div>`;
		this.drawTexts();
		const text = this.root.querySelector<HTMLTextAreaElement>("#draft");
		const compare = this.root.querySelector<HTMLButtonElement>("#compare");
		const status = this.root.querySelector<HTMLElement>("#writing-status");
		const comparison = this.root.querySelector<HTMLElement>("#comparison");
		if (!text || !compare || !status || !comparison) return;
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
		for (const start of this.root.querySelectorAll<HTMLElement>("[data-start]"))
			start.addEventListener("click", () => {
				const before = text.value.trimEnd();
				text.value = `${before}${before ? " " : ""}${(start.dataset.start ?? "").replace(/\s*…$/, " ")}`;
				text.focus();
				changed();
			});
		compare.addEventListener("click", () => {
			if (!canReview(text.value)) return;
			const compared = text.value;
			comparison.innerHTML = `<div class="model-answer"><h3>Eine mögliche Lösung</h3><p class="material">${esc(task.model)}</p><fieldset class="rubric"><legend>Hake ab, was dir gelungen ist.</legend>${task.criteria.map((c) => `<label><input type="checkbox" class="criterion">${esc(c)}</label>`).join("")}</fieldset><button type="button" class="button accent" id="accept" disabled>Fertig</button></div>`;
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
				const finished = isComplete(this.progress, lesson.id);
				if (!confirmWriting(this.progress, lesson.id, number, compared)) return;
				status.textContent = "Verglichen und selbst eingeschätzt ✓";
				accept.disabled = true;
				this.host.persist();
				this.frame();
				this.drawTexts();
				this.card(!finished);
			});
		});
		this.card(false);
	}
	/** The page this lesson adds to the field book, or what it still needs. */
	private card(fresh: boolean): void {
		const box = this.root.querySelector<HTMLElement>("#card");
		if (!box) return;
		const { lesson, progress, studio } = this;
		if (isComplete(progress, lesson.id)) {
			box.innerHTML = `${fieldPage(lesson, studio)}${bonusSolved(progress, lesson) ? "" : '<div class="other-star"><p>Ein Stern ist noch offen: der Bonus. Das sind zwei schwerere Aufgaben.</p><button type="button" class="button secondary" id="to-bonus">Zum Bonus</button></div>'}`;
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
		box.innerHTML = `<p class="missing">Für die neue Seite im Feldbuch fehlt noch: ${this.missing()}.</p>`;
	}
	/** What the page still waits for; empty once the lesson is finished. */
	private missing(): string {
		const { lesson, progress, studio } = this;
		if (isComplete(progress, lesson.id)) return "";
		const goals = 3 - goalsReached(progress, lesson.id);
		const tasks = tasksOpen(progress, lesson);
		return [
			goals ? `${goals} ${goals === 1 ? "Ziel" : "Ziele"} in der Werkstatt` : "",
			tasks ? `${tasks} ${tasks === 1 ? "Aufgabe" : "Aufgaben"} beim Üben` : "",
			studio.ownText && !goals && !tasks ? "dein Text mit Vergleich" : "",
		]
			.filter(Boolean)
			.join(" und ");
	}
}
