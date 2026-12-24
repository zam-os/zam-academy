// Pictures of the room "Archiv" (Lesen).
import { figure } from "../people";
import { at, move, type Picture, since, when } from "./picture";
import {
	arrow,
	board,
	book,
	bubble,
	catSitting,
	chair,
	clock,
			crow,
	dog,
	door,
	fish,
	fox,
	grass,
	hedgehog,
	heart,
	house,
	indoor,
	kingfisher,
	lines,
	moon,
	night,
		openBook,
	outdoor,
	pane,
	phone,
	pin,
	plant,
	radio,
	sheet,
	shelf,
	shine,
	star,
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

const deskWork = (full: boolean) =>
	`<path d="M-34 0L-24-12H34L26 0Z" fill="#fffdf6" stroke="#b9c0cf" stroke-width="2.500"/>${full ? '<path d="M-20-5H22M-16-9H24" stroke="#2f6db5" stroke-width="2.500"/>' : ""}`;
const bar = (x: number, w: number, colour: string, icon: string) =>
	`<rect x="${x}" y="24" width="${w}" height="58" rx="12" fill="${colour}"/>${at(x + w / 2, 53, icon)}`;
const ears = '<path d="M-14 6V-2a14 14 0 0 1 28 0v8" fill="none" stroke="#fff" stroke-width="5"/><rect x="-19" y="2" width="10" height="16" rx="4" fill="#fff"/><rect x="9" y="2" width="10" height="16" rx="4" fill="#fff"/>';
const pad = '<rect x="-22" y="-11" width="44" height="24" rx="12" fill="#fff"/><path d="M-15 1h10M-10-4v10" stroke="#a8432e" stroke-width="4"/><circle cx="11" cy="1" r="4" fill="#a8432e"/>';
export const twoAfternoons: Picture = {
	label: "Emre an seinem Schreibtisch, darüber ein Zeitstrahl des Nachmittags",
	art: `${indoor("#d9dff2", "#a07a58")}${when("0 1 2", at(620, 118, pane(140, 110)))}${when("2", at(620, 118, '<path d="M0 0H140V110H0Z" fill="#2b356a"/><circle cx="104" cy="30" r="13" fill="#fff0b8"/>'))}${when("3 4", at(620, 118, pane(140, 110)))}
	<rect x="24" y="16" width="752" height="74" rx="16" fill="#fff" opacity=".82"/>
	${when("0 1 2", bar(34, 230, "#2f7d8c", `${at(-82, 0, ears)}${at(24, 2, text("20 min", 40, "#fff"))}`), "drop-in")}${when("1 2", bar(272, 262, "#c25a3a", `${at(-92, 0, pad)}${at(28, 2, text("30 min", 40, "#fff"))}`), "drop-in")}${when("2", bar(542, 224, "#6d687a", text("Heft leer", 40, "#fff")), "drop-in")}
	${when("3 4", bar(34, 280, "#2c7d42", text("Hausaufgabe", 40, "#fff", 'style="font-size:38px"')), "drop-in")}${when("4", bar(322, 230, "#2f7d8c", `${at(-82, 0, ears)}${at(24, 2, text("20 min", 40, "#fff"))}`), "drop-in")}
	${at(330, 388, `${when("0 4", `${chair()}${figure("emre", { seated: true, mood: "happy", glance: 0 })}`)}${when("1", `${chair()}${figure("emre", { seated: true, mood: "sing", glance: 1, left: [-40, -86, -14, -80], right: [40, -86, 14, -80], holds: '<rect x="-24" y="-94" width="48" height="26" rx="12" fill="#c25a3a"/><circle cx="12" cy="-81" r="4" fill="#fff"/><path d="M-16-81h10M-11-86v10" stroke="#fff" stroke-width="3.500"/>' })}`)}${when("2", `${chair()}${figure("emre", { seated: true, mood: "worried", glance: 3, right: [42, -100, 22, -150] })}`)}${when("3", `${chair()}${figure("emre", { seated: true, mood: "think", glance: 3, right: [50, -92, 88, -96] })}`)}`)}
	${at(480, 390, table(230, "#c98a55", 88))}${at(464, 302, `${when("0 1 2", deskWork(false))}${when("3 4", deskWork(true))}`)}${when("4", at(556, 268, `<circle r="26" fill="#fff"/>${tick()}`), "drop-in")}`,
};

const photo = (s = 1) =>
	at(0, 0, '<rect x="-26" y="-30" width="52" height="60" rx="4" fill="#fff"/><rect x="-20" y="-24" width="40" height="38" fill="#9fc4dd"/><circle cy="-6" r="10" fill="#f8d8bd"/><path d="M-10-8C-10-22 10-22 10-8Z" fill="#e0b25a"/>', s);
export const groupChat: Picture = {
	label: "Jo neben einem großen Handy mit einem Gruppenchat",
	art: `${indoor("#cfd8f0", "#8f7a9c", "#6f5b7c")}
	${at(400, 392, phone(286, 372))}
	${at(376, 92, `<path d="M-72-34H72a14 14 0 0 1 14 14V20a14 14 0 0 1-14 14H-86V-20a14 14 0 0 1 14-14Z" fill="#fff"/>${at(-46, 0, photo(0.8))}${at(26, 0, arrow(-24, 0, 30, 0, "#c23a2b", 8))}`)}
	${at(430, 180, `<path d="M-72-30H72a14 14 0 0 1 14 14V30H-72a14 14 0 0 1-14-14V-16a14 14 0 0 1 14-14Z" fill="#cfe2fa"/>${text("Nein!", 42)}`)}
	${when("1", `${[
		[110, 80, -14],
		[212, 160, 10],
		[610, 60, 12],
		[720, 120, -8],
		[150, 250, 8],
	]
		.map(([x, y, turn], i) => `<g class="drift" style="animation-delay:${i * -0.7}s">${at(x, y, photo(1.15), 1, turn)}</g>`)
		.join("")}`, "drop-in")}
	${when("2", `${at(376, 268, `<path d="M-72-30H72a14 14 0 0 1 14 14V16a14 14 0 0 1-14 14H-86V-16a14 14 0 0 1 14-14Z" fill="#fff"/>${text("Haha!", 42)}`)}${at(180, 130, text("Haha!", 46, "#8f5aa8"), 1, -10)}${at(130, 230, text("Haha!", 40, "#8f5aa8"), 1, 8)}`, "drop-in")}
	${when("3", `${at(376, 268, `<path d="M-72-30H72a14 14 0 0 1 14 14V16a14 14 0 0 1-14 14H-86V-16a14 14 0 0 1 14-14Z" fill="#cfeed4"/>${text("Stopp!", 42, "#1f5f33")}`)}${at(180, 180, `<path d="M0-78C28-60 52-56 68-56 68 6 44 52 0 78-44 52-68 6-68-56-52-56-28-60 0-78Z" fill="#2f9a4c"/><path d="M0-62C24-48 42-44 54-43 53 6 34 42 0 62-34 42-53 6-54-43-42-44-24-48 0-62Z" fill="#4fc06c"/>${tick("#fff", 1.6)}`)}`, "drop-in")}
	${at(646, 392, `${when("0", figure("jo", { mood: "worried", glance: -2 }))}${when("1", figure("jo", { mood: "worried", glance: 0, left: [-42, -104, -20, -138], right: [42, -104, 20, -138] }))}${when("2", figure("jo", { mood: "worried", glance: 3, left: [-34, -96, 16, -92], right: [34, -96, -16, -84] }))}${when("3", figure("jo", { mood: "happy", glance: -3, left: [-46, -104, -50, -128] }))}`)}`,
};

export const superPen: Picture = {
	label: "Eine bunte Werbeanzeige für einen Stift vor einem leuchtenden Stern",
	art: `<rect width="800" height="400" fill="#5b2a86"/><path d="M0 0H800V400H0Z" fill="#7a3aa8" opacity=".5"/><g fill="#ffd76a" opacity=".5">${[60, 170, 660, 740, 90, 700].map((x, i) => `<circle class="twinkle" style="--i:${i}" cx="${x}" cy="${[40, 330, 50, 240, 200, 350][i]}" r="${5 + (i % 3) * 2}"/>`).join("")}</g>
	${when("!star", at(236, 210, shine(144)))}${at(236, 210, star(126, "#ffd23f"))}
	<g transform="translate(236 214) rotate(-52)"><path d="M-118-19H86V19H-118Z" fill="#2458b8"/><path d="M-118-19H86V-7H-118Z" fill="#6d9bee"/><path d="M86-19L132 0 86 19Z" fill="#d7deea"/><path d="M118-6L138 0 118 6Z" fill="#17337a"/><path d="M-138-19h22V19h-22Z" fill="#ffd23f"/><path d="M-96-25h70v8h-70Z" fill="#ffd23f"/></g>
	${at(560, 84, text("GENIAL", 88, "#ffe27a"))}${at(560, 152, text("SCHREIBEN!", 52, "#fff"))}
	${at(560, 226, text("für echte Genies", 42, "#f6dcff"))}
	${at(482, 318, '<rect x="-112" y="-34" width="224" height="68" rx="10" fill="#fff"/>')}${at(482, 318, text("blaue Tinte", 40, "#2458b8", 'style="font-size:35px"'))}${at(676, 318, `<circle r="50" fill="#e23b3b"/>${text("3 €", 44, "#fff")}`)}
	${when("star", at(92, 86, `<circle r="40" fill="#fff"/><path d="M-26 0Q0-26 26 0 0 26-26 0Z" fill="none" stroke="#2a2430" stroke-width="6"/><circle r="9" fill="#2a2430"/>`), "drop-in")}${when("word", at(764, 38, heart(1)), "drop-in")}${when("ink", at(372, 288, `<circle r="25" fill="#fff"/>${tick("#2f9a4c", 0.85)}`), "drop-in")}${when("price", at(738, 278, `<circle r="25" fill="#fff"/>${tick("#2f9a4c", 0.85)}`), "drop-in")}`,
};

const dragon = `<g class="bounce"><path class="wag" d="M-52-20C-96-14-104-48-88-66" fill="none" stroke="#3f8f5a" stroke-width="15" stroke-linecap="round"/><path d="M-20-78L-58-140-6-112 8-146 26-92Z" fill="#e0913a"/><path d="M-56-26C-54-78 0-96 30-74 52-58 46-12 20 0H-36C-50-4-56-14-56-26Z" fill="#4fae6c"/><path d="M-20-4C-26-40 6-56 26-46 40-34 36-10 18 0Z" fill="#cfeeb0"/><path d="M8-80C4-116 34-134 62-122 92-118 104-96 92-84 74-70 40-66 8-80Z" fill="#4fae6c"/><path d="M26-126l4-20 12 16ZM44-128l10-16 6 18Z" fill="#e0913a"/><circle cx="52" cy="-106" r="8" fill="#fff"/><circle cx="54" cy="-106" r="4" fill="#1c2430"/><path d="M66-88q12 4 22-4" class="face-line"/></g>`;
export const libraryAtNight: Picture = {
	label: "Eine Bücherei, die vom Tag in die Nacht wechselt",
	art: `${indoor("#f1dfc0", "#a97a4e")}${at(120, 326, shelf(200, 290, 4, 3))}${at(690, 326, shelf(190, 290, 4, 21))}${at(332, 60, pane(136, 120))}${when("1", at(332, 60, '<path d="M0 0H136V120H0Z" fill="#e98d5f"/><circle cx="68" cy="96" r="20" fill="#ffd166"/>'))}${when("2 3", at(332, 60, '<path d="M0 0H136V120H0Z" fill="#1f2a55"/><circle cx="96" cy="34" r="15" fill="#fff0b8"/>'))}
	${at(400, 390, table(260, "#8f5d38", 82))}
	${when("1", '<rect width="800" height="400" fill="#c9603a" opacity=".16"/>')}${when("2 3", '<rect width="800" height="400" fill="#141a45" opacity=".46"/>')}
	${when("0 1", at(440, 308, book("#d9513f", 56, 18)), "quick")}${when("2 3", at(420, 310, `${at(0, -34, shine(92, "#ffe9a0"))}${openBook(150)}`))}
	${when("0", at(240, 392, figure("mira", { mood: "happy", glance: 2, right: [46, -92, 44, -112], holds: at(50, -100, book("#d9513f", 34, 44)) })))}
	${when("2 3", at(420, 262, dragon, 1.1), "drop-in")}${when("3", `${at(250, 104, thought(140, 90, 70, 92, at(0, 34, book("#d9513f", 48, 62))))}${[
		[232, 250, -20, "#4f94bd"],
		[560, 120, 16, "#f3a712"],
		[592, 232, -14, "#8f5aa8"],
	]
		.map(([x, y, turn, colour], i) => `<g class="drift" style="animation-delay:${i * -1.1}s">${at(Number(x), Number(y), `${book(String(colour), 42, 54)}<g fill="#ffe27a"><circle cx="-34" cy="-10" r="4"/><circle cx="36" cy="-48" r="5"/><circle cx="-26" cy="-60" r="3"/></g>`, 1, Number(turn))}</g>`)
		.join("")}`, "drop-in")}`,
};

export const oldDoor: Picture = {
	label: "Nuri vor einer alten Tür, dahinter sitzt eine Katze",
	art: `${indoor("#dcd3ea", "#8d6d56")}${at(560, 330, `<path d="M-84-230H84V0H-84Z" fill="#6a4c3a"/><path d="M-66-212H66V0H-66Z" fill="#241c30"/>`)}
	${when("c0", `${at(566, 326, catSitting("#4a4458", "#38334a"), 0.95)}<g fill="#ffe27a"><ellipse cx="555" cy="228" rx="6" ry="8"/><ellipse cx="577" cy="228" rx="6" ry="8"/></g>`)}${when("c1", `<path d="M494 118H626V330H494Z" fill="#ffe9a8"/>${at(560, 326, `<g class="bounce">${catSitting()}</g>`, 0.95)}`)}
	${at(560, 330, '<path d="M66-212L128-236V20L66 0Z" fill="#9a6a44"/><path d="M78-198L116-212V-130L78-120ZM78-104L116-112V-14L78-20Z" fill="#7d5233"/><circle cx="118" cy="-96" r="6" fill="#f0c64a"/>')}
	${when("a0", `<rect width="800" height="400" fill="#171a3c" opacity=".48"/>${[0, 1, 2].map((i) => `<ellipse cx="${96 + i * 62}" cy="${386 - (i % 2) * 12}" rx="16" ry="7" fill="#fff" opacity="${0.25 + i * 0.12}"/>`).join("")}`)}${when("a1", `<path d="M0 0H800V312H0Z" fill="#ffe9a8" opacity=".35"/><g stroke="#e07a3a" stroke-width="7" stroke-linecap="round"><path d="M70 270h62M54 306h72M78 340h50"/></g>`)}
	${at(258, 390, `${when("a0", figure("nuri", { mood: "worried", glance: 3, right: [50, -104, 88, -112], left: [-40, -98, -18, -118] }))}${when("a1", figure("nuri", { mood: "sing", glance: 3, right: [54, -112, 88, -126], left: [-52, -110, -62, -138] }))}`)}
	${when("b0", at(660, 62, bubble(196, 74, -34, 62, text("Knarr …", 44)), 1, -3))}${when("b1", at(226, 84, bubble(170, 86, 22, 96, text("Haha!", 46))))}
	${when("c0", at(432, 196, bubble(126, 62, 74, 40, text("miau", 40, "#5b6078"), "#e4e6f2")))}${when("c1", at(452, 160, bubble(156, 80, 64, 66, text("Miau!", 44))))}`,
};
