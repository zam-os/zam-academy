// The step-by-step lesson: Entdecken, Verstehen, Werkstatt, Üben, Zeigen.
// One step is on screen at a time and each can be opened freely.
import { SOURCES, STAGES } from "../curriculum";
import { audioOf, renderMaterial } from "../material";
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
import { DISCOVERY_TRAIN } from "./content";
import {
	laidOut,
	nearly,
	optionsOf,
	type RoundState,
	sentenceOf,
	solves,
	startRound,
} from "./engine";
import { type Mood, NAMES, portrait, type Who } from "./people";
import { melodyScene, setBeat } from "./scenes/melody";
import { pictureHtml, setLook } from "./scenes/picture";
import { beatAt, rainScene, setRain } from "./scenes/rain";
import { aimLight, FINDS, torchScene } from "./scenes/torch";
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
	type Piece,
	type PracticeTask,
	type Spot,
	STEPS,
	type StepId,
	type StudioLesson,
	type TapTask,
	type WriteTask,
} from "./types";
import {
	bindControls,
	bindTarget,
	controlsHtml,
	drawRound,
	drawYard,
	settingLook,
	targetHtml,
	type Tone,
} from "./workshop";

export interface StudioHost {
	main: HTMLElement;
	progress: () => Progress;
	persist: () => void;
	navigate: (id?: string) => void;
	privacyNote: () => string;
	/** Keeps the open step in the address so a reload returns to it. */
	address: (step: StepId) => void;
	/** Back to the newsroom, which then shows what this lesson has added. */
	arrive: () => void;
}
/** Answers a try; `hint` speaks for itself, `close` opens the usual help. */
type Settle = (
	right: boolean,
	pressed: Element | null,
	say?: { close?: string; hint?: string },
) => void;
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
	`<span class="chip" data-role="${chip.role}" style="--i:${i}">${chip.label ? `<small>${esc(chip.label)}</small>` : ""}${esc(chip.text)}</span>`;
const bubble = (who: Who, text: string, mood: Mood = "happy"): string =>
	`<div class="bubble">${portrait(who, mood)}<p><b class="who">${NAMES[who]}</b>${esc(text)}</p></div>`;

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
	if (place.lesson !== lesson.id) place = freshPlace(lesson.id);
	if (isStep(wanted)) place.step = wanted;
	const stage = STAGES.find((s) => s.id === lesson.stage);
	main.innerHTML = `<article class="studio" data-stage="${lesson.stage}"><header class="studio-head"><button type="button" class="text-button" id="back">← Redaktion</button><div class="studio-title"><p class="eyebrow">${esc(stage?.title ?? "")}</p><h1>${esc(lesson.title)}</h1></div><div id="stars"></div></header>
	<nav aria-label="Schritte dieser Lektion"><ol class="stepper">${STEPS.map((s, i) => `<li><button type="button" data-step="${s.id}"><i>${i + 1}</i><span>${s.label}</span></button></li>`).join("")}</ol></nav>
	<section class="step" id="step" tabindex="-1"></section>
	<div class="step-nav"><button type="button" class="button secondary" id="step-back">← Zurück</button><button type="button" class="button accent" id="step-next">Weiter</button></div></article>
	<details class="lesson-more"><summary>Lernziel, Praxis und Quellen</summary><p>${esc(lesson.skill)}</p>${lesson.extension ? `<p>${esc(lesson.extension)}</p>` : ""}<p class="small">${esc(lesson.lehrplan)} · Die App bewertet eigene Texte nicht. Vergleiche sie mit dem Muster oder zeig sie jemandem.</p><ul class="source-list">${lesson.sourceIds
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

/** The steps of the melody story; the first belongs to the untouched picture. */
const MELODY_CALLS = ["Leila singt los ♪", "Was tut Jona?", "Und was tut Leila?"];
const RAIN_GUESSES = [
	"Sie bleibt allein im Regen.",
	"Sie kriecht unter das Blatt.",
	"Sie läuft davon.",
];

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
			// The way on always leads through the newsroom, where the paper has grown.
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
			show: isWritten(progress, lesson.id, 1) || isWritten(progress, lesson.id, 2),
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
							? "Zu deiner Zeitung →"
							: "Zur Redaktion →";
		const back = this.find("#step-back");
		if (back) back.hidden = index === 0;
	}
	private say(text: string, tone: Tone = "plain"): void {
		const line = this.root.querySelector<HTMLElement>("#say");
		if (!line) return;
		line.className = `say-line ${tone}`;
		line.innerHTML = `${portrait(this.guide, tone === "hint" ? "think" : "happy")}<p>${esc(text)}</p>`;
		// The line stands below the cards and never floats over them.
		keepVisible(line);
		replay(line, "speak");
	}
	/** Emre leads through speaking and language, Juna through the texts. */
	private get guide(): Who {
		return this.lesson.stage === "sprechen" || this.lesson.stage === "sprache"
			? "emre"
			: "juna";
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
		const { studio } = this;
		const head = bubble(this.guide, studio.hook);
		const found = `<div id="found" class="found" role="status"></div>`;
		if (studio.explore) this.explore(studio.explore, head, found);
		else if (studio.scene === "torch") this.discoverTorch(head, found);
		else if (studio.scene === "train") this.discoverTrain(head, found);
		else if (studio.scene === "rain") this.discoverRain(head, found);
		else this.discoverMelody(head, found);
	}
	private reveal(): void {
		const box = this.root.querySelector<HTMLElement>("#found");
		if (!box || box.innerHTML) return;
		box.innerHTML = `<p>${esc(this.studio.found)}</p>`;
		keepVisible(box);
		replay(box, "enter");
	}
	private picture(look: string, inside = ""): string {
		const { picture } = this.studio;
		return picture ? pictureHtml(picture, look, inside) : "";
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
			if (!box || box.textContent === caption) return;
			box.innerHTML = esc(caption);
			keepVisible(box);
			replay(box, "enter");
		};
		/** A tap anywhere in the picture does what the next button would do. */
		const tappable = (act: () => void) => {
			const frame = this.root.querySelector<HTMLElement>(".frame");
			frame?.classList.add("tappable");
			frame?.addEventListener("click", act);
		};
		if (way.kind === "beats") {
			stage(
				"0",
				`<div class="center"><button type="button" class="button accent" id="beat">${esc(way.calls[0])}</button></div><p class="caption" id="caption" role="status">${way.captions.length > way.calls.length ? esc(way.captions[0]) : ""}</p>`,
			);
			const button = this.root.querySelector<HTMLButtonElement>("#beat");
			const last = way.calls.length;
			// With a caption for the start, the others follow one place later.
			const first = way.captions.length - last;
			let beat = 0;
			const step = () => {
				if (!button) return;
				beat = beat === last ? 0 : beat + 1;
				turn(String(beat), way.captions[beat + first - 1] ?? "");
				button.innerHTML = esc(way.calls[beat] ?? "Noch einmal von vorn");
				if (beat === last) this.reveal();
			};
			button?.addEventListener("click", step);
			tappable(step);
			return;
		}
		if (way.kind === "choose") {
			const placed = way.options.every((o) => o.at);
			stage(
				"0",
				`<div class="choices tries">${way.options.map((o, i) => `<button type="button" class="word" data-try="${i}" aria-pressed="false">${esc(o.text)}</button>`).join("")}</div>${line}`,
				placed
					? way.options
							.map(({ at, text }, i) =>
								targetHtml(
									{
										id: String(i),
										x: at?.[0] ?? 0,
										y: at?.[1] ?? 0,
										r: at?.[2],
										w: at?.[3],
										label: text,
									},
									false,
									"data-spot",
								),
							)
							.join("")
					: "",
			);
			const buttons = [...this.root.querySelectorAll<HTMLElement>("[data-try]")];
			const tried = new Set<number>();
			const pick = (i: number) => {
				buttons.forEach((b, k) =>
					void b.setAttribute("aria-pressed", String(k === i)),
				);
				buttons[i].classList.add("tried");
				turn(String(i + 1), way.options[i].say);
				tried.add(i);
				if (tried.size === buttons.length) this.reveal();
			};
			buttons.forEach((button, i) =>
				void button.addEventListener("click", () => pick(i)),
			);
			if (placed)
				for (const spot of this.root.querySelectorAll<SVGElement>("[data-spot]"))
					bindTarget(spot, () => {
						spot.classList.replace("waiting", "found");
						pick(Number(spot.dataset.spot));
					});
			else
				tappable(() => {
					const open = buttons.findIndex((_, i) => !tried.has(i));
					const now = buttons.findIndex(
						(b) => b.getAttribute("aria-pressed") === "true",
					);
					pick(open < 0 ? (now + 1) % buttons.length : open);
				});
			return;
		}
		if (way.kind === "slide") {
			const { stops } = way;
			stage(
				"0",
				`<label class="slider ends"><span>${esc(way.from)}</span><input type="range" id="slide" min="0" max="${stops.length - 1}" step="1" value="0" aria-label="${esc(way.label)}"><span>${esc(way.to)}</span></label><p class="caption" id="caption" role="status">${esc(stops[0])}</p>`,
			);
			const input = this.root.querySelector<HTMLInputElement>("#slide");
			const slid = () => {
				const stop = Number(input?.value);
				turn(String(stop), stops[stop]);
				if (stop === way.goal) this.reveal();
			};
			input?.addEventListener("input", slid);
			tappable(() => {
				if (!input) return;
				input.value = String((Number(input.value) + 1) % stops.length);
				slid();
			});
			return;
		}
		if (way.kind === "tune") {
			let setting = [...way.start];
			stage(
				settingLook(way, setting),
				`<p class="caption" id="caption" role="status">${esc(way.read(setting))}</p><div class="mixer">${controlsHtml(way.controls, setting)}</div>`,
			);
			const box = this.root.querySelector<HTMLElement>(".do");
			if (box)
				bindControls(box, way.controls, (control, stop) => {
					setting = setting.map((s, i) => (i === control ? stop : s));
					setLook(
						this.root.querySelector(".scene"),
						settingLook(way, setting),
					);
					const caption = this.root.querySelector("#caption");
					if (caption) caption.innerHTML = esc(way.read(setting));
					if (way.goal(setting)) this.reveal();
				});
			return;
		}
		if (way.kind === "words") {
			this.exploreWords(way, stage, turn, line);
			return;
		}
		this.exploreFinds(way.spots, stage);
	}
	private exploreWords(
		way: Extract<Explore, { kind: "words" }>,
		stage: (look: string, controls: string) => void,
		turn: (look: string, caption: string) => void,
		line: string,
	): void {
		const picks: number[] = way.slots.map((slot) =>
			Array.isArray(slot) ? 0 : -1,
		);
		const names: string[] = [];
		way.slots.forEach((slot, i) => {
			if (Array.isArray(slot)) names[i] = "abcd"[names.filter(Boolean).length];
		});
		const look = () =>
			picks
				.map((pick, i) => (pick < 0 ? "" : `${names[i]}${pick}`))
				.filter(Boolean)
				.join(" ");
		stage(
			look(),
			`<div class="mixer-line build">${way.slots
				.map((slot, i) => {
					// A full stop stays with the word before it, also at a line end.
					if (typeof slot === "string") {
						const rest = i > 0 ? slot.replace(/^\.\s*/, "") : slot;
						return rest && `<span>${esc(rest)}</span>`;
					}
					const end = way.slots[i + 1]?.[0] === "." ? "<span>.</span>" : "";
					return `<span class="swap" role="group" aria-label="Auswahl ${names[i]?.toUpperCase()}">${slot.map((text, k) => `<button type="button" class="word" data-slot="${i}" data-word="${k}" aria-pressed="${k === 0}">${esc(text)}</button>`).join("")}${end}</span>`;
				})
				.join("")}</div>${line}`,
		);
		for (const button of this.root.querySelectorAll<HTMLElement>("[data-word]"))
			button.addEventListener("click", () => {
				const slot = Number(button.dataset.slot);
				picks[slot] = Number(button.dataset.word);
				for (const other of this.root.querySelectorAll<HTMLElement>(
					`[data-slot="${slot}"]`,
				))
					other.setAttribute("aria-pressed", String(other === button));
				const reached = look() === way.goal;
				turn(look(), reached ? (way.say ?? "Genau so!") : (way.also?.[look()] ?? ""));
				if (reached) this.reveal();
			});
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
						`<li class="${has(s.id) ? "on" : ""}"><b>${esc(s.ask)}</b> ${has(s.id) ? esc(s.answer) : "…"}</li>`,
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

	/** The child makes it rain and guesses; the recording tells the end. */
	private discoverRain(head: string, found: string): void {
		this.root.innerHTML = `<div class="split">${head}<div class="frame">${rainScene(0, 0.15)}</div><div class="do"><label class="slider ends"><span>Nieselregen</span><input type="range" id="rain" min="5" max="100" value="15" aria-label="Wie stark es regnet"><span>Wolkenbruch</span></label><div id="guess" class="guess" hidden><p>Was macht die Maus jetzt? Tippe auf deine Vermutung.</p><div class="choices">${RAIN_GUESSES.map((t) => `<button type="button" class="word" aria-pressed="false">${t}</button>`).join("")}</div></div>${found}</div></div>`;
		const scene = this.root.querySelector(".scene");
		const guess = this.root.querySelector<HTMLElement>("#guess");
		this.root
			.querySelector<HTMLInputElement>("#rain")
			?.addEventListener("input", (event) => {
				const rain = Number((event.target as HTMLInputElement).value) / 100;
				setRain(scene, 0, rain);
				if (rain <= 0.7 || !guess?.hidden) return;
				guess.hidden = false;
				keepVisible(guess);
				replay(guess, "enter");
			});
		const buttons = [...(guess?.querySelectorAll("button") ?? [])];
		for (const button of buttons)
			button.addEventListener("click", () => {
				for (const b of buttons)
					b.setAttribute("aria-pressed", String(b === button));
				this.reveal();
			});
	}
	/** The story plays sentence by sentence; its own text is the caption. */
	private discoverMelody(head: string, found: string): void {
		const lines = this.lesson.material.split(/(?<=\.)\s+/);
		this.root.innerHTML = `<div class="split">${head}<div class="frame tappable">${melodyScene(0)}</div><div class="do"><div class="center"><button type="button" class="button accent" id="beat">${MELODY_CALLS[0]}</button></div><p class="caption" id="caption" role="status"></p>${found}</div></div>`;
		const scene = this.root.querySelector(".scene");
		const button = this.root.querySelector<HTMLButtonElement>("#beat");
		let beat = 0;
		const step = () => {
			beat = beat === MELODY_CALLS.length ? 0 : beat + 1;
			setBeat(scene, beat);
			if (button)
				button.textContent = MELODY_CALLS[beat] ?? "Noch einmal von vorn";
			const caption = this.root.querySelector("#caption");
			if (caption) caption.textContent = lines[beat - 1] ?? "";
			keepVisible(caption);
			replay(caption, "enter");
			if (beat === MELODY_CALLS.length) this.reveal();
		};
		button?.addEventListener("click", step);
		this.root.querySelector(".frame")?.addEventListener("click", step);
	}
	private discoverTorch(head: string, found: string): void {
		const slots = () =>
			FINDS.map((f) => {
				const on = place.found.includes(f.id);
				return `<li class="${on ? "on" : ""}"><b>${f.ask}</b> ${on ? esc(f.answer) : "…"}</li>`;
			}).join("");
		this.root.innerHTML = `<div class="split">${head}<div class="frame">${torchScene({ search: true, found: place.found })}</div><div class="do"><ul class="finds" id="finds" aria-live="polite">${slots()}</ul>${found}</div></div>`;
		const scene = this.root.querySelector<SVGSVGElement>(".scene");
		if (!scene) return;
		if (place.found.length === FINDS.length) this.reveal();
		scene.addEventListener("pointermove", (event) => {
			const box = scene.getBoundingClientRect();
			aimLight(
				scene,
				((event.clientX - box.left) / box.width) * 800,
				((event.clientY - box.top) / box.height) * 400,
			);
		});
		const discover = (id: string) => {
			const find = FINDS.find((f) => f.id === id);
			if (!find) return;
			aimLight(scene, find.x, find.y);
			if (place.found.includes(id)) return;
			place.found.push(id);
			scene.querySelector(`[data-lit="${id}"]`)?.classList.add("on");
			scene.querySelector(`[data-find="${id}"]`)?.classList.add("found");
			const list = this.root.querySelector("#finds");
			if (list) list.innerHTML = slots();
			if (id === "what") scene.dataset.beat = "2";
			if (place.found.length === FINDS.length) {
				scene.dataset.beat = "3";
				this.reveal();
			}
		};
		for (const spot of scene.querySelectorAll<SVGGElement>("[data-find]")) {
			const id = spot.dataset.find ?? "";
			spot.addEventListener("focus", () => {
				const find = FINDS.find((f) => f.id === id);
				if (find) aimLight(scene, find.x, find.y);
			});
			bindTarget(spot, () => discover(id));
		}
	}
	private discoverTrain(head: string, found: string): void {
		this.root.innerHTML = `${head}<div id="yard"></div><div id="say" class="say-line" role="status"></div>${found}`;
		const body = this.root.querySelector<HTMLElement>("#yard");
		if (!body) return;
		const draw = (order: string[]) =>
			drawYard({
				body,
				wagons: DISCOVERY_TRAIN,
				order,
				say: (text, tone) => this.say(text, tone),
				reorder: () => {},
				leave: (left) => {
					this.say(`„${sentenceOf(DISCOVERY_TRAIN, left)}“ Gute Fahrt!`, "good");
					this.reveal();
					draw(left);
				},
			});
		draw(["time", "subject", "verb", "dative", "accusative"]);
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
			this.root.innerHTML = `${dots}<div class="memo"><div class="memo-card"><h2>Merkkarte</h2><p>${esc(lesson.takeaway)}</p>${portrait(this.guide)}</div></div>`;
			this.bindDots();
			return;
		}
		if (piece.kind === "listen") {
			this.listen(piece, dots);
			return;
		}
		const rows = piece.chips ?? [];
		const board = rows.length
			? `<div class="board">${rows.map((row) => `<div class="chip-row">${row.map(chipHtml).join("")}</div>`).join(piece.leads ? '<span class="board-arrow" aria-hidden="true">↓</span>' : "")}</div>`
			: "";
		const shown = piece.look ? this.picture(piece.look) : "";
		this.root.innerHTML = `${dots}<h2>${esc(piece.title)}</h2><div class="${shown ? "split" : "plain-piece"}">${shown ? `<div class="frame">${shown}</div>` : ""}<div class="do"><p class="lead">${esc(piece.text)}</p>${board}</div></div>`;
		this.bindDots();
	}
	/** The recording; the rain scene plays along with it. */
	private listen(
		piece: Extract<Piece, { kind: "listen" }>,
		dots: string,
	): void {
		const { lesson } = this;
		const rain = this.studio.scene === "rain";
		const scene = rain
			? rainScene(0)
			: this.picture(this.studio.finalLook ?? "0");
		this.root.innerHTML = `${dots}<h2>${esc(piece.title)}</h2><div class="${piece.picture ? "split" : "plain-piece"}">${piece.picture ? `<div class="frame">${scene}</div>` : ""}<div class="do"><p class="lead">${esc(piece.text)}</p>${piece.picture ? "" : `<div class="ears">${portrait("emre")}<span class="bars" aria-hidden="true">${Array.from({ length: 13 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</span></div>`}<audio controls preload="none" id="audio" aria-label="${esc(lesson.materialLabel)}" src="${esc(audioOf(lesson.id))}"></audio><details><summary>Hörtext als Text</summary><p class="material">${esc(lesson.material)}</p></details></div></div>`;
		const audio = this.root.querySelector<HTMLAudioElement>("#audio");
		const ears = this.root.querySelector(".ears");
		for (const type of ["play", "pause", "ended"])
			audio?.addEventListener(type, () =>
				ears?.classList.toggle("playing", !audio.paused),
			);
		if (rain && piece.picture)
			audio?.addEventListener("timeupdate", () =>
				setRain(this.root.querySelector(".scene"), beatAt(audio.currentTime)),
			);
		this.bindDots();
	}

	/* ---------- 3 Werkstatt ---------- */
	private material(): string {
		return `<details class="story"><summary>${esc(this.studio.again)}</summary>${renderMaterial(this.lesson)}</details>`;
	}
	private workshop(): void {
		const { lesson, studio } = this;
		const round = studio.rounds[place.round];
		const done = [1, 2, 3].map((g) =>
			this.progress.goals.includes(goalKey(lesson.id, g)),
		);
		this.root.innerHTML = `${this.dots(place.round, done, "Ziel")}<h2>${esc(round.title)}</h2><p class="lead">${esc(round.prompt)}</p><div id="bench" class="bench"></div><div id="say" class="say-line" role="status"></div>${lesson.stage === "sprache" || (round.kind === "mark" && round.layout === "text") ? "" : this.material()}`;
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
		box.innerHTML = `<p class="row-note"><b>Aufgaben geschafft!</b> ${missing ? `Für deinen Artikel fehlt noch: ${missing}.` : "Dein Artikel ist gedruckt."} Der Bonus ist freiwillig.</p>`;
	}
	private taskBody(task: PracticeTask): string {
		const check =
			'<div class="center"><button type="button" class="button secondary" id="check">Prüfen</button></div>';
		if (task.kind === "choice")
			return `<div class="answers">${optionsOf(this.lesson.id + task.id, task.answer, task.wrong)
				.map(
					(o) =>
						`<button type="button" class="answer" data-answer="${esc(o)}">${esc(o)}</button>`,
				)
				.join("")}</div>`;
		if (task.kind === "write")
			return `<div class="entry"><textarea id="entry" rows="${task.accept[0].length > 24 ? 2 : 1}" maxlength="200" aria-label="Deine Antwort" placeholder="Deine Antwort" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea></div>${check}`;
		if (task.kind === "order")
			return `<div class="sheet text in-order">${laidOut(task)
				.map(
					(part) =>
						`<button type="button" class="segment" data-segment="${part}" aria-pressed="false"><b class="rank"></b>${esc(task.parts[part])}</button>`,
				)
				.join("")}</div>${check}`;
		return `<div class="sheet text">${task.segments.map((s, i) => `<button type="button" class="segment" data-segment="${i}" aria-pressed="false">${esc(s)}</button>`).join(" ")}</div>${task.answers.length > 1 ? check : ""}`;
	}
	private practice(): void {
		const { lesson } = this;
		const page = place.task;
		const task = taskRow(lesson)[page];
		const bonus = isBonus(lesson, page);
		const given = task.question.split("\n");
		const asked = given.pop() ?? "";
		this.root.innerHTML = `<div id="row"></div>${bonus ? '<p class="row-note" id="bonus-note"><b>Bonus</b> Schwerer und ohne Tipp. Deine Lektion zählt auch ohne ihn.</p>' : ""}${given.length ? `<p class="given">${given.map((line) => `<span>${esc(line)}</span>`).join("")}</p>` : ""}<h2 class="question">${esc(asked)}</h2>${bonus ? "" : `<p class="tip"><b>Tipp</b> ${esc(task.tip)}</p>`}${this.taskBody(task)}<div id="say" class="say-line" role="status"></div><div id="row-note" role="status"></div>${this.material()}`;
		this.drawRow();
		this.rowNote();
		const settle: Settle = (right, pressed, { close, hint } = {}) => {
			if (!right) {
				const help = bonus
					? task.tip
					: "Schau auf den Tipp und versuch es noch einmal.";
				this.say(hint || `${close || "Noch nicht."} ${help}`, "hint");
				replay(pressed, "shake");
				return;
			}
			this.say(`Richtig! ${task.explain}`, "good");
			if (taskSolved(this.progress, lesson, page)) return;
			this.keep(task, bonus);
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
				settle(right, button, {
					hint: task.hints?.[task.wrong.indexOf(answer)],
				});
			});
		if (task.kind === "write") this.bindEntry(task, settle);
		else if (task.kind !== "choice") this.bindSegments(task, settle);
	}
	private bindEntry(task: WriteTask, settle: Settle): void {
		const entry = this.root.querySelector<HTMLTextAreaElement>("#entry");
		if (!entry) return;
		const check = () => {
			if (!entry.value.trim()) {
				this.say("Schreib zuerst deine Antwort in das Feld.", "hint");
				return;
			}
			const right = solves(task, entry.value);
			entry.classList.toggle("right", right);
			settle(right, entry, { close: nearly(task, entry.value) });
		};
		entry.addEventListener("input", () => entry.classList.remove("right"));
		entry.addEventListener("keydown", (event) => {
			if (event.key !== "Enter") return;
			event.preventDefault();
			check();
		});
		this.root.querySelector("#check")?.addEventListener("click", check);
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

	/** Quick check and cases keep the fields they have always been saved in. */
	private keep(task: PracticeTask, bonus: boolean): void {
		const { lesson, progress } = this;
		if (task.id === "quiz") recordQuizAnswer(progress, lesson.id, true);
		else if (task.kind === "choice" && task.id.startsWith("case-")) {
			const values = lesson.cases.map(
				(_, i) => progress.cases[lesson.id]?.[i] ?? "",
			);
			values[Number(task.id.slice(5))] = task.answer;
			submitCaseAnswers(progress, lesson.id, values);
		} else recordSolved(progress, lesson.id, bonus ? "bonus" : "1", task.id);
	}

	/* ---------- 5 Zeigen ---------- */
	private support(): string {
		const { scene, finalLook } = this.studio;
		if (finalLook) return this.picture(finalLook);
		if (scene === "melody") return melodyScene(3);
		if (scene === "rain") return rainScene(6);
		if (scene === "torch") return torchScene({ beat: 3, found: ["what"] });
		return "";
	}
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
		const aloud = lesson.stage === "sprechen";
		const starts =
			number === 1 && studio.starts.length
				? `<div class="starts" role="group" aria-label="Satzanfänge"><span class="small">So kannst du anfangen:</span>${studio.starts.map((s) => `<button type="button" class="word" data-start="${esc(s)}">${esc(s)}</button>`).join("")}</div>`
				: "";
		const support = this.support();
		// The short job comes first; the full task is one tap away.
		this.root.innerHTML = `<div id="row"></div>${number === 2 ? '<p class="row-note" id="bonus-note"><b>Extra</b> Noch ein Text, wenn du magst. Deine Lektion zählt auch ohne ihn.</p>' : ""}<h2>${esc(studio.jobs[number - 1])}</h2><details class="full-task"><summary>Genaue Aufgabe</summary><p class="task-prompt">${esc(task.prompt)}</p></details><div class="${support ? "split" : "plain-piece"}">${support ? `<div class="frame">${support}</div>` : ""}<div class="do">
		${starts}<label class="answer-label" for="draft">${aloud ? "Schreib es auf oder erzähl es jemandem laut." : "Dein Text"}</label><textarea id="draft" data-key="${key}" maxlength="8000" rows="${lesson.stage === "schreiben" ? 8 : 5}">${esc(draft)}</textarea>${this.host.privacyNote()}
		<div class="self-actions"><button type="button" class="button secondary" id="compare" ${canReview(draft) ? "" : "disabled"}>Mit einem Muster vergleichen</button>${aloud ? '<button type="button" class="button secondary" id="told">Ich habe es laut erzählt</button>' : ""}</div></div></div>${this.material()}<div id="comparison"></div><p class="done-mark" id="writing-status" role="status">${this.progress.writingDone.includes(key) ? "Verglichen und selbst eingeschätzt ✓" : ""}</p><div id="card"></div>`;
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
		const open = (told: boolean) => {
			const written = text.value;
			comparison.innerHTML = `<div class="model-answer"><h3>Eine mögliche Lösung</h3><p class="material">${esc(task.model)}</p><fieldset class="rubric"><legend>Hake ab, was dir gelungen ist.</legend>${task.criteria.map((c) => `<label><input type="checkbox" class="criterion">${esc(c)}</label>`).join("")}</fieldset>${told ? "" : '<button type="button" class="button accent" id="accept" disabled>Fertig</button>'}</div>`;
			const boxes = [
				...comparison.querySelectorAll<HTMLInputElement>(".criterion"),
			];
			const accept = comparison.querySelector<HTMLButtonElement>("#accept");
			for (const box of boxes)
				box.addEventListener("change", () => {
					const checks = boxes.map((b) => b.checked);
					if (accept) accept.disabled = !canAccept(text.value, checks);
					else if (checks.every(Boolean))
						status.textContent = "Stark erzählt! Alle drei Punkte sind dabei.";
				});
			accept?.addEventListener("click", () => {
				const printed = isComplete(this.progress, lesson.id);
				if (!confirmWriting(this.progress, lesson.id, number, written)) return;
				status.textContent = "Verglichen und selbst eingeschätzt ✓";
				accept.disabled = true;
				this.host.persist();
				this.frame();
				this.drawTexts();
				this.card(!printed);
			});
		};
		compare.addEventListener("click", () => {
			if (canReview(text.value)) open(false);
		});
		this.root
			.querySelector("#told")
			?.addEventListener("click", () => open(true));
		this.card(false);
	}
	/** The article this lesson adds to the newspaper, or what it still needs. */
	private card(fresh: boolean): void {
		const box = this.root.querySelector<HTMLElement>("#card");
		if (!box) return;
		const { lesson, progress, studio } = this;
		if (isComplete(progress, lesson.id)) {
			box.innerHTML = `<div class="clipping"><p class="eyebrow">Neu in der Pausenpost</p><h3>${esc(studio.headline)}</h3><p>Dein Artikel ist gedruckt. Du findest ihn in der Redaktion.</p></div>${bonusSolved(progress, lesson) ? "" : '<div class="other-star"><p>Ein Stern ist noch offen: der Bonus. Das sind zwei schwerere Aufgaben.</p><button type="button" class="button secondary" id="to-bonus">Zum Bonus</button></div>'}`;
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
		box.innerHTML = `<p class="missing">Für deinen Artikel in der Pausenpost fehlt noch: ${this.missing()}.</p>`;
	}
	/** What the article still waits for; empty once the lesson is finished. */
	private missing(): string {
		const { lesson, progress } = this;
		if (isComplete(progress, lesson.id)) return "";
		const goals = 3 - goalsReached(progress, lesson.id);
		const tasks = tasksOpen(progress, lesson);
		return [
			goals ? `${goals} ${goals === 1 ? "Ziel" : "Ziele"} in der Werkstatt` : "",
			tasks ? `${tasks} ${tasks === 1 ? "Aufgabe" : "Aufgaben"} beim Üben` : "",
			lesson.stage === "schreiben" && !goals && !tasks
				? "dein Text mit Vergleich"
				: "",
		]
			.filter(Boolean)
			.join(" und ");
	}
}
