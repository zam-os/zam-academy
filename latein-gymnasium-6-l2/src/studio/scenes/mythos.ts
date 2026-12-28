// Stage 8 (Religion & Mythos — Capitōlium): 5 reactive scenes.
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { night, outdoor, sun, text } from "./props";
import { altar, banner, boat, horse, person, rome, sea, temple } from "./rome";

/* ---------- 36. l6-religion-kult ---------- */
export const religionScene: Picture = {
	label: "Römischer Tempel mit Außenaltar unter freiem Himmel, Augur bei den Auspizien (Vogelflug) und Kultformel dō ut dēs.",
	art: `${rome("#9ad0e8", "#fdf0d2")}
	${sun(720, 58, 26)}
	${at(526, 306, temple(240, 174, "#fff4da", "#c8694a"))}
	${at(316, 326, altar(true), 1.05)}
	${person("augur", 116, 356, 0.88, { mood: "think" })}
	<g fill="none" stroke="#2f3b52" stroke-width="5" stroke-linecap="round">
		<path d="M180 96q16-16 32 0q16-16 32 0"/>
		<path d="M270 68q14-14 28 0q14-14 28 0"/>
		<path d="M350 102q14-14 28 0q14-14 28 0"/>
	</g>
	${when("0", `${label(400, 366, "Tempel · Außenaltar · Auspizien", "#fffdf6", INK, 36)}`)}
	${when("1", `<circle cx="316" cy="272" r="76" fill="none" stroke="${RED}" stroke-width="7"/>${label(400, 366, "Opferaltar draußen vor der Treppe!", "#fffdf6", RED, 36)}`)}
	${when("2", `<rect x="160" y="42" width="262" height="84" rx="16" fill="none" stroke="${BLUE}" stroke-width="7"/>${label(400, 366, "Augur deutet Vogelflug (auspicia)", "#fffdf6", BLUE, 36)}`)}
	${when("3", `${at(316, 152, banner("dō ut dēs", "dat", 40))}${label(400, 366, "Tausch: Ich gebe, damit du gibst", "#fffdf6", PURPLE, 36)}`)}`,
};

/* ---------- 37. l6-olympier ---------- */
export const olympierScene: Picture = {
	label: "Fünf olympische Gottheiten mit römischen und griechischen Namen sowie Attributen: Iuppiter, Neptūnus, Minerva, Cerēs und Mercurius.",
	art: `${outdoor("#86bde0", "#f6ebd4", "#b8cb94", "#d9c292")}
	<rect x="26" y="26" width="364" height="158" rx="16" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	${at(208, 78, text("Iuppiter / Zeus", 36, BLUE))}
	${at(208, 134, text("Blitz · Göttervater", 36, INK))}
	<rect x="410" y="26" width="368" height="158" rx="16" fill="#fffdf6" stroke="${TEAL}" stroke-width="5"/>
	${at(594, 78, text("Neptūn / Poseidon", 36, TEAL))}
	${at(594, 134, text("Dreizack · Meer", 36, INK))}
	<rect x="26" y="210" width="364" height="162" rx="16" fill="#fffdf6" stroke="${PURPLE}" stroke-width="5"/>
	${at(208, 264, text("Minerva / Athene", 36, PURPLE))}
	${at(208, 320, text("Eule · Weisheit", 36, INK))}
	<rect x="410" y="210" width="364" height="162" rx="16" fill="#fffdf6" stroke="${BROWN}" stroke-width="5"/>
	${at(592, 264, text("Cerēs / Demeter", 36, BROWN))}
	${at(592, 320, text("Ähren · Ackerbau", 36, INK))}
	${when("1", `<rect x="20" y="20" width="376" height="170" rx="18" fill="none" stroke="${RED}" stroke-width="7"/>`)}
	${when("2", `<rect x="404" y="20" width="376" height="170" rx="18" fill="none" stroke="${RED}" stroke-width="7"/>`)}
	${when("3", `<rect x="20" y="204" width="376" height="174" rx="18" fill="none" stroke="${RED}" stroke-width="7"/>`)}
	${when("4", `<rect x="404" y="204" width="376" height="174" rx="18" fill="none" stroke="${RED}" stroke-width="7"/>`)}`,
};

/* ---------- 38. l6-tod-unterwelt ---------- */
export const unterweltScene: Picture = {
	label: "Die antike Unterwelt: Überfahrt mit Fährmann Charōn gegen einen Obolus über den Styx, Wachhund Cerberus, Tartarus und Elysium.",
	art: `${night("#191d3a", "#303a68")}
	<path d="M0 248H800V400H0Z" fill="#234866"/>
	<path d="M40 282q24-10 48 0t48 0M260 304q24-10 48 0t48 0M520 286q24-10 48 0t48 0" fill="none" stroke="#85b7d4" stroke-width="4" opacity=".65"/>
	${at(208, 262, boat("#d9cbb0"), 0.85)}
	<circle cx="106" cy="116" r="32" fill="#f2c94c" stroke="#a67c16" stroke-width="5"/>
	${at(106, 116, text("O", 38, "#6e4b08"))}
	<rect x="396" y="56" width="184" height="156" rx="16" fill="#4f2930" stroke="#c8694a" stroke-width="4"/>
	${at(488, 116, text("Tartarus", 36, "#ffd6c2"))}
	${at(488, 166, text("Strafe", 36, "#fffdf6"))}
	<rect x="598" y="56" width="184" height="156" rx="16" fill="#295244" stroke="#9be0b5" stroke-width="4"/>
	${at(690, 116, text("Elysium", 36, "#d9ffe8"))}
	${at(690, 166, text("Frieden", 36, "#fffdf6"))}
	${when("0", `${label(400, 354, "Styx · Charōn · Cerberus · Elysium", "#fffdf6", INK, 36)}`)}
	${when("1", `<circle cx="106" cy="116" r="44" fill="none" stroke="${GREEN}" stroke-width="7"/>${label(400, 354, "Obolus = Fährlohn für Charōn", "#fffdf6", BLUE, 36)}`)}
	${when("2", `${at(286, 116, banner("Cerberus (3 Köpfe)", "verb", 36))}${label(400, 354, "Wachhund am Tor der Unterwelt", "#fffdf6", RED, 36)}`)}
	${when("3", `<rect x="592" y="50" width="196" height="168" rx="18" fill="none" stroke="#ffd95a" stroke-width="7"/>${label(400, 354, "Tartarus (Strafe) vs. Elysium (Selige)", "#fffdf6", GREEN, 36)}`)}`,
};

/* ---------- 39. l6-troja-odysseus ---------- */
export const trojaScene: Picture = {
	label: "Trojanisches Pferd und Irrfahrt des Odysseus über das Meer zurück zur Insel Ithaka und Penelope.",
	art: `${sea("#96cde6", "#3784ab")}
	<path d="M0 202H290V242H0Z" fill="#d9be8d"/>
	${at(146, 212, horse("#a86e3b", "#6e421e"), 0.96)}
	${at(464, 290, boat("#fffdf5"), 0.92)}
	${person("odysseus", 360, 296, 0.72, { mood: "happy" })}
	<path d="M620 226C648 176 742 174 780 226Z" fill="#6aa65a"/>
	${label(700, 108, "Ithaka", "#fffdf6", GREEN, 36)}
	${when("0", `${label(400, 358, "Troja (10 J.) → Irrfahrt (10 J.)", "#fffdf6", INK, 36)}`)}
	${when("1", `<rect x="34" y="64" width="236" height="164" rx="18" fill="none" stroke="${RED}" stroke-width="7"/>${label(400, 358, "List des Odysseus: Holzpferd!", "#fffdf6", RED, 36)}`)}
	${when("2", `${at(464, 90, banner("Deckname: Niemand", "nom", 36))}${label(400, 358, "Polyphem · Kirke · Sirenen", "#fffdf6", BLUE, 36)}`)}
	${when("3", `<circle cx="700" cy="204" r="56" fill="none" stroke="#ffd95a" stroke-width="7"/>${label(400, 358, "Rückkehr nach Ithaka & Penelope", "#fffdf6", GREEN, 36)}`)}`,
};

/* ---------- 40. l6-herakles-aeneas [ALOUD] ---------- */
export const heraklesAeneasScene: Picture = {
	label: "Herkules (12 Taten, Nemeischer Löwe) und Aeneas auf der Flucht aus Troja mit Vater Anchises, Sohn Ascanius (Iūlus) und Penaten nach Italien.",
	art: `${rome("#9ed3ea", "#fbe8c4")}
	<rect x="22" y="28" width="364" height="260" rx="18" fill="#fffdf6" stroke="${BROWN}" stroke-width="5"/>
	${person("herkules", 92, 274, 0.76, { mood: "happy" })}
	${at(260, 96, banner("12 Taten", "acc", 36))}
	${at(260, 178, text("Herculēs", 36, BROWN))}
	${at(260, 232, text("leōnem vīcit", 36, INK))}
	<rect x="414" y="28" width="364" height="260" rx="18" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${person("aeneas", 476, 274, 0.74, { mood: "happy" })}
	${at(648, 96, banner("pietās!", "verb", 36))}
	${at(648, 178, text("Aenēās", 36, RED))}
	${at(648, 232, text("deī penātēs", 36, INK))}
	${when("0", `${label(400, 344, "Herkules & Aeneas: Erbe der Antike", "#fffdf6", INK, 36)}`)}
	${when("1", `<rect x="16" y="22" width="376" height="272" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/>${label(400, 344, "12 labōrēs: Kraft & Ausdauer", "#fffdf6", BROWN, 36)}`)}
	${when("2", `<rect x="408" y="22" width="376" height="272" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/>${label(400, 344, "Vater + Sohn + Penāten → Italien", "#fffdf6", RED, 36)}`)}
	${when("3", `<rect x="16" y="22" width="376" height="272" rx="20" fill="none" stroke="${BLUE}" stroke-width="7"/><rect x="408" y="22" width="376" height="272" rx="20" fill="none" stroke="${BLUE}" stroke-width="7"/>${label(400, 344, "Troja → Venus → Julier → Rom", "#fffdf6", BLUE, 36)}`)}`,
};
