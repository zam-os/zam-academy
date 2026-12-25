// Pictures of the eighth site, the library: reading, checking, speaking, learning.
import { BLUE, INK, PURPLE, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { moon, night, star, table, text, tick } from "./props";
import {
	crown,
	person,
	pop,
	present,
	rome,
	scroll,
	sign,
	site,
	square,
	villa,
} from "./rome";

/* ---------- a fire at night, question by question ---------- */
const blaze = (x: number, y: number, s: number): string =>
	at(x, y, `<g class="flicker"><path d="M0-90C34-56 40-24 22 0H-22C-40-24-30-52-12-66-12-48-2-46 0-90Z" fill="#f08a2c"/><path d="M0-50C16-34 18-16 10 0H-10C-18-16-6-28 0-50Z" fill="#ffd95a"/></g>`, s);
const vesta = (wall: string, roof: string, gapColour: string): string =>
	`<path d="M-104 0V-26H104V0Z" fill="${wall}"/><path d="M-84-26V-136H84V-26Z" fill="${gapColour}"/>${[-76, -38, 0, 38, 76].map((x) => `<rect x="${x - 8}" y="-136" width="16" height="110" fill="${wall}"/>`).join("")}<path d="M-100-136H100V-152H-100Z" fill="${wall}"/><path d="M-96-152Q0-226 96-152Z" fill="${roof}"/>`;
const bucket = `<path d="M-20-30H20L14 8H-14Z" fill="#a86f43"/><path d="M-20-30Q0-58 20-30" fill="none" stroke="#5c4632" stroke-width="5"/><ellipse cy="-30" rx="20" ry="6" fill="#5aa9d6"/>`;
export const nightFire: Picture = {
	label:
		"Forum bei Nacht mit einem runden Tempel: Zuerst ist alles dunkel, dann erkennt man Ort und Zeit, dann die Menschen, dann Feuer und Wasser",
	art: `${night("#141a3d", "#3c4a80")}<path d="M0 320H800V400H0Z" fill="#262a4a"/>
	${when("0", `${at(560, 330, vesta("#2b3158", "#232849", "#1c2142"), 1.1)}${[130, 230, 330].map((x) => `<path d="M${x - 24} 392V320Q${x} 286 ${x + 24} 320V392Z" fill="#20264a"/><circle cx="${x}" cy="284" r="20" fill="#20264a"/>`).join("")}`)}
	${when("1 2 3 4", `<path d="M0 320H800V400H0Z" fill="#8f7f6a"/><path d="M0 346H800M60 320L20 400M220 320L200 400M400 320V400M580 320L600 400M740 320L780 400" stroke="#6f6252" stroke-width="4"/>${at(560, 330, vesta("#f1e4c4", "#c8694a", "#7a4d3a"), 1.1)}${moon(720, 66, 32)}`)}
	${when("2", `${person("femina", 120, 392, 1.06, { mood: "worried", glance: 4 })}${person("senator", 240, 392, 1.06, { mood: "sing", glance: 4, right: [48, -118, 72, -138] })}${person("miles", 360, 392, 1.06, { glance: 4 })}`)}
	${when("3 4", `${blaze(480, 156, 1)}${blaze(560, 118, 1.25)}${blaze(640, 160, 0.9)}${person("femina", 120, 392, 1.06, { mood: "worried", glance: 4, right: [46, -92, 62, -84], holds: at(64, -46, bucket) })}${person("senator", 240, 392, 1.06, { mood: "sing", glance: 4, right: [48, -118, 72, -138] })}${person("miles", 372, 392, 1.06, { glance: 4, right: [48, -112, 68, -118], holds: at(70, -84, bucket) })}<path d="M452 288Q490 220 530 214" fill="none" stroke="#7fc3dd" stroke-width="12" stroke-linecap="round" stroke-dasharray="18 12"/>`)}
	${when("0", at(270, 86, sign(["Dē incendiō", "in Forō"], 46, "#fffdf6", INK)))}${pop("1", at(210, 60, sign(["nocte, in Forō"], 46, "#fffdf6", BLUE)))}${pop("2", at(300, 60, sign(["cīvēs, cōnsul, mīlitēs"], 42, "#fffdf6", RED)))}${pop("3", at(240, 60, sign(["ignem opprimunt"], 44, "#fffdf6", PURPLE)))}${pop("4", at(230, 60, sign(["Feuer in Rom!"], 48, "#fffdf6", "#a34700")))}`,
};

/* ---------- one leader, many presents ---------- */
const leader = (x: number): string =>
	person("aeneas", x, 388, 1.16, { glance: 4, right: [48, -108, 74, -112] });
export const gifts: Picture = {
	label:
		"Oben der Satz Dux mīlitibus fortibus dōna magna dedit. Darunter stehen links ein oder drei Anführer, rechts drei Soldaten, dazwischen ein oder viele Geschenke",
	art: `${rome()}${when("w0", `${leader(70)}${leader(158)}${leader(246)}`)}${when("w1", `${person("aeneas", 170, 388, 1.16, { glance: 4, right: [48, -108, 74, -112] })}${at(170, 190, crown, 0.66)}`)}
	${when("g0", at(400, 384, present(), 1.7))}${when("g1", `${at(350, 384, present(), 1.5)}${at(436, 384, present("#2f6fb5"), 1.5)}${at(394, 308, present("#2f8a4a"), 1.5)}`)}
	${person("miles", 550, 388, 1.08, { glance: -4 })}${person("miles", 640, 388, 1.08, { glance: -4 })}${person("miles", 730, 388, 1.08, { glance: -4 })}
	${at(400, 66, sign(["Dux mīlitibus fortibus", "dōna magna dedit."], 38, "#fffdf6", INK))}`,
};

/* ---------- a speaker and the audience ---------- */
const rostra = `<path d="M40 400V262H270V400Z" fill="#d5bb84"/><path d="M26 266H284V244H26Z" fill="#f1e4c4"/><path d="M60 300H250M60 340H250" stroke="#b99f6f" stroke-width="5"/>`;
const crowd = (mood: "happy" | "worried" | "think" | "sing", arms = false): string => {
	const up = arms
		? { left: [-44, -126, -52, -168] as [number, number, number, number], right: [44, -126, 52, -168] as [number, number, number, number] }
		: {};
	return `${person("iulia", 420, 392, 1, { mood, glance: -4, ...up })}${person("quintus", 530, 392, 1, { mood, glance: -4, ...up })}${person("avus", 640, 392, 1.04, { mood, glance: -4 })}${person("femina", 740, 392, 1.02, { mood, glance: -4 })}`;
};
export const speaker: Picture = {
	label:
		"Marcus steht auf der Rednerbühne und liest vor. Je nachdem, wie er liest, schaut das Publikum ratlos, müde oder begeistert",
	art: `${square()}${rostra}${when("0", person("marcus", 156, 246, 0.94, { glance: 3, right: [40, -96, 34, -84], left: [-40, -96, -26, -84], holds: at(4, -78, scroll(56, 40), 1) }))}${when("1 2 3", person("marcus", 156, 246, 0.94, { mood: "sing", glance: 3, right: [46, -118, 62, -146], left: [-40, -96, -26, -84], holds: at(-22, -78, scroll(44, 40), 1) }))}
	${when("0", crowd("happy"))}${when("1", `${crowd("worried")}${[420, 530, 640, 740].map((x) => at(x, 160, text("?", 52, RED))).join("")}`)}${when("2", `${crowd("think")}${at(690, 164, text("z z z", 48, "#4a4658"))}`)}${when("3", crowd("sing", true))}
	${when("1", at(536, 60, sign(["Puellagaudetquod…"], 44, "#fffdf6", RED)))}${when("2", at(536, 74, sign(["Puella. Gaudet.", "Quod. Amīcus. Venit."], 40, "#fffdf6", INK)))}${when("0 3", at(536, 74, sign(["Puella gaudet, ‖", "quod amīcus venit."], 40, "#fffdf6", BLUE)))}`,
};

/* ---------- a wall that grows in a week ---------- */
const WEEK = ["Mo", "Di", "Mi", "Do", "Fr"];
const LAYER = ["#e0a13a", "#c8694a", "#4d86b8", "#5f9150", "#74408f"];
const row = (i: number): string => {
	const y = 388 - i * 46;
	const shift = i % 2 ? 0 : 1;
	return `<path d="M440 ${y}V${y - 44}H740V${y}Z" fill="${LAYER[i]}" stroke="#4a3a2c" stroke-width="4"/>${(shift ? [500, 560, 620, 680] : [470, 530, 590, 650, 710]).map((x) => `<path d="M${x} ${y}V${y - 44}" stroke="#4a3a2c" stroke-width="4"/>`).join("")}`;
};
const calendar = WEEK.map((day, i) => {
	const x = 68 + i * 76;
	const from = [0, 1, 2, 3, 4].filter((n) => n >= i).join(" ");
	return `<rect x="${x - 34}" y="24" width="68" height="76" rx="10" fill="#fffdf6" stroke="#b99f6f" stroke-width="4"/>${at(x, 50, text(day, 36, INK))}${when(from, at(x, 84, tick(), 0.62))}`;
}).join("");
const cards = `${[-22, 0, 22].map((dx, i) => `<rect x="${dx - 17}" y="${-64 + i * 6}" width="34" height="46" rx="5" fill="${["#ffe08a", "#fffdf6", "#bfe0f0"][i]}" stroke="#7a6a50" stroke-width="3"/>`).join("")}<path d="M-54-30H54L48 0H-48Z" fill="#a86f43"/>`;
export const week: Picture = {
	label:
		"Lucia lernt eine Woche lang, jeden Tag ein bisschen. Neben ihr wächst jeden Tag eine Reihe Steine zu einer festen Mauer. Im anderen Bild lernt sie alles in einer Nacht, und die Steine liegen durcheinander",
	art: `${when("0 1 2 3 4", `${site()}${calendar}${person("lucia", 150, 392, 1.16, { mood: "happy", glance: 3, seated: false, right: [44, -92, 56, -96] })}${at(300, 392, table(150, "#c98a55", 70))}${when("0 1", at(300, 322, cards))}${when("2", at(312, 296, sign(["-ās, -at"], 36, "#fffdf6", RED)))}${when("3", at(300, 290, `<rect x="-62" y="-44" width="124" height="72" rx="8" fill="#fff6c9" stroke="${RED}" stroke-width="7"/>${text("-ō, -īs", 38, BLUE)}`))}${when("4", at(300, 296, scroll(110, 54, `<path d="M-38-12H38M-38 6H24" stroke="${INK}" stroke-width="5"/>`)))}${row(0)}${when("1 2 3 4", row(1))}${when("2 3 4", row(2))}${when("3 4", row(3))}${when("4", `${row(4)}${at(590, 128, star(30))}`)}`)}
	${when("x", `<rect width="800" height="400" fill="#3a3555"/><path d="M0 330H800V400H0Z" fill="#57486a"/><rect x="60" y="40" width="150" height="130" rx="8" fill="#141a3d" stroke="#7a6a90" stroke-width="8"/>${moon(135, 104, 28)}${person("lucia", 260, 392, 1.16, { mood: "worried", glance: 3, left: [-40, -130, -20, -160], right: [40, -130, 20, -160] })}${[[470, 384, 8], [536, 372, -14], [604, 386, 20], [668, 376, -6], [726, 386, 16], [560, 326, 34], [636, 330, -28], [500, 330, -40]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-34" y="-22" width="68" height="44" fill="${LAYER[i % 5]}" stroke="#1f1a30" stroke-width="4"/></g>`).join("")}${at(536, 84, sign(["Alles an einem Abend?"], 40, "#fffdf6", RED))}`)}`,
};

/* ---------- a living picture ---------- */
export const tableau: Picture = {
	label:
		"Kinder stellen die Flucht aus Troja nach, neben einer Pappe mit gemalten Flammen: Der Vater geht allein oder wird getragen, Aeneas schaut fröhlich oder ernst, der Sohn bleibt zurück oder geht an der Hand",
	art: `${villa("#5b6f9a", "#e9dcc0")}<path d="M60 392V356H740V392Z" fill="#a86f43"/><path d="M46 360H754V344H46Z" fill="#c98a55"/><path d="M84 344V228H276V344Z" fill="#f4ead2" stroke="#a88d61" stroke-width="5"/>${[[130, 0.8], [182, 1.04], [234, 0.76]].map(([x, k]) => at(x, 340, blaze(0, 0, k).replace(' class="flicker"', ""))).join("")}
	${when("v0", person("avus", 610, 344, 0.9, { glance: 4, mood: "worried" }))}${when("v1", person("avus", 414, 226, 0.78, { seated: true, mood: "worried", left: [-40, -84, -30, -50], right: [44, -84, 40, -50] }))}
	${["happy", "worried"].map((mood, i) => when(`g${i}`, `${when("v0", person("aeneas", 430, 344, 1.08, { mood: mood as "happy" | "worried", glance: 4 }))}${when("v1", person("aeneas", 430, 344, 1.08, { mood: mood as "happy" | "worried", glance: 4, left: [-56, -130, -50, -168], right: [48, -106, 52, -76] }))}`)).join("")}
	${when("s0", person("quintus", 320, 344, 0.7, { mood: "worried", glance: 4 }))}${when("s1", person("quintus", 520, 344, 0.7, { glance: -3, left: [-46, -104, -50, -108] }))}`,
};
