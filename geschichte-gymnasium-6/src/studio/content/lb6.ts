import {
	abbey,
	arrival,
	baptism,
	bishops,
	charlesMap,
	clovisMap,
	coronation,
	deposed,
	duties,
	fall,
	market,
	remains,
	silver,
	spread,
	strands,
	threeWorlds,
	trek,
	twoEmperors,
} from "../scenes/change";
import { epochDial } from "../scenes/gymnasium";
import type { StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap, tune, type } from "./make";

export const LB6: StudioLesson[] = [
	/* ---------- 6.1 „Völkerwanderung“ & Zerfall Westroms ---------- */
	{
		id: "gg6-voelkerwanderung-zerfall",
		span: [375, 476],
		picture: fall,
		explore: {
			kind: "beats",
			calls: [
				"Geld & Versorgung schwanken",
				"Grenzen unter Druck (ab 375)",
				"395: Reich geteilt",
				"476: Westrom zerbricht",
			],
			captions: [
				"Im 4. Jahrhundert geraten Kaiser, Wirtschaft und Grenzen des Riesenreichs gleichzeitig unter Druck.",
				"Steigende Kosten für Heere und schwächeres Geld belasten Provinzen und Städte.",
				"Ab *375 n. Chr.* dringen die *Hunnen* vor – gemischte Verbände wie Goten und Vandalen ziehen über die Grenzen.",
				"*395 n. Chr.* wird das Reich endgültig in ein reicheres *Ost-* und ein schwächeres *Weströmisches Reich* geteilt.",
				"*476 n. Chr.* setzt *Odoaker* den letzten weströmischen Kaiser ab – doch *Ostrom (Byzanz)* besteht rund tausend Jahre weiter!",
			],
		},
		finalLook: "4",
		hook: "Warum zerfiel Westrom – und warum blieb Ostrom bestehen? Geh die vier Risse bis *476 n. Chr.* durch!",
		found: "Nach der *Reichsteilung 395* zerfiel *Westrom bis 476* in eigene Königreiche, während *Ostrom (Byzanz)* stark fortbestand.",
		pieces: [
			{
				title: "Warum „Völkerwanderung“ in Anführungszeichen steht",
				picture: trek,
				look: "0",
				text: "Nach dem Vorstoß der *Hunnen (375)* zogen keine geschlossenen „Urvölker“ durch Europa, sondern bunt gemischte *Kriegerverbände*, Gefolgschaften und Familien. Viele dienten jahrelang vertraglich als Verbündete (*Föderaten*) im römischen Heer – Grenzen waren längst durchlässig.",
				chips: [
					[
						c("people", "Gemischte Verbände", "keine starren Urvölker"),
						c("law", "Föderaten", "Söldner im Heer Roms"),
					],
				],
			},
			{
				title: "395 Reichsteilung und 476 Ende Westroms – aber Byzanz bleibt!",
				picture: deposed,
				look: "0",
				text: "*395 n. Chr.* teilte sich das Reich dauerhaft in *West-* und *Ostrom*. Im Westen gründeten Westgoten, Vandalen und Franken eigene Königreiche; *476 n. Chr.* setzte Odoaker den letzten Westkaiser *Romulus Augustulus* ab. *Ostrom (Byzanz)* um Konstantinopel lebte hingegen rund tausend Jahre weiter!",
				chips: [
					[
						c("fire", "395 & 476", "Teilung & Ende Westroms"),
						c("sun", "Byzanz (Ostrom)", "besteht rund 1000 Jahre fort"),
					],
				],
			},
			{
				title: "Vergleich mit Migration heute: Gemeinsamkeit und Unterschied",
				picture: arrival,
				look: "0",
				text: "Ähnlich wie heute waren *Krieg*, *Klimadruck* und die Hoffnung auf Sicherheit und Auskommen wichtige Gründe zum Aufbruch. Der große Unterschied: Heutige Migranten ordnen sich in bestehende Staaten ein – damals eroberten bewaffnete Verbände *eigene Königreiche*.",
				chips: [
					[
						c("water", "Ähnliche Gründe", "Krieg, Klima, Hoffnung"),
						c("fire", "Unterschied", "eigene Königreiche damals"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Zerfall Westroms richtig einordnen",
				"Sortiere die sechs Aussagen in Ursachen, Merkmale oder Folgen.",
				[
					["urs", "Ursachen & Auslöser", "fire"],
					["merk", "Merkmale der Züge", "sun"],
					["folg", "Folgen bis 476", "law"],
				],
				[
					["Vordringen der Hunnen (375), Kälte und Suche nach Ackerland.", "urs", "Druck von außen und Klima lösten Kettenreaktionen aus."],
					["Endgültige Teilung in West- und Ostrom im Jahr 395 n. Chr.", "urs", "Beide Hälften halfen sich fortan seltener."],
					["Gemischte Verbände aus Kriegern, Frauen und Kindern schließen Verträge.", "merk", "Zeigt, warum „Völkerwanderung“ in Anführungszeichen steht."],
					["Viele Germanen kämpfen zunächst als Föderaten im römischen Heer.", "merk", "Römer und Germanen lebten oft Seite an Seite."],
					["Im Westen entstehen neue Königreiche wie Westgoten und Franken.", "folg", "Sie nutzten weiter römische Städte und oft Latein."],
					["Das Oströmische Reich (Byzanz) bleibt wirtschaftlich und politisch stark.", "folg", "476 endete nur das weströmische Kaisertum!"],
				],
				"Stark sortiert! Du durchschaust die Ursachen und Folgen.",
			),
			tune(
				"Wirtschaftskrise in Westrom: Wenn das Silber schwindet",
				"Verringere den Silberanteil der Münze – und schau, was mit dem Brotpreis passiert!",
				[
					{ id: "s", label: "Silberanteil", stops: ["reines Silber", "viel Silber", "halb Kupfer", "kaum Silber"] },
					{ id: "p", label: "Brotpreis", stops: ["eine Münze", "ein Haufen Münzen"] },
				],
				[0, 0],
				([s, p]) =>
					s === 3 && p === 1
						? "Treffer: Wenn Münzen fast nur noch Kupfer enthalten, verlieren sie Wert und man braucht viel mehr davon!"
						: s === 0 && p === 0
							? "In stabilen Zeiten genügte eine vollwertige Silbermünze."
							: "Spüre nach: Je weniger Silber die Kaiser in neue Münzen mischten, desto mehr Münzen verlangten die Händler!",
				[
					[
						"Zeige den Zustand der späten Geldentwertung: kaum noch Silber in der Münze und stark gestiegener Brotpreis.",
						([s, p]) => s === 3 && p === 1,
						"Wähle „kaum Silber“ und „ein Haufen Münzen“.",
					],
				],
				"Genau! Wirtschaftliche Schwäche war neben Kriegen eine zentrale Krise Westroms.",
				{
					picture: silver,
					look: ([s, p]) => `${s} p${p}`,
				},
			),
			mark(
				"text",
				"Buchbehauptung kritisch prüfen",
				"Ein altes Buch schreibt: „476 ging das Römische Reich komplett unter.“ Tippe die zwei *Gegenbeweise* an!",
				[
					["Das Oströmische Reich (Byzanz) um Konstantinopel bestand noch rund tausend Jahre fort.", "Volltreffer! Der Ostteil verstand sich weiter als römisches Reich.", true],
					["Im Jahr 476 wurden über Nacht alle Städte und Straßen in Europa abgerissen.", "Im Gegenteil: Viele Städte, Latein und Kirchen blieben bestehen."],
					["Im Westen lebten Latein, Bischöfe, Recht und viele römische Städte in neuen Königreichen weiter.", "Genau: Politischer Umbruch bedeutete keinen totalen Abbruch.", true],
					["Odoaker verbot allen Menschen im Westen das Sprechen und Schreiben.", "Latein blieb sogar die wichtigste Schriftsprache."],
				],
				"Sauber widerlegt! Geschichte kennt selten einen plötzlichen Totalabbruch.",
			),
		],
		tip: "Kurz nach der Teilung 395, noch weit vor Karl dem Großen (800).",
		slips: [
			"800 n. Chr. war die Kaiserkrönung Karls des Großen.",
			"313 n. Chr. war die Mailänder Vereinbarung Kaiser Konstantins.",
		],
		practice: [
			choice(
				"p1",
				"Warum setzen Historiker das Wort *„Völkerwanderung“* heute oft in Anführungszeichen?",
				"Es zogen gemischte Kriegerverbände und Familien, keine geschlossenen Urvölker.",
				[
					["Weil damals überhaupt niemand seine Heimat verließ oder reiste.", "Große Bewegungen gab es sehr wohl – nur nicht als reine Urvölker."],
					["Weil die Bewegung erst im 20. Jahrhundert in Deutschland stattfand.", "Sie prägte Europa vom 4. bis 6. Jahrhundert n. Chr."],
				],
				"Die Gruppen wechselten oft ihre Zusammensetzung und dienten teils als Föderaten im römischen Heer.",
				"Denk an das Bild mit Planwagen, Familien und verschiedenen Kriegern.",
			),
			choice(
				"p2",
				"Was geschah nach der *Reichsteilung 395* mit dem *Oströmischen Reich (Byzanz)*?",
				"Es blieb um Konstantinopel rund tausend Jahre bestehen.",
				[
					["Es zerfiel bereits im Jahr 396 noch vor dem Westteil.", "Im Gegenteil: Der Osten war reicher und stabiler als der Westen."],
					["Es wurde sofort von König Chlodwig in Gallien erobert.", "Chlodwigs Frankenreich lag weit im Westen in Gallien."],
				],
				"476 betraf nur den weströmischen Kaiserthron; im Osten lebte das römische Kaisertum in Byzanz lange fort.",
				"Schau nach Osten zur Hauptstadt Konstantinopel.",
			),
			tap(
				"p3",
				"Welche zwei Ursachen verbinden die Züge der Spätantike mit *Migration heute*?",
				[
					"Flucht vor Krieg, Gewalt und Verfolgung",
					"Klimadruck und Hoffnung auf ein sichereres Leben",
					"die Absicht, heute in Europa eigene Königreiche zu gründen",
					"der Befehl eines römischen Konsuls auf sechs Monate",
				],
				[0, 1],
				"Krieg, Klimawandel und die Suche nach Sicherheit bewegen Menschen damals wie heute – auch wenn die politische Form ganz anders ist.",
				"Wähle echte gemeinsame Flucht- und Wanderungsgründe.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Worin liegt ein entscheidender *Unterschied* zwischen der „Völkerwanderung“ ab 375 und heutiger Migration?",
				"Damals gründeten bewaffnete Verbände eigene Reiche; heute gelten bestehende Staaten.",
				[
					["Damals spielten Krieg und wirtschaftliche Not überhaupt keine Rolle.", "Gerade Kriegsdruck (Hunnen) und Landsuche waren zentrale Auslöser."],
					["Heute gibt es weltweit keine Fluchtbewegungen mehr.", "Migration und Flucht sind auch in der Gegenwart wichtige Themen."],
				],
				"Ein guter historischer Vergleich nennt immer Gemeinsamkeiten (Gründe) und Unterschiede (militärische Herrschaftsbildung vs. Einordnung in Staaten).",
				"Vergleiche das Ziel der bewaffneten Verbände mit der Ankunft an einem modernen Bahnhof.",
			),
			choice(
				"b2",
				"Wie viele Jahre lagen zwischen der endgültigen *Reichsteilung* (*395 n. Chr.*) und dem Ende des weströmischen Kaisertums (*476 n. Chr.*)?",
				"81 Jahre",
				[
					["181 Jahre", "Rechne 476 − 395 genau nach."],
					["71 Jahre", "Von 395 bis 476 sind es etwas mehr als acht Jahrzehnte."],
				],
				"Zwischen 395 und 476 lagen 476 − 395 = 81 Jahre, in denen der Westen Schritt für Schritt zerfiel.",
				"Rechne 476 minus 395.",
			),
		],
		jobs: [
			"Erkläre die Anführungszeichen bei „Völkerwanderung“ und vergleiche sie knapp mit Migration heute.",
			"Prüfe kritisch die Aussage: „476 ging das Römische Reich komplett unter.“",
		],
		starts: [
			"Das Wort „Völkerwanderung“ steht heute oft in Anführungszeichen, weil …",
			"Die Behauptung vom völligen Untergang 476 stimmt nicht, denn …",
		],
		topic: "„Völkerwanderung“, Reichsteilung 395 und Zerfall Westroms 476",
		note: "476 endete Westrom – doch Byzanz, Latein und viele Städte blieben.",
	},

	/* ---------- 6.2 Ausbreitung des Islam & Dreiteilung ---------- */
	{
		id: "gg6-ausbreitung-islam-dreiteilung",
		span: [622, 800],
		picture: spread,
		explore: {
			kind: "beats",
			calls: [
				"632: Arabische Halbinsel",
				"661: Ägypten, Syrien, Persien",
				"um 750: Spanien bis Indus",
			],
			captions: [
				"Zu Beginn des 7. Jh. verkündet der Prophet *Mohammed* in *Mekka und Medina* den *Islam*.",
				"Nach Mohammeds Tod *632 n. Chr.* eint der neue Glaube die Arabische Halbinsel.",
				"Unter den *Kalifen* wächst das Reich rasch über Syrien, Palästina, Ägypten und Persien hinaus.",
				"Bis um *750* reicht die islamische Welt von *Spanien* (seit 711) über Nordafrika bis an den *Indus*!",
			],
		},
		finalLook: "3",
		hook: "Beobachte auf der Karte, wie rasch sich der *Islam* ab *632* ausbreitete und das Mittelmeer veränderte!",
		found: "Mit der Ausbreitung des *Islam* ab *632* zerbrach die Einheit des Mittelmeers in *Frankenreich*, *Byzanz* und *islamische Welt*.",
		pieces: [
			{
				title: "Grundlagen des Islam: Ein Gott, Koran und fünf Pflichten",
				picture: duties,
				look: "d1 d2 d3 d4 d5",
				text: "Wie Judentum und Christentum ist der *Islam* („Hingabe an Gott“) streng *monotheistisch*: Es gibt einen Gott (*Allah*); die heilige Schrift ist der *Koran*. Fünf Grundpflichten prägen das Leben: Glaubensbekenntnis, Gebet, Almosen, Fasten im Ramadan und Pilgerfahrt nach Mekka.",
				chips: [
					[
						c("land", "Monotheismus", "ein Gott (Allah) & Koran"),
						c("sun", "5 Pflichten", "Gebet, Almosen, Fasten …"),
					],
				],
			},
			{
				title: "Dreiteilung der Mittelmeerwelt um 800",
				picture: threeWorlds,
				look: "west ost sued",
				text: "Das alte römische *Mare Nostrum* war Geschichte. Um *800* lagen drei große Kulturräume am Mittelmeer: das lateinisch-christliche *Frankenreich* im Westen, das griechisch-orthodoxe *Byzanz* (Ostrom) im Osten und die *islamische Welt* von Arabien über Nordafrika bis Spanien (*Al-Andalus*).",
				chips: [
					[
						c("earth", "Frankenreich", "lateinisch-christlich"),
						c("law", "Byzanz", "griechisch-orthodox"),
						c("land", "Islamische Welt", "Arabien bis Spanien"),
					],
				],
			},
			{
				title: "Konflikte an den Grenzen – und reger Wissensaustausch",
				picture: market,
				look: "0",
				text: "An den Grenzen gab es zwar Kämpfe (wie 732 bei Tours und Poitiers). Zugleich florierten Handel und *Wissensaustausch*: Gelehrte in Bagdad, Kairo und Córdoba bewahrten griechische Schriften und vermittelten *indisch-arabische Ziffern*, *Papier*, Optik und Medizin nach Europa.",
				chips: [
					[
						c("sun", "Gelehrtenzentren", "Bagdad, Kairo, Córdoba"),
						c("water", "Transfer", "Ziffern, Papier, Medizin"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Die fünf Grundpflichten des Islam entdecken",
				"Tippe im Bild das Symbol an, das zur gesuchten Grundpflicht passt!",
				"d1 d2 d3 d4 d5",
				[
					["d1", 90, 164, "Bekenntnis", 64],
					["d2", 245, 236, "Gebet", 64],
					["d3", 400, 164, "Almosen", 64],
					["d4", 555, 236, "Fasten", 64],
					["d5", 710, 164, "Pilgerfahrt", 64],
				],
				[
					["Welches Zeichen steht für die Abgabe an Bedürftige (Almosen)?", "d3", "Schau in der Mitte auf die Hand mit Münzen."],
					["Welches Zeichen steht für das Fasten im Monat Ramadan?", "d4", "Schau rechts auf die leere Schale unter dem Halbmond."],
					["Welches Zeichen erinnert an die Pilgerfahrt nach Mekka?", "d5", "Schau ganz rechts auf die Kaaba."],
				],
				"Stark! Du kennst die Grundpflichten des Islam.",
				duties,
			),
			place(
				"boxes",
				"Drei Welten rund um das Mittelmeer",
				"Ordne jedes Merkmal dem passenden Kulturraum um 800 zu.",
				[
					["byz", "Byzanz (Ostrom)", "law"],
					["isl", "Islamische Welt", "land"],
					["fra", "Frankenreich", "earth"],
				],
				[
					["Hauptstadt Konstantinopel, griechische Sprache und Hagia Sophia.", "byz", "Führte die östliche Hälfte des Römischen Reichs weiter."],
					["Koran, Glaube an Allah und Ausbreitung von Mekka bis Córdoba.", "isl", "Umfasste den Süden und Osten sowie Spanien."],
					["Weitergabe indisch-arabischer Ziffern, Optik und antiker Medizin.", "isl", "Über Spanien und Italien gelangte viel Wissen nach Europa."],
					["Lateinisch-christlicher Raum vom Atlantik bis über Rhein und Donau.", "fra", "Wurde zum politischen Kern Westeuropas."],
					["Reisekönigtum mit Pfalzen wie Aachen und Regensburg.", "fra", "Typisch für die fränkische Herrschaftsform."],
					["Bewahrt unmittelbar das römische Kaisertum im Osten.", "byz", "In Konstantinopel regierte weiterhin ein Kaiser."],
				],
				"Perfekt! Die Dreiteilung der Mittelmeerwelt ist glasklar.",
			),
			mark(
				"text",
				"Waren Europa und die islamische Welt nur verfeindet?",
				"Tippe die zwei Aussagen an, die ein *differenziertes* historisches Urteil zeigen.",
				[
					["Neben militärischen Kämpfen an den Grenzen gab es regen Handel mit Seide, Gewürzen und Papier.", "Genau: Konflikt und Austausch bestanden nebeneinander.", true],
					["Zwischen Europa und der islamischen Welt gab es jahrhundertelang keinen einzigen Kontakt.", "Das stimmt nicht – Handel und Übersetzungen verbanden beide Räume."],
					["Über Spanien und Italien gelangten indisch-arabische Ziffern und griechische Schriften nach Europa.", "Richtig! Der Wissenstransfer prägte europäische Bildung nachhaltig.", true],
					["Alle europäischen Klosterschulen verboten streng die Nutzung von Papier und Zahlen.", "Im Gegenteil: Gelehrte übernahmen die praktischen neuen Ziffern."],
				],
				"Klug und ausgewogen geurteilt!",
			),
		],
		tip: "Schau auf die drei Farben der Mittelmeerkarte: Westeuropa, Konstantinopel und Nordafrika/Spanien.",
		slips: [
			"Ägypten, Athen und Sparta gehören in die frühe Antike, nicht ins Jahr 800.",
			"Das einheitliche römische Mittelmeer war seit dem 5.–7. Jahrhundert zerbrochen.",
		],
		practice: [
			choice(
				"p1",
				"Wo entstand der *Islam* zu Beginn des 7. Jahrhunderts, und wie heißt seine heilige Schrift?",
				"auf der Arabischen Halbinsel (Mekka & Medina); Koran",
				[
					["in der römischen Provinz Raetia; Zwölftafelgesetze", "Raetia lag in Bayern, und die Zwölftafelgesetze waren altrömisches Recht."],
					["in Athen auf der Pnyx; Ilias und Odyssee", "Das sind griechische Epen der Antike."],
				],
				"Auf der Arabischen Halbinsel verkündete Mohammed den Islam; seine Offenbarungen wurden im Koran festgehalten.",
				"Denk an den Startpunkt auf der Ausbreitungskarte.",
			),
			tap(
				"p2",
				"Welche zwei Wissensgüter gelangten über die islamische Welt nach Europa?",
				[
					"indisch-arabische Ziffern",
					"Übersetzungen griechischer Philosophen und Medizin",
					"die athenische Demokratie mit Scherbengericht",
					"die ägyptische Hieroglyphenschrift für alle Schulen",
				],
				[0, 1],
				"Gelehrte in Córdoba, Bagdad und Kairo bewahrten antikes Wissen und vermittelten Ziffern, Papier und Medizin.",
				"Denk an den Austausch über Spanien und Italien.",
			),
			choice(
				"p3",
				"Bis in welches westeuropäische Land erstreckte sich die islamische Herrschaft ab dem Jahr *711*?",
				"bis nach Spanien (Al-Andalus)",
				[
					["bis nach Bayern an den Limes", "Die islamische Herrschaft erreichte Spanien, nicht Bayern."],
					["bis nach Britannien nördlich von London", "Sie reichte über Gibraltar auf die Iberische Halbinsel."],
				],
				"Ab 711 überquerten muslimische Heere die Meerenge von Gibraltar und prägten über Jahrhunderte das spanische Al-Andalus.",
				"Schau ganz links auf den grünen Bereich der Karte!",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum beschreibt der römische Begriff *„Mare Nostrum“* das Mittelmeer um 800 nicht mehr zutreffend?",
				"Statt eines Reichs grenzten nun drei eigenständige Kulturräume ans Meer.",
				[
					["Weil das Mittelmeer im 7. Jahrhundert vollständig ausgetrocknet war.", "Das Meer blieb eine zentrale Verkehrs- und Handelsfläche."],
					["Weil weder Byzanz noch das Frankenreich am Mittelmeer lagen.", "Alle drei Kulturräume grenzten an verschiedene Küsten des Mittelmeers."],
				],
				"Politisch und religiös war die antike Einheit des Mittelmeers durch Byzanz, Frankenreich und islamische Welt abgelöst worden.",
				"Vergleiche die rote Karte von 117 mit der dreifarbigen Karte um 750/800.",
			),
			order(
				"b2",
				"Ordne die räumliche Ausbreitung des Islam von den Anfängen ab 622 bis 711!",
				[
					"Mekka und Medina auf der Arabischen Halbinsel",
					"Einigung der gesamten Arabischen Halbinsel (bis 632)",
					"Syrien, Palästina, Ägypten und Persien (bis 661)",
					"Nordafrika bis nach Spanien über Gibraltar (711)",
				],
				"In knapp einem Jahrhundert wuchs der islamische Raum von Arabien bis an den Atlantik und den Indus.",
				"Starte bei Mekka und Medina und folge der Karte nach Westen.",
			),
		],
		jobs: [
			"Beschreibe die Ausbreitung des Islam ab 632 und erkläre die Dreiteilung der Mittelmeerwelt um 800.",
			"Beurteile anhand von Konflikten und Wissensaustausch, ob Europa und die islamische Welt nur verfeindet waren.",
		],
		starts: [
			"Ausgehend von Mekka und Medina breitete sich der Islam ab 632 …",
			"Um 800 entstand dadurch eine Dreiteilung des Mittelmeerraums in …",
		],
		topic: "Ausbreitung des Islam ab 632 und Dreiteilung der Mittelmeerwelt",
		note: "Frankenreich, Byzanz und islamische Welt – drei Räume mit Handel und Wissenstransfer.",
	},

	/* ---------- 6.3 Reichsbildung der Franken um 500 ---------- */
	{
		id: "gg6-frankenreich-traditionen",
		span: [482, 750],
		picture: clovisMap,
		explore: {
			kind: "beats",
			calls: [
				"486: Sieg in Gallien",
				"um 500: Chlodwigs Taufe",
				"511: Großreich geeint",
			],
			captions: [
				"Um *482* beherrscht Frankenkönig *Chlodwig* nur ein kleines Gebiet am Niederrhein.",
				"*486*: Chlodwig schlägt den letzten römischen Heerführer in Nordgallien und erweitert sein Reich.",
				"*um 500*: Chlodwig lässt sich *katholisch taufen* – ein kluger Brückenschlag zu Bischöfen und Bevölkerung!",
				"Bis *511* vereint das *Frankenreich* große Teile Galliens und des Rheinlands auf stabilem Fundament.",
			],
		},
		finalLook: "2",
		hook: "Warum überdauerte ausgerechnet das *Frankenreich*? Verfolge *Chlodwigs* Weg bis zur Taufe um *500*!",
		found: "Das *Frankenreich* verband ab *um 500* *germanische* Gefolgschaft, *römisches* Erbe und das *Christentum*.",
		pieces: [
			{
				title: "Um 500: Chlodwigs Taufe als politischer Brückenschlag",
				picture: baptism,
				look: "namen",
				text: "Während andere Gruppen weit weg zogen und Minderheiten blieben, weiteten die Franken ihr Land schrittweise nach Gallien aus. Mit seiner *katholischen Taufe um 500* gewann König *Chlodwig* das Vertrauen der einheimischen *Bischöfe* und der romanischen Bevölkerungsmehrheit.",
				chips: [
					[
						c("law", "Taufe um 500", "Chlodwig wird katholisch"),
						c("people", "Bündnis", "Bischöfe & Gallorömer"),
					],
				],
			},
			{
				title: "Drei Wurzeln einer neuen Ordnung",
				picture: strands,
				look: "0",
				text: "Die Stabilität des Frankenreichs kam aus der Verbindung dreier Traditionen: *germanisches* Königtum mit persönlicher Treue (Gefolgschaft) und Reisekönigtum, *römisches* Erbe mit Latein, Straßen und Städten sowie *christliche* Kirche und Klöster für Bildung.",
				chips: [
					[
						c("land", "Germanisch", "Gefolgschaft & König"),
						c("fire", "Römisch", "Latein, Recht & Städte"),
						c("law", "Christlich", "Kirche & Klöster"),
					],
				],
			},
			{
				title: "Neuanfang stützt sich auf Kontinuität",
				picture: bishops,
				look: "reg pas fre sal 739",
				text: "Auch im bayerischen Raum entstanden kirchliche Zentren wie *Regensburg*, *Passau*, *Freising* und *Salzburg* oft direkt an alten Römerorten. Selbst große politische Neuanfänge knüpfen im Alltag fast immer an bestehende Sprache, Orte und Erfahrungen an.",
				chips: [
					[
						c("earth", "Alte Römerorte", "Regensburg & Passau"),
						c("sun", "Kontinuität", "Neues wächst aus Altem"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Drei Wurzeln des Frankenreichs",
				"Ordne jede Spur der passenden Tradition zu.",
				[
					["ger", "Germanisch", "land"],
					["rom", "Römisch", "fire"],
					["chr", "Christlich", "law"],
				],
				[
					["Treueschwur zwischen König und Gefolgschaft.", "ger", "Personenbezogene Bindung prägte das frühe Königtum."],
					["Reisekönigtum ohne feste Hauptstadt.", "ger", "Persönliche Anwesenheit sicherte Treue."],
					["Latein für Urkunden, Gesetze und Briefe.", "rom", "Das römische Spracherbe hielt die Verwaltung zusammen."],
					["Gepflasterte Fernstraßen und alte Bischofsstädte.", "rom", "Viele Städte standen direkt auf römischem Grund."],
					["Chlodwigs Taufe um 500 und Bündnis mit Bischöfen.", "chr", "Verband fränkische Führung und Bevölkerung."],
					["Klöster kopieren Bücher und bilden Schreiber aus.", "chr", "Mönche retteten Wissen durch unsichere Zeiten."],
				],
				"Stark! Du erkennst alle drei Säulen des Frankenreichs.",
			),
			spot(
				"Die drei Traditionen im Bild zeigen",
				"Tippe im dreigeteilten Schaubild jeweils das passende Feld an!",
				"0",
				[
					["ger", 131, 240, "germanisch", 95],
					["rom", 400, 240, "römisch", 95],
					["chr", 669, 240, "christlich", 95],
				],
				[
					["Welcher Bereich zeigt das römische Rechts- und Spracherbe (LEX & Münzen)?", "rom", "Schau in das mittlere Feld mit Schriftrolle und Münze."],
					["Welcher Bereich zeigt Kirche und Mönch für Bildung und Glauben?", "chr", "Schau ganz rechts ins blaue Feld."],
					["Welcher Bereich zeigt den persönlichen Treueschwur der Gefolgschaft zum König?", "ger", "Schau ganz links ins grüne Feld."],
				],
				"Genau getroffen! Alle drei Wurzeln griffen ineinander.",
				strands,
			),
			talk(
				"Vor der Taufe um 500",
				"Ein Bischof fragt König Chlodwig nach seinen Beweggründen – antworte klug!",
				"pope",
				"clovis",
				[
					[
						"König Chlodwig, warum möchtest du dich samt deinen Gefolgsleuten katholisch taufen lassen?",
						[
							["So teilen meine Franken den Glauben der gallorömischen Bevölkerung – wir wachsen zu einem stabilen Reich zusammen.", "Klug erkannt! Religion und Politik stärkten einander.", true],
							["Weil ich alle lateinischen Bücher und römischen Städte sofort zerstören will.", "Im Gegenteil: Chlodwig arbeitete eng mit Bischöfen und Städten zusammen."],
							["Weil ich die Macht sofort dem Kaiser in Ägypten schenken möchte.", "Chlodwig baute ein eigenes starkes Frankenreich auf."],
						],
					],
					[
						"Und wie verwaltest du die alten Städte und Gesetze in Gallien weiter?",
						[
							["Wir nutzen weiter Latein, römische Straßen und die Hilfe gebildeter Bischöfe.", "Genau diese Kontinuität machte das Frankenreich so langlebig!", true],
							["Wir schaffen jede Schrift wieder ab und regieren nur noch über Rauchzeichen.", "Ohne lateinische Urkunden hätte das Großreich nicht funktioniert."],
							["Wir verlegen das Frankenreich komplett in die Wüste Arabiens.", "Das Kernland blieb zwischen Rhein und Gallien."],
						],
					],
				],
				"Dann stehen die Bischöfe und Städte an deiner Seite, König Chlodwig!",
				"Überzeugend verhandelt!",
			),
		],
		tip: "Zähle alle drei kulturellen Wurzeln zusammen: Krieger, Latein und Kirche.",
		slips: [
			"Pharaonenreligion und persische Seefahrt gehören in die frühe Antike.",
			"Die Franken verboten Latein nicht – sie nutzten es für Urkunden und Gesetze.",
		],
		practice: [
			choice(
				"p1",
				"Welchen großen Vorteil brachte König *Chlodwig* seine katholische Taufe *um 500*?",
				"Er gewann das Vertrauen der Bischöfe und der romanischen Bevölkerung.",
				[
					["Er erhielt dadurch sofort das Amt des römischen Kaisers in Konstantinopel.", "Der Kaiser in Konstantinopel blieb unabhängig."],
					["Alle seine Krieger mussten fortan keine Waffen mehr tragen.", "Die Franken blieben militärisch stark und bauten ihr Reich weiter aus."],
				],
				"Durch den gemeinsamen Glauben verschmolzen Franken und Einheimische in Gallien viel leichter als in anderen germanischen Reichen.",
				"Überlege, welchen Glauben die Mehrheit in Gallien bereits hatte.",
			),
			tap(
				"p2",
				"Welche zwei Elemente übernahmen die Franken aus der *römischen* Tradition?",
				[
					"Latein als Schrift-, Rechts- und Urkundensprache",
					"gepflasterte Fernstraßen und alte Bischofsstädte",
					"das ägyptische Pyramidengrab für ihre Könige",
					"die athenische Abstimmung auf der Pnyx",
				],
				[0, 1],
				"Straßen, Städte und lateinische Schrift gaben dem neuen Königreich praktischen Halt.",
				"Wähle echte römische Überreste in Gallien und am Rhein.",
			),
			choice(
				"p3",
				"Warum überdauerte das *Frankenreich* im Gegensatz zu kurzlebigen Reichen wie dem Vandalenreich?",
				"Die Franken erweiterten ihr Stammland langsam und verschmolzen mit den Einheimischen.",
				[
					["Weil die Franken niemals mit anderen Gruppen in Kontakt kamen.", "Gerade ihre Verbindung dreier Kulturen machte sie stark."],
					["Weil das Frankenreich nur aus einer einzigen kleinen Insel bestand.", "Es erstreckte sich bald vom Rhein über weite Teile Galliens."],
				],
				"Statt als winzige abgehobene Minderheit weit weg von der Heimat zu herrschen, verbanden die Franken Altes und Neues.",
				"Schau auf die langsame Ausbreitung auf Chlodwigs Karte.",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum spielten *Klöster* im Frankenreich eine so zentrale Rolle für die europäische Kultur?",
				"Mönche kopierten lateinische Bücher und bildeten Schreiber aus.",
				[
					["Weil dort die einzigen Handelsschiffe für den Weg nach Indien gebaut wurden.", "Klöster waren Zentren von Gebet, Bildung und Buchpflege."],
					["Weil Klöster das Lesen und Schreiben für alle Menschen streng verboten.", "Ohne Klosterschulen wären viele antike Texte verloren gegangen."],
				],
				"In Schreibstuben (Skriptorien) retteten Mönche antike und christliche Schriften über unruhige Jahrhunderte hinweg.",
				"Denk an die Frage, wer im Frühmittelalter lesen und schreiben konnte.",
			),
			choice(
				"b2",
				"Welches Beispiel aus dem eigenen Leben zeigt wie das Frankenreich um 500, dass Neuanfang und *Kontinuität* zusammengehören?",
				"Beim Schulwechsel gibt es neue Fächer, doch Sprache, Freunde und Grundwissen bleiben.",
				[
					["Wenn man umzieht, verlernt man sofort seine Muttersprache und vergisst seinen Namen.", "Im echten Leben wie in der Geschichte nimmt man vieles aus dem Alten mit."],
					["Ein neuer Tag beginnt immer damit, dass alle Straßen neu gebaut werden müssen.", "Bestehende Wege und Regeln werden weiter genutzt."],
				],
				"Weder im Alltag noch in der Geschichte fängt ein neuer Abschnitt ganz von vorn an.",
				"Was bleibt dir bei einem großen Wechsel trotzdem erhalten?",
			),
		],
		jobs: [
			"Erkläre, warum Chlodwigs Taufe um 500 und die Verbindung dreier Traditionen das Frankenreich stabil machten.",
			"Ziehe einen Vergleich zwischen einem Neuanfang in deinem eigenen Leben und dem Frankenreich um 500.",
		],
		starts: [
			"Durch seine katholische Taufe um 500 gewann König Chlodwig …",
			"Das Frankenreich verband drei Traditionen miteinander, nämlich …",
		],
		topic: "Reichsbildung der Franken um 500: Chlodwig und drei Traditionen",
		note: "Germanisch, römisch, christlich – diese Verbindung trug das Frankenreich.",
	},

	/* ---------- 6.4 800: Karl der Große & Kaisertum ---------- */
	{
		id: "gg6-karl-der-grosse-kaisertum",
		span: [768, 814],
		picture: coronation,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "papst",
					x: 500,
					y: 270,
					r: 58,
					label: "Papst Leo III.",
					ask: "Wer setzt dem Frankenkönig am 25. Dezember 800 die Krone auf?",
					answer: "*Papst Leo III.* in der Peterskirche zu Rom – ein enges Bündnis von Kaisertum und Kirche!",
				},
				{
					id: "krone",
					x: 366,
					y: 178,
					r: 46,
					label: "Kaiserkrone",
					ask: "Was erneuert diese Krönung im Westen nach über 300 Jahren?",
					answer: "Das *westliche Kaisertum* – bewusst in Anknüpfung an das antike Rom!",
				},
				{
					id: "karl",
					x: 345,
					y: 315,
					r: 58,
					label: "Karl der Große",
					ask: "Wer kniet hier vor dem Altar?",
					answer: "*Karl der Große* (Frankenkönig ab 768) – nun auch *Kaiser* des Frankenreichs.",
				},
				{
					id: "franken",
					x: 108,
					y: 295,
					r: 68,
					label: "Fränkische Krieger links",
					ask: "Wer steht links im Kirchenschiff?",
					answer: "*Fränkische Krieger* und Gefolgsleute – das militärische Rückgrat seines Großreichs.",
				},
				{
					id: "roemer",
					x: 706,
					y: 295,
					r: 68,
					label: "Römer rechts",
					ask: "Wer jubelt rechts in der Kirche mit?",
					answer: "*Römische Bürgerinnen und Bürger* – Rom bleibt der symbolische Ort der Kaiserkrönung.",
				},
			],
		},
		finalLook: "papst krone karl franken roemer",
		hook: "Weihnachten *800* in Rom! Tippe die fünf Personen und Zeichen bei *Karls Kaiserkrönung* an.",
		found: "*Karl der Große* knüpfte *800* an das *römische Kaisertum* an – verband es aber neu mit *Christentum* und *Reisekönigtum*.",
		pieces: [
			{
				title: "Reisekönigtum, Pfalzen und Verwaltung",
				picture: charlesMap,
				look: "pfalz",
				text: "Karls Großreich reichte von den Pyrenäen bis an Elbe, Donau und Italien. Anders als Rom hatte es keine feste Hauptstadt mit riesigem Beamtenapparat: Karl regierte als *Reisekönig* über *Pfalzen* wie *Aachen*, Ingelheim und *Regensburg*; *Grafen* und *Königsboten* verwalteten die Regionen.",
				chips: [
					[
						c("earth", "Reisekönigtum", "Pfalzen: Aachen, Regensburg"),
						c("people", "Verwaltung", "Grafen & Königsboten"),
					],
				],
			},
			{
				title: "800: Kaiserkrönung – Kontinuität und Wandel zu Augustus",
				picture: twoEmperors,
				look: "q3",
				text: "Am *25. Dezember 800* krönte *Papst Leo III.* Karl in Rom zum *Kaiser*. *Kontinuität* zu Augustus: hoher römischer Kaisertitel, Krönung in Rom, Friedensanspruch und Latein. *Wandel*: Reisekönigtum statt Hauptstadt, persönliche Treue statt Beamtenstaat und enger Bund mit dem *Papst*.",
				chips: [
					[
						c("sun", "Kontinuität", "Kaisertitel, Rom, Latein"),
						c("law", "Wandel", "Pfalzen & Papst-Bündnis"),
					],
				],
			},
			{
				title: "Bildungsreform und Karolingische Minuskel",
				picture: abbey,
				look: "0",
				text: "Karl förderte Klosterschulen, damit Gesetze und Texte überall verstanden wurden. Seine Gelehrten entwickelten eine klare, einheitliche Schrift mit Kleinbuchstaben – die *Karolingische Minuskel*, das direkte Vorbild unserer heutigen Druck- und Schreibschrift!",
				chips: [
					[
						c("law", "Klosterschulen", "Bildung im ganzen Reich"),
						c("earth", "Minuskel", "Vorbild unserer Kleinbuchstaben"),
					],
				],
			},
		],
		rounds: [
			tune(
				"Vergleichslabor: Augustus und Karl der Große",
				"Schalte alle vier Vergleichskategorien durch und entdecke Kontinuität und Wandel!",
				[
					{ id: "q", label: "Kategorie", stops: ["Macht & Verwaltung", "Regierungsort", "Religion", "Krönung & Titel"] },
				],
				[0],
				([q]) =>
					q === 0
						? "Wandel: Augustus stützte sich auf besoldete Legionen und Steuern; Karl auf Treue seiner Gefolgsleute und Grafen."
						: q === 1
							? "Wandel: Augustus regierte von der Hauptstadt Rom aus; Karl reiste zwischen Pfalzen wie Aachen und Regensburg."
							: q === 2
								? "Wandel: Augustus pflegte römische Staatskulte; Karl regierte als christlicher Schutz-Kaiser der Kirche."
								: "Kontinuität und Wandel: Beide tragen den römischen Kaisertitel – doch Karl empfängt die Krone vom Papst!",
				[
					[
						"Prüfe den Vergleich beim Regierungsort (feste Hauptstadt vs. Reisekönigtum).",
						([q]) => q === 1,
						"Wähle die Kategorie „Regierungsort“.",
					],
					[
						"Schau dir dann den Unterschied bei Krönung und Titel an.",
						([q]) => q === 3,
						"Wähle „Krönung & Titel“.",
					],
				],
				"Spitze! Mit festen Kategorien gelingt jeder historische Vergleich.",
				{
					picture: twoEmperors,
					look: ([q]) => `q${q}`,
				},
			),
			place(
				"boxes",
				"Kontinuität oder mittelalterlicher Wandel?",
				"Ordne jedes Merkmal von Karls Kaisertum richtig ein.",
				[
					["kont", "Kontinuität (römische Tradition)", "sun"],
					["wand", "Wandel (neues Mittelalter)", "law"],
				],
				[
					["Erneuerung des römischen Kaisertitels und Krönung in Rom.", "kont", "Knüpfte bewusst an das Ansehen des Imperium Romanum an."],
					["Latein als gemeinsame Schrift-, Rechts- und Bildungssprache.", "kont", "Schuf eine Brücke zur antiken Überlieferung."],
					["Anspruch auf Frieden, Recht und Schutz der Reichsgrenzen.", "kont", "Ähnelte der Pax Romana in neuer christlicher Form."],
					["Reisekönigtum über Pfalzen wie Aachen und Regensburg.", "wand", "Keine feste Hauptstadt wie das antike Rom."],
					["Enge Verknüpfung von Kaiseramt und christlichem Papsttum.", "wand", "Der Kaiser verstand sich als Beschützer der Christenheit."],
					["Grafen und Königsboten verwalten statt bezahlter Stadtbeamter.", "wand", "Persönliche Treue ersetzte den antiken Steuerstaat."],
				],
				"Genau getroffen! Kontinuität und Wandel sind klar geschieden.",
			),
			mark(
				"text",
				"Reaktion in Byzanz im Jahr 800",
				"In Byzanz gab es schon einen Kaiserthron. Tippe die zwei *plausiblen Folgen* an!",
				[
					["Byzanz beanspruchte den Kaisertitel allein und sah die Krönung als Anmaßung.", "Richtig: Nach alter Vorstellung sollte es nur einen einzigen Kaiser geben!", true],
					["Byzanz löste sich 800 freiwillig auf und übergab Konstantinopel dem Papst.", "Byzanz blieb jahrhundertelang ein eigenständiges Kaiserreich."],
					["Das Frankenreich trat selbstbewusst als neue Großmacht neben Byzanz.", "Genau: Westeuropa gewann ein eigenes politisches Gewicht.", true],
					["In Byzanz kannte niemand den Titel des römischen Kaisers.", "Gerade in Byzanz lebte die römische Kaisertradition ungebrochen fort."],
				],
				"Super in die Perspektive von Byzanz hineingedacht!",
			),
		],
		tip: "Vergleiche Rom mit Karls Pfalzen.",
		slips: [
			"Karl förderte christliche Kirchen und Klosterschulen ausdrücklich.",
			"Latein blieb zentrale Schrift- und Bildungssprache im Frankenreich.",
		],
		practice: [
			type(
				"p1",
				"In welchem Jahr wurde Karl der Große am Weihnachtstag in Rom zum Kaiser gekrönt? (Zahl mit „n. Chr.“ oder nur die Zahl)",
				["800", "800 n. Chr."],
				"Am 25. Dezember 800 krönte Papst Leo III. Karl den Großen in Rom zum Kaiser.",
				"Eine runde dreistellige Jahreszahl am Anfang des 9. Jahrhunderts.",
			),
			choice(
				"p2",
				"Was war die *Karolingische Minuskel*, die unter Karl dem Großen entwickelt wurde?",
				"eine klare, einheitliche Schrift mit Kleinbuchstaben",
				[
					["eine neue Goldmünze für den Handel mit Ägypten", "Die Minuskel war eine Schriftform aus den Klosterschulen."],
					["ein besonders kleines Reitpferd für Karls Königsboten", "Minuskel bezeichnet die Kleinbuchstaben-Schrift."],
				],
				"Dank dieser gut lesbaren Einheitsschrift konnten Urkunden und Bücher im ganzen Reich sicher gelesen werden – sie prägt unsere Schrift noch heute.",
				"Schau noch einmal in das Bild aus der Klosterschule!",
			),
			tap(
				"p3",
				"Welche zwei Punkte zeigen bei Karl dem Großen *Kontinuität* zur römischen Antike?",
				[
					"die bewusste Erneuerung des römischen Kaisertitels in Rom",
					"die Pflege von Latein als Urkunden- und Bildungssprache",
					"das mobile Reisekönigtum zwischen Pfalzen ohne Hauptstadt",
					"die Abschaffung aller Klöster und Schulen im Frankenreich",
				],
				[0, 1],
				"Kaisertitel, Krönungsort Rom und lateinische Schrift knüpften an die Antike an – das Reisekönigtum war dagegen neu.",
				"Trenne altes römisches Erbe von mittelalterlichen Neuerungen!",
			),
		],
		bonus: [
			choice(
				"b1",
				"Warum sorgte Karls Kaiserkrönung im Jahr 800 im Oströmischen Reich (*Byzanz*) für heftigen Streit?",
				"Byzanz beanspruchte den römischen Kaisertitel allein für sich.",
				[
					["Weil Byzanz selbst schon längst alle christlichen Kirchen geschlossen hatte.", "Byzanz war ein christlich-orthodoxes Kaiserreich."],
					["Weil Karl der Große sich in Athen statt in Rom hatte krönen lassen.", "Die Krönung fand in der Peterskirche in Rom statt."],
				],
				"Nach römischer Vorstellung durfte es eigentlich nur einen Kaiser geben – der neue Westkaiser stellte den oströmischen Alleinanspruch infrage.",
				"Versetze dich in die Lage der Herrscher in Konstantinopel.",
			),
			choice(
				"b2",
				"Wie viele Jahre lagen zwischen dem Ende des weströmischen Kaisertums (*476 n. Chr.*) und der Kaiserkrönung Karls des Großen (*800 n. Chr.*)?",
				"324 Jahre",
				[
					["424 Jahre", "Rechne 800 − 476 genau nach."],
					["224 Jahre", "Von 476 bis 800 sind es mehr als drei Jahrhunderte."],
				],
				"Nach 800 − 476 = 324 Jahren gab es im Westen Europas erstmals wieder einen Kaiser.",
				"Rechne 800 minus 476.",
			),
		],
		jobs: [
			"Vergleiche Augustus und Karl nach Regierungsort, Religion und Verwaltung.",
			"Erkläre, warum Karls Kaiserkrönung 800 in Byzanz für großen Streit sorgen konnte.",
		],
		starts: [
			"Wandel zeigt sich bei Karl dem Großen vor allem bei …",
			"Kontinuität zur Antike bleibt sichtbar an …",
		],
		topic: "Karl der Große, Kaiserkrönung 800, Reisekönigtum & Minuskel",
		note: "Pfalzen statt Hauptstadt, Papst statt Staatskult – und doch römischer Kaisertitel und Latein.",
	},

	/* ---------- 6.5 Epochengrenzen & Kontinuität ---------- */
	{
		id: "gg6-epochengrenzen-kontinuitaet",
		span: [395, 800],
		picture: epochDial,
		explore: {
			kind: "choose",
			options: [
				{
					text: "395: Teilung",
					say: "*395 n. Chr.*: Endgültige Teilung in *West-* und *Ostrom* – die Wege der beiden Reichshälften trennen sich.",
				},
				{
					text: "476: Westrom",
					say: "*476 n. Chr.*: Ende des weströmischen Kaisertums – doch *Byzanz* und viele Städte leben weiter.",
				},
				{
					text: "um 500: Franken",
					say: "*um 500*: Reichsbildung der *Franken* verbindet germanische, römische und christliche Traditionen.",
				},
				{
					text: "ab 632: Islam",
					say: "*ab 632*: Ausbreitung des *Islam* schafft endgültig die *Dreiteilung* der Mittelmeerwelt.",
				},
				{
					text: "800: Karl",
					say: "*800*: *Kaiserkrönung Karls des Großen* – neues christliches Großreich in West- und Mitteleuropa.",
				},
			],
		},
		finalLook: "5",
		hook: "Wann begann eigentlich das *Mittelalter*? Tippe alle fünf Daten auf der Zeitleiste an!",
		found: "*Epochengrenzen* sind Ordnungsbegriffe anhand *mehrerer Ereignisse* – in ihnen stehen *Wandel* und *Kontinuität* immer nebeneinander.",
		pieces: [
			{
				title: "Epochen sind Hilfsmittel der Nachgeborenen",
				look: "2",
				text: "Niemand wachte am Tag nach *476* auf und rief: „Hurra, heute beginnt das Mittelalter!“ Epochennamen wie *Antike* und *Mittelalter* wurden erst Jahrhunderte später erfunden, um die lange Geschichte übersichtlich zu gliedern.",
				chips: [
					[
						c("law", "Ordnungsbegriffe", "nachträglich gesetzt"),
						c("earth", "Kein Stichtag", "fließender Übergang"),
					],
				],
			},
			{
				title: "Fünf gute Gründe für mehrere Epochengrenzen",
				look: "4",
				text: "Politik, Religion und Kultur veränderten sich verschieden schnell. Darum nennen Historiker mehrere Marksteine: *395* (Reichsteilung), *476* (Ende Westkaisertum), *um 500* (Frankenreich), *ab 632* (Islam & Dreiteilung) und *800* (Karl der Große).",
				chips: [
					[
						c("fire", "Politik", "395 · 476 · 500 · 800"),
						c("land", "Religion & Raum", "313/380 · ab 632"),
					],
				],
			},
			{
				title: "Kontinuität neben dem Wandel",
				picture: remains,
				look: "kirche sprache land",
				text: "Selbst bei großen Umbrüchen begann die Geschichte nie ganz von vorn: Römerstraßen und Städte wie *Regensburg*, *Augsburg*, Trier und Köln blieben besiedelt, das *Christentum* wuchs, *Byzanz* bestand fort und *Latein* blieb jahrhundertelang Sprache der Bildung und des Rechts.",
				chips: [
					[
						c("sun", "Städte & Straßen", "Augsburg, Regensburg, Köln"),
						c("law", "Sprache & Kirche", "Latein, Recht, Bischöfe"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Was nach 476 einfach weiterlebte",
				"Tippe im Bild alle drei großen Bereiche der *Kontinuität* an!",
				"kirche sprache land",
				[
					["kirche", 190, 260, "Kirche & Bischöfe", 82],
					["sprache", 424, 240, "Latein & Recht", 78],
					["land", 676, 265, "Landgüter & Bauern", 84],
				],
				[
					["Wo blieb die gemeinsame Schrift- und Rechtssprache der Antike erhalten?", "sprache", "Tippe in der Mitte auf Schriftrolle (LEX) und Buch."],
					["Welche Gemeinschaft hatte sich schon in der Spätantike gebildet und trug die neue Ordnung mit?", "kirche", "Schau links auf Kirche und Bischof."],
					["Wo arbeiteten viele Menschen im Alltag ganz ähnlich weiter wie zuvor?", "land", "Schau rechts auf das große Landgut und die Felder."],
				],
				"Stark entdeckt! Genau das nennt man Kontinuität.",
				remains,
			),
			place(
				"boxes",
				"Wandel oder Kontinuität am Übergang zum Mittelalter?",
				"Entscheide bei jedem Befund genau!",
				[
					["wand", "Veränderung (Wandel)", "fire"],
					["kont", "Fortbestehen (Kontinuität)", "land"],
				],
				[
					["Das Weströmische Reich zerfällt bis 476 in eigene Königreiche.", "wand", "Tiefer politischer Umbruch der Landkarte."],
					["Die Ausbreitung des Islam führt ab dem 7. Jh. zur Dreiteilung des Mittelmeers.", "wand", "Die antike Mittelmeer-Einheit zerbricht endgültig."],
					["Der politische Schwerpunkt im Westen wandert vom Mittelmeer nach Mitteleuropa (Aachen).", "wand", "Deutliche Verschiebung unter den Karolingern."],
					["Latein bleibt die gemeinsame Sprache für Kirche, Urkunden und Gelehrte.", "kont", "Bewahrte den kulturellen Zusammenhang."],
					["Römische Städte wie Regensburg, Augsburg, Köln und Paris bleiben bewohnt.", "kont", "Mauern, Brücken und Straßen wurden weiter genutzt."],
					["Bischöfe und Klosterschulen prägen das Frankenreich.", "kont", "Das spätantike Christentum wuchs ungebrochen weiter."],
				],
				"Hervorragend unterschieden!",
			),
			place(
				"steps",
				"Die fünf Epochenmarken richtig ordnen",
				"Bringe die fünf Schlüsseldaten zwischen Antike und Mittelalter in die richtige Zeitfolge!",
				[
					["d0", "395", "earth"],
					["d1", "476", "fire"],
					["d2", "um 500", "sun"],
					["d3", "ab 632", "land"],
					["d4", "800", "law"],
				],
				[
					["Endgültige Teilung in West- und Ostrom.", "d0", "Am Ende des 4. Jahrhunderts."],
					["Absetzung des letzten weströmischen Kaisers.", "d1", "Ende des 5. Jahrhunderts."],
					["Chlodwigs Taufe und Reichsbildung der Franken.", "d2", "Um die Wende zum 6. Jahrhundert."],
					["Rasche Ausbreitung des Islam rund ums Mittelmeer.", "d3", "Ab dem Tod Mohammeds im 7. Jahrhundert."],
					["Kaiserkrönung Karls des Großen in Rom.", "d4", "Weihnachten am Übergang zum 9. Jahrhundert."],
				],
				"Alle fünf Daten sitzen bombenfest!",
			),
		],
		tip: "Änderte sich alles gleichzeitig?",
		slips: [
			"Die genauen Jahre sind bekannt – sie zeigen nur verschiedene Bereiche des Wandels.",
			"Das Mittelalter begann nicht jedes Jahrhundert neu, sondern in einem langen Übergang.",
		],
		practice: [
			choice(
				"p1",
				"Was bedeutet der Fachbegriff *Kontinuität* beim Übergang von der Antike zum Mittelalter?",
				"Wichtige Elemente wie Sprache, Städte und Kirche bestehen fort.",
				[
					["Jede Spur einer früheren Epoche wird vollständig zerstört und vergessen.", "Das wäre ein totaler Abbruch – genau das Gegenteil von Kontinuität."],
					["Alle Menschen ziehen im selben Jahr aus Europa in einen anderen Erdteil.", "Kontinuität bezeichnet gerade das Weiterbestehen von Lebensformen und Traditionen."],
				],
				"Kontinuität heißt „Fortbestehen“ – in der Geschichte steht sie fast immer neben dem Wandel.",
				"Schau auf das Bild mit Kirche, Latein und Landgut!",
			),
			tap(
				"p2",
				"Welche zwei Befunde widerlegen das Vorurteil, nach 476 sei im Westen alles Römische ausgelöscht gewesen?",
				[
					"Römische Stadtkerne wie Regensburg, Augsburg und Köln blieben besiedelt.",
					"Latein blieb über Jahrhunderte Sprache von Kirche, Urkunden und Bildung.",
					"Kaiser Augustus regierte im Jahr 800 noch persönlich in Rom.",
					"Alle Römerstraßen wurden im Jahr 477 durch Eisenbahnen ersetzt.",
				],
				[0, 1],
				"Städte, Straßen, Recht, Kirche und Latein lebten im Frühmittelalter weiter.",
				"Wähle echte historische Fortentwicklungen aus.",
			),
			choice(
				"p3",
				"Welches Ereignis markiert das Schlüsseldatum *um 500* am Übergang zum Mittelalter?",
				"die Reichsbildung der Franken unter Chlodwig",
				[
					["die Entstehung der athenischen Demokratie unter Perikles", "Das war im 5. Jahrhundert vor Christi Geburt."],
					["die Zerstörung des Jerusalemer Tempels durch römische Legionen", "Die Tempelzerstörung geschah im Jahr 70 n. Chr."],
				],
				"Um 500 entstand mit Chlodwigs Taufe das Frankenreich aus germanischen, römischen und christlichen Wurzeln.",
				"Denk an die Lektion kurz vor Karl dem Großen!",
			),
		],
		bonus: [
			choice(
				"b1",
				"„Am 5. September 476 wachten die Menschen in Augsburg auf und wussten sofort: Ab heute leben wir im Mittelalter!“\nWarum ist dieser Satz historisch falsch?",
				"Der Alltag änderte sich schleichend, und Epochennamen gaben erst viel spätere Historiker.",
				[
					["Weil die Stadt Augsburg erst im Jahr 1800 gegründet wurde.", "Augsburg (Augusta Vindelicum) bestand schon seit der Zeit des Augustus."],
					["Weil das Mittelalter bereits im Jahr 753 v. Chr. begann.", "753 v. Chr. gilt als mythische Gründung Roms in der Antike."],
				],
				"Zeitgenossen erleben keine „Epochen-Umschaltung“ – Epochenbegriffe sind spätere Werkzeuge zum Ordnen der Vergangenheit.",
				"Wann wurden Begriffe wie „Antike“ und „Mittelalter“ überhaupt geprägt?",
			),
			choice(
				"b2",
				"Wie viele Jahre umfasst der gesamte Übergangszeitraum von der *Reichsteilung (395 n. Chr.)* bis zur *Kaiserkrönung Karls des Großen (800 n. Chr.)*?",
				"405 Jahre",
				[
					["305 Jahre", "Rechne 800 − 395 genau nach."],
					["505 Jahre", "Von 395 bis 800 sind es etwas mehr als vier Jahrhunderte."],
				],
				"800 − 395 = 405 Jahre: So lange dauerte der schrittweise Umbau von der spätantiken Welt ins frühmittelalterliche Europa!",
				"Rechne 800 minus 395.",
			),
		],
		jobs: [
			"Nenne drei Ereignisse für den Epochenübergang und ihre Bedeutung.",
			"Beurteile die Behauptung „Alles Römische war im Mittelalter ausgelöscht“ mit den Begriffen Kontinuität und Wandel.",
		],
		starts: [
			"Für den Übergang zum Mittelalter nennt man Daten wie …",
			"Neben dem Wandel zeigt sich Kontinuität an …",
		],
		topic: "Epochengrenzen (395, 476, 500, 632, 800), Kontinuität und Wandel",
		note: "Epochengrenzen sind Orientierungshilfen – Wandel steht immer neben Kontinuität.",
	},
];
