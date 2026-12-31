import { at, call, diagram, drawing, drop, gallery, phone, portrait, repeat, sun, text } from "./art";

function eye(radius: number) {
	return `<path fill="white" d="M9 49Q56-8 111 49 61 104 9 49Z"/>
		<circle cx="60" cy="48" r="23" fill="#50bda5"/>
		${repeat(16, (i) => `<path transform="rotate(${i * 22.5} 60 48)" d="M60 28v6" stroke="#227677"/>`)}
		<circle cx="60" cy="48" r="${radius}" fill="#17323a"/>
		<circle cx="63" cy="43" r="4" fill="white" stroke="none"/>
		<path d="M9 49Q56-8 111 49M21 37l-6-10m18 3-4-10m16 6-2-10M58 24V14M73 26l2-11m12 16 6-11m5 18 7-10" stroke-width="3"/>`;
}

function womb(i: number) {
	return drawing(
		`<path d="M0 0h360v164H0z" fill="#fff2e1" stroke="none"/>
		<ellipse cx="115" cy="82" rx="98" ry="73" fill="#efa591"/>
		<ellipse cx="115" cy="82" rx="86" ry="62" fill="#afe4e9"/>
		<path d="M55 39C20 66 44 131 103 140Q90 114 64 96T55 39Z" fill="#c15f71"/>
		<g fill="#f3b684">
			<path d="M138 72c50 17 20 69-22 52l-19-9 5-12 26 5-11-23z"/>
			<path d="M154 81a32 32 0 1 0-51-26l-6 7 6 2q2 25 36 22"/>
			<path d="M112 58q4 4 9 0m13 7q8-10 9 0M137 91q-4 18-31 6l4-9 13 3M132 118l-22-17-12 2"/>
		</g>
		<path d="M46 81C104 58 57 128 122 106" stroke="#a34762" stroke-width="8"/>
		<path d="M46 81C104 58 57 128 122 106" stroke="#f8a6ac" stroke-width="4"/>
		${["Fruchtblase", "Fruchtwasser", "Plazenta", "Nabelschnur"]
			.map((label, n) => {
				const [x, y] = [
					[169, 34],
					[186, 92],
					[51, 93],
					[94, 110],
				][n];
				const row = 28 + n * 36;
				return `<g opacity="${i === n ? 1 : 0.72}">
				<path d="M${x} ${y}L217 ${row}" stroke-width="1.5"/>
				<circle cx="${x}" cy="${y}" r="5" fill="#ffcc57"/>
				<rect x="217" y="${row - 13}" width="137" height="27" rx="10" fill="${i === n ? "#ffcd63" : "#ffffff"}"/>
				${text(285, row + 5, label)}
			</g>`;
			})
			.join("")}`,
		"Das Kind liegt im Fruchtwasser. Die Nabelschnur verbindet seinen Bauch mit der Plazenta an der Wand der Gebärmutter.",
	);
}

const child = portrait("#ffce99", "#643929", "#70b9ce");
const friend = portrait("#b9744e", "#462e29", "#ffcb5b");
const pair = at(0, 19, child, 0.75) + at(52, 33, friend, 0.62);
const heart = `<path fill="#ed745f" d="M60 84C-36 18 39-12 60 26 83-12 156 18 60 84Z"/>`;
const pin = `<path d="M60 87C-27-15 147-15 60 87Z" fill="#e77154"/><circle cx="60" cy="34" r="12" fill="white"/>`;
const plaster = `<g transform="rotate(-35 60 48)"><rect x="15" y="31" width="90" height="34" rx="14" fill="#f3b979"/>
	<rect x="46" y="34" width="28" height="28" rx="5" fill="#fff6d8"/>
	<path d="M54 48h12m-6-6v12" stroke="#b53a37" stroke-width="4"/>
	${[25, 35, 85, 95].map((x) => `<path d="M${x} 45v1m0 7v1"/>`).join("")}</g>`;
const help = `<path d="M20 70v-44h80v44zM47 25V15h26v10" fill="#dc4f3e"/><path stroke="white" stroke-width="9" d="M60 36v24M48 48h24"/>`;

export const health = {
	protection: diagram(
		[
			["Braue", "Schweiß läuft an der Augenbraue seitlich vorbei."],
			["Wimpern", "Feine Härchen halten Staub ab. Berührst du sie, schließt sich oft gleich das Lid."],
			["Tränen", "Beim Blinzeln verteilst du Tränenflüssigkeit über das Auge."],
		],
		(i) =>
			drawing(
				`${at(58, 7, eye(10), 1.85)}
		<path d="M78 42Q143-11 242 26Q157 10 78 42" fill="#76442d" stroke-width="5"/>
		${at(242, 119, drop, 0.68)}${at(62, 23, drop, 0.42)}
		<path d="${["M150 17L263 20", "M215 44l48 24", "M242 121h21"][i]}" stroke-width="2"/>
		<circle cx="${[150, 215, 242][i]}" cy="${[17, 44, 121][i]}" r="6" fill="#ffc638"/>
		${text(305, [25, 73, 126][i], ["Braue", "Wimpern", "Tränen"][i], 15)}`,
				"Auge mit Braue über dem Lid, Wimpern am Lidrand und einem Tränentropfen am Augenwinkel.",
			),
	),
	pupil: gallery(
		[
			"Helles Licht",
			"Die schwarze Öffnung in der Mitte ist klein. Weniger Licht fällt ins Auge.",
			eye(6) + at(100, 17, sun, 0.52),
		],
		[
			"Dunkelheit",
			"Die Pupille wird größer und lässt mehr Licht hinein.",
			`${eye(17)}<path d="M102 5a13 13 0 1 0 11 19 14 14 0 0 1-11-19Z" fill="#5364a9"/>`,
		],
	),
	light: diagram(
		[
			["Pupille", "Licht fällt durch die durchsichtige Hornhaut und die Öffnung in der Iris ins Auge."],
			["Linse", "Die Linse hilft, die Lichtstrahlen auf der Netzhaut zu bündeln."],
			[
				"Netzhaut",
				"Oben und unten sind vertauscht. Die Netzhaut wandelt Licht in Signale für das Gehirn um.",
			],
		],
		(i) =>
			drawing(
				`<path d="M237 100l62 26" stroke="#df9c50" stroke-width="16"/>
		<circle cx="195" cy="79" r="72" fill="#fffdf3"/>
		<path d="M231 22Q284 79 231 136" stroke="#d96552" stroke-width="6"/>
		<path d="M135 40Q96 79 135 118" fill="#a2ddee"/>
		<path d="M135 40v26m0 26v26" stroke="#258971" stroke-width="8"/>
		<ellipse cx="151" cy="79" rx="12" ry="38" fill="#bce6f6"/>
		<path d="M45 115V43m-9 10 9-10 9 10M245 60v38m-7-7 7 7 7-7" stroke-width="5"/>
		<path d="M45 43L151 75 250 98M45 115L151 83 250 60" stroke="#c7750e" stroke-dasharray="4 4"/>
		<ellipse cx="${[135, 151, 254][i]}" cy="79" rx="${[12, 19, 17][i]}" ry="${[14, 45, 33][i]}" stroke="#b72c50" stroke-width="3"/>
		${text(47, 141, "Vorlage")}${text(305, 60, "Bild")}`,
				"Lichtstrahlen vom aufrechten Pfeil kreuzen sich im Auge. Das Bild auf der Netzhaut steht auf dem Kopf.",
			),
	),
	baby: diagram(
		[
			["Hülle", "Die Fruchtblase ist die feine Hülle rund um das Fruchtwasser."],
			["Wasser", "Das Fruchtwasser dämpft Stöße und lässt Platz zum Bewegen."],
		],
		womb,
	),
	supply: diagram(
		[
			[
				"Plazenta",
				"An der Plazenta gelangen Sauerstoff und Nährstoffe aus dem Blut der Mutter ins Blut des Kindes.",
			],
			["Nabelschnur", "In der Nabelschnur verlaufen Blutgefäße zwischen Kind und Plazenta."],
		],
		(i) => womb(i + 2),
	),
	growing: gallery(
		["Eigenes Tempo", "Auch gleichaltrige Kinder können ganz unterschiedlich groß sein.", pair],
		["Pflege", "Wenn du mehr schwitzt, hilft dir regelmäßiges Waschen.", dropWithBubbles()],
	),
	emergency: gallery(
		[
			"Ort",
			"Sag genau, wo Hilfe gebraucht wird. Zum Beispiel am Eingang zum Stadtpark in der Lindenstraße.",
			pin,
		],
		["Unfall", "Erzähl, was passiert ist, wie viele Menschen verletzt sind und was du siehst.", help],
		["Dranbleiben", "Hör auf die Fragen der Leitstelle. Sie sagt dir, was du tun kannst.", call],
	),
	aid: gallery(
		["Schürfwunde", "Eine kleine Schürfwunde kannst du mit einem sauberen Pflaster schützen.", plaster],
		["Hilfe holen", "Zeig die Verletzung einer erwachsenen Person, die dir helfen kann.", pair],
	),
	response: gallery(
		[
			"Hilfe rufen",
			"Eine Person reagiert nicht? Ruf laut um Hilfe und lass sofort den Notruf wählen.",
			call,
		],
		[
			"Anleitung",
			"Bleib bei der Person. Die Leitstelle hilft dir, die Atmung zu prüfen und richtig zu handeln.",
			help,
		],
	),
	boundaries: gallery(
		[
			"Stopp sagen",
			"Du darfst eine Umarmung ablehnen, auch wenn du die andere Person magst.",
			`<path d="M9 13h102v53H59L35 84l4-18H9Z" fill="#b73339"/>${text(60, 49, "Stopp!", 25, "white")}`,
		],
		["Zuhören", "Sagt jemand Stopp, geh einen Schritt zurück und lass der Person Platz.", pair],
	),
	secrets: gallery(
		[
			"Vorfreude",
			"Ein Geburtstagsgeschenk ist eine Überraschung, die dir Freude machen kann.",
			`<path d="M18 37h84v47H18z" fill="#ffce69"/><path d="M12 27h96v16H12z" fill="#ef9961"/><path d="M52 27h16v57H52zM60 27C8 27 38-18 60 27c22-45 52 0 0 0Z" fill="#d95a62"/>`,
		],
		[
			"Sorgen",
			"Auch wenn du Schweigen versprochen hast, darfst du bei Angst jemandem davon erzählen.",
			pair,
		],
	),
	filters: gallery(
		[
			"Foto",
			"Du siehst einen Ausschnitt. Wer das Bild macht, entscheidet, was darauf zu sehen ist.",
			phone + at(39, 29, child, 0.35),
		],
		["Wohlfühlen", "Was tut dir gut? Das kannst du selbst spüren. Kein Foto kann es dir sagen.", heart],
	),
};

function dropWithBubbles() {
	return (
		at(60, 48, drop) +
		'<path fill="white" d="M31 38a8 8 0 1 1 0-16 8 8 0 1 1 0 16M84 23a6 6 0 1 1 0-12 6 6 0 1 1 0 12"/>'
	);
}
