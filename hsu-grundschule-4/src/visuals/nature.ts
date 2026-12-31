import { at, call, diagram, drawing, drop, flame, gallery, pine, repeat, sun, text } from "./art";

const leaf = `<path d="M23 70Q9 20 97 14 92 92 23 70Z" fill="#84c175"/>
	<path d="M13 83L81 28M35 64l4-22m-4 22 20 1m0-16 2-17m-2 17 20-1"/>`;
const caterpillar = `${repeat(5, (i) =>
	at(22 + i * 18, 53 - 8 * Math.sin(i), `<circle r="13" fill="#a4cf4e"/><path d="M0 13v5h4"/>`),
)}<path d="M86 47l-6-10m17 9 2-12M90 55v1m8-1v1" stroke-width="3"/>`;
const frog = `<path d="M34 59Q2 41 13 73l11 6-14 3h98l-14-6 10-7q13-28-21-9" fill="#579553"/>
	<ellipse cx="59" cy="58" rx="33" ry="25" fill="#d5dd80"/><path d="M38 61l-7 21m47-21 7 21"/>
	<path d="M26 40q1-25 16-21 15 3 35 0 15-3 15 21c0 24-66 24-66 0Z" fill="#93b954"/>
	${[40, 78].map((x) => at(x, 24, '<circle r="11" fill="#fff5c3"/><ellipse rx="6" ry="3" fill="#253b33"/>')).join("")}
	<path d="M40 43q18 11 38 0"/>`;
const tadpole = `<path d="M45 51Q77 17 109 34 85 31 65 61L46 65Z" fill="#89ad8a"/>
	<ellipse cx="39" cy="56" rx="25" ry="16" fill="#496d5c"/><circle cx="23" cy="52" r="4" fill="white"/>`;
const bug = `<circle cx="60" cy="25" r="14" fill="#243540"/><ellipse cx="60" cy="52" rx="31" ry="34" fill="#eb5240"/>
	<path d="M60 18v68M52 15l-7-8m23 8 7-8M30 43l-9-5m69 5 9-5M31 65l-8 7m65-7 8 7"/>
	${[
		[60, 29],
		[42, 40],
		[78, 40],
		[41, 59],
		[79, 59],
		[51, 72],
		[69, 72],
	]
		.map(([x, y]) => at(x, y, '<circle r="4" fill="#233b44"/>'))
		.join("")}`;
function canine(dog: boolean) {
	return `<path fill="${dog ? "#ce884b" : "#94a4a8"}" d="${dog ? "M27 29Q5 69 14 72l18-7M93 29q22 40 13 43L88 65M27 32" : "M27 32L20 7 46 21M93 32l7-25-26 14M27 32"}Q60 5 93 32l8 25-41 31-41-31Z"/>
		<path d="M20 57Q45 41 60 64 75 41 100 57L60 88Z" fill="#fff2d6"/>
		<path d="M40 44l4 2m36-2-4 2" stroke-width="5"/><path d="M52 66h16l-8 9Z" fill="#283749"/>`;
}
const corn = (loose: boolean) => `<path d="M60 90V14" stroke="#99733a" stroke-width="4"/>
	${repeat(4, (i) =>
		[-1, 1]
			.map(
				(side) => `<g transform="translate(60 ${i * 14 + 14}) scale(${side} 1)">
	<path d="M0 12L${loose ? i * 6 + 13 : 7} 0"/><ellipse cx="${loose ? i * 6 + 14 : 7}" cy="3" rx="5" ry="10" transform="rotate(${loose ? -12 : -34} ${loose ? i * 6 + 14 : 7} 3)" fill="#ffcc57"/></g>`,
			)
			.join(""),
	)}`;
const apple = `<path d="M59 27C-12-5 25 100 60 82 96 99 129 1 59 27Z" fill="#e95740"/>
	<path d="M60 30L55 7M59 22Q77 1 89 9 84 25 59 22" fill="#73ad63"/><path d="M34 39q-5 8-1 16" stroke="white" stroke-width="4"/>`;
const wood = `<g fill="#c28953"><path d="M10 55l72-27q25-2 18 21L27 77Z"/><ellipse cx="22" cy="66" rx="12" ry="13" fill="#f7d298"/><path d="M40 54l42-16M23 65h-2"/></g>`;
const cloud = `<path fill="#fff" d="M20 63a16 16 0 0 1 0-32 19 19 0 0 1 28-11c11-24 44-15 44 12 30-7 29 31 8 31Z"/>`;
const bulb = (
	on: boolean,
) => `<path d="M49 67C49 56 34 53 34 32a26 26 0 1 1 52 0C86 53 71 56 71 67Z" fill="${on ? "#ffd346" : "#d7e2e4"}"/>
	<path d="M49 67h22v15H49zM55 82v5h10v-5" fill="#718f99"/>
	<path d="M49 74h22M56 67l-5-31 9 5 9-5-5 31"/>
	${on ? '<path stroke="#d4780d" stroke-width="4" d="M24 13l-9-6m6 29H8m16 20-10 6M96 13l9-6m-6 29h13M96 56l10 6"/>' : ""}`;

export const nature = {
	forest: diagram(
		[
			["Wurzeln", "Im Boden halten die Wurzeln den Baum fest und nehmen Wasser auf."],
			["Moos", "Dicht am Boden saugt sich das Moos wie ein Schwamm mit Regenwasser voll."],
			["Kräuter", "Zwischen Farnen und Gräsern streift Lottas Bauch die Blätter."],
			["Sträucher", "Hier wachsen zum Beispiel Haselnüsse und Holunderbeeren."],
			["Bäume", "Ganz oben fangen die Baumkronen besonders viel Licht ein."],
		],
		(i) =>
			drawing(
				`<path d="M0 0H360V164H0Z" fill="#d5f0f3" stroke="none"/>${at(314, 32, sun)}
		<path d="M0 72Q110 11 225 66T360 65V164H0Z" fill="#aed4a0" stroke="none"/>
		${[7, 43, 122, 166, 208, 334].map((x) => at(x, 128, pine, (x % 3) * 0.32 + 1)).join("")}
		<path d="M0 132h360v32H0Z" fill="#b5754b"/>
		<path d="M65 131l9-86h18l6 86-17 11-27 4 20-9-37 16 25-15ZM81 134l8 10 29 9-22-13 12 1-15-9" fill="#875637"/>
		<path d="M81 75L47 45m36 13 25-28" stroke="#70412f" stroke-width="6"/>
		<path d="M42 50C4 27 47-8 66 13 72-1 114 0 115 18 164 30 134 72 102 53 94 75 55 74 42 50Z" fill="#418f61"/>
		<path d="M16 126q-11-34 7-37 10-29 33-1 18 2 5 38Z" fill="#6fb050"/>
		${repeat(6, (n) => at(109 + n * 11, 127, '<path d="M0 0l-7-22 8 11 7-18-3 27" fill="#93c64c"/>', 0.8))}
		<path d="M0 130q20-6 40 0t40 0 40 0 40 0 48 0" stroke="#42772e" stroke-width="8"/>
		${["Wurzelschicht", "Moosschicht", "Krautschicht", "Strauchschicht", "Baumschicht"]
			.map((name, n) => {
				const [x, y] = [
					[80, 142],
					[110, 130],
					[136, 113],
					[36, 89],
					[82, 40],
				][n];
				const row = 146 - 30 * n;
				return `<path d="M${x} ${y}L208 ${row}h12" stroke="white" stroke-width="4"/>
				<path d="M${x} ${y}L208 ${row}h12" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="5" fill="${i === n ? "#ffbd43" : "white"}"/>
				<rect x="217" y="${row - 12}" width="137" height="25" rx="9" fill="${i === n ? "#ffcd63" : "#fffdf2"}"/>${text(285, row + 5, name)}`;
			})
			.join("")}`,
				"Wald im Querschnitt. Über den Wurzeln liegen Moos, Kräuter, Sträucher und zuletzt die Baumkronen.",
			),
	),
	pond: gallery(
		[
			"Forelle",
			"Der schmale Körper gleitet leicht durch die Strömung.",
			`<path fill="#83b49a" d="M10 48Q40 13 90 43l21-16v42L90 54Q46 83 10 48Z"/>
			<path d="M30 35q15 13 0 26M46 30l14-10 7 12M46 48l19 11-14-1" fill="#e59554"/><circle cx="23" cy="44" r="2"/>${repeat(5, (i) => at(43 + i * 8, 38 + (i % 2) * 6, '<circle r="2" fill="#a43a2e" stroke="none"/>'))}`,
		],
		[
			"Stockente",
			"Die Haut zwischen den Zehen wirkt beim Paddeln wie ein breites Ruder.",
			`<path fill="#ef9b3b" d="M56 9h9l-1 31 34 30q-24-1-36 17-11-15-39-15l34-32z"/><path d="M62 43v43M57 41L37 78M64 40l20 36"/>`,
		],
		[
			"Seerose",
			"Luft in der Pflanze hilft den großen Blättern, auf dem Wasser zu schwimmen.",
			`<ellipse cx="60" cy="61" rx="52" ry="21" fill="#4ca776"/><path d="M60 61l38 14M60 61Q25 56 24 31l24 9 12-24 12 24 24-9Q88 60 60 61" fill="#ffe1ec"/>`,
		],
	),
	food: gallery(
		["1 · Blatt", "Die Pflanze nutzt Sonnenlicht, um Zucker herzustellen.", leaf],
		["2 · Raupe", "Die Raupe frisst Blätter. Sie ist eine Pflanzenfresserin.", caterpillar],
		["3 · Frosch", "Der Frosch kann die Raupe fressen. So gelangt Energie zu ihm.", frog],
		[
			"4 · Zersetzer",
			"Pilze und Bakterien zersetzen tote Pflanzen und Tiere. Die frei werdenden Nährsalze nehmen Pflanzen wieder auf.",
			`<path d="M7 82q42-31 106-3-47 20-106 3Z" fill="#bc8849"/>
			<path d="M34 38L27 76q12 8 24 0l-4-38ZM78 55l-5 25q9 5 18-1l-4-24Z" fill="#fff3cb"/>
			<path d="M9 42Q37-22 72 42q-32 10-63 0ZM60 58q21-44 46 0-23 8-46 0Z" fill="#b85e36"/>
			<path d="M22 35q4-8 12-11m39 29 5-6" stroke="#ffe0a6" stroke-width="4"/>`,
		],
	),
	frog: gallery(
		[
			"1 · Laich",
			"In jedem Ei entwickelt sich ein winziges Tier.",
			`${repeat(3, (y) => repeat(4, (x) => at(20 + x * 25 + (y % 2) * 6, 21 + y * 25, '<circle r="13" fill="#c3e6e9"/><circle r="5" fill="#3c545e"/>')))}`,
		],
		["2 · Kaulquappe", "Der Schwanz treibt sie an. Mit Kiemen atmet sie im Wasser.", tadpole],
		[
			"3 · Beine",
			"Zuerst wachsen die Hinterbeine, dann die Vorderbeine. Der Schwanz wird kürzer.",
			`${tadpole}<path d="M54 61l17 11-16 2 11 4M47 64l12 16-16-2" stroke-width="5"/>`,
		],
		["4 · Jungfrosch", "Jetzt kann der Frosch an Land hüpfen. Er atmet mit Lunge und Haut.", frog],
	),
	beetle: gallery(
		[
			"1 · Eier",
			"Marienkäfer legen ihre Eier oft nahe bei Blattläusen ab.",
			leaf + repeat(4, (i) => at(41 + i * 10, 49 - i * 4, '<ellipse rx="4" ry="8" fill="#ffcf43"/>')),
		],
		[
			"2 · Larve",
			"Die längliche Larve jagt Blattläuse.",
			`<path d="M33 35l8 28m9-34 10 39m8-39 9 35" stroke-width="4"/>${repeat(7, (n) => at(23 + n * 12, 49, `<ellipse rx="9" ry="13" fill="#415260"/>${n % 2 ? '<circle r="4" fill="#ffa535"/>' : ""}`))}`,
		],
		[
			"3 · Puppe",
			"Die Puppe bleibt am Blatt. Im Inneren baut sich das Tier um.",
			leaf +
				'<ellipse cx="56" cy="47" rx="15" ry="22" fill="#e89744"/><path d="M43 40q13 8 26 0M43 52q13 8 26 0"/>',
		],
		["4 · Käfer", "Unter den gemusterten Deckflügeln liegen die Flugflügel.", bug],
	),
	canines: gallery(
		["Wolf", "Wölfe verständigen sich unter anderem mit Ohren, Rute und Lauten.", canine(false)],
		["Hund", "Auch der Hund hat feine Sinne. Lass ihn beim Fressen in Ruhe.", canine(true)],
	),
	egg: diagram(
		[
			["1", "Die erste Ziffer steht für die Haltungsform. Die 1 bedeutet Freilandhaltung."],
			["DE", "Die Buchstaben verraten dir, dass das Ei aus Deutschland kommt."],
			[
				"09",
				"In Deutschland stehen die ersten beiden Ziffern nach dem Land für das Bundesland. 09 bedeutet Bayern.",
			],
		],
		(i) =>
			drawing(
				`<ellipse cx="180" cy="149" rx="115" ry="8" fill="#d5d3b8" stroke="none"/>
			<path d="M49 95C33 2 285-37 311 74 344 167 76 181 49 95Z" fill="#efbb83"/>
			<path d="M77 64Q99 32 162 25" stroke="#ffe0ad" stroke-width="10"/>
			<rect x="${[73, 99, 148][i]}" y="68" width="${[23, 36, 32][i]}" height="34" rx="4" fill="#fff4c0"/>
			${text(84, 93, "1", 25, "#842736")}${text(117, 93, "DE", 24, "#842736")}${text(164, 93, "09", 24, "#842736")}${text(221, 93, "12345", 24, "#842736")}
			<path d="M96 85h4m35 0h8" stroke="#842736"/>`,
				"Beispiel für einen Eierstempel mit dem Code 1-DE-0912345.",
			),
	),
	grain: gallery(
		["Ähre", "Beim Weizen sitzen die Körner dicht an der Mittelachse.", corn(false)],
		["Rispe", "Beim Hafer sitzen die Körner an verzweigten Seitenästen.", corn(true)],
	),
	harvest: gallery(
		["Regional", "Ein Apfel vom Hof im Nachbardorf hat einen kurzen Weg bis zu dir.", apple],
		[
			"Saisonal",
			"Im Herbst kannst du hier frisch geerntete Äpfel kaufen.",
			at(61, 44, sun, 1.3) + at(38, 33, leaf, 0.7),
		],
	),
	conductors: gallery(
		[
			"Metall",
			"Kupfer im Inneren eines Kabels leitet den Strom.",
			`<path d="M10 70Q30 34 80 38" stroke="#216ba4" stroke-width="22"/>
			<path d="M80 37l30-7m-30 7 30 2m-30-2 28 11" stroke="#b65c26" stroke-width="5"/>`,
		],
		[
			"Kunststoff",
			"Die isolierende Hülle schützt dich. Beschädigte Kabel lässt du liegen und sagst Bescheid.",
			`<path d="M11 70Q30 34 89 38" stroke="#216ba4" stroke-width="24"/><ellipse cx="89" cy="38" rx="9" ry="13" fill="#75c5e1"/><ellipse cx="89" cy="38" rx="4" ry="7" fill="#df874c"/>`,
		],
	),
	circuit: diagram(
		[
			["Offen", "Zwischen den Kontakten ist eine Lücke. Die Lampe bleibt dunkel."],
			["Geschlossen", "Der Schalter überbrückt die Lücke. Jetzt fließt Strom durch die Lampe."],
		],
		(i) =>
			drawing(
				`<path d="M118 48H54v82h252V95H248V78M181 48H199V66H239" stroke-width="5"/>
			<path d="M118 48L181 ${i ? 48 : 16}" stroke="#c05733" stroke-width="6"/>
			<circle cx="118" cy="48" r="6" fill="white"/><circle cx="181" cy="48" r="6" fill="white"/>
			<path d="M202 130v-8h8v16h-8" fill="#87949c"/><path d="M124 114h78v32h-78z" fill="#e8a44b"/>
			${text(138, 136, "−", 19)}${text(190, 136, "+", 19)}
			${at(196, 3, bulb(Boolean(i)), 0.86)}
			${text(143, 80, "Schalter")}`,
				"Einfacher Stromkreis mit Batterie, Schalter und Glühlampe.",
			),
	),
	energy: gallery(
		[
			"Sonne",
			"Eine Solaranlage auf dem Dach kann Sonnenlicht in Strom umwandeln.",
			at(60, 48, sun, 1.45),
		],
		["Strom sparen", "Verlässt du als Letztes das Zimmer, schalte das Licht aus.", bulb(false)],
	),
	fire: diagram(
		[
			["Brennstoff", "Holz, Papier oder Kerzenwachs können brennen."],
			["Sauerstoff", "Die Flamme braucht Sauerstoff aus der Luft."],
			["Wärme", "Der Stoff muss heiß genug werden, um sich zu entzünden."],
		],
		(i) =>
			drawing(
				`<path d="M180 18L71 144H289Z" stroke="#bd513a" stroke-width="6"/>${at(132, 53, flame, 0.8)}
		${["Brennstoff", "Sauerstoff", "Zündwärme"].map((label, n) => at([72, 288, 180][n], [143, 143, 20][n], `<rect x="-60" y="-16" width="120" height="32" rx="12" fill="${n === i ? "#ffce5f" : "#fffaf3"}"/>${text(0, 5, label, 16)}`)).join("")}`,
				"Brennstoff, Sauerstoff und Zündwärme bilden die drei Ecken des Verbrennungsdreiecks.",
			),
	),
	extinguish: gallery(
		["Kühlen", "Bei einem Holzfeuer senkt Löschwasser die Temperatur.", at(60, 48, drop)],
		[
			"Ersticken",
			"Unter einem Glas verbraucht eine Kerze Sauerstoff. Die Flamme erlischt.",
			`<path d="M21 84h78L90 11H30Z" fill="#bde3ed"/><path d="M51 83V51h18v32Z" fill="#fff6cc"/><path d="M60 51V40q-12-7 0-16" stroke-dasharray="3 5"/>`,
		],
		[
			"Entfernen",
			"Wo es keinen Brennstoff mehr gibt, kann sich ein Feuer nicht weiter ausbreiten.",
			wood,
		],
	),
	grease: gallery(
		[
			"Nie Wasser",
			"Wasser verdampft im heißen Öl schlagartig und schleudert brennende Tropfen durch die Luft.",
			at(60, 48, drop) +
				'<circle cx="60" cy="48" r="40" stroke="#bb3525" stroke-width="7"/><path d="M32 20l56 56" stroke="#bb3525" stroke-width="7"/>',
		],
		[
			"Hilfe holen",
			"Warne andere und bring dich in Sicherheit. Rufe von einem sicheren Ort die Feuerwehr.",
			call,
		],
	),
	states: gallery(
		[
			"Fest",
			"Eis behält seine Form. Gibst du Wärme dazu, kann es schmelzen.",
			`<path d="M24 27l36-16 36 16v43L60 85 24 70Z" fill="#bce9f5"/><path d="M24 27l36 17 36-17M60 44v41"/><path d="M32 47v14" stroke="white" stroke-width="5"/>`,
		],
		["Flüssig", "Flüssiges Wasser nimmt die Form seines Gefäßes an.", at(60, 48, drop)],
		[
			"Gasförmig",
			"Wasserdampf ist unsichtbar. Die Punkte zeigen im Modell, wie weit die Teilchen auseinanderliegen.",
			repeat(8, (n) =>
				at(
					15 + (n % 4) * 29,
					23 + Math.floor(n / 4) * 43 + (n % 3) * 5,
					'<circle r="4" fill="#58bfd4"/>',
				),
			),
		],
	),
	cycle: diagram(
		[
			["Verdunsten", "Die Sonne erwärmt das Wasser. Unsichtbarer Wasserdampf gelangt in die Luft."],
			["Wolken", "Oben kühlt die feuchte Luft ab. Winzige Tröpfchen bilden eine Wolke."],
			["Regen", "Größere Tropfen fallen als Regen auf die Berge und ins Tal."],
			["Rückweg", "Wasser fließt in Bächen und unter der Erde zurück in den See."],
		],
		(i) =>
			drawing(
				`<rect width="360" height="164" fill="#c9edfa" stroke="none"/>
		${at(40, 34, sun)}${at(136, 6, cloud, 0.86)}
		<path d="M90 150L217 76l16 16 45-59 82 92v39H90Z" fill="#6daa77"/>
		<path d="M253 66l25-33 30 34-21-10-11 8-10-6Z" fill="#fff"/>
		<path d="M0 112q79-10 134 11T263 85" stroke="#348fb7" stroke-width="8"/>
		<path fill="#65c7e9" d="M0 111Q190 100 194 164H0Z" stroke="none"/>
		${at(307, 139, pine, 0.86)}${at(331, 152, pine, 0.72)}
		${repeat(4, (n) => `<path d="M${188 + n * 12} 66l-5 14" stroke="#197fa8" stroke-width="4"/>`)}
		${["M78 105V46m-9 10 9-10 9 10", "M97 31h37m-9-8 9 8-9 8", "M168 68v33m-8-10 8 10 8-10", "M272 136H156m11-8-11 8 11 8"].map((d, n) => `<path d="${d}" stroke="${i === n ? "#b53621" : "#254965"}" stroke-width="${i === n ? 6 : 3}"/>`).join("")}`,
				"Vom See steigt Wasserdampf auf. Wolken bringen Regen in die Berge und ein Bach fließt zurück in den See.",
			),
	),
	soil: gallery(
		[
			"Kies",
			"Zwischen den Steinen sind viele Lücken. Wasser kann hindurchsickern.",
			at(59, 25, drop, 0.55) +
				repeat(10, (n) =>
					at(15 + (n % 5) * 22, 58 + Math.floor(n / 5) * 17, '<ellipse rx="9" ry="8" fill="#c39872"/>'),
				),
		],
		[
			"Ton",
			"Ton ist dicht. Wasser sammelt sich oft über dieser Schicht.",
			`<path d="M10 51q25-9 50 0t50 0v18H10Z" fill="#63c7e3"/><path d="M10 69h100v16H10z" fill="#bc7956"/>${at(60, 23, drop, 0.5)}`,
		],
	),
};
