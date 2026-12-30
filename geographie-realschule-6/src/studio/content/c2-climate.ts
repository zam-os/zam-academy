// LB 2 — Wetter und Klima (5 lessons).
import { bonusClimateDiagram } from "../scenes/bonus";
import {
	climateChartScene,
	climateZonesScene,
	floodRunoffScene,
	forecastScene,
	weatherStationScene,
} from "../scenes/s2-climate";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusType,
	c,
	choice,
	mark,
	mixer,
	place,
	talk,
	tap,
	tune,
	type,
} from "./make";

export const CLIMATE_LESSONS: StudioLesson[] = [
	{
		id: "wetter-messen",
		picture: weatherStationScene,
		finalLook: "1",
		hook: "Prüfe unsere Wetterstation! Warum zeigt das Thermometer in der Sonne einen verfälschten Wert?",
		found:
			"Miss die *Lufttemperatur im Schatten*, *Niederschlag in mm* (= l/m²) und benenne *Windrichtung* immer nach der *Herkunft* der Luft!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Thermometer",
					say: "Im Schatten misst du 14 °C Lufttemperatur – direkte Sonne erwärmt das Gerät auf 24 °C (verfälscht)!",
				},
				{
					text: "Regenmesser",
					say: "6 mm im Regenmesser entsprechen *6 Litern Wasser auf 1 m²* Fläche!",
				},
				{
					text: "Windfahne",
					say: "*Westwind* heißt: Die Luft weht *von Westen* her!",
				},
			],
		},
		pieces: [
			{
				title: "Wetterelemente gezielt messen",
				text: "*Wetter* ist der Zustand der Luft an einem Ort zu einer bestimmten Zeit. Zu den Wetterelementen zählen *Temperatur*, *Niederschlag*, *Bewölkung*, *Windrichtung*, *Windgeschwindigkeit* und *Luftfeuchtigkeit*.",
				look: "0",
				chips: [
					[
						c("sun", "Temperatur (°C) · Bewölkung", "Wärme & Himmel"),
						c("water", "Niederschlag (mm) · Wind", "Feuchte & Luft"),
					],
				],
			},
			{
				title: "Warum Schatten beim Thermometer Pflicht ist",
				text: "Ein *Thermometer* misst die Lufttemperatur nur im *Schatten* an einem gut belüfteten Ort richtig. Direkte Sonneneinstrahlung erwärmt das Gehäuse und verfälscht den Wert deutlich nach oben.",
				look: "1",
				chips: [
					[
						c("land", "Schatten + belüftet", "fair gemessen"),
						c("fire", "Sonne heizt Gerät auf", "Messfehler!"),
					],
				],
			},
			{
				title: "Regen in Millimetern und Wind nach Herkunft",
				text: "Im frei stehenden *Regenmesser* entspricht *1 mm* genau *1 Liter Wasser pro m²* (6 mm = 6 l/m²). Eine *Windfahne* nennt die *Herkunft* der Luft: *Westwind* kommt von Westen. Vergleiche nur gleiche Messzeiten!",
				look: "2",
				chips: [
					[
						c("water", "6 mm = 6 l auf 1 m²", "Regenmesser"),
						c("map", "Westwind = von Westen", "Windfahne"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welches Messgerät gehört wozu?",
				"Ordne jeden Messwert dem richtigen Instrument zu.",
				[
					["thermo", "Thermometer", "fire"],
					["regen", "Regenmesser", "water"],
					["wind", "Windfahne", "map"],
				],
				[
					["14 °C im Schatten gemessen", "thermo", "Grad Celsius ist die Einheit der Temperatur."],
					["6 mm Niederschlag seit gestern 12 Uhr", "regen", "Millimeter gibt die Höhe des gesammelten Regenwassers an."],
					["Wind kommt aus Westen (Westwind)", "wind", "Die Windfahne zeigt die Herkunft der Luft."],
					["18 °C an einem schattigen, belüfteten Platz", "thermo", "Das Thermometer erfasst die Lufttemperatur."],
				],
				"Klasse! Jedes Messgerät sitzt an der richtigen Stelle.",
			),
			mixer(
				"Messfehler beim Wetterprotokoll vermeiden",
				"Wähle jeweils die fachlich richtige Messregel.",
				["0", "1", "2", "3"],
				[
					[
						"Um die Lufttemperatur fair zu messen, hängst du das Thermometer",
						[
							["in den Schatten", "Genau: Ohne direkte Sonne misst du die Luft, nicht das erhitzte Gerät.", true],
							["auf eine sonnige Fensterbank", "Direkte Sonne verfälscht den Wert stark nach oben."],
							["direkt über eine Heizung", "Die Heizung erwärmt das Gerät künstlich."],
						],
						".",
					],
					[
						"Nach einem Tag stehen 6 mm im Regenmesser. Auf 1 m² Fläche sind das genau",
						[
							["6 Liter Wasser", "Genau: 1 mm Niederschlag entspricht 1 l auf 1 m².", true],
							["600 Liter Wasser", "1 mm entspricht 1 Liter pro m², nicht 100 Litern."],
							["0,6 Milliliter Wasser", "6 mm auf einem Quadratmeter sind ganze 6 Liter."],
						],
						".",
					],
					[
						"Wenn die Luft von Norden nach Süden strömt, notierst du im Protokoll",
						[
							["Nordwind", "Richtig: Die Windrichtung nennt immer die Herkunft.", true],
							["Südwind", "Südwind käme aus Süden, nicht aus Norden."],
							["Windstille", "Die Luft bewegt sich deutlich."],
						],
						".",
					],
				],
				"Stark! Dein Wetterprotokoll liefert verlässliche Daten.",
			),
			mark(
				"notes",
				"Was gehört in ein vollständiges Wetterprotokoll?",
				"Tippe die zwei UNVERZICHTBAREN Angaben neben dem Messwert an.",
				[
					["Ort und feste Uhrzeit der Messung", "Genau! Nur gleiche Orte und Messzeiten sind vergleichbar.", true],
					["Die genaue Größe des Messprotokoll-Hefts", "Das Papierformat beeinflusst keine Messwerte."],
					["Messgröße mit passender Einheit (°C, mm)", "Genau! Eine Zahl ohne Einheit ist nicht eindeutig.", true],
					["Ein geschätzter Wert vom Vortag ohne Messung", "Geschätzte Werte ersetzen keine echte Messung."],
				],
				"Perfekt! So kannst du eine ganze Schulwoche sauber protokollieren.",
			),
		],
		tip: "Überlege, ob die Bezeichnung die Herkunft oder das Ziel der strömenden Luft nennt.",
		slips: [
			"Nach Westen weht ein Ostwind – der Name nennt immer die Herkunft.",
			"Windrichtung allein sagt noch nichts darüber aus, wo es regnet.",
		],
		practice: [
			choice(
				"p1",
				"Warum misst man die Lufttemperatur mit einem Thermometer im Schatten?",
				"Weil direkte Sonne das Gerät erwärmt und den Messwert verfälscht.",
				[
					["Weil die Luft im Schatten kälter ist als die tatsächliche Lufttemperatur.", "Im belüfteten Schatten misst man genau die Lufttemperatur."],
					["Weil Thermometer in der Sonne grundsätzlich auf 0 °C stehen bleiben.", "In der Sonne zeigt das Gerät zu hohe Werte an."],
				],
				"Direkte Sonneneinstrahlung heizt das Thermometer selbst auf – nur im *belüfteten Schatten* misst du die Lufttemperatur.",
				"Was erwärmt die Sonne außer der Luft, wenn sie direkt auf das Thermometer scheint?",
			),
			type(
				"p2",
				"Im frei stehenden Regenmesser stehen nach 24 Stunden genau 8 mm Wasser. Wie viele Liter Regen sind das auf 1 m²?",
				["8", "8 l", "8 Liter", "8 l/m2"],
				"1 mm Niederschlag entspricht genau 1 Liter auf 1 m² – bei 8 mm sind es also *8 l*.",
				"Wie viele Liter pro Quadratmeter entsprechen 1 mm im Regenmesser?",
			),
			tap(
				"p3",
				"Tippe die zwei Geräte an, mit denen du Niederschlag und Windgeschwindigkeit misst.",
				["Regenmesser", "Windmesser", "Lineal", "Kompass allein"],
				[0, 1],
				"Der *Regenmesser* misst Niederschlag in mm, der *Windmesser* die Windgeschwindigkeit.",
				"Welche zwei Instrumente erfassen Regenmenge und Stärke des Windes?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Zwei Gruppen messen gleichzeitig 18 °C und 24 °C; ein Thermometer liegt auf einer sonnigen Fensterbank. Wie prüfst du die Ursache fair?",
				"Beide Geräte an denselben schattigen, belüfteten Ort legen und abwarten.",
				[
					["Einfach den Mittelwert 21 °C ins Protokoll schreiben, ohne etwas umzustellen.", "Der Mittelwert beseitigt den Messfehler durch die Sonne nicht."],
					["Das zweite Thermometer ebenfalls in die Sonne legen, damit beide gleich hoch anzeigen.", "Dann liefern beide Geräte verfälschte Werte."],
				],
				"Erst am *selben schattigen, belüfteten Ort* zeigt sich, ob die Sonne oder ein Gerätefehler die Abweichung verursacht hat.",
			),
			bonusChoice(
				"b2",
				"Ein Regenmesser steht direkt unter dem Vordach einer Sporthalle. Warum ist der Messwert unbrauchbar?",
				"Das Dach schirmt Regen ab oder lässt Wasser vom Dach hineintropfen.",
				[
					["Weil Regenmesser nur drinnen im warmen Klassenzimmer genau messen.", "Im Innenraum fällt gar kein Regen hinein."],
					["Weil Millimeter nur auf Rasenflächen gelten, nicht über Asphalt.", "Entscheidend ist der freie, unbehinderte Stand ohne Abschirmung."],
				],
				"Ein Regenmesser muss *frei stehen*, damit weder Schatten von Dächern noch abtropfendes Wasser das Ergebnis verfälschen.",
			),
		],
		jobs: [
			"Plane eine tägliche Wetterbeobachtung für deine Schulwoche mit drei Wetterelementen und Einheiten.",
			"Extra: Zwei Gruppen messen gleichzeitig 18 °C und 24 °C (eine in der Sonne). Beschreibe, wie du die Ursache prüfst.",
		],
		starts: [
			"Ich messe jeden Tag um … Uhr an einem …",
			"Für Temperatur, Niederschlag und Wind notiere ich …",
		],
		topic: "Wetterelemente im Schatten und frei stehend messen",
		note: "Ort, Zeit, Schatten, mm = l/m² & Windherkunft.",
	},
	{
		id: "wetter-vorhersage",
		picture: forecastScene,
		finalLook: "2",
		hook: "Vergleiche zwei Wetterberichte für München! Was verrät dir, ob ein Vergleich fair ist?",
		found:
			"Prüfe vor jedem Vergleich *Ort*, *Zeitraum* und *Ausgabestand* – und trenne *Vorhersage* (möglich) von *Beobachtung* (bereits gemessen)!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Messung & Radar",
					say: "*Satellit* (Wolken), *Radar* (gegenwärtiger Regen) und Stationen liefern Daten für Rechenmodelle.",
				},
				{
					text: "Berichte A vs. B",
					say: "Fiktives Beispiel München: A sagt 16 Uhr Schauer, B sagt 14–18 Uhr offen → Beginn bleibt unsicher!",
				},
				{
					text: "Fairer Vergleich",
					say: "Vergleiche immer nur *gleichen Ort*, *gleiche Stunden* und *gleichen Ausgabestand* – und prüfe am Folgetag selbst!",
				},
			],
		},
		pieces: [
			{
				title: "Woher Wettervorhersagen stammen",
				text: "*Satellitenbilder* zeigen Wolken, *Radar* zeigt aktuellen Niederschlag und *Messstationen* erfassen Werte am Boden. *Wettermodelle* berechnen daraus mögliche Entwicklungen – ein Regensymbol meint meist wahrscheinlichen Regen im Zeitraum.",
				look: "0",
				chips: [
					[
						c("map", "Satellit · Radar · Station", "Daten"),
						c("water", "Rechenmodelle → möglich", "Prognose"),
					],
				],
			},
			{
				title: "Vorhersage vs. Beobachtung trennen",
				text: "Eine *Beobachtung* beschreibt bereits gemessenes oder gesehenes Wetter (z. B. 3 mm im Regenmesser um 12 Uhr). Eine *Vorhersage* beschreibt künftiges Wetter, das mit einer gewissen *Unsicherheit* eintreten kann.",
				look: "1",
				chips: [
					[
						c("land", "bereits gemessen", "Beobachtung"),
						c("sun", "künftig · mit Unsicherheit", "Vorhersage"),
					],
				],
			},
			{
				title: "Zwei Quellen fair vergleichen",
				text: "Prüfe vor jedem Vergleich *Ort*, *Zeitraum* und *Ausgabestand*. Zeigen zwei Berichte für München nachmittags Schauer, aber unterschiedliche Uhrzeiten, benenne sowohl das Gemeinsame als auch die *Unsicherheit*!",
				look: "2",
				chips: [
					[
						c("map", "Ort · Zeitraum · Stand", "Prüfcheck"),
						c("people", "am Folgetag selbst prüfen", "Auswertung"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Beobachtung, Vorhersage oder Auswertung?",
				"Ordne jeden Satz der richtigen Kategorie zu.",
				[
					["beob", "Beobachtung", "land"],
					["vor", "Vorhersage", "sun"],
					["ausw", "Auswertung", "map"],
				],
				[
					["Um 12 Uhr stehen 3 mm Wasser im Regenmesser.", "beob", "Der Wert ist schon tatsächlich gemessen."],
					["Morgen Nachmittag sind in München Schauer möglich.", "vor", "Die Aussage betrifft künftiges Wetter."],
					["Der angekündigte Regen begann laut Protokoll zwei Stunden später.", "ausw", "Hier vergleichst du Prognose und eigene Messung."],
					["Aktuell zeigt der Himmel fast keine Wolken.", "beob", "Das ist eine gegenwärtige Beobachtung."],
				],
				"Stark! Beobachtung, Prognose und Rückblick sauber getrennt.",
			),
			talk(
				"Wettervergleich für den Wandertag",
				"Lukas vergleicht zwei Wetter-Apps für Garmisch. Hilf ihm fair zu urteilen!",
				"lukas",
				"kian",
				[
					[
						"Meine App zeigt Sonne für „Alpen“, deine zeigt Regen für Garmisch um 15 Uhr. Eine muss lügen!",
						[
							["Stell erst beide auf denselben Ort, dieselbe Stunde und denselben Ausgabestand ein!", "Genau! Vorher sind beide Angaben gar nicht vergleichbar.", true],
							["Nimm einfach die App mit dem hübscheren Sonnensymbol.", "Die Gestaltung sagt nichts über die Treffergenauigkeit aus."],
							["Wettermodelle raten immer nur – Vergleichen lohnt sich nie.", "Modelle rechnen aus echten Messdaten und lassen sich fair vergleichen."],
						],
					],
					[
						"Jetzt stehen beide auf Garmisch, Samstag: A sagt Schauer ab 12 Uhr, B ab 15 Uhr. Was schreiben wir der Klasse?",
						[
							["Samstagnachmittag in Garmisch sind Schauer möglich; der genaue Beginn ab Mittag ist unsicher.", "Perfekt: Ort, Zeitraum, Erwartung und Unsicherheit klar benannt!", true],
							["Es wird garantiert den ganzen Samstag kein einziger Tropfen fallen.", "Beide Berichte erwarten nachmittags Regen."],
							["Regen beginnt auf die Minute genau um 13:30 Uhr.", "Aus zwei abweichenden Zeiten entsteht kein minutengenaues Versprechen."],
						],
					],
				],
				"Super, dann packen wir sicherheitshalber Regenjacken ein!",
				"Vorbildlich verglichen!",
			),
			mark(
				"notes",
				"Zwei echte Vorhersage-Grundlagen finden",
				"Tippe die zwei richtigen Aussagen über Wetterdaten an.",
				[
					["Satelliten erfassen Wolken und Wetterradar zeigt aktuellen Niederschlag.", "Genau! Zusammen mit Bodenstationen speisen sie die Rechenmodelle.", true],
					["Ein einzelnes Regensymbol bedeutet immer ununterbrochenen Dauerregen über 24 Stunden.", "Falsch: Es zeigt meist nur an, dass im Zeitraum Niederschlag möglich ist."],
					["Erst die eigene Beobachtung am nächsten Tag zeigt, was wirklich eingetreten ist.", "Genau! So prüfst du Vorhersagen im Nachhinein.", true],
					["Zwei Berichte mit unterschiedlichem Ausgabestand darf man ohne Hinweis vergleichen.", "Falsch: Ein älterer Stand kennt neuere Messdaten noch nicht."],
				],
				"Top! Du liest Wetterberichte kritisch und genau.",
			),
		],
		tip: "Überlege, welche Rahmenangaben gleich sein müssen, bevor zwei Quellen vergleichbar sind.",
		slips: [
			"Symbolfarben sind Gestaltungssache und verändern keine Messdaten.",
			"Schriftarten sagen nichts über Ort, Zeitraum oder Aktualität aus.",
		],
		practice: [
			choice(
				"p1",
				"Woran erkennst du eindeutig den Unterschied zwischen einer Wetterbeobachtung und einer Vorhersage?",
				"Beobachtung erfasst schon eingetretenes Wetter, Vorhersage erwartetes künftiges Wetter.",
				[
					["Beobachtungen stehen nur im Fernsehen, Vorhersagen nur in Zeitungen.", "Beide können in verschiedenen Medien erscheinen."],
					["Vorhersagen enthalten nie Uhrzeiten, Beobachtungen nie Orte.", "Beide brauchen klare Orts- und Zeitangaben."],
				],
				"Eine *Beobachtung* beschreibt bereits gemessenes Wetter; eine *Vorhersage* beschreibt wahrscheinliches *künftiges* Wetter.",
				"Geht es um etwas bereits Gemessenes oder um eine künftige Entwicklung?",
			),
			choice(
				"p2",
				"Was bedeutet ein einzelnes Regensymbol in einer Wetterübersicht für den Nachmittag?",
				"Dass im betrachteten Zeitraum Niederschlag möglich oder wahrscheinlich ist.",
				[
					["Dass es garantiert jede einzelne Minute genau 50 mm regnet.", "Ein Symbol nennt weder Dauer noch exakte Millimeter."],
					["Dass die Messung bereits gestern abgeschlossen wurde.", "Es handelt sich um eine Prognose für den kommenden Zeitraum."],
				],
				"Ein Regensymbol fasst die *Möglichkeit oder Wahrscheinlichkeit* von Niederschlag im Zeitraum zusammen.",
				"Zeigt ein kleines Symbol eine Garantie oder eine Wahrscheinlichkeit?",
			),
			tap(
				"p3",
				"Tippe die zwei Datenquellen an, aus denen Wettermodelle aktuelle Informationen über Wolken und Niederschlag erhalten.",
				["Satellitenbilder", "Wetterradar", "Straßenkarten", "Länderflaggen"],
				[0, 1],
				"*Satellitenbilder* zeigen Wolken, *Radar* erfasst aktuellen Niederschlag – zusammen mit Bodenstationen liefern sie die Modellbasis.",
				"Welche zwei Quellen liefern echte meteorologische Mess- oder Bilddaten?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Bericht A (Stand 6 Uhr) meldet für Regensburg trocken; Bericht B (Stand 13 Uhr) meldet ab 16 Uhr Gewitter. Warum widersprechen sich die Quellen nicht unbedingt „fehlerhaft“?",
				"Bericht B nutzt sieben Stunden neuere Mess- und Radardaten.",
				[
					["Weil Bericht A eigentlich für ein anderes Jahr erstellt wurde.", "Es geht um den aktuelleren Ausgabestand desselben Tages."],
					["Weil Gewitter grundsätzlich nie vor 12 Uhr in einem Modell vorkommen dürfen.", "Neuere Beobachtungen verbessern kurzfristige Prognosen deutlich."],
				],
				"Ein neuerer *Ausgabestand* bezieht frische Radar- und Stationsdaten ein – darum muss der Stand immer mitgeprüft werden!",
			),
			bonusChoice(
				"b2",
				"Für ein Gebirgstal meldet Quelle 1 „Sonne“, Quelle 2 „Schauer“ – ohne Höhenangabe. Welche Rückfrage ist am wichtigsten?",
				"Gelten beide Angaben für exakt denselben Talort oder für verschiedene Höhenlagen?",
				[
					["Welche der beiden Webseiten mehr Werbebanner anzeigt?", "Werbung ändert nichts an der meteorologischen Aussage."],
					["Ob beide Berichte genau dasselbe Wolkensymbol für Schauer verwenden?", "Symbole variieren je nach Anbieter; entscheidend sind Ort, Höhe, Stunde und Stand."],
				],
				"Im Gebirge unterscheiden sich *Talort* und *Gipfellage* oft stark – ein fairer Vergleich prüft den exakten Ort und Zeitraum.",
			),
		],
		jobs: [
			"Formuliere aus zwei leicht abweichenden Berichten für Garmisch eine klare Vorhersage samt Unsicherheit.",
			"Extra: Erkläre zwei Gründe für abweichende Angaben zwischen „Alpen“ und einem Talort und plane einen fairen Vergleich.",
		],
		starts: [
			"Für Garmisch erwarten beide Berichte am Samstag …",
			"Unsicher bleibt dabei …",
		],
		topic: "Wetterquellen fair vergleichen und Unsicherheit nennen",
		note: "Ort, Zeitraum, Ausgabestand & Unsicherheit prüfen.",
	},
	{
		id: "klimadiagramm",
		picture: climateChartScene,
		finalLook: "0",
		hook: "Schiebe den Regler über unsere drei Übungs-Klimaprofile und vergleiche Temperaturkurve und Regen!",
		found:
			"Ein *Klimadiagramm* zeigt *30-Jahres-Mittel* von *Temperatur (°C, Linie)* und *Niederschlag (mm, Balken)* – lies immer an der passenden Achse!",
		explore: {
			kind: "slide",
			from: "Binnenland",
			to: "Mittelmeer",
			label: "Übungs-Klimaprofil auswählen",
			stops: [
				"Binnenland (fiktiv): Jan −4 °C, Jul 22 °C → große Spanne von 26 °C, Sommerregen (608 mm/Jahr).",
				"Atlantik (fiktiv): Jan 5 °C, Jul 18 °C → geringe Spanne von 13 °C, ganzjährig Regen (1 002 mm/Jahr).",
				"Mittelmeer (fiktiv): Jan 9 °C, Jul 26 °C → Spanne 17 °C, trockener Sommer und regenreicher Winter (675 mm/Jahr)!",
			],
			goal: 2,
		},
		pieces: [
			{
				title: "Klima statt Einzelwetter",
				text: "*Klima* beschreibt typische Wetterbedingungen und Schwankungen über einen langen Zeitraum – für Normalwerte meist *30 Jahre*. Ein einzelner kalter Apriltag ändert das Klima eines Ortes nicht.",
				look: "1",
				chips: [
					[
						c("map", "typischer Verlauf · 30 Jahre", "Klima"),
						c("sun", "einzelner Tag / Woche", "Wetter"),
					],
				],
			},
			{
				title: "Zwei Größen, zwei getrennte Achsen",
				text: "Ein typisches *Klimadiagramm* zeigt pro Monat zwei Größen: die mittlere *Temperatur in °C* (hier rote Linie) und die mittlere *Niederschlagssumme in mm* (hier blaue Balken). Lies zuerst Ort, Höhe, Zeitraum und beide Skalen!",
				look: "0",
				chips: [
					[
						c("fire", "Temperatur in °C (Linie)", "linke Achse"),
						c("water", "Niederschlag in mm (Balken)", "rechte Achse"),
					],
				],
			},
			{
				title: "Spanne, Jahressumme und Skalenregel prüfen",
				text: "Im Binnenland-Profil liegt Januar bei *−4 °C* und Juli bei *22 °C* → *26 °C* Unterschied. Alle 12 Monatsbalken addiert ergeben den Jahresniederschlag. Für Trockenzeiten (Walter-Lieth) prüfe zuerst, ob die Skala das Verhältnis *P = 2 · T* nutzt!",
				look: "2",
				chips: [
					[
						c("fire", "Max − Min = Spanne", "Temperatur"),
						c("water", "Summe aller 12 Monate", "Jahresregen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Wohin gehört jede Angabe im Klimadiagramm?",
				"Ordne die Aussagen der passenden Achse oder den Metadaten zu.",
				[
					["temp", "Temperaturlinie (°C)", "fire"],
					["regen", "Niederschlagsbalken (mm)", "water"],
					["meta", "Metadaten", "map"],
				],
				[
					["Im Juli beträgt das Mittel 22 °C.", "temp", "Temperaturen liest du an der °C-Achse ab."],
					["Im März fallen durchschnittlich 40 mm.", "regen", "Niederschlagssummen stehen an der mm-Achse."],
					["Messperiode über 30 Jahre, Höhe 120 m.", "meta", "Zeitraum und Höhe gehören in die Kopfdaten."],
					["Im Januar liegt der Wert bei −4 °C.", "temp", "Minusgrade stehen auf der Temperaturskala."],
				],
				"Klasse! Du verwechselst keine der beiden Skalen.",
			),
			tune(
				"Übungsprofile nach Daten einstellen",
				"Stelle jeweils das Klimaprofil ein, das zur Beschreibung passt.",
				[
					{
						id: "p",
						label: "Klimaprofil",
						stops: ["Binnenland", "Atlantik", "Mittelmeer"],
					},
				],
				[0],
				([p]) =>
					[
						"Binnenland: −4 °C bis 22 °C (Spanne 26 °C) · 608 mm.",
						"Atlantik: 5 °C bis 18 °C (Spanne 13 °C) · 1 002 mm.",
						"Mittelmeer: 9 °C bis 26 °C (Spanne 17 °C) · 675 mm (Sommer trocken).",
					][p],
				[
					[
						"Stelle das Profil mit der kleinsten Temperaturspanne (13 °C) ein.",
						([p]) => p === 1,
						"An der Atlantikküste dämpft das Meer die Schwankung am stärksten.",
					],
					[
						"Stelle das Profil mit trockenem Sommer und regenreichem Winter ein.",
						([p]) => p === 2,
						"Schau auf niedrige Sommerbalken und hohe Winterbalken.",
					],
				],
				"Stark! Beide Klimamuster sofort am Diagramm erkannt.",
				{ look: ([p]) => String(p) },
			),
			mark(
				"notes",
				"Klimadiagramm-Regeln prüfen",
				"Tippe die zwei RICHTIGEN Aussagen zum Lesen und Zeichnen an.",
				[
					["Für den Jahresniederschlag addierst du alle zwölf Monatswerte.", "Genau! Die Summe der 12 Balken ergibt den Jahresniederschlag.", true],
					["Wenn im Juli kaum Regen fällt, muss das ganze Jahr trocken sein.", "Falsch: Im Winter können sehr hohe Niederschläge fallen!"],
					["Vor der Trockenzeit-Regel (P und 2 · T) prüfst du zuerst den Achsenmaßstab.", "Genau! Nur bei passender 1 : 2-Skala lässt sich das direkt ablesen.", true],
					["Klima lässt sich sicher aus einer einzigen Aprilwoche bestimmen.", "Falsch: Klima beschreibt langjährige Werte, meist über 30 Jahre."],
				],
				"Hervorragend! Du liest Klimadiagramme wie ein Profi.",
			),
		],
		tip: "Zähle zuerst den Abstand von −4 °C bis 0 °C und dann weiter bis 22 °C.",
		slips: [
			"Bei 18 °C hättest du 22 minus 4 gerechnet, statt den Weg unter 0 °C mitzuzählen.",
			"22 °C ist nur der Abstand von 0 °C bis Juli – die 4 °C unter null fehlen noch.",
		],
		practice: [
			choice(
				"p1",
				"Welche zwei Monatsgrößen zeigt ein typisches Klimadiagramm gemeinsam?",
				"Mittlere Temperatur (°C) und mittlere Niederschlagssumme (mm).",
				[
					["Vorherrschende Windrichtung und mittlere Windstärke in km/h.", "Windwerte stehen nicht in einem Standard-Klimadiagramm."],
					["Tageshöchstwert eines einzelnen Montags und Luftdruck in Pascal.", "Ein Klimadiagramm zeigt langjährige Monatsmittel, keine Einzelwerte."],
				],
				"Ein Klimadiagramm verknüpft die monatliche *Mitteltemperatur (°C)* mit der monatlichen *Niederschlagssumme (mm)*.",
				"Welche zwei Größen werden mit Linie und Balken je Monat dargestellt?",
			),
			type(
				"p2",
				"Über wie viele Jahre werden Klimanormalwerte üblicherweise gemittelt (Zahl)?",
				["30", "30 Jahre", "30 Jahren"],
				"Klimanormalwerte stützen sich üblicherweise auf einen Zeitraum von *30 Jahren*.",
				"Es ist ein Zeitraum von mehreren Jahrzehnten – keine einzelne Woche.",
			),
			choice(
				"p3",
				"Im Sommer sind die Niederschlagsbalken sehr niedrig. Warum darfst du das ganze Jahr noch nicht „trocken“ nennen?",
				"Weil im Winter und Herbst viel Regen fallen kann.",
				[
					["Weil blaue Balken immer die Temperatur in Grad Celsius zeigen.", "Blaue Balken stehen für den Niederschlag, nicht für die Temperatur."],
					["Weil im Sommer grundsätzlich nirgendwo Messungen stattfinden.", "Die niedrigen Balken zeigen echte Messwerte für den Sommer, nicht fehlende Daten."],
				],
				"Auch bei trockenem Sommer (wie am Mittelmeer) können Herbst und Winter sehr niederschlagsreich sein – immer *alle 12 Monate* prüfen!",
				"Welcher Teil des Jahres fehlt, wenn du nur auf Juni, Juli und August schaust?",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Lies im Vergleichsbild ab: Um wie viele °C ist die Jahrestemperaturspanne am Mittelmeer größer als am Atlantik?",
				["4", "4 °C", "4 Grad"],
				"Mittelmeer: 26 °C − 9 °C = 17 °C; Atlantik: 18 °C − 5 °C = 13 °C; Unterschied: 17 °C − 13 °C = *4 °C*!",
				"Berechne erst beide Spannen (Max − Min) getrennt und bilde dann die Differenz.",
				bonusClimateDiagram,
			),
			bonusType(
				"b2",
				"Ein Küstenort meldet im Winter 4 °C und im Sommer 22 °C; ein Binnenlandort meldet −5 °C und 21 °C. Um wie viele °C ist die Jahrestemperaturspanne im Binnenland größer?",
				["8", "8 °C", "8 Grad"],
				"Binnenland: 21 °C − (−5 °C) = *26 °C*; Küste: 22 °C − 4 °C = *18 °C*; Unterschied: 26 °C − 18 °C = *8 °C*!",
				"Berechne erst für beide Orte den Abstand zwischen kältestem und wärmstem Monat – achte beim Binnenlandort auf das Minuszeichen.",
			),
		],
		jobs: [
			"Beschreibe dein eigenes Jan–Mär-Diagramm aus dem Binnenland-Profil (Temperatur und Niederschlag mit Einheiten).",
			"Extra: Ein Freund nennt einen Ort mit trockenem Sommer pauschal „das ganze Jahr trocken“. Erkläre, wie du das prüfst.",
		],
		starts: [
			"Auf der Monatsachse trage ich …, links … und rechts …",
			"Von Januar bis März steigt die Temperatur von …",
		],
		topic: "Klimadiagramme auswerten und eigene Balken/Kurven zeichnen",
		note: "30 Jahre · °C-Linie & mm-Balken sauber trennen.",
	},
	{
		id: "klimaraeume",
		picture: climateZonesScene,
		finalLook: "1",
		hook: "Erkunde Europas Klimaräume auf der Karte! Warum bleiben Norwegens Küsten milder als das Binnenland?",
		found:
			"*Breitenlage*, *Höhe*, *Meeresentfernung* und der warme *Nordatlantikstrom* prägen Europas Klima – und damit auch *Hartlaubpflanzen* und *Nadelwald*!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Atlantik & Strom",
					say: "Der *Nordatlantikstrom* bringt warmes Wasser; mit Westwinden entstehen *maritime* milde Winter!",
				},
				{
					text: "Binnenland",
					say: "Weit weg vom Meer erwärmt und kühlt Land rasch → *kontinental* mit großer Jahresschwankung!",
				},
				{
					text: "Mittelmeer",
					say: "Heiß-trockene Sommer, milde feuchte Winter → *Hartlaubpflanzen* (z. B. Steineiche) bremsen Wasserverlust!",
				},
				{
					text: "Skandinavien & Höhe",
					say: "Im Norden oder in großer Höhe wird die Wachstumszeit kurz: *Nadelwald* geht in offene Vegetation über.",
				},
			],
		},
		pieces: [
			{
				title: "Vier Klimafaktoren wirken zusammen",
				text: "*Breitenlage* (Sonnenstand und Tageslänge), *Höhenlage* (meist kühler in der Höhe), *Meeresentfernung* und *Meeresströmungen* formen das Klima. Der *Nordatlantikstrom* trägt warmes Wasser Richtung Europa und mildert besonders den Nordwesten.",
				look: "1",
				chips: [
					[
						c("fire", "Nordatlantikstrom", "warmes Wasser"),
						c("map", "Breite · Höhe · Meeresnähe", "Klimafaktoren"),
					],
				],
			},
			{
				title: "Maritim im Westen, kontinental im Osten",
				text: "Wasser erwärmt und kühlt *langsamer* als Land. Deshalb sind Winter an Atlantikküsten oft *milder* und Sommer *kühler* (geringe Schwankung, *maritim*) als im *kontinentalen Binnenland* gleicher Breitenlage.",
				look: "2",
				chips: [
					[
						c("water", "maritim: kleine Spanne", "Atlantik"),
						c("sun", "kontinental: große Spanne", "Binnenland"),
					],
				],
			},
			{
				title: "Wie Pflanzen sich an Klima anpassen",
				text: "Am Mittelmeer schützen sich *Hartlaubpflanzen* wie die *Steineiche* mit festen Blättern vor Wasserverlust in trockenen Sommern. In Nordskandinavien oder großer Höhe wird die Wachstumszeit kurz – *Nadelwald* geht in offene Vegetation über.",
				look: "3",
				chips: [
					[
						c("land", "Steineiche · feste Blätter", "Mittelmeer"),
						c("earth", "Nadelwald → offen", "Skandinavien"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Europas drei Klimagebiete erkennen",
				"Ordne jedes Klimamerkmal dem passenden Gebiet zu.",
				[
					["atl", "Atlantikküste (maritim)", "water"],
					["bin", "Binnenland (kontinental)", "sun"],
					["mit", "Mittelmeerraum", "fire"],
				],
				[
					["Milder Winter und geringe jährliche Schwankung", "atl", "Das Meer gleicht die Temperaturen über das Jahr aus."],
					["Kalter Winter und heißer Sommer bei ähnlicher Breite", "bin", "Land kühlt im Winter stark aus und heizt sich im Sommer rasch auf."],
					["Heißer, trockener Sommer und regenreicher Winter", "mit", "Typisch für viele Küsten am Mittelmeer."],
					["Steineichen mit festen Blättern gegen Verdunstung", "mit", "Hartlaubpflanzen sind an trockene Sommer angepasst."],
				],
				"Stark! Alle drei Klimaräume und ihre Merkmale sitzen.",
			),
			mixer(
				"Ursache und Wirkung im Klima verbinden",
				"Setze die richtigen geographischen Zusammenhänge zusammen.",
				["0", "1", "2", "4"],
				[
					[
						"Zum milden Klima in Nordwesteuropa trägt besonders der",
						[
							["Nordatlantikstrom", "Genau: Warmes Wasser und Westwinde mildern die Küsten.", true],
							["Uralfluss", "Der Uralfluss liegt weit im kontinentalen Osten."],
							["Brennerpass", "Ein Gebirgspass ist keine Meeresströmung."],
						],
						"bei.",
					],
					[
						"Wenn du den Einfluss der Meeresentfernung fair prüfen willst, wählst du zwei Orte auf",
						[
							["ähnlicher Breitenlage", "Genau: Sonst verfälscht der unterschiedliche Sonnenstand den Vergleich.", true],
							["völlig verschiedenen Halbkugeln", "Dann unterscheiden sich Jahreszeiten und Sonnenstand stark."],
							["4 000 m Höhenunterschied", "Ein starker Höhenunterschied würde den Vergleich überlagern."],
						],
						".",
					],
					[
						"Steigt man im Gebirge deutlich höher hinauf, nimmt die Temperatur meist",
						[
							["ab", "Genau: In größerer Höhe wird es kühler und die Wachstumszeit kürzer.", true],
							["stark zu", "Mit der Höhe sinkt die Temperatur in der Regel."],
							["nie ab", "Höhenlage ist ein wichtiger Klimafaktor."],
						],
						".",
					],
				],
				"Perfekt! Du verbindest Klimafaktoren und Vegetation sicher.",
			),
			mark(
				"notes",
				"Zwei verbreitete Klima-Irrtümer entlarven",
				"Tippe die zwei FALSCHEN Behauptungen an.",
				[
					["Der Nordatlantikstrom allein sorgt ohne Westwinde und Breitenlage für das gesamte europäische Klima.", "Richtig erkannt! Mehrere Faktoren wirken stets zusammen.", true],
					["Meerwasser erwärmt und kühlt langsamer als Landflächen.", "Das stimmt – genau deshalb ist Küstenklima ausgeglichener."],
					["Im trockenen Mittelmeersommer wachsen vor allem empfindliche Pflanzen ohne jeden Verdunstungsschutz.", "Richtig erkannt! Hartlaubpflanzen wie Steineichen begrenzen Wasserverlust.", true],
					["In Nordskandinavien geht Nadelwald wegen kurzer Wachstumszeit in offene Vegetation über.", "Das stimmt sachlich – suche die zwei Irrtümer."],
				],
				"Super! Keine Klima-Vereinfachung täuscht dich.",
			),
		],
		tip: "Denke daran, wie das Meer starke Ausschläge nach oben und unten abmildert.",
		slips: [
			"Sehr kalter Winter und sehr heißer Sommer zeigen kontinentales Binnenlandklima.",
			"Auch an der Küste unterscheiden sich Winter und Sommer noch deutlich.",
		],
		practice: [
			type(
				"p1",
				"Wie heißt die warme Meeresströmung, die zum milden Klima in Nordwesteuropa beiträgt?",
				[
					"Nordatlantikstrom",
					"der Nordatlantikstrom",
					"Nordatlantik-Strom",
					"der Nordatlantik-Strom",
				],
				"Der *Nordatlantikstrom* transportiert vergleichsweise warmes Wasser Richtung Nordwesteuropa.",
				"Ihr Name nennt den nördlichen Teil des Ozeans westlich von Europa.",
			),
			choice(
				"p2",
				"Warum haben viele Atlantikküsten kleinere jährliche Temperaturschwankungen als das Binnenland gleicher Breite?",
				"Weil das Meer sich langsamer erwärmt und langsamer abkühlt als Land.",
				[
					["Weil die Sonnenstrahlung an Küsten im Winter steiler einfällt als im Binnenland.", "Auf derselben Breitenlage ist der Sonnenstand gleich."],
					["Weil an Küsten keine Winde vom Meer ins Landesinnere wehen können.", "Gerade feuchte Westwinde tragen die mildere Luft an Land."],
				],
				"Wasser speichert Wärme länger als Land – daher mildert das *Meer* Winterkälte und Sommerhitze.",
				"Vergleiche, wie schnell sich Wasser im Vergleich zu festem Land erwärmt und abkühlt.",
			),
			tap(
				"p3",
				"Tippe die zwei richtigen Anpassungen von Vegetation an europäische Klimate an.",
				[
					"Steineichen begrenzen am Mittelmeer mit festen Blättern ihren Wasserverlust",
					"Im Norden Skandinaviens geht Nadelwald wegen kurzer Wachstumszeit in offene Vegetation über",
					"Im Hochgebirge verlängert sich mit zunehmender Höhe die Wachstumszeit der Bäume",
					"Am Mittelmeer wächst wegen Dauerfrosts überhaupt keine Vegetation",
				],
				[0, 1],
				"*Hartlaubpflanzen* passen zum trockenen Mittelmeersommer, *Nadelwald und offene Vegetation* zur kurzen skandinavischen Wachstumszeit.",
				"Welche zwei Aussagen passen wirklich zum Mittelmeer und zu Nordskandinavien?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Zwei Orte liegen auf derselben Breitenlage und gleich nah am Meer, aber Ort B liegt 1 200 m höher. Was erwartest du für Ort B?",
				"Meist kühlere Temperaturen und eine kürzere Wachstumszeit.",
				[
					["Deutlich höhere Sommertemperaturen, weil der Berg näher an der Sonne liegt.", "Mit zunehmender Höhe nimmt die Lufttemperatur in der Regel ab."],
					["Exakt dieselben Temperaturen und Pflanzenarten wie im Tiefland.", "Höhenlage verändert Temperatur und Vegetationszeit deutlich."],
				],
				"Mit der *Höhe* sinkt meist die Temperatur – und für eine genaue Aussage zur Vegetation prüft man zusätzlich Regen, Hanglage und Boden.",
			),
			bonusChoice(
				"b2",
				"Warum reicht es für einen fairen Vergleich von Küste und Binnenland NICHT aus, Bergen (Norwegen) mit Athen (Griechenland) zu vergleichen?",
				"Weil sich neben der Meereslage auch die Breitenlage stark unterscheidet.",
				[
					["Weil Athen keinen Zugang zum Meer hat und im Hochgebirge liegt.", "Athen liegt nah am Mittelmeer; das Problem ist der große Breitenunterschied."],
					["Weil in Norwegen andere Grad-Celsius-Einheiten verwendet werden.", "Beide nutzen dieselbe Einheit °C."],
				],
				"Ein sauberer Vergleich hält die *Breitenlage* möglichst ähnlich – sonst vermischt man Meeres- und Breitenwirkung!",
			),
		],
		jobs: [
			"Vergleiche die Temperaturspannen der drei Übungsprofile und erkläre den Unterschied zwischen Küste und Binnenland.",
			"Extra: Zwei Orte liegen gleich weit nördlich und gleich nah am Meer, einer liegt viel höher. Erkläre Folgen für Temperatur und Pflanzen.",
		],
		starts: [
			"Die kleinste Temperaturspanne hat … mit …, die größte …",
			"Das Meer sorgt an der Küste dafür, dass …",
		],
		topic: "Klimafaktoren, Nordatlantikstrom und europäische Vegetation",
		note: "Nordatlantikstrom · Meer dämpft · Hartlaub & Nadelwald.",
	},
	{
		id: "hochwasser",
		picture: floodRunoffScene,
		finalLook: "0",
		hook: "Starkregen trifft auf drei verschiedene Oberflächen! Vergleiche Flussaue, offenen Boden und Asphalt.",
		found:
			"*Versiegelte Flächen* verstärken den schnellen Abfluss – *freie Flussauen*, *Rückhalteflächen* und *frühe Warnungen* schützen besser als Deiche allein!",
		explore: {
			kind: "slide",
			from: "Flussaue",
			to: "Asphalt",
			label: "Oberfläche im Abflussmodell wählen",
			stops: [
				"Boden mit Pflanzen & Aue: Viel Wasser versickert, langsamer Abfluss, Aue fängt Spitzen ab!",
				"Offener Boden: Nur ein Teil versickert; schnellerer, oft trüber Oberflächenabfluss.",
				"Asphalt (versiegelt): Kaum Versickerung → Wasser schießt schnell in den Bach, Pegel steigt rasch!",
			],
			goal: 2,
		},
		pieces: [
			{
				title: "Wie Hochwasser nach Starkregen entsteht",
				text: "Fällt *Starkregen* schneller, als der Boden aufnehmen kann – verstärkt durch nassen Boden oder *versiegelte Flächen* –, strömt das Wasser in Bäche und Flüsse. Auf *Kreta* führte Starkregen am 1. Oktober 2026 zu Überflutungen an Straßen und Gebäuden.",
				look: "2",
				chips: [
					[
						c("water", "Starkregen > Aufnahme", "Auslöser"),
						c("fire", "Asphalt & nasser Boden", "Verstärker"),
					],
				],
			},
			{
				title: "Flussauen geben dem Fluss Raum",
				text: "Freie *Flussauen* und *Rückhalteflächen* bieten dem Fluss zeitweise Ausbreitungsraum. Das Wasser verteilt sich breiter, fließt langsamer weiter und *Hochwasserspitzen* können sinken.",
				look: "0",
				chips: [
					[
						c("land", "Ausbreitungsraum", "Flussaue"),
						c("water", "flachere Hochwasserwelle", "Wirkung"),
					],
				],
			},
			{
				title: "Deiche, Warnungen und ihre Grenzen",
				text: "*Deiche* schützen bestimmte Flächen nur bis zu ihrer Bemessungshöhe und können den Flussraum einengen. *Warnungen* und *Straßensperren* schützen Menschen rechtzeitig, verhindern aber keine Schäden an Gebäuden.",
				look: "1",
				chips: [
					[
						c("earth", "begrenzte Höhe · engt Fluss ein", "Deich"),
						c("map", "schützt Menschen, nicht Häuser", "Warnung"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Auslöser, Verstärker oder Schutzmaßnahme?",
				"Ordne jedes Beispiel beim Hochwasser richtig zu.",
				[
					["aus", "Auslöser", "water"],
					["ver", "Verstärker", "fire"],
					["sch", "Schutz", "land"],
				],
				[
					["In kurzer Zeit fällt extrem viel Regen", "aus", "Der starke Niederschlag löst das Hochwasser aus."],
					["Große Parkplätze sind komplett asphaltiert", "ver", "Auf Asphalt kann fast kein Wasser versickern."],
					["Eine freie Flussaue nimmt Wasser auf", "sch", "Rückhalteflächen senken Hochwasserspitzen."],
					["Frühzeitige Warnung und Sperrung tiefer Straßen", "sch", "So bleiben Menschen aus Gefahrenzonen fern."],
				],
				"Stark! Ursachen, Verstärker und Schutzmaßnahmen klar getrennt.",
			),
			tune(
				"Abflussmodell richtig einstellen",
				"Stelle jeweils die gesuchte Oberfläche im vereinfachten Modell ein.",
				[
					{
						id: "s",
						label: "Oberfläche",
						stops: ["Flussaue / Pflanzen", "Offener Boden", "Asphalt"],
					},
				],
				[1],
				([s]) =>
					[
						"Pflanzendecke: viel Versickerung, langsamer Abfluss.",
						"Offener Boden: Teil versickert, trüber Abfluss.",
						"Asphalt: kaum Versickerung, sehr schneller Abfluss!",
					][s],
				[
					[
						"Stelle die Fläche mit dem schnellsten Oberflächenabfluss ein.",
						([s]) => s === 2,
						"Auf versiegeltem Asphalt kann Regen kaum versickern.",
					],
					[
						"Stelle die Fläche ein, die das meiste Wasser versickern lässt.",
						([s]) => s === 0,
						"Pflanzen und unversiegelter Boden nehmen viel Wasser auf.",
					],
				],
				"Klasse! Du siehst sofort, wie Flächen den Abfluss verändern.",
				{ look: ([s]) => String(s) },
			),
			mark(
				"notes",
				"Zwei Grenzen beim Hochwasserschutz erkennen",
				"Tippe die zwei ZUTREFFENDEN Aussagen über Schutzmaßnahmen an.",
				[
					["Ein Deich schützt nur bis zu seiner geplanten Höhe und schützt Flächen außerhalb des Deichs nicht.", "Genau! Kein Deich garantiert absoluten Schutz für alle Fälle.", true],
					["Eine Flussaue verhindert zuverlässig, dass jemals wieder Starkregen fällt.", "Falsch: Eine Aue beeinflusst den Abfluss, nicht den Regen."],
					["Warnmeldungen schützen Menschenleben, verhindern allein aber keine Schäden an überfluteten Kellern.", "Genau! Deshalb kombiniert man mehrere Maßnahmen.", true],
					["Versiegelter Asphalt saugt besonders viel Regenwasser wie ein Schwamm auf.", "Falsch: Asphalt lässt kaum Wasser versickern."],
				],
				"Perfekt! Du wägst Nutzen und Grenzen nüchtern ab.",
			),
		],
		tip: "Überlege, was passiert, wenn sich das Wasser auf einer breiten Wiese ausbreiten darf.",
		slips: [
			"Eine Aue steuert den Abfluss am Boden, aber nicht die Regenmenge in den Wolken.",
			"Mehr Ausbreitungsraum dämpft Hochwasserspitzen eher, statt sie überall zu erhöhen.",
		],
		practice: [
			choice(
				"p1",
				"Warum kann Bodenversiegelung (z. B. durch Asphalt) Hochwasser verstärken?",
				"Weil kaum Wasser versickert und es rasch in Bäche abfließt.",
				[
					["Weil Asphalt zusätzliches Grundwasser aus der Tiefe nach oben pumpt.", "Asphalt blockiert das Versickern von Regenwasser."],
					["Weil dunkler Asphalt Regenwolken vollständig auflöst.", "Asphalt verändert den Abfluss, nicht die Wolkenbildung."],
				],
				"Auf *versiegelten Flächen* versickert fast kein Wasser – der rasche Oberflächenabfluss lässt Pegel schnell steigen.",
				"Was geschieht mit Regentropfen auf Asphalt im Vergleich zu einer Wiese?",
			),
			choice(
				"p2",
				"Welche Wirkung – und welche Grenze – hat eine rechtzeitige Hochwasserwarnung mit Straßensperrung?",
				"Sie schützt Menschen vor Gefahr, verhindert aber keine Gebäudeschäden.",
				[
					["Sie senkt den Flusspegel sofort, weil weniger Wasser ins Tal nachfließt.", "Eine Warnung verändert die Wassermenge im Fluss nicht, sondern schützt Menschen."],
					["Sie schützt Häuser vollständig, hilft Autofahrern aber überhaupt nicht.", "Gerade Menschen im Verkehr und vor Ort werden durch Warnungen geschützt."],
				],
				"*Warnungen* und *Sperrungen* bringen Menschen rechtzeitig in Sicherheit, können bauliche Schäden allein aber nicht verhindern.",
				"Wen schützt eine gesperrte Straße direkt – und was bleibt dem Wasser dennoch ausgesetzt?",
			),
			tap(
				"p3",
				"Tippe beide Umstände an, die den Abfluss bei Starkregen besonders stark ansteigen lassen.",
				[
					"Der Boden ist von vorherigem Regen bereits stark durchnässt",
					"Große Flächen im Einzugsgebiet sind asphaltiert oder bebaut",
					"Entlang des Flusses liegen breite, unbebaute Auen",
					"Die Messgeräte stehen im Schatten statt in der Sonne",
				],
				[0, 1],
				"*Durchnässter Boden* und *versiegelte Flächen* nehmen kaum weiteres Wasser auf, sodass viel Wasser schnell abfließt.",
				"Wann kann der Boden besonders wenig zusätzliches Regenwasser aufnehmen?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ein Ort baut sehr hohe Deiche direkt ans Flussufer, ohne Ausgleichsflächen. Welches Risiko entsteht für tiefer liegende Orte flussabwärts?",
				"Die eingeengte Hochwasserwelle kann schneller und höher dort ankommen.",
				[
					["Der Fluss verliert durch die Deiche sein gesamtes Wasser und trocknet flussabwärts aus.", "Das Wasser bleibt im Flussbett und läuft rascher weiter."],
					["Flussabwärts braucht dann niemand mehr Hochwasserwarnungen.", "Im Gegenteil: Eingeengte Flüsse können Unterlieger stärker belasten."],
				],
				"Wo Deiche dem Fluss *Ausbreitungsraum nehmen*, fließt die Welle oft schneller und konzentrierter flussabwärts.",
			),
			bonusChoice(
				"b2",
				"In unserem Abflussmodell läuft über intakten Asphalt sehr viel Wasser ab, aber kaum Boden wird mitgerissen. Was unterscheidet Asphalt hier von offenem Ackerboden?",
				"Asphalt steigert zwar das Hochwasserrisiko stark, verliert aber selbst kaum Bodenteilchen.",
				[
					["Asphalt lässt deutlich mehr Wasser versickern als ein offener Acker.", "Auf Asphalt versickert fast gar kein Wasser."],
					["Auf offenem Ackerboden entsteht nie Abfluss und nie Trübung.", "Auf offenem Boden spült Regen leicht Bodenteilchen mit."],
				],
				"Genau hinschauen: *Asphalt* erzeugt extrem starken Abfluss, während *offener Boden* zusätzlich stark von *Erosion* (Bodenabtrag) betroffen ist.",
			),
		],
		jobs: [
			"Erkläre in drei klaren Schritten, wie Starkregen zu einer Überschwemmung im Ort führen kann.",
			"Extra: Vergleiche höhere Deiche mit Flussauen und Warnsystemen samt je einer Grenze beider Ansätze.",
		],
		starts: [
			"Zuerst fällt Starkregen schneller, als …",
			"Danach fließt das Wasser …",
		],
		topic: "Starkregen, Versiegelung, Flussauen und Hochwasserschutz",
		note: "Versiegelung verstärkt Abfluss · Auen & Warnung schützen.",
	},
];
