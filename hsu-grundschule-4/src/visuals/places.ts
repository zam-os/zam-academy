import { at, diagram, drawing, gallery, pine, portrait, repeat, sun, text } from "./art";
import map from "./bavaria.json";
import { bicycleTimeline } from "./bicycles";

const castle = `<path fill="#f3c683" d="M12 85V20h21v25h54V20h21v65Z"/>
	<path fill="#be5854" d="M6 22L22 4l16 18Zm76 0 16-18 16 18Z"/>
	<path fill="#865844" d="M47 85V66q13-19 26 0v19Z"/><path d="M22 33v11m76-11v11" stroke-width="5"/>`;
const letter = `<path d="M22 12h76v72H22Z" fill="#ffefc8"/>
	<path d="M32 27h42M32 40h56M32 53h42M32 66h27"/><circle cx="82" cy="68" r="13" fill="#c84333"/>`;
const landscape = `<path d="M4 13h112v70H4z" fill="#c1e6f4"/>${at(96, 32, sun, 0.51)}
	<path d="M4 66L35 25l49 58H4Z" fill="#597d78"/><path d="M25 83Q70 30 116 71v12Z" fill="#84b373"/>
	${at(40, 23, castle, 0.45)}`;
const wheel = `<circle r="19" fill="white" stroke-width="4"/><circle r="3" fill="#ea8353"/>`;
const bike = `${at(27, 65, wheel)}${at(93, 65, wheel)}<path d="M27 65l23-30 11 30H27m34 0 20-30H50m-4-10h-6 13m-7 0 4 10m43 30L77 22h12" stroke="#15686e" stroke-width="4"/>
	<path d="M56 59l9 13h6" stroke-width="3"/>`;
const train = `<path d="M22 64V24q0-15 18-15h40q18 0 18 15v40q0 12-11 12H33Q22 76 22 64Z" fill="#df6445"/>
	<path d="M31 22h58v25H31zM60 22v25" fill="#c7e9ef"/><circle cx="37" cy="62" r="5" fill="#fff3ac"/><circle cx="83" cy="62" r="5" fill="#fff3ac"/>
	<path d="M39 76L26 90m55-14 13 14M34 83h52" stroke-width="4"/>`;
const directions = ["N", "NO", "O", "SO", "S", "SW", "W", "NW"];
const names = ["Norden", "Nordosten", "Osten", "Südosten", "Süden", "Südwesten", "Westen", "Nordwesten"];

// Simplified Natural Earth outline and Academy geography sketches, see README.
function bavaria(district: number, river: number) {
	const region = map.districts[district];
	const label = region?.name ?? ["Donau", "Main"][river];
	const detail = region?.seat ?? ["Schwarzes Meer", "Rhein → Nordsee"][river];
	return drawing(
		`<g transform="translate(9 1) scale(.355)">
		<clipPath id="bavaria-shape"><path d="${map.outline}"/></clipPath>
		<path d="${map.outline}" stroke-width="8" fill="#e2e8c1"/>
		<g clip-path="url(#bavaria-shape)">
			${region ? map.districts.map((d, n) => `<polygon points="${d.polygon}" fill="${n === district ? "#ffc456" : "#acd6ba"}" stroke-width="4"/>`).join("") : ""}
			${map.rivers.map((d, n) => `<path d="${d}" stroke="${n === river ? "#085cba" : "#508caa"}" stroke-width="${n === river ? 10 : 3}"/>`).join("")}
		</g>
		${region ? `<g transform="translate(${region.point})"><circle r="12" fill="#8d3035" stroke="white" stroke-width="4"/></g>` : ""}
	</g>
	${text(264, 52, label, 19)}${text(264, 81, region ? "Regierungssitz" : "Flussweg zum Meer", 14)}
	${text(264, 107, detail, 18, "#105d78")}${text(264, 149, "Bayern · vereinfacht", 12)}`,
		region
			? `${region.name} in Bayern. Ein Punkt markiert ${region.seat}.`
			: `Verlauf von ${label} in Bayern.`,
	);
}

export const places = {
	centuries: diagram(
		[
			["1801", "Das erste Jahr nach 1800 gehört schon zum 19. Jahrhundert."],
			["1900", "Das Jahr 1900 ist das hundertste und letzte Jahr des 19. Jahrhunderts."],
			["1901", "Genau ein Jahr später beginnt das 20. Jahrhundert."],
		],
		(i) =>
			drawing(
				`<path d="M15 88h330" stroke-width="4"/>
		<path d="M48 88H268" stroke="#2b7c78" stroke-width="15"/>
		${text(158, 55, "19. Jahrhundert", 20)}
		${[48, 268, 306]
			.map(
				(
					x,
					n,
				) => `<path d="M${x} 71v34"/><circle cx="${x}" cy="88" r="${i === n ? 10 : 5}" fill="${i === n ? "#ffa73b" : "white"}"/>
			${text(x, n === 2 ? 60 : 131, ["1801", "1900", "1901"][n], 18)}`,
			)
			.join("")}`,
				"Ausschnitt einer Zeitleiste mit den Grenzen des 19. Jahrhunderts von 1801 bis einschließlich 1900, nicht maßstäblich.",
			),
	),
	sources: gallery(
		["Sachquelle", "Du kannst eine echte Burgmauer untersuchen. Aus welchem Stein besteht sie?", castle],
		[
			"Bildquelle",
			"Ein Bild zeigt dir, wie ein Ort aus einem bestimmten Blickwinkel aussah.",
			landscape,
		],
		["Textquelle", "Ein alter Brief verrät dir, worüber jemand damals geschrieben hat.", letter],
		[
			"Zeitzeuge",
			"Wer dabei war, kann dir von eigenen Erlebnissen erzählen.",
			portrait("#fed59f", "#e1dcce", "#67b698"),
		],
	),
	compare: gallery(
		["Gemälde", "Welche Teile der Landschaft könnte die Malerin verändert haben?", landscape],
		[
			"Gegenprobe",
			"Vergleiche das Bild mit anderen Quellen. Steht die Burg dort auch in alten Plänen?",
			castle,
		],
	),
	bicycles: bicycleTimeline,
	evidence: gallery(
		[
			"Burgbrief",
			"Ein echter Brief belegt, was jemand geschrieben hat. Prüfe, ob andere Quellen dazu passen.",
			letter,
		],
		[
			"Zauberschwert",
			"Ein Film kann ein Schwert leuchten lassen. Das beweist keine Zauberkraft.",
			`<g transform="translate(60 48) rotate(45)">
				<path d="M0-55l9 20v54H-9v-54Z" fill="#bbe0f4"/><path d="M0-34v52" stroke="white" stroke-width="4"/>
				<rect x="-5" y="21" width="10" height="27" fill="#9d6049"/><circle cy="48" r="6" fill="#ffc34e"/>
				<path d="M-21 25v-8h42v8l-21-2Z" fill="#ffc34e"/>
			</g>
			<path d="M44 9l4 10 12 4-12 3-4 12-4-12-11-3 11-4ZM93 53l4 10 11 4-11 3-4 12-4-12-11-3 11-4Z" fill="#ffc34e"/>`,
		],
	),
	memory: gallery(
		[
			"Denkmal",
			"Eine Inschrift verrät oft, an wen oder was ein Ort erinnert.",
			`<path d="M19 86V73h13l9-58 19-9 19 9 9 58h13v13Z" fill="#9ea8ac"/><path fill="#f4d184" d="M43 32h34v25H43Z"/><path d="M32 73h56M50 41h20m-20 8h13"/>`,
		],
		[
			"Stadtfest",
			"Bei einem Jubiläum feiern die Menschen zum Beispiel die Gründung ihrer Stadt.",
			`${castle}<path d="M12 32q48 32 96 0"/>
			${repeat(7, (i) => {
				const x = 18 + i * 14;
				const y = 48 - (x - 60) ** 2 / 144;
				return `<path transform="translate(${x} ${y}) rotate(${(3 - i) * 10})" d="M-6 0H6L0 14Z" fill="${["#3ab8b4", "#ffd352", "#f06b64"][i % 3]}" stroke-width="1.6"/>`;
			})}`,
		],
	),
	compass: diagram(
		directions.map((label, i) => [
			label,
			i % 2
				? `${names[i]} liegt zwischen ${names[i - 1]} und ${names[(i + 1) % 8]}.`
				: `${names[i]} ist eine der vier Haupthimmelsrichtungen.`,
		]),
		(i) =>
			drawing(
				`<circle cx="107" cy="82" r="58" fill="#fffcf0"/>
			${directions
				.map(
					(
						d,
						n,
					) => `<g transform="rotate(${n * 45} 107 82)"><path d="M107 30l8 52H99Z" fill="${n === i ? "#df5832" : n % 2 ? "#dbdac1" : "#70aaa6"}"/>
			<g transform="rotate(${-n * 45} 107 11)">${text(107, 16, d, 14, n === i ? "#b22a11" : "#223946")}</g></g>`,
				)
				.join("")}
			<circle cx="107" cy="82" r="8" fill="#ffd46a"/>
			${text(266, 77, directions[i], 32, "#b22a11")}${text(266, 105, names[i], 18)}`,
				`Windrose. Die orange Spitze zeigt nach ${names[i]}.`,
			),
	),
	scale: diagram(
		[
			["1 cm", "Auf dieser Karte entspricht jeder Zentimeter 250 Metern draußen."],
			["2 cm", "Zwei gleich lange Abschnitte ergeben zusammen 500 Meter."],
			["4 cm", "Vier Abschnitte sind 1 000 Meter. Das ist ein Kilometer."],
		],
		(i) =>
			drawing(
				`${text(180, 28, "Maßstab 1 : 25 000", 18)}
			${repeat(4, (n) => `<rect x="${36 + n * 72}" y="66" width="72" height="22" fill="${n < [1, 2, 4][i] ? "#ffb847" : "white"}"/>${text(72 + n * 72, 58, "1 cm")}`)}
			${text(180, 125, ["250 m", "500 m", "1 km"][i], 24)}`,
				"Vergrößerter Maßstabsbalken mit vier Abschnitten. Jeder Abschnitt steht für 250 Meter.",
			),
	),
	relief: gallery(
		[
			"Tief",
			"In dieser Karte sind die tiefer gelegenen Flächen grün.",
			`<path fill="#88b85e" d="M4 77V49q28-16 56 0t56 0v28Z"/>${at(46, 66, pine, 0.75)}`,
		],
		[
			"Hoch",
			"Je höher der Berg, desto dunkler ist hier der Braunton.",
			`<path fill="#edc26f" d="M6 81L62 11l52 70Z"/><path fill="#ac6940" d="M25 57L62 11l34 46Z"/><path fill="#784c37" d="M43 34l19-23 16 23Z"/>`,
		],
		[
			"Wasser",
			"Ein schmaler blauer Streifen verrät dir den Fluss.",
			`<path d="M12 80Q120 62 57 45T108 12" stroke="#3197c5" stroke-width="14"/>`,
		],
	),
	districts: diagram(
		map.districts.map((d) => [
			d.name,
			`Die Regierung ${d.name === "Oberpfalz" ? "der" : "von"} ${d.name} sitzt in ${d.seat}.`,
		]),
		(i) => bavaria(i, -1),
	),
	rivers: diagram(
		[
			["Donau", "Die Donau fließt durch Regensburg und Passau nach Osten."],
			["Main", "Der Main fließt durch Würzburg und mündet später in den Rhein."],
		],
		(i) => bavaria(-1, i),
	),
	tourism: gallery(
		[
			"Anreise",
			"Viele Menschen passen in einen Zug. So werden weniger Parkplätze im Tal gebraucht.",
			train,
		],
		[
			"Wanderweg",
			"Bleib auf dem markierten Weg. Tiere finden abseits davon Ruhe.",
			at(33, 81, pine) +
				at(65, 67, pine, 0.9) +
				'<path d="M95 9Q56 24 92 44T65 90" stroke="#b9783e" stroke-width="8"/>',
		],
	),
	signs: gallery(
		[
			"Gefahr",
			"Das Dreieck mit rotem Rand warnt dich hier vor einer Gefahrenstelle.",
			`<path d="M60 9L14 86h92Z" stroke="#c72d29" stroke-width="8" fill="white"/>${text(60, 75, "!", 46, "#171717")}`,
		],
		[
			"Radweg",
			"Das runde blaue Schild mit dem weißen Fahrrad kennzeichnet einen Radweg.",
			`<circle cx="60" cy="48" r="43" fill="#1263b5" stroke="white"/><g stroke="white" stroke-width="5" transform="translate(23 14) scale(.62)"><circle cx="27" cy="65" r="19"/><circle cx="93" cy="65" r="19"/><path d="M27 65l23-30 11 30H27m34 0 20-30H50m-4-10h-6 13m-7 0 4 10m43 30L77 22h12"/></g>`,
		],
		[
			"Stopp",
			"Acht Ecken, roter Grund und weiße Schrift. Hier musst du anhalten und Vorfahrt gewähren.",
			`<path d="M42 6h36l24 24v36L78 90H42L18 66V30Z" fill="#c22f29" stroke="white" stroke-width="4"/>${text(60, 57, "STOP", 26, "white")}`,
		],
	),
	blindSpot: diagram(
		[
			[
				"Gefahr rechts",
				"Biegt der Lkw rechts ab, schneiden seine Hinterräder die Kurve. Bleib mit Abstand zurück.",
			],
			[
				"Abstand",
				"Warte mit großem Abstand schräg hinter dem Lkw. Fahre erst weiter, wenn der Weg frei ist.",
			],
		],
		(i) =>
			drawing(
				`<rect width="360" height="164" fill="#e1e4dc" stroke="none"/>
			<path d="M86 0v164m213-164v164" stroke="white" stroke-width="5" stroke-dasharray="12 10"/>
			<path d="M199 24l82 8v101l-82-32Z" fill="#ffb799" stroke="#b5351d" stroke-dasharray="5 5"/>
			<path d="M131 104V13h66v91z" fill="#ffc454"/><path d="M127 41h74v69h-74Z" fill="#739ca8"/><path d="M140 21h48v10h-48Z" fill="#394951"/>
			<path d="M108 60V16l-8 9m8-9 8 9" stroke-width="4"/>
			${at(i ? 233 : 237, i ? 139 : 75, `<circle r="15" fill="${i ? "#fafff0" : "#bb2d22"}"/>${text(0, 7, i ? "✓" : "!", 21, i ? "#207348" : "white")}`)}
			${text(43, 78, "Lkw")}${text(43, 100, "von oben", 13)}`,
				"Der Lkw fährt nach oben. Rechts liegt ein möglicher Gefahrenbereich. Mit Abstand schräg dahinter ist der Warteplatz.",
			),
	),
	mobility: gallery(
		["Fahrrad", "Auf kurzen Strecken bewegst du dich mit eigener Kraft.", bike],
		["Bahn", "In der Bahn teilen sich viele Menschen eine Fahrt.", train],
	),
};
