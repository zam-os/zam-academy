// Stop 6 — Rouen: geography of France (with Nantes), Paris sights, Brittany,
// train station & hotel, asking the way (chemin — NEW G6 2FS), and shopping.
import {
	bretagneScene,
	FRANCE_TARGETS,
	franceMap,
	marketStall,
	PARIS_SPOTS,
	parisScene,
	routeMap,
	travelScene,
	WAY_SPOTS,
} from "../scenes/rouen";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	mixer,
	place,
	reqChoice,
	spot,
	talk,
} from "./make";

/* ---------- 6.1 f6-2-france ---------- */
const france: StudioLesson = {
	id: "f6-2-france",
	topic: "Frankreich auf der Karte",
	picture: franceMap,
	explore: {
		kind: "choose",
		options: [
			{
				text: "~Meere",
				say: "Im Westen der *Atlantique*, im Norden die *Manche* (Ärmelkanal), im Süden die *Méditerranée* (Mittelmeer).",
			},
			{
				text: "~Gebirge",
				say: "Die *Alpes* liegen im Südosten, die *Pyrénées* an der Grenze zu Spanien.",
			},
			{
				text: "~Flüsse",
				say: "*Paris* an der *Seine*, *Nantes* an der *Loire*, *Lyon* am *Rhône*, *Toulouse* und *Bordeaux* an der *Garonne*.",
			},
			{
				text: "~Städte",
				say: "*Paris* im Norden, *Lyon* im Osten, *Marseille* im Süden, *Bordeaux* im Westen.",
			},
		],
	},
	finalLook: "3",
	hook: "In Rouen öffnet Sam die Frankreichkarte. Blende Meere, Gebirge, Flüsse und Städte ein!",
	found: "Die Karte zeigt nur das europäische Festland – mit drei Meeren, zwei Gebirgen, vier großen Flüssen und sechs Städten.",
	pieces: [
		{
			kind: "text",
			title: "Meere und Gebirge",
			text: "Westen: *Atlantique*; Süden: *Méditerranée*; Norden: *Manche*. Gebirge: *Alpes* im Südosten, *Pyrénées* zu Spanien. (Gebiete außerhalb Europas liegen extra.)",
			look: "2",
			chips: [
				[c("place", "Atlantique", "Westen"), c("place", "Méditerranée", "Süden")],
				[c("object", "Alpes", "Südosten"), c("object", "Pyrénées", "zu Spanien")],
			],
		},
		{
			kind: "text",
			title: "Städte an ihren Flüssen",
			text: "*Paris* liegt an der *Seine*, *Lyon* an *Rhône* und *Saône*, *Toulouse* und *Bordeaux* an der *Garonne*, *Nantes* an der *Loire*, *Marseille* am Mittelmeer.",
			look: "3",
			chips: [
				[c("subject", "Paris"), c("place", "la Seine")],
				[c("subject", "Nantes"), c("place", "la Loire")],
				[c("subject", "Lyon"), c("place", "le Rhône")],
			],
		},
		{
			kind: "text",
			title: "Zahlen prüfen statt raten",
			text: "Vergleiche Fläche und Bevölkerung mit Deutschland über die verlinkten EU-Länderprofile und notiere immer Bezugsjahr und Gebiet.",
			look: "4",
			chips: [[c("time", "~EU-Profil"), c("helper", "~Jahr + Gebiet")]],
		},
	],
	rounds: [
		spot(
			"Städte auf der Karte finden",
			"Tippe nacheinander auf die gesuchte Stadt.",
			"0",
			[
				["Paris", FRANCE_TARGETS.Paris[0], FRANCE_TARGETS.Paris[1], "Paris", 32],
				["Lyon", FRANCE_TARGETS.Lyon[0], FRANCE_TARGETS.Lyon[1], "Lyon", 32],
				["Marseille", FRANCE_TARGETS.Marseille[0], FRANCE_TARGETS.Marseille[1], "Marseille", 32],
				["Nantes", FRANCE_TARGETS.Nantes[0], FRANCE_TARGETS.Nantes[1], "Nantes", 32],
				["Toulouse", FRANCE_TARGETS.Toulouse[0], FRANCE_TARGETS.Toulouse[1], "Toulouse", 32],
				["Bordeaux", FRANCE_TARGETS.Bordeaux[0], FRANCE_TARGETS.Bordeaux[1], "Bordeaux", 32],
			],
			[
				["Paris est sur la Seine, au nord.", "Paris", "Suche im Norden an der *Seine*."],
				["Nantes est sur la Loire, vers l’ouest.", "Nantes", "Suche im Westen an der *Loire*."],
				["Lyon est sur le Rhône, à l’est.", "Lyon", "Suche weiter östlich am *Rhône*."],
				["Bordeaux est sur la Garonne, à l’ouest.", "Bordeaux", "Suche im Südwesten nahe der Atlantikküste."],
				["Toulouse est aussi sur la Garonne.", "Toulouse", "Suche im Süden vor den Pyrenäen."],
				["Marseille est au bord de la Méditerranée.", "Marseille", "Suche ganz im Süden am Mittelmeer."],
			],
			"Du findest alle sechs Städte sicher auf der Karte!",
		),
		place(
			"rows",
			"Welche Stadt liegt woran?",
			"Ordne Fluss oder Meer der passenden Stadt zu.",
			[
				["paris", "Paris", "subject"],
				["lyon", "Lyon", "subject"],
				["nantes", "Nantes", "subject"],
				["marseille", "Marseille", "subject"],
			],
			[
				["la Seine", "paris", "*Paris* liegt an der *Seine*."],
				["le Rhône", "lyon", "*Lyon* liegt an *Rhône* und *Saône*."],
				["la Loire", "nantes", "*Nantes* liegt an der *Loire*."],
				["la Méditerranée", "marseille", "*Marseille* liegt am Mittelmeer."],
			],
			"Alle vier Zuordnungen stimmen!",
			{ look: "3" },
		),
		mixer(
			"Himmelsrichtungen prüfen",
			"Vervollständige die Sätze mithilfe der Karte.",
			["0", "1", "2", "3"],
			[
				["À l’ouest de la France, il y a", [
					["l’Atlantique.", "Richtig: im Westen liegt der Atlantik!", true],
					["la Méditerranée.", "Das Mittelmeer liegt im Süden."],
					["les Alpes.", "Die Alpen liegen im Südosten."],
				]],
				["À la frontière avec l’Espagne, il y a", [
					["les Alpes.", "Die Alpen liegen im Südosten zu Italien/Schweiz."],
					["les Pyrénées.", "Genau: die Pyrenäen liegen zu Spanien!", true],
					["la Manche.", "Der Ärmelkanal liegt im Norden."],
				]],
				["Toulouse et Bordeaux sont sur", [
					["la Garonne.", "Beide Städte liegen an der *Garonne*!", true],
					["la Seine.", "An der *Seine* liegt Paris."],
					["la Loire.", "An der *Loire* liegt Nantes."],
				]],
			],
			"Meere, Gebirge und Flüsse Frankreichs sitzen!",
		),
	],
	tips: [
		"Welcher Fluss fließt mitten durch Paris?",
		"Schau auf die Karte: welcher Fluss läuft von Norden nach Süden durch Lyon?",
		"Das Mittelmeer heißt auf Französisch *la Méditerranée* (mit Akzent auf dem ersten *e*).",
	],
	slips: [
		"Am *Rhône* liegt Lyon, nicht Paris.",
		"An der *Garonne* liegen Toulouse und Bordeaux.",
	],
	extra: reqChoice(
		"p3",
		"Wo liegen Alpen und Pyrenäen in Frankreich?",
		"~Alpen Südost, Pyrenäen zu Spanien",
		[
			["~Alpen im Nordwesten, Pyrenäen am Ärmelkanal", "Im Nordwesten liegt die Bretagne, nicht die Alpen."],
			["~Alpen Nord, Pyrenäen West", "Schau auf den Südosten und den Südwesten der Karte."],
		],
		"Die Alpen liegen im Südosten, die Pyrenäen an der Grenze zu Spanien.",
		"Denke an die Grenze zu Italien/Schweiz und die Grenze zu Spanien.",
	),
	bonus: [
		bonusTap(
			"b1",
			"Tippe die zwei Städte an, die beide an der *Garonne* liegen.",
			["Paris", "Toulouse", "Nantes", "Bordeaux"],
			[1, 3],
			"*Toulouse* und *Bordeaux* liegen an der *Garonne*; *Paris* an der *Seine* und *Nantes* an der *Loire*.",
			"Zwei Städte im Südwesten Frankreichs teilen sich diesen Fluss.",
		),
		bonusChoice(
			"b2",
			"Was gehört zu einem fairen Vergleich von Fläche und Einwohnerzahl zwischen Frankreich und Deutschland?",
			"~Bezugsjahr und Gebiet aus dem EU-Profil",
			[
				["~Geschätzte Zahlen aus dem Gedächtnis", "Aktuelle Daten rät man nicht, sondern prüft sie in einer Quelle."],
				["~Nur die Länge der Seine ohne Datum", "Die Flusslänge vergleicht weder Fläche noch Bevölkerung."],
			],
			"Aus den verlinkten EU-Länderprofilen notierst du immer Bezugsjahr und Gebietsdefinition.",
		),
	],
	again: "Kartentext und Quellenlinks noch einmal lesen",
	jobs: [
		"Schreibe drei kurze französische Ortssätze über Paris, Lyon und Marseille.",
		"Vergleiche mit einem Erwachsenen Fläche und Bevölkerung über die EU-Profile (mit Jahr und Gebiet).",
	],
	starts: ["Paris est sur…", "Lyon est sur…", "Marseille est au bord de…"],
	card: "Paris sur la Seine · Nantes sur la Loire !",
};

/* ---------- 6.2 f6-2-paris ---------- */
const paris: StudioLesson = {
	id: "f6-2-paris",
	topic: "Ein Tag in Paris",
	picture: parisScene,
	explore: {
		kind: "choose",
		options: [
			{
				text: "la tour Eiffel",
				say: "*D’abord, nous allons voir la tour Eiffel* – der Eiffelturm an der Seine.",
				at: [PARIS_SPOTS.eiffel[0], PARIS_SPOTS.eiffel[1], 68],
			},
			{
				text: "le Louvre",
				say: "*Ensuite, nous allons au Louvre* – eines der berühmtesten Museen der Welt.",
				at: [PARIS_SPOTS.louvre[0], PARIS_SPOTS.louvre[1], 74],
			},
			{
				text: "le métro",
				say: "*Nous prenons le métro* – die U-Bahn bringt dich schnell durch Paris.",
				at: [PARIS_SPOTS.metro[0], PARIS_SPOTS.metro[1], 66],
			},
			{
				text: "Notre-Dame",
				say: "*Après, nous regardons la cathédrale Notre-Dame* auf der Seine-Insel.",
				at: [PARIS_SPOTS.notreDame[0], PARIS_SPOTS.notreDame[1], 56],
			},
		],
	},
	finalLook: "1",
	hook: "Ein Tagesausflug nach Paris! Tippe alle vier Stationen im Bild an.",
	found: "*Paris* ist die Hauptstadt: *tour Eiffel*, *Louvre*, *Notre-Dame* – unterwegs mit *le métro* und *le bus*.",
	pieces: [
		{
			kind: "text",
			title: "Hauptstadt an der Seine",
			text: "*Paris* ist Frankreichs Hauptstadt. Bekannte Sehenswürdigkeiten sind *la tour Eiffel*, *le musée du Louvre* und *la cathédrale Notre-Dame*.",
			look: "1",
			chips: [
				[c("place", "la tour Eiffel"), c("place", "le Louvre"), c("place", "Notre-Dame")],
			],
		},
		{
			kind: "text",
			title: "Unterwegs in der Stadt",
			text: "*le métro* (die U-Bahn) und *le bus* (der Bus). Mit *d’abord*, *puis* und *après* ordnest du deinen Tagesplan.",
			look: "3",
			chips: [
				[c("object", "le métro", "U-Bahn"), c("object", "le bus", "Bus")],
				[c("time", "d’abord → puis → après")],
			],
		},
		{
			kind: "text",
			title: "Skizze ist kein Fahrplan",
			text: "Unsere Zeichnung ist ein Lernbild ohne Maßstab. Für echte Wege und Abfahrtszeiten schaust du in einen aktuellen Fahrplan.",
			chips: [[c("helper", "~Plan: futur proche"), c("plain", "~Fahrplan: nachschlagen")]],
		},
	],
	rounds: [
		spot(
			"Rundgang durch Paris",
			"Tippe im Bild an, was der Satz nennt.",
			"0",
			[
				["eiffel", PARIS_SPOTS.eiffel[0], PARIS_SPOTS.eiffel[1], "la tour Eiffel", 68],
				["louvre", PARIS_SPOTS.louvre[0], PARIS_SPOTS.louvre[1], "le Louvre", 74],
				["metro", PARIS_SPOTS.metro[0], PARIS_SPOTS.metro[1], "le métro", 66],
				["notreDame", PARIS_SPOTS.notreDame[0], PARIS_SPOTS.notreDame[1], "Notre-Dame", 56],
			],
			[
				["D’abord, nous prenons le métro.", "metro", "Suche die U-Bahn rechts unten."],
				["Ensuite, nous allons au Louvre.", "louvre", "Das Museum mit Glaspyramide steht in der Mitte."],
				["Puis, nous allons voir la tour Eiffel.", "eiffel", "Der Eiffelturm steht links."],
				["Après, nous regardons Notre-Dame.", "notreDame", "Die Kathedrale mit zwei Türmen steht rechts oben."],
			],
			"Du kennst alle vier Pariser Stationen!",
		),
		place(
			"steps",
			"Tagesplan in Reihenfolge",
			"Bringe die drei Schritte von *d’abord* bis *après* in die richtige Reihenfolge.",
			[
				["1", "1. D’abord", "time"],
				["2", "2. Puis", "time"],
				["3", "3. Après", "time"],
			],
			[
				["D’abord, nous prenons le métro.", "1", "*D’abord* steht immer am Anfang."],
				["Puis, nous allons voir la tour Eiffel.", "2", "*Puis* leitet den nächsten Schritt ein."],
				["Après, nous prenons le bus.", "3", "*Après* schließt den Plan ab."],
			],
			"Dein Tagesplan für Paris steht!",
		),
		mixer(
			"Plan oder echte Auskunft?",
			"Wähle die stimmige Formulierung für Paris.",
			null,
			[
				["La capitale de la France, c’est", [
					["Paris.", "Genau: Paris ist Frankreichs Hauptstadt!", true],
					["Lyon.", "Lyon ist eine große Stadt, aber nicht die Hauptstadt."],
					["Rennes.", "Rennes ist die Hauptstadt der Bretagne."],
				]],
				["Pour aller au Louvre, nous prenons", [
					["le métro.", "Die U-Bahn (*le métro*) fährt mitten durch Paris!", true],
					["l’avion.", "Zwischen Sehenswürdigkeiten in Paris fliegt man nicht."],
					["la montagne.", "In Paris gibt es kein Gebirge."],
				]],
				["~Die Skizze im Buch ist…", [
					["~ein Lernbild ohne Fahrplan.", "Genau: echte Zeiten schlägt man extra nach.", true],
					["~ein gültiger U-Bahn-Fahrplan.", "Skizzen zeigen weder Maßstab noch echte Abfahrten."],
				]],
			],
			"Paris-Wissen und Quellenblick sitzen!",
		),
	],
	tips: [
		"Welches Verkehrsmittel fährt in Paris unter der Erde durch die Stadt?",
		"Wie heißt die Hauptstadt Frankreichs?",
		"Welches weltberühmte Museum steht im Text?",
	],
	slips: [
		"Im Text kommt kein Flugzeug (*l’avion*) vor.",
		"Im Text wird kein Schiff (*le bateau*) als Verkehrsmittel genannt.",
	],
	extra: reqChoice(
		"p3",
		"Was bedeutet *le métro* auf Deutsch?",
		"~die U-Bahn",
		[
			["~der Bahnhof", "Der Bahnhof heißt *la gare*."],
			["~der Flughafen", "Der Flughafen heißt *l’aéroport*."],
		],
		"*le métro* ist die U-Bahn (kurz für *métropolitain*).",
		"Welches Verkehrsmittel fährt in Großstädten unter den Straßen?",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Warum kannst du aus einer Lern-Skizze von Paris keinen echten Fahrplan ablesen?",
			"~Sie hat keinen Maßstab und keine Abfahrten.",
			[
				["~Auf einer Skizze stehen niemals Ortsnamen.", "Ortsnamen können draufstehen, aber keine realen Zeiten."],
				["~In Paris gibt es gar keine U-Bahn-Linien.", "In Paris gibt es viele Métro-Linien."],
			],
			"Eine schematische Zeichnung dient zum Lernen und ersetzt keinen maßstäblichen Plan mit aktuellen Zeiten.",
		),
		bonusType(
			"b2",
			"Ergänze den Plan im *futur proche*: *D’abord, nous ___ prendre le métro.*",
			["allons"],
			"*nous allons prendre* verbindet *aller* im Präsens mit dem Infinitiv *prendre*.",
			"Wie lautet die *nous*-Form von *aller*?",
		),
	],
	again: "Paris-Text und Planungsregeln noch einmal lesen",
	jobs: [
		"Plane zwei Stationen in Paris und nenne ein Verkehrsmittel.",
		"Erkläre auf Deutsch die Grenze einer Skizze und schreibe einen kurzen Tagesplan ohne erfundene Abfahrtszeit.",
	],
	starts: ["Bonjour de Paris !", "Nous allons prendre…", "Puis, nous allons voir…"],
	card: "Bonjour de Paris · le métro et le Louvre !",
};

/* ---------- 6.3 f6-2-bretagne ---------- */
const bretagne: StudioLesson = {
	id: "f6-2-bretagne",
	topic: "Die Bretagne genau betrachten",
	picture: bretagneScene,
	explore: {
		kind: "choose",
		options: [
			{
				text: "la mer",
				say: "Die Bretagne liegt im *nord-ouest* Frankreichs an Atlantik und Ärmelkanal – mit Felsen und Stränden.",
				at: [162, 232, 74],
			},
			{
				text: "Rennes",
				say: "*Rennes* ist die regionale Hauptstadt der Bretagne.",
				at: [416, 266, 78],
			},
			{
				text: "une crêpe",
				say: "*Crêpes* und *Galettes* sind bekannt – aber *Lina* mag Crêpes, *Noé* lieber Brot. Ein Beispiel gilt nie für alle!",
				at: [644, 304, 68],
			},
		],
	},
	finalLook: "2",
	hook: "Wind vom Atlantik! Tippe Leuchtturm, Wegweiser und Crêpe in der Bretagne an.",
	found: "Die Bretagne liegt im Nordwesten, Hauptstadt ist *Rennes* – und ein einzelnes Bild zeigt nie alle Menschen.",
	pieces: [
		{
			kind: "text",
			title: "Lage und Hauptstadt",
			text: "Die *Bretagne* liegt im Nordwesten (*dans le nord-ouest*) am Atlantik und am Ärmelkanal. Ihre regionale Hauptstadt heißt *Rennes*.",
			look: "2",
			chips: [
				[c("place", "dans le nord-ouest"), c("subject", "Rennes")],
			],
		},
		{
			kind: "text",
			title: "Nur Sichtbares beschreiben",
			text: "Beschreibe ein Foto genau: *Sur cette photo, il y a la mer. À gauche, il y a…* Rate nichts hinzu, was nicht im Bild steht.",
			look: "1",
			chips: [[c("helper", "Sur cette photo, il y a…"), c("place", "À gauche…")]],
		},
		{
			kind: "text",
			title: "Beispiel statt Vorurteil",
			text: "*Galettes* und *Crêpes* sind bekannte Gerichte, aber Menschen haben verschiedene Vorlieben. Frage nach statt zu verallgemeinern.",
			look: "3",
			chips: [[c("object", "une crêpe"), c("plain", "~≠ alle Familien")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Beobachtung oder Vorurteil?",
			"Sortiere jede Aussage in die passende Kiste.",
			[
				["obs", "Genaue Be\u00adob\u00adach\u00adtung", "object"],
				["ster", "Ver\u00adall\u00adge\u00admei\u00adne\u00adrung", "verb"],
			],
			[
				["Sur cette photo, il y a une crêpe.", "obs", "Das beschreibt nur ein einzelnes Foto."],
				["Lina aime les crêpes.", "obs", "Das gilt für eine einzelne Person."],
				["~In der Bretagne essen alle immer Crêpes.", "ster", "„Alle immer“ verallgemeinert unzulässig."],
				["~Niemand dort isst jemals Brot.", "ster", "Von einem Beispiel darf man nicht auf alle schließen."],
			],
			"Du trennst genaue Beobachtung und Vorurteil sauber!",
		),
		mixer(
			"Über die Bretagne berichten",
			"Wähle die fachlich stimmigen Aussagen.",
			null,
			[
				["La Bretagne est", [
					["dans le nord-ouest.", "Genau: im Nordwesten am Atlantik!", true],
					["dans le sud-est.", "Im Südosten liegen die Alpen."],
					["à l’est de Lyon.", "Die Bretagne liegt im Westen am Meer."],
				]],
				["La capitale régionale est", [
					["Rennes.", "Richtig: *Rennes* ist die Hauptstadt der Bretagne!", true],
					["Marseille.", "Marseille liegt im Süden am Mittelmeer."],
					["Toulouse.", "Toulouse liegt im Südwesten."],
				]],
				["~Eine faire Frage an dein Gegenüber lautet:", [
					["Tu aimes les crêpes ?", "Genau: nach persönlichen Vorlieben fragen!", true],
					["~Du isst sicher täglich Crêpes, oder?", "Das unterstellt ein Klischee statt offen zu fragen."],
				]],
			],
			"Geographie und fairer Blick auf Menschen sitzen!",
		),
		talk(
			"Gespräch über zwei Fotos",
			"Beschreibe mit Léa die zwei Bretagne-Bilder ohne Klischees.",
			"lea",
			"sam",
			[
				["Qu’est-ce qu’il y a sur cette photo ?", [
					["Sur cette photo, il y a la mer.", "Genau: nur beschreiben, was sichtbar ist!", true],
					["Tout le monde mange toujours des crêpes.", "Ein Foto beweist niemals etwas über „alle“."],
				]],
				["Tu aimes les crêpes ?", [
					["Oui, et mon ami Noé préfère le pain.", "Toll: verschiedene Vorlieben respektiert!", true],
					["Oui, tout le monde aime seulement les crêpes.", "Menschen haben unterschiedliche Vorlieben."],
				]],
			],
			"Chacun a ses goûts !",
			"Du beschreibst Bilder sachlich und ohne Klischees!",
			{ look: "0" },
		),
	],
	tips: [
		"Schau in Gedanken nach links oben auf die Frankreichkarte: welche Himmelsrichtung ist das?",
		"Wie heißt die regionale Hauptstadt der Bretagne?",
		"Welche bekannte flache Speise steht auf Foto 2 im Text?",
	],
	slips: [
		"Im Südosten liegen die Alpen und das Mittelmeer, nicht die Bretagne.",
		"Paris liegt im Zentrum-Nord an der Seine, nicht in der Bretagne.",
	],
	extra: reqChoice(
		"p3",
		"Warum beschreibt ein bekanntes Gericht wie *une crêpe* nicht alle Familien der Bretagne?",
		"~Menschen haben verschiedene Vorlieben.",
		[
			["~Es gibt dort gar keine Crêpes.", "Crêpes sind bekannt, aber kein Muss für alle."],
			["~Rennes liegt laut Karte nicht in der Bretagne.", "Rennes ist die regionale Hauptstadt der Bretagne."],
		],
		"Ein einzelnes Beispiel oder Foto gilt nicht für alle – Menschen haben unterschiedliche Gewohnheiten.",
		"Denke an *Lina* (Crêpes) und *Noé* (Brot) im Text.",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Welche Aussage beschreibt nur das Sichtbare auf einem Foto?",
			"Sur cette photo, il y a la mer.",
			[
				["En Bretagne, tout le monde mange des crêpes.", "Das behauptet etwas über alle Menschen statt über das Foto."],
				["Personne en Bretagne n’aime le pain.", "Das ist eine falsche Verallgemeinerung."],
			],
			"*Sur cette photo, il y a la mer.* bleibt genau bei dem, was das Bild zeigt.",
		),
		bonusType(
			"b2",
			"Ergänze die Bildbeschreibung: *Sur cette photo, ___ la mer.* (es gibt)",
			["il y a"],
			"„Es gibt“ heißt im Französischen immer *il y a*.",
			"Drei sehr kurze Wörter: *il …*",
		),
	],
	again: "Bretagne-Text und Bilder-Tipp noch einmal lesen",
	jobs: [
		"Beschreibe zwei vorgestellte Bilder der Bretagne mit je einem französischen Satz und nenne die Lage.",
		"Erkläre auf Deutsch das Problem an „In der Bretagne essen alle immer Crêpes“ und stelle eine offene Frage auf Französisch.",
	],
	starts: ["La Bretagne est dans le…", "Sur cette photo, il y a…", "Tu aimes… ?"],
	card: "Bienvenue en Bretagne · Rennes !",
};

/* ---------- 6.4 f6-2-voyage ---------- */
const voyage: StudioLesson = {
	id: "f6-2-voyage",
	topic: "Am Bahnhof und im Hotel",
	picture: travelScene,
	explore: {
		kind: "choose",
		options: [
			{
				text: "à la gare",
				say: "*Le train pour Lyon, s’il vous plaît ? – Quai deux !* (*le quai* = Bahnsteig).",
				at: [236, 240, 96],
			},
			{
				text: "à l’hôtel",
				say: "*Bonjour, Madame. Où est la chambre dix ?* – immer höflich mit *Bonjour* und *s’il vous plaît*.",
				at: [636, 260, 92],
			},
			{
				text: "à l’aéroport",
				say: "Am Flughafen hilft die Frage: *Où est la sortie ?* (Wo ist der Ausgang?).",
				at: [418, 128, 76],
			},
		],
	},
	finalLook: "1",
	hook: "Bahnhof, Hotel oder Flughafen – tippe die drei Stationen auf deiner Reise an!",
	found: "*la gare* (Bahnhof), *le quai* (Bahnsteig), *l’aéroport* (Flughafen) und *l’hôtel* mit *la chambre*.",
	pieces: [
		{
			kind: "text",
			title: "Am Bahnhof (à la gare)",
			text: "Frage höflich: *Bonjour, Monsieur. Le train pour Lyon, s’il vous plaît ?* Antwort: *Quai deux* (*le quai* = Bahnsteig). Ziel und Nummer getrennt lesen!",
			look: "1",
			chips: [
				[c("place", "la gare", "Bahnhof"), c("place", "le quai", "Bahnsteig")],
				[c("helper", "Le train **pour** Lyon ?")],
			],
		},
		{
			kind: "text",
			title: "Im Hotel (à l’hôtel)",
			text: "Begrüße mit *Bonjour, Madame / Monsieur*, bitte mit *Je voudrais…* und frage *Où est la chambre dix ?* (*la chambre* = Zimmer).",
			look: "2",
			chips: [
				[c("place", "l’hôtel"), c("object", "la chambre dix")],
			],
		},
		{
			kind: "text",
			title: "Am Flughafen und unterwegs",
			text: "*l’aéroport* (Flughafen), *la sortie* (Ausgang). Unser Dialog ist nur zum Üben – echte Anzeigen prüfst du mit einem Erwachsenen.",
			look: "3",
			chips: [[c("place", "l’aéroport"), c("object", "la sortie")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Wort gehört wohin?",
			"Sortiere jeden Begriff an seinen passenden Reiseort.",
			[
				["gare", "à la gare", "subject"],
				["hotel", "à l’hôtel", "object"],
				["aero", "à l’aéroport", "place"],
			],
			[
				["le train", "gare", "Züge fahren am Bahnhof (*la gare*)."],
				["le quai", "gare", "Der Bahnsteig gehört zum Bahnhof."],
				["la chambre", "hotel", "Das Zimmer buchst du im Hotel."],
				["chambre dix", "hotel", "Zimmer 10 ist im Hotel."],
				["l’avion", "aero", "Flugzeuge starten am *aéroport*."],
				["la sortie", "aero", "Nach der Ankunft suchst du *la sortie*."],
			],
			"Du findest dich an allen drei Reiseorten zurecht!",
		),
		talk(
			"Am Schalter in Rouen",
			"Frage höflich nach deinem Zug nach Lyon.",
			"petit",
			"sam",
			[
				["Bonjour ! Je peux vous aider ?", [
					["Bonjour, Monsieur. Le train pour Lyon, s’il vous plaît ?", "Höflich und klar gefragt!", true],
					["Lyon ! Vite !", "Vergiss *Bonjour* und *s’il vous plaît* nicht."],
				]],
				["Le train pour Lyon est quai deux, à quinze heures.", [
					["Merci beaucoup, Monsieur !", "Freundlich bedankt – perfekte Reise!", true],
					["Où est la chambre dix ?", "Am Bahnhof suchst du den Bahnsteig (*quai*), kein Zimmer."],
				]],
			],
			"Bon voyage !",
			"Du hast deinen Zug nach Lyon sicher gefunden!",
		),
		mixer(
			"Drei kurze Reisesätze",
			"Setze das richtige französische Wort ein.",
			null,
			[
				["Bonjour, Monsieur. Le train", [
					["pour", "Bei Zügen heißt „nach Lyon“ *pour Lyon*.", true],
					["dans", "*dans* heißt „in“, nicht „nach“."],
					["sur", "*sur* heißt „auf“."],
				], "Lyon, s’il vous plaît ?"],
				["À l’hôtel : Où est", [
					["la chambre", "Im Hotel fragst du nach dem Zimmer (*la chambre*).", true],
					["le quai", "*le quai* ist der Bahnsteig am Bahnhof."],
					["l’aéroport", "*l’aéroport* ist der Flughafen."],
				], "dix ?"],
				["À l’aéroport : Où est", [
					["la sortie ?", "Genau: *la sortie* ist der Ausgang!", true],
					["le cahier ?", "Am Flughafen suchst du kein Schulheft."],
					["la pomme ?", "Am Flughafen hilft dir der Weg zum Ausgang."],
				]],
			],
			"Bahnhof, Hotel und Flughafen meisterst du auf Französisch!",
		),
	],
	tips: [
		"Lies im Dialog genau, auf welchem *quai* der Zug nach Lyon abfährt.",
		"Wie heißt der Bahnhof auf Französisch (*la …*)?",
		"Schreibe die Bahnsteignummer aus dem Dialog als französisches Wort (2 = …).",
	],
	slips: [
		"*Chambre dix* gehört zum Hotel, nicht zum Bahnhof.",
		"Züge fahren am Bahnhof (*la gare*), nicht am Flughafen (*l’aéroport*).",
	],
	extra: reqChoice(
		"p3",
		"Was bedeutet *le quai* am Bahnhof?",
		"~der Bahnsteig",
		[
			["~das Zimmer", "Das Zimmer heißt *la chambre*."],
			["~der Hauptausgang", "Der Ausgang heißt *la sortie*."],
		],
		"*le quai* ist der Bahnsteig (z.\u00a0B. *quai deux*).",
		"Dort steht der Zug bereit, wenn du einsteigst.",
	),
	bonus: [
		bonusType(
			"b1",
			"Ergänze die höfliche Frage: *Le train ___ Lyon, s’il vous plaît ?*",
			["pour"],
			"Bei einem Zug in Richtung einer Stadt nutzt du *pour*: *Le train pour Lyon*.",
			"Nicht *à* – welches kleine Wort heißt beim Zug „für / nach“?",
		),
		bonusTap(
			"b2",
			"Tippe die zwei Wörter an, die zum Bahnhof gehören (nicht zu Hotel oder Flughafen).",
			["la gare", "la chambre", "le quai", "l’aéroport"],
			[0, 2],
			"*la gare* (Bahnhof) und *le quai* (Bahnsteig) gehören zusammen.",
			"Welche beiden Wörter brauchst du für eine Zugfahrt?",
		),
	],
	again: "Reisedialoge und Vokabeln noch einmal lesen",
	jobs: [
		"Schreibe einen kurzen Bahnhofsdialog: Frage nach Ziel und Bahnsteig und bedanke dich.",
		"Erfinde zwei Mini-Situationen am Flughafen und im Hotel mit je einer Frage und Antwort.",
	],
	starts: ["Bonjour, Monsieur. Le train pour…", "Quai… – Merci !", "Où est la sortie ?"],
	card: "Le train pour Lyon ? Quai deux !",
};

/* ---------- 6.5 f6-2-chemin (NEW G6 2FS) ---------- */
const chemin: StudioLesson = {
	id: "f6-2-chemin",
	topic: "Nach dem Weg fragen",
	picture: routeMap,
	explore: {
		kind: "beats",
		calls: [
			"1. Losgehen",
			"2. Abbiegen",
			"3. Ankommen!",
		],
		captions: [
			"Léa steht am Start: *Excusez-moi, pour aller à la bibliothèque, s’il vous plaît ?*",
			"*Allez tout droit jusqu’au café* – zuerst geradeaus bis zum Café!",
			"*Puis tournez à gauche* – an der Kreuzung links abbiegen!",
			"*La bibliothèque est juste après.* – geschafft! Rechts wäre das *Musée*.",
		],
	},
	finalLook: "3",
	hook: "Léa sucht die Bibliothek auf dem Stadtplan. Geh den Weg Schritt für Schritt mit!",
	found: "Höflich fragen mit *Excusez-moi, pour aller à…*, dann *tout droit*, *tournez à gauche* oder *à droite*.",
	pieces: [
		{
			kind: "text",
			title: "Höflich nach dem Weg fragen",
			text: "Starte mit *Excusez-moi*, dann *pour aller à…* und *s’il vous plaît ?*: *Excusez-moi, pour aller à la bibliothèque, s’il vous plaît ?*",
			look: "0",
			chips: [
				[c("helper", "Excusez-moi,"), c("verb", "pour aller à"), c("place", "la bibliothèque ?")],
			],
		},
		{
			kind: "text",
			title: "Drei Richtungen in der vous-Form",
			text: "*Allez tout droit* (geradeaus), *tournez à gauche* (links abbiegen), *tournez à droite* (rechts abbiegen).",
			look: "2",
			chips: [
				[c("verb", "Allez"), c("place", "tout droit")],
				[c("verb", "Tournez"), c("place", "à gauche / à droite")],
			],
		},
		{
			kind: "text",
			title: "Orientierungspunkt und Reihenfolge",
			text: "Ein fester Punkt wie *jusqu’au café* hilft beim Finden. Gib nur Infos, die zum gewünschten Ziel passen – das *Musée* rechts brauchst du für die Bibliothek nicht.",
			look: "3",
			chips: [[c("place", "jusqu’au café"), c("time", "puis"), c("place", "juste après")]],
		},
	],
	rounds: [
		spot(
			"Orte auf dem Stadtplan",
			"Tippe den gesuchten Ort direkt auf der Karte an.",
			"0",
			[
				["cafe", WAY_SPOTS.cafe[0], WAY_SPOTS.cafe[1], "le Café", 52],
				["biblio", WAY_SPOTS.biblio[0], WAY_SPOTS.biblio[1], "la Bibliothèque", 68],
				["musee", WAY_SPOTS.musee[0], WAY_SPOTS.musee[1], "le Musée", 60],
			],
			[
				["Allez tout droit jusqu’au café.", "cafe", "Das Café liegt rechts an der Straße in der Mitte."],
				["Puis tournez à gauche : la bibliothèque !", "biblio", "Links oben findest du *Bibliothèque*."],
				["À droite, c’est le musée.", "musee", "Rechts oben liegt *Musée*."],
			],
			"Du liest den Stadtplan fehlerfrei!",
		),
		place(
			"steps",
			"Wegbeschreibung ordnen",
			"Bringe die vier Schritte zur Bibliothek in die richtige Reihenfolge.",
			[
				["1", "1. Fragen", "helper"],
				["2", "2. Bis zum Café", "place"],
				["3", "3. Abbiegen", "verb"],
				["4", "4. Danken", "subject"],
			],
			[
				["Excusez-moi, pour aller à la bibliothèque ?", "1", "Zuerst sprichst du höflich an und nennst dein Ziel."],
				["Allez tout droit jusqu’au café.", "2", "Erst bis zum Orientierungspunkt gehen."],
				["Puis tournez à gauche !", "3", "An der Kreuzung biegst du links ab."],
				["Merci ! – Je vous en prie.", "4", "Am Schluss bedankst du dich."],
			],
			"Klare Reihenfolge: fragen → geradeaus → abbiegen → danken!",
			{ look: "3" },
		),
		talk(
			"Weg zum Museum erfragen",
			"Frage höflich nach dem Weg zum *Musée* und reagiere auf die Antwort.",
			"petit",
			"lea",
			[
				["Bonjour ! Vous cherchez quelque chose ?", [
					["Excusez-moi, pour aller au musée, s’il vous plaît ?", "Sehr höflich und klar gefragt!", true],
					["Où musée ?", "Formuliere höflich mit *Excusez-moi, pour aller…*"],
				]],
				["Allez tout droit jusqu’au café, puis tournez à droite.", [
					["Tout droit jusqu’au café, puis à droite. Merci !", "Super: noch einmal kurz bestätigt und bedankt!", true],
					["À gauche, merci !", "Das Museum liegt rechts (*à droite*), nicht links."],
				]],
			],
			"Je vous en prie ! Bonne visite !",
			"Du findest den Weg zum Museum ohne Probleme!",
		),
	],
	tips: [
		"Schau im Dialog, in welche Richtung es nach dem Café zur Bibliothek geht.",
		"Wie heißt „geradeaus“ (*tout …*)?",
		"Welches Wort mit *-ez* eröffnet die höfliche Frage (*Entschuldigen Sie*)?",
	],
	slips: [
		"Rechts (*à droite*) liegt das Museum, nicht die Bibliothek.",
		"*tout droit* gehst du erst bis zum Café, danach biegst du ab.",
	],
	extra: reqChoice(
		"p3",
		"Wie sagst du höflich (vous-Form) „Biegen Sie links ab“?",
		"Tournez à gauche.",
		[
			["Tournez à droite.", "*à droite* heißt rechts, nicht links."],
			["Allez tout droit.", "*Allez tout droit* heißt „Gehen Sie geradeaus“."],
		],
		"In der höflichen *vous*-Form heißt „Biegen Sie links ab“ *Tournez à gauche.*",
		"Welche Seite heißt *gauche*?",
	),
	bonus: [
		bonusType(
			"b1",
			"Ergänze die höfliche Frage: *Excusez-moi, ___ à la bibliothèque, s’il vous plaît ?*",
			["pour aller"],
			"*Excusez-moi, pour aller à la bibliothèque, s’il vous plaît ?*",
			"Zwei französische Wörter für „um zu gehen“: *pour …*",
		),
		bonusChoice(
			"b2",
			"Deine Freundin will nur zur Bibliothek (links). Was lässt du bei deiner Wegauskunft weg?",
			"~Den Hinweis auf das Museum rechts",
			[
				["~Das Café als Orientierungspunkt", "Das Café hilft ihr zu merken, wo sie abbiegen muss."],
				["~Die Richtung „links abbiegen“", "Ohne Abbiege-Richtung findet sie die Bibliothek nicht."],
			],
			"Für den Weg zur Bibliothek braucht sie keinen Hinweis zum Museum auf der anderen Seite.",
		),
	],
	again: "Wegdialog und Skizze noch einmal lesen",
	jobs: [
		"Schreibe den Dialog zum Museum: höflich fragen, Café als Orientierungspunkt, rechts abbiegen.",
		"Erkläre deiner Freundin auf Deutsch den Weg zur Bibliothek und notiere eine französische Rückfrage.",
	],
	starts: ["Excusez-moi, pour aller… ?", "Allez tout droit jusqu’au…", "Puis tournez à…"],
	card: "Tout droit, puis tournez à gauche !",
};

/* ---------- 6.6 f6-2-achats ---------- */
const achats: StudioLesson = {
	id: "f6-2-achats",
	topic: "Mengen und Einkaufen",
	picture: marketStall,
	explore: {
		kind: "choose",
		options: [
			{
				text: "un peu de pain",
				say: "Nach *un peu* steht *de* (ohne Artikel): *un peu de pain*, dazu *la baguette*.",
				at: [194, 256, 74],
			},
			{
				text: "beaucoup de pommes",
				say: "Nach *beaucoup* steht immer *de* (*beaucoup de pommes*), aber bei einer Zahl kein *de*: *trois pommes*!",
				at: [396, 256, 78],
			},
			{
				text: "beaucoup d’eau",
				say: "Vor Vokal wird *de* zu *d’*: *beaucoup d’eau dans le bol* (*le bol* = die Schale).",
				at: [594, 256, 74],
			},
		],
	},
	finalLook: "2",
	hook: "Auf dem Wochenmarkt in Rouen! Tippe Brot, Äpfel und Wasserschale an.",
	found: "Nach *beaucoup*, *un peu* und *combien* steht immer *de* (vor Vokal *d’*) – nach Zahlen dagegen nichts.",
	pieces: [
		{
			kind: "text",
			title: "de und d’ nach Mengenwörtern",
			text: "*beaucoup de pommes*, *un peu de pain*, *combien de livres ?* – niemals *des*! Vor Vokal wird *de* zu *d’*: *beaucoup d’eau*.",
			look: "3",
			chips: [
				[c("helper", "beaucoup **de**"), c("object", "pommes")],
				[c("helper", "beaucoup **d’**"), c("object", "eau")],
			],
		},
		{
			kind: "text",
			title: "Zahlen stehen direkt am Nomen",
			text: "Bei genauen Zahlen steht kein *de*: *une pomme*, *deux pommes*, *trois bananes*. *la baguette* = langes Brot, *le bol* = Schale.",
			look: "1",
			chips: [
				[c("time", "deux"), c("object", "pommes")],
				[c("object", "la baguette"), c("object", "le bol", "Schale")],
			],
		},
		{
			kind: "text",
			title: "Höflich einkaufen und Preise lesen",
			text: "*Je voudrais deux pommes, s’il vous plaît.* 3,50\u00a0€ heißt *trois euros cinquante*. Unsere Marktpreise sind erfunden.",
			look: "2",
			chips: [[c("helper", "Je voudrais…"), c("time", "3,50\u00a0€ = trois euros cinquante")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"de, d’ oder gar nichts?",
			"Sortiere jeden Ausdruck in die richtige Kiste.",
			[
				["de", "mit de", "helper"],
				["da", "mit d’", "verb"],
				["no", "ohne de", "time"],
			],
			[
				["beaucoup ___ pommes", "de", "Nach *beaucoup* vor Konsonant steht *de*."],
				["un peu ___ pain", "de", "Nach *un peu* vor Konsonant steht *de*."],
				["combien ___ livres ?", "de", "Nach *combien* vor Konsonant steht *de*."],
				["beaucoup ___ eau", "da", "Vor dem Vokal *e* wird *de* zu *d’*."],
				["un peu ___ orange", "da", "Vor dem Vokal *o* wird *de* zu *d’*."],
				["deux ___ pommes", "no", "Direkt nach einer Zahl steht kein *de*."],
			],
			"Du triffst *de*, *d’* und direkte Zahlen sicher!",
		),
		mixer(
			"Am Marktstand bestellen",
			"Wähle die richtige Menge für deine Bestellung.",
			null,
			[
				["Bonjour, Madame. Je voudrais", [
					["un peu de pain", "Richtig: *un peu* + *de* + *pain*!", true],
					["un peu du pain", "Nach *un peu* steht einfaches *de*, kein *du*."],
					["un peu pain", "Nach *un peu* darf *de* nicht fehlen."],
				], "et deux pommes."],
				["Il y a", [
					["beaucoup de eau", "Vor Vokal wird *de* zu *d’*!"],
					["beaucoup d’eau", "Genau: *beaucoup d’eau*!", true],
					["beaucoup des eau", "Nach *beaucoup* steht nie *des*."],
				], "dans le bol."],
				["~Wie viele Bücher? :", [
					["Combien de livres ?", "Genau: *Combien de* + Nomen!", true],
					["Combien des livres ?", "Nach *combien* steht immer einfaches *de*."],
					["Combien livres ?", "Nach *combien* fehlt noch *de*."],
				]],
			],
			"Jede Mengenangabe sitzt!",
		),
		talk(
			"Einkauf auf dem Übungsmarkt",
			"Bestelle zwei Äpfel und etwas Brot und bedanke dich.",
			"petit",
			"lea",
			[
				["Bonjour ! Qu’est-ce que vous voulez ?", [
					["Bonjour ! Je voudrais deux pommes et un peu de pain, s’il vous plaît.", "Höflich und grammatisch perfekt!", true],
					["Je veux beaucoup des pommes !", "Nach *beaucoup* steht *de*, und *Je voudrais* ist höflicher."],
				]],
				["Voilà ! Trois euros, s’il vous plaît.", [
					["Voilà trois euros. Merci beaucoup !", "Super Einkauf!", true],
					["Combien des euros ?", "Den Preis hast du schon gehört – bedanke dich einfach."],
				]],
			],
			"Merci et bonne journée !",
			"Du kannst auf einem französischen Markt sicher einkaufen!",
		),
	],
	tips: [
		"Nach *beaucoup* steht immer ein einfaches *de* – niemals *des* und nie ganz ohne Wort.",
		"Welches kleine Wort steht nach *un peu* vor einem Konsonanten?",
		"*eau* beginnt mit einem Vokal – was passiert dort mit *de*?",
	],
	slips: [
		"Nach *beaucoup* steht niemals *des*, sondern einfaches *de*.",
		"Ohne *de* ist die Verbindung zwischen *beaucoup* und *pommes* unvollständig.",
	],
	extra: reqChoice(
		"p3",
		"Was bedeuten *la baguette* und *le bol*?",
		"~Brotstange und Schale",
		[
			["~Geburtstagskuchen und Gabel", "*Kuchen* heißt *le gâteau*."],
			["~Markt und Münze", "*Markt* heißt *le marché*."],
		],
		"*la baguette* ist das lange französische Brot, *le bol* eine Schale (z.\u00a0B. fürs Frühstück).",
		"Schau in der Markt-Szene links auf das Brot und rechts auf das Gefäß.",
	),
	bonus: [
		bonusType(
			"b1",
			"Übersetze ins Französische: *Wie viele Bücher?*",
			["Combien de livres ?", "Combien de livres?", "Combien de livres"],
			"Nach *combien* steht immer *de* ohne Artikel: *Combien de livres ?*",
			"Fragewort *Combien* + *de* + Plural von *livre*.",
		),
		bonusChoice(
			"b2",
			"Im erfundenen Markt kosten 2 Äpfel 2\u00a0€ und 1 Baguette 1,50\u00a0€. Reichen 4\u00a0€?",
			"~Ja, zusammen 3,50\u00a0€ (0,50\u00a0€ Rest).",
			[
				["~Nein, zusammen 4,50\u00a0€ (zu teuer).", "Rechne noch einmal: 2\u00a0€ + 1,50\u00a0€ sind 3,50\u00a0€."],
				["~Nein, Äpfel kosten dort 3,50\u00a0€.", "Zwei Äpfel kosten 2\u00a0€, das Baguette 1,50\u00a0€."],
			],
			"2,00\u00a0€ + 1,50\u00a0€ = 3,50\u00a0€: Deine 4\u00a0€ reichen und du bekommst 0,50\u00a0€ zurück.",
		),
	],
	again: "Marktdialog und Mengenregeln noch einmal lesen",
	jobs: [
		"Bestelle zwei Äpfel und etwas Brot, frage nach dem Preis und bedanke dich.",
		"Du hast im erfundenen Markt 4\u00a0€: Notiere deine Bestellung und erkläre auf Deutsch, ob das Geld reicht.",
	],
	starts: ["Bonjour, Madame. Je voudrais…", "C’est combien ?", "Merci, au revoir !"],
	card: "Un peu de pain · beaucoup d’eau !",
};

export const FRANCE: StudioLesson[] = [
	france,
	paris,
	bretagne,
	voyage,
	chemin,
	achats,
];
