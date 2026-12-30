// LB 1 — Naturwissenschaftliches Arbeiten (c6-forschen, c6-sicherheit).
import { bonusTempTablePic } from "../scenes/bonus";
import { inquiryScene, safetyScene } from "../scenes/s1-methods";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	choice,
	place,
	spot,
	talk,
	tap,
	tune,
} from "./make";

export const METHODS_LESSONS: StudioLesson[] = [
	{
		id: "c6-forschen",
		picture: inquiryScene,
		finalLook: "t2 r0",
		hook: "Nele will testen, ob warmes Wasser Salz schneller löst. Stell Glas B fair ein!",
		found:
			"Nur wenn du allein die *Temperatur* änderst, zeigt der Vergleich den echten Einfluss.",
		explore: {
			kind: "tune",
			controls: [
				{ id: "t", label: "Temperatur Glas B", stops: ["20 °C", "40 °C", "60 °C"] },
				{ id: "r", label: "Rühren Glas B", stops: ["wie Glas A", "extra gerührt"] },
			],
			start: [0, 1],
			read: ([t, r]) =>
				r === 1
					? "Unfair: Du änderst Temperatur und Rühren zugleich!"
					: t === 0
						? "Beide Gläser sind bei 20 °C gleich: 120 s."
						: t === 1
							? "Fairer Vergleich bei 40 °C: Salz löst sich in 75 s."
							: "Fairer Vergleich bei 60 °C: Salz löst sich in 40 s!",
			goal: ([t, r]) => t === 2 && r === 0,
		},
		pieces: [
			{
				title: "Fair vergleichen: nur eine Größe ändern",
				text: "Willst du den Einfluss der *Temperatur* prüfen, bleiben *Wasser- und Stoffmenge*, *Korngröße* und *Rühren* genau gleich. Sonst vermischst du mehrere Ursachen.",
				look: "t2 r0",
				chips: [
					[
						c("heat", "Temperatur", "ändern"),
						c("tool", "Wassermenge, Salz, Korngröße, Rühren", "gleich halten"),
					],
				],
			},
			{
				title: "Erst beobachten, dann folgern",
				text: "Eine *Beobachtung* beschreibt nur, was du siehst oder misst (zum Beispiel 40 s bei 60 °C). Eine *Schlussfolgerung* deutet diese Werte erst danach begründet.",
				look: "t1 r0",
				chips: [
					[
						c("cold", "Messwert / Sichtbares", "Beobachtung"),
						c("safe", "Deutung aus Daten", "Schlussfolgerung"),
					],
				],
			},
			{
				title: "Messwerte sauber ins Diagramm tragen",
				text: "Im Diagramm steht waagerecht die veränderte *Temperatur in °C*, senkrecht die gemessene *Lösezeit in s*. So erkennst du auf einen Blick: Wärmeres Wasser verkürzt die Lösezeit.",
				look: "chart",
				chips: [
					[
						c("cold", "waagerecht: Temperatur (°C)", "x-Achse"),
						c("tool", "senkrecht: Lösezeit (s)", "y-Achse"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Beobachtung oder Schlussfolgerung?",
				"Ordne jeden Satz dem passenden Protokoll-Feld zu.",
				[
					["beob", "Beobachtung", "cold"],
					["folg", "Schlussfolgerung", "safe"],
				],
				[
					["Bei 60 °C ist das Salz nach 40 s nicht mehr sichtbar.", "beob", "Das ist direkt gemessen und gesehen – also eine Beobachtung."],
					["Die Stoppuhr zeigt im 20-°C-Glas 120 s an.", "beob", "Eine abgelesene Zeit ist eine reine Beobachtung."],
					["Höhere Temperatur beschleunigt hier das Lösen.", "folg", "Hier deutest du den Zusammenhang aus den Werten – eine Schlussfolgerung."],
					["Weil beide Gläser gerührt und gleich befüllt waren, lag es an der Wärme.", "folg", "Das begründet die Ursache – eine Schlussfolgerung."],
				],
				"Stark! Beobachtung und Deutung sauber getrennt.",
			),
			tune(
				"Vergleich fair einstellen",
				"Stelle Glas B genau nach jedem Auftrag ein.",
				[
					{ id: "t", label: "Temperatur", stops: ["20 °C", "40 °C", "60 °C"] },
					{ id: "r", label: "Rühren", stops: ["wie Glas A", "extra gerührt"] },
				],
				[0, 1],
				([t, r]) =>
					r === 1
						? "Achtung: Rühren unterscheidet sich von Glas A."
						: `Fairer Aufbau bei ${["20 °C (120 s)", "40 °C (75 s)", "60 °C (40 s)"][t]}.`,
				[
					[
						"Stelle einen fairen Vergleich bei 40 °C ein.",
						([t, r]) => t === 1 && r === 0,
						"Wähle 40 °C und lasse das Rühren genau wie in Glas A.",
					],
					[
						"Stelle den schnellsten fairen Versuch bei 60 °C ein.",
						([t, r]) => t === 2 && r === 0,
						"Für 60 °C fair darfst du nicht zusätzlich rühren.",
					],
				],
				"Beide Versuche waren fair aufgebaut!",
			),
			talk(
				"Fehler im Protokoll entdecken",
				"Ben hat im warmen Glas kräftig gerührt und im kalten gar nicht.",
				"ben",
				"nele",
				[
					[
						"Im warmen Glas ging es viel schneller – also lag es allein an der Wärme!",
						[
							["Nein, du hast Temperatur und Rühren zugleich geändert.", "", true],
							["Ja, Wärme ist immer der einzige Grund beim Lösen.", "Bedenke: Auch kräftiges Rühren beschleunigt das Lösen."],
							["Dann musst du einfach mehr Salz ins kalte Glas geben.", "Eine weitere Änderung macht den Vergleich noch unfairer."],
						],
					],
					[
						"Stimmt! Wie machen wir es beim zweiten Versuch richtig?",
						[
							["Beide Gläser gleich befüllen, gleich rühren und nur die Temperatur ändern.", "", true],
							["Gar keine Stoppuhr benutzen, sondern nur schätzen.", "Messwerte mit der Stoppuhr machen den Vergleich erst überprüfbar."],
							["Die Lösezeit vorab auf 40 s für beide Gläser festlegen.", "Die Lösezeit ist das Ergebnis, das wir erst messen!"],
						],
					],
				],
				"Gute Idee! So sind die Einflüsse sauber getrennt.",
				"Sauber begründet!",
			),
		],
		tip: "Überlege: Welche eine Bedingung wird absichtlich verändert – und was misst du erst danach?",
		slips: [
			"Wenn du auch Salzmenge oder Rühren änderst, weißt du später nicht mehr, was wirklich die Ursache war.",
			"Die Lösezeit kannst du nicht vorher gleich einstellen – sie ist dein Messergebnis!",
		],
		practice: [
			choice(
				"p1",
				"Welche Größe gehört bei der Salz-Messreihe auf die waagerechte Achse des Diagramms?",
				"Die gezielt eingestellte Temperatur in °C.",
				[
					["Die gemessene Lösezeit in Sekunden.", "Das gemessene Ergebnis steht auf der senkrechten Achse."],
					["Die bloße Nummer des Becherglases.", "Eine Gefäßnummer ist keine physikalische Messgröße."],
				],
				"Waagerecht steht die gezielt veränderte Größe (*Temperatur in °C*), senkrecht das Ergebnis (*Lösezeit in s*).",
				"Auf der waagerechten Achse steht immer das, was du gezielt veränderst.",
			),
			tap(
				"p2",
				"Tippe beide Bedingungen an, die bei einem Temperaturvergleich gleich bleiben müssen.",
				[
					"Wassermenge",
					"Temperatur",
					"Korngröße des Salzes",
					"Lösezeit",
				],
				[0, 2],
				"Wassermenge, Salzmenge, Korngröße und Rühren bleiben gleich. Die Temperatur änderst du, die Lösezeit misst du.",
				"Eine Größe änderst du absichtlich, eine misst du – die anderen beiden hältst du fest.",
			),
			choice(
				"p3",
				"Eine Gruppe schreibt: „Das warme Wasser macht die Salzkörner mutig.“ Was fehlt im Protokoll?",
				"Sachliche Beobachtung mit Messwerten statt Alltagssprache.",
				[
					["Eine buntere Überschrift über der Messtabelle.", "Schmuck macht keine Beobachtung sachlicher."],
					["Eine noch schnellere Handbewegung beim Umrühren im Becherglas.", "Es geht hier um fachsprachliches Protokollieren statt um das Rühren."],
				],
				"Protokolle trennen sachliche *Beobachtungen* mit Zahlen und Einheiten von begründeten *Schlussfolgerungen*.",
				"Achte auf Fachsprache und nachprüfbare Messwerte.",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Schau in die Messreihe im Bild: Wie viele Sekunden kürzer ist die Lösezeit bei 60 °C im Vergleich zu 20 °C?",
				["80", "80 s", "80 Sekunden"],
				"Bei 20 °C dauert es 120 s, bei 60 °C nur 40 s. Der Unterschied beträgt 120 s − 40 s = *80 s*.",
				"Rechne die Differenz zwischen dem Wert bei 20 °C (120 s) und bei 60 °C (40 s).",
				bonusTempTablePic,
			),
			bonusChoice(
				"b2",
				"In Versuch 1 löst sich grobes Salz bei 20 °C in 120 s, in Versuch 2 feines Salz bei 60 °C in 30 s. Was darfst du daraus folgern?",
				"Kein sicherer Temperaturschluss: zwei Änderungen zugleich.",
				[
					["Allein die höhere Temperatur verkürzte die Zeit um 90 s.", "Auch die feinere Korngröße verkürzt die Lösezeit – beide Einflüsse sind vermischt."],
					["Feines Salz ist grundsätzlich doppelt so warm wie grobes Salz.", "Korngröße und Temperatur sind zwei verschiedene Eigenschaften."],
				],
				"Temperatur *und* Korngröße wurden zugleich geändert; ihre Einflüsse sind nicht getrennt.",
				bonusTempTablePic,
			),
		],
		jobs: [
			"Werte die Messreihe (20 °C: 120 s, 40 °C: 75 s, 60 °C: 40 s) aus: Nenne Beobachtung, Folgerung und zwei faire Bedingungen.",
			"Extra: Eine Gruppe rührt das warme Glas stark und das kalte gar nicht und behauptet, allein die Wärme habe den Unterschied bewirkt. Beurteile den Schluss und plane einen besseren Vergleich.",
		],
		starts: [
			"Ich beobachte, dass …",
			"Ich folgere, dass …",
			"Gleich bleiben müssen …",
		],
		topic: "Fair vergleichen, messen und sauber folgern",
		note: "Eine Bedingung ändern, alles andere gleich halten.",
	},
	{
		id: "c6-sicherheit",
		picture: safetyScene,
		finalLook: "4",
		hook: "Auf dem Labortisch liegen drei Dinge: Warnzeichen, kaputtes Glas und ein Modell. Tippe sie der Reihe nach an!",
		found:
			"Im Labor gelten klare Sicherheitsregeln – und jedes Modell hat bewusste Grenzen.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Flammen-Raute",
					say: "Rote Raute mit Flamme warnt vor entzündbaren Stoffen. Lies immer das Etikett!",
					at: [154, 196, 86, 86],
				},
				{
					text: "Gesprungenes Glas",
					say: "Bei Glasbruch sofort stoppen und die Lehrkraft rufen!",
					at: [404, 240, 82, 76],
				},
				{
					text: "H₂O-Kugelmodell",
					say: "Die rote Farbe ist eine Vereinbarung – echte Atome sind nicht rot angemalt.",
					at: [648, 208, 86, 86],
				},
			],
		},
		pieces: [
			{
				title: "Gefahrzeichen und Etikett ernst nehmen",
				text: "Eine rote Raute mit *Flamme* weist auf *entzündbare Stoffe* hin. Das Symbol allein reicht nicht: Lies immer die genauen Hinweise auf dem *Etikett* und halte Abstand zu Zündquellen.",
				look: "1",
				chips: [
					[
						c("heat", "Rote Raute + Flamme", "entzündbar"),
						c("tool", "Etikett lesen", "genaue Hinweise"),
					],
				],
			},
			{
				title: "Bei Störungen sofort stoppen",
				text: "Geht ein Glas zu Bruch oder läuft etwas aus: *Arbeit sofort unterbrechen* und die *Lehrkraft informieren*. Fasse Scherben nie mit bloßen Händen an und experimentiere nie heimlich allein.",
				look: "2",
				chips: [
					[
						c("heat", "Stopp!", "nicht weiterarbeiten"),
						c("safe", "Lehrkraft holen", "sofort melden"),
					],
				],
			},
			{
				title: "Was ein Modell zeigt – und was nicht",
				text: "Ein *Kugelmodell* veranschaulicht die *Atomzusammensetzung* eines Moleküls (z. B. zwei H und ein O). Farben sind vereinbart. Es zeigt keine *Verunreinigungen* oder *Krankheitserreger*.",
				look: "3",
				chips: [
					[
						c("cold", "Atomzusammensetzung", "zeigt das Modell"),
						c("matter", "Farbe, Keime, Oberfläche", "Modellgrenze"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Sicheres Handeln oder Modellgrenze?",
				"Sortiere die vier Karten richtig ein.",
				[
					["sicher", "Sicheres Handeln", "safe"],
					["grenze", "Modellgrenze", "tool"],
				],
				[
					["Vor dem Versuch das Etikett einer Flasche prüfen.", "sicher", "Etiketten zu lesen gehört direkt zum sicheren Arbeiten."],
					["Bei einem Sprung im Becherglas sofort die Lehrkraft rufen.", "sicher", "Stoppen und Melden ist eine zentrale Sicherheitsregel."],
					["Die rote Kugel im Modell steht nur vereinbart für Sauerstoff.", "grenze", "Modellfarben sind Vereinbarungen – eine typische Modellgrenze."],
					["Das Wassermodell verrät nicht, ob Keime im Bachwasser sind.", "grenze", "Das Modell zeigt den Molekülbau, keine Verunreinigungen."],
				],
				"Genau! Sicherheit und Modellkritik sauber unterschieden.",
			),
			spot(
				"Auf dem Labortisch richtig handeln",
				"Tippe im Bild jeweils die passende Stelle an.",
				"0",
				[
					["flame", 154, 196, "Rote Raute mit Flamme links", 84, 84],
					["glass", 404, 240, "Gesprungenes Becherglas in der Mitte", 80, 74],
					["model", 648, 208, "Kugelmodell rechts", 84, 84],
				],
				[
					["Was meldest du sofort der Lehrkraft, ohne es bloß anzufassen?", "glass", "Das beschädigte Becherglas in der Mitte gehört sofort gemeldet."],
					["Wo erkennst du einen entzündbaren Stoff?", "flame", "Die rote Raute mit Flamme links warnt vor entzündbaren Stoffen."],
					["Was zeigt die Atomzusammensetzung, aber keine echten Farben?", "model", "Das Kugelmodell rechts nutzt vereinbarte Farben."],
				],
				"Alle drei Stellen treffsicher erkannt!",
			),
			talk(
				"Video aus dem Netz nachmachen?",
				"Jonas möchte eine Gasprobe aus einem kurzen Online-Video allein in der Küche testen.",
				"jonas",
				"tarek",
				[
					[
						"Im Video sieht die Zeichnung total harmlos aus – ich probiere das daheim!",
						[
							["Lass das! Eine Zeichnung ersetzt keine Einweisung und kein Labor.", "", true],
							["Nimm einfach eine Sonnenbrille, dann reicht das schon.", "Eine Sonnenbrille schützt nicht wie eine Labor-Schutzbrille und ersetzt keine Aufsicht."],
							["Nur wenn du die Flamme kleiner machst, ist es ungefährlich.", "Unbeaufsichtigte Gasproben daheim bleiben gefährlich."],
						],
					],
					[
						"Okay, aber was nützt mir dann das Wissen aus der App?",
						[
							["Du verstehst den Versuch – durchgeführt wird er sicher mit der Lehrkraft.", "", true],
							["Die App ersetzt echte Versuche komplett, wir brauchen nie ein Labor.", "Die App bereitet vor; echte Versuche gehören in den sicheren Unterricht."],
							["Gar nichts, Modelle stimmen sowieso nie.", "Modelle sind nützlich, wenn man ihre Grenzen kennt."],
						],
					],
				],
				"Stimmt, da warte ich lieber auf den NT-Unterricht!",
				"Verantwortungsvoll und sachlich geantwortet!",
			),
		],
		tip: "Denke an den Unterschied zwischen einer hilfreichen Zeichnung und der echten Wirklichkeit.",
		slips: [
			"Echte Atome haben keine aufgemalte rote Farbe – die Farbe dient nur zur Unterscheidung im Modell.",
			"Ein einfaches Kugelmodell vereinfacht stark und bildet weder die echte Oberfläche noch alle Details ab.",
		],
		practice: [
			choice(
				"p1",
				"Was bedeutet eine rote Raute mit schwarzer Flamme auf einer Flasche?",
				"Entzündbarer Stoff – Etikett genau lesen.",
				[
					["Der Stoff kühlt jedes heiße Glas sofort ab.", "Die Flamme warnt vor Feuergefahr, nicht vor Kälte."],
					["Ein geprüftes Lebensmittel für die Pause.", "Gefahrstoffsymbole warnen vor Risiken, sie kennzeichnen keine Lebensmittel."],
				],
				"Die rote Raute mit Flamme warnt vor *entzündbaren Stoffen*; die genauen Hinweise stehen auf dem Etikett.",
				"Überlege: Woran erinnert das Flammen-Warnzeichen auf einer Chemikalienflasche?",
			),
			choice(
				"p2",
				"Während eines Versuchs springt ein Becherglas auf deinem Tisch. Was tust du zuerst?",
				"Arbeit unterbrechen und sofort die Lehrkraft informieren.",
				[
					["Die Scherben schnell mit bloßen Händen aufsammeln.", "Schnittgefahr! Scherben nie mit bloßen Händen anfassen."],
					["Den Versuch rasch zu Ende bringen, damit niemand warten muss.", "Mit beschädigtem Glas darf nicht weitergearbeitet werden."],
				],
				"Bei Störungen oder Glasbruch gilt immer: *Arbeit sofort unterbrechen* und die *Lehrkraft informieren*.",
				"Welche Reihenfolge verhindert Verletzungen am sichersten?",
			),
			tap(
				"p3",
				"Tippe beide Dinge an, die ein einfaches H₂O-Kugelmodell NICHT zeigt.",
				[
					"Krankheitserreger im Wasser",
					"Zahl der H- und O-Atome",
					"gelöste Verunreinigungen",
					"Verbindung aus zwei Atomsorten",
				],
				[0, 2],
				"Das Kugelmodell zeigt den Aufbau eines reinen Moleküls, aber weder Krankheitserreger noch Verunreinigungen.",
				"Überlege: Woran erkennst du, ob Bachwasser sauber ist? Zeigt eine einzelne Molekülzeichnung das?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ein Plakat druckt das H₂O-Modell mit blauer Sauerstoff-Kugel statt roter. Ist das Modell dadurch fachlich falsch?",
				"Nein, solange die neue Farbzuordnung klar erklärt wird.",
				[
					["Ja, denn echte Sauerstoffatome sind in der Natur immer knallrot.", "Modellfarben sind nur vereinbarte Kennzeichnungen, keine echten Atomfarben."],
					["Ja, denn ein Modell darf nie anders gezeichnet werden als im Schulbuch.", "Entscheidend ist, dass die Legende die Bedeutung jeder Kugel eindeutig angibt."],
				],
				"Da Modellfarben *vereinbarte Kennzeichnungen* sind, bleibt das Modell gültig, wenn die Legende die Farben klar nennt.",
			),
			bonusTap(
				"b2",
				"Tippe die zwei echten Modellgrenzen an, die auf ein Kugelmodell von Wasser zutreffen.",
				[
					"Zeigt keine echte Atomfarbe",
					"Kann die Atomzahl im Molekül nicht darstellen",
					"Zeigt keine gelösten Schadstoffe in einer Wasserprobe",
					"Kann Elemente und Verbindungen nie unterscheiden",
				],
				[0, 2],
				"Kugelmodelle zeigen Atomzahl und Sorten sehr wohl, bilden aber weder echte Farben noch Verunreinigungen einer Probe ab.",
				"Prüfe jeden Punkt: Was leistet das Kugelmodell tatsächlich – und was lässt es weg?",
			),
		],
		jobs: [
			"Erkläre, was eine rote Raute mit Flamme bedeutet, wie du bei Glasbruch reagierst und welche Grenze ein Kugelmodell hat.",
			"Extra: Ein Kind will eine Gasprobe aus dem Internet zu Hause nachmachen, weil die Zeichnung harmlos aussieht. Begründe deine Entscheidung und unterscheide Wissen aus der App von sicherem Experimentieren.",
		],
		starts: [
			"Die rote Raute mit Flamme warnt vor …",
			"Bei Glasbruch muss ich sofort …",
			"Eine Grenze des Kugelmodells ist, dass …",
		],
		topic: "Sicher experimentieren und Modellgrenzen erkennen",
		note: "Regeln einhalten, bei Störungen stoppen, Modelle prüfen.",
	},
];
