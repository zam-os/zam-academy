// Pictures of the room "Archiv" (Lesen).
import { figure } from "../people";
import { at, move, type Picture, since, when } from "./picture";
import {
	arrow,
	board,
	book,
	bubble,
	clock,
	crow,
	dog,
	door,
	fish,
	fox,
	grass,
	heart,
	hedgehog,
	house,
	indoor,
	kingfisher,
	lines,
	moon,
	night,
	openBook,
	outdoor,
	pane,
	pin,
	plant,
	radio,
	sheet,
	shelf,
	shine,
	sun,
	table,
	text,
	thought,
	tick,
	tree,
	tv,
	waves,
} from "./props";

const reeds = (x: number) =>
	`<g class="sway"><path d="M${x} 330q-6-70-2-118M${x + 16} 332q2-60 14-96M${x - 14} 332q-10-50-20-74" stroke="#4f8a4a" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="${x - 6}" y="190" width="9" height="34" rx="4" fill="#7a5638"/></g>`;
export const divingBird: Picture = {
	label: "Ein Eisvogel an einem Bach, darüber entsteht eine Notiz mit Pfeilen",
	art: `${outdoor("#a5d8e8", "#eaf7ee", "#a9d393", "#7fbf70")}
	<path d="M0 300C180 288 300 312 460 300S690 292 800 304V400H0Z" fill="#5aa9cf"/><path d="M0 322q50-10 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" fill="none" stroke="#fff" stroke-width="4" opacity=".45"/>
	<g transform="translate(0 44)"><path d="M800 150C710 158 640 178 560 176" fill="none" stroke="#7a5638" stroke-width="17" stroke-linecap="round"/><path d="M690 166l-22-30M624 178l-14 22" stroke="#7a5638" stroke-width="8" stroke-linecap="round"/><g fill="#6fae5c"><ellipse cx="662" cy="130" rx="19" ry="9" transform="rotate(-24 662 130)"/><ellipse cx="608" cy="206" rx="17" ry="8" transform="rotate(30 608 206)"/></g></g>
	${reeds(70)}${reeds(740)}
	${when("0 1 2", `<g class="drift">${at(330, 356, fish("#d7e6ee"))}</g>`)}<g class="drift">${at(180, 368, fish("#c1d6e2"), 0.8)}</g>
	${when("2", `${at(352, 304, '<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M-46 0q-14-30-34-34M-22-8q-6-36-20-52M22-8q6-36 20-52M46 0q14-30 34-34"/></g>')}`, "quick")}
	${move("0:600,216,1.15 1:600,216,1.15 2:352,330,1.15 3:600,216,1.15", `${when("0 1", kingfisher())}${when("2", kingfisher(true), "quick")}${when("3", `${kingfisher()}${at(-92, -44, fish("#d7e6ee"), 0.9, 70)}`)}`)}
	<rect x="24" y="22" width="566" height="82" rx="12" fill="#fff8dc"/><path d="M24 34a12 12 0 0 1 12-12h542a12 12 0 0 1 12 12v4H24Z" fill="#e0b04c"/>
	${since(1, at(108, 72, text("warten", 40, "#2f6db5")), "drop-in")}${since(2, `${arrow(188, 72, 222, 72, "#33415c", 6)}${at(312, 72, text("tauchen", 40, "#12797a"))}`, "drop-in")}${since(3, `${arrow(398, 72, 432, 72, "#33415c", 6)}${at(512, 72, text("hoch!", 40, "#2c7d42"))}`, "drop-in")}`,
};

const leaf = (colour: string) =>
	`<path d="M0-20C16-14 18 8 0 22-18 8-16-14 0-20Z" fill="${colour}"/><path d="M0-14V26" stroke="#000" stroke-width="2.500" opacity=".25"/>`;
const stone = `<g class="bounce"><path d="M-46 0C-54-38-28-62 4-60 38-58 54-30 46 0Z" fill="#9aa0b4"/><circle cx="-14" cy="-32" r="6" fill="#2a2430"/><circle cx="16" cy="-32" r="6" fill="#2a2430"/><path d="M-12-15q13 12 26 0" class="face-line" stroke-width="4"/></g>`;
export const fourTexts: Picture = {
	label: "Ein aufgeschlagenes Buch, aus dem vier verschiedene Szenen steigen",
	art: `${indoor("#e6d9ee", "#a57f5a")}
	${when("1", `${outdoor("#b7c6f0", "#fbe7d8", "#a7cf9a", "#7dba70")}${at(620, 300, `<path d="M-80-150h36v-24h14v24h20v-60h14v-14h14v14h14v-14h14v74h20v-24h14v24h20V20H-80Z" fill="#c4b3dc"/><path d="M-14 20v-44a18 18 0 0 1 36 0v44Z" fill="#6a4c7d"/><path d="M4-224l34 12-34 12Z" fill="#d94f70"/>`)}${at(230, 380, figure("jo", { mood: "sing", glance: 3 }))}${at(376, 380, stone)}${at(470, 236, bubble(150, 74, -54, 84, text("Hallo!", 42)))}`)}
	${when("2", `${outdoor()}${at(110, 330, tree("#6aa65a", 1.1))}<path d="M96 206C170 190 230 196 270 208" stroke="#7d5638" stroke-width="14" fill="none" stroke-linecap="round"/>${at(232, 200, crow(true), 1.25)}${at(512, 78, bubble(400, 78, -210, 66, text("Ich bin die Beste!", 40)))}${at(588, 372, fox(), 1.35)}${at(440, 372, '<ellipse cy="-8" rx="17" ry="12" fill="#a8703c"/><ellipse cx="22" cy="-6" rx="14" ry="10" fill="#8f5a2c"/>')}`)}
	${when("3", `${night()}${moon(640, 86, 38)}<path d="M0 330C200 300 420 350 800 312V400H0Z" fill="#26315c"/>${[
		[140, 130, "#e0913a", 20],
		[250, 210, "#d2603a", -30],
		[360, 120, "#e8b84a", 60],
		[470, 220, "#c9553d", 10],
		[560, 160, "#e0913a", -50],
	]
		.map(
			([x, y, colour, turn], i) =>
				`<g class="drift" style="animation-delay:${i * -0.8}s">${at(Number(x), Number(y), leaf(String(colour)), 1.25, Number(turn))}</g>`,
		)
		.join("")}${at(130, 262, '<g class="drift" fill="none" stroke="#dfe7ff" stroke-width="7" stroke-linecap="round" opacity=".7"><path d="M0 0C90-26 160 20 250-8 290-22 270-50 244-38"/><path d="M60 40C170 16 260 54 400 24"/></g>')}`)}
	${when("4", `<rect width="800" height="400" fill="#f4f1e6"/><path d="M0 0H800V16H0ZM0 384H800V400H0Z" fill="#c9bfa0"/><path d="M250 310H560" stroke="#7a5638" stroke-width="16" stroke-linecap="round"/>${at(400, 304, crow(), 2.1)}<g stroke="#8d8672" stroke-width="4" fill="none"><path d="M262 144H170M470 210L620 150M560 236H650"/></g>${at(98, 144, text("Schnabel", 40, "#5a5445", 'style="font-size:36px"'))}${at(690, 130, text("Flügel", 40, "#5a5445"))}${at(716, 238, text("Federn", 40, "#5a5445", 'style="font-size:36px"'))}`)}
	${when("0", `${at(400, 334, table(420, "#c98a55", 90))}${at(400, 250, openBook(300))}${at(352, 158, crow(), 1.05)}${at(130, 320, plant())}${at(690, 320, shelf(150, 230, 3, 13))}`)}`,
};

const ripple =
	'<path class="drift" d="M-150 0q22-10 44 0t44 0 44 0 44 0 44 0 44 0" fill="none" stroke="#dcecff" stroke-width="5" stroke-linecap="round" opacity=".7"/>';
export const brookAtNight: Picture = {
	label: "Ein Bach bei Mondschein mit Stein, Blatt und Kiesel",
	art: `${night("#1a2350", "#4a5f97")}<path d="M0 230C120 200 260 240 400 224S660 196 800 226V400H0Z" fill="#2c4a5c"/><path d="M0 262C140 244 280 270 430 256S690 246 800 262V350C660 366 520 340 380 356S130 372 0 352Z" fill="#3b7fae"/><path d="M0 352C130 372 240 372 380 356S660 366 800 350V400H0Z" fill="#23404d"/>
	${at(210, 286, ripple)}${at(420, 318, ripple)}${at(650, 292, ripple)}${at(80, 252, tree("#35604f", 0.9))}
	${at(190, 300, '<path d="M-54 14C-60-30-26-50 8-46 46-42 60-12 52 14Z" fill="#8a93ab"/><path d="M-34-20C-20-38 6-38 20-30" stroke="#fff" stroke-width="5" fill="none" opacity=".4" stroke-linecap="round"/>')}
	${when("water", at(256, 214, `<g class="waves" fill="none" stroke="#bfe6ff" stroke-width="6" stroke-linecap="round"><path style="--i:0" d="M0 40q18-14 0-28"/><path style="--i:1" d="M18 46q26-20 0-42"/></g>${at(98, 0, text("pssst", 42, "#dff3ff"))}`), "drop-in")}
	${move("0:400,96,1.2,20 leaf:420,284,1.2,86", `<g class="drift">${leaf("#e8a53a")}</g>`)}
	${move("0:566,346 pebble:620,300", '<ellipse rx="20" ry="14" fill="#c9b48a"/><path d="M-9-5q8-6 16-2" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>')}${when("pebble", `${at(650, 214, text("Klack!", 58, "#ffd166"))}<g fill="none" stroke="#ffd166" stroke-width="6" stroke-linecap="round"><path d="M590 270l-14-16M622 262v-20M654 270l14-16"/></g>`, "drop-in")}
	${moon(690, 70, 36)}${when("moon", `${at(540, 70, text("still …", 42, "#fff3c4"))}`, "drop-in")}`,
};

const gardenShed = `${outdoor("#a9d9ea", "#f0f8ea")}${at(690, 336, tree("#6aa65a"))}${at(590, 330, house("#c99a6a", "#6d8a5a"), 1.25)}<path d="M0 334H410" stroke="#fff" stroke-width="0"/><g fill="#e6c89a">${[20, 62, 104, 146].map((x) => `<path d="M${x} 262l13-16 13 16v76h-26Z"/>`).join("")}<path d="M10 284H186v11H10ZM10 316H186v11H10Z"/></g>${grass(300, 372)}${grass(740, 384)}`;
export const dogAtTheShed: Picture = {
	label: "Amira steht im Garten, vor der Laube sitzt ein fremder Hund",
	art: `${gardenShed}

	${when("1 2 3", at(452, 366, dog({ spot: "chest" }), 1.05), "drop-in")}
	${at(234, 388, `${when("0", figure("amira", { mood: "happy", glance: 2 }))}${when("1", figure("amira", { mood: "sing", glance: 3 }))}${when("2", figure("amira", { mood: "think", glance: 3, left: [-42, -98, -26, -112], right: [44, -92, 30, -128] }))}${when("3", figure("amira", { mood: "think", glance: 3, right: [48, -100, 62, -116] }))}`)}
	${when("2", at(236, 92, thought(170, 92, 0, 104, heart(1.25))), "drop-in")}${when("3", `${at(470, 128, thought(120, 92, 6, 98, text("?", 66, "#d2423a")))}<path d="M486 270h28" stroke="#d2423a" stroke-width="9" stroke-linecap="round"/><circle cx="502" cy="284" r="9" fill="#ffc53d"/>`, "drop-in")}`,
};

export const threeSheets: Picture = {
	label: "An einer Pinnwand hängen ein Plan, ein Plakat und eine Schülerzeitung",
	art: `${indoor("#dce9dd", "#a97f58")}${at(400, 176, board(748, 318))}
	${at(156, 178, sheet(214, 220, `<rect x="-107" y="-110" width="214" height="42" fill="#2f6db5"/>${at(0, -88, text("Plan", 40, "#fff"))}<path d="M-92-46H92V88H-92ZM-92 20H92M-14-46V88" fill="none" stroke="#5b6478" stroke-width="4"/>${at(-52, -12, text("Di", 40))}${at(-52, 54, text("Do", 40))}${at(40, -13, '<path d="M-26 16V-8L0-24 26-8V16Z" fill="#c8604f"/>')}${at(40, 78, `${at(-14, 0, book("#d9513f", 24, 40))}${at(14, 0, book("#7fae5c", 24, 46))}`)}`))}${at(156, 68, pin())}
	${at(402, 170, sheet(226, 262, `<path d="M-113-131H113V131H-113Z" fill="#ffd76a"/>${at(0, -88, text("BRING", 56, "#a5281d"))}${at(0, -36, text("EIN BUCH", 40, "#2a2430"))}${at(0, 12, text("MIT!", 56, "#a5281d"))}${at(0, 118, book("#2f7a5c", 60, 66))}`))}${at(402, 42, pin("#2f6db5"))}
	${at(646, 178, sheet(230, 220, `${at(0, -82, text("Pausenpost", 40, "#2a2430", 'style="font-size:35px"'))}<path d="M-92-58H92" stroke="#2a2430" stroke-width="4"/>${at(-90, -36, lines(82, 4, "#aab0bd", 15))}${at(40, 6, '<path d="M-44 0H44" stroke="#33415c" stroke-width="9"/><path d="M-46-28v56M46-28v56" stroke="#33415c" stroke-width="20" stroke-linecap="round"/>')}${at(-60, 88, book("#8f5aa8", 46, 50))}${at(30, 88, book("#8f5aa8", 70, 46))}`))}${at(646, 68, pin("#2c7d42"))}
	${when("plan", at(156, 330, `<rect x="-121" y="-26" width="242" height="52" rx="26" fill="#2f6db5"/>${text("Wann? Wo?", 38, "#fff")}`), "drop-in")}${when("poster", at(402, 330, `<rect x="-104" y="-26" width="208" height="52" rx="26" fill="#c23a2b"/>${text("Mach mit!", 40, "#fff")}`), "drop-in")}${when("paper", at(646, 330, `<rect x="-104" y="-26" width="208" height="52" rx="26" fill="#7446a8"/>${text("Haha!", 42, "#fff")}`), "drop-in")}`,
};

export const livingRoom: Picture = {
	label: "Mira im Wohnzimmer mit Radio, Fernseher und Zeitschrift",
	art: `${indoor("#f5dfc6", "#a4744c")}${at(98, 74, pane(120, 100))}${when("2", at(98, 74, '<path d="M0 0H120V100H0Z" fill="#1f2a55"/><circle cx="88" cy="28" r="12" fill="#fff0b8"/>'))}
	${at(400, 84, `${when("0", clock(4, 0))}${when("1", `<circle r="40" fill="#fff8e6"/><path d="M0 0V-34A34 34 0 0 1 23-25Z" fill="#59a84d"/>${clock(4, 7).replace('fill="#fff8e6"', 'fill="none"')}`)}${when("2", `<circle r="40" fill="#fff8e6"/><circle r="34" fill="#e8674a"/>${clock(8, 5).replace('fill="#fff8e6"', 'fill="none"')}`)}${when("3", `<circle r="40" fill="#fff8e6"/><path d="M0 0V-34A34 34 0 0 1 29 17Z" fill="#59a84d"/>${clock(4, 10).replace('fill="#fff8e6"', 'fill="none"')}`)}`)}
	${at(250, 332, table(190, "#c98a55", 76))}${at(222, 256, radio())}${when("1", `${at(222, 256, radio(true))}${at(306, 214, waves("#2f9a4c"))}${at(222, 112, "")}`)}
	${at(640, 332, table(230, "#8f5d38", 66))}${at(640, 266, tv())}${when("2", at(640, 266, tv(`<rect x="-98" y="-58" width="196" height="116" fill="#4f7d94"/>${moon(58, -26, 14)}<path d="M-98 30H98V58H-98Z" fill="#3f6d49"/>${at(0, 40, hedgehog(), 0.9)}`)))}
	${when("0 1 2", at(300, 254, `<path d="M0 0H54L48-8H6Z" fill="#4f94bd"/>`))}
	${at(450, 392, `${when("0", figure("mira", { mood: "think", glance: 0, right: [42, -96, 14, -138] }))}${when("1", figure("mira", { mood: "happy", glance: -3, left: [-44, -100, -40, -146] }))}${when("2", figure("mira", { mood: "happy", glance: 3, right: [46, -100, 40, -112] }))}${when("3", figure("mira", { mood: "happy", glance: 0, left: [-42, -86, -22, -84], right: [42, -86, 22, -84], holds: `<path d="M-46-116L0-108 46-116V-72L0-64-46-72Z" fill="#eaf4fb"/><path d="M0-108V-64" stroke="#8fb0c8" stroke-width="3"/><g transform="translate(-20 -70) scale(.36)">${crow()}</g><path d="M10-98l28-4M10-88l28-4M10-78l20-3" stroke="#8fb0c8" stroke-width="3"/>` }))}`)}`,
};

const library = `${at(520, 330, `<path d="M-190-170H190V0H-190Z" fill="#e8c79c"/><path d="M-214-166L0-250 214-166Z" fill="#8a5a86"/><path d="M-190-176H190V-158H-190Z" fill="#6d4469"/>${at(-120, -112, pane(66, 66, "#ffe9a8"))}${at(58, -112, pane(66, 66, "#ffe9a8"))}<path d="M-168-34H-72V0H-168ZM72-34H168V0H72Z" fill="#d3ad80"/>`)}`;
export const searchHits: Picture = {
	label: "Jona steht mit dem Handy vor der Stadtbücherei",
	art: `${outdoor("#a6d6ea", "#f3f8ec")}${sun(80, 70, 26)}${library}<path d="M0 330H800V400H0Z" fill="#c9bda8"/><path d="M0 330H800" stroke="#a99b84" stroke-width="5"/>
	${when("0 3", at(520, 330, door("#4d86b8"), 0.72))}${when("1 2", at(520, 330, `<path d="M-32-140H32V0H-32Z" fill="#fff0b8"/>${door("#4d86b8", true).replace("#2b2436", "#ffe9a8")}`, 0.72))}
	${when("1", `${at(296, 92, `<rect x="-122" y="-50" width="244" height="100" rx="14" fill="#fff"/>${at(-76, 0, tick("#2f9a4c", 1.4))}${at(34, 0, text("10–13", 42))}`)}`, "drop-in")}
	${when("2", `${at(296, 92, `<rect x="-106" y="-50" width="212" height="100" rx="14" fill="#e9dcc0"/>${at(0, 0, text("2019", 56, "#8a7548"))}<path d="M-106-50l44 0M-106-50v40M-106-50l34 32M-94-50q2 20-12 24M-78-50q4 30-28 38" stroke="#b7a57c" stroke-width="3" fill="none"/>`)}`, "drop-in")}
	${when("3", `${at(296, 92, `<rect x="-106" y="-56" width="212" height="112" rx="4" fill="#fff"/><path d="M-94-44H94V40H-94Z" fill="#b5d2df"/>${at(0, 40, house("#e8c79c", "#8a5a86"), 0.52)}${at(70, 0, text("?", 64, "#d2423a"))}`)}`, "drop-in")}
	${move("0:180,392 1:366,392 2:120,392 3:180,392", `${when("0 3", figure("jona", { mood: "think", glance: 1, right: [40, -88, 26, -104], holds: '<rect x="14" y="-128" width="24" height="40" rx="5" fill="#2f2a3a"/><rect x="17" y="-123" width="18" height="29" fill="#bfe3ff"/>' }))}${when("1", figure("jona", { mood: "happy", glance: 3, right: [48, -110, 60, -140] }))}${when("2", figure("jona", { mood: "worried", glance: -3 }))}`)}`,
};

/* ---------- Märchen, Fabel, Spielszene, Diagramm ---------- */
const peak = (x: number, h: number, i: number): string =>
	`<path d="M${x - 66} 286L${x} ${286 - h} ${x + 66} 286Z" fill="${i % 2 ? "#6a5b9a" : "#7a6bab"}"/><path d="M${x - 17} ${286 - h * 0.74}L${x} ${286 - h} ${x + 17} ${286 - h * 0.74} ${x + 5} ${286 - h * 0.8} ${x - 5} ${286 - h * 0.7}Z" fill="#fff"/>`;
const stranger = (colour: string): string =>
	`<path d="M-30 0C-34-60-22-104 0-112 22-104 34-60 30 0Z" fill="${colour}"/><circle cy="-80" r="17" fill="#f0cba4"/><path d="M-20-72C-20-102 20-102 20-72 14-90-14-90-20-72Z" fill="#000" opacity=".22"/><g class="eyes"><circle cx="-6" cy="-80" r="2.600" fill="#2a2024"/><circle cx="6" cy="-80" r="2.600" fill="#2a2024"/></g>`;
const goldenKey = `<g transform="rotate(-14)"><path d="M0 0V74M0 48H26M0 72H22" stroke="#c98a1a" stroke-width="13" stroke-linecap="round" fill="none"/><circle cy="-30" r="33" fill="#ffe08a" stroke="#e0a13a" stroke-width="12"/><g class="eyes"><circle cx="-10" cy="-36" r="4" fill="#2a2024"/><circle cx="10" cy="-36" r="4" fill="#2a2024"/></g><path d="M-10-22Q0-12 10-22" fill="none" stroke="#2a2024" stroke-width="4" stroke-linecap="round"/></g>`;
const count = (value: string): string => `${shine(56)}<circle r="32" fill="#fffdf6"/>${text(value, 48, "#74408f")}`;
export const fairyTale: Picture = {
	label: "Ein Kind vor einer Bergkette, ein goldener Schlüssel mit Gesicht, drei Gestalten in Umhängen und ein Tor",
	art: `${outdoor("#8f7cc0", "#fbd9b0", "#8fb377", "#6f9a5c")}
	${[92, 176, 262, 346, 430, 514, 598].map((x, i) => peak(x, [128, 160, 138, 172, 142, 156, 122][i], i)).join("")}
	<path d="M0 282C180 268 420 292 800 274V400H0Z" fill="#7faa68"/><path d="M0 330C190 306 340 342 800 318V400H0Z" fill="#699358"/>
	${at(400, 44, `<path d="M-232-34H232l-14 34 14 34H-232l14-34Z" fill="#f6e3b4" stroke="#c9a26a" stroke-width="4"/>${when("start", '<path d="M-232-34H232l-14 34 14 34H-232l14-34Z" fill="#ffd166"/>')}${text("Es war einmal …", 46, "#5c3a1e")}`)}
	${at(712, 388, `<path d="M-78 0V-128C-78-196 78-196 78-128V0Z" fill="#8d8798"/><path d="M-52 0V-122C-52-168 52-168 52-122V0Z" fill="#6f4a2e"/><path d="M0-156V0M-52-60H52" stroke="#4c3220" stroke-width="5"/><circle cx="16" cy="-74" r="7" fill="#f2b632"/><path d="M-78-40H-52M-78-88H-52M52-40H78M52-88H78" stroke="#6b6575" stroke-width="5"/>`)}
	${at(120, 392, figure("kind", { mood: "happy", glance: 3, right: [50, -108, 78, -124] }))}
	${at(300, 290, `<g class="bounce">${goldenKey}</g>`)}${when("key", at(262, 160, bubble(440, 72, 34, 82, text("Hilf drei Fremden!", 42))), "drop-in")}
	${[452, 530, 608].map((x, i) => at(x, 384 - (i % 2) * 6, stranger(["#b8472f", "#2f6d7a", "#8a6a1e"][i]), 0.9)).join("")}
	${when("seven", at(690, 126, count("7")), "drop-in")}${when("three", at(530, 236, count("3")), "drop-in")}`,
};

const cheese = `<path d="M-34 14L22-22C34-18 36 0 34 14Z" fill="#ffd23f"/><path d="M-34 14H34V24H-34Z" fill="#e8a92a"/><circle cx="8" cy="2" r="5" fill="#e8a92a"/><circle cx="22" cy="-6" r="4" fill="#e8a92a"/>`;
const noteSign = (x: number, y: number, s = 1): string =>
	at(x, y, '<g class="drift"><ellipse rx="10" ry="8" fill="#2b2d42" transform="rotate(-18)"/><path d="M9-4V-44L30-36" stroke="#2b2d42" stroke-width="6" fill="none" stroke-linecap="round"/></g>', s);
export const crowAndFox: Picture = {
	label: "Eine Krähe mit Käse auf einem Ast, unter ihr ein Fuchs, der zu ihr hinaufschaut",
	art: `${outdoor("#a9d8ea", "#f6f3dc")}
	<path d="M700 400C706 280 694 160 716 0H800V400Z" fill="#7d5638"/><path d="M716 196C640 176 540 190 428 194" fill="none" stroke="#7d5638" stroke-width="20" stroke-linecap="round"/><g fill="#6aa65a"><circle cx="700" cy="40" r="60"/><circle cx="770" cy="92" r="62"/><circle cx="642" cy="34" r="42"/><circle cx="452" cy="212" r="20"/><circle cx="426" cy="198" r="16"/></g>
	${at(560, 186, `${when("0 1 2", crow())}${when("3", crow(true))}${when("4", `<g class="quiver">${crow()}</g>`)}`, 1.18)}
	${move("0:446,102 3:446,240 4:324,300", cheese)}
	<g transform="translate(196 384) scale(-1.24 1.24)">${fox()}</g>${grass(60, 388)}${grass(410, 392)}
	${when("1", at(206, 100, bubble(390, 88, 24, 112, text("Schöne Federn!", 44))), "drop-in")}
	${when("2", at(196, 100, bubble(300, 88, 34, 112, text("Sing doch!", 46))), "drop-in")}
	${when("3", `${noteSign(372, 60)}${noteSign(344, 142, 0.8)}${at(236, 62, text("Krah!", 60, "#2b2d42"))}`, "drop-in")}
	${when("4", at(196, 120, thought(190, 92, 30, 106, at(0, 0, cheese, 1.1))), "drop-in")}`,
};

const script = (value: string, x: number, y: number, colour: string): string =>
	`<text x="${x}" y="${y}" font-size="42" font-weight="700" fill="${colour}">${value}</text>`;
const lit = (looks: string, x: number, y: number, w: number): string =>
	when(looks, `<rect x="${x}" y="${y}" width="${w}" height="54" rx="9" fill="#ffe08a"/>`);
export const stairwell: Picture = {
	label: "Mia und Tom mit einer Taschenlampe vor einer Tür, darüber eine Zeile aus dem Textbuch",
	art: `${indoor("#4a4a72", "#5d4a52", "#3a2e36")}
	<path d="M0 400V250H60V280H120V310H180V340H240V370H300V400Z" fill="#6f6275"/><path d="M0 250H60V280H120V310H180V340H240V370H300" fill="none" stroke="#8d7f94" stroke-width="6"/>
	${at(690, 392, `<path d="M-64-216H64V0H-64Z" fill="#cdbfa8"/><path d="M-52-204H52V0H-52Z" fill="#ffe9a0"/><path d="M-26-204L52-204V0L-26 0Z" fill="#8a5a3a"/><path d="M-12-184H38V-112H-12ZM-12-94H38V-20H-12Z" fill="#fff" opacity=".14"/><circle cx="-14" cy="-100" r="6" fill="#f0c64a"/>`)}
	<path d="M494 288L634 210V372L494 302Z" fill="#fff2a8" opacity=".5"/>
	${when("1", '<ellipse cx="430" cy="392" rx="86" ry="14" fill="#ffd166"/><path d="M340 148H520L508 392H352Z" fill="#ffe08a" opacity=".34"/>')}
	${at(290, 392, `${when("0 1", figure("tom", { mood: "think", glance: 3 }))}${when("2", figure("tom", { mood: "worried", glance: 3 }))}${when("3", figure("tom", { mood: "worried", glance: 3, left: [-44, -120, -30, -156] }))}`, 0.96)}
	${at(430, 392, `${when("0", figure("mia", { mood: "happy", glance: 3, right: [46, -92, 56, -98] }))}${when("1", figure("mia", { mood: "happy", glance: 0, left: [-40, -88, -4, -96], right: [46, -92, 56, -98] }))}${when("2", figure("mia", { mood: "think", glance: 2, left: [-44, -104, -6, -146], right: [46, -92, 56, -98] }))}${when("3", figure("mia", { mood: "sing", glance: 3, right: [46, -92, 56, -98] }))}${at(62, -98, '<rect x="-14" y="-8" width="34" height="16" rx="5" fill="#33303c"/><path d="M18-12L32-15V15L18 12Z" fill="#d94f70"/>')}`, 0.96)}
	${when("2", at(520, 196, text("pst …", 44, "#fff6d6")), "drop-in")}${when("3", at(476, 236, waves("#ffd166")), "drop-in")}
	${at(400, 74, sheet(770, 136))}
	${lit("1", 32, 18, 110)}${lit("2", 144, 18, 168)}${lit("3", 32, 80, 692)}
	${script("MIA", 42, 60, "#2f5fa8")}${script("(leise):", 150, 60, "#b8332a")}${script("Die Tür steht einen Spalt offen.", 42, 122, "#2a2430")}`,
};

const BOOK_KINDS = [
	["Abenteuer", "a", "#b8332a", 8],
	["Tiere", "t", "#2c7040", 6],
	["Fantasie", "f", "#74408f", 4],
	["Sachbuch", "s", "#2f5fa8", 2],
] as const;
/** One child is 42 units wide. */
const bar = (n: number, colour: string): string => `<rect y="-23" width="${n * 42}" height="46" rx="5" fill="${colour}"/>`;
const strokes = (n: number): string =>
	`<g stroke="#5c3a1e" stroke-width="6" stroke-linecap="round">${Array.from({ length: n }, (_, i) =>
		i % 5 === 4 ? `<path d="M${Math.floor(i / 5) * 78 - 7} 14L${Math.floor(i / 5) * 78 + 49}-14"/>` : `<path d="M${Math.floor(i / 5) * 78 + (i % 5) * 14}-17V17"/>`,
	).join("")}</g>`;
export const barChart: Picture = {
	label: "Balkendiagramm mit dem Titel Buchwünsche in einer Klasse. Acht Kinder wählen Abenteuer, sechs wählen Tiere. Auf dem Zettel der Klasse stehen vier Striche bei Fantasie und zwei bei Sachbuch.",
	art: `${indoor("#cfe3dc", "#b98d62")}${at(400, 200, sheet(780, 384))}
	${at(400, 42, text("Buchwünsche in einer Klasse", 44))}
	<g stroke="#d9d2c2" stroke-width="4">${[2, 4, 6, 8].map((n) => `<path d="M${226 + n * 42} 74V324"/>`).join("")}</g>
	${when("tally", '<rect x="610" y="74" width="170" height="250" rx="6" fill="#fff0ae"/>')}
	${BOOK_KINDS.map(([name, id, colour, n], i) =>
		at(
			0,
			106 + i * 62,
			`<text x="212" text-anchor="end" dominant-baseline="central" font-size="36" font-weight="700" fill="#2a2430">${name}</text><g transform="translate(226 0)">${i < 2 ? bar(n, colour) : Array.from({ length: 9 }, (_, k) => (k ? when(`${id}${k}`, bar(k, colour), "quick") : "")).join("")}</g>${when("tally", at(628, 0, strokes(n)))}`,
		),
	).join("")}
	<path d="M226 74V324H584" fill="none" stroke="#33415c" stroke-width="6" stroke-linecap="round"/>
	${[0, 2, 4, 6, 8].map((n) => at(226 + n * 42, 354, text(String(n), 38))).join("")}${at(692, 354, text("Kinder", 40))}`,
};
