// LB 2 (Zeit und Wandel): Medieval daily work, town traces, knowledge exchange
// from the Islamic world, Atlantic navigation, and the Reformation (1517–1648).
import { figure, type Pose, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { indoor, outdoor, sun, table, text } from "./props";

const person = (who: Who, x: number, y: number, scale = 1, pose?: Pose): string =>
	at(x, y, figure(who, pose), scale);

/* ---------- 2.1 Vom Korn zum Brot damals und heute ---------- */
export const grainToBread: Picture = {
	label: "Vier Stationen vom Korn zum Brot: Herrschaft Karls des Großen um 800, Ernte mit Sichel und Abgabe, mittelalterliche Backstube und moderne Ernte mit Berufsschule heute",
	art: `${when("0", `${outdoor("#b8dcf0", "#f4ecd4", "#98be74", "#7fa858")}<path d="M90 280V176H246V280Z" fill="#e6cfa0" stroke="#8a7254" stroke-width="5"/><path d="M74 176L168 118 262 176Z" fill="#b84a36"/>${person("duke", 168, 372, 0.96)}${person("merchant", 456, 372, 0.9)}${person("guard", 640, 372, 0.9)}<path d="M236 250H392M376 236L396 250 376 264" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>${label(400, 44, "um 800: Grafen & Königsboten", "#fffdf6", BROWN, 36)}`)}
	${when("1", `${outdoor("#bfe0f0", "#f5ecc8", "#d8be6a", "#b89c4a")}${sun(720, 52, 22)}${person("peasant", 220, 376, 1.02, { right: [46, -104, 62, -92], holds: '<path d="M58-96C84-112 92-80 68-66" stroke="#7c8796" stroke-width="7" fill="none"/>' })}<path d="M460 364C434 316 446 270 490 264H536C580 270 592 316 566 364Z" fill="#c9a566" stroke="#8a6834" stroke-width="5"/><path d="M474 264H552" stroke="#8a5200" stroke-width="8"/>${person("duke", 666, 376, 0.96)}${label(400, 44, "Hof damals: Sichel & Abgabe", "#fffdf6", BROWN, 36)}`)}
	${when("2", `${indoor("#f2e4c8", "#c9a068")}<path d="M84 344V212A96 76 0 0 1 276 212V344Z" fill="#c46a44" stroke="#8a3f24" stroke-width="5"/><path d="M126 344V250A54 46 0 0 1 234 250V344Z" fill="#3f261c"/><path d="M148 332Q180 296 212 332Z" fill="#f28a22"/>${person("baker", 430, 376, 1.02)}${person("pupil", 616, 376, 0.88)}${at(520, 326, '<path d="M-36 16C-36-6-16-18 0-18S36-6 36 16Z" fill="#d99a4a" stroke="#8a5a22" stroke-width="4"/>')}${label(400, 44, "Stadt damals: Zunft & Lehre", "#fffdf6", RED, 36)}`)}
	${when("3", `${outdoor("#b8dcf0", "#f4f6ea", "#b8cc6a", "#8fb858")}<rect x="82" y="218" width="212" height="102" rx="12" fill="#2c7040"/><rect x="196" y="170" width="84" height="54" rx="8" fill="#dceef8" stroke="#2c7040" stroke-width="5"/><circle cx="140" cy="330" r="28" fill="#2a2430"/><circle cx="256" cy="330" r="22" fill="#2a2430"/><rect x="444" y="160" width="256" height="168" rx="10" fill="#fffdf6" stroke="#2f5fa8" stroke-width="5"/>${at(572, 246, text("Berufsschule", 36, BLUE))}${label(400, 44, "Heute: Maschine & Berufsschule", "#fffdf6", GREEN, 36)}`)}`,
};

/* ---------- 2.2 Stadtspuren: Tor, Mauer, Markt & Graben ---------- */
export const medievalTown: Picture = {
	label: "Erfundener mittelalterlicher Stadtgrundriss mit Stadtmauer, Stadttor im Westen, Marktplatz in der Mitte und der Straße Am Graben außen",
	art: `<rect width="800" height="400" fill="#ebe3ce"/>
	<path d="M0 210H800M276 0V400M580 0V400" stroke="#d5cab0" stroke-width="34"/>
	<path d="M126 178V76H656V324H126V242" fill="none" stroke="#8a7254" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
	<rect x="96" y="160" width="60" height="30" rx="4" fill="#b84a36" stroke="#6b2a1c" stroke-width="4"/>
	<rect x="96" y="230" width="60" height="30" rx="4" fill="#b84a36" stroke="#6b2a1c" stroke-width="4"/>
	<rect x="336" y="142" width="184" height="122" rx="8" fill="#f7eed6" stroke="#c9a566" stroke-width="5"/>
	<rect x="362" y="166" width="52" height="28" rx="4" fill="#c85a3a"/><rect x="442" y="166" width="52" height="28" rx="4" fill="#2f5fa8"/>
	<rect x="362" y="212" width="52" height="28" rx="4" fill="#2c7040"/><rect x="442" y="212" width="52" height="28" rx="4" fill="#d89a2e"/>
	<path d="M16 210H330" stroke="#2a2430" stroke-width="4" stroke-dasharray="10 8"/>
	<path d="M688 76V324" stroke="#4f9fd0" stroke-width="14" stroke-dasharray="14 10" opacity=".75"/>
	${when("mauer", '<path d="M126 178V76H656V324H126V242" fill="none" stroke="#b8332a" stroke-width="10"/>' + label(392, 44, "Stadtmauer", "#fffdf6", RED, 36))}
	${when("tor", label(134, 126, "Stadttor", "#fffdf6", BROWN, 36))}
	${when("markt", label(428, 306, "Marktplatz", "#fffdf6", BLUE, 36))}
	${when("graben", label(656, 356, "Plan prüfen!", "#fffdf6", GREEN, 36))}`,
};

/* ---------- 2.3 Wissen aus dem Morgenland ---------- */
export const knowledgeBridge: Picture = {
	label: "Reise des Wissens von Bagdad über Toledo nach Europa: Ibn Sinas Medizinbuch auf Arabisch und Latein, Papierherstellung und die Oud-Laute",
	art: `<rect width="800" height="400" fill="#f3ebd6"/>
	<path d="M0 240H800V400H0Z" fill="#e5d7b4"/>
	<path d="M100 180Q400 76 700 180" fill="none" stroke="#2f5fa8" stroke-width="10" stroke-dasharray="16 12" stroke-linecap="round"/>
	<path d="M682 162L704 180 680 194" fill="none" stroke="#2f5fa8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
	<circle cx="116" cy="180" r="14" fill="#2c7040" stroke="#fff" stroke-width="4"/>
	<circle cx="400" cy="128" r="14" fill="#d89a2e" stroke="#fff" stroke-width="4"/>
	<circle cx="684" cy="180" r="14" fill="#2f5fa8" stroke="#fff" stroke-width="4"/>
	${person("scholar", 116, 344, 0.78)}${person("monk", 400, 344, 0.78)}
	${at(260, 276, '<rect x="-42" y="-32" width="84" height="64" rx="6" fill="#fffdf6" stroke="#2c7040" stroke-width="4"/><path d="M0-32V32M-28-10H-10M-19-19V-1M10-10H28M10 6H28" stroke="#2c7040" stroke-width="4"/>')}
	${at(532, 276, '<rect x="-40" y="-30" width="80" height="60" rx="4" fill="#fffdf6" stroke="#8a7254" stroke-width="4"/><path d="M-24-12H24M-24 2H24M-24 16H10" stroke="#8a7254" stroke-width="4"/>')}
	${at(684, 276, '<ellipse cx="-14" cy="8" rx="30" ry="24" fill="#c98646" stroke="#7a481e" stroke-width="4"/><path d="M10-4L46-36" stroke="#7a481e" stroke-width="10" stroke-linecap="round"/><circle cx="-14" cy="8" r="8" fill="#5c3618"/>')}
	${when("0", `${label(116, 44, "Bagdad", "#fffdf6", GREEN, 36)}${label(400, 44, "Toledo", "#fffdf6", BROWN, 36)}${label(684, 44, "Europa", "#fffdf6", BLUE, 36)}`)}
	${when("medizin", label(176, 356, "Kanon · Latein", "#fffdf6", GREEN, 36))}
	${when("papier", label(400, 44, "Papier statt Tierhaut", "#fffdf6", BROWN, 36))}
	${when("musik", label(644, 356, "Oud → Laute", "#fffdf6", RED, 36))}`,
};

/* ---------- 2.4 Seefahrt und Erfindungen um 1500 ---------- */
export const atlanticVoyage: Picture = {
	label: "Eine Karavelle auf dem Atlantik mit schrägen Segeln, umgeben von Kompass, Astrolabium, Buchdruck-Lettern und einer Kartoffelpflanze aus den Anden",
	art: `<rect width="800" height="400" fill="#a8d6ee"/>${sun(728, 48, 22)}
	<path d="M0 246H800V400H0Z" fill="#3f8fce"/>
	<path d="M30 356q26-12 52 0t52 0 52 0M520 364q26-12 52 0t52 0 52 0" stroke="#cdeaf8" stroke-width="5" fill="none"/>
	<path d="M270 280H536L496 334H310Z" fill="#8a522a" stroke="#5c3318" stroke-width="4"/>
	<path d="M366 280V120M452 280V146" stroke="#5c3318" stroke-width="7"/>
	<path d="M360 130L280 240H360Z" fill="#fffdf6" stroke="#c9b48a" stroke-width="4"/>
	<path d="M456 154C520 180 538 214 538 242H456Z" fill="#f7ebd0" stroke="#c9b48a" stroke-width="4"/>
	${at(134, 152, '<circle r="48" fill="#fffdf6" stroke="#2f5fa8" stroke-width="5"/><path d="M0-38L10-8 38 0 10 8 0 38-10 8-38 0-10-8Z" fill="#d8e6f4"/><path d="M0-38L8-8 0 0-8-8Z" fill="#b8332a"/>')}
	${at(666, 152, '<circle r="46" fill="none" stroke="#c99a2e" stroke-width="8"/><path d="M0-46V46M-46 0H46M-32 32L32-32" stroke="#9a6c14" stroke-width="5"/>')}
	${at(134, 304, '<rect x="-44" y="-34" width="88" height="68" rx="8" fill="#fffdf6" stroke="#5c4632" stroke-width="4"/><path d="M-26-14H26M-26 2H26M-26 18H8" stroke="#2a2430" stroke-width="5"/>')}
	${at(666, 304, '<ellipse cx="-16" cy="14" rx="22" ry="15" fill="#d9a65a" stroke="#8a5a22" stroke-width="3.5"/><ellipse cx="18" cy="16" rx="20" ry="14" fill="#c48a3c" stroke="#8a5a22" stroke-width="3.5"/><path d="M0 0V-32M0-16L-20-28M0-20L20-32" stroke="#2c7040" stroke-width="5" stroke-linecap="round"/>')}
	${when("kompass", label(126, 46, "Kompass", "#fffdf6", BLUE, 36))}
	${when("segel", label(394, 46, "Karavelle", "#fffdf6", BROWN, 36))}
	${when("astrolab", label(664, 46, "Astrolabium", "#fffdf6", RED, 36))}
	${when("druck", label(168, 358, "Buchdruck ab 1450", "#fffdf6", INK, 36))}
	${when("kartoffel", label(624, 358, "Kartoffel → Europa", "#fffdf6", GREEN, 36))}`,
};

/* ---------- 2.5 Reformation 1517 bis 1648 ---------- */
export const reformationTimeline: Picture = {
	label: "Vier Stationen der Reformation: Ablasshandel, Luthers 95 Thesen und Buchdruck 1517, Augsburger Religionsfrieden 1555 und Westfälischer Friede 1648",
	art: `${when("0", `${indoor("#efe3cc", "#c9a87a")}<rect x="260" y="210" width="280" height="130" rx="10" fill="#8a522a" stroke="#5c3318" stroke-width="5"/><path d="M260 250H540" stroke="#e0a92e" stroke-width="8"/>${at(400, 174, '<circle r="26" fill="#e0a92e" stroke="#9a6c14" stroke-width="4"/>')}${person("reformer", 160, 382, 0.96, { mood: "worried" })}${label(400, 44, "Streit um den Ablass", "#fffdf6", RED, 38)}`)}
	${when("1", `${indoor("#f2e8d2", "#c9a87a")}<rect x="296" y="102" width="208" height="248" rx="8" fill="#fffdf6" stroke="#8a7254" stroke-width="5"/><path d="M332 146H468M332 182H468M332 218H468M332 254H430" stroke="#2a2430" stroke-width="7" stroke-linecap="round"/>${person("reformer", 160, 382, 0.98, { mood: "talk" })}${at(646, 260, '<rect x="-64" y="-50" width="128" height="100" rx="8" fill="#6b5644"/><rect x="-46" y="-26" width="92" height="52" fill="#fffdf6"/>')}${label(400, 44, "1517: 95 Thesen & Druck", "#fffdf6", BLUE, 38)}`)}
	${when("2", `${outdoor("#bfdcf0", "#f3ebd4", "#b8cc84", "#98b464")}${person("duke", 220, 376, 1.04)}${person("peasant", 520, 376, 0.92, { mood: "worried" })}${person("baker", 640, 376, 0.92, { mood: "worried" })}<path d="M300 220H436M418 204L440 220 418 236" stroke="${RED}" stroke-width="9" fill="none" stroke-linecap="round"/>${label(400, 44, "1555: Landesherr wählt", "#fffdf6", BROWN, 38)}`)}
	${when("3", `${outdoor("#b8cad8", "#e8e0cf", "#a89c74", "#8a7e5a")}<rect x="264" y="116" width="272" height="214" rx="10" fill="#fffdf6" stroke="#2c7040" stroke-width="5"/><path d="M304 166H496M304 206H496M304 246H430" stroke="#5c4632" stroke-width="7" stroke-linecap="round"/><circle cx="486" cy="278" r="28" fill="#b8332a"/><path d="M474 278l8 8 16-16" stroke="#fff" stroke-width="6" fill="none"/>${label(400, 44, "1648: Westfälischer Friede", "#fffdf6", GREEN, 38)}`)}`,
};

/* ---------- helper exported for pieces ---------- */
export const tableBox = table;
