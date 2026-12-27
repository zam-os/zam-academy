// Keep all the evidence in the accessible name, without naming the answer.
import { BLUE, GREEN, INK, RED } from "./ink";
import { at, type Picture } from "./picture";
import { text } from "./props";

const label = (x: number, y: number, word: string, ink = INK) =>
	at(x, y, text(word, 48, ink));

export const timing: Picture = {
	label: "Zeit, bis sich der Zucker gelöst hat. Warm 30 s, kalt 60 s.",
	art: `<rect width="800" height="400" fill="#fff9ee"/>
	<path d="M0 0H800V96H0Z" fill="${INK}"/>
	<path d="M400 0V400M0 246H800" stroke="#958d81" stroke-width="4"/>
	${label(200, 48, "Wasser", "#fff")}${label(600, 48, "Zeit", "#fff")}
	${["warm", "kalt"].map((kind, i) => {
		const y = 172 + 150 * i;
		const ink = i ? BLUE : RED;
		return at(98, y, `<path d="M-46 -51L-31 50H31L46 -51" stroke="${INK}" stroke-width="6" fill="#fff"/>
			<path d="M-38 -19H38L28 46H-28Z" fill="${ink}" opacity=".72"/>`) +
			label(250, y, kind, ink) + label(600, y, i ? "60 s" : "30 s");
	}).join("")}`,
};

export const curve: Picture = {
	label: "Temperatur am Morgen. Um 6 Uhr 8 °C, um 8 Uhr 12 °C, um 10 Uhr 18 °C.",
	art: `<rect width="800" height="400" fill="#f3fbff"/>
	<path d="M177 12V305H785" stroke="${INK}" stroke-width="6" fill="none"/>
	${[8, 12, 18].map((n, i) => {
		const x = 270 + 205 * i;
		const y = 440 - 22 * n;
		return label(85, y, n + " °C") + label(x, 355, (6 + i * 2) + " Uhr") +
			`<path d="M177 ${y}H${x}V305" fill="none" stroke="${BLUE}" stroke-width="5" stroke-dasharray="14 8"/>
			<circle cx="${x}" cy="${y}" r="16" fill="${RED}"/>`;
	}).join("")}
	<path d="M270 264L475 176L680 44" fill="none" stroke="${RED}" stroke-width="10"/>`,
};

export const joint: Picture = {
	label: "Skizze einer 12 mm breiten Lücke. Das linke Ende rückt 3 mm nach rechts, das rechte 4 mm nach links.",
	art: `<rect width="800" height="400" fill="#eff9ff"/>
	<path d="M0 150H220V258H0M800 150H580V258H800" fill="#aaadb8" stroke="${INK}" stroke-width="6"/>
	<path d="M35 258V400M765 258V400" stroke="#747588" stroke-width="66"/>
	<path d="M220 130V42M580 130V42M220 86H295M505 86H580" fill="none" stroke="${INK}" stroke-width="7"/>
	${label(400, 86, "12 mm")}
	<path d="M220 204H280M580 204H490" stroke="${RED}" stroke-width="16"/>
	<path d="M310 204L270 174V234ZM460 204L500 174V234Z" fill="${RED}"/>
	${label(270, 308, "3 mm", RED)}${label(518, 308, "4 mm", RED)}`,
};

const lightRows = [[true, false], [false, false], [true, true], [false, true]];
const lit = (on: boolean) => on ? "ja" : "nein";
export const screens: Picture = {
	label: "Licht von Lampe 1 und Lampe 2. " + lightRows.map(([a, b], i) =>
		`${"ABCD"[i]} ${lit(a)}, ${lit(b)}.`).join(" "),
	art: `<rect width="800" height="400" fill="#f1f5ff"/>
	<rect width="800" height="80" fill="${INK}"/>
	${["Ort", "Lampe 1", "Lampe 2"].map((t, i) => label([90, 330, 640][i], 40, t, "#fff")).join("")}
	${lightRows.map((row, i) => {
		const y = 120 + 80 * i;
		return label(90, y, "ABCD"[i]) + row.map((on, j) => {
			const x = 330 + 310 * j;
			return at(x, y, `<rect x="-148" y="-37" width="296" height="74" rx="12" fill="${on ? "#ffe681" : "#c3cfe4"}"/>`) + label(x, y, lit(on));
		}).join("");
	}).join("")}`,
};

export const canal: Picture = {
	label: "Drei Modellwirbel liegen übereinander. Die gestrichelte Linie läuft von oben nach unten durch alle drei Öffnungen.",
	art: `<rect width="800" height="400" fill="#d7eef8"/>
	${[314, 199, 84].map(y => at(400, y,
		`<g stroke="${INK}" stroke-width="6">
		<path d="M-176 -17L-306 6L-300 42L-165 40Q0 110 165 40L300 42L306 6L176 -17Z" fill="#cfaa78"/>
		<path d="M-176 -17L-306 6L-171 18Q0 78 171 18L306 6L176 -17Q0 -93 -176 -17Z" fill="#fff3cd"/>
		<ellipse cy="-9" rx="72" ry="25" fill="#845f50"/></g>`)).join("")}
	<path d="M400 4V396" stroke="${BLUE}" stroke-width="10" stroke-dasharray="16 10"/>`,
};

const groups = [
	[[47, 123], [100, 123], [153, 123], [47, 176], [100, 176], [153, 176], [47, 229], [100, 229], [153, 229]],
	[[43, 187], [95, 173], [144, 187], [191, 170], [60, 137], [115, 124], [171, 130], [69, 230], [128, 232], [178, 221]],
	[[52, 62], [165, 141], [47, 220]],
];
export const particles: Picture = {
	label: "A zeigt ein enges Gitter mit kurzen Zitterbewegungen. In B liegen die Teilchen dicht und bewegen sich aneinander vorbei. In C sind die Abstände groß und die Wege lang.",
	art: `<rect width="800" height="400" fill="#fff6de"/>
	${groups.map((dots, i) => at(24 + i * 258, 22,
		`<rect width="234" height="268" rx="20" stroke="${INK}" fill="#f8fcff" stroke-width="6"/>
		${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="${BLUE}"/>`).join("")}
		<g stroke="${GREEN}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round">
		<path d="${[
			"M32 91L47 76L62 91M85 91L100 76L115 91M138 91L153 76L168 91",
			"M58 98Q95 48 150 66M131 42L150 66L122 78M205 86V37M188 55L205 37L220 55",
			"M86 62H201M178 41L201 62L178 83M130 141H35M58 120L35 141L58 162M82 220H187M164 199L187 220L164 241",
		][i]}"/></g>${label(117, 320, "ABC"[i])}`
	)).join("")}`,
};
