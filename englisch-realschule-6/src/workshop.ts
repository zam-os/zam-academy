import type { Lesson, Level } from "./types";
import { at, motif } from "./studio/art";
import { figure } from "./studio/people";
import { esc } from "./practice";
import {
	renderBritainRegionsMap,
	renderLondonMap,
	renderStreetMap,
	renderUsaMap,
} from "./places-map";
/** Format numbers for German learner text: decimal comma and U+2212 minus. */
export function fmtDe(value: number, decimals = 0): string {
	const rounded = Number(value.toFixed(decimals));
	const normalized = Object.is(rounded, -0) ? 0 : rounded;
	return new Intl.NumberFormat("de-DE", {
		minimumFractionDigits: decimals,
		maximumFractionDigits: decimals,
	})
		.format(normalized)
		.replace(/-/g, "\u2212");
}

export function fahrenheitToCelsius(fahrenheit: number): number {
	return ((fahrenheit - 32) * 5) / 9;
}

export function weatherGuidance(fahrenheit: number): string {
	const f = Math.round(fahrenheit);
	if (f <= 32) return "Frostgrenze oder kälter (0 °C oder darunter).";
	if (f <= 54) return "Kühl. Jacke oder Pullover einpacken.";
	if (f <= 74) return "Mild und angenehm: ideal für Sport im Freien.";
	return "Warm bis heiß: Sonnenschutz und Wasser nicht vergessen.";
}

export function comparisonSentence(
	aHeight: number,
	bHeight: number,
): {
	en: string;
	de: string;
} {
	const a = Math.round(aHeight);
	const b = Math.round(bHeight);
	if (a === b) {
		return {
			en: "Tower A is as tall as Tower B.",
			de: `Beide Türme sind genau gleich hoch (${a} m).`,
		};
	}
	if (a > b) {
		return {
			en: "Tower A is taller than Tower B. Tower B is not as tall as Tower A.",
			de: `Turm A (${a} m) überragt Turm B (${b} m).`,
		};
	}
	return {
		en: "Tower B is taller than Tower A. Tower A is not as tall as Tower B.",
		de: `Turm B (${b} m) überragt Turm A (${a} m).`,
	};
}

export function timelineLabel(minute: number): {
	time: string;
	en: string;
	de: string;
} {
	const m = Math.max(0, Math.min(60, Math.round(minute)));
	const time = m === 60 ? "17:00" : `16:${String(m).padStart(2, "0")}`;
	if (m === 35) {
		return {
			time,
			en: "Her phone rang while Maya was reading.",
			de: "Anruf und Lesen überschneiden sich.",
		};
	}
	if (m < 35) {
		return {
			time,
			en: `Maya was reading.`,
			de: "Das Lesen läuft bereits.",
		};
	}
	return {
		time,
		en: `Maya was still reading.`,
		de: "Maya liest weiter.",
	};
}

function renderWeatherExplorer(): string {
	return `<div class="weather-explorer">
		<label for="weather-slider">Temperatur in °F einstellen</label>
		<input id="weather-slider" type="range" min="14" max="95" value="68">
		<p id="weather-readout" aria-live="polite"></p>
		<p id="weather-tip" class="small" aria-live="polite"></p>
	</div>`;
}

function renderCompareExplorer(): string {
	return `<div class="compare-explorer">
		<svg class="scene" viewBox="0 0 360 150" role="img" aria-label="Vergleich zweier Türme nach Höhe">
			<rect x="64" y="130" width="232" height="4" class="river-line"/>
			<rect id="bar-a" x="92" y="40" width="56" height="90" rx="6" class="compare-bar"/>
			<rect id="bar-b" x="212" y="60" width="56" height="70" rx="6" class="compare-bar-alt"/>
		</svg>
		<div class="compare-controls">
			<label for="compare-a">Turm A (links) <span id="compare-a-val">90 m</span></label>
			<input id="compare-a" type="range" min="40" max="120" step="10" value="90">
			<label for="compare-b">Turm B (rechts) <span id="compare-b-val">70 m</span></label>
			<input id="compare-b" type="range" min="40" max="120" step="10" value="70">
			<p id="compare-en" lang="en" aria-live="polite"></p>
			<p id="compare-de" class="small" aria-live="polite"></p>
		</div>
	</div>`;
}

function renderTimelineExplorer(): string {
	return `<div class="timeline-explorer">
		<svg class="scene" viewBox="0 0 500 120" role="img" aria-label="Zeitstrahl von 16:00 bis 17:00 Uhr: Past Progressive als Hintergrund und Simple Past als kurzer Punkt">
			<line x1="40" y1="68" x2="460" y2="68" class="timeline-axis"/>
			<rect x="75" y="44" width="350" height="14" rx="7" class="compare-bar"/>
			<circle cx="279" cy="68" r="8" class="compare-bar-alt"/>
			<line id="timeline-cursor" x1="180" y1="36" x2="180" y2="86" class="timeline-cursor"/>
		</svg>
		<label for="timeline-slider">Anruf um 16:35 Uhr</label>
		<input id="timeline-slider" type="range" min="0" max="60" step="5" value="20">
		<p id="timeline-readout" lang="en" aria-live="polite"></p>
		<p id="timeline-note" class="small" aria-live="polite"></p>
	</div>`;
}

function renderMediaChart() {
	return `<p>Erfundene Umfrage in der Klasse 6b</p>${[
		["Messaging friends", 80],
		["Watching clips", 70],
		["School research", 45],
		["Sharing location publicly", 10],
	]
		.map(
			([label, pct]) =>
				`<label class="bar"><span lang="en">${label}</span> <meter max="100" value="${pct}"></meter> ${pct} %</label>`,
		)
		.join("")}`;
}
const pictures: Record<string, [string, () => string]> = {
	"e6-usa-map": ["Orte auf der US-Karte finden", renderUsaMap],
	"e6-london-city": ["London erkunden", renderLondonMap],
	"e6-scotland": ["Regionen finden", renderBritainRegionsMap],
	"e6-uk-regions": ["Regionen finden", renderBritainRegionsMap],
	"e6-london-directions": ["Stadtweg verfolgen", renderStreetMap],
	"e6-usa-weather": ["Temperaturen umrechnen", renderWeatherExplorer],
	"e6-comparatives": ["Turmhöhen vergleichen", renderCompareExplorer],
	"e6-past-progressive": ["Zeitstrahl einstellen", renderTimelineExplorer],
	"e6-media-habits": ["Umfrage lesen", renderMediaChart],
};
export function readingIllustration(id: string): string {
	const pic = pictures[id];
	return pic
		? `<div class="explorer"><h3>${esc(pic[0])}</h3>${pic[1]()}</div>`
		: "";
}
export function explorer(id: string) {
	const pic = pictures[id];
	return pic
		? `<details class="explorer"><summary>${esc(pic[0])}</summary>${pic[1]()}</details>`
		: "";
}
export function bindExplorer(container: HTMLElement) {
	for (const b of container.querySelectorAll<HTMLButtonElement>("[data-pin]"))
		b.onclick = () => {
			const [x, y] = b.dataset.pin!.split(",");
			const pin = container.querySelector("#pin")!;
			pin.setAttribute("cx", x);
			pin.setAttribute("cy", y);
			container.querySelector("#location")!.textContent = b.textContent;
			for (const other of container.querySelectorAll("[data-pin]"))
				other.setAttribute("aria-pressed", String(other === b));
		};
	const weather = container.querySelector<HTMLInputElement>("#weather-slider");
	if (weather) {
		const update = () => {
			const f = Number(weather.value);
			const c = fahrenheitToCelsius(f);
			container.querySelector("#weather-readout")!.textContent =
				`${fmtDe(f)} °F entsprechen etwa ${fmtDe(c, 1)} °C.`;
			container.querySelector("#weather-tip")!.textContent = weatherGuidance(f);
		};
		weather.addEventListener("input", update);
		update();
	}

	const compareA = container.querySelector<HTMLInputElement>("#compare-a");
	const compareB = container.querySelector<HTMLInputElement>("#compare-b");
	if (compareA && compareB) {
		const update = () => {
			const a = Number(compareA.value);
			const b = Number(compareB.value);
			container.querySelector("#compare-a-val")!.textContent = `${fmtDe(a)} m`;
			container.querySelector("#compare-b-val")!.textContent = `${fmtDe(b)} m`;
			const barA = container.querySelector("#bar-a")!;
			const barB = container.querySelector("#bar-b")!;
			barA.setAttribute("y", String(130 - a));
			barA.setAttribute("height", String(a));
			barB.setAttribute("y", String(130 - b));
			barB.setAttribute("height", String(b));
			const msg = comparisonSentence(a, b);
			container.querySelector("#compare-en")!.textContent = msg.en;
			container.querySelector("#compare-de")!.textContent = msg.de;
		};
		compareA.addEventListener("input", update);
		compareB.addEventListener("input", update);
		update();
	}

	const timeline =
		container.querySelector<HTMLInputElement>("#timeline-slider");
	if (timeline) {
		const update = () => {
			const minute = Number(timeline.value);
			const x = 75 + (minute / 60) * 350;
			const cursor = container.querySelector("#timeline-cursor")!;
			cursor.setAttribute("x1", String(x));
			cursor.setAttribute("x2", String(x));
			const info = timelineLabel(minute);
			container.querySelector("#timeline-readout")!.textContent =
				`${info.time} · ${info.en}`;
			container.querySelector("#timeline-note")!.textContent = info.de;
		};
		timeline.addEventListener("input", update);
		update();
	}
}

function comic() {
	const pictures = [
		at(60, 163, figure("leo"), 0.65) + at(119, 134, motif("bag"), 0.85),
		at(42, 163, figure("leo", { mood: "worried" }), 0.65) +
			at(118, 101, motif("train")) +
			at(164, 51, motif("arrows"), 0.45),
		at(64, 163, figure("leo"), 0.65) +
			at(128, 97, motif("ticket")) +
			at(133, 111, motif("ticket"), 0.9),
	];
	return `<div class="comic">${pictures.map((art, i) => `<figure><svg class="scene" viewBox="0 0 192 180" role="img" aria-label="${["Leo packt den Koffer", "Der Zug fährt ohne Leo ab", "Leo kauft zwei neue Fahrkarten"][i]}"><rect width="192" height="180" rx="8" fill="${["#ffe9b9", "#badce8", "#c7e9c8"][i]}"/>${art}</svg><figcaption lang="en">${["Before", "10:00", "10:15"][i]}</figcaption></figure>`).join("")}</div>`;
}
export function writingMaterial(l: Lesson, slot: Level) {
	const first = ["e6-usa-map", "e6-london-directions"];
	const second = ["e6-media-habits", "e6-past-progressive", "e6-usa-weather"];
	if (l.id === "e6-writing-linking" && slot === 1) return comic();
	if ((slot === 1 ? first : second).includes(l.id))
		return `<div class="explorer">${pictures[l.id][1]()}</div>`;
	if (l.id === "e6-web-research" && slot === 1)
		return '<p class="excerpt" lang="en">Yellowstone · mostly Wyoming · geysers · wildlife · keep a safe distance</p>';
	return "";
}
