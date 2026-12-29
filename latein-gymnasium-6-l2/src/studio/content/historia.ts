// Stage 7 (Geschichte & Alltag Roms — Lūdus): 5 studio lessons.
import {
	familieScene,
	koenigszeitScene,
	republikScene,
	schuleKalenderScene,
	sklavenScene,
} from "../scenes/historia";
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

export const HISTORIA: StudioLesson[] = [
	/* ---------- 31. l6-gruendung-koenigszeit ---------- */
	{
		id: "l6-gruendung-koenigszeit",
		picture: koenigszeitScene,
		finalLook: "3",
		hook: "Von Troja bis zum letzten König Roms — klick die drei Stationen auf der Epochenachse der Reihe nach an!",
		found: "Vergil (*Aeneis*) erzählt die Flucht des Aeneas nach Italien, Livius (*Ab urbe condita*) die Gründung Roms 753 v. Chr. durch Romulus und die Königszeit bis zur Vertreibung des Tarquinius Superbus 509 v. Chr.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Aeneas (Vergil)",
					say: "Nach dem Trojanischen Krieg segelte Aeneas nach Italien — der Dichter Vergil erzählte das im Epos *Aeneis*.",
				},
				{
					text: "~2. 753 v. Chr. (Livius)",
					say: "Nach der Überlieferung (Quelle: Geschichtsschreiber Livius) gründeten Romulus und Remus Rom im Jahr 753 v. Chr.",
				},
				{
					text: "~3. 509 v. Chr. (Ende)",
					say: "Im Jahr 509 v. Chr. vertrieben die Bürger den siebten und letzten König, Tarquinius Superbus — die Republik begann!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Aeneas & Vergil: Roms mythische Vorgeschichte",
				look: "1",
				text: "Der Dichter Vergil schildert in seinem Epos *Aeneis*, wie der Trojaner Aeneas nach dem Trojanischen Krieg nach Italien segelte (*Post bellum Trōiānum Aenēās in Ītaliam nāvigāvit*). So verknüpften die Römer ihre Stadt mit der ehrwürdigen Welt Trojas.",
				chips: [
					[
						c("nom", "~Vergil: *Aeneis*", "Epos (Mythos)"),
						c("acc", "~Aeneas", "Troja → Italien"),
					],
				],
			},
			{
				kind: "text",
				title: "753 v. Chr.: Romulus, Remus & Livius",
				look: "2",
				text: "Nach römischer Überlieferung — aufgezeichnet vom Geschichtsschreiber Livius in *Ab urbe condita* („Seit der Gründung der Stadt“) — gründete Romulus Rom im Jahr 753 v. Chr. Auch Erzählungen wie der Raub der Sabinerinnen prägten das Bild einer aus vielen Gruppen zusammenwachsenden Stadt.",
				chips: [
					[
						c("verb", "~753 v. Chr.", "Gründung Roms"),
						c("nom", "~Livius", "Ab urbe condita"),
					],
				],
			},
			{
				kind: "text",
				title: "509 v. Chr.: Ende der Königszeit",
				look: "3",
				text: "Sieben Könige sollen über Rom geherrscht haben (*Rēgēs Rōmam diū rēxērunt*). Im Jahr 509 v. Chr. vertrieben die Bürger den letzten König Tarquinius Superbus (*dōnec cīvēs Tarquinium Superbum expulērunt*) — danach misstrauten die Römer jeder Alleinherrschaft!",
				chips: [
					[
						c("dat", "~753–509 v. Chr.", "Königszeit"),
						c("verb", "~Tarquinius Superbus", "509 vertrieben"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Epochen & Quellen zuordnen",
				"Ordne Personen, Werke und Jahreszahlen der richtigen Stufe zu.",
				[
					["aen", "Aeneas-Mythos", "nom"],
					["koen", "Gründung & Königszeit", "verb"],
				],
				[
					["~Vergil (*Aeneis*)", "aen", "Vergil dichtete das Epos über Aeneas."],
					["~Flucht nach dem Trojanischen Krieg", "aen", "Aeneas segelte von Troja nach Italien."],
					["~Livius (*Ab urbe condita*)", "koen", "Livius schilderte Gründung und Königszeit."],
					["~753 v. Chr. bis 509 v. Chr.", "koen", "Von Romulus bis zur Vertreibung des Tarquinius Superbus."],
				],
				"Mythos, Gründung und Königszeit sauber geordnet!",
			),
			talk(
				"Quellen-Check mit dem Dichter",
				"Beantworte beide Fragen zur römischen Frühzeit.",
				"poeta",
				"iulia",
				[
					[
						"Warum erzählten sich die Römer stolz sowohl von Aeneas als auch von Romulus und den Sabinerinnen?",
						[
							[
								"~Sie erklärten so ihr Selbstbild: alte Herkunft aus Troja, Götternähe und Zusammenwachsen der Stadt.",
								"Genau — Gründungsmythen stiften Gemeinschaft und Identität!",
								true,
							],
							[
								"~Weil sie zeigen wollten, dass Rom erst nach 500 n. Chr. entstand.",
								"Im Gegenteil: Sie wollten ein möglichst ehrwürdiges hohes Alter betonen.",
							],
							[
								"~Weil es in Rom keine Tempel und keine Bürger gab.",
								"Die Mythen erklären gerade Herkunft von Bürgerschaft und Kult.",
							],
						],
					],
					[
						"Wie begann die Königszeit nach römischer Überlieferung, und wie endete sie?",
						[
							[
								"~Beginn 753 v. Chr. (Romulus), Ende 509 v. Chr. (Vertreibung des Tarquinius Superbus).",
								"Beide Jahreszahlen stimmen genau!",
								true,
							],
							[
								"~Beginn 79 n. Chr. (Vesuv), Ende 509 n. Chr.",
								"79 n. Chr. war der Vesuvausbruch, Jahrhunderte später.",
							],
							[
								"~Beginn 509 v. Chr. (Tarquinius), Ende 753 v. Chr. (Romulus).",
								"Vor Christus laufen die Jahreszahlen rückwärts: 753 liegt vor 509!",
							],
						],
					],
				],
				"Auf der Zeitachse vor Christus zählt man auf Null zu: erst 753, dann 509!",
				"Zeitachse und Quellen sitzen!",
			),
			mixer(
				"Lateinischen Rückblick übersetzen",
				"Übersetze *Rēgēs Rōmam diū rēxērunt, dōnec cīvēs Tarquinium Superbum expulērunt*.",
				null,
				[
					[
						"",
						[
							["~Die Könige regierten Rom lange,", "rēgēs (Nom. Pl.) + rēxērunt (Perf.) + diū (lange).", true],
							["~Ein König zerstörte Rom sofort,", "rēgēs ist Plural, rēxērunt heißt „regierten/lenkten“."],
							["~Die Bürger erbauten sieben Städte,", "Subjekt ist rēgēs."],
						],
						" ",
					],
					[
						"",
						[
							["~bis die Bürger", "dōnec = bis; cīvēs = die Bürger.", true],
							["~obwohl die Soldaten", "dōnec bedeutet „bis“."],
							["~weil die Götter", "cīvēs bedeutet „Bürger“."],
						],
						" ",
					],
					[
						"",
						[
							["~Tarquinius Superbus vertrieben.", "expulērunt = 3. Pl. Perf. von expellere.", true],
							["~Tarquinius Superbus krönten.", "expellere heißt „vertreiben“."],
							["~nach Troja segelten.", "Tarquinium Superbum ist Akkusativobjekt zu expulērunt."],
						],
						"",
					],
				],
				"Genau getroffen: Die Könige regierten Rom lange, bis die Bürger Tarquinius Superbus vertrieben!",
			),
		],
		tips: [
			"Aeneis (Epos) stammt von Vergil, die Frühgeschichte Roms von Livius.",
			"Merke den Reim: „7-5-3, Rom schlüpft aus dem Ei“.",
			"Sein Name steht am Ende des Materialtexts im Akkusativ.",
		],
		slips: [
			"Plinius d. J. schrieb Briefe zum Vesuv, Cicero Reden und Briefe.",
			"Homer dichtete auf Griechisch über Troja und Odysseus, Caesar über den Gallischen Krieg.",
		],
		extra: reqChoice(
			"p3",
			"Wann begann nach römischer Überlieferung die Königszeit und wann endete sie?",
			"~Gründung 753 v. Chr. (Romulus), Ende 509 v. Chr. (Vertreibung des Tarquinius Superbus)",
			[
				["~Gründung 509 v. Chr., Ende 753 v. Chr.", "Vor Christus liegt 753 v. Chr. zeitlich vor 509 v. Chr."],
				["~Gründung 79 n. Chr., Ende 509 n. Chr.", "79 n. Chr. ist das Jahr des Vesuvausbruchs."],
			],
			"753 v. Chr. gründete der Sage nach Romulus Rom; 509 v. Chr. wurde Tarquinius Superbus vertrieben.",
			"Merke den alten Spruch: 7-5-3, Rom schlüpft aus dem Ei — und 509 endet die Königszeit.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welches Geschichtswerk schrieb der römische Historiker Livius über die Frühzeit Roms?",
				"~Ab urbe condita (Seit der Gründung der Stadt)",
				[
					["~Aeneis", "Die Aeneis ist das Epos des Dichters Vergil."],
					["~Briefe über den Vesuvausbruch", "Die Vesuv-Briefe stammen von Plinius dem Jüngeren."],
				],
				"Livius verfasste *Ab urbe condita*, Vergil das Epos *Aeneis*.",
			),
			bonusType(
				"b2",
				"Welches lateinische Verb bedeutet im Materialtext „sie gründeten“ (*Rōmulus et Remus urbem ___*)?",
				["condiderunt", "condidērunt"],
				"*condidērunt* ist 3. Pl. Perfekt Aktiv von *condere* („gründen“).",
				"Das Verb steht am Ende des zweiten Satzes im Materialtext.",
			),
		],
		again: "Text zur Frühzeit noch einmal lesen",
		jobs: [
			"Übersetze den Text und ordne Aeneas, Romulus & Remus sowie Tarquinius Superbus zeitlich ein",
			"Erläutere, welche Funktion die Geschichten von Aeneas und den Sabinerinnen für Roms Selbstbild hatten",
		],
		starts: [
			"~Nach dem Trojanischen Krieg segelte Aeneas …",
			"~Für das Selbstbild Roms bedeuteten diese Erzählungen, …",
		],
		topic: "Gründung & Königszeit",
		card: ["Rōmulus et Remus urbem condidērunt.", "Romulus und Remus gründeten die Stadt (753 v. Chr.)."],
	},

	/* ---------- 32. l6-fruehe-republik ---------- */
	{
		id: "l6-fruehe-republik",
		picture: republikScene,
		finalLook: "3",
		hook: "Nach dem Sturz der Könige teilte Rom die Macht auf mehrere Schultern — klick alle drei Organe an!",
		found: "In der frühen Republik (ab 509 v. Chr.) teilten sich zwei Konsuln (je 1 Jahr), Senat, Volksversammlung und die unantastbaren Volkstribunen (Vetorecht für die Plebejer) die Macht; außenpolitisch dehnte Rom sich über Mittel- und Unteritalien aus.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Zwei Konsuln (1 Jahr)",
					say: "Nie wieder ein Alleinherrscher: Jedes Jahr wählten die Bürger *duo cōnsulēs* — jeder kontrollierte den anderen!",
				},
				{
					text: "~2. Senat & Volk",
					say: "Der *Senātus* gab politische Ratschläge (*cōnsilia dabat*), die Volksversammlung (*populus*) wählte Beamte und beschloss Gesetze (*lēgēs iubēbat*).",
				},
				{
					text: "~3. Volkstribunen: *Vetō!*",
					say: "In den Ständekämpfen zwischen Patriziern und Plebejern erkämpften sich die Plebejer die unantastbaren *tribūnī plēbis* mit dem Wort *Vetō!* („Ich verbiete!“).",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Machtbegrenzung: zwei Konsuln, Senat, Volk",
				look: "1",
				text: "Ab 509 v. Chr. regierte kein König mehr auf Lebenszeit: Jedes Jahr wählten die Bürger zwei Konsuln (*quotannīs duo cōnsulēs ēligēbant*). Der Senat beriet die Politik (*Senātus cōnsilia dabat*), und die Volksversammlung beschloss Gesetze und Wahlen (*populus lēgēs iubēbat*).",
				chips: [
					[
						c("nom", "~2 Konsuln", "1 Jahr Amtszeit"),
						c("verb", "Senātus", "Beratung"),
						c("gen", "Populus", "Wahlen & Gesetze"),
					],
				],
			},
			{
				kind: "text",
				title: "Ständekämpfe: Patrizier vs. Plebejer",
				look: "3",
				text: "Innenpolitisch rangen zwei Stände um politische Mitsprache: die adligen Patrizier und die breite Bürgerschicht der Plebejer. Zum Schutz der Plebejer entstand das Volkstribunat (*tribūnī plēbis*): Volkstribunen waren persönlich unantastbar und konnten Beschlüsse mit dem Ruf *Vetō!* („Ich verbiete!“) stoppen.",
				chips: [
					[
						c("dat", "~Patrizier ↔ Plebejer", "Ständekämpfe"),
						c("verb", "Vetō!", "Ich verbiete!"),
					],
				],
			},
			{
				kind: "text",
				title: "Außenpolitik: Ausdehnung über Italien",
				look: "2",
				text: "Außenpolitisch prägte eine große Entwicklung die frühe Republik: Rom dehnte seine Herrschaft schrittweise über Mittel- und Unteritalien aus und band besiegte Städte durch Bündnisse an sich.",
				chips: [
					[
						c("nom", "~Innen: Ständekämpfe"),
						c("abl", "~Außen: Mittel- & Unteritalien"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Wer macht was in der Republik?",
				"Ordne jede Aufgabe dem richtigen politischen Organ zu.",
				[
					["sen", "Senat", "verb"],
					["pop", "Volksversammlung", "gen"],
					["trib", "Volkstribunen", "dat"],
				],
				[
					["~Gibt politische Ratschläge (*cōnsilia*)", "sen", "Der Senat beriet Beamte und Außenpolitik."],
					["~Beschließt Gesetze und wählt Beamte", "pop", "Der populus stimmte über Gesetze und Ämter ab."],
					["~Schützt Plebejer mit dem Veto", "trib", "Tribūnī plēbis konnten Beschlüsse mit Vetō! aufhalten."],
					["~Persönlich unantastbar", "trib", "Unantastbarkeit schützte die Volkstribunen."],
				],
				"Senat, Volksversammlung und Volkstribunat klar auseinandergehalten!",
			),
			talk(
				"Debatte mit dem Volkstribun",
				"Antworte auf beide Fragen zur frühen Republik.",
				"tribun",
				"iulia",
				[
					[
						"Warum wählte Rom nach 509 v. Chr. jedes Jahr gleich zwei Konsuln statt eines einzelnen Herrschers?",
						[
							[
								"~Um Macht zu begrenzen: Jeder Konsul kontrollierte den anderen und schied nach einem Jahr wieder aus.",
								"Zeitbegrenzung und Doppelbesetzung schützten vor neuer Alleinherrschaft!",
								true,
							],
							[
								"~Weil ein Konsul nur lesen und der andere nur schreiben konnte.",
								"Es ging um Machtkontrolle, nicht um Lesefähigkeit.",
							],
							[
								"~Weil es in Rom keine Gesetze und keinen Senat gab.",
								"Gerade das Zusammenspiel von Konsuln, Senat und Volk begrenzte Macht.",
							],
						],
					],
					[
						"Und welche außenpolitische Entwicklung prägte Rom in der frühen Republik?",
						[
							[
								"~Die Ausdehnung der römischen Herrschaft über Mittel- und Unteritalien.",
								"Genau — aus der Stadt am Tiber wurde die Führungsmacht Italiens!",
								true,
							],
							[
								"~Die Aufgabe Roms und der Umzug nach Troja.",
								"Rom dehnte sich von Latium aus über Italien aus.",
							],
							[
								"~Die Wiedereinführung der sieben Könige.",
								"Rom blieb über Jahrhunderte Republik.",
							],
						],
					],
				],
				"Innenpolitisch Ständekämpfe und Schutzrechte, außenpolitisch Expansion in Italien!",
				"Die frühe Republik sitzt!",
			),
			mixer(
				"Republik-Satz übersetzen",
				"Setze die Übersetzung von *Senātus cōnsilia dabat, populus lēgēs iubēbat, tribūnī plēbis cīvēs dēfendēbant* zusammen.",
				null,
				[
					[
						"Der Senat ",
						[
							["~gab Ratschläge,", "cōnsilia dabat (Imperfekt: gab regelmäßig).", true],
							["~verbot Gesetze,", "cōnsilia dabat = gab Ratschläge."],
							["~wählte Könige,", "Die Könige waren 509 v. Chr. vertrieben worden."],
						],
						" ",
					],
					[
						"das Volk ",
						[
							["~beschloss Gesetze,", "lēgēs iubēbat = beschloss/ordnete Gesetze an.", true],
							["~baute Aquädukte,", "lēgēs = Gesetze."],
							["~führte Kriege allein,", "iubēbat lēgēs meint Gesetzesbeschlüsse."],
						],
						" ",
					],
					[
						"die Volkstribunen ",
						[
							["~verteidigten die Bürger.", "cīvēs dēfendēbant (3. Pl. Imperf.).", true],
							["~vertrieben die Plebejer.", "dēfendere bedeutet „verteidigen / schützen“."],
							["~herrschten lebenslang.", "Tribunen wurden gewählt, um Bürger zu schützen."],
						],
						"",
					],
				],
				"Genau übersetzt — alle drei Organe in einem Satz!",
			),
		],
		tips: [
			"Denke an das Wort *Vetō!* und die besondere Sicherheit der Volkstribunen.",
			"Der Name des zweiten Standes steckt im Wort *tribūnī plēbis*.",
			"Welches lateinische Wort nutzen wir noch heute im Deutschen für ein Einspruchsrecht?",
		],
		slips: [
			"Volkstribunen wurden auf ein Jahr gewählt — lebenslange Herrschaft lehnte die Republik ab.",
			"Tempelopfer waren Sache der Priester, nicht das Schutzamt der Volkstribunen.",
		],
		extra: reqChoice(
			"p3",
			"Welche außenpolitische Entwicklung prägte Rom in der frühen Republik?",
			"~Die Ausdehnung der römischen Herrschaft über Mittel- und Unteritalien",
			[
				["~Der vollständige Rückzug auf das Kapitol", "Rom vergrößerte sein Herrschaftsgebiet in Italien deutlich."],
				["~Die Gründung einer neuen Hauptstadt auf Sizilien", "Rom blieb die Hauptstadt am Tiber."],
			],
			"In der frühen Republik breitete Rom seine Macht über Mittel- und Unteritalien aus.",
			"Denke an die Karte Italiens aus der vorigen Stufe.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welches moderne Verfassungsprinzip erkennst du in der römischen Regel „zwei Konsuln, nur ein Jahr Amtszeit“ wieder?",
				"~Begrenzung und Kontrolle von Macht auf Zeit (Gewaltenteilung / Amtszeitbegrenzung)",
				[
					["~Erbmonarchie auf Lebenszeit", "Genau diese wollten die Römer ab 509 v. Chr. verhindern."],
					["~Abschaffung aller Wahlen", "Die Konsuln wurden jedes Jahr neu gewählt."],
				],
				"Zeitliche Begrenzung und gegenseitige Kontrolle verhindern Machtmissbrauch.",
			),
			bonusType(
				"b2",
				"Wie nennt man den adligen Stand, der in den Ständekämpfen den Plebejern gegenüberstand (Plural)?",
				["patrizier", "die patrizier"],
				"*Patrizier* (Altadel) und *Plebejer* rangen in den Ständekämpfen um politische Mitsprache.",
				"Beide Stände beginnen mit dem Buchstaben P.",
			),
		],
		again: "Text zur Republik noch einmal lesen",
		jobs: [
			"Übersetze beide Sätze und erkläre, wie Senat, Volksversammlung und Volkstribunat zusammenwirkten",
			"Nenne eine innen- und eine außenpolitische Entwicklung und vergleiche die Machtbegrenzung mit heute",
		],
		starts: [
			"~Nachdem die Bürger die Könige vertrieben hatten, …",
			"~Die Begrenzung der Macht erinnert an heute, weil …",
		],
		topic: "Frühe Republik & Ständekämpfe",
		card: ["Tribūnī plēbis cīvēs dēfendēbant.", "Die Volkstribunen verteidigten die Bürger."],
	},

	/* ---------- 33. l6-werte-familie ---------- */
	{
		id: "l6-werte-familie",
		picture: familieScene,
		finalLook: "3",
		hook: "Warum hatte Cicero drei Namen — und seine Tochter nur einen? Klick alle drei Tafeln im Atrium an!",
		found: "pietās ist Pflichtgefühl gegen Götter, Eltern und Staat; die familia stand unter dem pater familiās; ein männlicher Bürger trug tria nōmina (Praenomen + Nomen gentile + Cognomen), Töchter die weibliche Form des Sippennamens.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. *pietās*",
					say: "*pietās* bedeutet Pflichtbewusstsein und Ehrfurcht gegen Götter, Eltern und Staat — Vorbild ist Aeneas!",
				},
				{
					text: "~2. *familia* & *pater familiās*",
					say: "Die römische *familia* war die ganze Hausgemeinschaft (Eltern, Kinder, Sklaven) unter der Leitung des *pater familiās*.",
				},
				{
					text: "~3. *tria nōmina*",
					say: "*Mārcus* (Vorname) + *Tullius* (Sippenname) + *Cicerō* (Beiname) — seine Tochter hieß nach der Sippe *Tullia*!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Der Leitwert pietās",
				look: "1",
				text: "*pietās* ist mehr als Frömmigkeit: Es bezeichnet Pflichtbewusstsein und Ehrfurcht gegenüber Göttern, Eltern und Staat. Das große Vorbild ist Aeneas, der seinen alten Vater aus dem brennenden Troja trägt (*Aenēās pietāte clārus patrem suum ē flammīs portat*).",
				chips: [
					[
						c("verb", "pietās", "Götter · Eltern · Staat"),
						c("nom", "~Vorbild: Aeneas"),
					],
				],
			},
			{
				kind: "text",
				title: "Die römische familia & der pater familiās",
				look: "2",
				text: "Anders als eine heutige Kleinfamilie umfasste die römische *familia* die gesamte Hausgemeinschaft einschließlich der Sklaven. An ihrer Spitze stand das Familienoberhaupt, der *pater familiās*, der weitreichende rechtliche Macht besaß (*Pater familiās domum regit*).",
				chips: [
					[
						c("nom", "pater familiās", "Familienoberhaupt"),
						c("abl", "familia", "ganze Hausgemeinschaft"),
					],
				],
			},
			{
				kind: "text",
				title: "Das dreiteilige Namenssystem (tria nōmina)",
				look: "3",
				text: "Ein römischer Bürger trug meist drei Namen (*tria nōmina*): 1. Praenomen (Vorname: *Mārcus*), 2. Nomen gentile (Sippenname: *Tullius*), 3. Cognomen (Beiname: *Cicerō*). Töchter bekamen die weibliche Form des Sippennamens: Ciceros Tochter hieß *Tullia*.",
				chips: [
					[
						c("nom", "Mārcus", "Praenomen"),
						c("dat", "Tullius", "Nomen gentile"),
						c("gen", "Cicerō", "Cognomen"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Tria nōmina zerlegen",
				"Ordne jeden Namensteil aus *Mārcus Tullius Cicerō* und *Gāius Iūlius Caesar* richtig zu.",
				[
					["prae", "Praenomen (Vorname)", "nom"],
					["gent", "Nomen gentile (Sippe)", "dat"],
					["cog", "Cognomen (Beiname)", "gen"],
				],
				[
					["Mārcus", "prae", "Mārcus ist der persönliche Vorname (Praenomen)."],
					["Tullius", "gent", "Tullius ist der Sippenname (Nomen gentile)."],
					["Cicerō", "cog", "Cicerō ist der Beiname (Cognomen)."],
					["Iūlius", "gent", "Iūlius ist der Sippenname der Julier."],
				],
				"Praenomen, Nomen gentile und Cognomen sitzen sicher!",
			),
			talk(
				"Familie damals und heute",
				"Prüfe zweimal den Unterschied zwischen antiker *familia* und heutiger Familie.",
				"mater",
				"iulia",
				[
					[
						"Wie hieß die Tochter von *Mārcus Tullius Cicerō*, und woher stammte ihr Name?",
						[
							[
								"~Tullia — die weibliche Form seines Sippennamens (Nomen gentile) *Tullius*.",
								"Genau! Töchter trugen den Sippennamen der Familie im Femininum.",
								true,
							],
							[
								"~Mārca — nach seinem Cognomen.",
								"Mārcus war das Praenomen; Töchter bekamen die weibliche Form des Sippennamens (Tullia).",
							],
							[
								"~Cicerōna — sie erfand einen ganz neuen Namen.",
								"Nein, sie hieß Tullia nach dem Nomen gentile Tullius.",
							],
						],
					],
					[
						"Worin unterscheidet sich eine heutige Familie rechtlich klar von der römischen *familia*?",
						[
							[
								"~Heute haben Eltern gleiche Rechte, Kinder Schutzrechte und niemand besitzt Sklaven.",
								"In Rom lag fast die gesamte Hausgewalt allein beim pater familiās.",
								true,
							],
							[
								"~Heute gehören auch Sklaven zur Familie.",
								"Sklaverei ist heute mit Menschenrechten unvereinbar und verboten.",
							],
							[
								"~In Rom hatten Kinder und Sklaven mehr Rechte als der Vater.",
								"Der pater familiās hatte die umfassende Befehlsgewalt im Haus.",
							],
						],
					],
				],
				"Historisch genau vergleichen hilft, beide Welten klar zu sehen!",
				"Werte, Familie und Namenssystem sitzen!",
			),
			mixer(
				"Aeneas und die pietās",
				"Übersetze *Aenēās pietāte clārus patrem suum ē flammīs portat*.",
				null,
				[
					[
						"Aeneas, ",
						[
							["~berühmt für seine *pietās*,", "pietāte clārus (Abl. + Adj.).", true],
							["~ohne seine Eltern,", "pietāte clārus = durch Pflichtgefühl berühmt."],
							["~wütend auf die Götter,", "pietās ist gerade Ehrfurcht und Pflichtgefühl."],
						],
						" ",
					],
					[
						"",
						[
							["~trägt seinen Vater", "patrem suum portat.", true],
							["~ruft seinen Freund", "patrem = Vater, portat = trägt."],
							["~sucht sein Schiff", "suum bezieht sich auf Aeneas’ eigenen Vater."],
						],
						" ",
					],
					[
						"",
						[
							["~aus den Flammen.", "ē flammīs = aus den Flammen (ē + Abl.).", true],
							["~in die Flammen.", "ē/ex bedeutet „aus ... heraus“."],
							["~über den Fluss.", "flammīs = Flammen (Abl. Pl.)."],
						],
						"",
					],
				],
				"Genau übersetzt: Aeneas, berühmt für seine pietās, trägt seinen Vater aus den Flammen!",
			),
		],
		tips: [
			"Denke an die drei Pfeiler von *pietās*: Götter, Eltern, Staat.",
			"Der Sippenname steht in der Mitte — und lebt in *Tullia* weiter.",
			"Zwei lateinische Wörter: „Vater der Hausgemeinschaft“.",
		],
		slips: [
			"*pietās* bezeichnet Pflichtgefühl gegenüber Göttern, Eltern und Staat, nicht bloßes Mitleid.",
			"Reichtum hat mit dem moralischen Leitwert *pietās* nichts zu tun.",
		],
		extra: reqChoice(
			"p3",
			"Aus welchen drei Teilen bestand ein vollständiger römischer Bürgername (*tria nōmina*)?",
			"~Praenomen (Vorname), Nomen gentile (Sippenname) und Cognomen (Beiname)",
			[
				["~Titel, Beruf und Geburtsstadt", "Die tria nōmina waren Vorname, Sippenname und Beiname."],
				["~Nur drei verschiedene Vornamen", "Der zweite Teil nannte stets die Sippe (gens)."],
			],
			"Vorname (Praenomen), Sippenname (Nomen gentile) und Beiname (Cognomen) bilden die *tria nōmina*.",
			"Zerlege *Mārcus Tullius Cicerō* in seine drei Teile.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie würde sehr wahrscheinlich die Tochter von *Gāius Iūlius Caesar* nach römischem Namensbrauch heißen?",
				"~Iūlia (weibliche Form des Sippennamens *Iūlius*)",
				[
					["~Gāia Caesara", "Römische Töchter erhielten das weibliche Nomen gentile, nicht Vor- und Beinamen."],
					["~Tullia", "Tullia gehört zur Sippe der Tullier (z. B. Cicero)."],
				],
				"Die weibliche Form des Sippennamens *Iūlius* lautet *Iūlia* — so hieß tatsächlich Caesars Tochter!",
			),
			bonusType(
				"b2",
				"Welches lateinische Wort bezeichnet den Beinamen (wie *Cicerō* oder *Caesar*) im dreiteiligen Namenssystem?",
				["cognomen", "cognōmen"],
				"Der dritte Namensteil heißt *Cognomen* (Beiname), der erste *Praenomen* und der zweite *Nomen gentile*.",
				"Das Wort beginnt mit C und enthält *-nōmen*.",
			),
		],
		again: "Text zu Familie & Namen öffnen",
		jobs: [
			"Übersetze den Text und ordne *Mārcus*, *Tullius*, *Cicerō* und *Tullia* dem Namenssystem zu",
			"Vergleiche die römische *familia* unter dem *pater familiās* kritisch mit einer heutigen Familie",
		],
		starts: [
			"~Das Familienoberhaupt lenkt das Haus …",
			"~Im Unterschied zu Rom haben heute …",
		],
		topic: "Werte, Familie & Namen",
		card: ["Pater familiās domum regit.", "Das Familienoberhaupt leitet das Haus."],
	},

	/* ---------- 34. l6-sklaven-gladiatoren ---------- */
	{
		id: "l6-sklaven-gladiatoren",
		picture: sklavenScene,
		finalLook: "2",
		hook: "Schon an der Kleidung sah man in Rom sofort den gesellschaftlichen Stand — klick alle drei Figuren an!",
		found: "Sklaven waren unfrei und rechtlich Besitz ihres Herrn (manche wurden als lībertī freigelassen); Gladiatoren kämpften in der Arena. Die Kleidung zeigte den Stand: Tunika (alle), Toga (Bürger), Stola (verheiratete Bürgerin).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Tunika (alle)",
					say: "Die einfache *tunica* war das alltägliche Untergewand — sie trugen Sklaven ebenso wie Senatoren!",
				},
				{
					text: "~2. Toga (Bürger)",
					say: "Nur ein freier männlicher römischer Bürger durfte bei offiziellen Anlässen die schwere wollene *toga* tragen!",
				},
				{
					text: "~3. Stola (Bürgerin)",
					say: "Die *stola* war das lange, ehrenvolle Übergewand der verheirateten römischen Bürgerin (*mātrōna*).",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Sklaverei im antiken Rom",
				look: "1",
				text: "Sklaven (*servī*) bildeten die Arbeitsbasis Roms (*Multī servī in agrīs et domibus labōrant*). Rechtlich waren sie unfrei und galten als Besitz ihres Herrn. Ihr Alltag war sehr unterschiedlich: Gebildete Haussklaven lebten geschützter als Sklaven in Bergwerken oder auf Großgütern; manche wurden später als *lībertī* (Freigelassene) frei.",
				chips: [
					[
						c("verb", "servī", "rechtlich Besitz"),
						c("nom", "lībertī", "Freigelassene"),
					],
				],
			},
			{
				kind: "text",
				title: "Gladiatorenkämpfe & heutige Bewertung",
				look: "2",
				text: "Gladiatoren (meist Sklaven oder Kriegsgefangene) mussten im Amphitheater auf Leben und Tod kämpfen, während tausende Zuschauer zusahen (*Gladiātōrēs in arēnā pugnant, dum populus spectat*). Aus heutiger Sicht sind Sklaverei und Kämpfe auf Leben und Tod mit der Menschenwürde unvereinbar — ganz anders als heutiger Sport mit Schutzregeln.",
				chips: [
					[
						c("verb", "arēna", "Kämpfe auf Leben & Tod"),
						c("gen", "~Heute: Menschenwürde"),
					],
				],
			},
			{
				kind: "text",
				title: "Kleidung als Standeszeichen",
				look: "3",
				text: "Drei Kleidungsstücke zeigten in Rom sofort die Stellung eines Menschen: Die schlichte Tunika (*tunica*) trugen alle im Alltag. Die Toga (*toga*) war freien männlichen Bürgern bei offiziellen Anlässen vorbehalten (*Cīvis Rōmānus togam pūram gerit*). Die Stola (*stola*) trug die verheiratete Bürgerin (*mātrōna stolam induit*).",
				chips: [
					[
						c("acc", "tunica", "alle im Alltag"),
						c("nom", "toga", "freier Bürger"),
						c("dat", "stola", "verheiratete Bürgerin"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Kleidung und Stand zuordnen",
				"Ordne jedes Merkmal dem passenden Kleidungsstück zu.",
				[
					["tun", "Tunika", "acc"],
					["tog", "Toga", "nom"],
					["sto", "Stola", "dat"],
				],
				[
					["~Alltags-Untergewand für alle", "tun", "Sklaven und Senatoren trugen beide eine Tunika."],
					["~Nur für freie männliche Bürger", "tog", "Die Toga war das offizielle Bürgerkleid."],
					["~Langes Gewand der *mātrōna*", "sto", "Die Stola kennzeichnete verheiratete Bürgerinnen."],
					["Cīvis Rōmānus … gerit", "tog", "Der römische Bürger trägt eine schlichte Toga."],
				],
				"Tunika, Toga und Stola sauber unterschieden!",
			),
			talk(
				"Lebenswelten kritisch bewerten",
				"Beantworte beide Fragen zu Sklaverei und Gladiatoren.",
				"iulia",
				"quintus",
				[
					[
						"Hatten alle Sklaven in Rom denselben Alltag?",
						[
							[
								"~Nein: Haussklaven (z. B. Lehrer) hatten oft erträglichere Bedingungen als Sklaven in Bergwerken — aber rechtlos waren alle.",
								"Wichtige Unterscheidung: unterschiedliche Arbeitsbedingungen, aber gemeinsame Unfreiheit!",
								true,
							],
							[
								"~Ja, alle Sklaven kämpften jeden Tag im Kolosseum.",
								"Die meisten arbeiteten in Haushalten, Werkstätten, auf Feldern oder in Bergwerken.",
							],
							[
								"~Ja, Sklaven durften wie freie Bürger die Toga tragen und abstimmen.",
								"Sklaven besaßen kein Bürgerrecht und durften keine Toga tragen.",
							],
						],
					],
					[
						"Was trennt Gladiatorenspiele grundsätzlich von einem modernen Stadion-Sportereignis?",
						[
							[
								"~Gladiatoren kämpften unfrei auf Leben und Tod; heutiger Sport achtet die Menschenwürde und schützt Gesundheit.",
								"Genau das ist der entscheidende Wertemaßstab heute!",
								true,
							],
							[
								"~In Rom gab es gar keine Zuschauer in der Arena.",
								"Im Kolosseum saßen zehntausende Zuschauer.",
							],
							[
								"~Heutiger Sport findet nur ohne Regeln statt.",
								"Gerade feste Schutzregeln bewahren heute die Sportler.",
							],
						],
					],
				],
				"Geschichtswissen bedeutet: Fakten genau kennen und aus heutiger Sicht begründet bewerten!",
				"Lebensbedingungen und Standeszeichen sitzen!",
			),
			mixer(
				"Alltagssatz übersetzen",
				"Übersetze *Gladiātōrēs in arēnā pugnant, dum populus spectat*.",
				null,
				[
					[
						"Die Gladiatoren ",
						[
							["~kämpfen in der Arena,", "in arēnā pugnant.", true],
							["~arbeiten auf dem Feld,", "arēna = Sandplatz / Arena, pugnant = kämpfen."],
							["~lesen im Senat,", "pugnant bedeutet „kämpfen“."],
						],
						" ",
					],
					[
						"",
						[
							["~während", "dum = während (gleichzeitig).", true],
							["~obwohl", "obwohl wäre quamquam."],
							["~nachdem", "nachdem wäre postquam."],
						],
						" ",
					],
					[
						"",
						[
							["~das Volk zuschaut.", "populus spectat (3. Sg. Präs.).", true],
							["~der König schläft.", "populus = Volk, spectat = schaut zu."],
							["~die Sklaven fliehen.", "populus ist Singular."],
						],
						"",
					],
				],
				"Genau übersetzt: Die Gladiatoren kämpfen in der Arena, während das Volk zuschaut.",
			),
		],
		tips: [
			"Welches weite weiße Wollgewand trug nur der freie römische Bürger?",
			"Im Materialtext heißt es: *mātrōna ___ induit*.",
			"Das einfache Hemdgewand darunter trugen wirklich alle.",
		],
		slips: [
			"Die Tunika trugen alle Menschen im Alltag, auch Sklaven.",
			"Die Stola war das Gewand der verheirateten Bürgerin.",
		],
		extra: reqChoice(
			"p3",
			"Welche rechtliche Stellung hatten Sklaven (*servī*) im antiken Rom?",
			"~Sie waren unfrei und rechtlich Besitz ihres Herrn; manche wurden später als *lībertī* freigelassen",
			[
				["~Sie waren vollberechtigte Senatoren mit Vetorecht", "Nur freie Bürger konnten Ämter bekleiden."],
				["~Sie waren bezahlte Beamte der Volksversammlung", "Sklaven hatten keine Bürgerrechte und keinen Arbeitsvertrag."],
			],
			"Sklaven galten rechtlich als Besitz; durch Freilassung konnten manche zu *lībertī* werden.",
			"Erinnere dich an die Begriffe *servī* und *lībertī* aus Schritt 2.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie nennt man im Lateinischen ehemalige Sklaven, die von ihrem Herrn freigelassen wurden?",
				"~lībertī (Freigelassene)",
				[
					["~patriciī (Patrizier)", "Patrizier waren der römische Altadel."],
					["~tribūnī (Tribunen)", "Tribunen waren gewählte Amtsträger der Republik."],
				],
				"*lībertī* (von *līber* = frei) waren freigelassene Sklaven.",
			),
			bonusType(
				"b2",
				"Welches lateinische Wort im Materialtext (*mātrōna stolam induit*) bezeichnet die verheiratete römische Bürgerin?",
				["matrona", "mātrōna"],
				"*mātrōna* ist die verheiratete römische Bürgerin, die die *stola* trug.",
				"Es ist das Subjekt im letzten Satz des Materialtexts.",
			),
		],
		again: "Text über Alltag & Kleidung öffnen",
		jobs: [
			"Übersetze alle drei Sätze und vergleiche den Alltag von Sklaven im Haushalt und in Bergwerken",
			"Bewerte Gladiatorenkämpfe und Sklaverei aus heutiger Sicht (Menschenwürde, Sport)",
		],
		starts: [
			"~Viele Sklaven arbeiten auf den Feldern …",
			"~Aus heutiger Sicht sind Gladiatorenkämpfe und Sklaverei …",
		],
		topic: "Sklaven, Gladiatoren & Kleidung",
		card: ["Cīvis Rōmānus togam pūram gerit.", "Der römische Bürger trägt eine schlichte Toga."],
	},

	/* ---------- 35. l6-schule-kalender ---------- */
	{
		id: "l6-schule-kalender",
		picture: schuleKalenderScene,
		finalLook: "3",
		hook: "Keine Hefte, kein Radiergummi und der September als 7. Monat! Klick alle drei Tafeln des Magisters an.",
		found: "Römische Kinder schrieben mit dem stilus auf eine löschbare Wachstafel (tabula cērāta), Bücher waren Papyrusrollen (volūmen). Der Monat hatte drei Stichtage (Kalenden, Nonen, Iden) und das alte Jahr begann im März.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Wachstafel & *stilus*",
					say: "Auf der *tabula cērāta* schrieb man mit der spitzen Seite des *stilus* — Fehler glättete man einfach mit dem flachen Ende!",
				},
				{
					text: "~2. Schule & *volūmen*",
					say: "Es gab keine allgemeine Schulpflicht: *lūdī magister* (Lesen/Rechnen), *grammaticus* (Literatur), *rhētor* (Redekunst); Bücher waren Papyrusrollen (*volūmen*).",
				},
				{
					text: "~3. Römischer Kalender",
					say: "Jeder Monat hatte drei Stichtage: Kalenden (1.), Nonen (5./7.) und Iden (13./15.) — und weil das alte Jahr im März begann, war der September der 7. Monat!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Schreiben auf Wachstafel & Papyrusrolle",
				look: "1",
				text: "Papyrus war teuer. Deshalb übten Schüler auf einer Wachstafel (*tabula cērāta*) mit einem Metall- oder Knochengriffel (*stilus*): Bei Fehlern drehte man den *stilus* um und strich das Wachs wieder glatt (*Sī errāverint, stilō cēram vertunt*). Fertige Bücher waren Papyrusrollen (*volūmen*).",
				chips: [
					[
						c("nom", "tabula cērāta", "Wachstafel"),
						c("abl", "stilus", "Griffel"),
						c("acc", "volūmen", "Papyrusrolle"),
					],
				],
			},
			{
				kind: "text",
				title: "Römische Schule im Vergleich zu heute",
				look: "2",
				text: "In Rom gab es keine allgemeine Schulpflicht; Eltern bezahlten den Lehrer privat. Der Unterricht verlief in drei Stufen: *lūdī magister* (Elementarunterricht), *grammaticus* (Sprache & Dichtung) und *rhētor* (Redekunst) — oft schon ab dem frühen Morgen mit viel Auswendiglernen.",
				chips: [
					[
						c("nom", "lūdī magister"),
						c("dat", "grammaticus"),
						c("verb", "rhētor"),
					],
				],
			},
			{
				kind: "text",
				title: "Kalender: Stichtage, März & a.u.c.",
				look: "3",
				text: "Statt alle Tage von 1 bis 31 durchzuzählen, orientierten sich die Römer an drei Stichtagen: Kalenden (1.), Nonen (5. bzw. 7.) und Iden (13. bzw. 15.). Das alte Jahr begann im März — daher heißen September (7.), Oktober (8.), November (9.) und Dezember (10.) nach lateinischen Zahlen! Jahre zählte man auch *a.u.c.* (*ab urbe conditā* = ab der Gründung Roms 753 v. Chr.).",
				chips: [
					[
						c("abl", "~Kalenden · Nonen · Iden"),
						c("verb", "a.u.c.", "ab urbe conditā"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Schreibzeug, Schule & Kalender ordnen",
				"Ordne jeden lateinischen Begriff der passenden Kategorie zu.",
				[
					["schr", "Schreiben & Buch", "nom"],
					["kal", "Kalender & Zeitrechnung", "abl"],
				],
				[
					["tabula cērāta", "schr", "Wiederverwendbare Wachstafel der Schüler."],
					["stilus", "schr", "Griffel mit Spitze zum Ritzen und Spatel zum Glätten."],
					["volūmen", "schr", "Gerolltes Buch aus Papyrus."],
					["~Kalenden, Nonen, Iden", "kal", "Die drei Stichtage jedes römischen Monats."],
				],
				"Wachstafel, Papyrusrolle und Kalenderbegriffe sauber getrennt!",
			),
			talk(
				"Zeitreise in den Lūdus",
				"Antworte dem Magister auf zwei Fragen zu Schule und Kalender.",
				"magister",
				"quintus",
				[
					[
						"Welchen praktischen Vorteil hatte die *tabula cērāta* mit *stilus* gegenüber Papyrus?",
						[
							[
								"~Fehler ließen sich im Wachs sofort wieder glätten und die Tafel unzählige Male neu verwenden.",
								"Genau — Papyrus war teuer und nur für fertige Briefe und Rollen gedacht!",
								true,
							],
							[
								"~Wachstafeln leuchteten von selbst im Dunkeln.",
								"Der Vorteil lag in der Korrigierbarkeit und Wiederverwendbarkeit.",
							],
							[
								"~Auf Wachs konnte man Fehler nie verbessern.",
								"Mit dem flachen Ende des stilus strich man das Wachs glatt.",
							],
						],
					],
					[
						"Und worin unterscheidet sich dein heutiger Schultag deutlich von meiner römischen Schule?",
						[
							[
								"~Heute gibt es Schulpflicht für alle Kinder, gedruckte Bücher/Hefte und keine Prügelstrafe.",
								"In Rom zahlten Eltern privat, und nicht alle Kinder konnten eine Schule besuchen.",
								true,
							],
							[
								"~In Rom hatten alle Kinder kostenlose Schulbücher und Schulpflicht.",
								"Eine allgemeine staatliche Schulpflicht gab es im antiken Rom nicht.",
							],
							[
								"~Heute schreiben wir ausschließlich auf Wachstafeln.",
								"Heute nutzen wir Papierhefte, Bücher und digitale Medien.",
							],
						],
					],
				],
				"Gut verglichen — und vergiss beim Lesen nicht den Unterschied zwischen Rolle und Buch!",
				"Schule, Schreibzeug und Kalender sitzen!",
			),
			mixer(
				"Schulszene übersetzen",
				"Übersetze *Puerī in tabulā cērātā stilō scrībunt; Cicerō in volūmine legere solet*.",
				null,
				[
					[
						"Die Jungen schreiben ",
						[
							["~mit dem Griffel auf einer Wachstafel;", "in tabulā cērātā + stilō (Mittel ohne cum!).", true],
							["~mit Tinte in ein Heft;", "tabula cērāta = Wachstafel, stilus = Griffel."],
							["~ohne Griffel auf eine Säule;", "stilō ist bloßer Ablativ des Mittels."],
						],
						" ",
					],
					[
						"Cicero ",
						[
							["~pflegt in einer Buchrolle zu lesen.", "in volūmine legere solet.", true],
							["~schreibt niemals einen Brief.", "solet + Inf. = er pflegt zu ..."],
							["~zerstört die Wachstafel.", "legere = lesen, volūmen = Papyrusrolle."],
						],
						"",
					],
				],
				"Beide Sätze sitzen — inklusive Ablativ des Mittels (*stilō*)!",
			),
		],
		tips: [
			"Zähle ab März durch: März (1), April (2), Mai (3), Juni (4), Juli (5), August (6), September (7)!",
			"Unser deutsches Wort „Stil“ kommt von diesem Griffel.",
			"*ab urbe conditā* bedeutet „seit der Gründung der Stadt (Rom)“.",
		],
		slips: [
			"Der römische Kalender kannte 12 Monate — der Jahresbeginn lag früher im März.",
			"Die Monatsnamen stammen aus der römischen Antike, nicht aus dem Mittelalter.",
		],
		extra: reqChoice(
			"p3",
			"Wie hießen die drei Stichtage jedes römischen Monats?",
			"~Kalenden (1.), Nonen (5./7.) und Iden (13./15.)",
			[
				["~Montag, Mittwoch und Sonntag", "Das sind Wochentage, keine römischen Monats-Stichtage."],
				["~Frühling, Sommer und Herbst", "Das sind Jahreszeiten."],
			],
			"Kalenden (1.), Nonen (5. oder 7.) und Iden (13. oder 15.) teilten jeden römischen Monat.",
			"Denke auch an die berühmten „Iden des März“ (15. März).",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welches moderne deutsche Wort leitet sich vom lateinischen *volūmen* (gerolltes Buch) ab?",
				"~Volumen (ursprünglich: eine gerollte Schriftrolle / ein Band)",
				[
					["~Kalender", "Kalender leitet sich von Kalendae (dem 1. Tag des Monats) ab."],
					["~Stil", "Stil leitet sich vom Schreibgriffel stilus ab."],
				],
				"*volūmen* (zu *volvere* = rollen) lebt in „Volumen“ weiter — und *stilus* in „Stil“, *Kalendae* in „Kalender“!",
			),
			bonusType(
				"b2",
				"Welches deutsche Wort für „Schreibart / Ausdrucksweise“ stammt direkt vom römischen Schreibgriffel *stilus* ab?",
				["stil", "der stil"],
				"Vom Griffel *stilus* stammt unser Wort „Stil“ — wer gut mit dem *stilus* umging, hatte einen guten Stil!",
				"Schreibe die ersten vier Buchstaben von *stilus* groß.",
			),
		],
		again: "Schul-Text noch einmal lesen",
		jobs: [
			"Übersetze den Text und erkläre den Vorteil der Wachstafel mit Griffel gegenüber Papyrus",
			"Vergleiche deinen eigenen Schultag (Schulpflicht, Bücher, Hefte) mit der römischen Schule",
		],
		starts: [
			"~Die Jungen schreiben auf einer Wachstafel …",
			"~Im Unterschied zur römischen Schule gilt heute …",
		],
		topic: "Schule, Bücher & Kalender",
		card: ["Puerī in tabulā cērātā stilō scrībunt.", "Die Jungen schreiben mit dem Griffel auf eine Wachstafel."],
	},
];
