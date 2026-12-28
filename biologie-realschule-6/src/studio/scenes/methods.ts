// Lernbereich 1: how the camp asks questions and checks what it finds.
import { figure } from "../people";
import { blackbird, duck, frog, lizard } from "./fauna";
import { BLUE, BROWN, GREEN, INK, label, line, RED } from "./ink";
import { batFlying, bean, seed } from "./nature";
import { at, move, type Picture, since, when } from "./picture";
import { cross, indoor, pane, sheet, text, tick } from "./props";

const PAPER = "#fffdf6";
const RIM = "#8fb0bd";

/* ---------- 1 a fair test with twenty beans ---------- */
/** A glass dish seen from the front, 300 wide; the paper is wet or dry. */
export const dish = (paper: string, inside = ""): string =>
	`<ellipse cy="14" rx="152" ry="38" fill="#fff" stroke="${RIM}" stroke-width="6"/><ellipse cy="8" rx="132" ry="28" fill="${paper}"/>${inside}`;
const ten = (draw: (i: number) => string): string =>
	Array.from({ length: 10 }, (_, i) => at(-92 + (i % 5) * 46 + (i > 4 ? 6 : 0), i > 4 ? 20 : -2, draw(i))).join("");
const WET = "#a9d6ec";
const DRY = "#f1e4c4";
const SLEEPERS = [3, 7];
export const twoDishes: Picture = {
	label: "Zwei gleiche Glasschalen mit je zehn Bohnensamen, links auf feuchtem und rechts auf trockenem Papier",
	art: `${indoor("#dcecdf", "#c99a63", "#9a6b3c")}${at(325, 40, pane(150, 120))}
	${at(210, 300, dish(DRY))}${when("2 3", at(210, 300, dish(WET)))}${at(590, 300, dish(DRY))}
	${when("0", `<g>${Array.from({ length: 20 }, (_, i) => at(340 + (i % 5) * 30, 344 + Math.floor(i / 5) * 14, seed("#b0563c", 0.9))).join("")}</g>${label(400, 196, "20 Samen")}`)}
	${when("1 2", `${at(210, 300, ten(() => seed()))}`)}${since(1, at(590, 300, ten(() => seed())))}
	${when("3", at(210, 300, ten((i) => (SLEEPERS.includes(i) ? seed() : `${seed()}${at(0, -4, bean(60 + ((i * 13) % 24), (i % 3) * 7 - 7, 1))}`))))}
	${when("2", `<g fill="#4f9fd0">${[150, 200, 250].map((x, i) => `<path d="M${x} ${214 + (i % 2) * 18}c-11 16-13 23 0 29 13-6 11-13 0-29Z"/>`).join("")}</g><path d="M120 130h84l52-34" fill="none" stroke="#5b7fa8" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><path d="M92 116h62v70H92Z" fill="#5b7fa8"/><path d="M92 128C60 124 60 172 92 170" fill="none" stroke="#5b7fa8" stroke-width="9"/>`)}
	${since(2, `${label(210, 364, "feucht", PAPER, BLUE)}${label(590, 364, "trocken", PAPER, BROWN)}`)}
	${when("3", `${label(400, 44, "Tag 5")}${label(210, 118, "8 von 10", PAPER, GREEN)}${label(590, 200, "0 von 10", PAPER, RED)}`)}`,
};
/** Two set-ups to compare; the right one can be changed in three ways. */
const card = (x: number, name: string): string =>
	`<rect x="${x - 180}" y="16" width="360" height="368" rx="16" fill="${PAPER}" stroke="#cfc3a8" stroke-width="4"/>${line(name, x - 160, 62, INK, 38)}`;
const thermo = (level: number, colour: string): string =>
	`<rect x="-9" y="-70" width="18" height="88" rx="9" fill="#fff" stroke="#8a9aa8" stroke-width="4"/><path d="M0 24V${-level}" stroke="${colour}" stroke-width="8" stroke-linecap="round"/><circle cy="26" r="15" fill="${colour}"/>`;
const cress = '<ellipse rx="7" ry="4.500" fill="#8a5a34"/>';
export const fairSet: Picture = {
	label: "Zwei Ansätze nebeneinander: links feuchtes Papier, 20 Grad und Bohnen, rechts ein Ansatz zum Einstellen",
	art: `<rect width="800" height="400" fill="#dcecdf"/>${card(200, "Ansatz A")}${card(600, "Ansatz B")}
	${at(184, 234, dish(WET, ten(() => seed())), 0.95)}${at(340, 122, thermo(46, "#d2423a"))}${text("20 °C", 36, INK, 'x="256" y="126"')}
	${when("w0", at(584, 234, dish(WET), 0.95))}${when("w1", at(584, 234, dish(DRY), 0.95))}
	${when("s0", at(584, 234, ten(() => seed()), 0.95))}${when("s1", at(584, 234, ten(() => cress), 0.95))}
	${when("t0", `${at(740, 122, thermo(46, "#d2423a"))}${text("20 °C", 36, INK, 'x="656" y="126"')}`)}${when("t1", `${at(740, 122, thermo(2, "#2f6db5"))}${text("5 °C", 36, INK, 'x="666" y="126"')}`)}
	${text("feucht · Bohne", 38, GREEN, 'x="200" y="340"')}
	${when("w0+s0", text("feucht · Bohne", 38, GREEN, 'x="600" y="340"'))}${when("w1+s0", text("trocken · Bohne", 38, BROWN, 'x="600" y="340"'))}${when("w0+s1", text("feucht · Kresse", 38, GREEN, 'x="600" y="340"'))}${when("w1+s1", text("trocken · Kresse", 38, BROWN, 'x="600" y="340"'))}`,
};

/* ---------- 2 through the microscope ---------- */
const skin = (() => {
	let walls = "";
	let cores = "";
	for (let r = -10; r <= 10; r++) {
		walls += `M-300 ${r * 30}H300`;
		for (let k = -4; k <= 4; k++) {
			const x = k * 74 + (r % 2 ? 37 : 0);
			walls += `M${x} ${r * 30}v30`;
			cores += `M${x + 20 + ((k * 17 + r * 11) % 24)} ${r * 30 + 15}h.1`;
		}
	}
	return `<path d="${walls}" stroke="#b98f4a" stroke-width="2.600" fill="none"/><path d="${cores}" stroke="#a0562f" stroke-width="8" stroke-linecap="round"/>`;
})();
const EYE = [600, 196, 158] as const;
export const scope: Picture = {
	label: "Ein Mikroskop auf dem Tisch; rechts der runde Blick hindurch auf eine Zwiebelhaut",
	art: `<rect width="800" height="400" fill="#f4eed6"/>
	${move(`o0:${EYE[0]},${EYE[1]},0.62 o1:${EYE[0]},${EYE[1]},1.55 o2:${EYE[0] - 100},${EYE[1] - 82},6.2`, skin)}
	${when("p1", `<rect x="420" y="20" width="380" height="360" fill="#4a3a22" opacity=".9"/><path d="M430 120Q560 60 780 150M430 250Q600 190 780 290" stroke="#2a2012" stroke-width="42" fill="none" opacity=".5"/>`)}
	<path fill-rule="evenodd" d="M-9-9H809V409H-9ZM${EYE[0] + EYE[2]} ${EYE[1]}a${EYE[2]} ${EYE[2]} 0 1 0-${EYE[2] * 2} 0 ${EYE[2]} ${EYE[2]} 0 1 0 ${EYE[2] * 2} 0Z" fill="#dbe9ee"/><rect y="366" width="800" height="34" fill="#b98555"/>
	<circle cx="${EYE[0]}" cy="${EYE[1]}" r="${EYE[2]}" fill="none" stroke="#26304a" stroke-width="14"/>
	<path d="M276 58C340 30 400 60 446 100" fill="none" stroke="#7d8fa3" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round"/>
	<path d="M164 326L148 254H200L184 326Z" fill="#fff2a8" opacity=".9"/><path d="M196 72H240C314 94 322 240 284 348H228C260 240 252 156 196 138Z" fill="#3d5f80"/><rect x="72" y="342" width="232" height="28" rx="10" fill="#274058"/><rect x="146" y="322" width="56" height="22" rx="8" fill="#274058"/><ellipse cx="174" cy="322" rx="19" ry="6" fill="#ffe07a"/>
	<rect x="148" y="58" width="52" height="90" rx="6" fill="#5a80a5"/><rect x="155" y="20" width="38" height="44" rx="6" fill="#274058"/><rect x="150" y="16" width="48" height="11" rx="5" fill="#141a2c"/><path d="M134 146H216L206 166H144Z" fill="#274058"/>
	${[24, 40, 58].map((h, i) => when(`o${i}`, `<path d="M160 166H188V${156 + h}L182 ${166 + h}H166L160 ${156 + h}Z" fill="#c5ccd6"/><rect x="160" y="172" width="28" height="7" fill="${["#d2423a", "#f2b632", "#3f8fd0"][i]}"/>`)).join("")}
	<path d="M66 240H272V254H66Z" fill="#274058"/><rect x="112" y="233" width="122" height="7" rx="2" fill="#a9d8ea"/>${when("p0", '<rect x="156" y="230" width="36" height="4" fill="#d9a53f"/>')}${when("p1", '<rect x="150" y="212" width="48" height="22" rx="5" fill="#c98a3a"/>')}
	<circle cx="276" cy="292" r="24" fill="#6f95b8"/><circle cx="276" cy="292" r="12" fill="#a9bfd2"/>`,
};

/* ---------- 3 a key with two ways at every step ---------- */
const box = (x: number, y: number, words: string, w = 290, h = 62): string =>
	at(x, y, `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="${PAPER}" stroke="#7a5638" stroke-width="5"/>${text(words, 38)}`);
const way = (d: string, looks: string): string =>
	`<path d="${d}" fill="none" stroke="#b79a72" stroke-width="9" stroke-linejoin="round"/>${when(looks, `<path d="${d}" fill="none" stroke="#e2552a" stroke-width="13" stroke-linejoin="round"/>`)}`;
export const keyTree: Picture = {
	label: "Ein Bestimmungsschlüssel als Weg: Federn? Wenn ja, Amsel. Wenn nein: Haut feucht? Ja führt zum Grasfrosch, nein zur Zauneidechse.",
	art: `<rect width="800" height="400" fill="#e3efd6"/><path d="M0 350Q200 330 400 346T800 340V400H0Z" fill="#a9d08c"/>
	${way("M400 62H130V210", "1")}${way("M400 62V172", "2 3")}${way("M400 172V300", "2")}${way("M400 172H660V262", "3")}
	${box(400, 50, "Federn?")}${box(400, 172, "Haut feucht?")}
	${text("ja", 38, GREEN, 'x="188" y="36"')}${text("nein", 38, RED, 'x="462" y="110"')}${text("ja", 38, GREEN, 'x="434" y="230"')}${text("nein", 38, RED, 'x="614" y="146"')}
	${at(130, 318, blackbird(), 0.92)}${at(400, 344, frog(), 0.78)}${at(640, 322, lizard(), 0.86)}
	${when("1", label(130, 362, "Amsel", PAPER, INK, 36))}${when("2", label(400, 364, "Grasfrosch", PAPER, INK, 36))}${when("3", label(650, 364, "Zauneidechse", PAPER, INK, 36))}`,
};
const END = (x: number, y: number, letter: string): string =>
	at(x, y, `<circle r="31" fill="#e2552a"/>${text(letter, 42, "#fff")}`);
export const fiveKey: Picture = {
	label: "Ein Schlüssel mit fünf Zielen: Federn ja führt zu A. Haare ja führt zu B. Flossen ja führt zu C. Haut feucht ja führt zu D, nein zu E.",
	art: `<rect width="800" height="400" fill="#e3efd6"/><path d="M400 46H700M400 138H700M400 230H700M400 322H700M250 46V322H100" fill="none" stroke="#b79a72" stroke-width="9"/>
	${[["Federn?", 46], ["Haare?", 138], ["Flossen?", 230], ["Haut feucht?", 322]].map(([words, y]) => `${box(250, Number(y), String(words), 270, 50)}${text("ja", 36, GREEN, `x="540" y="${Number(y) - 26}"`)}${END(700, Number(y), "ABCD"[(Number(y) - 46) / 92])}`).join("")}
	${[92, 184, 276].map((y) => text("nein", 36, RED, `x="302" y="${y}"`)).join("")}${text("nein", 36, RED, 'x="70" y="364"')}${END(62, 322, "E")}`,
};
export const blurred: Picture = {
	label: "Ein unscharfes Foto von einem braunen Tier im Gras; die Haut ist nicht zu erkennen",
	art: `${indoor("#dcecdf", "#c99a63", "#9a6b3c")}${at(300, 196, sheet(440, 300, `<g clip-path="inset(0)"><rect x="-200" y="-130" width="400" height="260" fill="#8fbf74"/><g style="filter:blur(13px)">${at(6, 74, frog("#8f6d3e", "#6a4d28"), 1.6)}<path d="M-190 60L-150-20-120 90M120 96L160-10 190 80" fill="#5f9a4c"/></g></g>`), 1, -3)}${label(300, 360, "Haut: nicht erkennbar", PAPER, RED, 36)}${at(640, 392, figure("romy", { mood: "think", right: [44, -96, 14, -140] }), 1.5)}`,
};

/* ---------- 4 a shoot in numbers ---------- */
const GX = (day: number): number => 356 + day * 76;
const GY = (cm: number): number => 334 - cm * 34;
const SERIES: [number, number][] = [[1, 2], [3, 4], [5, 7]];
const axes = `<path d="M356 70V334H782" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><g stroke="#c9d6d9" stroke-width="3">${[1, 2, 3, 4, 5, 6, 7].map((cm) => `<path d="M360 ${GY(cm)}H776"/>`).join("")}${[1, 2, 3, 4, 5].map((d) => `<path d="M${GX(d)} 330V84"/>`).join("")}</g>${[2, 4, 6].map((cm) => text(String(cm), 36, INK, `x="330" y="${GY(cm)}"`)).join("")}${[1, 2, 3, 4, 5].map((d) => text(String(d), 36, INK, `x="${GX(d)}" y="360"`)).join("")}`;
const dot = (day: number, cm: number): string =>
	`<circle cx="${GX(day)}" cy="${GY(cm)}" r="13" fill="#e2552a" stroke="#fff" stroke-width="4"/>`;
const ruler = `<rect x="196" y="84" width="50" height="250" fill="#f2c14a" stroke="#a87b1c" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((cm) => `<path d="M196 ${GY(cm)}h20" stroke="#6b4c10" stroke-width="4"/>`).join("")}`;
export const growth: Picture = {
	label: "Links ein Bohnenspross neben einem Lineal, rechts ein Liniendiagramm mit Tagen und Sprosslänge in Zentimetern",
	art: `<rect width="800" height="400" fill="#eef4ee"/><rect y="334" width="292" height="66" fill="#7a5638"/>${ruler}
	${when("0", at(120, 340, seed("#b0563c", 1.5)))}${[68, 136, 238].map((h, i) => when(i < 2 ? String(i + 1) : "3 4", at(120, 334, bean(h - 16, 0, i + 1)))).join("")}
	${[2, 4, 7].map((cm, i) => when(i < 2 ? String(i + 1) : "3 4", `<path d="M92 ${GY(cm)}H246" stroke="#e2552a" stroke-width="5" stroke-dasharray="3 9" stroke-linecap="round"/>`)).join("")}
	${axes}${text("cm", 36, BLUE, 'x="352" y="42"')}${text("Tag", 36, BLUE, 'x="358" y="364"')}
	${since(4, `<path d="M${SERIES.map(([d, cm]) => `${GX(d)} ${GY(cm)}`).join("L")}" fill="none" stroke="#2c7d42" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`)}
	${SERIES.map(([d, cm], i) => since(i + 1, dot(d, cm))).join("")}
	${SERIES.map(([, cm], i) => when(i < 2 ? String(i + 1) : "3 4", label(120, 40, `${cm} cm`, PAPER, GREEN))).join("")}`,
};
const PLOT_DAYS = [1, 2, 3, 4, 5];
const PLOT_CM = [1, 2, 3, 4, 5, 6, 7];
export const plot: Picture = {
	label: "Ein leeres Diagramm: unten die Tage 1 bis 5, links die Länge bis 7 Zentimeter; ein roter Punkt lässt sich setzen",
	art: `<rect width="800" height="400" fill="#eef4ee"/>${axes}${text("cm", 36, BLUE, 'x="352" y="42"')}${text("Tag", 36, BLUE, 'x="358" y="364"')}
	${at(142, 196, sheet(258, 330, `${line("Tabelle", -112, -112, INK, 38)}<path d="M-120-88H120M-10-88V130" stroke="#9aa3b5" stroke-width="4"/>${[["Tag", "cm"], ["1", "2"], ["3", "4"], ["5", "7"]].map(([a, b], i) => `${text(a, 38, i ? INK : BLUE, `x="-66" y="${-58 + i * 56}"`)}${text(b, 38, i ? INK : BLUE, `x="54" y="${-58 + i * 56}"`)}`).join("")}`))}
	${PLOT_DAYS.map((d, i) => when(`t${i}`, `<path d="M${GX(d)} 334V84" stroke="#2f6db5" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round"/>`)).join("")}
	${PLOT_CM.map((cm, i) => when(`l${i}`, `<path d="M360 ${GY(cm)}H770" stroke="#2c7d42" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round"/>${PLOT_DAYS.map((d, k) => when(`t${k}`, dot(d, cm))).join("")}`)).join("")}`,
};
export const advert: Picture = {
	label: "Links ein Werbeblatt für Wachstumswasser mit großen Versprechen, rechts ein Heft mit Tabelle, Namen und Datum",
	art: `${indoor("#dcecdf", "#c99a63", "#9a6b3c")}
	${at(210, 196, sheet(330, 330, `<rect x="-165" y="-165" width="330" height="78" fill="#e2552a"/>${text("Super!", 52, "#fff", 'y="-126"')}<g transform="translate(24 0)"><path d="M-26-60h52v26l26 34V136H-52V0L-26-34Z" fill="#7fc4e0" stroke="#3f7f9a" stroke-width="5"/><path d="M-52 40H52V98H-52Z" fill="#fff"/></g>${text("Turbo", 36, BLUE, 'x="24" y="69"')}${text("9 €", 48, RED, 'x="-102" y="-40" transform="rotate(-12 -102 -40)"')}`), 1, -4)}
	${at(590, 200, sheet(330, 330, `${line("Versuch 3", -140, -112, INK, 40)}<path d="M-140-84H140M-140-24H140M-140 32H140M-140 88H140M0-84V88" stroke="#9aa3b5" stroke-width="4"/>${text("mit", 38, INK, 'x="-70" y="-54"')}${text("ohne", 38, INK, 'x="70" y="-54"')}${text("7 cm", 38, GREEN, 'x="-70" y="4"')}${text("7 cm", 38, GREEN, 'x="70" y="4"')}${text("6 cm", 38, GREEN, 'x="-70" y="60"')}${text("7 cm", 38, GREEN, 'x="70" y="60"')}${line("R. Lang, 2026", -140, 136, BLUE, 38)}`), 1, 2)}`,
};

/* ---------- 5 a lamp by the pond ---------- */
const night = `<defs><linearGradient id="night" x2="0" y2="1"><stop stop-color="#1c2a4e"/><stop offset="1" stop-color="#41608a"/></linearGradient></defs><rect width="800" height="400" fill="url(#night)"/><circle cx="90" cy="60" r="28" fill="#f7efcf"/><g fill="#fff" opacity=".7"><circle cx="220" cy="40" r="3"/><circle cx="330" cy="76" r="3"/><circle cx="700" cy="44" r="3"/><circle cx="560" cy="30" r="3"/></g><path d="M0 262Q200 236 400 256T800 240V400H0Z" fill="#2f5a48"/><path d="M0 346C180 326 300 330 420 352S520 400 520 400H0Z" fill="#b9a67c"/><path d="M470 330C560 288 700 290 800 300V400H520C500 372 470 352 470 330Z" fill="#33688c"/>`;
const LAMP = [330, 344] as const;
const lamp = (shield: boolean, on: boolean): string =>
	`<path d="M${LAMP[0]} ${LAMP[1]}V130Q${LAMP[0]} 108 ${LAMP[0] - 26} 108H${LAMP[0] - 44}" fill="none" stroke="#8a97ab" stroke-width="9" stroke-linecap="round"/><path d="M${LAMP[0] - 78} 118Q${LAMP[0] - 54} 90 ${LAMP[0] - 30} 118Z" fill="#c5ccd6"/>${on ? `<circle cx="${LAMP[0] - 54}" cy="122" r="11" fill="#ffe89a"/>` : ""}${shield ? `<path d="M${LAMP[0] - 32} 112V148" stroke="#e2552a" stroke-width="9" stroke-linecap="round"/>` : ""}`;
const wide = `<path d="M276 124L60 372H620L700 300Z" fill="#ffe89a" opacity=".45"/>`;
const narrow = `<path d="M270 124L80 372H400L298 150Z" fill="#ffe89a" opacity=".5"/>`;
const brood = at(610, 332, `<path d="M-56 0C-60 24 60 24 56 0Z" fill="#8a6238"/>${at(0, 6, duck(), 0.62)}`);
const walker = at(170, 372, figure("wimmer"), 0.95);
export const pondLamp: Picture = {
	label: "Ein Weg am Teichufer bei Nacht: links geht ein Mensch, rechts brütet eine Ente am Wasser, dazwischen steht eine Lampe",
	art: `${night}${when("1", wide)}${when("2", narrow)}${walker}${brood}
	${when("0 3", lamp(false, false))}${when("1", lamp(false, true))}${when("2", lamp(true, true))}
	${when("0 2 3", `${at(520, 110, batFlying(), 0.8)}${at(660, 160, batFlying(), 0.55)}`)}
	${when("0", `${label(170, 156, "Weg", PAPER, INK, 38)}${label(640, 238, "Brutplatz", PAPER, INK, 38)}`)}
	${when("1", `${at(170, 160, tick("#8ce29a", 1.4))}${at(640, 226, cross("#ff8d7d", 1.4))}`)}${when("2", `${at(170, 160, tick("#8ce29a", 1.4))}${at(640, 226, tick("#8ce29a", 1.4))}${label(560, 52, "bis 22 Uhr", PAPER, INK, 38)}`)}${when("3", `${at(170, 160, cross("#ff8d7d", 1.4))}${at(640, 226, tick("#8ce29a", 1.4))}`)}
	${when("1", label(560, 52, "die ganze Nacht", PAPER, INK, 38))}${when("3", label(560, 52, "kein Licht", PAPER, INK, 38))}`,
};
export const lampPlan: Picture = {
	label: "Die Lampe am Teich zum Einstellen; die Uhr zeigt, wie lange sie brennt",
	art: `${night}${when("z1+s0 z2+s0", wide)}${when("z1+s1 z2+s1", narrow)}${walker}${brood}${when("s0+z0", lamp(false, false))}${when("s1+z0", lamp(true, false))}${when("s0+z1 s0+z2", lamp(false, true))}${when("s1+z1 s1+z2", lamp(true, true))}
	${when("z0", label(560, 52, "bleibt aus", PAPER, INK, 38))}${when("z1", label(560, 52, "bis 22 Uhr", PAPER, INK, 38))}${when("z2", label(560, 52, "die ganze Nacht", PAPER, INK, 38))}
	${when("z0", at(170, 160, cross("#ff8d7d", 1.4)))}${when("z1 z2", at(170, 160, tick("#8ce29a", 1.4)))}${when("z0 z1+s1 z2+s1", at(640, 226, tick("#8ce29a", 1.4)))}${when("z1+s0 z2+s0", at(640, 226, cross("#ff8d7d", 1.4)))}`,
};
const pan = (words: string, colour: string, y: number, x: number): string =>
	`<path d="M${x} 96L${x - 92} ${y}H${x + 92}Z" fill="none" stroke="#8a6238" stroke-width="5"/><path d="M${x - 112} ${y}H${x + 112}C${x + 96} ${y + 60} ${x - 96} ${y + 60} ${x - 112} ${y}Z" fill="${colour}"/>${label(x, y - 32, words, PAPER, INK, 38)}`;
export const factsAndValues: Picture = {
	label: "Eine Waage: in der einen Schale liegen Fakten, in der anderen Werte; in der Mitte steht das Urteil",
	art: `<rect width="800" height="400" fill="#ece3f3"/><path d="M400 60V350" stroke="#7a5638" stroke-width="13"/><path d="M300 366H500" stroke="#7a5638" stroke-width="22" stroke-linecap="round"/><path d="M170 96H630" stroke="#8a6238" stroke-width="12" stroke-linecap="round"/><circle cx="400" cy="80" r="17" fill="#f2c14a"/>${pan("Fakten", "#4a6ea3", 230, 170)}${pan("Werte", "#7446a8", 230, 630)}${label(400, 196, "Urteil", "#ffe08a", INK, 42)}${text("Was ist?", 38, BLUE, 'x="170" y="322"')}${text("Was zählt?", 38, "#5b3488", 'x="630" y="322"')}`,
};
