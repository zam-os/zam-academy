// LB 4: Lebenswelt (3 lessons: wohnort, gemeinde, mitreden).
import { cycleProposal, homeChoice, townHall } from "../scenes/community";
import type { StudioLesson } from "../types";
import { c, choice, mark, order, place, talk, tap, type } from "./make";

export const LB4: StudioLesson[] = [
	/* ---------- 4.1 Warum wohnen wir gerade hier? ---------- */
	{
		id: "wohnort",
		picture: homeChoice,
		explore: {
			kind: "choose",
			options: [
				{
					text: "Dorf (35 Min. Bus)",
					look: "1",
					say: "*Im erfundenen Beispiel*: Vom Dorf dauert der Schulweg *35\u00a0Min.* mit dem Bus – dafür wohnen die *Großeltern* nah und die Miete ist günstiger.",
				},
				{
					text: "Stadt (10 Min. zu Fuß)",
					look: "2",
					say: "*Im erfundenen Beispiel*: Im Stadtviertel sind es nur *10\u00a0Min.* zu Fuß zur Schule und der *Sportplatz* liegt um die Ecke.",
				},
				{
					text: "Zeitgewinn (25 Min.)",
					look: "3",
					say: "*35 − 10 = 25\u00a0Min.* Ersparnis je Weg (zusammen *50\u00a0Min.* am Tag) – aber ob die Stadt-Wohnung bezahlbar ist, zeigt das Balkenbild allein nicht!",
				},
			],
		},
		finalLook: "3",
		hook: "Vergleiche die *Balken im erfundenen Beispiel*! Warum können zwei Familien dieselbe Wohnung ganz verschieden bewerten?",
		found: "Bei der *Wohnortwahl* wägen Familien *Wege*, *Miete* und *Unterstützung* ab – offene Fragen klären ihre echten Gründe!",
		pieces: [
			{
				title: "Motive im erfundenen Wohnungsvergleich",
				look: "3",
				text: "Im *erfundenen Beispiel* braucht das Kind vom Dorf *35\u00a0Min.* per Bus, aus der Stadt nur *10\u00a0Min.* zu Fuß (Ersparnis: *25\u00a0Min.* je Weg, *50\u00a0Min.* am Tag). Im Dorf locken aber *günstigere Miete* und die *Nähe zu den Großeltern*.",
				chips: [
					[
						c("earth", "Dorf", "35\u00a0Min. · Oma nah · günstiger"),
						c("water", "Stadt", "10\u00a0Min. · Sportplatz nah"),
					],
				],
			},
			{
				title: "Spielräume und persönliche Gewichtung",
				look: "1",
				text: "Zwei Familien urteilen verschieden: Wer täglich Hilfe von Verwandten braucht, schätzt das Dorf höher; wer kurze Wege bevorzugt, die Stadt. Oft schränken *bezahlbarer Wohnraum*, *Arbeitsplatz* oder ein nötiger Umzug die Auswahl stark ein.",
				chips: [
					[
						c("people", "Verschieden", "jede Familie gewichtet anders"),
						c("fire", "Grenzen", "Miete, Arbeit & Angebot"),
					],
				],
			},
			{
				title: "Offen fragen – ohne private Daten",
				look: "0",
				text: "Wenn du freiwillig in deiner Familie nachfragst, nutze *offene Fragen* (z. B. *„Was war euch bei der Wahl wichtig?“*, *„Welche Alternativen gab es?“*). Trenne genannte *Gründe* von deinem eigenen *Urteil* – und notiere keine Namen, Adressen oder Geldbeträge!",
				chips: [
					[
						c("land", "Offene Frage", "gibt keine Antwort vor"),
						c("law", "Datenschutz", "keine Namen, Adressen, Beträge"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Ein Gespräch auswerten",
				"Unterscheide im Übungsgespräch Frage, berichteten Grund und eigenes Urteil.",
				[
					["fra", "Frage", "water"],
					["gru", "Genannter Grund", "earth"],
					["urt", "Mein Urteil", "land"],
				],
				[
					["Welche Wege musstet ihr täglich zurücklegen?", "fra", "Eine offene Frage zum Thema Mobilität."],
					["Welche andere Wohnung kam damals infrage?", "fra", "Die Frage klärt die damaligen Möglichkeiten."],
					["Die befragte Person nennt die Nähe zur Familie.", "gru", "Das ist ein berichtetes Motiv aus dem Gespräch."],
					["Laut Gespräch war die günstigere Wohnung entscheidend.", "gru", "Hier gibst du den Grund der Befragten wieder."],
					["Für mich wiegt der lange Schulweg schwerer.", "urt", "Hier setzt du selbst ein Gewicht."],
					["Ich halte die Wahl wegen der Hilfe im Alltag für gut.", "urt", "Du bewertest die Entscheidung begründet."],
				],
				"Sauber getrennt! So wertest du Gespräche fair aus.",
			),
			talk(
				"Übungsgespräch: Offene Fragen stellen",
				"Im erfundenen Familiengespräch übst du mit Oma, ohne eine Antwort in den Mund zu legen.",
				"granny",
				"samira",
				[
					[
						"Du möchtest wissen, warum wir damals ins Dorf gezogen sind. Wie fragst du mich am besten?",
						[
							["Was war euch damals bei der Wohnortwahl wichtig, und welche Alternativen gab es?", "Eine richtig gute offene Frage – so kann ich meine eigenen Gründe erzählen!", true],
							["Ihr seid doch bestimmt nur wegen des großen Gartens weggezogen, oder?", "So eine Frage legt eine Antwort nahe und übersieht vielleicht andere Gründe."],
						],
					],
					[
						"Wenn du das Gespräch später für die Schule festhältst – was lässt du weg?",
						[
							["Namen, genaue Adressen und genaue Geldbeträge – ich schreibe nur allgemeine Gründe auf.", "Sehr umsichtig! Privates bleibt geschützt.", true],
							["Ich schreibe die volle Hausadresse und die exakte Monatsmiete dazu.", "Persönliche Daten und Beträge gehören nicht in die Auswertung."],
						],
					],
				],
				"So gelingt ein faires und sicheres Gespräch!",
				"Super gefragt!",
			),
			mark(
				"notes",
				"Balkenbild genau prüfen",
				"Schau auf das Balkenbild und tippe die zwei *sicheren Aussagen* an.",
				[
					["Der einfache Schulweg ist in der Stadt 25\u00a0Min. kürzer als vom Dorf.", "Genau abgelesen: 35 − 10 = 25\u00a0Min.", true],
					["Ob die Stadtwohnung bezahlbar ist, verrät das Balkenbild allein nicht.", "Richtig – dafür braucht man zusätzliche Informationen.", true],
					["Im Balkenbild sieht man, dass die Dorfwohnung doppelt so teuer ist.", "Das Bild zeigt nur Minuten des Schulwegs, keine Mietpreise."],
					["Der Schulweg vom Dorf ist kürzer als der aus der Stadt.", "35\u00a0Min. im Dorf sind deutlich länger als 10\u00a0Min. in der Stadt."],
				],
				"Scharf abgelesen!",
				homeChoice,
				"3",
			),
		],
		tip: "Eine offene Frage drängt der befragten Person keine fertige Antwort auf.",
		slips: [
			"„War … nicht der beste Grund?“ lenkt stark in eine Richtung.",
			"„Ihr wolltet doch sicher …“ gibt schon die vermutete Antwort vor.",
		],
		practice: [
			choice(
				"p1",
				"Warum können zwei Familien *dieselbe Wohnung* ganz unterschiedlich bewerten?",
				"Eine gewichtet kurze Wege höher, die andere Familiennähe.",
				[
					["Beide kennen die Fahrzeit nicht genau.", "Beide kennen die Fahrzeit, setzen aber verschiedene Schwerpunkte."],
					["Für die eine Familie gilt das Dorfgesetz, für die andere das Stadtrecht.", "Wohnortwahl ist frei, hängt aber von Bedürfnissen und Möglichkeiten ab."],
				],
				"Was als Vorteil zählt, hängt von der Lebenslage ab – etwa Arbeit, Kinderbetreuung oder Freizeit.",
				"Vergleiche kurze Wege mit täglicher Hilfe durch Großeltern.",
			),
			choice(
				"p2",
				"Was solltest du bei der Auswertung eines freiwilligen *Familiengesprächs* beachten?",
				"allgemeine Gründe ohne private Daten",
				[
					["die genaue Adresse und die monatliche Miete", "Persönliche Daten bleiben privat und gehören nicht in die Auswertung."],
					["nur die eigene Bewertung ohne die Gründe der Eltern", "Trenne die berichteten Gründe sauber von deinem eigenen Urteil."],
				],
				"Allgemeine Motive wie „Arbeitsweg“ oder „Familiennähe“ genügen völlig und schützen die Privatsphäre.",
				"Denk an den Schutz privater Daten.",
			),
			tap(
				"p3",
				"Welche zwei *offenen Fragen* eignen sich gut für ein Gespräch über die Wohnortwahl?",
				[
					"Was war euch bei der Wahl des Wohnorts besonders wichtig?",
					"Welche anderen Wohnungen oder Orte kamen damals infrage?",
					"Findet ihr die Stadt nicht viel besser als das Dorf?",
					"War die Miete doch sicher euer einziger Grund, oder?",
				],
				[0, 1],
				"Offene W-Fragen laden zum Erzählen ein, ohne eine Antwort vorzugeben.",
				"Meide Fragen mit „nicht viel besser“ oder „doch sicher, oder?“.",
			),
		],
		bonus: [
			type(
				"b1",
				"Im erfundenen Beispiel dauert der einfache Schulweg vom Dorf 35\u00a0Min., aus der Stadt 10\u00a0Min.\nWie viele Minuten spart das Kind in der Stadt pro Schultag (Hin- und Rückweg zusammen)?",
				["50", "50 Min", "50 Min.", "50 Minuten"],
				"Je Weg spart es 35 − 10 = 25\u00a0Min.; für Hin- und Rückweg zusammen sind das 2 · 25 = 50\u00a0Min. am Tag.",
				"Berechne erst die Ersparnis für einen Weg und verdopple sie für Hin- und Rückweg.",
				"Minuten pro Tag",
			),
			choice(
				"b2",
				"Ein Kind sagt nach dem Gespräch: „Meine Eltern wählten das Dorf, weil die Miete günstiger war – ich hätte aber lieber die Stadt gewählt.“\nWas gelingt ihm in diesem Satz besonders gut?",
				"Es trennt den berichteten Grund der Eltern sauber vom eigenen Urteil.",
				[
					["Es nennt nur die eigene Meinung.", "Der Satz nennt gerade zuerst das Motiv der Eltern (günstigere Miete) und dann das eigene Urteil."],
					["Es beweist, dass die Eltern überhaupt keinen vernünftigen Grund für das Dorf hatten.", "Die günstigere Miete ist ein sachlicher, nachvollziehbarer Grund."],
				],
				"Genau diese Trennung von Beleg (Motiv der Befragten) und eigener Bewertung zeichnet eine gute Auswertung aus.",
				"Achte auf die zwei Satzteile vor und nach dem Gedankenstrich.",
			),
		],
		jobs: [
			"Vergleiche Dorf und Stadt im erfundenen Fall und entscheide begründet aus Sicht des Kindes.",
			"Werte dein freiwilliges Familiengespräch (oder den Übungsfall) ohne private Angaben aus.",
		],
		starts: [
			"In der Stadt spart das Kind je Weg …, aber im Dorf …",
			"Aus meiner Sicht wiegt … schwerer, weil …",
			"Bei der Wahl spielten zwei allgemeine Gründe eine Rolle: …",
		],
		topic: "Wohnortwahl, Mobilität, offene Fragen und Urteil",
		note: "Gründe offen erfragen und sauber vom eigenen Urteil trennen.",
	},

	/* ---------- 4.2 Wer entscheidet im Rathaus? ---------- */
	{
		id: "gemeinde",
		picture: townHall,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "buerger",
					x: 132,
					y: 256,
					r: 72,
					label: "Bevölkerung, Wahlen und Jugendforum",
					ask: "Wie wirkt die Bevölkerung in einer bayerischen Gemeinde mit?",
					answer: "Wahlberechtigte wählen *Gemeinderat* und *erste Bürgermeisterin* direkt; auch Kinder können im *Jugendforum* Ideen einbringen!",
				},
				{
					id: "rat",
					x: 382,
					y: 196,
					r: 78,
					label: "Gemeinderat im Rathaus",
					ask: "Wofür ist der Gemeinderat zuständig?",
					answer: "Der *Gemeinderat* berät über wichtige örtliche Fragen (z. B. Spielplatz, Haushalt) und fasst die *Beschlüsse*.",
				},
				{
					id: "buergermeister",
					x: 654,
					y: 256,
					r: 72,
					label: "Erste Bürgermeisterin und Verwaltung",
					ask: "Welche Aufgaben hat die erste Bürgermeisterin in Bayern?",
					answer: "Sie leitet als Mitglied die *Ratssitzungen*, stimmt mit ab, erledigt laufende Kleinigkeiten und sorgt mit der *Verwaltung* (*Bauamt*) für den *Vollzug*!",
				},
				{
					id: "entscheid",
					x: 634,
					y: 66,
					r: 58,
					label: "Bürgerbegehren und Bürgerentscheid",
					ask: "Was unterscheidet Bürgerbegehren und Bürgerentscheid?",
					answer: "Mit einem *Bürgerbegehren* beantragen Bürger per Unterschriften eine Abstimmung; beim *Bürgerentscheid* stimmen alle Stimmberechtigten über die Sachfrage ab!",
				},
			],
		},
		finalLook: "buerger rat buergermeister entscheid",
		hook: "Tippe *Bevölkerung*, *Rathaus*, *Bürgermeisterin* und *Bürgerentscheid* an! Wer entscheidet und wer setzt um?",
		found: "In Bayerns *kommunaler Selbstverwaltung* greifen *Vorschlag*, *Ratsbeschluss* und *Vollzug* zusammen – und Bürger können direkt abstimmen!",
		pieces: [
			{
				title: "Kommunale Selbstverwaltung in Bayern",
				look: "rat",
				text: "Gemeinden regeln örtliche Aufgaben im Rahmen der Gesetze selbst. Wahlberechtigte wählen in Bayern den *Gemeinderat* und die *erste Bürgermeisterin* oder den *ersten Bürgermeister* direkt. Der Rat berät über große Vorhaben wie einen Spielplatz und beschließt den *Haushalt*.",
				chips: [
					[
						c("water", "Gemeinderat", "berät & beschließt Haushalt"),
						c("earth", "Direktwahl", "Rat & 1. Bürgermeister/in"),
					],
				],
			},
			{
				title: "Vorsitz und Vollzug durch die Bürgermeisterin",
				look: "buergermeister",
				text: "Die *erste Bürgermeisterin* (oder der erste Bürgermeister) gehört zum Gemeinderat, *leitet die Ratssitzung* und stimmt mit ab. Über laufende Angelegenheiten geringer Bedeutung entscheidet sie selbst; große Beschlüsse setzt sie mit *Verwaltung* und *Bauamt* um (*Vollzug*).",
				chips: [
					[
						c("sun", "Vorsitz", "leitet Sitzung & stimmt mit ab"),
						c("land", "Vollzug", "setzt Beschlüsse mit Verwaltung um"),
					],
				],
			},
			{
				title: "Mitsprechen zwischen den Wahlen",
				look: "entscheid",
				text: "Auch Kinder können Ideen einbringen – etwa im *Jugendforum*, auch wenn sie noch nicht wählen dürfen. Mit einem *Bürgerbegehren* beantragen Gemeindebürger (mit genügend gültigen Unterschriften) eine Abstimmung; beim *Bürgerentscheid* stimmen die Stimmberechtigten direkt über die Sachfrage ab.",
				chips: [
					[
						c("people", "Jugendforum", "Ideen von Kindern einbringen"),
						c("fire", "Begehren → Entscheid", "Antrag → Abstimmung"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Im Rathaus und davor",
				"Ordne jede Aufgabe im Beispiel der passenden Rolle zu.",
				[
					["bev", "Bevölkerung", "land"],
					["rat", "Gemeinderat", "water"],
					["bgm", "Bürgermeisterin", "earth"],
				],
				[
					["Wahlberechtigte wählen die Mitglieder des Rates.", "bev", "Die Bevölkerung bestimmt die Zusammensetzung."],
					["Kinder schlagen im Jugendforum eine neue Schaukel vor.", "bev", "Auch Kinder können Ideen äußern."],
					["Das Gremium beschließt den Haushalt der Gemeinde.", "rat", "Über den Haushaltsplan entscheidet der Rat."],
					["Die gewählten Mitglieder beraten gemeinsam Standorte.", "rat", "Beratung und Beschluss liegen beim Rat."],
					["Sie eröffnet und leitet die Ratssitzung.", "bgm", "Die erste Bürgermeisterin hat den Vorsitz."],
					["Sie sorgt mit dem Bauamt für die Umsetzung des Beschlusses.", "bgm", "Der Vollzug ist ihre Aufgabe."],
				],
				"Rathaus-Rollen perfekt sortiert!",
			),
			place(
				"steps",
				"Vom Spielplatzwunsch zum Bau",
				"Ordne die vier Schritte vom Vorschlag bis zum fertigen Spielplatz.",
				[
					["s1", "1.", "land"],
					["s2", "2.", "sun"],
					["s3", "3.", "water"],
					["s4", "4.", "earth"],
				],
				[
					["Kinder schlagen im Jugendforum einen neuen Spielplatz vor.", "s1", "Am Anfang steht die Idee."],
					["Die Verwaltung prüft geeignete Grundstücke und Kosten.", "s2", "Vor der Entscheidung werden Fakten geprüft."],
					["Der Gemeinderat berät und beschließt, Geld einzuplanen.", "s3", "Ohne Beschluss gibt es kein Geld."],
					["Die Bürgermeisterin organisiert mit dem Bauamt den Bau.", "s4", "Nun wird der Beschluss vollzogen."],
				],
				"Jeder Schritt sitzt an der richtigen Stelle!",
			),
			talk(
				"Unterschriftenliste für das Freibad",
				"Ein Nachbar glaubt im erfundenen Gespräch, eine Unterschriftenliste entscheide schon allein über das Freibad.",
				"neighbor",
				"toni",
				[
					[
						"Wenn wir genug Unterschriften gegen die Schließung des Freibads sammeln, ist der Erhalt doch sofort beschlossen, oder?",
						[
							["Nein – die Liste ist erst das Bürgerbegehren als Antrag; übernimmt der Rat die Forderung nicht selbst, entscheidet der Bürgerentscheid.", "Genau richtig! Beschließt der Rat nicht selbst im Sinne des Begehrens, stimmen alle Stimmberechtigten ab.", true],
							["Ja, sobald zehn Personen unterschreiben, muss die Bürgermeisterin sofort gehorchen.", "Es gelten Regeln zur Zahl gültiger Unterschriften, und es folgt zunächst die Prüfung."],
						],
					],
					[
						"Und wer leitet in Bayern normalerweise die Sitzung des Gemeinderats?",
						[
							["Die erste Bürgermeisterin oder der erste Bürgermeister leitet sie und stimmt mit ab.", "Stimmt genau – das regelt die Bayerische Gemeindeordnung!", true],
							["Immer das jüngste Kind aus dem Jugendforum.", "Das Jugendforum sammelt Ideen, den Ratsvorsitz hat die erste Bürgermeisterin."],
						],
					],
				],
				"Danke für die klare Erklärung der Schritte!",
				"Super erklärt!",
			),
		],
		tip: "Unterscheide den Antrag mit Unterschriften von der eigentlichen Abstimmung.",
		slips: [
			"Ein neuer Rat wird bei der Kommunalwahl gewählt, nicht beim Bürgerentscheid.",
			"Das Sammeln der Unterschriften gehört zum Bürgerbegehren (Antrag).",
		],
		practice: [
			choice(
				"p1",
				"Wer leitet in Bayern normalerweise die Sitzungen des *Gemeinderats*?",
				"die erste Bürgermeisterin / der erste Bürgermeister",
				[
					["ein Ausschuss des Jugendforums", "Das Jugendforum bringt Ideen ein, leitet aber nicht den Gemeinderat."],
					["die Leitung des Bauamts gemeinsam mit dem Landratsamt", "Das Bauamt gehört zur Verwaltung, die Ratsbeschlüsse umsetzt."],
				],
				"In Bayern gehört die erste Bürgermeisterin oder der erste Bürgermeister zum Gemeinderat, leitet die Sitzungen und vollzieht Beschlüsse.",
				"Denk an die Doppelrolle aus Vorsitz und Vollzug in Bayern.",
			),
			choice(
				"p2",
				"Welche Aufgabe übernimmt der *Gemeinderat* beim Bau eines neuen Spielplatzes?",
				"Er berät über den Standort und beschließt, Geld im Haushalt einzuplanen.",
				[
					["Er führt die Bauarbeiten mit dem Bauhof aus.", "Die Ausführung organisiert die Verwaltung mit dem Bauamt."],
					["Er sammelt die ersten Ideen statt des Jugendforums.", "Vorschläge kommen oft aus der Bevölkerung oder dem Jugendforum; der Rat berät und beschließt."],
				],
				"Der Gemeinderat ist das gewählte Beschlussorgan der Gemeinde (z. B. Haushalt und größere Vorhaben).",
				"Trenne Vorschlag, Beschluss und Umsetzung.",
			),
			tap(
				"p3",
				"Welche zwei Aussagen über *Mitsprache in der Gemeinde* stimmen?",
				[
					"Auch Kinder können Ideen einbringen, etwa über ein Jugendforum.",
					"Ein zulässiges Bürgerbegehren kann zu einem Bürgerentscheid führen.",
					"Wer im Jugendforum mitredet, besitzt automatisch das Wahlrecht zum Gemeinderat.",
					"Die erste Bürgermeisterin darf ohne Rat den gesamten Haushalt allein beschließen.",
				],
				[0, 1],
				"Mitreden ist schon jung möglich; Wahlen, Haushaltsbeschluss und Bürgerentscheid folgen klaren Regeln.",
				"Prüfe genau, wer mitreden und wer abstimmen darf.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum darf die erste Bürgermeisterin über *kleine laufende Angelegenheiten* selbst entscheiden, über einen *großen Spielplatzneubau* aber der Gemeinderat?",
				"So bleibt die Verwaltung im Alltag handlungsfähig, während Großes demokratisch beraten wird.",
				[
					["Weil der Gemeinderat sich nur mit Bundesgesetzen beschäftigt.", "Der Gemeinderat entscheidet gerade über wichtige örtliche Aufgaben der Gemeinde."],
					["Weil die Bürgermeisterin über größere Spielplätze nicht mitberaten darf.", "Sie gehört zum Rat, leitet die Sitzung und stimmt mit ab."],
				],
				"Aufgabenteilung verbindet schnelle Alltagsarbeit mit demokratischer Kontrolle bei wichtigen Entscheidungen.",
				"Überlege, was passieren würde, wenn der Rat über jeden kleinen Brief abstimmen müsste.",
			),
			order(
				"b2",
				"Ordne die vier Schritte eines erfolgreichen *Bürgerentscheids* in Bayern in die richtige Reihenfolge!",
				[
					"Gemeindebürger sammeln genug gültige Unterschriften für ein Bürgerbegehren.",
					"Die Gemeinde prüft, ob das Bürgerbegehren zulässig ist.",
					"Die Stimmberechtigten stimmen beim Bürgerentscheid über die Sachfrage ab.",
					"Die Bürgermeisterin setzt den gültigen Entscheid mit der Verwaltung um.",
				],
				"Erst ein zulässiges Bürgerbegehren führt zum Bürgerentscheid, den die Verwaltung danach vollzieht.",
				"Unterscheide Antrag (Begehren), Prüfung, Abstimmung (Entscheid) und Vollzug.",
			),
		],
		jobs: [
			"Beschreibe den Weg vom Wunsch nach einem Spielplatz bis zur Umsetzung im Rathaus.",
			"Erkläre einem Nachbarn den Unterschied zwischen Unterschriftenliste (Begehren) und Bürgerentscheid.",
		],
		starts: [
			"Zuerst können Kinder im Jugendforum …",
			"Danach prüft die Verwaltung …, und der Gemeinderat …",
			"Eine Unterschriftenliste ist erst ein Bürgerbegehren; entschieden wird …",
		],
		topic: "Gemeinderat, Bürgermeisterin, Verwaltung und Bürgerentscheid",
		note: "Vorschlag, Beschluss und Vollzug greifen im Rathaus ineinander.",
	},

	/* ---------- 4.3 Wie kommt unser Vorschlag in den Rat? ---------- */
	{
		id: "mitreden",
		picture: cycleProposal,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "eingang",
					x: 168,
					y: 266,
					r: 72,
					label: "Versperrter Eingang der Bücherei",
					ask: "Welches Problem beobachtet die Klasse im erfundenen Fall?",
					answer: "An drei Tagen versperren Fahrräder den *Eingang* – der Weg muss frei bleiben, besonders auch für Menschen mit *Rollstuhl*!",
				},
				{
					id: "wiese",
					x: 660,
					y: 266,
					r: 72,
					label: "Grünfläche neben der Bücherei",
					ask: "Welchen berechtigten Einwand bringt ein Nachbar vor?",
					answer: "Ein Nachbar möchte die *Grünfläche* erhalten – ein großer Stellplatz auf der Wiese würde Pflanzen verdrängen.",
				},
				{
					id: "pflaster",
					x: 424,
					y: 286,
					r: 72,
					label: "Befestigtes Pflaster für Ständer",
					ask: "Welchen Kompromiss beschließt der Gemeinderat?",
					answer: "Der Rat beschließt einen kleineren *Abstellplatz auf befestigtem Pflaster* – Eingang frei UND Wiese bleibt erhalten!",
				},
				{
					id: "rat",
					x: 424,
					y: 148,
					r: 62,
					label: "Tagesordnung und Sitzungsbericht",
					ask: "Reicht ein Blick auf die Tagesordnung, um das Ergebnis zu kennen?",
					answer: "Nein! Die *Tagesordnung* kündigt nur die Beratung an – das echte Ergebnis prüfst du später im *Sitzungsbericht* und vor Ort!",
				},
			],
		},
		finalLook: "eingang pflaster wiese rat",
		hook: "Erkunde den *erfundenen Bücherei-Fall*! Tippe Eingang, Pflaster, Wiese und Tagesordnung an!",
		found: "Ein starker Vorschlag verbindet *Belege*, *Interessenausgleich* und die *Prüfung des Ergebnisses* nach der Ratssitzung!",
		pieces: [
			{
				title: "Vom beobachteten Problem zum guten Vorschlag",
				look: "eingang",
				text: "Im *erfundenen Fall* zählt eine Klasse an drei Tagen Fahrräder vor der Bücherei, skizziert einen Standort und spricht im *Jugendforum*. Der freie Zugang zählt besonders für Menschen mit *Rollstuhl* – zugleich will ein Nachbar die *Grünfläche* erhalten.",
				chips: [
					[
						c("fire", "Problem", "Eingang versperrt · Rollstuhl"),
						c("land", "Gegeninteresse", "Wiese soll erhalten bleiben"),
					],
				],
			},
			{
				title: "Beratung, Kompromiss und Umsetzung",
				look: "pflaster",
				text: "Die Verwaltung prüft Platz, Kosten und Alternativen. Der *Gemeinderat* berät öffentlich und beschließt als *Kompromiss* einen kleineren Stellplatz auf *bereits befestigtem Pflaster*. Die Bürgermeisterin lässt ihn vom Bauhof einbauen; die Klasse prüft danach den Erfolg.",
				chips: [
					[
						c("water", "Kompromiss", "Ständer auf Pflaster · Wiese bleibt"),
						c("sun", "Kontrolle", "nach Einbau erneut nachzählen"),
					],
				],
			},
			{
				title: "Tagesordnung ist noch kein Beschluss",
				look: "rat",
				text: "Suchst du im Gemeindeblatt oder auf einer *öffentlichen Tagesordnung* nach einem echten Fall an deinem Wohnort, notiere *Datum*, *Quelle* und *Stand*. Ein Tagesordnungspunkt zeigt nur, dass beraten wird – den Beschluss erfährst du erst aus dem späteren *Sitzungsbericht*.",
				chips: [
					[
						c("law", "Tagesordnung", "kündigt die Beratung an"),
						c("people", "Sitzungsbericht", "zeigt den echten Beschluss"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Vom Problem zum Ergebnis",
				"Ordne die Schritte des erfundenen Bücherei-Falls der passenden Phase zu.",
				[
					["anl", "Anliegen", "fire"],
					["ber", "Beratung", "water"],
					["ums", "Umsetzung", "land"],
				],
				[
					["Die Klasse zählt an drei Tagen Räder vor dem Eingang.", "anl", "Sie sammelt klare Belege für das Problem."],
					["Kinder zeichnen ihren Wunschstandort in eine Skizze ein.", "anl", "Die Skizze macht den Vorschlag verständlich."],
					["Ratsmitglieder vergleichen die Kosten zweier Standorte.", "ber", "Vor dem Beschluss werden Alternativen abgewogen."],
					["Ein Ratsmitglied spricht sich für den Erhalt der Wiese aus.", "ber", "Ein wichtiges Argument in der Debatte."],
					["Der Bauhof montiert die beschlossenen Fahrradständer.", "ums", "Jetzt wird der Ratsbeschluss ausgeführt."],
					["Nach dem Einbau prüft die Klasse, ob der Eingang frei bleibt.", "ums", "Erfolgskontrolle gehört zum Abschluss."],
				],
				"Stark! Du beherrschst alle drei Phasen kommunaler Mitwirkung.",
			),
			talk(
				"Vortrag im Jugendforum üben",
				"Die Bürgermeisterin hört im erfundenen Jugendforum euren Vorschlag für die Bücherei an.",
				"mayor",
				"samira",
				[
					[
						"Ein Nachbar befürchtet, dass für viele Fahrradständer die schöne Wiese geopfert wird. Wie antwortet ihr darauf?",
						[
							["Wir schlagen Ständer auf dem befestigten Pflaster vor – so bleibt der Eingang frei und die Wiese grün.", "Ein kluger Kompromiss, der beide Interessen ernst nimmt!", true],
							["Die Wiese ist uns egal, Hauptsache wir bekommen hundert neue Ständer.", "Wer Einwände ignoriert, findet im Rat schwerer eine Mehrheit."],
						],
					],
					[
						"Das Thema steht nächste Woche auf der Tagesordnung des Rats. Heißt das, der Bauhof startet schon morgen?",
						[
							["Nein, die Tagesordnung zeigt erst die Beratung – wir lesen nach der Sitzung den Beschluss im Gemeindeblatt nach.", "Genau richtig! Dranbleiben und das Ergebnis prüfen zählt.", true],
							["Ja, alles auf der Tagesordnung ist automatisch schon genehmigt und bezahlt.", "Auf der Tagesordnung stehen offene Themen, noch keine Beschlüsse."],
						],
					],
				],
				"So ein durchdachter Beitrag überzeugt im Jugendforum!",
				"Super geprobt!",
			),
			mark(
				"text",
				"Was macht Beteiligung vor Ort erfolgreich?",
				"Tippe die zwei *besten Tipps* für echte Mitwirkung in deiner Gemeinde an.",
				[
					["Beobachte das Problem konkret und überlege schon vorab eine Antwort auf mögliche Einwände.", "Richtig – Belege und Kompromissbereitschaft überzeugen.", true],
					["Notiere Quelle und Datum und verfolge nach der Sitzung, was tatsächlich beschlossen und gebaut wurde.", "Genau – demokratische Mitwirkung endet nicht nach dem ersten Antrag.", true],
					["Schicke einfach eine leere Beschwerde ohne Ortsangabe oder Lösungsidee.", "Ohne konkreten Ort und Vorschlag kann die Verwaltung kaum prüfen."],
					["Nenne im öffentlichen Antrag persönliche Privatdaten deiner Mitschüler.", "Persönliche Daten bleiben geschützt und sind für Sachvorschläge unnötig."],
				],
				"Bereit für echte Mitbestimmung!",
			),
		],
		tip: "Was erfährst du aus einer Tagesordnung *vor* der Sitzung – und was erst danach?",
		slips: [
			"Ob Geld bewilligt wird, entscheidet erst die Abstimmung in der Sitzung.",
			"Der Bau beginnt erst nach einem gültigen Beschluss und Auftrag an die Verwaltung.",
		],
		practice: [
			choice(
				"p1",
				"Warum wählte der Gemeinderat im Bücherei-Fall das *befestigte Pflaster* statt der Wiese?",
				"So blieb der Eingang auch für Rollstühle frei und die Grünfläche wurde geschützt.",
				[
					["Weil Fahrradständer nur auf Asphalt halten.", "Es ging um den Ausgleich zweier berechtigter Interessen: Zugang und Wiese."],
					["Weil der Nachbar dort parken wollte.", "Der Nachbar setzte sich gerade für den Erhalt der Grünfläche ein."],
				],
				"Der kleinere Stellplatz auf Pflaster berücksichtigt den freien Zugang (auch für Rollstühle) UND den Wunsch des Nachbarn.",
				"Welche zwei Interessen wurden hier zusammengebracht?",
			),
			choice(
				"p2",
				"Wie können Kinder einen sicheren Fahrradstellplatz *anregen* und später das *Ergebnis prüfen*?",
				"Im Jugendforum anregen und im Sitzungsbericht prüfen.",
				[
					["Nur die Tagesordnung lesen und abwarten.", "Erst der Sitzungsbericht und ein Blick vor Ort zeigen das Ergebnis."],
					["Ohne Beschluss der Gemeinde eigene Ständer direkt vor der Tür anbringen.", "Auf öffentlichem Grund entscheidet die Gemeinde nach Prüfung."],
				],
				"Vorschlag mit Belegen im Jugendforum einbringen, Beschluss nachlesen und nach dem Einbau vor Ort prüfen!",
				"Denk an Anfang und Ende des Beteiligungswegs.",
			),
			order(
				"p3",
				"Ordne die vier Schritte vom Problem bis zur Kontrolle in der richtigen Reihenfolge!",
				[
					"Räder vor dem Eingang zählen und einen Standort skizzieren",
					"Vorschlag mit Rücksicht auf Einwände im Jugendforum vorstellen",
					"Verwaltung prüft Kosten; Gemeinderat berät und beschließt",
					"Bauhof baut Ständer ein; Klasse prüft danach den freien Eingang",
				],
				"So verläuft ein echter kommunalpolitischer Entscheidungsprozess von der Idee bis zur Wirkung.",
				"Was kommt zuerst – und was ganz zum Schluss?",
			),
		],
		bonus: [
			choice(
				"b1",
				"Nach dem Einbau der kleineren Ständerreihe auf dem Pflaster stehen immer noch fünf Räder vor dem Eingang.\nWas wäre der sinnvollste nächste Schritt der Klasse?",
				"Neu zählen und Nachbesserung anregen.",
				[
					["Das Ergebnis hinnehmen, weil nach dem ersten Einbau nichts mehr geändert wird.", "Die Nachprüfung zeigt gerade genau, wo sachlich nachgesteuert werden kann."],
					["Ohne Absprache selbst zusätzliche Metallbügel auf der Wiese verankern.", "Eigenmächtiges Handeln auf öffentlichem Grund löst den Konflikt nicht fair."],
				],
				"Erfolgskontrolle ist kein Scheitern, sondern liefert neue Belege für sachliche Verbesserungen.",
				"Wozu dient die Kontrolle nach dem Einbau?",
			),
			choice(
				"b2",
				"Ein Freund liest „Tagesordnung 8. Mai: Bücherei-Umbau“ und jubelt: „Super, die Ständer sind genehmigt!“\nWie korrigierst du ihn genau?",
				"Sie kündigt Beratung an; der Bericht nennt den Beschluss.",
				[
					["Die Tagesordnung ist schon der fertige Beschluss.", "Vor der Sitzung ist noch nichts beschlossen."],
					["Auf der Tagesordnung stehen nur bereits ausgeführte Projekte des Vorjahres.", "Auf der Tagesordnung stehen geplante Beratungspunkte für die kommende Sitzung."],
				],
				"Zwischen Ankündigung (Tagesordnung), Beratung, Beschluss und Ausführung liegen getrennte Schritte.",
				"Vergleiche Tagesordnung vor der Sitzung mit Sitzungsbericht nach der Sitzung.",
			),
		],
		jobs: [
			"Erkläre den Kompromiss im Bücherei-Fall und wer dabei was entschieden und umgesetzt hat.",
			"Schreibe einen Beitrag für das Jugendforum zu einem örtlichen Fall (mit Quelle, Einwand und Nachfrage).",
		],
		starts: [
			"Im Bücherei-Fall standen zwei Interessen gegenüber: …",
			"Der Gemeinderat fand einen Kompromiss, indem …",
			"Laut Tagesordnung vom … schlagen wir vor, …",
		],
		topic: "Bücherei-Fall: Anliegen, Kompromiss, Tagesordnung & Prüfung",
		note: "Belege sammeln, Kompromisse bauen und Beschlüsse prüfen.",
	},
];
