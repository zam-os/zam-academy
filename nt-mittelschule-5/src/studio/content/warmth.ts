// Lernbereich 2, first part: day and night, the year, energy from the sun,
// measuring temperature, and how heat makes things grow and travels on.
import { curve, joint } from "../scenes/bonus";
import {
	bowls,
	bridge,
	camp,
	DEGREES,
	grow,
	MARKS,
	pot,
	scale,
	spoons,
	thermos,
} from "../scenes/heat";
import { dayNight, HALVES, SEASONS, seasonAt, seasons, solar } from "../scenes/sun";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mixer, place, spot, tap, tune, type } from "./make";

const turning: StudioLesson = {
	id: "nt5-tag-und-nacht",
	picture: dayNight,
	explore: {
		kind: "slide",
		from: "6 Uhr",
		to: "3 Uhr nachts",
		label: "Uhrzeit in Bayern",
		stops: [
			"*6 Uhr*: Bayern dreht sich aus dem Schatten ins Licht.",
			"*9 Uhr*: Bayern liegt auf der hellen Seite.",
			"*12 Uhr*: Bayern zeigt zur Sonne. Sie steht am höchsten.",
			"*15 Uhr*: Bayern dreht sich weiter nach Osten.",
			"*18 Uhr*: Bayern dreht sich in den Schatten.",
			"*21 Uhr*: Es ist dunkel. Die Sonne leuchtet trotzdem weiter.",
			"*0 Uhr*: Bayern zeigt von der Sonne weg. Mitternacht!",
			"*3 Uhr*: Bald kommt Bayern wieder ins Licht.",
		],
		goal: 6,
	},
	finalLook: "2",
	hook: "Dreh die Erde! Beobachte die rote Nadel in Bayern und den *Himmel* darüber.",
	found: "Nicht die Sonne wandert. *Die Erde dreht sich* und nimmt uns mit.",
	pieces: [
		{
			title: "Eine Drehung in 24 Stunden",
			text: "Die Erde ist eine Kugel. Sie dreht sich in *24 Stunden* einmal um ihre eigene *Achse*, von Westen nach Osten.",
			look: "frei",
		},
		{
			title: "Tag und Nacht zugleich",
			text: "Die Sonne beleuchtet immer nur *eine Hälfte* der Erde: Dort ist *Tag*. Die andere Hälfte liegt im *eigenen Schatten*: Dort ist *Nacht*.",
			look: "frei",
		},
		{
			title: "Warum die Sonne „aufgeht“",
			text: "Wir drehen uns nach Osten mit. Darum taucht die Sonne morgens im *Osten* auf, steht mittags hoch und verschwindet abends im *Westen*.",
			look: "0",
		},
	],
	rounds: [
		spot(
			"Wie spät ist es dort?",
			"Die Erde dreht sich in Pfeilrichtung. Tippe auf den passenden Ort.",
			"frei",
			[["mittag", ...HALVES.mittag, "Ort ganz links, der Sonne zugewandt", 32], ["nacht", ...HALVES.nacht, "Ort ganz rechts, auf der dunklen Seite", 32], ["abend", ...HALVES.abend, "Ort vorn in der Mitte, an der Schattengrenze", 32], ["morgen", ...HALVES.morgen, "Ort oben hinter dem Nordpol, an der Schattengrenze", 32]],
			[
				["Hier ist gerade Mittag.", "mittag", "Mittags zeigt der Ort genau zur Sonne."],
				["Hier ist Mitternacht.", "nacht", "Um Mitternacht zeigt der Ort genau von der Sonne weg."],
				["Hier geht gerade die Sonne unter.", "abend", "Der Pfeil führt diesen Ort aus dem Licht in den Schatten."],
				["Hier geht gerade die Sonne auf.", "morgen", "Dieser Ort kommt aus dem Schatten zurück ins Licht."],
			],
			"Du liest die Uhrzeit am Globus ab!",
		),
		place(
			"boxes",
			"Tag, Nacht oder dazwischen?",
			"Du beleuchtest einen Globus mit einer Lampe. Sortiere!",
			[["tag", "Tagseite", "light"], ["nacht", "Nachtseite", "cold"], ["rand", "Schattengrenze", "heat"]],
			[
				["Das Licht trifft steil auf diesen Kontinent.", "tag", "Licht gibt es nur auf der Seite der Lampe."],
				["Der Ort zeigt genau zur Lampe.", "tag", "Dort ist gerade Mittag."],
				["Der Ort liegt im Schatten der Kugel.", "nacht", "Der eigene Schatten der Erde ist unsere Nacht."],
				["Eine Stadt dreht sich gerade ins Licht.", "rand", "Hier beginnt der Morgen."],
				["Eine Stadt wandert in den Schatten.", "rand", "Hier beginnt der Abend."],
			],
			"Morgen und Abend liegen genau an der Grenze.",
		),
		mixer(
			"Tarek erklärt es Mila",
			"Wähle die richtigen Wörter.",
			["4", "4", "5", "6"],
			[
				["Abends geht die Sonne nicht aus,", [["wir drehen uns von ihr weg", "", true], ["sie versteckt sich hinter dem Mond", "Der Mond hat mit der Nacht nichts zu tun."]], "."],
				["Eine ganze Drehung dauert", [["24 Stunden", "", true], ["12 Stunden", "Das ist nur eine halbe Drehung."], ["ein Jahr", "So lange braucht die Erde um die Sonne."]], "."],
				["Nacht ist", [["der Schatten der Erde", "", true], ["der Schatten einer Wolke", "Eine Wolke ist viel zu klein dafür."]], "."],
			],
			"So versteht es auch deine kleine Schwester!",
		),
	],
	tip: "Die Rückseite zeigt genau von der Sonne weg.",
	slips: ["Die Sonne beleuchtet immer nur eine Hälfte der Kugel.", "Winter hat mit der Drehung in 24 Stunden nichts zu tun."],
	practice: [
		type("stunden", "Wie viele Stunden braucht die Erde für eine Drehung um sich selbst?", ["24", "24 Stunden", "vierundzwanzig"], "In 24 Stunden dreht sich die Erde einmal um ihre Achse.", "So lang sind ein Tag und eine Nacht zusammen."),
		choice("osten", "In welcher Himmelsrichtung geht die Sonne auf?", "im Osten", [["im Westen", "Dort geht sie abends unter."], ["im Norden", "Dort sehen wir sie in Bayern mittags nie."]], "Wir drehen uns nach Osten, also kommt sie dort zuerst in Sicht.", "Wohin dreht sich die Erde?"),
	],
	bonus: [
		choice(
			"globus",
			"Im Modell dreht sich ein markierter Ort aus dem Licht der Lampe in den Schatten. Welche Tageszeit beginnt dort gerade?",
			"Der Abend",
			[["Der Morgen", "Am Morgen käme die Markierung aus dem Schatten ins Licht."], ["Der Mittag", "Mittags liegt der Ort noch auf der beleuchteten Seite."]],
			"Der Abend beginnt, weil sich der Ort aus dem Licht in den Schatten dreht. Für die Menschen dort geht die Sonne unter.",
		),
		bonusTap(
			"himmel",
			"Ein Kind sieht die Sonne über den Himmel nach Westen wandern. Welche zwei Aussagen erklären den Eindruck im Modell?",
			["Die Sonne kreist jeden Tag um die Erde.", "Die Erdachse kippt am Abend nach Westen.", "Die Erde dreht sich nach Osten.", "Wir drehen uns mit der Erde mit."],
			[2, 3],
			"Die Erde dreht sich nach Osten und wir drehen uns mit ihr mit. Deshalb sieht es für uns so aus, als wandere die Sonne nach Westen.",
			"Denke an die Person auf der Erdkugel. Bewegt sich ihr Standort im Modell?",
		),
	],
	jobs: ["Erkläre einem Kind: Warum wird es Nacht?", "Warum ist es in Tokio schon dunkel?"],
	starts: ["Die Sonne leuchtet immer, aber …", "Am Abend dreht sich Bayern …", "Auf der anderen Seite …"],
	topic: "die Erde dreht sich in 24 Stunden",
	note: "Nacht ist der Schatten der Erde.",
};

const YEAR: Control[] = [
	{ id: "m", label: "Monat", stops: SEASONS.map(([month]) => month) },
	{ id: "h", label: "Ort", stops: ["Bayern", "Argentinien"] },
];
const readYear = ([month, place]: number[]): string => {
	const { name, high, day } = seasonAt(month, place);
	return `${SEASONS[month][0]} in ${place ? "Südargentinien" : "Bayern"}: *${name}*. Mittagssonne ${high}° hoch, ${day} Stunden hell.`;
};
const year: StudioLesson = {
	id: "nt5-jahreszeiten",
	picture: seasons,
	explore: {
		kind: "tune",
		controls: YEAR,
		start: [0, 0],
		read: readYear,
		goal: ([month, place]) => month === 3 && place === 1,
	},
	finalLook: "m1 h0",
	hook: "Schick die Erde um die Sonne! Findest du einen Ort, der im *Dezember* Sommer hat?",
	found: "Im Dezember hat der *Süden* Sommer. Schuld ist die *schräge Erdachse*.",
	pieces: [
		{
			title: "Einmal um die Sonne",
			text: "In *365 Tagen* wandert die Erde einmal um die Sonne: Das ist ein *Jahr*. Ihre Achse steht dabei immer gleich schräg, um etwa *23,5°* geneigt.",
			look: "m0 h0",
		},
		{
			title: "Juni: zur Sonne geneigt",
			text: "Unsere *Nordhalbkugel* neigt sich zur Sonne hin. Mittags fallen die Strahlen *steil* ein und wärmen stark. Etwa *16 Stunden* ist es hell: Sommer.",
			look: "m1 h0",
		},
		{
			title: "Dezember: weggeneigt",
			text: "Jetzt fallen die Strahlen *flach* ein und verteilen sich auf viel Boden. Nur etwa *8 Stunden* ist es hell: Winter. Auf der Südhalbkugel ist es umgekehrt.",
			look: "m3 h0",
		},
	],
	rounds: [
		tune(
			"Reise durch das Jahr",
			"Stell Monat und Ort passend ein.",
			YEAR,
			[2, 0],
			readYear,
			[
				["In Bayern ist es 16 Stunden hell.", ([m, h]) => m === 1 && !h, "Die längsten Tage haben wir, wenn der Norden zur Sonne geneigt ist."],
				["In Argentinien liegt Schnee.", ([m, h]) => m === 1 && h === 1, "Dort ist Winter, wenn bei uns Sommer ist."],
				["In Bayern fallen die Strahlen ganz flach ein.", ([m, h]) => m === 3 && !h, "Such den Monat, in dem der Norden von der Sonne weggeneigt ist."],
			],
			"Du steuerst die Jahreszeiten!",
		),
		place(
			"boxes",
			"Juni oder Dezember?",
			"Was gilt wann in Bayern?",
			[["jun", "Juni", "light"], ["dez", "Dezember", "cold"]],
			[
				["Der Norden neigt sich zur Sonne.", "jun", "Dann ist bei uns Sommer."],
				["Die Mittagssonne steht hoch.", "jun", "Steile Strahlen wärmen stark."],
				["Der Tag ist etwa 16 Stunden lang.", "jun", "Denk an die langen hellen Abende."],
				["Die Strahlen verteilen sich auf viel Boden.", "dez", "Das passiert, wenn sie flach einfallen."],
				["In Australien ist Hochsommer.", "dez", "Der Süden hat die umgekehrte Jahreszeit."],
				["Nur etwa 8 Stunden ist es hell.", "dez", "Denk an den dunklen Schulweg."],
			],
			"Neigung, Sonnenhöhe und Tageslänge gehören zusammen.",
		),
		mixer(
			"Was ist der wahre Grund?",
			"Viele glauben, im Sommer sei die Sonne näher. Stell es richtig!",
			null,
			[
				["Jahreszeiten entstehen durch", [["die schräge Erdachse", "", true], ["den Abstand zur Sonne", "Dann hätten Norden und Süden gleichzeitig Sommer."]], ""],
				["und durch", [["den Weg der Erde um die Sonne", "", true], ["die Drehung in 24 Stunden", "Daraus entstehen Tag und Nacht."]], "."],
				["Im Sommer fallen die Strahlen", [["steiler ein", "", true], ["flacher ein", "Flache Strahlen verteilen ihre Wärme auf viel Boden."]], "."],
			],
			"Achse und Umlauf zusammen machen das Jahr bunt.",
		),
	],
	tip: "Es sind zwei Dinge zusammen: ein Weg und etwas Schiefes.",
	slips: ["Die Erde dreht sich das ganze Jahr gleich schnell.", "Die Sonne ist im Winter genauso heiß."],
	practice: [
		choice("jahr", "Wie lange braucht die Erde für einen Weg um die Sonne?", "365 Tage", [["24 Stunden", "So lange dauert eine Drehung um sich selbst."], ["30 Tage", "Das ist ungefähr ein Monat."]], "Ein Umlauf dauert ein Jahr, also 365 Tage.", "Wie viele Tage hat ein Jahr?"),
		tap("sommer", "Was gehört zum Sommer in Bayern?", ["steile Strahlen", "kurze Tage", "Norden zur Sonne geneigt", "hohe Mittagssonne"], [0, 2, 3], "Im Sommer sind die Tage lang.", "Nur eines passt zum Winter."),
	],
	bonus: [
		bonusType(
			"lichtzeit",
			"Im Modell ist es in Bayern im Juni 16 Stunden und im Dezember 8 Stunden hell. Um wie viele Stunden ist die Nacht im Dezember länger? Beide Tage haben 24 Stunden.",
			["8", "acht", "8 Stunden", "acht Stunden", "8 h"],
			"Im Juni bleiben von 24 Stunden noch 8 Stunden Nacht. Im Dezember sind es 16 Stunden Nacht. Die Dezembernacht ist also 8 Stunden länger.",
			"Ziehe für jeden Monat die hellen Stunden von 24 ab. Vergleiche dann die beiden Nächte.",
		),
		bonusTap(
			"sueden",
			"In Bayern sind im Dezember die Tage kurz. Was passt dann zu einem Ort weit südlich des Äquators, etwa in Südafrika? Wähle zwei.",
			["Dort ist Sommer.", "Dort sind die Tage besonders kurz.", "Die Strahlen treffen flacher ein als dort im Juni.", "Die Südhalbkugel ist zur Sonne geneigt."],
			[0, 3],
			"Die Südhalbkugel ist im Dezember zur Sonne geneigt. Dort ist Sommer, weil das Licht steiler einfällt und die Tage länger sind.",
			"Die Erdachse behält ihre Neigung. Wenn sich der Norden von der Sonne wegneigt, was geschieht im Süden?",
		),
	],
	jobs: ["Vergleiche Juni und Dezember in Bayern.", "Ist an Weihnachten auf der ganzen Welt Winter?"],
	starts: ["Im Juni neigt sich …", "Die Mittagssonne steht …", "Im Dezember dagegen …"],
	topic: "warum es Sommer und Winter gibt",
	note: "Die Achse steht immer schräg.",
};

const ENERGY: Control[] = [
	{ id: "s", label: "Wolke", stops: ["vor der Sonne", "weitergezogen"] },
	{ id: "z", label: "Solarzelle", stops: ["weggedreht", "zur Sonne"] },
	{ id: "k", label: "Kabel", stops: ["ab", "angesteckt"] },
];
const readEnergy = ([s, z, k]: number[]): string => {
	if (!s) return "Die Wolke hält das Licht ab. Der Ventilator *steht*.";
	if (!z) return "Das Licht trifft die Solarzelle kaum. Der Ventilator *steht*.";
	if (!k) return "Die Solarzelle macht Strom, aber er kommt nicht an. Der Ventilator *steht*.";
	return "Licht wird Strom, Strom wird Bewegung: *Der Ventilator läuft!*";
};
const energy: StudioLesson = {
	id: "nt5-sonne-energiequelle",
	picture: solar,
	explore: {
		kind: "tune",
		controls: ENERGY,
		start: [0, 0, 0],
		read: readEnergy,
		goal: ([s, z, k]) => s + z + k === 3,
	},
	finalLook: "s1 z1 k1 kette",
	hook: "Es ist heiß! Bring den *Ventilator* nur mit Sonnenlicht zum Laufen.",
	found: "Die Sonne liefert *Energie*. Technik wandelt sie um.",
	pieces: [
		{
			title: "Aus Licht wird Strom",
			text: "Die Sonne schickt *Strahlungsenergie*. *Solarzellen* wandeln sie direkt in *elektrische Energie* um. Im Ventilator wird daraus *Bewegungsenergie*.",
			look: "s1 z1 k1 kette",
		},
		{
			title: "Licht auf einen Punkt",
			text: "Eine *Sammellinse* oder ein *Hohlspiegel* bündelt Sonnenlicht. Im *Brennpunkt* wird Holz so heiß, dass es brennt! Im Sonnenofen von *Mont-Louis* schmelzen so sogar Metalle.",
			look: "linse",
		},
		{
			title: "Warmes Wasser vom Dach",
			text: "Dunkle *Sonnenkollektoren* wandeln Strahlungsenergie in *Wärmeenergie* um. Damit wird Duschwasser warm. Das heißt *Solarthermie*.",
			look: "dusche",
		},
	],
	rounds: [
		place(
			"boxes",
			"Was wird aus der Energie?",
			"Sortiere nach der Umwandlung.",
			[["w", "Strahlung → Wärme", "heat"], ["e", "Strahlung → Strom", "cold"], ["b", "Strom → Bewegung", "safe"]],
			[
				["Hohlspiegel erhitzt einen Tiegel", "w", "Was wird im Brennpunkt sehr groß?"],
				["schwarzer Schlauch in der Sonne", "w", "Das Wasser darin wird warm."],
				["Solarzelle auf dem Schuldach", "e", "Sie lädt zum Beispiel einen Akku."],
				["Solarzelle im Taschenrechner", "e", "Der Rechner braucht Strom."],
				["Motor dreht Räder", "b", "Hier ist die Sonne nicht mehr direkt beteiligt."],
				["Ventilator läuft", "b", "Der Strom ist schon da. Was entsteht?"],
			],
			"Energie verschwindet nicht, sie wird umgewandelt.",
		),
		place(
			"steps",
			"Das Solarauto",
			"Verfolge die Energie von der Sonne bis zum Rad.",
			[["s1", "1.", "light"], ["s2", "2.", "cold"], ["s3", "3.", "cold"], ["s4", "4.", "tool"], ["s5", "5.", "safe"]],
			[
				["Die Sonne strahlt.", "s1", "Hier kommt die Energie her."],
				["Licht trifft die Solarzelle.", "s2", "Das Licht muss erst ankommen."],
				["Strom fließt durch das Kabel.", "s3", "Was liefert die Solarzelle?"],
				["Der Motor dreht sich.", "s4", "Er braucht den Strom."],
				["Das Auto fährt.", "s5", "Das ist das Ziel der Kette."],
			],
			"Eine ganze Energiekette!",
		),
		mixer(
			"Die Lupe im trockenen Gras",
			"Warum darf eine Lupe nicht in der Sonne liegen bleiben?",
			["s1 z1 k0", "s1 z1 k0", "s1 z1 k0", "linse"],
			[
				["Die Lupe", [["bündelt das Licht", "", true], ["kühlt das Gras", "Fühl mal unter der Lupe: Es wird heiß."]], "."],
				["Im Brennpunkt entsteht viel", [["Wärme", "", true], ["Strom", "Strom entsteht nur in der Solarzelle."]], "."],
				["Trockenes Gras kann", [["brennen", "", true], ["schmelzen", "Gras schmilzt nicht. Es fängt Feuer."]], "."],
			],
			"Versuche mit der Lupe machst du nur mit Erwachsenen. Nie auf Haut oder Augen!",
		),
	],
	tip: "Was geht in die Solarzelle hinein? Und was kommt heraus?",
	slips: ["Das wäre genau die umgekehrte Richtung.", "Aus Wärme wird kein Wasser."],
	practice: [
		choice("kollektor", "Was macht ein dunkler Sonnenkollektor auf dem Dach?", "Er erwärmt Wasser.", [["Er macht Strom.", "Das macht die Solarzelle."], ["Er kühlt das Haus.", "Dunkle Flächen werden in der Sonne heiß."]], "Der Kollektor wandelt Strahlungsenergie in Wärmeenergie um.", "Denk an die Dusche im Bild."),
		tap("buendeln", "Womit kannst du Sonnenlicht bündeln?", ["Sammellinse", "Hohlspiegel", "Fensterscheibe", "Lupe"], [0, 1, 3], "Eine flache Scheibe lässt das Licht nur durch.", "Eine Lupe ist auch eine Sammellinse."),
	],
	bonus: [
		bonusType(
			"ventilator",
			"Mia zeichnet die Energiekette eines Solarventilators. Was schreibt sie nach der elektrischen Energie auf? Nenne die Energieform des drehenden Propellers.",
			["Bewegungsenergie", "Bewegung", "kinetische Energie"],
			"Der Motor nutzt die elektrische Energie zum Drehen. Im laufenden Propeller steckt deshalb Bewegungsenergie.",
			"Was verändert sich am Propeller, wenn der Motor Strom bekommt?",
		),
		bonusTap(
			"sonnenofen",
			"Ein Sonnenofen in Mont-Louis kann Metall schmelzen. Welche zwei Erklärungen passen zusammen?",
			["Spiegel lenken viele Strahlen auf eine kleine Stelle.", "Die Spiegel verteilen das Licht über eine größere Fläche.", "Dort wird Strahlungsenergie zu Wärmeenergie.", "Eine Solarzelle muss zuerst Strom erzeugen."],
			[0, 2],
			"Spiegel bündeln viele Strahlen auf einer kleinen Stelle. Dort wird Strahlungsenergie zu Wärmeenergie. So wird das Metall sehr heiß.",
			"Vergleiche die Wirkung des Spiegels mit der einer Solarzelle.",
		),
	],
	jobs: ["Wie bündelst du Sonnenlicht? Und was ist gefährlich?", "Verfolge die Energie im Solarboot."],
	starts: ["Eine Sammellinse …", "Im Brennpunkt …", "Gefährlich ist, dass …"],
	topic: "Strom und Wärme aus Sonnenlicht",
	note: "Licht wird Strom, Strom wird Bewegung.",
};

const measure: StudioLesson = {
	id: "nt5-temperaturskala-thermometer",
	picture: bowls,
	explore: {
		kind: "beats",
		calls: ["Hände eintauchen", "Beide in die Mitte", "Thermometer holen"],
		captions: [
			"Links ist eiskaltes Wasser, rechts warmes, in der Mitte lauwarmes.",
			"Eine Hand wird kalt, die andere warm. Warte kurz …",
			"Dasselbe Wasser! Die kalte Hand spürt es *warm*, die warme Hand *kühl*.",
			"Das Thermometer lässt sich nicht täuschen: *25 °C*.",
		],
	},
	finalLook: "3",
	hook: "Kann man seinen Händen trauen? Probier den Versuch mit den *drei Schalen*!",
	found: "Die Haut spürt nur *Unterschiede*. Ein Thermometer *misst*.",
	pieces: [
		{
			title: "Das Gefühl täuscht",
			text: "Ob sich etwas warm anfühlt, hängt davon ab, ob deine Hand *vorher* warm oder kalt war. Darum brauchen alle dieselbe *Skala*.",
			look: "2",
		},
		{
			title: "Zwei feste Punkte",
			text: "Die *Celsiusskala* hat zwei *Fixpunkte*: *0 °C* bei schmelzendem Eis und *100 °C* bei kochendem Wasser auf Meereshöhe.",
			picture: scale,
			look: "t5",
		},
		{
			title: "Für jeden Zweck eines",
			text: "Drei Arten von Thermometern:",
			chips: [
				[c("cold", "Zimmer, Wasserbad", "Flüssigkeit"), c("heat", "Backofen, Heizung", "Bimetall")],
				[c("body", "35 °C bis 42 °C, ganz genau", "Fieber")],
			],
			look: "3",
		},
	],
	rounds: [
		tune(
			"Stell die Temperatur ein",
			"Wie warm ist es? Schieb die rote Säule an die richtige Stelle.",
			[{ id: "t", label: "Temperatur", stops: MARKS.map((t) => `${t} °C`.replace("-", "−")), slider: true }],
			[4],
			([t]) => ["*−10 °C*: ein kalter Wintertag.", "*0 °C*: Eis schmilzt.", "*20 °C*: angenehm im Zimmer.", "*37 °C*: so warm ist dein Körper innen.", "*60 °C*: heißer Kakao. Vorsicht!", "*100 °C*: Wasser kocht."][t],
			[
				["Eis beginnt zu schmelzen.", ([t]) => t === 1, "Das ist der untere Fixpunkt der Celsiusskala."],
				["Wasser kocht.", ([t]) => t === 5, "Das ist der obere Fixpunkt der Celsiusskala."],
				["So warm ist ein gesunder Mensch.", ([t]) => t === 3, "Das Fieberthermometer zeigt ungefähr 37 °C."],
			],
			"0 °C und 100 °C sind die beiden Fixpunkte.",
			{ picture: scale },
		),
		place(
			"boxes",
			"Welches Thermometer?",
			"Ordne zu.",
			[["f", "Fieberthermometer", "body"], ["l", "Flüssigkeit", "cold"], ["b", "Bimetall", "heat"]],
			[
				["Hat das Kind 38,4 °C?", "f", "Hier zählt jeder Zehntelgrad um 37 °C."],
				["Wie warm ist die Klasse?", "l", "Für Zimmertemperatur reicht ein einfaches Röhrchen."],
				["Wasserbad von 15 °C bis 70 °C", "l", "Das Röhrchen verträgt diese Temperaturen."],
				["Backofen mit 200 °C", "b", "Glas mit Alkohol wäre hier gefährlich."],
				["heißes Heizungsrohr", "b", "Gesucht ist das robuste aus Metall."],
			],
			"Das richtige Thermometer für jeden Zweck.",
		),
		mixer(
			"Warum nicht einfach fühlen?",
			"Nele kommt vom Schneeballwerfen, Tarek saß drinnen. Beide fassen dieselbe Heizung an.",
			null,
			[
				["Nele findet sie", [["sehr heiß", "", true], ["kalt", "Ihre Hände sind eiskalt. Wie wirkt dann Wärme?"]], "."],
				["Tarek findet sie", [["nur warm", "", true], ["eiskalt", "Eine Heizung ist wärmer als seine Hände."]], "."],
				["Die Heizung hat", [["für beide dieselbe Temperatur", "", true], ["zwei Temperaturen", "Es ist dieselbe Heizung zur selben Zeit."]], "."],
			],
			"Nur ein Thermometer zeigt für alle denselben Wert.",
		),
	],
	tip: "Denk an den Versuch: Was sagt die kalte Hand, was die warme?",
	slips: ["Hände messen keine Grade. Sie vergleichen nur.", "Lauwarmes Wasser spürst du sehr wohl."],
	practice: [
		choice("null", "Was geschieht bei 0 °C?", "Eis schmilzt.", [["Wasser kocht.", "Das passiert bei 100 °C."], ["Der Mensch hat Fieber.", "Fieber beginnt über 38 °C."]], "Schmelzendes Eis legt den Fixpunkt 0 °C fest.", "Denk an einen Eiswürfel im Glas."),
		type("kochen", "Bei wie viel Grad Celsius kocht Wasser auf Meereshöhe?", ["100", "100 °C", "100°C", "100 Grad", "hundert"], "Kochendes Wasser legt den Fixpunkt 100 °C fest.", "Es ist der obere Fixpunkt der Skala."),
	],
	bonus: [
		{ ...bonusType(
			"kurve",
			"Das Diagramm zeigt die Temperatur an einem Morgen. Um wie viele Grad steigt sie zwischen 8 Uhr und 10 Uhr?",
			["6", "6 Grad", "6 °C", "6°C", "sechs", "sechs Grad"],
			"Um 8 Uhr sind es 12 °C und um 10 Uhr 18 °C. Die Temperatur steigt also um 6 Grad. Der erste Messpunkt um 6 Uhr gehört nicht zu diesem Zeitraum.",
			"Lies erst die Uhrzeiten unten ab. Welcher Temperaturwert steht links auf der Höhe jedes Punktes?",
		), diagram: curve },
		bonusTap(
			"messgeraet",
			"Die Klasse untersucht, welches Thermometer wofür gebaut ist. Welche zwei Zuordnungen passen zu den Geräten aus der Lektion?",
			["Wasserbad bei 20 °C und Fieberthermometer", "Backofen und robustes Bimetallthermometer", "Zimmer und Flüssigkeitsthermometer", "Backofen und digitales Fieberthermometer"],
			[1, 2],
			"Das robuste Bimetallthermometer passt zum Backofen, das Flüssigkeitsthermometer zum Zimmer. Das Fieberthermometer misst nur in einem engen Bereich um die Körpertemperatur.",
			"Prüfe besonders, welchen Temperaturbereich das Fieberthermometer abdeckt.",
		),
	],
	jobs: ["Warum reicht die Hand auf der Stirn nicht?", "Warum passen die beiden Thermometer nicht?"],
	starts: ["Meine Haut merkt nur …", "Ein Beispiel ist …", "Ein Thermometer dagegen …"],
	topic: "drei Schalen und eine Skala",
	note: "Hände täuschen sich, Thermometer nicht.",
};

const THINGS = ["Die Flüssigkeit", "Der Metallstreifen", "Der Ballon"];
const HEATING: Control[] = [
	{ id: "g", label: "Gegenstand", stops: ["Thermometer", "Bimetall", "Luftballon"] },
	{ id: "t", label: "Heizplatte", stops: DEGREES.map((t) => `${t} °C`), slider: true },
];
const readGrow = ([g, t]: number[]): string =>
	[
		["steht tief.", "steigt ein Stück.", "steigt weiter.", "steht ganz oben!"],
		["ist gerade.", "biegt sich ein wenig.", "biegt sich mehr.", "ist stark gebogen!"],
		["ist schlaff.", "richtet sich auf.", "wird größer.", "ist prall!"],
	][g][t].replace(/^/, `${THINGS[g]} `) +
	["", " Die Teilchen bewegen sich schneller.", " Die Teilchen brauchen mehr Platz.", " Die Teilchen sind schnell und weit auseinander."][t];
const SEASON: Control[] = [{ id: "t", label: "Jahreszeit", stops: ["Winter", "Frühling", "Sommer"] }];
const growing: StudioLesson = {
	id: "nt5-waermeausdehnung",
	picture: grow,
	explore: {
		kind: "tune",
		controls: HEATING,
		start: [0, 0],
		read: readGrow,
		goal: ([g, t]) => g === 2 && t === 3,
	},
	finalLook: "g2 t3",
	hook: "Dreh die Heizplatte auf! Schaffst du es, dass der *Luftballon* prall wird?",
	found: "Wärme lässt Stoffe *wachsen*: Sie brauchen mehr Platz.",
	pieces: [
		{
			title: "Warm heißt: mehr Platz",
			text: "Fast alle Stoffe *dehnen sich aus*, wenn sie warm werden. Kühlen sie ab, *ziehen sie sich zusammen*. Das gilt für fest, flüssig und Gas.",
			look: "g2 t3",
		},
		{
			title: "Was die Teilchen tun",
			text: "In der Wärme bewegen sich die *Teilchen* schneller. Sie stoßen stärker aneinander, ihr *Abstand* wächst und damit das *Volumen*. Die Teilchen selbst bleiben gleich groß.",
			look: "g0 t3",
		},
		{
			title: "Zwei Metalle, ein Bogen",
			text: "Im *Bimetall* sind zwei Metalle fest verbunden. Eines dehnt sich *stärker* aus als das andere. Darum *biegt* sich der Streifen.",
			look: "g1 t3",
		},
	],
	rounds: [
		tune(
			"Regle den Versuch",
			"Stell Gegenstand und Temperatur passend ein.",
			HEATING,
			[2, 1],
			readGrow,
			[
				["Der Metallstreifen ist kerzengerade.", ([g, t]) => g === 1 && t === 0, "In unserem Modell ist der Streifen bei 0 °C gerade."],
				["Die rote Säule steht ganz oben.", ([g, t]) => g === 0 && t === 3, "Wähle das Thermometer und erwärme es kräftig."],
				["Der Ballon ist schlaff.", ([g, t]) => g === 2 && t === 0, "Kalte Luft braucht weniger Platz."],
			],
			"Warm heißt größer, kalt heißt kleiner.",
		),
		tune(
			"Die Fuge in der Brücke",
			"Stahlbrücken haben Spalte. Wann sind sie wie groß?",
			SEASON,
			[1],
			([t]) => ["Der Stahl ist kalt und *kürzer*. Der Spalt ist breit.", "Der Stahl ist mittellang.", "Der Stahl ist heiß und *länger*. Der Spalt ist fast zu."][t],
			[
				["Der Spalt ist fast geschlossen.", ([t]) => t === 2, "Wann ist der Stahl am längsten?"],
				["Der Spalt ist am breitesten.", ([t]) => t === 0, "Wann zieht sich der Stahl zusammen?"],
			],
			"Die Fuge gibt dem Stahl Platz zum Wachsen.",
			{ picture: bridge },
		),
		place(
			"boxes",
			"Ausdehnen oder zusammenziehen?",
			"Was passiert mit dem Stoff?",
			[["plus", "dehnt sich aus", "heat"], ["minus", "zieht sich zusammen", "cold"]],
			[
				["Thermometer im heißen Tee", "plus", "Der Alkohol wird warm."],
				["Eisenbahnschiene in der Sonne", "plus", "Auch Stahl wächst bei Wärme."],
				["Schraubdeckel unter heißem Wasser", "plus", "Darum geht er danach leichter auf."],
				["Ball draußen im Schnee", "minus", "Er fühlt sich weicher an. Die Luft darin ist kalt."],
				["Metalldeckel im Eiswasser", "minus", "Er sitzt danach noch fester."],
			],
			"Du kannst vorhersagen, was passiert!",
		),
	],
	tip: "Schau in die Lupe: Werden die Teilchen größer? Mehr? Oder schneller?",
	slips: ["Die Teilchen selbst bleiben gleich groß. Nur ihr Abstand wächst.", "Es kommen keine Teilchen dazu."],
	practice: [
		choice("abkuehlen", "Was macht ein Stoff, wenn er abkühlt?", "Er zieht sich zusammen.", [["Er dehnt sich aus.", "Das passiert beim Erwärmen."], ["Er verschwindet.", "Alle Teilchen sind noch da, nur enger zusammen."]], "Die Teilchen werden langsamer und rücken näher zusammen.", "Es ist das Gegenteil vom Erwärmen."),
		tap("teilchen", "Was ändert sich beim Erwärmen im Teilchenmodell?", ["die Bewegung", "der Abstand", "die Zahl der Teilchen", "das Volumen"], [0, 1, 3], "Die Zahl der Teilchen bleibt gleich.", "Zähl die Teilchen in der Lupe: Werden es mehr?"),
	],
	bonus: [
		{ ...bonusType(
			"bruecke",
			"Zwei Brückenteile sind außen fest. Beim Erwärmen rücken ihre freien Enden um die eingezeichneten Strecken in die Lücke. Wie viele Millimeter bleiben frei?",
			["5", "5 mm", "5 Millimeter", "fünf", "fünf Millimeter"],
			"Die Lücke ist zuerst 12 mm breit. Bei Wärme dehnen sich beide Teile aus. Von links gehen 3 mm und von rechts 4 mm ab. Es bleiben 5 mm.",
			"Beide Pfeile zeigen in die Lücke. Wie viel Platz besetzen die beiden Teile zusammen zusätzlich?",
		), diagram: joint },
		bonusTap(
			"streifen",
			"Ein Bimetallstreifen biegt sich beim Erwärmen. Was muss dafür zusammenkommen? Wähle zwei.",
			["Die Metalle sind fest verbunden.", "Beide Metalle verlängern sich gleich stark.", "Die Metalle können frei aneinander vorbeigleiten.", "Ein Metall dehnt sich stärker aus."],
			[0, 3],
			"Ein Metall dehnt sich stärker aus. Weil beide Metalle fest verbunden sind, können sie sich nicht getrennt verlängern. Deshalb biegt sich der Streifen.",
			"Vergleiche zwei lose Streifen mit zwei fest verbundenen. Was geschieht bei verschieden starker Ausdehnung?",
		),
	],
	jobs: ["Beschreibe Säule, Teilchen und Bimetall bei 0 °C und 90 °C.", "Wozu braucht eine Brücke Fugen?"],
	starts: ["Bei 0 °C steht die Säule …", "Bei 90 °C bewegen sich die Teilchen …", "Der Metallstreifen …"],
	topic: "warum Warmes mehr Platz braucht",
	note: "Warme Flüssigkeit steigt im Rohr.",
};

const POT: Control[] = [
	{ id: "b", label: "Topfboden", stops: ["Holz", "Metall"] },
	{ id: "g", label: "Griffe", stops: ["Metall", "Kunststoff"] },
	{ id: "u", label: "Untersetzer", stops: ["Blech", "Kork"] },
];
const readPot = ([b, g, u]: number[]): string => {
	if (!b) return "Der Holzboden lässt die Hitze kaum durch. Die Suppe bleibt *kalt*.";
	if (!g) return "Die Suppe kocht, aber die Griffe sind *heiß*. Autsch!";
	if (!u) return "Suppe heiß, Griffe kühl. Aber das Blech *verbrennt den Tisch*!";
	return "Suppe heiß, Griffe kühl, Tisch heil. *Perfekt!*";
};
const conduct: StudioLesson = {
	id: "nt5-waermeleiter-isolatoren",
	picture: spoons,
	explore: {
		kind: "slide",
		from: "Start",
		to: "4 Minuten",
		label: "Zeit",
		stops: [
			"Drei Löffel im heißen Wasser. Oben klebt überall *Butter*.",
			"*1 Minute*: Im Kupfer steigt die Wärme nach oben.",
			"*2 Minuten*: Holz und Kunststoff bleiben oben kühl.",
			"*3 Minuten*: Die Butter auf dem Kupfer schmilzt!",
			"*4 Minuten*: Sie ist abgerutscht. Die anderen halten.",
		],
		goal: 4,
	},
	finalLook: "4",
	hook: "Von welchem Löffel rutscht die *Butter* zuerst? Rate und lass die Zeit laufen!",
	found: "*Metall* leitet Wärme schnell. *Holz und Kunststoff* fast gar nicht.",
	pieces: [
		{
			title: "Wärmeleiter",
			text: "*Wärmeleiter* geben Wärme schnell weiter. Das sind vor allem *Metalle*: Kupfer, Aluminium, Stahl.",
			look: "2",
		},
		{
			title: "Isolatoren",
			text: "*Isolatoren* geben Wärme nur sehr langsam weiter: *Holz, Kork, Kunststoff, Wolle, Styropor*. Am besten isoliert *ruhende Luft*, etwa in der Daunenjacke oder im Doppelfenster.",
			look: "4",
		},
		{
			title: "Beide im Team",
			text: "Ein guter Topf nutzt beide: Der *Metallboden* macht das Essen schnell heiß. *Griffe* und *Korkuntersetzer* schützen Hand und Tisch.",
			picture: pot,
			look: "b1 g1 u1",
		},
	],
	rounds: [
		tune(
			"Bau den perfekten Topf",
			"Wähle für jedes Teil den richtigen Stoff.",
			POT,
			[0, 0, 0],
			readPot,
			[
				["Die Suppe soll schnell heiß werden.", ([b]) => b === 1, "Welcher Stoff leitet die Wärme der Herdplatte weiter?"],
				["Die Suppe ist heiß, die Griffe bleiben kühl.", ([b, g]) => b === 1 && g === 1, "Der Boden soll leiten, die Griffe sollen isolieren."],
				["Suppe heiß, Griffe kühl, Tisch heil!", ([b, g, u]) => b + g + u === 3, "Unter den Topf gehört ein Isolator."],
			],
			"Leiter und Isolatoren, klug gemischt!",
			{ picture: pot },
		),
		place(
			"boxes",
			"Leiter oder Isolator?",
			"Wohin gehört der Gegenstand?",
			[["l", "Wärmeleiter", "heat"], ["i", "Isolator", "cold"]],
			[
				["Kupferboden am Topf", "l", "Er soll die Hitze durchlassen."],
				["Heizkörper aus Stahl", "l", "Er soll die Wärme ins Zimmer geben."],
				["Löffel aus Aluminium", "l", "Aluminium ist ein Metall."],
				["Korkuntersetzer", "i", "Er schützt den Tisch."],
				["Holzstiel am Kochlöffel", "i", "Er bleibt beim Rühren kühl."],
				["Luft in der Daunenjacke", "i", "Sie hält deine Körperwärme fest."],
			],
			"Metalle leiten, der Rest hier isoliert.",
		),
		mixer(
			"Das kalte Tischbein",
			"Tisch und Tischbein haben beide 20 °C. Trotzdem fühlt sich Stahl kälter an.",
			null,
			[
				["Deine Hand ist", [["wärmer als der Tisch", "", true], ["kälter als der Tisch", "Deine Hand hat über 30 °C, der Tisch nur 20 °C."]], "."],
				["Stahl leitet die Wärme deiner Hand", [["schnell weg", "", true], ["gar nicht weg", "Stahl ist ein guter Wärmeleiter."]], "."],
				["Holz fühlt sich wärmer an, weil es", [["isoliert", "", true], ["selbst heizt", "Holz macht keine Wärme."]], "."],
			],
			"Es liegt am Leiten, nicht an der Temperatur.",
		),
	],
	tip: "Beide sind gleich warm. Wer nimmt deiner Hand die Wärme schneller weg?",
	slips: ["Kälte wird nicht erzeugt. Dir wird Wärme genommen.", "Das Holz hat dieselbe Temperatur wie das Zimmer: 20 °C."],
	practice: [
		choice("leiter", "Welcher Stoff leitet Wärme gut?", "Kupfer", [["Kork", "Kork schützt gerade vor Hitze."], ["Wolle", "Wolle hält die Wärme fest."]], "Kupfer ist ein Metall, und Metalle sind gute Wärmeleiter.", "Such das Metall."),
		tap("isolator", "Tippe alle Isolatoren an.", ["Holz", "Stahl", "Styropor", "ruhende Luft"], [0, 2, 3], "Stahl ist ein Metall und leitet gut.", "Einer davon ist ein Metall."),
	],
	bonus: [
		choice(
			"kuehlbox",
			"Zwei gleich große Eiswürfel liegen im warmen Zimmer. Einer steckt in einer dicken Hülle aus Wolle. Was geschieht zuerst?",
			"Der Eiswürfel ohne Wolle schmilzt zuerst.",
			[["Der Eiswürfel in Wolle schmilzt zuerst.", "Wolle erzeugt keine Wärme. Sie bremst den Wärmetransport."], ["Beide schmelzen gleichzeitig, weil das Zimmer gleich warm ist.", "Die Luft ist gleich warm. Aber wie schnell erreicht ihre Wärme das Eis?"]],
			"Der Eiswürfel ohne Wolle schmilzt zuerst. Wolle isoliert. Durch die Hülle erreicht die Wärme aus dem Zimmer das Eis langsamer.",
		),
		bonusTap(
			"kochtopf",
			"Ein Topf soll das Essen rasch erwärmen und möglichst wenig Wärme an die Hand weitergeben. Welche zwei Bauteile passen dazu?",
			["Boden aus Aluminium", "Griff aus Holz", "Boden aus Kork", "Griff aus Stahl"],
			[0, 1],
			"Der Boden aus Aluminium leitet Wärme schnell zum Essen. Der Griff aus Holz gibt Wärme nur langsam an die Hand weiter.",
			"An welcher Stelle soll Wärme schnell weiterkommen und an welcher möglichst langsam?",
		),
	],
	jobs: ["Beschreibe den Löffelversuch und zwei Dinge aus dem Alltag.", "Warum hält eine Daunenjacke so warm?"],
	starts: ["Der Kupferlöffel wird …", "Holz und Kunststoff …", "Im Alltag nutzt man das bei …"],
	topic: "Butter auf drei Löffeln",
	note: "Vom Kupfer rutscht die Butter zuerst.",
};

const FLASK: Control[] = [
	{ id: "d", label: "Deckel", stops: ["offen", "zu"] },
	{ id: "w", label: "Wand", stops: ["einfach", "doppelt, innen leer"] },
	{ id: "s", label: "Spiegelschicht", stops: ["fehlt", "eingebaut"] },
];
const readFlask = ([d, w, s]: number[]): string => {
	const open = [d ? "" : "Strömung (oben)", w ? "" : "Leitung (Wand)", s ? "" : "Strahlung"].filter(Boolean);
	return open.length
		? `Der Tee verliert noch Wärme durch: *${open.join(", ")}*.`
		: "Alle drei Wege sind gebremst. Der Tee bleibt *viele Stunden heiß*!";
};
const transport: StudioLesson = {
	id: "nt5-waermetransport",
	picture: camp,
	explore: {
		kind: "choose",
		options: [
			{ text: "die Kelle", say: "*Wärmeleitung*: Im Metall wandert die Wärme von Teilchen zu Teilchen bis zum Griff.", at: [446, 120, 44] },
			{ text: "die Suppe", say: "*Wärmeströmung*: Heiße Suppe steigt auf und nimmt ihre Wärme mit.", at: [350, 200, 66] },
			{ text: "Neles Gesicht", say: "*Wärmestrahlung*: Sie kommt direkt vom Feuer, auch ohne Stoff dazwischen.", at: [660, 206, 44] },
		],
	},
	finalLook: "alle",
	hook: "Wie kommt die Wärme vom Feuer weg? Tippe drei Stellen an und finde *drei Wege*!",
	found: "Wärme hat drei Wege: *Leitung, Strömung, Strahlung*.",
	pieces: [
		{
			title: "Immer von warm nach kalt",
			text: "Wärme wandert von selbst vom *wärmeren* zum *kälteren* Körper, bis beide gleich warm sind. Das heißt *Temperaturausgleich*.",
			look: "alle",
		},
		{
			title: "Mit Stoff dazwischen",
			text: "*Leitung*: Im festen Körper geben Teilchen die Wärme weiter. *Strömung*: Warmes Wasser oder warme Luft steigt auf und trägt die Wärme mit.",
			look: "1 2",
		},
		{
			title: "Auch durch das Nichts",
			text: "*Strahlung* braucht *keinen Stoff*. So kommt die Wärme der Sonne durch das leere Weltall zu uns.",
			look: "3",
		},
	],
	rounds: [
		spot(
			"Welcher Weg ist es?",
			"Tippe auf die passende Stelle im Bild.",
			"0",
			[["kelle", 446, 120, "Griff der Kelle aus Metall", 44], ["suppe", 350, 200, "Suppe im Topf", 60], ["nele", 660, 206, "Nele neben dem Feuer", 44]],
			[
				["Hier steigt Heißes nach oben und sinkt wieder.", "suppe", "Gesucht ist die Strömung in einer Flüssigkeit."],
				["Hier wandert Wärme durch festes Metall.", "kelle", "Gesucht ist die Leitung."],
				["Hier kommt Wärme an, ganz ohne Berührung.", "nele", "Gesucht ist die Strahlung."],
			],
			"Drei Wege in einem Bild!",
		),
		tune(
			"Bau die Thermoskanne",
			"Schalte einen Weg nach dem anderen aus.",
			FLASK,
			[0, 0, 0],
			readFlask,
			[
				["Stopp die *Strömung* nach oben!", ([d]) => d === 1, "Womit hältst du heiße Luft in der Kanne?"],
				["Stopp auch die *Leitung* durch die Wand!", ([d, w]) => d === 1 && w === 1, "Wo keine Teilchen sind, kann nichts geleitet werden."],
				["Stopp zuletzt die *Strahlung*!", ([d, w, s]) => d + w + s === 3, "Was wirft Strahlen zurück?"],
			],
			"Deckel, leerer Zwischenraum und Spiegel halten den Tee heiß.",
			{ picture: thermos },
		),
		place(
			"boxes",
			"Leitung, Strömung, Strahlung",
			"Sortiere die Beispiele.",
			[["l", "Leitung", "matter"], ["s", "Strömung", "cold"], ["r", "Strahlung", "light"]],
			[
				["Der Löffelstiel im Tee wird heiß.", "l", "Die Wärme bleibt im festen Metall."],
				["Die Bank unter dir wird warm.", "l", "Hier berühren sich zwei Körper."],
				["Warme Luft steigt über der Heizung auf.", "s", "Die Luft selbst bewegt sich."],
				["Im Topf steigen Schlieren auf.", "s", "Das Wasser selbst bewegt sich."],
				["Die Sonne wärmt dein Gesicht.", "r", "Dazwischen liegt das leere Weltall."],
				["Am Lagerfeuer wird nur eine Seite heiß.", "r", "Die Wärme kommt geradeaus vom Feuer."],
			],
			"Alle drei Wege sicher erkannt.",
		),
	],
	tip: "Im Weltall gibt es fast keine Teilchen. Welcher Weg braucht keine?",
	slips: ["Zwischen Sonne und Erde ist keine Brücke.", "Im leeren Weltall gibt es keinen Wind."],
	practice: [
		choice("richtung", "In welche Richtung wandert Wärme von selbst?", "von warm nach kalt", [["von kalt nach warm", "Dann würde dein Kakao im Zimmer immer heißer."], ["immer nach oben", "Leitung und Strahlung gehen in alle Richtungen."]], "Das geht so lange, bis beide gleich warm sind.", "Denk an deinen Kakao auf dem Tisch."),
		tap("wege", "Auf welchen drei Wegen wandert Wärme?", ["Leitung", "Spiegelung", "Strömung", "Strahlung"], [0, 2, 3], "Leitung, Strömung und Strahlung bringen Wärme von warm nach kalt.", "Ein Wort gehört ins Badezimmer an die Wand."),
	],
	bonus: [
		bonusType(
			"ausgleich",
			"Ein Getränk mit 6 °C steht in einem Raum, der bei 22 °C bleibt. Um wie viele Grad hat sich das Getränk beim vollständigen Temperaturausgleich erwärmt?",
			["16", "16 °C", "16°C", "16 Grad", "sechzehn", "sechzehn Grad"],
			"Beim Temperaturausgleich haben Getränk und Raum 22 °C. Von 6 °C bis 22 °C steigt die Temperatur um 16 Grad.",
			"Unterscheide die Endtemperatur von der Änderung seit dem Anfang.",
		),
		bonusTap(
			"heizkoerper",
			"Ein Heizkörper erwärmt die Luft. Die Fensterbank aus Metall berührt ihn und wird am anderen Ende warm. Welche zwei Vorgänge erklären das?",
			["Im Metall strömen warme Teilchen zum anderen Ende.", "Die erwärmte Luft sinkt zum Boden.", "Warme Luft steigt auf und trägt Wärme mit.", "Im Metall geben Teilchen Wärme weiter."],
			[2, 3],
			"Warme Luft steigt auf und trägt Wärme mit. Das ist Strömung. Im festen Metall geben die Teilchen Wärme weiter, ohne mitzuwandern. Das ist Leitung.",
			"Vergleiche die Bewegung der Luft mit dem Wärmetransport in einem festen Körper.",
		),
	],
	jobs: ["Wohin geht die Wärme deines Kakaos?", "Warum bleibt der Tee in der Kanne heiß?"],
	starts: ["Die Wärme wandert vom … zum …", "Durch den Becherboden …", "Am Ende hat der Kakao …"],
	topic: "drei Wege am Lagerfeuer",
	note: "Sie bremst alle drei Wege der Wärme.",
};

export const WARMTH: StudioLesson[] = [turning, year, energy, measure, growing, conduct, transport];
