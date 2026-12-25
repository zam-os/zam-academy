// Lernbereiche 6 and 7: the school town then and now, shade that wanders,
// one region on four maps, and an invented plan for the library square.
import { figure, head, LOOKS, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { car } from "./place";
import { arrow, clock, house, sun, text, tree } from "./props";

/* ---------- 1 the town then and now ---------- */
const church = '<path d="M-34 0V-34H30V0Z" fill="#fff5e0"/><path d="M-40-32L-6-56H20L36-32Z" fill="#b5473a"/><path d="M-34 0V-70H-10V0Z" fill="#fff5e0"/><path d="M-40-68L-22-112-4-68Z" fill="#5f7078"/><circle cx="-22" cy="-52" r="6" fill="#33415c"/>';
const tower = '<path d="M-13 0V-44H13V0Z" fill="#b9ad98"/><path d="M-17-42L0-66 17-42Z" fill="#8a4a36"/>';
const stall = (colour: string): string => `<path d="M-20 0V-16H20V0Z" fill="#c98a55"/><path d="M-26-16L-20-34H20L26-16Z" fill="${colour}"/><path d="M-10-34L-13-16M10-34L13-16" stroke="#fff" stroke-width="5"/>`;
const hall = (w: number, colour: string): string => `<path d="M0 0V-34H${w}V0Z" fill="#cfd6de"/><path d="M-4-34H${w + 4}V-46H-4Z" fill="${colour}"/><path d="M12 0V-20H34V0ZM${w - 36} 0V-20H${w - 14}V0Z" fill="#7b8794"/>`;
const cart = '<path d="M-30-10H22L16-30H-34Z" fill="#a8764a"/><circle cx="-18" cy="-6" r="10" fill="none" stroke="#5c3a1e" stroke-width="5"/><circle cx="12" cy="-6" r="10" fill="none" stroke="#5c3a1e" stroke-width="5"/><g fill="#6aa65a"><circle cx="-20" cy="-34" r="8"/><circle cx="-6" cy="-36" r="8"/><circle cx="8" cy="-33" r="8"/></g>';
const roofs = ["#b5473a", "#8a5a2b", "#a8553f", "#7d5236"];
const old: [number, number][] = [[322, 168], [366, 142], [446, 146], [490, 176], [300, 226], [500, 236], [340, 270], [450, 280]];
const outside: [number, number][] = [[60, 122], [118, 112], [186, 124], [90, 172], [172, 176], [520, 356], [580, 350], [640, 362], [550, 306], [612, 304], [70, 330], [130, 342], [190, 330]];
export const town: Picture = {
	label: "Eine Stadt schräg von oben: früher ein ummauerter Kern mit Markt und Kirche zwischen Feldern, heute ringsum Wohnhäuser, ein Gewerbegebiet und Straßen",
	art: `<rect width="800" height="400" fill="#b9d58c"/>
	${when("z0", '<g opacity=".9"><path d="M20 60H200V150H20Z" fill="#e8c96a"/><path d="M20 78H200M20 96H200M20 114H200M20 132H200" stroke="#c9a23e" stroke-width="4"/><path d="M600 60H780V140H600Z" fill="#8fbf6a"/><path d="M600 78H780M600 96H780M600 114H780" stroke="#6b9a4a" stroke-width="4"/><path d="M40 290H190V370H40Z" fill="#c9a068"/><path d="M620 290H770V370H620Z" fill="#e8c96a"/><path d="M620 308H770M620 326H770M620 344H770" stroke="#c9a23e" stroke-width="4"/></g>')}
	<path d="M0 216H800" stroke="#d8c8a4" stroke-width="34"/>${when("z1", '<path d="M0 216H800" stroke="#6b6f78" stroke-width="34"/><path d="M0 216H800" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/><path d="M146 216V70M580 216V390" stroke="#8a8f96" stroke-width="20"/>')}
	<ellipse cx="400" cy="212" rx="138" ry="104" fill="#e6d8b8"/>${when("z0", '<ellipse cx="400" cy="212" rx="138" ry="104" fill="none" stroke="#a59880" stroke-width="13"/><path d="M262 198V234M538 198V234" stroke="#d8c8a4" stroke-width="16"/>')}${when("z1", '<path d="M279 162A138 104 0 0 1 400 108" fill="none" stroke="#a59880" stroke-width="13"/>')}
	<ellipse cx="400" cy="222" rx="58" ry="34" fill="#f3ead2"/>${old.map(([x, y], i) => at(x, y, house(["#f2dfc2", "#fff5e0"][i % 2], roofs[i % 4]), 0.62)).join("")}${at(404, 196, church, 0.8)}
	${when("z0", `${at(262, 204, tower)}${at(538, 204, tower)}${at(376, 240, stall("#c8553d"), 0.8)}${at(424, 246, stall("#2f7a4a"), 0.8)}`)}
	${when("z1", `${at(376, 240, stall("#c8553d"), 0.8)}${at(424, 246, stall("#2f7a4a"), 0.8)}${outside.map(([x, y], i) => at(x, y, house(["#fff5e0", "#dfe8ee", "#f6ead2"][i % 3], ["#8a94a0", "#b5473a", "#6b7480"][i % 3]), 0.7)).join("")}${at(584, 152, hall(90, "#2f6db5"), 1.1)}${at(700, 184, hall(66, "#d9822e"), 1.1)}${at(676, 118, hall(70, "#3f8f6b"))}`)}
	${when("u0", `${arrow(170, 180, 246, 180, RED, 10)}${arrow(630, 252, 554, 252, RED, 10)}`)}${when("u1", `<rect width="800" height="400" fill="#d9622e" opacity=".2"/>${arrow(246, 180, 170, 180, RED, 10)}${arrow(554, 252, 630, 252, RED, 10)}`)}
	${when("z0+u0", `${at(120, 220, cart)}${at(700, 222, `<g transform="scale(-1 1)">${cart}</g>`)}`)}${when("z0+u1", `${at(110, 220, cart)}${at(700, 222, `<g transform="scale(-1 1)">${cart}</g>`)}`)}
	${when("z1+u0 z1+u1", `${at(60, 210, car("#c8443a", 0.55))}${at(170, 236, car("#3f7fc0", 0.55))}${at(640, 208, car("#e0a92e", 0.55))}${at(740, 236, car("#5f8f6b", 0.55))}`)}
	${when("z0", label(120, 36, "früher", "#ffe08a", INK, 40))}${when("z1", label(120, 36, "heute", "#ffe08a", INK, 40))}${when("u0", label(690, 36, "morgens", "#fffdf6", BLUE, 38))}${when("u1", label(690, 36, "abends", "#fffdf6", "#a8420f", 38))}
	${when("namen", `${label(400, 340, "alter Kern", "#fffdf6", BROWN, 36)}${label(110, 272, "Wohnen", "#fffdf6", BLUE, 36)}${label(694, 262, "Gewerbe", "#fffdf6", INK, 36)}`)}`,
};

/* ---------- 2 shade on the way to the library ---------- */
export const BENCHES: [name: string, x: number, y: number][] = [["A", 158, 176], ["B", 404, 104], ["C", 656, 176]];
const TREES: [number, number][] = [[250, 186], [404, 196], [560, 186]];
const HOURS = [9, 13, 17];
/** Where the shadow falls, measured from the trunk: west, north, east. */
const CAST: [number, number, number, number][] = [[-80, -8, 74, 34], [0, -72, 42, 46], [80, -8, 74, 34]];
/** The benches in the shade at one of the three times of day. */
export const shaded = (hour: number): string[] => {
	const [dx, dy, rx, ry] = CAST[hour];
	return BENCHES.filter(([, x, y]) => TREES.some(([tx, ty]) => ((x - tx - dx) / rx) ** 2 + ((y - ty - dy) / ry) ** 2 < 1)).map(([name]) => name);
};
const bench = '<rect x="-34" y="-13" width="68" height="26" rx="5" fill="#c98a4a" stroke="#7d4f22" stroke-width="4"/><path d="M-30-2H30M-30 6H30" stroke="#7d4f22" stroke-width="3"/>';
export const shade: Picture = {
	label: "Ein Weg von der Schule zur Bücherei von oben: drei Bäume, drei Bänke A, B und C; die Schatten wandern mit der Uhrzeit",
	art: `<rect width="800" height="400" fill="#e9e2cf"/><path d="M0 300H800V366H0Z" fill="#f6f1e2"/><path d="M0 300H800M0 366H800" stroke="#cfc4a6" stroke-width="4"/><path d="M86 333H716" stroke="${RED}" stroke-width="7" stroke-dasharray="18 12"/><rect x="-20" y="262" width="106" height="112" fill="#b5473a"/><path d="M-20 318H86" stroke="#8f3428" stroke-width="5"/><rect x="716" y="262" width="106" height="112" fill="#4a6f9a"/><path d="M716 318H820" stroke="#365678" stroke-width="5"/>
	${BENCHES.map(([, x, y]) => at(x, y, bench)).join("")}${HOURS.map((_, i) => when(`${i}`, TREES.map(([x, y]) => `<ellipse cx="${x + CAST[i][0]}" cy="${y + CAST[i][1]}" rx="${CAST[i][2]}" ry="${CAST[i][3]}" fill="#1f2a44" opacity=".42"/>`).join(""))).join("")}
	${TREES.map(([x, y]) => at(x, y, '<circle r="44" fill="#5f9f4a"/><circle cx="-14" cy="-12" r="22" fill="#79b765"/><circle cx="16" cy="12" r="18" fill="#4c873a"/><circle r="7" fill="#6b4a2a"/>')).join("")}
	${BENCHES.map(([name, x, y]) => at(x, y + (name === "B" ? 0 : 46), `<circle ${name === "B" ? 'cx="62"' : ""} r="21" fill="#fffdf6" stroke="${INK}" stroke-width="4"/>${at(name === "B" ? 62 : 0, 0, text(name, 35))}`)).join("")}
	${HOURS.map((hour, i) => when(`${i}`, `${at(56, 60, clock(hour % 12, 0, 40))}${label([640, 640, 400][i], [44, 44, 44][i], `${hour} Uhr: Bank ${shaded(i).join(", ")}`, "#ffe08a", INK, 38)}`)).join("")}
	${at(740, 130, `<path d="M0-40L16 10 0-2-16 10Z" fill="${RED}"/>${at(0, 32, text("N", 38))}`)}${label(130, 388, "Schule", "#fffdf6", INK, 35)}${label(660, 388, "Bücherei", "#fffdf6", INK, 35)}`,
};
export const sheet: Picture = {
	label: "Ein Klemmbrett mit einem Beobachtungsbogen: Frage, Uhrzeit und eine Liste der drei Bänke mit Häkchen bei Schatten",
	art: `<rect width="800" height="400" fill="#b98555"/><path d="M0 90H800M0 220H800M0 340H800" stroke="#a5713f" stroke-width="4"/><rect x="130" y="14" width="540" height="392" rx="16" fill="#7d5230"/><rect x="152" y="40" width="496" height="366" fill="#fffdf6"/><rect x="330" y="4" width="140" height="44" rx="10" fill="#8a94a0"/>${at(400, 80, text("Wo ist Schatten?", 40))}${at(400, 130, text("Montag, 9 Uhr, sonnig", 35, BLUE))}<path d="M170 158H630M170 218H630M170 278H630M170 338H630" stroke="#c9bca2" stroke-width="4"/>${["Bank A", "Bank B", "Bank C"].map((name, i) => `${at(270, 190 + i * 60, text(name, 38))}${at(500, 190 + i * 60, text(["Schatten", "Sonne", "Sonne"][i], 36, i ? "#a8420f" : GREEN))}`).join("")}${at(690, 330, '<path d="M-9 60V-90H9V60L0 82Z" fill="#e0a92e" stroke="#8a5200" stroke-width="3"/><path d="M-9-90H9V-106H-9Z" fill="#d9647a"/>', 1, 18)}`,
};

/* ---------- 3 four maps of one region ---------- */
const frame = (colour: string, inside: string): string => `<rect width="800" height="400" fill="${colour}"/>${inside}`;
const blocks = (fill: string): string =>
	[[40, 40, 90, 60], [160, 40, 100, 60], [40, 130, 90, 80], [290, 40, 80, 60], [40, 250, 90, 100], [160, 250, 100, 100], [290, 250, 90, 100], [410, 40, 90, 60], [410, 250, 90, 100], [530, 40, 80, 150], [530, 250, 110, 100]]
		.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`)
		.join("");
const bike = `<g fill="none" stroke="#fff" stroke-width="4.500"><circle cx="-13" cy="6" r="9"/><circle cx="13" cy="6" r="9"/><path d="M-13 6L-5-8H8L0 6H-13M8-8L13 6M5-14H12"/></g>`;
const stop = (x: number, y: number, colour: string): string => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${colour}" stroke-width="7"/>`;
export const region: Picture = {
	label: "Dieselbe Gegend auf vier Karten: Stadtplan mit Straßen, Wanderkarte mit Höhenlinien, Liniennetz mit Haltestellen und Radkarte mit grünen Wegen",
	art: `${when("0", frame("#b9d58c", `${sun(80, 60, 28)}${[[120, 250], [190, 230], [260, 262], [160, 310], [250, 330]].map(([x, y], i) => at(x, y, house(["#f2dfc2", "#fff5e0"][i % 2], roofs[i % 4]))).join("")}<path d="M430 330C500 180 560 110 620 110S740 190 800 330Z" fill="#6f9a5a"/>${[500, 566, 640, 716].map((x, i) => at(x, [272, 222, 210, 258][i], tree("#3f7a48", 0.6))).join("")}${label(400, 366, "Welche Karte hilft?", "#fffdf6", INK, 40)}`))}
	${when("1", frame("#fffdf6", `${blocks("#efe2c4")}<rect x="160" y="130" width="100" height="80" fill="#4a6f9a"/><rect x="290" y="130" width="80" height="80" fill="#efe2c4"/><rect x="410" y="130" width="90" height="80" fill="#b5473a"/><rect x="640" y="40" width="130" height="310" rx="14" fill="#a8d08c"/>${label(210, 170, "Bücherei", "#fffdf6", BLUE, 35)}${label(455, 170, "Schule", "#fffdf6", RED, 35)}${label(705, 200, "Park", "#fffdf6", GREEN, 36)}`))}
	${when("2", frame("#dfeac0", `${[200, 160, 120, 80, 42].map((r) => `<ellipse cx="500" cy="190" rx="${r * 1.35}" ry="${r * 0.86}" fill="#8fb35c" fill-opacity=".18" stroke="#a87838" stroke-width="4"/>`).join("")}<path d="M60 330C160 340 200 260 300 270S400 210 440 220 490 196 500 184" stroke="${RED}" stroke-width="9" stroke-dasharray="20 12" fill="none"/><path d="M0 60C80 120 60 220 120 280S120 380 160 400" stroke="#5aa9d6" stroke-width="13" fill="none"/>${at(500, 184, '<path d="M-20 12L0-24 20 12Z" fill="#2a2430"/>')}${label(610, 150, "640 m", "#fffdf6", INK, 38)}${label(250, 200, "Wanderweg", "#fffdf6", RED, 36)}${at(76, 326, '<rect x="-18" y="-18" width="36" height="36" rx="6" fill="#2f5fa8"/>' + text("P", 35, "#fff"))}`))}
	${when("3", frame("#fffdf6", `<path d="M60 110H330L470 250H740" stroke="${RED}" stroke-width="15" fill="none" stroke-linejoin="round"/><path d="M130 340V250L330 110H700" stroke="${BLUE}" stroke-width="15" fill="none" stroke-linejoin="round"/>${stop(110, 110, RED)}${stop(220, 110, RED)}${stop(470, 250, RED)}${stop(600, 250, RED)}${stop(716, 250, RED)}${stop(130, 320, BLUE)}${stop(210, 194, BLUE)}${stop(470, 110, BLUE)}${stop(620, 110, BLUE)}<circle cx="330" cy="110" r="20" fill="#fff" stroke="${INK}" stroke-width="8"/>${label(330, 48, "Markt: umsteigen", "#fffdf6", INK, 36)}${label(620, 168, "Bücherei", "#fffdf6", BLUE, 36)}${label(690, 312, "Waldrand", "#fffdf6", RED, 36)}${at(60, 72, '<rect x="-26" y="-24" width="52" height="40" rx="8" fill="#b8332a"/>' + at(0, -4, text("1", 36, "#fff")))}${at(192, 344, '<rect x="-26" y="-24" width="52" height="40" rx="8" fill="#2f5fa8"/>' + at(0, -4, text("2", 36, "#fff")))}`))}
	${when("4", frame("#f3f0e0", `${blocks("#e6e0cc")}<rect x="640" y="40" width="130" height="310" rx="14" fill="#cfe3b8"/><path d="M0 114H140V230H392L512 230V370H800" stroke="${GREEN}" stroke-width="15" fill="none" stroke-linejoin="round"/><path d="M512 230V20" stroke="${GREEN}" stroke-width="15" fill="none" stroke-dasharray="22 12"/>${[[80, 114], [270, 230], [512, 310], [700, 370]].map(([x, y]) => at(x, y, `<rect x="-30" y="-24" width="60" height="46" rx="10" fill="${GREEN}"/>${bike}`)).join("")}${label(300, 160, "eigener Radweg", "#fffdf6", GREEN, 36)}`))}
	${[["Stadtplan", BLUE], ["Wanderkarte", BROWN], ["Liniennetz", RED], ["Radkarte", GREEN]].map(([name], i) => when(`${i + 1}`, label([160, 660, 400, 160][i], 366, name, "#ffe08a", INK, 38))).join("")}`,
};
/** Someone sitting: the seat is 44 units above the ground. */
const sitting = (who: Who): string => {
	const look = LOOKS[who];
	return `<path d="M0-48H30V-8" fill="none" stroke="${look.legs}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M26-4h15" stroke="${look.shoes}" stroke-width="11" stroke-linecap="round"/><path d="M-22-44C-26-92-18-106 0-106S24-92 22-44Z" fill="${look.top}"/><path d="M-4-90Q18-74 26-58" fill="none" stroke="${look.trim}" stroke-width="13" stroke-linecap="round"/>${at(0, -134, head(who))}`;
};
const chair = `<circle cx="-8" cy="-28" r="28" fill="none" stroke="#33303c" stroke-width="7"/><circle cx="36" cy="-10" r="10" fill="none" stroke="#33303c" stroke-width="6"/><path d="M-28-88V-42H20L36-12M-40-88H-28" fill="none" stroke="#5b6472" stroke-width="7" stroke-linejoin="round"/>`;
const wheels = (who: Who): string => `${sitting(who)}${chair}`;
const seat = '<path d="M-62-46H62V-36H-62Z" fill="#a8693c"/><path d="M-62-84H62V-72H-62ZM-62-66H62V-56H-62Z" fill="#c98a4a"/><path d="M-48-36V0M48-36V0" stroke="#5b6472" stroke-width="8"/>';
export const corner: Picture = {
	label: "Vor der Bücherei: ein Baum mit Schatten, ein Gehweg, ein Eingang mit Stufen oder Rampe; eine Bank steht auf dem Gehweg, in der Sonne oder im Schatten",
	art: `<rect width="800" height="400" fill="#cfe8f4"/>${sun(420, 56, 30)}<path d="M0 270H800V400H0Z" fill="#a9cf7a"/><path d="M0 332H800V400H0Z" fill="#d9d2c0"/><path d="M0 332H800" stroke="#b5ab94" stroke-width="5"/><ellipse cx="150" cy="310" rx="150" ry="24" fill="#4f7f3a" opacity=".55"/>${at(80, 312, tree("#5f9f4a", 2.1))}
	<path d="M560 292V70H800V292Z" fill="#dfe6ee"/><path d="M548 70H800V52H548Z" fill="#4a6f9a"/>${at(690, 98, text("Bücherei", 40, BLUE))}<rect x="650" y="150" width="76" height="110" fill="#33668f"/><rect x="580" y="150" width="50" height="56" fill="#9cc9e0"/><circle cx="714" cy="208" r="5" fill="#ffe08a"/><path d="M560 260H800V332H560Z" fill="#c2bba8"/>
	${when("z0", '<path d="M560 260H636V284H610V308H584V332H560Z" fill="#a9cf7a"/><path d="M584 332V308H610V284H636V260" fill="none" stroke="#8f8874" stroke-width="6"/>')}${when("z1", '<path d="M560 260H640L430 332H560Z" fill="#a9cf7a"/><path d="M640 260L420 332H640Z" fill="#c2bba8"/><path d="M640 260L420 332" stroke="#8f8874" stroke-width="6"/><path d="M632 214L430 280M632 214V262M530 248V298M430 280V330" stroke="#5b6472" stroke-width="6" fill="none"/>')}
	${when("b0", `${at(330, 384, seat)}${at(320, 384, sitting("oma"), 0.92)}`)}${when("b1", `${at(420, 326, seat)}${at(410, 326, sitting("oma"), 0.92)}`)}${when("b2", `${at(170, 322, seat)}${at(160, 322, sitting("oma"), 0.92)}`)}
	${when("b0+z0 b0+z1", at(120, 390, wheels("luis"), 0.95))}${when("b1+z0 b2+z0", at(500, 390, wheels("luis"), 0.95))}${when("b1+z1 b2+z1", at(676, 262, wheels("luis"), 0.72))}
	${when("b0", label(150, 40, "Gehweg versperrt", "#fffdf6", RED, 36))}${when("b1", label(150, 40, "Bank in der Sonne", "#fffdf6", BROWN, 36))}${when("b2", label(150, 40, "Bank im Schatten", "#fffdf6", GREEN, 36))}`,
};

/* ---------- 4 an invented plan for the library square ---------- */
/** The way on foot in metres, today and as planned; drawn to the same scale. */
export const WAY = [140, 100];
export const ROUTES = ["M154 128H166V332H612V286H632", "M152 110L176 110 604 292 632 284"];
const parked = [[250, 140], [330, 140], [410, 140], [490, 140], [250, 270], [330, 270], [410, 270], [490, 270]];
export const square: Picture = {
	label: "Der Platz vor der Bücherei von oben: heute voller parkender Autos mit einem Weg außen herum, geplant mit Bäumen, Bänken und einem Weg quer hindurch",
	art: `<rect width="800" height="400" fill="#e9e2cf"/><path d="M0 0H800V44H0ZM0 356H800V400H0Z" fill="#b9d58c"/><rect x="0" y="52" width="130" height="150" fill="#b5473a"/><rect x="670" y="200" width="130" height="150" fill="#4a6f9a"/>${label(76, 128, "Schule", "#fffdf6", RED, 35)}${label(716, 276, "Bücherei", "#fffdf6", BLUE, 35)}
	${when("z0", `<rect x="190" y="90" width="400" height="220" fill="#6b6f78"/><path d="${[210, 290, 370, 450, 530].map((x) => `M${x} 96V166M${x} 234V304`).join("")}" stroke="#fff" stroke-width="5"/>${parked.map(([x, y], i) => at(x, y + 8, car(["#c8443a", "#3f7fc0", "#e0a92e", "#5f8f6b"][i % 4], 0.5))).join("")}`)}
	${when("z1", `<rect x="190" y="90" width="400" height="220" rx="18" fill="#a9cf7a"/><path d="M190 116L590 284" stroke="#f3ead2" stroke-width="42"/>${[[300, 118], [400, 130], [500, 150], [260, 240], [360, 276], [460, 284]].map(([x, y]) => at(x, y, '<circle r="30" fill="#5f9f4a"/><circle cx="-9" cy="-8" r="15" fill="#79b765"/>')).join("")}${at(300, 206, bench, 0.8)}${at(480, 214, bench, 0.8)}`)}
	${when("z0+w1", `<path d="${ROUTES[0]}" fill="none" stroke="${RED}" stroke-width="10" stroke-dasharray="20 12" stroke-linejoin="round"/>${label(390, 200, `Fußweg: ${WAY[0]} m`, "#fffdf6", RED, 42)}`)}${when("z1+w1", `<path d="${ROUTES[1]}" fill="none" stroke="${RED}" stroke-width="10" stroke-dasharray="20 12" stroke-linejoin="round"/>${label(390, 200, `Fußweg: ${WAY[1]} m`, "#fffdf6", RED, 42)}`)}
	${when("z0", label(400, 36, "heute", "#ffe08a", INK, 38))}${when("z1", label(400, 36, "geplant", "#ffe08a", INK, 38))}${label(400, 372, "erfundenes Beispiel", "#fffdf6", INK, 35)}`,
};

/* ---------- 5 following a report back ---------- */
const screen = (x: number, name: string, colour: string): string =>
	at(x, 0, `<rect x="-160" y="26" width="320" height="210" rx="14" fill="#33303c"/><rect x="-148" y="38" width="296" height="186" fill="#fffdf6"/><rect x="-148" y="38" width="296" height="48" fill="${colour}"/>${at(0, 62, text(name, 36, "#fff"))}${at(0, 114, text("Neuer Platz", 38))}<path d="M-120 152H120M-120 172H110M-120 192H60" stroke="#a89c80" stroke-width="8" stroke-linecap="round"/><path d="M-60 236H60L76 256H-76Z" fill="#8a94a0"/>`);
export const trail: Picture = {
	label: "Zwei Bildschirme mit fast gleichen Meldungen; darunter kommt nach und nach die gemeinsame Quelle zum Vorschein, eine Pressemitteilung der Gemeinde",
	art: `<rect width="800" height="400" fill="#e6eef6"/>${screen(200, "Seite A", BLUE)}${screen(600, "Seite B", "#7446a8")}
	${when("1 2", `<rect x="72" y="142" width="256" height="60" rx="8" fill="none" stroke="${RED}" stroke-width="7"/><rect x="472" y="142" width="256" height="60" rx="8" fill="none" stroke="${RED}" stroke-width="7"/><path d="M328 172H472" stroke="${RED}" stroke-width="7" stroke-dasharray="14 10"/>`)}
	${when("0", label(400, 330, "Zwei Seiten, zwei Belege?", "#fffdf6", INK, 40))}${when("1", label(400, 330, "Gleicher Wortlaut!", "#fffdf6", RED, 42))}
	${when("2", `${arrow(320, 322, 230, 262, INK, 9)}${arrow(480, 322, 570, 262, INK, 9)}<path d="M206 300H594V390H206Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="5"/>${at(400, 326, text("Pressemitteilung", 40))}${at(400, 368, text("der Gemeinde", 35, BLUE))}`)}`,
};
export const twoSources: Picture = {
	label: "Links ein Gemeindeplan mit eingezeichneten Bäumen und Weg, rechts eine Zeitung mit zwei Stimmen von Anwohnern",
	art: `<rect width="800" height="400" fill="#b98555"/><rect x="24" y="24" width="352" height="352" fill="#fffdf6"/><rect x="60" y="100" width="280" height="190" rx="10" fill="#dcebc4" stroke="${INK}" stroke-width="4"/><path d="M60 122L340 268" stroke="#f3ead2" stroke-width="30"/><path d="M60 122L340 268" stroke="${RED}" stroke-width="5" stroke-dasharray="14 9"/>${[[150, 130], [230, 140], [300, 180], [110, 220], [190, 256]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="${GREEN}" stroke-width="6"/>`).join("")}${at(200, 62, text("Gemeindeplan", 40))}${at(200, 340, text("Entwurf, 4. Mai", 36, BLUE))}
	<rect x="424" y="24" width="352" height="352" fill="#f7f3e8"/>${at(600, 60, text("Tagesblatt", 42))}<path d="M446 92H754M446 100H754" stroke="${INK}" stroke-width="3"/>${at(474, 356, figure("oma"), 0.72)}${at(726, 356, figure("mayor"), 0.72)}<rect x="506" y="124" width="190" height="56" rx="14" fill="#fffdf6" stroke="${GREEN}" stroke-width="5"/>${at(601, 152, text("„Schön!“", 38, GREEN))}<rect x="506" y="206" width="190" height="56" rx="14" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>${at(601, 234, text("„Zu teuer!“", 36, RED))}<path d="M530 300H670M530 322H650M530 344H664" stroke="#b5ab94" stroke-width="8" stroke-linecap="round"/>`,
};

/* ---------- 6 weighing ---------- */
const block = (words: string, colour: string, n: number): string =>
	Array.from({ length: n }, (_, i) => `<rect x="-66" y="${-46 - i * 46}" width="132" height="42" rx="7" fill="${colour}" stroke="#fffdf6" stroke-width="4"/>${at(0, -25 - i * 46, text(words, 35, "#fff"))}`).join("");
export const balance: Picture = {
	label: "Eine Waage: links liegen Gewichte für kurze Wege, rechts für Parkplätze; je nach Wichtigkeit kippt sie für oder gegen den Umbau",
	art: `<rect width="800" height="400" fill="#f3e7d2"/><path d="M0 346H800V400H0Z" fill="#c9a77c"/><path d="M340 352H460L440 330H360Z" fill="#8a5a2b"/><path d="M392 340V80H408V340Z" fill="#a8703a"/>
	${[0, 1, 2].flatMap((w) => [0, 1, 2].map((p) => {
		const tilt = (p - w) * 6;
		const drop = Math.round(Math.sin((tilt * Math.PI) / 180) * 230);
		const pan = (x: number, y: number, inside: string): string => at(x, y, `<path d="M0 0L-84 130M0 0L84 130" stroke="#8a94a0" stroke-width="4"/>${at(0, 130, inside)}<path d="M-96 130H96C80 162-80 162-96 130Z" fill="#e0a92e" stroke="#8a5200" stroke-width="4"/>`);
		return when(`w${w}+p${p}`, `<g transform="rotate(${tilt} 400 92)"><rect x="166" y="84" width="468" height="16" rx="8" fill="#8a5a2b"/></g>${pan(172, 92 - drop, block("Wege", BLUE, w))}${pan(628, 92 + drop, block("Autos", RED, p))}`);
	})).join("")}<circle cx="400" cy="92" r="17" fill="#e0a92e" stroke="#8a5200" stroke-width="5"/>
	${when("w1+p0 w2+p0 w2+p1", label(400, 368, "für den Umbau", "#fffdf6", GREEN, 40))}${when("w0+p1 w0+p2 w1+p2", label(400, 368, "gegen den Umbau", "#fffdf6", RED, 40))}${when("w0+p0 w1+p1 w2+p2", label(400, 368, "unentschieden", "#fffdf6", INK, 40))}`,
};
