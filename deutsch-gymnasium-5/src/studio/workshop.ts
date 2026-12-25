// Draws one workshop round and turns touches into moves of the engine.
import { calm, glide, positions, replay } from "../motion";
import { esc } from "../practice";
import { enableDrag } from "./drag";
import {
	answerTalk,
	checkOrder,
	chooseOption,
	depart,
	markSegment,
	type MarkState,
	type MixerState,
	moveWagon,
	optionsOf,
	placeCard,
	type PlaceState,
	type RoundState,
	roundDone,
	sentenceOf,
	type ShuntState,
	type SpotState,
	signalFor,
	type TalkState,
	tapTarget,
	type TuneState,
	turnControl,
} from "./engine";
import { NAMES, portrait } from "./people";
import { type Picture, pictureHtml, setLook } from "./scenes/picture";
import { torchScene } from "./scenes/torch";
import { engineSvg, signalSvg, wagonHtml, wheels } from "./scenes/train";
import type {
	Control,
	MarkRound,
	MixerRound,
	PlaceRound,
	Round,
	ShuntRound,
	SpotRound,
	TalkRound,
	Target,
	TuneRound,
	Wagon,
} from "./types";

export type Tone = "good" | "hint" | "plain";
export interface RoundHost {
	body: HTMLElement;
	/** The picture of the lesson, for rounds that change it. */
	picture?: Picture;
	say: (text: string, tone: Tone) => void;
	/** Called after every move that changed the state. */
	changed: (state: RoundState, reached: boolean) => void;
}

const all = <T extends Element = HTMLElement>(
	root: ParentNode,
	selector: string,
): T[] => [...root.querySelectorAll<T>(selector)];

export function drawRound(
	host: RoundHost,
	round: Round,
	state: RoundState,
): void {
	if (round.kind === "place" && state.kind === "place")
		drawPlace(host, round, state);
	else if (round.kind === "mark" && state.kind === "mark")
		drawMark(host, round, state);
	else if (round.kind === "mixer" && state.kind === "mixer")
		drawMixer(host, round, state);
	else if (round.kind === "shunt" && state.kind === "shunt")
		drawShunt(host, round, state);
	else if (round.kind === "spot" && state.kind === "spot")
		drawSpot(host, round, state);
	else if (round.kind === "tune" && state.kind === "tune")
		drawTune(host, round, state);
	else if (round.kind === "talk" && state.kind === "talk")
		drawTalk(host, round, state);
}
/** A round brings a picture of its own or uses the one of the lesson. */
const roundPicture = (
	host: RoundHost,
	own: Picture | undefined,
	look: string,
	inside = "",
): string => {
	const picture = own ?? host.picture;
	return picture ? pictureHtml(picture, look, inside) : "";
};

/* ---------- place: cards into boxes, onto the arc, onto wagons ---------- */
function zoneHtml(
	round: PlaceRound,
	state: PlaceState,
	index: number,
): string {
	const zone = round.zones[index];
	const cards = round.cards.filter((c) => state.placed[c.id] === zone.id);
	const filled = cards.length > 0;
	const inside = cards
		.map(
			(c) =>
				`<span class="paper-card placed" data-move="${c.id}">${esc(c.text)}</span>`,
		)
		.join("");
	if (round.layout === "train") {
		const text = filled && round.replaces ? cards[0].text : zone.label;
		// A wagon without a card of its own stays as it is.
		if (!round.cards.some((c) => c.zone === zone.id))
			return `<span class="zone wagon fixed" data-role="${zone.role}"><span class="wagon-body">${esc(text)}</span>${wheels}</span>`;
		return `<button type="button" class="zone wagon ${filled ? "filled" : "blank"}" data-role="${zone.role}" data-zone="${zone.id}"><span class="wagon-top">${filled ? esc(round.replaces ? zone.label.replace(/\.$/, "") : cards[0].text) : "?"}</span><span class="wagon-body">${esc(text)}</span>${wheels}<span class="wagon-name">${filled && zone.reveal ? esc(zone.reveal) : ""}</span></button>`;
	}
	if (round.layout === "line")
		return `${zone.fresh ? "<br>" : ""}<span>${esc(zone.label)}</span><button type="button" class="zone gap ${filled ? "filled" : ""}" data-role="${zone.role}" data-zone="${zone.id}" aria-label="${filled ? esc(cards[0].text) : "Lücke"}">${filled ? esc(cards[0].text) : ""}</button>`;
	return `<button type="button" class="zone ${filled ? "filled" : ""}" data-role="${zone.role}" data-zone="${zone.id}" style="--n:${index}"><span class="zone-label">${esc(zone.label)}</span><span class="zone-cards">${inside}</span></button>`;
}
function drawPlace(host: RoundHost, round: PlaceRound, state: PlaceState): void {
	const { body } = host;
	let selected = "";
	const open = round.cards.filter((c) => !state.placed[c.id]);
	const done = roundDone(round, state);
	const zones = round.zones.map((_, i) => zoneHtml(round, state, i)).join("");
	const field =
		round.layout === "train"
			? `<div class="railway"><div class="hills" aria-hidden="true"></div><div class="train">${engineSvg}${zones}</div></div>`
			: round.layout === "arc"
				? `<div class="arc ${done ? "complete" : ""}"><svg class="arc-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M2 92C18 88 26 70 40 52S64 14 74 14 88 62 98 86" vector-effect="non-scaling-stroke"/></svg>${zones}</div>`
				: round.layout === "line"
					? `<p class="sheet gapped">${zones}<span>${esc(round.tail ?? "")}</span></p>`
					: `<div class="${round.layout}" style="--count:${round.zones.length}">${zones}</div>`;
	body.innerHTML = `${field}<div class="cards" role="group" aria-label="Kärtchen">${open.map((c, i) => `<button type="button" class="paper-card" data-card="${c.id}" data-move="${c.id}" aria-pressed="false" style="--tilt:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg">${esc(c.text)}</button>`).join("")}</div>`;

	const select = (id: string) => {
		selected = selected === id ? "" : id;
		for (const card of all(body, "[data-card]"))
			card.setAttribute("aria-pressed", String(card.dataset.card === selected));
		body.classList.toggle("choosing", selected !== "");
	};
	const put = (card: string, zone: string) => {
		const result = placeCard(round, state, card, zone);
		if (!result.ok) {
			host.say(result.say, "hint");
			replay(body.querySelector(`[data-card="${card}"]`), "shake");
			return;
		}
		const before = positions(body);
		const reached = roundDone(round, result.state);
		body.classList.remove("choosing");
		drawPlace(host, round, result.state);
		glide(body, before);
		replay(body.querySelector(`[data-zone="${zone}"]`), "pop");
		body.querySelector<HTMLElement>("[data-card]")?.focus({ preventScroll: true });
		host.changed(result.state, reached);
		if (!reached) {
			const name = round.zones.find((z) => z.id === zone)?.reveal;
			host.say(name ? `Passt! Dieser Wagen ist das ${name}.`.replace("das Temporaladverbiale", "eine Zeitangabe: Temporaladverbiale").replace("das Lokaladverbiale", "eine Ortsangabe: Lokaladverbiale") : "Passt!", "good");
		}
	};
	for (const card of all(body, "[data-card]"))
		card.addEventListener("click", () => select(card.dataset.card ?? ""));
	for (const zone of all(body, "[data-zone]"))
		zone.addEventListener("click", () => {
			if (selected) put(selected, zone.dataset.zone ?? "");
			else if (!done) host.say("Wähle zuerst ein Kärtchen aus.", "plain");
		});
	enableDrag(body, {
		items: "[data-card]",
		targets: "[data-zone]",
		drop: (card, zone) => put(card.dataset.card ?? "", zone.dataset.zone ?? ""),
	});
}

/* ---------- mark: find places in a text or on a note ---------- */
/** A letter and the gap behind it; a space behind the letter ends the word. */
function cutHtml(letter: string, index: number, marked: boolean): string {
	const last = letter.endsWith(" ");
	return `<b class="letter">${esc(letter.trim())}</b>${last ? '<span class="word-end"></span>' : `<button type="button" class="cut-gap ${marked ? "marked" : ""}" data-segment="${index}" aria-label="Nach ${esc(letter)} trennen">${marked ? "-" : ""}</button>`}`;
}
function drawMark(host: RoundHost, round: MarkRound, state: MarkState): void {
	const { body } = host;
	const done = roundDone(round, state);
	const cut = round.layout === "cut";
	body.innerHTML = `<div class="sheet ${round.layout}">${round.segments
		.map((segment, i) =>
			cut
				? cutHtml(segment.text, i, state.marked.includes(i))
				: `<button type="button" class="segment ${state.marked.includes(i) ? "marked" : ""}" data-segment="${i}" ${state.marked.includes(i) ? 'aria-label="Gefunden: ' + esc(segment.text) + '"' : ""}>${esc(segment.text)}</button>`,
		)
		.join(cut ? "" : " ")}</div><p class="tally" aria-hidden="true">${Array.from({ length: round.need }, (_, i) => `<i class="${i < state.marked.length ? "on" : ""}"></i>`).join("")}</p>`;
	for (const button of all(body, "[data-segment]"))
		button.addEventListener("click", () => {
			const index = Number(button.dataset.segment);
			if (done && !state.marked.includes(index)) return;
			const result = markSegment(round, state, index);
			if (!result.ok) {
				if (!result.say) return;
				host.say(result.say, "hint");
				replay(button, "shake");
				return;
			}
			const reached = roundDone(round, result.state);
			drawMark(host, round, result.state);
			const again = body.querySelector<HTMLElement>(`[data-segment="${index}"]`);
			again?.focus({ preventScroll: true });
			replay(again, "swipe");
			host.changed(result.state, reached);
			if (!reached) host.say(result.say, "good");
		});
}

/* ---------- mixer: words that change the picture ---------- */
/** How many lines are strong; the picture follows this number. */
export const mixerBeat = (round: MixerRound, state: MixerState): number =>
	round.lines.filter((line, i) => {
		const pick = state.chosen[i];
		return pick !== null && line.options[pick]?.strong;
	}).length;
function drawMixer(host: RoundHost, round: MixerRound, state: MixerState): void {
	const { body } = host;
	const start = mixerBeat(round, state);
	const look = (beat: number) => round.looks?.[Math.min(beat, 3)] ?? "0";
	const scene =
		round.scene === "torch"
			? torchScene({ beat: start })
			: round.scene === "picture" && host.picture
				? pictureHtml(host.picture, look(start))
				: "";
	body.innerHTML = `<div class="${scene ? "split" : ""}">${scene ? `<div class="frame">${scene}</div>` : ""}<div class="mixer do">${round.lines
		.map((line, i) => {
			const order = optionsOf(
				`${round.title}${i}`,
				line.options[0].text,
				line.options.slice(1).map((o) => o.text),
			);
			return `<div class="mixer-line" role="group" aria-label="Satz ${i + 1}">${line.before ? `<span>${esc(line.before)}</span>` : ""}${order
				.map((text) => {
					const k = line.options.findIndex((o) => o.text === text);
					return `<button type="button" class="word" data-line="${i}" data-option="${k}" aria-pressed="${state.chosen[i] === k}">${esc(text)}</button>`;
				})
				.join("")}${line.after ? `<span>${esc(line.after)}</span>` : ""}</div>`;
		})
		.join("")}</div></div>`;
	let current = state;
	const paint = () => {
		for (const button of all(body, "[data-option]")) {
			const line = Number(button.dataset.line);
			const option = Number(button.dataset.option);
			const picked = current.chosen[line] === option;
			button.setAttribute("aria-pressed", String(picked));
			button.classList.toggle(
				"strong",
				picked && round.lines[line].options[option].strong,
			);
		}
		const beat = mixerBeat(round, current);
		const scene = body.querySelector<SVGElement>(".scene");
		if (round.scene === "picture") setLook(scene, look(beat));
		else if (scene) scene.dataset.beat = String(beat);
	};
	paint();
	for (const button of all(body, "[data-option]"))
		button.addEventListener("click", () => {
			const result = chooseOption(
				round,
				current,
				Number(button.dataset.line),
				Number(button.dataset.option),
			);
			current = result.state;
			const reached = roundDone(round, current);
			paint();
			if (!result.ok) replay(button, "shake");
			host.changed(current, reached);
			if (!reached || !result.ok) host.say(result.say, result.ok ? "good" : "hint");
		});
}

/** The options in a mixed, but steady order, with their place in the data. */
const shuffled = (id: string, options: { text: string }[]): number[] =>
	optionsOf(
		id,
		"0",
		options.slice(1).map((_, i) => String(i + 1)),
	).map(Number);

/* ---------- spot: answer in the picture ---------- */
/** A place in a picture that can be tapped or reached by key. */
export const targetHtml = (
	target: Target,
	found: boolean,
	attribute: string,
): string => {
	const r = target.r ?? 52;
	const shape = (more: string) =>
		target.w
			? `<rect x="${-target.w}" y="${-r}" width="${2 * target.w}" height="${2 * r}" rx="12" ${more}/>`
			: `<circle r="${r}" ${more}/>`;
	return `<g class="find ${found ? "found" : "waiting"}" role="button" tabindex="0" ${attribute}="${target.id}" aria-label="${esc(target.label)}" transform="translate(${target.x} ${target.y})">${shape('fill="transparent"')}${shape('class="find-ring" fill="none"')}</g>`;
};
export function bindTarget(target: SVGElement, act: () => void): void {
	target.addEventListener("click", act);
	target.addEventListener("keydown", (event) => {
		if (event.key !== "Enter" && event.key !== " ") return;
		event.preventDefault();
		act();
	});
}
function drawSpot(host: RoundHost, round: SpotRound, state: SpotState): void {
	const { body } = host;
	const hit = round.calls.slice(0, state.found).map((c) => c.target);
	const call = round.calls[state.found];
	body.innerHTML = `<p class="call" aria-live="polite">${call ? `<b>${esc(call.text)}</b>` : `<b>Alles gefunden!</b>`}</p><div class="frame">${roundPicture(
		host,
		round.picture,
		[round.look, ...hit].join(" "),
		round.targets
			.map((t) => targetHtml(t, hit.includes(t.id), "data-spot"))
			.join(""),
	)}</div><p class="tally" aria-hidden="true">${round.calls.map((_, i) => `<i class="${i < state.found ? "on" : ""}"></i>`).join("")}</p>`;
	for (const target of all<SVGElement>(body, "[data-spot]"))
		bindTarget(target, () => {
			if (!call) return;
			const id = target.dataset.spot ?? "";
			const result = tapTarget(round, state, id);
			if (!result.ok) {
				host.say(result.say, "hint");
				return;
			}
			const reached = roundDone(round, result.state);
			drawSpot(host, round, result.state);
			body
				.querySelector<SVGElement>(`[data-spot="${id}"]`)
				?.focus({ preventScroll: true });
			host.changed(result.state, reached);
			if (!reached) host.say("Genau! Weiter geht’s.", "good");
		});
}

/* ---------- tune: a model with controls ---------- */
export const settingLook = (
	way: { controls: Control[]; look?: (setting: number[]) => string },
	setting: number[],
): string =>
	way.look?.(setting) ??
	setting.map((stop, i) => `${way.controls[i].id}${stop}`).join(" ");
/** A long row of stops is a slider with two buttons for single steps. */
export const controlsHtml = (controls: Control[], setting: number[]): string =>
	controls
		.map(({ label, stops, slider }, i) =>
			slider
				? `<div class="slider"><label for="slide-${i}">${esc(label)}</label><output id="value-${i}" for="slide-${i}">${esc(stops[setting[i]])}</output><button type="button" class="nudge" data-nudge="${i}" data-by="-1" aria-label="${esc(label)}: eins zurück">−</button><input type="range" id="slide-${i}" data-slide="${i}" min="0" max="${stops.length - 1}" step="1" value="${setting[i]}" aria-valuetext="${esc(stops[setting[i]])}"><button type="button" class="nudge" data-nudge="${i}" data-by="1" aria-label="${esc(label)}: eins weiter">+</button></div>`
				: `<div class="mixer-line" role="group" aria-label="${esc(label)}"><span>${esc(label)}</span>${stops.map((stop, k) => `<button type="button" class="word" data-control="${i}" data-stop="${k}" aria-pressed="${k === setting[i]}">${esc(stop)}</button>`).join("")}</div>`,
		)
		.join("");
export function bindControls(
	root: HTMLElement,
	controls: Control[],
	turned: (control: number, stop: number) => void,
): void {
	for (const button of all(root, "[data-control]"))
		button.addEventListener("click", () => {
			const i = Number(button.dataset.control);
			for (const other of all(root, `[data-control="${i}"]`))
				other.setAttribute("aria-pressed", String(other === button));
			turned(i, Number(button.dataset.stop));
		});
	const slides = all<HTMLInputElement>(root, "[data-slide]");
	const slid = (slide: HTMLInputElement) => {
		const i = Number(slide.dataset.slide);
		const stop = Number(slide.value);
		const text = controls[i].stops[stop];
		slide.setAttribute("aria-valuetext", text);
		const value = root.querySelector(`#value-${i}`);
		if (value) value.innerHTML = esc(text);
		turned(i, stop);
	};
	for (const slide of slides)
		slide.addEventListener("input", () => slid(slide));
	for (const button of all(root, "[data-nudge]"))
		button.addEventListener("click", () => {
			const slide = slides.find((s) => s.dataset.slide === button.dataset.nudge);
			if (!slide) return;
			const last = controls[Number(button.dataset.nudge)].stops.length - 1;
			const to = Number(slide.value) + Number(button.dataset.by);
			slide.value = String(Math.max(0, Math.min(last, to)));
			slid(slide);
		});
}
function drawTune(host: RoundHost, round: TuneRound, state: TuneState): void {
	const { body } = host;
	const order = round.orders[state.done];
	body.innerHTML = `<p class="call" aria-live="polite"><b>${order ? esc(order.text) : "Alles eingestellt!"}</b></p><div class="split"><div class="frame">${roundPicture(host, round.picture, settingLook(round, state.setting))}</div><div class="do"><p class="caption" id="reading" role="status">${esc(round.read(state.setting))}</p><div class="mixer">${controlsHtml(round.controls, state.setting)}</div><div class="center"><button type="button" class="button accent" data-check ${order ? "" : "hidden"}>Passt so</button></div></div></div><p class="tally" aria-hidden="true">${round.orders.map((_, i) => `<i class="${i < state.done ? "on" : ""}"></i>`).join("")}</p>`;
	let current = state;
	bindControls(body, round.controls, (control, stop) => {
		current = turnControl(round, current, control, stop);
		setLook(
			body.querySelector(".scene"),
			settingLook(round, current.setting),
		);
		const reading = body.querySelector("#reading");
		if (reading) reading.innerHTML = esc(round.read(current.setting));
		host.changed(current, false);
	});
	body.querySelector("[data-check]")?.addEventListener("click", () => {
		const result = checkOrder(round, current);
		if (!result.ok) {
			host.say(result.say, "hint");
			replay(body.querySelector(".frame"), "shake");
			return;
		}
		const reached = roundDone(round, result.state);
		drawTune(host, round, result.state);
		body
			.querySelector<HTMLElement>(".word, input")
			?.focus({ preventScroll: true });
		host.changed(result.state, reached);
		if (!reached) host.say("Genau so! Weiter geht’s.", "good");
	});
}

/* ---------- talk: a conversation with choices ---------- */
function drawTalk(host: RoundHost, round: TalkRound, state: TalkState): void {
	const { body } = host;
	const done = roundDone(round, state);
	const line = (mine: boolean, text: string, fresh = false) =>
		`<div class="talk-line ${mine ? "mine" : ""} ${fresh ? "enter" : ""}">${portrait(mine ? round.you : round.partner)}<p><b class="who">${NAMES[mine ? round.you : round.partner]}</b><span>${esc(text)}</span></p></div>`;
	const reply = (i: number) =>
		round.turns[i].options.find((o) => o.strong)?.text ?? "";
	// While the talk goes on, only the last exchange stays on screen.
	const from = done ? 0 : Math.max(0, state.said - 1);
	const past = round.turns
		.slice(from, state.said)
		.map((t, i) => `${line(false, t.says)}${line(true, reply(from + i))}`)
		.join("");
	const turn = round.turns[state.said];
	body.innerHTML = `<div class="talk">${past}${line(false, turn?.says ?? round.last, true)}</div>${
		turn
			? `<div class="answers">${shuffled(`${round.title}${state.said}`, turn.options)
					.map(
						(k) =>
							`<button type="button" class="answer" data-reply="${k}">${esc(turn.options[k].text)}</button>`,
					)
					.join("")}</div>`
			: ""
	}<p class="tally" aria-hidden="true">${round.turns.map((_, i) => `<i class="${i < state.said ? "on" : ""}"></i>`).join("")}</p>`;
	for (const button of all(body, "[data-reply]"))
		button.addEventListener("click", () => {
			const result = answerTalk(round, state, Number(button.dataset.reply));
			if (!result.ok) {
				button.classList.add("wrong");
				host.say(result.say, "hint");
				replay(button, "shake");
				return;
			}
			const reached = roundDone(round, result.state);
			drawTalk(host, round, result.state);
			body.querySelector<HTMLElement>("[data-reply]")?.focus({ preventScroll: true });
			host.changed(result.state, reached);
			if (!reached) host.say(result.say, "good");
		});
}

/* ---------- shunt: the sentence train ---------- */
const SIGNAL_TEXT = {
	stuck: "Rot! Such das gebeugte Verb. An welcher Stelle steht es, und wo muss es hin?",
	question:
		"So beginnt eine Frage. Für einen Aussagesatz muss genau ein Satzglied vor das Verb.",
	odd: "Das Verb steht richtig, aber der Satz klingt ungewohnt. Lies ihn laut und rück die anderen Wagen zurecht.",
} as const;

export interface YardOptions {
	body: HTMLElement;
	wagons: Wagon[];
	order: string[];
	say: RoundHost["say"];
	reorder: (order: string[]) => void;
	leave: (order: string[]) => void;
	extra?: string;
}
/** The yard itself, used by the first step and by the workshop. */
export function drawYard(yard: YardOptions, selected = ""): void {
	const { body, wagons, order } = yard;
	const signal = signalFor(wagons, order);
	const redraw = (next: string[], keep: string) => {
		const before = positions(body);
		yard.reorder(next);
		drawYard({ ...yard, order: next }, keep);
		glide(body, before);
		body
			.querySelector<HTMLElement>(`[data-wagon="${keep}"]`)
			?.focus({ preventScroll: true });
	};
	const place = order.indexOf(selected);
	body.innerHTML = `<div class="railway"><div class="hills" aria-hidden="true"></div>${signalSvg(signal)}<div class="train">${engineSvg}${order
		.map((id, i) => {
			const wagon = wagons.find((w) => w.id === id) as Wagon;
			return wagonHtml({
				id,
				role: wagon.role,
				text: i === 0 ? wagon.start : wagon.mid,
				first: i === 0,
				selected: id === selected,
			});
		})
		.join("")}</div></div><div class="yard-controls"><button type="button" class="button secondary" data-shift="-1" ${place > 0 ? "" : "disabled"}>← nach vorn</button><button type="button" class="button accent go" data-go>Abfahrt!</button><button type="button" class="button secondary" data-shift="1" ${place >= 0 && place < order.length - 1 ? "" : "disabled"}>nach hinten →</button></div>${yard.extra ?? ""}`;
	for (const wagon of all(body, "[data-wagon]")) {
		const id = wagon.dataset.wagon ?? "";
		wagon.addEventListener("click", () =>
			redraw(order, selected === id ? "" : id),
		);
		wagon.addEventListener("keydown", (event) => {
			const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
			if (!step) return;
			event.preventDefault();
			redraw(moveWagon(order, id, order.indexOf(id) + step), id);
		});
	}
	for (const button of all(body, "[data-shift]"))
		button.addEventListener("click", () =>
			redraw(moveWagon(order, selected, place + Number(button.dataset.shift)), selected),
		);
	enableDrag(body, {
		items: "[data-wagon]",
		targets: "[data-wagon], .engine",
		drop: (item, target) => {
			const id = item.dataset.wagon ?? "";
			const to = target.dataset.wagon ? order.indexOf(target.dataset.wagon) : 0;
			redraw(moveWagon(order, id, to), id);
		},
	});
	body.querySelector("[data-go]")?.addEventListener("click", () => {
		if (signal !== "go") {
			yard.say(
				signal === "stuck" ? SIGNAL_TEXT.stuck : SIGNAL_TEXT[signal],
				"hint",
			);
			replay(body.querySelector(".signal"), "shake");
			return;
		}
		const train = body.querySelector<HTMLElement>(".train");
		if (calm() || !train) {
			yard.leave(order);
			return;
		}
		for (const button of all<HTMLButtonElement>(body, "button"))
			button.disabled = true;
		train.classList.add("departing");
		setTimeout(() => {
			if (train.isConnected) yard.leave(order);
		}, 1500);
	});
}
function drawShunt(host: RoundHost, round: ShuntRound, state: ShuntState): void {
	const slots = Array.from({ length: Math.max(round.need, state.led.length) }, (_, i) => {
		const wagon = round.wagons.find((w) => w.id === state.led[i]);
		return wagon
			? `<li class="on" data-role="${wagon.role}">${esc(wagon.start)} …</li>`
			: "<li>noch frei</li>";
	}).join("");
	let order = state.order;
	drawYard({
		body: host.body,
		wagons: round.wagons,
		order,
		say: host.say,
		reorder: (next) => {
			order = next;
			host.changed({ ...state, order: next }, roundDone(round, state));
		},
		leave: (left) => {
			const result = depart(round, { ...state, order: left });
			const reached = roundDone(round, result.state);
			drawShunt(host, round, result.state);
			host.changed(result.state, reached);
			if (!reached || !result.fresh)
				host.say(
					result.fresh
						? `„${sentenceOf(round.wagons, left)}“ Gute Fahrt!`
						: "Diese Abfahrt gab es schon. Stell ein anderes Satzglied nach vorn.",
					result.fresh ? "good" : "hint",
				);
		},
		extra: `<ol class="departures" aria-label="Abfahrten">${slots}</ol>`,
	});
}
