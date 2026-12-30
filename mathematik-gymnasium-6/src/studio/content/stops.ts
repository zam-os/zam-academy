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
	"br-1-anteile": {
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
		tip: "Was bleibt beim Belegen gleich?",
		slips: [
			"Die belegten Plätze zählt der Zähler.",
			"Denke an zwei verschieden große Tafeln mit derselben Einteilung.",
		],
		job: "Erkläre an 3/8, wie du den freien Anteil bestimmst.",
		start: "Ich zähle zuerst",
		sample:
			"Das Brett hat acht gleich große Plätze. Drei sind belegt. Also bleiben fünf von acht Plätzen frei, das sind 5/8.",
		points: ["Alle Teile gezählt", "Freie Teile als Bruch"],
		hints: [
			"Wähle einen geraden Nenner und halbiere ihn für den Zähler.",
			"Teile in vier gleiche Stücke und lasse eines frei.",
			"Kein Teil soll gefärbt sein. Ändere nur den Zähler.",
		],
		note: "Der Nenner teilt, der Zähler zählt.",
	},
	"br-2-ganzes": {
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
		tip: "Wie lang ist ein Fünftel?",
		slips: [
			"Du brauchst fünf Teile. Zwei davon ergeben sechs Meter.",
			"Drei Meter sind ein Fünftel, gesucht ist die ganze Strecke.",
		],
		job: "Wie findest du das Ganze, wenn 2/5 davon 14 kg wiegen?",
		start: "Ein Fünftel wiegt",
		sample:
			"14 kg : 2 = 7 kg. Alle fünf Kisten wiegen 35 kg. Zwei davon wiegen wieder 14 kg.",
		points: ["Einen Teil berechnet", "Probe gemacht"],
		hints: [
			"Wähle einen geraden Nenner und halbiere ihn für den Zähler.",
			"Teile in vier gleiche Stücke und lasse eines frei.",
			"Kein Teil soll gefärbt sein. Ändere nur den Zähler.",
		],
		note: "Vom Teil über ein Stück zum Ganzen.",
	},
	"br-3-erweitern": {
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
		tip: "Was passiert bei doppelt so vielen halb so großen Stücken?",
		slips: [
			"Jedes neue Stück ist entsprechend kleiner.",
			"Die Zahl der Stücke ändert sich durch Malnehmen.",
		],
		job: "Erkläre, warum 8/12 und 2/3 gleich viel zeigen.",
		start: "Ich fasse jeweils",
		sample:
			"Je vier kleine Stücke bilden eine Gruppe. Von zwölf Stücken bleiben drei Gruppen, von acht zwei. Also sind 8/12 = 2/3.",
		points: ["Gruppengröße genannt", "Beide Zahlen geteilt"],
		hints: [
			"Halbiere das Ganze mit einem Schnitt.",
			"Verdopple beide Zahlen deines ersten Bruchs.",
			"Nimm mehr Teile, als in ein Ganzes passen.",
		],
		note: "Die Teilung ändert den Wert nicht.",
	},
	"br-4-vergleichen": {
		house: "Ruderclub",
		topic: "Brüche vergleichen",
		hook: "Welches Boot ist weiter?",
		calls: ["Strecken teilen", "Zwölftel zählen"],
		captions: [
			"Rot hat zwei Drittel der Strecke geschafft, Blau drei Viertel.",
			"Lass die Zielmarke stehen. Teile jedes Drittel in vier und jedes Viertel in drei gleich lange Stücke.",
			"Rot erreicht acht, Blau neun von zwölf Abschnitten. Blau liegt ein Zwölftel vorn.",
		],
		transfer:
			"Der Hauptnenner ist das kleinste gemeinsame Vielfache. Für 6 = 2 · 3 und 4 = 2² nimmst du 2² · 3 = 12. Vergleiche dann die Zähler.",
		tip: "Schreibe die Hälfte in Achteln.",
		slips: [
			"Drei ist der größere Zähler, aber die Teile sind kleiner.",
			"Vergleiche beide mit vier Achteln.",
		],
		job: "Vergleiche 5/6 mit 3/4 über den Hauptnenner.",
		start: "Ich teile die Strecke",
		sample: "5/6 sind 10/12. 3/4 sind 9/12. Also ist 5/6 um ein Zwölftel größer.",
		points: ["Beide erweitert", "Vorsprung genannt"],
		note: "Gleich große Teile lassen sich direkt zählen.",
		hints: [
			"Wähle auf beiden Seiten denselben Bruch mit einem positiven Zähler.",
			"Lass die Nenner gleich und verkleinere den linken Zähler.",
			"Wähle gleiche Nenner. Nimm links einen Teil mehr.",
		],
	},
	"br-5-prozent-anteil": {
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
			"Erweitere auf Hundertstel oder teile den Zähler durch den Nenner. 3 : 8 = 0,375 = 37,5 %. Ein ganzer Kreis hat 360°. Für 40 % zeichnest du 0,4 · 360° = 144°.",
		tip: "Schreibe zuerst Hundertstel.",
		slips: [
			"Ein Zwanzigstel entspricht fünf Prozent.",
			"Zwanzig Zehntel wären zwei Ganze.",
		],
		job: "Zeige 3/4 als Dezimalzahl und als Prozentsatz.",
		start: "Ich erweitere mit",
		sample: "3/4 = 75/100 = 0,75. Also sind 75 von 100 Feldern gefärbt, das sind 75 %.",
		points: ["Hundertstel gebildet", "Alle Schreibweisen"],
		hints: [
			"Ein Viertel von hundert ist gesucht.",
			"Verdopple den Anteil aus der ersten Runde.",
			"Ziehe ein Viertel vom Ganzen ab.",
		],
		note: "Prozent bedeutet von hundert.",
	},
	"br-6-rationale": {
		house: "Leuchtturm am Wehr",
		topic: "Negative Zahlen",
		hook: "Welche Nacht war kälter?",
		calls: ["Eine halbe Einheit zurück", "Noch ein Viertel zurück"],
		captions: [
			"Starte bei 0 °C. Beide Nächte waren kälter.",
			"−1/2 liegt zwei Viertel links von 0.",
			"−3/4 liegt weiter links. Es ist kälter, obwohl der Abstand zur Null größer ist.",
		],
		transfer:
			"Negative Zahlen liegen links von 0. Zwischen zwei verschiedenen rationalen Zahlen liegt immer eine weitere, etwa ihre Mitte. Ein Punkt kann viele Namen haben. −1/2 und −2/4 liegen am selben Ort.",
		tip: "Suche die Mitte zwischen zwei verschiedenen Zahlen.",
		slips: [
			"Auch bis zum vermuteten Nachfolger gibt es eine Mitte.",
			"Erweitern liefert weitere Schreibweisen derselben Zahl.",
		],
		job: "Was ist kälter, −0,6 °C oder −3/4 °C? Begründe.",
		start: "Links von 0",
		sample: "−3/4 sind −0,75. Links von −0,6 ist es kälter, also bei −0,75 °C.",
		points: ["Gleiche Darstellung", "Lage begründet"],
		hints: [
			"Gehe vier halbe Schritte nach links von 0.",
			"Suche die Mitte der Skala.",
			"Gehe acht Halbschritte nach rechts von 0.",
		],
		note: "Links liegt die kleinere Zahl.",
	},
	"dz-1-stellen": {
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
			"Auf der Zehntelstelle steht eine Null.",
			"Die Einer findest du unmittelbar links vom Komma.",
		],
		job: "Vergleiche 1,05 und 1,005 und erkläre die Nullen.",
		start: "Nach dem Komma",
		sample:
			"1,050 hat fünf Hundertstel, 1,005 nur fünf Tausendstel. Bei gleichen Einern und Zehnteln entscheidet die Hundertstelstelle.",
		points: ["Leere Stellen beachtet", "Größere Zahl begründet"],
		hints: [
			"Setze beide Nachkommastellen auf 0.",
			"Verändere die zweite Stelle rechts vom Komma.",
			"Wähle mindestens sechs Einer.",
		],
		note: "Leere Stellen brauchen eine Null.",
	},
	"dz-2-runden": {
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
		tip: "Welche Ziffer steht rechts neben den Zehnteln?",
		slips: [
			"Die Sieben entscheidet über das Aufrunden.",
			"Das Ergebnis soll nur eine Nachkommastelle haben.",
		],
		job: "Wann kaufst du trotz der 2 hinter dem Komma vier Meter?",
		start: "Ich brauche",
		sample:
			"Ich brauche 3,2 m. Drei Meter sind zu kurz, also kaufe ich vier ganze Meter.",
		points: ["Rundung erklärt", "Bedarf geprüft"],
		hints: [
			"Wähle vierzehn Zehntel und als Stelle die Einer.",
			"Sechzehn Zehntel haben schon genau eine Nachkommastelle.",
			"Drei Ganze sind dreißig Zehntel.",
		],
		note: "Prüfe, ob die gerundete Menge reicht.",
	},
	"dz-3-vorstellungen": {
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
			"Ein Bruch ist Anteil, Zahl auf der Zahlengeraden und Quotient. Teile drei Tafeln unter zwei Kindern. Jedes erhält drei Hälften, also ein Ganzes und eine Hälfte.",
		tip: "Der Doppelpunkt steht für eine Rechenart.",
		slips: [
			"Du kannst auch drei ganze Tafeln aufteilen.",
			"Drei lässt sich nicht ohne Rest durch fünf teilen.",
		],
		job: "Erkläre die Verteilung mit einem Bruch.",
		start: "Von jeder Tafel",
		sample: "Von jeder Tafel bekomme ich ein Viertel. Bei drei Tafeln ergibt das 3/4.",
		points: ["Gleiche Teile benannt", "Anteil pro Kind angegeben"],
		hints: [
			"Halbiere das Ganze mit einem Schnitt.",
			"Verdopple beide Zahlen deines ersten Bruchs.",
			"Nimm mehr Teile, als in ein Ganzes passen.",
		],
		note: "Teilen kann Brüche ergeben.",
	},
	"dz-4-endlich": {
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
			"Kürze zuerst vollständig. Kommen im Nenner nur die Primfaktoren 2 oder 5 vor, endet die Dezimalzahl. Der weitere Faktor 3 in 6 führt bei 1/6 = 0,1666… zur Periode nach der ersten Stelle.",
		tip: "Prüfe die Primfaktoren im gekürzten Nenner.",
		slips: [
			"Die Drei erzeugt immer wieder denselben Rest.",
			"Im Nenner sechs steckt der Faktor drei.",
		],
		job: "Begründe, warum 1/3 nicht endet.",
		start: "Beim Teilen bleibt",
		sample:
			"Beim Teilen bleibt in jedem Schritt der Rest 1. Deshalb folgt immer wieder eine 3.",
		points: ["Rest genannt", "Wiederholung erklärt"],
		hints: [
			"Teile ein Ganzes durch drei.",
			"Ein halbes Ganzes sind fünf Zehntel.",
			"Verdopple den Nenner des ersten Bruchs.",
		],
		note: "Ein wiederkehrender Rest verrät die Periode.",
	},
	"dz-5-umwandeln": {
		house: "Druckerei",
		topic: "Perioden zurückrechnen",
		hook: "Wie druckst du unendlich viele Zweien?",
		calls: ["Periode markieren", "Neuntel finden"],
		captions: [
			"Auf das Papier passen nur wenige Ziffern. Die Punkte bedeuten, dass die Zwei immer wiederkehrt.",
			"Ein Strich über der Zwei reicht für alle Wiederholungen. Die Zahl endet nie.",
			"Teile 2 durch 9. Nach jeder Zwei bleibt Rest 2. Die Neuntel erzeugen genau diese Periode.",
		],
		transfer:
			"Eine reine einstellige Periode schreibst du als Neuntel. Kürze zum Schluss. Beim Umwandeln von 3/4 ergibt die Division dagegen genau 0,75. Ein Display zeigt nur endlich viele Stellen.",
		tip: "Bei jedem Divisionsschritt soll dieselbe Ziffer entstehen.",
		slips: [
			"Zwei Drittel sind größer als die Hälfte. Prüfe schon die erste Ziffer.",
			"Ein Fünftel ist genau 0,2 und hat keine weiteren Zweien.",
		],
		job: "Prüfe, ob 0,333 auf dem Display genau ein Drittel ist.",
		start: "Ich multipliziere",
		sample:
			"0,333 · 3 ergibt 0,999. Ein Drittel mal drei ergibt genau eins. Das Display zeigt nur eine Näherung.",
		points: ["Probe gerechnet", "Rundung erklärt"],
		note: "Die Ziffer einer reinen einstelligen Periode zählt Neuntel.",
		hints: [
			"Erweitere −3/2 auf Zehntel. Auf welcher Seite der Null liegt die Zahl?",
			"Die Periode 9 steht für neun Neuntel. Wie viele Ganze sind das?",
			"Schreibe die Periode 3 als Neuntel und kürze. Vergleiche mit 1/3.",
		],
	},
	"as-1-gleichnamig": {
		house: "Pizzeria",
		topic: "Gleiche Nenner",
		hook: "Wie viel Pizza ist noch da?",
		calls: ["Drei Stücke dazu", "Zwei wegnehmen"],
		captions: [
			"Eine Pizza ist in acht gleich große Stücke geschnitten. Zwei liegen noch auf dem Blech.",
			"Drei Achtel kommen dazu. Zwei und drei ergeben fünf Achtel.",
			"Zwei Achtel gehen an Gäste. Von fünf Achteln bleiben drei Achtel übrig.",
		],
		transfer:
			"Addiere oder subtrahiere die Zähler mit Vorzeichen. Der Nenner bleibt gleich. Kürze danach, etwa 6/8 − 2/8 = 4/8 = 1/2.",
		tip: "Ändert das Zusammenlegen die Größe eines Stücks?",
		slips: [
			"Wenn du auch unten addierst, halbierst du die Stückgröße.",
			"Malnehmen berechnet einen Anteil vom Anteil.",
		],
		job: "Erkläre, warum 3/8 + 1/8 eine Hälfte ergibt.",
		start: "Jedes Stück",
		sample:
			"Alle Stücke sind Achtel. Drei und ein weiteres sind vier Achtel. Durch vier gekürzt ist das eine Hälfte.",
		points: ["Nenner beibehalten", "Bruch gekürzt"],
		note: "Zähle Stücke derselben Größe.",
		hints: [
			"Die Summe der Zähler muss dem Nenner entsprechen.",
			"Nimm zusammen mehr Stücke als ein Ganzes.",
			"Ändere die beiden Zähler, den Nenner kannst du lassen.",
		],
	},
	"as-2-ungleichnamig": {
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
		tip: "Vergleiche die Größen der Bruchstücke.",
		slips: [
			"Du kannst nur gleich große Stücke zusammenzählen.",
			"Mit 0 würde der Nenner 0 werden.",
		],
		job: "Rechne 1 1/2 + 1/3 als unechten Bruch vor.",
		start: "Zuerst schreibe ich",
		sample: "1 1/2 = 3/2 = 9/6. Ein Drittel sind zwei Sechstel. Zusammen sind es 11/6.",
		points: ["Ganze umgewandelt", "Gleicher Nenner"],
		hints: [
			"Ergänze eine Hälfte um zwei Viertel.",
			"Kombiniere zwei Brüche, die jeweils größer als eine Hälfte sind.",
			"Erweitere eine Hälfte mit zwei.",
		],
		note: "Erst gleichnamig machen.",
	},
	"as-3-gemischt": {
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
		tip: "Wie viele Fünftel stecken in drei Ganzen?",
		slips: [
			"Pro Ganzem brauchst du fünf Fünftel.",
			"Du setzt die Ziffern nicht nebeneinander. Zähle alle Fünftel.",
		],
		job: "Zeige, wie du 11/4 l in ganze Liter und einen Rest zerlegst.",
		start: "Vier Viertel ergeben",
		sample:
			"Acht Viertel füllen zwei Literkrüge. Drei Viertel bleiben. 11/4 l sind also 2 3/4 l.",
		points: ["Ganze gebildet", "Rest mit Nenner"],
		hints: [
			"Setze den Zähler auf 0.",
			"Versuche es mit zwei Ganzen ohne weitere Teile.",
			"Ergänze drei Ganze um einen positiven Bruchteil.",
		],
		note: "Vier Viertel ergeben ein Ganzes.",
	},
	"as-4-dezimal": {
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
		tip: "Wie bringst du Zehntel unter Zehntel?",
		slips: [
			"Zehntel und Hundertstel müssen getrennt bleiben.",
			"Der Stellenwert legt die Position des Kommas fest.",
		],
		job: "Erkläre das Rückgeld bei 5 € für einen Preis von 1,25 €.",
		start: "Ich schreibe 5 als",
		sample:
			"5,00 € − 1,25 € = 3,75 €. Zur Probe ergeben Rückgeld und Preis wieder 5,00 €.",
		points: ["Kommas ausgerichtet", "Plusprobe"],
		hints: [
			"Die zweite Zahl hebt die erste auf.",
			"Verteile fünfzehn Zehntel auf beide Zahlen.",
			"Die erste Zahl soll zehn Zehntel über der zweiten liegen.",
		],
		note: "Komma unter Komma.",
	},
	"as-5-vorteile": {
		house: "Obstladen",
		topic: "Geschickt addieren",
		hook: "Welche Gewichte passen zusammen?",
		calls: ["Paar finden", "Ganzes bilden"],
		captions: [
			"Auf der Waage liegen 0,25 kg, 1,7 kg und 3/4 kg.",
			"Ein Viertel und drei Viertel ergänzen sich. Schiebe sie nebeneinander.",
			"Mit dem vollen Kilo rechnest du leicht weiter. Es sind 2,7 kg.",
		],
		transfer:
			"Das Kommutativgesetz erlaubt das Vertauschen der Summanden. Das Assoziativgesetz erlaubt neue Klammern. Ziehst du etwas ab, schreibe erst eine Summe mit der Gegenzahl.",
		tip: "Welche beiden Summanden ergänzen sich zu eins?",
		slips: [
			"Du darfst die Schreibweise wechseln und Brüche zusammenfassen.",
			"Bei einer Summe darfst du Summanden vertauschen.",
		],
		job: "Rechne 0,4 + 2,7 + 3/5 geschickt und erkläre dein Paar.",
		start: "Ich sehe",
		sample:
			"3/5 sind 0,6. Ich vertausche die letzten Summanden und fasse 0,4 und 0,6 zu eins zusammen. Mit 2,7 sind es 3,7.",
		points: ["Schreibweise gewechselt", "Paar erklärt"],
		note: "Suche Ergänzungen zu ganzen Zahlen.",
		hints: [
			"Wie viele Zehntel fehlen von vier bis zehn?",
			"Verteile zwanzig Zehntel und setze beide Vorzeichen negativ.",
			"Wie viel fehlt von sieben bis zwanzig Zehnteln?",
		],
	},
	"as-6-terme": {
		house: "Fahrkartenschalter",
		topic: "Klammern beachten",
		hook: "Wie viel bleibt von zehn Euro?",
		calls: ["Preise bündeln", "Summe abziehen"],
		captions: [
			"Für Boot und Bus zahlst du 3,80 € und 1,20 €. Zehn Euro sind in der Kasse.",
			"Addiere zuerst die Preise in der Klammer. Beide zusammen kosten fünf Euro.",
			"Ziehe die ganze Summe ab. In der Kasse bleiben fünf Euro.",
		],
		transfer:
			"Ein Überschlag mit 4 € und 1 € prüft die Größenordnung. Ohne Klammer musst du beide Preise einzeln abziehen. Vergleiche auch eigene Fahrpreise und begründe deine Rechnung.",
		tip: "Berechne zuerst den Wert in der Klammer.",
		slips: [
			"Das Plus gehört zur Klammer. Auch der letzte Betrag wird bezahlt.",
			"Du bezahlst mit dem vorhandenen Geld.",
		],
		job: "Prüfe 15 − (3,1 + 2,9) mit einem Überschlag.",
		start: "Ich runde",
		sample:
			"Ich runde beide Preise auf drei. Es bleiben ungefähr neun. Genau sind es auch neun, denn 3,1 und 2,9 ergänzen sich zu sechs.",
		points: ["Überschlag gezeigt", "Genau nachgerechnet"],
		note: "Eine Klammer fasst einen Teil der Rechnung zusammen.",
		hints: [
			"Die Summe soll fünf Zehntel ergeben.",
			"Die zweite Zahl muss um zehn Zehntel größer sein.",
			"Wähle zwei negative Zahlen. Die erste liegt näher an 0.",
		],
	},
	"md-1-multiplizieren": {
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
		tip: "Denke an ein Rechteck aus kleinen Feldern.",
		slips: [
			"Über Kreuz darfst du kürzen. Welche Zahlen multiplizierst du danach?",
			"Für jede Zeile entstehen gleich viele Spalten.",
		],
		job: "Erkläre 1/2 von 2/3 an sechs Feldern.",
		start: "Von sechs Feldern",
		sample:
			"Vier von sechs sind zwei Drittel. Die Hälfte von vier sind zwei Felder. Zwei von sechs sind ein Drittel des Ganzen.",
		points: ["Ersten Anteil markiert", "Auf das Ganze bezogen"],
		hints: [
			"Wähle auf beiden Seiten denselben Bruch mit einem positiven Zähler.",
			"Lass die Nenner gleich und verkleinere den linken Zähler.",
			"Wähle gleiche Nenner. Nimm links einen Teil mehr.",
		],
		note: "„Von“ bedeutet mal.",
	},
	"md-2-dividieren": {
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
		tip: "Das Produkt aus Bruch und Kehrbruch ist eins.",
		slips: [
			"Du musst beim zweiten Bruch oben und unten tauschen.",
			"Mit 0 erhieltest du für jeden Startwert 0.",
		],
		job: "Begründe das Ergebnis der Abfüllung.",
		start: "Ein Viertel",
		sample:
			"Ein Viertel enthält zwei Achtel. Drei Viertel enthalten also sechs Achtel.",
		points: ["Gleiche Stückgröße gewählt", "Portionen gezählt"],
		hints: [
			"Wähle auf beiden Seiten denselben Bruch mit einem positiven Zähler.",
			"Lass die Nenner gleich und verkleinere den linken Zähler.",
			"Wähle gleiche Nenner. Nimm links einen Teil mehr.",
		],
		note: "Teilen fragt auch, wie oft etwas hineinpasst.",
	},
	"md-3-dezimal": {
		house: "Tuchladen",
		topic: "Komma beim Rechnen",
		hook: "Wie groß ist das blaue Stück Zelttuch?",
		calls: ["Vier Zehntel abmessen", "Auf 0,6 m Höhe abschneiden"],
		captions: [
			"Wir teilen den Quadratmeter in hundert gleich große Kästchen.",
			"Der Streifen ist 0,4 m breit und 1 m hoch.",
			"Das Stück hat 4 · 6 = 24 Kästchen. 0,4 m · 0,6 m = 0,24 m².",
		],
		transfer:
			"Multipliziere zunächst ohne Komma. Zähle dann alle Nachkommastellen der Faktoren zusammen. Beim Teilen verschiebst du beide Kommas gleich weit, bis der Teiler ganz ist. 0,24 : 0,6 = 2,4 : 6 = 0,4.",
		tip: "Zähle die Stellen beider Faktoren zusammen.",
		slips: [
			"Die zwei Stellen des ersten Faktors zählen mit.",
			"Auch der zweite Faktor bringt eine Stelle mit.",
		],
		job: "Erkläre den Preis für 2,5 m Stoff zu 1,67 € pro Meter.",
		start: "Ohne Kommas rechne ich",
		sample:
			"167 · 25 = 4175. Drei Nachkommastellen ergeben 4,175 €. Auf Cent gerundet zahle ich 4,18 €.",
		points: ["Komma begründet", "Auf Cent gerundet"],
		hints: [
			"Welche zwei Zahlen ergeben als Produkt 24 Hundertstel?",
			"Ändere die Vorzeichen beider Faktoren.",
			"Multipliziere eine positive und eine negative Zahl.",
		],
		note: "Im Produkt zählen beide Kommas mit.",
	},
	"md-4-potenzen": {
		house: "Mikroskophaus",
		topic: "Potenzen deuten",
		hook: "Was bleibt, wenn du ein Quadrat zweimal halbierst?",
		calls: ["Nochmals halbieren", "Kehrwert lesen"],
		captions: [
			"Ein halbes Feld ist blau. Du teilst eins durch zwei.",
			"Halbiere die blaue Fläche. Ein Viertel des ganzen Feldes bleibt blau.",
			"Zweimal durch zwei teilen entspricht dem Kehrwert von zwei hoch zwei.",
		],
		transfer:
			"Eine natürliche Hochzahl zählt gleiche Faktoren. Klammern gehören zur Basis. (−3)² = 9. Bei negativen Exponenten darf die Basis nie 0 sein. 5 m = 5 · 10⁻³ km = 0,005 km.",
		tip: "Die Hochzahl −1 verlangt einen Kehrwert.",
		slips: [
			"Ein Minus in der Hochzahl ändert die Rechenart, nicht das Vorzeichen der Basis.",
			"Bei der Hochzahl eins wäre das richtig.",
		],
		job: "Erkläre 2⁻³ mit einem Papierstreifen.",
		start: "Nach dem ersten Falten",
		sample:
			"Ich halbiere dreimal. So entstehen acht gleiche Teile. Ein Teil entspricht 1/8, also dem Kehrwert von 2³.",
		points: ["Drei Halbierungen", "Kehrwert erklärt"],
		note: "Ein negativer Exponent führt zum Kehrwert.",
		hints: [
			"Die Basis wird zweimal als Faktor gebraucht.",
			"Lass die Basis positiv und mache die Hochzahl negativ.",
			"Das Minus gehört zur Basis, die Hochzahl bleibt positiv.",
		],
	},
	"md-5-vorteile": {
		house: "Münzhaus",
		topic: "Faktoren bündeln",
		hook: "Was kosten sieben Viererpäckchen zu 25 Cent je Stück?",
		calls: ["Faktoren tauschen", "Euro bündeln"],
		captions: [
			"Sieben Spalten enthalten je vier Münzen zu 25 Cent.",
			"Bündle vier Münzen. Viermal 25 Cent ergibt einen Euro.",
			"Sieben volle Gruppen ergeben sieben Euro, also 700 Cent.",
		],
		transfer:
			"Produkte darfst du umordnen und neu klammern. Nutze auch 0,25 als Viertel. 0,25 · 36 ist so leicht wie 36 : 4.",
		tip: "Suche zwei Faktoren mit einem glatten Produkt.",
		slips: [
			"Die mittlere Zahl darfst du verschieben.",
			"Das Rechenzeichen bleibt bei einem Tausch erhalten.",
		],
		job: "Berechne 0,5 · 9 · 40 auf zwei Wegen.",
		start: "Zuerst fasse ich",
		sample:
			"0,5 · 40 ergibt 20. Neunmal 20 ist 180. Oder ich halbiere am Ende das Produkt 9 · 40 = 360.",
		points: ["Faktoren gebündelt", "Zweiter Weg"],
		note: "Vertauschen spart Kopfrechenarbeit.",
		hints: [
			"Welche Zahl hebt eine Halbierung auf?",
			"Ein Faktor muss zwei sein.",
			"Eine Hälfte sind fünf Zehntel.",
		],
	},
	"vb-1-struktur": {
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
		tip: "Was bedeutet Punkt vor Strich?",
		slips: [
			"Du hast zuerst addiert. Dazu wäre eine Klammer nötig.",
			"Prüfe das Malzeichen zwischen zwei und sechs.",
		],
		job: "Zeige, wie Klammern den Wert von 1 + 2 · 0,5 ändern.",
		start: "Ohne Klammer",
		sample:
			"Ohne Klammer erhalte ich 1 + 1 = 2. Mit (1 + 2) · 0,5 halbiere ich die ganze Summe und erhalte 1,5.",
		points: ["Beide Terme", "Reihenfolge erklärt"],
		hints: [
			"Probiere es mit zwei gleichen Summanden.",
			"Nutze zwei Zahlen mit verschiedenen Vorzeichen.",
			"Für ein Produkt von 0 muss ein Faktor 0 sein.",
		],
		note: "Klammern vor Punkt vor Strich.",
	},
	"vb-2-kopf": {
		house: "Eisdiele",
		topic: "Im Kopf rechnen",
		hook: "Wie findest du ein Viertel von zwölf Kugeln und zwei extra?",
		calls: ["Viertel nehmen", "Zwei dazu"],
		captions: [
			"Zwölf Eiskugeln sind gleichmäßig auf vier Becher verteilt.",
			"Ein Becher enthält drei Kugeln. Das ist ein Viertel aller Kugeln.",
			"Zwei Kugeln kommen dazu. Im Becher liegen jetzt fünf.",
		],
		transfer:
			"Ersetze 0,5 durch eine Hälfte und 0,25 durch ein Viertel. Rechne Produkte vor Summen. Bei 0,5 · 18 − 4 nimmst du erst die Hälfte, dann ziehst du vier ab.",
		tip: "Teile zwanzig durch vier, bevor du addierst.",
		slips: [
			"Du brauchst nur ein Viertel der zwanzig.",
			"Die zusätzliche Eins fehlt noch.",
		],
		job: "Zeige zwei Wege für 0,5 · 18 − 4.",
		start: "Im Kopf",
		sample:
			"Ich halbiere 18 und ziehe vier ab. Das ergibt fünf. Oder ich halbiere 18 − 8, denn vier ist die Hälfte von acht.",
		points: ["Reihenfolge klar", "Beide Ergebnisse gleich"],
		note: "Brüche helfen beim Kopfrechnen.",
		hints: [
			"Stelle zuerst achtzehn Zehntel ein.",
			"Gehe von eins gleich weit nach links und rechts.",
			"Welche Zahl ergibt mit sich selbst multipliziert ein Viertel?",
		],
	},
	"vb-3-distributiv": {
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
		tip: "Zeichne sieben Reihen in zwei Farben.",
		slips: [
			"Auch die Drei kommt in jeder Reihe vor.",
			"Die Zahl sieben gibt an, wie oft die ganze Klammer vorkommt.",
		],
		job: "Zeige die zwei Rechenwege für das Feld.",
		start: "Zeilenweise",
		sample:
			"Zeilenweise rechne ich 4 · 5. Nach Farben rechne ich 4 · 2 + 4 · 3. Beides ergibt 20.",
		points: ["Zwei Terme angegeben", "Gleiches Ergebnis begründet"],
		hints: [
			"Probiere vier Gruppen mit je sechs Punkten.",
			"Wähle zwei entgegengesetzte Summanden.",
			"Wie ergeben fünf Gruppen zusammen dreißig?",
		],
		note: "Ein Faktor kann zu mehreren Summanden gehören.",
	},
	"vb-4-anteile": {
		house: "Gartenhaus",
		topic: "Anteil vom Anteil",
		hook: "Wie viel vom Garten gehört den Bienen?",
		calls: ["Hälfte reservieren", "Davon die Hälfte"],
		captions: [
			"Vier gleich große Beete bilden den ganzen Garten.",
			"Zwei Beete sind für Blumen reserviert. Das ist die Hälfte.",
			"Die Hälfte der Blumenfläche ist für Bienen. Das ist ein Beet von vier.",
		],
		transfer:
			"Achte auf das Ganze. Ein Drittel von drei Vierteln einer Flasche ist 1/3 · 3/4 = 1/4 der vollen Flasche.",
		tip: "Zeichne ein Rechteck und halbiere die gefärbte Hälfte.",
		slips: [
			"Zwei Hälften ergeben zusammen eins. Hier geht es um einen Teil der ersten Hälfte.",
			"Du brauchst noch den Anteil innerhalb der Hälfte.",
		],
		job: "Von zwölf Feldern sind drei Viertel grün. Ein Drittel davon blüht. Erkläre den Anteil.",
		start: "Zuerst markiere ich",
		sample:
			"Neun Felder sind grün. Drei davon blühen. Drei von zwölf entsprechen einem Viertel der ganzen Fläche.",
		points: ["Bezugsgröße gewechselt", "Anteil am Ganzen"],
		note: "Das zweite „von“ bezieht sich auf den ersten Teil.",
		hints: [
			"Wähle auf beiden Seiten denselben Bruch mit einem positiven Zähler.",
			"Lass die Nenner gleich und verkleinere den linken Zähler.",
			"Wähle gleiche Nenner. Nimm links einen Teil mehr.",
		],
	},
	"vb-5-sachaufgaben": {
		house: "Ufercafé",
		topic: "Mit Einheiten rechnen",
		hook: "Reicht ein Kilo Mehl für sechs Gäste?",
		calls: ["Auf sechs erhöhen", "Auf acht erhöhen"],
		captions: [
			"Für vier Gäste brauchst du 500 g Mehl.",
			"Eine Portion braucht 125 g. Für sechs brauchst du 750 g.",
			"Acht Portionen brauchen 1000 g = 1 kg. Für sechs bleibt also etwas übrig.",
		],
		transfer:
			"Skizziere jede Bezugsgröße. Ein Viertel von 40 Gästen sind zehn. Davon bestellen 20 % Tee, also zwei. Das sind 5 % aller Gäste. Prüfe die Größenordnung und vergleiche mit einer eigenen Umfrage.",
		tip: "Welcher Teil eines Viertels ist ein Fünftel?",
		slips: [
			"Das „von“ verlangt eine Multiplikation.",
			"Die zwanzig Prozent gelten nur für das Viertel.",
		],
		job: "Was bleibt von 5 € nach dem Kauf von 750 g Mehl zu 2 € je kg?",
		start: "Zuerst wandle ich um",
		sample:
			"750 g sind 0,75 kg. Das kostet 1,50 €. Von 5 € bleiben 3,50 €. Das ist mehr als bei einem ganzen Kilo.",
		points: ["Einheiten angeglichen", "Rückgeld geprüft"],
		hints: [
			"In einem Kilogramm stecken zehn Zehntelkilogramm.",
			"Stelle den Preis auf zwanzig Zehntel und halbiere dann den Zahlbetrag für die Menge.",
			"Ziehe die zweite Zahl von der ersten ab. Es bleiben vier Zehntel.",
		],
		note: "Erst die Einheiten angleichen.",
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
		tip: "Wie misst du den kürzesten Abstand der Parallelen?",
		slips: [
			"Die schräge Kante kann sich ändern, obwohl die Höhe gleich bleibt.",
			"Zwei Kanten addiert ergeben keinen senkrechten Abstand.",
		],
		job: "Erkläre, weshalb Schieben die Fläche hier erhält.",
		start: "Das Dreieck",
		sample:
			"Das Dreieck fehlt links und kommt rechts hinzu. Grundseite und Höhe bleiben gleich, also auch ihr Produkt.",
		points: ["Zerlegung erklärt", "Produkt genannt"],
		hints: [
			"Suche zwei Faktoren mit Produkt 24.",
			"Die schräge Kante soll senkrecht stehen.",
			"Wähle zuerst ein Maß, das beide Regler anbieten.",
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
		tip: "Lege eine gedrehte Kopie an.",
		slips: [
			"Für das Parallelogramm brauchst du zwei Dreiecke.",
			"Das Dreieck ist nur ein Teil des Parallelogramms.",
		],
		job: "Begründe die Division durch zwei.",
		start: "Die Kopie",
		sample:
			"Die Kopie ist gleich groß. Zusammen ergeben beide 18 m², also hat die Zeltwand 9 m².",
		points: ["Verdopplung dargestellt", "Fläche halbiert"],
		hints: [
			"Das doppelte Dreieck hat 24 Quadratzentimeter.",
			"Stelle beide Längen auf denselben Wert.",
			"Prüfe, ob das Produkt vor dem Halbieren 24 ergibt.",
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
		tip: "Welche beiden Seiten haben überall denselben Abstand?",
		slips: [
			"Die Schenkel laufen meist aufeinander zu.",
			"Auch die kürzere parallele Seite bestimmt die Fläche.",
		],
		job: "Leite die Trapezformel aus der Kopie her.",
		start: "Die beiden Trapeze",
		sample:
			"Die beiden Trapeze bilden ein Parallelogramm mit Grundseite a + c und Höhe h. Für ein Trapez halbiere ich das Produkt.",
		points: ["Neue Grundseite beschrieben", "Halbierung erklärt"],
		hints: [
			"Versuche den Mittelwert sechs und die Höhe vier.",
			"Passe die obere Kante der unteren an.",
			"Bei Höhe drei brauchst du eine mittlere Länge von sechs.",
		],
		note: "Die mittlere Breite mal Höhe ergibt die Trapezfläche.",
	},
	"fl-4-anwenden": {
		house: "Uferpark",
		topic: "Flächen schätzen",
		hook: "Wie groß ist die Wiese an der Flusskurve?",
		calls: ["Rahmen anlegen", "Ecke abziehen"],
		captions: [
			"Die Grenze der Wiese ist gekrümmt. Suche eine bekannte Ersatzfigur.",
			"Das Rechteck ist acht Meter lang und vier Meter breit. Seine 32 m² sind zu viel.",
			"Die freie Ecke ähnelt einem Dreieck mit vier Metern Grundseite und zwei Metern Höhe. Ziehe ungefähr vier Quadratmeter ab.",
		],
		transfer:
			"Miss Grundseite und senkrechte Höhe in deiner Skizze. Nenne bei einer Schätzung auch die Richtung. Der äußere Rahmen liefert eine obere Grenze.",
		tip: "Welche Strecke steht im rechten Winkel zur Grundseite?",
		slips: [
			"Eine schräge Seite kann länger sein als der Abstand.",
			"Addieren ergibt eine Länge und keine Fläche.",
		],
		job: "Schätze ein Beet in einem Rechteck von 6 m mal 4 m. An einer Ecke fehlt ungefähr ein Dreieck von 4 m Grundseite und 2 m Höhe.",
		start: "Vom Rechteck",
		sample:
			"Vom Rechteck mit 24 m² ziehe ich ungefähr 4 m² ab. Es bleiben etwa 20 m². Die gebogene Grenze macht das Ergebnis ungenau.",
		points: ["Dreieck halbiert", "Unsicherheit genannt"],
		note: "Eine Ersatzfigur liefert eine Näherung.",
		hints: [
			"Suche zwei Faktoren mit Produkt 24.",
			"Die schräge Kante soll senkrecht stehen.",
			"Wähle zuerst ein Maß, das beide Regler anbieten.",
		],
	},
	"fl-5-vergleichen": {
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
		tip: "Suche vertraute Teilfiguren.",
		slips: [
			"Die Linie verschiebt den Rand nicht.",
			"Die schräge Seite behält ihre Richtung.",
		],
		job: "Zeige zwei Wege zur Fläche des Leseraums.",
		start: "Beim Zerlegen",
		sample:
			"Beim Zerlegen addiere ich 12 und 8. Beim Ergänzen ziehe ich 4 von 24 ab. Beides ergibt 20 m².",
		points: ["Teilflächen addiert", "Lücke abgezogen"],
		hints: [
			"Das doppelte Dreieck hat 24 Quadratzentimeter.",
			"Stelle beide Längen auf denselben Wert.",
			"Prüfe, ob das Produkt vor dem Halbieren 24 ergibt.",
		],
		note: "Zerlegen und Ergänzen führen zur gleichen Fläche.",
	},
	"fl-6-oberflaeche": {
		house: "Netzturm",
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
		tip: "Stell dir das aufgefaltete Netz vor.",
		slips: [
			"Drei Kanten multipliziert ergeben ein Volumen.",
			"Zur Vorderseite gehören noch fünf weitere Flächen.",
		],
		job: "Wie viel Pappe braucht eine offene Schachtel mit 4 cm mal 3 cm Boden und 2 cm Höhe?",
		start: "Der Boden hat",
		sample:
			"Der Boden hat 12 cm². Dazu kommen zweimal 8 cm² und zweimal 6 cm². Das ergibt 40 cm² ohne Klebelaschen.",
		points: ["Boden einmal", "Vier Wände"],
		hints: [
			"Ein Würfel hat drei gleich lange Kanten.",
			"Probiere eine Grundfläche mit zwölf Kästchen und zwei Schichten.",
			"Teste einen Würfel mit vier Zentimetern Kantenlänge.",
		],
		note: "Drei Flächenpaare bilden die Oberfläche.",
	},
	"vo-1-messen": {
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
		tip: "Denke an die Würfel in jeder Schicht.",
		slips: [
			"Jeder Quader hat acht Ecken, egal wie viel hineinpasst.",
			"Eine Summe von Längen ist eine Länge.",
		],
		job: "Wie zählst du 3 · 2 · 3 Zentimeterwürfel?",
		start: "In jeder Schicht",
		sample:
			"In jeder Schicht liegen sechs Würfel. Drei Schichten ergeben 18 Würfel, also 18 cm³.",
		points: ["Schicht gezählt", "Höhe berücksichtigt"],
		hints: [
			"Ein Würfel hat drei gleich lange Kanten.",
			"Probiere eine Grundfläche mit zwölf Kästchen und zwei Schichten.",
			"Teste einen Würfel mit vier Zentimetern Kantenlänge.",
		],
		note: "Zähle auch verdeckte Würfel.",
	},
	"vo-2-einheiten": {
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
		tip: "Ein Liter füllt einen Würfel mit zehn Zentimetern Kantenlänge.",
		slips: [
			"Ein Liter enthält tausend kleine Zentimeterwürfel.",
			"Tausend Milliliter füllen einen ganzen Kubikdezimeter.",
		],
		job: "Wie viele Milliliter sind 2,5 l? Begründe am Würfel.",
		start: "Ein Liter entspricht",
		sample:
			"Ein Liter entspricht einem Kubikdezimeter mit 1000 Zentimeterwürfeln. Jeder steht für 1 ml. Also sind 2,5 l genau 2500 ml.",
		points: ["Einheiten verbunden", "Faktor erklärt"],
		hints: [
			"Ein Würfel hat drei gleich lange Kanten.",
			"Probiere eine Grundfläche mit zwölf Kästchen und zwei Schichten.",
			"Teste einen Würfel mit vier Zentimetern Kantenlänge.",
		],
		note: "Tausend Würfel je Stufe.",
	},
	"vo-3-quader": {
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
		tip: "Überlege, welche Einheit das Ergebnis haben soll.",
		slips: [
			"Meter und Zentimeter zählen verschieden große Schritte.",
			"Alle drei Raumrichtungen sind wichtig.",
		],
		job: "Wie viel Wasser ist in einem halb vollen Becken von 40 cm mal 2 dm mal 3 dm?",
		start: "Ich rechne in Dezimetern",
		sample:
			"40 cm sind 4 dm. Das Becken fasst 4 · 2 · 3 = 24 Liter. Die Hälfte sind 12 Liter.",
		points: ["Maße umgerechnet", "Füllstand beachtet"],
		hints: [
			"Ein Würfel hat drei gleich lange Kanten.",
			"Probiere eine Grundfläche mit zwölf Kästchen und zwei Schichten.",
			"Teste einen Würfel mit vier Zentimetern Kantenlänge.",
		],
		note: "Grundfläche mal Höhe.",
	},
	"vo-4-naeherung": {
		house: "Steinmuseum",
		topic: "Volumen schätzen",
		hook: "Wie viel Raum nimmt ein Fundstück ein?",
		calls: ["In eine Kiste legen", "Leerräume prüfen"],
		captions: [
			"Der Stein ist unregelmäßig. Du kannst seine Kanten nicht wie bei einem Quader messen.",
			"Die Kiste mit Innenmaßen 4 dm, 3 dm und 2 dm umschließt den Stein gerade.",
			"Der Quader fasst 24 Liter. An den Ecken bleibt Luft. Der Stein ist kleiner als die Kiste.",
		],
		transfer:
			"Miss größte Länge, Breite und Höhe. Das Produkt dieser drei Längen ergibt das Volumen des umschließenden Quaders. Nenne auch die Einheit und die Richtung deiner Schätzung.",
		tip: "Schau auf die leeren Ecken.",
		slips: [
			"In den Ecken der Kiste ist noch Platz.",
			"Die Rechnung mit drei Längen gibt einen Rauminhalt an.",
		],
		job: "Ein Stein passt ganz in einen Karton von 30 cm mal 20 cm mal 10 cm. Begründe eine obere Grenze.",
		start: "Der Karton",
		sample:
			"Der Karton fasst 6000 cm³ oder sechs Liter. Weil er auch Luft enthält, nimmt der Stein weniger als sechs Liter ein.",
		points: ["Volumen umgerechnet", "Grenze begründet"],
		note: "Leerräume machen den Schätzwert zu groß.",
		hints: [
			"Ein Würfel hat drei gleich lange Kanten.",
			"Probiere eine Grundfläche mit zwölf Kästchen und zwei Schichten.",
			"Teste einen Würfel mit vier Zentimetern Kantenlänge.",
		],
	},
	"vo-5-zerlegen": {
		house: "Lagerhaus",
		topic: "Quader zerlegen",
		hook: "Geht beim Teilen Platz verloren?",
		calls: ["Schnitt setzen", "Teile trennen"],
		captions: [
			"Die Kiste ist vier Würfel lang, drei breit und zwei hoch.",
			"Nach einem Viertel der Länge trennst du eine Scheibe mit sechs Würfeln ab.",
			"Links liegen sechs, rechts achtzehn Würfel. Zusammen sind es immer noch vierundzwanzig.",
		],
		transfer:
			"Beide Teile haben dieselbe Breite und Höhe. Du rechnest 1 · 3 · 2 + 3 · 3 · 2. Du kannst auch zuerst die Längen addieren.",
		tip: "Jeder Einheitswürfel gehört zu genau einem Teil.",
		slips: [
			"Auch der kleine Teil zählt.",
			"Volumina werden zusammengezählt. Beim Multiplizieren der Volumina entsteht keine Angabe in cm³.",
		],
		job: "Zerlege eine Kiste von 6 cm mal 2 cm mal 2 cm nach zwei Zentimetern.",
		start: "Links liegen",
		sample:
			"Links liegen 2 · 2 · 2 = 8 cm³. Rechts bleiben 4 · 2 · 2 = 16 cm³. Zusammen sind es 24 cm³.",
		points: ["Beide Längen", "Summe geprüft"],
		note: "Zerlegen ändert das Volumen nicht.",
		hints: [
			"Halbiere eine gerade Länge.",
			"Die erste Scheibe soll genau einen Zentimeter dick sein.",
			"Wähle etwa vier Zentimeter für jede Richtung.",
		],
	},
	"vo-6-zusammengesetzt": {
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
		tip: "Zeichne zuerst den vollständigen Quader.",
		slips: [
			"Gefragt ist der Körper, der übrig bleibt.",
			"Aus addierten Längen entsteht kein Volumen.",
		],
		job: "Vom Block mit 16 Würfeln fehlen oben vier. Erkläre beide Rechenwege.",
		start: "Am ganzen Block",
		sample:
			"Am ganzen Block fehlen vier der 16 Würfel. Oder ich addiere die zwei Schichten mit acht und vier Würfeln. Beide Wege ergeben zwölf.",
		points: ["Abgezogen", "Addiert"],
		hints: [
			"Versuche eine Grundfläche von zwanzig mit einer Lücke von zwei und Höhe zwei.",
			"Multipliziere die beiden Lochmaße mit der Höhe.",
			"Gleiche die drei Außenmaße an.",
		],
		note: "Addiere ohne Überlappung.",
	},
	"pr-1-grundgleichung": {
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
		tip: "Wie viel ist ein Hundertstel des Ganzen?",
		slips: [
			"Prozentangabe und Betrag haben verschiedene Einheiten.",
			"Bei gleichem Prozentsatz wächst der Teil mit dem Ganzen.",
		],
		job: "Benenne die drei Größen bei fünf von zwanzig Stimmen.",
		start: "Der Grundwert",
		sample:
			"Der Grundwert sind zwanzig Stimmen. Fünf Stimmen sind der Prozentwert. Der Prozentsatz ist 25 %.",
		points: ["Ganzes und Teil benannt", "Prozentsatz angegeben"],
		hints: [
			"Ein Viertel von hundert ist gesucht.",
			"Verdopple den Anteil aus der ersten Runde.",
			"Ziehe ein Viertel vom Ganzen ab.",
		],
		note: "Prozent bedeutet von hundert.",
	},
	"pr-2-schluss": {
		house: "Fernrohrladen",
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
		tip: "Was kostet ein Prozent?",
		slips: [
			"Hier wird neun als Grundwert benutzt. Es ist aber nur der Teil.",
			"Du brauchst Euro je Prozent, nicht Prozent je Euro.",
		],
		job: "Prüfe den alten Preis mit einer zweiten Rechnung.",
		start: "Von achtzig",
		sample:
			"Von achtzig Euro berechne ich drei Viertel. Das sind sechzig Euro, also stimmt der Ausgangspreis.",
		points: ["Ganzen Preis genannt", "Mit Anteil geprüft"],
		hints: [
			"Ein Viertel von hundert ist gesucht.",
			"Verdopple den Anteil aus der ersten Runde.",
			"Ziehe ein Viertel vom Ganzen ab.",
		],
		note: "Kläre zuerst, welche Größe gesucht ist.",
	},
	"pr-3-rabatt": {
		house: "Bootsverleih",
		topic: "Rabatt und Zinsen",
		hook: "Was zahlst du nach einem Viertel Rabatt?",
		calls: ["Rabatt abziehen", "Endpreis lesen"],
		captions: [
			"Der alte Preis ist 80 €. Jeder der vier gleichen Abschnitte steht für 20 €.",
			"Ein Abschnitt fällt weg. Die Ersparnis ist ein Viertel des Preises.",
			"Du bezahlst drei Abschnitte. Das sind 75 % oder 60 €.",
		],
		transfer:
			"Bei Zinsen ist das Kapital das Ganze. 2 % Jahreszins auf 300 € ergeben 6 € für ein Jahr. Die kommen zum Kapital hinzu.",
		tip: "Suche den Unterschied zwischen altem und neuem Preis.",
		slips: [
			"Übrig bleiben neun Zehntel des ursprünglichen Preises.",
			"Der alte Preis ist der Grundwert.",
		],
		job: "Vergleiche 5 % Rabatt und 5 % Jahreszins bei 200 €.",
		start: "Beide Anteile",
		sample:
			"Beide Anteile sind zehn Euro. Beim Rabatt zahle ich 190 €. Mit Zinsen habe ich nach einem Jahr 210 €.",
		points: ["Anteil berechnet", "Plus und Minus erklärt"],
		note: "Rabatt ziehst du ab, Zinsen zählst du dazu.",
		hints: [
			"Ein Viertel von hundert ist gesucht.",
			"Verdopple den Anteil aus der ersten Runde.",
			"Ziehe ein Viertel vom Ganzen ab.",
		],
	},
	"pr-4-texte": {
		house: "Zeitungshaus",
		topic: "Prozentpunkte",
		hook: "Wie stark wächst der Radanteil?",
		calls: ["Zehn markieren", "Fünf ergänzen"],
		captions: [
			"Von hundert Kindern fahren zunächst zehn mit dem Rad.",
			"Das ist jedes zehnte Kind. Zehn Prozent der Fläche sind markiert.",
			"Jetzt radeln fünfzehn. Die Änderung beträgt fünf Prozentpunkte. Bezogen auf die früheren zehn sind es fünfzig Prozent mehr.",
		],
		transfer:
			"Subtrahiere Prozentsätze für die Änderung in Prozentpunkten. Für die relative Änderung teile die Differenz durch den alten Wert. „Jeder Siebte“ meint einen von sieben.",
		tip: "Ziehe den früheren Prozentsatz vom neuen ab.",
		slips: [
			"Fünfzig Prozent beziehen sich auf den alten Anteil.",
			"Fünfzehn Prozent ist der neue Stand.",
		],
		job: "Ein Anteil steigt von 50 % auf 60 %. Beschreibe beide Änderungen.",
		start: "Der Unterschied",
		sample:
			"Der Unterschied sind zehn Prozentpunkte. Die zehn sind ein Fünftel von fünfzig, also zwanzig Prozent mehr.",
		points: ["Punkte bestimmt", "Alten Wert als Bezug"],
		note: "Prozentpunkte messen die Differenz zweier Prozentsätze.",
		hints: [
			"Ein Viertel von hundert ist gesucht.",
			"Verdopple den Anteil aus der ersten Runde.",
			"Ziehe ein Viertel vom Ganzen ab.",
		],
	},
	"da-1-haeufigkeit": {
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
			"Teile die absolute Häufigkeit einer Gruppe durch die Gesamtzahl. Sieben von elf Gästen sind 7/11 oder rund 64 %. Notiere Anzahlen und Anteile in zwei Tabellenspalten.",
		tip: "Was braucht man außer der Anzahl einer Gruppe?",
		slips: [
			"Ein Anteil liegt zwischen 0 und eins.",
			"Die Gesamtzahl ist nur der Nenner.",
		],
		job: "Wie würdest du sieben und vier Stimmen im Diagramm zeigen und vergleichen?",
		start: "Auf meiner Skala",
		sample:
			"Auf meiner Skala steht jedes Kästchen für eine Stimme. Die Säulen sind sieben und vier Kästchen hoch. Das sind zusammen elf Stimmen. Die erste Gruppe hat drei Stimmen mehr.",
		points: ["Skala erklärt", "Unterschied berechnet"],
		hints: [
			"Wähle dreimal dieselbe positive Anzahl.",
			"Drei aufeinanderfolgende Zahlen ergeben eine durch drei teilbare Summe.",
			"Erhöhe A über beide anderen Werte.",
		],
		note: "Jeder Strich steht für einen Fall.",
	},
	"da-2-diagramme": {
		house: "Wahlbüro",
		topic: "Kreise einteilen",
		hook: "Wie groß wird das grüne Stück im Kreisdiagramm?",
		calls: ["Stimmen zählen", "Kreis aufteilen"],
		captions: [
			"Vier von sechzehn Stimmen sind grün.",
			"Ein Viertel aller Stimmen gehört zur grünen Gruppe.",
			"Ein ganzer Kreis hat 360°. Ein Viertel davon ergibt einen Winkel von 90°.",
		],
		transfer:
			"Multipliziere jeden Anteil mit 360°. Zeichne mit dem Winkelmesser. In der Tabellenkalkulation markierst du Kategorien und Häufigkeiten und wählst das Kreisdiagramm. Für direkte Vergleiche eignen sich Säulen.",
		tip: "Ein Vollkreis besteht aus vier rechten Winkeln.",
		slips: [
			"Ein Prozent entspricht mehr als einem Grad.",
			"Hundertachtzig Grad sind ein halber Kreis.",
		],
		job: "Zeige, wie sechs von zwanzig Stimmen in einem Kreis aussehen.",
		start: "Der Anteil",
		sample:
			"6/20 sind 30 %. Der Winkel ist 0,3 · 360° = 108°. Die anderen Stimmen erhalten 252°.",
		points: ["Anteil ermittelt", "Winkel geprüft"],
		note: "Alle Winkel zusammen ergeben 360°.",
		hints: [
			"Wähle dreimal dieselbe positive Anzahl.",
			"Drei aufeinanderfolgende Zahlen ergeben eine durch drei teilbare Summe.",
			"Erhöhe A über beide anderen Werte.",
		],
	},
	"da-3-manipulation": {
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
		tip: "Vergleiche die sichtbaren Längen mit den Werten.",
		slips: [
			"Die aufgeschriebenen Zahlen bleiben unverändert.",
			"Der Mittelwert hängt von den Daten ab, nicht von der Achse.",
		],
		job: "Erkläre, weshalb 80 und 60 ab 40 wie das Doppelte aussehen.",
		start: "Die sichtbaren Höhen",
		sample:
			"Die sichtbaren Höhen sind 80 − 40 = 40 und 60 − 40 = 20. Wirklich doppelt wären 120 statt 80.",
		points: ["Startwert abgezogen", "Echten Wert geprüft"],
		hints: [
			"Beginne bei vier und wähle alle Werte darüber.",
			"Stelle drei gleiche Werte über dem Achsenanfang ein.",
			"Starte die Achse bei 0 und leere eine Gruppe.",
		],
		note: "Prüfe zuerst den Achsenanfang.",
	},
	"da-4-mittelwert": {
		house: "Leuchtturm",
		topic: "Mittelwert",
		hook: "Wie verteilst du die Leihräder am Leuchtturm gleichmäßig?",
		calls: ["Drei umstellen", "Eins umstellen"],
		captions: [
			"An vier Stationen stehen 2, 4, 6 und 8 Räder.",
			"Drei wechseln von der letzten zur ersten Station. Die Summe bleibt 20.",
			"Jetzt stehen an jeder Station fünf Räder. Das ist der Durchschnitt.",
		],
		transfer:
			"Teile die Summe durch die Anzahl. In der Tabellenkalkulation geht das mit MITTELWERT. Ersetze 8 durch 28. Das Mittel steigt auf 10, obwohl drei Stationen weniger Räder haben.",
		tip: "Verteile alle Gegenstände gleichmäßig.",
		slips: [
			"Die Differenz verrät nur, wie weit die äußeren Werte auseinanderliegen.",
			"Die Lage in der Liste berücksichtigt die Größe der anderen Werte nicht.",
		],
		job: "Erkläre, warum bei 2, 4, 6 und 28 der Durchschnitt täuschen kann.",
		start: "Der Durchschnitt beträgt",
		sample:
			"40 : 4 = 10. Drei Stationen haben weniger als zehn Räder. Die 28 zieht das Mittel nach oben.",
		points: ["Mittel berechnet", "Ausreißer benannt"],
		hints: [
			"Wähle dreimal dieselbe positive Anzahl.",
			"Drei aufeinanderfolgende Zahlen ergeben eine durch drei teilbare Summe.",
			"Erhöhe A über beide anderen Werte.",
		],
		note: "Teile die Summe durch die Anzahl.",
	},
};
