// Stop 8 — Annecy: festivals (fetes), comptine poem, vocabulary notebook,
// accents & word order, mini-project poster, and a 3-panel comic (BD — NEW G6 2FS).
import {
	accentsBoard,
	comicStrip,
	comptineStage,
	fetesScene,
	projectPoster,
	vocabCard,
} from "../scenes/annecy";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	shunt,
	talk,
} from "./make";

/* ---------- 8.1 f6-2-fetes ---------- */
const fetes: StudioLesson = {
	id: "f6-2-fetes",
	topic: "Feste und Bräuche vergleichen",
	picture: fetesScene,
	explore: {
		kind: "choose",
		options: [
			{
				text: "Anniversaire",
				say: "*Joyeux anniversaire !* – bei Lina mit *un gâteau*, *des bougies* und *des cadeaux*.",
				at: [200, 230, 108],
			},
			{
				text: "Noël",
				say: "*Joyeux Noël !* – in Linas Familie isst man gemeinsam; andere Familien haben andere Bräuche.",
				at: [600, 224, 108],
			},
			{
				text: "~Alle gleich?",
				say: "Nein! Manche Familien feiern Weihnachten, andere andere Feste – vergleiche konkrete Beispiele ohne Vorurteil!",
			},
		],
	},
	finalLook: "1",
	hook: "In Annecy leuchten zwei Fenster: Geburtstag und Winterabend. Tippe sie an!",
	found: "*Joyeux anniversaire !* und *Joyeux Noël !* – und jede Familie hat eigene Bräuche.",
	pieces: [
		{
			kind: "text",
			title: "Wünsche zu Festen",
			text: "Zum Geburtstag sagst du *Joyeux anniversaire !* (mit *un gâteau, des bougies, des cadeaux*), zu Weihnachten *Joyeux Noël !*.",
			look: "1",
			chips: [
				[c("verb", "Joyeux anniversaire !", "Geburtstag")],
				[c("time", "Joyeux Noël !", "Weihnachten")],
			],
		},
		{
			kind: "text",
			title: "Ohne Vorurteil vergleichen",
			text: "Nicht alle Familien feiern gleich, manche feiern gar kein Weihnachten. Vergleiche konkrete Beispiele statt Regeln über „alle“ zu bilden.",
			look: "3",
			chips: [[c("subject", "Dans la famille de Lina…"), c("helper", "Dans ma famille…")]],
		},
		{
			kind: "text",
			title: "Höflich fragen und zuhören",
			text: "Frage interessiert: *Tu aimes les fêtes ?* Auch *baguette* und *bol* sind Alltagsbeispiele, keine Vorschrift für jedes Frühstück.",
			look: "2",
			chips: [[c("helper", "Tu aimes les fêtes ?"), c("object", "Merci · s’il vous plaît")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Wunsch passt?",
			"Ordne Wörter und Wünsche dem passenden Anlass zu.",
			[
				["ann", "Anniversaire", "verb"],
				["noel", "Noël", "subject"],
				["res", "Respektvoll vergleichen", "object"],
			],
			[
				["Joyeux anniversaire !", "ann", "Das wünschst du zum Geburtstag."],
				["un gâteau et des cadeaux", "ann", "Kuchen und Geschenke auf Linas Geburtstag."],
				["Joyeux Noël !", "noel", "Das wünschst du zu Weihnachten."],
				["on mange ensemble à Noël", "noel", "So feiert Linas Familie im Beispiel."],
				["~Jede Familie hat eigene Bräuche.", "res", "Konkrete Beispiele statt Vorurteile."],
				["Tu aimes les fêtes ?", "res", "Interessiert fragen statt voraussetzen."],
			],
			"Festwünsche und respektvoller Blick passen zusammen!",
		),
		mixer(
			"Fair über Bräuche sprechen",
			"Wähle jeweils die passende Formulierung.",
			null,
			[
				["~Zum Geburtstag wünschst du:", [
					["Joyeux anniversaire !", "Genau: Alles Gute zum Geburtstag!", true],
					["Joyeux Noël !", "Das passt zu Weihnachten, nicht zum Geburtstag."],
					["Bonne nuit !", "Das sagt man vor dem Schlafengehen."],
				]],
				["~Zu Weihnachten wünschst du:", [
					["Joyeux Noël !", "Genau: Frohe Weihnachten (mit *ë*)!", true],
					["Joyeux anniversaire !", "Das wünschst du zum Geburtstag."],
					["À la gare !", "Das ist kein Festwunsch."],
				]],
				["~Über Bräuche in Frankreich sagst du am fairsten:", [
					["~Dans la famille de Lina, on mange ensemble.", "Genau: du bleibst beim konkreten Beispiel!", true],
					["~Alle Familien in Frankreich feiern genau gleich.", "Familien feiern sehr unterschiedlich."],
				]],
			],
			"Höflich, korrekt und ohne Klischees!",
		),
		talk(
			"Über Feste plaudern",
			"Sprich mit Léa respektvoll über Geburtstag und andere Feiern.",
			"lea",
			"sam",
			[
				["C’est mon anniversaire aujourd’hui !", [
					["Joyeux anniversaire, Léa !", "Perfekter Glückwunsch!", true],
					["Joyeux Noël, Léa !", "Zum Geburtstag sagst du *Joyeux anniversaire !*"],
				]],
				["Dans ma famille, on fête aussi d’autres fêtes. Et toi ?", [
					["Super ! Chaque famille a ses habitudes.", "Wertschätzend und offen geantwortet!", true],
					["Non, tout le monde fête seulement Noël.", "Jede Familie hat eigene Traditionen."],
				]],
			],
			"Merci, Sam ! C’est gentil !",
			"Du gratulierst sicher und gehst respektvoll mit Vielfalt um!",
		),
	],
	tips: [
		"Welcher Wunsch enthält das französische Wort für Geburtstag (*anniversaire*)?",
		"Schreibe *Noël* mit dem besonderen *ë* (zwei Punkte).",
		"Wie heißt die Mehrzahl von *un cadeau* (Achtung: *-x* am Ende!)?",
	],
	slips: [
		"*Joyeux Noël !* wünschst du zu Weihnachten, nicht zum Geburtstag.",
		"*Bonne nuit !* heißt „Gute Nacht“.",
	],
	extra: reqChoice(
		"p3",
		"Wie vergleichst du Bräuche ohne Vorurteil?",
		"~Konkrete Beispiele vergleichen",
		[
			["~Regeln für alle Familien bilden", "Verallgemeinerungen über „alle“ übersehen Unterschiede."],
			["~Nur einen einzigen Brauch zulassen", "Verschiedene Familien pflegen verschiedene Bräuche."],
		],
		"Du vergleichst konkrete Beispiele und achtest auf individuelle Unterschiede.",
		"Sprichst du über „alle“ oder über ein konkretes Beispiel wie Linas Familie?",
	),
	bonus: [
		bonusType(
			"b1",
			"Wie wünschst du auf Französisch „Frohe Weihnachten!“?",
			["Joyeux Noël !", "Joyeux Noël!", "Joyeux Noël"],
			"„Frohe Weihnachten!“ heißt *Joyeux Noël !* (mit *ë*).",
			"Zwei Wörter: *Joyeux* + Weihnachten mit zwei Punkten über dem *e*.",
		),
		bonusChoice(
			"b2",
			"Welche Aussage über Feste und Familien stimmt?",
			"~Jede Familie feiert unterschiedlich.",
			[
				["~Alle Familien essen immer genau gleich.", "Essgewohnheiten unterscheiden sich von Familie zu Familie."],
				["~In Frankreich gibt es nur ein einziges Fest.", "Menschen feiern viele verschiedene Feste."],
			],
			"*Chaque famille a ses habitudes* – Familien feiern unterschiedlich oder auch ganz andere Feste.",
		),
	],
	again: "Festtext und Vergleichsbeispiel noch einmal lesen",
	jobs: [
		"Schreibe zwei französische Festwünsche und vergleiche auf Deutsch einen Brauch mit Linas Beispiel.",
		"Erfinde ein respektvolles Gespräch über eine andere Feier und erkläre, warum du nicht von „allen Familien“ sprichst.",
	],
	starts: ["Joyeux anniversaire !", "Dans la famille de Lina…", "Dans ma famille…"],
	card: "Joyeux anniversaire ! · Joyeux Noël !",
};

/* ---------- 8.2 f6-2-comptine ---------- */
const comptine: StudioLesson = {
	id: "f6-2-comptine",
	topic: "Ein kleiner Reim (comptine)",
	picture: comptineStage,
	explore: {
		kind: "beats",
		calls: [
			"Zeile 1",
			"Zeile 2",
			"Zeile 3",
			"Zeile 4",
			"Zeile 5",
			"Zeile 6",
		],
		captions: [
			"Eine *comptine* verbindet Rhythmus, Bedeutung und Gesten. Los geht’s!",
			"1: *Bonjour, le chat.* – Katze begrüßen und winken!",
			"2: *Le chat est là.* – auf die Katze zeigen (*là* = da)!",
			"3: *Bonjour, les amis.* – alle Freunde begrüßen!",
			"4: *On joue ici.* – *ici* = hier: gemeinsam spielen!",
			"5: *Au revoir, le chat.* – Abschied von der Katze!",
			"6: *À bientôt, les amis.* – Bis bald, Freunde!",
		],
	},
	finalLook: "4",
	hook: "Vorhang auf in Annecy! Spiel die sechs Zeilen unserer *comptine* nacheinander ab.",
	found: "Eine *comptine* ist ein kurzer rhythmischer Kinderreim; Bilder und Gesten stützen Sinn und Erinnerung.",
	pieces: [
		{
			kind: "text",
			title: "Was ist eine comptine?",
			text: "Eine *comptine* ist ein kurzer, rhythmischer Kinderreim mit bekannten Wörtern und Wiederholungen: *chat / là*, *amis / ici*.",
			look: "2",
			chips: [
				[c("object", "le chat"), c("place", "est **là**", "da")],
				[c("subject", "les amis"), c("place", "**ici**", "hier")],
			],
		},
		{
			kind: "text",
			title: "Zuerst Sinn, dann Rhythmus",
			text: "Lies zuerst auf Bedeutung (Wer ist wo?), sprich danach langsam im Takt. Zeichnungen und Gesten machen die Bedeutung sichtbar.",
			look: "4",
			chips: [[c("helper", "~1. Bedeutung"), c("verb", "~2. Rhythmus"), c("object", "~3. Geste")]],
		},
		{
			kind: "text",
			title: "Selber weiterdichten",
			text: "Tausche ein bekanntes Wort aus – zum Beispiel *chien* statt *chat*. Für Rückmeldung zu Aussprache und Vortrag hörst du einander im Unterricht zu.",
			look: "6",
			chips: [[c("object", "chat → chien"), c("time", "À bientôt !")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Die Strophen ordnen",
			"Bringe die vier Zeilen des Reims in ihre richtige Abfolge.",
			[
				["1", "1. Gruß", "subject"],
				["2", "2. Wo?", "place"],
				["3", "3. Spiel", "verb"],
				["4", "4. Abschied", "time"],
			],
			[
				["Bonjour, le chat.", "1", "Der Reim beginnt mit der Begrüßung der Katze."],
				["Le chat est là.", "2", "Dann wird gezeigt, wo die Katze ist."],
				["On joue ici.", "3", "In der Mitte spielen die Freunde hier."],
				["À bientôt, les amis.", "4", "Am Ende verabschieden sich die Freunde."],
			],
			"Rhythmus und Ablauf der *comptine* stimmen!",
			{ look: "4" },
		),
		place(
			"rows",
			"Welche Geste passt zu welcher Zeile?",
			"Verbinde jede Zeile mit der passenden Bewegung.",
			[
				["g1", "Winken zum Start", "subject"],
				["g2", "Auf die Katze zeigen", "place"],
				["g3", "Hier auf den Boden zeigen", "verb"],
				["g4", "Tschüss winken", "time"],
			],
			[
				["Bonjour, les amis.", "g1", "*Bonjour* passt zum Begrüßungs-Winken."],
				["Le chat est là.", "g2", "*là* (da) zeigt auf die Katze."],
				["On joue ici.", "g3", "*ici* bedeutet „hier“."],
				["Au revoir, le chat.", "g4", "*Au revoir* ist der Abschied."],
			],
			"Text und Gesten greifen perfekt ineinander!",
		),
		mixer(
			"Wörter im Reim verstehen",
			"Wähle die passende Bedeutung oder Reimzeile.",
			null,
			[
				["~Was bedeutet *ici*?", [
					["~hier", "Genau: *On joue ici* = Wir spielen hier!", true],
					["~morgen", "Morgen heißt *demain*."],
					["~dort drüben", "„Da / dort“ heißt *là*."],
				]],
				["~Was ist eine *comptine*?", [
					["~ein kurzer rhythmischer Kinderreim", "Genau: ein kurzer, rhythmischer Kinderreim!", true],
					["~eine lange Zugfahrt", "Eine Zugfahrt heißt *un voyage en train*."],
				]],
				["~Reimpartner zu *les amis* ist…", [
					["ici", "*amis* und *ici* reimen sich auf *-i*!", true],
					["chat", "*chat* reimt sich auf *là*, nicht auf *amis*."],
				]],
			],
			"Du hast Reim, Bedeutung und Gesten voll im Griff!",
		),
	],
	tips: [
		"Wer wird im Gedicht begrüßt (*le …* und *les …*)?",
		"Welches kurze Wort mit Accent grave reimt sich auf *chat* (*da*)?",
		"Welches kurze Wort reimt sich auf *amis* (*hier*)?",
	],
	slips: [
		"Zug und Flugzeug kommen in diesem Kinderreim nicht vor.",
		"Lehrer und Hotel kommen in diesem Gedicht nicht vor.",
	],
	extra: reqChoice(
		"p3",
		"Was ist eine *comptine*?",
		"~Ein rhythmischer Kinderreim",
		[
			["~Ein Abfahrtsplan am großen Bahnhof", "Ein Fahrplan nennt Abfahrtszeiten, keinen Reim."],
			["~Ein langes Sachbuch", "Eine *comptine* ist kurz und rhythmisch."],
		],
		"Eine *comptine* ist ein kurzer, rhythmischer Kinderreim.",
		"Denke an das kleine Gedicht über Katze und Freunde.",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Wie helfen passende Bilder und Gesten bei einem Gedichtvortrag?",
			"~Sie zeigen Sinn und helfen beim Merken.",
			[
				["~Sie ersetzen das Vorlesen komplett.", "Gesten begleiten die Stimme, sie ersetzen sie nicht."],
				["~Sie machen den Text schwieriger.", "Bewegung und Bild erleichtern das Erinnern."],
			],
			"Bilder und Gesten machen die Bedeutung sichtbar und stützen das Gedächtnis.",
		),
		bonusType(
			"b2",
			"Verändere die Zeile *Le chat est là.* und setze *Hund* (*chien*) ein.",
			["Le chien est là.", "Le chien est là"],
			"Ersetzt du *chat* durch *chien*, lautet die neue Zeile: *Le chien est là.*",
			"Tausche nur das Tierwort und behalte *Le … est là.*",
		),
	],
	again: "Das ganze Gedicht und Vortragstipps noch einmal lesen",
	jobs: [
		"Übe vier Zeilen laut, zeichne Katze und Freunde auf Papier und notiere zwei Gesten auf Deutsch.",
		"Schreibe einen eigenen Vierzeiler mit *chien*, *amis* und *ici* und notiere eine Partner-Rückmeldung.",
	],
	starts: ["Bonjour, le chien.", "Le chien est là.", "On joue ici."],
	card: "Le chat est là · on joue ici !",
};

/* ---------- 8.3 f6-2-lexique ---------- */
const lexique: StudioLesson = {
	id: "f6-2-lexique",
	topic: "Clever Vokabeln lernen",
	picture: vocabCard,
	explore: {
		kind: "choose",
		options: [
			{
				text: "~1. Artikel + Plural",
				say: "Schreibe Nomen nie allein: *un livre · des livres* – Artikel und Plural gehören immer zusammen!",
			},
			{
				text: "~2. Beispielsatz",
				say: "*Je lis un livre.* – im Satz merkst du dir das Wort viel leichter!",
			},
			{
				text: "~3. Nachschlagen",
				say: "Bei einer unsicheren Verbform (*nous écrivons*) schlägst du in der Verbübersicht oder im Lehrwerk nach.",
			},
		],
	},
	finalLook: "1",
	hook: "Auf dem Tisch liegt deine Lernkarte. Drehe sie um und prüfe, was draufgehört!",
	found: "Nomen immer mit Artikel, Plural und Beispielsatz lernen; aktiv abrufen: abdecken → erinnern → prüfen → wiederholen.",
	pieces: [
		{
			kind: "text",
			title: "Der vollständige Nomen-Eintrag",
			text: "Statt nur *livre* schreibst du: Artikel, Plural und möglichst einen Beispielsatz: *un livre – des livres – Je lis un livre.*",
			look: "1",
			chips: [
				[c("helper", "un"), c("object", "livre"), c("time", "des livres")],
				[c("verb", "Je lis un livre.")],
			],
		},
		{
			kind: "text",
			title: "Aktiv abrufen statt nur anstarren",
			text: "Decke die französische Seite ab, rufe das Wort aus dem Gedächtnis ab, prüfe danach und wiederhole es später noch einmal.",
			look: "2",
			chips: [[c("helper", "~abdecken → erinnern → prüfen → wiederholen")]],
		},
		{
			kind: "text",
			title: "Sicher nachschlagen",
			text: "Bei einer unsicheren Verbform (*wir schreiben → nous écrivons*) schlägst du in der Verbübersicht oder im Lehrwerk nach. Sammle auch eigene Interessenwörter!",
			look: "3",
			chips: [[c("verb", "écrire → nous écrivons"), c("plain", "~Verbübersicht")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Vier Schritte beim aktiven Abruf",
			"Ordne die Schritte deiner Lernmethode von 1 bis 4.",
			[
				["1", "1.", "helper"],
				["2", "2.", "subject"],
				["3", "3.", "verb"],
				["4", "4.", "time"],
			],
			[
				["~Französische Seite abdecken", "1", "Erst abdecken, damit dein Kopf wirklich sucht."],
				["~Aus dem Gedächtnis erinnern", "2", "Selbst abrufen macht das Wissen haltbar."],
				["~Aufdecken und genau prüfen", "3", "Prüfe Artikel, Plural und Akzente."],
				["~Später erneut wiederholen", "4", "Verteiltes Wiederholen verankert das Wort."],
			],
			"Genau so funktioniert wirksamer aktiver Abruf!",
		),
		mark(
			"notes",
			"Welche drei Heft-Einträge sind vollständig?",
			"Tippe die drei Einträge an, die Artikel und Plural (oder Musterform) zeigen.",
			[
				["un livre · des livres · Je lis un livre.", "Vollständig mit Artikel, Plural und Beispiel!", true],
				["pomme", "Hier fehlen Artikel und Plural."],
				["une pomme · des pommes", "Klasse: Artikel und Plural sind dabei!", true],
				["schreiben", "Das französische Verb und die Musterform fehlen."],
				["écrire : nous écrivons", "Stark: Verb mit wichtiger Pluralform!", true],
				["chat", "Ohne Artikel weißt du das Geschlecht später nicht."],
			],
			"Dein Vokabelheft ist übersichtlich und verlässlich!",
		),
		mixer(
			"Lerntipps anwenden",
			"Wähle die jeweils hilfreichste Strategie.",
			null,
			[
				["~Zu einem neuen Nomen schreibst du ins Heft:", [
					["~Artikel, Plural und Beispielsatz", "So merkst du Geschlecht, Mehrzahl und Gebrauch!", true],
					["~nur das französische Wort allein", "Ohne Artikel vergisst man leicht *le/la*."],
				]],
				["~Du bist bei „wir schreiben“ unsicher. Wo schaust du nach?", [
					["~In der Verbübersicht oder im Lehrwerk", "Genau: sicher nachschlagen statt raten!", true],
					["~Nirgends – einfach irgendetwas raten", "Nachschlagen verhindert falsches Einprägen."],
				]],
				["~Wörter wie *le tennis* und *le vélo* sind hilfreich, weil…", [
					["~sie zu deinen eigenen Interessen passen.", "Persönliche Wörter prägen sich besonders gut ein!", true],
					["~man sie nie mit Artikel lernt.", "Auch Interessenwörter lernst du mit Artikel."],
				]],
			],
			"Deine Lernstrategie für das ganze Schuljahr steht!",
		),
	],
	tips: [
		"Was brauchst du bei jedem französischen Nomen, um Geschlecht und Mehrzahl zu kennen?",
		"Wie lautet der Plural von *un livre* (*des …*)?",
		"Denke an den *-v-*-Stamm von *écrire* bei *nous*!",
	],
	slips: [
		"Nur die deutsche Übersetzung lässt Artikel und Plural weg.",
		"Eine Farbe allein zeigt weder Artikel noch Mehrzahl.",
	],
	extra: reqChoice(
		"p3",
		"Wo schlägst du eine unsichere Verbform am sichersten nach?",
		"~Verbübersicht oder Lehrwerk",
		[
			["~Auf dem Pausenplan", "Dort stehen keine französischen Verbformen."],
			["~Nirgends, einfach spontan aus dem Gefühl raten", "Falsche Formen setzen sich beim Raten fest."],
		],
		"Unsichere Verbformen prüfst du in einer Verbübersicht oder im Lehrwerk.",
		"Welches Hilfsmittel gehört genau zu Verben und Vokabeln?",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Welche Reihenfolge beschreibt aktiven Abruf richtig?",
			"~Abdecken → erinnern → prüfen",
			[
				["~Nur still anstarren ohne Test", "Bloßes Lesen fühlt sich leicht an, bleibt aber kurz."],
				["~Ohne Kontrolle sofort schließen", "Ohne Prüfen merkst du mögliche Fehler nicht."],
			],
			"Beim aktiven Abruf deckst du ab, erinnerst dich selbst, prüfst und wiederholst später.",
		),
		bonusType(
			"b2",
			"Ergänze den Heft-Eintrag: *une pomme → des ___*",
			["pommes"],
			"Im Plural bekommt *pomme* ein stummes *-s*: *des pommes*.",
			"Welcher Buchstabe macht regelmäßige Nomen zur Mehrzahl?",
		),
	],
	again: "Heftbeispiel und Lernmethoden noch einmal lesen",
	jobs: [
		"Erstelle drei Einträge: ein Nomen mit Artikel und Plural, ein Verb mit *nous*-Form und eine Wendung.",
		"Plane 5\u00a0Minuten Abrufübung (abdecken, erinnern, prüfen, wiederholen) mit einem französischen Beispielsatz.",
	],
	starts: ["un livre – des livres – …", "écrire : nous…", "1. Abdecken…"],
	card: "Je cache, je cherche, je vérifie !",
};

/* ---------- 8.4 f6-2-accents ---------- */
const accents: StudioLesson = {
	id: "f6-2-accents",
	topic: "Akzente und Satzstellung",
	picture: accentsBoard,
	explore: {
		kind: "choose",
		options: [
			{
				text: "a ≠ à",
				say: "*Il a un livre* (hat, von *avoir*) ≠ *Il habite à Lyon* (in, Präposition).",
			},
			{
				text: "ou ≠ où",
				say: "*thé ou eau ?* (oder) ≠ *Où habites-tu ?* (wo).",
			},
			{
				text: "Demain, je…",
				say: "*Demain, je lis un livre.* – anders als im Deutschen bleibt das Subjekt vor dem Verb!",
			},
		],
	},
	finalLook: "3",
	hook: "Sechs Sonderzeichen leuchten auf der Tafel. Prüfe, wann ein kleiner Strich alles ändert!",
	found: "*a/à* und *ou/où* unterscheiden Bedeutungen – und nach *Demain,* bleibt das Subjekt vor dem Verb.",
	pieces: [
		{
			kind: "text",
			title: "Akzente und ç gehören zum Wort",
			text: "*école* (é), *père* (è), *fête* (ê), *Noël* (ë), *français* (ç). Unter dem Schreibfeld findest du direkt Tasten für diese Sonderzeichen.",
			look: "0",
			chips: [
				[c("subject", "**é**cole"), c("verb", "p**è**re"), c("time", "f**ê**te"), c("object", "fran**ç**ais")],
			],
		},
		{
			kind: "text",
			title: "a vs. à und ou vs. où",
			text: "*a* = hat (*Il a un livre*), *à* = in/nach/um (*Il habite à Lyon*). *ou* = oder (*du pain ou une pomme*), *où* = wo (*Tu habites où ?*).",
			look: "1",
			chips: [
				[c("verb", "Il **a**", "hat"), c("place", "**à** Lyon", "in")],
				[c("helper", "**ou**", "oder"), c("place", "**où** ?", "wo")],
			],
		},
		{
			kind: "text",
			title: "Nach demain: Subjekt vor Verb!",
			text: "Im Deutschen sagst du „Morgen lese ich“, im Französischen bleibt *je* vor *lis*: *Demain, je lis un livre.* (Nie *Demain lis je*!)",
			look: "3",
			chips: [
				[c("time", "Demain,"), c("subject", "je"), c("verb", "lis"), c("object", "un livre.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Mit oder ohne Accent grave?",
			"Sortiere jeden Satz zu *a*, *à*, *ou* oder *où*.",
			[
				["a", "a (hat)", "verb"],
				["ag", "à (in / um)", "place"],
				["ou", "ou (oder)", "helper"],
				["oug", "où (wo)", "subject"],
			],
			[
				["Il ___ un livre.", "a", "Hier steht das Verb *avoir* (er hat)."],
				["Il habite ___ Lyon.", "ag", "Vor einer Stadt steht die Präposition *à*."],
				["Le cours est ___ 8 h.", "ag", "Vor einer Uhrzeit steht *à*."],
				["du pain ___ une pomme ?", "ou", "„Oder“ hat keinen Akzent: *ou*."],
				["Tu habites ___ ?", "oug", "Das Fragewort „wo“ trägt den Accent: *où*."],
			],
			"Alle vier kleinen Wörter sitzen ohne Verwechslung!",
		),
		shunt(
			"Satz-Zug: Demain richtig stellen",
			"Fahre zwei gültige Sätze ab – mit *Demain,* vorn oder hinten, während *je lis un livre* zusammenbleibt!",
			[
				["t", "time", "demain", "Demain,"],
				["s", "subject", "je", "Je"],
				["v", "verb", "lis"],
				["o", "object", "un livre"],
			],
			["s", "v", "o"],
			["s", "v", "o", "t"],
			2,
			"Perfekt: Auch nach *Demain,* bleibt *je* direkt vor *lis*!",
		),
		mark(
			"text",
			"Finde die vier Wörter mit Sonderzeichen!",
			"Tippe alle vier Wörter an, die einen Akzent oder ein *ç* tragen.",
			[
				["À l’école,", "Richtig: *À* und *école* tragen Akzente!", true],
				["mon", "Kein Sonderzeichen."],
				["père", "Richtig: Accent grave auf dem *è*!", true],
				["parle", "Kein Sonderzeichen."],
				["français", "Richtig: die Cédille in *ç*!", true],
				["et", "Kein Sonderzeichen."],
				["prépare", "Richtig: *é* und *è* – zwei Akzente!", true],
				["un livre.", "Kein Sonderzeichen."],
			],
			"Dein Blick für Akzente und *ç* ist geschärft!",
		),
	],
	tips: [
		"Nach *Demain,* tauschen Subjekt und Verb im Französischen NICHT den Platz.",
		"„Er hat“ kommt von *avoir* – mit oder ohne Akzent?",
		"Vor der Stadt *Lyon* steht die Präposition – mit Accent grave!",
	],
	slips: [
		"*Demain lis je* überträgt deutsche Wortstellung – im Französischen bleibt *je* vor *lis*.",
		"Hier fehlt das Verb *lis* und die Reihenfolge stimmt nicht.",
	],
	extra: reqChoice(
		"p3",
		"Was unterscheidet *ou* und *où*?",
		"~ou = oder, où = wo",
		[
			["~ou = wo, où = oder", "Genau andersherum: der Accent steht beim Fragewort „wo“."],
			["~ou = und, où = heute", "„Und“ heißt *et*, „heute“ heißt *aujourd’hui*."],
		],
		"*ou* ohne Akzent heißt „oder“; *où* mit Accent grave heißt „wo“.",
		"Welches der beiden Wörter fragt nach einem Ort?",
	),
	bonus: [
		bonusTap(
			"b1",
			"Tippe die zwei Sätze an, in denen *a/à* oder *ou/où* FALSCH geschrieben ist.",
			[
				"Il habite a Lyon.",
				"Il a un livre.",
				"Ou habites-tu ?",
				"Tu veux du pain ou une pomme ?",
			],
			[0, 2],
			"Vor einer Stadt steht die Präposition *à* (*à Lyon*) und das Fragewort „wo“ trägt den Accent grave (*Où habites-tu ?*).",
			"Prüfe genau, wo „in“ (*à*) und wo das Fragewort „wo“ (*où*) gemeint ist.",
		),
		bonusType(
			"b2",
			"Schreibe richtig auf Französisch: *Morgen spiele ich Tennis.* (mit *Demain,* am Anfang)",
			[
				"Demain, je joue au tennis.",
				"Demain, je joue au tennis",
				"Demain je joue au tennis.",
				"Demain je joue au tennis",
			],
			"Nach *Demain,* bleibt *je* vor *joue*: *Demain, je joue au tennis.*",
			"Schema: *Demain,* + *je* + *joue* + *au tennis.*",
		),
	],
	again: "Akzent-Beispiele und Wortstellung noch einmal lesen",
	jobs: [
		"Tippe *école, père, Noël, français* mit den richtigen Zeichen und schreibe je einen Satz mit *a* und *à*.",
		"Erkläre auf Deutsch die Satzstellung nach *demain* und schreibe einen neuen französischen Satz damit.",
	],
	starts: ["école, père, Noël, français", "Il a… / Il habite à…", "Demain, je…"],
	card: "Il a un livre à Lyon · Demain, je lis !",
};

/* ---------- 8.5 f6-2-projet ---------- */
const projet: StudioLesson = {
	id: "f6-2-projet",
	topic: "Unser kleines Kulturprojekt",
	picture: projectPoster,
	explore: {
		kind: "choose",
		options: [
			{
				text: "1. Quelle & Datum",
				say: "Prüfe bei aktuellen Ereignissen mit einem Erwachsenen Herausgeber, Titel, Datum und Ort!",
			},
			{
				text: "2. Kurze Sätze",
				say: "Schreibe kurze Sätze mit bekannten Wörtern (*Paris est sur la Seine.*) und beschrifte dein Bild klar.",
			},
			{
				text: "3. Rückblick",
				say: "Am Ende notierst du auf Deutsch einen gelungenen Schritt und einen konkreten nächsten Übungsschritt.",
			},
		],
	},
	finalLook: "2",
	hook: "Dein eigenes Lernplakat entsteht! Prüfe die drei Bausteine eines starken Projekts.",
	found: "Ein gutes Kulturprojekt verbindet geprüfte Quellen, kurze französische Sätze, passende Bildbeschriftungen und einen Rückblick.",
	pieces: [
		{
			kind: "text",
			title: "Quelle vorab prüfen",
			text: "Bei einem aktuellen Kultur- oder Sportereignis prüfst du mit einem Erwachsenen Herausgeber, Titel, Datum, Ort und Anlass. Lehrtexte sind kein aktueller Nachweis.",
			look: "1",
			chips: [[c("helper", "~Herausgeber · Titel · Datum · Ort")]],
		},
		{
			kind: "text",
			title: "Plakat klar gliedern",
			text: "Struktur: *titre – lieu – date – une information – source*. Bildbeschriftungen verbinden sichtbare Dinge mit den richtigen Wörtern. Fremde Fotos nie ungefragt teilen!",
			look: "2",
			chips: [
				[c("subject", "titre"), c("place", "lieu"), c("time", "date"), c("object", "source")],
			],
		},
		{
			kind: "text",
			title: "Sinnvoller Lernrückblick",
			text: "Frage nach Rückmeldung und notiere auf Deutsch einen gelungenen Schritt und einen konkreten nächsten Übungsschritt.",
			look: "3",
			chips: [[c("verb", "~1 Erfolg"), c("time", "~+ 1 nächster Schritt")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Bausteine deines Projektplakats",
			"Ordne die fünf Teile eines klaren Lernplakats von oben nach unten.",
			[
				["1", "1. Titre", "subject"],
				["2", "2. Lieu", "place"],
				["3", "3. In\u00adfor\u00adma\u00adtion", "verb"],
				["4", "4. Source", "helper"],
				["5", "5. Rückblick", "time"],
			],
			[
				["Bonjour de Paris !", "1", "Die Überschrift steht ganz oben."],
				["Paris · la Seine", "2", "Ort und Fluss ordnen das Thema ein."],
				["Nous allons voir la tour Eiffel.", "3", "Ein kurzer Satz mit bekannten Wörtern."],
				["~Quelle mit Titel und Datum", "4", "Die Quelle belegt deine Angaben."],
				["~Erfolg + nächster Übungsschritt", "5", "Der Rückblick schließt das Projekt ab."],
			],
			"Dein Projektplakat hat einen glasklaren Aufbau!",
			{ look: "2" },
		),
		place(
			"boxes",
			"Sichere Projektarbeit?",
			"Trenne verlässliche Arbeitsschritte von Fehlern.",
			[
				["ok", "Gute Projektarbeit", "object"],
				["no", "Besser vermeiden", "verb"],
			],
			[
				["~Quelle mit Erwachsenem prüfen", "ok", "So stimmen Datum, Ort und Anlass."],
				["~Bild klar auf Französisch beschriften", "ok", "Beschriftung verbindet Bild und Wort."],
				["~Ein Erfolg und ein nächster Schritt", "ok", "Konkrete Reflexion hilft weiter."],
				["~Datum für aktuelles Fest erfinden", "no", "Aktuelle Termine dürfen nie geraten werden."],
				["~Foto einer fremden Person posten", "no", "Bilder fremder Personen nie ungefragt veröffentlichen."],
			],
			"Verlässlich, respektvoll und sorgfältig geplant!",
		),
		mixer(
			"Rückblick und Bildbeschriftung",
			"Wähle jeweils die stärkste Formulierung.",
			null,
			[
				["~Eine sinnvolle Bildbeschriftung neben dem Eiffelturm lautet:", [
					["la tour Eiffel", "Genau: das passende französische Wort direkt am Bild!", true],
					["un gâteau", "Ein Kuchen passt nicht zum Eiffelturm."],
				]],
				["~Ein hilfreicher Lernrückblick nennt:", [
					["~einen Erfolg und einen nächsten Schritt.", "Konkret und nach vorn gerichtet!", true],
					["~nur „Alles war okay“ ohne Beispiel.", "Ohne konkretes Beispiel weißt du nicht, was du übst."],
				]],
				["~Für ein aktuelles Ereignis gilt:", [
					["~Datum, Ort und Quelle aktuell prüfen.", "Genau: aktuelle Quellen belegen deine Angaben!", true],
					["~Ein altes Lehrbuchbeispiel genügt.", "Lehrtexte sind kein Nachweis für aktuelle Termine."],
				]],
			],
			"Du bist startklar für dein eigenes Kulturprojekt!",
		),
	],
	tips: [
		"Was muss bei jedem aktuellen Ereignis belegt sein?",
		"Welche französische Stadt ist das Thema des Beispielplakats?",
		"An welchem Fluss liegt Paris (*la …*)?",
	],
	slips: [
		"Eine Farbe allein prüft nicht, ob ein Ereignis wirklich stattfindet.",
		"Ein erfundenes Datum macht ein Projekt unglaubwürdig.",
	],
	extra: reqChoice(
		"p3",
		"Was gehört zu einem sinnvollen Lernrückblick?",
		"~Erfolg und nächster Übungsschritt",
		[
			["~Nur eine geratene Schulnote", "Eine geratene Note zeigt keinen konkreten Lernschritt."],
			["~Möglichst gar nichts aufschreiben", "Ein kurzer Rückblick hilft dir beim nächsten Projekt."],
		],
		"Ein sinnvoller Rückblick hält einen gelungenen Schritt und einen konkreten nächsten Übungsschritt fest.",
		"Zwei Dinge gehören zusammen: Was lief gut – und was übst du als Nächstes?",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Warum helfen passende Bildbeschriftungen auf einem Lernplakat?",
			"~Sie verbinden sichtbare Dinge mit Wörtern.",
			[
				["~Sie ersetzen jede Quellenangabe.", "Quellen gehören zusätzlich aufs Plakat."],
				["~Sie verdecken die Überschrift.", "Beschriftungen ergänzen das Bild übersichtlich."],
			],
			"Beschriftungen verknüpfen das Bild direkt mit den passenden französischen Wörtern.",
		),
		bonusTap(
			"b2",
			"Tippe die zwei Dinge an, die du bei einer Quelle zu einem aktuellen Ereignis prüfst.",
			["~Herausgeber und Titel", "~Lieblingsfarbe des Autors", "~Datum und Ort", "~Eigene Schätzung"],
			[0, 2],
			"Bei einer Quelle prüfst du Herausgeber, Titel, Datum sowie Ort und Anlass.",
			"Woran erkennst du, wer etwas veröffentlicht hat und ob es noch aktuell ist?",
		),
	],
	again: "Projektbeispiel und Checkliste noch einmal lesen",
	jobs: [
		"Gestalte auf Papier ein kleines Paris-Plakat und schreibe hier drei französische Sätze plus Bildbeschriftung.",
		"Recherchiere mit einem Erwachsenen einen aktuellen Anlass (Quelle, Datum, Ort), schreibe zwei Sätze und einen deutschen Rückblick.",
	],
	starts: ["Titre : Bonjour de Paris !", "Paris est sur…", "Erfolg / Nächster Schritt: …"],
	card: "Notre projet · source, date, phrases !",
};

/* ---------- 8.6 f6-2-bd (NEW G6 2FS) ---------- */
const bd: StudioLesson = {
	id: "f6-2-bd",
	topic: "Ein Mini-Comic (BD)",
	picture: comicStrip,
	explore: {
		kind: "beats",
		calls: [
			"Case 1",
			"Case 2",
			"Case 3",
		],
		captions: [
			"Drei leere Kästchen (*cases*) warten auf ihre Sprechblasen. Klicke Bild für Bild!",
			"Case 1: Léa winkt und sagt *« Salut, Sam ! »* – die Spitze zeigt auf Léa.",
			"Case 2: Sam sucht besorgt und fragt *« Où est le chat ? »* – Spitze auf Sam!",
			"Case 3: Léa zeigt auf die Tasche: *« Dans le sac ! »* – da schaut die Katze raus!",
		],
	},
	finalLook: "3",
	hook: "Zum großen Finale in Annecy entsteht eine *bande dessinée*! Decke alle drei *cases* auf.",
	found: "In einer *BD* erzählt jedes Bild einen Schritt; jede Sprechblase zeigt genau auf die Figur, die gerade spricht.",
	pieces: [
		{
			kind: "text",
			title: "Drei Bilder, drei Schritte",
			text: "In einer *BD* (*bande dessinée*) trägt jede *case* einen Schritt: 1. Begrüßung (*Salut, Sam !*), 2. Frage (*Où est le chat ?*), 3. Antwort (*Le chat est dans le sac.*).",
			look: "3",
			chips: [
				[c("subject", "Case 1: Gruß"), c("verb", "Case 2: Frage"), c("place", "Case 3: Antwort")],
			],
		},
		{
			kind: "text",
			title: "Die Spitze der Sprechblase",
			text: "Eine Sprechblase hängt immer mit ihrer Spitze genau an der Figur, die gerade spricht – so bleibt sofort klar, wer etwas sagt.",
			look: "2",
			chips: [[c("helper", "~Spitze → sprechende Figur")]],
		},
		{
			kind: "text",
			title: "Bild und Ortsangabe abstimmen",
			text: "Zeichne den Ort so, dass er zur Antwort passt: *dans le sac* (in der Tasche) ist etwas anderes als *à droite du sac* (rechts neben der Tasche)!",
			look: "3",
			chips: [
				[c("place", "dans le sac", "in"), c("place", "à droite du sac", "rechts neben")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Die drei Cases ordnen",
			"Ordne jede Sprechblase dem richtigen Comic-Kästchen zu.",
			[
				["1", "Case 1", "subject"],
				["2", "Case 2", "verb"],
				["3", "Case 3", "place"],
			],
			[
				["Salut, Sam !", "1", "In Case 1 begrüßt Léa ihren Freund."],
				["Où est le chat ?", "2", "In Case 2 fragt Sam nach der Katze."],
				["Le chat est dans le sac.", "3", "In Case 3 löst Léa das Rätsel auf."],
			],
			"Alle drei Comic-Bilder erzählen eine klare Geschichte!",
			{ look: "3" },
		),
		mixer(
			"Passt der Text zum Bild?",
			"Prüfe Sprechblasen und Ortsangaben.",
			["3", "3", "3", "3"],
			[
				["~Die Katze sitzt IM Rucksack:", [
					["Le chat est dans le sac.", "Genau: *dans* heißt „in“!", true],
					["Le chat est à droite du sac.", "*à droite du* heißt „rechts neben“."],
					["Le chat est devant la porte.", "Auf dem Bild gibt es keine Tür."],
				]],
				["~Sam sucht die Katze und fragt:", [
					["Où est le chat ?", "Richtig: Fragewort *Où* + *est* + *le chat ?*", true],
					["Ou est le chat ?", "Bei „wo“ fehlt der Accent grave auf dem *ù*."],
					["Qui est dans le sac ?", "Sam fragt nach dem Ort (*Où*), nicht nach einer Person."],
				]],
				["~Auf wen zeigt die Spitze der Sprechblase in Case 2?", [
					["~Auf Sam, weil Sam spricht.", "Genau: die Spitze zeigt immer auf die sprechende Figur!", true],
					["~Auf die Tasche.", "Eine Tasche spricht nicht."],
				]],
			],
			"Deine *BD* stimmt bis ins letzte Detail!",
		),
		talk(
			"Die BD laut mitspielen",
			"Spiele den Mini-Comic mit Léa durch und zeige auf jede Figur.",
			"lea",
			"sam",
			[
				["Salut, Sam !", [
					["Salut, Léa ! Où est le chat ?", "Genau wie in Case 1 und Case 2!", true],
					["Le chat est dans le sac.", "Du fragst zuerst – Léa gibt die Antwort erst in Case 3."],
				]],
				["Regarde ! Le chat est dans le sac !", [
					["Ah oui ! Merci, Léa !", "Perfekter Schluss für eure *bande dessinée*!", true],
					["Où est le sac ?", "Die Katze sitzt schon sichtbar in der Tasche!"],
				]],
			],
			"Miaou ! Bravo pour ta BD !",
			"Zugreise geschafft – bravo für dein ganzes Postkarten-Album!",
			{ look: "3" },
		),
	],
	tips: [
		"Schau auf Case 3: Sitzt die Katze *in* der Tasche, *vor* der Tür oder *rechts* daneben?",
		"Welches Fragewort mit Accent grave heißt „wo“?",
		"Welche kurze Präposition heißt „in“ (*… le sac*)?",
	],
	slips: [
		"Im letzten Bild ist keine Tür zu sehen – schau in die Tasche.",
		"Die Katze sitzt nicht rechts neben, sondern direkt *in* der Tasche.",
	],
	extra: reqChoice(
		"p3",
		"Worauf zeigt die Spitze einer Sprechblase in einer *BD*?",
		"~Auf die sprechende Figur",
		[
			["~Immer ganz oben auf den Bildrahmen", "Dann wüsste niemand, wer den Satz sagt."],
			["~Auf das gesuchte Tier", "Die Spitze gehört zur sprechenden Figur, nicht zum Gegenstand."],
		],
		"Die Spitze der Sprechblase zeigt genau auf die Figur, die gerade spricht.",
		"Woran erkennen Leserinnen und Leser sofort, wer redet?",
	),
	bonus: [
		bonusType(
			"b1",
			"Schreibe die Frage *Wo ist die Katze?* auf Französisch.",
			["Où est le chat ?", "Où est le chat?"],
			"„Wo ist die Katze?“ heißt *Où est le chat ?* (mit Accent grave auf *ù*).",
			"Fragewort *Où* + *est* + *le chat ?*",
		),
		bonusChoice(
			"b2",
			"In einem neuen Bild sitzt der Hund rechts neben der Tasche. Welche Sprechblase passt?",
			"Le chien est à droite du sac.",
			[
				["Le chien est dans le sac.", "*dans le sac* heißt „in der Tasche“, nicht rechts daneben."],
				["Le chat est à droite du sac.", "Im Bild sitzt der Hund (*le chien*), nicht die Katze."],
			],
			"Bild und Text stimmen überein: *Le chien est à droite du sac.*",
		),
	],
	again: "Comic-Dialog und Zeichentipps noch einmal lesen",
	jobs: [
		"Zeichne oder beschreibe die drei *cases* mit je einer kurzen französischen Sprechblase.",
		"Wähle ein anderes Tier und zwei Gegenstände für eine eigene *BD* mit Gruß, Frage, Antwort und passender Case 3.",
	],
	starts: ["Case 1 : Salut, … !", "Case 2 : Où est… ?", "Case 3 : … est dans…"],
	card: "Où est le chat ? Dans le sac !",
};

export const OUTILS: StudioLesson[] = [
	fetes,
	comptine,
	lexique,
	accents,
	projet,
	bd,
];
