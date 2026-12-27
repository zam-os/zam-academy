// Lernbereich 2.1: how biologists find something out, in the laboratory.
import { bell, BEATS, charts, columns, desk, FOCUS, gear, jars, lime, microscope, proofs, report, rules, sketch, slant, slide, twoDishes, twoModels, weigh, yeast } from "../scenes/lab";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap, tune, type } from "./make";

const WARMTH: Control = { id: "t", label: "Wasser rechts", stops: ["20 °C", "35 °C"] };
const SUGAR: Control = { id: "z", label: "Zucker rechts", stops: ["1 Würfel", "3 Würfel"] };
const inquiry: StudioLesson = {
	id: "bg5-erkenntnisweg",
	picture: yeast,
	explore: {
		kind: "tune",
		controls: [WARMTH, SUGAR],
		start: [0, 1],
		read: ([t, z]) =>
			t && z
				? "Der rechte Ballon ist größer. Aber lag es an der *Wärme* oder am *Zucker*? Das weißt du nicht!"
				: t
					? "Nur die *Temperatur* ist anders. Also macht die Wärme den Unterschied!"
					: z
						? "Hier ist nur der *Zucker* anders. Über die Wärme erfährst du so nichts."
						: "Beide Kolben sind *gleich*. So findest du nichts heraus.",
		goal: ([t, z]) => t === 1 && z === 0,
	},
	finalLook: "t1 z0",
	hook: "Hefeteig geht im Warmen schneller auf. Liegt das an der *Wärme*? Stell den rechten Kolben passend ein!",
	found: "Fair ist der Versuch, wenn *nur eine Sache* anders ist. Hier ist es die Temperatur.",
	pieces: [
		{
			title: "Von der Frage zur Folgerung",
			text: "Biologen gehen immer denselben Weg. Eine *Hypothese* ist eine begründete Vermutung, die man *überprüfen* kann.",
			look: "t0 z0",
			chips: [
				[c("mind", "Frage"), c("plain", "→"), c("mind", "Hypothese"), c("plain", "→"), c("tool", "Untersuchung", "planen und durchführen")],
				[c("plain", "→"), c("light", "Daten", "auswerten und interpretieren"), c("plain", "→"), c("plant", "Folgerung")],
			],
		},
		{
			title: "Der Kontrollansatz",
			text: "Stammt das Gas wirklich von der *Hefe*? Ein dritter Kolben läuft mit, *ohne Hefe*. Bleibt sein Ballon schlaff, kommt das Gas von der Hefe. Das ist der *Kontrollansatz*.",
			look: "t1 z0 k",
		},
		{
			title: "Einmal ist keinmal",
			text: "Ein einzelnes Ergebnis kann *Zufall* sein. Deshalb wiederholst du jeden Ansatz *mehrmals*. Kommt immer dasselbe heraus, kannst du dem Ergebnis trauen.",
			look: "t1 z0 n",
		},
	],
	rounds: [
		place(
			"steps",
			"Der Weg der Hefe-Forscher",
			"Bring die Karten in die richtige Reihenfolge.",
			[["s1", "Frage", "mind"], ["s2", "Hypothese", "mind"], ["s3", "Untersuchung", "tool"], ["s4", "Auswertung", "light"], ["s5", "Folgerung", "plant"]],
			[
				["Bildet Hefe bei Wärme mehr Gas?", "s1", "Der Satz endet mit einem Fragezeichen."],
				["Ich vermute: Bei 35 °C entsteht mehr Gas als bei 20 °C.", "s2", "Hier vermutet jemand etwas, das man prüfen kann."],
				["Zwei Kolben, zweimal Wasser, nach 30 Minuten messen.", "s3", "Hier wird geplant und gearbeitet."],
				["Der Ballon im warmen Wasser war jedes Mal größer.", "s4", "Jetzt schaut jemand die Ergebnisse an."],
				["Die Vermutung ist bestätigt.", "s5", "Das ist die Antwort am Ende."],
			],
			"Genau so arbeiten Biologen!",
		),
		mark(
			"notes",
			"Ist der Plan fair?",
			"Tim will wissen, ob Kresse *im Dunkeln* besser keimt. Welche drei Dinge müssen *gleich* sein?",
			[
				["wie viele Samen", "Sonst vergleicht Tim verschieden volle Schalen.", true],
				["wie viel Wasser", "Auch Wasser beeinflusst das Keimen.", true],
				["wie warm es ist", "Wärme wäre sonst ein zweiter Unterschied.", true],
				["wie hell es ist", "Genau das will Tim ja untersuchen."],
				["wer die Schalen anschaut", "Das ändert an den Samen nichts."],
			],
			"Nur das Licht darf anders sein!",
		),
		talk(
			"Tim hat es eilig",
			"Tim will schon nach einem Versuch fertig sein. Was antwortest du?",
			"tim",
			"romy",
			[
				["Ein Durchgang reicht doch!", [["Nein, das kann auch Zufall sein. Wir wiederholen ihn.", "", true], ["Stimmt, einer reicht immer.", "Ein einzelnes Ergebnis kann Zufall sein."], ["Wir brauchen gar keinen Versuch.", "Dann bleibt es nur eine Vermutung."]]],
				["Und wozu der Kolben ohne Hefe?", [["Damit klar ist, dass das Gas von der Hefe kommt.", "", true], ["Der sieht einfach schön aus.", "Er hat eine wichtige Aufgabe."], ["Falls ein Kolben zerbricht.", "Ein Ersatz hätte ja auch Hefe."]]],
				["Und wenn meine Vermutung falsch ist?", [["Dann ist sie widerlegt. Auch das ist ein Ergebnis!", "", true], ["Dann ändern wir die Messwerte.", "Messwerte darf man niemals ändern."], ["Dann war alles umsonst.", "Du weißt jetzt mehr als vorher."]]],
			],
			"Gut, dann noch zweimal von vorn!",
			"Tim denkt jetzt wie ein Forscher.",
		),
	],
	tip: "Wie viele Dinge dürfen verschieden sein?",
	slips: ["Hier sind Temperatur und Zucker verschieden.", "Ohne Vergleich weißt du nicht, ob es mehr ist."],
	practice: [
		type("t1", "Wie heißt eine *begründete Vermutung*, die man überprüfen kann?", ["Hypothese", "die Hypothese", "eine Hypothese"], "Eine Hypothese kann bestätigt oder widerlegt werden.", "Das Wort beginnt mit Hypo…"),
		tap("t2", "Was gehört zu einem *fairen* Experiment?", ["nur ein Faktor anders", "ein Kontrollansatz", "möglichst viele Unterschiede", "Wiederholungen"], [0, 1, 3], "Bei vielen Unterschieden weißt du nicht, woran es lag.", "Eines davon macht den Versuch unbrauchbar."),
		choice("c2", "Welcher Satz ist eine *Hypothese*?", "Schnecken kriechen auf feuchtem Boden schneller als auf trockenem.", [["Wie schnell kriecht eine Schnecke?", "Das ist eine Frage."], ["Die Schnecke kroch 6 cm in einer Minute.", "Das ist ein Messwert."]], "Eine Hypothese ist eine Vermutung, die du prüfen kannst.", "Eine Frage endet mit einem Fragezeichen, ein Messwert enthält eine Zahl. Was bleibt übrig?"),
	],
	bonus: [
		choice("c1", "Der Ballon *ohne Hefe* wird auch dick. Was bedeutet das?", "Das Gas kommt nicht nur von der Hefe.", [["Die Hypothese ist bewiesen.", "Der Kontrollansatz spricht gerade dagegen."], ["Man braucht noch mehr Hefe.", "In diesem Kolben ist gar keine Hefe."]], "Der Kontrollansatz deckt auf, dass noch etwas anderes wirkt.", "In diesem Kolben ist keine Hefe. Woher kann das Gas dann kommen?"),
		choice("heat", "Hypothese: Je wärmer das Wasser, desto mehr Gas bildet die Hefe.\n20 °C: Ballon 4 cm breit\n35 °C: Ballon 9 cm breit\n60 °C: Ballon bleibt schlaff\nWas schließt du aus den Ergebnissen?", "Die Hypothese ist widerlegt.", [["Die Hypothese ist bestätigt.", "Von 20 °C auf 35 °C passt sie. Und was ist bei 60 °C?"], ["Der Wert bei 60 °C zählt nicht.", "Ein Ergebnis lässt du nicht weg, nur weil es nicht passt."], ["Hefe bildet nur bei 20 °C Gas.", "Bei 35 °C war der Ballon sogar noch dicker."]], "„Je wärmer, desto mehr“ stimmt bei 60 °C nicht mehr: So heißes Wasser tötet die Hefe. Die neue Hypothese könnte heißen: Um 35 °C bildet Hefe besonders viel Gas.", "Passt jedes der drei Ergebnisse zu „je wärmer, desto mehr“?"),
	],
	jobs: ["Wozu braucht der Hefe-Versuch einen Kolben ohne Hefe?", "Keimt Kresse im Dunkeln besser? Plane ein faires Experiment."],
	starts: ["Meine Hypothese ist …", "Gleich bleiben …", "Zur Kontrolle …"],
	topic: "Der Versuch mit den Luftballons",
	note: "Warm gegen kalt: Nur ein Unterschied ist erlaubt!",
};

const WEIGHT = [["48,0 g", "0,0 g"], ["60,5 g", "12,5 g"]];
const techniques: StudioLesson = {
	id: "bg5-arbeitstechniken",
	picture: gear,
	explore: {
		kind: "finds",
		spots: [
			{ id: "glas", x: 90, y: 262, r: 56, label: "Glas mit gerader Wand", ask: "Gerade Wand:", answer: "das *Becherglas*. Darin mischst du Flüssigkeiten." },
			{ id: "reag", x: 238, y: 246, r: 56, label: "schmale Röhrchen im Ständer", ask: "Schmal und lang:", answer: "das *Reagenzglas*. Darin untersuchst du kleine Proben." },
			{ id: "kolben", x: 386, y: 256, r: 56, label: "Glas mit engem Hals", ask: "Enger Hals:", answer: "der *Erlenmeyerkolben*. Beim Schwenken schwappt nichts heraus." },
			{ id: "thermo", x: 536, y: 236, r: 56, label: "Stab mit roter Säule", ask: "Rote Säule:", answer: "das *Thermometer*. Warte, bis die Anzeige stillsteht." },
			{ id: "waage", x: 694, y: 278, r: 56, label: "Gerät mit Anzeige", ask: "Mit Anzeige:", answer: "die *Waage*. Vor dem Wiegen stellst du sie auf null." },
		],
	},
	finalLook: "0 glas reag kolben thermo waage",
	hook: "Fünf Geräte stehen bereit. Tipp sie an: Wofür braucht man sie?",
	found: "Jedes Gerät hat *seine Aufgabe*. Richtig benutzt, liefert es verlässliche Werte.",
	pieces: [
		{
			title: "Temperatur messen",
			text: "Das Thermometer *bleibt im Wasser*, bis die Anzeige *stillsteht*. Dann liest du *auf Augenhöhe* ab und schreibst den Wert *mit Einheit* auf: 22 °C.",
			look: "0 thermo",
		},
		{
			title: "Masse bestimmen",
			text: "Stell die *leere Schale* auf die Waage und drück auf *null*. Erst dann kommen die Samen hinein. So wiegst du nur die Samen: *12,5 g*.",
			picture: weigh,
			look: "s1 n1",
		},
		{
			title: "Sicher im Labor und draußen",
			text: "Im *Fachraum*: Anleitung lesen, Haare zusammenbinden, *Schutzbrille*, nichts essen. Im *Freiland*: auf den Wegen bleiben, Geschütztes stehen lassen, Tiere *am Fundort* freilassen.",
			picture: rules,
		},
	],
	rounds: [
		tune(
			"Wie schwer sind die Samen?",
			"Stell die Waage ein. Drück „Passt so“, wenn die Anzeige stimmt.",
			[{ id: "s", label: "In der Schale", stops: ["nichts", "Samen"] }, { id: "n", label: "Mit leerer Schale", stops: ["nicht genullt", "auf null gestellt"] }],
			[1, 0],
			([s, n]) => `Anzeige: *${WEIGHT[s][n]}*`,
			[
				["Wie schwer ist die *leere Schale*?", ([s, n]) => s === 0 && n === 0, "Nimm die Samen heraus. Die Waage ist noch nicht genullt."],
				["Stell die Waage mit der leeren Schale auf *null*.", ([s, n]) => s === 0 && n === 1, "Die Schale bleibt leer, die Anzeige soll 0,0 g zeigen."],
				["Wiege jetzt *nur die Samen*.", ([s, n]) => s === 1 && n === 1, "Die Waage bleibt genullt, die Samen kommen hinein."],
			],
			"12,5 g Samen, ganz ohne Schale!",
			{ picture: weigh },
		),
		place(
			"boxes",
			"Labor oder Wiese?",
			"Wo gilt diese Regel vor allem?",
			[["l", "im Fachraum", "tool"], ["w", "im Freiland", "plant"]],
			[
				["Schutzbrille tragen, wenn etwas erhitzt wird", "l", "Heiße Flüssigkeit kann spritzen."],
				["Haare zusammenbinden", "l", "Offene Haare sind bei Flammen gefährlich."],
				["Proben niemals kosten", "l", "Dort stehen Chemikalien."],
				["auf den Wegen bleiben", "w", "Abseits zertrittst du Pflanzen."],
				["geschützte Pflanzen stehen lassen", "w", "Sie sind selten und dürfen nicht gepflückt werden."],
				["den Käfer am Fundort freilassen", "w", "Dort ist sein Zuhause."],
			],
			"Geschützt sind du, die anderen und die Natur.",
		),
		spot(
			"Hol das richtige Gerät!",
			"Arzu ruft. Tippe auf das Gerät, das sie braucht.",
			"0",
			[["glas", 90, 262, "Becherglas", 56], ["reag", 238, 246, "Reagenzglas", 56], ["kolben", 386, 256, "Erlenmeyerkolben", 56], ["thermo", 536, 236, "Thermometer", 56], ["waage", 694, 278, "Waage", 56]],
			[
				["Ich will eine Flüssigkeit *schwenken*, ohne zu kleckern.", "kolben", "Such das Glas mit dem engen Hals."],
				["Wie *warm* ist das Wasser?", "thermo", "Such den Stab mit der roten Säule."],
				["Ich brauche genau *5 g* Hefe.", "waage", "Gramm misst man mit einem Gerät mit Anzeige."],
				["Ich prüfe eine *winzige Probe*.", "reag", "Such die schmalen Röhrchen."],
			],
			"Danke, jetzt kann es losgehen!",
		),
	],
	tip: "Was darf die Waage nicht mitzählen?",
	slips: ["Schätzen ist nicht messen.", "Dann zählt die Schale mit."],
	practice: [
		tap("t1", "Wie liest du ein *Thermometer* richtig ab?", ["auf Augenhöhe", "sofort nach dem Eintauchen", "wenn die Anzeige stillsteht", "mit Einheit notieren"], [0, 2, 3], "Gleich nach dem Eintauchen ändert sich der Wert noch.", "Einmal ist jemand zu schnell."),
		choice("c1", "Was fehlt bei dieser Notiz: „Das Wasser hat 22“?", "die Einheit °C", [["der Name des Glases", "Wichtiger ist, was die Zahl bedeutet."], ["ein Ausrufezeichen", "Das ändert an der Messung nichts."]], "22 °C ist eindeutig, 22 allein nicht.", "22 was?"),
		choice("c2", "Warum tragt ihr eine *Schutzbrille*, wenn Wasser erhitzt wird?", "Spritzer können die Augen verletzen.", [["Damit man besser sieht.", "Sie schützt, sie vergrößert nicht."], ["Weil Wasser giftig ist.", "Wasser ist nicht giftig, aber heiß."]], "Regeln schützen dich und andere.", "Denk an einen Topf mit kochendem Wasser. Was springt da manchmal heraus?"),
	],
	bonus: [
		type("bean", "Leere Schale: 30 g\nSchale mit acht Bohnensamen: 34 g\nWie viel Gramm wiegt *ein* Samen im Durchschnitt?", ["0,5", "0,5 g", "0,5 Gramm", "1/2", "1/2 g", "½", "½ g", "ein halbes Gramm"], "34 g − 30 g = 4 g. Acht Samen wiegen zusammen 4 g, also wiegt einer 0,5 g.", "Zieh zuerst die Schale ab. Teile das Ergebnis dann auf acht Samen auf."),
		choice("wait", "Arzu hält ein Thermometer in warmes Wasser und liest immer wieder ab.\nnach 10 Sekunden: 31 °C\nnach 30 Sekunden: 44 °C\nnach 60 Sekunden: 48 °C\nnach 90 Sekunden: 48 °C\nWie warm ist das Wasser?", "48 °C", [["31 °C", "Da war das Thermometer selbst noch kalt."], ["etwa 43 °C", "Das wäre der Durchschnitt. Die ersten Werte waren aber zu früh abgelesen."], ["79 °C", "Messwerte zählt man nicht zusammen."]], "Erst wenn sich die Anzeige nicht mehr ändert, hat das Thermometer die Temperatur des Wassers.", "Ab wann ändert sich die Anzeige nicht mehr?"),
	],
	jobs: ["Erkläre in drei Schritten, wie du die Temperatur von Wasser misst.", "Schreib vier Regeln für einen Ausflug auf die Wiese und begründe sie."],
	starts: ["Zuerst stelle ich …", "Ich warte, bis …", "Auf der Wiese …"],
	topic: "Meine Laborgeräte",
	note: "Erst nullen, dann wiegen. Nie ohne Einheit!",
};

const errors: StudioLesson = {
	id: "bg5-fehlerquellen",
	picture: slant,
	explore: {
		kind: "slide",
		from: "von oben",
		to: "von unten",
		label: "Auge",
		stops: [
			"Von *oben* geschaut: Du liest 20 °C ab. Das ist *zu wenig*.",
			"Auf *Augenhöhe*: Du liest 22 °C ab. Das *stimmt*.",
			"Von *unten* geschaut: Du liest 24 °C ab. Das ist *zu viel*.",
		],
		goal: 2,
	},
	finalLook: "1",
	hook: "Drei Kinder lesen *dasselbe* Thermometer ab und kommen auf drei Werte. Schieb das Auge!",
	found: "Wer *schräg* schaut, liest einen falschen Wert ab. Richtig ist nur der Blick *auf Augenhöhe*.",
	pieces: [
		{
			title: "Fehler beim Messen",
			text: "Schräg abgelesen, Waage nicht *genullt*, Probe verschmutzt: Schon stimmt der Wert nicht mehr.",
			look: "0",
		},
		{
			title: "Fehler beim Planen",
			text: "Eine Schale steht hell und bekommt viel Wasser, die andere steht dunkel und bekommt wenig. *Mehrere Faktoren* sind verschieden. Woran lag es dann? Das bleibt *unklar*.",
			picture: twoDishes,
		},
		{
			title: "So wird es verlässlich",
			text: "*Gewissenhaft planen*: nur einen Faktor ändern. *Sorgfältig messen*. Alles *sofort notieren*. Und Messungen *wiederholen*!",
			look: "1",
			chips: [[c("plant", "21 °C"), c("plant", "22 °C"), c("body", "35 °C", "passt nicht dazu!")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Was ging schief?",
			"Zu welcher Art gehört der Fehler?",
			[["m", "beim Messen", "tool"], ["p", "beim Planen", "mind"], ["d", "beim Aufschreiben", "light"]],
			[
				["Die leere Waage zeigt schon 3 g.", "m", "Dann ist jeder gemessene Wert zu groß."],
				["Mia schaut schräg auf die Skala.", "m", "So liest sie einen falschen Wert ab."],
				["Ein Topf steht in der Sonne, der andere im Schatten.", "p", "Hier ist ein zweiter Faktor verschieden."],
				["Der Versuch läuft nur ein einziges Mal.", "p", "Wiederholungen muss man vorher einplanen."],
				["Tim notiert die Werte erst am nächsten Tag.", "d", "Aus dem Gedächtnis wird es ungenau."],
				["Im Heft fehlt die Wassermenge.", "d", "Niemand kann den Versuch so wiederholen."],
			],
			"Fehler gefunden, Fehler vermieden!",
		),
		mark(
			"notes",
			"Fünf Messungen",
			"Fünfmal wurde *dasselbe* Wasser gemessen. Welcher Wert passt nicht zu den anderen?",
			[
				["24 °C", "Dieser Wert liegt nah bei den meisten."],
				["25 °C", "Dieser Wert liegt nah bei den meisten."],
				["24 °C", "Dieser Wert liegt nah bei den meisten."],
				["42 °C", "Vielleicht wurden die Ziffern vertauscht. Schau nach dem Grund!", true],
				["23 °C", "Dieser Wert liegt nah bei den meisten."],
			],
			"Nicht einfach weglassen, sondern nach dem Grund suchen!",
		),
		talk(
			"Lena und die Eiswürfel",
			"Lena vergleicht, wie schnell Eis in *Wasser* und in *Salzwasser* schmilzt. Hilf!",
			"mia",
			"malik",
			[
				["Lenas Eiswürfel sind verschieden groß. Ist das schlimm?", [["Ja, dann ist noch etwas anderes verschieden.", "", true], ["Nein, Eis ist Eis.", "Ein großer Würfel braucht länger."], ["Ja, denn Eis ist zu kalt.", "Beide Würfel sind gleich kalt."]]],
				["Was soll sie ändern?", [["Gleich große Würfel nehmen.", "", true], ["Nur noch einen Würfel nehmen.", "Dann fehlt der Vergleich."], ["Mehr Salz ins Wasser geben.", "Die Würfel wären immer noch ungleich."]]],
				["Reicht dann ein Durchgang?", [["Besser drei. Dann fällt ein Ausrutscher auf.", "", true], ["Ja, einer genügt.", "Ein einzelner Wert kann Zufall sein."], ["Gar keiner, wir raten.", "Raten ist kein Ergebnis."]]],
			],
			"Das sage ich Lena sofort!",
			"Jetzt ist der Versuch fair.",
		),
	],
	tip: "Zähle, was bei den beiden Gruppen verschieden ist.",
	slips: ["Kresse braucht sehr wohl Wasser.", "Genau messen hilft hier nicht, der Plan ist ungleich."],
	practice: [
		tap("t1", "Was macht Ergebnisse *verlässlicher*?", ["Messungen wiederholen", "sofort notieren", "unpassende Werte löschen", "nur einen Faktor ändern"], [0, 1, 3], "Unpassende Werte löscht man nicht. Man sucht den Grund.", "Einmal wird geschummelt."),
		choice("c1", "Wohin gehört dein Auge beim Ablesen?", "auf die Höhe der Säule", [["weit darüber", "Dann liest du zu wenig ab."], ["weit darunter", "Dann liest du zu viel ab."]], "Auf Augenhöhe gibt es keinen schrägen Blick.", "Denk an die drei Kinder mit dem Thermometer."),
		type("t2", "Die leere Waage zeigt 3 g. Mit Apfel zeigt sie 153 g. Wie schwer ist der Apfel? Schreib die Zahl.", ["150", "150 g", "150 Gramm"], "153 g − 3 g = 150 g.", "Die Waage war nicht auf null. Was hat sie schon ohne Apfel angezeigt?"),
	],
	bonus: [
		choice("sugar", "Lena fragt: Löst sich Zucker in warmem Wasser schneller?\nGlas 1: 20 °C, 200 mL Wasser, ein Würfel, nicht umgerührt\nGlas 2: 60 °C, 200 mL Wasser, ein Würfel, umgerührt\nWas muss sie ändern?", "beide Gläser gleich viel umrühren", [["beide Gläser gleich warm machen", "Die Wärme will sie ja prüfen. Sie muss verschieden sein."], ["in Glas 1 zwei Zuckerwürfel geben", "Dann ist noch etwas verschieden."], ["in Glas 2 mehr Wasser gießen als in Glas 1", "Die Wassermenge ist schon gleich, und das soll so bleiben."]], "Sonst weiß Lena nicht, ob die Wärme oder das Umrühren geholfen hat.", "Vergleiche die Gläser Punkt für Punkt. Nur die Wärme darf verschieden sein."),
		choice("spread", "Zwei Gruppen stoppen viermal, wie lange *dieselbe* Murmelbahn dauert.\nGruppe A: 12 s, 13 s, 12 s, 12 s\nGruppe B: 8 s, 17 s, 11 s, 14 s\nWelcher Gruppe vertraust du mehr?", "Gruppe A, ihre Werte liegen dicht beieinander", [["Gruppe B, sie hat den höchsten Wert", "Der höchste Wert ist nicht automatisch der richtige."], ["Gruppe B, bei ihr kommt kein Wert doppelt vor", "Gleiche Werte sind kein Fehler. Sie zeigen, dass du sorgfältig misst."], ["beiden gleich, beide haben viermal gemessen", "Es kommt auch darauf an, wie gut die Werte zusammenpassen."]], "Gruppe A schwankt nur um 1 s, Gruppe B um 9 s. Gruppe B sollte ihre Fehlerquelle suchen, zum Beispiel beim Drücken der Stoppuhr.", "Rechne aus: Wie weit liegen der kleinste und der größte Wert jeder Gruppe auseinander?"),
	],
	jobs: ["21 °C, 22 °C und 35 °C: Was schließt du daraus und was tust du?", "Verschieden große Eiswürfel: Beurteile Lenas Versuch und verbessere ihn."],
	starts: ["Der Wert … passt nicht, weil …", "Verschieden sind …", "Besser wäre …"],
	topic: "Drei Kinder, drei Werte",
	note: "Auge auf Höhe der Säule: 22 °C.",
};

const PROBE: Control = { id: "p", label: "Probe", stops: ["Kartoffel", "Traubenzucker", "Butter"] };
const TEST: Control = { id: "t", label: "Nachweis", stops: ["Iod-Lösung", "Fettfleck"] };
const readProof = ([p, t]: number[]): string =>
	t === 0
		? p === 0
			? "*Blauschwarz!* In der Kartoffel steckt *Stärke*."
			: `Die Lösung *bleibt braun*: keine Stärke ${p === 1 ? "im Traubenzucker" : "in der Butter"}.`
		: p === 2
			? "Ein *durchscheinender Fleck* bleibt: Butter enthält *Fett*."
			: "Nach dem Trocknen ist *kein Fleck* mehr da: kein Fett nachweisbar.";
const tests: StudioLesson = {
	id: "bg5-nachweise",
	picture: proofs,
	explore: { kind: "tune", controls: [PROBE, TEST], start: [1, 0], read: readProof, goal: ([p, t]) => p === 0 && t === 0 },
	finalLook: "p0 t0",
	hook: "Wo versteckt sich *Stärke*? Finde die Probe, die sich mit brauner Iod-Lösung *verfärbt*!",
	found: "*Iod-Kaliumiodid-Lösung* färbt sich mit *Stärke* blauschwarz. Ohne Stärke bleibt sie braun.",
	pieces: [
		{
			title: "Stärke: blauschwarz",
			text: "Tropf braune *Iod-Kaliumiodid-Lösung* auf die Probe. Kartoffel, Brot und Reis werden *blauschwarz*. Traubenzucker bleibt braun: Er ist *keine Stärke*.",
			look: "p1 t0",
		},
		{
			title: "Fett: ein Fleck bleibt",
			text: "*Fettfleckprobe*: Reib die Probe auf Papier und lass es *trocknen*. Wasser verschwindet. Bleibt ein *durchscheinender Fleck*, enthält die Probe *Fett*.",
			look: "p2 t1",
		},
		{
			title: "Kohlenstoffdioxid: trüb",
			text: "*Kalkwasser* wird durch *Kohlenstoffdioxid* milchig *trüb*. Ausatemluft schafft das schnell, Raumluft kaum. Arbeite nur nach Anleitung und mit *Schutzbrille*!",
			picture: lime,
		},
	],
	rounds: [
		tune(
			"Das Nachweis-Labor",
			"Wähle Probe und Nachweis. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[PROBE, TEST],
			[1, 1],
			readProof,
			[
				["Weise *Fett* nach!", ([p, t]) => p === 2 && t === 1, "Welche Probe ist fettig? Du brauchst das Papier."],
				["Zeige, dass *Traubenzucker keine Stärke* ist.", ([p, t]) => p === 1 && t === 0, "Stärke prüfst du mit Iod-Lösung."],
				["Weise *Stärke* nach!", ([p, t]) => p === 0 && t === 0, "Die Lösung soll blauschwarz werden."],
			],
			"Drei Nachweise, drei klare Ergebnisse!",
		),
		place(
			"boxes",
			"Welcher Nachweis passt?",
			"Womit findest du es heraus?",
			[["i", "Iod-Lösung", "tool"], ["f", "Fettfleckprobe", "animal"], ["k", "Kalkwasser", "water"]],
			[
				["Steckt Stärke im Mehl?", "i", "Mit Stärke wird sie blauschwarz."],
				["Enthalten Nudeln Stärke?", "i", "Mit Stärke wird sie blauschwarz."],
				["Ist Fett in der Walnuss?", "f", "Reib die Nuss auf Papier."],
				["Ist die Creme wirklich fettfrei?", "f", "Ein bleibender Fleck würde Fett verraten."],
				["Entsteht beim Gären Kohlenstoffdioxid?", "k", "Dieses Gas macht eine klare Flüssigkeit trüb."],
				["Was ist in der Luft, die ich ausatme?", "k", "Es geht um das Gas Kohlenstoffdioxid."],
			],
			"Zu jedem Stoff der richtige Nachweis!",
		),
		mark(
			"notes",
			"Was heißt „bleibt braun“?",
			"Auf einer Gurkenscheibe *bleibt* die Iod-Lösung braun. Was darfst du daraus schließen?",
			[
				["Hier ist keine oder kaum Stärke nachweisbar.", "Genau das sagt dieser Nachweis.", true],
				["Auch das ist ein Ergebnis.", "Ein negatives Ergebnis zählt genauso.", true],
				["Die Gurke enthält Fett.", "Über Fett sagt die Iod-Lösung nichts."],
				["Der Versuch ist misslungen.", "Er hat eine klare Antwort gegeben."],
			],
			"Jeder Nachweis zeigt nur seinen eigenen Stoff.",
		),
	],
	tip: "Welcher Stoff macht die braune Lösung blauschwarz?",
	slips: ["Fett zeigt sich als Fleck auf Papier.", "Dieses Gas zeigt sich mit Kalkwasser."],
	practice: [
		tap("t1", "Welche Proben färben Iod-Lösung *blauschwarz*?", ["Kartoffel", "Traubenzucker", "Brot", "Reis"], [0, 2, 3], "Traubenzucker ist keine Stärke und bleibt braun.", "Eine Probe schmeckt süß."),
		choice("c1", "Woran erkennst du bei der *Fettfleckprobe* Fett?", "Nach dem Trocknen bleibt ein durchscheinender Fleck.", [["Das Papier wird blauschwarz.", "Das gehört zur Stärke."], ["Das Papier wird sofort wieder trocken.", "So verhält sich ein Wasserfleck."]], "Ein Wasserfleck verschwindet, ein Fettfleck bleibt.", "Was passiert mit einem Wasserfleck?"),
		type("t2", "Ein Gas macht *Kalkwasser* trüb. Wie heißt es?", ["Kohlenstoffdioxid", "Kohlendioxid", "CO2", "CO₂"], "Kohlenstoffdioxid steckt in der Luft, die du ausatmest.", "Dasselbe Gas bildet die Hefe beim Gären."),
	],
	bonus: [
		choice("chips", "Drei Proben im Test:\nProbe 1: Iod-Lösung wird blauschwarz, kein Fettfleck\nProbe 2: Iod-Lösung bleibt braun, Fettfleck\nProbe 3: Iod-Lösung wird blauschwarz, Fettfleck\nWelche Probe stammt von *Kartoffelchips*?", "Probe 3", [["Probe 1", "Das passt zu einer gekochten Kartoffel. Chips werden aber in Öl gebacken."], ["Probe 2", "Das passt zu Butter. In Chips steckt aber auch Kartoffel."], ["keine der drei", "Chips bestehen aus Kartoffel und Öl. Welche zwei Nachweise fallen dann positiv aus?"]], "Chips enthalten Stärke aus der Kartoffel und Fett aus dem Öl. Beide Nachweise fallen positiv aus.", "Woraus werden Chips gemacht, und worin werden sie gebacken?"),
		choice("wet", "Tim reibt eine Gurkenscheibe auf Papier. Sofort sieht er einen durchscheinenden Fleck und ruft: „Die Gurke enthält Fett!“\nWas hat Tim falsch gemacht?", "Er hat das Papier nicht trocknen lassen.", [["Er hätte Iod-Lösung nehmen müssen.", "Iod-Lösung zeigt Stärke an, kein Fett."], ["Er hätte eine ganze Gurke nehmen müssen.", "Für den Nachweis genügt ein kleines Stück."], ["Nichts, die Gurke enthält viel Fett.", "Eine Gurke besteht fast nur aus Wasser."]], "Auch Wasser macht Papier durchscheinend. Erst nach dem Trocknen zeigt sich, ob Fett dabei war.", "Eine Gurke ist sehr saftig. Was passiert mit einem Wasserfleck nach einer Weile?"),
	],
	jobs: ["Wie zeigst du, dass du mehr Kohlenstoffdioxid ausatmest, als in der Raumluft ist?", "„Ohne Fett“? Plane, wie du die Kekse prüfst."],
	starts: ["Ich gebe … auf …", "Zum Vergleich …", "Bleibt ein Fleck, dann …"],
	topic: "Unsichtbares sichtbar machen",
	note: "Kartoffel und Iod-Lösung: blauschwarz!",
};

const LENS_OCULAR = [5, 10];
const LENS_OBJECT = [4, 10, 40];
const zoom = (s: number[]): number => LENS_OCULAR[s[1]] * LENS_OBJECT[s[2]];
const sharp = (s: number[]): boolean => s[3] === FOCUS[s[2]];
const microscopy: StudioLesson = {
	id: "bg5-mikroskop",
	picture: microscope,
	explore: {
		kind: "finds",
		spots: [
			{ id: "oku", x: 192, y: 40, r: 34, label: "Rohr ganz oben", ask: "Ganz oben:", answer: "das *Okular*. Hier schaust du hinein." },
			{ id: "obj", x: 192, y: 182, r: 34, label: "kurze Linsen über dem Präparat", ask: "Über dem Präparat:", answer: "das *Objektiv*. Es vergrößert zuerst." },
			{ id: "tisch", x: 118, y: 246, r: 34, label: "Platte mit dem Glasplättchen", ask: "Die Platte:", answer: "der *Objekttisch*. Hier liegt das Präparat." },
			{ id: "trieb", x: 292, y: 296, r: 34, label: "Rad an der Seite", ask: "Am Rad:", answer: "*Grobtrieb* und *Feintrieb*. Damit stellst du scharf." },
			{ id: "licht", x: 192, y: 334, r: 34, label: "Fuß mit der Lampe", ask: "Ganz unten:", answer: "die *Lampe*. Ihr Licht geht durch das Präparat." },
		],
	},
	finalLook: "0",
	hook: "Zellen sind winzig. Dieses Gerät macht sie sichtbar. Tipp seine Teile an!",
	found: "Das Licht geht durch das *Präparat*, dann durch *Objektiv* und *Okular* in dein Auge.",
	pieces: [
		{
			title: "Zweimal vergrößert",
			text: "Zuerst vergrößert das *Objektiv*, danach das *Okular*. Deshalb nimmst du beide Zahlen *mal*.",
			look: "a0 b1 c2 d8",
			chips: [[c("tool", "10", "Okular"), c("plain", "·"), c("tool", "40", "Objektiv"), c("plain", "="), c("light", "400-fach", "Gesamtvergrößerung")]],
		},
		{
			title: "Klein anfangen",
			text: "Dreh das *kleinste Objektiv* ein. Verringere den Abstand und schau dabei *von der Seite*. Dann blickst du hindurch und stellst mit dem *Grobtrieb* scharf.",
			look: "a0 b1 c0 d6",
		},
		{
			title: "Dann erst stärker",
			text: "*Scharf stellen*, die Stelle *in die Mitte* schieben, *stärkeres Objektiv* einschwenken. Jetzt nur noch am *Feintrieb* drehen! Ist es zu dunkel, öffne die *Blende*.",
			look: "a0 b1 c2 d10",
		},
	],
	rounds: [
		tune(
			"Selbst mikroskopieren",
			"Stell das Mikroskop ein. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[
				{ id: "a", label: "Präparat", stops: ["Zwiebelhaut", "Mundschleimhaut"] },
				{ id: "b", label: "Okular", stops: ["5-fach", "10-fach"] },
				{ id: "c", label: "Objektiv", stops: ["4-fach", "10-fach", "40-fach"] },
				{ id: "d", label: "Triebrad", stops: Array.from({ length: 11 }, (_, i) => `Stellung ${i}`), slider: true },
			],
			[0, 0, 0, 2],
			(s) => `${LENS_OCULAR[s[1]]} · ${LENS_OBJECT[s[2]]} = ${zoom(s)}-fach. ${s[2] === 2 && s[3] > 8 ? "Das Objektiv stößt ans Glas!" : sharp(s) ? "Das Bild ist scharf." : "Das Bild ist unscharf."}`,
			[
				["Zeig die *Zwiebelhaut* scharf bei *40-fach*.", (s) => s[0] === 0 && zoom(s) === 40 && sharp(s), "Du brauchst 10 · 4. Dreh dann am Triebrad, bis das Bild klar ist."],
				["Jetzt stärker: *400-fach* und scharf!", (s) => s[0] === 0 && zoom(s) === 400 && sharp(s), "Du brauchst 10 · 40. Dreh vorsichtig nach."],
				["Zeig die *Mundschleimhaut* scharf.", (s) => s[0] === 1 && sharp(s), "Wechsle das Präparat und stell das Bild scharf."],
			],
			"Du hast echte Zellen im Blick!",
		),
		place(
			"steps",
			"Erst klein, dann groß",
			"Ordne die Schritte.",
			[["s1", "zuerst", "tool"], ["s2", "dann", "tool"], ["s3", "danach", "tool"], ["s4", "zum Schluss", "tool"]],
			[
				["Präparat auf den Objekttisch legen", "s1", "Ohne Präparat gibt es nichts zu sehen."],
				["kleinstes Objektiv wählen und scharf stellen", "s2", "Mit kleiner Vergrößerung findest du die Stelle leichter."],
				["die spannende Stelle in die Mitte schieben", "s3", "Bei starker Vergrößerung siehst du nur einen kleinen Ausschnitt."],
				["stärkeres Objektiv, dann nur am Feintrieb drehen", "s4", "Das stärkste Objektiv kommt zuletzt."],
			],
			"So bleibt das Präparat heil.",
		),
		mark(
			"notes",
			"Hier krachte es fast",
			"Welche *zwei* Dinge hat Tim falsch gemacht?",
			[
				["Ich habe sofort das 40-fach-Objektiv genommen.", "Man beginnt mit dem kleinsten Objektiv.", true],
				["Das Präparat war festgeklemmt.", "Das ist richtig, so verrutscht nichts."],
				["Bei 400-fach habe ich am Grobtrieb gedreht.", "Dort hilft nur noch der Feintrieb.", true],
				["Die Lampe war an.", "Ohne Licht siehst du nichts."],
			],
			"Klein beginnen, fein nachstellen!",
		),
	],
	tip: "Rechnest du plus oder mal?",
	slips: ["Du hast plus gerechnet.", "Du hast geteilt."],
	practice: [
		type("t1", "Okular 5-fach, Objektiv 10-fach. Wie stark ist die *Gesamtvergrößerung*? Schreib die Zahl.", ["50", "50-fach", "50fach"], "5 · 10 = 50.", "Nimm die beiden Zahlen mal."),
		choice("c1", "Womit beginnst du *immer*?", "mit dem kleinsten Objektiv", [["mit dem stärksten Objektiv", "Es steht sehr dicht über dem Glas."], ["mit dem Feintrieb", "Er kommt erst zum Schluss."]], "So findest du die Stelle leichter, und nichts geht kaputt.", "Erst die Übersicht, dann die Einzelheiten."),
		tap("t2", "Welche zwei Teile *vergrößern*?", ["Lampe", "Okular", "Objekttisch", "Objektiv", "Blende"], [1, 3], "Gesamtvergrößerung = Okular · Objektiv.", "In das eine schaust du hinein, das andere sitzt dicht über dem Präparat."),
	],
	bonus: [
		type("size", "Fünf Zellen liegen in einer Reihe. Zusammen sind sie 1 mm lang.\nDu siehst sie bei 100-facher Vergrößerung an.\nWie viele Millimeter lang erscheint dir *eine* Zelle?", ["20", "20 mm", "20 Millimeter", "2 cm", "zwanzig"], "Die ganze Reihe erscheint 100 mm lang. Sie besteht aus fünf Zellen, also erscheint jede 20 mm lang.", "Wie lang erscheint die ganze Reihe? Teile sie dann auf die Zellen auf."),
		choice("gone", "Mia sieht bei 40-fach am Rand des Bildes eine schöne Zelle, ganz scharf. Dann dreht sie das stärkere Objektiv ein. Die Zelle ist weg!\nWoran liegt das?", "Sie hat die Zelle nicht in die Mitte geschoben.", [["Das starke Objektiv hat die Zelle zerdrückt.", "Das passiert nur, wenn man das Objektiv zu weit nach unten dreht."], ["Das starke Objektiv zeigt die Zelle viel kleiner als vorher.", "Es vergrößert sie noch mehr."], ["Die Lampe hat die Zelle verbrannt.", "So heiß wird das Licht nicht."]], "Je stärker du vergrößerst, desto kleiner ist der Ausschnitt, den du siehst. Was am Rand lag, liegt dann außerhalb.", "Bei stärkerer Vergrößerung siehst du nur noch einen kleinen Ausschnitt. Welcher Teil des Bildes bleibt?"),
	],
	jobs: ["Warum beginnst du immer mit dem kleinsten Objektiv?", "Bei 400-fach ist alles dunkel und verschwommen. Nenne zwei Ursachen und Hilfen."],
	starts: ["Mit dem kleinsten Objektiv …", "Das Bild ist dunkel, weil …", "Ich drehe am …"],
	topic: "Mein Mikroskop",
	note: "10 · 40 = 400-fach. Erst klein, dann groß!",
};

const specimen: StudioLesson = {
	id: "bg5-praeparat-zeichnen",
	picture: slide,
	explore: {
		kind: "beats",
		calls: ["Wasser auftropfen", "Zwiebelhaut hineinlegen", "Deckgläschen ansetzen", "langsam absenken", "anfärben"],
		captions: [
			"Ein sauberes Glasplättchen, der *Objektträger*. Im Mikroskop ist noch nichts zu sehen.",
			"Ein *Wassertropfen* in die Mitte.",
			"Mit der *Pinzette* kommt ein hauchdünnes Stück *Zwiebelhaut* hinein.",
			"Das *Deckgläschen* setzt du *schräg* am Tropfen an.",
			"Langsam senken: Die *Luft* entweicht. Jetzt siehst du Zellen, aber noch blass.",
			"*Farbstoff* links, *Filterpapier* rechts: Es saugt die Farbe unter dem Glas durch. Die *Zellkerne* leuchten!",
		],
	},
	finalLook: "5",
	hook: "Aus einer Zwiebel wird ein *Präparat*. Mach es selbst, Schritt für Schritt!",
	found: "Wasser, dünne Haut, Deckgläschen *schräg* absenken, bei Bedarf *anfärben*: ein *Frischpräparat*.",
	pieces: [
		{
			title: "Warum schräg?",
			text: "Senkst du das Glas *schräg und langsam*, schiebt es die *Luft* hinaus. Sonst bleiben *Luftblasen*. Im Mikroskop sehen sie aus wie dicke schwarze Ringe.",
			look: "3",
		},
		{
			title: "Biologisch zeichnen",
			text: "Du zeichnest mit *Bleistift* in *klaren Linien*, ohne Farbe und Schatten. Und nur, was du *wirklich siehst*, groß genug.",
			picture: sketch,
			look: "gut",
		},
		{
			title: "Richtig beschriften",
			text: "Die Wörter stehen *rechts*. *Gerade Linien* führen hin und *kreuzen sich nicht*. Dazu gehören *Überschrift* und *Vergrößerung*.",
			picture: sketch,
			look: "gut",
			chips: [[c("tool", "Zwiebelhaut", "Objekt"), c("light", "100-fach", "Vergrößerung")]],
		},
	],
	rounds: [
		spot(
			"Tims Zeichnung",
			"Hier stimmt vieles nicht. Zeig Tim die Stellen!",
			"schlecht",
			[["farbe", 230, 156, "Zellkern in der Mitte oben", 34], ["schatten", 134, 156, "Zelle links oben", 38], ["kreuz", 418, 182, "Linien zu den Wörtern", 40], ["titel", 270, 60, "Platz ganz oben", 34, 200]],
			[
				["Hier hat Tim *bunt ausgemalt*.", "farbe", "Such einen lila Kreis in der Mitte."],
				["Hier hat er *schraffiert*.", "schatten", "Such die Zelle mit den vielen Strichen."],
				["Hier *kreuzen* sich Linien.", "kreuz", "Such rechts neben den Zellen."],
				["Hier *fehlt* etwas Wichtiges.", "titel", "Wo steht sonst die Überschrift?"],
			],
			"Mit Überschrift, ohne Farbe: So wird sie gut!",
			sketch,
		),
		place(
			"boxes",
			"So oder so nicht?",
			"Passt das zu einer *biologischen* Zeichnung?",
			[["j", "passt", "plant"], ["n", "passt nicht", "body"]],
			[
				["Linien mit gespitztem Bleistift", "j", "Bleistiftlinien sind klar und genau."],
				["wenige Zellen, dafür groß", "j", "So erkennt man Einzelheiten."],
				["Vergrößerung steht dabei", "j", "Sie gehört immer dazu."],
				["ein hübscher Rahmen aus Blumen", "n", "Eine Zeichnung ist hier kein Kunstwerk."],
				["etwas aus dem Buch ergänzt", "n", "Du zeichnest nur, was du selbst siehst."],
				["so klein wie eine Briefmarke", "n", "Dann erkennt man nichts."],
			],
			"Genau statt hübsch!",
		),
		mark(
			"notes",
			"Schwarze Ringe",
			"Mia sieht im Mikroskop nur dicke *schwarze Ringe*. Was hilft?",
			[
				["ein neues Präparat machen", "Die Luft muss weg, das geht am besten von vorn.", true],
				["das Deckgläschen schräg ansetzen", "So kann die Luft zur Seite entweichen.", true],
				["das Glas von oben fallen lassen", "Dann wird noch mehr Luft eingeschlossen."],
				["die Ringe als Zellen abzeichnen", "Das sind Luftblasen, keine Zellen."],
			],
			"Ohne Luftblasen ist die Sicht frei!",
		),
	],
	tip: "Was soll unter dem Glas nicht zurückbleiben?",
	slips: ["Gefärbt wird erst später, wenn nötig.", "Das Objektiv berührt das Glas gar nicht."],
	practice: [
		tap("t1", "Was gehört *unbedingt* zu einer biologischen Zeichnung?", ["Überschrift", "Buntstifte", "Vergrößerung", "gerade Beschriftungslinien"], [0, 2, 3], "Farbe lässt man weg.", "Eines davon bleibt im Mäppchen."),
		choice("c1", "Was kommt *zuerst* auf den Objektträger?", "ein Tropfen Wasser", [["das Deckgläschen", "Es kommt obendrauf."], ["das Filterpapier", "Es hilft erst beim Anfärben."]], "In den Tropfen legst du dann die Zwiebelhaut.", "Worin liegt die Zwiebelhaut?"),
		choice("c2", "Wozu *färbt* man ein Präparat an?", "damit Teile wie der Zellkern besser zu sehen sind", [["damit es schöner aussieht", "Es geht um das Erkennen."], ["damit es länger frisch bleibt", "Farbstoff macht nicht haltbar."]], "Viele Farbstoffe machen den Zellkern deutlich.", "Eine Zwiebelzelle ist fast durchsichtig. Was ist dann schwer zu erkennen?"),
	],
	bonus: [
		order("stain", "Du willst Zwiebelhaut präparieren und danach anfärben.\nTipp die Schritte in der richtigen Reihenfolge an.", ["einen Tropfen Wasser auf den Objektträger geben", "die Zwiebelhaut hineinlegen", "das Deckgläschen schräg ansetzen und absenken", "Farbstoff an den Rand des Deckgläschens tropfen", "ihn mit Filterpapier darunter durchsaugen"], "Gefärbt wird erst, wenn das Deckgläschen liegt. So bleibt das Präparat an seinem Platz.", "Der Farbstoff kommt erst zum Schluss dazu, neben das Deckgläschen."),
		choice("thick", "Tim legt ein dickes Stück Zwiebel unter das Mikroskop. Die Lampe leuchtet, trotzdem bleibt das Bild schwarz.\nWarum?", "Durch das dicke Stück kommt kein Licht.", [["In einem dicken Stück gibt es keine Zellen.", "Jede Pflanze besteht aus Zellen."], ["Er hat das Stück nicht angefärbt.", "Farbe macht Zellteile deutlicher. Hier siehst du aber gar nichts."], ["Er hat zu schwach vergrößert.", "Stärker vergrößert wäre es genauso schwarz."]], "Im Lichtmikroskop leuchtet die Lampe von unten durch das Präparat. Deshalb nimmt man nur die hauchdünne Haut.", "Wo sitzt die Lampe? Und wie kommt das Licht bis zu deinem Auge?"),
	],
	jobs: ["Beschreibe in vier Schritten dein Präparat von der Zwiebelhaut.", "Farbig, ohne Überschrift, „ungefähr“: Gib drei Tipps zu dieser Zeichnung."],
	starts: ["Zuerst tropfe ich …", "Das Deckgläschen …", "Zeichne lieber …"],
	topic: "Zwiebelhaut unter Glas",
	note: "Deckgläschen schräg absenken, dann bleibt die Luft draußen.",
};

const models: StudioLesson = {
	id: "bg5-modelle",
	picture: bell,
	explore: {
		kind: "slide",
		from: "losgelassen",
		to: "gezogen",
		label: "Gummihaut",
		stops: [
			"Die Gummihaut ist flach, die *Ballons* sind klein. Rechts: *ausgeatmet*.",
			"Du ziehst. In der Glocke wird *mehr Platz*.",
			"*Luft strömt ein*, die Ballons werden groß. Rechts: *eingeatmet*.",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "In deinen Brustkorb kannst du nicht hineinsehen. In dieses *Modell* schon. Zieh an der Gummihaut!",
	found: "Wird der Raum größer, *strömt Luft hinein*. Genau so atmest du ein.",
	pieces: [
		{
			title: "Was steht wofür?",
			text: "Ein *Modell* ist eine vereinfachte Darstellung. Vergleiche es Teil für Teil mit dem *Original*!",
			look: "2 teile",
			chips: [
				[c("body", "Ballons", "Lungenflügel"), c("water", "Glasglocke", "Brustkorb"), c("animal", "Gummihaut", "Zwerchfell")],
			],
		},
		{
			title: "Zwei Arten von Modellen",
			text: "Ein *Strukturmodell* zeigt den *Bau*, zum Beispiel ein *Torso* mit Organen. Ein *Funktionsmodell* zeigt, *wie etwas arbeitet*, zum Beispiel das Lungenmodell oder ein Arm aus Pappe.",
			picture: twoModels,
		},
		{
			title: "Jedes Modell hat Grenzen",
			text: "Im Lungenmodell gibt es *keine Lungenbläschen*, *kein Blut*, und das Glas ist *starr*. Frag immer: Was stimmt? Was ist anders?",
			look: "1",
		},
	],
	rounds: [
		place(
			"rows",
			"Modell und Körper",
			"Welcher Teil des Körpers ist gemeint?",
			[["z", "Gummihaut", "animal"], ["l", "Luftballons", "body"], ["b", "Glasglocke", "water"], ["r", "Glasrohr", "tool"]],
			[
				["Zwerchfell", "z", "Es liegt unten und bewegt sich beim Atmen."],
				["Lungenflügel", "l", "Sie füllen sich mit Luft."],
				["Brustkorb", "b", "Er umgibt die Lunge."],
				["Luftröhre", "r", "Durch sie strömt die Luft."],
			],
			"Alle Teile sind übersetzt!",
		),
		place(
			"boxes",
			"Bau oder Arbeitsweise?",
			"Was zeigt das Modell vor allem?",
			[["s", "Strukturmodell", "tool"], ["f", "Funktionsmodell", "light"]],
			[
				["ein Skelett aus Kunststoff im Biologiesaal", "s", "Es zeigt, welche Knochen es gibt und wo sie liegen."],
				["eine große Blüte zum Auseinandernehmen", "s", "Du siehst, wie die Blüte gebaut ist."],
				["ein aufgeklappter Zahn aus Gips", "s", "Du siehst die Schichten des Zahns."],
				["ein Papparm mit Gummibändern zum Bewegen", "f", "Hier siehst du, wie der Arm sich bewegt."],
				["eine Glasglocke, in der sich Ballons füllen", "f", "Hier siehst du, wie das Einatmen geht."],
			],
			"Bau oder Funktion, du kennst den Unterschied!",
		),
		mark(
			"notes",
			"Wo endet das Modell?",
			"Welche drei Sätze nennen *Grenzen* des Lungenmodells?",
			[
				["Im Modell fließt kein Blut.", "In der echten Lunge schon.", true],
				["Die Glocke bewegt sich nicht mit.", "Deine Rippen heben und senken sich.", true],
				["Die Ballons sind innen hohl und glatt.", "Die echte Lunge hat unzählige Lungenbläschen.", true],
				["Wird der Raum größer, strömt Luft ein.", "Das stimmt mit der echten Lunge überein."],
				["Es gibt zwei Lungenflügel.", "Auch das ist im Körper so."],
			],
			"Ein Modell ist nie das Original.",
		),
	],
	tip: "Was liegt im Körper unter der Lunge?",
	slips: ["Dafür stehen die Ballons.", "Dafür steht das Rohr."],
	practice: [
		tap("t1", "Was gilt für *alle* Modelle?", ["Sie vereinfachen.", "Sie haben Grenzen.", "Sie sind immer kleiner als das Original.", "Sie heben Wichtiges hervor."], [0, 1, 3], "Ein Zellmodell ist viel größer als die echte Zelle.", "Denk an ein Modell einer winzigen Zelle."),
		choice("c1", "Ein Torso zeigt die Lage der Organe. Was für ein Modell ist er?", "ein Strukturmodell", [["ein Funktionsmodell", "Am Torso bewegt sich nichts."], ["gar kein Modell", "Er stellt den Körper vereinfacht dar."]], "Er zeigt den Bau.", "Zeigt er den Bau oder die Arbeitsweise?"),
		tap("t3", "Warum arbeiten Biologen mit Modellen? Weil Originale oft …", ["zu klein sind", "im Körper verborgen sind", "zu schnell ablaufen", "langweilig sind"], [0, 1, 2], "Langweilig sind Originale nie, nur schwer zu beobachten.", "Drei Gründe machen das Beobachten schwer. Einer hat damit nichts zu tun."),
	],
	bonus: [
		choice("c2", "Ein Gartenschlauch steht für den *Darm*. Was zeigt er gut?", "Der Darm ist ein langer, biegsamer Schlauch.", [["Der Darm nimmt Nährstoffe auf.", "Das kann ein Gartenschlauch nicht."], ["Der Darm hat innen viele Falten.", "Der Schlauch ist innen glatt."]], "Falten, Zotten und Blutgefäße fehlen im Modell.", "Vergleiche Punkt für Punkt: Form, Innenseite, Aufgabe. Was stimmt überein?"),
		type("eye", "Ein Modell vom Auge ist 12 cm breit. Es ist fünfmal so groß wie das Original.\nWie viele Millimeter breit ist ein echtes Auge?", ["24", "24 mm", "24 Millimeter", "2,4 cm"], "12 cm sind 120 mm. 120 mm : 5 = 24 mm. Das Modell vergrößert, damit du den Bau gut erkennst.", "Rechne zuerst die Zentimeter in Millimeter um. Das Original ist kleiner als das Modell."),
	],
	jobs: ["Strukturmodell oder Funktionsmodell? Erkläre den Unterschied mit zwei Beispielen.", "Ein Gartenschlauch als Darm: Was zeigt er, wo sind seine Grenzen?"],
	starts: ["Ein Strukturmodell zeigt …", "Übereinstimmung: …", "Eine Grenze ist …"],
	topic: "Die Lunge im Glas",
	note: "Gummihaut runter, Luft hinein: So atmest du ein!",
};

const DATA: Control = { id: "d", label: "Messwerte", stops: ["Puls", "Temperatur"] };
const FORM: Control = { id: "f", label: "Diagramm", stops: ["Säulen", "Linie"] };
const heights = BEATS.map((n) => `${n}`);
const protocol: StudioLesson = {
	id: "bg5-protokoll-diagramme",
	picture: charts,
	explore: {
		kind: "tune",
		controls: [DATA, FORM],
		start: [1, 0],
		read: ([d, f]) =>
			d === 0
				? f === 0
					? "*Säulen* vergleichen einzelne Werte: Ruhe, Gehen, Rennen. Das passt!"
					: "Zwischen „Ruhe“ und „Gehen“ gibt es nichts. Eine Linie *täuscht*."
				: f === 0
					? "Man sieht Werte, aber *nicht gut*, wie sich die Wärme verändert."
					: "Die *Linie* zeigt, wie die Temperatur im Lauf des Tages steigt und fällt. Das passt!",
		goal: ([d, f]) => d === 1 && f === 1,
	},
	finalLook: "d1 f1",
	hook: "Wie warm war es auf der Wiese *im Lauf des Tages*? Finde das passende Diagramm!",
	found: "Eine *Linie* zeigt, wie sich etwas mit der Zeit *verändert*. *Säulen* vergleichen einzelne Werte.",
	pieces: [
		{
			title: "Vier Teile im Protokoll",
			text: "So können andere deinen Versuch *verstehen und wiederholen*: *Titel*, *Aufbau und Durchführung*, *Beobachtung*, *Auswertung und Interpretation*.",
			picture: report,
		},
		{
			title: "Erst sehen, dann deuten",
			text: "*Beobachtung*: nur was du siehst, hörst oder misst. *Auswertung*: was es bedeutet. Die Beobachtung bleibt gültig, auch wenn die Deutung falsch war.",
			picture: report,
			chips: [[c("plant", "Es wird trüb.", "Beobachtung")], [c("body", "Es enthält Kohlenstoffdioxid.", "Auswertung")]],
		},
		{
			title: "Tabelle, dann Diagramm",
			text: "Messwerte kommen in eine *Tabelle* mit *Einheiten*. Daraus wird ein *Säulendiagramm* zum Vergleichen oder ein *Liniendiagramm* für Veränderungen.",
			look: "d0 f0",
			chips: [[c("water", "80", "Ruhe"), c("light", "100", "Gehen"), c("body", "165", "Rennen")], [c("plain", "Schläge pro Minute")]],
		},
	],
	rounds: [
		tune(
			"Mias Puls als Säulen",
			"Stell die Säulen passend ein. Die Zahlen sind *Schläge pro Minute*.",
			[{ id: "a", label: "Ruhe", stops: heights, slider: true }, { id: "b", label: "Gehen", stops: heights, slider: true }, { id: "c", label: "Rennen", stops: heights, slider: true }],
			[0, 0, 0],
			([a, b, d]) => `Ruhe *${BEATS[a]}*, Gehen *${BEATS[b]}*, Rennen *${BEATS[d]}*`,
			[
				["In *Ruhe* schlägt Mias Herz 80-mal.", ([a]) => a === 1, "Schieb den Regler für Ruhe auf 80."],
				["Beim *Gehen* sind es 20 Schläge mehr.", ([a, b]) => a === 1 && b === 2, "80 + 20 = 100."],
				["Nach dem *Rennen* sind es 165.", ([a, b, d]) => a === 1 && b === 2 && d === 5, "Schieb den Regler für Rennen ganz nach oben."],
			],
			"Ein Blick genügt: Rennen treibt den Puls hoch!",
			{ picture: columns },
		),
		place(
			"boxes",
			"Wohin im Protokoll?",
			"Ordne die Sätze zum Versuch mit dem *Eiswürfel*.",
			[["d", "Durchführung", "tool"], ["b", "Beobachtung", "plant"], ["a", "Auswertung", "body"]],
			[
				["Wir legen den Eiswürfel in 100 mL Wasser.", "d", "Hier wird beschrieben, was ihr tut."],
				["Material: Becherglas, Eis, Thermometer", "d", "Das Material gehört zum Aufbau."],
				["Nach 6 Minuten ist kein Eis mehr zu sehen.", "b", "Das hat jemand gesehen."],
				["Das Thermometer zeigt 14 °C.", "b", "Ein Messwert ist eine Beobachtung."],
				["Das Eis hat dem Wasser Wärme entzogen.", "a", "Das sieht man nicht, das ist eine Deutung."],
				["Unsere Vermutung ist bestätigt.", "a", "Dafür muss man die Daten auswerten."],
			],
			"Sauber getrennt!",
		),
		mark(
			"notes",
			"Nur Beobachtungen, bitte",
			"Welche drei Notizen sind reine *Beobachtungen*?",
			[
				["Die Blüte ist gelb.", "Das kann man sehen.", true],
				["Auf der Blüte sitzen zwei Bienen.", "Das kann man sehen und zählen.", true],
				["Der Stängel ist 12 cm lang.", "Das kann man messen.", true],
				["Die Bienen mögen Gelb am liebsten.", "Das ist eine Deutung. Zwei Bienen beweisen es nicht."],
				["Morgen blüht sie bestimmt nicht mehr.", "Das ist eine Vermutung."],
			],
			"Sehen, zählen, messen: Das sind Beobachtungen.",
		),
	],
	tip: "Welcher Satz beschreibt nur, was man sieht?",
	slips: ["Das deutet die Beobachtung schon.", "Das ist eine Vermutung vor dem Versuch."],
	practice: [
		choice("c1", "Du willst zeigen, wie eine Bohne *Tag für Tag* wächst. Welches Diagramm passt?", "Liniendiagramm", [["Säulendiagramm", "Für Veränderungen mit der Zeit ist die Linie besser."], ["gar keines", "Ein Diagramm zeigt das Wachstum sehr gut."]], "Die Linie zeigt die Veränderung mit der Zeit.", "Verändert sich hier etwas mit der Zeit?"),
		tap("t1", "Welche Teile hat ein *Protokoll*?", ["Titel", "Beobachtung", "Auswertung", "Werbung", "Aufbau und Durchführung"], [0, 1, 2, 4], "Werbung hat in einem Protokoll nichts verloren.", "Einer gehört in eine Zeitschrift."),
		choice("c2", "Was gehört *über* jede Spalte einer Tabelle?", "was gemessen wurde, und die Einheit", [["das Datum von morgen", "Das hilft niemandem beim Lesen."], ["die Vermutung", "Sie steht vor dem Versuch, nicht in der Tabelle."]], "Ohne Einheit weiß niemand, was 80 bedeutet.", "Stell dir vor, in einer Tabelle steht nur „80“. Was musst du noch wissen?"),
	],
	bonus: [
		tap("t2", "Wofür passt ein *Säulendiagramm*?", ["Lieblingsobst in drei Klassen", "Temperatur von 8 bis 18 Uhr", "Puls von vier Kindern", "Größe eines Kindes über zehn Jahre"], [0, 2], "Bei Temperatur und Größe verändert sich ein Wert mit der Zeit: Linie!", "Frag dich jedes Mal: Vergleiche ich einzelne Dinge, oder verfolge ich etwas über längere Zeit?"),
		choice("line", "Ein Liniendiagramm zeigt die Temperatur auf der Wiese.\nVon 8 bis 14 Uhr steigt die Linie. Von 14 bis 16 Uhr verläuft sie waagerecht. Danach fällt sie.\nWas liest du ab?", "Zwischen 14 und 16 Uhr war es am wärmsten.", [["Zwischen 14 und 16 Uhr wurde nicht gemessen.", "Dann hätte die Linie dort eine Lücke."], ["Zwischen 14 und 16 Uhr wurde es immer wärmer.", "Dann würde die Linie weiter steigen."], ["Um 8 Uhr war es am wärmsten.", "Ab 8 Uhr steigt die Linie. Dort beginnt sie weit unten."]], "Die Linie liegt dort am höchsten, und sie bleibt auf gleicher Höhe: Die Temperatur änderte sich nicht.", "Zeichne die Linie mit dem Finger in die Luft. Wo ist sie ganz oben?"),
	],
	jobs: ["Puls 80, 100, 165: Lege eine Tabelle an. Welches Diagramm passt?", "Temperatur von 8 bis 18 Uhr: Welche Darstellung wählst du und warum?"],
	starts: ["In der Tabelle stehen …", "Es passt ein …, weil …", "Beobachtet habe ich …"],
	topic: "Ein Tag auf der Wiese",
	note: "Um 14 Uhr war es am wärmsten. Die Linie zeigt es!",
};

const sources: StudioLesson = {
	id: "bg5-quellen-fachsprache",
	picture: desk,
	explore: {
		kind: "finds",
		spots: [
			{ id: "buch", x: 124, y: 176, r: 66, label: "Buch mit Blatt", ask: "Das Schulbuch:", answer: "für den Unterricht *geprüft*. Verlässlich!" },
			{ id: "heft", x: 316, y: 214, r: 66, label: "Heft mit Blüte", ask: "Die Zeitschrift:", answer: "leicht erklärt, aber oft *verkürzt*." },
			{ id: "werbung", x: 500, y: 176, r: 66, label: "gelbes Blatt mit Flasche", ask: "Die Werbung:", answer: "will *verkaufen*. Keine verlässliche Quelle." },
			{ id: "zettel", x: 688, y: 214, r: 66, label: "Zettel mit Schrift", ask: "Der Zettel:", answer: "Wer hat das geschrieben, und *wann*? Das weiß man nicht." },
		],
	},
	finalLook: "0 buch heft werbung zettel",
	hook: "Vier Quellen liegen auf dem Tisch. Welcher kannst du *trauen*? Tipp sie an!",
	found: "Nicht jede Quelle ist *verlässlich*. Prüfe sie, bevor du etwas übernimmst.",
	pieces: [
		{
			title: "Vier Fragen an die Quelle",
			text: "*Wer* hat es geschrieben? *Wann*? *Für wen*? Nennt der Text *Belege*? Erst dann übernimmst du etwas daraus.",
			look: "0 beleg",
		},
		{
			title: "Gezielt suchen",
			text: "Lies zuerst die *Frage* genau. Such dann die passende *Stelle*, Tabelle oder Abbildung. Antworte *in eigenen Worten* und schreib dazu, *woher* du es weißt.",
			look: "0 buch",
		},
		{
			title: "Fachsprache ist eindeutig",
			text: "Im Alltag sagst du „Blütenstaub“, in der Biologie *Pollen*. *Muskeln ziehen*, sie drücken nicht. Und eine Behauptung braucht eine *Begründung* mit „weil“.",
			look: "0 fach",
		},
	],
	rounds: [
		mark(
			"text",
			"Finde die Antwort im Text",
			"Die Frage lautet: *Wovon ernährt sich der Regenwurm?* Tippe auf die zwei Stellen, die sie beantworten.",
			[
				["Der Regenwurm lebt im Boden.", "Das sagt, wo er lebt."],
				["Er frisst abgestorbene Pflanzenteile.", "Hier steht seine Nahrung.", true],
				["Bei Regen kommt er oft nach oben.", "Das sagt, was er bei Regen tut."],
				["Nachts zieht er Blätter in seine Röhren und frisst sie später.", "Auch hier steht, was er frisst.", true],
				["Er hat keine Beine.", "Danach war nicht gefragt."],
			],
			"Gezielt gelesen, Antwort gefunden!",
		),
		place(
			"rows",
			"Sag es fachlich",
			"Welcher Satz sagt dasselbe in *Fachsprache*?",
			[["a", "Die Biene holt Blütenstaub.", "animal"], ["b", "Der Muskel schiebt den Arm hoch.", "body"], ["c", "Im Gerät ist alles größer.", "tool"], ["d", "Man schnauft mehr.", "water"]],
			[
				["Die Biene sammelt Pollen.", "a", "Es geht um das Tier an der Blüte."],
				["Der Bizeps verkürzt sich und zieht den Unterarm hoch.", "b", "Es geht um einen Muskel."],
				["Das Mikroskop vergrößert 100-fach.", "c", "Es geht um ein Gerät."],
				["Die Atmung wird schneller und tiefer.", "d", "Es geht um das Atmen."],
			],
			"Klingt gleich viel genauer!",
		),
		talk(
			"Der Wundersaft",
			"Tim hat eine Werbung gefunden und will sie für sein Referat nehmen.",
			"tim",
			"romy",
			[
				["Hier steht: „Macht dich doppelt so stark!“ Super, oder?", [["Vorsicht, die wollen etwas verkaufen.", "", true], ["Ja, das stimmt bestimmt.", "Werbung will vor allem verkaufen."], ["Ja, die Schrift ist schön groß.", "Große Schrift ist kein Beleg."]]],
				["Woran merke ich, ob es stimmt?", [["Schau, ob Belege genannt werden.", "", true], ["Am Preis.", "Der Preis sagt nichts über die Wahrheit."], ["An der Farbe der Flasche.", "Auch das ist kein Beleg."]]],
				["Wo soll ich dann nachsehen?", [["In einem Schulbuch oder einem guten Lexikon.", "", true], ["In der nächsten Werbung.", "Auch die will verkaufen."], ["Nirgends, wir erfinden etwas.", "Erfundenes gehört nicht ins Referat."]]],
			],
			"Gut, dann ab in die Bücherei!",
			"Tim prüft jetzt seine Quellen.",
		),
	],
	tip: "Welcher Satz benennt den Muskel genau?",
	slips: ["Muskeln drücken nicht.", "Das ist sehr ungenau."],
	practice: [
		tap("t1", "Welche Fragen stellst du an eine *Quelle*?", ["Wer hat sie geschrieben?", "Wann?", "Ist sie bunt?", "Nennt sie Belege?"], [0, 1, 3], "Bunt oder nicht: Das sagt nichts über den Inhalt.", "Eine Frage hilft dir nicht weiter."),
		type("t2", "Wie heißt „Blütenstaub“ in der *Fachsprache*?", ["Pollen", "der Pollen", "die Pollen"], "Die Staubblätter bilden den Pollen.", "Allergiker kennen das Wort gut."),
		tap("t3", "Welche Sätze stehen in *Fachsprache*?", ["Die Wurzel nimmt Wasser auf.", "Die Pflanze trinkt.", "Das Okular vergrößert 10-fach.", "Da drin ist alles riesig."], [0, 2], "„Trinkt“ und „riesig“ sind Alltagssprache.", "Welche Sätze könnten so in einem Biologiebuch stehen?"),
	],
	bonus: [
		choice("which", "Deine Frage: Wie viele Wildbienenarten leben *heute* in Bayern?\nQuelle 1: Lexikon von 1978, nennt Belege\nQuelle 2: Seite eines Museums, von diesem Jahr, nennt Belege\nQuelle 3: Werbung für Honig, von diesem Jahr\nWelche Quelle passt?", "Quelle 2, sie ist aktuell und belegt", [["Quelle 1, denn ein Lexikon veraltet nie", "Seit 1978 kann sich viel verändert haben."], ["Quelle 3, denn Honigfirmen kennen Bienen", "Werbung will verkaufen und nennt oft keine Belege."], ["Quelle 1 und 3, denn doppelt hält besser", "Zwei schwache Quellen ersetzen keine gute."]], "Wer hat es geschrieben, wann, und gibt es Belege? Nur bei der Museumsseite passt alles zu deiner Frage.", "In der Frage steht „heute“. Prüf bei jeder Quelle das Jahr und die Belege."),
		choice("mole", "„Der Maulwurf hält keinen Winterschlaf. Er frisst vor allem Regenwürmer. Bei Frost sind sie tief im Boden, dann gräbt er dort. Im Sommer erbeutet er auch Larven von Käfern.“\nWas macht der Maulwurf bei Frost?", "Er gräbt tief unten nach Regenwürmern.", [["Er schläft, bis es wieder warm wird.", "Lies den ersten Satz noch einmal."], ["Er frisst Käferlarven.", "Von ihnen steht nur etwas über den Sommer."], ["Er frisst Wurzeln von Pflanzen.", "Davon steht nichts im Text."]], "Die Antwort steckt in zwei Sätzen: Er frisst Regenwürmer, und bei Frost sind sie tief im Boden.", "Such die Stelle mit „Frost“. Was bedeutet „dort“, und was frisst er am liebsten?"),
	],
	jobs: ["„Wer rennt, schnauft mehr, weil der Körper mehr Luft will.“ Sag es in Fachsprache.", "„Macht dich doppelt so stark“: Taugt diese Werbung für die Hausaufgabe?"],
	starts: ["Fachlich heißt es: …", "Die Quelle ist …, weil …", "Es fehlen Belege für …"],
	topic: "Vier Quellen auf dem Tisch",
	note: "Wer, wann, für wen, Belege? Erst prüfen, dann glauben!",
};

const history: StudioLesson = {
	id: "bg5-wissen-wandelt-sich",
	picture: jars,
	explore: {
		kind: "beats",
		calls: ["ein Tag später", "eine Woche warten", "genau hinsehen"],
		captions: [
			"Zwei Gläser mit Fleisch. Links ist es *offen*, rechts liegt feiner Stoff darüber: *Gaze*.",
			"*Fliegen* legen Eier. Links auf das Fleisch, rechts kommen sie nur bis zur *Gaze*.",
			"Links kriechen *Maden* im Fleisch. Rechts ist *keine einzige*!",
			"Auf der Gaze liegen *Fliegeneier*. Maden kommen also aus Eiern, nicht aus dem Fleisch.",
		],
	},
	finalLook: "3",
	hook: "Früher glaubte man: *Maden* entstehen von selbst aus Fleisch. 1668 prüfte das jemand. Schau zu!",
	found: "*Francesco Redi* zeigte: Maden schlüpfen aus *Fliegeneiern*. Die alte Vorstellung war *widerlegt*.",
	pieces: [
		{
			title: "Der Trick mit der Gaze",
			text: "Beide Gläser waren *gleich*, nur die Gaze machte den Unterschied. Das bedeckte Glas war der *Vergleich*: ohne Fliegen auf dem Fleisch keine Maden.",
			look: "2",
		},
		{
			title: "Auch andere irrten",
			text: "*Galen* meinte, Blut entstehe ständig neu in der Leber. *Harvey* zeigte 1628: Das Herz pumpt *dasselbe Blut im Kreis*. *Hooke* sah 1665 im Mikroskop kleine Kammern im Kork: *Zellen*.",
			look: "0",
		},
		{
			title: "Wissen wächst",
			text: "*Neue Beobachtungen, Versuche und Geräte* können altes Wissen *widerlegen oder verbessern*. Das ist keine Schwäche, sondern die *Stärke* der Naturwissenschaft.",
			look: "3",
		},
	],
	rounds: [
		place(
			"steps",
			"Reise durch die Zeit",
			"Vom ältesten Wissen bis heute: Ordne!",
			[["s1", "2. Jahrhundert", "plain"], ["s2", "1628", "body"], ["s3", "1665", "tool"], ["s4", "1668", "animal"], ["s5", "heute", "plant"]],
			[
				["Galen: Blut entsteht ständig neu in der Leber.", "s1", "Das ist die älteste Vorstellung."],
				["Harvey: Das Herz pumpt das Blut im Kreis.", "s2", "Er widerlegte Galen, noch vor Hooke."],
				["Hooke sieht „Zellen“ im Kork.", "s3", "Er benutzte ein Mikroskop, kurz vor Redis Versuch."],
				["Redi: Maden kommen aus Fliegeneiern.", "s4", "Drei Jahre nach Hookes Blick durch das Mikroskop."],
				["Alle Lebewesen bestehen aus Zellen.", "s5", "Das ist heute eine Grundlage der Biologie."],
			],
			"Fast 2000 Jahre Wissen!",
		),
		mark(
			"notes",
			"Was machte Redis Versuch gut?",
			"Welche drei Dinge überzeugen dich?",
			[
				["Es gab ein offenes und ein bedecktes Glas.", "So konnte er vergleichen.", true],
				["In beiden Gläsern war das gleiche Fleisch.", "Nur ein Faktor war verschieden.", true],
				["Auf der Gaze fand er Fliegeneier.", "Das erklärt, woher Maden kommen.", true],
				["Redi war ein berühmter Arzt.", "Berühmt sein beweist nichts."],
				["Alle glaubten schon vorher daran.", "Im Gegenteil: Viele glaubten etwas anderes."],
			],
			"Nicht der Name zählt, sondern der Versuch.",
		),
		talk(
			"Das alte Buch",
			"Opa Isa hat ein Schulbuch von 1950. Darin steht etwas anderes als in deinem.",
			"opa",
			"malik",
			[
				["Welches Buch hat denn nun recht?", [["Ich vergleiche mit weiteren neuen Quellen.", "", true], ["Immer das ältere.", "Altes Wissen kann widerlegt sein."], ["Keines, alles ist geraten.", "Beide beruhen auf Untersuchungen."]]],
				["Hatten die Leute damals keine Ahnung?", [["Doch, aber es gab weniger Geräte und Versuche.", "", true], ["Genau, sie waren dumm.", "Auch Galen und Hooke waren klug."], ["Sie haben gelogen.", "Sie wussten es nicht besser."]]],
				["Und in fünfzig Jahren?", [["Dann steht vielleicht wieder etwas Neues drin.", "", true], ["Dann ändert sich nichts mehr.", "Es kommen immer neue Erkenntnisse dazu."], ["Dann braucht man keine Bücher.", "Wissen muss weitergegeben werden."]]],
			],
			"Dann hebe ich es für deine Enkel auf!",
			"So wandelt sich Wissen.",
		),
	],
	tip: "Woher kamen die Maden im offenen Glas?",
	slips: ["Dann wären auch im bedeckten Glas Maden.", "Luft kam in beide Gläser."],
	practice: [
		choice("c1", "Warum gab es im Glas *mit Gaze* keine Maden im Fleisch?", "Die Fliegen konnten keine Eier auf das Fleisch legen.", [["Das Fleisch war älter.", "In beiden Gläsern war das gleiche Fleisch."], ["Die Gaze hielt die Luft ab.", "Durch Gaze kommt Luft hindurch."]], "Nur aus Fliegeneiern werden Maden.", "Wo saßen die Fliegen?"),
		tap("t1", "Wodurch *verändert* sich Wissen?", ["neue Versuche", "neue Geräte", "laute Behauptungen", "neue Beobachtungen"], [0, 1, 3], "Lautstärke ist kein Beweis.", "Eines davon überzeugt keinen Forscher."),
		choice("c2", "Vor Hooke wusste niemand von *Zellen*. Warum?", "Ohne Mikroskop kann man sie nicht sehen.", [["Es gab damals noch keine Zellen.", "Lebewesen bestanden immer schon daraus."], ["Niemand interessierte sich für Kork.", "Es fehlte vor allem das Gerät."]], "Neue Geräte ermöglichen neue Beobachtungen.", "Wie groß sind die meisten Zellen?"),
	],
	bonus: [
		choice("c3", "Was wäre passiert, wenn Maden *von selbst* aus Fleisch entstünden?", "In beiden Gläsern wären Maden gewesen.", [["In keinem Glas wären Maden gewesen.", "Dann gäbe es ja nichts zu erklären."], ["Nur im Glas mit Gaze wären Maden.", "Die Gaze macht keine Maden."]], "Weil es nur im offenen Glas geschah, war die Idee widerlegt.", "Dann bräuchte es keine Fliegen. Was hätte die Gaze dann noch geändert?"),
		choice("harvey", "Harvey rechnete nach: In einer halben Stunde pumpt das Herz mehr Blut, als im ganzen Körper ist.\nWarum sprach das gegen Galen?", "So viel Blut kann der Körper nicht neu bilden.", [["Das Herz bildet das Blut und nicht die Leber.", "Harvey meinte nicht, dass das Herz Blut bildet. Es pumpt es nur."], ["Der Körper verbraucht noch viel mehr Blut.", "Dann wäre bald keines mehr da."], ["Das Herz schlägt bei jedem Menschen gleich schnell.", "Das stimmt nicht und hat mit Galen nichts zu tun."]], "Es muss also dasselbe Blut sein, das immer wieder im Kreis fließt. Eine Rechnung hat eine sehr alte Vorstellung widerlegt.", "Galen dachte, das Blut werde ständig neu gebildet und verbraucht. Passt das zu so großen Mengen?"),
	],
	jobs: ["Welche Rolle spielten die Gläser mit Gaze?", "Ein Schulbuch von 1950 und eins von heute sind sich uneinig. Was tust du?"],
	starts: ["Die Gläser mit Gaze …", "Ich vergleiche …", "Wissen ändert sich, weil …"],
	topic: "Redis Gläser von 1668",
	note: "Ohne Fliegeneier keine Maden!",
};

export const LAB: StudioLesson[] = [inquiry, techniques, errors, tests, microscopy, specimen, models, protocol, sources, history];
