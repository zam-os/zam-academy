// LB 2.2 — Lebensraum Gewässer (Bestimmen, Mikroskop/Zelle, Fische, Nahrungsnetz, Gewässerschutz).
import {
	aquaticKeyScene,
	aquaticWebScene,
	fishScene,
	habitatScene,
	microscopeScene,
} from "../scenes/s3-aquatic";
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
	spot,
	talk,
	tap,
	tune,
	type,
} from "./make";

export const AQUATIC_LESSONS: StudioLesson[] = [
	{
		id: "nt6-gewaesser-bestimmen",
		picture: aquaticKeyScene,
		finalLook: "1",
		hook: "Im Bach leben ganz verschiedene Kleintiere. Tippe sie der Reihe nach an und vergleiche ihre Merkmale!",
		found:
			"Bestimme immer über *mehrere Merkmale* – und beurteile die Gewässergüte nie nach einem einzigen Fund!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Steinfliegenlarve",
					say: "6 Beine und 2 Schwanzfäden – kommt oft in sauberen, sauerstoffreichen Bächen vor.",
					at: [164, 224, 68, 76],
				},
				{
					text: "Eintagsfliegenlarve",
					say: "6 Beine und 3 Schwanzfäden – zusammen mit weiteren Funden hilft sie beim Einschätzen.",
					at: [412, 224, 68, 76],
				},
				{
					text: "Rote Zuckmückenlarve",
					say: "Keine Beine, wurmartig – verträgt auch stärkere Belastungen. Zeiger ersetzen nie eine Trinkwasserprüfung!",
					at: [652, 232, 64, 72],
				},
			],
		},
		pieces: [
			{
				title: "Mit mehreren Merkmalen bestimmen",
				text: "Eine Bestimmungshilfe fragt Schritt für Schritt *mehrere sichtbare Merkmale* ab – zum Beispiel *Beine*, Körperform und Zahl der *Schwanzfäden* (Steinfliegenlarve: 2; Eintagsfliegenlarve: 3; Zuckmückenlarve: keine Beine).",
				look: "0",
				chips: [
					[
						c("safe", "Beine & Schwanzfäden", "sichtbare Merkmale"),
						c("tool", "Bestimmungsschlüssel", "Schritt für Schritt"),
					],
				],
			},
			{
				title: "Ein einzelner Fund ist kein Beweis",
				text: "*Zeigerorganismen* geben Hinweise auf Sauerstoffgehalt und Belastung. Ein einzelnes Tier kann aber zufällig eingespült sein – erst *mehrere Funde* und *Standortbedingungen* (Strömung, Untergrund) stützen eine Einschätzung.",
				look: "1",
				chips: [
					[
						c("cold", "mehrere Zeiger", "sicherer"),
						c("matter", "Standort prüfen", "Strömung, Grund"),
					],
				],
			},
			{
				title: "Gewässergüte ≠ Trinkwasserprüfung",
				text: "Selbst wenn viele empfindliche Zeigertiere im klaren Bach leben, gilt: *Ökologische Zeiger ersetzen keine Trinkwasseruntersuchung*! Unsichtbare Keime und Stoffe prüft nur ein Labor.",
				look: "3",
				chips: [
					[c("heat", "Zeigerorganismen ≠ Trinkwasserprüfung", "wichtige Grenze")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Merkmal oder Vorsicht beim Schluss?",
				"Ordne die vier Sätze richtig zu.",
				[
					["merk", "Merkmal", "safe"],
					["vor", "Vorsicht beim Schluss", "heat"],
				],
				[
					["Die Larve hat sechs Beine und genau zwei Schwanzfäden.", "merk", "Beinzahl und Schwanzfäden sind sichtbare Bestimmungsmerkmale."],
					["Der wurmartige Körper besitzt keine gegliederten Beine.", "merk", "Das beschreibt ein äußeres Merkmal zum Bestimmen."],
					["Ein einzelnes gefundenes Tier beweist noch nicht die Güte des ganzen Bachs.", "vor", "Das nennt eine wichtige Grenze für vorsichtige Schlüsse."],
					["Viele Zeigerarten im klaren Bach machen ihn nicht automatisch trinkbar.", "vor", "Ökologische Einschätzung ersetzt keine Trinkwasseruntersuchung."],
				],
				"Bestimmung und vorsichtiges Folgern sauber getrennt!",
			),
			spot(
				"Tiere nach Merkmalen finden",
				"Tippe im Bach jeweils das gesuchte Kleintier an.",
				"0",
				[
					["stein", 164, 224, "Larve links mit 2 Schwanzfäden", 74, 78],
					["ein", 412, 224, "Larve in der Mitte mit 3 Schwanzfäden", 74, 78],
					["zuck", 652, 232, "Rote Larve rechts ohne Beine", 72, 74],
				],
				[
					["Tippe das Tier ohne Beine an (Zuckmückenlarve).", "zuck", "Rechts liegt die rote, beinlose Zuckmückenlarve."],
					["Tippe die Larve mit genau 3 Schwanzfäden an.", "ein", "In der Mitte trägt die Eintagsfliegenlarve 3 Schwanzfäden."],
					["Tippe die Steinfliegenlarve mit 6 Beinen und 2 Schwanzfäden an.", "stein", "Links hat die Steinfliegenlarve genau 2 Schwanzfäden."],
				],
				"Alle drei Larven sicher bestimmt!",
			),
			talk(
				"Zwei klare Bachstellen vergleichen",
				"Ben findet an Bachstelle A eine Steinfliegenlarve und an Stelle B nur Zuckmückenlarven.",
				"ben",
				"nele",
				[
					[
						"Beide Stellen sind klar – an Stelle A habe ich eine Steinfliegenlarve gefunden, also kann ich da trinken!",
						[
							["Halt! Ökologische Zeiger ersetzen keine Trinkwasserprüfung, und ein Fund allein reicht nie.", "", true],
							["Ja, Steinfliegenlarven bedeuten automatisch geprüftes Trinkwasser.", "Zeigerorganismen prüfen nicht auf menschliche Krankheitserreger."],
							["Dann sind Stelle A und Stelle B genau gleich, weil beide klar sind.", "Unterschiedliche Funde sind ein Hinweis, den man mit weiteren Proben prüft."],
						],
					],
					[
						"Wie planen wir einen sauberen Vergleich zwischen Stelle A und B?",
						[
							["An beiden Stellen mehrere Proben nehmen und auch Strömung sowie Untergrund notieren.", "", true],
							["Nur die Stelle mit den buntesten Tieren aufschreiben.", "Ein fairer Vergleich dokumentiert alle Funde und Standortbedingungen."],
							["Ein einziges Tier zählen und den Fundort weglassen.", "Gerade Fundort und mehrere Funde sind für das Urteil nötig."],
						],
					],
				],
				"Super Plan – so bleibt unser Vergleich sauber und vorsichtig!",
				"Fachlich stark geplant!",
			),
		],
		tip: "Kann ein einziges Tier zufällig an eine Stelle geschwemmt worden sein?",
		slips: [
			"Eine einzige empfindliche Art kann zufällig dort sein – erst mehrere Funde zeigen ein verlässliches Bild.",
			"Der Fundort (Strömung, Schatten, Untergrund) beeinflusst stark, welche Tiere dort überhaupt vorkommen.",
		],
		practice: [
			choice(
				"p1",
				"Wie gehst du beim Bestimmen eines unbekannten Kleintiers am Bach vor?",
				"Du vergleichst mehrere sichtbare Merkmale wie Beine und Schwanzfäden.",
				[
					["Du rätst den Namen allein nach der Farbe des Wassers.", "Bestimmt wird über konkrete Körpermerkmale des Lebewesens."],
					["Du nimmst automatisch den Namen der seltensten Art aus dem Buch.", "Eine Bestimmung folgt systematisch den beobachteten Merkmalen."],
				],
				"Du vergleichst *mehrere sichtbare Merkmale* (z. B. Beine, Schwanzfäden, Körperbau) mithilfe einer Bestimmungshilfe.",
				"Denke an Körpermerkmale wie Schwanzfäden und Beinzahl – und ob ein einzelnes Tier ausreicht.",
			),
			choice(
				"p2",
				"An einer Bachstelle wurden viele empfindliche Zeigertiere bestimmt. Darf das Wasser deshalb als Trinkwasser freigegeben werden?",
				"Nein, ökologische Zeiger ersetzen keine Trinkwasseruntersuchung.",
				[
					["Ja, empfindliche Larven schließen alle Keime sicher aus.", "Zeigertiere ersetzen keine hygienische und chemische Trinkwasserprüfung."],
					["Ja, sobald das Bachwasser klar im Glas aussieht.", "Weder Klarheit noch Zeigerarten ersetzen eine Trinkwasserprüfung."],
				],
				"*Ökologische Zeiger* schätzen die Lebensbedingungen im Gewässer ein – sie ersetzen *keine Trinkwasseruntersuchung*.",
				"Prüfen Bachlarven auf unsichtbare Krankheitserreger für den Menschen?",
			),
			tap(
				"p3",
				"Tippe beide Angaben an, die zusammen mit einem Zeigerfund für eine faire Güteabschätzung wichtig sind.",
				[
					"weitere Funde an derselben Stelle",
					"Standortbedingungen wie Strömung und Untergrund",
					"die Farbe der Gummistiefel",
					"eine einzige geratene Tierart ohne Beleg",
				],
				[0, 1],
				"*Weitere Funde* und *Standortbedingungen* schützen vor falschen Schlüssen aus einem Zufallsfund.",
				"Welche zwei Punkte machen deine Einschätzung im Bach verlässlicher?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Eine Gruppe findet eine Larve mit 6 Beinen und 3 Schwanzfäden. Welche der hier gezeigten Gruppen passt?",
				"Eintagsfliegenlarve.",
				[
					["Steinfliegenlarve mit genau zwei Schwanzfäden.", "Steinfliegenlarven haben zwei Schwanzfäden, nicht drei."],
					["Rote Zuckmückenlarve ohne gegliederte Beine.", "Zuckmückenlarven sind beinlos und wurmartig."],
				],
				"Sechs Beine und *drei Schwanzfäden* passen zur gezeigten *Eintagsfliegenlarve*.",
			),
			bonusChoice(
				"b2",
				"Ein schnell fließender, steiniger Bachabschnitt hat andere Tiere als ein ruhiger, schlammiger Abschnitt direkt daneben. Was bedeutet das für eine Gütebewertung?",
				"Standortbedingungen mitprüfen, bevor man Belastung vermutet.",
				[
					["Der schlammige Abschnitt ist sicher giftig.", "Auch natürliche Unterschiede bei Strömung und Untergrund prägen die Arten."],
					["Zeigerorganismen sind grundsätzlich nutzlos und dürfen nie verwendet werden.", "Zusammen mit Standortdaten und mehreren Funden liefern sie wertvolle Hinweise."],
				],
				"Unterschiedliche *Standortbedingungen* (Strömung, Untergrund) beeinflussen die Artenliste neben der Wasserqualität.",
			),
		],
		jobs: [
			"Beschreibe, wie du eine gezeichnete Larve bestimmst und was du aus ihrem Fund vorsichtig folgern kannst.",
			"Extra: Zwei Bachstellen haben verschiedene Kleintiere, aber beide sind klar. Plane einen begründeten Vergleich ohne eine Trinkwasserfreigabe auszusprechen.",
		],
		starts: [
			"Zum Bestimmen prüfe ich mehrere Merkmale wie …",
			"Aus einem einzelnen Fund folgere ich vorsichtig, dass …",
		],
		topic: "Gewässertiere bestimmen und Güte vorsichtig einschätzen",
		note: "Mehrere Merkmale & Funde · kein Trinkwasserbeweis.",
	},
	{
		id: "nt6-mikroskop-zelle",
		picture: microscopeScene,
		finalLook: "o2 s1",
		hook: "Wähle Präparat und Objektiv am Mikroskop – entdecke Einzeller und Mehrzeller!",
		found:
			"*Zellen* sind die Grundbaueinheiten aller Lebewesen – Gesamtvergrößerung = *Okular × Objektiv*!",
		explore: {
			kind: "tune",
			controls: [
				{ id: "o", label: "Objektiv (Okular 10×)", stops: ["4× (40×)", "10× (100×)", "40× (400×)"] },
				{ id: "s", label: "Präparat", stops: ["Pantoffeltierchen", "Wasserpest"] },
			],
			start: [0, 0],
			read: ([o, s]) =>
				`${s === 0 ? "Pantoffeltierchen (Einzeller, 1 Zelle)" : "Wasserpest (Mehrzeller, viele Zellen)"} bei ${[40, 100, 400][o]}× Vergrößerung.`,
			goal: ([o, s]) => o === 2 && s === 1,
		},
		pieces: [
			{
				title: "Grundbaueinheit Zelle: drei Bauteile",
				text: "Alle Lebewesen bestehen aus *Zellen*. Im Grundbauplan findest du *Zellmembran* (Grenze nach außen), *Zellplasma* (Zellinneres) und *Zellkern* (Steuerzentrale). Pflanzenzellen wie die Wasserpest haben zusätzlich eine feste *Zellwand* und grüne Chloroplasten.",
				look: "o2 s1",
				chips: [
					[
						c("safe", "Zellmembran", "Hülle"),
						c("cold", "Zellplasma", "Füllung"),
						c("body", "Zellkern", "Steuerung"),
					],
				],
			},
			{
				title: "Einzeller und Mehrzeller vergleichen",
				text: "Ein *Einzeller* wie das *Pantoffeltierchen* besteht aus nur *einer einzigen Zelle*, die alle Lebensaufgaben meistert. Ein *Mehrzeller* wie die *Wasserpest* besteht aus *vielen Zellen* im Verband.",
				look: "o2 s0",
				chips: [
					[
						c("cold", "Pantoffeltierchen", "Einzeller (1 Zelle)"),
						c("safe", "Wasserpest", "Mehrzeller (viele Zellen)"),
					],
				],
			},
			{
				title: "Klein starten – und ehrlich zeichnen",
				text: "Am Mikroskop beginnst du immer mit der *kleinsten Vergrößerung* (Gesamtvergrößerung = *Okular × Objektiv*). Im ungefärbten echten Präparat sind *nicht alle Modellmerkmale* sichtbar – zeichne nur, was du wirklich erkennst!",
				look: "o0 s1",
				chips: [
					[
						c("tool", "Okular × Objektiv", "Gesamtvergrößerung"),
						c("matter", "Modell ≠ jedes Präparat", "ehrlich zeichnen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welcher Zellbaustein ist gemeint?",
				"Ordne jede Beschreibung dem passenden Grundbaustein zu.",
				[
					["mem", "Zellmembran", "safe"],
					["pla", "Zellplasma", "cold"],
					["ker", "Zellkern", "body"],
				],
				[
					["Umgibt die Zelle als dünne äußere Abgrenzung.", "mem", "Die Zellmembran grenzt die Zelle nach außen ab."],
					["Füllt das Innere der Zelle wie eine zähflüssige Grundmasse aus.", "pla", "Das ist das Zellplasma."],
					["Steuert wichtige Vorgänge und enthält die Erbinformation.", "ker", "Diese Aufgabe übernimmt der Zellkern."],
					["Liegt in beiden gezeigten Beispielen (Ein- und Mehrzeller) im Zellinneren.", "pla", "Zellplasma füllt das Innere tierischer wie pflanzlicher Zellen."],
				],
				"Grundbauplan der Zelle sitzt!",
			),
			tune(
				"Mikroskop gezielt einstellen",
				"Stelle Präparat und Objektiv genau nach Auftrag ein.",
				[
					{ id: "o", label: "Objektiv (Okular 10×)", stops: ["4× (40×)", "10× (100×)", "40× (400×)"] },
					{ id: "s", label: "Präparat", stops: ["Pantoffeltierchen", "Wasserpest"] },
				],
				[0, 0],
				([o, s]) =>
					`${s === 0 ? "Einzeller" : "Mehrzeller"} · Gesamtvergrößerung ${[40, 100, 400][o]}×`,
				[
					[
						"Zeige den Mehrzeller (Wasserpest) mit 100-facher Gesamtvergrößerung.",
						([o, s]) => o === 1 && s === 1,
						"Wähle Wasserpest und das 10×-Objektiv (10 × 10 = 100×).",
					],
					[
						"Zeige den Einzeller (Pantoffeltierchen) mit 400-facher Gesamtvergrößerung.",
						([o, s]) => o === 2 && s === 0,
						"Wähle Pantoffeltierchen und das 40×-Objektiv (10 × 40 = 400×).",
					],
				],
				"Beide Einstellungen im Blickfeld perfekt getroffen!",
			),
			talk(
				"Unsichtbaren Zellkern dazuzeichnen?",
				"Mila konnte im ungefärbten Wasserpest-Blatt den Zellkern nicht erkennen, hat ihn aber trotzdem dick eingezeichnet.",
				"mila",
				"nele",
				[
					[
						"Im Schulbuch hat jede Zelle einen dicken Kern, darum habe ich ihn einfach kräftig dazugemalt!",
						[
							["Zeichne nur, was du wirklich siehst – nicht alle Modellmerkmale sind ungefärbt erkennbar.", "", true],
							["Super, eine Zeichnung muss immer genauso aussehen wie das Lehrbuchmodell.", "Eine Beobachtungszeichnung dokumentiert das echte Präparat, nicht das Buchbild."],
							["Dann hatte deine Wasserpest-Zelle gar keinen Zellkern.", "Der Kern ist da, aber ungefärbt im Lichtmikroskop oft kaum sichtbar."],
						],
					],
					[
						"Und mit welcher Vergrößerung starte ich beim nächsten Präparat?",
						[
							["Immer mit der kleinsten (z. B. 4×-Objektiv), damit du das Objekt sicher findest.", "", true],
							["Sofort mit 40×, um Zeit zu sparen.", "Bei hoher Vergrößerung ist das Bildfeld winzig und man stößt leicht an den Objektträger."],
							["Ganz ohne Objektiv nur durch das leere Rohr.", "Ohne Objektiv vergrößert das Mikroskop das Präparat nicht richtig."],
						],
					],
				],
				"Alles klar – erst klein einstellen und ehrlich abzeichnen!",
				"Wie echte Naturwissenschaftlerinnen!",
			),
		],
		tip: "Rechne Okular-Vergrößerung MAL Objektiv-Vergrößerung – nicht plus!",
		slips: [
			"Du hast 10 + 4 addiert – beim Mikroskop werden die Vergrößerungen aber multipliziert!",
			"Das berücksichtigt nur das Objektiv und lässt das zehnfache Okular weg.",
		],
		practice: [
			choice(
				"p1",
				"Welche drei Grundbausteine gehören zum betrachteten Grundbauplan jeder Zelle?",
				"Zellmembran, Zellplasma und Zellkern.",
				[
					["Wurzel, Stängel und Blattgrün einer ganzen Wasserpflanze.", "Das sind Organe einer Pflanze, keine Zellbausteine."],
					["Kiemen, Schwimmblase und Flossen.", "Das sind Körperteile eines Fisches, keine Bestandteile einer Zelle."],
				],
				"Zum Grundbauplan gehören *Zellmembran*, *Zellplasma* und *Zellkern*.",
				"Überlege: Welche drei Grundbestandteile gehören zu jeder tierischen und pflanzlichen Zelle?",
			),
			choice(
				"p2",
				"Worin unterscheiden sich Einzeller und Mehrzeller?",
				"Ein Einzeller besteht aus einer Zelle, ein Mehrzeller aus vielen Zellen.",
				[
					["Einzeller haben immer genau einen Zellkern, Mehrzeller gar keinen.", "Auch Mehrzeller-Zellen besitzen Zellkerne."],
					["Einzeller leben ausschließlich an Land, Mehrzeller nur im Wasser.", "Beide gibt es im Wasser wie an Land – die Zellzahl unterscheidet sie."],
				],
				"Ein *Einzeller* (z. B. Pantoffeltierchen) besteht aus *einer Zelle*, ein *Mehrzeller* (z. B. Wasserpest) aus *vielen Zellen*.",
				"Der Name selbst verrät schon den Unterschied: Ein- vs. Mehr-.",
			),
			type(
				"p3",
				"Ein Okular vergrößert 10-fach, das Objektiv 40-fach. Wie groß ist die Gesamtvergrößerung (als Zahl)?",
				["400", "400-fach", "400fach", "400×", "vierhundertfach"],
				"Okular × Objektiv = 10 × 40 = *400-fach*.",
				"Multipliziere 10 mit 40.",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Du möchtest insgesamt 100-fach vergrößern und nutzt ein 10-faches Okular. Welches Objektiv (als Zahl) drehst du ein?",
				["10", "10×", "10-fach", "10fach"],
				"10 × *10* = 100-fach. Du drehst also das *10×-Objektiv* ein.",
				"Überlege: 10 mal welche Zahl ergibt 100?",
			),
			bonusChoice(
				"b2",
				"Im ungefärbten Präparat siehst du bei der Wasserpest klare Zellwände und grüne Körnchen, aber keinen Zellkern. Welcher Schluss ist richtig?",
				"Nicht alle Modellmerkmale sind im realen ungefärbten Präparat sofort erkennbar.",
				[
					["Wasserpest-Zellen besitzen in Wirklichkeit überhaupt keinen Zellkern.", "Der Zellkern ist vorhanden, aber ungefärbt oft zu durchsichtig."],
					["Das Mikroskop hat nur die Okularvergrößerung benutzt und das Objektiv ignoriert.", "Es liegt an der geringen Kontrastwirkung ungefärbter Zellkerne."],
				],
				"Ein *Modell* zeigt ausgewählte Details deutlich; im *realen Präparat* sind nicht alle davon immer sofort sichtbar.",
			),
		],
		jobs: [
			"Vergleiche Pantoffeltierchen und Wasserpest und nenne die drei Bauteile des betrachteten Zellgrundbauplans.",
			"Extra: Eine Schülerin zeichnet jeden Zellkern kräftig ein, obwohl sie ihn im ungefärbten Präparat nicht erkennen konnte. Beurteile die Zeichnung und erkläre ein besseres Vorgehen.",
		],
		starts: [
			"Pantoffeltierchen und Wasserpest unterscheiden sich darin, dass …",
			"Zum Grundbauplan der Zelle gehören …",
		],
		topic: "Mikroskopieren, Einzeller, Mehrzeller und Zellbau",
		note: "Zellen sind Grundbaueinheiten · Okular × Objektiv.",
	},
	{
		id: "nt6-fische",
		picture: fishScene,
		finalLook: "2",
		hook: "Wie kann eine Bachforelle im Wasser atmen, schweben und blitzschnell steuern? Tippe ihre Körperteile an!",
		found:
			"*Stromlinienform*, *Flossen*, *Schwimmblase* und *Kiemen* (für gelösten Sauerstoff!) passen Fische perfekt ans Wasser an.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Stromlinienform",
					say: "Der glatte, schlanke Körper verringert den Wasserwiderstand beim Schwimmen.",
					at: [184, 196, 44, 62],
				},
				{
					text: "Kiemen",
					say: "Kiemen nehmen im Wasser gelösten Sauerstoff auf und geben CO₂ ab – sie zerlegen Wasser NICHT!",
					at: [248, 212, 54, 48],
				},
				{
					text: "Schwimmblase",
					say: "Die gasgefüllte Schwimmblase regelt den Auftrieb und hilft beim Schweben im Wasser.",
					at: [404, 196, 42, 82],
				},
				{
					text: "Flossen",
					say: "Schwanzflosse treibt an; Rücken-, Brust- und Bauchflossen steuern und stabilisieren.",
					at: [590, 210, 86, 66],
				},
			],
		},
		pieces: [
			{
				title: "Kiemenatmer nutzen gelösten Sauerstoff",
				text: "Wasser strömt durch das Maul über die fein verzweigten *Kiemen*. Dort nehmen Fische im Wasser *gelösten Sauerstoff* auf und geben *Kohlenstoffdioxid* ab. Wichtig: Kiemen *zerlegen Wasser nicht* in seine Elemente!",
				look: "2",
				chips: [
					[
						c("cold", "gelöster O₂ rein", "CO₂ raus"),
						c("heat", "keine Wasserzerlegung!", "wichtig"),
					],
				],
			},
			{
				title: "Schwimmblase: schweben ohne abzusinken",
				text: "Die *Schwimmblase* ist ein mit Gas gefülltes Organ im Fischkörper. Sie unterstützt die Regelung des *Auftriebs* und der *Lage im Wasser*, damit der Fisch kräftesparend schweben kann.",
				look: "3",
				chips: [
					[c("cold", "Schwimmblase", "regelt Auftrieb & Lage")],
				],
			},
			{
				title: "Stromlinienform und Flossen im Zusammenspiel",
				text: "Die *Stromlinienform* vermindert den Wasserwiderstand. Die *Flossen* teilen sich die Aufgaben: Die Schwanzflosse sorgt vor allem für *Antrieb*, die anderen Flossen für *Steuerung* und *Stabilisierung*.",
				look: "4",
				chips: [
					[
						c("safe", "Stromlinienform", "wenig Widerstand"),
						c("tool", "Flossen", "Antrieb, Steuerung, Stabilisierung"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Welcher Körperbau übernimmt welche Aufgabe?",
				"Ordne die vier Aussagen richtig zu.",
				[
					["bew", "Fortbewegung", "safe"],
					["gas", "Gasaustausch", "heat"],
					["lag", "Lage im Wasser", "cold"],
				],
				[
					["Stromlinienform senkt den Widerstand beim Schwimmen.", "bew", "Geringer Widerstand erleichtert die Fortbewegung."],
					["Flossen ermöglichen Antrieb, Lenken und Gleichgewicht.", "bew", "Flossen steuern und treiben die Fortbewegung an."],
					["Kiemen nehmen gelösten Sauerstoff auf und geben CO₂ ab.", "gas", "Das ist der Gasaustausch bei der Kiemenatmung."],
					["Die Schwimmblase hilft, den Auftrieb und die Tiefe zu regeln.", "lag", "Sie stabilisiert die Lage im Wasser."],
				],
				"Alle Fisch-Anpassungen sitzen!",
			),
			spot(
				"Bauteile der Bachforelle zeigen",
				"Tippe am Fisch jeweils das gesuchte Körperteil an.",
				"0",
				[
					["kiemen", 248, 212, "Rote Kiemenbögen hinter dem Kopf", 56, 48],
					["blase", 404, 196, "Helle Schwimmblase in der Körpermitte", 42, 82],
					["flossen", 590, 210, "Schwanzflosse rechts", 86, 66],
				],
				[
					["Wo nimmt der Fisch gelösten Sauerstoff auf?", "kiemen", "Hinter dem Kopf sitzen die roten Kiemen."],
					["Welches Organ hilft beim Schweben und Auftrieb?", "blase", "In der Körpermitte liegt die längliche Schwimmblase."],
					["Womit erzeugt der Fisch kräftigen Antrieb nach vorn?", "flossen", "Rechts schlägt die kräftige Schwanzflosse."],
				],
				"Alle drei Organe sofort getroffen!",
			),
			talk(
				"Plakatfehler korrigieren",
				"Auf einem Flur-Plakat steht: „Kiemen machen aus Wasser Sauerstoff, darum überlebt jeder Fisch in jedem Wasser!“",
				"jonas",
				"nele",
				[
					[
						"Stimmt das auf dem Plakat – machen Kiemen aus H₂O einfach Sauerstoff?",
						[
							["Nein! Kiemen zerlegen Wasser nicht – sie nutzen nur den im Wasser gelösten Sauerstoff.", "", true],
							["Ja, genau wie bei der Elektrolyse im Chemieraum.", "Kiemen sind keine Elektrolysegeräte, sie tauschen nur gelöste Gase aus."],
							["Kiemen nehmen gar keinen Sauerstoff auf, das macht die Schwimmblase.", "Die Schwimmblase regelt den Auftrieb; die Kiemen übernehmen die Atmung."],
						],
					],
					[
						"Und warum stimmt der zweite Teil („jeder Fisch überlebt in jedem Wasser“) auch nicht?",
						[
							["Bei Sauerstoffmangel, falscher Temperatur oder Verschmutzung können Fische nicht überleben.", "", true],
							["Weil Fische eigentlich lieber an Land atmen.", "Fische brauchen geeignetes, ausreichend sauerstoffreiches Wasser."],
							["Weil Fische ohne Stromlinienform sofort ertrinken.", "Entscheidend für das Überleben im Gewässer sind u. a. gelöster Sauerstoff und Wasserqualität."],
						],
					],
				],
				"Beide Fehler klar berichtigt – super!",
				"Fachlich top argumentiert!",
			),
		],
		tip: "Sind Kiemen ein Elektrolyse-Gerät – oder nutzen sie ein Gas, das bereits im Wasser gelöst ist?",
		slips: [
			"Kiemen können Wassermoleküle nicht chemisch zerlegen – sie nehmen im Wasser gelösten Sauerstoff auf.",
			"Die Schwimmblase regelt den Auftrieb und die Lage im Wasser, nicht die Sauerstoffversorgung der Kiemen!",
		],
		practice: [
			choice(
				"p1",
				"Welche Aufgabe hat die Schwimmblase bei vielen Knochenfischen?",
				"Sie unterstützt die Regelung des Auftriebs und der Lage im Wasser.",
				[
					["Sie pumpt frisches Wasser über die Schwanzflosse nach hinten.", "Den Antrieb liefert die Muskulatur mit der Schwanzflosse."],
					["Sie zerlegt H₂O-Moleküle in reines Wasserstoffgas.", "Die Schwimmblase zerlegt kein Wasser."],
				],
				"Die *Schwimmblase* unterstützt die Regelung des *Auftriebs* und der *Lage im Wasser*.",
				"Welches Organ lässt den Fisch im Wasser schweben?",
			),
			choice(
				"p2",
				"Welchen Vorteil bietet die Stromlinienform zusammen mit den Flossen?",
				"Wenig Wasserwiderstand sowie Antrieb, Steuerung und Stabilisierung.",
				[
					["Der Fisch braucht überhaupt keinen gelösten Sauerstoff mehr.", "Für die Atmung bleiben die Kiemen und gelöster Sauerstoff nötig."],
					["Der Fisch kann damit genauso schnell über trockene Wiesen kriechen.", "Stromlinienform und Flossen sind Anpassungen ans Wasser."],
				],
				"Die *Stromlinienform* senkt den Wasserwiderstand; *Flossen* ermöglichen *Antrieb, Steuerung und Stabilisierung*.",
				"Verbinde Körperform (Widerstand) und Flossen (Bewegung).",
			),
			tap(
				"p3",
				"Tippe beide Gase an, die an den Kiemen ausgetauscht werden.",
				[
					"gelöster Sauerstoff (rein)",
					"Kohlenstoffdioxid (raus)",
					"reines Wasserstoffgas aus zerlegtem Wasser",
					"flüssiges Salz",
				],
				[0, 1],
				"Kiemen nehmen *gelösten Sauerstoff* aus dem Wasser auf und geben *Kohlenstoffdioxid* ins Wasser ab.",
				"Welche zwei Gase spielen bei der Atmung eine Rolle?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Im sehr warmen Sommer sinkt der Gehalt an gelöstem Sauerstoff in einem flachen, stehenden Teich stark ab. Warum geraten Fische dort in Gefahr?",
				"Kiemen brauchen gelösten Sauerstoff und zerlegen kein Wasser.",
				[
					["Weil die Stromlinienform bei warmem Wasser plötzlich nicht mehr wirkt.", "Die Gefahr betrifft die Kiemenatmung, nicht die Körperform."],
					["Weil die Schwimmblase im Sommer komplett einfriert.", "Im Sommer friert nichts; es fehlt schlicht gelöster Sauerstoff."],
				],
				"Da Kiemen nur *gelösten Sauerstoff* aufnehmen können, führt starker Sauerstoffmangel im Gewässer zu Atemnot bei Fischen.",
			),
			bonusChoice(
				"b2",
				"Warum kann ein Fisch an der Luft trotz des vielen Sauerstoffs in der Luft nicht überleben?",
				"Seine feinen Kiemenblättchen verkleben außerhalb des Wassers und nehmen kaum noch Sauerstoff auf.",
				[
					["Weil in der Luft überhaupt kein Sauerstoff enthalten ist.", "In der Luft ist viel Sauerstoff – Kiemen funktionieren aber nur im Wasser."],
					["Weil Fische an Land sofort ihre Schwimmblase verlieren.", "Das Hauptproblem an Land ist der Ausfall des Gasaustauschs über die Kiemen."],
				],
				"Kiemen sind speziell an den *Lebensraum Wasser* angepasst: Im Wasser spreizen sich ihre feinen Blättchen weit auf, an der Luft verkleben sie.",
			),
		],
		jobs: [
			"Erkläre an drei Bauteilen (Körperform, Flossen, Schwimmblase oder Kiemen), wie ein Knochenfisch im Wasser leben kann.",
			"Extra: Ein Plakat behauptet: „Kiemen machen aus Wasser Sauerstoff, deshalb überlebt jeder Fisch in jedem Wasser.“ Korrigiere beide Teile.",
		],
		starts: [
			"Ein Knochenfisch ist durch drei Bauteile ans Wasser angepasst: …",
			"Die Kiemen funktionieren so, dass …",
		],
		topic: "Fische: Stromlinienform, Flossen, Schwimmblase, Kiemen",
		note: "Kiemen nutzen gelösten O₂ – keine Wasserzerlegung.",
	},
	{
		id: "nt6-gewaesser-nahrungsnetz",
		picture: aquaticWebScene,
		finalLook: "3",
		hook: "Lass Schritt für Schritt aus einer einzelnen Nahrungskette ein echtes Nahrungsnetz im Gewässer wachsen!",
		found:
			"Nahrungspfeile zeigen *vom Futter zum Fresser* – ein *Nahrungsnetz* verknüpft mehrere Ketten, bleibt aber ein vereinfachtes Modell.",
		explore: {
			kind: "beats",
			calls: [
				"Wasserfloh ergänzen",
				"Larve & Jungfisch verknüpfen",
				"Hecht & Modellgrenze",
			],
			captions: [
				"Am Anfang stehen Algen als Produzenten.",
				"Der Pfeil Alge → Wasserfloh heißt: Die Alge wird vom Wasserfloh gefressen!",
				"Der Jungfisch frisst Wasserflöhe UND Larven – schon entsteht ein Nahrungsnetz!",
				"Hecht als Raubfisch am Ende – aber das Modell zeigt nur ausgewählte Beziehungen!",
			],
		},
		pieces: [
			{
				title: "Pfeilrichtung richtig lesen",
				text: "In Nahrungsketten und -netzen zeigt der Pfeil *→* immer *vom Futter zum Fresser*. Er bedeutet „*wird gefressen von*“: *Alge → Wasserfloh → Jungfisch → Hecht*.",
				look: "1",
				chips: [
					[c("safe", "Futter → Fresser", "„wird gefressen von“")],
				],
			},
			{
				title: "Warum ein Netz mehr zeigt als eine Kette",
				text: "In echt frisst ein *Jungfisch* zum Beispiel Wasserflöhe *und* Insektenlarven – und wird selbst vom *Hecht* gefressen. Ein *Nahrungsnetz* verbindet mehrere solche Beziehungen statt nur einer Linie.",
				look: "2",
				chips: [
					[
						c("safe", "Alge", "Produzent"),
						c("cold", "Jungfisch", "frisst & wird gefressen"),
					],
				],
			},
			{
				title: "Modell und Wirklichkeit unterscheiden",
				text: "Auch ein Nahrungsnetz bleibt ein *Modell*: Es wählt bestimmte Beziehungen aus und lässt *viele Einflüsse* (Wetter, Temperatur, weitere Arten, Wasserqualität) weg.",
				look: "3",
				chips: [
					[c("matter", "Modellgrenze", "Auswahl, nicht ganze Wirklichkeit")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Produzent, Verbraucher oder Modellgrenze?",
				"Sortiere die vier Karten passend ein.",
				[
					["prod", "Produzent", "safe"],
					["verb", "Verbraucher", "cold"],
					["gren", "Modellgrenze", "matter"],
				],
				[
					["Algen bauen mithilfe von Licht eigene Nahrung auf.", "prod", "Pflanzen und Algen sind Produzenten."],
					["Wasserflöhe fressen Algen, Jungfische fressen Wasserflöhe.", "verb", "Tiere sind Verbraucher."],
					["Ein Jungfisch ist zugleich Fresser von Kleinkrebsen und Beute des Hechts.", "verb", "Auch Tiere mit Doppelrolle sind Verbraucher."],
					["Die Zeichnung zeigt vier Arten, aber nicht alle Einflüsse im See.", "gren", "Ausgewählte Beziehungen statt vollständiger Wirklichkeit = Modellgrenze."],
				],
				"Rollen und Modellgrenze klar geordnet!",
			),
			place(
				"steps",
				"Eine Nahrungskette richtig legen",
				"Lege die Kette in Pfeilrichtung (vom Futter zum Fresser).",
				[
					["k1", "1. Produzent", "safe"],
					["k2", "2. Pflanzenfresser", "matter"],
					["k3", "3. Kleinfisch", "cold"],
					["k4", "4. Raubfisch", "heat"],
				],
				[
					["Alge", "k1", "Am Anfang jeder Nahrungskette steht ein Produzent wie die Alge."],
					["Wasserfloh", "k2", "Der Wasserfloh frisst Algen (Alge → Wasserfloh)."],
					["Jungfisch", "k3", "Der Jungfisch frisst Wasserflöhe."],
					["Hecht", "k4", "Der Hecht frisst den Jungfisch."],
				],
				"Pfeilrichtung sitzt vollkommen sicher!",
			),
			mark(
				"notes",
				"Stimmt das über Nahrungsnetze?",
				"Tippe die zwei RICHTIGEN Aussagen an.",
				[
					["Ein Jungfisch kann gleichzeitig Beute für Raubfische und Fresser von Kleinkrebsen sein.", "Richtig! Viele Tiere haben mehrere Verbindungen im Netz.", true],
					["Der Pfeil Wasserfloh → Jungfisch bedeutet: Der Wasserfloh frisst den Jungfisch.", "Andersherum: Der Pfeil heißt „wird gefressen von“."],
					["Ein Nahrungsnetz zeigt immer nur einen ausgewählten Ausschnitt der Wirklichkeit.", "Genau – das ist eine wichtige Modellgrenze!", true],
					["Eine einzige Kette zeigt bereits alle Nahrungsbeziehungen eines gesamten Sees.", "Ein See hat viele vernetzte Arten und äußere Einflüsse."],
				],
				"Beide wahren Sätze erkannt!",
			),
		],
		tip: "Lies den Pfeil immer als „wird gefressen von“!",
		slips: [
			"Genau andersherum: Der Pfeil zeigt vom Futter (Alge) zum Fresser (Wasserfloh)!",
			"Die Pfeilrichtung ist fest vereinbart und darf nicht umgedreht werden.",
		],
		practice: [
			choice(
				"p1",
				"Kann dasselbe Tier in einem Nahrungsnetz fressen UND selbst gefressen werden?",
				"Ja – ein Jungfisch frisst Kleinkrebse und wird vom Hecht gefressen.",
				[
					["Nein, jedes Tier darf im Modell nur einen einzigen Pfeil haben.", "In Netzen zeigen oft Pfeile hinein UND hinaus."],
					["Nur bei Pflanzen, weil Algen gleichzeitig Raubfische fressen.", "Algen sind Produzenten und fressen keine Fische."],
				],
				"Ja! Ein *Jungfisch* frisst z. B. Kleinkrebse und wird selbst von Raubfischen gefressen.",
				"Überlege: Wer wird vom Jungfisch gefressen und wer frisst den Jungfisch?",
			),
			choice(
				"p2",
				"Was zeigt ein Nahrungsnetz im Vergleich zu einer einzelnen Nahrungskette?",
				"Mehrere miteinander verbundene Nahrungsbeziehungen.",
				[
					["Nur eine einzelne Linie ohne Querverbindung.", "Das beschreibt eine einzelne Nahrungskette, kein Netz."],
					["Jede Wind- und Temperaturmessung am See.", "Ein Nahrungsnetz zeigt ausgewählte Fressbeziehungen."],
				],
				"Ein *Nahrungsnetz* verknüpft *mehrere miteinander verbundene Nahrungsbeziehungen*.",
				"Überlege: Was unterscheidet ein verzweigtes Netz von einer einfachen linearen Kette?",
			),
			choice(
				"p3",
				"Worin liegt eine wichtige Modellgrenze einer Nahrungsnetz-Zeichnung?",
				"Sie wählt bestimmte Beziehungen aus und lässt viele Einflüsse weg.",
				[
					["Sie dreht die Pfeilrichtung bei jedem zweiten Tier willkürlich um.", "Die Pfeilrichtung bleibt fest vereinbart."],
					["Sie beweist, dass im Gewässer niemals andere Arten vorkommen.", "Es ist nur ein Ausschnitt, keine vollständige Artenliste."],
				],
				"Jedes Modell wählt *bestimmte Beziehungen* aus und lässt viele weitere Einflüsse weg.",
				"Überlege: Welche Faktoren aus einem echten See fehlen in einer stark vereinfachten Darstellung?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"In unserem Netz frisst der Jungfisch sowohl Wasserflöhe als auch Insektenlarven. Wenn Wasserflöhe stark zurückgehen, was zeigt das Netz besser als eine einzelne Kette?",
				"Dass der Jungfisch noch eine zweite Nahrungsquelle (Larven) hat, sich die Belastung dort aber erhöhen kann.",
				[
					["Dass der Jungfisch plötzlich zum Produzenten wird und selbst Fotosynthese betreibt.", "Ein Fisch bleibt Verbraucher."],
					["Dass der Hecht nun von Algen gefressen wird.", "Die Pfeilrichtung kehrt sich nicht um."],
				],
				"Im *Nahrungsnetz* werden Ausweich- und Folgebeziehungen sichtbar, die eine einzelne Kette nicht zeigt.",
			),
			bonusTap(
				"b2",
				"Tippe die zwei korrekt geschriebenen Teilketten (Pfeil = „wird gefressen von“) an.",
				[
					"Alge → Insektenlarve → Jungfisch",
					"Hecht → Jungfisch → Wasserfloh",
					"Wasserfloh → Jungfisch → Hecht",
					"Jungfisch → Alge → Hecht",
				],
				[0, 2],
				"In beiden richtigen Ketten zeigen alle Pfeile konsequent vom *Futter zum Fresser*.",
				"Prüfe jeden Pfeil mit dem Testsatz: „Links wird gefressen von rechts.“",
			),
		],
		jobs: [
			"Beschreibe die Kette Alge, Wasserfloh, Jungfisch und Hecht samt der Bedeutung der Pfeilrichtung.",
			"Extra: Ein Jungfisch frisst Wasserflöhe und Insektenlarven. Erkläre, warum ein Netz aussagekräftiger als eine einzige Kette ist und trotzdem Grenzen hat.",
		],
		starts: [
			"Die Nahrungskette lautet in Pfeilrichtung …",
			"Ein Pfeil bedeutet dabei immer …",
		],
		topic: "Nahrungskette, Nahrungsnetz und Modellgrenzen im Gewässer",
		note: "Pfeil = vom Futter zum Fresser · Netz zeigt Auswahl.",
	},
	{
		id: "nt6-gewaesserschutz",
		picture: habitatScene,
		finalLook: "2",
		hook: "Vergleiche einen begradigten Betonbach mit einem strukturreichen Ufer und einer Fischtreppe!",
		found:
			"*Arten- und Biotopschutz* gehören untrennbar zusammen – Eingriffe brauchen *fachkundige Planung* und Abwägung!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Betonkanal",
					say: "Begradigt und betoniert: schnelle Strömung, kaum Verstecke, wenig Vielfalt für Jungfische!",
					at: [208, 208, 96, 152],
				},
				{
					text: "Strukturreiches Ufer",
					say: "Kurven, Steine, Wasserpflanzen und ruhige Buchten bieten vielen Arten passende Teilräume!",
					at: [592, 208, 96, 152],
				},
				{
					text: "Fischtreppe am Wehr",
					say: "Maßnahmen wie Fischtreppen erfordern fachkundige Planung – und man prüft Nutzen, Folgen und Grenzen.",
				},
			],
		},
		pieces: [
			{
				title: "Warum Arten- und Biotopschutz zusammengehören",
				text: "Einzelne Tiere lassen sich nicht ohne ihren Lebensraum schützen: Sie brauchen passende *Nahrung*, *Verstecke* und *Gewässerbedingungen*. Darum gehören *Artenschutz* und *Biotopschutz* immer zusammen.",
				look: "2",
				chips: [
					[
						c("safe", "Biotopschutz", "Ufer, Verstecke, Wasser"),
						c("cold", "Artenschutz", "Tiere & Pflanzen"),
					],
				],
			},
			{
				title: "Folgen der Begradigung – Wert von Struktur",
				text: "Wird ein Bach begradigt und befestigt, fehlen Ruhezonen und Verstecke. *Strukturreiche Uferbereiche* mit *unterschiedlichen Strömungen*, Steinen und Pflanzen schaffen vielfältigere *Teilräume* für verschiedene Arten.",
				look: "1",
				chips: [
					[
						c("heat", "Betonkanal", "eintönig, kaum Schutz"),
						c("safe", "Strukturvielfalt", "verschiedene Teilräume"),
					],
				],
			},
			{
				title: "Eingriffe fachkundig planen und abwägen",
				text: "Veränderungen am Gewässer (Renaturierung, Wehr, Wasserkraft) brauchen *fachkundige Planung* und eine Abwägung aus *Nutzen*, *konkreten Folgen* und *Grenzen*. Beliebige fremde Arten auszusetzen schadet meist mehr als es hilft!",
				look: "3",
				chips: [
					[
						c("tool", "Nutzen + Folgen + Grenzen", "abwägen"),
						c("heat", "keine fremden Arten!", "fachkundig planen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Belastung, Schutzbeitrag oder Grenze?",
				"Ordne die vier Aussagen am Gewässer zu.",
				[
					["bel", "Belastung", "heat"],
					["sch", "Schutzbeitrag", "safe"],
					["gr", "Grenze", "tool"],
				],
				[
					["Ein Bach wird gerade betoniert, Uferpflanzen werden entfernt.", "bel", "Das zerstört Verstecke und Strömungsvielfalt."],
					["Fachkundig geplante Buchten mit Steinen und Uferpflanzen entstehen.", "sch", "Strukturreiche Ufer schaffen neue Teilräume."],
					["Eine gute Uferstruktur ersetzt nicht die Prüfung von Schadstoffen im Wasser.", "gr", "Das benennt klar die Grenze einer einzelnen Maßnahme."],
					["Eine fachkundig geplante Fischtreppe hilft Fischen am Wehr vorbei.", "sch", "Sie verbessert die Durchgängigkeit für Wanderfische."],
				],
				"Belastung, Schutz und Grenze sicher eingeordnet!",
			),
			mixer(
				"Renaturierung begründen",
				"Wähle je Zeile die passende Aussage.",
				["0", "1", "2", "3"],
				[
					[
						"Steine, Kurven und Pflanzen bieten ",
						[
							["verschiedenen Arten passende Teilräume.", "", true],
							["einen doppelt so tiefen Betonkanal.", "Entscheidend ist die Vielfalt an Kleinlebensräumen."],
							["sofort geprüftes Trinkwasser.", "Auch ein naturnaher Bach ist kein geprüftes Trinkwasser."],
						],
					],
					[
						"Arten- und Biotopschutz gehören zusammen: ",
						[
							["Tiere brauchen Nahrung und Verstecke.", "", true],
							["Fische leben auch in leeren Betonrinnen.", "Ohne passenden Lebensraum überleben die Arten nicht."],
							["Fremde Arten helfen jedem Bach.", "Fremde Arten können heimische Lebensgemeinschaften massiv stören."],
						],
					],
					[
						"Vor Eingriffen am Bach gilt: ",
						[
							["Nutzen, Folgen und Grenzen fachkundig prüfen.", "", true],
							["eigenmächtig fremde Fische aussetzen.", "Eingriffe am Gewässer brauchen fachkundige Planung."],
							["nur das Wort „erneuerbar“ prüfen.", "Erneuerbarkeit allein ersetzt keine ökologische Prüfung."],
						],
					],
				],
				"Stark begründet!",
			),
			talk(
				"Wasserkraft UND Fischschutz?",
				"Eine Gemeinde will ein altes Wehr zur Stromgewinnung nutzen und zugleich Fische schützen.",
				"mila",
				"tarek",
				[
					[
						"Auf dem Flyer steht nur „Erneuerbare Energie!“ – reicht das für eine gute Entscheidung?",
						[
							["Nein! Wir müssen Stromnutzen, Fischwanderwege, Restwasser und Grenzen genau abwägen.", "", true],
							["Ja, erneuerbar bedeutet automatisch, dass Fische nicht gestört werden.", "Wehre und Turbinen können Fischwanderungen und Lebensräume beeinträchtigen."],
							["Dann setzen wir einfach fremde Fische oberhalb des Wehrs aus.", "Fremde Arten aussetzen löst keine Struktur- oder Wanderprobleme."],
						],
					],
					[
						"Und wer darf Veränderungen direkt am Bach planen und umsetzen?",
						[
							["Fachleute nach sorgfältiger Prüfung von Gewässer und Artenschutz.", "", true],
							["Jeder Spaziergänger, der gerade Steine findet.", "Eigenmächtige Eingriffe können Hochwasser- oder Artenschutz gefährden."],
							["Niemand jemals – Gewässer darf man nicht einmal beobachten.", "Fachkundige Renaturierung kann geschädigte Bäche sehr wohl verbessern."],
						],
					],
				],
				"Genau – sorgfältig abwägen statt vorschnell entscheiden!",
				"Klasse abgewogen!",
			),
		],
		tip: "Welche Maßnahme schafft wirklich Verstecke für heimische Bachbewohner – fachkundig geplant?",
		slips: [
			"Noch mehr Beton nimmt die letzten Verstecke und verschärft das Problem weiter.",
			"Fremde Tiere auszusetzen schafft keine Verstecke und kann heimische Arten verdrängen!",
		],
		practice: [
			choice(
				"p1",
				"Warum gehören Artenschutz und Biotopschutz am Gewässer untrennbar zusammen?",
				"Tiere brauchen passende Nahrung, Verstecke und Gewässerbedingungen.",
				[
					["Weil beide Wörter eigentlich bloß dasselbe für Betonkanäle bedeuten.", "Artenschutz zielt auf Arten, Biotopschutz auf ihren Lebensraum."],
					["Weil geschützte Arten im Labor ganz ohne Wasser leben können.", "Gewässerarten hängen direkt vom Zustand ihres Lebensraums ab."],
				],
				"Ohne geeigneten Lebensraum (Nahrung, Verstecke, Wasserqualität) lassen sich *Arten* nicht dauerhaft schützen.",
				"Was braucht ein Jungfisch außer bloßem Schutz vor Anglern?",
			),
			choice(
				"p2",
				"Was bewirken unterschiedliche Strömungen, Steine und Uferpflanzen in einem naturnahen Bach?",
				"Sie schaffen strukturreiche Teilräume für verschiedene Arten.",
				[
					["Sie verwandeln den Bach in eine glatte Betonrinne.", "Das Gegenteil ist der Fall: Es entstehen vielfältige Teilräume."],
					["Sie ersetzen jede weitere Prüfung auf eingeleitete Schadstoffe.", "Gute Struktur allein schließt Schadstoffbelastungen nicht aus."],
				],
				"*Strukturreiche Teilräume* bieten Jungfischen, Larven und Pflanzen passende Lebensbedingungen.",
				"Vergleiche ein begradigtes Betonufer mit einem vielfältig bewachsenen, naturnahen Ufer.",
			),
			tap(
				"p3",
				"Tippe beide sinnvollen Kriterien an, wenn ein Eingriff an einem Fluss bewertet wird.",
				[
					"konkrete Folgen für Verstecke und Fischwanderungen",
					"fachkundige Planung statt eigenmächtiger Eingriffe",
					"möglichst glatte, pflanzenfreie Betonwände",
					"Aussetzen beliebiger exotischer Fische",
				],
				[0, 1],
				"Eingriffe werden über *Nutzen, konkrete Folgen und Grenzen* sowie *fachkundige Planung* beurteilt.",
				"Welche zwei Punkte helfen heimischen Arten und dem Lebensraum wirklich?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"An einem belasteten Bach wurden naturnahe Uferbuchten angelegt, aber oberhalb fließt weiterhin ungereinigtes Abwasser ein. Welche Bewertung trifft zu?",
				"Uferstrukturen helfen, ersetzen aber keine Abwasserreinigung.",
				[
					["Die neuen Buchten lösen das Abwasserproblem sofort vollständig mit.", "Strukturverbesserung allein beseitigt keine eingeleiteten Schadstoffe."],
					["Die Buchten waren sinnlos, weil Schutzmaßnahmen am Ufer nie wirken.", "Sie sind sinnvoll, reichen aber allein nicht aus, wenn andere Belastungen bleiben."],
				],
				"Bei der Bewertung gehören immer auch die *Grenzen* einer Maßnahme dazu: Struktur hilft, ersetzt aber keine gute Wasserqualität.",
			),
			bonusChoice(
				"b2",
				"Warum ist das eigenmächtige Aussetzen von Goldfischen aus dem Gartenteich in einen heimischen Bach keine gute Naturschutzmaßnahme?",
				"Fremde Arten können heimische Lebensgemeinschaften stören und ersetzen keinen Biotopschutz.",
				[
					["Weil Goldfische sich im Bach sofort in Beton verwandeln.", "Das Problem sind ökologische Störungen für heimische Arten."],
					["Weil ein Bach grundsätzlich überhaupt keine Fische verträgt.", "Heimische Fische gehören dorthin – aber eben passende Arten in einem intakten Lebensraum."],
				],
				"Naturschutz stärkt *heimische Arten* über den Schutz ihres *Lebensraums* – nicht durch das Aussetzen fremder Tiere.",
			),
		],
		jobs: [
			"Erkläre zwei Folgen einer Bachbegradigung und eine passende, fachkundig geplante Schutzmaßnahme.",
			"Extra: Eine Gemeinde will Wasserkraft nutzen und zugleich Fische schützen. Begründe, warum „erneuerbar“ allein keine vollständige Bewertung ist.",
		],
		starts: [
			"Durch eine Bachbegradigung passiert Folgendes: …",
			"Eine passende Schutzmaßnahme ist …, weil …",
		],
		topic: "Gewässerschutz: Strukturvielfalt, Arten- und Biotopschutz",
		note: "Arten- & Biotopschutz gehören zusammen · fachkundig planen.",
	},
];
