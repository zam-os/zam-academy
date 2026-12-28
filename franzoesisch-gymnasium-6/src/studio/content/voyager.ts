// Stop 6: Grenoble (Austauschformular, Bahnhofsansage, Menü & Crêpe-Rezept).
import { formulaire, restaurant, trajet } from "../scenes/grenoble";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	mark,
	place,
	reqChoice,
	spot,
	talk,
} from "./make";

export const VOYAGER: StudioLesson[] = [
	{
		id: "f6-1-formulaire",
		picture: formulaire,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "prenom",
					x: 221,
					y: 122,
					r: 62,
					label: "Prénom",
					ask: "Vorname",
					answer: "*Prénom : Jade* – immer getrennt vom Nachnamen!",
				},
				{
					id: "nom",
					x: 568,
					y: 122,
					r: 62,
					label: "Nom",
					ask: "Nachname",
					answer: "*Nom : Legrand* – Familienname (erfundene Beispieldaten).",
				},
				{
					id: "naissance",
					x: 400,
					y: 189,
					r: 68,
					label: "Date de naissance",
					ask: "Geburtsdatum",
					answer: "*Date de naissance : 8 mai.*",
				},
				{
					id: "ville",
					x: 400,
					y: 325,
					r: 68,
					label: "Code postal et ville",
					ask: "Postleitzahl, Ort & Hobbys",
					answer: "*Code postal* (44000), *ville* (Nantes) und *loisirs*.",
				},
			],
		},
		finalLook: "all",
		hook: "Tippe auf dem fiktiven Austauschformular auf Vorname, Nachname, Geburtsdatum und Ort!",
		found: "Lies jedes Feld wie eine Checkliste, trenne *prénom* und *nom* und übe immer mit erfundenen Daten.",
		pieces: [
			{
				kind: "text",
				title: "Vorname und Nachname trennen",
				look: "prenom nom",
				text: "*Nom* fragt nach dem Familiennamen (*Legrand*), *prénom* nach dem Vornamen (*Jade*). Prüfe die Reihenfolge, bevor du schreibst.",
				chips: [
					[c("subject", "Prénom", "Vorname"), c("object", "Jade")],
					[c("subject", "Nom", "Nachname"), c("object", "Legrand")],
				],
			},
			{
				kind: "text",
				title: "Geburtsdatum und Anschrift",
				look: "naissance ville",
				text: "*Date de naissance* ist das Geburtsdatum (*8 mai*). *Adresse* nennt Straße und Hausnummer (*7, rue des Écoles*). *Code postal* (Postleitzahl) und *ville* (Wohnort) gehören zusammen.",
				chips: [
					[c("time", "Date de naissance", "Geburtsdatum")],
					[c("place", "Code postal", "PLZ"), c("place", "Ville", "Wohnort")],
				],
			},
			{
				kind: "text",
				title: "Hobbys und erfundene Daten",
				look: "all",
				text: "Im Feld *loisirs* stehen Hobbys (*le vélo et la musique*). Kontrolliere Ziffern und Akzente – und nutze zum Üben stets fiktive Angaben.",
				chips: [
					[c("object", "Loisirs", "Hobbys"), c("plain", "le vélo et la musique")],
				],
			},
		],
		rounds: [
			spot(
				"Felder auf der Karte finden",
				"Tippe auf dem Formular genau das Feld an, das gefragt ist.",
				"0",
				[
					["prenom", 221, 122, "Prénom", 62],
					["nom", 568, 122, "Nom", 62],
					["naissance", 400, 189, "Date de naissance", 68],
					["ville", 400, 325, "Code postal et ville", 68],
				],
				[
					["Où est le nom de famille ?", "nom", "*Nom* steht rechts oben neben *Prénom*."],
					["Où est la date de naissance ?", "naissance", "Die zweite Zeile zeigt *Date de naissance : 8 mai*."],
					["Où sont le code postal et la ville ?", "ville", "Unten stehen *44000 Nantes*."],
					["Où est le prénom ?", "prenom", "*Prénom : Jade* steht links oben."],
				],
				"Jedes Formularfeld auf einen Blick erkannt!",
			),
			place(
				"rows",
				"Ein fiktives Profil eintragen",
				"Lege jede erfundene Angabe in das richtige Formularfeld.",
				[
					["nom", "Nom", "subject"],
					["pre", "Prénom", "subject"],
					["nai", "Date de naissance", "time"],
					["loi", "Loisirs", "object"],
				],
				[
					["Petit", "nom", "Der Familienname gehört in das Feld *Nom*."],
					["Sami", "pre", "Der Vorname gehört in das Feld *Prénom*."],
					["12 avril", "nai", "Das Geburtsdatum steht unter *Date de naissance*."],
					["le vélo et la musique", "loi", "Hobbys stehen unter *Loisirs*."],
				],
				"Das Formular ist vollständig und richtig geordnet!",
				{ look: "0" },
			),
			talk(
				"Rückfragen am Empfang",
				"Hilf einem Austauschpartner beim Ausfüllen der Beispieldaten für Jade.",
				"ben",
				"lina",
				[
					[
						"~Wohin schreibe ich „Legrand“ auf dieser Karte – bei Prénom oder Nom?",
						[
							["~Bei Nom – Legrand ist der Nachname, Jade steht bei Prénom.", "Genau richtig erklärt!", true],
							["~Bei Prénom – Nom ist nur für die Stadt.", "*Nom* ist der Familienname, *ville* die Stadt."],
							["~Bei Loisirs – dort stehen alle Namen.", "*Loisirs* fragt nach Hobbys."],
						],
					],
					[
						"~Und was gehört neben Nantes in die Zeile mit 44000?",
						[
							["~44000 ist der Code postal, also die Postleitzahl zu Nantes.", "Genau: *Code postal* und *ville* gehören zusammen!", true],
							["~44000 ist das Geburtsdatum.", "Das Geburtsdatum steht bei *Date de naissance* (*8 mai*)."],
							["~44000 ist die Hausnummer in der rue des Écoles.", "Die Hausnummer in der Adresse ist 7."],
						],
					],
				],
				"~Super, jetzt stimmt jede Zeile!",
				"Du kannst französische Formulare sicher ausfüllen und erklären!",
				{ look: "all" },
			),
		],
		tips: [
			"Unterscheide genau zwischen *nom* (Familienname) und *prénom* (Vorname).",
			"Schau im Beispiel auf das Feld *Prénom*.",
			"In welcher Stadt wohnt Jade laut *Fiche d’échange*?",
		],
		slips: [
			"*Prénom* ist der Vorname (*Jade*), nicht der Nachname.",
			"*Loisirs* nennt Hobbys (*le vélo et la musique*).",
		],
		extra: reqChoice(
			"p3",
			"Was verlangt das Feld *Date de naissance*?",
			"~Das Geburtsdatum.",
			[
				["~Die Postleitzahl.", "Die Postleitzahl heißt *code postal*."],
				["~Die Hobbys.", "Hobbys stehen unter *loisirs*."],
			],
			"*Date de naissance* fragt nach dem Geburtsdatum (im Beispiel *8 mai*).",
			"Denk an das Wort *date* (Datum) in der dritten Zeile der Karte.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welche zwei Formularfelder nennen Postleitzahl und Wohnort?",
				"Code postal et ville",
				[
					["Prénom et loisirs", "Das sind Vorname und Hobbys."],
					["Nom et date de naissance", "Das sind Familienname und Geburtsdatum."],
				],
				"*Code postal* (Postleitzahl) und *ville* (Wohnort) bilden zusammen die Ortsangabe.",
			),
			bonusTap(
				"b2",
				"Tippe genau die zwei Felder an, die zusammen Jades vollständigen Namen ergeben.",
				["Prénom : Jade", "Nom : Legrand", "Date : 8 mai", "Ville : Nantes", "Loisirs : vélo"],
				[0, 1],
				"*Prénom* (Vorname) und *Nom* (Familienname) ergeben zusammen *Jade Legrand*.",
				"Suche die beiden Zeilen für Vor- und Nachname.",
			),
		],
		again: "Austauschformular (*L’inscription à un échange*) lesen",
		jobs: [
			"Fülle *Prénom, Nom, Date de naissance, Ville* für eine erfundene Person aus.",
			"Extra: Kurzprofil mit fiktiver Adresse, zwei Hobbys und einem Vorschlag mit *On pourrait*.",
		],
		starts: [
			"Prénom : … Nom :",
			"Date de naissance : … Ville :",
			"Loisirs : … On pourrait",
		],
		topic: "Ein Austauschformular ausfüllen",
		card: "Code postal et ville : 44000 Nantes.",
	},

	{
		id: "f6-1-trajet",
		picture: trajet,
		explore: {
			kind: "beats",
			calls: [
				"Ansage abspielen",
				"Änderung anzeigen",
				"Zug nach Nantes einfahren",
			],
			captions: [
				"Schau auf die Abfahrtstafel in Grenoble: Noch steht Nantes auf *10 h 30*.",
				"Lautsprecher-Ansage! Höre auf Ziel, neue Uhrzeit und Gleis.",
				"*11 h au lieu de 10 h 30* – jetzt zählt die neue Zeit *11 h* auf *Voie 6*!",
				"Der Zug nach Nantes fährt auf *Voie 6* ein. Lyon bleibt auf *9 h, Voie 4*.",
			],
		},
		finalLook: "3",
		hook: "Auf dem Bahnhof in Grenoble kommt eine Durchsage. Spiele die drei Schritte ab – welche Uhrzeit gilt am Ende?",
		found: "Bei *au lieu de* zählt immer die neue Uhrzeit und das aktuelle Gleis – genau das vermittelst du weiter.",
		pieces: [
			{
				kind: "listen",
				title: "Durchsage am Bahnhof hören",
				text: "Höre zuerst auf das Ziel (*Lyon* oder *Nantes*), dann auf Uhrzeit, Änderung (*au lieu de*) und Gleis (*voie*).",
			},
			{
				kind: "text",
				title: "Wichtige Bahnhofswörter",
				look: "0",
				text: "*Départ* = Abfahrt, *arrivée* = Ankunft, *voie* = Gleis, *en retard* = verspätet. Beispiel: *Le train pour Lyon part à neuf heures, voie quatre.*",
				chips: [
					[c("time", "départ", "Abfahrt"), c("time", "arrivée", "Ankunft")],
					[c("place", "voie", "Gleis"), c("helper", "en retard", "verspätet")],
				],
			},
			{
				kind: "text",
				title: "Gezielt weitergeben bei Änderung",
				look: "2",
				text: "In *à onze heures au lieu de dix heures trente* markiert *au lieu de* den ersetzten alten Zeitpunkt. Es gilt elf Uhr, Gleis sechs: „Der Zug fährt um elf Uhr von Gleis sechs ab.“",
				chips: [
					[c("place", "Nantes"), c("time", "11 h", "neu · gilt!"), c("place", "voie 6")],
					[c("helper", "au lieu de 10 h 30", "ersetzt")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Aktuelle Tafel prüfen",
				"Ordne jedem Begriff oder Zug die gültige Angabe von der Tafel zu.",
				[
					["dep", "départ", "time"],
					["voi", "voie", "place"],
					["lyon", "Zug nach Lyon", "object"],
					["nant", "Zug nach Nantes (neu)", "helper"],
				],
				[
					["~Abfahrt", "dep", "*Départ* bezeichnet die Abfahrt."],
					["~Gleis", "voi", "*Voie* ist das Gleis."],
					["9 h · voie 4", "lyon", "Der Zug nach Lyon fährt um 9 Uhr von Gleis 4."],
					["11 h · voie 6", "nant", "Neu für Nantes: 11 Uhr, Gleis 6 (statt 10:30 Uhr)."],
				],
				"Alle Bahnhofswörter und aktuellen Zeiten sitzen!",
				{ look: "2" },
			),
			mark(
				"text",
				"Die gültigen Daten für Nantes finden",
				"Tippe in der Durchsage genau auf die drei gültigen Angaben für Nantes (Ziel, neue Uhrzeit, Gleis).",
				[
					["Le train pour Lyon", "Das betrifft Lyon, nicht Nantes."],
					["part à neuf heures,", "Abfahrtszeit von Lyon."],
					["voie quatre.", "Gleis für Lyon."],
					["Nouveau départ", "Kündigt die Änderung an."],
					["du train pour Nantes :", "Genau: das Ziel Nantes!", true],
					["onze heures,", "Genau: die neue Uhrzeit (11 Uhr)!", true],
					["au lieu de dix heures trente,", "Alte, ersetzte Zeit!"],
					["voie six.", "Genau: das aktuelle Gleis 6!", true],
				],
				"Neue Uhrzeit und Gleis sauber von der alten Zeit getrennt!",
			),
			talk(
				"Auskunft für einen Fahrgast",
				"Ein deutschsprachiger Gast kennt noch die alte Zeit für Nantes. Vermittle kurz und genau!",
				"morel",
				"lina",
				[
					[
						"~Entschuldigung, fährt unser Zug nach Nantes gleich um 10:30 Uhr ab?",
						[
							["~Nein, es gab eine Änderung: Er fährt jetzt erst um 11 Uhr von Gleis 6 ab.", "Perfekt vermittelt – nur die gültigen Daten für Nantes!", true],
							["~Ja, er fährt um 10:30 Uhr von Gleis 4 ab.", "10:30 Uhr ist veraltet und Gleis 4 gehört zu Lyon."],
							["~Der Zug nach Lyon fährt um 9 Uhr von Gleis 4 ab.", "Der Gast fragt gezielt nach dem Zug nach Nantes."],
						],
					],
					[
						"~Danke! Also 11 Uhr, Gleis 6 – stimmt das so?",
						[
							["~Ja genau, um 11 Uhr auf Gleis 6.", "Klar bestätigt!", true],
							["~Nein, Gleis 4 um 10:30 Uhr.", "Auf der Tafel steht 11 h, Voie 6."],
							["~Er kommt um 11 Uhr aus Lyon an.", "Es ist die Abfahrt (*départ*) nach Nantes."],
						],
					],
				],
				"~Vielen Dank, da haben wir ja noch etwas Zeit!",
				"Du gibst Verkehrsansagen ruhig und fehlerfrei weiter!",
				{ look: "2" },
			),
		],
		tips: [
			"Achte in der Durchsage auf die Zeit *vor* *au lieu de* – sie ist die neue Zeit!",
			"Lies oder höre noch einmal das Gleis für Lyon (*voie …*).",
			"Welches Gleis nennt die neue Abfahrt (*Nouveau départ*) für Nantes?",
		],
		slips: [
			"10:30 Uhr steht hinter *au lieu de* – das war die alte Zeit.",
			"9 Uhr ist die Abfahrtszeit des Zuges nach Lyon.",
		],
		extra: reqChoice(
			"p3",
			"Was bezeichnet *départ* am Bahnhof?",
			"~Abfahrt",
			[
				["~Ankunft", "Ankunft heißt *arrivée*."],
				["~Gleis", "Gleis heißt *voie*."],
			],
			"*Départ* bedeutet Abfahrt (im Gegensatz zu *arrivée*, Ankunft).",
			"Schau oben links auf die Überschrift der Tafel.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie übersetzt du *Le train part à onze heures, voie six* genau?",
				"~Der Zug fährt um elf Uhr von Gleis sechs ab.",
				[
					["~Der Zug kommt um sechs Uhr auf Gleis elf an.", "*Part* = fährt ab; *onze heures* = 11 Uhr; *voie six* = Gleis 6."],
					["~Der Zug nach Lyon fährt um neun Uhr von Gleis vier ab.", "Hier geht es um elf Uhr und Gleis sechs."],
				],
				"*Part* = fährt ab, *onze heures* = 11 Uhr, *voie six* = Gleis 6.",
			),
			bonusChoice(
				"b2",
				"Welche Angabe gilt in *Le train part à onze heures au lieu de dix heures*?",
				"~Elf Uhr – au lieu de markiert zehn Uhr als ersetzt.",
				[
					["~Zehn Uhr – au lieu de nennt immer die neue Zeit.", "*Au lieu de* heißt „anstelle von“ und benennt die alte Zeit."],
					["~Beide Zeiten – es fahren zwei Züge.", "Ein Zug ersetzt eine frühere Zeit durch eine neue."],
				],
				"*Au lieu de* („anstatt“) kennzeichnet die ersetzte Angabe; es gilt elf Uhr.",
			),
		],
		again: "Bahnhofsansage (*Un message avant le départ*) lesen",
		jobs: [
			"Schreib einem deutschsprachigen Gast kurz die neuen Abfahrtsdaten für Nantes.",
			"Extra: Bahnhofsauskunft mit französischer Rückfrage und deutscher Weitergabe für Nantes.",
		],
		starts: [
			"~Der Zug nach Nantes fährt jetzt",
			"Excusez-moi, le train pour Nantes part",
			"~Neuer Start: elf Uhr, Gleis",
		],
		topic: "Verkehrshinweise hören und vermitteln",
		card: "Le train pour Nantes part à onze heures, voie six.",
	},

	{
		id: "f6-1-restaurant",
		picture: restaurant,
		explore: {
			kind: "beats",
			calls: [
				"1. Schritt: Mehl",
				"2. Schritt: Eier & Milch",
				"3. Schritt: Backen",
			],
			captions: [
				"Schau auf die Tageskarte links (*Menu du jour*) und starte dann das Crêpe-Rezept!",
				"*D’abord, mettez la farine dans un bol.*",
				"*Ensuite, ajoutez les œufs et le lait.*",
				"*Enfin, faites cuire une petite portion de pâte.*",
			],
		},
		finalLook: "3",
		hook: "Im Bistro in Grenoble siehst du die Tageskarte und das Crêpe-Rezept. Klick die drei Rezeptschritte durch!",
		found: "Auf der Karte suchst du Gänge und Zutaten; im Rezept leiten *d’abord, ensuite, enfin* und höfliche *-ez*-Befehle.",
		pieces: [
			{
				kind: "text",
				title: "Drei Gänge auf der Speisekarte",
				look: "0",
				text: "*Entrée* (Vorspeise: *soupe de légumes*), *plat* (Hauptgericht: *crêpe au fromage*) und *dessert* (Nachtisch: *salade de fruits*). Eine *crêpe* gibt es süß oder herzhaft.",
				chips: [
					[c("object", "entrée", "Vorspeise"), c("object", "plat", "Hauptgericht"), c("object", "dessert", "Nachtisch")],
				],
			},
			{
				kind: "text",
				title: "Zutaten prüfen und erklären",
				look: "2",
				text: "Fragt jemand nach einer Zutat, such zuerst die Liste: *farine, deux œufs, un peu de lait* (etwas Milch). Ein Satz wie *Dans cette crêpe, il y a des œufs* hilft mehr als eine Wort-für-Wort-Übersetzung.",
				chips: [
					[c("object", "un bol", "Schüssel"), c("object", "deux œufs", "2 Eier"), c("object", "un peu de lait", "etwas Milch")],
				],
			},
			{
				kind: "text",
				title: "Rezeptschritte mit -ez",
				look: "3",
				text: "*D’abord, mettez la farine dans un bol.* *Ensuite, ajoutez les œufs et le lait.* *Enfin, faites cuire la pâte.* Die Befehlsform auf *-ez* (*mettez, ajoutez*) ist höflich oder richtet sich an mehrere.",
				chips: [
					[c("time", "D’abord,"), c("verb", "mettez")],
					[c("time", "Ensuite,"), c("verb", "ajoutez"), c("object", "les œufs.")],
					[c("time", "Enfin,"), c("verb", "faites cuire.")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Die drei Gänge der Tageskarte",
				"Ordne jedes Gericht von der Tafel dem richtigen Gang zu.",
				[
					["ent", "Entrée (Vorspeise)", "object"],
					["pla", "Plat (Hauptgericht)", "verb"],
					["des", "Dessert (Nachtisch)", "helper"],
				],
				[
					["soupe de légumes", "ent", "Die Gemüsesuppe ist die Vorspeise (*entrée*)."],
					["crêpe au fromage", "pla", "Der Käse-Crêpe ist das Hauptgericht (*plat*)."],
					["salade de fruits", "des", "Der Obstsalat ist der Nachtisch (*dessert*)."],
				],
				"Vorspeise, Hauptgericht und Nachtisch klar zugeordnet!",
				{ look: "0" },
			),
			place(
				"steps",
				"Crêpe-Teig in drei Schritten",
				"Bring das Rezept in die richtige Reihenfolge.",
				[
					["s1", "1 · D’abord", "time"],
					["s2", "2 · Ensuite", "time"],
					["s3", "3 · Enfin", "time"],
				],
				[
					["D’abord, mettez la farine dans un bol.", "s1", "Zuerst kommt das Mehl in die Schüssel (*un bol*)."],
					["Ensuite, ajoutez les œufs et le lait.", "s2", "Danach fügst du die Eier und etwas Milch hinzu."],
					["Enfin, faites cuire une petite portion de pâte.", "s3", "Zum Schluss wird der Teig gebacken."],
				],
				"Dein Crêpe-Rezept gelingt Schritt für Schritt!",
				{ look: "3" },
			),
			talk(
				"Zutaten auf Deutsch erklären",
				"Ben liest die französische Karte und fragt nach den Zutaten.",
				"ben",
				"lina",
				[
					[
						"~Kann ich die Crêpe essen, wenn ich keine Milch vertrage?",
						[
							["~Achtung: Im Teig stehen Mehl, zwei Eier und auch etwas Milch.", "Super geprüft und genau geantwortet!", true],
							["~Ja klar, der Teig hat nur Obst und Gemüse.", "In der Zutatenliste steht ausdrücklich *un peu de lait*."],
							["~Die Suppe ist das Dessert.", "Die Suppe ist die Vorspeise, und Ben fragte nach Milch im Teig."],
						],
					],
					[
						"~Gut zu wissen! Und was gibt es als Nachtisch auf der Tafel?",
						[
							["~Als Nachtisch steht ein Obstsalat (salade de fruits) auf der Karte.", "Genau: Position 3 auf dem *Menu du jour*!", true],
							["~Als Nachtisch gibt es Gemüsesuppe.", "Die Suppe steht als Vorspeise ganz oben."],
							["~Als Nachtisch gibt es Käse-Crêpe.", "Der Käse-Crêpe ist das Hauptgericht (*plat*)."],
						],
					],
				],
				"~Danke fürs Nachschauen, dann nehme ich die Suppe und den Obstsalat!",
				"Karte und Rezept sicher erklärt!",
				{ look: "card" },
			),
		],
		tips: [
			"Schau auf der Karte nach dem dritten Gang ganz am Ende.",
			"Wie heißt „Schüssel“ im Rezept (*dans un ___*)?",
			"Welches Wort leitet den zweiten Rezeptschritt („danach“) ein?",
		],
		slips: [
			"*Soupe de légumes* ist die Vorspeise (*entrée*).",
			"*Crêpe au fromage* ist das Hauptgericht (*plat*).",
		],
		extra: reqChoice(
			"p3",
			"Welche drei Gänge bezeichnen *entrée, plat* und *dessert*?",
			"~Vorspeise, Hauptgericht und Nachtisch.",
			[
				["~Mehl, zwei Eier und etwas Milch.", "Das sind die Zutaten für den Crêpe-Teig."],
				["~Frühstück, Mittagessen und Abendbrot.", "*Entrée, plat, dessert* sind Gänge eines Menüs."],
			],
			"*Entrée* = Vorspeise, *plat* = Hauptgericht, *dessert* = Nachtisch.",
			"Lies die drei Positionen 1, 2, 3 auf dem *Menu du jour*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Wie forderst du im Rezept höflich dazu auf, die Eier hinzuzufügen (*ajouter* + *les œufs*)?",
				["Ajoutez les œufs.", "Ajoutez les œufs"],
				"Die höfliche Aufforderung auf *-ez* lautet *Ajoutez les œufs.*",
				"Nimm die *-ez*-Form von *ajouter* und setze *les œufs* dahinter.",
			),
			bonusChoice(
				"b2",
				"Wie beantwortest du die Frage nach den Zutaten des Teigs am hilfreichsten?",
				"~Ja, der Teig enthält Milch, Mehl und zwei Eier.",
				[
					["~Nein, im Teig sind nur Obstsalat und Käse.", "Laut Rezept besteht der Teig aus Mehl, zwei Eiern und etwas Milch."],
					["~Auf der Karte stehen nur die Gänge ohne Zutaten.", "Das Rezept nennt die Zutaten ausdrücklich."],
				],
				"Bei Allergie- oder Zutatenfragen nennst du direkt die geprüften Bestandteile aus der Liste.",
			),
		],
		again: "Karte und Rezept (*À table !*) lesen",
		jobs: [
			"Erkläre auf Deutsch, ob der Teig Milch enthält, und nenne zwei weitere Zutaten.",
			"Extra: Bestelle höflich Gericht und Dessert und erkläre einer zweiten Person ihre Wahl.",
		],
		starts: [
			"~Ja, der Teig enthält",
			"Je voudrais la crêpe au fromage et",
			"D’abord, mettez",
		],
		topic: "Speisekarte und Rezept verstehen",
		card: "D’abord, mettez la farine dans un bol.",
	},
];
