// Lernbereich 4: Greece, its cities, its culture and the way to democracy.
import {
	assembly, athensWay, colonies, deciders, fighters, gallery, games, greekMap, leaving, legacy, lots, parthenon, persianWars, polis, rule, shards, theatre, twoKinds,
} from "../scenes/greece";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, place, spot, talk, tap, tune, type } from "./make";

const cityState: StudioLesson = {
	id: "g6-polis",
	picture: polis,
	explore: {
		kind: "finds",
		spots: [
			{ id: "burg", x: 212, y: 96, r: 62, w: 100, label: "Felsen mit Tempel", ask: "Oben auf dem Felsen:", answer: "die *Akropolis*, der Burgberg mit den Tempeln der Schutzgötter." },
			{ id: "markt", x: 460, y: 232, r: 62, w: 98, label: "Platz mit Säulenhalle und Stand", ask: "Der Platz mit der Halle:", answer: "die *Agora*. Hier wird gehandelt und beraten." },
			{ id: "land", x: 704, y: 250, r: 52, w: 92, label: "grüne Reihen und Bäume", ask: "Felder und Ölbäume:", answer: "Auch das *Umland* gehört zur Polis. Es ernährt die Stadt." },
			{ id: "hafen", x: 660, y: 350, r: 44, w: 100, label: "Bucht mit Schiff", ask: "Die Bucht:", answer: "der *Hafen*. Übers Meer kommt man leichter weg als über die Berge." },
			{ id: "heer", x: 74, y: 340, r: 56, label: "Mann mit Helm und Schild", ask: "Der Mann mit dem Schild:", answer: "Jede Polis hat ein *eigenes Heer*, eigene Gesetze und eigene Münzen." },
		],
	},
	finalLook: "0 burg markt land hafen heer",
	hook: "Diese Stadt ist ein *eigener Staat*! Finde heraus, was alles dazugehört.",
	found: "Eine *Polis* ist ein Stadtstaat: Stadt *und* Umland, mit eigenen Gesetzen.",
	pieces: [
		{
			title: "Berge trennen, das Meer verbindet",
			text: "Hohe *Gebirge* teilen Griechenland in kleine Ebenen. Übers *Meer* reist man leicht. So entstanden Hunderte *Poleis*. Das ist die Mehrzahl von Polis.",
			picture: greekMap,
			look: "0 meer",
		},
		{
			title: "Große und kleine Poleis",
			text: "*Athen* und *Sparta* waren die größten. Die meisten Poleis hatten nur wenige Tausend Einwohner. *Bürger* waren nur freie Männer der Polis.",
			picture: greekMap,
			look: "staedte",
		},
		{
			title: "Trotzdem ein Volk",
			text: "Die Poleis führten oft Krieg gegeneinander. Doch alle Griechen, die *Hellenen*, hatten *Sprache, Schrift und Götter* gemeinsam. Mit ihnen beginnt die *Antike*. Sie dauert bis etwa 500 n. Chr.",
			look: "0 burg markt",
		},
	],
	rounds: [
		place(
			"boxes",
			"Ablesen oder folgern?",
			"Sieh dir die Karte an. Was *siehst* du, was *schließt* du daraus?",
			[["k", "sehe ich auf der Karte", "earth"], ["f", "schließe ich daraus", "people"]],
			[
				["Überall im Land stehen Berge.", "k", "Du siehst sie direkt: Es sind die braunen Zacken."],
				["Die Küste hat viele Buchten.", "k", "Fahr mit dem Finger an der Küste entlang!"],
				["In der Ägäis liegen viele Inseln.", "k", "Zähl sie auf der Karte!"],
				["Jede Ebene bildete ihre eigene Gemeinschaft.", "f", "Gemeinschaften zeigt diese Karte nicht. Du schließt es aus den Bergen dazwischen."],
				["Man reiste lieber mit dem Schiff.", "f", "Reisen zeigt diese Karte nicht. Du schließt es aus Bergen und Meer."],
			],
			"Erst ablesen, dann folgern!",
			greekMap,
			"0 name",
		),
		place(
			"boxes",
			"Was trennt, was verbindet?",
			"Hunderte Staaten und doch ein Volk. Ordne zu.",
			[["t", "trennt die Poleis", "fire"], ["v", "verbindet alle Griechen", "water"]],
			[
				["eigene Gesetze", "t", "In jeder Polis galten andere Regeln."],
				["ein eigenes Heer", "t", "Damit kämpften sie oft sogar gegeneinander."],
				["die griechische Sprache", "v", "Alle konnten miteinander reden."],
				["Götter wie Zeus und Athene", "v", "Überall verehrte man dieselben Götter."],
				["die Spiele in Olympia", "v", "Dort trafen sich Griechen aus vielen Poleis."],
			],
			"Viele Staaten, eine Kultur!",
		),
		talk(
			"Streit auf dem Weg nach Olympia",
			"Das Gespräch ist erfunden. Ein Krieger aus *Sparta* trifft dich.",
			"hoplite",
			"frida",
			[
				["Ich bin Spartaner, kein Athener!", [["Stimmt, Sparta ist eine eigene Polis.", "", true], ["Beides ist doch dieselbe Stadt.", "Sparta und Athen lagen weit auseinander und waren eigene Staaten."], ["Dann bist du Römer.", "Sparta lag in Griechenland."]]],
				["Aber Hellene bin ich trotzdem.", [["Ja, ihr sprecht alle Griechisch und verehrt Zeus.", "", true], ["Das geht nicht.", "Doch: Er gehört zu einer Polis und zum griechischen Volk."], ["Hellene heißt Soldat.", "Hellenen nannten sich alle Griechen."]]],
				["Und warum haben wir keinen gemeinsamen König?", [["Berge und Meer trennen euch. Jede Ebene regelt sich selbst.", "", true], ["Weil die Ägypter es verboten haben.", "Ägypten hatte damit nichts zu tun."], ["Weil es keine Könige gab.", "Sparta hatte sogar zwei Könige."]]],
			],
			"Gut erklärt. Und jetzt weiter nach Olympia!",
			"Polis und Hellenen: Du kennst den Unterschied.",
		),
	],
	tip: "Gehört nur die Stadt dazu oder noch mehr?",
	practice: [
		type("t1", "Wie heißt der *Burgberg* mit den Tempeln?", ["Akropolis", "die Akropolis"], "Akropolis bedeutet Oberstadt.", "Das Wort beginnt mit A und endet mit -polis."),
		tap("t2", "Was hatte jede *Polis* für sich allein?", ["eigene Gesetze", "eigene Götter", "eigenes Heer", "eigene Münzen", "eigene Sprache"], [0, 2, 3], "Götter und Sprache hatten alle Griechen gemeinsam.", "Was braucht ein Staat, um selbst zu bestimmen?"),
		choice("c1", "Was geschah auf der *Agora*?", "Man handelte und beriet sich.", [["Man opferte im größten Tempel der Stadt.", "Die Haupttempel standen auf der Akropolis."], ["Man baute Schiffe.", "Schiffe baute man am Wasser."]], "Die Agora war Marktplatz und Treffpunkt zugleich.", "Agora ist der große Platz mitten in der Stadt."),
	],
	bonus: [
		choice("b1", "Stell dir vor: Griechenland wäre eine einzige große, flache Ebene mit einem breiten Fluss, wie Ägypten.\nWas wäre dann *wahrscheinlicher* gewesen?", "ein großes Reich mit einem Herrscher", [["noch mehr kleine Poleis", "Was hat die vielen Poleis denn voneinander getrennt?"], ["gar keine Städte", "Auch in Ebenen entstehen Städte."], ["ein Volk von Seefahrern", "Dafür braucht man Küsten, keinen Fluss durch eine Ebene."]], "Ohne Berge und Buchten lässt sich ein Land leichter von einem Ort aus regieren. Sicher ist das nicht, aber die Landschaft macht manches wahrscheinlicher.", "Denk an die Landschaft in Ägypten und wer dort herrschte."),
		tap("b2", "Von diesen Wörtern enthalten *zwei* das griechische Wort Polis.\nWelche sind es?", ["Politik", "Polster", "Metropole", "Polen"], [0, 2], "Politik betrifft die Angelegenheiten der Polis. Metropole heißt wörtlich Mutterstadt. Polster und Polen klingen nur ähnlich.", "Welche Wörter haben etwas mit Stadt oder Staat zu tun?"),
	],
	jobs: ["Erkläre den Begriff Polis mit drei Merkmalen.", "Viele Poleis, ein Volk. Wie passt das zusammen?"],
	starts: ["Eine Polis war …", "Sie hatte eigene …", "Alle Griechen hatten …"],
	topic: "Stadtstaaten zwischen Bergen und Meer",
	note: "Eine Polis: Akropolis, Agora, Umland und Hafen.",
};

const colonists: StudioLesson = {
	id: "g6-kolonisation",
	picture: colonies,
	explore: {
		kind: "choose",
		options: [
			{ text: "Massalia", say: "Weit im Westen gründen Griechen *Massalia*. Heute heißt die Stadt *Marseille* und liegt in Frankreich." },
			{ text: "Neapolis", say: "*Neapolis* bedeutet neue Stadt. Heute sagen wir *Neapel*." },
			{ text: "Syrakus", say: "Auf Sizilien wächst *Syrakus* zu einer der größten griechischen Städte." },
			{ text: "Byzantion", say: "Am Weg zum Schwarzen Meer entsteht *Byzantion*. Heute ist das *Istanbul* in der Türkei." },
		],
	},
	finalLook: "5",
	hook: "Diese Städte kennst du vielleicht aus dem Urlaub. *Griechen* haben sie gegründet! Probier sie aus.",
	found: "Von etwa 750 bis 550 v. Chr. gründeten Griechen *Tochterstädte* rund ums Mittelmeer.",
	pieces: [
		{
			title: "Warum gingen sie fort?",
			text: "Die Bevölkerung wuchs, aber *fruchtbares Land* war knapp. Andere hofften auf *Handel* oder mussten nach *Streit* gehen. Diese Auswanderung heißt *griechische Kolonisation*.",
			look: "5",
			chips: [[c("land", "zu wenig Land"), c("sun", "Handel"), c("fire", "Streit")]],
		},
		{
			title: "Und wer lebte schon dort?",
			text: "Die Siedler brachten Sprache, Götter und Waren mit. Für die *Einheimischen* bedeutete das oft Austausch, manchmal aber auch *Vertreibung und Krieg*.",
			look: "3",
		},
		{
			title: "Damals und heute",
			text: "Auch heute verlassen Menschen ihre Heimat: wegen Arbeit, Krieg oder Armut. Sie ziehen aber in *bestehende Staaten* mit Gesetzen und Rechten. Die Griechen gründeten *eigene Städte*.",
			picture: leaving,
		},
	],
	rounds: [
		place(
			"steps",
			"Eine Stadt wird gegründet",
			"Ordne die Reise der Siedler.",
			[["s1", "zuerst", "earth"], ["s2", "dann", "people"], ["s3", "danach", "water"], ["s4", "später", "land"], ["s5", "zuletzt", "law"]],
			[
				["In der Heimat wird das Land knapp.", "s1", "Am Anfang steht der Grund."],
				["Die Gruppe fragt das Orakel in Delphi um Rat.", "s2", "Rat holte man sich vor der Abfahrt."],
				["Ein Anführer segelt mit der Gruppe los.", "s3", "Erst nach dem Rat ging es aufs Meer."],
				["An der fremden Küste baut sie eine Stadt.", "s4", "Dafür muss man erst einmal ankommen."],
				["Die Tochterstadt regiert sich selbst.", "s5", "Selbstständig wurde sie erst nach einiger Zeit."],
			],
			"Eine neue Polis ist entstanden!",
		),
		place(
			"boxes",
			"Damals, heute oder beides?",
			"Vergleiche griechische Siedler mit Menschen, die heute auswandern.",
			[["d", "nur damals", "earth"], ["h", "nur heute", "water"], ["b", "damals und heute", "people"]],
			[
				["Man fragt ein Orakel.", "d", "Das Orakel gehört zur Religion der Griechen."],
				["Eine Gruppe gründet eine eigene Stadt.", "d", "Heute zieht man in bestehende Städte."],
				["Man kann Asyl beantragen.", "h", "Dieses Recht gibt es erst in modernen Staaten."],
				["Man hofft auf ein besseres Leben.", "b", "Diese Hoffnung ist sehr alt."],
				["Sprache und Rezepte reisen mit.", "b", "Bräuche nimmt man überallhin mit."],
			],
			"Ähnliche Gründe, andere Bedingungen!",
		),
		talk(
			"Ein Gespräch von heute",
			"Die Sanitäterin ist als Kind nach Bayern gekommen. Frag *freundlich* nach.",
			"nurse",
			"levent",
			[
				["Ich war zehn, als wir hierherzogen.", [["Magst du erzählen, warum ihr gegangen seid?", "", true], ["Wann gehst du wieder?", "Das klingt, als wäre sie hier nicht willkommen."], ["Du sprichst aber komisch.", "Das verletzt. Frag lieber nach ihrer Geschichte."]]],
				["In meiner Heimat war Krieg. Hier gab es Sicherheit.", [["Das ist anders als bei den Griechen. Die gründeten eigene Städte.", "", true], ["Dann habt ihr hier eine Stadt gegründet?", "Heute zieht man in einen Staat, den es schon gibt."], ["Dann warst du Griechin.", "Sie erzählt von heute, nicht von der Antike."]]],
				["Meine Lieblingsrezepte habe ich mitgebracht!", [["Wie die Griechen: Die nahmen auch ihre Bräuche mit.", "", true], ["Das durfte man früher nicht.", "Doch, Siedler brachten Sprache, Götter und Bräuche mit."], ["Rezepte sind keine Geschichte.", "Auch Essen erzählt von Herkunft."]]],
			],
			"Stimmt! Soll ich dir eins aufschreiben?",
			"Gut verglichen und dabei höflich geblieben!",
		),
	],
	tip: "Was fehlte vielen Griechen in ihrer Heimat?",
	practice: [
		type("t1", "Welche heutige Stadt in Frankreich gründeten Griechen als *Massalia*?", ["Marseille", "Marseile", "Marsaille"], "Massalia ist eine der ältesten Städte Frankreichs.", "Die beiden Namen klingen ähnlich."),
		tap("t2", "Warum *wanderten* viele Griechen aus?", ["Land war knapp.", "Rom befahl es.", "Sie wollten Handel treiben.", "Es gab Streit in der Polis."], [0, 2, 3], "Landmangel, Handel und Streit waren die häufigsten Gründe.", "Rom war damals noch ganz klein."),
		choice("c1", "Was war eine griechische *Tochterstadt*?", "eine neue, bald selbstständige Polis", [["eine Stadt nur für Mädchen", "Tochter meint hier: Sie stammt von einer Mutterstadt ab."], ["ein Stadtteil von Athen für neue Bewohner", "Tochterstädte lagen weit weg, zum Beispiel auf Sizilien."]], "Mit der Mutterstadt blieb sie durch Handel und Götter verbunden.", "Eine Tochter wird erwachsen und selbstständig."),
	],
	bonus: [
		tap("b1", "Du siehst alte Städtenamen auf einer Karte: Neapolis, Augusta, Tripolis, Manching.\nWelche *zwei* klingen nach einer griechischen Stadt?", ["Neapolis", "Augusta", "Tripolis", "Manching"], [0, 2], "In beiden steckt das griechische Wort Polis. Neapolis heißt neue Stadt, Tripolis drei Städte.", "Welches griechische Wort für Stadt steckt in den Namen?"),
		choice("b2", "Einer schreibt vor 2700 Jahren: „Wir fanden gutes, leeres Land und bauten unsere Stadt.“\nForschende finden dort unter der griechischen Schicht verbrannte Hütten.\nWas schließt du?", "Das Land war wohl nicht leer.", [["Der Siedler sagt sicher die Wahrheit.", "Vergleiche seinen Satz mit den Funden."], ["Die Griechen haben ihre eigene Stadt verbrannt.", "Die Hütten liegen unter der griechischen Schicht, sind also älter."], ["Dort hat nie jemand gelebt.", "Hütten baut niemand ohne Menschen."]], "Tiefer heißt älter: Vor den Griechen lebten dort andere. Ob die Siedler das Feuer legten, beweist der Fund nicht. Aber leer war das Land nicht.", "Was liegt tiefer, und was heißt das?"),
	],
	jobs: ["Nenne zwei Gründe für die Kolonisation und eine Stadt.", "Vergleiche die Siedler mit Menschen, die heute auswandern."],
	starts: ["Viele Griechen gingen, weil …", "Gemeinsam ist …", "Anders ist …"],
	topic: "Von Massalia bis Byzantion",
	note: "Vier Städte, von Griechen gegründet.",
};

const olympia: StudioLesson = {
	id: "g6-kultur-griechen",
	picture: games,
	explore: {
		kind: "finds",
		spots: [
			{ id: "tempel", x: 340, y: 126, r: 60, w: 160, label: "großes Gebäude mit Säulen und goldener Figur", ask: "Das große Gebäude:", answer: "der Tempel des *Zeus*. Die Spiele sind ein *Fest für ihn*." },
			{ id: "lauf", x: 206, y: 300, r: 62, w: 100, label: "zwei junge Männer auf der Bahn", ask: "Auf der Bahn:", answer: "*Wettlauf*! Dazu Ringen, Faustkampf, Wagenrennen und Fünfkampf." },
			{ id: "kranz", x: 462, y: 238, r: 46, label: "Zweige in der Hand des Kampfrichters", ask: "In der Hand des Richters:", answer: "der *Olivenkranz* für den Sieger. Gold gibt es keines." },
			{ id: "zaun", x: 748, y: 300, r: 60, label: "Frau hinter dem Zaun", ask: "Hinter dem Zaun:", answer: "*Verheiratete Frauen* dürfen nicht einmal zuschauen." },
		],
	},
	finalLook: "0 tempel lauf kranz zaun",
	hook: "Der Startruf fällt! Schau dich in *Olympia* um: Für wen ist das Fest, und wer fehlt?",
	found: "Seit *776 v. Chr.*, so sagten die Griechen: alle vier Jahre Spiele für *Zeus*.",
	pieces: [
		{
			title: "Wer durfte mitmachen?",
			text: "Nur *freie griechische Männer*. Frauen, Sklaven und Fremde waren ausgeschlossen. Während der Spiele sollte *Friede* gelten, damit alle sicher anreisen konnten.",
			look: "0 lauf zaun",
		},
		{
			title: "Theater für einen Gott",
			text: "Bei Festen für den Gott *Dionysos* entstand in Athen das *Theater*. Tragödien erzählten von Schuld, Komödien verspotteten Politiker. Alle Rollen spielten *Männer mit Masken*.",
			picture: theatre,
		},
		{
			title: "Griechisch in deinem Alltag",
			text: "*Theater, Politik, Mathematik* und *Alphabet* sind griechische Wörter. Seit *1896* gibt es wieder Olympische Spiele. Und am Münchner *Königsplatz* stehen griechische Säulen.",
			picture: legacy,
			look: "saeulen theater mathe spiele politik",
		},
	],
	rounds: [
		spot(
			"Spurensuche in der Stadt",
			"Tipp auf das, was von den Griechen kommt.",
			"0",
			[["saeulen", 170, 224, "Gebäude mit Säulen", 66, 110], ["theater", 440, 190, "Gebäude mit zwei Gesichtern", 60, 78], ["mathe", 662, 212, "Tafel mit einem Dreieck", 58, 90], ["spiele", 300, 326, "Kind mit einer Flamme", 60], ["politik", 566, 338, "Schild am Straßenrand", 44, 84]],
			[
				["Alle vier Jahre brennt ihre *Flamme*.", "spiele", "Was entzündet man heute in Olympia?"],
				["Lachende und weinende *Masken* erinnern an Athen.", "theater", "Wo treten Schauspieler auf?"],
				["In diesem Wort steckt die *Polis*.", "politik", "Wer gewählt wird, macht Politik."],
				["*Alpha* und *Beta* stehen noch heute an der Tafel.", "mathe", "So heißen dort auch Winkel."],
			],
			"Die Griechen sind überall!",
			legacy,
		),
		place(
			"boxes",
			"Olympia damals und heute",
			"Was gilt wann?",
			[["d", "nur damals", "earth"], ["h", "nur heute", "water"], ["b", "damals und heute", "sun"]],
			[
				["Die Spiele sind ein Gottesdienst für Zeus.", "d", "Heute haben die Spiele keinen religiösen Zweck."],
				["Nur griechische Männer starten.", "d", "Heute kommen Menschen aus aller Welt."],
				["Frauen gewinnen Medaillen.", "h", "In der Antike durften sie nicht antreten."],
				["Es gibt Gold, Silber und Bronze.", "h", "In Olympia gab es nur einen Kranz für den Sieger."],
				["Alle vier Jahre ist es so weit.", "b", "Den Abstand hat man übernommen."],
			],
			"Alter Name, neue Regeln!",
		),
		mark(
			"notes",
			"Wort-Detektiv",
			"Welche vier Wörter kommen aus dem *Griechischen*?",
			[
				["Demokratie", "Es bedeutet Herrschaft des Volkes.", true],
				["Alphabet", "Alpha und Beta sind die ersten Buchstaben.", true],
				["Mathematik", "Das Wort hängt mit Lernen zusammen.", true],
				["Szene", "Skene hieß das Bühnenhaus im Theater.", true],
				["Fenster", "Das ist lateinisch: fenestra."],
				["Mauer", "Auch das ist lateinisch: murus."],
			],
			"Vier Treffer aus dem alten Griechenland!",
		),
	],
	tip: "Welchem Gott war der große Tempel in Olympia geweiht?",
	practice: [
		type("t1", "Seit welchem Jahr *v. Chr.* gab es nach griechischer Überlieferung Spiele in Olympia?", ["776", "776 v. Chr.", "seit 776"], "Von diesem Jahr an zählten die Griechen sogar ihre Zeit.", "Zwei gleiche Ziffern, dann eine 6."),
		choice("c1", "Was bekam ein Sieger in *Olympia*?", "einen Kranz aus Olivenzweigen", [["eine Medaille aus Gold, Silber oder Bronze", "Medaillen gibt es erst bei den Spielen von heute."], ["ein eigenes Königreich", "Er bekam Ruhm in seiner Polis, aber kein Reich."]], "Der Kranz war wenig wert, der Ruhm dafür riesig.", "Er wuchs an einem Baum."),
		tap("t2", "Wer durfte in Olympia *nicht* antreten?", ["Frauen", "freie griechische Männer", "Sklaven", "Nichtgriechen"], [0, 2, 3], "Nur freie griechische Männer durften kämpfen.", "Nur eine einzige Gruppe war zugelassen."),
	],
	bonus: [
		type("b1", "Die ersten Spiele fanden 776 v. Chr. statt.\nDanach gab es sie alle vier Jahre.\nIn welchem Jahr v. Chr. fanden die *vierten* Spiele statt?", ["764", "764 v. Chr."], "776, 772, 768, 764: Vor Christi Geburt wird die Zahl kleiner. Zwischen den ersten und den vierten Spielen liegen drei Abstände.", "Zähle rückwärts und achte auf die Zahl der Abstände."),
		choice("b2", "In Olympia stand am Weg zum Stadion eine Reihe von Zeusstatuen.\nBezahlt hatten sie Sportler, die beim Betrug erwischt wurden.\nWas zeigt diese Quelle?", "Schon damals wurde betrogen, und das galt als schlimm.", [["In der Antike war Sport immer fair.", "Woher kam dann das Geld für die Statuen?"], ["Zeus hat die Statuen selbst bestellt.", "Bezahlt haben sie die Betrüger als Strafe."], ["Die Sportler waren so reich, dass sie gern Statuen verschenkten.", "Die Statuen waren kein Geschenk, sondern eine Strafe."]], "Die Strafen waren Bronzestatuen für Zeus, gut sichtbar für alle Sportler. So wurden sie zur Warnung.", "Warum standen sie wohl genau am Weg der Sportler?"),
	],
	jobs: ["Beschreibe Olympia damals: Wann, wo, wer, wofür?", "Vergleiche Olympia damals und heute."],
	starts: ["Die Spiele fanden …", "Teilnehmen durften …", "Heute dagegen …"],
	topic: "Spiele, Theater und Wörter",
	note: "Olympia: Wettlauf für Zeus, Kranz für den Sieger.",
};

const STANCE: Control = { id: "h", label: "Haltung", stops: ["steif", "mit Spielbein"] };
const COLUMN: Control = { id: "c", label: "Säule", stops: ["dorisch", "ionisch", "korinthisch"] };
const STANCES = ["Steif auf beiden Beinen: eine *frühe* Statue.", "*Standbein* und lockeres *Spielbein*: Das heißt *Kontrapost*."];
const COLUMNS = ["*Dorische* Säule: oben flach, kein Fuß.", "*Ionische* Säule: oben Schnecken, unten ein Fuß.", "*Korinthische* Säule: oben Blätter."];
const art: StudioLesson = {
	id: "g6-kunst-griechen",
	picture: gallery,
	explore: {
		kind: "tune",
		controls: [STANCE, COLUMN],
		start: [0, 0],
		look: ([h, k]) => `h${h} c${k}`,
		read: ([h, k]) => `${STANCES[h]} ${COLUMNS[k]}`,
		goal: ([h, k]) => h === 1 && k === 1,
	},
	finalLook: "h1 c1 namen",
	hook: "Stell eine *lockere* Statue neben eine Säule mit *Schnecken*.",
	found: "Locker im *Kontrapost*, daneben eine *ionische* Säule.",
	pieces: [
		{
			title: "Das Haus einer Göttin",
			text: "Der *Parthenon* steht auf der Akropolis in Athen. Er wurde von *447 bis 432 v. Chr.* für die Göttin *Athene* gebaut, aus Marmor und mit *dorischen* Säulen.",
			picture: parthenon,
			look: "f0",
		},
		{
			title: "Weiß? Von wegen!",
			text: "Viele Tempel und Statuen waren *bunt bemalt*. Forschende fanden mit besonderem Licht *Farbreste*. Im Lauf der Jahrhunderte verblasste die Farbe.",
			picture: parthenon,
			look: "f1",
		},
		{
			title: "Ein Kunstwerk befragen",
			text: "*Was* ist es, *wann* entstand es, *wozu* diente es? Daraus schließt du auf die Menschen. Statuen zeigten *ideale* Körper: So sah man den Menschen gern.",
			look: "h1 c0",
			chips: [[c("earth", "Was?"), c("sun", "Wann?"), c("people", "Wozu?"), c("plain", "→"), c("law", "Schluss")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Drei Säulen",
			"Zu welcher Säule passt das?",
			[["d", "dorisch", "earth"], ["i", "ionisch", "water"], ["k", "korinthisch", "land"]],
			[
				["schlichtes, flaches Kissen oben", "d", "Die dorische Säule ist die einfachste."],
				["steht ohne Fuß auf dem Boden", "d", "Ionische und korinthische Säulen haben einen Fuß."],
				["oben zwei eingerollte Schnecken", "i", "Die Schnecken heißen Voluten."],
				["oben gezackte Blätter", "k", "Das sind Blätter der Pflanze Akanthus."],
				["die prächtigste, bei den Römern beliebt", "k", "Je mehr Schmuck, desto korinthischer."],
			],
			"Jetzt erkennst du Säulen auch in deiner Stadt!",
		),
		place(
			"rows",
			"Untersuche den Parthenon",
			"Leg zu jeder Frage die Antwort.",
			[["s1", "Was ist es?", "earth"], ["s2", "Wann entstand er?", "sun"], ["s3", "Wozu diente er?", "people"], ["s4", "Was schließt du?", "law"]],
			[
				["dorischer Tempel aus Marmor", "s1", "Hier geht es um Art und Material."],
				["447 bis 432 v. Chr.", "s2", "Hier brauchst du Jahreszahlen."],
				["zur Verehrung der Göttin Athene", "s3", "Ein Tempel war das Haus einer Gottheit."],
				["Athen war reich und stolz.", "s4", "Das steht nirgends am Bau. Du folgerst es."],
			],
			"Vom Stein zum Schluss!",
		),
		talk(
			"Im Museum",
			"Eine Besucherin sieht die *bunte Kopie* einer Statue.",
			"grandma",
			"levent",
			[
				["Bunt? Das ist doch falsch! Die waren weiß.", [["Viele waren bemalt. Man hat Farbreste gefunden.", "", true], ["Stimmt, das ist ein Fehler.", "Die Farbreste an den Originalen beweisen das Gegenteil."], ["Die Statue ist neu und modern.", "Die Kopie zeigt eine antike Statue."]]],
				["Und wo ist die Farbe hin?", [["Sie ist verblasst und abgewaschen worden.", "", true], ["Die Römer haben sie gestohlen.", "Farbe lässt sich nicht einfach mitnehmen."], ["Sie war nie da.", "Mit besonderem Licht sieht man noch Reste."]]],
				["Dann stimmt jeder Farbton hier genau?", [["Nicht unbedingt. So sah sie wahrscheinlich aus.", "", true], ["Ja, ganz sicher.", "Aus Resten lässt sich nicht jeder Ton sicher bestimmen."], ["Nein, alles ist ausgedacht.", "Die Kopie beruht auf echten Farbresten."]]],
			],
			"So sehe ich Statuen jetzt mit anderen Augen!",
			"Befund: Farbreste. Deutung: So bunt war sie wohl.",
		),
	],
	tip: "Schau auf das obere Ende der Säule.",
	practice: [
		type("t1", "Wie heißt die Haltung mit *Standbein und Spielbein*?", ["Kontrapost", "der Kontrapost", "Kontraposto"], "Im Kontrapost wirkt die Statue lebendig.", "Das Wort beginnt mit Kontra…"),
		choice("c1", "Für welche *Göttin* wurde der Parthenon gebaut?", "für Athene", [["für Zeus, den Göttervater", "Zeus wurde in Olympia mit den Spielen geehrt."], ["für Maat", "Maat gehört nach Ägypten."]], "Athene war die Schutzgöttin der Stadt Athen.", "Ihr Name steckt fast schon im Namen der Stadt."),
		tap("t2", "Welche Fragen an ein *Kunstwerk* verraten dir etwas über die Menschen von damals?", ["Was ist es?", "Wann entstand es?", "Gefällt es mir?", "Wozu diente es?"], [0, 1, 3], "Was, wann und wozu: So findest du heraus, was den Menschen damals wichtig war.", "Eine Frage verrät nur etwas über dich."),
	],
	bonus: [
		choice("b1", "Zwei Statuen ohne Beschriftung:\nStatue A steht steif, die Arme eng am Körper.\nStatue B steht im Kontrapost.\nWas vermutest du?", "A ist älter als B.", [["B ist älter als A.", "Den Kontrapost lernten die Künstler erst im 5. Jahrhundert v. Chr."], ["Beide sind gleich alt.", "Die Haltung änderte sich im Lauf der Zeit."], ["A ist ägyptisch, denn Griechen formten nie steife Figuren.", "Frühe griechische Statuen standen genauso steif."]], "Die Haltung hilft beim Datieren: Steife Figuren sind meist früher entstanden, der Kontrapost kam im 5. Jahrhundert v. Chr. auf.", "Welche Haltung lernten die Bildhauer später?"),
		choice("b2", "Am Königsplatz in München steht ein Museum mit einer Vorhalle.\nIhre Säulen haben einen Fuß und oben Schnecken.\nKönig Ludwig I. ließ es im 19. Jahrhundert bauen.\nWas stimmt?", "Der Bau ist ionisch gestaltet, aber nicht antik.", [["Griechen haben ihn in der Antike in München gebaut.", "Schau auf das Jahrhundert!"], ["Die Säulen sind dorisch.", "Dorische Säulen haben weder Fuß noch Schnecken."], ["Der Bau ist korinthisch und antik.", "Korinthische Säulen erkennst du an Blättern."]], "Es ist die Glyptothek. Ludwig I. bewunderte die Griechen und ließ ihre Formen nachbauen, mehr als 2000 Jahre später.", "Prüfe zwei Dinge: die Form der Säule und die Bauzeit."),
	],
	jobs: ["Untersuche den Parthenon: Was, wann, wozu?", "„Griechische Statuen sind weiß!“ Was antwortest du?"],
	starts: ["Der Parthenon ist …", "Er wurde gebaut, um …", "Daraus schließe ich …"],
	topic: "Säulen, Statuen, Farbe",
	note: "Kontrapost und ionische Säule nebeneinander.",
};

const FORM: Control = { id: "r", label: "Wer herrscht?", stops: ["ein König", "wenige Adlige", "ein Machträuber", "die Bürger"] };
const FORMS = [
	"*Monarchie:* Ein König herrscht. Sein Sohn erbt die Krone.",
	"*Aristokratie:* Wenige reiche Adelsfamilien herrschen.",
	"*Tyrannis:* Einer hat die Macht ohne Recht an sich gerissen.",
	"*Demokratie:* Die Bürger stimmen selbst ab.",
];
const constitutions: StudioLesson = {
	id: "g6-verfassungen",
	picture: athensWay,
	explore: {
		kind: "beats",
		calls: ["Der Adel übernimmt", "Solon greift ein", "Einer reißt alles an sich", "Kleisthenes ordnet neu"],
		captions: [
			"Ganz früher herrscht in Athen ein *König*.",
			"Dann regieren wenige *Adelsfamilien*. Viele Bauern haben Schulden und werden als *Schuldsklaven* verkauft.",
			"*594 v. Chr.* befreit *Solon* sie: Schulden werden erlassen, Schuldsklaverei ist verboten!",
			"Später herrscht *Peisistratos* allein, nach ihm seine Söhne. Sie sind *Tyrannen*.",
			"*508 v. Chr.* mischt *Kleisthenes* die Bürger neu. Ein ausgeloster *Rat der 500* bereitet Beschlüsse vor.",
		],
	},
	finalLook: "4",
	hook: "Wer steht oben auf dem Hügel? Begleite *Athen* durch fast 200 Jahre Streit um die Macht.",
	found: "Schritt für Schritt durften mehr *Bürger* mitreden: der Weg zur *Demokratie*.",
	pieces: [
		{
			title: "Vier Arten zu herrschen",
			text: "Eine *Verfassung* legt fest, wer herrscht. *Monarchie*: ein König. *Aristokratie*: wenige Adlige. *Tyrannis*: einer mit geraubter Macht. *Demokratie*: das Volk.",
			picture: rule,
			look: "r3 n3",
		},
		{
			title: "Was Solon änderte",
			text: "Alle Bürger durften jetzt in die *Volksversammlung*. Gleich waren sie noch nicht: Solon teilte sie nach *Vermögen* in vier Klassen. Die Reichen bekamen mehr Ämter.",
			look: "2",
		},
		{
			title: "Kleisthenes gegen die Mächtigen",
			text: "Er *mischte* Bürger aus Stadt, Küste und Hinterland. So verlor der Adel seine Anhänger. Beim *Scherbengericht* ritzten Bürger Namen ein: Wer zu mächtig schien, musste zehn Jahre fort.",
			picture: shards,
		},
	],
	rounds: [
		tune(
			"Wer herrscht hier?",
			"Stell die passende Herrschaft ein.",
			[FORM],
			[0],
			([r]) => FORMS[r],
			[
				["Ein Adliger besetzt mit Bewaffneten die Burg und regiert *allein*.", ([r]) => r === 2, "Er hat kein Recht dazu. Er hat die Macht geraubt."],
				["Die Häupter der *reichsten Familien* verteilen alle Ämter unter sich.", ([r]) => r === 1, "Es sind wenige, und sie halten sich für die Besten."],
				["Tausende heben die Hand und beschließen ein *Gesetz*.", ([r]) => r === 3, "Hier entscheidet nicht einer, sondern das Volk."],
				["Der alte Herrscher stirbt. Sein *Sohn* bekommt die Krone.", ([r]) => r === 0, "Die Krone wird vererbt."],
			],
			"Vier Verfassungen sicher erkannt!",
			{ picture: rule, look: ([r]) => `r${r} n${r}` },
		),
		mark(
			"notes",
			"Solons Zettel",
			"Was beschloss *Solon* wirklich? Tipp drei an.",
			[
				["Schulden der Bauern werden erlassen.", "Das half vielen Familien sofort.", true],
				["Niemand wird mehr wegen Schulden Sklave.", "Die Schuldsklaverei war nun verboten.", true],
				["Alle Bürger dürfen in die Volksversammlung.", "Auch arme Bürger konnten nun mitstimmen.", true],
				["Frauen dürfen abstimmen.", "Das durften sie in Athen nie."],
				["Alle Sklaven in Athen sind frei.", "Nur Schuldsklaven kamen frei. Andere blieben Sklaven."],
				["Alle besitzen ab jetzt gleich viel.", "Die Reichen behielten Land und Vorrechte."],
			],
			"Ein großer Schritt, aber noch keine Gleichheit!",
		),
		place(
			"steps",
			"Athens Weg",
			"Bring die Schritte in die richtige Reihenfolge.",
			[["s1", "zuerst", "earth"], ["s2", "dann", "law"], ["s3", "danach", "land"], ["s4", "später", "fire"], ["s5", "zuletzt", "people"]],
			[
				["Ein König herrscht.", "s1", "So war es in der Frühzeit."],
				["Adelsfamilien regieren, Bauern verschulden sich.", "s2", "Nach den Königen kamen die Adligen."],
				["Solon verbietet die Schuldsklaverei.", "s3", "Er half den verschuldeten Bauern: 594 v. Chr."],
				["Peisistratos wird Tyrann.", "s4", "Das geschah nach Solon."],
				["Kleisthenes schafft den Rat der 500.", "s5", "Erst nach dem Sturz der Tyrannen: 508 v. Chr."],
			],
			"Demokratie entsteht nicht über Nacht!",
		),
	],
	tip: "Wie viele herrschen, und wie kamen sie an die Macht?",
	practice: [
		type("t1", "Ein König regiert allein, sein Sohn *erbt* die Macht. Wie heißt diese Herrschaft?", ["Monarchie", "die Monarchie", "eine Monarchie"], "Einer herrscht: Auch Ägypten mit seinem Pharao war eine Monarchie.", "Das Wort beginnt mit Mon."),
		choice("c1", "Was *verbot* Solon im Jahr 594 v. Chr.?", "die Schuldsklaverei", [["die Volksversammlung", "Im Gegenteil: Er öffnete sie für alle Bürger."], ["den Adel", "Die Adligen behielten viele Vorrechte."]], "Wer Schulden hatte, konnte nicht mehr als Sklave verkauft werden.", "Was geschah mit Bauern, die nicht zahlen konnten?"),
		tap("t2", "Was gehört zu *Kleisthenes*?", ["Rat der 500", "Bau der Pyramiden", "Bürger neu gemischt", "Krönung zum König"], [0, 2], "Der Rat wurde ausgelost, und die Mischung schwächte den Adel.", "Er wollte die Macht der Adelsfamilien brechen."),
	],
	bonus: [
		choice("b1", "Ein Adliger hat in seinem Dorf 200 Anhänger.\nKleisthenes teilt das Dorf auf zehn verschiedene Gruppen auf.\nIn jeder Gruppe stimmen 500 Bürger ab.\nWas ist die Folge?", "In keiner Gruppe hat er mehr die Mehrheit.", [["Er gewinnt jetzt jede Abstimmung.", "Wie viele Anhänger bleiben ihm pro Gruppe?"], ["Seine Anhänger dürfen nicht mehr abstimmen.", "Sie stimmen weiter ab, nur in verschiedenen Gruppen."], ["Er wird automatisch Tyrann.", "Genau das sollte verhindert werden."]], "200 : 10 = 20 Anhänger pro Gruppe, bei 500 Bürgern. So verliert der Adlige seinen Einfluss, ohne dass man ihm etwas verbietet.", "Teile die Anhänger durch die Zahl der Gruppen."),
		choice("b2", "Peisistratos war ein Tyrann.\nTrotzdem half er armen Bauern und ließ in Athen viel bauen.\nWarum heißt seine Herrschaft trotzdem *Tyrannis*?", "Er hatte die Macht gewaltsam an sich gerissen.", [["Weil jeder Tyrann grausam ist.", "Bei den Griechen ging es zuerst darum, wie jemand an die Macht kam."], ["Weil er zu wenig baute.", "Der Bau von Tempeln entscheidet nicht über die Verfassung."], ["Weil er ein König war.", "Ein König hätte die Macht geerbt."]], "Das Wort sagt zuerst etwas darüber, *wie* jemand an die Macht kam. Ob er gut oder schlecht regierte, ist eine zweite Frage.", "Frag nicht: Was tat er? Frag: Wie kam er an die Macht?"),
	],
	jobs: ["Was änderte Solon, und warum half das den Bauern?", "Warum mischte Kleisthenes die Bürger?"],
	starts: ["Vor Solon konnten Bauern …", "Solon verbot …", "Die Adelsfamilien verloren …"],
	topic: "Vom König zum Rat der 500",
	note: "Ein ausgeloster Rat bereitet die Beschlüsse vor.",
};

const persians: StudioLesson = {
	id: "g6-perserkriege",
	picture: persianWars,
	explore: {
		kind: "beats",
		calls: ["490 v. Chr.: Angriff!", "480 v. Chr.: Sie kommen wieder", "Und danach?"],
		captions: [
			"Das *Perserreich* reicht bis zum Indus. Griechische Städte wehren sich dagegen, und *Athen* hilft ihnen.",
			"Bei *Marathon* siegen die *Hopliten*: Männer, die sich Helm, Panzer und Schild selbst leisten können.",
			"Jetzt kommen Heer *und* Flotte. Bei der Insel *Salamis* siegen die griechischen Schiffe, gerudert von armen Bürgern.",
			"Athen führt nun einen *Seebund* vieler Poleis. Und die Ruderer wollen *mitreden*!",
		],
	},
	finalLook: "3",
	hook: "Das riesige *Perserreich* gegen das kleine Griechenland. Wie geht das aus?",
	found: "Die armen *Ruderer* haben Athen gerettet. Das veränderte die *Politik*.",
	pieces: [
		{
			title: "Rüstung oder Ruder",
			text: "*Hoplit* wurde nur, wer die Rüstung bezahlen konnte. Rudern konnten auch *arme Bürger*: rund *170 Männer* auf jedem Kriegsschiff, der *Triere*.",
			picture: fighters,
		},
		{
			title: "Silber wird zur Flotte",
			text: "Der Athener *Themistokles* überzeugte die Stadt: Das Silber aus den Bergwerken von *Laurion* wurde nicht verteilt, sondern in *Schiffe* gesteckt.",
			look: "2",
			chips: [[c("plain", "Silber"), c("plain", "→"), c("water", "Schiffe"), c("plain", "→"), c("people", "Ruderer"), c("plain", "→"), c("land", "Mitsprache")]],
		},
		{
			title: "Wer rettet, will mitreden",
			text: "Die Ruderer wurden *selbstbewusst*. In den Jahrzehnten danach verlor der alte *Adelsrat* seine Macht. Die *Volksversammlung* entschied nun über fast alles.",
			look: "3",
		},
	],
	rounds: [
		place(
			"steps",
			"Vom Angriff zur Mitsprache",
			"Ordne die Ereignisse.",
			[["s1", "zuerst", "earth"], ["s2", "dann", "fire"], ["s3", "danach", "sun"], ["s4", "später", "water"], ["s5", "zuletzt", "people"]],
			[
				["um 500 v. Chr.: Griechische Städte erheben sich gegen Persien.", "s1", "Damit fing der Streit an."],
				["490 v. Chr.: Hopliten siegen bei Marathon.", "s2", "Der erste Angriff kam über Land bei Marathon."],
				["483 v. Chr.: Athen baut eine Flotte.", "s3", "Die Schiffe mussten vor der Seeschlacht fertig sein."],
				["480 v. Chr.: Die Flotte siegt bei Salamis.", "s4", "Zehn Jahre nach Marathon."],
				["462 v. Chr.: Der Adelsrat verliert seine Macht.", "s5", "Das ist die Folge in der Politik."],
			],
			"Krieg, Flotte, Mitsprache: Das hängt zusammen!",
		),
		place(
			"boxes",
			"Hoplit oder Ruderer?",
			"Zu wem passt das?",
			[["h", "Hoplit", "fire"], ["r", "Ruderer", "water"]],
			[
				["kauft Helm, Panzer und Schild selbst", "h", "Das konnten sich nur Wohlhabende leisten."],
				["kämpft zu Fuß bei Marathon", "h", "Marathon war eine Schlacht an Land."],
				["braucht nur kräftige Arme", "r", "Eine Rüstung war beim Rudern nicht nötig."],
				["entscheidet die Schlacht bei Salamis", "r", "Salamis war eine Seeschlacht."],
				["ist oft ein armer Bürger", "r", "Hopliten waren meist wohlhabende Bauern."],
			],
			"Zwei Schlachten, zwei Gruppen!",
		),
		talk(
			"Streit nach dem Sieg",
			"Das Gespräch ist erfunden. Ein *Adliger* will nicht, dass Ruderer mitbestimmen.",
			"speaker",
			"levent",
			[
				["Arme sollen über Athen entscheiden? Niemals!", [["Sie haben bei Salamis ihr Leben für Athen riskiert.", "", true], ["Sie haben ja auch das meiste Geld.", "Gerade nicht: Es waren arme Bürger."], ["Sie haben den Perserkönig gefangen.", "Der König zog sich zurück, gefangen wurde er nicht."]]],
				["Gekämpft haben doch wir Hopliten!", [["Bei Marathon ja. Bei Salamis siegte die Flotte.", "", true], ["Hopliten gab es nie.", "Doch, sie siegten 490 v. Chr. bei Marathon."], ["Bei Salamis kämpfte niemand.", "Dort siegten die griechischen Schiffe."]]],
				["Und wenn wir einfach Nein sagen?", [["Dann rudert beim nächsten Angriff niemand mehr für euch.", "", true], ["Dann kommt der Pharao.", "Der hat mit Athen nichts zu tun."], ["Dann ist es eben so.", "Überleg, was Athen ohne Ruderer wäre."]]],
			],
			"Hm. Ohne sie wären wir wohl verloren …",
			"Wer die Stadt schützt, will auch mitentscheiden!",
		),
	],
	tip: "Wer saß auf den Schiffen?",
	practice: [
		type("t1", "Bei welcher *Insel* siegte 480 v. Chr. die griechische Flotte?", ["Salamis", "bei Salamis", "Insel Salamis"], "In der engen Bucht konnten die Perser ihre vielen Schiffe schlecht nutzen.", "Der Name beginnt mit Sala…"),
		choice("c1", "Warum konnten viele arme Bürger keine *Hopliten* werden?", "Die Rüstung war für sie zu teuer.", [["Sie durften ihre Stadt nicht verlassen.", "Als Ruderer fuhren sie weit aufs Meer hinaus."], ["Nur gebürtige Spartaner durften zu Fuß kämpfen.", "Bei Marathon kämpften Männer aus Athen."]], "Helm, Panzer und Schild kaufte jeder Hoplit selbst. Zum Rudern reichten kräftige Arme.", "Wer bezahlte Helm, Panzer und Schild?"),
		tap("t2", "Was gehört zur Schlacht bei *Marathon*?", ["490 v. Chr.", "Hopliten", "480 v. Chr.", "Kriegsschiffe mit Ruderern"], [0, 1], "Schiffe und das Jahr 480 gehören zu Salamis.", "Marathon war die erste Schlacht, an Land."),
	],
	bonus: [
		type("b1", "Auf einer Triere ruderten rund 170 Männer.\nAthen schickte etwa 200 Trieren in die Schlacht.\nWie viele Ruderer waren das ungefähr?", ["34000", "34 000", "34.000", "34000 Ruderer"], "200 · 170 = 34 000. Für Athen waren das gewaltig viele Männer. Ohne die Armen hätte man die Schiffe nicht besetzen können.", "Rechne 2 · 170 und hänge zwei Nullen an."),
		choice("b2", "Der Grieche Herodot schreibt, das persische Heer sei über eine Million Mann stark gewesen.\nHeutige Fachleute halten das für unmöglich.\nWarum könnte Herodot so übertrieben haben?", "Je größer der Gegner, desto glänzender wirkt der Sieg.", [["Er konnte nicht rechnen.", "Er war ein gebildeter Mann. Überlege, wem die große Zahl nützt."], ["Er wollte zeigen, dass die Perser besser kämpften als die Griechen.", "Wen lässt eine riesige Zahl besonders tapfer aussehen?"], ["Er war selbst König der Perser.", "Er war Grieche, das steht in der Aufgabe."]], "Herodot war Grieche. Auch gute Quellen haben eine Sicht. So viele Menschen hätte man damals kaum ernähren können.", "Wer steht besonders gut da, wenn der Gegner riesig war?"),
	],
	jobs: ["Wie hängen Salamis und die Demokratie zusammen?", "Wer kämpfte bei Marathon, wer bei Salamis?"],
	starts: ["Auf den Schiffen ruderten …", "Weil sie Athen gerettet hatten, …", "Danach wurde …"],
	topic: "Marathon, Salamis und die Folgen",
	note: "Athen führt jetzt einen Seebund an.",
};

const PLACES: Control = { id: "d", label: "Wo und wann?", stops: ["altes Ägypten", "Athen unter Perikles", "Deutschland heute"] };
const DECIDERS = [
	"*Ägypten:* Einer entscheidet, der Pharao.",
	"*Athen:* Männer mit Bürgerrecht entscheiden. Das sind hier 2 von 12.",
	"*Deutschland heute:* Bei der Bundestagswahl stimmen alle Staatsbürgerinnen und Staatsbürger ab 18.",
];
const pericles: StudioLesson = {
	id: "g6-perikles",
	picture: assembly,
	explore: {
		kind: "beats",
		calls: ["Nur Erwachsene!", "Nur Männer!", "Nur mit Bürgerrecht!", "Abstimmen!"],
		captions: [
			"Auf dem Hügel *Pnyx* wird über Krieg und Frieden entschieden. Wer darf bleiben?",
			"*Kinder* dürfen nicht mitstimmen.",
			"*Frauen* dürfen nie mitstimmen, auch wenn sie Athenerinnen sind.",
			"*Sklaven* und zugezogene Fremde, die *Metöken*, müssen ebenfalls gehen.",
			"Übrig bleibt eine *Minderheit*. Aber jeder von ihnen darf *selbst reden und abstimmen*!",
		],
	},
	finalLook: "4",
	hook: "Volksherrschaft in Athen! Schick alle weg, die *nicht* abstimmen dürfen. Wer bleibt übrig?",
	found: "Nur *erwachsene Männer mit Bürgerrecht* durften entscheiden.",
	pieces: [
		{
			title: "Los und Tagegeld",
			text: "Die meisten Ämter und die Richter wurden *ausgelost*, nur die *Strategen*, die Heerführer, gewählt. *Perikles* führte *Tagegelder* ein: So konnten auch Arme Richter werden.",
			picture: lots,
		},
		{
			title: "Blüte einer Stadt",
			text: "Von 443 bis 429 v. Chr. wurde *Perikles* jedes Jahr Stratege. Er ließ den *Parthenon* bauen, auch mit Geld aus dem Seebund. Etwa *vierzigmal* im Jahr tagte die Volksversammlung.",
			look: "0",
		},
		{
			title: "Und bei uns?",
			text: "Wir *wählen Abgeordnete*, die für uns entscheiden. Frauen dürfen in Deutschland seit *1918* wählen. *Grundrechte* gelten für alle Menschen, auch für Fremde.",
			picture: twoKinds,
		},
	],
	rounds: [
		tune(
			"Wer darf entscheiden?",
			"Zwölf Menschen: Wer *Farbe* hat, entscheidet mit.",
			[PLACES],
			[1],
			([d]) => DECIDERS[d],
			[
				["Wo entscheidet *ein Einziger*?", ([d]) => d === 0, "Dort galt der Herrscher als göttlich."],
				["Wo dürfen *Frauen und Männer* abstimmen?", ([d]) => d === 2, "In Athen durften Frauen nie abstimmen."],
				["Wo stimmt nur ein *Teil der Männer* ab?", ([d]) => d === 1, "Metöken und Sklaven waren auch Männer, aber ohne Bürgerrecht."],
			],
			"Athen lag dazwischen: mutig für seine Zeit, aber nicht für alle.",
			{ picture: deciders, look: ([d]) => `d${d}` },
		),
		place(
			"rows",
			"So lief es in Athen",
			"Was macht wer oder was?",
			[["s1", "Volksversammlung", "people"], ["s2", "Los", "sun"], ["s3", "Tagegeld", "land"], ["s4", "Wahl", "law"]],
			[
				["beschließt Gesetze, Krieg und Frieden", "s1", "Dafür kamen Tausende auf die Pnyx."],
				["verteilt die meisten Ämter zufällig", "s2", "So hatte jeder Bürger die gleiche Chance."],
				["hilft Armen, ein Amt zu übernehmen", "s3", "Wer arbeiten muss, braucht Ersatz für seinen Lohn."],
				["bestimmt die Heerführer", "s4", "Bei Strategen zählte Können, nicht Zufall."],
			],
			"Du könntest in Athen mitmachen!",
		),
		place(
			"boxes",
			"Athen und heute",
			"Wo gilt das?",
			[["a", "nur in Athen", "earth"], ["h", "nur heute", "water"], ["b", "beides", "people"]],
			[
				["Fast alle Ämter werden ausgelost.", "a", "Heute wird gewählt oder ernannt."],
				["Es gibt Sklaven ohne Rechte.", "a", "Sklaverei ist heute verboten."],
				["Frauen wählen und werden gewählt.", "h", "In Deutschland seit 1918."],
				["Abgeordnete beschließen Gesetze.", "h", "In Athen entschieden die Bürger direkt."],
				["Die Mehrheit entscheidet.", "b", "Diese Regel ist geblieben."],
			],
			"Gute Idee, seitdem oft verbessert!",
		),
	],
	tip: "Denk an die vier Schritte auf der Pnyx.",
	practice: [
		type("t1", "Wie nannte man *Fremde*, die in Athen wohnten, aber kein Bürgerrecht hatten?", ["Metöken", "die Metöken", "Metöke", "Metoeken"], "Metöken arbeiteten oft als Händler oder Handwerker und zahlten Steuern.", "Das Wort beginnt mit Met…"),
		tap("t2", "Was gab es in Athen unter *Perikles*?", ["Tagegeld für Richter", "Wahlrecht für Frauen", "den neuen Parthenon", "Ämter durch das Los"], [0, 2, 3], "Frauen durften in Athen nie mitstimmen. In Deutschland wählen sie seit 1918.", "Eines davon kam in Deutschland erst 1918."),
		choice("c1", "Wozu führte Perikles *Tagegelder* ein?", "Damit auch Arme ein Amt übernehmen konnten.", [["Damit die Bürger ihn wählten.", "Das Geld bekam man für die Arbeit als Richter."], ["Damit auch Frauen zur Volksversammlung kamen.", "Frauen blieben ausgeschlossen."]], "Wer einen Tag lang Richter war, verdiente sonst nichts.", "Was verliert jemand, der einen Tag nicht arbeitet?"),
	],
	bonus: [
		type("b1", "Beispiel: In und um Athen leben 300 000 Menschen.\nEtwa 45 000 davon sind Bürger mit Stimmrecht.\nWie viele von 100 Menschen dürfen abstimmen?", ["15", "15 von 100", "15 %", "15 Prozent"], "45 000 : 300 000 = 15 : 100. Nur etwa 15 von 100 Menschen durften mitbestimmen. Die genauen Zahlen kennt niemand, sie sind geschätzt.", "Teile beide Zahlen durch 3000."),
		choice("b2", "In Athen wurden Ämter ausgelost. Einer kritisiert:\n„Einen Steuermann sucht man doch auch nicht mit dem Los aus!“\nWas meint er damit?", "Regieren braucht Können, nicht Glück.", [["Athen braucht mehr Schiffe.", "Der Steuermann ist hier nur ein Vergleich."], ["Das Los ist ungerecht, weil nur Reiche gewinnen.", "Beim Los hat jeder dieselbe Chance."], ["Steuermänner sollen Athen regieren.", "Er vergleicht zwei Aufgaben miteinander."]], "So ähnlich soll der Philosoph Sokrates argumentiert haben. Dagegen spricht: Das Los gibt jedem dieselbe Chance und verhindert, dass immer dieselben herrschen.", "Was erwartest du von einem Steuermann?"),
	],
	jobs: ["Wie funktionierte die Demokratie unter Perikles?", "War Athen eine Demokratie? Beurteile."],
	starts: ["Die Bürger stimmten …", "Ausgeschlossen waren …", "Für ihre Zeit war …"],
	topic: "Volksherrschaft, aber nicht für alle",
	note: "Nur Männer mit Bürgerrecht heben die Hand.",
};

export const GREECE: readonly StudioLesson[] = [cityState, colonists, olympia, art, constitutions, persians, pericles];
