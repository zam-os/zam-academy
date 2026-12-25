// Germany and Bavaria, the Alps and the coast, a flat and a market stall.
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, placed, shapes, stream, upperRhine } from "./maps";
import { figure } from "../people";
import { at, type Picture, when } from "./picture";
import { cloud, cross, indoor, sun, text, tick, tree } from "./props";
import { CONTINENTS } from "./world";

/* ---------- Germany ---------- */
const de = placed("germany", 250, 2, 0.752);
/** Points on the big rivers, for tapping and naming. */
export const onGermany = (lon: number, lat: number): [number, number] => de.on(lon, lat);
const RIVER = { rhein: ["Rhein", "Rhine"], elbe: ["Elbe"], donau: ["Donau", "Danube"], main: ["Main"], weser: ["Weser"], oder: ["Oder"] };
export const germany: Picture = {
	label: "Karte von Deutschland mit den 16 Ländern, Bayern gelb, den Nachbarländern und großen Flüssen",
	art: `<rect width="800" height="400" fill="#bfe0f0"/><clipPath id="de-frame"><rect x="250" y="2" width="316" height="396" rx="10"/></clipPath><g clip-path="url(#de-frame)"><rect x="250" width="316" height="400" fill="#a8d3ea"/>${de.put(
		`${land(shapes("germany", "countries"), "#e4dcc8", "#a89c80", 2)}${land(shapes("germany", "states"), "#b7d99a", "#fffdf6", 2.5)}${land(shapes("germany", "states", (id) => id === "Bayern"), "#ffd76a", "#fffdf6", 2.5)}${stream(shapes("germany", "rivers") + upperRhine("germany"), 4)}${Object.entries(RIVER)
			.map(([id, names]) => when(id, stream(shapes("germany", "rivers", (r) => names.includes(r)) + (id === "rhein" ? upperRhine("germany") : ""), 10, "#1f5fb0")))
			.join("")}`,
	)}${at(...de.on(13.4, 52.52), `<circle r="8" fill="${RED}" stroke="#fff" stroke-width="3"/>`)}</g>
	${when("0", `${label(130, 60, "Nordsee", "#fffdf6", BLUE, 38)}<path d="M212 60L300 66" stroke="${INK}" stroke-width="4"/>${label(680, 40, "Ostsee", "#fffdf6", BLUE, 38)}<path d="M608 40L478 38" stroke="${INK}" stroke-width="4"/>${label(680, 130, "Berlin", "#fffdf6", RED, 38)}<path d="M612 130L${de.on(13.4, 52.52).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(680, 300, "Bayern", "#ffd76a", INK, 38)}<path d="M604 300L486 310" stroke="${INK}" stroke-width="4"/>`)}
	${when("land", ([["Dänemark", 120, 36, 9.4, 55.0], ["Niederlande", 124, 100, 6.2, 52.4], ["Belgien", 100, 164, 5.7, 50.5], ["Luxemburg", 124, 232, 6.1, 49.75], ["Frankreich", 124, 298, 6.4, 48.6], ["Schweiz", 108, 364, 8.2, 47.35], ["Polen", 690, 130, 15.1, 52.6], ["Tschechien", 686, 220, 14.0, 50.0], ["Österreich", 688, 330, 13.4, 47.6]] as const).map(([name, x, y, lon, lat]) => `<path d="M${x} ${y}L${de.on(lon, lat).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(x, y, name, "#fffdf6", INK, 35)}`).join(""))}`,
};
/** A cut from the sea in the north to the Alps in the south. */
const bands: [id: string, name: string, x: number, y: number, colour: string][] = [
	["tief", "Tiefland", 118, 372, "#2c7040"],
	["mittel", "Mittelgebirge", 350, 372, "#7d4520"],
	["vor", "Alpenvorland", 552, 40, "#8a5200"],
	["alpen", "Alpen", 710, 372, "#33668f"],
];
const lit = (id: string, x: number, w: number): string =>
	when(id, `<rect x="${x}" width="${w}" height="400" fill="#fff6c8" opacity=".5"/>`);
export const relief: Picture = {
	label: "Schnitt durch Deutschland von der Nordsee links bis zu den Alpen rechts: flach, bewaldete Berge, Hügel mit See, steile Schneegipfel",
	art: `<rect width="800" height="400" fill="#cfe8f4"/>${sun(70, 60, 26)}${at(300, 70, cloud(), 0.8)}${lit("tief", 0, 232)}${lit("mittel", 232, 226)}${lit("vor", 458, 162)}${lit("alpen", 620, 180)}
	<path d="M592 330L650 170 676 206 712 104 748 190 772 160 800 210V340Z" fill="#8a94a4"/><path d="M650 170L636 208 652 200 662 212 676 206ZM712 104L690 164 706 156 718 172 732 160 742 176 748 190ZM772 160L760 180 776 184 800 210Z" fill="#fff"/>
	<path d="M210 330C240 270 262 226 300 224S344 262 366 246 402 200 430 226 456 300 480 330Z" fill="#5f8f4a"/>${[250, 282, 312, 344, 386, 414, 440].map((x, i) => at(x, [300, 250, 252, 276, 268, 236, 282][i], '<path d="M0-34L13 0H-13Z" fill="#2f6a34"/>', 1.1)).join("")}
	<path d="M456 330C480 300 500 296 524 306S566 284 592 300 610 316 624 330Z" fill="#9cc56f"/><path d="M0 312H40L62 296 92 318H232C330 330 480 322 620 324S760 318 800 314V400H0Z" fill="#8cc073"/><path d="M0 318H36V400H0Z" fill="#3f8fce"/>${at(150, 322, '<path d="M-3 0L-1-66H1L3 0Z" fill="#fff"/><g class="turning"><path d="M0-66L4-104-3-92ZM0-66L34-48 24-46ZM0-66L-34-48-22-54Z" fill="#fff"/></g>')}${at(204, 322, '<path d="M-3 0L-1-50H1L3 0Z" fill="#fff"/><path d="M0-50L4-80-3-70ZM0-50L26-36 18-34ZM0-50L-26-36-16-40Z" fill="#fff"/>')}<ellipse cx="546" cy="334" rx="52" ry="9" fill="#3f8fce"/>
	${bands.map(([id, name, x, y, colour]) => when(id, label(x, y, name, "#fffdf6", colour, 36))).join("")}${when("vor", `<path d="M552 70V290" stroke="${INK}" stroke-width="4"/>`)}
	${when("hoch", `${label(350, 116, "Zugspitze 2962 m", "#fffdf6", RED, 35)}<path d="M510 116H700" stroke="${INK}" stroke-width="4"/>`)}`,
};

/* ---------- Bavaria ---------- */
const by = placed("bavaria", 196, 4, 0.862);
export const onBavaria = (lon: number, lat: number): [number, number] => by.on(lon, lat);
/** The six towns of the lesson with their rivers. */
export const TOWNS: [id: string, name: string, lon: number, lat: number][] = [
	["wue", "Würzburg", 9.93, 49.79],
	["reg", "Regensburg", 12.1, 49.02],
	["mue", "München", 11.58, 48.14],
	["nue", "Nürnberg", 11.08, 49.45],
	["pas", "Passau", 13.46, 48.57],
	["aug", "Augsburg", 10.9, 48.37],
];
const [zx, zy] = by.on(10.99, 47.42);
const BAVARIAN = { donau: ["Donau", "Danube"], main: ["Main"], isar: ["Isar"], inn: ["Inn"], lech: ["Lech"] };
export const bavaria: Picture = {
	label: "Karte von Bayern mit Flüssen, sechs Städten als Punkten und der Zugspitze ganz im Süden",
	art: `<rect width="800" height="400" fill="#dfe8d8"/><clipPath id="by-frame"><rect x="196" y="4" width="396" height="392" rx="10"/></clipPath><g clip-path="url(#by-frame)">${by.put(
		`${land(shapes("bavaria", "countries"), "#e4dcc8", "#a89c80", 2)}${land(shapes("bavaria", "states"), "#eee6d2", "#b7ab90", 2)}${land(shapes("bavaria", "states", (id) => id === "Bayern"), "#ffe39a", "#a87a1c", 3)}${land(shapes("bavaria", "lakes"), "#3f8fce")}${stream(shapes("bavaria", "rivers"), 5)}${Object.entries(BAVARIAN)
			.map(([id, names]) => when(id, stream(shapes("bavaria", "rivers", (r) => names.includes(r)), 12, "#1f5fb0")))
			.join("")}`,
	)}${at(zx, zy, '<path d="M-26 14L-6-16 4-4 14-18 32 14Z" fill="#7b8794"/><path d="M-6-16L-13-5-4-8 4-4ZM14-18L7-6 15-9 21-6Z" fill="#fff"/>')}${at(...by.on(13.15, 49.0), '<path d="M-22 8L-12-14-2 8ZM-6 14L6-14 18 14Z" fill="#2f6a34"/>')}</g>
	${TOWNS.map(([, , lon, lat]) => at(...by.on(lon, lat), `<circle r="11" fill="${INK}"/><circle r="6" fill="#fff"/>`)).join("")}
	${TOWNS.map(([id, name, lon, lat]) => {
		const [x, y] = by.on(lon, lat);
		const left = ["wue", "aug"].includes(id);
		const lx = left ? 104 : 682;
		const ly = y + ({ nue: -34, pas: 7, mue: 18 }[id] ?? 0);
		return when(id, `<path d="M${lx} ${ly}L${x} ${y}" stroke="${INK}" stroke-width="4"/>${label(lx, ly, name, "#fffdf6", INK, 35)}<circle cx="${x}" cy="${y}" r="12" fill="${RED}" stroke="#fff" stroke-width="4"/>`);
	}).join("")}
	${when("berg", `<path d="M104 ${zy}H${zx - 20}" stroke="${INK}" stroke-width="4"/>${label(104, zy, "Zugspitze", "#fffdf6", BROWN, 35)}`)}
	${when("donau", `<path d="M694 60L${by.on(12.7, 48.83).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(694, 60, "Donau", "#fffdf6", BLUE, 38)}`)}${when("main", `<path d="M104 40L${by.on(9.6, 49.9).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(104, 40, "Main", "#fffdf6", BLUE, 38)}`)}${when("isar", `<path d="M694 364L${by.on(12.1, 48.5).join(" ")}" stroke="${INK}" stroke-width="4"/>${label(694, 364, "Isar", "#fffdf6", BLUE, 38)}`)}`,
};

/* ---------- Alps and coast ---------- */
const cow = '<path d="M-26-10V0M-12-10V0M14-10V0M26-10V0" stroke="#5b3a26" stroke-width="6"/><path d="M-34-34H28C36-34 36-10 28-10H-30C-38-10-38-34-34-34Z" fill="#a8693c"/><path d="M-10-34H8L4-18-8-22Z" fill="#fff"/><path d="M-34-34C-50-40-58-30-52-20L-40-16Z" fill="#a8693c"/><path d="M-46-36L-52-46M-40-37L-38-47" stroke="#efe6d2" stroke-width="4"/>';
export const alpsAndCoast: Picture = {
	label: "Links die Alpen mit Alm und Seilbahn, rechts die Nordseeküste mit Deich und Leuchtturm",
	art: `<rect width="800" height="400" fill="#cfe8f4"/>${when("a0", `${sun(60, 54, 26)}<path d="M0 320L90 120 140 190 214 70 300 220 340 170 392 300V400H0Z" fill="#8a94a4"/><path d="M90 120L70 166 92 156 106 170 118 162ZM214 70L186 128 206 118 220 134 236 122 246 128Z" fill="#fff"/><path d="M0 300C100 250 240 260 392 310V400H0Z" fill="#8cc073"/>${at(300, 350, cow)}${at(190, 370, cow, 1.1)}`)}
	${when("a1", `<rect width="396" height="400" fill="#dbe4ee"/><path d="M0 320L90 120 140 190 214 70 300 220 340 170 392 300V400H0Z" fill="#a9b4c4"/><path d="M0 320L90 120 140 190 214 70 300 220 340 170 392 300V330L340 210 300 260 214 130 140 236 90 176 20 330Z" fill="#fff"/><path d="M0 300C100 250 240 260 392 310V400H0Z" fill="#fff"/><path d="M196 190C180 230 150 250 158 290 190 300 236 300 250 280 240 250 220 230 224 196Z" fill="#eef4fa" stroke="#9fb4c8" stroke-width="4"/><path d="M176 262L200 282 226 266M182 238L204 252 222 238" stroke="#9fb4c8" stroke-width="5" fill="none"/>${Array.from({ length: 16 }, (_, i) => `<circle cx="${(i * 67) % 390}" cy="${20 + ((i * 43) % 220)}" r="4" fill="#fff"/>`).join("")}`)}
	${at(74, 330, '<path d="M-34 0V-28H34V0Z" fill="#9a6a3c"/><path d="M-44-26L0-54 44-26Z" fill="#6b4a2a"/><path d="M-8 0V-20H8V0Z" fill="#4a3222"/>')}<path d="M20 230L330 130" stroke="${INK}" stroke-width="3"/>${at(228, 164, `<path d="M0 0V14" stroke="${INK}" stroke-width="4"/><rect x="-20" y="14" width="40" height="28" rx="6" fill="${RED}"/><path d="M-14 20H14V30H-14Z" fill="#dff0f8"/>`)}
	<path d="M400 0H800V400H400Z" fill="#c3e2f0"/>${at(700, 60, cloud(), 0.8)}${at(560, 84, cloud(), 0.7)}
	${when("b0", `<path d="M560 300C640 292 720 300 800 296V400H540Z" fill="#a89878"/><path d="M590 330q30-12 60 0t60 0 60 0M570 362q30-12 60 0t60 0 60 0" stroke="#8a7a5c" stroke-width="5" fill="none"/><path d="M740 292Q770 286 800 288V300H740Z" fill="#3f8fce"/>${at(650, 336, figure("fisher"), 0.4)}<path d="M700 350q6-10 12 0t12 0" stroke="#6b5136" stroke-width="5" fill="none"/>${at(748, 362, '<path d="M-14 0A14 12 0 0 1 14 0Z" fill="#c8583a"/><path d="M-14-4L-24-12M14-4L24-12" stroke="#c8583a" stroke-width="4"/>')}`)}
	${when("b1", `<path d="M548 236Q600 224 650 236T760 236 800 234V400H530Z" fill="#3f8fce"/><path d="M590 262q20-10 40 0t40 0 40 0 40 0M600 300q20-10 40 0t40 0 40 0 40 0" stroke="#cdeaf6" stroke-width="6" fill="none"/>${at(700, 240, '<path d="M-44 0H44L32 24H-32Z" fill="#c23a2b"/><path d="M0 0V-56M0-54L30-10H0Z" stroke="#5c4632" stroke-width="4" fill="#fff"/>')}`)}
	<path d="M400 330H460L520 214H548L620 400H400Z" fill="#7fb35f"/><path d="M400 330H460L520 214H548" fill="none" stroke="#5c8c3f" stroke-width="5"/>${at(434, 330, '<path d="M-26 0V-24H26V0Z" fill="#fffaf0"/><path d="M-32-22L0-46 32-22Z" fill="#a94f43"/><path d="M-6 0V-14H6V0Z" fill="#33668f"/>')}${at(532, 214, '<path d="M-12 0L-8-84H8L12 0Z" fill="#fff"/><path d="M-11-14H11L10-34H-10ZM-9-54H9L8-74H-8Z" fill="#c23a2b"/><path d="M-9-84H9V-98H-9Z" fill="#ffd76a"/><path d="M-12-98L0-112 12-98Z" fill="#33668f"/>')}
	<path d="M397 0V400" stroke="#fffdf6" stroke-width="9"/>${when("a0", label(130, 38, "Sommer", "#fffdf6", GREEN, 38))}${when("a1", label(130, 38, "Winter", "#fffdf6", BLUE, 38))}${when("b0", label(690, 200, "Ebbe", "#fffdf6", BROWN, 38))}${when("b1", label(690, 134, "Flut", "#fffdf6", BLUE, 38))}`,
};

/* ---------- energy at home ---------- */
export const flat: Picture = {
	label: "Ein Wohnzimmer mit Lampe, Fenster über der Heizung, Fernseher und einem Kochtopf; rechts ein Stromzähler",
	art: `${indoor("#f3dcb8", "#b98555")}${when("l0", '<path d="M300 86L190 312H410Z" fill="#fff0a8" opacity=".6"/>')}<path d="M300 0V52" stroke="#5c4632" stroke-width="5"/><path d="M262 86L280 50H320L338 86Z" fill="#c8553d"/>${when("l0", '<circle cx="300" cy="92" r="14" fill="#fff2a8"/>')}${when("l1", '<circle cx="300" cy="92" r="14" fill="#a9a4a0"/>')}
	<rect x="44" y="70" width="140" height="150" fill="#bfe1f0" stroke="#fffaf0" stroke-width="10"/>${when("f0", '<path d="M50 76L70 60H198L178 76V214L50 214Z" fill="#dff0f8" opacity=".9" stroke="#fffaf0" stroke-width="8"/><g stroke="#e4572e" stroke-width="7" fill="none" stroke-linecap="round" class="waves"><path d="M80 40q10-14 0-28"/><path d="M116 40q10-14 0-28"/><path d="M152 40q10-14 0-28"/></g>')}${when("f1", '<path d="M184 70L232 96V240L184 220Z" fill="#dff0f8" stroke="#fffaf0" stroke-width="8"/><g stroke="#3f8fce" stroke-width="7" fill="none" stroke-linecap="round" class="waves"><path d="M64 120q30-16 60 0t50 0"/><path d="M64 160q30-16 60 0t50 0"/></g>')}
	<g fill="#fffaf0" stroke="#c9bca2" stroke-width="3">${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${54 + i * 21}" y="238" width="18" height="60" rx="7"/>`).join("")}</g>
	${at(452, 312, `<path d="M-62-52H62V0H-62Z" fill="#8a5a38"/><rect x="-70" y="-146" width="140" height="88" rx="8" fill="#2a2736"/>${when("t0", `<circle cx="54" cy="-70" r="9" fill="#ff4a3a"/><circle cx="54" cy="-70" r="17" fill="#ff4a3a" opacity=".35"/>`)}${when("t1", '<circle cx="54" cy="-70" r="7" fill="#5c5868"/>')}`)}
	${at(300, 344, `<rect x="-60" y="-34" width="120" height="70" rx="6" fill="#dfe5ea"/><path d="M-46-34H46" stroke="#5b6472" stroke-width="8"/><path d="M-34-78H34V-38H-34Z" fill="#7b8794"/><path d="M-34-66H-48M34-66H48" stroke="#5b6472" stroke-width="7" stroke-linecap="round"/>${when("d0", '<g stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" class="waves"><path d="M-18-90q10-12 0-24t0-24"/><path d="M8-90q10-12 0-24t0-24"/></g>')}${when("d1", '<path d="M-38-80H38C34-94-34-94-38-80Z" fill="#a9b4c0"/><circle cy="-94" r="6" fill="#2a2736"/>')}`)}
	<g transform="translate(666 176)"><rect x="-112" y="-150" width="224" height="300" rx="16" fill="#fffdf6" stroke="#8a94a0" stroke-width="6"/>${at(0, -112, text("Verbrauch", 36))}${[
		["l0", "l1"],
		["f0", "f1"],
		["t0", "t1"],
		["d0", "d1"],
	]
		.map(([on, off], i) => `<rect x="-74" y="${96 - i * 52}" width="148" height="42" rx="7" fill="#e8e2d2"/>${when(on, `<rect x="-74" y="${96 - i * 52}" width="148" height="42" rx="7" fill="${RED}"/>`)}${when(off, `<rect x="-74" y="${96 - i * 52}" width="148" height="42" rx="7" fill="#dcefdc"/>${at(0, 117 - i * 52, tick(GREEN, 0.8))}`)}`)
		.join("")}</g>`,
};

/* ---------- shopping and rubbish ---------- */
const w = placed("world", 0, 11, 1);
const nz = w.on(174, -39);
const home = w.on(11, 49);
export const apple: Picture = {
	label: "Weltkarte: der Weg eines Apfels mit dem Schiff von Neuseeland nach Bayern; daneben ein Hof in Bayern",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${w.put(land(CONTINENTS.map(([, , layer]) => shapes("world", "continents", (l) => l === layer)).join(""), "#d3e3b4", "#9fb07c", 0.8))}
	${when("2", `<path d="M${nz.join(" ")}C760 310 690 300 649 278 620 250 610 200 578 190 550 184 530 186 496 171L473 131C460 122 440 122 422 114 410 112 398 118 387 118 372 112 374 92 400 87 412 78 418 76 ${home.join(" ")}" fill="none" stroke="${RED}" stroke-width="8" stroke-dasharray="16 10" stroke-linecap="round"/>${at(612, 214, '<path d="M-56 0H60L42 28H-40Z" fill="#33668f"/><path d="M-40-22H-10V0H-40ZM-6-22H24V0H-6Z" fill="#c8553d"/><path d="M28-34H46V0H28Z" fill="#fffdf6"/>', 1.1)}${at(nz[0] - 12, nz[1] - 26, '<g transform="scale(.6)"><path d="M0-18C-14-32-42-24-40 6-38 32-16 46 0 38 16 46 38 32 40 6 42-24 14-32 0-18Z" fill="#c23a2b"/><path d="M0-18C0-30 4-38 10-44" stroke="#6b4a2a" stroke-width="6" fill="none"/></g>')}${label(240, 350, "mehr als 18 000 km", "#fffdf6", RED, 40)}${label(690, 372, "Neuseeland", "#fffdf6", INK, 35)}`)}
	${when("0 1 2", `<circle cx="${home[0]}" cy="${home[1]}" r="11" fill="${RED}" stroke="#fff" stroke-width="4"/>`)}
	${when("1", `<path d="M${home[0]} ${home[1]}L470 110M${home[0]} ${home[1]}L470 390" stroke="#fffdf6" stroke-width="6"/><clipPath id="farm"><rect x="470" y="96" width="318" height="294" rx="16"/></clipPath><g clip-path="url(#farm)"><rect x="470" y="96" width="318" height="294" fill="#cfe8f4"/><path d="M470 280C560 250 700 256 790 276V390H470Z" fill="#8cc073"/>${at(545, 330, tree("#4c873a", 0.95))}<g fill="${RED}"><circle cx="516" cy="196" r="9"/><circle cx="560" cy="180" r="9"/><circle cx="570" cy="218" r="9"/><circle cx="532" cy="224" r="9"/></g>${at(694, 356, '<circle cx="-46" cy="-14" r="22" fill="#33303c"/><circle cx="-46" cy="-14" r="9" fill="#e0a92e"/><circle cx="36" cy="-10" r="16" fill="#33303c"/><path d="M-70-34H-20V-74H-60ZM-20-34H54V-58H-20Z" fill="#2f7a4a"/><path d="M-54-68H-28V-44H-54Z" fill="#dff0f8"/>')}</g><rect x="470" y="96" width="318" height="294" rx="16" fill="none" stroke="#fffdf6" stroke-width="8"/>${label(240, 350, "nur wenige Kilometer", "#fffdf6", GREEN, 38)}`)}
	${when("0", label(250, 350, "Woher kommt der Apfel?", "#fffdf6", INK, 35))}`,
};
const bin = (colour: string, name: string): string =>
	`<path d="M-78-175H78L65 0H-65Z" fill="${colour}"/><path d="M-88-195H88V-172H-88Z" fill="${colour}"/><path d="M-88-195H88V-172H-88Z" fill="#000" opacity=".25"/>${at(0, -95, `<rect x="-72" y="-32" width="144" height="64" rx="10" fill="#fffdf6"/>${text(name, 36)}`)}`;
export const bins: Picture = {
	label: "Vier Behälter: Papier, Glas, Plastik und Bio",
	art: `<rect width="800" height="400" fill="#dbe9d2"/><path d="M0 330H800V400H0Z" fill="#b9b3a6"/>${(
		[
			["#2f6db5", "Papier"],
			["#5c8c4a", "Glas"],
			["#e0b52e", "Plastik"],
			["#8a5a38", "Bio"],
		] as const
	)
		.map(([colour, name], i) => at(110 + i * 193, 360, bin(colour, name)))
		.join("")}${at(110, 90, '<path d="M-34 24L-26-30 34-22 26 30Z" fill="#fffdf6" stroke="#a89c80" stroke-width="3"/><path d="M-16-14H18M-18 2H16" stroke="#a89c80" stroke-width="5"/>')}${at(303, 86, '<path d="M-16 38V-6L-8-22V-40H8V-22L16-6V38Z" fill="#7fc08a" stroke="#4c873a" stroke-width="3"/>')}${at(496, 92, '<path d="M-26-26H26L18 30H-18Z" fill="#fffdf6" stroke="#a89c80" stroke-width="3"/><path d="M-26-26H26" stroke="#c23a2b" stroke-width="8"/>')}${at(689, 92, '<path d="M-6-30C10-20 10 14-6 26M-6-30C-20-28-24-20-20-14M-6 26C-22 26-24 16-20 10" stroke="#c23a2b" stroke-width="9" fill="none" stroke-linecap="round"/>')}`,
};
/** A break without rubbish: box, bottle and cloth bag. */
export const lunch: Picture = {
	label: "Auf dem Pausentisch: links Folie, Tüte und Einwegflasche, rechts Brotdose, Trinkflasche und Stofftasche",
	art: `${indoor("#e6eef6", "#b98555")}<path d="M396 40V330" stroke="#fffdf6" stroke-width="8"/>${at(110, 310, '<path d="M-52 0L-40-60 44-64 56 0Z" fill="#dfe5ea" stroke="#9aa6b2" stroke-width="4"/><path d="M-30-50L-12-8M6-54L2-10M34-54L22-12" stroke="#9aa6b2" stroke-width="4"/>')}${at(236, 310, '<path d="M-22 0V-88L-10-108V-126H10V-108L22-88V0Z" fill="#bfe1f0" stroke="#6f9ab5" stroke-width="4"/><path d="M-22-70H22V-34H-22Z" fill="#c23a2b"/>')}${at(330, 310, '<path d="M-34 0L-28-86-18-78-8-88 4-78 14-88 24-78 32-86 36 0Z" fill="#e58f4a"/>')}
	${at(480, 310, '<rect x="-60" y="-52" width="120" height="52" rx="10" fill="#4d86b8"/><path d="M-66-52H66V-40H-66Z" fill="#33668f"/>')}${at(600, 310, '<rect x="-22" y="-110" width="44" height="110" rx="12" fill="#5fa85c"/><rect x="-14" y="-130" width="28" height="22" rx="5" fill="#2c7040"/>')}${at(712, 310, '<path d="M-46 0V-90H46V0Z" fill="#f1dcae"/><path d="M-26-88C-26-134 26-134 26-88" fill="none" stroke="#c9a566" stroke-width="8"/><path d="M0-30C-20-46-16-64 0-54 16-64 20-46 0-30Z" fill="#2c7d42"/>')}${at(200, 90, cross(RED, 1.8))}${at(600, 90, tick(GREEN, 1.8))}`,
};
