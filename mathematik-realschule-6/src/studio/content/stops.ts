import type { StudioLesson } from "../types";
type Stop = Pick<
	StudioLesson,
	"topic" | "hook" | "tip" | "slips" | "job" | "start" | "sample" | "points" | "note"
> & {
	house: string;
	calls: [string, string];
	captions: [string, string, string];
	transfer: string;
	hints: [string, string, string];
};
export const stops: Record<string, Stop> = {
	"rz-1-warum-brueche": {
		house: "Schokoladenhaus",
		topic: "Gerecht teilen",
		hook: "Wie teilst du drei Tafeln unter vier Kindern?",
		calls: ["Tafeln vierteln", "Portion zeigen"],
		captions: [
			"Drei ganze Tafeln reichen für vier Kinder, wenn du sie teilst.",
			"Zerlege jede Tafel in vier gleiche Stücke. Du hast zwölf Viertel.",
			"Ein Kind bekommt von jeder Tafel ein Viertel. Das sind zusammen drei Viertel einer Tafel.",
		],
		transfer:
			"Bei 3 : 4 ist der Zähler 3 die Anzahl der Tafeln und der Nenner 4 die Anzahl der Kinder. Solche Brüche a/b mit b ungleich 0 gehören zu den rationalen Zahlen ℚ.",
		tip: "Bleibt beim Teilen ganzer Tafeln ein Rest?",
		slips: [
			"Auch 9 und 3 sind ungerade. Doch 9 : 3 geht glatt auf.",
			"Du teilst die Anzahl der Tafeln.",
		],
		job: "Erkläre die Verteilung mit einem Bruch.",
		start: "Von jeder Tafel",
		sample: "Von jeder Tafel bekomme ich ein Viertel. Bei drei Tafeln ergibt das 3/4.",
		points: ["Gleiche Teile benannt", "Anteil pro Kind angegeben"],
		hints: [
			"Die Tafeln stehen oben im Bruch.",
			"Nimm ein Vielfaches von fünf.",
			"Verteile erst zwei ganze Tafeln pro Kind.",
		],
		note: "Teilen kann Brüche ergeben.",
	},
	"rz-2-grundvorstellungen": {
		house: "Markthalle",
		topic: "Anteile zählen",
		hook: "Wie viel vom Marktstand ist schon belegt?",
		calls: ["Drei Plätze belegen", "Rest markieren"],
		captions: [
			"Das ganze Brett bietet acht gleich große Plätze.",
			"3/8 sind voll. Der Nenner 8 nennt alle Plätze, der Zähler 3 die belegten.",
			"Fünf Plätze sind frei. Du ziehst 3 von 8 ab und behältst den Nenner 8.",
		],
		transfer:
			"Ein Bruch ist auch eine Division. 3 Brote für 8 Kinder ergeben je 3/8 Brot. 3/8 von 24 € sind 24 € : 8 · 3 = 9 €.",
		tip: "Was bleibt gleich, wenn du mehr Plätze belegst?",
		slips: [
			"Die ausgewählten Teile zählt der Zähler.",
			"Ein großes und ein kleines Brot kannst du beide vierteln.",
		],
		job: "Erkläre an 3/8, wie du den freien Anteil bestimmst.",
		start: "Ich zähle zuerst",
		sample:
			"Das Brett hat acht gleich große Plätze. Drei sind belegt. Also bleiben fünf von acht Plätzen frei, das sind 5/8.",
		points: ["Alle Teile gezählt", "Freie Teile als Bruch"],
		hints: [
			"Nenner unten, Zähler oben.",
			"Ein Ganzes hat so viele Teile wie der Nenner.",
			"Wie oft passen 15 € in 75 €?",
		],
		note: "Der Nenner teilt, der Zähler zählt.",
	},
	"rz-3-bruchformen": {
		house: "Saftbar",
		topic: "Ganze und Rest",
		hook: "Wie viele Viertel passen in zwei Krüge?",
		calls: ["Einen Krug füllen", "Drei Viertel dazu"],
		captions: [
			"Ein Krug fasst vier Viertelliter.",
			"4/4 l sind 1 l. Bei einem echten Bruch ist der Zähler kleiner als der Nenner.",
			"7/4 l sind 1 3/4 l. Vier Viertel bilden ein Ganzes, drei bleiben übrig.",
		],
		transfer:
			"Beim unechten Bruch ist der Zähler mindestens so groß wie der Nenner. Rückwärts rechnest du 1 · 4 + 3 = 7 Viertel. 2 1/4 l füllen also neun Viertellitergläser.",
		tip: "Ab wann reicht der Inhalt für ein Ganzes?",
		slips: [
			"Vier Neuntel füllen noch keinen ganzen Krug.",
			"Ein Neuntel ist nur ein Teil von neun.",
		],
		job: "Zeige, wie du 11/4 l in ganze Liter und einen Rest zerlegst.",
		start: "Vier Viertel ergeben",
		sample:
			"Acht Viertel füllen zwei Literkrüge. Drei Viertel bleiben. 11/4 l sind also 2 3/4 l.",
		points: ["Ganze gebildet", "Rest mit Nenner"],
		hints: [
			"Fünf von sechs Teilen sind weniger als eins.",
			"Schreibe das Ganze in Vierteln.",
			"Für jedes Ganze brauchst du vier Viertel.",
		],
		note: "Vier Viertel ergeben ein Ganzes.",
	},
	"rz-4-bruchteile": {
		house: "Bauernmarkt",
		topic: "Vom Teil zum Ganzen",
		hook: "Drei Kisten wiegen 18 kg. Was wiegen fünf gleiche?",
		calls: ["Eine Kiste wiegen", "Alle aufladen"],
		captions: [
			"Drei von fünf vollen Kisten sind gewogen.",
			"3/5 wiegen 18 kg. Ein Fünftel wiegt also 18 kg : 3 = 6 kg.",
			"Fünf Kisten wiegen 5 · 6 kg = 30 kg. Die Probe ergibt 30 kg : 5 · 3 = 18 kg.",
		],
		transfer:
			"Kennst du das Ganze, teile durch den Nenner und multipliziere mit dem Zähler. Für den Rest ziehst du den Teil vom Ganzen ab. Auch 6/5 sind möglich, hier 36 kg.",
		tip: "Sind die 60 € ein Teil oder das Ganze?",
		slips: [
			"Du hast drei Viertel von 60 € berechnet. Gegeben ist bereits der Teil.",
			"Die 60 € gehören zu drei Vierteln zusammen, nicht zu einem Viertel.",
		],
		job: "Wie findest du das Ganze, wenn 2/5 davon 14 kg wiegen?",
		start: "Ein Fünftel wiegt",
		sample:
			"14 kg : 2 = 7 kg. Alle fünf Kisten wiegen 35 kg. Zwei davon wiegen wieder 14 kg.",
		points: ["Einen Teil berechnet", "Probe gemacht"],
		hints: [
			"Beginne mit dem ganzen Betrag.",
			"Wähle die Suche nach dem Ganzen.",
			"Mehr als vier Viertel ergeben mehr als 24.",
		],
		note: "Vom Teil über ein Stück zum Ganzen.",
	},
	"rz-5-erweitern-kuerzen": {
		house: "Fliesenwerk",
		topic: "Feiner teilen",
		hook: "Ändert ein zweiter Schnitt die blaue Fläche?",
		calls: ["Fliesen halbieren", "Anders unterteilen"],
		captions: [
			"Drei der vier Fliesen sind blau.",
			"Aus jeder Fliese werden zwei Stücke. Aus 3/4 werden 6/8, die Fläche bleibt gleich.",
			"Drei Stücke je Fliese ergeben 9/12. Beim Kürzen fasst du gleich viele Stücke zusammen.",
		],
		transfer:
			"Multipliziere oder teile Zähler und Nenner durch dieselbe positive ganze Zahl. Zum vollständigen Kürzen teile durch den größten gemeinsamen Teiler, bei 9 und 12 durch 3.",
		tip: "Was darfst du oben und unten gleichzeitig tun?",
		slips: [
			"Wenn du jeweils eins addierst, ändert sich der Anteil.",
			"Vertauschen bildet den Kehrwert. Er ist hier größer als eins.",
		],
		job: "Erkläre, warum 8/12 und 2/3 gleich viel zeigen.",
		start: "Ich fasse jeweils",
		sample:
			"Je vier kleine Stücke bilden eine Gruppe. Von zwölf Stücken bleiben drei Gruppen, von acht zwei. Also sind 8/12 = 2/3.",
		points: ["Gruppengröße genannt", "Beide Zahlen geteilt"],
		hints: [
			"Wie oft passt 4 in 12?",
			"Suche den Faktor von 3 zu 12.",
			"Teile beide geraden Zahlen durch 2.",
		],
		note: "Die Teilung ändert den Wert nicht.",
	},
	"rz-6-stellenwerte": {
		house: "Zollhaus",
		topic: "Stellenwerte lesen",
		hook: "Wo gehört die Null auf dem Messgerät hin?",
		calls: ["Zehntel dazu", "Tausendstel dazu"],
		captions: [
			"Die Anzeige beginnt bei zwei ganzen Metern.",
			"Drei Zehntel ergeben 2,3 m. Als Bruch sind das 23/10 m.",
			"Vier Tausendstel mehr ergeben 2,304 m. Die freie Hundertstelstelle braucht eine Null.",
		],
		transfer:
			"Nach rechts folgen Zehntel, Hundertstel, Tausendstel. 2,304 = 2304/1000. Endnullen ändern den Wert nicht. Vergleiche von links. 2,310 ist größer als 2,304, weil ein Hundertstel mehr zählt als vier Tausendstel.",
		tip: "Zähle die Stellen rechts vom Komma.",
		slips: [
			"Die erste Nachkommastelle zählt Zehntel.",
			"Ganz rechts stehen in dieser Zahl Tausendstel.",
		],
		job: "Vergleiche 1,05 und 1,005 und erkläre die Nullen.",
		start: "Nach dem Komma",
		sample:
			"1,050 hat fünf Hundertstel, 1,005 nur fünf Tausendstel. Bei gleichen Einern und Zehnteln entscheidet die Hundertstelstelle.",
		points: ["Leere Stellen beachtet", "Größere Zahl begründet"],
		hints: [
			"Zwei Zehntel und fünf Hundertstel.",
			"Lass die Hundertstel frei.",
			"Zehntel und Tausendstel bleiben 0.",
		],
		note: "Leere Stellen brauchen eine Null.",
	},
	"rz-7-bruch-dezimal": {
		house: "Rechenzentrum",
		topic: "Reste verfolgen",
		hook: "Wann endet die Division von einem Ganzen durch drei?",
		calls: ["Zehntel teilen", "Rest verfolgen"],
		captions: [
			"Ein Ganzes wird unter drei Personen geteilt.",
			"Zehn Zehntel ergeben je drei Zehntel. Ein Zehntel bleibt.",
			"Beim Teilen der zehn Hundertstel passiert das Gleiche. Aus dem wiederkehrenden Rest entsteht die Periode 3.",
		],
		transfer:
			"Bei 1/6 = 0,1666… beginnt die Periode erst nach der ersten Stelle. Beim vollständig gekürzten Bruch mit Nenner größer als eins führen allein die Primfaktoren 2 und 5 zu einer endlichen Dezimalzahl.",
		tip: "Zerlege die Nenner in Primfaktoren.",
		slips: ["8 besteht nur aus Faktoren 2.", "20 ist 2 · 2 · 5."],
		job: "Begründe, warum 1/3 nicht endet.",
		start: "Beim Teilen bleibt",
		sample:
			"Beim Teilen bleibt in jedem Schritt der Rest 1. Deshalb folgt immer wieder eine 3.",
		points: ["Rest genannt", "Wiederholung erklärt"],
		hints: [
			"Stelle drei Achtel ein und prüfe den letzten Rest.",
			"Teile zwei Ganze durch drei.",
			"Lies bei einem Sechstel die Ziffer vor der Periode.",
		],
		note: "Ein wiederkehrender Rest verrät die Periode.",
	},
	"rz-8-runden": {
		house: "Stoffatelier",
		topic: "Sinnvoll runden",
		hook: "Reichen drei Meter für 3,2 Meter Stoff?",
		calls: ["Zur Nähe runden", "Bedarf decken"],
		captions: [
			"Der rote Punkt liegt näher an drei als an vier.",
			"Auf ganze Meter gerundet sind 3,2 m etwa 3 m. Für den Zuschnitt fehlt ein Stück.",
			"Verkauft der Laden nur ganze Meter, brauchst du 4 m. Der Rest bleibt übrig.",
		],
		transfer:
			"Beim kaufmännischen Runden entscheidet die nächste Ziffer. Ab 5 rundest du auf. Bei einer Bestellung prüfst du zusätzlich, ob die Menge reicht.",
		tip: "Welche ganze Meterzahl deckt den Bedarf?",
		slips: [
			"Dann fehlen noch zwanzig Zentimeter.",
			"Halbe Meter sind hier nicht erhältlich.",
		],
		job: "Wann kaufst du trotz der 2 hinter dem Komma vier Meter?",
		start: "Ich brauche",
		sample:
			"Ich brauche 3,2 m. Drei Meter sind zu kurz, also kaufe ich vier ganze Meter.",
		points: ["Rundung erklärt", "Bedarf geprüft"],
		hints: [
			"Die dritte Nachkommastelle entscheidet.",
			"Beim Aufrunden von neun Zehnteln entsteht ein Ganzes.",
			"Schau auf die erste Ziffer nach dem Komma.",
		],
		note: "Prüfe, ob die gerundete Menge reicht.",
	},
	"rz-9-darstellungen": {
		house: "Skischule",
		topic: "Hundertstel sehen",
		hook: "Wie voll ist der Skikurs?",
		calls: ["Zwei Fünftel buchen", "Hundertstel zählen"],
		captions: [
			"Jeder der fünf Streifen enthält 20 Plätze. Noch sind alle frei.",
			"Zwei von fünf gleichen Streifen sind blau. Das sind 2/5 der Plätze.",
			"2/5 = 40/100 = 0,4 = 40 %. Prozent heißt von hundert.",
		],
		transfer:
			"Erweitere auf Hundertstel oder teile den Zähler durch den Nenner. 3 : 8 = 0,375 = 37,5 %. Ein ganzer Kreis hat 360°. Für 40 % zeichnest du 0,4 · 360° = 144°.",
		tip: "Gesucht ist die Darstellung mit einem anderen Wert.",
		slips: [
			"Teile 2 durch 5. Die Dezimalzahl passt zum Bruch.",
			"Erweitere 2/5 mit 20. Der Prozentsatz passt.",
		],
		job: "Zeige 3/4 als Dezimalzahl und als Prozentsatz.",
		start: "Ich erweitere mit",
		sample: "3/4 = 75/100 = 0,75. Also sind 75 von 100 Feldern gefärbt, das sind 75 %.",
		points: ["Hundertstel gebildet", "Alle Schreibweisen"],
		hints: [
			"Wie viele Hundertstel hat ein Viertel?",
			"Erweitere mit 20.",
			"Fünf Hundertstel reichen.",
		],
		note: "Prozent bedeutet von hundert.",
	},
	"rz-10-vergleichen": {
		house: "Wetterturm",
		topic: "Negative Zahlen",
		hook: "Welche Nacht war kälter?",
		calls: ["Eine halbe Einheit zurück", "Noch ein Viertel zurück"],
		captions: [
			"Starte bei 0 °C. Beide Nächte waren kälter.",
			"−1/2 liegt zwei Viertel links von 0.",
			"−3/4 liegt weiter links. Es ist kälter, obwohl der Abstand zur Null größer ist.",
		],
		transfer:
			"Vergleiche gleichnamige Brüche oder Dezimalzahlen. 2/3 = 8/12 ist kleiner als 3/4 = 9/12. Mit Minus kehrt sich die Reihenfolge um. Zwei gleichwertige Brüche liegen am selben Ort.",
		tip: "Wo liegt der kältere Wert auf der Zahlengeraden?",
		slips: [
			"Bei negativen Zahlen liegt der größere Betrag weiter links.",
			"Schreibe die Hälfte in Vierteln. Die Zähler unterscheiden sich.",
		],
		job: "Was ist kälter, −0,6 °C oder −3/4 °C? Begründe.",
		start: "Links von 0",
		sample: "−3/4 sind −0,75. Links von −0,6 ist es kälter, also bei −0,75 °C.",
		points: ["Gleiche Darstellung", "Lage begründet"],
		hints: [
			"Vergleiche Zwölftel.",
			"Beide Zähler brauchen ein Minus.",
			"Stelle beide Brüche auf eine Hälfte.",
		],
		note: "Links liegt die kleinere Zahl.",
	},
	"rz-11-zahlengerade": {
		house: "Messstation",
		topic: "Skalen lesen",
		hook: "Wo hält die Bergbahn auf der Skala?",
		calls: ["Nach rechts fahren", "Die Seite wechseln"],
		captions: [
			"Zwischen 0 und 1 liegen fünf gleich große Schritte.",
			"Drei Schritte nach rechts führen zu 3/5 = 0,6.",
			"Drei Schritte links von 0 ergeben −3/5 = −0,6.",
		],
		transfer:
			"Zähle die Zwischenräume je Einheit. Gehe für 1 1/5 erst eine Einheit, dann einen Fünftelschritt weiter. Die Mitte zweier Punkte findest du mit der halben Strecke ab dem linken Punkt.",
		tip: "Welche Seite der Null und wie groß ist ein Schritt?",
		slips: [
			"Links von 0 brauchst du das Minus.",
			"Fünf Schritte bilden ein Ganzes. Drei Schritte reichen nicht bis zur nächsten ganzen Zahl.",
		],
		job: "Erkläre die Mitte zwischen −0,4 und 1,2.",
		start: "Die Strecke ist",
		sample: "Der Abstand ist 1,6. Ich gehe 0,8 von −0,4 nach rechts und lande bei 0,4.",
		points: ["Schrittweite", "Beide Abstände gleich"],
		hints: [
			"Wähle Viertel und gehe nach links.",
			"Gehe sechs Fünftel nach rechts.",
			"Stelle Zehntel ein.",
		],
		note: "Zähle Zwischenräume.",
	},
	"rz-12-brueche-addieren": {
		house: "Backstube",
		topic: "Gleich große Teile",
		hook: "Wie viel Blech belegen die beiden Kuchenstücke?",
		calls: ["Drittel anlegen", "In Sechstel teilen"],
		captions: [
			"Ein halbes Blech ist schon belegt.",
			"Das zweite Stück belegt 1/3 des Blechs. Die Teile sind noch verschieden groß.",
			"1/2 = 3/6 und 1/3 = 2/6. Zusammen sind das 5/6.",
		],
		transfer:
			"Der kleinste gemeinsame Nenner ist das kleinste gemeinsame Vielfache der Nenner. Addiere oder subtrahiere die Zähler. 5/6 − 1/2 = 2/6 = 1/3. Wandle gemischte Zahlen vorher in unechte Brüche um.",
		tip: "Wie viele Viertel stecken in einer Hälfte?",
		slips: [
			"Wenn du beide Nenner addierst, veränderst du die Größe der Stücke.",
			"Eine Hälfte allein enthält schon zwei Viertel.",
		],
		job: "Rechne 1 1/2 + 1/3 als unechten Bruch vor.",
		start: "Zuerst schreibe ich",
		sample: "1 1/2 = 3/2 = 9/6. Ein Drittel sind zwei Sechstel. Zusammen sind es 11/6.",
		points: ["Ganze umgewandelt", "Gleicher Nenner"],
		hints: [
			"Suche ein Vielfaches von 2 und 3.",
			"Wähle Minus und schreibe die Hälfte in Vierteln.",
			"Sechstel und Viertel lassen sich in Zwölftel teilen.",
		],
		note: "Erst gleichnamig machen.",
	},
	"rz-13-brueche-multiplizieren": {
		house: "Dachgarten",
		topic: "Anteil vom Anteil",
		hook: "Wie viel vom Beet bekommen die Kräuter?",
		calls: ["Drei Viertel bepflanzen", "Davon zwei Drittel"],
		captions: [
			"Das Beet besteht aus zwölf Feldern.",
			"Neun Felder sind bepflanzt. Das sind drei von vier Spalten.",
			"Sechs Felder tragen Kräuter. 2/3 von 3/4 sind 6/12 des ganzen Beets.",
		],
		transfer:
			"Multipliziere oben mit oben und unten mit unten. Kürze vor dem Rechnen, auch über Kreuz zwischen Zähler und Nenner. In 2/3 · 3/4 kürzen sich die Dreien, es bleibt 2/4 = 1/2.",
		tip: "Das Wort „von“ bedeutet hier mal.",
		slips: [
			"Zähler und Nenner zu addieren berechnet keinen Anteil vom Anteil.",
			"Du hast den zweiten Bruch umgedreht. Hier bleiben die Faktoren stehen.",
		],
		job: "Erkläre 1/2 von 2/3 an sechs Feldern.",
		start: "Von sechs Feldern",
		sample:
			"Vier von sechs sind zwei Drittel. Die Hälfte von vier sind zwei Felder. Zwei von sechs sind ein Drittel des Ganzen.",
		points: ["Ersten Anteil markiert", "Auf das Ganze bezogen"],
		hints: [
			"Suche eine Zahl, die sich über Kreuz kürzen lässt.",
			"Halbiere ein Drittel.",
			"Auch der erste Zähler darf größer als sein Nenner sein.",
		],
		note: "„Von“ bedeutet mal.",
	},
	"rz-14-brueche-dividieren": {
		house: "Mosterei",
		topic: "Bruchteile abfüllen",
		hook: "Wie viele Achtelliter passen in einen Dreiviertelliter?",
		calls: ["Viertel halbieren", "Portionen zählen"],
		captions: [
			"Drei von vier Literteilen sind gefüllt.",
			"Halbiere jedes Viertel. Dieselbe Menge belegt sechs Achtel.",
			"Zähle sechs Portionen zu je einem Achtelliter. Der Quotient ist 6.",
		],
		transfer:
			"Zum Teilen durch einen Bruch ungleich 0 multiplizierst du mit seinem Kehrbruch. So wird aus 3/4 : 1/8 die Rechnung 3/4 · 8/1.",
		tip: "Beim Kehrbruch wechseln Zähler und Nenner die Plätze.",
		slips: [
			"Das ist der ursprüngliche Bruch.",
			"Ein Minuszeichen bildet die Gegenzahl.",
		],
		job: "Begründe das Ergebnis der Abfüllung.",
		start: "Ein Viertel",
		sample:
			"Ein Viertel enthält zwei Achtel. Drei Viertel enthalten also sechs Achtel.",
		points: ["Gleiche Stückgröße gewählt", "Portionen gezählt"],
		hints: [
			"Wie viele Achtel stecken in einem Viertel?",
			"Halbiere beide Hälften nochmals.",
			"Schreibe die beiden Drittel als Sechstel.",
		],
		note: "Teilen fragt auch, wie oft etwas hineinpasst.",
	},
	"rz-15-dezimal-addieren": {
		house: "Kassenhaus",
		topic: "Komma unter Komma",
		hook: "Wie viel bleibt in der Kasse?",
		calls: ["75 Cent einzahlen", "Einen Euro auszahlen"],
		captions: [
			"In der Kasse sind 2,50 €.",
			"2,50 € + 0,75 € = 3,25 €. Hundert Cent wechseln zu einem Euro.",
			"3,25 € − 1,00 € = 2,25 €. Die Cent bleiben gleich.",
		],
		transfer:
			"Schreibe gleichwertige Stellen untereinander. 2,5 wird 2,50. Beginne rechts und beachte den Übertrag. Bei 5,00 − 1,25 wechselst du einen Einer in zehn Zehntel.",
		tip: "Ergänze die fehlende Stelle rechts mit einer Null.",
		slips: [
			"Die 5 steht für fünf Zehntel. Schreibe 2,50.",
			"Bei diesem Einkauf kommen weniger als 1 € dazu.",
		],
		job: "Erkläre das Rückgeld bei 5 € für einen Preis von 1,25 €.",
		start: "Ich schreibe 5 als",
		sample:
			"5,00 € − 1,25 € = 3,75 €. Zur Probe ergeben Rückgeld und Preis wieder 5,00 €.",
		points: ["Kommas ausgerichtet", "Plusprobe"],
		hints: [
			"Stelle Plus ein und ergänze 1,50.",
			"Wähle Minus. Der Einkauf kostet mehr als einen Euro.",
			"Ergänze etwa eine halbe Zahl zur nächsten ganzen Zahl.",
		],
		note: "Komma unter Komma.",
	},
	"rz-16-dezimal-multiplizieren": {
		house: "Tuchladen",
		topic: "Komma beim Rechnen",
		hook: "Wie groß ist das blaue Stück Zelttuch?",
		calls: ["Vier Zehntel abmessen", "Auf sechs Zehntel kürzen"],
		captions: [
			"Ein Quadratmeter hat hundert gleich große Kästchen.",
			"Der Streifen ist 0,4 m breit und 1 m hoch.",
			"Das Stück hat 4 · 6 = 24 Kästchen. 0,4 m · 0,6 m = 0,24 m².",
		],
		transfer:
			"Multipliziere zunächst ohne Komma. Zähle dann alle Nachkommastellen der Faktoren zusammen. Beim Teilen verschiebst du beide Kommas gleich weit, bis der Teiler ganz ist. 0,24 : 0,6 = 2,4 : 6 = 0,4.",
		tip: "Schätze zuerst. Beide Faktoren sind kleiner als eins.",
		slips: [
			"Ein Teil von 0,4 muss kleiner als 0,4 sein.",
			"Du hast das Komma eine Stelle zu weit nach links gesetzt.",
		],
		job: "Erkläre den Preis für 2,5 m Stoff zu 1,67 € pro Meter.",
		start: "Ohne Kommas rechne ich",
		sample:
			"167 · 25 = 4175. Drei Nachkommastellen ergeben 4,175 €. Auf Cent gerundet zahle ich 4,18 €.",
		points: ["Komma begründet", "Auf Cent gerundet"],
		hints: [
			"Zähle die markierten Zeilen und Spalten.",
			"Zwei Zehntel sind ein Fünftel.",
			"Beide Faktoren übersteigen eins.",
		],
		note: "Im Produkt zählen beide Kommas mit.",
	},
	"rz-17-vorzeichen": {
		house: "Gipfelstation",
		topic: "Mit Vorzeichen rechnen",
		hook: "Wie warm wird es, wenn die Temperatur um fünf Grad steigt?",
		calls: ["Bis 0 gehen", "Rest hinzufügen"],
		captions: [
			"Der Startpunkt liegt drei Grad unter 0.",
			"Nach drei Schritten nach rechts erreichst du 0.",
			"Zwei weitere Schritte führen zu +2 °C. Insgesamt hast du fünf addiert.",
		],
		transfer:
			"Beim Subtrahieren addierst du die Gegenzahl. So gilt a − (−b) = a + b. Beim Multiplizieren und Dividieren zweier Zahlen ungleich 0 ergeben gleiche Vorzeichen ein Plus, verschiedene ein Minus.",
		tip: "Vergleiche beim Produkt zuerst die Vorzeichen.",
		slips: [
			"Beide Faktoren sind negativ. Ihr Produkt ist positiv.",
			"Die beiden Zahlen werden multipliziert.",
		],
		job: "Beschreibe den Weg von −3 bis +2.",
		start: "Bis 0",
		sample:
			"Bis 0 gehe ich drei Schritte, dann noch zwei nach rechts. Ich addiere fünf.",
		points: ["Richtung erklärt", "Nullübergang beschrieben"],
		hints: [
			"Gehe von −2,5 vier nach rechts.",
			"Multipliziere zwei negative Zahlen.",
			"Durch ein Halb teilen verdoppelt den Betrag.",
		],
		note: "Achte zuerst auf die Rechenart.",
	},
	"rz-18-rechengesetze": {
		house: "Kletterhalle",
		topic: "Geschickt bündeln",
		hook: "Kannst du die Punkte in einem Zug zählen?",
		calls: ["Gruppen trennen", "Wieder bündeln"],
		captions: [
			"Vier Reihen haben jeweils fünf Punkte.",
			"Jede Reihe zerfällt in zwei blaue und drei gelbe Punkte. Du erhältst 4 · 2 + 4 · 3.",
			"Bündle die Reihen wieder. Das ergibt 4 · (2 + 3) = 20.",
		],
		transfer:
			"Beim Ausmultiplizieren gehört der Faktor zu jedem Summanden. Beim Ausklammern ziehst du ihn wieder heraus. Vertausche Faktoren geschickt, etwa 0,25 · 7 · 4 = 1 · 7. Rechne zuerst Klammern, dann Punkt vor Strich.",
		tip: "Welches Zeichen hat Vorrang?",
		slips: [
			"Du hast links begonnen. Multipliziere zuerst.",
			"Das Produkt 3 · 1,5 ist kleiner als fünf.",
		],
		job: "Zeige die zwei Rechenwege für das Feld.",
		start: "Zeilenweise",
		sample:
			"Zeilenweise rechne ich 4 · 5. Nach Farben rechne ich 4 · 2 + 4 · 3. Beides ergibt 20.",
		points: ["Zwei Terme angegeben", "Gleiches Ergebnis begründet"],
		hints: [
			"Suche die Summe zehn in der Klammer.",
			"Verteile die Hälfte auf beide Summanden.",
			"Teile vierzig durch vier und zerlege das Ergebnis.",
		],
		note: "Ein Faktor kann zu mehreren Summanden gehören.",
	},
	"rz-19-sachaufgaben": {
		house: "Bergcafé",
		topic: "Mit Einheiten rechnen",
		hook: "Reicht ein Kilo Mehl für sechs Gäste?",
		calls: ["Auf sechs erhöhen", "Auf acht erhöhen"],
		captions: [
			"Für vier Gäste brauchst du 500 g Mehl.",
			"Eine Portion braucht 125 g. Für sechs brauchst du 750 g.",
			"Acht Portionen brauchen 1000 g = 1 kg. Für sechs bleibt also etwas übrig.",
		],
		transfer:
			"Rechne erst in derselben Einheit. Bei 2 € je kg kosten 750 g also 0,75 · 2 € = 1,50 €. Bei Zeiten gilt 1 h = 60 min. Prüfe, ob dein Ergebnis zum Einkauf oder zur Fahrt passt.",
		tip: "In wie viele Minuten teilst du eine Stunde?",
		slips: [
			"Eine Stunde hat keine hundert Minuten.",
			"Der Bruchstrich ist ein Rechenzeichen zwischen den Zahlen.",
		],
		job: "Was bleibt von 5 € nach dem Kauf von 750 g Mehl zu 2 € je kg?",
		start: "Zuerst wandle ich um",
		sample:
			"750 g sind 0,75 kg. Das kostet 1,50 €. Von 5 € bleiben 3,50 €. Das ist mehr als bei einem ganzen Kilo.",
		points: ["Einheiten angeglichen", "Rückgeld geprüft"],
		hints: [
			"Erhöhe die Gästezahl, nicht den Preis.",
			"Achte auf die Milchmenge pro Person.",
			"Prüfe erst die Menge, dann den Kilopreis.",
		],
		note: "Erst die Einheiten angleichen.",
	},
	"as-1-eigenschaften": {
		house: "Spiegelhaus",
		topic: "Im Spiegel",
		hook: "Wie ändert sich der Weg von A über B nach C beim Spiegeln?",
		calls: ["Dreieck spiegeln", "Richtung prüfen"],
		captions: [
			"Die gestrichelte Gerade ist die Spiegelachse.",
			"Jede Ecke erhält auf der anderen Seite einen Partner im gleichen Abstand.",
			"Folge den Pfeilen. Der Umlaufsinn kehrt sich um. Winkel und Strecken bleiben gleich groß.",
		],
		transfer:
			"Die Spiegelung erhält auch Geraden, Kreise und Parallelität. Zweimaliges Spiegeln an derselben Achse führt zurück. Punkte auf der Achse sind Fixpunkte. Jede Gerade senkrecht zur Achse wird als Ganzes auf sich selbst abgebildet. Sie ist eine Fixgerade.",
		tip: "Folge den Ecken in derselben Reihenfolge.",
		slips: [
			"Ein Lineal zeigt nach dem Spiegeln dieselbe Länge.",
			"Ein rechter Winkel bleibt zum Beispiel ein rechter Winkel.",
		],
		job: "Erkläre den Unterschied zwischen Fixpunkt und Fixgerade.",
		start: "Ein Fixpunkt",
		sample:
			"Ein Fixpunkt bleibt am Ort. Eine Fixgerade bleibt als Ganzes erhalten, auch wenn ihre Punkte die Plätze tauschen.",
		points: ["Punkt erklärt", "Gerade erklärt"],
		hints: [
			"Schiebe A direkt auf die Spiegelachse.",
			"Bringe A auf die Höhe von B bei senkrechter Achse.",
			"Wähle für A und B denselben Abstand auf derselben Seite.",
		],
		note: "Beim Spiegeln wechselt der Umlaufsinn.",
	},
	"as-2-abbilden": {
		house: "Vermessungsamt",
		topic: "Bildpunkte finden",
		hook: "Was passiert mit den Koordinaten an der y-Achse?",
		calls: ["Abstand messen", "Punkt spiegeln"],
		captions: [
			"P liegt bei (3 ∣ 1) rechts von der y-Achse.",
			"Gehe waagrecht drei Einheiten zur y-Achse.",
			"Gehe drei weitere Einheiten nach links. P′ liegt bei (−3 ∣ 1). Die Höhe bleibt gleich.",
		],
		transfer:
			"An der x-Achse wechselt nur y das Vorzeichen. Bei einer verschobenen Achse halbiert die Achse weiterhin die Verbindung von Punkt und Bildpunkt senkrecht.",
		tip: "Welche Koordinate misst den Abstand zur x-Achse?",
		slips: [
			"Das ist eine Spiegelung an der y-Achse.",
			"Beide Vorzeichen wechseln bei einer Punktspiegelung am Ursprung.",
		],
		job: "Beschreibe das Spiegeln von P an der y-Achse.",
		start: "Die Höhe",
		sample:
			"Die Höhe 1 bleibt gleich. Aus drei Schritten nach rechts werden drei nach links, also P′(−3 ∣ 1).",
		points: ["Abstand verglichen", "Bildpunkt angegeben"],
		hints: [
			"Spiegle von der rechten Seite nach links.",
			"Gehe vom positiven y-Wert aus.",
			"Ein Fixpunkt liegt auf der gewählten Geraden.",
		],
		note: "Spiegle immer senkrecht zur Achse.",
	},
	"as-3-senkrechte-lot": {
		house: "Zirkelwerk",
		topic: "Mittelsenkrechte bauen",
		hook: "Welche Punkte sind von beiden Enden gleich weit entfernt?",
		calls: ["Kreisbögen ziehen", "Schnittpunkte verbinden"],
		captions: [
			"Die blaue Strecke hat zwei Endpunkte.",
			"Zeichne um beide Enden Kreise mit gleichem Radius größer als die halbe Strecke. Beide Schnittpunkte sind jeweils gleich weit von den Enden entfernt.",
			"Die Gerade durch die Schnittpunkte halbiert die Strecke im rechten Winkel. Jeder Punkt dieser Geraden ist von beiden Enden gleich weit entfernt.",
		],
		transfer:
			"Für ein Lot von außen markierst du mit einem Kreis um P zwei Punkte auf der Geraden. Konstruiere ihre Mittelsenkrechte. Liegt P auf der Geraden, wähle zwei gleich weit entfernte Nachbarpunkte.",
		tip: "Zwei Kreise sollen sich zweimal schneiden.",
		slips: [
			"Bei der halben Länge berühren sich die Kreise nur.",
			"Die Kreise erreichen einander noch nicht.",
		],
		job: "Begründe die Wahl deines Zirkelradius für 8 cm.",
		start: "Mit einem Radius",
		sample:
			"Mit einem Radius von 5 cm schneiden sich die Kreise zweimal. Bei 4 cm berühren sie sich nur.",
		points: ["Halbe Strecke bestimmt", "Zwei Schnittpunkte erklärt"],
		hints: [
			"Gehe nach den beiden Bögen bis zur Verbindung.",
			"Wähle P außerhalb der Geraden und gehe alle Schritte durch.",
			"Beginne mit P auf der Geraden.",
		],
		note: "Zwei gleiche Radien liefern die Mittelsenkrechte.",
	},
	"as-4-winkelhalbierende": {
		house: "Winkelwerk",
		topic: "Winkel teilen",
		hook: "Wie teilst du einen rechten Winkel mit dem Zirkel?",
		calls: ["Punkte markieren", "Halbierende ziehen"],
		captions: [
			"Zwei Schenkel schließen 90° ein.",
			"Markiere mit einem Bogen zwei gleich weit vom Scheitel entfernte Punkte. Schlage um sie gleich große Bögen.",
			"Verbinde den Scheitel mit dem inneren Schnittpunkt der Bögen. Beide Teilwinkel messen 45°.",
		],
		transfer:
			"Die Halbierende ist die Symmetrieachse des Winkels. Jeder Punkt auf der Winkelhalbierenden hat zu den beiden Schenkeln denselben Abstand. Miss dazu jeweils senkrecht zum Schenkel.",
		tip: "Vergleiche die beiden Lotstrecken.",
		slips: [
			"Du kannst dich auf der Halbierenden vom Scheitel entfernen.",
			"Die Halbierende verläuft bei einem rechten Winkel zwischen den Schenkeln.",
		],
		job: "Erkläre, wie du die Halbierende prüfst.",
		start: "Ich messe",
		sample:
			"Ich messe beide Teilwinkel. Bei einem rechten Winkel müssen beide 45° groß sein.",
		points: ["Beide Winkel verglichen", "Größe genannt"],
		hints: [
			"Stelle zuerst 60° ein, dann den letzten Schritt.",
			"Ein rechter Winkel misst 90°.",
			"Wähle 140° und verbinde zuletzt den Scheitel mit dem Schnittpunkt.",
		],
		note: "Die Halbierende liefert zwei gleich große Winkel.",
	},
	"as-5-symmetrieachsen": {
		house: "Faltatelier",
		topic: "Faltlinien testen",
		hook: "Passt die Diagonale als Faltlinie?",
		calls: ["Diagonale testen", "Mittellinie testen"],
		captions: [
			"Das Rechteck ist breiter als hoch.",
			"An der Diagonalen würden lange und kurze Seiten aufeinanderfallen. Die Ecken passen nicht zusammen.",
			"Die senkrechte Mittellinie bringt die beiden Hälften genau zur Deckung.",
		],
		transfer:
			"Ein längliches Rechteck hat zwei Symmetrieachsen, ein Quadrat vier. Beim gleichseitigen Dreieck geht jede der drei Achsen durch eine Ecke und die Mitte der Gegenseite.",
		tip: "Prüfe, wo die Ecken nach dem Falten landen.",
		slips: [
			"Auch echte Symmetrieachsen gehen hier durch die Mitte.",
			"Ein Quadrat hat ebenfalls vier rechte Winkel und seine Diagonalen funktionieren.",
		],
		job: "Vergleiche Quadrat und längliches Rechteck.",
		start: "Beide haben",
		sample:
			"Beide haben zwei Mittellinien als Achsen. Beim Quadrat kommen beide Diagonalen hinzu, weil alle Seiten gleich lang sind.",
		points: ["Gemeinsamkeit genannt", "Unterschied erklärt"],
		hints: [
			"Teste eine Mittellinie.",
			"Wähle erst das Quadrat und dann eine schräge Linie.",
			"Probiere im gleichseitigen Dreieck eine Linie von einer unteren Ecke.",
		],
		note: "Eine Faltlinie muss alle Ecken zur Deckung bringen.",
	},
	"as-6-besondere-figuren": {
		house: "Rautenhof",
		topic: "Vierecke ordnen",
		hook: "Wie wird aus einem Drachen eine Raute?",
		calls: ["Ecke verschieben", "Achsen prüfen"],
		captions: [
			"Beim Drachen ist die senkrechte Diagonale eine Symmetrieachse.",
			"Verschiebe die untere Spitze, bis auch die waagrechte Diagonale die andere halbiert. Alle Seiten sind gleich lang.",
			"Diese Raute hat zwei Achsen. Beide Diagonalen sind Faltlinien.",
		],
		transfer:
			"Beim Quadrat kommen beide Mittellinien hinzu. Beim gleichschenkligen Dreieck spiegelt die Achse die Basiswinkel aufeinander. Ein gleichschenkliges Trapez mit verschieden langen Grundseiten hat genau eine Achse. Ein schiefes Parallelogramm mit ungleichen Nachbarseiten hat keine.",
		tip: "Gesucht sind zwei Faltlinien durch gegenüberliegende Ecken.",
		slips: [
			"Beim länglichen Rechteck sind die Mittellinien die Achsen.",
			"Eine Achse reicht hier nicht.",
		],
		job: "Erkläre, weshalb die gezeichnete Raute kein Quadrat ist.",
		start: "Alle Seiten",
		sample:
			"Alle Seiten sind gleich lang, aber die Diagonalen sind unterschiedlich lang. Beim Quadrat wären beide gleich lang.",
		points: ["Seiten verglichen", "Diagonalen verglichen"],
		hints: [
			"Lass die Diagonalen einander halbieren, aber verschieden lang.",
			"Lege die kürzere parallele Seite mittig über die längere.",
			"Verschiebe eine Seite seitlich und vermeide gleich lange Nachbarseiten.",
		],
		note: "Ordne Vierecke nach ihren Symmetrieachsen.",
	},
	"fl-1-parallelogramm": {
		house: "Beetgärtnerei",
		topic: "Fläche verschieben",
		hook: "Was ändert sich, wenn du die schräge Ecke versetzt?",
		calls: ["Ecke abtrennen", "Lücke füllen"],
		captions: [
			"Das Parallelogramm hat eine Grundseite von sechs und eine Höhe von drei Einheiten.",
			"Schneide links ein Dreieck entlang der senkrechten Höhe ab.",
			"Setze es rechts wieder an. Das Rechteck ist sechs Einheiten breit und drei hoch. Die Fläche bleibt 18 Flächeneinheiten.",
		],
		transfer:
			"Multipliziere eine Seite mit der zugehörigen senkrechten Höhe. Für eine andere Seite brauchst du die passende andere Höhe. Teile die Fläche durch diese Seite.",
		tip: "Welche Strecke steht senkrecht zur Grundseite?",
		slips: [
			"Die schräge Seite ist länger als die zugehörige Höhe.",
			"Eine Summe von Seitenlängen ergibt keine Fläche.",
		],
		job: "Erkläre, weshalb Schieben die Fläche hier erhält.",
		start: "Das Dreieck",
		sample:
			"Das Dreieck fehlt links und kommt rechts hinzu. Grundseite und Höhe bleiben gleich, also auch ihr Produkt.",
		points: ["Zerlegung erklärt", "Produkt genannt"],
		hints: [
			"Wähle die Länge unten und den senkrechten Abstand.",
			"Stelle den Versatz ein und blende den Schnitt ein.",
			"Setze den Versatz auf 0 und suche Faktoren von zwölf.",
		],
		note: "Grundseite mal senkrechte Höhe ergibt die Fläche.",
	},
	"fl-2-dreieck": {
		house: "Zeltplatz",
		topic: "Dreiecke verdoppeln",
		hook: "Wie viel Stoff braucht die dreieckige Zeltwand?",
		calls: ["Kopie anlegen", "Hälfte markieren"],
		captions: [
			"Die Wand ist sechs Meter breit und drei Meter hoch.",
			"Eine gedrehte Kopie ergänzt die Wand zu einem Parallelogramm mit 18 m².",
			"Eine der beiden gleichen Hälften braucht 9 m² Stoff ohne Nahtzugabe.",
		],
		transfer:
			"Jede Seite kann Grundseite sein. Die passende Höhe ist der senkrechte Abstand der Gegenecke zur Grundgeraden. Bei stumpfen Winkeln kann ihr Fußpunkt außerhalb liegen.",
		tip: "Was entsteht beim Anlegen einer gedrehten Kopie?",
		slips: [
			"Die Lage der Seiten hängt davon ab, wie du das Dreieck drehst.",
			"Die Spitze kann auch über einem Ende der Grundseite liegen.",
		],
		job: "Begründe die Division durch zwei.",
		start: "Die Kopie",
		sample:
			"Die Kopie ist gleich groß. Zusammen ergeben beide 18 m², also hat die Zeltwand 9 m².",
		points: ["Verdopplung dargestellt", "Fläche halbiert"],
		hints: [
			"Gesucht ist eine Höhe, die mit sechs multipliziert vierundzwanzig ergibt.",
			"Lege die Spitze senkrecht über einen Endpunkt.",
			"Schiebe die Spitze über die Grundseite hinaus.",
		],
		note: "Ein Dreieck füllt das halbe Parallelogramm.",
	},
	"fl-3-trapez": {
		house: "Dachdeckerei",
		topic: "Trapeze ergänzen",
		hook: "Wie misst du ein Dach mit ungleichen parallelen Kanten?",
		calls: ["Kopie drehen", "Grundseite messen"],
		captions: [
			"Die parallelen Kanten sind fünf und drei Einheiten lang, ihr Abstand ist zwei.",
			"Lege eine gedrehte Kopie an die Schräge. Zusammen bilden sie ein Parallelogramm.",
			"Die neue Grundseite misst acht Einheiten. Die halbe Fläche beträgt (5 + 3) · 2 : 2 = 8 Flächeneinheiten.",
		],
		transfer:
			"Du kannst auch den Mittelwert der parallelen Seiten mit der Höhe multiplizieren. Suchst du eine Seite, teile die doppelte Fläche durch die Höhe und ziehe die bekannte Seite ab.",
		tip: "Welche Maße bilden die doppelte Fläche?",
		slips: [
			"Die schrägen Seiten brauchst du für diesen Rechenweg nicht.",
			"Dir fehlen der Abstand und die Längen der parallelen Kanten.",
		],
		job: "Leite die Trapezformel aus der Kopie her.",
		start: "Die beiden Trapeze",
		sample:
			"Die beiden Trapeze bilden ein Parallelogramm mit Grundseite a + c und Höhe h. Für ein Trapez halbiere ich das Produkt.",
		points: ["Neue Grundseite beschrieben", "Halbierung erklärt"],
		hints: [
			"Wähle unten sieben, oben drei und den Abstand vier.",
			"Gleiche die Längen von oben und unten an.",
			"Der Mittelwert der parallelen Seiten muss sechs sein.",
		],
		note: "Die mittlere Breite mal Höhe ergibt die Trapezfläche.",
	},
	"fl-4-drachen-raute": {
		house: "Drachenwiese",
		topic: "Diagonalen nutzen",
		hook: "Wie viel Papier füllt den Drachen?",
		calls: ["Leisten zeigen", "Rechteck ergänzen"],
		captions: [
			"Ein Drache passt in ein Rechteck von acht mal vier Einheiten.",
			"Die beiden Leisten schneiden sich rechtwinklig. Sie sind die Diagonalen des Drachens.",
			"Jede der vier kleinen Rechteckflächen ist zur Hälfte gefüllt. Der Drache bedeckt 16 von 32 Flächeneinheiten.",
		],
		transfer:
			"Für Drachen und Rauten gilt A = e · f : 2. Die Raute ist auch ein Parallelogramm, daher geht ebenso Seite mal zugehörige Höhe.",
		tip: "Wie viel vom umgebenden Rechteck ist gefüllt?",
		slips: [
			"Das ist das ganze Rechteck.",
			"Addieren der Längen liefert keine Flächeneinheit.",
		],
		job: "Zeige die Halbierung im umgebenden Rechteck.",
		start: "Jede Ecke",
		sample:
			"Jede Ecke des Rechtecks gehört zu einem kleineren Rechteck, das diagonal halbiert wird. Die vier Hälften ergeben die halbe Gesamtfläche.",
		points: ["Teilrechtecke gefunden", "Flächen verglichen"],
		hints: [
			"Verschiebe den Kreuzungspunkt aus der Mitte.",
			"Zentriere die Leisten und suche ein Produkt von achtundvierzig.",
			"Beide Leisten sind sechs und halbieren einander.",
		],
		note: "Multipliziere die Diagonalen und halbiere.",
	},
	"fl-5-vielecke": {
		house: "Parkettwerk",
		topic: "L-Flächen zerlegen",
		hook: "Wie groß ist die Ecke für das Lesesofa?",
		calls: ["Fläche aufteilen", "Zum Rechteck ergänzen"],
		captions: [
			"Der Raum ist sechs Meter breit und vier Meter tief. Rechts oben fehlt eine Ecke.",
			"Unten liegen 6 · 2 m² und links oben 4 · 2 m². Zusammen sind das 20 m².",
			"Vom ganzen Rechteck mit 24 m² ziehst du die fehlenden 4 m² ab. Das Ergebnis ist wieder 20 m².",
		],
		transfer:
			"Prüfe, dass keine Teilfläche doppelt zählt. Bei einer Hausfront kannst du Rechteck und Giebeldreieck addieren und danach die Fenster abziehen.",
		tip: "Ist die fehlende Ecke schon im großen Rechteck enthalten?",
		slips: [
			"Die Aussparung soll wegfallen.",
			"Das ist die Fläche vor dem Ausschneiden.",
		],
		job: "Zeige zwei Wege zur Fläche des Leseraums.",
		start: "Beim Zerlegen",
		sample:
			"Beim Zerlegen addiere ich 12 und 8. Beim Ergänzen ziehe ich 4 von 24 ab. Beides ergibt 20 m².",
		points: ["Teilflächen addiert", "Lücke abgezogen"],
		hints: [
			"Stelle erst die Außenmaße ein, dann die Aussparung.",
			"Wechsle neben den vier Maßen auch den Rechenweg.",
			"Starte mit 36 m² und entferne 6 m².",
		],
		note: "Zerlegen und Ergänzen führen zur gleichen Fläche.",
	},
	"fl-6-oberflaeche": {
		house: "Verpackerei",
		topic: "Oberflächen",
		hook: "Wie viel Papier braucht eine geschlossene Kiste?",
		calls: ["Vorn und hinten ergänzen", "Seiten ergänzen"],
		captions: [
			"Boden und Deckel sind gleich groß.",
			"Zwei weitere Rechtecke bilden die Vorderseite und die Rückseite.",
			"Das dritte Paar schließt den Quader. Jedes Flächenpaar zählt zweimal.",
		],
		transfer:
			"O = 2 · (a · b + a · c + b · c). Ohne Deckel ziehst du einmal die Deckelfläche ab. Beim Würfel sind alle sechs Flächen gleich groß. Dort gilt O = 6 · a².",
		tip: "Zähle Boden und Seiten getrennt.",
		slips: [
			"Sechs Flächen hat die geschlossene Kiste.",
			"Den Boden brauchst du auch ohne Deckel.",
		],
		job: "Wie viel Pappe braucht eine offene Schachtel mit 4 cm mal 3 cm Boden und 2 cm Höhe?",
		start: "Der Boden hat",
		sample:
			"Der Boden hat 12 cm². Dazu kommen zweimal 8 cm² und zweimal 6 cm². Das ergibt 40 cm² ohne Klebelaschen.",
		points: ["Boden einmal", "Vier Wände"],
		hints: [
			"Vergleiche alle drei Maße.",
			"Teile die Oberfläche durch sechs.",
			"Probiere als Länge 7 cm und als Breite 2 cm.",
		],
		note: "Drei Flächenpaare bilden die Oberfläche.",
	},
	"rg-1-rauminhalt": {
		house: "Frachtlager",
		topic: "Raum auslegen",
		hook: "Wie viele kleine Kisten passen hinein?",
		calls: ["Eine Schicht bauen", "Schichten stapeln"],
		captions: [
			"Auf dem Boden liegen drei Kisten nebeneinander.",
			"Zwei Reihen zu drei Kisten ergeben sechs Kisten pro Schicht.",
			"Drei Schichten ergeben 18 Kisten. Die hinteren und unteren Kisten zählen mit.",
		],
		transfer:
			"Das Volumen misst den Rauminhalt. Lege lückenlos mit gleichen Würfeln aus. Zähle je Richtung, wie viele Kanten hineinpassen. An eine 9 cm lange Kistenkante passen drei Würfel mit je 3 cm Kantenlänge. Jeder dieser kleinen Würfel hat ein Volumen von 3 · 3 · 3 = 27 cm³.",
		tip: "Wähle für einen Raum einen handlichen Einheitswürfel.",
		slips: [
			"Mit Zentimeterwürfeln bräuchtest du sehr große Zahlen.",
			"Quadratmeter messen nur eine Fläche.",
		],
		job: "Wie zählst du 3 · 2 · 3 Zentimeterwürfel?",
		start: "In jeder Schicht",
		sample:
			"In jeder Schicht liegen sechs Würfel. Drei Schichten ergeben 18 Würfel, also 18 cm³.",
		points: ["Schicht gezählt", "Höhe berücksichtigt"],
		hints: [
			"Wähle cm³ und fülle fünf Schichten.",
			"Drei gleiche Kanten ergeben einen Würfel.",
			"Probiere sechs Würfel je Schicht.",
		],
		note: "Zähle auch verdeckte Würfel.",
	},
	"rg-2-raumeinheiten": {
		house: "Wasserturm",
		topic: "Raumeinheiten",
		hook: "Wie viele Zentimeterwürfel füllen einen Liter?",
		calls: ["Fläche auslegen", "Zehn Schichten stapeln"],
		captions: [
			"Eine Reihe ist 1 dm lang und enthält zehn Zentimeterwürfel.",
			"Zehn Reihen bilden eine Schicht mit 100 Würfeln.",
			"10 · 10 · 10 = 1000. Ein Kubikdezimeter enthält 1000 Kubikzentimeter.",
		],
		transfer:
			"Von m³ zu dm³ zu cm³ zu mm³ multiplizierst du je Schritt mit 1000. Rückwärts teilst du. 1 dm³ = 1 l und 1 cm³ = 1 ml. 2 cm³ 35 mm³ sind 2035 mm³ oder 2,035 cm³.",
		tip: "Wie viele Richtungen hat ein Würfel?",
		slips: [
			"Hundert Würfel füllen erst eine Schicht.",
			"Zehn Würfel ergeben nur eine Reihe.",
		],
		job: "Wie viele Milliliter sind 2,5 l? Begründe am Würfel.",
		start: "Ein Liter entspricht",
		sample:
			"Ein Liter entspricht einem Kubikdezimeter mit 1000 Zentimeterwürfeln. Jeder steht für 1 ml. Also sind 2,5 l genau 2500 ml.",
		points: ["Einheiten verbunden", "Faktor erklärt"],
		hints: [
			"Gehe eine Stufe zur kleineren Einheit.",
			"Liter sind Kubikdezimeter, Milliliter Kubikzentimeter.",
			"Wähle m³ als Ausgangseinheit.",
		],
		note: "Tausend Würfel je Stufe.",
	},
	"rg-3-quader-volumen": {
		house: "Aquarium",
		topic: "Volumen berechnen",
		hook: "Wie viel Wasser braucht das Becken?",
		calls: ["Einen Dezimeter füllen", "Ganz füllen"],
		captions: [
			"Das Becken hat innen 4 dm Länge und 2 dm Breite.",
			"Die Grundfläche hat 8 dm². Eine Wasserschicht von 1 dm Höhe fasst 8 l.",
			"Bei 3 dm Höhe ist das Becken voll. 3 · 8 dm³ ergeben 24 l.",
		],
		transfer:
			"Gleiche erst die Einheiten an. V = a · b · h = G · h. Für den Würfel gilt V = a³. Füllst du nur ein Viertel ein, teile das Fassungsvermögen durch vier.",
		tip: "Wie oft passt die Grundschicht in die Höhe?",
		slips: [
			"Addieren verbindet hier Fläche und Länge nicht sinnvoll.",
			"Die Höhe bringt eine dritte Richtung hinzu. Prüfe die Einheit.",
		],
		job: "Wie viel Wasser ist in einem halb vollen Becken von 40 cm mal 2 dm mal 3 dm?",
		start: "Ich rechne in Dezimetern",
		sample:
			"40 cm sind 4 dm. Das Becken fasst 4 · 2 · 3 = 24 Liter. Die Hälfte sind 12 Liter.",
		points: ["Maße umgerechnet", "Füllstand beachtet"],
		hints: [
			"Das Fassungsvermögen ist das ganze Becken.",
			"Ein Meter sind zehn Dezimeter.",
			"Wähle 50 %, also die Hälfte.",
		],
		note: "Grundfläche mal Höhe.",
	},
	"rg-4-zusammengesetzte-koerper": {
		house: "Freibad",
		topic: "Volumen zerlegen",
		hook: "Was fehlt diesem Stufenbau zum ganzen Block?",
		calls: ["Eine Ecke entfernen", "Anders zerlegen"],
		captions: [
			"Der große Block misst vier mal zwei mal zwei Einheiten.",
			"Oben fehlen 2 · 2 · 1 = 4 Würfel. Es bleiben 16 − 4 = 12.",
			"Unten liegen acht Würfel, darüber vier. Beide Wege ergeben zwölf.",
		],
		transfer:
			"Zerlege in Quader ohne Überschneidung oder ergänze und subtrahiere die Lücke. Bei Becken mit zwei Tiefen berechne jeden Abschnitt getrennt. Füllzeit ist Wassermenge geteilt durch Menge pro Stunde.",
		tip: "Berechne die Rauminhalte vor dem Abziehen.",
		slips: [
			"Das Stück wird entfernt. Das Ergebnis muss kleiner sein.",
			"Du hast erst Kantenlängen abgezogen. So entsteht ein anderer Körper.",
		],
		job: "Vom Block mit 16 Würfeln fehlen oben vier. Erkläre beide Rechenwege.",
		start: "Am ganzen Block",
		sample:
			"Am ganzen Block fehlen vier der 16 Würfel. Oder ich addiere die zwei Schichten mit acht und vier Würfeln. Beide Wege ergeben zwölf.",
		points: ["Abgezogen", "Addiert"],
		hints: [
			"Stelle auch die Tiefe t ein.",
			"Wechsle die Rechenart und prüfe a und t.",
			"Suche eine Grundfläche von 15 m² bei t = 2 m.",
		],
		note: "Addiere ohne Überlappung.",
	},
	"tg-1-terme-aufstellen": {
		house: "Modellbau",
		topic: "Muster als Term",
		hook: "Wie viele Hölzchen braucht die nächste Hausreihe?",
		calls: ["Quadrat anfügen", "Regel entdecken"],
		captions: [
			"Für ein Quadrat brauchst du vier Hölzchen.",
			"Das zweite Quadrat teilt eine Seite mit dem ersten. Drei Hölzchen kommen hinzu.",
			"Beim dritten sind es zehn. Jedes Quadrat liefert drei Hölzchen, einmal brauchst du die Startkante.",
		],
		transfer:
			"Ein Term verbindet Zahlen und Variablen durch Rechenzeichen. Für n Quadrate gilt T(n) = 3 · n + 1. Bei Preisen trennst du genauso die Kosten pro Stück vom einmaligen Grundpreis.",
		tip: "Welcher Betrag fällt nur einmal an?",
		slips: [
			"Dann würde jedes Paket eigenen Versand kosten.",
			"Die Stückzahl gehört zum Paketpreis.",
		],
		job: "Begründe den Term für die Quadratkette.",
		start: "Am Anfang",
		sample:
			"Am Anfang steht eine Kante. Jedes Quadrat ergänzt drei Kanten. Für n Quadrate brauche ich 1 + 3 · n.",
		points: ["Startkante erklärt", "Veränderung benannt"],
		hints: [
			"Ziehe die Startkante ab und teile durch drei.",
			"Ein Dreieck fügt zwei Hölzchen an die Startkante an.",
			"Ziehe fünf Euro ab. Jeder Besuch kostet zwei Euro.",
		],
		note: "Trenne den festen Teil vom Zuwachs.",
	},
	"tg-2-darstellungen": {
		house: "Tabellenbüro",
		topic: "Wertetabellen lesen",
		hook: "Welcher Term steckt hinter der Zahlenreihe?",
		calls: ["Zuwachs suchen", "Anfang finden"],
		captions: [
			"Oben stehen die Eingaben, unten die Ergebnisse.",
			"Unten geht es bei jedem Schritt um drei weiter. Der Faktor vor x ist 3.",
			"Bei x = 0 steht unten 4. Für dieses lineare Muster gilt T(x) = 3 · x + 4.",
		],
		transfer:
			"Setze zur Probe eine Zahl ein. Bei x = 2 ergibt sich 6 + 4 = 10. Jedes Wertepaar liefert einen Punkt (x ∣ T(x)) im Graphen.",
		tip: "Welcher Wert steht bei 0?",
		slips: [
			"Dann würde die Reihe bei drei beginnen.",
			"Damit wächst die Reihe nur um eins.",
		],
		job: "Beschreibe eine Tabelle mit der Regel 2 · x + 3.",
		start: "Bei 0",
		sample:
			"Bei 0 beginne ich mit drei. Für jeden Schritt nach rechts kommen zwei dazu. Bei zwei steht sieben.",
		points: ["Anfangswert genannt", "Schrittweite erklärt"],
		hints: [
			"Der Faktor ist zwei, der Startwert drei.",
			"Die halbe Schrittweite schreibst du als 0,5.",
			"Ziehe zuerst den Startwert von zehn ab.",
		],
		note: "Lies Startwert und Zuwachs getrennt ab.",
	},
	"tg-3-termwerte": {
		house: "Zahlenarchiv",
		topic: "Erlaubte Werte",
		hook: "Darf eine negative Zahl in das freie Feld?",
		calls: ["Grundmenge wechseln", "Wert einsetzen"],
		captions: [
			"Der Term lautet 3 − x. In den natürlichen Zahlen ist −2 nicht zugelassen.",
			"Die ganzen Zahlen ℤ enthalten −2. Jetzt darfst du einsetzen.",
			"Setze die negative Zahl in Klammern. Aus 3 − (−2) wird 3 + 2 = 5.",
		],
		transfer:
			"Die Grundmenge gibt die möglichen Eingaben vor. Für eine positive Personenzahl wählst du ℕ. ℚ enthält auch Brüche wie 1,5. Achte zusätzlich auf verbotene Rechnungen wie eine Division durch 0.",
		tip: "Was bewirkt das Minus vor der Klammer?",
		slips: [
			"Du hast zwei abgezogen, obwohl du eine negative Zahl abziehst.",
			"Die drei am Anfang ist positiv.",
		],
		job: "Erkläre den Unterschied zwischen ℤ und ℚ am Beispiel 1,5.",
		start: "Die Zahl 1,5",
		sample:
			"Die Zahl 1,5 liegt zwischen zwei ganzen Zahlen. Als 3/2 gehört sie zu ℚ, aber nicht zu ℤ.",
		points: ["Ganze Zahlen geprüft", "Bruch angegeben"],
		hints: [
			"Wähle ℕ und setze drei in den ersten Term ein.",
			"Für negative ganze Zahlen brauchst du hier ℤ.",
			"Wähle eine Menge, die auch Brüche enthält.",
		],
		note: "Prüfe die Grundmenge vor dem Einsetzen.",
	},
	"tg-4-aequivalenz": {
		house: "Paketlager",
		topic: "Terme vergleichen",
		hook: "Kannst du die beiden Kisten anders sortieren?",
		calls: ["Kisten öffnen", "Inhalt bündeln"],
		captions: [
			"In jeder der beiden Kisten liegen ein Beutel mit x Steinen und zwei einzelne Steine.",
			"Öffne beide Kisten. Du siehst zwei gleiche Beutel und zweimal zwei Steine.",
			"Zusammen sind es 2 · x + 4. Das gilt für jeden möglichen Beutelinhalt.",
		],
		transfer:
			"Fasse gleiche Teile zusammen, etwa 3 · x + 2 · x = 5 · x. Äquivalente Terme stimmen bei jeder zulässigen Einsetzung überein. Ein gleicher Wert allein reicht als Beweis nicht. Ein Gegenbeispiel widerlegt die Äquivalenz.",
		tip: "Verteile den Faktor auf jede Zahl in der Klammer.",
		slips: [
			"Auch die zwei wird mit drei multipliziert.",
			"Zwei einzelne Steine sind keine zwei Beutel.",
		],
		job: "Widerlege die Gleichwertigkeit von x + x und x · x.",
		start: "Ich setze",
		sample: "Ich setze drei ein. Ich erhalte sechs und neun. Ein Gegenbeispiel reicht.",
		points: ["Gleiche Zahl eingesetzt", "Ergebnisse verglichen"],
		hints: [
			"Suche die Stelle, an der der größere Faktor den kleineren Start ausgleicht.",
			"Versuche eine ganze Zahl links von 0.",
			"Setze die Klammer gleich 0.",
		],
		note: "Ein Gegenbeispiel genügt zum Widerlegen.",
	},
	"tg-5-gleichungen-strategien": {
		house: "Rätselhaus",
		topic: "Lösungen suchen",
		hook: "Welche Zahl trifft das Ziel 13?",
		calls: ["Drei testen", "Vier testen"],
		captions: [
			"Gesucht ist x mit 3 · x + 1 = 13.",
			"Für drei erhältst du zehn. Es fehlen noch drei.",
			"Ein Schritt mehr bei x erhöht den Wert um drei. Für vier ergibt sich 13. Beide Seiten stimmen überein.",
		],
		transfer:
			"Du kannst auch rückwärts rechnen. Ziehe zuerst eins von dreizehn ab und teile den Rest durch drei. Prüfe jede gefundene Lösung durch Einsetzen.",
		tip: "Was passiert in der Beschreibung zuerst mit der Zahl?",
		slips: [
			"Hier würdest du vor dem Halbieren drei abziehen.",
			"Du hast verdoppelt statt halbiert.",
		],
		job: "Erkläre, wie du die gesuchte Zahl rückwärts findest.",
		start: "Vom Ziel",
		sample:
			"Vom Ziel dreizehn ziehe ich eins ab und teile zwölf durch drei. Die Probe 3 · 4 + 1 = 13 stimmt.",
		points: ["Reihenfolge umgekehrt", "Probe gemacht"],
		hints: [
			"Ein Schritt verändert die linke Seite um drei.",
			"Gehe vom Ziel zuerst sieben zurück.",
			"Ziehe sechs ab und teile den Rest durch vier.",
		],
		note: "Eine Lösung macht die Gleichung wahr.",
	},
	"tg-6-aequivalenzumformungen": {
		house: "Wiegehaus",
		topic: "Gleichgewicht halten",
		hook: "Wie findest du das Gewicht eines Beutels?",
		calls: ["Gleich viel wegnehmen", "Beide Seiten teilen"],
		captions: [
			"Zwei gleiche Beutel und zwei einzelne Gewichte wiegen zusammen acht Einheiten.",
			"Nimm auf beiden Seiten zwei Einheiten weg. Die Waage bleibt im Gleichgewicht.",
			"Halbiere beide Seiten. Ein Beutel wiegt drei Einheiten.",
		],
		transfer:
			"Gleiche Umformungen auf beiden Seiten erhalten die Lösungsmenge, wenn du sie rückgängig machen kannst. Teile nie durch 0. Prüfe zum Schluss die Grundmenge.",
		tip: "Gehört der Quotient zu den natürlichen Zahlen?",
		slips: [
			"Die Rechnung stimmt, aber 3,5 ist keine natürliche Zahl.",
			"Setze drei ein. Das Doppelte ergibt nur sechs.",
		],
		job: "Beschreibe beide Schritte der Waage.",
		start: "Zuerst entferne",
		sample:
			"Zuerst entferne ich auf jeder Seite zwei. Dann halbiere ich beide Seiten. Ein Beutel wiegt drei Einheiten.",
		points: ["Beide Seiten geändert", "Ergebnis geprüft"],
		hints: [
			"Ziehe links und rechts fünf ab.",
			"Wähle ganze Zahlen und teile beide Seiten durch drei.",
			"Prüfe nach dem Teilen, ob der Quotient ganz ist.",
		],
		note: "Gleiche umkehrbare Schritte erhalten die Lösungen.",
	},
	"tg-7-sachaufgaben": {
		house: "Kinokasse",
		topic: "Eine Rechnung prüfen",
		hook: "Wie viele Eintrittskarten passen ins Budget?",
		calls: ["Gebühr abziehen", "Karten zählen"],
		captions: [
			"Du hast 22 €. Die Buchung kostet einmalig 2 €. Jede Karte kostet 5 €.",
			"Ziehe die Gebühr genau einmal ab. Für Karten bleiben 20 €.",
			"Vier Karten und die Gebühr kosten zusammen 22 €. Die Probe passt.",
		],
		transfer:
			"Lege fest, wofür x steht. Stelle die Gleichung auf, löse und prüfe sie. Ergibt eine genaue Abrechnung eine halbe Eintrittskarte, kontrolliere die Daten. Runden kann den Fehler verdecken.",
		tip: "Lässt sich eine Person teilen?",
		slips: [
			"Durch Aufrunden veränderst du die Rechnung.",
			"Auch Abrunden macht die Rechnung ungenau.",
		],
		job: "Formuliere die Gleichung zur Kinokasse und prüfe die Lösung.",
		start: "Für x Karten",
		sample:
			"Für x Karten gilt 5 · x + 2 = 22. Vier Karten kosten 20 €. Mit Gebühr stimmt der Preis.",
		points: ["Gleichung aufgestellt", "Preis geprüft"],
		hints: [
			"Stelle die einmalige Gebühr auf 0.",
			"Prüfe, ob nach dem Teilen ein Rest bleibt.",
			"Die Gebühr zählt einmal, der Kartenpreis pro Person.",
		],
		note: "Prüfe die Lösung in der Geschichte.",
	},
	"dp-1-zuordnungen": {
		house: "Quellhaus",
		topic: "Füllkurven lesen",
		hook: "Warum wird die Kurve beim Füllen flacher?",
		calls: ["Engen Teil füllen", "Breiten Teil füllen"],
		captions: [
			"Wasser fließt gleichmäßig in das leere Gefäß. Rechts zeigt die Kurve die Höhe im Lauf der Zeit.",
			"Unten ist das Gefäß schmal. Schon wenig Wasser lässt den Pegel schnell steigen.",
			"Oben verteilt sich dieselbe Menge auf mehr Fläche. Der Graph knickt ab und steigt langsamer.",
		],
		transfer:
			"Lies die Zeit waagrecht und die Höhe senkrecht. In einem geraden Rohr mit gleichem Querschnitt steigt die Höhe bei gleichmäßigem Zufluss in gleichen Schritten.",
		tip: "Wo braucht ein Zentimeter Höhe mehr Wasser?",
		slips: [
			"Unten ist weniger Platz. Dort steigt das Wasser zuerst schneller.",
			"Die Breite des Gefäßes ändert sich am Übergang.",
		],
		job: "Beschreibe den Graphen eines Gefäßes mit engem Hals.",
		start: "Im breiten Teil",
		sample:
			"Im breiten Teil steigt das Wasser langsam. Im engen Hals wird die Kurve steiler.",
		points: ["Breite beschrieben", "Steigung zugeordnet"],
		hints: [
			"Bewege die Zeit im geraden Rohr bis ans Ende.",
			"Bei breitem Boden erreichst du die Engstelle spät.",
			"Beim engen Boden erreichst du die breite Stelle früh.",
		],
		note: "Die Steigung zeigt, wie schnell die Höhe zunimmt.",
	},
	"dp-2-erkennen": {
		house: "Papierladen",
		topic: "Quotienten prüfen",
		hook: "Bleibt der Preis pro Heft gleich?",
		calls: ["Preise vergleichen", "Grundgebühr ergänzen"],
		captions: [
			"Ein Heft kostet 2 €. Zwei Hefte kosten 4 €.",
			"Auch bei drei Heften bleibt der Quotient Preis durch Anzahl gleich zwei. Die Gerade beginnt im Ursprung.",
			"Mit einem Euro Verpackung kostet ein Heft 3 €, zwei kosten 5 €. Der Stückpreis einschließlich Verpackung ändert sich.",
		],
		transfer:
			"Bei direkter Proportionalität gilt y = k · x. Alle Quotienten y : x für x ungleich 0 stimmen überein. Der Graph verläuft auf einer Ursprungshalbgeraden.",
		tip: "Was passiert bei doppelter Menge?",
		slips: [
			"Doppeltes Alter bedeutet nicht doppelte Körpergröße.",
			"Die Grundgebühr zahlst du nur einmal.",
		],
		job: "Widerlege direkte Proportionalität beim Verpackungspreis.",
		start: "Für ein Heft",
		sample:
			"Für ein Heft zahle ich 3 €. Zwei kosten 5 € und damit weniger als das Doppelte.",
		points: ["Zwei Paare angegeben", "Verdopplung geprüft"],
		hints: [
			"Wähle den Faktor und setze den festen Betrag auf 0.",
			"Wähle einen festen Betrag über 0.",
			"Teile den Zielwert durch den Preis für eine Einheit.",
		],
		note: "Bei direkter Proportionalität bleibt der Quotient gleich.",
	},
	"dp-3-dreisatz": {
		house: "Obststand",
		topic: "Über eins rechnen",
		hook: "Was kosten fünf Kilogramm Äpfel?",
		calls: ["Auf eins teilen", "Auf fünf erhöhen"],
		captions: [
			"Drei Kilogramm Äpfel kosten 6 €.",
			"Teile Menge und Preis durch drei. Ein Kilogramm kostet 2 €.",
			"Multipliziere beide Werte mit fünf. Fünf Kilogramm kosten 10 €.",
		],
		transfer:
			"Beim Dreisatz führst du links und rechts dieselbe Rechnung aus. Als Verhältnisgleichung schreibst du Preis durch Menge auf beiden Seiten gleich, etwa x : 5 = 6 : 3.",
		tip: "Was kostet genau ein Heft?",
		slips: [
			"Das wäre der Preis für acht Hefte.",
			"Prüfe den Preis pro Heft. Er liegt unter zwei Euro.",
		],
		job: "Erkläre den Weg über ein Kilogramm.",
		start: "Ich teile",
		sample:
			"Ich teile sechs Euro durch drei. Für fünf Kilogramm rechne ich fünfmal zwei Euro, also zehn Euro.",
		points: ["Einzelpreis bestimmt", "Mit gesuchter Menge multipliziert"],
		hints: [
			"Teile den Preis erst durch fünf.",
			"Stelle die gesuchte Menge auf eins.",
			"Verdopple die Menge, der Einzelpreis bleibt gleich.",
		],
		note: "Rechne erst auf eine Einheit zurück.",
	},
	"dp-4-prozent-begriffe": {
		house: "Umfragebüro",
		topic: "Prozent verstehen",
		hook: "Was bedeutet ein Viertel von zwanzig Stimmen?",
		calls: ["Stimmen markieren", "In Prozent lesen"],
		captions: [
			"Alle zwanzig Stimmen zusammen bilden den Grundwert G.",
			"Fünf Stimmen sind der Prozentwert W. Das ist der ausgewählte Teil.",
			"Fünf von zwanzig sind ein Viertel. Auf hundert umgerechnet sind das 25 %. Der Prozentsatz beschreibt den Anteil.",
		],
		transfer:
			"Der Grundwert entspricht immer 100 %. Für 1 % teilst du ihn durch hundert. Prozentwert und Grundwert haben dieselbe Einheit.",
		tip: "Welche Zahl steht für alle Kinder zusammen?",
		slips: [
			"Das ist die Teilgruppe, also der Prozentwert.",
			"Das ist der Prozentsatz.",
		],
		job: "Benenne die drei Größen bei fünf von zwanzig Stimmen.",
		start: "Der Grundwert",
		sample:
			"Der Grundwert sind zwanzig Stimmen. Fünf Stimmen sind der Prozentwert. Der Prozentsatz ist 25 %.",
		points: ["Ganzes und Teil benannt", "Prozentsatz angegeben"],
		hints: [
			"Stelle zuerst den Grundwert ein, dann die Prozentangabe.",
			"Die Hälfte entspricht fünfzig Prozent.",
			"Wann umfasst der Teil das Ganze?",
		],
		note: "Prozent bedeutet von hundert.",
	},
	"dp-5-prozent-rechnen": {
		house: "Sternwarte",
		topic: "Mit Prozent rechnen",
		hook: "Wie teuer war das Fernrohr vor dem Rabatt?",
		calls: ["Auf ein Viertel gehen", "Ganzen Preis finden"],
		captions: [
			"Das Fernrohr kostet nach dem Rabatt noch 60 €. Das sind 75 % des alten Preises.",
			"Drei Viertel kosten 60 €. Ein Viertel entspricht 20 €.",
			"Vier Viertel ergeben 80 €. Das ist der ursprüngliche Preis.",
		],
		transfer:
			"Es gilt W : G = p : 100. Für den Prozentwert multiplizierst du G mit p und teilst durch hundert. Für den Prozentsatz teilst du W durch G und multiplizierst mit hundert. Den Grundwert erhältst du aus W · 100 : p für p ungleich 0.",
		tip: "Welcher Preis entspricht einem Prozent?",
		slips: [
			"Hier hast du einen Teil der gegebenen Summe gesucht.",
			"Ergänze von dreißig auf hundert Prozent, nicht um dreißig Euro.",
		],
		job: "Prüfe den alten Preis mit einer zweiten Rechnung.",
		start: "Von achtzig",
		sample:
			"Von achtzig Euro berechne ich drei Viertel. Das sind sechzig Euro, also stimmt der Ausgangspreis.",
		points: ["Ganzen Preis genannt", "Mit Anteil geprüft"],
		hints: [
			"Ein Viertel ist ein guter Kontrollwert.",
			"Gehe von zwanzig auf hundert Prozent.",
			"Teile den Teilbetrag durch den Gesamtbetrag und rechne in Prozent um.",
		],
		note: "Kläre zuerst, welche Größe gesucht ist.",
	},
};
