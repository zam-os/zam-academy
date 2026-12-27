// Rome: from the hut village to the empire, its city, its families, its border in
// Bavaria, and two religions in the empire.
import { figure, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, placed, shapes, stream, upperRhine } from "./maps";
import { at, move, type Picture, since, when } from "./picture";
import { cloud, indoor, night, outdoor, sun, table, text, tree } from "./props";
import { person } from "./research";
import { aqueduct, coin, curule, fire, fish, lararium, many, menorah, posts, roundHouse, scroll, watchtower, wolf, wreath } from "./things";

/* ---------- the map of the empire ---------- */
const rm = placed("rome", 78, -60, 0.95);
export const onRome = (lon: number, lat: number): [number, number] => rm.on(lon, lat);
const ground = shapes("rome", "countries");
const SEA = "#bfe0f0";
const base = (soil = "#efe4c8"): string => `<rect width="800" height="400" fill="${SEA}"/>${rm.put(land(ground, soil, soil, 0.8))}`;
/** Rough outlines of earlier times, drawn by hand; only for orientation. */
const OUTLINES: Record<string, [number, number][][]> = {
	"270": [[[10, 44.3], [12.4, 44.6], [13.6, 43.8], [16.5, 42], [19, 40.3], [18.6, 39.5], [17, 38.8], [16.4, 37.6], [15.7, 37.8], [15.5, 38.4], [13, 40], [10, 42.3]]],
	"146": [
		[[7.5, 43.8], [7, 45.6], [10, 46.3], [13.8, 46], [13.6, 43.8], [16.5, 42], [19, 40.3], [18.6, 39.5], [17, 38.8], [16.4, 37.6], [15.6, 36.4], [12, 36.4], [8, 38.5], [8, 43]],
		[[-7.5, 37], [-5, 35.9], [-1.5, 36.5], [0.5, 38.5], [3.4, 41.8], [3.2, 42.6], [0.5, 42.5], [-2, 41.5], [-4.5, 39.5], [-7.5, 39]],
		[[8.7, 37.4], [11.3, 37.3], [11.2, 36], [10.6, 34.6], [9, 35.5]],
		[[19.3, 42], [22, 42], [24.3, 41.6], [24, 40], [24.3, 38], [23.5, 36.3], [21, 36.5], [19.3, 39.8]],
	],
	"14": [[[-11, 43.9], [-5, 48.9], [1.6, 51], [3.6, 52.5], [7.5, 52], [8.5, 50], [8.3, 48.2], [9.8, 48.4], [13.6, 48.7], [17, 48.3], [19, 47.6], [19.2, 45], [22.7, 44.7], [26, 43.9], [29.7, 45.3], [30, 42], [36, 42.3], [38, 39.5], [38.6, 37], [36.4, 34], [35.6, 31.5], [34.2, 31], [34, 29], [32, 20], [24, 28], [11, 30], [8.5, 33], [8.2, 37.5], [-3, 36.3], [-6, 35.9], [-11, 36.5]]],
};
const RULED = "#d9633a";
const whole = (colour = RULED): string =>
	`<g clip-path="url(#ro-land)">${rm.put(`<path d="${shapes("rome", "empire")}" fill="${colour}"/>`)}</g>`;
const defs = `<defs><clipPath id="ro-land"><path d="${ground}" transform="translate(78 -60) scale(0.95)"/></clipPath>${Object.entries(OUTLINES).map(([id, parts]) => `<clipPath id="ro-${id}">${parts.map((p) => `<path d="M${p.map(([lon, lat]) => rm.on(lon, lat).join(" ")).join("L")}Z"/>`).join("")}</clipPath>`).join("")}</defs>`;
const part = (id: string): string => `<g clip-path="url(#ro-${id})">${rm.put(land(ground, RULED, RULED, 1))}</g>`;
const spotAt = (lon: number, lat: number, colour = INK, r = 9): string => at(...rm.on(lon, lat), `<circle r="${r}" fill="${colour}" stroke="#fff" stroke-width="3.500"/>`);
const pin = (lon: number, lat: number, x: number, y: number, name: string, colour = INK, size = 36): string =>
	`<path d="M${x} ${y}L${rm.on(lon, lat).join(" ")}" stroke="${INK}" stroke-width="3"/>${spotAt(lon, lat, RED)}${label(x, y, name, "#fffdf6", colour, size)}`;
const STAGES: [string, string][] = [["753", "753 v. Chr."], ["270", "270 v. Chr."], ["146", "146 v. Chr."], ["14", "14 n. Chr."], ["117", "117 n. Chr."]];
/** Looks 0 to 4: the realm grows; `raender`: its outer lands named. */
export const realm: Picture = {
	label: "Karte rund um das Mittelmeer: Erst gehört nur die Stadt Rom zu Rom, dann Italien, dann immer mehr Länder rund um das Meer",
	art: `${defs}${base()}${when("1", part("270"))}${when("2", part("146"))}${when("3", part("14"))}${when("4 raender", whole())}
	${spotAt(12.5, 41.9)}${label(...((([x, y]) => [x - 56, y + 4]) (rm.on(12.5, 41.9)) as [number, number]), "Rom", "#fffdf6", RED, 36)}
	${STAGES.map(([, name], i) => when(String(i), label(150, 366, name, "#fffdf6", RED, 42))).join("")}${when("2", pin(10.3, 36.85, 420, 366, "Karthago"))}
	${when("raender", `${label(690, 60, "Dakien", "#fffdf6", INK, 35)}<path d="M640 74L${rm.on(24.5, 46).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(100, 60, "Britannien", "#fffdf6", INK, 35)}<path d="M190 60L${rm.on(-1.5, 52.8).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(660, 366, "Mesopotamien", "#fffdf6", INK, 35)}<path d="M690 346L${rm.on(43.5, 34.5).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(330, 366, "Mittelmeer", "#fffdf6", BLUE, 35)}`)}`,
};
/** The legend: twins, a river and a wolf; huts on the hill are real. */
export const legend: Picture = {
	label: "Am Ufer eines Flusses säugt eine Wölfin zwei kleine Kinder, hinter ihr stehen Hütten auf einem Hügel",
	art: `${outdoor("#f5d9a8", "#f7ecd0", "#b9c47e", "#9fb566")}${sun(90, 66, 32)}<path d="M330 250C440 170 640 150 800 196V320H330Z" fill="#a9b86a"/>${[[520, 214, 0.62], [640, 200, 0.72], [740, 222, 0.6]].map(([x, y, s]) => at(x, y, roundHouse, s)).join("")}<path d="M0 330C160 300 260 330 420 372S700 392 800 380V400H0Z" fill="#6fb0d8"/><path d="M40 372q24-12 48 0t48 0 48 0" stroke="#e3f1f8" stroke-width="5" fill="none"/>${at(70, 330, '<path d="M-44-20H44L34 14H-34Z" fill="#c99a5e" stroke="#8a5a2b" stroke-width="4"/><path d="M-40-8H40M-36 4H36" stroke="#8a5a2b" stroke-width="3"/>')}${at(300, 322, wolf, 1.75)}
	${when("sage", label(300, 60, "Sage", "#fffdf6", RED, 46))}${when("fund", `${label(630, 60, "Hütten: echte Funde", "#fffdf6", GREEN, 35)}`)}`,
};

/* ---------- the Republic ---------- */
const group = (id: number, art: string): string =>
	`${when(`0 ${id}`, art)}${when([1, 2, 3, 4, 5].filter((i) => i !== id).join(" "), `<g opacity=".24">${art}</g>`)}`;
export const republic: Picture = {
	label: "Rom in der Republik: zwei Konsuln auf Amtsstühlen, Senatoren auf Bänken, eine Menge Bürger, ein Mann mit erhobener Hand und ein einzelner Befehlshaber mit Sanduhr",
	art: `<rect width="800" height="400" fill="#f1e6cc"/><path d="M0 0H800V34H0Z" fill="#d8c8a4"/>${many(7, (i) => `<path d="M${40 + i * 120} 34V230" stroke="#e2d4b2" stroke-width="30"/>`)}<path d="M0 230H800V400H0Z" fill="#d6c394"/><path d="M340 230H800V246H340Z" fill="#c4ae7a"/>
	${group(1, `${at(120, 214, curule, 0.9)}${at(226, 214, curule, 0.9)}${person("consul", 120, 224, 0.96, { seated: true, right: [40, -96, 44, -72] })}${person("consul", 226, 224, 0.96, { seated: true, left: [-40, -96, -44, -72] })}`)}
	${group(2, `<path d="M390 214H780V236H390ZM390 150H780V166H390Z" fill="#b9a06a"/>${many(5, (i) => person("senator", 428 + i * 78, 160, 0.72, { seated: true }))}${many(4, (i) => person(i % 2 ? "senator" : "consul", 466 + i * 78, 232, 0.76, { seated: true }))}`)}
	${group(3, many(6, (i) => person((["plebeian", "father", "plebeian", "senator", "plebeian", "father"] as const)[i], 50 + i * 66, i % 2 ? 372 : 392, 0.74, i % 2 ? { right: [48, -130, 36, -168] } : {})))}
	${group(4, `${person("plebeian", 520, 392, 0.96, { mood: "angry", right: [50, -118, 58, -152], left: [-40, -92, -30, -70] })}${at(616, 270, text("Veto!", 42, RED))}`)}
	${group(5, `${person("governor", 724, 392, 0.94, { left: [-44, -100, -50, -84] })}${at(660, 344, '<path d="M-22-36H22M-22 36H22" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/><path d="M-16-32C-16-10-3-6-3 0S-16 10-16 32H16C16 10 3 6 3 0S16-10 16-32Z" fill="#dff0f8" stroke="#8a94a0" stroke-width="3"/><path d="M-9-18H9C6-8 2-6 0-2-2-6-6-8-9-18ZM-13 30C-8 16 8 16 13 30Z" fill="#e0a92e"/>')}`)}
	${(["zwei Konsuln", "Senat", "Volksversammlung", "Volkstribun", "Diktator"] as const).map((name, i) => when(String(i + 1), label([200, 316, 230, 520, 650][i], [280, 96, 180, 180, 180][i], name, "#fffdf6", [BLUE, BROWN, GREEN, RED, INK][i], 38))).join("")}`,
};

/* ---------- Caesar and Augustus ---------- */
const eagle = `<path d="M0 0V-176" stroke="#7a5236" stroke-width="6"/><path d="M-26-196C-14-206-6-200 0-190 6-200 14-206 26-196 18-184 8-178 0-176-8-178-18-184-26-196Z" fill="#e0a92e"/><path d="M-18-168H18V-144H-18Z" fill="${RED}"/>`;
const hall = `<rect width="800" height="400" fill="#efe2c6"/>${many(6, (i) => `<path d="M${66 + i * 134} 0V280" stroke="#dccba2" stroke-width="42"/>`)}<path d="M0 280H800V400H0Z" fill="#cdb884"/>`;
const goldSeat = '<path d="M-50 0V-160C-50-184 50-184 50-160V0Z" fill="#e0a92e"/><path d="M-36-12V-146C-36-162 36-162 36-146V-12Z" fill="#a83a32"/><path d="M-62 0V-58H-44V0ZM44 0V-58H62V0Z" fill="#c98f1e"/>';
export const turning: Picture = {
	label: "Fünf Bilder: Caesar mit Soldaten, Caesar an einem Fluss, Caesar auf einem goldenen Sessel, der leere Sessel, Augustus zwischen Senatoren",
	art: `${when("0", `${outdoor("#b9dcee", "#f3efda", "#a9c07c", "#8fb060")}${person("caesar", 220, 384, 1.12, { right: [48, -112, 66, -128] })}${many(4, (i) => person("legionary", 410 + i * 104, 386 - (i % 2) * 14, 0.96, { right: [40, -96, 34, -80], holds: `${at(-40, 0, i === 0 ? eagle : "")}<circle cx="30" cy="-74" r="26" fill="#b8332a" stroke="#e0a92e" stroke-width="5"/>` }))}`)}
	${when("1", `${outdoor("#b9dcee", "#f3efda", "#a9c07c", "#8fb060")}<path d="M330 236C420 280 360 330 460 400H680C560 340 600 290 500 236Z" fill="#4f9fd0"/><path d="M420 300q18-10 36 0t36 0" stroke="#cfe6f2" stroke-width="5" fill="none"/>${person("caesar", 268, 384, 1.12, { mood: "worried", right: [48, -108, 70, -118], glance: 3 })}${[60, 146].map((x, i) => person("legionary", x, 384 - i * 8, 0.92)).join("")}${at(720, 236, '<path d="M-64 0V-40H64V0Z" fill="#fbf6ea"/><path d="M-72-40L0-70 72-40Z" fill="#c8693c"/>')}${label(700, 330, "nach Rom", "#fffdf6", INK, 36)}`)}
	${when("2 3", hall)}${when("2", `${at(400, 300, goldSeat, 1.1)}${person("caesar", 400, 306, 1.16, { seated: true })}${[90, 190, 610, 710].map((x, i) => person("senator", x, 388, 0.98, { mood: i % 2 ? "angry" : "worried", glance: x < 400 ? 3 : -3 })).join("")}`)}
	${when("3", `${at(400, 300, goldSeat, 1.1)}${at(400, 366, wreath(30))}${person("senator", 110, 390, 0.96, { mood: "worried", glance: -3 })}${person("senator", 690, 390, 0.96, { mood: "worried", glance: 3 })}`)}
	${when("4", `${hall}${[110, 230, 570, 690].map((x, i) => person(i % 2 ? "consul" : "senator", x, 386, 1.02)).join("")}${person("augustus", 400, 386, 1.06, { right: [46, -104, 60, -116] })}`)}
	${(["58–50 v. Chr.: Gallien", "49 v. Chr.: Rubikon", "44 v. Chr.: Diktator", "15. März 44 v. Chr.", "27 v. Chr.: Augustus"] as const).map((name, i) => when(String(i), label(400, 40, name, "#fffdf6", [INK, INK, RED, INK, BLUE][i], 42))).join("")}`,
};
/** Look w0 Caesar, w1 Augustus; v0 what everybody sees, v1 what stands behind. */
export const facade: Picture = {
	label: "Links steht ein Herrscher, rechts hängt ein Vorhang; dahinter stehen Soldaten und eine Truhe voll Münzen",
	art: `${hall}${when("w0", `${at(210, 330, goldSeat, 1.05)}${person("caesar", 210, 338, 1.14, { seated: true })}`)}${when("w1", `${person("senator", 92, 380, 0.94)}${person("consul", 318, 380, 0.94)}${person("augustus", 206, 384, 1.1, { right: [46, -104, 58, -116] })}`)}
	<path d="M430 50H790V390H430Z" fill="#4a3a30"/>${many(3, (i) => person("legionary", 500 + i * 108, 290, 0.86))}${at(610, 384, '<path d="M-70 0V-52H70V0Z" fill="#8a5a32"/><path d="M-70-52C-70-84 70-84 70-52Z" fill="#6b4526"/>')}${[-40, -12, 16, 44].map((x, i) => at(610 + x, 324 - (i % 2) * 8, coin("augustus"), 0.42)).join("")}
	${when("v0", `<path d="M424 46H796V392H424Z" fill="#a83a32"/>${many(8, (i) => `<path d="M${450 + i * 46} 50V388" stroke="#8a2a26" stroke-width="12"/>`)}`)}<path d="M416 34H800V56H416Z" fill="#e0a92e"/>${when("v1", '<path d="M424 56C470 160 452 280 436 392H424ZM796 56C750 160 768 280 784 392H796Z" fill="#a83a32"/>')}
	${when("w0", label(210, 42, "Diktator", "#fffdf6", RED, 42))}${when("w1", label(210, 42, "erster Bürger", "#fffdf6", BLUE, 42))}`,
};

/* ---------- the city ---------- */
const room = (y: number, fill: string, inside: string): string => `<path d="M60 ${y}H400V${y - 58}H60Z" fill="${fill}"/>${inside}<path d="M52 ${y}H408V${y + 8}H52Z" fill="#8a6a4a"/>`;
/** A tenement cut open, at night. */
export const tenement: Picture = {
	label: "Nacht in Rom: ein aufgeschnittenes Mietshaus mit Laden unten, einer großen Wohnung darüber und engen Zimmern unter dem Dach, davor ein Karren und ein Brunnen",
	art: `${night("#1d2550", "#55608f")}<path d="M0 372H800V400H0Z" fill="#8f8a80"/><path d="M52 372V66H408V372Z" fill="#c98a62"/><path d="M36 70L230 14 424 70Z" fill="#a94f43"/>
	${room(130, "#e8cfa8", `${person("plebeian", 110, 130, 0.3)}${person("matron", 150, 130, 0.3)}${person("daughter", 186, 130, 0.22)}<path d="M206 130V74M300 130V74" stroke="#8a6a4a" stroke-width="5"/>${person("slave", 240, 130, 0.3)}${person("plebeian", 274, 130, 0.3)}${at(350, 128, fire, 0.62)}`)}
	${room(196, "#e8cfa8", `${person("father", 104, 196, 0.3)}${person("daughter", 136, 196, 0.24)}<path d="M170 196V140M290 196V140" stroke="#8a6a4a" stroke-width="5"/>${person("matron", 214, 196, 0.3)}${person("plebeian", 250, 196, 0.3)}${person("slave", 340, 196, 0.3)}`)}
	${room(262, "#f3dcae", `<path d="M76 216h70M170 216h70M264 216h70" stroke="#b8332a" stroke-width="6"/>${person("father", 140, 262, 0.32, { seated: true })}${person("matron", 220, 262, 0.32)}${at(330, 262, '<path d="M-34 0V-18H34V0Z" fill="#a83a32"/>')}`)}
	<path d="M60 372H400V278H60Z" fill="#6b4a32"/>${person("trader", 150, 368, 0.42)}<path d="M190 372V326H380V372Z" fill="#a8693c"/>${[214, 252, 290, 330, 362].map((x) => `<ellipse cx="${x}" cy="318" rx="17" ry="11" fill="#d8963c"/>`).join("")}
	${at(610, 374, '<path d="M-110-46H70L60-14H-100Z" fill="#8a5a32"/><circle cx="-66" cy="-18" r="24" fill="none" stroke="#5c3d22" stroke-width="9"/><circle cx="34" cy="-18" r="24" fill="none" stroke="#5c3d22" stroke-width="9"/><path d="M-92-46C-88-76-50-76-46-46ZM-44-46C-40-84 10-82 14-46ZM18-46C22-70 54-70 58-46Z" fill="#d8bd86"/><path d="M-140-70q-14 16 0 30M-156-82q-24 28 0 54" stroke="#ffe9a8" stroke-width="6" fill="none" stroke-linecap="round"/>')}
	${at(720, 370, '<path d="M-44 0V-34H44V0Z" fill="#cfc4b0"/><path d="M-36-34H36V-24H-36Z" fill="#6fb0d8"/><path d="M-10-34V-92H10V-34Z" fill="#b9ae96"/><path d="M10-76C30-76 30-56 28-34" stroke="#9fd3ea" stroke-width="7" fill="none"/>')}${at(620, 236, aqueduct(5, 62), 0.86)}
	${([["dach", 560, 40, "enge Kammern"], ["feuer", 540, 110, "offenes Feuer"], ["laden", 230, 340, "Laden"], ["karren", 590, 262, "Lärm bei Nacht"], ["brunnen", 690, 180, "Brunnen"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 35))).join("")}`,
};
const block = (floors: number, x: number): string =>
	`<path d="M${x - 62} 336V${336 - floors * 40}H${x + 62}V336Z" fill="${floors > 5 ? "#cf8a6a" : "#dca27c"}"/><path d="M${x - 72} ${336 - floors * 40}L${x} ${312 - floors * 40} ${x + 72} ${336 - floors * 40}Z" fill="#a94f43"/>${many(floors, (f) => many(3, (i) => `<path d="M${x - 46 + i * 36} ${326 - f * 40}v-20h18v20z" fill="#5c4632"/>`))}`;
/** Look h0 low, h1 tall and cracked; k0 carts by day, k1 carts by night only. */
export const streetRules: Picture = {
	label: "Eine Straße in Rom mit Mietshäusern; je nach Regel sind die Häuser niedrig oder hoch, und Karren verstopfen am Tag die Gasse oder kommen erst nachts",
	art: `${outdoor("#a9d6ec", "#f3efda", "#d8c9a4", "#b9b0a0")}<path d="M0 336H800V400H0Z" fill="#a9a294"/>${when("h0", [80, 230, 570, 720].map((x) => block(4, x)).join(""))}${when("h1", `${[80, 230, 570, 720].map((x) => block(7, x)).join("")}<path d="M206 60L226 120 204 170 232 236M598 74L580 140 604 196" stroke="#2a2430" stroke-width="6" fill="none"/>${at(716, 58, fire, 0.9)}`)}
	${when("k0", `${[330, 470].map((x) => at(x, 384, '<path d="M-70-40H50L42-12H-62Z" fill="#8a5a32"/><circle cx="-40" cy="-14" r="17" fill="none" stroke="#5c3d22" stroke-width="7"/><circle cx="24" cy="-14" r="17" fill="none" stroke="#5c3d22" stroke-width="7"/><path d="M-60-40C-56-72-14-72-10-40ZM-6-40C-2-64 36-64 40-40Z" fill="#d8bd86"/>')).join("")}${person("plebeian", 400, 340, 0.66, { mood: "angry" })}${person("matron", 556, 392, 0.7, { mood: "worried" })}${person("slave", 250, 392, 0.7, { mood: "worried" })}`)}
	${when("k1", `${[300, 366, 440, 512].map((x, i) => person((["plebeian", "matron", "father", "daughter"] as const)[i], x, 390 - (i % 2) * 14, 0.7)).join("")}`)}
	${when("h0", label(400, 46, "höchstens 20 m", "#fffdf6", GREEN, 38))}${when("h1", label(400, 46, "zu hoch!", "#fffdf6", RED, 42))}`,
};

/* ---------- the family ---------- */
const FAMILY: [who: Who, x: number, s: number][] = [["father", 400, 1.22], ["matron", 262, 1.06], ["consul", 540, 1.06], ["daughter", 146, 0.82], ["slave", 676, 0.96]];
export const familia: Picture = {
	label: "Eine römische Familie im Hof ihres Hauses: der Vater in der Mitte, die Mutter, ein erwachsener Sohn, eine Tochter und ein Sklave",
	art: `<rect width="800" height="400" fill="#efd9b0"/><path d="M0 0H800V60H0Z" fill="#a94f43"/>${[60, 740].map((x) => `<path d="M${x} 60V300" stroke="#fbf6ea" stroke-width="42"/>`).join("")}<path d="M0 300H800V400H0Z" fill="#c9b08a"/><path d="M0 330H800M130 300L90 400M300 300L280 400M500 300L520 400M670 300L710 400" stroke="#b39a72" stroke-width="4"/>${at(610, 250, lararium, 0.9)}
	${FAMILY.map(([who, x, s], i) => {
		const art = person(who, x, 386, s);
		return `${when(`0 ${i + 1}`, art)}${when([1, 2, 3, 4, 5].filter((n) => n !== i + 1).join(" "), `<g opacity=".3">${art}</g>`)}`;
	}).join("")}
	${(["pater familias", "matrona", "erwachsener Sohn", "Tochter", "Sklave"] as const).map((name, i) => when(String(i + 1), label([400, 262, 540, 190, 640][i], 92, name, "#fffdf6", INK, 38))).join("")}`,
};
/** Three values: duty, faith in a given word, courage. */
export const values: Picture = {
	label: "Drei Szenen: ein Sohn opfert am Hausaltar, zwei Männer geben sich die Hand, ein Soldat hält seinen Schild",
	art: `<path d="M0 0H262V400H0Z" fill="#f1dfc2"/><path d="M269 0H531V400H269Z" fill="#dfeaf0"/><path d="M538 0H800V400H538Z" fill="#e6ecd2"/><path d="M0 340H262V400H0ZM269 340H531V400H269ZM538 340H800V400H538Z" fill="#c9b08a"/>${at(74, 344, lararium, 1.2)}${person("consul", 190, 388, 1, { left: [-40, -110, -60, -120] })}
	${person("father", 336, 388, 1, { right: [40, -96, 62, -92] })}${person("trader", 464, 388, 1, { left: [-40, -96, -62, -92] })}${person("legionary", 668, 388, 1.1, { right: [44, -96, 40, -78], holds: '<path d="M16-128H72V-34H16Z" fill="#b8332a" stroke="#e0a92e" stroke-width="6"/><circle cx="44" cy="-82" r="11" fill="#e0a92e"/>' })}
	${label(131, 44, "Pietas", "#fffdf6", BLUE, 42)}${label(400, 44, "Fides", "#fffdf6", BLUE, 42)}${label(669, 44, "Virtus", "#fffdf6", BLUE, 42)}`,
};
export const homes: Picture = {
	label: "Links verabreden zwei römische Väter eine Hochzeit, die Tochter steht abseits; rechts sitzt eine Familie von heute am Tisch und redet",
	art: `<path d="M0 0H396V400H0Z" fill="#efd9b0"/><path d="M0 330H396V400H0Z" fill="#c9b08a"/>${person("father", 150, 388, 1.06, { right: [40, -96, 60, -92] })}${person("senator", 274, 388, 1.06, { left: [-40, -96, -58, -92] })}${person("daughter", 46, 390, 0.8, { mood: "worried" })}
	<path d="M404 0H800V400H404Z" fill="#e3eef0"/><path d="M404 330H800V400H404Z" fill="#b98a5c"/>${person("nurse", 470, 350, 0.96)}${person("worker", 566, 350, 0.96)}${person("pupil", 652, 356, 0.8, { mood: "talk", right: [48, -120, 40, -150] })}${person("grandma", 740, 350, 0.92)}${at(604, 392, table(330, "#c98a55", 74))}
	${label(198, 44, "damals", "#fffdf6", BROWN, 44)}${label(602, 44, "heute", "#fffdf6", BLUE, 44)}`,
};

/* ---------- Jews in the empire ---------- */
const jerusalem: [number, number] = [35.2, 31.8];
const TOWNS: [number, number][] = [[12.5, 41.9], [29.9, 31.2], [36.2, 36.2], [23.7, 38], [27.1, 38.4], [10.3, 36.8], [-4.8, 37.9]];
/** A tall front with four half columns and a flat roof, after coins and texts. */
const herodsTemple = `<path d="M-74 0H74V-10H-74Z" fill="#cdb884"/><path d="M-60-10H60V-122H-60Z" fill="#fbf3dd" stroke="#cdb884" stroke-width="3"/><path d="M-66-122H66V-134H-66Z" fill="#e0a92e"/><path d="M-60-134v-12h10v12M-34-134v-12h10v12M-5-134v-12h10v12M24-134v-12h10v12M50-134v-12h10v12" fill="#e0a92e"/><path d="M-46-10V-108M-26-10V-108M26-10V-108M46-10V-108" stroke="#d8c593" stroke-width="10"/><path d="M-15-10V-74H15V-10Z" fill="#8a5a2b"/><path d="M-20-74H20V-84H-20Z" fill="#e0a92e"/>`;
const leg = (to: [number, number], bend: number): string => {
	const [x0, y0] = rm.on(...jerusalem);
	const [x1, y1] = rm.on(...to);
	return `<path d="M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + bend} ${x1} ${y1}" fill="none" stroke="${BLUE}" stroke-width="6" stroke-dasharray="13 9"/>`;
};
/** On from the community in Rome, past its candlestick. */
const toCologne = `<path d="M${rm.on(12.5, 41.9).join(" ")}Q262 140 ${rm.on(6.96, 50.94).join(" ")}" fill="none" stroke="${BLUE}" stroke-width="6" stroke-dasharray="13 9"/>`;
export const diaspora: Picture = {
	label: "Karte des Mittelmeers: zuerst der Tempel in Jerusalem, dann der zerstörte Tempel, dann Wege in viele Städte und zuletzt Köln am Rhein",
	art: `${base()}${when("0 1", TOWNS.map(([lon, lat]) => spotAt(lon, lat, BLUE, 8)).join(""))}
	${when("2 3", `${TOWNS.map((t, i) => leg(t, [-40, 26, 30, -20, -34, 40, 60][i])).join("")}${TOWNS.map(([lon, lat]) => at(rm.on(lon, lat)[0], rm.on(lon, lat)[1] - 4, menorah("#8a5a10"), 0.5)).join("")}`)}
	${when("0", `${at(664, 262, herodsTemple)}<path d="M664 260L${rm.on(...jerusalem).join(" ")}" stroke="${INK}" stroke-width="3"/>`)}${when("1", `${at(664, 252, '<path d="M-60 0H60V-10H-60ZM-50-10V-52L-40-60V-10ZM-22-10V-34L-10-44V-10ZM12-10V-60H26V-10ZM42-10V-28L52-22V-10Z" fill="#cbbf9e"/><path d="M-66 0L-40-14-10 0ZM8 0L36-18 64 0Z" fill="#a89c80"/>')}${at(646, 232, fire, 0.9)}${at(690, 236, fire, 0.7)}<path d="M664 260L${rm.on(...jerusalem).join(" ")}" stroke="${INK}" stroke-width="3"/>`)}
	${spotAt(...jerusalem, RED, 11)}${label(682, 314, "Jerusalem", "#fffdf6", RED, 35)}${when("3", `${toCologne}${pin(6.96, 50.94, 130, 60, "Köln, 321", BLUE, 42)}`)}
	${(["der Tempel", "70 n. Chr.", "135 n. Chr.", ""] as const).map((name, i) => (name ? when(String(i), label(180, 60, name, "#fffdf6", INK, 44)) : "")).join("")}`,
};
export const synagogue: Picture = {
	label: "Ein Lehrraum: ein Schrein mit Schriftrollen, ein siebenarmiger Leuchter, ein Lehrer mit einer offenen Rolle, zwei Kinder und ein gedeckter Tisch",
	art: `${indoor("#f1e2c4", "#b9925e")}<path d="M290 296V130A84 84 0 0 1 458 130V296Z" fill="#d8b984"/><path d="M308 296V136A66 66 0 0 1 440 136V296Z" fill="#4a3a30"/>${[340, 374, 408].map((x) => `<path d="M${x - 10} 286V160H${x + 10}V286Z" fill="#f6e7c1" stroke="#b59a5a" stroke-width="3"/><path d="M${x} 296V148" stroke="#8a5a2b" stroke-width="7"/>`).join("")}${at(170, 300, menorah(), 1.9)}
	${person("rabbi", 540, 388, 1.08, { left: [-42, -100, -34, -82], right: [42, -100, 34, -82], holds: `${at(0, -82, scroll(), 0.72)}` })}${person("daughter", 430, 394, 0.7, { glance: 3 })}${person("slave", 360, 394, 0.66, { glance: 3 })}${at(704, 390, `${table(170, "#c98a55", 76)}<ellipse cx="-34" cy="-88" rx="30" ry="14" fill="#d8963c"/><path d="M-50-94q16-10 32 0" stroke="#a8693c" stroke-width="4" fill="none"/>`)}${at(742, 304, '<path d="M-7 0V-34H7V0Z" fill="#fffdf6"/><path class="flame" d="M0-36C-10-46-3-58 0-64 3-58 10-46 0-36Z" fill="#f28a22"/>')}
	${([["schrein", 374, 40, "Tora-Rollen"], ["leuchter", 150, 96, "Leuchter"], ["lehrer", 600, 150, "Rabbiner"], ["sabbat", 690, 240, "Sabbat"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", BLUE, 37))).join("")}`,
};
/** After the relief on the arch of Titus. */
export const titusArch: Picture = {
	label: "Ein steinernes Relief: Soldaten mit Lorbeerkränzen tragen einen großen siebenarmigen Leuchter als Beute",
	art: `<rect width="800" height="400" fill="#bfe0f0"/><path d="M0 400V30H800V400Z" fill="#cfc4b0"/><path d="M40 370V74H760V370Z" fill="#b5a98f"/><path d="M0 30H800V52H0Z" fill="#e0d6c2"/>${many(6, (i) => at(130 + i * 108, 356, `<g fill="#e3dac6"><circle cy="-166" r="24"/><path d="M-24-136H24L32-60H-32Z"/><path d="M-18-60H-2V0H-18ZM2-60H18V0H2Z"/></g><path d="M-24-172C-14-188 14-188 24-172" stroke="#9c9078" stroke-width="7" fill="none"/><path d="M0-134V-74" stroke="#c4b89e" stroke-width="4"/>`))}<path d="M90 232H700" stroke="#efe6d2" stroke-width="13" stroke-linecap="round"/>${at(410, 236, menorah("#f6efdc", false), 1.3)}`,
};

/* ---------- Christians in the empire ---------- */
const CHURCHES: [number, number][] = [[35.2, 31.8], [36.2, 36.2], [27.3, 37.9], [23.7, 38], [22.9, 40.6], [12.5, 41.9], [29.9, 31.2]];
const LATER: [number, number][] = [[10.3, 36.8], [4.8, 45.7], [-5.9, 37.4], [6.6, 49.7], [28.9, 41], [15.3, 37.1], [9.2, 45.5], [0.6, 41.6], [21.4, 42], [34.5, 38.7]];
const cross = `<path d="M0-26V26M-15-9H15" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>`;
export const faith: Picture = {
	label: "Karte des Römischen Reichs: Von Jerusalem aus kommen immer mehr Orte mit einem Kreuz dazu, bis das ganze Reich gefärbt ist",
	art: `${defs}${base()}${when("4", whole("#a9c4e6"))}${when("0", spotAt(...jerusalem, BLUE, 13))}
	${when("1", `<path d="M${rm.on(35.2, 32).join(" ")}C640 260 600 230 ${rm.on(27.3, 38).join(" ")}S500 200 ${rm.on(22.9, 40.6).join(" ")}" stroke="${BLUE}" stroke-width="6" stroke-dasharray="13 9" fill="none"/><path d="M${rm.on(23.7, 37.6).join(" ")}C450 330 400 300 ${rm.on(12.8, 41.6).join(" ")}" stroke="${BLUE}" stroke-width="6" stroke-dasharray="13 9" fill="none"/>`)}
	${since(1, CHURCHES.map(([lon, lat]) => at(...rm.on(lon, lat), cross, 0.8)).join(""))}${when("2", `${at(rm.on(12.5, 41.9)[0], rm.on(12.5, 41.9)[1] + 14, fire, 1)}`)}${since(3, LATER.map(([lon, lat]) => at(...rm.on(lon, lat), cross, 0.8)).join(""))}
	${(["um 30 n. Chr.", "Paulus reist", "Verfolgung", "313: erlaubt!", "380: Staatsreligion"] as const).map((name, i) => when(String(i), label(i === 4 ? 230 : 180, 366, name, "#fffdf6", [INK, BLUE, RED, GREEN, BLUE][i], 40))).join("")}`,
};
export const trial: Picture = {
	label: "Ein Statthalter sitzt auf seinem Amtsstuhl, vor ihm steht eine Christin zwischen einem Soldaten und einem Altar mit dem Bild des Kaisers",
	art: `${hall}${at(150, 362, curule, 1.2)}${person("governor", 150, 376, 1.16, { seated: true, right: [44, -108, 62, -124], mood: "talk" })}${person("christian", 430, 388, 1.08, { mood: "worried", left: [-30, -92, -6, -84], right: [30, -92, 8, -84] })}${person("legionary", 320, 380, 0.98)}${at(620, 388, `<path d="M-60 0V-96H60V0Z" fill="#e6dcc4"/><path d="M-70-96H70V-112H-70Z" fill="#cfc4a6"/><path d="M-50-50H50" stroke="#b9ae96" stroke-width="5"/><g fill="#d8d2c2"><path d="M-34-112C-34-150 34-150 34-112Z"/><ellipse cy="-176" rx="24" ry="29"/></g><path d="M-24-184C-14-206 14-206 24-184" stroke="#7f9f4a" stroke-width="8" fill="none"/>`)}${at(716, 384, fire, 0.9)}${at(716, 388, '<path d="M-26 0V-14H26V0Z" fill="#8a94a0"/>')}
	${label(630, 120, "Opfer für den Kaiser?", "#fffdf6", RED, 35)}${label(430, 44, "Nein.", "#fffdf6", BLUE, 42)}`,
};
export const signs: Picture = {
	label: "Ein Fisch ist in eine Steinwand geritzt, daneben brennt eine Öllampe",
	art: `<rect width="800" height="400" fill="#7a6a58"/><path d="M0 0H800V60C600 90 200 80 0 60Z" fill="#5c4e40"/><path d="M60 110H740V340H60Z" fill="#94836c"/>${at(330, 226, fish("#f6e7c1"), 3.1)}${at(640, 330, '<path d="M-46 0C-60-28-20-34 0-34H34L56-44 46-20C40-4 20 0 0 0Z" fill="#e08a4a" stroke="#5c3320" stroke-width="4"/><path class="flame" d="M52-46C40-60 48-78 54-88 62-76 66-58 52-46Z" fill="#ffc94d"/>')}<circle cx="712" cy="250" r="96" fill="#ffd76a" opacity=".18"/>`,
};

/* ---------- the heritage ---------- */
export const TONGUES: [id: string, language: string, word: string, country: string, x: number, y: number][] = [
	["1", "Italienisch", "notte", "ITA", 440, 330],
	["2", "Französisch", "nuit", "FRA", 180, 60],
	["3", "Spanisch", "noche", "ESP", 200, 366],
	["4", "Portugiesisch", "noite", "PRT", 110, 200],
	["5", "Rumänisch", "noapte", "ROU", 640, 60],
];
export const languages: Picture = {
	label: "Karte von Europa: Italien, Frankreich, Spanien, Portugal und Rumänien leuchten auf, dazu das Wort für Nacht in jeder Sprache",
	art: `<rect width="800" height="400" fill="${SEA}"/>${rm.put(land(ground, "#efe4c8", "#cdbf9c", 0.8))}
	${TONGUES.map(([id, , word, country, x, y], i) => when(`${id} 6`, `${rm.put(land(shapes("rome", "countries", (c) => c === country), ["#d9633a", "#4d86b8", "#e0a92e", "#5a9a5a", "#9a6ab8"][i], "#fff", 1))}<path d="M${x} ${y}L${rm.on(...([[12, 43], [2.5, 47], [-4, 40], [-8, 39.8], [25, 45.8]] as [number, number][])[i]).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(x, y, word, "#fffdf6", INK, 42)}`)).join("")}${label(690, 366, "Latein: nox", "#fffdf6", RED, 37)}`,
};
export const classroom: Picture = {
	label: "Ein Klassenzimmer: Buchstaben an der Tafel, eine Uhr mit römischen Ziffern, ein Kalenderblatt vom August, ein Fenster mit Blick auf eine Bogenbrücke und ein dickes Gesetzbuch",
	art: `${indoor("#f3e6cb", "#b98a5c")}<path d="M50 60H290V210H50Z" fill="#2c5a4a" stroke="#8a5a32" stroke-width="9"/>${at(170, 140, text("ABC", 72, "#fffdf6"))}
	${at(376, 78, `<circle r="66" fill="#fffdf6" stroke="#5b6472" stroke-width="7"/>${at(0, -28, text("XII", 35))}${at(0, 55, text("VI", 35))}<path d="M50 0h10M-50 0h-10" stroke="#5b6472" stroke-width="6"/><path d="M0 0L24 10M0 0L-34 16" stroke="#2a2430" stroke-width="6" stroke-linecap="round"/>`)}
	${at(376, 218, `<path d="M-50-54H50V54H-50Z" fill="#fffdf6" stroke="#cfc3a8" stroke-width="4"/><path d="M-50-54H50V-22H-50Z" fill="${RED}"/>${at(0, 26, text("Aug.", 40))}`, 0.95)}
	<path d="M470 40H760V230H470Z" fill="#bfe0f0"/><path d="M470 176H760V230H470Z" fill="#4f9fd0"/><path d="M470 208V128H760V208H734A34 34 0 0 0 666 208H650A34 34 0 0 0 582 208H566A34 34 0 0 0 498 208Z" fill="#cfb890"/><path d="M470 40H760V230H470ZM615 40V230" fill="none" stroke="#8a5a32" stroke-width="10"/>
	${at(600, 392, table(300, "#c98a55", 96))}${at(620, 290, `<path d="M-64-42H64V8H-64Z" fill="#7a3a32"/><path d="M-64-2H64V8H-64Z" fill="#fff6df"/>${at(0, -20, text("Recht", 36, "#fff6df"))}`)}${person("moser", 110, 392, 0.98, { right: [48, -120, 42, -156], mood: "talk" })}${person("levent", 240, 394, 0.86)}
	${([["schrift", 170, 38, "Alphabet"], ["kalender", 384, 302, "Monate"], ["bogen", 616, 72, "Bögen"], ["recht", 690, 340, "Gesetze"]] as const).map(([id, x, y, name]) => when(id, label(x, y, name, "#fffdf6", INK, 36))).join("")}`,
};

/* ---------- the Limes ---------- */
const lm = placed("limes", 150, -6, 1);
export const onLimes = (lon: number, lat: number): [number, number] => lm.on(lon, lat);
/** Roman name, town of today and its place. */
export const ROMAN_TOWNS: [id: "1" | "2" | "3" | "4" | "5", latin: string, now: string, lon: number, lat: number][] = [
	["1", "Augusta Vindelicum", "Augsburg", 10.9, 48.37],
	["2", "Castra Regina", "Regensburg", 12.1, 49.02],
	["3", "Cambodunum", "Kempten", 10.32, 47.73],
	["4", "Batavis", "Passau", 13.46, 48.57],
	["5", "Biriciana", "Weißenburg", 10.97, 49.03],
];
export const limesMap: Picture = {
	label: "Karte von Süddeutschland: Die rote Linie des Limes verläuft vom Rhein bis zur Donau, Bayern ist gelb",
	art: `<rect width="800" height="400" fill="#dbe4d8"/><clipPath id="lm-frame"><rect x="150" width="520" height="400"/></clipPath><g clip-path="url(#lm-frame)">${lm.put(`${land(shapes("limes", "countries"), "#e4dcc8", "#e4dcc8", 1.5)}${land(shapes("limes", "states"), "#eee6d2", "#eee6d2", 1.5)}${land(shapes("limes", "states", (id) => id === "Bayern"), "#ffe39a", "#a87a1c", 2)}${land(shapes("limes", "lakes"), "#3f8fce")}${stream(shapes("limes", "rivers") + upperRhine("limes"), 5)}${stream(shapes("limes", "limes"), 8, RED)}`)}</g>
	${`${label(470, 40, "Limes", RED, "#fff", 42)}<path d="M430 66L${lm.on(9.35, 49.6).join(" ")}" stroke="${RED}" stroke-width="4"/>`}${when("0", `${label(80, 130, "Rhein", "#fffdf6", BLUE, 38)}<path d="M140 130L${lm.on(7.4, 50.4).join(" ")}" stroke="${INK}" stroke-width="3"/>${label(720, 270, "Donau", "#fffdf6", BLUE, 38)}<path d="M650 270L${lm.on(12.6, 48.9).join(" ")}" stroke="${INK}" stroke-width="3"/>`)}
	${ROMAN_TOWNS.map(([, , , lon, lat]) => at(...lm.on(lon, lat), `<circle r="10" fill="${INK}"/><circle r="5" fill="#fff"/>`)).join("")}
	${ROMAN_TOWNS.map(([id, , now, lon, lat]) => {
		const [x, y] = lm.on(lon, lat);
		const left = id === "3" || id === "1";
		const lx = left ? 110 : 690;
		const ly = { 5: 90, 2: 150, 4: 330, 1: 230, 3: 330 }[id] ?? y;
		return when(id, `<path d="M${lx} ${ly}L${x} ${y}" stroke="${INK}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="11" fill="${RED}" stroke="#fff" stroke-width="4"/>${label(lx, ly, now, "#fffdf6", INK, 35)}`);
	}).join("")}`,
};
/** Look b0 palisade, b1 ditch and bank, b2 wall; t0 gate shut, t1 open. */
export const border: Picture = {
	label: "Ein Stück Limes mit Wachturm, Tor und Soldat; ein germanischer Händler mit einem Karren möchte hindurch",
	art: `${outdoor("#a9d6ec", "#eef3e2", "#7fae66", "#94bd6c")}${sun(740, 54, 26)}${at(420, 60, cloud(), 0.7)}${[30, 90, 700, 760].map((x, i) => at(x, 262, tree(i % 2 ? "#3f7f3f" : "#4c873a", 0.8))).join("")}${at(150, 300, watchtower)}
	${when("b0 b1", posts(200, 410, 316) + posts(560, 800, 316) + posts(0, 96, 316))}${when("b2", `<path d="M196 316V232H410V316ZM560 316V232H800V316ZM0 316V232H104V316Z" fill="#cfc4b0"/><path d="M196 232H410M560 232H800M0 232H104" stroke="#a89c80" stroke-width="10"/><path d="M196 260H410M196 288H410M560 260H800M560 288H800M0 260H104M0 288H104M240 236V260M300 236V260M360 236V260M270 260V288M330 260V288M390 260V288M240 288V316M300 288V316M620 236V260M690 236V260M760 236V260M650 260V288M720 260V288M620 288V316M690 288V316M50 260V288" stroke="#a89c80" stroke-width="3"/>`)}
	${when("b1", '<path d="M0 372C130 356 290 356 400 374V400H0ZM572 374C680 356 740 356 800 370V400H572Z" fill="#6b4a2e"/><path d="M0 334C120 306 300 306 404 338V360H0ZM566 338C660 306 740 306 800 330V360H566Z" fill="#7fae5c"/>')}
	<path d="M410 330V206H434V330ZM536 330V206H560V330Z" fill="#7a5236"/><path d="M398 210H572V190H398Z" fill="#8a5a32"/>${when("t0", '<path d="M434 330V214H536V330Z" fill="#a8703c"/><path d="M485 214V330M434 244H536M434 300H536" stroke="#6b4526" stroke-width="7"/>')}${when("t1", '<path d="M434 214V330H536V214Z" fill="#cfe6c0"/><path d="M434 330L412 344V206L434 214ZM536 330L558 344V206L536 214Z" fill="#a8703c"/>')}
	${at(372, 392, figure("legionary", { right: [46, -100, 50, -78], holds: '<path d="M50-10V-204" stroke="#6b4a2a" stroke-width="6"/><path d="M50-204L42-184H58Z" fill="#5b6472"/>' }), 0.86)}
	${move("t0:660,392 t1:500,392", `${figure("trader", { left: [-44, -96, -40, -72] }).replace("<g class", '<g transform="scale(.86)" class')}${at(98, 0, '<path d="M-60-40H40V-20H-60Z" fill="#8a5a32"/><circle cx="-30" cy="-14" r="16" fill="none" stroke="#5c3d22" stroke-width="7"/><circle cx="20" cy="-14" r="16" fill="none" stroke="#5c3d22" stroke-width="7"/><path d="M-50-42C-46-66-20-66-16-42ZM-14-42C-10-72 28-70 32-42Z" fill="#e0c48a"/>', 0.9)}`, "walks")}
	${["Palisade", "Graben und Wall", "Steinmauer"].map((name, i) => when(`b${i}`, label(330, 60, name, "#fffdf6", [BROWN, GREEN, INK][i], 42))).join("")}`,
};

/* ---------- traces of today ---------- */
export const traces: Picture = {
	label: "Römische Spuren in Bayern: ein Steintor, ein Wachturm, eine Straße mit Meilenstein, ein Becken der Thermen und eine Vitrine mit Münzen",
	art: `${outdoor("#a9d6ec", "#f3efda", "#a3c97c", "#8fbd6c")}<path d="M330 400C360 340 380 300 372 252H404C420 310 450 350 480 400Z" fill="#cfc4b0"/><path d="M356 372l100-4M366 344l78-3M372 316l52-2M374 290l38-1" stroke="#a89c80" stroke-width="4"/>
	${at(124, 270, '<path d="M-90 0V-150H90V0H46V-60A46 46 0 0 0-46-60V0Z" fill="#cfc4b0"/><path d="M-90-150H20L34-130 60-142 90-120" stroke="#a89c80" stroke-width="8" fill="none"/><path d="M-90-110H-40M-90-70H-50M-90-30H-46M46-30H90M50-70H90M40-110H90M-64-150V-110M64-110V-70M-66-70V-30M66-30V0" stroke="#a89c80" stroke-width="4"/>')}
	${at(300, 236, watchtower, 0.62)}${at(470, 330, '<path d="M-24 0V-84C-24-108 24-108 24-84V0Z" fill="#dcd3bf" stroke="#a89c80" stroke-width="4"/><path d="M-12-74V-50M0-74V-50M12-74V-50M-12-38L-4-16 4-38M14-38V-16" stroke="#6b5f4c" stroke-width="5" fill="none"/>')}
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
