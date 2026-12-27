// Lernbereich 2.3: active movement.
import { ANGLES, armPull, bones, discs, eggTest, healthy, joint, joints, pullAt, strong } from "../scenes/move";
import type { StudioLesson } from "../types";
import { c, choice, mark, place, spot, tap, tune, type } from "./make";

const skeleton: StudioLesson = {
	id: "bg5-skelett",
	picture: bones,
	explore: {
		kind: "finds",
		spots: [
			{ id: "schaedel", x: 400, y: 42, r: 40, label: "Schädel", ask: "Der Schädel:", answer: "ein Helm aus Knochen. Er *schützt das Gehirn*." },
			{ id: "rippen", x: 430, y: 136, r: 34, label: "Rippen", ask: "Der Brustkorb:", answer: "Rippen und Brustbein *schützen Herz und Lunge*." },
			{ id: "wirbel", x: 400, y: 194, r: 28, label: "Wirbelsäule", ask: "Die Wirbelsäule:", answer: "Sie *trägt* Kopf und Rumpf. Zwischen den Wirbeln liegen *Bandscheiben*." },
			{ id: "becken", x: 382, y: 236, r: 32, label: "Becken", ask: "Das Becken:", answer: "Es *trägt und schützt* die Eingeweide." },
			{ id: "bein", x: 430, y: 316, r: 36, label: "Bein", ask: "Die Beinknochen:", answer: "Sie *tragen* dich und sind *Hebel* für die Muskeln." },
		],
	},
	finalLook: "0 schaedel rippen wirbel becken bein",
	hook: "Über *200 Knochen* hat ein Erwachsener. Wozu eigentlich? Tipp auf fünf davon!",
	found: "Knochen *stützen*, *schützen* und machen *Bewegung* möglich.",
	pieces: [
		{
			title: "Drei Aufgaben",
			text: "Das Skelett kann drei Dinge gleichzeitig:",
			look: "0 schaedel rippen",
			chips: [
				[c("animal", "Wirbelsäule, Beinknochen", "Stütze")],
				[c("mind", "Schädel, Brustkorb", "Schutz")],
				[c("body", "Arm- und Beinknochen als Hebel", "Bewegung")],
			],
		},
		{
			title: "Doppelt S-förmig",
			text: "Von der Seite ist die *Wirbelsäule* geschwungen wie ein *doppeltes S*. So *federt* sie Stöße ab, bevor sie den Kopf erreichen.",
			picture: eggTest,
			look: "m1 h1",
		},
		{
			title: "Polster zwischen den Wirbeln",
			text: "*Bandscheiben* sind elastische Polster. Sie federn *Stöße* ab und machen die Wirbelsäule *beweglich*.",
			picture: discs,
		},
	],
	rounds: [
		tune(
			"Der Eier-Test",
			"Wähle Stab und Sprung. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "m", label: "Modell", stops: ["gerader Stab", "S-förmige Feder"] }, { id: "h", label: "Sprung", stops: ["klein", "hoch"] }],
			[0, 0],
			([m, h]) => (m ? `Die Feder federt den ${h ? "hohen" : "kleinen"} Sprung ab. Das Ei bleibt *heil*.` : h ? "Der Stoß geht *gerade nach oben*. Das Ei *zerbricht*!" : "Schon beim kleinen Sprung bekommt das Ei einen *Riss*."),
			[
				["Lass das Ei ganz *zerbrechen*.", ([m, h]) => m === 0 && h === 1, "Welcher Stab gibt Stöße ungebremst weiter? Und spring hoch!"],
				["Das Ei soll einen *hohen* Sprung *heil* überstehen.", ([m, h]) => m === 1 && h === 1, "Nimm die Form, die federt."],
			],
			"Darum ist deine Wirbelsäule geschwungen!",
			{ picture: eggTest },
		),
		place(
			"boxes",
			"Stütze, Schutz oder Bewegung?",
			"Was ist hier die *wichtigste* Aufgabe?",
			[["s", "Stütze", "animal"], ["p", "Schutz", "mind"], ["b", "Bewegung", "body"]],
			[
				["Wirbelsäule beim aufrechten Stehen", "s", "Sie trägt Kopf und Rumpf."],
				["Oberschenkelknochen beim Stehen", "s", "Er trägt das Körpergewicht."],
				["Schädel um das Gehirn", "p", "Er wirkt wie ein Helm."],
				["Rippen um Herz und Lunge", "p", "Sie bilden einen Käfig."],
				["Unterarmknochen beim Werfen", "b", "Hier sind sie Hebel für die Muskeln."],
				["Fingerknochen beim Schreiben", "b", "Viele kleine Knochen machen feine Griffe möglich."],
			],
			"Drei Aufgaben, ein Skelett!",
		),
		mark(
			"notes",
			"Bau passt zur Aufgabe",
			"Tippe auf die drei richtigen Sätze.",
			[
				["Röhrenknochen sind innen hohl: leicht und trotzdem stabil.", "So sparst du Gewicht beim Laufen.", true],
				["Der Brustkorb ist ein Käfig aus Rippen: Er schützt.", "Herz und Lunge liegen darin.", true],
				["Bandscheiben sind elastisch: Sie federn ab.", "Bei jedem Schritt.", true],
				["Bandscheiben sind hart wie Stein.", "Dann könnten sie nichts abfedern."],
				["Der Schädel ist weich, damit er sich biegt.", "So könnte er das Gehirn nicht schützen."],
			],
			"Form und Aufgabe gehören zusammen.",
		),
	],
	tip: "Was lag im Bild blau zwischen den Wirbeln?",
	slips: ["Mit Blut haben sie nichts zu tun.", "Das übernehmen die Sehnen."],
	practice: [
		tap("t1", "Was sind die drei *Aufgaben* des Skeletts?", ["stützen", "schützen", "verdauen", "Bewegung ermöglichen"], [0, 1, 3], "Verdaut wird im Darm.", "Eine gehört zu Magen und Darm."),
		type("t2", "Welcher Knochen schützt das *Gehirn*?", ["Schädel", "der Schädel", "Schädelknochen", "Kopf"], "Er umschließt das Gehirn wie ein Helm.", "Er sitzt ganz oben."),
		tap("t3", "Was macht die *Wirbelsäule* zum guten Stoßdämpfer?", ["ihre doppelte S-Form", "die Bandscheiben", "ihre Farbe", "ihre Beweglichkeit"], [0, 1, 3], "Form und Polster wirken zusammen.", "Eine Angabe sagt nur etwas über das Aussehen."),
	],
	bonus: [
		choice("space", "In der Schwerelosigkeit wird eine Raumfahrerin etwa 3 cm größer. Zurück auf der Erde ist sie bald wieder so groß wie vorher.\nWarum?", "Ohne Last werden die Bandscheiben dicker.", [["Im Weltall wachsen Knochen viel schneller.", "Dann wäre sie auch auf der Erde noch größer."], ["Im Weltall hat sie mehr Wirbel.", "Die Zahl der Wirbel ändert sich nicht."], ["Auf der Erde schrumpfen die Beinknochen.", "Knochen sind hart und schrumpfen nicht so schnell."]], "Auf der Erde drückt das Gewicht die elastischen Polster zusammen. Im Weltall fehlt dieser Druck.", "Welche Teile der Wirbelsäule sind elastisch? Was drückt auf der Erde auf sie?"),
		choice("paper", "Ein Blatt Papier liegt flach zwischen zwei Büchern. Unter drei Stiften biegt es sich durch. Zu einer Röhre gerollt trägt dasselbe Blatt zehn Stifte.\nWas am Skelett erklärt dieser Versuch?", "warum Röhrenknochen leicht und trotzdem stabil sind", [["warum Bandscheiben elastisch sind und Stöße abfedern", "Das Papier federt nicht. Es geht um die Form."], ["warum die Rippen das Herz schützen", "Hier wird nichts umschlossen. Das Papier trägt eine Last."], ["warum schwere Knochen am besten tragen", "Das Blatt ist beide Male gleich schwer."]], "Gleich viel Papier, andere Form: Als Röhre trägt es viel mehr. So sind auch die langen Knochen der Beine gebaut.", "Das Papier wiegt beide Male gleich viel. Was hat sich geändert?"),
	],
	jobs: ["Erkläre am Brustkorb, wie Bau und Aufgabe zusammenpassen.", "Gerade Stange oder doppeltes S: Was wäre mit einer geraden Wirbelsäule?"],
	starts: ["Die Rippen bilden …", "Eine gerade Stange …", "Deshalb federt …"],
	topic: "Das Skelett",
	note: "Mein Ei ist heil: Die S-Form federt!",
};

const TYPES: [string, string][] = [["k", "Kugelgelenk"], ["s", "Scharniergelenk"], ["a", "Sattelgelenk"], ["d", "Drehgelenk"]];
const hinges: StudioLesson = {
	id: "bg5-gelenke",
	picture: joints,
	explore: {
		kind: "choose",
		options: [
			{ text: "Arm kreisen", say: "Die Schulter ist ein *Kugelgelenk*: Es dreht in *alle Richtungen*." },
			{ text: "Ellbogen beugen", say: "Ein *Scharniergelenk*: Es geht nur *auf und zu*, wie eine Tür." },
			{ text: "Daumen zur Hand", say: "Ein *Sattelgelenk*: Es bewegt sich in *zwei Richtungen*. So kannst du greifen." },
			{ text: "Kopf drehen", say: "Ein *Drehgelenk* zwischen den obersten zwei *Halswirbeln*." },
		],
	},
	finalLook: "1",
	hook: "Mach mit: Arm kreisen, Ellbogen beugen, Daumen bewegen, Kopf drehen. Welches *Gelenk* arbeitet da?",
	found: "Die *Form* der Gelenkflächen bestimmt, welche *Bewegung* möglich ist.",
	pieces: [
		{
			title: "So ist ein Gelenk gebaut",
			text: "Der *Gelenkkopf* sitzt in der *Gelenkpfanne*. *Knorpel* überzieht beide, *Gelenkschmiere* lässt sie gleiten. Außen halten *Kapsel* und *Bänder* alles zusammen.",
			picture: joint,
			look: "0 kopf pfanne knorpel schmiere kapsel",
		},
		{
			title: "Alles oder nur eines",
			text: "*Kugelgelenk* in Schulter und Hüfte: *alle Richtungen*. *Scharniergelenk* in Ellbogen und Fingern: nur *beugen und strecken*.",
			look: "1",
		},
		{
			title: "Zwei besondere",
			text: "*Sattelgelenk* an der *Daumenwurzel*: zwei Richtungen. *Drehgelenk* zwischen *erstem und zweitem Halswirbel*: Kopf nach links und rechts.",
			look: "3",
		},
	],
	rounds: [
		spot(
			"Wo ist was?",
			"Tippe im Bild auf den richtigen Teil.",
			"0",
			[["kopf", 400, 80, "runder Knochen oben", 44], ["schmiere", 400, 262, "gelbe Schicht in der Mitte", 24], ["pfanne", 400, 340, "Knochen unten", 40], ["kapsel", 520, 170, "roter Rand außen", 38]],
			[
				["Der *Gelenkkopf*, rund und oben", "kopf", "Er passt in die Pfanne."],
				["Die *Gelenkpfanne*", "pfanne", "Sie nimmt den Kopf auf."],
				["Die *Gelenkschmiere* im Spalt", "schmiere", "Sie liegt genau zwischen den Knorpeln."],
				["Die *Gelenkkapsel*", "kapsel", "Sie umschließt alles von außen."],
			],
			"Du kennst das Gelenk von innen!",
			joint,
		),
		place(
			"boxes",
			"Welches Gelenk ist es?",
			"Ordne die Bewegungen.",
			TYPES.map(([id, name], i) => [id, name, (["body", "animal", "mind", "water"] as const)[i]]),
			[
				["das Bein in der Hüfte kreisen", "k", "Die Bewegung geht in alle Richtungen."],
				["den Arm zur Seite und nach vorn heben", "k", "Das kann die Schulter."],
				["den Arm im Ellbogen beugen", "s", "Nur beugen und strecken, wie bei einer Tür."],
				["einen Finger krümmen", "s", "Auch das geht nur auf und zu."],
				["mit dem Daumen den kleinen Finger berühren", "a", "Das macht die Daumenwurzel möglich."],
				["nach links und rechts schauen", "d", "Hier dreht sich der Kopf."],
			],
			"Alle vier Typen erkannt!",
		),
		place(
			"rows",
			"Teil und Aufgabe",
			"Wozu dient welcher Teil?",
			[["k", "Knorpel", "water"], ["s", "Gelenkschmiere", "light"], ["b", "Bänder", "body"]],
			[
				["glatter Überzug, dämpft Stöße", "k", "Er liegt direkt auf den Knochenenden."],
				["lässt die Knochen gleiten wie Öl", "s", "Sie ist flüssig und füllt den Spalt."],
				["halten die Knochen zusammen", "b", "Sie sind fest und liegen außen."],
			],
			"Alles läuft wie geschmiert!",
		),
	],
	tip: "Welches Gelenk dreht sich in alle Richtungen?",
	slips: ["Damit ginge nur beugen und strecken.", "Das sitzt oben am Hals."],
	practice: [
		type("t1", "Ellbogen und Finger haben ein …?", ["Scharniergelenk", "ein Scharniergelenk", "Scharnier"], "Es beugt und streckt wie eine Türangel.", "Denk an eine Tür."),
		choice("c1", "Was tut die *Gelenkschmiere*?", "Sie lässt die Knochen fast ohne Reibung gleiten.", [["Sie klebt die Knochen fest.", "Dann könntest du dich nicht bewegen."], ["Sie ernährt die Muskeln.", "Das übernimmt das Blut."]], "Sie wirkt wie Öl.", "Womit schmierst du ein Fahrrad?"),
		tap("t2", "Wo hast du ein *Kugelgelenk*?", ["Schulter", "Hüfte", "Ellbogen", "Finger"], [0, 1], "Ellbogen und Finger sind Scharniere.", "Dieses Gelenk bewegt sich in alle Richtungen. Probier es an deinem Körper aus!"),
	],
	bonus: [
		choice("tech", "Ein Joystick lässt sich in alle Richtungen kippen. Ein Laptop klappt nur auf und zu.\nZu welchen Gelenken passt das?", "Joystick: Hüfte, Laptop: Ellbogen", [["Joystick: Ellbogen, Laptop: Hüfte", "Beweg beide Gelenke. Welches kann mehr?"], ["Joystick: Hüfte, Laptop: Schulter", "Deine Schulter kann mehr als auf und zu."], ["Joystick: Finger, Laptop: Ellbogen", "Ein Fingergelenk beugt und streckt nur."]], "Die Hüfte ist ein Kugelgelenk, der Ellbogen ein Scharniergelenk. Technik und Körper lösen die Aufgabe ähnlich.", "Mach die Bewegungen nach: Welches Gelenk kreist, welches klappt nur?"),
		choice("hip", "Bei einer künstlichen Hüfte sind Gelenkkopf und Gelenkpfanne besonders glatt.\nWelchen Teil des echten Gelenks ersetzt die glatte Oberfläche?", "den Gelenkknorpel", [["die Gelenkkapsel", "Sie umschließt das Gelenk von außen."], ["die Bänder", "Sie halten die Knochen zusammen."], ["die Sehnen", "Sie verbinden Muskeln mit Knochen."]], "Der Knorpel überzieht Kopf und Pfanne und macht sie glatt. Ist er abgenutzt, tut jede Bewegung weh.", "Was überzieht im echten Gelenk die Enden der Knochen?"),
	],
	jobs: ["Wozu dienen Knorpel und Gelenkschmiere? Erkläre!", "Unterarm zur Seite klappen? Teste und erkläre mit dem Bau der Gelenke."],
	starts: ["Der Knorpel …", "Der Ellbogen ist ein …", "In der Schulter dagegen …"],
	topic: "Vier Gelenktypen",
	note: "Selbst getestet: Schulter kann alles!",
};

const readArm = (a: number): string => {
	const pull = pullAt(ANGLES[a]);
	return pull === "biceps" ? "Der *Bizeps* verkürzt sich und wird dick. Der Arm ist *gebeugt*." : pull === "triceps" ? "Der *Trizeps* hinten zieht. Der Arm ist *gestreckt*." : "Der Arm ist halb offen, beide Muskeln sind *locker*.";
};
const pair: StudioLesson = {
	id: "bg5-gegenspieler",
	picture: armPull,
	explore: {
		kind: "tune",
		controls: [{ id: "a", label: "Arm", stops: ["gestreckt", "fast gestreckt", "leicht gebeugt", "halb gebeugt", "gebeugt", "stark gebeugt", "ganz gebeugt"], slider: true }],
		start: [0],
		read: ([a]) => readArm(a),
		goal: ([a]) => a === 6,
	},
	finalLook: "a6",
	hook: "Ein Muskel kann nur *ziehen*, nie schieben. Beug den Arm am Regler und schau, *wer zieht*!",
	found: "Zum Beugen zieht der *Bizeps*, zum Strecken der *Trizeps*.",
	pieces: [
		{
			title: "Nur ziehen!",
			text: "Arbeitet ein *Muskel*, wird er *kürzer und dicker*. Er zieht über eine *Sehne* am Knochen. Zurückschieben kann er ihn *nicht*.",
			look: "a5",
		},
		{
			title: "Beuger und Strecker",
			text: "Der *Bizeps* beugt den Arm, er ist der *Beuger*. Der *Trizeps* streckt ihn, er ist der *Strecker*. Zieht der eine, wird der andere *gedehnt*.",
			look: "a0",
		},
		{
			title: "Das Gegenspieler-Prinzip",
			text: "Jede Bewegung braucht einen Muskel für den *Rückweg*. Darum arbeiten Muskeln *paarweise* als *Gegenspieler*. Zwei Gummibänder an Pappstreifen zeigen das.",
			look: "a3",
		},
	],
	rounds: [
		tune(
			"Beweg den Arm",
			"Stell den Arm ein. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "a", label: "Arm", stops: ["gestreckt", "fast gestreckt", "leicht gebeugt", "halb gebeugt", "gebeugt", "stark gebeugt", "ganz gebeugt"], slider: true }],
			[2],
			([a]) => readArm(a),
			[
				["Führe einen *Becher zum Mund*.", ([a]) => a >= 5, "Dafür muss der Arm stark gebeugt sein."],
				["Jetzt soll der *Trizeps* ziehen.", ([a]) => a === 0, "Er ist der Strecker."],
				["Finde eine Stellung, in der *beide locker* sind.", ([a]) => a === 1 || a === 2, "Sie liegt zwischen gestreckt und halb gebeugt."],
			],
			"Zwei Muskeln, ein Team!",
		),
		place(
			"boxes",
			"Welcher Muskel verkürzt sich?",
			"Mach die Bewegung ruhig nach!",
			[["b", "Bizeps", "body"], ["t", "Trizeps", "water"]],
			[
				["einen Apfel zum Mund führen", "b", "Der Arm wird gebeugt."],
				["eine Hantel anheben", "b", "Der Arm wird gebeugt."],
				["dich am Klettergerüst hochziehen", "b", "Die Arme werden gebeugt."],
				["einen Liegestütz nach oben drücken", "t", "Die Arme werden gestreckt."],
				["einen Ball nach vorn werfen", "t", "Der Arm wird gestreckt."],
				["dich aus dem Becken stemmen", "t", "Die Arme strecken sich."],
			],
			"Beugen und strecken: sortiert!",
		),
		mark(
			"notes",
			"Was zeigt das Pappmodell?",
			"Zwei Pappstreifen, zwei Gummibänder: Tippe auf alles, was es *richtig* zeigt.",
			[
				["Jeder Muskel zieht nur in eine Richtung.", "Das können die Gummibänder zeigen.", true],
				["Für den Rückweg braucht es das zweite Band.", "Genau das ist das Prinzip.", true],
				["Die Knochen sind beweglich verbunden.", "Die Klammer ist das Gelenk.", true],
				["Ein Muskel verkürzt sich mit vielen Fasern.", "Ein Gummiband hat keine Muskelfasern."],
				["Nerven geben den Befehl.", "Nerven fehlen im Modell."],
			],
			"Ein Modell zeigt nur einen Teil.",
		),
	],
	tip: "Kann ein Muskel schieben?",
	slips: ["Zum Beugen reicht seine Kraft.", "Genau umgekehrt: Er verkürzt sich."],
	practice: [
		type("t1", "Welcher Muskel *streckt* den Arm?", ["Trizeps", "der Trizeps"], "Der Trizeps liegt an der Rückseite des Oberarms.", "Er ist der Gegenspieler des Bizeps."),
		tap("t2", "Was tut ein Muskel, wenn er *arbeitet*?", ["Er wird kürzer.", "Er wird dicker.", "Er schiebt.", "Er zieht am Knochen."], [0, 1, 3], "Muskeln können nicht schieben.", "Eines kann kein Muskel."),
		tap("c3", "Welche Paare sind *Gegenspieler*?", ["Kniebeuger und Kniestrecker", "Bauchmuskeln und Rückenmuskeln", "zwei Beuger am selben Knie", "Bizeps und Trizeps"], [0, 1, 3], "Einer beugt, der andere streckt: Das gilt im ganzen Körper.", "Gegenspieler bewegen einen Körperteil in entgegengesetzte Richtungen."),
	],
	bonus: [
		choice("c2", "Die *Sehne* des Bizeps ist gerissen. Was geht nicht mehr richtig?", "den Arm kräftig beugen", [["den Arm strecken", "Das übernimmt der Trizeps."], ["den Arm spüren", "Dafür sind Nerven da."]], "Ohne Sehne kommt der Zug nicht am Knochen an.", "Die Sehne überträgt den Zug auf den Knochen. Welche Bewegung macht der Bizeps?"),
		choice("kick", "Vorn am Oberschenkel liegt der Kniestrecker, hinten der Kniebeuger.\nDu schießt einen Ball: Zuerst holst du mit dem Unterschenkel nach hinten aus, dann schnellt er nach vorn.\nWelcher Muskel verkürzt sich wann?", "erst der hintere, dann der vordere", [["erst der vordere, dann der hintere", "Der vordere Muskel streckt das Knie. Passiert das beim Ausholen?"], ["beide die ganze Zeit", "Dann würde sich das Knie kaum bewegen."], ["nur der vordere, er zieht und schiebt", "Ein Muskel kann nicht schieben."]], "Der Kniebeuger zieht den Unterschenkel nach hinten, der Kniestrecker zieht ihn wieder nach vorn. Beim Arm machen das Bizeps und Trizeps.", "Beim Ausholen wird das Knie gebeugt, beim Schuss gestreckt."),
	],
	jobs: ["Becher zum Mund und zurück: Was tun Bizeps und Trizeps?", "Bewerte das Armmodell aus Pappe: Was zeigt es, was nicht?"],
	starts: ["Zuerst verkürzt sich …", "Das Modell zeigt …", "Nicht zu sehen ist …"],
	topic: "Bizeps und Trizeps",
	note: "Einer zieht, der andere gibt nach!",
};

const health: StudioLesson = {
	id: "bg5-bewegungsapparat-gesund",
	picture: healthy,
	explore: {
		kind: "finds",
		spots: [
			{ id: "heben", x: 130, y: 250, r: 66, label: "Kind mit Kiste", ask: "Schwer heben:", answer: "aus den *Knien*, mit *geradem Rücken*." },
			{ id: "tragen", x: 402, y: 210, r: 66, label: "Kind mit Schulranzen", ask: "Der Ranzen:", answer: "mit *beiden Gurten*, nah am Rücken." },
			{ id: "helm", x: 670, y: 120, r: 60, label: "Kind auf dem Rad", ask: "Ohne Helm?", answer: "Nein! Der *Helm* schützt den Schädel." },
		],
	},
	finalLook: "0 heben tragen helm",
	hook: "Drei Kinder, drei *Fehler*. Findest du sie? Tipp die Kinder an und hilf ihnen!",
	found: "So bleiben *Knochen, Gelenke und Muskeln* gesund.",
	pieces: [
		{
			title: "Alles arbeitet zusammen",
			text: "Das *Gehirn* schickt über *Nerven* einen Befehl. Der *Muskel* zieht über die *Sehne* am *Knochen*. Der bewegt sich im *Gelenk*.",
			picture: armPull,
			look: "a6",
		},
		{
			title: "Verletzungen vermeiden",
			text: "*Aufwärmen* vor dem Sport, *Helm und Schoner*, richtig *heben und tragen*. Reißt ein Band oder bricht ein Knochen, ist die Bewegung gestört.",
			look: "0 heben tragen helm",
		},
		{
			title: "Futter für Knochen und Muskeln",
			text: "Knochen brauchen *Calcium* (Milch, grünes Gemüse) und *Vitamin D*, das der Körper mit *Sonnenlicht* bildet. Muskeln brauchen *Eiweiß*. *Regelmäßige Bewegung* macht beide stark.",
			picture: strong,
		},
	],
	rounds: [
		place(
			"steps",
			"Vom Gedanken zum Wurf",
			"Ordne: Was passiert *nacheinander*?",
			[["1", "zuerst", "mind"], ["2", "dann", "mind"], ["3", "danach", "body"], ["4", "zuletzt", "animal"]],
			[
				["Das Gehirn plant den Wurf.", "1", "Jede aktive Bewegung beginnt hier."],
				["Nerven leiten den Befehl zum Arm.", "2", "Der Muskel muss erst Bescheid wissen."],
				["Der Trizeps verkürzt sich und zieht an der Sehne.", "3", "Jetzt arbeitet der Muskel."],
				["Der Unterarm bewegt sich im Ellbogengelenk.", "4", "Der Knochen folgt dem Zug."],
			],
			"Und der Ball fliegt!",
		),
		place(
			"boxes",
			"Wozu ist das gut?",
			"Ordne die Tipps.",
			[["k", "stärkt die Knochen", "animal"], ["m", "stärkt die Muskeln", "body"], ["v", "beugt Verletzungen vor", "tool"]],
			[
				["Calcium aus Milch und Käse", "k", "Es wird in feste Teile des Körpers eingebaut."],
				["Sonnenlicht für Vitamin D", "k", "Ohne dieses Vitamin fehlt den Knochen Halt."],
				["Eiweiß aus Linsen und Ei", "m", "Es ist Baustoff für alles, was zieht."],
				["Helm und Schoner tragen", "v", "Sie fangen den Sturz ab."],
				["vor dem Sport aufwärmen", "v", "Muskeln und Gelenke werden vorbereitet."],
				["aus den Knien heben", "v", "So bleibt der Rücken gerade."],
			],
			"Dein Körper sagt danke!",
		),
		mark(
			"notes",
			"Was rätst du Lukas?",
			"Er sitzt viele Stunden am Bildschirm und isst kaum Gemüse. Tippe auf die drei *guten Tipps*.",
			[
				["Steh jede Stunde auf und beweg dich.", "Langes Sitzen schwächt Knochen und Muskeln.", true],
				["Iss Joghurt, Käse oder Brokkoli.", "Darin steckt Calcium.", true],
				["Geh nach draußen spielen.", "Bewegung und Sonnenlicht zugleich.", true],
				["Trink mehr Limonade.", "Zucker macht keine Knochen fest."],
				["Trag den Ranzen auf einer Schulter.", "Das belastet den Rücken einseitig."],
			],
			"Drei Tipps, die wirklich helfen.",
		),
	],
	tip: "Welcher Stoff aus der Milch macht Knochen fest?",
	slips: ["Zucker macht Knochen nicht fest.", "Pommes liefern vor allem Fett."],
	practice: [
		tap("t1", "Was hält Knochen und Muskeln *gesund*?", ["regelmäßige Bewegung", "Calcium", "langes Sitzen", "Aufwärmen"], [0, 1, 3], "Langes Sitzen schwächt beide.", "Eines schwächt sie."),
		choice("c1", "Wie *hebst* du eine schwere Kiste?", "aus den Knien, mit geradem Rücken", [["mit rundem Rücken", "Das belastet die Bandscheiben."], ["mit gestreckten Beinen", "Dann muss der Rücken alles tragen."]], "Die kräftigen Beinmuskeln heben mit.", "Sieh dir das erste Kind an."),
		type("t3", "Welches *Vitamin* bildet der Körper mit Sonnenlicht?", ["Vitamin D", "D", "das Vitamin D"], "Vitamin D hilft, Calcium einzubauen.", "Es hilft, Calcium in die Knochen einzubauen. Hinter dem Wort Vitamin steht ein einziger Buchstabe."),
	],
	bonus: [
		choice("c2", "Mia hat ein *Band* am Fuß gerissen. Was fehlt ihr jetzt?", "der feste Halt im Gelenk", [["der Befehl vom Gehirn", "Den leiten die Nerven weiter."], ["das Calcium im Knochen", "Das hat mit dem Band nichts zu tun."]], "Bänder halten die Knochen zusammen.", "Was tun Bänder in einem Gelenk?"),
		choice("cast", "Nach einem Beinbruch steckt Jonas’ Bein sechs Wochen im Gips. Danach ist die Wade dünner als am anderen Bein.\nWarum?", "Die Muskeln wurden kaum gebraucht.", [["Der Gips hat den Knochen gequetscht.", "Der Gips hält den Knochen nur ruhig."], ["Der Knochen ist dort dünner zusammengewachsen.", "Die Wade besteht vor allem aus Muskeln."], ["Das Bein bekam im Gips kein Blut mehr.", "Ohne Blut würde das Bein absterben. Es wird auch im Gips versorgt."]], "Muskeln, die nichts zu tun haben, werden schwächer und dünner. Mit Training kommen sie zurück.", "Woraus besteht eine Wade vor allem? Und was hat sie im Gips getan?"),
	],
	jobs: ["Drei Maßnahmen gegen Sportverletzungen: Nenne und begründe sie!", "Lukas sitzt viel und isst kaum Milchprodukte. Beurteile und gib zwei Tipps."],
	starts: ["Vor dem Sport …, weil …", "Knochen brauchen …", "Ich rate Lukas, …"],
	topic: "Starker Rücken",
	note: "Beide Gurte, gerader Rücken, Helm auf!",
};

export const MOVE = [skeleton, hinges, pair, health];
