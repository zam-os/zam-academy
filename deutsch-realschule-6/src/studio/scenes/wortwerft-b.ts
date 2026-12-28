// Pictures of the room "Wortwerft", second half: genauer sagen, richtig schreiben.
import { figure } from "../people";
import { at, type Picture, since, when } from "./picture";
import {
	arrow,
	book,
	indoor,
	outdoor,
	sheet,
	table,
	text,
	tree,
} from "./props";
import { captain, pier, sail, sign, water } from "./wortwerft-a";

/* ---------- Attribute und Relativsatz: welches Boot? ---------- */
const boat = (colour: string, s: number, star = false) =>
	at(0, 0, `${sail(colour)}<path d="M-64-12H72L52 24H-44Z" fill="#8a5a34"/><path d="M-64-12H72" stroke="#fff" stroke-width="5" opacity=".5"/>${star ? '<circle cx="32" cy="-58" r="17" fill="#fff"/><path d="M26-68h9a6 6 0 0 1 0 10h-9zM26-58h10a6 6 0 0 1 0 11h-10z" fill="#2a2430"/>' : ""}`, s);
const faded = (from: number, x: number, art: string) =>
	`${when(["0", "1", "2"].slice(0, from).join(" "), at(x, 276, art))}${since(from, `<g opacity=".28">${at(x, 276, art)}</g>`)}`;
export const whichBoat: Picture = {
	label: "Fünf Boote im Hafen, große und kleine, mit roten und blauen Segeln",
	art: `${outdoor("#a9d6ec", "#eef8ea", "#9fcfae", "#4f9fd0")}${water(262)}${pier(-20, 356, 840)}
	${faded(1, 90, boat("#d2423a", 1.12))}${at(250, 276, boat("#d2423a", 0.74, true))}${faded(2, 390, boat("#2f6db5", 0.74))}${faded(3, 530, boat("#d2423a", 0.74))}${faded(1, 690, boat("#2f6db5", 1.12))}
	${when("0", at(400, 44, sign("das Boot", 230)))}${when("1", at(400, 44, sign("das kleine Boot", 370)))}${since(2, at(400, 44, sign("das kleine Boot mit dem roten Segel,", 744, "#fffdf6", "#2a2430", 36)))}
	${when("3", `${at(440, 112, sign("das Ben gebaut hat", 430, "#fff0c2"))}${at(170, 372, figure("ben", { mood: "happy", glance: 4, right: [44, -112, 62, -146] }), 0.66)}`, "drop-in")}`,
};

/* ---------- das und dass: die Prüfluken ---------- */
const hatch = (id: string, x: number, y: number, word: string, good: boolean) =>
	`${when(`!${id}`, at(x, y, '<rect x="-62" y="-34" width="124" height="68" rx="14" fill="#22304f" stroke="#f2b632" stroke-width="6"/><circle r="7" cx="-24" fill="#f2b632"/><circle r="7" fill="#f2b632"/><circle r="7" cx="24" fill="#f2b632"/>'))}${when(id, at(x, y, `<rect x="-62" y="-34" width="124" height="68" rx="14" fill="${good ? "#bfe6c4" : "#cfe0f3"}" stroke="${good ? "#2f9a4c" : "#2f6db5"}" stroke-width="6"/>${text(word, 44)}`), "drop-in")}`;
export const testHatches: Picture = {
	label: "Ein Schiffsrumpf mit einem Satz in drei Zeilen und drei geschlossenen Luken",
	art: `${outdoor("#a9d6ec", "#eef8ea")}${water(330)}<path d="M14 40H786L742 372H58Z" fill="#dfe6ec"/><path d="M14 40H786" stroke="#d2423a" stroke-width="16"/>
	${at(230, 110, text("Ich hoffe,", 46))}${at(556, 110, text("du", 46))}
	${at(496, 208, text("Buch,", 46))}
	${at(490, 306, text("dort liegt, bald liest.", 44))}
	${hatch("one", 440, 110, "dass", false)}${hatch("two", 330, 208, "das", true)}${hatch("three", 158, 306, "das", true)}`,
};

/* ---------- Nominalisierung: der Buchstabenkran ---------- */
const plank = (words: string, w: number, colour: string) =>
	`<rect x="${-w / 2}" y="-46" width="${w}" height="92" rx="10" fill="${colour}"/>${text(words, 60, "#2a2430")}`;
const pulled = (first: string) =>
	`<path d="M470 24V128" stroke="#33303c" stroke-width="7"/><path d="M450 128Q450 152 470 152T490 132" fill="none" stroke="#33303c" stroke-width="8" stroke-linecap="round"/>${at(470, 226, `<rect x="-46" y="-66" width="92" height="132" rx="10" fill="#ffd166"/>${text(first, 96, "#7a3d1e")}`)}`;
export const letterCrane: Picture = {
	label: "Ein Kran in der Werft, an seinem Haken hängt der Anfangsbuchstabe von angeln",
	art: `${indoor("#dfe6ea", "#a9927a", "#7d6750")}<path d="M0 24H800" stroke="#e07a1a" stroke-width="18"/><path d="M60 24V312M740 24V312" stroke="#e07a1a" stroke-width="16"/>
	${when("0", `<path d="M470 24V70" stroke="#33303c" stroke-width="7"/><path d="M450 70Q450 94 470 94T490 74" fill="none" stroke="#33303c" stroke-width="8" stroke-linecap="round"/>${at(470, 246, plank("a", 76, "#e6e2d6"))}${at(620, 246, plank("ngeln", 212, "#e6e2d6"))}${at(270, 246, '<rect x="-120" y="-46" width="240" height="92" rx="10" fill="none" stroke="#7d6750" stroke-width="6" stroke-dasharray="14 12"/>')}`)}
	${when("1", `${at(300, 246, plank("das", 170, "#cfe0f3"))}${pulled("A")}${at(628, 246, plank("ngeln", 212, "#ffe7b0"))}`, "drop-in")}
	${when("2", `${at(288, 246, plank("beim", 210, "#cfe0f3"))}${pulled("A")}${at(628, 246, plank("ngeln", 212, "#ffe7b0"))}`, "drop-in")}
	${when("3", `<path d="M470 24V70" stroke="#33303c" stroke-width="7"/><path d="M450 70Q450 94 470 94T490 74" fill="none" stroke="#33303c" stroke-width="8" stroke-linecap="round"/>${at(300, 246, plank("wir", 170, "#d6efd9"))}${at(470, 246, plank("a", 76, "#d6efd9"))}${at(620, 246, plank("ngeln", 212, "#d6efd9"))}`, "drop-in")}
	${when("1 2", at(400, 356, text("wird zum Nomen", 42, "#fff8e6")))}${when("3", at(400, 356, text("bleibt ein Verb", 42, "#fff8e6")))}`,
};

/* ---------- Fremdwörter: die Bausteinmaschine ---------- */
const half = (words: string, w: number, colour: string) => `<rect x="${-w / 2}" y="-38" width="${w}" height="76" rx="12" fill="${colour}"/>${text(words, 50, "#fff")}`;
const telephone = '<path d="M-70 40C-70 0-40-14 0-14S70 0 70 40Z" fill="#c2452f"/><circle cy="16" r="25" fill="#fff"/><circle cy="16" r="9" fill="#c2452f"/><path d="M-84-26C-84-66 84-66 84-26V-8H46V-26C20-34-20-34-46-26V-8H-84Z" fill="#8f2f24"/>';
const micro = '<rect x="-26" y="-90" width="52" height="86" rx="26" fill="#8b93a7"/><path d="M-26-64H26M-26-46H26M-26-28H26" stroke="#5f6472" stroke-width="5"/><path d="M-42-40V-22C-42 24 42 24 42-22V-40M0 12V48M-32 50H32" fill="none" stroke="#33303c" stroke-width="9" stroke-linecap="round"/>';
const telescope = '<g transform="rotate(-26)"><rect x="-90" y="-20" width="76" height="40" rx="5" fill="#c98a1f"/><rect x="-16" y="-27" width="66" height="54" rx="5" fill="#a96f12"/><rect x="48" y="-34" width="52" height="68" rx="6" fill="#33415c"/></g><path d="M0 14L-40 66M0 14L40 66" stroke="#6b4630" stroke-width="10" stroke-linecap="round"/>';
const microscope = '<path d="M-54 62H54V48H-54Z" fill="#33415c"/><path d="M20 48C62 20 52-46 8-54" fill="none" stroke="#33415c" stroke-width="16"/><g transform="rotate(-18)"><rect x="-20" y="-88" width="34" height="84" rx="6" fill="#4f94bd"/><rect x="-14" y="-104" width="22" height="20" fill="#33303c"/><rect x="-14" y="-6" width="22" height="18" fill="#33303c"/></g><path d="M-44 26H24" stroke="#33415c" stroke-width="9"/>';
export const wordMachine: Picture = {
	label: "Eine Maschine setzt vorne und hinten je einen Wortbaustein ein, darunter liegt ein Gerät",
	art: `${indoor("#e4e0f0", "#8a7a9c", "#6b5c80")}<path d="M70 40H730V160H70Z" fill="#5f6472"/><path d="M84 54H716V146H84Z" fill="#33303c"/><g fill="#f2b632"><circle cx="100" cy="184" r="12"/><circle cx="140" cy="184" r="12"/><circle cx="660" cy="184" r="12"/><circle cx="700" cy="184" r="12"/></g><path d="M320 160H480L520 206H280Z" fill="#5f6472"/>
	${when("a0", at(290, 100, half("Tele", 190, "#2f6db5")))}${when("a1", at(280, 100, half("Mikro", 210, "#8f5aa8")))}${when("b0", at(494, 100, half("fon", 190, "#b0521c")))}${when("b1", at(500, 100, half("skop", 190, "#24693a")))}
	${at(400, 388, table(330, "#c98a55", 60))}
	${when("a0+b0", at(400, 284, telephone, 0.95))}${when("a1+b0", at(400, 276, micro, 0.95))}${when("a0+b1", at(400, 270, telescope, 0.84))}${when("a1+b1", at(400, 282, microscope, 0.76))}
	${when("a0", at(150, 262, text("fern", 48, "#2f6db5")))}${when("a1", at(150, 262, text("klein", 48, "#6f3f8a")))}${when("b0", at(650, 262, text("Stimme", 46, "#a0451a")))}${when("b1", at(650, 262, text("schauen", 46, "#24693a")))}`,
};

/* ---------- Zeichensetzung: Wer schnarcht? ---------- */
const chef = '<path d="M-30 0V-26C-52-30-48-62-24-58-18-80 18-80 24-58 48-62 52-30 30-26V0Z" fill="#fff" stroke="#d5d9e2" stroke-width="4"/>';
const hammock = (x: number, sleeper: string) =>
	`<path d="M${x - 170} 176L${x - 126} 246M${x + 170} 176L${x + 126} 246" stroke="#e8c48a" stroke-width="6"/>${at(x - 86, 282, sleeper, 0.86, 90)}<path d="M${x - 128} 244Q${x} 352 ${x + 128} 244Q${x + 60} 366 ${x} 366T${x - 128} 244Z" fill="#f2b632"/><path d="M${x - 104} 276Q${x} 366 ${x + 104} 276" fill="none" stroke="#c98a1f" stroke-width="5"/>`;
const cook = (pose: Parameters<typeof figure>[1]) => `${figure("tom", pose)}${at(0, -176, chef)}`;
export const whoSnores: Picture = {
	label: "Der Koch und der Kapitän stehen unter Deck, zwischen ihnen ein Schild ohne Satzzeichen",
	art: `<rect width="800" height="400" fill="#9a6a42"/><path d="M0 70H800M0 140H800M0 210H800M0 280H800" stroke="#7d5232" stroke-width="5"/><path d="M0 340H800V400H0Z" fill="#6b4630"/>
	${when("0", `${at(200, 384, cook({ mood: "think", glance: 4 }))}${at(600, 384, captain({ mood: "think", glance: -4 }))}${at(400, 54, sign("der Koch sagt der Kapitän schnarcht", 740, "#fff3cf", "#2a2430", 36))}`)}
	${when("1", `${at(150, 388, cook({ mood: "sing", glance: 4, right: [46, -110, 66, -130] }))}${hammock(570, captain({ mood: "asleep" }))}${at(400, 68, sheet(560, 116, `${at(0, -26, text("Der Koch sagt:", 40))}${at(0, 26, text("„Der Kapitän schnarcht.“", 40))}`, "#fff3cf"))}${at(650, 176, text("chrrr", 50, "#fff3cf"))}`, "drop-in")}
	${when("2", `${at(650, 388, captain({ mood: "sing", glance: -4, left: [-46, -110, -66, -130] }))}${hammock(250, cook({ mood: "asleep" }))}${at(400, 68, sheet(640, 116, `${at(0, -26, text("„Der Koch“, sagt der Kapitän,", 40))}${at(0, 26, text("„schnarcht.“", 40))}`, "#d9e8f6"))}${at(330, 176, text("chrrr", 50, "#fff3cf"))}`, "drop-in")}`,
};

/* ---------- Schreibstrategien: die Werkzeugwand ---------- */
const coil = '<g fill="none" stroke="#d9a860" stroke-width="9"><circle r="34"/><circle r="20"/></g><path d="M30 16Q48 40 40 62" fill="none" stroke="#d9a860" stroke-width="9" stroke-linecap="round"/>';
const mirror = '<circle r="34" fill="#dff1fb" stroke="#33415c" stroke-width="10"/><path d="M24 26L50 58" stroke="#33415c" stroke-width="14" stroke-linecap="round"/><path d="M-16-12Q-6-24 8-22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>';
export const toolWall: Picture = {
	label: "Eine Werkzeugwand mit Seil, Lupe und Wörterbuch, darunter eine Werkbank",
	art: `<rect width="800" height="400" fill="#8a6a4a"/><g fill="#6f5238">${Array.from({ length: 48 }, (_, i) => `<circle cx="${40 + (i % 16) * 48}" cy="${30 + Math.floor(i / 16) * 50}" r="5"/>`).join("")}</g><path d="M0 330H800V400H0Z" fill="#c98f5a"/><path d="M0 330H800" stroke="#fff" stroke-width="6" opacity=".3"/>
	${at(150, 84, coil)}${at(400, 78, mirror)}${at(650, 124, book("#2f6db5", 76, 94))}
	${when("0", `${at(150, 240, sign("Kor?", 200, "#fffdf6", "#2a2430", 54, 90))}${at(400, 240, sign("B?me", 200, "#fffdf6", "#2a2430", 54, 90))}${at(650, 240, sign("M?s", 180, "#fffdf6", "#2a2430", 54, 90))}`)}
	${when("1", `<circle cx="150" cy="90" r="66" fill="none" stroke="#ffd166" stroke-width="9"/>${at(210, 240, sign("Korb", 200, "#fffdf6", "#2a2430", 60, 100))}<path d="M316 240H436" stroke="#d9a860" stroke-width="10" stroke-dasharray="20 12"/>${at(560, 240, sign(`Kör<tspan fill="#c2452f">b</tspan>e`, 250, "#d9e8f6", "#2a2430", 60, 100))}${at(400, 366, text("verlängern", 44))}`, "drop-in")}
	${when("2", `<circle cx="404" cy="84" r="66" fill="none" stroke="#ffd166" stroke-width="9"/>${at(200, 240, sign(`B<tspan fill="#c2452f">au</tspan>m`, 220, "#d9e8f6", "#2a2430", 60, 100))}${at(366, 300, tree("#7fc46a"), 0.62)}${arrow(430, 240, 484, 240, "#fff3cf", 10)}${at(626, 240, sign(`B<tspan fill="#c2452f">äu</tspan>me`, 260, "#fffdf6", "#2a2430", 60, 100))}${at(400, 366, text("ableiten", 44))}`, "drop-in")}
	${when("3", `<circle cx="650" cy="78" r="70" fill="none" stroke="#ffd166" stroke-width="9"/>${at(400, 240, sign(`das M<tspan fill="#c2452f">oo</tspan>s`, 340, "#fffdf6", "#2a2430", 50, 100))}${at(400, 366, text("nachschlagen und merken", 44))}`, "drop-in")}`,
};

/* ---------- s-Laute: Gießen durch die Zeit ---------- */
const can = '<path d="M-34-40H30V28H-34Z" fill="#3f8fc4"/><path d="M30-6L78-36 86-26 30 22Z" fill="#3f8fc4"/><path d="M74-46L96-30" stroke="#2d6d99" stroke-width="10" stroke-linecap="round"/><path d="M-34-30C-72-34-72 20-34 16" fill="none" stroke="#2d6d99" stroke-width="9"/>';
const pot = (grown: number) =>
	`<path d="M0-60V${-90 - grown * 44}" stroke="#3f8f4f" stroke-width="9"/>${Array.from({ length: grown + 1 }, (_, i) => `<path d="M0 ${-84 - i * 38}C-40 ${-110 - i * 38}-56 ${-96 - i * 38}-60 ${-78 - i * 38}-34 ${-68 - i * 38}-14 ${-72 - i * 38} 0 ${-84 - i * 38}ZM0 ${-98 - i * 38}C40 ${-124 - i * 38} 56 ${-110 - i * 38} 60 ${-92 - i * 38} 34 ${-82 - i * 38} 14 ${-86 - i * 38} 0 ${-98 - i * 38}Z" fill="#5da55f"/>`).join("")}<path d="M-46-62H46L34 0H-34Z" fill="#c9683e"/><path d="M-52-68H52V-50H-52Z" fill="#b0562f"/>`;
/** The word with its vowel marked: a long bar or a short dot below. */
const vowel = (w: number, art: string, mark: string) => at(500, 88, sheet(w, 126, `${at(0, -16, art)}${mark}`, "#fffdf6"));
const long = (x: number, w: number) => `<path d="M${x - w / 2} 38h${w}" stroke="#2f6db5" stroke-width="10" stroke-linecap="round"/>`;
const short = (x: number) => `<circle cx="${x}" cy="38" r="9" fill="#c2452f"/>`;
export const wateringTime: Picture = {
	label: "Leila und eine Topfpflanze auf dem Deck, darüber das Verb gießen in verschiedenen Formen",
	art: `${outdoor("#a9d6ec", "#eef8ea")}${water(286)}<path d="M0 340H800V400H0Z" fill="#a9744a"/><path d="M0 346H800" stroke="#fff" stroke-width="5" opacity=".3"/>
	${when("0", `${at(260, 388, figure("leila", { mood: "happy", glance: 5, right: [48, -108, 78, -124], holds: at(104, -116, can, 0.8, 18) }))}${at(520, 388, pot(0))}<path d="M440 276Q470 292 478 318M452 268Q490 284 500 312" fill="none" stroke="#3f8fc4" stroke-width="7" stroke-dasharray="4 14" stroke-linecap="round"/>${vowel(400, text("sie gießt", 60), long(20, 46))}`)}
	${when("1", `${at(260, 388, figure("leila", { mood: "think", glance: 5 }))}${at(350, 380, can, 0.8)}${at(520, 388, pot(1))}${vowel(400, text("sie goss", 60), short(22))}`, "drop-in")}
	${when("2", `${at(260, 388, figure("leila", { mood: "happy", glance: 5, left: [-46, -124, -58, -168], right: [46, -124, 58, -168] }))}${at(520, 388, pot(2))}${vowel(560, text("sie hat gegossen", 56), short(96))}`, "drop-in")}`,
};

/* ---------- Wörterbuch: der Fuchs im Taxi ---------- */
export const foxTaxi: Picture = {
	label: "Ein Fuchs sitzt am Steuer eines gelben Taxis und hält einen Keks aus dem Fenster",
	art: `${outdoor("#bfe3f0", "#f3f6dc", "#a3d08c", "#8b93a7")}
	<path d="M0 340H800V400H0Z" fill="#6c7484"/><path d="M20 372H780" stroke="#fff" stroke-width="6" stroke-dasharray="40 30"/>
	<path d="M250 210L306 108H560L640 210Z" fill="#f2b632"/><path d="M120 330V244Q122 212 160 208H690Q726 212 730 250V330Z" fill="#f2b632"/><path d="M272 206L318 124H420V206Z" fill="#dff1fb"/><path d="M438 206V124H550L614 206Z" fill="#dff1fb"/>
	<path d="M120 300H730V330H120Z" fill="#d99a1e"/><path d="M150 262H700" stroke="#22252e" stroke-width="16" stroke-dasharray="16 16"/>
	<circle cx="236" cy="336" r="44" fill="#22252e"/><circle cx="236" cy="336" r="18" fill="#c9d3dc"/><circle cx="610" cy="336" r="44" fill="#22252e"/><circle cx="610" cy="336" r="18" fill="#c9d3dc"/><path d="M120 244H142V270H120Z" fill="#fff3b8"/>
	<g transform="translate(424 268)"><path d="M-66-92L-66-122-44-102ZM-34-100L-16-122-18-88Z" fill="#c2602a"/><path d="M-72-92C-60-108-28-108-18-88-18-70-26-62-34-62H-56C-70-62-78-78-72-92Z" fill="#e07a3a"/><path d="M-88-66C-72-74-56-72-42-66-50-60-74-58-88-66Z" fill="#fff"/><circle cx="-88" cy="-68" r="6" fill="#2a2024"/><circle cx="-54" cy="-86" r="5" fill="#2a2024"/></g>
	<path d="M338 210Q300 206 262 178" fill="none" stroke="#e07a3a" stroke-width="16" stroke-linecap="round"/><circle cx="236" cy="162" r="32" fill="#d9a05a"/><g fill="#6b4630"><circle cx="226" cy="152" r="5"/><circle cx="246" cy="158" r="5"/><circle cx="232" cy="172" r="5"/></g>
	${at(434, 76, sheet(150, 58, text("TAXI", 40), "#fffdf6"))}<path d="M700 330V120" stroke="#6b4630" stroke-width="10"/>
	${at(672, 96, sheet(230, 66, text("unterwegs", 38), "#d9e8f6"))}
	${when("fox", '<ellipse cx="376" cy="186" rx="62" ry="52" fill="none" stroke="#c2452f" stroke-width="9"/>')}${when("taxi", '<rect x="346" y="38" width="176" height="78" rx="24" fill="none" stroke="#c2452f" stroke-width="9"/>')}${when("cookie", '<circle cx="236" cy="162" r="46" fill="none" stroke="#c2452f" stroke-width="9"/>')}${when("sign", '<rect x="546" y="54" width="246" height="86" rx="24" fill="none" stroke="#c2452f" stroke-width="9"/>')}
	${when("fox", at(376, 262, sheet(110, 60, text("chs", 42, "#a33524"))), "drop-in")}${when("taxi", at(306, 60, sheet(60, 60, text("x", 46, "#a33524"))), "drop-in")}${when("cookie", at(150, 120, sheet(84, 60, text("ks", 42, "#a33524"))), "drop-in")}${when("sign", at(746, 176, sheet(84, 60, text("gs", 42, "#a33524"))), "drop-in")}`,
};
/** The two words that head a double page of a dictionary. */
const heads = [["Qualle", "Quark"], ["Quarz", "Quelle"], ["quer", "Quitte"], ["Quiz", "Quote"]];
export const pageHeads: Picture = {
	label: "Eine aufgeschlagene Doppelseite im Wörterbuch, oben links und oben rechts steht je ein Leitwort",
	art: `<rect width="800" height="400" fill="#c99a6b"/><path d="M60 40Q230 10 400 46Q570 10 740 40V372Q570 344 400 380Q230 344 60 372Z" fill="#fffdf6"/><path d="M400 46V380" stroke="#c9c3d6" stroke-width="7"/>
	<g stroke="#c9c3d6" stroke-width="8" stroke-linecap="round">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M100 ${156 + i * 33}H${[340, 300, 350, 320, 344, 280][i]}M452 ${156 + i * 33}H${[690, 700, 640, 696, 660, 620][i]}"/>`).join("")}</g>
	${heads.map(([a, b], i) => when(`p${i}`, `${at(200, 88, text(a, 52, "#1f3a56"))}${at(600, 88, text(b, 52, "#1f3a56"))}`)).join("")}<path d="M100 122H350M450 122H700" stroke="#1f3a56" stroke-width="5"/>`,
};
