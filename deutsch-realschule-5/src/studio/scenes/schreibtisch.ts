// Pictures of the room "Schreibtisch" (Schreiben).
import { figure } from "../people";
import { at, type Picture, since, when } from "./picture";
import {
	bubble,
	book,
	dog,
	door,
	envelope,
	heart,
	house,
	indoor,
	lines,
	outdoor,
	pane,
	pencil,
	pin,
	plant,
	sheet,
	shelf,
	shine,
	table,
	text,
	tick,
	tree,
	waves,
} from "./props";

/** Text that starts at x, as on a written page. */
const line = (value: string, x: number, y: number, colour = "#2a2430", size = 40): string =>
	`<text x="${x}" y="${y}" font-size="${size}" font-weight="600" fill="${colour}">${value}</text>`;

export const ideaStar: Picture = {
	label: "Juna am Schreibtisch, daneben ein Ideenstern zum Büchertausch und ein Blatt",
	art: `${indoor("#f4d3cf", "#a8705f", "#84513f")}
	<g stroke="#8a5a56" stroke-width="6" stroke-linecap="round">${[
		[96, 60],
		[356, 60],
		[70, 190],
		[384, 190],
	]
		.map(([x, y]) => `<path d="M226 128L${x} ${y}"/>`)
		.join("")}</g>
	<ellipse cx="226" cy="128" rx="82" ry="52" fill="#ffd166"/>${at(210, 158, book("#d9513f", 34, 52))}${at(248, 158, book("#2f7a5c", 34, 58))}
	${at(92, 58, `<circle r="42" fill="#fff"/>${text("Di", 42, "#12797a")}`)}${at(360, 58, `<circle r="42" fill="#fff"/><g transform="scale(.52) translate(0 58)">${house("#e8c79c", "#c8604f")}</g>`)}${at(72, 196, `<circle r="42" fill="#fff"/>${text("Do", 42, "#12797a")}`)}${at(384, 196, `<circle r="42" fill="#fff"/>${at(0, 28, book("#8f5aa8", 40, 54))}`)}
	${at(236, 390, `${when("0", figure("juna", { mood: "think", glance: 3, right: [44, -98, 20, -138] }))}${when("1", figure("juna", { mood: "sing", glance: 3, right: [52, -110, 78, -130], left: [-48, -108, -60, -132] }))}${when("2", figure("juna", { mood: "happy", glance: 3, right: [52, -104, 84, -118] }))}${when("3", figure("juna", { mood: "happy", glance: 3, right: [46, -106, 38, -146] }))}`)}
	${at(602, 202, `${sheet(330, 356)}
	${when("0", at(-120, -120, lines(240, 14, "#e4dfd2", 19)))}
	${when("1", `<path d="M-150-160H150V34H-150Z" fill="#8fa6c9"/><path d="M-150-10H150V34H-150Z" fill="#6b7f9e"/>${at(-60, 0, door("#a94f43"), 0.74)}${at(70, 18, `${book("#d9513f", 62, 40)}<g fill="#dff1ff"><path d="M-40 6q-8 14 0 16 8-2 0-16ZM40 2q-8 14 0 16 8-2 0-16Z"/></g>`)}<g stroke="#dff1ff" stroke-width="4" stroke-linecap="round">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-130 + i * 52} ${-140 + (i % 2) * 34}l-6 22"/>`).join("")}</g>${at(-140, 64, lines(280, 6, "#8b93a5", 18))}`)}
	${when("2", `${at(0, -124, text("Büchertausch", 41, "#a5281d"))}${line("Dienstag:", -136, -62, "#12797a")}${line("Aula", -136, -14)}${line("Donnerstag:", -136, 62, "#12797a")}${line("Bücherei", -136, 110)}`)}
	${when("3", `${at(0, -118, heart(1.6))}${at(0, -36, text("Gute Idee,", 42))}${at(0, 24, text("weil …", 46, "#a5281d"))}${at(-120, 74, lines(240, 5, "#8b93a5", 19))}`)}`)}
	${at(436, 372, pencil(110), 1, 18)}`,
};

const toy = `<g class="bounce"><path d="M-44-20C-44-54 6-60 30-44 52-40 54-12 38 0H-30C-40-4-44-12-44-20Z" fill="#ffd23f"/><circle cx="-30" cy="-54" r="24" fill="#ffd23f"/><path d="M-52-54L-76-48-52-42Z" fill="#e0762a"/><circle cx="-36" cy="-60" r="5" fill="#2a2024"/><path d="M-4-34C12-44 30-36 32-22 14-14-2-20-4-34Z" fill="#e8b22a"/></g><g fill="none" stroke="#5b6478" stroke-width="6"><circle cx="-20" cy="6" r="9"/><circle cx="24" cy="6" r="9"/></g>`;
const footprints = [0, 1, 2, 3]
	.map((i) => `<ellipse cx="${40 + i * 46}" cy="${384 - (i % 2) * 16}" rx="15" ry="7" fill="#8ec3df" opacity=".8"/>`)
	.join("");
export const redString: Picture = {
	label: "Ein Kind mit nassen Schuhen vor einem Bücherregal, unter dem eine rote Schnur liegt",
	art: `${indoor("#dfe5cf", "#a8794f")}${at(110, 60, pane(120, 110, "#9fb2c4"))}${footprints}${at(590, 320, shelf(330, 296, 3, 17))}
	${when("0 2", '<path d="M368 372C400 350 430 384 462 362S500 346 520 330" fill="none" stroke="#d2323a" stroke-width="7" stroke-linecap="round"/>')}${when("0", `${at(724, 80, bubble(130, 72, -40, 66, text("Piep!", 42)))}`)}
	${when("1", `<path d="M330 330C370 320 400 360 446 356" fill="none" stroke="#d2323a" stroke-width="7" stroke-linecap="round"/>${at(516, 362, toy, 1.25)}${at(632, 232, bubble(150, 78, -62, 72, text("Piep!", 46)))}`)}
	${when("2", `${at(400, 88, `<g class="drift"><ellipse rx="110" ry="30" fill="#8d95b8"/><path d="M-52-14C-46-62 46-62 52-14Z" fill="#cdeef5"/><g fill="#ffd166"><circle cx="-66" cy="4" r="8"/><circle cx="0" cy="14" r="8"/><circle cx="66" cy="4" r="8"/></g></g><path d="M-60 34L-120 230H120L60 34Z" fill="#fff2a8" opacity=".4"/>`)}${at(400, 262, text("???", 60, "#8a5a1c"))}`, "drop-in")}
	${when("3", `<path d="M368 372C400 350 430 384 462 362S500 346 520 330" fill="none" stroke="#d2323a" stroke-width="7" stroke-linecap="round"/>${at(470, 250, waves("#d2323a"))}${at(724, 80, bubble(130, 72, -40, 66, text("Piep!", 42)))}`)}
	${at(278, 388, `${when("0", figure("jona", { mood: "think", glance: 3 }))}${when("1", figure("jona", { mood: "happy", glance: 3, right: [46, -84, 54, -60], left: [-46, -104, -54, -128] }))}${when("2", figure("jona", { mood: "worried", glance: 3, right: [48, -110, 58, -140], left: [-48, -110, -58, -140] }))}${when("3", figure("jona", { mood: "think", glance: 3, right: [44, -104, 30, -150] }))}`)}`,
};

const coats = (["schwarz", "braun"] as const).flatMap((_, a) =>
	[0, 1].flatMap((b) =>
		[0, 1].map((k) =>
			when(
				`a${a}+b${b}+c${k}`,
				at(
					210,
					366,
					dog({
						fur: a ? "#a8693c" : "#3a3a46",
						dark: a ? "#7d4a28" : "#24242e",
						muzzle: a ? "#5a3522" : "#6a6a78",
						ears: b ? "down" : "up",
						tail: k ? "short" : "long",
						spot: "chest",
					}),
					1.55,
				),
				"quick",
			),
		),
	),
);
export const lostDog: Picture = {
	label: "Links ein Hund, der sich mit den Wörtern verändert, rechts ein Suchplakat",
	art: `${outdoor("#b9dff0", "#f5f8ea")}${at(400, 330, tree("#6aa65a", 1.25))}
	${coats.join("")}
	${at(630, 196, `<path d="M-10 100h20v110h-20Z" fill="#8a5a3a"/>${sheet(272, 300, `<rect x="-136" y="-150" width="272" height="60" fill="#c23a2b"/>${at(0, -119, text("Gesucht!", 46, "#fff"))}<rect x="-114" y="-76" width="228" height="186" fill="#d7ecd4"/>${at(-8, 98, dog({ muzzle: "#5a3522", spot: "chest" }), 1.12)}`)}${at(0, -146, pin("#ffd166"))}`)}
	${when("a1+b1+c1", at(420, 90, `${shine(78)}<circle r="42" fill="#fff"/>${tick("#2f9a4c", 1.3)}`), "drop-in")}`,
};

export const letter: Picture = {
	label: "Ein Brief an Mina, der nach und nach entsteht",
	art: `${indoor("#d9e6f2", "#a8795a")}${at(620, 60, pane(136, 120))}
	${at(660, 330, table(260, "#c98a55", 80))}${at(740, 250, plant("#4d86b8"), 0.62)}
	<g class="move" data-at="0:0,0 4:-30,-12">${when("0 1 2 3", at(286, 200, `${sheet(500, 376)}
		${since(1, `${line("Würzburg, 5. März", -150, -136, "#5b6478")}${line("Liebe Mina,", -222, -78, "#2f6db5", 44)}`)}
		${since(2, `${line("vielen Dank für", -222, -26)}${line("deine Karte.", -222, 22)}${at(-218, 52, lines(400, 2, "#9aa3b5", 22))}`)}
		${since(3, `${line("Viele Grüße", -222, 126, "#2c7d42", 44)}${line("Lea", -222, 170, "#2c7d42", 44)}`)}`))}</g>
	${when("4", `<g class="drift">${at(300, 180, envelope(280))}${at(300, 206, heart(1.5))}<path d="M60 120h70M40 170h80M70 220h56" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`, "drop-in")}
	${at(626, 392, `${when("0 1 2 3", figure("lina", { mood: "happy", glance: -3, left: [-50, -104, -76, -120], holds: at(-78, -124, pencil(64), 1, -28) }))}${when("4", figure("lina", { mood: "happy", glance: -3, left: [-52, -118, -64, -160] }))}`)}`,
};

export const draftPage: Picture = {
	label: "Ein Entwurf auf einem Blatt, der in drei Runden besser wird",
	art: `${indoor("#e3ddf0", "#9a7a62")}
	${at(330, 196, sheet(620, 352))}
	${when("0", `${line("Büchertausch morgen.", 44, 84, "#2a2430", 44)}${line("wir geben die bücher ab", 44, 156, "#2a2430", 44)}${line("dann sucht wir eins.", 44, 228, "#2a2430", 44)}`)}
	${when("1", `${line("Büchertausch morgen", 44, 84, "#2a2430", 44)}${line("um 10 Uhr, Aula.", 44, 140, "#1f6b38", 44)}${line("wir geben die bücher ab", 44, 212, "#2a2430", 44)}${line("dann sucht wir eins.", 44, 268, "#2a2430", 44)}`)}
	${when("2", `${line("Büchertausch morgen", 44, 84, "#2a2430", 44)}${line("um 10 Uhr, Aula.", 44, 140, "#2a2430", 44)}${line("wir geben die bücher ab.", 44, 212, "#2a2430", 44)}${line("Dann sucht wir eins.", 44, 268, "#2a2430", 44)}<g fill="none" stroke="#a86a00" stroke-width="7" stroke-linecap="round"><path d="M572 194a20 20 0 1 1-2 0M44 284h96"/></g>`)}
	${when("3", `${line("Büchertausch morgen", 44, 84, "#2a2430", 44)}${line("um 10 Uhr, Aula.", 44, 140, "#2a2430", 44)}${line("Wir geben die Bücher ab.", 44, 212, "#2a2430", 44)}${line("Dann suchen wir eins.", 44, 268, "#2a2430", 44)}<path d="M44 228h46M312 228h36M154 284h142" stroke="#c23a2b" stroke-width="7" stroke-linecap="round"/>`)}
	${at(330, 326, `${when("1", `<rect x="-120" y="-26" width="240" height="52" rx="26" fill="#1f6b38"/>${text("1: Inhalt", 40, "#fff")}`, "drop-in")}${when("2", `<rect x="-130" y="-26" width="260" height="52" rx="26" fill="#8a5600"/>${text("2: Aufbau", 40, "#fff")}`, "drop-in")}${when("3", `<rect x="-170" y="-26" width="340" height="52" rx="26" fill="#a5281d"/>${text("3: Schreibung", 40, "#fff")}`, "drop-in")}`)}
	${at(716, 392, `${when("0", figure("juna", { mood: "worried", glance: -3, left: [-42, -100, -22, -140] }))}${when("1 2", figure("juna", { mood: "think", glance: -3, left: [-50, -104, -62, -124], holds: at(-62, -128, pencil(60), 1, -24) }))}${when("3", figure("juna", { mood: "happy", glance: -2, left: [-48, -116, -56, -156], right: [48, -116, 56, -156] }))}`)}`,
};
