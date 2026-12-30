// The Grade 6 start page: Malin (12) and Kian (11) continue their expedition
// across Europe through 7 thematic bands (LB 1–7, 25 stops) and stamp every
// finished lesson into the learner's European passport.
import type { Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { ICONS } from "./icons";
import { passportPage, STAMPS, stampIcon } from "./passport";
import { figure, NAMES, portrait, type Who } from "./people";
import { narrow, rich } from "./rich";
import { at } from "./scenes/picture";

export interface WayState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	begun: boolean;
	arrival?: Lesson;
	open: string;
	notice: string;
}

const [WIDTH, HEIGHT] = [420, 492];

interface Area {
	from: number;
	to: number;
	sign: "left" | "right";
	emblem: string;
}

export const AREAS: Record<number, Area> = {
	1: { from: 0, to: 70, sign: "left", emblem: "europa-natur" },
	2: { from: 70, to: 140, sign: "right", emblem: "klimadiagramm" },
	3: { from: 140, to: 210, sign: "left", emblem: "landwirtschaft-standort" },
	4: { from: 210, to: 280, sign: "right", emblem: "brenner" },
	5: { from: 280, to: 350, sign: "left", emblem: "nordlink" },
	6: { from: 350, to: 420, sign: "right", emblem: "tourismusraeume" },
	7: { from: 420, to: 492, sign: "left", emblem: "aktuelles-quellen" },
};

const across = (y: number, xs: number[]): [number, number][] =>
	xs.map((x) => [x, y]);

/** 25 stops winding through Europe's 7 learning areas (4, 5, 4, 4, 3, 3, 2). */
export const STOPS: [number, number][] = [
	...across(47, [60, 156, 256, 356]),
	...across(117, [372, 291, 210, 129, 48]),
	...across(187, [60, 160, 260, 360]),
	...across(257, [360, 260, 160, 60]),
	...across(327, [84, 210, 336]),
	...across(397, [336, 210, 84]),
	...across(466, [136, 286]),
];

const curve = STOPS.map(([x, y], i) => {
	if (!i) return `M${x} ${y}`;
	const [px, py] = STOPS[i - 1];
	const out = px > 210 ? 32 : -32;
	return py === y
		? `L${x} ${y}`
		: `C${px + out} ${py + 12} ${x + out} ${y - 12} ${x} ${y}`;
}).join("");

const miniPeak = (x: number, y: number, w: number, h: number): string =>
	`<path d="M${x - w} ${y}L${x} ${y - h} ${x + w} ${y}Z" fill="#7c8b9c"/><path d="M${x - w * 0.28} ${y - h * 0.7}L${x} ${y - h} ${x + w * 0.28} ${y - h * 0.7}Z" fill="#fff"/>`;

/** Brand-new Grade 6 European expedition panorama across 7 thematic bands. */
const ground = `<defs>
	<linearGradient id="eu1" x2="0" y2="1"><stop stop-color="#3a7ab8"/><stop offset="1" stop-color="#7eb6de"/></linearGradient>
	<linearGradient id="eu2" x2="0" y2="1"><stop stop-color="#76c1d6"/><stop offset="1" stop-color="#cbeaf0"/></linearGradient>
	<linearGradient id="eu5" x2="0" y2="1"><stop stop-color="#6baad6"/><stop offset="1" stop-color="#3b7fb0"/></linearGradient>
</defs>
	<!-- Band 1: Europa (Atlantic, continent silhouette & Alpine peaks) -->
	<rect width="420" height="72" fill="url(#eu1)"/>
	<path d="M24 68C48 34 94 20 158 26S250 14 328 24 398 42 420 58V72H24Z" fill="#7ab86b"/>
	${miniPeak(226, 70, 34, 34)}${miniPeak(268, 70, 28, 28)}
	<path d="M128 66C184 52 246 56 320 62" fill="none" stroke="#4da0d8" stroke-width="5" stroke-linecap="round"/>

	<!-- Band 2: Wetter & Klima (Sun, rain cloud, weather mast & warm stream) -->
	<rect y="70" width="420" height="72" fill="url(#eu2)"/>
	<circle cx="52" cy="96" r="17" fill="#ffd25a"/>
	<path d="M140 100a14 14 0 0 1 6-26 20 20 0 0 1 36-4 14 14 0 0 1 18 14 11 11 0 0 1-2 16Z" fill="#ffffff"/>
	<path d="M150 106l-3 10M166 106l-3 10M182 106l-3 10" stroke="#2f7db8" stroke-width="3" stroke-linecap="round"/>
	<path d="M0 132Q110 116 220 128T420 124V142H0Z" fill="#82be74"/>

	<!-- Band 3: Landwirtschaft & Meer (Golden wheat fields + Mediterranean sea) -->
	<rect y="140" width="420" height="72" fill="#e6cf7e"/>
	<path d="M0 162H260M0 176H246M0 190H234" stroke="#cfa942" stroke-width="3"/>
	<path d="M276 140H420V212H248C258 184 268 164 276 140Z" fill="#4f9cc9"/>
	<path d="M286 168Q316 160 346 168T406 168" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>

	<!-- Band 4: Verkehr & Industrie (Alpine tunnel, rails & factory roof) -->
	<rect y="210" width="420" height="72" fill="#c9d6df"/>
	${miniPeak(84, 278, 52, 54)}${miniPeak(152, 278, 42, 44)}
	<path d="M72 278V260A12 12 0 0 1 96 260V278Z" fill="#2b3748"/>
	<path d="M292 276V242L316 254V242L340 254V242L364 254V276Z" fill="#8a9bad" stroke="#536374" stroke-width="2"/>
	<path d="M0 274H420" stroke="#6d7885" stroke-width="6"/>

	<!-- Band 5: Energie vernetzt (North Sea wind turbines + NordLink cable) -->
	<rect y="280" width="420" height="72" fill="url(#eu5)"/>
	<path d="M62 346V308M62 308L52 296M62 308L74 302M62 308L58 322M358 346V308M358 308L348 296M358 308L370 302M358 308L354 322" stroke="#fffdf6" stroke-width="3" stroke-linecap="round"/>
	<path d="M48 338C144 316 276 352 374 326" fill="none" stroke="#ffcf54" stroke-width="4" stroke-dasharray="7 5"/>

	<!-- Band 6: Tourismus (Snow Alps left, sunny Mediterranean coast right) -->
	<rect y="350" width="420" height="72" fill="#bfe2f5"/>
	${miniPeak(72, 420, 56, 56)}${miniPeak(132, 420, 44, 46)}
	<path d="M220 420C256 392 332 390 420 402V422H220Z" fill="#f2d68a"/>
	<circle cx="386" cy="374" r="14" fill="#ffcf4d"/>

	<!-- Band 7: Europa in den Nachrichten (Eastern Med + Crete + press desk) -->
	<rect y="420" width="420" height="72" fill="#4f8ec0"/>
	<path d="M126 458C156 446 210 444 256 452S300 468 274 474 176 476 126 458Z" fill="#8cc074" stroke="#4f7c42" stroke-width="2.5"/>
	<path d="M36 472Q72 464 108 472M312 444Q352 436 392 444" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>

	<!-- Winding expedition route -->
	<path d="${curve}" fill="none" stroke="#1b2c3a" stroke-width="13" stroke-linecap="round" opacity=".28"/>
	<path d="${curve}" fill="none" stroke="#fbeec6" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 11"/>`;

function stops(state: WayState): string {
	const { lessons, done, next, arrival } = state;
	return lessons
		.map((lesson, i) => {
			const [x, y] = STOPS[i];
			const complete = done(lesson.id);
			const fresh = arrival?.id === lesson.id ? "drop" : "";
			const base = `<circle r="20" fill="${complete ? "#fffdf6" : "#eee7d8"}" stroke="${complete ? "#e0a92e" : "#a99f8a"}" stroke-width="${complete ? 3.5 : 2}"/>`;
			const icon = `<g transform="scale(.31)">${ICONS[lesson.id]}</g>`;
			const inside = complete
				? `<g class="${fresh}">${icon}</g>`
				: `<g opacity=".26">${icon}</g>`;
			const here =
				lesson === next
					? `<circle r="24" fill="none" stroke="#ff8f2a" stroke-width="4" class="pulse"/>`
					: "";
			return at(
				x,
				y,
				`<g class="stop" data-lesson="${lesson.id}"><title>${esc(lesson.title)}</title>${here}${base}${inside}</g>`,
			);
		})
		.join("");
}

function map(state: WayState): string {
	const { stages, lessons, done, next, open } = state;
	const spot = next ? STOPS[lessons.indexOf(next)] : [210, 466];
	const pair = `<g class="here">${at(spot[0] - 11, spot[1] + 13, figure("malin"), 0.2)}${at(spot[0] + 11, spot[1] + 14, figure("kian"), 0.2)}</g>`;
	const areas = stages
		.map((stage) => {
			const { from, to, sign } = AREAS[stage.lb];
			const own = lessons.filter((l) => l.lb === stage.lb);
			const count = own.filter((l) => done(l.id)).length;
			return `<button type="button" class="site ${sign} ${count === own.length ? "full" : ""}" data-stage="${stage.lb}" data-room="${stage.lb}" aria-pressed="${String(stage.lb) === open}" style="top:${((from / HEIGHT) * 100).toFixed(1)}%;height:${(((to - from) / HEIGHT) * 100).toFixed(1)}%"><span>${esc(stage.shortTitle)} <small>${count}/${own.length}</small></span></button>`;
		})
		.join("");
	const view = `viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"`;
	return `<div class="map"><svg ${view}>${ground}</svg>${areas}<svg class="stops" ${view}>${stops(state)}${pair}</svg></div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;

function greeting(state: WayState): string {
	const { arrival, begun, next, lessons, stages, done } = state;
	const count = lessons.filter((l) => done(l.id)).length;
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Europa-Stempeln im Pass</p>`;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.lb === arrival.lb)
			.every((l) => done(l.id));
		const area = stages.find((s) => s.lb === arrival.lb)?.shortTitle ?? "";
		return `<h1>${whole ? `${esc(area)}: alles geschafft!` : `Neuer Stempel: ${esc(STAMPS[arrival.id])}!`}</h1><div class="laid">${passportPage(arrival, studioLesson(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Auf Expedition durch Europa!</h1>";
	if (!begun)
		return `${head}${says("malin", "Willkommen zurück! Ich bin Malin, jetzt zwölf. Diesmal reisen wir quer durch *Europa*.")}${says("kian", "Und ich bin Kian, elf. Für jede fertige Station wartet ein neuer *Stempel* für deinen Reisepass!")}`;
	return `${head}${says("malin", next ? `Nächste Station: ${studioLesson(next.id).topic}.` : "Alle 25 Europa-Stempel im Pass! Starke Expedition!")}${tray}`;
}

export function wayHtml(state: WayState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const ready = lessons.filter((l) => done(l.id));
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Station: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Etappen zeigen</button></div>
	<div class="stages">${stages
		.map((stage) => {
			const own = lessons.filter((l) => l.lb === stage.lb);
			return `<section class="stage" data-stage="${stage.lb}" ${String(stage.lb) === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${stampIcon(AREAS[stage.lb].emblem)}</span><div><h3>${narrow(stage.title)}</h3><span class="small">Geo6 LB ${stage.lb}${stage.hours ? ` · ca. ${stage.hours} Std.` : ""}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${narrow(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Dein Europa-Reisepass</h2><div class="album-strip" tabindex="0" role="group" aria-label="Seiten mit Stempeln">${ready.map((l) => passportPage(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

export function bindWay(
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
