// LB 4.1 & 4.2 — Kräfte, Kraftmesser, Arbeit/Energie, Hebel, Kraftwandler, Werkzeuge & Körper.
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
import { at, type Picture, when } from "./picture";
import { arrow, bench, box, roomBg } from "./props";

const spring = (topY: number, bottomY: number): string => {
	const steps = 8;
	const dy = (bottomY - topY) / steps;
	const pts = Array.from({ length: steps + 1 }, (_, i) => {
		const y = topY + i * dy;
		const x = i === 0 || i === steps ? 0 : i % 2 === 1 ? -18 : 18;
		return `${i === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`;
	}).join(" ");
	return `<path d="${pts}" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linejoin="round"/>`;
};

/** Lesson 28: Force effects — speed up/slow down, change direction, deform, balanced forces; unit Newton (N). */
export const forcesScene: Picture = {
	label:
		"Kraftwirkungen an Ball und Schaumstoff: Tempo ändern, Richtung ändern, verformen und ausgeglichene Kräfte",
	art: `${roomBg("#f9ece0", "#a69282")}${bench(316)}
	${when(
		"0",
		`<circle cx="204" cy="248" r="52" fill="#4f9fd0" stroke="${INK}" stroke-width="6"/>
		<rect x="470" y="218" width="160" height="82" rx="18" fill="#f3c15a" stroke="${INK}" stroke-width="6"/>
		${arrow(64, 248, 144, 248, RED, 10)}${arrow(550, 128, 550, 210, RED, 10)}
		${label(400, 52, "Kräfte · Einheit Newton (N)", AMBER_SOFT, AMBER)}
		${label(400, 358, "Tippe eine Wirkung an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<circle cx="468" cy="250" r="52" fill="#4f9fd0" stroke="${INK}" stroke-width="6"/>
		${arrow(230, 250, 404, 250, RED, 11)}
		${label(400, 52, "1. Tempo ändern (anstoßen / bremsen)", RED_SOFT, RED)}
		${label(400, 358, "Kraft beschleunigt oder bremst", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<circle cx="384" cy="222" r="46" fill="#4f9fd0" stroke="${INK}" stroke-width="6"/>
		${arrow(140, 222, 326, 222, BLUE, 8)}${arrow(384, 322, 384, 272, RED, 10)}
		${arrow(430, 206, 594, 134, GREEN, 10)}
		${label(400, 52, "2. Richtung ändern", BLUE_SOFT, BLUE)}
		${label(400, 358, "Seitliche Kraft lenkt rollenden Ball ab", PAPER, INK)}`,
	)}
	${when(
		"3",
		`<path d="M276 238Q400 282 524 238V308H276Z" fill="#f3c15a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
		${arrow(400, 132, 400, 248, RED, 11)}
		${label(400, 52, "3. Körper verformen", AMBER_SOFT, AMBER)}
		${label(400, 358, "Drücken oder ziehen ändert die Form", PAPER, INK)}`,
	)}
	${when(
		"4",
		`<circle cx="400" cy="248" r="52" fill="#4f9fd0" stroke="${INK}" stroke-width="6"/>
		${arrow(250, 248, 340, 248, BLUE, 9)}${arrow(550, 248, 460, 248, BLUE, 9)}
		${label(400, 52, "Kräfte gleichen sich aus", GREEN_SOFT, GREEN)}
		${label(400, 358, "Bewegung allein beweist keine Einzelkraft!", PAPER, INK)}`,
	)}`,
};

/** Lesson 29: Spring force meter — 1 N -> 2 cm proportional stretch inside measuring range + overload warning. */
export const forceMeterScene: Picture = {
	label:
		"Federkraftmesser mit Modellskala 2 cm pro Newton von 0 N bis 4 N sowie Warnung vor Überlastung",
	art: `${roomBg("#f9ece0", "#a69282")}
	<rect x="76" y="34" width="106" height="320" rx="14" fill="${PAPER}" stroke="#8c5424" stroke-width="6"/>
	<path d="M76 88H102M76 132H102M76 176H102M76 220H102M76 264H102" stroke="${INK}" stroke-width="4"/>
	${when("f0", `${at(129, 0, spring(58, 90))}<path d="M129 90V108" stroke="${INK}" stroke-width="5"/><polygon points="100,90 118,82 118,98" fill="${RED}"/>${label(504, 126, "0 N · 0 cm (Nullpunkt)", BLUE_SOFT, BLUE)}${label(504, 214, "Vor dem Messen prüfen!", PAPER, INK)}`)}
	${when("f1", `${at(129, 0, spring(58, 134))}<rect x="104" y="138" width="50" height="38" rx="6" fill="#5c7288" stroke="${INK}" stroke-width="4"/><polygon points="100,134 118,126 118,142" fill="${RED}"/>${label(504, 126, "1 N → 2 cm Dehnung", GREEN_SOFT, GREEN)}${label(504, 214, "Modellfeder: 2 cm je 1 N", PAPER, INK)}`)}
	${when("f2", `${at(129, 0, spring(58, 178))}<rect x="100" y="182" width="58" height="44" rx="6" fill="#5c7288" stroke="${INK}" stroke-width="4"/><polygon points="100,178 118,170 118,186" fill="${RED}"/>${label(504, 126, "2 N → 4 cm Dehnung", GREEN_SOFT, GREEN)}${label(504, 214, "Doppelte Kraft, 4 cm", PAPER, INK)}`)}
	${when("f3", `${at(129, 0, spring(58, 222))}<rect x="96" y="226" width="66" height="48" rx="6" fill="#5c7288" stroke="${INK}" stroke-width="4"/><polygon points="100,222 118,214 118,230" fill="${RED}"/>${label(504, 126, "3 N → 6 cm Dehnung", AMBER_SOFT, AMBER)}${label(504, 214, "Dreifache Kraft → 6 cm!", PAPER, INK)}`)}
	${when("f4", `${at(129, 0, spring(58, 266))}<rect x="92" y="270" width="74" height="54" rx="6" fill="#5c7288" stroke="${INK}" stroke-width="4"/><polygon points="100,266 118,258 118,274" fill="${RED}"/>${label(504, 126, "4 N → 8 cm (Grenze)", RED_SOFT, RED)}${label(504, 214, "Nicht überlasten!", RED_SOFT, RED)}`)}
	${label(504, 304, "Andere Feder = andere Skala", PAPER, INK)}`,
};

/** Lesson 30: Mechanical work W = F * s in Joules (J = Nm); stationary holding = 0 J mechanical work on object. */
export const workScene: Picture = {
	label:
		"Mechanische Hubarbeit: Last mit 10 N, 20 N oder 30 N entlang 0 m bis 3 m Weg heben",
	art: `${roomBg("#f6edd6", "#9d8d72")}${bench(326)}
	<path d="M68 82V326" stroke="${INK}" stroke-width="6"/>
	<path d="M54 326H84M54 252H84M54 178H84M54 104H84" stroke="${INK}" stroke-width="5"/>
	${when("s0", `<rect x="118" y="264" width="96" height="62" rx="8" fill="#a66832" stroke="${INK}" stroke-width="5"/>${label(524, 128, "Weg s = 0 m (Halten)", AMBER_SOFT, AMBER)}${label(524, 218, "Arbeit W = 0 J!", RED_SOFT, RED)}${label(524, 304, "Ohne Weg: 0 J Arbeit", PAPER, INK)}`)}
	${when("f0+s0", label(166, 224, "10 N", PAPER, INK))}
	${when("f1+s0", label(166, 224, "20 N", PAPER, INK))}
	${when("f2+s0", label(166, 224, "30 N", PAPER, INK))}
	${when("s1", `<rect x="118" y="200" width="96" height="62" rx="8" fill="#a66832" stroke="${INK}" stroke-width="5"/>${arrow(166, 320, 166, 266, BLUE, 9)}`)}
	${when("s2", `<rect x="118" y="136" width="96" height="62" rx="8" fill="#a66832" stroke="${INK}" stroke-width="5"/>${arrow(166, 320, 166, 202, BLUE, 9)}`)}
	${when("s3", `<rect x="118" y="72" width="96" height="62" rx="8" fill="#a66832" stroke="${INK}" stroke-width="5"/>${arrow(166, 320, 166, 138, BLUE, 9)}`)}
	${when("f0+s1", `${label(524, 128, "10 N · 1 m = 10 J", GREEN_SOFT, GREEN)}${label(524, 218, "1 J = 1 Nm", BLUE_SOFT, BLUE)}`)}
	${when("f0+s2", `${label(524, 128, "10 N · 2 m = 20 J", GREEN_SOFT, GREEN)}${label(524, 218, "Doppelter Weg → 20 J", BLUE_SOFT, BLUE)}`)}
	${when("f0+s3", `${label(524, 128, "10 N · 3 m = 30 J", GREEN_SOFT, GREEN)}${label(524, 218, "Dreifacher Weg → 30 J", BLUE_SOFT, BLUE)}`)}
	${when("f1+s1", `${label(524, 128, "20 N · 1 m = 20 J", GREEN_SOFT, GREEN)}${label(524, 218, "Kraft · Weg = Arbeit", BLUE_SOFT, BLUE)}`)}
	${when("f1+s2", `${label(524, 128, "20 N · 2 m = 40 J", GREEN_SOFT, GREEN)}${label(524, 218, "40 Nm = 40 J", BLUE_SOFT, BLUE)}`)}
	${when("f1+s3", `${label(524, 128, "20 N · 3 m = 60 J", AMBER_SOFT, AMBER)}${label(524, 218, "Einheit ist Joule (J)!", BLUE_SOFT, BLUE)}`)}
	${when("f2+s1", `${label(524, 128, "30 N · 1 m = 30 J", GREEN_SOFT, GREEN)}${label(524, 218, "30 N entlang 1 m", BLUE_SOFT, BLUE)}`)}
	${when("f2+s2", `${label(524, 128, "30 N · 2 m = 60 J", AMBER_SOFT, AMBER)}${label(524, 218, "Gleich wie 20 N · 3 m!", BLUE_SOFT, BLUE)}`)}
	${when("f2+s3", `${label(524, 128, "30 N · 3 m = 90 J", RED_SOFT, RED)}${label(524, 218, "W = F · s = 90 J", BLUE_SOFT, BLUE)}`)}
	${when("s1 s2 s3", label(524, 304, "W = Kraft · Weg (in J)", PAPER, INK))}`,
};

/** Lesson 31: Two-sided & one-sided lever — 6 N load at 20 cm vs. force arm 20 / 40 / 60 cm. */
export const leverScene: Picture = {
	label:
		"Hebelmodell mit Drehpunkt, 6 N Last am 20-cm-Lastarm und einstellbarem Kraftarm von 20 cm bis 60 cm",
	art: `${roomBg("#f6edd6", "#9d8d72")}${bench(326)}
	${when(
		"!one",
		`<polygon points="244,326 274,262 304,326" fill="#687686" stroke="${INK}" stroke-width="5"/>
		<rect x="114" y="246" width="560" height="20" rx="8" fill="#b37328" stroke="${INK}" stroke-width="5"/>
		<rect x="148" y="182" width="64" height="64" rx="8" fill="${RED}" stroke="${INK}" stroke-width="5"/>
		${label(180, 140, "6 N · 20 cm", RED_SOFT, RED)}`,
	)}
	${when("a0", `${arrow(374, 152, 374, 240, BLUE, 10)}${label(560, 114, "Kraftarm 20 cm → 6 N", BLUE_SOFT, BLUE)}${label(400, 360, "Gleich lang = gleiche Kraft (6 N)", PAPER, INK)}`)}
	${when("a1", `${arrow(480, 152, 480, 240, BLUE, 10)}${label(560, 114, "Kraftarm 40 cm → 3 N", GREEN_SOFT, GREEN)}${label(400, 360, "Doppelt so lang → halbe Kraft (3 N)", PAPER, INK)}`)}
	${when("a2", `${arrow(610, 152, 610, 240, BLUE, 10)}${label(560, 114, "Kraftarm 60 cm → 2 N", GREEN_SOFT, GREEN)}${label(400, 360, "3× so lang → 1/3 Kraft, aber langer Weg!", PAPER, INK)}`)}
	${when(
		"one",
		`<circle cx="136" cy="292" r="34" fill="#5c6876" stroke="${INK}" stroke-width="6"/>
		<path d="M136 292L632 214" stroke="#b37328" stroke-width="18" stroke-linecap="round"/>
		<rect x="242" y="196" width="110" height="66" rx="10" fill="${RED}" stroke="${INK}" stroke-width="5"/>
		${arrow(606, 214, 606, 126, GREEN, 10)}
		${label(400, 52, "Einseitiger Hebel (z. B. Schubkarre)", GREEN_SOFT, GREEN)}
		${label(400, 360, "Kraft & Last auf einer Seite", PAPER, INK)}`,
	)}`,
};

/** Lesson 32: Golden rule of mechanics — direct lift vs. ramp 2 m / 3 m vs. fixed pulley + friction. */
export const machinesScene: Picture = {
	label:
		"Goldene Regel der Mechanik: direktes Heben, schiefe Ebene (Rampe) und feste Rolle im Vergleich",
	art: `${roomBg("#f6edd6", "#9d8d72")}${bench(326)}
	${when(
		"0",
		`<rect x="520" y="216" width="180" height="110" fill="#8b96a0" stroke="${INK}" stroke-width="5"/>
		<rect x="260" y="256" width="76" height="68" rx="8" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
		${arrow(298, 250, 298, 146, RED, 10)}
		${label(400, 52, "Direkt heben: 60 N · 1 m = 60 J", RED_SOFT, RED)}
		${label(400, 360, "Kurzer Weg, aber volle 60 N Kraft", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<polygon points="240,326 560,326 560,216" fill="#d9c39e" stroke="#7d5c2b" stroke-width="5" stroke-linejoin="round"/>
		<rect x="560" y="216" width="140" height="110" fill="#8b96a0" stroke="${INK}" stroke-width="5"/>
		<g transform="translate(390 250) rotate(-19)"><rect x="-34" y="-34" width="68" height="44" rx="6" fill="${BLUE}" stroke="${INK}" stroke-width="5"/></g>
		${arrow(426, 232, 520, 198, GREEN, 9)}
		${label(400, 52, "Rampe 2 m: 30 N · 2 m = 60 J", GREEN_SOFT, GREEN)}
		${label(400, 360, "Halbe Kraft, dafür doppelter Weg!", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<polygon points="100,326 560,326 560,216" fill="#d9c39e" stroke="#7d5c2b" stroke-width="5" stroke-linejoin="round"/>
		<rect x="560" y="216" width="140" height="110" fill="#8b96a0" stroke="${INK}" stroke-width="5"/>
		<g transform="translate(320 256) rotate(-13)"><rect x="-34" y="-34" width="68" height="44" rx="6" fill="${BLUE}" stroke="${INK}" stroke-width="5"/></g>
		${arrow(364, 240, 480, 212, GREEN, 9)}
		${label(400, 52, "Rampe 3 m: 20 N · 3 m = 60 J", GREEN_SOFT, GREEN)}
		${label(400, 360, "Weniger Kraft = längerer Weg", PAPER, INK)}`,
	)}
	${when(
		"3",
		`<circle cx="380" cy="136" r="36" fill="#e6b85c" stroke="${INK}" stroke-width="6"/>
		<path d="M344 136V260M416 136V260" stroke="${INK}" stroke-width="7"/>
		<rect x="312" y="254" width="64" height="58" rx="8" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
		${arrow(416, 178, 416, 286, AMBER, 10)}
		${label(400, 52, "Feste Rolle: ändert nur Zugrichtung!", AMBER_SOFT, AMBER)}
		${label(400, 360, "Kraft bleibt 60 N · spart keine Energie", PAPER, INK)}`,
	)}`,
};

/** Lesson 33: Ergonomic tool selection & body protection. */
export const ergonomicsScene: Picture = {
	label:
		"Körperschonendes Arbeiten mit passender Sackkarre im Vergleich zu falscher Hebehaltung und defektem Werkzeug",
	art: `${roomBg("#f6edd6", "#9d8d72")}${bench(326)}
	${when(
		"0",
		`${box(56, 114, 212, 172, RED_SOFT, 16, `stroke="${RED}" stroke-width="5"`)}
		${box(294, 114, 212, 172, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
		${box(532, 114, 212, 172, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${label(162, 174, "Weit weg", PAPER, RED)}${label(162, 236, "schwer", PAPER, INK)}
		${label(400, 174, "Sackkarre", PAPER, GREEN)}${label(400, 236, "schont", PAPER, INK)}
		${label(638, 174, "Zustand", PAPER, AMBER)}${label(638, 236, "prüfen", PAPER, INK)}
		${label(400, 52, "Passend · sicher · körperschonend", TEAL_SOFT, TEAL)}
		${label(400, 360, "Tippe einen Fall an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<rect x="130" y="230" width="96" height="84" rx="8" fill="#b87638" stroke="${INK}" stroke-width="5"/>
		<path d="M226 254H354" stroke="${RED}" stroke-width="10" stroke-dasharray="12 8"/>
		<circle cx="384" cy="176" r="24" fill="#d9a47c" stroke="${INK}" stroke-width="4"/>
		<path d="M368 202C344 234 348 274 374 316" fill="none" stroke="${RED}" stroke-width="14" stroke-linecap="round"/>
		${label(580, 140, "Last weit vom Körper", RED_SOFT, RED)}
		${label(580, 224, "Langer Lastarm belastet Rücken!", PAPER, INK)}
		${label(400, 360, "Lieber nah am Körper oder Hilfsmittel", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${at(254, 246, `<path d="M-46-96L-28 56H74" fill="none" stroke="#2c3e50" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><rect x="-14" y="-34" width="76" height="82" rx="8" fill="#d48c46" stroke="${INK}" stroke-width="5"/><circle cx="-36" cy="58" r="26" fill="#4b5a6e" stroke="${INK}" stroke-width="5"/>`)}
		${label(566, 136, "Sackkarre nach Einweisung", GREEN_SOFT, GREEN)}
		${label(566, 224, "Günstiger Hebel & Rad rollt", PAPER, INK)}
		${label(400, 360, "Spart Kraft und schont Wirbelsäule", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"3",
		`<path d="M126 238H348" stroke="#a66832" stroke-width="20" stroke-linecap="round"/>
		<path d="M236 218L262 256L242 262" fill="none" stroke="${RED}" stroke-width="7"/>
		${label(566, 136, "Riss oder zu langer Griff", RED_SOFT, RED)}
		${label(566, 224, "Bruch- & Platzgefahr!", AMBER_SOFT, AMBER)}
		${label(400, 360, "Werkzeug erst prüfen · passend wählen", PAPER, INK)}`,
	)}`,
};
