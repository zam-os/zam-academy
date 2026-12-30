// LB 4.3 — Bewegung (Geschwindigkeit, Weg-Zeit-Diagramm, Anhalteweg, Trägheit, Verkehr).
import { bonusGraphPic, bonusStopComparePic } from "../scenes/bonus";
import {
	inertiaScene,
	motionGraphScene,
	speedScene,
	stoppingScene,
	trafficScene,
} from "../scenes/s7-motion";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	choice,
	mark,
	mixer,
	place,
	talk,
	tune,
	type,
} from "./make";

export const MOTION_LESSONS: StudioLesson[] = [
	{
		id: "nt6-geschwindigkeit",
		picture: speedScene,
		finalLook: "s1 t1",
		hook: "Stelle Weg und Zeit auf der Messstrecke ein und berechne v = s : t in m/s und km/h!",
		found:
			"Bei gleichförmiger Bewegung gilt *v = s : t* – von *m/s* in *km/h* rechnest du einfach *mal 3,6*!",
		explore: {
			kind: "tune",
			controls: [
				{ id: "s", label: "Weg s", stops: ["30 m", "60 m", "120 m"] },
				{ id: "t", label: "Zeit t", stops: ["6 s", "12 s"] },
			],
			start: [0, 1],
			read: ([s, t]) => {
				const dist = [30, 60, 120][s];
				const time = [6, 12][t];
				const v = dist / time;
				return `${dist} m : ${time} s = ${String(v).replace(".", ",")} m/s = ${String(Number((v * 3.6).toFixed(1))).replace(".", ",")} km/h.`;
			},
			goal: ([s, t]) => s === 1 && t === 1,
		},
		pieces: [
			{
				title: "Die Formel v = s : t",
				text: "Bei einer *gleichförmigen Bewegung* legst du in gleichen Zeiten immer gleiche Wege zurück. Die *Geschwindigkeit v* berechnest du, indem du den *Weg s durch die benötigte Zeit t teilst*: *v = s : t* (z. B. 60 m : 12 s = *5 m/s*).",
				look: "s1 t1",
				chips: [
					[
						c("tool", "v = s : t", "Weg durch Zeit"),
						c("safe", "s = v · t", "Weg berechnen"),
					],
				],
			},
			{
				title: "Zwischen m/s und km/h umrechnen",
				text: "Achte immer auf passende Einheiten! Von *m/s* nach *km/h* multiplizierst du den Zahlenwert mit *3,6* (z. B. 5 m/s · 3,6 = *18 km/h*). Umgekehrt teilst du von *km/h* nach *m/s* durch *3,6*!",
				look: "s1 t0",
				chips: [
					[
						c("cold", "m/s → km/h", "· 3,6"),
						c("matter", "km/h → m/s", ": 3,6"),
					],
				],
			},
			{
				title: "Durchschnitt statt gleichförmig",
				text: "Hält ein Fahrrad unterwegs an einer roten Ampel an und fährt dann weiter, ist die Bewegung *nicht durchgehend gleichförmig*. Der Quotient *s : t* beschreibt dann nur die *Durchschnittsgeschwindigkeit* über die gesamte betrachtete Zeit.",
				look: "s2 t1",
				chips: [
					[c("heat", "Ampelpause", "s : t = Durchschnitt!")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Geschwindigkeit, Weg oder Zeit?",
				"Ordne jede Angabe der richtigen physikalischen Größe zu.",
				[
					["v", "Geschwindigkeit", "tool"],
					["s", "Weg", "cold"],
					["t", "Zeit", "safe"],
				],
				[
					["5 m/s oder 18 km/h auf dem Radweg", "v", "Meter pro Sekunde und km/h sind Einheiten der Geschwindigkeit."],
					["60 m entlang der markierten Messstrecke", "s", "Meter gibt den zurückgelegten Weg s an."],
					["12 s abgelesen auf der Stoppuhr", "t", "Sekunden geben die benötigte Zeit t an."],
					["100 m in 20 s bei festem Tempo (5 m/s)", "v", "Der Quotient aus Weg und Zeit beschreibt die Geschwindigkeit."],
				],
				"Alle drei Größen und Einheiten sitzen!",
			),
			tune(
				"Geschwindigkeiten auf der Strecke einstellen",
				"Stelle Weg und Zeit so ein, dass genau das gesuchte Tempo entsteht.",
				[
					{ id: "s", label: "Weg s", stops: ["30 m", "60 m", "120 m"] },
					{ id: "t", label: "Zeit t", stops: ["6 s", "12 s"] },
				],
				[0, 1],
				([s, t]) => {
					const v = [30, 60, 120][s] / [6, 12][t];
					return `${String(v).replace(".", ",")} m/s (${String(Number((v * 3.6).toFixed(1))).replace(".", ",")} km/h)`;
				},
				[
					[
						"Erzeuge genau 10 m/s (= 36 km/h).",
						([s, t]) => [30, 60, 120][s] / [6, 12][t] === 10,
						"Für 10 m/s passt 60 m in 6 s (oder 120 m in 12 s).",
					],
					[
						"Erzeuge das höchste Tempo: 20 m/s (= 72 km/h).",
						([s, t]) => s === 2 && t === 0,
						"Größter Weg (120 m) in kürzester Zeit (6 s) ergibt 20 m/s.",
					],
				],
				"Beide Geschwindigkeiten auf Anhieb getroffen!",
			),
			talk(
				"Was ist schneller: 6 m/s oder 18 km/h?",
				"Mila und Tarek vergleichen zwei Tempoangaben mit verschiedenen Einheiten.",
				"mila",
				"tarek",
				[
					[
						"18 ist viel größer als 6 – also ist 18 km/h doch klar schneller als 6 m/s!",
						[
							["Erst umrechnen! 6 m/s · 3,6 = 21,6 km/h – also ist 6 m/s schneller als 18 km/h!", "", true],
							["Ja, man vergleicht immer nur die reine Zahl ohne Einheit.", "Unterschiedliche Einheiten (m/s vs. km/h) müssen vor dem Vergleichen umgerechnet werden."],
							["6 m/s sind genau 6 km/h.", "Von m/s nach km/h multiplizierst du mit 3,6!"],
						],
					],
					[
						"Und wenn ich auf dem Schulweg an zwei Ampeln stehen bleibe – was gibt s : t dann an?",
						[
							["Die Durchschnittsgeschwindigkeit über die gesamte Zeit, keine gleichförmige Bewegung.", "", true],
							["Mein genaues Höchsttempo beim Bergabfahren.", "Der Quotient über die ganze Zeit glättet Pausen und Sprints zum Durchschnitt."],
							["Gar nichts, mit Ampeln darf man Weg nicht durch Zeit teilen.", "Man darf es teilen – muss aber wissen, dass es der Durchschnitt ist."],
						],
					],
				],
				"Nie wieder Zahlen ohne Umrechnung vergleichen!",
				"Perfekt gerechnet und gedeutet!",
			),
		],
		tip: "Teile den Weg (60 m) durch die Zeit (12 s) – und behalte genau die Einheiten m und s bei!",
		slips: [
			"Du hast 60 · 12 multipliziert – für die Geschwindigkeit teilst du aber Weg durch Zeit (s : t)!",
			"Der Zahlenwert 5 stimmt, aber Meter durch Sekunden ergibt m/s – nicht km/h!",
		],
		practice: [
			choice(
				"p1",
				"Wie berechnest du die Geschwindigkeit bei gleichförmiger Bewegung?",
				"Weg durch benötigte Zeit teilen.",
				[
					["Weg und benötigte Zeit einfach zusammenzählen.", "Geschwindigkeit ist der Quotient v = s : t, keine Summe."],
					["Weg und Zeit miteinander multiplizieren und durch 100 teilen.", "Für v teilst du einfach den Weg s durch die Zeit t."],
				],
				"Bei gleichförmiger Bewegung gilt *v = s : t* (Weg durch Zeit).",
				"Überlege: Durch welche Größe teilst du den zurückgelegten Weg s für die Geschwindigkeit v?",
			),
			type(
				"p2",
				"Rechne 5 m/s in km/h um (Zahl oder Wert mit Einheit).",
				["18", "18 km/h"],
				"Von m/s zu km/h multiplizierst du mit *3,6*: 5 · 3,6 = *18 km/h*.",
				"Multipliziere 5 mit dem Umrechnungsfaktor 3,6.",
			),
			choice(
				"p3",
				"Auf einer Radtour mit kurzer Trinkpause berechnest du am Ende Gesamtweg : Gesamtzeit. Was beschreibt dieses Ergebnis?",
				"Den Durchschnitt über die gesamte Zeit.",
				[
					["Ein durchgehend konstantes Tempo ohne jede Pause auf der gesamten Strecke.", "Wegen der Pause war die Fahrt nicht gleichförmig."],
					["Die höchste Momentangeschwindigkeit beim schnellsten Bergabrollen.", "Der Gesamtquotient ist immer der Durchschnitt, nicht das Maximum."],
				],
				"Bei wechselndem Tempo oder Pausen beschreibt *s : t* die *Durchschnittsgeschwindigkeit*.",
				"Bleibt das Tempo bei einer Trinkpause gleichförmig?",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Eine Radfahrerin fährt gleichförmig mit 5 m/s. Wie viele Meter legt sie in 20 s zurück?",
				["100", "100 m", "100 Meter"],
				"Mit s = v · t gilt: 5 m/s · 20 s = *100 m*.",
				"Wenn sie in jeder Sekunde 5 m schafft, wie weit kommt sie in 20 s?",
			),
			bonusChoice(
				"b2",
				"Vergleiche 10 m/s und 30 km/h. Welches Tempo ist höher?",
				"10 m/s (= 36 km/h) ist höher.",
				[
					["30 km/h ist höher, weil 30 dreimal so groß ist wie 10.", "Rechne zuerst in dieselbe Einheit um: 10 m/s · 3,6 = 36 km/h!"],
					["Beide Geschwindigkeiten sind genau gleich groß.", "36 km/h ist deutlich größer als 30 km/h."],
				],
				"10 m/s · 3,6 = *36 km/h* – und 36 km/h ist schneller als 30 km/h!",
			),
		],
		jobs: [
			"Berechne bei 60 m in 12 s die Geschwindigkeit in m/s und km/h sowie den Weg in 20 s.",
			"Extra: Vergleiche 6 m/s und 18 km/h und erkläre, warum eine Ampelpause nicht zur Annahme durchgehend gleichförmiger Bewegung passt.",
		],
		starts: [
			"Für 60 m in 12 s gilt v = … m/s, das entspricht … km/h.",
			"In 20 s beträgt der Weg …",
		],
		topic: "Gleichförmige Bewegung: v = s : t und m/s ↔ km/h",
		note: "v = s : t · mal 3,6 für km/h · mit Pause = Durchschnitt.",
	},
	{
		id: "nt6-weg-zeit",
		picture: motionGraphScene,
		finalLook: "2",
		hook: "Schau dir vier verschiedene Linien im Weg-Zeit-Diagramm an – und verwechsle es nie mit einer Landkarte!",
		found:
			"*Gerade* = gleichförmig, *steiler* = schneller, *waagerecht* = Pause, *Kurve* = Kraft wirkt (kein Straßenbild)!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Gerade (3 m/s)",
					say: "Gleiche Wegzuwächse in gleichen Zeiten: 2 s → 6 m, 4 s → 12 m, 8 s → 24 m (gleichförmig)!",
				},
				{
					text: "Steil vs. flach",
					say: "Je steiler die Linie ansteigt, desto schneller ist die Bewegung!",
				},
				{
					text: "Waagerecht",
					say: "Pause! Die Zeit läuft weiter, aber der zurückgelegte Weg nimmt nicht zu.",
				},
				{
					text: "Gebogene Kurve",
					say: "Die Steilheit ändert sich → Tempo ändert sich → eine Kraft wirkt! Das Diagramm zeigt KEINEN Berg!",
				},
			],
		},
		pieces: [
			{
				title: "Gerade Linie und Steilheit lesen",
				text: "Eine *schräge Gerade* zeigt *gleiche Wegzuwächse in gleichen Zeiten* – also eine *gleichförmige Bewegung* (bei 3 m/s: 2 s → 6 m, 4 s → 12 m, 8 s → 24 m). *Steiler* bedeutet *schneller*, flacher bedeutet langsamer.",
				look: "1",
				chips: [
					[
						c("tool", "Gerade", "gleichförmig"),
						c("heat", "steiler = schneller", "flacher = langsamer"),
					],
				],
			},
			{
				title: "Waagerecht heißt Pause – nicht „ebene Straße“!",
				text: "Auf einer *waagerechten Strecke* vergeht Zeit, ohne dass weiterer Weg dazukommt: Der Körper steht still (*Pause*). Ein Weg-Zeit-Diagramm ist *kein Straßenbild* – seine Achsen zeigen *Zeit* und *Weg*, kein Gelände!",
				look: "2",
				chips: [
					[
						c("matter", "waagerecht", "Pause (steht still)"),
						c("heat", "kein Straßenbild!", "zeigt t und s"),
					],
				],
			},
			{
				title: "Kurve zeigt Kraftwirkung",
				text: "Wird die Linie *steiler* (schneller) oder *flacher* (langsamer), ändert sich die Geschwindigkeit. Wie du aus dem Kräfte-Raum weißt, bedeutet eine Tempoänderung: Es wirkt eine *Kraft* (Beschleunigen oder Bremsen)!",
				look: "3",
				chips: [
					[c("safe", "Kurve (Steilheit ändert sich)", "Kraft wirkt!")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welcher Bewegungsabschnitt passt?",
				"Ordne jede Beschreibung im Weg-Zeit-Diagramm richtig zu.",
				[
					["gl", "Gleichförmig", "tool"],
					["pa", "Pause", "matter"],
					["kr", "Geschwindigkeit ändert sich", "safe"],
				],
				[
					["Schräge gerade Linie mit 3 m mehr in jeder Sekunde.", "gl", "Gleiche Wegzuwächse in gleichen Zeiten = gleichförmig."],
					["Waagerechter Strich von 4 s bis 7 s auf Höhe 12 m.", "pa", "Die Zeit läuft, der Weg bleibt 12 m → Pause."],
					["Die Linie biegt nach oben immer steiler ab.", "kr", "Steigende Steilheit heißt Beschleunigung durch eine Kraft."],
					["Die Kurve wird bis zum Stillstand immer flacher.", "kr", "Abnehmende Steilheit bedeutet Abbremsen durch eine Kraft."],
				],
				"Jede Linienform sicher entschlüsselt!",
			),
			mixer(
				"Diagramm lesen",
				"Wähle je Zeile die passende Deutung.",
				["0", "1", "2", "3"],
				[
					[
						"Eine schräge Gerade zeigt ",
						[
							["gleiche Wegzuwächse je Zeit.", "", true],
							["eine gerade Bergstraße.", "Die Linie zeigt Messgrößen (Weg und Zeit), keinen Berg!"],
							["sofortigen Stillstand.", "Stehenbleiben wäre eine waagerechte Linie."],
						],
					],
					[
						"Wird die Kurve steiler, ",
						[
							["beschleunigt eine Kraft.", "", true],
							["fährt man eine Wand hoch.", "Steiler bedeutet höheres Tempo, nicht steileres Gelände."],
							["macht man eine Pause.", "Eine Pause wäre waagerecht."],
						],
					],
					[
						"Die beiden Achsen zeigen ",
						[
							["Zeit und zurückgelegten Weg.", "", true],
							["Hügelhöhe und Richtung.", "Es ist kein Geländeprofil und keine Landkarte."],
							["Masse und Temperatur.", "Im Weg-Zeit-Diagramm stehen Zeit t und Weg s."],
						],
					],
				],
				"Perfekt abgelesen!",
			),
			mark(
				"notes",
				"Typische Diagramm-Irrtümer entlarven",
				"Tippe die zwei FALSCHEN Deutungen eines Weg-Zeit-Diagramms an.",
				[
					["Eine waagerechte Linie beweist, dass das Fahrrad über eine flache Straße rollt.", "Treffer! Waagerecht heißt Pause (Stillstand), nicht ebene Straße.", true],
					["Eine steilere Gerade bedeutet ein höheres Tempo als eine flachere Gerade.", "Das stimmt! Suche die falschen Aussagen."],
					["Wenn die Linie schräg nach oben geht, fährt das Auto sicher bergauf.", "Treffer! Ein Weg-Zeit-Diagramm bildet kein Gelände ab.", true],
					["Bei 3 m/s gehören zu 2 s genau 6 m, zu 4 s genau 12 m und zu 8 s genau 24 m.", "Das stimmt! 3 · 2 = 6, 3 · 4 = 12, 3 · 8 = 24."],
				],
				"Beide Karten-Irrtümer sofort erkannt!",
			),
		],
		tip: "Lies die beiden Achsen ab: Zeit läuft nach rechts, Weg steigt nach oben – was ändert sich bei einer waagerechten Linie NICHT?",
		slips: [
			"Ein Weg-Zeit-Diagramm ist kein Geländeprofil – waagerecht sagt nichts über die Form der Straße aus!",
			"Am schnellsten wäre eine besonders steile Linie; waagerecht bedeutet Stillstand (Pause)!",
		],
		practice: [
			choice(
				"p1",
				"Was zeigt eine gerade, schräg ansteigende Linie im Weg-Zeit-Diagramm?",
				"Gleichförmige Bewegung (gleiche Wegzuwächse in gleichen Zeiten).",
				[
					["Einen steilen Berg auf der Landkarte.", "Die Achsen zeigen Zeit und Weg, kein Gelände."],
					["Einen dauerhaften Stillstand ohne jede Bewegung.", "Stillstand wäre waagerecht."],
				],
				"Eine *schräge Gerade* zeigt gleiche Wegzuwächse in gleichen Zeiten – also *gleichförmige Bewegung*.",
				"Überlege: Bei gleichförmiger Bewegung wächst der Weg in gleichen Zeitabschnitten immer gleich stark.",
			),
			choice(
				"p2",
				"Warum darf man aus einer ansteigenden Linie im Weg-Zeit-Diagramm nicht schließen, dass eine Straße bergauf führt?",
				"Die Achsen zeigen Zeit und Weg, kein Gelände.",
				[
					["Weil bergauf fahrende Räder niemals im Diagramm gezeichnet werden dürfen.", "Auch Fahrten bergauf lassen sich darstellen – man sieht nur Tempo, nicht Geländehöhe."],
					["Weil die senkrechte Achse immer die Temperatur des Asphalts anzeigt.", "Die senkrechte Achse zeigt den zurückgelegten Weg s."],
				],
				"Ein Weg-Zeit-Diagramm bildet *Zeit und zurückgelegten Weg* ab, nicht Gelände oder Himmelsrichtung.",
				"Was genau steht an den beiden Achsen?",
			),
			type(
				"p3",
				"Ein Körper bewegt sich gleichförmig mit 3 m/s. Welchen Weg in Metern liest du nach 8 s im Diagramm ab?",
				["24", "24 m", "24 Meter"],
				"Bei 3 m/s gilt nach 8 s: 3 m/s · 8 s = *24 m*.",
				"Rechne 3 m pro Sekunde mal 8 Sekunden.",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Schau ins Weg-Zeit-Diagramm mit den Abschnitten A, B und C: In welchem Abschnitt ist das Fahrzeug am schnellsten – und was passiert in B?",
				"Am schnellsten in C (steiler: 18 m in 3 s = 6 m/s); in B steht es still (Pause).",
				[
					["Am schnellsten in B, weil die Linie dort ohne Anstieg weiterläuft.", "Waagerecht in B bedeutet Pause (0 m/s)!"],
					["Am schnellsten in A, weil 4 s länger dauert als 3 s.", "In A sind es 12 m : 4 s = 3 m/s; in C sind es 18 m : 3 s = 6 m/s (steiler!)."],
				],
				"Abschnitt A: 12 m : 4 s = 3 m/s; Abschnitt B: *Pause* (0 m/s); Abschnitt C: (30 − 12) m : 3 s = *6 m/s* (am steilsten!).",
				bonusGraphPic,
			),
			bonusType(
				"b2",
				"Lies im Bild den Abschnitt C (von 7 s bei 12 m bis 10 s bei 30 m) ab: Wie groß ist dort die Geschwindigkeit in m/s?",
				["6", "6 m/s"],
				"Wegzuwachs = 30 m − 12 m = 18 m; Zeit = 10 s − 7 s = 3 s → 18 m : 3 s = *6 m/s*.",
				"Teile den neuen Weg in C (30 m − 12 m) durch die Dauer von C (10 s − 7 s).",
				bonusGraphPic,
			),
		],
		jobs: [
			"Lies das Modell mit 3 m/s: Welche Wege gehören zu 2 s, 4 s und 8 s, und welche Linienform entsteht im Weg-Zeit-Diagramm?",
			"Extra: Eine Linie wird zunächst steiler und anschließend waagerecht. Erkläre die Bewegung und was du über die Form der Straße nicht behaupten darfst.",
		],
		starts: [
			"Bei 3 m/s gehören zu 2 s …, zu 4 s … und zu 8 s …",
			"Im Weg-Zeit-Diagramm entsteht dadurch eine …",
		],
		topic: "Weg-Zeit-Diagramme lesen: Steilheit, Pause und Kräfte",
		note: "Steiler = schneller · waagerecht = Pause · kein Straßenbild.",
	},
	{
		id: "nt6-anhalteweg",
		picture: stoppingScene,
		finalLook: "2",
		hook: "Schiebe das Tempo von 30 auf 60 km/h – und schau, wie stark der rote Bremsweg-Balken explodiert!",
		found:
			"*Anhalteweg = Reaktionsweg + Bremsweg* – doppeltes Tempo macht den Bremsweg *viermal so groß*!",
		explore: {
			kind: "slide",
			from: "30 km/h",
			to: "Nässe / real",
			label: "Situation",
			stops: [
				"30 km/h: 9 m Reaktionsweg + 9 m Bremsweg = 18 m Anhalteweg.",
				"50 km/h: 15 m Reaktionsweg + 25 m Bremsweg = 40 m Anhalteweg!",
				"60 km/h: 18 m Reaktionsweg + 36 m Bremsweg = 54 m (4× Bremsweg gegenüber 30 km/h!).",
				"Nässe oder Ablenkung: Der echte Anhalteweg wird noch länger – Faustformeln sind nur Modellwerte!",
			],
			goal: 2,
		},
		pieces: [
			{
				title: "Zwei Strecken bis zum Stillstand",
				text: "Bis ein Fahrzeug steht, legt es zwei Wege zurück: *Anhalteweg = Reaktionsweg + Bremsweg*. Nach den Schul-Faustformeln gilt grob: *Reaktionsweg = (v : 10) · 3* und *normaler Bremsweg = (v : 10) · (v : 10)* (v in km/h, Weg in m).",
				look: "1",
				chips: [
					[
						c("matter", "50 km/h: 15 m", "Reaktionsweg"),
						c("heat", "+ 25 m Bremsweg", "= 40 m gesamt"),
					],
				],
			},
			{
				title: "Doppeltes Tempo = vierfacher Bremsweg!",
				text: "Vergleiche *30 km/h* (9 m + 9 m = *18 m*) mit *60 km/h* (18 m + 36 m = *54 m*): Der Reaktionsweg verdoppelt sich (9 → 18 m), doch der *Bremsweg wird viermal so groß* (9 → 36 m)!",
				look: "2",
				chips: [
					[
						c("safe", "30 km/h: 9 m Bremsweg", "18 m gesamt"),
						c("heat", "60 km/h: 36 m Bremsweg", "4× so lang!"),
					],
				],
			},
			{
				title: "Grenze der Faustformel beachten",
				text: "Faustformeln liefern nur einen *überschlägigen Vergleich* bei guten Bedingungen. *Reaktionszeit* (Müdigkeit, Ablenkung) und *Bremsbedingungen* (Nässe, Laub, Glätte, Reifen) können den echten Weg deutlich verlängern!",
				look: "3",
				chips: [
					[c("heat", "Modellwert ≠ Garantie", "Nässe & Ablenkung verlängern!")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Reaktionsweg, Bremsweg oder Grenze?",
				"Sortiere die vier Punkte sauber ein.",
				[
					["reak", "Reaktionsweg", "matter"],
					["brem", "Bremsweg", "heat"],
					["gren", "Grenze", "tool"],
				],
				[
					["Strecke, die das Fahrzeug rollt, bis der Fuß die Bremse erreicht (z. B. 15 m bei 50 km/h).", "reak", "Während des Erkennens und Reagierens rollt das Fahrzeug ungebremst weiter."],
					["Wird bei doppelter Geschwindigkeit viermal so groß (9 m → 36 m).", "brem", "Der Bremsweg wächst im Quadrat zum Tempo!"],
					["Nasse Fahrbahn, Laub oder abgenutzte Reifen machen den Weg länger als im Modell.", "gren", "Das beschreibt eine reale Grenze der Schul-Faustformel."],
					["Ablenkung am Handy verlängert die Reaktionszeit deutlich über den Modellwert.", "gren", "Auch die Reaktionszeit weicht bei Ablenkung vom Modell ab."],
				],
				"Reaktionsweg, Bremsweg und Grenzen klar getrennt!",
			),
			mixer(
				"Faustformeln anwenden",
				"Wähle je Zeile die passende Aussage.",
				["0", "1", "2", "3"],
				[
					[
						"Der Anhalteweg ist ",
						[
							["Reaktionsweg plus Bremsweg.", "", true],
							["Bremsweg minus Reaktionsweg.", "Beide Strecken liegen hintereinander – sie werden addiert!"],
							["nur der Bremsweg allein.", "Während du reagierst, legt das Fahrzeug bereits den Reaktionsweg zurück."],
						],
					],
					[
						"Bei 60 statt 30 km/h wird der Bremsweg ",
						[
							["viermal so groß (36 m).", "", true],
							["nur doppelt so groß (18 m).", "Verdoppelt wird nur der Reaktionsweg – der Bremsweg vervierfacht sich!"],
							["gar nicht länger.", "Höheres Tempo verlängert den Bremsweg massiv."],
						],
					],
					[
						"Faustformeln sind keine Garantie: ",
						[
							["Reaktion und Fahrbahn schwanken.", "", true],
							["Sie gelten nur für Fußgänger.", "Sie dient gerade als Vergleichsmodell für Fahrzeuge – mit realen Grenzen."],
							["Nässe verkürzt den Weg.", "Bei Nässe wird der Bremsweg deutlich länger, nicht kürzer!"],
						],
					],
				],
				"Sicher gerechnet und kritisch gedeutet!",
			),
			mark(
				"notes",
				"Rechen- und Denkfehler beim Anhalteweg finden",
				"Tippe die zwei FALSCHEN Behauptungen an.",
				[
					["Bei doppeltem Tempo verdoppelt sich auch der Bremsweg bloß genau auf das Doppelte.", "Treffer! Der Bremsweg wird viermal so groß!", true],
					["Bei 30 km/h liefert die Faustformel 9 m Reaktionsweg + 9 m Bremsweg = 18 m.", "Das stimmt! (3·3) + (3·3) = 18 m."],
					["Die berechneten 40 m bei 50 km/h garantieren auch auf nassem Laub sicheren Halt.", "Treffer! Die Formel ist nur ein überschlägiger Modellwert, keine Garantie.", true],
					["Zum Bremsweg gehört immer der Reaktionsweg dazu, um den Anhalteweg zu erhalten.", "Das stimmt genau: Anhalteweg = Reaktionsweg + Bremsweg."],
				],
				"Beide gefährlichen Irrtümer aufgedeckt!",
			),
		],
		tip: "Vergiss keinen der beiden Teile: Addiere Reaktionsweg (15 m) UND Bremsweg (25 m)!",
		slips: [
			"25 m ist bei 50 km/h nur der Bremsweg allein – du musst noch den Reaktionsweg (15 m) addieren!",
			"15 m ist bei 50 km/h nur der Reaktionsweg allein – dazu kommen noch 25 m Bremsweg!",
		],
		practice: [
			choice(
				"p1",
				"Aus welchen beiden Strecken besteht der Anhalteweg?",
				"Aus Reaktionsweg und Bremsweg.",
				[
					["Aus Fahrzeuglänge und Straßenbreite an einer Ampel.", "Beide Teilwege beschreiben die Bewegung während Reaktion und Bremsung."],
					["Aus Geschwindigkeit geteilt durch die Masse des Gepäcks.", "Der Anhalteweg ist die Summe aus Reaktionsweg und Bremsweg."],
				],
				"*Anhalteweg = Reaktionsweg + Bremsweg*.",
				"Überlege: Aus welchen zwei Teilwegen setzt sich der gesamte Anhalteweg zusammen?",
			),
			choice(
				"p2",
				"Wie verändert sich der normale Bremsweg im Faustformel-Modell, wenn sich die Geschwindigkeit verdoppelt?",
				"Er wird viermal so groß.",
				[
					["Er wird genau halb so lang, weil die Räder schneller drehen.", "Höheres Tempo macht den Bremsweg viel länger, nicht kürzer."],
					["Er wächst nur um genau 10 m, unabhängig von der Ausgangsgeschwindigkeit.", "Bei doppeltem Tempo vervierfacht sich der Bremsweg (z. B. 9 m → 36 m)."],
				],
				"Bei doppelter Geschwindigkeit wird der *Bremsweg viermal so groß*!",
				"Vergleiche 9 m (bei 30 km/h) mit 36 m (bei 60 km/h).",
			),
			choice(
				"p3",
				"Warum darf man den berechneten Faustformel-Wert nie als garantierte echte Stoppstrecke ansehen?",
				"Reaktionszeit und Bremsbedingungen können vom Modell abweichen.",
				[
					["Weil die Faustformel den Reaktionsweg völlig weglässt.", "Der Reaktionsweg steckt in der Formel – aber reale Ablenkung und Nässe verlängern beide Wege."],
					["Weil Autos in Wirklichkeit immer sofort nach 1 m stehen.", "Echte Fahrzeuge brauchen je nach Tempo und Untergrund viele Meter."],
				],
				"*Reaktionszeit* und *Bremsbedingungen* (Nässe, Laub, Müdigkeit) können vom Idealmodell abweichen.",
				"Überlege: Welche äußeren Einflüsse können Reaktions- und Bremsweg im echten Verkehr deutlich verlängern?",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Berechne mit den Faustformeln den überschlägigen Anhalteweg in Metern bei 40 km/h!",
				["28", "28 m", "28 Meter"],
				"Reaktionsweg = (40 : 10) · 3 = 12 m; Bremsweg = (40 : 10) · (40 : 10) = 16 m → 12 m + 16 m = *28 m*.",
				"Rechne erst 4 · 3 (Reaktionsweg) und dann 4 · 4 (Bremsweg) und addiere beide!",
				bonusStopComparePic,
			),
			bonusChoice(
				"b2",
				"Vergleiche die maßstäblichen Balken für 30 km/h (18 m) und 60 km/h (54 m): Wie viel Mal länger ist der gesamte Anhalteweg bei 60 km/h?",
				"Dreimal so lang (54 m statt 18 m).",
				[
					["Genau doppelt so lang (36 m statt 18 m).", "Bei 60 km/h sind allein 36 m schon der Bremsweg – plus 18 m Reaktion = 54 m (dreimal so lang)!"],
					["Genau zehnmal so lang (180 m statt 18 m).", "Prüfe die Balken: 54 m : 18 m = 3."],
				],
				"Bei doppeltem Tempo (30 → 60 km/h) verdoppelt sich der Reaktionsweg und vervierfacht sich der Bremsweg – zusammen *54 m = 3 · 18 m*!",
				bonusStopComparePic,
			),
		],
		jobs: [
			"Berechne bei 50 km/h Reaktionsweg, Bremsweg und Anhalteweg nach den Faustformeln und nenne eine Grenze des Modells.",
			"Extra: Vergleiche im Modell 30 km/h und 60 km/h und erkläre, warum doppeltes Tempo nicht nur doppelten Anhalteweg bedeutet.",
		],
		starts: [
			"Bei 50 km/h betragen Reaktionsweg …, Bremsweg … und Anhalteweg …",
			"Eine Grenze der Faustformel ist, dass …",
		],
		topic: "Anhalteweg: Reaktionsweg, Bremsweg und Grenzen",
		note: "Anhalteweg = Reaktion + Bremsen · 2× Tempo → 4× Bremsweg.",
	},
	{
		id: "nt6-traegheit",
		picture: inertiaScene,
		finalLook: "3",
		hook: "Was passiert mit dem Klotz auf dem Rollwagen, wenn der Wagen am Prellbock abrupt stoppt? Tippe alle Fälle an!",
		found:
			"*Trägheit* heißt: Jeder Körper behält ohne äußere Kraft seinen Bewegungszustand bei – *größere Masse = größere Trägheit*!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Loser Klotz stoppt nicht",
					say: "Der Wagen prallt an den Prellbock – der ungesicherte Klotz fliegt wegen seiner Trägheit einfach weiter!",
				},
				{
					text: "Leicht vs. schwer",
					say: "Je größer die Masse, desto größer die Trägheit – ein schwerer Klotz braucht eine größere Bremskraft!",
				},
				{
					text: "Mit Gurt gesichert",
					say: "Der Gurt übt beim Bremsen eine kontrollierte Gegenkraft aus und bremst den Klotz sicher mit dem Wagen ab!",
				},
			],
		},
		pieces: [
			{
				title: "Was Trägheit genau bedeutet",
				text: "*Trägheit* ist die Eigenschaft jedes Körpers, ohne resultierende äußere Kraft seinen Bewegungszustand beizubehalten – also in *Ruhe* oder in *gleichförmiger geradliniger Bewegung*. Beim Bremsen treibt keine neue Kraft nach vorn; der Körper bleibt einfach in Bewegung!",
				look: "1",
				chips: [
					[c("tool", "Trägheit", "behält Ruhe oder Bewegung bei")],
				],
			},
			{
				title: "Größere Masse = größere Trägheit",
				text: "Ein schwerer Klotz lässt sich viel schwerer anschieben – und auch viel schwerer abbremsen – als ein leichter bei gleichem Tempo: *Je größer die Masse, desto größer die Trägheit*.",
				look: "2",
				chips: [
					[c("matter", "größere Masse", "größere Trägheit")],
				],
			},
			{
				title: "Gurte und Ladungssicherung retten",
				text: "Auch *loses Gepäck* im Auto behält beim Bremsen zunächst seine Bewegung bei! *Sicherheitsgurte* und fest gesichertes Gepäck liefern die nötige *bremsende Kraft*. Grenze: Ein einfacher Rollwagen-Versuch liefert natürlich keine genaue Verletzungsprognose.",
				look: "3",
				chips: [
					[
						c("safe", "Gurt & Ladungssicherung", "bremsen kontrolliert mit"),
						c("heat", "Modellgrenze", "keine Verletzungsprognose"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Trägheit, sichernde Kraft oder Masse?",
				"Ordne die vier Sätze rund um den Rollwagen-Versuch ein.",
				[
					["tra", "Trägheit", "tool"],
					["sic", "Sichernde Kraft", "safe"],
					["mas", "Masse", "matter"],
				],
				[
					["Der lose Klotz rutscht beim Stopp des Wagens einfach geradeaus weiter.", "tra", "Er behält seine Bewegung bei – das ist Trägheit."],
					["Der Sicherheitsgurt bremst Insassen kontrolliert zusammen mit dem Auto ab.", "sic", "Der Gurt übt die nötige bremsende Kraft aus."],
					["Ein schwerer Klotz ist schwerer abzubremsen als ein leichter.", "mas", "Größere Masse bedeutet größere Trägheit."],
					["Ein Spanngurt hält den Koffer im Kofferraum beim Bremsen fest.", "sic", "Ladungssicherung überträgt die Bremskraft aufs Gepäck."],
				],
				"Trägheit, Masse und Sicherung klar auseinandergehalten!",
			),
			mixer(
				"Bremsen sauber deuten",
				"Wähle je Zeile die physikalisch passende Aussage.",
				["0", "1", "2", "3"],
				[
					[
						"Beim Bremsen rutscht ein loser Rucksack vor, weil ",
						[
							["er seine Bewegung beibehält.", "", true],
							["eine neue Vorwärtskraft entsteht.", "Es gibt keine neue Kraft nach vorn – dem Rucksack fehlt bloß die Bremskraft!"],
							["die Bremse ihn nach vorn schiebt.", "Die Bremse verzögert den Bus, nicht den losen Rucksack."],
						],
					],
					[
						"Bei gleichem Tempo gilt für leichten vs. schweren Klotz: ",
						[
							["Mehr Masse heißt größere Trägheit.", "", true],
							["Weniger Masse heißt mehr Trägheit.", "Größere Masse bedeutet größere Trägheit."],
							["Masse spielt keine Rolle.", "Trägheit hängt direkt von der Masse ab."],
						],
					],
					[
						"Gurt und Gepäcksicherung ",
						[
							["bremsen kontrolliert mit ab.", "", true],
							["schalten die Masse aus.", "Die Masse bleibt gleich – der Gurt liefert die sichere Bremskraft."],
							["machen Crashtests unnötig.", "Gurte wirken real – ein kleiner Modellwagen ersetzt aber keine Unfallprognose."],
						],
					],
				],
				"Top – ganz ohne Fehlvorstellung!",
			),
			mark(
				"notes",
				"Irrtümer über Trägheit entdecken",
				"Tippe die zwei FALSCHEN Aussagen an.",
				[
					["Beim Bremsen entsteht im losen Gepäck eine neue Kraft, die es nach vorn schleudert.", "Treffer! Es entsteht keine Vorwärtskraft – das Gepäck behält nur seine Bewegung bei.", true],
					["Je größer die Masse eines Körpers, desto größer ist seine Trägheit.", "Das stimmt! Suche nach Fehlern."],
					["Ein einfacher Rollwagen mit Holzklotz erlaubt eine genaue Verletzungsprognose für Menschen.", "Treffer! Ein einfaches Modell zeigt das Prinzip, macht aber keine Verletzungsprognose.", true],
					["Ohne resultierende äußere Kraft bleibt ein Körper in Ruhe oder gleichförmiger geradliniger Bewegung.", "Das stimmt genau – das ist der Kern der Trägheit!"],
				],
				"Beide Fehlvorstellungen entlarvt!",
			),
		],
		tip: "Wird der lose Koffer selbst mitgebremst – oder behält er einfach seine bisherige Bewegung bei?",
		slips: [
			"Beim Bremsen entsteht keine neue Vorwärtskraft – das Auto wird gebremst, das lose Gepäck aber zunächst nicht!",
			"Ohne Gurt oder Anschlag wirkt keine Bremskraft auf das Gepäck; darum stoppt es nicht zugleich mit dem Auto!",
		],
		practice: [
			choice(
				"p1",
				"Wie verhält sich ein Körper, solange keine resultierende äußere Kraft auf ihn wirkt?",
				"Er behält Ruhe oder gleichförmige geradlinige Bewegung bei.",
				[
					["Er wird von selbst immer schneller, bis er einen Prellbock trifft.", "Ohne Kraft ändert sich das Tempo nicht."],
					["Er bleibt in genau einer Sekunde schlagartig stehen.", "Zum Anhalten ist eine bremsende äußere Kraft nötig."],
				],
				"Das ist *Trägheit*: Ohne resultierende äußere Kraft bleibt Ruhe oder gleichförmige geradlinige Bewegung erhalten.",
				"Was ändert eine Bewegung erst – und was passiert ohne äußere Kraft?",
			),
			choice(
				"p2",
				"Wie hängt die Trägheit eines Körpers von seiner Masse ab?",
				"Je größer die Masse, desto größer die Trägheit.",
				[
					["Je größer die Masse, desto kleiner die Trägheit.", "Einen schweren Einkaufswagen bremst du schwerer ab als einen leeren!"],
					["Die Masse hat keinerlei Einfluss darauf.", "Trägheit wächst direkt mit der Masse."],
				],
				"*Größere Masse* bedeutet *größere Trägheit*.",
				"Vergleiche das Anschieben eines leeren und eines voll beladenen Einkaufswagens!",
			),
			choice(
				"p3",
				"Warum sollte schweres Gepäck im Auto niemals lose auf der Rückbank liegen?",
				"Auch Gepäck behält beim Bremsen zunächst seine Bewegung bei.",
				[
					["Weil loses Gepäck beim Bremsen automatisch nach hinten zur Heckscheibe fliegt.", "Es bewegt sich zunächst weiter nach vorn in Fahrtrichtung!"],
					["Weil die Masse von Gepäck auf der Rückbank doppelt so groß ist wie im Kofferraum.", "Die Masse ist gleich, aber ungesichert fliegt es bei Vollbremsung nach vorn."],
				],
				"Wegen seiner *Trägheit* bewegt sich ungesichertes Gepäck beim Bremsen zunächst weiter – Sicherung schützt alle Mitfahrenden!",
				"Denke an den losen Klotz auf unserem Rollwagen!",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ein Bus fährt an einer Haltestelle ruckartig an. Warum fühlen stehende Fahrgäste sich nach hinten gedrückt?",
				"Ihre Körper sind träge und wollen in Ruhe bleiben, während der Busboden unter ihnen nach vorn beschleunigt.",
				[
					["Weil beim Anfahren ein starker Windstoß von vorn durch den geschlossenen Bus bläst.", "Es ist kein Wind, sondern die Trägheit der ruhenden Körper."],
					["Weil die Masse der Fahrgäste beim Anfahren plötzlich rückwärts gezogen wird.", "Es gibt keine Rückwärtskraft; der Körper beharrt wegen seiner Trägheit zunächst in Ruhe."],
				],
				"*Trägheit* gilt auch für die *Ruhe*: Der Bus fährt los, der Körper verharrt zunächst, bis Festhalten die beschleunigende Kraft überträgt.",
			),
			bonusChoice(
				"b2",
				"Auf zwei identischen Rollwagen liegen bei gleichem Tempo links ein 100-g-Klotz und rechts ein 500-g-Klotz. Welcher Vergleich stimmt beim Bremsen?",
				"Der 500-g-Klotz ist träger und braucht mehr Bremskraft.",
				[
					["Beide Klötze brauchen beim Bremsen exakt dieselbe Sicherungskraft.", "Die fünffache Masse bedeutet deutlich größere Trägheit und größere nötige Bremskraft."],
					["Nur der leichtere 100-g-Klotz bewegt sich beim Stopp überhaupt weiter.", "Beide sind träge – der schwerere Klotz sogar stärker."],
				],
				"*Größere Masse = größere Trägheit*: Für denselben Bremsvorgang braucht der 500-g-Klotz die größere bremsende Kraft.",
			),
		],
		jobs: [
			"Erkläre am Rollwagen mit losem Klotz die Beobachtung beim Bremsen und nenne eine passende Sicherung.",
			"Extra: Vergleiche einen leichten und einen schweren, gleich schnellen Klotz und begründe, warum ein Modellversuch keine genaue Verletzungsprognose liefert.",
		],
		starts: [
			"Wenn der Rollwagen abrupt stoppt, passiert mit dem losen Klotz Folgendes: …",
			"Eine passende Sicherung wirkt so, dass …",
		],
		topic: "Trägheit, Masseabhängigkeit und Sicherung beim Bremsen",
		note: "Trägheit behält Bewegung bei · mehr Masse = mehr Trägheit.",
	},
	{
		id: "nt6-verkehr",
		picture: trafficScene,
		finalLook: "1",
		hook: "Auf dieser Straße lauern drei versteckte Gefahren. Tippe sie nacheinander an und reagiere vorausschauend!",
		found:
			"Passe Tempo und Verhalten immer an *Sicht*, *Fahrbahn* und *mögliche Fehler anderer* an – Formeln allein reichen nie!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Ball zwischen Autos",
					say: "Verdeckter Bereich: Ein noch unsichtbares Kind könnte dem Ball folgen → sofort Tempo runter und bremsbereit!",
				},
				{
					text: "Nasse Kurve",
					say: "Auf nasser Fahrbahn verlängert sich der Bremsweg und die Sicht ist begrenzt → Abstand und Vorsicht!",
				},
				{
					text: "Ablenkung (Handy)",
					say: "Wer abgelenkt ist, reagiert später → der Reaktionsweg wächst gefährlich stark an!",
				},
			],
		},
		pieces: [
			{
				title: "Verdeckte Bereiche rechtzeitig mitdenken",
				text: "Zwischen parkenden Autos, hinter Hecken oder an unübersichtlichen Einmündungen können *Menschen oder Fahrzeuge* sein, die du *noch nicht siehst*. Ein vorrollender Ball ist ein klares Warnsignal: Tempo anpassen und bremsbereit sein!",
				look: "1",
				chips: [
					[c("heat", "verdeckter Bereich", "jemand könnte folgen!")],
				],
			},
			{
				title: "Ablenkung verlängert den Reaktionsweg",
				text: "Schauen auf das Handy, laute Kopfhörer oder Unaufmerksamkeit verzögern den Augenblick, in dem du eine Gefahr erkennst. Eine *spätere Reaktion* kann den *Reaktionsweg* deutlich verlängern!",
				look: "3",
				chips: [
					[c("matter", "Ablenkung", "spätere Reaktion → längerer Weg")],
				],
			},
			{
				title: "Warum Formeln allein im Verkehr nicht genügen",
				text: "*Sicht*, *Reaktionszeit*, *Fahrbahn* (Nässe, Laub, Schotter) und das Verhalten *anderer Verkehrsteilnehmender* weichen oft vom einfachen Modell ab. Darum gilt immer: *vorausschauend* und situationsgerecht handeln!",
				look: "2",
				chips: [
					[c("safe", "Sicht · Fahrbahn · Aufmerksamkeit", "vorausschauend handeln")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Gefahr berücksichtigen oder unbegründete Sicherheit?",
				"Ordne die vier Aussagen im Straßenverkehr ein.",
				[
					["gef", "Gefahr berücksichtigen", "safe"],
					["unb", "Unbegründete Sicherheit", "heat"],
				],
				[
					["Bei einem Ball zwischen parkenden Autos sofort langsamer werden und bremsbereit bleiben.", "gef", "Vorausschauend! Ein verdecktes Kind könnte hinterherlaufen."],
					["An einer nassen, unübersichtlichen Einmündung früher bremsen und mehr Abstand halten.", "gef", "Nässe verlängert den Bremsweg, eingeschränkte Sicht verlangt Reserve."],
					["Weil kein Mensch zu sehen ist, mit vollem Tempo an der Autoreihe vorbeirasen.", "unb", "Verdeckte Bereiche können plötzlich Menschen freigeben."],
					["Nach Berechnung der Faustformel auf jede weitere Beobachtung der Straße verzichten.", "unb", "Reale Bedingungen weichen oft stark vom Faustformel-Modell ab."],
				],
				"Vorausschauend und sicher geurteilt!",
			),
			mixer(
				"Gefahren einschätzen",
				"Wähle je Zeile die vorausschauende Begründung.",
				["0", "1", "2", "3"],
				[
					[
						"An parkenden Autos bremst du ab, weil ",
						[
							["verdeckte Personen folgen können.", "", true],
							["Autos die Straße trocken halten.", "Entscheidend ist der verdeckte Sichtbereich."],
							["der Bremsweg dort 0 m beträgt.", "Auch dort bleiben Reaktions- und Bremsweg bestehen."],
						],
					],
					[
						"Ablenkung am Handy ist riskant, weil ",
						[
							["späte Reaktion den Weg verlängert.", "", true],
							["das Rad schwerer wird.", "Das Problem ist die verzögerte Reaktion und fehlende Sicht."],
							["Formeln nicht mehr gelten.", "Deine eigene Reaktionszeit steigt sofort deutlich an."],
						],
					],
					[
						"Modellwerte allein reichen nicht, weil ",
						[
							["Sicht, Fahrbahn und andere schwanken.", "", true],
							["Straßen immer trocken sind.", "Wetter, Laub und andere Menschen ändern sich ständig."],
							["Trägheit dort nicht wirkt.", "Trägheit und Anhalteweg wirken im echten Verkehr jederzeit."],
						],
					],
				],
				"Alle drei Gefahren sicher eingeschätzt!",
			),
			talk(
				"Reicht ausgerechneter Anhalteweg allein?",
				"Auf einem Plakat steht: „Wer den Anhalteweg ausgerechnet hat, braucht im Verkehr nicht mehr vorauszudenken!“",
				"jonas",
				"nele",
				[
					[
						"Wenn ich meinen Anhalteweg bei 30 km/h kenne (18 m), bin ich doch auf der sicheren Seite, oder?",
						[
							["Nein! Bei Nässe, schlechter Sicht, Ablenkung oder plötzlichen Fehlern anderer reicht der Modellwert oft nicht aus.", "", true],
							["Ja, 18 m gelten bei jedem Wetter und jeder Aufmerksamkeit garantiert.", "Faustformeln sind nur überschlägige Modellwerte für gute Bedingungen."],
							["Dann darfst du einfach mit Musik auf beiden Ohren schneller fahren.", "Ablenkung verlängert deine Reaktionszeit erheblich."],
						],
					],
					[
						"Wie verhältst du dich an einer nassen, unübersichtlichen Einmündung richtig?",
						[
							["Tempo deutlich drosseln, bremsbereit sein und aufmerksam nach verdeckten Verkehrsteilnehmenden schauen.", "", true],
							["Erst bremsen, wenn jemand schon mitten vor dem Vorderrad steht.", "Dann reichen Reaktions- und Bremsweg auf nasser Fahrbahn oft nicht mehr!"],
							["Genau so schnell fahren wie auf trockener, freier Geraden.", "Verhalten muss immer an Sicht und Fahrbahn angepasst werden."],
						],
					],
				],
				"Genau: Rechnen hilft beim Verstehen – im Verkehr rettet Vorausschauen!",
				"Klasse geantwortet!",
			),
		],
		tip: "Was könnte hinter den parkenden Autos noch verdeckt sein, kurz nachdem der Ball herausrollt?",
		slips: [
			"Nur weil noch niemand zu sehen ist, ist der verdeckte Bereich zwischen parkenden Autos nicht sicher leer!",
			"Eine berechnete Formel ersetzt nie die laufende Beobachtung von Sicht, Fahrbahn und anderen Menschen!",
		],
		practice: [
			choice(
				"p1",
				"Warum verlangen verdeckte Bereiche (wie parkende Autos oder Hecken) besondere Vorsicht?",
				"Dort können noch nicht sichtbare Menschen oder Fahrzeuge sein.",
				[
					["Weil Hecken den Wind immer genau in Gegenrichtung ablenken.", "Entscheidend ist die fehlende Sicht auf Personen oder Fahrzeuge."],
					["Weil parkende Autos den Anhalteweg automatisch verdreifachen, selbst im Stand.", "Die Gefahr entsteht durch überraschendes Auftauchen aus dem verdeckten Bereich."],
				],
				"In *verdeckten Bereichen* können Menschen oder Fahrzeuge sein, die du noch nicht siehst.",
				"Überlege: Was schränkt die Sicht zwischen geparkten Autos an einer Ausfahrt besonders ein?",
			),
			choice(
				"p2",
				"Wie wirkt sich Ablenkung (z. B. Handy oder Kopfhörer) auf den Anhalteweg aus?",
				"Spätere Reaktion verlängert den Reaktionsweg.",
				[
					["Sie verkürzt den Bremsweg, weil man entspannter fährt.", "Ablenkung verzögert die Reaktion und verlängert den Anhalteweg!"],
					["Sie hat nur dann Einfluss, wenn es gleichzeitig stark regnet.", "Ablenkung verlängert den Reaktionsweg auch bei völlig trockener Straße."],
				],
				"Wer abgelenkt ist, bemerkt Gefahren später – der *Reaktionsweg* verlängert sich deutlich.",
				"Welcher der beiden Teile des Anhaltewegs wächst sofort, wenn du später reagierst?",
			),
			choice(
				"p3",
				"Warum reicht ein berechneter Anhalteweg im Straßenverkehr nicht allein aus?",
				"Sicht, Reaktionszeit, Fahrbahn und andere Menschen können vom Modell abweichen.",
				[
					["Weil man im Verkehr überhaupt nicht bremsen darf.", "Bremsbereitschaft ist gerade wichtig – aber reale Bedingungen schwanken stark."],
					["Weil die Formel nur für genau eine einzige Straße gilt.", "Sie ist ein überschlägiges Modell, das reale Einflüsse nie garantiert abdeckt."],
				],
				"*Sicht*, *Reaktionszeit*, *Fahrbahn* und *andere Verkehrsteilnehmende* können vom Idealmodell abweichen.",
				"Nenne die veränderlichen Bedingungen aus dem echten Alltag!",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Du fährst mit dem Fahrrad auf einem nassen, laubbedeckten Weg auf eine unübersichtliche Hecken-Ecke zu. Welche Kombination ist wirklich vorausschauend?",
				"Tempo früh senken, Finger an die Bremsen und aufmerksam schauen.",
				[
					["Tempo beibehalten und erst nach der Hecke voll abbremsen, falls jemand kommt.", "Auf nassem Laub wird der Bremsweg länger – nach der Hecke kann es zu spät sein."],
					["Schneller durchfahren, damit du die gefährliche Ecke kürzer passierst.", "Höheres Tempo verlängert Reaktions- und Bremsweg massiv!"],
				],
				"Vorausschauendes Verhalten verbindet *angepasstes Tempo*, *Bremsbereitschaft* und *volle Aufmerksamkeit*.",
			),
			bonusTap(
				"b2",
				"Tippe beide Einflüsse an, die den echten Anhalteweg gegenüber der trockenen Schul-Faustformel verlängern können.",
				[
					"Nässe oder nasses Laub auf der Fahrbahn",
					"Ablenkung durch eine Nachricht auf dem Handy",
					"rechtzeitiges Drosseln der Geschwindigkeit",
					"volle Aufmerksamkeit und Bremsbereitschaft",
				],
				[0, 1],
				"*Nasse/glatte Fahrbahn* verlängert den Bremsweg, *Ablenkung* verlängert den Reaktionsweg.",
				"Welche zwei Punkte machen die Situation gefährlicher statt sicherer?",
			),
		],
		jobs: [
			"Beschreibe zwei Risiken an einer unübersichtlichen, nassen Einmündung und begründe eine vorausschauende Entscheidung.",
			"Extra: Ein Plakat verspricht: „Wer den Anhalteweg ausgerechnet hat, braucht im Verkehr nicht mehr vorauszudenken.“ Widerlege das mit zwei veränderlichen Bedingungen.",
		],
		starts: [
			"An einer unübersichtlichen, nassen Einmündung bestehen zwei Risiken: …",
			"Deshalb entscheide ich mich vorausschauend dafür, …",
		],
		topic: "Vorausschauendes Verhalten und Gefahren im Straßenverkehr",
		note: "Sicht, Fahrbahn & Fehler anderer immer mitdenken.",
	},
];
