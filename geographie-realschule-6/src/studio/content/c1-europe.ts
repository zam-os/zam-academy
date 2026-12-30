// LB 1 — Europa – Einheit und Vielfalt eines Kontinents (4 lessons).
import {
	dossierScene,
	euEverydayScene,
	europeMapScene,
	europeRegionsScene,
} from "../scenes/s1-europe";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	c,
	choice,
	mark,
	mixer,
	place,
	talk,
	tap,
	type,
} from "./make";

export const EUROPE_LESSONS: StudioLesson[] = [
	{
		id: "europa-natur",
		picture: europeMapScene,
		finalLook: "4",
		hook: "Schalte die vier Ebenen auf der Europakarte durch und verfolge Gebirge, Flüsse und Meere!",
		found:
			"Europa bildet den Westteil *Eurasiens*: im Westen der *Atlantik*, im Osten der *Ural* als vereinbarte Grenze – *Donau* ostwärts, *Rhein* nordwärts.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Gebirge",
					say: "*Skanden* im Norden, *Alpen* südlich Bayerns und *Pyrenäen* zwischen Frankreich und Spanien!",
				},
				{
					text: "Flüsse",
					say: "Der *Rhein* fließt nordwärts zur *Nordsee*, die *Donau* ostwärts ins *Schwarze Meer*!",
				},
				{
					text: "Meere",
					say: "*Atlantik* im Westen, *Nordpolarmeer* im Norden, *Mittelmeer* im Süden und *Schwarzes Meer* im Südosten.",
				},
				{
					text: "Ostgrenze (Ural)",
					say: "Europa und Asien hängen als *Eurasien* zusammen; der *Ural* ist eine vereinbarte Orientierungsgrenze.",
				},
			],
		},
		pieces: [
			{
				title: "Westteil Eurasiens und angrenzende Meere",
				text: "Europa liegt auf der *Nordhalbkugel* als westlicher Teil der Landmasse *Eurasien*. Im Westen grenzt der *Atlantik* an, im Norden das *Nordpolarmeer* und im Süden das *Mittelmeer*. Die Kartenmitte einer Weltkarte ist eine Gestaltungsentscheidung.",
				look: "3",
				chips: [
					[
						c("water", "Atlantik · Nordpolarmeer · Mittelmeer", "Meere"),
						c("map", "Nordhalbkugel · Westteil Eurasiens", "Lage"),
					],
				],
			},
			{
				title: "Warum der Ural vereinbart ist",
				text: "Zwischen Europa und Asien verläuft kein trennendes Meer. Deshalb wird im Osten eine Grenze *vereinbart* – häufig entlang des *Uralgebirges* und des Uralflusses, weiter südlich etwa am Kaukasus.",
				look: "4",
				chips: [
					[
						c("earth", "Uralgebirge & Uralfluss", "vereinbarte Ostgrenze"),
						c("map", "zusammenhängende Landmasse", "Eurasien"),
					],
				],
			},
			{
				title: "Gebirge und große Flüsse verorten",
				text: "Die *Alpen* steigen südlich von Bayern auf, die *Pyrenäen* trennen Spanien von Frankreich, die *Skanden* prägen Skandinavien. Die *Donau* fließt ostwärts ins *Schwarze Meer*, der *Rhein* nordwärts in die *Nordsee*.",
				look: "2",
				chips: [
					[
						c("earth", "Alpen · Pyrenäen · Skanden", "Gebirge"),
						c("water", "Rhein → Nordsee · Donau → Schwarzes Meer", "Flüsse"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Himmelsrichtungen Europas zuordnen",
				"Ziehe jedes Landschaftselement in den passenden Randbereich Europas.",
				[
					["ost", "Ostgrenze", "earth"],
					["sued", "Süden / Südwesten", "sun"],
					["west", "Westrand", "water"],
				],
				[
					["Ural und Uralfluss", "ost", "Der Ural dient im Osten als vereinbarte Grenze zu Asien."],
					["Mittelmeer südlich von Italien", "sued", "Das Mittelmeer begrenzt Europa im Süden."],
					["Pyrenäen zwischen Spanien und Frankreich", "sued", "Die Pyrenäen liegen im Südwesten Europas."],
					["Atlantik vor Irland und Portugal", "west", "Beide Länder grenzen im Westen an den Atlantik."],
				],
				"Stark! Alle Randbereiche Europas sitzen sicher.",
			),
			mixer(
				"Lagebeziehungen richtig formulieren",
				"Vervollständige jeden Satz mit der passenden Richtung oder Mündung.",
				["1", "1", "2", "4"],
				[
					[
						"Der Rhein fließt überwiegend nach Norden in die",
						[
							["Nordsee", "Richtig: Über die Niederlande erreicht der Rhein die Nordsee.", true],
							["Adria", "Die Adria liegt im Süden am Mittelmeer."],
							["Ostsee", "Der Rhein mündet weiter westlich."],
						],
						".",
					],
					[
						"Die Skanden liegen im",
						[
							["Norden", "Genau: Sie prägen die Skandinavische Halbinsel.", true],
							["Süden", "Im Süden liegen Alpen und Mittelmeer."],
							["Osten", "Im Osten liegt der Ural."],
						],
						"Europas.",
					],
					[
						"Im Osten gibt es keine einzige natürliche Grenze, weil Europa und Asien",
						[
							["eine Landmasse bilden", "Genau: Eurasien ist zusammenhängend, daher wird die Grenze vereinbart.", true],
							["durch den Atlantik getrennt sind", "Der Atlantik liegt im Westen Europas."],
							["auf verschiedenen Planeten liegen", "Beide liegen auf derselben Landmasse."],
						],
						".",
					],
				],
				"Perfekt! Lagebeziehungen und Flussläufe stimmen.",
			),
			mark(
				"notes",
				"Karten-Irrtümer entdecken",
				"Tippe die zwei FALSCHEN Behauptungen über Europa an.",
				[
					["Europa liegt zwingend immer genau in der Mitte jeder Weltkarte.", "Richtig erkannt! Die Mitte hängt vom gewählten Kartenausschnitt ab.", true],
					["Die Alpen liegen südlich von Bayern und erstrecken sich über mehrere Staaten.", "Das stimmt sachlich – suche die falschen Aussagen."],
					["Zwischen Europa und Asien trennt ein tiefer Ozean beide Erdteile eindeutig.", "Richtig erkannt! Europa und Asien bilden zusammen die Landmasse Eurasien.", true],
					["Die Pyrenäen trennen große Teile Spaniens von Frankreich.", "Das stimmt – suche die Irrtümer."],
				],
				"Sehr gut! Auch bei ungewöhnlichen Weltkarten findest du Europa sicher.",
			),
		],
		tip: "Verfolge den Flusslauf ab Süddeutschland nach Osten bis Rumänien und zur Ukraine.",
		slips: [
			"In die Nordsee mündet der Rhein, nicht die Donau.",
			"Die Donau fließt ostwärts an den Alpen vorbei bis weit in den Südosten.",
		],
		practice: [
			type(
				"p1",
				"Welches Gebirge dient häufig als vereinbarte Orientierung für die Ostgrenze Europas?",
				["Ural", "der Ural", "Uralgebirge", "das Uralgebirge", "Ural-Gebirge", "das Ural-Gebirge"],
				"Der *Ural* (samt Uralfluss) wird häufig als vereinbarte Ostgrenze zwischen Europa und Asien genutzt.",
				"Suche den Namen des langgezogenen Gebirges im Osten Russlands.",
			),
			choice(
				"p2",
				"Welcher große Fluss entspringt in den Alpen und mündet in den Niederlanden in die Nordsee?",
				"Der Rhein.",
				[
					["Die Donau auf ihrem Weg nach Südosten.", "Die Donau fließt ostwärts ins Schwarze Meer."],
					["Der Uralfluss an der Grenze zu Asien.", "Der Uralfluss liegt weit im Osten Europas."],
				],
				"Der *Rhein* fließt aus den Alpen über den Oberrhein nordwärts bis zur Nordsee.",
				"Welcher Fluss fließt von den Alpen überwiegend nordwärts Richtung Nordsee?",
			),
			tap(
				"p3",
				"Tippe die zwei Gebirge an, die Europa im Norden und im Südwesten prägen.",
				["Skanden", "Pyrenäen", "Himalaja", "Anden"],
				[0, 1],
				"*Skanden* (Skandinavien im Norden) und *Pyrenäen* (Spanien/Frankreich im Südwesten) gehören zu Europa.",
				"Welche zwei Gebirgsnamen gehören zu Europa und nicht zu Asien oder Südamerika?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Eine australische Weltkarte zeigt den Pazifik in der Mitte und Europa ganz am linken Rand. Ändert das Europas reale Lage?",
				"Nein, Europa bleibt auf der Nordhalbkugel westlich Asiens.",
				[
					["Ja, Europa rückt dadurch automatisch auf die Südhalbkugel und an den Pazifik.", "Die reale Lage auf der Erde ändert sich durch den Kartenausschnitt nicht."],
					["Ja, denn eine fachlich richtige Weltkarte muss immer in Europa zentriert sein.", "Jeder Kartenausschnitt darf einen anderen Längengrad in die Mitte stellen."],
				],
				"Die Kartenmitte ist eine *Gestaltungsentscheidung* – Europas Lage zu Atlantik, Nordhalbkugel und Asien bleibt gleich.",
			),
			bonusChoice(
				"b2",
				"Warum nennen Atlanten im Südosten Europas teils verschiedene Grenzverläufe (zum Beispiel am Kaukasus)?",
				"Weil auf der zusammenhängenden Landmasse Eurasien kulturelle und räumliche Kriterien verschieden gewichtet werden.",
				[
					["Weil sich die Gebirge dort jedes Jahrzehnt um mehrere hundert Kilometer verschieben.", "Gebirge verschieben sich nicht so rasch; die Grenze beruht auf Vereinbarung."],
					["Weil dort ein breites Meer zwischen den Kontinenten liegt, das im Winter zufriert.", "Zwischen Europa und Asien verläuft im Osten eine Landmasse, kein breiter Ozean."],
				],
				"Auf *Eurasien* existiert keine eindeutige Naturgrenze – deshalb gibt es im Südosten mehrere gebräuchliche Abgrenzungen.",
			),
		],
		jobs: [
			"Verorte Alpen und Donaumündung mit klaren Himmelsrichtungen.",
			"Extra: Erkläre, warum Europa am Rand einer Pazifik-Weltkarte liegen kann und wie du es trotzdem sicher verortest.",
		],
		starts: [
			"Die Alpen liegen von Bayern aus …",
			"Die Donau mündet von Deutschland aus …",
		],
		topic: "Gebirge, Flüsse, Meere und die vereinbarte Ostgrenze",
		note: "Alpen, Donau, Rhein, Meere & Ural sicher verorten.",
	},
	{
		id: "europa-staaten",
		picture: europeRegionsScene,
		finalLook: "4",
		hook: "Entdecke Europas Teilräume, Hauptstädte und zwei Staaten, die in Europa UND Asien liegen!",
		found:
			"Teilräume ordnen Staaten nach *Lage* oder anderen Kriterien. Bei *Russland* und der *Türkei* reicht das Staatsgebiet über zwei Kontinente!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Nordeuropa",
					say: "*Oslo* (Norwegen) und *Stockholm* (Schweden, östlich von Oslo an der Ostsee)!",
				},
				{
					text: "West & Mitte",
					say: "*Paris* (Frankreich), *Berlin* (Deutschland) und *Warschau* (Polen).",
				},
				{
					text: "Südeuropa",
					say: "*Madrid* (Spanien), *Rom* (Italien) und *Athen* (Griechenland) am Mittelmeer.",
				},
				{
					text: "Zwei Kontinente",
					say: "*Moskau* liegt in Europa, Russland reicht bis Asien; *Ankara* (Hauptstadt der Türkei) liegt in Asien, *Istanbul* am Bosporus!",
				},
			],
		},
		pieces: [
			{
				title: "Teilräume hängen vom Kriterium ab",
				text: "Europa lässt sich nach *Lage*, *Klima* oder *Geschichte* gliedern – etwa in Nord- (Norwegen, Schweden), West- (Frankreich, Irland), Mittel- (Deutschland, Polen), Süd- (Spanien, Italien, Griechenland) und Osteuropa (Ukraine, europäischer Teil Russlands).",
				look: "2",
				chips: [
					[
						c("map", "Nord · West · Mitte · Süd · Ost", "Teilräume nach Lage"),
						c("people", "Kriterium beachten!", "Legende"),
					],
				],
			},
			{
				title: "Wichtige Hauptstädte sicher zuordnen",
				text: "*Oslo* liegt in Norwegen, *Stockholm* östlich davon in Schweden an der Ostseeküste. *Paris* (Frankreich), *Warschau* (Polen), *Madrid* (Spanien), *Rom* (Italien) und *Athen* (Griechenland) liegen in ihren jeweiligen Teilräumen.",
				look: "1",
				chips: [
					[
						c("water", "Oslo (NO) · Stockholm (SE)", "Norden"),
						c("sun", "Madrid (ES) · Rom (IT) · Athen (GR)", "Süden"),
					],
				],
			},
			{
				title: "Hauptstadt ≠ gesamtes Staatsgebiet",
				text: "*Russland* und die *Türkei* liegen in Europa und Asien. *Moskau* liegt im europäischen Teil Russlands, aber das Land reicht weit über den Ural. *Ankara* liegt in Asien – *Istanbul* am Bosporus ist keine Hauptstadt!",
				look: "4",
				chips: [
					[
						c("fire", "Russland: Moskau (EU) + Asien", "2 Kontinente"),
						c("sun", "Türkei: Ankara (AS) · Istanbul (Bosporus)", "Hauptstadt"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Staaten und Hauptstädte in Teilräume ordnen",
				"Ziehe jedes Paar in die passende Gruppe.",
				[
					["nord", "Nordeuropa", "water"],
					["sued", "Südeuropa", "sun"],
					["zwei", "Auf zwei Kontinenten", "fire"],
				],
				[
					["Norwegen mit Oslo", "nord", "Norwegen liegt im Norden auf der Skandinavischen Halbinsel."],
					["Schweden mit Stockholm", "nord", "Stockholm liegt an der Ostseeküste in Nordeuropa."],
					["Italien mit Rom", "sued", "Italien ragt als Halbinsel ins Mittelmeer."],
					["Türkei mit Ankara", "zwei", "Ein kleiner Teil liegt westlich des Bosporus in Europa, der Großteil in Asien."],
				],
				"Klasse! Staaten, Hauptstädte und Kontinent-Übergänge klar getrennt.",
			),
			talk(
				"Nachfragen am Kartentisch",
				"Hilf Kian bei drei kniffligen Hauptstadt-Fragen.",
				"kian",
				"malin",
				[
					[
						"Ich dachte, Istanbul sei die Hauptstadt der Türkei – sie ist doch so bekannt!",
						[
							["Istanbul liegt am Bosporus, aber Regierungssitz und Hauptstadt ist Ankara.", "Genau richtig getrennt!", true],
							["Ja, Istanbul ist die Hauptstadt, und Ankara liegt in Griechenland.", "Nein: Ankara ist die Hauptstadt der Türkei, Athen die von Griechenland."],
							["Die Türkei hat überhaupt keine Hauptstadt in Asien.", "Ankara liegt im asiatischen Teil der Türkei."],
						],
					],
					[
						"Und wie liegt Stockholm im Vergleich zu Oslo?",
						[
							["Stockholm liegt östlich von Oslo an der Ostseeküste.", "Treffer! Oslo liegt weiter westlich in Norwegen.", true],
							["Stockholm liegt weit südlich von Rom am Mittelmeer.", "Stockholm ist die Hauptstadt Schwedens im Norden Europas."],
							["Oslo und Stockholm liegen beide in Dänemark.", "Oslo gehört zu Norwegen, Stockholm zu Schweden."],
						],
					],
				],
				"Danke, jetzt verwechsle ich Hauptstadt und Staatsfläche nicht mehr!",
				"Super erklärt!",
			),
			mark(
				"notes",
				"Zwei Denkfehler zur Raumgliederung finden",
				"Tippe die zwei FALSCHEN Sätze an.",
				[
					["Weil Moskau in Europa liegt, gehört das gesamte Staatsgebiet Russlands zu Europa.", "Treffer! Russland reicht weit über den Ural nach Asien.", true],
					["Je nach Kriterium (Lage, Klima oder Geschichte) kann ein Staat verschiedenen Teilräumen zugeordnet werden.", "Das stimmt sachlich – suche die zwei Fehler."],
					["Polen und Deutschland liegen in Mitteleuropa.", "Das stimmt nach Lage – suche die Fehler."],
					["Ein Hauptstadtsymbol allein zeigt immer alle Kontinente, auf denen ein Staat liegt.", "Treffer! Eine Hauptstadt ist nur ein einzelner Punkt.", true],
				],
				"Stark! Hauptstadt, Staatsgrenzen und Kriterien sauber getrennt.",
			),
		],
		tip: "Verwechsle die bekannte Metropole am Bosporus nicht mit dem Regierungssitz im Landesinneren.",
		slips: [
			"Istanbul ist eine große Stadt am Bosporus, aber nicht die Hauptstadt.",
			"Athen ist die Hauptstadt Griechenlands.",
		],
		practice: [
			choice(
				"p1",
				"Welches Land liegt zusammen mit seiner Hauptstadt Warschau in Mitteleuropa?",
				"Polen.",
				[
					["Schweden auf der Skandinavischen Halbinsel.", "Zu Schweden gehört Stockholm (Nordeuropa)."],
					["Spanien auf der Iberischen Halbinsel.", "Zu Spanien gehört Madrid (Südeuropa)."],
				],
				"*Warschau* ist die Hauptstadt von *Polen* in Mitteleuropa.",
				"Denke an das östliche Nachbarland Deutschlands.",
			),
			choice(
				"p2",
				"Warum reicht die Lage einer Hauptstadt nicht aus, um die Kontinente eines Staates sicher zu bestimmen?",
				"Sie zeigt nur einen einzelnen Punkt, nicht die gesamte Staatsfläche.",
				[
					["Weil Hauptstädte auf politischen Karten grundsätzlich unsichtbar bleiben.", "Hauptstädte haben eigene Symbole; sie zeigen aber nur einen Ort."],
					["Weil jeder Staat in Europa mindestens drei verschiedene Hauptstädte besitzt.", "Die meisten Staaten haben genau eine Hauptstadt."],
				],
				"Eine Hauptstadt markiert nur *einen Punkt* – Russland liegt trotz Moskau in Europa auch weit in Asien.",
				"Vergleiche Moskau mit der gesamten Ausdehnung Russlands.",
			),
			tap(
				"p3",
				"Tippe beide Staaten an, deren Staatsgebiet sowohl in Europa als auch in Asien liegt.",
				["Russland", "Türkei", "Irland", "Portugal"],
				[0, 1],
				"*Russland* (über den Ural) und die *Türkei* (zu beiden Seiten des Bosporus) liegen auf beiden Kontinenten.",
				"Welche zwei Länder erstrecken sich über den Ural oder den Bosporus bis nach Asien?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"In einem Schulatlas steht Polen unter „Mitteleuropa“, in einem älteren Buch unter „Osteuropa“. Wie ist das erklärbar?",
				"Beide Bücher wählen unterschiedliche Gliederungskriterien (Lage gegenüber älterer Geschichte).",
				[
					["Einer der beiden Verlage hat Polen irrtümlich in Asien eingezeichnet.", "Es geht um verschiedene Kriterien innerhalb Europas."],
					["Polen hat seine Staatsgrenzen in den letzten zehn Jahren komplett verlegt.", "Die Teilraumbildung hängt vom gewählten Kriterium ab, nicht von verschobenen Grenzen."],
				],
				"Teilräume sind *Ordnungshilfen*: Je nachdem ob man nach Lage, Klima oder Geschichte einteilt, verschieben sich Zuordnungen.",
			),
			bonusTap(
				"b2",
				"Tippe die zwei korrekt zusammengehörenden Paare aus Staat, Hauptstadt und Meer bzw. Lage an.",
				[
					"Schweden – Stockholm – an der Ostseeküste",
					"Griechenland – Athen – im östlichen Mittelmeer",
					"Norwegen – Helsinki – am Schwarzen Meer",
					"Türkei – Istanbul – Hauptstadt in Europa",
				],
				[0, 1],
				"*Stockholm* liegt in Schweden an der Ostsee und *Athen* in Griechenland am östlichen Mittelmeer; Helsinki gehört zu Finnland und Ankara ist die türkische Hauptstadt.",
				"Prüfe bei jedem Paar Staat, richtige Hauptstadt UND richtige Lage!",
			),
		],
		jobs: [
			"Verorte Oslo und Stockholm und vergleiche ihre Lage zueinander.",
			"Extra: Erkläre am Beispiel Russland den Unterschied zwischen Lage der Hauptstadt und Lage der gesamten Staatsfläche.",
		],
		starts: [
			"Oslo ist die Hauptstadt von …",
			"Stockholm liegt im Vergleich zu Oslo …",
		],
		topic: "Teilräume Europas, Hauptstädte und Zwei-Kontinente-Staaten",
		note: "Staatsgrenzen, Hauptstädte & Teilräume klar unterscheiden.",
	},
	{
		id: "europa-alltag",
		picture: euEverydayScene,
		finalLook: "3",
		hook: "Entdecke, was Euro, Schengen und Städtepartnerschaften in deinem Alltag bewirken – und was sie unterscheidet!",
		found:
			"*Euro* (Währung), *Schengen* (normalerweise keine Personenkontrollen an Binnengrenzen) und *kultureller Austausch* sind getrennte Ebenen!",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Euro",
					say: "Gemeinsame Währung vieler EU-Staaten: In Salzburg zahlst du mit demselben Bargeld wie in München!",
				},
				{
					text: "Schengen",
					say: "Das *Schengen-Abkommen* baut regelmäßige Personenkontrollen an Binnengrenzen ab – auch die *Schweiz* gehört dazu (nicht EU)!",
				},
				{
					text: "Alltag & Zählung",
					say: "Städtepartnerschaften und Läden lassen sich zählen – aber ein Ladenschild verrät nur das *Angebot*, nicht die Herkunft von Menschen!",
				},
			],
		},
		pieces: [
			{
				title: "Europa, EU und Euro auseinanderhalten",
				text: "*Europa* ist der Erdteil, die *Europäische Union (EU)* ein politischer Zusammenschluss von Staaten. Viele – aber nicht alle – EU-Staaten nutzen den *Euro*, sodass du etwa in Deutschland und Österreich kein Geld wechseln musst.",
				look: "1",
				chips: [
					[
						c("map", "Erdteil ≠ EU", "Begriffe"),
						c("sun", "gleiche Währung", "Euro"),
					],
				],
			},
			{
				title: "Schengen-Raum: Reisen ohne Regelkontrolle",
				text: "Im *Schengen-Raum* entfallen an gemeinsamen Binnengrenzen normalerweise regelmäßige Personenkontrollen; zeitweise Kontrollen bleiben aber möglich. Nicht deckungsgleich mit der EU: Auch die *Schweiz* gehört zu Schengen!",
				look: "2",
				chips: [
					[
						c("land", "meist ohne Regelkontrolle", "Schengen"),
						c("water", "auch Nicht-EU (z. B. Schweiz)", "Unterschied"),
					],
				],
			},
			{
				title: "Spuren am Schulort fair zählen",
				text: "Städtepartnerschaften ermöglichen Schulaustausch; an öffentlichen Orten kannst du Schilder oder Geschäfte nach Kategorien zählen und als Balken zeichnen. Ein italienischer Eisdielen-Name sagt etwas über das *Angebot*, nicht über die Herkunft einzelner Menschen!",
				look: "3",
				chips: [
					[
						c("people", "Städtepartnerschaft · Austausch", "Kultur"),
						c("fire", "Angebot ≠ Herkunft", "Aussagegrenze"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Währung, Reiseregel oder Austausch?",
				"Ordne jedes Alltagsbeispiel dem passenden Bereich zu.",
				[
					["geld", "Währung (Euro)", "sun"],
					["reise", "Reiseregel (Schengen)", "water"],
					["kultur", "Kultureller Austausch", "people"],
				],
				[
					["Dasselbe Bargeld in München und Salzburg", "geld", "Beide Städte liegen im Euroraum."],
					["Normalerweise keine Personenprüfung an der Binnengrenze", "reise", "Das regelt das Schengen-Abkommen."],
					["Schulaustausch mit einer französischen Partnerstadt", "kultur", "Jugendliche lernen Sprache und Alltag kennen."],
					["Ein Euro-Schein aus Italien gilt auch beim Bäcker in Bayern", "geld", "Der Euro ist gemeinsame Währung im Euroraum."],
				],
				"Top! Euro, Schengen und Austausch sauber getrennt.",
			),
			mixer(
				"EU und Schengen genau unterscheiden",
				"Wähle in jedem Satz den fachlich richtigen Baustein.",
				["0", "1", "2", "2"],
				[
					[
						"Das Abkommen für den Abbau regelmäßiger Personenkontrollen an Binnengrenzen heißt",
						[
							["Schengen-Abkommen", "Genau: Schengen regelt unter anderem die Binnengrenzen.", true],
							["Euro-Vertrag", "Der Euro regelt die Währung, nicht die Grenzkontrollen."],
							["Ural-Abkommen", "Der Ural ist ein Gebirge, kein Reiseabkommen."],
						],
						".",
					],
					[
						"Ein Beispiel für ein Schengen-Land außerhalb der EU ist die",
						[
							["Schweiz", "Genau: Die Schweiz gehört zum Schengen-Raum, ist aber kein EU-Mitglied.", true],
							["Antarktis", "Die Antarktis liegt nicht in Europa."],
							["Türkei", "Die Türkei gehört nicht zum Schengen-Raum."],
						],
						".",
					],
					[
						"Zeitweise Grenzkontrollen im Schengen-Raum sind",
						[
							["weiterhin möglich", "Genau: Regelmäßige Kontrollen entfallen, zeitweise Kontrollen bleiben erlaubt.", true],
							["für alle Zeiten verboten", "Staaten können vorübergehend wieder Kontrollen einführen."],
							["nur für Fahrräder erlaubt", "Sie gelten für den Grenzübertritt, nicht nur für Räder."],
						],
						".",
					],
				],
				"Klasse! EU, Euro und Schengen sitzen ohne Verwechslung.",
			),
			mark(
				"notes",
				"Zwei faire Regeln für die Schulort-Zählung finden",
				"Tippe die zwei fachlich SAUBEREN Aussagen zu deiner Zählung an.",
				[
					["Ich zähle auf einer festen öffentlichen Strecke nur Kategorien wie Schilder oder Geschäfte – keine Privatpersonen.", "Genau! Öffentliche Spuren zählen und Privatsphäre achten.", true],
					["Zwei italienische Eisdielen beweisen, dass die meisten Einwohner der Straße aus Italien stammen.", "Falsch: Ein Geschäftsname zeigt das Angebot, nicht die Herkunft von Menschen."],
					["Die Ergebnisse gelten nur für die untersuchten Straßen und den Zeitpunkt der Zählung.", "Richtig! So benennst du die Grenze deiner Zählung ehrlich.", true],
					["Einmaliges Zählen in einer Seitenstraße reicht für ein Urteil über ganz Bayern.", "Falsch: Eine kleine Stichprobe gilt nicht für das ganze Land."],
				],
				"Stark! Du wertest Zählungen sauber und ohne Vorurteile aus.",
			),
		],
		tip: "Überlege, was genau der Euro vereinheitlicht – Geld, Grenzen oder Ferien?",
		slips: [
			"Für Grenzkontrollen ist das Schengen-Abkommen zuständig, nicht die Währung.",
			"Schulferien legen die Länder fest, nicht der Euroraum.",
		],
		practice: [
			type(
				"p1",
				"Wie heißt das Abkommen, das regelmäßige Personenkontrollen an gemeinsamen europäischen Binnengrenzen abbaut?",
				[
					"Schengen",
					"Schengen-Abkommen",
					"das Schengen-Abkommen",
					"Schengen Abkommen",
					"das Schengen Abkommen",
					"Schengenabkommen",
					"das Schengenabkommen",
					"Schengener Abkommen",
					"das Schengener Abkommen",
				],
				"Das *Schengen-Abkommen* regelt den weitgehenden Wegfall regelmäßiger Personenkontrollen an Binnengrenzen.",
				"Der Name stammt von einem kleinen Ort in Luxemburg.",
			),
			choice(
				"p2",
				"Was unterscheidet die Europäische Union (EU) vom Schengen-Raum?",
				"Beide Mitgliederkreise decken sich nicht vollständig.",
				[
					["Die EU ist nur ein Flussnetz, Schengen ist der Name des Kontinents Europa.", "Beides sind politische Abkommen bzw. Zusammenschlüsse."],
					["Jedes Land der Welt gehört automatisch sowohl zur EU als auch zu Schengen.", "Nur ausgewählte europäische Staaten sind jeweils Mitglied."],
				],
				"EU und Schengen sind *nicht deckungsgleich*: Zum Beispiel gehört die *Schweiz* zum Schengen-Raum, aber nicht zur EU.",
				"Denke an ein Nachbarland südlich Deutschlands, das nicht zur EU gehört.",
			),
			tap(
				"p3",
				"Tippe die zwei sachlich zulässigen Schlüsse aus einer Zählung von Geschäftsbezeichnungen in drei Straßen an.",
				[
					"In diesen drei Straßen gab es zum Zählzeitpunkt mehr italienische als polnische Ladenschilder",
					"Die Zählung zeigt sichtbare Spuren europäischer Angebote im untersuchten Ausschnitt",
					"Man kann daran sicher ablesen, aus welchem Land die Inhaber persönlich stammen",
					"In allen anderen Stadtteilen muss die Verteilung exakt genauso aussehen",
				],
				[0, 1],
				"Deine Zählung belegt nur das *sichtbare Angebot* auf den gezählten Straßen zum Zählzeitpunkt – weder die Herkunft von Personen noch andere Stadtteile.",
				"Was genau hast du gezählt, und für welchen Ausschnitt gilt das Ergebnis?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Eine Familie fährt von München über Österreich in die Schweiz. Wo muss sie die Währung beachten – und wo gilt Schengen?",
				"In der Schweiz zahlt sie in Franken statt Euro; Schengen gilt in allen drei Ländern.",
				[
					["Österreich nutzt keinen Euro, während die Schweiz sowohl EU-Mitglied als auch Euroland ist.", "Umgekehrt: Österreich nutzt den Euro, die Schweiz nutzt den Franken."],
					["Weder Österreich noch die Schweiz gehören zu Schengen, daher gilt dort kein Abkommen.", "Alle drei Länder gehören zum Schengen-Raum."],
				],
				"Deutschland und Österreich nutzen den *Euro*; die *Schweiz* nutzt den Franken, gehört aber ebenfalls zum *Schengen-Raum*.",
			),
			bonusChoice(
				"b2",
				"Warum ist es problematisch, bei einer Schulort-Zählung „ausländische Geschäfte“ ohne klare Kategorien zu notieren?",
				"Ohne klare Kriterien entscheiden verschiedene Gruppen unterschiedlich und die Balken werden unvergleichbar.",
				[
					["Weil Balkendiagramme grundsätzlich nur ganze Länder und keine Straßen zeigen dürfen.", "Balkendiagramme eignen sich sehr wohl für Straßenzählungen, wenn Kategorien klar sind."],
					["Weil man sonst die Werte nicht sinnvoll in einem Balkendiagramm ablesen könnte.", "Entscheidend sind eindeutige, vergleichbare Zählkriterien – nicht erst die Zeichnung."],
				],
				"Erst *klare Kategorien* (z. B. Partnerschaftsschild, Gastronomie, mehrsprachiger Hinweis) machen Zählungen nachvollziehbar und vergleichbar.",
			),
		],
		jobs: [
			"Plane eine kleine Zählung zu europäischen Spuren am Schulort und erkläre dein Balkendiagramm.",
			"Extra: Erkläre, was du aus mehr italienischen als polnischen Geschäftsbezeichnungen auf drei Straßen schließen darfst – und was nicht.",
		],
		starts: [
			"Auf einer festen öffentlichen Strecke zähle ich …",
			"Im Balkendiagramm stelle ich …",
		],
		topic: "EU, Euro, Schengen und europäische Spuren im Alltag",
		note: "EU, Euro, Schengen & kulturellen Austausch sauber trennen.",
	},
	{
		id: "europa-laenderprojekt",
		picture: dossierScene,
		finalLook: "3",
		hook: "Geh mit Malin die vier Bausteine eines starken Länderporträts am Beispiel Spanien durch!",
		found:
			"Ein gutes Länderporträt verbindet *Grundkarte*, *Fachfragen aus den Lernbereichen*, *belegte Quellen mit Ort und Datum* und eine klare Präsentation!",
		explore: {
			kind: "beats",
			calls: [
				"Schritt 2: Fachfrage stellen",
				"Schritt 3: Quelle prüfen",
				"Schritt 4: Plakat planen",
			],
			captions: [
				"1. Starte mit Grundkarte, Hauptstadt (z. B. Madrid), Nachbarn, Flüssen und Gebirgen.",
				"2. Stelle Fragen aus den Lernbereichen – etwa: Wo braucht Spanien Bewässerung?",
				"3. Notiere zu jedem Befund Ort, Titel, Urheber und Datum – zwei Karten allein beweisen noch keine Ursache!",
				"4. Zeige bei der Präsentation am Plakat direkt an der Karte, woher dein Befund kommt!",
			],
		},
		pieces: [
			{
				title: "Mit Karte und Grunddaten beginnen",
				text: "Für dein Jahresporträt wählst du *ein europäisches Land* und sammelst zuerst eine Grundkarte mit *Hauptstadt*, Nachbarstaaten, wichtigen Gewässern und Gebirgen.",
				look: "0",
				chips: [
					[
						c("map", "Grundkarte · Hauptstadt · Nachbarn", "Start"),
						c("earth", "Gebirge & Flüsse", "Naturraum"),
					],
				],
			},
			{
				title: "Leitfragen aus den Lernbereichen verbinden",
				text: "Nach jedem neuen Lernbereich (Klima, Landwirtschaft, Verkehr, Energie, Tourismus) ergänzt du eine passende *Fachfrage*. Für Spanien kannst du etwa Niederschlagskarte und Bewässerung vergleichen.",
				look: "1",
				chips: [
					[
						c("sun", "Klima ↔ Landwirtschaft", "Verknüpfung"),
						c("water", "Niederschlag ↔ Tourismus", "Wasserbedarf"),
					],
				],
			},
			{
				title: "Befunde überprüfbar belegen",
				text: "Zu jedem Befund gehören *Ort*, *Quelle* (Titel, Urheber) und *Datum*, damit andere ihn nachprüfen können. Eine Übereinstimmung auf zwei Karten ist erst ein *Hinweis* – für die Ursache brauchst du weitere Belege!",
				look: "2",
				chips: [
					[
						c("land", "Ort · Urheber · Datum", "prüfbar"),
						c("fire", "Übereinstimmung ≠ Beweis", "Grenze"),
					],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Ablauf für ein Länderplakat ordnen",
				"Bringe die vier Arbeitsschritte in eine sinnvolle Reihenfolge.",
				[
					["s1", "1. Verorten", "map"],
					["s2", "2. Fragen", "sun"],
					["s3", "3. Belegen", "land"],
					["s4", "4. Zeigen", "people"],
				],
				[
					["Grundkarte mit Hauptstadt und Nachbarn anlegen", "s1", "Zuerst verschaffst du dir auf der Grundkarte Orientierung."],
					["Fachfrage zu Klima oder Tourismus formulieren", "s2", "Die Frage lenkt deine Suche in den Medien."],
					["Karte oder Diagramm mit Urheber und Datum notieren", "s3", "Erst mit Quelle wird dein Befund überprüfbar."],
					["Diagramm am passenden Kartenpunkt präsentieren", "s4", "Am Ende erklärst du deinen Befund der Klasse."],
				],
				"Klasse! So wächst dein Länderporträt das ganze Schuljahr über.",
			),
			talk(
				"Plakat-Check mit Sofia",
				"Sofia bereitet ihr Spanien-Plakat vor. Gib ihr zweimal den besten Rat!",
				"sofia",
				"malin",
				[
					[
						"Ich habe im Internet ein tolles Diagramm über Regen in Spanien gefunden – reicht es, das einfach auszudrucken?",
						[
							["Notiere unbedingt Ort, Urheber, Titel und Datum dazu, sonst ist es nicht prüfbar.", "Genau! Nur mit Ort und Quelle können andere deinen Befund prüfen.", true],
							["Ja, wenn das Diagramm übersichtlich wirkt, genügt die eigene Beschreibung.", "Übersichtlichkeit ersetzt keine nachprüfbare Quellenangabe."],
							["Schreib lieber keinen Ort dazu, dann wirkt es allgemeiner.", "Ohne Ortsbezug verliert ein geographisches Diagramm seine Aussagekraft."],
						],
					],
					[
						"Auf zwei Karten liegen Hotels und bewässerte Felder an derselben Küste. Beweist das schon Wassermangel im Juli?",
						[
							["Es ist ein guter Hinweis – prüfe zusätzlich Monatsdaten zu Regen, Gästen und Bewässerung!", "Stark! So unterscheidest du Hinweis und Beleg.", true],
							["Ja, wenn zwei Karten dieselbe Region zeigen, ist die Ursache sicher bewiesen.", "Räumliche Überschneidung auf Karten ist erst ein Hinweis, kein alleiniger Beweis."],
							["Nein, Karten zeigen überhaupt nie räumliche Hinweise.", "Karten liefern sehr wohl wertvolle Hinweise, brauchen aber Ergänzung."],
						],
					],
				],
				"Super, mein Plakat wird richtig sauber belegt!",
				"Perfekt beraten!",
			),
			mark(
				"notes",
				"Was macht einen Kartenbefund überprüfbar?",
				"Tippe die zwei UNVERZICHTBAREN Angaben für dein Länderplakat an.",
				[
					["Genauer Ort bzw. untersuchte Region", "Genau! Ohne Ortsangabe weiß niemand, worauf sich die Daten beziehen.", true],
					["Persönliche Einschätzung ohne Beleg", "Eigene Vermutungen ersetzen keine nachprüfbaren Angaben."],
					["Quelle mit Urheber, Titel und Datum", "Genau! Damit kann jeder nachschlagen, woher der Befund stammt.", true],
					["Eine ungeprüfte Schätzung ohne Messwerte", "Vermutungen sind keine überprüfbaren Belege."],
				],
				"Stark! Jeder deiner Plakat-Befunde ist nachvollziehbar.",
			),
		],
		tip: "Überlege, was Mitschülerinnen und Mitschüler brauchen, um deine Aussage selbst nachzuschlagen.",
		slips: [
			"Ein Bild ohne Herkunft lässt sich weder prüfen noch seriös verwenden.",
			"Vermutungen darfst du als offene Frage nennen, aber nie als sicheres Ergebnis.",
		],
		practice: [
			choice(
				"p1",
				"Wie machst du einen Kartenbefund auf deinem Länderplakat für andere überprüfbar?",
				"Ich nenne Ort, Kartentitel, Urheber und Datum.",
				[
					["Ich male die Karte ohne Legende aus dem Gedächtnis bunt an.", "Ohne Legende und Quelle ist der Befund nicht nachvollziehbar."],
					["Ich lasse das Datum weg, damit das Plakat zeitlos wirkt.", "Gerade das Datum zeigt, wie aktuell eine Angabe ist."],
				],
				"Mit *Ort*, *Titel*, *Urheber* und *Datum* bleibt jeder Kartenbefund überprüfbar.",
				"Welche Grundangaben braucht jemand, der dieselbe Karte selbst aufrufen möchte?",
			),
			choice(
				"p2",
				"Auf zwei Karten liegen Sommertourismus und bewässerte Felder im selben Küstenstreifen. Was darfst du daraus schließen?",
				"Es ist ein Hinweis auf mögliche Nutzungskonkurrenz, der weitere Daten braucht.",
				[
					["Dass beide Nutzungen sich zeitlich garantiert nie überschneiden können.", "Im Gegenteil: Gerade die Monate müssen verglichen werden."],
					["Dass die Karten allein alle genauen Wassermengen ohne jede Messung beweisen.", "Karten liefern einen räumlichen Hinweis, ersetzen aber keine Verbrauchsdaten."],
				],
				"Eine räumliche Übereinstimmung auf zwei Karten ist ein *Hinweis*; für Ursachen und Mengen brauchst du *weitere Belege*.",
				"Unterscheide zwischen einem ersten räumlichen Hinweis und einem sicheren Beweis.",
			),
			tap(
				"p3",
				"Tippe beide Leitfragen an, die zu einem Jahres-Länderporträt über Spanien passen.",
				[
					"Wo und in welchen Monaten braucht die Landwirtschaft an der Küste Bewässerung?",
					"Wie verbinden Bahnstrecken und Häfen wichtige Industrieregionen des Landes?",
					"Welches Urlaubsziel fanden meine Mitschüler im letzten Sommer am schönsten?",
					"Wie viele Seiten hat mein eigenes Geographieheft am Ende des Jahres?",
				],
				[0, 1],
				"Gute Leitfragen verknüpfen dein Land mit den *Lernbereichen* (z. B. Klima/Landwirtschaft und Verkehr/Industrie).",
				"Welche zwei Fragen verbinden dein gewähltes Land mit geographischen Lernbereichen?",
			),
		],
		bonus: [
			bonusChoice(
				"b1",
				"Eine Quelle zeigt Tourismuszahlen für ganz Spanien im Jahresdurchschnitt, eine zweite den Niederschlag einer einzelnen Küstenstadt im Juli. Darfst du beide direkt gegenüberstellen?",
				"Nein, weil sie verschiedene Räume und Zeiträume abdecken.",
				[
					["Ja, denn sobald beide Zahlen aus demselben Land stammen, sind Raum und Monat egal.", "Landesmittel und einzelne Stadt im Juli passen räumlich und zeitlich nicht zusammen."],
					["Ja, solange beide Dateien im selben Jahr heruntergeladen wurden.", "Entscheidend sind gleicher Raum und gleicher Zeitraum der Daten, nicht der Downloadtag."],
				],
				"Für einen fairen Vergleich müssen beide Quellen *denselben Raum* und *denselben Zeitraum* betrachten.",
			),
			bonusChoice(
				"b2",
				"Worin liegt der Vorteil, ein Länderporträt das ganze Schuljahr über schrittweise zu ergänzen statt alles an einem Nachmittag zu suchen?",
				"Du kannst neue Methoden aus jedem Lernbereich direkt anwenden und Zusammenhänge zwischen Klima, Wirtschaft und Tourismus erkennen.",
				[
					["Du brauchst dadurch keine einzige Quellenangabe mehr aufzuschreiben.", "Quellenangaben bleiben in jedem Lernbereich Pflicht."],
					["Du kannst auf die Grundkarte verzichten, weil alle Orte später von selbst klar werden.", "Die Grundkarte bleibt die Basis für alle späteren Befunde."],
				],
				"Schrittweises Arbeiten verknüpft die *Lernbereiche* am selben Raum und zeigt echte geographische Zusammenhänge.",
			),
		],
		jobs: [
			"Wähle ein europäisches Land und plane deine ersten drei Schritte fürs Jahresporträt.",
			"Extra: Plane, wie du prüfst, ob Tourismus und Bewässerung in derselben Küstenregion gleichzeitig viel Wasser brauchen.",
		],
		starts: [
			"Für mein Europaporträt wähle ich …",
			"Als erste geographische Frage untersuche ich …",
		],
		topic: "Ein europäisches Land über das Schuljahr erforschen",
		note: "Karte, Fachfragen & belegte Quellen verbinden.",
	},
];
