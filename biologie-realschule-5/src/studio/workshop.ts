// Draws one workshop round and turns touches into moves of the engine.
import { glide, positions, replay } from "../motion";
import { esc } from "../practice";
import { enableDrag } from "./drag";
import {
	answerTalk,
	checkOrder,
	chooseOption,
	type MarkState,
	markSegment,
	type MixerState,
	optionsOf,
	type PlaceState,
	placeCard,
	type RoundState,
	roundDone,
	type SpotState,
	type TalkState,
	type TuneState,
	tapTarget,
	turnControl,
} from "./engine";
import { portrait } from "./people";
import { plain, rich } from "./rich";
import { type Picture, pictureHtml, setLook } from "./scenes/picture";
import type {
	MarkRound,
	MixerRound,
	PlaceRound,
	Round,
	SpotRound,
	TalkRound,
	Target,
	TuneRound,
} from "./types";

export type Tone = "good" | "hint" | "plain";
export interface RoundHost {
	body: HTMLElement;
	/** The picture of the lesson, for rounds that change it. */
	picture: Picture;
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
	else if (round.kind === "spot" && state.kind === "spot")
		drawSpot(host, round, state);
	else if (round.kind === "tune" && state.kind === "tune")
		drawTune(host, round, state);
	else if (round.kind === "talk" && state.kind === "talk")
		drawTalk(host, round, state);
}

/* ---------- place: cards into boxes, steps and rows ---------- */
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
				`<span class="paper-card placed" data-move="${c.id}">${rich(c.text)}</span>`,
		)
		.join("");
	return `<button type="button" class="zone ${filled ? "filled" : ""}" data-role="${zone.role}" data-zone="${zone.id}" style="--n:${index}"><span class="zone-label">${rich(zone.label)}</span><span class="zone-cards">${inside}</span></button>`;
}
function drawPlace(host: RoundHost, round: PlaceRound, state: PlaceState): void {
	const { body } = host;
	let selected = "";
	const open = round.cards.filter((c) => !state.placed[c.id]);
	const done = roundDone(round, state);
	const zones = round.zones.map((_, i) => zoneHtml(round, state, i)).join("");
	const field = `<div class="${round.layout}" style="--count:${round.zones.length}">${zones}</div>`;
	body.innerHTML = `${field}<div class="cards" role="group" aria-label="Kärtchen">${open.map((c, i) => `<button type="button" class="paper-card" data-card="${c.id}" data-move="${c.id}" aria-pressed="false" style="--tilt:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg">${rich(c.text)}</button>`).join("")}</div>`;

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
		if (!reached) host.say("Passt!", "good");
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
function drawMark(host: RoundHost, round: MarkRound, state: MarkState): void {
	const { body } = host;
	const done = roundDone(round, state);
	const inside = round.segments
		.map(({ text }, i) => {
			const on = state.marked.includes(i);
			return `<button type="button" class="segment ${on ? "marked" : ""}" data-segment="${i}" ${on ? `aria-label="Gefunden: ${esc(plain(text))}"` : ""}>${rich(text)}</button>`;
		})
		.join(" ");
	body.innerHTML = `<div class="sheet ${round.layout}">${inside}</div><p class="tally" aria-hidden="true">${Array.from({ length: round.need }, (_, i) => `<i class="${i < state.marked.length ? "on" : ""}"></i>`).join("")}</p>`;
	for (const segment of all(body, "[data-segment]"))
		segment.addEventListener("click", () => {
			const index = Number(segment.dataset.segment);
			if (done && !state.marked.includes(index)) return;
			const result = markSegment(round, state, index);
			if (!result.ok) {
				if (!result.say) return;
				host.say(result.say, "hint");
				replay(segment, "shake");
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

/* ---------- mixer: choices that change the picture ---------- */
/** How many lines are strong; the picture follows this number. */
export const mixerBeat = (round: MixerRound, state: MixerState): number =>
	round.lines.filter((line, i) => {
		const pick = state.chosen[i];
		return pick !== null && line.options[pick]?.strong;
	}).length;
/** The options in a mixed, but steady order, with their place in the data. */
const shuffled = (id: string, options: { text: string }[]): number[] =>
	optionsOf(
		id,
		"0",
		options.slice(1).map((_, i) => String(i + 1)),
	).map(Number);

function drawMixer(host: RoundHost, round: MixerRound, state: MixerState): void {
	const { body } = host;
	const look = (beat: number) => round.looks?.[Math.min(beat, 3)] ?? "0";
	const scene = round.looks
		? `<div class="frame small-frame">${pictureHtml(host.picture, look(mixerBeat(round, state)))}</div>`
		: "";
	body.innerHTML = `${scene}<div class="mixer">${round.lines
		.map(
			(line, i) =>
				`<div class="mixer-line" role="group" aria-label="Auswahl ${i + 1}">${line.before ? `<span>${rich(line.before)}</span>` : ""}${shuffled(
					`${round.title}${i}`,
					line.options,
				)
					.map(
						(k) =>
							`<button type="button" class="word" data-line="${i}" data-option="${k}" aria-pressed="${state.chosen[i] === k}">${rich(line.options[k].text)}</button>`,
					)
					.join("")}${line.after ? `<span>${rich(line.after)}</span>` : ""}</div>`,
		)
		.join("")}</div>`;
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
		setLook(body.querySelector(".scene"), look(mixerBeat(round, current)));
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
			if (!reached || !result.ok)
				host.say(result.say, result.ok ? "good" : "hint");
		});
}

/* ---------- spot: find the place in the picture ---------- */
/** A round place in a picture that can be tapped or reached by key. */
export const targetHtml = (
	target: Target,
	found: boolean,
	attribute: string,
): string =>
	`<g class="find ${found ? "found" : "waiting"}" role="button" tabindex="0" ${attribute}="${target.id}" aria-label="${esc(target.label)}" transform="translate(${target.x} ${target.y})"><circle r="${target.r ?? 52}" fill="transparent"/><circle class="find-ring" r="${target.r ?? 52}" fill="none"/></g>`;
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
	body.innerHTML = `<p class="call" aria-live="polite"><b>${call ? rich(call.text) : "Alles gefunden!"}</b></p><div class="frame">${pictureHtml(
		host.picture,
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
const settingLook = (round: TuneRound, setting: number[]): string =>
	setting.map((stop, i) => `${round.controls[i].id}${stop}`).join(" ");
function drawTune(host: RoundHost, round: TuneRound, state: TuneState): void {
	const { body } = host;
	const order = round.orders[state.done];
	const control = (i: number): string => {
		const { label, stops, slider } = round.controls[i];
		const now = state.setting[i];
		if (slider)
			return `<label class="slider"><span>${rich(stops[0])}</span><input type="range" data-slide="${i}" min="0" max="${stops.length - 1}" step="1" value="${now}" aria-label="${esc(label)}" aria-valuetext="${esc(plain(stops[now]))}"><span>${rich(stops[stops.length - 1])}</span></label>`;
		return `<div class="mixer-line" role="group" aria-label="${esc(label)}"><span>${rich(label)}</span>${stops.map((stop, k) => `<button type="button" class="word" data-control="${i}" data-stop="${k}" aria-pressed="${k === now}">${rich(stop)}</button>`).join("")}</div>`;
	};
	body.innerHTML = `<p class="call" aria-live="polite"><b>${order ? rich(order.text) : "Alles eingestellt!"}</b></p><div class="frame small-frame">${pictureHtml(host.picture, settingLook(round, state.setting))}</div><p class="caption" id="reading" role="status">${rich(round.read(state.setting))}</p><div class="mixer">${round.controls.map((_, i) => control(i)).join("")}</div><div class="center"><button type="button" class="button accent" data-check ${order ? "" : "hidden"}>Passt so</button></div><p class="tally" aria-hidden="true">${round.orders.map((_, i) => `<i class="${i < state.done ? "on" : ""}"></i>`).join("")}</p>`;
	let current = state;
	const turn = (i: number, stop: number) => {
		current = turnControl(round, current, i, stop);
		setLook(
			body.querySelector(".scene"),
			settingLook(round, current.setting),
		);
		const reading = body.querySelector("#reading");
		if (reading) reading.innerHTML = rich(round.read(current.setting));
		for (const button of all(body, `[data-control="${i}"]`))
			button.setAttribute(
				"aria-pressed",
				String(Number(button.dataset.stop) === stop),
			);
		host.changed(current, false);
	};
	for (const button of all(body, "[data-control]"))
		button.addEventListener("click", () =>
			turn(Number(button.dataset.control), Number(button.dataset.stop)),
		);
	for (const slide of all<HTMLInputElement>(body, "[data-slide]"))
		slide.addEventListener("input", () => {
			const i = Number(slide.dataset.slide);
			const stop = Number(slide.value);
			slide.setAttribute("aria-valuetext", plain(round.controls[i].stops[stop]));
			turn(i, stop);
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
		`<div class="talk-line ${mine ? "mine" : ""} ${fresh ? "enter" : ""}">${portrait(mine ? round.you : round.partner)}<p>${rich(text)}</p></div>`;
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
							`<button type="button" class="answer" data-reply="${k}">${rich(turn.options[k].text)}</button>`,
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
