// The Roman Empire, its border in southern Germany and what is left of it.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, placed, shapes, stream, upperRhine } from "./maps";
import { at, move, type Picture, when } from "./picture";
import { cloud, outdoor, sun, text, tree } from "./props";

const ro = placed("rome", 145, 0, 0.671);
export const onRome = (lon: number, lat: number): [number, number] => ro.on(lon, lat);
const ground = shapes("rome", "countries");
const [romeX, romeY] = ro.on(12.5, 41.9);
export const empire: Picture = {
	label: "Karte rund um das Mittelmeer: erst nur die Stadt Rom, dann Italien, dann das ganze Römische Reich um 117 n. Chr.",
	art: `<rect width="800" height="400" fill="#bfe0f0"/><clipPath id="ro-frame"><rect x="145" width="510" height="400"/></clipPath><g clip-path="url(#ro-frame)"><defs><clipPath id="ro-land"><path d="${ground}"/></clipPath></defs>${ro.put(`${land(ground, "#ece4cf", "#cfc3a4", 0.8)}${when("1", land(shapes("rome", "countries", (id) => id === "ITA" || id === "SMR"), "#d9633a"))}${when("2", `<g clip-path="url(#ro-land)"><path d="${shapes("rome", "empire")}" fill="#d9633a"/></g><path d="${shapes("rome", "empire")}" fill="none" stroke="#8f241d" stroke-width="2.500"/>${land(ground, "none", "#fff", 0.5, 'opacity=".5"')}`)}`)}</g><path d="M0 0H145V400H0ZM655 0H800V400H655Z" fill="#dbe7ee"/>
	<circle cx="${romeX}" cy="${romeY}" r="10" fill="${INK}" stroke="#fff" stroke-width="4"/>${label(romeX - 66, romeY + 2, "Rom", "#fffdf6", RED, 38)}
	${when("0", label(186, 368, "753 v. Chr. (Sage)", "#fffdf6", INK, 35))}${when("1", label(110, 368, "Italien", "#fffdf6", RED, 40))}${when("2", label(130, 368, "117 n. Chr.", "#fffdf6", RED, 42))}
	${when("meer", (() => { const [x, y] = ro.on(18.5, 34.6); return label(x, y, "Mittelmeer", "#fffdf6", BLUE, 36); })())}
	${when("rand", `${label(110, 60, "Britannien", "#fffdf6", INK, 35)}<path d="M206 60L${ro.on(-1.5, 52.4).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(660, 100, "Dakien", "#fffdf6", INK, 35)}<path d="M600 100L${ro.on(24, 46).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(660, 190, "Mesopotamien", "#fffdf6", INK, 35)}<path d="M690 212L${ro.on(43, 34.5).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(700, 350, "Ägypten", "#fffdf6", INK, 35)}<path d="M626 350L${ro.on(31, 28).join(" ")}" stroke="${INK}" stroke-width="3"/>`)}`,
};
/** What held the empire together. */
export const bonds: Picture = {
	label: "Fünf Dinge hielten das Reich zusammen: Straße, Soldat, Münze, Gesetzestafel und die lateinische Sprache",
	art: `${outdoor("#a9d6ec", "#f3efda", "#b9cf8c", "#9cbf70")}<path d="M0 372C240 330 380 330 520 250L548 254C440 350 240 380 0 400Z" fill="#cfc4b0"/><path d="M40 376l24 14M110 364l22 14M180 352l20 14M250 340l18 14M320 326l16 14M390 306l14 14M450 284l12 12" stroke="#a89c80" stroke-width="4"/>${label(150, 300, "Straßen", "#fffdf6", BROWN, 36)}
	${at(300, 330, figure("soldier", { right: [44, -100, 40, -80], holds: '<path d="M40-10V-206" stroke="#6b4a2a" stroke-width="6"/><path d="M40-206L32-184H48Z" fill="#5b6472"/>' }), 1.05)}${label(300, 366, "Soldaten", "#fffdf6", RED, 36)}
	${at(480, 120, `<circle r="58" fill="#e0a92e" stroke="#a87a1c" stroke-width="6"/><circle r="46" fill="none" stroke="#a87a1c" stroke-width="3" stroke-dasharray="4 5"/><path d="M-14 34C-30 20-22-32 4-34 26-30 20-8 26-2L18 4C20 14 14 18 6 18L8 34Z" fill="#a87a1c"/><path d="M-16-20C-6-40 14-40 20-22" stroke="#6f8f3a" stroke-width="7" fill="none"/>`)}${label(480, 214, "Geld", "#fffdf6", BROWN, 36)}
	${at(660, 130, '<path d="M-60-84H60V76H-60Z" fill="#cfd6de" stroke="#8a94a0" stroke-width="6"/><path d="M-40-58H40M-40-34H40M-40-10H26M-40 14H40M-40 38H20" stroke="#6b7682" stroke-width="7"/>')}${label(660, 240, "Recht", "#fffdf6", INK, 36)}${at(620, 340, `<path d="M-120-34H120V34H-60L-84 58-82 34H-120Z" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/>${text("Latein: salve!", 35)}`)}`,
};

/* ---------- the Limes ---------- */
const lm = placed("limes", 150, -6, 1);
export const onLimes = (lon: number, lat: number): [number, number] => lm.on(lon, lat);
/** Roman name, town of today and its place. */
export const ROMAN_TOWNS: [id: string, latin: string, now: string, lon: number, lat: number][] = [
	["aug", "Augusta Vindelicum", "Augsburg", 10.9, 48.37],
	["reg", "Castra Regina", "Regensburg", 12.1, 49.02],
	["kem", "Cambodunum", "Kempten", 10.32, 47.73],
	["pas", "Batavis", "Passau", 13.46, 48.57],
	["wei", "Biriciana", "Weißenburg", 10.97, 49.03],
];
export const limesMap: Picture = {
	label: "Karte von Süddeutschland: Die rote Linie des Limes verläuft vom Rhein bis zur Donau, Bayern ist gelb",
	art: `<rect width="800" height="400" fill="#dbe4d8"/><clipPath id="lm-frame"><rect x="150" width="520" height="400"/></clipPath><g clip-path="url(#lm-frame)">${lm.put(`${land(shapes("limes", "countries"), "#e4dcc8", "#a89c80", 1.5)}${land(shapes("limes", "states"), "#eee6d2", "#b7ab90", 1.5)}${land(shapes("limes", "states", (id) => id === "Bayern"), "#ffe39a", "#a87a1c", 2)}${land(shapes("limes", "lakes"), "#3f8fce")}${stream(shapes("limes", "rivers") + upperRhine("limes"), 5)}${stream(shapes("limes", "limes"), 8, RED)}`)}</g>
	${when("0", `${label(80, 130, "Rhein", "#fffdf6", BLUE, 38)}<path d="M140 130L${lm.on(7.4, 50.4).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(720, 270, "Donau", "#fffdf6", BLUE, 38)}<path d="M650 270L${lm.on(12.6, 48.9).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(470, 40, "Limes", RED, "#fff", 42)}<path d="M430 66L${lm.on(9.35, 49.6).join(" ")}" stroke="${RED}" stroke-width="4"/>`)}
	${ROMAN_TOWNS.map(([, , , lon, lat]) => at(...lm.on(lon, lat), `<circle r="10" fill="${INK}"/><circle r="5" fill="#fff"/>`)).join("")}
	${ROMAN_TOWNS.map(([id, , now, lon, lat]) => {
		const [x, y] = lm.on(lon, lat);
		const left = id === "kem" || id === "aug";
		const lx = left ? 110 : 690;
		const ly = { wei: 90, reg: 150, pas: 330, aug: 230, kem: 330 }[id] ?? y;
		return when(id, `<path d="M${lx} ${ly}L${x} ${y}" stroke="${INK}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="11" fill="${RED}" stroke="#fff" stroke-width="4"/>${label(lx, ly, now, "#fffdf6", INK, 35)}`);
	}).join("")}`,
};
const tower = '<path d="M-44 0V-120H44V0Z" fill="#e6ddc8"/><path d="M-44 0V-40H44V0Z" fill="#b9ae96"/><path d="M-60-120H60V-108H-60Z" fill="#7a5236"/><path d="M-60-120V-142H60V-120M-36-142V-120M-12-142V-120M12-142V-120M36-142V-120" stroke="#7a5236" stroke-width="6" fill="none"/><path d="M-40-142V-186H40V-142Z" fill="#e6ddc8"/><path d="M-14-142V-172H14V-142Z" fill="#4a3222"/><path d="M-56-184L0-230 56-184Z" fill="#a94f43"/><path d="M-12-54V-84H12V-54Z" fill="#4a3222"/>';
const posts = (from: number, to: number, y: number): string =>
	Array.from({ length: Math.round((to - from) / 18) }, (_, i) => `<path d="M${from + i * 18} ${y}V${y - 74}L${from + i * 18 + 9} ${y - 88} ${from + i * 18 + 18} ${y - 74}V${y}Z" fill="${i % 2 ? "#8a5a32" : "#9c6a3c"}"/>`).join("");
/** Look b0 palisade, b1 ditch and bank, b2 wall; t0 gate shut, t1 open. */
export const border: Picture = {
	label: "Ein Stück Limes mit Wachturm, Tor und Soldat; ein germanischer Händler mit einem Karren möchte hindurch",
	art: `${outdoor("#a9d6ec", "#eef3e2", "#7fae66", "#94bd6c")}${sun(740, 54, 26)}${at(420, 60, cloud(), 0.7)}${[30, 90, 700, 760].map((x, i) => at(x, 262, tree(i % 2 ? "#3f7f3f" : "#4c873a", 0.8))).join("")}${at(150, 300, tower)}
	${when("b0 b1", posts(200, 410, 316) + posts(560, 800, 316) + posts(0, 96, 316))}${when("b2", `<path d="M196 316V232H410V316ZM560 316V232H800V316ZM0 316V232H104V316Z" fill="#cfc4b0"/><path d="M196 232H410M560 232H800M0 232H104" stroke="#a89c80" stroke-width="10"/><path d="M196 260H410M196 288H410M560 260H800M560 288H800M0 260H104M0 288H104M240 236V260M300 236V260M360 236V260M270 260V288M330 260V288M390 260V288M240 288V316M300 288V316M620 236V260M690 236V260M760 236V260M650 260V288M720 260V288M620 288V316M690 288V316M50 260V288" stroke="#a89c80" stroke-width="3"/>`)}
	${when("b1", '<path d="M0 372C130 356 290 356 400 374V400H0ZM572 374C680 356 740 356 800 370V400H572Z" fill="#6b4a2e"/><path d="M0 334C120 306 300 306 404 338V360H0ZM566 338C660 306 740 306 800 330V360H566Z" fill="#7fae5c"/>')}
	<path d="M410 330V206H434V330ZM536 330V206H560V330Z" fill="#7a5236"/><path d="M398 210H572V190H398Z" fill="#8a5a32"/>${when("t0", '<path d="M434 330V214H536V330Z" fill="#a8703c"/><path d="M485 214V330M434 244H536M434 300H536" stroke="#6b4526" stroke-width="7"/>')}${when("t1", '<path d="M434 214V330H536V214Z" fill="#cfe6c0"/><path d="M434 330L412 344V206L434 214ZM536 330L558 344V206L536 214Z" fill="#a8703c"/>')}
	${at(372, 392, figure("soldier", { right: [46, -100, 50, -78], holds: '<path d="M50-10V-204" stroke="#6b4a2a" stroke-width="6"/><path d="M50-204L42-184H58Z" fill="#5b6472"/>' }), 0.86)}
	${move("t0:660,392 t1:500,392", `${figure("trader", { left: [-44, -96, -40, -72] }).replace("<g class", '<g transform="scale(.86)" class')}${at(98, 0, '<path d="M-60-40H40V-20H-60Z" fill="#8a5a32"/><circle cx="-30" cy="-14" r="16" fill="none" stroke="#5c3d22" stroke-width="7"/><circle cx="20" cy="-14" r="16" fill="none" stroke="#5c3d22" stroke-width="7"/><path d="M-50-42C-46-66-20-66-16-42ZM-14-42C-10-72 28-70 32-42Z" fill="#e0c48a"/>', 0.9)}`, "walks")}
	${["Palisade", "Graben und Wall", "Steinmauer"].map((name, i) => when(`b${i}`, label(330, 60, name, "#fffdf6", [BROWN, GREEN, INK][i], 42))).join("")}`,
};

/* ---------- traces of today ---------- */
export const traces: Picture = {
	label: "Römische Spuren in Bayern: ein Steintor, ein Wachturm, eine Straße mit Meilenstein, ein Becken der Thermen und eine Vitrine mit Münzen",
	art: `${outdoor("#a9d6ec", "#f3efda", "#a3c97c", "#8fbd6c")}<path d="M330 400C360 340 380 300 372 252H404C420 310 450 350 480 400Z" fill="#cfc4b0"/><path d="M356 372l100-4M366 344l78-3M372 316l52-2M374 290l38-1" stroke="#a89c80" stroke-width="4"/>
	${at(124, 270, '<path d="M-90 0V-150H90V0H46V-60A46 46 0 0 0-46-60V0Z" fill="#cfc4b0"/><path d="M-90-150H20L34-130 60-142 90-120" stroke="#a89c80" stroke-width="8" fill="none"/><path d="M-90-110H-40M-90-70H-50M-90-30H-46M46-30H90M50-70H90M40-110H90M-64-150V-110M64-110V-70M-66-70V-30M66-30V0" stroke="#a89c80" stroke-width="4"/>')}
	${at(300, 236, tower, 0.62)}${at(470, 330, '<path d="M-24 0V-84C-24-108 24-108 24-84V0Z" fill="#dcd3bf" stroke="#a89c80" stroke-width="4"/><path d="M-12-74V-50M0-74V-50M12-74V-50M-12-38L-4-16 4-38M14-38V-16" stroke="#6b5f4c" stroke-width="5" fill="none"/>')}
	${at(650, 230, '<path d="M-116 34L-90-14H90L116 34Z" fill="#cfc4b0"/><path d="M-92 26L-72-4H72L92 26Z" fill="#4fb0d0"/><path d="M-50 12q12-7 24 0t24 0 24 0" stroke="#fff" stroke-width="4" fill="none"/><path d="M-84-14V-90M84-14V-60M-30-14V-90" stroke="#e8dfcc" stroke-width="16"/><path d="M-98-92H-16V-104H-98Z" fill="#e8dfcc"/>')}
	${at(660, 384, `<path d="M-84-92H84V0H-84Z" fill="#dff0f8" opacity=".9" stroke="#5b6472" stroke-width="5"/><path d="M-84-20H84V0H-84Z" fill="#7a5236"/><g fill="#e0a92e" stroke="#a87a1c" stroke-width="3"><circle cx="-44" cy="-42" r="16"/><circle cx="-4" cy="-38" r="16"/><circle cx="38" cy="-44" r="16"/></g>`)}
	${([["tor", 130, 72, "Tor"], ["turm", 300, 62, "Wachturm"], ["stein", 474, 206, "Meilenstein"], ["bad", 668, 90, "Thermen"], ["geld", 672, 276, "Münzen"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 36))).join("")}`,
};
/** Words of the builders: the Latin name beside the thing. */
export const words: Picture = {
	label: "Ein Haus aus Stein mit Ziegeldach, Fenster, Mauer und Keller mit Weinfass",
	art: `${outdoor("#a9d6ec", "#f3efda", "#a3c97c", "#8fbd6c")}<path d="M0 262H800V400H0Z" fill="#a8793f"/><path d="M0 262H800V276H0Z" fill="#7fb35f"/><path d="M260 264V120H540V264Z" fill="#e6ddc8"/><path d="M260 150H540M260 180H540M260 210H540M260 240H540M310 120V150M390 120V150M470 120V150M290 150V180M500 150V180M300 210V240M500 210V240M330 240V264M460 240V264" stroke="#bfb397" stroke-width="4"/><path d="M230 126L400 24 570 126Z" fill="#b5563a"/><path d="M262 108H538M296 86H504M332 64H468" stroke="#8f3f28" stroke-width="5" stroke-dasharray="18 7"/><path d="M362 168H438V236H362Z" fill="#a9d8ea" stroke="#7a5236" stroke-width="8"/><path d="M400 168V236M362 202H438" stroke="#7a5236" stroke-width="5"/><path d="M280 276H520V388H280Z" fill="#54423a"/>${at(400, 352, '<ellipse rx="58" ry="32" fill="#a8693c"/><path d="M-30-28V28M30-28V28" stroke="#5b6472" stroke-width="7"/><circle r="7" fill="#5c3d22"/>')}
	${([["murus", 110, 200, 262, 210], ["tegula", 110, 70, 300, 92], ["fenestra", 684, 200, 440, 200], ["cellarium", 684, 310, 522, 320], ["vinum", 110, 340, 344, 350]] as const).map(([name, x, y, tx, ty]) => `<path d="M${x} ${y}L${tx} ${ty}" stroke="${INK}" stroke-width="4"/>${label(x, y, name, "#fffdf6", RED, 38)}`).join("")}`,
};
