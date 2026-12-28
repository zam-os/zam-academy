// The start page: Rome grows into its second year (Grade 6), stretching along
// the Via Appia toward Campania and Vesuvius. Eight brand-new Roman & Italian
// monuments rise layer by layer; every finished lesson adds a Pompeian fresco.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { studioLesson } from "./content";
import { fresco } from "./fresco";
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
	/** The lesson that has just added its layer and fresco. */
	arrival?: Lesson;
	open: string;
	notice: string;
}

const [WIDTH, HEIGHT] = [420, 440];

/** Where the new Roman villas/houses of each Grade 6 stage rise (one per lesson). */
const HOUSES: Record<string, [number, number][]> = {
	"wortschatz-bruecken": [[260, 382], [284, 396], [362, 356], [376, 384], [248, 404]],
	"nomina-pronomina-zahlen": [[174, 54], [174, 74], [82, 134], [198, 62], [198, 42]],
	"verben-passiv-konjunktiv": [[86, 344], [108, 366], [166, 358], [186, 336], [78, 304], [180, 314]],
	"satzlehre-konstruktionen": [[272, 56], [272, 78], [292, 42], [386, 126], [312, 128], [364, 130], [292, 128]],
	"italien-vesuv-pompeji": [[388, 252], [296, 256], [392, 206], [296, 224], [380, 286]],
	"republik-hannibal-gesellschaft": [[212, 84], [234, 84], [254, 84], [224, 64], [246, 64]],
	"mythen-ovid-unterwelt": [[82, 232], [96, 152], [178, 234], [176, 168], [86, 186], [196, 204]],
	"methodik-uebersetzen": [[206, 306], [268, 306], [224, 326], [252, 326], [286, 294]],
};

const house = (i: number): string =>
	`<path d="M-9 0V-11H9V0Z" fill="${["#f7e6c4", "#f1d3a5", "#fbf0d8"][i % 3]}"/><path d="M-11-11L0-19 11-11Z" fill="${["#b5473a", "#c8694a", "#9e3b2e"][(i + 1) % 3]}"/><path d="M-3 0V-6H3V0Z" fill="#7d5128"/>`;

/** Warm Italian hills, Tyrrhenian coast on the left, Tiber & Via Appia southward. */
const ground =
	`<defs><linearGradient id="land6" x2="0" y2="1"><stop stop-color="#c9dba0"/><stop offset="1" stop-color="#e5cd94"/></linearGradient></defs>` +
	`<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#land6)"/>` +
	`<path d="M88 18C180-4 334 8 396 48 430 132 414 268 394 316 364 380 330 400 264 410 184 418 112 406 78 372 96 300 104 250 92 196 72 138 62 72 88 18Z" fill="#eedaa6"/>` +
	`<g fill="#dac38a">${[
		[132, 222, 60, 24],
		[236, 288, 62, 24],
		[344, 244, 60, 22],
		[340, 100, 62, 22],
		[118, 100, 58, 20],
		[232, 164, 58, 18],
	]
		.map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`)
		.join("")}</g>` +
	`<path d="M88 18C180-4 334 8 396 48 430 132 414 268 394 316 364 380 330 400 264 410 184 418 112 406 78 372" fill="none" stroke="#b5894f" stroke-width="6.5" stroke-dasharray="15 5"/>` +
	`<path d="M316 376C300 326 266 286 232 164M316 376L362 440" fill="none" stroke="#f8edcf" stroke-width="8" stroke-linecap="round"/>` +
	`<path d="M68-10C48 34 20 92 28 136 42 172 70 194 66 240 58 286 18 334 30 450" fill="none" stroke="#539ec9" stroke-width="27"/>` +
	`<path d="M68-10C48 34 20 92 28 136 42 172 70 194 66 240 58 286 18 334 30 450" fill="none" stroke="#a9dcef" stroke-width="3" stroke-dasharray="18 26" class="stream"/>` +
	`<path d="M64 206C72 214 72 228 65 238 58 228 58 216 64 206Z" fill="#cfdc9f" stroke="#fff" stroke-width="2"/>` +
	`${[
		[186, 150],
		[292, 208],
		[398, 184],
		[178, 270],
		[58, 336],
		[284, 174],
		[396, 378],
	]
		.map(([x, y], i) => at(x, y, i % 2 ? pine : cypress, 0.2))
		.join("")}`;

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
			own[i].map((lesson, k) => ({ lesson, i: i * 7 + k, at: HOUSES[stage.id]?.[k] })),
		)
		.filter(({ lesson, at: place }) => place && done(lesson.id))
		.sort((a, b) => a.at![1] - b.at![1])
		.map(({ lesson, i, at: place }) =>
			at(place![0], place![1], `<g class="${lesson.id === arrival?.id ? "drop" : ""}">${house(i)}</g>`),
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

function greeting(state: CityState): string {
	const { arrival, begun, next, lessons, done } = state;
	const count = lessons.filter((l) => done(l.id)).length;
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Fresken gemalt</p>`;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.stage === arrival.stage)
			.every((l) => done(l.id));
		const site = SITES[arrival.stage];
		return `<h1>${whole ? `${site.name}: fertig gebaut!` : `${site.name}: Rom wächst!`}</h1><div class="laid">${fresco(arrival, studioLesson(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Rom wächst weiter!</h1>";
	if (!begun)
		return `${head}${says("lucia", "*Salvē!* Ich bin Lucia – acht neue Bauwerke warten in Klasse\u00a06.")}${says("marcus", "*Salvē!* Und ich bin Marcus. Jede Lektion schenkt dir ein Fresko.")}`;
	return `${head}${says("lucia", next ? `Hier bauen wir weiter: ${SITES[next.stage].name}.` : "Alle acht Bauwerke stehen! *Optimē!*")}${tray}`;
}

const sign = (id: string): string =>
	`<svg class="stage-sign" viewBox="-62 -92 124 104" aria-hidden="true">${SITES[id].art}</svg>`;

export function cityHtml(state: CityState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const of = (id: string) => lessons.filter((l) => l.stage === id);
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const gallery = lessons.filter((l) => done(l.id)).reverse();
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">${SITES[next.stage].name}: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Orte zeigen</button></div>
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
	${gallery.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Deine Fresken</h2><div class="album-strip" tabindex="0" role="group" aria-label="Fresken, neueste zuerst">${gallery.map((l) => fresco(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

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
