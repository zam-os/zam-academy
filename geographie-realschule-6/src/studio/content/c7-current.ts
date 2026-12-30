// LB 7 — Aktuelle geographische Fragestellung (2 lessons).
import { creteMapScene, judgmentScene } from "../scenes/s7-current";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	c,
	choice,
	mark,
	mixer,
	place,
	spot,
	talk,
	tap,
} from "./make";

export const CURRENT_LESSONS: StudioLesson[] = [
	{
		id: "aktuelles-quellen",
		picture: creteMapScene,
		finalLook: "1",
		hook: "Starkregen auf Kreta (Oktober 2026): Wie machst du aus einer Nachricht eine echte geographische Frage mit geprüften Quellen?",
		found:
			"Verorte zuerst den Ort, stelle eine *räumliche Frage* (Ort + Vorgang + Folge) und prüfe *Urheber, Datum, Karte und Unabhängigkeit*!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Griechenland & Kreta",
					say: "Zuerst grob verorten: *Kreta* liegt südlich des griechischen Festlands im *östlichen Mittelmeer*!",
				},
				{
					text: "Orte (Okt. 2026)",
					say: "Danach genannte Orte markieren: *Zoniana*, *Iraklio* und *Palaikastro* – reine Orientierung, keine Schadensgrenzen!",
				},
				{
					text: "Quellen prüfen",
					say: "*Fachquelle* (Copernicus: Karte/Daten) + *Medienbericht* (Euronews: Folgen im Alltag) – Urheber, Datum & Unabhängigkeit prüfen!",
				},
			],
		},
		pieces: [
			{
				title: "Erst verorten – dann geographisch fragen",
				text: "Beim *Starkregen auf Kreta (Oktober 2026)* verortest du zuerst Griechenland und Kreta im östlichen Mittelmeer und markierst genannte Orte. Eine *geographisch untersuchbare Frage* verbindet *Ort, Vorgang und räumliche Folge* – etwa: Warum waren bestimmte Talstraßen unterbrochen?",
				look: "0",
				chips: [
					[
						c("map", "Ort + Vorgang + Folge", "Frage"),
						c("water", "Kreta im östl. Mittelmeer", "Lage"),
					],
				],
			},
			{
				title: "Fachquelle und Medienbericht kombinieren",
				text: "Eine *Fachquelle* (z. B. *Copernicus*-Kartendienst) liefert Karten, Messwerte oder methodische Hinweise. Ein *Medienbericht* (z. B. *Euronews*) zeigt Beobachtungen und Folgen für Menschen, Wege oder Schulen. Beide ergänzen sich!",
				look: "2",
				chips: [
					[
						c("land", "Copernicus: Karte & Werte", "Fachquelle"),
						c("people", "Euronews: Alltag & Folgen", "Medien"),
					],
				],
			},
			{
				title: "Nachrichten auf Überprüfbarkeit testen",
				text: "Prüfe stets *Ort, Datum, Urheber*, einen passenden *Kartenausschnitt mit Legende* und ob zwei Berichte wirklich *unabhängig* sind! Nutzen zwei Meldungen exakt dieselbe Agentur oder dasselbe Foto, sind sie noch keine zwei unabhängigen Belege.",
				look: "1",
				chips: [
					[
						c("sun", "Ort · Datum · Urheber", "prüfen"),
						c("fire", "Unabhängigkeit testen!", "2. Quelle"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Verorten, Fachquelle oder Medienbericht?",
				"Ordne jeden Untersuchungsschritt zum Kreta-Fall richtig zu.",
				[
					["ort", "Verorten", "map"],
					["fach", "Fachquelle", "land"],
					["med", "Medienbericht", "people"],
				],
				[
					["Kreta südlich des griechischen Festlands eintragen", "ort", "Die Karte klärt zuerst, wo das Ereignis stattfand."],
					["Eine amtliche Copernicus-Karte betroffener Flächen prüfen", "fach", "Kartendienste liefern räumliche Fachbelege."],
					["In einem Bericht nach Folgen für Straßen und Schule suchen", "med", "Nachrichten beschreiben konkrete Folgen für den Alltag."],
					["Zoniana, Iraklio und Palaikastro auf der Inselkarte markieren", "ort", "So verortest du die im Bericht genannten Orte."],
				],
				"Stark! Verortung, Fachquelle und Medienbericht sauber getrennt.",
			),
			spot(
				"Die drei Orte auf Kreta verorten",
				"Tippe nacheinander auf Zoniana, Iraklio und Palaikastro auf der Kreta-Karte.",
				"1",
				[
					["zon", 252, 168, "Zoniana", 42],
					["ira", 364, 152, "Iraklio", 42],
					["pal", 740, 200, "Palaikastro", 44],
				],
				[
					["Tippe auf Zoniana westlich von Iraklio.", "zon", "Zoniana liegt links (westlich) von Iraklio im Bergland."],
					["Tippe auf Iraklio an der Nordküste in der Inselmitte.", "ira", "Iraklio liegt in der Mitte an der Nordküste."],
					["Tippe auf Palaikastro ganz im Osten Kretas.", "pal", "Palaikastro liegt am rechten (östlichen) Rand der Insel."],
				],
				"Perfekt! Alle drei Orientierungspunkte auf Kreta gefunden.",
			),
			mark(
				"notes",
				"Zwei echte Prüfmerkmale für unabhängige Quellen",
				"Tippe die zwei ZUTREFFENDEN Aussagen an.",
				[
					["Wenn zwei Nachrichten dasselbe Foto derselben Agentur drucken, prüfe ich Urheber und suche eine amtliche Stelle.", "Genau! Kopierte Meldungen sind keine zwei unabhängigen Belege.", true],
					["Je reißerischer eine Überschrift klingt, desto zuverlässiger ist der geographische Beleg.", "Falsch: Entscheidend sind Ort, Datum, Urheber und prüfbare Karten/Daten."],
					["Eine geographische Karte braucht einen passenden Ausschnitt und eine verständliche Legende.", "Genau! Ohne Ausschnitt und Legende kannst du sie nicht prüfen.", true],
					["Das Datum einer Nachricht spielt bei Naturereignissen überhaupt keine Rolle.", "Falsch: Ohne genaues Datum lassen sich zwei Quellen nicht vergleichen."],
				],
				"Top! Du prüfst aktuelle Meldungen wie ein Profi.",
			),
		],
		tip: "Welche Frage verknüpft Ort, Naturvorgang und räumliche Folge?",
		slips: [
			"Buchstaben zu zählen hat nichts mit Raum oder Geographie zu tun.",
			"Die Länge einer Schlagzeile untersucht kein räumliches Ereignis.",
		],
		practice: [
			choice(
				"p1",
				"Welche Angaben machen eine aktuelle Nachricht geographisch überprüfbar?",
				"Ort, Datum, Urheber und prüfbare Belege.",
				[
					["Eine möglichst zugespitzte Überschrift ohne genannte Einzelquelle.", "Zuspitzung ersetzt weder Ort noch Datum noch nachprüfbare Belege."],
					["Dass der Text eine persönliche Meinung ohne Kartenbezug wiedergibt.", "Ohne Ort, Datum und Belege lässt sich eine Meldung nicht überprüfen."],
				],
				"*Ort*, *Zeitpunkt*, *Urheber* und *überprüfbare Belege* (z. B. Karte mit Legende oder Messwerte) machen eine Nachricht prüfbar.",
				"Was musst du wissen, um eine Meldung mit einer Karte abzugleichen?",
			),
			choice(
				"p2",
				"Worin ergänzen sich eine Fachquelle (z. B. Copernicus) und ein Medienbericht?",
				"Karte und Daten treffen auf Folgen im Alltag.",
				[
					["Beide dürfen niemals dasselbe Datum oder denselben Ort betrachten.", "Gerade das Prüfen desselben Ortes und Datums macht den Vergleich stark!"],
					["Ein Medienbericht ersetzt immer jede amtliche Karte vollständig.", "Beide liefern verschiedene, einander ergänzende Hinweise."],
				],
				"*Fachquellen* liefern Karten, Messwerte und Methode; *Medienberichte* zeigen Folgen für Menschen, Wege und Alltag.",
				"Was erfährst du aus einer Ereigniskarte – und was aus einem Bericht vor Ort?",
			),
			tap(
				"p3",
				"Tippe beide Schritte an, die du bei zwei fast gleichen Meldungen mit demselben Foto durchführst.",
				[
					"Bildquelle, Urheber und genannte Nachrichtenagentur vergleichen",
					"Eine unabhängige amtliche Karte oder Meldung der Behörde suchen",
					"Sofort glauben, dass zwei völlig unabhängige Belege vorliegen",
					"Das Datum der beiden Artikel absichtlich streichen",
				],
				[0, 1],
				"Prüfe *Urheber/Agentur* und suche eine *unabhängige amtliche Stelle* oder Karte – gleiches Foto deutet oft auf Übernahme hin!",
				"Wie findest du heraus, ob zwei Texte nur voneinander abgeschrieben haben?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Welche der drei Fragen ist für eine aktuelle Überschwemmung die am besten geeignete geographische Leitfrage?",
				"Welche Geländemerkmale begünstigten im Oktober 2026 Überflutungen an bestimmten Talstraßen auf Kreta?",
				[
					["Wie viele Leserinnen und Leser den Online-Artikel am ersten Tag geteilt haben?", "Klick- und Teilzahlen untersuchen keinen räumlichen Zusammenhang."],
					["Welche Schlagzeile fasst das Unwetter im Oktober am dramatischsten zusammen?", "Die Wortwahl einer Schlagzeile klärt keine räumliche Ursache oder Folge."],
				],
				"Die Leitfrage vereint *Ort* (Kreta, Talstraßen), *Zeitpunkt/Vorgang* (Starkregen Okt. 2026) und *räumlichen Zusammenhang* (Gelände)!",
			),
			bonusChoice(
				"b2",
				"Warum darf eine einfache Übersichtskarte mit drei markierten Orten auf Kreta NICHT als genaue Schadenskarte verkauft werden?",
				"Weil Ortspunkte nur die Lage zeigen, aber keine gemessenen Überflutungsgrenzen.",
				[
					["Weil Übersichtskarten in Europa grundsätzlich keine Inseln zeigen dürfen.", "Übersichtskarten zeigen Inseln sehr gut zur Orientierung."],
					["Weil auf Kreta überhaupt keine Straßen existieren.", "Es gibt viele Straßen; entscheidend ist, was die Karte tatsächlich belegt."],
				],
				"Unterscheide sauber zwischen *Orientierungskarte* (wo liegt ein Ort?) und *Ereignis-/Schadenskarte* (welche Fläche war betroffen?)!",
			),
		],
		jobs: [
			"Formuliere zum Kreta-Beispiel eine geographische Frage, nenne zwei Quellentypen und fülle deinen Recherchebogen aus.",
			"Extra: Zwei Nachrichten zeigen dieselbe gesperrte Straße mit demselben Foto. Erkläre, wie du ihre Unabhängigkeit prüfst.",
		],
		starts: [
			"Meine geographische Frage zum Kreta-Ereignis lautet: …",
			"Dazu vergleiche ich eine Fachquelle (…) mit einem Medienbericht (…).",
		],
		topic: "Aktuelles Ereignis verorten, Leitfrage & Quellenprüfung",
		note: "Ort + Vorgang + Folge · Urheber, Datum & Unabhängigkeit prüfen.",
	},
	{
		id: "aktuelles-urteil",
		picture: judgmentScene,
		finalLook: "3",
		hook: "Beobachtung, Erklärung oder Urteil? Lerne, Maßnahmen fair abzuwägen – und ehrlich zu sagen, welche Daten noch fehlen!",
		found:
			"Trenne *Beobachtung*, *Erklärung* und *Urteil* – ein gutes Urteil nennt *Kriterium*, *Beleg*, *Grenze* und *offene Angaben*!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Beobachtung",
					say: "*Was belegt ist* (Ort & Datum): Ein Bericht meldet nach dem Starkregen im Okt. 2026 eine beschädigte Brücke!",
				},
				{
					text: "Erklärung",
					say: "*Plausibler Raumzusammenhang*: Wasser aus Hängen sammelt sich in engen Tälern – genau prüfst du das mit Gelände- & Gewässerkarte!",
				},
				{
					text: "Urteil & Grenze",
					say: "*Abwägen*: Eine Sperrung schützt Menschen, schützt aber das Bauwerk nicht – und für Umbauten fehlen noch lokale Daten!",
				},
			],
		},
		pieces: [
			{
				title: "Präsentation klar aufbauen",
				text: "Starte deine kurze Präsentation mit *Datum, Ort (Karte) und Leitfrage*. Zeige dann einen *Karten- oder Diagrammbefund*, vergleiche ihn mit einer *zweiten Quelle* und nenne, *wer betroffen* ist.",
				look: "1",
				chips: [
					[
						c("map", "1. Ort, Datum & Frage", "Einstieg"),
						c("water", "2. Befund + 2. Quelle", "Beleg"),
					],
				],
			},
			{
				title: "Beobachtung, Erklärung und Urteil trennen",
				text: "Eine *Beobachtung* nennt den belegten Befund (beschädigte Brücke). Eine *Erklärung* zeigt den möglichen räumlichen Zusammenhang (Wasser sammelt sich im Tal). Ein *Urteil* bewertet Maßnahmen nach *Kriterien* wie Schutz, Kosten oder Umweltfolgen.",
				look: "0",
				chips: [
					[
						c("land", "Befund vs. Raumgrund", "trennen"),
						c("people", "Kriterium: Schutz · Kosten", "Urteil"),
					],
				],
			},
			{
				title: "Wirkung, Grenze und fehlende Angaben nennen",
				text: "Warnung, rechtzeitige *Sperrung* und angepasster *Bau* wirken verschieden: Eine Sperrung *schützt Menschen*, verhindert aber *keine Schäden am Bauwerk* und erschwert den Zugang. Sage immer ehrlich, *welche lokalen Daten noch fehlen*!",
				look: "3",
				chips: [
					[
						c("sun", "Wirkung + Grenze nennen", "abwägen"),
						c("fire", "fehlende Daten benennen", "ehrlich"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Beobachtung, Erklärung oder Urteil?",
				"Ordne jede Aussage zum Kreta-Starkregen sauber ein.",
				[
					["beob", "Beobachtung", "map"],
					["erkl", "Erklärung", "land"],
					["urt", "Urteil", "people"],
				],
				[
					["Ein Bericht meldet nach dem Starkregen eine beschädigte Brücke", "beob", "Das ist ein dokumentierter, berichteter Befund."],
					["Regenwasser von mehreren Hängen kann sich im engen Tal sammeln", "erkl", "Das beschreibt einen möglichen räumlichen Zusammenhang."],
					["Eine Sperrung schützt Personen, erschwert aber zeitweise den Zugang", "urt", "Hier werden Nutzen und Nachteil nach einem Kriterium abgewogen."],
					["Für einen Brücken-Neubau fehlen noch lokale Pegel- und Geländedaten", "urt", "Grenzen und fehlende Angaben gehören zum reflektierten Urteil."],
				],
				"Stark! Beobachtung, Erklärung und Urteil klar unterschieden.",
			),
			talk(
				"Vorsorglich gesperrt oder schon überflutet?",
				"Lukas zieht einen voreiligen Schluss. Hilf Frau Weber, das sauber zu prüfen!",
				"lukas",
				"weber",
				[
					[
						"Im Artikel steht, die Talstraße war gesperrt – das beweist doch hundertprozentig, dass sie schon unter Wasser stand!",
						[
							["Nein, eine Straße kann auch vorsorglich gesperrt werden! Wir brauchen Zeitpunkt, Begründung und unabhängige Belege.", "Genau! Gesicherte Beobachtung (Sperrung) und Deutung (Überflutung) trennen!", true],
							["Stimmt, Behörden sperren Straßen grundsätzlich erst, wenn Brücken eingestürzt sind.", "Sperrungen dienen oft gerade der rechtzeitigen Vorsorge!"],
							["Dann ist der ganze Bericht sicher komplett erfunden.", "Die Sperrung kann echt sein – nur der voreilige Schluss ist nicht belegt."],
						],
					],
					[
						"Welche Belege würden unsere Aussage über die betroffene Brücke wirklich absichern?",
						[
							["Eine amtliche Meldung, eine Gelände- und Gewässerkarte sowie datierte, unabhängige Fotos.", "Perfekt! Damit wird aus einer Vermutung ein geprüfter Befund.", true],
							["Einfach eine noch lautere Behauptung ohne jede Karte.", "Lautstärke ersetzt keinen Beleg."],
							["Gar nichts – in der Geographie zählt immer das erste Bauchgefühl.", "Geographie arbeitet mit überprüfbaren Karten, Daten und Quellen."],
						],
					],
				],
				"Danke – ich trenne jetzt Beobachtung und voreilige Deutung!",
				"Super geprüft!",
			),
			mixer(
				"Abschluss-Urteil bauen",
				"Setze ein geographisches Urteil zusammen.",
				["0", "1", "2", "3"],
				[
					[
						"Mein Kriterium für eine Sperrung ist",
						[
							["Schutz von Menschen", "Genau: Ein klares Kriterium macht dein Urteil prüfbar.", true],
							["der erste Eindruck", "Ein unbenannter Eindruck ist kein nachvollziehbares Kriterium."],
							["die Länge des Berichts", "Die Textlänge bewertet keine Schutzmaßnahme."],
						],
						".",
					],
					[
						"Ihre Grenze: Sie schützt Menschen, aber",
						[
							["verhindert keine Bauwerksschäden", "Richtig: Jede Maßnahme hat Stärken und Grenzen.", true],
							["stoppt sofort den Starkregen", "Eine Sperrung ändert das Wetter nicht."],
							["baut über Nacht eine neue Brücke", "Bauliche Anpassung ist eine eigene Maßnahme."],
						],
						".",
					],
					[
						"Für Umbauten ergänze ich ehrlich,",
						[
							["welche lokalen Daten noch fehlen", "Stark! Das macht ein Urteil überprüfbar.", true],
							["dass weitere Daten unnötig sind", "Ohne lokale Daten bleibt jede Bauempfehlung unsicher."],
							["eine geschätzte Schadenssumme", "Erfindungen gehören nie in ein geographisches Urteil."],
						],
						".",
					],
				],
				"Klasse! Dein Urteil ist klar, fair und überprüfbar.",
			),
		],
		tip: "Welche Aussage wägt Nutzen UND Grenze einer Maßnahme gegeneinander ab?",
		slips: [
			"Dass eine Brücke beschädigt wurde, ist eine Beobachtung, noch kein Urteil.",
			"Dass das Ereignis auf Kreta lag, ist eine reine Ortsangabe.",
		],
		practice: [
			choice(
				"p1",
				"Woraus besteht ein geographisch begründetes Urteil über eine Maßnahme?",
				"Aus Kriterium, räumlichen Belegen und benannten Grenzen.",
				[
					["Aus einer einzigen Gefühlsmeinung ganz ohne Begründung oder Karte.", "Ohne Kriterium und Beleg ist eine Meinung kein begründetes Urteil."],
					["Nur aus dem wörtlichen Abschreiben einer einzigen Zeitungsüberschrift.", "Abschreiben prüft weder Kriterium noch Grenze noch Datenlage."],
				],
				"Ein begründetes Urteil nennt ein *Kriterium* (z. B. Schutz, Kosten), stützt sich auf *Belege* und benennt *Grenzen/Unsicherheiten*.",
				"Welche drei Bausteine machen ein Urteil fachlich überzeugend?",
			),
			choice(
				"p2",
				"Warum beweist eine Straßensperrung nach Starkregen noch NICHT automatisch, dass die Straße überflutet war?",
				"Weil Straßen auch vorsorglich gesperrt werden können.",
				[
					["Weil Sperrungen erst nach dem vollständigen Ende des Regens verhängt werden.", "Gerade bei Unwetterwarnungen sperren Stellen Straßen oft schon vorsorglich."],
					["Weil Talstraßen bei Starkregen grundsätzlich nicht überflutet werden können.", "Überflutungen kommen vor – aber die Sperrung allein belegt sie noch nicht."],
				],
				"Gesichert ist erst einmal nur die *Sperrung*; für eine Überflutung braucht es *Begründung, Zeit und unabhängige Belege*.",
				"Aus welchem Grund sperren Behörden gefährdete Talstraßen oft schon früh?",
			),
			tap(
				"p3",
				"Tippe die zwei Angaben an, die du am Beginn einer kurzen geographischen Präsentation zuerst zeigst.",
				[
					"Ort auf einer Karte und Datum des Ereignisses",
					"Deine klare geographische Leitfrage",
					"Das abschließende Urteil ohne jeden Beleg",
					"Eine unbeschriftete leere Seite ohne Quelle",
				],
				[0, 1],
				"Eine gute Präsentation beginnt mit *Ort (Karte), Datum und Leitfrage* – danach folgen Belege, Erklärung und begründetes Urteil!",
				"Was müssen Zuhörende ganz am Anfang wissen, um dir folgen zu können?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Du willst für genau eine beschädigte Brücke auf Kreta prüfen, ob sich dort Wasser aus engen Hängen gesammelt hat. Welche Kombination brauchst du dafür?",
				"Eine passende Gelände- und Gewässerkarte sowie datierte Ereignisangaben genau zu dieser Stelle.",
				[
					["Nur eine Weltkarte im kleinen Maßstab, auf der Kreta ein kleiner Punkt ist.", "Auf einer Weltkarte erkennst du weder einzelne Täler noch Brücken."],
					["Ein beliebiges Urlaubsfoto von einem Strand ohne Datum und Ortsangabe.", "Ohne passenden Ort und Datum belegt ein Foto nichts zur Brücke."],
				],
				"Plausible allgemeine Erklärungen werden erst durch *maßstabsgerechte Gelände- und Gewässerkarten* plus lokale Ereignisdaten zum Beleg!",
			),
			bonusTap(
				"b2",
				"Tippe die zwei Maßnahmen an, die sich in ihrer Wirkung klar unterscheiden: eine kurzfristige Schutzmaßnahme und eine langfristige bauliche Option.",
				[
					"Rechtzeitige Warnung und Straßensperrung",
					"Angepasster, hochwassersicherer Brücken- und Straßenbau",
					"Völliger Verzicht auf jede Wetterbeobachtung",
					"Verheimlichen aller vorliegenden Karten",
				],
				[0, 1],
				"*Warnung/Sperrung* schützt Menschen kurzfristig; *angepasster Bau* schützt Bauwerke langfristig, braucht aber Geld und Planungsdaten.",
				"Suche eine schnelle Maßnahme für akute Gefahr und eine dauerhafte technische Lösung.",
			),
		],
		jobs: [
			"Entwirf eine kurze Präsentation zum Kreta-Beispiel (Karte, zwei Quellen, vorläufiges Urteil + fehlende Daten) und schließe deinen Recherchebogen ab.",
			"Extra: Ein Freund behauptet, eine Straßensperrung beweise eine Überflutung. Trenne Beobachtung, voreilige Deutung und nötige Belege.",
		],
		starts: [
			"Auf der Karte zeige ich zuerst …",
			"Vorläufig befürworte ich …, doch für bauliche Maßnahmen fehlen noch …",
		],
		topic: "Präsentation, Beobachtung vs. Erklärung vs. Urteil",
		note: "Beobachtung, Erklärung & Urteil trennen · Grenzen nennen!",
	},
];
