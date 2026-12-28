// Lernbereich 1: the research trailer.
import {
	advert, blurred, factsAndValues, fairSet, fiveKey, growth, keyTree, lampPlan, plot, pondLamp, scope, twoDishes,
} from "../scenes/methods";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, place, spot, talk, tap, tune, type } from "./make";

const experiment: StudioLesson = {
	id: "b6-forschen",
	picture: twoDishes,
	explore: {
		kind: "beats",
		calls: ["Samen verteilen", "Nur links gießen", "Fünf Tage warten"],
		captions: [
			"Romy hat zwanzig *gleiche* Bohnensamen und zwei gleiche Schalen.",
			"In jede Schale kommen *zehn* Samen. Beide stehen am selben Fenster.",
			"Nur ein Unterschied: Links wird das Papier *feucht*, rechts bleibt es *trocken*.",
			"Links keimen *8 von 10* Samen, rechts *keiner*. Bohnensamen brauchen Wasser zum Keimen.",
		],
	},
	finalLook: "3",
	hook: "Brauchen Bohnen *Wasser* zum Keimen? Frag sie mit einem Versuch!",
	found: "Nur *eine* Bedingung war anders. Darum kennst du jetzt die Ursache.",
	pieces: [
		{
			title: "Erst die Frage",
			text: "Eine *Hypothese* ist eine Antwort, die du *prüfen* kannst. Sie darf auch falsch sein.",
			chips: [
				[c("plant", "Trockene Bohnen keimen nicht.", "Beobachtung")],
				[c("mind", "Brauchen sie Wasser?", "Frage")],
				[c("tool", "Ohne Wasser keimt keine Bohne.", "Hypothese")],
			],
			leads: true,
			look: "0",
		},
		{
			title: "Nur eins ist anders",
			text: "Was du absichtlich veränderst, heißt *Variable*. Was gleich bleibt, heißt *Konstante*. Der *Kontrollansatz* zeigt, was ohne die Veränderung passiert.",
			chips: [
				[c("water", "Wasser", "Variable")],
				[c("tool", "Temperatur", "Konstante"), c("tool", "Samenart", "Konstante")],
			],
			look: "2",
		},
		{
			title: "Einer reicht nicht",
			text: "Zwei feuchte Samen sind nicht gekeimt. Das ist *Zufall*, kein Gegenbeweis. Darum nimmst du *viele* Samen und *wiederholst* den Versuch.",
			look: "3",
		},
	],
	rounds: [
		place(
			"steps",
			"Der Weg zum Ergebnis",
			"Bring die vier Schritte in die richtige Reihenfolge.",
			[["s1", "Schritt 1", "mind"], ["s2", "Schritt 2", "tool"], ["s3", "Schritt 3", "plant"], ["s4", "Schritt 4", "light"]],
			[
				["Frage und Vermutung aufschreiben", "s1", "Am Anfang legst du fest, was du wissen willst."],
				["Versuch und Kontrolle planen", "s2", "Planen kannst du erst, wenn die Frage feststeht."],
				["durchführen und Protokoll führen", "s3", "Dafür brauchst du schon einen Plan."],
				["vergleichen und die Vermutung prüfen", "s4", "Das geht erst, wenn du Ergebnisse hast."],
			],
			"Genau so arbeiten Forscherinnen und Forscher!",
		),
		tune(
			"Der faire Vergleich",
			"Ansatz A steht fest. Stell *Ansatz B* so ein, dass er zur Frage passt.",
			[
				{ id: "w", label: "Papier", stops: ["feucht", "trocken"] },
				{ id: "t", label: "Temperatur", stops: ["20 °C", "5 °C"] },
				{ id: "s", label: "Samen", stops: ["Bohne", "Kresse"] },
			],
			[1, 1, 1],
			(set) => {
				const n = set.filter((v) => v === 1).length;
				return n === 0
					? "Beide Ansätze sind *gleich*. So siehst du keinen Unterschied."
					: n === 1
						? "*Ein* Unterschied: Das ist ein fairer Vergleich."
						: `*${n} Unterschiede*: Welcher war die Ursache? Das weiß niemand.`;
			},
			[
				["Brauchen Bohnen *Wärme*?", ([w, t, s]) => w === 0 && t === 1 && s === 0, "Nur die Temperatur darf anders sein als in Ansatz A."],
				["Keimen *Bohne und Kresse* gleich gut?", ([w, t, s]) => w === 0 && t === 0 && s === 1, "Nur die Samenart darf anders sein als in Ansatz A."],
				["Brauchen Bohnen *Wasser*?", ([w, t, s]) => w === 1 && t === 0 && s === 0, "Nur das Papier darf anders sein als in Ansatz A."],
			],
			"Drei Fragen, und jedes Mal nur ein Unterschied!",
			{ picture: fairSet },
		),
		mark(
			"notes",
			"Emils Fehler",
			"Emil prüft auch, ob Bohnen Wasser brauchen. Tipp *drei Fehler* in seinem Plan an.",
			[
				["In Schale A liegen Bohnen, in Schale B liegt Kresse.", "Genau: Zwei Samenarten lassen sich hier nicht vergleichen.", true],
				["Schale A wird feucht, Schale B bleibt trocken.", "Das ist kein Fehler, sondern die Variable."],
				["Schale A steht am Fenster, Schale B im Kühlschrank.", "Genau: Jetzt ist auch die Temperatur anders.", true],
				["Ich zähle jeden Tag um 8 Uhr.", "Das ist gut: So passen die Zahlen zueinander."],
				["In jede Schale kommt ein einziger Same.", "Genau: Ein einzelner Same kann auch zufällig nicht keimen.", true],
			],
			"Drei Fehler gefunden. Jetzt kann Emil neu planen!",
		),
	],
	tip: "Wie viele Dinge dürfen verschieden sein?",
	slips: [
		"Hier sind Samenart, Wärme und Wasser verschieden. Was war dann die Ursache?",
		"Womit willst du den feuchten Ansatz vergleichen?",
	],
	practice: [
		type("t1", "Du veränderst in einem Versuch *absichtlich* eine Größe.\nWie heißt sie mit dem Fachwort?", ["Variable", "die Variable"], "Die Variable veränderst du, die Konstanten bleiben gleich.", "Das Wort klingt wie „variieren“, also verändern."),
		choice("c1", "Emil sagt: „Der Same ist nach zwei Tagen dicker als vorher.“\nWas ist das?", "eine Beobachtung", [["eine Hypothese", "Eine Hypothese ist eine Vermutung. Emil beschreibt aber, was er sieht."], ["eine Fehlerquelle", "Eine Fehlerquelle macht den Vergleich unsicher. Hier wird nur etwas festgestellt."], ["ein Kontrollansatz", "Der Kontrollansatz ist eine zweite Schale zum Vergleichen."]], "Emil stellt etwas fest, das alle sehen und nachmessen können. Er erklärt noch nichts.", "Hat Emil das gesehen oder vermutet?"),
		tap("t2", "Romy prüft, ob Bohnen *Licht* zum Keimen brauchen.\nWas muss in beiden Schalen *gleich* sein?", ["die Temperatur", "die Menge Wasser", "die Helligkeit", "die Zahl der Bohnen"], [0, 1, 3], "Nur das Licht darf verschieden sein. Alles andere sind Konstanten.", "Was ist hier die Variable? Alles andere bleibt gleich."),
	],
	bonus: [
		choice("b1", "Schale A: feucht, am Fenster bei 20 °C, 9 von 10 keimen.\nSchale B: trocken, im Kühlschrank bei 5 °C, keiner keimt.\nWas darfst du daraus schließen?", "Wasser oder Wärme kann der Grund sein.", [["Ohne Wasser keimt keine Bohne.", "Vielleicht. Aber Schale B war auch kalt."], ["Ohne Wärme keimt keine Bohne.", "Vielleicht. Aber Schale B war auch trocken."], ["Die Samen in Schale B waren krank.", "Dafür gibt es hier keinen Hinweis."]], "Zwei Bedingungen waren zugleich verschieden. Der Versuch kann nicht entscheiden, welche davon gewirkt hat.", "Zähl die Unterschiede zwischen Schale A und Schale B."),
		tap("b2", "Drei Gruppen machen denselben Versuch.\nFeucht keimen 8, 9 und 7 von 10 Samen, trocken immer 0.\nWelche *zwei* Sätze sind damit belegt?", ["Das Ergebnis ließ sich wiederholen.", "Bohnen brauchen Dünger zum Keimen.", "Jeder feuchte Same keimt.", "Trocken keimte in keiner Gruppe ein Same."], [0, 3], "Von Dünger war nie die Rede, und feucht blieben in jeder Gruppe einzelne Samen liegen.", "Prüf jeden Satz einzeln an den Zahlen."),
	],
	jobs: [
		"Plane mit 20 Bohnensamen einen Versuch: Brauchen sie Wasser?",
		"Feucht keimen 9 von 10, trocken 2 von 10. Werte das aus.",
	],
	starts: ["Ich lege je zehn Samen …", "Die Variable ist …", "Gleich bleiben …"],
	topic: "Fair vergleichen mit einem Versuch",
	note: "Feucht keimen 8 von 10, trocken keiner.",
};

const LENSES: Control = { id: "o", label: "Objektiv", stops: ["4×", "10×", "40×"] };
const SLIDE: Control = { id: "p", label: "Zwiebelhaut", stops: ["dünn", "dick"] };
const TIMES = [40, 100, 400];
const microscope: StudioLesson = {
	id: "b6-mikroskop",
	picture: scope,
	explore: {
		kind: "tune",
		controls: [SLIDE, LENSES],
		start: [1, 2],
		read: ([p, o]) =>
			`Okular 10× mal Objektiv ${LENSES.stops[o]} = *${TIMES[o]}-fach*. ${p ? "Das Licht kommt kaum durch!" : ["Viele Zellen, klein und dicht.", "Zellwände und Zellkerne sind gut zu sehen.", "Nur noch ein kleiner Ausschnitt passt ins Bild."][o]}`,
		goal: ([p, o]) => p === 0 && o === 1,
	},
	finalLook: "p0 o1",
	hook: "Oje, alles dunkel! Stell so ein, dass du *viele Zellen* mit ihren Zellkernen siehst.",
	found: "Dünn muss die Haut sein. Und *stärker* ist nicht immer *besser*.",
	pieces: [
		{
			title: "Lupe oder Mikroskop?",
			text: "Mit der *Lupe* siehst du ganze kleine Dinge, zum Beispiel eine Feder. Beim *Lichtmikroskop* scheint Licht durch ein dünnes *Präparat*. So werden Zellen sichtbar.",
			look: "p0 o0",
		},
		{
			title: "Zwei Linsen, eine Rechnung",
			text: "*Okular* und *Objektiv* vergrößern gemeinsam. Du nimmst die beiden Zahlen *mal*.",
			chips: [[c("tool", "10×", "Okular"), c("plain", "·"), c("tool", "4×", "Objektiv"), c("plain", "="), c("light", "40-fach", "zusammen")]],
		},
		{
			title: "Vorsicht, Glas!",
			text: "Beginne mit dem *kleinsten* Objektiv. Schau beim Drehen von der *Seite* und halte *Abstand* zum Deckglas. Drück nie darauf.",
			look: "p0 o2",
		},
		{
			title: "Zeichnen, was da ist",
			text: "Zeichne nur, was du *wirklich* siehst. Beschrifte es und schreib die *Vergrößerung* dazu. Grüne Chloroplasten gibt es in der Zwiebelhaut nicht.",
			look: "p0 o1",
		},
	],
	rounds: [
		spot(
			"Kennst du die Teile?",
			"Malik nennt ein Teil. Tipp es am Mikroskop an.",
			"p0 o1",
			[["oku", 174, 38, "oben, wo du hineinschaust", 34], ["obj", 174, 184, "unten am Rohr, dicht über dem Präparat", 34], ["tisch", 98, 246, "die flache Platte", 34], ["trieb", 276, 292, "das runde Rad an der Seite", 34], ["licht", 174, 324, "unten im Fuß", 34]],
			[
				["Hier schaust du hinein: das *Okular*.", "oku", "Dein Auge ist ganz oben am Rohr."],
				["Damit stellst du scharf: das *Triebrad*.", "trieb", "Such ein rundes Rad zum Drehen."],
				["Hier liegt das Präparat: der *Objekttisch*.", "tisch", "Such eine flache Platte."],
				["Es sitzt dicht über dem Präparat: das *Objektiv*.", "obj", "Such das kurze Rohr mit dem bunten Ring."],
				["Sie leuchtet von unten durch: die *Lampe*.", "licht", "Such im Fuß des Mikroskops."],
			],
			"Alle fünf Teile gefunden!",
		),
		place(
			"steps",
			"Vom Präparat zur Zeichnung",
			"Bring die Schritte in die richtige Reihenfolge.",
			[["s1", "Schritt 1", "plant"], ["s2", "Schritt 2", "tool"], ["s3", "Schritt 3", "light"], ["s4", "Schritt 4", "mind"]],
			[
				["eine dünne Zwiebelhaut auflegen", "s1", "Ohne Präparat gibt es nichts zu sehen."],
				["mit dem kleinsten Objektiv scharf stellen", "s2", "So findest du zuerst die richtige Stelle."],
				["vorsichtig stärker vergrößern", "s3", "Das kommt erst, wenn das Bild einmal scharf war."],
				["zeichnen und beschriften", "s4", "Zeichnen kannst du erst, was du scharf siehst."],
			],
			"In dieser Reihenfolge bleibt auch das Glas heil.",
		),
		place(
			"boxes",
			"Was gehört in die Zeichnung?",
			"Romy zeichnet ihre Zwiebelhaut. Hilf ihr beim Entscheiden.",
			[["j", "kommt hinein", "plant"], ["n", "bleibt draußen", "body"]],
			[
				["die Zellwände, die sie sieht", "j", "Alles, was klar zu erkennen ist, darf hinein."],
				["Chloroplasten, weil Pflanzen sie oft haben", "n", "In der Zwiebelhaut sind keine zu sehen."],
				["die Vergrößerung: 100-fach", "j", "Ohne diese Zahl weiß niemand, wie klein alles ist."],
				["Farben, damit es schöner aussieht", "n", "Die Zeichnung soll zeigen, was da ist."],
				["der Name „Zellkern“ mit einem Strich", "j", "Beschriftungen machen die Zeichnung verständlich."],
			],
			"Eine ehrliche Zeichnung. So geht das!",
		),
	],
	tip: "Womit findest du eine Stelle am leichtesten?",
	slips: [
		"Dann siehst du nur einen winzigen Ausschnitt und kommst dem Glas sehr nah.",
		"Durch ein dickes Präparat kommt kaum Licht.",
	],
	practice: [
		type("t1", "Das Okular vergrößert 10-fach, das Objektiv 10-fach.\nWie stark ist das Bild vergrößert?", ["100", "100-fach", "100fach", "100 fach", "100×", "100x"], "10 · 10 = 100. Das Bild ist 100-fach vergrößert.", "Nimm die beiden Zahlen mal."),
		choice("c1", "Emil hat ein ganzes Stück Zwiebel unter das Mikroskop gelegt.\nWas sieht er?", "ein dunkles Bild", [["einzelne Zellkerne", "Dafür müsste Licht durch eine einzige Zellschicht fallen."], ["grüne Chloroplasten", "In der Zwiebel gibt es keine, und zu sehen ist hier fast nichts."], ["eine ganze Pflanze", "Ein Mikroskop zeigt immer nur einen kleinen Ausschnitt."]], "Durch das dicke Stück kommt kaum Licht. Darum braucht man eine dünne Haut.", "Das Licht kommt von unten. Kommt es durch?"),
		tap("t2", "Wofür reicht schon eine *Lupe*?", ["ein Zellkern", "die Beine eines Käfers", "die Äste einer Feder", "eine einzelne Zelle der Zwiebelhaut"], [1, 2], "Käferbeine und Federäste sind klein, aber nicht winzig. Zelle und Zellkern brauchen das Mikroskop.", "Was erkennst du fast schon mit bloßem Auge?"),
	],
	bonus: [
		choice("b1", "Bei 40-facher Vergrößerung passen 10 Zellen nebeneinander ins Bild.\nDu wechselst auf 400-fach.\nWas siehst du jetzt?", "etwa 1 Zelle", [["etwa 100 Zellen", "Stärker vergrößert heißt: Alles wird größer. Passt dann mehr hinein?"], ["weiter 10 Zellen", "Dann hätte sich nichts verändert. Die Zellen sind aber größer geworden."], ["gar keine Zellen", "Zellen sind noch da, nur viel größer."]], "Alles erscheint zehnmal so groß. Darum passt nur noch ein Zehntel ins Bild.", "Wie viel größer erscheint jede Zelle?"),
		tap("b2", "Knacks! Emils Deckglas ist zerbrochen.\nWelche *zwei* Sätze erklären das?", ["Ich habe gleich das längste Objektiv genommen.", "Ich habe die Lampe eingeschaltet.", "Ich habe beim Drehen nicht von der Seite geschaut.", "Ich habe eine dünne Haut aufgelegt."], [0, 2], "Das lange Objektiv kommt dem Glas sehr nah. Wer nicht von der Seite schaut, merkt es zu spät.", "Wodurch kann etwas gegen das Glas stoßen?"),
	],
	jobs: [
		"Beschreibe in vier Schritten, wie du eine Zwiebelhaut ansiehst.",
		"Eine Skizze ohne Vergrößerung, mit erfundenem Grün: Was besserst du aus?",
	],
	starts: ["Zuerst lege ich …", "Ich beginne mit dem …", "Danach …"],
	topic: "Zellen sehen mit dem Mikroskop",
	note: "100-fach vergrößert: Zelle an Zelle.",
};

const identify: StudioLesson = {
	id: "b6-bestimmen",
	picture: keyTree,
	explore: {
		kind: "choose",
		options: [
			{ text: "Amsel", say: "*Federn?* Ja! Schon nach einer Frage bist du am Ziel: Es ist eine *Amsel*.", at: [130, 270, 52] },
			{ text: "Grasfrosch", say: "Keine Federn. *Haut feucht?* Ja, und sie hat viele Drüsen: ein *Grasfrosch*.", at: [410, 300, 46] },
			{ text: "Zauneidechse", say: "Keine Federn, keine feuchte Haut, sondern trockene *Hornschuppen*: eine *Zauneidechse*.", at: [650, 306, 48] },
		],
	},
	finalLook: "3",
	hook: "Welches *Tier* ist das? Schick alle drei durch den Schlüssel!",
	found: "Zwei Fragen genügen für drei Tiere. Jede Antwort führt auf *einen* Weg.",
	pieces: [
		{
			title: "Überall dasselbe fragen",
			text: "Bei einem *Vergleich* prüfst du an jedem Tier *dieselben* Merkmale. Bei Wirbeltieren helfen diese drei:",
			chips: [[c("animal", "Haut, Federn, Fell"), c("water", "Atmung"), c("plant", "Entwicklung")]],
		},
		{
			title: "Immer zwei Wege",
			text: "Ein *Bestimmungsschlüssel* fragt Schritt für Schritt. Jedes Mal gibt es genau *zwei* Antworten. Das nennt man *dichotom*.",
			picture: fiveKey,
			look: "0",
		},
		{
			title: "Offen lassen ist erlaubt",
			text: "Ist ein Merkmal nicht zu erkennen, *rätst* du nicht. Du schreibst: Bestimmung *offen*. Außerdem kennt ein Schlüssel nur die Arten, die *in ihm* stehen.",
			picture: blurred,
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Merkmal oder nur ein Eindruck?",
			"Was hilft beim Bestimmen wirklich?",
			[["m", "sichtbares Merkmal", "tool"], ["e", "nur ein Eindruck", "mind"]],
			[
				["Das Tier hat Federn.", "m", "Federn kannst du sehen und prüfen."],
				["Das Tier sieht nett aus.", "e", "Nett ist eine Meinung. Jeder sieht das anders."],
				["Die Haut glänzt feucht.", "m", "Das ist auf einem guten Foto zu erkennen."],
				["Bestimmt ist es ein Säugetier.", "e", "Das ist schon geraten. Woran erkennst du es?"],
				["Auf dem Rücken liegen Schuppen.", "m", "Die Körperbedeckung ist ein gutes Merkmal."],
				["Es wirkt irgendwie gefährlich.", "e", "Ein Gefühl ist kein Merkmal."],
			],
			"Sauber getrennt: Merkmale zählen, Gefühle nicht.",
		),
		place(
			"boxes",
			"Fünf Tiere, ein Schlüssel",
			"Geh für jedes Tier oben los. Bei welchem Buchstaben kommt es an?",
			[["A", "A", "animal"], ["B", "B", "animal"], ["C", "C", "water"], ["D", "D", "water"], ["E", "E", "animal"]],
			[
				["Amsel", "A", "Beginne bei der ersten Frage: Hat sie Federn?"],
				["Igel", "B", "Keine Federn. Aber am Bauch hat er Fell."],
				["Bachforelle", "C", "Sie hat weder Federn noch Haare. Womit schwimmt sie?"],
				["Grasfrosch", "D", "Keine Flossen. Wie fühlt sich seine Haut an?"],
				["Zauneidechse", "E", "Ihre Haut ist trocken. Geh bis zur letzten Frage."],
			],
			"Alle fünf sind am richtigen Ziel!",
			fiveKey,
		),
		mark(
			"notes",
			"Ein guter Vergleich",
			"Emil vergleicht Frosch und Eidechse. Tipp die *drei* Sätze an, die an *beiden* Tieren dasselbe prüfen.",
			[
				["Der Frosch hat feuchte, die Eidechse trockene Haut.", "Genau: beide Male die Haut.", true],
				["Der Frosch quakt, die Eidechse hat vier Beine.", "Hier geht es einmal um Laute, einmal um Beine."],
				["Der Frosch laicht im Wasser, die Eidechse legt Eier an Land.", "Genau: beide Male die Eiablage.", true],
				["Der Frosch ist braun, die Eidechse ist schnell.", "Farbe und Tempo sind zwei verschiedene Merkmale."],
				["Kaulquappen leben im Wasser, junge Eidechsen an Land.", "Genau: beide Male die Jungtiere.", true],
			],
			"Dreimal dasselbe Merkmal. Das ist ein echter Vergleich!",
		),
	],
	tip: "Denk an die Tabelle beim Vergleichen: Was steht in jeder Zeile?",
	slips: [
		"Dann passen die Angaben nicht zueinander.",
		"Ein kleiner Frosch und ein großer Frosch sind beide Frösche.",
	],
	practice: [
		choice("c1", "Auf Emils Foto ist ein Tier zu sehen, aber die Haut ist unscharf.\nWas schreibt er auf?", "Bestimmung offen", [["bestimmt ein Frosch", "Das wäre geraten. Die Haut ist nicht zu erkennen."], ["Tier unbekannt, neue Art", "Ein schlechtes Foto ist noch keine Entdeckung."], ["kein Wirbeltier", "Auch das kann er auf dem Foto nicht prüfen."]], "Fehlt der Beleg, bleibt das Ergebnis offen. Emil kann später ein besseres Foto machen.", "Raten ist nicht erlaubt."),
		type("t1", "An jeder Stelle eines dichotomen Schlüssels stehst du an einer Kreuzung.\nWie viele Antworten gibt es dort?", ["2", "zwei"], "Dichotom heißt zweigeteilt: Es gibt immer zwei Wege.", "Schau auf den Schlüssel: ja oder …"),
		tap("t2", "Romy ordnet Wirbeltiere in Gruppen.\nWelche Fragen helfen ihr dabei?", ["Ist das Tier niedlich?", "Womit ist der Körper bedeckt?", "Wie atmet das Tier?", "Wie entwickeln sich die Jungen?"], [1, 2, 3], "Körperbedeckung, Atmung und Entwicklung lassen sich prüfen. Niedlich ist eine Meinung.", "Welche Frage beantwortet jeder anders?"),
	],
	bonus: [
		choice("b1", "Ein Schlüssel kennt nur Amsel, Grasfrosch und Zauneidechse.\nDu findest ein Tier ohne Beine, mit trockenen Hornschuppen. Der Schlüssel führt zur Zauneidechse.\nWas ist passiert?", "Die Art fehlt im Schlüssel.", [["Die Eidechse hat ihre Beine verloren.", "Eidechsen verlieren höchstens den Schwanz."], ["Das Tier ist ein Grasfrosch.", "Der hat eine feuchte Haut ohne Schuppen."], ["Hornschuppen sind kein Merkmal.", "Doch, sie sind gut zu erkennen."]], "Es war eine Blindschleiche. Ein Schlüssel führt immer zu einer der Arten, die in ihm stehen, auch wenn sie nicht passt.", "Welche Tiere kann dieser Schlüssel überhaupt nennen?"),
		tap("b2", "Du baust selbst einen Schlüssel.\nWelche *zwei* Fragen trennen *Bachforelle* und *Zauneidechse*?", ["Hat das Tier Federn?", "Hat das Tier eine Wirbelsäule?", "Hat das Tier Flossen?", "Hat das Tier vier Beine?"], [2, 3], "Bei Federn heißt es zweimal nein, bei der Wirbelsäule zweimal ja. Solche Fragen trennen die beiden nicht.", "Beantworte jede Frage für beide Tiere. Wo sind die Antworten verschieden?"),
	],
	jobs: [
		"Baue einen Schlüssel für Amsel, Grasfrosch und Zauneidechse.",
		"Ein Tier ist nur von hinten zu sehen. Was kannst du bestimmen?",
	],
	starts: ["Zuerst frage ich: …", "Wenn ja, …", "Wenn nein, …"],
	topic: "Mit zwei Fragen zum Namen",
	note: "Kein Gefieder, trockene Haut: Zauneidechse!",
};

const GAUGE_DAYS: Control = { id: "t", label: "Tag", stops: ["1", "2", "3", "4", "5"] };
const GAUGE_CM: Control = { id: "l", label: "Länge in cm", stops: ["1", "2", "3", "4", "5", "6", "7"], slider: true };
const point = (day: number, cm: number) => ([t, l]: number[]) => t + 1 === day && l + 1 === cm;
const records: StudioLesson = {
	id: "b6-quellen",
	picture: growth,
	explore: {
		kind: "beats",
		calls: ["Tag 1 messen", "Tag 3 messen", "Tag 5 messen", "Punkte verbinden"],
		captions: [
			"Malik misst einen Bohnenspross. Rechts wartet ein leeres *Diagramm*.",
			"*Tag 1*: Der Spross ist *2 cm* lang. Der erste Punkt sitzt.",
			"*Tag 3*: Schon *4 cm*! Der Punkt rückt nach rechts und nach oben.",
			"*Tag 5*: *7 cm*. Drei Messwerte, drei Punkte.",
			"Die Linie zeigt den *Verlauf*. Warum die Bohne wächst, zeigt sie nicht.",
		],
	},
	finalLook: "4",
	hook: "Wie wird aus einer *Bohne* eine *Linie*? Miss drei Mal und schau zu.",
	found: "Ein *Liniendiagramm* zeigt auf einen Blick, wie sich etwas verändert.",
	pieces: [
		{
			title: "Das Protokoll",
			text: "So können andere deinen Versuch *nachmachen*. Jeder Teil hat seinen Platz.",
			chips: [
				[c("mind", "Frage"), c("tool", "Material"), c("tool", "Durchführung")],
				[c("plant", "Beobachtung"), c("light", "Auswertung")],
			],
			leads: true,
		},
		{
			title: "Zahl und Einheit",
			text: "Eine *Tabelle* nennt über jeder Spalte die *Größe* und ihre *Einheit*. Nur „7“ sagt nichts. „7 cm am Tag 5“ sagt alles.",
			picture: plot,
			look: "t4 l6",
		},
		{
			title: "Beobachtet oder erklärt?",
			text: "Halte beides getrennt: was du *gemessen* hast und womit du es *erklärst*.",
			chips: [
				[c("plant", "Der Spross ist 7 cm lang.", "Beobachtung")],
				[c("mind", "Er hatte genug Wasser.", "Erklärung")],
			],
			look: "3",
		},
		{
			title: "Kann ich das glauben?",
			text: "Vier Fragen prüfen jede *Quelle*: *Wer* schreibt? Mit welchen *Belegen*? In welcher *Absicht*? *Wann*?",
			picture: advert,
			look: "0",
		},
	],
	rounds: [
		place(
			"rows",
			"Jeder Satz an seinen Platz",
			"Romys Protokoll ist durcheinandergeraten. Leg jeden Satz zum richtigen Teil.",
			[["f", "Frage", "mind"], ["m", "Material", "tool"], ["d", "Durchführung", "tool"], ["b", "Beobachtung", "plant"], ["a", "Auswertung", "light"]],
			[
				["Wie schnell wächst ein Bohnenspross?", "f", "Dieser Satz endet mit einem Fragezeichen."],
				["Topf, Erde, Bohne, Lineal", "m", "Das sind die Dinge, die sie braucht."],
				["Ich messe an Tag 1, 3 und 5.", "d", "Hier steht, was Romy tut."],
				["An Tag 5 ist der Spross 7 cm lang.", "b", "Das hat sie abgelesen."],
				["Er wuchs am Ende schneller als am Anfang.", "a", "Hier vergleicht sie ihre Messwerte."],
			],
			"Das Protokoll ist wieder in Ordnung.",
		),
		tune(
			"Setz die Punkte",
			"Links steht die Tabelle. Trag die drei Messwerte ins Diagramm ein.",
			[GAUGE_DAYS, GAUGE_CM],
			[1, 0],
			([t, l]) => `Dein Punkt: *Tag ${t + 1}*, *${l + 1} cm*.`,
			[
				["Trag den Wert von *Tag 1* ein.", point(1, 2), "Lies in der Tabelle die Länge an Tag 1 ab."],
				["Jetzt den Wert von *Tag 3*.", point(3, 4), "Geh erst nach rechts zu Tag 3, dann nach oben."],
				["Und zuletzt *Tag 5*.", point(5, 7), "In der letzten Zeile der Tabelle steht der größte Wert."],
			],
			"Drei Punkte, genau wie in der Tabelle!",
			{ picture: plot },
		),
		place(
			"boxes",
			"Wachstumswasser im Test",
			"Sieh dir beide Blätter an. Was spricht *für* eine Quelle, was macht dich *misstrauisch*?",
			[["g", "spricht für sie", "plant"], ["s", "macht misstrauisch", "body"]],
			[
				["Name und Jahr stehen dabei.", "g", "So kannst du nachfragen und das Alter prüfen."],
				["Sie will etwas verkaufen.", "s", "Wer verkaufen will, lobt sein Produkt."],
				["Sie zeigt Messwerte mit Einheiten.", "g", "Belege machen eine Aussage prüfbar."],
				["Dort steht nur „Super!“.", "s", "Ein Ausruf ist kein Beleg."],
				["Sie vergleicht mit und ohne das Mittel.", "g", "Ein Vergleich zeigt, ob das Mittel wirkt."],
			],
			"Gut geprüft! Und das Wasser wirkte in Versuch 3 gar nicht.",
			advert,
		),
	],
	tip: "Eine 7 allein: Sind das Zentimeter, Tage oder Bohnen?",
	slips: [
		"Zahlen ohne Beschriftung kann niemand verstehen.",
		"Eine Bewertung kommt später. In die Tabelle gehören Werte.",
	],
	practice: [
		type("t1", "Am ersten Tag ist ein Spross 2 cm lang, am letzten Tag 7 cm.\nWie viele Zentimeter ist er gewachsen?", ["5", "5 cm", "fünf"], "7 cm − 2 cm = 5 cm. So viel kam dazu.", "Rechne den Unterschied aus."),
		choice("c1", "Das Diagramm zeigt den Spross an Tag 1, 3 und 5.\nWas kannst du daraus *nicht* ablesen?", "warum er wächst", [["wann er 4 cm lang war", "Doch: Der Punkt bei 4 cm steht über Tag 3."], ["dass er länger wird", "Doch: Die Linie steigt an."], ["wie lang er an Tag 5 war", "Doch: Der letzte Punkt zeigt es."]], "Ein Diagramm zeigt den Verlauf. Die Ursache musst du mit einem Versuch prüfen.", "Was haben Messwerte und was haben Erklärungen zu tun?"),
		tap("t2", "Du findest im Internet einen Text über Frösche.\nWelche Fragen prüfen, ob du ihm trauen kannst?", ["Wer hat ihn geschrieben?", "Welche Belege nennt er?", "Wie alt ist er?", "Gefällt mir die Schrift?"], [0, 1, 2], "Verfasser, Belege und Alter sagen etwas über die Verlässlichkeit. Die Schrift nicht.", "Welche Frage hat nichts mit dem Inhalt zu tun?"),
	],
	bonus: [
		choice("b1", "Tag 3: 4 cm. Tag 5: 7 cm.\nAn Tag 4 hat Malik vergessen zu messen.\nWas darf er über Tag 4 schreiben?", "vermutlich zwischen 4 cm und 7 cm", [["genau 5,5 cm, das ist die Mitte", "Ob er gleichmäßig wuchs, weiß Malik nicht. Er hat nicht gemessen."], ["0 cm, denn es gibt keinen Messwert", "Kein Messwert heißt nicht, dass der Spross weg war."], ["sicher 7 cm wie am Tag danach", "Das wäre nur geraten."]], "Der Spross schrumpft nicht. Also liegt die Länge wohl dazwischen. „Vermutlich“ macht klar, dass es kein Messwert ist.", "Was weißt du sicher, und was schätzt du nur?"),
		tap("b2", "Werbung: „Mit Wachstumswasser wurde meine Tomate 90 cm hoch!“\nWelche *zwei* Angaben brauchst du, um das zu prüfen?", ["Welche Farbe hat die Flasche?", "Wie hoch wurden Tomaten ohne das Mittel?", "In welchen Läden gibt es das Mittel?", "Wie viele Pflanzen wurden gemessen?"], [1, 3], "Ohne Vergleich könnten 90 cm ganz normal sein. Und eine einzige Pflanze kann ein Zufall sein.", "Denk an den fairen Versuch mit den Bohnen."),
	],
	jobs: [
		"Lege eine Tabelle an: Tag 1 → 2 cm, Tag 3 → 4 cm, Tag 5 → 7 cm.",
		"Werbung ohne Zahlen: Prüfe die Quelle.",
	],
	starts: ["In der ersten Spalte steht …", "In der zweiten Spalte …", "Die Einheit ist …"],
	topic: "Messen, zeichnen und Quellen prüfen",
	note: "In fünf Tagen von 2 cm auf 7 cm.",
};

const judge: StudioLesson = {
	id: "b6-bewerten",
	picture: pondLamp,
	explore: {
		kind: "choose",
		options: [
			{ text: "die ganze Nacht hell", say: "Der Weg ist *immer hell*. Aber das Licht fällt auf den *Brutplatz*, und die Fledermäuse bleiben weg." },
			{ text: "abgeschirmt bis 22 Uhr", say: "Am Abend ist der Weg hell. Die Blende hält das Licht vom *Brutplatz* fern. Später wird es dunkel." },
			{ text: "kein Licht", say: "Der *Brutplatz* bleibt ungestört. Aber abends ist der *Weg* dunkel." },
		],
	},
	finalLook: "2",
	hook: "Soll am *Teich* nachts eine Lampe brennen? Probier alle drei Vorschläge aus.",
	found: "Jeder Vorschlag hat Folgen. Welche *wichtiger* ist, sagt dir die Lampe nicht.",
	pieces: [
		{
			title: "Was ist, und was zählt?",
			text: "Eine *Beschreibung* kannst du nachprüfen. Eine *Bewertung* sagt, was dir *wichtig* ist. Für ein Urteil brauchst du beides.",
			picture: factsAndValues,
			look: "0",
		},
		{
			title: "Folgen nebeneinander",
			text: "Schreib zu jedem Vorschlag die *Folgen* auf. Dann siehst du, was für wen gut oder schlecht ist.",
			chips: [
				[c("light", "Weg hell", "Dauerlicht"), c("body", "Brutplatz gestört")],
				[c("light", "Weg abends hell", "mit Blende"), c("plant", "Brutplatz dunkel")],
			],
			look: "1",
		},
		{
			title: "Eine rote Linie",
			text: "Manchmal legst du eine *Grenze* fest: „Kein Licht auf dem Brutplatz!“ Wer sie verletzt, *scheidet aus*. Andere Vorteile helfen dann nicht mehr.",
			look: "2",
		},
	],
	rounds: [
		place(
			"boxes",
			"Beschreibung oder Bewertung?",
			"Kannst du es nachprüfen, oder sagt jemand, was wichtig ist?",
			[["f", "Beschreibung", "tool"], ["w", "Bewertung", "mind"]],
			[
				["An der Straße wurden zwölf Kröten gezählt.", "f", "Zählen kann das jeder."],
				["Den Kröten zu helfen ist uns besonders wichtig.", "w", "„Wichtig“ verrät einen Maßstab."],
				["Die Lampe steht drei Meter neben dem Ufer.", "f", "Das lässt sich nachmessen."],
				["Nachts sollte das Licht aus sein.", "w", "„Sollte“ ist eine Empfehlung."],
				["Fledermäuse jagen in der Nacht.", "f", "Das lässt sich beobachten."],
				["Ein heller Weg ist besser als ein dunkler.", "w", "„Besser“ ist ein Urteil."],
			],
			"Du trennst Beschreibung und Bewertung sicher!",
		),
		tune(
			"Drei Meinungen, drei Lampen",
			"Drei Menschen im Camp wollen Verschiedenes. Stell die Lampe für jeden ein.",
			[
				{ id: "z", label: "Brenndauer", stops: ["nie", "bis 22 Uhr", "ganze Nacht"] },
				{ id: "s", label: "Blende", stops: ["ohne", "mit"] },
			],
			[1, 0],
			([z, s]) => `Der Weg ist *${["nie", "abends", "immer"][z]}* hell. Der Brutplatz ist *${z && !s ? "beleuchtet" : "dunkel"}*.`,
			[
				["Emil: „Ich will den Weg die *ganze Nacht* sehen. Die Ente darf aber *kein* Licht abbekommen.“", ([z, s]) => z === 2 && s === 1, "Der Weg soll immer hell sein. Was hält das Licht von der Ente fern?"],
				["Herr Wimmer: „Die Natur geht vor. Am Ufer brennt *gar kein* Licht.“", ([z]) => z === 0, "Bei Herrn Wimmer bleibt die Lampe aus."],
				["Arzu: „Abends Licht für die Menschen, *nach 22 Uhr* Ruhe. Und nie Licht auf dem Nest.“", ([z, s]) => z === 1 && s === 1, "Achte auf die Uhrzeit und auf das Nest."],
			],
			"Dieselben Fakten, drei Urteile: Es kommt darauf an, was zählt.",
			{ picture: lampPlan },
		),
		talk(
			"Im Gemeinderat",
			"Romy vertritt das Camp. Such jedes Mal die Antwort mit einer *guten Begründung*.",
			"wimmer",
			"romy",
			[
				["Warum soll die Lampe eine Blende bekommen?", [["Weil das Licht sonst auf den Brutplatz fällt.", "", true], ["Weil Blenden toll aussehen.", "Das Aussehen ist hier nicht die Frage."], ["Weil ich das so will.", "Das ist ein Wunsch, keine Begründung."]]],
				["Der helle Weg ist für viele Leute wichtig.", [["Die Leute sind mir egal.", "So überzeugst du niemanden."], ["Stimmt. Darum brennt sie abends bis 22 Uhr.", "", true], ["Enten sind netter als Menschen.", "Das ist nur ein Geschmack."]]],
				["Und wenn Dauerlicht billiger wäre?", [["Dann nehmen wir Dauerlicht.", "Dann läge der Brutplatz im Licht. Das war eure Grenze."], ["Geld ist immer unwichtig.", "Kosten sind auch eine Folge. Aber was war eure Grenze?"], ["Ein gestörter Brutplatz scheidet für uns aus.", "", true]]],
			],
			"Das ist gut begründet. Darüber stimmen wir ab!",
			"Fakten, Folgen und eine klare Grenze: So überzeugst du.",
		),
	],
	tip: "Such ein Wort, das zeigt, was jemandem wichtig ist.",
	slips: [
		"Die Paare kannst du zählen. Das ist eine Beschreibung.",
		"Das kannst du auf der Uhr nachprüfen.",
	],
	practice: [
		tap("t2", "Vier Sätze über den Krötenzaun.\nIn welchen *zwei* steckt ein *Wert*?", ["Kröten zu retten ist wichtiger als ein schöner Rasen.", "Alle sollten beim Tragen helfen.", "Der Zaun ist 80 Meter lang.", "Letzte Nacht saßen neun Kröten im Eimer."], [0, 1], "„Wichtiger“ und „sollten“ zeigen einen Maßstab. Länge und Anzahl kann man nachprüfen.", "Achte auf Wörter wie „wichtiger“ oder „sollte“."),
		choice("c1", "Romy und Emil kennen dieselben Fakten über die Lampe.\nTrotzdem urteilen sie verschieden. Woran liegt das?", "Ihnen sind andere Dinge wichtig.", [["Einer von beiden lügt.", "Beide kennen dieselben Fakten."], ["Fakten sind Ansichtssache.", "Fakten lassen sich nachprüfen. Sie gelten für beide."], ["Sie haben falsch gemessen.", "Dann hätten sie verschiedene Fakten."]], "Aus denselben Fakten folgen verschiedene Urteile, wenn die Werte verschieden sind.", "Die Fakten sind gleich. Was kann dann noch verschieden sein?"),
		choice("c2", "„Kein Licht auf dem Brutplatz!“ Das ist die *Grenze*.\nEin Vorschlag ist billig, beleuchtet aber das Nest. Was gilt?", "Er scheidet aus.", [["Er gewinnt, weil er billig ist.", "Ein Vorteil gleicht eine verletzte Grenze nicht aus."], ["Er bekommt einen Punkt Abzug.", "Eine Grenze ist kein Punkt unter vielen."], ["Er wird nur im Winter gebaut.", "Darum geht es hier nicht."]], "Eine Grenze gilt immer. Wer sie verletzt, ist nicht mehr dabei, egal wie gut der Rest ist.", "Denk an die rote Linie."),
	],
	bonus: [
		choice("b1", "Grenze: höchstens 1 Stunde Licht am Brutplatz.\nPlan A: 0 Stunden, 900 €. Plan B: 3 Stunden, 200 €. Plan C: 1 Stunde, 600 €.\nUnter den erlaubten Plänen soll der billigste gewinnen. Welcher ist es?", "Plan C", [["Plan A", "Er ist erlaubt. Aber gibt es einen billigeren, der auch erlaubt ist?"], ["Plan B", "Er ist der billigste. Hält er auch die Grenze ein?"]], "Plan B scheidet mit 3 Stunden aus. Von A und C ist C billiger.", "Streiche zuerst alle Pläne, die gegen die Grenze verstoßen."),
		tap("b2", "Die Klasse sagt: „Dauerlicht stört die Fledermäuse hier am Teich.“\nWelche *zwei* Zählungen prüfen das?", ["Fledermäuse in Nächten mit Licht", "Spaziergänger am Nachmittag", "Meinungen in der Klasse", "Fledermäuse in Nächten ohne Licht"], [0, 3], "Du brauchst den Vergleich mit und ohne Licht. Meinungen zeigen Werte, keine Folgen.", "Denk an Ansatz und Kontrollansatz."),
	],
	jobs: [
		"Schreibe über den Teich einen Fakt, einen Wert und dein Urteil.",
		"Dauerlicht oder abgeschirmt bis 22 Uhr? Entscheide mit einer Grenze.",
	],
	starts: ["Fakt: Am Ufer …", "Mir ist wichtig, dass …", "Darum …"],
	topic: "Entscheiden mit Fakten und Werten",
	note: "Weg hell, Nest dunkel: mit Blende.",
};

export const METHODS: StudioLesson[] = [experiment, microscope, identify, records, judge];
