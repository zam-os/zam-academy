import {
	building,
	fields,
	maat,
	nileMap,
	nileYear,
	regalia,
	sailing,
	society,
	statehood,
	tomb,
	writing,
} from "../scenes/egypt";
import { diagram } from "../scenes/research";
import { nilometer, shadufWork } from "../scenes/technology";
import type { StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap, tune } from "./make";

export const LB2: StudioLesson[] = [
	/* ---------- 2.1 Ägypten auf der Geschichtskarte ---------- */
	{
		id: "gg6-aegypten-nil-karte",
		span: [-3000, -30],
		picture: nileMap,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "unter",
					x: 386,
					y: 80,
					r: 46,
					label: "Nildelta im Norden",
					ask: "Wo fächert sich der Nil am Mittelmeer auf?",
					answer: "Im breiten *Nildelta* – das ist *Unterägypten* im Norden.",
				},
				{
					id: "gruen",
					x: 374,
					y: 204,
					r: 48,
					label: "Fruchtland am Nil",
					ask: "Wo wächst mitten in der Wüste das Grüne?",
					answer: "Im schmalen *Fruchtland* direkt am Fluss – dem *„Schwarzen Land“*.",
				},
				{
					id: "ober",
					x: 422,
					y: 300,
					r: 48,
					label: "Niltal im Süden",
					ask: "Wo liegt der südliche Teil des Niltals?",
					answer: "Flussaufwärts im Süden liegt *Oberägypten* bis zum 1. Katarakt.",
				},
			],
		},
		finalLook: "gruen ober unter",
		hook: "Untersuche die Ägypten-Karte! Tippe die drei leuchtenden Stellen am Nil an.",
		found: "Der Nil bildet eine lange grüne Oase mitten in der Wüste – geschützt vom *„Roten Land“* rundherum!",
		pieces: [
			{
				title: "Kriterienkatalog: Eine Geschichtskarte erschließen",
				look: "gruen ober unter",
				text: "Arbeite jede Geschichtskarte in vier Schritten durch: Nenne zuerst Thema, Raum und Zeit, lies die Legende, deute Naturräume wie Fluss und Wüste – und trenne alte Räume von heutigen Staatsgrenzen.",
				chips: [
					[
						c("law", "1. Thema & Zeit", "Überschrift lesen"),
						c("water", "2. Legende", "Farben & Zeichen"),
					],
					[
						c("land", "3. Naturraum", "Nil & Wüste deuten"),
						c("earth", "4. Grenzen", "damals vs. heute"),
					],
				],
			},
			{
				title: "„Schwarzes Land“ und „Rotes Land“",
				look: "0 gruen",
				text: "Die Ägypter nannten das dunkle, fruchtbare Schwemmland am Nil *„Schwarzes Land“* (*Kemet*) und die trockene Wüste *„Rotes Land“*. Die Wüste schützte Ägypten jahrhundertelang wie eine natürliche Mauer vor Feinden.",
				chips: [
					[
						c("land", "Schwarzes Land", "fruchtbarer Uferschlamm"),
						c("fire", "Rotes Land", "Wüste schützt vor Angriffen"),
					],
				],
			},
			{
				title: "Der Nil als Wasserstraße in beide Richtungen",
				picture: sailing,
				look: "s1 r1",
				text: "Der Nil fließt von *Süden* (*Oberägypten*) nach *Norden* (*Unterägypten*). Nach Norden trug die *Strömung* die Schiffe; nach Süden schob sie der häufig wehende *Nordwind* mit gesetztem Segel.",
				chips: [
					[
						c("water", "nach Norden", "Flussströmung"),
						c("sun", "nach Süden", "Segel + Nordwind"),
					],
				],
			},
		],
		rounds: [
			tune(
				"Auf dem Nil hin und zurück segeln",
				"Steuere das ägyptische Handelsschiff einmal nach Norden und einmal nach Süden!",
				[
					{ id: "r", label: "Fahrtrichtung", stops: ["nach Norden", "nach Süden"] },
					{ id: "s", label: "Segel", stops: ["Segel eingeholt", "Segel gesetzt"] },
				],
				[0, 1],
				([r, s]) =>
					r === 0 && s === 0
						? "Perfekt! Nach Norden treibt die Strömung das Boot – ohne Segel bremst der Gegenwind nicht."
						: r === 0 && s === 1
							? "Der Nordwind drückt ins gesetzte Segel und bremst gegen die Strömung."
							: r === 1 && s === 1
								? "Stark! Der Nordwind schiebt das Schiff gegen die Strömung nach Süden."
								: "Ohne Segel drückt die Strömung das Schiff wieder zurück nach Norden.",
				[
					[
						"Fahre mit der Strömung nach Norden ins Delta.",
						([r, s]) => r === 0 && s === 0,
						"Nach Norden brauchst du das Segel nicht – es fängt nur Gegenwind.",
					],
					[
						"Fahre mit dem Nordwind zurück nach Süden Richtung Theben.",
						([r, s]) => r === 1 && s === 1,
						"Nach Süden musst du das Segel setzen, damit der Nordwind schiebt!",
					],
				],
				"Wunderbar! Strömung und Nordwind machten den Nil zur idealen Verkehrsachse.",
				{ picture: sailing },
			),
			place(
				"boxes",
				"Schwarzes Land oder Rotes Land?",
				"Ordne jedes Merkmal dem richtigen Naturraum Ägyptens zu.",
				[
					["schwarz", "Schwarzes Land (Niltal)", "land"],
					["rot", "Rotes Land (Wüste)", "fire"],
				],
				[
					["fruchtbarer Schlamm für Getreidefelder", "schwarz", "Nur am Nil konnte man ernten."],
					["Dörfer, Städte und Tempel dicht am Ufer", "schwarz", "Fast alle Ägypter lebten am Wasser."],
					["trockene Sand- und Steinwüste rundum", "rot", "Das war die lebensfeindliche Wüste."],
					["natürlicher Schutz vor feindlichen Heeren", "rot", "Angreifer kamen kaum durch die trockene Wüste."],
					["Grabstätten und Pyramiden am trockenen Rand", "rot", "Gräber legte man jenseits des wertvollen Ackerlands an."],
				],
				"Genau! Beides zusammen prägte Ägyptens Sicherheit und Wohlstand.",
				nileMap,
				"0 gruen",
			),
			place(
				"steps",
				"Kriterienkatalog anwenden",
				"Ordne die vier Schritte beim Auswerten einer Geschichtskarte von Anfang bis Ende.",
				[
					["k1", "Schritt 1", "law"],
					["k2", "Schritt 2", "water"],
					["k3", "Schritt 3", "land"],
					["k4", "Schritt 4", "earth"],
				],
				[
					["Thema, Raum und Zeitraum der Karte nennen", "k1", "Zuerst orientierst du dich an der Überschrift."],
					["Farben, Symbole und Pfeile mit der Legende lesen", "k2", "Danach entschlüsselst du die Zeichen."],
					["Einfluss von Fluss und Wüste auf Siedlung deuten", "k3", "Erst dann ziehst du historische Schlüsse."],
					["Alten Raum von heutigen Staatsgrenzen unterscheiden", "k4", "Zuletzt prüfst du kritisch die Orientierungsgrenzen."],
				],
				"Perfekt! Diesen Kriterienkatalog brauchst du auf jeder weiteren Geschichtskarte.",
			),
		],
		tip: "Denk an Strömung und Nordwind am Nil.",
		slips: [
			"Der Nil fließt das ganze Jahr über von Süden nach Norden ins Mittelmeer.",
			"Über Land wäre schwerer Steintransport viel zu mühsam – der Fluss war die Straße.",
		],
		practice: [
			choice(
				"p1",
				"Warum liegt *Oberägypten* auf der Karte im Süden und *Unterägypten* im Norden?",
				"Weil der Nil im Süden beginnt und nach Norden bis ins Mittelmeer fließt.",
				[
					["Weil im Alten Ägypten die Karten immer mit Süden nach oben gedruckt wurden.", "Die Namen richten sich nach dem Lauf des Flusses, nicht nach einem Kartendruck."],
					["Weil Unterägypten in einer tiefen Bergschlucht unterhalb der Wüste lag.", "Unterägypten ist das flache Mündungsdelta am Meer."],
				],
				"„Ober-“ bedeutet flussaufwärts (im Süden), „Unter-“ flussabwärts an der Mündung im Norden.",
				"Achte auf die Fließrichtung des Nils von den Quellen zur Mündung.",
			),
			choice(
				"p2",
				"Welchen strategischen Vorteil bot das „Rote Land“ dem Alten Ägypten?",
				"Die weite Wüste erschwerte Angriffe fremder Heere über Land.",
				[
					["Es lieferte den fruchtbarsten Boden für drei Getreideernten pro Jahr.", "Fruchtbar war das Schwarze Land am Nil, nicht die Wüste."],
					["Es verband Ägypten mit bequemen gepflasterten Autobahnen nach Europa.", "Die Wüste war schwer zu durchqueren und wirkte als Barriere."],
				],
				"Die umgebende Wüste schützte das Niltal lange Zeit wie eine natürliche Schutzmauer vor Feinden.",
				"Überlege, wie gut ein großes Heer ohne Wasser durch trockene Wüste marschieren kann.",
			),
			tap(
				"p3",
				"Welche zwei Angaben gehören zu den ersten Schritten unseres Kriterienkatalogs für Geschichtskarten?",
				[
					"Thema, Raum und Zeitraum bestimmen",
					"Farben und Zeichen mit der Legende entschlüsseln",
					"heutige Staatsgrenzen als antike Reichsgrenzen deuten",
					"nur die größte Stadt ohne den Fluss beachten",
				],
				[0, 1],
				"Zuerst liest du Titel/Zeitraum und Legende; heutige Staatsgrenzen dienen höchstens zur groben Orientierung.",
				"Prüfe, welche beiden Schritte die Karte sachlich erschließen.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Im Schulatlas begrenzen gerade Linien den Staat Ägypten.\nWarum musst du sie auf einer Geschichtskarte kritisch lesen?",
				"Antike Reiche folgten dem grünen Niltal – gerade Grenzen kamen erst viel später.",
				[
					["Die alten Pharaonen zogen diese geraden Wüstengrenzen bereits 3000 v. Chr. mit dem Lineal.", "Gerade Grenzlinien mitten durch die Sahara entstanden erst in der Neuzeit."],
					["Das Alte Ägypten lag überhaupt nicht am Nil, sondern weiter westlich.", "Das historische Zentrum war gerade das Niltal und das Delta."],
				],
				"Heutige Staatsgrenzen helfen auf Geschichtskarten nur zur Orientierung – antike Räume richteten sich nach Natur und Macht.",
				"Überlege, seit wann man schnurgerade Grenzen durch unbewohnte Wüsten zieht.",
			),
			choice(
				"b2",
				"Ein Händler will 1400 v. Chr. Zedernholz vom Mittelmeer flussaufwärts nach Theben bringen.\nWie reist sein Schiff am leichtesten?",
				"Er setzt das Segel, und der Nordwind schiebt ihn gegen die Strömung.",
				[
					["Er holt das Segel ein und lässt sich einfach von der Strömung nach Süden treiben.", "Die Strömung fließt nach Norden, also in die genau falsche Richtung."],
					["Er wartet ab, bis der Nil im Herbst seine Fließrichtung umkehrt.", "Der Nil fließt immer nach Norden."],
				],
				"Von der Mündung nach Theben geht es nach Süden (flussaufwärts) – dafür nutzt das Schiff den Nordwind mit Segel.",
				"Prüfe zuerst, ob Theben nördlich oder südlich des Mittelmeers liegt.",
			),
		],
		jobs: [
			"Werte die Ägypten-Karte aus und erkläre Schwarzes und Rotes Land.",
			"Erkläre, warum heutige gerade Staatsgrenzen auf einer Geschichtskarte Vorsicht verlangen.",
		],
		starts: [
			"Die Geschichtskarte zeigt … im Zeitraum …",
			"„Schwarzes Land“ war …, „Rotes Land“ dagegen …",
		],
		topic: "Geschichtskarte, Kriterienkatalog und Naturraum Nil",
		note: "Schwarzes Land nährt, Rotes Land schützt, Nil verbindet.",
	},

	/* ---------- 2.2 Niljahr & Bewässerung ---------- */
	{
		id: "gg6-niljahr-bewaesserung",
		span: [-3000, -30],
		picture: nileYear,
		explore: {
			kind: "slide",
			from: "Trockenzeit",
			to: "Ernte (Schemu)",
			label: "Monat im Niljahr",
			stops: [
				"Vor der Flut ist der Boden am Nil rissig und trocken.",
				"Ab Juni schwillt der Fluss an: Regen im fernen Hochland lässt den Nil steigen.",
				"*Achet* (Flutzeit): Das Wasser bedeckt die Felder – Bauern helfen oft auf Staatsbaustellen.",
				"Das Wasser zieht sich zurück und lässt dunklen, *fruchtbaren Mineralschlamm* zurück.",
				"*Peret* (Aussaat): Bauern säen Getreide ein und leiten Wasser über Kanäle bis an den Talrand.",
				"*Schemu* (Ernte): Das Korn reift, Bauern ernten und Schreiber messen die Abgaben ab.",
			],
			goal: 5,
		},
		finalLook: "5",
		hook: "Schieb das Niljahr von der Trockenzeit bis zur Ernte! Wann wird das Feld fruchtbar?",
		found: "Drei Jahreszeiten prägten das Leben: *Achet* (Flut), *Peret* (Aussaat) und *Schemu* (Ernte).",
		pieces: [
			{
				title: "Herodots Satz: „Ein Geschenk des Nils“",
				look: "3",
				text: "Der griechische Historiker *Herodot* nannte Ägypten ein *„Geschenk des Nils“*. Denn jedes Jahr brachte die Nilflut nährstoffreichen Schlamm, der die Äcker mitten in der Wüste natürlich düngte.",
				chips: [
					[
						c("water", "Achet", "Überschwemmung"),
						c("land", "Peret", "Aussaat im Schlamm"),
						c("sun", "Schemu", "Erntezeit"),
					],
				],
			},
			{
				title: "Ohne menschliche Arbeit reichte der Fluss nicht",
				picture: shadufWork,
				look: "4 gewicht kanal",
				text: "Ein bloßes Naturgeschenk genügte jedoch nicht: Bauern und Staat bauten *Dämme*, *Speicherbecken* und *Kanäle*. Mit dem *Schaduf* (Schöpfbalken mit Gegengewicht) hoben Menschen Wasser auch auf höher gelegene Felder.",
				chips: [
					[
						c("earth", "Dämme & Kanäle", "Wasser verteilen"),
						c("water", "Schaduf", "Wasser hochheben"),
					],
				],
			},
			{
				title: "Nilometer, Vermessung und Staat",
				picture: nilometer,
				look: "f1 a1",
				text: "An *Nilometern* maßen Beamte die Fluthöhe: Zu wenig Wasser bedeutete Hunger, zu viel zerstörte Dörfer. Nach jeder Flut vermaßen Seilspanner die Grenzen neu – dafür brauchte Ägypten straffe *staatliche Planung*.",
				chips: [
					[
						c("law", "Nilometer", "Flut & Steuern messen"),
						c("sun", "Planung", "braucht starken Staat"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Die drei Jahreszeiten am Nil",
				"Ordne jede Arbeit der richtigen Jahreszeit des Niljahrs zu.",
				[
					["achet", "Achet (Flut)", "water"],
					["peret", "Peret (Aussaat)", "land"],
					["schemu", "Schemu (Ernte)", "sun"],
				],
				[
					["Die Äcker stehen ganz unter Wasser.", "achet", "Während Achet überflutet der Nil das Tal."],
					["Viele Bauern arbeiten auf Baustellen des Pharaos.", "achet", "Auf überfluteten Feldern kann niemand pflügen."],
					["Bauern säen Körner in den dunklen Nilschlamm.", "peret", "Nach dem Rückgang der Flut beginnt die Saat."],
					["Kanäle und Schadufs versorgen die jungen Pflanzen.", "peret", "Beim Wachsen brauchen die Felder laufend Wasser."],
					["Das reife Korn wird geschnitten und gespeichert.", "schemu", "In der Trocken- und Erntezeit wird geerntet."],
				],
				"Genau! Achet, Peret und Schemu gaben dem ganzen Jahr seinen Takt.",
			),
			tune(
				"Flutstand und Abgaben am Nilometer prüfen",
				"Stelle am Nilometer ein, wann eine reiche Ernte möglich ist und wann die Ernte bedroht ist!",
				[
					{ id: "f", label: "Nilflut", stops: ["zu niedrig", "gute Flut", "zu hoch"] },
					{ id: "a", label: "Abgaben", stops: ["gering", "hoch"] },
				],
				[0, 1],
				([f, a]) =>
					f === 1 && a === 1
						? "Gute Flut: Die Speicher füllen sich, der Staat kann hohe Abgaben einziehen."
						: f === 0 && a === 0
							? "Zu niedrige Flut: Wenige Felder werden nass – nur geringe Abgaben sind tragbar."
							: f === 2
								? "Zu hohe Flut: Dämme brechen und Dörfer werden beschädigt."
								: "Achte darauf, dass Abgaben und Wasserstand zusammenpassen.",
				[
					[
						"Stelle eine gute Flut mit reichen Abgaben ein.",
						([f, a]) => f === 1 && a === 1,
						"Wähle eine mittlere, gute Flut und hohe Abgaben.",
					],
					[
						"Stelle ein Dürrejahr ein, in dem die Abgaben gesenkt werden müssen.",
						([f, a]) => f === 0 && a === 0,
						"Bei zu niedriger Flut bleiben die Felder trocken – die Abgaben müssen niedrig sein.",
					],
				],
				"Stark! Der Wasserstand am Nilometer bestimmte Ernte und Steuerhöhe.",
				{ picture: nilometer },
			),
			place(
				"steps",
				"Wie der Schaduf arbeitet",
				"Bringe die vier Schritte beim Wasserschöpfen mit dem Schaduf in die richtige Folge.",
				[
					["s1", "1.", "water"],
					["s2", "2.", "earth"],
					["s3", "3.", "sun"],
					["s4", "4.", "land"],
				],
				[
					["Den leeren Eimer nach unten ins Nilwasser drücken.", "s1", "Erst taucht der Eimer ins Wasser."],
					["Der Eimer füllt sich im Fluss mit Wasser.", "s2", "Gefüllt wiegt der Eimer schwer."],
					["Das Lehmgewicht am anderen Ende hilft beim Hochheben.", "s3", "Das Gegengewicht spart dem Bauern viel Kraft."],
					["Das Wasser fließt oben in den Kanal zum Feld.", "s4", "Zuletzt gelangt das Wasser aufs höher liegende Feld."],
				],
				"Perfekt! So versorgten Ägypter auch Felder weit über dem Flussufer.",
				shadufWork,
				"4 gewicht kanal",
			),
		],
		tip: "Überlege, was das Hochwasser jedes Jahr auf den ägyptischen Äckern zurückließ.",
		slips: [
			"Nicht Gold, sondern fruchtbarer Schlamm machte Ägypten reich.",
			"In Afrika gibt es viele große Flüsse – entscheidend war der nährstoffreiche Schlamm in der Wüste.",
		],
		practice: [
			choice(
				"p1",
				"Warum brauchten die Ägypter neben der natürlichen Nilflut zusätzlich Dämme, Kanäle und Schadufs?",
				"um Nilwasser zu speichern und auch entfernte Felder zu bewässern",
				[
					["Um den Nil komplett auszutrocknen und Straßen im Flussbett zu bauen.", "Ohne Flusswasser wäre das gesamte Land sofort Wüste gewesen."],
					["Weil die Nilflut in Ägypten immer nur im Winter zu Eis gefror.", "Im warmen Niltal gefror der Fluss nicht."],
				],
				"Kanäle, Becken und Schöpfbalken lenkten das Wasser gezielt bis an den Rand des Tals.",
				"Denk an Felder, die etwas weiter weg oder höher über dem Ufer lagen.",
			),
			order(
				"p2",
				"Ordne den Ablauf eines ägyptischen Landwirtschaftsjahrs richtig.",
				[
					"Achet: Der Nil überflutet die Felder",
					"Fruchtbarer dunkler Schlamm bleibt zurück",
					"Peret: Aussaat und Bewässerung über Kanäle",
					"Schemu: Getreideernte und Einlagerung",
				],
				"Auf Achet (Flut) folgt der nährstoffreiche Schlamm, dann Peret (Aussaat) und schließlich Schemu (Ernte).",
				"Starte mit dem Hochwasser im Sommer.",
			),
			choice(
				"p3",
				"Was drohte im Alten Ägypten, wenn die jährliche Nilflut deutlich zu hoch ausfiel?",
				"Dämme brachen, Siedlungen wurden zerstört und die Aussaat verzögerte sich.",
				[
					["Das Getreide wuchs doppelt so schnell direkt unter dem tiefen Wasser.", "Unter tiefem Wasser kann Getreide nicht gesät werden."],
					["Die Bauern konnten ganzjährig ohne Kanäle in der Wüste ernten.", "Eine zerstörerische Flut brachte Schäden statt Segen."],
				],
				"Nur eine ausgewogene Flut sicherte reiche Ernten; sowohl zu wenig als auch zu viel Wasser bedrohte die Menschen.",
				"Überlege, was passiert, wenn ein Fluss weit über Schutzdeiche steigt.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Herodot nannte Ägypten „ein Geschenk des Nils“.\nWelches Urteil trifft am besten zu, wenn man Nilflut und Bewässerungsbau gemeinsam betrachtet?",
				"Der Nil bot die Naturgrundlage, doch erst menschliche Arbeit sicherte die Ernte.",
				[
					["Herodot hatte völlig recht: Die Natur allein erledigte ohne Arbeit jede Ernte.", "Ohne Dämme, Kanäle, Schadufs und Feldvermessung blieb der Ertrag unsicher."],
					["Herodot irrte komplett: Der Nil spielte für Ägyptens Landwirtschaft kaum eine Rolle.", "Ohne Nil wäre das gesamte Tal trockene Wüste geblieben."],
				],
				"Natur und Kultur wirkten zusammen: Der Fluss brachte Wasser und Schlamm, die Menschen machten ihn planvoll nutzbar.",
				"Prüfe, ob ein einseitiges „nur Natur“ oder „gar keine Natur“ überzeugt.",
			),
			tap(
				"b2",
				"Tippe die zwei Gründe an, warum die Bewässerung am Nil eine zentrale *staatliche Organisation* förderte.",
				[
					"Große Dämme und Kanäle überstiegen die Kraft eines einzelnen Dorfs.",
					"Nach der Flut mussten Grenzen vermessen und Wasser gerecht verteilt werden.",
					"Jeder Bauer durfte ohne Absprache den Hauptfluss komplett aufstauen.",
					"Für das Bewässern brauchte man keine Zusammenarbeit zwischen Nachbardörfern.",
				],
				[0, 1],
				"Dammbau, gerechte Wasserverteilung und Feldvermessung verlangten gemeinsame Planung, Beamte und Gesetze.",
				"Suche Aufgaben, die ein einzelner Hof niemals allein bewältigen kann.",
			),
		],
		jobs: [
			"Erkläre, warum die Bewässerung am Nil staatliche Planung nötig machte.",
			"Prüfe Herodots Satz „Geschenk des Nils“: reines Naturgeschenk oder Ergebnis menschlicher Arbeit?",
		],
		starts: [
			"Die Nilflut brachte zwar fruchtbaren Schlamm, aber …",
			"Für Dämme, Kanäle und gerechte Verteilung brauchte man …",
		],
		topic: "Nilflut, drei Jahreszeiten, Schaduf und Bewässerung",
		note: "Achet, Peret, Schemu – Natur plus Arbeit.",
	},

	/* ---------- 2.3 Merkmale einer Hochkultur ---------- */
	{
		id: "gg6-merkmale-hochkultur",
		span: [-3000, -30],
		picture: statehood,
		explore: {
			kind: "choose",
			options: [
				{ text: "Ohne Staat", say: "Niemand plant Dämme, Gesetze oder Vorräte – die Ordnung zerfällt." },
				{ text: "Ohne Schrift", say: "Schreiber können keine Steuern, Verträge oder Kalender festhalten." },
				{ text: "Ohne Berufe", say: "Ohne *Arbeitsteilung* fehlen Töpfer, Baumeister und Handwerker." },
				{ text: "Ohne Großbauten", say: "Kein gemeinsamer Tempel oder Speicher zeigt staatliche Leistungsfähigkeit." },
				{ text: "Ohne Wissen", say: "Ohne *Kalender* und *Geometrie* lassen sich Flut und Felder nicht berechnen." },
			],
		},
		finalLook: "0",
		hook: "Was passiert, wenn du einen Baustein der *Hochkultur* wegnimmst? Probier es aus!",
		found: "Erst das Zusammenspiel aus Überschuss-Landwirtschaft, Arbeitsteilung, Staat, Schrift und Wissen bildet eine *Hochkultur*.",
		pieces: [
			{
				title: "Was macht eine Hochkultur aus?",
				look: "0",
				text: "Ab etwa *3000 v. Chr.* entstand in Ägypten eine der ältesten *Hochkulturen*. Ihre Merkmale greifen ineinander: Überschuss-Landwirtschaft, *Arbeitsteilung*, *staatliche Verwaltung* mit Gesetzen, Religion, *Großbauten* sowie *Schrift* und Wissenschaft.",
				chips: [
					[
						c("land", "Überschüsse", "ernähren neue Berufe"),
						c("people", "Arbeitsteilung", "Spezialisten"),
						c("sun", "Staat & Gesetze", "Verwaltung"),
					],
				],
			},
			{
				title: "Hieroglyphen und Papyrus",
				picture: writing,
				look: "0",
				text: "Für Abgaben, Gesetze und Gebete entwickelten Ägypter die *Hieroglyphen* (heilige Bild- und Lautzeichen). Sie schrieben auf leichtem *Papyrus* aus Nilpflanzen – Vorläufer unseres Wortes *Papier*.",
				chips: [
					[
						c("law", "Hieroglyphen", "Bild- & Lautzeichen"),
						c("land", "Papyrus", "leichter Beschreibstoff"),
					],
				],
			},
			{
				title: "Wissenschaft, die bis heute nachwirkt",
				picture: fields,
				look: "2",
				text: "Weil der Nil jedes Jahr Grenzen wegspülte, entwickelten ägyptische Gelehrte die *Geometrie* (Landvermessung) und den *365-Tage-Sonnenkalender* zur Vorhersage der Flut – dazu Heilkunde und Baukunst.",
				chips: [
					[
						c("law", "365-Tage-Kalender", "Flut vorhersagen"),
						c("earth", "Geometrie", "Felder neu abstecken"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Vier Merkmale der Hochkultur belegen",
				"Ordne jedes Beispiel aus Ägypten dem passenden Hochkultur-Merkmal zu.",
				[
					["staat", "Staat & Verwaltung", "sun"],
					["schrift", "Schrift & Wissen", "law"],
					["arbeit", "Arbeitsteilung", "people"],
					["bau", "Großbauten & Religion", "earth"],
				],
				[
					["Beamte erheben Getreideabgaben nach festen Regeln.", "staat", "Steuern und Gesetze zeigen staatliche Verwaltung."],
					["Schreiber notieren Vorräte auf Papyrusrollen.", "schrift", "Verwaltungsschrift ist ein Kernmerkmal."],
					["Gelehrte berechnen einen 365-Tage-Kalender.", "schrift", "Astronomie und Zeitrechnung gehören zu Wissenschaft."],
					["Töpfer, Weber, Ärzte und Steinmetze arbeiten spezialisiert.", "arbeit", "Nicht mehr alle bauen selbst Getreide an."],
					["Tempelanlagen und Pyramiden entstehen für die Götter und Könige.", "bau", "Monumentalbauten verbinden Religion und Organisation."],
				],
				"Stark! Du erkennst alle Säulen einer Hochkultur am Beispiel Ägyptens.",
			),
			place(
				"boxes",
				"Jungsteinzeit-Dorf oder Hochkultur?",
				"Was gab es schon im frühen Dorf, was erst in der Hochkultur ab 3000 v. Chr.?",
				[
					["beide", "in beiden", "land"],
					["hoch", "erst in der Hochkultur", "sun"],
				],
				[
					["Getreideanbau und feste Wohnhäuser", "beide", "Das gab es schon im Dorf der Jungsteinzeit."],
					["Tongefäße für Vorräte", "beide", "Keramik erfanden bereits die frühen Bauern."],
					["Schrift (Hieroglyphen) für Gesetze und Listen", "hoch", "Schrift markiert den Übergang zur Hochkultur."],
					["zentraler Beamtenapparat mit festen Steuern", "hoch", "Einen großen Verwaltungsstaat gab es im Dorf noch nicht."],
					["365-Tage-Kalender und Großbauten wie Pyramiden", "hoch", "Wissenschaftliche Kalender und Monumentalbauten gehören zur Hochkultur."],
				],
				"Genau! Eine Hochkultur baut auf dem Dorf auf, geht aber weit darüber hinaus.",
			),
			talk(
				"Gespräch mit einem ägyptischen Schreiber",
				"Ein Schreiber erklärt dir seinen Beruf. Wähle die fachlich starken Antworten!",
				"scribe",
				"frida",
				[
					[
						"Ich habe jahrelang Hunderte Hieroglyphen gelernt. Warum bin ich für den Pharao so wichtig?",
						[
							["Du hältst Ernten, Abgaben und Befehle auf Papyrus fest, damit der Staat funktioniert.", "Genau! Ohne Schrift ließe sich kein großes Reich verwalten.", true],
							["Weil du allein alle Steine für die Pyramiden schleppst.", "Schreiber verwalten und rechnen, statt Steine zu ziehen."],
						],
					],
					[
						"Und warum vermessen meine Kollegen nach jeder Flut die Felder mit Knotenseilen?",
						[
							["Weil der Schlamm die Feldgrenzen verwischt und so gerecht verteilt werden kann.", "Richtig – daraus entstand unsere Geometrie!", true],
							["Weil wir prüfen wollen, ob die Erde eine Kugel ist.", "Es ging ganz praktisch um die verlorenen Feldgrenzen."],
						],
					],
				],
				"Sehr gut! Schrift und Rechnen halten Ägypten zusammen.",
				"Klasse! Du siehst, wie eng Alltag, Schrift und Wissenschaft verbunden waren.",
			),
		],
		tip: "Überlege, welche zwei praktischen Probleme die jährliche Nilflut immer wieder schuf.",
		slips: [
			"Mit Griechenland gab es damals keinen Kalender-Wettbewerb – der Kalender diente der Flutvorhersage.",
			"Im Alten Ägypten gab es keine freien Wahlen für Bauern.",
		],
		practice: [
			choice(
				"p1",
				"Welche wirtschaftliche Grundlage machte erst *Arbeitsteilung* in Ägypten möglich?",
				"Ernteüberschüsse ernährten Handwerker, Priester und Beamte.",
				[
					["Jeder Handwerker baute sein eigenes Getreide neben dem Tempel selbst an.", "Dann gäbe es keine echte Spezialisierung."],
					["Die Ägypter kauften ihre gesamte Nahrung per Schiff aus Nordeuropa ein.", "Ägypten war selbst eine der reichsten Kornkammern der Antike."],
				],
				"Nur wenn Bauern mehr erzeugen, als sie selbst essen, können Schreiber, Ärzte und Handwerker versorgt werden.",
				"Frag dich: Wovon leben Menschen, die nicht selbst auf dem Feld stehen?",
			),
			choice(
				"p2",
				"Woraus stellten die Ägypter ihren wichtigsten leichten Beschreibstoff her?",
				"aus den Stängeln der am Nil wachsenden Papyruspflanze",
				[
					["aus gepresstem Wüstensand und Kalkstein", "Stein diente für Inschriften an Wänden, nicht als leichtes Blatt."],
					["aus gegerbtem Pergament aus Schafshaut", "Pergament verbreitete sich erst viel später; Ägypten nutzte Nil-Papyrus."],
				],
				"Gepresste Streifen der Papyruspflanze ergaben haltbare Schriftrollen – daher stammt unser Wort „Papier“.",
				"Denk an eine Schilfpflanze am Nil, deren Name fast wie „Papier“ klingt.",
			),
			tap(
				"p3",
				"Welche zwei Errungenschaften des Alten Ägypten wirken bis in unseren Alltag nach?",
				[
					"Einteilung des Jahres in 365 Tage",
					"Grundlagen der Geometrie und Schriftkultur (Papyrus → Papier)",
					"allgemeines Wahlrecht für alle Erwachsenen",
					"Erfindung der Dampfmaschine",
				],
				[0, 1],
				"Sonnenkalender, Geometrie und frühe Schriftkultur reichen bis in die Gegenwart; Demokratie und Dampfmaschine nicht.",
				"Suche die beiden tatsächlichen kulturell-wissenschaftlichen Leistungen Ägyptens.",
			),
		],
		bonus: [
			choice(
				"b1",
				"In einer Ausgrabung findet man Lehmhütten, Getreidekörner und Tonkrüge, aber keine Schrift, keine Steuerlisten und keine öffentlichen Großbauten.\nWie ordnet die Geschichtswissenschaft diesen Ort ein?",
				"als jungsteinzeitliches Bauerndorf, noch nicht als Hochkultur",
				[
					["bereits als voll entwickelte Hochkultur mit zentralem Staat", "Für eine Hochkultur fehlen Schrift, Verwaltung und Großbauten."],
					["als Lager nomadischer Jäger der Altsteinzeit", "Feste Häuser, Getreide und Tonkrüge zeigen sesshafte Bauern."],
				],
				"Ackerbau und Keramik reichen für ein jungsteinzeitliches Dorf; zur Hochkultur gehören zusätzlich Schrift, Staat und Spezialisierung.",
				"Vergleiche die Fundliste mit den Merkmalen einer Hochkultur.",
			),
			order(
				"b2",
				"Zeige die Ursache-Wirkungs-Kette bis zur Hochkultur in der richtigen Folge.",
				[
					"Bewässerung am Nil sichert hohe Ernteüberschüsse",
					"Überschüsse ernähren Handwerker, Priester und Beamte",
					"Beamte brauchen Schrift und Kalender zur Verwaltung",
					"Der organisierte Staat plant Tempel und Großbauten",
				],
				"Erst die landwirtschaftlichen Überschüsse ermöglichen Arbeitsteilung, Schriftverwaltung und schließlich große Staatsbauten.",
				"Beginne mit dem, was alle Menschen zuerst zum Leben brauchen: Nahrung.",
			),
		],
		jobs: [
			"Nenne vier Merkmale einer Hochkultur und belege jedes am Alten Ägypten.",
			"Erkläre zwei Leistungen Ägyptens, die bis in unsere Gegenwart wirken.",
		],
		starts: [
			"Eine Hochkultur erkennt man an vier Merkmalen: …",
			"In Ägypten zeigt sich das zum Beispiel an …",
			"Bis heute nutzen wir …",
		],
		topic: "Merkmale der Hochkultur, Hieroglyphen und Wissenschaft",
		note: "Ab 3000 v. Chr.: Überschüsse, Schrift, Staat, Kalender.",
	},

	/* ---------- 2.4 Pyramiden & Jenseitsglaube ---------- */
	{
		id: "gg6-pyramiden-religion",
		span: [-2700, -2400],
		picture: building,
		explore: {
			kind: "beats",
			calls: [
				"Untere Schichten ziehen",
				"Rampe höher bauen",
				"Pyramide vollenden",
			],
			captions: [
				"Zuerst vermisst der Baumeister den Grundriss exakt nach den vier Himmelsrichtungen.",
				"Auf Holzschlitten ziehen Facharbeiter und Bauern tonnenschwere Steinblöcke über Rampen.",
				"In der nahen Arbeitersiedlung backen Bäcker Brot – die Arbeiter werden versorgt.",
				"Die Cheops-Pyramide ragt *146 Meter* hoch: gewaltige Baukunst und straffe Staatsorganisation!",
			],
		},
		finalLook: "3",
		hook: "Bau die Cheops-Pyramide Schicht für Schicht! Achte auch links unten auf die Bäckerei.",
		found: "Pyramiden waren gewaltige *Königsgräber* – gebaut von organisierten Fachkräften und Bauern in der Flutzeit.",
		pieces: [
			{
				title: "Kriterienkatalog: Ein Bauwerk untersuchen",
				look: "3",
				text: "Untersuche Bau- und Kunstwerke in vier Schritten: Bestimme Art, Ort, Zeit und Material, beschreibe Aufbau und Größe, kläre Auftraggeber und Zweck – und ziehe Rückschlüsse auf Gesellschaft und Religion.",
				chips: [
					[
						c("earth", "1. Gattung & Zeit", "Grabmal · ca. 2580 v. Chr."),
						c("law", "2. Aufbau", "Kalkstein · 146 m hoch"),
					],
					[
						c("sun", "3. Auftraggeber", "Pharao Cheops"),
						c("people", "4. Rückschluss", "Religion & Staatsmacht"),
					],
				],
			},
			{
				title: "Jenseitsglaube, Mumie und Totengericht",
				picture: maat,
				look: "0",
				text: "Ägypter glaubten an ein *Weiterleben nach dem Tod*. Deshalb wurde der Körper *mumifiziert* und mit Grabbeigaben geschützt. Beim *Totengericht* wurde das Herz gegen die Feder der *Maat* (Wahrheit und Ordnung) gewogen.",
				chips: [
					[
						c("sun", "Mumifizierung", "Körper bewahren"),
						c("law", "Totengericht", "Herz gegen Feder der Maat"),
					],
				],
			},
			{
				title: "Kammern im Inneren und Arbeiter in Gizeh",
				picture: tomb,
				look: "sarg krug stuhl",
				text: "Im Inneren schützten enge Gänge die Grabkammer mit Sarg, Speisen und Möbeln. Ausgrabungen der *Arbeitersiedlungen* bei Gizeh zeigen: Nicht zahllose Sklaven, sondern gut versorgte Fachhandwerker und Bauern in der Flutzeit bauten mit.",
				chips: [
					[
						c("earth", "Grabkammer", "Sarg & Beigaben"),
						c("people", "Arbeitersiedlung", "Brot, Fleisch, Ärzte"),
					],
				],
			},
		],
		rounds: [
			spot(
				"In der Grabkammer nachsehen",
				"Tippe die drei Hinweise auf den ägyptischen Jenseitsglauben im Pyramiden-Schnitt an!",
				"0",
				[
					["sarg", 330, 290, "Sarg mit Mumie in der Kammer", 75],
					["krug", 510, 315, "Vorratskrüge rechts neben dem Sarg", 50],
					["stuhl", 592, 305, "Stuhl rechts in der Grabkammer", 50],
				],
				[
					["Wo ruht der einbalsamierte Körper des Königs?", "sarg", "Schau in die Mitte der Grabkammer."],
					["Woran erkennt man die Versorgung mit Nahrung für das Jenseits?", "krug", "Rechts neben dem Sarg stehen Tonkrüge."],
					["Welcher Gegenstand sollte den Alltag im Jenseits erleichtern?", "stuhl", "Ganz rechts in der Kammer steht ein Möbelstück."],
				],
				"Alle drei Hinweise gefunden! Der Jenseitsglaube prägte jede Einzelheit des Grabs.",
				tomb,
			),
			place(
				"boxes",
				"Rückschlüsse aus dem Bauwerk ziehen",
				"Was verrät jeder Befund an der Cheops-Pyramide über das Alte Ägypten?",
				[
					["macht", "Herrschaft & Organisation", "sun"],
					["glaube", "Religion & Jenseits", "law"],
					["wissen", "Wissenschaft & Technik", "earth"],
				],
				[
					["Zehntausende Arbeiter erhielten täglich Brot und Unterkunft.", "macht", "Das zeigt eine straffe staatliche Versorgung."],
					["Nur der Pharao bekam ein so riesiges Grabmal.", "macht", "Die Größe spiegelt die herausragende Machtstellung."],
					["Der tote König wurde mumifiziert und erhielt Grabbeigaben.", "glaube", "Das belegt den Glauben an ein Weiterleben im Jenseits."],
					["Die vier Seiten sind exakt nach Nord, Ost, Süd und West ausgerichtet.", "wissen", "Das zeigt genaue Astronomie und Vermessungskunst."],
					["Über 2 Millionen Kalksteinblöcke wurden passgenau gefügt.", "wissen", "Hohe Ingenieurs- und Baukunst."],
				],
				"Stark! Ein Bauwerk ist eine reiche gegenständliche Quelle über seine Zeit.",
			),
			mark(
				"text",
				"Mythen und Befunde über die Erbauer trennen",
				"Tippe die zwei Aussagen an, die durch Ausgrabungen bei Gizeh *belegt* sind.",
				[
					["In den Arbeitersiedlungen fanden Archäologen Bäckereien und Tierknochen zur Versorgung.", "Richtig: Das belegt organisierte Verpflegung.", true],
					["Die Pyramiden entstanden mithilfe eiserner Dampfkräne.", "Dampfkräne gab es erst Jahrtausende später."],
					["In der Flutzeit (Achet) konnten viele Bauern am Bau mithelfen.", "Genau: Dann lagen die Felder ohnehin unter Wasser.", true],
					["Der Bau beweist, dass Außerirdische die Steine stapelten.", "Werkzeugspuren, Rampen und Siedlungen erklären den Bau menschlich."],
				],
				"Genau! Bodenfunde korrigieren alte Legenden.",
			),
		],
		tip: "Archäologen fanden bei Gizeh Bäckereien, Wohnhäuser und Knochen mit verheilten Brüchen.",
		slips: [
			"Dampfkräne sind eine moderne Erfindung – die Ägypter arbeiteten mit Rampen, Schlitten und Hebeln.",
			"Für über zwei Millionen Steinblöcke brauchte es tausende organisierte Arbeitskräfte.",
		],
		practice: [
			choice(
				"p1",
				"Was sollte beim ägyptischen *Totengericht* geprüft werden?",
				"ob das Herz des Verstorbenen so leicht war wie die Feder der Göttin Maat",
				[
					["wie viele Goldmünzen der Verstorbene im Leben gesammelt hatte", "Nicht Reichtum, sondern gerechtes Handeln nach der Maat zählte."],
					["ob der Verstorbene die höchste Pyramide von ganz Ägypten besaß", "Das Totengericht prüfte die Lebensführung, nicht die Grabgröße."],
				],
				"Beim Totengericht wog man das Herz gegen die Feder der Maat (Wahrheit und Gerechtigkeit).",
				"Schau noch einmal auf die Waage mit Herz und Feder.",
			),
			choice(
				"p2",
				"Warum arbeiteten viele ägyptische Bauern gerade während der Jahreszeit *Achet* an Großbauten mit?",
				"Ihre Felder standen monatelang unter Wasser, sodass Feldarbeit ruhte.",
				[
					["Weil die Steine im Hochsommer auf dem trockenen Sand leichter rutschten.", "Die Überschwemmung machte die Äcker unbestellbar und erleichterte den Schiffstransport."],
					["Weil in der Erntezeit niemand mehr auf den Feldern gebraucht wurde.", "In der Erntezeit Schemu brauchte man jede Hand auf dem Acker."],
				],
				"Während der Flut ruhte die Landwirtschaft – außerdem konnten Schiffe Steine nahe an die Baustelle bringen.",
				"Überlege, in welcher Jahreszeit Bauern keine Arbeit auf dem Acker hatten.",
			),
			order(
				"p3",
				"Ordne die vier Schritte des Kriterienkatalogs zum Untersuchen eines Bauwerks.",
				[
					"Gattung, Ort, Zeit und Material bestimmen",
					"Aufbau, Größe und Form genau beschreiben",
					"Auftraggeber und religiösen Zweck klären",
					"Rückschlüsse auf Gesellschaft und Werte ziehen",
				],
				"Von der genauen Beobachtung (Was sehe ich?) über Zweck und Auftraggeber bis zum historischen Rückschluss.",
				"Beginne mit dem Offensichtlichen und schließe mit der Deutung.",
			),
		],
		bonus: [
			choice(
				"b1",
				"In den Gräbern der Pyramidenarbeiter von Gizeh fanden Forschende sorgfältig geschiente Knochenbrüche.\nWas beweist dieser archäologische Überrest?",
				"Die Bauleute leisteten schwere Arbeit, erhielten aber gute medizinische Pflege.",
				[
					["Auf den Baustellen der Pyramiden geschah niemals ein einziger Arbeitsunfall.", "Verheilte Brüche zeigen gerade, dass Unfälle vorkamen."],
					["Die Arbeiter waren rechtlose Gefangene, um deren Gesundheit sich niemand kümmerte.", "Medizinische Versorgung spricht gegen bloße Vernachlässigung von Sklaven."],
				],
				"Verheilte Knochenbrüche zeigen harte Baustellenarbeit, aber zugleich ärztliche Versorgung der Arbeitskräfte.",
				"Lies genau, was ein *verheilter* Knochenbruch belegt.",
			),
			tap(
				"b2",
				"Welche zwei Rückschlüsse auf Staat und Religion erlaubt die Cheops-Pyramide?",
				[
					"Der Staat konnte tausende Menschen über Jahrzehnte planen und ernähren.",
					"Der Glaube an das Weiterleben des Gottkönigs hatte oberste Bedeutung.",
					"Alle Bürger stimmten in freien Wahlen über die Höhe des Grabmals ab.",
					"Die Ägypter lehnten aufwändige Grabbeigaben aus Sparsamkeit ab.",
				],
				[0, 1],
				"Größe, Präzision und Grabausstattung belegen sowohl straffe Staatsorganisation als auch den tiefen Jenseitsglauben.",
				"Trenne echte Befunde aus dem Alten Ägypten von demokratischen Ideen.",
			),
		],
		jobs: [
			"Untersuche die Cheops-Pyramide nach dem Kriterienkatalog (Aufbau, Zweck, zwei Rückschlüsse).",
			"Vergleiche die Pyramiden mit einem modernen Großbau: Was verraten beide über ihre Gesellschaft?",
		],
		starts: [
			"Die Cheops-Pyramide aus … entstand um … als …",
			"Ihr Aufbau zeigt … und diente dem Zweck, …",
			"Daraus lässt sich über die ägyptische Gesellschaft schließen, dass …",
		],
		topic: "Pyramidenbau, Kriterienkatalog und Jenseitsglaube",
		note: "Königsgrab, Totengericht und straffe Staatsorganisation.",
	},

	/* ---------- 2.5 Der Pharao & Monarchie ---------- */
	{
		id: "gg6-pharao-monarchie",
		span: [-3000, -30],
		picture: society,
		explore: {
			kind: "tune",
			controls: [
				{
					id: "p",
					label: "Stufe der Gesellschaftspyramide",
					stops: ["Pharao", "Beamte & Priester", "Schreiber", "Handwerker", "Bauern"],
				},
			],
			start: [4],
			read: ([p]) =>
				[
					"*Pharao*: eine Person an der Spitze mit höchster Macht in Staat, Heer, Gericht und Religion.",
					"*Wesir, Beamte und Priester*: führen Befehle des Königs aus und leiten Tempel.",
					"*Schreiber*: hoch angesehen, weil nur wenige lesen und rechnen konnten.",
					"*Handwerker und Händler*: fertigen Waren und handeln auf Märkten.",
					"*Bauern*: die riesige Mehrheit der Bevölkerung – sie tragen die Versorgung, haben aber kaum Macht.",
				][p],
			goal: ([p]) => p === 0,
		},
		finalLook: "alle",
		hook: "Klettere die Pyramide hoch: Wie wächst die Macht?",
		found: "Je höher die Stufe, desto weniger Menschen – aber desto größer die Macht. An der Spitze steht allein der *Pharao*.",
		pieces: [
			{
				title: "Gottkönig und Garant der Maat",
				picture: regalia,
				look: "sonne stab geissel",
				text: "Der *Pharao* galt den Ägyptern als *Gottkönig* (Sohn des Sonnengottes Re) und Hüter der Weltordnung (*Maat*). Er vereinte vier Rollen in einer Person: *Regierungschef*, *oberster Feldherr*, *oberster Richter* und *oberster Priester*.",
				chips: [
					[
						c("sun", "Gottkönig", "Sohn des Re · Maat"),
						c("fire", "alle 4 Ämter", "keine Gewaltenteilung"),
					],
				],
			},
			{
				title: "Merkmale der Monarchie",
				picture: diagram,
				look: "0",
				text: "*Monarchie* heißt wörtlich „Alleinherrschaft“: Ein Einzelner herrscht meist *auf Lebenszeit*, gibt die Macht per *Erbfolge* weiter und wird nicht durch freie Wahlen oder Gewaltenteilung kontrolliert.",
				chips: [
					[
						c("law", "Alleinherrschaft", "ein Herrscher"),
						c("earth", "auf Lebenszeit", "meist vererbt"),
						c("fire", "ohne Wahlen", "keine Gewaltenteilung"),
					],
				],
			},
			{
				title: "Die Gesellschaftspyramide beurteilen",
				look: "p4 unfrei",
				text: "Die Masse der *Bauern* leistete Abgaben und Frondienste; ganz unten standen *Unfreie und Sklaven*. Nach unseren heutigen Werten (*Menschenwürde*, *Gleichberechtigung*, *Mitbestimmung*) war diese Ordnung zutiefst ungleich.",
				chips: [
					[
						c("people", "Strenge Hierarchie", "oben wenig, unten viele"),
						c("law", "Heutige Werte", "Würde & Mitbestimmung"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Herrschaftszeichen des Pharaos deuten",
				"Tippe nacheinander auf die vier Herrschaftssymbole am Thron des Pharaos!",
				"0",
				[
					["sonne", 400, 46, "Sonnenscheibe über dem Pharao", 48],
					["tuch", 400, 165, "gestreiftes Kopftuch mit Kobra", 46],
					["stab", 312, 246, "Krummstab links in der Hand", 50],
					["geissel", 486, 246, "Geißel rechts in der Hand", 50],
				],
				[
					["Welches Zeichen über dem Thron verweist auf den Sonnengott Re?", "sonne", "Schau ganz nach oben über den Kopf."],
					["Welches Symbol zeigt den Pharao als Hirten seines Volkes?", "stab", "Links hält er den gekrümmten Hirtenstab."],
					["Welches Symbol steht für Strenge und Durchsetzungskraft?", "geissel", "Rechts hält er die Geißel."],
					["Welches Zeichen auf dem Kopf trägt die schützende Uräusschlange?", "tuch", "Tippe auf das gestreifte Nemes-Kopftuch."],
				],
				"Stark! Jedes Zeichen sollte die göttliche Macht des Königs sichtbar machen.",
				regalia,
			),
			place(
				"boxes",
				"Allgemeine Monarchie, Gottkönigtum oder heutiges Urteil?",
				"Trenne allgemeine Merkmale der Monarchie von ägyptischen Besonderheiten und heutigen Werturteilen.",
				[
					["mon", "Merkmal der Monarchie", "law"],
					["pharao", "Besonderheit des Pharaos", "sun"],
					["urteil", "Urteil von heute", "fire"],
				],
				[
					["Ein Einzelner regiert auf Lebenszeit.", "mon", "Das gilt allgemein für klassische Monarchien."],
					["Die Herrschaft wird meist innerhalb der Familie vererbt.", "mon", "Erbfolge ist typisch für Monarchien."],
					["Er gilt als Sohn des Sonnengottes Re und Hüter der Maat.", "pharao", "Das Gottkönigtum war eine ägyptische Besonderheit."],
					["Er trägt Nemes-Kopftuch, Krummstab und Geißel.", "pharao", "Das sind spezifisch ägyptische Insignien."],
					["Es widerspricht unseren Grundrechten, dass Bauern nicht mitbestimmen dürfen.", "urteil", "Hier bewertest du nach heutigen Maßstäben."],
				],
				"Hervorragend getrennt zwischen Beschreibung, Besonderheit und Werturteil!",
			),
			mark(
				"text",
				"Die Machtordnung prüfen",
				"Tippe die zwei Aussagen an, die zur ägyptischen Gesellschaftspyramide stimmen.",
				[
					["Bauern bildeten die größte Bevölkerungsgruppe, besaßen aber kaum politischen Einfluss.", "Richtig: Die breite Basis trug die gesamte Versorgung.", true],
					["Der Wesir wurde alle vier Jahre von allen Bauern und Handwerkern frei gewählt.", "Nein – der Pharao ernannte den Wesir selbst."],
					["Schreiber standen über Handwerkern und Bauern, weil Lesen selten und mächtig war.", "Genau: Schriftwissen sicherte hohes Ansehen.", true],
					["Es gab eine unabhängige Justiz, die den Pharao absetzen konnte.", "Der Pharao war selbst oberster Richter ohne Gewaltenteilung."],
				],
				"Sehr sicher gelesen!",
			),
		],
		tip: "In einer unbeschränkten Monarchie lagen Staat, Militär, Recht und Kult in einer einzigen Hand.",
		slips: [
			"Es gab keine frei gewählten Gerichte – der Pharao war selbst oberster Richter.",
			"Ämter auf ein Jahr per Los gehörten später zur Demokratie in Athen, nicht zum Pharao.",
		],
		practice: [
			choice(
				"p1",
				"Was bedeutet die *fehlende Gewaltenteilung* im Alten Ägypten?",
				"Der Pharao gab Gesetze, regierte und richtete ohne Kontrolle allein.",
				[
					["Das Land war in hundert unabhängige kleine Stadtstaaten ohne König geteilt.", "Das beschreibt die griechische Polis-Welt, nicht Ägypten."],
					["Soldaten durften im Alten Ägypten überhaupt keine Waffen tragen.", "Gewaltenteilung meint Staatsgewalten (Gesetz, Regierung, Gericht), nicht Waffen."],
				],
				"Wo ein einziger Herrscher Gesetzgebung, Regierung und Rechtsprechung vereint, gibt es keine Gewaltenteilung.",
				"Denk an die drei Staatsgewalten: Gesetze machen, ausführen und richten.",
			),
			choice(
				"p2",
				"Warum nahm die Gruppe der *Schreiber* in der ägyptischen Gesellschaftspyramide eine so geachtete Stellung ein?",
				"Nur wenige konnten Hieroglyphen lesen, rechnen und die Verwaltung führen.",
				[
					["Weil Schreiber mehr körperliche Arbeit auf den Feldern leisteten als Bauern.", "Schreiber waren gerade von harter Feldarbeit befreit."],
					["Weil jeder Schreiber automatisch nach fünf Jahren selbst Pharao wurde.", "Pharao wurde man in der Regel durch Erbfolge, nicht als Schreiber."],
				],
				"Lesen, Schreiben und Rechnen waren seltenes Spezialwissen, das der Staat für Steuern und Gesetze brauchte.",
				"Überlege, wie viele Menschen im Alten Ägypten lesen und schreiben konnten.",
			),
			tap(
				"p3",
				"Welche zwei Aussagen beschreiben wesentliche Merkmale einer klassischen *Monarchie*?",
				[
					"Alleinherrschaft eines Einzelnen auf Lebenszeit",
					"Weitergabe des Throns meist durch Erbfolge",
					"regelmäßige Abwahl durch alle Bürgerinnen und Bürger",
					"Verteilung aller Ämter durch das Losverfahren",
				],
				[0, 1],
				"Lebenslange Alleinherrschaft und Erbfolge kennzeichnen klassische Monarchien; Abwahl und Los gehören zu Demokratien.",
				"Prüfe, was „Monarchie“ wörtlich bedeutet.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum ordneten sich Bauern und Beamte dem Pharao meist jahrhundertelang ohne ständige Aufstände unter?",
				"Der Glaube an die Maat, staatliche Kornvorräte und Beamtenkontrolle stützten ihn.",
				[
					["Weil der Pharao das gesamte Land jährlich neu unter allen Bauern gleichmäßig verschenkte.", "Das Land galt als Eigentum des Königs und der Tempel; Bauern zahlten Abgaben."],
					["Weil es in Ägypten gar keine Gesetze oder Abgaben für die Bevölkerung gab.", "Im Gegenteil: Abgaben und Dienstpflichten waren streng geregelt."],
				],
				"Religiöse Überzeugung (Maat), Versorgungssicherheit in Notjahren und ein dichtes Verwaltungsnetz stabilisierten die Herrschaft.",
				"Denke sowohl an Religion und Versorgung als auch an Verwaltung.",
			),
			choice(
				"b2",
				"Ein Schüler urteilt: „Das Gottkönigtum war gut, weil Ägypten schöne Pyramiden baute.“\nWas fehlt an diesem Werturteil aus heutiger Sicht?",
				"Es übersieht fehlende Menschenwürde, Gleichheit und Mitbestimmung.",
				[
					["Es vergisst, dass Ägypten gar keine Pyramiden oder Tempel errichtet hat.", "Die Bauwerke stehen tatsächlich, aber Kunst rechtfertigt keine Unfreiheit."],
					["Es müsste noch betonen, dass Bauern in Ägypten schon das Wahlrecht hatten.", "Bauern besaßen keinerlei politische Mitbestimmung."],
				],
				"Ein begründetes Werturteil prüft nicht nur Bauleistungen, sondern auch Freiheit, Gleichheit und Rechte der Betroffenen.",
				"Frage dich, welche Maßstäbe unseres Grundgesetzes hier fehlen.",
			),
		],
		jobs: [
			"Nenne drei wesentliche Merkmale der Monarchie am Beispiel der Pharaonen.",
			"Beurteile das Gottkönigtum auf Grundlage unserer heutigen Werte (Menschenwürde, Mitbestimmung).",
		],
		starts: [
			"Die ägyptische Monarchie war geprägt von …",
			"Aus heutiger Sicht kritisiere ich am Gottkönigtum besonders, dass …",
		],
		topic: "Pharao, Gottkönigtum, Gesellschaftspyramide und Monarchie",
		note: "Monarchie: Alleinherrschaft ohne Wahlen und Gewaltenteilung.",
	},
];
