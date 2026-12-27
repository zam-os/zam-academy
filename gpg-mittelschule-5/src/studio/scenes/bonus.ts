// The labels give the same clues as the drawings, without naming the solution.
import { BLUE, GREEN, INK, RED } from "./ink";
import { at, type Picture } from "./picture";
import { text } from "./props";

const label = (x: number, y: number, word: string, ink = INK) =>
	at(x, y, text(word, 48, ink));

const point = (x: number, y: number, name: string) =>
	at(x, y, `<circle r="39" fill="#fffdf3" stroke="${INK}" stroke-width="6"/>${text(name, 50)}`);

export const turnMap: Picture = {
	label: "Auf dem Blatt liegt B genau über A. Der Nordpfeil zeigt nach rechts.",
	art: `<rect width="800" height="400" fill="#dfefbe"/>
	<path d="M0 121Q130 200 65 400M448 0Q414 109 540 122T800 238V0" fill="#a5ce8e"/>
	<path d="M0 0Q221 222 0 304M800 252Q560 175 522 400" fill="none" stroke="#7abce0" stroke-width="32"/>
	<path d="M300 0V400M49 246H445" stroke="#fff9dc" stroke-width="44"/>
	<path d="M300 320V80" stroke="${RED}" stroke-width="12" stroke-dasharray="20 8"/>
	${point(300, 320, "A")}${point(300, 80, "B")}
	<path d="M506 90H657" stroke="${INK}" stroke-width="15"/>
	<path d="M680 90L606 45L622 90L606 135Z" fill="${INK}"/>${label(730, 90, "N")}`,
};

export const reliefMap: Picture = {
	label: "Eine gestrichelte Linie verbindet drei Punkte. Links liegt A auf Grün, rechts C auf Braun und dazwischen B auf Gelb.",
	art: `<rect width="800" height="400" fill="#94d187"/>
	<path d="M324 0Q370 150 260 231T202 400H800V0" fill="#ffe473"/>
	<path d="M625 0Q534 61 562 146T468 400H800V0" fill="#ac6943"/>
	<path d="M115 286Q249 133 401 200T681 98" fill="none" stroke="${INK}" stroke-width="10" stroke-dasharray="14 8"/>
	${point(115, 286, "A")}${point(401, 200, "B")}${point(681, 98, "C")}
	${label(149, 75, "Grün")}${label(375, 322, "Gelb")}${label(667, 260, "Braun", "#fff")}`,
};

export const finds: Picture = {
	label: "Von links nach rechts in gleichen Abständen. A bei 300 v. Chr., B bei einem unbekannten Jahr, C bei 100 v. Chr.",
	art: `<rect width="800" height="400" fill="#fff4d8"/>
	<path d="M36 193H752" stroke="${BLUE}" stroke-width="10"/>
	<path d="M780 193L724 158V228Z" fill="${BLUE}"/>
	${[145, 395, 645].map((x, i) => point(x, 193, "ABC"[i]) +
		label(x, 292, ["300", "?", "100"][i]) + label(x, 348, "v. Chr.")).join("")}
	${label(150, 65, "früher", GREEN)}${label(650, 65, "später", BLUE)}`,
};

export const votes: Picture = {
	label: "Erste Zählung. Mira hat 9 Stimmen, Kofi 7 und Toni 5.",
	art: `<rect width="800" height="400" fill="#fff8e9"/>
	${["Mira", "Kofi", "Toni"].map((name, i) => {
		const y = 80 + 120 * i;
		const count = [9, 7, 5][i];
		return label(98, y, name) + label(738, y, String(count)) +
			`<rect x="194" y="${y - 31}" width="${count * 53}" height="62" rx="10" fill="${[BLUE, GREEN, RED][i]}"/>`;
	}).join("")}`,
};
