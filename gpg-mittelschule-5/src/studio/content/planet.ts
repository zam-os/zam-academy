// Lernbereich 1, first part: planets, the earth, its continents, globe and
// map, climate zones and reading a map.
import { turnMap, reliefMap } from "../scenes/bonus";
import { distance, PLANETS, planets, young } from "../scenes/space";
import {
	climate,
	compass,
	CONTINENTS,
	continents,
	flatMap,
	globe,
	onWorld,
	ruler,
	square,
	TURNS,
	village,
	zoneMap,
} from "../scenes/world";
import type { StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mixer, place, spot, tap, tune, type } from "./make";

const solar: StudioLesson = {
	id: "gpg5-sonnensystem",
	picture: planets,
	explore: {
		kind: "slide",
		from: "nah an der Sonne",
		to: "weit weg",
		label: "Raumsonde",
		stops: [
			"Merkur: der kleinste Planet.",
			"Venus: oft als heller Abendstern zu sehen.",
			"Erde: der dritte Planet. Hier leben wir!",
			"Mars: der rote Planet.",
			"Jupiter: der größte Planet.",
			"Saturn: Du erkennst ihn an seinen Ringen.",
			"Uranus: ein kalter Gasplanet weit draußen.",
			"Neptun: der äußerste Planet.",
		],
		goal: 7,
	},
	finalLook: "8",
	hook: "Schick die Raumsonde von der Sonne bis zum letzten Planeten!",
	found: "*Acht Planeten* kreisen um die Sonne. Die Erde ist der *dritte*.",
	pieces: [
		{
			title: "Die Sonne ist ein Stern",
			text: "Die *Sonne* ist eine riesige Kugel aus glühendem Gas. Sie gibt Licht und Wärme ab. Acht Planeten kreisen auf festen Bahnen um sie.",
			look: "9",
		},
		{
			title: "Ein Merksatz für alle acht",
			text: "Jedes Wort beginnt wie ein Planet: „Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel.“",
			chips: [
				[c("earth", "Merkur", "Mein"), c("earth", "Venus", "Vater"), c("land", "Erde", "erklärt"), c("earth", "Mars", "mir")],
				[c("sun", "Jupiter", "jeden"), c("sun", "Saturn", "Sonntag"), c("water", "Uranus", "unseren"), c("water", "Neptun", "Nachthimmel")],
			],
		},
		{
			title: "Innen Gestein, außen Gas",
			text: "Die vier *inneren* Planeten sind klein und haben festen Boden. Die vier *äußeren* sind viel größer und bestehen vor allem aus Gas. Pluto ist seit 2006 nur noch ein Zwergplanet.",
			look: "8",
		},
	],
	rounds: [
		place(
			"steps",
			"Die Planeten ordnen",
			"Beginne bei der Sonne. Der Merksatz hilft dir.",
			PLANETS.map((_, i) => [`p${i}`, `${i + 1}.`, i < 4 ? "earth" : "water"]),
			[
				["Merkur", "p0", "Sein Merkwort ist „Mein“."],
				["Venus", "p1", "Ihr Merkwort ist „Vater“."],
				["Erde", "p2", "Ihr Merkwort ist „erklärt“."],
				["Mars", "p3", "Sein Merkwort ist „mir“."],
				["Jupiter", "p4", "Sein Merkwort ist „jeden“."],
				["Saturn", "p5", "Sein Merkwort ist „Sonntag“."],
				["Uranus", "p6", "Sein Merkwort ist „unseren“."],
				["Neptun", "p7", "Sein Merkwort ist „Nachthimmel“."],
			],
			"Alle acht stehen richtig. So liest du den Merksatz.",
		),
		spot(
			"Welcher Planet spricht?",
			"Lies den Funkspruch und tippe auf den Planeten.",
			"9",
			PLANETS.map(([, x, r], i) => [`p${i}`, x, 200, `Planet Nummer ${i + 1} von der Sonne aus`, Math.max(r + 8, 25)]),
			[
				["Auf mir gibt es Meere, Wälder und dich.", "p2", "Gesucht ist der einzige Planet mit Leben."],
				["Ich bin der größte von allen.", "p4", "Vergleiche die Größen im Bild."],
				["Man nennt mich den roten Planeten.", "p3", "Achte auf die Farbe. Ich bin ein innerer Planet."],
				["Um mich liegen auffällige Ringe.", "p5", "Suche den Planeten mit dem schrägen Ring."],
				["Weiter weg von der Sonne ist keiner.", "p7", "Geh von der Sonne aus ganz nach außen."],
			],
			"Du kennst dich im Sonnensystem aus!",
		),
		place(
			"boxes",
			"Innen oder außen?",
			"Wohin passt die Karte?",
			[
				["in", "innere Planeten", "earth"],
				["aus", "äußere Planeten", "water"],
			],
			[
				["Venus", "in", "Zähl ab: Die ersten vier sind die inneren."],
				["Mars", "in", "Zähl ab: Die ersten vier sind die inneren."],
				["fester Boden aus Gestein", "in", "Denk an die Erde, auf der du stehst."],
				["Uranus", "aus", "Zähl ab: Die ersten vier sind die inneren."],
				["viel größer", "aus", "Denk an Jupiter."],
				["vor allem Gas", "aus", "Auf diesen Planeten könntest du nicht stehen."],
			],
			"Klein mit festem Boden innen, groß und aus Gas außen.",
		),
	],
	tip: "Sag den Merksatz und zähl die Wörter bis „erklärt“.",
	slips: ["Ganz nah an der Sonne kreist Merkur.", "An fünfter Stelle steht der riesige Jupiter."],
	practice: [
		choice("stern", "Was ist die Sonne?", "ein Stern", [["ein Planet", "Planeten kreisen um die Sonne und leuchten nicht selbst."], ["ein Mond", "Ein Mond kreist um einen Planeten."]], "Die Sonne ist ein Stern: Sie leuchtet selbst.", "Leuchtet sie selbst oder wird sie angestrahlt?"),
		type("zahl", "Wie viele Planeten kreisen um die Sonne? Schreib das Zahlwort oder die Zahl.", ["acht", "8"], "Es sind acht: von Merkur bis Neptun.", "Zähl die Wörter im Merksatz."),
	],
	bonus: [
		choice(
			"grenzpaar",
			"Ein Modell trennt die kleinen inneren von den großen äußeren Planeten. Zwischen welchen beiden Bahnen muss der Trennstrich liegen?",
			"Mars und Jupiter",
			[["Erde und Mars", "Auch der rote Planet gehört noch zur inneren Gruppe."], ["Jupiter und Saturn", "Jupiter ist schon einer der großen Planeten."]],
			"Mars steht an vierter Stelle und ist der letzte innere Planet. Mit Jupiter beginnt die äußere Gruppe.",
		),
		bonusTap(
			"landung",
			"Eine Sonde soll auf festem Boden landen. Tippe alle passenden Planeten an.",
			["Mars", "Jupiter", "Venus", "Neptun", "Merkur"],
			[0, 2, 4],
			"Mars, Venus und Merkur gehören wie die Erde zu den inneren Planeten. Sie haben festen Boden. Jupiter und Neptun bieten keine feste Landefläche.",
			"Ordne die Planeten zuerst in die innere und die äußere Gruppe ein.",
		),
	],
	jobs: ["Erkläre die Reihenfolge der acht Planeten.", "Zeig deinem Bruder zwei Unterschiede."],
	starts: ["Von der Sonne aus heißen die Planeten …", "Jedes Wort im Merksatz …", "Die Erde ist …"],
	topic: "acht Planeten und ein Merksatz",
	note: "Acht Planeten kreisen um die Sonne.",
};

const birth: StudioLesson = {
	id: "gpg5-erde-entstehung",
	picture: young,
	explore: {
		kind: "beats",
		calls: ["Wolke zusammenziehen", "Abkühlen lassen", "Regnen lassen", "Lange warten"],
		captions: [
			"Am Anfang war eine riesige Wolke aus Gas und Staub. In der Mitte leuchtete die junge Sonne.",
			"Brocken prallten zusammen. Die junge Erde war eine glühend heiße Kugel.",
			"Die Erde kühlte ab. Es bildete sich eine feste Kruste mit vielen Vulkanen.",
			"Wasserdampf wurde zu Regen. Er füllte über lange Zeit die Ozeane.",
			"Im Wasser entstanden die ersten winzigen Lebewesen.",
		],
	},
	finalLook: "4",
	hook: "Spul die Zeit vor! Wie wird aus Staub unsere Erde?",
	found: "Die Erde ist etwa *4,6 Milliarden Jahre* alt.",
	pieces: [
		{
			title: "Der richtige Abstand",
			text: "Auf der Venus ist es viel zu heiß, auf dem Mars viel zu kalt. Nur die Erde hat den *richtigen Abstand* zur Sonne: Ihr Wasser bleibt flüssig.",
			picture: distance,
			look: "a1 l0",
		},
		{
			title: "Eine schützende Lufthülle",
			text: "Die Lufthülle heißt *Atmosphäre*. Sie enthält *Sauerstoff* zum Atmen, hält Wärme fest und schützt vor gefährlicher Strahlung aus dem Weltall.",
			picture: distance,
			look: "a1 l1",
		},
		{
			title: "Drei Dinge machen Leben möglich",
			text: "Etwa 71 Prozent der Erdoberfläche sind Wasser. Wir kennen bis heute keinen anderen Planeten mit Leben.",
			chips: [
				[c("sun", "richtiger Abstand"), c("water", "flüssiges Wasser")],
				[c("land", "schützende Lufthülle mit Sauerstoff")],
			],
			look: "4",
		},
	],
	rounds: [
		place(
			"steps",
			"Die Entstehung ordnen",
			"Was geschah zuerst? Lege die Schritte auf den Weg.",
			[
				["s0", "zuerst", "earth"],
				["s1", "dann", "fire"],
				["s2", "danach", "earth"],
				["s3", "später", "water"],
				["s4", "zuletzt", "land"],
			],
			[
				["Gas und Staub ziehen sich zusammen", "s0", "Aus dieser Wolke entstanden Sonne und Planeten."],
				["Die Erde glüht", "s1", "Die Brocken prallten zusammen und erhitzten die Erde."],
				["Eine feste Kruste entsteht", "s2", "Fest wird es erst beim Abkühlen."],
				["Regen füllt die Ozeane", "s3", "Regen braucht kühleren Boden. Sonst verdampft er."],
				["Erste Lebewesen im Wasser", "s4", "Leben braucht flüssiges Wasser."],
			],
			"Erst abkühlen, dann Wasser, dann Leben.",
		),
		tune(
			"Baue einen Planeten",
			"Stell den Planeten so ein, wie es verlangt ist.",
			[
				{ id: "a", label: "Abstand zur Sonne", stops: ["nah", "mittel", "weit"] },
				{ id: "l", label: "Lufthülle", stops: ["ohne", "mit"] },
			],
			[0, 0],
			([a, l]) =>
				`${["Zu heiß: Wasser verdampft.", "Genau richtig: Wasser bleibt flüssig.", "Zu kalt: Wasser gefriert."][a]} ${l ? "Luft zum Atmen und Schutz sind da." : "Es gibt keine Luft zum Atmen."}`,
			[
				["Alles Wasser soll zu Eis werden.", ([a]) => a === 2, "Wo kommt nur wenig Wärme an?"],
				["Das Wasser soll flüssig bleiben.", ([a]) => a === 1, "Nicht zu heiß und nicht zu kalt."],
				["Menschen sollen hier leben können.", ([a, l]) => a === 1 && l === 1, "Du brauchst Wasser und Luft zum Atmen."],
			],
			"Abstand, Wasser und Luft: Das ist das Geheimnis der Erde.",
			{ picture: distance },
		),
		mixer(
			"Erkläre es einem Außerirdischen",
			"Wähle, was stimmt.",
			null,
			[
				["Unsere Erde entstand vor etwa", [["4,6 Milliarden Jahren", "", true], ["4600 Jahren", "Da bauten die Ägypter schon Pyramiden."], ["2026 Jahren", "So lange zählen wir die Jahre nach Christus."]], "."],
				["Sie hat flüssiges Wasser, weil sie", [["der größte Planet ist", "Größer ist zum Beispiel Jupiter."], ["im richtigen Abstand zur Sonne kreist", "", true], ["keine Sonne braucht", "Ohne Sonne wäre alles gefroren."]], "."],
				["Unsere Lufthülle", [["schützt uns vor gefährlicher Strahlung", "", true], ["besteht nur aus Wasser", "Atme ein: Da ist auch Sauerstoff."], ["gibt es auf dem Mond auch", "Dort brauchst du einen Raumanzug."]], "."],
			],
			"So versteht dich jeder im Weltall.",
		),
	],
	tip: "Denk an die Wärme: näher heißt heißer, weiter heißt kälter.",
	slips: ["Der größte Planet ist Jupiter. Die Größe macht Wasser nicht flüssig.", "Die Erde kreist sehr wohl um die Sonne."],
	practice: [
		tap("leben", "Tippe drei Dinge an, die Leben auf der Erde möglich machen.", ["flüssiges Wasser", "Vulkane", "Lufthülle mit Sauerstoff", "richtiger Abstand zur Sonne", "Ringe"], [0, 2, 3], "Abstand, Wasser und Lufthülle gehören zusammen.", "Was brauchst du selbst zum Leben?"),
		choice("anfang", "Wie sah die ganz junge Erde aus?", "wie eine glühend heiße Kugel", [["wie ein Ball aus Eis", "Erst prallten viele Brocken aufeinander. Dabei wird es heiß."], ["wie heute, nur kleiner", "Ozeane und Wälder gab es noch lange nicht."]], "Die Brocken erhitzten die Erde beim Zusammenprall.", "Was passiert, wenn große Brocken zusammenprallen?"),
	],
	bonus: [
		choice(
			"strahlung",
			"Zwei Planeten sind gleich weit von der Sonne entfernt. Nur einer hat eine Lufthülle wie die Erde. Welchen Unterschied erklärt die Lufthülle?",
			"Sie schützt vor gefährlicher Strahlung.",
			[["Sie hält den Planeten auf seiner Bahn.", "Eine Hülle aus Gas legt keine Umlaufbahn fest."], ["Sie lässt die Oberfläche weniger Wärme speichern.", "Überlege, warum ein Teil der Wärme auf der Erde bleibt."]],
			"Die Lufthülle schützt vor gefährlicher Strahlung aus dem All und hält Wärme fest. Das kann der Abstand zur Sonne allein nicht leisten.",
		),
		bonusTap(
			"abkuehlung",
			"Für ein Modell der jungen Erde fehlen die Bilder zwischen der glühenden Kugel und den ersten Lebewesen. Welche zwei Szenen passen in die Lücke?",
			["Eine feste Kruste entsteht.", "Regen füllt die Ozeane.", "Die Sonne bildet sich erst jetzt.", "Aus Brocken entsteht erst jetzt die Erde."],
			[0, 1],
			"Die Erde kühlte ab und bekam eine feste Kruste. Regen füllte die Ozeane. Erst dann entstanden im Wasser die ersten Lebewesen.",
			"Was war schon vor der glühenden Erde da? Was brauchten die ersten Lebewesen?",
		),
	],
	jobs: ["Warum ist auf der Erde Leben möglich?", "Was wäre, wenn die Erde näher an der Sonne wäre?"],
	starts: ["Die Erde hat genau den richtigen …", "Deshalb gibt es …", "Ihre Lufthülle …"],
	topic: "vom Staub zum blauen Planeten",
	note: "Abstand, Wasser und Luft machen Leben möglich.",
};

const WORLD_SPOTS = CONTINENTS.map(([id, name, , , lon, lat]) => {
	const [x, y] = onWorld(lon, lat);
	return { id, name, x, y: Math.min(y, 382) };
});
const worldPlace = (id: string) => {
	const found = WORLD_SPOTS.find((s) => s.id === id);
	if (!found) throw new Error(id);
	return found;
};
const FACTS: Record<string, [ask: string, answer: string, where: string]> = {
	nord: ["Oben links:", "*Nordamerika* liegt zwischen Pazifik und Atlantik.", "Land oben links"],
	sued: ["Darunter:", "*Südamerika* liegt größtenteils südlich des Äquators.", "Land unten links"],
	europa: ["Oben in der Mitte:", "*Europa*: Hier leben wir.", "kleines Land oben in der Mitte"],
	afrika: ["In der Mitte:", "*Afrika* liegt beiderseits des Äquators.", "Land in der Mitte"],
	asien: ["Oben rechts:", "*Asien* ist der größte Kontinent.", "riesiges Land oben rechts"],
	austral: ["Unten rechts:", "*Australien und Ozeanien*: der kleinste Kontinent.", "Insel unten rechts"],
	antarktis: ["Ganz unten:", "Die *Antarktis* am Südpol ist fast ganz vereist.", "Streifen am unteren Rand"],
};
const ALL_CONTINENTS = `0 ${CONTINENTS.map(([id]) => id).join(" ")}`;
const seven: StudioLesson = {
	id: "gpg5-kontinente",
	picture: continents,
	explore: {
		kind: "finds",
		spots: Object.entries(FACTS).map(([id, [ask, answer, label]]) => {
			const { x, y } = worldPlace(id);
			return { id, x, y, r: id === "europa" ? 26 : 32, label, ask, answer };
		}),
	},
	finalLook: ALL_CONTINENTS,
	hook: "Die Weltkarte ist noch blass. Tippe die Erdteile an und bring Farbe hinein!",
	found: "Es gibt *sieben Kontinente*. Dazwischen liegen die Ozeane.",
	pieces: [
		{
			title: "Kontinente sind große Landmassen",
			text: "*Asien* ist der größte, *Australien* der kleinste. Europa und Asien hängen zusammen. Eine Grenze zwischen ihnen ist das Uralgebirge.",
			look: "0 asien europa austral",
		},
		{
			title: "Drei große Ozeane",
			text: "Der *Pazifik* ist größer als alle Kontinente zusammen. Der *Atlantik* liegt zwischen Europa und Afrika auf der einen und Amerika auf der anderen Seite.",
			chips: [
				[c("water", "Pazifischer Ozean"), c("water", "Atlantischer Ozean"), c("water", "Indischer Ozean")],
				[c("plain", "Nordpolarmeer", "am Nordpol"), c("plain", "Südlicher Ozean", "um die Antarktis")],
			],
			look: "0",
		},
		{
			title: "So findest du dich zurecht",
			text: "Such zuerst den *Äquator*. Afrika liegt auf beiden Seiten davon. Nördlich von Afrika liegt Europa, östlich von Europa liegt Asien.",
			look: "0 afrika europa asien",
		},
	],
	rounds: [
		spot(
			"Finde den Kontinent",
			"Lies den Hinweis und tippe auf die Karte.",
			"0",
			WORLD_SPOTS.map(({ id, x, y }) => [id, x, y, FACTS[id][2], id === "europa" ? 26 : 32]),
			[
				["Südamerika", "sued", "Es liegt südlich des Äquators zwischen Pazifik und Atlantik."],
				["Afrika", "afrika", "Der Äquator läuft mitten hindurch."],
				["Asien", "asien", "Es ist der größte Kontinent und liegt im Osten."],
				["Europa", "europa", "Es liegt nördlich von Afrika."],
				["Australien und Ozeanien", "austral", "Such zwischen Indischem und Pazifischem Ozean."],
				["Nordamerika", "nord", "Es liegt nördlich des Äquators im Westen."],
				["Antarktis", "antarktis", "Sie liegt ganz im Süden am Pol."],
			],
			"Alle sieben gefunden!",
		),
		place(
			"rows",
			"Welcher Ozean ist es?",
			"Lege den passenden Ozean dazu.",
			[
				["pa", "der größte von allen", "water"],
				["at", "zwischen Europa und Amerika", "water"],
				["in", "östlich von Afrika", "water"],
				["no", "rund um den Nordpol", "water"],
			],
			[
				["Pazifik", "pa", "Er ist größer als alle Kontinente zusammen."],
				["Atlantik", "at", "Schiffe von Hamburg nach New York fahren über ihn."],
				["Indischer Ozean", "in", "Sein Name erinnert an ein Land in Asien."],
				["Nordpolarmeer", "no", "Sein Name verrät, wo er liegt."],
			],
			"Die drei großen Ozeane und das Nordpolarmeer sitzen.",
		),
		mixer(
			"Mit dem Flugzeug nach Australien",
			"Beschreibe den Weg auf der Karte.",
			["0 ziel", "0 ziel europa", "0 ziel europa asien", `${ALL_CONTINENTS} ziel weg`],
			[
				["Wir starten in Deutschland. Das liegt in", [["Europa", "", true], ["Asien", "Asien liegt weiter im Osten."], ["Afrika", "Afrika liegt südlich von uns, auf der anderen Seite des Mittelmeers."]], "."],
				["Nach Südosten fliegen wir zuerst über", [["Südamerika", "Das liegt im Westen."], ["Asien", "", true], ["die Antarktis", "Sie liegt am Südpol."]], "."],
				["Zuletzt überqueren wir den", [["Indischen Ozean", "", true], ["Atlantik", "Der liegt westlich von Europa."], ["Pazifik vor Amerika", "Der liegt auf der anderen Seite der Karte."]], "."],
			],
			"Gelandet! Deinen Weg kann jeder auf der Karte verfolgen.",
		),
	],
	tip: "Such auf der Karte das Wasser zwischen Europa und Amerika.",
	slips: ["Der Pazifik liegt auf der anderen Seite Amerikas.", "Der Indische Ozean liegt östlich von Afrika."],
	practice: [
		type("zahl", "Wie viele Kontinente gibt es? Schreib das Zahlwort oder die Zahl.", ["sieben", "7"], "Es sind sieben, die Antarktis zählt mit.", "Denk auch an den Kontinent aus Eis."),
		choice("groesse", "Welcher Kontinent ist der größte?", "Asien", [["Afrika", "Afrika ist groß, aber im Osten liegt ein noch größerer Kontinent."], ["Europa", "Europa ist einer der kleineren Kontinente."]], "Asien ist der größte Kontinent.", "Welche Landmasse nimmt im Osten den meisten Platz ein?"),
	],
	bonus: [
		choice(
			"reiseweg",
			"Du startest in Afrika, reist nach Norden und dann quer durch Europa über das Uralgebirge nach Osten. Auf welchem Kontinent endet die Reise?",
			"Asien",
			[["Australien", "Such den Kontinent, der mit Europa zusammenhängt."], ["Europa", "Du hast die Grenze am Ural schon überquert."]],
			"Die Reise endet in Asien. Europa liegt nördlich von Afrika. Am Ural führt der Weg nach Osten von Europa nach Asien.",
		),
		bonusTap(
			"aequator",
			"Durch welche Kontinente läuft der Äquator? Tippe zwei an.",
			["Europa", "Afrika", "Antarktis", "Südamerika", "Nordamerika"],
			[1, 3],
			"Afrika und Südamerika liegen auf beiden Seiten des Äquators. Er verläuft durch die Mitte Afrikas und den Norden Südamerikas.",
			"Folge der Linie in der Mitte der Weltkarte auch über das Meer hinweg.",
		),
	],
	jobs: ["Beschreibe, wo Afrika liegt.", "Beschreibe einen Flug nach Australien."],
	starts: ["Afrika liegt auf beiden Seiten …", "Im Westen liegt …", "Im Norden liegt …"],
	topic: "sieben Kontinente und die Ozeane",
	note: "Sieben Kontinente und drei große Ozeane.",
};

const lines = ["ohne", "Äquator", "Nullmeridian"];
const seenOn = ([g, l]: number[]): string =>
	`Vorne siehst du: ${TURNS[g][1]}. ${["", "Rote Linie: Äquator.", [0, 1, 5].includes(g) ? "Lila Linie: Nullmeridian." : "Der Nullmeridian liegt gerade hinten."][l]}`.trim();
const orientation: StudioLesson = {
	id: "gpg5-globus-karte",
	picture: globe,
	explore: {
		kind: "tune",
		controls: [
			{ id: "g", label: "Globus drehen", stops: TURNS.map(([, name]) => name), slider: true },
			{ id: "l", label: "Linie", stops: lines },
		],
		start: [3, 0],
		read: seenOn,
		goal: ([g, l]) => g === 0 && l === 1,
	},
	finalLook: "g0 l1 n",
	hook: "Dreh den Globus, bis du Deutschland siehst. Schalte dann den Äquator ein!",
	found: "Deutschland liegt nördlich vom *Äquator*, also auf der *Nordhalbkugel*.",
	pieces: [
		{
			title: "Zwei wichtige Linien",
			text: "Der *Äquator* teilt die Erde in Nord- und Südhalbkugel. Der *Nullmeridian* läuft vom Nordpol durch Greenwich bei London zum Südpol.",
			look: "g0 l2 n",
		},
		{
			title: "Rund oder flach",
			text: "Der *Globus* zeigt Formen und Größen der Erde ohne Verzerrung. Eine *Karte* ist flach. Eine Kugel lässt sich nicht ohne Fehler flach machen: Gebiete an den Polen wirken zu groß.",
			picture: flatMap,
		},
		{
			title: "Vier Himmelsrichtungen",
			text: "Auf fast allen Karten ist *Norden* oben. Draußen findest du Norden mit einem *Kompass*.",
			chips: [
				[c("fire", "Norden", "oben"), c("plain", "Osten", "rechts")],
				[c("plain", "Süden", "unten"), c("plain", "Westen", "links")],
			],
			picture: compass,
			look: "alle",
		},
	],
	rounds: [
		tune(
			"Zeig es am Globus",
			"Stell den Globus so ein, wie es verlangt ist.",
			[
				{ id: "g", label: "Globus drehen", stops: TURNS.map(([, name]) => name), slider: true },
				{ id: "l", label: "Linie", stops: lines },
			],
			[0, 0],
			seenOn,
			[
				["Zeig den Kontinent Südamerika.", ([g]) => g === 5, "Dreh weiter, bis das Land mit der langen Spitze im Süden vorne liegt."],
				["Zeig die Linie, die Nord und Süd trennt.", ([, l]) => l === 1, "Sie läuft waagerecht um die Mitte der Erde."],
				["Zeig die Linie durch Greenwich bei London.", ([g, l]) => l === 2 && [0, 1, 5].includes(g), "Sie läuft von Pol zu Pol. Europa muss zu sehen sein."],
			],
			"Du kannst den Globus lesen.",
		),
		place(
			"boxes",
			"Globus oder Karte?",
			"Worauf trifft das zu?",
			[
				["g", "Globus", "water"],
				["k", "Karte", "earth"],
				["b", "beide", "plain"],
			],
			[
				["zeigt die Erde ohne Verzerrung", "g", "Was hat dieselbe Form wie die Erde?"],
				["passt in die Hosentasche", "k", "Was lässt sich falten?"],
				["zeigt kleine Orte mit Straßen", "k", "Wo kann ein kleiner Ausschnitt groß gezeichnet werden?"],
				["zeigt den Äquator", "b", "Diese Linie findest du auf mehr als einem Hilfsmittel."],
				["macht die Antarktis viel zu groß", "k", "Fehler entstehen beim Flachmachen."],
			],
			"Der Globus zeigt das Ganze richtig, die Karte zeigt Einzelheiten.",
		),
		spot(
			"Geh nach dem Kompass",
			"Du stehst am Kompass. Tippe auf dein Ziel.",
			"0",
			[
				["n", 400, 74, "Turm oben", 44],
				["o", 672, 200, "See rechts", 50],
				["s", 400, 342, "Zelt unten", 44],
				["w", 110, 200, "Wald links", 60],
			],
			[
				["Geh nach Osten.", "o", "Osten liegt rechts, wenn Norden oben ist."],
				["Geh nach Süden.", "s", "Süden liegt dem N gegenüber."],
				["Geh nach Norden.", "n", "Die rote Nadel zeigt dorthin."],
				["Geh nach Westen.", "w", "Westen liegt dem Osten gegenüber."],
			],
			"Mit Kompass verläufst du dich nicht.",
			compass,
		),
	],
	tip: "Welche Linie läuft waagerecht um die Mitte der Erde?",
	slips: ["Der Nullmeridian teilt die Erde in Westen und Osten.", "Diese Grenze trennt nur zwei Kontinente."],
	practice: [
		choice("vorteil", "Was kann der Globus besser als eine Karte?", "Er zeigt die Erde ohne Verzerrung.", [["Er passt gefaltet in den Rucksack.", "Falten kannst du nur etwas Flaches."], ["Er zeigt jede Straße.", "Dafür ist er viel zu klein."]], "Er ist rund wie die Erde.", "Welche Form hat die Erde?"),
		tap("nord", "Auf welcher Halbkugel liegt Deutschland?", ["auf der Nordhalbkugel", "auf der Südhalbkugel", "genau auf dem Äquator"], [0], "Deutschland liegt nördlich des Äquators.", "Schau zurück ins Bild: Liegt Deutschland über oder unter der roten Linie?"),
	],
	bonus: [
		{ ...bonusType(
			"nordpfeil",
			"Auf diesem gedrehten Plan gehst du von A nach B. In welche Himmelsrichtung gehst du?",
			["Westen", "West", "W"],
			"Du gehst nach Westen. Der Nordpfeil zeigt nach rechts. Osten liegt dann unten und Westen oben.",
			"Dreh den Plan in Gedanken so, dass der Nordpfeil nach oben zeigt.",
		), diagram: turnMap },
		bonusTap(
			"greenwich",
			"Eine Schnur soll auf dem Globus genau den Nullmeridian zeigen. Welche zwei Bedingungen muss sie erfüllen?",
			["Sie führt durch Greenwich.", "Sie folgt dem Äquator.", "Sie verbindet beide Pole.", "Sie umrundet nur die Südhalbkugel."],
			[0, 2],
			"Der Nullmeridian verbindet Nordpol und Südpol und führt durch Greenwich. Den Äquator kreuzt er nur an einer Stelle.",
			"Eine Linie rund um die Erdmitte und eine Linie von Pol zu Pol haben verschiedene Aufgaben.",
		),
	],
	jobs: ["Erkläre einem jüngeren Kind den Äquator.", "Globus oder Karte für die Wanderung?"],
	starts: ["Der Äquator ist eine gedachte …", "Er teilt die Erde in …", "Deutschland liegt …"],
	topic: "Äquator, Nullmeridian und Kompass",
	note: "Der Äquator teilt die Erde in zwei Halbkugeln.",
};

const zones: StudioLesson = {
	id: "gpg5-klimazonen",
	picture: climate,
	explore: {
		kind: "tune",
		controls: [{ id: "a", label: "Reise vom Äquator zum Pol", stops: ["Tropen", "Subtropen", "gemäßigte Zone", "polare Zone"], slider: true }],
		start: [0],
		read: ([a]) =>
			[
				"Das ganze Jahr heiß, oft viel Regen. Die Strahlen treffen fast senkrecht auf.",
				"Heiße, trockene Sommer und milde Winter.",
				"Vier Jahreszeiten. Hier liegt Deutschland.",
				"Lange, eiskalte Winter. Die Strahlen treffen ganz flach auf.",
			][a],
		goal: ([a]) => a === 3,
	},
	finalLook: "a2",
	hook: "Reise vom Äquator zum Pol! Achte auf den roten Fleck, den die Sonne wärmt.",
	found: "Je flacher die Strahlen, desto *größer* der Fleck und desto *kälter* ist es.",
	pieces: [
		{
			title: "Steil oder flach",
			text: "Am Äquator treffen die Sonnenstrahlen fast senkrecht auf eine *kleine Fläche*: Es ist heiß. Zum Pol hin verteilt sich die Wärme auf eine *große Fläche*: Es wird kühler.",
			look: "a0",
		},
		{
			title: "Vier Gürtel um die Erde",
			text: "Gebiete mit ähnlichem Klima heißen *Klimazonen*. Sie liegen wie Gürtel um die Erde.",
			chips: [
				[c("fire", "Tropen", "am Äquator"), c("sun", "Subtropen", "danach")],
				[c("land", "gemäßigte Zone", "mit Deutschland"), c("water", "polare Zone", "an den Polen")],
			],
			picture: zoneMap,
			look: "de",
		},
		{
			title: "Wo die Grenzen liegen",
			text: "Ungefähre Grenzen sind die *Wendekreise* bei 23,5 Grad und die *Polarkreise* bei 66,5 Grad. Meere, Gebirge und Winde verschieben die Zonen.",
			chips: [[c("sun", "etwa 40 Grad", "vereinfacht: Subtropen bis")]],
			picture: zoneMap,
			look: "alle",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wetterberichte aus aller Welt",
			"Aus welcher Zone kommt der Bericht?",
			[
				["tr", "Tropen", "fire"],
				["su", "Subtropen", "sun"],
				["ge", "gemäßigte Zone", "land"],
				["po", "polare Zone", "water"],
			],
			[
				["Das ganze Jahr heiß, jeden Nachmittag Regen", "tr", "Hitze und Regen das ganze Jahr: Das passt zum Regenwald."],
				["Sommer heiß und trocken, Winter mild", "su", "So ist es am Mittelmeer."],
				["Im Herbst fallen die Blätter", "ge", "Wo gibt es vier deutliche Jahreszeiten?"],
				["Im Winter wird es monatelang kaum hell", "po", "Wo ist es am kältesten und dunkelsten?"],
			],
			"Alle Berichte sind zugestellt.",
		),
		spot(
			"Wo auf der Karte?",
			"Tippe auf den richtigen Gürtel.",
			"de",
			[
				["tr", 215, 224, "roter Gürtel am Äquator", 34, 60],
				["su", 440, 142, "gelber Gürtel nördlich davon", 19, 50],
				["ge", 560, 80, "grüner Gürtel", 26, 80],
				["po", 160, 30, "hellblauer Gürtel oben", 22, 70],
			],
			[
				["Hier wächst Regenwald.", "tr", "Such rund um die rote Linie."],
				["Hier liegen Eis und Schnee.", "po", "Such ganz nah am Pol."],
				["In diesem Gürtel liegt Deutschland.", "ge", "Der rote Punkt zeigt Deutschland."],
				["Hier liegen viele Wüsten wie die nördliche Sahara.", "su", "Der Gürtel liegt zwischen Rot und Grün."],
			],
			"Du findest alle Zonen.",
			zoneMap,
		),
		mixer(
			"Warum ist es am Pol so kalt?",
			"Baue die Erklärung.",
			["a0", "a1", "a2", "a3"],
			[
				["Am Pol treffen die Strahlen", [["ganz senkrecht", "Das ist am Äquator so."], ["sehr flach", "", true], ["gar nicht", "Im Sommer scheint dort sogar nachts die Sonne."]], "auf."],
				["Die Wärme verteilt sich auf", [["eine große Fläche", "", true], ["eine kleine Fläche", "Schau auf den roten Fleck im Bild."], ["das Meer allein", "Auch das Land bekommt Strahlen ab."]], "."],
				["Deshalb wird es dort", [["heiß", "Wenig Wärme auf viel Fläche: Was folgt daraus?"], ["nur im Sommer hell und warm", "Auch im Sommer bleibt es dort kühl."], ["nicht richtig warm", "", true]], "."],
			],
			"Winkel, Fläche, Wärme: Das ist die ganze Erklärung.",
		),
	],
	tip: "Wie viele Jahreszeiten erlebst du in Bayern?",
	slips: ["In den Tropen ist es das ganze Jahr heiß.", "Dort liegt fast immer Eis."],
	practice: [
		choice("aequator", "Warum ist es am Äquator so heiß?", "Die Sonnenstrahlen treffen fast senkrecht auf.", [["Der Äquator liegt höher.", "Auf Bergen wird es sogar kälter."], ["Dort scheinen zwei Sonnen.", "Es gibt nur eine Sonne."]], "Die Wärme bündelt sich auf eine kleine Fläche.", "Denk an den roten Fleck im ersten Bild."),
		tap("folge", "Tippe die Zone an, die direkt auf die Tropen folgt.", ["polare Zone", "Subtropen", "gemäßigte Zone"], [1], "Tropen, Subtropen, gemäßigte Zone, polare Zone.", "Der Name ist den Tropen ähnlich."),
	],
	bonus: [
		choice(
			"berg",
			"Warum stimmen die geraden Grenzen auf der Karte nicht genau?",
			"Meere, Gebirge und Winde verändern das Klima.",
			[["Es liegt am Wechsel von Tag und Nacht.", "Der ändert die Temperatur im Tageslauf. Klima beschreibt lange Zeiträume."], ["Die Karte zeigt nur das Wetter an einem Tag.", "Eine Klimakarte fasst viele Jahre zusammen."]],
			"Meere, Gebirge und Winde verändern das Klima vor Ort. Daher liegen die Grenzen der Klimazonen oft neben den geraden Linien im Modell.",
		),
		choice(
			"polreise",
			"Du reist im Zonenmodell vom Nordpol zum Äquator. Welche Linie überquerst du zuerst, und bei wie viel Grad?",
			"Den Polarkreis bei etwa 66,5 Grad",
			[["Den Wendekreis bei etwa 23,5 Grad", "Der Wendekreis liegt näher am Äquator. Du startest am Pol."], ["Den Polarkreis bei etwa 23,5 Grad", "Der Name stimmt. Prüfe, welche Gradzahl am Polarkreis steht."]],
			"Zuerst überquerst du den Polarkreis bei etwa 66,5 Grad. Er liegt näher am Nordpol als der Wendekreis bei etwa 23,5 Grad.",
		),
	],
	jobs: ["Warum ist es am Äquator wärmer als am Nordpol?", "Empfiehl einen warmen Ort für den Januar."],
	starts: ["Am Äquator treffen die Sonnenstrahlen …", "Am Nordpol …", "Deshalb …"],
	topic: "von den Tropen bis zum Eis",
	note: "Flache Strahlen wärmen weniger als steile.",
};

const reading: StudioLesson = {
	id: "gpg5-karten-lesen",
	picture: village,
	explore: {
		kind: "finds",
		spots: [
			{ id: "kirche", x: square("B1")[0], y: square("B1")[1], r: 34, label: "rotes Haus mit Kreuz", ask: "Rotes Haus mit Kreuz:", answer: "die *Kirche* im Feld B1" },
			{ id: "schule", x: square("C1")[0], y: square("C1")[1], r: 34, label: "lila Haus mit Fahne", ask: "Lila Haus mit Fahne:", answer: "die *Schule* im Feld C1" },
			{ id: "bahn", x: square("D4")[0], y: square("D4")[1], r: 34, label: "blaues Schild am Ende der schwarzen Linie", ask: "Blaues Schild:", answer: "der *Bahnhof* im Feld D4" },
			{ id: "see", x: square("A3")[0], y: square("A3")[1], r: 34, label: "blaue Fläche am Fluss", ask: "Blaue Fläche:", answer: "der *See* im Feld A3" },
			{ id: "wald", x: square("D2")[0], y: square("D2")[1] - 6, r: 34, label: "grüne Dreiecke", ask: "Grüne Dreiecke:", answer: "der *Wald* im Osten" },
		],
	},
	finalLook: "0 kirche schule bahn see wald",
	hook: "Das ist Lindenau. Was bedeuten die Zeichen? Tippe fünf an!",
	found: "Die *Legende* übersetzt Zeichen und Farben.",
	pieces: [
		{
			title: "Farben zeigen die Höhe",
			text: "Auf vielen Karten steht *Grün* für tiefes, flaches Land. *Gelb* und *Braun* bedeuten höheres Land und Gebirge. *Blau* ist Wasser. Der *Nordpfeil* zeigt nach Norden.",
			look: "0",
		},
		{
			title: "Der Maßstab",
			text: "Der *Maßstab* sagt, wie stark eine Karte verkleinert ist. Bei 1 : 100 000 ist 1 cm auf der Karte in Wirklichkeit 100 000 cm, also 1 km.",
			picture: ruler,
			look: "w0 m1",
		},
		{
			title: "Das Planquadrat",
			text: "Ein Gitter teilt die Karte in Felder. Nenne erst den Buchstaben der *Spalte*, dann die Zahl der *Zeile*: Die Kirche steht in *B1*.",
			look: "0 kirche",
		},
	],
	rounds: [
		place(
			"rows",
			"Orte in Lindenau",
			"In welchem Planquadrat liegt der Ort?",
			[
				["k", "Kirche", "fire"],
				["s", "Schule", "people"],
				["b", "Bahnhof", "water"],
				["w", "See", "water"],
			],
			[
				["B1", "k", "Sie steht in der obersten Zeile, rechts vom Fluss."],
				["C1", "s", "Sie steht gleich östlich neben der Kirche."],
				["D4", "b", "Er liegt am Ende der Bahnlinie, ganz unten rechts."],
				["A3", "w", "Er liegt in der Spalte ganz links."],
			],
			"Erst die Spalte, dann die Zeile. So findet jeder den Ort.",
		),
		tune(
			"Wie weit ist es wirklich?",
			"Miss den Weg und achte auf den Maßstab.",
			[
				{ id: "w", label: "Weg auf der Karte", stops: ["1 cm", "2 cm", "3 cm", "4 cm", "5 cm", "6 cm"], slider: true },
				{ id: "m", label: "Maßstab", stops: ["1 : 25 000", "1 : 100 000"] },
			],
			[0, 0],
			([w, m]) => `${w + 1} cm auf der Karte sind in Wirklichkeit ${m ? `${w + 1} km` : `${(w + 1) * 250} m`}.`,
			[
				["Stell 5 km bei 1 : 100 000 ein.", ([w, m]) => m === 1 && w === 4, "Bei diesem Maßstab ist 1 cm genau 1 km."],
				["Stell 1000 m bei 1 : 25 000 ein.", ([w, m]) => m === 0 && w === 3, "Hier ist 1 cm nur 250 m. Wie oft passt das in 1000 m?"],
				["Die Karte zeigt 2 cm. In Wirklichkeit sind es 2 km.", ([w, m]) => m === 1 && w === 1, "Bei welchem Maßstab ist 1 cm so viel wie 1 km?"],
			],
			"Du kannst Karten in Kilometer übersetzen.",
			{ picture: ruler },
		),
		place(
			"boxes",
			"Wer hilft weiter?",
			"Welcher Teil der Karte beantwortet die Frage?",
			[
				["le", "Legende", "land"],
				["ma", "Maßstab", "sun"],
				["no", "Nordpfeil", "fire"],
				["gi", "Gitter", "water"],
			],
			[
				["Was bedeutet das grüne Dreieck?", "le", "Hier brauchst du die Bedeutung eines Zeichens."],
				["Wie weit ist es zum See?", "ma", "Hier geht es um eine Entfernung."],
				["Wo ist Norden?", "no", "Hier geht es um eine Himmelsrichtung."],
				["In welchem Feld liegt die Schule?", "gi", "Gesucht sind ein Buchstabe und eine Zahl."],
			],
			"Vier Helfer, vier Fragen: Du liest die Karte wie ein Profi.",
		),
	],
	tip: "Erinnere dich: Was stand neben den Zeichen im Kasten?",
	slips: ["Das Alter steht höchstens klein am Rand.", "Der Name des Zeichners erklärt keine Zeichen."],
	practice: [
		type("feld", "Spalte B, Zeile 1: Wie heißt das Planquadrat?", ["B1", "B 1"], "Erst der Buchstabe, dann die Zahl: B1.", "Schreib erst die Spalte, dann die Zeile."),
		choice("massstab", "Was sagt dir der Maßstab?", "wie stark die Karte verkleinert ist", [["wie teuer die Karte war", "Der Maßstab hat nichts mit Geld zu tun."], ["wo Norden liegt", "Dafür gibt es den Nordpfeil."]], "Mit dem Maßstab berechnest du echte Entfernungen.", "Denk an das Lineal auf der Karte."),
	],
	bonus: [
		bonusType(
			"strecke",
			"Maßstab 1 : 100 000. Der Radweg ist auf der Karte 7 cm lang. Wie viele Kilometer sind das?",
			["7", "7 km", "7 Kilometer", "sieben", "sieben Kilometer"],
			"Auf dieser Karte steht 1 cm für 1 km. Der 7 cm lange Radweg ist also 7 km lang.",
			"Wandle zuerst 100 000 cm in Kilometer um.",
		),
		{ ...choice(
			"relief",
			"Wo steigt der Weg von tiefem Land über eine mittlere Höhe in die Berge? Lies die Farben wie in der Lektion.",
			"Von A über B nach C",
			[["Von C über B nach A", "Auf dieser Strecke startest du schon hoch oben."], ["Von B über A nach C", "Prüfe, ob der erste Teil des Weges abwärts führt."]],
			"Von A über B nach C geht es bergauf. Grün steht hier für tiefes Land, Gelb für mittlere Höhen und Braun für die Berge.",
		), diagram: reliefMap },
	],
	jobs: ["Beschreibe den Weg vom Bahnhof zur Kirche.", "Ist der See wirklich winzig?"],
	starts: ["Ich starte am Bahnhof im Feld …", "Dann gehe ich nach …", "Die Kirche steht …"],
	topic: "Legende, Maßstab und Planquadrat",
	note: "Legende, Maßstab und Gitter machen Karten lesbar.",
};

export const PLANET: StudioLesson[] = [solar, birth, seven, orientation, zones, reading];
