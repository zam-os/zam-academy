import { digLayers, timeCompass } from "../scenes/gymnasium";
import { box, camp, cave, farmstead, remains, twoWays } from "../scenes/prehistory";
import {
	centuries,
	gear,
	origins,
	textbook,
	timeline,
} from "../scenes/research";
import { clothing, firemaking, hearth, weapons } from "../scenes/technology";
import type { StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap, tune, type } from "./make";

export const LB1: StudioLesson[] = [
	/* ---------- 1.1 Zeit als Kompass ---------- */
	{
		id: "gg6-zeit-und-geschichte",
		span: [-3300, 2026],
		picture: timeline,
		explore: {
			kind: "slide",
			from: "früher (v. Chr.)",
			to: "später (n. Chr.)",
			label: "Punkt auf dem Zeitstrahl",
			stops: [
				"Um *3300 v. Chr.* lebte der Mann aus dem Eis: weit links vor Christi Geburt.",
				"Um *3000 v. Chr.* entstand die ägyptische Hochkultur am Nil.",
				"*753 v. Chr.* setzt die Sage die Gründung Roms an: kleinere Zahl als 3000, also später.",
				"Um *450 v. Chr.* erlebte Athen seine Blütezeit.",
				"*27 v. Chr.* begann die Herrschaft des Augustus – kurz vor der Zeitenwende.",
				"*800 n. Chr.* wurde Karl der Große zum Kaiser gekrönt: rechts nach Christi Geburt.",
				"*2026 n. Chr.* ist unsere Gegenwart: Von hier schauen wir zurück und planen voraus.",
			],
			goal: 5,
		},
		finalLook: "geburt",
		hook: "Schieb den Punkt über den Zeitstrahl! Warum werden die Zahlen links von *Christi Geburt* immer kleiner?",
		found: "Vor *Christi Geburt* zählen wir rückwärts. Und zwischen *1 v. Chr.* und *1 n. Chr.* gibt es kein Jahr 0!",
		pieces: [
			{
				title: "Vergangenheit, Gegenwart und Zukunft",
				picture: timeCompass,
				look: "0",
				text: "Geschichte verbindet drei Zeitdimensionen: Was früher geschah (*Vergangenheit*), prägt unser Heute (*Gegenwart*) und hilft uns, kluge Entscheidungen für morgen (*Zukunft*) zu treffen.",
				chips: [
					[
						c("earth", "Vergangenheit", "Spuren & Erfahrungen"),
						c("water", "Gegenwart", "unser Alltag heute"),
						c("land", "Zukunft", "Pläne & Verantwortung"),
					],
				],
			},
			{
				title: "Rechnen ohne Jahr 0",
				look: "geburt",
				text: "Unsere Zeitrechnung zählt von *Christi Geburt* nach links (*v. Chr.*) und nach rechts (*n. Chr.*). Auf *1 v. Chr.* folgt direkt *1 n. Chr.* Für eine Zeitspanne über diese Grenze addierst du beide Beträge und ziehst *1* ab.",
				chips: [
					[
						c("law", "10 + 10 − 1 = 19 Jahre", "10 v. Chr. bis 10 n. Chr."),
						c("sun", "kein Jahr 0", "1 v. Chr. → 1 n. Chr."),
					],
				],
			},
			{
				title: "Jahrhunderte sicher bestimmen",
				picture: centuries,
				look: "v0 c7",
				text: "Teile eine Jahreszahl durch 100 und runde auf. So gehört *753 v. Chr.* ins *8. Jahrhundert v. Chr.*, und das glatte Hunderterjahr *800 n. Chr.* gehört noch ins *8. Jahrhundert n. Chr.* (erst *801* startet das 9.).",
				chips: [
					[
						c("law", "753 → 8. Jh.", "aufrunden"),
						c("earth", "800 → 8. Jh.", "glatter Hunderter"),
						c("water", "801 → 9. Jh.", "neues Jahrhundert"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Drei Zeitdimensionen im Alltag",
				"Ordne jedes Beispiel der passenden Zeitdimension zu.",
				[
					["past", "Vergangenheit", "earth"],
					["now", "Gegenwart", "water"],
					["future", "Zukunft", "land"],
				],
				[
					["Die alte Stadtmauer entstand vor 700 Jahren.", "past", "Das liegt weit zurück in früherer Zeit."],
					["Deine Großeltern erzählen von ihrer Schulzeit.", "past", "Erinnerungen berichten über früheres Leben."],
					["Heute gehst du durch das historische Stadttor zur Schule.", "now", "Das erlebst du gerade heute."],
					["Im Unterricht prüfst du, wie das Tor gebaut wurde.", "now", "Das findet in deiner Gegenwart statt."],
					["Die Stadt plant, die Mauer für kommende Generationen zu schützen.", "future", "Planen und schützen richten sich auf morgen."],
				],
				"Stark! Vergangenheit, Gegenwart und Zukunft greifen im Alltag direkt ineinander.",
			),
			tune(
				"Jahrhunderte einstellen",
				"Stelle *v. Chr.* oder *n. Chr.* und das richtige Jahrhundert ein!",
				[
					{ id: "v", label: "Seite", stops: ["v. Chr.", "n. Chr."] },
					{
						id: "c",
						label: "Jahrhundert",
						stops: ["1.", "2.", "3.", "4.", "5.", "6.", "7.", "8."],
						slider: true,
					},
				],
				[0, 0],
				([v, cIdx]) =>
					v === 0
						? `${cIdx + 1}. Jh. v. Chr. (${(cIdx + 1) * 100} bis ${cIdx * 100 + 1} v. Chr.)`
						: `${cIdx + 1}. Jh. n. Chr. (${cIdx * 100 + 1} bis ${(cIdx + 1) * 100} n. Chr.)`,
				[
					[
						"Stelle das Jahrhundert für *753 v. Chr.* ein.",
						([v, cIdx]) => v === 0 && cIdx === 7,
						"753 v. Chr. liegt vor Christus und über 700 – also im 8. Jahrhundert v. Chr.",
					],
					[
						"Stelle das Jahrhundert für *476 n. Chr.* ein.",
						([v, cIdx]) => v === 1 && cIdx === 4,
						"476 n. Chr. liegt nach Christus zwischen 401 und 500 – also im 5. Jahrhundert.",
					],
					[
						"Stelle das Jahrhundert für *800 n. Chr.* ein.",
						([v, cIdx]) => v === 1 && cIdx === 7,
						"Achtung beim glatten Hunderter: 800 schließt das 8. Jahrhundert ab!",
					],
				],
				"Super! Jetzt sitzt die Jahrhundert-Regel auch bei glatten Hundertern.",
				{ picture: centuries },
			),
			place(
				"steps",
				"Von früher nach später ordnen",
				"Lege fünf Ereignisse in die richtige zeitliche Reihenfolge.",
				[
					["s1", "1. zuerst", "earth"],
					["s2", "2.", "sun"],
					["s3", "3.", "water"],
					["s4", "4.", "fire"],
					["s5", "5. zuletzt", "land"],
				],
				[
					["um 3000 v. Chr.: Hochkultur in Ägypten", "s1", "Große Zahl v. Chr. bedeutet sehr früh."],
					["753 v. Chr.: mythische Gründung Roms", "s2", "Nach 3000 v. Chr., aber vor Athen im 5. Jh. v. Chr."],
					["480 v. Chr.: Seeschlacht bei Salamis", "s3", "Kleiner als 753 v. Chr., also später vor Christus."],
					["313 n. Chr.: Mailänder Vereinbarung", "s4", "Das erste Datum nach Christi Geburt in dieser Reihe."],
					["800 n. Chr.: Kaiserkrönung Karls des Großen", "s5", "Das späteste Datum dieser Reihe."],
				],
				"Perfekt geordnet! Vor Christus zählen kleinere Zahlen als später, nach Christus größere.",
			),
		],
		tip: "Zwischen 1 v. Chr. und 1 n. Chr. fehlt das Jahr 0.",
		slips: [
			"Achtung: Zwischen 1 v. Chr. und 1 n. Chr. gab es kein Jahr 0.",
			"Die Jahreszahlen werden nicht doppelt gezählt – rechne die beiden Beträge zusammen und ziehe 1 ab.",
		],
		practice: [
			choice(
				"p1",
				"Welche Jahreszahl liegt weiter zurück in der Vergangenheit?",
				"753 v. Chr.",
				[
					["480 v. Chr.", "480 liegt näher an Christi Geburt als 753."],
					["100 n. Chr.", "Nach Christus liegt später als jedes Jahr vor Christus."],
				],
				"Vor Christi Geburt zählt man rückwärts: Je größer die Zahl vor Christus, desto älter das Ereignis.",
				"Denk an den Zeitstrahl: Links vor Christi Geburt liegen große Zahlen weiter links.",
			),
			choice(
				"p2",
				"In welchem Jahrhundert liegt das Jahr 480 v. Chr.?",
				"im 5. Jahrhundert v. Chr.",
				[
					["im 4. Jahrhundert v. Chr.", "Das 4. Jahrhundert v. Chr. reicht nur von 400 bis 301 v. Chr."],
					["im 6. Jahrhundert v. Chr.", "Das 6. Jahrhundert v. Chr. beginnt erst ab 501 v. Chr."],
				],
				"Teile 480 durch 100 und runde auf: 480 v. Chr. gehört ins 5. Jahrhundert v. Chr.",
				"Prüfe, zwischen welchen vollen Hundertern 480 liegt (500 bis 401).",
			),
			tap(
				"p3",
				"Welche zwei Aussagen beschreiben, wie *Vergangenheit, Gegenwart und Zukunft* zusammenhängen?",
				[
					"Frühere Erfahrungen prägen unser Leben in der Gegenwart.",
					"Wissen über die Vergangenheit hilft bei Entscheidungen für morgen.",
					"Die Zukunft lässt sich aus alten Jahreszahlen exakt vorhersagen.",
					"Vergangene Ereignisse haben keinerlei Einfluss auf unser Heute.",
				],
				[0, 1],
				"Geschichte zeigt, wie das Heute gewachsen ist, und gibt Orientierung für Entscheidungen von morgen.",
				"Überlege, warum wir heute noch über frühere Erfahrungen nachdenken.",
			),
		],
		bonus: [
			type(
				"b1",
				"Kaiser Augustus wurde 63 v. Chr. geboren und starb 14 n. Chr.\nWie viele Jahre liegen genau zwischen 63 v. Chr. und 14 n. Chr.?",
				["76", "76 Jahre"],
				"Rechnung über die Zeitenwende ohne Jahr 0: 63 + 14 − 1 = 76 Jahre.",
				"Addiere beide Zahlen und ziehe 1 ab, weil auf 1 v. Chr. direkt 1 n. Chr. folgt.",
			),
			type(
				"b2",
				"Ein Mitschüler rechnet von 753 v. Chr. bis 800 n. Chr. genau 1553 Jahre.\nWie viele Jahre sind es wirklich?",
				["1552", "1552 Jahre"],
				"Über die Zeitenwende ohne Jahr 0 gilt: 753 + 800 − 1 = 1552 Jahre.",
				"Denk an das fehlende Jahr 0 zwischen 1 v. Chr. und 1 n. Chr.",
			),
		],
		jobs: [
			"Erkläre an einem Beispiel aus deinem Alltag, wie Vergangenheit, Gegenwart und Zukunft zusammenhängen.",
			"Prüfe die zwei Aussagen zu 753 v. Chr. bis 800 n. Chr. und zum 9. Jahrhundert.",
		],
		starts: [
			"In meiner Stadt sieht man Geschichte an …",
			"Das prägt unsere Gegenwart, weil …",
			"Für die Zukunft lernen wir daraus, …",
		],
		topic: "Zeitstrahl, v. Chr. / n. Chr. und Jahrhunderte",
		note: "Kein Jahr 0: über die Zeitenwende eins abziehen.",
	},

	/* ---------- 1.2 Quelle oder Darstellung? ---------- */
	{
		id: "gg6-quellen-und-darstellung",
		span: [-3000, 2026],
		picture: origins,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Augustusmünze",
					say: "Geprägt zur Zeit des Augustus: eine *gegenständliche Quelle* aus dem alten Rom!",
				},
				{
					text: "Caesars Bericht",
					say: "Um 50 v. Chr. selbst aufgeschrieben: eine *schriftliche Quelle* aus jener Zeit.",
				},
				{
					text: "Geschichtsbuch",
					say: "Heute von Fachleuten geschrieben: ein *Darstellungstext*, der Quellen erklärt.",
				},
				{
					text: "Zeichnung eines Kastells",
					say: "Heute nach Funden gezeichnet: eine *Darstellung* (Rekonstruktion), kein Original.",
				},
			],
		},
		finalLook: "1",
		hook: "Klick alle vier Dinge auf dem Tisch an! Das Zeitfenster zeigt dir, *wann* jedes Stück entstanden ist.",
		found: "Was aus der untersuchten Zeit stammt, ist eine *Quelle*. Was erst später rückblickend erklärt wird, ist eine *Darstellung*.",
		pieces: [
			{
				title: "Quelle und Darstellung im Geschichtsbuch",
				picture: textbook,
				look: "3",
				text: "Eine *Doppelseite im Geschichtsbuch* trennt beides klar: Der *Darstellungstext* fasst Wissen aus heutiger Sicht zusammen. Daneben stehen *Quellen* (oft mit *M1, M2*) samt Urheber oder Fundort aus der damaligen Zeit.",
				chips: [
					[
						c("sun", "Quelle", "aus der Zeit selbst"),
						c("law", "Darstellungstext", "später rückblickend"),
					],
				],
			},
			{
				title: "Die vier Quellenarten",
				picture: box,
				look: "foto zeugnis tier oma",
				text: "Forschende unterscheiden vier *Quellenarten*: *schriftliche* (Briefe, Inschriften), *gegenständliche* (Werkzeuge, Münzen), *bildliche* (Fotos, Wandbilder) und *mündliche* Quellen (Erzählungen von Zeitzeugen).",
				chips: [
					[
						c("law", "schriftlich", "Brief, Urkunde"),
						c("earth", "gegenständlich", "Münze, Topf"),
					],
					[
						c("sun", "bildlich", "Foto, Vase"),
						c("people", "mündlich", "Zeitzeugen-Bericht"),
					],
				],
			},
			{
				title: "Quellen kritisch prüfen",
				look: "2",
				text: "Auch eine echte Quelle zeigt nur *eine Sicht*. Deshalb prüfst du im Geschichtsbuch immer: Wer hat sie gemacht, wann entstand sie und welche Absicht steckte dahinter?",
				chips: [
					[
						c("law", "Wer & wann?", "Urheber prüfen"),
						c("fire", "Welche Absicht?", "nicht blind glauben"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Quelle oder Darstellung?",
				"Sortiere jedes Beispiel vom Geschichtsbuch-Tisch in die passende Kiste.",
				[
					["q", "Quelle (damals entstanden)", "sun"],
					["d", "Darstellung (später verfasst)", "law"],
				],
				[
					["römische Münze mit Bild des Augustus", "q", "Sie wurde direkt in der Römerzeit geprägt."],
					["Caesars eigener Kriegsbericht um 50 v. Chr.", "q", "Caesar schrieb ihn als Zeitgenosse selbst."],
					["Verfassertext in deinem Schulgeschichtsbuch", "d", "Autorinnen schreiben ihn heute rückblickend."],
					["heutige Rekonstruktionszeichnung eines Limes-Turms", "d", "Ein Zeichner erstellt sie heute nach Befunden."],
					["Wandmalerei aus einem Haus in Pompeji", "q", "Sie entstand vor dem Ausbruch 79 n. Chr."],
				],
				"Genau! Das Entstehungsdatum entscheidet zwischen Quelle und Darstellung.",
				origins,
				"0",
			),
			spot(
				"Vier Quellenarten in der Kiste",
				"Tippe nacheinander auf die passende Quelle in der Erinnerungskiste!",
				"0",
				[
					["foto", 150, 176, "Foto in der Kiste", 60],
					["zeugnis", 300, 170, "Zeugnis in der Kiste", 65],
					["tier", 430, 210, "Kuscheltier in der Kiste", 60],
					["oma", 690, 280, "erzählende Oma rechts", 75],
				],
				[
					["Finde eine *bildliche* Quelle.", "foto", "Schau nach links: ein Bild auf Papier."],
					["Finde eine *schriftliche* Quelle.", "zeugnis", "In der Mitte liegt ein beschriebenes Blatt."],
					["Finde eine *gegenständliche* Quelle.", "tier", "Rechts in der Kiste sitzt ein alter Gegenstand."],
					["Finde eine *mündliche* Quelle.", "oma", "Ganz rechts erzählt eine Zeitzeugin."],
				],
				"Alle vier Quellenarten sicher erkannt!",
				box,
			),
			mark(
				"text",
				"Im Geschichtsbuch nachschlagen",
				"Tippe die zwei Aussagen an, die *Darstellungstexte* richtig beschreiben.",
				[
					["Ein Darstellungstext wird erst im Rückblick von heutigen Fachleuten verfasst.", "Richtig: Er wertet Quellen nachträglich aus.", true],
					["Darstellungstexte stammen immer von antiken Augenzeugen.", "Das beschreibt Quellen, nicht Darstellungstexte."],
					["Er stützt sich auf geprüfte Quellen und ordnet Zusammenhänge ein.", "Genau das macht gute Darstellungen nachprüfbar.", true],
					["Im Geschichtsbuch gibt es gar keine echten Quellen.", "Doch – meist mit M1, M2 gekennzeichnet."],
				],
				"Stark! So liest du jede Doppelseite im Schulbuch sicher.",
			),
		],
		tip: "Frag dich: Entstand der Text oder Gegenstand in der untersuchten Zeit selbst oder erst viel später?",
		slips: [
			"Die Länge sagt nichts darüber aus – auch eine kurze Münzinschrift ist eine echte Quelle.",
			"Augenzeugen schreiben Quellen; Darstellungstexte entstehen erst später im Rückblick.",
		],
		practice: [
			choice(
				"p1",
				"Zu welcher Quellenart gehört ein handgeschriebener Brief aus dem Jahr 1950?",
				"schriftliche Quelle",
				[
					["gegenständliche Quelle", "Gegenstände tragen keine längere Textbotschaft als Hauptinhalt."],
					["mündliche Quelle", "Mündlich ist ein gesprochener Bericht, kein Brief."],
				],
				"Briefe, Tagebücher, Urkunden und Inschriften zählen zu den schriftlichen Quellen.",
				"Achte darauf, wie die Information festgehalten wurde: in Worten auf Papier.",
			),
			choice(
				"p2",
				"Ein Museum zeichnet heute nach Bodenfunden, wie ein römisches Kastell aussah. Was ist das?",
				"eine Darstellung (Rekonstruktion)",
				[
					["eine antike bildliche Quelle", "Das Bild wurde erst heute gezeichnet, nicht von Römern."],
					["eine mündliche Überlieferung", "Es ist eine gezeichnete Rekonstruktion, kein Gespräch."],
				],
				"Eine heutige Zeichnung nach Funden ist eine Darstellung, weil sie erst aus unserer Sicht entstand.",
				"Frag nach dem Zeitpunkt: Wann entstand diese Zeichnung?",
			),
			tap(
				"p3",
				"Welche zwei Beispiele sind *gegenständliche* Quellen?",
				[
					"römische Münze",
					"Faustkeil aus Feuerstein",
					"heutiger Lexikonartikel",
					"Erzählung der Großmutter",
				],
				[0, 1],
				"Münze und Faustkeil sind greifbare Gegenstände aus der Vergangenheit; Lexikon (Darstellung) und Erzählung (mündlich) nicht.",
				"Suche Dinge zum Anfassen aus der untersuchten Zeit.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Ein Internetvideo behauptet ohne Quellenangabe, die Pyramiden hätten Riesen gebaut.\nWarum ist ein Schulbuch-Darstellungstext verlässlicher?",
				"Er nennt Quellen und Bodenfunde, sodass man Aussagen nachprüfen kann.",
				[
					["Schulbücher sind automatisch unfehlbar und enthalten niemals Irrtümer.", "Auch Bücher werden überarbeitet, wenn neue Funde auftauchen."],
					["Videos im Internet enthalten grundsätzlich überhaupt keine wahren Informationen.", "Entscheidend ist nicht das Medium, sondern ob Belege prüfbar sind."],
				],
				"Gute Darstellungen legen ihre Quellen offen – so kannst du jede Aussage selbst überprüfen.",
				"Überlege, was eine Behauptung überprüfbar macht.",
			),
			tap(
				"b2",
				"Tippe die zwei echten *Quellen* unter diesen vier Materialien an.",
				[
					"Siegesinschrift eines Pharaos (um 1470 v. Chr.)",
					"Wandbild aus einer Villa in Pompeji (1. Jh. n. Chr.)",
					"Schaubild zur Demokratie in einem Lehrbuch von 2025",
					"Spielfilm über Alexander den Großen aus dem Kino",
				],
				[0, 1],
				"Inschrift und Wandbild stammen direkt aus der Antike; das heutige Lehrbuch-Schaubild und der Kinofilm sind Darstellungen.",
				"Prüfe bei jedem Stück, ob es aus der untersuchten Zeit selbst stammt.",
			),
		],
		jobs: [
			"Nenne alle vier Arten geschichtlicher Quellen mit je einem eigenen Beispiel.",
			"Erkläre, warum ein Schulbuch-Darstellungstext prüfbarer ist als ein Video ohne Quellen.",
		],
		starts: [
			"Die Geschichtswissenschaft unterscheidet vier Quellenarten: …",
			"Ein Beispiel für eine schriftliche Quelle ist …",
			"Gegenständliche Quellen sind zum Beispiel …",
		],
		topic: "Quelle, Darstellungstext und vier Quellenarten",
		note: "Quelle: aus der Zeit selbst · Darstellung: später erklärt.",
	},

	/* ---------- 1.3 Überrest, Überlieferung & Archäologie ---------- */
	{
		id: "gg6-archaeologie-ausgrabung",
		span: [-10000, 2026],
		picture: digLayers,
		explore: {
			kind: "beats",
			calls: [
				"Obere Schicht freilegen",
				"Tiefer graben",
				"Bis zur ältesten Schicht graben",
			],
			captions: [
				"Unter der Wiese liegen verschiedene *Bodenschichten* übereinander.",
				"Schicht 1: Eine junge Münze – sie liegt ganz oben, nah an der Gegenwart.",
				"Schicht 2: Scherben und ein römischer Topf – tiefer im Boden, also *älter*.",
				"Schicht 3: Faustkeil und Knochen – ganz unten liegt die *älteste* Schicht!",
			],
		},
		finalLook: "3",
		hook: "Hilf der Archäologin beim Graben! Achte darauf, wie sich das Alter der Funde mit der Tiefe verändert.",
		found: "In ungestörten Bodenschichten (*Stratigraphie*) liegt das Älteste unten und das Jüngste oben.",
		pieces: [
			{
				title: "Überrest oder Überlieferung?",
				picture: remains,
				look: "0",
				text: "*Überreste* blieben unabsichtlich aus dem Alltag erhalten – wie Scherben, Knochen oder Werkzeuge. *Überlieferungen* (Traditionen) entstanden dagegen bewusst für die Nachwelt, etwa Siegesinschriften oder Denkmäler.",
				chips: [
					[
						c("earth", "Überrest", "unabsichtlich aus dem Alltag"),
						c("law", "Überlieferung", "bewusst für die Nachwelt"),
					],
				],
			},
			{
				title: "So arbeitet die Archäologie",
				look: "2",
				text: "Archäologinnen graben *Schicht für Schicht* (*Stratigraphie*), messen jeden Fund genau ein und zeichnen Pläne. Ohne die genaue Fundschicht verliert ein Gegenstand den größten Teil seiner Aussagekraft.",
				chips: [
					[
						c("earth", "unten = älter", "Stratigraphie"),
						c("law", "einmessen", "Fundzusammenhang sichern"),
					],
				],
			},
			{
				title: "Was im Boden überdauert",
				picture: gear,
				look: "beil pfeil korn",
				text: "Stein, Ton und Metall bleiben oft Jahrtausende erhalten. Holz, Leder und Stoffe verrotten rasch – außer im Gletschereis, im Moor oder in trockener Wüste. Darum sehen wir immer nur Ausschnitte.",
				chips: [
					[
						c("earth", "dauerhaft", "Stein, Ton, Metall"),
						c("fire", "vergänglich", "Holz, Stoff, Leder"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Überrest oder Überlieferung?",
				"Ordne jeden Fund richtig zu – achte darauf, ob er für die Nachwelt gedacht war.",
				[
					["rest", "Überrest (Alltag)", "earth"],
					["trad", "Überlieferung (Absicht)", "law"],
				],
				[
					["zerbrochene Tonschüssel aus einer Abfallgrube", "rest", "Niemand warf Scherben absichtlich fürs Museum weg."],
					["Tierknochen an einer Feuerstelle", "rest", "Essensreste blieben zufällig im Boden liegen."],
					["Siegesinschrift eines Königs auf einer Säule", "trad", "Sie sollte den Ruhm bewusst an Nachgeborene melden."],
					["Denkmal mit Inschrift für einen Feldherrn", "trad", "Ein Denkmal wird gezielt zur Erinnerung gebaut."],
					["abgenutzter Faustkeil aus Feuerstein", "rest", "Ein verlorenes Alltagswerkzeug ohne Botschaft an uns."],
				],
				"Stark! Überreste zeigen den Alltag oft ehrlicher, Überlieferungen zeigen Absichten.",
				remains,
				"0",
			),
			place(
				"steps",
				"Bodenschichten von oben nach unten",
				"Ordne die Schichten einer ungestörten Ausgrabung von der Oberfläche bis zur Tiefe.",
				[
					["s1", "ganz oben (jüngste)", "water"],
					["s2", "Mitte oben", "land"],
					["s3", "Mitte unten", "earth"],
					["s4", "ganz unten (älteste)", "fire"],
				],
				[
					["moderne Metalldose (20. Jh.)", "s1", "Der jüngste Gegenstand liegt direkt unter der Grasnarbe."],
					["mittelalterliche Münze (um 800)", "s2", "Jünger als die Römerzeit, älter als heute."],
					["römische Öllampe (2. Jh. n. Chr.)", "s3", "Tiefer als das Mittelalter, über der Steinzeit."],
					["Faustkeil aus der Altsteinzeit", "s4", "Der älteste Fund ruht in der tiefsten Schicht."],
				],
				"Genau! Die Stratigraphie liest den Boden wie ein Buch von oben nach unten.",
				digLayers,
				"3",
			),
			talk(
				"Raubgrabung auf dem Acker",
				"Ein Hobby-Schatzsucher will einen alten Dolch einfach mitnehmen. Antworte ihm als Archäologin!",
				"worker",
				"moser",
				[
					[
						"Ich habe hier einen alten Bronzedolch ausgebuddelt. Den nehme ich einfach mit ins Regal!",
						[
							["Halt! Wenn du ihn herausreißt, zerstörst du die Bodenschicht und seinen Fundzusammenhang.", "Genau: Nur in der Schicht verrät er sein Alter und Umfeld!", true],
							["Kein Problem, solange du ihn zu Hause gut abwäschst.", "Sauberkeit rettet die zerstörte Fundschicht nicht."],
						],
					],
					[
						"Wieso ist die Erde drum herum denn überhaupt wichtig?",
						[
							["An der Schicht und den Beifunden erkennen wir Alter, Nutzung und Lebensweise.", "Richtig! Erst der Zusammenhang macht aus einem Ding Wissen.", true],
							["Die Erde wird im Museum teurer verkauft als der Dolch.", "Es geht um wissenschaftliche Daten, nicht um Geld."],
						],
					],
				],
				"Verstanden – ich melde den Fund sofort dem Denkmalamt!",
				"Wunderbar argumentiert! Fundzusammenhang ist für die Archäologie unersetzlich.",
			),
		],
		tip: "Überlege, wo sich neue Erde im Laufe von Jahrtausenden ablagert: immer über dem, was schon da liegt.",
		slips: [
			"Funde sinken nicht nach Gewicht sortiert ab – spätere Schichten decken ältere zu.",
			"Regen wäscht alte Schichten nicht nach oben; oben liegt das Jüngste.",
		],
		practice: [
			choice(
				"p1",
				"Welcher Fund ist ein historischer *Überrest* (und keine Überlieferung)?",
				"verkohlte Getreidekörner in einer Herdstelle",
				[
					["eine Chronik über die Siege eines Kaisers", "Eine Chronik wurde absichtlich für spätere Leser geschrieben."],
					["eine Gedenktafel an einem Triumphbogen", "Die Gedenktafel sollte bewusst an Ruhm erinnern."],
				],
				"Verkohlte Körner blieben unabsichtlich aus dem Alltag erhalten – typische Überreste.",
				"Frag dich: Sollte dieses Stück der Nachwelt gezielt etwas berichten?",
			),
			choice(
				"p2",
				"Warum kennen wir aus der Steinzeit viel mehr Steinwerkzeuge als hölzerne Löffel?",
				"Stein bleibt im Boden erhalten, während Holz meistens verrottet.",
				[
					["Steinzeitmenschen konnten Holz noch überhaupt nicht bearbeiten.", "Für Speere, Zelte und Bögen nutzten sie sehr wohl Holz."],
					["Archäologen sammeln bei Ausgrabungen grundsätzlich nur Steine ein.", "Holzfunde sind sogar besonders wertvoll, aber extrem selten."],
				],
				"Erhaltungsbedingungen filtern unsere Funde: Organisches Material wie Holz zerfällt meist rasch.",
				"Vergleiche, wie sich Feuerstein und Holz nach tausend Jahren in feuchter Erde verhalten.",
			),
			order(
				"p3",
				"Bringe die vier Arbeitsschritte einer archäologischen Ausgrabung in die richtige Reihenfolge.",
				[
					"Fundstelle vermessen und Plan anlegen",
					"Schicht für Schicht vorsichtig freilegen",
					"Funde im Labor datieren und untersuchen",
					"Ergebnisse deuten und im Museum ausstellen",
				],
				"Erst sichern und vermessen, dann Schicht für Schicht graben, untersuchen und zuletzt vorsichtig deuten.",
				"Überlege, was passieren muss, bevor der erste Spatenstich erfolgt.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Auf einem Acker reißt ein Raubgräber eine alte Fibel aus dem Boden und verkauft sie ohne Ortsangabe.\nWelcher Schaden ist für die Forschung am schwersten?",
				"Fundschicht, genaue Tiefe und alle Beifunde gehen für immer verloren.",
				[
					["Das Metall verrostet an der Luft innerhalb von fünf Minuten vollständig.", "Nicht sofortiger Rost, sondern der verlorene Kontext ist der Hauptschaden."],
					["Der Acker lässt sich danach nie wieder landwirtschaftlich bestellen.", "Die Landwirtschaft läuft weiter, aber die historischen Spuren sind zerstört."],
				],
				"Ohne Fundschicht und Beifunde lässt sich ein Objekt kaum noch sicher datieren oder historisch einordnen.",
				"Denk daran, was Archäologen neben dem Gegenstand selbst auswerten.",
			),
			tap(
				"b2",
				"Tippe die zwei Beispiele für *Überlieferungen* (Traditionen) an.",
				[
					"Siegesinschrift an einem Tempel",
					"Tagebuch, das für Enkel verfasst wurde",
					"zerbrochene Kochtöpfe in einer Müllgrube",
					"verlorene Münze unter einem Fußboden",
				],
				[0, 1],
				"Siegesinschrift und für Nachkommen geschriebenes Tagebuch wollen bewusst erinnern; Müllgrube und verlorene Münze sind Überreste.",
				"Suche die beiden Stücke, die gezielt für spätere Leser oder Betrachter entstanden.",
			),
		],
		jobs: [
			"Erkläre an zwei Beispielen, was Überrest und Überlieferung jeweils verraten.",
			"Beurteile den Schaden einer heimlichen Raubgrabung für die Geschichtsforschung.",
		],
		starts: [
			"Ein Überrest wie … entstand unabsichtlich und zeigt …",
			"Eine Überlieferung wie … will dagegen bewusst …",
			"Deshalb braucht die Forschung beide Arten, weil …",
		],
		topic: "Überrest, Überlieferung und Bodenschichten",
		note: "Unten älter, oben jünger – Fundschicht nie zerstören.",
	},

	/* ---------- 1.4 Altsteinzeit ---------- */
	{
		id: "gg6-altsteinzeit",
		span: [-40000, -10000],
		picture: camp,
		explore: {
			kind: "beats",
			calls: [
				"Die Rentiere ziehen weiter",
				"Lager abbauen",
				"Neues Lager aufschlagen",
			],
			captions: [
				"In der kalten *Altsteinzeit* sichern Feuer, Fellzelte und Speere das Überleben.",
				"Die Rentierherde wandert weiter – die Gruppe muss ihr folgen.",
				"In kurzer Zeit packen die *Nomaden* Zeltstangen und Felle zusammen.",
				"Am neuen Platz brennt rasch wieder ein Lagerfeuer. Feste Dörfer gibt es noch nicht.",
			],
		},
		finalLook: "3",
		hook: "Was passiert, wenn die Rentierherde weiterzieht? Klick dich durch das Lager der Altsteinzeit!",
		found: "Als *Jäger und Sammler* lebten die Menschen nomadisch – und meisterten die Eiszeit mit klugen *Überlebenstechniken*.",
		pieces: [
			{
				title: "Die Beherrschung des Feuers",
				picture: hearth,
				look: "0",
				text: "*Feuer* veränderte alles: Es wärmte in der Eiszeit, hielt Raubtiere fern, spendete Licht und machte Fleisch und Pflanzen durch Kochen und Braten bekömmlicher und länger haltbar.",
				chips: [
					[
						c("fire", "Wärme & Schutz", "gegen Kälte und Tiere"),
						c("land", "Garen", "bessere Nahrung"),
						c("people", "Gemeinschaft", "Sitzen ums Feuer"),
					],
				],
			},
			{
				title: "Werkzeuge, Waffen und Kleidung",
				picture: weapons,
				look: "w2",
				text: "Aus *Feuerstein* schlugen Menschen scharfe *Faustkeile*, Klingen und Speerspitzen. Später erhöhten *Speerschleuder* sowie *Pfeil und Bogen* die Jagdreichweite. Mit *Knochennadeln* nähten sie warme Fellkleidung.",
				chips: [
					[
						c("earth", "Faustkeil", "geschlagener Feuerstein"),
						c("fire", "Speerschleuder", "sichere Jagd aus Distanz"),
						c("people", "Knochennadel", "passende Fellkleidung"),
					],
				],
			},
			{
				title: "Bewegliche Zelte und frühe Kunst",
				picture: cave,
				look: "bild feuer keil",
				text: "Weil *Jäger und Sammler* den Tierherden und reifen Pflanzen folgten, bauten sie leichte *Zelte* aus Holzstangen und Fellen oder nutzten Höhleneingänge. Höhlenmalereien und geschnitzte Figuren zeigen erstaunliche Kunstfertigkeit.",
				chips: [
					[
						c("earth", "Nomaden", "Zelte & Höhlen"),
						c("sun", "Höhlenkunst", "keineswegs primitiv"),
					],
				],
			},
		],
		rounds: [
			tune(
				"Feuer machen in der Eiszeit",
				"Wähle zweiten Stein, Zunder und Luftzug so, dass ein Lagerfeuer brennt!",
				[
					{ id: "s", label: "Zweiter Stein", stops: ["Kieselstein", "Schwefelkies"] },
					{ id: "z", label: "Zunder", stops: ["nasses Moos", "trockener Zunder"] },
					{ id: "p", label: "Luft", stops: ["still warten", "sanft pusten"] },
				],
				[0, 0, 0],
				([s, z, p]) =>
					s === 1 && z === 1 && p === 1
						? "Es brennt! Funken, trockener Zunder und Sauerstoff entzünden das Feuer."
						: s === 1 && z === 1
							? "Ein Funke glimmt im Zunder – jetzt fehlt noch Luft."
							: s === 1
								? "Funken fliegen, aber im nassen Moos gehen sie sofort aus."
								: "Kiesel auf Feuerstein gibt keine heißen Funken.",
				[
					[
						"Bringe das Lagerfeuer zum Brennen.",
						([s, z, p]) => s === 1 && z === 1 && p === 1,
						"Du brauchst Feuerstein mit Schwefelkies, trockenen Zunder und sanftes Pusten.",
					],
				],
				"Stark! Feuer zu entfachen erforderte echtes Fachwissen und Übung.",
				{ picture: firemaking },
			),
			spot(
				"Spuren in der Höhle finden",
				"Tippe die vier Funde in der altsteinzeitlichen Höhle an!",
				"0",
				[
					["bild", 210, 185, "gemaltes Tier an der Höhlenwand", 75],
					["keil", 130, 345, "Faustkeil links am Boden", 55],
					["feuer", 330, 346, "Feuerstelle in der Mitte", 60],
					["nadel", 660, 352, "Knochennadel rechts am Boden", 55],
				],
				[
					["Tippe auf das Werkzeug aus geschlagenem Feuerstein.", "keil", "Ganz links am Boden liegt der Faustkeil."],
					["Tippe auf die Feuerstelle.", "feuer", "In der Mitte liegt der Steinkreis mit Asche."],
					["Tippe auf das Werkzeug zum Nähen warmer Kleidung.", "nadel", "Rechts unten liegt die feine Knochennadel."],
					["Tippe auf den Beleg für Kunst in der Altsteinzeit.", "bild", "Oben an der linken Höhlenwand sind Tiere gemalt."],
				],
				"Alle vier Spuren entdeckt! Altsteinzeit-Menschen waren sehr geschickt.",
				cave,
			),
			place(
				"rows",
				"Problem und Lösung in der Altsteinzeit",
				"Ordne jeder Überlebensfrage die passende Technik zu.",
				[
					["kalt", "Eisige Kälte am Körper", "water"],
					["nacht", "Raubtiere in der Nacht", "fire"],
					["fern", "Rentier steht weit weg", "earth"],
					["zug", "Die Herde zieht weiter", "land"],
				],
				[
					["Fellkleidung mit Knochennadel genäht", "kalt", "Eng genähte Felle halten Körperwärme zurück."],
					["prasselndes Lagerfeuer", "nacht", "Licht und Rauch halten wilde Tiere fern."],
					["Speerschleuder oder Pfeil und Bogen", "fern", "Damit jagte man sicher aus größerer Entfernung."],
					["leichtes Zelt aus Stangen und Fellen", "zug", "Schnell abgebaut und leicht mitzunehmen."],
				],
				"Genau! Jede Technik löste ein echtes Problem der Eiszeit.",
				clothing,
				"0",
			),
		],
		tip: "Überlege, wie Menschen an Nahrung kamen, bevor es Äcker und Ställe gab.",
		slips: [
			"Mit Feuerstein, Holz und Knochen fertigten sie sehr präzise Werkzeuge und Zelte.",
			"Überleben in der Eiszeit gelang gerade durch enge Zusammenarbeit in Gruppen.",
		],
		practice: [
			choice(
				"p1",
				"Welchen Vorteil brachte das Garen von Nahrung über dem Feuer in der Altsteinzeit?",
				"Gegarte Nahrung wurde keimärmer, weicher und viel leichter verdaulich.",
				[
					["Man brauchte danach keinerlei Wasser oder pflanzliche Nahrung mehr.", "Auch mit Feuer blieben Trinkwasser und Sammelnahrung lebenswichtig."],
					["Tiere ließen sich dadurch sofort in festen Ställen neben Dörfern halten.", "Viehzucht und feste Dörfer kamen erst in der Jungsteinzeit."],
				],
				"Gegarte Nahrung liefert mehr nutzbare Energie, tötet Keime ab und schont die Zähne.",
				"Denk daran, was Hitze mit rohem Fleisch oder harten Wurzeln macht.",
			),
			choice(
				"p2",
				"Welche Veränderung brachten Speerschleuder sowie Pfeil und Bogen für die Jagd?",
				"Jäger trafen Tiere aus sicherer Entfernung und verletzten sich kaum.",
				[
					["Sie wurden aus geschmolzenem Eisen geschmiedet und ersetzten alle Steine.", "Eisen gab es in der Altsteinzeit noch nicht."],
					["Damit konnte ein einzelner Mensch ohne jede Gruppe Mammuts jagen.", "Großwildjagd blieb trotzdem Teamwork der Gruppe."],
				],
				"Fernwaffen vergrößerten Reichweite und Durchschlagskraft und machten die Jagd deutlich sicherer.",
				"Vergleiche einen Faustkeil in der Hand mit einem geschleuderten Speer.",
			),
			tap(
				"p3",
				"Welche zwei Belege widerlegen das Vorurteil, Menschen der Altsteinzeit seien „hilflos und primitiv“ gewesen?",
				[
					"detailreiche Höhlenmalereien und geschnitzte Figuren",
					"gezielte Herstellung von Feuer, Fernwaffen und Nähnadeln",
					"geschliffene Steinbeile und gewebte Leinenstoffe",
					"große Steinpyramiden am Ufer des Nils",
				],
				[0, 1],
				"Höhlenkunst, Feuertechnik, Fernwaffen und feine Knochennadeln zeigen hohe Intelligenz und Kreativität.",
				"Achte darauf, welche beiden Dinge wirklich aus der Altsteinzeit stammen.",
			),
		],
		bonus: [
			choice(
				"b1",
				"In einer altsteinzeitlichen Schicht finden Archäologen Rentierknochen, verkohlte Haselnussschalen und eine Knochennadel, aber keine Mahlsteine.\nWas lässt sich daraus schließen?",
				"Die Menschen jagten, sammelten und nähten Felle, bauten aber noch kein Getreide an.",
				[
					["Die Menschen betrieben bereits Ackerbau und buken täglich Brot.", "Mahlsteine für Getreide fehlen hier – das spricht gegen Ackerbau."],
					["Die Gruppe kannte weder das Feuer noch warme Kleidung.", "Verkohlte Schalen belegen Feuer und die Nadel belegt genähte Kleidung."],
				],
				"Knochen, verkohlte Nüsse und Nadeln sprechen für Jagd, Sammeln, Feuer und Fellkleidung – ohne Ackerbau.",
				"Prüfe jeden einzelnen Fund darauf, was er belegt und was fehlt.",
			),
			order(
				"b2",
				"Ordne die Waffen und Werkzeuge von der kürzesten zur größten Jagdreichweite.",
				[
					"Faustkeil direkt in der Hand",
					"schwerer Holzspeer im Nahwurf",
					"Speer mit Speerschleuder",
					"Pfeil und Bogen",
				],
				"Vom Faustkeil über Speer und Speerschleuder bis zu Pfeil und Bogen wuchs die sichere Jagddistanz Schritt für Schritt.",
				"Beginne mit dem Werkzeug, bei dem man das Tier fast berühren muss.",
			),
		],
		jobs: [
			"Erkläre an zwei Überlebenstechniken, wie sie das Leben der Altsteinzeit veränderten.",
			"Beurteile die Vorstellung, Menschen der Altsteinzeit hätten „primitiv und hilflos“ gelebt.",
		],
		starts: [
			"Die Beherrschung des Feuers veränderte das Leben, weil …",
			"Auch bei Werkzeugen und Unterkünften zeigten sie Können, zum Beispiel …",
		],
		topic: "Feuer, Werkzeuge und Leben als Jäger und Sammler",
		note: "Feuer, Faustkeil und Zelte sicherten das Überleben.",
	},

	/* ---------- 1.5 Jungsteinzeitlicher Wandel ---------- */
	{
		id: "gg6-jungsteinzeit-wandel",
		span: [-10000, -2200],
		picture: farmstead,
		explore: {
			kind: "beats",
			calls: [
				"Samen gezielt aussäen",
				"Ziegen im Pferch halten",
				"Ein festes Langhaus bauen",
				"Ernte in Tontöpfen lagern",
			],
			captions: [
				"Nach der Eiszeit wird das Klima wärmer: Wildgetreide wächst auf weiten Flächen.",
				"Menschen säen Getreide selbst aus – *Ackerbau* entsteht.",
				"Ziegen, Schafe und Rinder werden gezähmt – *Viehzucht* sichert Milch und Fleisch.",
				"Wer Felder pflegt, bleibt an einem Ort: *Sesshaftigkeit* in festen Häusern.",
				"Gebrannte *Tontöpfe* schützen die Vorräte für den Winter. Ein Dorf entsteht!",
			],
		},
		finalLook: "4",
		hook: "Verwandle die Wiese Schritt für Schritt in ein Dorf der *Jungsteinzeit*!",
		found: "Ackerbau, Viehzucht, Vorratshaltung und feste Häuser machten die Menschen sesshaft – ein tiefer Wandel!",
		pieces: [
			{
				title: "Vom Sammeln zum Produzieren",
				look: "2",
				text: "Ab etwa *10 000 v. Chr.* (im Vorderen Orient, später in Mitteleuropa) wechselten Menschen von der aneignenden zur *produzierenden Wirtschaft*: Sie bauten Getreide an und hielten Nutztiere, statt nur zu jagen und zu sammeln.",
				chips: [
					[
						c("land", "Ackerbau", "Getreide säen & ernten"),
						c("earth", "Viehzucht", "Ziegen, Schafe, Rinder"),
					],
				],
			},
			{
				title: "Sesshaftigkeit, Keramik und Arbeitsteilung",
				look: "4",
				text: "Felder brauchten Pflege, Ernten brauchten Schutz. Deshalb bauten Bauern feste *Langhäuser* und brannten *Tongefäße* gegen Mäuse und Nässe. Geschliffene *Steinbeile*, Webstühle und neue Berufe (*Arbeitsteilung*) entstanden.",
				chips: [
					[
						c("earth", "Tonkeramik", "Vorratshaltung"),
						c("people", "Arbeitsteilung", "Töpfern, Weben, Bauen"),
					],
				],
			},
			{
				title: "Vorteile – und neue Probleme",
				picture: twoWays,
				look: "a1 e1",
				text: "Die *Neolithische Revolution* dauerte tausende Jahre, nicht nur einen Tag. Sie ernährte viel mehr Menschen, brachte aber auch neue Risiken: Missernten bei Dürre, engeres Zusammenleben, Krankheiten und Streit um Vorräte.",
				chips: [
					[
						c("land", "Vorteil", "mehr Menschen & Vorräte"),
						c("fire", "Risiko", "Dürre, Seuchen, Streit"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Altsteinzeit oder Jungsteinzeit?",
				"Ordne jedes Lebensmerkmal der passenden Epoche zu.",
				[
					["alt", "Altsteinzeit", "earth"],
					["jung", "Jungsteinzeit", "land"],
				],
				[
					["Die Gruppe folgt wandernden Rentierherden.", "alt", "Nomadisches Leben prägte die Altsteinzeit."],
					["Werkzeuge werden grob aus Feuerstein geschlagen.", "alt", "Geschliffene Beile kamen erst in der Jungsteinzeit."],
					["Familien leben dauerhaft in festen Langhäusern.", "jung", "Sesshaftigkeit gehört zur Jungsteinzeit."],
					["Getreide wird in gebrannten Tontöpfen gelagert.", "jung", "Keramik und Vorratshaltung kennzeichnen Bauern."],
					["Stoff wird am Webstuhl aus Flachs gewebt.", "jung", "Weben entstand mit dem Flachsanbau in der Jungsteinzeit."],
				],
				"Stark! Du trennst Altsteinzeit und Jungsteinzeit ganz sicher.",
			),
			tune(
				"Gutes Jahr und Dürrejahr vergleichen",
				"Vergleiche Jäger und Bauern bei gutem Wetter und bei Dürre!",
				[
					{ id: "a", label: "Lebensweise", stops: ["Jäger & Sammler", "Bauern"] },
					{ id: "e", label: "Wetter", stops: ["gutes Jahr", "Dürrejahr"] },
				],
				[0, 0],
				([a, e]) =>
					a === 0 && e === 0
						? "Kleine Gruppe, aber die Herde ist nah."
						: a === 0 && e === 1
							? "Jäger ziehen den Tieren einfach in ein anderes Tal nach."
							: a === 1 && e === 0
								? "Viele Menschen leben im Dorf, die Tontöpfe sind randvoll!"
								: "Die Ernte vertrocknet – Bauern können ihr Dorf kaum verlassen.",
				[
					[
						"Zeige, wie Bauern in einem guten Jahr Vorräte für viele Menschen gewinnen.",
						([a, e]) => a === 1 && e === 0,
						"Wähle Bauern und ein gutes Jahr.",
					],
					[
						"Zeige die neue Gefahr für sesshafte Bauern bei einer Dürre.",
						([a, e]) => a === 1 && e === 1,
						"Bleib bei den Bauern und schalte auf Dürrejahr.",
					],
				],
				"Super erkannt! Sesshaftigkeit brachte großen Fortschritt, aber auch neue Abhängigkeiten.",
				{ picture: twoWays },
			),
			place(
				"rows",
				"Neue Aufgabe, neues Werkzeug",
				"Verbinde jedes neue Problem der Bauern mit der passenden Erfindung der Jungsteinzeit.",
				[
					["wald", "Bäume für Felder fällen", "earth"],
					["korn", "Harte Körner zu Mehl reiben", "sun"],
					["maus", "Vorräte vor Mäusen schützen", "fire"],
					["stoff", "Leichte Kleidung für den Sommer", "land"],
				],
				[
					["geschliffenes Steinbeil", "wald", "Mit scharf geschliffener Schneide ließen sich Bäume fällen."],
					["Mahlstein aus Stein", "korn", "Auf ihm zerrieb man Getreidekörner zu Mehl."],
					["gebranntes Tongefäß", "maus", "Dichte Keramik schützte Vorräte vor Tieren und Feuchtigkeit."],
					["Webstuhl für Leinenstoff", "stoff", "Aus Flachs webte man luftige Kleidung."],
				],
				"Klasse! Jede Erfindung entstand direkt aus dem Alltag der frühen Bauern.",
			),
		],
		tip: "„Neolithisch“ heißt Jungsteinzeit – was änderte sich bei Nahrung und Wohnen grundlegend?",
		slips: [
			"Dampfmaschinen und Eisenbahnen stammen aus der Industrialisierung im 19. Jahrhundert.",
			"Pharaonen lebten erst tausende Jahre nach dem Beginn der Jungsteinzeit.",
		],
		practice: [
			choice(
				"p1",
				"Warum brauchten erst die Menschen der Jungsteinzeit große Vorratsgefäße aus gebranntem Ton?",
				"Sie blieben an einem Ort und lagerten Getreide bis zur nächsten Ernte.",
				[
					["Tontöpfe waren viel leichter zu tragen als Fellsäcke auf langen Wanderungen.", "Keramik ist schwer und zerbrechlich – ideal fürs Dorf, unpraktisch für Nomaden."],
					["In der Altsteinzeit gab es auf der Erde noch keinen Lehm oder Ton.", "Ton gab es immer, aber Nomaden brauchten keine schweren Vorratskrüge."],
				],
				"Erst sesshafte Bauern mussten große Ernten vor Mäusen und Fäulnis über den Winter retten.",
				"Denke an Gewicht, Zerbrechlichkeit und Vorratshaltung.",
			),
			choice(
				"p2",
				"Was bedeutet *Arbeitsteilung* in einem Dorf der Jungsteinzeit?",
				"Einzelne Dorfbewohner übernehmen gezielt Aufgaben wie Töpfern und Weben.",
				[
					["Jede Person im Dorf fertigt alle Werkzeuge und Stoffe völlig allein an.", "Das wäre genau das Gegenteil von Arbeitsteilung."],
					["Alle Bewohner stellen die Feldarbeit ein und gehen wieder nur auf die Jagd.", "Gerade die Überschüsse aus der Landwirtschaft ermöglichen Spezialisierung."],
				],
				"Wenn Vorräte reichen, können sich einzelne Dorfbewohner auf besondere Handwerke spezialisieren.",
				"Achte auf das Wort „Teilung“: Wer erledigt welche Aufgabe?",
			),
			tap(
				"p3",
				"Welche zwei Merkmale gehören erst zur *Jungsteinzeit*?",
				[
					"geschliffene Steinbeile und Mahlsteine",
					"dauerhafte Dörfer mit festen Häusern",
					"Zelte aus Fellen für Rentierjäger",
					"Beherrschung des Feuers",
				],
				[0, 1],
				"Geschliffene Beile, Mahlsteine und feste Dörfer kennzeichnen die Jungsteinzeit; Feuer und Fellzelte gab es schon in der Altsteinzeit.",
				"Prüfe, was es in der Altsteinzeit noch nicht gab.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Forschende nennen den Übergang „Neolithische Revolution“, warnen aber zugleich vor einem Missverständnis.\nWas kann am Wort „Revolution“ in die Irre führen?",
				"Es klingt nach einem plötzlichen Umbruch, doch er dauerte Jahrtausende.",
				[
					["In der Jungsteinzeit änderte sich im Alltag der Menschen eigentlich kaum etwas.", "Der Wandel war tiefgreifend – nur eben nicht plötzlich."],
					["Der Übergang geschah nur in Ägypten und nirgendwo sonst auf der Welt.", "Ackerbau entstand unabhängig in mehreren Weltregionen."],
				],
				"„Revolution“ passt wegen der tiefen Umwälzung, doch der Übergang vollzog sich sehr langsam über Jahrtausende.",
				"Vergleiche eine plötzliche politische Revolution mit einem Wandel über tausende Jahre.",
			),
			tap(
				"b2",
				"Tippe die zwei *neuen Risiken* an, die das Bauernleben der Jungsteinzeit mit sich brachte.",
				[
					"Hungersnot bei Dürre oder Missernte",
					"schnellere Ausbreitung von Krankheiten in engen Dörfern",
					"ständiges Abbauen der Zelte nach jeder Woche",
					"völliger Verlust der Feuertechnik",
				],
				[0, 1],
				"Feste Dörfer machten abhängig von der Ernte und begünstigten Infektionskrankheiten durch engeres Zusammenleben mit Mensch und Tier.",
				"Überlege, welche Nachteile erst durch Sesshaftigkeit und Felder entstanden.",
			),
		],
		jobs: [
			"Vergleiche Alt- und Jungsteinzeit nach Nahrung, Wohnform und Werkzeugen.",
			"Erkläre, warum „Neolithische Revolution“ passt und zugleich täuschen kann.",
		],
		starts: [
			"In der Altsteinzeit lebten Menschen von …, in der Jungsteinzeit von …",
			"Bei Wohnform und Werkzeug zeigt sich der Wandel an …",
		],
		topic: "Ackerbau, Viehzucht, Sesshaftigkeit und Arbeitsteilung",
		note: "Vom Jagen zum Bauernhof: sesshaft durch Vorräte.",
	},
];
