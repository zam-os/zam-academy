// Stage 6 (Rom, Italien, Pompeji & Rezeption — Aquaeductus): 5 studio lessons.
import {
	italienScene,
	kunstScene,
	romBautenScene,
	romTopografieScene,
	vesuvScene,
} from "../scenes/roma";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusType,
	c,
	mixer,
	place,
	reqChoice,
	spot,
	talk,
} from "./make";

export const ROMA: StudioLesson[] = [
	/* ---------- 26. l6-rom-topografie ---------- */
	{
		id: "l6-rom-topografie",
		picture: romTopografieScene,
		finalLook: "1",
		hook: "Warum wuchs gerade an dieser Flussbiegung das *caput mundi*? Klick alle drei Orte auf der Rom-Karte an!",
		found: "Sieben Hügel schützten vor Hochwasser und Angriffen, der Tiber verband Rom mit dem Hafen Ostia; oben lag das Kapitol (Tempel des Iuppiter), unten das Forum Romanum.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. *Capitōlium*",
					say: "Auf dem Kapitol thronte der Haupttempel des *Iuppiter Optimus Maximus* — Roms höchstes Staatsheiligtum!",
				},
				{
					text: "~2. *Forum Rōmānum*",
					say: "Im Tal zwischen den Hügeln lag das *Forum Rōmānum* als politischer, rechtlicher und wirtschaftlicher Mittelpunkt.",
				},
				{
					text: "~3. Tiber & Ostia",
					say: "Über den *Tiber* gelangten Schiffe und Handelswaren direkt vom Mittelmeerhafen *Ostia* bis nach Rom!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "caput mundi auf sieben Hügeln",
				look: "1",
				text: "Rom erhielt den Ehrentitel *caput mundi* („Haupt / Mittelpunkt der Welt“). Die Lage auf den sieben Hügeln (*in septem collibus*) schützte die Bewohner vor Hochwasser und Angreifern.",
				chips: [
					[
						c("nom", "caput mundi", "Haupt der Welt"),
						c("abl", "in septem collibus", "auf 7 Hügeln"),
					],
				],
			},
			{
				kind: "text",
				title: "Kapitol oben, Forum Romanum unten",
				look: "2",
				text: "Auf dem *Capitōlium* stand der große Tempel des *Iuppiter Optimus Maximus* (*In Capitōliō templum Iovis stat*). Darunter im Tal versammelten sich Senatoren und Bürger auf dem *Forum Rōmānum* zu Reden, Abstimmungen und Handel.",
				chips: [
					[
						c("verb", "Capitōlium", "Iuppitertempel"),
						c("nom", "Forum Rōmānum", "Politik & Markt"),
					],
				],
			},
			{
				kind: "text",
				title: "Der Tiber und der Hafen Ostia",
				look: "3",
				text: "Der Fluss *Tiberis* bot eine schiffbare Verbindung zum Meer und zum antiken Hafen *Ostia* an der Tibermündung — zugleich lag Rom weit genug im Landesinneren, um vor Seeräubern geschützt zu sein.",
				chips: [
					[
						c("abl", "flūmen Tiberis", "Handelsweg"),
						c("nom", "Ostia", "Hafen an der Mündung"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Orientierung auf der Rom-Karte",
				"Tippe den gesuchten Ort direkt auf der Karte an.",
				"0",
				[
					["kap", 420, 108, "Capitōlium", 62],
					["for", 434, 260, "Forum Rōmānum", 58],
					["tib", 142, 336, "Tiber Richtung Ostia", 66],
				],
				[
					[
						"Wo stand der große Tempel des Iuppiter Optimus Maximus?",
						"kap",
						"Suche oben den Hügel mit dem Tempel: Capitōlium.",
					],
					[
						"Wo berieten Senatoren und versammelten sich die Bürger im Tal?",
						"for",
						"Schau unterhalb des Kapitols ins Tal: Forum Rōmānum.",
					],
					[
						"Welcher Weg führte per Schiff von Rom bis zum Hafen Ostia?",
						"tib",
						"Tippe unten links auf den Tiber Richtung Ostia.",
					],
				],
				"Du findest dich im antiken Rom bestens zurecht!",
			),
			place(
				"boxes",
				"Aufgaben im Stadtbild trennen",
				"Ordne jede Beschreibung dem passenden Ort Roms zu.",
				[
					["kap", "Kapitol", "verb"],
					["for", "Forum Romanum", "nom"],
					["ost", "Tiber & Ostia", "abl"],
				],
				[
					["~Tempel des Iuppiter", "kap", "Das Staatsheiligtum stand auf dem Kapitol."],
					["~Reden der Senatoren", "for", "Politik und Debatten fanden auf dem Forum statt."],
					["~Handelshafen an der Mündung", "ost", "Ostia war Roms Hafen an der Tibermündung."],
					["~Gerichts- und Marktplatz", "for", "Das Forum war das Zentrum des öffentlichen Lebens."],
				],
				"Kapitol, Forum und Tiber/Ostia sauber unterschieden!",
			),
			talk(
				"Stadtplanung mit Quintus",
				"Begründe zweimal, warum Roms Lage so günstig war.",
				"quintus",
				"iulia",
				[
					[
						"Warum bauten die frühen Römer ihre Häuser auf den sieben Hügeln statt ganz unten am Flussufer?",
						[
							[
								"~Die Hügel schützten vor Hochwasser des Tibers und vor Angriffen.",
								"Genau — ein doppelter natürlicher Schutz!",
								true,
							],
							[
								"~Weil es am Tiber überhaupt kein Wasser gab.",
								"Der Tiber führte im Gegenteil oft Hochwasser.",
							],
							[
								"~Weil Rom direkt an den Alpen lag.",
								"Rom liegt in Mittelitalien (Latium), weit südlich der Alpen.",
							],
						],
					],
					[
						"Und warum war *Ostia* für das Wachstum Roms so wichtig?",
						[
							[
								"~Über den Hafen Ostia und den Tiber kamen Getreide und Handelswaren in die Stadt.",
								"Die Schiffsanbindung sicherte Versorgung und Handel!",
								true,
							],
							[
								"~Weil in Ostia die sieben Hügel Roms standen.",
								"Ostia lag an der Küste an der Tibermündung.",
							],
							[
								"~Weil dort das Kapitol gebaut wurde.",
								"Das Kapitol ist einer der sieben Hügel in Rom.",
							],
						],
					],
				],
				"Schutz durch Hügel plus Handel über Tiber und Ostia — so entstand das caput mundi!",
				"Die Standortvorteile Roms sind klar!",
			),
		],
		tips: [
			"*caput* bedeutet „Kopf / Haupt“, *mundī* (Genitiv) „der Welt“.",
			"Der Name des Hafens an der Tibermündung kommt von *ōstium* (Mündung).",
			"Schau auf das höchste Staatsheiligtum der Rom-Karte.",
		],
		slips: [
			"*caput* bedeutet „Haupt“, nicht „Hafen“.",
			"*mundī* bedeutet „der Welt“, nicht „der Götter“.",
		],
		extra: reqChoice(
			"p3",
			"Welche geographischen Vorteile bot Roms Lage an den sieben Hügeln und dem Tiber?",
			"~Schutz vor Hochwasser und Angriffen sowie Schiffsanbindung zum Hafen Ostia",
			[
				["~Direkte Lage auf einer Insel mitten im Atlantik", "Rom liegt im Landesinneren Italiens am Tiber."],
				["~Völlige Abschottung ohne jeden Zugang zu einem Fluss oder Meer", "Gerade der Tiber und Ostia verbanden Rom mit dem Mittelmeer."],
			],
			"Die sieben Hügel boten Schutz, der Tiber und Ostia ermöglichten Handel und Versorgung.",
			"Kombiniere den Vorteil der Hügel mit dem Vorteil des Flusses.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie übersetzt du den lateinischen Satz *In Capitōliō templum Iovis stat* genau?",
				"~Auf dem Kapitol steht der Tempel des Jupiter.",
				[
					["~Zum Kapitol hin trägt der Tempel den Jupiter.", "in + Ablativ (Capitōliō) heißt „auf/in“ (Wo?), stat = steht."],
					["~Im Forum bauen die Bürger den Tempel Jupiters.", "Hier steht Capitōliō und stat (steht)."],
				],
				"*In Capitōliō* (Wo? Abl.) + *templum Iovis* (Gen. Sg. von *Iuppiter*) + *stat* (steht).",
			),
			bonusType(
				"b2",
				"Wie heißt der Fluss, an dem Rom liegt, im deutschen Namen?",
				["tiber", "der tiber"],
				"Rom liegt am *Tiber* (lateinisch *Tiberis*), der bei Ostia ins Tyrrhenische Meer mündet.",
				"Im Materialtext heißt er *flūmen Tiberim*.",
			),
		],
		again: "Rom-Text noch einmal lesen",
		jobs: [
			"Übersetze den Text und erkläre die unterschiedlichen Aufgaben von Kapitol und Forum Romanum",
			"Begründe an Hügel, Tiber und Ostia, warum Rom zum *caput mundi* wachsen konnte",
		],
		starts: [
			"~Rom liegt am Fluss Tiber …",
			"~Die geographische Lage war günstig, weil …",
		],
		topic: "Rom als caput mundi",
		card: ["Rōma in septem collibus iacet.", "Rom liegt auf sieben Hügeln."],
	},

	/* ---------- 27. l6-rom-bauten ---------- */
	{
		id: "l6-rom-bauten",
		picture: romBautenScene,
		finalLook: "1",
		hook: "Vier berühmte Großbauten Roms nutzen dasselbe geniale Bauelement — klick alle vier an und entdecke es!",
		found: "Rundbögen tragen Kolosseum (Gladiatorenspiele), Triumphbogen (Siegesdenkmal) und Aquädukte (Wasserleitungen); im Circus Maximus rasten Streitwagen, Thermen waren Bade- und Treffpunkte.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Aquädukt",
					say: "Über Reihen von Rundbögen leitete der *aquae ductus* frisches Quellwasser mit leichtem Gefälle in die Stadt!",
				},
				{
					text: "~Kolosseum",
					say: "Im großen Amphitheater (Kolosseum) sahen zehntausende Zuschauer Gladiatorenkämpfe und Tierhetzen.",
				},
				{
					text: "~Triumphbogen",
					say: "Ein Triumphbogen (z. B. der Konstantinsbogen) erinnerte als öffentliches Siegesdenkmal an militärische Erfolge.",
				},
				{
					text: "~Circus Maximus",
					say: "Zwischen Palatin und Aventin lag der *Circus Maximus* — die riesige Rennbahn für Wagenrennen!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Der Rundbogen als römisches Bauprinzip",
				look: "1",
				text: "Kolosseum, Triumphbogen und Aquädukt teilen ein römisches Markenzeichen: den Rundbogen (nicht den gotischen Spitzbogen!). Rundbögen verteilen gewaltige Lasten stabil auf Pfeiler und ermöglichen mehrstöckige Bauwerke.",
				chips: [
					[
						c("nom", "~Rundbogen", "römisches Merkmal"),
						c("abl", "~Aquädukt", "Wasser mit Gefälle"),
					],
				],
			},
			{
				kind: "text",
				title: "Freizeit & Spiele: Kolosseum, Circus, Thermen",
				look: "2",
				text: "Im Amphitheater (Kolosseum) fanden Gladiatorenspiele statt (*In amphitheātrō Rōmānī spectācula vident*). Im *Circus Maximus* zwischen Palatin und Aventin fuhren Wagenlenker (*aurīgae*) um die Wette. Thermen waren öffentliche Badeanlagen und soziale Treffpunkte — gespeist durch die Aquädukte!",
				chips: [
					[
						c("verb", "~Kolosseum", "Gladiatoren"),
						c("acc", "Circus Maximus", "Wagenrennen"),
						c("abl", "~Thermen", "Baden & Treffpunkt"),
					],
				],
			},
			{
				kind: "text",
				title: "Triumphbögen & Architektur bis heute",
				look: "3",
				text: "Ein Triumphbogen (wie der Konstantinsbogen neben dem Kolosseum) diente als weithin sichtbares Siegesdenkmal zur öffentlichen Erinnerung an militärische Erfolge. Bis heute erkennst du römische Bauideen — Rundbögen, Säulen, Kuppeln und Arenen — an Bahnhöfen, Museen und Stadien.",
				chips: [
					[
						c("dat", "~Triumphbogen", "Siegesdenkmal"),
						c("nom", "~Spuren heute", "Arenen & Bögen"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Bauwerke im Panorama erkennen",
				"Tippe das gesuchte römische Bauwerk direkt im Bild an.",
				"0",
				[
					["aq", 152, 180, "Aquädukt", 72],
					["ko", 420, 186, "Kolosseum", 68],
					["tr", 658, 180, "Triumphbogen", 68],
					["ci", 400, 356, "Circus Maximus", 56, 200],
				],
				[
					[
						"Welcher Bau leitete frisches Wasser über weite Strecken in die Thermen?",
						"aq",
						"Links siehst du die Wasserleitung auf Rundbögen: den Aquädukt.",
					],
					[
						"Welcher Bau diente als Siegesdenkmal für militärische Erfolge?",
						"tr",
						"Rechts steht der frei stehende Triumphbogen.",
					],
					[
						"Wo rasten die Wagenlenker zwischen Palatin und Aventin?",
						"ci",
						"Unten siehst du die langgestreckte Bahn des Circus Maximus.",
					],
				],
				"Alle Bauwerke sicher am Bild erkannt!",
			),
			place(
				"boxes",
				"Bauwerk und Funktion verbinden",
				"Ordne jede Aufgabe dem richtigen römischen Großbau zu.",
				[
					["kolo", "Kolosseum", "verb"],
					["therm", "Thermen & Aquädukt", "abl"],
					["circ", "Circus Maximus", "acc"],
				],
				[
					["~Gladiatorenspiele", "kolo", "Gladiatoren kämpften im Amphitheater."],
					["~Baden, Sport und Gespräch", "therm", "Thermen waren soziale Treffpunkte."],
					["~Wagenrennen mit Viergespannen", "circ", "Wagenrennen gehörten in den Circus Maximus."],
					["~Frischwasser mit leichtem Gefälle", "therm", "Aquädukte versorgten Brunnen und Thermen."],
				],
				"Funktionen der römischen Großbauten sitzen!",
			),
			mixer(
				"Lateinischen Bausatz übersetzen",
				"Setze die passende Übersetzung von *Aquae ductūs aquam pūram in thermās portant* zusammen.",
				null,
				[
					[
						"",
						[
							["~Aquädukte tragen", "aquae ductūs (Nom. Pl.) + portant.", true],
							["~Das Meer trägt", "aquae ductūs = Wasserleitungen / Aquädukte."],
							["~Ein Wagenlenker trägt", "Wagenlenker heißt aurīga."],
						],
						" ",
					],
					[
						"",
						[
							["~reines Wasser", "aquam pūram (Akk. Sg. f.).", true],
							["~große Steine", "aquam = Wasser, pūram = rein."],
							["~heiße Asche", "Es geht um Frischwasser."],
						],
						" ",
					],
					[
						"",
						[
							["~in die Thermen.", "in + Akkusativ thermās (Wohin?).", true],
							["~in den Senat.", "thermās = die Thermen (Badeanlagen)."],
							["~aus dem Forum.", "in + Akk. bedeutet „in ... hinein“."],
						],
						"",
					],
				],
				"Sauber übersetzt: Aquädukte tragen reines Wasser in die Thermen!",
			),
		],
		tips: [
			"*aqua* = Wasser, *dūcere* = führen: Wozu dient ein *aquae ductus*?",
			"Denke an die große Rennbahn mit zwei lateinischen Wörtern im Namen.",
			"Spitzbögen gehören zur Gotik; römische Bögen sind rund.",
		],
		slips: [
			"Die Rennbahn für Streitwagen war der Circus Maximus.",
			"Der Sitzungssaal des Senats war die Cūria.",
		],
		extra: reqChoice(
			"p3",
			"Wozu diente ein römischer Triumphbogen (z. B. der Konstantinsbogen in Rom)?",
			"~Als Siegesdenkmal zur öffentlichen Erinnerung an militärische Erfolge",
			[
				["~Als gedeckte Markthalle für frischen Fisch", "Für den Handel gab es Märkte und das Forum."],
				["~Als unterirdischer Kanal für Regenwasser", "Die Wasserversorgung übernahmen Aquädukte und Kloaken."],
			],
			"Triumphbögen hielten militärische Siege mit Inschriften und Reliefs im Stadtbild fest.",
			"Achte schon auf den ersten Teil des Wortes: Triumph-.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Warum kamen römische Aquädukte über viele Kilometer ohne elektrische Pumpen aus?",
				"~Sie nutzten ein gleichmäßiges leichtes Gefälle auf Brückenbögen und durch Tunnel",
				[
					["~Sie schöpften das Wasser mit Windmühlen über Berge", "Aquädukte arbeiteten allein mit Schwerkraft und Gefälle."],
					["~Sie ließen das Wasser nur bergauf fließen", "Wasser fließt durch Schwerkraft immer bergab."],
				],
				"Römische Ingenieure vermaßen ein konstantes Gefälle und überbrückten Täler mit Rundbögen.",
			),
			bonusType(
				"b2",
				"Wie heißen die öffentlichen römischen Bade- und Treffpunktanlagen auf Deutsch (Plural)?",
				["thermen", "die thermen"],
				"*Thermen* (lateinisch *thermae*) waren große öffentliche Bade-, Sport- und Begegnungsanlagen.",
				"Das lateinische Wort *in thermās* steht direkt im Materialtext.",
			),
		],
		again: "Text über die Großbauten öffnen",
		jobs: [
			"Übersetze den Text und ordne Kolosseum, Triumphbogen, Circus Maximus und Thermen ihrer Funktion zu",
			"Beschreibe ein modernes Gebäude, an dem du römische Architekturmerkmale erkennst",
		],
		starts: [
			"~Im Amphitheater sehen die Römer …",
			"~Ein modernes Bauwerk mit römischen Formen ist …",
		],
		topic: "Großbauten & Technik Roms",
		card: ["Aquae ductūs aquam pūram in thermās portant.", "Aquädukte bringen reines Wasser in die Thermen."],
	},

	/* ---------- 28. l6-italien-magna-graecia ---------- */
	{
		id: "l6-italien-magna-graecia",
		picture: italienScene,
		finalLook: "3",
		hook: "Welche zwei Meere umschließen Italien, und wo gründeten Griechen ihre Städte? Klick die Karte an!",
		found: "Westlich liegt das Tyrrhenische Meer, östlich die Adria; Kampanien (Vesuv, Pompeji, Herkuláneum) und die griechische Magna Graecia (Unteritalien & Sizilien mit Syrakus) prägten Roms Kultur.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Die zwei Meere",
					say: "Im Westen das Tyrrhenische Meer (*Mare Tyrrhēnum*), im Osten das Adriatische Meer (Adria)!",
				},
				{
					text: "~2. Kampanien",
					say: "Am Golf von Neapel liegt Kampanien mit dem Vulkan Vesuv sowie den Städten Pompeji und Herkuláneum.",
				},
				{
					text: "~3. *Magna Graecia*",
					say: "In Unteritalien und auf Sizilien (z. B. Syrakus) gründeten Griechen blühende Städte — die *Magna Graecia*!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Italien zwischen zwei Meeren",
				look: "1",
				text: "Die italienische Halbinsel ragt wie ein Stiefel ins Mittelmeer: Im Westen begrenzt sie das Tyrrhenische Meer (*Mare Tyrrhēnum*), im Osten das Adriatische Meer (Adria). So war Italien früh ein Knotenpunkt für Seefahrt und Handel.",
				chips: [
					[
						c("nom", "~Westen: Tyrrh. Meer"),
						c("abl", "~Osten: Adria"),
					],
				],
			},
			{
				kind: "text",
				title: "Kampanien: Vesuv, Pompeji & Herkuláneum",
				look: "2",
				text: "Südöstlich von Rom liegt am Golf von Neapel die fruchtbare Landschaft Kampanien (*Campānia*). Direkt am Fuß des Vulkans *Vesuvius* lagen die reichen Städte *Pompēiī* und *Herculāneum*.",
				chips: [
					[
						c("acc", "Campānia", "Golf von Neapel"),
						c("verb", "Vesuvius", "Pompeji & Herkuláneum"),
					],
				],
			},
			{
				kind: "text",
				title: "Magna Graecia: Kulturbrücke zu Rom",
				look: "3",
				text: "Unteritalien und Sizilien (mit der großen griechischen Stadt *Syrakus* im Südosten Siziliens) hießen *Magna Graecia* („Großgriechenland“). Über diese griechischen Küstenstädte übernahmen die Römer viel von griechischer Kunst, Baukunst, Schrift und Götterwelt!",
				chips: [
					[
						c("dat", "Magna Graecia", "Unteritalien & Sizilien"),
						c("nom", "~Syrakus", "Südost-Sizilien"),
					],
				],
			},
		],
		rounds: [
			spot(
				"Reise über die Italien-Karte",
				"Tippe den gesuchten Ort oder das gesuchte Meer direkt auf der Karte an.",
				"0",
				[
					["tyr", 136, 224, "Tyrrhenisches Meer", 68],
					["adr", 648, 96, "Adriatisches Meer", 60],
					["kam", 436, 204, "Kampanien / Vesuv", 56],
					["syr", 442, 356, "Syrakus (Sizilien)", 56],
				],
				[
					[
						"Welches Meer liegt westlich von Italien und Kampanien?",
						"tyr",
						"Links (im Westen) liegt das Tyrrhenische Meer.",
					],
					[
						"Wo liegt die Landschaft Kampanien am Fuß des Vesuvs?",
						"kam",
						"Suche südöstlich von Rom an der Westküste: Kampanien.",
					],
					[
						"Wo liegt die große griechische Stadt Syrakus im Südosten Siziliens?",
						"syr",
						"Schau ganz unten auf die Insel Sizilien: Syrakus.",
					],
				],
				"Geographie des antiken Italien sicher im Blick!",
			),
			place(
				"boxes",
				"Landschaften & Meere sortieren",
				"Ordne jeden Namen richtig in die geografische Kategorie ein.",
				[
					["meer", "Meere um Italien", "nom"],
					["stadt", "Städte & Regionen", "dat"],
				],
				[
					["~*Mare Tyrrhēnum* (Westen)", "meer", "Tyrrhenisches Meer im Westen."],
					["~Adriatisches Meer (Osten)", "meer", "Die Adria begrenzt Italien im Osten."],
					["~Kampanien (Pompeji)", "stadt", "Landschaft am Golf von Neapel."],
					["~Syrakus (Sizilien)", "stadt", "Berühmte griechische Stadt der Magna Graecia."],
				],
				"Meere, Regionen und Städte sauber getrennt!",
			),
			talk(
				"Kulturbrücke verstehen",
				"Antworte auf beide Fragen von Iulia zur Magna Graecia.",
				"iulia",
				"quintus",
				[
					[
						"Warum waren die griechischen Städte in Unteritalien für Rom so prägend?",
						[
							[
								"~Sie vermittelten griechische Baukunst, Kunst, Schrift und Mythen direkt nach Italien.",
								"So entstand die enge griechisch-römische Kulturverbindung!",
								true,
							],
							[
								"~Weil Rom nördlich von Athen lag.",
								"Athen liegt in Griechenland östlich der Adria.",
							],
							[
								"~Weil alle Römer nur Griechisch schrieben und kein Latein kannten.",
								"Rom sprach Latein, lernte aber viel von den griechischen Nachbarn.",
							],
						],
					],
					[
						"Und was bedeutet *In īnfimā Ītaliā et Siciliā Graecī urbēs condidērunt*?",
						[
							[
								"~In Unteritalien und auf Sizilien gründeten Griechen Städte.",
								"condidērunt = sie gründeten (Perfekt von condere).",
								true,
							],
							[
								"~In den Alpen zerstörten die Römer griechische Schiffe.",
								"īnfimā Ītaliā = ganz unten in Italien; condidērunt = sie gründeten.",
							],
							[
								"~In Griechenland bauten die Sizilier eine große Mauer.",
								"Graecī ist Subjekt (die Griechen), urbēs Akkusativobjekt.",
							],
						],
					],
				],
				"Jetzt siehst du Italien und Griechenland als verbundene Kulturwelt!",
				"Magna Graecia und das antike Italien sitzen!",
			),
		],
		tips: [
			"*Magna Graecia* lag nicht in Griechenland selbst, sondern an Italiens Südküsten.",
			"Schau auf der Karte links (im Westen) vor Rom und Kampanien.",
			"Der Stadtname im Südosten Siziliens beginnt mit S.",
		],
		slips: [
			"Athen liegt im griechischen Mutterland, nicht in Italien.",
			"Die Alpen liegen im Norden, die Magna Graecia ganz im Süden.",
		],
		extra: reqChoice(
			"p3",
			"Welche beiden Meere begrenzen die italienische Halbinsel im Westen und im Osten?",
			"~Im Westen das Tyrrhenische Meer, im Osten das Adriatische Meer",
			[
				["~Im Westen die Nordsee, im Osten die Ostsee", "Nord- und Ostsee liegen in Nordeuropa."],
				["~Im Westen das Schwarze Meer, im Osten der Atlantik", "Das Schwarze Meer liegt weit im Osten."],
			],
			"Westlich von Italien liegt das Tyrrhenische Meer (*Mare Tyrrhēnum*), östlich die Adria.",
			"Schau noch einmal gedanklich auf die Italien-Karte: links Tyrrhenisches Meer, rechts Adria.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welches Städtepaar lag in der Landschaft Kampanien direkt am Golf von Neapel?",
				"~Pompeji und Herkuláneum",
				[
					["~Syrakus und Athen", "Syrakus liegt auf Sizilien, Athen in Griechenland."],
					["~Ostia und Karthago", "Ostia liegt bei Rom in Latium, Karthago in Nordafrika."],
				],
				"*In Campāniā prope montem Vesuvium Pompēiī et Herculāneum iacent.*",
			),
			bonusType(
				"b2",
				"Wie heißt die fruchtbare Region um den Vesuv auf Lateinisch (*In ___ prope montem Vesuvium*)?",
				["campania", "campānia", "campāniā"],
				"*Campānia* (Kampanien) war wegen ihres fruchtbaren Vulkanbodens berühmt.",
				"Der lateinische Name steht im zweiten Satz des Materialtexts.",
			),
		],
		again: "Italien-Text noch einmal lesen",
		jobs: [
			"Übersetze die drei Sätze und erkläre die Lage von Kampanien und der Magna Graecia",
			"Erkläre, warum die griechischen Städte in Unteritalien für Roms Kultur so wichtig waren",
		],
		starts: [
			"~Im antiken Italien blühten viele Städte …",
			"~Die Städte der Magna Graecia waren wichtig, weil …",
		],
		topic: "Antikes Italien & Magna Graecia",
		card: ["In īnfimā Ītaliā Graecī urbēs condidērunt.", "In Unteritalien gründeten Griechen Städte."],
	},

	/* ---------- 29. l6-vesuv-pompeji ---------- */
	{
		id: "l6-vesuv-pompeji",
		picture: vesuvScene,
		finalLook: "1",
		hook: "79 n. Chr. verdunkelt sich der Himmel am Golf von Neapel — klick alle drei Perspektiven an!",
		found: "Im Jahr 79 n. Chr. verschüttete der Vesuv Pompeji und Herkuláneum; Plinius d. J. beschrieb die pinienförmige Wolke an Tacitus, und Asche sowie pyroklastische Ablagerungen konservierten den römischen Alltag.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Plinius’ Briefe",
					say: "Plinius der Jüngere beobachtete den Ausbruch von Misenum aus und schilderte ihn in zwei Briefen an den Historiker Tacitus.",
				},
				{
					text: "~2. Pompeji & Herkuláneum",
					say: "Bimsstein, Asche und Ablagerungen pyroklastischer Ströme begruben Häuser, Läden und Straßen — und bewahrten sie wie eine Zeitkapsel!",
				},
				{
					text: "~3. Vergleich mit der Pinie",
					say: "Plinius verglich die hoch aufsteigende, oben breit ausladende Eruptionswolke mit einer mediterranen Schirmpinie!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "79 n. Chr.: Der Ausbruch des Vesuvs",
				look: "1",
				text: "Im Jahr 79 n. Chr. (*annō septuāgēsimō nōnō post Chrīstum nātum*) zerstörte der Vesuv durch einen gewaltigen Ausbruch (*ēruptiōne horribilī*) die Städte Pompeji und Herkuláneum am Golf von Neapel.",
				chips: [
					[
						c("verb", "~79 n. Chr.", "Vesuvausbruch"),
						c("acc", "Pompēiī & Herculāneum"),
					],
				],
			},
			{
				kind: "text",
				title: "Plinius d. J.: Augenzeuge an Tacitus",
				look: "3",
				text: "Die wichtigste literarische Augenzeugen-Quelle sind zwei Briefe von Plinius dem Jüngeren an den Geschichtsschreiber Tacitus. Darin beschreibt er die riesige, oben ausgebreitete Aschewolke genau wie eine Schirmpinie — heute nennt die Vulkanologie solche Ausbrüche sogar „plinianisch“!",
				chips: [
					[
						c("nom", "~Plinius d. J.", "Briefe an Tacitus"),
						c("gen", "~Schirmpinie", "Wolkenform"),
					],
				],
			},
			{
				kind: "text",
				title: "Konservierter Alltag für die Archäologie",
				look: "2",
				text: "Weil meterdicke Schichten aus Bimsstein, Asche und den Ablagerungen pyroklastischer Ströme die Städte schlagartig luftdicht bedeckten, blieben Wohnhäuser, Bäckereien, Wandbilder, Graffiti und Gebrauchsgegenstände von 79 n. Chr. außergewöhnlich gut erhalten.",
				chips: [
					[
						c("abl", "~Bimsstein & Asche"),
						c("nom", "~Alltags-Zeitkapsel"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Quelle vs. archäologischer Befund",
				"Trenne literarische Augenzeugen-Angaben von materiellen Funden in Pompeji.",
				[
					["text", "Briefe des Plinius d. J.", "nom"],
					["fund", "Ausgrabungen in Pompeji", "acc"],
				],
				[
					["~Vergleich der Wolke mit einer Pinie", "text", "Das schildert Plinius in seinem Brief an Tacitus."],
					["~Bericht über den Onkel Plinius d. Ä.", "text", "Plinius d. J. beschreibt die Rettungsfahrt seines Onkels."],
					["~Erhaltene Bäckereien und Straßenpflaster", "fund", "Diese zeigen Ausgrabungen direkt vor Ort."],
					["~Wandfresken und Alltagsgegenstände", "fund", "Durch Asche und Bimsstein konservierte Funde."],
				],
				"Schriftquelle und Archäologie ergänzen sich wie zwei Puzzleteile!",
			),
			talk(
				"Spurensuche mit Plinius",
				"Prüfe zweimal, was historisch genau stimmt.",
				"plinius",
				"iulia",
				[
					[
						"An wen richtete ich meine beiden berühmten Briefe über den Vesuvausbruch?",
						[
							[
								"~An den römischen Geschichtsschreiber Tacitus.",
								"Richtig — er hatte mich um einen genauen Bericht gebeten!",
								true,
							],
							[
								"~An den Dichter Homer in Troja.",
								"Homer lebte Jahrhunderte vor mir in Griechenland.",
							],
							[
								"~An König Romulus bei der Stadtgründung.",
								"Romulus gehört in die Frühzeit 753 v. Chr., ich lebte um 79 n. Chr.",
							],
						],
					],
					[
						"Warum liefern Pompeji und Herkuláneum ein genaueres Alltagsbild als viele andere antike Städte?",
						[
							[
								"~Weil Asche, Bimsstein und pyroklastische Ablagerungen Häuser und Läden von 79 n. Chr. konservierten.",
								"So blieb ein ganzer Tag römischen Stadtlebens erhalten!",
								true,
							],
							[
								"~Weil die Häuser dort aus Eisen gebaut waren.",
								"Sie bestanden aus Stein, Ziegeln, Putz und Holz — die Verschüttung schützte sie.",
							],
							[
								"~Weil dort nie Menschen gelebt haben.",
								"Beide Städte waren belebte römische Städte mit tausenden Bewohnern.",
							],
						],
					],
				],
				"Quelle lesen und Bodenfunde auswerten — genau so arbeitet Altertumswissenschaft!",
				"Die Geschichte des Vesuvausbruchs 79 n. Chr. sitzt!",
			),
			mixer(
				"Lateinischen Bericht übersetzen",
				"Setze die Übersetzung von *Plīnius litterīs suīs clādem nārrāvit* zusammen.",
				null,
				[
					[
						"Plinius ",
						[
							["~erzählte", "nārrāvit = 3. Sg. Perfekt Aktiv.", true],
							["~wird erzählen", "Futur wäre nārrābit."],
							["~erzählt", "Präsens wäre nārrat."],
						],
						" ",
					],
					[
						"",
						[
							["~in seinen Briefen", "litterīs suīs = Ablativ (Mittel/Ort).", true],
							["~mit seinen Schiffen", "litterae (Pl.) bedeutet „Brief(e)“."],
							["~vor den Toren", "litterīs gehört zu litterae (Briefe)."],
						],
						" ",
					],
					[
						"",
						[
							["~von dem Unglück / der Katastrophe.", "clādem = Unglück, Katastrophe (Akk. Sg.).", true],
							["~von dem Sieg.", "clādēs bedeutet Unglück / Niederlage."],
							["~von dem Hafen.", "Hafen heißt portus."],
						],
						"",
					],
				],
				"Genau übersetzt: Plinius erzählte in seinen Briefen von der Katastrophe!",
			),
		],
		tips: [
			"Welcher Briefschreiber schilderte die Katastrophe dem Historiker Tacitus?",
			"*septuāgēsimō nōnō* = im 79. Jahr nach Christus.",
			"Denke an den mediterranen Nadelbaum mit hohem Stamm und breiter Krone.",
		],
		slips: [
			"Vergil schrieb die Aeneis schon lange vor 79 n. Chr.",
			"Livius schrieb über die Frühzeit Roms, nicht über den Vesuv.",
		],
		extra: reqChoice(
			"p3",
			"Warum liefern Pompeji und Herkuláneum ein so genaues Bild des römischen Alltags?",
			"~Bimsstein, Asche und Ablagerungen pyroklastischer Ströme konservierten Häuser, Läden und Funde von 79 n. Chr.",
			[
				["~Weil die Römer dort ein modernes Museum mit Glasvitrinen bauten", "Die Städte wurden durch eine Naturkatastrophe verschüttet, nicht als Museum erbaut."],
				["~Weil dort bis heute niemand gegraben hat", "Gerade die archäologischen Ausgrabungen machten die Funde sichtbar."],
			],
			"Die plötzliche Verschüttung konservierte Architektur, Läden und Alltagsgegenstände wie eine Zeitkapsel.",
			"Denke daran, was die Gebäude 79 n. Chr. luftdicht überdeckte.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welches Wortpaar im Materialtext (*Vesuvius mōns ēruptiōne horribilī Pompēiōs dēlēvit*) steht im Ablativ des Mittels?",
				"~ēruptiōne horribilī (durch einen schrecklichen Ausbruch)",
				[
					["Pompēiōs", "Pompēiōs ist Akkusativobjekt (Wen/was zerstörte er?)."],
					["Vesuvius mōns", "Vesuvius mōns ist Nominativ Singular (Subjekt)."],
				],
				"*ēruptiōne horribilī* steht im bloßen Ablativ ohne *cum* (Wodurch? → durch einen schrecklichen Ausbruch).",
			),
			bonusType(
				"b2",
				"An welchen römischen Geschichtsschreiber sandte Plinius der Jüngere seine Briefe über den Vesuvausbruch?",
				["tacitus"],
				"Plinius der Jüngere schrieb seine beiden berühmten Vesuv-Briefe an den Historiker *Tacitus*.",
				"Der Name des römischen Historikers beginnt mit T.",
			),
		],
		again: "Vesuv-Text noch einmal lesen",
		jobs: [
			"Übersetze den Text und erkläre, warum Pompeji heute so viel über den römischen Alltag zeigt",
			"Erkundige dich über ein Bauwerk in Pompeji und erkläre, was wir aus Wohnhäusern oder Läden lernen",
		],
		starts: [
			"~Im Jahr 79 n. Chr. zerstörte der Vesuv …",
			"~Weil Bimsstein und Asche die Stadt konservierten, …",
		],
		topic: "79 n. Chr.: Vesuv & Pompeji",
		card: ["Plīnius litterīs suīs clādem nārrāvit.", "Plinius schilderte die Katastrophe in seinen Briefen."],
	},

	/* ---------- 30. l6-kunst-rezeption ---------- */
	{
		id: "l6-kunst-rezeption",
		picture: kunstScene,
		finalLook: "3",
		hook: "Antike Kunst hängt nicht nur im Museum — sie steckt sogar in Autonamen und Redewendungen! Klick alle drei Felder an.",
		found: "Mosaike, Wandfresken, Vasen und Statuen zeigen antike Kunst im Museum; lateinische Imperative (Audī! → Audi) und Sentenzen (Carpe diem!, Errāre hūmānum est) leben bis heute im Alltag fort.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~1. Kunst im Museum",
					say: "Funde aus Pompeji und Athen zeigen Mosaike, Wandfresken, Vasenmalerei sowie griechisch-römische Statuen und Büsten.",
				},
				{
					text: "~2. Markenname Audi",
					say: "August Horch übersetzte seinen Namen ins Lateinische: *audī!* („Höre!“) — so entstand der Markenname Audi!",
				},
				{
					text: "~3. Sentenzen heute",
					say: "*Carpe diem!* („Nutze den Tag!“) und *Errāre hūmānum est* („Irren ist menschlich“) hörst du noch heute.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Antike Kunstformen im Museum",
				look: "1",
				text: "In Antikenmuseen (wie den Antikensammlungen in München oder den Funden aus Pompeji und Athen) begegnest du vier typischen Kunstformen: Boden-Mosaiken aus bunten Steinchen, farbenprächtigen Wandfresken, griechischer Vasenmalerei sowie marmornen Statuen und Büsten.",
				chips: [
					[
						c("nom", "~Mosaike"),
						c("verb", "~Wandfresken"),
						c("acc", "~Vasen & Statuen"),
					],
				],
			},
			{
				kind: "text",
				title: "Latein in Marken und Produkten",
				look: "2",
				text: "Viele Alltagsnamen stammen direkt aus dem Lateinischen: *Audi* kommt vom Imperativ *audī!* („Höre!“, Übersetzung des Gründernamens Horch), *Nivea* von *niveus* („schneeweiß“), *Volvo* bedeutet „ich rolle“.",
				chips: [
					[
						c("verb", "~*audī!* → Audi", "Höre! (Horch)"),
						c("nom", "~*niveus* → Nivea", "schneeweiß"),
						c("abl", "~*volvō* → Volvo", "ich rolle"),
					],
				],
			},
			{
				kind: "text",
				title: "Vier bekannte lateinische Sentenzen",
				look: "3",
				text: "Merke dir vier berühmte Sprüche für den Alltag: *Carpe diem!* („Nutze/pflücke den Tag!“), *Errāre hūmānum est.* („Irren ist menschlich.“), *Nōn scholae, sed vītae discimus.* („Nicht für die Schule, sondern für das Leben lernen wir.“) und *Mēns sāna in corpore sānō.* („Ein gesunder Geist in einem gesunden Körper.“)",
				chips: [
					[
						c("dat", "Carpe diem!"),
						c("nom", "Errāre hūmānum est."),
						c("gen", "Mēns sāna …"),
					],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Sentenzen mit ihrer Bedeutung verbinden",
				"Ordne jeder lateinischen Sentenz die passende Alltagssituation zu.",
				[
					["err", "Trost nach einem Fehler", "nom"],
					["carp", "Den Moment nutzen", "verb"],
					["mens", "Körper & Geist pflegen", "gen"],
				],
				[
					["Errāre hūmānum est.", "err", "Irren ist menschlich — Fehler gehören zum Lernen."],
					["Carpe diem!", "carp", "Nutze (pflücke) den heutigen Tag!"],
					["Mēns sāna in corpore sānō.", "mens", "Gesunder Geist in einem gesunden Körper."],
				],
				"Alle drei Sentenzen sitzen an der richtigen Stelle!",
			),
			place(
				"boxes",
				"Museum vs. Alltagsspur",
				"Trenne antike Kunstgattungen von modernen Rezeptionsspuren.",
				[
					["mus", "Antike Kunst im Museum", "acc"],
					["all", "Spuren im Alltag heute", "dat"],
				],
				[
					["~Wandfresken aus Pompeji", "mus", "Antike Wandmalerei auf frischem Putz."],
					["~Griechische Vasenmalerei", "mus", "Antike Keramik mit Mythos-Bildern."],
					["~Markenname Audi (*audī!*)", "all", "Übersetzung des Gründernamens Horch ins Lateinische."],
					["~Sentenz *Nōn scholae, sed vītae*", "all", "Bis heute bekanntes lateinisches Sprichwort."],
				],
				"Antike Kunst und moderne Spuren klar unterschieden!",
			),
			talk(
				"Alltags-Detektiv mit Iulia",
				"Prüfe zweimal den lateinischen Ursprung moderner Beispiele.",
				"iulia",
				"quintus",
				[
					[
						"Woher stammt das Wort *Nivea* auf der bekannten Cremedose?",
						[
							[
								"~Vom lateinischen Adjektiv *niveus, -a, -um* (schneeweiß).",
								"Genau — wegen der weißen Farbe der Creme!",
								true,
							],
							[
								"~Vom Fluss Nil in Ägypten.",
								"Nein, es gehört zu nix, nivis (Schnee) → nivea (die schneeweiße).",
							],
							[
								"~Von der Zahl neun (novem).",
								"novem wäre neun; nivea bedeutet schneeweiß.",
							],
						],
					],
					[
						"Und was wünscht dir jemand mit *Nōn scholae, sed vītae discimus*?",
						[
							[
								"~Nicht für die Schule, sondern für das Leben lernen wir.",
								"scholae und vītae sind Dative (Für wen? → für die Schule / für das Leben).",
								true,
							],
							[
								"~Wir vergessen in der Schule alles für das Leben.",
								"discimus bedeutet „wir lernen“.",
							],
							[
								"~Nur in der Schule darf man Latein sprechen.",
								"nōn ... sed heißt „nicht ..., sondern“.",
							],
						],
					],
				],
				"Wenn du einmal hinschaust, begegnet dir Latein jeden Tag!",
				"Antike Kunst und Rezeption im Alltag sitzen!",
			),
		],
		tips: [
			"Der Firmengründer hieß August Horch — wie lautet „Höre!“ auf Lateinisch?",
			"*errāre* = irren, *hūmānum* = menschlich.",
			"*carpere* = pflücken / nutzen, *diem* = den Tag.",
		],
		slips: [
			"*aurum* (Gold) steckt in „Au“ (Chemie), nicht in Audi.",
			"*audācia* (Kühnheit) hat nichts mit dem Namen Horch zu tun.",
		],
		extra: reqChoice(
			"p3",
			"Welche typischen Kunstformen zeigen Funde aus Pompeji und Athen in Antikenmuseen?",
			"~Mosaike, Wandfresken, Vasenmalerei sowie griechisch-römische Statuen und Büsten",
			[
				["~Nur Fotografien und gedruckte Zeitungen", "Fotografie und Buchdruck entstanden erst viele Jahrhunderte später."],
				["~Ausschließlich Ölmalerei auf Leinwand aus dem 19. Jahrhundert", "Antike Räume waren mit Fresken, Mosaiken, Vasen und Statuen geschmückt."],
			],
			"Mosaike, Wandfresken, Vasenmalerei sowie Statuen und Büsten prägen antike Kunstsammlungen.",
			"Erinnere dich an die vier Kunstformen in Schritt 2.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welche grammatische Form ist das Wort *carpe* in *Carpe diem!* („Nutze den Tag!“)?",
				"~Imperativ Singular (2. Pers. Sg. von *carpere* = pflücken/nutzen)",
				[
					["~Infinitiv Präsens Aktiv", "Der Infinitiv lautet carpere."],
					["~3. Person Plural Perfekt", "Das wäre carpsērunt."],
				],
				"*carpe!* ist der Imperativ Singular (Stamm *carpe* von *carpere*) — eine direkte Aufforderung!",
			),
			bonusType(
				"b2",
				"Was bedeutet das lateinische Verb *discimus* im Satz *Nōn scholae, sed vītae discimus* auf Deutsch?",
				["wir lernen"],
				"*discimus* = 1. Person Plural Präsens Aktiv von *discere* („wir lernen“).",
				"Achte auf die Personalendung -mus (wir).",
			),
		],
		again: "Sentenzen noch einmal ansehen",
		jobs: [
			"Übersetze alle vier Sentenzen und erkläre zu einer eine passende Alltagssituation",
			"Suche zwei Rezeptionsbeispiele aus deinem Alltag (Bauwerk/Museum und Markenname) und zeige ihre antike Herkunft",
		],
		starts: [
			"~Carpe diem bedeutet …",
			"~Ein Beispiel aus meinem Alltag ist …",
		],
		topic: "Kunst, Museen & Alltagsspuren",
		card: ["Carpe diem! Errāre hūmānum est.", "Nutze den Tag! Irren ist menschlich."],
	},
];
