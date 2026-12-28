import { glide, positions, replay } from "../motion";
import { esc } from "../practice";
import { attempt, mixed, type RoundState } from "./engine";
import { enableDrag } from "./drag";
import { hear, rich, segmentClass, word, langOf } from "./rich";
import type { StudioLesson } from "./types";
import { portrait } from "./people";

export type Tone = "hint" | "good" | "plain";
interface Host {
	body: HTMLElement;
	say: (text: string, tone: Tone) => void;
	changed: (state: RoundState, done: boolean) => void;
}

export function drawRound(
	host: Host,
	studio: StudioLesson,
	round: number,
	state: RoundState,
) {
	const { body } = host;
	const { frames, mark, talk } = studio;
	const buttons = (query: string) =>
		body.querySelectorAll<HTMLButtonElement>(query);
	const reply = (
		item: number,
		element: HTMLElement,
		hint: string,
		zone = item,
	) => {
		const result = attempt(studio, round, state, item, zone);
		if (!result.ok) {
			host.say(hint, "hint");
			replay(element, "shake");
			return;
		}
		const before = positions(body);
		drawRound(host, studio, round, result.state);
		glide(body, before);
		host.changed(result.state, result.done);
		if (!result.done) {
			host.say(round === 0 ? "Passt!" : "Treffer! Such weiter.", "good");
			body
				.querySelector<HTMLElement>(
					"[data-card], [data-segment]:not(:disabled)",
				)
				?.focus({ preventScroll: true });
		}
	};
	if (round === 0) {
		const order = mixed(studio.topic, [0, 1, 2]);
		if (order.every((x, i) => x === i)) order.push(order.shift()!);
		body.innerHTML = `<div class="boxes" style="--count:3">${frames.map((f, i) => `<button type="button" class="zone ${state.includes(i) ? "filled" : ""}" data-zone="${i}" data-role="place"><span class="zone-label">${esc(f.label)}</span><span class="zone-cards">${state.includes(i) ? `<span class="paper-card placed" lang="en" data-move="${i}">${esc(f.term)}</span>` : ""}</span></button>`).join("")}</div>
			<div class="cards" role="group" aria-label="Kärtchen">${order
				.filter((i) => !state.includes(i))
				.map(
					(i) =>
						`<button type="button" class="paper-card" data-card="${i}" data-move="${i}" aria-pressed="false" lang="en" style="--tilt:${i - 1}deg">${esc(frames[i].term)}</button>`,
				)
				.join("")}</div>`;
		let selected: HTMLElement | undefined;
		for (const card of buttons("[data-card]"))
			card.onclick = () => {
				selected = card === selected ? undefined : card;
				for (const c of buttons("[data-card]"))
					c.setAttribute("aria-pressed", String(c === selected));
				body.classList.toggle("choosing", !!selected);
			};
		const put = (card: HTMLElement, zone: HTMLElement) => {
			const i = Number(card.dataset.card);
			body.classList.remove("choosing");
			selected?.setAttribute("aria-pressed", "false");
			selected = undefined;
			reply(
				i,
				card,
				`*${frames[i].term}* gehört zu „${frames[i].label}“.`,
				Number(zone.dataset.zone),
			);
		};
		for (const zone of buttons("[data-zone]"))
			zone.onclick = () => {
				if (selected) put(selected, zone);
				else if (state.length < 3)
					host.say("Wähle zuerst ein Kärtchen.", "plain");
			};
		enableDrag(body, {
			items: "[data-card]",
			targets: "[data-zone]",
			drop: put,
		});
	} else if (round === 1) {
		body.innerHTML = `<div class="sheet text">${mark.segments.map((s, i) => `<button type="button" lang="en" class="${segmentClass(s, state.includes(i))}" data-segment="${i}" ${state.includes(i) ? "disabled" : ""} aria-pressed="${state.includes(i)}">${esc(s)}</button>`).join(" ")}</div>`;
		for (const b of buttons("[data-segment]"))
			b.onclick = () => reply(Number(b.dataset.segment), b, mark.hint);
	} else {
		const answers = [talk.answer, ...talk.wrong];
		body.innerHTML = `${talk.excerpt ? `<p class="excerpt" lang="en">${esc(talk.excerpt)}</p>` : ""}<div class="bubble">${portrait("jay", "think")}<p>${rich(talk.question)}${hear(talk.question.split("*")[1])}</p></div>
		<div class="answers">${mixed(studio.topic + "talk", [0, 1, 2])
			.map(
				(i) =>
					`<button type="button" class="answer ${state.includes(i) ? "right" : ""}" data-reply="${i}" ${state.length ? "disabled" : ""} ${langOf(answers[i])}>${word(answers[i])}</button>`,
			)
			.join("")}</div>`;
		for (const b of buttons("[data-reply]"))
			b.onclick = () => reply(Number(b.dataset.reply), b, talk.tip);
	}
}
