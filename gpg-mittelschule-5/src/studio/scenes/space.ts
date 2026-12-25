// Space: the eight planets and how the earth came to be.
import { GREEN, INK, label, RED, BLUE } from "./ink";
import { at, type Picture, since, when } from "./picture";
import { cloud, night } from "./props";

/** Middle and size of each planet; distances and sizes are not to scale. */
export const PLANETS: [name: string, x: number, r: number, colour: string][] = [
	["Merkur", 150, 12, "#a89c8c"],
	["Venus", 202, 18, "#e6c27a"],
	["Erde", 262, 20, "#4f9fd0"],
	["Mars", 320, 15, "#c8583a"],
	["Jupiter", 420, 56, "#d9a878"],
	["Saturn", 556, 42, "#e9cb8a"],
	["Uranus", 666, 28, "#9fdbe0"],
	["Neptun", 744, 27, "#4668c8"],
];
const planet = (i: number): string => {
	const [, , r, colour] = PLANETS[i];
	const ball = `<circle r="${r}" fill="${colour}"/>`;
	const shade = `<path d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${r * 1.25} ${r * 1.25} 0 0 0 0 ${-r}Z" fill="#0b1030" opacity=".28"/>`;
	if (i === 2) return `${ball}<path d="M-12-10C-4-18 6-14 4-6S-6 2-10-1-16-6-12-10ZM2 2C12-2 16 6 10 12S0 10 2 2Z" fill="#6fae57"/>${shade}`;
	if (i === 4) return `${ball}<path d="M-54-14Q0-4 54-14M-55 6Q0 18 55 6M-47-30Q0-22 47-30M-46 28Q0 38 46 28" stroke="#b5784a" stroke-width="7" fill="none"/><ellipse cx="22" cy="16" rx="13" ry="8" fill="#b5442c"/>${shade}`;
	if (i === 5) return `<ellipse rx="74" ry="17" fill="none" stroke="#c9a566" stroke-width="11" transform="rotate(-14)"/>${ball}<path d="M-41-8Q0 4 41-8M-39 14Q0 24 39 14" stroke="#c9a566" stroke-width="6" fill="none"/>${shade}<path d="M-72 18A74 17 -14 0 0 72-18" fill="none" stroke="#f3dfae" stroke-width="11"/>`;
	return `${ball}${shade}`;
};
const orbit = (x: number): string => {
	const r = x + 420;
	return `<path d="M${x - 40} 0Q${x + 42} 200 ${x - 40} 400" fill="none" stroke="#8fa3dc" stroke-width="2" opacity=".45" data-r="${r}"/>`;
};
const sunLeft = `<circle cx="-46" cy="200" r="176" fill="#ffb02e" opacity=".25"/><circle cx="-46" cy="200" r="150" fill="#ffc53d"/><path d="M62 96C84 130 92 160 94 200 92 240 84 270 62 304" stroke="#ff8f2a" stroke-width="7" fill="none" opacity=".6"/><g fill="#ffe08a"><circle cx="22" cy="150" r="13"/><circle cx="52" cy="236" r="17"/><circle cx="10" cy="270" r="9"/></g>`;
/** The planet of the look is named; look 8 shows the earth as the third. */
export const planets: Picture = {
	label: "Die Sonne und die acht Planeten nebeneinander, nicht maßstabsgetreu",
	art: `${night("#0f1334", "#2c3a78")}${PLANETS.map(([, x]) => orbit(x)).join("")}${sunLeft}${PLANETS.map(([name, x, r, colour], i) =>
		`${when(String(i), `<circle cx="${x}" cy="200" r="${r + 15}" fill="${colour}" opacity=".45"/><circle cx="${x}" cy="200" r="${r + 15}" fill="none" stroke="#ffe08a" stroke-width="5"/>`)}${at(x, 200, planet(i))}${when(String(i), `<path d="M${x} ${200 - r - 18}V104" stroke="#ffe08a" stroke-width="4"/>${label(Math.min(Math.max(x, 150), 690), 72, `${i + 1}. ${name}`, "#fffdf6", INK, 44)}`)}`,
	).join("")}${when("8", `${label(262, 72, "3. Erde", "#fffdf6", BLUE, 44)}<path d="M262 104V174" stroke="#ffe08a" stroke-width="4"/>${label(255, 340, "innen: Gestein", "#fffdf6", "#7d4520", 38)}${label(600, 340, "außen: Gas", "#fffdf6", BLUE, 38)}<path d="M136 300V286H334V300M364 300V286H776V300" stroke="#fffdf6" stroke-width="4" fill="none"/>`)}`,
};

/* ---------- how the earth came to be ---------- */
const swirl = `<g class="breathe">${Array.from({ length: 46 }, (_, i) => {
	const a = i * 0.62;
	const d = 26 + i * 5.2;
	return `<circle cx="${(400 + Math.cos(a) * d * 1.35).toFixed(0)}" cy="${(200 + Math.sin(a) * d * 0.62).toFixed(0)}" r="${8 + (i % 5) * 4}" fill="${["#c98a6a", "#8f7ab8", "#e0a96a", "#6f86c4"][i % 4]}" opacity=".62"/>`;
}).join("")}<circle cx="400" cy="200" r="44" fill="#ffd76a"/><circle cx="400" cy="200" r="66" fill="#ffb02e" opacity=".35"/></g>`;
const rocks = [
	[180, 90, 16], [610, 70, 13], [660, 290, 18], [150, 300, 12], [240, 190, 9], [560, 190, 10],
]
	.map(([x, y, r]) => `<path d="M${x - r} ${y}l${r * 0.5} ${-r}h${r}l${r * 0.5} ${r}-${r * 0.6} ${r}h-${r}Z" fill="#8a7a72"/><path d="M${x + (x < 400 ? -r * 3 : r * 3)} ${y - r * 1.6}L${x} ${y}" stroke="#ffb02e" stroke-width="5" opacity=".7"/>`)
	.join("");
const globe = (fill: string, inside: string, edge = "none"): string =>
	`<clipPath id="young"><circle cx="400" cy="200" r="150"/></clipPath><circle cx="400" cy="200" r="162" fill="${edge}" opacity=".35"/><circle cx="400" cy="200" r="150" fill="${fill}"/><g clip-path="url(#young)">${inside}</g>`;
const volcano = (x: number, y: number, s: number): string =>
	at(x, y, `<path d="M-46 30L-14-26H14L46 30Z" fill="#9a7a68" stroke="#3f2e28" stroke-width="4"/><path d="M-14-26H14L8-10 0-18-8-8Z" fill="#ff7a2a"/><path class="flicker" d="M-8-30C-14-48 0-52-2-66 12-54 14-42 8-30Z" fill="#ffb02e"/><path d="M4-68C-10-84 14-92 4-108" stroke="#cfc8c0" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>`, s);
const coasts = `<path d="M270 90C330 60 380 96 372 130S312 176 292 214 246 190 240 150ZM430 80C500 66 560 130 552 176 520 190 500 160 470 170S420 130 430 80ZM330 260C370 240 410 270 398 306S330 330 316 300Z" fill="#6fae57"/>`;
const drops = `<g stroke="#dff2ff" stroke-width="6" stroke-linecap="round">${Array.from({ length: 22 }, (_, i) => `<path d="M${262 + ((i * 61) % 280)} ${70 + ((i * 47) % 230)}l-7 24"/>`).join("")}</g>`;
export const young: Picture = {
	label: "Die Erde entsteht: Staubwolke, glühende Kugel, Kruste mit Vulkanen, Ozeane und erstes Leben",
	art: `${night("#0f1334", "#27306a")}
	${when("0", swirl)}
	${when("1", `${rocks}${globe("#d9481f", `<path d="M250 130C320 100 340 160 410 140S520 90 560 150M246 220C330 190 370 260 450 230S540 210 560 240M290 310C350 280 420 330 500 300" stroke="#ffd24a" stroke-width="22" fill="none" stroke-linecap="round"/><g fill="#7a1f10" opacity=".55"><ellipse cx="452" cy="106" rx="34" ry="13"/><ellipse cx="300" cy="176" rx="22" ry="10"/><ellipse cx="478" cy="270" rx="40" ry="14"/><ellipse cx="352" cy="272" rx="20" ry="9"/></g><g fill="#fff0b0"><circle cx="372" cy="176" r="8"/><circle cx="504" cy="186" r="11"/><circle cx="330" cy="98" r="7"/></g>`, "#ff8f2a")}`)}
	${when("2", globe("#5f4a42", `<path d="M250 170L320 190 350 240 420 236 470 280 540 260M320 190L350 120 430 100M420 236L450 170 540 150" stroke="#ff8f2a" stroke-width="8" fill="none"/>${volcano(330, 170, 0.95)}${volcano(460, 200, 1.1)}${volcano(370, 300, 0.85)}`, "#b8a89c"))}
	${since(3, globe("#3f8fce", `${when("3", `<path d="M270 90C330 60 380 96 372 130S312 176 292 214 246 190 240 150ZM430 80C500 66 560 130 552 176 520 190 500 160 470 170S420 130 430 80Z" fill="#7a6354"/>`)}${since(4, coasts)}`, "#bfe2f5"))}
	${when("3", `${at(300, 74, cloud("#dfe6ee"), 1.3)}${at(500, 84, cloud("#c9d3de"), 1.4)}${at(400, 50, cloud("#eef2f6"), 1.2)}${drops}`)}
	${since(4, `<g transform="translate(610 250)"><path d="M-66-70L-12-20" stroke="#fffdf6" stroke-width="7"/><circle r="84" fill="#cfeaf6" stroke="#fffdf6" stroke-width="10"/><g class="breathe"><ellipse cx="-24" cy="-16" rx="26" ry="16" fill="#6fae57"/><circle cx="-30" cy="-18" r="6" fill="#2c7040"/><ellipse cx="26" cy="24" rx="22" ry="13" fill="#8a6fc0"/><circle cx="30" cy="24" r="5" fill="#4a3580"/><path d="M12-40q14-10 24 0t24 0" stroke="#2c7040" stroke-width="7" fill="none" stroke-linecap="round"/></g></g>`)}
	${when("0", label(400, 366, "Wolke aus Gas und Staub", "#fffdf6", INK, 38))}${when("1", label(400, 370, "glühend heiß", "#fffdf6", RED, 38))}${when("2", label(400, 370, "feste Kruste", "#fffdf6", INK, 38))}${when("3", label(400, 370, "Regen füllt die Ozeane", "#fffdf6", BLUE, 38))}${when("4", label(262, 366, "erstes Leben im Wasser", "#fffdf6", GREEN, 36))}`,
};
/** Three distances from the sun (a) and the air around the planet (l). */
export const distance: Picture = {
	label: "Ein Planet in drei möglichen Abständen zur Sonne, mit oder ohne Lufthülle",
	art: `${night("#0f1334", "#2c3a78")}<circle cx="40" cy="200" r="104" fill="#ffc53d"/><circle cx="40" cy="200" r="136" fill="#ffb02e" opacity=".25"/>${[260, 460, 680].map((x) => `<circle cx="${x}" cy="200" r="70" fill="none" stroke="#8fa3dc" stroke-width="4" stroke-dasharray="10 12"/>`).join("")}
	${[260, 460, 680]
		.map((x, i) =>
			when(
				`a${i}`,
				`${when("l1", `<circle cx="${x}" cy="200" r="98" fill="#bfe2f5" opacity=".5"/>`)}<circle cx="${x}" cy="200" r="70" fill="${["#c9824a", "#3f8fce", "#dcebf4"][i]}"/>${at(x, 200, [
					'<path d="M-50-20Q0-40 50-14M-58 14Q0-8 56 20M-36 46Q0 30 40 44" stroke="#8a4a22" stroke-width="8" fill="none"/><g stroke="#ffe0b8" stroke-width="7" fill="none" stroke-linecap="round" class="waves"><path d="M-30-84q12-14 0-28t0-28"/><path d="M4-88q12-14 0-28t0-28"/><path d="M38-84q12-14 0-28t0-28"/></g>',
					'<path d="M-46-36C-20-60 10-44 0-24S-30-6-42-14ZM10 6C44-6 60 20 36 40S4 30 10 6Z" fill="#6fae57"/>',
					'<path d="M-44-24L-10-44 16-20 48-34M-56 20L-14 6 14 34 54 14" stroke="#8fb4cc" stroke-width="7" fill="none"/><path d="M0-14V26M-18-4L18 16M18-4L-18 16" stroke="#5f8fae" stroke-width="6" stroke-linecap="round"/>',
				][i])}`,
			),
		)
		.join("")}
	${when("a0", label(420, 354, "Wasser verdampft", "#fffdf6", RED, 40))}${when("a1+l0", label(460, 354, "Wasser bleibt flüssig", "#fffdf6", BLUE, 40))}${when("a1+l1", label(460, 354, "Hier ist Leben möglich!", "#fffdf6", GREEN, 40))}${when("a2", label(560, 354, "Wasser gefriert", "#fffdf6", "#33668f", 40))}`,
};
