// How we find out about the past: sources, time, maps, finds, books, stories.
import { figure, type Pose, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { land, placed, shapes } from "./maps";
import { at, type Picture, when } from "./picture";
import { board, cloud, cross, indoor, outdoor, phone, sun, table, text, tick, tree } from "./props";
import { closedBook, coin, copperAxe, crown, fire, goat, handaxe, longhouse, many, pot, pyramid, scroll, sledge, trowel, watchtower, wheat } from "./things";

export const person = (who: Who, x: number, y: number, scale = 1, pose: Pose = {}): string =>
	at(x, y, figure(who, pose), scale);

/* ---------- where a thing comes from ---------- */
const mint = `<path d="M0 0H360V300H0Z" fill="#e9d3a8"/><path d="M0 240H360V300H0Z" fill="#b98e5a"/><path d="M20 0V240M340 0V240" stroke="#cdb184" stroke-width="22"/>${at(250, 262, '<path d="M-34 0V-46H34V0Z" fill="#7a5236"/><path d="M-22-46H22V-56H-22Z" fill="#5b6472"/>')}${at(250, 198, coin("augustus"), 0.3)}${person("plebeian", 140, 288, 1.02, { right: [70, -150, 92, -120], holds: '<path d="M92-120L112-168" stroke="#8a5a2b" stroke-width="8"/><path d="M92-176L128-162L122-144L86-158Z" fill="#5b6472"/>' })}`;
const study = `<path d="M0 0H360V300H0Z" fill="#e6d2b4"/><path d="M0 240H360V300H0Z" fill="#a8744a"/><path d="M36 0V230M324 0V230" stroke="#c9ad82" stroke-width="22"/>${at(236, 290, table(170, "#a8693c", 92))}${at(236, 176, scroll(), 0.62)}${person("caesar", 128, 292, 1.02, { right: [56, -112, 74, -104], holds: '<path d="M74-104L96-140" stroke="#5c4632" stroke-width="5"/>' })}`;
const office = `<path d="M0 0H360V300H0Z" fill="#dcebf1"/><path d="M0 250H360V300H0Z" fill="#b9a58a"/><path d="M196 24H336V132H196Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="5"/><path d="M210 44H322M210 64H322M210 84H290" stroke="#8a94a0" stroke-width="6"/>${at(246, 296, table(190, "#c98a55", 96))}${at(256, 200, '<path d="M-46-54H46V6H-46Z" fill="#2f3a4a"/><path d="M-40-48H40V0H-40Z" fill="#cfe8f4"/><path d="M-60 6H60V14H-60Z" fill="#8a94a0"/>')}`;
/** Look 1 to 4: one thing, large, and the moment it was made. */
export const origins: Picture = {
	label: "Links liegt ein Material auf dem Tisch, rechts zeigt ein Zeitfenster, wer es wann gemacht hat: Münze, Bericht Caesars, Schulbuch oder Rekonstruktionsbild",
	art: `${indoor("#efe0c4", "#b98555")}<path d="M24 330H376V352H24Z" fill="#8a5a32"/><path d="M50 352V400M350 352V400" stroke="#6f4a2e" stroke-width="16"/>
	${when("0", `${at(92, 268, coin("augustus"), 1.15)}${at(214, 206, scroll(), 0.95)}${at(110, 128, closedBook("#2f6db5", at(2, -10, pyramid(60, 40))), 0.95)}${at(312, 286, `<path d="M-52-46H52V40H-52Z" fill="#a86f43"/><path d="M-42-36H42V30H-42Z" fill="#bfe0f0"/>${at(0, 30, watchtower, 0.28)}`)}`)}
	${when("1", at(200, 208, coin("augustus"), 2.3))}${when("2", at(200, 216, scroll(), 2.1))}${when("3", at(200, 216, closedBook("#2f6db5", `${at(2, 6, pyramid(74, 50))}<path d="M-26-40H34" stroke="#fffdf6" stroke-width="9"/>`), 1.7))}${when("4", at(200, 196, `<path d="M-150-112H150V112H-150Z" fill="#a86f43"/><path d="M-134-96H134V96H-134Z" fill="#bfe0f0"/><path d="M-134 48C-60 30 40 34 134 46V96H-134Z" fill="#94bd6c"/>${at(-40, 76, watchtower, 0.62)}${at(76, 74, tree("#4c873a", 0.5))}`))}
	<g transform="translate(410 36)"><path d="M-12-12H372V312H-12Z" fill="#5c4632"/><path d="M0 0H360V300H0Z" fill="#3f4a66"/>${when("0", `<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"><path d="M180 90A62 62 0 1 1 118 152M118 152L98 132M118 152L140 134"/></g>`)}
	${when("1", mint)}${when("2", study)}${when("3 4", office)}${when("3", person("moser", 128, 296, 1.02, { right: [56, -106, 82, -94] }))}${when("4", `${person("worker", 128, 296, 1.02, { right: [58, -112, 80, -112], holds: '<path d="M80-112L104-134" stroke="#8a5a2b" stroke-width="7"/><circle cx="106" cy="-136" r="6" fill="#4c873a"/>' })}`)}</g>
	${when("1", label(590, 362, "zur Zeit des Augustus", RED, "#fff", 38))}${when("2", label(590, 362, "um 50 v. Chr.", RED, "#fff", 38))}${when("3 4", label(590, 362, "heute", BLUE, "#fff", 38))}`,
};

/* ---------- time ---------- */
export const YEARS = [-3300, -3000, -753, -450, -27, 800, 2026];
const line = (year: number): number => Math.round(34 + ((year + 3500) * 720) / 5526);
const temples = '<path d="M-50-20L0-48 50-20Z" fill="#e8dfcc"/><path d="M-44-14H44V-22H-44ZM-50 26H50V16H-50Z" fill="#cfc4ac"/><path d="M-36-14V16M-12-14V16M12-14V16M36-14V16" stroke="#e8dfcc" stroke-width="11"/>';
const wolf = '<path d="M-52 34V4M-34 34V8M26 34V8M42 34V4" stroke="#5b6472" stroke-width="9" stroke-linecap="round"/><path d="M-60 0C-62-26-30-26 0-24 24-24 38-34 50-26 56-4 40 12 6 12-28 14-56 14-60 0Z" fill="#77808e"/><path d="M34-24L42-52 54-40 66-50 66-32 84-22 82-12 62-8 44-12Z" fill="#77808e"/><path d="M-58-6L-76 14" stroke="#77808e" stroke-width="8" stroke-linecap="round"/><circle cx="60" cy="-28" r="3" fill="#2a2430"/>';
const signs = [at(0, 0, copperAxe, 1.05), at(0, 40, pyramid(130, 84)), wolf, at(0, 0, temples, 1.1), at(0, 6, coin("augustus"), 1.15), at(0, 6, crown, 1.25), at(0, 56, phone(62, 112))];
const names = ["um 3300 v. Chr.", "um 3000 v. Chr.", "753 v. Chr.", "um 450 v. Chr.", "27 v. Chr.", "800 n. Chr.", "2026 n. Chr."];
export const timeline: Picture = {
	label: "Ein Zeitstrahl: links die Jahre vor Christus, rechts die Jahre nach Christus, dazwischen ein roter Strich für Christi Geburt",
	art: `<rect width="800" height="400" fill="#f3efe4"/><path d="M0 250H${line(0)}V400H0Z" fill="#d9e5f2"/><path d="M${line(0)} 250H800V400H${line(0)}Z" fill="#f9e6c4"/>
	<path d="M20 262H780M766 248L784 262 766 276" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${[-3000, -2000, -1000, 1000, 2000].map((y) => `<path d="M${line(y)} 250V274" stroke="${INK}" stroke-width="4"/>`).join("")}
	${label(150, 366, "v. Chr.", "#fffdf6", BLUE, 38)}${label(660, 366, "n. Chr.", "#fffdf6", BROWN, 38)}
	${YEARS.map((year, i) => {
		const x = line(year);
		const zero = line(0);
		const back = year < 0;
		const near = Math.abs(x - zero) < 40;
		return when(
			String(i),
			`${near ? "" : `<path d="M${zero} 308H${x + (back ? 12 : -12)}M${x + (back ? 26 : -26)} 294L${x} 308 ${x + (back ? 26 : -26)} 322" stroke="${back ? BLUE : "#b9770e"}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}<path d="M${x} 262V214" stroke="${RED}" stroke-width="6"/><circle cx="${x}" cy="262" r="13" fill="${RED}" stroke="#fff" stroke-width="4"/>${at(Math.max(100, Math.min(690, x)), 154, signs[i], 1.2)}${label(Math.max(200, Math.min(600, x)), 44, names[i], "#fffdf6", back ? BLUE : BROWN, 52)}`,
		);
	}).join("")}
	<path d="M${line(0)} 226V330" stroke="${RED}" stroke-width="8"/>${when("geburt", `<path d="M${line(0)} 226V150" stroke="${RED}" stroke-width="5"/>${label(line(0), 122, "Christi Geburt", "#fffdf6", RED, 42)}<path d="M${line(0) - 60} 308H60M84 290L58 308 84 326" stroke="${BLUE}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${line(0) + 26} 308H740M716 290L742 308 716 326" stroke="#b9770e" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)}`,
};
/** Centuries as boxes: looks c1 to c8 and v0 (before) or v1 (after Christ). */
export const centuries: Picture = {
	label: "Eine Kiste mit acht Fächern, jedes Fach ist ein Jahrhundert; ein Fach steht offen und zeigt, von wann bis wann es reicht",
	art: `<rect width="800" height="400" fill="#efe6d2"/><path d="M20 150H780V330H20Z" fill="#8a5a32"/>${when("v0", `<path d="M20 150H780V330H20Z" fill="#4f7396"/>${label(140, 56, "v. Chr.", BLUE, "#fff", 46)}<path d="M740 112H300M326 92L298 112 326 132" stroke="${BLUE}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)}${when("v1", `<path d="M20 150H780V330H20Z" fill="#b9833a"/>${label(140, 56, "n. Chr.", BROWN, "#fff", 46)}<path d="M300 112H740M714 92L742 112 714 132" stroke="${BROWN}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)}
	${many(8, (i) => {
		const before = 76 + (7 - i) * 93;
		const after = 76 + i * 93;
		const box = (x: number, side: string) => `${at(x, 240, `<rect x="-42" y="-76" width="84" height="152" rx="8" fill="#fffdf6" opacity=".55"/>${text(`${i + 1}.`, 46, "#5c4632")}`)}${when(`${side}+c${i}`, at(x, 240, `<rect x="-44" y="-94" width="88" height="172" rx="8" fill="#ffe08a" stroke="${RED}" stroke-width="7"/>${text(`${i + 1}.`, 60)}`))}`;
		return `${when("v0", box(before, "v0"))}${when("v1", box(after, "v1"))}`;
	})}
	${many(8, (i) => `${when(`v0+c${i}`, label(530, 56, `${(i + 1) * 100} bis ${i * 100 + 1} v. Chr.`, "#fffdf6", RED, 46))}${when(`v1+c${i}`, label(530, 56, `${i * 100 + 1} bis ${(i + 1) * 100} n. Chr.`, "#fffdf6", RED, 46))}`)}${label(400, 366, "Jahrhunderte", "#fffdf6", INK, 38)}`,
};

/* ---------- a history map ---------- */
const or = placed("orient", 0, -4, 1);
export const orientLand = shapes("orient", "land");
export const orientOn = or.on;
export const sea = "#bfe0f0";
export const orientBase = (soil = "#efe4c8"): string =>
	`<rect width="800" height="400" fill="${sea}"/>${or.put(land(orientLand, soil, soil, 1.2))}`;
export const trail = (stops: [number, number][]): string =>
	`M${stops.map(([lon, lat]) => or.on(lon, lat).join(" ")).join("L")}`;
/** Out to the Indus and back; a rough line, only for orientation. */
export const OUT: [number, number][] = [[22.5, 40.8], [26.6, 40.2], [27.4, 37.9], [32, 39.4], [36.2, 36.8], [35.2, 33.3], [31.2, 30.1], [30, 31.1], [34.6, 31.6], [38, 35.4], [43.3, 36.4], [44.4, 32.5], [48.2, 32.2], [52.9, 29.9], [51, 35.4], [59, 36.5], [62.2, 34.4], [65.7, 31.6], [69, 35], [66.9, 36.8], [68.5, 34.6], [72.8, 33.7], [74.8, 31.6]];
export const BACK: [number, number][] = [[74.8, 31.6], [71, 29], [68, 25.4], [62.5, 26], [57, 28], [52.9, 29.9], [48.2, 32.2], [44.4, 32.5]];
const arrowHead = (x: number, y: number, turn: number, colour: string): string =>
	at(x, y, `<path d="M-24-16L2 0-24 16" stroke="${colour}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, 1, turn);
const CITIES: [number, number][] = [[29.9, 31.2], [62.2, 34.4], [65.7, 31.6], [69.6, 40.3], [71.5, 29.2]];
export const historyMap: Picture = {
	label: "Eine Geschichtskarte mit Titel, Legende und Maßstab: Ein roter Pfeil führt von Makedonien nach Ägypten, weiter nach Babylon und bis an den Indus",
	art: `${orientBase()}<path d="${trail(OUT)}" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round" opacity=".7"/><path d="${trail(OUT)}" fill="none" stroke="${RED}" stroke-width="7" stroke-linejoin="round"/>${arrowHead(...or.on(74.8, 31.6), 40, RED)}<path d="${trail(BACK)}" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/>
	${CITIES.map(([lon, lat]) => at(...or.on(lon, lat), `<circle r="8" fill="${INK}" stroke="#fff" stroke-width="3"/>`)).join("")}
	<path d="M0 0H800V60H0Z" fill="#fffdf6"/><path d="M0 60H800" stroke="${INK}" stroke-width="4"/>${at(400, 32, text("Der Zug Alexanders 334 bis 323 v. Chr.", 38))}
	<path d="M12 262H282V388H12Z" fill="#fffdf6" stroke="${INK}" stroke-width="4"/><path d="M28 296H76" stroke="${RED}" stroke-width="8"/>${at(172, 296, text("Heerweg", 35))}<circle cx="52" cy="352" r="10" fill="${INK}"/>${at(174, 352, text("neue Stadt", 35))}
	<path d="M600 372H784V388H600Z" fill="#fffdf6" stroke="${INK}" stroke-width="4"/><path d="M600 372H692V388H600Z" fill="${INK}"/>${at(692, 346, text("2000 km", 36))}
	${when("titel", `<rect x="6" y="4" width="788" height="54" rx="8" fill="none" stroke="${GREEN}" stroke-width="8"/>`)}${when("legende", `<rect x="8" y="258" width="278" height="134" rx="8" fill="none" stroke="${GREEN}" stroke-width="8"/>`)}${when("mass", `<rect x="590" y="318" width="204" height="78" rx="8" fill="none" stroke="${GREEN}" stroke-width="8"/>`)}${when("weg", `<path d="${trail(OUT)}" fill="none" stroke="#ffd24a" stroke-width="7" stroke-linejoin="round" stroke-dasharray="14 12"/>`)}${when("weg name", `${label(190, 100, "Makedonien", "#fffdf6", INK, 35)}${label(...or.on(41, 28), "Babylon", "#fffdf6", INK, 35)}${label(...or.on(70, 38.4), "Indus", "#fffdf6", INK, 35)}`)}`,
};
/** A diagram is read from the top: who does what to whom. */
export const diagram: Picture = {
	label: "Ein Schaubild von oben nach unten: Der Pharao ernennt Beamte, die Beamten kontrollieren die Bauern, die Bauern liefern Abgaben",
	art: `<rect width="800" height="400" fill="#f3efe4"/>${[["Pharao", 62, "#e0a92e"], ["Beamte", 200, "#c98a5a"], ["Bauern", 338, "#8fb35f"]].map(([name, y, colour]) => at(260, Number(y), `<rect x="-120" y="-38" width="240" height="76" rx="12" fill="${colour}"/>${text(String(name), 46)}`)).join("")}
	<path d="M230 104V156M214 140L230 160 246 140M230 242V294M214 278L230 298 246 278" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${label(552, 130, "ernennt", "#fffdf6", RED, 40)}${label(552, 268, "kontrolliert", "#fffdf6", RED, 40)}<path d="M420 130H262M420 268H262" stroke="${RED}" stroke-width="3" stroke-dasharray="8 7"/>${person("pharaoh", 716, 180, 0.78)}${person("peasant", 716, 384, 0.78)}`,
};

/* ---------- from the find to the story ---------- */
const ice = '<path d="M0 0H800V400H0Z" fill="#a9d3ea"/><path d="M0 170L110 54 196 142 300 30 420 160 540 66 640 158 720 90 800 150V260H0Z" fill="#fff"/><path d="M300 30L262 118 300 100 336 128ZM540 66L508 130 544 116 574 140Z" fill="#bcd6e6"/><path d="M0 236C160 206 330 250 480 224S700 206 800 230V400H0Z" fill="#e6f2f8"/><path d="M0 330C200 304 520 346 800 316V400H0Z" fill="#cfe2ec"/>';
/** The find itself is shown as an outline only. */
const lying = '<path d="M-118 8C-112-14-88-18-70-10L-8-20C22-26 52-20 70-8L122-2 120 12 60 16-6 14-72 18Z" fill="#7a5a44"/><circle cx="-104" cy="-2" r="17" fill="#6b4d3a"/>';
export const discovery: Picture = {
	label: "Fundstelle in den Alpen: erst ein Toter im Eis, dann ein Messgitter mit Forschenden, dann das Labor, zuletzt der Mann aus dem Eis, wie er gelebt haben könnte",
	art: `${when("0 1", ice)}${when("0", `${at(420, 320, lying)}<path d="M286 306C330 268 520 268 556 306 560 340 520 348 420 348S282 340 286 306Z" fill="#dff0f8" opacity=".6"/>${person("worker", 130, 372, 0.92, { right: [54, -118, 84, -112] })}${person("nurse", 214, 380, 0.88, { mood: "talk" })}`)}
	${when("1", `${at(420, 316, lying)}${at(536, 270, copperAxe, 0.75, 70)}<g stroke="#fffdf6" stroke-width="4" fill="none"><path d="M260 236H620V366H260ZM350 236V366M440 236V366M530 236V366M260 300H620"/></g><path d="M260 386H620" stroke="${RED}" stroke-width="8" stroke-dasharray="45 45"/><path d="M305 386H620" stroke="${INK}" stroke-width="8" stroke-dasharray="45 45"/>${person("moser", 150, 380, 0.96, { right: [54, -104, 70, -96], holds: '<path d="M54-122H96V-74H54Z" fill="#fffdf6" stroke="#8a5a32" stroke-width="5"/><path d="M62-110H88M62-98H88M62-86H80" stroke="#5b6472" stroke-width="4"/>' })}${person("worker", 706, 380, 0.96, { left: [-50, -112, -70, -120], holds: '<path d="M-96-138H-52V-106H-96Z" fill="#2f3a4a"/><circle cx="-74" cy="-122" r="11" fill="#cfe8f4"/>' })}`)}
	${when("2", `${indoor("#dcebf1", "#b9c3cc", "#8a94a0")}${at(300, 180, `<rect x="-230" y="-130" width="460" height="250" rx="12" fill="#1f2d45"/><g stroke="#cfe0ee" stroke-width="9" stroke-linecap="round" fill="none"><path d="M-10-104V96M-10-96C-60-104-120-92-150-60M-10-96C40-104 100-92 130-60"/><path d="M-10-62C-70-70-116-44-112-6M-10-32C-64-38-104-14-100 24M-10 0C-58-4-90 16-86 50M-10-62C50-70 96-44 92-6M-10-32C44-38 84-14 80 24M-10 0C38-4 70 16 66 50"/><path d="M-150-60C-170-20-176 30-172 84M130-60C150-20 156 30 152 84"/></g><path d="M100-52L128-70 122-38Z" fill="#ff8f2a" stroke="#fff" stroke-width="3"/><circle cx="116" cy="-54" r="36" fill="none" stroke="#ff8f2a" stroke-width="7"/>`)}${person("nurse", 646, 382, 1.02, { left: [-54, -124, -84, -140] })}`)}
	${when("3", `${outdoor("#9fcbe6", "#eaf3ee", "#a9c98c", "#86b066")}<path d="M0 214L120 90 210 180 330 66 460 206Z" fill="#fff"/><path d="M330 66L296 128 332 114 362 140Z" fill="#bcd6e6"/>${person("oetzi", 420, 384, 1.35, { right: [48, -110, 58, -96], left: [-46, -110, -58, -120], holds: '<path d="M58-30C54-80 56-130 62-160" stroke="#8a5a2b" stroke-width="7" fill="none"/><path d="M60-166L92-172C96-162 94-148 88-142L62-150Z" fill="#c8693c" stroke="#8f4322" stroke-width="2.500"/><path d="M-58-20C-86-90-84-150-58-214" stroke="#8a5a2b" stroke-width="5" fill="none"/><path d="M-58-20V-214" stroke="#efe6d2" stroke-width="2"/>' })}${at(120, 380, tree("#3f7f3f", 0.9))}`)}
	${when("0", label(600, 44, "1991: ein Fund im Eis", "#fffdf6", INK, 38))}${when("1", label(600, 44, "sichern und messen", "#fffdf6", INK, 38))}${when("2", label(640, 44, "untersuchen", "#fffdf6", INK, 38))}${when("3", label(650, 44, "deuten", "#fffdf6", INK, 38))}`,
};
/** Five finds of the man in the ice, laid out on a table. */
export const gear: Picture = {
	label: "Funde auf einem Tisch: Kupferbeil, Pfeilspitze, Schuh mit Heu, Getreidekörner und Bogen",
	art: `<rect width="800" height="400" fill="#e8dcc4"/><path d="M30 40H770V360H30Z" fill="#fffaf0" stroke="#c9b98f" stroke-width="6"/>${at(140, 190, copperAxe, 1.5)}${at(300, 200, '<path d="M0-40L18 6 0-6-18 6Z" fill="#9aa6b2" stroke="#6b7682" stroke-width="4"/><path d="M0-8V40" stroke="#8a5a2b" stroke-width="7"/>', 1.4)}${at(450, 210, '<path d="M-54-30C-30-46-4-40 10-14 30-4 54 0 56 18 54 32 20 34-50 32-60 20-60-10-54-30Z" fill="#9a6a3c"/><path d="M-44-36l-10-20M-32-40l-4-22M-20-42l4-20M-8-38l12-16" stroke="#d8b84a" stroke-width="5" stroke-linecap="round"/><path d="M-20-10L24 8M-30 2L30 22" stroke="#6b4526" stroke-width="4"/>', 1.3)}${at(606, 214, many(9, (i) => `<ellipse cx="${-30 + (i % 3) * 28}" cy="${-22 + Math.floor(i / 3) * 24}" rx="11" ry="7" fill="#d8a83c" stroke="#9c7430" stroke-width="2.500" transform="rotate(${i * 37} ${-30 + (i % 3) * 28} ${-22 + Math.floor(i / 3) * 24})"/>`), 1.15)}${at(716, 204, '<path d="M-10-110C34-50 34 50-10 110" stroke="#8a5a2b" stroke-width="9" fill="none"/><path d="M-10-110V110" stroke="#5c4632" stroke-width="3"/>')}
	${([["beil", 140, "Kupferbeil"], ["pfeil", 304, "Pfeilspitze"], ["schuh", 452, "Schuh"], ["korn", 606, "Körner"], ["bogen", 706, "Bogen"]] as const).map(([id, x, name]) => when(id, label(x, id === "pfeil" || id === "korn" ? 84 : 330, name, "#fffdf6", INK, 35))).join("")}`,
};

/* ---------- books and films ---------- */
const mini = (x: number, y: number, art: string, ring = false): string =>
	at(x, y, `<rect x="-84" y="-108" width="168" height="216" rx="8" fill="#fffdf6" stroke="${ring ? RED : "#b9ae96"}" stroke-width="${ring ? 9 : 4}"/>${art}`);
const lines = (n: number, y = -60): string =>
	many(n, (i) => `<path d="M-64 ${y + i * 22}H${i % 3 === 2 ? 30 : 64}" stroke="#8a94a0" stroke-width="6" stroke-linecap="round"/>`);
const PAGES: [name: string, art: string][] = [
	["Inhalt", `${many(5, (i) => `<path d="M-64 ${-64 + i * 32}H20" stroke="#5b6472" stroke-width="8" stroke-linecap="round"/><path d="M48 ${-64 + i * 32}H66" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>`)}`],
	["Text", lines(8, -72)],
	["Material", `<path d="M-64-72H64V20H-64Z" fill="#bfe0f0"/>${at(0, 20, pyramid(110, 72))}${at(-40, 60, text("M1", 40, RED))}<path d="M4 52H64M4 72H40" stroke="#8a94a0" stroke-width="6"/>`],
	["Register", `${["P", "Q", "R"].map((letter, i) => `${at(-46, -60 + i * 58, text(letter, 40, BLUE))}<path d="M-14 ${-70 + i * 58}H64M-14 ${-50 + i * 58}H50" stroke="#8a94a0" stroke-width="6"/>`).join("")}`],
];
export const textbook: Picture = {
	label: "Vier Seiten aus einem Geschichtsbuch: Inhaltsverzeichnis, Autorentext, Material mit Bild und das Register mit Stichwörtern",
	art: `<rect width="800" height="400" fill="#e3d3b4"/><path d="M0 320H800V400H0Z" fill="#c9a97a"/>${PAGES.map(([, art], i) => `${mini(110 + i * 193, 176, art)}${when(String(i + 1), mini(110 + i * 193, 176, art, true))}`).join("")}${PAGES.map(([name], i) => label(110 + i * 193, 340, name, "#fffdf6", INK, 35)).join("")}`,
};
/** A film set; five things to check. */
export const film: Picture = {
	label: "Ein Filmset am Fuß einer halbfertigen Pyramide: Arbeiter ziehen einen Steinblock auf einem Schlitten, eine Bäckerei steht daneben, ein Vorarbeiter schreit, der Pharao klatscht, vorn eine Kamera",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${sun(70, 60, 28)}<path d="M0 230C200 214 520 226 800 212V400H0Z" fill="#e9c884"/><path d="M230 226L360 90H470L600 226Z" fill="#e2b866"/><path d="M262 194H568M296 158H534M330 122H500" stroke="#bf8f3a" stroke-width="5"/>
	${at(300, 330, sledge, 0.95)}<path d="M384 306C420 296 440 292 470 290" stroke="#c9a566" stroke-width="6" fill="none"/>${person("peasant", 478, 356, 0.76, { left: [-42, -92, -20, -80] })}${person("peasant", 540, 360, 0.76, { left: [-42, -92, -34, -80] })}
	${at(700, 280, '<path d="M-74 0V-76H74V0Z" fill="#c99a5e"/><path d="M-82-76H82V-90H-82Z" fill="#a87a44"/><path d="M-30 0V-44A30 26 0 0 1 30-44V0Z" fill="#4a3222"/><path d="M-20-6C-10-26 10-26 20-6Z" fill="#f28a22"/><g fill="#e0b060"><ellipse cx="-54" cy="-22" rx="14" ry="9"/><ellipse cx="54" cy="-22" rx="14" ry="9"/></g>')}
	${person("worker", 124, 352, 0.86, { mood: "talk", right: [52, -128, 74, -150] }).replace("#6a7f4a", "#eadfc4").replace("#4d6033", "#b59a6a")}${person("pharaoh", 640, 384, 0.72, { left: [-30, -100, -4, -96], right: [30, -100, 6, -96] })}
	${at(120, 400, '<path d="M-30 0L0-60 30 0M0-60V0" stroke="#2a2430" stroke-width="9" fill="none"/><path d="M-44-104H34V-56H-44Z" fill="#2a2430"/><circle cx="-24" cy="-118" r="18" fill="#2a2430"/><circle cx="14" cy="-118" r="18" fill="#2a2430"/><path d="M34-92L62-104V-56L34-68Z" fill="#5b6472"/>')}
	${([["schlitten", 306, 214, true], ["baeck", 700, 156, true], ["streit", 128, 146, false], ["klatsch", 640, 214, false]] as const).map(([id, x, y, real]) => when(id, at(x, y, `<circle r="30" fill="#fffdf6" stroke="${real ? GREEN : RED}" stroke-width="6"/>${real ? tick() : cross()}`))).join("")}`,
};

/* ---------- telling a story ---------- */
/** A drawing of a village with three things that do not belong there. */
export const comic: Picture = {
	label: "Gezeichnetes Dorf um 5000 vor Christus mit Langhaus, Feld und Ziegen; ein Mann trägt einen Eisenhelm, ein Kind liest ein Buch, neben dem Haus lehnt ein Fahrrad",
	art: `${outdoor("#a9d6ec", "#f3f0dc", "#a9cf8c", "#8bbd68")}${sun(720, 58, 26)}${at(560, 66, cloud(), 0.7)}${at(290, 252, longhouse, 1.05)}${many(18, (i) => wheat(560 + (i % 9) * 26, 262 + Math.floor(i / 9) * 22, 26))}
	${at(470, 372, goat("#f1e6d0"))}${at(420, 384, goat("#a8794c"))}
	${person("farmer", 120, 384, 0.86, { seated: true, left: [-44, -92, -62, -66], right: [20, -84, -54, -62] })}${at(66, 384, '<path d="M-40 0C-44-44 44-44 40 0Z" fill="#a89c88"/><ellipse cy="-36" rx="22" ry="10" fill="#cfc4b0"/>')}
	${at(330, 392, `${person("gatherer", -30, 0, 0.5, { right: [44, -130, 54, -150] })}${person("farmer", 40, 0, 0.46, { left: [-44, -130, -54, -150] })}`)}
	${person("hunter", 690, 384, 0.98, { left: [-42, -96, -30, -76] })}${when("!helm", at(690, 227, '<path d="M-30 4C-34-44 34-44 30 4L22 0V22H12V2H-12V22H-22V0Z" fill="#8a94a0" stroke="#5b6472" stroke-width="4"/><path d="M0-34V6" stroke="#5b6472" stroke-width="5"/>'))}
	${person("farmer", 570, 388, 0.66, { left: [-30, -92, -14, -84], right: [30, -92, 14, -84] })}${when("!buch", at(570, 332, '<path d="M-28-14C-16-20-6-18 0-12 6-18 16-20 28-14V14C16 8 6 10 0 16-6 10-16 8-28 14Z" fill="#fffdf6" stroke="#b8332a" stroke-width="5"/>'))}${when("buch", at(570, 334, '<path d="M-16 0H16" stroke="#9aa6b2" stroke-width="10" stroke-linecap="round"/>'))}
	${when("!rad", at(196, 256, '<g fill="none" stroke="#2a2430" stroke-width="5"><circle cx="-32" cy="-24" r="22"/><circle cx="34" cy="-24" r="22"/></g><path d="M-32-24L-8-58H22L34-24M-8-58L4-24H-32M4-24L22-58M22-58L26-70H38M-14-62H0" fill="none" stroke="#b8332a" stroke-width="5" stroke-linejoin="round"/>'))}${when("rad", at(190, 256, pot, 0.9))}
	${when("mahl", at(66, 206, `<circle r="26" fill="#fffdf6" stroke="${GREEN}" stroke-width="6"/>${tick("#2f9a4c", 0.8)}`))}${when("spiel", at(334, 268, `<circle r="26" fill="#fffdf6" stroke="${GREEN}" stroke-width="6"/>${tick("#2f9a4c", 0.8)}`))}`,
};
/** A storyboard: evidence becomes a scene. */
export const storyboard: Picture = {
	label: "Links Belege: Pfostenlöcher, Mahlstein, Tonscherben; in der Mitte ein Pfeil; rechts ein Comicbild mit einer sprechenden Bäuerin",
	art: `<rect width="800" height="400" fill="#efe6d2"/>${at(190, 200, board(330, 330))}${at(120, 120, '<path d="M-58-40H58V40H-58Z" fill="#7a5236"/><g fill="#4a3222"><circle cx="-34" cy="-16" r="10"/><circle cy="-16" r="10"/><circle cx="34" cy="-16" r="10"/><circle cx="-34" cy="18" r="10"/><circle cy="18" r="10"/><circle cx="34" cy="18" r="10"/></g>')}${at(262, 128, '<path d="M-50 24C-50-8 50-8 50 24Z" fill="#a89c88"/><ellipse cy="-6" rx="22" ry="10" fill="#cfc4b0"/>')}${at(130, 290, `${at(-24, 20, pot, 0.9)}`)}${at(256, 280, handaxe, 0.9)}<path d="M372 200H438M418 178L442 200 418 222" stroke="${RED}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
	<g transform="translate(460 40)"><path d="M0 0H316V320H0Z" fill="#cfe8f4" stroke="${INK}" stroke-width="7"/><path d="M4 220C90 206 210 210 312 222V316H4Z" fill="#94bd6c"/>${at(210, 230, longhouse, 0.62)}${person("farmer", 90, 306, 0.95, { mood: "talk" })}${at(206, 60, `<rect x="-94" y="-40" width="188" height="80" rx="26" fill="#fff"/><path d="M-60 34L-92 66-28 38Z" fill="#fff"/>${text("Regen!", 44)}`)}${at(228, 306, fire, 0.9)}</g>`,
};
/** A trench of the dig with its tools, for the last picture of the methods. */
export const trench: Picture = {
	label: "Ein Grabungsschnitt mit drei Erdschichten; unten liegt ein Topf, in der Mitte eine Münze, oben eine Dose",
	art: `<rect width="800" height="400" fill="#bfe0f0"/><path d="M0 70H800V170H0Z" fill="#8a6242"/><path d="M0 170H800V280H0Z" fill="#b0794a"/><path d="M0 280H800V400H0Z" fill="#6d5646"/><path d="M0 58H800V76H0Z" fill="#7fb35f"/>${at(200, 128, '<path d="M-24-28H24V28H-24Z" fill="#c9ced6"/><path d="M-24-14H24V14H-24Z" fill="#b8332a"/><ellipse cy="-28" rx="24" ry="8" fill="#e6eaee"/>')}${at(200, 226, coin("plain"), 0.8)}${at(200, 372, pot, 1.2)}${at(690, 130, trowel, 1.4, 40)}${label(470, 122, "jung", "#fffdf6", INK, 40)}${label(470, 226, "älter", "#fffdf6", INK, 40)}${label(470, 340, "am ältesten", "#fffdf6", INK, 40)}`,
};
