// Stop 6, Rouen: Geography of France (including Nantes!), Paris sights & metro,
// Brittany coast, station & hotel, asking the way (chemin — NEW G6-2FS!), and
// shopping quantities with de/d’.
import { figure } from "../people";
import { BLUE, GREEN, glow, INK, label, laid, PURPLE, RED, speech, TEAL } from "./ink";
import {
	ALPS,
	cityDot,
	FRANCE_CITIES,
	land,
	PYRENEES,
	river,
} from "./map";
import { at, move, type Picture, when } from "./picture";
import { arrow, cloud, house, outdoor, table, text, tick } from "./props";
import {
	apple,
	awning,
	baguette,
	bowl,
	bus,
	coin,
	crepe,
	eiffel,
	fastTrain,
	louvre,
	metro,
	notreDame,
	rails,
	sign,
} from "./things";

/* ---------- 6.1 f6-2-france: Geographic map of mainland France ---------- */
const mapAt = (x: number, y: number, body: string): string =>
	at(202 + x, 8 + y, body);
const dot = (city: keyof typeof FRANCE_CITIES, colour: string): string =>
	at(202, 8, cityDot(city, colour, 8));

export const FRANCE_TARGETS = {
	Paris: [202 + FRANCE_CITIES.Paris[0], 8 + FRANCE_CITIES.Paris[1]],
	Lyon: [202 + FRANCE_CITIES.Lyon[0], 8 + FRANCE_CITIES.Lyon[1]],
	Marseille: [202 + FRANCE_CITIES.Marseille[0], 8 + FRANCE_CITIES.Marseille[1]],
	Toulouse: [202 + FRANCE_CITIES.Toulouse[0], 8 + FRANCE_CITIES.Toulouse[1]],
	Bordeaux: [202 + FRANCE_CITIES.Bordeaux[0], 8 + FRANCE_CITIES.Bordeaux[1]],
	Nantes: [202 + FRANCE_CITIES.Nantes[0], 8 + FRANCE_CITIES.Nantes[1]],
} as const;

export const franceMap: Picture = {
	label:
		"Karte des französischen Festlands mit Atlantik, Ärmelkanal, Mittelmeer, Alpen, Pyrenäen, vier Flüssen und sechs Städten",
	art: `<rect width="800" height="400" fill="#7fc6e8"/>
	${at(202, 8, `${land("#dce8b9", "#fff8e2")}${river("seine", "#2f7fb5", 5.5)}${river("loire", "#2f7fb5", 5.5)}${river("rhone", "#2f7fb5", 5.5)}${river("garonne", "#2f7fb5", 5.5)}${ALPS}${PYRENEES}`)}
	${dot("Paris", RED)}${dot("Lyon", BLUE)}${dot("Marseille", TEAL)}${dot("Toulouse", PURPLE)}${dot("Bordeaux", GREEN)}${dot("Nantes", "#8a5200")}
	${when("0", label(134, 58, "La France", BLUE, "#fff", 40))}
	${when("1", `${label(134, 198, "Atlantique", "#fffdf6", BLUE, 36)}${label(658, 344, "Méditerranée", "#fffdf6", BLUE, 36)}${label(122, 54, "Manche", "#fffdf6", BLUE, 36)}`, "drop-in")}
	${when("2", `${label(686, 224, "Alpes", RED, "#fff", 40)}${label(128, 352, "Pyrénées", RED, "#fff", 40)}`, "drop-in")}
	${when("3", `${label(126, 118, "la Seine", BLUE, "#fff", 36)}${label(126, 232, "la Loire", "#8a5200", "#fff", 36)}${label(674, 168, "le Rhône", TEAL, "#fff", 36)}${label(666, 298, "Garonne", PURPLE, "#fff", 36)}`, "drop-in")}
	${when("4", `${label(686, 86, "Paris (N)", RED, "#fff", 36)}${label(686, 184, "Lyon (E)", BLUE, "#fff", 36)}${label(664, 282, "Marseille", TEAL, "#fff", 36)}${label(134, 290, "Bordeaux", GREEN, "#fff", 36)}`, "drop-in")}
	${mapAt(FRANCE_CITIES.Paris[0], FRANCE_CITIES.Paris[1], when("Paris", glow(0, 0, 26, 26)))}
	${mapAt(FRANCE_CITIES.Lyon[0], FRANCE_CITIES.Lyon[1], when("Lyon", glow(0, 0, 26, 26)))}
	${mapAt(FRANCE_CITIES.Marseille[0], FRANCE_CITIES.Marseille[1], when("Marseille", glow(0, 0, 26, 26)))}
	${mapAt(FRANCE_CITIES.Toulouse[0], FRANCE_CITIES.Toulouse[1], when("Toulouse", glow(0, 0, 26, 26)))}
	${mapAt(FRANCE_CITIES.Bordeaux[0], FRANCE_CITIES.Bordeaux[1], when("Bordeaux", glow(0, 0, 26, 26)))}
	${mapAt(FRANCE_CITIES.Nantes[0], FRANCE_CITIES.Nantes[1], when("Nantes", glow(0, 0, 26, 26)))}`,
};

/* ---------- 6.2 f6-2-paris: Paris sights & transport ---------- */
export const PARIS_SPOTS = {
	eiffel: [152, 210],
	louvre: [436, 256],
	metro: [666, 292],
	notreDame: [668, 168],
} as const;

export const parisScene: Picture = {
	label:
		"Ein Tag in Paris: links der Eiffelturm, in der Mitte der Louvre, rechts Notre-Dame und die Métro an der Seine",
	art: `${outdoor("#8ecae6", "#f4f2e2", "#b5cca4", "#5aa9d6")}${at(340, 56, cloud(), 0.72)}
	<path d="M0 302H800V350H0Z" fill="#d9cbb0"/>
	${when("1", glow(152, 212, 82, 114))}${when("2", glow(436, 258, 138, 66))}${when("3", glow(666, 294, 116, 62))}${when("4", glow(668, 174, 72, 74))}
	${at(152, 312, eiffel("#7a6352"), 1.04)}
	${at(436, 312, louvre, 0.98)}
	${at(668, 224, notreDame, 0.88)}
	${at(666, 352, metro, 0.72)}
	${when("0", label(400, 56, "Paris · la capitale", BLUE, "#fff", 42))}
	${when("1", label(400, 56, "D’abord : la tour Eiffel", RED, "#fff", 40), "drop-in")}
	${when("2", label(400, 56, "Ensuite : le Louvre", TEAL, "#fff", 40), "drop-in")}
	${when("3", label(400, 56, "En ville : le métro et le bus", GREEN, "#fff", 40), "drop-in")}
	${when("4", label(400, 56, "Après : Notre-Dame", PURPLE, "#fff", 40), "drop-in")}`,
};

/* ---------- 6.3 f6-2-bretagne: Coast, lighthouse, Rennes & crêpe ---------- */
const lighthouse = `<path d="M-26 0L-16-148H16L26 0Z" fill="#fff" stroke="#46556e" stroke-width="3"/><path d="M-22-40H22V-74H-22ZM-18-110H18V-144H-18Z" fill="#c43a49"/><rect x="-18" y="-176" width="36" height="28" fill="#ffe28a" stroke="#33303c" stroke-width="3"/><path d="M-22-176L0-202 22-176Z" fill="#c43a49"/>`;

export const bretagneScene: Picture = {
	label:
		"Bretagne im Nordwesten Frankreichs: Atlantikküste mit Leuchtturm, Wegweiser nach Rennes und eine Crêpe",
	art: `${outdoor("#7fc6e8", "#eef5f8", "#3a88b8", "#88969e")}${at(146, 56, cloud(), 0.72)}${at(664, 62, cloud(), 0.62)}
	${when("1", glow(162, 232, 82, 126))}${when("2", glow(416, 266, 114, 72))}${when("3", glow(644, 304, 88, 62))}
	${at(162, 342, lighthouse, 0.95)}
	${at(416, 356, sign(220, "Rennes", "#2f5f9e"), 0.95)}
	${at(644, 344, crepe, 1.35)}
	${when("0", label(400, 56, "La Bretagne · Nord-Ouest", BLUE, "#fff", 40))}
	${when("1", label(400, 56, "La côte sur l’Atlantique", TEAL, "#fff", 40), "drop-in")}
	${when("2", label(400, 56, "Rennes : capitale régionale", BLUE, "#fff", 38), "drop-in")}
	${when("3", label(400, 56, "Une crêpe : un exemple", RED, "#fff", 40), "drop-in")}`,
};

/* ---------- 6.4 f6-2-voyage: Train station & hotel ---------- */
export const travelScene: Picture = {
	label:
		"Bahnhof und Hotel in Rouen: Bahnsteig 2 mit Zug nach Lyon, Wegweiser zum Flughafen und Zimmerschlüssel",
	art: `${outdoor("#98cee8", "#eef4f0", "#a6c994", "#cbbba0")}${rails(352)}
	${when("1", glow(236, 240, 140, 96))}${when("2", glow(594, 242, 118, 96))}${when("3", glow(418, 128, 128, 56))}
	${at(182, 346, fastTrain(310, "#2f5f9e"))}
	${at(154, 356, sign(180, "Quai 2", "#1c7c7d"), 0.84)}
	${at(636, 346, house("#f0d9b2", "#5b6d8f"), 1.24)}
	${at(636, 232, label(0, 0, "Hôtel · 10", BLUE, "#fff", 36))}
	${when("0", label(400, 56, "la gare · le quai · l’hôtel", INK, "#fff", 40))}
	${when("1", speech(360, 66, "Train pour Lyon ? Quai 2 !", -110, 110, "#fffdf6", 38), "drop-in")}
	${when("2", speech(440, 66, "Bonjour ! Chambre 10.", 110, 110, "#fffdf6", 38), "drop-in")}
	${when("3", label(400, 56, "l’aéroport · la sortie →", TEAL, "#fff", 42), "drop-in")}`,
};

/* ---------- 6.5 f6-2-chemin (NEW G6-2FS!): Street map & directions ---------- */
export const WAY_SPOTS = {
	cafe: [512, 246],
	biblio: [204, 72],
	musee: [612, 72],
} as const;

export const routeMap: Picture = {
	label:
		"Stadtplan zur Wegbeschreibung: geradeaus bis zum Café (tout droit), links zur Bibliothek (à gauche) und rechts zum Museum (à droite)",
	art: `<rect width="800" height="400" fill="#d9e7c5"/>
	<path d="M352 390V182H126V128H674V182H420V390Z" fill="#efe6d4" stroke="#b9ab8c" stroke-width="5"/>
	<path d="M386 382V155M140 155H660" fill="none" stroke="#fffdf6" stroke-width="4" stroke-dasharray="14 12"/>
	${at(204, 72, `<rect x="-134" y="-34" width="268" height="68" rx="12" fill="#2f5f9e"/>${text("Bibliothèque", 36, "#fff")}`)}
	${at(612, 72, `<rect x="-92" y="-34" width="184" height="68" rx="12" fill="#a8473a"/>${text("Musée", 40, "#fff")}`)}
	${at(512, 246, `<rect x="-78" y="-34" width="156" height="68" rx="12" fill="#8a5a34"/>${text("Café", 40, "#fff")}`)}
	${when("1 2 3", arrow(386, 344, 386, 178, TEAL, 10))}
	${when("2 3", arrow(374, 155, 256, 155, BLUE, 10))}
	${when("3", at(146, 174, tick(GREEN, 1.35)))}
	${move("0:386,374,0.52 1:386,260,0.52 2:318,224,0.52 3:216,224,0.52", figure("lea", { mood: "happy" }))}
	${when("0", label(174, 326, "Départ", "#fffdf6", INK, 40))}
	${when("1", label(212, 326, "Allez tout droit !", TEAL, "#fff", 36), "drop-in")}
	${when("2", label(220, 326, "Tournez à gauche !", BLUE, "#fff", 36), "drop-in")}
	${when("3", label(218, 326, "Juste après : ici !", GREEN, "#fff", 36), "drop-in")}`,
};

/* ---------- 6.6 f6-2-achats: Market stall & quantities with de ---------- */
export const marketStall: Picture = {
	label:
		"Marktstand in Rouen: Baguette, Äpfel, Schale (le bol) und Münzen zeigen Mengenangaben mit de/d’ und direkte Zahlen",
	art: `${outdoor("#9ad2eb", "#f8f4e3", "#9cc784", "#d8c39b")}${at(400, 106, awning(640, "#2f5f9e", "#fff8ec"))}
	${at(400, 392, table(620, "#c8905a", 104))}
	${when("1", glow(194, 256, 86, 62))}${when("2", glow(396, 256, 94, 62))}${when("3", glow(594, 256, 88, 62))}
	${at(194, 286, baguette(118))}
	${at(358, 288, apple("#d2423a"))}${at(414, 288, apple("#5f9d4c"))}${at(468, 288, apple("#d2423a"))}
	${at(594, 288, bowl("#4f94bd", true), 1.05)}${at(698, 254, coin("2 €"))}
	${when("0", label(400, 56, "un peu de · beaucoup de", "#fffdf6", INK, 38))}
	${when("1", label(400, 56, "un peu de pain · baguette", TEAL, "#fff", 38), "drop-in")}
	${when("2", label(400, 56, "beaucoup de / trois pommes", RED, "#fff", 38), "drop-in")}
	${when("3", label(400, 56, "un bol · beaucoup d’eau", BLUE, "#fff", 38), "drop-in")}`,
};

export { bus, laid };
