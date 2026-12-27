// Lernbereich 2.3: the sexual organs, the cycle, puberty, and the right to
// one's own body.
import { AGES, care, cycle, feelsGood, gametes, help, organs, route, secrets, starts, teens, zones } from "../scenes/growing";
import type { StudioLesson } from "../types";
import { c, choice, order, place, spot, talk, tap, tune, type } from "./make";

const organsLesson: StudioLesson = {
	id: "bg5-geschlechtsorgane",
	picture: organs,
	explore: {
		kind: "finds",
		spots: [
			{ id: "eier", x: 222, y: 150, r: 42, label: "ovales Organ mit kleinen Kreisen", ask: "Ein Eierstock:", answer: "Hier *reifen Eizellen* heran." },
			{ id: "leiter", x: 262, y: 74, r: 32, label: "gebogenes Rohr", ask: "Ein Eileiter:", answer: "Er leitet die Eizelle weiter. Hier kann sie *befruchtet* werden." },
			{ id: "mutter", x: 400, y: 150, r: 64, label: "großes Hohlorgan in der Mitte", ask: "Die Gebärmutter:", answer: "ein Hohlorgan aus Muskeln. In ihr *wächst ein Kind heran*." },
			{ id: "scheide", x: 400, y: 300, r: 42, label: "Verbindung nach unten", ask: "Die Scheide:", answer: "Sie *verbindet* die Gebärmutter mit der Außenwelt." },
		],
	},
	finalLook: "0 eier leiter mutter scheide",
	hook: "Wo reifen *Eizellen*, wo wächst ein *Kind* heran? Tipp die vier Organe im Schema an!",
	found: "Jedes *Geschlechtsorgan* hat seine Aufgabe, und jedes hat einen *Fachnamen*.",
	pieces: [
		{
			title: "Innen und außen",
			text: "Eierstöcke, Eileiter, Gebärmutter und Scheide liegen *geschützt im Becken*. Von außen sieht man die *Vulva* mit den Vulvalippen.",
			look: "0",
		},
		{
			title: "Eine Eizelle im Monat",
			text: "Unreife Eizellen liegen *von Geburt an* in den Eierstöcken. Ab der Pubertät *reift etwa eine im Monat* und gelangt in den Eileiter.",
			look: "0 eier leiter",
		},
		{
			title: "Der Weg der Spermienzellen",
			text: "Sie *entstehen in den Hoden* und reifen im *Nebenhoden*. Beim Samenerguss geht es durch den *Spermienleiter* weiter. *Drüsen* geben Flüssigkeit dazu: So entsteht das *Sperma*.",
			picture: route,
		},
	],
	rounds: [
		spot(
			"Welches Organ ist gemeint?",
			"Tippe auf das passende Organ im Schema.",
			"0",
			[["eier", 578, 150, "ovales Organ rechts", 42], ["leiter", 538, 74, "gebogenes Rohr rechts", 32], ["mutter", 400, 150, "Hohlorgan in der Mitte", 64], ["scheide", 400, 300, "Verbindung nach unten", 42]],
			[
				["Hier reift etwa einmal im Monat eine *Eizelle*.", "eier", "Such das ovale Organ mit den kleinen Kreisen."],
				["Hier trifft die Eizelle auf *Spermienzellen*.", "leiter", "Such das Rohr zwischen Eierstock und Gebärmutter."],
				["Ihre *Schleimhaut* wird jeden Monat neu aufgebaut.", "mutter", "Es ist das große Hohlorgan."],
				["Sie verbindet die Gebärmutter mit der *Außenwelt*.", "scheide", "Sie liegt ganz unten."],
			],
			"Alle vier Organe erkannt!",
		),
		place(
			"steps",
			"Der Weg der Spermienzellen",
			"Bring die Stationen in die richtige Reihenfolge.",
			[["s1", "zuerst", "body"], ["s2", "dann", "body"], ["s3", "danach", "body"], ["s4", "zuletzt", "body"]],
			[
				["In den Hoden entstehen sie.", "s1", "Alles beginnt in den Hoden."],
				["Im Nebenhoden reifen sie und warten.", "s2", "Er liegt direkt an den Hoden."],
				["Der Spermienleiter leitet sie weiter.", "s3", "Er folgt auf den Nebenhoden."],
				["Durch die Harn-Spermien-Röhre gelangen sie nach außen.", "s4", "Sie verläuft im Penis."],
			],
			"Alle Stationen in der richtigen Folge!",
		),
		place(
			"boxes",
			"Ähnliche Aufgaben",
			"Vergleiche: Welche Organe leisten *Ähnliches*?",
			[["bild", "Keimzellen reifen oder entstehen", "mind"], ["leit", "leitet Keimzellen weiter", "tool"], ["kind", "hier wächst ein Kind", "plant"]],
			[
				["Eierstock", "bild", "Hier reifen die Eizellen."],
				["Hoden", "bild", "Hier entstehen Spermienzellen."],
				["Eileiter", "leit", "Er führt vom Eierstock zur Gebärmutter."],
				["Spermienleiter", "leit", "Sein Name verrät es."],
				["Gebärmutter", "kind", "Hier nistet sich die befruchtete Eizelle ein."],
			],
			"Verschieden gebaut, ähnliche Aufgaben!",
		),
	],
	tip: "Schau auf Station 1 des Weges.",
	slips: ["Die Vorsteherdrüse gibt nur Flüssigkeit dazu.", "Im Penis verläuft nur der letzte Teil des Weges."],
	practice: [
		tap("t1", "Welche Organe gehören zu den *weiblichen* Geschlechtsorganen?", ["Eierstock", "Hoden", "Eileiter", "Gebärmutter"], [0, 2, 3], "Die Hoden gehören zu den männlichen.", "Drei der vier sind richtig."),
		type("t2", "In welchem Organ *wächst ein Kind heran*?", ["Gebärmutter", "in der Gebärmutter", "die Gebärmutter"], "Sie ist ein Hohlorgan aus Muskeln.", "Das große Organ in der Mitte des Schemas."),
		tap("t3", "Was geschieht mit Spermienzellen im *Nebenhoden*?", ["Sie reifen.", "Sie werden gespeichert.", "Sie werden zu Eizellen.", "Sie werden befruchtet."], [0, 1], "Beim Samenerguss gelangen sie von dort weiter.", "Sie bleiben dort bis zum Samenerguss. Was geschieht in dieser Zeit?"),
	],
	bonus: [
		choice("c1", "Warum liegen die *Hoden* im Hodensack und nicht im Bauch?", "Dort ist es etwas kühler als im Bauch.", [["Dort ist es wärmer als im Bauch.", "Es ist umgekehrt."], ["Im Bauch ist neben dem Darm kein Platz mehr.", "Es geht um die Temperatur."]], "Spermienzellen entstehen besser, wenn es etwas kühler ist.", "Vergleiche die Temperatur im Bauch und im Hodensack."),
		choice("tube", "Bei einer Frau ist *ein* Eileiter verschlossen, der andere ist frei. Alle anderen Organe sind gesund.\nKann sie ein Kind bekommen?", "Ja, der andere Eileiter genügt.", [["Nein, sie braucht beide Eileiter.", "Zu jedem Eierstock gehört ein eigener Eileiter."], ["Nein, bei ihr reifen keine Eizellen.", "Eizellen reifen in den Eierstöcken, und die sind gesund."], ["Ja, das Kind wächst im anderen Eileiter.", "Ein Kind wächst in der Gebärmutter."]], "Eierstöcke und Eileiter gibt es doppelt. Durch den freien Eileiter gelangt die Eizelle in die Gebärmutter.", "Wie viele Eierstöcke und Eileiter hat eine Frau?"),
	],
	jobs: ["Beschreibe den Weg einer Eizelle bis in die Gebärmutter!", "Vergleiche weibliche und männliche Organe: Welche haben ähnliche Aufgaben?"],
	starts: ["Die Eizelle reift im …", "Dann gelangt sie in den …", "In der Gebärmutter …"],
	topic: "Geschlechtsorgane und ihre Aufgaben",
	note: "Fachwörter sind weder peinlich noch Schimpfwörter.",
};

const cycleLesson: StudioLesson = {
	id: "bg5-zyklus-befruchtung",
	picture: cycle,
	explore: {
		kind: "slide",
		from: "Tag 1",
		to: "wieder Tag 1",
		label: "Tag im Zyklus",
		stops: [
			"*Tag 1*: Die Menstruation beginnt. Die alte Schleimhaut löst sich und wird mit etwas Blut ausgeschieden.",
			"Die *Schleimhaut* wird neu aufgebaut. Im Eierstock *reift eine Eizelle*.",
			"*Eisprung*, etwa in der Mitte: Die reife Eizelle gelangt in den Eileiter.",
			"Keine Befruchtung: Die Eizelle *geht zugrunde*.",
			"Die nächste *Menstruation* beginnt, und mit ihr ein *neuer Zyklus*.",
		],
		goal: 4,
	},
	finalLook: "2",
	hook: "Schieb den Zeiger durch einen Monat und beobachte *Schleimhaut* und *Eizelle*!",
	found: "Der *Zyklus* ist ein Kreislauf: Nach etwa 28 Tagen beginnt er von vorn.",
	pieces: [
		{
			title: "Etwa 28 Tage",
			text: "*Tag 1* ist der erste Tag der *Menstruation*. Der Zyklus kann auch *kürzer oder länger* sein, besonders in den ersten Jahren.",
			look: "1",
		},
		{
			title: "Wozu die Schleimhaut?",
			text: "Sie wird aufgebaut, damit sich eine *befruchtete Eizelle einnisten* kann. Kommt keine, wird sie *abgestoßen*: Das ist die Menstruation.",
			look: "3",
		},
		{
			title: "Zeugung und Befruchtung",
			text: "Beim *Geschlechtsverkehr* gelangen Spermienzellen in die Scheide. Sie schwimmen bis in den *Eileiter*. Dort *verschmelzen* die Zellkerne von Eizelle und Spermienzelle.",
			picture: gametes,
			look: "1",
			chips: [[c("mind", "im Eileiter", "Befruchtung"), c("plain", "→"), c("body", "in der Gebärmutter", "Einnistung")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Ein Zyklus ohne Befruchtung",
			"Ordne die vier Schritte.",
			[["s1", "zuerst", "body"], ["s2", "dann", "body"], ["s3", "etwa in der Mitte", "light"], ["s4", "am Ende", "body"]],
			[
				["Menstruation: Die Schleimhaut löst sich.", "s1", "Das ist Zyklustag 1."],
				["Schleimhaut wächst, eine Eizelle reift.", "s2", "Der Körper bereitet sich vor."],
				["Eisprung: Die Eizelle gelangt in den Eileiter.", "s3", "Etwa in der Mitte des Zyklus."],
				["Die Eizelle geht zugrunde, die nächste Menstruation folgt.", "s4", "Danach beginnt alles von vorn."],
			],
			"Der Kreislauf stimmt!",
		),
		spot(
			"Zwei Keimzellen",
			"Welche Zelle ist gemeint? Tippe sie an.",
			"0",
			[["ei", 470, 200, "große runde Zelle", 110], ["sperm", 146, 200, "kleine Zelle mit Schwanz", 40, 90]],
			[
				["Sie ist etwa *0,1 mm* groß, gerade noch sichtbar.", "ei", "Es ist die viel größere Zelle."],
				["Sie *bewegt sich* mit ihrem Schwanz.", "sperm", "Nur eine der beiden hat einen Schwanz."],
				["Sie reift im *Eierstock*.", "ei", "Der Name hilft."],
				["Sie entsteht in den *Hoden*.", "sperm", "In den Hoden entstehen Spermienzellen."],
			],
			"Groß und klein, beide werden gebraucht!",
			gametes,
		),
		place(
			"boxes",
			"Befruchtet oder nicht?",
			"Was geschieht danach? Ordne zu.",
			[["ja", "befruchtet", "plant"], ["nein", "nicht befruchtet", "tool"]],
			[
				["Die Eizelle teilt sich.", "ja", "Aus ihr entwickelt sich ein neues Lebewesen."],
				["Sie nistet sich in der Schleimhaut ein.", "ja", "Jetzt wird die Schleimhaut gebraucht."],
				["Die Menstruation bleibt aus.", "ja", "Eine Schwangerschaft hat begonnen."],
				["Die Eizelle geht zugrunde.", "nein", "Ohne Spermienzelle keine Befruchtung."],
				["Die Schleimhaut wird abgestoßen.", "nein", "Sie wird nicht gebraucht."],
				["Ein neuer Zyklus beginnt.", "nein", "Er startet mit der Menstruation."],
			],
			"Beide Wege verstanden!",
		),
	],
	tip: "Wo war die Eizelle nach dem Eisprung?",
	slips: ["Durch die Scheide schwimmen die Spermienzellen nur hindurch.", "Den Eierstock hat die Eizelle beim Eisprung verlassen."],
	practice: [
		type("t1", "Wie heißt der Moment, in dem die reife Eizelle in den *Eileiter* gelangt?", ["Eisprung", "der Eisprung"], "Er findet etwa in der Mitte des Zyklus statt.", "Ei + …"),
		tap("t2", "Was gehört zur *ersten Hälfte* des Zyklus?", ["Menstruation", "Schleimhaut wächst", "Eizelle geht zugrunde", "Eizelle reift"], [0, 1, 3], "Erst nach dem Eisprung kann die Eizelle zugrunde gehen.", "Drei Vorgänge liegen vor dem Eisprung."),
		tap("t3", "Worin unterscheidet sich die *Eizelle* von der Spermienzelle?", ["Sie ist viel größer.", "Sie hat keinen Schwanz.", "Sie hat keinen Zellkern.", "Es reift etwa eine im Monat."], [0, 1, 3], "Einen Zellkern haben beide. Die Kerne verschmelzen.", "Vergleiche Größe, Form und wie viele davon reifen."),
	],
	bonus: [
		type("calendar", "Lenas Menstruation beginnt am 3. Mai. Dieser Zyklus dauert bei ihr genau 28 Tage.\nAn welchem Tag beginnt die nächste Menstruation?", ["31. Mai", "31 Mai", "am 31. Mai", "31.5.", "31.05.", "31"], "Der 3. Mai ist Zyklustag 1, der 30. Mai ist Tag 28. Am 31. Mai beginnt ein neuer Zyklus. Oft kommt er ein paar Tage früher oder später.", "Der erste Tag der Menstruation ist der erste Zyklustag. Zähl 28 Tage weiter."),
		order("nest", "Spermienzellen sind in die Scheide gelangt, eine reife Eizelle ist im Eileiter.\nTipp an, was nacheinander geschieht.", ["Spermienzellen schwimmen durch die Gebärmutter.", "Eine davon dringt in die Eizelle ein.", "Die Zellkerne verschmelzen.", "Die befruchtete Eizelle teilt sich und wandert.", "Sie nistet sich in der Schleimhaut ein."], "Befruchtet wird im Eileiter, eingenistet wird in der Gebärmutter. Danach bleibt die Menstruation aus.", "Wo treffen sich die Zellen? Und wo wächst später das Kind?"),
	],
	jobs: ["Warum wird die Schleimhaut jeden Monat auf- und wieder abgebaut?", "Vergleiche Eizelle und Spermienzelle und erkläre, warum das sinnvoll ist!"],
	starts: ["Die Schleimhaut wird aufgebaut, damit …", "Kommt keine befruchtete Eizelle, …", "Dann beginnt …"],
	topic: "Zyklus und Befruchtung",
	note: "Tag 1 ist der erste Tag der Menstruation.",
};

const namesAt = (age: number): string => ["Bei *niemandem* hat die Pubertät begonnen.", "Bei *Mia* hat sie begonnen.", "Bei *Mia und Romy* hat sie begonnen.", "Bei *allen dreien* hat sie begonnen."][age];
const puberty: StudioLesson = {
	id: "bg5-pubertaet",
	picture: teens,
	explore: {
		kind: "finds",
		spots: [
			{ id: "groesse", x: 74, y: 78, r: 50, label: "Zeichen Messlatte", ask: "Wachstumsschub:", answer: "*Alle* werden in kurzer Zeit ein Stück größer." },
			{ id: "stimme", x: 74, y: 252, r: 50, label: "Zeichen Note", ask: "Stimmbruch:", answer: "Vor allem bei *Jungen* wird die Stimme deutlich tiefer." },
			{ id: "haut", x: 726, y: 78, r: 50, label: "Zeichen Tropfen", ask: "Haut und Schweiß:", answer: "Bei *allen* wird die Haut fettiger, und man schwitzt mehr." },
			{ id: "gefuehl", x: 726, y: 252, r: 50, label: "Zeichen Herz", ask: "Gefühle:", answer: "Stimmungen *wechseln schneller*. Die eigene Meinung wird wichtiger." },
		],
	},
	finalLook: "0 groesse stimme haut gefuehl",
	hook: "Was verändert sich, wenn man *erwachsen* wird? Tipp die vier Zeichen an!",
	found: "In der *Pubertät* verändern sich Körper *und* Gefühle.",
	pieces: [
		{
			title: "Der Körper wird geschlechtsreif",
			text: "Manches geschieht nur bei Mädchen oder nur bei Jungen. Vieles betrifft *alle*, etwa Wachstum und *Haare unter den Achseln*.",
			look: "0 groesse",
			chips: [
				[c("mind", "Brüste wachsen, erste Menstruation", "Mädchen"), c("water", "Bart wächst, erster Samenerguss", "Jungen")],
				[c("plant", "Haare im Schambereich, mehr Schweiß", "alle")],
			],
		},
		{
			title: "Jeder hat sein eigenes Tempo",
			text: "Meist beginnt die Pubertät *zwischen 9 und 14 Jahren*, bei Mädchen oft etwas früher. Früh oder spät: *Beides ist normal*.",
			picture: starts,
			look: "2",
		},
		{
			title: "Gut für dich sorgen",
			text: "Täglich *waschen*, frische *Kleidung*, bei Bedarf Deo. Binden, Tampons oder Menstruationstassen *regelmäßig wechseln*. Das schützt vor *Infektionen*.",
			picture: care,
		},
	],
	rounds: [
		place(
			"boxes",
			"Bei wem verändert sich was?",
			"Ordne die Veränderungen zu.",
			[["m", "bei Mädchen", "mind"], ["j", "bei Jungen", "water"], ["a", "bei allen", "plant"]],
			[
				["Die Brüste wachsen.", "m", "Das geschieht bei Mädchen."],
				["Die erste Menstruation kommt.", "m", "Eizellen reifen im Eierstock."],
				["Der erste Samenerguss", "j", "Spermienzellen entstehen in den Hoden."],
				["Ein Bart wächst.", "j", "Das geschieht bei Jungen."],
				["Wachstumsschub", "a", "Alle werden größer."],
				["Mehr Schweiß und fettigere Haut", "a", "Darum wird Körperpflege wichtiger."],
				["Stimmungen wechseln schneller.", "a", "Gefühle verändern sich bei allen."],
			],
			"Vieles haben alle gemeinsam!",
		),
		tune(
			"Drei Kinder, drei Zeitpunkte",
			"Ein *Beispiel*: Der Balken zeigt, ab wann die Pubertät begonnen hat. Stell das Alter ein.",
			[{ id: "s", label: "Alter", stops: AGES.map((a) => `${a} Jahre`), slider: true }],
			[1],
			([i]) => `Mit ${AGES[i]} Jahren: ${namesAt(i)}`,
			[
				["Bei *zweien* hat die Pubertät begonnen, bei einem noch nicht.", ([i]) => i === 2, "Zwei Balken müssen zu sehen sein."],
				["Bei *niemandem* hat sie begonnen.", ([i]) => i === 0, "Kein Balken darf zu sehen sein."],
				["Bei *allen dreien* hat sie begonnen.", ([i]) => i === 3, "Drei Balken müssen zu sehen sein."],
			],
			"Früher oder später: alles normal!",
			{ picture: starts, look: ([i]) => String(i) },
		),
		talk(
			"Mia macht sich Sorgen",
			"Was antwortest du ihr? Wähle aus.",
			"mia",
			"romy",
			[
				["Meine Freundin hat schon ihre Menstruation, ich noch nicht. Stimmt etwas nicht mit mir?", [["Doch, alles gut. Der Zeitpunkt ist bei jeder anders.", "", true], ["Du bist zu spät dran.", "Ein *zu spät* gibt es hier nicht. Tempo und Zeitpunkt sind verschieden."], ["Dann bekommst du sie nie.", "Das macht nur Angst und stimmt nicht."]]],
				["Und manchmal bin ich ohne Grund traurig oder wütend.", [["Das geht vielen so. Auch Gefühle verändern sich.", "", true], ["Reiß dich einfach zusammen.", "Das hilft Mia nicht. Wechselnde Stimmungen gehören dazu."]]],
				["Mit wem kann ich darüber reden?", [["Mit jemandem, dem du vertraust.", "", true], ["Am besten mit niemandem.", "Reden hilft! Such eine Person, der du vertraust."]]],
			],
			"Danke, jetzt geht es mir besser!",
			"Du hast Mia gut geholfen!",
		),
	],
	tip: "Eine Veränderung muss wirklich *beide* betreffen.",
	slips: ["Der Stimmbruch ist vor allem bei Jungen deutlich.", "Eine Menstruation bekommen nur Mädchen."],
	practice: [
		tap("t1", "Was betrifft in der Pubertät *alle*?", ["Wachstumsschub", "Haare unter den Achseln", "Menstruation", "mehr Schweiß"], [0, 1, 3], "Die Menstruation gibt es bei Mädchen.", "Drei der vier sind richtig."),
		type("t2", "Wie heißt es, wenn die *Stimme* deutlich tiefer wird?", ["Stimmbruch", "der Stimmbruch"], "Er ist vor allem bei Jungen ausgeprägt.", "Stimm + …"),
		tap("t3", "Welche *Maßnahmen* helfen in der Pubertät?", ["täglich waschen", "frische Kleidung", "Binden regelmäßig wechseln", "weniger trinken"], [0, 1, 2], "Trinken bleibt wichtig, gerade wenn du schwitzt.", "Man schwitzt mehr. Welche Idee wäre dann sogar schlecht?"),
	],
	bonus: [
		choice("spurt", "Mias Größe an jedem Geburtstag:\n10 Jahre: 140 cm\n11 Jahre: 146 cm\n12 Jahre: 154 cm\n13 Jahre: 160 cm\n14 Jahre: 163 cm\nWann ist sie am schnellsten gewachsen?", "zwischen 11 und 12 Jahren", [["zwischen 10 und 11 Jahren", "Da sind 6 cm dazugekommen. Es gibt ein Jahr mit mehr."], ["zwischen 12 und 13 Jahren", "Auch da sind es 6 cm. In einem anderen Jahr sind es mehr."], ["zwischen 13 und 14 Jahren", "Da ist sie am größten, aber es kommen nur 3 cm dazu."]], "Von 146 cm auf 154 cm sind es 8 cm in einem Jahr: Das ist ihr Wachstumsschub. Bei anderen kommt er früher oder später.", "Rechne aus, wie viele Zentimeter in jedem Jahr dazukommen."),
		choice("twins", "Lea und Jan sind Zwillinge. Mit 12 ist Lea 5 cm größer als Jan. Mit 16 ist Jan 9 cm größer als Lea.\nWas ist die wahrscheinlichste Erklärung?", "Leas Wachstumsschub kam früher als Jans.", [["Jan hat mit 12 zu wenig gegessen.", "Dafür gibt es keinen Hinweis."], ["Jungen wachsen erst ab 12 Jahren.", "Alle Kinder wachsen von Geburt an."], ["Lea ist nach 12 wieder geschrumpft.", "Jugendliche schrumpfen nicht. Jan hat sie überholt."]], "Bei Mädchen beginnt die Pubertät meist etwas früher, und mit ihr der Wachstumsschub. Jan holt später auf.", "Bei wem beginnt die Pubertät meist früher? Was gehört dazu?"),
	],
	jobs: ["Warum wird Hygiene wichtiger? Nenne drei Maßnahmen!", "Lea ist zwölf und macht sich Sorgen. Was antwortest du ihr?"],
	starts: ["In der Pubertät schwitzt man …", "Darum sollte man …", "Das schützt vor …"],
	topic: "Der Körper wird erwachsen",
	note: "Jeder hat sein eigenes Tempo. Das ist normal.",
};

const WHO = ["Die *beste Freundin*", "Der *Mitschüler*", "Die *fremde Person*"];
const myBody: StudioLesson = {
	id: "bg5-mein-koerper",
	picture: zones,
	explore: {
		kind: "tune",
		controls: [{ id: "w", label: "Wer?", stops: ["Freundin", "Mitschüler", "fremd"] }, { id: "d", label: "Abstand", stops: ["weit", "mittel", "nah"] }],
		start: [2, 2],
		read: ([w, d]) => (feelsGood(w, d) ? `${WHO[w]}, ${["weit weg", "mit etwas Abstand", "ganz nah"][d]}: Für Romy ist das *in Ordnung*.` : `${WHO[w]} ist *zu nah*. Romy fühlt sich unwohl und darf Nein sagen.`),
		goal: ([w, d]) => feelsGood(w, d),
	},
	finalLook: "w0 d2",
	hook: "Die fremde Person steht *zu nah*. Ändere etwas, bis Romy sich wohlfühlt!",
	found: "*Du bestimmst*, wer dir wie nahekommt.",
	pieces: [
		{
			title: "Dein persönlicher Abstand",
			text: "Er heißt *Individualdistanz*. Ganz nah dürfen nur *sehr vertraute* Menschen, und auch sie nur, *wenn du es willst*.",
			look: "w1 d1",
		},
		{
			title: "Dein Intimbereich",
			text: "*Geschlechtsorgane, Po und bei Mädchen die Brust*: Niemand darf dich dort gegen deinen Willen berühren oder *Bilder* davon verlangen. Nähe braucht das *Ja aller*.",
			look: "w2 d0",
		},
		{
			title: "Gute und schlechte Geheimnisse",
			text: "Gute machen *Freude*. Schlechte machen *Angst oder Bauchweh*: Die darfst du *immer weitererzählen*. Das ist kein Petzen. *Schuld hat nie das Kind.*",
			picture: secrets,
		},
	],
	rounds: [
		place(
			"boxes",
			"In Ordnung oder Grenze verletzt?",
			"Ordne die Situationen zu.",
			[["ja", "alle sind einverstanden", "plant"], ["nein", "Grenze verletzt: Hilfe holen!", "body"]],
			[
				["Zwei Freundinnen umarmen sich, beide wollen es.", "ja", "Beide sagen Ja."],
				["Dein Vater fragt, ob er dich trösten darf. Du sagst Ja.", "ja", "Gefragt und einverstanden."],
				["Die Ärztin untersucht deinen Bauch und erklärt alles. Deine Mutter ist dabei.", "ja", "Eine nötige Untersuchung, gut erklärt."],
				["Ein Mitschüler fasst dir gegen deinen Willen an den Po.", "nein", "Der Po gehört zum Intimbereich."],
				["Jemand im Chat will Nacktfotos von dir.", "nein", "Das ist ein Übergriff. Nichts schicken!"],
				["Ein Bekannter verlangt ein Geheimnis, das dir Angst macht.", "nein", "Schlechte Geheimnisse darfst du erzählen."],
			],
			"Du erkennst Grenzen!",
		),
		spot(
			"Vier Schritte, die helfen",
			"Welcher Schritt ist gemeint? Tippe ihn an.",
			"0",
			[["ernst", 100, 170, "Herz mit Ausrufezeichen", 74], ["nein", 300, 178, "Schild mit Nein", 74], ["weg", 500, 180, "Kind geht weg", 74], ["ruf", 700, 168, "Telefon", 74]],
			[
				["Ein komisches Gefühl ist ein *Warnsignal*.", "ernst", "Es beginnt bei deinem Gefühl."],
				["Sag laut und deutlich: *„Hör auf!“*", "nein", "Gesucht ist das Schild."],
				["Bring *Abstand* zwischen dich und die Person.", "weg", "Wer macht sich auf den Weg?"],
				["Hier hört dir jemand zu, *kostenlos und anonym*.", "ruf", "Die Nummer gegen Kummer: 116 111."],
			],
			"Merk dir die vier Schritte!",
			help,
		),
		talk(
			"Tim braucht Rat",
			"Was rätst du ihm? Wähle aus.",
			"tim",
			"malik",
			[
				["Jemand im Chat will ein Nacktfoto von mir. Er sagt, das bleibt geheim.", [["Schick nichts! Zeig die Nachricht einem Erwachsenen.", "", true], ["Schick eins, dann hört er auf.", "Nein, dann wird es meist schlimmer. Schick nie so ein Foto."], ["Behalte es für dich.", "Das ist ein *schlechtes Geheimnis*. Hol Hilfe!"]]],
				["Aber ich habe ihm zuerst geantwortet. Bin ich schuld?", [["Nein. Schuld hat nie das Kind.", "", true], ["Ja, ein bisschen schon.", "Nein! Schuld hat immer, wer die Grenze verletzt."]]],
				["Und wenn ich mich zu Hause nicht traue?", [["Ruf die Nummer gegen Kummer an: 116 111.", "", true], ["Dann warte erst einmal ab.", "Nicht warten. Bei 116 111 hilft man dir kostenlos und anonym."]]],
			],
			"Danke. Ich hole mir jetzt Hilfe.",
			"Hilfe holen ist mutig!",
		),
	],
	tip: "Was macht dieses Geheimnis mit dir?",
	slips: ["Auch Erwachsene dürfen das nicht verlangen.", "Nicht warten: Hol gleich Hilfe."],
	practice: [
		tap("t1", "Was hilft, wenn sich eine Berührung *falsch* anfühlt?", ["Nein sagen", "weggehen", "schweigen", "Hilfe holen"], [0, 1, 3], "Erzähl es einer Person, der du vertraust.", "Eines davon hilft nicht."),
		choice("t2", "Welches Geheimnis ist ein *gutes*?", "Das Geschenk für Papas Geburtstag", [["Eine Drohung, von der niemand wissen soll", "Das macht Angst."], ["Eine Berührung, über die du nicht reden darfst", "Das ist ein schlechtes Geheimnis."]], "Gute Geheimnisse machen Freude.", "Es macht Freude."),
		type("t3", "Unter welcher Nummer erreichst du die *Nummer gegen Kummer*?", ["116 111", "116111"], "Sie ist kostenlos und anonym.", "Die Nummer hat sechs Ziffern und beginnt mit 116."),
	],
	bonus: [
		choice("c1", "Du hast Ja zu einer Umarmung gesagt. Jetzt willst du sie *nicht mehr*. Was gilt?", "Du darfst jederzeit Nein sagen.", [["Gesagt ist gesagt.", "Du darfst deine Meinung immer ändern."], ["Du musst erst einen Grund nennen.", "Ein Nein genügt."]], "Nähe braucht das Ja aller, und zwar die ganze Zeit.", "Nähe braucht das Ja von allen. Gilt ein Ja für immer?"),
		choice("friend", "Deine Freundin erzählt dir: Ihr Trainer fasst sie an, obwohl sie das nicht will. Du sollst es niemandem sagen.\nWas ist richtig?", "Ich gehe mit ihr zu einer Vertrauensperson.", [["Ich schweige, versprochen ist versprochen.", "Ein Geheimnis, das Angst macht, darfst du immer weitererzählen."], ["Ich rede allein mit dem Trainer.", "Das ist keine Aufgabe für Kinder. Holt euch Erwachsene dazu."], ["Ich rate ihr, einfach nicht mehr hinzugehen.", "Dann bleibt sie mit der Sache allein. Sie braucht Hilfe."]], "Glaub ihr und sag ihr, dass sie keine Schuld hat. Hilfe holen ist kein Petzen. Auch unter 116 111 hört euch jemand zu.", "Ist das ein gutes oder ein schlechtes Geheimnis? Wer kann wirklich helfen?"),
	],
	jobs: ["Erkläre den Unterschied zwischen gutem und schlechtem Geheimnis!", "Eine Freundin wird gegen ihren Willen angefasst. Was rätst du ihr?"],
	starts: ["Ein gutes Geheimnis …", "Ein schlechtes Geheimnis …", "Dann hole ich …"],
	topic: "Nähe, Grenzen und Hilfe",
	note: "Mein Körper gehört mir. Hilfe: 116 111.",
};

export const GROWING = [organsLesson, cycleLesson, puberty, myBody];
