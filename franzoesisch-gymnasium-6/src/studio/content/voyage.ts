// Stop 5: Dijon (Bildbeschreibung, Frankreichkarte, Wegbeschreibung, Wetterbericht).
import { MAP_SHIFT, METEO_MAP, chemin, meteo, photo, ville } from "../scenes/dijon";
import { FRANCE_CITIES, type Town } from "../scenes/map";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusType,
	c,
	mark,
	place,
	reqChoice,
	spot,
	talk,
} from "./make";

const cityAt = (town: Town): [number, number] => [
	Math.round(FRANCE_CITIES[town][0] + MAP_SHIFT[0]),
	Math.round(FRANCE_CITIES[town][1] + MAP_SHIFT[1]),
];
const meteoAt = (town: Town): [number, number] => [
	Math.round(FRANCE_CITIES[town][0] * METEO_MAP.s + METEO_MAP.x),
	Math.round(FRANCE_CITIES[town][1] * METEO_MAP.s + METEO_MAP.y),
];

export const VOYAGE: StudioLesson[] = [
	{
		id: "f6-1-photo",
		picture: photo,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "front",
					x: 395,
					y: 316,
					r: 68,
					label: "~Vordergrund: Mädchen mit roter Tasche",
					ask: "Vordergrund",
					answer: "*Au premier plan, une fille tient un sac rouge.*",
				},
				{
					id: "left",
					x: 145,
					y: 288,
					r: 72,
					label: "~Links: zwei Fahrräder vor dem Café",
					ask: "Links im Bild",
					answer: "*À gauche, deux vélos sont devant un café.*",
				},
				{
					id: "right",
					x: 615,
					y: 280,
					r: 64,
					label: "~Rechts: ein wartender Mann",
					ask: "Rechts im Bild",
					answer: "*À droite, un homme attend.*",
				},
				{
					id: "back",
					x: 425,
					y: 186,
					r: 72,
					label: "~Hintergrund: Bus vor dem Bahnhof",
					ask: "Hintergrund",
					answer: "*À l’arrière-plan, on voit un bus devant la gare.*",
				},
			],
		},
		finalLook: "all",
		hook: "Erkunde das Foto aus Dijon Schicht für Schicht: Tippe auf Vordergrund, links, rechts und Hintergrund!",
		found: "Erst der Überblick, dann *au premier plan*, *à gauche*, *à droite* und *à l’arrière-plan*.",
		pieces: [
			{
				kind: "text",
				title: "Vier Bildebenen im Blick",
				look: "front",
				text: "Gib zuerst einen Überblick (*Sur l’image, il y a une place.*). Dann ordnest du räumlich: *au premier plan* (im Vordergrund), *à gauche* (links), *à droite* (rechts) und *à l’arrière-plan* (im Hintergrund).",
				chips: [
					[c("place", "au premier plan", "vorne"), c("place", "à l’arrière-plan", "hinten")],
					[c("place", "à gauche", "links"), c("place", "à droite", "rechts")],
				],
			},
			{
				kind: "text",
				title: "Sehen, beschreiben und il y a",
				look: "left",
				text: "Nutze passende Verben: *une fille tient un sac*, *on voit un bus*. Wie im Englischen *there is / there are* bleibt *il y a* vor Einzahl und Mehrzahl gleich: *À gauche, il y a deux vélos.*",
				chips: [
					[c("place", "À gauche,"), c("helper", "il y a"), c("object", "deux vélos.")],
					[c("place", "À l’arrière-plan,"), c("subject", "on"), c("verb", "voit"), c("object", "un bus.")],
				],
			},
			{
				kind: "text",
				title: "Vermutungen kennzeichnen",
				look: "right",
				text: "Bildseiten richten sich immer nach deiner Sicht auf das Bild. Was du nur vermutest, markierst du mit *peut-être* (*Peut-être que l’homme attend le bus.*).",
				chips: [
					[c("helper", "peut-être", "Vermutung"), c("subject", "l’homme"), c("verb", "attend.")],
				],
			},
		],
		rounds: [
			spot(
				"Zeig es auf dem Foto",
				"Tippe auf dem Bild genau die Ebene an, die der Satz beschreibt.",
				"0",
				[
					["front", 395, 316, "~Vordergrund: Mädchen mit roter Tasche", 68],
					["left", 145, 288, "~Links: Fahrräder vor dem Café", 72],
					["right", 615, 280, "~Rechts: wartender Mann", 64],
					["back", 425, 186, "~Hintergrund: Bus vor dem Bahnhof", 72],
				],
				[
					["Au premier plan, une fille tient un sac rouge.", "front", "Vorne in der Mitte steht das Mädchen mit roter Tasche."],
					["À gauche, il y a deux vélos devant le café.", "left", "Schau nach links vor das Café."],
					["À droite, un homme attend.", "right", "Rechts steht der wartende Mann."],
					["À l’arrière-plan, on voit un bus devant la gare.", "back", "Ganz hinten steht der Bus vor dem Bahnhof."],
				],
				"Alle vier Bildebenen exakt gefunden!",
			),
			place(
				"rows",
				"Wohin gehört jedes Detail?",
				"Ordne jedes Element auf dem Foto seiner Bildebene zu.",
				[
					["front", "au premier plan", "place"],
					["left", "à gauche", "place"],
					["right", "à droite", "place"],
					["back", "à l’arrière-plan", "place"],
				],
				[
					["une fille avec un sac rouge", "front", "Das Mädchen mit roter Tasche steht ganz vorn."],
					["deux vélos devant un café", "left", "Die zwei Fahrräder stehen links vor dem Café."],
					["un homme qui attend", "right", "Der wartende Mann steht rechts."],
					["un bus devant la gare", "back", "Der Bus vor dem Bahnhof ist im Hintergrund."],
				],
				"Die räumliche Ordnung des Fotos sitzt!",
				{ look: "0" },
			),
			talk(
				"Das Foto für Noé beschreiben",
				"Noé sieht das Foto nicht – beschreibe es ihm Schritt für Schritt.",
				"noe",
				"lina",
				[
					[
						"Qu’est-ce qu’il y a au premier plan sur la photo ?",
						[
							["Au premier plan, une fille tient un sac rouge.", "Klar und genau beschrieben!", true],
							["Au premier plan, il y a un bus devant la gare.", "Der Bus steht im Hintergrund (*à l’arrière-plan*)."],
							["Au premier plan, il y a deux vélos à droite.", "Die zwei Fahrräder stehen links vor dem Café."],
						],
					],
					[
						"Et à l’arrière-plan, qu’est-ce qu’on voit ?",
						[
							["À l’arrière-plan, on voit un bus devant la gare.", "Genau: hinten erkennt man Bus und Bahnhof!", true],
							["À l’arrière-plan, un homme attend à droite.", "Der Mann steht rechts im Mittelgrund."],
							["À l’arrière-plan, il y a un café à gauche.", "Das Café steht links auf dem Foto."],
						],
					],
				],
				"Merci, j’imagine toute la place maintenant !",
				"Noé hat das ganze Bild vor Augen!",
				{ look: "0" },
			),
		],
		tips: [
			"Schau im Text genau auf die Angabe mit *à l’arrière-plan*.",
			"Wie heißt die feste Wendung für „im Vordergrund“: *___ premier plan*?",
			"Wie heißt „Hintergrund“ nach *à l’*?",
		],
		slips: [
			"Die rote Tasche ist im Vordergrund (*au premier plan*).",
			"Die zwei Fahrräder stehen links vor dem Café (*à gauche*).",
		],
		extra: reqChoice(
			"p3",
			"Wie sagst du „Links gibt es zwei Fahrräder“?",
			"À gauche, il y a deux vélos.",
			[
				["À droite, il y a deux vélos.", "*À droite* heißt rechts, nicht links."],
				["Au premier plan, il y a deux vélos.", "*Au premier plan* heißt im Vordergrund."],
			],
			"*À gauche* bedeutet links, und *il y a* bleibt auch vor der Mehrzahl gleich.",
			"„Links“ = *à gauche*, „es gibt“ = *il y a*.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welcher Satz markiert sauber eine Vermutung statt einer sicheren Beobachtung?",
				"Peut-être que l’homme attend le bus.",
				[
					["Au premier plan, une fille tient un sac.", "Das beschreibt direkt, was sichtbar ist."],
					["À gauche, deux vélos sont devant le café.", "Auch das ist eine direkte Beobachtung."],
				],
				"Mit *peut-être* trennst du Vermutungen klar von dem, was man direkt sieht.",
			),
			bonusType(
				"b2",
				"Schreibe „Im Hintergrund sieht man einen Bus.“ auf Französisch.",
				["À l’arrière-plan, on voit un bus.", "À l’arrière-plan, on voit un bus"],
				"*À l’arrière-plan* + *on voit un bus* beschreibt die hinterste Bildebene.",
				"Beginne mit *À l’arrière-plan,* und ergänze *on voit un bus.*",
			),
		],
		again: "Bildbeschreibung (*Au premier plan*) lesen",
		jobs: [
			"Beschreibe die Bildskizze mit je einem Detail vorn, links und hinten.",
			"Extra: Beschreibe einen Schulhof mit drei Bildebenen und einer Vermutung mit *peut-être*.",
		],
		starts: [
			"Au premier plan, je vois",
			"À gauche, il y a",
			"À l’arrière-plan, on voit",
		],
		topic: "Bilder räumlich geordnet beschreiben",
		card: "À l’arrière-plan, on voit un bus.",
	},

	{
		id: "f6-1-ville",
		picture: ville,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "paris",
					x: cityAt("Paris")[0],
					y: cityAt("Paris")[1],
					r: 42,
					label: "Paris",
					ask: "Paris",
					answer: "Hauptstadt an *la Seine* – Jade fährt *en métro*.",
				},
				{
					id: "lyon",
					x: cityAt("Lyon")[0],
					y: cityAt("Lyon")[1],
					r: 42,
					label: "Lyon",
					ask: "Lyon",
					answer: "Großstadt, in der *le Rhône* und *la Saône* zusammenfließen.",
				},
				{
					id: "nantes",
					x: cityAt("Nantes")[0],
					y: cityAt("Nantes")[1],
					r: 40,
					label: "Nantes",
					ask: "Nantes",
					answer: "An *la Loire* (*Pays de la Loire*) – Zoé fährt *en tram*.",
				},
				{
					id: "bretagne",
					x: 71,
					y: 136,
					r: 48,
					label: "Bretagne",
					ask: "Bretagne",
					answer: "Im Nordwesten an Atlantik und Ärmelkanal (Hauptstadt *Rennes*) – Max fährt *en car*.",
				},
			],
		},
		finalLook: "all",
		hook: "Tippe auf der Frankreichkarte auf Paris, Lyon, Nantes und die Bretagne!",
		found: "Vier Regionen und ihre Flüsse auf einen Blick – und konkrete Alltage statt pauschaler Urteile.",
		pieces: [
			{
				kind: "text",
				title: "Städte und ihre Flüsse",
				look: "lyon",
				text: "*Paris* (Hauptstadt) liegt an *la Seine*. *Lyon* liegt dort, wo *Rhône* und *Saône* aufeinandertreffen. *Nantes* liegt an *la Loire*.",
				chips: [
					[c("place", "Paris · Seine"), c("place", "Lyon · Rhône + Saône"), c("place", "Nantes · Loire")],
				],
			},
			{
				kind: "text",
				title: "Die Bretagne im Nordwesten",
				look: "bretagne",
				text: "Die *Bretagne* liegt im Nordwesten am Atlantik und am Ärmelkanal; ihre Hauptstadt ist *Rennes*. *Nantes* gehört heute zu *Pays de la Loire* und ist historisch mit der Bretagne verbunden.",
				chips: [
					[c("place", "Bretagne", "Nordwesten"), c("place", "Rennes", "Hauptstadt"), c("place", "~Atlantik & Ärmelkanal")],
				],
			},
			{
				kind: "text",
				title: "Konkrete Alltage vergleichen",
				look: "nantes",
				text: "In Nantes fährt Zoé *en tram* und besucht eine *médiathèque*. In einem Dorf in der Bretagne fährt Max *en car* und trifft Freunde am Hafen. In Paris nimmt Jade *le métro*. Formuliere konkret: *Dans ce village…*",
				chips: [
					[c("object", "en tram", "Nantes"), c("object", "en car", "Dorf · Bretagne"), c("object", "le métro", "Paris")],
				],
			},
		],
		rounds: [
			spot(
				"Finde die Orte auf der Karte",
				"Tippe genau den Ort auf der Frankreichkarte an, den Lina nennt.",
				"0",
				[
					["paris", cityAt("Paris")[0], cityAt("Paris")[1], "Paris", 42],
					["lyon", cityAt("Lyon")[0], cityAt("Lyon")[1], "Lyon", 42],
					["nantes", cityAt("Nantes")[0], cityAt("Nantes")[1], "Nantes", 40],
					["bretagne", 71, 136, "Bretagne", 48],
				],
				[
					["La capitale de la France est sur la Seine.", "paris", "Paris liegt im Norden an der Seine."],
					["Le Rhône et la Saône se rencontrent dans cette ville.", "lyon", "Lyon liegt weiter südöstlich am Zusammenfluss von Rhône und Saône."],
					["Zoé habite sur la Loire et prend le tram.", "nantes", "Nantes liegt im Westen an der Loire."],
					["Cette région est au nord-ouest, près de la mer.", "bretagne", "Die Bretagne ist die Halbinsel ganz im Nordwesten."],
				],
				"Du findest alle Städte, Flüsse und die Bretagne blind auf der Karte!",
			),
			place(
				"rows",
				"Stadt, Fluss und Verkehrsmittel",
				"Ordne jedes Beispiel dem passenden Ort zu.",
				[
					["paris", "Paris", "place"],
					["lyon", "Lyon", "place"],
					["nantes", "Nantes", "place"],
					["bret", "Dorf (Bretagne)", "place"],
				],
				[
					["la Seine · en métro", "paris", "Paris liegt an der Seine; Jade fährt Metro."],
					["le Rhône et la Saône", "lyon", "Rhône und Saône treffen in Lyon aufeinander."],
					["la Loire · en tram", "nantes", "Nantes liegt an der Loire; Zoé fährt Tram."],
					["en car · près du port", "bret", "Max fährt im bretonischen Dorf mit dem Überlandbus (*en car*)."],
				],
				"Alle Orte, Flüsse und Verkehrsmittel sitzen!",
				{ look: "all" },
			),
			talk(
				"Austausch über Stadt und Dorf",
				"Vergleiche mit Zoé, wie sie und Max zur Schule kommen.",
				"zoe",
				"lina",
				[
					[
						"Moi, j’habite à Nantes, sur la Loire. Comment Max va-t-il au collège dans son village de Bretagne ?",
						[
							["Dans ce village, Max va au collège en car.", "Genau: konkret für dieses Dorf und mit *en car*!", true],
							["Max prend le métro sous la Seine.", "Das passt zu Paris, nicht zu Max’ Dorf."],
							["Tous les villages de France ont un tram.", "Nicht verallgemeinern – Max fährt mit dem *car*."],
						],
					],
					[
						"Et toi, tu connais la capitale de la Bretagne ?",
						[
							["Oui, c’est Rennes !", "Stimmt! Rennes ist die Hauptstadt der Bretagne.", true],
							["Oui, c’est Lyon !", "Lyon liegt im Südosten an Rhône und Saône."],
							["Oui, c’est Marseille !", "Marseille liegt im Süden am Mittelmeer."],
						],
					],
				],
				"Bravo, tu connais bien la carte de France !",
				"Geographie und konkreter Vergleich souverän gemeistert!",
				{ look: "bretagne" },
			),
		],
		tips: [
			"Lies den Satz über Max in der Bretagne genau nach.",
			"Schau auf der Karte nach dem Fluss, der durch Nantes fließt.",
			"Wie heißt die Hauptstadt Frankreichs an der Seine?",
		],
		slips: [
			"*En tram* fährt Zoé in Nantes.",
			"*En métro* fährt Jade in Paris.",
		],
		extra: reqChoice(
			"p3",
			"Welche zwei Flüsse treffen in Lyon aufeinander?",
			"~Rhône und Saône.",
			[
				["~Seine und Loire.", "Die Seine fließt durch Paris, die Loire durch Nantes."],
				["~Loire und Garonne.", "Beide fließen im Westen, nicht durch Lyon."],
			],
			"In Lyon mündet die Saône in die Rhône.",
			"Schau auf der Karte im Osten nach der Stadt Lyon.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wo liegt die Bretagne in Frankreich?",
				"~Im Nordwesten, am Atlantik und am Ärmelkanal.",
				[
					["~Im Südosten, an den Alpen und an der Rhône.", "Dort liegen Lyon und die Alpen, nicht die Bretagne."],
					["~Im Zentrum, rund um Paris an der Seine.", "Das ist die Region Île-de-France um Paris."],
				],
				"Die Bretagne bildet die Halbinsel im Nordwesten zwischen Atlantik und Ärmelkanal.",
			),
			bonusChoice(
				"b2",
				"Welcher Satz vergleicht Stadt und Land konkret ohne Klischee?",
				"Dans ce village de Bretagne, Max prend le car.",
				[
					["En France, tous les villages sont identiques.", "Ein Beispiel steht nie für alle Dörfer eines Landes."],
					["Dans toutes les villes, il y a un métro.", "Auch Städte unterscheiden sich – Nantes hat eine Tram."],
				],
				"Mit *Dans ce village…* bleibst du bei einem konkreten Beispiel statt zu verallgemeinern.",
			),
		],
		again: "Text zu *Paris, Lyon, Nantes et la Bretagne* lesen",
		jobs: [
			"Vergleiche Max und Zoé auf Französisch: Wohnort und Schulweg.",
			"Extra: Zwei kurze fiktive Tagespläne für Lyon und einen Ort in der Bretagne mit Kartenhinweis.",
		],
		starts: [
			"Zoé habite à Nantes et prend",
			"Max habite dans un village de Bretagne et",
			"À Lyon, sur le Rhône et la Saône,",
		],
		topic: "Frankreichkarte, Stadt und Land",
		card: "Nantes est sur la Loire.",
	},

	{
		id: "f6-1-chemin",
		picture: chemin,
		explore: {
			kind: "choose",
			options: [
				{
					text: "tout droit (Café)",
					say: "Vom Start geradeaus bis zum Orientierungspunkt: *Allez tout droit jusqu’au café.*",
				},
				{
					text: "à gauche (Bibliothèque)",
					say: "Am Café links abbiegen: *puis tournez à gauche* → *Bibliothèque*.",
				},
				{
					text: "à droite (Musée)",
					say: "Am Café rechts abbiegen: *puis tournez à droite* → *Musée*.",
				},
			],
		},
		finalLook: "2",
		hook: "Geh auf dem Stadtplan von Dijon vom Start los. Wohin kommst du mit *tout droit*, *à gauche* und *à droite*?",
		found: "Höflich fragen (*Excusez-moi, pour aller… ?*), Orientierungspunkt nennen und in der richtigen Reihenfolge abbiegen.",
		pieces: [
			{
				kind: "text",
				title: "Höflich nach dem Weg fragen",
				look: "1",
				text: "Beginne mit *Excusez-moi* und frage *pour aller à la bibliothèque, s’il vous plaît ?* Auf ein *Merci !* antwortest du höflich *Je vous en prie.*",
				chips: [
					[c("helper", "Excusez-moi,"), c("verb", "pour aller"), c("place", "à la bibliothèque, s’il vous plaît ?")],
				],
			},
			{
				kind: "text",
				title: "Richtungen in der vous-Form",
				look: "2",
				text: "*Allez tout droit* = gehen Sie geradeaus. *Tournez à gauche* = biegen Sie links ab. *Tournez à droite* = biegen Sie rechts ab. Ein markanter Punkt (*jusqu’au café*) hilft.",
				chips: [
					[c("verb", "Allez"), c("place", "tout droit", "geradeaus")],
					[c("verb", "Tournez"), c("place", "à gauche", "links"), c("place", "à droite", "rechts")],
				],
			},
			{
				kind: "text",
				title: "Gezielt vermitteln",
				look: "3",
				text: "Gib nur die Schritte weiter, die zum gesuchten Ziel führen – und in der richtigen Reihenfolge: erst bis zum Café, dann abbiegen.",
				chips: [
					[c("time", "1. jusqu’au café"), c("helper", "puis"), c("place", "2. à gauche / à droite")],
				],
			},
		],
		rounds: [
			spot(
				"Finde das Ziel auf dem Plan",
				"Folge den drei Wegbeschreibungen vom *Départ* aus und tippe das Ziel an.",
				"0",
				[
					["biblio", 168, 108, "Bibliothèque", 62],
					["musee", 636, 108, "Musée", 62],
					["gare", 400, 56, "Gare", 56],
					["cafe", 526, 268, "Café", 56],
				],
				[
					["Allez tout droit jusqu’au café, puis tournez à gauche.", "biblio", "Links nach dem Café liegt die *Bibliothèque*."],
					["Allez tout droit jusqu’au café, puis tournez à droite.", "musee", "Rechts nach dem Café liegt das *Musée*."],
					["Allez toujours tout droit après le café.", "gare", "Immer geradeaus nach Norden kommst du zur *Gare*."],
				],
				"Jedes Ziel auf dem Plan treffsicher erreicht!",
			),
			place(
				"steps",
				"Den Weg richtig ordnen",
				"Ordne den Dialog zur Bibliothek vom ersten bis zum letzten Schritt.",
				[
					["s1", "1 · Höflich fragen", "helper"],
					["s2", "2 · Geradeaus", "place"],
					["s3", "3 · Abbiegen", "place"],
					["s4", "4 · Dank", "helper"],
				],
				[
					["Excusez-moi, pour aller à la bibliothèque ?", "s1", "Zuerst höflich nach dem Ziel fragen."],
					["Allez tout droit jusqu’au café,", "s2", "Zuerst geht es geradeaus bis zum Café."],
					["puis tournez à gauche. Elle est juste après.", "s3", "Erst am Café links zur Bibliothek abbiegen."],
					["Merci ! — Je vous en prie.", "s4", "Dank und freundliche Antwort schließen den Dialog ab."],
				],
				"Klare Reihenfolge – so verläuft sich niemand!",
				{ look: "2" },
			),
			talk(
				"Auskunft auf der Straße",
				"Hilf Monsieur Morel auf dem Plan den Weg zum Museum zu finden.",
				"morel",
				"noe",
				[
					[
						"Excusez-moi, pour aller au musée, s’il vous plaît ?",
						[
							["Allez tout droit jusqu’au café, puis tournez à droite.", "Genau richtig zum *Musée* rechts auf dem Plan!", true],
							["Allez tout droit jusqu’au café, puis tournez à gauche.", "Links am Café liegt die Bibliothek, nicht das Museum."],
							["Tournez à droite avant le départ.", "Erst geradeaus bis zur Kreuzung am Café."],
						],
					],
					[
						"Le musée est donc à droite après le café. Merci beaucoup !",
						[
							["Je vous en prie ! Bonne visite !", "Sehr höflich und passend geantwortet!", true],
							["Excusez-moi, où est la gare ?", "Monsieur Morel hat sich gerade bei dir bedankt."],
							["À gauche !", "Das Museum liegt rechts, nicht links."],
						],
					],
				],
				"Merci, au revoir !",
				"Höfliche und glasklare Wegauskunft!",
				{ look: "3" },
			),
		],
		tips: [
			"Achte im Dialog auf das Wort nach *puis tournez*.",
			"Wie heißt das zweite Wort in *tout ___* (geradeaus)?",
			"Welches höfliche Verb steht am Anfang von *___-moi*?",
		],
		slips: [
			"Rechts liegt das Museum, die Bibliothek liegt links.",
			"Geradeaus geht es erst bis zum Café, danach musst du abbiegen.",
		],
		extra: reqChoice(
			"p3",
			"Wie sagst du in der höflichen *vous*-Form „Biegen Sie links ab“?",
			"Tournez à gauche.",
			[
				["Tournez à droite.", "*À droite* bedeutet rechts."],
				["Allez tout droit.", "*Tout droit* bedeutet geradeaus."],
			],
			"*Tournez à gauche.* ist die höfliche Aufforderung zum Linksabbiegen.",
			"„Biegen Sie ab“ = *Tournez*, „links“ = *à gauche*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Frage höflich auf Französisch nach dem Weg zur Bibliothek (mit *Excusez-moi* und *s’il vous plaît*).",
				[
					"Excusez-moi, pour aller à la bibliothèque, s’il vous plaît ?",
					"Excusez-moi, pour aller à la bibliothèque, s'il vous plaît ?",
				],
				"*Excusez-moi, pour aller à la bibliothèque, s’il vous plaît ?* ist die höfliche Standardfrage.",
				"Setze *Excusez-moi,*, *pour aller à la bibliothèque,* und *s’il vous plaît ?* zusammen.",
			),
			bonusChoice(
				"b2",
				"Ein Gast will zum Museum (*le musée*). Vom Start geht es geradeaus bis zum Café, dort liegt das Museum rechts. Welche höfliche Wegbeschreibung stimmt?",
				"Allez tout droit jusqu’au café, puis tournez à droite.",
				[
					["Allez tout droit jusqu’au café, puis tournez à gauche.", "*À gauche* führt nach links, nicht nach rechts zum Museum."],
					["Allez tout droit jusqu’à la gare, puis tournez à droite.", "Der Orientierungspunkt zum Abbiegen ist das Café, nicht der Bahnhof."],
				],
				"Zuerst geradeaus bis zum Orientierungspunkt (*jusqu’au café*), dann rechts abbiegen (*puis tournez à droite*).",
			),
		],
		again: "Wegdialog (*Excusez-moi, pour aller… ?*) lesen",
		jobs: [
			"Schreib den höflichen Dialog zum Museum mit dem Café als Orientierungspunkt.",
			"Extra: Erkläre auf Deutsch den Weg zur Bibliothek und gib eine französische Rückfrage mit.",
		],
		starts: [
			"Excusez-moi, pour aller au musée,",
			"Allez tout droit jusqu’au café, puis",
			"Merci ! — Je vous",
		],
		topic: "Nach dem Weg fragen und ihn erklären",
		card: "Allez tout droit, puis tournez à gauche.",
	},

	{
		id: "f6-1-meteo",
		picture: meteo,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Nantes",
					say: "*À Nantes, il pleut le matin. À midi, il fait beau.* – Ort und Zeit zusammen prüfen!",
					at: [meteoAt("Nantes")[0], meteoAt("Nantes")[1], 36],
				},
				{
					text: "Brest",
					say: "*À Brest, il y a du vent toute la journée.* – den ganzen Tag windig.",
					at: [meteoAt("Brest")[0], meteoAt("Brest")[1], 36],
				},
				{
					text: "Lyon",
					say: "*À Lyon, il fait froid le matin, mais il fait beau l’après-midi.*",
					at: [meteoAt("Lyon")[0], meteoAt("Lyon")[1], 36],
				},
			],
		},
		finalLook: "all",
		hook: "Tippe auf der Wetterkarte auf Nantes, Brest und Lyon. Warum ändern sich die Meldungen im Tagesverlauf?",
		found: "Prüfe bei jeder Wettermeldung immer Ort, Zeitpunkt und Wetterwort zusammen!",
		pieces: [
			{
				kind: "listen",
				title: "Wetterbericht in zwei Durchgängen",
				text: "1. Durchgang: Erfasse das Thema (Wetter). 2. Durchgang: Höre gezielt auf Ort, Zeit (*le matin, à midi, l’après-midi*) und Wetter und mach kurze Stichwörter.",
			},
			{
				kind: "text",
				title: "Die wichtigsten Wetterwörter",
				look: "1",
				text: "*Il pleut* = es regnet. *Il fait beau* = es ist schön. *Il fait froid* = es ist kalt. *Il y a du vent* = es ist windig.",
				chips: [
					[c("verb", "il pleut", "es regnet"), c("verb", "il fait beau", "es ist schön")],
					[c("verb", "il y a du vent", "es ist windig"), c("verb", "il fait froid", "es ist kalt")],
				],
			},
			{
				kind: "text",
				title: "Ort und Zeitpunkt zusammen prüfen",
				look: "3",
				text: "*À Nantes, il pleut le matin. À midi, il fait beau.* Beide Sätze stimmen gleichzeitig, weil *à midi* eine neue Tageszeit für Nantes ankündigt.",
				chips: [
					[c("place", "Nantes"), c("time", "matin : il pleut"), c("time", "midi : il fait beau")],
					[c("place", "Lyon"), c("time", "matin : froid"), c("time", "après-midi : beau")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Stichwörter aus der Hörmeldung",
				"Ordne jeder Stadt-Zeit-Angabe das passende Wetter aus dem Bericht zu.",
				[
					["nm", "Nantes · matin", "time"],
					["nmi", "Nantes · midi", "time"],
					["br", "Brest · journée", "place"],
					["lm", "Lyon · matin", "time"],
				],
				[
					["il pleut", "nm", "Morgens regnet es in Nantes."],
					["il fait beau", "nmi", "Mittags wird es in Nantes schön."],
					["il y a du vent", "br", "In Brest ist es den ganzen Tag windig."],
					["il fait froid", "lm", "Morgens ist es in Lyon kalt."],
				],
				"Alle vier Wetter-Notizen stimmen mit der Meldung überein!",
				{ look: "all" },
			),
			mark(
				"text",
				"Zeit- und Wetterwörter markieren",
				"Tippe im Wetterbericht auf alle vier Wetterausdrücke.",
				[
					["À Nantes,", "Das nennt die Stadt, kein Wetterwort."],
					["il pleut", "Gefunden: es regnet!", true],
					["le matin.", "Das nennt die Tageszeit, kein Wetterwort."],
					["À midi,", "Das kündigt eine neue Tageszeit an."],
					["il fait beau.", "Gefunden: es ist schön!", true],
					["À Brest,", "Das nennt die Stadt, kein Wetterwort."],
					["il y a du vent", "Gefunden: es ist windig!", true],
					["toute la journée.", "Das nennt den Zeitraum, kein Wetterwort."],
					["À Lyon,", "Das nennt die Stadt, kein Wetterwort."],
					["il fait froid", "Gefunden: es ist kalt!", true],
					["le matin.", "Das nennt die Tageszeit, kein Wetterwort."],
				],
				"Alle vier Wetterausdrücke sofort herausgefiltert!",
			),
			talk(
				"Radtour in Nantes planen",
				"Vermittle einem deutschsprachigen Gast die passende Zeit aus der Wetterkarte.",
				"ben",
				"lina",
				[
					[
						"~Wann sollen wir am Samstag in Nantes losradeln – morgens oder mittags?",
						[
							["~Lieber ab Mittag: Morgens regnet es in Nantes, mittags wird es schön.", "Perfekt vermittelt mit Grund aus der Meldung!", true],
							["~Schon früh morgens, weil es in Nantes nur mittags regnet.", "Es ist genau umgekehrt: morgens Regen, mittags schön."],
							["~Gar nicht, denn in Nantes weht den ganzen Tag starker Wind.", "Der Wind gilt laut Meldung für Brest, nicht für Nantes."],
						],
					],
					[
						"~Und wie ist es nachmittags in Lyon?",
						[
							["~Nachmittags ist es in Lyon schön, nur morgens ist es dort kalt.", "Exakt nach Tageszeit unterschieden!", true],
							["~In Lyon regnet es den ganzen Tag.", "Regen am Morgen gilt für Nantes, nicht für Lyon."],
							["~In Lyon ist es nachmittags sehr windig.", "Wind den ganzen Tag gilt für Brest."],
						],
					],
				],
				"~Danke, dann starten wir in Nantes mittags!",
				"Wetterbericht sicher gehört und treffend weitergegeben!",
				{ look: "all" },
			),
		],
		tips: [
			"Prüfe im Hörtext genau den Satz mit *À midi* hinter *À Nantes*.",
			"Wie heißt „Wind“ in *il y a du ___*?",
			"Wie heißt das Verb in *il ___* für „es regnet“?",
		],
		slips: [
			"Regen gilt in Nantes für den Morgen (*le matin*), nicht für den Mittag.",
			"Wind den ganzen Tag gilt für Brest, nicht für Nantes.",
		],
		extra: reqChoice(
			"p3",
			"Wie sagst du „Es ist windig“ auf Französisch?",
			"Il y a du vent.",
			[
				["Il pleut.", "*Il pleut* bedeutet „es regnet“."],
				["Il fait froid.", "*Il fait froid* bedeutet „es ist kalt“."],
			],
			"*Il y a du vent.* ist die feste französische Wendung für Wind.",
			"Denk an die Meldung aus Brest: *À Brest, il y a du…*",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie gehst du bei einer Wetter-Hörübung in zwei Durchgängen am besten vor?",
				"~Erst Thema erfassen, dann Ort, Zeit und Wetter prüfen.",
				[
					["~Sofort beim ersten Mal jedes Wort wörtlich mitschreiben.", "Beim ersten Hören lenkt wörtliches Mitschreiben vom Überblick ab."],
					["~Nur die Stadtnamen merken und die Tageszeiten weglassen.", "Ohne Tageszeit verwechselst du Morgen- und Mittagswetter."],
				],
				"Erst Überblick über das Thema, dann gezielt Stichwörter zu Ort, Zeit und Wetter.",
			),
			bonusChoice(
				"b2",
				"Wann empfiehlst du Gästen eine Radtour in Nantes – und warum?",
				"~Ab Mittag: Morgens regnet es, mittags wird es schön.",
				[
					["~Am Morgen: Mittags beginnt in Nantes der Regen.", "Morgens regnet es (*il pleut le matin*), mittags ist es schön."],
					["~Gar nicht: In Nantes weht den ganzen Tag starker Wind.", "Starker Wind gilt laut Meldung für Brest."],
				],
				"Für Nantes wechselt das Wetter am Mittag von Regen (*il pleut*) zu schönem Wetter (*il fait beau*).",
			),
		],
		again: "Wetterbericht (*Écouter la météo*) lesen",
		jobs: [
			"Notiere zwei Wetterinfos aus der Meldung mit Ort und Zeit auf Französisch.",
			"Extra: Empfiehl Gästen auf Deutsch eine Zeit für die Radtour in Nantes und schreib eine französische Rückfrage.",
		],
		starts: [
			"À Nantes, il pleut",
			"À midi, il fait",
			"À Lyon, il fait beau",
		],
		topic: "Wetterbericht hören und vermitteln",
		card: "À Brest, il y a du vent.",
	},
];
