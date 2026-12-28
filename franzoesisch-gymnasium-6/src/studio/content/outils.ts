// Stop 8: Angoulême (Laute, Lautschrift & Akzente; Lernheft & Überarbeiten).
import { revision, sons } from "../scenes/angouleme";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	talk,
} from "./make";

export const OUTILS: StudioLesson[] = [
	{
		id: "f6-1-sons",
		picture: sons,
		explore: {
			kind: "choose",
			options: [
				{
					text: "rue /y/ · roue /u/",
					say: "Bei *rue* /ʁy/ sind die Lippen rund und die Zunge vorn; bei *roue* /ʁu/ weiter hinten.",
				},
				{
					text: "bon · vin",
					say: "In *bon* /bɔ̃/ und *vin* /vɛ̃/ hörst du Nasalvokale – kein eigenes *n* am Ende!",
				},
				{
					text: "été · école · où",
					say: "*é* in *été, école* zeigt den e-Laut; *où* (wo) hat den Accent grave, *ou* (oder) keinen.",
				},
				{
					text: "tu lis",
					say: "Das Schluss-*-s* in *tu lis* schreibst du mit, hörst es aber einzeln nicht.",
				},
			],
		},
		finalLook: "1",
		hook: "Höre im Lautstudio von Angoulême genau hin: Klick alle vier Laut- und Akzentpaare durch!",
		found: "Hören, mit der Lautschrift abgleichen, laut nachsprechen und die Akzente bewusst mitschreiben.",
		pieces: [
			{
				kind: "listen",
				title: "Hören, nachsprechen, abgleichen",
				text: "Höre die Beispiele *rue, roue, bon, vin, été, école, où, ou* genau an, sprich sie laut nach und vergleiche den Klang mit Lautschrift und Schreibung.",
			},
			{
				kind: "text",
				title: "/y/ gegen /u/ und Nasalvokale",
				look: "2",
				text: "*Rue* /ʁy/ hat runde Lippen und die Zunge vorn (wie bei /i/), *roue* /ʁu/ weiter hinten. In *bon* /bɔ̃/ und *vin* /vɛ̃/ klingen Nasalvokale; das *n* wird nicht extra gesprochen.",
				chips: [
					[c("subject", "rue /ʁy/"), c("object", "roue /ʁu/")],
					[c("verb", "bon /bɔ̃/"), c("verb", "vin /vɛ̃/")],
				],
			},
			{
				kind: "text",
				title: "Akzente und stummes Schluss-s",
				look: "3",
				text: "*é* zeigt in *été* und *l’école* den e-Laut. Der Accent grave in *où* („wo“) unterscheidet die Bedeutung von *ou* („oder“). In *tu lis* siehst du das *-s*, hörst es aber im Einzelwort nicht.",
				chips: [
					[c("helper", "où", "wo (Accent grave)"), c("helper", "ou", "oder (ohne Akzent)")],
					[c("object", "été · l’école", "é"), c("plain", "tu lis", "stummes -s")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Laute und Akzente sortieren",
				"Ordne jedes Wort dem passenden Laut- oder Akzentmerkmal zu.",
				[
					["yu", "/y/ oder /u/", "subject"],
					["nasal", "Nasalvokal", "verb"],
					["accent", "Akzent (é / ù)", "helper"],
				],
				[
					["rue", "yu", "*Rue* enthält /y/."],
					["roue", "yu", "*Roue* enthält /u/."],
					["bon", "nasal", "*Bon* /bɔ̃/ hat einen Nasalvokal."],
					["vin", "nasal", "*Vin* /vɛ̃/ hat einen Nasalvokal."],
					["l’école", "accent", "*École* beginnt mit *é* (Accent aigu)."],
					["où", "accent", "*Où* (wo) trägt den Accent grave auf dem *u*."],
				],
				"Laute, Nasale und Akzente sauber getrennt!",
				{ look: "0" },
			),
			mixer(
				"Où oder ou? Akzente gezielt setzen",
				"Wähle in jedem Satz die richtige Schreibung.",
				["0", "1", "3", "4"],
				[
					[
						"",
						[
							["Où", "Genau: das Fragewort „wo“ braucht den Accent grave.", true],
							["Ou", "Ohne Akzent heißt *ou* „oder“."],
						],
						" est le vélo ?",
					],
					[
						"Il est dans la rue ",
						[
							["ou", "Richtig: „oder“ steht ohne Akzent.", true],
							["où", "*Où* mit Akzent fragt nach dem Ort („wo“)."],
						],
						" devant l’école ?",
					],
					[
						"En ",
						[
							["été", "Genau: beide *e* tragen den Accent aigu (*é*).", true],
							["ete", "Ohne Accent aigu fehlt der Hinweis auf den e-Laut."],
						],
						", tu lis dans le parc.",
					],
				],
				"Jeder Akzent sitzt an der richtigen Stelle!",
			),
			mark(
				"letters",
				"Akzente und stummes -s finden",
				"Tippe genau auf die drei besonderen Buchstaben: *ù* in *où*, *é* in *école* und das stumme *s* in *lis*.",
				[
					["o", "Das *o* trägt hier keinen Akzent."],
					["ù ", "Genau: *ù* mit Accent grave unterscheidet *où* von *ou*!", true],
					["é", "Genau: *é* zeigt den geschlossenen e-Laut!", true],
					["c", "Das *c* ist ein normaler Konsonant ohne Akzent."],
					["o", "Dieses *o* trägt keinen Akzent."],
					["l", "Das *l* ist ein normaler Konsonant."],
					["e ", "Dieses *e* am Wortende trägt keinen Akzent."],
					["l", "Das *l* wird hier ganz normal gesprochen."],
					["i", "Das *i* wird gesprochen und trägt keinen Akzent."],
					["s", "Genau: das Schluss-*-s* in *tu lis* ist stumm!", true],
				],
				"Dein Blick für Akzente und stumme Endbuchstaben ist geschärft!",
			),
		],
		tips: [
			"Vergleiche die Lautschrift: *rue* /ʁy/ und *roue* /ʁu/.",
			"Welchen Akzent trägt das Fragewort *où* auf dem *u*?",
			"Mit welchem akzentuierten Buchstaben beginnt *l’école*?",
		],
		slips: [
			"*Roue* /ʁu/ enthält den Laut /u/, nicht /y/.",
			"*Vin* /vɛ̃/ enthält einen Nasalvokal.",
		],
		extra: reqChoice(
			"p3",
			"Wie unterscheiden sich *où* und *ou*?",
			"~Où fragt nach dem Ort; ou bedeutet „oder“.",
			[
				["~Ou fragt nach dem Ort; où bedeutet „oder“.", "Es ist genau umgekehrt: Der Akzent gehört zum Ort (*où*)."],
				["~Beide Wörter haben genau dieselbe Bedeutung.", "Der Accent grave unterscheidet zwei ganz verschiedene Wörter."],
			],
			"Mit Accent grave fragt *où* nach dem Ort; ohne Akzent verbindet *ou* zwei Möglichkeiten.",
			"Denk an den Satz: *Où est le vélo ? Dans la rue ou devant l’école ?*",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welchen Akzent trägt das Fragewort *où*?",
				"~Einen Accent grave auf dem u.",
				[
					["~Einen Accent aigu auf dem u.", "Der Accent aigu steht auf *e* (*é*), nicht auf *u*."],
					["~Gar keinen Akzent.", "Ohne Akzent heißt *ou* „oder“."],
				],
				"*Où* trägt einen Accent grave (`) auf dem *u*.",
			),
			bonusTap(
				"b2",
				"Tippe genau die zwei Wörter mit einem Nasalvokal an.",
				["rue", "bon", "roue", "vin", "été"],
				[1, 3],
				"*Bon* /bɔ̃/ und *vin* /vɛ̃/ enthalten französische Nasalvokale.",
				"Suche die beiden Wörter auf *-n*, bei denen das *n* nicht einzeln gesprochen wird.",
			),
		],
		again: "Hörbeispiel (*Des sons aux accents*) lesen",
		jobs: [
			"Sprich *rue* und *roue* laut und notiere die Frage mit *où* und *l’école*.",
			"Extra: Erkläre mit einem Beispielpaar den Unterschied zwischen *ou* und *où*.",
		],
		starts: [
			"Où est le vélo ?",
			"Dans la rue ou devant",
			"~Akzente: où (Ort) und",
		],
		topic: "Laute, Lautschrift und Akzente",
		card: "Où est le vélo ? Dans la rue ou devant l’école ?",
	},

	{
		id: "f6-1-revision",
		picture: revision,
		explore: {
			kind: "beats",
			calls: [
				"Lösung aufdecken",
				"Durchgang 1: Sinn prüfen",
				"Durchgang 2: Regel prüfen",
			],
			captions: [
				"Zuerst deckt Lina die rechte Spalte ihres Lernhefts ab – erst selbst erinnern!",
				"Aufdecken & prüfen als ganze Wortgruppe: *la gare, à la gare, Je vais à la gare.*",
				"Beim Überarbeiten zuerst Sinn und Reihenfolge prüfen (*D’abord… Puis…*).",
				"Danach im zweiten Durchgang eine Sprachregel prüfen: *Elles sont arrivé → arrivées*!",
			],
		},
		finalLook: "3",
		hook: "Schau in Linas Lernheft in Angoulême! Geh alle vier Schritte vom Abdecken bis zur Korrektur durch.",
		found: "Aktiv abrufen (abdecken, prüfen, später wiederholen) und Texte in zwei getrennten Durchgängen überarbeiten.",
		pieces: [
			{
				kind: "text",
				title: "Aktiv abrufen in Wortgruppen",
				look: "1",
				text: "Decke zuerst die französische Seite ab und rufe eine kleine Wortgruppe ab: *la gare, à la gare, Je vais à la gare*. Markiere danach, was du morgen noch einmal übst.",
				chips: [
					[c("helper", "~1. Abdecken"), c("verb", "~2. Abrufen"), c("object", "~3. Prüfen & wiederholen")],
				],
			},
			{
				kind: "text",
				title: "Überarbeiten in zwei Durchgängen",
				look: "3",
				text: "Lies denselben Text zweimal mit je einem Ziel: erst Sinn und Reihenfolge, danach gezielt eine Sprachregel, etwa die Angleichung (*l’accord*): *Elles sont arrivées*, *ils sont arrivés*.",
				chips: [
					[c("subject", "~Durchgang 1", "Sinn & Reihenfolge"), c("verb", "~Durchgang 2", "eine Regel (l’accord)")],
				],
			},
			{
				kind: "text",
				title: "Gezielt nachschlagen",
				look: "2",
				text: "Bist du bei einer Verbform oder Schreibweise unsicher, schlage gezielt im Vokabelanhang oder in der Verbübersicht deines Lehrwerks nach und vergleiche mit deinem Heft.",
				chips: [
					[c("place", "~Verbübersicht"), c("place", "~Vokabelanhang"), c("object", "~eigenes Lernheft")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Reihenfolge beim Lernen",
				"Bring Linas Abruf-Routine in die richtige Reihenfolge.",
				[
					["s1", "1 · Vor\u00adbereiten", "helper"],
					["s2", "2 · Erinnern", "subject"],
					["s3", "3 · Kontrollieren", "verb"],
					["s4", "4 · Planen", "time"],
				],
				[
					["~Französische Seite abdecken", "s1", "Erst abdecken, damit dein Kopf wirklich abrufen muss."],
					["~Wortgruppe aus dem Kopf nennen", "s2", "Jetzt aktiv erinnern: *la gare, à la gare*."],
					["~Aufdecken und genau vergleichen", "s3", "Prüfe Rechtschreibung, Akzente und Endungen."],
					["~Schwieriges für morgen markieren", "s4", "Was hakte, kommt auf die Liste für morgen."],
				],
				"Genau so bleibt Wissen langfristig hängen!",
				{ look: "1" },
			),
			mark(
				"text",
				"Korrektur-Durchgang: zwei Fehler finden",
				"Lies den Entwurf im zweiten Durchgang gezielt auf Verbformen und tippe die zwei Fehler an.",
				[
					["Elles", "Weiblicher Plural."],
					["sont", "Hilfsverb *être* stimmt."],
					["arrivé", "Gefunden! Bei *elles sont* fehlt *-es* (*arrivées*).", true],
					["à Lyon.", "Ort stimmt."],
					["Ensuite,", "Verbinder stimmt."],
					["elles", "Plural (*elles*)."],
					["a", "Gefunden! Bei *elles* heißt *avoir* → *ont*!", true],
					["lu", "Partizip von *lire* stimmt."],
					["une BD.", "Objekt stimmt."],
				],
				"Beide Grammatikfehler im gezielten Durchgang aufgespürt!",
			),
			talk(
				"Lernstrategie erklären",
				"Noé liest Vokabeln bisher nur stumm durch. Gib ihm Tipps aus Linas Heft!",
				"noe",
				"lina",
				[
					[
						"~Ich lese die Vokabelliste dreimal durch, vergesse aber am nächsten Tag die Hälfte. Was hilft?",
						[
							["~Deck die französische Seite ab, ruf ganze Wortgruppen ab und prüf sie danach.", "Genau: aktives Abrufen schlägt bloßes Durchlesen!", true],
							["~Lies nur noch Einzelwörter ohne Artikel und ohne Abdecken.", "Abdecken und Wortgruppen festigen Artikel und Gebrauch viel besser."],
							["~Lass schwierige Wörter einfach weg.", "Gerade schwierige Stellen markierst du für morgen."],
						],
					],
					[
						"~Und wo schlage ich nach, wenn ich mir bei einer Verbform unsicher bin?",
						[
							["~In der Verbübersicht des Lehrwerks und vergleiche sie mit deinem Heft.", "Genau: gezielt nachschlagen statt raten!", true],
							["~Nirgends, ich rate einfach irgendeine Endung.", "Gezieltes Nachschlagen verhindert eingeübte Fehler."],
							["~Auf einem zufälligen Veranstaltungsplakat.", "Verbformen stehen in der Verbübersicht des Lehrwerks."],
						],
					],
				],
				"~Guter Plan! Morgen prüfe ich als Erstes die Angleichung!",
				"Bereit für die letzte Etappe – dein Lernwerkzeug sitzt!",
				{ look: "3" },
			),
		],
		tips: [
			"Schau im Material auf die letzte Zeile: Was bedeutet *l’accord*?",
			"Welches Hilfsverb steht vor *arrivés* bei *ils* – männlicher Plural braucht …?",
			"Welche zwei Buchstaben hängen bei *elles sont* an *arrivé*?",
		],
		slips: [
			"Im Heft steht am Ende *À vérifier demain : l’accord*, nicht eine Abfahrtszeit.",
			"*La Bretagne* ist korrekt geschrieben – ihr Kontrollpunkt ist *l’accord*.",
		],
		extra: reqChoice(
			"p3",
			"Was tust du zuerst bei einer aktiven Abrufübung?",
			"~Die Lösung abdecken.",
			[
				["~Die Lösung sofort laut mitlesen.", "Wenn die Lösung offen liegt, prüfst du dein Gedächtnis nicht."],
				["~Alle Artikel aus dem Heft streichen.", "Artikel und Wortgruppen lernst du gerade zusammen mit."],
			],
			"Beim aktiven Abruf deckst du zuerst die französische Seite ab und erinnerst dich selbst.",
			"Schau auf Schritt 1 in Linas offenem Lernheft.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Warum prüfst du einen eigenen Text besser in zwei getrennten Durchgängen?",
				"~Erst Sinn und Reihenfolge, dann gezielt eine Regel.",
				[
					["~Im ersten Durchgang nur Punkte und Kommas zählen.", "Sinn und Reihenfolge sind beim ersten Lesen wichtiger."],
					["~Damit du das Nachschlagen im Lehrwerk vermeiden kannst.", "Nachschlagen bleibt bei unsicheren Formen weiter sinnvoll."],
				],
				"Ein Ziel pro Durchgang entlastet den Kopf und deckt mehr Fehler sicher auf.",
			),
			bonusChoice(
				"b2",
				"Welche Korrektur verbessert beide Fehler in *« Elles sont arrivé à Lyon. Ensuite, elles a lu une BD. »*?",
				"Elles sont arrivées à Lyon. Ensuite, elles ont lu une BD.",
				[
					["Elles sont arrivé à Lyon. Ensuite, elles ont lu une BD.", "Hier fehlt noch das *-es* bei *arrivées*."],
					["Elles sont arrivées à Lyon. Ensuite, elles a lu une BD.", "Bei *elles* lautet *avoir* im Plural *ont*, nicht *a*."],
				],
				"*Elles sont arrivées* (Angleichung bei *être*) und *elles ont lu* (Pluralform von *avoir*).",
			),
		],
		again: "Lernheft (*Mon carnet et ma relecture*) lesen",
		jobs: [
			"Lege zwei Karten für Reise-Wendungen an und plane deinen nächsten Abruf.",
			"Extra: Überarbeite den kurzen Entwurf (*Elles sont arrivé…*) und nenne deinen eigenen Kontrollpunkt.",
		],
		starts: [
			"~Karte 1: die Abfahrt →",
			"~Morgen decke ich die",
			"~Korrigiert: Elles sont arrivées à Lyon. Ensuite,",
		],
		topic: "Aktiv abrufen, überarbeiten, nachschlagen",
		card: "Elles sont arrivées à Lyon.",
	},
];
