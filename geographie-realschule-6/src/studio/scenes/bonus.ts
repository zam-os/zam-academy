// Companion bonus diagrams (800×400, label size >= 42 so text stays >= 14 px
// even inside .task-diagram on a 320 px phone screen!).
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
} from "./ink";
import type { Picture } from "./picture";
import { box } from "./props";

/** Bonus diagram for klimadiagramm: Jan–Mar inland table + annual min/max comparison. */
export const bonusClimateDiagram: Picture = {
	label:
		"Klimatabelle mit Temperaturwerten für Atlantik (5 °C bis 18 °C) und Mittelmeer (9 °C bis 26 °C) zum Berechnen der Temperaturspanne",
	art: `<rect width="800" height="400" fill="#eef5f8"/>
	${box(36, 24, 728, 352, PAPER, 18, `stroke="${BLUE}" stroke-width="5"`)}
	${label(400, 76, "Kältester & wärmster Monat", BLUE_SOFT, BLUE, 42)}
	${box(68, 132, 664, 96, BLUE_SOFT, 14, `stroke="${BLUE}" stroke-width="4"`)}
	${label(400, 180, "Atlantik: Jan 5 °C · Jul 18 °C", PAPER, BLUE, 42)}
	${box(68, 250, 664, 96, RED_SOFT, 14, `stroke="${RED}" stroke-width="4"`)}
	${label(400, 298, "Mittelmeer: Jan 9 °C · Jul 26 °C", PAPER, RED, 42)}`,
};

/** Bonus diagram for verkehr-zaehlen: Morning vs. afternoon 15-min count bars from 0. */
export const bonusTrafficDiagram: Picture = {
	label:
		"Balkenvergleich von zwei 15-Minuten-Zählungen ab null: Morgens 18 Autos, 12 Räder, 2 Busse; Nachmittags 15 Autos, 8 Räder, 3 Busse",
	art: `<rect width="800" height="400" fill="#f0f4f8"/>
	${box(36, 24, 728, 352, PAPER, 18, `stroke="${INK}" stroke-width="5"`)}
	${label(400, 76, "15 Min. Gehweg (Skala ab 0)", BLUE_SOFT, BLUE, 42)}
	<rect x="86" y="136" width="320" height="52" rx="8" fill="${RED}"/>
	<rect x="86" y="206" width="213" height="52" rx="8" fill="${GREEN}"/>
	<rect x="86" y="276" width="36" height="52" rx="6" fill="${BLUE}"/>
	${label(570, 162, "18 Autos", RED_SOFT, RED, 42)}
	${label(510, 232, "12 Räder", GREEN_SOFT, GREEN, 42)}
	${label(340, 302, "2 Busse", BLUE_SOFT, BLUE, 42)}`,
};

/** Bonus diagram for energie-vor-ort: 60 W vs. 10 W lamp over 5 hours (proportional bars). */
export const bonusLampDiagram: Picture = {
	label:
		"Maßstäblicher Balkenvergleich des Stromverbrauchs in 5 Stunden: 60-W-Lampe (0,30 kWh) gegen 10-W-Lampe (0,05 kWh)",
	art: `<rect width="800" height="400" fill="#f5f3ec"/>
	${box(36, 24, 728, 352, PAPER, 18, `stroke="${AMBER}" stroke-width="5"`)}
	${label(400, 76, "5 Stunden Licht (maßstäblich)", AMBER_SOFT, AMBER, 42)}
	<rect x="76" y="140" width="600" height="56" rx="8" fill="#f0a824"/>
	<rect x="76" y="246" width="100" height="56" rx="8" fill="${GREEN}"/>
	${label(376, 168, "60 W · 5 h = 0,30 kWh", PAPER, INK, 42)}
	${label(476, 274, "10 W · 5 h = 0,05 kWh", GREEN_SOFT, GREEN, 42)}`,
};
