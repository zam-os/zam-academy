// LB 6 — Tourismus (3 lessons).
import {
	tourismImpactScene,
	tourismMapScene,
	travelPlanScene,
} from "../scenes/s6-tourism";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	c,
	choice,
	mark,
	place,
	spot,
	talk,
	tap,
	tune,
} from "./make";

export const TOURISM_LESSONS: StudioLesson[] = [
	{
		id: "tourismusraeume",
		picture: tourismMapScene,
		finalLook: "3",
		hook: "Alpen, Costa del Sol, Paris oder See vor der Haustür! Woran erkennst du auf einer Karte, welche Urlaubsform wohin passt?",
		found:
			"Ordne Reiseformen nach *sichtbaren Kartenmerkmalen* (Küste, Höhe, Stadt) zu – *Pauschal-* und *Individualreisen* können beide nachhaltig sein!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Alpen & Gebirge",
					say: "Eine *Reliefkarte* mit Höhen und Skigebieten zeigt Orte für *Wintersport* und *Sommerwandern* (z. B. Tirol)!",
				},
				{
					text: "Mittelmeerküste",
					say: "Warme Küsten und Strände (z. B. Südspanien, Kreta) begünstigen *Badeurlaub*!",
				},
				{
					text: "Stadt & Region",
					say: "*Paris*, *Wien* und *Barcelona* (Stadt + Meer) locken mit Kultur; auch regionale Seen & Wälder bieten Erholung!",
				},
			],
		},
		pieces: [
			{
				title: "Natur- und Kulturmerkmale auf der Karte lesen",
				text: "Verschiedene Räume bieten verschiedene Ferien: *Alpen* (Wintersport, Wandern), *Mittelmeerküste* (Badeurlaub), *Skandinavien* (Nationalparks), Großstädte wie *Paris* und *Barcelona* (Städtetourismus) sowie *Seen und Wälder* in der eigenen Region!",
				look: "0",
				chips: [
					[
						c("map", "Höhe & Pisten → Gebirge", "Reliefkarte"),
						c("sun", "Küste → Meer · Museen → Stadt", "Merkmale"),
					],
				],
			},
			{
				title: "Mehrere Reiseformen an einem Ort",
				text: "Oft treffen mehrere Reiseformen zusammen: *Barcelona* verbindet Kultur in der Großstadt mit Mittelmeerstrand, und *Tirol* bietet im Winter Skifahren und im Sommer Bergwandern. Begründe eine Reiseform immer mit *sichtbaren Kartenmerkmalen*!",
				look: "3",
				chips: [
					[
						c("water", "Barcelona: Stadt + Meer", "Kombi"),
						c("land", "Tirol: Winter + Sommer", "Saisons"),
					],
				],
			},
			{
				title: "Pauschalreise, Individualreise und Nachhaltigkeit",
				text: "Bei einer *Pauschalreise* werden Leistungen gemeinsam gebucht, bei einer *Individualreise* stellst du sie selbst zusammen. *Nachhaltiger Tourismus* schont Umwelt und Alltag vor Ort und lässt Nutzen in der Region – das kann bei *beiden* Buchungsformen gelingen!",
				look: "2",
				chips: [
					[
						c("people", "gebündelt vs. selbst geplant", "Buchung"),
						c("land", "Umwelt & Alltag schonen", "nachhaltig"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Sommer am Meer, Winter im Gebirge oder Stadt?",
				"Ordne jedes Karten- und Ortsmerkmal der passenden Reiseform zu.",
				[
					["meer", "Sommer am Meer", "sun"],
					["berg", "Winter im Gebirge", "water"],
					["stadt", "Stadt", "people"],
				],
				[
					["Lange Sandstrände an der warmen Mittelmeerküste", "meer", "Küste und Wärme begünstigen Badeurlaub."],
					["Große Höhenlage, Skipisten und Bergbahnen", "berg", "Typische Merkmale eines alpinen Wintersportorts."],
					["Museen, historische Altstadt und dichter Nahverkehr", "stadt", "Kulturangebote prägen den Städtetourismus."],
					["Badebuchten auf Kreta im Hochsommer", "meer", "Typischer Schwerpunkt für sommerlichen Badeurlaub."],
				],
				"Super! Alle Urlaubsräume anhand konkreter Merkmale zugeordnet.",
			),
			spot(
				"Europas Urlaubsräume auf der Karte zeigen",
				"Tippe nacheinander auf Alpen/Tirol, Paris und die Costa del Sol.",
				"0",
				[
					["alps", 428, 224, "Alpen / Tirol", 40],
					["par", 322, 206, "Paris", 36],
					["cos", 224, 308, "Costa del Sol", 42],
				],
				[
					["Tippe auf den Gebirgsraum im Herzen Europas für Wintersport und Wandern.", "alps", "Die Alpen liegen im Süden Deutschlands und in Österreich."],
					["Tippe auf die französische Hauptstadt als Ziel für Städtetourismus.", "par", "Paris liegt im Norden Frankreichs."],
					["Tippe auf die sonnige Südküste Spaniens am Mittelmeer.", "cos", "Die Costa del Sol liegt ganz im Süden Spaniens."],
				],
				"Perfekt! Alle drei Urlaubsräume sicher auf der Europakarte gefunden.",
			),
			mark(
				"notes",
				"Zwei echte Aussagen über Buchungsformen und Karten",
				"Tippe die zwei fachlich ZUTREFFENDEN Aussagen an.",
				[
					["Sowohl Pauschalreisen als auch Individualreisen können nachhaltig gestaltet sein.", "Genau! Die Buchungsart allein entscheidet nicht über Nachhaltigkeit.", true],
					["Erholungsräume gibt es ausschließlich am Mittelmeer, niemals in der eigenen Region.", "Falsch: Auch Seen, Wälder und Berge vor Ort sind Erholungsräume."],
					["Für einen Bergort, der Sommergäste gewinnen will, helfen Relief- und Wanderkarten mit Schutzflächen.", "Genau! So prüfst du Wege, Höhen und empfindliche Naturräume.", true],
					["An einem Urlaubsort ist immer nur eine einzige Reiseform möglich.", "Falsch: Barcelona (Stadt + Meer) oder Tirol (Winter + Sommer) kombinieren mehrere."],
				],
				"Klasse! Kartenmerkmale, Reiseformen und Nachhaltigkeit sitzen.",
			),
		],
		tip: "Welche Informationen verraten dir auf einer Karte, ob es Berge und Schneeanlagen gibt?",
		slips: [
			"Währungen zeigen Geldarten, aber weder Berge noch Höhenlagen.",
			"Landesflaggen zeigen keine Höhen oder Skigebiete.",
		],
		practice: [
			choice(
				"p1",
				"Wie begründest du eine passende Reiseform für eine Region anhand einer Karte?",
				"Mit sichtbaren Merkmalen wie Küste, Höhe oder Stadtdichte.",
				[
					["Nach dem Buchungsweg der Reise.", "Ob pauschal oder individuell gebucht wird, steht nicht im Raummerkmal der Karte."],
					["Nach dem Namen der Landeswährung.", "Währungen verraten keine Natur- oder Kulturmerkmale für Urlaubsformen."],
				],
				"Nenne konkrete *Kartenmerkmale* (Küste, Höhenlage, Nationalparks, Stadtgröße) und erkläre, welche Aktivitäten sie ermöglichen.",
				"Worauf zeigst du auf der Karte, um deine Wahl zu belegen?",
			),
			choice(
				"p2",
				"Worin liegt der Unterschied zwischen einer Pauschalreise und einer Individualreise?",
				"Gebündelte Buchung gegen eigene Zusammenstellung.",
				[
					["Pauschalreisen führen nur ins Gebirge, Individualreisen nur an die Küste.", "Beide Buchungsformen gibt es für jedes Reiseziel."],
					["Individualreisen dürfen niemals öffentliche Verkehrsmittel nutzen.", "Auch selbst geplante Reisen können mit Bahn und Bus stattfinden."],
				],
				"Bei der *Pauschalreise* werden Anreise und Unterkunft als Paket gebucht; bei der *Individualreise* stellst du die Bausteine selbst zusammen.",
				"Wie werden Fahrt und Unterkunft jeweils gebucht?",
			),
			tap(
				"p3",
				"Tippe beide Beispiele an, die zu regionalen Erholungsräumen in der eigenen Umgebung zählen können.",
				[
					"Ein erreichbarer See zum Baden und Spazieren",
					"Wälder und Wanderwege in der näheren Umgebung",
					"Ein ausländisches Fernziel in Übersee",
					"Eine reine Industrie- oder Hafenanlage ohne Erholungsfläche",
				],
				[0, 1],
				"Als *Erholungsräume* dienen neben Fernzielen auch *Seen, Wälder und Berge* in der eigenen Region!",
				"Welche zwei Orte liegen gut erreichbar in der näheren Umgebung?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ein kleiner Bergort möchte im Sommer mehr Wanderer gewinnen. Welche Kartenangaben solltest du neben Wanderwegen unbedingt prüfen?",
				"Höhenunterschiede, ÖPNV und Schutzgebiete.",
				[
					["Nur Landeswährung und Grenzen.", "Damit prüfst du weder Gelände noch Naturschutz oder Anreise."],
					["Ausschließlich die Lage großer Güterhäfen und Autobahndreiecke im Nachbarland.", "Güterhäfen helfen bei der Planung verträglicher Sommerwege im Bergort nicht."],
				],
				"Eine gute Standortprüfung kombiniert *Relief* (Höhen), *Erreichbarkeit* (Haltestellen) und *Schutzflächen*!",
			),
			bonusChoice(
				"b2",
				"Warum ist die Aussage „Individualreisen sind immer nachhaltiger als Pauschalreisen“ falsch?",
				"Auch Einzelreisen können viel CO₂ erzeugen, Bahn-Pakete wenig.",
				[
					["Weil Individualreisen gesetzlich nur mit großen Kreuzfahrtschiffen stattfinden dürfen.", "Individualreisen können sehr unterschiedlich geplant werden."],
					["Weil Pauschalreisen niemals in Europa angeboten werden.", "Es gibt viele Pauschalreisen innerhalb Europas."],
				],
				"Über Nachhaltigkeit entscheiden *Anreise, Ressourcenverbrauch und Nutzen vor Ort* – nicht die Buchungsart allein.",
			),
		],
		jobs: [
			"Ordne Tirol, Barcelona und einen Erholungsort deiner Region passenden Reiseformen zu und begründe alle drei.",
			"Extra: Ein Bergort will im Sommer mehr Gäste gewinnen. Erkläre, welche Karte und Ortsmerkmale (inkl. Schutzflächen) du prüfst.",
		],
		starts: [
			"Tirol zeigt auf der Reliefkarte …, daher passen …",
			"Barcelona verbindet dagegen …",
		],
		topic: "Urlaubsräume in Europa, Kartenmerkmale und Buchungsformen",
		note: "Reiseform mit Kartenmerkmalen begründen · Buchung ≠ Nachhaltigkeit.",
	},
	{
		id: "tourismus-folgen",
		picture: tourismImpactScene,
		finalLook: "3",
		hook: "Skilift im Winter, Hotelstrand im Sommer: Wer gewinnt am Tourismus – und wer trägt die Belastungen?",
		found:
			"Trenne *Einkommen* (ökonomisch), *Wasser & Natur* (ökologisch) und *Wohnen & Alltag* (sozial) – prüfe auch den *Gesamtverbrauch*!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Alpen-Winter",
					say: "Bergbahnen schaffen Arbeit – aber *Beschneiung* braucht Wasser, Strom und Frost; unsicherer Schnee macht Investitionen riskant!",
				},
				{
					text: "Mittelmeer-Sommer",
					say: "Hotels schaffen Jobs – aber viele Gäste im trockenen Sommer erhöhen *Wasserbedarf*, Verkehr und *Wohnraumknappheit*!",
				},
				{
					text: "3 Maßstäbe",
					say: "Erst *ökonomisch*, *ökologisch* und *sozial* getrennt prüfen – dann ein begründetes Gesamturteil abwägen!",
				},
			],
		},
		pieces: [
			{
				title: "Wintertourismus in den Alpen abwägen",
				text: "Skilifte und Gastbetriebe schaffen *Einkommen und Arbeitsplätze*. Zugleich beanspruchen Pisten und Parkplätze *Fläche*, und *Beschneiung* braucht viel *Wasser, Energie* und ausreichend tiefe Temperaturen. Unzuverlässiger Schnee erhöht das wirtschaftliche Risiko!",
				look: "1",
				chips: [
					[
						c("land", "Einkommen & Arbeitsplätze", "Chance"),
						c("fire", "Fläche · Beschneiung · Risiko", "Belastung"),
					],
				],
			},
			{
				title: "Sommertourismus am Mittelmeer abwägen",
				text: "An der spanischen Mittelmeerküste bringen Gäste Nachfrage nach Hotels, Essen und Transport. In *trockenen Sommermonaten* steigt aber der Druck auf *Wasser, Entsorgung und Verkehr* – und *Ferienwohnungen* können Wohnraum für Anwohnende verknappen.",
				look: "2",
				chips: [
					[
						c("water", "Wassermangel im Sommer", "ökologisch"),
						c("people", "Wohnraum für Anwohnende", "sozial"),
					],
				],
			},
			{
				title: "Pro-Gast-Wert und Gesamtverbrauch prüfen",
				text: "Sparduschköpfe, Busangebote und Besucherlenkung helfen – aber prüfe genau: Sinkt der Wasserverbrauch *pro Gast* etwas, während sich die *Gästezahl verdoppelt*, steigt der *Gesamtverbrauch* am Ende trotzdem!",
				look: "3",
				chips: [
					[
						c("sun", "Verbrauch pro Gast UND gesamt", "Maßstab"),
						c("map", "Ganzjahres- & ÖPNV-Angebote", "Lösung"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Ökonomisch, ökologisch oder sozial?",
				"Ordne jede Tourismus-Folge der passenden Sichtweise zu.",
				[
					["oekon", "Ökonomisch", "land"],
					["oekol", "Ökologisch", "water"],
					["soz", "Sozial", "people"],
				],
				[
					["Einnahmen einer Bergbahn und regionaler Gastbetriebe", "oekon", "Einnahmen und Jobs gehören zur wirtschaftlichen Sicht."],
					["Hoher Wasserbedarf einer Hotelanlage im trockenen Sommer", "oekol", "Wasser ist vor Ort eine begrenzte natürliche Ressource."],
					["Anwohnende finden schwerer bezahlbaren Dauerwohnraum", "soz", "Wohnen und Alltag betreffen die soziale Teilhabe."],
					["Zusätzlicher Wasser- und Strombedarf für Schneekanonen", "oekol", "Ressourcenverbrauch zählt zur ökologischen Belastung."],
				],
				"Stark! Alle drei Sichtweisen sauber getrennt.",
			),
			tune(
				"Die Wasser-Falle im Küstenort aufdecken!",
				"Senke den Verbrauch pro Gast – und erhöhe dann die Gästezahl. Sieh, was mit dem Gesamtverbrauch passiert!",
				[
					{
						id: "l",
						label: "Liter / Gast",
						stops: ["150 l", "200 l", "250 l", "300 l"],
						slider: true,
					},
					{
						id: "g",
						label: "Übernachtungen",
						stops: ["100", "200", "300"],
					},
				],
				[3, 0],
				([li, gi]) => {
					const l = 150 + li * 50;
					const g = (gi + 1) * 100;
					return `${l} l × ${g} Nächte = ${(l * g).toLocaleString("de-DE")} l Gesamtverbrauch.`;
				},
				[
					[
						"Senke den Verbrauch pro Gast auf 200 l bei 100 Übernachtungen (Sparmaßnahme!).",
						([li, gi]) => li === 1 && gi === 0,
						"Schiebe „Liter / Gast“ auf 200 l (100 Nächte → 20 000 l statt 30 000 l).",
					],
					[
						"Erhöhe jetzt die Übernachtungen auf 300 bei 200 l – übertrifft der Gesamtverbrauch die alten 30 000 l?",
						([li, gi]) => li === 1 && gi === 2,
						"Stelle 300 Übernachtungen ein: 200 l × 300 = 60 000 l — doppelt so viel wie vorher!",
					],
				],
				"Aha-Effekt! Für ein Urteil zählen immer Wert pro Gast UND Gesamtzahl!",
				{ look: () => "2" },
			),
			talk(
				"Gemeinderat im Bergdorf",
				"Frau Gruber fragt, ob mehr Schneekanonen die beste Lösung sind. Hilf ihr mit einer Alternative und einem Maßstab!",
				"gruber",
				"malin",
				[
					[
						"Unser Bergdorf hat im Winter oft wenig Schnee. Sollen wir einfach doppelt so viele Schneekanonen kaufen?",
						[
							["Das braucht viel Wasser, Strom und Frost – sinnvoller wären naturschonende Sommerangebote und bessere Busverbindungen!", "Genau! So stärkt der Ort weitere Jahreszeiten statt das Risiko zu vergrößern.", true],
							["Ja, Schneekanonen funktionieren auch bei 20 °C ohne Wasser und Strom.", "Beschneiung braucht Wasser, Energie und Bedingungen zum Gefrieren!"],
							["Wir sollten überhaupt keine Gäste mehr empfangen, Arbeitsplätze spielen keine Rolle.", "Einkommen ist eine wichtige ökonomische Sicht, die mit bedacht wird."],
						],
					],
					[
						"Woran messen wir nach zwei Jahren, ob unsere Alternative wirklich erfolgreich ist?",
						[
							["Am Wasserverbrauch und daran, ob mehr Menschen ganzjährig Arbeit finden.", "Stark! So prüfst du ökologische UND ökonomische Wirkung messbar.", true],
							["Daran, ob möglichst viele neue Parkplätze asphaltiert wurden.", "Mehr Parkfläche allein zeigt weder Ressourcenschutz noch dauerhafte Arbeitsplätze."],
							["Erfolg im Tourismus lässt sich grundsätzlich nicht überprüfen.", "Wasserverbrauch, Gästezahlen und Arbeitsplätze sind klar messbar."],
						],
					],
				],
				"Überzeugend! Wir prüfen Wasser, Busangebot und Ganzjahres-Jobs.",
				"Stark abgewogen!",
			),
		],
		tip: "Welche Antwort betrifft eine natürliche Ressource statt Geld oder Jobs?",
		slips: [
			"Einnahmen für ein Hotel gehören zur ökonomischen Sicht.",
			"Ein Saison-Arbeitsplatz gehört zur ökonomischen/sozialen Sicht.",
		],
		practice: [
			choice(
				"p1",
				"Warum kann ein niedrigerer Wasserverbrauch pro Gast trotzdem zu einem höheren Gesamtverbrauch führen?",
				"Wenn die Gästezahl gleichzeitig stark wächst.",
				[
					["Weil Sparmaßnahmen im Hotel grundsätzlich nur im Winterhalbjahr messbar wirken.", "Sparen senkt den Einzelwert ganzjährig – die Gästezahl entscheidet über die Summe."],
					["Weil Touristen bei weniger Wasser pro Tag grundsätzlich länger in den Bergen bleiben.", "Es geht um das Produkt aus Verbrauch pro Gast und Gästezahl."],
				],
				"Steigt die *Zahl der Übernachtungen* stark an, kann der *Gesamtverbrauch* trotz Sparen pro Gast steigen!",
				"Multipliziere Verbrauch pro Übernachtung mit der Zahl der Übernachtungen.",
			),
			choice(
				"p2",
				"Welche soziale Folge kann starker Küstentourismus für die örtliche Bevölkerung haben?",
				"Ferienwohnungen verknappen dauerhaften Wohnraum.",
				[
					["Das Mittelmeer trocknet rasch aus.", "Das betrifft weder das Meer in einer Woche noch eine soziale Wohnungsfrage."],
					["Alle arbeiten an Bergbahnen.", "Das Hauptproblem in vielen Küstenorten ist knapper, teurer Wohnraum."],
				],
				"Konkurrieren *Ferienwohnungen* mit dauerhaftem Wohnen um Fläche, finden *Anwohnende* schwerer bezahlbare Wohnungen.",
				"Was passiert auf dem Wohnungsmarkt, wenn viele Wohnungen an Urlauber vermietet werden?",
			),
			tap(
				"p3",
				"Tippe beide Voraussetzungen an, die künstliche Beschneiung im Skigebiet unbedingt benötigt.",
				[
					"Ausreichend Wasser und Energie",
					"Temperaturen, bei denen Wasser gefrieren kann",
					"Temperaturen deutlich über dem Gefrierpunkt",
					"Betrieb ganz ohne Strom- und Wasseranschluss",
				],
				[0, 1],
				"*Beschneiung* beansprucht *Wasser* und *Energie* – und gelingt nur bei geeigneten *Gefrierbedingungen*.",
				"Was brauchen Schneekanonen an Ressourcen und Wetter?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ein Küstenort baut 500 neue Hotelbetten und rüstet alte Zimmer mit wassersparenden Armaturen aus. Welche zwei Messwerte brauchst du für ein ehrliches Urteil?",
				"Wasserverbrauch pro Übernachtung UND den gesamten Wasserverbrauch in der Hauptsaison.",
				[
					["Nur die Anzahl der Handtücher pro Zimmer ohne Blick auf den Wasserverbrauch.", "Handtücher allein zeigen den gesamten Wasserbedarf nicht."],
					["Allein den Wasserverbrauch eines einzelnen Zimmers im regnerischen Januar.", "Gerade die trockene Hauptsaison und die Gesamtsumme entscheiden."],
				],
				"Erst *Einzelwert* und *Gesamtverbrauch in der Hauptsaison* zeigen, ob die Entlastung tatsächlich wirkt!",
			),
			bonusChoice(
				"b2",
				"Warum macht eine Wintersaison mit unzuverlässigem Schnee hohe Investitionen in neue Skilifte wirtschaftlich riskant?",
				"Hohe Bau- und Betriebskosten stehen unsicheren Einnahmen bei kurzen Wintern gegenüber.",
				[
					["Weil bestehende Bergbahnen im Sommer grundsätzlich niemals gewartet werden dürfen.", "Es geht um hohe Investitionskosten bei unsicherer Auslastung im Winter."],
					["Weil Wanderer im Sommer grundsätzlich keine Bergbahnen betreten dürfen.", "Sommerbetrieb kann teils helfen, löst aber hohe reine Pisten- und Beschneiungskosten nicht automatisch."],
				],
				"Unsicherer Schnee trifft nicht nur die Natur, sondern erhöht auch das *ökonomische Risiko* für Betriebe und Gemeinden.",
			),
		],
		jobs: [
			"Vergleiche je eine Chance und eine Belastung im alpinen Wintersport und im mediterranen Sommertourismus.",
			"Extra: Empfiehl einem Bergdorf (mehr Schneekanonen) und einem Küstenort (mehr Hotelbetten) je eine Alternative mit messbarem Maßstab.",
		],
		starts: [
			"Sowohl in den Alpen als auch am Mittelmeer schafft Tourismus …",
			"Bei den Belastungen unterscheidet sich … von …",
		],
		topic: "Ökonomische, ökologische und soziale Tourismusfolgen",
		note: "Einkommen, Natur & Alltag trennen · Gesamtverbrauch prüfen!",
	},
	{
		id: "reiseplanung",
		picture: travelPlanScene,
		finalLook: "0",
		hook: "Von München nach Innsbruck: Warum ist die echte Fahrstrecke länger als die Luftlinie – und wie wägst du fair ab?",
		found:
			"*Luftlinie* hilft zur Orientierung, doch die echte *Streckenlänge* folgt Tälern & Kurven – entscheide nach *Bedürfnissen, Zeit, Kosten und Umwelt*!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Luftlinie vs. Weg",
					say: "Die *Luftlinie* verbindet direkt, aber die *Fahrstrecke* folgt Straßen und Schienen durch Kurven und Täler!",
				},
				{
					text: "Bahn vs. Auto",
					say: "Vergleiche *Tür-zu-Tür-Zeit*, *Kosten*, *Auslastung* und *Umwelt* – gut ausgelastete Bahn ist oft emissionsärmer pro Person!",
				},
				{
					text: "Barrierefrei & Quellen",
					say: "Prüfe *Aufzüge*, *Bahnsteigwechsel* und *Fußwege* per Karte, Luftbild & Fahrplan – und notiere jede Quelle!",
				},
			],
		},
		pieces: [
			{
				title: "Luftlinie und tatsächliche Fahrstrecke",
				text: "In Karte und virtuellem Globus eignet sich die *Luftlinie* zur groben Orientierung. Die echte *Streckenlänge* ist meist länger, weil Straßen und Bahnlinien *Kurven, Täler und das Gelände* entlangführen!",
				look: "0",
				chips: [
					[
						c("sun", "direkte Verbindung", "Luftlinie"),
						c("map", "folgt Straße/Schiene", "Fahrstrecke"),
					],
				],
			},
			{
				title: "Kriterien für Bahn und Auto vergleichen",
				text: "Für München–Innsbruck vergleichst du *Tür-zu-Tür-Zeit*, *Kosten*, *Umstiege*, *Auslastung* und *Umweltwirkung*. Oft ist eine *gut ausgelastete Bahn* pro Person emissionsärmer als ein wenig besetztes Auto – genau hängt es von Route, Strom und Fahrzeug ab.",
				look: "1",
				chips: [
					[
						c("land", "gut ausgelastete Bahn", "oft weniger CO₂"),
						c("fire", "Tür-zu-Tür · Kosten · Strom", "Prüfpunkte"),
					],
				],
			},
			{
				title: "Bedürfnisse, Barrierefreiheit und Quellen prüfen",
				text: "Braucht eine Klasse eine *stufenarme Anreise*, prüfst du *Aufzüge, Bahnsteigwechsel, Einstiegshilfen und Fußwege* mit *Karte, Luftbild/Realansicht und Fahrplan*. Notiere stets, aus welcher Quelle deine Angaben stammen – und entscheide erst, wenn alle mitkommen!",
				look: "2",
				chips: [
					[
						c("people", "Aufzug · Einstieg · Fußweg", "Barrierefrei"),
						c("water", "Karte · Luftbild · Fahrplan", "Quellen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Karte/Luftbild, Fahrplan oder Abwägung?",
				"Ordne jeden Schritt einer Reiseplanung dem richtigen Bereich zu.",
				[
					["karte", "Karte & Luftbild", "map"],
					["plan", "Fahrplan & Tarif", "sun"],
					["abw", "Abwägung", "land"],
				],
				[
					["Fußweg vom Bahnhof zur Jugendherberge und Eingang prüfen", "karte", "Karte und Luftbild zeigen Lage, Straßen und Zugänge."],
					["Abfahrtszeit, Umsteigezeit und Gruppenpreis nachschlagen", "plan", "Zeit und Kosten stehen im Fahrplan und Tarif."],
					["Einen etwas längeren, aber emissionsärmeren Weg begründet wählen", "abw", "Du gewichtest mehrere Kriterien gegeneinander."],
					["Aufzüge und stufenarme Bahnsteigwechsel an Bahnhöfen prüfen", "plan", "Angaben zur Barrierefreiheit liefert die Verkehrsauskunft."],
				],
				"Stark! Quellen, Daten und Abwägung sauber getrennt.",
			),
			talk(
				"Klassenfahrt nach Innsbruck planen",
				"Sofia braucht eine stufenarme Anreise. Hilf Lukas, alle fehlenden Angaben zusammenzutragen!",
				"sofia",
				"lukas",
				[
					[
						"Im Internet steht: „München–Innsbruck Luftlinie rund 100 km“. Reicht das für unsere Fahrzeit mit der Bahn?",
						[
							["Nein, die echte Fahrstrecke folgt Tälern und Kurven – für die Fahrzeit brauchen wir die reale Route und den Fahrplan!", "Genau! Luftlinie dient nur der groben Orientierung.", true],
							["Ja, Züge fahren in den Alpen immer genau schnurgerade entlang der Luftlinie.", "Auch Züge folgen Tälern und Gleisverläufen."],
							["Die Entfernung spielt bei einer Klassenfahrt gar keine Rolle.", "Strecke, Umstiege und Tür-zu-Tür-Zeit sind zentral."],
						],
					],
					[
						"Worauf müssen wir achten, bevor wir zwischen Bahn und Reisebus entscheiden?",
						[
							["Auf Aufzüge, Bahnsteigwechsel, Einstiegshilfen, barrierefreien Buszugang sowie Gesamtzeit, Preis und Umweltwirkung!", "Perfekt! Erst wenn alle mitfahren können, treffen wir die Wahl.", true],
							["Nur auf den Namen des Busfahrers – Stufen und Umstiege klären wir erst am Abfahrtstag.", "Barrierefreiheit muss vorab verbindlich geprüft werden."],
							["Immer das Auto mit je einer Person nehmen, weil das pro Person am wenigsten CO₂ verursacht.", "Ein wenig besetztes Auto verursacht pro Person meist mehr Emissionen."],
						],
					],
				],
				"Super geplant – so kann wirklich die ganze Klasse entspannt mitfahren!",
				"Klasse geplant!",
			),
			mark(
				"notes",
				"Zwei echte Grundsätze für eine saubere Reiseplanung",
				"Tippe die zwei ZUTREFFENDEN Aussagen an.",
				[
					["Halte bei der Reiseplanung fest, aus welcher Karte, welchem Luftbild oder Fahrplan deine Angaben stammen.", "Genau! So bleiben deine Zahlen jederzeit überprüfbar.", true],
					["Die Luftlinie zwischen zwei Alpenorten ist immer genauso lang wie die Straße durch die Täler.", "Falsch: Kurven, Umwege und Relief machen die Fahrstrecke länger."],
					["Für einen ehrlichen Zeitvergleich zählt die gesamte Tür-zu-Tür-Zeit inklusive Fußwegen und Umstiegen.", "Genau! Sonst fehlen wichtige Wege zum und vom Bahnhof.", true],
					["Ein virtueller Globus zeigt nur geschätzte Fantasiekarten ohne Maßstab.", "Falsch: Man kann damit Lage, Blickwinkel und Strecken prüfen."],
				],
				"Top! Route, Quellen, Barrierefreiheit und Kriterien sitzen.",
			),
		],
		tip: "Fahren Autos und Züge in den Bergen geradeaus durch die Luft oder entlang von Tälern?",
		slips: [
			"Die direkte Luftlinie ignoriert Kurven, Berge und Täler.",
			"Der Kartenrahmen misst nur das Papier, nicht den Weg.",
		],
		practice: [
			choice(
				"p1",
				"Was unterscheidet die Luftlinie von der tatsächlichen Streckenlänge einer Reise?",
				"Luftlinie verbindet direkt; die Strecke folgt Wegen.",
				[
					["Die Luftlinie gilt nur für Züge, die Streckenlänge nur für Flugzeuge.", "Im Gegenteil: Züge und Autos folgen realen Verkehrswegen."],
					["Die Streckenlänge ist im Gebirge grundsätzlich kürzer als die Luftlinie.", "Der direkte Weg (Luftlinie) ist immer die kürzestmögliche Distanz."],
				],
				"Die *Luftlinie* misst den direkten Abstand; die *Streckenlänge* folgt tatsächlichen Straßen oder Schienen durch Täler und Kurven.",
				"Welche Verbindung ist kürzer – geradeaus oder entlang von Straßen?",
			),
			choice(
				"p2",
				"Warum ist eine gut ausgelastete Bahn oft pro Person emissionsärmer als ein wenig besetztes Auto?",
				"Weil sich der Energiebedarf auf viele Fahrgäste verteilt.",
				[
					["Weil ein Zug grundsätzlich keinerlei Energie zum Fahren benötigt.", "Züge brauchen Energie (meist Strom), teilen sie aber auf viele Menschen."],
					["Weil Pkw grundsätzlich nur auf kurzen Ortsstrecken eingesetzt werden.", "Entscheidend sind Auslastung, Antrieb und Strommix, nicht die Ortsgrenze."],
				],
				"Viele Fahrgäste teilen sich den Energieverbrauch – konkret hängen Emissionen auch von *Strommix, Fahrzeug und Route* ab.",
				"Auf wie viele Menschen verteilt sich der Energiebedarf bei Zug vs. fast leerem Pkw?",
			),
			tap(
				"p3",
				"Tippe die zwei Quellen an, mit denen du den Weg vom Bahnhof zum Ziel und den Hauseingang prüfst.",
				[
					"Eine detaillierte Ortskarte",
					"Ein Luftbild oder eine Realansicht",
					"Ein veralteter Prospekt ohne Straßenplan",
					"Eine reine Liste europäischer Währungen",
				],
				[0, 1],
				"*Karte* und *Luftbild/Realansicht* ergänzen den Fahrplan perfekt für Wege, Umgebung und Zugänge!",
				"Welche zwei geographischen Darstellungen zeigen Straßen und Gebäude realitätsnah?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Für eine Klassenfahrt stehen Bahn (1 Umstieg, 2 h 10 Min.) und Reisebus (direkt, 2 h 25 Min.) zur Wahl. Ein Schüler nutzt einen Rollstuhl. Was prüfst du ZUERST?",
				"Aufzüge, stufenfreien Umstieg und Einstiegshilfen bei der Bahn sowie barrierefreien Zugang beim Bus.",
				[
					["Welche Verbindung im Prospekt den niedrigsten Einzelpreis ohne Umstiege verspricht.", "Ein günstiger Preis hilft nicht, wenn ein Klassenmitglied nicht einsteigen kann."],
					["Wie groß der Unterschied zwischen Luftlinie und Fahrstrecke in Prozent genau ist.", "Die Luftlinie klärt keine Barrierefreiheit."],
				],
				"Grundbedürfnisse wie *Barrierefreiheit* müssen zuerst gesichert sein, bevor Zeit, Kosten und Umwelt abgewogen werden!",
			),
			bonusChoice(
				"b2",
				"Warum reicht beim Vergleich Auto vs. Bahn die reine Zugfahrzeit im Fahrplan oft nicht aus?",
				"Wege zum Bahnhof und Umstiege zählen mit.",
				[
					["Fahrpläne nennen keine Zeiten.", "Fahrpläne nennen genaue Zugzeiten, aber nicht deinen persönlichen Weg zum Bahnhof."],
					["Weil Autos keine Parkplatzsuche und keine Staus haben können.", "Auch beim Auto zählen Stau und Parken zur echten Tür-zu-Tür-Zeit!"],
				],
				"Nur die *Tür-zu-Tür-Zeit* erfasst alle Wege realistisch – auf beiden Seiten!",
			),
		],
		jobs: [
			"Plane eine Reise München–Innsbruck und nenne drei Angaben aus unterschiedlichen Quellen (Fahrplan, Karte, Luftbild).",
			"Extra: Deine Klasse braucht eine stufenarme Anreise (Bahn vs. Reisebus). Begründe, welche Informationen für die Entscheidung fehlen.",
		],
		starts: [
			"Für die Reise München–Innsbruck prüfe ich zuerst …",
			"Mit Karte und Luftbild ergänze ich …",
		],
		topic: "Reiseplanung: Luftlinie vs. Weg, Kriterien und Barrierefreiheit",
		note: "Konkrete Bedürfnisse, Tür-zu-Tür-Zeit & Quellen prüfen.",
	},
];
