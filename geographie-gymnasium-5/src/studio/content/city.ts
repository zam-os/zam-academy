// Lernbereich 5: who governs what, how towns grew, and how we live in them.
import { network } from "../scenes/bonus";
import { cityMap, commute, crowded, CROWD_SPOTS, CITY_SPOTS, growth, legend, lines, PLACES, quarters, QUARTERS, street, suburb, survey, tally, COLUMNS } from "../scenes/city";
import { bavaria, germany, levels, MIDDLE, onBavaria as onDistrict, seven } from "../scenes/home";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, choice, mark, place, spot, talk, tap, tune, type } from "./make";

const state: StudioLesson = {
	id: "geogym5-verwaltung",
	picture: bavaria,
	explore: {
		kind: "choose",
		options: [
			{ text: "Unterfranken", say: "Regierungssitz ist *Würzburg* am Main." },
			{ text: "Oberfranken", say: "Regierungssitz ist *Bayreuth*." },
			{ text: "Mittelfranken", say: "Regierungssitz ist *Ansbach*, nicht das größere Nürnberg!" },
			{ text: "Oberpfalz", say: "Regierungssitz ist *Regensburg* an der Donau." },
			{ text: "Niederbayern", say: "Regierungssitz ist *Landshut* an der Isar." },
			{ text: "Oberbayern", say: "Regierungssitz ist *München* an der Isar." },
			{ text: "Schwaben", say: "Regierungssitz ist *Augsburg* am Lech." },
		],
	},
	finalLook: "4",
	hook: "Bayern hat sieben Regierungsbezirke. Tippe alle an! In welchem wohnst *du*?",
	found: "Sieben *Regierungsbezirke*, sieben *Regierungssitze*. Nicht immer ist es die größte Stadt.",
	pieces: [
		{
			title: "16 Bundesländer",
			text: "Deutschland ist ein *Bundesstaat* aus *16 Ländern*. Hauptstadt: *Berlin*. *Berlin, Hamburg und Bremen* sind *Stadtstaaten*. *Bayern* hat die größte Fläche, seine Landeshauptstadt ist *München*.",
			picture: germany,
			look: "0",
		},
		{
			title: "Kiste in der Kiste",
			text: "Bayern: *7 Regierungsbezirke*. Darin *71 Landkreise* und *25 kreisfreie Städte*. Ganz innen die *Gemeinde* mit Bürgermeisterin oder Bürgermeister.",
			picture: levels,
			look: "0",
		},
		{
			title: "Wer macht was?",
			text: "Jedes *Bundesland* hat ein eigenes *Parlament* und eine Regierung. Es ist zum Beispiel für die *Schulen* zuständig. *Politische Karten* zeigen solche Grenzen.",
			look: "0",
		},
	],
	rounds: [
		spot(
			"Finde den Bezirk",
			"Die Karte hat keine Namen mehr. Tippe auf den Bezirk.",
			"0",
			(["ufr", "ofr", "mfr", "opf", "ndb", "obb", "schw"] as const).map((id, i) => {
				const [x, y] = onDistrict(...MIDDLE[id]);
				return [id, x, y, ["roter Bezirk ganz im Nordwesten", "gelber Bezirk im Norden", "grüner Bezirk westlich der Mitte", "lila Bezirk im Osten", "türkiser Bezirk im Südosten", "blauer Bezirk im Süden", "rosa Bezirk im Südwesten"][i], 24] as [string, number, number, string, number];
			}),
			[
				["Schwaben mit Augsburg", "schw", "Schwaben liegt im Südwesten."],
				["Unterfranken mit Würzburg", "ufr", "Unterfranken liegt im Nordwesten."],
				["Niederbayern mit Landshut", "ndb", "Niederbayern liegt im Südosten an der Donau."],
				["Oberfranken mit Bayreuth", "ofr", "Oberfranken liegt im Norden."],
				["Mittelfranken mit Ansbach", "mfr", "Es liegt südlich von Ober- und Unterfranken."],
				["Oberpfalz mit Regensburg", "opf", "Die Oberpfalz grenzt im Osten an Tschechien."],
			],
			"Bayern im Kopf, ganz ohne Namen!",
			seven,
		),
		place(
			"steps",
			"Von klein nach groß",
			"Ein Haus in Prien am Chiemsee. Ordne von innen nach außen.",
			[["1", "1. am kleinsten", "people"], ["2", "2.", "sun"], ["3", "3.", "land"], ["4", "4.", "water"], ["5", "5. am größten", "map"]],
			[
				["Gemeinde Prien", "1", "Hier sitzt der Bürgermeister oder die Bürgermeisterin."],
				["Landkreis Rosenheim", "2", "Zu einem Landkreis gehören viele Gemeinden."],
				["Regierungsbezirk Oberbayern", "3", "Er besteht aus Landkreisen und kreisfreien Städten."],
				["Bundesland Bayern", "4", "Es hat sieben Regierungsbezirke."],
				["Deutschland", "5", "Es besteht aus 16 Bundesländern."],
			],
			"Fünf Ebenen, ein Zuhause!",
		),
		place(
			"boxes",
			"Welche Ebene ist gemeint?",
			"Gemeinde, Bezirk oder Bundesland?",
			[["g", "Gemeinde", "people"], ["r", "Regierungsbezirk", "land"], ["b", "Bundesland", "map"]],
			[
				["Prien am Chiemsee", "g", "Das ist ein einzelner Ort."],
				["Schwaben", "r", "Es ist einer der sieben Teile Bayerns."],
				["Oberpfalz", "r", "Ihr Regierungssitz ist Regensburg."],
				["Hamburg", "b", "Es ist ein Stadtstaat."],
				["Bayern", "b", "Seine Hauptstadt ist München."],
				["Es ist für die Schulen zuständig.", "b", "Jedes Land hat eigene Lehrpläne."],
			],
			"Du kennst alle Ebenen!",
		),
	],
	tip: "Sieben sind die Bezirke Bayerns. Die Länder sind mehr.",
	slips: ["Sieben ist die Zahl der Regierungsbezirke in Bayern.", "Zähle auf der Karte nach: Es sind mehr."],
	practice: [
		tap("t1", "Tippe auf die *Stadtstaaten*.", ["Hamburg", "München", "Berlin", "Bremen"], [0, 2, 3], "München ist Landeshauptstadt, aber kein eigenes Land.", "Es sind drei."),
		choice("c1", "Welche Stadt ist Regierungssitz von *Mittelfranken*?", "Ansbach", [["Nürnberg", "Nürnberg ist größer, aber nicht Regierungssitz."], ["Fürth", "Fürth liegt in Mittelfranken, ist aber nicht der Sitz."]], "Der Sitz ist nicht immer die größte Stadt.", "Es ist nicht die größte Stadt."),
	],
	bonus: [
		bonusType(
			"w1",
			"Wie viele Landkreise und kreisfreie Städte hat Bayern zusammen?",
			["96"],
			"In Bayern gibt es 71 Landkreise und 25 kreisfreie Städte. Weil die Städte zu keinem Landkreis gehören, zählst du beide Gruppen zusammen. 71 plus 25 ergibt 96.",
			"Die sieben Regierungsbezirke stehen eine Stufe darüber. Addiere nur die beiden gefragten Gruppen.",
		),
		choice(
			"brief",
			"Eine Klasse in Bayern möchte dem Parlament schreiben, das in ihrem Bundesland über Schulen entscheidet. Wohin gehört der Brief?",
			"an das bayerische Landesparlament in München",
			[["an den Stadtrat der Heimatgemeinde", "Die Gemeinde ist nur ein Teil Bayerns. Gesucht ist das Parlament des ganzen Landes."], ["an den Bundestag in Berlin", "Der Bundestag entscheidet für Deutschland. Wer ist für die Schulen im Bundesland zuständig?"]],
			"Für Schulen ist das Bundesland zuständig. Der Brief gehört daher an das bayerische Landesparlament in der Landeshauptstadt München.",
		),
	],
	jobs: ["Beschreibe die Gliederung von deiner Gemeinde bis zum Bund.", "„Nürnberg ist die Hauptstadt von Mittelfranken.“ Prüfe die Aussage."],
	starts: ["Meine Gemeinde liegt …", "Der Regierungsbezirk …", "Der Regierungssitz ist …"],
	topic: "Vom Dorf bis zum Bund",
	note: "Die Oberpfalz mit Regensburg an der Donau.",
};

const dense: StudioLesson = {
	id: "geogym5-verdichtungsraeume",
	picture: crowded,
	explore: {
		kind: "choose",
		options: CROWD_SPOTS.map(([name, x, y, r], i) => ({
			text: name === "Nürnberg" ? "Nürnberg-Fürth-Erlangen" : name,
			say: [
				"*Rhein-Ruhr*: Köln, Düsseldorf, Essen, Dortmund. Der *größte* von allen!",
				"*Berlin*: die Hauptstadt mit ihrem Umland.",
				"*Hamburg*: Hafenstadt an der Elbe.",
				"*Rhein-Main*: rund um Frankfurt mit dem großen Flughafen.",
				"*Drei Städte*, so dicht beieinander, dass sie einen Raum bilden.",
				"*München*: der größte Verdichtungsraum in Bayern.",
			][i],
			at: [x, y, Math.min(r + 6, 38)] as [number, number, number],
		})),
	},
	finalLook: "namen",
	hook: "Wo leben in Deutschland *besonders viele Menschen* eng beieinander? Besuche alle Kreise!",
	found: "Solche Gebiete heißen *Verdichtungsräume*. Der größte ist das *Rhein-Ruhr-Gebiet*.",
	pieces: [
		{
			title: "Was ist verdichtet?",
			text: "*Sehr viele Menschen* wohnen und arbeiten auf engem Raum: *dichte Bebauung*, viele *Arbeitsplätze*, ein dichtes Netz aus *Straßen, Bahnen und Flughäfen*. Meist gehören große Städte und ihr *Umland* dazu.",
			look: "0",
		},
		{
			title: "Verdichtungsräume in Bayern",
			text: "Am größten: *München* und *Nürnberg-Fürth-Erlangen*. Kleinere: *Augsburg, Regensburg, Ingolstadt*. Auf Karten zur *Bevölkerungsdichte* sind sie am dunkelsten.",
			look: "6",
		},
		{
			title: "Das Gegenstück",
			text: "*Ländliche Räume* haben wenige Einwohner je Quadratkilometer. Dort gibt es mehr Platz und Ruhe, dafür oft weitere Wege.",
			look: "namen",
		},
	],
	rounds: [
		spot(
			"Ohne Namen",
			"Tippe auf den gesuchten Verdichtungsraum.",
			"0",
			CROWD_SPOTS.map(([name, x, y, r], i) => [name, x, y, ["größter Kreis ganz im Westen", "Kreis im Nordosten", "Kreis im Norden", "Kreis in der Mitte, links von Bayern", "kleiner Kreis im Norden Bayerns", "Kreis im Süden Bayerns"][i], Math.max(r, 26)] as [string, number, number, string, number]),
			[
				["Köln, Essen und Dortmund gehören dazu.", "Rhein-Ruhr", "Suche den größten Kreis."],
				["Hier liegt Frankfurt am Main.", "Rhein-Main", "Er liegt gleich westlich von Bayern."],
				["Die Hauptstadt mit Umland", "Berlin", "Berlin liegt im Nordosten."],
				["Mit Fürth und Erlangen in Franken", "Nürnberg", "Franken liegt im Norden Bayerns."],
				["Der größte in Bayern", "München", "Er liegt im Süden."],
			],
			"Alle Ballungen gefunden!",
		),
		place(
			"boxes",
			"Verdichtungsraum oder ländlicher Raum?",
			"Was ist typisch?",
			[["v", "Verdichtungsraum", "fire"], ["l", "ländlicher Raum", "land"]],
			[
				["Die U-Bahn fährt alle fünf Minuten.", "v", "Das lohnt sich nur bei vielen Menschen."],
				["Hochhäuser und viele Büros", "v", "Hier ist der Platz knapp."],
				["Flughafen und Autobahnkreuz", "v", "Hier kreuzen sich viele Wege."],
				["Zum nächsten Kino sind es 30 km.", "l", "Hier sind die Wege weit."],
				["Felder bis zum Horizont", "l", "Hier ist viel freie Fläche."],
				["Der Bus kommt dreimal am Tag.", "l", "Hier wohnen wenige Menschen."],
			],
			"Zwei Welten, gut unterschieden!",
		),
		place(
			"boxes",
			"In Bayern oder nicht?",
			"Wo liegt der Verdichtungsraum?",
			[["b", "in Bayern", "sun"], ["n", "außerhalb Bayerns", "map"]],
			[
				["München", "b", "Es ist Bayerns Landeshauptstadt."],
				["Nürnberg-Fürth-Erlangen", "b", "Die Städte liegen in Mittelfranken."],
				["Augsburg", "b", "Es liegt in Schwaben."],
				["Rhein-Main", "n", "Frankfurt liegt in Hessen."],
				["Hamburg", "n", "Es ist ein eigener Stadtstaat."],
				["Stuttgart", "n", "Es liegt in Baden-Württemberg."],
			],
			"Verortet!",
		),
	],
	tip: "Welcher Kreis auf der Karte war am größten?",
	slips: ["München ist nur in Bayern der größte.", "Er ist der zweitgrößte in Bayern."],
	practice: [
		tap("t1", "Welche Städte gehören zu *Rhein-Ruhr*?", ["Köln", "Essen", "Augsburg", "Dortmund"], [0, 1, 3], "Augsburg liegt in Bayern.", "Eine liegt in Schwaben."),
		choice("c1", "Was ist ein *Verdichtungsraum*?", "viele Menschen und Arbeitsplätze auf engem Raum", [["ein Gebiet mit besonders dichtem Wald", "Es geht um Menschen."], ["ein sehr kleines Zimmer", "Es geht um ganze Regionen."]], "Dazu kommen dichte Bebauung und viel Verkehr.", "Was steht dort dicht beieinander?"),
	],
	bonus: [
		choice(
			"c2",
			"Warum zählen Nürnberg, Fürth und Erlangen als *ein* Verdichtungsraum?",
			"Sie liegen dicht beieinander und sind eng verbunden.",
			[["Alle drei Städte gehören zur selben Gemeinde.", "Auch verschiedene Gemeinden können eng verbunden sein. Was passiert täglich zwischen den Städten?"], ["Alle drei liegen im selben Bundesland.", "Auch weit entfernte Dörfer liegen in Bayern. Achte auf Entfernung und Verbindungen."]],
			"Nürnberg, Fürth und Erlangen liegen dicht beieinander. Viele Menschen fahren zwischen Wohnort und Arbeitsplatz hin und her. Diese Verbindungen machen die Städte zu einem gemeinsamen Verdichtungsraum.",
		),
		bonusType(
			"dichte",
			"Eine Karte färbt dichtere Gebiete dunkler. A hat 6000 Menschen auf 3 km², B hat 9000 auf 9 km². Wie viele Menschen je km² hat das dunklere Gebiet?",
			["2000", "2 000", "2000 Einwohner", "2000 Menschen"],
			"In A leben 6000 geteilt durch 3, also 2000 Menschen je km². In B sind es 9000 geteilt durch 9, also 1000. A ist deshalb dunkler.",
			"Vergleiche bei beiden Gebieten die Zahl der Menschen auf jeweils einem Quadratkilometer.",
		),
	],
	jobs: ["Was ist ein Verdichtungsraum? Je zwei Beispiele aus Deutschland und Bayern.", "Vergleiche das Leben im Verdichtungsraum mit dem auf dem Land."],
	starts: ["Ein Verdichtungsraum ist …", "In Bayern …", "Auf dem Land …"],
	topic: "Wo viele eng beieinander leben",
	note: "Sechs große Verdichtungsräume auf einen Blick.",
};

const rings: StudioLesson = {
	id: "geogym5-stadtentwicklung",
	picture: growth,
	explore: {
		kind: "slide",
		from: "Mittelalter",
		to: "heute",
		label: "Zeit",
		stops: [
			"Händler überqueren den Fluss an der *Brücke*. Erste Häuser entstehen.",
			"*Markt, Kirche, Rathaus*, enge Gassen und rundherum eine *Mauer*.",
			"*Industrialisierung*: Bahnhof und Fabriken. Die Mauer ist weg, dort liegt nun eine *Ringstraße*.",
			"Große *Wohnsiedlungen* wachsen am Stadtrand.",
			"Viele ziehen hinaus ins *Umland*.",
		],
		goal: 4,
	},
	finalLook: "4",
	hook: "Lass eine Stadt wachsen! Wo beginnt sie, und wohin wächst sie?",
	found: "Innen alt, außen neu: Eine Stadt wächst wie die *Jahresringe* eines Baumes.",
	pieces: [
		{
			title: "Warum gerade hier?",
			text: "Viele Städte entstanden an *Furten und Brücken*, an *Handelswegen*, bei *Burgen* oder *Klöstern*. München wuchs, nachdem *1158* der *Salzhandel* über eine neue Isarbrücke lief.",
			look: "0",
		},
		{
			title: "Die Altstadt erkennen",
			text: "Auf dem Stadtplan: *enge, krumme Gassen*, *Marktplatz* mit Kirche und Rathaus. Wo die *Stadtmauer* stand, führt oft eine *Ringstraße* herum.",
			look: "2",
		},
		{
			title: "Die Stadt wird groß",
			text: "Im *19. Jahrhundert* zogen viele vom Land in die Stadt, um in *Fabriken* zu arbeiten. Im *20. Jahrhundert* kamen Wohnsiedlungen dazu, später zogen viele ins *Umland*.",
			look: "3",
		},
	],
	rounds: [
		place(
			"steps",
			"Ring für Ring",
			"Von innen nach außen: Bringe die Zeiten in Reihenfolge.",
			[["1", "1.", "earth"], ["2", "2.", "sun"], ["3", "3.", "fire"], ["4", "4.", "map"], ["5", "5.", "land"]],
			[
				["Siedlung an der Brücke", "1", "So fing es an."],
				["Marktrecht und Stadtmauer", "2", "Das war im Mittelalter."],
				["Bahnhof und Fabriken", "3", "Das war im 19. Jahrhundert."],
				["Wohnblöcke am Stadtrand", "4", "Das war im 20. Jahrhundert."],
				["Viele ziehen ins Umland.", "5", "Das geschah zuletzt."],
			],
			"800 Jahre in fünf Schritten!",
		),
		spot(
			"Lies die Stadt",
			"Tippe auf die passende Stelle.",
			"2",
			[["markt", 400, 196, "Kirche in der Mitte der Altstadt", 44], ["ring", 286, 236, "heller Ring um die Altstadt, links unten", 24], ["bahn", 470, 100, "oranges Gebäude mit Uhr an den Gleisen", 34], ["bruecke", 440, 298, "braune Brücke über den Fluss", 30]],
			[
				["Hier fing alles an: der Übergang über den Fluss.", "bruecke", "Suche den Fluss."],
				["Hier stand früher die Stadtmauer.", "ring", "Suche den hellen Ring."],
				["Hier kamen im 19. Jahrhundert die Züge an.", "bahn", "Suche die Gleise."],
				["Hier liegt der Kern der Altstadt mit der Kirche.", "markt", "Er liegt ganz in der Mitte."],
			],
			"Der Stadtplan erzählt Geschichte!",
		),
		place(
			"boxes",
			"Alt oder neu?",
			"Zu welchem Teil der Stadt gehört das?",
			[["a", "Altstadt", "earth"], ["i", "19. Jahrhundert", "fire"], ["n", "20. Jahrhundert", "map"]],
			[
				["enge, krumme Gassen", "a", "So baute man im Mittelalter."],
				["Marktplatz mit Rathaus", "a", "Er liegt in der Mitte."],
				["Fabrik mit Schornstein am Gleis", "i", "Das war die Zeit der Industrialisierung."],
				["Bahnhof", "i", "Die Eisenbahn kam mit der Industrialisierung."],
				["Wohnblöcke mit acht Stockwerken", "n", "Sie stehen am Stadtrand."],
				["Reihenhäuser mit Garage", "n", "Autos gab es erst spät in vielen Familien."],
			],
			"Du siehst das Alter der Häuser!",
		),
	],
	tip: "Wo mussten alle Händler vorbei?",
	slips: ["Flüsse schützen nicht vor Regen.", "Hochwasser gab es an Flüssen immer wieder."],
	practice: [
		choice("c1", "Was liegt heute oft dort, wo die *Stadtmauer* stand?", "eine Ringstraße", [["ein Flughafen", "Der liegt weit draußen."], ["ein Stausee", "Die Mauer stand mitten in der Stadt."]], "Sie führt rund um die Altstadt.", "Denk an den hellen Ring."),
		type("w1", "Womit wurde an der Isarbrücke in München ab 1158 gehandelt?", ["Salz", "mit Salz"], "Der Salzhandel machte die Stadt reich.", "Du streust es aufs Frühstücksei."),
	],
	bonus: [
		choice(
			"c3",
			"Warum wuchsen Städte im 19. Jahrhundert so schnell?",
			"Viele zogen wegen der Arbeit in Fabriken her.",
			[["Immer mehr Familien zogen aus der Stadt ins Umland.", "Dieser Umzug verlagert das Wachstum nach draußen. Was zog die Menschen damals in die Stadt?"], ["Der Münchner Salzhandel über die neue Isarbrücke begann.", "Der Salzhandel an der Brücke begann schon 1158. Welche Arbeitsplätze entstanden im 19. Jahrhundert?"]],
			"Die Fabriken boten viele Arbeitsplätze. Menschen vom Land zogen deshalb in die Städte, deren Einwohnerzahl schnell stieg.",
		),
		bonusTap(
			"alter",
			"Welche zwei Beobachtungen auf einem Stadtplan sprechen zusammen für einen mittelalterlichen Stadtkern?",
			["enge, krumme Gassen", "Marktplatz mit Kirche und Rathaus", "große Fabrikhallen an der Bahn", "neue Wohnsiedlungen am Rand"],
			[0, 1],
			"Enge, krumme Gassen und der Marktplatz mit Kirche und Rathaus sind typische Spuren der mittelalterlichen Stadt. Fabrikhallen und neue Wohnsiedlungen gehören zu späteren Phasen.",
			"Welche Gebäude und Wege findest du rund um den alten Markt?",
		),
	],
	jobs: ["Woran erkennst du auf dem Stadtplan die mittelalterliche Altstadt?", "Erkläre am Beispiel München, wie Lage und Geschichte die Stadt wachsen ließen."],
	starts: ["Die Altstadt erkenne ich …", "München entstand …", "Später kamen …"],
	topic: "Eine Stadt wächst Ring um Ring",
	note: "Von der Brücke bis ins Umland gewachsen.",
};

const SHOP_AT: Control = { id: "m", label: "Bauplatz", stops: ["Fußgängerzone", "Autobahn"] };
const jobsOf: StudioLesson = {
	id: "geogym5-stadtgliederung",
	picture: quarters,
	explore: {
		kind: "tune",
		controls: [SHOP_AT],
		start: [0],
		read: ([m]) => (m ? "*Viel Platz*, Lastwagen kommen leicht hin, Parkplätze passen auch." : "*Zu eng und zu teuer!* Lastwagen und Autos verstopfen die Innenstadt."),
		goal: ([m]) => m === 1,
	},
	finalLook: "m1",
	hook: "Ein riesiges *Möbelhaus* sucht einen Platz. Wohin damit?",
	found: "Jedes Viertel hat *seine Aufgabe*. Das heißt *funktionale Gliederung*.",
	pieces: [
		{
			title: "Was eine Stadt ausmacht",
			text: "*Viele Menschen* auf engem Raum, dichte und hohe *Bebauung*, viele *Arbeitsplätze*, Geschäfte, Schulen, Krankenhäuser, Kultur, *Busse und Bahnen*.",
			look: "0",
		},
		{
			title: "Vier Aufgaben",
			text: "*Innenstadt (City)*: Einkaufen, Banken, Ämter, Kultur. *Wohngebiete* ringsum. *Gewerbe und Industrie* am Rand, an Autobahn und Bahn. *Parks und Sportplätze* zur Erholung.",
			look: "namen",
		},
		{
			title: "Teure Mitte",
			text: "In der City ist der Boden *am teuersten*. *Läden und Büros* können ihn bezahlen, Wohnungen kaum. Darum *wohnen* dort nur wenige, obwohl tagsüber viel los ist.",
			look: "m0",
		},
	],
	rounds: [
		spot(
			"Wo machst du das?",
			"Tippe auf das passende Viertel.",
			"0",
			[["mitte", ...QUARTERS.mitte, "rote Fläche in der Mitte mit Rathaus", 60], ["wohnen", ...QUARTERS.wohnen, "gelbe Fläche links mit Wohnhäusern", 80], ["gewerbe", ...QUARTERS.gewerbe, "graue Fläche rechts mit Fabrik und Halle", 80], ["gruen", ...QUARTERS.gruen, "grüne Fläche unten mit Teich", 56]],
			[
				["Du brauchst einen neuen Ausweis.", "mitte", "Das macht das Rathaus."],
				["Ein Lastwagen holt Pakete ab.", "gewerbe", "Die Halle steht an der Autobahn."],
				["Du willst auf der Wiese Fußball spielen.", "gruen", "Suche Bäume und Wasser."],
				["Abends gehst du nach Hause.", "wohnen", "Wo stehen die meisten Wohnhäuser?"],
			],
			"Du findest dich zurecht!",
		),
		place(
			"boxes",
			"Welches Viertel ist gemeint?",
			"Ordne die Beschreibungen zu.",
			[["i", "Innenstadt", "fire"], ["w", "Wohngebiet", "sun"], ["g", "Gewerbegebiet", "plain"], ["e", "Erholungsfläche", "land"]],
			[
				["Fußgängerzone mit Kaufhäusern", "i", "Dort ist tagsüber viel los."],
				["Rathaus, Banken und Museen", "i", "Sie liegen im Zentrum."],
				["Mehrfamilienhäuser mit Spielplatz", "w", "Hier wohnen viele Menschen."],
				["Lagerhallen an der Autobahnausfahrt", "g", "Sie brauchen Platz und Straßen."],
				["Fabrik mit Gleisanschluss", "g", "Hier wird produziert."],
				["Stadtpark mit Liegewiese", "e", "Hier ruhst du dich aus."],
			],
			"Kein Durcheinander: Alles hat seinen Platz!",
		),
		mark(
			"notes",
			"Platz für das Möbelhaus",
			"Welche Gründe sprechen für den Platz *an der Autobahn*?",
			[
				["Lastwagen kommen leicht hin.", "Möbel sind schwer und groß.", true],
				["Dort ist viel Platz für Halle und Parkplätze.", "In der City ist es eng.", true],
				["Der Boden ist billiger als in der City.", "In der Mitte ist er am teuersten.", true],
				["Dort wohnen die meisten Menschen.", "Dort wohnt fast niemand."],
				["Man kommt mit der U-Bahn bis vor die Tür.", "Am Stadtrand ist das eher selten."],
			],
			"Guter Standort, gut begründet!",
		),
	],
	tip: "Wer kann die teuerste Fläche der Stadt bezahlen?",
	slips: ["Dort stehen sogar besonders hohe Häuser.", "Gerade dort treffen sich viele Linien."],
	practice: [
		choice("c1", "Warum liegen Fabriken oft am *Stadtrand*?", "Sie brauchen Platz und gute Verkehrswege.", [["Dort ist die Aussicht schöner.", "Darauf kommt es nicht an."], ["Dort ist der Boden am teuersten.", "Am teuersten ist er in der City."]], "Außerdem machen sie oft Lärm.", "Denk an die Lastwagen."),
		tap("t1", "Was findest du in der *Innenstadt*?", ["Kaufhaus", "Rathaus", "Kuhweide", "Museum"], [0, 1, 3], "Kühe weiden auf dem Land.", "Eines passt aufs Dorf."),
	],
	bonus: [
		choice(
			"c3",
			"Ein alter Park soll Parkplatz werden. Welche Funktion geht verloren?",
			"Erholung",
			[["Einkaufen", "Ein Park ist vor allem ein Ort zum Ausruhen. Wo kaufst du ein?"], ["Verkehr", "Parkplätze schaffen Platz für Autos. Welche Nutzung der Grünfläche fällt weg?"]],
			"Die Erholung geht verloren. Auf einer Grünfläche kann man spazieren und ausruhen. Auf dem Parkplatz steht der Verkehr im Vordergrund.",
		),
		bonusTap(
			"plan",
			"Ein Viertel soll Raum für Wohnen und Erholung bieten. Welche zwei Vorhaben erfüllen zusammen genau diese beiden Aufgaben?",
			["Wohnhäuser an einer ruhigen Straße", "Büros einer Bank", "eine Lagerhalle mit Gleisanschluss", "ein öffentlicher Sportplatz"],
			[0, 3],
			"Wohnhäuser dienen dem Wohnen, ein öffentlicher Sportplatz der Erholung. Bankbüros und Lagerhalle sind vor allem Arbeitsorte.",
			"Stelle dir vor, wo Familien leben und wo sie ihre Freizeit verbringen können.",
		),
	],
	jobs: ["Beschreibe die funktionale Gliederung einer Stadt von innen nach außen.", "Möbelhaus: Fußgängerzone oder Autobahn? Empfiehl und begründe."],
	starts: ["In der Mitte liegt …", "Rundherum …", "Ich empfehle …, weil …"],
	topic: "Jedes Viertel hat seine Aufgabe",
	note: "Das Möbelhaus steht an der Autobahn.",
};

const outward: StudioLesson = {
	id: "geogym5-suburbanisierung",
	picture: suburb,
	explore: {
		kind: "slide",
		from: "früher",
		to: "heute",
		label: "Zeit",
		stops: [
			"Wohnungen in der *Kernstadt* sind knapp und teuer. Die ersten Familien suchen Platz.",
			"Neue Häuser mit Garten am Rand des *Dorfes*. Morgens geht es zur Arbeit in die Stadt.",
			"Das Dorf wächst weiter. Aus *Feldern* wird *Bauland*.",
			"Auch *Supermärkte und Betriebe* ziehen hinaus. Auf der Straße staut es sich.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Links die Stadt, rechts ein stilles Dorf. Spul vor! Was wird aus den *Feldern*?",
	found: "*Menschen und Betriebe* ziehen aus der Kernstadt ins Umland: *Suburbanisierung*.",
	pieces: [
		{
			title: "Gründe für den Umzug",
			text: "Ein *Haus mit Garten*, mehr Platz und Ruhe. Bauland ist im Umland *günstiger*. Mit *Auto oder S-Bahn* bleibt die Arbeit in der Stadt erreichbar.",
			look: "1",
		},
		{
			title: "Folgen für das Umland",
			text: "Die Gemeinden *wachsen*. Sie brauchen neue Kindergärten, Schulen und Straßen. *Felder und Wiesen* verschwinden, Boden wird *versiegelt*.",
			look: "2",
		},
		{
			title: "Folgen für alle",
			text: "Mehr *Pendler*, mehr *Staus und Abgase*. Die Innenstadt kann Kundschaft an *Einkaufszentren* auf der grünen Wiese verlieren.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Grund oder Folge?",
			"Warum zieht man um, und was passiert dann?",
			[["g", "Grund", "sun"], ["f", "Folge", "fire"]],
			[
				["Bauland ist im Umland günstiger.", "g", "Das lockt Familien an."],
				["Die Kinder wünschen sich einen Garten.", "g", "Das ist ein Wunsch vor dem Umzug."],
				["Die S-Bahn ist in 20 Minuten in der Stadt.", "g", "So bleibt die Arbeit erreichbar."],
				["Felder werden zu Neubaugebieten.", "f", "Das passiert, weil viele kommen."],
				["Morgens stauen sich die Autos.", "f", "Viele pendeln jetzt."],
				["Die Gemeinde braucht einen neuen Kindergarten.", "f", "Es wohnen mehr Kinder dort."],
			],
			"Ursache und Wirkung getrennt!",
		),
		mark(
			"notes",
			"Wer sieht das wie?",
			"200 Häuser auf einem Acker? Tippe auf die Sätze, die *gegen* das Baugebiet sprechen.",
			[
				["Regen kann auf versiegeltem Boden nicht versickern.", "Das sagt der Umweltschutz.", true],
				["Ich verliere mein bestes Feld.", "Das sagt die Landwirtin.", true],
				["Es kommen noch mehr Autos.", "Das sagen Anwohner.", true],
				["Endlich finden Familien ein Zuhause.", "Das ist ein Grund dafür."],
				["Die Gemeinde bekommt mehr Einwohner für ihre Vereine.", "Das ist ein Grund dafür."],
			],
			"Alle Seiten gehört!",
		),
		talk(
			"Bauen oder nicht?",
			"Herr Brandl plant 200 Einfamilienhäuser. Mach faire Vorschläge.",
			"mayor",
			"leonie",
			[
				["Viele Familien suchen ein Zuhause!", [["Stimmt. Vielleicht geht es mit weniger Fläche?", "", true], ["Die sollen woanders hin.", "Damit löst du nichts."], ["Dann bauen Sie doch 400!", "Dann geht noch mehr Boden verloren."]]],
				["Und wie soll das gehen?", [["Mit Reihenhäusern und kleinen Wohnhäusern.", "", true], ["Mit Zelten.", "Das ist kein Zuhause."], ["Mit noch größeren Gärten.", "Dann brauchst du mehr Fläche."]]],
				["Und der Verkehr?", [["Bauen Sie nahe am S-Bahnhof, mit Radweg.", "", true], ["Einfach die Straße doppelt so breit machen.", "Das kostet noch mehr Boden."], ["Stau gehört dazu.", "Er lässt sich verringern."]]],
			],
			"Das rechnen wir noch einmal durch!",
			"Weniger Fläche, gleich viele Wohnungen!",
		),
	],
	tip: "Wohin zeigte der Pfeil am Anfang deiner Zeitreise?",
	slips: ["Das wäre genau die andere Richtung.", "Beim Abreißen zieht niemand ins Umland."],
	practice: [
		choice("c1", "Was ist die *Kernstadt*?", "die Stadt selbst, ohne ihr Umland", [["das Dorf vor der Stadt", "Das gehört zum Umland."], ["ein Kraftwerk", "Mit Atomkernen hat sie nichts zu tun."]], "Aus ihr ziehen die Menschen ins Umland.", "Denk an den Kern eines Apfels."),
		tap("t1", "Welche *Folgen* hat die Suburbanisierung?", ["mehr Pendler", "mehr Felder", "versiegelter Boden", "wachsende Dörfer"], [0, 2, 3], "Felder werden weniger.", "Schau auf das letzte Bild."),
	],
	bonus: [
		choice(
			"kunden",
			"Nach der Eröffnung eines Einkaufszentrums am Stadtrand verkauft ein Schuhladen in der City weniger. Welche Beobachtung spricht dafür, dass Kunden abgewandert sind?",
			"Frühere Stammkunden kaufen ihre Schuhe jetzt im neuen Zentrum.",
			[["Die Stadt hat mehr Einwohner als früher.", "Die Einwohnerzahl sagt wenig darüber aus, wo jemand einkauft."], ["Im neuen Zentrum wurden zusätzliche Parkplätze gebaut.", "Parkplätze können Besucher anlocken. Wer hat tatsächlich das Geschäft gewechselt?"]],
			"Wenn frühere Stammkunden ihre Schuhe im neuen Zentrum kaufen, fehlen genau diese Käufer dem Laden in der City. Die anderen Beobachtungen belegen keinen Wechsel.",
		),
		bonusTap(
			"umzug",
			"Eine Familie zieht aus der Stadt ins Umland. Welche zwei Gründe erklären, warum sie dort ein Haus bauen und ihren Arbeitsplatz in der Stadt behalten kann?",
			["günstigeres Bauland", "mehr Staus auf der Strecke", "weniger freie Grundstücke im Umland", "eine S-Bahn in die Stadt"],
			[0, 3],
			"Günstigeres Bauland erleichtert den Hausbau. Mit der S-Bahn bleibt der Arbeitsplatz in der Stadt erreichbar. Staus und knappe Grundstücke wären Hindernisse.",
			"Suche einen Vorteil für den Bau und einen für den Arbeitsweg.",
		),
	],
	jobs: ["Erkläre die Suburbanisierung: Gründe und zwei Folgen.", "200 Häuser auf einem Acker: Was sagen Gemeinde, Landwirtin, Umweltschutz?"],
	starts: ["Viele Familien ziehen …", "Im Umland wächst …", "Der Boden wird …"],
	topic: "Die Stadt wächst ins Umland",
	note: "Aus Feldern wurden Häuser.",
};

const daytime: StudioLesson = {
	id: "geogym5-stadt-umland",
	picture: commute,
	explore: {
		kind: "slide",
		from: "früh",
		to: "spät",
		label: "Tageszeit",
		stops: [
			"Fast alle schlafen noch *im Umland*.",
			"*Berufsverkehr*: Viele fahren zur Arbeit und Schule in die *Stadt*.",
			"Die Dörfer sind leer, die Stadt ist *voll*.",
			"Alle wollen *nach Hause*. Straßen und Bahnen sind wieder voll.",
			"Ruhe. Morgen beginnt alles *von vorn*.",
		],
		goal: 4,
	},
	finalLook: "1",
	hook: "Ein Tag, ein Dorf, eine Stadt. *Wo* sind die Menschen um 7, 12 und 17 Uhr?",
	found: "Wer regelmäßig zwischen Wohnort und Arbeit oder Schule fährt, ist ein *Pendler*.",
	pieces: [
		{
			title: "Mehr als sie selbst braucht",
			text: "Eine Stadt bietet mehr *Arbeitsplätze, Schulen, Krankenhäuser und Geschäfte*, als ihre Einwohner brauchen. Dieses Mehr heißt *Bedeutungsüberschuss*. Solche Städte sind *zentrale Orte*.",
			look: "stadt",
		},
		{
			title: "Das Umland gibt zurück",
			text: "*Wohnraum, Erholung, Trinkwasser, Lebensmittel* und *Arbeitskräfte*: Ohne ihr Umland könnte die Stadt nicht leben.",
			look: "umland",
		},
		{
			title: "In beide Richtungen",
			text: "Manche wohnen in der Stadt und arbeiten *draußen* in einem Betrieb. Am vollsten ist es morgens und am späten Nachmittag, im *Berufsverkehr*.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wer bietet was?",
			"Stadt und Umland brauchen einander.",
			[["s", "Stadt für das Umland", "fire"], ["u", "Umland für die Stadt", "land"]],
			[
				["Krankenhaus mit Fachabteilungen", "s", "Das lohnt sich nur für viele Menschen."],
				["Gymnasium und Berufsschule", "s", "Kinder aus vielen Dörfern fahren hin."],
				["Theater und großes Kino", "s", "Dafür braucht es viel Publikum."],
				["Trinkwasser aus Brunnen", "u", "In der Stadt ist wenig Platz dafür."],
				["Wälder und Seen zur Erholung", "u", "Am Wochenende fahren viele hinaus."],
				["Milch, Gemüse und Getreide", "u", "Das kommt von den Höfen."],
			],
			"Ein Geben und Nehmen!",
		),
		spot(
			"Wohin musst du?",
			"Tippe auf den passenden Ort.",
			"2",
			[["klinik", ...CITY_SPOTS.klinik, "weißes Haus mit rotem Kreuz", 44], ["schule", ...CITY_SPOTS.schule, "großes Haus mit rotem Dach", 44], ["see", ...CITY_SPOTS.see, "kleiner See links unten", 40], ["haus", ...CITY_SPOTS.haus, "Wohnhäuser im Dorf", 56]],
			[
				["Dein Arm ist gebrochen.", "klinik", "Suche das rote Kreuz."],
				["Du bist auf dem Gymnasium in der Kreisstadt.", "schule", "Suche das große Haus in der Stadt."],
				["Am Sonntag willst du baden.", "see", "Suche Wasser."],
				["Abends willst du nach Hause ins Dorf.", "haus", "Suche die kleinen Häuser."],
			],
			"Stadt und Umland gehören zusammen!",
		),
		mark(
			"notes",
			"Was hilft gegen den Stau?",
			"Jeden Morgen steht alles. Welche Vorschläge *verringern* den Autoverkehr?",
			[
				["Züge und Busse fahren öfter.", "Dann lohnt sich das Umsteigen.", true],
				["Am Bahnhof gibt es Parkplätze zum Umsteigen in den Zug.", "Park and Ride heißt das.", true],
				["Wer kann, arbeitet an manchen Tagen zu Hause.", "Dann fällt die Fahrt weg.", true],
				["Benzin wird verschenkt.", "Dann fahren eher mehr Autos."],
				["Alle fahren genau um 7 Uhr los.", "Dann wird der Stau noch länger."],
			],
			"Damit käme Bewegung in den Verkehr!",
		),
	],
	tip: "„Überschuss“ heißt: mehr, als man selbst braucht.",
	slips: ["Es geht nicht um die Zahl der Einwohner.", "Das Alter spielt keine Rolle."],
	practice: [
		choice("c1", "Wer ist ein *Pendler*?", "Leonie fährt jeden Tag mit dem Bus zur Schule in die Kreisstadt.", [["Luis fährt einmal im Jahr ans Meer.", "Pendeln heißt: regelmäßig."], ["Kian geht zu Fuß in den Garten.", "Das ist kein Weg zu Arbeit oder Schule."]], "Pendler fahren regelmäßig hin und her.", "Achte auf „jeden Tag“."),
		tap("t1", "Was bietet das *Umland* der Stadt?", ["Trinkwasser", "Erholung", "Universitätsklinik", "Lebensmittel"], [0, 1, 3], "Große Kliniken liegen in der Stadt.", "Eines findest du nur in großen Städten."),
	],
	bonus: [
		bonusType(
			"klinik",
			"Eine Klinik versorgt 200 000 Menschen. Alle 60 000 Einwohner der Stadt gehören dazu. Wie viele versorgte Menschen wohnen außerhalb der Stadt?",
			["140000", "140 000"],
			"Die Stadtbewohner sind in der Gesamtzahl schon enthalten. 200 000 minus 60 000 ergibt 140 000 Menschen aus dem Umland und anderen Orten.",
			"Ziehe die Zahl der Stadtbewohner von der Gesamtzahl ab.",
		),
		choice(
			"gegenstrom",
			"Mira wohnt im Dorf und arbeitet in der Stadt. Tim wohnt in der Stadt und arbeitet im Dorf. Beide fahren morgens zur Arbeit. Was folgt daraus?",
			"Morgens gibt es Fahrten in beide Richtungen.",
			[["Beide müssen morgens in die Stadt fahren.", "Prüfe Tims Arbeitsort. Wohin fährt er von seiner Wohnung aus?"], ["Die Straßen sind in beiden Richtungen gleich voll.", "Zwei Beispiele zeigen mögliche Fahrtrichtungen. Sagen sie etwas über die Zahl aller Fahrzeuge?"]],
			"Mira fährt morgens in die Stadt, Tim ins Dorf. Es gibt also Fahrten in beide Richtungen. Aus zwei Wegen lässt sich die Stärke des Verkehrs nicht ablesen.",
		),
	],
	jobs: ["Erkläre Stadt und Umland mit dem Begriff „Bedeutungsüberschuss“.", "Jeden Morgen Stau: Entwickle zwei Vorschläge und bewerte sie."],
	starts: ["Die Stadt bietet …", "Das Umland gibt …", "Gegen den Stau …"],
	topic: "Ein Tag mit den Pendlern",
	note: "7 Uhr: Alle wollen in die Stadt.",
};

const COL: Control = { id: "c", label: "Buchstabe", stops: COLUMNS };
const ROW: Control = { id: "r", label: "Zahl", stops: ["1", "2", "3", "4"] };
const readSquare = ([c0, r0]: number[]): string => {
	const here = PLACES.find(([, x, y]) => x === c0 && y === r0);
	return `Planquadrat *${COLUMNS[c0]}${r0 + 1}*${here ? `: Hier ist ${here[0] === "Museum" || here[0] === "Rathaus" ? "das" : "der"} *${here[0]}*!` : ": Hier sind nur Straßen und Häuser."}`;
};
const find: StudioLesson = {
	id: "geogym5-stadtplan",
	picture: cityMap,
	explore: { kind: "tune", controls: [COL, ROW], start: [0, 0], read: readSquare, goal: ([c0, r0]) => c0 === 4 && r0 === 2 },
	finalLook: "c4 r2",
	hook: "Treffpunkt *Bahnhof*! Im Verzeichnis steht: *E3*. Stell das Planquadrat ein.",
	found: "Buchstabe und Zahl zusammen führen dich zum richtigen *Planquadrat*.",
	pieces: [
		{
			title: "Der Stadtplan",
			text: "Er hat einen *großen Maßstab*, oft 1 : 10 000 bis 1 : 20 000. Das *Straßenverzeichnis* nennt das Planquadrat, die *Legende* erklärt die Zeichen. Digital siehst du auch deinen *Standort*.",
			look: "c2 r1",
		},
		{
			title: "Einen Weg beschreiben",
			text: "Nimm *Straßennamen, Himmelsrichtungen* und *auffällige Gebäude*: „Geh vom Bahnhof die Bahnhofstraße nach *Westen*, dann nach *Norden* zum Rathaus.“",
			look: "weg",
		},
		{
			title: "Der Netzplan",
			text: "Er zeigt *Linien und Umstiege* von Bus und Bahn. Aber er ist *nicht maßstabsgetreu*: Linien sind begradigt, Abstände stimmen nicht.",
			picture: lines,
			look: "0",
		},
	],
	rounds: [
		tune(
			"Drei Ziele",
			"Such das Ziel auf dem Plan und stell sein Planquadrat ein.",
			[COL, ROW],
			[4, 3],
			readSquare,
			[
				["Das Museum: lila Zeichen mit Säulen", ([c0, r0]) => c0 === 1 && r0 === 0, "Lies den Buchstaben oben und die Zahl links ab."],
				["Das Rathaus: rotes Zeichen mit Stern", ([c0, r0]) => c0 === 2 && r0 === 1, "Es liegt in der Mitte des Plans."],
				["Der Stadtpark: grüne Fläche mit Bäumen", ([c0, r0]) => c0 === 0 && r0 === 3, "Er liegt ganz links unten."],
			],
			"Du findest jede Adresse!",
		),
		place(
			"boxes",
			"Stadtplan oder Netzplan?",
			"Welcher Plan ist gemeint?",
			[["s", "Stadtplan", "map"], ["n", "Netzplan", "fire"]],
			[
				["hat eine Maßstabsleiste", "s", "Nur er ist maßstabsgetreu."],
				["Straßenverzeichnis mit Planquadraten", "s", "Dort suchst du Straßen."],
				["zeigt Parks und Gebäude", "s", "Er zeigt die Stadt von oben."],
				["Linien sind schnurgerade gezeichnet.", "n", "So ist er leichter zu lesen."],
				["Jede Linie hat ihre eigene Farbe.", "n", "Rote, blaue und grüne Linie"],
				["zeigt, wo du umsteigst", "n", "Suche den großen Punkt."],
			],
			"Zu jeder Frage der richtige Plan!",
		),
		place(
			"steps",
			"Vom Bahnhof ins Museum",
			"Eine Klasse in einer fremden Stadt. Was tut sie der Reihe nach?",
			[["1", "1.", "map"], ["2", "2.", "map"], ["3", "3.", "fire"], ["4", "4.", "land"]],
			[
				["Im Verzeichnis das Museum nachschlagen: B1", "1", "Zuerst muss sie wissen, wo es liegt."],
				["Auf dem Stadtplan die nächste Haltestelle suchen", "2", "Jetzt kennt sie das Planquadrat."],
				["Auf dem Netzplan Linie und Umstieg wählen", "3", "Jetzt kennt sie die Haltestelle."],
				["Aussteigen und das letzte Stück mit dem Stadtplan gehen", "4", "Das ist der Schluss."],
			],
			"Zwei Pläne, ein Ziel!",
		),
	],
	tip: "Was stimmt auf dem Netzplan nicht mit der Wirklichkeit überein?",
	slips: ["Umstiege zeigt er gerade besonders gut.", "Die Reihenfolge stimmt immer."],
	practice: [
		choice("c1", "Was erklärt die *Legende*?", "die Zeichen auf dem Plan", [["die Sagen der Stadt", "Hier ist die Kartenlegende gemeint."], ["die Fahrzeiten der Busse", "Die stehen im Fahrplan."]], "Zum Beispiel: Kreuz für Kirche.", "Sie steht am Rand der Karte."),
		type("w1", "Im Verzeichnis steht „Ringstraße D2“. Welcher Buchstabe gehört zum Planquadrat?", ["D"], "D ist die Spalte, 2 die Zeile.", "Der Buchstabe steht vor der Zahl."),
	],
	bonus: [
		{ ...bonusType(
			"umstieg",
			"Die blaue Linie fährt vom Markt über den Park zum See, die rote vom Bahnhof über den Park zur Schule. Wo musst du vom Markt zur Schule umsteigen?",
			["Park", "am Park", "im Park", "beim Park", "Haltestelle Park"],
			"Am Markt fährt die blaue Linie. Nur die rote fährt zur Schule. Beide halten am Park, dort kannst du umsteigen.",
			"Suche die Haltestelle, die in beiden Linien vorkommt.",
		), diagram: network },
		bonusTap(
			"weg",
			"Deine Freundin will vom Bahnhof zur Kirche. Welche zwei Angaben beschreiben den Weg eindeutig, auch wenn sie in die andere Richtung schaut als du?",
			["die Bahnhofstraße bis zur ersten Kreuzung nehmen", "die Straße links von mir nehmen", "ab der Kreuzung nach Westen zum Kirchturm gehen", "dort in meine Richtung abbiegen"],
			[0, 2],
			"Die Bahnhofstraße bis zur ersten Kreuzung und dann Westen zum Kirchturm legen Weg und Richtung fest. Beide Angaben bleiben beim Umdrehen gleich. „Links von mir“ hängt vom Standpunkt ab.",
			"Welche Hinweise kann jemand auf dem Plan finden, ohne dich zu sehen?",
		),
	],
	jobs: ["Beschreibe mit einem Stadtplan den Weg vom Bahnhof zu einem Museum.", "Vom Hauptbahnhof zum Deutschen Museum: Wozu brauchst du beide Pläne?"],
	starts: ["Vom Bahnhof gehst du nach …", "Der Netzplan zeigt …", "Der Stadtplan hilft …"],
	topic: "Mit E3 zum Bahnhof",
	note: "Planquadrat E3: Bahnhof gefunden!",
};

const mapped: StudioLesson = {
	id: "geogym5-kartierung",
	picture: survey,
	explore: {
		kind: "slide",
		from: "leer",
		to: "fertig",
		label: "Wie viele Häuser sind kartiert?",
		stops: [
			"Sechs Häuser. Wie werden sie *genutzt*?",
			"Unten *Brotladen*: Rot. Oben *Wohnung*: Gelb.",
			"Unten *Café*: Orange. Oben wieder Gelb.",
			"*Arztpraxis* unten, Büros oben: beides Blau.",
			"Der Laden unten ist *leer*: Grau.",
			"*Mode* unten: Rot. Oben Büros: Blau.",
			"Hier wird unten und oben *gewohnt*: Gelb.",
		],
		goal: 6,
	},
	finalLook: "farbe",
	hook: "Geh mit Malin die Straße entlang. Jedes *Stockwerk* bekommt seine Farbe!",
	found: "Unten Rot, Orange und Blau, oben viel Gelb: Auf einen Blick siehst du, was in der Straße *los ist*.",
	pieces: [
		{
			title: "Erst die Leitfrage",
			text: "Eine *Nutzungskartierung* beantwortet eine *Leitfrage*, zum Beispiel: „Ist unsere Hauptstraße eine typische *Einkaufsstraße*?“ Du brauchst eine *Grundkarte* mit den Häusern.",
			look: "0",
		},
		{
			title: "Dann die Farben",
			text: "Lege die *Legende* vorher fest. *Erdgeschoss und Obergeschoss* trägst du *getrennt* ein, weil sie oft verschieden genutzt werden.",
			picture: legend,
			look: "0",
		},
		{
			title: "Auszählen und antworten",
			text: "Zeichne die Karte sauber, zähle und stelle das Ergebnis als *Säulendiagramm* dar. Viele *leere Läden* zeigen, dass eine Straße an Bedeutung verliert.",
			picture: tally,
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Farbe?",
			"Ordne die Nutzung der richtigen Farbe zu.",
			[["g", "Gelb: Wohnen", "sun"], ["r", "Rot: Einzelhandel", "fire"], ["o", "Orange: Gastronomie", "earth"], ["b", "Blau: Dienstleistung", "water"]],
			[
				["Familie Yilmaz im 1. Stock", "g", "Hier lebt jemand."],
				["Buchladen", "r", "Hier wird etwas verkauft."],
				["Schuhgeschäft", "r", "Hier wird etwas verkauft."],
				["Eisdiele", "o", "Hier isst man etwas."],
				["Zahnarztpraxis", "b", "Hier wird dir geholfen."],
				["Bank", "b", "Sie bietet einen Dienst an."],
			],
			"Die Legende sitzt!",
		),
		place(
			"steps",
			"So läuft eine Kartierung",
			"Bringe die Schritte in die richtige Reihenfolge.",
			[["1", "1.", "map"], ["2", "2.", "sun"], ["3", "3.", "people"], ["4", "4.", "water"], ["5", "5.", "land"]],
			[
				["Leitfrage formulieren", "1", "Zuerst musst du wissen, was du wissen willst."],
				["Grundkarte und Farblegende vorbereiten", "2", "Das geht noch im Klassenzimmer."],
				["Straße abgehen, jedes Geschoss eintragen", "3", "Jetzt bist du draußen."],
				["Karte sauber zeichnen und auszählen", "4", "Das machst du nach dem Rundgang."],
				["Leitfrage beantworten", "5", "Das ist das Ziel."],
			],
			"Dein Forschungsplan steht!",
		),
		mark(
			"notes",
			"Was sagt das Ergebnis?",
			"20 Erdgeschosse: 8 Läden, 3 Cafés, 4 Praxen und Büros, 2 Wohnungen, 3 leere Läden. Was *stimmt*?",
			[
				["Am häufigsten sind Läden.", "8 von 20: mehr als alles andere.", true],
				["Läden und Cafés zusammen sind mehr als die Hälfte.", "8 + 3 = 11 von 20", true],
				["Die leeren Läden sollte man im Auge behalten.", "3 von 20 stehen leer.", true],
				["Im Erdgeschoss wird vor allem gewohnt.", "Nur 2 von 20 sind Wohnungen."],
				["Hier gibt es keine Ärzte und Büros.", "Es sind 4 Praxen und Büros."],
			],
			"Leitfrage beantwortet!",
		),
	],
	tip: "Was war beim Brotladen oben, was unten?",
	slips: ["Oben wird meistens gewohnt.", "Das Erdgeschoss siehst du am besten."],
	practice: [
		choice("c1", "Was ist eine *Leitfrage*?", "die Frage, die deine Karte beantworten soll", [["die Frage nach dem Weg", "Gemeint ist die Forschungsfrage."], ["die letzte Frage im Test", "Sie steht ganz am Anfang."]], "Mit ihr fängt jede Kartierung an.", "Sie leitet dich durch die Arbeit."),
		type("w1", "Welche Farbe bekommt in unserer Legende ein leerer Laden?", ["Grau", "grau"], "Grau steht für Leerstand.", "Es ist die unauffälligste Farbe."),
	],
	bonus: [
		bonusType(
			"leerstand",
			"Ihr kartiert dieselben 20 Ladenräume zweimal. Erst steht einer leer, später sind es sechs. Um wie viele Räume ist der Leerstand gestiegen?",
			["5", "fünf", "5 Räume", "5 Läden"],
			"Sechs Räume stehen jetzt leer, einer war es schon vorher. Die Zahl der leeren Räume ist also um 6 minus 1, das heißt um 5 gestiegen.",
			"Vergleiche die beiden Leerstandszahlen. Die Gesamtzahl der Ladenräume bleibt gleich.",
		),
		choice(
			"vergleich",
			"Zwei Gruppen wollen ihre Kartierungen vergleichen. Gruppe A nutzt Rot für Geschäfte, Gruppe B für Wohnungen. Was müssen sie vor dem Zusammenzählen tun?",
			"Beide Karten mit derselben Legende neu kennzeichnen.",
			[["Alle roten Flächen direkt als Geschäfte zählen.", "Was bedeutet Rot in der zweiten Gruppe? Prüft, ob ihr dabei dasselbe zählt."], ["Nur die Überschriften der Karten angleichen.", "Der Titel ändert die Bedeutung der Farben nicht. Welche Zeichenerklärung muss übereinstimmen?"]],
			"Mit einer gemeinsamen Legende kennzeichnen beide Gruppen gleiche Nutzungen gleich. Erst dann lassen sich die Geschäfte und Wohnungen getrennt zusammenzählen.",
		),
	],
	jobs: ["Wie bereitest du eine Kartierung deiner Hauptstraße vor und wertest sie aus?", "8 Läden, 3 Cafés, 4 Dienste, 2 Wohnungen, 3 leer: eine lebendige Einkaufsstraße?"],
	starts: ["Unsere Leitfrage lautet …", "Im Erdgeschoss …", "Daraus schließe ich …"],
	topic: "Eine Straße bekommt Farbe",
	note: "Unten Läden, oben Wohnungen: alles eingetragen.",
};

const TRAFFIC: Control = { id: "v", label: "Straße", stops: ["Autos", "Bus und Rad"] };
const GREENERY: Control = { id: "g", label: "Häuser und Gehweg", stops: ["kahl", "begrünt"] };
const LOT: Control = { id: "p", label: "Freie Fläche", stops: ["Parkplatz", "Treffpunkt"] };
const rebuild: StudioLesson = {
	id: "geogym5-nachhaltige-stadt",
	picture: street,
	explore: {
		kind: "tune",
		controls: [TRAFFIC, GREENERY, LOT],
		start: [0, 0, 0],
		read: ([v, g, p]) => `${v ? "*Leise und sauber*, alle kommen voran." : "*Stau, Lärm, Abgase*."} ${g ? "Bäume geben *Schatten*." : "Im Sommer ist es *heiß*."} ${p ? "Man *trifft sich*." : "Hier parken nur Autos."}`,
		goal: ([v, g, p]) => v === 1 && g === 1 && p === 1,
	},
	finalLook: "v1 g1 p1",
	hook: "Bau diese Straße um! Ändere *alle drei* Dinge.",
	found: "Gut für *Menschen*, gut für das *Klima*: So wird eine Stadt *nachhaltig*.",
	pieces: [
		{
			title: "Anders unterwegs",
			text: "Mehr Platz für *Fuß- und Radwege*, gute *Busse und Bahnen*, weniger Autos in der Innenstadt, *Tempo 30* in Wohngebieten.",
			look: "v1 g0 p0",
		},
		{
			title: "Grün gegen Hitze",
			text: "*Bäume, Parks, grüne Dächer und Fassaden* kühlen im Sommer und spenden *Schatten*. Sie halten *Regenwasser* zurück, das sonst die Kanäle überlastet.",
			look: "v0 g1 p0",
		},
		{
			title: "Kurze Wege für alle",
			text: "Lieber *alte Bahn- und Fabrikflächen* bebauen als neue Felder. Wohnen, Arbeiten und Einkaufen *mischen*. Treffpunkte und *barrierefreie* Wege helfen Kindern, Älteren und Menschen mit Behinderung.",
			look: "v1 g1 p1",
		},
	],
	rounds: [
		tune(
			"Drei Wünsche",
			"Bewohner melden sich. Erfülle immer genau einen Wunsch und lass den Rest, wie er ist.",
			[TRAFFIC, GREENERY, LOT],
			[0, 0, 0],
			([v, g, p]) => ["Noch ist alles *wie früher*.", "*Eine* Sache ist anders.", "*Zwei* Dinge sind anders.", "*Alles* ist umgebaut."][v + g + p],
			[
				["„Im Sommer ist es hier viel zu heiß!“", ([v, g, p]) => g === 1 && v === 0 && p === 0, "Was gibt Schatten? Ändere nur das."],
				["„Ich will auch sicher Rad fahren!“ Die Bäume bleiben.", ([v, g, p]) => v === 1 && g === 1 && p === 0, "Ändere die Straße und lass die Bäume stehen."],
				["„Wo können wir uns treffen?“ Alles andere bleibt.", ([v, g, p]) => v === 1 && g === 1 && p === 1, "Was könnte aus dem Parkplatz werden?"],
			],
			"Alle Wünsche erfüllt!",
		),
		place(
			"boxes",
			"Woran setzt das an?",
			"Ordne die Ideen.",
			[["v", "Verkehr", "map"], ["g", "Grün und Klima", "land"], ["w", "Zusammenleben", "people"]],
			[
				["Ein Radweg ersetzt eine Autospur.", "v", "Hier geht es ums Fahren."],
				["Der Bus kommt alle zehn Minuten.", "v", "Hier geht es ums Fahren."],
				["Auf dem Parkhausdach wachsen Kräuter.", "g", "Hier wachsen Pflanzen."],
				["Eine Reihe schattiger Bäume", "g", "Hier wachsen Pflanzen."],
				["Wohnungen und Schule auf altem Fabrikgelände", "w", "Hier geht es ums Wohnen."],
				["Platz mit Bänken und Spielgeräten", "w", "Hier treffen sich Menschen."],
			],
			"Drei Baustellen, ein Ziel!",
		),
		talk(
			"Nicht alle sind dafür",
			"Oma Hilde ist skeptisch. Nimm ihre Sorgen ernst!",
			"oma",
			"kian",
			[
				["Und wo parkt meine Enkelin, wenn sie mich besucht?", [["Ein paar Plätze bleiben, und der Bus hält vor der Tür.", "", true], ["Sie soll dich nicht besuchen.", "Das löst ihre Sorge nicht."], ["Pech gehabt.", "So überzeugst du niemanden."]]],
				["Ich gehe am Stock. Radwege helfen mir nicht!", [["Dafür werden die Gehwege breiter und ohne Stufen.", "", true], ["Dann fahr eben Rad.", "Das kann nicht jeder."], ["Bleib einfach zu Hause.", "Die Stadt soll für alle da sein."]]],
				["Und was habe ich von den Bäumen?", [["Schatten auf der Bank und kühlere Sommer.", "", true], ["Nichts.", "Doch! Denk an heiße Tage."], ["Mehr Parkplätze.", "Bäume schaffen keine Parkplätze."]]],
			],
			"Na gut. Aber die Bank kommt in den Schatten!",
			"Sorgen gehört, Plan verbessert!",
		),
	],
	tip: "Was wurde besser, als du auf „begrünt“ gestellt hast?",
	slips: ["Bäume brauchen selbst Platz.", "Im Sommer bleibt es unter einem grünen Dach kühler."],
	practice: [
		tap("t1", "Was macht eine Stadt *nachhaltiger*?", ["mehr Radwege", "grüne Dächer", "mehr Asphalt", "gute Busse"], [0, 1, 3], "Asphalt heizt sich auf und lässt kein Wasser durch.", "Eines macht den Sommer heißer."),
		choice("c1", "Was heißt *barrierefrei*?", "Alle kommen ohne Hindernisse hin, auch mit Rollstuhl.", [["Es gibt keine Zäune um den Park.", "Es geht um Stufen und Hindernisse für Menschen."], ["Autos dürfen überall fahren.", "Es geht um Menschen, nicht um Autos."]], "Das hilft auch Kinderwagen und Rollkoffern.", "Denk an Stufen und Rampen."),
	],
	bonus: [
		choice(
			"bauen",
			"Jeder von drei Bauplätzen reicht für 500 Wohnungen. Die Stadt möchte Freiflächen erhalten und den Bahnhof zu Fuß erreichbar machen. Welcher Plan erfüllt beides?",
			"eine alte Fabrik am Bahnhof durch Wohnungen ersetzen",
			[["auf einem Weizenfeld neben dem Bahnhof bauen", "Der Bahnweg ist kurz. Welche freie Fläche ginge verloren?"], ["ein altes Fabrikgelände 8 km vom nächsten Bahnhof nutzen", "Die Stadt nutzt eine alte Fläche. Wie weit wäre der tägliche Fußweg zum Zug?"]],
			"Auf dem alten Fabrikgelände am Bahnhof entsteht Wohnraum auf bereits genutztem Boden. Freiflächen bleiben erhalten und der Fußweg zum Zug ist kurz.",
		),
		bonusTap(
			"alltag",
			"Ein Viertel soll kürzere Alltagswege bekommen, ohne dass jemand umziehen muss. Welche zwei Vorschläge bringen wichtige Ziele näher zu den Wohnungen?",
			["die nächste Schule ins Nachbardorf verlegen", "einen Laden im Erdgeschoss eröffnen", "eine Arztpraxis im Viertel einrichten", "alle Geschäfte am Stadtrand bündeln"],
			[1, 2],
			"Der Laden im Erdgeschoss und die Arztpraxis im Viertel bringen Einkaufen und Versorgung zu den Wohnungen. Dadurch werden die Wege kürzer. Ziele am Stadtrand oder im Nachbardorf liegen dagegen weiter weg.",
			"Welche Vorschläge mischen Wohnen und Versorgung am selben Ort?",
		),
	],
	jobs: ["Nenne drei Maßnahmen für eine nachhaltige Stadt. Was bringt jede?", "Entwirf „Unsere Straße 2040“. Wer könnte dagegen sein?"],
	starts: ["In meiner Straße …", "Bäume helfen, weil …", "Dagegen könnte … sein, weil …"],
	topic: "Eine Straße wird umgebaut",
	note: "Bäume, Bus und ein Platz für alle.",
};

export const CITY: StudioLesson[] = [state, dense, rings, jobsOf, outward, daytime, find, mapped, rebuild];
