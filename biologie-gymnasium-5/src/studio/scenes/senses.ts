// Five senses, from the stimulus to the reaction, the falling ruler, the way
// to the brakes, and what noise and sunlight do to ears and eyes.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { blossom } from "./nature";
import { at, move, type Picture, since, when } from "./picture";
import { arrow, indoor, outdoor, sun, text, tick } from "./props";
import { armLine, brain, palm, room, skin } from "./torso";

const card = "#fffdf6";
const NERVE = "#d99a1c";
const dots = (d: string, colour: string, width = 7): string =>
	`<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-dasharray="2 15" stroke-linecap="round"/>`;

/* ---------- 1 a face, a hand and five stimuli ---------- */
const FACE = "#b87c50";
const bell = `<path d="M-40 24C-26 10-34-36 0-38 34-36 26 10 40 24Z" fill="#f2c14a" stroke="#b98a1c" stroke-width="5"/><circle cy="32" r="10" fill="#b98a1c"/><path d="M-58-20q-14 22 0 44M58-20q14 22 0 44" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
const lemon = '<path d="M-44 0C-36-30 36-30 44 0 36 30-36 30-44 0Z" fill="#f7dc4a" stroke="#c9a91c" stroke-width="4"/><path d="M-30 0H30M0-20V20M-20-14L20 14M20-14L-20 14" stroke="#fff8cf" stroke-width="4"/>';
const ice = '<path d="M-36-30L6-42 38-26V18L-4 32-36 16Z" fill="#cfeefa" stroke="#7fb0c4" stroke-width="5" stroke-linejoin="round"/><path d="M-36-30L-4-14 38-26M-4-14V32" fill="none" stroke="#7fb0c4" stroke-width="4"/>';
const lamp = '<circle r="54" fill="#fff2a8" opacity=".75"/><circle r="28" fill="#ffd95a"/><rect x="-14" y="26" width="28" height="22" rx="5" fill="#8a94a0"/>';
export const senses: Picture = {
	label: "Das Gesicht eines Kindes groß von vorn mit herausgestreckter Zunge; rechts streckt es eine Hand aus",
	art: `${indoor("#fbeedd", "#d3b48c", "#a98658")}
	<path d="M290 400C290 336 340 320 400 320S510 336 510 400Z" fill="#f0913a"/><path d="M500 392Q560 400 612 352" fill="none" stroke="#c8691f" stroke-width="42" stroke-linecap="round"/>${at(632, 330, palm(0, 0, -24).replace(/#edbd9a/g, FACE), 1.7)}
	<circle cx="282" cy="180" r="26" fill="#965f38"/><circle cx="518" cy="180" r="26" fill="#965f38"/><path d="M286 150C282 70 340 44 400 44S518 70 514 150C518 250 470 312 400 312S282 250 286 150Z" fill="${FACE}"/>
	<g fill="#241a18"><circle cx="312" cy="96" r="38"/><circle cx="356" cy="62" r="40"/><circle cx="408" cy="48" r="42"/><circle cx="456" cy="66" r="38"/><circle cx="492" cy="100" r="34"/></g>
	<path d="M322 128q28-14 52 0M428 128q24-14 52 0" fill="none" stroke="#3a2418" stroke-width="8" stroke-linecap="round"/><g class="eyes"><ellipse cx="350" cy="158" rx="24" ry="19" fill="#fff"/><ellipse cx="450" cy="158" rx="24" ry="19" fill="#fff"/><circle cx="350" cy="158" r="12" fill="#3a2418"/><circle cx="450" cy="158" r="12" fill="#3a2418"/></g>
	<path d="M398 168Q380 208 396 214H414" fill="none" stroke="#965f38" stroke-width="8" stroke-linecap="round"/><path d="M356 240Q400 262 444 240 434 274 400 274T356 240Z" fill="#6b2430"/><path d="M378 256Q400 246 422 256V280Q418 300 400 300T378 280Z" fill="#e5808a"/>
	${when("auge", `${at(100, 76, lamp)}${dots("M164 86L318 148", "#c98a00")}${label(110, 168, "Licht", card, BROWN, 40)}`, "drop-in")}
	${when("ohr", `${at(690, 76, bell)}${dots("M618 92L552 160", BLUE)}${label(690, 156, "Schall", card, BLUE, 40)}`, "drop-in")}
	${when("nase", `${at(100, 262, `${blossom(42, "#f7b4cf")}`)}${dots("M150 254L376 208", "#c2557f")}${label(84, 344, "Duft", card, "#8f2f58", 40)}`, "drop-in")}
	${when("zunge", `${label(236, 378, "Saures", card, BROWN, 36)}${at(250, 322, lemon, 0.95)}${dots("M300 316L366 290", "#a58500")}`, "drop-in")}
	${when("haut", `${at(722, 306, ice)}${label(700, 236, "Kälte", card, BLUE, 40)}`, "drop-in")}`,
};
/** Which distance is felt as two points: 3 mm on a finger tip, 40 mm on the arm. */
export const WIDTHS = [3, 10, 40];
export const feelsTwo = (place: number, width: number): boolean => WIDTHS[width] >= [3, 40][place];
const cellsAt = (gap: number): string =>
	Array.from({ length: Math.ceil(460 / gap) }, (_, i) => `<path d="M${-230 + gap / 2 + i * gap} 40V64" stroke="#7a3fb0" stroke-width="7" stroke-linecap="round"/>`).join("");
const probe = (gap: number): string =>
	`<path d="M-${gap / 2} 0L0-150 ${gap / 2} 0" fill="none" stroke="#5d6f92" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/><circle cy="-156" r="15" fill="#33415c"/>`;
export const twoPoints: Picture = {
	label: "Ein Stück Haut von der Seite mit Tastsinneszellen, darüber ein Zirkel mit zwei Spitzen",
	art: `${room}<path d="M30 214H510V330H30Z" fill="#f6d5bc"/><path d="M30 214H510" stroke="#d99a78" stroke-width="10"/>
	${at(270, 212, `${when("o0", cellsAt(20))}${when("o1", cellsAt(200))}${WIDTHS.map((mm, i) => when(`w${i}`, probe(mm * 6))).join("")}`)}
	${when("o0", label(270, 362, "Fingerspitze", card, BROWN, 40))}${when("o1", label(270, 362, "Unterarm", card, BROWN, 40))}
	${[0, 1].map((place) => WIDTHS.map((_, i) => when(`o${place}+w${i}`, at(674, 180, feelsTwo(place, i) ? `<circle cx="-34" r="24" fill="${GREEN}"/><circle cx="34" r="24" fill="${GREEN}"/>` : `<circle r="24" fill="${RED}"/>`))).join("")).join("")}
	${when("o0 o1+w2", label(674, 262, "zwei Punkte", card, GREEN, 38))}${when("o1+w0 o1+w1", label(674, 262, "ein Punkt", card, RED, 38))}`,
};

/* ---------- 2 from the ball to the hand ---------- */
const ball = '<g class="spin"><circle r="30" fill="#e4553d"/><path d="M-30 0Q0-14 30 0M0-30Q-14 0 0 30" fill="none" stroke="#fff" stroke-width="5"/></g>';
const eyes = '<g class="eyes"><ellipse cx="-16" cy="-154" rx="9" ry="7" fill="#fff"/><ellipse cx="16" cy="-154" rx="9" ry="7" fill="#fff"/><circle cx="-13" cy="-154" r="4.5" fill="#2a2024"/><circle cx="19" cy="-154" r="4.5" fill="#2a2024"/></g>';
export const CHAIN = ["Reiz", "Auge", "Nerv", "Gehirn", "Nerv", "Muskel"];
export const chain: Picture = {
	label: "Ein durchsichtiges Kind mit Gehirn; von rechts fliegt ein roter Ball auf es zu",
	art: `${room}${when("0 1 2 3 4", `${armLine("M296 150Q352 190 400 262L470 286")}${palm(480, 290, 18)}`)}${when("5", `${armLine("M296 150Q390 220 430 200L450 110")}${palm(452, 98, -78)}`)}
	${at(210, 224, `${skin}${brain}${eyes}`)}
	${when("1", `${dots("M620 118L242 70", "#c98a00")}<circle cx="226" cy="70" r="22" fill="none" stroke="#f0912c" stroke-width="7"/>`)}
	${when("2", `<path d="M226 70V44" fill="none" stroke="${NERVE}" stroke-width="13" stroke-linecap="round"/>${arrow(292, 118, 240, 66, NERVE, 9)}`)}
	${when("3", '<ellipse cx="210" cy="36" rx="42" ry="34" fill="none" stroke="#f0912c" stroke-width="8"/>')}
	${when("4", `<path d="M210 52V160L296 150Q352 190 400 262L470 286" fill="none" stroke="${NERVE}" stroke-width="8" stroke-dasharray="2 14" stroke-linecap="round"/>${arrow(330, 160, 384, 232, NERVE, 8)}`)}
	${when("5", '<path d="M306 166Q368 220 418 206" fill="none" stroke="#c23b33" stroke-width="19" stroke-linecap="round"/>')}
	${move("0:720,96 1:650,122 2:600,128 3:570,122 4:540,116 5:462,62", ball)}
	${CHAIN.map((word, i) => when(String(i), label(620, 250, i === 5 ? "Muskel: gefangen!" : word, card, [RED, BLUE, BROWN, "#8f2f58", BROWN, GREEN][i], 42), "drop-in")).join("")}
	<g>${CHAIN.map((_, i) => `<circle cx="${500 + i * 48}" cy="350" r="15" fill="#fffdf6" stroke="#a98678" stroke-width="4"/>${since(i, `<circle cx="${500 + i * 48}" cy="350" r="9" fill="#e4553d"/>`)}`).join("")}</g>`,
};

/* ---------- 3 the ruler, and a bicycle that has to stop ---------- */
export const FALLS = [5, 10, 20, 30];
/** Free fall: the time in seconds for a way in centimetres. */
export const fallTime = (cm: number): number => Math.sqrt((2 * cm) / 981);
const stick = `<rect x="-38" y="-288" width="76" height="296" rx="6" fill="#f2c14a" stroke="#a87b1c" stroke-width="4"/><path d="${Array.from({ length: 35 }, (_, i) => `M-36 ${-8 - i * 8}h${i % 5 === 4 ? 20 : 11}`).join("")}" stroke="#6b4c10" stroke-width="3"/>${[10, 20, 30].map((cm) => at(10, -cm * 8, text(String(cm), 36, "#4a3408"))).join("")}`;
export const ruler: Picture = {
	label: "Eine Hand lässt ein Lineal los, eine zweite Hand darunter fängt es; daneben steht eine Stoppuhr",
	art: `${room}${at(250, 38, `<path d="M-110-60L-40-6" stroke="#4b9a8a" stroke-width="48" stroke-linecap="round"/><path d="M-52-14L-20 6M-46 2L-20 18" stroke="#f0c9a8" stroke-width="18" stroke-linecap="round"/>`)}
	${move(FALLS.map((cm, i) => `${i}:250,${330 + cm * 8 - 8}`).join(" "), stick)}
	${at(250, 330, '<path d="M118 56L56 12" stroke="#f0913a" stroke-width="50" stroke-linecap="round"/><path d="M66 16L28-14M70 28L26 12M66 40L28 34" stroke="#b87c50" stroke-width="19" stroke-linecap="round"/><path d="M-24-4L-46 6" stroke="#b87c50" stroke-width="18" stroke-linecap="round"/>')}
	${at(590, 206, `<rect x="-18" y="-152" width="36" height="30" rx="6" fill="#4a5a7a"/><circle r="126" fill="#4a5a7a"/><circle r="106" fill="#fffdf6"/>${FALLS.map((cm, i) => when(String(i), `${at(0, -10, text(`${fallTime(cm).toFixed(2).replace(".", ",")} s`, 60, INK))}${at(0, 46, text(`${cm} cm`, 40, BROWN))}`)).join("")}`)}`,
};
const cyclist = `<g fill="none" stroke="#2b2f3a" stroke-width="7"><circle cx="-62" r="40"/><circle cx="58" r="40"/></g><path d="M-62 0L-16-58 42-56 58 0M42-56L-4 0-16-58M-4 0H-62" fill="none" stroke="#3f8fd0" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M42-56L46-78 62-84M-32-72H-4" stroke="#2b2f3a" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M-20-84L14-54-4 4" fill="none" stroke="#4a4f63" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20-90L6-148" stroke="#8a5fb0" stroke-width="38" stroke-linecap="round"/><path d="M6-142L58-90" stroke="#74489a" stroke-width="17" stroke-linecap="round"/><circle cx="18" cy="-192" r="25" fill="#c98e66"/><path d="M-14-196C-10-236 52-240 48-196Z" fill="#e4553d"/><circle cx="31" cy="-190" r="3" fill="#2a2430"/>`;
/** Reaction way and braking way in the picture, for slow and fast riding. */
const waysOf = (v: number, k: number): [number, number] => [[74, 148][v] * [1, 2.35][k], [34, 136][v]];
const START = 178;
export const brake: Picture = {
	label: "Ein Kind fährt mit dem Rad; weiter vorn rollt ein Ball auf die Straße, dahinter steht ein kleines Kind",
	art: `${outdoor("#a9d8ea", "#e9f4e6", "#b7d6a0", "#8fbf7c")}<rect y="268" width="800" height="132" fill="#7d858c"/><rect y="268" width="800" height="9" fill="#e6e3da"/><path d="M20 344H780" stroke="#fff" stroke-width="7" stroke-dasharray="46 34" opacity=".7"/>
	${at(716, 278, figure("mia", { mood: "worried", glance: -4 }), 1.1)}${at(650, 290, '<circle r="20" fill="#e4553d"/><path d="M-20 0Q0-9 20 0" fill="none" stroke="#fff" stroke-width="4"/>')}
	${at(92, 274, cyclist, 0.92)}
	${when("k1", at(150, 60, '<rect x="-25" y="-42" width="50" height="84" rx="9" fill="#2b2f3a"/><rect x="-19" y="-32" width="38" height="60" rx="3" fill="#7fc4e8"/><path d="M-10-14H10M-10 0H6" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'), "drop-in")}
	${[0, 1].map((v) => [0, 1].map((k) => { const [reaction, stop] = waysOf(v, k); const end = START + reaction + stop; return when(`v${v}+k${k}`, `<rect x="${START}" y="300" width="${reaction}" height="24" fill="#f0912c"/><rect x="${START + reaction}" y="300" width="${stop}" height="24" fill="#2f6fd0"/><path d="M${end} 286V338" stroke="${end > 630 ? "#d2423a" : "#1f7a3a"}" stroke-width="9" stroke-linecap="round"/>${at(end > 630 ? 560 : end + 40, end > 630 ? 60 : 312, end > 630 ? text("zu spät!", 50, RED) : tick("#fff", 1.1))}`); }).join("")).join("")}
	${at(196, 368, '<rect x="-180" y="-15" width="30" height="30" rx="5" fill="#f0912c"/>')}${label(214, 366, "Reaktionsweg", card, BROWN, 36)}${at(560, 368, '<rect x="-150" y="-15" width="30" height="30" rx="5" fill="#2f6fd0"/>')}${label(566, 366, "Bremsweg", card, BLUE, 36)}`,
};

/* ---------- 4 loud music and bright snow ---------- */
export const DB = [30, 60, 85, 100];
const meterY = (db: number): number => 366 - db * 3.2;
const hairCell = (state: number): string =>
	`<path d="M-24 70V8Q-24-8 0-8T24 8V70Z" fill="${state ? "#d9c4b4" : "#f3b08c"}" stroke="#b8704a" stroke-width="4"/><circle cy="34" r="8" fill="#8e4a78"/>${state ? '<path d="M-12-8L-22-20M0-8L14-16M12-8L26-10" stroke="#8a6a58" stroke-width="6" stroke-linecap="round"/>' : '<g class="sway"><path d="M-13-8V-48M0-8V-56M13-8V-48" stroke="#b8433c" stroke-width="7" stroke-linecap="round"/></g>'}`;
const phones = '<path d="M-30 0C-34-46 34-46 30 0" fill="none" stroke="#2f3a5c" stroke-width="7"/><rect x="-39" y="-8" width="15" height="28" rx="7" fill="#e4553d"/><rect x="24" y="-8" width="15" height="28" rx="7" fill="#e4553d"/>';
export const loud: Picture = {
	label: "Ein Kind mit Kopfhörern, daneben eine Skala der Lautstärke in Dezibel und ein vergrößerter Blick auf Hörsinneszellen",
	art: `${room}${when("0 1", at(120, 400, figure("malik", { wears: phones }), 1.75))}${when("2", at(120, 400, figure("malik", { wears: phones, mood: "think" }), 1.75))}${when("3", at(120, 400, figure("malik", { wears: phones, mood: "worried" }), 1.75))}
	${[0, 1, 2, 3].map((i) => when(String(i), `<g class="waves" fill="none" stroke="${["#5fa84e", "#5fa84e", "#e0912c", "#d2423a"][i]}" stroke-width="${5 + i * 2}" stroke-linecap="round">${Array.from({ length: i + 1 }, (_, k) => `<path style="--i:${k}" d="M${196 + k * 17} ${116 - k * 8}q${12 + k * 4} ${22 + k * 6} 0 ${44 + k * 12}"/>`).join("")}</g>`)).join("")}
	<rect x="288" y="26" width="40" height="340" rx="20" fill="#fffdf6" stroke="#8a9aa8" stroke-width="5"/><path d="M308 ${meterY(100)}V${meterY(85)}" stroke="#d2423a" stroke-width="26"/><path d="M308 ${meterY(85)}V350" stroke="#8fca9a" stroke-width="26"/><path d="M280 ${meterY(85)}H404" stroke="#d2423a" stroke-width="6" stroke-dasharray="12 8"/>
	${DB.map((db, i) => `${at(370, meterY(db) + (i === 2 ? 22 : i === 3 ? -10 : 0), text(String(db), 38, i > 1 ? RED : INK))}${when(String(i), `<path d="M288 ${meterY(db)}L262 ${meterY(db) - 16}V${meterY(db) + 16}Z" fill="#33415c"/>`)}`).join("")}${at(370, 360, text("dB", 36))}
	<rect x="466" y="96" width="320" height="210" rx="22" fill="#fff3ec" stroke="#33415c" stroke-width="6"/>${[526, 594, 662, 730].map((x, k) => at(x, 222, `${when("0 1 2", hairCell(0))}${when("3", hairCell(k === 1 || k === 2 ? 1 : 0))}`)).join("")}
	${label(626, 50, "Hörsinneszellen", card, BROWN, 36)}${when("0 1", label(626, 350, "alles in Ordnung", card, GREEN, 36))}${when("2", label(626, 350, "ab hier gefährlich", card, BROWN, 36))}${when("3", label(626, 350, "zerstört für immer", card, RED, 36))}`,
};
const rays = (n: number): string => Array.from({ length: n }, (_, i) => `<path d="M${-60 + i * 40} -120V-46" stroke="#7a3fb0" stroke-width="8" stroke-dasharray="14 11" stroke-linecap="round"/>`).join("");
const glassesOn = (fill: string): string => `<path d="M-27-1H27" stroke="#26304a" stroke-width="4"/><rect x="-21" y="-7" width="19" height="16" rx="6" fill="${fill}" stroke="#26304a" stroke-width="3"/><rect x="2" y="-7" width="19" height="16" rx="6" fill="${fill}" stroke="#26304a" stroke-width="3"/>`;
const hat = '<path d="M-29-10C-30-46 30-46 29-10Z" fill="#e4553d"/><rect x="-31" y="-15" width="62" height="11" rx="5" fill="#f7f2e6"/><circle cy="-40" r="8" fill="#f7f2e6"/>';
const bigEye = (pupil: number, glass: string, blocked: boolean): string =>
	`<path d="M-96 0Q0-86 96 0 0 86-96 0Z" fill="#fff" stroke="#33415c" stroke-width="6"/><circle r="40" fill="#6d9a5a"/><circle r="${pupil}" fill="#1c1c28"/>${glass ? `<rect x="-110" y="-62" width="220" height="124" rx="40" fill="${glass}" opacity=".45"/>` : ""}${blocked ? `${at(0, 0, rays(4).replace(/-46"/g, '-80"'))}<path d="M-104-74H104" stroke="#2f7a3e" stroke-width="10" stroke-linecap="round"/>` : rays(4)}`;
export const snow: Picture = {
	label: "Ein Kind steht bei Sonnenschein auf einer verschneiten Piste, daneben groß ein Auge, auf das violette UV-Strahlen treffen",
	art: `${outdoor("#7fbfe6", "#dff1fb", "#e6f1f8", "#ffffff")}${sun(70, 66, 32)}<path d="M330 260L470 90 560 190 640 120 800 280V330H300Z" fill="#c3d8e6"/><path d="M470 90L436 132 462 142 486 126 506 130ZM640 120L616 142 640 154 664 140Z" fill="#fff"/><path d="M0 330C170 296 330 312 480 326S700 344 800 320V400H0Z" fill="#fff"/>
	${[0, 1, 2].map((b) => [0, 1].map((h) => when(`b${b}+h${h}`, at(200, 392, figure("mia", { wears: `${h ? hat : ""}${b === 0 ? "" : glassesOn(b === 1 ? "#2a2430" : "#7a4a1e")}`, mood: b === 2 && h ? "happy" : "worried" }), 1.7))).join("")).join("")}${when("h0", '<g fill="#e2503f" opacity=".6"><circle cx="176" cy="142" r="13"/><circle cx="224" cy="142" r="13"/></g>')}${when("h1", at(318, 388, '<rect x="-22" y="-70" width="44" height="70" rx="9" fill="#f2b632"/><rect x="-14" y="-86" width="28" height="18" rx="4" fill="#fffdf6"/><path d="M-12-36H12" stroke="#fff" stroke-width="8"/>'), "drop-in")}
	<rect x="440" y="40" width="330" height="270" rx="24" fill="#eaf4fa" stroke="#33415c" stroke-width="6"/>${at(605, 206, `${when("b0", bigEye(12, "", false))}${when("b1", bigEye(27, "#2a2430", false))}${when("b2", bigEye(20, "#7a4a1e", true))}`)}
	${when("b0", label(605, 352, "UV trifft das Auge", card, RED, 38))}${when("b1", label(605, 352, "Pupille weit: mehr UV", card, RED, 36))}${when("b2", label(605, 352, "UV bleibt draußen", card, GREEN, 38))}`,
};
