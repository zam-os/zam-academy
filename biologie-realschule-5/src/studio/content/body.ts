// The body room: organs and their systems, breath and blood, food and nerves,
// bones, muscles and a healthy back.
import {
	ANGLES,
	appleAndNerve,
	armPull,
	breath,
	healthy,
	joint,
	pullAt,
	spineJump,
	torso,
} from "../scenes/body";
import type { StudioLesson } from "../types";
import { c, choice, mixer, order, place, spot, tap, tune, type } from "./make";

const SYSTEMS: [name: string, organs: string][] = [
	["Stütz- und Bewegungssystem", "Knochen, Gelenke, Muskeln, Sehnen, Bänder"],
	["Atmungssystem", "Nase, Rachen, Kehlkopf, Luftröhre, Bronchien, Lunge"],
	["Herz-Kreislauf-System", "Herz und Blutgefäße"],
	["Verdauungssystem", "Mund, Speiseröhre, Magen, Dünndarm, Dickdarm"],
	["Nervensystem", "Gehirn, Rückenmark und Nerven"],
	["Ausscheidungssystem", "Nieren, Harnleiter, Harnblase"],
	["Fortpflanzungssystem", "innere Geschlechtsorgane im Becken"],
];
const organs: StudioLesson = {
	id: "b5-organe-arbeitsteilung",
	picture: torso,
	explore: {
		kind: "finds",
		spots: [
			{ id: "hirn", x: 400, y: 40, r: 34, label: "Organ im Kopf", ask: "Im Kopf:", answer: "Das *Gehirn* steuert den Körper." },
			{ id: "lunge", x: 352, y: 196, r: 32, label: "rosa Organ in der Brust", ask: "In der Brust:", answer: "Die *Lunge* holt Sauerstoff herein." },
			{ id: "herz", x: 420, y: 206, r: 28, label: "rotes Organ in der Brust", ask: "Zwischen den Lungenflügeln:", answer: "Das *Herz* pumpt das Blut." },
			{ id: "magen", x: 432, y: 262, r: 26, label: "Organ oben im Bauch", ask: "Oben im Bauch:", answer: "Der *Magen* zerlegt die Nahrung." },
			{ id: "darm", x: 398, y: 332, r: 36, label: "langes Organ im Bauch", ask: "Darunter:", answer: "Der *Darm* nimmt Nährstoffe auf." },
			{ id: "niere", x: 343, y: 270, r: 26, label: "dunkles Organ am Rand des Bauches", ask: "An den Seiten:", answer: "Die *Nieren* reinigen das Blut." },
		],
	},
	finalLook: "0 hirn lunge herz magen darm niere",
	hook: "Ein Torso zum Hineinschauen. Welche Organe findest du?",
	found: "Jedes *Organ* hat seinen festen Platz und seine Aufgabe.",
	pieces: [
		{
			title: "Vom Organ zum Organsystem",
			text: "Ein *Organ* hat eine besondere Aufgabe. Organe, die gemeinsam eine große Aufgabe übernehmen, bilden ein *Organsystem*.",
			chips: [
				[c("body", "Speiseröhre"), c("body", "Magen"), c("body", "Darm")],
				[c("plain", "zusammen:"), c("plant", "Verdauungssystem")],
			],
		},
		{
			title: "Räume im Körper",
			text: "Der Brustkorb schützt den *Brustraum*. Darunter liegen *Bauchraum* und *Beckenraum*.",
			chips: [
				[c("mind", "Gehirn", "Schädel"), c("mind", "Rückenmark", "Wirbelkanal")],
				[c("body", "Lunge, Herz", "Brustraum")],
				[c("body", "Magen, Darm, Nieren", "Bauchraum")],
				[c("water", "Harnblase, innere Fortpflanzungsorgane", "Beckenraum")],
			],
		},
		{
			title: "Arbeitsteilung",
			text: "Kein Organsystem arbeitet allein. Jedes ist auf etwas spezialisiert. Das nennt man *Arbeitsteilung*.",
			chips: [
				[c("water", "Atmung", "holt Sauerstoff"), c("plant", "Verdauung", "liefert Nährstoffe")],
				[c("body", "Kreislauf", "verteilt beides")],
				[c("mind", "Nerven", "steuern"), c("tool", "Ausscheidung", "filtert Abfall")],
			],
		},
		{
			title: "Bewegen und Nachkommen",
			text: "Das *Stütz- und Bewegungssystem* gibt Haltung und bewegt dich. Das *Fortpflanzungssystem* ermöglicht Nachkommen.",
			look: "a0",
		},
	],
	rounds: [
		tune(
			"Das richtige System zeigen",
			"Wähle das Organsystem, das gerade gefragt ist.",
			[{ id: "a", label: "Organsystem", stops: ["Bewegung", "Atmung", "Kreislauf", "Verdauung", "Nerven", "Ausscheidung", "Fortpflanzung"] }],
			[6],
			(s) => `${SYSTEMS[s[0]][0]}: ${SYSTEMS[s[0]][1]}.`,
			[
				["Du rennst los. Welches System holt mehr Sauerstoff herein?", (s) => s[0] === 1, "Sauerstoff kommt mit der Luft."],
				["Welches System bringt Sauerstoff und Nährstoffe zu den Beinen?", (s) => s[0] === 2, "Beides reist im Blut."],
				["Welches System steuert Gleichgewicht und Schritte?", (s) => s[0] === 4, "Die Steuerung sitzt im Kopf."],
				["Welches System filtert Abfallstoffe aus dem Blut?", (s) => s[0] === 5, "Daraus entsteht der Harn."],
			],
			"Beim Rennen arbeiten alle zusammen.",
		),
		spot(
			"Wo liegt was?",
			"Tipp das gesuchte Organ im Torso an.",
			"0",
			[
				["hirn", 400, 40, "Organ im Kopf", 34],
				["lunge", 352, 196, "rosa Organ in der Brust", 32],
				["herz", 420, 206, "rotes Organ in der Brust", 28],
				["magen", 432, 262, "Organ oben im Bauch", 26],
				["darm", 398, 332, "langes Organ im Bauch", 36],
				["niere", 343, 270, "dunkles Organ am Rand des Bauches", 26],
			],
			[
				["das Herz", "herz", "Es liegt im Brustraum, zwischen den Lungenflügeln."],
				["eine Niere", "niere", "Die Nieren liegen links und rechts im Bauchraum."],
				["der Magen", "magen", "Er liegt oben im Bauchraum, unter der Brust."],
				["die Lunge", "lunge", "Sie füllt den größten Teil des Brustraums."],
			],
			"Du findest dich im Torso zurecht.",
		),
		place(
			"boxes",
			"Ab in den richtigen Raum",
			"In welchem Körperraum liegt das Organ?",
			[
				["kopf", "Schädel", "mind"],
				["brust", "Brustraum", "body"],
				["bauch", "Bauchraum", "plant"],
				["becken", "Beckenraum", "water"],
			],
			[
				["Gehirn", "kopf", "Knochen schützen es rundherum."],
				["Lunge", "brust", "Der Brustkorb schützt sie."],
				["Herz", "brust", "Der Brustkorb schützt es."],
				["Dünndarm", "bauch", "Er liegt unter dem Magen."],
				["Nieren", "bauch", "Sie liegen auf der Höhe des Bauches."],
				["Harnblase", "becken", "Sie liegt ganz unten."],
			],
			"Jedes Organ ist wieder an seinem Platz.",
		),
	],
	tips: [
		"System bedeutet: Mehrere gehören zusammen.",
		"Der Brustkorb schützt beide Organe.",
		"Jeder macht das, was er am besten kann.",
	],
	own: choice(
		"t3",
		"Zu welchem Organsystem gehört das Rückenmark?",
		"Nervensystem",
		[
			["Stütz- und Bewegungssystem", "Dazu gehört die Wirbelsäule, die es schützt."],
			["Verdauungssystem", "Mit Nahrung hat es nichts zu tun."],
		],
		"Das Rückenmark leitet Signale. Es liegt geschützt im Wirbelkanal.",
		"Es verbindet das Gehirn mit dem ganzen Körper.",
	),
	bonus: [
		order(
			"bread",
			"Du isst ein Brot und fährst danach Rad.\nTipp die Schritte in der richtigen Reihenfolge an.",
			[
				"Die Zähne zerkauen das Brot.",
				"Magen und Darm zerlegen es in Nährstoffe.",
				"Das Blut nimmt die Nährstoffe auf.",
				"Das Herz pumpt sie in die Beine.",
				"Die Beinmuskeln treten in die Pedale.",
			],
			"Verdauung, Kreislauf und Bewegung geben die Arbeit weiter. Das ist Arbeitsteilung.",
			"Das Brot muss erst zerlegt werden, bevor etwas ins Blut kann. Wer bringt es dann zu den Muskeln?",
		),
		choice(
			"kidney",
			"Bei einem kranken Menschen filtern die Nieren nicht mehr.\nWarum leidet darunter der ganze Körper?",
			"Das Blut verteilt die Abfallstoffe überall.",
			[
				["Die Nieren pumpen kein Blut mehr.", "Fürs Pumpen ist das Herz zuständig."],
				["Die Lunge bekommt keine Luft mehr.", "Luft holt das Atmungssystem herein, nicht die Niere."],
				["Der Magen kann kein Essen mehr zerlegen.", "Das ist Aufgabe der Verdauung, nicht der Nieren."],
			],
			"Die Abfallstoffe bleiben im Blut, und das Blut fließt zu jedem Organ. Fällt ein Teil aus, spüren es alle.",
			"Was bleibt im Blut, wenn die Nieren nicht filtern? Und wohin fließt das Blut?",
		),
	],
	again: "Die Übersicht der Organsysteme noch einmal lesen",
	jobs: [
		"Ordne fünf Organsysteme mit je einem Organ ihrem Platz im Körper zu.",
		"Schnelles Laufen: Wie arbeiten drei Organsysteme zusammen?",
	],
	starts: ["Nervensystem: Das Gehirn liegt …", "Atmungssystem: …", "Verdauungssystem: …"],
	note: "Gehirn, Lunge, Herz, Magen, Darm, Nieren: alle gefunden!",
};

const breathing: StudioLesson = {
	id: "b5-atmung-kreislauf",
	picture: breath,
	explore: {
		kind: "beats",
		calls: ["Einatmen", "Ins Lungenbläschen", "Herz schlägt", "Ausatmen"],
		captions: [
			"Luft strömt durch die Nase in die *Luftröhre* und über die *Bronchien* in die Lunge.",
			"Im *Lungenbläschen* geht Sauerstoff ins Blut. Kohlenstoffdioxid geht aus dem Blut in die Luft.",
			"Das *Herz* pumpt das Blut mit dem Sauerstoff zu allen Organen.",
			"Beim Ausatmen verlässt das Kohlenstoffdioxid den Körper.",
		],
	},
	finalLook: "2",
	hook: "Atme einmal tief ein. Wohin geht die Luft? Schau dir den Weg an!",
	found: "Lunge und Herz sind ein Team: Die Lunge lädt Sauerstoff auf, das Blut liefert ihn aus.",
	pieces: [
		{
			title: "Der Weg der Luft",
			text: "Knorpelspangen halten die *Luftröhre* immer offen.",
			chips: [
				[c("water", "Nase"), c("water", "Rachen"), c("water", "Kehlkopf")],
				[c("water", "Luftröhre"), c("water", "Bronchien")],
				[c("body", "Lungenbläschen")],
			],
		},
		{
			title: "Winzig, aber unzählige",
			text: "Die vielen *Lungenbläschen* haben zusammen eine riesige Oberfläche. Ihre dünne Haut ist stark durchblutet. So geht der *Gasaustausch* schnell.",
			look: "2",
		},
		{
			title: "Das Herz ist eine Pumpe",
			text: "Das *Herz* ist ein kräftiger Hohlmuskel. *Herzklappen* wirken wie Ventile: Das Blut kann nicht zurückfließen.",
			look: "3",
		},
		{
			title: "Bau und Funktion",
			text: "Jedes Teil ist so gebaut, wie es seine Aufgabe braucht.",
			chips: [
				[c("tool", "Knorpelspangen", "Bau"), c("water", "Röhre bleibt offen", "Funktion")],
				[c("tool", "dicke Muskelwand", "Bau"), c("body", "kräftig pumpen", "Funktion")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Der Weg der Atemluft",
			"Lege die Stationen vom Einatmen bis zum Blut.",
			[
				["s1", "Station 1", "water"],
				["s2", "Station 2", "water"],
				["s3", "Station 3", "water"],
				["s4", "Station 4", "water"],
				["s5", "Station 5", "water"],
				["s6", "Station 6", "body"],
			],
			[
				["Nase", "s1", "Hier kommt die Luft in den Körper."],
				["Rachen", "s2", "Er liegt gleich hinter Nase und Mund."],
				["Kehlkopf", "s3", "Du spürst ihn vorn am Hals, noch über der Luftröhre."],
				["Luftröhre", "s4", "Sie führt vom Hals in die Brust."],
				["Bronchien", "s5", "Die Luftröhre teilt sich in zwei Äste."],
				["Lungenbläschen", "s6", "Hier endet der Weg. Der Sauerstoff geht ins Blut."],
			],
			"Der Sauerstoff ist im Blut angekommen.",
		),
		place(
			"rows",
			"Warum ist es so gebaut?",
			"Lege zu jedem Bauteil den passenden Nutzen.",
			[
				["knorpel", "Knorpelspangen", "tool"],
				["blaeschen", "viele Lungenbläschen", "body"],
				["klappen", "Herzklappen", "body"],
				["wand", "dicke Herzwand", "body"],
			],
			[
				["halten die Luftröhre offen", "knorpel", "Sie sind fest wie kleine Ringe."],
				["schaffen viel Platz für den Gasaustausch", "blaeschen", "Viele kleine Blasen haben zusammen eine große Oberfläche."],
				["lassen Blut nur in eine Richtung", "klappen", "Sie arbeiten wie Ventile."],
				["erzeugt den Druck zum Pumpen", "wand", "Sie besteht aus kräftigem Muskel."],
			],
			"Bau und Funktion passen zusammen.",
		),
		mixer(
			"Durch die Nase oder durch den Mund?",
			"Erkläre, warum die Nase besser ist.",
			null,
			[
				[
					"Kalte Luft wird in der Nase",
					[
						["erwärmt.", "Die Schleimhaut wärmt sie vor.", true],
						["eingefroren.", "In der Nase ist es warm."],
					],
				],
				[
					"Staub bleibt",
					[
						["in der Lunge liegen.", "Gerade davor schützt die Nase."],
						["an Härchen und Schleim hängen.", "So wird die Luft gereinigt.", true],
					],
				],
				[
					"Trockene Luft wird",
					[
						["befeuchtet.", "Das tut den Atemwegen gut.", true],
						["in Sauerstoff verwandelt.", "Sauerstoff ist schon in der Luft enthalten."],
					],
				],
			],
			"Warm, feucht und sauber kommt die Luft in der Lunge an.",
		),
	],
	tips: [
		"Was soll in der Lunge ins Blut gelangen?",
		"In der Nase sind Härchen und eine feuchte Haut.",
		"Denk an ein Ventil am Fahrradreifen.",
	],
	own: choice(
		"t1",
		"Du rennst schnell. Warum atmest du schneller und dein Herz schlägt öfter?",
		"Die Muskeln brauchen mehr Sauerstoff.",
		[
			["Die Lunge verdaut schneller.", "Verdaut wird im Magen und Darm."],
			["Das Blut soll stehen bleiben.", "Es fließt sogar schneller."],
		],
		"Mehr Atemzüge laden mehr Sauerstoff auf, mehr Herzschläge liefern ihn schneller aus.",
		"Was brauchen deine Beine beim Rennen in größerer Menge?",
	),
	bonus: [
		type(
			"pulse",
			"Nach einem Sprint fühlt Malik seinen Puls.\nEr zählt 35 Herzschläge in 15 Sekunden.\nWie viele Schläge sind das in einer Minute?",
			["140", "140 Schläge", "140 Herzschläge", "140-mal", "140 mal"],
			"15 Sekunden passen viermal in eine Minute: 4 · 35 = 140. In Ruhe schlägt das Herz deutlich langsamer.",
			"Eine Minute hat 60 Sekunden. Wie oft passen 15 Sekunden hinein?",
		),
		choice(
			"fewer",
			"Bei einer Lungenkrankheit gehen viele Lungenbläschen kaputt.\nWarum sind diese Menschen schnell außer Atem?",
			"Die Fläche für den Gasaustausch ist kleiner.",
			[
				["Die Luftröhre fällt beim Einatmen zusammen.", "Knorpelspangen halten die Luftröhre offen."],
				["Das Herz pumpt keine Luft mehr.", "Das Herz pumpt Blut und nie Luft."],
				["Die Nase kann die Luft nicht mehr erwärmen.", "Die Nase ist nicht betroffen."],
			],
			"Weniger Lungenbläschen haben zusammen weniger Oberfläche. So gelangt bei jedem Atemzug weniger Sauerstoff ins Blut.",
			"Wozu sind es so viele Lungenbläschen? Was haben sie zusammen?",
		),
	],
	again: "Den Weg der Atemluft und den Bau des Herzens noch einmal lesen",
	jobs: [
		"Beschreibe den Weg der Luft bis zu den Lungenbläschen und die Aufgabe von Herz und Blutgefäßen.",
		"Zeige an zwei Beispielen: So passen Bau und Funktion zusammen.",
	],
	starts: ["Die Luft strömt durch die Nase …", "In den Lungenbläschen …", "Das Herz pumpt …"],
	note: "Sauerstoff rein, Kohlenstoffdioxid raus. Bei jedem Atemzug!",
};

const digestion: StudioLesson = {
	id: "b5-verdauung-nerven",
	picture: appleAndNerve,
	explore: {
		kind: "beats",
		calls: ["Abbeißen", "Schlucken", "Weiter", "Und der Rest?", "Topf anfassen", "Reagieren"],
		captions: [
			"Im *Mund* wird der Apfel gekaut und angefeuchtet.",
			"Durch die *Speiseröhre* rutscht er in den *Magen*. Dort wird er weiter zerlegt.",
			"Im langen *Dünndarm* gehen die Nährstoffe ins Blut.",
			"Der *Dickdarm* entzieht den Resten Wasser. Der Rest wird ausgeschieden.",
			"Der Topf ist heiß! Ein *Nerv* leitet den Reiz blitzschnell weiter.",
			"*Rückenmark* und *Gehirn* steuern die Reaktion: Die Hand zuckt zurück.",
		],
	},
	finalLook: "3",
	hook: "Zwei Wege durch den Körper: erst der Apfel, dann ein Signal. Los geht’s!",
	found: "Der Apfel braucht viele Stunden, das Nervensignal nur einen Augenblick.",
	pieces: [
		{
			title: "Dünndarm: lang und gefaltet",
			text: "Der *Dünndarm* ist innen stark gefaltet. So entsteht eine große Oberfläche, über die viele *Nährstoffe* ins Blut gelangen.",
			look: "3",
		},
		{
			title: "Dickdarm und Nieren",
			text: "Der *Dickdarm* entzieht den Resten Wasser. Die *Nieren* filtern flüssige Abfallstoffe aus dem Blut. Daraus wird Harn, den die *Harnblase* speichert.",
			look: "4",
		},
		{
			title: "Das Nervensystem",
			text: "Es besteht aus *Gehirn*, *Rückenmark* und einem Netz von *Nerven* im ganzen Körper.",
			chips: [
				[c("light", "Reiz"), c("plain", "→"), c("mind", "Nerv"), c("plain", "→")],
				[c("mind", "Rückenmark, Gehirn"), c("plain", "→")],
				[c("mind", "Nerv"), c("plain", "→"), c("body", "Muskel")],
			],
		},
		{
			title: "Reiz und Reaktion",
			text: "*Sinnesorgane* nehmen Licht, Geräusche, Druck oder Wärme auf. Das Nervensystem verarbeitet sie und steuert, was du tust: einen Stift greifen oder die Hand wegziehen.",
			look: "5",
		},
	],
	rounds: [
		place(
			"steps",
			"Der Weg des Apfels",
			"Bring die Stationen in die richtige Reihenfolge.",
			[
				["s1", "Station 1", "body"],
				["s2", "Station 2", "body"],
				["s3", "Station 3", "body"],
				["s4", "Station 4", "body"],
				["s5", "Station 5", "body"],
			],
			[
				["Mund: kauen und anfeuchten", "s1", "Hier beginnt die Verdauung."],
				["Speiseröhre: nach unten schieben", "s2", "Sie verbindet Mund und Magen."],
				["Magen: weiter zerlegen", "s3", "Er kommt nach der Speiseröhre."],
				["Dünndarm: Nährstoffe ins Blut", "s4", "Er kommt nach dem Magen."],
				["Dickdarm: Wasser entziehen", "s5", "Er ist die letzte Station vor dem After."],
			],
			"Der Apfel ist verdaut, die Kraft ist im Blut.",
		),
		place(
			"rows",
			"Vom Hupen zum Stehenbleiben",
			"Ein Auto hupt. Was passiert in deinem Körper?",
			[
				["reiz", "zuerst", "light"],
				["hin", "dann", "mind"],
				["hirn", "danach", "mind"],
				["zurueck", "zum Schluss", "body"],
			],
			[
				["Das Ohr nimmt das Hupen auf.", "reiz", "Am Anfang steht der Reiz."],
				["Ein Nerv leitet das Signal zum Gehirn.", "hin", "Das Signal muss erst zur Zentrale."],
				["Das Gehirn verarbeitet: Gefahr!", "hirn", "Erst verarbeiten, dann handeln."],
				["Nerven melden den Beinen: Stopp!", "zurueck", "Die Muskeln reagieren zuletzt."],
			],
			"Und das alles in einem Augenblick.",
		),
		place(
			"boxes",
			"Wer ist zuständig?",
			"Ordne jede Aufgabe dem richtigen System zu.",
			[
				["verd", "Verdauung", "plant"],
				["aus", "Ausscheidung", "water"],
				["nerv", "Nervensystem", "mind"],
			],
			[
				["Nährstoffe aufnehmen", "verd", "Das passiert im Dünndarm."],
				["Blut filtern", "aus", "Das erledigen die Nieren."],
				["Signale weiterleiten", "nerv", "Das tun die Nerven."],
				["Nahrung zerkleinern", "verd", "Das beginnt im Mund."],
				["Harn speichern", "aus", "Das macht die Harnblase."],
				["Bewegungen steuern", "nerv", "Das machen Gehirn und Rückenmark."],
			],
			"Drei Systeme, drei Aufgaben.",
		),
	],
	tips: [
		"Was braucht der Körper aus der Nahrung? Wohin muss es?",
		"Es gibt zwei davon. Sie reinigen das Blut.",
		"Hören, verarbeiten, stehen bleiben: Welches System leitet Signale?",
	],
	own: type(
		"t3",
		"Welches Organ entzieht den Nahrungsresten Wasser?",
		["Dickdarm", "der Dickdarm"],
		"Im Dickdarm wird das Wasser zurückgewonnen.",
		"Das Organ kommt gleich nach dem Dünndarm.",
	),
	bonus: [
		order(
			"water",
			"Du trinkst ein Glas Wasser. Später musst du auf die Toilette.\nTipp den Weg des Wassers in der richtigen Reihenfolge an.",
			[
				"Es fließt durch Speiseröhre und Magen.",
				"Es geht durch die Darmwand ins Blut.",
				"Die Nieren filtern es aus dem Blut.",
				"Die Harnblase speichert den Harn.",
			],
			"Vom Magen führt kein Rohr zur Harnblase. Das Wasser nimmt den Weg über das Blut.",
			"Nieren filtern das Blut. Wie kommt das Wasser vorher ins Blut?",
		),
		choice(
			"ruler",
			"Malik lässt ein Lineal fallen, Romy fängt es.\n1. Versuch: Es fällt 20 cm weit.\n5. Versuch: Es fällt 12 cm weit.\nWas ist beim 5. Versuch anders?",
			"Romy reagiert schneller.",
			[
				["Das Lineal fällt langsamer.", "Das Lineal fällt jedes Mal gleich schnell."],
				["Romy reagiert langsamer.", "Dann würde das Lineal weiter fallen."],
				["Romys Arm ist kürzer.", "Der Arm bleibt gleich lang."],
			],
			"Auge, Nerven, Gehirn und Hand brauchen weniger Zeit. Deshalb fällt das Lineal nicht so weit.",
			"Je länger Romy braucht, desto weiter fällt das Lineal.",
		),
	],
	again: "Die Steckbriefe der zwei Systeme noch einmal lesen",
	jobs: [
		"Beschreibe in vier Schritten den Weg des Apfels. Was tun die Nieren?",
		"Bau und Funktion: Erkläre die gefaltete Darmwand und das Netz der Nerven.",
	],
	starts: ["Im Mund wird der Apfel …", "Im Dünndarm …", "Die Nieren …"],
	note: "Der Apfel ist im Dünndarm. Jetzt kommt die Kraft ins Blut.",
};

const skeleton: StudioLesson = {
	id: "b5-skelett-wirbelsaeule",
	picture: spineJump,
	explore: {
		kind: "choose",
		options: [
			{ text: "Mit gerader Stange springen", say: "Der Stoß geht ungebremst bis zum Kopf. Das *Gehirn* wird hart erschüttert." },
			{ text: "Mit Wirbelsäule springen", say: "Die *Doppel-S-Form* gibt nach, die *Bandscheiben* werden kurz gedrückt. Der Stoß wird abgefedert." },
		],
	},
	finalLook: "2",
	hook: "Sprung von der Turnbank! Welcher Rücken schützt den Kopf besser? Probier es aus.",
	found: "Die Wirbelsäule wirkt wie eine *Feder*.",
	pieces: [
		{
			title: "Drei Abschnitte",
			text: "Über 200 Knochen bilden dein *Skelett*. Es hat drei große Abschnitte.",
			chips: [
				[c("body", "Schädel")],
				[c("body", "Rumpfskelett", "Wirbelsäule und Brustkorb")],
				[c("body", "Gliedmaßenskelett", "Arme und Beine mit Schulter- und Beckengürtel")],
			],
		},
		{
			title: "Stützen und schützen",
			text: "Das Skelett gibt Halt und Form. Und es schützt empfindliche Organe.",
			chips: [
				[c("tool", "Schädel"), c("plain", "schützt"), c("mind", "Gehirn")],
				[c("tool", "Brustkorb"), c("plain", "schützt"), c("body", "Herz, Lunge")],
				[c("tool", "Wirbelkanal"), c("plain", "schützt"), c("mind", "Rückenmark")],
			],
		},
		{
			title: "Doppelt geschwungen",
			text: "Von der Seite zeigt die *Wirbelsäule* eine doppelte S-Form. Diese Krümmung federt Stöße beim Gehen, Laufen und Springen ab.",
			look: "2",
		},
		{
			title: "Wirbel und Bandscheiben",
			text: "Viele einzelne *Wirbel* machen den Rücken beweglich. Dazwischen liegen *Bandscheiben* aus elastischem Knorpel, im Bild blau.",
			look: "0",
		},
	],
	rounds: [
		spot(
			"Knochen finden",
			"Tipp am Skelett an, was gesucht ist.",
			"0",
			[
				["schaedel", 140, 38, "oben am Skelett", 32],
				["brustkorb", 140, 146, "Mitte des Skeletts", 36],
				["becken", 140, 216, "unter der Mitte des Skeletts", 28],
				["bein", 168, 310, "unterer Teil des Skeletts", 34],
				["wirbel", 662, 236, "geschwungene Säule rechts", 44],
			],
			[
				["Das schützt das Gehirn.", "schaedel", "Das Gehirn liegt im Kopf."],
				["Das schützt Herz und Lunge.", "brustkorb", "Rippen und Brustbein bilden einen Käfig."],
				["Das stützt die Bauchorgane von unten.", "becken", "Es liegt zwischen Wirbelsäule und Beinen."],
				["Das schützt das Rückenmark.", "wirbel", "Das Rückenmark verläuft im Wirbelkanal."],
			],
			"Stützen und schützen: Beides kann dein Skelett.",
		),
		place(
			"boxes",
			"Welcher Abschnitt?",
			"Wohin gehören diese Knochen?",
			[
				["kopf", "Schädel", "mind"],
				["rumpf", "Rumpfskelett", "body"],
				["glied", "Gliedmaßenskelett", "tool"],
			],
			[
				["Rippen", "rumpf", "Sie bilden den Brustkorb."],
				["Oberarmknochen", "glied", "Arme sind Gliedmaßen."],
				["Unterkiefer", "kopf", "Er gehört zum Kopf."],
				["Wirbel", "rumpf", "Sie stützen den Rumpf."],
				["Fußknochen", "glied", "Beine sind Gliedmaßen."],
				["Brustbein", "rumpf", "Es verbindet die Rippen vorn."],
			],
			"Alle Knochen sind sortiert.",
		),
		mixer(
			"Stange oder Feder?",
			"Erkläre den Sprung von der Turnbank.",
			["0", "0", "0", "2"],
			[
				[
					"Eine gerade Stange leitet den Stoß",
					[
						["ungebremst nach oben.", "Nichts gibt nach.", true],
						["in den Boden zurück.", "Beim Landen geht der Stoß durch den Körper nach oben."],
					],
				],
				[
					"Die Doppel-S-Form",
					[
						["bricht dabei.", "Sie gibt nur ein wenig nach."],
						["federt nach.", "Die Krümmung wirkt wie eine Feder.", true],
					],
				],
				[
					"Die Bandscheiben",
					[
						["werden kurz gedrückt und dämpfen.", "Knorpel ist elastisch.", true],
						["sind aus hartem Knochen.", "Sie bestehen aus elastischem Knorpel."],
					],
				],
			],
			"So landet das Gehirn sanft.",
		),
	],
	tips: [
		"Denk an den Sprung: Welche Form hat gefedert?",
		"Rippen und Brustbein bilden einen Käfig.",
		"Kannst du einen Besenstiel biegen?",
	],
	own: type(
		"t3",
		"Was liegt geschützt im Wirbelkanal?",
		["Rückenmark", "das Rückenmark"],
		"Das Rückenmark leitet Signale zwischen Gehirn und Körper.",
		"Es gehört zum Nervensystem und führt vom Gehirn den Rücken hinunter.",
	),
	bonus: [
		choice(
			"t1",
			"Am Abend bist du etwas kleiner als am Morgen. Woran liegt das?",
			"Die Bandscheiben werden tagsüber zusammengedrückt.",
			[
				["Die Knochen schrumpfen jeden Tag.", "Knochen sind hart und schrumpfen nicht an einem Tag."],
				["Das Gehirn wird leichter.", "Das Gehirn ändert deine Größe nicht."],
			],
			"Nachts im Liegen werden die Bandscheiben entlastet und wieder dicker.",
			"Zwischen den Wirbeln liegt etwas Elastisches. Was passiert damit, wenn du den ganzen Tag stehst und gehst?",
		),
		tap(
			"rib",
			"Nach einem Sturz vom Rad ist eine Rippe gebrochen.\nWelche zwei Organe untersucht die Ärztin jetzt besonders genau?",
			["Gehirn", "Lunge", "Harnblase", "Herz", "Rückenmark"],
			[1, 3],
			"Die Rippen gehören zum Brustkorb. Er schützt Lunge und Herz. Eine gebrochene Rippe könnte sie verletzen.",
			"Zu welchem Teil des Skeletts gehören die Rippen? Was liegt dahinter?",
		),
	],
	again: "Den Bauplan des Skeletts noch einmal lesen",
	jobs: [
		"Nenne die drei Abschnitte, zwei Schutzaufgaben und den Aufbau der Wirbelsäule.",
		"Vergleiche Holzstange und Wirbelsäule beim Sprung von der Turnbank.",
	],
	starts: ["Die drei Abschnitte sind …", "Der Schädel schützt …", "Die Wirbelsäule besteht aus …"],
	note: "Doppel-S plus Bandscheiben: meine eingebaute Sprungfeder.",
};

const muscle: StudioLesson = {
	id: "b5-muskeln-gelenke",
	picture: armPull,
	explore: {
		kind: "slide",
		from: "gestreckt",
		to: "gebeugt",
		label: "Haltung des Arms",
		stops: [
			"Gestreckt: Hinten zieht der *Trizeps*. Der Bizeps ist locker.",
			"Halb gebeugt: Der *Bizeps* hält den Unterarm leicht fest.",
			"Gebeugt: Vorn zieht der *Bizeps* und wird kurz und dick. Der Trizeps wird gedehnt.",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "Zwei Muskeln bewegen deinen Unterarm. Welcher zieht wann? Beug den Arm!",
	found: "Ein Muskel kann nur *ziehen*. Für den Rückweg braucht er einen Partner.",
	pieces: [
		{
			title: "Beuger und Strecker",
			text: "Der *Bizeps* beugt den Arm, der *Trizeps* streckt ihn. Weil Muskeln nur ziehen können, arbeiten sie als *Gegenspieler*.",
			chips: [
				[c("body", "Bizeps", "Beuger, vorn"), c("body", "Trizeps", "Strecker, hinten")],
			],
		},
		{
			title: "Das Gelenk",
			text: "Im *Gelenk* greifen Gelenkkopf und Gelenkpfanne ineinander. Glatter *Knorpel* und *Gelenkschmiere* in der Gelenkkapsel sorgen dafür, dass nichts reibt.",
			picture: joint,
		},
		{
			title: "Sehnen und Bänder",
			text: "Verwechsle sie nicht: Beide sind fest, verbinden aber Verschiedenes.",
			chips: [
				[c("body", "Muskel"), c("light", "Sehne"), c("tool", "Knochen")],
				[c("tool", "Knochen"), c("light", "Band"), c("tool", "Knochen")],
			],
		},
		{
			title: "Drei Knochen im Arm",
			text: "Oben liegt der *Oberarmknochen*, unten liegen *Elle* und *Speiche*. Im Ellbogengelenk treffen sie sich.",
			look: "0",
		},
	],
	rounds: [
		tune(
			"Den Arm steuern",
			"Stell den Winkel am Ellbogen ein. Achte auf beide Muskeln.",
			[{ id: "a", label: "Winkel am Ellbogen", stops: ANGLES.map((angle) => `${angle}°`), slider: true }],
			[2],
			(s) => {
				const pull = pullAt(ANGLES[s[0]]);
				return pull === "biceps"
					? "Der Bizeps zieht den Unterarm hoch. Der Trizeps wird gedehnt."
					: pull === "triceps"
						? "Der Trizeps zieht den Unterarm gerade. Der Bizeps wird gedehnt."
						: "Der Bizeps hält leicht. Der Trizeps ist locker.";
			},
			[
				["Beug den Arm, bis der Bizeps kräftig zieht.", (s) => pullAt(ANGLES[s[0]]) === "biceps", "Schieb weiter: Der Winkel muss klein werden."],
				["Streck den Arm, bis der Trizeps zieht.", (s) => pullAt(ANGLES[s[0]]) === "triceps", "Schieb zurück: Der Arm muss fast gerade sein."],
				["Halte den Arm halb gebeugt, sodass kein Muskel kräftig zieht.", (s) => pullAt(ANGLES[s[0]]) === "none", "Such eine Stellung in der Mitte zwischen gestreckt und gebeugt."],
			],
			"Beuger und Strecker wechseln sich ab.",
		),
		place(
			"rows",
			"Teile der Bewegung",
			"Lege zu jeder Aufgabe das passende Teil.",
			[
				["sehne", "verbindet Muskel und Knochen", "light"],
				["band", "verbindet Knochen und Knochen", "light"],
				["knorpel", "polstert die Knochenenden glatt", "water"],
				["schmiere", "macht das Gelenk rutschig", "water"],
				["muskel", "zieht sich zusammen", "body"],
			],
			[
				["Sehne", "sehne", "Sie überträgt den Zug des Muskels."],
				["Band", "band", "Es hält das Gelenk stabil."],
				["Gelenkknorpel", "knorpel", "Er überzieht die Knochenenden."],
				["Gelenkschmiere", "schmiere", "Sie ist flüssig wie Öl."],
				["Muskel", "muskel", "Nur er kann sich verkürzen."],
			],
			"Alle Teile zusammen bewegen deinen Arm.",
		),
		mixer(
			"Wenn etwas kaputtgeht",
			"Was passiert im Gelenk?",
			null,
			[
				[
					"Ein Band ist gerissen. Das Gelenk",
					[
						["verliert seinen Halt.", "Bänder halten die Knochen zusammen.", true],
						["wird schneller.", "Ohne Band wird es wackelig, nicht schneller."],
					],
				],
				[
					"Die Gelenkschmiere fehlt. Die Knochenenden",
					[
						["wachsen zusammen zu einem Muskel.", "Aus Knochen wird kein Muskel."],
						["reiben aneinander.", "Das tut weh, wie ein Scharnier ohne Öl.", true],
					],
				],
				[
					"Der Trizeps ist verletzt. Den Arm kräftig",
					[
						["strecken geht kaum noch.", "Der Trizeps ist der Strecker.", true],
						["beugen geht nicht mehr.", "Dafür ist der Bizeps da."],
					],
				],
			],
			"Jedes Teil hat seine eigene Aufgabe.",
		),
	],
	tips: [
		"Gesucht ist der Muskel auf der Rückseite des Oberarms.",
		"Muskel und Knochen: Welche Verbindung ist das?",
		"Was macht die Knochenenden glatt und rutschig?",
	],
	own: choice(
		"t3",
		"Warum hat fast jeder Muskel einen Gegenspieler?",
		"Weil er sich nur zusammenziehen, aber nicht selbst strecken kann.",
		[
			["Weil zwei Muskeln schöner aussehen.", "Es geht um die Aufgabe."],
			["Weil ein Muskel nur einmal im Leben arbeitet.", "Er arbeitet sehr oft."],
		],
		"Der Partner zieht in die andere Richtung und dehnt ihn dabei wieder.",
		"Kann ein Muskel drücken oder nur ziehen?",
	),
	bonus: [
		choice(
			"knee",
			"Am Oberschenkel liegt vorn der Strecker und hinten der Beuger des Knies.\nDu sitzt auf einem Stuhl und streckst ein Bein nach vorn aus.\nWas passiert mit den beiden Muskeln?",
			"Der vordere zieht, der hintere wird gedehnt.",
			[
				["Der hintere zieht, der vordere wird gedehnt.", "So würdest du das Knie beugen."],
				["Der vordere zieht, der hintere drückt.", "Ein Muskel kann nur ziehen."],
				["Beide ziehen sich gleich stark zusammen.", "Dann würde sich das Knie kaum bewegen."],
			],
			"Es ist wie am Arm: Der Strecker zieht sich zusammen, sein Gegenspieler wird gedehnt.",
			"Vergleiche mit dem Arm: Was macht der Bizeps, wenn der Trizeps den Arm streckt?",
		),
		choice(
			"calf",
			"Nach einem Sprung kann sich Jonas nicht mehr auf die Zehenspitzen stellen. Der Wadenmuskel und alle Knochen sind heil.\nWas ist wohl gerissen?",
			"eine Sehne",
			[
				["ein Band", "Ein Band verbindet Knochen mit Knochen. Dann wäre das Gelenk wackelig."],
				["der Gelenkknorpel", "Er polstert die Knochenenden. Kraft überträgt er nicht."],
				["die Gelenkkapsel", "Sie umhüllt das Gelenk. Mit dem Wadenmuskel hat sie nichts zu tun."],
			],
			"Der Muskel zieht, aber die Kraft kommt nicht mehr am Knochen an. Diese Verbindung ist die Sehne, hier die Achillessehne.",
			"Muskel und Knochen sind heil. Was verbindet die beiden?",
		),
	],
	again: "Die Bauteile am Oberarm noch einmal lesen",
	jobs: [
		"Beschreibe Beugen und Strecken mit Bizeps, Trizeps, Sehnen und Gelenk.",
		"Was passiert, wenn ein Band reißt oder die Gelenkschmiere fehlt?",
	],
	starts: ["Beim Beugen zieht sich …", "Die Sehne …", "Beim Strecken …"],
	note: "Bizeps zieht, Trizeps ist locker. Beim Strecken umgekehrt.",
};

const health: StudioLesson = {
	id: "b5-gesunderhaltung",
	picture: healthy,
	explore: {
		kind: "finds",
		spots: [
			{ id: "heben", x: 130, y: 260, r: 70, label: "Junge mit Getränkekiste", ask: "Jonas:", answer: "In die *Knie* gehen, Rücken gerade, Kiste nah am Körper." },
			{ id: "tragen", x: 400, y: 230, r: 70, label: "Mädchen mit Schulranzen", ask: "Mia:", answer: "*Beide Gurte* nutzen und Überflüssiges ausräumen." },
			{ id: "helm", x: 660, y: 190, r: 70, label: "Junge auf dem Fahrrad", ask: "Lukas:", answer: "Ein *Helm* schützt Schädel und Gehirn." },
		],
	},
	finalLook: "0 heben tragen helm",
	hook: "Drei Leute, drei Fehler! Tipp sie an und hilf ihnen.",
	found: "Kleine Änderungen schützen *Wirbelsäule*, *Bandscheiben* und *Kopf*.",
	pieces: [
		{
			title: "Bewegung macht stark",
			text: "Regelmäßige Bewegung stärkt Rücken- und Bauchmuskeln. Sie stützen die Wirbelsäule. Beim langen Sitzen werden Muskeln schwächer.",
			chips: [
				[c("plant", "Bewegung"), c("plain", "→"), c("body", "starke Muskeln"), c("plain", "→"), c("tool", "gestützte Wirbelsäule")],
			],
		},
		{
			title: "Bandscheiben sind wie Schwämme",
			text: "Belasten drückt verbrauchte Flüssigkeit heraus. Entlasten saugt frische *Nährstoffe* hinein. Dieser Wechsel hält sie gesund.",
			chips: [[c("body", "belasten"), c("plain", "↔"), c("water", "entlasten")]],
		},
		{
			title: "Richtig heben und tragen",
			text: "Heb schwere Sachen aus den *Beinen*, nicht mit rundem Rücken. Trag den Ranzen auf beiden Schultern und pack nur ein, was du brauchst.",
			look: "0 heben tragen",
		},
		{
			title: "Helm auf",
			text: "Beim Radfahren und Inlineskaten schützen *Helm* und *Protektoren*. Der Helm verteilt die Kraft beim Aufprall.",
			look: "0 helm",
		},
	],
	rounds: [
		mixer(
			"Die Getränkekiste",
			"Gib Jonas die richtige Anleitung.",
			["0", "0", "0", "0 heben"],
			[
				[
					"Zuerst",
					[
						["bleiben die Beine gestreckt.", "Dann muss der Rücken alles tragen."],
						["gehst du in die Knie.", "So arbeiten die kräftigen Beine.", true],
					],
				],
				[
					"Dein Rücken bleibt",
					[
						["gerade.", "Die Bandscheiben werden gleichmäßig belastet.", true],
						["ganz rund.", "Dann werden die Bandscheiben einseitig gequetscht."],
					],
				],
				[
					"Die Kiste hältst du",
					[
						["weit weg vom Körper.", "So wird sie für den Rücken viel schwerer."],
						["nah am Körper.", "Das entlastet den Rücken.", true],
					],
				],
			],
			"Jonas hebt jetzt aus den Beinen.",
		),
		place(
			"boxes",
			"Gut oder schlecht für den Rücken?",
			"Was hilft, was schadet auf Dauer?",
			[
				["gut", "tut gut", "plant"],
				["schlecht", "schadet auf Dauer", "body"],
			],
			[
				["In der Pause herumlaufen", "gut", "Bewegung versorgt die Bandscheiben."],
				["Ranzen auf einer Schulter", "schlecht", "Die Wirbelsäule wird einseitig belastet."],
				["Mehrmals pro Woche Sport", "gut", "Das stärkt die Muskeln am Rumpf."],
				["Den ganzen Nachmittag sitzen", "schlecht", "Muskeln werden ohne Bewegung schwächer."],
				["Gurte gleich lang einstellen", "gut", "So verteilt sich das Gewicht."],
				["Alle Bücher immer mitschleppen", "schlecht", "Zu viel Gewicht überlastet."],
			],
			"Der Wechsel aus Bewegung und Pause macht es.",
		),
		place(
			"rows",
			"Was wird geschützt?",
			"Lege zu jeder Regel, was sie schützt.",
			[
				["helm", "Helm aufsetzen", "tool"],
				["knie", "Aus den Knien heben", "tool"],
				["sport", "Regelmäßig Sport treiben", "tool"],
			],
			[
				["Schädel und Gehirn", "helm", "Was sitzt unter dem Helm?"],
				["Bandscheiben", "knie", "Sie liegen zwischen den Wirbeln und werden beim Heben gedrückt."],
				["Rücken- und Bauchmuskeln", "sport", "Was wird durch Training kräftiger?"],
			],
			"Zu jeder Regel gehört ein guter Grund.",
		),
	],
	tips: [
		"Welche Muskeln sind am kräftigsten: am Rücken oder an den Beinen?",
		"Denk an einen Schwamm, der gedrückt und losgelassen wird.",
		"Was liegt unter dem Schädelknochen?",
	],
	own: tap(
		"t2",
		"Welche zwei Tipps entlasten Mias Rücken?",
		["beide Gurte benutzen", "den Ranzen tiefer hängen lassen", "unnötige Bücher zu Hause lassen", "nur noch rechts tragen"],
		[0, 2],
		"Gleichmäßig verteilt und leichter: So trägt der Rücken gut.",
		"Das Gewicht soll klein sein und auf beiden Seiten gleich ziehen.",
	),
	bonus: [
		choice(
			"space",
			"Im Weltall schweben Astronautinnen und Astronauten. Sie spüren ihr Gewicht nicht.\nWarum trainieren sie dort trotzdem jeden Tag?",
			"Ohne Belastung werden Muskeln und Knochen schwach.",
			[
				["Im Weltall sind ihre Körper viel schwerer.", "Sie schweben. Ihre Beine tragen gar kein Gewicht."],
				["Ohne Training wachsen ihre Bandscheiben zusammen.", "Wirbel und Bandscheiben bleiben getrennt."],
				["Vom Schweben bekommen sie zu starke Muskeln.", "Beim Schweben arbeiten viele Muskeln kaum."],
			],
			"Der Körper baut ab, was er nicht braucht. Das gilt im Weltall und beim langen Sitzen.",
			"Was passiert mit Muskeln, die lange nichts zu tun haben?",
		),
		tap(
			"overload",
			"Belastung hält gesund, Überlastung schadet.\nWelche zwei Kinder überlasten ihren Körper?",
			[
				"Mia trainiert dreimal pro Woche und ruht sich dazwischen aus.",
				"Tom übt trotz Schmerzen jeden Tag weiter.",
				"Lea trägt ein Jahr lang alles nur links.",
				"Ben geht in jeder Pause eine Runde.",
			],
			[1, 2],
			"Tom gönnt sich keine Erholung, Lea belastet immer dieselbe Seite. Mia und Ben wechseln ab: Das hält gesund.",
			"Überlastung heißt: zu viel, ohne Erholung oder immer einseitig.",
		),
	],
	again: "Die drei Situationen noch einmal lesen",
	jobs: [
		"Gib Jonas, Mia und Lukas je einen Rat und begründe ihn.",
		"Drei Regeln für deinen Schulalltag: Was ist Belastung, was Überlastung?",
	],
	starts: ["Jonas soll …, damit …", "Mia trägt …, weil …", "Lukas braucht …"],
	note: "Knie beugen, beide Gurte, Helm auf. Das hilft allen dreien!",
};

export const BODY: StudioLesson[] = [organs, breathing, digestion, skeleton, muscle, health];
