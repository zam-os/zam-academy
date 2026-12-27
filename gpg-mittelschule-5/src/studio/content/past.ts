// Lernbereich 2: time, Stone Age, Egypt at the Nile and the Romans.
import { finds } from "../scenes/bonus";
import {
	border,
	bonds,
	empire,
	limesMap,
	onLimes,
	onRome,
	ROMAN_TOWNS,
	traces,
	words,
} from "../scenes/rome";
import { calendar, dam, fields, nileMap, nileYear, sailing } from "../scenes/nile";
import { camp, cave, farmstead, timeline, twoWays, YEARS, yearName } from "../scenes/past";
import type { StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mixer, place, spot, talk, tap, tune, type } from "./make";

const yearStops = YEARS.map(([year]) => yearName(year));
const time: StudioLesson = {
	id: "gpg5-zeitleiste",
	picture: timeline,
	explore: {
		kind: "tune",
		controls: [{ id: "y", label: "Zeitmaschine", stops: yearStops, slider: true }],
		start: [6],
		read: ([y]) => YEARS[y][1],
		goal: ([y]) => y === 0,
	},
	finalLook: "y0",
	hook: "Reise mit der Zeitmaschine zurück bis 1200 v. Chr.! Schau auf den Pfeil.",
	found: "Vor Christus gilt: *je größer die Zahl, desto länger ist es her*.",
	pieces: [
		{
			title: "Vor und nach Christus",
			text: "In Europa zählen wir die Jahre ab der Geburt von Jesus Christus. „*v. Chr.*“ heißt vor Christus, „*n. Chr.*“ heißt nach Christus. Ein *Jahr 0* gibt es nicht.",
			look: "0",
		},
		{
			title: "Rückwärts zählen",
			text: "Vor Christus zählen die Jahre rückwärts. *300 v. Chr.* ist deshalb früher als *200 v. Chr.* Auf der Zeitleiste liegt das Frühere links.",
			look: "y2",
			chips: [[c("water", "500 v. Chr.", "früher"), c("water", "100 v. Chr."), c("sun", "100 n. Chr."), c("sun", "800 n. Chr.", "später")]],
		},
		{
			title: "Große Zeiträume",
			text: "Hundert Jahre sind ein *Jahrhundert*, tausend Jahre ein *Jahrtausend*. Die Steinzeit war so lang, dass sie auf diese Zeitleiste gar nicht passt.",
			look: "y6",
		},
	],
	rounds: [
		place(
			"steps",
			"Jahreszahlen ordnen",
			"Lege das früheste Jahr zuerst.",
			[
				["a", "zuerst", "water"],
				["b", "2.", "water"],
				["c", "3.", "water"],
				["d", "4.", "sun"],
				["e", "5.", "sun"],
				["f", "heute", "sun"],
			],
			[
				["1200 v. Chr.", "a", "Vor Christus liegt die größte Zahl am weitesten zurück."],
				["800 v. Chr.", "b", "Es ist 400 Jahre nach 1200 v. Chr."],
				["30 v. Chr.", "c", "Es liegt kurz vor Christi Geburt."],
				["50 n. Chr.", "d", "Nach Christus werden die Zahlen wieder größer."],
				["800 n. Chr.", "e", "Es liegt 750 Jahre nach 50 n. Chr."],
				["2026 n. Chr.", "f", "Das ist unsere Zeit."],
			],
			"Vor Christus: große Zahl zuerst. Nach Christus: kleine Zahl zuerst.",
		),
		tune(
			"Zeitreise auf Befehl",
			"Stell die Zeitmaschine richtig ein.",
			[{ id: "y", label: "Jahr", stops: yearStops, slider: true }],
			[6],
			([y]) => YEARS[y][1],
			[
				["Reise 500 Jahre vor Christi Geburt.", ([y]) => y === 2, "Achte auf den Zusatz v. Chr."],
				["Reise in ein Jahr, das früher ist als 1000 v. Chr.", ([y]) => y === 0, "Früher als 1000 v. Chr. heißt: Die Zahl muss größer sein."],
				["Reise in das erste Jahrhundert nach Christus, ganz an sein Ende.", ([y]) => y === 4, "Ein Jahrhundert dauert hundert Jahre."],
			],
			"Du steuerst sicher durch die Zeit.",
		),
		mixer(
			"Wie lange ist das her?",
			"Die Römer kamen 15 v. Chr. ins Alpenvorland. Rechne bis 2026.",
			null,
			[
				["Von 15 v. Chr. bis 1 n. Chr. vergehen", [["16 Jahre", "Du hast ein Jahr 0 mitgezählt. Das gibt es nicht."], ["15 Jahre", "", true], ["1 Jahr", "Zähl von 15 rückwärts bis Christi Geburt."]], "."],
				["Von 1 n. Chr. bis 2026 vergehen", [["2025 Jahre", "", true], ["2026 Jahre", "Von 1 bis 3 sind es auch nur 2 Jahre."], ["1025 Jahre", "Rechne 2026 minus 1."]], "."],
				["Zusammen sind das", [["2010 Jahre", "Hier wurde abgezogen. Du musst beide Zeiten zusammenzählen."], ["2040 Jahre", "", true], ["2041 Jahre", "Rechne 15 + 2025 noch einmal."]], "."],
			],
			"15 + 2025 = 2040 Jahre. Das fehlende Jahr 0 hast du beachtet.",
		),
	],
	tip: "Stell dir die drei Jahre auf der Zeitleiste vor: Welches liegt ganz links?",
	slips: ["200 v. Chr. liegt näher an Christi Geburt.", "Alles nach Christus kommt später als alles vor Christus."],
	practice: [
		choice("null", "Welches Jahr folgt auf das Jahr 1 v. Chr.?", "das Jahr 1 n. Chr.", [["das Jahr 0", "Dieses Jahr gibt es in unserer Zählung nicht."], ["das Jahr 2 v. Chr.", "Vor Christus zählen die Jahre rückwärts."]], "Ein Jahr 0 gibt es nicht.", "Lies noch einmal nach, welches Jahr es nicht gibt."),
		type("jahrhundert", "Wie viele Jahre hat ein Jahrhundert?", ["100", "hundert", "einhundert"], "Ein Jahrhundert hat 100 Jahre.", "Das Zahlwort steckt im Wort."),
	],
	bonus: [
		bonusType(
			"haus",
			"Ein Haus wurde 100 v. Chr. gebaut. Es brannte 50 v. Chr. ab. Wie viele Jahre stand es?",
			["50", "50 Jahre", "fünfzig"],
			"Das Haus stand 50 Jahre. Vor Christus werden die Jahreszahlen mit der Zeit kleiner. Von 100 bis 50 sind es 50 Jahre.",
			"Bleib auf derselben Seite der Zeitrechnung und suche den Abstand zwischen den Jahren.",
		),
		{ ...bonusType(
			"fundzeit",
			"Die Punkte sind gleich weit auseinander. In welchem Jahr liegt der Fund am Punkt B? Schreib die Zahl mit „v. Chr.“ oder „n. Chr.“.",
			["200 v. Chr.", "200 v. Chr", "200 v.Chr.", "200 v Chr", "200 vor Christus", "200 v Chr."],
			"B liegt bei 200 v. Chr. Von 300 bis 100 v. Chr. sind es zwei gleiche Schritte von je 100 Jahren. Nach rechts werden die Zahlen kleiner.",
			"Lies beide Enden. Auf welcher Seite der Zeitrechnung liegen sie?",
		), diagram: finds },
	],
	jobs: ["Warum ist 500 v. Chr. früher als 100 v. Chr.?", "15 v. Chr. bis 2026: Erkläre deinen Rechenweg."],
	starts: ["Vor Christus zählt man …", "500 v. Chr. ist …", "Auf der Zeitleiste liegt …"],
	topic: "Jahre vor und nach Christus",
	note: "Vor Christus zählen die Jahre rückwärts.",
};

const hunters: StudioLesson = {
	id: "gpg5-altsteinzeit",
	picture: camp,
	explore: {
		kind: "beats",
		calls: ["Die Herde beobachten", "Zelte abbauen", "Hinterherziehen"],
		captions: [
			"Eiszeit in Bayern: Eine kleine Gruppe lagert bei einer Rentierherde.",
			"Die Rentiere ziehen weiter. Ohne sie gibt es kein Fleisch.",
			"Also werden Stangen und Felle zusammengepackt. Das Feuer geht aus.",
			"Am neuen Platz stehen die Zelte wieder. Bis die Herde weiterzieht.",
		],
	},
	finalLook: "3",
	hook: "Willkommen in der Eiszeit! Was tun die Menschen, wenn die Rentiere verschwinden?",
	found: "Die Menschen folgten den *Tierherden*. Sie waren *Nomaden*.",
	pieces: [
		{
			title: "Eine sehr lange Zeit",
			text: "Die *Altsteinzeit* begann vor etwa 2,5 Millionen Jahren und endete hier um 10 000 v. Chr. Sie heißt so, weil wichtige Werkzeuge aus Stein waren, etwa der *Faustkeil*.",
			picture: cave,
			look: "keil",
		},
		{
			title: "Jäger und Sammler",
			text: "Sie jagten Rentiere, Wildpferde und Mammuts und *sammelten* Beeren, Wurzeln, Nüsse und Pilze. Sie wohnten in Zelten, unter Felsdächern oder in Höhlen.",
			look: "0",
		},
		{
			title: "Das Feuer",
			text: "Feuer gab Wärme, Licht und Schutz vor Tieren. Aus Knochen schnitzten sie *Nadeln* für Kleidung aus Fell. Manche malten Tiere an Höhlenwände.",
			picture: cave,
			look: "feuer nadel bild",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wofür brauchten sie das?",
			"Ordne die Tätigkeiten zu.",
			[
				["n", "Nahrung", "land"],
				["w", "Wohnen und Wärme", "fire"],
				["z", "Werkzeug", "plain"],
			],
			[
				["Rentiere mit Speeren jagen", "n", "Fleisch war wichtig für alle."],
				["Beeren, Nüsse und Wurzeln sammeln", "n", "Damit ergänzten sie das Fleisch."],
				["ein Zelt aus Stangen und Fellen aufbauen", "w", "Darin schlief die Gruppe."],
				["das Feuer am Brennen halten", "w", "Es wärmte und hielt Tiere fern."],
				["einen Faustkeil aus Feuerstein schlagen", "z", "Damit konnte man schneiden, schaben und hacken."],
				["eine Nadel aus Knochen schnitzen", "z", "Damit nähten sie Kleidung aus Fellen."],
			],
			"Alles, was sie brauchten, kam aus der Natur.",
		),
		spot(
			"Spuren in der Höhle",
			"Du gräbst als Archäologe. Tippe auf den passenden Fund.",
			"0",
			[
				["bild", 215, 208, "rote Linien an der Wand", 60],
				["feuer", 330, 350, "Kreis aus Steinen", 50],
				["knochen", 498, 346, "helle Stücke am Boden", 44],
				["keil", 130, 344, "grauer Stein mit Spitze", 36],
				["nadel", 662, 344, "dünner heller Stab mit Faden", 46],
			],
			[
				["Hier brieten sie das Fleisch.", "feuer", "Such angekohlte Stellen zwischen Steinen."],
				["Hier haben sie Tiere gemalt.", "bild", "Schau an die Wand."],
				["Damit nähten sie Kleidung.", "nadel", "Such etwas Dünnes mit einem Faden."],
				["Das war ihr Werkzeug zum Schneiden.", "keil", "Such einen Stein mit Spitze."],
				["Das blieb von der Mahlzeit übrig.", "knochen", "Such Reste von einem Tier."],
			],
			"Gute Arbeit! Jeder Fund erzählt etwas über das Leben.",
			cave,
		),
		place(
			"boxes",
			"Was können Funde verraten?",
			"Was wissen wir aus der Höhle und was nicht?",
			[
				["j", "das zeigen die Funde", "land"],
				["n", "das bleibt unbekannt", "people"],
			],
			[
				["Sie aßen Fleisch vom Feuer.", "j", "Dafür gibt es verbrannte Knochen."],
				["Sie machten Werkzeug aus Stein.", "j", "Dafür gibt es den Faustkeil."],
				["Sie kannten diese Tiere gut.", "j", "Schau an die Höhlenwand."],
				["So hießen die Kinder.", "n", "Namen hinterlassen keine Spuren."],
				["Diese Sprache sprachen sie.", "n", "Gesprochenes kann man nicht ausgraben."],
			],
			"Funde erzählen viel, aber nicht alles.",
		),
	],
	tip: "Was war ihre wichtigste Nahrung und wohin ging sie?",
	slips: ["Felder gab es erst viel später, in der Jungsteinzeit.", "Könige und Steuern gab es damals noch nicht."],
	practice: [
		choice("nomaden", "Was sind Nomaden?", "Menschen, die immer wieder weiterziehen", [["Menschen, die in Städten wohnen", "Städte gab es noch lange nicht."], ["Menschen, die Getreide anbauen", "Wer Felder hat, muss dort bleiben."]], "Die Gruppen zogen den Herden nach.", "Denk an die Zelte im Bild."),
		tap("essen", "Was aßen die Menschen in der Altsteinzeit? Tippe drei an.", ["Beeren", "Brot", "Rentierfleisch", "Nudeln", "Nüsse"], [0, 2, 4], "Sie jagten und sammelten, was die Natur bot.", "Brot und Nudeln macht man aus Getreide."),
	],
	bonus: [
		choice(
			"lager",
			"Bei einem alten Lager liegen Knochennadeln und Fellreste mit kleinen Löchern am Rand. Welche Vermutung passt zu beiden Funden zusammen am besten?",
			"Menschen nähten Felle zu Kleidung zusammen.",
			[["Menschen zerlegten hier ihre Jagdbeute.", "Das erklärt die Felle, aber wozu dienten die feinen Löcher?"], ["Menschen schnitzten hier nur Nadeln.", "Warum liegen dort auch Felle mit Löchern am Rand?"]],
			"Menschen konnten mit Knochennadeln Felle zu Kleidung zusammennähen. Dazu passen die Löcher am Rand und die Nadeln zusammen.",
		),
		bonusTap(
			"feuernacht",
			"Eine Gruppe sitzt nachts ohne Feuer am Lagerplatz. Die Felle halten alle warm. Welche zwei Vorteile des Feuers fehlen trotzdem?",
			["Licht bei Dunkelheit", "Ein Dach gegen Regen", "Schutz vor wilden Tieren", "Ein Vorrat an Beeren"],
			[0, 2],
			"Ein Feuer spendet Licht und kann wilde Tiere fernhalten. Felle ersetzen diese beiden Vorteile auch dann nicht, wenn sie warm halten.",
			"Überlege, was man nachts sieht und welche Gefahr sich dem Lager nähern könnte.",
		),
	],
	jobs: ["Beschreibe einen Tag eines Kindes in der Eiszeit.", "Was verraten die Funde aus einer Höhle?"],
	starts: ["Das Kind wacht auf …", "Die Erwachsenen …", "Am Abend …"],
	topic: "Jäger und Sammler in der Eiszeit",
	note: "Jäger und Sammler zogen den Herden nach.",
};

const farmers: StudioLesson = {
	id: "gpg5-jungsteinzeit",
	picture: farmstead,
	explore: {
		kind: "beats",
		calls: ["Körner aussäen", "Ziegen zähmen", "Ein Haus bauen", "Ernten"],
		captions: [
			"Es ist wärmer geworden. Wildes Getreide wächst auf der Wiese.",
			"Menschen säen Körner gezielt aus. Jetzt müssen sie das Feld pflegen.",
			"Wilde Ziegen, Schafe und Rinder werden zu Haustieren.",
			"Wer beim Feld bleibt, baut ein festes Haus: ein Langhaus aus Holz, Lehm und Stroh.",
			"Die Ernte ist da. In Gefäßen aus Ton hält sie den ganzen Winter.",
		],
	},
	finalLook: "4",
	hook: "Hier ist noch Wiese. Mach Schritt für Schritt ein Dorf daraus!",
	found: "Wer Felder hat, bleibt: Die Menschen wurden *sesshaft*.",
	pieces: [
		{
			title: "Bleiben statt ziehen",
			text: "*Sesshaft* heißt: an einem festen Ort wohnen bleiben. Ein Feld muss man säen, pflegen und ernten. Das dauert viele Monate.",
			look: "1",
		},
		{
			title: "Eine Idee breitet sich aus",
			text: "In Vorderasien begannen Menschen mit Ackerbau und Viehzucht. Bayern erreichte die neue Lebensweise *ab etwa 5500 v. Chr.* So begann hier die *Jungsteinzeit*.",
			look: "2",
		},
		{
			title: "Leben im Dorf",
			text: "Ein *Langhaus* war oft über 20 m lang und bot mehreren Familien Platz. Mit geschliffenen Steinbeilen fällten sie Bäume, am Webstuhl machten sie Stoffe.",
			look: "4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Altsteinzeit oder Jungsteinzeit?",
			"In welche Zeit gehört das?",
			[
				["a", "Altsteinzeit", "water"],
				["j", "Jungsteinzeit", "land"],
			],
			[
				["mehrere Familien im Langhaus", "j", "Feste Häuser bauten erst sesshafte Menschen."],
				["das Zelt abbauen und weiterziehen", "a", "So lebten die Jäger und Sammler."],
				["Getreide in Tontöpfen lagern", "j", "Dafür braucht man ein Feld."],
				["mit Speeren auf Mammutjagd gehen", "a", "Mammuts lebten in der Eiszeit."],
				["Schafe und Ziegen auf der Weide", "j", "Haustiere hielten erst die Viehzüchter."],
				["sammeln, was gerade wächst", "a", "Wer sammelt, sät nicht."],
			],
			"Jäger nahmen, was sie fanden. Bauern erzeugten ihre Nahrung selbst.",
		),
		place(
			"steps",
			"Ein Jahr auf dem Feld",
			"Bring die Arbeit in die richtige Reihenfolge.",
			[
				["a", "zuerst", "earth"],
				["b", "dann", "earth"],
				["c", "danach", "land"],
				["d", "im Sommer", "sun"],
				["e", "im Winter", "water"],
			],
			[
				["Bäume fällen und den Boden auflockern", "a", "Ohne freien Boden kann nichts wachsen."],
				["Körner aussäen", "b", "Das geht erst, wenn der Boden locker ist."],
				["Unkraut jäten und Tiere fernhalten", "c", "Jetzt wachsen die Pflanzen."],
				["mit der Sichel ernten", "d", "Die Ähren sind reif und gelb."],
				["von den Vorräten leben", "e", "Jetzt wächst draußen nichts."],
			],
			"Ein Feld braucht das ganze Jahr. Deshalb bleibt man.",
		),
		mixer(
			"Erkläre es dem Jäger",
			"Ein Jäger versteht nicht, warum die Bäuerin bleibt. Hilf ihr!",
			["0", "1", "3", "4"],
			[
				["Ich bleibe hier, weil ich", [["mein Feld pflegen muss", "", true], ["Angst vor Rentieren habe", "Die Tiere sind nicht der Grund."], ["kein Zelt aufbauen kann", "Das könnte sie schon."]], "."],
				["Deshalb haben wir", [["jeden Tag ein neues Lager", "So lebt der Jäger."], ["feste Häuser gebaut", "", true], ["kein Dach über dem Kopf", "Schau dir das Langhaus an."]], "."],
				["Im Winter essen wir", [["nichts", "Ohne Essen übersteht man keinen Winter."], ["nur Mammut", "Mammuts gab es hier längst nicht mehr."], ["unsere Vorräte", "", true]], "."],
			],
			"Der Jäger nickt. Bleiben hat gute Gründe.",
		),
	],
	tip: "Im Wort steckt „sitzen“: Bleibt man da oder geht man?",
	slips: ["Das taten die Nomaden in der Altsteinzeit.", "Sesshafte Menschen bauten Häuser."],
	practice: [
		type("jahr", "Ab wann gab es in Bayern Ackerbauern? Ergänze: ab etwa … v. Chr.", ["5500", "5500 v. Chr.", "5 500"], "Ab etwa 5500 v. Chr. begann hier die Jungsteinzeit.", "Schau in der Erklärung nach der Zahl."),
		tap("neu", "Was war in der Jungsteinzeit neu? Tippe drei an.", ["Feuer", "Haustiere", "Getreidefelder", "Jagd", "Langhäuser"], [1, 2, 4], "Feuer und Jagd gab es schon vorher.", "Was gab es im Lager der Jäger noch nicht?"),
	],
	bonus: [
		choice(
			"vorratsfund",
			"Im Dorf liegen Getreidekörner in einem großen Tontopf. Welche Arbeit erklärt der Topf besser als ein Fund von Sicheln?",
			"Die Ernte aufbewahren",
			[["Das Getreide abschneiden", "Zum Schneiden braucht man eine scharfe Kante."], ["Den Wald für ein Feld roden", "Zum Fällen von Bäumen diente ein Steinbeil."]],
			"Im Tontopf konnten Bauern die Ernte aufbewahren. Sicheln dienten dagegen zum Abschneiden des Getreides.",
		),
		bonusTap(
			"geraete",
			"Für eine Ausstellung brauchst du ein Werkzeug zum Fällen von Bäumen und ein Gerät für die Herstellung von Stoff. Welche zwei nimmst du?",
			["Sichel", "Geschliffenes Steinbeil", "Webstuhl", "Tongefäß"],
			[1, 2],
			"Mit dem geschliffenen Steinbeil fällten die Menschen Bäume. Am Webstuhl machten sie Stoffe. Die Sichel diente der Ernte und der Topf dem Lagern.",
			"Denk an die Arbeit im Wald und daran, wie aus Fäden ein Stoff wird.",
		),
	],
	jobs: ["Warum machte der Ackerbau die Menschen sesshaft?", "Vergleiche Zelt und Langhaus."],
	starts: ["Ein Feld muss man …", "Das dauert …", "Deshalb blieben die Menschen …"],
	topic: "Felder, Haustiere und feste Häuser",
	note: "Wer Felder hat, bleibt an einem Ort.",
};

const change: StudioLesson = {
	id: "gpg5-jaeger-bauern",
	picture: twoWays,
	explore: {
		kind: "tune",
		controls: [
			{ id: "a", label: "Lebensweise", stops: ["Jäger", "Bauern"] },
			{ id: "e", label: "Jahr", stops: ["gutes Jahr", "schlechtes Jahr"] },
		],
		start: [0, 0],
		read: ([a, e]) =>
			a
				? e
					? "Missernte! Die Töpfe sind leer. Weiterziehen geht nicht so einfach."
					: "Volle Töpfe! Viele Menschen können hier leben, auch im Winter."
				: e
					? "Hier wächst wenig. Die Gruppe zieht mit den Tieren weiter."
					: "Es gibt genug zu jagen. Große Vorräte hat die Gruppe nicht.",
		goal: ([a, e]) => a === 1 && e === 1,
	},
	finalLook: "a1 e1",
	hook: "Wem geht es besser: Jägern oder Bauern? Probiere auch ein schlechtes Jahr aus!",
	found: "Vorräte sind ein *Vorteil*. Bei einer *Missernte* droht aber Hunger.",
	pieces: [
		{
			title: "Mehr Essen, mehr Menschen",
			text: "Getreide lässt sich lagern. Mit *Vorräten* konnten mehr Menschen an einem Ort leben. Die Dörfer wuchsen.",
			look: "a1 e0",
		},
		{
			title: "Die ersten Berufe",
			text: "Nicht mehr alle mussten Nahrung beschaffen. Einige wurden Töpfer, Weber oder Werkzeugmacher. Das heißt *Arbeitsteilung*.",
			chips: [[c("earth", "Töpfer"), c("people", "Weber"), c("plain", "Werkzeugmacher"), c("land", "Bauern")]],
			look: "a1 e0",
		},
		{
			title: "Die Schattenseiten",
			text: "Feldarbeit war hart. Bei Missernten drohte *Hunger*. In engen Dörfern breiteten sich Krankheiten leichter aus, und um Besitz gab es Streit.",
			look: "a1 e1",
		},
	],
	rounds: [
		place(
			"steps",
			"Eine Kette von Veränderungen",
			"Was machte den nächsten Schritt möglich?",
			[
				["a", "zuerst", "sun"],
				["b", "dann", "land"],
				["c", "danach", "earth"],
				["d", "später", "people"],
				["e", "zuletzt", "plain"],
			],
			[
				["Das Klima wird wärmer", "a", "Damit begann alles nach der Eiszeit."],
				["Menschen säen Körner und zähmen Tiere", "b", "Dafür musste es erst wärmer sein."],
				["Sie bauen feste Häuser beim Feld", "c", "Felder binden die Menschen an einen Ort."],
				["Vorräte lassen die Dörfer wachsen", "d", "Mehr Nahrung bedeutet mehr Menschen."],
				["Einige werden Töpfer oder Weber", "e", "Dafür muss genug Nahrung für alle da sein."],
			],
			"Ein Schritt machte den nächsten möglich. Das dauerte viele Generationen.",
		),
		place(
			"boxes",
			"Vorteil oder Nachteil?",
			"Was brachte das Leben als Bauer?",
			[
				["v", "Vorteil", "land"],
				["n", "Nachteil", "fire"],
			],
			[
				["Vorräte für den Winter", "v", "Was hilft in der kalten Zeit?"],
				["festes Haus bei jedem Wetter", "v", "Denk an Regen und Schnee."],
				["neue Berufe wie Töpfer", "v", "Nicht mehr alle mussten aufs Feld."],
				["Hunger bei Missernte", "n", "Weiterziehen war nicht mehr so leicht."],
				["Krankheiten im engen Dorf", "n", "Wo viele zusammenleben, steckt man sich leichter an."],
				["Streit um Besitz", "n", "Wer etwas besitzt, kann darum streiten."],
			],
			"Beides gehört in ein gutes Urteil: Vorteile und Nachteile.",
		),
		talk(
			"Jäger trifft Bäuerin",
			"Antworte für die Bäuerin.",
			"hunter",
			"farmer",
			[
				[
					"Warum schleppst du dich jeden Tag aufs Feld?",
					[
						["Damit wir im Winter Vorräte haben.", "", true],
						["Weil mir langweilig ist.", "Feldarbeit war hart. Es muss einen wichtigen Grund geben."],
						["Damit die Mammuts kommen.", "Mammuts locken keine Felder an."],
					],
				],
				[
					"Und wenn die Ernte ausfällt?",
					[
						["Dann ziehen wir morgen weiter.", "Mit Haus, Feld und Vieh geht das nicht einfach."],
						["Dann hungern wir. Das ist die Gefahr.", "", true],
						["Das kommt nie vor.", "Trockenheit und Hagel gab es auch damals."],
					],
				],
				[
					"Wer macht eigentlich eure Töpfe?",
					[
						["Jeder macht alles selbst.", "Im großen Dorf teilten sich die Menschen die Arbeit."],
						["Töpfe wachsen auf dem Feld.", "Töpfe werden aus Ton gebrannt."],
						["Bei uns gibt es einen Töpfer. Er bekommt dafür Getreide.", "", true],
					],
				],
			],
			"Beide Lebensweisen haben gute und schlechte Seiten. Lange gab es sie nebeneinander.",
			"Du hast ehrlich beide Seiten erklärt.",
		),
	],
	tip: "Was lag in den Töpfen?",
	slips: ["Mammuts gab es hier in der Jungsteinzeit nicht mehr.", "Essen mussten sie natürlich weiterhin."],
	practice: [
		choice("teilung", "Was bedeutet Arbeitsteilung?", "Verschiedene Menschen machen verschiedene Arbeiten.", [["Alle arbeiten nur halb so lang.", "Es geht nicht um die Zeit, sondern um die Aufgabe."], ["Jeder macht alles.", "Das Gegenteil ist richtig."]], "Der Töpfer töpfert, der Bauer erntet.", "Denk an die ersten Berufe."),
		tap("nachteil", "Tippe zwei Nachteile der Sesshaftigkeit an.", ["Hunger bei Missernte", "Vorräte", "Streit um Besitz", "feste Häuser"], [0, 2], "Vorräte und feste Häuser waren Vorteile.", "Was machte das Leben schwerer?"),
	],
	bonus: [
		choice(
			"nebeneinander",
			"Zwei gleich alte Lagerplätze liegen nah beieinander. In einem gibt es Spuren von Ackerbau, im anderen lebte eine Gruppe von Jägern und Sammlern. Wie passt das zusammen?",
			"Der Wandel dauerte viele Generationen.",
			[["Das Lager der Jäger muss älter sein.", "Die beiden Plätze sind gleich alt. Mussten alle Menschen zugleich wechseln?"], ["Beide Gruppen müssen schon Felder bestellt haben.", "Ackerbau ist nur an einem der beiden Plätze belegt."]],
			"Der Wandel dauerte viele Generationen. Deshalb konnten Jäger und Sammler zur selben Zeit wie die ersten Bauern in der Nähe leben.",
		),
		bonusTap(
			"dorfleben",
			"Ein Dorf wächst. Die Ernte ist gut und alle haben genug zu essen. Was kann sich durch die Vorräte und die Nähe vieler Menschen ändern? Wähle zwei.",
			["Krankheiten breiten sich leichter aus.", "Alle müssen selbst Nahrung suchen.", "Mehr Nähe schützt vor Ansteckung.", "Mehr Menschen können ein Handwerk ausüben."],
			[0, 3],
			"Bei engem Kontakt breiten sich Krankheiten leichter aus. Weil die Ernte für alle reicht, können mehr Menschen ein Handwerk ausüben.",
			"Prüfe getrennt, was viele enge Kontakte bewirken und was eine gute Ernte ermöglicht.",
		),
	],
	jobs: ["Nenne zwei Vorteile und zwei Nachteile.", "Ging es den Bauern besser? Wäge ab."],
	starts: ["Ein Vorteil war …", "Ein Nachteil war …", "Ich finde …"],
	topic: "Vorteile und Nachteile des Bleibens",
	note: "Vorräte halfen, Missernten brachten Hunger.",
};

const river: StudioLesson = {
	id: "gpg5-nil",
	picture: nileYear,
	explore: {
		kind: "slide",
		from: "Frühsommer",
		to: "Frühjahr",
		label: "Ein Jahr am Nil",
		stops: [
			"Trockenzeit: Der Fluss ist niedrig, der Boden hat Risse.",
			"Weit im Süden hat es stark geregnet. Der Nil steigt.",
			"Juli bis Oktober: Das Wasser steht auf den Feldern.",
			"Das Wasser geht zurück. Dunkler Schlamm bleibt liegen.",
			"Die Bauern säen Getreide in den feuchten Boden.",
			"Im Frühjahr ist das Getreide reif. Ernte!",
		],
		goal: 5,
	},
	finalLook: "5",
	hook: "In Ägypten regnet es fast nie. Woher kommt das Wasser? Schieb das Jahr weiter!",
	found: "Die *Nilflut* brachte Wasser und *fruchtbaren Schlamm*.",
	pieces: [
		{
			title: "Ein Fluss durch die Wüste",
			text: "Der Nil ist mit etwa 6650 km der längste Fluss Afrikas. Er fließt nach *Norden* und mündet mit einem breiten *Delta* ins *Mittelmeer*.",
			picture: nileMap,
			look: "lauf delta",
		},
		{
			title: "Schwarzes und rotes Land",
			text: "Nur ein schmaler Streifen am Fluss ist fruchtbar. Die Ägypter nannten ihn nach der dunklen Erde *Kemet*, das schwarze Land. Die Wüste hieß das rote Land.",
			picture: nileMap,
			look: "0 gruen",
		},
		{
			title: "Zu wenig, zu viel",
			text: "Der Regen für die Flut fiel im Hochland von Äthiopien. War die Flut zu niedrig, drohte Hunger. War sie zu hoch, zerstörte sie Dämme und Häuser.",
			look: "2",
		},
	],
	rounds: [
		place(
			"steps",
			"Ein Jahr am Nil",
			"Ordne den Kreislauf. Beginne mit dem Regen.",
			[
				["a", "zuerst", "water"],
				["b", "dann", "water"],
				["c", "danach", "earth"],
				["d", "im Herbst", "land"],
				["e", "im Frühjahr", "sun"],
				["f", "zuletzt", "fire"],
			],
			[
				["Starker Regen in Äthiopien", "a", "Der Ursprung der Flut liegt weit im Süden."],
				["Der Nil überschwemmt die Felder", "b", "Das Regenwasser braucht Wochen bis Ägypten."],
				["Fruchtbarer Schlamm bleibt liegen", "c", "Das geschieht, wenn das Wasser sinkt."],
				["Die Bauern säen Getreide", "d", "Dafür müssen die Felder wieder frei sein."],
				["Das reife Getreide wird geerntet", "e", "Das geschieht vor der heißen Trockenzeit."],
				["Der Fluss ist niedrig, alle warten", "f", "Danach beginnt der Kreislauf von vorn."],
			],
			"Das ganze Leben der Bauern richtete sich nach dem Fluss.",
		),
		mixer(
			"Beschreibe die Karte",
			"Was zeigt die Karte vom Nil?",
			["0", "0 lauf", "0 lauf delta", "0 lauf delta gruen"],
			[
				["Der Nil fließt nach", [["Süden", "Im Süden liegen seine Quellen."], ["Norden", "", true], ["Westen", "Dort liegt nur Wüste."]], "."],
				["Er mündet ins", [["Mittelmeer", "", true], ["Schwarze Meer", "Dorthin fließt die Donau."], ["Rote Meer", "Das liegt rechts auf der Karte. Der Nil erreicht es nicht."]], "."],
				["Links und rechts des Flusses liegt", [["ein breiter Regenwald", "Dafür regnet es viel zu wenig."], ["nur Eis", "Ägypten liegt in einer heißen Zone."], ["ein schmaler grüner Streifen", "", true]], "."],
			],
			"So beschreibst du eine Karte: Richtung, Ziel, Umgebung.",
			nileMap,
		),
		place(
			"boxes",
			"Wie hoch war die Flut?",
			"Welche Flut hatte welche Folge?",
			[
				["n", "zu niedrig", "fire"],
				["g", "genau richtig", "land"],
				["h", "zu hoch", "water"],
			],
			[
				["Viele Felder bleiben trocken.", "n", "Das Wasser reicht nicht so weit."],
				["Im ganzen Land droht Hunger.", "n", "Ohne Wasser und Schlamm wächst wenig."],
				["Überall liegt neuer Schlamm.", "g", "Dann gibt es eine gute Ernte."],
				["Die Speicher werden voll.", "g", "Das passiert nach einer guten Ernte."],
				["Dämme brechen.", "h", "Das Wasser drückt zu stark."],
				["Häuser werden zerstört.", "h", "Das Wasser reicht bis ins Dorf."],
			],
			"Alles hing von der richtigen Höhe ab.",
		),
	],
	tip: "Was blieb auf den Feldern liegen, als das Wasser zurückging?",
	slips: ["Die Wüste gibt es bis heute.", "Entscheidend war nicht das Tier im Wasser, sondern die Erde darin."],
	practice: [
		choice("muendung", "In welches Meer mündet der Nil?", "ins Mittelmeer", [["ins Schwarze Meer", "Das ist das Ziel der Donau."], ["in die Nordsee", "Der Nil fließt durch Afrika."]], "Er bildet dort ein breites Delta.", "Es liegt nördlich von Ägypten."),
		tap("flut", "Was brachte die Nilflut auf die Felder? Tippe zwei an.", ["Wasser", "Sandsturm", "fruchtbaren Schlamm", "Schnee"], [0, 2], "Beides machte den Ackerbau möglich.", "Schau dir den dunklen Boden im Bild an."),
	],
	bonus: [
		choice(
			"flutjahr",
			"Im Hochland von Äthiopien bleibt der starke Sommerregen fast aus. Was drohte dadurch den Bauern im alten Ägypten?",
			"Eine schwache Flut und Hunger",
			[["Eine besonders hohe Flut und Schäden an Häusern", "Für eine hohe Flut müsste besonders viel Wasser in den Fluss gelangen."], ["Eine normale Flut, weil nur der Regen in Ägypten zählte", "Folge dem Wasser aus dem Hochland flussabwärts."]],
			"Weniger Regen in Äthiopien ließ den Nil weniger anschwellen. Bei einer schwachen Flut fehlte den Feldern Wasser und den Menschen drohte Hunger.",
		),
		bonusTap(
			"dorfplatz",
			"Ein Dorf soll bei der jährlichen Flut trocken bleiben. Die Bauern wollen ihre Felder zu Fuß schnell erreichen. Welche zwei Merkmale muss der Bauplatz haben?",
			["Höher als das Hochwasser", "Nahe am fruchtbaren Uferstreifen", "Mitten im überschwemmten Ackerland", "Weit in der Wüste"],
			[0, 1],
			"Ein Platz höher als das Hochwasser hält die Häuser trocken. Nahe am fruchtbaren Uferstreifen bleiben die Wege zu den Feldern kurz.",
			"Prüfe jeden Vorschlag einmal für die Zeit der Flut und einmal für den Weg zur Feldarbeit.",
		),
	],
	jobs: ["Beschreibe zwei Besonderheiten des Nils.", "Die Flut ist zu niedrig. Was folgt daraus?"],
	starts: ["Der Nil fließt von … nach …", "Links und rechts des Flusses …", "Die Flut brachte …"],
	topic: "ein Fluss macht die Wüste fruchtbar",
	note: "Die Flut brachte Wasser und fruchtbaren Schlamm.",
};

const works: StudioLesson = {
	id: "gpg5-nil-leistungen",
	picture: sailing,
	explore: {
		kind: "tune",
		controls: [
			{ id: "s", label: "Segel", stops: ["eingeholt", "gesetzt"] },
			{ id: "r", label: "Ziel", stops: ["Norden", "Süden"] },
		],
		start: [0, 0],
		read: ([s, r]) =>
			r
				? s
					? "Der Wind bläst aus Norden und schiebt das Schiff nach Süden. Es klappt!"
					: "Ohne Segel treibt dich die Strömung zurück."
				: s
					? "Der Wind bläst gegen das Segel. Das bremst."
					: "Die Strömung trägt das Schiff nach Norden. Ganz ohne Segel.",
		goal: ([s, r]) => s === 1 && r === 1,
	},
	finalLook: "s1 r1",
	hook: "Dein Schiff soll Granit holen, weit im Süden. Wie kommst du gegen die Strömung an?",
	found: "Mit der *Strömung* nach Norden, mit dem *Wind* nach Süden: Der Nil war eine Straße.",
	pieces: [
		{
			title: "Kalender",
			text: "Um die Flut vorherzusagen, zählten die Ägypter die Tage. Ihr *Kalender* hatte *365 Tage*: 12 Monate zu je 30 Tagen und 5 Zusatztage.",
			picture: calendar,
		},
		{
			title: "Landvermessung",
			text: "Die Flut spülte die *Grenzen* der Felder weg. Landvermesser maßen sie jedes Jahr mit Seilen *neu* aus.",
			picture: fields,
			look: "1",
		},
		{
			title: "Schrift und Bewässerung",
			text: "Schreiber notierten Ernten und Abgaben in *Hieroglyphen* auf *Papyrus*. Kanäle leiteten Wasser weiter, der *Schaduf* hob es auf höhere Felder.",
			picture: fields,
			look: "2",
		},
	],
	rounds: [
		place(
			"boxes",
			"Leistungen ordnen",
			"Wozu diente das vor allem?",
			[
				["v", "Verkehr und Handel", "water"],
				["s", "Schrift, Kalender, Verwaltung", "people"],
				["l", "Landwirtschaft", "land"],
			],
			[
				["Segelschiffe fahren mit dem Nordwind", "v", "So kam man auf dem Fluss in beide Richtungen."],
				["Granit aus Assuan kommt per Schiff", "v", "Schwere Lasten reisten am leichtesten auf dem Wasser."],
				["365 Tage zählen", "s", "Damit plante man das Jahr."],
				["Abgaben auf Papyrus notieren", "s", "Ohne Schrift gäbe es Durcheinander."],
				["Wasser mit dem Schaduf heben", "l", "So bekamen höhere Felder Wasser."],
				["Kanäle und Becken bauen", "l", "So blieb das Wasser länger auf dem Land."],
			],
			"Viele Erfindungen entstanden, weil die Ägypter mit der Flut planen mussten.",
		),
		mixer(
			"Baue den Kalender",
			"Wie kommt man auf 365 Tage?",
			null,
			[
				["Ein Jahr hatte", [["10 Monate", "Zähl die Kästchen im Kalender."], ["12 Monate", "", true], ["30 Monate", "30 ist eine andere Zahl im Kalender."]], ","],
				["jeder Monat hatte", [["30 Tage", "", true], ["31 Tage", "Damals waren alle Monate gleich lang."], ["7 Tage", "Das ist unsere Woche."]], "."],
				["12 · 30 ergibt 360. Es fehlen noch", [["12 Tage", "Rechne 365 minus 360."], ["65 Tage", "Rechne 365 minus 360."], ["5 Tage", "", true]], "."],
			],
			"12 · 30 + 5 = 365. Fast wie unser Jahr!",
			calendar,
		),
		place(
			"rows",
			"Problem und Lösung",
			"Welche Leistung half gegen das Problem?",
			[
				["w", "Wann kommt die Flut?", "water"],
				["g", "Wo ist mein Feld?", "earth"],
				["h", "Mein Feld liegt zu hoch.", "land"],
				["a", "Wer hat schon Abgaben gezahlt?", "people"],
			],
			[
				["Kalender", "w", "Er zählt die Tage bis zur Flut."],
				["Landvermessung mit Seilen", "g", "Sie zeigt die alten Grenzen neu."],
				["Schaduf", "h", "Er hebt Wasser nach oben."],
				["Schrift auf Papyrus", "a", "So konnte man später nachlesen."],
			],
			"Jede Erfindung löste ein Problem am Fluss.",
		),
	],
	tip: "Was sieht man noch, wenn überall Schlamm liegt?",
	slips: ["Felder wachsen nicht, nur das Getreide darauf.", "Der Pharao wollte die Grenzen sogar genau wissen."],
	practice: [
		type("tage", "Wie viele Tage hatte der ägyptische Kalender?", ["365"], "12 Monate zu 30 Tagen und 5 Zusatztage sind 365 Tage.", "Rechne 12 · 30 + 5."),
		choice("papyrus", "Was ist Papyrus?", "ein Schreibmaterial aus einer Pflanze", [["eine Schriftart", "Die Schrift hieß Hieroglyphen."], ["ein Schiff", "Schiffe fuhren auf dem Nil."]], "Die Papyruspflanze wuchs am Nil.", "Schreiber brauchten es jeden Tag."),
	],
	bonus: [
		choice(
			"lastfahrt",
			"Ein Schiff bringt Steine aus dem Süden nach Norden und fährt leer zurück. Wie nutzen die Seeleute Strömung und Wind am Nil?",
			"Hin mit der Strömung, zurück mit Nordwind",
			[["Hin mit Nordwind, zurück mit der Strömung", "Nordwind kommt aus Norden. Wohin drückt er ein Segel?"], ["Hin mit der Strömung, zurück mit Südwind", "Ein Wind aus Süden würde das Segel auf dem Rückweg in die falsche Richtung drücken."]],
			"Die Strömung trägt das Schiff nach Norden. Auf dem Rückweg nach Süden hilft Nordwind, denn er weht aus Norden.",
		),
		bonusTap(
			"hochfeld",
			"Ein Feld liegt weit vom Fluss und höher als der Wasserspiegel. Was hilft, das Wasser dorthin zu leiten und dann zu heben? Wähle zwei.",
			["Ein Messseil", "Ein Kalender", "Ein Kanal", "Ein Schaduf"],
			[2, 3],
			"Ein Kanal leitet das Wasser zum Feld. Mit dem Eimer am Hebebalken des Schadufs heben die Bauern es auf die höhere Fläche.",
			"Die erste Aufgabe ist der weite Weg, die zweite der Höhenunterschied.",
		),
	],
	jobs: ["Wie brachte der Nil die Ägypter auf eine Idee?", "Pyramiden ohne Schiffe: Was wäre anders?"],
	starts: ["Die Ägypter mussten wissen, wann …", "Deshalb …", "So entstand …"],
	topic: "Schiffe, Kalender und Vermessung",
	note: "Die Flut verlangte Kalender, Seile und Schrift.",
};

const today: StudioLesson = {
	id: "gpg5-nil-heute",
	picture: dam,
	explore: {
		kind: "tune",
		controls: [
			{ id: "z", label: "Zeit", stops: ["früher", "heute"] },
			{ id: "m", label: "Jahreszeit", stops: ["Trockenzeit", "Flutzeit"] },
		],
		start: [0, 0],
		read: ([z, m]) =>
			z
				? m
					? "Es gibt keine Flut mehr. Der Schlamm liegt im Stausee, die Bauern streuen Kunstdünger."
					: "Auch in der Trockenzeit gibt es Wasser. Eine Turbine liefert Strom."
				: m
					? "Die Flut bringt Wasser und Schlamm auf die Felder."
					: "Der Fluss ist niedrig, die Felder sind trocken.",
		goal: ([z, m]) => z === 1 && m === 1,
	},
	finalLook: "z1 m1",
	hook: "Schau dir die Flut früher an. Reise dann nach heute: Wo bleibt der Schlamm?",
	found: "Der *Assuan-Hochdamm* hält Wasser und *Schlamm* zurück.",
	pieces: [
		{
			title: "Was der Damm bringt",
			text: "Seit 1971 staut der *Assuan-Hochdamm* den Nil. Er *verhindert Hochwasser*, *speichert Wasser* für das ganze Jahr und liefert *Strom*.",
			look: "z1 m0",
		},
		{
			title: "Was der Damm kostet",
			text: "Der fruchtbare Schlamm bleibt im *Nasser-Stausee* hängen. Die Bauern brauchen *Kunstdünger*, das Delta wird kleiner. Dörfer und der Tempel von Abu Simbel mussten umziehen.",
			picture: nileMap,
			look: "orte damm",
		},
		{
			title: "Noch immer Lebensader",
			text: "Die meisten Menschen in Ägypten leben am Nil und im Delta, zum Beispiel in *Kairo*. Der Fluss gibt Trinkwasser und trägt Schiffe mit Waren und Urlaubsgästen.",
			picture: nileMap,
			look: "orte gruen",
		},
	],
	rounds: [
		place(
			"boxes",
			"Früher, heute oder beides?",
			"Für welche Zeit gilt das?",
			[
				["f", "früher", "earth"],
				["h", "heute", "water"],
				["b", "früher und heute", "plain"],
			],
			[
				["Jeden Sommer kommt die Flut auf die Felder.", "f", "Der Hochdamm hat das beendet."],
				["Turbinen erzeugen Strom.", "h", "Dafür braucht es ein Kraftwerk."],
				["Schiffe bringen Menschen und Waren.", "b", "Der Nil war und ist eine Straße."],
				["Bauern kaufen Kunstdünger.", "h", "Ihnen fehlt der Schlamm."],
				["Die meisten leben nahe am Fluss.", "b", "Wo Wasser ist, leben Menschen."],
				["Schreiber berechnen Abgaben nach der Flut.", "f", "Das geschah im Reich der Pharaonen."],
			],
			"Der Nil bleibt die Lebensader. Nur die Nutzung hat sich verändert.",
		),
		place(
			"boxes",
			"Der Damm auf der Waage",
			"Vorteil oder Nachteil?",
			[
				["v", "Vorteil", "land"],
				["n", "Nachteil", "fire"],
			],
			[
				["kein gefährliches Hochwasser", "v", "Früher brachen Dämme und Häuser."],
				["Wasser das ganze Jahr", "v", "Felder brauchen auch in der Trockenzeit Wasser."],
				["Strom aus Turbinen", "v", "Damit leuchten in Kairo die Lampen."],
				["Schlamm fehlt auf den Feldern", "n", "Er war kostenloser Dünger."],
				["Dörfer mussten weichen", "n", "Stell dir vor, dein Ort verschwindet im See."],
				["das Delta wird kleiner", "n", "Es fehlt neuer Schlamm an der Küste."],
			],
			"Ein großes Bauwerk hat meistens zwei Seiten.",
		),
		talk(
			"Gespräch am Nil",
			"Toni fragt Bauer Karim. Wähle, was er antwortet.",
			"toni",
			"karim",
			[
				[
					"Kommt die Flut noch zu euch?",
					[
						["Nein, der Damm hält sie zurück.", "", true],
						["Ja, jeden Sommer.", "Seit dem Hochdamm gibt es sie nicht mehr."],
						["Der Nil ist ausgetrocknet.", "Er führt das ganze Jahr Wasser."],
					],
				],
				[
					"Wer düngt dann eure Felder?",
					[
						["Der Regen bringt Dünger.", "In Ägypten regnet es kaum."],
						["Wir kaufen Kunstdünger.", "", true],
						["Der Schlamm, wie früher.", "Der bleibt im Stausee."],
					],
				],
				[
					"Was findest du gut am Damm?",
					[
						["Er macht den Nil kürzer.", "Der Fluss bleibt gleich lang."],
						["Er bringt neuen Schlamm.", "Das Gegenteil ist richtig."],
						["Ich habe immer Wasser und Strom.", "", true],
					],
				],
			],
			"Danke, jetzt verstehe ich beide Seiten!",
			"Du kennst Vorteile und Nachteile des Damms.",
		),
	],
	tip: "Wo im Bild liegt der dunkle Schlamm?",
	slips: ["Die Fließrichtung ist gleich geblieben: nach Norden.", "Regen ist in Ägypten auch heute selten."],
	practice: [
		tap("damm", "Was leistet der Assuan-Hochdamm? Tippe drei an.", ["verhindert Hochwasser", "bringt Schlamm", "speichert Wasser", "erzeugt Strom", "macht Regen"], [0, 2, 3], "Den Schlamm hält er leider zurück.", "Denk an See, Turbine und Flut."),
		choice("wohnen", "Wo leben heute die meisten Menschen in Ägypten?", "am Nil und im Delta", [["in der Wüste", "Dort gibt es kaum Wasser."], ["auf dem Stausee", "Dort ist nur Wasser."]], "So war es auch schon früher.", "Wo gibt es Wasser?"),
	],
	bonus: [
		choice(
			"abusimbel",
			"Warum wurde der Tempel von Abu Simbel versetzt?",
			"Sonst wäre er im Stausee versunken.",
			[["Damit der Tempel vor der jährlichen Nilflut sicher war.", "Den Tempel gab es schon lange vor dem Dammbau. Was veränderte sich für immer?"], ["Damit der Tempel näher an der Hauptstadt stand.", "Der Umzug hing mit dem neuen Wasserstand bei Assuan zusammen."]],
			"Der Damm staute den Nil zu einem See. Am alten Platz wäre der Tempel von Abu Simbel im Stausee versunken.",
		),
		bonusTap(
			"schiffstage",
			"Ein Frachter und ein Ausflugsboot fahren auf dem Nil. Welche zwei Tätigkeiten zeigen, wie der Fluss heute als Verkehrsweg dient?",
			["Felder am Ufer bewässern", "Getreide nach Kairo liefern", "Trinkwasser für die Stadt gewinnen", "Gäste zu Tempeln bringen"],
			[1, 3],
			"Ein Frachter kann Getreide nach Kairo liefern, ein Ausflugsboot Gäste zu Tempeln bringen. Der Fluss ist dabei ein Weg für Waren und Menschen.",
			"Bei welchen Tätigkeiten gelangen Menschen oder Waren auf dem Wasser von Ort zu Ort?",
		),
	],
	jobs: ["Nenne zwei Vorteile und einen Nachteil des Damms.", "Vergleiche den Nil früher und heute."],
	starts: ["Der Damm verhindert …", "Außerdem …", "Ein Nachteil ist …"],
	topic: "der Damm und seine Folgen",
	note: "Der Damm gibt Strom und behält den Schlamm.",
};

const realm: StudioLesson = {
	id: "gpg5-rom-reich",
	picture: empire,
	explore: {
		kind: "beats",
		calls: ["Italien erobern", "Weiter erobern"],
		captions: [
			"Am Anfang steht eine kleine Stadt am Tiber. Der Sage nach wurde sie 753 v. Chr. gegründet.",
			"Mit ihren Heeren erobern die Römer nach und nach ganz Italien.",
			"117 n. Chr., unter Kaiser Trajan: So groß war das Reich nie wieder.",
		],
	},
	finalLook: "2 meer",
	hook: "Such den schwarzen Punkt: Das ist Rom. Lass die Stadt wachsen!",
	found: "*117 n. Chr.* war das Römische Reich unter Kaiser *Trajan* am größten.",
	pieces: [
		{
			title: "Rund um das Mittelmeer",
			text: "Mitten im Reich lag das *Mittelmeer*. Die Römer nannten es stolz „mare nostrum“: unser Meer. Seit Augustus regierten *Kaiser*.",
			look: "2 meer",
		},
		{
			title: "Bis an die Ränder",
			text: "Das Reich reichte von *Britannien* bis *Mesopotamien* und von Nordafrika bis an Rhein und Donau. Nördlich der Donau gehörte Dakien dazu.",
			look: "2 rand",
		},
		{
			title: "Was das Reich zusammenhielt",
			text: "Soldaten, feste *Straßen*, gemeinsames *Geld*, römisches *Recht* und die Sprache *Latein* verbanden alle. Im Westen endete das Reich 476 n. Chr.",
			picture: bonds,
		},
	],
	rounds: [
		spot(
			"Finde es im Reich",
			"Tippe auf die richtige Stelle.",
			"2",
			[
				["es", ...onRome(-4, 40), "Halbinsel ganz im Westen", 26],
				["eg", ...onRome(30.5, 28), "Land unten rechts am Nil", 24],
				["en", ...onRome(-1.5, 52.4), "Insel oben links", 24],
				["gr", ...onRome(22.2, 39.3), "Halbinsel östlich von Italien", 20],
				["tn", ...onRome(9.6, 35), "Küste in Afrika gegenüber von Italien", 20],
			],
			[
				["Hispanien, das heutige Spanien", "es", "Es liegt ganz im Westen am Atlantik."],
				["Ägypten, römisch seit 30 v. Chr.", "eg", "Folge dem Nil im Südosten."],
				["Britannien, das heutige England", "en", "Es liegt auf einer Insel im Nordwesten."],
				["Griechenland", "gr", "Es liegt östlich von Italien."],
				["Nordafrika, das heutige Tunesien. Es versorgte Rom mit Getreide.", "tn", "Fahr von Italien aus nach Süden über das Meer."],
			],
			"Du kennst dich im Römischen Reich aus.",
		),
		place(
			"boxes",
			"Gehörte es zum Reich?",
			"Um 117 n. Chr.: Vergleiche mit der Karte.",
			[
				["j", "gehörte dazu", "fire"],
				["n", "gehörte nicht dazu", "plain"],
			],
			[
				["das heutige Spanien", "j", "Es liegt am westlichen Mittelmeer."],
				["Griechenland", "j", "Es liegt mitten am Mittelmeer."],
				["Ägypten", "j", "Es liegt am südöstlichen Mittelmeer."],
				["das heutige Dänemark", "n", "So weit nach Norden kamen die Römer nie."],
				["die Gegend um Berlin", "n", "Östlich von Rhein und Limes lebten freie Germanen."],
				["Irland", "n", "Die Römer eroberten nur die Nachbarinsel."],
			],
			"Das Reich umschloss das Mittelmeer.",
		),
		place(
			"rows",
			"Wie hält man ein Riesenreich zusammen?",
			"Wer oder was löst das Problem?",
			[
				["s", "Boten sollen schnell reisen.", "earth"],
				["g", "In Ägypten und Spanien einkaufen.", "sun"],
				["r", "Vor Gericht gelten gleiche Regeln.", "law"],
				["l", "Alle Beamten verstehen sich.", "people"],
				["o", "Die Grenzen sind bewacht.", "fire"],
			],
			[
				["Straßen", "s", "Sie waren fest und auch bei Regen gut."],
				["gemeinsames Geld", "g", "Dieselbe Münze galt überall."],
				["römisches Recht", "r", "Hier geht es um Gesetze."],
				["Latein", "l", "Hier geht es um die Sprache."],
				["Soldaten", "o", "Sie wohnten in Lagern an der Grenze."],
			],
			"Fünf Mittel hielten das Reich zusammen.",
		),
	],
	tip: "Schau auf die Karte: Welches Meer ist rundum rot?",
	slips: ["Die Nordsee lag am Rand des Reiches.", "Bis zur Ostsee kamen die Römer mit ihrem Reich nicht."],
	practice: [
		type("jahr", "In welchem Jahr nach Christus war das Reich am größten?", ["117", "117 n. Chr.", "im Jahr 117"], "Das war 117 n. Chr. unter Kaiser Trajan.", "Schau auf das Schild an der Karte."),
		choice("mare", "Was bedeutet „mare nostrum“?", "unser Meer", [["unser Berg", "„Mare“ ist etwas mit viel Wasser."], ["unsere Stadt", "Gemeint ist etwas mitten im Reich."]], "So nannten die Römer das Mittelmeer.", "Was lag in der Mitte des Reiches?"),
	],
	bonus: [
		bonusTap(
			"bote",
			"Ein Bote muss rasch durch mehrere Provinzen reisen und überall dieselbe Nachricht vorlesen. Welche zwei Dinge halfen ihm besonders bei Weg und Verständigung?",
			["Gemeinsames Geld", "Feste Straßen", "Römisches Recht", "Latein als gemeinsame Sprache"],
			[1, 3],
			"Feste Straßen halfen dem Boten beim schnellen Reisen. Latein als gemeinsame Sprache half ihm, die Nachricht zu übermitteln.",
			"Prüfe, was die Reise beschleunigt und was das Verstehen der Worte erleichtert.",
		),
		choice(
			"dakien",
			"Auf einer Karte für das Jahr 117 n. Chr. fehlt Dakien nördlich der Donau. Wie prüfst du, ob die Karte stimmt?",
			"Dakien muss hinein, weil es seit 106 n. Chr. zum Reich gehörte.",
			[["Dakien bleibt draußen, weil der Fluss überall die Grenze war.", "Suche in der Lektion nach einer Ausnahme an der Donau."], ["Dakien bleibt draußen, weil 117 n. Chr. vor 106 n. Chr. liegt.", "Beide Jahre liegen nach Christus. In welche Richtung zählen sie?"]],
			"Dakien lag nördlich der Donau und gehörte seit 106 n. Chr. zum Reich. Es muss also auf der Karte von 117 n. Chr. erscheinen.",
		),
	],
	jobs: ["Beschreibe das Reich in allen vier Himmelsrichtungen.", "Was hielt das Reich zusammen?"],
	starts: ["Im Norden reichte es bis …", "Im Süden …", "In der Mitte lag …"],
	topic: "von der Stadt zum Weltreich",
	note: "117 n. Chr. umschloss Rom das Mittelmeer.",
};

const LATIN_HINTS: Record<string, string> = {
	aug: "Der heutige Name beginnt wie „Augusta“.",
	reg: "Der heutige Name beginnt wie „Regina“. Die Stadt liegt an der Donau.",
	kem: "Die Stadt liegt ganz im Süden, im Allgäu.",
	pas: "Die Stadt liegt im Osten, wo der Inn in die Donau mündet.",
	wei: "Der Ort liegt gleich neben der roten Linie.",
};
const frontier: StudioLesson = {
	id: "gpg5-limes",
	picture: border,
	explore: {
		kind: "tune",
		controls: [
			{ id: "b", label: "Ausbau", stops: ["Palisade", "Graben und Wall", "Steinmauer"] },
			{ id: "t", label: "Tor", stops: ["zu", "auf"] },
		],
		start: [0, 0],
		read: ([b, t]) =>
			`${["Zuerst bauten sie einen Zaun aus Holz.", "In Obergermanien kamen Graben und Wall dazu.", "In Raetien, im heutigen Bayern, stand später eine Steinmauer."][b]} ${t ? "Der Händler darf nach der Kontrolle durch." : "Der Händler wartet am Tor."}`,
		goal: ([b, t]) => b === 2 && t === 1,
	},
	finalLook: "b2 t1",
	hook: "Bau die Grenze bis zur Steinmauer aus. Öffne dann dem Händler das Tor!",
	found: "Der *Limes* war eine bewachte Grenze *mit Toren*.",
	pieces: [
		{
			title: "Zwischen Rhein und Donau",
			text: "Der Limes war etwa *550 km* lang: von Rheinbrohl am *Rhein* bis Eining an der *Donau*. Sonst bildeten die Flüsse selbst die Grenze.",
			picture: limesMap,
			look: "0",
		},
		{
			title: "Bewachen und kontrollieren",
			text: "Rund 900 *Wachtürme* und viele *Kastelle* mit Soldaten sicherten die Grenze. An den Toren wurden Händler und Reisende *kontrolliert*.",
			look: "b0 t1",
		},
		{
			title: "Die Römer in Bayern",
			text: "15 v. Chr. eroberten die Römer das Alpenvorland. Es wurde zur Provinz *Raetien* mit der Hauptstadt Augsburg. Um 260 n. Chr. gaben sie den Limes auf.",
			picture: limesMap,
			look: "0 aug",
		},
	],
	rounds: [
		spot(
			"Römische Namen, heutige Städte",
			"Tippe auf die Stadt mit diesem lateinischen Namen.",
			"0",
			ROMAN_TOWNS.map(([id, , , lon, lat], i) => [id, ...onLimes(lon, lat), `Punkt ${i + 1}`, 22]),
			ROMAN_TOWNS.map(([id, latin]) => [latin, id, LATIN_HINTS[id]]),
			"Augsburg, Regensburg, Kempten, Passau und Weißenburg waren schon römisch.",
			limesMap,
		),
		place(
			"boxes",
			"Stimmt das?",
			"Prüfe, was Leute über den Limes sagen.",
			[
				["j", "stimmt", "land"],
				["n", "stimmt nicht", "fire"],
			],
			[
				["Er reichte vom Rhein bis zur Donau.", "j", "Schau auf die Enden der roten Linie."],
				["Händler durften durch die Tore.", "j", "Der Händler im Bild hatte Glück."],
				["Zuerst war er aus Holz.", "j", "Wie heißt der Zaun aus Baumstämmen?"],
				["Niemand kam je hinüber.", "n", "Wozu gab es dann Tore?"],
				["Er war überall eine Steinmauer.", "n", "Die Mauer gab es nur in Raetien."],
				["Er leitete Wasser in die Städte.", "n", "Dafür bauten die Römer Wasserleitungen."],
			],
			"Der Limes war eine Kontrollgrenze, keine dichte Mauer.",
		),
		talk(
			"Kontrolle am Tor",
			"Du bist der Soldat. Was fragst und sagst du?",
			"trader",
			"soldier",
			[
				[
					"Salve! Ich möchte hinüber.",
					[
						["Halt! Was hast du auf dem Karren?", "", true],
						["Hier darf niemand durch.", "An den Toren durften Händler die Grenze überqueren."],
						["Geh einfach weiter.", "Am Limes wurde jeder kontrolliert."],
					],
				],
				[
					"Felle und Honig. Ich will sie auf dem Markt tauschen.",
					[
						["Handel ist hier verboten.", "Handel gab es über die Grenze hinweg sogar häufig."],
						["Gut. Ich sehe mir die Ware an.", "", true],
						["Dann gehört der Honig jetzt mir.", "Ein Soldat soll kontrollieren, nicht wegnehmen."],
					],
				],
				[
					"Und wozu stehen hier so viele Türme?",
					[
						["Damit wir das Meer sehen.", "Hier gibt es kein Meer."],
						["Die sind nur zur Zierde.", "Auf den Türmen stehen Wachen."],
						["Von dort überwachen wir die Grenze.", "", true],
					],
				],
			],
			"Danke! Auf dem Rückweg bringe ich römische Töpfe mit.",
			"So lief es an der Grenze: prüfen, dann durchlassen.",
		),
	],
	tip: "Wozu gab es Tore und Wachtürme?",
	slips: ["Handel war an den Toren erlaubt und üblich.", "Dafür bauten die Römer eigene Wasserleitungen."],
	practice: [
		type("laenge", "Wie viele Kilometer lang war der Limes etwa?", ["550", "550 km", "etwa 550"], "Er war etwa 550 km lang.", "Die Zahl steht in der ersten Erklärung."),
		tap("teile", "Was gehörte zum Limes? Tippe drei an.", ["Wachturm", "Pyramide", "Palisade", "Kastell", "Leuchtturm"], [0, 2, 3], "Pyramiden stehen in Ägypten.", "Denk an das Bild von der Grenze."),
	],
	bonus: [
		bonusTap(
			"bauspuren",
			"In einem Modell siehst du die spätere Grenzmauer der Römer in Raetien. Welche zwei Schilder gehören zu dieser Provinz?",
			["Die Steinmauer ersetzte eine Holzpalisade.", "Erst um 260 n. Chr. begann der Bau.", "Der gebaute Limes reichte bis Regensburg.", "In Augsburg lag die Hauptstadt."],
			[0, 3],
			"In Raetien ersetzte die Steinmauer die ältere Holzpalisade. Die Provinzhauptstadt war das heutige Augsburg.",
			"Suche eine Angabe zum Ausbau und eine zur Lage der Hauptstadt.",
		),
		choice(
			"eining",
			"Eine Klasse zeichnet den gebauten Limes über Eining hinaus nach Osten weiter. Was muss sie an der Karte ändern?",
			"Die Linie bei Eining beenden. Weiter östlich folgte die Grenze der Donau.",
			[["Die Linie am Rhein beenden. Östlich davon gab es nur Flussgrenzen.", "Zwischen Rhein und Donau lag gerade der gebaute Abschnitt."], ["Die Linie bis Augsburg ziehen. Dort lag die Provinzhauptstadt.", "Eine Provinzhauptstadt ist kein Beleg für das Ende einer Grenzanlage."]],
			"Bei Eining erreichte der gebaute Limes die Donau. Weiter östlich bildete dort der Fluss selbst die Grenze.",
		),
	],
	jobs: ["Beschreibe den Verlauf des Limes.", "„Niemand durfte hinüber.“ Stell das richtig."],
	starts: ["Der Limes begann am …", "Er endete an der …", "Sonst bildeten …"],
	topic: "eine Grenze mit Türmen und Toren",
	note: "Bewachte Grenze zwischen Rhein und Donau.",
};

const remains: StudioLesson = {
	id: "gpg5-roemer-spuren",
	picture: traces,
	explore: {
		kind: "finds",
		spots: [
			{ id: "tor", x: 124, y: 200, r: 74, label: "altes Steintor", ask: "Altes Steintor:", answer: "wie die *Porta Praetoria* in Regensburg, das Tor eines Lagers" },
			{ id: "turm", x: 300, y: 180, r: 52, label: "Turm am Waldrand", ask: "Turm am Waldrand:", answer: "ein *Wachturm* vom Limes" },
			{ id: "stein", x: 470, y: 280, r: 44, label: "Stein mit Zahlen an der Straße", ask: "Stein mit Zahlen:", answer: "ein *Meilenstein*: So weit ist es noch" },
			{ id: "bad", x: 650, y: 200, r: 60, label: "Becken mit Säulen", ask: "Becken mit Säulen:", answer: "*Thermen* wie in Weißenburg: ein großes Bad" },
			{ id: "geld", x: 660, y: 338, r: 46, label: "Kasten aus Glas", ask: "Im Glaskasten:", answer: "römische *Münzen* im Museum" },
		],
	},
	finalLook: "tor turm stein bad geld",
	hook: "Die Römer sind weg. Was haben sie in Bayern vergessen? Finde fünf Spuren!",
	found: "*Überreste* erzählen von Soldaten, Reisen und Alltag.",
	pieces: [
		{
			title: "Überreste deuten",
			text: "Frag jeden Fund: *Was sagt er über das Leben der Menschen?* Ein Wachturm erzählt vom Grenzschutz, ein Bad vom Alltag.",
			look: "turm bad",
		},
		{
			title: "Orte in Bayern",
			text: "In Eining zeigt das Kastell *Abusina*, wie Soldaten lebten. Die *Via Claudia Augusta* führte über die Alpen bis Augsburg und weiter zur Donau.",
			look: "tor stein",
		},
		{
			title: "Spuren in unserer Sprache",
			text: "Mit dem Steinbau kamen lateinische Wörter: Aus *murus* wurde Mauer, aus *fenestra* wurde Fenster.",
			picture: words,
		},
	],
	rounds: [
		place(
			"boxes",
			"Was erzählt der Überrest?",
			"Ordne die Funde zu.",
			[
				["m", "Militär und Grenze", "fire"],
				["v", "Verkehr und Handel", "sun"],
				["a", "Alltag und Freizeit", "water"],
				["s", "Sprache", "people"],
			],
			[
				["Nordtor eines Legionslagers", "m", "Im Lager lebten rund 6000 Soldaten."],
				["Reste eines Wachturms", "m", "Von dort überwachte man die Grenze."],
				["Straße mit Meilenstein", "v", "Er zeigte Reisenden die Entfernung."],
				["Münzen aus Rom", "v", "Damit bezahlte man im ganzen Reich."],
				["Bad mit warmem und kaltem Becken", "a", "Hier erholte man sich und traf andere."],
				["das Wort „Ziegel“", "s", "Es kommt vom lateinischen „tegula“."],
			],
			"Jeder Überrest beantwortet eine Frage über die Römer.",
		),
		place(
			"rows",
			"Aus Latein wird Deutsch",
			"Welches deutsche Wort entstand daraus?",
			[
				["m", "murus", "people"],
				["f", "fenestra", "people"],
				["c", "cellarium", "people"],
				["t", "tegula", "people"],
				["v", "vinum", "people"],
			],
			[
				["Mauer", "m", "Sprich beide laut: Der Anfang klingt gleich."],
				["Fenster", "f", "Beide beginnen mit „fen“."],
				["Keller", "c", "Das c wurde wie k gesprochen."],
				["Ziegel", "t", "Er liegt auf dem Dach."],
				["Wein", "v", "Das v wurde wie w gesprochen."],
			],
			"Du sprichst jeden Tag ein bisschen Latein!",
		),
		spot(
			"Führung im Museum",
			"Besucher fragen. Tippe auf den passenden Überrest.",
			"0",
			[
				["tor", 124, 200, "altes Steintor", 74],
				["turm", 300, 180, "Turm am Waldrand", 52],
				["stein", 470, 280, "Stein mit Zahlen an der Straße", 44],
				["bad", 650, 200, "Becken mit Säulen", 60],
				["geld", 660, 338, "Kasten aus Glas", 46],
			],
			[
				["Wo haben sich die Römer erholt?", "bad", "Such etwas mit Wasser."],
				["Womit haben sie bezahlt?", "geld", "Such etwas Kleines, Rundes."],
				["Woher wusste man, wie weit es noch ist?", "stein", "Such an der Straße."],
				["Von wo aus haben sie die Grenze beobachtet?", "turm", "Von oben sieht man weiter."],
				["Wo ging man in das Lager der Soldaten hinein?", "tor", "Such einen Durchgang."],
			],
			"Eine tolle Führung!",
		),
	],
	tip: "Sprich die Wörter laut. Welches klingt ähnlich wie Fenster?",
	slips: ["Aus murus wurde Mauer.", "Aus vinum wurde Wein."],
	practice: [
		type("mauer", "Welches deutsche Wort entstand aus „murus“?", ["Mauer", "die Mauer"], "Aus murus wurde Mauer.", "Man baut sie aus Steinen."),
		choice("thermen", "Was waren Thermen?", "große Badeanlagen", [["Lager für Soldaten", "Die hießen Kastelle."], ["Straßen über die Alpen", "Eine hieß Via Claudia Augusta."]], "In Weißenburg kannst du welche besichtigen.", "Denk an ein Thermalbad."),
	],
	bonus: [
		choice(
			"krug",
			"Eine Scherbe aus Augsburg gehörte zu einem Krug aus Italien. Was belegt dieser Fund über den Transport?",
			"Ein Stück aus Italien gelangte bis nach Augsburg.",
			[["Der Krug kam genau auf der Via Claudia Augusta an.", "Die Straße wäre möglich. Verrät die Scherbe auch die genaue Route?"], ["Der Besitzer brachte den Krug selbst aus Italien mit.", "Die Herkunft eines Gegenstands verrät noch nicht, wer ihn transportierte."]],
			"Das Stück stammt aus Italien und wurde in Augsburg gefunden. Damit ist der Transport zwischen den Regionen belegt. Wer es auf welchem Weg brachte, bleibt offen.",
		),
		bonusTap(
			"orte",
			"Ein Museum sucht zwei Orte für eine Ausstellung über römische Soldaten in Bayern. Welche Überreste zeigen direkt ihre Lager?",
			["Thermen in Weißenburg", "Nordtor in Regensburg", "Kastell Abusina in Eining", "Meilenstein der Via Claudia Augusta"],
			[1, 2],
			"Das Nordtor in Regensburg gehörte zum Legionslager. Das Kastell Abusina in Eining war selbst ein Lager für Soldaten.",
			"Ein Straßenstein belegt einen Weg. Suche Bauwerke, die zu einem Militärlager gehörten.",
		),
	],
	jobs: ["Was verrät ein römischer Überrest?", "Plane einen Ausflug mit drei Fragen."],
	starts: ["In … steht noch …", "Dort haben die Menschen …", "Das zeigt, dass …"],
	topic: "Tore, Thermen und lateinische Wörter",
	note: "Tore, Straßen und Wörter blieben bis heute.",
};

export const PAST: StudioLesson[] = [time, hunters, farmers, change, river, works, today, realm, frontier, remains];
