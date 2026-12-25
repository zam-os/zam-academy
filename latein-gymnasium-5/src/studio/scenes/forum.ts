// Pictures of the sixth site, the Forum: how people lived together in Rome.
import { INK, PURPLE, RED, TEAL } from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, night, sun, text } from "./props";
import {
	column,
	person,
	pop,
	rome,
	scroll,
	shield,
	sign,
	slab,
	spear,
	square,
	stilus,
	sword,
	villa,
} from "./rome";

/* ---------- three values ---------- */
const flames = (x: number, y: number, s: number): string =>
	at(x, y, `<g class="flicker"><path d="M0-90C34-56 40-24 22 0H-22C-40-24-30-52-12-66-12-48-2-46 0-90Z" fill="#f08a2c"/><path d="M0-50C16-34 18-16 10 0H-10C-18-16-6-28 0-50Z" fill="#ffd95a"/></g>`, s);
const troy = `<rect width="800" height="400" fill="#5b3550"/><path d="M0 0H800V260H0Z" fill="#8a3f4a" opacity=".7"/><path d="M0 330H800V400H0Z" fill="#6f5648"/>${[60, 170, 280].map((x, i) => `<path d="M${x - 46} 334V${190 - i * 14}H${x - 22}V${176 - i * 14}H${x + 2}V${190 - i * 14}H${x + 46}V334Z" fill="#4a3040"/>`).join("")}${flames(70, 200, 1)}${flames(190, 188, 1.3)}${flames(300, 170, 0.9)}${flames(130, 334, 0.8)}`;
const curia = `<rect width="800" height="400" fill="#e9dcc0"/><path d="M0 60H800V84H0Z" fill="#c9b17f"/>${[60, 740].map((x) => at(x, 330, column(250, 34))).join("")}<path d="M0 330H800V400H0Z" fill="#b8a17a"/><path d="M110 330H690V300H110ZM150 300H650V270H150Z" fill="#d5c29a" stroke="#b99f6f" stroke-width="4"/>`;
export const values: Picture = {
	label:
		"Vier Szenen: Senatoren beraten in der Curia; Aeneas trägt seinen alten Vater aus dem brennenden Troja; zwei Männer geben sich die Hand auf einen Vertrag; ein Soldat stellt sich schützend vor eine Frau",
	art: `${when("0 1", curia)}
	${when("0 1", `${person("senator", 230, 372, 0.98, { seated: true, glance: 3 })}${person("avus", 330, 372, 0.98, { seated: true, glance: 2 })}${person("senator", 590, 372, 0.98, { seated: true, glance: -3 })}`)}${when("0", person("senator", 460, 384, 1.1, { glance: -2 }))}${when("1", person("senator", 460, 384, 1.1, { mood: "sing", glance: -2, right: [48, -126, 66, -164] }))}
	${when("2", `${troy}${person("avus", 486, 262, 0.84, { seated: true, mood: "worried", left: [-40, -84, -30, -50], right: [44, -84, 40, -50] })}${person("aeneas", 500, 392, 1.16, { mood: "worried", glance: 4, left: [-56, -130, -50, -168], right: [48, -112, 40, -80] })}${person("quintus", 610, 392, 0.7, { mood: "worried", glance: 4 })}${arrow(670, 352, 750, 352, "#ffd95a", 11)}`)}
	${when("3", `${square()}${at(400, 188, scroll(150, 80, `<path d="M-46-14H46M-46 6H30" stroke="${INK}" stroke-width="5"/>`))}${person("pater", 310, 388, 1.16, { glance: 4, right: [54, -100, 78, -96] })}${person("nauta", 490, 388, 1.16, { glance: -4, left: [-54, -100, -78, -96] })}`)}
	${when("4", `${rome()}${person("femina", 210, 388, 1.08, { mood: "worried", glance: 4 })}${person("miles", 360, 388, 1.2, { glance: 4, left: [-44, -108, -52, -140], right: [44, -96, 60, -92], holds: `${at(-52, -140, spear, 0.8)}${at(62, -84, shield(), 0.92)}` })}${person("hostis", 640, 388, 1.16, { mood: "worried", glance: -4, left: [-46, -108, -60, -132], holds: at(-60, -132, sword, 0.8, -40) })}`)}
	${["senātus", "pietās", "fidēs", "virtūs"].map((value, i) => pop(String(i + 1), at(400, 44, sign([value], 50, "#fffdf6", PURPLE)))).join("")}`,
};

/* ---------- three names ---------- */
const gown = { robe: "toga", top: "#fbf6ea", trim: "#d8cfba" } as const;
const lit = (looks: string, x: number, w = 74): string =>
	when(looks, `<ellipse cx="${x}" cy="386" rx="${w}" ry="14" fill="${RED}" opacity=".5"/>`);
const stoneName = (look: string, x: number, value: string, colour: string): string =>
	`${at(x, 50, slab(value, "#f7ecd6", INK, 46))}${when(look, at(x, 50, slab(value, colour, "#fff", 46)))}`;
export const household: Picture = {
	label:
		"Familie in einer Villa: der rothaarige Vater Lūcius Cornēlius Rūfus, seine Tochter Cornēlia, sein Sohn, seine Frau und ein Sklave; über ihnen die drei Namen auf Steinen",
	art: `${villa()}${lit("1 3", 180)}${when("2", `<ellipse cx="320" cy="386" rx="236" ry="16" fill="${RED}" opacity=".45"/>`)}${lit("4", 320)}
	${person("servus", 180, 388, 1.22, { wears: gown, glance: 3, right: [44, -96, 40, -72] })}${person("lucia", 320, 388, 1.02, { wears: { top: "#a9c7e8", trim: "#2f5fa8" } })}${person("marcus", 450, 388, 1.02)}${person("mater", 580, 388, 1.16, { glance: -3 })}${person("nauta", 710, 388, 1.08, { glance: -4, wears: { top: "#b9a98b", trim: "#7d6a4c" } })}
	${when("3", `${arrow(330, 128, 236, 176, "#ffd95a", 11)}`)}
	${stoneName("1", 150, "Lūcius", TEAL)}${stoneName("2", 390, "Cornēlius", RED)}${stoneName("3", 620, "Rūfus", "#8a5200")}${when("4", at(320, 120, sign(["Cornēlia"], 42, "#fffdf6", RED)))}`,
};

/* ---------- owned by another person ---------- */
const pick = `<path d="M0 24L0-86" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M-44-74Q0-104 44-74" fill="none" stroke="#6f7a88" stroke-width="13" stroke-linecap="round"/>`;
const trident = `<path d="M0 74V-90M-20-122V-96Q0-82 20-96V-122M0-90V-126" fill="none" stroke="#6f7a88" stroke-width="7" stroke-linecap="round"/>`;
const net = `<path d="M-34-30Q0-46 34-30L26 34Q0 48-26 34ZM-20-34L-14 38M0-38V42M20-34L14 38M-32-10H32M-29 12H29" fill="none" stroke="#efe3c8" stroke-width="4"/>`;
const cap = `<path d="M-30 4C-32-28-10-46 0-50 10-46 32-28 30 4Z" fill="#c8694a"/><path d="M-32 4H32" stroke="#a94f38" stroke-width="6" stroke-linecap="round"/>`;
const bigHelmet = `<path d="M-32 20C-38-44 38-44 32 20L22 40H-22Z" fill="#c9a24a"/><path d="M-44-4H44" stroke="#a87d00" stroke-width="8" stroke-linecap="round"/><path d="M-16 8H16M-14 20H14" stroke="#3a2620" stroke-width="5"/><path d="M-6-36Q0-66 34-52" fill="none" stroke="#b8332a" stroke-width="11" stroke-linecap="round"/>`;
export const unfree: Picture = {
	label:
		"Vier Szenen: ein Sklave arbeitet mit einer Hacke im dunklen Bergwerk; ein gebildeter Sklave unterrichtet Kinder; ein Herr lässt einen Sklaven frei, der nun eine Filzkappe trägt; zwei Gladiatoren üben mit Netz und Schild",
	art: `${when("0", `${square()}${person("servus", 400, 388, 1.2, { mood: "worried" })}`)}
	${when("1", `<rect width="800" height="400" fill="#2e2724"/><path d="M90 400V190C130 60 670 60 710 190V400Z" fill="#5a4a40"/><path d="M130 400V150M670 400V150M110 142H690" stroke="#7d5638" stroke-width="20"/>${at(560, 210, `<circle r="70" fill="#ffd98a" opacity=".25"/><path d="M-10 0H10V18H-10Z" fill="#c8694a"/><g class="flicker"><path d="M0-22C8-12 7-4 0 0-7-4-6-12 0-22Z" fill="#ffc94d"/></g>`)}${person("servus", 330, 392, 1.16, { mood: "worried", glance: 4, right: [48, -130, 64, -156], left: [-20, -100, 40, -128], holds: at(62, -150, pick, 0.8, 40) })}<path d="M470 392L500 330 550 316 600 348 616 392Z" fill="#8a7a6a"/><path d="M516 344l14 10M560 340l-8 18" stroke="#d9c08a" stroke-width="6"/>`)}
	${when("2", `${villa("#3f7f7a", "#e9dfb8")}${person("magister", 240, 390, 1.18, { mood: "sing", glance: 4, right: [50, -110, 78, -120], holds: at(100, -122, scroll(66, 50), 0.8) })}${person("marcus", 500, 392, 1, { seated: true, glance: -4 })}${person("lucia", 630, 392, 1, { seated: true, glance: -4 })}`)}
	${when("3", `${square()}${person("pater", 290, 388, 1.18, { mood: "happy", glance: 4, right: [52, -112, 74, -120] })}${person("servus", 470, 388, 1.16, { mood: "sing", left: [-44, -126, -58, -168], right: [44, -126, 58, -168] })}${at(470, 180, cap, 0.98)}`)}
	${when("4", `<rect width="800" height="400" fill="#a9d8ec"/><path d="M0 120H800V270H0Z" fill="#d9b98a"/><path d="M0 120H800M0 194H800" stroke="#b99f6f" stroke-width="7"/><path d="M0 262H800V400H0Z" fill="#ecd3a0"/>${person("nauta", 250, 390, 1.18, { glance: 4, left: [-46, -116, -58, -140], right: [48, -112, 74, -116], holds: `${at(-58, -140, trident, 0.86, 18)}${at(92, -104, net, 0.8)}` })}${person("nuntius", 540, 390, 1.18, { glance: -4, wears: { top: "#8f96a3", trim: "#5c6470" }, left: [-44, -96, -54, -96], right: [44, -120, 56, -146], holds: `${at(-58, -92, shield("#2f5fa8"), 1)}${at(56, -146, sword, 0.84, 14)}` })}${at(540, 194, bigHelmet, 1.36)}`)}
	${["im Bergwerk", "als Hauslehrer", "freigelassen", "in der Gladiatorenschule"].map((value, i) => pop(String(i + 1), at(400, 42, sign([value], 44)))).join("")}`,
};

/* ---------- wax tablet and wardrobe ---------- */
const wax = `<path d="M150 70H650V390H150Z" fill="#9a6234"/><path d="M184 102H616V358H184Z" fill="#4a3b2a"/><path d="M184 102H616" stroke="#2e241a" stroke-width="5"/>`;
export const waxTablet: Picture = {
	label:
		"Eine Wachstafel: Mit der Spitze des Griffels wird das Wort AMICVS geritzt, ein Buchstabe ist falsch, das flache Ende glättet das Wachs, dann steht der richtige Buchstabe da",
	art: `<rect width="800" height="400" fill="#dcc59a"/><path d="M0 0H800V400H0Z" fill="#c98a55" opacity=".35"/>${wax}
	${when("1 2", at(384, 232, text("AMICAS", 84, "#f0dcae")))}${when("3", `${at(384, 232, text("AMIC", 84, "#f0dcae"))}`)}${when("4", at(384, 232, text("AMICVS", 84, "#f0dcae")))}
	${when("2", `<ellipse cx="478" cy="230" rx="50" ry="60" fill="none" stroke="#ff8f7a" stroke-width="8"/>`)}
	${when("0", at(700, 330, stilus, 2.2, 30))}${when("1", at(568, 250, stilus, 2, 34))}${when("2", at(700, 300, stilus, 2, 30))}${when("3", at(628, 40, stilus, 2, 214))}${when("4", at(568, 250, stilus, 2, 34))}
	${pop("3", at(330, 40, sign(["Flaches Ende: glätten!"], 40, "#fffdf6", RED)))}`,
};
const WHO = ["pater", "mater", "marcus"] as const;
const WEAR = [
	{ robe: "tunic", top: "#e9dcc0", trim: "#b8332a" },
	{ robe: "toga", top: "#fffdf6", trim: "#d8cfba" },
	{ robe: "toga", top: "#fffdf6", trim: "#7a2a6a" },
	{ robe: "stola", top: "#c96a8a", trim: "#f4d9a0" },
] as const;
const shawl = `<path d="M-31-114C-12-92 22-84 35-54L30-24C8-50-24-70-37-90Z" fill="#8a4a6a" stroke="#6b3452" stroke-width="2"/>`;
/** Person "p0" to "p2" in the clothes "w0" to "w3". */
export const wardrobe: Picture = {
	label:
		"Umkleideraum in der Villa: Der Vater, die Mutter oder Marcus stehen vor dem Spiegel und tragen nacheinander Tunika, Toga, Toga mit Purpursaum oder Stola mit Umhang",
	art: `${villa("#7a86cc", "#ece2c4")}<ellipse cx="620" cy="220" rx="86" ry="130" fill="#c9a24a"/><ellipse cx="620" cy="220" rx="72" ry="116" fill="#dceef4"/>
	${WHO.map((who, p) => WEAR.map((wears, w) => when(`p${p}+w${w}`, `${person(who, 300, 392, p === 2 ? 1.28 : 1.6, { wears, glance: 3 })}${person(who, 620, p === 2 ? 296 : 312, p === 2 ? 0.7 : 0.88, { wears, glance: -3 })}${w === 3 ? `${at(300, 392, shawl, p === 2 ? 1.28 : 1.6)}${at(620, p === 2 ? 296 : 312, shawl, p === 2 ? 0.7 : 0.88)}` : ""}`)).join("")).join("")}`,
};

/* ---------- long and short hours ---------- */
const DAYS = [
	{ hours: 9, top: 214, sky: "#c9dbe6", low: "#eef2ee", name: "Dezember", minutes: "45 Minuten", ground: "#e8edf0" },
	{ hours: 12, top: 144, sky: "#a9dcef", low: "#fbeed0", name: "März", minutes: "60 Minuten", ground: "#b9cf8f" },
	{ hours: 15, top: 78, sky: "#8fd0f0", low: "#fdf0c0", name: "Juni", minutes: "75 Minuten", ground: "#a3c46a" },
];
export const daylight: Picture = {
	label:
		"Der Weg der Sonne im Dezember, im März und im Juni; darunter ein Streifen mit zwölf Stunden, der mit dem Tag länger wird: eine Stunde dauert 45, 60 oder 75 Minuten",
	art: `${night()}${DAYS.map(({ hours, top, sky, low, name, minutes, ground }, i) => {
		const half = (hours * 46) / 2;
		return when(
			String(i),
			`<defs><linearGradient id="day-${i}" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${low}"/></linearGradient></defs><rect width="800" height="310" fill="url(#day-${i})"/><path d="M0 292C200 268 600 268 800 292V400H0Z" fill="${ground}"/><path d="M${400 - half} 286C${400 - half * 0.7} ${top - 40} ${400 + half * 0.7} ${top - 40} ${400 + half} 286" fill="none" stroke="#fffdf5" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"/>${sun(400, top + 12, 34)}${Array.from({ length: 12 }, (_, n) => `<rect x="${400 - half + (n * half) / 6}" y="304" width="${half / 6}" height="38" fill="${n ? "#fffdf6" : RED}" stroke="#8a5200" stroke-width="3"/>`).join("")}${at(130, 40, sign([name], 42))}${at(400, 372, text(`eine Stunde: ${minutes}`, 40, RED))}`,
		);
	}).join("")}`,
};
/** Month "m0" to "m2", fixed day "k0" to "k2"; long months run later. */
export const FIXED = [
	[1, 5, 13],
	[1, 5, 13],
	[1, 7, 15],
];
const LENGTH = [31, 30, 31];
export const calendar: Picture = {
	label:
		"Kalendertafel mit allen Tagen eines Monats: Kalenden, Nonen oder Iden leuchten rot",
	art: `<rect width="800" height="400" fill="#d9c19a"/><rect x="24" y="14" width="752" height="372" rx="14" fill="#fbf4e2" stroke="#b99f6f" stroke-width="6"/>${["Iānuārius", "Aprīlis", "Iūlius"].map((value, m) => when(`m${m}`, at(230, 58, text(value, 50, PURPLE)))).join("")}${["Kalendae", "Nōnae", "Īdūs"].map((value, k) => when(`k${k}`, at(570, 58, text(value, 50, RED)))).join("")}
	${FIXED.map((row, m) => row.map((day, k) => when(`m${m}+k${k}`, `<circle cx="${80 + ((day - 1) % 11) * 64}" cy="${138 + Math.floor((day - 1) / 11) * 88}" r="33" fill="${RED}"/>`)).join("")).join("")}
	${LENGTH.map((days, m) => when(`m${m}`, Array.from({ length: days }, (_, i) => at(80 + (i % 11) * 64, 138 + Math.floor(i / 11) * 88, text(String(i + 1), 38, INK))).join(""))).join("")}
	${FIXED.map((row, m) => row.map((day, k) => when(`m${m}+k${k}`, at(80 + ((day - 1) % 11) * 64, 138 + Math.floor((day - 1) / 11) * 88, text(String(day), 38, "#fff")))).join("")).join("")}`,
};
