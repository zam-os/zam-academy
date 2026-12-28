// Stop 5: Dijon (Bildbeschreibung, Frankreichkarte & Städte, Wegbeschreibung, Wetterbericht).
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label, plate, rain } from "./ink";
import { ALPS, FRANCE_CITIES, PYRENEES, cityDot, land, river } from "./map";
import { type Picture, at, when } from "./picture";
import {
	arrow,
	bike,
	cloud,
	outdoor,
	sun,
	text,
	tree,
} from "./props";
import { awning, bus, schoolBag } from "./things";

export const MAP_SHIFT = [14, 8] as const;

/** 17. Bildbeschreibung: Vordergrund, links, rechts, Hintergrund (matches lessons.json). */
export const photo: Picture = {
	label: "Platz vor dem Bahnhof: vorne ein Mädchen mit roter Tasche, links zwei Fahrräder vor einem Café, rechts ein wartender Mann, hinten ein Bus vor dem Bahnhof",
	art: [
		outdoor("#94cde6", "#eef6ee", "#a5d08d", "#74b366"),
		sun(732, 62, 26),
		// Background: Station + bus (spot: back)
		at(
			425,
			232,
			`<rect x="-155" y="-128" width="310" height="128" rx="8" fill="#e8cfb0" stroke="#9b7b56" stroke-width="4"/>` +
				`<rect x="-78" y="-114" width="156" height="48" rx="6" fill="#2f5fa8"/>` +
				at(0, -90, text("GARE", 40, "#fff")) +
				`<rect x="-32" y="-56" width="64" height="56" fill="#6b4a30"/>`,
		),
		at(425, 250, bus("#3c9a6a"), 0.56),
		// Left: Café + two bikes (spot: left)
		at(
			130,
			306,
			`<rect x="-102" y="-134" width="204" height="134" rx="8" fill="#f3dfc0" stroke="#8a5f3b" stroke-width="4"/>` +
				at(0, -134, awning(214, "#c43a49", "#fff8ec")) +
				at(0, -68, plate(150, "CAFÉ", "#fffdf6", RED, 38)),
		),
		at(98, 336, bike("#2f7fb5"), 0.58),
		at(190, 344, bike("#74408f"), 0.58),
		// Right: Man waiting (spot: right)
		at(665, 326, tree("#59994a", 0.72)),
		at(615, 354, figure("morel", { mood: "think" }), 0.84),
		// Foreground: Girl holding a red bag (spot: front)
		at(
			395,
			384,
			figure("lina", {
				mood: "happy",
				right: [44, -92, 54, -74],
				holds: at(62, -26, schoolBag("#d2423a"), 0.66),
			}),
			0.92,
		),
		// Interactive highlights — four separate non-overlapping positions so multi-find stays clean
		when("back all", label(425, 44, "à l’arrière-plan", "#e6f6ec", GREEN, 38)),
		when("left", label(148, 122, "à gauche", "#e6f2fb", BLUE, 38)),
		when("right", label(656, 122, "à droite", "#f4eaf9", PURPLE, 38)),
		when("front all", label(395, 362, "au premier plan", "#fde8e8", RED, 38)),
	].join(""),
};

/** 18. Frankreichkarte: Paris (Seine), Lyon (Rhône + Saône), Nantes (Loire), Bretagne (Rennes). */
export const ville: Picture = {
	label: "Karte von Frankreich mit Paris an der Seine, Lyon an Rhône und Saône, Nantes an der Loire und der Bretagne im Nordwesten",
	art: [
		`<rect width="800" height="400" fill="#cbe5f2"/>`,
		// Projected map shifted to left half
		at(
			MAP_SHIFT[0],
			MAP_SHIFT[1],
			land("#dce8b9", "#fff8e2") +
				ALPS +
				PYRENEES +
				river("seine", "#3d8fc4", 5) +
				river("loire", "#3d8fc4", 5) +
				river("rhone", "#3d8fc4", 5) +
				river("saone", "#2d6fa8", 5) +
				river("garonne", "#3d8fc4", 4.5) +
				// Highlighted river strokes per spot
				when("paris", river("seine", "#d2423a", 8)) +
				when("nantes", river("loire", "#d2423a", 8)) +
				when("lyon", river("rhone", "#d2423a", 8) + river("saone", "#b8332a", 8)) +
				when("bretagne", `<ellipse cx="62" cy="128" rx="60" ry="26" fill="none" stroke="#d2423a" stroke-width="6"/>`) +
				cityDot("Paris", RED, 8) +
				cityDot("Lyon", BLUE, 8) +
				cityDot("Nantes", GREEN, 8) +
				cityDot("Rennes", PURPLE, 7) +
				cityDot("Brest", PURPLE, 6),
		),
		// Right info card (x = 418..788, width 370) — 4 stacked rows with generous margins
		`<rect x="418" y="20" width="370" height="360" rx="16" fill="#fffdf6" stroke="#8aa8bf" stroke-width="5"/>`,
		at(603, 56, text("LA FRANCE", 38, BLUE)),
		// Row 1: Paris
		when("paris all", `<rect x="428" y="80" width="350" height="66" rx="10" fill="#fde8e8" stroke="#b8332a" stroke-width="3.5"/>`),
		at(603, 113, text("Paris · Seine", 36, RED)),
		// Row 2: Lyon
		when("lyon all", `<rect x="428" y="154" width="350" height="66" rx="10" fill="#e6f2fb" stroke="#2f5fa8" stroke-width="3.5"/>`),
		at(603, 187, text("Lyon · Rhône/Saône", 36, BLUE)),
		// Row 3: Nantes
		when("nantes all", `<rect x="428" y="228" width="350" height="66" rx="10" fill="#e6f6ec" stroke="#2c7040" stroke-width="3.5"/>`),
		at(603, 261, text("Nantes · Loire", 36, GREEN)),
		// Row 4: Bretagne
		when("bretagne all", `<rect x="428" y="302" width="350" height="66" rx="10" fill="#f4eaf9" stroke="#74408f" stroke-width="3.5"/>`),
		at(603, 335, text("Bretagne · Rennes", 36, PURPLE)),
	].join(""),
};

/** 19. Wegbeschreibung in Dijon: Start unten → geradeaus zum Café an der Kreuzung → links Bibliothek / rechts Musée / geradeaus Gare. */
export const chemin: Picture = {
	label: "Stadtplan: vom Start unten geradeaus zum Café an der Kreuzung, dann links zur Bibliothek, rechts zum Museum oder weiter zum Bahnhof",
	art: [
		`<rect width="800" height="400" fill="#e9e4d3"/>`,
		// City blocks
		`<rect x="18" y="18" width="336" height="148" rx="12" fill="#d9e3c8"/>`,
		`<rect x="446" y="18" width="336" height="148" rx="12" fill="#d9e3c8"/>`,
		`<rect x="18" y="250" width="336" height="132" rx="12" fill="#d9e3c8"/>`,
		`<rect x="446" y="250" width="336" height="132" rx="12" fill="#d9e3c8"/>`,
		// Roads (vertical x=366..434, horizontal y=178..238)
		`<rect x="366" y="0" width="68" height="400" fill="#c4ccd6"/>`,
		`<rect x="0" y="178" width="800" height="60" fill="#c4ccd6"/>`,
		`<path d="M400 18V386M22 208H778" stroke="#fff" stroke-width="4" stroke-dasharray="16 14" opacity=".8"/>`,
		// Corner café marker right on the SE corner of the central crossroads
		`<rect x="446" y="240" width="160" height="66" rx="10" fill="#f5e2c6" stroke="#c43a49" stroke-width="4"/>`,
		at(526, 240, awning(158, "#c43a49", "#fff8ec")),
		// Place labels (all >= 38, well inside blocks)
		at(400, 56, plate(164, "Gare", "#2f5fa8", "#fff", 40)),
		at(168, 108, plate(272, "Bibliothèque", "#2c7040", "#fff", 38)),
		at(636, 108, plate(190, "Musée", "#74408f", "#fff", 40)),
		at(526, 274, plate(144, "Café", "#c43a49", "#fff", 38)),
		at(400, 358, plate(190, "Départ", "#fffdf6", INK, 40)),
		// Route arrows per choice
		when("1", arrow(400, 322, 400, 210, BLUE, 10) + label(182, 314, "tout droit", "#fff5cc", BLUE, 40)),
		when(
			"2",
			`<path d="M400 322V208H178" fill="none" stroke="#2c7040" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>` +
				arrow(220, 208, 160, 208, GREEN, 11) +
				label(182, 314, "à gauche", "#e6f6ec", GREEN, 42),
		),
		when(
			"3",
			`<path d="M400 322V208H622" fill="none" stroke="#74408f" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>` +
				arrow(580, 208, 640, 208, PURPLE, 11) +
				label(182, 314, "à droite", "#f4eaf9", PURPLE, 42),
		),
	].join(""),
};

/** 20. Wetterbericht (Hörlektion): Nantes, Brest und Lyon auf der Frankreichkarte. */
export const METEO_MAP = { x: 10, y: 24, s: 0.88 } as const;
const meteoPt = (town: keyof typeof FRANCE_CITIES): [number, number] => [
	Math.round(FRANCE_CITIES[town][0] * METEO_MAP.s + METEO_MAP.x),
	Math.round(FRANCE_CITIES[town][1] * METEO_MAP.s + METEO_MAP.y),
];
const [nx, ny] = meteoPt("Nantes");
const [bx, by] = meteoPt("Brest");
const [lx, ly] = meteoPt("Lyon");
export const meteo: Picture = {
	label: "Wetterkarte für Samstag: Nantes morgens Regen und mittags schön, Brest Wind, Lyon morgens kalt und nachmittags schön",
	art: [
		`<rect width="800" height="400" fill="#cbe5f2"/>`,
		at(
			METEO_MAP.x,
			METEO_MAP.y,
			land("#dce8b9", "#fff8e2") +
				river("seine") +
				river("loire") +
				river("rhone") +
				river("saone") +
				cityDot("Nantes", BLUE, 9) +
				cityDot("Brest", TEAL, 9) +
				cityDot("Lyon", RED, 9),
			METEO_MAP.s,
		),
		// Map selection rings
		when("1 all", `<circle cx="${nx}" cy="${ny}" r="20" fill="none" stroke="#b8332a" stroke-width="6"/>`),
		when("2 all", `<circle cx="${bx}" cy="${by}" r="20" fill="none" stroke="#12696b" stroke-width="6"/>`),
		when("3 all", `<circle cx="${lx}" cy="${ly}" r="20" fill="none" stroke="#2f5fa8" stroke-width="6"/>`),
		// Right forecast card (x = 368..788, width 420, center 578)
		`<rect x="368" y="20" width="420" height="360" rx="16" fill="#fffdf6" stroke="#7f9fb8" stroke-width="5"/>`,
		when(
			"0 all",
			at(578, 56, text("MÉTÉO · SAM.", 38, BLUE)) +
				`<rect x="382" y="84" width="392" height="90" rx="10" fill="#e6f2fb"/>` +
				at(578, 110, text("Nantes · matin pluie", 36, BLUE)) +
				at(578, 152, text("midi : il fait beau", 36, INK)) +
				`<rect x="382" y="182" width="392" height="90" rx="10" fill="#e6f6ec"/>` +
				at(578, 208, text("Brest · du vent", 36, TEAL)) +
				at(578, 250, text("toute la journée", 36, INK)) +
				`<rect x="382" y="280" width="392" height="90" rx="10" fill="#fde8e8"/>` +
				at(578, 306, text("Lyon · matin froid", 36, RED)) +
				at(578, 348, text("après-midi : beau", 36, INK)),
		),
		when(
			"1",
			`<g clip-path="url(#mclip)">` +
				`<defs><clipPath id="mclip"><rect x="382" y="34" width="392" height="136" rx="10"/></clipPath></defs>` +
				`<rect x="382" y="34" width="392" height="136" fill="#7aa6c4"/>` +
				rain +
				at(496, 96, cloud("#dce6ee"), 0.72) +
				sun(686, 92, 26) +
				`</g>` +
				at(578, 212, text("NANTES", 44, BLUE)) +
				at(578, 272, text("Matin : il pleut", 36, INK)) +
				at(578, 330, text("Midi : beau", 38, BROWN)),
		),
		when(
			"2",
			`<rect x="382" y="34" width="392" height="136" rx="10" fill="#b7dce8"/>` +
				`<path d="M430 82H676Q704 82 704 62M446 116H716Q744 116 744 136M426 146H640" fill="none" stroke="#12696b" stroke-width="8" stroke-linecap="round"/>` +
				at(578, 214, text("BREST", 44, TEAL)) +
				at(578, 276, text("Il y a du vent", 38, INK)) +
				at(578, 332, text("toute la journée", 36, TEAL)),
		),
		when(
			"3",
			`<rect x="382" y="34" width="188" height="136" rx="10" fill="#9cc6e4"/>` +
				`<rect x="586" y="34" width="188" height="136" rx="10" fill="#ffe7a8"/>` +
				at(476, 102, text("FROID", 38, BLUE)) +
				sun(680, 102, 30) +
				at(578, 214, text("LYON", 44, RED)) +
				at(578, 274, text("Matin : froid", 38, BLUE)) +
				at(578, 330, text("Après-midi : beau", 36, BROWN)),
		),
	].join(""),
};
