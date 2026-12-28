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
import { type Mood, portrait, type Who } from "./people";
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
	type PracticeTask,
	type Spot,
	STEPS,
	type StepId,
	type StudioLesson,
	type TapTask,
	type WriteTask,
} from "./types";
import { drawRound, drawYard, type Tone } from "./workshop";

export interface StudioHost {
	main: HTMLElement;
	progress: () => Progress;
	persist: () => void;
	navigate: (id?: string) => void;
	privacyNote: () => string;
	/** Keeps the open step in the address so a reload returns to it. */
	address: (step: StepId) => void;
	previous?: Lesson;
	next?: Lesson;
}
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
	`<div class="bubble">${portrait(who, mood)}<p>${esc(text)}</p></div>`;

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
	main.innerHTML = `<div class="lesson-top"><button class="text-button" id="back">← Zur Redaktion</button></div>
	<article class="studio" data-stage="${lesson.stage}"><header class="studio-head"><div><p class="eyebrow">${esc(stage?.title ?? "")}</p><h1>${esc(lesson.title)}</h1></div><div id="stars"></div></header>
	<nav aria-label="Schritte dieser Lektion"><ol class="stepper">${STEPS.map((s, i) => `<li><button type="button" data-step="${s.id}"><i>${i + 1}</i><span>${s.label}</span></button></li>`).join("")}</ol></nav>
	<section class="step" id="step" tabindex="-1"></section>
	<div class="step-nav"><button type="button" class="button secondary" id="step-back">← Zurück</button><button type="button" class="button accent" id="step-next">Weiter</button></div></article>
	<details class="lesson-more"><summary>Lehrplan, Quellen und Praxis</summary><p>${esc(lesson.skill)} ${esc(lesson.lehrplan)}</p>${lesson.extension ? `<p>${esc(lesson.extension)}</p>` : ""}<ul class="source-list">${lesson.sourceIds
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
		if (step === place.step) {
			if (step === "understand") place.piece = 0;
			if (step === "workshop") place.round = 0;
			if (step === "practice") place.task = 0;
			if (step === "show") place.text = 0;
		}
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
			if (top < 0) scrollBy({ top: top - 12, behavior: calm() ? "instant" : "smooth" });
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
		for (const button of this.host.main.querySelectorAll<HTMLElement>("[data-step]")) {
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
							: "Zur Redaktion →";
		const back = this.find("#step-back");
		if (back) back.hidden = index === 0;
	}
	private say(text: string, tone: Tone = "plain"): void {
		const line = this.root.querySelector<HTMLElement>("#say");
		if (!line) return;
		line.className = `say-line ${tone}`;
		line.innerHTML = `${portrait(this.guide, tone === "hint" ? "think" : "happy")}<p>${esc(text)}</p>`;
		replay(line, "speak");
	}
	private get guide(): Who {
		return this.lesson.stage === "sprechen" || this.lesson.stage === "sprache"
			? "emre"
			: "juna";
	}
	/** A star or goal was earned: a short burst of paper snippets. */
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
		else if (studio.scene === "rain") this.discoverRain(head, found);
		else if (studio.scene === "melody") this.discoverMelody(head, found);
		else if (studio.scene === "torch") this.discoverTorch(head, found);
		else this.discoverTrain(head, found);
	}
	private reveal(): void {
		const box = this.root.querySelector<HTMLElement>("#found");
		if (!box || box.innerHTML) return;
		box.innerHTML = `<p>${esc(this.studio.found)}</p>`;
		replay(box, "enter");
	}
	private picture(look: string, inside = ""): string {
		const { picture } = this.studio;
		return picture ? pictureHtml(picture, look, inside) : "";
	}
	/** Set the picture and its caption, and count what was tried. */
	private explore(way: Explore, head: string, found: string): void {
		const stage = (look: string, controls: string, inside = "") => {
			this.root.innerHTML = `${head}<div class="frame">${this.picture(look, inside)}</div>${controls}${found}`;
		};
		const line = '<p class="caption" id="caption" role="status"></p>';
		const turn = (look: string, caption: string) => {
			setLook(this.root.querySelector(".scene"), look);
			const box = this.root.querySelector("#caption");
			if (!box || box.textContent === caption) return;
			box.textContent = caption;
			replay(box, "enter");
		};
		if (way.kind === "beats") {
			stage(
				"0",
				`${line}<div class="center"><button type="button" class="button accent" id="beat">${esc(way.calls[0])}</button></div>`,
			);
			const button = this.root.querySelector<HTMLButtonElement>("#beat");
			const last = way.calls.length;
			let beat = 0;
			button?.addEventListener("click", () => {
				beat = beat === last ? 0 : beat + 1;
				turn(String(beat), way.captions[beat - 1] ?? "");
				button.textContent = way.calls[beat] ?? "Noch einmal von vorn";
				if (beat === last) this.reveal();
			});
			return;
		}
		if (way.kind === "choose") {
			stage(
				"0",
				`<div class="choices tries">${way.options.map((o, i) => `<button type="button" class="word" data-try="${i}" aria-pressed="false">${esc(o.text)}</button>`).join("")}</div>${line}`,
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
				`<label class="slider"><span>${esc(way.from)}</span><input type="range" id="slide" min="0" max="${stops.length - 1}" step="1" value="0" aria-label="${esc(way.label)}"><span>${esc(way.to)}</span></label><p class="caption" id="caption" role="status">${esc(stops[0])}</p>`,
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
		if (way.kind === "words") {
			const picks: number[] = way.slots.map((slot) =>
				Array.isArray(slot) ? 0 : -1,
			);
			const letters = "abcd";
			const slotNames: string[] = [];
			way.slots.forEach((slot, i) => {
				if (Array.isArray(slot))
					slotNames[i] = letters[slotNames.filter(Boolean).length];
			});
			const look = () =>
				picks
					.map((pick, i) => (pick < 0 ? "" : `${slotNames[i]}${pick}`))
					.filter(Boolean)
					.join(" ");
			stage(
				look(),
				`<div class="mixer-line build">${way.slots
					.map((slot, i) =>
						typeof slot === "string"
							? `<span>${esc(slot)}</span>`
							: `<span class="swap" role="group" aria-label="Auswahl ${slotNames[i]?.toUpperCase()}">${slot.map((word, k) => `<button type="button" class="word" data-slot="${i}" data-word="${k}" aria-pressed="${k === 0}">${esc(word)}</button>`).join("")}</span>`,
					)
					.join("")}</div>${line}`,
			);
			for (const button of this.root.querySelectorAll<HTMLElement>("[data-word]"))
				button.addEventListener("click", () => {
					const slot = Number(button.dataset.slot);
					picks[slot] = Number(button.dataset.word);
					for (const other of this.root.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`))
						other.setAttribute("aria-pressed", String(other === button));
					const reached = look() === way.goal;
					turn(look(), reached ? (way.say ?? "Genau so!") : "");
					if (reached) this.reveal();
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
						`<li class="${has(s.id) ? "on" : ""}"><b>${esc(s.ask)}</b> ${has(s.id) ? esc(s.answer) : "…"}</li>`,
				)
				.join("");
		stage(
			["0", ...place.found].join(" "),
			`<ul class="finds" id="finds" aria-live="polite">${list()}</ul>`,
			spots
				.map(
					(s) =>
						`<g class="find ${has(s.id) ? "found" : "waiting"}" role="button" tabindex="0" data-find="${s.id}" aria-label="${esc(s.label)}" transform="translate(${s.x} ${s.y})"><circle r="${s.r ?? 52}" fill="transparent"/><circle class="find-ring" r="${s.r ?? 52}" fill="none"/></g>`,
				)
				.join(""),
		);
		const scene = this.root.querySelector(".scene");
		if (place.found.length === spots.length) this.reveal();
		const discover = (spot: SVGGElement, id: string) => {
			if (has(id)) return;
			place.found.push(id);
			spot.classList.replace("waiting", "found");
			setLook(scene, ["0", ...place.found].join(" "));
			const box = this.root.querySelector("#finds");
			if (box) box.innerHTML = list();
			if (place.found.length === spots.length) this.reveal();
		};
		for (const spot of this.root.querySelectorAll<SVGGElement>("[data-find]")) {
			const id = spot.dataset.find ?? "";
			spot.addEventListener("click", () => discover(spot, id));
			spot.addEventListener("keydown", (event) => {
				if (event.key !== "Enter" && event.key !== " ") return;
				event.preventDefault();
				discover(spot, id);
			});
		}
	}
	private discoverRain(head: string, found: string): void {
		this.root.innerHTML = `${head}<div class="frame">${rainScene(0, 0.15)}</div><label class="slider"><span>Nieselregen</span><input type="range" id="rain" min="5" max="100" value="15" aria-label="Wie stark es regnet"><span>Wolkenbruch</span></label><div id="guess" class="guess" hidden><p>Was macht die Maus jetzt? Tippe auf deine Vermutung.</p><div class="choices">${["Sie bleibt allein im Regen.", "Sie kriecht unter das Blatt.", "Sie läuft davon."].map((t) => `<button type="button" class="word">${t}</button>`).join("")}</div></div>${found}`;
		const scene = this.root.querySelector(".scene");
		const guess = this.root.querySelector<HTMLElement>("#guess");
		this.root.querySelector<HTMLInputElement>("#rain")?.addEventListener("input", (event) => {
			const rain = Number((event.target as HTMLInputElement).value) / 100;
			setRain(scene, 0, rain);
			if (rain > 0.7 && guess?.hidden) {
				guess.hidden = false;
				replay(guess, "enter");
			}
		});
		const buttons = [...(guess?.querySelectorAll("button") ?? [])];
		for (const button of buttons)
			button.addEventListener("click", () => {
				for (const b of buttons)
					b.setAttribute("aria-pressed", String(b === button));
				this.reveal();
			});
	}
	private discoverMelody(head: string, found: string): void {
		// The story itself serves as caption, sentence by sentence.
		const story = this.lesson.material.split(/(?<=\.)\s+/);
		const calls = ["Leila singt los ♪", "Was tut Jona?", "Und was tut Leila?"];
		this.root.innerHTML = `${head}<div class="frame">${melodyScene(0)}</div><p class="caption" id="caption" role="status"></p><div class="center"><button type="button" class="button accent" id="beat">${calls[0]}</button></div>${found}`;
		const scene = this.root.querySelector(".scene");
		const button = this.root.querySelector<HTMLButtonElement>("#beat");
		let beat = 0;
		button?.addEventListener("click", () => {
			beat = beat === 3 ? 0 : beat + 1;
			setBeat(scene, beat);
			button.textContent = calls[beat] ?? "Noch einmal von vorn";
			const caption = this.root.querySelector("#caption");
			if (caption) caption.textContent = story[beat - 1] ?? "";
			replay(caption, "enter");
			if (beat === 3) this.reveal();
		});
	}
	private discoverTorch(head: string, found: string): void {
		const slots = () =>
			FINDS.map((f) => {
				const on = place.found.includes(f.id);
				return `<li class="${on ? "on" : ""}"><b>${f.ask}</b> ${on ? esc(f.answer) : "…"}</li>`;
			}).join("");
		this.root.innerHTML = `${head}<div class="frame">${torchScene({ search: true, found: place.found })}</div><ul class="finds" id="finds" aria-live="polite">${slots()}</ul>${found}`;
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
			spot.addEventListener("click", () => discover(id));
			spot.addEventListener("focus", () => {
				const find = FINDS.find((f) => f.id === id);
				if (find) aimLight(scene, find.x, find.y);
			});
			spot.addEventListener("keydown", (event) => {
				if (event.key !== "Enter" && event.key !== " ") return;
				event.preventDefault();
				discover(id);
			});
		}
	}
	private discoverTrain(head: string, found: string): void {
		this.root.innerHTML = `${head}<div id="yard"></div><div id="say" class="say-line" role="status"></div>${found}`;
		const body = this.root.querySelector<HTMLElement>("#yard");
		if (!body) return;
		const start = ["time", "subject", "verb", "dative", "accusative"];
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
		draw(start);
	}

	/* ---------- 2 Verstehen ---------- */
	private understand(): void {
		const { studio, lesson } = this;
		const total = studio.pieces.length + 1;
		const dots = this.dots(
			place.piece,
			Array.from({ length: total }, () => false),
			"Abschnitt",
		);
		const piece = studio.pieces[place.piece];
		if (!piece) {
			this.root.innerHTML = `${dots}<div class="memo"><div class="memo-card"><h2>Merkkarte</h2><p>${esc(lesson.takeaway)}</p>${portrait(this.guide)}</div></div>`;
			this.bindDots();
			return;
		}
		if (piece.kind === "listen") {
			this.root.innerHTML = `${dots}<h2>${esc(piece.title)}</h2><p class="lead">${esc(piece.text)}</p><div class="frame small-frame">${piece.picture ? (this.studio.scene === "rain" ? rainScene(0) : this.picture(this.studio.finalLook ?? "0")) : `<div class="ears">${portrait("emre")}<span class="bars" aria-hidden="true">${Array.from({ length: 13 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</span></div>`}</div><audio controls preload="none" id="audio" aria-label="${esc(lesson.materialLabel)}" src="${esc(audioOf(lesson.id))}"></audio><details><summary>Hörtext als Text</summary><p class="material">${esc(lesson.material)}</p></details>`;
			const audio = this.root.querySelector<HTMLAudioElement>("#audio");
			const scene = this.root.querySelector(".scene");
			const ears = this.root.querySelector(".ears");
			audio?.addEventListener("timeupdate", () =>
				this.studio.scene === "rain"
					? setRain(scene, beatAt(audio.currentTime))
					: undefined,
			);
			for (const type of ["play", "pause", "ended"])
				audio?.addEventListener(type, () =>
					ears?.classList.toggle("playing", !audio.paused),
				);
			this.bindDots();
			return;
		}
		const rows = piece.chips ?? [];
		const shown = piece.look
			? `<div class="frame small-frame">${this.picture(piece.look)}</div>`
			: "";
		this.root.innerHTML = `${dots}<h2>${esc(piece.title)}</h2><p class="lead">${esc(piece.text)}</p>${shown}<div class="board" ${rows.length ? "" : "hidden"}>${rows.map((row) => `<div class="chip-row">${row.map(chipHtml).join("")}</div>`).join(piece.leads ? '<span class="board-arrow" aria-hidden="true">↓</span>' : "")}</div>`;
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
				.map((o) => `<button type="button" class="answer">${esc(o)}</button>`)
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
		const settle = (right: boolean, pressed: Element | null, close = "") => {
			if (!right) {
				const help = bonus
					? task.tip
					: "Schau auf den Tipp und versuch es noch einmal.";
				this.say(`${close || "Noch nicht."} ${help}`, "hint");
				replay(pressed, "shake");
				return;
			}
			this.say(`Richtig! ${task.explain}`, "good");
			if (taskSolved(this.progress, lesson, page)) return;
			if (task.id === "quiz") recordQuizAnswer(this.progress, lesson.id, true);
			else if (task.id.startsWith("case-")) {
				const values = lesson.cases.map(
					(_, i) => this.progress.cases[lesson.id]?.[i] ?? "",
				);
				values[Number(task.id.slice(5))] = (task as { answer: string }).answer;
				submitCaseAnswers(this.progress, lesson.id, values);
			} else
				recordSolved(this.progress, lesson.id, bonus ? "bonus" : "1", task.id);
			this.host.persist();
			this.drawRow();
			this.rowNote();
			this.earned();
		};
		for (const button of this.root.querySelectorAll<HTMLElement>(".answer"))
			button.addEventListener("click", () => {
				const right = solves(task, button.textContent ?? "");
				button.classList.add(right ? "right" : "wrong");
				settle(right, button);
			});
		if (task.kind === "write") this.bindEntry(task, settle);
		else if (task.kind !== "choice") this.bindSegments(task, settle);
	}
	private bindEntry(
		task: WriteTask,
		settle: (right: boolean, pressed: Element | null, close?: string) => void,
	): void {
		const entry = this.root.querySelector<HTMLTextAreaElement>("#entry");
		if (!entry) return;
		const check = () => {
			if (!entry.value.trim()) {
				this.say("Schreib zuerst deine Antwort in das Feld.", "hint");
				return;
			}
			const right = solves(task, entry.value);
			entry.classList.toggle("right", right);
			settle(right, entry, nearly(task, entry.value));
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
	private bindSegments(
		task: TapTask | OrderTask,
		settle: (right: boolean, pressed: Element | null) => void,
	): void {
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

	/* ---------- 5 Zeigen ---------- */
	private support(): string {
		if (this.studio.finalLook)
			return `<div class="frame small-frame">${this.picture(this.studio.finalLook)}</div>`;
		if (this.studio.scene === "rain")
			return `<div class="strip">${[
				[0, "Problem"],
				[2, "Handlung"],
				[6, "Ausgang"],
			]
				.map(([beat, label]) => `<figure>${rainScene(Number(beat))}<figcaption>${label}</figcaption></figure>`)
				.join("")}</div>`;
		if (this.studio.scene === "melody")
			return `<div class="frame small-frame">${melodyScene(3)}</div>`;
		if (this.studio.scene === "torch")
			return `<div class="frame small-frame">${torchScene({ beat: 3, found: ["what"] })}</div>`;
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
		const { lesson } = this;
		const number: TextNumber = place.text ? 2 : 1;
		const task = lesson.tasks[number];
		const key = writingKey(lesson.id, number);
		const draft = this.progress.drafts[key] ?? "";
		const aloud = lesson.stage === "sprechen";
		this.root.innerHTML = `<div id="row"></div>${number === 2 ? '<p class="row-note" id="bonus-note"><b>Extra</b> Noch ein Text, wenn du magst. Deine Lektion zählt auch ohne ihn.</p>' : ""}<p class="task-prompt lead">${esc(task.prompt)}</p>${this.support()}${this.material()}
		<label class="answer-label" for="draft">${aloud ? "Schreib es auf oder erzähl es jemandem laut." : "Dein Text"}</label><textarea id="draft" data-key="${key}" maxlength="8000" rows="${lesson.stage === "schreiben" ? 8 : 4}">${esc(draft)}</textarea>${this.host.privacyNote()}
		<div class="self-actions"><button type="button" class="button secondary" id="compare" ${canReview(draft) ? "" : "disabled"}>Mit einem Muster vergleichen</button>${aloud ? '<button type="button" class="button secondary" id="told">Ich habe es laut erzählt</button>' : ""}</div><div id="comparison"></div><p class="done-mark" id="writing-status" role="status">${this.progress.writingDone.includes(key) ? "Verglichen und selbst eingeschätzt ✓" : ""}</p><div id="clipping"></div>`;
		this.drawTexts();
		const text = this.root.querySelector<HTMLTextAreaElement>("#draft");
		const compare = this.root.querySelector<HTMLButtonElement>("#compare");
		const status = this.root.querySelector<HTMLElement>("#writing-status");
		const comparison = this.root.querySelector<HTMLElement>("#comparison");
		if (!text || !compare || !status || !comparison) return;
		text.addEventListener("input", () => {
			updateDraft(this.progress, lesson.id, number, text.value);
			compare.disabled = !canReview(text.value);
			comparison.innerHTML = "";
			status.textContent = "";
			this.host.persist();
			this.frame();
			this.drawTexts();
		});
		const open = (told: boolean) => {
			const compared = text.value;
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
				if (!confirmWriting(this.progress, lesson.id, number, compared)) return;
				status.textContent = "Verglichen und selbst eingeschätzt ✓";
				accept.disabled = true;
				this.host.persist();
				this.frame();
				this.drawTexts();
				this.clipping(!printed);
			});
		};
		compare.addEventListener("click", () => {
			if (canReview(text.value)) open(false);
		});
		this.root.querySelector("#told")?.addEventListener("click", () => open(true));
		this.clipping(false);
	}
	/** The article this lesson adds to the newspaper, or what it still needs. */
	private clipping(fresh: boolean): void {
		const box = this.root.querySelector<HTMLElement>("#clipping");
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
