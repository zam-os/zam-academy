// Lernbereich 2.5: names for plants, the meadow as an ecosystem, mowing.
import { bushes, DEGREES, ecosystem, farm, farmFood, herbs, keyTree, meadow, measure, mowing, named, strip } from "../scenes/meadow";
import type { StudioLesson } from "../types";
import { c, choice, mark, place, spot, talk, tap, tune, type } from "./make";

const keyLesson: StudioLesson = {
	id: "bg5-bestimmen",
	picture: herbs,
	explore: {
		kind: "beats",
		calls: ["Sind die Blüten bunt?", "Sitzt oben ein Körbchen?", "Hat sie zwei Lippen?", "Dreiteilige Blätter?"],
		captions: [
			"Sechs Pflanzen kommen infrage. Jede Frage hat *zwei Antworten*.",
			"*Ja*, sie leuchten. Der *Spitzwegerich* fällt weg.",
			"*Nein*. *Löwenzahn* und *Margerite* fallen weg.",
			"*Nein*. Also ist es kein *Wiesen-Salbei*.",
			"*Nein*, kein *Rot-Klee*. Übrig bleibt der *Scharfe Hahnenfuß*!",
		],
	},
	finalLook: "4",
	hook: "Malik hat etwas gefunden: *fünf glänzend gelbe Kronblätter, runder Stängel*. Wie heißt es? Frag den Schlüssel!",
	found: "Mit jeder Antwort bleiben *weniger Pflanzen* übrig, bis der *Name* feststeht.",
	pieces: [
		{
			title: "Immer zwei Wege",
			text: "Jede Antwort führt zur *nächsten Frage* oder zum *Artnamen*. Weil es immer *zwei* Antworten gibt, heißt der Schlüssel *dichotom*, zweigeteilt.",
			picture: keyTree,
		},
		{
			title: "Genau hinschauen",
			text: "Wie viele *Kronblätter*? Viele Blüten in einem *Körbchen*? Stängel *rund oder vierkantig*? Wie sind die *Blätter* geformt?",
			look: "0",
		},
		{
			title: "Sechs von der Wiese",
			text: "Sammle nur *wenige häufige* Pflanzen, lass *geschützte* stehen. Wer Arten *kennt*, merkt auch, wenn sie *verschwinden*.",
			picture: named,
		},
	],
	rounds: [
		spot(
			"Folge dem Schlüssel",
			"Welche Pflanze steht am Ende? Tippe sie an.",
			"0",
			[["wegerich", 70, 200, "braune Ähre", 60], ["loewenzahn", 202, 200, "gelbes Körbchen", 60], ["margerite", 334, 200, "weiße Blüte mit gelber Mitte", 60], ["salbei", 466, 200, "blauviolette Lippenblüten", 60], ["klee", 598, 200, "rosa Köpfchen", 60], ["hahnenfuss", 730, 200, "gelbe Blüte mit fünf Kronblättern", 60]],
			[
				["Körbchen? *Ja*. Ganz gelb, mit weißem Milchsaft? *Ja*.", "loewenzahn", "Such ein ganz gelbes Körbchen."],
				["Körbchen? *Ja*. Milchsaft? *Nein*.", "margerite", "Such das andere Körbchen, mit weißem Rand."],
				["Körbchen? *Nein*. Vierkantiger Stängel und zwei Lippen? *Ja*.", "salbei", "Such die blauvioletten Blüten."],
				["Bunt und auffällig? *Nein*.", "wegerich", "Such die unscheinbarste Pflanze."],
				["Dreizählige Blätter und rosarotes Köpfchen? *Ja*.", "klee", "Dreizählig heißt: drei Teile an einem Stiel."],
			],
			"Fünf Namen, fünfmal richtig!",
		),
		place(
			"boxes",
			"Merkmal und Art",
			"Welches Merkmal passt zu welcher Pflanze?",
			[["l", "Löwenzahn", "light"], ["s", "Wiesen-Salbei", "mind"], ["k", "Rot-Klee", "body"], ["w", "Spitzwegerich", "plant"]],
			[
				["weißer Milchsaft im hohlen Stängel", "l", "Brich einen Stängel ab: Es tropft weiß."],
				["gelbes Körbchen aus vielen kleinen Blüten", "l", "Was wie eine Blüte aussieht, sind viele."],
				["blauviolette Lippenblüten, vierkantiger Stängel", "s", "Ein Lippenblütler."],
				["dreizählige Blätter mit hellem Fleck", "k", "Das typische Kleeblatt."],
				["rosarote, kugelige Köpfchen", "k", "Viele kleine Blüten bilden eine Kugel."],
				["schmale Blätter mit Längsnerven, braune Ähre", "w", "Er blüht ganz unscheinbar."],
			],
			"Vier Arten, die du jetzt kennst!",
		),
		place(
			"steps",
			"So arbeitest du mit dem Schlüssel",
			"Bring die Schritte in die richtige Reihenfolge.",
			[["s1", "zuerst", "tool"], ["s2", "dann", "tool"], ["s3", "danach", "tool"], ["s4", "zuletzt", "tool"]],
			[
				["Blüte, Stängel und Blätter genau ansehen", "s1", "Ohne Beobachtung keine Antwort."],
				["die erste Frage lesen und Ja oder Nein wählen", "s2", "Jetzt beginnt der Schlüssel."],
				["der Antwort zur nächsten Frage folgen", "s3", "Das wiederholst du mehrmals."],
				["den Artnamen mit einem Bild vergleichen", "s4", "So prüfst du dein Ergebnis."],
			],
			"So findest du jeden Namen!",
		),
	],
	tip: "Wie viele Wege gab es nach jeder Frage?",
	slips: ["Raten nach Bildern ist kein Schlüssel.", "Es sind immer genau zwei Antworten."],
	practice: [
		tap("t1", "Woran erkennst du den *Löwenzahn*?", ["Milchsaft", "gelbes Körbchen", "vierkantiger Stängel", "hohler Stängel"], [0, 1, 3], "Vierkantig ist der Stängel des Wiesen-Salbeis.", "Drei der vier sind richtig."),
		type("t2", "Der Schlüssel heißt *dichotom*. Wie viele Antworten hat jede Frage?", ["2", "zwei"], "Dichotom heißt zweigeteilt.", "Ja oder …"),
		tap("t3", "Welche Fragen passen in einen *dichotomen* Schlüssel?", ["Ist der Stängel vierkantig?", "Hat die Blüte ein Körbchen?", "Gefällt dir die Blüte?"], [0, 1], "Gefragt wird nach Merkmalen, die man sehen oder fühlen kann.", "Eine Frage würde jeder anders beantworten."),
	],
	bonus: [
		choice("path", "Frage 1: Viele Blüten in einem Körbchen? Ja: Frage 2. Nein: Frage 3.\nFrage 2: Milchsaft im Stängel? Ja: Löwenzahn. Nein: Margerite.\nFrage 3: Vierkantiger Stängel? Ja: Wiesen-Salbei. Nein: Hahnenfuß.\nTim hat einen Löwenzahn und landet bei der Margerite. Wo hat er sich geirrt?", "bei Frage 2", [["bei Frage 1", "Dann wäre er zu Frage 3 gekommen."], ["bei Frage 3", "Zu dieser Frage ist er gar nicht gekommen."], ["bei Frage 1 und Frage 2", "Dann wäre er nicht bei der Margerite gelandet."]], "Das Körbchen hat er richtig erkannt, den weißen Milchsaft aber übersehen. Ein Fehler führt im Schlüssel sofort zur falschen Art.", "Geh den Weg rückwärts: Von welcher Frage kommt man zur Margerite?"),
		choice("ask", "Vor dir liegen drei Blumen:\nMargerite: weiß und gelb, viele Blüten in einem Körbchen\nRot-Klee: rosarot, viele Blüten in einem Köpfchen\nHahnenfuß: gelb, eine einzelne Blüte mit fünf Kronblättern\nMit welcher Frage trennst du den Hahnenfuß von *beiden* anderen?", "Sitzen viele Blüten dicht beisammen?", [["Ist etwas an der Blume gelb?", "Gelb sind Hahnenfuß und Margerite."], ["Ist die Blume rosarot?", "Damit trennst du nur den Rot-Klee ab."], ["Wächst die Blume auf der Wiese?", "Das trifft auf alle drei zu."]], "Margerite und Rot-Klee: Ja. Hahnenfuß: Nein. Eine gute Frage teilt die Pflanzen in zwei klare Gruppen.", "Such etwas, das Margerite und Rot-Klee gemeinsam haben, der Hahnenfuß aber nicht."),
	],
	jobs: ["Fünf glänzend gelbe Kronblätter, runder Stängel: Schreib jeden Schritt auf!", "Löwenzahn für Margerite gehalten: Wo passierte der Fehler?"],
	starts: ["Sind die Blüten bunt? …", "Sitzt oben ein Körbchen? …", "Also ist es …"],
	topic: "Pflanzen bestimmen mit dem Schlüssel",
	note: "Frage für Frage zum Namen!",
};

const PLACES = ["Offene Wiese", "Waldrand"];
const meadowLesson: StudioLesson = {
	id: "bg5-lebensraum-wiese",
	picture: meadow,
	explore: {
		kind: "finds",
		spots: [
			{ id: "sonne", x: 84, y: 72, r: 50, label: "Sonne", ask: "Die Sonne:", answer: "*Licht und Wärme*. Sie sind *unbelebt*, aber alle brauchen sie." },
			{ id: "regen", x: 360, y: 74, r: 52, label: "Regenwolke", ask: "Der Regen:", answer: "*Niederschlag*, auch ein *unbelebter* Faktor." },
			{ id: "boden", x: 400, y: 300, r: 42, label: "Erde", ask: "Der Boden:", answer: "locker oder fest, feucht oder trocken: Er entscheidet mit, *was hier wächst*." },
			{ id: "hummel", x: 660, y: 92, r: 42, label: "Hummel", ask: "Die Hummel:", answer: "ein *Lebewesen*. Sie bestäubt die Blüten." },
			{ id: "klee", x: 560, y: 140, r: 44, label: "Kleeblüte", ask: "Der Klee:", answer: "eine *krautige Pflanze* der Wiese." },
			{ id: "wurm", x: 262, y: 310, r: 58, label: "Tier im Boden", ask: "Der Regenwurm:", answer: "ein *Bodenlebewesen*. Auch er gehört zur Wiese." },
		],
	},
	finalLook: "0 sonne regen boden hummel klee wurm",
	hook: "Eine Wiese ist mehr als Gras! Finde sechs Dinge, *belebte* und *unbelebte*.",
	found: "*Unbelebtes* (blau) und *Lebewesen* (grün) gehören auf der Wiese zusammen.",
	pieces: [
		{
			title: "Das Ökosystem",
			text: "*Lebensraum*: der Ort mit seinen unbelebten Bedingungen. *Lebensgemeinschaft*: alle Lebewesen dort. Beide zusammen bilden ein *Ökosystem*.",
			picture: ecosystem,
		},
		{
			title: "Umweltfaktoren messen",
			text: "*Licht, Temperatur, Niederschlag, Wind und Boden* sind Umweltfaktoren. Du untersuchst sie mit *Thermometer, Regenmesser und Spatenprobe*.",
			picture: measure,
			look: "o0 h0",
		},
		{
			title: "Vergleichen und notieren",
			text: "Schreib *Ort, Datum, Uhrzeit und Wetter* dazu. Am schattigen Waldrand ist es kühler: Darum leben dort *andere Pflanzen und Tiere*.",
			picture: measure,
			look: "o1 h0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Belebt oder unbelebt?",
			"Gehört es zum Lebensraum oder zur Lebensgemeinschaft?",
			[["r", "Lebensraum (unbelebt)", "water"], ["g", "Lebensgemeinschaft (belebt)", "plant"]],
			[
				["Temperatur am Boden", "r", "Ein unbelebter Umweltfaktor."],
				["Niederschlag", "r", "Regen lebt nicht."],
				["feuchter, krümeliger Boden", "r", "Die Eigenschaften des Bodens gehören zum Lebensraum."],
				["Wiesen-Salbei", "g", "Eine Pflanze der Wiese."],
				["Hummel", "g", "Ein Tier der Wiese."],
				["Regenwurm", "g", "Er lebt im Boden."],
			],
			"Zusammen ein Ökosystem!",
		),
		tune(
			"Messen im Freiland",
			"Ein Beispieltag, 11 Uhr. Wähle Ort und Höhe und lies das Thermometer ab.",
			[{ id: "o", label: "Ort", stops: ["offene Wiese", "Waldrand"] }, { id: "h", label: "Höhe", stops: ["am Boden", "in 1 m Höhe"] }],
			[1, 1],
			([o, h]) => `${PLACES[o]}, ${h ? "in 1 m Höhe" : "am Boden"}: *${DEGREES[o][h]} °C*.`,
			[
				["Such die *wärmste* Stelle.", ([o, h]) => o === 0 && h === 0, "Miss an allen vier Stellen. Wo steht die größte Zahl?"],
				["Such die *kühlste* Stelle.", ([o, h]) => o === 1 && h === 0, "Im Schatten ist es kühler. Miss dort in beiden Höhen."],
				["Miss auf der *offenen Wiese* in *1 m Höhe*.", ([o, h]) => o === 0 && h === 1, "Stell Ort und Höhe passend ein."],
			],
			"Vier Messwerte für dein Protokoll!",
			{ picture: measure },
		),
		mark(
			"notes",
			"Was gehört ins Protokoll?",
			"Tippe auf fünf Zettel.",
			[
				["Ort", "Sonst weiß niemand, wo du gemessen hast.", true],
				["Datum und Uhrzeit", "Mittags ist es wärmer als am Morgen.", true],
				["Wetter", "Sonne oder Wolken verändern die Werte.", true],
				["gemessene Temperatur", "Das ist dein Messwert.", true],
				["gefundene Tiere und Pflanzen", "Sie gehören zur Lebensgemeinschaft.", true],
				["dein Pausenbrot", "Das hat mit der Wiese nichts zu tun."],
				["was du vermutlich messen wirst", "Ins Protokoll kommen echte Messwerte."],
			],
			"Damit kann jeder deine Werte prüfen.",
		),
	],
	tip: "In *Lebensgemeinschaft* steckt das Wort Leben.",
	slips: ["Boden und Regen gehören zum Lebensraum.", "Tiere und andere Pflanzen gehören auch dazu."],
	practice: [
		tap("t1", "Was sind *Umweltfaktoren*?", ["Licht", "Temperatur", "Feldmaus", "Niederschlag"], [0, 1, 3], "Die Feldmaus ist ein Lebewesen.", "Drei davon sind unbelebt."),
		type("t2", "Lebensraum und Lebensgemeinschaft zusammen nennt man …", ["Ökosystem", "ein Ökosystem", "das Ökosystem"], "Die Wiese ist ein Beispiel dafür.", "Öko + …"),
		tap("t3", "Wer gehört zur *Lebensgemeinschaft* der Wiese?", ["Heuschrecke", "Gräser", "Wind", "Regenwurm"], [0, 1, 3], "Der Wind ist unbelebt.", "Eines davon ist kein Lebewesen."),
	],
	bonus: [
		choice("c2", "Mia misst um *8 Uhr* auf der Wiese und um *13 Uhr* am Waldrand. Was ist das Problem?", "Sie misst zu verschiedenen Uhrzeiten.", [["Sie darf nur einmal messen.", "Mehrere Messungen sind gut."], ["Ein Thermometer geht nur auf der Wiese.", "Es misst überall."]], "Beim Vergleich darf sich nur der Ort ändern.", "Was ist außer dem Ort noch verschieden?"),
		choice("dry", "Acht Wochen fällt kein Regen. Der Boden der Wiese wird hart und trocken. Die Regenwürmer ziehen sich tief zurück, und die Amseln finden kaum Futter für ihre Jungen.\nWas zeigt das Beispiel?", "Unbelebte Umweltfaktoren wirken auf Lebewesen.", [["Lebewesen bestimmen, wie viel es regnet.", "Hier ist es umgekehrt: Am Anfang fehlt der Regen."], ["Amseln gehören nicht zur Lebensgemeinschaft.", "Sie suchen auf der Wiese Futter und gehören dazu."], ["Regenwürmer sind ein unbelebter Umweltfaktor.", "Regenwürmer leben. Unbelebt ist zum Beispiel der Niederschlag."]], "Der fehlende Niederschlag verändert den Boden, das trifft die Regenwürmer und dann die Amseln. Im Ökosystem hängt alles zusammen.", "Womit beginnt die Kette? Lebt das?"),
	],
	jobs: ["Leg ein Protokoll für eine Wiese an: Was gehört hinein?", "24 °C auf der Wiese, 17 °C am Waldrand: Was zeigt das? Nenne eine Fehlerquelle!"],
	starts: ["Ort und Datum: …", "Wetter: …", "Gemessen habe ich …"],
	topic: "Ökosystem Wiese",
	note: "Lebensraum + Lebensgemeinschaft = Ökosystem",
};

const mowingLesson: StudioLesson = {
	id: "bg5-bewirtschaftung",
	picture: mowing,
	explore: {
		kind: "slide",
		from: "selten",
		to: "oft",
		label: "So oft wird gemäht",
		stops: [
			"*1-mal* mähen: Viele Arten blühen und bilden Samen. Aber es gibt *wenig Futter*.",
			"*2-mal*: etwas mehr Futter und immer noch viele Blumen.",
			"*4-mal*: viel Futter. Die meisten Blumen werden gemäht, *bevor sie Samen bilden*.",
			"*5-mal*: sehr viel Futter für die Kühe, aber *kaum noch Arten*.",
		],
		goal: 3,
	},
	finalLook: "1",
	hook: "Wie oft soll man eine Wiese *mähen*? Schieb den Regler und achte auf *Futter* und *Arten*!",
	found: "Mehr *Futter* heißt weniger *Arten*, und umgekehrt.",
	pieces: [
		{
			title: "Wiesen brauchen Menschen",
			text: "Die meisten Wiesen bleiben nur, weil sie *gemäht oder beweidet* werden. Sonst wachsen dort nach und nach *Sträucher und Bäume*.",
			picture: bushes,
		},
		{
			title: "Intensiv oder extensiv?",
			text: "*Intensiv*: oft mähen, stark düngen. *Extensiv*: ein- bis zweimal mähen, wenig düngen. Dort finden *Wildbienen und Vögel* Nahrung.",
			look: "0",
			chips: [
				[c("tool", "viel Futter, wenige Arten", "intensiv"), c("plant", "weniger Futter, viele Arten", "extensiv")],
			],
		},
		{
			title: "Beide Seiten abwägen",
			text: "*Nachhaltig* heißt: Der Hof braucht ein *Einkommen*, und die *Artenvielfalt* soll bleiben. Förderprogramme bezahlen einen *späten Schnitt* oder blühende Ränder.",
			picture: strip,
		},
	],
	rounds: [
		place(
			"boxes",
			"Geld oder Natur?",
			"Ist das Argument *ökonomisch* oder *ökologisch*?",
			[["e", "ökonomisch: Ertrag, Einkommen", "tool"], ["n", "ökologisch: Natur, Artenvielfalt", "plant"]],
			[
				["Häufiges Mähen liefert mehr Futter.", "e", "Mehr Ertrag auf derselben Fläche."],
				["Der Hof muss weniger Futter kaufen.", "e", "Hier geht es ums Geld."],
				["Förderprogramme zahlen für einen späten Schnitt.", "e", "Der Hof bekommt Geld als Ausgleich."],
				["Wildbienen finden Nahrung.", "n", "Das hilft den Tieren."],
				["Vögel brüten in ungemähten Wiesen.", "n", "Das schützt Tiere."],
				["Weniger Dünger schont Gewässer.", "n", "Das hilft der Umwelt."],
			],
			"Beide Seiten zählen!",
		),
		tune(
			"Plane einen Hof",
			"Ein ausgedachter Hof mit vier Wiesen: Wie viele werden *extensiv* genutzt? Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "n", label: "extensive Wiesen", stops: ["0", "1", "2", "3", "4"] }],
			[2],
			([n]) => `${n} von 4 Wiesen blühen. Es gibt *${farmFood(n)} Ballen* Futter.`,
			[
				["Möglichst *viel Futter*, egal wie.", ([n]) => n === 0, "Alle Wiesen oft mähen."],
				["Möglichst *viele Arten*, egal wie.", ([n]) => n === 4, "Alle Wiesen selten mähen."],
				["Ein *Kompromiss*: mindestens 6 Ballen und mindestens 2 blühende Wiesen.", ([n]) => n === 2, "Probier die Mitte."],
			],
			"So kann ein Kompromiss aussehen!",
			{ picture: farm },
		),
		talk(
			"Opa Isa und seine Wiese",
			"Berate Opa Isa. Wähle aus.",
			"opa",
			"malik",
			[
				["Hinter dem Haus mähe ich jede Woche. Warum wachsen da keine Blumen?", [["Sie werden gemäht, bevor sie Samen bilden.", "", true], ["Sie bekommen zu viel Sonne.", "Licht brauchen sie. Es liegt am häufigen Mähen."]]],
				["Soll ich dann gar nicht mehr mähen?", [["Doch, aber nur ein- bis zweimal im Jahr.", "", true], ["Genau, nie wieder.", "Dann wachsen dort bald Sträucher und Bäume."]]],
				["Meine Kaninchen brauchen aber auch Heu.", [["Mäh einen Teil öfter und lass den Rand blühen.", "", true], ["Dann vergiss die Blumen.", "Es geht beides: Such einen Kompromiss."]]],
			],
			"Gute Idee! Der Rand darf blühen.",
			"Du hast gut abgewogen!",
		),
	],
	tip: "Wann bilden Blumen ihre Samen?",
	slips: ["Schau auf die grüne Säule: Sie wurde kleiner.", "Licht gibt es nach dem Mähen sogar mehr."],
	practice: [
		tap("t1", "Was gehört zu einer *extensiven* Wiese?", ["selten mähen", "wenig düngen", "sehr viel Futter", "viele Arten"], [0, 1, 3], "Sehr viel Futter liefert die intensive Wiese.", "Drei der vier sind richtig."),
		type("t2", "Oft mähen und stark düngen: Wie heißt diese Bewirtschaftung?", ["intensiv", "intensive Bewirtschaftung"], "Das Gegenteil heißt extensiv.", "Das Gegenteil von extensiv."),
		tap("t3", "Welche Folgen hat *starkes Düngen und häufiges Mähen*?", ["mehr Futter", "schnell wachsende Gräser", "mehr Blumenarten"], [0, 1], "Die Gräser verdrängen andere Arten.", "Viele Wiesenblumen kommen dann nicht mehr dazu, Samen zu bilden."),
	],
	bonus: [
		choice("c1", "Ein Dorf hört auf, eine Bergwiese zu *mähen*. Was geschieht über viele Jahre?", "Sträucher und Bäume wachsen, die Wiese verschwindet.", [["Es wachsen jedes Jahr mehr Wiesenblumen und Schmetterlinge.", "Sträucher und Bäume nehmen ihnen das Licht."], ["Nichts, sie bleibt auch ohne Menschen eine Wiese.", "Die meisten Wiesen brauchen Mahd oder Weide."]], "Die meisten Wiesen in Bayern bleiben nur durch Menschen.", "Was wächst auf einer Fläche, um die sich viele Jahre niemand kümmert?"),
		choice("nest", "Das Braunkehlchen brütet am Boden der Wiese, von Mitte Mai bis Anfang Juli.\nEin Hof bekommt Geld, wenn er die Nester schützt. Welcher Plan passt?", "erster Schnitt Mitte Juli, dann noch einer im Herbst", [["erster Schnitt Anfang Mai, dann alle fünf Wochen", "Schon der zweite Schnitt fällt mitten in die Brutzeit."], ["erster Schnitt Anfang Juni, danach keiner mehr", "Anfang Juni liegen Eier und Junge in den Nestern."], ["gar kein Schnitt mehr, auch nicht in den nächsten Jahren", "Dann wachsen nach und nach Sträucher, und die Wiese verschwindet."]], "Mitte Juli sind die Jungen ausgeflogen. Der Hof erntet weniger Futter, das Geld gleicht das aus.", "Wann sind Eier oder Junge im Nest? In dieser Zeit darf niemand mähen."),
	],
	jobs: ["Vergleiche intensiv und extensiv in einer Tabelle!", "Alles intensiv oder alles extensiv? Finde einen Kompromiss und begründe ihn!"],
	starts: ["Intensive Wiesen werden …", "Extensive Wiesen werden …", "Dort wachsen …"],
	topic: "Futter und Artenvielfalt",
	note: "Selten gemäht, voller Blumen!",
};

export const MEADOW = [keyLesson, meadowLesson, mowingLesson];
