// LB 2 — Wetter und Klima: Messen, Vorhersage, Klimadiagramm, Klimaräume, Hochwasser.
import {
	AMBER,
	AMBER_SOFT,
	BLUE,
	BLUE_SOFT,
	GREEN,
	GREEN_SOFT,
	INK,
	label,
	PAPER,
	RED,
	RED_SOFT,
	TEAL,
	TEAL_SOFT,
} from "./ink";
import { BOUNDS, geoDot, geoPath, mapLayer } from "./map-bg";
import { at, type Picture, when } from "./picture";
import { arrow, box, cloud, deskBg, outdoor, sun, thermometer } from "./props";

const EU = BOUNDS.europe;

/** Lesson 5 (wetter-messen): Weather station instruments — shade thermometer, rain gauge, wind vane. */
export const weatherStationScene: Picture = {
	label:
		"Wetterstation im Freien mit Thermometer im Schatten, Regenmesser in Millimetern und Windfahne für Westwind",
	art: `${outdoor("#8ecae6", "#e8f6f2", "#a8d28e", "#76b365")}
	${sun(696, 74, 34)}
	${when(
		"0",
		`${at(160, 314, thermometer(150, 74, BLUE))}
		<path d="M350 212H426L416 322H360Z" fill="#e6f4fb" stroke="${TEAL}" stroke-width="5"/>
		<path d="M356 266H420L416 322H360Z" fill="#4aa3d6"/>
		<path d="M580 324V186M534 210H628" stroke="#47586b" stroke-width="8" stroke-linecap="round"/>
		<polygon points="530,210 554,196 554,224" fill="${RED}"/>
		${label(400, 48, "Wetterelemente richtig messen", BLUE_SOFT, BLUE)}
		${label(400, 360, "Tippe ein Messgerät an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${box(68, 96, 224, 214, "#d7e6f0", 16, `stroke="${BLUE}" stroke-width="5"`)}
		${at(134, 286, thermometer(146, 68, BLUE))}
		${label(224, 186, "14 °C", PAPER, BLUE)}
		${label(180, 70, "Schatten (fair)", GREEN_SOFT, GREEN)}
		${at(478, 286, thermometer(146, 118, RED))}
		${label(602, 186, "24 °C (verfälscht!)", RED_SOFT, RED)}
		${label(576, 70, "Prall in der Sonne", AMBER_SOFT, AMBER)}
		${label(400, 360, "Immer im Schatten belüftet messen", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<path d="M126 116H246L230 314H142Z" fill="#e6f4fb" stroke="${BLUE}" stroke-width="6"/>
		<path d="M136 226H236L230 314H142Z" fill="#4aa3d6"/>
		${label(526, 124, "Regenmesser: 6 mm", BLUE_SOFT, BLUE)}
		${label(526, 206, "6 mm = 6 l auf 1 m²", TEAL_SOFT, TEAL)}
		${label(400, 360, "Frei aufstellen · gleiche Zeit", PAPER, INK)}`,
	)}
	${when(
		"3",
		`<path d="M236 322V144" stroke="#47586b" stroke-width="10" stroke-linecap="round"/>
		${arrow(94, 186, 336, 186, BLUE, 12)}
		${label(144, 114, "Westen", BLUE_SOFT, BLUE)}
		${label(564, 152, "Westwind", BLUE_SOFT, BLUE)}
		${label(564, 232, "kommt VON Westen!", GREEN_SOFT, GREEN)}
		${label(400, 360, "Windrichtung nennt immer die Herkunft der Luft", PAPER, INK)}`,
	)}`,
};

/** Lesson 6 (wetter-vorhersage): Comparing two forecasts (Munich example) vs. actual observation. */
export const forecastScene: Picture = {
	label:
		"Vergleich zweier Wetterberichte für München (16 Uhr gegen 14–18 Uhr) sowie Messung und Radar",
	art: `${deskBg("#e6f1f8", "#b99c74")}
	${when(
		"0",
		`${at(160, 140, cloud("#fff"))}
		<circle cx="400" cy="170" r="66" fill="#17384d" stroke="${TEAL}" stroke-width="6"/>
		<circle cx="400" cy="170" r="42" fill="none" stroke="#53c2cc" stroke-width="3"/>
		<path d="M400 170L444 134" stroke="#ffe07a" stroke-width="6" stroke-linecap="round"/>
		${label(176, 74, "Satellit: Wolken", BLUE_SOFT, BLUE)}
		${label(400, 276, "Radar: Regen jetzt", TEAL_SOFT, TEAL)}
		${label(624, 166, "Modelle → Trend", AMBER_SOFT, AMBER)}
		${label(400, 360, "Messdaten → Wahrscheinlichkeit", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${box(44, 88, 336, 206, PAPER, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${box(420, 88, 336, 206, PAPER, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${label(212, 134, "Bericht A", BLUE_SOFT, BLUE)}
		${label(212, 212, "ab 16 Uhr Regen", PAPER, INK)}
		${label(588, 134, "Bericht B", AMBER_SOFT, AMBER)}
		${label(588, 212, "14–18 Uhr offen", PAPER, INK)}
		${label(400, 42, "Fiktives Beispiel: gleicher Ort & Tag", PAPER, INK)}
		${label(400, 358, "Schauer nachmittags · Beginn offen", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"2",
		`${box(54, 92, 692, 204, PAPER, 16, `stroke="${TEAL}" stroke-width="5"`)}
		${label(212, 150, "1. Gleicher Ort", TEAL_SOFT, TEAL)}
		${label(588, 150, "2. Gleiche Zeit", TEAL_SOFT, TEAL)}
		${label(212, 232, "3. Stand prüfen", BLUE_SOFT, BLUE)}
		${label(588, 232, "4. Nachmessen!", GREEN_SOFT, GREEN)}
		${label(400, 44, "Fairer Quellenvergleich vor dem Urteil", BLUE_SOFT, BLUE)}
		${label(400, 358, "Beobachtung vs. Vorhersage", PAPER, INK)}`,
	)}`,
};

/** Helper to draw a crisp scaled climate chart inside 800×400 using exact v0.0 model arrays. */
function climateBars(
	temps: readonly number[],
	rains: readonly number[],
	title: string,
	summary: string,
	tint: string,
	accent: string,
): string {
	// Shared axis scales across all 3 profiles for fair comparison!
	// Temp: -10..30 °C mapped to y=268..92 (4.4 px per °C); Rain: 0..120 mm mapped to y=268..92
	const x0 = 144;
	const step = 46;
	const yTop = 92;
	const yBase = 268;
	const tY = (t: number) => Math.round(yBase - ((t + 10) / 40) * (yBase - yTop));
	const rH = (r: number) => Math.round((r / 120) * (yBase - yTop));
	const bars = rains
		.map(
			(r, i) =>
				`<rect x="${x0 + i * step - 13}" y="${yBase - rH(r)}" width="26" height="${rH(r)}" rx="3" fill="#4fa4d8" opacity=".82"/>`,
		)
		.join("");
	const line = temps
		.map((t, i) => `${i ? "L" : "M"}${x0 + i * step} ${tY(t)}`)
		.join(" ");
	const dots = temps
		.map(
			(t, i) =>
				`<circle cx="${x0 + i * step}" cy="${tY(t)}" r="5" fill="${RED}" stroke="${PAPER}" stroke-width="2"/>`,
		)
		.join("");
	const tick = (
		x: number,
		y: number,
		value: string,
		colour: string,
		anchor: "start" | "middle" | "end" = "middle",
	) =>
		`<text x="${x}" y="${y}" font-size="36" font-weight="700" font-family="system-ui,sans-serif" text-anchor="${anchor}" fill="${colour}">${value}</text>`;
	return `${box(14, 12, 772, 322, PAPER, 16, `stroke="${accent}" stroke-width="4"`)}
		<path d="M114 ${yTop}H686M114 ${tY(10)}H686" stroke="#d5dee6" stroke-width="2"/>
		<path d="M114 ${tY(0)}H686" stroke="#8c9cab" stroke-width="3" stroke-dasharray="7 6"/>
		<path d="M114 ${yTop}V${yBase}H686V${yTop}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
		${bars}
		<path d="${line}" fill="none" stroke="${RED}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
		${dots}
		${tick(104, 108, "30", RED, "end")}
		${tick(104, 194, "10", RED, "end")}
		${tick(104, 274, "−10", RED, "end")}
		${tick(696, 108, "120", BLUE, "start")}
		${tick(696, 194, "60", BLUE, "start")}
		${tick(696, 274, "0", BLUE, "start")}
		${tick(144, 316, "Jan", INK)}
		${tick(282, 316, "Apr", INK)}
		${tick(420, 316, "Jul", INK)}
		${tick(558, 316, "Okt", INK)}
		${tick(654, 316, "Dez", INK)}
		${label(68, 46, "°C", RED_SOFT, RED)}
		${label(732, 46, "mm", BLUE_SOFT, BLUE)}
		${label(400, 46, title, tint, accent)}
		${label(400, 366, summary, PAPER, INK)}`;
}

/** Lesson 7 (klimadiagramm): Shared-axis climate diagrams for Inland, Atlantic & Mediterranean profiles. */
export const climateChartScene: Picture = {
	label:
		"Drei vergleichbare Klimadiagramme (Binnenland, Atlantik, Mittelmeer) mit gemeinsamer °C-Temperaturlinie, mm-Niederschlagsbalken, Achsenwerten und Monaten",
	art: `${deskBg("#e8f2f5", "#b79973")}
	${when(
		"0",
		climateBars(
			[-4, -2, 3, 9, 15, 19, 22, 21, 16, 10, 4, -1],
			[30, 35, 40, 43, 58, 75, 85, 70, 51, 42, 42, 37],
			"Binnenland",
			"−4 bis 22 °C · 608 mm",
			AMBER_SOFT,
			AMBER,
		),
	)}
	${when(
		"1",
		climateBars(
			[5, 5, 7, 9, 12, 15, 18, 17, 15, 12, 8, 6],
			[96, 80, 77, 65, 64, 64, 70, 79, 92, 108, 104, 103],
			"Atlantik",
			"5 bis 18 °C · 1 002 mm",
			BLUE_SOFT,
			BLUE,
		),
	)}
	${when(
		"2",
		climateBars(
			[9, 10, 12, 15, 18, 22, 26, 26, 23, 18, 13, 10],
			[81, 72, 60, 50, 39, 20, 8, 13, 51, 90, 103, 88],
			"Mittelmeer",
			"9 bis 26 °C · 675 mm",
			RED_SOFT,
			RED,
		),
	)}`,
};

/** Lesson 8 (klimaraeume): Real Europe map showing North Atlantic Current, maritime, continental, Mediterranean & Scandinavia. */
export const climateZonesScene: Picture = {
	label:
		"Europakarte der Klimaräume mit Nordatlantikstrom, maritimem Westen, kontinentalem Osten, Mittelmeerraum und Skandinavien",
	art: `${mapLayer(EU, "eu-clim", {
		land: "#dcebd0",
		highlight: {
			IRL: "#b8dcf2",
			GBR: "#b8dcf2",
			NOR: "#c5e4f5",
			SWE: "#d0e7c8",
			POL: "#f3dfb2",
			UKR: "#f3dfb2",
			ESP: "#f8cfb8",
			ITA: "#f8cfb8",
			GRC: "#f8cfb8",
		},
	})}
	${when(
		"0",
		`${geoPath([[-18, 48], [-10, 55], [0, 61], [10, 66]], EU, `stroke="${RED}" stroke-width="11" stroke-linecap="round"`)}
		${label(226, 76, "Nordatlantikstrom", RED_SOFT, RED)}`,
	)}
	${when(
		"1",
		`${geoPath([[-18, 48], [-10, 55], [0, 61], [10, 66]], EU, `stroke="${RED}" stroke-width="12" stroke-linecap="round"`)}
		${geoDot(-6.3, 53.3, EU, BLUE, 11)}
		${label(264, 72, "Nordatlantikstrom + Westwind", RED_SOFT, RED)}
		${label(220, 224, "Maritim (mild · 13 °C)", BLUE_SOFT, BLUE)}
		${label(400, 358, "Meer kühlt langsamer ab als Land", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${geoDot(21, 52.2, EU, AMBER, 11)}${geoDot(30.5, 50.4, EU, AMBER, 11)}
		${label(516, 178, "Kontinental (Binnenland)", AMBER_SOFT, AMBER)}
		${label(516, 256, "Kalter Winter · heißer Sommer", PAPER, INK)}
		${label(400, 358, "Binnenland: große Spanne (26 °C)", PAPER, INK)}`,
	)}
	${when(
		"3",
		`${geoDot(-3.7, 40.4, EU, RED, 11)}${geoDot(12.5, 41.9, EU, RED, 11)}
		${label(280, 188, "Mittelmeer: Winterregen", RED_SOFT, RED)}
		${label(564, 286, "Hartlaub: Steineiche", GREEN_SOFT, GREEN)}
		${label(400, 358, "Feste Blätter sparen Wasser", PAPER, INK)}`,
	)}
	${when(
		"4",
		`${geoDot(15, 65, EU, TEAL, 11)}
		${label(436, 98, "Skandinavien & Höhe", TEAL_SOFT, TEAL)}
		${label(436, 180, "Kurze Wachstumszeit", PAPER, INK)}
		${label(400, 358, "Nadelwald → offene Vegetation", PAPER, INK)}`,
	)}`,
};

/** Lesson 9 (hochwasser): Reactive surface runoff & river floodplain vs. asphalt & dike limits. */
export const floodRunoffScene: Picture = {
	label:
		"Vereinfachtes Abflussmodell bei Starkregen: Vergleich von Flussaue mit Pflanzen, offenem Boden, Asphalt und Deichgrenzen",
	art: `${outdoor("#7ea9c4", "#dcebf0", "#95be82", "#689f5c")}
	${at(210, 62, cloud("#93a8b8"))}${at(460, 56, cloud("#889eae"))}
	<g stroke="#2a79b8" stroke-width="5" stroke-linecap="round">
		<path d="M160 92l-10 34M210 96l-10 34M260 92l-10 34M420 88l-10 34M470 92l-10 34M520 88l-10 34"/>
	</g>
	${when(
		"0",
		`<path d="M44 274L480 274L526 320H756V344H44Z" fill="#5e9c50"/>
		<path d="M480 274H756V320H526Z" fill="#4aa3d6" opacity=".68"/>
		${arrow(180, 178, 180, 266, BLUE, 7)}${arrow(290, 178, 290, 266, BLUE, 7)}
		${label(226, 146, "Viel versickert!", GREEN_SOFT, GREEN)}
		${label(602, 224, "Aue gibt Platz", BLUE_SOFT, BLUE)}
		${label(400, 362, "Pflanzen & Aue dämpfen Pegel", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"1",
		`<path d="M44 252L480 274L526 320H756V344H44Z" fill="#9a6b3e"/>
		<path d="M480 274H756V320H526Z" fill="#6b8ba0"/>
		${arrow(180, 224, 456, 260, AMBER, 10)}
		${label(238, 152, "Offener Boden", AMBER_SOFT, AMBER)}
		${label(598, 212, "Trüber Abfluss", AMBER_SOFT, AMBER)}
		${label(400, 362, "Teil versickert · trüber Abfluss", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<path d="M44 242L480 274L526 320H756V344H44Z" fill="#68727d"/>
		<path d="M466 254H756V320H526Z" fill="#2c7ec4"/>
		${arrow(120, 224, 456, 258, RED, 14)}
		${label(226, 132, "Asphalt: versiegelt!", RED_SOFT, RED)}
		${label(584, 214, "Pegel steigt rasch!", RED_SOFT, RED)}
		${label(400, 362, "Asphalt verstärkt Abfluss!", RED_SOFT, RED)}`,
	)}`,
};
