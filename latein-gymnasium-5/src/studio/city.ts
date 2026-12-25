// The start page: Rome is being built. Each stage is a building site in the
// city. With every finished lesson its building grows by one layer, a house
// moves in nearby and a mosaic joins the hall. Drawn from stored progress.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { studioLesson } from "./content";
import { mosaic } from "./mosaic";
import { figure, NAMES, portrait, type Who } from "./people";
import { rich } from "./rich";
import { at } from "./scenes/picture";
import { cypress, pine } from "./scenes/rome";
import { SITES } from "./sites";

export interface CityState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just added its layer. */
	arrival?: Lesson;
	open: string;
	notice: string;
	levelSelect: string;
}
const [WIDTH, HEIGHT] = [420, 440];

/** Where the houses of a stage stand, one for each lesson. */
const HOUSES: Record<string, [number, number][]> = {
	"klang-wortschatz": [[316, 314], [292, 314], [336, 314], [272, 314], [312, 294], [358, 330]],
	"nomina-formen": [[180, 54], [180, 74], [88, 130], [68, 130], [200, 62], [200, 42]],
	"verben-zeiten": [[124, 286], [148, 286], [104, 286], [168, 286], [84, 296], [188, 300]],
	"satzbau-kasus": [[276, 62], [336, 130], [276, 38], [276, 82], [364, 130], [316, 130]],
	"rom-topografie": [[356, 162], [336, 162], [376, 162], [316, 162], [348, 270]],
	"gesellschaft-alltag": [[236, 82], [212, 82], [256, 82], [240, 62], [220, 62]],
	"religion-mythos": [[140, 130], [112, 130], [160, 130], [204, 190], [84, 240]],
	"text-methodik": [[248, 198], [224, 198], [268, 194], [244, 318], [220, 318]],
};
const house = (i: number): string =>
	`<path d="M-9 0V-11H9V0Z" fill="${["#f7e6c4", "#f1d3a5", "#fbf0d8"][i % 3]}"/><path d="M-11-11L0-19 11-11Z" fill="${["#c8694a", "#b5563a", "#d98452"][(i + 1) % 3]}"/><path d="M-3 0V-6H3V0Z" fill="#7d5128"/>`;
/** Hills, river, wall and the Via Appia. */
const ground = `<defs><linearGradient id="land" x2="0" y2="1"><stop stop-color="#cfdc9f"/><stop offset="1" stop-color="#e3cf98"/></linearGradient></defs><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#land)"/><path d="M92 20C180-6 330 6 394 50 430 130 414 260 392 310 360 372 330 392 262 404 180 412 110 404 76 372 96 300 104 250 92 196 70 140 60 70 92 20Z" fill="#ecd9a8"/><g fill="#d9c48c">${[
	[136, 214, 62, 24],
	[240, 282, 64, 24],
	[348, 232, 62, 22],
	[344, 96, 62, 22],
	[114, 96, 60, 20],
	[236, 158, 58, 18],
]
	.map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`)
	.join("")}</g><path d="M92 20C180-6 330 6 394 50 430 130 414 260 392 310 360 372 330 392 262 404 180 412 110 404 76 372" fill="none" stroke="#b98f56" stroke-width="7" stroke-dasharray="16 5"/><path d="M304 392C290 340 262 300 236 176" fill="none" stroke="#f8edcf" stroke-width="7" stroke-linecap="round"/><path d="M304 392L344 440" stroke="#f8edcf" stroke-width="10"/><path d="M70-10C50 30 22 90 30 134 44 168 72 190 68 236 60 280 20 330 32 450" fill="none" stroke="#5aa9d6" stroke-width="27"/><path d="M70-10C50 30 22 90 30 134 44 168 72 190 68 236 60 280 20 330 32 450" fill="none" stroke="#a9dcef" stroke-width="3" stroke-dasharray="18 26" class="stream"/><path d="M66 204C74 212 74 226 67 236 60 226 60 214 66 204Z" fill="#cfdc9f" stroke="#fff" stroke-width="2"/>${[
	[188, 150],
	[296, 214],
	[396, 206],
	[180, 262],
	[60, 330],
	[288, 176],
	[390, 380],
]
	.map(([x, y], i) => at(x, y, i % 2 ? pine : cypress, 0.2))
	.join("")}`;

/** A building as far as its lessons are finished; the rest is a faint plan. */
function building(id: string, share: number, before: number): string {
	const { at: place, art, height } = SITES[id];
	const h = (part: number) => Math.round(height * part * 10) / 10;
	const layer = (name: string, from: number, to: number, extra = "") =>
		to > from
			? `<clipPath id="${name}-${id}"><rect x="-64" y="${-h(to) - (to === 1 ? 6 : 0)}" width="128" height="${h(to - from) + (to === 1 ? 6 : 0) + (from ? 0.4 : 4)}"/></clipPath><g class="${extra}"><g clip-path="url(#${name}-${id})">${art}</g></g>`
			: "";
	const y = -h(share);
	const scaffold =
		share > 0 && share < 1
			? `<g stroke="#8a5a2b" stroke-width="2.500" stroke-linecap="round"><path d="M-58 0V${y - 13}M58 0V${y - 13}M-62 ${y}H-46M46 ${y}H62"/><path d="M-62 ${y - 11}H62" stroke-width="2"/></g>`
			: "";
	const flag =
		share === 1
			? `<g transform="translate(0 ${-height})"><path d="M0 0V-20" stroke="#5c4632" stroke-width="2.500"/><path class="flutter" d="M1-20L18-15 1-9Z" fill="#b8332a"/></g>`
			: "";
	return at(
		place[0],
		place[1],
		`<path d="M-58 3H58" stroke="#a8875a" stroke-width="7" stroke-linecap="round" opacity=".7"/><g opacity=".2" class="plan">${art}</g>${layer("old", 0, before)}${layer("new", before, share, "drop")}${scaffold}${flag}`,
	);
}
function map(state: CityState): string {
	const { stages, lessons, done, next, open, arrival } = state;
	const own = stages.map((stage) => lessons.filter((l) => l.stage === stage.id));
	const share = own.map((ls) => ls.filter((l) => done(l.id)).length / ls.length);
	const here = next?.stage ?? stages[stages.length - 1].id;
	const homes = stages
		.flatMap((stage, i) =>
			own[i].map((lesson, k) => ({ lesson, i: i * 6 + k, at: HOUSES[stage.id][k] })),
		)
		.filter(({ lesson, at: place }) => place && done(lesson.id))
		.sort((a, b) => a.at[1] - b.at[1])
		.map(({ lesson, i, at: [x, y] }) =>
			at(x, y, `<g class="${lesson.id === arrival?.id ? "drop" : ""}">${house(i)}</g>`),
		)
		.join("");
	const works = stages
		.map((stage, i) => {
			const fresh = arrival?.stage === stage.id ? 1 / own[i].length : 0;
			return { y: SITES[stage.id].at[1], art: building(stage.id, share[i], share[i] - fresh) };
		})
		.sort((a, b) => a.y - b.y)
		.map(({ art }) => art)
		.join("");
	const [hx, hy] = SITES[here].at;
	const pair = `<g class="here">${at(hx - 46, hy + 14, figure("lucia"), 0.21)}${at(hx - 28, hy + 16, figure("marcus"), 0.21)}</g>`;
	const pins = stages
		.map((stage, i) => {
			const { at: place, height, name } = SITES[stage.id];
			const count = own[i].filter((l) => done(l.id)).length;
			const box = [
				((place[0] - 56) / WIDTH) * 100,
				((place[1] - height - 4) / HEIGHT) * 100,
				(112 / WIDTH) * 100,
				((height + 10) / HEIGHT) * 100,
			].map((n) => n.toFixed(1));
			return `<button type="button" class="site ${share[i] === 1 ? "full" : ""}" data-stage="${stage.id}" data-room="${stage.id}" aria-pressed="${stage.id === open}" style="left:${box[0]}%;top:${box[1]}%;width:${box[2]}%;height:${box[3]}%"><span>${name} <small>${count}/${own[i].length}</small></span></button>`;
		})
		.join("");
	return `<div class="map"><svg viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true">${ground}${homes}${works}${pair}</svg>${pins}</div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;
/** The first visit introduces the two; a return shows what has grown. */
function greeting(state: CityState): string {
	const { arrival, begun, next, lessons, done } = state;
	const count = lessons.filter((l) => done(l.id)).length;
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Mosaiken gelegt</p>`;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.stage === arrival.stage)
			.every((l) => done(l.id));
		const site = SITES[arrival.stage];
		return `<h1>${whole ? `${site.name}: fertig gebaut!` : `${site.name}: Rom wächst!`}</h1><div class="laid">${mosaic(arrival, studioLesson(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Baue Rom!</h1>";
	if (!begun)
		return `${head}${says("lucia", "*Salvē!* Ich bin Lucia, elf Jahre alt.")}${says("marcus", "*Salvē!* Und ich bin Marcus, auch elf. Bau mit uns Rom auf! Mit jeder Lektion wächst ein Bauwerk.")}`;
	return `${head}${says("lucia", next ? `Hier bauen wir weiter: ${SITES[next.stage].name}.` : "Ganz Rom steht! *Optimē!*")}${tray}`;
}
const sign = (id: string): string =>
	`<svg class="stage-sign" viewBox="-62 -92 124 104" aria-hidden="true">${SITES[id].art}</svg>`;

export function cityHtml(state: CityState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const of = (id: string) => lessons.filter((l) => l.stage === id);
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const laid = lessons.filter((l) => done(l.id)).reverse();
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">${SITES[next.stage].name}: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Orte zeigen</button>${state.levelSelect}</div>
	<div class="stages">${stages
		.map((stage) => {
			const own = of(stage.id);
			const site = SITES[stage.id];
			return `<section class="stage" data-stage="${stage.id}" ${stage.id === open ? "" : "hidden"}><div class="stage-header">${sign(stage.id)}<div><h3>${site.name} <small lang="la">${site.latin}</small></h3><span class="small">${esc(stage.title)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${laid.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Deine Mosaiken</h2><div class="album-strip" tabindex="0" role="group" aria-label="Mosaiken, neueste zuerst">${laid.map((l) => mosaic(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

/** Choosing a site shows its lessons; the list of all stays one tap away. */
export function bindCity(
	main: HTMLElement,
	chosen: (stage: string) => void,
): void {
	const sites = [...main.querySelectorAll<HTMLElement>("[data-room]")];
	const lists = [...main.querySelectorAll<HTMLElement>(".stage")];
	const every = main.querySelector<HTMLElement>("#all-rooms");
	const show = (stage: string | null) => {
		for (const list of lists)
			list.hidden = stage !== null && list.dataset.stage !== stage;
		for (const site of sites)
			site.setAttribute("aria-pressed", String(site.dataset.room === stage));
		every?.setAttribute("aria-pressed", String(stage === null));
	};
	for (const site of sites)
		site.addEventListener("click", () => {
			const stage = site.dataset.room ?? "";
			show(stage);
			chosen(stage);
			main
				.querySelector("#lessons-title")
				?.scrollIntoView({ block: "nearest" });
		});
	every?.addEventListener("click", () =>
		show(
			every.getAttribute("aria-pressed") === "true"
				? (sites[0]?.dataset.room ?? null)
				: null,
		),
	);
}
