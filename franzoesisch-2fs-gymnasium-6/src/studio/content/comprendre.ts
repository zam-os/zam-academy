// Stop 7 — Nancy: two listening lessons (profile & shopping list),
// club poster reading, two-way mediation, and short personal message.
import {
	clubPoster,
	listenProfile,
	listenShop,
	mediationScene,
	messagePhone,
	POSTER_SPOTS,
} from "../scenes/nancy";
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
	talk,
} from "./make";

/* ---------- 7.1 f6-2-ecouter-moi (LISTENING LESSON) ---------- */
const ecouterMoi: StudioLesson = {
	id: "f6-2-ecouter-moi",
	topic: "Zuhören: Wer spricht?",
	picture: listenProfile,
	explore: {
		kind: "beats",
		calls: [
			"1. Global: Wer?",
			"2. Details: Alter & Ort",
			"3. Prüfen: Haustier",
		],
		captions: [
			"Vor dem Hören: Überlege, wonach du suchst – zuerst global, dann gezielt!",
			"1. Hören (global): Ein Mädchen stellt sich vor – ihr Name ist *Lina*.",
			"2. Hören (gezielt): Alter (*dix ans*) und Wohnort (*Lyon*) mitschreiben.",
			"3. Prüfen: Sie hat eine Katze (*Minou*). Name, Zahl und Ort passen!",
		],
	},
	finalLook: "3",
	hook: "In Nancy läuft eine Vorstellung im Radio. Decke den Notizblock Schritt für Schritt auf!",
	found: "Erst global nach Situation und Thema hören, dann gezielt nach Name, Alter und Wohnort – und beim Wiederholen prüfen.",
	pieces: [
		{
			kind: "listen",
			title: "Erst hören, dann vergleichen",
			text: "Höre den Text komplett an oder lass ihn dir vorlesen, ohne sofort ins Transkript zu schauen. Suche zuerst nur: Wer spricht?",
		},
		{
			kind: "text",
			title: "Drei Angaben im Steckbrief",
			text: "Bei einer einfachen Vorstellung notierst du Name, Alter und Wohnort: *Lina – dix ans – Lyon*. Du musst nicht jedes Wort übersetzen.",
			look: "2",
			chips: [
				[c("subject", "Name", "Lina"), c("time", "Alter", "dix ans"), c("place", "Wohnort", "Lyon")],
			],
		},
		{
			kind: "text",
			title: "Unsichere Zahlen gezielt prüfen",
			text: "Bist du bei einer Zahl unsicher, höre die Stelle gezielt noch einmal und vergleiche mit deinen Notizen (hier auch *Noé: onze ans, Paris*).",
			look: "3",
			chips: [[c("helper", "~1× global"), c("verb", "~2× gezielt"), c("object", "~Notizen prüfen")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Schritte beim Hörverstehen",
			"Ordne die drei Hörschritte in die sinnvolle Reihenfolge.",
			[
				["1", "1. Vorher", "helper"],
				["2", "2. Global", "subject"],
				["3", "3. Gezielt", "verb"],
			],
			[
				["~Überlegen: Was suche ich?", "1", "Schon vor dem Start klärst du dein Hörziel."],
				["~Thema und Sprecher erkennen", "2", "Beim ersten Hören geht es um den Überblick."],
				["~Alter, Ort und Zahlen prüfen", "3", "Einzelheiten prüfst du beim zweiten Hören."],
			],
			"So arbeitest du wie ein echter Hör-Profi!",
		),
		place(
			"rows",
			"Notizen aus dem Hörtext",
			"Ordne jede gehörte Angabe aus dem Block dem richtigen Stichwort zu.",
			[
				["nom", "Nom", "subject"],
				["age", "Âge", "time"],
				["ville", "Ville", "place"],
				["chat", "Chat", "object"],
			],
			[
				["Lina", "nom", "Das Mädchen heißt *Lina*."],
				["dix ans", "age", "Lina ist zehn Jahre alt (*dix ans*)."],
				["Lyon", "ville", "Lina wohnt in *Lyon*."],
				["Minou", "chat", "Die Katze heißt *Minou*."],
			],
			"Alle vier Hörnotizen stimmen mit dem Block überein!",
			{ look: "3" },
		),
		mixer(
			"Hörstrategie im Test",
			"Entscheide in jeder Hörsituation richtig.",
			null,
			[
				["~Beim ersten Hören achtest du auf…", [
					["~das Thema und wer spricht.", "Genau: erst global hören!", true],
					["~jedes einzelne Komma.", "Einzelheiten kommen erst später."],
				]],
				["~Du hast Linas Alter nicht ganz verstanden. Du…", [
					["~hörst gezielt noch einmal.", "Richtig: wiederholen und Notizen abgleichen!", true],
					["~rätst einfach irgendeine Zahl.", "Raten macht Notizen ungenau."],
				]],
				["~Die Computerstimme hier…", [
					["~ersetzt nicht echte Stimmen im Unterricht.", "Genau: echte Aufnahmen kommen dazu!", true],
					["~ist eine echte Radiosendung aus Lyon.", "Es ist nur ein Übungsskript zum Trainieren."],
				]],
			],
			"Hörstrategie, Notizen und Medienbewusstsein sitzen!",
		),
	],
	tips: [
		"Höre auf die Stadt direkt nach *J’habite à…* (nicht Noés Stadt!).",
		"Wie alt ist Lina? Schreibe die französische Zahl als Wort (10 = …).",
		"Wie nennt Lina ihre Katze (*Il s’appelle…*)?",
	],
	slips: [
		"In Paris wohnt ihr Freund Noé, nicht Lina.",
		"Marseille kommt in diesem Hörtext nicht vor.",
	],
	extra: reqChoice(
		"p3",
		"Wonach suchst du beim ersten (globalen) Hören?",
		"~Thema und Situation",
		[
			["~Jede einzelne Wortendung", "Einzelheiten prüfst du erst beim zweiten Hören."],
			["~Eine wörtliche Übersetzung", "Beim ersten Hören brauchst du noch nicht jedes Wort."],
		],
		"Globales Hören klärt zuerst Thema und Situation, noch nicht jedes Detail.",
		"Was willst du ganz am Anfang eines Hörtexts erfassen?",
	),
	bonus: [
		bonusTap(
			"b1",
			"Tippe die drei Angaben an, die du bei einer einfachen Vorstellung gezielt heraushörst.",
			["~Name", "~Wetterbericht", "~Alter", "~Wohnort"],
			[0, 2, 3],
			"In einer Vorstellung suchst du zuerst Name, Alter und Wohnort.",
			"Welche drei Stichwörter stehen auf einem kurzen Steckbrief?",
		),
		bonusChoice(
			"b2",
			"Du bist bei einer gehörten Zahl unsicher. Wie klärst du sie am besten?",
			"~Gezielt noch einmal hören und prüfen",
			[
				["~Eine andere Zahl einfach dazuschreiben", "Erfinden verfälscht deine Hörnotiz."],
				["~Die Zahl komplett weglassen und aufgeben", "Ein zweiter Durchgang löst Unsicherheiten meist sofort."],
			],
			"Beim gezielten Wiederholen vergleichst du die Zahl mit deinen ersten Notizen.",
		),
	],
	again: "Hörtext, Transkript und Tipps noch einmal öffnen",
	jobs: [
		"Notiere drei Angaben zu Lina aus dem Hören und sprich sie anschließend laut.",
		"Lass einen Partner eine neue Fantasie-Person vorstellen, notiere drei Angaben und beschreibe auf Deutsch deine Hörstrategie.",
	],
	starts: ["Nom : Lina", "Âge : …", "Ville : …"],
	card: "1× global · 2× gezielt · prüfen !",
};

/* ---------- 7.2 f6-2-ecouter-courses (LISTENING LESSON) ---------- */
const ecouterCourses: StudioLesson = {
	id: "f6-2-ecouter-courses",
	topic: "Zuhören: Einkaufsliste",
	picture: listenShop,
	explore: {
		kind: "beats",
		calls: [
			"1. Baguette",
			"2. Äpfel",
			"3. Bananen",
		],
		captions: [
			"Zwei Spalten vorbereiten: *produit* (Ware) und *quantité* (Menge)!",
			"1. Notiz: *une baguette* – Produkt und Menge immer zusammen!",
			"2. Notiz: *deux pommes* – Zahlen nie mit der falschen Ware vertauschen.",
			"3. Notiz: *trois bananes* – und beim Wiederholen auch Nachträge prüfen!",
		],
	},
	finalLook: "3",
	hook: "Die Einkaufsliste läuft! Fülle Korb und Zettel Produkt für Produkt.",
	found: "Notiere Produkt und Menge immer zusammen und ergänze Nachträge beim zweiten Hören.",
	pieces: [
		{
			kind: "listen",
			title: "Hören ohne Transkript",
			text: "Lege zwei Spalten an (*produit* / *quantité*) und höre die Einkaufsliste ganz an, bevor du das Transkript öffnest.",
		},
		{
			kind: "text",
			title: "Ware und Menge koppeln",
			text: "Eine Zahl allein reicht nicht: *deux pommes*, *trois bananes*, *une baguette*. So vertauschst du Mengen nie mit einer anderen Ware.",
			look: "3",
			chips: [
				[c("time", "deux"), c("object", "pommes")],
				[c("time", "trois"), c("object", "bananes")],
				[c("time", "une"), c("object", "baguette")],
			],
		},
		{
			kind: "text",
			title: "Nachträge beim zweiten Hören sichern",
			text: "Manchmal folgt ein Nachtrag (*Je voudrais aussi un peu de pain*). Ergänze ihn bei der passenden Ware und prüfe die ganze Liste erneut.",
			chips: [[c("helper", "~Nachtrag"), c("verb", "~ergänzen + prüfen")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Produkt und Menge verbinden",
			"Ordne jeder Ware die gehörte Menge zu.",
			[
				["bag", "baguette", "object"],
				["pom", "pommes", "object"],
				["ban", "bananes", "object"],
			],
			[
				["une", "bag", "Im Korb und Text steht *une baguette*."],
				["deux", "pom", "Es sind *deux pommes*."],
				["trois", "ban", "Es sind *trois bananes*."],
			],
			"Ware und Menge perfekt zusammen notiert!",
			{ look: "3" },
		),
		mark(
			"notes",
			"Welche drei Einträge sind vollständig?",
			"Tippe die drei Notizen an, die Ware UND Menge klar verbinden.",
			[
				["deux pommes", "Gut: Zahl und Produkt stehen zusammen!", true],
				["trois", "Nur eine Zahl – wovon drei?"],
				["une baguette", "Gut: Zahl und Produkt stehen zusammen!", true],
				["bananes", "Die Menge fehlt!"],
				["trois bananes", "Gut: Zahl und Produkt stehen zusammen!", true],
				["un", "Nur eine Zahl ohne Produkt."],
			],
			"Genau so werden Einkaufsnotizen verlässlich!",
		),
		mixer(
			"Aufmerksam beim Nachtrag",
			"Prüfe, wie du auf Änderungen im Hörtext reagierst.",
			null,
			[
				["~Die Sprecherin sagt am Schluss: „et un peu de pain“. Du…", [
					["~ergänzt es und prüfst beim Wiederholen.", "Genau: Nachtrag einfügen und noch einmal checken!", true],
					["~streichst Äpfel und Bananen durch.", "Ein Nachtrag ergänzt die Liste, er löscht sie nicht."],
				]],
				["~Warum helfen zwei Spalten (*produit* / *quantité*)?", [
					["~Man vertauscht Zahlen und Waren nicht.", "Richtig: alles bleibt sauber zugeordnet!", true],
					["~Man muss gar nicht mehr zuhören.", "Zuhören bleibt natürlich die Hauptsache."],
				]],
				["~Wie heißt „drei Bananen“ auf Französisch?", [
					["trois bananes", "Genau: *trois* + Plural *bananes*!", true],
					["deux bananes", "*deux* ist zwei, nicht drei."],
					["trois banane", "Bei *trois* braucht *banane* ein Plural-*-s*."],
				]],
			],
			"Du erfasst Einkaufslisten und Nachträge souverän!",
		),
	],
	tips: [
		"Achte genau auf die Zahl vor *bananes*.",
		"Wie viele Äpfel stehen auf der Liste? (Zahl als französisches Wort!)",
		"Wie viele Baguettes werden genannt? (Achte auf *une* für weibliches *baguette*!)",
	],
	slips: [
		"Zwei (*deux*) gehört zu den Äpfeln, nicht zu den Bananen.",
		"Eins (*une*) gehört zum Baguette, nicht zu den Bananen.",
	],
	extra: reqChoice(
		"p3",
		"Wie notierst du eine gehörte Einkaufsliste am sichersten?",
		"~Produkt und Menge zusammen",
		[
			["~Nur alle Zahlen untereinander", "Ohne Ware weißt du später nicht, wozu welche Zahl gehört."],
			["~Nur die Waren ohne Zahlen", "Ohne Mengen fehlt die wichtigste Angabe der Liste."],
		],
		"Produkt und zugehörige Menge stehen immer gemeinsam (z.\u00a0B. *pommes → deux*).",
		"Was darfst du beim Mitschreiben nie voneinander trennen?",
	),
	bonus: [
		bonusType(
			"b1",
			"Schreibe auf Französisch: *drei Bananen*.",
			["trois bananes"],
			"„Drei Bananen“ heißt *trois bananes* (mit Plural-*-s*).",
			"Zahlwort *trois* + weibliches Nomen im Plural mit *-s*.",
		),
		bonusChoice(
			"b2",
			"Was tust du, wenn im Hörtext ganz am Ende noch ein Nachtrag kommt?",
			"~Zur passenden Ware ergänzen und prüfen",
			[
				["~Die bisherigen Notizen komplett löschen", "Ein Nachtrag fügt etwas hinzu, er macht nicht alles ungültig."],
				["~Den Nachtrag einfach weglassen", "Nachträge gehören genauso zur vollständigen Aufgabe."],
			],
			"Du ergänzt den Nachtrag an der passenden Stelle und kontrollierst die Liste beim zweiten Hören.",
		),
	],
	again: "Einkaufsliste, Hörplayer und Transkript noch einmal öffnen",
	jobs: [
		"Höre ohne Transkript und schreibe die geordnete Einkaufsliste mit allen drei gezählten Waren.",
		"Lass einen Partner eine neue Liste mit Nachtrag vorlesen und erkläre auf Deutsch, wie du den Nachtrag sicherst.",
	],
	starts: ["Produit – Quantité :", "pommes : …", "bananes : …"],
	card: "Deux pommes, trois bananes, une baguette !",
};

/* ---------- 7.3 f6-2-affiche ---------- */
const affiche: StudioLesson = {
	id: "f6-2-affiche",
	topic: "Ein Plakat verstehen",
	picture: clubPoster,
	explore: {
		kind: "finds",
		spots: [
			{
				id: "theme",
				x: POSTER_SPOTS.theme[0],
				y: POSTER_SPOTS.theme[1],
				r: 72,
				label: "CLUB DE TENNIS",
				ask: "Was ist das Thema des Plakats?",
				answer: "*CLUB DE TENNIS* – Überschrift und Tennisball zeigen das Thema!",
			},
			{
				id: "when",
				x: POSTER_SPOTS.when[0],
				y: POSTER_SPOTS.when[1],
				r: 68,
				label: "Samedi 6 juin · 15 h – 16 h",
				ask: "Wann findet das Treffen statt?",
				answer: "*Samedi 6 juin, de 15 h à 16 h* – Datum und Uhrzeit (15 bis 16\u00a0Uhr).",
			},
			{
				id: "where",
				x: POSTER_SPOTS.where[0],
				y: POSTER_SPOTS.where[1],
				r: 62,
				label: "Au parc",
				ask: "Wo treffen sich alle?",
				answer: "*Au parc* – der genaue Ort.",
			},
			{
				id: "price",
				x: POSTER_SPOTS.price[0],
				y: POSTER_SPOTS.price[1],
				r: 62,
				label: "Prix : 2 €",
				ask: "Was kostet der Eintritt?",
				answer: "*Prix : 2 €* – der Preis steht unten deutlich mit Eurozeichen.",
			},
		],
	},
	finalLook: "theme",
	hook: "In Nancy hängt ein Übungsplakat! Tippe Thema, Termin, Ort und Preis an.",
	found: "Bildzeichen helfen beim Thema – Datum, Uhrzeit, Ort und Preis entnimmst du genau dem Text.",
	pieces: [
		{
			kind: "text",
			title: "Fünf Angaben auf jedem Plakat",
			text: "Suche gezielt Thema, Datum, Uhrzeit, Ort und Preis. Wörter wie *club* oder *tennis* erkennst du aus ähnlichen Wörtern.",
			look: "theme",
			chips: [
				[c("subject", "Thema"), c("time", "Datum & Zeit"), c("place", "Ort"), c("object", "Preis")],
			],
		},
		{
			kind: "text",
			title: "Bild mit Text überprüfen",
			text: "Ein Tennisball stützt das Thema Sport, aber er ersetzt nicht den Text. Prüfe jede Vermutung immer am Zusammenhang.",
			look: "when",
			chips: [[c("helper", "~Bild = Hinweis"), c("verb", "~Text = Beleg")]],
		},
		{
			kind: "text",
			title: "Zeitspanne und erfundenes Beispiel",
			text: "*De 15\u00a0h à 16\u00a0h* (*de quinze heures à seize heures*) heißt „von 15 bis 16\u00a0Uhr“. Dieses Plakat ist erfunden – antworte nur mit dem, was wirklich draufsteht.",
			look: "price",
			chips: [[c("time", "de 15 h à 16 h", "von 15 bis 16\u00a0Uhr")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Informationen vom Plakat ablesen",
			"Ordne jede Zeile vom Plakat der passenden Frage zu.",
			[
				["was", "Thema", "subject"],
				["wann", "Wann?", "time"],
				["wo", "Wo?", "place"],
				["wie", "Preis", "object"],
			],
			[
				["CLUB DE TENNIS", "was", "Die Überschrift nennt das Thema."],
				["Samedi 6 juin · 15 h – 16 h", "wann", "Tag, Datum und Uhrzeit."],
				["Au parc", "wo", "Der Treffpunkt steht rechts."],
				["Prix : 2 €", "wie", "Die Euro-Angabe nennt den Preis."],
			],
			"Du liest Plakate schnell und genau!",
			{ look: "0" },
		),
		place(
			"boxes",
			"Steht es auf dem Plakat?",
			"Prüfe jede Aussage genau am Plakat (nichts dazu erfinden!).",
			[
				["da", "Steht auf dem Plakat", "object"],
				["weg", "Steht dort NICHT", "verb"],
			],
			[
				["~Samstag, 6. Juni", "da", "Steht genau so unter der Überschrift."],
				["~Von 15 bis 16 Uhr", "da", "*15 h – 16 h* steht auf dem Plakat."],
				["~Im Park für 2 €", "da", "*Au parc* und *Prix : 2 €* stehen drauf."],
				["~Gratis Fahrradverleih", "weg", "Davon steht nichts auf dem Plakat."],
				["~Am Hauptbahnhof", "weg", "Der Ort ist *Au parc*, nicht der Bahnhof."],
			],
			"Du unterscheidest sicher zwischen Fakten im Text und Erfundenem!",
			{ look: "0" },
		),
		mixer(
			"Plakatsprache knacken",
			"Wähle jeweils die richtige Bedeutung.",
			null,
			[
				["De quinze heures à seize heures :", [
					["~von 15 bis 16 Uhr", "Genau: *de … à …* heißt „von … bis …“!", true],
					["~von 5 bis 6 Uhr", "*quinze* ist 15, *seize* ist 16."],
					["~um 15:16 Uhr", "Es geht um eine Stunde Zeitspanne, nicht um Minuten."],
				]],
				["Prix : 2 € :", [
					["~Der Eintritt kostet 2 €.", "Richtig abgelesen!", true],
					["~Das Treffen dauert 2 Stunden.", "*Prix* bedeutet Preis, nicht Dauer."],
				]],
				["~Das Plakat in dieser Lektion ist…", [
					["~ein erfundenes Übungsplakat.", "Genau: es ist kein echter Veranstaltungstipp.", true],
					["~eine echte Einladung für dieses Wochenende.", "Übungstexte in der App sind erfunden."],
				]],
			],
			"Plakatlesen klappt mühelos!",
		),
	],
	tips: [
		"Schau auf dem Plakat nach der Ortsangabe (*Au …*).",
		"Suche das Eurozeichen (*Prix : … €*) und tippe nur die Ziffer ein.",
		"Welcher Wochentag steht vor *6 juin*?",
	],
	slips: [
		"*À la gare* (am Bahnhof) steht nicht auf dem Plakat.",
		"*À l’hôtel* steht nicht auf dem Plakat.",
	],
	extra: reqChoice(
		"p3",
		"Was heißt *de quinze heures à seize heures*?",
		"~von 15 bis 16\u00a0Uhr",
		[
			["~von 5 bis 6\u00a0Uhr morgens", "*quinze* = 15, *seize* = 16."],
			["~um 15:16\u00a0Uhr", "*de … à …* nennt Beginn und Ende einer Zeitspanne."],
		],
		"*de quinze heures à seize heures* bedeutet „von 15 bis 16\u00a0Uhr“.",
		"Welche Zahlen sind *quinze* und *seize*?",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Wie nutzt du das Tennisball-Bild beim Lesen des Plakats?",
			"~Als Hinweis, den der Text prüft",
			[
				["~Als Ersatz für Datum und Uhrzeit", "Datum und Uhrzeit stehen im Text, nicht im Bild."],
				["~Gar nicht, Bilder sind unwichtig", "Bilder geben dir einen schnellen ersten Hinweis aufs Thema."],
			],
			"Bilder helfen beim ersten Einstieg, aber jede Einzelheit prüfst du am Text.",
		),
		bonusTap(
			"b2",
			"Tippe die zwei Angaben an, die wirklich auf dem Plakat *Club de Tennis* stehen.",
			["Samedi 6\u00a0juin", "Prix : 10\u00a0€", "De 15\u00a0h à 16\u00a0h", "À la gare"],
			[0, 2],
			"Auf dem Plakat stehen *Samedi 6\u00a0juin* und *De 15\u00a0h à 16\u00a0h* (Ort: *Au parc*, Preis: *2\u00a0€*).",
			"Vergleiche Datum, Uhrzeit, Ort und Preis mit dem Plakat.",
		),
	],
	again: "Plakat und Lesetipps noch einmal ansehen",
	jobs: [
		"Notiere auf Französisch Thema, Tag, Uhrzeit und Ort des Plakats.",
		"Entwirf ein eigenes Übungsplakat (Text auf Französisch) und erkläre auf Deutsch, wie ein Bildzeichen hilft.",
	],
	starts: ["Thème : …", "Jour et heure : …", "Lieu : …"],
	card: "Club de tennis · samedi, 15 h–16 h, au parc !",
};

/* ---------- 7.4 f6-2-mediation ---------- */
const mediation: StudioLesson = {
	id: "f6-2-mediation",
	topic: "Sprachmittlung: Weiterhelfen",
	picture: mediationScene,
	explore: {
		kind: "choose",
		options: [
			{
				text: "~Festpreis?",
				say: "Freund fragt nach dem Fest: Du vermittelst nur das Wichtige – „Das Fest kostet 2\u00a0€.“",
			},
			{
				text: "~Baguette?",
				say: "Freund will ein Baguette: „Ein Baguette kostet 1,50\u00a0€.“ – kein Wort-für-Wort-Übersetzen nötig!",
			},
			{
				text: "~Ausgang?",
				say: "Freund sucht den Ausgang: „Der Ausgang ist rechts.“ (*Sortie : à droite*).",
			},
		],
	},
	finalLook: "1",
	hook: "Auf dem Schulfest hängen französische Schilder. Hilf Ben mit genau den Infos, die er braucht!",
	found: "Sprachmittlung gibt benötigte Informationen sinngemäß weiter – passend zur Person und ohne etwas zu erfinden.",
	pieces: [
		{
			kind: "text",
			title: "Drei Fragen vor dem Vermitteln",
			text: "Kläre zuerst: Für wen vermittle ich? Wozu braucht die Person die Info? In welche Sprache gebe ich sie weiter?",
			look: "0",
			chips: [[c("subject", "~Für wen?"), c("verb", "~Wozu?"), c("helper", "~Welche Sprache?")]],
		},
		{
			kind: "text",
			title: "Sinngemäß statt Wort für Wort",
			text: "Gib nur die Informationen weiter, die wirklich gefragt sind – klar und verständlich. Eine Grußformel musst du bei einer Preisfrage nicht mitübersetzen.",
			look: "1",
			chips: [[c("object", "Entrée : 2 €"), c("verb", "→"), c("place", "~Eintritt: 2 €")]],
		},
		{
			kind: "text",
			title: "Bei Unsicherheit nachfragen",
			text: "Erfinde niemals eine fehlende Zahl oder Uhrzeit! Wenn etwas unklar ist, fragst du nach oder benennst die Unsicherheit ehrlich.",
			look: "3",
			chips: [[c("helper", "~Nichts erfinden"), c("time", "~Nachfragen!")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Was vermittelst du auf Deutsch?",
			"Ordne jede deutsche Antwort der passenden Frage deines Freundes zu (siehe Schild).",
			[
				["fest", "Was kostet das Fest?", "subject"],
				["brot", "Was kostet ein Baguette?", "object"],
				["aus", "Wo ist der Ausgang?", "place"],
			],
			[
				["~Der Eintritt kostet 2 €.", "fest", "Auf dem Schild steht *Fête : 2 €*."],
				["~Ein Baguette kostet 1,50 €.", "brot", "Auf dem Schild steht *Baguette : 1,50 €*."],
				["~Der Ausgang ist rechts.", "aus", "Auf dem Schild steht *Sortie : à droite →*."],
			],
			"Du vermittelst kurz, genau und ohne unnötigen Ballast!",
			{ look: "0" },
		),
		talk(
			"Hilfe am Schulfest",
			"Lies das Schild und vermittle deinem Freund Ben die passenden Infos.",
			"ben",
			"lea",
			[
				["~Hey, was steht auf dem Schild über das Fest?", [
					["~Das Fest kostet 2\u00a0€.", "Genau das steht auf dem Schild (*Fête : 2\u00a0€*)!", true],
					["~Das Fest kostet 1,50\u00a0€.", "1,50\u00a0€ steht bei *Baguette*, beim Fest steht *2\u00a0€*."],
				]],
				["~Und wo geht es hier wieder raus?", [
					["~Der Ausgang ist rechts.", "Kurz und richtig vermittelt!", true],
					["~Ein Baguette kostet 1,50\u00a0€.", "Ben fragt nach dem Ausgang, nicht nach Brot."],
				]],
			],
			"~Danke dir, das hat super geholfen!",
			"Ben hat alles verstanden – starke Sprachmittlung!",
			{ look: "0" },
		),
		mixer(
			"Regeln guter Sprachmittlung",
			"Wähle jeweils das klügste Vorgehen.",
			null,
			[
				["~Ein Preis auf einem Schild ist verwischt. Du…", [
					["~fragst nach oder sagst, dass er unklar ist.", "Ehrlich und verlässlich!", true],
					["~denkst dir einfach 5 € aus.", "Bei Sprachmittlung darfst du nie Angaben erfinden."],
				]],
				["~Ziel einer einfachen Sprachmittlung ist…", [
					["~benötigte Infos verständlich weiterzugeben.", "Genau: sinngemäß und passend zur Person!", true],
					["~jedes Wort streng wörtlich zu übersetzen.", "Wörtlich ist oft unnötig und unverständlich."],
				]],
				["~Die Verkäuferin sagt „Trois euros“. Du sagst deinem Freund:", [
					["~Das kostet drei Euro.", "Kurz, klar und in der Sprache deines Freundes!", true],
					["~Trois euros cinquante.", "Genau zuhören: *cinquante* wurde nicht gesagt."],
				]],
			],
			"Alle Grundregeln der Sprachmittlung sitzen!",
		),
	],
	tips: [
		"Lies im Text die Preisangabe hinter *Entrée* (nicht hinter *baguette*!).",
		"Wie viel ist *un euro cinquante* in Ziffern?",
		"Auf welcher Seite liegt *la sortie* im Text (*à …*)?",
	],
	slips: [
		"1,50\u00a0€ ist der Preis des Baguettes, nicht der Eintritt zum Fest.",
		"15 (*quinze*) ist die Uhrzeit, nicht der Preis.",
	],
	extra: reqChoice(
		"p3",
		"Was klärst du vor einer Sprachmittlung zuerst?",
		"~Für wen, wozu, welche Sprache",
		[
			["~Wie viele Buchstaben der Text hat", "Buchstaben zählen hilft dem Empfänger nicht."],
			["~Welche Schriftart das Schild nutzt", "Wichtig sind Empfänger, Zweck und Zielsprache."],
		],
		"Vor dem Vermitteln klärst du: für wen, wozu und in welche Sprache.",
		"Welche drei W-Fragen bestimmen, wie du eine Info weitergibst?",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Auf einem Schild ist die Zahl hinter *Entrée* unleserlich. Was tust du?",
			"~Nachfragen oder Unsicherheit nennen",
			[
				["~Einen ungefähren Preis erfinden", "Erfinden kann zu falschen Entscheidungen führen."],
				["~Einfach den Baguettepreis nennen", "Der Baguettepreis beantwortet die Frage falsch."],
			],
			"Bei einer unklaren Angabe fragst du nach oder benennst offen, dass der Preis nicht lesbar ist.",
		),
		bonusChoice(
			"b2",
			"Ein deutscher Freund fragt nur nach dem Ausgang (*Sortie : à droite*). Welche Vermittlung passt am besten?",
			"~Der Ausgang ist rechts.",
			[
				["~Baguette 1,50\u00a0€, Fest 2\u00a0€, rechts.", "Hier stehen Infos, nach denen er gar nicht gefragt hat."],
				["~Vielen Dank und bis ganz bald!", "Das übersetzt nur den Gruß statt der gesuchten Auskunft."],
			],
			"Gute Sprachmittlung bleibt knapp bei der Information, die gefragt wurde.",
		),
	],
	again: "Schildertext und Sprachmittlungsregeln noch einmal lesen",
	jobs: [
		"Dein deutscher Freund fragt nach Tag, Uhrzeit, Ort und Eintritt des Festes. Antworte auf Deutsch.",
		"Vermittle ein kleines Kaufgespräch (Baguette, 1,50\u00a0€) in beide Richtungen.",
	],
	starts: ["Das Fest ist am…", "Der Eintritt kostet…", "Une baguette, s’il vous plaît."],
	card: "Sinngemäß vermitteln · nichts erfinden !",
};

/* ---------- 7.5 f6-2-message ---------- */
const message: StudioLesson = {
	id: "f6-2-message",
	topic: "Eine Kurznachricht schreiben",
	picture: messagePhone,
	explore: {
		kind: "choose",
		options: [
			{
				text: "1. Anrede",
				say: "*Salut, Lina !* – an Freunde vertraut; an Erwachsene höflich: *Bonjour, Madame*.",
			},
			{
				text: "2. Termin",
				say: "*Samedi, 15 h, au parc* – Tag, Uhrzeit und Ort vollständig und klar nennen!",
			},
			{
				text: "3. Abschluss",
				say: "*À bientôt ! Noé* – passender Gruß plus eigener Name. Vor dem Senden alles prüfen!",
			},
		],
	},
	finalLook: "2",
	hook: "Auf dem Handy liegt Noés Nachricht an Lina. Tippe die drei Bausteine an!",
	found: "Jede gute Nachricht hat passende Anrede, klare Termin-Info und passenden Abschluss – und wird vor dem Senden geprüft.",
	pieces: [
		{
			kind: "text",
			title: "Passende Anrede wählen",
			text: "An eine Freundin schreibst du *Salut, Lina !*, an eine Lehrkraft höflich *Bonjour, Madame* oder *Bonjour, Monsieur*.",
			look: "1",
			chips: [
				[c("subject", "Salut, Lina !", "Freunde"), c("helper", "Bonjour, Madame,", "Lehrkraft")],
			],
		},
		{
			kind: "text",
			title: "Klare Information und Abschluss",
			text: "Nenne Anlass, Tag, Uhrzeit und Ort vollständig. Beende freundlich mit *À bientôt !* (Bis bald!) und deinem Namen.",
			look: "2",
			chips: [
				[c("time", "samedi à 15 h"), c("place", "au parc"), c("verb", "À bientôt !")],
			],
		},
		{
			kind: "text",
			title: "Vor dem Abschicken prüfen",
			text: "Kontrolliere Empfänger, Datum, Uhrzeit, Ort und Akzente. In dieser App bleibt dein Text lokal – gib keine echte Privatadresse ein.",
			look: "3",
			chips: [[c("helper", "~Check: Empfänger, Termin, Akzente")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Nachricht zusammenbauen",
			"Ordne die vier Zeilen von der Anrede bis zur Unterschrift.",
			[
				["1", "1. Anrede", "subject"],
				["2", "2. Termin", "time"],
				["3", "3. Bitte", "verb"],
				["4", "4. Gruß", "helper"],
			],
			[
				["Salut, Lina !", "1", "Die Anrede steht ganz oben."],
				["Le club commence samedi à 15 h, au parc.", "2", "Dann kommt die vollständige Termin-Info."],
				["Apporte ton jeu, s’il te plaît.", "3", "Die freundliche Bitte folgt danach."],
				["À bientôt, Noé.", "4", "Gruß und Absender stehen am Schluss."],
			],
			"Die Nachricht ist klar und vollständig aufgebaut!",
			{ look: "0" },
		),
		place(
			"boxes",
			"An eine Freundin oder an eine Lehrerin?",
			"Sortiere Anreden und Grüße nach dem passenden Ton.",
			[
				["fr", "Freundin / Freund", "object"],
				["le", "Lehrkraft", "helper"],
			],
			[
				["Salut, Lina !", "fr", "*Salut* passt unter Freunden."],
				["Tu veux venir ?", "fr", "*tu* nutzt du bei Gleichaltrigen."],
				["À bientôt !", "fr", "Freundschaftlicher Abschluss."],
				["Bonjour, Madame,", "le", "Höfliche Anrede an eine Lehrerin."],
				["Merci, Monsieur.", "le", "Höflicher Dank an einen Lehrer."],
				["Au revoir, Madame.", "le", "Höflicher Abschluss für Erwachsene."],
			],
			"Du triffst für jede Person genau den richtigen Ton!",
		),
		mixer(
			"Letzter Check vor dem Senden",
			"Prüfe Empfänger, Ton und Inhalt.",
			null,
			[
				["~Absender der Nachricht „À bientôt, Noé“ ist…", [
					["Noé.", "Genau: der eigene Name steht am Schluss!", true],
					["Lina.", "Lina steht oben in der Anrede – sie bekommt die Nachricht."],
				]],
				["~Ein freundschaftlicher Abschluss für „Bis bald!“ lautet:", [
					["À bientôt !", "Genau: *À bientôt !* (mit Accent grave und circonflexe)!", true],
					["Excusez-moi !", "*Excusez-moi* ist eine Entschuldigung am Anfang."],
					["Bonjour !", "*Bonjour* steht am Anfang, nicht am Ende."],
				]],
				["~Welche Angabe gehört NICHT in einen Übungstext?", [
					["~deine echte Privatadresse", "Genau: schütze private Daten!", true],
					["~der Treffpunkt „au parc“", "Ein allgemeiner Übungsort wie *au parc* ist völlig unbedenklich."],
				]],
			],
			"Perfekt geprüft – deine Nachricht ist sendebereit!",
		),
	],
	tips: [
		"Schau auf die Anrede ganz am Anfang (*Salut, … !*): Wer bekommt die Nachricht?",
		"Wo beginnt der Club laut Nachricht (*au …*)?",
		"Wer hat die Nachricht ganz am Ende unterschrieben?",
	],
	slips: [
		"Noé unterschreibt am Ende – er ist der Absender, nicht die Empfängerin.",
		"Madame Martin kommt in dieser Nachricht nicht vor.",
	],
	extra: reqChoice(
		"p3",
		"Wie heißt der freundschaftliche Abschluss „Bis bald!“?",
		"À bientôt !",
		[
			["Bonjour, Madame.", "*Bonjour, Madame* ist eine höfliche Begrüßung am Anfang."],
			["Excusez-moi !", "*Excusez-moi* nutzt man höflich beim Ansprechen."],
		],
		"„Bis bald!“ heißt auf Französisch *À bientôt !*",
		"Achte auf das Wort *bientôt* mit dem Dach auf dem *o*.",
	),
	bonus: [
		bonusChoice(
			"b1",
			"Du schreibst eine Terminänderung an deine Lehrerin. Welche Anrede passt?",
			"Bonjour, Madame,",
			[
				["Salut ! Ça va ?", "*Salut* ist zu vertraut für eine Lehrkraft."],
				["Coucou, les amis !", "Das passt an Freunde, nicht an eine Lehrerin."],
			],
			"An eine Lehrerin schreibst du höflich *Bonjour, Madame,*.",
		),
		bonusTap(
			"b2",
			"Tippe die zwei Dinge an, die du vor dem Abschicken einer Termin-Nachricht prüfst.",
			["~Uhrzeit und Ort", "~Echte Privatadresse", "~Empfänger und Akzente", "~Farbe des Handys"],
			[0, 2],
			"Vor dem Senden prüfst du Empfänger, Datum, Uhrzeit, Ort und Akzente.",
			"Welche Angaben verhindern Missverständnisse beim Treffen?",
		),
	],
	again: "Nachricht und Checkliste noch einmal lesen",
	jobs: [
		"Antworte auf Noés Nachricht: Sage zu und bestätige Tag, Uhrzeit und Ort.",
		"Schreibe dieselbe Terminänderung einmal an eine Freundin und einmal höflich an eine Lehrerin (ohne echte Privatdaten).",
	],
	starts: ["Salut, Noé !", "Oui, je viens samedi à…", "À bientôt !"],
	card: "Salut, Lina ! À samedi, 15 h · À bientôt !",
};

export const COMPRENDRE: StudioLesson[] = [
	ecouterMoi,
	ecouterCourses,
	affiche,
	mediation,
	message,
];
