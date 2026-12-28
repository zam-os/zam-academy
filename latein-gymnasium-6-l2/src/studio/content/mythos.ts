// Stage 8 (Religion & Mythos — Capitōlium): 5 studio lessons (including ALOUD lesson 40).
import {
	heraklesAeneasScene,
	olympierScene,
	religionScene,
	trojaScene,
	unterweltScene,
} from "../scenes/mythos";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusType,
	c,
	mixer,
	place,
	reqChoice,
	talk,
} from "./make";

export const MYTHOS: StudioLesson[] = [
	/* ---------- 36. l6-religion-kult ---------- */
	{
		id: "l6-religion-kult",
		picture: religionScene,
		finalLook: "3",
		hook: "Warum stand der Opferaltar draußen, und weshalb blickt der Augur in den Himmel? Klick alle drei Stationen an!",
		found: "Römische Religion beruhte auf Vertrag und Kultformel (*dō ut dēs*): Opfer am Außenaltar vor der Tempelstreppe und Auspizien (Vogelflug) sicherten den Frieden mit den Göttern (*pāx deōrum*).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Außenaltar",
					say: "Der Opferaltar stand draußen vor der Tempelstreppe unter freiem Himmel — drinnen in der Cella wohnte das Kultbild des Gottes!",
				},
				{
					text: "~2. Auspizien",
					say: "Bevor ein Konsul ein Heer führte oder das Volk abstimmte, beobachteten Auguren den Vogelflug (*auspicia*)!",
				},
				{
					text: "~3. *dō ut dēs*",
					say: "Die Formel *dō ut dēs* („Ich gebe, damit du gibst“) fasst das gegenseitige Tauschverhältnis beim römischen Opfer zusammen.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "dō ut dēs & pāx deōrum",
				look: "3",
				text: "Die römische Religion war polytheistisch (viele Götter) und stark auf genau ausgeführte Kulthandlungen ausgerichtet. Die Formel *dō ut dēs* („Ich gebe, damit du gibst“) beschreibt ein Tauschverhältnis: Der Mensch opfert korrekt, damit der Gott hilft und die *pāx deōrum* (Friede mit den Göttern) erhalten bleibt.",
				chips: [
					[
						c("dat", "dō ut dēs", "Tauschverhältnis"),
						c("nom", "pāx deōrum", "Götterfriede"),
					],
				],
			},
			{
				kind: "text",
				title: "Tempel als Wohnung des Gottes, Altar draußen",
				look: "1",
				text: "Anders als moderne Kirchen war der römische Tempel kein Versammlungsraum für die Gemeinde: Innen in der Cella stand das Götterbild. Die Opfer und Gebete fanden draußen vor der Tempelstreppe am Altar unter freiem Himmel statt (*ante templum deīs dōna portant*).",
				chips: [
					[
						c("verb", "~Opferaltar", "draußen vor der Treppe"),
						c("nom", "~Cella", "Wohnung des Gottes"),
					],
				],
			},
			{
				kind: "text",
				title: "Auspizien, Orakel & Vergleich mit heute",
				look: "2",
				text: "Kein Feldherr zog ohne *auspicia* in den Krieg: Priester (*augurēs*) beobachteten Vögel und Vogelflug (*avēs spectant*) oder man befragte Orakel, ob die Götter zustimmten. Im Vergleich zu vielen heutigen Religionen stand weniger persönlicher Glaube als exakte Formeltreue im Vordergrund.",
				chips: [
					[
						c("nom", "augurēs", "Vogelschau"),
						c("abl", "~Polytheismus & Kult"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Römische Kultbegriffe ordnen",
				"Ordne jede Erklärung dem passenden Fachbegriff zu.",
				[
					["ausp", "Auspizien (Augur)", "nom"],
					["alt", "Tempel & Außenaltar", "verb"],
					["do", "dō ut dēs", "dat"],
				],
				[
					["~Beobachtung von Vögeln / Vogelflug", "ausp", "Auguren deuteten Flug und Geschrei der Vögel."],
					["~Opfer unter freiem Himmel vor der Treppe", "alt", "Geopfert wurde draußen am Außenaltar."],
					["~Cella als Wohnung des Götterbilds", "alt", "Der Tempelinnenraum gehörte der Gottheit."],
					["~Korrektes Opfer gegen göttliche Hilfe", "do", "dō ut dēs = gegenseitiges Tauschverhältnis."],
				],
				"Auspizien, Tempelbau und dō ut dēs sitzen!",
			),
			talk(
				"Gespräch mit dem Auguren",
				"Beantworte beide Fragen zur römischen Religion.",
				"augur",
				"iulia",
				[
					[
						"Warum wartet der Konsul mit seinem Heer, bis ich die *auspicia* eingeholt habe?",
						[
							[
								"~Er will sicherstellen, dass die Götter zustimmen (pāx deōrum) und der Feldzug unter guten Zeichen beginnt.",
								"Genau — ohne günstige Zeichen riskierte kein Feldherr eine Niederlage!",
								true,
							],
							[
								"~Weil er zuerst in der Cella ein Konzert hören möchte.",
								"In der Cella stand nur das Kultbild; es geht um die Zustimmung der Götter.",
							],
							[
								"~Weil Auguren die Gesetze im Senat allein beschlossen.",
								"Auguren deuteten göttliche Zeichen, Gesetze beschloss das Volk.",
							],
						],
					],
					[
						"Was unterscheidet die römische Religion deutlich von den großen monotheistischen Religionen heute?",
						[
							[
								"~Rom verehrte viele Götter (Polytheismus) und achtete vor allem auf wortgenaue Kulthandlungen (dō ut dēs).",
								"Klare und faire Unterscheidung beider Merkmale!",
								true,
							],
							[
								"~Die Römer kannten überhaupt keine Tempel und keine Priester.",
								"Rom hatte zahllose Tempel, Priesterschaften und feste Kulttage.",
							],
							[
								"~In Rom durfte nur ein einziger Gott verehrt werden.",
								"Römische Religion war ausgesprochen polytheistisch.",
							],
						],
					],
				],
				"Die Vögel fliegen günstig — du hast das Kultprinzip genau erfasst!",
				"Tempel, Opfer und Auspizien sitzen!",
			),
			mixer(
				"Kultsatz übersetzen",
				"Übersetze *Sī signa bona sunt, cīvēs ante templum deīs dōna portant et vōta solvunt*.",
				null,
				[
					[
						"Wenn ",
						[
							["~die Zeichen gut sind,", "signa bona sunt.", true],
							["~die Schiffe schnell sind,", "signa = Zeichen."],
							["~die Mauern hoch sind,", "bona = gut."],
						],
						" ",
					],
					[
						"bringen die Bürger ",
						[
							["~vor dem Tempel den Göttern Geschenke", "ante templum + deīs (Dat.) + dōna.", true],
							["~im Tempel den Feinden Waffen", "ante templum = vor dem Tempel; deīs = den Göttern."],
							["~hinter dem Fluss dem König Gold", "dōna = Gaben/Geschenke."],
						],
						" ",
					],
					[
						"und ",
						[
							["~lösen Gelübde ein.", "vōta solvunt = sie lösen Gelübde ein.", true],
							["~zerstören den Altar.", "solvere vōta heißt ein Versprechen (Gelübde) erfüllen."],
							["~vergessen den Kult.", "vōta = Gelübde."],
						],
						"",
					],
				],
				"Sauber übersetzt: Wenn die Zeichen gut sind, bringen die Bürger vor dem Tempel den Göttern Geschenke und lösen Gelübde ein!",
			),
		],
		tips: [
			"*dō* = ich gebe, *ut dēs* = damit du gibst.",
			"Im Materialtext heißt es: *augurēs avēs spectant*.",
			"Achte auf das Bild: Das Opferfeuer brennt im Freien vor der Treppe.",
		],
		slips: [
			"Römische Opfer fanden öffentlich unter freiem Himmel statt, nicht heimlich.",
			"Die römische Religion verehrte viele Götter (Polytheismus).",
		],
		extra: reqChoice(
			"p3",
			"Wo standen die Opferaltäre der römischen Tempel?",
			"~Draußen vor der Tempelstreppe unter freiem Himmel",
			[
				["~Tief in einem verschlossenen Keller unter der Cella", "Die Gemeinde versammelte sich im Freien vor dem Tempel."],
				["~Auf dem Dachfirst neben den Dachziegeln", "Der Altar stand auf dem Vorplatz vor der Treppe."],
			],
			"Der Opferaltar stand draußen vor der Tempelstreppe; die Cella innen beherbergte das Kultbild.",
			"Schau noch einmal auf das Bild der Lektion: Wo brennt das Opferfeuer?",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welches lateinische Wort steckt im Fremdwort „Auspizien“ (wie in „unter guten Auspizien stehen“)?",
				"~*avis* (Vogel) + *specere* (schauen) = Vogelschau",
				[
					["~*aqua* (Wasser) + *dūcere* (führen)", "Das ist der Ursprung von Aquädukt."],
					["~*annus* (Jahr) + *numerus* (Zahl)", "Auspizien haben nichts mit Jahreszahlen zu tun."],
				],
				"*auspicia* kommt von *avis* (Vogel) + *specere* (schauen) — heute noch im Ausdruck „unter guten Auspizien“!",
			),
			bonusType(
				"b2",
				"Wie heißt die lateinische Wendung für den „Frieden mit den Göttern“ (*___ deōrum*)?",
				["pax", "pāx", "pax deorum", "pāx deōrum"],
				"Ziel aller Opfer und Auspizien war die *pāx deōrum* (der Friede mit den Göttern).",
				"Das erste Wort bedeutet „Friede“ (3 Buchstaben).",
			),
		],
		again: "Text zu Religion & Kult öffnen",
		jobs: [
			"Übersetze den Text und erkläre, warum kein Feldherr ohne Auspizien losmarschieren wollte",
			"Vergleiche zwei Merkmale römischer Religion (Polytheismus, Formeltreue) mit Religionen heute",
		],
		starts: [
			"~Bevor der Konsul das Heer führt, …",
			"~Anders als heutige monotheistische Religionen …",
		],
		topic: "Religion, Kult & Auspizien",
		card: ["Augurēs avēs spectant et auspicia capiunt.", "Die Auguren beobachten die Vögel und holen die Auspizien ein."],
	},

	/* ---------- 37. l6-olympier ---------- */
	{
		id: "l6-olympier",
		picture: olympierScene,
		finalLook: "3",
		hook: "Zwölf Götter auf dem Olymp — aber jeder trägt in Griechenland und Rom einen anderen Namen! Klick alle vier Karten an.",
		found: "Die zwölf Olympier (gr. ↔ röm.): Zeus/Iuppiter, Hera/Iūnō, Poseidon/Neptūnus, Hestia/Vesta, Athene/Minerva, Apollon/Apollō, Artemis/Diāna, Demeter/Cerēs, Ares/Mārs, Aphrodite/Venus, Hermes/Mercurius, Hephaistos/Vulcānus (Hades/Plūtō herrscht über die Unterwelt).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~*Iuppiter* / Zeus",
					say: "*Iuppiter* (gr. Zeus) ist Vater der Götter und trägt den Blitz (*fulmen*) — nach ihm heißt der größte Planet Jupiter!",
				},
				{
					text: "~*Neptūnus* / Poseidon",
					say: "*Neptūnus* (gr. Poseidon) gebietet mit dem Dreizack über das Meer (*marī imperat*) — und gab dem Planeten Neptun seinen Namen!",
				},
				{
					text: "~*Minerva* / Athene",
					say: "*Minerva* (gr. Athene) ist Göttin der Weisheit und Kunstfertigkeit (*sapientiam amat*) mit dem Tierzeichen Eule.",
				},
				{
					text: "~*Cerēs* / Demeter",
					say: "*Cerēs* (gr. Demeter) schützt Ackerbau, Getreide und Fruchtbarkeit — daher kommt unser Wort „Cerealien“!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Herrscher, Meer, Herd & Weisheit",
				look: "1",
				text: "Lerne die wichtigsten Paare (griechisch ↔ römisch): Zeus ↔ *Iuppiter* (Blitz, Göttervater), Hera ↔ *Iūnō* (Ehe, Göttermutter), Poseidon ↔ *Neptūnus* (Dreizack, Meer), Hestia ↔ *Vesta* (Herdfeuer), Athene ↔ *Minerva* (Weisheit, Kunstfertigkeit, Eule), Apollon ↔ *Apollō* (Musik, Licht, Orakel).",
				chips: [
					[
						c("nom", "~Zeus ↔ *Iuppiter*"),
						c("abl", "~Poseidon ↔ *Neptūnus*"),
						c("dat", "~Athene ↔ *Minerva*"),
					],
				],
			},
			{
				kind: "text",
				title: "Jagd, Ackerbau, Krieg, Liebe, Bote & Schmied",
				look: "4",
				text: "Die weiteren sechs Olympier: Artemis ↔ *Diāna* (Jagd, Mond), Demeter ↔ *Cerēs* (Ackerbau, Getreide, Fruchtbarkeit — daher „Cerealien“!), Ares ↔ *Mārs* (Krieg), Aphrodite ↔ *Venus* (Liebe, Schönheit), Hermes ↔ *Mercurius* (Götterbote, Handel), Hephaistos ↔ *Vulcānus* (Feuer, Schmiedekunst). Hades ↔ *Plūtō* gehört in die Unterwelt, nicht zu den zwölf Olympiern!",
				chips: [
					[
						c("acc", "~Demeter ↔ *Cerēs*"),
						c("verb", "~Ares ↔ *Mārs*"),
						c("nom", "~Hermes ↔ *Mercurius*"),
					],
				],
			},
			{
				kind: "text",
				title: "Götternamen im heutigen Alltag",
				look: "3",
				text: "Die römischen Götternamen begegnen dir heute überall: am Himmel als Planeten (*Merkur, Venus, Mars, Jupiter, Neptun*), im Kalender (März nach *Mārs*, Juni nach *Iūnō*), in Wörtern wie „Vulkan“ (*Vulcānus*), „Cerealien“ (*Cerēs*) oder im französischen „mercredi“ (*Mercurius*).",
				chips: [
					[
						c("nom", "~Planeten: Mars, Venus"),
						c("gen", "~Cerealien ← *Cerēs*"),
						c("verb", "~Vulkan ← *Vulcānus*"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Griechisch ↔ Römisch verbinden",
				"Ordne jeden griechischen Gott dem passenden römischen Paar zu.",
				[
					["min", "Minerva (Weisheit)", "dat"],
					["cer", "Cerēs (Ackerbau)", "acc"],
					["mer", "Mercurius (Bote)", "nom"],
				],
				[
					["~Athene (Eule)", "min", "Athene entspricht der römischen Minerva."],
					["~Demeter (Getreide)", "cer", "Demeter entspricht der römischen Cerēs."],
					["~Hermes (Flügelschuhe)", "mer", "Hermes entspricht dem römischen Mercurius."],
					["~Wortspur: Cerealien", "cer", "Cerealien geht auf Cerēs zurück."],
				],
				"Athene/Minerva, Demeter/Cerēs und Hermes/Mercurius sitzen!",
			),
			place(
				"boxes",
				"Olympier oder Unterwelt?",
				"Sortiere die vier Gottheiten nach ihrem Zuständigkeitsbereich.",
				[
					["meer", "Himmel & Meer", "nom"],
					["krieg", "Krieg & Feuer", "verb"],
					["unt", "Unterwelt (kein Olympier)", "abl"],
				],
				[
					["~*Iuppiter* (Blitz)", "meer", "Göttervater im Himmel (gr. Zeus)."],
					["~*Neptūnus* (Dreizack)", "meer", "Herrscher des Meeres (gr. Poseidon)."],
					["~*Mārs* & *Vulcānus*", "krieg", "Krieg (gr. Ares) und Schmiedefeuer (gr. Hephaistos)."],
					["~*Plūtō* (gr. Hades)", "unt", "Herrscher der Unterwelt — zählt nicht zu den 12 Olympiern."],
				],
				"Alle Bereiche und der Unterschied zur Unterwelt sitzen!",
			),
			mixer(
				"Götter-Steckbrief übersetzen",
				"Übersetze *Iuppiter, pater deōrum, fulmen tenet; Mercurius nūntius deōrum celeriter volat*.",
				null,
				[
					[
						"Jupiter, der Vater der Götter, ",
						[
							["~hält den Blitz;", "fulmen tenet.", true],
							["~baut ein Schiff;", "fulmen = Blitz."],
							["~bewacht die Unterwelt;", "Das tut Plūtō / Cerberus."],
						],
						" ",
					],
					[
						"Merkur, ",
						[
							["~der Bote der Götter, fliegt schnell.", "nūntius deōrum celeriter volat.", true],
							["~der Gott des Meeres, schwimmt langsam.", "nūntius = Bote, celeriter = schnell, volat = fliegt."],
							["~die Göttin des Getreides, schläft lange.", "Mercurius ist der Götterbote."],
						],
						"",
					],
				],
				"Sauber übersetzt — beide Götter mit ihren Attributen!",
			),
		],
		tips: [
			"Weisheit (*sapientia*) und Eule gehören zur römischen Göttin M…",
			"Nach dem schnellen Götterboten heißt auch der sonnennächste Planet.",
			"Der griechische Meeresgott mit dem Dreizack beginnt mit P.",
		],
		slips: [
			"*Diāna* entspricht Artemis (Göttin der Jagd).",
			"*Iūnō* entspricht Hera (Göttermutter und Ehe).",
		],
		extra: reqChoice(
			"p3",
			"Für welche Bereiche war *Cerēs* (griechisch Demeter) zuständig?",
			"~Für Ackerbau, Getreide und Fruchtbarkeit (daher „Cerealien“)",
			[
				["~Für Krieg und Waffenschmiede", "Das sind Mārs (Krieg) und Vulcānus (Schmied)."],
				["~Für Jagd, Wald und Mond", "Das ist Diāna (griechisch Artemis)."],
			],
			"*Cerēs* (gr. Demeter) schützte Ackerbau, Ernte und Getreide — bis heute hörbar in „Cerealien“.",
			"Achte auf den Anklang an das Wort „Cerealien“ beim Frühstück!",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welches Götterpaar zählt NICHT zu den zwölf Olympiern, weil es über die Unterwelt herrscht?",
				"~Plūtō / Hades",
				[
					["~Vulcānus / Hephaistos", "Vulcānus (Schmiedegott) zählt zu den zwölf Olympiern."],
					["~Diāna / Artemis", "Diāna (Göttin der Jagd) zählt zu den zwölf Olympiern."],
				],
				"*Plūtō* (griechisch Hades) herrscht über das Totenreich, nicht auf dem Olymp.",
			),
			bonusType(
				"b2",
				"Wie heißt die römische Göttin der Liebe und Schönheit (griechisch Aphrodite), nach der auch ein Planet benannt ist?",
				["venus"],
				"*Venus* (griechisch Aphrodite) ist die Göttin der Liebe — und Mutter des Aeneas!",
				"Ein bekannter Nachbarplanet der Erde trägt ihren Namen.",
			),
		],
		again: "Text über die Olympier öffnen",
		jobs: [
			"Übersetze den Text und ordne jedem der fünf Götter den griechischen Namen und ein Attribut zu",
			"Nenne zwei Beispiele, wie Götternamen heute in Astronomie, Kalender oder Sprache vorkommen",
		],
		starts: [
			"~Jupiter (griechisch Zeus) hält …",
			"~Im heutigen Alltag begegnen uns die Olympier in …",
		],
		topic: "Die zwölf Olympier",
		card: ["Minerva sapientiam amat, Mārs bella gerit.", "Minerva liebt die Weisheit, Mars führt Kriege."],
	},

	/* ---------- 38. l6-tod-unterwelt ---------- */
	{
		id: "l6-tod-unterwelt",
		picture: unterweltScene,
		finalLook: "3",
		hook: "Warum legte man Verstorbenen eine kleine Münze in den Mund? Klick die drei Stationen am Fluss Styx an!",
		found: "Nach einer würdigen Bestattung (pietās) bezahlten die Seelen den Fährmann Charōn mit einer Münze (Obolus) für die Überfahrt über den Styx, passierten Cerberus und gelangten nach dem Totengericht in den Tartarus (Strafe) oder ins Elysium (Frieden).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Obolus & Charōn",
					say: "Die Münze (Obolus) diente als Fährlohn für *Charōn*, der die Seelen der Bestatteten über den Fluss *Styx* setzte!",
				},
				{
					text: "~2. Cerberus",
					say: "Am Tor der Unterwelt wachte der dreiköpfige Hund *Cerberus* (*tribus capitibus portam custōdit*), damit kein Toter floh.",
				},
				{
					text: "~3. Tartarus & Elysium",
					say: "Nach dem Totengericht kamen Frevler zur Strafe in den *Tartarus* (z. B. Sisyphus, Tantalus), Gerechte aber in den Frieden des *Elysiums*!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Bestattung als pietās & der Obolus für Charōn",
				look: "1",
				text: "Eine sorgfältige Bestattung galt in Griechenland und Rom als heilige Pflicht (*pietās*): Ohne sie fanden die Seelen (*umbrae mortuōrum*) keine Ruhe. Man gab den Toten eine Münze (Obolus) als Fährlohn für den Fährmann *Charōn* mit, der sie im Boot über den Unterweltsfluss *Styx* übersetzte.",
				chips: [
					[
						c("nom", "~Obolus", "Fährlohn-Münze"),
						c("abl", "~Charōn & Styx", "Überfahrt"),
					],
				],
			},
			{
				kind: "text",
				title: "Cerberus & das Totengericht",
				look: "2",
				text: "Am Eingang der Unterwelt bewachte der dreiköpfige Höllenhund *Cerberus* das Tor (*Cerberus tribus capitibus portam custōdit*). Danach prüften Totenrichter das bisherige Leben jedes Menschen.",
				chips: [
					[
						c("verb", "Cerberus", "3 Köpfe"),
						c("dat", "~Totengericht", "Urteil"),
					],
				],
			},
			{
				kind: "text",
				title: "Tartarus (Strafe) vs. Elysium (Selige)",
				look: "3",
				text: "Die Gerechten und Guten ruhten friedlich im *Elysium* (*bonī autem in Ēlysiō quiēscunt*). Schwere Frevler kamen zur ewigen Strafe in den *Tartarus* — bekannte Büßer sind Sisyphus (rollt vergeblich einen Felsblock bergauf) und Tantalus (leidet mitten in Wasser und Früchten ewigen Hunger und Durst).",
				chips: [
					[
						c("verb", "~Tartarus", "Sisyphus & Tantalus"),
						c("gen", "~Elysium", "Ort der Seligen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Stationen der Unterwelt ordnen",
				"Ordne jeden Namen dem richtigen Bereich der antiken Unterwelt zu.",
				[
					["ueb", "Überfahrt & Eingang", "nom"],
					["tart", "Tartarus (Strafe)", "verb"],
					["ely", "Elysium (Frieden)", "gen"],
				],
				[
					["~Charōn & Obolus am Styx", "ueb", "Fährmann und Münze für die Überfahrt."],
					["~Cerberus mit drei Köpfen", "ueb", "Wachhund am Tor der Unterwelt."],
					["~Sisyphus & Tantalus", "tart", "Bekannte Büßer mit ewigen Strafen im Tartarus."],
					["~Ruheort der Gerechten", "ely", "Im Elysium ruhen die Guten in Frieden."],
				],
				"Der ganze Weg durch die antike Unterwelt sitzt!",
			),
			talk(
				"Fragen am Fluss Styx",
				"Beantworte beide Fragen von Quintus zur Unterwelt.",
				"quintus",
				"iulia",
				[
					[
						"Warum galt eine sorgfältige Bestattung den Römern als so strenge Pflicht (*pietās*)?",
						[
							[
								"~Nach antiker Vorstellung durften nur bestattete Seelen mit Charōn über den Styx und Ruhe finden.",
								"Unbestattete Seelen mussten nach dem Mythos ruhelos am Ufer umherirren.",
								true,
							],
							[
								"~Weil sonst der Vesuv ausbrach.",
								"Es ging um die Totenruhe und die Pflicht gegenüber den Verstorbenen.",
							],
							[
								"~Weil Verstorbene sonst Konsuln wurden.",
								"Es ging um religiöse Pflicht (pietās), nicht um politische Ämter.",
							],
						],
					],
					[
						"Was steckt heute noch hinter dem deutschen Ausdruck „Sisyphusarbeit“?",
						[
							[
								"~Eine endlose, mühevolle Arbeit, die nie fertig wird — wie Sisyphus’ immer wieder hinabrollender Fels.",
								"Genau — eine direkte Spur des Tartarus-Mythos in unserer Sprache!",
								true,
							],
							[
								"~Eine besonders leichte und kurze Aufgabe.",
								"Sisyphus musste den schweren Fels endlos bergauf wälzen.",
							],
							[
								"~Eine Schifffahrt über das Mittelmeer.",
								"Das wäre eher eine Odyssee; Sisyphus gehört in den Tartarus.",
							],
						],
					],
				],
				"Sogar „Sisyphusarbeit“ und „Tantalusqualen“ stammen aus dieser Lektion!",
				"Bestattung, Styx, Tartarus und Elysium sitzen!",
			),
			mixer(
				"Unterwelts-Satz übersetzen",
				"Übersetze *Cerberus tribus capitibus portam custōdit; bonī autem in Ēlysiō quiēscunt*.",
				null,
				[
					[
						"Cerberus bewacht ",
						[
							["~mit drei Köpfen das Tor;", "tribus capitibus (Abl. Pl.) + portam custōdit.", true],
							["~mit drei Schiffen den Fluss;", "capitibus = Köpfe (caput), portam = Tor."],
							["~ohne Köpfe die Stadt;", "tribus = drei (Dat./Abl. Pl. von trēs)."],
						],
						" ",
					],
					[
						"die Guten aber ",
						[
							["~ruhen im Elysium.", "in Ēlysiō quiēscunt.", true],
							["~kämpfen im Tartarus.", "quiēscunt = sie ruhen; Ēlysiō = im Elysium."],
							["~segeln nach Troja.", "bonī = die Guten (Nom. Pl.)."],
						],
						"",
					],
				],
				"Genau übersetzt: Cerberus bewacht mit drei Köpfen das Tor; die Guten aber ruhen im Elysium.",
			),
		],
		tips: [
			"Im Materialtext wartet *Charōn* mit einem kleinen Boot (*nāviculā*) am Fluss Styx.",
			"Sein Name steht am Anfang des zweiten Satzes im Materialtext.",
			"Im Materialtext ruhen die Guten *in Ēlysiō*.",
		],
		slips: [
			"Das Totengericht richtete über Menschenseelen, nicht über Olympier.",
			"Roms Stadttore bewachten Menschen, nicht der Unterwelt-Fährmann Charōn.",
		],
		extra: reqChoice(
			"p3",
			"Welche Funktion hatte die Münze (Obolus), die Verstorbenen in der Antike mitgegeben wurde?",
			"~Als Fährlohn für Charōn für die Überfahrt über den Styx",
			[
				["~Als Eintrittskarte für das Kolosseum", "Die Münze gehörte zum Bestattungsbrauch, nicht zu den Spielen."],
				["~Als Geschenk für die Schule des lūdī magister", "Der Obolus bezahlte nach dem Mythos den Fährmann Charōn."],
			],
			"Der Obolus diente als Fährlohn für *Charōn* am Unterweltsfluss *Styx*.",
			"Denke an den Fährmann mit seinem kleinen Boot im Bild.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welche Büßerfigur im Tartarus stand im Wasser unter Obstbäumen und konnte doch weder trinken noch essen (daher „Tantalusqualen“)?",
				"~Tantalus",
				[
					["~Sisyphus", "Sisyphus musste immer wieder einen Felsblock einen Berg hinaufrollen."],
					["~Charōn", "Charōn war der Fährmann am Styx, kein Büßer."],
				],
				"Vor *Tantalus* wichen Wasser und Früchte immer zurück — bis heute sagen wir „Tantalusqualen“!",
			),
			bonusType(
				"b2",
				"Wie heißt der Strafort in der antiken Unterwelt (Gegenteil zum *Elysium*)?",
				["tartarus", "der tartarus"],
				"Der *Tartarus* war der Ort der Strafe für schwere Frevler; das *Elysium* der Ort der Seligen.",
				"Der Name beginnt mit T und klingt ähnlich wie „Tantalus“.",
			),
		],
		again: "Unterwelts-Text noch einmal lesen",
		jobs: [
			"Übersetze den Text und erkläre, warum eine sorgfältige Bestattung als *pietās* galt",
			"Unterscheide Tartarus und Elysium und nenne zwei bekannte Büßer mit ihren Strafen",
		],
		starts: [
			"~Die Schatten der Toten kommen zum Fluss Styx, …",
			"~Im Tartarus büßen Frevler wie …",
		],
		topic: "Tod & antike Unterwelt",
		card: ["Bonī in Ēlysiō quiēscunt.", "Die Guten ruhen im Elysium."],
	},

	/* ---------- 39. l6-troja-odysseus ---------- */
	{
		id: "l6-troja-odysseus",
		picture: trojaScene,
		finalLook: "3",
		hook: "Zehn Jahre Krieg um Troja, zehn Jahre Irrfahrt übers Meer — klick die drei Stationen des Odysseus an!",
		found: "Nach Paris-Urteil, Raub der Helena und zehn Jahren Krieg fiel Troja durch Odysseus’ List mit dem hölzernen Pferd; nach zehn Jahren Irrfahrt (Polyphem „Niemand“, Kirke, Sirenen) kehrte er nach Ithaka zu Penelope zurück.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Das Holzpferd",
					say: "Zehn Jahre lang fiel Troja nicht — erst Odysseus’ (*Ulixēs*) List mit dem hölzernen Pferd öffnete die Stadttore!",
				},
				{
					text: "~2. Die Irrfahrten",
					say: "Zehn Jahre irrte Odysseus übers Meer: Beim Zyklopen Polyphem rettete ihn der Deckname „Niemand“ (*Outis*), bei den Sirenen ließ er sich an den Mast binden!",
				},
				{
					text: "~3. Ithaka & Penelope",
					say: "Nach zwanzig Jahren kehrte Odysseus endlich auf seine Heimatinsel *Ithaka* zu seiner treuen Frau *Penelope* zurück!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Vom Paris-Urteil bis zum Trojanischen Pferd",
				look: "1",
				text: "Auslöser des Trojanischen Krieges war das Paris-Urteil (Streit um den goldenen Apfel → Raub der schönen Helena nach Troja). Zehn Jahre belagerten die Griechen Troja vergeblich (*Graecī decem annōs Trōiam oppugnābant*). Erst die List des Odysseus (*Ulixēs*) brachte den Sieg: Im hölzernen Pferd versteckt eroberten Griechen nachts die Stadt.",
				chips: [
					[
						c("nom", "~Paris-Urteil → Helena"),
						c("verb", "~Trojanisches Pferd"),
					],
				],
			},
			{
				kind: "text",
				title: "Zehn Jahre Irrfahrten: List statt bloßer Kraft",
				look: "2",
				text: "Auf der Heimfahrt bestand Odysseus zahlreiche Abenteuer (Polyphem, Kirke, Sirenen): Dem einäugigen Zyklopen Polyphem nannte er den Decknamen „Niemand“ (gr. *Outis*) — als Polyphem schrie „Niemand tut mir weh!“, half ihm kein Nachbar. An den Sirenen fuhr er vorbei, indem er seinen Gefährten Wachs in die Ohren gab und sich an den Mast binden ließ.",
				chips: [
					[
						c("nom", "~Polyphem → Niemand"),
						c("abl", "~Sirenen → Mast & Wachs"),
					],
				],
			},
			{
				kind: "text",
				title: "Heimkehr nach Ithaka & Spuren heute",
				look: "3",
				text: "Schließlich erreichte Odysseus seine Heimatinsel *Ithaka* und seine kluge Ehefrau *Penelope* (*ad patriam Ithacam et Penelopēn uxōrem rediit*). Viele Begriffe leben heute fort: „Odyssee“ (lange Irrfahrt), „Trojanisches Pferd / Trojaner“ (getarntes Schadprogramm) und „Sirenen“ (Warnsignal / Verlockung).",
				chips: [
					[
						c("gen", "~Ithaka & Penelope"),
						c("dat", "~Odyssee · Trojaner"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Stationen in die richtige Phase ordnen",
				"Trenne den Trojanischen Krieg von den Irrfahrten des Odysseus.",
				[
					["troja", "Trojanischer Krieg", "verb"],
					["irr", "Irrfahrten & Heimkehr", "nom"],
				],
				[
					["~Paris-Urteil & Raub der Helena", "troja", "Auslöser des zehnjährigen Krieges."],
					["~List mit dem hölzernen Pferd", "troja", "So eroberten die Griechen Troja."],
					["~Zyklop Polyphem („Niemand“) & Sirenen", "irr", "Gefahren auf der zehnjährigen Heimfahrt."],
					["~Rückkehr nach Ithaka zu Penelope", "irr", "Ziel und Abschluss der Irrfahrten."],
				],
				"Krieg um Troja und Irrfahrten sauber getrennt!",
			),
			talk(
				"Interview mit Odysseus",
				"Antworte auf beide Fragen des listigen Seefahrers.",
				"odysseus",
				"quintus",
				[
					[
						"Welche Eigenschaft rettete mich bei Polyphem und vor Troja immer wieder, wenn bloße Kraft nicht reichte?",
						[
							[
								"~Deine List, Klugheit und Selbstbeherrschung — wie beim Holzpferd, dem Namen „Niemand“ und dem Mast bei den Sirenen.",
								"Genau! Kluges Denken schlägt blinde Gewalt!",
								true,
							],
							[
								"~Dass du niemals ein Schiff betreten hast.",
								"Ich war zehn Jahre lang auf dem Meer unterwegs!",
							],
							[
								"~Dass du immer einfach laut deinen echten Namen riefst.",
								"Gerade der Deckname „Niemand“ (Outis) rettete mich in der Höhle!",
							],
						],
					],
					[
						"Und warum nennt man heute ein verstecktes Computer-Schadprogramm einen „Trojaner“?",
						[
							[
								"~Weil es sich wie das Trojanische Pferd als harmloses Geschenk tarnt und von innen Schaden anrichtet.",
								"Ein echtes Stück Antike mitten in der modernen Informatik!",
								true,
							],
							[
								"~Weil es auf der Insel Ithaka programmiert wurde.",
								"Der Name kommt vom hölzernen Pferd vor Troja.",
							],
							[
								"~Weil es zehn Jahre lang im Kreis segelt.",
								"Eine lange Irrfahrt nennt man „Odyssee“, nicht „Trojaner“.",
							],
						],
					],
				],
				"Klugheit und Vorsicht bringen jedes Schiff ans Ziel!",
				"Trojanischer Krieg und Odyssee sitzen!",
			),
			mixer(
				"Odysseus-Satz übersetzen",
				"Übersetze *Dēnique Ulixēs equō ligneō urbem cēpit. Posteā per maria errāvit*.",
				null,
				[
					[
						"Schließlich nahm Odysseus ",
						[
							["~durch ein hölzernes Pferd die Stadt ein.", "equō ligneō (Abl. des Mittels!) + urbem cēpit.", true],
							["~auf einem schnellen Schiff die Insel ein.", "equō ligneō = durch das hölzerne Pferd."],
							["~mit drei Hunden den Tempel ein.", "urbem = die Stadt."],
						],
						" ",
					],
					[
						"Danach ",
						[
							["~irrte er über die Meere.", "per maria errāvit (maria = Ntr. Pl. von mare!).", true],
							["~herrschte er über Rom.", "errāvit = er irrte umher, per maria = durch/über die Meere."],
							["~schrieb er einen Brief.", "errāre = umherirren."],
						],
						"",
					],
				],
				"Genau übersetzt — sogar mit dem Neutrum Plural *maria* aus Stufe 2!",
			),
		],
		tips: [
			"*equō ligneō* im Materialtext bedeutet „durch ein hölzernes Pferd“.",
			"Als Polyphem rief „___ tut mir weh!“, lachten die anderen Zyklopen.",
			"Der Inselname steht im Materialtext als *ad patriam Ithacam*.",
		],
		slips: [
			"Wasserleitungen (Aquädukte) gehören zu Rom, nicht zur Eroberung Trojas.",
			"Das Paris-Urteil war der Auslöser des Krieges, nicht die List am Ende.",
		],
		extra: reqChoice(
			"p3",
			"Wie hieß die Ehefrau des Odysseus, zu der er nach zehn Jahren Irrfahrt nach Ithaka zurückkehrte?",
			"~Penelope",
			[
				["~Helena", "Helena war die Frau des Menelaos, deren Raub den Trojanischen Krieg auslöste."],
				["~Minerva", "Minerva (Athene) war die Göttin der Weisheit und Schutzgöttin des Odysseus."],
			],
			"*Penelope* wartete zwanzig Jahre lang auf Ithaka auf Odysseus.",
			"Ihr Name steht am Ende des Materialtexts (*Penelopēn uxōrem*).",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie nennt man im Deutschen bis heute eine sehr lange, abenteuerliche Irrfahrt nach dem Epos über Odysseus?",
				"~Eine Odyssee",
				[
					["~Eine Aeneis", "Die Aeneis ist Vergils Epos über Aeneas."],
					["~Ein Auspizium", "Auspizien waren die römische Vogelschau."],
				],
				"Nach Homers „Odyssee“ bezeichnen wir noch heute lange Irrfahrten als „Odyssee“.",
			),
			bonusType(
				"b2",
				"Wie lautet der lateinische Name des Odysseus im Materialtext (*Dēnique ___ equō ligneō urbem cēpit*)?",
				["ulixes", "ulixēs"],
				"Auf Lateinisch heißt Odysseus *Ulixēs* (daher auch englisch *Ulysses*).",
				"Der lateinische Name beginnt mit U und endet auf -ēs.",
			),
		],
		again: "Troja- & Odysseus-Text öffnen",
		jobs: [
			"Übersetze den Text und fasse den Ablauf vom Paris-Urteil bis Ithaka in vier Stationen zusammen",
			"Erkläre Odysseus’ Stärke an Polyphem oder den Sirenen und nenne zwei heutige Begriffe aus dem Mythos",
		],
		starts: [
			"~Zehn Jahre lang belagerten die Griechen Troja …",
			"~Besonders kennzeichnend für Odysseus ist …",
		],
		topic: "Troja & Irrfahrten des Odysseus",
		card: ["Ulixēs equō ligneō urbem cēpit.", "Odysseus nahm die Stadt durch das hölzerne Pferd ein."],
	},

	/* ---------- 40. l6-herakles-aeneas [ALOUD] ---------- */
	{
		id: "l6-herakles-aeneas",
		picture: heraklesAeneasScene,
		finalLook: "3",
		hook: "Zwei große Helden am Ziel unserer Rom-Reise: Herkules mit Kraft, Aeneas mit *pietās* — klick alle drei Tafeln an!",
		found: "Herkules vollbrachte zwölf Taten (*duodecim labōrēs*) durch Kraft und Ausdauer; Aeneas rettete aus Troja seinen Vater Anchises, Sohn Ascanius (*Iūlus*) und die Penaten nach Italien und verband Rom mit Troja, Venus und *pietās*.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Herkules (12 Taten)",
					say: "*Herculēs* (gr. Herakles) meisterte zwölf schwere Aufgaben (*duodecim labōrēs*) — darunter den Nemeischen Löwen (*leōnem vīcit*)!",
				},
				{
					text: "~2. Flucht des Aeneas",
					say: "Aus dem brennenden Troja trug Aeneas seinen alten Vater *Anchīsēs* und führte Sohn *Ascanius (Iūlus)*; Anchises hielt die Hausgötter (*Penāten*)!",
				},
				{
					text: "~3. Bedeutung für Rom",
					say: "Der Aeneas-Mythos (bei Vergil) verband Rom mit Troja, der Göttin Venus, dem Geschlecht der Julier (*Iūlus*) und dem Leitwert der *pietās*!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Herakles / Herkules: Kraft & 12 labōrēs",
				look: "1",
				text: "Der griechische Held Herakles (römisch *Herculēs*) steht für gewaltige Kraft und Ausdauer. In seinen zwölf Aufgaben (*duodecim labōrēs*) besiegte er unter anderem den Nemeischen Löwen (*leōnem vīcit*), die vielköpfige Hydra und reinigte an einem Tag den riesigen Stall des Augias.",
				chips: [
					[
						c("acc", "duodecim labōrēs", "12 Taten"),
						c("verb", "leōnem vīcit", "Nemeischer Löwe"),
					],
				],
			},
			{
				kind: "text",
				title: "Aeneas: Flucht aus Troja & Leitwert pietās",
				look: "2",
				text: "Als Troja brannte, rettete *Aenēās* das Wichtigste für die Zukunft: Er trug seinen Vater *Anchīsēs* auf den Schultern und führte seinen kleinen Sohn *Ascanius* (auch *Iūlus*, Stammvater der Julier) an der Hand; Anchises hielt die römischen Hausgötter (*deōs penātēs*). So verkörperte Aeneas den römischen Leitwert *pietās* und verband Rom mit Troja und der Göttin Venus!",
				chips: [
					[
						c("nom", "Anchīsēs", "Vater + Penāten"),
						c("dat", "Ascanius / Iūlus", "Sohn → Julier"),
						c("verb", "~*pietās* & Venus"),
					],
				],
			},
			{
				kind: "text",
				title: "Odysseus vs. Aeneas als Heldentypen",
				look: "3",
				text: "Beide Helden irren nach dem Trojanischen Krieg über das Mittelmeer. Doch ihre Ziele unterscheiden sich: Odysseus kämpft mit List für die Heimkehr in seine alte Heimat Ithaka; Aeneas stellt seine persönlichen Wünsche zurück und sucht pflichtbewusst (*pietās*) eine neue Heimat in Italien als Wurzel Roms.",
				chips: [
					[
						c("nom", "~Odysseus", "List · alte Heimat"),
						c("verb", "~Aeneas", "pietās · neues Rom"),
					],
				],
			},
			{
				kind: "recite",
				title: "Laut und sinnbetont vortragen!",
				text: "Hör dir den Abschluss-Text an und lies ihn danach langsam, deutlich und sinnbetont laut vor.",
			},
		],
		rounds: [
			place(
				"boxes",
				"Drei Helden vergleichen",
				"Ordne jedes Merkmal dem passenden antiken Helden zu.",
				[
					["herk", "Herkules", "acc"],
					["ody", "Odysseus", "nom"],
					["aen", "Aeneas", "verb"],
				],
				[
					["~Zwölf Aufgaben (*duodecim labōrēs*)", "herk", "Nemeischer Löwe, Hydra, Augiasstall."],
					["~Listiges Holzpferd & Rückkehr nach Ithaka", "ody", "Odysseus strebt mit List zurück in die alte Heimat."],
					["~Trägt Anchises und führt Ascanius (*Iūlus*)", "aen", "Aeneas verkörpert pietās für Roms Zukunft."],
					["~Rettung der Penaten aus Troja nach Italien", "aen", "Anchises hält die Hausgötter für die neue Heimat."],
				],
				"Herkules, Odysseus und Aeneas klar unterschieden!",
			),
			talk(
				"Abschluss-Gespräch auf dem Kapitol",
				"Antworte Aeneas auf zwei Fragen zum Erbe der Antike.",
				"aeneas",
				"iulia",
				[
					[
						"Wen und was nahmen mein Vater und ich aus dem brennenden Troja mit auf die Reise nach Italien?",
						[
							[
								"~Du trugst deinen Vater Anchises und führtest Ascanius (Iūlus); Anchises trug die Hausgötter (Penaten).",
								"Genau — Familie, Zukunft und Götter zusammen gerettet: das ist pietās!",
								true,
							],
							[
								"~Ihr nahmt nur das hölzerne Pferd und den Hund Cerberus mit.",
								"Wir retteten Familie und Hausgötter (Penaten) aus Troja!",
							],
							[
								"~Ihr segeltet zurück nach Ithaka zu Penelope.",
								"Das war Odysseus; mein Ziel war eine neue Heimat in Italien.",
							],
						],
					],
					[
						"Und warum berief sich später das römische Geschlecht der Julier auf meinen Sohn *Ascanius*?",
						[
							[
								"~Wegen seines zweiten Namens *Iūlus* — so führten die Julier ihren Stammbaum bis auf Troja und Venus zurück!",
								"Damit schließt sich der Kreis von Troja bis aufs römische Kapitol!",
								true,
							],
							[
								"~Weil Ascanius der siebte König von Rom war.",
								"Der siebte König hieß Tarquinius Superbus.",
							],
							[
								"~Weil Ascanius den Vesuv 79 n. Chr. beschrieb.",
								"Das war Plinius der Jüngere Jahrhunderte später.",
							],
						],
					],
				],
				"Herzlichen Glückwunsch — dein erstes Jahr Latein auf dem Kapitol ist vollbracht!",
				"Herkules, Aeneas und das Erbe der Antike sitzen!",
			),
			mixer(
				"Abschluss-Text übersetzen",
				"Übersetze *Aenēās ex urbe Trōiā patrem Anchīsēn portāvit et fīlium dūxit; ita in Ītaliā novam patriam quaesīvit*.",
				null,
				[
					[
						"Aeneas trug aus der Stadt Troja ",
						[
							["~seinen Vater Anchises und führte den Sohn;", "patrem Anchīsēn portāvit et fīlium dūxit.", true],
							["~den Nemeischen Löwen und zählte zwölf Taten;", "Das war Herkules."],
							["~den König Tarquinius und baute einen Aquädukt;", "Es geht um Vater Anchises und den Sohn."],
						],
						" ",
					],
					[
						"so ",
						[
							["~suchte er in Italien eine neue Heimat.", "in Ītaliā novam patriam quaesīvit.", true],
							["~kehrte er nach Griechenland zurück.", "novam patriam = neue Heimat (in Italien)."],
							["~vergaß er die Penaten im Meer.", "quaesīvit = er suchte (Perf. von quaerere)."],
						],
						"",
					],
				],
				"Stark übersetzt — vergiss nicht, oben in Schritt 2 das laute Vortragen abzuhaken!",
			),
		],
		tips: [
			"Aeneas war Sohn der Venus und brachte die Penaten aus Troja nach Italien.",
			"Im Materialtext heißt es *duodecim labōrēs*.",
			"Aus seinem zweiten Namen entstand der Sippenname *Iūlius*.",
		],
		slips: [
			"Herkules war ein griechischer Mythosheld, kein römischer Konsul.",
			"Gerade die Rettung der Penaten zeigt die große Bedeutung der Götter für Rom.",
		],
		extra: reqChoice(
			"p3",
			"Wen und was rettete Aeneas mit seinem Vater bei Vergil aus dem brennenden Troja?",
			"~Aeneas trug seinen Vater Anchises und führte Ascanius (Iūlus); Anchises trug die Hausgötter (Penaten)",
			[
				["~Aeneas trug das hölzerne Pferd und den Obolus für Charōn", "Das Holzpferd war Odysseus’ Kriegslist."],
				["~Aeneas rettete allein den Nemeischen Löwen", "Der Nemeische Löwe gehört zu den zwölf Taten des Herkules."],
			],
			"Vater Anchises, Sohn Ascanius (*Iūlus*) und die Hausgötter (*Penāten*) symbolisieren Vergangenheit, Zukunft und Religion Roms.",
			"Lies noch einmal Schritt 2 über die Flucht aus Troja.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Worin unterscheiden sich Odysseus und Aeneas als Heldentypen am deutlichsten?",
				"~Odysseus strebt mit List zurück in seine alte Heimat Ithaka; Aeneas gründet aus *pietās* eine neue Heimat für Rom",
				[
					["~Odysseus lebte in der römischen Kaiserzeit, Aeneas in Deutschland", "Beide gehören in den Sagenkreis nach dem Trojanischen Krieg."],
					["~Odysseus vollbrachte zwölf Taten, Aeneas war Fährmann am Styx", "Die zwölf Taten gehören zu Herkules, der Fährmann heißt Charōn."],
				],
				"Beide erleben Irrfahrten nach Troja, doch Aeneas stellt die Pflicht (*pietās*) für ein künftiges Volk über das Private.",
			),
			bonusType(
				"b2",
				"Wie heißt das lateinische Verb im Materialtext für „er vollbrachte / führte zu Ende“ (*Herculēs duodecim labōrēs ___*)?",
				["confecit", "cōnfēcit"],
				"*cōnfēcit* ist 3. Sg. Perfekt Aktiv von *cōnficere* („vollbringen, zu Ende führen“).",
				"Es steht als viertes Wort gleich im ersten Satz des Materialtexts.",
			),
		],
		again: "Abschluss-Text noch einmal lesen",
		jobs: [
			"Trage den Text laut vor, übersetze ihn und nenne zwei der zwölf Taten des Herkules",
			"Vergleiche Odysseus und Aeneas als Heldentypen (Gemeinsamkeit und römischer Kern bei Aeneas)",
		],
		starts: [
			"~Herkules vollbrachte zwölf Taten und …",
			"~Beide Helden irren nach Troja übers Meer, doch …",
		],
		topic: "Herkules, Aeneas & Erbe der Antike",
		card: ["Aenēās in Ītaliā novam patriam quaesīvit.", "Aeneas suchte in Italien eine neue Heimat."],
	},
];
