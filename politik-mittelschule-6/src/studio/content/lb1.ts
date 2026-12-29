// LB 1: Lebensraum Erde (4 lessons: europa, tourismus, amerika, naturgefahren).
import {
	americasMap,
	colonialViews,
	europeRoute,
	ferriesCompare,
	hazardScene,
	tourismCompare,
} from "../scenes/earth";
import type { StudioLesson } from "../types";
import { c, choice, mark, order, place, talk, tap, type } from "./make";

export const LB1: StudioLesson[] = [
	/* ---------- 1.1 Vom Atlantik zum Bosporus ---------- */
	{
		id: "europa",
		picture: europeRoute,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "prt",
					x: 159,
					y: 301,
					r: 48,
					label: "Portugal am Atlantik",
					ask: "Wo liegt Portugal auf der Europakarte?",
					answer: "Ganz im Südwesten Europas am *Atlantik*, westlich von Spanien. In *Lissabon* queren Fähren die breite *Tejomündung*.",
				},
				{
					id: "deu",
					x: 386,
					y: 132,
					r: 52,
					label: "Deutschland in Mitteleuropa",
					ask: "Zwischen welchen Naturräumen liegt Deutschland?",
					answer: "Zwischen *Nord- und Ostsee* im Norden und den *Alpen* im Süden – der *Rhein* fließt durch mehrere Länder zur Nordsee.",
				},
				{
					id: "tur",
					x: 604,
					y: 268,
					r: 56,
					label: "Türkei am Bosporus",
					ask: "Was ist das Besondere an Istanbul und der Türkei?",
					answer: "In *Istanbul* trennt der *Bosporus* Europa und Asien – Fähren verbinden beide Ufer. Ein kleiner Teil der Türkei liegt in Europa, der größere mit *Anatolien* in Asien.",
				},
			],
		},
		finalLook: "prt deu tur",
		hook: "Tippe *Portugal*, *Deutschland* und die *Türkei* an! Wie helfen Meere und Gebirge beim Orientieren?",
		found: "Von West nach Ost verbinden Meere und Flüsse ganz verschiedene Naturräume – und am *Bosporus* liegt Istanbul in zwei Erdteilen!",
		pieces: [
			{
				title: "Orientierung von West nach Ost",
				look: "prt deu tur",
				text: "Starte am *Atlantik*: *Portugal* liegt westlich von Spanien. Weiter nordöstlich liegt *Deutschland* zwischen *Nord- und Ostsee* im Norden und den *Alpen* im Süden. Südöstlich davon liegt die *Türkei* am *Bosporus* – teils in Europa, zum größeren Teil im trockeneren Hochland *Anatoliens* in Asien.",
				chips: [
					[
						c("water", "Westen", "Portugal · Atlantik · Tejo"),
						c("land", "Mitte", "Deutschland · Rhein · Alpen"),
					],
					[c("fire", "Südosten", "Türkei · Bosporus · Anatolien")],
				],
			},
			{
				title: "Naturraum und Staatsgrenzen",
				look: "deu",
				text: "Der *Rhein* fließt durch mehrere Staaten bis zur Nordsee. Eine *Staatsgrenze* trennt oft Gebiete mit ganz ähnlicher Landschaft – umgekehrt umfasst ein Land wie Deutschland flache Küsten genauso wie hohe Gebirge.",
				chips: [
					[
						c("earth", "Naturraum", "Küste, Gebirge, Fluss, Klima"),
						c("law", "Grenze", "politische Linie, keine Landschaft"),
					],
				],
			},
			{
				title: "Lissabon und Istanbul vergleichen",
				picture: ferriesCompare,
				look: "0",
				text: "Vergleiche Städte an denselben Merkmalen: In *Lissabon* setzen Fähren über die breite *Tejomündung*, in *Istanbul* über den *Bosporus* zwischen Europa und Asien. Schilder zeigen oft *Portugiesisch* oder *Türkisch*, doch in beiden Städten leben Menschen mit vielen weiteren Sprachen.",
				chips: [
					[
						c("water", "Lissabon", "Fähren über die Tejomündung"),
						c("fire", "Istanbul", "Fähren über den Bosporus"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Länder auf der Reiseroute",
				"Ordne jeden Hinweis dem passenden Land auf der Karte zu.",
				[
					["prt", "Portugal", "water"],
					["deu", "Deutschland", "land"],
					["tur", "Türkei", "fire"],
				],
				[
					["Atlantikküste westlich von Spanien", "prt", "Portugal liegt im Südwesten Europas."],
					["Fähren über die Mündung des Tejo bei Lissabon", "prt", "Der Tejo mündet bei Lissabon in den Atlantik."],
					["Zwischen Nord-/Ostsee und den Alpen", "deu", "Deutschland reicht vom Meer bis ins Hochgebirge."],
					["Der Rhein fließt an Köln vorbei zur Nordsee.", "deu", "Köln liegt im Westen Deutschlands."],
					["Fähren über den Bosporus zwischen Europa und Asien", "tur", "Istanbul liegt auf beiden Seiten der Meerenge."],
					["Das trockenere Hochland Anatoliens", "tur", "Es bildet den größeren asiatischen Teil der Türkei."],
				],
				"Sicher auf der Karte eingeordnet!",
				europeRoute,
				"prt deu tur",
			),
			place(
				"boxes",
				"Naturraum oder Kultur?",
				"Trenne Merkmale der Natur von Merkmalen, die Menschen prägen.",
				[
					["nat", "Naturraum", "land"],
					["kul", "Kultur & Verkehr", "people"],
				],
				[
					["Die Alpen und die Nordseeküste", "nat", "Gebirge und Küsten sind naturräumliche Merkmale."],
					["Die breite Mündung des Tejo", "nat", "Flüsse und Mündungen gehören zum Naturraum."],
					["Portugiesische und türkische Straßenschilder", "kul", "Sprache und Schrift prägen die Kultur."],
					["Fährlinien für Pendler und Gäste", "kul", "Verkehrswege gestalten Menschen für ihren Alltag."],
				],
				"Klar getrennt! Genau diese Merkmale nutzt du beim Ländervergleich.",
			),
			mark(
				"text",
				"Fährstädte genau prüfen",
				"Tippe die zwei *zutreffenden* Aussagen über Lissabon und Istanbul an.",
				[
					["In beiden Städten queren Fähren wichtige Wasserwege im Alltag.", "Richtig – Tejomündung hier, Bosporus dort.", true],
					["Schilder auf Portugiesisch oder Türkisch zeigen nicht alle Sprachen der Einwohner.", "Genau: In beiden Hafenstädten sprechen Menschen viele weitere Sprachen.", true],
					["Lissabon liegt direkt am Schwarzen Meer.", "Lissabon liegt am Atlantik im Südwesten Europas."],
					["Staatsgrenzen folgen in Europa immer genau den Flussläufen.", "Flüsse wie der Rhein fließen durch mehrere Staaten."],
				],
				"Gut geprüft!",
			),
		],
		tip: "Schau auf der Karte, welche Meerenge Europa und Asien bei Istanbul trennt.",
		slips: [
			"Nur ein kleiner Teil der Türkei liegt in Europa; Anatolien liegt in Asien.",
			"Der Bosporus liegt im Südosten bei Istanbul, nicht an der iberischen Halbinsel.",
		],
		practice: [
			choice(
				"p1",
				"Welches Gewässer überqueren die Fähren in *Lissabon*?",
				"die Mündung des Tejo",
				[
					["die Meerenge des Bosporus am Schwarzen Meer", "Der Bosporus liegt bei Istanbul, nicht in Portugal."],
					["die flache Ostseeküste nördlich der Alpen", "Die Ostsee liegt im Norden Deutschlands."],
				],
				"In Lissabon setzen Fähren über die breite Mündung des Flusses Tejo über.",
				"Unterscheide genau zwischen Lissabon (Portugal) und Istanbul (Türkei).",
			),
			choice(
				"p2",
				"Welches Beispiel gehört zum *Naturraum* eines Landes?",
				"Geländeformen wie Küsten, Gebirge und der Verlauf großer Flüsse",
				[
					["Sprachen auf Straßenschildern im Alltag", "Sprachen zählen zur Kultur der Menschen."],
					["Fahrpläne von Fähren und Bahnlinien", "Verkehrsnetze schaffen Menschen, sie gehören nicht zum Naturraum."],
				],
				"Zum Naturraum gehören Geländeformen, Gewässer und Klima – Sprache und Verkehr zur Kultur.",
				"Frage dich: Was war schon da, bevor Menschen bauten?",
			),
			order(
				"p3",
				"Ordne die vier Stationen auf der Karte von *West nach Ost*!",
				[
					"Atlantik und Lissabon (Portugal)",
					"Spanien auf der iberischen Halbinsel",
					"Deutschland zwischen Nordsee und Alpen",
					"Istanbul am Bosporus und Anatolien (Türkei)",
				],
				"Von West nach Ost wanderst du vom Atlantik über Spanien und Deutschland bis zum Bosporus.",
				"Starte ganz im Südwesten Europas am Atlantik.",
				europeRoute,
				"prt deu tur",
			),
		],
		bonus: [
			choice(
				"b1",
				"Ein Mitschüler behauptet: „Wenn ich eine Grenze auf der Karte überschreite, ändert sich sofort die Landschaft.“\nWelches Beispiel widerlegt das am besten?",
				"Der Rhein fließt durch mehrere Staaten.",
				[
					["Jedes europäische Land bildet eine eigene Klimazone ohne Nachbarn.", "Naturräume und Klimazonen reichen weit über Landesgrenzen hinaus."],
					["Innerhalb eines Staates herrschen überall genau dieselben Geländeformen.", "Schon innerhalb Deutschlands reicht das Land von der Küste bis in die Alpen."],
				],
				"Staatsgrenzen sind politische Linien; Naturräume wie Flusstäler oder Gebirge reichen oft über Grenzen hinweg.",
				"Denk an den Verlauf des Rheins auf der Europakarte.",
			),
			type(
				"b2",
				"Ein kleiner Teil der Türkei liegt westlich des Bosporus in Europa.\nWie heißt das trockenere Hochland im größeren, asiatischen Teil der Türkei?",
				["Anatolien", "Hochland Anatoliens", "Hochland von Anatolien"],
				"Das trockenere Hochland Anatoliens bildet den größeren, asiatischen Teil der Türkei.",
				"Der Name des Hochlands steht im ersten Abschnitt von Verstehen.",
				"Name des Hochlands",
			),
		],
		jobs: [
			"Beschreibe die Lage von Portugal, Deutschland und der Türkei von West nach Ost.",
			"Prüfe an Lissabon und Istanbul, ob das Leben in Hafenstädten überall gleich ist.",
		],
		starts: [
			"Ganz im Südwesten am Atlantik liegt …",
			"Weiter nordöstlich finde ich …",
			"Im Südosten verbindet der Bosporus …",
		],
		topic: "Portugal, Deutschland, Türkei und Vergleich Lissabon – Istanbul",
		note: "Bosporus trennt Europa und Asien; Tejo prägt Lissabon.",
	},

	/* ---------- 1.2 Was bringt der Tourismus dem Ort? ---------- */
	{
		id: "tourismus",
		picture: tourismCompare,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Ökologisch (Natur)",
					look: "1",
					say: "*Ökologisch*: Für Pisten werden Bäume gerodet; *Schneekanonen* im Winter und *Pools* im trockenen Sommer brauchen viel Wasser und Strom.",
				},
				{
					text: "Ökonomisch (Geld & Arbeit)",
					look: "2",
					say: "*Ökonomisch*: Familien und Betriebe verdienen Geld mit Liften, Zimmern und Lokalen – oft stark abhängig von Winter- oder Sommersaison.",
				},
				{
					text: "Sozial (Zusammenleben)",
					look: "3",
					say: "*Sozial*: Anreisetage bringen *Stau*; werden Wohnungen vor allem an Gäste vermietet, finden Einheimische kaum bezahlbaren Wohnraum.",
				},
				{
					text: "Idee: Shuttlebus",
					look: "4",
					say: "Ein *Shuttlebus* mindert Abgase und hilft auch Jugendlichen ohne Auto – aber die Gemeinde muss klären, wer die Kosten trägt.",
				},
			],
		},
		finalLook: "4",
		hook: "Schalte die vier Blickwinkel auf *Skidorf* und *Badeort* durch! Warum freuen sich manche über Gäste und andere klagen?",
		found: "Derselbe Tourismus schafft *Einkommen*, belastet aber zugleich *Natur* und *Zusammenleben* – erst alle drei Blickwinkel zeigen das ganze Bild!",
		pieces: [
			{
				title: "Drei Blickwinkel beim Vergleich",
				look: "0",
				text: "Ein fairer Vergleich stellt beiden Urlaubsorten dieselben drei Fragen: *ökologisch* (Folgen für Natur, Wald und Wasser), *ökonomisch* (Einnahmen, Umsatz, Arbeitsplätze) und *sozial* (Alltag, Wohnraum, Treffpunkte der Einheimischen).",
				chips: [
					[
						c("land", "Ökologisch", "Natur, Wald, Wasser"),
						c("sun", "Ökonomisch", "Geld, Arbeit, Saison"),
					],
					[c("people", "Sozial", "Wohnraum, Stau, Alltag")],
				],
			},
			{
				title: "Skidorf in den Alpen vs. Badeort am Mittelmeer",
				look: "1",
				text: "In den *Alpen* bringen Lifte und Zimmer im Winter Geld, doch Pisten brauchen Fläche und *Schneekanonen* Wasser und Strom. Am *Mittelmeer* verdienen Lokale im Sommer, während *Pools* im trockenen Sommer knappes Grundwasser belasten und Ferienwohnungen dauerhaften Wohnraum verdrängen.",
				chips: [
					[
						c("water", "Alpen", "Winter · Pisten · Schneekanonen"),
						c("fire", "Mittelmeer", "Sommer · Pools · Ferienwohnungen"),
					],
				],
			},
			{
				title: "Lösungen immer abwägen",
				look: "4",
				text: "Eine *Buslinie* oder ein *Shuttlebus* vom Bahnhof zum Lift oder Strand spart Flächen für Parkplätze, mindert Abgase und hilft Kindern ohne Auto. Zugleich kostet der Betrieb Geld – die Gemeinde muss überlegen, wie sie ihn finanziert.",
				chips: [
					[
						c("land", "Vorteil", "weniger Abgase · Zugang für alle"),
						c("sun", "Hürde", "Betriebskosten fair verteilen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Zwei Reiseorte, drei Blickwinkel",
				"Ordne jede Aussage dem passenden Schwerpunkt zu.",
				[
					["oek", "Ökologisch", "land"],
					["wir", "Ökonomisch", "sun"],
					["soz", "Sozial", "people"],
				],
				[
					["Eine neue Piste zerschneidet den Lebensraum von Tieren.", "oek", "Es geht um Tiere und Natur."],
					["Poolwasser fehlt in der Trockenzeit im Grundwasser.", "oek", "Hier steht der Wasserhaushalt im Vordergrund."],
					["Eine Skischule stellt zwei Lehrkräfte ein.", "wir", "Es entstehen bezahlte Arbeitsplätze."],
					["Ein Küstenlokal macht im Sommer den Großteil seines Umsatzes.", "wir", "Umsatz ist eine wirtschaftliche Größe."],
					["Der überfüllte Strand ist für Familien kaum noch Treffpunkt.", "soz", "Es geht um das gemeinsame Leben vor Ort."],
					["Der Skibus bringt auch Kinder aus dem Dorf zum Sportverein.", "soz", "Das Angebot erleichtert Teilhabe im Alltag."],
				],
				"Stark! Alle drei Blickwinkel sitzen sicher.",
			),
			talk(
				"Ortsversammlung: Parkplatz oder Shuttlebus?",
				"Eine Wirtin fragt dich im erfundenen Küstenort nach deiner Meinung zum neuen Shuttlebus.",
				"host",
				"samira",
				[
					[
						"Wenn wir keinen großen Strandparkplatz bauen, sondern einen Shuttlebus einführen – was spricht dafür?",
						[
							["Der Boden bleibt frei und auch Gäste oder Jugendliche ohne Auto erreichen den Strand.", "Richtig – das schont Natur und stärkt den Zugang für alle.", true],
							["Ein Shuttlebus fährt ganz ohne Fahrer und ohne jegliche Kosten.", "Auch ein Bus verursacht laufende Kosten für Betrieb und Personal."],
						],
					],
					[
						"Und welchen Nachteil müssen wir im Gemeinderat ehrlich mitbedenken?",
						[
							["Der Busbetrieb kostet Geld – etwa Gemeinde und Hotels müssen die Finanzierung klären.", "Genau: Gute Entscheidungen wägen Nutzen und Kosten ab!", true],
							["Mit einem Bus darf kein einziges Restaurant am Strand mehr öffnen.", "Lokale profitieren oft sogar von gut erreichbaren Stränden."],
						],
					],
				],
				"So ein abgewogener Vorschlag hilft dem ganzen Ort weiter!",
				"Gut argumentiert!",
			),
			mark(
				"text",
				"Typische Saison-Unterschiede prüfen",
				"Tippe die zwei *richtigen* Aussagen über Alpen und Mittelmeer an.",
				[
					["Beide Regionen hängen oft stark von einer Hauptsaison ab (Winter oder Sommer).", "Genau – das macht Einnahmen schwankungsanfällig.", true],
					["Hoher Wasserverbrauch trifft beide Regionen: Schneekanonen im Winter, Pools im Sommer.", "Richtig – bei ganz unterschiedlichen Wetterlagen.", true],
					["Am Mittelmeer gibt es im Sommer keinen Wassermangel, weil das Meer direkt nebenan liegt.", "Meerwasser ist salzig; Pools und Haushalte brauchen Süßwasser."],
					["Tourismus hat entweder nur Vorteile oder nur Nachteile für einen Ort.", "Meist treffen wirtschaftliche Chancen und Belastungen aufeinander."],
				],
				"Treffsicher verglichen!",
			),
		],
		tip: "Frag dich: Geht es um Natur, um Geld oder um das Zusammenleben der Menschen vor Ort?",
		slips: [
			"Einnahmen eines Betriebs betreffen den wirtschaftlichen (ökonomischen) Blickwinkel.",
			"Gerodeter Wald betrifft die Natur – also den ökologischen Blickwinkel.",
		],
		practice: [
			choice(
				"p1",
				"Welcher Blickwinkel fragt nach den *Einnahmen* eines Hotels und neuen Arbeitsplätzen?",
				"der ökonomische",
				[
					["der ökologische Blickwinkel", "Ökologisch fragt nach Natur, Wald, Boden und Wasser."],
					["der soziale Blickwinkel", "Sozial fragt nach Wohnen, Treffpunkten und Alltag der Menschen."],
				],
				"Ökonomisch bedeutet wirtschaftlich – es geht um Einnahmen, Kosten und Arbeit.",
				"Welches Fachwort steckt hinter „Wirtschaft“?",
			),
			tap(
				"p2",
				"Welche zwei Beispiele beschreiben *ökologische* Folgen des Tourismus?",
				[
					"Für Skipisten werden Bäume am Berghang gerodet.",
					"Pools verbrauchen im trockenen Sommer viel Grundwasser.",
					"Ein Hotel bildet eine neue Köchin aus.",
					"Einheimische finden schwerer eine dauerhafte Wohnung.",
				],
				[0, 1],
				"Waldrodung und Wasserverbrauch treffen direkt die Natur; Ausbildung ist ökonomisch, Wohnungsnot sozial.",
				"Suche gezielt nach Folgen für Natur und Wasser.",
			),
			choice(
				"p3",
				"Warum geraten Einheimische in beliebten Badeorten oft in *Wohnungsnot*?",
				"Viele Wohnungen werden lukrativer an Feriengäste vermietet.",
				[
					["Viele Häuser am Meer bleiben im Sommer leer.", "Gerade in der Sommersaison sind Hotels und Ferienwohnungen voll belegt."],
					["Gemeinden bauen neue Hotels ausschließlich für Einheimische vor Ort.", "Neue Anlagen entstehen meist für Feriengäste und verdrängen Dauerwohnraum."],
				],
				"Wenn Eigentümer Wohnungen lieber kurzfristig an Touristen vermieten, fehlen bezahlbare Dauerwohnungen.",
				"Überlege, wem Wohnungen fehlen, wenn fast alles an Urlauber vermietet wird.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Im erfundenen Skidorf schlägt jemand vor: „Wir verdoppeln die Zahl der Schneekanonen, damit die Saison länger dauert.“\nWelche zwei Blickwinkel geraten dabei am ehesten in Konflikt?",
				"ökonomische Einnahmen gegen ökologische Belastung",
				[
					["soziale Treffpunkte gegen längere Winter", "Im Kern stehen wirtschaftliche Einnahmen gegen Wasser- und Energiebedarf in der Natur."],
					["höherer Wasserverbrauch gegen niedrigere Liftpreise für Familien", "Schneekanonen sollen die Saison verlängern, belasten dabei aber Wasser und Energie."],
				],
				"Eine längere Saison zielt auf ökonomische Einnahmen, erhöht aber zugleich die ökologische Belastung durch Wasser- und Stromverbrauch.",
				"Stelle wirtschaftliche Einnahmen dem Bedarf an Wasser und Energie in der Natur gegenüber.",
			),
			choice(
				"b2",
				"Warum reicht es für einen guten Vergleich von Skidorf und Badeort *nicht*, nur über einen der beiden Orte zu sprechen?",
				"Erst dieselben drei Fragen an beide Orte machen Gemeinsamkeiten und Unterschiede sichtbar.",
				[
					["Weil ein Skidorf allein gar keine wirtschaftlichen Folgen hat.", "Auch ein Skidorf hat starke ökonomische, ökologische und soziale Folgen."],
					["Weil man am Mittelmeer nur die Sommersaison betrachten darf.", "Ein fairer Vergleich betrachtet für beide Orte alle drei Blickwinkel."],
				],
				"Ein Vergleich gelingt erst, wenn du dieselben Kriterien (ökologisch, ökonomisch, sozial) auf beide Orte anwendest.",
				"Was macht einen echten Vergleich aus?",
			),
		],
		jobs: [
			"Vergleiche Skidorf und Badeort aus ökologischer, ökonomischer und sozialer Sicht.",
			"Empfiehl für den Küstenort Shuttlebus oder Parkplatz – und nenne ehrlich einen Nachteil.",
		],
		starts: [
			"Ökonomisch verdienen im Skidorf …, am Mittelmeer …",
			"Ökologisch fällt bei beiden auf, dass …",
			"Für das Zusammenleben vor Ort bedeutet das …",
		],
		topic: "Alpen und Mittelmeer: ökologisch, ökonomisch und sozial",
		note: "Einnahmen, Natur und Zusammenleben immer gemeinsam abwägen.",
	},

	/* ---------- 1.3 Von der Landbrücke bis in die Anden ---------- */
	{
		id: "amerika",
		picture: americasMap,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "bruecke",
					x: 334,
					y: 72,
					r: 48,
					label: "Mittelamerikanische Landbrücke bei Panama",
					ask: "Was verbindet die schmale Landbrücke bei Panama?",
					answer: "Sie verbindet *Nord- und Südamerika* zwischen *Pazifik* im Westen und *Karibischem Meer* im Osten.",
				},
				{
					id: "anden",
					x: 382,
					y: 230,
					r: 58,
					label: "Anden entlang der Pazifikküste",
					ask: "Wie nutzten Menschen im Inkareich die steilen Anden?",
					answer: "Entlang der *Pazifikküste* liegen die *Anden*. Im heutigen *Peru* verbanden Straßen die Städte, und auf *Terrassen* wuchsen etwa *Kartoffeln*.",
				},
				{
					id: "amazonas",
					x: 478,
					y: 148,
					r: 54,
					label: "Amazonastiefland in Brasilien",
					ask: "Wohin fließt der Amazonas – und wie nutzen Gemeinschaften den Wald?",
					answer: "Östlich der Anden fließt der *Amazonas* durch feuchtes Tiefland in *Brasilien* zum *Atlantik*. Gemeinschaften sammeln Nüsse, sodass der Wald nachwachsen kann.",
				},
			],
		},
		finalLook: "bruecke anden amazonas",
		hook: "Tippe *Landbrücke*, *Anden* und *Amazonas* an! Unterscheide heutige Grenzen von den Reichen vor 1492.",
		found: "Die Karte zeigt heutige Staaten – aber schon lange vor 1492 prägten *Inka-Terrassen* und *Gemeinschaften in Amazonien* den Kontinent!",
		pieces: [
			{
				title: "Drei Naturräume in Mittel- und Südamerika",
				look: "bruecke anden amazonas",
				text: "Südlich von Mexiko verbindet die schmale *Landbrücke* über Guatemala und Costa Rica bis *Panama* beide Kontinente zwischen *Pazifik* und *Karibik*. In Südamerika ziehen sich die *Anden* am Pazifik entlang; östlich davon strömt der *Amazonas* durch Brasilien zum *Atlantik*.",
				chips: [
					[
						c("earth", "Landbrücke", "Panama · Pazifik ↔ Karibik"),
						c("fire", "Anden", "Westküste · Peru · Terrassen"),
					],
					[c("water", "Amazonas", "feuchtes Tiefland → Atlantik")],
				],
			},
			{
				title: "Leben vor der europäischen Eroberung",
				picture: colonialViews,
				look: "0",
				text: "Amerika war vor 1492 längst bewohnt: Im *Inkareich* (im Gebiet des heutigen Peru um *Cusco*) verbanden Straßen die Städte, und *Terrassen* machten den Anbau von Kartoffeln möglich. Im Regenwald sicherten schonende Nutzung und Sammeln das Nachwachsen der Bäume.",
				chips: [
					[
						c("land", "Inkareich", "Straßen · Cusco · Kartoffeln"),
						c("water", "Amazonien", "Waldnutzung ohne Kahlschlag"),
					],
				],
			},
			{
				title: "Kolonialisierung: Ziele und Erfahrungen",
				picture: colonialViews,
				look: "0",
				text: "Nach *1492* eroberten europäische Mächte weite Gebiete. Die spanische Krone suchte *Edelmetalle* (wirtschaftlich) und wollte das *Christentum* verbreiten (religiös). *1532* nahm Pizarro den Inka-Herrscher *Atahualpa* gefangen. Manche Gruppen verbündeten sich gegen die Inka, andere leisteten Widerstand; viele starben an eingeschleppten *Krankheiten* oder litten unter *Zwangsarbeit*.",
				chips: [
					[
						c("fire", "Ziele Spaniens", "Edelmetalle & Mission"),
						c("people", "Folgen vor Ort", "Fremdherrschaft · Krankheiten · Zwangsarbeit"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Eine Karte mit drei Räumen",
				"Ordne jeden Hinweis dem richtigen Raum auf der Karte zu.",
				[
					["br", "Landbrücke", "earth"],
					["an", "Anden", "fire"],
					["am", "Amazonastiefland", "water"],
				],
				[
					["Panama zwischen Karibik und Pazifik", "br", "Hier liegt der schmale Übergang nach Südamerika."],
					["Von Guatemala über Costa Rica nach Panama", "br", "Diese Staaten bilden die mittelamerikanische Landbrücke."],
					["Terrassen an steilen Hängen in Peru", "an", "In den Anden erleichterten Stufen den Anbau."],
					["Das Hochland um die Inkastadt Cusco", "an", "Cusco liegt hoch im Gebirge im heutigen Peru."],
					["Feuchter Regenwald im Norden Brasiliens", "am", "Das Tiefland liegt östlich der Anden."],
					["Der große Strom mündet nach Osten in den Atlantik.", "am", "Der Amazonas entwässert das Tiefland."],
				],
				"Topographie sicher im Griff!",
				americasMap,
				"bruecke anden amazonas",
			),
			place(
				"boxes",
				"Ziele der Eroberer vs. Erfahrungen vor Ort",
				"Trenne Motive Spaniens von den Folgen für indigene Menschen.",
				[
					["spa", "Ziele Spaniens", "fire"],
					["ind", "Erfahrungen vor Ort", "people"],
				],
				[
					["Silber und Gold für die spanische Krone gewinnen", "spa", "Ein zentrales wirtschaftliches Motiv."],
					["Den christlichen Glauben verbreiten (Mission)", "spa", "Ein religiös begründetes Ziel."],
					["Gefangennahme des Inka-Herrschers Atahualpa (1532)", "ind", "Die eigene Herrschaft im Inkareich wurde zerstört."],
					["Eingeschleppte Krankheiten und Zwangsarbeit", "ind", "Millionen Menschen verloren Leben oder Freiheit."],
				],
				"Wichtig! Geschichte sieht je nach Perspektive ganz anders aus.",
				colonialViews,
				"0",
			),
			mark(
				"text",
				"Ausstellungsschild kritisch prüfen",
				"Eine Ausstellung heißt nur „Gold und neue Länder für Spanien“. Tippe die zwei *besten Einwände* an!",
				[
					["Die Länder waren nicht neu, sondern längst von indigenen Völkern bewohnt.", "Genau – „neu“ war das Land nur aus europäischer Sicht.", true],
					["Der Titel verschweigt sowohl die Mission als auch Zwangsarbeit und Krankheiten.", "Richtig – ein faires Schild zeigt beide Perspektiven.", true],
					["In den Anden gab es vor 1532 weder Städte noch Straßen.", "Das Inkareich hatte Städte wie Cusco und ein dichtes Straßennetz."],
					["Alle indigenen Gruppen dachten und handelten genau gleich.", "Manche leisteten Widerstand, andere verbündeten sich zeitweise gegen die Inka."],
				],
				"Stark begründet!",
			),
		],
		tip: "Unterscheide religiöse Ziele (Glauben verbreiten) von wirtschaftlichen (Silber, Handel).",
		slips: [
			"Silber für die Krone ist ein wirtschaftliches Ziel, kein religiöses.",
			"Handelswege zu kontrollieren dient vor allem Wirtschaft und Macht.",
		],
		practice: [
			choice(
				"p1",
				"An welchem Ozean ziehen sich die *Anden* entlang der Westseite Südamerikas hin?",
				"am Pazifik",
				[
					["am Atlantik im Osten", "In den Atlantik mündet der Amazonas im Osten."],
					["an der Karibik im Norden", "Die Karibik liegt östlich der mittelamerikanischen Landbrücke."],
				],
				"Die Anden verlaufen direkt entlang der Pazifikküste im Westen Südamerikas.",
				"Schau auf der Karte an die linke (westliche) Küste Südamerikas.",
				americasMap,
				"anden",
			),
			choice(
				"p2",
				"Warum bauten Menschen im Inkareich *Terrassen* an den steilen Hängen der Anden?",
				"um an steilen Hängen flache Stufen für den Anbau von Kartoffeln zu schaffen",
				[
					["um Regenwasser direkt in den Atlantik zu leiten", "Terrassen sollten Boden und Wasser am Hang halten, nicht ableiten."],
					["um die Straßen zwischen Cusco und Panama zu verbreitern", "Das Inkareich hatte zwar Straßen, Terrassen dienten aber dem Ackerbau."],
				],
				"Terrassen hielten Boden und Wasser am steilen Hang fest und ermöglichten Ackerbau im Hochgebirge.",
				"Überlege, was passiert, wenn Regen auf einen steilen, ungestuften Hang fällt.",
			),
			tap(
				"p3",
				"Welche zwei *Hauptziele* verfolgte die spanische Krone bei der Kolonialisierung Amerikas?",
				[
					"Edelmetalle wie Silber und Gold gewinnen",
					"das Christentum verbreiten (Mission)",
					"die Herrschaft der Inka in Peru dauerhaft stärken",
					"alle europäischen Handelswege über den Atlantik schließen",
				],
				[0, 1],
				"Wirtschaftliche (Edelmetalle) und religiöse Motive (Mission) prägten die spanische Eroberung.",
				"Denk an das wirtschaftliche und das kulturell-religiöse Motiv.",
			),
		],
		bonus: [
			order(
				"b1",
				"Ein Forscherteam reist quer durch Südamerika – von der Westküste bis zur Mündung des Amazonas.\nOrdne die vier Naturräume auf der Karte von *West nach Ost*!",
				[
					"Pazifikküste vor Peru",
					"Hochgebirge der Anden mit Terrassen",
					"feuchtes Amazonastiefland in Brasilien",
					"Atlantikküste im Osten Südamerikas",
				],
				"Von West nach Ost liegen Pazifik, Anden, Amazonastiefland und Atlantik hintereinander.",
				"Beginne links am Pazifik und folge dann dem Flusslauf des Amazonas nach Osten.",
				americasMap,
				"anden amazonas",
			),
			choice(
				"b2",
				"Warum kann man auf einer heutigen politischen Karte Südamerikas das *Inkareich* nicht einfach an einer einzigen Landesgrenze ablesen?",
				"Das Inkareich reichte über mehrere heutige Staatsgrenzen hinweg.",
				[
					["Die heutigen Staaten sind älter als die Inka.", "Die heutigen Staaten entstanden erst Jahrhunderte nach der Kolonialzeit."],
					["Das historische Inkareich lag ausschließlich im Regenwald am Amazonas.", "Das Zentrum lag im Hochgebirge der Anden um Cusco, über mehrere heutige Staaten hinweg."],
				],
				"Heutige Staatsgrenzen entstanden viel später; historische Reiche müssen von modernen Grenzen unterschieden werden.",
				"Vergleiche das historische Reich mit modernen Grenzen wie Peru, Ecuador oder Bolivien.",
			),
		],
		jobs: [
			"Beschreibe deinen Weg von Panama über Peru (Anden) bis ins Amazonastiefland Brasiliens.",
			"Schreibe ein faires Ausstellungsschild mit den Zielen Spaniens und den Erfahrungen der Menschen vor Ort.",
		],
		starts: [
			"Von Panama reise ich an der Pazifikküste nach Süden bis …",
			"In den Anden steige ich hinauf und gelange nach Osten ins …",
			"Spanien wollte …, doch für die Menschen vor Ort bedeutete das …",
		],
		topic: "Landbrücke, Anden, Amazonas und Kolonialisierung ab 1492",
		note: "Ziele der Eroberer und Sicht indigener Völker trennen.",
	},

	/* ---------- 1.4 Wann wird eine Gefahr zur Katastrophe? ---------- */
	{
		id: "naturgefahren",
		picture: hazardScene,
		explore: {
			kind: "beats",
			calls: [
				"Dauerregen auf nassem Boden",
				"Freie Aue vs. Schutzwand",
				"Erdbeben an der Küste Perus",
				"Erdbebensicher bauen & Steilhang",
			],
			captions: [
				"In *Passau* treffen drei Flüsse zusammen: *Donau*, *Inn* und *Ilz*.",
				"Fällt tagelang Regen auf bereits gesättigten Boden, fließt Wasser rasch in die Flüsse – Hochwasserwellen verstärken sich.",
				"Eine *freie Flussaue* gibt dem Wasser Platz; an bebauten Ufern schützen mobile Wände Häuser vor Flut und ausgelaufenem Heizöl.",
				"An der Küste *Perus* schiebt sich die *Nazca-Platte* unter die *Südamerikanische Platte* – verhakte Stellen lösen sich ruckartig.",
				"Stabile, verstrebte Gebäude können Leben retten; an steilen Hängen drohen zusätzlich *Hangrutsche*.",
			],
		},
		finalLook: "2",
		hook: "Verfolge *Hochwasser in Passau* und *Erdbeben in Peru*! Wovon hängt ab, wie groß der Schaden wird?",
		found: "Eine *Naturgefahr* wird erst dann zur *Katastrophe*, wenn Schäden Menschen vor Ort überfordern – passender *Schutz* begrenzt sie!",
		pieces: [
			{
				title: "Hochwasser in Passau: drei Flüsse, nasse Böden",
				look: "0",
				text: "In *Passau* treffen *Donau*, *Inn* und *Ilz* aufeinander. Ist der Boden bereits nass, fließt Dauerregen schnell in die Flüsse. Überflutet Wasser bebaute Ufer, laufen Keller voll, Straßen sind gesperrt und ausgelaufenes *Heizöl* verschmutzt Wiesen.",
				chips: [
					[
						c("water", "Ursache", "Dauerregen + nasser Boden + 3 Flüsse"),
						c("fire", "Folge", "volle Keller · Öl in Wiesen"),
					],
				],
			},
			{
				title: "Erdbeben in Peru: Erdplatten in Bewegung",
				look: "3",
				text: "Vor der Küste *Perus* schiebt sich die ozeanische *Nazca-Platte* unter die *Südamerikanische Platte*. Lösen sich verhakte Stellen plötzlich, bebt die Erde. Schwache Mauern können einstürzen, und an steilen Hängen verschütten *Hangrutsche* Zufahrtsstraßen.",
				chips: [
					[
						c("earth", "Ursache", "ruckartige Bewegung verhakter Platten"),
						c("fire", "Folge", "Einsturz · verschüttete Straßen"),
					],
				],
			},
			{
				title: "Schutz muss zur Gefahr passen",
				look: "2",
				text: "Eine *Naturgefahr* wird zur *Katastrophe*, wenn die Schäden vor Ort kaum allein bewältigt werden können. Eine *freie Flussaue*, Warnungen und mobile Schutzwände begrenzen Hochwasser; *erdbebengerechte Bauten* mit Verstrebungen senken in Peru das Einsturzrisiko.",
				chips: [
					[
						c("land", "Passau", "freie Aue · Warnung · Schutzwand"),
						c("law", "Peru", "verstrebte Bauten · sichere Hänge"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Zwei Gefahren untersuchen",
				"Trenne Entstehung (Ursache), Folge (Auswirkung) und Schutzmaßnahme.",
				[
					["urs", "Ursache", "earth"],
					["aus", "Auswirkung", "fire"],
					["sch", "Schutz", "land"],
				],
				[
					["Auf gesättigte Böden fällt tagelang weiterer Regen.", "urs", "Das Wasser versickert kaum und fließt schnell ab."],
					["Verhakte Erdplatten lösen sich ruckartig.", "urs", "Die frei werdende Energie löst das Beben aus."],
					["Öl aus überfluteten Kellern verschmutzt eine Wiese.", "aus", "Das ist ein schwerer Folgeschaden für die Natur."],
					["Nach dem Beben versperrt Geröll eine Zufahrtsstraße.", "aus", "Der Hangrutsch behindert Rettung und Verkehr."],
					["In Passau werden mobile Schutzwände aufgebaut.", "sch", "Sie halten das Wasser von Gebäuden fern."],
					["Ein Schulgebäude bekommt Verstrebungen gegen Beben.", "sch", "Stabile Bauweise senkt das Einsturzrisiko."],
				],
				"Sauber getrennt! Jede Gefahr braucht ihren eigenen Schutz.",
			),
			place(
				"steps",
				"Kette beim Hochwasser in Passau",
				"Ordne die vier Schritte vom Regen bis zur Schutz-Entscheidung zeitlich.",
				[
					["s1", "1.", "water"],
					["s2", "2.", "earth"],
					["s3", "3.", "fire"],
					["s4", "4.", "land"],
				],
				[
					["Tagelanger Regen sättigt den Boden im Einzugsgebiet.", "s1", "Am Anfang füllen sich die Bodenporen mit Wasser."],
					["Donau, Inn und Ilz tragen gleichzeitig hohe Wellen nach Passau.", "s2", "Am Zusammenfluss steigt der Pegel besonders stark."],
					["Warnungen gehen raus, mobile Schutzwände werden aufgestellt.", "s3", "Frühwarnung gibt Zeit für Schutzmaßnahmen."],
					["Freie Flussauen nehmen Wasser auf und dämpfen die Welle.", "s4", "Raum für den Fluss mindert Schäden flussabwärts."],
				],
				"Exakt! Du siehst, wo der Mensch eingreifen kann.",
				hazardScene,
				"2",
			),
			mark(
				"text",
				"Gefahr oder Katastrophe? Zwei Dörfer vergleichen",
				"Tippe die zwei *treffenden* Erklärungen an, warum dasselbe Ereignis verschieden schlimm enden kann.",
				[
					["In einer freien Aue richtet Hochwasser weit weniger Schaden an als in einem dicht bebauten Stadtteil.", "Genau: Wo Menschen bauen, steigt das Schadensrisiko.", true],
					["Verstärkte Häuser können ein Beben überstehen, während schwache Mauern einstürzen.", "Richtig – Bauweise und Vorsorge machen oft den Unterschied.", true],
					["Mobile Schutzwände können sowohl Hochwasser als auch starke Erdbeben komplett stoppen.", "Schutzwände helfen gegen Wasser, nicht gegen Erdbeben."],
					["Jeder starke Regen ist automatisch sofort eine Naturkatastrophe.", "Zur Katastrophe wird eine Gefahr erst bei überfordernden Schäden."],
				],
				"Sehr genau unterschieden!",
			),
		],
		tip: "Überlege, was Wasser braucht, wenn es nicht hoch in die Straßen gedrückt werden soll.",
		slips: [
			"Eine Aue am Fluss kann das Wetter im Einzugsgebiet nicht verändern.",
			"Eine Aue bremst und verteilt das Wasser, statt es durch die Stadt zu beschleunigen.",
		],
		practice: [
			choice(
				"p1",
				"Wodurch entsteht an der Küste *Perus* ein starkes Erdbeben?",
				"eine ruckartige Bewegung verhakter Erdplatten",
				[
					["starker Dauerregen auf nassen Böden", "Dauerregen löst Hochwasser aus, keine Bewegung von Erdplatten."],
					["das gleichzeitige Zusammentreffen dreier großer Flüsse", "Diese drei Flüsse treffen in Passau zusammen und bringen Hochwasser."],
				],
				"Dort schiebt sich die Nazca-Platte unter die Südamerikanische Platte; lösen sich verhakte Stellen plötzlich, bebt der Boden.",
				"Denk an die beiden Erdplatten vor der Westküste Südamerikas.",
				hazardScene,
				"3",
			),
			choice(
				"p2",
				"Wann wird aus einer *Naturgefahr* eine *Naturkatastrophe*?",
				"wenn Schäden Menschen vor Ort so stark treffen, dass sie allein überfordert sind",
				[
					["sobald ein Fluss eine unbewohnte Aue leicht überschwemmt", "Auf einer leeren Aue entsteht meist kein katastrophaler Schaden."],
					["immer dann, wenn eine Hochwasserwarnung ausgegeben wird", "Eine Warnung hilft gerade, Katastrophen zu verhindern."],
				],
				"Erst wenn Menschen, Gebäude oder Natur so schwer getroffen sind, dass Hilfe von außen nötig wird, spricht man von einer Katastrophe.",
				"Vergleiche eine überflutete leere Wiese mit einem überfluteten Stadtteil.",
			),
			tap(
				"p3",
				"Welche zwei *Schutzmaßnahmen* passen wirklich zu ihrer jeweiligen Gefahr?",
				[
					"freie Flussauen und mobile Schutzwände bei Hochwasser in Passau",
					"erdbebengerechte, verstrebte Bauten in Peru",
					"Hochwasser-Schutzwände gegen das Schieben von Erdplatten",
					"dichte Bebauung direkt bis ans Flussufer",
				],
				[0, 1],
				"Schutz wirkt nur, wenn er genau zur Gefahr passt: Platz & Wände gegen Wasser, stabile Bauweise gegen Erschütterungen.",
				"Prüfe genau, welche Maßnahme wirklich gegen welche Gefahr hilft.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Nach demselben Erdbeben in Peru bleibt Dorf A bewohnbar, während Dorf B rasch Hilfe von außen braucht.\nWelche Kombination erklärt diesen Unterschied am besten?",
				"Verstärkte Häuser in Dorf A hielten stand; in Dorf B versperrte zudem ein Hangrutsch die Zufahrt.",
				[
					["Dorf A stellte mobile Hochwasserwände auf, Dorf B dagegen nicht.", "Hochwasserwände schützen nicht vor Bodenerschütterungen."],
					["In Dorf A fielen weniger Niederschläge auf die umliegenden Felder.", "Niederschläge betreffen Hochwasser, nicht die Stärke von Erdbebenschäden."],
				],
				"Gleiche Naturgefahr führt je nach Bauweise, Hanglage und Erreichbarkeit zu völlig unterschiedlichen Folgen.",
				"Achte auf Bauweise und Steilhang nach einem Beben.",
			),
			choice(
				"b2",
				"Warum reicht es bei einem Hochwasser nicht, nur die Schäden an *Häusern* zu betrachten?",
				"Heizöl aus Kellern kann Böden und Wiesen verschmutzen.",
				[
					["Hochwasser betrifft ausschließlich unbebaute Auen außerhalb der Städte.", "Gerade überflutete Stadtteile und Keller bergen Risiken für Menschen und Umwelt."],
					["Überschwemmungen lösen unter den Häusern sofort Verschiebungen der Erdplatten aus.", "Hochwasser wirkt an der Oberfläche, nicht auf Erdplatten."],
				],
				"Naturkatastrophen treffen Mensch und Umwelt zugleich – etwa wenn ausgelaufenes Heizöl Böden und Gewässer belastet.",
				"Denk an die Umweltfolgen im Passau-Beispiel.",
			),
		],
		jobs: [
			"Erkläre eine mögliche Hochwasserkatastrophe in Passau (Ursache, Folgen für Mensch und Natur).",
			"Erkläre, warum nach demselben Erdbeben in Peru ein Dorf bewohnbar bleibt und ein anderes Hilfe braucht.",
		],
		starts: [
			"In Passau entsteht Hochwasser, wenn …",
			"Gefährlich für Menschen und Umwelt wird es, weil …",
			"Mit freien Auen und Schutzwänden lassen sich …",
		],
		topic: "Hochwasser in Passau, Erdbeben in Peru und passender Schutz",
		note: "Schutz begrenzt Schäden – auch wenn die Naturgefahr bleibt.",
	},
];
