// LB 2.1 (Teil A) — Bedeutung, Steckbrief, Lösen/Leiten, Oberfläche, Teilchen, Zustandswechsel.
import {
	particlesScene,
	phaseChangeScene,
	propertiesScene,
	solutionsScene,
	tensionScene,
	waterUseScene,
} from "../scenes/s2-water-a";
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
	type,
} from "./make";

export const WATER_A_LESSONS: StudioLesson[] = [
	{
		id: "c6-wasser-bedeutung",
		picture: waterUseScene,
		finalLook: "4",
		hook: "Wasser leistet an diesem Bach drei ganz verschiedene Aufgaben. Tippe sie der Reihe nach an!",
		found:
			"Wasser ist *Lebensraum*, *Lebensmittel* und *Transportmittel* – aber klares Aussehen beweist noch kein Trinkwasser.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Fisch im Bach",
					say: "Lebensraum: Fische, Larven und Wasserpflanzen brauchen sauberes Wasser zum Überleben.",
					at: [148, 292, 54, 96],
				},
				{
					text: "Trinkglas & Lupe",
					say: "Lebensmittel – aber Vorsicht: Auch klares Bachwasser kann unsichtbare Stoffe oder Keime enthalten!",
					at: [404, 212, 74, 78],
				},
				{
					text: "Frachtschiff",
					say: "Transportmittel: Wasser trägt Schiffe und transportiert auch Nährstoffe in Pflanzen und im Blut.",
					at: [648, 218, 52, 86],
				},
			],
		},
		pieces: [
			{
				title: "Drei große Aufgaben von Wasser",
				text: "Auf der Erde erfüllt Wasser drei zentrale Aufgaben: Es ist *Lebensraum* für Tiere und Pflanzen, *Lebensmittel* für uns Menschen und *Transportmittel* für Güter, Nährstoffe und Blut.",
				look: "0",
				chips: [
					[
						c("safe", "Lebensraum", "Fisch, Alge"),
						c("cold", "Lebensmittel", "Trinken"),
						c("matter", "Transportmittel", "Schiff, Blut"),
					],
				],
			},
			{
				title: "Klar heißt nicht automatisch trinkbar",
				text: "Sieht ein Bach kristallklar aus, darfst du ihn trotzdem nicht einfach trinken. *Unsichtbare Verunreinigungen* wie gelöste Stoffe oder *Krankheitserreger* siehst du mit bloßem Auge nicht.",
				look: "2",
				chips: [
					[
						c("cold", "klares Aussehen", "nur optisch"),
						c("heat", "Keime / gelöste Stoffe", "unsichtbar"),
					],
				],
			},
			{
				title: "Warum Gewässerschutz alle betrifft",
				text: "Wer Gewässer schützt, bewahrt *Lebewesen*, hält die *Wasserqualität* hoch und sichert langfristig unsere *Lebensgrundlage*.",
				look: "1",
				chips: [
					[c("safe", "Lebewesen + Wasserqualität + Lebensgrundlage", "Gewässerschutz")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welche Aufgabe hat das Wasser?",
				"Ordne jedes Beispiel der passenden Aufgabe zu.",
				[
					["raum", "Lebensraum", "safe"],
					["mittel", "Lebensmittel", "cold"],
					["trans", "Transportmittel", "matter"],
				],
				[
					["Bachforellen und Wasserpflanzen leben im Fluss.", "raum", "Hier wohnen und atmen Lebewesen – ein Lebensraum."],
					["Geprüftes Leitungswasser stillt unseren Durst.", "mittel", "Als Getränk und beim Kochen ist Wasser ein Lebensmittel."],
					["Wasser leitet Mineralstoffe durch den Pflanzenstängel nach oben.", "trans", "Stoffe werden bewegt – das ist Transport."],
					["Ein Frachtschiff befördert Sand über den Main.", "trans", "Güter werden auf dem Wasserweg transportiert."],
				],
				"Alle drei Aufgaben sicher erkannt!",
			),
			spot(
				"Im Bild nachweisen",
				"Tippe am Bach die jeweils passende Stelle an.",
				"0",
				[
					["fish", 148, 292, "Fisch unter Wasser links", 56, 94],
					["glass", 404, 212, "Glas mit Lupe in der Mitte", 72, 76],
					["boat", 648, 218, "Schiff rechts", 54, 84],
				],
				[
					["Wo zeigt das Bild, dass klares Wasser unsichtbare Keime enthalten kann?", "glass", "Die Lupe am Glas in der Mitte zeigt unsichtbare Teilchen und Keime."],
					["Wo wirkt Wasser als Transportmittel?", "boat", "Das Schiff rechts nutzt Wasser zum Transport."],
					["Wo dient Wasser als Lebensraum?", "fish", "Links schwimmt ein Fisch in seinem Lebensraum."],
				],
				"Treffer auf alle drei Stellen!",
			),
			talk(
				"Neuer Bootssteg am Bach?",
				"An einem naturnahen Bach soll ein neuer Anlegeplatz gebaut werden.",
				"mila",
				"nele",
				[
					[
						"Ein Anlegeplatz ist praktisch! Dann gibt es doch gar keinen Nachteil, oder?",
						[
							["Doch: Nutzen wie Freizeit steht gegen mögliche Störungen am Ufer.", "", true],
							["Stimmt, solange das Wasser klar bleibt, merkt kein Tier etwas.", "Auch klares Wasser und Uferbereiche können durch Bauarbeiten gestört werden."],
							["Fische ziehen einfach in ein trockenes Feld um.", "Fische sind auf ihren Lebensraum Wasser angewiesen."],
						],
					],
					[
						"Welche Frage sollten wir vor einer Entscheidung zuerst klären?",
						[
							["Welche Tiere am Ufer leben und wie die Wasserqualität geschützt bleibt.", "", true],
							["Welche Farbe das Holz des Stegs haben soll.", "Schutz von Lebensraum und Qualität ist weit wichtiger als die Farbe."],
							["Ob man direkt aus dem Bach trinken darf, weil er klar ist.", "Aus dem Aussehen lässt sich Trinkbarkeit ohnehin nicht ableiten."],
						],
					],
				],
				"Guter Punkt – Nutzen und Folgen müssen zusammen abgewogen werden!",
				"Stark abgewogen!",
			),
		],
		tip: "Kannst du winzige Keime oder gelöste Stoffe im klaren Wasser mit bloßem Auge erkennen?",
		slips: [
			"Salz oder Schadstoffe können völlig unsichtbar im klaren Wasser gelöst sein.",
			"Trinkwasser wird streng geprüft; bloße Klarheit im Bach ersetzt diese Prüfung nie.",
		],
		practice: [
			choice(
				"p1",
				"Welche drei Hauptaufgaben von Wasser nennt der Unterricht?",
				"Lebensraum, Lebensmittel und Transportmittel.",
				[
					["Brennstoff, Baustoff und Magnetfeld für Schiffe auf Flüssen.", "Wasser brennt nicht und bildet kein Magnetfeld."],
					["Nur Kühlmittel in großen Kraftwerken.", "Das nennt nur eine technische Nutzung, nicht die drei Hauptaufgaben."],
				],
				"Wasser dient als *Lebensraum*, *Lebensmittel* und *Transportmittel*.",
				"Denke an drei verschiedene Rollen: Wo leben Tiere, was trinkst du und was bewegt Schiffe oder Stoffe?",
			),
			choice(
				"p2",
				"Warum lohnt sich der Schutz eines kleinen Baches auch für uns Menschen?",
				"Er bewahrt Lebewesen, Wasserqualität und unsere Lebensgrundlage.",
				[
					["Weil geschützte Bäche dadurch sofort wärmer als 40 °C werden.", "Schutz erhält natürliche Bedingungen, er erhitzt keinen Bach."],
					["Weil dann niemand mehr Wasser prüfen muss.", "Auch geschütztes Bachwasser ersetzt keine Trinkwasserprüfung."],
				],
				"Gewässerschutz erhält *Lebewesen*, *Wasserqualität* und die Nutzung als *Lebensgrundlage*.",
				"Welche Folgen hat ein sauberes Gewässer für Tiere und Menschen gemeinsam?",
			),
			tap(
				"p3",
				"Tippe beide Beispiele an, bei denen Wasser als Transportmittel wirkt.",
				[
					"Blut bringt Nährstoffe durch den Körper",
					"Eine Forelle atmet über Kiemen",
					"Wasser leitet Mineralstoffe in Baumblätter",
					"Du trinkst ein Glas Leitungswasser",
				],
				[0, 2],
				"Im Blut und in Pflanzen transportiert Wasser gelöste Stoffe; die Forelle nutzt es als Lebensraum, das Trinkglas als Lebensmittel.",
				"Bei welchen zwei Sätzen bewegt Wasser andere Stoffe von A nach B?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ein Fluss führt im trockenen Sommer extrem wenig, sehr warmes Wasser. Warum trifft das Tiere, Pflanzen UND die Schifffahrt zugleich?",
				"Wasser fehlt zugleich als Lebensraum, für die Versorgung und als Transportweg.",
				[
					["Nur Fische brauchen Flusswasser; Pflanzen und Schiffe sind vom Pegelstand unabhängig.", "Auch Uferpflanzen, Landwirtschaft und Schiffe hängen direkt vom Wasserstand ab."],
					["Niedrigwasser bremst höchstens Schiffe, schadet aber keinen Lebewesen im Fluss.", "Wenig und sehr warmes Wasser belastet auch Fische und Kleintiere stark."],
				],
				"Wasser erfüllt mehrere Aufgaben zugleich: *Lebensraum*, *Versorgung* und *Transportweg*.",
			),
			bonusTap(
				"b2",
				"Vor dem Bau eines Bootsstegs prüft die Gemeinde Folgen. Tippe die zwei sachlichen Prüffragen an.",
				[
					"Gehen geschützte Uferpflanzen und Verstecke verloren?",
					"Wie viele Likes bekommt ein Foto vom Steg?",
					"Können Öl oder Abfälle die Wasserqualität belasten?",
					"Wird das Wasser durch den Steg automatisch zu Trinkwasser?",
				],
				[0, 2],
				"Eine sachliche Abwägung prüft konkrete Folgen für *Lebensraum* und *Wasserqualität*.",
				"Welche zwei Fragen betreffen direkt die Natur und die Wasserqualität am Bach?",
			),
		],
		jobs: [
			"Nenne drei Aufgaben von Wasser mit je einem eigenen Beispiel und erkläre, warum du klares Bachwasser nicht einfach trinkst.",
			"Extra: An einem Bach soll ein neuer Anlegeplatz entstehen. Nenne einen Nutzen, einen möglichen Konflikt und eine Frage, die vor der Entscheidung geklärt werden muss.",
		],
		starts: [
			"Wasser ist wichtig als …, zum Beispiel …",
			"Klares Bachwasser trinke ich nicht einfach, weil …",
		],
		topic: "Aufgaben von Wasser und warum klar nicht trinkbar heißt",
		note: "Lebensraum, Lebensmittel, Transport – klar ≠ trinkbar.",
	},
	{
		id: "c6-wasser-eigenschaften",
		picture: propertiesScene,
		finalLook: "3",
		hook: "Schiebe den Regler von −5 °C bis zum Siedepunkt und schau in den Wassersteckbrief!",
		found:
			"Reines Wasser schmilzt bei ungefähr *0 °C* und siedet bei *100 °C* – aber nur bei *normalem Luftdruck*!",
		explore: {
			kind: "slide",
			from: "−5 °C",
			to: "100 °C",
			label: "Temperatur",
			stops: [
				"Bei −5 °C ist Wasser fest (Eis).",
				"Bei ungefähr 0 °C liegt der Schmelzpunkt (normaler Luftdruck).",
				"Bei 20 °C ist reines Wasser flüssig, farblos und geruchlos.",
				"Bei ungefähr 100 °C siedet reines Wasser bei normalem Luftdruck!",
			],
			goal: 3,
		},
		pieces: [
			{
				title: "Typische Werte im Wassersteckbrief",
				text: "Ein *Stoffsteckbrief* sammelt mehrere messbare *Stoffeigenschaften*. Für reines Wasser bei *normalem Luftdruck* gelten: bei 20 °C flüssig, *Schmelzpunkt* ungefähr *0 °C*, *Siedepunkt* ungefähr *100 °C*.",
				look: "3",
				chips: [
					[
						c("cold", "≈ 0 °C", "Schmelzpunkt"),
						c("heat", "≈ 100 °C", "Siedepunkt"),
						c("tool", "normaler Luftdruck", "Bedingung"),
					],
				],
			},
			{
				title: "Was KEINE Stoffeigenschaft ist",
				text: "Die *Form* einer Wasserportion beschreibt nur das *Gefäß*, nicht den Stoff Wasser. Auch ein einzelnes Merkmal wie „farblos“ reicht nie, denn viele Flüssigkeiten sind farblos.",
				look: "2",
				chips: [
					[
						c("matter", "Gefäßform / Menge", "keine Stoffeigenschaft"),
						c("safe", "mehrere Merkmale prüfen", "sicherer"),
					],
				],
			},
			{
				title: "Warum Bedingungen dazugehören",
				text: "Auf einem hohen Berg ist der *Luftdruck* geringer. Deshalb siedet Wasser dort schon *unter 100 °C*. Messwerte gehören daher immer zusammen mit ihren *Messbedingungen* ins Protokoll.",
				look: "4",
				chips: [
					[
						c("heat", "Berg: tieferer Druck", "siedet < 100 °C"),
						c("tool", "Bedingung notieren", "Druck & Reinheit"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Gehört das in den Stoffsteckbrief?",
				"Sortiere echte Stoffeigenschaften von Angaben, die nicht ausreichen.",
				[
					["ja", "Stoffeigenschaft mit Bedingung", "safe"],
					["nein", "Keine ausreichende Stoffbestimmung", "matter"],
				],
				[
					["Schmilzt bei normalem Luftdruck bei ungefähr 0 °C.", "ja", "Der Schmelzpunkt mit Druckangabe gehört in den Steckbrief."],
					["Siedet bei normalem Luftdruck bei ungefähr 100 °C.", "ja", "Der Siedepunkt mit Bedingung kennzeichnet reines Wasser."],
					["Die Portion hat heute die Form eines runden Bechers.", "nein", "Die Form beschreibt nur das Gefäß, nicht den Stoff."],
					["Es ist klar und farblos, also muss es Wasser sein.", "nein", "Ein einziges Merkmal ist nicht eindeutig – auch Essig oder Alkohol können klar sein."],
				],
				"Genau! Steckbrief-Daten und Gefäßmerkmale sauber getrennt.",
			),
			mixer(
				"Wassersteckbrief vervollständigen",
				"Wähle in jeder Zeile die richtige fachliche Angabe.",
				["0", "1", "2", "3"],
				[
					[
						"Bei 20 °C und normalem Luftdruck ist reines Wasser ",
						[
							["flüssig.", "", true],
							["immer fest.", "Bei 20 °C liegt die Temperatur deutlich über 0 °C."],
							["immer gasförmig.", "Zum Sieden braucht es bei Normaldruck ungefähr 100 °C."],
						],
					],
					[
						"Der Siedepunkt von ungefähr 100 °C gilt ",
						[
							["bei normalem Luftdruck.", "", true],
							["unabhängig vom Luftdruck überall gleich.", "Auf hohen Bergen sinkt der Siedepunkt."],
							["nur in hohen schmalen Gläsern.", "Die Gefäßform ändert den Stoff nicht."],
						],
					],
					[
						"Zur sicheren Stoffbestimmung prüfst du ",
						[
							["mehrere Eigenschaften zusammen.", "", true],
							["nur die Form des Bechers.", "Das beschreibt bloß das Gefäß."],
							["nur, ob die Probe klar aussieht.", "Viele verschiedene Flüssigkeiten sind klar."],
						],
					],
				],
				"Ein vollständiger, sauberer Wassersteckbrief!",
			),
			talk(
				"Messung auf der Berghütte",
				"Auf einer hohen Berghütte misst Jana beim Kochen 94 °C statt 100 °C.",
				"jana",
				"nele",
				[
					[
						"Mein Thermometer zeigt beim Kochen 94 °C – habe ich sicher falsch gemessen?",
						[
							["Nicht unbedingt: Oben am Berg ist der Luftdruck kleiner, dort siedet Wasser unter 100 °C.", "", true],
							["Ja, Wasser siedet weltweit immer bei genau 100 °C.", "Der Wert 100 °C gilt nur bei normalem Luftdruck."],
							["Vielleicht lag es daran, dass dein Topf rund war.", "Die Topfform ist keine Stoffeigenschaft."],
						],
					],
					[
						"Wie kann ich trotzdem prüfen, ob das Thermometer richtig geht?",
						[
							["Mit einer Kontrollmessung im Eiswasser bei 0 °C oder einem zweiten Thermometer.", "", true],
							["Einfach 100 °C aufschreiben, weil es im Buch steht.", "Messwerte darf man nie stillschweigend umschreiben."],
							["Das Wasser in ein viereckiges Gefäß umgießen.", "Das Gefäß ändert die Temperatur nicht."],
						],
					],
				],
				"Genial! Messbedingung notieren und das Gerät sinnvoll kontrollieren.",
				"Sehr stark argumentiert!",
			),
		],
		tip: "Achte auf eine echte Eigenschaft des Stoffes – zusammen mit der passenden Druckbedingung.",
		slips: [
			"Der Siedepunkt von 100 °C gilt nicht bei jedem Druck: Auf hohen Bergen siedet Wasser früher.",
			"Die Form einer Flüssigkeit stammt vom Gefäß, nicht vom Stoff selbst.",
		],
		practice: [
			type(
				"p1",
				"Bei welcher Temperatur in °C schmilzt reines Eis bei normalem Luftdruck ungefähr?",
				["0", "0 °C", "0 Grad", "0 Grad Celsius"],
				"Reines Wasser hat bei normalem Luftdruck einen *Schmelzpunkt* von ungefähr *0 °C*.",
				"Es ist die untere bekannte Marke auf der Celsius-Skala für Wasser.",
			),
			choice(
				"p2",
				"Warum reicht „klare, farblose Flüssigkeit“ allein nicht aus, um Wasser sicher zu erkennen?",
				"Mehrere verschiedene Stoffe sind klar und farblos.",
				[
					["Reines Wasser ist im Glas immer hellblau.", "In einem Glas ist reines Wasser farblos."],
					["Erst die Gefäßform verrät den Stoff.", "Die Gefäßform identifiziert keinen Stoff."],
				],
				"Ein einzelnes Merkmal ist nicht eindeutig; ein Steckbrief kombiniert *mehrere Stoffeigenschaften* samt Bedingungen.",
				"Fallen dir andere klare Flüssigkeiten aus Küche oder Labor ein?",
			),
			choice(
				"p3",
				"Welche Angabe gehört NICHT als Stoffeigenschaft in den Steckbrief?",
				"Die ovale Form der Karaffe.",
				[
					["Der Schmelzpunkt bei ungefähr 0 °C und normalem Luftdruck.", "Der Schmelzpunkt ist eine wichtige Stoffeigenschaft."],
					["Der flüssige Aggregatzustand bei 20 °C und normalem Luftdruck.", "Der Zustand bei gegebener Temperatur und normalem Druck gehört in den Steckbrief."],
				],
				"Die Form einer Portion beschreibt das *Gefäß*, nicht den Stoff Wasser.",
				"Was ändert sich sofort, wenn du das Wasser in eine andere Flasche gießt?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Auf einem 2 000 m hohen Berg siedet reines Wasser bei rund 93 °C. Welche Erklärung passt?",
				"Geringerer Luftdruck senkt den Siedepunkt.",
				[
					["Dort oben ist Wasser plötzlich kein H₂O mehr, sondern ein anderer Stoff.", "Der Stoff bleibt Wasser; nur die Messbedingung Luftdruck ändert sich."],
					["Kälte in den Bergen macht das Wasser leichter, sodass die Form des Topfes das Sieden startet.", "Die Topfform beeinflusst den Siedepunkt nicht."],
				],
				"Messwerte hängen von den *Bedingungen* ab: Bei niedrigerem Luftdruck siedet reines Wasser schon unter 100 °C.",
			),
			bonusTap(
				"b2",
				"Tippe beide Aussagen an, die für einen vollständigen Wassersteckbrief fachlich stimmen.",
				[
					"Reines Wasser ist bei 20 °C und normalem Luftdruck flüssig",
					"Wasser im 250-ml-Glas hat andere Stoffeigenschaften als im Eimer",
					"Reines Wasser ist farblos, geruchlos und geschmacklos",
					"Siedepunkt gilt unabhängig vom Luftdruck immer exakt gleich",
				],
				[0, 2],
				"Zustand bei genannter Temperatur/Druck sowie Farb-, Geruchs- und Geschmacklosigkeit sind echte Stoffeigenschaften; Gefäßgröße nicht, und der Siedepunkt hängt vom Luftdruck ab.",
				"Suche die zwei echten, von der Gefäßgröße unabhängigen Eigenschaften von reinem Wasser.",
			),
		],
		jobs: [
			"Ergänze einen Wassersteckbrief mit Zustand bei 20 °C, Schmelzpunkt und Siedepunkt, der gemeinsamen Druckbedingung und einer Grenze der Bestimmung.",
			"Extra: Ein Protokoll vom Berg nennt für siedendes Wasser weniger als 100 °C. Eine Mitschülerin nennt die Messung deshalb falsch. Beurteile die Aussage und schlage eine Kontrolle vor.",
		],
		starts: [
			"Bei normalem Luftdruck gilt für reines Wasser: …",
			"Ein einzelnes Merkmal reicht nicht, weil …",
		],
		topic: "Stoffsteckbrief von Wasser mit Bedingungen lesen",
		note: "≈ 0 °C und ≈ 100 °C gelten bei normalem Luftdruck.",
	},
	{
		id: "c6-loesen-leiten",
		picture: solutionsScene,
		finalLook: "1",
		hook: "Prüfe nacheinander alle vier Proben mit dem Leitfähigkeitsprüfer!",
		found:
			"Salz und Zucker lösen sich beide klar – aber nur *Kochsalzlösung* leitet den Strom gut!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Reines Wasser",
					say: "Klar – die Lampe bleibt aus: Reines Wasser leitet den Strom kaum.",
				},
				{
					text: "Salz in Wasser",
					say: "Gelöst und klar – die Lampe leuchtet hell! Kochsalzlösung leitet gut.",
				},
				{
					text: "Zucker in Wasser",
					say: "Auch gelöst und klar – aber die Lampe bleibt aus! Zuckerlösung leitet kaum.",
				},
				{
					text: "Sand in Wasser",
					say: "Sand löst sich nicht und sinkt ab; die Lampe bleibt aus.",
				},
			],
		},
		pieces: [
			{
				title: "Gelöst heißt nicht verschwunden",
				text: "Rührst du Salz oder Zucker in Wasser, verschwinden die Stoffe nicht. Sie verteilen sich fein und gleichmäßig als *klare Lösung* im Wasser. *Sand* dagegen löst sich nicht und bildet einen *Bodensatz*.",
				look: "3",
				chips: [
					[
						c("cold", "Salz & Zucker", "gelöst, klar"),
						c("matter", "Sand", "nicht gelöst, Bodensatz"),
					],
				],
			},
			{
				title: "Klarheit verrät die Leitfähigkeit nicht",
				text: "*Löslichkeit* und *elektrische Leitfähigkeit* sind zwei verschiedene Eigenschaften. *Kochsalzlösung* leitet deutlich besser als *reine Zuckerlösung* – obwohl beide klar aussehen.",
				look: "1",
				chips: [
					[
						c("safe", "Kochsalzlösung", "leitet gut"),
						c("matter", "reine Zuckerlösung", "leitet kaum"),
					],
				],
			},
			{
				title: "Filtert ein Kaffeefilter gelöstes Salz?",
				text: "Ein gewöhnlicher *Papierfilter* hält nur ungelöste Körner wie *Sand* zurück. Gelöstes Salz läuft einfach mit durch! Um Salz zurückzugewinnen, lässt man das Wasser *verdampfen*.",
				look: "2",
				chips: [
					[
						c("tool", "Papierfilter", "trennt nur Sand"),
						c("heat", "Verdampfen", "trennt gelöstes Salz"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Proben sicher einordnen",
				"Ordne jede Beobachtung der passenden Kategorie zu.",
				[
					["klar", "Gelöst und klar", "cold"],
					["nicht", "Nicht gelöst", "matter"],
					["leit", "Leitfähigkeit beurteilen", "safe"],
				],
				[
					["Salz verteilt sich unsichtbar und gleichmäßig im Wasser.", "klar", "Gelöstes Salz bildet eine klare Lösung."],
					["Zucker verschwindet optisch, bleibt aber in der Lösung.", "klar", "Auch Zucker bildet eine klare Lösung."],
					["Sandkörner bleiben sichtbar und sinken auf den Boden.", "nicht", "Sand löst sich in Wasser nicht auf."],
					["Die Lampe leuchtet bei Salzwasser hell, bei Zuckerwasser nicht.", "leit", "Das vergleicht direkt die elektrische Leitfähigkeit."],
				],
				"Alles sauber unterschieden!",
			),
			mixer(
				"Klare Probe richtig prüfen",
				"Vervollständige den Prüfbericht im Labor.",
				["0", "2", "1", "1"],
				[
					[
						"Wenn sich Kochsalz im Wasser auflöst, ",
						[
							["bleibt es gleichmäßig enthalten.", "", true],
							["ist es für immer verschwunden.", "Gelöste Stoffe verschwinden nicht – sie verteilen sich nur fein."],
							["verwandelt es sich in Sand.", "Salz bleibt Salz."],
						],
					],
					[
						"Eine klare Probe, die kaum Strom leitet, ",
						[
							["kann trotzdem gelösten Zucker enthalten.", "", true],
							["ist garantiert völlig reines Wasser.", "Zuckerlösung ist klar und leitet trotzdem kaum."],
							["enthält bestimmt viel Kochsalz.", "Kochsalzlösung würde deutlich besser leiten."],
						],
					],
					[
						"Um gelöstes Salz wieder fest zurückzubekommen, ",
						[
							["lässt man das Wasser verdampfen.", "", true],
							["gießt man alles durch einen Kaffeefilter.", "Durch einen Papierfilter geht gelöstes Salz einfach hindurch."],
							["wartet man, bis das Salz zu Boden sinkt.", "Gelöstes Salz setzt sich nicht wie Sand ab."],
						],
					],
				],
				"Perfekter Prüfbericht!",
			),
			talk(
				"Salzwasser im Kaffeefilter?",
				"Timo gießt Salzwasser durch einen Kaffeefilter und hält das klare Filtrat für salzfrei.",
				"timo",
				"nele",
				[
					[
						"Schau, das Wasser nach dem Kaffeefilter ist glasklar – also ist es jetzt salzfrei!",
						[
							["Nein, gelöstes Salz geht durch den Papierfilter einfach mit hindurch.", "", true],
							["Stimmt, ein Filter entfernt immer alle gelösten Stoffe.", "Ein Papierfilter hält nur ungelöste Feststoffe wie Sand zurück."],
							["Salz war schon beim Auflösen komplett verschwunden.", "Gelöst heißt nicht verschwunden."],
						],
					],
					[
						"Und wie kriegen wir das Salz wirklich aus dem Wasser zurück?",
						[
							["Indem das Wasser verdampft – dann bleibt das Salz als Feststoff zurück.", "", true],
							["Indem wir zwei Kaffeefilter übereinanderlegen.", "Auch mehrere Papierfilter halten gelöstes Salz nicht auf."],
							["Indem wir noch Zucker dazurühren.", "Das löst nur einen weiteren Stoff hinzu."],
						],
					],
				],
				"Ach so – deshalb hilft beim gelösten Salz das Verdampfen!",
				"Super erklärt!",
			),
		],
		tip: "Vergleiche Aussehen und elektrische Leitfähigkeit getrennt voneinander.",
		slips: [
			"Nicht jeder gelöste Stoff leitet Strom: Zucker löst sich klar, macht das Wasser aber kaum leitfähig.",
			"Papierfilter halten nur ungelöste Körner wie Sand zurück – gelöstes Salz und Zucker laufen einfach durch.",
		],
		practice: [
			choice(
				"p1",
				"Ist Kochsalz verschwunden, nachdem es sich in Wasser klar gelöst hat?",
				"Nein, es ist gleichmäßig verteilt weiter enthalten.",
				[
					["Ja, es hat sich komplett in Luft aufgelöst.", "Der Stoff bleibt im Wasser vorhanden – nur fein verteilt."],
					["Ja, es entsteht erst durch kräftiges Schütteln wieder neu.", "Schütteln erzeugt keinen Stoff neu; das Salz ist die ganze Zeit da."],
				],
				"*Gelöst* bedeutet fein verteilt, nicht verschwunden.",
				"Schmeckt Salzwasser salzig, obwohl du keine Körner mehr siehst?",
			),
			choice(
				"p2",
				"Welche Mischung bringt die Lampe im Leitfähigkeitsprüfer deutlich zum Leuchten?",
				"Kochsalzlösung.",
				[
					["Reine Zuckerlösung mit sehr viel gelöstem Zucker.", "Zuckerlösung bleibt klar, leitet aber kaum."],
					["Sand mit reinem Wasser nach kurzem Umrühren.", "Sand löst sich nicht und macht Wasser nicht gut leitfähig."],
				],
				"*Kochsalzlösung* leitet deutlich besser als reine Zuckerlösung oder reines Wasser.",
				"Überlege: Welcher der Stoffe löst sich in Wasser und ermöglicht elektrischen Stromfluss?",
			),
			tap(
				"p3",
				"Eine klare Wasserprobe leitet keinen Strom. Tippe beide Möglichkeiten an, was in dem Glas sein könnte.",
				[
					"reines Wasser",
					"starke Kochsalzlösung",
					"Zuckerlösung",
					"aufgewirbelter Sand",
				],
				[0, 2],
				"Sowohl *reines Wasser* als auch *Zuckerlösung* sind klar und leiten kaum; Kochsalz würde gut leiten, Sand wäre trüb.",
				"Welche zwei Flüssigkeiten sind klar und leiten elektrischen Strom kaum?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Du hast ein Gemisch aus Sand, Salz und Wasser. In welcher Reihenfolge trennst du Sand und Salz sauber ab?",
				"Erst filtrieren (Sand bleibt im Filter), dann das Filtrat verdampfen (Salz bleibt zurück).",
				[
					["Erst alles verdampfen, dann die trockenen Sand- und Salzkörner mit einem Papierfilter trennen.", "Ein trockener Papierfilter trennt feines Salz und Sand nicht sauber."],
					["Zweimal durch einen Kaffeefilter gießen: Erst bleibt der Sand liegen, beim zweiten Mal das Salz.", "Gelöstes Salz läuft auch beim zweiten Filtrieren komplett durch."],
				],
				"*Filtrieren* entfernt zuerst den ungelösten Sand; *Verdampfen* trennt anschließend Wasser und gelöstes Salz.",
			),
			bonusChoice(
				"b2",
				"Leitungswasser ist genauso klar wie destilliertes Wasser, leitet elektrischen Strom aber deutlich besser. Welche Erklärung passt?",
				"Im Leitungswasser sind geringe Mengen Salze (Mineralstoffe) unsichtbar gelöst.",
				[
					["Leitungswasser enthält winzige Sandkörner, die den Strom zwischen den Elektroden tragen.", "Sand löst sich nicht und macht Wasser nicht leitfähig."],
					["Nur gefärbte oder trübe Flüssigkeiten können elektrischen Strom gut leiten.", "Auch völlig klare Salzlösungen leiten elektrischen Strom gut."],
				],
				"Gelöste *Mineralstoffe (Salze)* bleiben unsichtbar, verbessern aber die *Leitfähigkeit* von Wasser.",
			),
		],
		jobs: [
			"Vergleiche Salz, Zucker und Sand in Wasser und erkläre für Salz und Zucker, was die Klarheit über die Leitfähigkeit aussagt.",
			"Extra: Eine Gruppe will Salz aus Salzwasser mit einem Kaffeefilter entfernen und nennt das klare Filtrat „salzfrei“. Prüfe die Begründung und erkläre ein geeignetes Trennprinzip.",
		],
		starts: [
			"Salz und Zucker lösen sich klar, während Sand …",
			"Allein aus der Klarheit kann man über die Leitfähigkeit …",
		],
		topic: "Löslichkeit, Leitfähigkeit und Filtergrenzen",
		note: "Gelöst ≠ verschwunden · klar ≠ gut leitfähig.",
	},
	{
		id: "c6-oberflaeche",
		picture: tensionScene,
		finalLook: "3",
		hook: "Auf dem Wasser steht ein Wasserläufer neben einem runden Tropfen. Drücke auf Weiter und beobachte, was Spülmittel bewirkt!",
		found:
			"*Oberflächenspannung* entsteht durch die *Anziehung der Wasserteilchen* – Spülmittel verringert sie sofort!",
		explore: {
			kind: "beats",
			calls: [
				"Anziehung zeigen",
				"Spülmittel zutropfen",
				"Folge beobachten",
			],
			captions: [
				"Ein rundlicher Tropfen und ein Wasserläufer auf der Wasseroberfläche.",
				"Wasserteilchen ziehen einander nach innen und zur Seite an – es ist keine feste Haut!",
				"Ein Tropfen Spülmittel landet auf der Oberfläche.",
				"Die Oberflächenspannung sinkt: Der Tropfen flacht ab und der Wasserläufer sinkt ein!",
			],
		},
		pieces: [
			{
				title: "Woher die Oberflächenspannung kommt",
				text: "Wasserteilchen ziehen einander an. An der Oberfläche fehlen Nachbarn nach oben – die Teilchen werden nach innen und zur Seite gezogen. So entsteht die *Oberflächenspannung* und formt rundliche Tropfen.",
				look: "1",
				chips: [
					[
						c("cold", "Teilchenanziehung", "Ursache"),
						c("tool", "keine feste Haut", "wichtig!"),
					],
				],
			},
			{
				title: "Wie der Wasserläufer stehen kann",
				text: "Die Oberfläche ist *keine feste Haut*. Der Wasserläufer bleibt oben, weil *Oberflächenspannung* und seine leichten, *wasserabweisenden Beine* zusammenwirken.",
				look: "0",
				chips: [
					[
						c("cold", "Oberflächenspannung", "trägt mit"),
						c("safe", "wasserabweisende Beine", "drücken nur Dellen"),
					],
				],
			},
			{
				title: "Was Spülmittel verändert – und warum kein Spülmittel in Teiche darf",
				text: "*Spülmittel* stört die Anziehung oben und *verringert die Oberflächenspannung*. Deshalb darf man Spülmittel nie in echte Teiche geben: Für Wasserläufer und andere Lebewesen wäre das gefährlich.",
				look: "3",
				chips: [
					[
						c("heat", "Spülmittel", "verringert Spannung"),
						c("safe", "nur Schale im Labor", "nie im Teich!"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Passende oder unpassende Erklärung?",
				"Sortiere die vier Aussagen zur Wasseroberfläche.",
				[
					["gut", "Passende Erklärung", "safe"],
					["fehl", "Unpassende Erklärung", "heat"],
				],
				[
					["Wasserteilchen ziehen einander an und wölben den Tropfen.", "gut", "Genau so entsteht die Oberflächenspannung."],
					["Spülmittel verringert die Oberflächenspannung.", "gut", "Richtig – deshalb laufen Tropfen flach auseinander."],
					["Auf Wasser liegt eine echte dünne feste Haut wie Frischhaltefolie.", "fehl", "Die Oberfläche besteht aus Wasserteilchen, es gibt keine feste Haut."],
					["Spülmittel macht jedes Wasserteilchen schwerer und größer.", "fehl", "Spülmittel verringert die Anziehung, es verändert nicht die Größe der Teilchen."],
				],
				"Typische Fehlvorstellungen sauber aussortiert!",
			),
			mixer(
				"Spülmittel-Versuch deuten",
				"Ergänze die Auswertung Schritt für Schritt.",
				["0", "1", "2", "3"],
				[
					[
						"Ursache der Oberflächenspannung ist ",
						[
							["die Anziehung der Wasserteilchen.", "", true],
							["eine feste Eishaut auf warmem Wasser.", "Auch bei 20 °C gibt es Oberflächenspannung – ohne Eis."],
							["der Luftdruck aus dem Klassenzimmer.", "Entscheidend ist die Anziehung der Wasserteilchen untereinander."],
						],
					],
					[
						"Gibt man Spülmittel auf einen Tropfen, ",
						[
							["wird er flach, weil die Spannung sinkt.", "", true],
							["wird er noch kugelrunder.", "Weniger Spannung lässt den Tropfen auseinanderfließen."],
							["gefriert er sofort zu Eis.", "Spülmittel kühlt das Wasser nicht unter 0 °C."],
						],
					],
					[
						"Prüfen darfst du diesen Effekt ",
						[
							["an einem Tropfen oder einer Schale im Unterricht.", "", true],
							["indem du Spülmittel in einen Teich kippst.", "Reinigungsmittel schaden Lebewesen im Teich massiv."],
							["nur bei mindestens 100 °C im Kochtopf.", "Das klappt gefahrlos bei Raumtemperatur."],
						],
					],
				],
				"Sauber gedeutet und umweltbewusst gedacht!",
			),
			talk(
				"Test im Schulteich?",
				"Ben will die Wirkung von Spülmittel direkt im echten Teich hinter der Schule testen.",
				"ben",
				"nele",
				[
					[
						"Komm, wir kippen etwas Spülmittel in den Teich und schauen, was passiert!",
						[
							["Auf keinen Fall! Das schadet Wasserläufern und anderen Tieren im Teich.", "", true],
							["Ein bisschen Spülmittel macht den Teich nur sauberer.", "Spülmittel senkt die Oberflächenspannung und belastet den Lebensraum."],
							["Erst mal testen – die feste Wasserhaut wächst ja nach.", "Es gibt keine feste Haut, und das Reinigungsmittel bleibt im Wasser."],
						],
					],
					[
						"Wie können wir die Wirkung dann untersuchen?",
						[
							["Mit einer kleinen Wasserschale und einem Tropfen auf Wachspapier im Unterricht.", "", true],
							["Gar nicht, weil Oberflächenspannung nur in Teichen vorkommt.", "Sie zeigt sich auch an einzelnen Wassertropfen in der Schule."],
							["Mit einer ganzen Flasche Spülmittel im nahen Bach.", "Auch im Bach schadet Spülmittel den Lebewesen."],
						],
					],
				],
				"Du hast recht – eine kleine Schale im Labor reicht völlig und schont die Natur.",
				"Stark begründet!",
			),
		],
		tip: "Denke an den Tropfen, der durch Spülmittel sofort auseinanderfließt.",
		slips: [
			"Sauberes Wasser hat eine höhere Oberflächenspannung als Seifenwasser – Spülmittel senkt sie.",
			"Spülmittel wirkt gezielt an der Oberfläche und verringert dort die Oberflächenspannung.",
		],
		practice: [
			choice(
				"p1",
				"Welche Ursache hat die Oberflächenspannung von Wasser im Teilchenmodell?",
				"Die Anziehung der Wasserteilchen untereinander.",
				[
					["Eine dünne feste Eishaut auf dem Wasser.", "Die Oberfläche ist keine feste Haut."],
					["Die Reibung von Wasserläufern am Teich.", "Die Oberflächenspannung besteht auch ohne Wasserläufer."],
				],
				"Wasserteilchen ziehen einander an – das erzeugt die *Oberflächenspannung*.",
				"Was tun benachbarte Wasserteilchen an der Oberfläche miteinander?",
			),
			choice(
				"p2",
				"Warum kann ein leichter Wasserläufer auf dem Teich stehen?",
				"Oberflächenspannung und wasserabweisende Beine tragen ihn gemeinsam.",
				[
					["Weil die Wasseroberfläche wie eine feste Folie trägt.", "Es gibt keine feste Haut auf dem Wasser."],
					["Weil er so schnell läuft, dass Wasser unter ihm gefriert.", "Das Wasser bleibt flüssig."],
				],
				"*Oberflächenspannung* und *wasserabweisende Beine* wirken zusammen; die Oberfläche ist keine feste Haut.",
				"Welche zwei Faktoren helfen dem Wasserläufer gleichzeitig?",
			),
			tap(
				"p3",
				"Tippe beide Beobachtungen an, die nach einem Tropfen Spülmittel auftreten.",
				[
					"Ein runder Wassertropfen wird flach",
					"Die Oberflächenspannung steigt stark an",
					"Ein leichter Gegenstand auf der Oberfläche sinkt ein",
					"Die Wasserteilchen werden doppelt so groß",
				],
				[0, 2],
				"Spülmittel verringert die Oberflächenspannung: Tropfen laufen breit und vorher getragene Körper sinken ein.",
				"Überlege: Wie verändert Spülmittel die straffe Wasseroberfläche?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Warum lässt sich fettiges Geschirr mit Wasser plus Spülmittel viel besser abwaschen als mit klarem Wasser allein?",
				"Geringere Oberflächenspannung lässt Wasser besser benetzen.",
				[
					["Spülmittel macht aus Wasser chemisch reines Öl.", "Es bleibt Wasser mit verringerter Oberflächenspannung."],
					["Spülmittel erhöht die Oberflächenspannung, damit Tropfen von den Tellern abrollen.", "Abperlende Tropfen würden schlechter benetzen – Spülmittel senkt die Spannung."],
				],
				"Geringere *Oberflächenspannung* lässt Wasser flach verlaufen und Oberflächen besser benetzen.",
			),
			bonusChoice(
				"b2",
				"In einer Schale schwimmt eine leichte Büroklammer vorsichtig auf der Wasseroberfläche. Was passiert nach einem Tropfen Spülmittel?",
				"Sie sinkt zu Boden.",
				[
					["Sie schwebt noch höher über der Wasseroberfläche, weil die Spannung zunimmt.", "Spülmittel verringert die Oberflächenspannung statt sie zu erhöhen."],
					["Sie bleibt liegen, weil Spülmittel nur lebende Wasserläufer beeinflusst.", "Die verringerte Oberflächenspannung betrifft alle Körper auf der Oberfläche."],
				],
				"Die verringerte Oberflächenspannung trägt die Büroklammer nicht mehr – sie *sinkt zu Boden*.",
			),
		],
		jobs: [
			"Erkläre mit dem Teilchenmodell einen rundlichen Tropfen, den Stand eines Wasserläufers und was Spülmittel verändert.",
			"Extra: Jemand schlägt vor, in einem Teich Spülmittel zu verteilen, um das Modell zu testen. Beurteile den Vorschlag und formuliere eine bessere Untersuchungsidee.",
		],
		starts: [
			"Ein Wassertropfen ist rundlich, weil …",
			"Der Wasserläufer steht oben durch … – die Oberfläche ist keine …",
			"Spülmittel verändert die Oberfläche so, dass …",
		],
		topic: "Oberflächenspannung, Tropfen und Spülmittel",
		note: "Anziehung der Teilchen · Spülmittel verringert Spannung.",
	},
	{
		id: "c6-teilchen-zustaende",
		picture: particlesScene,
		finalLook: "3",
		hook: "Erwärme das Wasser im Teilchenmodell von −10 °C bis 110 °C – und achte genau auf die Größe der Kugeln!",
		found:
			"Beim Erwärmen bewegen sich die Wasserteilchen schneller und weiter – aber die *Teilchen selbst bleiben gleich groß*!",
		explore: {
			kind: "slide",
			from: "−10 °C",
			to: "110 °C",
			label: "Temperatur",
			stops: [
				"−10 °C (fest): geordnet am festen Platz, schwingen leicht.",
				"0 °C (Übergang): festes Eis und flüssiges Wasser liegen zugleich vor!",
				"25 °C (flüssig): nah beieinander, frei gegeneinander verschiebbar.",
				"110 °C (gasförmig): weit auseinander, bewegen sich schnell und frei – gleich groß!",
			],
			goal: 3,
		},
		pieces: [
			{
				title: "Fest, flüssig und gasförmig im Modell",
				text: "Im *Eis* (fest) schwingen die Teilchen an festen Plätzen → feste Form. Im *flüssigen Wasser* liegen sie nah beieinander und sind verschiebbar → passt sich dem Glas an. Im *Wasserdampf* (gasförmig) sind sie weit auseinander und bewegen sich frei.",
				look: "2",
				chips: [
					[
						c("cold", "fest: geordnet", "feste Form"),
						c("safe", "flüssig: verschiebbar", "Glasform"),
						c("heat", "gasförmig: weit & frei", "füllt Raum"),
					],
				],
			},
			{
				title: "Temperatur = Bewegung, nicht Teilchengröße",
				text: "Beim Erwärmen *nimmt die Bewegung der Teilchen im Mittel zu*; Anordnung und Abstände ändern sich. Ganz wichtig: *Die Wasserteilchen selbst werden nicht größer* und bleiben dieselben Teilchen!",
				look: "3",
				chips: [
					[
						c("heat", "wärmer → schneller", "mehr Bewegung"),
						c("tool", "Kugelgröße gleich!", "kein Aufblähen"),
					],
				],
			},
			{
				title: "Was bei 0 °C vorliegen kann",
				text: "Bei genau *0 °C* können *festes Eis* und *flüssiges Wasser* nebeneinander vorkommen. Die Temperatur 0 °C allein verrät also nicht, wie groß der Eis- und wie groß der Wasseranteil ist.",
				look: "1",
				chips: [
					[
						c("cold", "0 °C: Eis + Wasser", "beides möglich"),
						c("matter", "Temperatur allein", "nennt keine Anteile"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welcher Aggregatzustand passt?",
				"Ordne die vier Beschreibungen dem richtigen Zustand zu.",
				[
					["fest", "Fest", "cold"],
					["fl", "Flüssig", "safe"],
					["gas", "Gasförmig", "heat"],
				],
				[
					["Teilchen schwingen geordnet an festen Plätzen; eigene Form.", "fest", "Feste Plätze und eigene Form kennzeichnen den festen Zustand."],
					["Teilchen liegen eng, rutschen aber frei aneinander vorbei.", "fl", "Nah beieinander und verschiebbar: Das ist flüssig."],
					["Teilchen liegen weit auseinander und bewegen sich frei durch den Raum.", "gas", "Große Abstände und freie Bewegung kennzeichnen Gas."],
					["Ein Eiswürfel behält außerhalb des Bechers zunächst seine Würfelform.", "fest", "Eigene Form ohne Gefäß = fest."],
				],
				"Alle drei Zustände sicher eingeordnet!",
			),
			mark(
				"notes",
				"Fehlerhafte Bildunterschriften finden",
				"Tippe die zwei FALSCHEN Behauptungen über das Teilchenmodell an.",
				[
					["Beim Erwärmen werden die einzelnen Wasserteilchen doppelt so groß.", "Treffer! Teilchen werden nicht größer – sie bewegen sich im Mittel schneller.", true],
					["Im Wasserdampf sind die Abstände zwischen den Teilchen viel größer als im Eis.", "Das stimmt! Suche nach Fehlern."],
					["Bei genau 0 °C muss immer alles komplett gefroren sein.", "Treffer! Bei 0 °C können Eis und flüssiges Wasser zugleich vorliegen.", true],
					["In flüssigem Wasser bleiben es dieselben Wasserteilchen wie im Eis.", "Das stimmt! Zustandswechsel verändern nicht die Stoffart."],
				],
				"Beide Modellfehler sofort entlarvt!",
			),
			talk(
				"Kugeln im Plakat korrigieren",
				"Jonas hat im heißen Wasser doppelt so große Kugeln gemalt wie im kalten.",
				"jonas",
				"nele",
				[
					[
						"Schau mal: „Wärme vergrößert die Moleküle“ – darum sind die Kugeln rechts doppelt so groß!",
						[
							["Zeichne alle Kugeln gleich groß – beim Erwärmen steigt ihre Bewegung, nicht ihre Größe.", "", true],
							["Mach die Kugeln im Eis lieber unsichtbar, weil sich dort nichts bewegt.", "Auch im Eis schwingen die Teilchen an ihren Plätzen."],
							["Schreib dazu, dass beim Schmelzen neue Teilchenarten entstehen.", "Es bleiben dieselben Wasserteilchen."],
						],
					],
					[
						"Wie zeige ich dann im Bild, dass das Wasser wärmer ist?",
						[
							["Mit längeren Bewegungspfeilen und bei Dampf mit größeren Abständen.", "", true],
							["Indem ich doppelt so viele verschiedene Farben für die Kugeln male.", "Gleiche Stoffart bleibt bei einer einheitlichen Farbe."],
							["Gar nicht, Temperatur hat im Teilchenmodell keine Bedeutung.", "Temperatur hängt direkt mit der Teilchenbewegung zusammen."],
						],
					],
				],
				"Klar! Gleiche Kugelgröße, aber mehr Bewegung.",
				"Perfekte Modellkritik!",
			),
		],
		tip: "Vergleiche Bewegung und Größe der Kugeln beim Schieben des Temperaturreglers.",
		slips: [
			"Die Wasserteilchen wachsen beim Erwärmen nicht – sie bleiben gleich groß und bewegen sich schneller.",
			"Höhere Temperatur bedeutet im Mittel schnellere Bewegung, nicht langsamere!",
		],
		practice: [
			choice(
				"p1",
				"Wie sind die Wasserteilchen im Wasserdampf (gasförmig) verteilt?",
				"Sie liegen weit auseinander und bewegen sich frei.",
				[
					["Sie sitzen starr und dicht geordnet an festen Plätzen.", "Das beschreibt Eis (fest), nicht Wasserdampf."],
					["Sie kleben als schwerer Tropfen am Boden.", "Gasteilchen verteilen sich frei im ganzen verfügbaren Raum."],
				],
				"Im *gasförmigen* Zustand liegen die Wasserteilchen weit auseinander und bewegen sich frei.",
				"Überlege: Wie bewegen sich Wasserteilchen oberhalb des Siedepunkts bei 110 °C?",
			),
			choice(
				"p2",
				"Ein Thermometer in einem Becher zeigt genau 0 °C. Was kann im Becher sein?",
				"Festes Eis und flüssiges Wasser zugleich.",
				[
					["Nur festes Eis ohne flüssiges Wasser.", "Bei 0 °C können Eis und Wasser nebeneinander existieren."],
					["Heißer Wasserdampf bei vollem Sieden.", "Reines Wasser siedet bei normalem Luftdruck erst bei ungefähr 100 °C."],
				],
				"Bei *0 °C* können festes Eis und flüssiges Wasser gleichzeitig vorliegen; die Temperatur allein nennt nicht die Anteile.",
				"Denke an eine Schüssel mit schmelzenden Eiswürfeln in Wasser.",
			),
			tap(
				"p3",
				"Tippe beide Aussagen an, die beim Erwärmen von Wasser stimmen.",
				[
					"Die Teilchen bewegen sich im Mittel schneller",
					"Jedes einzelne Wasserteilchen wird größer",
					"Die Wasserteilchen bleiben derselbe Stoff",
					"Beim Schmelzen zerfallen H₂O-Teilchen in andere Stoffe",
				],
				[0, 2],
				"Beim Erwärmen steigt die mittlere Bewegung; Größe und Art der Wasserteilchen bleiben gleich.",
				"Prüfe: Was verändert sich wirklich – und was bleibt unverändert?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Warum behält ein Eiswürfel auf dem Teller erst einmal seine Form, flüssiges Wasser aber nicht?",
				"Eis-Teilchen haben feste Plätze, Wasser-Teilchen gleiten aneinander vorbei.",
				[
					["Weil Eis schwerere und größere Wasserteilchen enthält als flüssiges Wasser.", "Die einzelnen Wasserteilchen sind in Eis und Wasser gleich."],
					["Weil im flüssigen Wasser gar keine Anziehung mehr zwischen den Teilchen wirkt.", "Auch in flüssigem Wasser ziehen die Teilchen einander an – sie bleiben eng zusammen."],
				],
				"Feste Plätze ergeben eine *eigene Form* (fest); verschiebbare Teilchen passen sich dem Gefäß an (flüssig).",
			),
			bonusChoice(
				"b2",
				"In zwei Bechern zeigt das Thermometer jeweils 0 °C: Becher A hat viel Eis und wenig Wasser, Becher B fast nur Wasser. Welche Aussage stimmt?",
				"Die Temperatur allein nennt nicht die Anteile von Eis und Wasser.",
				[
					["Eines der beiden Thermometer muss defekt sein, weil 0 °C nur einen Zustand erlaubt.", "Am Schmelzpunkt können fest und flüssig in beliebigen Anteilen nebeneinander vorliegen."],
					["In Becher B sind die Wasserteilchen größer als in Becher A.", "Die Teilchengröße ist in beiden Bechern gleich."],
				],
				"Bei *0 °C* sind verschiedene Mischungsverhältnisse aus Eis und flüssigem Wasser möglich.",
			),
		],
		jobs: [
			"Vergleiche die Teilchenanordnung von Eis, flüssigem Wasser und Wasserdampf und erkläre damit die Form von Eiswürfel und Wasser im Glas.",
			"Extra: Eine Zeichnung zeigt in heißem Wasser doppelt so große Kugeln wie in kaltem mit der Unterschrift „Wärme vergrößert die Moleküle“. Verbessere Zeichnung und Erklärung.",
		],
		starts: [
			"Im Eis schwingen die Teilchen …, im flüssigen Wasser …, im Wasserdampf …",
			"Ein Eiswürfel behält seine Form, weil …",
		],
		topic: "Eis, Wasser und Dampf im Teilchenmodell",
		note: "Bewegung und Abstand ändern sich, die Teilchen bleiben gleich.",
	},
	{
		id: "c6-zustandswechsel",
		picture: phaseChangeScene,
		finalLook: "3",
		hook: "Vier Übergänge, unsichtbarer Dampf und eine kalte Flasche: Tippe die Stationen an!",
		found:
			"Bei jedem Zustandswechsel bleibt *Wasser Wasser* – *Wasserdampf* ist unsichtbar, *Nebel* sind kleine Tröpfchen.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Die 4 Übergänge",
					say: "Schmelzen & Verdampfen brauchen Wärme; Erstarren & Kondensieren geben Wärme ab.",
				},
				{
					text: "Topf & Nebelwolke",
					say: "Über dem Topf siehst du winzige flüssige Tröpfchen (Nebel) – echter Wasserdampf ist unsichtbar!",
				},
				{
					text: "Kalte Flasche",
					say: "Die Flasche ist dicht! Unsichtbarer Wasserdampf aus der Luft kondensiert außen zu Tropfen.",
				},
			],
		},
		pieces: [
			{
				title: "Die vier Zustandswechsel",
				text: "*Schmelzen* (fest → flüssig) und *Verdampfen* (flüssig → gasförmig) brauchen Wärme. *Erstarren* (flüssig → fest) und *Kondensieren* (gasförmig → flüssig) laufen beim Abkühlen ab. Dabei bleibt Wasser immer Wasser.",
				look: "1",
				chips: [
					[
						c("heat", "Schmelzen / Verdampfen", "Wärme zu"),
						c("cold", "Erstarren / Kondensieren", "Wärme ab"),
					],
				],
			},
			{
				title: "Unsichtbarer Dampf vs. sichtbarer Nebel",
				text: "Echter *Wasserdampf* (gasförmig) ist *unsichtbar*. Die weiße Wolke über einem Kochtopf besteht bereits aus winzigen *flüssigen Wassertröpfchen* (Nebel), die wieder kondensiert sind.",
				look: "2",
				chips: [
					[
						c("heat", "Wasserdampf", "unsichtbar (gasförmig)"),
						c("cold", "Nebelwolke", "flüssige Tröpfchen"),
					],
				],
			},
			{
				title: "Verdunsten und Kondensieren im Alltag",
				text: "Nasse Wäsche trocknet auch bei 20 °C: Wasser *verdunstet* an der Oberfläche schon *unterhalb des Siedepunkts*. An einer kalten, geschlossenen Flasche *kondensiert* Wasserdampf aus der Luft zu Tröpfchen.",
				look: "3",
				chips: [
					[
						c("safe", "Verdunsten", "auch < 100 °C"),
						c("cold", "kalte Flasche", "Dampf aus Luft kondensiert"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welcher Zustandswechsel passt?",
				"Ordne jedes Alltagsbeispiel genau zu.",
				[
					["schm", "Schmelzen", "heat"],
					["erst", "Erstarren", "cold"],
					["verd", "Verdampfen", "matter"],
					["kond", "Kondensieren", "safe"],
				],
				[
					["Eiswürfel im Glas werden flüssig.", "schm", "Fest zu flüssig heißt Schmelzen."],
					["Im Gefrierfach wird Wasser zu Eis.", "erst", "Flüssig zu fest heißt Erstarren."],
					["Beim Kochen geht flüssiges Wasser in unsichtbares Gas über.", "verd", "Flüssig zu gasförmig heißt Verdampfen."],
					["Der Badspiegel beschlägt nach dem heißen Duschen.", "kond", "Gasförmiges Wasser aus der Luft wird wieder flüssig: Kondensieren."],
				],
				"Alle vier Übergänge sitzen!",
			),
			mark(
				"notes",
				"Was stimmt über Dampf und Verdunsten?",
				"Tippe die zwei RICHTIGEN Aussagen an.",
				[
					["Die sichtbare weiße Wolke über dem Topf besteht aus winzigen flüssigen Tröpfchen.", "Stimmt! Das ist Nebel aus kondensierten Tröpfchen.", true],
					["Wäsche kann nur trocknen, wenn die Luft mindestens 100 °C heiß ist.", "Nein, Wasser verdunstet an der Oberfläche schon weit unter 100 °C."],
					["Reiner gasförmiger Wasserdampf ist für unsere Augen unsichtbar.", "Genau! Erst wenn er zu Tröpfchen kondensiert, sehen wir Nebel.", true],
					["Beim Kondensieren verwandelt sich Luft in völlig neues Wasser.", "Nein, das Wasser war bereits als unsichtbarer Dampf in der Luft."],
				],
				"Dampf, Nebel und Verdunsten glasklar getrennt!",
			),
			talk(
				"Mythos über Topf und Wäscheleine",
				"Timo glaubt, die weiße Wolke sei Wasserdampf und Wäsche brauche 100 °C zum Trocknen.",
				"timo",
				"tarek",
				[
					[
						"Schau über dem Kochtopf – da sieht man richtig gut den weißen Wasserdampf!",
						[
							["Das Weiße sind kleine flüssige Tröpfchen; echter Wasserdampf ist unsichtbar.", "", true],
							["Ja, Wasserdampf ist immer weiß wie Watte.", "Gasförmiges Wasser ist unsichtbar; weiß erscheint erst Nebel aus Tröpfchen."],
							["Nein, das ist Rauch vom Kochtopf.", "Es sind winzige Wassertröpfchen, kein Rauch."],
						],
					],
					[
						"Und warum wird dann unsere nasse Wäsche bei 20 °C auf der Leine trocken?",
						[
							["Weil Wasser an der Oberfläche auch unter 100 °C verdunstet.", "", true],
							["Weil die Wäsche heimlich 100 °C heiß wird.", "Zum Verdunsten an der Oberfläche ist kein Sieden nötig."],
							["Weil das Wasser einfach verschwindet und nicht mehr existiert.", "Die Wasserteilchen wechseln nur in die Luft – sie verschwinden nicht."],
						],
					],
				],
				"Jetzt ergibt das Bild mit der kalten Flasche auch total Sinn!",
				"Klasse erklärt!",
			),
		],
		tip: "Die Flasche ist fest verschlossen – woher kann das Wasser außen also nur kommen?",
		slips: [
			"Durch eine unbeschädigte, geschlossene Flaschenwand dringt kein Wasser nach außen.",
			"Kälte erzeugt kein neues Wasser aus dem Nichts – es braucht bereits Wasserdampf in der Umgebungsluft.",
		],
		practice: [
			choice(
				"p1",
				"Was geschieht beim Kondensieren?",
				"Gasförmiges Wasser wird flüssig.",
				[
					["Festes Eis verwandelt sich ohne Zwischenschritt in trockene Luft.", "Kondensieren ist der Übergang von gasförmig zu flüssig."],
					["Flüssiges Wasser zerfällt durch Wärme in zwei verschiedene Gase.", "Kondensieren kühlt Dampf ab und verändert den Stoff Wasser nicht."],
				],
				"*Kondensieren* bedeutet: gasförmiger Wasserdampf wird wieder flüssig.",
				"Denke an den beschlagenen Spiegel oder die kalte Flasche.",
			),
			choice(
				"p2",
				"Besteht die sichtbare weiße Wolke über einem kochenden Topf aus echtem Wasserdampf?",
				"Nein, sie besteht aus winzigen flüssigen Wassertröpfchen.",
				[
					["Ja, denn gasförmiger Wasserdampf ist immer strahlend weiß.", "Gasförmiger Wasserdampf ist unsichtbar."],
					["Nein, es sind winzige Eiskristalle aus der heißen Küche.", "Direkt über kochendem Wasser bilden sich flüssige Tröpfchen, kein Eis."],
				],
				"Sichtbarer Nebel besteht aus *flüssigen Wassertröpfchen*; echter *Wasserdampf* ist unsichtbar.",
				"Unterscheide unsichtbares Gas und sichtbaren Nebel.",
			),
			type(
				"p3",
				"Wie nennt man den Übergang, wenn Wasser an der Oberfläche auch bei 20 °C langsam in die Luft übergeht?",
				["Verdunsten", "Verdunstung"],
				"Auch weit unter 100 °C geht Wasser an der Oberfläche in Dampf über – man nennt das *Verdunsten*.",
				"Gesucht ist das Fachwort für langsames Trocknen unterhalb des Siedepunkts (V…).",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Direkt über der Tülle eines kochenden Wasserkochers ist eine kleine durchsichtige Lücke, erst 2 cm weiter oben beginnt die weiße Wolke. Warum?",
				"Erst unsichtbarer Dampf, der weiter außen zu Nebel kondensiert.",
				[
					["An der Tülle tritt erst weiter oben Wasser aus.", "Das Wasser strömt direkt aus der Tülle – dort aber noch als unsichtbares Gas."],
					["Die weiße Wolke entsteht nur, weil der Wasserkocher Staub aus dem Raum ansaugt.", "Es kondensiert der austretende Wasserdampf zu sichtbaren Wassertröpfchen."],
				],
				"In der Lücke ist heißer, *unsichtbarer Wasserdampf*; weiter außen kühlt er ab und *kondensiert* zu sichtbaren Tröpfchen.",
			),
			bonusChoice(
				"b2",
				"In einem völlig trockenen Messraum ohne Luftfeuchtigkeit steht eine eiskalte, verschlossene Wasserflasche. Beschlägt sie außen?",
				"Nein, weil kein Wasserdampf in der Luft ist.",
				[
					["Ja, denn Kälte erzeugt immer außen Wassertropfen auf Glas.", "Ohne Wasserdampf in der Luft kann nichts kondensieren."],
					["Ja, weil das Wasser aus dem Inneren durch das geschlossene Glas wandert.", "Eine intakte Flasche lässt kein Wasser nach außen durch."],
				],
				"Für *Kondensation* an einer kalten Fläche muss Wasserdampf in der umgebenden Luft vorhanden sein.",
			),
		],
		jobs: [
			"Beschreibe die vier Zustandswechsel mit Ausgangs- und Endzustand und erkläre die Tröpfchen an einer kalten, geschlossenen Flasche.",
			"Extra: Ein Kind sagt: „Über dem Topf sehe ich Wasserdampf, und Wäsche trocknet nur bei 100 °C.“ Korrigiere beide Aussagen mit dem Teilchenmodell.",
		],
		starts: [
			"Die vier Zustandswechsel sind …",
			"An einer kalten Flasche entstehen außen Tropfen, weil …",
		],
		topic: "Schmelzen, Erstarren, Verdampfen, Kondensieren",
		note: "Wasserdampf ist unsichtbar; Nebel sind flüssige Tröpfchen.",
	},
];
