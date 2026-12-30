// LB 5 — Energie (3 lessons).
import { bonusLampDiagram } from "../scenes/bonus";
import {
	energyCalcScene,
	energySourcesScene,
	nordlinkScene,
} from "../scenes/s5-energy";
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

export const ENERGY_LESSONS: StudioLesson[] = [
	{
		id: "energiequellen",
		picture: energySourcesScene,
		finalLook: "2",
		hook: "Nordsee, Norwegen, Südspanien: Wo liegen Europas Energiequellen – und warum hat jede Quelle auch Folgen?",
		found:
			"*Fossile* Vorräte sind begrenzt und setzen *CO₂* frei; *erneuerbare* Quellen hängen vom *Standort* ab und brauchen ebenfalls Platz & Rohstoffe!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Fossil (Nordsee)",
					say: "*Kohle, Erdöl, Erdgas* entstanden geologisch sehr langsam → begrenzt, auf menschlichen Zeitskalen *nicht erneuerbar*, CO₂!",
				},
				{
					text: "Erneuerbar",
					say: "*Wind* an Küsten, *Wasserkraft* in Norwegen, *Sonne* im Süden und *Erdwärme* entstehen fortlaufend neu!",
				},
				{
					text: "Folgen prüfen",
					say: "Auch Windräder und Solarparks brauchen *Rohstoffe und Fläche* – prüfe Standort, Kosten und Natur!",
				},
			],
		},
		pieces: [
			{
				title: "Fossile Energieträger: langsam entstanden, begrenzt",
				text: "*Kohle, Erdöl und Erdgas* sind *fossile* Energieträger. Sie entstanden über Millionen Jahre – viel langsamer, als Menschen sie verbrauchen. Auf menschlichen Zeitskalen sind sie *nicht erneuerbar*, und beim Verbrennen entsteht *CO₂*.",
				look: "1",
				chips: [
					[
						c("fire", "Kohle · Erdöl · Erdgas", "fossil"),
						c("earth", "begrenzt · CO₂", "Folgen"),
					],
				],
			},
			{
				title: "Erneuerbare Quellen und ihre Standorte in Europa",
				text: "*Wind, Sonne, Wasserkraft und Erdwärme* sind *erneuerbare* Quellen. In Europa passen sie zu verschiedenen Naturräumen: *Wind* an Küsten und Nordsee, *Wasserkraft* im gebirgigen Norwegen, *Solarstrom* im sonnenreichen Süden.",
				look: "2",
				chips: [
					[
						c("water", "Nordsee: Wind · Norwegen: Wasser", "Norden"),
						c("sun", "Südeuropa: viel Sonne", "Süden"),
					],
				],
			},
			{
				title: "Jede Energiequelle kritisch abwägen",
				text: "Auch erneuerbare Anlagen brauchen *Rohstoffe*, *Fläche* und oft *Speicher oder Netze* und können Tiere oder Gewässer beeinflussen. Beurteile eine Quelle – auch bei dir vor Ort – nach *Standort, Verfügbarkeit, Kosten und Umweltfolgen*!",
				look: "3",
				chips: [
					[
						c("land", "Fläche · Rohstoffe · Tiere", "Abwägung"),
						c("map", "Dach vs. Wiese prüfen", "vor Ort"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Fossil, erneuerbar oder Standortfrage?",
				"Ordne jedes Beispiel zur europäischen Energieversorgung zu.",
				[
					["foss", "Fossil", "fire"],
					["ern", "Erneuerbar", "land"],
					["stand", "Standortfrage", "map"],
				],
				[
					["Erdgas aus einer Lagerstätte in der Nordsee", "foss", "Erdgas stammt aus einem begrenzten, sehr alten Vorrat."],
					["Wind an einer offenen Meeresküste", "ern", "Luftbewegungen entstehen durch Sonnenenergie fortlaufend neu."],
					["Reicht die Wassermenge auch in trockenen Sommermonaten?", "stand", "Die Nutzung hängt stark vom zeitlichen Wasserangebot ab."],
					["Höhenunterschiede in norwegischen Gebirgstälern", "stand", "Gefälle bestimmt, ob Wasserkraft am Ort gut nutzbar ist."],
				],
				"Stark! Fossile, erneuerbare Quellen und Standortbedingungen klar getrennt.",
			),
			spot(
				"Europas Energiestandorte auf der Karte treffen",
				"Tippe nacheinander auf die drei Beispielregionen aus der Lektion.",
				"2",
				[
					["ns", 344, 152, "Nordsee", 40],
					["no", 404, 118, "Norwegen", 40],
					["es", 242, 304, "Südspanien", 42],
				],
				[
					["Tippe auf das Meer, wo Erdöl, Erdgas und starke Küstenwinde genutzt werden.", "ns", "Die Nordsee liegt zwischen Großbritannien, Norwegen und Deutschland."],
					["Tippe auf das Land mit hohen Gebirgen und viel Wasserkraft.", "no", "Norwegen liegt im Nordwesten Skandinaviens."],
					["Tippe auf die sonnenreiche Region im Südwesten Europas für Solarstrom.", "es", "Südspanien liegt ganz im Südwesten auf der Iberischen Halbinsel."],
				],
				"Top! Alle drei europäischen Energiestandorte sitzen.",
			),
			mark(
				"notes",
				"Zwei echte Abwägungen bei einer kommunalen Solaranlage",
				"Tippe die zwei fachlich ZUTREFFENDEN Aussagen an.",
				[
					["Ein geeignetes Schuldach nutzt bereits bebaute Fläche, kann aber weniger Platz oder Schatten haben.", "Genau! Vorteil und mögliche Grenze direkt benannt.", true],
					["Eine Solaranlage auf einer Wiese braucht weder Rohstoffe noch beansprucht sie Fläche.", "Falsch: Auch Solarparks beanspruchen Fläche und Material."],
					["Ein Gaskraftwerk lässt sich gezielt steuern, verbraucht aber begrenztes Gas und stößt CO₂ aus.", "Genau! Steuerbarkeit gegen Rohstoff- und Klimafolgen abgewogen.", true],
					["Fossile Lagerstätten füllen sich innerhalb weniger Jahre von selbst wieder auf.", "Falsch: Sie entstehen über geologisch extrem lange Zeiträume."],
				],
				"Klasse! Du bewertest Energiequellen differenziert und ehrlich.",
			),
		],
		tip: "Vergleiche, wie lange Erdgas entsteht und wie schnell Menschen es fördern.",
		slips: [
			"Täglich neu entstehende Energie wäre erneuerbar, nicht fossil.",
			"Meereswellen sind eine erneuerbare Bewegungsenergie, kein Erdgas.",
		],
		practice: [
			choice(
				"p1",
				"Warum sind fossile Energieträger auf menschlichen Zeitskalen nicht erneuerbar?",
				"Sie entstehen viel langsamer, als wir sie verbrauchen.",
				[
					["Weil sie erst nach dem Ausbau neuer Windparks entdeckt wurden.", "Ihr Alter beträgt Millionen Jahre, unabhängig von Windparks."],
					["Sie bestehen aus Regenwasser.", "Kohle, Öl und Gas entstanden aus organischen Resten über Jahrmillionen."],
				],
				"Abgebaute Lagerstätten von *Kohle, Erdöl und Erdgas* ersetzen sich auf menschlichen Zeitskalen nicht.",
				"Vergleiche Entstehungsdauer und Abbaugeschwindigkeit.",
			),
			choice(
				"p2",
				"Welche Energiequelle nutzt in Norwegen besonders günstig Gebirgsgefälle und viel Wasser?",
				"Wasserkraft in Gebirgstälern.",
				[
					["Erdöl aus Berggipfeln.", "Erdöl wird im Meer gefördert, nicht durch Gebirgsgefälle."],
					["Ausschließlich Solarstrom im dunklen Polarwinter.", "Im Winter gibt es in Nordeuropa besonders wenig Sonnenlicht."],
				],
				"Hohe Niederschläge und starkes Gefälle machen *Norwegen* zu einem wichtigen Standort für *Wasserkraft*.",
				"Welche erneuerbare Technik braucht fließendes Wasser und Höhenunterschiede?",
			),
			tap(
				"p3",
				"Tippe beide Belastungen an, die auch bei erneuerbaren Energieanlagen bedacht werden müssen.",
				[
					"Bedarf an Rohstoffen für Bau und Technik",
					"Flächenbedarf und mögliche Wirkung auf Tiere oder Gewässer",
					"Ständige Verbrennung von Millionen Tonnen Steinkohle",
					"Völliges Fehlen jeglicher Wartung auf ewig",
				],
				[0, 1],
				"Auch *erneuerbare Anlagen* brauchen *Rohstoffe* und *Fläche* und können Tiere oder Gewässer beeinflussen.",
				"Was benötigt der Bau von Windrädern, Solarparks oder Staumauern?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Eine Gemeinde will zwischen Solarmodulen auf dem Schuldach und einem Solarpark auf einer fruchtbaren Wiese wählen. Welche Abwägung ist am ausgewogensten?",
				"Dach schont freie Fläche, Wiese bietet mehr Platz, verdrängt aber Natur.",
				[
					["Die Wiese ist immer besser, weil auf Dächern physikalisch kein Strom erzeugt werden kann.", "Schuldächer liefern oft sehr gut nutzbaren Solarstrom."],
					["Beide Standorte sind völlig identisch.", "Flächennutzung, Ertrag, Verschattung und Kosten unterscheiden sich klar."],
				],
				"Erst der Vergleich von *Flächennutzung*, *Ertrag*, *Schatten* und *Kosten* ergibt eine fundierte Entscheidung.",
			),
			bonusTap(
				"b2",
				"Tippe die zwei erneuerbaren Energiequellen an, deren Stromerzeugung stark von Wetter oder Tageszeit schwankt.",
				["Sonneneinstrahlung", "Wind", "Erdwärme aus tiefen Gesteinsschichten", "Gespeicherte Steinkohle im Lager"],
				[0, 1],
				"*Sonne* und *Wind* schwanken stark nach Tageszeit und Wetter – genau deshalb sind Netze und Speicher wichtig!",
				"Welche zwei Quellen liefern nur Strom, wenn es hell ist oder die Luft sich bewegt?",
			),
		],
		jobs: [
			"Vergleiche eine Solaranlage und ein Gaskraftwerk mit je einem Vorteil und einer Belastung.",
			"Extra: Eine Gemeinde plant Solarstrom. Vergleiche Schuldach und Wiese als Standorte mit Bedingungen.",
		],
		starts: [
			"Eine Solaranlage nutzt Sonnenlicht, …",
			"Ein Gaskraftwerk dagegen kann gezielt laufen, …",
		],
		topic: "Fossile vs. erneuerbare Energiequellen und Standorte in Europa",
		note: "Standort, Verfügbarkeit, Kosten & Umwelt gemeinsam prüfen.",
	},
	{
		id: "nordlink",
		picture: nordlinkScene,
		finalLook: "1",
		hook: "Ein Seekabel quer durch die Nordsee! Warum wechselt die Stromrichtung zwischen Wilster und Tonstad ständig?",
		found:
			"*NordLink* tauscht *elektrische Energie* in beide Richtungen – bei Wind nach Norwegen, bei Bedarf Wasserkraft nach Deutschland!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Viel Wind in D",
					say: "Bei viel Windstrom in Norddeutschland fließt Strom über das Seekabel von *Wilster* nach *Tonstad* in Norwegen!",
				},
				{
					text: "Bedarf in D",
					say: "Weht wenig Wind, liefert norwegische *Wasserkraft* umgekehrt Strom durch *NordLink* nach Deutschland!",
				},
				{
					text: "Netze & Folgen",
					say: "*Kabel* tragen Strom, *Pipelines* Öl/Gas – prüfe Kosten, Meeresboden und Akzeptanz am Landanschluss!",
				},
			],
		},
		pieces: [
			{
				title: "Stromkabel und Pipelines unterscheiden",
				text: "Europa ist über Grenzen hinweg vernetzt: *Elektrische Energie* fließt über *Freileitungen und Seekabel*, während *Erdgas und Erdöl* durch *Pipelines* transportiert werden. Unterschiedliche Energieträger brauchen eigene Netze.",
				look: "3",
				chips: [
					[
						c("map", "Kabel & Leitungen = Strom", "Stromnetz"),
						c("fire", "Pipelines = Gas & Erdöl", "Rohre"),
					],
				],
			},
			{
				title: "NordLink: Wilster ↔ Tonstad in beide Richtungen",
				text: "Das Seekabel *NordLink* verbindet *Wilster* (Schleswig-Holstein) durch die *Nordsee* mit *Tonstad/Ertsmyra* (Südnorwegen). Weil *Angebot und Bedarf* zu verschiedenen Zeiten wechseln, kann Strom je nach Lage *in beide Richtungen* fließen!",
				look: "1",
				chips: [
					[
						c("water", "Wind (D) → Norwegen", "Richtung 1"),
						c("land", "Wasserkraft (NO) → D", "Richtung 2"),
					],
				],
			},
			{
				title: "Ökonomisch, ökologisch und sozial abwägen",
				text: "Für ein begründetes Urteil über eine Grenzleitung zählen drei Sichtweisen zusammen: *ökonomisch* (Bau- und Betriebskosten, Versorgung), *ökologisch* (Eingriff in Meeresboden und Natur) und *sozial* (Strompreise, Akzeptanz am Landanschluss).",
				look: "3",
				chips: [
					[
						c("sun", "Kosten & Versorgung", "ökonomisch"),
						c("people", "Meeresboden & Anwohnende", "ökol. & sozial"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Ökonomisch, ökologisch oder sozial?",
				"Ordne jeden Prüfpunkt rund um NordLink der passenden Sichtweise zu.",
				[
					["oekon", "Ökonomisch", "sun"],
					["oekol", "Ökologisch", "land"],
					["soz", "Sozial", "people"],
				],
				[
					["Kosten für Bau, Betrieb und Wartung des Seekabels", "oekon", "Kosten und Wirtschaftlichkeit sind ökonomische Fragen."],
					["Eingriffe beim Verlegen des Kabels in den Meeresboden", "oekol", "Folgen für Lebensräume betreffen die Ökologie."],
					["Akzeptanz und Mitsprache der Menschen am Landanschluss", "soz", "Betroffenheit und Teilhabe vor Ort sind soziale Fragen."],
					["Zuverlässige Stromversorgung für Betriebe beider Länder", "oekon", "Versorgungssicherheit hat großen wirtschaftlichen Nutzen."],
				],
				"Stark! Alle drei Nachhaltigkeits-Sichtweisen sicher angewendet.",
			),
			talk(
				"Schaltwarte an der Nordsee",
				"Ingenieur Nils erklärt Kian den Austausch über NordLink. Hilf bei der Entscheidung!",
				"nils",
				"kian",
				[
					[
						"Gerade weht starker Wind an der deutschen Küste – wir haben mehr Windstrom als Bedarf. Wohin fließt der Strom jetzt?",
						[
							["Nach Norden über die Nordsee Richtung Norwegen, wo Stauseen geschont werden können!", "Genau! So nutzen beide Länder überschüssigen Windstrom sinnvoll.", true],
							["Gar nicht – ein Seekabel kann Strom grundsätzlich nur von Nord nach Süd leiten.", "NordLink kann die Flussrichtung je nach Angebot und Bedarf wechseln!"],
							["Als flüssiges Erdgas durch eine Gas-Pipeline nach Wilster.", "NordLink ist ein Stromkabel, keine Erdgas-Pipeline."],
						],
					],
					[
						"Und wenn bei uns Flaute herrscht und viele Geräte laufen?",
						[
							["Dann kann norwegische Wasserkraft umgekehrt Strom nach Deutschland liefern.", "Perfekt! Genau dieser wechselseitige Ausgleich macht die Leitung wertvoll.", true],
							["Dann muss erst ein neues Kabel in Gegenrichtung gebaut werden.", "Dasselbe Kabel tauscht Strom in beide Richtungen aus."],
							["Dann speist das Seekabel statt Strom plötzlich Erdgas ins Netz.", "Elektrische Kabel leiten ausschließlich elektrischen Strom."],
						],
					],
				],
				"Genau so funktioniert europäischer Stromaustausch!",
				"Perfekt gesteuert!",
			),
			mixer(
				"Bedingtes Urteil für einen Landanschluss formulieren",
				"Wähle jeweils den fachlich treffenden Baustein.",
				["0", "1", "2", "3"],
				[
					[
						"NordLink verbindet über die Nordsee das deutsche Netz bei Wilster mit Südnorwegen bei",
						[
							["Tonstad/Ertsmyra", "Genau: Dort treffen Seekabel und norwegisches Stromnetz zusammen.", true],
							["Innsbruck am Brenner", "Innsbruck liegt in den Alpen, nicht an der Nordsee."],
							["Barcelona am Mittelmeer", "Barcelona liegt in Spanien am Mittelmeer."],
						],
						".",
					],
					[
						"Für eine faire Entscheidung am Landanschluss verbinde ich Versorgung und Kosten mit",
						[
							["Naturschutz und Beteiligung der Anwohnenden", "Genau: So treffen ökonomische, ökologische und soziale Sicht zusammen.", true],
							["ausschließlich der maximalen Kabelspannung", "Technische Werte allein ersetzen keine Abwägung von Natur und Anwohnenden."],
							["dem Verzicht auf jegliche Planungsunterlagen", "Ohne Planungsunterlagen und Alternativen bleibt das Urteil schwach."],
						],
						".",
					],
					[
						"Für den Transport von Erdgas oder Rohöl nutzt Europa statt eines Stromkabels",
						[
							["Pipelines oder Tankschiffe", "Richtig: Verschiedene Energieträger brauchen passende Netze.", true],
							["Hochspannungs-Freileitungen", "Freileitungen leiten Strom, kein Gas oder Öl."],
							["regionale Eisenbahngleise ohne Tankwagen", "Für große Mengen Gas oder Öl sind Pipelines oder Tanker ausgelegt."],
						],
						".",
					],
				],
				"Top! Lage, Richtung und Drei-Säulen-Urteil komplett im Griff.",
			),
		],
		tip: "Wofür steht ein Hochspannungs-Seekabel – für Gas, Öl oder Strom?",
		slips: [
			"Erdgas fließt durch Pipelines, nicht durch ein Strom-Seekabel.",
			"Rohöl wird per Pipeline oder Tanker transportiert, nicht per Kabel.",
		],
		practice: [
			choice(
				"p1",
				"Warum kann die Stromrichtung in einer Grenzleitung wie NordLink wechseln?",
				"Weil Angebot und Bedarf zu verschiedenen Zeiten schwanken.",
				[
					["Die Nordsee dreht ständig um.", "Die Stromrichtung im Kabel folgt Stromangebot und Bedarf, nicht den Gezeiten."],
					["Weil Seekabel grundsätzlich jede Nacht automatisch umgedreht werden müssen.", "Die Richtung wird nach Bedarf im Stromnetz gesteuert."],
				],
				"Haben die verbundenen Länder zu unterschiedlichen Zeiten *Überschuss oder Bedarf*, fließt Strom mal nach Norden, mal nach Süden.",
				"Wann liefert Deutschland nach Norwegen und wann Norwegen nach Deutschland?",
			),
			choice(
				"p2",
				"Welche beiden Gebiete verbindet NordLink durch die Nordsee?",
				"Norddeutschland und Südnorwegen.",
				[
					["Spanien und Kreta.", "NordLink verläuft durch die Nordsee zwischen Deutschland und Norwegen."],
					["Bayern und Paris.", "Die Anschlüsse liegen bei Wilster (Schleswig-Holstein) und Tonstad (Norwegen)."],
				],
				"*NordLink* verbindet *Wilster* in Norddeutschland mit *Tonstad/Ertsmyra* in Südnorwegen.",
				"Welche zwei Staaten liegen an den Endpunkten der Nordsee-Stromleitung?",
			),
			tap(
				"p3",
				"Tippe die zwei passenden Paare aus Energieträger und Netz an.",
				[
					"Elektrische Energie → Freileitung oder Seekabel",
					"Erdgas und Erdöl → Pipeline",
					"Erdgas → Hochspannungs-Seekabel",
					"Elektrische Energie → offener Flusskanal",
				],
				[0, 1],
				"*Strom* nutzt Kabel und Freileitungen; *Erdgas und Erdöl* werden über *Pipelines* transportiert.",
				"Welches Transportnetz passt jeweils zu Strom und zu Gas/Öl?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ein Ort nahe einem geplanten Landanschluss begrüßt die Versorgungssicherheit, fürchtet aber Eingriffe in Küstennatur und Ortsbild. Was kennzeichnet ein gutes bedingtes Urteil?",
				"Es verbindet Kosten, Naturschutz und Mitsprache mit Planungsdaten.",
				[
					["Es lehnt das Projekt pauschal ab, ohne Nutzen oder Alternativen überhaupt zu prüfen.", "Ein fundiertes Urteil wägt Nutzen, Alternativen und Bedingungen ab."],
					["Es ignoriert Umwelt und Anwohnende völlig.", "Ökologische und soziale Sicht gehören verbindlich dazu."],
				],
				"Ein *bedingtes Urteil* verknüpft *ökonomische*, *ökologische* und *soziale* Kriterien und benennt nötige Unterlagen.",
			),
			bonusChoice(
				"b2",
				"Wieso profitieren gerade Deutschland (viel Wind) und Norwegen (viel Wasserkraft) vom Austausch über NordLink?",
				"Windschwankungen lassen sich mit speicherbarer Wasserkraft ausgleichen.",
				[
					["Weil es in Deutschland gar keinen Wind und in Norwegen kein Wasser gibt.", "Genau umgekehrt: Beide Länder bringen ihre jeweilige Stärke ein."],
					["Weil Strom über Seekabel kostenlos entsteht, ohne ein Kraftwerk zu bauen.", "Die Leitung erzeugt keinen Strom, sondern verteilt vorhandenen Strom sinnvoll."],
				],
				"*Windstrom* schwankt stark, während *Wasserkraft-Stauseen* flexibel regeln können – beide Systeme ergänzen sich!",
			),
		],
		jobs: [
			"Verorte NordLink genau und erkläre je einen möglichen Vorteil für Deutschland und für Norwegen.",
			"Extra: Formuliere für einen Ort nahe einem Landanschluss ein bedingtes Urteil aus ökonomischer, ökologischer und sozialer Sicht.",
		],
		starts: [
			"Das Seekabel NordLink verbindet … mit … durch …",
			"Beide Länder profitieren, weil …",
		],
		topic: "NordLink, europäische Energienetze und Drei-Säulen-Abwägung",
		note: "Stromrichtung wechselt · Start, Weg & alle 3 Sichtweisen prüfen.",
	},
	{
		id: "energie-vor-ort",
		picture: energyCalcScene,
		finalLook: "0",
		hook: "Rechne den Stromverbrauch einer Lampe nach! Wie viel sparst du in 5 Stunden beim Wechsel von 60 W auf 10 W?",
		found:
			"*Energie (kWh) = Leistung (kW) · Zeit (h)* – trenne in der Schule immer *Energiequelle*, *Lieferweg* und *Nutzung*!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "60 W vs. 10 W",
					say: "5 h Betrieb: 60 W = 0,06 kW · 5 h = *0,30 kWh*; 10 W = 0,01 kW · 5 h = *0,05 kWh* → *0,25 kWh gespart*!",
				},
				{
					text: "Doppelte Zeit",
					say: "Bei gleicher Leistung (100 W = 0,1 kW): 3 h → *0,3 kWh*, aber 6 h → *0,6 kWh* (doppelt so viel)!",
				},
				{
					text: "Schule trennen",
					say: "Trenne *Quelle* (Sonne/Gas), *Lieferweg* (Netz/Fernwärme) und *Nutzung* (Licht/Heizung) – Zähler ablesen nur mit Erlaubnis!",
				},
			],
		},
		pieces: [
			{
				title: "Quelle, Lieferweg und Nutzung trennen",
				text: "Eine Schule braucht Energie für *Wärme* (z. B. *Wärmepumpe*, *Fernwärme*) und *Strom* (z. B. eigene *Photovoltaikanlage* plus Stromnetz). Trenne immer *Energiequelle*, *Lieferweg* und *Nutzung* – geschützte Zähler liest nur das zuständige Personal ab!",
				look: "2",
				chips: [
					[
						c("sun", "Sonne · Gas · Umweltwärme", "Quelle"),
						c("map", "Netz · Fernwärme → Licht/Heizung", "Weg & Nutzung"),
					],
				],
			},
			{
				title: "Elektrische Energie in kWh berechnen",
				text: "Bei gleichbleibender Leistung gilt: *Energie (kWh) = Leistung (kW) · Betriebszeit (h)*. Dabei sind *1 000 W = 1 kW*. Beispiel: *100 W* (= 0,1 kW) über *3 h* ergeben *0,3 kWh*. Doppelte Laufzeit bei gleicher Leistung = doppelter Verbrauch!",
				look: "1",
				chips: [
					[
						c("fire", "kWh = kW · h", "Formel"),
						c("water", "100 W · 3 h = 0,3 kWh", "Beispiel"),
					],
				],
			},
			{
				title: "Verbräuche fair vergleichen und sparen",
				text: "Vergleiche Verbrauchsdaten nur über *gleich lange Zeiträume* bei ähnlicher Nutzung. Beim *Heizen* spielt zusätzlich die *Außentemperatur* stark mit! Kleine Maßnahmen – wie Licht bei Tageslicht ausschalten – prüfst du über mehrere Tage.",
				look: "0",
				chips: [
					[
						c("land", "gleiche Dauer & Nutzung", "fair"),
						c("people", "Außentemperatur beim Heizen", "Einfluss"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Energiequelle, Lieferweg oder Nutzung?",
				"Ordne jedes Beispiel aus dem Schulgebäude richtig ein.",
				[
					["quelle", "Energiequelle", "sun"],
					["weg", "Lieferweg", "map"],
					["nutz", "Nutzung", "land"],
				],
				[
					["Sonnenlicht auf der schuleigenen Photovoltaikanlage", "quelle", "Die Anlage wandelt Sonnenstrahlung in elektrischen Strom um."],
					["Rohrleitungen einer Fernwärmeversorgung ins Gebäude", "weg", "Sie liefern die Wärme von der Anlage bis in die Schule."],
					["Beleuchtung im Klassenzimmer während des Unterrichts", "nutz", "Hier wird elektrische Energie konkret genutzt."],
					["Stromnetz vom Umspannwerk bis zum Schulanschluss", "weg", "Das Netz bringt elektrischen Strom zum Gebäude."],
				],
				"Stark! Quelle, Lieferweg und Nutzung sauber auseinandergehalten.",
			),
			tune(
				"Lampen-Stromrechner testen",
				"Stelle erst die 60-W-Lampe für 5 h ein und prüfe danach die sparsame 10-W-Lampe!",
				[
					{
						id: "w",
						label: "Leistung",
						stops: ["10 W", "20 W", "30 W", "40 W", "50 W", "60 W"],
						slider: true,
					},
					{
						id: "h",
						label: "Laufzeit",
						stops: ["1 h", "2 h", "3 h", "4 h", "5 h", "6 h"],
						slider: true,
					},
				],
				[1, 0],
				([wi, hi]) => {
					const w = (wi + 1) * 10;
					const h = hi + 1;
					const kwh = ((w / 1000) * h).toFixed(2).replace(".", ",");
					return `${w} W (= ${(w / 1000).toFixed(2).replace(".", ",")} kW) · ${h} h = ${kwh} kWh`;
				},
				[
					[
						"Stelle 60 W und 5 h ein – wie viel kWh verbraucht die alte Lampe?",
						([wi, hi]) => wi === 5 && hi === 4,
						"Schiebe Leistung auf 60 W und Laufzeit auf 5 h → 0,30 kWh!",
					],
					[
						"Senke jetzt die Leistung auf 10 W bei 5 h – sieh den Unterschied!",
						([wi, hi]) => wi === 0 && hi === 4,
						"Lass die Laufzeit bei 5 h und stelle 10 W ein → nur 0,05 kWh!",
					],
				],
				"Klasse! 0,30 kWh − 0,05 kWh = 0,25 kWh Ersparnis in nur 5 Stunden.",
				{ look: ([_, hi]) => (hi === 4 ? "0" : "1") },
			),
			mark(
				"notes",
				"Zwei echte Grundregeln für eine Energie-Untersuchung in der Schule",
				"Tippe die zwei ZUTREFFENDEN Aussagen an.",
				[
					["Beim Vergleich von Heizdaten zweier Wochen muss auch die Außentemperatur berücksichtigt werden.", "Genau! Eine kältere Woche braucht auch ohne Verschwendung mehr Heizwärme.", true],
					["Schülerinnen und Schüler öffnen geschützte Technik- und Zählerräume einfach ohne Erlaubnis selbst.", "Falsch: Geschützte Anlagen liest nur das zuständige Personal ab!"],
					["Wärmezähler und Stromzähler erfassen getrennte Verbräuche für Heizen und elektrische Geräte.", "Genau! Beide Versorgungsarten werden getrennt untersucht.", true],
					["Eine Wärmepumpe kommt vollständig ohne elektrischen Strom aus.", "Falsch: Sie braucht Strom und nutzt zusätzlich Umweltwärme."],
				],
				"Top! Sicher, fachgerecht und vergleichbar geplant.",
			),
		],
		tip: "Die Leistung bleibt gleich – was ändert sich mit der Betriebszeit?",
		slips: [
			"Die Leistung (Watt) ist eine Geräteeigenschaft; sie bleibt gleich.",
			"Längere Laufzeit bei gleicher Leistung bedeutet mehr Energieverbrauch.",
		],
		practice: [
			choice(
				"p1",
				"Mit welcher Formel berechnest du die genutzte elektrische Energie in Kilowattstunden?",
				"Leistung (kW) · Zeit (h).",
				[
					["Watt plus Steckdosen.", "Die Steckdosenzahl gehört nicht in die Energieformel."],
					["Grad plus Kabellänge.", "Energie hängt von Leistung und Laufzeit ab."],
				],
				"Es gilt *Energie (kWh) = Leistung (kW) · Betriebszeit (h)* (mit 1 000 W = 1 kW).",
				"Welche zwei Größen multiplizierst du, um kWh zu erhalten?",
			),
			type(
				"p2",
				"Ein Gerät mit 100 W (= 0,1 kW) läuft 3 Stunden lang. Wie viel Energie in kWh nutzt es? (z. B. 0,5 kWh)",
				["0,3 kWh", "0,30 kWh", "0,3"],
				"100 W sind *0,1 kW*. Multipliziert mit *3 h* ergibt das *0,3 kWh*.",
				"Rechne 0,1 kW · 3 h.",
			),
			tap(
				"p3",
				"Tippe beide Dinge an, die für einen fairen Vergleich von Heizverbräuchen zweier Wochen wichtig sind.",
				[
					"Gleich langer Beobachtungszeitraum",
					"Blick auf die Außentemperatur in beiden Wochen",
					"Baujahr der Schulmöbel im Klassenraum",
					"Unterschiedliche Länge der verglichenen Wochen",
				],
				[0, 1],
				"Fair vergleichst du Heizdaten nur bei *gleich langem Zeitraum*, ähnlicher Nutzung und mit Blick auf die *Außentemperatur*.",
				"Welche zwei Bedingungen beeinflussen den Heizbedarf einer Woche stark?",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Eine Klasse tauscht eine 60-W-Lampe gegen eine 10-W-Lampe. Beide leuchten 5 Stunden am Tag (siehe Balkenvergleich). Wie viele kWh spart der Wechsel an einem Tag?",
				["0,25 kWh", "0,25"],
				"60 W = 0,06 kW → 0,06 · 5 h = 0,30 kWh; 10 W = 0,01 kW → 0,01 · 5 h = 0,05 kWh; Ersparnis: *0,25 kWh*!",
				"Wandle zuerst Watt in Kilowatt um (1 000 W = 1 kW), multipliziere mit der Laufzeit und bilde den Unterschied.",
				bonusLampDiagram,
			),
			bonusChoice(
				"b2",
				"Warum reicht eine einzelne Stromrechnung über ein ganzes Jahr allein nicht aus, um zu prüfen, ob Lichtausschalten in deinem Klassenraum gewirkt hat?",
				"Viele andere Räume, Geräte und Ferien stecken mit drin.",
				[
					["Weil Stromzähler grundsätzlich keine Lampen mitzählen können.", "Zähler erfassen sehr wohl die Beleuchtung, aber meist für ganze Bereiche zusammen."],
					["Lichtausschalten erhöht den Verbrauch.", "Ausgeschaltetes Licht verbraucht keinen Strom."],
				],
				"Für eine kleine Änderung brauchst du *passende, vergleichbare Teilzeiträume* und musst andere Einflüsse mitdenken!",
			),
		],
		jobs: [
			"Plane, wie du Wärme- und Stromversorgung deiner Schule mit Erlaubnis getrennt untersuchst.",
			"Extra: Berechne schrittweise die Energieersparnis in 5 Stunden beim Wechsel von einer 60-W- zu einer 10-W-Lampe.",
		],
		starts: [
			"Zuerst frage ich mit Erlaubnis nach …",
			"Danach trenne ich Wärme und Strom und vergleiche …",
		],
		topic: "Schulenergie, kWh-Formel und faire Verbrauchsvergleiche",
		note: "Quelle, Weg & Nutzung trennen · kWh = kW · h.",
	},
];
