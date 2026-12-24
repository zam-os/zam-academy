// Pictures of the sixth stop: the map of France, a day in Paris, Brittany in
// two photos, asking the way, and the market.
import { figure } from "../people";
import { STOPS } from "../stops";
import { BLUE, label, plate, RED, speech, tag } from "./ink";
import { ALPS, cityDot, FRANCE_CITIES, land, PYRENEES, project, river, type Town } from "./map";
import { at, move, type Picture, when } from "./picture";
import { cloud, outdoor, text, tree } from "./props";
import { apple, awning, baguette, bus, crepe, eiffel, fastTrain, louvre, metro, notreDame, rails, sign, slice } from "./things";

/* ---------- the map ---------- */
const [MX, MY, MS] = [18, 8, 0.99];
const onMap = ([x, y]: readonly [number, number]): [number, number] => [
	Math.round(MX + x * MS),
	Math.round(MY + y * MS),
];
/** Places on the map, for taps in the picture. */
export const PLACES = {
	paris: onMap(FRANCE_CITIES.Paris),
	lyon: onMap(FRANCE_CITIES.Lyon),
	toulouse: onMap(FRANCE_CITIES.Toulouse),
	bordeaux: onMap(FRANCE_CITIES.Bordeaux),
	marseille: onMap(FRANCE_CITIES.Marseille),
	alpes: onMap(project([6.45, 45.1])),
	pyrenees: onMap(project([0.2, 42.95])),
	atlantique: [40, 268] as [number, number],
	rennes: onMap(FRANCE_CITIES.Rennes),
} as const;
const panel = (look: string, sign: string, name: string, second: string, colour: string): string =>
	when(
		look,
		`<rect x="452" y="30" width="330" height="340" rx="18" fill="#fffdf6"/>${at(617, 134, sign, 1.6)}${at(617, 254, text(name, 46))}${at(617, 318, text(second, 42, colour))}`,
		"drop-in",
	);
const dots = (Object.keys(FRANCE_CITIES) as Town[])
	.filter((name) => !["Strasbourg", "Lille"].includes(name))
	.map((name) => cityDot(name))
	.join("");
const water = "#2468a0";
const waveSign = `<circle r="50" fill="#5aa9d6"/><path d="M-34-12q9-10 17 0t17 0 17 0 17 0M-34 14q9-10 17 0t17 0 17 0 17 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
const peaks = `<path d="M-56 40L-20-30 4 12 26-44 60 40Z" fill="#a08a78"/><path d="M-32-6L-20-30-8-8-20-14ZM12-8L26-44 38-14 26-22Z" fill="#fff"/>`;
export const franceMap: Picture = {
	label:
		"Karte des europäischen Festlands von Frankreich mit Flüssen, Gebirgen und Städten; rechts eine Tafel zum gewählten Ort",
	art: `<rect width="800" height="400" fill="#8fd0e8"/><path d="M30 60q8-8 16 0t16 0M20 310q8-8 16 0t16 0M240 386q8-8 16 0t16 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
	<g transform="translate(${MX} ${MY}) scale(${MS})">${land("#d9e8b8")}${ALPS}${PYRENEES}${river("seine")}${river("loire")}${river("rhone")}${river("garonne")}${when("1", river("seine", water, 9))}${when("2", river("rhone", water, 9))}${when("3 4", river("garonne", water, 9))}${dots}
	${(["Paris", "Lyon", "Toulouse", "Bordeaux", "Marseille"] as Town[]).map((name, i) => when(String(i + 1), cityDot(name, "#b8332a", 13))).join("")}</g>
	${when("0", `<rect x="452" y="90" width="330" height="220" rx="18" fill="#fffdf6"/>${at(617, 160, text("La France", 54, BLUE))}${at(617, 244, text("en Europe", 46))}`)}
	${panel("1", STOPS.france.sign, "Paris", "la Seine", water)}${panel("2", STOPS.vie.sign, "Lyon", "le Rhône", water)}${panel("3", STOPS.echanges.sign, "Toulouse", "la Garonne", water)}${panel("4", STOPS.journee.sign, "Bordeaux", "la Garonne", water)}${panel("5", STOPS.verbes.sign, "Marseille", "Méditerranée", water)}${panel("6", peaks, "les Alpes", "sud-est", "#7a5a3f")}${panel("7", peaks, "les Pyrénées", "sud-ouest", "#7a5a3f")}${panel("8", waveSign, "l’Atlantique", "ouest", water)}`,
};

/* ---------- a day in Paris ---------- */
export const parisDay: Picture = {
	label:
		"Gezeichnete Skizze von Paris mit der Seine, dem Louvre, Notre-Dame und dem Eiffelturm; Lina und Noé fahren von Ort zu Ort",
	art: `${outdoor("#a9dbef", "#f7f3e6", "#cfe0b4", "#b9d49c")}${at(520, 50, cloud(), 0.7)}
	<path d="M-10 300C120 250 250 330 400 292S660 250 810 300V346C660 300 560 330 400 346S120 306-10 350Z" fill="#5aa9d6"/>
	${at(116, 264, louvre, 0.82)}${at(388, 262, notreDame, 1)}${at(664, 272, eiffel(), 1.06)}
	${when("2 5", label(140, 160, "le Louvre", "#fffdf6", BLUE, 42))}${when("3 5", label(630, 30, "la tour Eiffel", "#fffdf6", BLUE, 42))}${when("5", label(388, 116, "Notre-Dame", "#fffdf6", BLUE, 42))}
	${when("1", at(150, 398, metro, 0.98), "drop-in")}${when("4", at(560, 398, bus()), "drop-in")}
	${move("0:400,394 1:330,394 2:120,394 3:640,394 4:390,394", `${at(-28, 0, figure("lina", { mood: "happy" }), 0.62)}${at(28, 0, figure("noe", { mood: "happy" }), 0.62)}`)}`,
};

/* ---------- Brittany in two photos ---------- */
/** What can be tapped in the picture. */
export const BRITTANY = { carte: [118, 116], mer: [332, 126], crepe: [578, 126], amis: [400, 324] } as const;
const photo = (x: number, y: number, w: number, h: number, inside: string, turn: number): string =>
	at(x, y, `<rect x="${-w / 2 - 12}" y="${-h / 2 - 12}" width="${w + 24}" height="${h + 40}" fill="#fff" stroke="#d9cfba" stroke-width="3"/><g><clipPath id="photo-${x}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#photo-${x})">${inside}</g></g>`, 1, turn);
export const brittany: Picture = {
	label:
		"Pinnwand zur Bretagne: links eine kleine Karte, daneben ein Foto vom Meer mit Leuchtturm und ein Foto mit einer Crêpe, unten Lina und Noé",
	art: `<rect width="800" height="400" fill="#c99a6a"/><path d="M0 0H800V14H0ZM0 386H800V400H0ZM0 0H14V400H0ZM786 0H800V400H786Z" fill="#8a5a34"/>
	${at(118, 116, `<rect x="-94" y="-92" width="188" height="188" rx="8" fill="#8fd0e8"/><g transform="translate(-78 -80) scale(.42)">${land("#d9e8b8")}</g>${when("carte", `<ellipse cx="-52" cy="-26" rx="36" ry="21" fill="none" stroke="${RED}" stroke-width="7"/>`)}`)}
	${photo(332, 118, 200, 140, `<rect x="-100" y="-70" width="200" height="140" fill="#bfe6f5"/><path d="M-100 6H100V70H-100Z" fill="#3f8fbf"/>${at(44, 18, STOPS.comprendre.sign, 1.2)}`, -2)}
	${photo(578, 118, 200, 140, `<rect x="-100" y="-70" width="200" height="140" fill="#f3d9a8"/>${at(0, 40, crepe, 1.5)}`, 2)}
	${when("mer", at(354, 232, plate(150, "la mer", BLUE, "#fff")))}${when("crepe", at(578, 232, plate(230, "une crêpe", BLUE, "#fff")))}${when("carte", at(140, 232, plate(250, "nord-ouest", BLUE, "#fff")))}
	${at(330, 396, figure("lina", { mood: "happy", glance: 3 }), 0.62)}${at(470, 396, figure("noe", { mood: "happy", glance: -3 }), 0.62)}
	${when("amis", `${at(210, 330, `<circle r="50" fill="#fffdf6"/>${at(0, 18, crepe, 0.72)}`)}${at(600, 330, `<circle r="50" fill="#fffdf6"/>${at(0, 24, slice, 1)}`)}`, "drop-in")}`,
};

/* ---------- on the way ---------- */
export const travelCounter: Picture = {
	label:
		"Unterwegs: je nach Frage ein Bahnsteig mit Zug, eine Halle im Flughafen mit Ausgang oder eine Hotelrezeption; Lina fragt, Monsieur Morel antwortet",
	art: `<rect width="800" height="400" fill="#e6eef4"/>
	${when("0 1 2", `<path d="M0 0H800V20H0Z" fill="#54606f"/>${rails(214)}${at(250, 208, fastTrain(620))}<path d="M0 250H800V400H0Z" fill="#c9bfae"/><path d="M0 254H800" stroke="#fff" stroke-width="7"/>${at(400, 396, sign(176, "Quai 2"), 0.96)}`)}
	${when("3", `<path d="M0 312H800V400H0Z" fill="#c3ccd4"/><path d="M60 40H740V210H60Z" fill="#bfe6f5" stroke="#8b97a5" stroke-width="7"/><path d="M286 40V210M514 40V210" stroke="#8b97a5" stroke-width="7"/><path d="M330 146L420 118 470 92C486 86 496 96 486 106L450 130 440 176 424 178 420 140 384 152 374 170 362 170 364 152Z" fill="#fff"/>${at(400, 262, plate(250, "Sortie →", "#2c7040", "#fff", 46))}`)}
	${when("4", `<rect width="800" height="312" fill="#f6dfc0"/><path d="M0 312H800V400H0Z" fill="#a85a47"/><rect x="290" y="40" width="220" height="130" rx="8" fill="#8a5a34"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${304 + (i % 3) * 66}" y="${52 + Math.floor(i / 3) * 56}" width="56" height="46" fill="#5c3a20"/>${i === 4 ? "" : `<circle cx="${332 + (i % 3) * 66}" cy="${70 + Math.floor(i / 3) * 56}" r="6" fill="#f0c64a"/>`}`).join("")}`)}
	${at(170, 396, figure("lina", { mood: "happy", glance: 4, right: [46, -110, 60, -122] }), 1)}${at(640, 396, figure("morel", { mood: "happy", glance: -4 }), 1.06)}
	${when("4", '<path d="M480 300H790V400H480Z" fill="#7a4d2c"/><path d="M470 290H800V306H470Z" fill="#c98a55"/>')}
	${when("1", speech(300, 56, "Le train pour Lyon ?", -120, 130), "drop-in")}${when("2", `${speech(196, 56, "Quel quai ?", -20, 130)}${speech(650, 116, "Quai deux.", 0, 78)}`, "drop-in")}${when("3", `${speech(270, 56, "Où est la sortie ?", -90, 130)}${speech(666, 116, "À droite.", -14, 78)}`, "drop-in")}${when("4", `${speech(274, 50, "Où est la chambre dix ?", -94, 130)}${speech(664, 128, "À gauche.", -10, 72)}`, "drop-in")}`,
};

/* ---------- the market ---------- */
/** Prices in cents, as on the invented price tags. */
export const cents = (apples: number, breads: number): number => apples * 100 + breads * 150;
export const euros = (value: number): string =>
	`${Math.floor(value / 100)},${String(value % 100).padStart(2, "0")} €`;
const APPLES = [0, 1, 2, 3, 4, 5];
export const market: Picture = {
	label:
		"Marktstand von Madame Petit: links liegen die gekauften Äpfel, daneben die Baguettes, rechts zeigt die Kasse den Preis",
	art: `${outdoor("#a9dbef", "#f4f8ea", "#c4dfae", "#d8c9a8")}${at(745, 330, tree(), 0.7)}${at(330, 14, awning(640))}<path d="M20 14V390M640 14V390" stroke="#7a4d2c" stroke-width="12"/>
	${at(330, 330, figure("petit", { mood: "happy" }), 1.06)}<path d="M10 268H650V392H10Z" fill="#a9713f"/><path d="M0 258H660V276H0Z" fill="#d9a066"/>
	${at(110, 330, tag("1 €"))}${at(502, 330, tag("1,50 €"))}
	${APPLES.map((n) => (n ? when(APPLES.slice(n).map((k) => `p${k}`).join(" "), at(54 + ((n - 1) % 3) * 62 + (n > 3 ? 31 : 0), n > 3 ? 212 : 258, apple(n % 2 ? "#d2423a" : "#c9b43a")), "drop-in") : "")).join("")}
	${when("b1 b2", at(500, 250, baguette(150)), "drop-in")}${when("b2", at(540, 226, baguette(150)), "drop-in")}${when("b9", at(520, 258, slice, 1.5), "drop-in")}
	<rect x="600" y="96" width="190" height="92" rx="14" fill="#2f2a3a"/>${APPLES.map((p) => [0, 1, 2].map((b) => when(`p${p}+b${b}`, at(695, 143, text(euros(cents(p, b)), 46, "#ffd166")))).join("")).join("")}${when("b9", at(695, 143, text("?", 52, "#ffd166")))}`,
};
