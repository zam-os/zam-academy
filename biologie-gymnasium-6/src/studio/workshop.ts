// Draws one workshop round and turns touches into moves of the engine.
import { glide, positions, replay } from "../motion";
import { enableDrag } from "./drag";
import {
	type MarkState,
	markSegment,
	type PlaceState,
	placeCard,
	type RoundState,
	roundDone,
	type SpotState,
	tapTarget,
} from "./engine";
import { narrow, rich, segmentClass } from "./rich";
import { type Picture, pictureHtml } from "./scenes/picture";
import type { MarkRound, PlaceRound, Round, SpotRound, Target } from "./types";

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
	else if (round.kind === "spot" && state.kind === "spot")
		drawSpot(host, round, state);
}

/* ---------- place: cards into boxes, onto steps, into pairs ---------- */
function zoneHtml(round: PlaceRound, state: PlaceState, index: number): string {
	const zone = round.zones[index];
	const cards = round.cards.filter((c) => state.placed[c.id] === zone.id);
	const filled = cards.length > 0;
	const inside = cards
		.map(
			(c) =>
				`<span class="paper-card placed" data-move="${c.id}">${rich(c.text)}</span>`,
		)
		.join("");
	return `<button type="button" class="zone ${filled ? "filled" : ""}" data-role="${zone.role}" data-zone="${zone.id}" style="--n:${index}"><span class="zone-label"><span>${narrow(zone.label)}</span></span><span class="zone-cards">${inside}</span></button>`;
}
function drawPlace(
	host: RoundHost,
	round: PlaceRound,
	state: PlaceState,
): void {
	const { body } = host;
	let selected = "";
	const open = round.cards.filter((c) => !state.placed[c.id]);
	const done = roundDone(round, state);
	const zones = round.zones.map((_, i) => zoneHtml(round, state, i)).join("");
	const scene = round.picture
		? `<div class="frame">${pictureHtml(round.picture, round.look ?? "0")}</div>`
		: "";
	// A single card keeps both the prompt and the destinations reachable
	// on a phone. A learner may inspect the rest of the deck in any order.
	let index = 0;
	const deck = () => {
		const card = open[index];
		if (!card) return "";
		return `<div class="deck"><button type="button" class="paper-card" data-card="${card.id}" data-move="${card.id}" aria-pressed="false">${rich(card.text)}</button>${open.length > 1 ? `<button type="button" class="next-card text-button" aria-label="Nächste Karte">↻ ${index + 1}/${open.length}</button>` : ""}</div>`;
	};
	const pieces = `<div class="cards" role="group" aria-label="Kärtchen">${deck()}</div><div class="${round.layout}" style="--count:${round.zones.length}">${zones}</div>`;
	body.innerHTML = scene
		? `<div class="beside">${scene}<div>${pieces}</div></div>`
		: pieces;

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
		body
			.querySelector<HTMLElement>("[data-card]")
			?.focus({ preventScroll: true });
		host.changed(result.state, reached);
		if (reached) return;
		host.say("Passt!", "good");
	};
	const bindCard = () => {
		const el = body.querySelector<HTMLElement>("[data-card]");
		el?.addEventListener("click", () => select(el.dataset.card ?? ""));
		body.querySelector(".next-card")?.addEventListener("click", () => {
			index = (index + 1) % open.length;
			select("");
			body.querySelector(".cards")!.innerHTML = deck();
			bindCard();
			body.querySelector<HTMLElement>("[data-card]")?.focus();
		});
		enableDrag(body, {
			items: "[data-card]",
			targets: "[data-zone]",
			drop: (card, zone) =>
				put(card.dataset.card ?? "", zone.dataset.zone ?? ""),
		});
	};
	bindCard();
	for (const zone of all(body, "[data-zone]"))
		zone.addEventListener("click", () => {
			if (selected) put(selected, zone.dataset.zone ?? "");
			else if (!done) host.say("Wähle zuerst ein Kärtchen aus.", "plain");
		});
}

/* ---------- mark: find places in a text or on a note ---------- */
function drawMark(host: RoundHost, round: MarkRound, state: MarkState): void {
	const { body } = host;
	const done = roundDone(round, state);
	const button = (i: number): string => {
		const { text } = round.segments[i];
		const on = state.marked.includes(i);
		return `<button type="button" class="${segmentClass(text, on)}" data-segment="${i}" ${on ? `aria-label="Gefunden: ${rich(text.trim())}"` : ""}>${rich(text.trim())}</button>`;
	};
	const inside = round.segments.map((_, i) => button(i)).join(" ");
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
			const again = body.querySelector<HTMLElement>(
				`[data-segment="${index}"]`,
			);
			again?.focus({ preventScroll: true });
			replay(again, "swipe");
			host.changed(result.state, reached);
			if (!reached) host.say(result.say, "good");
		});
}

/* ---------- spot: answer a call by tapping the picture ---------- */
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
	return `<g class="find ${found ? "found" : "waiting"}" role="button" tabindex="0" ${attribute}="${target.id}" aria-label="${rich(target.label)}" transform="translate(${target.x} ${target.y})">${shape('fill="transparent"')}${shape('class="find-ring" fill="none"')}</g>`;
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
	body.innerHTML = `<p class="call" aria-live="polite">${call ? `<b>${rich(call.text)}</b>` : "<b>Alles gefunden!</b>"}</p><div class="frame">${pictureHtml(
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
