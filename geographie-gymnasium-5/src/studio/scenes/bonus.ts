// Each diagram carries the same evidence in its accessible description.
import { BLUE, BROWN, GREEN, INK } from "./ink";
import { at, type Picture } from "./picture";
import { text } from "./props";

const label = (x: number, y: number, word: string, colour = INK) =>
	at(x, y, text(word, 42, colour));

export const atlasGrid: Picture = {
	label: "Die Spalten laufen von links nach rechts von A bis D, die Zeilen von oben nach unten von 1 bis 4. Der Bergsee liegt in B2.",
	art: `<rect width="800" height="400" fill="#fff3d4"/>
	<rect x="80" y="58" width="640" height="320" rx="6" fill="#d3e8b2"/>
	<path fill="#f1d694" d="M470 58H720V330Q540 250 470 58M80 280Q160 220 310 378H80Z"/>
	<path fill="none" stroke="#92c5ef" stroke-width="14" d="M370 195Q440 220 420 268T530 378"/>
	<path fill="#90cff3" stroke="#22648b" stroke-width="4" d="M255 179Q260 137 313 151T386 185Q375 217 332 201T255 179"/>
	${Array.from("ABCD", (col, i) => label(160 + i * 160, 30, col, BLUE) +
		label(42, 98 + i * 80, String(i + 1), BLUE)).join("")}
	<path d="M240 58V378M400 58V378M560 58V378M80 138H720M80 218H720M80 298H720" stroke="#5b7256" stroke-width="3" fill="none"/>`,
};

// Both profiles share the same horizontal and vertical scales.
const profile = (name: string, start: number, end: number, colour: string) => {
	const y = (height: number) => 312 - (height / 100) * 24;
	return `<path d="M88 ${y(start)}L712 ${y(end)}" stroke="${colour}" stroke-width="12" stroke-linecap="round"/>
		${label(36, y(start), name, colour)}
		${label(148, y(start) - 39, start + " m")}
		${label(652, y(end) - 39, end + " m")}`;
};
export const slopes: Picture = {
	label: "Zwei Höhenprofile über je einen Kilometer. A steigt von 800 auf 900 Meter, B von 200 auf 400 Meter.",
	art: `<rect width="800" height="400" fill="#fff8e9"/>
	<path d="M88 64V312H712V64" fill="none" stroke="#827467" stroke-width="4" stroke-dasharray="9 7"/>
	${profile("A", 800, 900, GREEN)}${profile("B", 200, 400, BROWN)}
	${label(400, 355, "1 km", BLUE)}`,
};

// Print the colour names in both keys so that hue is never the only cue.
const entry = (x: number, y: number, colour: "Grün" | "Gelb", meaning: string) =>
	at(x, y, `<rect x="-168" y="-30" width="336" height="60" rx="14" fill="${colour === "Grün" ? "#a4db8b" : "#ffda65"}"/>
		${label(0, 0, colour)}${label(0, 65, meaning)}`);

export const mapKeys: Picture = {
	label: "A · Höhe. Grün bedeutet tiefes Land, Gelb bedeutet hohes Land. B · Nutzung. Grün bedeutet Wald, Gelb bedeutet Grünland.",
	art: `<rect width="800" height="400" fill="#fffdf6"/>
		<path d="M400 0V400" stroke="#958e83" stroke-width="4"/>
		${label(200, 46, "A · Höhe", BLUE)}
		${entry(200, 120, "Grün", "tiefes Land")}
		${entry(200, 282, "Gelb", "hohes Land")}
		${label(600, 46, "B · Nutzung", BLUE)}
		${entry(600, 120, "Grün", "Wald")}
		${entry(600, 282, "Gelb", "Grünland")}`,
};

// Line styles and labels distinguish the routes even without colour.
export const network: Picture = {
	label: "Blau von Markt über Park zum See. Rot vom Bahnhof über Park zur Schule.",
	art: `<rect width="800" height="400" fill="#fffdf6"/>
		<path d="M92 200H710" fill="none" stroke="#22648b" stroke-width="16"/>
		<path d="M165 70H270L530 330H630" fill="none" stroke="#b82f3c" stroke-dasharray="20 8" stroke-width="16"/>
		${[[92,200],[710,200],[165,70],[630,330],[400,200]].map(([x,y]) =>
			at(x,y,'<circle r="19" fill="#fffdf6" stroke="#302940" stroke-width="7"/>')).join("")}
		${label(96, 255, "Markt")}${label(710, 255, "See")}
		${label(160, 122, "Bahnhof")}${label(631, 380, "Schule")}
		${label(487, 149, "Park")}`,
};
