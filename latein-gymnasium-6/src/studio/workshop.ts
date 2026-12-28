// Draws one workshop round and turns touches into moves of the engine.
// Supports optional scene display on PlaceRound and TalkRound so every round
// referencing a map, picture, timeline or myth shows it right beside the task.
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
	tapTarget,
	type TuneState,
	turnControl,
} from "./engine";
import { NAMES, portrait } from "./people";
import {
	bare,
	hear,
	isGerman,
	langOf,
	plain,
	rich,
	segmentClass,
	word,
} from "./rich";
import { type Picture, pictureHtml, setLook } from "./scenes/picture";
import type {
	Control,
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
	picture: Picture;
	say: (text: string, tone: Tone) => void;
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

/* ---------- place: cards into boxes, stones, rows, steps and gaps ---------- */
function zoneHtml(
	round: PlaceRound,
	state: PlaceState,
	index: number,
): string {
	const zone = round.zones[index];
	const cards = round.cards.filter((c) => state.placed[c.id] === zone.id);
	const filled = cards.length > 0;
	const first = filled ? word(cards[0].text) : "";
	if (round.layout === "stones")
		return `<button type="button" class="zone stone ${filled ? "filled" : "blank"}" data-role="${zone.role}" data-zone="${zone.id}"><span class="stone-sense">${rich(zone.label)}</span><span class="stone-body" lang="la"><span class="stem">${esc(zone.stem ?? "")}</span><span class="ending">${filled ? esc(cards[0].text.replace(/^-/, "")) : "?"}</span></span><span class="stone-name">${filled ? rich(zone.reveal ?? "") : ""}</span></button>`;
	if (round.layout === "line")
		return `${zone.fresh ? "<br>" : ""}<span>${rich(zone.label)}</span><button type="button" class="zone gap ${filled ? "filled" : ""}" data-role="${zone.role}" data-zone="${zone.id}" ${filled ? langOf(cards[0].text) : 'aria-label="Lücke"'}>${first}</button>`;
	const inside = cards
		.map(
			(c) =>
				`<span class="paper-card placed" data-move="${c.id}"${langOf(c.text)}>${word(c.text)}</span>`,
		)
		.join("");
	return `<button type="button" class="zone ${filled ? "filled" : ""}" data-role="${zone.role}" data-zone="${zone.id}" style="--n:${index}"><span class="zone-label"><span>${rich(zone.label)}</span></span><span class="zone-cards">${inside}</span></button>`;
}
function drawPlace(host: RoundHost, round: PlaceRound, state: PlaceState): void {
	const { body } = host;
	let selected = "";
	const open = round.cards.filter((c) => !state.placed[c.id]);
	const done = roundDone(round, state);
	const zones = round.zones.map((_, i) => zoneHtml(round, state, i)).join("");
	const field =
		round.layout === "stones"
			? `<div class="wall">${zones}</div>`
			: round.layout === "line"
				? `<p class="sheet gapped">${zones}<span>${rich(round.tail ?? "")}</span></p>`
				: `<div class="${round.layout}" style="--count:${round.zones.length}">${zones}</div>`;
	const tray = `<div class="cards" role="group" aria-label="Kärtchen">${open.map((c, i) => `<button type="button" class="paper-card" data-card="${c.id}" data-move="${c.id}" aria-pressed="false" style="--tilt:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg"${langOf(c.text)}>${word(c.text)}</button>`).join("")}</div>`;
	const scene =
		round.look !== undefined
			? `<div class="frame">${pictureHtml(round.picture ?? host.picture, round.look)}</div>`
			: "";
	body.innerHTML = scene
		? `<div class="split">${scene}<div class="do">${field}${tray}</div></div>`
		: `${field}${tray}`;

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
		if (reached) return;
		const name = round.zones.find((z) => z.id === zone)?.reveal;
		host.say(name ? `Klick! ${name}.` : "Passt!", "good");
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

/* ---------- mark: find places in a text, on a note, in a word ---------- */
function drawMark(host: RoundHost, round: MarkRound, state: MarkState): void {
	const { body } = host;
	const done = roundDone(round, state);
	const button = (i: number): string => {
		const { text } = round.segments[i];
		const on = state.marked.includes(i);
		return `<button type="button" class="${segmentClass(text, on)}" data-segment="${i}"${langOf(text)} ${on ? `aria-label="Gefunden: ${word(text.trim())}"` : ""}>${word(text.trim())}</button>`;
	};
	const inside =
		round.layout === "letters"
			? `<span class="spelled">${round.segments.map((s, i) => `${button(i)}${s.text.endsWith(" ") && i < round.segments.length - 1 ? '</span><span class="spelled">' : ""}`).join("")}</span>`
			: round.segments.map((_, i) => button(i)).join(" ");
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

/* ---------- mixer: words that change the picture ---------- */
export const mixerBeat = (round: MixerRound, state: MixerState): number =>
	round.lines.filter((line, i) => {
		const pick = state.chosen[i];
		return pick !== null && line.options[pick]?.strong;
	}).length;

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
		? `<div class="frame">${pictureHtml(host.picture, look(mixerBeat(round, state)))}</div>`
		: "";
	body.innerHTML = `<div class="${scene ? "split" : ""}">${scene}<div class="mixer do">${round.lines
		.map(
			(line, i) =>
				`<div class="mixer-line" role="group" aria-label="Satz ${i + 1}">${line.before ? `<span>${rich(line.before)}</span>` : ""}${shuffled(
					`${round.title}${i}`,
					line.options,
				)
					.map(
						(k) =>
							`<button type="button" class="word" data-line="${i}" data-option="${k}" aria-pressed="${state.chosen[i] === k}"${langOf(line.options[k].text)}>${word(line.options[k].text)}</button>`,
					)
					.join("")}${line.after ? `<span>${rich(line.after)}</span>` : ""}</div>`,
		)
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

/* ---------- spot: tap matching place in the picture ---------- */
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
	return `<g class="find ${found ? "found" : "waiting"}" role="button" tabindex="0" ${attribute}="${target.id}" aria-label="${word(target.label)}"${langOf(target.label)} transform="translate(${target.x} ${target.y})">${shape('fill="transparent"')}${shape('class="find-ring" fill="none"')}</g>`;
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
	body.innerHTML = `<p class="call" aria-live="polite">${call ? `<b${langOf(call.text)}>${word(call.text)}</b>${isGerman(call.text) ? "" : hear(call.text)}` : `<b lang="la">Optimē!</b>`}</p><div class="frame">${pictureHtml(
		round.picture ?? host.picture,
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

export const controlsHtml = (controls: Control[], setting: number[]): string =>
	controls
		.map(({ label, stops, slider }, i) =>
			slider
				? `<div class="slider"><label for="slide-${i}">${rich(label)}</label><output id="value-${i}" for="slide-${i}"${langOf(stops[setting[i]])}>${word(stops[setting[i]])}</output><button type="button" class="nudge" data-nudge="${i}" data-by="-1" aria-label="${esc(plain(label))}: eins zurück">−</button><input type="range" id="slide-${i}" data-slide="${i}" min="0" max="${stops.length - 1}" step="1" value="${setting[i]}" aria-valuetext="${esc(bare(stops[setting[i]]))}"><button type="button" class="nudge" data-nudge="${i}" data-by="1" aria-label="${esc(plain(label))}: eins weiter">+</button></div>`
				: `<div class="mixer-line" role="group" aria-label="${esc(plain(label))}"><span>${rich(label)}</span>${stops.map((stop, k) => `<button type="button" class="word" data-control="${i}" data-stop="${k}" aria-pressed="${k === setting[i]}"${langOf(stop)}>${word(stop)}</button>`).join("")}</div>`,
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
		slide.setAttribute("aria-valuetext", bare(text));
		const value = root.querySelector(`#value-${i}`);
		if (value) value.innerHTML = word(text);
		turned(i, stop);
	};
	for (const slide of slides)
		slide.addEventListener("input", () => slid(slide));
	for (const nudge of all(root, "[data-nudge]"))
		nudge.addEventListener("click", () => {
			const slide = root.querySelector<HTMLInputElement>(
				`#slide-${nudge.dataset.nudge}`,
			);
			if (!slide) return;
			const next = Math.max(
				Number(slide.min),
				Math.min(Number(slide.max), Number(slide.value) + Number(nudge.dataset.by)),
			);
			if (next === Number(slide.value)) return;
			slide.value = String(next);
			slid(slide);
		});
}

function drawTune(host: RoundHost, round: TuneRound, state: TuneState): void {
	const { body } = host;
	const order = round.orders[state.done];
	body.innerHTML = `<p class="call" aria-live="polite">${order ? rich(order.text) : '<b lang="la">Optimē!</b>'}</p><div class="split"><div class="frame">${pictureHtml(round.picture ?? host.picture, settingLook(round, state.setting))}</div><div class="do"><p class="caption" id="tune-read" role="status">${rich(round.read(state.setting))}</p><div class="mixer">${controlsHtml(round.controls, state.setting)}</div>${order ? '<div class="center"><button type="button" class="button accent" id="tune-check">Prüfen</button></div>' : ""}</div></div><p class="tally" aria-hidden="true">${round.orders.map((_, i) => `<i class="${i < state.done ? "on" : ""}"></i>`).join("")}</p>`;
	let current = state;
	bindControls(body, round.controls, (control, stop) => {
		current = turnControl(round, current, control, stop);
		setLook(body.querySelector(".scene"), settingLook(round, current.setting));
		const read = body.querySelector("#tune-read");
		if (read) read.innerHTML = rich(round.read(current.setting));
		host.changed(current, false);
	});
	body.querySelector("#tune-check")?.addEventListener("click", () => {
		const result = checkOrder(round, current);
		if (!result.ok) {
			host.say(result.say, "hint");
			replay(body.querySelector("#tune-check"), "shake");
			return;
		}
		const reached = roundDone(round, result.state);
		drawTune(host, round, result.state);
		host.changed(result.state, reached);
		if (!reached) host.say("Stimmt! Weiter zur nächsten Vorgabe.", "good");
	});
}

/* ---------- talk: short dialogue with optional picture ---------- */
function drawTalk(host: RoundHost, round: TalkRound, state: TalkState): void {
	const { body } = host;
	const spoken = round.turns
		.slice(0, state.said)
		.flatMap((turn) => {
			const best = turn.options.find((o) => o.strong)!;
			return [
				`<div class="talk-line">${portrait(round.partner)}<p><b class="who">${NAMES[round.partner]}</b><span${langOf(turn.says)}>${word(turn.says)}</span>${isGerman(turn.says) ? "" : hear(turn.says)}</p></div>`,
				`<div class="talk-line mine">${portrait(round.you)}<p><b class="who">${NAMES[round.you]}</b><span${langOf(best.text)}>${word(best.text)}</span>${isGerman(best.text) ? "" : hear(best.text)}</p></div>`,
			];
		})
		.join("");
	const now = round.turns[state.said];
	const open = now
		? `<div class="talk-line">${portrait(round.partner)}<p><b class="who">${NAMES[round.partner]}</b><span${langOf(now.says)}>${word(now.says)}</span>${isGerman(now.says) ? "" : hear(now.says)}</p></div><div class="answers">${shuffled(
				`${round.title}${state.said}`,
				now.options,
			)
				.map(
					(k) =>
						`<button type="button" class="answer" data-reply="${k}"${langOf(now.options[k].text)}>${word(now.options[k].text)}</button>`,
				)
				.join("")}</div>`
		: `<div class="talk-line">${portrait(round.partner)}<p><b class="who">${NAMES[round.partner]}</b><span${langOf(round.last)}>${word(round.last)}</span>${isGerman(round.last) ? "" : hear(round.last)}</p></div>`;
	const scene =
		round.look !== undefined
			? `<div class="frame">${pictureHtml(round.picture ?? host.picture, round.look)}</div>`
			: "";
	const thread = `<div class="talk">${spoken}${open}</div><p class="tally" aria-hidden="true">${round.turns.map((_, i) => `<i class="${i < state.said ? "on" : ""}"></i>`).join("")}</p>`;
	body.innerHTML = scene
		? `<div class="split">${scene}<div class="do">${thread}</div></div>`
		: thread;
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
			host.changed(result.state, reached);
			if (!reached) host.say(result.say, "good");
		});
}
