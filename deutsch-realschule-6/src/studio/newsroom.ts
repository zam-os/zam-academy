// The start page: the "Pausenpost" travels on a river steamer, drawn cut open.
// Each Lernbereich is a room of the ship, and every finished lesson leaves one
// thing in it (a signal flag, a lantern, a bottle post, a letter) and one
// article in the newspaper. Drawn from stored progress only.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { studioLesson } from "./content";
import { figure, NAMES, portrait, type Who } from "./people";

export const ROOMS: Record<string, string> = {
	sprechen: "Funkbrücke",
	lesen: "Lesedeck",
	schreiben: "Flaschenpost-Kajüte",
	sprache: "Wortwerft",
};
export interface NewsroomState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson whose article has just been printed. */
	arrival?: Lesson;
	open: string;
	notice: string;
}

const floor = (colour: string, line: string) =>
	`<path d="M0 236H480V270H0Z" fill="${colour}"/><path d="M0 236H480" stroke="${line}" stroke-width="5"/>`;
/** The river bank that goes by; bridge and shipyard see the same one. */
const river = (x: number, y: number, w: number, h: number) =>
	`<rect x="${x - 7}" y="${y - 7}" width="${w + 14}" height="${h + 14}" rx="14" fill="#33415c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#c3e6f2"/><path d="M${x} ${y + h * 0.6}Q${x + w * 0.25} ${y + h * 0.36} ${x + w * 0.5} ${y + h * 0.58}T${x + w} ${y + h * 0.5}V${y + h * 0.72}H${x}Z" fill="#8cc07c"/><path d="M${x} ${y + h * 0.7}H${x + w}V${y + h - 9}a9 9 0 0 1-9 9H${x + 9}a9 9 0 0 1-9-9Z" fill="#5aa7c4"/><path d="M${x + 14} ${y + h * 0.85}q7-6 14 0t14 0" stroke="#d8f1f8" stroke-width="3" fill="none"/>`;

/** One signal flag for every finished lesson. */
function radioBridge(done: boolean[]): string {
	const colours = ["#e9574b", "#ffd166", "#4f94bd", "#fffdf6"];
	const flags = done
		.map((on, i) => {
			const x = 26 + i * 56;
			const y = 20 + Math.sin(((i + 0.5) / 8) * Math.PI) * 13;
			const shape = `d="M${x} ${y}h40v${i % 3 === 2 ? "36l-20-12-20 12Z" : "34h-40Z"}"`;
			if (!on) return `<path class="gap" ${shape}/>`;
			const inner = [
				`<circle cx="${x + 20}" cy="${y + 17}" r="9" fill="#fffdf6"/>`,
				`<path d="M${x + 20} ${y}v34" stroke="#2f6db5" stroke-width="13"/>`,
				`<path d="M${x} ${y + 12}h40" stroke="#fffdf6" stroke-width="9"/>`,
				`<path d="M${x + 6} ${y + 6}l28 22M${x + 34} ${y + 6}l-28 22" stroke="#c2452f" stroke-width="7"/>`,
			][i % 4];
			return `<g class="gain"><path ${shape} fill="${colours[i % 4]}"/>${inner}</g>`;
		})
		.join("");
	const live = done.some(Boolean);
	return `<rect width="480" height="270" fill="#8db4ba"/><path d="M10 16Q240 48 470 16" fill="none" stroke="#7a5a3a" stroke-width="4"/>${flags}${river(24, 82, 128, 92)}${river(176, 82, 128, 92)}${river(328, 82, 128, 92)}${floor("#a97a52", "#7d5636")}
		<g transform="translate(330 262)"><path d="M0-8V-60" stroke="#6b4232" stroke-width="15"/><path d="M-30 0H30L18-14H-18Z" fill="#6b4232"/><g fill="none" stroke="#8a4a26" stroke-linecap="round"><circle cy="-96" r="40" stroke-width="10"/><path d="M0-152V-40M-56-96H56M-40-136L40-56M40-136L-40-56" stroke-width="7"/></g><circle cy="-96" r="10" fill="#f2b632"/></g>
	<g transform="translate(154 262)">${figure("emre", { mood: live ? "sing" : "happy", glance: 2, right: [48, -100, 62, -118], left: [-44, -92, -26, -76] })}</g>
	<path d="M236 262V178L222 148" stroke="#2f2a3a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="204" y="118" width="26" height="40" rx="13" fill="#4b4660" transform="rotate(-24 217 138)"/>
	<path d="M20 206H98V262H20Z" fill="#5f7d8c"/><path d="M14 196H104V210H14Z" fill="#465f6b"/><g fill="#ffd166"><circle cx="40" cy="230" r="7"/><circle cx="60" cy="230" r="7"/><circle cx="80" cy="230" r="7"/></g><g class="${live ? "on-air" : ""}"><path d="M40 196V182Q40 172 50 172H68Q78 172 78 182V196Z" fill="#5c2b2b"/><circle class="air" cx="59" cy="185" r="8"/></g>`;
}
/** Thirteen paper lanterns over the open deck: seven above, six below. */
function readingDeck(done: boolean[]): string {
	const colours = ["#ffd166", "#f4845f", "#f9b4c4", "#9ad9c0", "#c7b5f0", "#fff0b8"];
	const lanterns = done
		.map((on, i) => {
			const row = i < 7 ? 0 : 1;
			const k = i - row * 7;
			const x = 36 + k * 68 + row * 34;
			const y = 26 + row * 52 + Math.sin(((k + 0.5) / (7 - row)) * Math.PI) * 12;
			const body = `<ellipse cx="${x}" cy="${y + 15}" rx="17" ry="15"`;
			return on
				? `<g class="gain"><circle cx="${x}" cy="${y + 15}" r="27" fill="${colours[i % 6]}" opacity=".28"/>${body} fill="${colours[i % 6]}"/><path d="M${x - 8} ${y + 2}q-6 13 0 26M${x + 8} ${y + 2}q6 13 0 26" fill="none" stroke="#7a3d1e" stroke-width="2" opacity=".5"/><path d="M${x - 7} ${y}h14M${x - 7} ${y + 30}h14" stroke="#7a3d1e" stroke-width="4"/></g>`
				: `${body} class="gap"/>`;
		})
		.join("");
	return `<rect width="480" height="270" fill="#4d4f86"/><path d="M0 96H480V178H0Z" fill="#8d6a9c"/><path d="M0 138H480V178H0Z" fill="#e59a7f"/><circle cx="392" cy="170" r="30" fill="#ffd98a"/><path d="M0 164Q80 138 170 160T340 154T480 162V190H0Z" fill="#54507e"/><path d="M0 184H480V240H0Z" fill="#3f5a8c"/><path d="M352 194h78M368 206h50" stroke="#ffd98a" stroke-width="4" stroke-linecap="round"/>
	<path d="M8 22Q240 54 472 22M8 74Q240 106 472 74" fill="none" stroke="#2f2a4a" stroke-width="3"/>${lanterns}
	<path d="M0 180H480" stroke="#fff6e2" stroke-width="8"/><path d="M0 208H480" stroke="#fff6e2" stroke-width="4"/><path d="M20 180V240M112 180V240M204 180V240M296 180V240M388 180V240M468 180V240" stroke="#fff6e2" stroke-width="6"/>${floor("#a97a52", "#7d5636")}
	<path d="M66 150L118 222H208" fill="none" stroke="#7a3d1e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 148L122 214H206" fill="none" stroke="#e9574b" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M112 262L196 222M122 220L200 262" stroke="#7a3d1e" stroke-width="8" stroke-linecap="round"/>
	<g transform="translate(166 266) scale(.94)">${figure("leila", { seated: true, mood: "happy", glance: 0, left: [-40, -84, -14, -84], right: [36, -84, 10, -84], holds: '<path d="M-30-104L-2-96 26-104V-72L-2-64-30-72Z" fill="#fff8e6"/><path d="M-2-96V-64" stroke="#c9a26a" stroke-width="3"/>' })}</g>
	<g transform="translate(300 262)"><path d="M-26-34H26V-26H-26Z" fill="#fff6e2"/><path d="M-18-26V0M18-26V0" stroke="#fff6e2" stroke-width="6"/><path d="M-20-44h30v10h-30Z" fill="#3c8d8a"/><path d="M-14-54h28v10h-28Z" fill="#f2b632"/></g>`;
}
/** Messages in bottles drift past the big window below the waterline. */
function letterCabin(done: boolean[]): string {
	const spots = [
		[254, 42, -12], [334, 36, 8], [414, 48, -9], [262, 88, 10],
		[344, 84, -10], [422, 98, 12], [264, 134, -8], [346, 130, 9],
	];
	const bottles = done
		.map((on, i) => {
			const [x, y, turn] = spots[i];
			const glass = 'd="M-24-11H8Q14-11 16-5H26V5H16Q14 11 8 11H-24Q-29 11-29 0T-24-11Z"';
			return `<g transform="translate(${x} ${y}) rotate(${turn})">${on ? `<g class="gain"><path ${glass} fill="#d8f5ea" stroke="#eafff8" stroke-width="2.5"/><rect x="-20" y="-6" width="24" height="12" rx="3" fill="#fff3cf"/><path d="M-8-6V6" stroke="#d2423a" stroke-width="4"/><rect x="24" y="-5" width="9" height="10" rx="2" fill="#a5662f"/></g>` : `<path class="gap" ${glass}/>`}</g>`;
		})
		.join("");
	const fish = (x: number, y: number, colour: string, s: number) =>
		`<g transform="translate(${x} ${y}) scale(${s} 1)"><path d="M-14 0Q0-12 16 0Q0 12-14 0ZM-12 0l-12-8v16Z" fill="${colour}"/><circle cx="8" cy="-2" r="2" fill="#22252e"/></g>`;
	return `<rect width="480" height="270" fill="#e7b98f"/><path d="M0 0H480V12H0Z" fill="#b98355"/><rect x="154" y="6" width="318" height="158" rx="34" fill="#7d5636"/><rect x="164" y="16" width="298" height="138" rx="26" fill="#2f8aa6"/><path d="M164 60Q240 40 313 60T462 56V128a26 26 0 0 1-26 26H190a26 26 0 0 1-26-26Z" fill="#21708f"/><path d="M200 152q-8-20 2-34M216 152q8-14 0-26M418 152q-8-16 2-28" stroke="#5fb98a" stroke-width="6" fill="none" stroke-linecap="round"/>${fish(206, 38, "#ffb347", 1)}${fish(304, 110, "#ff8f73", -1)}${fish(400, 136, "#ffd166", 1)}${bottles}
	<path d="M20 40H132M20 92H132" stroke="#8a5a34" stroke-width="8" stroke-linecap="round"/><path d="M28 14h14v22h-14ZM46 18h12v18h-12ZM62 12h16v24h-16ZM84 20h34v16h-34Z" fill="#c8553d"/><path d="M34 66h18v22h-18Z" fill="#3c8d8a"/><path d="M62 70h42v18h-42Z" fill="#fff3cf"/><path d="M62 70l21 11 21-11" fill="none" stroke="#c9a26a" stroke-width="3"/>${floor("#8a5a45", "#6b4232")}
	<g transform="translate(176 268)">${figure("juna", { mood: "happy", glance: 0, left: [-42, -88, -20, -78], right: [42, -88, 20, -78] })}</g>
	<path d="M66 202H456V216H66Z" fill="#fff1e4"/><path d="M84 216V268M438 216V268" stroke="#6b4232" stroke-width="10"/>
	<g transform="translate(146 202)"><path d="M-10 0H92L80-26H2Z" fill="#fffdf6" stroke="#c9b48a" stroke-width="2"/><path d="M12-18h54M8-9h44" stroke="#8b93a7" stroke-width="3"/><path d="M58-6L84-44" stroke="#c2452f" stroke-width="6" stroke-linecap="round"/></g>
	<g transform="translate(98 202)"><path d="M-20-28H20L16 0H-16Z" fill="#4f7fb0"/><path d="M-8-28V-62M2-28V-70M12-28V-58" stroke="#f2b632" stroke-width="6" stroke-linecap="round"/></g>
	<g transform="translate(386 202)"><path d="M-18 0V-34Q-18-44-8-46V-58H8V-46Q18-44 18-34V0Z" fill="#a9dccb"/><path d="M-8-66H8V-56H-8Z" fill="#a5662f"/><path d="M-10-34H10V-8H-10Z" fill="#fff3cf"/></g>`;
}
/** Each lesson puts up one letter; all of them together make a sentence. */
export const MOTTO = ["DIE", "PAUSENPOST", "SCHWIMMT"];
function wordYard(done: boolean[]): string {
	let lesson = 0;
	const blocks = MOTTO.map((row, r) =>
		[...row]
			.map((letter, i) => {
				const on = done[lesson];
				const colour = ["#ffd98a", "#cfe6fb", "#d7efc9", "#f8cfc4"][lesson % 4];
				lesson += 1;
				const x = 24 + i * 41;
				const y = 16 + r * 46;
				return on
					? `<g class="gain"><rect x="${x}" y="${y + 3}" width="36" height="38" rx="6" fill="#00000030"/><rect x="${x}" y="${y}" width="36" height="38" rx="6" fill="${colour}"/><text x="${x + 18}" y="${y + 20}" text-anchor="middle" dominant-baseline="central" font-family="ui-serif, Georgia, serif" font-size="27" font-weight="700" fill="#2a2430">${letter}</text></g>`
					: `<rect class="gap" x="${x}" y="${y}" width="36" height="38" rx="6"/>`;
			})
			.join(""),
	).join("");
	return `<rect width="480" height="270" fill="#4f8587"/><path d="M12 6H468V160H12Z" fill="#35686b"/>${blocks}${floor("#7a6a5a", "#574a3e")}
	<path d="M64 262L84 238H292L312 262" fill="none" stroke="#574a3e" stroke-width="9" stroke-linejoin="round"/>
	<path d="M44 186H334Q322 240 276 244H112Q62 240 44 186Z" fill="#c98f62"/><path d="M52 204H327M66 222H315" stroke="#8a5a34" stroke-width="4"/><path d="M38 180H340V192H38Z" fill="#e9574b"/>
	<g transform="translate(416 266) scale(.82)">${figure("sami", { mood: "happy", glance: -3, left: [-46, -96, -72, -104], holds: '<g transform="translate(-74 -106) rotate(-24)"><path d="M0 14V-34" stroke="#a5662f" stroke-width="8" stroke-linecap="round"/><path d="M-20-48H16V-30H-20Z" fill="#8b93a7"/></g>' })}</g>`;
}
const DRAW: Record<string, (done: boolean[]) => string> = {
	sprechen: radioBridge,
	lesen: readingDeck,
	schreiben: letterCabin,
	sprache: wordYard,
};

const roof = `<svg class="roof" viewBox="0 0 960 150" aria-hidden="true"><g class="ship-smoke" fill="#c9d3dc"><circle cx="742" cy="26" r="13"/><circle cx="770" cy="16" r="17" opacity=".75"/><circle cx="808" cy="14" r="13" opacity=".5"/></g><path d="M706 40H766L772 112H700Z" fill="#c8453a"/><path d="M704 62H768L770 80H702Z" fill="#fff6e2"/><path d="M702 32H770V44H702Z" fill="#33415c"/><path d="M178 112V8" stroke="#7d5636" stroke-width="9" stroke-linecap="round"/><path class="flutter" d="M182 10C206 0 222 20 250 10V46C222 56 206 36 182 46Z" fill="#ffd166"/><path d="M178 28L64 112M178 28L330 112" stroke="#7d5636" stroke-width="3"/><g transform="translate(852 78)"><circle r="21" fill="none" stroke="#b9ab8f" stroke-width="17"/><circle r="21" fill="none" stroke="#fff6e2" stroke-width="13"/><circle r="21" fill="none" stroke="#e9574b" stroke-width="13" stroke-dasharray="16.5 16.5"/></g><path d="M20 112H940M20 88H672M800 88H940" stroke="#8b6a45" stroke-width="5"/><path d="M24 86V112M118 86V112M400 86V112M530 86V112M660 86V112M806 86V112M936 86V112" stroke="#8b6a45" stroke-width="6"/><path d="M0 150V126Q0 110 16 110H944Q960 110 960 126V150Z" fill="#fff6e2"/><path d="M0 132H960V142H0Z" fill="#c8453a"/></svg>`;
const wave = (y: number, height: number) =>
	`M-80 ${y}${`q20-${height} 40 0t40 0`.repeat(14)}V150H-80Z`;
const hull = `<svg class="chassis" viewBox="0 0 960 130" aria-hidden="true"><path d="M0 0H960L930 78Q918 112 880 112H96Q50 112 34 76Z" fill="#33415c"/><path d="M0 0H960L954 16H6Z" fill="#c8453a"/><g fill="#ffe9ad" stroke="#fff6e2" stroke-width="5"><circle cx="110" cy="46" r="14"/><circle cx="190" cy="46" r="14"/><circle cx="270" cy="46" r="14"/><circle cx="350" cy="46" r="14"/><circle cx="430" cy="46" r="14"/><circle cx="510" cy="46" r="14"/></g><g transform="translate(752 58)"><circle r="60" fill="#7d2f28"/><g class="paddle"><path d="M0-54V54M-54 0H54M-38-38L38 38M38-38L-38 38" stroke="#f2b632" stroke-width="9" stroke-linecap="round"/><circle r="38" fill="none" stroke="#f2b632" stroke-width="6"/></g><circle r="10" fill="#fff6e2"/><path d="M-66-2A66 66 0 0 1 66-2" fill="none" stroke="#fff6e2" stroke-width="9"/></g><path class="tide" d="${wave(84, 14)}" fill="#6db7d1"/><path class="tide slow" d="${wave(102, 12)}" fill="#3f8fb0"/></svg>`;

function newspaper(state: NewsroomState): string {
	const finished = state.lessons.filter((l) => state.done(l.id));
	const title = (l: Lesson) => studioLesson(l.id).headline;
	const lead = state.arrival ?? finished[finished.length - 1];
	return `<aside class="paper" aria-label="Deine Ausgabe der Pausenpost"><p class="paper-name">Pausenpost</p><p class="paper-date">Deine Ausgabe · <b>${finished.length}</b> von ${state.lessons.length} Artikeln</p>
	<div class="paper-lead ${lead ? "" : "blank"} ${state.arrival ? "fresh" : ""}"><h2>${lead ? esc(title(lead)) : "Hier steht bald dein erster Artikel."}</h2><i></i><i></i><i></i></div>
	<div class="paper-pages">${state.stages
		.map(
			(stage) =>
				`<div data-stage="${stage.id}"><span>${ROOMS[stage.id]}</span><p>${state.lessons
					.filter((l) => l.stage === stage.id)
					.map((l) => `<i class="${state.done(l.id) ? "on" : ""}"></i>`)
					.join("")}</p></div>`,
		)
		.join("")}</div></aside>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${text}</p></div>`;
/** The first visit introduces the two; a return shows the new article. */
function greeting(state: NewsroomState): string {
	const { arrival, begun, lessons, done } = state;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.stage === arrival.stage)
			.every((l) => done(l.id));
		return `<h1>${whole ? `${ROOMS[arrival.stage]} geschafft!` : "Neu in der Pausenpost!"}</h1><div class="clipping"><p class="eyebrow">${ROOMS[arrival.stage]}</p><h3>${esc(studioLesson(arrival.id).headline)}</h3><p>Dein Artikel zu „${esc(arrival.title)}“ steht in der Zeitung.</p></div>`;
	}
	if (!begun)
		return `<h1>Deine Schülerzeitung</h1>${says("leila", "Ich bin Leila. Unsere Schülerzeitung fährt jetzt Schiff!")}${says("sami", "Und ich bin Sami. Jede fertige Lektion wird ein Artikel. Kommst du an Bord?")}`;
	return "<h1>Deine Schülerzeitung</h1><p>Such dir einen Raum auf dem Schiff aus. Jede fertige Lektion wird ein Artikel.</p>";
}

export function newsroomHtml(state: NewsroomState): string {
	const { stages, lessons, done, next, open, begun, arrival } = state;
	const of = (id: string) => lessons.filter((l) => l.stage === id);
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	return `${state.notice}
	<section class="newsroom"><div class="newsroom-head"><div class="greeting">${greeting(state)}</div><div class="way-on"><button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">${ROOMS[next.stage]}: ${esc(next.title)}</p>` : ""}</div></div>
	<div class="newsroom-grid"><div class="house">${roof}<p class="house-sign">Redaktionsschiff</p><div class="rooms">${stages
		.map((stage) => {
			const flags = of(stage.id).map((l) => done(l.id));
			const count = flags.filter(Boolean).length;
			return `<button type="button" class="room ${count ? "lit" : ""} ${arrival?.stage === stage.id ? "fresh" : ""}" data-stage="${stage.id}" data-room="${stage.id}" aria-pressed="${stage.id === open}"><svg viewBox="0 0 480 270" aria-hidden="true">${DRAW[stage.id]?.(flags) ?? ""}</svg><span class="room-label"><b>${ROOMS[stage.id]}</b><small>${count}/${flags.length}</small><span>${esc(stage.title)}</span></span></button>`;
		})
		.join("")}</div>${hull}</div>${newspaper(state)}</div></section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Räume zeigen</button></div>
	<div class="stages">${stages
		.map((stage) => {
			const own = of(stage.id);
			return `<section class="stage" data-stage="${stage.id}" ${stage.id === open ? "" : "hidden"}><div class="stage-header"><span class="stage-icon" aria-hidden="true">${stage.icon}</span><div><h3>${ROOMS[stage.id]}</h3><span class="small">${esc(stage.title)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong>${state.stars(l)}</span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>`;
}

/** Choosing a room shows its lessons; the list of all rooms stays one tap away. */
export function bindNewsroom(
	main: HTMLElement,
	chosen: (stage: string) => void,
): void {
	const rooms = [...main.querySelectorAll<HTMLElement>("[data-room]")];
	const lists = [...main.querySelectorAll<HTMLElement>(".stage")];
	const every = main.querySelector<HTMLElement>("#all-rooms");
	const show = (stage: string | null) => {
		for (const list of lists)
			list.hidden = stage !== null && list.dataset.stage !== stage;
		for (const room of rooms)
			room.setAttribute("aria-pressed", String(room.dataset.room === stage));
		every?.setAttribute("aria-pressed", String(stage === null));
	};
	for (const room of rooms)
		room.addEventListener("click", () => {
			const stage = room.dataset.room ?? "";
			show(stage);
			chosen(stage);
			main
				.querySelector("#lessons-title")
				?.scrollIntoView({ block: "nearest" });
		});
	every?.addEventListener("click", () =>
		show(
			every.getAttribute("aria-pressed") === "true"
				? (rooms[0]?.dataset.room ?? null)
				: null,
		),
	);
}
