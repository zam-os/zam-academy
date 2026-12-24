// Pictures of the room "Hörstudio" (Sprechen und Zuhören).
import { figure } from "../people";
import { at, move, type Picture, when } from "./picture";
import {
	arrow,
	basket,
	bike,
	board,
	book,
	bubble,
	chair,
	clock,
	cloud,
	cross,
	door,
	flag,
	grass,
	heart,
	indoor,
	lines,
	outdoor,
	pane,
	pencil,
	pin,
	plant,
	shelf,
	sheet,
	sparrow,
	speaker,
	star,
	sun,
	table,
	text,
	tick,
	tree,
	waves,
} from "./props";

const crackle =
	'<g class="quiver" stroke="#d2423a" stroke-width="6" fill="none" stroke-linecap="round"><path d="M-92-30l14 18-16 14 18 20M92-34l-14 20 18 12-18 22M-30 56l12 14 10-16 14 18 12-16"/></g>';

export const announcement: Picture = {
	label: "Aus dem Lautsprecher im Schulflur kommt eine Durchsage zur Bücherei",
	art: `${indoor("#cfe3dc", "#b98d62")}
	${at(150, 318, door("#4d86b8"))}${at(150, 84, `<rect x="-46" y="-25" width="92" height="50" rx="8" fill="#fff8e6"/>${at(-14, 18, book("#d9513f", 24, 34))}${at(16, 18, book("#7fae5c", 24, 34))}`)}
	${when("3", at(150, 214, `<rect x="-44" y="-24" width="88" height="48" rx="6" fill="#fff"/>${cross("#d2423a", 0.9)}`), "drop-in")}
	${at(400, 74, speaker())}${when("0 1 2", at(400, 74, crackle))}${when("3", at(454, 74, waves("#2f9a4c")))}
	${at(480, 214, bubble(236, 108, 96, 104, `${when("0", `<path class="quiver" d="M-86 0l16-22 18 40 18-46 20 52 20-40 18 30 20-24 20 16" fill="none" stroke="#9aa3b5" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`)}${when("1 2 3", at(-62, 28, book("#d9513f", 44, 58)))}${when("1", `<path class="quiver" d="M-14 0l16-20 18 38 18-40 20 34 20-14" fill="none" stroke="#9aa3b5" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`)}${when("2 3", at(8, 0, text("Mi", 50, "#2f6db5")))}${when("2", `<path class="quiver" d="M54 0l12-16 14 28 14-18" fill="none" stroke="#9aa3b5" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`)}${when("3", at(78, 0, cross("#d2423a", 1.2)))}`))}
	${at(626, 386, `${when("0 1", figure("lina", { mood: "worried", glance: -2, right: [44, -100, 30, -150] }))}${when("2", figure("lina", { mood: "think", glance: -2, right: [44, -100, 30, -150] }))}${when("3", figure("lina", { mood: "happy", glance: -2, right: [48, -104, 60, -140] }))}`)}
	${at(738, 330, plant())}`,
};

const kid = figure("lina", { mood: "happy", glance: -2 });
export const wayThroughSchool: Picture = {
	label: "Blick in ein Schulhaus: unten die Aula, in der Mitte die Treppe, oben links Tür 12",
	art: `${outdoor("#a8d8ea", "#eef8f0")}
	<path d="M40 44H760V384H40Z" fill="#fff6e4"/><path d="M20 48L400 4 780 48Z" fill="#a94f43"/><path d="M40 200H470V214H40ZM620 200H760V214H620ZM40 372H760V388H40Z" fill="#8e5f38"/>
	<path d="M52 58H470V200H52Z" fill="#d9ecf4"/><path d="M620 58H748V200H620Z" fill="#d9ecf4"/><path d="M52 214H470V372H52Z" fill="#fbe3bd"/><path d="M470 214H748V372H470Z" fill="#f7cfa8"/><path d="M470 58H620V214H470Z" fill="#e9dcf2"/>
	<path d="M470 372L620 200" stroke="#8e5f38" stroke-width="12"/><path d="M472 372h24v-26h24v-28h24v-28h24v-28h24v-28h24v-34" fill="none" stroke="#c98a55" stroke-width="9"/>
	${at(104, 200, door("#3c8d8a"), 0.62)}${at(104, 128, text("12", 42, "#fff8e6"))}${at(190, 84, pane(92, 66))}${at(330, 200, plant("#4d86b8"), 0.7)}
	<path d="M70 330H210V372H70Z" fill="#7a3d35"/><path d="M70 226h140v104H70Z" fill="#c43a49"/><path d="M70 226c26 40 20 74 0 104M210 226c-26 40-20 74 0 104" fill="#8c2030"/>${at(290, 372, chair("#e07a3a"), 0.62)}${at(350, 372, chair("#e07a3a"), 0.62)}
	<g fill="none" stroke="#d94f70" stroke-width="8" stroke-dasharray="3 17" stroke-linecap="round">${when("2 3 4", '<path d="M420 356H480L606 214"/>')}${when("3 4", '<path d="M600 190H330"/>')}${when("4", '<path d="M330 190H150"/>')}</g>
	${when("1", at(452, 268, `<g class="bounce">${arrow(-22, 0, 34, 0, "#d94f70", 11)}</g>`))}${when("4", at(104, 74, `<g class="bounce">${star(22)}</g>`))}
	${move("0:400,372,0.66 2:592,200,0.66 3:330,200,0.66 4:182,200,0.66", kid)}`,
};

export const shedAtDusk: Picture = {
	label: "Mira steht vor einem Schuppen mit Fahrrad und umgedrehtem Korb",
	art: `${outdoor("#5a5f97", "#f3b98c", "#6f8f72", "#567a5a")}${sun(700, 206, 26)}
	<path d="M300 110H640V360H300Z" fill="#8a5a3a"/><path d="M274 118L470 34 666 118Z" fill="#5e3a2a"/><path d="M330 150H610V360H330Z" fill="#33231f"/><g stroke="#6f452c" stroke-width="4"><path d="M312 118V360M628 118V360"/></g>
	${at(430, 356, bike("#d94f70"), 0.92)}${grass(690, 372)}${grass(250, 380)}${grass(60, 372)}
	${when("0 1 2 3", at(570, 362, '<g transform="scale(1 -1) translate(0 46)"></g><path d="M-40 0H40L30-46H-30Z" fill="#c99a5a"/><path d="M-36-14H36M-34-30H34M-16 0L-12-46M16 0L12-46" stroke="#99713a" stroke-width="4"/>'), "quick")}
	${when("1", at(570, 296, '<g class="quiver" stroke="#ffe08a" stroke-width="7" stroke-linecap="round"><path d="M-34 0l-16-14M0-8v-20M34 0l16-14"/></g>'))}
	${when("2", at(230, 92, bubble(150, 84, -40, 82, '<g fill="#6b7280"><circle cx="-34" r="9"/><circle r="9"/><circle cx="34" r="9"/></g>')))}
	${when("3", `<g fill="none" stroke="#ffe08a" stroke-width="8" stroke-linecap="round">${[0, 1, 2].map((i) => `<g class="bounce" style="animation-delay:${i * 0.18}s"><path d="M${536 + i * 34} 284v-${22 + i * 8}"/><circle cx="${536 + i * 34}" cy="${300}" r="3"/></g>`).join("")}</g>`)}
	${when("4", `${at(622, 326, basket(), 1, 62)}${at(556, 362, `<g class="bounce">${sparrow()}</g>`, 1.5)}${at(556, 262, heart(0.9))}`)}
	${at(168, 384, `${when("0", figure("mira", { mood: "happy", glance: 2, right: [46, -98, 58, -110] }))}${when("1 3", figure("mira", { mood: "worried", glance: 3, right: [42, -100, 30, -118], left: [-42, -98, -26, -118] }))}${when("2", figure("mira", { mood: "think", glance: 3, right: [40, -96, 12, -138] }))}${when("4", figure("mira", { mood: "happy", glance: 3, right: [48, -110, 66, -128], left: [-46, -110, -58, -130] }))}`)}`,
};

const papers = [0, 1, 2, 3]
	.map((i) =>
		at(
			250 + i * 74,
			130 + ((i * 53) % 90),
			`<g class="flutter" style="animation-delay:${i * -0.3}s">${sheet(42, 52, at(-14, -14, lines(26, 3, "#b9c0cf", 11)))}</g>`,
			1,
			i * 23 - 30,
		),
	)
	.join("");
export const windowQuarrel: Picture = {
	label: "Ari und Jo in einem Klassenzimmer mit einem großen Fenster",
	art: `${indoor("#f6e2c2", "#b98555")}
	${at(520, 74, pane(190, 170))}${when("1 3", at(520, 74, '<path d="M95 0H190V170H95Z" fill="#cfeefa"/><path d="M190 0l44-26V196l-44-26Z" fill="#fffaf0"/><path d="M196 8l30-18V178l-30-18Z" fill="#a9d8ea"/>'))}
	${at(96, 92, clock(10, 10, 38))}${at(330, 318, table(190, "#d9a066", 78))}${when("0 2 3", at(330, 236, sheet(76, 8)), "quick")}
	${when("1", `<g fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity=".9"><path class="drift" d="M540 120C440 110 420 150 330 138"/><path class="drift" d="M560 190C470 180 420 216 300 200"/></g>${papers}`)}
	${when("0 2", '<g fill="#b9a64f" opacity=".34"><path class="drift" d="M0 60C160 20 300 90 480 50V160C320 190 160 120 0 170Z"/><path class="drift" d="M60 200C200 170 300 220 470 190V260C300 290 200 230 60 270Z"/></g>')}
	${when("3", `${at(238, 92, sheet(118, 62, text("2 min", 40, "#2f6db5")))}${at(400, 100, heart(1.1))}`, "drop-in")}
	${at(170, 386, `${when("0 2", figure("ari", { mood: "worried", glance: 2, right: [44, -110, 22, -176] }))}${when("1", figure("ari", { mood: "happy", glance: 1, right: [48, -108, 60, -132], left: [-48, -108, -60, -132] }))}${when("3", figure("ari", { mood: "happy", glance: 3, right: [46, -98, 58, -112] }))}`)}
	${move("0:640,390 1:640,390 2:640,390 3:470,390", `${when("0", `${at(8, 0, chair("#4d86b8"))}${figure("jo", { seated: true, mood: "worried", glance: -2 })}`)}${when("1", `${at(8, 0, chair("#4d86b8"))}<g class="quiver">${figure("jo", { seated: true, mood: "worried", glance: -2, left: [-34, -96, 16, -92], right: [34, -96, -16, -84] })}</g>`)}${when("2", `${at(8, 0, chair("#4d86b8"))}${figure("jo", { seated: true, mood: "happy", glance: -2 })}`)}${when("3", figure("jo", { mood: "happy", glance: -3, left: [-46, -98, -56, -112] }))}`)}`,
};

export const caretakerInterview: Picture = {
	label: "Jona interviewt die Hausmeisterin neben dem Fundregal",
	art: `${indoor("#d3e4ee", "#a97f58")}
	${at(676, 332, shelf(190, 210, 3, 9))}<path d="M590 194H762V256H590ZM590 262H762V322H590Z" fill="#54331a"/>
	${at(626, 254, '<circle cy="-24" r="24" fill="#f7f3ea"/><path d="M0-32l10 7-4 12h-12l-4-12Z" fill="#33303c"/>')}${at(700, 254, '<path d="M-26 0V-20Q-20-32-8-30L4-16 28-10V0Z" fill="#d94f70"/><path d="M-26 0H28" stroke="#fff" stroke-width="6"/>')}${at(676, 320, '<path d="M-54-40L-30-52H30L54-40 40-20 30-26V0H-30V-26L-40-20Z" fill="#3f7fc4"/>')}
	${when("2 3", at(676, 226, '<rect x="-106" y="-114" width="212" height="222" rx="12" fill="none" stroke="#ffc53d" stroke-width="11"/>'))}${when("2", at(676, 72, `<g class="bounce">${arrow(0, -34, 0, 24, "#d94f70", 12)}</g>`))}
	${when("3", at(520, 84, `<rect x="-54" y="-50" width="108" height="104" rx="10" fill="#fffdf6"/><path d="M-54-40a10 10 0 0 1 10-10h88a10 10 0 0 1 10 10v14H-54Z" fill="#d2423a"/>${at(0, 16, text("Fr", 52, "#2a2430"))}`), "drop-in")}
	${when("1", at(392, 82, bubble(190, 92, 64, 88, text("Nein.", 52))), "drop-in")}
	${at(198, 388, `${when("0 1", figure("jona", { mood: "think", glance: 3, right: [48, -98, 64, -116], holds: at(66, -122, pencil(60), 1, -60) }))}${when("2 3", figure("jona", { mood: "happy", glance: 3, right: [48, -98, 64, -116], holds: at(66, -122, pencil(60), 1, -60) }))}${at(-34, -78, sheet(58, 72, `${when("2 3", at(-18, -16, lines(36, 1, "#2f6db5")))}${when("3", at(-18, 6, lines(36, 1, "#d2423a")))}`))}`)}
	${at(484, 390, `${when("0 1", figure("care", { mood: "happy", glance: -3 }))}${when("2", figure("care", { mood: "happy", glance: 3, right: [52, -108, 84, -124] }))}${when("3", figure("care", { mood: "happy", glance: -2, right: [46, -110, 40, -150] }))}`)}`,
};

const tear =
	'<path d="M24-92L6-56 26-34 2-2 20 26 4 60" fill="none" stroke="#5c4632" stroke-width="8" stroke-linejoin="round"/><path d="M24-92L6-56 26-34 2-2 20 26 4 60 14 60 32 24 14-4 38-34 18-56 34-92Z" fill="#a86f43"/>';
export const tornPoster: Picture = {
	label: "Nuri steht vor einem Plakat mit Riss, Sam schaut zu",
	art: `${indoor("#f0d7de", "#a87a5a")}${at(400, 160, board(320, 230))}
	${at(400, 158, sheet(236, 180, `${at(-60, -30, sun(0, 0, 20))}<path d="M-108 60C-60 10-20 40 20 20S90 30 108 6V80H-108Z" fill="#7fae5c"/>${at(66, 60, tree("#4f9150", 0.42))}${tear}`))}${at(296, 78, pin())}${at(504, 78, pin("#2f6db5"))}
	${when("3", `<g transform="translate(416 150)"><path d="M-34-14L34-30 38-12-30 4Z" fill="#fff6c4" opacity=".92"/><path d="M-32 34L34 20 38 38-28 52Z" fill="#fff6c4" opacity=".92"/></g>`, "drop-in")}
	${at(236, 390, `${when("0", figure("nuri", { mood: "worried", glance: 2 }))}${when("1", figure("nuri", { mood: "worried", glance: -3, right: [80, -170, 172, -210] }))}${when("2", `<g class="bounce">${figure("nuri", { mood: "sing", glance: 0, right: [54, -140, 66, -186], left: [-54, -140, -66, -186] })}</g>`)}${when("3", figure("nuri", { mood: "happy", glance: 3, right: [70, -150, 128, -168] }))}`)}
	${at(610, 390, `${when("0", figure("sami", { mood: "think", glance: -3 }))}${when("1", figure("sami", { mood: "think", glance: -3, left: [-46, -100, -20, -140] }))}${when("2", figure("sami", { mood: "worried", glance: -2 }))}${when("3", figure("sami", { mood: "happy", glance: -3, left: [-66, -140, -128, -176] }))}`)}
	${when("1", at(136, 120, bubble(118, 74, 62, 78, '<g fill="#8d8790"><circle cx="-24" r="7"/><circle r="7"/><circle cx="24" r="7"/></g>')))}${when("1 2", at(690, 134, bubble(84, 84, -40, 82, text("?", 56, "#d2423a"))))}${when("3", at(690, 130, heart(1.3)))}`,
};

export const learningPath: Picture = {
	label: "Emre auf einem Bergpfad mit Fahnen als Zielen",
	art: `${outdoor("#8fcbe6", "#eaf6ee", "#b5d8a0", "#7fbb70")}<path d="M430 330L610 96 720 210 800 150V400H430Z" fill="#9aa7c4"/><path d="M572 146L610 96 650 137 628 152 612 138 594 158Z" fill="#fff"/>
	<path d="M60 392C180 360 260 372 330 340S470 300 520 286 560 220 604 150" fill="none" stroke="#f3e2b8" stroke-width="24" stroke-linecap="round"/><path d="M60 392C180 360 260 372 330 340S470 300 520 286 560 220 604 150" fill="none" stroke="#c9a76c" stroke-width="4" stroke-dasharray="4 16" stroke-linecap="round"/>
	${grass(140, 392)}${grass(420, 380)}${at(720, 392, tree("#5fa36a", 0.8))}
	${when("1", `<g class="drift" opacity=".94">${[
		[330, 300, 2],
		[470, 240, 2.3],
		[620, 180, 2.4],
		[560, 330, 2],
	]
		.map(([x, y, s]) => at(x, y, cloud("#eef1f5"), s))
		.join("")}</g>${at(430, 190, text("?", 110, "#8d95a8"))}`)}
	${when("2", `${at(706, 96, `<g class="drift">${cloud("#fff")}${at(-6, -20, flag("#8d95a8"), 0.62)}</g>`, 1.1)}${at(604, 146, `<g class="quiver">${cross("#d2423a", 1)}</g>`)}`)}
	${when("3", `${at(300, 346, flag("#d94f70"), 1.25)}${at(322, 176, `<circle r="30" fill="#fff"/>${tick()}`)}`, "drop-in")}${when("0", `${at(604, 150, flag("#d94f70"), 0.9)}`)}
	${move("0:130,384 1:130,384 2:130,384 3:246,372", `${when("0", figure("emre", { mood: "think", glance: 3 }))}${when("1", figure("emre", { mood: "worried", glance: 3, right: [46, -110, 30, -164] }))}${when("2", figure("emre", { mood: "worried", glance: 3, left: [-46, -104, -30, -160], right: [46, -104, 30, -160] }))}${when("3", figure("emre", { mood: "happy", glance: 2, right: [50, -118, 58, -160], left: [-50, -118, -58, -160] }))}`)}`,
};
