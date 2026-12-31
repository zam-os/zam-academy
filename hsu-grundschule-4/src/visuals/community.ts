import { at, book, drop, gallery, phone, portrait, repeat, text } from "./art";

const ballot = `<rect x="34" y="12" width="52" height="72" rx="3" fill="#fffff8"/>
	${repeat(3, (i) => at(46, 28 + i * 19, '<circle r="5" fill="#f3ead4"/><path d="M12 0h17"/>'))}
	<path d="M39 54l14-14m-14 0 14 14" stroke="#ba3529" stroke-width="3"/>`;
const speech = `<path fill="white" d="M10 15h100v51H66L44 83l2-17H10Z"/>`;
const friends =
	at(0, 20, portrait("#ac6743", "#493126", "#ffc452"), 0.75) +
	at(40, 12, portrait("#ffce99", "#a14b29", "#77cdb3"), 0.8);
const building = `<path fill="#ffe5aa" d="M19 84V38h82v46z"/>
	<path fill="#df7351" d="M10 38L60 9l50 29z"/><circle cx="60" cy="27" r="6" fill="white"/>
	<path d="M59 24v4h3M50 84V59q10-12 20 0v25M30 50h10v15H30zm50 0h10v15H80z" fill="#6ba6b7"/>`;
const ball = `<circle cx="60" cy="48" r="35" fill="#ffb452"/>
	<path d="M25 48h70M60 13v70M37 22q25 26 0 52m46-52q-25 26 0 52"/>`;
const bottle = `<path fill="#62baa3" d="M50 16h20v11q10 6 10 18v34q0 6-7 6H47q-7 0-7-6V45q0-12 10-18z"/>
	<path fill="#f09654" d="M48 9h24v10H48z"/><path d="M40 43h40v25H40z" fill="#fff1ce"/>
	<path d="M52 59q-1-12 17-11-3 15-17 11z" fill="#389277"/>`;
function shelf(level: number) {
	return `<path d="M21 10v76m78-76v76" stroke-width="6"/>${repeat(3, (i) =>
		at(
			0,
			i * 24,
			`<path d="M15 33h90" stroke="#885536" stroke-width="5"/>
		${repeat(4, (n) => `<rect x="${27 + 17 * n}" y="12" width="13" height="18" rx="2" fill="${i === level ? "#ffac37" : "#c2d5cd"}"/>`)}`,
		),
	)}
		<path d="M4 ${14 + level * 24}l13 7-13 7Z" fill="#c53827"/>`;
}

export const community = {
	vote: gallery(
		[
			"Sichtschutz",
			"Hinter der Wand kannst du geheim und ohne Druck entscheiden.",
			`<path fill="#40847b" d="M26 9h68v53H26z"/><path d="M26 62H94l18 21H8Z" fill="#e9b579"/>
			${at(39, 50, ballot, 0.35)}<path fill="#89c9a9" d="M26 9L8 24v59l18-21zM94 9l18 15v59L94 62Z"/>`,
		],
		[
			"Stimmzettel",
			"Jedes Kind deiner Klasse hat eine Stimme. Du wählst deine Wunschperson direkt.",
			ballot,
		],
		[
			"Wahlurne",
			"Alle dürfen ihren gefalteten Zettel einwerfen. Beim Auszählen gilt jede Stimme gleich viel.",
			`<path d="M17 48h86v37H17z" fill="#5b9eb6"/>
			<path d="M17 48l10-17h66l10 17Z" fill="#a6e2eb"/><path d="M39 40h42" stroke-width="4"/>
			<path d="M45 40V8h30v32" fill="#fffdf3"/><path d="M60 8v32" stroke="#c7b995"/>
			<path d="M48 67l9 8 16-18" stroke="white" stroke-width="5"/>`,
		],
	),
	council: gallery(
		[
			"Mitreden",
			"Du darfst deinen Wunsch im Klassenrat erklären.",
			speech + text(60, 48, "Ich finde …", 16),
		],
		[
			"Zuhören",
			"Lass die anderen ausreden. Was ist ihnen wichtig?",
			`<path d="M32 44C20-4 96-5 86 41 82 57 70 56 68 72 65 93 37 88 37 67" fill="#eba778"/>
			<path d="M44 39C40 12 78 17 74 40 72 49 58 51 59 63M47 36q22 1 11 13M18 45q-9 5 0 12M10 37Q-4 51 10 65"/>`,
		],
	),
	rights: gallery(
		["Bildung", "Alle Kinder dürfen lernen und zur Schule gehen.", book],
		["Freizeit", "Jedes Kind braucht Zeit zum Spielen und Ausruhen.", ball],
		[
			"Gemeinschaft",
			"In der Klasse gehören alle dazu, auch wenn sie verschiedene Feste feiern.",
			friends,
		],
	),
	town: gallery(
		[
			"Trinkwasser",
			"Die Gemeinde sorgt dafür, dass sauberes Wasser aus dem Hahn kommt.",
			at(60, 48, drop, 1.22),
		],
		[
			"Feuerwehr",
			"Die Gemeinde muss eine Feuerwehr bereitstellen.",
			`<path fill="#da5338" d="M7 39h65V28h23l17 24v20H7Z"/>
			<path d="M79 35h13l11 17H79Z" fill="#bbe6e7"/><path d="M17 45h45v20H17z" fill="#ffe9c3"/>
			<path d="M10 22h54v10H10zM22 22v10m13 0V22m13 0v10m31-4V17h10v11" fill="#439be1"/>
			${[29, 90].map((x) => at(x, 72, '<circle r="12" fill="#304758"/><circle r="5" fill="#ddd"/>')).join("")}`,
		],
		["Grundschule", "Auch das Schulhaus muss die Gemeinde in Schuss halten.", building],
	),
	leisure: gallery(
		[
			"Freibad",
			"Ein Freibad kostet Geld für Wasser, Pflege und Aufsicht.",
			`<path d="M82 61V21a9 9 0 0 1 18 0M48 61V21a9 9 0 0 1 18 0M48 31h34M48 44h34" stroke-width="4"/>
			${repeat(3, (i) => `<path d="M8 ${58 + i * 12}q13-9 26 0t26 0t26 0t26 0" stroke="#1785ab" stroke-width="6"/>`)}`,
		],
		["Bücherei", "Die Gemeinde kann Bücher kaufen, die viele Kinder ausleihen.", book],
		[
			"Musikschule",
			"Auch Musikunterricht kann die Gemeinde freiwillig fördern.",
			`<path fill="#b36699" d="M42 66V21l53-12v57a14 10-20 1 1-7-8V28L49 37v38a14 10-20 1 1-7-9Z"/>`,
		],
	),
	office: gallery(
		[
			"Ausweis",
			"Im Bürgerbüro beantragst du mit deinen Eltern einen Ausweis.",
			`<rect x="8" y="16" width="104" height="64" rx="7" fill="#a9dfd9"/>${at(10, 26, portrait("#fac793", "#543932", "#eb7352"), 0.45)}<path d="M70 34h30M70 47h25M70 60h16"/>`,
		],
		[
			"Standesamt",
			"Das Standesamt stellt zum Beispiel eine Geburtsurkunde aus.",
			`<path d="M30 8h60v76H30z" fill="#fff5da"/><path d="M42 24h36M42 35h26M42 46h36M42 57h18"/><circle cx="77" cy="69" r="11" fill="#d55c46"/>`,
		],
		["Wahl", "Damit du später wählen kannst, organisiert die Gemeinde Wahllokale.", ballot],
	),
	media: gallery(
		["Informieren", "Ein Sachbuch erklärt dir, wie ein Vulkan entsteht.", book],
		[
			"Austauschen",
			"Eine Nachricht geht hin, eine Antwort kommt zurück.",
			phone +
				`<path fill="#88d6bb" d="M21 23h43v19H35l-9 7v-7h-5Z"/><path fill="#ffbf62" d="M55 49h43v19h-6v8l-10-8H55Z"/>`,
		],
		[
			"Unterhalten",
			"Ein Spiel kann Spaß machen und dir nebenbei etwas beibringen.",
			`<path d="M12 69l8-36q4-18 25-8h30q21-10 25 8l8 36q-2 17-16 7L77 61H43L28 76Q14 86 12 69Z" fill="#678fbb"/>
			<path d="M28 43h18m-9-9v18" stroke="white" stroke-width="6"/><circle cx="78" cy="46" r="5" fill="#ffdf73"/><circle cx="90" cy="36" r="5" fill="#ffa68c"/>`,
		],
	),
	shelf: gallery(
		[
			"Strecken",
			"Was liegt ganz oben? Vergleiche bei verschiedenen Packungsgrößen den Preis pro Kilo.",
			shelf(0),
		],
		["Greifen", "Was du gleich siehst und leicht greifen kannst, kaufst du vielleicht eher.", shelf(1)],
		["Bücken", "Schau auch nach unten. Dort findest du manchmal eine günstigere Sorte.", shelf(2)],
	),
	reuse: gallery(
		["Einmal", "Eine Einwegflasche wird nach der Rückgabe nicht wieder befüllt.", bottle],
		[
			"Mehrmals",
			"Eine Mehrwegflasche wird gereinigt und neu befüllt.",
			bottle +
				`<path d="M23 77Q2 36 29 18l-1 16m1-16H13m84 0q21 41-6 59l1-16m-1 16h16" stroke="#227056" stroke-width="4"/>`,
		],
	),
};
