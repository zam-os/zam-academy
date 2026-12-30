// LB 4 — Verkehr und Industrie (4 lessons).
import { bonusTrafficDiagram } from "../scenes/bonus";
import {
	brennerProfileScene,
	industryChainScene,
	trafficCountScene,
	transitEuropeScene,
} from "../scenes/s4-transport";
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
} from "./make";

export const TRANSPORT_LESSONS: StudioLesson[] = [
	{
		id: "verkehrswege",
		picture: transitEuropeScene,
		finalLook: "2",
		hook: "Verfolge Container von Rotterdam bis Mailand! Was unterscheidet Verkehrsweg, Knoten und Transit?",
		found:
			"Auf Verkehrskarten trennst du *Wege*, *Knoten* und *Verkehrsströme* – *Transit* führt durch ein Land mit Start und Ziel außerhalb!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Wasserweg Rhein",
					say: "Schiffbare Flüsse wie der *Rhein* (Rotterdam–Basel) tragen große Mengen – Häfen verbinden Schiff, Bahn und Lkw!",
				},
				{
					text: "Transit D",
					say: "*Rotterdam → Mailand über Deutschland*: Start UND Ziel liegen außerhalb Deutschlands → *Transitverkehr*!",
				},
				{
					text: "Knoten & Folgen",
					say: "*Knoten* (Häfen, Bahnhöfe, Flughafen München) ermöglichen den Wechsel – Durchgangsverkehr bringt Handel, aber auch Lärm & Abgase!",
				},
			],
		},
		pieces: [
			{
				title: "Vier Verkehrsträger im Vergleich",
				text: "*Straßen* erreichen Ziele direkt bis vor die Tür, die *Schiene* bündelt schwere Güter und viele Fahrgäste. *Wasserwege* tragen große Mengen, brauchen aber Häfen; *Flugzeuge* sind weit und schnell, verursachen aber oft hohe Emissionen pro Person.",
				look: "1",
				chips: [
					[
						c("map", "Straße: direkt · Schiene: bündelt", "Land"),
						c("water", "Schiff: große Menge · Flug: schnell", "Wasser & Luft"),
					],
				],
			},
			{
				title: "Wege, Knoten und Verkehrsströme",
				text: "Ein *Verkehrsweg* ist die Strecke (z. B. der Rhein), ein *Knoten* verknüpft Verkehrsmittel (Seehafen Rotterdam, Güterbahnhof, Flughafen München), und ein *Verkehrsstrom* zeigt die eigentliche Bewegung von Waren oder Menschen.",
				look: "3",
				chips: [
					[
						c("map", "Rhein · Schiene · Autobahn", "Weg"),
						c("people", "Hafen · Bahnhof · Flughafen", "Knoten"),
					],
				],
			},
			{
				title: "Deutschland als Transitland",
				text: "*Transit* ist Durchgangsverkehr durch ein Gebiet, bei dem *Start UND Ziel außerhalb* liegen (z. B. *Rotterdam–Mailand* über Deutschland). Zentrale Lage und dichte Netze fördern Versorgung und Handel, erzeugen aber auch Lärm, Abgase und Flächenbedarf.",
				look: "2",
				chips: [
					[
						c("fire", "Start & Ziel außerhalb", "Transit"),
						c("land", "Handel vs. Lärm & Abgase", "Abwägung"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Verkehrsweg, Knoten oder Verkehrsstrom?",
				"Ordne jedes Beispiel aus der Verkehrskarte richtig zu.",
				[
					["weg", "Verkehrsweg", "map"],
					["knoten", "Knoten", "people"],
					["strom", "Verkehrsstrom", "fire"],
				],
				[
					["Der Rhein zwischen Basel und Rotterdam", "weg", "Der Fluss dient hier als schiffbarer Wasserweg."],
					["Der Seehafen Rotterdam mit Gleisanschluss", "knoten", "Hier wechseln Container vom Schiff auf Bahn oder Lkw."],
					["Lkw rollen von den Niederlanden über Deutschland nach Italien", "strom", "Die Fahrt beschreibt eine Bewegung zwischen Regionen."],
					["Der Flughafen München als Umsteigepunkt", "knoten", "Flughäfen verbinden Luft- und Landverkehr."],
				],
				"Stark! Wege, Knoten und Ströme sauber getrennt.",
			),
			spot(
				"Transitroute auf der Karte abtippen",
				"Tippe nacheinander Start, Durchgangsland und Ziel der Beispielroute an.",
				"2",
				[
					["rot", 232, 134, "Rotterdam", 38],
					["deu", 458, 198, "Deutschland", 42],
					["mil", 412, 316, "Mailand", 38],
				],
				[
					["Tippe auf den Seehafen in den Niederlanden, wo der Container startet.", "rot", "Rotterdam liegt im Nordwesten an der Rheinmündung."],
					["Tippe auf das Durchgangsland in der Mitte der Route.", "deu", "Deutschland liegt zwischen den Niederlanden und Italien."],
					["Tippe auf das Ziel der Fahrt in Norditalien.", "mil", "Mailand liegt südlich der Alpen in Norditalien."],
				],
				"Perfekt verortet! Start und Ziel liegen außerhalb Deutschlands.",
			),
			mixer(
				"Container von Rotterdam nach Bayern bringen",
				"Wähle für jede Teilstrecke das passende Glied der Transportkette.",
				["1", "1", "3", "2"],
				[
					[
						"Im Seehafen Rotterdam wird der Container vom Seeschiff umgeladen auf",
						[
							["die Güterbahn Richtung Bayern", "Genau: Auf langen Hauptstrecken bündelt die Schiene schwere Lasten.", true],
							["ein kleines Binnenboot für Einzelpakete", "Für schwere Seecontainer auf langen Landstrecken ist die Güterbahn effizienter."],
							["ein Kurzstrecken-Frachtflugzeug", "Für Standardcontainer zwischen Rotterdam und Bayern ist Luftfracht zu teuer und emissionsstark."],
						],
						".",
					],
					[
						"Vom bayerischen Güterbahnhof bis direkt vor die Werkhalle übernimmt die letzte Strecke meist",
						[
							["ein Lkw", "Richtig: Straßen erreichen einzelne Betriebe direkt bis vor die Tür.", true],
							["ein großes Hochseeschiff", "In Bayern gibt es keinen direkten Meereshafen am Betrieb."],
							["ein weiteres Frachtflugzeug", "Für die kurze Feinverteilung ab dem Güterbahnhof eignet sich der Lkw."],
						],
						".",
					],
					[
						"Weil gute Verbindungen Handel erleichtern, aber Durchgangsverkehr auch Lärm verursacht, hat Transit",
						[
							["Chancen und Belastungen", "Genau: Beide Seiten gehören in die geographische Bewertung.", true],
							["ausschließlich Vorteile für alle", "Lärm, Abgase und Flächenbedarf belasten Anwohnende."],
							["überhaupt keinen Nutzen", "Handel und Versorgung profitieren deutlich von guten Netzen."],
						],
						".",
					],
				],
				"Klasse! Du planst Transportketten über mehrere Verkehrsmittel.",
			),
		],
		tip: "Prüfe bei jeder Route: Liegen sowohl Start als auch Ziel außerhalb Deutschlands?",
		slips: [
			"München und Hamburg liegen beide innerhalb Deutschlands – das ist Binnenverkehr.",
			"Berlin liegt innerhalb Deutschlands – Transit verlangt Start UND Ziel außerhalb.",
		],
		practice: [
			choice(
				"p1",
				"Wann zählt eine Güterfahrt als Transitverkehr für ein Land?",
				"Wenn Start und Ziel außerhalb liegen.",
				[
					["Start und Ziel liegen im Inland.", "Das ist Binnenverkehr innerhalb des Landes, kein Transit."],
					["Wenn die Ware nur innerhalb eines einzelnen Hafens auf einen Kran gehoben wird.", "Umladen im Hafen ist ein Knotenvorgang, noch kein Transit durch ein Land."],
				],
				"*Transitverkehr* durchquert ein Gebiet, während sowohl *Start als auch Ziel außerhalb* liegen.",
				"Wo liegen Beginn und Ende einer Durchgangsfahrt?",
			),
			choice(
				"p2",
				"Welche Funktion erfüllt ein Verkehrsknoten wie der Seehafen Rotterdam?",
				"Er verknüpft verschiedene Verkehrsmittel.",
				[
					["Er sperrt Übergänge dauerhaft ab.", "Knoten verbinden Verkehrsträger gerade miteinander."],
					["Er ersetzt sämtliche Schienen und Flüsse im gesamten Binnenland.", "Die Wege selbst bleiben nötig; der Knoten dient zum Wechseln."],
				],
				"An *Verkehrsknoten* (Häfen, Bahnhöfen, Flughäfen) wechseln Waren und Reisende zwischen verschiedenen Verkehrsträgern.",
				"Was passiert mit einem Container zwischen Seeschiff und Güterzug?",
			),
			tap(
				"p3",
				"Tippe beide Eigenschaften an, die besonders für den Wasserweg (Fluss/Kanal) typisch sind.",
				[
					"Trägt sehr große Gütermengen",
					"Braucht schiffbare Flüsse und Häfen",
					"Liefert direkt in jede steile Bergstraße",
					"Erreicht jedes Ziel in Europa in einer Stunde",
				],
				[0, 1],
				"*Wasserwege* eignen sich für große, schwere Mengen, sind aber auf schiffbare Flüsse, Kanäle und Häfen angewiesen.",
				"Was kann ein Binnenschiff besonders gut – und woran ist es gebunden?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Eine Güterbahnstrecke nach Italien ist zwei Wochen gesperrt und viele Lieferungen weichen auf Lkw aus. Welche Einschätzung trifft zu?",
				"Lieferungen bleiben möglich, doch Staus, Lärm und Abgase können je nach Auslastung steigen.",
				[
					["Die Ausweichfahrten auf der Autobahn verursachen grundsätzlich keinerlei zusätzliche Belastung.", "Zusätzliche Lkw erhöhen oft Engpässe, Lärm und Emissionen."],
					["Die Versorgung bricht sofort europaweit vollständig ab, weil Straßen keine Waren tragen können.", "Straßen können Lieferungen auffangen, bringen aber andere Folgen."],
				],
				"Straßentransport sichert kurzfristig Lieferungen, erzeugt aber oft mehr *Engpässe*, *Lärm* und *Emissionen*.",
			),
			bonusChoice(
				"b2",
				"Warum gilt eine Fahrt von Berlin nach Warschau NICHT als Transit durch Deutschland?",
				"Weil der Startort Berlin in Deutschland liegt.",
				[
					["Weil Polen und Deutschland keine gemeinsame Grenze besitzen.", "Beide Länder grenzen direkt aneinander."],
					["Weil zwischen beiden Städten ausschließlich Schiffe verkehren dürfen.", "Es geht um Start und Ziel, nicht um das Verkehrsmittel."],
				],
				"Für deutschen Transit müssen *Start UND Ziel außerhalb* liegen; Berlin → Warschau ist Grenz- bzw. Ausfuhrverkehr.",
			),
		],
		jobs: [
			"Beschreibe einen Containerweg von Rotterdam nach Bayern mit mindestens einem Wechsel des Verkehrsmittels.",
			"Extra: Die Bahnstrecke nach Italien ist gesperrt. Erkläre zwei Folgen, wenn Güter auf die Straße wechseln.",
		],
		starts: [
			"Der Container startet per Seeschiff im Hafen …",
			"Dort wird er umgeladen auf …",
		],
		topic: "Verkehrswege, Knoten, Transit und Verkehrsträger",
		note: "Wege, Knoten & Ströme trennen · Transit = durchqueren.",
	},
	{
		id: "brenner",
		picture: brennerProfileScene,
		finalLook: "2",
		hook: "Vergleiche Passstraße und Basistunnel am Brenner! Hilft ein neuer Bahntunnel automatisch gegen Lkw-Lärm?",
		found:
			"Eine *flachere Strecke* erleichtert schwere Güterzüge – doch ob Lkw auf die Bahn wechseln, hängt von *Zufahrten* und *Zugangebot* ab!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Passstraße",
					say: "Die Alpen bündeln Verkehr in Tälern und Pässen – starke Steigungen fordern viel Zugkraft und bringen Lärm!",
				},
				{
					text: "Basistunnel",
					say: "Zwischen *Innsbruck* (AT) und *Franzensfeste* (IT) sollen künftig längere, schwerere Güterzüge viel flacher fahren!",
				},
				{
					text: "Bau vs. Betrieb",
					say: "Beim *Bau* fallen Kosten, Flächen und Aushub an – im *Betrieb* entscheiden Zufahrtsstrecken & verlässliche Züge!",
				},
			],
		},
		pieces: [
			{
				title: "Flach durch die Alpen: Innsbruck–Franzensfeste",
				text: "Die Alpen bündeln viele Verkehrswege in engen Tälern und an Pässen. Der im Bau befindliche *Brenner-Basistunnel* soll *Innsbruck* (Österreich) und *Franzensfeste* (Italien) deutlich flacher verbinden, sodass künftig längere und schwerere Güterzüge leichter fahren können.",
				look: "2",
				chips: [
					[
						c("map", "Innsbruck ↔ Franzensfeste", "Lage"),
						c("land", "flacher → schwerere Züge", "Vorteil"),
					],
				],
			},
			{
				title: "Warum ein Tunnel allein nicht genügt",
				text: "Ein Bahntunnel senkt den Lkw-Verkehr auf der Passstraße *nicht automatisch*. Güter wechseln nur auf die Schiene, wenn *Zufahrtsstrecken* genug Platz bieten, *Anschlüsse* passen und ein verlässliches, bezahlbares *Zugangebot* besteht.",
				look: "3",
				chips: [
					[
						c("fire", "Zufahrten & Kapazität", "Bedingung"),
						c("people", "verlässliches Zugangebot", "Nutzung"),
					],
				],
			},
			{
				title: "Bau, Betrieb und verschiedene Gruppen abwägen",
				text: "Während des *Baus* entstehen Kosten, Flächenbedarf, Baustellenlärm und Aushubtransporte. Im *Betrieb* können weniger Lkw Anwohnende entlasten und Transporte beschleunigen. Speditionen und Familien an der Passstraße prüfen das Projekt nach ihren Interessen!",
				look: "1",
				chips: [
					[
						c("earth", "Bau: Aushub & Fläche", "Belastung"),
						c("water", "Betrieb: Lärm & Lieferzeit", "Interessen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Nutzen im Betrieb, Baubelastung oder Bedingung?",
				"Ordne jede Aussage zum Brenner-Basistunnel richtig zu.",
				[
					["nutzen", "Nutzen im Betrieb", "land"],
					["bau", "Belastung beim Bau", "fire"],
					["bed", "Bedingung", "map"],
				],
				[
					["Weniger Lkw-Lärm entlang der Passstraße", "nutzen", "Möglicher Vorteil, wenn Fahrten wirklich wechseln."],
					["Große Mengen Aushub müssen abtransportiert werden", "bau", "Das belastet Region und Umwelt während des Tunnelbaus."],
					["Ausreichende Zufahrtsstrecken für mehr Güterzüge", "bed", "Ohne gute Anschlüsse stauen sich die Züge vor dem Tunnel."],
					["Verlässliche, bezahlbare Güterzug-Fahrpläne", "bed", "Nur dann steigen Speditionen tatsächlich auf die Bahn um."],
				],
				"Klasse! Bau, Betrieb und Verlagerungsbedingungen sauber getrennt.",
			),
			talk(
				"Gespräch am Brennerpass",
				"Herr Krenn (Spedition) und Frau Gruber (Anwohnerin) diskutieren. Hilf ihnen, eine überprüfbare Bedingung zu finden!",
				"krenn",
				"malin",
				[
					[
						"Wenn der Tunnel fertig ist, verschwinden doch garantiert sofort alle Lkw von der Brennerstraße!",
						[
							["Nicht automatisch: Es braucht gute Zufahrten, passende Anschlüsse und verlässliche Güterzüge.", "Genau! Der Tunnel ist eine Voraussetzung, kein Automatismus.", true],
							["Stimmt, Züge brauchen weder Gleise außerhalb des Tunnels noch Fahrpläne.", "Zufahrtsstrecken und Zugangebot sind entscheidend."],
							["Ein Tunnel macht Straßen in ganz Österreich sofort überflüssig.", "Nah- und Zielverkehr bleiben, und Verlagerung braucht Bedingungen."],
						],
					],
					[
						"Woran könnten meine Spedition und die Familien im Tal später gemeinsam prüfen, ob der Tunnel hilft?",
						[
							["An verlässlichen Zugzeiten und messbar sinkenden Lkw-Zahlen in Verkehrszählungen.", "Stark! Das ist konkret, fair und messbar für beide Seiten.", true],
							["Allein an der Höchstgeschwindigkeit eines einzelnen Personenzugs.", "Für Lärm und Verlagerung zählen Güterzugangebot und reale Lkw-Zahlen."],
							["Man kann Verlagerung grundsätzlich niemals messen oder zählen.", "Verkehrszählungen und Frachtmengen machen sie überprüfbar."],
						],
					],
				],
				"Einverstanden – messbare Zahlen helfen beiden Seiten weiter!",
				"Super vermittelt!",
			),
			mark(
				"notes",
				"Zwei echte Gründe für den Bau und die Prüfung des Tunnels",
				"Tippe die zwei fachlich ZUTREFFENDEN Aussagen an.",
				[
					["Auf einer flacheren Strecke benötigen schwere Güterzüge weniger Zugkraft als über steile Gebirgspässe.", "Genau! Genau darin liegt der technische Hauptvorteil.", true],
					["Der Brenner-Basistunnel soll München direkt mit Mailand ohne Zwischenhalt verbinden.", "Falsch: Der im Bau befindliche Tunnel soll Innsbruck (Österreich) und Franzensfeste (Italien) verbinden."],
					["Eine Prognose zur Verkehrsverlagerung prüft man mit Angaben zu Zugangebot, Auslastung und Zufahrten.", "Genau! Ohne diese Daten bleibt jede Prognose unsicher.", true],
					["Tunnelbau verbraucht weder Geld noch Baumaterial noch Fläche.", "Falsch: Der Bau ist teuer, braucht Material und erzeugt viel Aushub."],
				],
				"Top! Technik, Interessen und Bedingungen komplett durchschaut.",
			),
		],
		tip: "Vergleiche, wie viel Kraft ein schwerer Zug bergauf versus auf flacher Strecke braucht.",
		slips: [
			"Der Tunnel macht die Strecke flacher, beseitigt aber die Distanz nicht.",
			"Auch auf flacher Strecke braucht jeder Zug elektrische Energie.",
		],
		practice: [
			choice(
				"p1",
				"Warum senkt ein neuer Bahntunnel die Zahl der Lkw auf der Passstraße NICHT automatisch?",
				"Weil auch Zufahrten und Zugangebot stimmen müssen.",
				[
					["Güterzüge dürfen Tunnel nicht nutzen.", "Der Basistunnel ist gerade für Güter- und Personenzüge geplant."],
					["Weil der Brennerpass überhaupt nicht von Lkw befahren wird.", "Der Brenner gehört zu den wichtigsten Alpentransitrouten."],
				],
				"Erst passende *Zufahrtsstrecken*, *Kapazitäten* und ein *verlässliches Bahnangebot* bewirken eine echte Verlagerung.",
				"Was braucht ein Zug vor und hinter dem Tunnel, damit Speditionen ihn nutzen?",
			),
			choice(
				"p2",
				"Welche zwei Orte soll der im Bau befindliche Brenner-Basistunnel durch die Alpen verbinden?",
				"Innsbruck und Franzensfeste.",
				[
					["Rotterdam und Basel.", "Das ist die Wasserstraße Rhein, nicht der Brenner."],
					["München und Berlin.", "Beide Städte liegen nördlich der Alpen."],
				],
				"Der im Bau befindliche *Brenner-Basistunnel* soll *Innsbruck* (Österreich) und *Franzensfeste* (Italien) verbinden.",
				"Welche österreichische Landeshauptstadt und welcher Südtiroler Ort liegen an beiden Portalen?",
			),
			tap(
				"p3",
				"Tippe beide Belastungen an, die besonders während der Bauphase eines Alpentunnels entstehen.",
				[
					"Hoher Geld- und Materialbedarf",
					"Abtransport großer Aushubmengen",
					"Sofort weniger Baustellenlärm am ersten Tag",
					"Dauerhaftes Verschwinden der Alpen",
				],
				[0, 1],
				"Während des *Baus* entstehen hohe *Kosten*, *Material- und Flächenbedarf* sowie Transporte für den *Aushub*.",
				"Was muss bei einer riesigen Tunnelbaustelle bezahlt, herangeschafft und weggeschafft werden?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ein Werbeflyer verspricht: „Mit der Tunnelöffnung halbiert sich der Lkw-Verkehr über den Brenner sofort.“ Welche Frage prüft diese Prognose am treffendsten?",
				"Sind Zufahrten ausgebaut und genug Güterzüge bezahlbar?",
				[
					["Wie hoch liegt der höchste Berggipfel über der Tunnelröhre?", "Die Gipfelhöhe entscheidet nicht über die tatsächliche Güterverlagerung."],
					["Wurde der gesamte Aushub komplett innerhalb eines Jahres abtransportiert?", "Aushub betrifft die Bauphase, prüft aber nicht das spätere Bahnangebot."],
				],
				"Ob Güter wechseln, lässt sich nur mit *Anschlussstrecken*, *Zugangebot*, *Auslastung* und späteren *Zählungen* prüfen.",
			),
			bonusChoice(
				"b2",
				"Warum bündeln Gebirge wie die Alpen den europäischen Nord-Süd-Verkehr in wenigen Tälern?",
				"Weil steile Gipfel Querungen erschweren.",
				[
					["Weil Lkw nur auf Bergen über 3 000 m Höhe fahren dürfen.", "Im Gegenteil: Man sucht möglichst niedrige Pässe und Täler."],
					["Weil es nördlich und südlich der Alpen gar keine Städte gibt.", "Gerade starke Wirtschaftsräume auf beiden Seiten erzeugen den Verkehr."],
				],
				"Steiles Relief lenkt Straßen und Schienen in wenige *Täler*, *Pässe* und *Tunnel* – dort konzentrieren sich dann Lärm und Abgase.",
			),
		],
		jobs: [
			"Erkläre am Brennerprojekt einen möglichen wirtschaftlichen Vorteil und eine ökologische Belastung getrennt nach Bau und Betrieb.",
			"Extra: Vergleiche die Interessen einer Spedition und einer Familie an der Passstraße und nenne eine messbare Bedingung.",
		],
		starts: [
			"Im Betrieb kann der flachere Tunnel …",
			"Während des Baus entstehen dagegen Belastungen durch …",
		],
		topic: "Brenner-Basistunnel, Bau vs. Betrieb und Verlagerung",
		note: "Flacher Tunnel hilft – Zufahrten & Züge entscheiden.",
	},
	{
		id: "verkehr-zaehlen",
		picture: trafficCountScene,
		finalLook: "0",
		hook: "Zähle Autos, Räder und Busse vor deiner Schule! Wann ist ein Balkendiagramm fair – und was verrät es NICHT?",
		found:
			"Balken starten bei *0* – für die Zahl der *Menschen* brauchst du zusätzlich die *Auslastung* je Fahrzeug!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Vor Schulbeginn",
					say: "15 Min. vom sicheren Gehweg: 18 Autos, 12 Räder, 2 Busse – alle Balken beginnen bei *0*!",
				},
				{
					text: "Nach Schulschluss",
					say: "Zweite Zählung am *selben Ort*, *gleich lang* (15 Min.) und auf *derselben Skala*: 15 Autos, 8 Räder, 3 Busse!",
				},
				{
					text: "Auslastung prüfen",
					say: "2 volle Busse können mehr Menschen tragen als 18 Autos mit je einer Person → *Fahrzeugzahl ≠ Personenzahl*!",
				},
			],
		},
		pieces: [
			{
				title: "Sicher und vergleichbar zählen",
				text: "Lege vorab einen *sicheren Beobachtungsort* (z. B. Gehweg), ein *gleich langes Zeitfenster* (z. B. 15 Min.) und feste Kategorien (Autos, Fahrräder, Busse) fest. Die Zahl der Fahrzeuge pro Zeit heißt *Verkehrsaufkommen*.",
				look: "0",
				chips: [
					[
						c("map", "Gehweg · gleiche Dauer", "Regeln"),
						c("people", "Fahrzeuge pro Zeit", "Aufkommen"),
					],
				],
			},
			{
				title: "Skala ab 0 und Auslastung trennen",
				text: "Balkendiagramme starten bei *0*, damit Balkenlängen Anzahlen fair vergleichen. Willst du die *Zahl der beförderten Menschen* wissen, musst du zusätzlich die *Auslastung* (Personen je Fahrzeug) erheben – zwei volle Busse transportieren viele Kinder!",
				look: "2",
				chips: [
					[
						c("land", "Skala startet bei 0", "fair"),
						c("fire", "Personen = Fahrzeuge · Auslastung", "Unterschied"),
					],
				],
			},
			{
				title: "Schulweg und Umweltwirkung abwägen",
				text: "Vergleiche Wege nach *Fahrzeit*, *Kosten*, *Sicherheit* und *Umweltwirkung*. Ein *E-Bus* stößt am Fahrzeug keine Abgase aus, doch *Stromerzeugung*, *Herstellung* und *Auslastung* zählen mit. Ein Rad braucht wenig Platz; *Anrufbusse* helfen, wenn sie Autofahrten ersetzen.",
				look: "1",
				chips: [
					[
						c("water", "E-Bus: Strom & Auslastung", "Gesamtsicht"),
						c("sun", "Rad: wenig Platz & Energie", "Alternative"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Vergleichbar, Zusatzangabe oder Sicherheit?",
				"Ordne jede Aussage zur Verkehrszählung richtig ein.",
				[
					["vgl", "Vergleichbar", "land"],
					["zus", "Zusatzangabe nötig", "fire"],
					["sich", "Sicherheitsregel", "map"],
				],
				[
					["Morgens und mittags jeweils 15 Min. am selben Ort zählen", "vgl", "Gleicher Ort und gleiche Dauer erlauben direkten Vergleich."],
					["Aus „2 Busse“ auf die Zahl der Fahrgäste schließen", "zus", "Ohne Auslastung weißt du nicht, wie voll die Busse sind."],
					["Mit Abstand zur Fahrbahn sicher auf dem Gehweg stehen", "sich", "Sicherheit geht bei jeder Geländearbeit vor."],
					["Beide Zählreihen auf einer Skala ab 0 eintragen", "vgl", "So verzerren abgeschnittene Achsen keinen Unterschied."],
				],
				"Top! Dein Zählplan ist sicher, fair und aussagekräftig.",
			),
			tune(
				"Zwei faire Zählungen vergleichen",
				"Stelle erst die gleiche Zähldauer ein und schalte danach auf die Auslastung um!",
				[
					{
						id: "dur",
						label: "Zähldauer (2. Reihe)",
						stops: ["5 Min.", "10 Min.", "15 Min.", "20 Min.", "25 Min."],
						slider: true,
					},
					{
						id: "occ",
						label: "Personen je Bus",
						stops: ["5 Pers.", "15 Pers.", "25 Pers.", "35 Pers.", "45 Pers."],
						slider: true,
					},
				],
				[0, 0],
				([d, o]) => {
					const dur = (d + 1) * 5;
					const occ = 5 + o * 10;
					return `2. Zählung: ${dur} Min. (1. Reihe: 15 Min.) · 2 Busse × ${occ} Personen = ${2 * occ} Fahrgäste.`;
				},
				[
					[
						"Stelle die 2. Zählung auf genau 15 Min. ein, damit sie zur 1. Reihe passt!",
						([d]) => d === 2,
						"Für einen direkten Vergleich muss die 2. Zählung genauso lang sein wie die 1. (15 Min.).",
					],
					[
						"Stelle die Bus-Auslastung auf mindestens 35 Personen ein – sieh, wie viele Menschen 2 Busse tragen!",
						([d, o]) => d === 2 && o >= 3,
						"Schiebe den Regler „Personen je Bus“ auf 35 oder 45 (und lass 15 Min. eingestellt).",
					],
				],
				"Stark! Zwei gut gefüllte Busse tragen leicht 70 bis 90 Menschen.",
				{ look: ([d, o]) => (o >= 3 ? "2" : d === 2 ? "1" : "0") },
			),
			mark(
				"notes",
				"Zwei fachlich genaue Urteile über E-Bus, Rad und Zählung",
				"Tippe die zwei ZUTREFFENDEN Aussagen an.",
				[
					["Bei einem E-Bus fehlen Abgase am Auspuff, trotzdem zählen Stromherkunft, Herstellung und Auslastung mit.", "Genau! So betrachtest du die gesamte Umweltwirkung.", true],
					["Wenn eine Skala erst bei 10 startet, wirken kleine Unterschiede zwischen Balken fairer.", "Falsch: Eine abgeschnittene Skala übertreibt Unterschiede."],
					["Ein Anrufbus entlastet die Umwelt vor allem dann, wenn er sonst nötige Autofahrten tatsächlich vermeidet.", "Genau! Entscheidend ist die reale Wirkung im Vergleich.", true],
					["Mehr gezählte Fahrzeuge bedeuten automatisch immer mehr beförderte Menschen.", "Falsch: 10 Pkw mit je 1 Person tragen weniger als 1 Bus mit 40 Personen."],
				],
				"Klasse! Fahrzeugzahl, Menschenzahl und Umweltwirkung sauber getrennt.",
			),
		],
		tip: "Was passiert mit den Balkenlängen, wenn man den unteren Teil der Skala abschneidet?",
		slips: [
			"Bei 0 bleibt jeder Balken proportional sichtbar, nichts verschwindet.",
			"Gleiche Zähldauer musst du beim Zählen selbst einhalten – die Skala macht sie nicht gleich.",
		],
		practice: [
			choice(
				"p1",
				"Was musst du neben der Fahrzeugzahl erheben, um die Zahl der beförderten Menschen zu vergleichen?",
				"Die Auslastung je Fahrzeug.",
				[
					["Die Leistung der Motoren.", "Motorleistung sagt nichts darüber aus, wie viele Menschen mitfahren."],
					["Die Breite der Fahrbahn.", "Die Fahrbahnbreite verrät nicht, wie viele Personen im Bus sitzen."],
				],
				"Erst mit der *Auslastung* (Personen je Fahrzeug) kannst du von Fahrzeugen auf beförderte Menschen schließen.",
				"Wie viele Menschen sitzen in einem leeren versus einem vollen Bus?",
			),
			choice(
				"p2",
				"Warum sind 10 Minuten Zählung am Morgen und 20 Minuten am Mittag NICHT direkt als Balken vergleichbar?",
				"Weil die Zählzeiträume ungleich lang sind.",
				[
					["Mittags fahren gar keine Räder.", "Fahrräder fahren auch mittags; die Dauer macht den Unterschied."],
					["Weil man ab 15 Fahrzeugen überhaupt keine Balken mehr zeichnen darf.", "Die Skala lässt sich anpassen – entscheidend ist gleiche Zähldauer."],
				],
				"Direkt vergleichbar sind Zählwerte nur bei *gleicher Dauer*, *gleichem Ort* und *gleichen Kategorien*.",
				"Vergleiche die Länge der beiden Beobachtungszeiträume.",
			),
			tap(
				"p3",
				"Tippe beide Faktoren an, die bei einem E-Bus neben fehlenden Auspuffabgasen zur gesamten Umweltwirkung zählen.",
				[
					"Wie der genutzte Strom erzeugt wurde",
					"Wie gut der Bus ausgelastet ist",
					"Welche Nummer auf der Buslinie steht",
					"Ob die Haltestelle ein grünes Dach hat",
				],
				[0, 1],
				"Zur Gesamtwirkung eines *E-Busses* zählen *Stromerzeugung*, *Fahrzeugherstellung* und *Auslastung*.",
				"Woher kommt die Energie – und auf wie viele Fahrgäste verteilt sie sich?",
			),
		],
		bonus: [
			bonusType(
				"b1",
				"Lies die drei Balkenwerte aus dem 15-Minuten-Diagramm ab und berechne das gesamte Verkehrsaufkommen pro Stunde, wenn der Verkehr gleich stark bleibt.",
				["128", "128 Fahrzeuge", "128 Fahrzeuge/h", "128 Fahrzeuge pro Stunde"],
				"In 15 Min. fahren 18 + 12 + 2 = 32 Fahrzeuge; auf eine volle Stunde (4 × 15 Min.) hochgerechnet sind das *128 Fahrzeuge*!",
				"Addiere zuerst alle drei Fahrzeugwerte aus dem 15-Minuten-Diagramm und rechne dann auf eine volle Stunde (60 Min.) hoch.",
				bonusTrafficDiagram,
			),
			bonusChoice(
				"b2",
				"In einer Zählung fahren 18 Autos mit durchschnittlich 1 Person und 2 Busse mit je 30 Personen vorbei. Welche Gruppe befördert mehr Menschen?",
				"Die 2 Busse mit 60 Personen.",
				[
					["Die 18 Autos, weil 18 Fahrzeuge deutlich mehr sind als 2 Busse.", "18 · 1 = 18 Personen, aber 2 · 30 = 60 Personen!"],
					["Beide Gruppen befördern genau gleich viele Menschen.", "18 Personen und 60 Personen unterscheiden sich stark."],
				],
				"2 · 30 = *60 Personen* im Bus gegenüber 18 · 1 = *18 Personen* im Pkw – genau darum trennst du Fahrzeug- und Personenzahl!",
			),
		],
		jobs: [
			"Beschreibe das Modell-Diagramm vor Schulbeginn und plane eine faire zweite Zählung nach Schulschluss.",
			"Extra: Schlage für 4 km Schulweg eine Alternative zum Elterntaxi vor und vergleiche Kosten und Umweltwirkung mit Bedingungen.",
		],
		starts: [
			"Vor Schulbeginn zeigt das Modell 18 Autos, …",
			"Für einen fairen Vergleich zähle ich nach Schulschluss …",
		],
		topic: "Verkehr sicher zählen, fair darstellen und abwägen",
		note: "Skala ab 0 · Fahrzeugzahl ≠ Personenzahl (Auslastung!).",
	},
	{
		id: "industrie",
		picture: industryChainScene,
		finalLook: "1",
		hook: "Vom Eisenerz bis zum fertigen Auto in Dingolfing! Welche Standortfaktoren zählen – und was passiert bei Verspätungen?",
		found:
			"*Harte Standortfaktoren* sind messbar, *weiche* betreffen Lebensqualität – moderne Werke hängen an *grenzüberschreitenden Lieferketten*!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Hart vs. weich",
					say: "*Hart* = messbar (Autobahn, Fläche, Arbeitskräfte); *weich* = Freizeit, Wohnumfeld, Image!",
				},
				{
					text: "Autokette",
					say: "*Rohstoff → Bauteile → Montage → Absatz*: Fehlt ein wichtiges Zulieferteil, stockt die gesamte Montage!",
				},
				{
					text: "Standorte EU",
					say: "*Dingolfing*, *Wolfsburg*, *Turin* (Autos) und *Toulouse* (Flugzeuge) nutzen Arbeitsteilung über Grenzen hinweg!",
				},
			],
		},
		pieces: [
			{
				title: "Harte und weiche Standortfaktoren",
				text: "*Harte Standortfaktoren* sind messbar oder bezifferbar: *Verkehrsanschluss*, *Flächenkosten*, *Arbeitskräfte* und *Nähe zu Zulieferern*. *Weiche Faktoren* wie *Wohnumfeld*, *Freizeit* und *Image* helfen oft, Fachkräfte zu gewinnen.",
				look: "0",
				chips: [
					[
						c("map", "Autobahn · Fläche · Fachkräfte", "hart"),
						c("people", "Freizeit · Image · Wohnumfeld", "weich"),
					],
				],
			},
			{
				title: "Produktionskette eines Autos",
				text: "Ein Fahrzeug entsteht arbeitsteilig: *Rohstoff und Grundmaterial* (Eisenerz → Stahl) → *Bauteile* (Karosserie, Elektronik) → *Montage* im Werk → *Absatz* an Händler. Gute Verkehrswege verbinden Zulieferer und Werk über Grenzen hinweg.",
				look: "1",
				chips: [
					[
						c("earth", "Rohstoff → Bauteile", "Zulieferung"),
						c("fire", "Montage → Absatz", "Werk & Verkauf"),
					],
				],
			},
			{
				title: "Europäische Standorte und Betriebe vor Ort",
				text: "*Dingolfing*, *Wolfsburg* und *Turin* stehen für die Autoindustrie, *Toulouse* (mit Beteiligung von Hamburg) für den Flugzeugbau. Auch einen Betrieb in deinem Schulort kannst du per Karte (*BayernAtlas*) auf Standortfaktoren und Folgen wie Verkehr und Flächenbedarf prüfen.",
				look: "2",
				chips: [
					[
						c("map", "Dingolfing · Wolfsburg · Turin", "Auto"),
						c("sun", "Toulouse · Schulort prüfen", "Karte"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Stufe der Autokette richtig zuordnen",
				"Lege jede Beschreibung in die passende Produktionsstufe.",
				[
					["roh", "Rohstoff & Material", "earth"],
					["mont", "Bauteil & Montage", "map"],
					["abs", "Absatz", "land"],
				],
				[
					["Eisenerz wird gewonnen und zu Stahlblech verarbeitet", "roh", "Aus dem Rohstoff entsteht bearbeitetes Grundmaterial."],
					["Karosserieteile werden geformt und zusammengesetzt", "mont", "Zulieferer und Werk fertigen und montieren das Fahrzeug."],
					["Fertige Fahrzeuge gelangen zu Autohäusern und Kunden", "abs", "Im Absatz wird das fertige Produkt verkauft."],
					["Elektronik-Steuergeräte werden ins Fahrzeug eingebaut", "mont", "Bauteile werden am Montageband integriert."],
				],
				"Stark! Die gesamte Produktionskette vom Erz bis zum Verkauf sitzt.",
			),
			mixer(
				"Standortwahl und Lieferstörung beurteilen",
				"Vervollständige jede Einschätzung sinnvoll.",
				["0", "0", "1", "2"],
				[
					[
						"Die Nähe zur Autobahn und bezahlbare Gewerbeflächen sind für ein Werk",
						[
							["harte Standortfaktoren", "Genau: Beide lassen sich direkt messen und in Kosten fassen.", true],
							["reine Naturgesetze ohne Wirtschaft", "Es sind wirtschaftlich messbare Standortfaktoren."],
							["weiche Freizeitangebote", "Freizeit gehört zu den weichen Faktoren."],
						],
						".",
					],
					[
						"Ein angenehmes Wohnumfeld und Kulturangebote zählen zu den",
						[
							["weichen Standortfaktoren", "Genau: Sie sind schwerer in Euro messbar, aber wichtig für Fachkräfte.", true],
							["Rohstoffen aus Bergwerken", "Wohnumfeld ist kein Rohstoff."],
							["gesetzlichen Zollvorschriften", "Es geht um Lebensqualität vor Ort."],
						],
						".",
					],
					[
						"Liefert ein Zulieferer ein wichtiges Bauteil verspätet, kann ein Vorratslager helfen – es hat aber den Nachteil, dass es",
						[
							["Lagerfläche braucht und Geld kostet", "Genau: Sicherheit kostet Platz und Kapital – beides wird abgewogen.", true],
							["die Autobahn komplett abbaut", "Ein Lager beeinflusst keine Autobahnen."],
							["das Bauteil automatisch ersetzt, ohne es je herzustellen", "Auch ein Vorrat muss vorher produziert und gelagert werden."],
						],
						".",
					],
				],
				"Super! Standortfaktoren und Lieferketten-Risiken sicher durchschaut.",
			),
			mark(
				"notes",
				"Zwei passende Fakten zu Europas Industriestandorten",
				"Tippe die zwei ZUTREFFENDEN Aussagen an.",
				[
					["Arbeitsteilung zwischen Zulieferern und Montagewerk über Grenzen erzeugt Güterverkehr und Flächenbedarf.", "Genau! Wirtschaftliche Vorteile und Raumfolgen gehören zusammen.", true],
					["In Toulouse liegt ein bedeutender europäischer Standort für den Flugzeugbau.", "Genau! Autos z. B. in Dingolfing/Wolfsburg/Turin, Flugzeuge in Toulouse.", true],
					["Ein Industriebetrieb braucht ausschließlich weiche Faktoren und keinen Verkehrsanschluss.", "Falsch: Ohne Verkehrswege funktionieren Zulieferung und Absatz nicht."],
					["Im BayernAtlas lassen sich niemals Straßen oder Gewerbeflächen eines Schulortes erkennen.", "Falsch: Genau dafür eignen sich amtliche Karten und Luftbilder!"],
				],
				"Klasse! Standorte in Europa und vor Ort sicher eingeordnet.",
			),
		],
		tip: "Welcher der drei Punkte lässt sich direkt in Kilometern oder Minuten messen?",
		slips: [
			"Ansehen/Image hängt stark von persönlichen Eindrücken ab → weicher Faktor.",
			"Empfundene Schönheit der Landschaft lässt sich nicht in einer Zahl messen → weicher Faktor.",
		],
		practice: [
			choice(
				"p1",
				"Wodurch unterscheiden sich harte von weichen Standortfaktoren?",
				"Harte sind messbar, weiche betreffen Lebensqualität.",
				[
					["Harte gelten nur für Bergwerke.", "Die Unterscheidung gilt für alle Branchen nach Messbarkeit."],
					["Weiche Faktoren entscheiden immer allein über Gütertransporte.", "Gerade Transporte hängen an harten Faktoren wie Straße und Schiene."],
				],
				"*Harte Faktoren* (Verkehrsanschluss, Flächenkosten, Fachkräfte) sind direkt messbar; *weiche* betreffen Wohnumfeld, Freizeit und Image.",
				"Woran erkennst du, ob ein Faktor hart oder weich ist?",
			),
			choice(
				"p2",
				"Warum kann die Verspätung eines einzigen Zulieferers eine ganze Automontage bremsen?",
				"Weil das fehlende Bauteil am Band gebraucht wird.",
				[
					["Es wird sofort ein anderer Fahrzeugtyp gebaut.", "Ein Montageband lässt sich nicht spontan ohne fehlendes Teil umbauen."],
					["Weil jedes Werk in Europa alle Rohstoffe im eigenen Hof abbaut.", "Gerade durch Arbeitsteilung liefern viele Betriebe Teile zu."],
				],
				"In einer *arbeitsteiligen Produktionskette* hängen Montage und Absatz direkt von pünktlichen *Zulieferungen* ab.",
				"Wie funktioniert die Zusammenarbeit zwischen Zulieferer und Montagewerk?",
			),
			tap(
				"p3",
				"Tippe beide Beispiele an, die zu den weichen Standortfaktoren zählen.",
				[
					"Vielfältiges Freizeit- und Kulturangebot",
					"Attraktives Wohnumfeld und gutes Stadtimage",
					"Direkter Gleisanschluss am Werkgelände",
					"Niedriger Grundstückspreis pro Quadratmeter",
				],
				[0, 1],
				"*Freizeitangebot*, *Wohnumfeld* und *Image* sind typische *weiche Standortfaktoren*.",
				"Welche zwei Punkte lassen sich nicht einfach in Kilometern oder Euro messen?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Ein Betrieb möchte seine Montage gegen Lieferengpässe absichern und prüft ein größeres Ersatzteillager oder einen zweiten Zulieferer. Welche Abwägung ist fachlich treffend?",
				"Lager kostet Platz und Geld; zweiter Lieferant braucht Abstimmung.",
				[
					["Beide kosten weder Geld noch Planung.", "Jede Absicherung hat Kosten oder organisatorischen Aufwand."],
					["Keine Maßnahme ist sinnvoll, weil Lieferketten niemals gestört werden können.", "Staus, Streiks oder Ausfälle zeigen, dass Risiken real sind."],
				],
				"Gutes wirtschaftsgeographisches Urteilen benennt immer *Nutzen* UND *Nachteil* einer Lösung!",
			),
			bonusTap(
				"b2",
				"Tippe die zwei Standorte an, die im Lernpaket als Beispiele für die europäische Autoindustrie genannt werden.",
				["Dingolfing", "Turin", "Toulouse", "Tonstad"],
				[0, 1],
				"*Dingolfing*, *Wolfsburg* und *Turin* sind bekannte Standorte der *Autoindustrie*; Toulouse steht für Flugzeuge, Tonstad für Wasserkraft.",
				"Zwei Orte stehen für Flugzeugbau oder Wasserkraft – gesucht sind zwei Standorte der Autoindustrie.",
			),
		],
		jobs: [
			"Erkläre zwei Standortfaktoren für einen Betrieb in deiner Region nach dem Muster Dingolfing.",
			"Extra: Ein Zulieferer verspätet sich. Erkläre die Wirkung auf die Montage und eine Lösung mit ihrem Nachteil.",
		],
		starts: [
			"Für den Betrieb ist der harte Standortfaktor … wichtig, weil …",
			"Zusätzlich spielt der Faktor … eine Rolle, denn …",
		],
		topic: "Harte/weiche Standortfaktoren, Autokette und Europa-Standorte",
		note: "Harte vs. weiche Faktoren · Arbeitsteilung & Raumfolgen.",
	},
];
