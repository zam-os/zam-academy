// LB 3 — Landwirtschaft und Nahrungsmittel (4 lessons).
import {
	erosionTrayScene,
	farmingRegionsScene,
	foodOriginScene,
	oceanFishingScene,
} from "../scenes/s3-farming";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	c,
	choice,
	mark,
	mixer,
	place,
	talk,
	tap,
} from "./make";

export const FARMING_LESSONS: StudioLesson[] = [
	{
		id: "landwirtschaft-standort",
		picture: farmingRegionsScene,
		finalLook: "2",
		hook: "Reise über vier europäische Agrarregionen! Warum wächst in der Hallertau Hopfen und in Südspanien Bewässerungsgemüse?",
		found:
			"Für den Anbau zählen *Wärme*, *Zeitpunkt des Niederschlags*, *Vegetationsperiode*, *Boden* und *Hangneigung* gemeinsam!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Nordfrankreich",
					say: "Ebene, fruchtbare Lössböden und Regen im Wachstum → ideal für *Ackerbau* (Weizen)!",
				},
				{
					text: "Alpenvorland",
					say: "Viel Niederschlag und hügelige Wiesen → *Grünland* als Futter für *Viehzucht* (Milchkühe)!",
				},
				{
					text: "Südspanien",
					say: "Milde Winter begünstigen Gemüse – aber in trockenen Monaten braucht es *Bewässerung*!",
				},
				{
					text: "Hallertau",
					say: "Hohe Gerüste und besondere Pflege: Hopfen (wie Spargel oder Wein) ist eine *Sonderkultur*!",
				},
			],
		},
		pieces: [
			{
				title: "Ackerbau, Viehzucht und Sonderkulturen",
				text: "*Ackerbau* erzeugt Feldfrüchte wie Weizen, *Viehzucht* hält Nutztiere wie Milchkühe, und *Sonderkulturen* (Hopfen, Spargel, Wein) brauchen besondere Pflege. Betriebe arbeiten im *Haupterwerb* oder *Nebenerwerb*.",
				look: "3",
				chips: [
					[
						c("land", "Ackerbau · Viehzucht · Sonderkultur", "Zweige"),
						c("people", "Haupt- oder Nebenerwerb", "Betrieb"),
					],
				],
			},
			{
				title: "Vegetationsperiode und Zeitpunkt des Regens",
				text: "Die *Vegetationsperiode* ist die Zeit, in der Pflanzen am Standort wachsen können. Entscheidend ist nicht nur die Jahressumme des Regens, sondern ob Wasser *während des Wachstums* verfügbar ist!",
				look: "2",
				chips: [
					[
						c("sun", "Wachstumszeit vor Ort", "Vegetationsperiode"),
						c("water", "Regen zur richtigen Zeit", "Verteilung"),
					],
				],
			},
			{
				title: "Typische Agrarräume Europas vergleichen",
				text: "Auf flachen, fruchtbaren Böden *Nordfrankreichs* dominiert Getreide, im regenreichen *Alpenvorland* Grünland für Rinder, und in *Südspanien* wächst Gemüse bei milden Wintern – oft mit Bewässerung in trockenen Zeiten.",
				look: "0",
				chips: [
					[
						c("earth", "Nordfrankreich · Alpenvorland", "Boden & Relief"),
						c("fire", "Südspanien: Bewässerung", "Trockenzeit"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Ackerbau, Viehzucht oder Sonderkultur?",
				"Ordne jedes Beispiel dem passenden Bereich zu.",
				[
					["acker", "Ackerbau", "sun"],
					["vieh", "Viehzucht", "land"],
					["sonder", "Sonderkultur", "earth"],
				],
				[
					["Weizen auf flachem Lössboden in Nordfrankreich", "acker", "Getreide auf großen Feldern zählt zum Ackerbau."],
					["Milchkühe auf Grünland im Alpenvorland", "vieh", "Grünland dient als Futtergrundlage für Rinder."],
					["Hopfen an hohen Gerüsten in der Hallertau", "sonder", "Hopfen erfordert besondere Pflege und Anlagen."],
					["Weinreben an einem sonnigen Flusshang", "sonder", "Auch Wein ist eine arbeitsintensive Sonderkultur."],
				],
				"Super! Alle landwirtschaftlichen Betriebsformen klar erkannt.",
			),
			mixer(
				"Standortbedingungen in Europa vergleichen",
				"Wähle jeweils die passende Begründung für den Anbau.",
				["0", "1", "2", "3"],
				[
					[
						"Gleiche Jahresniederschläge bedeuten nicht gleiche Ernten, weil entscheidend ist,",
						[
							["wann der Regen fällt", "Genau: Winterregen allein hilft trockenem Sommergetreide kaum.", true],
							["wie hoch der gesamte Jahresregen ist", "Die Jahressumme allein zeigt nicht, ob im Sommer genug Regen fällt."],
							["wie groß der einzelne Betrieb ist", "Die Betriebsgröße ändert die zeitliche Regenverteilung nicht."],
						],
						".",
					],
					[
						"Im Haupterwerbsbetrieb ist die Landwirtschaft für den Haushalt",
						[
							["die wichtigste Einkommensquelle", "Genau: Im Nebenerwerb gibt es daneben einen weiteren Hauptberuf.", true],
							["nur ein unbezahltes Hobby", "Haupterwerb sichert maßgeblich das Einkommen."],
							["staatlich verboten", "Haupterwerbsbetriebe sind reguläre Unternehmen."],
						],
						".",
					],
					[
						"Im trockenen Südspanien ermöglicht der milde Winter frühen Gemüseanbau, verlangt aber oft",
						[
							["künstliche Bewässerung", "Genau: Fehlt Regen in der Wachstumszeit, muss bewässert werden.", true],
							["besonders lange Ruhezeiten im Winter", "Gerade der milde Winter erlaubt frühe Ernten – das Problem ist sommerliche Trockenheit."],
							["Schutz gegen Dauerfrost im Juli", "Im Sommer herrschen in Südspanien hohe Temperaturen, kein Frost."],
						],
						".",
					],
				],
				"Klasse! Klima, Boden und Betriebsform sinnvoll verknüpft.",
			),
			mark(
				"notes",
				"Zwei echte Standortfaktoren für die Ernte finden",
				"Tippe die zwei ZUTREFFENDEN Aussagen über Landwirtschaft an.",
				[
					["Ebener, fruchtbarer Boden erleichtert den großflächigen Maschineneinsatz im Getreideanbau.", "Genau! Relief und Boden spielen direkt zusammen.", true],
					["Wenn ein Ort 600 mm Jahresregen hat, braucht Sommergemüse dort niemals Bewässerung.", "Falsch: Fällt der meiste Regen im Winter, fehlt er im Sommer."],
					["Neben Klima und Boden beeinflussen auch Kosten, Absatz und Förderungen die Betriebsentscheidung.", "Genau! Betriebe wägen Natur UND Wirtschaft ab.", true],
					["Die Vegetationsperiode ist überall in Europa exakt 365 Tage lang.", "Falsch: Im Norden und im Hochgebirge ist sie deutlich kürzer."],
				],
				"Top! Du beurteilst Anbaubedingungen differenziert.",
			),
		],
		tip: "Überlege, was passiert, wenn der gesamte Jahresregen in den kalten Wintermonaten fällt.",
		slips: [
			"Zwei Orte mit gleicher Jahressumme können völlig verschiedene Erntebedingungen haben.",
			"Pflanzen brauchen Wasser in der Wachstumszeit – Regen ist unverzichtbar.",
		],
		practice: [
			choice(
				"p1",
				"Warum führen gleiche jährliche Niederschlagssummen an zwei Orten oft zu ganz verschiedenen Anbaubedingungen?",
				"Weil sich die Verteilung des Regens über die Wachstumsmonate unterscheidet.",
				[
					["Weil die jährliche Regenmenge in Europa überall exakt gleich hoch ist.", "Jahressummen unterscheiden sich stark – und selbst bei gleicher Summe zählt die Verteilung."],
					["Weil Getreide und Gemüse im Sommer gar kein Wasser aus dem Boden brauchen.", "Gerade während der Wachstumszeit brauchen Kulturpflanzen ausreichend Wasser."],
				],
				"Entscheidend ist die *Niederschlagsverteilung*: Fällt der Regen im Winter, fehlt er Kulturen im Sommer.",
				"Vergleiche einen Ort mit Sommerregen und einen Ort mit trockenem Sommer.",
			),
			choice(
				"p2",
				"Was bezeichnet der Fachbegriff „Vegetationsperiode“?",
				"Den Zeitraum im Jahr, in dem Pflanzen am Ort wachsen können.",
				[
					["Die Fahrzeit eines Lkw vom Bauernhof bis zum Supermarkt.", "Das ist die Transportdauer, nicht die Wachstumszeit."],
					["Die Anzahl der Bauernhöfe in einem Landkreis.", "Die Vegetationsperiode ist eine Zeitspanne im Jahresverlauf."],
				],
				"Die *Vegetationsperiode* ist der Teil des Jahres, in dem Temperatur und Bedingungen Pflanzenwachstum erlauben.",
				"Steckt im Wort „Vegetation“ der Transport oder das Pflanzenwachstum?",
			),
			tap(
				"p3",
				"Tippe beide Beispiele an, die zu Sonderkulturen zählen.",
				["Hopfen in der Hallertau", "Wein an sonnigen Hängen", "Milchkühe auf der Weide", "Weizen auf ebenem Großfeld"],
				[0, 1],
				"*Hopfen* und *Wein* (wie auch Spargel) sind *Sonderkulturen* mit besonderen Ansprüchen und viel Pflege.",
				"Welche zwei Kulturen brauchen besonders viel Handarbeit oder spezielle Gerüste?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ort A hat Sommerregen, Ort B hat dieselbe Jahressumme vor allem im Winter. Wo braucht Sommergemüse eher Bewässerung – und was zählt zusätzlich?",
				"Eher an Ort B; zusätzlich zählen Bodenspeicher und Verdunstung.",
				[
					["Eher an Ort A, weil Sommerregen die Pflanzenwurzeln am Wachsen hindert.", "Sommerregen versorgt gerade das wachsende Sommergemüse."],
					["An keinem der beiden Orte, weil die Jahressumme völlig ausreicht.", "Ohne Regen im Sommer reicht die Jahressumme allein nicht."],
				],
				"Bei Winterregen fehlt Wasser im Sommer; zusätzlich bestimmen *Bodenspeicher* und *Verdunstung* den genauen Bedarf.",
			),
			bonusChoice(
				"b2",
				"Warum eignet sich das feuchte, hügelige Alpenvorland oft besser für Grünland als für riesige Weizenäcker?",
				"Viel Regen fördert Gras, Hänge erschweren Großäcker.",
				[
					["Weil im Alpenvorland überhaupt kein Niederschlag fällt.", "Im Gegenteil: Das Alpenvorland ist vergleichsweise niederschlagsreich."],
					["Weil Weizen grundsätzlich nur direkt am Mittelmeer wachsen kann.", "Weizen wächst hervorragend auf ebenen Lössböden wie in Nordfrankreich."],
				],
				"Kombination aus *viel Regen* und *Hügelrelief* begünstigt Grünland für Rinder gegenüber großflächigem Ackerbau.",
			),
		],
		jobs: [
			"Vergleiche die Anbaubedingungen für Weizen in einer Tiefebene und Gemüse in Südspanien.",
			"Extra: Zwei Orte haben denselben Jahresniederschlag (Sommerregen vs. Winterregen). Begründe, wo Sommergemüse eher Bewässerung braucht.",
		],
		starts: [
			"Auf ebenen, fruchtbaren Böden der Tiefebene …",
			"In Südspanien dagegen spielen …",
		],
		topic: "Anbaubedingungen, Vegetationsperiode und Agrarräume",
		note: "Wärme, Regenzeit, Boden & Hang bestimmen den Anbau.",
	},
	{
		id: "boden-wasser",
		picture: erosionTrayScene,
		finalLook: "0",
		hook: "Vergleiche beide gleich geneigten Bodenschalen nach dem Begießen! Warum wird das Wasser rechts braun?",
		found:
			"Wurzeln und *Pflanzendecke* bremsen Tropfen und verhindern *Bodenerosion* – im Versuch änderst du immer nur *eine Bedingung*!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "A: Grasbewuchs",
					say: "Wurzeln halten den Boden fest, Halme bremsen Tropfen → wenig, eher klares Wasser im Becher!",
				},
				{
					text: "B: Offener Boden",
					say: "Tropfen lösen Teilchen, braunes Wasser spült fruchtbaren Oberboden weg → *Erosion*!",
				},
			],
		},
		pieces: [
			{
				title: "Was Boden leistet – und was ihn gefährdet",
				text: "Boden speichert *Wasser und Luft* und gibt Wurzeln Halt. Bei *Erosion* tragen Wasser oder Wind fruchtbaren Oberboden ab. Steile Hänge, lange unbedeckte Äcker, schwere Maschinen auf nassem Boden und zu viel Dünger gefährden Boden und Gewässer.",
				look: "2",
				chips: [
					[
						c("earth", "speichert Wasser & Luft", "Boden"),
						c("fire", "Abtrag durch Wasser/Wind", "Erosion"),
					],
				],
			},
			{
				title: "Wie Pflanzen den Boden schützen",
				text: "Eine *Pflanzendecke* (Gras, *Zwischenfrucht*) bremst den direkten Aufprall der Regentropfen, und die *Wurzeln* halten Bodenteilchen fest. Heckenstreifen und Bearbeitung *quer zum Hang* bremsen zusätzlich abfließendes Wasser.",
				look: "1",
				chips: [
					[
						c("land", "Halme bremsen · Wurzeln halten", "Pflanzendecke"),
						c("water", "Zwischenfrucht · quer zum Hang", "Schutz"),
					],
				],
			},
			{
				title: "Einen Bodenversuch fair aufbauen",
				text: "Vergleiche zwei *gleich geneigte* Schalen mit ähnlichem Boden und gieße *gleich viel Wasser aus gleicher Höhe*. Du änderst gezielt nur die *Bepflanzung* und beobachtest danach *Menge und Trübung* im Auffangbecher!",
				look: "0",
				chips: [
					[
						c("map", "Neigung & Wassermenge gleich", "fair"),
						c("water", "Menge & Trübung im Becher", "Beobachtung"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Fairer Bodenversuch: Was bleibt gleich?",
				"Ordne jeden Punkt im Versuchsaufbau richtig zu.",
				[
					["gleich", "Gleich halten", "map"],
					["aendern", "Gezielt ändern", "land"],
					["beob", "Beobachten", "water"],
				],
				[
					["Wassermenge und Gießhöhe", "gleich", "Gießt du rechts mehr, ist der Vergleich unfair."],
					["Neigung der beiden Schalen", "gleich", "Verschiedene Steilheit würde das Ergebnis verfälschen."],
					["Grasbewuchs vs. offener Boden", "aendern", "Genau diese Wirkung willst du testen!"],
					["Menge und Trübung im Auffangbecher", "beob", "Trübes Wasser zeigt mitgerissene Bodenteilchen."],
				],
				"Top! Dein Bodenversuch ist naturwissenschaftlich sauber aufgebaut.",
			),
			mixer(
				"Erosion am Ackerhang bremsen",
				"Stelle drei wirksame Schutzmaßnahmen zusammen.",
				["0", "1", "1", "1"],
				[
					[
						"Nach der Ernte schützt den offenen Boden am Hang eine",
						[
							["Zwischenfrucht", "Genau: Sie bedeckt den Boden und hält ihn mit Wurzeln fest.", true],
							["zusätzliche Asphaltdecke", "Auf Asphalt wächst kein Getreide mehr."],
							["tiefere steile Rinne bergab", "Rinnen bergab beschleunigen die Erosion noch."],
						],
						".",
					],
					[
						"Um abfließendes Wasser zu bremsen, bearbeitet man Hänge möglichst",
						[
							["quer zum Hang", "Genau: Querfurchen fangen Wasser und Erde ab.", true],
							["senkrecht steil bergab", "Spuren bergab wirken wie Wasserrutschen für Boden."],
							["nur bei Platzregen mit schweren Maschinen", "Schwere Maschinen auf nassem Boden verdichten ihn stark."],
						],
						".",
					],
					[
						"Zuviel ausgebrachter Dünger kann bei Starkregen",
						[
							["Gewässer belasten", "Genau: Überschüssige Nährstoffe werden ausgewaschen.", true],
							["Erosion völlig stoppen", "Dünger ersetzt keine Pflanzendecke."],
							["das Gefälle beseitigen", "Die Hangneigung ändert sich dadurch nicht."],
						],
						".",
					],
				],
				"Stark! Alle Schutzmaßnahmen für Boden und Wasser sitzen.",
			),
			mark(
				"notes",
				"Beobachtung und Erklärung im Versuchsprotokoll trennen",
				"Tippe die zwei reinen BEOBACHTUNGEN (noch ohne Deutung) an.",
				[
					["Im Auffangbecher der unbedeckten Schale steht mehr und sichtbar braun-trübes Wasser.", "Genau! Das siehst du direkt am Becher.", true],
					["Die Graswurzeln haben den Boden festgehalten.", "Das ist bereits eine Erklärung für die Beobachtung."],
					["Aus der bewachsenen Schale läuft weniger und deutlich klareres Wasser ab.", "Genau! Eine direkte Beobachtung ohne Deutung.", true],
					["Zwischenfrüchte schützen jeden Hang vor Erosion.", "Das ist eine Folgerung, keine direkte Beobachtung an den Schalen."],
				],
				"Klasse! Du trennst sauber zwischen Sehen und Erklären.",
			),
		],
		tip: "Woran erkennst du im Auffangbecher unmittelbar, dass Boden weggespült wurde?",
		slips: [
			"Helleres Licht verändert keinen Bodenabtrag in den Schalen.",
			"Die Becherfarbe ist eine Eigenschaft des Gefäßes, nicht des abgetragenen Bodens.",
		],
		practice: [
			choice(
				"p1",
				"Wie vermindert eine geschlossene Pflanzendecke Bodenerosion durch Regen?",
				"Sie bremst den Tropfenaufprall und hält den Boden mit Wurzeln fest.",
				[
					["Sie verwandelt Regentropfen in trockenen Wind über dem Feld.", "Regen bleibt Wasser; Pflanzen bremsen Aufprall und Abfluss."],
					["Sie macht den Boden so glatt wie Asphalt, sodass nichts einsickert.", "Im Gegenteil: Durchwurzelter Boden lässt Wasser besser versickern."],
				],
				"Blätter dämpfen den *Aufprall der Regentropfen* und *Wurzeln* verankern die Bodenteilchen.",
				"Welche doppelte Rolle spielen Halme oben und Wurzeln im Boden?",
			),
			choice(
				"p2",
				"Warum darfst du im Schalenversuch NICHT gleichzeitig Neigung und Bepflanzung ändern?",
				"Sonst weißt du nicht, welcher Unterschied den stärkeren Abtrag verursacht hat.",
				[
					["Weil geneigte Schalen überhaupt kein Wasser auffangen können.", "Beide Schalen sollen ja gleich geneigt sein."],
					["Weil Gras nur auf völlig waagerechten Tischen wächst.", "Gras wächst auch auf Hängen; es geht um einen fairen Vergleich."],
				],
				"Nur wenn alle anderen Bedingungen (*Neigung*, *Wassermenge*, *Gießhöhe*) gleich bleiben, prüfst du gezielt die Bepflanzung.",
				"Was brauchst du für einen eindeutigen naturwissenschaftlichen Vergleich?",
			),
			tap(
				"p3",
				"Tippe beide Maßnahmen an, die Bodenerosion auf einem Ackerhang verringern.",
				[
					"Eine Zwischenfrucht einsäen, damit der Boden bedeckt bleibt",
					"Quer zum Hang bearbeiten und Heckenstreifen anlegen",
					"Nassen Boden mit besonders schweren Maschinen tief verdichten",
					"Rinnen gerade den steilsten Hang hinunterziehen",
				],
				[0, 1],
				"*Zwischenfrüchte*, *Heckenstreifen* und *Bearbeitung quer zum Hang* halten Boden fest und bremsen Wasser.",
				"Welche zwei Maßnahmen bedecken den Boden oder bremsen herablaufendes Wasser?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Nach starkem Regen bilden sich auf einem gepflügten Hang tiefe Rinnen, obwohl es auf der Nachbarwiese kaum Abtrag gibt. Welche zwei Ursachen wirken hier zusammen?",
				"Offener Boden und schnelles Ablaufen am Hang.",
				[
					["Zu wenig Niederschlag auf dem Hang und zu flaches Gelände auf der Wiese.", "Gerade starker Regen auf unbedecktem Gefälle löst Rinnen aus."],
					["Zu hohe Bodenverdichtung auf der Wiese.", "Auf der bewachsenen Wiese hielten Graswurzeln den Boden gerade fest."],
				],
				"Ohne *Bedeckung* lösen Regentropfen Teilchen, und am *Gefälle* reißt schneller Abfluss tiefe Erosionsrinnen.",
			),
			bonusChoice(
				"b2",
				"Warum schadet das Befahren eines klatschnassen Ackers mit sehr schweren Maschinen auch dem Hochwasserschutz?",
				"Verdichteter Boden lässt weniger Regen versickern.",
				[
					["Weil die Maschinen das gesamte Grundwasser aus 100 m Tiefe abpumpen.", "Schwere Reifen drücken vor allem die oberen Bodenporen zusammen."],
					["Dort wächst plötzlich mehr Gras.", "Verdichtung erschwert Wurzelwachstum und Versickerung."],
				],
				"*Bodenverdichtung* drückt luft- und wasserführende Poren zu – Regen läuft dann schneller oberflächlich ab.",
			),
		],
		jobs: [
			"Protokolliere den Vergleich beider Bodenschalen sauber getrennt nach Aufbau, Beobachtung und Erklärung.",
			"Extra: Begründe zwei wirksame Schutzmaßnahmen gegen braunen Wasserabfluss an einem Ackerhang nach der Ernte.",
		],
		starts: [
			"Im Versuch bleiben … und … gleich; geändert wird nur …",
			"Im Becher der unbedeckten Schale beobachte ich …",
		],
		topic: "Bodenerosion im Versuch prüfen und Hänge schützen",
		note: "Pflanzendecke & Wurzeln schützen vor Erosion.",
	},
	{
		id: "lebensmittel",
		picture: foodOriginScene,
		finalLook: "3",
		hook: "Vergleiche saisonale Ware, beheiztes Gewächshaus und Import! Ist ein kurzer Transportweg immer am umweltfreundlichsten?",
		found:
			"*Regional* (Nähe) ≠ *saisonal* (Erntezeit) – ein *beheiztes Gewächshaus* kann im Winter sehr viel Energie brauchen. Prüfe immer alle Faktoren zusammen!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Saisonal & regional",
					say: "Wächst zur üblichen Erntezeit in der Nähe (z. B. heimischer Spargel im Frühjahr) – prüfe das Herkunftsschild!",
				},
				{
					text: "Beheiztes Gewächshaus",
					say: "Kurzer Weg, aber im Winter braucht die *Heizung* oft viel Energie – kurzer Weg allein reicht nicht!",
				},
				{
					text: "Import & Tierhaltung",
					say: "Bei Südspanien-Gemüse zählen *Wasserbedarf* und *Transport*; bei großer Tierhaltung *Futter, Gülle und Tierwohl*!",
				},
			],
		},
		pieces: [
			{
				title: "Regional und saisonal auseinanderhalten",
				text: "*Regional* nennt die Herkunft aus einem näheren Gebiet, *saisonal* das Angebot zur üblichen Erntezeit. Auf dem Wochenmarkt und im Supermarkt helfen *Herkunftsschilder*, die echte Herkunft zu prüfen.",
				look: "1",
				chips: [
					[
						c("map", "näheres Gebiet", "regional"),
						c("sun", "übliche Erntezeit", "saisonal"),
					],
				],
			},
			{
				title: "Warum ein kurzer Weg allein nicht reicht",
				text: "Eine regionale Tomate im Winter stammt oft aus einem *beheizten Gewächshaus* mit hohem Energiebedarf. Umgekehrt braucht Wintergemüse aus *Südspanien* zwar weniger Heizung, aber *Wasser* in trockener Region und Lkw-*Transport*.",
				look: "2",
				chips: [
					[
						c("fire", "Heizenergie im Winter", "Gewächshaus"),
						c("water", "Wasser + Transport", "Südspanien"),
					],
				],
			},
			{
				title: "Tierhaltung und Produktionskette mitdenken",
				text: "Lebensmittel durchlaufen Anbau oder Tierhaltung, Sortierung, Verarbeitung, Lagerung und Verkauf. Bei großen spezialisierten Geflügel- oder Schweinebetrieben sind *Futterbedarf*, *Energie*, *Gülle* und *Tierwohl* zentrale Prüfpunkte.",
				look: "3",
				chips: [
					[
						c("earth", "Anbau → Verarbeitung → Verkauf", "Weg"),
						c("land", "Futter · Gülle · Tierwohl", "Prüfpunkte"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Herkunft, Saison oder Anbauweise?",
				"Ordne jeden Hinweis am Einkaufsregal richtig zu.",
				[
					["herk", "Herkunft", "map"],
					["sais", "Saison", "sun"],
					["anb", "Anbauweise", "land"],
				],
				[
					["Auf dem Schild steht „Ursprung: Frankreich“", "herk", "Das nennt den Herkunftsstaat."],
					["Heimischer Spargel wird im Frühjahr geerntet", "sais", "Das nennt die typische Erntezeit."],
					["Tomaten wachsen im beheizten Gewächshaus", "anb", "Heizung gehört zu den Produktionsbedingungen."],
					["Gemüse stammt aus Folienkulturen mit Bewässerung", "anb", "Folientunnel und Bewässerung betreffen die Anbauweise."],
				],
				"Klasse! Du liest Herkunftsschilder und Produktionshinweise genau.",
			),
			talk(
				"Einkaufs-Check im Januar",
				"Kian will im Januar Tomaten kaufen. Hilf ihm fair abzuwägen!",
				"kian",
				"malin",
				[
					[
						"Die Tomaten aus Bayern haben nur 30 km Weg – dann sind sie im Januar sicher viel umweltfreundlicher als spanische, oder?",
						[
							["Nicht automatisch: Ein beheiztes Gewächshaus braucht im Winter oft sehr viel Energie!", "Genau! Kurzer Weg allein reicht zur Bewertung nicht.", true],
							["Ja, der Transportweg ist das einzige Kriterium, das zählt.", "Heizenergie, Wasserbedarf und Lagerung zählen genauso mit."],
							["In Bayern wachsen Tomaten im Winter im Freiland genauso wie im Juli.", "Tomaten sind frostempfindlich und brauchen im Winter geschützte, beheizte Anlagen."],
						],
					],
					[
						"Und was wäre im Januar eine echte saisonale Alternative aus der Region?",
						[
							["Winter- oder Lagergemüse wie Kohl, Karotten oder Äpfel, die ohne starke Heizung auskommen.", "Stark! Saisonal UND regional passen dann zusammen.", true],
							["Frische Erdbeeren direkt vom verschneiten Freilandfeld.", "Heimische Erdbeeren haben im Sommer Saison, nicht im Januar."],
							["Nur importierte Flugware ohne Herkunftsschild.", "Flugware hat hohe Emissionen, und Herkunft sollte prüfbar sein."],
						],
					],
				],
				"Leuchtet ein! Ich prüfe ab jetzt Saison, Herkunft und Anbauweise zusammen.",
				"Perfekt abgewogen!",
			),
			mark(
				"notes",
				"Zwei echte Prüfpunkte für spezialisierte Tierhaltung",
				"Tippe die zwei fachlich ZUTREFFENDEN Aussagen an.",
				[
					["Große spezialisierte Betriebe liefern hohe Mengen, werfen aber Fragen zu Futter, Gülle und Tierwohl auf.", "Genau! Nutzen und Belastungen gehören zusammen in die Bewertung.", true],
					["Auf einem Wochenmarkt stammt jede einzelne Kiste garantiert aus dem eigenen Dorf.", "Falsch: Auch dort hilft ein Blick aufs Herkunftsschild!"],
					["Für eine belastbare Umweltbewertung prüft man Herkunft, Saison, Anbauweise, Lagerung und Transport gemeinsam.", "Genau! Ein einzelnes Merkmal greift zu kurz.", true],
					["Regional bedeutet immer genau dasselbe wie saisonal.", "Falsch: Regional = Nähe, saisonal = übliche Erntezeit."],
				],
				"Stark! Du erkennst alle Stellschrauben beim Lebensmitteleinkauf.",
			),
		],
		tip: "Achte auf das Wort „Saison“ – meint es den Ort oder die Jahreszeit?",
		slips: [
			"Die Nähe zum eigenen Ort beschreibt „regional“, nicht „saisonal“.",
			"Saisonales Obst wächst zur passenden Jahreszeit und braucht kein Flugzeug.",
		],
		practice: [
			choice(
				"p1",
				"Warum hat regionales Gemüse nicht automatisch die geringere Umweltbelastung?",
				"Weil beheizte Gewächshäuser oder lange Kühllagerung viel Energie verbrauchen können.",
				[
					["Weil regionale Produkte grundsätzlich immer mit dem Flugzeug transportiert werden.", "Regionales Gemüse hat kurze Wege, kann aber hohe Heizenergie brauchen."],
					["Weil in Deutschland überhaupt kein Gemüse angebaut werden darf.", "In Deutschland wird viel Gemüse angebaut; die Anbauweise entscheidet mit."],
				],
				"Ein *kurzer Weg* allein genügt nicht – im Winter kann die *Heizenergie* im Gewächshaus schwer wiegen.",
				"Was braucht eine Tomate im kalten deutschen Winter, um überhaupt zu wachsen?",
			),
			choice(
				"p2",
				"Welche Angabe am Wochenmarkt- oder Supermarktschild verrät dir, ob ein Apfel wirklich aus der Nähe kommt?",
				"Das angegebene Herkunftsland bzw. die Anbauregion.",
				[
					["Der Verkauf auf einem lokalen Wochenmarkt allein.", "Auch Wochenmarktstände bieten oft zugekaufte Ware aus anderen Regionen an."],
					["Der Hinweis „frisch geerntet“ ohne Angabe des Ortes.", "Frische verrät nicht, wie weit oder wie die Ware erzeugt wurde."],
				],
				"Erst das *Herkunftsschild* (Staat/Region) zeigt zuverlässig, wo ein Produkt erzeugt wurde.",
				"Woran erkennst du objektiv den Ursprung einer Ware im Laden?",
			),
			tap(
				"p3",
				"Tippe die zwei Prüfpunkte an, die beim Wintergemüse aus Südspanien neben der Sonne kritisch zu betrachten sind.",
				[
					"Hoher Wasserbedarf in einer oft trockenen Region",
					"Langer Lkw-Transport bis nach Mitteleuropa",
					"Starkes Heizen wegen minus 20 °C Frost",
					"Fehlende Straßenverbindungen innerhalb Europas",
				],
				[0, 1],
				"In Südspanien liefern milde Winter viel Sonne, doch *Wasserbedarf*, *Arbeitsbedingungen* und *Transport* müssen geprüft werden.",
				"Welche zwei Belastungen entstehen durch trockene Anbauregion und große Entfernung?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Du willst für ein Schulprojekt vergleichen, ob im Januar eine bayerische Gewächshaustomate oder eine spanische Tomate weniger belastet. Welche Angaben brauchst du dafür unbedingt?",
				"Daten zu Heizenergie, Wasserbedarf und Transport.",
				[
					["Nur den Namen der beiden Supermarktketten und das Gewicht einer einzelnen Tomate.", "Supermarktname allein ersetzt keine Energie-, Wasser- und Transportdaten."],
					["Keine – regional gewinnt immer.", "Ohne Daten zur Gewächshausheizung ist ein Pauschalurteil unzulässig."],
				],
				"Ein faires Urteil vergleicht *Heizenergie*, *Wasserverbrauch* und *Transport* auf Basis konkreter Daten.",
			),
			bonusChoice(
				"b2",
				"Worin liegt der Unterschied zwischen einem „regionalen“ und einem „saisonalen“ Einkaufskriterium?",
				"Regional meint Nähe, saisonal meint die Erntezeit.",
				[
					["Regional gilt nur für Fleisch.", "Beide Kriterien gelten für Obst, Gemüse und viele weitere Lebensmittel."],
					["Saisonal bedeutet immer billiger, regional bedeutet immer teurer.", "Beide Begriffe beschreiben Erntezeit bzw. Nähe, keine Preisgarantie."],
				],
				"*Regional* betrifft den Raum (kurzer Weg), *saisonal* die Zeit (natürliche Ernte ohne starke Beheizung).",
			),
		],
		jobs: [
			"Entwirf eine kleine Herkunfts-Untersuchung für drei Obst- oder Gemüsesorten mit Karte und Einkaufskriterium.",
			"Extra: Vergleiche im Winter eine lokal beheizte Gewächshaustomate mit einer südspanischen Tomate und nenne fehlende Daten.",
		],
		starts: [
			"Auf den Herkunftsschildern notiere ich …",
			"Für mein Einkaufskriterium achte ich besonders auf …",
		],
		topic: "Herkunft, Saison, Anbauweise und Transport abwägen",
		note: "Regional ≠ saisonal · Heizung, Wasser & Weg prüfen.",
	},
	{
		id: "meer-fisch",
		picture: oceanFishingScene,
		finalLook: "1",
		hook: "Tauch ab ins Ökosystem Meer! Vergleiche Hochseefischerei, Aquakultur und den Weg von Plastikmüll.",
		found:
			"*Überfischung* und *Beifang* bedrohen Wildbestände; auch *Aquakultur* braucht genaue Prüfung – und gegen *Plastik* hilft Vermeidung an der Quelle!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Wildfang",
					say: "Wird mehr gefangen als nachwächst, entsteht *Überfischung* – ungewollt mitgefangene Tiere heißen *Beifang*!",
				},
				{
					text: "Aquakultur",
					say: "Gezielte Zucht in Anlagen (Fischgehege oder Muschelleinen) – Futter, Ausscheidungen und Wasserqualität prüfen!",
				},
				{
					text: "Plastikmüll",
					say: "Gelangt über Flüsse oder verlorene Netze ins Meer → Tiere verfangen sich oder fressen Plastikteilchen!",
				},
			],
		},
		pieces: [
			{
				title: "Hochseefischerei: Überfischung und Beifang",
				text: "*Hochseefischerei* fängt wild lebende Fische auf offenem Meer. Entnimmt man dauerhaft *mehr, als nachwächst*, schrumpft der Bestand (*Überfischung*). Ungewollt mitgefangene Tiere heißen *Beifang*.",
				look: "1",
				chips: [
					[
						c("fire", "Fang > Nachwuchs", "Überfischung"),
						c("water", "ungewollt im Netz", "Beifang"),
					],
				],
			},
			{
				title: "Aquakultur genau unterscheiden",
				text: "*Aquakultur* züchtet Tiere im Wasser – etwa Fische in Netzgehegen oder Muscheln an Leinen. Je nach Zuchtart und Standort können *Futterbedarf*, *Ausscheidungen*, *Krankheiten* oder entkommene Tiere die Umwelt belasten.",
				look: "2",
				chips: [
					[
						c("land", "Muschelleinen vs. Fischgehege", "Zuchtart"),
						c("sun", "Futter & Wasserqualität prüfen", "Folgen"),
					],
				],
			},
			{
				title: "Plastik im Meer – an der Quelle handeln",
				text: "Kunststoff gelangt über *Flüsse* oder *verlorene Fanggeräte* ins Meer und bleibt dort lange. Tiere verfangen sich oder nehmen kleinste Teilchen auf. Weniger *Einwegplastik*, saubere Entsorgung und bewusstes Einkaufen nach Art, Herkunft und Fangmethode helfen!",
				look: "3",
				chips: [
					[
						c("fire", "Flüsse & Geisternetze", "Eintrag"),
						c("land", "Einwegplastik vermeiden", "Handeln"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Wildfang, Aquakultur oder Plastikeintrag?",
				"Ordne jedes Beispiel aus dem Meer richtig zu.",
				[
					["wild", "Wildfang", "water"],
					["aqua", "Aquakultur", "land"],
					["plast", "Plastikeintrag", "fire"],
				],
				[
					["Ein Netz fängt Kabeljau und ungewollt weitere Meerestiere", "wild", "Ungewollt mitgefangene Tiere sind Beifang im Wildfang."],
					["Muscheln wachsen gezielt an Leinen für die Ernte", "aqua", "Gezielte Zucht in kontrollierten Anlagen ist Aquakultur."],
					["Ein abgerissenes Fangnetz treibt jahrelang im Ozean", "plast", "Verlorene Fanggeräte tragen viel Kunststoff ein."],
					["Fische werden in einem küstennahen Netzgehege gefüttert", "aqua", "Fischzucht im Netzgehege gehört zur Aquakultur."],
				],
				"Super! Alle drei Eingriffe ins Ökosystem Meer klar getrennt.",
			),
			talk(
				"Nachgefragt an der Fischtheke",
				"Frau Costa berät Malin zu Fisch aus Aquakultur. Prüfe das Werbeversprechen kritisch!",
				"costa",
				"malin",
				[
					[
						"Auf diesem Schild steht groß „Aquakultur = immer umweltfreundlich“! Stimmt das pauschal?",
						[
							["Nein, ich prüfe Zuchtart, Herkunft, Futter und Folgen für die Wasserqualität.", "Genau! Eine Muschelkultur wirkt ganz anders als eine intensive Fischzucht.", true],
							["Ja, Aquakultur hat grundsätzlich nie irgendwelche Auswirkungen aufs Wasser.", "Ungenutztes Futter, Ausscheidungen oder Krankheiten können das Wasser belasten."],
							["Aquakultur bedeutet, dass gar keine echten Tiere gezüchtet werden.", "In der Aquakultur werden Fische, Muscheln oder andere Wasserorganismen gezüchtet."],
						],
					],
					[
						"Und was hilft beim Einkauf und im Alltag wirklich gegen Plastik im Meer?",
						[
							["Einwegplastik reduzieren, Müll sauber entsorgen und beim Fisch auf Fangmethode achten.", "Stark! So senkst du den Eintrag schon an der Quelle.", true],
							["Plastik einfach in kleine Bäche werfen, weil Flüsse gar nicht ins Meer fließen.", "Gerade über Flüsse gelangt viel Müll ins Meer!"],
							["Gar nichts – Plastik löst sich im Meerwasser innerhalb einer Stunde komplett auf.", "Kunststoff bleibt sehr lange im Wasser und zerfällt in kleinste Teilchen."],
						],
					],
				],
				"Danke für die sachliche Einschätzung – kein Pauschalurteil mehr!",
				"Stark argumentiert!",
			),
			mark(
				"notes",
				"Zwei echte Gefahren für das Ökosystem Meer",
				"Tippe die zwei fachlich RICHTIGEN Aussagen an.",
				[
					["Wird dauerhaft mehr Fisch gefangen, als nachwächst, schrumpft der Bestand (Überfischung).", "Genau! Entnahme und Nachwuchs geraten aus dem Gleichgewicht.", true],
					["Beifang bezeichnet gezielt gezüchtete Muscheln an Leinen.", "Falsch: Beifang sind ungewollt mitgefangene Tiere."],
					["Verlorene Netze und Flussmüll bringen Plastik ins Meer, in dem sich Tiere verfangen können.", "Genau! Das bedroht viele Meeresarten direkt.", true],
					["Fischbestände im offenen Meer sind unendlich groß und können nie abnehmen.", "Falsch: Bei zu hohen Fangmengen brechen Bestände ein."],
				],
				"Klasse! Bestand, Beifang, Zucht und Müll sauber eingeordnet.",
			),
		],
		tip: "Achte auf die Vorsilbe „Bei-“: Was landet ungewollt mit im Netz?",
		slips: [
			"Gezielt gezüchtete Muscheln gehören zur Aquakultur, nicht zum Beifang.",
			"Verpackung hat nichts mit dem eigentlichen Fischfang auf See zu tun.",
		],
		practice: [
			choice(
				"p1",
				"Wann spricht man in der Fischerei von Überfischung?",
				"Wenn dauerhaft mehr Fisch entnommen wird, als natürlich nachwächst.",
				[
					["Wenn Fischer an einem Tag mehr Muscheln als Fische verkaufen.", "Entscheidend ist das Verhältnis von Fangmenge und Nachwuchs."],
					["Wenn Fische ausschließlich in kontrollierten Teichen gezüchtet werden.", "Das ist Aquakultur, nicht Überfischung von Wildbeständen."],
				],
				"Von *Überfischung* spricht man, wenn dauerhaft *mehr gefangen wird, als nachwachsen kann*, sodass der Bestand schrumpft.",
				"Vergleiche Fangmenge und natürliches Nachwachsen eines Bestands.",
			),
			choice(
				"p2",
				"Warum darf eine Aquakultur nicht pauschal als „immer nachhaltig“ bezeichnet werden?",
				"Weil je nach Zuchtart Futter, Ausscheidungen und Krankheiten das Wasser belasten können.",
				[
					["Weil in Aquakulturen grundsätzlich gar kein Wasser verwendet wird.", "Aquakultur findet immer in Wasseranlagen statt."],
					["Weil Zuchtanlagen im Meer keine Genehmigung und keinen Standort brauchen.", "Gerade Standort, Futter und Zuchtart entscheiden über die Umweltwirkung."],
				],
				"Muscheln an Leinen und intensiv gefütterte Fischgehege wirken sehr unterschiedlich – *Zuchtart, Futter und Wasserqualität* müssen geprüft werden.",
				"Welche möglichen Belastungen entstehen in dicht besetzten Netzgehegen?",
			),
			tap(
				"p3",
				"Tippe die zwei Hauptwege an, auf denen Plastik laut Lektion ins Meer gelangt.",
				[
					"Durch falsch entsorgten Müll über Flüsse",
					"Durch verlorene Fanggeräte und Netze auf See",
					"Durch die natürliche Atmung von Fischen",
					"Durch reines Schmelzwasser von Gletschern",
				],
				[0, 1],
				"Kunststoff gelangt vor allem über *Flüsse* und *verlorene Fanggeräte* ins Meer.",
				"Woher stammt der Kunststoff, der sich in den Ozeanen sammelt?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"In einer Fischzucht werden Raubfische mit Fischmehl aus wild gefangenen Kleinfischen gefüttert. Warum entlastet diese Zucht die wilden Meeresbestände nur begrenzt?",
				"Für das Futter werden weiter Wildfische gefangen.",
				[
					["Weil Zuchtfische im Gehege deutlich mehr Meerwasser verbrauchen als Wildfische.", "Entscheidend ist der Wildfischanteil im Futter, nicht der Wasserverbrauch."],
					["Fischmehl besteht aus Landpflanzen.", "Fischmehl wird häufig aus wild gefangenen Meeresfischen hergestellt."],
				],
				"Wird *Wildfisch zu Futter* für Zuchtfische verarbeitet, bleibt der Druck auf wilde Bestände bestehen!",
			),
			bonusChoice(
				"b2",
				"Warum reicht es beim Meeresschutz nicht aus, Müll nur an Badestränden einzusammeln?",
				"Weil weiter Plastik über Flüsse und Netze nachströmt.",
				[
					["Weil gesammelter Kunststoff an Stränden gar nicht recycelt oder entsorgt werden kann.", "Sammeln hilft lokal, stoppt aber den neuen Eintrag über Flüsse und Netze nicht."],
					["Weil die Strandsäuberung kaum Tiere erreicht.", "Sie hilft lokal am Strand, ersetzt aber keine Vermeidung an der Quelle."],
				],
				"Wirksamer Meeresschutz setzt *an der Quelle* an: weniger Einwegplastik, sichere Entsorgung und bessere Fanggeräte.",
			),
		],
		jobs: [
			"Vergleiche je eine konkrete Umweltwirkung von Hochseefischerei und Aquakultur.",
			"Extra: Ein Laden bewirbt Aquakultur-Fisch pauschal als nachhaltig. Nenne alle Angaben, die du vor einem Urteil prüfst.",
		],
		starts: [
			"Beim Wildfang auf hoher See kann …",
			"In der Aquakultur dagegen hängt die Umweltwirkung von … ab.",
		],
		topic: "Wildfang, Beifang, Aquakultur und Plastik im Meer",
		note: "Überfischung, Beifang, Zuchtart & Plastik vermeiden.",
	},
];
