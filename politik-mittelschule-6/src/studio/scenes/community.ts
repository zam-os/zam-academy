// LB 4 (Lebenswelt): Choosing a home (fictional commute comparison),
// Bavarian municipal self-government, and a fictional cycle-parking proposal.
import { figure, type Pose, type Who } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, type Picture, when } from "./picture";
import { outdoor, sun, text, tree } from "./props";

const person = (who: Who, x: number, y: number, scale = 1, pose?: Pose): string =>
	at(x, y, figure(who, pose), scale);

/* ---------- 4.1 Warum wohnen wir gerade hier? ---------- */
/** Proportional bars: 35 min = 350 u, 10 min = 100 u, diff 25 min = 250 u. */
export const homeChoice: Picture = {
	label: "Balkenvergleich im erfundenen Beispiel: Schulweg vom Dorf 35 Minuten mit Bus, aus der Stadt 10 Minuten zu Fuß, Unterschied 25 Minuten pro Weg",
	art: `<rect width="800" height="400" fill="#f4efe0"/>
	<rect x="34" y="96" width="732" height="80" rx="12" fill="#fffdf6" stroke="#d8cdb4" stroke-width="4"/>
	<rect x="34" y="196" width="732" height="80" rx="12" fill="#fffdf6" stroke="#d8cdb4" stroke-width="4"/>
	<rect x="34" y="296" width="732" height="80" rx="12" fill="#fffdf6" stroke="#d8cdb4" stroke-width="4"/>
	${at(120, 140, text("Dorf", 36, BROWN))}
	<rect x="210" y="114" width="350" height="44" rx="8" fill="#c98a4a"/>
	${at(664, 140, text("35 Min.", 36, BROWN))}
	${at(120, 240, text("Stadt", 36, BLUE))}
	<rect x="210" y="214" width="100" height="44" rx="8" fill="#2f5fa8"/>
	${at(664, 240, text("10 Min.", 36, BLUE))}
	${at(120, 340, text("Differenz", 36, GREEN))}
	<rect x="210" y="314" width="250" height="44" rx="8" fill="#2c7040"/>
	${at(664, 340, text("25 Min.", 36, GREEN))}
	${when("1", '<rect x="34" y="96" width="732" height="80" rx="12" fill="none" stroke="#8a5200" stroke-width="6"/>')}
	${when("2", '<rect x="34" y="196" width="732" height="80" rx="12" fill="none" stroke="#2f5fa8" stroke-width="6"/>')}
	${when("3", '<rect x="34" y="296" width="732" height="80" rx="12" fill="none" stroke="#2c7040" stroke-width="6"/>')}
	${when("0", label(400, 44, "Erfundenes Beispiel: Schulweg", "#fffdf6", INK, 36))}
	${when("1", label(400, 44, "Dorf: 35 Min. · Oma nah", "#fffdf6", BROWN, 36))}
	${when("2", label(400, 44, "Stadt: 10 Min. · Sportplatz", "#fffdf6", BLUE, 36))}
	${when("3", label(400, 44, "25 Min. je Weg (50/Tag)", "#fffdf6", GREEN, 36))}`,
};

/* ---------- 4.2 Wer entscheidet im Rathaus? ---------- */
export const townHall: Picture = {
	label: "Aufbau der Gemeinde in Bayern: Bevölkerung wählt und bringt Ideen ein, der Gemeinderat beschließt im Rathaus, die Bürgermeisterin leitet Sitzungen und setzt Beschlüsse mit dem Bauamt um",
	art: `${outdoor("#b2dcf0", "#f4f2e2", "#9ec47c", "#82ad60")}${sun(74, 48, 22)}
	<rect x="256" y="142" width="288" height="196" rx="8" fill="#f7eed6" stroke="#8a7254" stroke-width="5"/>
	<path d="M236 142L400 76 564 142Z" fill="#b84a36"/>
	<rect x="366" y="248" width="68" height="90" rx="6" fill="#6b4a2e"/>
	<rect x="286" y="176" width="46" height="44" rx="4" fill="#9bc9e6"/><rect x="468" y="176" width="46" height="44" rx="4" fill="#9bc9e6"/>
	${person("samira", 92, 376, 0.86)}${person("neighbor", 184, 376, 0.86)}${person("mayor", 648, 376, 0.94)}
	${when("buerger", label(176, 356, "Wahl & Jugendforum", "#fffdf6", GREEN, 36))}
	${when("rat", label(370, 44, "Gemeinderat beschließt", "#fffdf6", BLUE, 36))}
	${when("buergermeister", label(612, 356, "Vollzug & Bauamt", "#fffdf6", BROWN, 36))}
	${when("entscheid", label(592, 124, "Begehren → Entscheid", "#fffdf6", RED, 36))}`,
};

/* ---------- 4.3 Wie kommt unser Vorschlag in den Rat? ---------- */
export const cycleProposal: Picture = {
	label: "Erfundener Fall Bücherei: links der durch Fahrräder versperrte Eingang, in der Mitte befestigtes Pflaster für neue Ständer, rechts die Grünfläche",
	art: `${outdoor("#b8dcf0", "#f4f2e2", "#92be6c", "#7ba658")}${sun(736, 48, 20)}
	<rect x="44" y="128" width="248" height="200" rx="8" fill="#f5ecd6" stroke="#8a7254" stroke-width="5"/>
	<path d="M32 128L168 78 304 128Z" fill="#2f5fa8"/>
	<rect x="128" y="220" width="80" height="108" rx="4" fill="#5c4632"/>
	<rect x="312" y="256" width="224" height="72" rx="6" fill="#c9c4b8" stroke="#8a8478" stroke-width="4"/>
	<path d="M348 310V272Q348 260 364 260H380Q396 260 396 272V310M436 310V272Q436 260 452 260H468Q484 260 484 272V310" fill="none" stroke="#2f5fa8" stroke-width="8"/>
	<rect x="560" y="236" width="210" height="92" rx="14" fill="#5fa24c"/>
	${at(666, 250, tree("#3f7a32", 0.72))}
	${at(168, 312, '<circle cx="-30" cy="0" r="18" fill="none" stroke="#c23a2b" stroke-width="6"/><circle cx="30" cy="0" r="18" fill="none" stroke="#c23a2b" stroke-width="6"/><path d="M-30 0L0-24H22L30 0H-30Z" fill="none" stroke="#c23a2b" stroke-width="5"/>')}
	${when("eingang", label(176, 48, "Eingang versperrt", "#fffdf6", RED, 36))}
	${when("pflaster", label(186, 356, "Pflaster-Platz", "#fffdf6", BLUE, 36))}
	${when("wiese", label(632, 48, "Wiese bleibt grün", "#fffdf6", GREEN, 36))}
	${when("rat", label(598, 356, "Beschluss prüfen", "#fffdf6", BROWN, 36))}`,
};
