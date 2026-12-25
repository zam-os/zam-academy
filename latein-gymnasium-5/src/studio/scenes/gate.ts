// Pictures of the first site, the city gate: how words sound, what they mean
// in a sentence, how they are built and where they have travelled to.
import { GREEN, INK, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, sheet, star, text } from "./props";
import {
	amphora,
	archway,
	boat,
	chain,
	cypress,
	pine,
	person,
	pop,
	rome,
	sea,
	sign,
	shield,
	slab,
	square,
	sword,
} from "./rome";

/* ---------- which syllable carries the stress ---------- */
/** Three syllable stones; the stressed one stands high and red. */
const syllables = (look: string, parts: string[], tone: number, note: string): string =>
	when(
		look,
		`${parts.map((part, i) => at(330 + i * 170, i === tone ? 186 : 236, i === tone ? `${at(0, -76, star(20))}${slab(part, RED, "#fff", 64)}` : slab(part, "#f7ecd6", INK, 58))).join("")}<path d="M500 292V312" stroke="${INK}" stroke-width="5"/>${at(500, 344, sign([note], 38))}`,
		"drop-in",
	);
export const stress: Picture = {
	label:
		"Lucia klatscht vor drei Silbensteinen: Der betonte Stein steht höher, ist rot und trägt einen Stern; darunter steht, wie die vorletzte Silbe gebaut ist",
	art: `${rome()}${person("lucia", 130, 384, 1.3, { mood: "sing", left: [-44, -110, -8, -122], right: [44, -110, 8, -122] })}
	${when("0", `${[0, 1, 2].map((i) => at(330 + i * 170, 236, slab("?", "#f7ecd6", "#8a6a3f", 58))).join("")}`)}
	${syllables("1", ["fē", "mi", "na"], 0, "i ist kurz")}${syllables("2", ["a", "mī", "cus"], 1, "ī ist lang")}${syllables("3", ["ma", "gis", "ter"], 1, "s + t dahinter")}${syllables("4", ["dē", "fēn", "sor"], 1, "ē lang, n + s")}`,
};

/* ---------- one verb, three meanings ---------- */
const petit = (look: string, value: string, art: string): string =>
	when(look, `${art}${at(400, 46, sign([value], 46))}`);
export const petere: Picture = {
	label:
		"Das Wort petit in drei Szenen: Ein Soldat läuft mit dem Schwert auf einen Feind zu, ein Schiff steuert auf eine Insel zu, Lucia streckt der Mutter die Hände entgegen",
	art: `${rome()}
	${when("0", `${person("miles", 170, 384, 1.1, { holds: at(32, -68, sword) })}${at(400, 372, boat(), 0.8)}${person("lucia", 640, 384, 1.1, { left: [-52, -120, -74, -146] })}${at(400, 46, sign(["… petit."], 46))}`)}
	${petit("1", "Mīles hostem petit.", `${person("miles", 260, 384, 1.3, { mood: "worried", glance: 4, right: [52, -124, 82, -134], holds: `${at(82, -134, sword, 1, 40)}${at(-40, -70, shield(), 0.8)}` })}${person("hostis", 570, 384, 1.3, { mood: "worried", glance: -4, left: [-46, -120, -30, -156], right: [46, -120, 30, -156] })}`)}
	${petit("2", "Nauta īnsulam petit.", `${sea()}${at(650, 300, `<path d="M-130 20C-100-50-40-66 0-66S100-50 130 20Z" fill="#e8d29a"/>${at(-20, -50, pine, 0.8)}${at(50, -40, cypress, 0.7)}`)}${at(270, 330, boat(), 1.3)}${arrow(392, 290, 490, 290, "#fff", 10)}`)}
	${petit("3", "Puella auxilium petit.", `${person("lucia", 290, 384, 1.24, { mood: "worried", glance: 4, right: [54, -126, 78, -150], left: [-10, -120, 60, -140] })}${person("mater", 520, 384, 1.36, { glance: -4, left: [-52, -118, -74, -122] })}`)}`,
};

/* ---------- a family tree of words ---------- */
const leaf = (look: string, x: number, y: number, value: string, colour: string = GREEN): string =>
	pop(look, at(x, y, sign([value], 42, colour, "#fff")));
export const wordTree: Picture = {
	label:
		"Ein Baum mit der Wurzel am-: Nach und nach wachsen die Wörter amāre, amīcus, amīcitia und inimīcus an den Ästen; Lucia gießt",
	art: `${rome("#a9d8ec")}<path d="M430 392C424 320 426 250 430 180M428 290C370 250 320 230 270 224M430 270C500 230 560 220 610 218M430 210C400 160 340 130 290 112M432 200C470 150 530 120 590 104" fill="none" stroke="#7d5638" stroke-width="16" stroke-linecap="round"/><path d="M430 384C390 392 360 398 330 400M430 384C470 392 500 398 540 400" stroke="#7d5638" stroke-width="12" stroke-linecap="round" fill="none"/><g fill="#7cbb66" opacity=".6">${[[250,150,70],[330,96,80],[440,74,84],[550,92,80],[630,150,70],[360,176,66],[520,176,66]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
	${at(430, 344, slab("am-", "#5c4632", "#fff", 56))}
	${leaf("1 2 3 4", 268, 214, "amāre")}${leaf("2 3 4", 604, 208, "amīcus")}${leaf("3 4", 270, 110, "amīcitia")}${leaf("4", 610, 100, "in-imīcus", RED)}
	${person("lucia", 110, 388, 1.1, { mood: "happy", right: [50, -100, 74, -96], holds: `${at(92, -66, amphora(), 0.5, 80)}<path d="M126-62q22 10 26 44" stroke="#5aa9d6" stroke-width="7" fill="none" stroke-dasharray="8 7"/>` })}`,
};

/* ---------- prefixes send the box somewhere ---------- */
const crate = `<rect x="-32" y="-46" width="64" height="46" rx="4" fill="#c98f5a"/><path d="M-32-46L32 0M-32 0L32-46M-32-23H32" stroke="#8a5a2b" stroke-width="4"/>`;
const shop = `<path d="M-120 0V-190H120V0Z" fill="#efd9a8"/><path d="M-138-186L0-250 138-186Z" fill="#c8694a"/><path d="M-56 0V-120H56V0Z" fill="#5c3a28"/>`;
const word = (look: string, front: string, colour: string): string =>
	pop(look, at(400, 52, chain([[front, colour], ["portāre"]])));
export const prefixes: Picture = {
	label:
		"Marcus trägt eine Kiste: ins Haus hinein, aus dem Haus heraus, zurück oder zu Lucia hin; oben steht das passende Verb aus Vorsilbe und portāre",
	art: `${rome()}${at(620, 384, shop)}
	${when("0", `${at(400, 52, slab("portāre", "#f7ecd6", INK, 54))}${person("marcus", 330, 388, 1.2, { left: [-46, -92, -18, -92], right: [46, -92, 18, -92], holds: at(0, -78, crate) })}`)}
	${when("1", `${person("marcus", 470, 388, 1.2, { left: [-20, -92, 20, -92], right: [50, -92, 60, -92], holds: at(44, -78, crate), glance: 4 })}${arrow(520, 250, 606, 330, RED, 11)}`)}${when("2", `${person("marcus", 420, 388, 1.2, { left: [-60, -92, -62, -92], right: [20, -92, -20, -92], holds: at(-44, -78, crate), glance: -4 })}${arrow(604, 330, 480, 240, RED, 11)}`)}
	${when("3", `${person("marcus", 300, 388, 1.2, { left: [-60, -92, -62, -92], right: [20, -92, -20, -92], holds: at(-44, -78, crate), glance: -4 })}<path d="M470 210C400 130 250 130 170 230M170 230l4-34M170 230l32-14" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>`)}${when("4", `${person("lucia", 130, 388, 1.2, { right: [52, -110, 74, -118], glance: 4 })}${person("marcus", 330, 388, 1.2, { left: [-60, -92, -62, -92], right: [20, -92, -20, -92], holds: at(-44, -78, crate), glance: -4 })}${arrow(280, 200, 190, 200, RED, 11)}`)}
	${word("1", "im", RED)}${word("2", "ex", RED)}${word("3", "re", RED)}${word("4", "ap", RED)}`,
};

/* ---------- short letters on stone ---------- */
const full = (look: string, latin: string, german: string): string =>
	pop(look, `<rect x="40" y="292" width="720" height="100" rx="14" fill="#fffdf6" stroke="#b8332a" stroke-width="5"/>${at(400, 320, text(latin, 42, RED))}${at(400, 366, text(german, 36, INK))}`);
export const shortcuts: Picture = {
	label:
		"Vier Fundstücke mit Abkürzungen: ein Bogen mit S. P. Q. R., ein Denkmal mit A. D. 1850, ein Brief mit P. S. und eine Einkaufsliste mit etc.",
	art: `${square()}${at(130, 286, archway(200, 190))}${at(130, 124, sign(["S. P. Q. R."], 38, "#f7efdc"))}
	${at(338, 286, `<path d="M-50 0H50V-18H38V-120H-38V-18H-50Z" fill="#cfd3d8"/><path d="M-46-120H46V-134H-46Z" fill="#aab0b8"/>${at(0, -134, star(20, "#c9a24a"))}${at(0, -86, text("A. D.", 36))}${at(0, -46, text("1850", 36))}`)}
	${at(520, 214, `${sheet(144, 150, "")}${at(0, -40, `<path d="M-50 0h100M-50 16h84" stroke="#9aa3b5" stroke-width="5"/>`)}${at(-22, 32, text("P. S.", 38))}`)}
	${at(696, 214, `${sheet(150, 160, "", "#fff3c4")}${at(0, -46, text("Brot", 36))}${at(0, -4, text("Käse", 36))}${at(0, 42, text("etc.", 40, RED))}`)}
	${full("1", "Senātus Populusque Rōmānus", "Senat und Volk von Rom")}${full("2", "annō Dominī", "im Jahr des Herrn = nach Christus")}${full("3", "post scrīptum", "nach dem Geschriebenen = Nachtrag")}${full("4", "et cētera", "und so weiter")}`,
};
export const SHORTCUT_SPOTS = [
	[130, 190, 90],
	[338, 210, 80],
	[520, 214, 80],
	[696, 214, 80],
] as const;

/* ---------- words on a journey ---------- */
const post = (x: number, y: number, land: string, value: string): string =>
	`${at(x, y, `<path d="M0 40V108" stroke="#7d5638" stroke-width="10"/>${at(0, -42, text(land, 36, "#fffdf6"))}${at(0, 20, sign([value], 46))}`)}`;
const journey = (look: string, latin: string, words: [string, string, string, string]): string =>
	pop(
		look,
		`${at(400, 162, slab(latin, "#5c4632", "#fff", 54))}${post(126, 88, "Italienisch", words[0])}${post(126, 262, "Spanisch", words[1])}${post(674, 88, "Französisch", words[2])}${post(674, 262, "Deutsch", words[3])}`,
	);
export const travels: Picture = {
	label:
		"Vom Torbogen in der Mitte führen vier Straßen zu Wegweisern; auf ihnen steht, was aus dem lateinischen Wort im Italienischen, Spanischen, Französischen und Deutschen geworden ist",
	art: `<rect width="800" height="400" fill="#5f9a5b"/><path d="M0 0H250Q200 60 0 60ZM800 0H560Q620 70 800 64Z" fill="#4c7f4b"/><g fill="none" stroke="#e9d5a4" stroke-width="26" stroke-linecap="round"><path d="M400 250C300 240 260 150 200 120M400 250C300 260 260 300 210 310M400 250C500 240 540 150 600 120M400 250C500 260 540 300 590 310"/></g>${at(400, 384, archway(190, 178))}${person("marcus", 400, 392, 0.8, { left: [-50, -120, -72, -140], right: [50, -120, 72, -140] })}
	${when("0", at(400, 162, slab("via", "#5c4632", "#fff", 54)))}
	${journey("1", "porta", ["porta", "puerta", "porte", "Pforte"])}${journey("2", "schola", ["scuola", "escuela", "école", "Schule"])}${journey("3", "mūrus", ["muro", "muro", "mur", "Mauer"])}${journey("4", "aqua", ["acqua", "agua", "eau", "Aquarium"])}`,
};
