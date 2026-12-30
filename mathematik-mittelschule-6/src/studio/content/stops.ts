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
		house: "Fischmarkt",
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
			"Nach rechts folgen Zehntel, Hundertstel, Tausendstel. 2,304 = 2304/1000. Vergleiche von links. 2,310 ist größer als 2,304, weil ein Hundertstel mehr zählt als vier Tausendstel.",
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
	"rz-9-darstellungen": {
		house: "Segelschule",
		topic: "Hundertstel sehen",
		hook: "Wie voll ist der Segelkurs?",
		calls: ["Zwei Fünftel buchen", "Hundertstel zählen"],
		captions: [
			"Jeder der fünf Streifen enthält 20 Plätze. Noch sind alle frei.",
			"Zwei von fünf gleichen Streifen sind blau. Das sind 2/5 der Plätze.",
			"2/5 = 40/100 = 0,4 = 40 %. Prozent heißt von hundert.",
		],
		transfer:
			"Erweitere auf Hundertstel oder teile den Zähler durch den Nenner. 3 : 8 = 0,375 = 37,5 %. Zurück geht es über den Bruch, etwa 96/100 = 24/25.",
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
			"Wähle einen gemeinsamen Nenner, möglichst den kleinsten. Addiere oder subtrahiere die Zähler. 5/6 − 1/2 = 2/6 = 1/3. Wandle gemischte Zahlen vorher in unechte Brüche um.",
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
	"rz-16-dezimal-multiplizieren": {
		house: "Tuchladen",
		topic: "Komma beim Rechnen",
		hook: "Wie groß ist das blaue Stück Segeltuch?",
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
	"rz-19-sachaufgaben": {
		house: "Hafencafé",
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
	"br-durch-natuerliche-zahl": {
		house: "Trinkbrunnen",
		topic: "Brüche aufteilen",
		hook: "Wie teilst du einen halben Liter auf vier Becher?",
		calls: ["Auf zwei verteilen", "Vier Becher nehmen"],
		captions: [
			"Der Krug enthält einen halben Liter.",
			"Die Hälfte einer Hälfte ist ein Viertel. Jeder Becher enthält 1/4 l.",
			"Vier gleiche Portionen ergeben je 1/8 l. Der Nenner wächst, die Portion schrumpft.",
		],
		transfer:
			"Bei der Division durch eine positive natürliche Zahl bleibt der Zähler zunächst gleich. Multipliziere den Nenner mit dem Teiler und kürze. 3/5 : 6 = 3/30 = 1/10. Die Malprobe ergibt wieder 3/5.",
		tip: "Wird die Portion größer oder kleiner?",
		slips: [
			"Du hast die ganze Menge dreimal genommen.",
			"Teile jedes Viertel in drei Teile. So entstehen Zwölftel.",
		],
		job: "Teile 6/7 l auf drei Personen und prüfe dein Ergebnis.",
		start: "Eine Person erhält",
		sample:
			"6/7 l : 3 = 6/21 l = 2/7 l. Drei Portionen zu je 2/7 l ergeben wieder 6/7 l.",
		points: ["Gekürzt", "Malprobe"],
		hints: [
			"Verteile die drei Viertel gleichmäßig.",
			"Sechs Siebtel lassen sich in drei Paare aufteilen.",
			"Viermal dein Ergebnis muss eine Hälfte ergeben.",
		],
		note: "Teilen verkleinert die Portion.",
	},
	"br-rechenregeln-runden": {
		house: "Paketstation",
		topic: "Reihenfolge und Runden",
		hook: "Worauf wirkt die Klammer?",
		calls: ["Päckchen bündeln", "Klammer setzen"],
		captions: [
			"Ein Paket wiegt 0,5 kg, drei Päckchen je 0,25 kg.",
			"Erst mal, dann plus. 0,5 + 3 · 0,25 = 1,25.",
			"Jetzt ist es eine andere Rechnung. (0,5 + 3) · 0,25 = 0,875, gerundet 0,88.",
		],
		transfer:
			"Klammern vor Punkt vor Strich. Bei reinen Summen oder Produkten darfst du vertauschen und umgruppieren. Nutze 0,25 als Viertel. Runde erst am Schluss. Ab 5 an der nächsten Stelle rundest du auf.",
		tip: "Welche Rechnung muss ohne Klammer zuerst passieren?",
		slips: [
			"Für dieses Ergebnis bräuchtest du eine Klammer um die Summe.",
			"Drei Viertel sind weniger als eins. Schätze die Summe.",
		],
		job: "Zeige, wie Klammern den Wert von 1 + 2 · 0,5 ändern.",
		start: "Ohne Klammer",
		sample:
			"Ohne Klammer erhalte ich 1 + 1 = 2. Mit (1 + 2) · 0,5 halbiere ich die ganze Summe und erhalte 1,5.",
		points: ["Beide Terme", "Reihenfolge erklärt"],
		hints: [
			"Stelle zuerst die Rechenart ohne Klammern ein.",
			"Die dritte Nachkommastelle entscheidet.",
			"Halbiere die ganze Summe.",
		],
		note: "Klammern vor Punkt vor Strich.",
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
		house: "Pegelhaus",
		topic: "Skalen lesen",
		hook: "Wo legt die Fähre auf der Skala an?",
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
	"rz-zustandsaenderungen": {
		house: "Kühlhaus",
		topic: "Temperatur ändern",
		hook: "Überquert der Pfeil die Null?",
		calls: ["Um drei Grad wärmer", "Um zwei Grad kälter"],
		captions: [
			"Im Kühlhaus sind es −2 °C.",
			"Der Pfeil führt drei Schritte nach rechts zu 1 °C.",
			"Von 1 °C aus geht es nach links zu −1 °C.",
		],
		transfer:
			"Zustand und Änderung sind verschieden. Starte beim Zustand, auch wenn er negativ ist. Bei einer Einzahlung gehst du nach rechts, bei einer Auszahlung nach links. −1,50 € + 2,00 € = 0,50 €.",
		tip: "Gehe zunächst bis zur Null. Wie viel bleibt vom Anstieg?",
		slips: [
			"Nach links würdest du gehen, wenn es kälter würde.",
			"Bis 0 brauchst du schon 1,5 Grad.",
		],
		job: "Erfinde eine Kontogeschichte zu −2,50 € + 4,20 € und löse sie.",
		start: "Mein Konto steht bei",
		sample:
			"Mein Konto steht bei −2,50 €. Ich zahle 4,20 € ein. Nach 2,50 € ist die Schuld weg, es bleiben 1,70 € Guthaben.",
		points: ["Start und Richtung", "Endstand erklärt"],
		hints: [
			"Wähle Zunehmen und starte unter 0.",
			"Gehe vom positiven Wert nach links.",
			"Die Gegenrichtung macht die Änderung rückgängig.",
		],
		note: "Die Pfeilrichtung zeigt die Änderung.",
	},
	"rz-wiederholte-aenderung": {
		house: "Tauchturm",
		topic: "Gleiche Schritte",
		hook: "Wie weit sinkt die Tauchglocke?",
		calls: ["Einen Meter sinken", "Dreimal so weit"],
		captions: [
			"Die Tauchglocke startet auf Höhe 0.",
			"Ein Pfeil nach links steht für eine Änderung um −1 m.",
			"Drei gleiche Pfeile ergeben −3 m. Geteilt durch 3 erhältst du wieder −1 m.",
		],
		transfer:
			"Wiederhole den Schritt so oft wie angegeben. −0,5 · 4 = −2. Die Umkehrung −2 : 4 = −0,5 gibt den einzelnen Schritt. Addiere die Gesamtänderung zum Anfangswert.",
		tip: "In welche Richtung zeigen alle Pfeile?",
		slips: [
			"Vier negative Schritte enden links von 0.",
			"Du hast einen Schritt geteilt. Gesucht sind vier Schritte zusammen.",
		],
		job: "Erkläre drei Abkühlungen um je 1,5 Grad bei 5 °C Start.",
		start: "Jeder Pfeil",
		sample:
			"Jeder Pfeil zeigt 1,5 nach links. Zusammen ergibt das −4,5 Grad. Von 5 °C bleiben 0,5 °C.",
		points: ["Gesamtänderung", "Endstand"],
		hints: [
			"Wähle einen negativen Dreiviertelschritt.",
			"Der Startwert der Änderung trägt ein Minus.",
			"Sechs halbe Schritte ergeben drei ganze.",
		],
		note: "Teilen macht gleiche Schritte rückgängig.",
	},
	"ge-5-vierecke": {
		house: "Fensterbau",
		topic: "Vierecke ordnen",
		hook: "Bleibt dieses Fenster beim Schieben ein Rechteck?",
		calls: ["Fenster verbreitern", "Oberkante schieben"],
		captions: [
			"Das Quadrat hat vier gleich lange Seiten und vier rechte Winkel.",
			"Das Rechteck behält die rechten Winkel. Die Seiten sind jetzt verschieden lang.",
			"Das Parallelogramm hat noch zwei Paare paralleler Seiten, aber keine rechten Winkel mehr.",
		],
		transfer:
			"Ein Quadrat ist Rechteck und Raute zugleich. Jede Raute hat vier gleich lange Seiten. Beim Drachen sind je zwei Nachbarseiten gleich lang. Ein Trapez hat mindestens ein paralleles Seitenpaar. Prüfe auch Spiegelachsen.",
		tip: "Welche Winkel sind bei beiden Figuren vorgeschrieben?",
		slips: [
			"Ein langes schmales Rechteck hat keine vier gleich langen Seiten.",
			"Bei einer schiefen Raute sind die Winkel nicht recht.",
		],
		job: "Begründe, warum ein Quadrat ein besonderes Parallelogramm ist.",
		start: "Die Gegenseiten",
		sample:
			"Die Gegenseiten sind paarweise parallel. Zusätzlich hat ein Quadrat vier rechte Winkel und vier gleich lange Seiten.",
		points: ["Parallele Seiten", "Besondere Merkmale"],
		hints: [
			"Breite und Höhe gleich, ohne Verschiebung.",
			"Verschiebe die ganze Oberkante gleich weit.",
			"Eine schräge Seite soll genauso lang sein wie die Grundseite.",
		],
		note: "Jedes Quadrat ist auch ein Rechteck.",
	},
	"ge-3-kreis": {
		house: "Rundkai",
		topic: "Radius und Durchmesser",
		hook: "Wie weit ist es quer durch das Becken?",
		calls: ["Vom Zentrum zum Rand", "Zum anderen Rand"],
		captions: [
			"Alle Punkte der Kreislinie sind gleich weit von M entfernt.",
			"Die Strecke vom Mittelpunkt M zum Rand ist ein Radius r.",
			"Zwei Radien in gerader Linie ergeben einen Durchmesser d. Er geht durch M.",
		],
		transfer:
			"Zeichne mit dem Zirkel um M. Die Öffnung ist r. Es gilt d = 2 · r. Ist der Abstand eines Punktes zu M kleiner als r, liegt er innen. Bei größerem Abstand liegt er außen.",
		tip: "Wie viele Radien passen auf den Durchmesser?",
		slips: [
			"Verdoppeln führt vom Radius zum Durchmesser.",
			"Vom Mittelpunkt zum Rand gehst du nur die halbe Strecke.",
		],
		job: "Beschreibe die Lage eines Punktes 4 cm von M bei d = 6 cm.",
		start: "Der Radius ist",
		sample:
			"6 cm : 2 = 3 cm. Der Punkt ist weiter als 3 cm vom Mittelpunkt entfernt und liegt außen.",
		points: ["Radius berechnet", "Abstand verglichen"],
		hints: [
			"Halbiere die gewünschte Breite.",
			"Stelle die Zirkelöffnung auf die halbe Breite.",
			"Abstand und Radius müssen gleich sein.",
		],
		note: "Ein Durchmesser misst zwei Radien.",
	},
	"ge-6-koordinatensystem": {
		house: "Lotsenhaus",
		topic: "Koordinaten",
		hook: "Wo liegt die Boje vom Hafen aus?",
		calls: ["Drei Felder nach Osten", "Zwei nach Süden"],
		captions: [
			"Der Hafen liegt im Ursprung. Rechts ist Osten.",
			"Der erste Wert x ist 3. Auf der x-Achse ist y noch 0.",
			"Die Boje liegt bei (3∣−2) im vierten Quadranten. Nach unten ist y negativ.",
		],
		transfer:
			"Lies zuerst waagrecht x und dann senkrecht y ab. Ab rechts oben zählen die Quadranten gegen den Uhrzeigersinn. Auf der y-Achse ist x 0. Zum Rechteck ergänzt du die fehlenden Kombinationen der beiden x- und y-Werte.",
		tip: "Welche Koordinate bewegt dich seitwärts?",
		slips: [
			"Auf der x-Achse müsste der zweite Wert 0 sein.",
			"Am Ursprung sind beide Werte 0.",
		],
		job: "Beschreibe einen Weg vom Ursprung zum Punkt (−2∣3).",
		start: "Zuerst gehe ich",
		sample:
			"Ich gehe zwei nach links und drei nach oben. Der Punkt liegt im zweiten Quadranten.",
		points: ["Reihenfolge", "Richtungen"],
		hints: [
			"Stelle erst den Rechtswert von A ein.",
			"C hat keinen seitlichen Abstand vom Ursprung.",
			"Breite und Höhe sind die Abstände der Koordinaten.",
		],
		note: "Erst x, dann y.",
	},
	"ge-9-koerper": {
		house: "Speicher",
		topic: "Körper untersuchen",
		hook: "Was verrät das Gerüst einer Kiste?",
		calls: ["Kanten nachfahren", "Ecken markieren"],
		captions: [
			"Ein Quader hat sechs rechteckige Seitenflächen.",
			"Vier Kanten unten, vier oben und vier dazwischen ergeben zwölf.",
			"Je drei Kanten treffen sich an jeder der acht Ecken. Beim Würfel sind alle Kanten gleich lang.",
		],
		transfer:
			"Ein Prisma hat zwei deckungsgleiche parallele Grundflächen. Beim Dreiecksprisma zählst du sechs Ecken und neun Kanten. Bei Pyramide und Kegel laufen Seiten zur Spitze. Zylinder und Kegel haben Kreisränder, die Kugel hat keine Kante.",
		tip: "Wo treffen unterschiedliche Flächen an einem Rand aufeinander?",
		slips: [
			"Am Zylinder begrenzen zwei Kreisränder die Mantelfläche.",
			"Die Grundfläche des Kegels hat einen kreisförmigen Rand.",
		],
		job: "Vergleiche die Gerüste von Würfel und Dreiecksprisma.",
		start: "Beim Würfel zähle ich",
		sample:
			"Der Würfel braucht zwölf Stäbe und acht Eckverbinder. Beim Dreiecksprisma verbinden drei Stäbe zwei Dreiecke. Das sind neun Stäbe und sechs Eckverbinder.",
		points: ["Kanten gezählt", "Ecken verglichen"],
		hints: [
			"Zwei Dreiecke haben insgesamt sechs Ecken.",
			"Vier Grundkanten und vier Kanten zur Spitze.",
			"Suche eine kreisrunde Grundfläche mit Spitze.",
		],
		note: "Ein Würfel ist ein besonderer Quader.",
	},
	"ge-10-netze": {
		house: "Kartonwerk",
		topic: "Netze falten",
		hook: "Wie wird aus einem Streifen eine Schachtel?",
		calls: ["Boden anlegen", "Deckel anlegen"],
		captions: [
			"Vier Rechtecke bilden die Seitenwände.",
			"Mit dem Boden hat die Schachtel fünf Flächen. Oben bleibt sie offen.",
			"Erst das sechste Rechteck schließt die Schachtel. Gegenüberliegende Flächen passen aufeinander.",
		],
		transfer:
			"Achte auf gleiche Längen an den Faltkanten. Beim Falten dürfen weder Lücken noch Überlappungen entstehen. Für ein Drahtmodell brauchst du jede Kantenlänge viermal, also 4 · (a + b + c).",
		tip: "Was fehlt dem Streifen aus Seitenwänden?",
		slips: [
			"Du hast nur die Wände gezählt.",
			"Zwölf ist die Zahl der Kanten am fertigen Quader.",
		],
		job: "Begründe die Drahtlänge für einen Quader mit 2, 3 und 4 cm.",
		start: "Jede Länge kommt",
		sample:
			"Jede Länge kommt viermal vor. 4 · (2 + 3 + 4) cm ergeben 36 cm Draht, wenn die Enden genau aneinanderstoßen.",
		points: ["Drei Längen", "Faktor vier"],
		hints: [
			"Alle drei Kanten gleich lang einstellen.",
			"Die Breite enthält zwei Paare von Seitenlängen.",
			"Teile die Drahtlänge zuerst durch vier.",
		],
		note: "Vier Wände, Boden und Deckel.",
	},
	"ge-11-schraegbild": {
		house: "Zeichenbüro",
		topic: "Schrägbilder",
		hook: "Warum wirken die hinteren Kanten kürzer?",
		calls: ["Tiefe eintragen", "Rückseite ergänzen"],
		captions: [
			"Zeichne die Vorderseite in echter Größe.",
			"Die Tiefenkanten laufen parallel im Winkel von 45° und sind im Bild halb so lang.",
			"Verbinde die Endpunkte. Verdeckte Kanten zeichnest du gestrichelt.",
		],
		transfer:
			"Nur die Tiefe wird hier verkürzt. Für die wirkliche Tiefe verdoppelst du die gezeichnete Länge. Eine 4 cm lange schräge Strecke steht so für 8 cm. Vorderseite und Rückseite sind deckungsgleich.",
		tip: "Welche Kanten verkürzt du beim Zeichnen?",
		slips: [
			"Die echte Länge gilt für die Vorderfläche.",
			"Verdoppeln brauchst du auf dem Rückweg vom Bild zur Wirklichkeit.",
		],
		job: "Erkläre eine 3 cm lange schräge Kante im Schrägbild.",
		start: "Die wirkliche Tiefe",
		sample:
			"Die wirkliche Tiefe beträgt 6 cm. Ich zeichne sie bei 45° halb so lang und parallel zu den anderen Tiefenkanten.",
		points: ["Winkel", "Maß erklärt"],
		hints: [
			"Alle echten Kanten messen 4 cm.",
			"Die gezeichnete Tiefe beträgt dann 2 cm.",
			"Verdopple die gezeichnete Tiefe.",
		],
		note: "Nur die Tiefe wird halbiert.",
	},
	"ge-12-kopfgeometrie": {
		house: "Spielhaus",
		topic: "Im Kopf falten",
		hook: "Welche Felder treffen sich beim Falten nie?",
		calls: ["Seiten paaren", "Laschen paaren"],
		captions: [
			"Vier Felder bilden einen Gürtel. Zwei Laschen schließen ihn.",
			"Im Gürtel liegen sich die gleich gefärbten Felder gegenüber. Dazwischen liegt je ein Feld.",
			"Die beiden gelben Laschen werden Boden und Deckel. Sie treffen sich nicht.",
		],
		transfer:
			"Sechs Quadrate reichen nur, wenn beim Falten keine Seite doppelt belegt ist. Ein Block aus vier Quadraten scheitert an der gemeinsamen Ecke. Beim üblichen Spielwürfel ergeben Gegenflächen sieben Augen. Alle Augen zusammen ergeben 21.",
		tip: "Welche Summe bilden zwei gegenüberliegende Seiten?",
		slips: [
			"Zwei und vier ergeben nur sechs.",
			"Zwei und sechs ergeben mehr als sieben.",
		],
		job: "Erkläre, weshalb zwei Reihen zu drei Quadraten kein Netz ergeben.",
		start: "An einem inneren Eckpunkt",
		sample:
			"An einem inneren Eckpunkt treffen vier Quadrate zusammen. Am Würfel passen dort nur drei. Beim Falten würden sich Flächen überdecken.",
		points: ["Muster beschrieben", "Fehler begründet"],
		hints: [
			"Wähle das Kreuz und die Fläche 1.",
			"Vier Quadrate treffen sich in einer Ecke.",
			"Wähle die zweite Fläche der Treppe.",
		],
		note: "Gegenflächen berühren sich nie.",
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
	"of-zusammengesetzte-koerper": {
		house: "Bootswerft",
		topic: "Kontaktflächen",
		hook: "Was verschwindet beim Zusammenkleben?",
		calls: ["Klebeflächen markieren", "Würfel verbinden"],
		captions: [
			"Zwei einzelne Würfel zeigen zusammen zwölf Außenflächen.",
			"An jedem Würfel wird eine Fläche innen liegen.",
			"Zehn Flächen bleiben außen sichtbar. Das Volumen bleibt beim Kleben erhalten.",
		],
		transfer:
			"Addiere zuerst die Oberflächen. Ziehe jede gemeinsame Fläche zweimal ab. Bei drei Würfeln in einer Reihe gibt es zwei Kontakte. Von 18 Quadraten bleiben 18 − 4 = 14 außen.",
		tip: "Zähle für jede Klebestelle die beteiligten Körper.",
		slips: [
			"Du zählst je eine Fläche zweier Körper, keine Papierrückseite.",
			"Das Volumen beschreibt den Raum innen, gesucht ist die Außenhaut.",
		],
		job: "Was bleibt bei drei Würfeln mit 2 cm Kante in einer Reihe außen?",
		start: "Zwei Kontakte verdecken",
		sample:
			"Zwei Kontakte verdecken vier Quadrate. 18 − 4 = 14 Quadrate zu je 4 cm² ergeben 56 cm².",
		points: ["Kontakte gezählt", "Flächeninhalt berechnet"],
		hints: [
			"Eine Seitenfläche hat 9 cm².",
			"Zehn Quadrate zu je 16 cm².",
			"Beim Einheitswürfel ist jedes Quadrat 1 cm² groß.",
		],
		note: "Zwei Flächen je Kontakt verschwinden.",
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
			"Das Volumen misst den Rauminhalt. Lege lückenlos mit gleichen Würfeln aus. Zähle je Richtung, wie viele Kanten hineinpassen. Bei 9 cm und 3 cm Würfelkante sind das drei. Ein Würfel fasst 3 · 3 · 3 = 27 cm³.",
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
		house: "Hafenbad",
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
	"rg-wuerfelbauten-ansichten": {
		house: "Containerkai",
		topic: "Ansichten",
		hook: "Was versteckt sich hinter der ersten Reihe?",
		calls: ["Hinten aufbauen", "Von vorne schauen"],
		captions: [
			"Vorne stehen zwei Stapel mit einem und zwei Containern.",
			"Hinten kommen drei und ein Container dazu. In der Draufsicht siehst du vier Plätze.",
			"Von vorne siehst du links drei und rechts zwei Etagen. Zwei Container sind ganz verdeckt.",
		],
		transfer:
			"Der Bauplan zeigt zu jedem Platz die Stapelhöhe. Addiere alle Höhen für die Gesamtzahl. In jeder Blickrichtung entscheidet der höchste Stapel je Sichtlinie. Eine Ansicht allein verrät nicht jede Höhe.",
		tip: "Zähle alle Etagen, auch die verdeckten.",
		slips: [
			"Vier ist die Zahl der Standplätze.",
			"Prüfe auch den einzelnen Würfel der hinteren Reihe.",
		],
		job: "Vergleiche bei vorne 1 und 2, hinten 3 und 1 den Bauplan mit der Vorderansicht.",
		start: "Im Bauplan",
		sample:
			"Im Bauplan zähle ich 1 + 2 + 3 + 1 = 7. Von vorne sehe ich die größeren Höhen 3 und 2.",
		points: ["Gesamtsumme", "Sichtlinien verglichen"],
		hints: [
			"Stelle die Reihen getrennt ein.",
			"Beide hohen Stapel gehören nach vorne.",
			"Alle vier Stapel müssen gleich hoch sein.",
		],
		note: "Je Sichtlinie zählt der höchste Stapel.",
	},
	"da-1-diagramme": {
		house: "Fährbüro",
		topic: "Daten darstellen",
		hook: "Wie viele Fahrgäste steigen ein?",
		calls: ["Striche bündeln", "Säulen zeichnen"],
		captions: [
			"Unsere Beispielzählung ergibt sieben Erwachsene und vier Kinder.",
			"Der fünfte Strich bündelt vier einzelne. Du liest fünf und zwei weitere Erwachsene.",
			"Jedes Kästchen steht für eine Person. Der Unterschied beträgt drei Personen.",
		],
		transfer:
			"Die absolute Häufigkeit zählt alle Fälle einer Kategorie. Schreibe Zahlen in eine Tabelle. Säulen und waagrechte Balken zeigen Unterschiede. Benenne Gruppen, Achsen und Einheit. Addiere für die Gesamtzahl, subtrahiere für den Abstand.",
		tip: "Wie viele einzelne Striche ersetzt ein Bündel?",
		slips: [
			"Ein Bündel zählt mehr als eine Stimme.",
			"Ein Strichbündel steht nicht für zehn.",
		],
		job: "Wie würdest du sieben und vier Stimmen im Diagramm zeigen und vergleichen?",
		start: "Auf meiner Skala",
		sample:
			"Auf meiner Skala steht jedes Kästchen für eine Stimme. Die Säulen sind sieben und vier Kästchen hoch. Das sind elf Stimmen und drei Unterschied.",
		points: ["Skala erklärt", "Unterschied berechnet"],
		hints: [
			"Wähle Säulen und übertrage die Werte in der Fächerfolge.",
			"Verteile 30 auf fünf Fächer.",
			"Alle anderen Werte müssen kleiner als zehn sein.",
		],
		note: "Jeder Strich steht für einen Fall.",
	},
	"da-3-verzerrungen": {
		house: "Anzeigenhaus",
		topic: "Achsen prüfen",
		hook: "Verdoppelt sich die Fracht wirklich?",
		calls: ["Achse bei 40 beginnen", "Achse zurücksetzen"],
		captions: [
			"Die erste Fähre trägt 80 Kisten, die zweite 60.",
			"Die sichtbaren Höhen betragen jetzt 40 und 20. Das wirkt wie das Doppelte.",
			"Ab 0 ist der Unterschied von 20 Kisten richtig zu sehen. Doppelt so viel wären 120.",
		],
		transfer:
			"Lies Start und Schrittweite der Achse. Im Bericht steht „doppelt so viel“. In der Tabelle stehen 80 und 60 Kisten. Verdopple 60 und prüfe den Bericht. Der abgeschnittene Anfang täuscht.",
		tip: "Prüfe den Startwert der Skala.",
		slips: [
			"Die Balkenlängen müssten bei gleicher Skala ab 0 fast gleich sein.",
			"Verdopple 96 und vergleiche mit 98.",
		],
		job: "Erkläre, weshalb 80 und 60 ab 40 wie das Doppelte aussehen.",
		start: "Die sichtbaren Höhen",
		sample:
			"Die sichtbaren Höhen sind 80 − 40 = 40 und 60 − 40 = 20. Wirklich doppelt wären 120 statt 80.",
		points: ["Startwert abgezogen", "Echten Wert geprüft"],
		hints: [
			"Hebe den Start an, bis die kürzere Säule stark schrumpft.",
			"Starte bei 0. Verdopple den kleineren Wert.",
			"Stelle beide Werte und den Achsenanfang ein.",
		],
		note: "Prüfe zuerst den Achsenanfang.",
	},
	"da-arithmetisches-mittel": {
		house: "Radstation",
		topic: "Mittelwert",
		hook: "Wie verteilst du die Räder gleichmäßig?",
		calls: ["Drei umstellen", "Eins umstellen"],
		captions: [
			"An vier Stationen stehen 2, 4, 6 und 8 Räder.",
			"Drei wechseln von der letzten zur ersten Station. Die Summe bleibt 20.",
			"Jetzt stehen an jeder Station fünf Räder. Das ist der Durchschnitt.",
		],
		transfer:
			"Addiere alle Werte und teile durch ihre Anzahl. Ein großer Einzelwert kann das Mittel stark anheben. Ersetze 8 durch 28. Das Mittel steigt auf 10, obwohl drei Stationen weniger Räder haben.",
		tip: "Wie viele Stationen teilen sich die Summe?",
		slips: [
			"Das ist die Summe. Verteile sie noch gleichmäßig.",
			"Sechs je Station würden 24 Räder erfordern.",
		],
		job: "Erkläre, warum bei 2, 4, 6 und 28 der Durchschnitt täuschen kann.",
		start: "Der Durchschnitt beträgt",
		sample:
			"40 : 4 = 10. Drei Stationen haben weniger als zehn Räder. Die 28 zieht das Mittel nach oben.",
		points: ["Mittel berechnet", "Ausreißer benannt"],
		hints: [
			"Stelle die vier Werte der Reihe nach ein.",
			"Behalte die ersten drei Werte 2, 4 und 6.",
			"Verteile die Summe 20 ganz gleichmäßig.",
		],
		note: "Teile die Summe durch die Anzahl.",
	},
	"gl-volumen-rueckwaerts": {
		house: "Schleusenhaus",
		topic: "Höhe rückwärts finden",
		hook: "Bis wohin reichen 24 Liter?",
		calls: ["Eine Schicht testen", "Zweite Schicht testen"],
		captions: [
			"Der Boden misst 4 dm mal 3 dm. Gesucht ist die Höhe h.",
			"Bei 1 dm Höhe passen 12 l hinein. Das ist noch zu wenig.",
			"Bei 2 dm sind es 24 l. Die Probe 4 · 3 · 2 = 24 stimmt.",
		],
		transfer:
			"Für G · h = V kannst du Höhen der Reihe nach ausprobieren. Schneller geht die Umkehraufgabe h = V : G. Rechne Liter in dm³ um. Für Zentimeter multiplizierst du die Höhe in dm mit zehn.",
		tip: "Wie viel Volumen kommt pro Schicht hinzu?",
		slips: [
			"Länge und Breite sind Faktoren. Subtrahieren macht Malnehmen nicht rückgängig.",
			"Die Zahl stimmt, aber eine Höhe ist eine Länge.",
		],
		job: "Wie hoch muss ein Becken mit 4 dm mal 3 dm Grundseite für 60 l sein? Zeige die Probe.",
		start: "Eine Schicht fasst",
		sample:
			"Eine 1 dm hohe Schicht fasst 12 l. 60 : 12 = 5. Die Höhe ist 5 dm oder 50 cm. Probe 4 · 3 · 5 = 60.",
		points: ["Umkehrung", "Probe mit Einheit"],
		hints: [
			"Teste, wie viele Schichten zu je 12 Litern nötig sind.",
			"Vergleiche mit dem ersten Auftrag. Eine Schicht weniger reicht.",
			"Probiere drei gleiche Faktoren.",
		],
		note: "Volumen durch Grundfläche ergibt Höhe.",
	},
};
