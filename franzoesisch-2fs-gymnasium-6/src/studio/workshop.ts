// Draws one workshop round and turns touches into moves of the engine.
import { calm, glide, positions, replay } from "../motion";
import { esc } from "../practice";
import { enableDrag } from "./drag";
import {
	answerTalk,
	checkOrder,
	chooseOption,
	depart,
	type MarkState,
	markSegment,
	type MixerState,
	moveWagon,
	optionsOf,
	type PlaceState,
	placeCard,
	type RoundState,
	roundDone,
	type ShuntState,
	type SpotState,
	sentenceOf,
	signalFor,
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
	/** The picture of the lesson, for rounds that show or change it. */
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
	else if (round.kind === "shunt" && state.kind === "shunt")
		drawShunt(host, round, state);
	else if (round.kind === "spot" && state.kind === "spot")
		drawSpot(host, round, state);
	else if (round.kind === "tune" && state.kind === "tune")
		drawTune(host, round, state);
	else if (round.kind === "talk" && state.kind === "talk")
		drawTalk(host, round, state);
}

/* ---------- place: cards into boxes, wagons, rows and gaps ---------- */
function zoneHtml(
	round: PlaceRound,
	state: PlaceState,
	index: number,
): string {
	const zone = round.zones[index];
	const cards = round.cards.filter((c) => state.placed[c.id] === zone.id);
	const filled = cards.length > 0;
	const first = filled ? word(cards[0].text) : "";
	if (round.layout === "train")
		return `<button type="button" class="zone wagon ${filled ? "filled" : "blank"}" data-role="${zone.role}" data-zone="${zone.id}"><span class="wagon-top">${rich(zone.label)}</span><span class="wagon-body" lang="fr">${first || "?"}</span>${wheels}</button>`;
	if (round.layout === "line")
		return `${zone.fresh ? "<br>" : ""}<span lang="fr">${esc(zone.label)}</span><button type="button" class="zone gap ${filled ? "filled" : ""}" data-role="${zone.role}" data-zone="${zone.id}" ${filled ? 'lang="fr"' : 'aria-label="Lücke"'}>${first}</button>`;
	const inside = cards
		.map(
			(c) =>
				`<span class="paper-card placed" data-move="${c.id}"${langOf(c.text)}>${word(c.text)}</span>`,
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
	const scene =
		round.look !== undefined
			? `<div class="frame round-frame">${pictureHtml(round.picture ?? host.picture, round.look)}</div>`
			: "";
	const note = round.note
		? `<p class="round-note">${rich(round.note)}</p>`
		: "";
	const field =
		round.layout === "train"
			? `<div class="railway"><div class="hills" aria-hidden="true"></div><div class="train">${engineSvg}${zones}</div></div>`
			: round.layout === "line"
				? `<p class="sheet gapped">${zones}<span lang="fr">${esc(round.tail ?? "")}</span></p>`
				: `<div class="${round.layout}" style="--count:${round.zones.length}">${zones}</div>`;
	const cards = `<div class="cards" role="group" aria-label="Kärtchen">${open.map((c, i) => `<button type="button" class="paper-card" data-card="${c.id}" data-move="${c.id}" aria-pressed="false" style="--tilt:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg"${langOf(c.text)}>${word(c.text)}</button>`).join("")}</div>`;
	body.innerHTML = scene
		? `<div class="split">${scene}<div class="do">${note}${field}${cards}</div></div>`
		: `${note}${field}${cards}`;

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
				`<div class="mixer-line" role="group" aria-label="Satz ${i + 1}">${line.before ? `<span${langOf(line.before)}>${isGerman(line.before) ? rich(line.before.slice(1)) : word(line.before)}</span>` : ""}${shuffled(
					`${round.title}${i}`,
					line.options,
				)
					.map(
						(k) =>
							`<button type="button" class="word" data-line="${i}" data-option="${k}" aria-pressed="${state.chosen[i] === k}"${langOf(line.options[k].text)}>${word(line.options[k].text)}</button>`,
					)
					.join("")}${line.after ? `<span${langOf(line.after)}>${isGerman(line.after) ? rich(line.after.slice(1)) : word(line.after)}</span>` : ""}</div>`,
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

/* ---------- spot: follow a French sentence in the picture ---------- */
export const targetHtml = (
	target: Target,
	found: boolean,
	attribute: string,
): string =>
	`<g class="find ${found ? "found" : "waiting"}" role="button" tabindex="0" ${attribute}="${target.id}" aria-label="${word(target.label)}"${langOf(target.label)} transform="translate(${target.x} ${target.y})"><circle r="${target.r ?? 52}" fill="transparent"/><circle class="find-ring" r="${target.r ?? 52}" fill="none"/></g>`;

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
	body.innerHTML = `<p class="call" aria-live="polite">${call ? `<b lang="fr">${esc(call.text)}</b>${hear(call.text)}` : `<b lang="fr">Bravo !</b>`}</p><div class="frame">${pictureHtml(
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
	body.innerHTML = `<p class="call" aria-live="polite"><b${order ? langOf(order.text) : ""}>${order ? (isGerman(order.text) ? rich(order.text.slice(1)) : word(order.text)) : "Alles eingestellt!"}</b>${order && !isGerman(order.text) ? hear(order.text) : ""}</p><div class="split"><div class="frame">${pictureHtml(round.picture ?? host.picture, settingLook(round, state.setting))}</div><div class="do"><p class="caption" id="reading" role="status">${rich(round.read(state.setting))}</p><div class="mixer">${controlsHtml(round.controls, state.setting)}</div><div class="center"><button type="button" class="button accent" data-check ${order ? "" : "hidden"}>Passt so</button></div></div></div><p class="tally" aria-hidden="true">${round.orders.map((_, i) => `<i class="${i < state.done ? "on" : ""}"></i>`).join("")}</p>`;
	let current = state;
	bindControls(body, round.controls, (control, stop) => {
		current = turnControl(round, current, control, stop);
		setLook(
			body.querySelector(".scene"),
			settingLook(round, current.setting),
		);
		const reading = body.querySelector("#reading");
		if (reading) reading.innerHTML = rich(round.read(current.setting));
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
		`<div class="talk-line ${mine ? "mine" : ""} ${fresh ? "enter" : ""}">${portrait(mine ? round.you : round.partner)}<p><b class="who">${NAMES[mine ? round.you : round.partner]}</b><span${langOf(text)}>${word(text)}</span>${isGerman(text) ? "" : hear(text)}</p></div>`;
	const reply = (i: number) =>
		round.turns[i].options.find((o) => o.strong)?.text ?? "";
	const from = done ? 0 : Math.max(0, state.said - 1);
	const past = round.turns
		.slice(from, state.said)
		.map((t, i) => `${line(false, t.says)}${line(true, reply(from + i))}`)
		.join("");
	const turn = round.turns[state.said];
	const scene =
		round.look !== undefined
			? `<div class="frame round-frame">${pictureHtml(round.picture ?? host.picture, round.look)}</div>`
			: "";
	const dialogue = `<div class="talk">${past}${line(false, turn?.says ?? round.last, true)}</div>${
		turn
			? `<div class="answers">${shuffled(`${round.title}${state.said}`, turn.options)
					.map(
						(k) =>
							`<button type="button" class="answer" data-reply="${k}"${langOf(turn.options[k].text)}>${word(turn.options[k].text)}</button>`,
					)
					.join("")}</div>`
			: ""
	}<p class="tally" aria-hidden="true">${round.turns.map((_, i) => `<i class="${i < state.said ? "on" : ""}"></i>`).join("")}</p>`;
	body.innerHTML = scene
		? `<div class="split">${scene}<div class="do">${dialogue}</div></div>`
		: dialogue;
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
	core: "Rot! Bring Subjekt, Verb und Objekt in die französische Reihenfolge.",
	inside: "Rot! Zeit und Ort stehen vorn oder ganz hinten, nie zwischen den Satzwagen.",
	front: "Gelb! Vorn reicht ein Wagen. Häng den anderen hinten an.",
} as const;

function drawShunt(
	host: RoundHost,
	round: ShuntRound,
	state: ShuntState,
	selected = "",
): void {
	const { body } = host;
	const { wagons } = round;
	const { order } = state;
	const signal = signalFor(round.core, order);
	const slots = round.requiredStarts?.length
		? round.requiredStarts
				.map((id) => {
					const wagon = wagons.find((w) => w.id === id);
					if (!wagon) return "<li>noch frei</li>";
					return state.led.includes(id)
						? `<li class="on" data-role="${wagon.role}" lang="fr">${esc(wagon.start)} …</li>`
						: `<li>Start: <span lang="fr">${esc(wagon.start)}</span> …</li>`;
				})
				.join("")
		: Array.from(
				{ length: Math.max(round.need, state.led.length) },
				(_, i) => {
					const wagon = wagons.find((w) => w.id === state.led[i]);
					return wagon
						? `<li class="on" data-role="${wagon.role}" lang="fr">${esc(wagon.start)} …</li>`
						: "<li>noch frei</li>";
				},
			).join("");
	const redraw = (next: string[], keep: string) => {
		const before = positions(body);
		const moved = { ...state, order: next };
		host.changed(moved, roundDone(round, moved));
		drawShunt(host, round, moved, keep);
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
		.join("")}</div></div><div class="yard-controls"><button type="button" class="button secondary" data-shift="-1" ${place > 0 ? "" : "disabled"}>← nach vorn</button><button type="button" class="button accent go" data-go>Abfahrt!</button><button type="button" class="button secondary" data-shift="1" ${place >= 0 && place < order.length - 1 ? "" : "disabled"}>nach hinten →</button></div><ol class="departures" aria-label="Abfahrten">${slots}</ol>`;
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
			redraw(
				moveWagon(order, selected, place + Number(button.dataset.shift)),
				selected,
			),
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
	const leave = () => {
		const result = depart(round, state);
		const reached = roundDone(round, result.state);
		drawShunt(host, round, result.state);
		host.changed(result.state, reached);
		if (!reached || !result.fresh)
			host.say(
				result.fresh
					? `*${sentenceOf(wagons, order)}* Gute Fahrt!`
					: result.say ||
							"Diese Abfahrt gab es schon. Stell etwas anderes nach vorn.",
				result.fresh ? "good" : "hint",
			);
	};
	body.querySelector("[data-go]")?.addEventListener("click", () => {
		if (signal !== "go") {
			host.say(SIGNAL_TEXT[signal], "hint");
			replay(body.querySelector(".signal"), "shake");
			return;
		}
		const train = body.querySelector<HTMLElement>(".train");
		if (calm() || !train) {
			leave();
			return;
		}
		for (const button of all<HTMLButtonElement>(body, "button"))
			button.disabled = true;
		train.classList.add("departing");
		setTimeout(() => {
			if (train.isConnected) leave();
		}, 1500);
	});
}
