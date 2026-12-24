// Sixth stop, Paris: the map of France, a day in the capital, Brittany,
// asking on the way, and the market.
import {
	BRITTANY,
	brittany,
	cents,
	euros,
	franceMap,
	market,
	PLACES,
	parisDay,
	travelCounter,
} from "../scenes/paris";
import { numberWord } from "../tools";
import type { Control, StudioLesson } from "../types";
import { c, choice, mixer, place, shunt, spot, talk, tap, tune, type } from "./make";

const france: StudioLesson = {
	id: "f5-france",
	topic: "Flüsse, Berge, Städte",
	picture: franceMap,
	explore: {
		kind: "choose",
		options: [
			{ text: "Paris", say: "*Paris est sur la Seine.* Die Hauptstadt liegt im Norden.", at: [...PLACES.paris, 28] },
			{ text: "Lyon", say: "*Lyon est sur le Rhône.* Hier wohnt Lina.", at: [...PLACES.lyon, 28] },
			{ text: "Toulouse", say: "*Toulouse est sur la Garonne.*", at: [...PLACES.toulouse, 26] },
			{ text: "Bordeaux", say: "Derselbe Fluss, näher am Meer: *la Garonne*.", at: [...PLACES.bordeaux, 26] },
			{ text: "Marseille", say: "*Marseille est au bord de la Méditerranée*, am Mittelmeer.", at: [...PLACES.marseille, 26] },
			{ text: "les Alpes", say: "*Les Alpes* liegen im Südosten.", at: [...PLACES.alpes, 28] },
			{ text: "les Pyrénées", say: "*Les Pyrénées* trennen Frankreich von Spanien.", at: [...PLACES.pyrenees, 26] },
			{ text: "l’Atlantique", say: "*L’Atlantique* ist das Meer im Westen.", at: [...PLACES.atlantique, 30] },
		],
	},
	finalLook: "1",
	hook: "Unsere Reisekarte! Tipp Städte, Berge und das Meer an.",
	found: "Große Städte liegen oft an einem Fluss: Paris, Lyon, Toulouse, Bordeaux.",
	pieces: [
		{
			kind: "text",
			title: "Städte und Flüsse",
			text: "*Sur* heißt hier „an“. *Au bord de* heißt „am Rand von“, also am Ufer oder an der Küste.",
			look: "2",
			chips: [
				[c("place", "Paris"), c("verb", "est"), c("object", "sur la Seine.")],
				[c("place", "Lyon"), c("verb", "est"), c("object", "sur le Rhône.")],
				[c("place", "Marseille"), c("verb", "est"), c("object", "au bord de la Méditerranée.")],
			],
		},
		{
			kind: "text",
			title: "Norden, Süden, Westen",
			text: "Im Norden trennt der Ärmelkanal, *la Manche*, Frankreich von England. Im Osten liegt Deutschland. Die Loire fließt in den Atlantik.",
			look: "8",
			chips: [
				[c("time", "le nord"), c("time", "le sud")],
				[c("time", "l’ouest", "Westen"), c("time", "l’est", "Osten")],
			],
		},
		{
			kind: "text",
			title: "Was die Karte weglässt",
			text: "Die Karte ist vereinfacht. Zu Frankreich gehören auch Inseln wie Korsika und Gebiete außerhalb Europas.",
			look: "0",
		},
	],
	rounds: [
		spot(
			"Reiseleitung",
			"Lies den Satz und tipp die Stelle auf der Karte an.",
			"0",
			[
				["paris", PLACES.paris[0], PLACES.paris[1], "~Stadt im Norden", 28],
				["lyon", PLACES.lyon[0], PLACES.lyon[1], "~Stadt im Osten", 28],
				["toulouse", PLACES.toulouse[0], PLACES.toulouse[1], "~Stadt im Süden", 26],
				["marseille", PLACES.marseille[0], PLACES.marseille[1], "~Stadt am Mittelmeer", 26],
				["alpes", PLACES.alpes[0], PLACES.alpes[1], "~Gebirge im Südosten", 28],
				["atlantique", PLACES.atlantique[0], PLACES.atlantique[1], "~Meer im Westen", 30],
			],
			[
				["La capitale est sur la Seine.", "paris", "*La capitale* ist die Hauptstadt."],
				["Cette ville est au bord de la Méditerranée.", "marseille", "Suche eine Stadt am Mittelmeer, ganz im Süden."],
				["Les Alpes sont au sud-est.", "alpes", "*Sud-est* heißt „Südosten“: unten rechts."],
				["Lina habite sur le Rhône.", "lyon", "Lina wohnt in Lyon."],
				["L’Atlantique est à l’ouest.", "atlantique", "*À l’ouest* heißt „im Westen“: links."],
			],
			"Fünf Ziele gefunden. Du kannst uns führen!",
		),
		place(
			"rows",
			"Stadt und Wasser",
			"Lege jeder Stadt ihr Gewässer an.",
			[
				["paris", "*Paris*", "place"],
				["lyon", "*Lyon*", "place"],
				["toulouse", "*Toulouse*", "place"],
				["marseille", "*Marseille*", "place"],
			],
			[
				["la Seine", "paris", "Dieser Fluss fließt durch die Hauptstadt."],
				["le Rhône", "lyon", "Dieser Fluss fließt durch Linas Stadt nach Süden."],
				["la Garonne", "toulouse", "Dieser Fluss fließt auch durch Bordeaux."],
				["la Méditerranée", "marseille", "Das ist das Mittelmeer."],
			],
			"Alle vier Städte liegen am richtigen Wasser.",
		),
		mixer(
			"Beschreibe die Karte",
			"Wähle, was stimmt.",
			["0", "1", "6", "8"],
			[
				["Paris est au", [
					["nord", "Paris liegt nördlich von Lyon.", true],
					["sud", "*Sud* heißt „Süden“."],
				], "de Lyon."],
				["Les Alpes sont au", [
					["sud-ouest.", "Dort liegen die Pyrenäen."],
					["sud-est.", "Unten rechts auf der Karte.", true],
				]],
				["La Loire va vers", [
					["l’Atlantique.", "Sie fließt nach Westen ins Meer.", true],
					["la Méditerranée.", "Dorthin fließt die Rhône."],
				]],
			],
			"Eine kleine Landeskunde auf Französisch!",
		),
	],
	tips: [
		"Der Fluss beginnt mit S.",
		"Der Fluss beginnt mit R und fließt nach Süden.",
		"Das Mittelmeer auf Französisch, mit zwei Akzenten.",
	],
	slips: [
		"*Le Rhône* fließt durch Lyon.",
		"*La Garonne* fließt durch Toulouse und Bordeaux.",
	],
	transfer: [
		tap(
			"t1",
			"Welche zwei Städte liegen am selben Fluss?",
			["Paris", "Toulouse", "Marseille", "Bordeaux"],
			[1, 3],
			"Beide liegen an der Garonne.",
		),
		choice(
			"t2",
			"Du fährst von Lyon immer am Fluss entlang nach Süden. Wo kommst du an?",
			"~am Mittelmeer",
			[
				["~am Atlantik", "Dorthin fließen Loire und Garonne."],
				["~am Ärmelkanal", "Dorthin fließt die Seine."],
			],
			"Die Rhône mündet westlich von Marseille ins Mittelmeer.",
		),
		type(
			"t3",
			"Ergänze die Himmelsrichtung: Marseille est au ___ de la France.",
			["sud"],
			"*Sud* heißt „Süden“.",
		),
	],
	again: "Sätze zur Karte lesen",
	jobs: [
		"Schreibe drei Sätze über Paris, Lyon und Marseille: Wo liegen sie?",
		"Vergleiche mit einer erwachsenen Person Frankreich und Deutschland in den EU-Profilen. Notiere auch das Jahr.",
	],
	starts: ["Paris est sur …", "Lyon est …", "Marseille est au bord de …"],
	card: "Paris est sur la Seine.",
};

const paris: StudioLesson = {
	id: "f5-paris",
	topic: "Ein Tag in Paris",
	picture: parisDay,
	explore: {
		kind: "beats",
		calls: ["Einsteigen", "Aussteigen", "Weiter", "Zurück", "Alles auf einen Blick"],
		captions: [
			"Lina und Noé sind an der Seine. Los geht’s!",
			"*Nous prenons le métro.* Die U-Bahn bringt uns zum Museum.",
			"*Nous allons au Louvre.* Das Museum hat eine Pyramide aus Glas.",
			"*Puis, nous allons à la tour Eiffel.* *Puis* heißt „dann“.",
			"*Après, nous prenons le bus.* *Après* heißt „danach“.",
			"*Le Louvre, Notre-Dame, la tour Eiffel*: drei berühmte Orte.",
		],
	},
	finalLook: "3",
	hook: "Ich zeige dir meine Stadt! Drück auf „Einsteigen“ und komm mit.",
	found: "Verkehrsmittel mit *prendre*, Ziele mit *aller*, und dazwischen *puis* und *après*.",
	pieces: [
		{
			kind: "text",
			title: "Einen Weg beschreiben",
			text: "Nenne das Verkehrsmittel und das Ziel. *D’abord*, *puis* und *après* ordnen die Reihenfolge: zuerst, dann, danach.",
			look: "3",
			chips: [
				[c("time", "D’abord,", "zuerst"), c("verb", "nous prenons"), c("object", "le métro.")],
				[c("time", "Puis,", "dann"), c("verb", "nous allons"), c("place", "au Louvre.")],
			],
		},
		{
			kind: "text",
			title: "Berühmte Orte",
			text: "Paris ist die Hauptstadt. *Le Louvre* ist ein Museum, *Notre-Dame* eine Kathedrale. Beide liegen nah an der Seine.",
			look: "5",
			chips: [[c("place", "le Louvre"), c("place", "Notre-Dame"), c("place", "la tour Eiffel")]],
		},
		{
			kind: "text",
			title: "Kein Stadtplan",
			text: "Das Bild ist nur eine Skizze. Für einen echten Weg brauchst du einen Stadtplan und den aktuellen Fahrplan.",
			look: "4",
		},
	],
	rounds: [
		place(
			"steps",
			"Unser Tagesplan",
			"Bringe den Tag in die Reihenfolge aus dem Text.",
			[
				["1", "1.", "time"],
				["2", "2.", "time"],
				["3", "3.", "time"],
				["4", "4.", "time"],
			],
			[
				["prendre le métro", "1", "Damit beginnt der Tag."],
				["aller au Louvre", "2", "Dafür fahren sie mit der U-Bahn."],
				["voir la tour Eiffel", "3", "*Puis*: Das kommt nach dem Museum."],
				["prendre le bus", "4", "*Après*: Das kommt zum Schluss."],
			],
			"Der Plan steht. *Bon voyage !*",
		),
		place(
			"boxes",
			"Orte und Verkehrsmittel",
			"Was besuchst du, womit fährst du?",
			[
				["see", "besuchen", "place"],
				["ride", "damit fahren", "object"],
			],
			[
				["le Louvre", "see", "Das ist ein Museum."],
				["la tour Eiffel", "see", "Das ist ein Turm."],
				["Notre-Dame", "see", "Das ist eine Kathedrale."],
				["le métro", "ride", "Das ist die U-Bahn."],
				["le bus", "ride", "Das ist der Bus."],
				["le train", "ride", "Das ist der Zug."],
			],
			"Drei Ziele, drei Wege dorthin.",
		),
		mixer(
			"Schreib den Reiseplan",
			"Baue Noés Sätze fertig.",
			["0", "1", "2", "3"],
			[
				["Nous allons", [
					["prendre", "Nach *allons* steht der Infinitiv.", true],
					["prenons", "Zwei gebeugte Verben passen nicht zusammen."],
				], "le métro."],
				["Nous allons", [
					["à le", "*À* und *le* verschmelzen."],
					["au", "*à + le = au*.", true],
				], "Louvre."],
				["", [
					["Puis,", "*Puis* heißt „dann“.", true],
					["Où,", "*Où* heißt „wo“."],
				], "nous allons voir la tour Eiffel."],
			],
			"Ein fertiger Plan im *futur proche*.",
		),
	],
	tips: [
		"Es fährt unter der Stadt.",
		"Die Stadt steht im Titel der Lektion.",
		"Das Museum mit der Glaspyramide.",
	],
	slips: [
		"Ein Flugzeug kommt im Text nicht vor.",
		"Die Seine kommt vor, aber kein Schiff.",
	],
	transfer: [
		choice(
			"t1",
			"Zoé will aus dem Bild die Abfahrtszeit der U-Bahn ablesen. Was sagst du ihr?",
			"~Das geht nicht. Schau in den aktuellen Fahrplan.",
			[
				["~Die U-Bahn fährt genau um 15 Uhr.", "Diese Angabe wäre erfunden."],
				["~Miss die Strecke mit dem Lineal.", "Die Skizze hat keinen Maßstab."],
			],
			"Eine Skizze zeigt Orte, aber keine Zeiten.",
		),
		tap(
			"t2",
			"Welches Wort sagt, dass etwas danach kommt? Tippe es an.",
			["Nous", "regardons", "la Seine.", "Après,", "nous mangeons."],
			[3],
			"*Après* heißt „danach“.",
		),
		type(
			"t3",
			"„Wir fahren mit dem Bus.“ Ergänze: Nous ___ le bus.",
			["prenons"],
			"Bei Verkehrsmitteln steht *prendre*.",
		),
	],
	again: "Bericht aus Paris lesen",
	jobs: [
		"Plane zwei Ziele in Paris und nenne ein Verkehrsmittel.",
		"Schreibe einen Tagesplan ohne Abfahrtszeiten. Erkläre, was eine Skizze nicht zeigt.",
	],
	starts: ["Nous allons prendre …", "Puis, nous allons …", "Après, …"],
	card: "Bonjour de Paris !",
};

const bretagne: StudioLesson = {
	id: "f5-bretagne",
	topic: "Die Bretagne entdecken",
	picture: brittany,
	explore: {
		kind: "finds",
		spots: [
			{ id: "carte", x: BRITTANY.carte[0], y: BRITTANY.carte[1], r: 58, label: "~kleine Karte", ask: "Karte:", answer: "Die Bretagne liegt im Nordwesten: *dans le nord-ouest*." },
			{ id: "mer", x: BRITTANY.mer[0], y: BRITTANY.mer[1], r: 58, label: "~Foto vom Meer", ask: "Foto 1:", answer: "*Il y a la mer.* Und einen Leuchtturm!" },
			{ id: "crepe", x: BRITTANY.crepe[0], y: BRITTANY.crepe[1], r: 58, label: "~Foto mit Essen", ask: "Foto 2:", answer: "*Il y a une crêpe*, ein dünner Pfannkuchen." },
			{ id: "amis", x: BRITTANY.amis[0], y: BRITTANY.amis[1], r: 56, label: "~Lina und Noé", ask: "Wir zwei:", answer: "Lina mag Crêpes, Noé lieber Brot. Jeder ist anders." },
		],
	},
	finalLook: "mer crepe",
	hook: "Unsere Pinnwand aus der Bretagne. Tipp alles an, was du entdeckst!",
	found: "Ein Foto zeigt einen Ausschnitt, nicht das Leben aller Menschen dort.",
	pieces: [
		{
			kind: "text",
			title: "Eine Region am Meer",
			text: "Die Bretagne liegt am Atlantik und am Ärmelkanal. Ihre Hauptstadt ist Rennes. An der Küste gibt es Felsen und Strände.",
			look: "carte",
			chips: [[c("place", "La Bretagne"), c("verb", "est"), c("place", "dans le nord-ouest.")]],
		},
		{
			kind: "text",
			title: "Beschreibe, was du siehst",
			text: "*Il y a* ist sicher: Du nennst nur, was zu sehen ist. „Alle Bretonen essen Crêpes“ kannst du aus einem Foto nicht ablesen.",
			look: "mer crepe",
			chips: [
				[c("place", "Sur la photo,"), c("verb", "il y a"), c("object", "la mer.")],
				[c("helper", "Tu aimes"), c("object", "les crêpes ?", "lieber fragen")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Sehen oder behaupten?",
			"Was kannst du auf den Fotos wirklich sehen?",
			[
				["see", "Das sehe ich", "place"],
				["claim", "Das ist nur behauptet", "time"],
			],
			[
				["Il y a la mer.", "see", "Das Meer ist auf dem ersten Foto."],
				["Il y a une crêpe.", "see", "Die Crêpe ist auf dem zweiten Foto."],
				["~Neben dem Meer steht ein Leuchtturm.", "see", "Schau das erste Foto genau an."],
				["~Alle essen dort jeden Tag Crêpes.", "claim", "Ein Foto zeigt nie „alle“ und „jeden Tag“."],
				["~In der Bretagne regnet es immer.", "claim", "„Immer“ kann kein Foto beweisen."],
				["~Niemand mag dort Brot.", "claim", "Über „niemand“ sagt das Foto nichts."],
			],
			"„Alle“, „immer“, „niemand“: Bei diesen Wörtern lohnt es sich zu fragen.",
		),
		spot(
			"Pinnwand-Führung",
			"Lies den Satz und tipp das Richtige an.",
			"0",
			[
				["carte", BRITTANY.carte[0], BRITTANY.carte[1], "~kleine Karte", 58],
				["mer", BRITTANY.mer[0], BRITTANY.mer[1], "~Foto vom Meer", 58],
				["crepe", BRITTANY.crepe[0], BRITTANY.crepe[1], "~Foto mit Essen", 58],
				["amis", BRITTANY.amis[0], BRITTANY.amis[1], "~Lina und Noé", 56],
			],
			[
				["Sur cette photo, il y a un phare.", "mer", "*Un phare* ist ein Leuchtturm."],
				["Voici Lina et Noé.", "amis", "*Voici* heißt „hier sind“."],
				["La Bretagne est dans le nord-ouest.", "carte", "Wo kann man eine Lage ablesen?"],
				["Sur cette photo, il y a une crêpe.", "crepe", "*Une crêpe* ist ein dünner Pfannkuchen."],
			],
			"Du hast sogar *un phare* verstanden, ein ganz neues Wort.",
		),
		talk(
			"Frag nach!",
			"Statt zu raten, fragst du Noé. Wähle gute Sätze.",
			"noe",
			"lina",
			[
				["Regarde, une crêpe !", [
					["Tu aimes les crêpes ?", "Eine echte Frage nach seiner Meinung.", true],
					["Tout le monde aime les crêpes !", "*Tout le monde* heißt „alle“. Weißt du das wirklich?"],
				]],
				["Oui, mais je préfère le pain.", [
					["Moi, j’aime les crêpes.", "Du sprichst nur für dich. Das ist fair.", true],
					["Non, tu aimes les crêpes !", "Noé weiß selbst am besten, was er mag."],
				]],
				["Et la mer, tu aimes ?", [
					["Oui, j’aime la mer.", "Eine passende Antwort.", true],
					["Rennes est une ville.", "Das stimmt, beantwortet aber die Frage nicht."],
				]],
			],
			"On est différents, c’est super !",
			"*Différents* heißt „verschieden“. Fragen ist besser als raten.",
		),
	],
	tips: [
		"Schau auf die kleine Karte: oben links.",
		"Die Hauptstadt der Region beginnt mit R.",
		"Das Essen auf dem zweiten Foto.",
	],
	slips: [
		"Im Südosten liegen die Alpen.",
		"Paris ist die Hauptstadt des ganzen Landes.",
	],
	transfer: [
		choice(
			"t1",
			"Jemand sagt: „In der Bretagne essen alle immer Crêpes.“ Was antwortest du?",
			"~Es ist ein bekanntes Gericht, aber nicht jeder isst es ständig.",
			[
				["~Stimmt, auf dem Foto ist eine Crêpe.", "Ein Foto sagt nichts über alle Menschen."],
				["~Nein, dort isst niemand Crêpes.", "Das ist genauso übertrieben."],
			],
			"„Alle“ und „immer“ passen selten auf Menschen.",
		),
		tap(
			"t2",
			"Welche Sätze beschreiben nur ein Foto? Tippe alle an.",
			["À gauche, il y a une maison.", "Tout le monde est content.", "Le chat est devant la porte."],
			[0, 2],
			"*Tout le monde est content* kann man nicht sehen.",
		),
		type(
			"t3",
			"Frage Zoé, ob sie Crêpes mag: Tu ___ les crêpes ?",
			["aimes"],
			"Zu *tu* gehört *aimes*.",
		),
	],
	again: "Text zur Bretagne lesen",
	jobs: [
		"Beschreibe zwei Fotos der Bretagne mit je einem Satz. Sag auch, wo sie liegt.",
		"Erkläre, warum „alle essen Crêpes“ nicht stimmt. Schreibe eine bessere Frage.",
	],
	starts: ["Sur la photo, il y a …", "La Bretagne est …", "Tu aimes … ?"],
	card: "Bienvenue en Bretagne !",
};

const voyage: StudioLesson = {
	id: "f5-voyage",
	topic: "Bahnhof, Flughafen, Hotel",
	picture: travelCounter,
	explore: {
		kind: "choose",
		options: [
			{ text: "Le train pour Lyon ?", say: "*La gare* ist der Bahnhof. Du suchst den Zug nach Lyon." },
			{ text: "Quel quai ?", say: "*Le quai* ist der Bahnsteig. *Quai deux*: Bahnsteig 2." },
			{ text: "Où est la sortie ?", say: "Am Flughafen, *à l’aéroport*: *La sortie* ist der Ausgang." },
			{ text: "Où est la chambre dix ?", say: "Im Hotel, *à l’hôtel*: *La chambre* ist das Zimmer." },
		],
	},
	finalLook: "2",
	hook: "Unterwegs muss man fragen können. Tipp eine Frage an und schau, wo wir sind!",
	found: "Zug, Ausgang, Zimmer: Mit *Où est …?* findest du alles.",
	pieces: [
		{
			kind: "text",
			title: "Drei Orte, drei Suchwörter",
			text: "Frage immer nur nach einer Sache. Dann verstehst du die Antwort leichter.",
			look: "3",
			chips: [
				[c("place", "la gare", "Bahnhof"), c("object", "le quai", "Bahnsteig")],
				[c("place", "l’aéroport", "Flughafen"), c("object", "la sortie", "Ausgang")],
				[c("place", "l’hôtel", "Hotel"), c("object", "la chambre", "Zimmer")],
			],
		},
		{
			kind: "text",
			title: "Höflich fragen",
			text: "Grüße zuerst. *S’il vous plaît* am Ende hilft, auch wenn dir ein Wort fehlt.",
			look: "1",
			chips: [
				[c("plain", "Bonjour, Monsieur."), c("object", "Le train pour Lyon,"), c("helper", "s’il vous plaît ?")],
			],
		},
	],
	rounds: [
		talk(
			"Am Bahnhof",
			"Du möchtest nach Lyon. Frage Monsieur Morel.",
			"morel",
			"lina",
			[
				["Bonjour, Mademoiselle !", [
					["Bonjour, Monsieur. Le train pour Lyon, s’il vous plaît ?", "Gruß, Ziel, bitte: perfekt.", true],
					["Lyon !", "Er versteht dich, aber höflich ist das nicht."],
				]],
				["À quinze heures.", [
					["Quel quai, s’il vous plaît ?", "Jetzt fehlt nur noch der Bahnsteig.", true],
					["Quelle chambre ?", "Ein Zimmer gibt es im Hotel."],
				]],
				["Quai deux.", [
					["Quai dix ? Merci !", "Er hat *deux* gesagt, also 2. *Dix* ist 10."],
					["Quai deux. Merci, Monsieur !", "Wiederholt, bedankt, alles klar.", true],
				]],
			],
			"Bon voyage !",
			"Du sitzt im richtigen Zug. *Bon voyage* heißt „Gute Reise“.",
		),
		place(
			"boxes",
			"Wo fragst du das?",
			"Lege jeden Satz an seinen Ort.",
			[
				["gare", "*la gare*", "place"],
				["avion", "*l’aéroport*", "time"],
				["hotel", "*l’hôtel*", "object"],
			],
			[
				["Le train arrive à quel quai ?", "gare", "*Train* und *quai* gehören zum Bahnhof."],
				["Un billet de train, s’il vous plaît.", "gare", "Im Satz steht *train*, der Zug."],
				["Où est mon avion ?", "avion", "*Avion* ist das Flugzeug."],
				["Où est la chambre dix ?", "hotel", "*La chambre* ist das Zimmer."],
				["Je voudrais une chambre.", "hotel", "*Une chambre* ist ein Zimmer."],
			],
			"Du weißt, wo welche Frage passt.",
		),
		mixer(
			"Frage genau",
			"Ergänze das fehlende Wort.",
			["0", "2", "3", "4"],
			[
				["Le train est à quel", [
					["quai", "Züge stehen am Bahnsteig.", true],
					["hôtel", "Im Hotel stehen keine Züge."],
				], "?"],
				["Où est la", [
					["gare", "Du bist schon im Flughafen und willst hinaus."],
					["sortie", "Der Ausgang.", true],
				], "de l’aéroport ?"],
				["Où est la", [
					["chambre", "Das Zimmer.", true],
					["train", "*Train* ist männlich und passt nicht ins Hotel."],
				], "dix, s’il vous plaît ?"],
			],
			"Drei Fragen, die dich ans Ziel bringen.",
		),
	],
	tips: [
		"Achte auf die Antwort im Bahnhof, nicht im Hotel.",
		"Der Ort beginnt mit g.",
		"Schreibe die Zahl 2 als Wort.",
	],
	slips: [
		"*Chambre dix* gehört zum Hotel.",
		"Am Flughafen fragt jemand nach dem Ausgang.",
	],
	transfer: [
		choice(
			"t1",
			"Du hörst: *Le train pour Paris, quai six, à dix heures.* Wohin musst du?",
			"~zu Bahnsteig 6",
			[
				["~zu Bahnsteig 10", "*Dix heures* ist die Uhrzeit."],
				["~zu Zimmer 6", "*Quai* ist der Bahnsteig."],
			],
			"*Quai six*: Bahnsteig 6. Um 10 Uhr fährt der Zug.",
		),
		type(
			"t2",
			"Du suchst den Ausgang: Où est la ___ ?",
			["sortie"],
			"*La sortie* ist der Ausgang.",
		),
		tap(
			"t3",
			"Welche Antworten sagen dir, wohin du gehen musst? Tippe alle an.",
			["À droite.", "Dix euros.", "Quai deux.", "Merci !"],
			[0, 2],
			"*À droite* und *quai deux* zeigen den Weg.",
		),
	],
	again: "Reisedialoge noch einmal lesen",
	jobs: [
		"Schreibe ein Gespräch am Bahnhof: Ziel, Bahnsteig, Dank.",
		"Erfinde zwei Situationen: am Flughafen und im Hotel. Mit Frage und Antwort.",
	],
	starts: ["Bonjour, Monsieur. …", "Quel quai … ?", "Merci …"],
	card: "Quai deux ! Bon voyage !",
};

const MARKET: Control[] = [
	{ id: "p", label: "Äpfel", stops: ["0", "1", "2", "3", "4", "5"], slider: true },
	{ id: "b", label: "Baguettes", stops: ["0", "1", "2"] },
];
const some = (n: number, one: string, many: string): string =>
	n === 0 ? "" : n === 1 ? `une ${one}` : `${numberWord(n)} ${many}`;
export const orderLine = ([apples, breads]: number[]): string => {
	const parts = [some(apples, "pomme", "pommes"), some(breads, "baguette", "baguettes")].filter(Boolean);
	return parts.length
		? `*Je voudrais ${parts.join(" et ")}.* ${euros(cents(apples, breads))}`
		: "Dein Korb ist noch leer.";
};
const achats: StudioLesson = {
	id: "f5-achats",
	topic: "Einkaufen, Mengen, Preise",
	picture: market,
	explore: {
		kind: "tune",
		controls: MARKET,
		start: [1, 0],
		read: orderLine,
		goal: ([apples, breads]) => cents(apples, breads) === 350,
	},
	finalLook: "p2 b1",
	hook: "Ich habe genau 3,50 €. Was kann ich dafür kaufen? Probier es aus!",
	found: "Zwei Äpfel und ein Baguette: *trois euros cinquante*.",
	pieces: [
		{
			kind: "text",
			title: "Genau gezählt",
			text: "Nach einer Zahl steht das Nomen direkt. *C’est combien ?* fragt nach dem Preis.",
			look: "p3 b1",
			chips: [
				[c("time", "trois"), c("object", "pommes")],
				[c("time", "trois euros"), c("time", "cinquante", "3,50 €")],
			],
		},
		{
			kind: "text",
			title: "Ungefähre Mengen",
			text: "Nach *beaucoup*, *un peu* und *combien* steht immer *de*. Vor einem Vokal wird daraus *d’*.",
			look: "p5 b9",
			chips: [
				[c("time", "beaucoup", "viel"), c("helper", "de"), c("object", "pommes")],
				[c("time", "un peu", "ein bisschen"), c("helper", "de"), c("object", "pain")],
				[c("time", "beaucoup"), c("helper", "d’"), c("object", "eau", "Wasser")],
			],
		},
	],
	rounds: [
		tune(
			"Du packst ein",
			"Lies die Bestellung und lege alles auf die Theke.",
			MARKET,
			[0, 0],
			([apples, breads]) => `Äpfel: ${apples} · Baguettes: ${breads}`,
			[
				["Je voudrais quatre pommes.", ([p, b]) => p === 4 && b === 0, "*Quatre* ist 4. Von Baguettes ist keine Rede."],
				["Une pomme et deux baguettes, s’il vous plaît.", ([p, b]) => p === 1 && b === 2, "Achte darauf, welche Zahl zu welcher Ware gehört."],
				["Je voudrais trois pommes et une baguette.", ([p, b]) => p === 3 && b === 1, "*Trois* gehört zu den Äpfeln."],
				["C’est cinq euros !", ([p, b]) => cents(p, b) === 500, "Ein Apfel kostet 1 €, ein Baguette 1,50 €. Es gibt zwei Lösungen."],
			],
			"Vier Bestellungen, und sogar rückwärts gerechnet!",
		),
		place(
			"boxes",
			"Mit de oder ohne?",
			"Was steht vor dem Nomen?",
			[
				["de", "mit *de* oder *d’*", "helper"],
				["ohne", "direkt, ohne *de*", "object"],
			],
			[
				["beaucoup … pommes", "de", "*Beaucoup* braucht *de*."],
				["un peu … pain", "de", "*Un peu* braucht *de*."],
				["combien … livres ?", "de", "*Combien* braucht *de*."],
				["deux … pommes", "ohne", "Nach einer Zahl steht nichts dazwischen."],
				["trois … bananes", "ohne", "Nach einer Zahl steht nichts dazwischen."],
				["dix … euros", "ohne", "Nach einer Zahl steht nichts dazwischen."],
			],
			"Zahl: direkt. Ungefähre Menge: *de*.",
		),
		shunt(
			"Der Einkaufs-Zug",
			"Bestelle höflich. Bringe die Wagen in die richtige Reihenfolge.",
			[
				["s", "subject", "je", "Je"],
				["v", "verb", "voudrais"],
				["o", "object", "un peu de pain"],
			],
			["s", "v", "o"],
			["o", "s", "v"],
			1,
			"*Je voudrais un peu de pain.* Und *s’il vous plaît* nicht vergessen!",
		),
	],
	tips: [
		"Nach *beaucoup* steht nur ein kurzes Wort mit d.",
		"Zwei Buchstaben, beginnt mit d.",
		"Vor einem Vokal wird *de* verkürzt.",
	],
	slips: [
		"Nach *beaucoup* steht *de*, auch in der Mehrzahl.",
		"Zwischen *beaucoup* und dem Nomen fehlt ein Wort.",
	],
	transfer: [
		choice(
			"t1",
			"Du hast 4 € und willst zwei Äpfel (je 1 €) und ein Baguette (1,50 €). Reicht das?",
			"~Ja, es bleiben 0,50 €.",
			[
				["~Nein, es fehlen 0,50 €.", "Rechne: 2 € + 1,50 €."],
				["~Ja, es bleibt 1 €.", "2 € + 1,50 € sind 3,50 €."],
			],
			"2 € + 1,50 € = 3,50 €. Von 4 € bleiben 0,50 €.",
		),
		type(
			"t2",
			"„viele Bücher“: beaucoup ___ livres",
			["de"],
			"*Beaucoup de*, auch bei der Mehrzahl.",
		),
		tap(
			"t3",
			"Welche zwei Mengen sind falsch?",
			["un peu d’eau", "deux de pommes", "beaucoup des livres", "trois oranges"],
			[1, 2],
			"Richtig: *deux pommes* und *beaucoup de livres*.",
		),
	],
	again: "Marktszene noch einmal lesen",
	jobs: [
		"Bestelle zwei Äpfel und etwas Brot. Frage nach dem Preis und bedanke dich.",
		"Du hast 4 €. Schreibe deine Bestellung und rechne auf Deutsch vor, ob es reicht.",
	],
	starts: ["Bonjour, Madame. …", "Je voudrais …", "C’est combien ?"],
	card: "Deux pommes, une baguette : 3,50 € !",
};

export const FRANCE = [france, paris, bretagne, voyage, achats];
