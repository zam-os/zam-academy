// Stage 6 (Republik, Hannibal & Gesellschaft — Rōstra et Tabulae): 5 reactive scenes.
// Every text uses font-size >= 36; exact dates follow PR #198 guards (211 v. Chr. Hannibal ante portās!).
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { outdoor, text } from "./props";
import {
	altar,
	banner,
	person,
	rome,
	shield,
	sign,
	spear,
	square,
	temple,
} from "./rome";

/* ---------- 29. l6-fruehe-republik-staendekaempfe ---------- */
const REP_STOPS: readonly [year: string, title: string, detail: string, col: string][] = [
	["509 v. Chr.", "Beginn der Republik", "rēs pūblica statt Königtum", BLUE],
	["494 v. Chr.", "1. Sēcessiō plēbis", "Heiliger Berg → Volkstribunen", RED],
	["ca. 450 v. Chr.", "Zwölftafelgesetz", "Recht öffentlich auf dem Forum", PURPLE],
	["280–275 v. Chr.", "Pyrrhos & sociī", "Pyrrhussieg → Rom beherrscht Italien", GREEN],
];

export const republikScene: Picture = {
	label: "Zeitstrahl an den Rōstra von 509 bis 275 v. Chr.: Republik, Sēcessiō plēbis, Zwölftafelgesetz und Pyrrhos.",
	art: `${rome("#a8d6ec", "#f9e9c8")}
	<line x1="88" y1="336" x2="712" y2="336" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>
	${[124, 308, 492, 676].map((x, i) => `<circle cx="${x}" cy="336" r="18" fill="#efe2c4" stroke="#8a5a2b" stroke-width="5"/>${when(String(i), `<circle cx="${x}" cy="336" r="24" fill="${RED}"/>`)}`).join("")}
	${REP_STOPS.map(
		([year, title, detail, col], i) =>
			when(
				String(i),
				`${at(400, 74, banner(year, i === 0 ? "nom" : i === 1 ? "verb" : i === 2 ? "dat" : "gen", 38))}
				${at(400, 198, sign([title, detail], 38, "#fffdf6", col))}`,
			),
	).join("")}`,
};

/* ---------- 30. l6-gesellschaft-klientel-organe ---------- */
export const organeScene: Picture = {
	label: "Vier Verfassungsorgane der Republik auf dem Forum: zwei Konsuln, Senat, Volksversammlung und Volkstribunen.",
	art: `${square("#a8d6ec")}
	<rect x="34" y="34" width="348" height="148" rx="14" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	${at(208, 86, text("2 Konsuln", 40, BLUE))}
	${at(208, 138, text("1 Jahr · zu zweit", 36, INK))}
	<rect x="418" y="34" width="348" height="148" rx="14" fill="#fffdf6" stroke="${PURPLE}" stroke-width="5"/>
	${at(592, 86, text("Senātus", 40, PURPLE))}
	${at(592, 138, text("Rat & Finanzen", 36, INK))}
	<rect x="34" y="218" width="348" height="148" rx="14" fill="#fffdf6" stroke="${TEAL}" stroke-width="5"/>
	${at(208, 270, text("Comitia", 40, TEAL))}
	${at(208, 322, text("Wahl & Gesetze", 36, INK))}
	<rect x="418" y="218" width="348" height="148" rx="14" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${at(592, 270, text("Volkstribunen", 40, RED))}
	${at(592, 322, text("Vetō! · Schutz", 36, INK))}
	${when("konsuln", `<rect x="28" y="28" width="360" height="160" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("senat", `<rect x="412" y="28" width="360" height="160" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("volk", `<rect x="28" y="212" width="360" height="160" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("tribun", `<rect x="412" y="212" width="360" height="160" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 31. l6-hannibal-punische-kriege ---------- */
export const hannibalScene: Picture = {
	label: "Stationen des 2. Punischen Krieges: 218 Alpenzug, 216 Cannae, 211 Hannibal ante portās und 202 Zama.",
	art: `${outdoor("#8ecae6", "#eef6fb", "#b7c5d3", "#d6be8d")}
	<path d="M0 280L140 120L250 220L360 110L480 240L580 140L720 280Z" fill="#dce5ee" stroke="#8a9bae" stroke-width="4"/>
	${person("hannibal", 76, 366, 0.78, { holds: at(42, -92, spear, 0.65) })}
	${person("scipio", 724, 366, 0.78, { holds: at(-34, -90, shield()) })}
	${when("0", `${at(400, 68, banner("218 v. Chr.: Alpenzug", "verb", 36))}${at(400, 206, sign(["Hannibal über die Alpen", "mit Elefanten nach Italien"], 36, "#fffdf6", PURPLE))}`)}
	${when("1", `${at(400, 68, banner("216 v. Chr.: Cannae", "verb", 36))}${at(400, 206, sign(["Schwerste Niederlage Roms", "Fabius Cunctātor zögert"], 36, "#fffdf6", RED))}`)}
	${when("2", `${at(400, 68, banner("211 v. Chr.: vor Rom!", "acc", 36))}${at(400, 206, sign(["Hannibal ante portās!", "sociī bleiben Rom treu"], 36, "#fffdf6", BROWN))}`)}
	${when("3", `${at(400, 68, banner("202 v. Chr.: Zama", "nom", 36))}${at(400, 206, sign(["Scīpiō landet in Afrika", "und besiegt Hannibal"], 36, "#fffdf6", BLUE))}`)}`,
};

/* ---------- 32. l6-roemische-werte-opfer ---------- */
const WERTE_LIST: readonly [lat: string, de: string, detail: string, col: string][] = [
	["fidēs", "Vertragstreue", "Schutz zwischen Patron & Klient", BLUE],
	["cōnstantia", "Standhaftigkeit", "Roms Haltung nach Cannae", RED],
	["concordia", "Eintracht", "Versöhnung nach Ständekämpfen", GREEN],
	["clēmentia", "Milde", "Schonung der Unterlegenen", PURPLE],
];

export const werteScene: Picture = {
	label: "Römischer Tempelaltar mit den vier Werten fidēs, cōnstantia, concordia, clēmentia und dem Opferprinzip dō ut dēs.",
	art: `${rome("#a8d6ec", "#f9e9c8")}
	${at(142, 336, temple(186, 140), 0.92)}
	${at(676, 356, altar(true), 1.05)}
	${label(676, 134, "dō ut dēs", "#fffdf6", BROWN, 36)}
	${when("0", `${at(360, 232, sign(["Römische Werte", "& Opferritual"], 38, "#fffdf6", BLUE))}`)}
	${WERTE_LIST.map(
		([lat, de, detail, col], i) =>
			when(
				String(i + 1),
				`${at(380, 58, banner(`${lat} = ${de}`, i === 0 ? "nom" : i === 1 ? "verb" : i === 2 ? "gen" : "dat", 36))}
				${at(350, 246, sign([detail, "suovetaurilia · haruspex"], 36, "#fffdf6", col))}`,
			),
	).join("")}`,
};

/* ---------- 33. l6-gegenwart-antikenbezuege ---------- */
export const gegenwartScene: Picture = {
	label: "Vier Medaillons zur Antike heute: Europa, Republik und Veto, Trojaner in der IT sowie Ariadnefaden.",
	art: `${outdoor("#9fd2ea", "#eef6fa", "#b0cf97", "#d8c499")}
	<rect x="44" y="34" width="336" height="148" rx="16" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	${at(212, 86, text("Europa", 42, BLUE))}
	${at(212, 138, text("Kontinent & 2 €", 36, INK))}
	<rect x="420" y="34" width="336" height="148" rx="16" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${at(588, 86, text("Republik & Veto", 38, RED))}
	${at(588, 138, text("rēs pūblica", 36, INK))}
	<rect x="44" y="218" width="336" height="148" rx="16" fill="#fffdf6" stroke="${PURPLE}" stroke-width="5"/>
	${at(212, 270, text("Trojaner (IT)", 40, PURPLE))}
	${at(212, 322, text("getarnte Gefahr", 36, INK))}
	<rect x="420" y="218" width="336" height="148" rx="16" fill="#fffdf6" stroke="${TEAL}" stroke-width="5"/>
	${at(588, 270, text("Ariadnefaden", 38, TEAL))}
	${at(588, 322, text("& Pyrrhussieg", 36, INK))}
	${when("euro", `<rect x="38" y="28" width="348" height="160" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("veto", `<rect x="414" y="28" width="348" height="160" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("pc", `<rect x="38" y="212" width="348" height="160" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("faden", `<rect x="414" y="212" width="348" height="160" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};
