// Stage 7 (Mythen, Ovid & Unterwelt — Theātrum): 6 reactive scenes.
// Every text uses font-size >= 36; Ovid quotes follow PR #198 guards verbatim.
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { moon, night, sun, text } from "./props";
import {
	banner,
	boat,
	horse,
	person,
	rome,
	scroll,
	sea,
	sign,
	temple,
	villa,
} from "./rome";

/* ---------- 34. l6-europa-theseus ---------- */
export const kretaScene: Picture = {
	label: "Kreta und das Ägäische Meer: Europa auf dem weißen Stier, Theseus im Labyrinth mit Ariadnefaden und das schwarze Segel.",
	art: `${sea("#9fd2ea", "#3a89af")}
	<path d="M470 250Q600 220 760 254L780 318Q620 342 456 306Z" fill="#e2ca98" stroke="#9e8048" stroke-width="4"/>
	${when("0", `${at(400, 178, sign(["Kreta-Mythen", "Europa · Theseus · Ariadne"], 38, "#fffdf6", BLUE))}`)}
	${when("1", `${at(270, 294, horse("#fffdf5", "#d8cfc0"), 0.88)}${at(400, 74, banner("Eurōpa → Kontinent", "nom", 36))}${label(400, 356, "Iuppiter als weißer Stier", "#fffdf6", BLUE, 36)}`)}
	${when("2", `<rect x="498" y="138" width="212" height="150" rx="12" fill="#e6cfa0" stroke="#8a5a2b" stroke-width="5"/><path d="M520 162H688V264H544V186H664V240H570" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>${at(400, 74, banner("Labyrinth & Ariadnefaden", "verb", 36))}${label(400, 354, "Ariadnefaden → Ausgang", "#fffdf6", RED, 36)}`)}
	${when("3", `${at(246, 304, boat("#2b2a34"), 1.05)}${at(400, 74, banner("Vēlum nigrum → Ägäis", "dat", 36))}${label(400, 354, "Ägeus sah das schwarze Segel", "#fffdf6", PURPLE, 36)}`)}`,
};

/* ---------- 35. l6-daedalus-ikarus ---------- */
export const ikarusScene: Picture = {
	label: "Flug von Daedalus und Ikarus über das Meer: Bau auf Kreta, zu tief am Meer, goldene Mitte und Sturz bei der Sonne.",
	art: `${sea("#8ecae6", "#3988ad")}
	${sun(690, 86, 44)}
	${when("0", `${person("daedalus", 260, 358, 0.92)}${person("ikarus", 460, 358, 0.85)}${at(380, 76, banner("Federn · Fäden · Wachs", "acc", 36))}${label(400, 356, "pennae · līnum · cēra", "#fffdf6", BROWN, 36)}`)}
	${when("1", `${person("ikarus", 350, 312, 0.72, { mood: "worried" })}${at(360, 76, banner("Zu tief am Meer!", "nom", 36))}${label(400, 356, "Gischt macht die Federn schwer", "#fffdf6", BLUE, 36)}`)}
	${when("2", `${person("daedalus", 250, 266, 0.68)}${person("ikarus", 450, 266, 0.68, { mood: "happy" })}${at(360, 56, banner("Inter utrumque volā!", "gen", 36))}${label(400, 356, "Ovid, Met. 8,206: goldene Mitte!", "#fffdf6", GREEN, 36)}`)}
	${when("3", `${person("ikarus", 545, 198, 0.72, { mood: "worried" })}${at(320, 76, banner("Hybris: Wachs schmilzt!", "verb", 36))}${label(400, 356, "cēra līquēscit → Absturz ins Meer", "#fffdf6", RED, 36)}`)}`,
};

/* ---------- 36. l6-orpheus-eurydike-unterwelt ---------- */
export const orpheusScene: Picture = {
	label: "Orpheus steigt mit seiner Leier in den Orcus vor Plūtō und Prōserpina und verliert Eurydike durch den Rückblick.",
	art: `${night("#1c2042", "#473a6b")}
	${moon(726, 72, 30)}
	<path d="M0 318H800V400H0Z" fill="#2c243c"/>
	${person("orpheus", 200, 360, 0.94, { mood: "sing", right: [48, -100, 56, -118] })}
	${when("0", `${at(470, 178, sign(["Orpheus & Eurydike", "Abstieg in den Orcus"], 38, "#fffdf6", PURPLE))}`)}
	${when("1", `${at(475, 96, banner("Plūtō & Prōserpina", "dat", 36))}${at(490, 224, sign(["Gesang & Leier (lyra)", "erweichen selbst Schatten"], 36, "#fffdf6", PURPLE))}`)}
	${when("2", `${at(475, 96, banner("Ovid, Met. 10,51", "verb", 36))}${at(490, 224, sign(["ne flectat retro", "sua lumina"], 38, "#fffdf6", RED))}`)}
	${when("3", `${at(475, 96, banner("Der eine Rückblick", "abl", 36))}${at(490, 224, sign(["Eurydike entschwindet:", "Der Tod bleibt endgültig"], 36, "#fffdf6", BLUE))}`)}`,
};

/* ---------- 37. l6-trojanischer-krieg ---------- */
export const trojaScene: Picture = {
	label: "Der Trojanische Krieg: Paris-Urteil, Zweikampf Hektor gegen Achilles und Odysseus' List mit dem hölzernen Pferd.",
	art: `${rome("#a8d6ec", "#f9e9c8")}
	${at(650, 306, temple(180, 134), 0.9)}
	${when("0", `${at(400, 184, sign(["Trojanischer Krieg", "Apfel · 10 Jahre · Holzpferd"], 36, "#fffdf6", RED))}`)}
	${when("1", `<circle cx="190" cy="240" r="46" fill="#ffc53d" stroke="#b58100" stroke-width="5"/>${at(190, 240, text("Eris", 36, BROWN))}${at(460, 92, banner("Paris-Urteil (spätere Epen)", "acc", 36))}${at(460, 230, sign(["Iūnō · Minerva · Venus", "Paris wählt Venus (Helena)"], 36, "#fffdf6", BROWN))}`)}
	${when("2", `${person("miles", 200, 360, 0.92)}${at(470, 92, banner("10 Jahre vor Troja (Ilias)", "verb", 36))}${at(470, 230, sign(["Hektor vs. Achilles", "(Achillesferse)"], 38, "#fffdf6", RED))}`)}
	${when("3", `${at(210, 350, horse("#b67a44", "#6f4422"), 1.05)}${at(500, 92, banner("List des Ulixēs", "nom", 36))}${at(500, 230, sign(["Timeō Danaōs et", "dōna ferentēs!"], 36, "#fffdf6", BLUE))}`)}`,
};

/* ---------- 38. l6-irrfahrten-odysseus ---------- */
export const odysseusScene: Picture = {
	label: "Stationen der Irrfahrten des Odysseus: Polyphem, Kirke, Sirenen und die Heimkehr nach Ithaka.",
	art: `${sea("#98cde6", "#357ea3")}
	<rect x="38" y="34" width="340" height="146" rx="16" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${at(208, 86, text("Polyphem", 40, RED))}
	${at(208, 138, text("Nēmō · Schafe", 36, INK))}
	<rect x="422" y="34" width="340" height="146" rx="16" fill="#fffdf6" stroke="${PURPLE}" stroke-width="5"/>
	${at(592, 86, text("Kirke", 40, PURPLE))}
	${at(592, 138, text("Zauber & Kraut", 36, INK))}
	<rect x="38" y="218" width="340" height="146" rx="16" fill="#fffdf6" stroke="${TEAL}" stroke-width="5"/>
	${at(208, 270, text("Sirenen", 40, TEAL))}
	${at(208, 322, text("Wachs & Mast", 36, INK))}
	<rect x="422" y="218" width="340" height="146" rx="16" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	${at(592, 270, text("Ithaka", 40, BLUE))}
	${at(592, 322, text("Penelope · Bogen", 36, INK))}
	${when("polyphem", `<rect x="32" y="28" width="352" height="158" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("kirke", `<rect x="416" y="28" width="352" height="158" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("sirenen", `<rect x="32" y="212" width="352" height="158" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("ithaka", `<rect x="416" y="212" width="352" height="158" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 39. l6-ovid-bild-text-vergleich ---------- */
export const ovidScene: Picture = {
	label: "Ovid mit den Metamorphosen im Vergleich zu einem antiken Mythen-Fresko mit Attributen.",
	art: `${villa("#9d4a3a", "#f2dfbc")}
	${person("ovid", 112, 366, 0.86, { holds: at(44, -106, scroll(64, 40)) })}
	${when("0", `${at(512, 184, sign(["Ovid & Museum", "Text vs. Bild vergleichen"], 38, "#fffdf6", BLUE))}`)}
	${when("1", `${at(512, 74, banner("Text: Ovid, Metamorphōsēs", "nom", 36))}${at(512, 212, sign(["Gefühle · direkte Rede", "Vorher → Höhepunkt → Folge"], 36, "#fffdf6", BLUE))}`)}
	${when("2", `${at(512, 74, banner("Bild: Fresko / Vase / Relief", "verb", 36))}${at(512, 212, sign(["1 fruchtbarer Augenblick", "Attribute: Stier · Leier · Flügel"], 36, "#fffdf6", RED))}`)}
	${when("3", `${at(512, 74, banner("Bild-Text-Vergleich", "gen", 36))}${at(512, 212, sign(["1. Attribute  2. Moment", "3. Deckung oder Akzent?"], 36, "#fffdf6", GREEN))}`)}`,
};
