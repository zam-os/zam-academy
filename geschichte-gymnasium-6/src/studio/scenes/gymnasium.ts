// Bespoke scenes for Geschichte 6 Gymnasium topics beyond the shared Realschule set:
// time dimensions, excavation stratigraphy, Panathenaic amphora, Themistocles,
// cross-epoch power comparison, epoch boundaries, Athenian oikos, modern families,
// and the family longitudinal mirror.
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { indoor, outdoor, sun, table, text } from "./props";
import { person } from "./research";
import {
	amphora,
	camel,
	closedBook,
	coin,
	column,
	crown,
	dome,
	handaxe,
	lararium,
	many,
	pot,
	pyramid,
	scroll,
	shard,
	trireme,
	trowel,
	wreath,
} from "./things";

/* ---------- LB 1.1: Vergangenheit – Gegenwart – Zukunft ---------- */
export const timeCompass: Picture = {
	label: "Drei verbundene Felder: links Vergangenheit mit römischer Münze, in der Mitte Gegenwart mit zwei Kindern, rechts Zukunft mit Wegweiser",
	art: `<rect width="800" height="400" fill="#f3efe4"/>
	<rect x="20" y="80" width="260" height="292" rx="16" fill="#e8dcc4" stroke="#b9a07a" stroke-width="4"/>
	<rect x="316" y="80" width="244" height="292" rx="16" fill="#dcebf4" stroke="#7aa6c4" stroke-width="4"/>
	<rect x="596" y="80" width="184" height="292" rx="16" fill="#e1eed8" stroke="#7ea866" stroke-width="4"/>
	<path d="M282 226H314M302 212L316 226 302 240M562 226H594M582 212L596 226 582 240" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
	${at(150, 214, coin("augustus"), 1.25)}${at(98, 314, pot, 0.85)}${at(204, 306, scroll(), 0.55)}
	${person("frida", 398, 356, 0.92)}${person("levent", 478, 356, 0.92)}
	<path d="M688 352V178" stroke="#7a5236" stroke-width="12" stroke-linecap="round"/><path d="M688 188H758L770 206 758 224H688Z" fill="#2b7a40"/><path d="M688 238H620L608 256 620 274H688Z" fill="#2f5fa8"/>
	${label(158, 42, "Vergangenheit", "#fffdf6", BROWN, 36)}${label(446, 42, "Gegenwart", "#fffdf6", BLUE, 36)}${label(692, 42, "Zukunft", "#fffdf6", GREEN, 36)}`,
};

/* ---------- LB 1.3: Stratigraphie & Überrest vs. Überlieferung ---------- */
/** Looks 0..3 reveal deeper, older layers; "rest" vs "trad" compare source types. */
export const digLayers: Picture = {
	label: "Grabungsschnitt mit drei Bodenschichten: oben eine moderne Münze, in der Mitte eine römische Öllampe und Scherbe, ganz unten ein Faustkeil; rechts arbeitet eine Archäologin mit Kelle",
	art: `<rect width="800" height="400" fill="#bfe0f0"/>${sun(720, 44, 24)}<path d="M0 72H800V92H0Z" fill="#7fb35f"/>
	<path d="M0 92H540V184H0Z" fill="#8f6b4a"/><path d="M0 184H540V288H0Z" fill="#b47e50"/><path d="M0 288H540V400H0Z" fill="#6b5444"/>
	<path d="M540 92H800V400H540Z" fill="#c9a87a"/>
	<path d="M24 92V400M516 92V400" stroke="#fffdf6" stroke-width="3" stroke-dasharray="10 8" opacity=".6"/>
	${at(84, 140, coin("plain"), 0.72)}${when("1 2 3", at(174, 138, '<path d="M-28 0H28V20H-28Z" fill="#c9ced6"/>', 0.85))}
	${at(84, 240, shard(), 0.62)}${when("2 3", at(172, 250, pot, 0.78))}
	${at(84, 344, handaxe, 0.98)}${when("3", at(172, 348, '<path d="M-24 8L22-8" stroke="#efe6d2" stroke-width="9" stroke-linecap="round"/><circle cx="-26" cy="4" r="6" fill="#efe6d2"/><circle cx="-22" cy="12" r="6" fill="#efe6d2"/>'))}
	${person("moser", 674, 384, 1.04, { left: [-46, -110, -70, -100], holds: at(-82, -104, trowel, 0.72, -135) })}
	${when("0", label(390, 138, "oben: jung", "#fffdf6", INK, 36))}
	${when("1", `${label(392, 138, "Schicht 1: jung", "#fffdf6", BLUE, 36)}${label(670, 56, "messen", "#fffdf6", INK, 36)}`)}
	${when("2", `${label(392, 238, "Schicht 2: älter", "#fffdf6", BROWN, 36)}${label(670, 56, "römisch", "#fffdf6", BROWN, 36)}`)}
	${when("3", `${label(392, 344, "Schicht 3: älteste", "#fffdf6", RED, 36)}${label(670, 56, "Steinzeit", "#fffdf6", RED, 36)}`)}`,
};

/* ---------- LB 3.3: Panathenäische Preisamphore & griechische Kultur ---------- */
export const vaseSource: Picture = {
	label: "Eine Panathenäische Preisamphore aus Athen mit Läufern auf dunklem Ton, daneben eine ionische Säule und ein Olivenkranz",
	art: `${indoor("#efe4cc", "#c9a87a")}<rect x="260" y="32" width="280" height="336" rx="16" fill="#fffdf6" stroke="#c9b48a" stroke-width="4"/>
	${at(400, 344, amphora("#2a2430", "#c8693c"), 2.4)}
	${at(400, 212, '<rect x="-46" y="-44" width="92" height="82" rx="8" fill="#d9804a"/><circle cx="-18" cy="-22" r="8" fill="#2a2430"/><path d="M-18-14L-14 8L-28 28M-14 8L2 24M-28-4L-4-8" stroke="#2a2430" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="22" cy="-22" r="8" fill="#2a2430"/><path d="M22-14L24 8L10 28M24 8L38 24M10-4L34-8" stroke="#2a2430" stroke-width="6" fill="none" stroke-linecap="round"/>')}
	${at(126, 360, column("ionic", 240), 0.9)}
	${at(674, 210, wreath(64), 1.05)}
	${label(126, 56, "Baukunst", "#fffdf6", BLUE, 36)}${label(400, 56, "Preisamphore", "#fffdf6", RED, 36)}${label(674, 56, "Olympia", "#fffdf6", GREEN, 36)}`,
};

/* ---------- LB 4.2: Themistokles – Silber, Pnyx, Flotte & Scherbe ---------- */
/** Looks 0..3: silver of Laurion -> assembly speech -> 200 triremes at Salamis -> ostracism shard. */
export const themistokles: Picture = {
	label: "Vier Stationen des Themistokles: Silberfund von Laurion, Rede vor der Volksversammlung auf der Pnyx, Flotte von 200 Trieren bei Salamis und eine Tonscherbe mit seinem Namen",
	art: `${when("0", `${outdoor("#b9dcee", "#f3efda", "#c9b27a", "#b49c66")}<path d="M40 310L160 130 280 230 370 150 490 310Z" fill="#9a8d7a"/><path d="M188 310V232A38 38 0 0 1 264 232V310Z" fill="#3a332d"/>${many(6, (i) => at(340 + (i % 3) * 58, 320 + Math.floor(i / 3) * 32, coin("owl", "silver"), 0.56))}${person("themistokles", 630, 384, 1.08, { left: [-46, -110, -76, -124], mood: "talk" })}${label(250, 52, "483 v. Chr.: Silber von Laurion", "#fffdf6", BROWN, 38)}`)}
	${when("1", `${outdoor("#a9d6ec", "#f5ebd2", "#c8b682", "#b9a672")}<path d="M80 356H320L300 286H100Z" fill="#d8cdb4" stroke="#a89c80" stroke-width="4"/>${person("themistokles", 200, 294, 0.98, { right: [48, -124, 78, -148], mood: "talk" })}${many(6, (i) => person(i % 2 ? "citizen" : "plebeian", 420 + i * 62, 388 - (i % 2) * 14, 0.84, { right: [40, -124, 34, -162] }))}${label(400, 52, "Abstimmung auf der Pnyx", "#fffdf6", BLUE, 40)}`)}
	${when("2", `<rect width="800" height="400" fill="#a9d6ec"/>${sun(690, 56, 26)}<path d="M0 246H800V400H0Z" fill="#3f8fce"/><path d="M30 366q24-12 48 0t48 0 48 0M520 374q24-12 48 0t48 0 48 0" stroke="#cfe8f4" stroke-width="5" fill="none"/>${at(246, 290, trireme("#8a4a2a", "#f6ecd2"), 1.05)}${at(560, 320, trireme("#7a3e22", "#e8dfc4"), 0.95)}${label(340, 52, "480 v. Chr.: 200 Trieren", "#fffdf6", GREEN, 40)}`)}
	${when("3", `${indoor("#efe4cc", "#c9a87a")}${at(400, 214, shard(at(0, 0, text("ΘΕΜΙΣΤ", 36, "#3a1d10"))), 2.2)}${person("citizen", 142, 386, 1.02, { mood: "worried" })}${person("themistokles", 660, 386, 1.02, { mood: "worried" })}${label(400, 52, "Verbannung per Scherbe", "#fffdf6", RED, 40)}`)}`,
};

/* ---------- LB 4.4: „Machen“ Menschen Geschichte? Epochenvergleich ---------- */
/** Look 0 overview; 1 Hatschepsut (Monarchie); 2 Themistokles (Demokratie); 3 Alexander (Weltreich). */
export const powerStage: Picture = {
	label: "Drei Epochen nebeneinander: Hatschepsut in der ägyptischen Monarchie, Themistokles in der Demokratie Athens und Alexander im makedonischen Eroberungsreich",
	art: `<rect width="800" height="400" fill="#efe6d2"/>
	<rect x="20" y="76" width="240" height="296" rx="14" fill="#f5e3b3" stroke="#c99a3e" stroke-width="5"/>
	<rect x="280" y="76" width="240" height="296" rx="14" fill="#dbe9f4" stroke="#3f6fa8" stroke-width="5"/>
	<rect x="540" y="76" width="240" height="296" rx="14" fill="#eed8d4" stroke="#b8332a" stroke-width="5"/>
	<g opacity="${""}">
	${when("0 1", `${person("pharaoh", 140, 358, 1.08)}${at(140, 126, pyramid(120, 62), 0.72)}`)}
	${when("2 3", `<g opacity=".25">${person("pharaoh", 140, 358, 1.08)}</g>`)}
	${when("0 2", `${person("themistokles", 400, 358, 1.08)}${at(400, 134, shard(), 0.56)}`)}
	${when("1 3", `<g opacity=".25">${person("themistokles", 400, 358, 1.08)}</g>`)}
	${when("0 3", `${person("alexander", 660, 358, 1.08)}${at(660, 134, wreath(32, "#e0a92e", "#a87a1c"), 0.85)}`)}
	${when("1 2", `<g opacity=".25">${person("alexander", 660, 358, 1.08)}</g>`)}
	</g>
	${when("0", `${label(140, 44, "Monarchie", "#fffdf6", BROWN, 36)}${label(400, 44, "Demokratie", "#fffdf6", BLUE, 36)}${label(660, 44, "Weltreich", "#fffdf6", RED, 36)}`)}
	${when("1", `${label(240, 44, "Tradition & Thronfolge", "#fffdf6", BROWN, 38)}`)}
	${when("2", `${label(400, 44, "Mehrheit & Abwahl", "#fffdf6", BLUE, 38)}`)}
	${when("3", `${label(570, 44, "Heer & Nachfolge", "#fffdf6", RED, 38)}`)}`,
};

/* ---------- LB 6.5: Epochengrenzen – Kontinuität und Wandel ---------- */
/** Look 0 overview; 1..5: 395, 476, um 500, ab 632, 800 with continuity vs change badges. */
const EPOCH_YEARS = ["395", "476", "um 500", "ab 632", "800"] as const;
const EPOCH_XS = [82, 206, 362, 548, 712] as const;
export const epochDial: Picture = {
	label: "Fünf historische Daten zwischen Antike und Mittelalter auf einer Zeitleiste: 395, 476, um 500, ab 632 und 800, darüber Zeichen für Wandel und Kontinuität",
	art: `<rect width="800" height="400" fill="#f3efe4"/>
	<path d="M0 246H800V400H0Z" fill="#e6dcc4"/>
	<path d="M40 272H760" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
	${EPOCH_XS.map((x, i) => `<circle cx="${x}" cy="272" r="14" fill="#fffdf6" stroke="${INK}" stroke-width="5"/>${when(String(i + 1), `<circle cx="${x}" cy="272" r="22" fill="${RED}" stroke="#fff" stroke-width="5"/>`)}${label(x, 336, EPOCH_YEARS[i], "#fffdf6", INK, 36)}`).join("")}
	${when("0", `${at(210, 210, column("doric", 110), 0.72)}${at(400, 210, dome, 0.72)}${at(590, 166, crown, 0.95)}${label(400, 44, "Antike → Mittelalter", "#fffdf6", INK, 40)}`)}
	${when("1", `${at(280, 152, crown, 0.95)}${at(520, 152, crown, 0.95)}<path d="M400 76V228" stroke="${RED}" stroke-width="8" stroke-dasharray="12 10"/>${label(400, 44, "395: Reich geteilt", "#fffdf6", RED, 38)}`)}
	${when("2", `${at(270, 206, column("doric", 120), 0.85, -36)}${at(540, 218, dome, 0.82)}${label(400, 44, "476: Westrom & Byzanz", "#fffdf6", BROWN, 38)}`)}
	${when("3", `${at(220, 162, closedBook("#2f6db5"), 0.72)}${at(400, 162, crown, 0.88)}${at(580, 162, '<path d="M-8-52H8V52H-8ZM-34-18H34V-2H-34Z" fill="#e0a92e"/>', 0.9)}${label(400, 44, "um 500: Frankenreich", "#fffdf6", BLUE, 38)}`)}
	${when("4", `${at(180, 184, crown, 0.85)}${at(400, 218, dome, 0.78)}${at(620, 204, camel, 0.92)}${label(400, 44, "ab 632: drei Welten", "#fffdf6", GREEN, 38)}`)}
	${when("5", `${at(400, 156, crown, 1.15)}${person("charles", 210, 240, 0.76)}${person("pope", 590, 240, 0.76)}${label(400, 44, "800: Kaiser Karl", "#fffdf6", BLUE, 38)}`)}`,
};

/* ---------- LB 7.1: Athenischer Oikos ---------- */
/** Finds: agora, andron, hof, webstuhl, schule. */
export const athensOikos: Picture = {
	label: "Querschnitt durch ein athenisches Wohnhaus (Oikos) neben der Agora: draußen diskutieren Bürger, unten liegt der Männersaal (Andron), in der Mitte der Innenhof mit Sklave, oben der Frauenraum mit Webstuhl, rechts geht ein Junge zur Schule",
	art: `<rect width="800" height="400" fill="#a9d6ec"/>${sun(74, 46, 22)}
	<path d="M0 326H800V400H0Z" fill="#d8c49a"/>
	<path d="M18 326V170H176V326Z" fill="#efe6d2"/>${many(3, (i) => `<path d="M${38 + i * 56} 326V176" stroke="#d8cdb4" stroke-width="14"/>`)}<path d="M10 170L98 118 184 170Z" fill="#c8693c"/>
	${person("citizen", 98, 358, 0.78, { right: [40, -104, 58, -124], mood: "talk" })}
	<rect x="206" y="76" width="448" height="270" fill="#f6ecd2" stroke="#8a5a2b" stroke-width="8"/>
	<path d="M192 78L430 16 668 78Z" fill="#c8693c"/>
	<path d="M206 212H654M376 212V346M504 212V346" stroke="#8a5a2b" stroke-width="6"/>
	<rect x="228" y="294" width="118" height="36" rx="8" fill="#8a5aa0"/>${at(310, 276, amphora(), 0.44)}${person("speaker", 268, 336, 0.68, { seated: true })}
	<rect x="380" y="216" width="120" height="126" fill="#e8e0cc"/>${at(440, 320, '<path d="M-24 0V-32H24V0Z" fill="#b9ae96"/><ellipse cy="-32" rx="24" ry="8" fill="#4f9fd0"/>')}${person("slave", 468, 340, 0.7)}
	<rect x="210" y="80" width="440" height="128" fill="#f3e6cf"/>
	${at(356, 174, '<path d="M-28 28V-36M28 28V-36M-34-30H34M-34 18H34" stroke="#8a5a2b" stroke-width="6"/><rect x="-20" y="-24" width="40" height="26" fill="#8a5aa0"/>')}
	${person("athenian", 442, 206, 0.66)}${person("daughter", 522, 206, 0.52)}
	${person("pupil", 726, 366, 0.72, { left: [-34, -96, -24, -84], holds: '<rect x="-40" y="-102" width="26" height="32" rx="4" fill="#d8b878" stroke="#7a5236" stroke-width="3"/>' })}
	${when("agora", label(88, 72, "Agora", "#fffdf6", BLUE, 36))}
	${when("andron", label(224, 368, "Andron", "#fffdf6", BROWN, 36))}
	${when("hof", label(478, 368, "Hof & Sklave", "#fffdf6", INK, 36))}
	${when("webstuhl", label(430, 44, "Frauen & Webstuhl", "#fffdf6", RED, 36))}
	${when("schule", label(630, 176, "Schule: Jungen", "#fffdf6", GREEN, 36))}`,
};

/* ---------- LB 7.3: Familien im Wandel heute ---------- */
/** Look 0 overview; 1 Gleichberechtigung; 2 Kinderrechte & Schule; 3 Vielfalt; 4 Wandel. */
export const modernFamily: Picture = {
	label: "Vier Lebensbilder moderner Familien in Deutschland: Gleichberechtigung im Haushalt, Jungen und Mädchen gemeinsam auf dem Schulweg, verschiedene Familienformen und eine Waage für laufenden Wandel",
	art: `${outdoor("#c4e4f4", "#f5f6ee", "#a9cf8c", "#90be70")}${sun(730, 48, 22)}
	${when("0 1", `${at(210, 344, table(220, "#c98a55", 90))}${person("worker", 142, 376, 0.92)}${person("nurse", 278, 376, 0.92)}${at(210, 240, closedBook("#2b7a40"), 0.56)}`)}
	${when("0 2", `${person("pupil", 522, 376, 0.84)}${person("levent", 622, 376, 0.84)}${at(710, 326, closedBook("#2f6db5"), 0.72)}`)}
	${when("1", `${label(400, 54, "Art. 3 GG: gleichberechtigt", "#fffdf6", GREEN, 38)}${person("frida", 560, 376, 0.82)}${person("levent", 660, 376, 0.82)}`)}
	${when("2", `${label(400, 54, "Kinderrechte & Schulpflicht", "#fffdf6", BLUE, 38)}${at(220, 326, '<rect x="-110" y="-120" width="220" height="120" rx="10" fill="#fffdf6" stroke="#8a94a0" stroke-width="5"/><path d="M-126-120L0-180 126-120Z" fill="#b8332a"/>')}${at(220, 266, text("SCHULE", 38, BLUE))}`)}
	${when("3", `${at(144, 378, '<rect x="-92" y="-156" width="184" height="156" rx="12" fill="#fffdf6" stroke="#2f6db5" stroke-width="5"/>')}${person("nurse", 116, 366, 0.66)}${person("pupil", 174, 366, 0.52)}${at(400, 378, '<rect x="-92" y="-156" width="184" height="156" rx="12" fill="#fffdf6" stroke="#2b7a40" stroke-width="5"/>')}${person("worker", 362, 366, 0.66)}${person("grandma", 436, 366, 0.64)}${at(656, 378, '<rect x="-92" y="-156" width="184" height="156" rx="12" fill="#fffdf6" stroke="#8a3f92" stroke-width="5"/>')}${person("nurse", 618, 366, 0.64)}${person("moser", 670, 366, 0.64)}${person("frida", 710, 366, 0.46)}${label(400, 54, "Viele Familienformen", "#fffdf6", BLUE, 40)}`)}
	${when("4", `${at(400, 344, '<path d="M0 0V-176M-60 4H60" stroke="#7a5236" stroke-width="12" stroke-linecap="round"/><path d="M-170-156H170" stroke="#b98436" stroke-width="10" stroke-linecap="round"/><path d="M-170-156L-216-66H-124Z" fill="#2f6db5" opacity=".8"/><path d="M170-156L124-66H216Z" fill="#2b7a40" opacity=".8"/>')}${label(230, 340, "Beruf", "#fffdf6", BLUE, 38)}${label(570, 340, "Familie", "#fffdf6", GREEN, 38)}${label(400, 54, "Rollenbilder im Wandel", "#fffdf6", BROWN, 40)}`)}
	${when("0", label(400, 54, "Familie heute", "#fffdf6", BLUE, 42))}`,
};

/* ---------- LB 7.4: Längsschnitt Familie als Spiegel der Gesellschaft ---------- */
/** Look 0 overview; 1 Athen (5. Jh. v. Chr.); 2 Rom (um Chr. Geb.); 3 Heute. */
export const familyMirror: Picture = {
	label: "Drei Epochen im Längsschnitt: oben die Gesellschaftsordnung, unten das Familienleben – für das antike Athen, das alte Rom und Deutschland heute",
	art: `<rect width="800" height="400" fill="#f3efe4"/>
	<rect x="20" y="76" width="240" height="298" rx="14" fill="#dbe9f4" stroke="#2f5fa8" stroke-width="5"/>
	<rect x="280" y="76" width="240" height="298" rx="14" fill="#f3ddd4" stroke="#b8332a" stroke-width="5"/>
	<rect x="540" y="76" width="240" height="298" rx="14" fill="#dfeed8" stroke="#2b7a40" stroke-width="5"/>
	<path d="M36 226H244M296 226H504M556 226H764" stroke="#a89c80" stroke-width="4" stroke-dasharray="8 6"/>
	${when("0 1", `${at(140, 210, column("ionic", 110), 0.72)}${person("citizen", 98, 360, 0.66)}${person("athenian", 184, 360, 0.64)}`)}
	${when("2 3", `<g opacity=".25">${at(140, 210, column("ionic", 110), 0.72)}${person("citizen", 98, 360, 0.66)}${person("athenian", 184, 360, 0.64)}</g>`)}
	${when("0 2", `${at(400, 206, lararium, 0.92)}${person("father", 358, 360, 0.68)}${person("slave", 446, 360, 0.62)}`)}
	${when("1 3", `<g opacity=".25">${at(400, 206, lararium, 0.92)}${person("father", 358, 360, 0.68)}${person("slave", 446, 360, 0.62)}</g>`)}
	${when("0 3", `${at(660, 152, closedBook("#2b7a40"), 0.72)}${person("worker", 614, 360, 0.66)}${person("nurse", 706, 360, 0.66)}`)}
	${when("1 2", `<g opacity=".25">${at(660, 152, closedBook("#2b7a40"), 0.72)}${person("worker", 614, 360, 0.66)}${person("nurse", 706, 360, 0.66)}</g>`)}
	${when("0", `${label(140, 44, "Athen", "#fffdf6", BLUE, 38)}${label(400, 44, "Rom", "#fffdf6", RED, 38)}${label(660, 44, "Heute", "#fffdf6", GREEN, 38)}`)}
	${when("1", label(280, 44, "Athen: Polis & Oikos", "#fffdf6", BLUE, 38))}
	${when("2", label(400, 44, "Rom: Pater familias", "#fffdf6", RED, 38))}
	${when("3", label(520, 44, "Heute: Grundrechte", "#fffdf6", GREEN, 38))}`,
};
