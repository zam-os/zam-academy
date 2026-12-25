// Lernbereich 2, first part: day and night, the year, energy from the sun,
// measuring temperature, and how heat makes things grow and travels on.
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
import { c, choice, mixer, place, spot, tap, tune, type } from "./make";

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
	practice: {
		1: [
			type("stunden", "Wie viele Stunden braucht die Erde für eine Drehung um sich selbst?", ["24", "24 Stunden", "vierundzwanzig"], "In 24 Stunden dreht sich die Erde einmal um ihre Achse.", "So lang sind ein Tag und eine Nacht zusammen."),
			choice("osten", "In welcher Himmelsrichtung geht die Sonne auf?", "im Osten", [["im Westen", "Dort geht sie abends unter."], ["im Norden", "Dort sehen wir sie in Bayern mittags nie."]], "Wir drehen uns nach Osten, also kommt sie dort zuerst in Sicht.", "Wohin dreht sich die Erde?"),
		],
		2: [
			choice("steht", "Stell dir vor, die Erde würde sich nicht mehr drehen. Was wäre die Folge?", "Eine Seite hätte sehr lange Tag, die andere Nacht.", [["Überall wäre es halbdunkel.", "Die Sonne würde weiter nur eine Hälfte beleuchten."], ["Tag und Nacht wechselten schneller.", "Der Wechsel kommt ja gerade von der Drehung."]], "Ohne die Drehung in 24 Stunden gäbe es den schnellen Wechsel nicht."),
			choice("telefon", "In New York (weit im Westen) ist es früher als bei uns. In Bayern ist es 15 Uhr. Was passt zu New York?", "Dort ist noch Vormittag.", [["Dort ist schon Nacht.", "Nacht ist es um diese Zeit weiter im Osten."], ["Dort ist auch 15 Uhr.", "New York dreht sich erst später zur Sonne."]], "Orte im Westen drehen sich später ins Licht, ihre Uhren gehen nach."),
			tap("falsch", "Welche Sätze sind richtig?", ["Die Erde dreht sich nach Osten.", "Die Sonne kreist um die Erde.", "Nachts leuchtet die Sonne weiter."], [0, 2], "Es sieht nur so aus, als würde die Sonne um uns wandern."),
		],
	},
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
	practice: {
		1: [
			choice("jahr", "Wie lange braucht die Erde für einen Weg um die Sonne?", "365 Tage", [["24 Stunden", "So lange dauert eine Drehung um sich selbst."], ["30 Tage", "Das ist ungefähr ein Monat."]], "Ein Umlauf dauert ein Jahr, also 365 Tage.", "Wie viele Tage hat ein Jahr?"),
			tap("sommer", "Was gehört zum Sommer in Bayern?", ["steile Strahlen", "kurze Tage", "Norden zur Sonne geneigt", "hohe Mittagssonne"], [0, 2, 3], "Im Sommer sind die Tage lang.", "Nur eines passt zum Winter."),
		],
		2: [
			choice("senkrecht", "Stell dir vor, die Erdachse stünde ganz senkrecht. Was wäre anders?", "Es gäbe keine Jahreszeiten.", [["Es gäbe keinen Tag und keine Nacht.", "Die Erde würde sich trotzdem drehen."], ["Es wäre immer Winter.", "Die Sonne stünde bei uns das ganze Jahr gleich hoch, mittelhoch."]], "Ohne die Neigung bliebe die Mittagssonne das ganze Jahr gleich hoch."),
			tap("sommer", "In welchen Monaten braucht Lina in Australien einen Sonnenhut?", ["Dezember", "Januar", "Juni", "Juli"], [0, 1], "Wenn bei uns Winter ist, hat die Südhalbkugel Sommer."),
			choice("boden", "Warum wärmt flaches Sonnenlicht weniger?", "Es verteilt sich auf mehr Boden.", [["Es ist langsamer.", "Licht ist immer gleich schnell."], ["Es kommt von einer anderen Sonne.", "Es ist dieselbe Sonne, nur der Winkel ist anders."]], "Dieselbe Energie trifft auf eine größere Fläche."),
		],
	},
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
	practice: {
		1: [
			choice("kollektor", "Was macht ein dunkler Sonnenkollektor auf dem Dach?", "Er erwärmt Wasser.", [["Er macht Strom.", "Das macht die Solarzelle."], ["Er kühlt das Haus.", "Dunkle Flächen werden in der Sonne heiß."]], "Der Kollektor wandelt Strahlungsenergie in Wärmeenergie um.", "Denk an die Dusche im Bild."),
			tap("buendeln", "Womit kannst du Sonnenlicht bündeln?", ["Sammellinse", "Hohlspiegel", "Fensterscheibe", "Lupe"], [0, 1, 3], "Eine flache Scheibe lässt das Licht nur durch.", "Eine Lupe ist auch eine Sammellinse."),
		],
		2: [
			choice("nachts", "Eine Solarlampe leuchtet nachts. Wie geht das?", "Ein Akku hat am Tag Strom gespeichert.", [["Der Mond treibt sie an.", "Mondlicht ist dafür viel zu schwach."], ["Sie macht ihre Energie selbst.", "Energie entsteht nie aus dem Nichts."]], "Tagsüber lädt die Solarzelle den Akku."),
			tap("weg", "Welche Energieformen kommen beim Solarventilator vor?", ["Strahlungsenergie", "elektrische Energie", "Windenergie vom Berg", "Bewegungsenergie"], [0, 1, 3], "Licht wird Strom, Strom wird Bewegung."),
			choice("farbe", "Zwei gleiche Wasserflaschen liegen in der Sonne: eine schwarz, eine weiß. Was erwartest du?", "Das Wasser in der schwarzen wird wärmer.", [["Beide werden gleich warm.", "Dunkle Flächen nehmen mehr Strahlung auf."], ["Das Wasser in der weißen wird wärmer.", "Weiß wirft viel Licht zurück."]], "Darum sind Sonnenkollektoren dunkel."),
		],
	},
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
	practice: {
		1: [
			choice("null", "Was geschieht bei 0 °C?", "Eis schmilzt.", [["Wasser kocht.", "Das passiert bei 100 °C."], ["Der Mensch hat Fieber.", "Fieber beginnt über 38 °C."]], "Schmelzendes Eis legt den Fixpunkt 0 °C fest.", "Denk an einen Eiswürfel im Glas."),
			type("kochen", "Bei wie viel Grad Celsius kocht Wasser auf Meereshöhe?", ["100", "100 °C", "100°C", "100 Grad", "hundert"], "Kochendes Wasser legt den Fixpunkt 100 °C fest.", "Es ist der obere Fixpunkt der Skala."),
		],
		2: [
			choice("bergsee", "Der See hat 18 °C. Mila kommt aus der heißen Sonne, Ben aus dem 12 °C kalten Bach. Wie fühlt er sich an?", "Für Mila kühl, für Ben warm.", [["Für beide gleich.", "Es kommt darauf an, ob die Haut vorher warm oder kalt war."], ["Für Mila warm, für Ben kühl.", "Wer aus der Hitze kommt, findet 18 °C frisch."]], "Die Haut spürt nur den Unterschied zu vorher."),
			choice("tief", "Es wird von 4 °C um 9 Grad kälter. Was zeigt das Thermometer?", "−5 °C", [["5 °C", "Zähl von 4 rückwärts über die Null hinaus."], ["−9 °C", "Du startest nicht bei 0, sondern bei 4."]], "4 Schritte bis 0, dann noch 5 Schritte darunter."),
			tap("fehler", "Welche Messungen gehen mit einem Fieberthermometer nicht?", ["Backofen", "Körper", "Eiswasser", "kochende Suppe"], [0, 2, 3], "Es misst nur von etwa 35 °C bis 42 °C."),
		],
	},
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
	practice: {
		1: [
			choice("abkuehlen", "Was macht ein Stoff, wenn er abkühlt?", "Er zieht sich zusammen.", [["Er dehnt sich aus.", "Das passiert beim Erwärmen."], ["Er verschwindet.", "Alle Teilchen sind noch da, nur enger zusammen."]], "Die Teilchen werden langsamer und rücken näher zusammen.", "Es ist das Gegenteil vom Erwärmen."),
			tap("teilchen", "Was ändert sich beim Erwärmen im Teilchenmodell?", ["die Bewegung", "der Abstand", "die Zahl der Teilchen", "das Volumen"], [0, 1, 3], "Die Zahl der Teilchen bleibt gleich.", "Zähl die Teilchen in der Lupe: Werden es mehr?"),
		],
		2: [
			tap("platz", "Wo lassen Menschen absichtlich Platz, weil sich etwas ausdehnt?", ["Spalt an der Brücke", "Loch im Käse", "Bogen in langen Heizungsrohren"], [0, 2], "Brücken und Rohre werden bei Wärme länger und brauchen Platz."),
			choice("strom", "Stromleitungen hängen im Sommer stärker durch als im Winter. Warum?", "Das Metall ist bei Wärme länger.", [["Im Sommer sind sie schwerer.", "Es ist gleich viel Metall."], ["Der Strom macht sie weich.", "Es liegt an der Temperatur draußen."]], "Warmer Draht dehnt sich aus und hängt durch."),
			choice("flasche", "Du stellst eine leere, verschlossene Plastikflasche ins Gefrierfach. Was siehst du später?", "Sie ist eingedellt.", [["Sie ist prall.", "Prall wird sie in der Wärme."], ["Sie ist voll Eis.", "Es war nur Luft darin."]], "Die kalte Luft in der Flasche braucht weniger Platz."),
		],
	},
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
	practice: {
		1: [
			choice("leiter", "Welcher Stoff leitet Wärme gut?", "Kupfer", [["Kork", "Kork schützt gerade vor Hitze."], ["Wolle", "Wolle hält die Wärme fest."]], "Kupfer ist ein Metall, und Metalle sind gute Wärmeleiter.", "Such das Metall."),
			tap("isolator", "Tippe alle Isolatoren an.", ["Holz", "Stahl", "Styropor", "ruhende Luft"], [0, 2, 3], "Stahl ist ein Metall und leitet gut.", "Einer davon ist ein Metall."),
		],
		2: [
			choice("eis", "Du wickelst einen Eiswürfel in Wolle. Was passiert?", "Er schmilzt langsamer.", [["Er schmilzt schneller, denn Wolle wärmt.", "Wolle macht keine Wärme. Sie hält Wärme auf, auch von außen."], ["Er schmilzt gar nicht.", "Langsam kommt doch Wärme hinein."]], "Ein Isolator bremst Wärme in beide Richtungen."),
			choice("rutsche", "Warum fühlt sich die Metallrutsche morgens kälter an als die Holzbank daneben?", "Metall leitet die Wärme der Haut schneller ab.", [["Metall ist nachts kälter als Holz.", "Beide haben die Temperatur der Luft angenommen."], ["Holz speichert die Sonne von gestern.", "Über Nacht kühlt auch das Holz aus."]], "Gleiche Temperatur, aber verschieden gute Leiter."),
			tap("fenster", "Wo hilft eingeschlossene Luft beim Warmhalten?", ["Doppelfenster", "Kupferdraht", "Daunenjacke", "Styroporbox"], [0, 2, 3], "Im Kupferdraht steckt keine Luft, er leitet gut."),
		],
	},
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
	practice: {
		1: [
			choice("richtung", "In welche Richtung wandert Wärme von selbst?", "von warm nach kalt", [["von kalt nach warm", "Dann würde dein Kakao im Zimmer immer heißer."], ["immer nach oben", "Leitung und Strahlung gehen in alle Richtungen."]], "Das geht so lange, bis beide gleich warm sind.", "Denk an deinen Kakao auf dem Tisch."),
			tap("wege", "Auf welchen drei Wegen wandert Wärme?", ["Leitung", "Spiegelung", "Strömung", "Strahlung"], [0, 2, 3], "Leitung, Strömung und Strahlung bringen Wärme von warm nach kalt.", "Ein Wort gehört ins Badezimmer an die Wand."),
		],
		2: [
			choice("decke", "Eine glänzende Rettungsdecke hält Verletzte warm. Welchen Weg bremst der Glanz?", "die Strahlung", [["die Leitung im Boden", "Dafür wäre eine dicke Matte nötig."], ["die Schwerkraft", "Das ist kein Weg der Wärme."]], "Die glänzende Schicht wirft Wärmestrahlung zurück."),
			choice("limo", "Eine Limo mit 6 °C steht im 24 °C warmen Zimmer. Was passiert?", "Wärme wandert vom Zimmer in die Limo.", [["Kälte wandert aus der Limo ins Zimmer.", "Es gibt keine wandernde Kälte, nur Wärme."], ["Nichts, sie bleibt bei 6 °C.", "Der Temperaturausgleich geht von selbst los."]], "Am Ende hat die Limo 24 °C wie das Zimmer."),
			tap("mond", "Auf dem Mond gibt es keine Luft. Welche Wege der Wärme gibt es dort trotzdem?", ["Leitung im Gestein", "Strömung in der Luft", "Strahlung der Sonne"], [0, 2], "Ohne Luft kann nichts strömen."),
		],
	},
	jobs: ["Wohin geht die Wärme deines Kakaos?", "Warum bleibt der Tee in der Kanne heiß?"],
	starts: ["Die Wärme wandert vom … zum …", "Durch den Becherboden …", "Am Ende hat der Kakao …"],
	topic: "drei Wege am Lagerfeuer",
	note: "Sie bremst alle drei Wege der Wärme.",
};

export const WARMTH: StudioLesson[] = [turning, year, energy, measure, growing, conduct, transport];
