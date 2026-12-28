import { esc } from "../practice";
import { at, motif } from "./art";
import { hear, rich } from "./rich";
import type { StudioLesson } from "./types";
import { figure } from "./people";

// The German gloss often explains grammar. Describe the drawn object independently.
const objects: Record<string, string> = {
	spring: "Thermalquelle",
	train: "Zug",
	boat: "Segelboot",
	bench: "Parkbank",
	film: "Filmstreifen",
	wall: "Mauer",
	phone: "Telefon",
	search: "Lupe",
	bridge: "Brücke",
	thermo: "Fieberthermometer",
	left: "Pfeil nach links",
	beacon: "Leuchtturm",
	drum: "Trommel",
	bag: "Koffer",
	coins: "Münzen",
	road: "Straße",
	lock: "Vorhängeschloss",
	key: "Schlüssel",
	sun: "Sonne",
	map: "Karte",
	wave: "Welle",
	backpack: "Rucksack",
	helmet: "Römerhelm",
	headphones: "Kopfhörer",
	bus: "Bus",
	compass: "Kompass",
	cue: "Notizzettel",
	star: "Stern",
	pan: "Pfanne",
	card: "Schülerausweis",
	houseboat: "Hausboot",
	ticket: "Eintritts- oder Fahrkarte",
	calendar: "Kalender",
	mail: "Brief",
	castle: "Burg",
	flower: "Narzisse",
	cup: "Tasse",
	cross: "Apothekenkreuz",
	bike: "Fahrrad",
	duck: "Ente",
	arrows: "Gegenläufige Pfeile",
	tree: "Baum",
	ball: "Fußball",
	rain: "Regen",
	chat: "Sprechblase",
	coat: "Jacke",
	mountain: "Berge",
	cloud: "Wolke",
	guitar: "Gitarre",
	tent: "Zelt",
	cake: "Törtchen",
	clock: "Uhr",
	camera: "Kamera",
	book: "Buch",
	ferry: "Fähre",
	locker: "Schließfach",
	pancakes: "Pfannkuchen",
};
/** Look out of the carriage. The terrain follows the subject of the stop. */
function landscape(studio: StudioLesson) {
	const icons = studio.frames.map((f) => f.icon);
	const sea = icons.some((k) =>
		["wave", "boat", "island", "beacon"].includes(k),
	);
	const hills = icons.some((k) =>
		["mountain", "tent", "tree", "wall", "spring"].includes(k),
	);
	const dusk = icons.some((k) => ["clock", "lamp", "film", "star"].includes(k));
	const sky = dusk ? "#f8b99a" : sea ? "#91d9ed" : "#a8defa";
	const far = hills ? "#838fbd" : "#6291aa";
	const near = sea ? "#258caa" : "#70ae85";
	const horizon = Array.from({ length: 10 }, (_, i) =>
		at(
			i * 90,
			80 + ((i * 17) % 65),
			hills
				? `<path fill="${far}" d="M-94 120L0-56L96 120Z"/><path fill="#fff9ef" d="M-23-13L0-56L22-16L1-27L-8-16L-15-26Z"/>`
				: `<path d="M-45 160V0L0-25 45 0V160" fill="${far}"/><path d="M-24 10h13v23h-13zM10 10h13v23h-13Z" fill="#ffe5a4"/>`,
		),
	).join("");
	return `<rect width="800" height="360" fill="${sky}"/><circle cx="559" cy="54" r="39" fill="#ffe27a"/>${horizon}<path d="M0 181Q200 144 416 187T800 181V350H0Z" fill="${near}"/>
 <g fill="none" stroke="#255069" stroke-width="15"><rect x="3" y="6" width="794" height="279" rx="48"/><path d="M295 8V285M505 8V285"/></g>
 <path d="M0 283H800V360H0Z" fill="#eab97a"/><path d="M0 292H800M0 343H800" stroke="#ffe8be" stroke-width="10"/>
 <path d="M0 320H800" stroke="#b37a50" stroke-dasharray="24 11" stroke-width="4"/>`;
}
export function pictureHtml(
	studio: StudioLesson,
	index: number,
	interactive = false,
) {
	const motifs = studio.frames
		.map((f, i) => {
			const active = index === i;
			const size = active ? 1.75 : 1.47;
			const found = active && interactive && f.icon === studio.find.icon;
			return `<g transform="translate(${[190, 400, 610][i]} ${active ? 151 : 173})" ${interactive ? `role="button" tabindex="0" data-find="${i}" aria-label="${esc(objects[f.icon])}" aria-pressed="${active}"` : ""}>
			<ellipse cy="${active ? 143 : 121}" rx="71" ry="12" fill="#735532" opacity=".17"/>
			<rect class="rim" x="${active ? -98 : -85}" y="${active ? -98 : -85}" width="${active ? 196 : 170}" height="${active ? 196 : 170}" rx="39" fill="${active ? "#ffdb76" : "#fffaf0"}" stroke="${active ? "#253659" : "#fff"}" stroke-width="7"/>
			${at(0, 0, motif(f.icon), size)}
			${found ? '<circle cy="119" r="31" fill="#e1ffe3"/><path d="M-21 117L-5 132L23 103" stroke="#154838" stroke-width="13" stroke-linecap="round" fill="none"/>' : ""}</g>`;
		})
		.join("");
	return `<svg class="scene" viewBox="0 0 800 360" role="${interactive ? "group" : "img"}" aria-label="${esc(studio.topic + " · " + studio.frames.map((f) => objects[f.icon]).join(", "))}">${landscape(studio)}${at(55, 318, figure("ivy", { right: [37, -91, 45, -118], glance: 1 }), 1.05)}${at(746, 318, figure("max", { left: [-35, -94, -46, -128], glance: -1 }), 1.05)}${motifs}</svg>`;
}
export function bindPicture(root: HTMLElement, studio: StudioLesson) {
	const tried = new Set<number>();
	function bind() {
		for (const spot of root.querySelectorAll<SVGElement>("[data-find]")) {
			spot.onclick = () => pick(Number(spot.dataset.find));
			spot.onkeydown = (e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					pick(Number(spot.dataset.find), true);
				}
			};
		}
	}
	function pick(i: number, focus = false) {
		tried.add(i);
		const f = studio.frames[i];
		root.querySelector(".frame")!.innerHTML = pictureHtml(studio, i, true);
		bind();
		if (focus) root.querySelector<SVGElement>(`[data-find="${i}"]`)?.focus();
		for (const b of root.querySelectorAll<HTMLElement>("[data-try]")) {
			b.setAttribute("aria-pressed", String(Number(b.dataset.try) === i));
			b.classList.toggle("tried", tried.has(Number(b.dataset.try)));
		}
		root.querySelector("#caption")!.innerHTML =
			`<p>${f.icon === studio.find.icon ? "Gefunden! " : ""}<b lang="en">${esc(f.term)}</b>${hear(f.term)} · ${esc(f.label)}</p><p>${rich(f.text)}</p>`;
	}
	bind();
	for (const b of root.querySelectorAll<HTMLElement>("[data-try]"))
		b.onclick = () => pick(Number(b.dataset.try));
}
