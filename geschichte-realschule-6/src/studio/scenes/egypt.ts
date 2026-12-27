// Egypt: the river and its year, the king and his people, tombs and writing.
import { figure, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, placed, shapes, stream } from "./maps";
import { at, move, type Picture, when } from "./picture";
import { sun, table, text } from "./props";
import { person } from "./research";
import { crook, flail, many, mudHut, nileBoat, palm, papyrus, pot, pyramid, sack, shaduf, sledge, wheat } from "./things";

/* ---------- the river ---------- */
const eg = placed("egypt", 200, 10, 1);
const nile = shapes("egypt", "rivers");
const DELTA: [number, number][] = [[31.25, 30.05], [30.35, 30.75], [29.95, 31.25], [30.6, 31.5], [31.25, 31.6], [31.85, 31.5], [32.3, 31.28], [31.9, 30.85]];
const delta = `M${DELTA.map(([lon, lat]) => eg.on(lon, lat).map((n) => n.toFixed(0)).join(" ")).join("L")}Z`;
export const nileMap: Picture = {
	label: "Karte von Ägypten: Der Nil fließt von Süden nach Norden durch die Wüste und mündet mit einem breiten Delta ins Mittelmeer",
	art: `<rect width="800" height="400" fill="#dbe4d8"/><clipPath id="eg-frame"><rect x="200" y="10" width="380" height="380"/></clipPath><path d="M200 10H580V390H200Z" fill="#8fc7e4"/><g clip-path="url(#eg-frame)">${eg.put(`${land(shapes("egypt", "countries"), "#f0dcae", "#f0dcae", 2)}${stream(nile, 26, "#7fb35f", 'opacity=".9"')}`)}<path d="${delta}" fill="#7fb35f"/>${eg.put(stream(nile, 7, "#2f6db5"))}<path d="M${eg.on(31.25, 30.05).join(" ")}L${eg.on(30.5, 31.45).join(" ")}M${eg.on(31.25, 30.05).join(" ")}L${eg.on(31.8, 31.48).join(" ")}" stroke="#2f6db5" stroke-width="6"/></g><rect x="200" y="10" width="380" height="380" fill="none" stroke="#a89c80" stroke-width="5"/>
	${label(104, 34, "Mittelmeer", "#fffdf6", BLUE, 35)}${when("0", label(300, 250, "Wüste", "#fffdf6", BROWN, 38))}
	${when("gruen", `<path d="M120 170L${eg.on(30.9, 27.7).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(120, 170, "Fruchtland", "#fffdf6", GREEN, 36)}`)}
	${when("ober", `<path d="M660 300L${eg.on(32.8, 25.4).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(660, 300, "Oberägypten", "#fffdf6", RED, 36)}`)}${when("unter", `<path d="M660 90L${eg.on(31.5, 31.0).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(660, 90, "Unterägypten", "#fffdf6", GREEN, 36)}`)}`,
};

/* ---------- a year on the river ---------- */
const WATER = [336, 312, 276, 330, 334, 336];
export const nileYear: Picture = {
	label: "Blick auf das Niltal: in der Mitte der Fluss, daneben die Felder, dahinter Wüste und Pyramiden; das Wasser steigt und sinkt",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${sun(70, 60, 28)}<path d="M0 210C160 180 300 214 460 196S700 186 800 206V400H0Z" fill="#e9c884"/><path d="M470 200L540 104 612 200ZM580 202L640 124 700 202Z" fill="#dcb060"/><path d="M540 104L612 200H556ZM640 124L700 202H652Z" fill="#bf8f3a"/>
	<path d="M0 262C130 246 200 252 300 300H500C600 252 700 246 800 262V400H0Z" fill="#a8793f"/>${when("3", '<path d="M0 262C130 246 200 252 300 300H500C600 252 700 246 800 262V292C700 276 610 280 520 326H280C190 280 100 276 0 292Z" fill="#4a3222"/>')}${when("4", '<path d="M0 262C130 246 200 252 300 300H500C600 252 700 246 800 262V292C700 276 610 280 520 326H280C190 280 100 276 0 292Z" fill="#5c4028"/>')}${when("0 1", '<g stroke="#7d5628" stroke-width="4" fill="none"><path d="M60 276l18 14 22-8M150 272l16 16 24-4M620 280l20 12 20-10M720 272l14 16 24-6"/></g>')}
	${WATER.map((y, i) => when(String(i), i === 2 ? `<path d="M0 ${y}H800V400H0Z" fill="#3f8fce"/><path d="M40 300q24-12 48 0t48 0 48 0M560 306q24-12 48 0t48 0 48 0M300 330q24-12 48 0t48 0 48 0" stroke="#bfe1f0" stroke-width="6" fill="none"/>` : `<path d="M${(300 - (336 - y) * 1.6).toFixed(0)} ${y}H${(500 + (336 - y) * 1.6).toFixed(0)}L540 400H260Z" fill="#3f8fce"/><path d="M330 ${y + 26}q24-12 48 0t48 0 48 0" stroke="#bfe1f0" stroke-width="6" fill="none"/>`)).join("")}
	${at(60, 236, mudHut)}${at(130, 238, mudHut, 0.8)}${at(200, 240, palm, 0.9)}${at(740, 238, palm)}
	${when("4", `<g fill="#6fae57">${[30, 80, 130, 180, 230, 570, 620, 670, 720, 770].map((x, i) => `<path d="M${x} ${286 + (i % 2) * 8}q-7-16-12-17 10-2 13 7 3-10 12-9-6 5-9 19Z"/>`).join("")}</g>${at(650, 352, figure("peasant", { right: [44, -96, 52, -74], holds: '<path d="M44-78H68L62-54H50Z" fill="#b08050"/>' }), 0.72)}`)}${when("5", `${Array.from({ length: 18 }, (_, i) => wheat(20 + (i % 9) * 27, 306 + Math.floor(i / 9) * 22, 40)).join("")}${Array.from({ length: 18 }, (_, i) => wheat(570 + (i % 9) * 26, 306 + Math.floor(i / 9) * 22, 40)).join("")}${at(520, 372, figure("peasant", { right: [46, -100, 54, -84], holds: '<path d="M54-84C80-96 88-70 70-60" stroke="#8a94a0" stroke-width="7" fill="none"/>' }), 0.72)}`)}
	${["Trockenzeit", "Der Nil steigt", "Achet: Flut", "Schlamm bleibt", "Peret: Aussaat", "Schemu: Ernte"].map((name, i) => when(String(i), label(430, 44, name, "#fffdf6", [BROWN, BLUE, BLUE, BROWN, GREEN, BROWN][i], 44))).join("")}`,
};
/** Look s0/s1: sail down or up, r0/r1: to the north or to the south. */
export const sailing: Picture = {
	label: "Ein ägyptisches Schiff auf dem Nil; ein blauer Pfeil zeigt die Strömung nach Norden, ein grauer Pfeil den Wind nach Süden",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${sun(730, 60, 28)}<path d="M0 214C200 190 500 204 800 188V300H0Z" fill="#e9c884"/>${at(690, 214, palm, 0.9)}${at(180, 226, mudHut)}<path d="M0 236H800V400H0Z" fill="#3f8fce"/><path d="M40 380q24-12 48 0t48 0 48 0M560 384q24-12 48 0t48 0 48 0" stroke="#bfe1f0" stroke-width="6" fill="none"/>
	${label(92, 44, "Norden", "#fffdf6", BLUE, 38)}${label(560, 44, "Süden", "#fffdf6", RED, 38)}
	<path d="M330 366H186M206 348L182 366 206 384" stroke="#0f3f73" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${label(440, 366, "Strömung", "#fffdf6", BLUE, 36)}<path d="M180 118H300M282 102L304 118 282 134" stroke="#5b6472" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${label(104, 118, "Wind", "#fffdf6", INK, 36)}
	${move("s0+r0:300,316 s1+r0:420,316 s0+r1:400,316 s1+r1:580,316", `${when("s1", nileBoat(true))}${when("s0", nileBoat(false))}<path d="M-80-42V-78H-38V-42Z" fill="#cfc4b0" stroke="#a89c80" stroke-width="4"/>${at(72, -36, figure("peasant", {}), 0.5)}`)}`,
};
/** Fields after the flood (0), measuring (1), new borders (2). */
export const fields: Picture = {
	label: "Felder am Nil von oben: Zwei Menschen spannen ein Seil mit Knoten, dann haben die Felder neue Grenzen; rechts hebt ein Schaduf Wasser",
	art: `<rect width="800" height="400" fill="#6b4a2e"/><path d="M0 0H560V64C400 84 200 50 0 74Z" fill="#3f8fce"/><path d="M40 34q24-12 48 0t48 0 48 0M300 38q24-12 48 0t48 0 48 0" stroke="#bfe1f0" stroke-width="6" fill="none"/><g fill="#54391f" opacity=".7"><ellipse cx="120" cy="180" rx="70" ry="18"/><ellipse cx="330" cy="270" rx="90" ry="20"/><ellipse cx="460" cy="150" rx="60" ry="14"/><ellipse cx="180" cy="350" rx="80" ry="16"/></g>
	${when("2", '<path d="M20 104H270V240H20Z" fill="#7fb35f"/><path d="M290 104H540V240H290Z" fill="#e0b83e"/><path d="M20 260H270V390H20Z" fill="#e0b83e"/><path d="M290 260H540V390H290Z" fill="#7fb35f"/>')}
	${when("1 2", `<path d="M30 250H530" stroke="#fffaf0" stroke-width="7"/><g fill="#8a5a2b">${[30, 155, 280, 405, 530].map((x) => `<circle cx="${x}" cy="250" r="11"/>`).join("")}</g>${at(90, 330, figure("scribe", { right: [44, -96, 40, -78] }), 0.62)}${at(480, 330, figure("peasant", { left: [-44, -96, -40, -78] }), 0.62)}`)}
	<path d="M560 0H800V400H560Z" fill="#cfe8f4"/><path d="M560 330H640V400H560Z" fill="#3f8fce"/><path d="M640 236H800V400H640Z" fill="#a8793f"/><path d="M640 236H800V250H640Z" fill="#7fb35f"/>${at(700, 236, shaduf(true))}${label(682, 34, "Schaduf", "#fffdf6", BROWN, 36)}`,
};

/* ---------- the king ---------- */
/** The signs of the king, one by one. */
export const regalia: Picture = {
	label: "Ein Pharao auf seinem Thron mit gestreiftem Kopftuch, Schlange an der Stirn, künstlichem Bart, Krummstab und Geißel, über ihm die Sonnenscheibe",
	art: `<rect width="800" height="400" fill="#f1dfb8"/><path d="M0 330H800V400H0Z" fill="#c9a05a"/>${[60, 180, 620, 740].map((x) => `<path d="M${x - 30} 330L${x - 24} 90H${x + 24}L${x + 30} 330Z" fill="#dcb97a"/><path d="M${x - 40} 90C${x - 44} 56 ${x + 44} 56 ${x + 40} 90Z" fill="#8fb35f"/><path d="M${x - 40} 62H${x + 40}V44H${x - 40}Z" fill="#c9a05a"/>`).join("")}<path d="M0 0H800V44H0Z" fill="#c9a05a"/>
	<circle cx="400" cy="46" r="34" fill="#ffc94d" stroke="#c8693c" stroke-width="5"/><path d="M366 46C300 20 240 30 214 40 260 60 320 66 372 62ZM434 46C500 20 560 30 586 40 540 60 480 66 428 62Z" fill="#2f5fa8"/>
	<path d="M322 392V190H346V300H470V190H478V392Z" fill="#8a5a22"/><path d="M322 190H478V392H322Z" fill="#b98436"/><path d="M334 204H466V380H334Z" fill="#d8a848"/>${at(400, 392, figure("pharaoh", { seated: false, left: [-50, -92, -62, -104], right: [50, -92, 62, -104] }), 1.36)}
	${at(312, 246, crook, 1.35, -12)}${at(486, 246, flail, 1.35, 12)}
	${when("bart", `<path d="M260 184L396 238" stroke="${INK}" stroke-width="4"/>`)}${([["sonne", 214, 92, "Sohn des Re"], ["tuch", 590, 130, "Kopftuch"], ["bart", 170, 184, "Königsbart"], ["stab", 158, 280, "Krummstab"], ["geissel", 634, 270, "Geißel"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 38))).join("")}`,
};
/** Maat: order on the scales. */
export const maat: Picture = {
	label: "Eine Waage: links ein Herz, rechts eine Feder, dahinter die Göttin Maat mit einer Feder im Haar",
	art: `<rect width="800" height="400" fill="#f1e2bd"/><path d="M0 344H800V400H0Z" fill="#c9a05a"/><path d="M400 344V96" stroke="#8a5a22" stroke-width="14"/><path d="M340 350H460" stroke="#8a5a22" stroke-width="18" stroke-linecap="round"/><path d="M210 116H590" stroke="#b98436" stroke-width="12" stroke-linecap="round"/><circle cx="400" cy="96" r="16" fill="#e0a92e"/><path d="M210 116L156 246M210 116L264 246M590 116L536 246M590 116L644 246" stroke="#8a5a22" stroke-width="4"/><path d="M146 246H274C262 284 158 284 146 246ZM526 246H654C642 284 538 284 526 246Z" fill="#e0a92e"/>
	${at(210, 222, `<path d="M0 22C-34-4-26-34-8-30-2-28 0-22 0-20 0-22 2-28 8-30 26-34 34-4 0 22Z" fill="${RED}"/>`, 1.25)}${at(590, 246, '<path d="M-6 0C-22-50-14-100 10-126 26-92 20-36 6 0Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="4"/><path d="M0 0C-2-40 2-80 10-120" stroke="#8a94a0" stroke-width="3" fill="none"/>')}
	${person("queen", 712, 384, 1.1, { left: [-44, -112, -70, -140] })}${at(712, 178, '<path d="M-2 0C-12-30-6-60 8-74 18-52 14-22 6 0Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="3"/>')}${label(210, 330, "Herz", "#fffdf6", RED, 42)}${label(520, 330, "Feder der Maat", "#fffdf6", BLUE, 36)}`,
};

/* ---------- tombs ---------- */
/** The pyramid grows; the workers are fed. */
export const building: Picture = {
	label: "Baustelle am Rand der Wüste: Arbeiter ziehen Steinblöcke auf Schlitten über eine Rampe, die Pyramide wächst Schicht für Schicht",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${sun(70, 56, 26)}<path d="M0 262C200 250 520 262 800 246V400H0Z" fill="#e9c884"/><path d="M0 366H800V400H0Z" fill="#3f8fce"/><path d="M0 356H800V370H0Z" fill="#7fb35f"/>
	${when("0", `<path d="M290 266H690L672 252H308Z" fill="#d2a452"/><path d="M290 266L490 60 690 266" stroke="#a8803c" stroke-width="4" stroke-dasharray="12 10" fill="none"/>`)}${when("1", '<path d="M290 266L366 188H614L690 266Z" fill="#e2b866"/><path d="M614 188L690 266H572L560 188Z" fill="#bf8f3a"/><path d="M316 240H664M340 214H640" stroke="#a8803c" stroke-width="4"/>')}${when("2", '<path d="M290 266L434 118H546L690 266Z" fill="#e2b866"/><path d="M546 118L690 266H572L530 118Z" fill="#bf8f3a"/><path d="M316 240H664M340 214H640M366 188H614M392 162H588" stroke="#a8803c" stroke-width="4"/>')}${when("3", `${at(490, 266, pyramid(400, 208))}<path d="M490 58L516 85H464Z" fill="#fff3cf"/>`)}
	${when("1 2", `<path d="M60 312L420 232 432 246 120 330Z" fill="#c9995a"/>${at(210, 296, sledge, 0.62, -12)}${person("peasant", 290, 290, 0.5, { left: [-42, -92, -34, -80] })}${person("peasant", 326, 280, 0.5, { left: [-42, -92, -34, -80] })}`)}
	${when("1 2 3", `${at(90, 356, '<path d="M-60 0V-56H60V0Z" fill="#c99a5e"/><path d="M-66-56H66V-66H-66Z" fill="#a87a44"/><path d="M-20 0V-30A20 18 0 0 1 20-30V0Z" fill="#4a3222"/><path d="M-12-4C-6-18 6-18 12-4Z" fill="#f28a22"/>', 0.9)}${many(3, (i) => `<ellipse cx="${170 + i * 26}" cy="346" rx="12" ry="8" fill="#d8963c"/>`)}`)}
	${when("0", person("vizier", 220, 354, 0.8, { right: [50, -112, 64, -100], holds: '<path d="M50-126H92V-82H50Z" fill="#fff6df" stroke="#c9a566" stroke-width="4"/><path d="M56-90L71-118 86-90Z" fill="none" stroke="#8a5a22" stroke-width="4"/>' }))}
	${when("0", label(560, 330, "der Plan", "#fffdf6", INK, 40))}${when("1", label(560, 330, "Tausende helfen", "#fffdf6", INK, 40))}${when("2", label(560, 330, "Schicht für Schicht", "#fffdf6", INK, 40))}${when("3", label(520, 330, "146 Meter hoch", "#fffdf6", RED, 44))}`,
};
/** Picture signs on the wall of the chamber. */
const wallSigns = `<g fill="none" stroke="#e0b866" stroke-width="5">${many(8, (i) => at(236 + i * 52, 200, ["<circle r=\"13\"/>", '<path d="M-16 0Q0-14 16 0 0 12-16 0Z"/>', '<path d="M-14 12V-12H14V12"/>', '<path d="M-16 6q8-12 16 0t16 0"/>'][i % 4]))}</g>`;
/** Cut through the tomb; what lies inside and why. */
export const tomb: Picture = {
	label: "Schnitt durch eine Pyramide: ein Gang führt zur Grabkammer mit Sarg, Krügen, Möbeln und kleinen Figuren",
	art: `<rect width="800" height="400" fill="#f4d9a0"/><path d="M0 370H800V400H0Z" fill="#d2a452"/><path d="M-20 372L400-60 820 372Z" fill="#cf9f4c"/><path d="M20 340H780M70 288H730M120 236H680M172 184H628M224 132H576M276 80H524" stroke="#b5843a" stroke-width="4"/>
	<path d="M60 372L260 240 274 256 100 372Z" fill="#4a3222"/><path d="M200 150H640V340H200Z" fill="#6b4a2e"/><path d="M200 150H640V172H200Z" fill="#8a6238"/>${wallSigns}
	${at(330, 322, '<path d="M-100 0V-54C-100-80-60-88-20-84H70C96-84 110-66 110-42V0Z" fill="#e0a92e"/><path d="M-100-30H110" stroke="#2f5fa8" stroke-width="9"/><circle cx="-62" cy="-56" r="18" fill="#a8683c"/><path d="M-84-60C-86-90-36-90-40-60" stroke="#2f5fa8" stroke-width="9" fill="none"/><path d="M-20-62H92M-20-14H92" stroke="#b8332a" stroke-width="4" stroke-dasharray="12 8"/>')}
	${at(486, 330, pot, 0.9)}${at(532, 332, pot, 0.75)}${at(592, 330, '<path d="M-26 0V-30H26V0M-26-30V-74" stroke="#a8693c" stroke-width="9" fill="none"/><path d="M-30-30H30V-40H-30Z" fill="#c98a55"/>')}
	${([["sarg", 300, 194, "Mumie im Sarg"], ["krug", 510, 240, "Speisen"], ["stuhl", 686, 200, "Möbel"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 37))).join("")}`,
};

/* ---------- a high culture ---------- */
/** All six marks of a high culture; tapping dims the one that is missing. */
export const statehood: Picture = {
	label: "Ein ägyptischer Ort am Nil: Pharao, Schreiber mit Papyrus, Handwerker, großer Tempel, Priester und ein Kalender am Himmel",
	art: `<rect width="800" height="400" fill="#cfe8f4"/><path d="M0 210C200 196 500 210 800 200V400H0Z" fill="#e9c884"/><path d="M0 372H800V400H0Z" fill="#3f8fce"/>
	${when("!4", '<path d="M470 236V84H560V122H640V84H730V236Z" fill="#e0c48a"/><path d="M460 84H570V70H460ZM630 84H740V70H630Z" fill="#c9a05a"/><path d="M560 122H640V236H560Z" fill="#c9a05a"/><path d="M580 236V156H620V236Z" fill="#4a3222"/><path d="M490 110v90M516 110v90M680 110v90M706 110v90" stroke="#c8693c" stroke-width="7"/>')}
	${when("!1", person("pharaoh", 90, 372, 0.98, { right: [40, -96, 46, -86], holds: '<path d="M46-20V-130C46-150 70-150 68-132" stroke="#e0a92e" stroke-width="8" fill="none"/>' }))}
	${when("!2", `${person("scribe", 236, 372, 0.96, { left: [-34, -90, -4, -80], right: [40, -92, 20, -84], holds: '<path d="M-20-94H36V-70H-20Z" fill="#fff6df" stroke="#c9a566" stroke-width="3"/><path d="M-12-86h12M8-86h10M-10-78h20" stroke="#5c4632" stroke-width="3"/>' })}${at(300, 372, sack, 0.9)}`)}
	${when("!3", `${person("craftsman", 404, 372, 0.92, { left: [-30, -92, 16, -72], right: [44, -92, 42, -70] })}${at(446, 372, `<path d="M-20 0H20L14-36H-14Z" fill="#8a7a6c"/>${at(0, -36, pot, 0.8)}`)}`)}
	${when("!5", `${person("priest", 560, 372, 0.92, { right: [44, -110, 52, -120], holds: '<path d="M36-122H70L62-108H44Z" fill="#e0a92e"/><path d="M53-122C44-134 48-146 53-152 60-146 64-134 53-122Z" fill="#8a94a0" opacity=".7"/>' })}`)}
	${when("!6", `${at(300, 82, `<rect x="-116" y="-56" width="232" height="112" rx="10" fill="#fff6df" stroke="#c9a566" stroke-width="5"/>${text("365 Tage", 44)}<path d="M-90 34H90" stroke="${BLUE}" stroke-width="7" stroke-dasharray="6 9"/>`)}<path d="M420 40L426 56 444 58 430 70 434 88 420 78 406 88 410 70 396 58 414 56Z" fill="#ffc94d" stroke="#b9770e" stroke-width="3"/>`)}
	${(["", "Staat", "Schrift", "Berufe", "Großbau", "Religion", "Wissen"] as const).map((name, i) => (i ? when(String(i), at([0, 90, 236, 416, 600, 560, 300][i], [0, 260, 260, 290, 150, 280, 84][i], `<path d="M-52-46L52 46M52-46L-52 46" stroke="${RED}" stroke-width="13" stroke-linecap="round" opacity=".85"/>`) + label([0, 610, 610, 610, 610, 610, 610][i], 36, `ohne ${name}`, RED, "#fff", 42)) : "")).join("")}`,
};
/** Three finds that show writing at work. */
export const writing: Picture = {
	label: "Links ein Papyrus mit Hieroglyphen, rechts eine Tontafel mit Keilschrift aus Mesopotamien",
	art: `<rect width="800" height="400" fill="#efe0bd"/>${at(400, 372, table(740, "#b9794a", 60))}${at(210, 190, papyrus, 2.5)}${at(596, 190, `<path d="M-110-110C-60-124 60-124 110-110 124-50 124 60 108 112 50 124-50 124-108 112-124 60-124-50-110-110Z" fill="#c99a68" stroke="#a0713c" stroke-width="6"/><g fill="#6b4526">${many(24, (i) => `<path d="M${-82 + (i % 6) * 32} ${-82 + Math.floor(i / 6) * 46}l12 4-8 24-4-1ZM${-74 + (i % 6) * 32} ${-66 + Math.floor(i / 6) * 46}l14-6 1 7Z" ${i % 5 === 3 ? 'opacity="0"' : ""}/>`)}</g>`)}${label(210, 344, "Hieroglyphen", "#fffdf6", GREEN, 40)}${label(596, 344, "Keilschrift", "#fffdf6", BROWN, 40)}`,
};

/* ---------- the pyramid of society ---------- */
export const STEPS: [name: string, who: Who, colour: string, power: number, crowd: number][] = [
	["Pharao", "pharaoh", "#e0a92e", 5, 1],
	["Wesir, Beamte, Priester", "vizier", "#c8693c", 4, 2],
	["Schreiber", "scribe", "#2f8f8b", 3, 3],
	["Handwerker, Händler", "craftsman", "#4d86b8", 2, 5],
	["Bauern", "peasant", "#6f9f4a", 1, 14],
];
const layer = (i: number): string => {
	const [top, bottom] = [34 + i * 62, 92 + i * 62];
	const half = (y: number) => (y - 34) * 0.66 + 4;
	return `M${250 - half(top)} ${top}H${250 + half(top)}L${250 + half(bottom)} ${bottom}H${250 - half(bottom)}Z`;
};
export const society: Picture = {
	label: "Eine Pyramide aus fünf Stufen, oben schmal, unten breit; rechts eine Figur mit Balken für die Macht und Punkten für die Anzahl der Menschen",
	art: `<rect width="800" height="400" fill="#f3e3bd"/>${STEPS.map(([, , colour], i) => `<path d="${layer(i)}" fill="${colour}" opacity=".38"/>${when(`p${i} alle`, `<path d="${layer(i)}" fill="${colour}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`)}`).join("")}${at(250, 384, `<rect x="-52" y="-34" width="104" height="30" rx="4" fill="#a89c80"/>`)}${when("unfrei", `<rect x="198" y="350" width="104" height="30" rx="4" fill="#6b5f54" stroke="${INK}" stroke-width="5"/><path d="M306 364H420" stroke="${INK}" stroke-width="4"/>${label(590, 364, "Sklaven und Unfreie", "#fffdf6", INK, 35)}`)}
	${STEPS.map(([name, who, colour, power, crowd], i) =>
		when(
			`p${i}`,
			`${person(who, 520, 262, 1)}${label(576, 370, name, "#fffdf6", INK, i === 1 || i === 3 ? 35 : 40)}${at(676, 40, text("Macht", 36))}${Array.from({ length: 5 }, (_, k) => `<rect x="${586 + k * 38}" y="66" width="32" height="26" rx="5" fill="${k < power ? RED : "#d8c9a4"}"/>`).join("")}${at(676, 128, text("Menschen", 36))}${Array.from({ length: crowd }, (_, k) => `<circle cx="${594 + (k % 7) * 27}" cy="${166 + Math.floor(k / 7) * 32}" r="10" fill="${colour}" stroke="${INK}" stroke-width="2.500"/>`).join("")}`,
		),
	).join("")}`,
};

