// LB 3 (Politik und Gesellschaft): Castle (Burghausen), Monastery (Tegernsee),
// Secular vs Spiritual Power, Medieval Education, Three Estates, Town & Country,
// and Modern Constitutional Freedoms (GG Art. 3, 4, 12).
import { figure, type Pose, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { indoor, outdoor, sun, text, tree } from "./props";

const person = (who: Who, x: number, y: number, scale = 1, pose?: Pose): string =>
	at(x, y, figure(who, pose), scale);

/* ---------- 3.1 Wer lebte auf der Burg? ---------- */
export const castleLife: Picture = {
	label: "Schnitt durch eine mittelalterliche Burg: links das bewachte Burgtor, in der Mitte Küche und Stall, rechts der große Saal für Empfänge des Burgherrn",
	art: `${outdoor("#a8d6ee", "#f3ebd4", "#96bc70", "#7ea65a")}${sun(736, 48, 22)}
	<path d="M44 334V122H112V92H144V122H176V92H208V122H756V334Z" fill="#d8cdb4" stroke="#8a7c64" stroke-width="6"/>
	<path d="M110 334V242A40 38 0 0 1 190 242V334Z" fill="#4a382c"/>
	<rect x="244" y="160" width="218" height="174" fill="#efe4cc" stroke="#8a7c64" stroke-width="5"/>
	<rect x="494" y="140" width="236" height="194" fill="#f7eed6" stroke="#8a7c64" stroke-width="5"/>
	<path d="M274 334V272A32 28 0 0 1 338 272V334Z" fill="#c46a44"/><path d="M292 324Q306 296 320 324Z" fill="#f28a22"/>
	${person("guard", 112, 376, 0.86)}${person("baker", 392, 372, 0.84)}${person("duke", 566, 372, 0.9)}${person("merchant", 672, 372, 0.84)}
	${when("tor", label(156, 48, "Tor: Schutz", "#fffdf6", BLUE, 36))}
	${when("kueche", label(394, 354, "Küche & Stall", "#fffdf6", BROWN, 36))}
	${when("saal", label(604, 48, "Saal: Herrschaft", "#fffdf6", RED, 36))}`,
};

/* ---------- 3.2 Ein Tag im Kloster ---------- */
export const monasteryDay: Picture = {
	label: "Ein mittelalterliches Kloster: links die Kirche mit Glockenturm, in der Mitte der Klostergarten, rechts die Schreibstube (Skriptorium) mit Büchern",
	art: `${outdoor("#b2dcf0", "#f4eed8", "#9bc478", "#80ad60")}${sun(736, 48, 22)}
	<path d="M40 330V152H224V330Z" fill="#f3e8d0" stroke="#8a7c64" stroke-width="5"/><path d="M104 152V74H162V152Z" fill="#f3e8d0" stroke="#8a7c64" stroke-width="5"/><path d="M94 74L133 36 172 74Z" fill="#b84a36"/>
	<path d="M133 96C124 96 120 110 120 120H146C146 110 142 96 133 96Z" fill="#e0a92e"/>
	<rect x="248" y="232" width="218" height="106" rx="8" fill="#6ca450" stroke="#4d7a36" stroke-width="4"/><path d="M272 260H442M272 288H442M272 316H442" stroke="#4d7a36" stroke-width="6" stroke-dasharray="14 10"/>
	<rect x="492" y="136" width="276" height="198" rx="6" fill="#f7eed6" stroke="#8a7c64" stroke-width="5"/>
	<rect x="530" y="256" width="118" height="72" fill="#b08050"/><rect x="546" y="228" width="84" height="32" fill="#fffdf6" stroke="#8a7254" stroke-width="3"/>
	${person("abbess", 132, 376, 0.86)}${person("peasant", 360, 376, 0.82)}${person("monk", 672, 376, 0.88)}
	${when("kirche", label(184, 356, "Kirche: Gebet", "#fffdf6", BLUE, 36))}
	${when("garten", label(330, 48, "Garten & Gäste", "#fffdf6", GREEN, 36))}
	${when("skriptorium", label(654, 48, "Skriptorium", "#fffdf6", BROWN, 36))}`,
};

/* ---------- 3.3 Geistliche und weltliche Macht ---------- */
export const twoPowers: Picture = {
	label: "Vergleich von weltlicher Herrschaft des Herzogs links und geistlicher Macht des Abtes rechts, dazwischen das Feld Hofmark und Abgaben als gemeinsame Schnittmenge",
	art: `<rect width="800" height="400" fill="#f2ead8"/>
	<rect x="24" y="84" width="236" height="292" rx="16" fill="#f2dcd4" stroke="#b8332a" stroke-width="5"/>
	<rect x="282" y="84" width="236" height="292" rx="16" fill="#f6ecc8" stroke="#c99a2e" stroke-width="5"/>
	<rect x="540" y="84" width="236" height="292" rx="16" fill="#dce8f4" stroke="#2f5fa8" stroke-width="5"/>
	${when("0 1", person("duke", 142, 356, 1.04))}
	${when("2 3", `<g opacity=".25">${person("duke", 142, 356, 1.04)}</g>`)}
	${when("0 3", `<circle cx="400" cy="186" r="46" fill="#b8332a" stroke="#821e18" stroke-width="5"/><path d="M382 194L388 172 400 184 412 172 418 194Z" fill="#f0c878"/>${at(400, 294, text("Hofmark", 36, BROWN))}${at(400, 340, text("& Abgaben", 36, INK))}`)}
	${when("1 2", '<g opacity=".2"><circle cx="400" cy="186" r="46" fill="#b8332a" stroke="#821e18" stroke-width="5"/><path d="M382 194L388 172 400 184 412 172 418 194Z" fill="#f0c878"/></g>')}
	${when("0 2", person("abbot", 658, 356, 1.04))}
	${when("1 3", `<g opacity=".25">${person("abbot", 658, 356, 1.04)}</g>`)}
	${when("0", `${label(142, 44, "Herzog", "#fffdf6", RED, 36)}${label(384, 44, "Hofmark", "#fffdf6", BROWN, 36)}${label(656, 44, "Abt / Äbtissin", "#fffdf6", BLUE, 36)}`)}
	${when("1", label(400, 44, "Weltliche Herrschaft", "#fffdf6", RED, 38))}
	${when("2", label(400, 44, "Geistliche Macht", "#fffdf6", BLUE, 38))}
	${when("3", label(400, 44, "Kloster als Grundherr", "#fffdf6", BROWN, 38))}`,
};

/* ---------- 3.4 Erziehung und Bildung ---------- */
export const learningPlaces: Picture = {
	label: "Drei verschiedene Lernorte im Mittelalter nebeneinander: Adelshof mit Reiten, Schreibstube mit Buch und Handwerkswerkstatt mit Lederarbeit",
	art: `<rect width="800" height="400" fill="#f3ecd8"/>
	<rect x="20" y="80" width="240" height="296" rx="14" fill="#f4dfd6" stroke="#b8332a" stroke-width="5"/>
	<rect x="280" y="80" width="240" height="296" rx="14" fill="#dce9f4" stroke="#2f5fa8" stroke-width="5"/>
	<rect x="540" y="80" width="240" height="296" rx="14" fill="#e2eed8" stroke="#2c7040" stroke-width="5"/>
	${person("duke", 140, 356, 0.96)}
	${person("monk", 400, 356, 0.96)}
	${person("cobbler", 660, 356, 0.96)}
	${at(140, 140, '<path d="M-28 10L-18-16 0 0 18-16 28 10Z" fill="#e0a92e"/>')}
	${at(400, 140, '<rect x="-34" y="-22" width="68" height="44" rx="4" fill="#fffdf6" stroke="#2f5fa8" stroke-width="4"/><path d="M0-22V22M-22-4H-8M8-4H22" stroke="#2f5fa8" stroke-width="4"/>')}
	${at(660, 140, '<path d="M-26 16H26C26 0 6 0 0-14H-22Z" fill="#8a522a"/>')}
	${when("hof", label(140, 44, "Adelshof", "#fffdf6", RED, 36))}
	${when("skript", label(400, 44, "Schreibstube", "#fffdf6", BLUE, 36))}
	${when("werk", label(660, 44, "Werkstatt", "#fffdf6", GREEN, 36))}`,
};

/* ---------- 3.5 Die Ständegesellschaft ---------- */
export const threeEstates: Picture = {
	label: "Das mittelalterliche Drei-Stände-Modell als Pyramide: oben Klerus, in der Mitte Adel, unten arbeitende Menschen, daneben ein Hinweis auf die Vereinfachung des Modells",
	art: `<rect width="800" height="400" fill="#f3ebd6"/>
	<path d="M202 42L274 144H130Z" fill="#6d5aa6" opacity=".42" stroke="#2a2430" stroke-width="4"/>
	<path d="M130 148H274L334 252H70Z" fill="#c84a3c" opacity=".42" stroke="#2a2430" stroke-width="4"/>
	<path d="M70 256H334L386 364H18Z" fill="#6a9a4e" opacity=".42" stroke="#2a2430" stroke-width="4"/>
	${when("klerus", '<path d="M202 42L274 144H130Z" fill="#6d5aa6" stroke="#2a2430" stroke-width="5"/>' + label(598, 76, "Klerus: beten", "#fffdf6", "#584292", 36))}
	${when("adel", '<path d="M130 148H274L334 252H70Z" fill="#c84a3c" stroke="#2a2430" stroke-width="5"/>' + label(598, 162, "Adel: schützen", "#fffdf6", RED, 36))}
	${when("arbeit", '<path d="M70 256H334L386 364H18Z" fill="#6a9a4e" stroke="#2a2430" stroke-width="5"/>' + label(598, 248, "Arbeit: versorgen", "#fffdf6", GREEN, 36))}
	${when("grenze", label(598, 344, "Modell vereinfacht", "#fffdf6", BROWN, 36))}
	${at(202, 128, text("1", 36, "#fffdf6"))}${at(202, 214, text("2", 36, "#fffdf6"))}${at(202, 326, text("3", 36, "#fffdf6"))}`,
};

/* ---------- 3.6 Bauern, Handwerker und Kaufleute ---------- */
export const marketLink: Picture = {
	label: "Verbindung von Dorf und Stadt über den Markt: links eine Bauernfamilie mit Korn, in der Mitte ein Salzhändler am Marktstand, rechts eine Schusterin in ihrer Werkstatt",
	art: `${outdoor("#b2dcf0", "#f4ecd4", "#a8c87a", "#8fb364")}${sun(70, 50, 22)}
	<path d="M0 326H800V400H0Z" fill="#d8c49a"/>
	<rect x="44" y="182" width="144" height="144" fill="#e6cfa0" stroke="#8a7254" stroke-width="4"/><path d="M32 182L116 124 200 182Z" fill="#a87a44"/>
	<rect x="306" y="238" width="188" height="88" fill="#c98a55"/><path d="M294 176H506L492 204H308Z" fill="#b8332a"/><path d="M316 204V238M484 204V238" stroke="#7a5236" stroke-width="6"/>
	<rect x="608" y="170" width="154" height="156" fill="#f5e6cc" stroke="#8a7254" stroke-width="4"/><path d="M594 170L685 114 776 170Z" fill="#b84a36"/>
	${person("peasant", 142, 376, 0.88)}${person("merchant", 400, 376, 0.9)}${person("cobbler", 654, 376, 0.88)}
	${when("land", label(166, 48, "Hof: Korn & Abgabe", "#fffdf6", BROWN, 36))}
	${when("handel", label(400, 356, "Markt & Handel", "#fffdf6", RED, 36))}
	${when("handwerk", label(632, 48, "Zunft & Werkstatt", "#fffdf6", BLUE, 36))}`,
};

/* ---------- 3.7 Welche Freiheiten hast du heute? ---------- */
export const freedomsNow: Picture = {
	label: "Vergleich zwischen Ständegesellschaft im Mittelalter und Grundrechten im Grundgesetz heute: Gleichheit, Glaubensfreiheit, Berufsfreiheit und praktische Hürden",
	art: `${when("0", `<path d="M0 0H396V400H0Z" fill="#efe2c6"/><path d="M404 0H800V400H404Z" fill="#d9eed8"/>${person("peasant", 136, 376, 0.96)}${person("duke", 272, 376, 0.96)}${person("samira", 536, 376, 0.96)}${person("toni", 672, 376, 0.96)}${label(194, 44, "Damals: Stand", "#fffdf6", BROWN, 36)}${label(604, 44, "Heute: Rechte", "#fffdf6", GREEN, 36)}`)}
	${when("1", `${indoor("#efe8d8", "#c9b89a")}<path d="M400 340V116M336 346H464M224 140H576" stroke="#8a5a22" stroke-width="12" stroke-linecap="round"/><path d="M224 140L178 240H270Z" fill="#2f5fa8" opacity=".8"/><path d="M576 140L530 240H622Z" fill="#2f5fa8" opacity=".8"/>${label(400, 44, "Art. 3 GG: Gleich vor Gesetz", "#fffdf6", BLUE, 36)}`)}
	${when("2", `${indoor("#eef4f8", "#c8d6e2")}${person("samira", 240, 376, 1)}${person("toni", 400, 376, 1)}${person("pupil", 560, 376, 1)}${label(400, 44, "Art. 4 GG: Glaube frei", "#fffdf6", "#584292", 36)}`)}
	${when("3", `${indoor("#e4f0e2", "#bdd4b8")}<rect x="274" y="112" width="252" height="176" rx="12" fill="#fffdf6" stroke="#2c7040" stroke-width="6"/>${at(400, 178, text("Berufswahl", 38, GREEN))}${at(400, 236, text("+ Ausbildung", 36, INK))}${label(400, 44, "Art. 12 GG: Beruf frei", "#fffdf6", GREEN, 36)}`)}
	${when("4", `${outdoor("#b8dcf0", "#f4f2e2", "#9ec47c", "#82ad60")}${at(92, 236, tree("#4c873a", 0.65))}<rect x="130" y="254" width="176" height="58" rx="10" fill="#2c7040"/><circle cx="174" cy="316" r="14" fill="#2a2430"/><circle cx="264" cy="316" r="14" fill="#2a2430"/>${person("pupil", 580, 376, 0.92, { mood: "worried" })}<circle cx="670" cy="230" r="34" fill="#fffdf6" stroke="#b8332a" stroke-width="6"/>${at(670, 232, text("H?", 36, RED))}${label(400, 44, "Recht ≠ gleiche Hürde", "#fffdf6", RED, 36)}`)}`,
};
