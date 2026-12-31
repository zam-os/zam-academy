import { at, diagram, drawing, gallery, repeat, text } from "./art";

function gear(teeth: number, radius: number, color: string) {
	return `${repeat(teeth, (n) => `<path d="M-5 ${-radius + 3}v-11H5v11" fill="${color}" transform="rotate(${(360 * n) / teeth})"/>`)}
		<circle r="${radius}" fill="${color}"/>
		<circle r="${radius * 0.59}" fill="#fff9e9"/><circle r="7" fill="#466170"/>`;
}

function bridge(structure: string) {
	return `<path d="M2 85q9-6 19 0t19 0 19 0 19 0 19 0 20 0" stroke="#2281ae" stroke-width="5"/>
		<path d="M0 76V53h18v23m84 0V53h18v23" fill="#a88c6d"/>
		${structure}
		<rect x="4" y="46" width="112" height="9" fill="#d68147"/>`;
}

const jacket = `<path d="M8 57l15-33 23-11 14 9 14-9 23 11 15 33-16 7-10-19v38H34V45L24 64Z" fill="#629db3"/>
	<path d="M46 13l-2 17 16-8 16 8-2-17M60 22v61m-18-20 8-6m20 0 8 6"/>`;

export const technology = {
	lever: diagram(
		[
			["Nah greifen", "Am kurzen Hebel musst du kräftig drücken, um die Nuss zu knacken."],
			[
				"Weit außen",
				"Weiter außen hast du einen längeren Kraftarm. Für dieselbe Nuss brauchst du weniger Kraft.",
			],
		],
		(i) =>
			drawing(
				`<path d="M43 90L311 60M43 90l268 30" stroke-width="16" stroke="#80543b"/>
			<path d="M45 90L311 60M45 90l266 30" stroke-width="10" stroke="#e69860"/>
			<circle cx="43" cy="90" r="13" fill="#6ba6b7"/><circle cx="43" cy="90" r="4" fill="white"/>
			<ellipse cx="176" cy="90" rx="15" ry="12" fill="#bf7844"/><path d="M173 81l5 8-5 10"/>
			<path d="M43 65V31H${i ? 300 : 212}" stroke-dasharray="4 4"/>
			${text(134, 23, "Kraftarm", 16)}
			${at(i ? 300 : 212, 0, `<path d="M0 22v30m-9-9 9 9 9-9M0 155v-29m-9 9 9-9 9 9" stroke="#b73321" stroke-width="5"/>`)}
			${text(54, 128, "Drehpunkt")}${text(164, 139, "Nuss")}`,
				"Nussknacker mit Drehpunkt links. Die Nuss liegt zwischen Drehpunkt und Hand. Die Pfeile markieren die Griffstelle.",
			),
	),
	gears: diagram(
		[
			[
				"Großes Rad",
				"Das große Rad hat 16 Zähne. Drehst du es nach rechts, dreht sich das kleine nach links.",
			],
			[
				"Kleines Rad",
				"Acht Zähne sind halb so viele. Das kleine Rad dreht sich zweimal pro Runde des großen.",
			],
		],
		(i) =>
			drawing(
				`${at(137, 82, gear(16, 54, "#f2ad52"))}
			${at(225, 82, `<g transform="rotate(22.5)">${gear(8, 26, "#56b2af")}</g>`)}
			<path d="M74 118Q48 62 91 24m-15 0h15v15" stroke="#b94d2b" stroke-width="${i ? 2 : 5}"/>
			<path d="M259 114Q285 80 255 48m0 14V48h14" stroke="#16596a" stroke-width="${i ? 5 : 2}"/>
			${text(28, 85, "1×", 23)}${text(311, 85, "2×", 23)}`,
				"Zwei Zahnräder greifen ineinander. Das große dreht sich einmal im Uhrzeigersinn, das kleine zweimal entgegen dem Uhrzeigersinn.",
			),
	),
	repair: gallery(
		[
			"Viele Stücke",
			"Eine Fabrik kann viele gleiche Jacken in kurzer Zeit nähen.",
			repeat(3, (n) => at(4 + 24 * n, 9 + n * 11, jacket, 0.6)),
		],
		[
			"Reparatur",
			"Ein neuer Reißverschluss kann deine Jacke retten. So sparst du Stoff und Energie.",
			`${jacket}<path d="M60 26v52" stroke="white" stroke-width="5" stroke-dasharray="2 4"/>`,
		],
	),
	bridges: gallery(
		[
			"Balken",
			"Die Fahrbahn liegt wie ein Brett auf den Auflagern.",
			bridge('<path d="M36 55v20m48-20v20" stroke="#896a4a" stroke-width="9"/>'),
		],
		[
			"Bogen",
			"Der Bogen leitet Druck zu den beiden Widerlagern am Ufer.",
			bridge('<path d="M16 73Q60 30 104 73" stroke="#a45737" stroke-width="8"/>'),
		],
		[
			"Fachwerk",
			"Schräge Streben bilden Dreiecke und halten die Brücke in Form.",
			bridge(
				'<path d="M7 46L25 17h70l18 29H7l18-29 17 29 18-29 18 29 17-29" stroke="#256584" stroke-width="4"/>',
			),
		],
		[
			"Hängebrücke",
			"Die Fahrbahn hängt an Seilen. Hohe Pfeiler tragen die Tragseile.",
			bridge(
				'<path d="M25 75V9m70 66V9" stroke-width="6"/><path d="M5 46L25 10q35 49 70 0l20 36M39 26v20m21-11v11m21-20v20" stroke="#b74529" stroke-width="3"/>',
			),
		],
	),
	profiles: gallery(
		[
			"Flaches Blatt",
			"Unter einer Last biegt sich das Blatt leicht durch.",
			'<path d="M9 49Q60 84 111 49l-6-21Q60 55 15 28Z" fill="#b9dbe5"/><path d="M9 49Q60 84 111 49" stroke-width="5"/>',
		],
		[
			"Gefaltet",
			"Beim Falten entstehen hohe Kanten. Sie machen die Papierbrücke steifer.",
			repeat(3, (n) =>
				at(
					n * 34,
					0,
					'<path d="M7 67l17-28 17 28-5-22-12-27-12 27Z" fill="#83baca"/><path d="M24 39V18"/><path d="M7 67l17-28 17 28" stroke-width="4"/>',
				),
			),
		],
	),
	balance: diagram(
		[
			["Gleicher Abstand", "Bei gleichem Abstand vom Drehpunkt sinkt die schwerere Seite."],
			[
				"Doppelter Abstand",
				"Zwei Steine ganz außen halten vier Steine auf halbem Weg im Gleichgewicht.",
			],
		],
		(i) =>
			drawing(
				`<path d="M180 98l-24 46h48Z" fill="#87c2aa"/>
			<g transform="rotate(${i ? 0 : -9} 180 98)">
				<rect x="28" y="89" width="304" height="13" rx="4" fill="#e1a15e"/>
				${repeat(9, (n) => `<path d="M${44 + n * 34} 90v6"/>`)}
				${repeat(4, (n) => `<rect x="${91 + (n % 2) * 22}" y="${67 - 22 * Math.floor(n / 2)}" width="20" height="21" rx="3" fill="#4697b9"/>`)}
				${repeat(2, (n) => `<rect x="${(i ? 295 : 227) + n * 22}" y="67" width="20" height="21" rx="3" fill="#fe9863"/>`)}
				${text(112, 35, "4 Steine")}${text(i ? 311 : 248, 55, "2 Steine")}
			</g><circle cx="180" cy="98" r="8" fill="#fff9de"/>`,
				i
					? "Waagrechte Wippe mit vier Steinen auf Feld zwei und zwei Steinen auf Feld vier."
					: "Die Wippe neigt sich zu den vier Steinen links. Beide Stapel sind zwei Felder vom Drehpunkt entfernt.",
			),
	),
};
