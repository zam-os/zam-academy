// Lernbereich 4: the hedge, its year, its animals and what people do to it.
import { blackbird, butterfly, caterpillar, grasshopper, greatTit, ladybird, nest, sparrowhawk, spider, woodlouse } from "./fauna";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { bat, batFlying, bean, blossom, earthworm, leaf, leafPile } from "./nature";
import { at, type Picture, since, when } from "./picture";
import { arrow, cross, grass, house, outdoor, sun, text, tick } from "./props";

const PAPER = "#fffdf6";
const wash = (id: string, top: string, bottom: string): string =>
	`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="800" height="400" fill="url(#${id})"/>`;
/** A steady scatter of places over the hedge. */
const SPOTS: [number, number][] = [[-160, -60], [-120, -116], [-86, -50], [-50, -160], [-20, -90], [18, -190], [44, -44], [76, -130], [112, -78], [150, -150], [170, -50], [-150, -130], [6, -140], [104, -190]];
const dots = (n: number, art: (i: number) => string): string =>
	SPOTS.slice(0, n).map(([x, y], i) => at(x, y, art(i))).join("");
/** Where the twigs of the bare hedge end. */
const TIPS: [number, number][] = [[-160, -152], [-66, -184], [-180, -112], [-114, -150], [-20, -194], [40, -204], [14, -156], [4, -170], [84, -194], [170, -164], [34, -142], [188, -110], [-120, -152], [134, -170]];
const STEMS = '<g fill="none" stroke="#6b4a30" stroke-linecap="round"><path d="M-110 0C-116-60-150-100-160-150M-108-40C-90-90-70-120-66-180M-10 0C-14-70-30-120-20-190M-8-60C20-100 40-140 40-200M110 0C104-60 80-110 84-190M108-50C140-90 160-120 170-160" stroke-width="11"/><path d="M-140-96l-40-14M-80-120l-32-30M-20-130l34-24M34-140l-30-26M92-120l-34-20M144-100l44-8M-150-130l30-20M160-140l-26-32" stroke-width="6"/></g>';
const LEAVES = "M-196-20C-236-90-190-150-146-150-134-212-56-222-22-192 8-236 90-228 112-184 172-196 222-132 200-82 230-40 200 0 170 0H-170C-196 0-206-8-196-20Z";
/** A hedge 400 wide and 220 high, standing on the origin. */
const bush = (colour = "#5a9a4c", inside = ""): string =>
	`${STEMS}<path d="${LEAVES}" fill="${colour}"/><g fill="#fff" opacity=".16"><circle cx="-120" cy="-104" r="22"/><circle cx="-40" cy="-150" r="24"/><circle cx="70" cy="-160" r="24"/><circle cx="140" cy="-100" r="22"/><circle cx="0" cy="-70" r="18"/></g>${inside}`;
const flake = '<path d="M0-12V12M-10-6L10 6M10-6L-10 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
const ground = (y: number, colour = "#8a6240"): string =>
	`<path d="M0 ${y}Q200 ${y - 10} 400 ${y}T800 ${y - 4}V400H0Z" fill="${colour}"/><path d="M0 ${y}Q200 ${y - 10} 400 ${y}T800 ${y - 4}V${y + 10}Q600 ${y + 14} 400 ${y + 12}T0 ${y + 12}Z" fill="#7db35f"/>`;

/* ---------- 1 the hedge as an ecosystem ---------- */
export const hedgeLife: Picture = {
	label: "Eine große Hecke in der Sonne: oben sitzt eine Amsel, unten im Laub krabbelt eine Assel, darunter liegt dunkler Boden mit einem Regenwurm",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}${ground(316)}${sun(90, 74, 40)}${at(420, 322, bush("#5a9a4c", dots(9, () => '<circle r="7" fill="#c22a3a"/>')))}${at(470, 116, blackbird(), 0.9)}${at(652, 326, leafPile(150))}${at(652, 268, woodlouse(), 0.9)}${at(150, 376, earthworm(), 0.9)}
	${when("licht", label(228, 74, "Licht", PAPER, BLUE))}${when("boden", label(330, 366, "feuchter Boden", PAPER, BLUE))}${when("strauch", label(400, 238, "Sträucher", PAPER, GREEN))}${when("amsel", label(630, 74, "Amsel", PAPER, GREEN))}${when("assel", label(690, 214, "Assel", PAPER, GREEN))}`,
};
export const SHADE = [[27, "trocken"], [23, "etwas feucht"], [18, "feucht"]] as const;
export const shade: Picture = {
	label: "Derselbe Platz in der Mittagssonne ohne Hecke, mit kleiner oder mit dichter Hecke; ein Schild zeigt Temperatur und Feuchte am Boden",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}${when("h0", ground(316, "#c9a066"))}${when("h1", ground(316, "#9a7048"))}${when("h2", ground(316, "#6d4a2e"))}${sun(90, 74, 40)}
	${when("h1", `<ellipse cx="380" cy="326" rx="150" ry="14" fill="#2a4a2a" opacity=".35"/>${at(330, 322, `<g transform="scale(.52)">${bush()}</g>`)}`)}${when("h2", `<ellipse cx="380" cy="328" rx="270" ry="18" fill="#2a4a2a" opacity=".42"/>${at(330, 322, bush())}`)}
	${when("h0", '<path d="M250 352l30 14 26-10 34 16M420 350l24 18 30-8" fill="none" stroke="#8a6a3c" stroke-width="5"/>')}${when("h1", at(330, 330, woodlouse(), 0.8))}${when("h2", `${at(210, 332, woodlouse(), 0.8)}${at(330, 334, woodlouse(), 0.8)}${at(440, 332, woodlouse(), 0.8)}${at(330, 380, earthworm(), 0.8)}`)}
	<rect x="546" y="110" width="244" height="156" rx="20" fill="${PAPER}"/>${text("Boden", 38, INK, 'x="668" y="142"')}${SHADE.map(([t, wet], i) => when(`h${i}`, `${text(`${t} °C`, 46, i === 0 ? RED : i === 1 ? BROWN : BLUE, 'x="668" y="190"')}${text(wet, 36, INK, 'x="668" y="238"')}`)).join("")}`,
};

/* ---------- 2 one year and many years ---------- */
export const yearHedge: Picture = {
	label: "Dieselbe Hecke in vier Monaten: im April weiße Blüten und wenig Laub, im Juni dichtes Grün, im Oktober buntes Laub und Beeren, im Dezember kahl mit Schnee",
	art: `${wash("year6", "#a9d8ea", "#eef7e8")}${when("3", '<rect width="800" height="400" fill="#b9c9d6"/>')}${ground(330)}${when("3", '<path d="M0 330Q200 320 400 330T800 326V400H0Z" fill="#f4f8fa"/>')}
	${when("0", at(400, 336, `${STEMS}${TIPS.map(([x, y], i) => at(x, y, i % 3 ? blossom(17, "#fff") : leaf(30, 15, "#7fbf5a"), 1, i % 3 ? 0 : i * 14 - 60)).join("")}`, 1.2))}${when("1", at(400, 336, bush("#4f9346"), 1.2))}${when("2", `${at(400, 336, bush("#d08a34", dots(14, (i) => (i % 2 ? '<circle r="8" fill="#9c1f2e"/>' : leaf(28, 14, "#b5562c")))), 1.2)}${[[90, 250], [140, 300], [690, 270], [730, 210], [660, 320]].map(([x, y], i) => at(x, y, leaf(30, 14, "#c4702f"), 1, i * 70)).join("")}`)}${when("3", `${at(400, 336, STEMS, 1.2)}${[[90, 60], [180, 130], [300, 50], [520, 70], [640, 140], [730, 60]].map(([x, y]) => at(x, y, flake)).join("")}`)}
	${when("1", at(420, 176, nest(3), 0.9))}${when("0 1", sun(80, 70, 32))}
	${["April", "Juni", "Oktober", "Dezember"].map((m, i) => when(String(i), label(654, 48, m, PAPER, INK, 44))).join("")}`,
};
export const WET = [["2017", 30], ["2019", 27], ["2021", 19], ["2023", 11], ["2025", 4]] as const;
export const wetDays: Picture = {
	label: "Säulendiagramm: Tage mit Wasser in der Senke, immer im Juni. 2017: 30, 2019: 27, 2021: 19, 2023: 11, 2025: 4",
	art: `<rect width="800" height="400" fill="#f4f1e4"/>${text("Tage mit Wasser im Juni", 40, INK, 'x="400" y="36"')}<path d="M60 340H760" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>${WET.map(([year, days], i) => `<rect x="${88 + i * 136}" y="${340 - days * 7.4}" width="88" height="${days * 7.4}" rx="6" fill="#3f8fc0"/>${text(String(days), 40, INK, `x="${132 + i * 136}" y="${316 - days * 7.4}"`)}${text(year, 38, INK, `x="${132 + i * 136}" y="368"`)}`).join("")}`,
};
const hollow = (late: boolean, winterly: boolean): string =>
	`<rect width="340" height="260" fill="${winterly ? "#c4d2dc" : "#b9e0ee"}"/><path d="M0 150Q90 130 170 146T340 140V260H0Z" fill="${winterly ? "#eef3f5" : "#8cc270"}"/>${late ? at(270, 150, house(), 0.62) : ""}${at(96, 172, `<g transform="scale(.42)">${winterly ? STEMS : bush()}</g>`)}<ellipse cx="200" cy="214" rx="104" ry="32" fill="${winterly ? "#c9c4b4" : "#a98a55"}"/>${late ? '<ellipse cx="206" cy="222" rx="30" ry="9" fill="#4f9fd0"/>' : '<ellipse cx="200" cy="214" rx="94" ry="26" fill="#4f9fd0"/><path d="M140 208q16-6 32 0t32 0 32 0" stroke="#d5eef6" stroke-width="4" fill="none"/>'}${winterly ? [[40, 40], [120, 70], [210, 30], [290, 60]].map(([x, y]) => at(x, y, flake, 0.8)).join("") : ""}`;
const frame = (x: number, inside: string): string =>
	`<g transform="translate(${x} 36)"><rect x="-10" y="-10" width="360" height="280" rx="8" fill="#fff"/>${inside}</g>`;
export const twoPhotos: Picture = {
	label: "Zwei Fotos derselben Senke. Links Juni 2015: viel Wasser, grüne Hecke. Rechts lassen sich Jahr und Monat wählen.",
	art: `<rect width="800" height="400" fill="#d9c9a8"/>${frame(36, hollow(false, false))}${[0, 1].flatMap((j) => [0, 1].map((m) => when(`j${j}+m${m}`, `${frame(424, hollow(j === 1, m === 1))}${label(594, 360, `${m ? "Dez." : "Juni"} ${j ? 2025 : 2015}`)}`))).join("")}${label(206, 360, "Juni 2015")}`,
};

/* ---------- 3 one tree, many niches ---------- */
export const oneTree: Picture = {
	label: "Eine alte Eiche: am Boden sucht eine Amsel, auf einem Ast sitzt eine Kohlmeise, an einem Blatt frisst eine Raupe, oben fliegt eine Fledermaus",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}${when("4", `<rect width="800" height="400" fill="#1c2748" opacity=".72"/><circle cx="90" cy="70" r="30" fill="#f4eecb"/>`)}
	<path d="M360 380C376 300 372 230 380 160H430C432 230 436 300 456 380Z" fill="#7d5638"/><path d="M392 210C330 190 270 190 200 200M424 190C500 170 560 176 640 190" fill="none" stroke="#7d5638" stroke-width="18" stroke-linecap="round"/><g fill="#5a9a4c"><circle cx="320" cy="92" r="66"/><circle cx="410" cy="62" r="74"/><circle cx="500" cy="96" r="62"/></g>
	${at(640, 190, leaf(130, 66, "#6db35a"), 1, 96)}${at(690, 186, caterpillar(), 0.9)}${at(250, 188, greatTit(), 0.95)}${at(170, 366, blackbird(), 1.05)}${at(80, 374, earthworm(), 0.66)}${when("0 1 2 3", at(520, 180, bat(), 0.72))}${when("4", at(640, 80, batFlying(), 1))}
	${when("1", label(470, 352, "Würmer am Boden", PAPER, BROWN, 36))}${when("2", label(200, 48, "Raupen im Geäst", PAPER, GREEN, 36))}${when("3", label(610, 268, "nur Eichenblätter", PAPER, GREEN, 36))}${when("4", label(590, 300, "Mücken, bei Nacht", PAPER, BLUE, 36))}`,
};
const nettle = (h: number): string =>
	`<path d="M0 0V${-h}" stroke="#4f7f3a" stroke-width="6"/>${[0.3, 0.52, 0.74, 0.94].map((p, i) => `${at(0, -h * p, leaf(44 - i * 7, 24 - i * 3, "#4f8f3f"), 1, -66)}${at(0, -h * p, leaf(44 - i * 7, 24 - i * 3, "#5f9f4a"), 1, 66)}`).join("")}`;
const rush = (h: number, lean: number): string =>
	`<path d="M0 0Q${lean * 0.4} ${-h * 0.6} ${lean} ${-h}" fill="none" stroke="#5f8f4a" stroke-width="6" stroke-linecap="round"/><ellipse cx="${lean * 0.78}" cy="${-h * 0.8}" rx="7" ry="10" fill="#8a5a2c"/>`;
export const indicators: Picture = {
	label: "Vier Stellen im Garten: links eine schattige Mauer mit grünen Polstern, daneben hohe Pflanzen am Kompost, ein Baumstamm mit grauen und gelben Krusten, rechts dünne Halme im Nassen",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}<path d="M20 340V130H190V340Z" fill="#9a968c"/><path d="M20 182H190M20 236H190M20 290H190M100 130V182M60 182V236M140 182V236M100 236V290M60 290V340M150 290V340" stroke="#77736a" stroke-width="6"/><g fill="#4f8a3a"><ellipse cx="60" cy="130" rx="34" ry="13"/><ellipse cx="140" cy="132" rx="40" ry="15"/><ellipse cx="80" cy="238" rx="36" ry="13"/><ellipse cx="150" cy="292" rx="32" ry="12"/><ellipse cx="50" cy="336" rx="34" ry="14"/></g><rect x="20" y="116" width="172" height="226" fill="#1c2748" opacity=".22"/>
	<path d="M240 350C246 300 380 300 392 350Z" fill="#5c4028"/>${[250, 284, 322, 358, 388].map((x, i) => at(x, 344 - (i % 2) * 8, nettle(120 + (i % 3) * 18))).join("")}
	<path d="M470 400C480 280 474 140 470 0H556C552 140 552 280 566 400Z" fill="#8a6a4a"/><g fill="#b9c7a8"><circle cx="500" cy="120" r="22"/><circle cx="526" cy="190" r="26"/><circle cx="498" cy="270" r="20"/></g><g fill="#e2b93a"><circle cx="532" cy="96" r="15"/><circle cx="500" cy="214" r="14"/><circle cx="530" cy="300" r="17"/></g>
	<path d="M600 344Q690 322 800 340V400H600Z" fill="#5fa9c4"/>${[632, 654, 676, 700, 724, 748].map((x, i) => at(x, 366, rush(150 + (i % 3) * 20, (i - 2.5) * 9))).join("")}`,
};

/* ---------- 4 insects ---------- */
const antLeg = (d: string): string => `<path d="${d}" fill="none" stroke="#5f3324" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
export const ant: Picture = {
	label: "Eine sehr große Ameise von der Seite: links der Kopf mit zwei Fühlern, in der Mitte die Brust mit sechs Beinen, rechts der dicke Hinterleib",
	art: `<rect width="800" height="400" fill="#e4ead2"/><path d="M0 362Q200 350 400 362T800 356V400H0Z" fill="#b89a6a"/>
	<g opacity=".55">${antLeg("M352 214L300 160 236 214 204 352")}${antLeg("M392 214L400 140 352 250 356 356")}${antLeg("M430 212L486 150 560 230 604 352")}</g>${antLeg("M350 226L286 236 252 300 226 364")}${antLeg("M392 230L372 290 404 330 396 368")}${antLeg("M430 224L500 250 536 312 574 366")}
	<ellipse cx="590" cy="184" rx="118" ry="76" fill="#8a4a32"/><path d="M536 118q22 66 0 132M590 108q22 76 0 152M642 118q20 66 2 130" stroke="#5f3324" stroke-width="6" fill="none"/><circle cx="462" cy="202" r="18" fill="#8a4a32"/><path d="M300 202C306 156 440 158 452 202 440 244 312 248 300 202Z" fill="#a65c3c"/><ellipse cx="226" cy="186" rx="74" ry="64" fill="#8a4a32"/><path d="M162 208L122 232 154 238Z" fill="#5f3324"/><circle cx="206" cy="166" r="13" fill="#1d1714"/><circle cx="202" cy="162" r="4" fill="#fff"/><path d="M186 132L160 70 92 92M208 126L212 56 142 36" fill="none" stroke="#5f3324" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
	${when("kopf", label(280, 84, "Kopf", PAPER, BLUE))}${when("fuehler", label(98, 150, "Fühler", PAPER, BLUE))}${when("brust", label(410, 118, "Brust", PAPER, RED))}${when("beine", label(640, 300, "sechs Beine", PAPER, RED))}${when("leib", label(640, 66, "Hinterleib", PAPER, GREEN))}`,
};
const legs = (n: number, h: number, w: number, colour = "#3a2f2a"): string =>
	`<g fill="none" stroke="${colour}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${Array.from({ length: n }, (_, i) => { const y = -h / 2 + (n === 1 ? h / 2 : (i * h) / (n - 1)); const bend = (i / Math.max(1, n - 1) - 0.5) * 30; return `<path d="M0 ${y}L${-w * 0.7} ${y + bend * 0.5} ${-w} ${y + bend + 8}M0 ${y}L${w * 0.7} ${y + bend * 0.5} ${w} ${y + bend + 8}"/>`; }).join("")}</g>`;
const beetleTop = `${legs(3, 60, 62)}<ellipse cy="26" rx="34" ry="46" fill="#2f6f8a"/><path d="M0-18V70" stroke="#1d4a5e" stroke-width="4"/><ellipse cy="-24" rx="25" ry="15" fill="#3f86a5"/><circle cy="-48" r="15" fill="#1d4a5e"/><path d="M-7-60L-22-84M7-60L22-84" stroke="#1d4a5e" stroke-width="4" stroke-linecap="round"/>`;
const louseTop = `${legs(7, 100, 44, "#4e5560")}<ellipse cy="0" rx="32" ry="68" fill="#7b8490"/><path d="M-28-34H28M-31-16H31M-32 2H32M-31 20H31M-27 38H27" stroke="#4e5560" stroke-width="4"/><path d="M-12-62L-28-88M12-62L28-88" stroke="#4e5560" stroke-width="4" stroke-linecap="round"/>`;
const antTop = `${legs(3, 34, 56)}<circle cy="-46" r="18" fill="#8a4a32"/><ellipse cy="-8" rx="13" ry="24" fill="#a65c3c"/><ellipse cy="46" rx="22" ry="32" fill="#8a4a32"/><path d="M-8-60L-26-70-30-90M8-60L26-70 30-90" stroke="#5f3324" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const centipede = `${legs(11, 130, 34, "#7a3a1c")}<path d="M0-72V76" stroke="#b5622c" stroke-width="24" stroke-linecap="round"/><path d="M-11-50H11M-11-34H11M-11-18H11M-11-2H11M-11 14H11M-11 30H11M-11 46H11M-11 62H11" stroke="#7a3a1c" stroke-width="3"/><path d="M-6-82L-26-104M6-82L26-104" stroke="#7a3a1c" stroke-width="4" stroke-linecap="round"/>`;
export const fiveBugs: Picture = {
	label: "Fünf Tiere von oben, A bis E: A mit sechs Beinen und harten Flügeln, B mit acht Beinen, C mit vierzehn Beinen, D mit sechs Beinen und drei Körperteilen, E mit sehr vielen Beinen",
	art: `<rect width="800" height="400" fill="#e4ead2"/>${[beetleTop, spider(), louseTop, antTop, centipede].map((bug, i) => `<rect x="${12 + i * 157}" y="20" width="148" height="300" rx="18" fill="${PAPER}"/>${at(86 + i * 157, i === 1 ? 172 : 176, bug, i === 1 ? 0.98 : 1.08)}${text("ABCDE"[i], 52, INK, `x="${86 + i * 157}" y="362"`)}`).join("")}`,
};
const WING = '<path d="M-10-26C20-26 54-18 80-12 50-14 14-14-10-18Z" fill="#a8cf6a"/>';
const nymph = (stub: boolean): string =>
	grasshopper().replace(WING, stub ? '<path d="M-10-26C2-26 14-22 20-18 10-14 0-16-10-18Z" fill="#a8cf6a"/>' : "");
const pupa = '<path d="M-90-96H90" stroke="#7d5638" stroke-width="13" stroke-linecap="round"/><path d="M0-92V-78" stroke="#e9e2d0" stroke-width="5"/><path d="M-20-66C-24-84 24-84 20-66 30-30 22 20 0 48-22 20-30-30-20-66Z" fill="#a9b86a" stroke="#76843c" stroke-width="4"/><path d="M-22-30Q0-20 22-30M-22-8Q0 2 22-8M-17 14Q0 22 17 14" stroke="#76843c" stroke-width="4" fill="none"/>';
export const twoLives: Picture = {
	label: "Ein Schmetterling oder eine Heuschrecke in vier Abschnitten ihres Lebens",
	art: `${wash("life6", "#cfe6d2", "#eef7e8")}<path d="M0 330Q200 318 400 330T800 326V400H0Z" fill="#8cc270"/>${grass(80, 336)}${grass(700, 340)}
	${when("a0+s0", `${at(300, 330, leaf(260, 130, "#6db35a"), 1, 80)}${[[380, 260], [404, 250], [428, 262], [400, 280], [430, 288]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#fbf3d0" stroke="#c9b46a" stroke-width="3"/>`).join("")}`)}
	${when("a0+s1", `${at(270, 340, leaf(280, 130, "#6db35a"), 1, 84)}${at(410, 268, caterpillar(), 1.7)}`)}${when("a0+s2", at(400, 190, pupa, 1.5))}${when("a0+s3", at(400, 200, butterfly(), 1.9))}
	${when("a1+s0", `<path d="M180 240Q400 226 620 240V400H180Z" fill="#8a6240"/><path d="M180 240Q400 226 620 240V252Q400 240 180 252Z" fill="#7db35f"/>${[[370, 300], [392, 312], [414, 300], [404, 330], [382, 332], [428, 322]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="15" fill="#f1dfa0" stroke="#b5944a" stroke-width="3"/>`).join("")}`)}
	${when("a1+s1", at(400, 330, nymph(false), 1.1))}${when("a1+s2", at(400, 330, nymph(true), 1.7))}${when("a1+s3", at(400, 330, grasshopper(), 2.5))}
	${when("a0", label(172, 48, "Schmetterling", PAPER, BROWN, 38))}${when("a1", label(162, 48, "Heuschrecke", PAPER, GREEN, 38))}${["Ei", "Raupe", "Puppe", "Falter"].map((n, i) => when(`a0+s${i}`, label(640, 48, n, PAPER, INK, 42))).join("")}${["Eier im Boden", "junge Larve", "ältere Larve", "erwachsen"].map((n, i) => when(`a1+s${i}`, label(620, 48, n, PAPER, INK, 42))).join("")}`,
};

/* ---------- 5 food chain, web and pyramid ---------- */
const HEAT = '<path d="M-14 0q-8-12 0-22t0-22M6 0q-8-12 0-22t0-22" fill="none" stroke="#e0632e" stroke-width="6" stroke-linecap="round"/>';
export const chain: Picture = {
	label: "Nahrungskette von links nach rechts: Blatt, Raupe, Kohlmeise, Sperber. Darunter gelbe Balken für die Energie, die immer kleiner werden.",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}<rect y="232" width="800" height="168" fill="#f4f1e4"/>${sun(60, 54, 28)}${at(110, 206, leaf(150, 86, "#5a9a4c"), 1, 10)}
	${since(1, `${at(300, 200, caterpillar(), 1.15)}${arrow(176, 150, 222, 150, INK, 9)}`)}${since(2, `${at(500, 206, greatTit(), 1.2)}${arrow(376, 150, 428, 150, INK, 9)}`)}${since(3, `${at(710, 206, sparrowhawk(), 1.15)}${arrow(574, 150, 640, 150, INK, 9)}`)}
	${[[100, 108], [300, 60], [500, 30], [710, 12]].map(([x, h], i) => since(i, `<rect x="${x - 62}" y="${386 - h}" width="124" height="${h}" rx="6" fill="#f2b632" stroke="#b07a14" stroke-width="4"/>${i ? at(x + 84, 380, HEAT, 0.9) : ""}`)).join("")}
	${text("Energie", 36, BROWN, 'x="100" y="256"')}${since(1, text("Wärme", 36, "#b34414", 'x="404" y="300"'))}`,
};
const node = (x: number, y: number, r: number, art: string): string =>
	`<circle cx="${x}" cy="${y}" r="${r}" fill="${PAPER}" stroke="#b9c4a8" stroke-width="5"/>${art}`;
const link = (x1: number, y1: number, x2: number, y2: number, strong: boolean): string =>
	arrow(x1, y1, x2, y2, strong ? "#33415c" : "#9aa3a8", strong ? 11 : 4);
export const foodWeb: Picture = {
	label: "Ein kleines Nahrungsnetz: unten Blätter und Gras, darüber Raupen und andere Insekten, darüber die Kohlmeise, rechts oben der Sperber. Pfeile führen von der Nahrung zum Fresser.",
	art: `<rect width="800" height="400" fill="#dfe9d0"/>
	${when("l1", link(150, 262, 150, 226, true))}${when("l0", link(150, 262, 150, 226, false))}${when("l1", link(204, 124, 300, 104, true))}${when("l0", link(204, 124, 300, 104, false))}${when("i1", `${link(620, 262, 620, 230, true)}${link(560, 146, 482, 112, true)}`)}${link(470, 62, 636, 62, true)}
	${node(150, 326, 62, `${when("l1", [-60, -20, 20, 60].map((a) => at(150, 352, leaf(64, 32, "#5a9a4c"), 1, a)).join(""))}${when("l0", at(150, 352, leaf(56, 28, "#b59a4c"), 1, 20))}`)}
	${node(150, 158, 66, `${when("l1", `${at(150, 142, caterpillar(), 0.72)}${at(140, 178, caterpillar(), 0.72)}${at(160, 212, caterpillar(), 0.6)}`)}${when("l0", at(150, 172, caterpillar(), 0.72))}`)}
	${node(390, 84, 82, at(396, 130, greatTit(), 1.05))}${node(704, 70, 66, at(704, 112, sparrowhawk(), 0.72))}
	${node(620, 326, 62, [-40, -14, 14, 40].map((a) => at(620, 368, leaf(78, 14, "#7bb04a"), 1, a)).join(""))}${when("i1", node(620, 176, 58, `${at(612, 176, grasshopper(), 0.62)}${at(626, 212, ladybird(), 0.8)}`))}${when("i0", `<circle cx="620" cy="176" r="58" fill="none" stroke="#9aa3a8" stroke-width="5" stroke-dasharray="12 12"/>${text("?", 60, "#8a949a", 'x="620" y="178"')}`)}
	${when("l1", label(366, 326, "viele Blätter", PAPER, GREEN, 36))}${when("l0", label(376, 326, "wenige Blätter", PAPER, BROWN, 36))}${label(400, 200, "Meise", PAPER, INK, 36)}`,
};
export const pyramid: Picture = {
	label: "Eine Pyramide aus vier Stufen: unten breit die Pflanzen, darüber Raupen, darüber Meisen, ganz oben schmal der Sperber. Zwischen den Stufen geht Wärme ab.",
	art: `<rect width="800" height="400" fill="#f4f1e4"/><g transform="translate(-46 0)">${[[60, 380, 560, "#6aa65a"], [120, 288, 440, "#a5c94e"], [180, 196, 320, "#f2c14a"], [240, 104, 200, "#e08a5a"]].map(([x, y, w, colour]) => `<path d="M${x} ${y}H${Number(x) + Number(w)}L${Number(x) + Number(w) - 56} ${Number(y) - 86}H${Number(x) + 56}Z" fill="${colour}"/>`).join("")}${at(340, 380, leaf(74, 44, "#2f6f3a"), 1, 6)}${at(340, 276, caterpillar(), 0.95)}${at(344, 192, greatTit(), 0.78)}${at(340, 96, sparrowhawk(), 0.62)}
	${[[626, 330], [570, 238], [512, 146]].map(([x, y]) => at(x, y, HEAT, 0.95)).join("")}</g>${label(680, 212, "Wärme", PAPER, "#b34414", 38)}${label(570, 54, "wenig Energie", PAPER, BROWN, 38)}${label(158, 344, "viel Energie", PAPER, BROWN, 35)}`,
};

/* ---------- 6 what happens to a fallen leaf ---------- */
const crumbs = (n: number, colour: string, r: number, x0: number, w: number, y0: number, h: number): string =>
	Array.from({ length: n }, (_, i) => `<circle cx="${x0 + ((i * 73) % w)}" cy="${y0 + ((i * 41) % h)}" r="${r}" fill="${colour}"/>`).join("");
const eatenLeaf = `<path d="M0 0C-44-30-46-96 0-150 46-96 44-30 0 0Z" fill="#b57a3a"/><path d="M0 0V-140M0-40L-24-62M0-40L24-62M0-76L-22-98M0-76L22-98" stroke="#7a4d1f" stroke-width="5"/>`;
export const leafYear: Picture = {
	label: "Schnitt durch den Waldboden mit einer jungen Hasel links und einem Blatt am Boden, das von Monat zu Monat zerfällt",
	art: `${wash("rot6", "#cfe3ea", "#eef7e8")}<path d="M0 220Q200 210 400 220T800 216V400H0Z" fill="#6d4a2e"/><path d="M0 220Q200 210 400 220T800 216V240Q600 246 400 244T0 244Z" fill="#8a6238"/>
	<path d="M130 232C126 160 132 90 136 40" fill="none" stroke="#7d5638" stroke-width="17" stroke-linecap="round"/><path d="M130 226C110 280 80 300 50 340M132 226C140 290 130 320 140 372M134 226C180 270 250 284 330 300M150 250C190 300 200 320 220 352" fill="none" stroke="#c9a57a" stroke-width="9" stroke-linecap="round"/>
	${when("0", [[70, 60, -70], [90, 110, -80], [190, 50, 70], [200, 104, 80], [136, 40, 0]].map(([x, y, a]) => at(x > 136 ? 138 : x < 136 ? 132 : 136, y, leaf(70, 38, "#c98838"), 1, a)).join(""))}${when("1 2", '<path d="M134 90L90 60M136 70L184 40M134 130L92 116" stroke="#7d5638" stroke-width="8" stroke-linecap="round"/>')}${when("3", [[60, -70], [110, -80], [50, 70], [104, 80], [40, 0], [140, -64], [140, 66]].map(([y, a]) => at(136, y, leaf(74, 40, "#5a9a4c"), 1, a)).join(""))}
	${when("0", at(560, 236, eatenLeaf, 1.15, 74))}${when("1", `${at(560, 236, `${eatenLeaf}<g fill="#7a5a38"><circle cx="-26" cy="-60" r="14"/><circle cx="26" cy="-90" r="16"/><circle cx="-14" cy="-116" r="11"/><circle cx="18" cy="-34" r="11"/></g>`, 1.15, 74)}${at(476, 222, woodlouse(), 0.9)}${at(560, 300, earthworm(), 1)}`)}
	${when("2", `${crumbs(16, "#8a5a2c", 8, 470, 230, 224, 26)}<path d="M480 250Q560 290 640 256T760 280M520 262Q580 330 700 310" fill="none" stroke="#f4efe0" stroke-width="5"/>${[[600, 222], [650, 224]].map(([x, y]) => at(x, y, '<path d="M-7 0V-30H7V0Z" fill="#f1e6cf"/><path d="M-28-28C-24-60 24-60 28-28Z" fill="#c9683a"/>')).join("")}`)}
	${when("3", `<g>${crumbs(13, "#ffd34d", 8, 340, 330, 262, 60)}</g>${arrow(470, 300, 348, 302, "#ffd34d", 8)}`)}
	${["Oktober", "Dezember", "April", "Juni"].map((m, i) => when(String(i), label(644, 48, m, PAPER, INK, 44))).join("")}${when("3", label(560, 362, "Mineralsalze", PAPER, BROWN, 38))}`,
};
const JAR = "M-120-250C-150-230-170-200-170-160V-20a28 28 0 0 0 28 28H142a28 28 0 0 0 28-28V-160C170-200 150-230 120-250Z";
export const bottle: Picture = {
	label: "Ein verschlossener Flaschengarten nach einem Jahr: Glas, Erde und eine Pflanze; Licht und Zersetzer lassen sich einstellen",
	art: `<rect width="800" height="400" fill="#e9dfc8"/><path d="M0 340H800V400H0Z" fill="#a87b4a"/>${when("l1", `${sun(90, 80, 38)}${arrow(150, 116, 226, 156, "#e0a02e", 9)}`)}
	${at(400, 348, `<path d="${JAR}" fill="#dff1f8"/><path d="M-170-90H170V-20a28 28 0 0 1-28 28H-142a28 28 0 0 1-28-28Z" fill="#6d4a2e"/>${when("l1+z1", `${at(-60, -88, bean(130, 0, 3))}${at(50, -88, bean(110, 8, 3))}${crumbs(8, "#ffd34d", 7, -140, 280, -60, 46)}${at(90, -30, earthworm(), 0.6)}`)}${when("l1+z0", `${at(-40, -88, `<g opacity=".95">${bean(64, 14, 1).replace(/#[0-9a-f]{6}/g, "#c9c26a")}</g>`)}${at(40, -86, leafPile(210))}${at(-90, -88, leafPile(110))}`)}${when("l0", `<path d="M-50-88C-46-130-20-140 10-104M50-88C50-120 84-126 100-96" fill="none" stroke="#b5ac5a" stroke-width="9" stroke-linecap="round"/>${at(8, -100, leaf(40, 18, "#b5a24a"), 1, 130)}${at(98, -92, leaf(36, 16, "#b5a24a"), 1, 140)}`)}<path d="${JAR}" fill="none" stroke="#8fb0bd" stroke-width="8"/><rect x="-124" y="-278" width="248" height="34" rx="8" fill="#c98f5a"/>`)}
	${when("l0", '<rect width="800" height="400" fill="#141a30" opacity=".34"/>')}${when("l1+z1", at(660, 110, tick("#2f9a4c", 2.2)))}${when("l0 z0", at(660, 110, cross("#d2423a", 2.2)))}`,
};

/* ---------- 7 what happens to the hedge ---------- */
const stumps = '<g fill="#a87b4a" stroke="#6b4a30" stroke-width="4"><path d="M-150 0V-22H-126V0ZM-30 0V-18H-4V0ZM90 0V-24H116V0Z"/></g>';
export const plans: Picture = {
	label: "Die Hecke am Weg im Juni: ganz da, ganz entfernt, Stück für Stück gepflegt oder entfernt und an anderer Stelle klein neu gepflanzt",
	art: `${outdoor("#a9d8ea", "#eef7e8", "#b5d99c", "#8cc270")}${ground(320)}${sun(80, 60, 32)}
	${when("0", `${at(400, 326, bush("#5a9a4c", dots(7, () => blossom(9, "#fbd3dd"))), 1.45)}${at(410, 170, nest(3), 0.9)}${at(560, 92, blackbird(), 0.8)}`)}
	${when("1", `${at(240, 326, stumps, 1.1)}${at(560, 326, stumps, 1.1)}${label(400, 180, "Boden 27 °C, trocken", PAPER, RED, 38)}`)}
	${when("2", `${at(210, 326, bush(), 0.95)}${at(630, 326, bush(), 0.8)}${at(436, 326, stumps, 0.6)}${at(210, 206, nest(3), 0.9)}${at(640, 170, blackbird(), 0.8)}${label(430, 60, "Zwei Drittel bleiben.", PAPER, GREEN, 38)}`)}
	${when("3", `${at(200, 326, stumps, 1)}${[500, 570, 640, 710].map((x) => at(x, 324, `<path d="M0 0V-44" stroke="#6b4a30" stroke-width="6"/>${at(0, -36, leaf(26, 14, "#6db35a"), 1, -40)}${at(0, -36, leaf(26, 14, "#6db35a"), 1, 40)}`)).join("")}${label(420, 180, "Dicht erst in vielen Jahren", PAPER, BROWN, 38)}`)}`,
};
