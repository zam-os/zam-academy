// The step-by-step lesson: Entdecken, Verstehen, Werkstatt, Üben, Zeigen.
// One step is on screen at a time and each can be opened freely.
import { SOURCES, STAGES } from "../curriculum";
import { readLocalScript, waitForLocalEnglishVoice } from "../listening";
import { answerLanguage, renderMaterial } from "../material";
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
	written,
} from "../storage/progress";
import type { Lesson, Level } from "../types";
import { optionsOf, type RoundState, solves, startRound } from "./engine";
import { type Mood, NAMES, portrait, type Who } from "./people";
import { postcard } from "./postcard";
import {
	bare,
	hear,
	isGerman,
	langOf,
	plain,
	rich,
	segmentClass,
	word,
	title,
} from "./rich";
import { pictureHtml, setLook } from "./scenes/picture";
import {
	bonusPages,
	bonusSolved,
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
	type Chip,
	type Explore,
	type PracticeTask,
	type Spot,
	STEPS,
	type StepId,
	type StudioLesson,
} from "./types";
import { stopVoice } from "./voice";
import {
	bindControls,
	bindTarget,
	controlsHtml,
	drawRound,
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
		rounds: [null, null, null],
		found: [],
	};
}
/** After a reset nothing of the old work may stay on the bench. */
export function forgetPlace(): void {
	place = freshPlace("");
}
const isStep = (value: string | null): value is StepId =>
	STEPS.some((s) => s.id === value);

const star = (on: boolean, label: string): string =>
	`<svg class="star ${on ? "on" : ""}" viewBox="0 0 24 24" role="img" aria-label="${label}: ${on ? "geschafft" : "noch offen"}"><path d="M12 2.200l2.900 6.200 6.700.8-5 4.600 1.300 6.700L12 17.200l-5.900 3.300 1.300-6.700-5-4.600 6.700-.8Z"/></svg>`;
export const starsHtml = (stars: [boolean, boolean, boolean]): string =>
	`<span class="stars">${star(stars[0], "Werkstatt")}${star(stars[1], "Aufgaben")}${star(stars[2], "Bonus")}</span>`;

const chipHtml = (chip: Chip, i: number): string =>
	`<span class="chip" data-role="${chip.role}" style="--i:${i}">${chip.label ? `<small>${esc(chip.label)}</small>` : ""}<span${langOf(chip.text)}>${word(chip.text)}</span></span>`;
/** A row of chips, with a speaker button when it holds English words. */
const chipRow = (row: Chip[]): string => {
	const english = row.filter((chip) => !isGerman(chip.text));
	const chips = row.map(chipHtml);
	if (!english.length) return `<div class="chip-row">${chips.join("")}</div>`;
	// The speaker never stands alone on a line: it stays with the last chip.
	const last = `<span class="chip-end">${chips.pop()}${hear(english.map((chip) => chip.text).join(" "))}</span>`;
	return `<div class="chip-row">${chips.join("")}${last}</div>`;
};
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
	if (place.lesson !== lesson.id) place = freshPlace(lesson.id);
	if (isStep(wanted)) place.step = wanted;
	const stage = STAGES.find((s) => s.id === lesson.stage);
	main.innerHTML = `<article class="studio" data-stage="${lesson.stage}"><header class="studio-head"><button type="button" class="text-button" id="back">← Karte</button><div class="studio-title"><p class="eyebrow">${esc(stage?.title ?? "")}</p><h1 lang="en">${title(lesson.title)}</h1></div><div id="stars"></div></header>
	<nav aria-label="Schritte dieser Lektion"><ol class="stepper">${STEPS.map((s, i) => `<li><button type="button" data-step="${s.id}"><i>${i + 1}</i><span>${s.label}</span></button></li>`).join("")}</ol></nav>
	<section class="step" id="step" tabindex="-1"></section>
	<div class="step-nav"><button type="button" class="button secondary" id="step-back">← Zurück</button><button type="button" class="button accent" id="step-next">Weiter</button></div></article>
	<details class="lesson-more"><summary>Lernziel, Quellen und Praxis</summary><p>${esc(lesson.skill)}</p><p>${lesson.speaking ? "Sprich zusätzlich mit einem Partner. Die App nimmt nichts auf und bewertet weder Aussprache noch Flüssigkeit." : "Die App bewertet eigene Texte nicht. Vergleiche sie mit dem Muster oder zeig sie jemandem."}</p><ul class="source-list">${lesson.sourceIds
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
			return [place.task, practiceTasks(this.lesson).length];
		return [0, 1];
	}
	private turn(page: number): void {
		if (place.step === "understand") place.piece = page;
		if (place.step === "workshop") place.round = page;
		if (place.step === "practice") place.task = page;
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
		const lastRequired = requiredPages(lesson).at(-1) ?? 0;
		if (next)
			next.textContent =
				page + 1 < count
					? place.step === "practice" && page === lastRequired
						? "Weiter zum Bonus →"
						: "Weiter →"
					: STEPS[index + 1]
						? `Weiter: ${STEPS[index + 1].label} →`
						: isComplete(progress, lesson.id)
							? "Weiterreisen →"
							: "Zur Karte →";
		const back = this.find("#step-back");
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
	/** Mia and Sam take turns from stop to stop. */
	private get guide(): Who {
		const at = STAGES.findIndex((s) => s.id === this.lesson.stage);
		return at % 2 ? "sam" : "mia";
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
		/** A tap anywhere in the picture does what the next button would do. */
		const tappable = (act: () => void) => {
			const frame = this.root.querySelector<HTMLElement>(".frame");
			frame?.classList.add("tappable");
			frame?.addEventListener("click", act);
		};
		if (way.kind === "beats") {
			stage(
				"0",
				`<div class="center"><button type="button" class="button accent" id="beat">${rich(way.calls[0])}</button></div><p class="caption" id="caption" role="status">${rich(way.captions[0])}</p>`,
			);
			const button = this.root.querySelector<HTMLButtonElement>("#beat");
			const last = way.calls.length;
			let beat = 0;
			const step = () => {
				if (!button) return;
				beat = beat === last ? 0 : beat + 1;
				turn(String(beat), way.captions[beat]);
				button.innerHTML = rich(way.calls[beat] ?? "Noch einmal von vorn");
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
				`<div class="choices tries">${way.options.map((o, i) => `<button type="button" class="word" data-try="${i}" aria-pressed="false"${langOf(o.text)}>${word(o.text)}</button>`).join("")}</div>${line}`,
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
				`<label class="slider ends"><span>${rich(way.from)}</span><input type="range" id="slide" min="0" max="${stops.length - 1}" step="1" value="0" aria-label="${esc(way.label)}"><span>${rich(way.to)}</span></label><p class="caption" id="caption" role="status">${rich(stops[0])}</p>`,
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
				`<p class="caption" id="caption" role="status">${rich(way.read(setting))}</p><div class="mixer">${controlsHtml(way.controls, setting)}</div>`,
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
					if (caption) caption.innerHTML = rich(way.read(setting));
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
						return rest && `<span${langOf(rest)}>${word(rest)}</span>`;
					}
					const end = way.slots[i + 1]?.[0] === "." ? "<span>.</span>" : "";
					return `<span class="swap" role="group" aria-label="Auswahl ${names[i]?.toUpperCase()}">${slot.map((text, k) => `<button type="button" class="word" data-slot="${i}" data-word="${k}" aria-pressed="${k === 0}"${langOf(text)}>${word(text)}</button>`).join("")}${end}</span>`;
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
				turn(look(), reached ? way.say : (way.also?.[look()] ?? ""));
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
			this.root.innerHTML = `${dots}<div class="memo"><div class="memo-card"><h2>Merkkarte</h2><p>${esc(lesson.takeaway)}</p>${portrait(this.guide)}</div></div>`;
			this.bindDots();
			return;
		}
		if (piece.kind === "listen") {
			this.root.innerHTML = `${dots}<h2>${rich(piece.title)}</h2><p class="lead">${rich(piece.text)}</p><div class="ears"><div class="center">${portrait(this.guide)}</div><span class="bars" aria-hidden="true">${Array.from({ length: 13 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</span></div><div class="self-actions center"><button type="button" class="button accent" id="listen">▶ Anhören</button><button type="button" class="button secondary" id="stop-listen">Stoppen</button></div><p class="small center" id="voice-status" role="status"></p><details id="transcript"><summary>Text zum Mitlesen oder Vorlesen</summary><p class="material" lang="${lesson.materialLanguage}">${esc(lesson.material)}</p></details><label class="toggle"><input type="checkbox" id="partner-listened">Jemand hat mir den Text vorgelesen.</label><p class="small" id="listened-status" role="status"></p>`;
			this.bindDots();
			this.bindListening();
			return;
		}
		const rows = piece.chips ?? [];
		const board = rows.length
			? `<div class="board">${rows.map(chipRow).join("")}</div>`
			: "";
		this.root.innerHTML = `${dots}<h2>${rich(piece.title)}</h2><div class="split"><div class="frame">${this.picture(piece.look ?? studio.finalLook)}</div><div class="do"><p class="lead">${rich(piece.text)}</p>${board}</div></div>`;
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
			});
	}

	/* ---------- 3 Werkstatt ---------- */
	private material(): string {
		return `<details class="story"><summary>${rich(this.studio.again)}</summary>${renderMaterial(this.lesson)}</details>`;
	}
	private workshop(): void {
		const { lesson, studio } = this;
		const round = studio.rounds[place.round];
		const done = [1, 2, 3].map((g) =>
			goalReached(this.progress, lesson.id, g),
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
					const fresh = !goalReached(this.progress, lesson.id, number + 1);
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
			const name = dot.getAttribute("aria-label") ?? "";
			if (!dot.classList.contains("on"))
				dot.setAttribute("aria-label", `${name}, geschafft`);
			dot.classList.add("on");
			dot.textContent = "★";
			replay(dot, "pop");
		}
		this.burst(now.length > before ? now[now.length - 1] : dot);
		if (now.length > before) replay(now[now.length - 1], "pop");
	}

	/* ---------- 4 Üben ---------- */
	/** The quick check, tasks 1 and 2 and, set apart, the bonus tasks 3 and 4. */
	private row(): string {
		const { lesson, progress } = this;
		// Whoever solved the whole former level 2 sees the required tasks as done too.
		const finished = tasksSolved(progress, lesson);
		const dot = (page: number): string => {
			const bonus = isBonus(lesson, page);
			const done =
				pageSolved(progress, lesson, page) || (finished && !bonus);
			const name = page
				? `${bonus ? "Bonus, " : ""}Aufgabe ${page}`
				: "Schnellcheck";
			return `<li><button type="button" data-page="${page}" class="${done ? "on" : ""}" ${page === place.task ? 'aria-current="true"' : ""} aria-label="${name}${done ? ", geschafft" : ""}">${done ? "★" : page || "?"}</button></li>`;
		};
		return `<ol class="dots" aria-label="Aufgaben">${requiredPages(lesson).map(dot).join("")}<li class="bonus-word">Bonus</li>${bonusPages(lesson).map(dot).join("")}</ol>`;
	}
	/** Says below the answer that the tasks are done and the bonus is extra. */
	private rowNote(): void {
		const box = this.root.querySelector<HTMLElement>("#row-note");
		const { lesson, progress } = this;
		if (!box || isBonus(lesson, place.task) || !tasksSolved(progress, lesson))
			return;
		const missing = this.missing();
		box.innerHTML = `<p class="row-note"><b>Aufgaben geschafft!</b> ${missing ? `Für deine Postkarte fehlt noch: ${missing}.` : "Deine Postkarte ist fertig."} Der Bonus ist freiwillig.</p>`;
	}
	private taskBody(task: PracticeTask): string {
		if (task.kind === "type")
			return `<form class="typed" id="typed"><input id="short" lang="en" aria-label="Deine Antwort" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120"><button type="submit" class="button accent">Prüfen</button></form>`;
		if (task.kind === "choice")
			return `<div class="answers">${optionsOf(this.lesson.id + task.id, task.answer, task.wrong)
				.map(
					(o) =>
						`<button type="button" class="answer" data-answer="${esc(o)}"${langOf(o)}>${word(o)}</button>`,
				)
				.join("")}</div>`;
		return `<div class="sheet text">${task.segments.map((s, i) => `<button type="button" class="${segmentClass(s)}" data-segment="${i}" aria-pressed="false"${langOf(s)}>${word(s)}</button>`).join(" ")}</div>${task.answers.length > 1 ? '<div class="center"><button type="button" class="button secondary" id="check">Prüfen</button></div>' : ""}`;
	}
	private practice(): void {
		const { lesson } = this;
		const tasks = practiceTasks(lesson);
		place.task = Math.min(place.task, tasks.length - 1);
		const page = place.task;
		const task = tasks[page];
		const bonus = isBonus(lesson, page);
		this.root.innerHTML = `${this.row()}${bonus ? '<p class="row-note" id="bonus-note"><b>Bonus</b> Schwerer und ohne Tipp. Deine Lektion zählt auch ohne ihn.</p>' : ""}<h2 class="question">${rich(task.question)}</h2>${!bonus && task.tip ? `<p class="tip"><b>Tipp</b> ${rich(task.tip)}</p>` : ""}${this.taskBody(task)}<div id="say" class="say-line" role="status"></div><div id="row-note" role="status"></div>${this.material()}`;
		this.bindDots();
		this.rowNote();
		const settle = (right: boolean, pressed: Element | null, hint = "") => {
			if (!right) {
				this.say(
					hint ||
						(!bonus && task.tip
							? "Noch nicht. Schau auf den Tipp und versuch es noch einmal."
							: "Noch nicht. Lies genau nach und versuch es noch einmal."),
					"hint",
				);
				replay(pressed, "shake");
				return;
			}
			this.say(`Richtig! ${task.explain}`, "good");
			if (pageSolved(this.progress, lesson, page)) return;
			recordTask(this.progress, lesson, page);
			this.host.persist();
			this.rowNote();
			keepVisible(this.root.querySelector("#row-note"));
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
		const segments = () => [
			...this.root.querySelectorAll<HTMLElement>(
				'.segment[aria-pressed="true"]',
			),
		];
		for (const segment of this.root.querySelectorAll<HTMLElement>(".segment"))
			segment.addEventListener("click", () => {
				if (task.kind !== "tap") return;
				if (task.answers.length > 1) {
					segment.setAttribute(
						"aria-pressed",
						String(segment.getAttribute("aria-pressed") !== "true"),
					);
					return;
				}
				const right = solves(task, [Number(segment.dataset.segment)]);
				segment.classList.toggle("marked", right);
				settle(right, segment);
			});
		this.root.querySelector("#check")?.addEventListener("click", () => {
			const pressed = segments();
			const right = solves(
				task,
				pressed.map((s) => Number(s.dataset.segment)),
			);
			if (right) for (const s of pressed) s.classList.add("marked");
			settle(right, this.root.querySelector(".sheet"));
		});
	}

	/* ---------- 5 Zeigen ---------- */
	private present(): void {
		const { lesson, studio } = this;
		const task1 = lesson.tasks[1];
		const task2 = lesson.tasks[2];
		const key1 = writingKey(lesson.id, 1);
		const key2 = writingKey(lesson.id, 2);
		const draft1 = this.progress.drafts[key1] ?? "";
		const draft2 = this.progress.drafts[key2] ?? "";
		const done1 = this.progress.writingDone.includes(key1);
		const done2 = this.progress.writingDone.includes(key2);
		const lang1 = answerLanguage(task1);
		const lang2 = answerLanguage(task2);
		const starts = studio.starts.length
			? `<div class="starts" role="group" aria-label="Satzanfänge"><span class="small">So kannst du anfangen:</span>${studio.starts.map((s) => `<button type="button" class="word" data-start="${esc(bare(s))}"${langOf(s)}>${word(s)}</button>`).join("")}</div>`
			: "";
		// The short job comes first; the full task is one tap away. A saved second
		// draft opens its foldout at once so no child's text disappears.
		this.root.innerHTML = `<h2>${rich(studio.jobs[0])}</h2><details class="full-task"><summary>Genaue Aufgabe</summary><p class="task-prompt">${esc(task1.prompt)}</p></details><div class="split"><div class="frame">${this.picture(studio.finalLook)}</div><div class="do">
		${starts}<label class="answer-label" for="draft">${lesson.speaking ? "Sprich laut und schreib auf, was du sagst." : "Dein Text"}</label><textarea id="draft" lang="${lang1}" maxlength="8000" rows="${studio.ownText ? 8 : 5}"></textarea>${this.host.privacyNote()}
		<div class="self-actions"><button type="button" class="button secondary" id="compare" ${canReview(draft1) ? "" : "disabled"}>Mit einem Muster vergleichen</button></div></div></div>${this.material()}<div id="comparison"></div><p class="done-mark" id="writing-status" role="status">${done1 ? "Verglichen und selbst eingeschätzt ✓" : ""}</p>
		<details class="second-text" id="second-text"${draft2 || done2 ? " open" : ""}><summary>Freiwillig: ein zweiter Text</summary><h3>${rich(studio.jobs[1])}</h3><p class="task-prompt" id="task-prompt-2">${esc(task2.prompt)}</p><label class="answer-label" for="draft-2">${lesson.speaking ? "Sprich laut und schreib auf, was du sagst." : "Dein zweiter Text"}</label><textarea id="draft-2" lang="${lang2}" maxlength="8000" rows="${studio.ownText ? 6 : 4}"></textarea>${this.host.privacyNote()}<div class="self-actions"><button type="button" class="button secondary" id="compare-2" ${canReview(draft2) ? "" : "disabled"}>Mit einem Muster vergleichen</button></div><div id="comparison-2"></div><p class="done-mark" id="writing-status-2" role="status">${done2 ? "Verglichen und selbst eingeschätzt ✓" : ""}</p></details>
		<div id="card"></div>`;
		this.bindWriting(1, draft1, {
			text: "#draft",
			compare: "#compare",
			comparison: "#comparison",
			status: "#writing-status",
			accept: "accept",
			starts: true,
		});
		this.bindWriting(2, draft2, {
			text: "#draft-2",
			compare: "#compare-2",
			comparison: "#comparison-2",
			status: "#writing-status-2",
			accept: "accept-2",
			starts: false,
		});
		this.card(false);
	}
	private bindWriting(
		slot: Level,
		draft: string,
		ids: {
			text: string;
			compare: string;
			comparison: string;
			status: string;
			accept: string;
			starts: boolean;
		},
	): void {
		const { lesson } = this;
		const task = lesson.tasks[slot];
		const language = answerLanguage(task);
		const text = this.root.querySelector<HTMLTextAreaElement>(ids.text);
		const compare = this.root.querySelector<HTMLButtonElement>(ids.compare);
		const status = this.root.querySelector<HTMLElement>(ids.status);
		const comparison = this.root.querySelector<HTMLElement>(ids.comparison);
		if (!text || !compare || !status || !comparison) return;
		// Not as markup: the HTML parser drops a line break at the start of a text field.
		text.value = draft;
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
		if (ids.starts)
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
			comparison.innerHTML = `<div class="model-answer"><h3>Eine mögliche Lösung</h3><p class="material" lang="${language}">${esc(task.model)}</p><fieldset class="rubric"><legend>Hake ab, was dir gelungen ist.</legend>${task.criteria.map((c) => `<label><input type="checkbox" class="criterion">${esc(c)}</label>`).join("")}</fieldset><button type="button" class="button accent" id="${ids.accept}" disabled>Fertig</button></div>`;
			const boxes = [
				...comparison.querySelectorAll<HTMLInputElement>(".criterion"),
			];
			const accept = comparison.querySelector<HTMLButtonElement>(`#${ids.accept}`);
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
	/** The postcard this lesson adds to the album, or what it still needs. */
	private card(fresh: boolean): void {
		const box = this.root.querySelector<HTMLElement>("#card");
		if (!box) return;
		const { lesson, progress, studio } = this;
		if (isComplete(progress, lesson.id)) {
			box.innerHTML = `${postcard(lesson, studio)}${bonusSolved(progress, lesson) ? "" : '<div class="other-star"><p>Ein Stern ist noch offen: der Bonus. Das sind zwei schwerere Aufgaben.</p><button type="button" class="button secondary" id="to-bonus">Zum Bonus</button></div>'}`;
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
		const { lesson, progress, studio } = this;
		const goals = 3 - goalsReached(progress, lesson.id);
		const tasks = tasksSolved(progress, lesson)
			? 0
			: requiredPages(lesson).filter(
					(page) => !pageSolved(progress, lesson, page),
				).length;
		const heard = progress.listening[lesson.id];
		const items = [
			goals ? `${goals} ${goals === 1 ? "Ziel" : "Ziele"} in der Werkstatt` : "",
			tasks ? `${tasks} ${tasks === 1 ? "Aufgabe" : "Aufgaben"} beim Üben` : "",
			lesson.listening && !heard?.synthetic && !heard?.partner
				? "einmal zuhören bei „Verstehen“"
				: "",
			studio.ownText &&
			!written(progress, lesson.id, 1) &&
			!written(progress, lesson.id, 2)
				? "dein Text mit Vergleich"
				: "",
		].filter(Boolean);
		if (items.length <= 2) return items.join(" und ");
		return `${items.slice(0, -1).join(", ")} und ${items[items.length - 1]}`;
	}
}
