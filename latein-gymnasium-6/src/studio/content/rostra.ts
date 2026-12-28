// Stage 6 (Republik, Hannibal & Gesellschaft — Rōstra et Tabulae): 5 studio lessons.
import {
	gegenwartScene,
	hannibalScene,
	organeScene,
	republikScene,
	werteScene,
} from "../scenes/rostra";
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

export const ROSTRA: StudioLesson[] = [
	/* ---------- 29. l6-fruehe-republik-staendekaempfe ---------- */
	{
		id: "l6-fruehe-republik-staendekaempfe",
		picture: republikScene,
		finalLook: "3",
		hook: "Zieh den Regler über 230 Jahre frühe Republik – von 509 v. Chr. bis zu den Kämpfen gegen Pyrrhos!",
		found: "Über *Sēcessiō plēbis* (494), Zwölftafelgesetz (ca. 450) und Bündnisse mit *sociī* wuchs Rom zur Vormacht Italiens.",
		explore: {
			kind: "slide",
			from: "509 v. Chr.",
			to: "275 v. Chr.",
			label: "Zeitstrahl frühe Republik",
			stops: [
				"509 v. Chr.: Beginn der Republik (*rēs pūblica*) – zunächst herrschen fast allein die Patrizier.",
				"494 v. Chr.: 1. *Sēcessiō plēbis* – die Plebejer ziehen auf den Heiligen Berg aus und erkämpfen Volkstribunen!",
				"ca. 450 v. Chr.: Zwölftafelgesetz – erstmals steht das Recht öffentlich auf dem Forum und schützt vor Willkür.",
				"280–275 v. Chr.: Krieg gegen König Pyrrhos („Pyrrhussieg“) → Rom beherrscht Italien durch verbündete *sociī*.",
			],
			goal: 3,
		},
		pieces: [
			{
				kind: "text",
				title: "Ständekämpfe und 1. Sēcessiō plēbis (494 v. Chr.)",
				look: "1",
				text: "Nach 509 v. Chr. kämpfte die *plēbs* rund 200 Jahre lang gegen die Vorherrschaft der Patrizier. 494 v. Chr. nutzten die Plebejer ein friedliches Druckmittel: Bei der 1. *Sēcessiō plēbis* zogen sie aus Rom auf den Heiligen Berg aus und erkämpften Volkstribunen.",
				chips: [
					[c("abl", "~494 v. Chr."), c("verb", "Sēcessiō plēbis", "Auszug auf den Heiligen Berg"), c("nom", "~Volkstribunen", "Erfolg")],
				],
			},
			{
				kind: "text",
				title: "Das Zwölftafelgesetz (ca. 450 v. Chr.)",
				look: "2",
				text: "Auf Drängen der Plebejer wurden um ca. 450 v. Chr. die Gesetze auf zwölf Bronzetafeln (*lēgēs XII tabulārum*) öffentlich auf dem Forum aufgeschrieben – erstmals schützte geschriebenes Recht vor patrizischer Willkür.",
				chips: [
					[c("dat", "~ca. 450 v. Chr."), c("nom", "lēgēs XII tabulārum", "Recht öffentlich für alle")],
				],
			},
			{
				kind: "text",
				title: "Pyrrhussieg (280–275 v. Chr.) und sociī",
				look: "3",
				text: "König Pyrrhos von Epirus siegte zwar in Schlachten gegen Rom, verlor aber so viele Truppen, dass er den Krieg letztlich verlor – daher unser Wort „Pyrrhussieg“. Danach beherrschte Rom Italien über ein kluges Bündnissystem verbündeter Städte (*sociī*).",
				chips: [
					[c("verb", "~Pyrrhussieg", "280–275 v. Chr."), c("gen", "sociī", "Bundesgenossen")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Wegmarken der frühen Republik ordnen",
				"Setze die vier Ereignisse in die richtige zeitliche Reihenfolge.",
				[
					["s1", "1. 509 v. Chr.", "nom"],
					["s2", "2. 494 v. Chr.", "verb"],
					["s3", "3. ca. 450 v. Chr.", "dat"],
					["s4", "4. 280–275 v. Chr.", "gen"],
				],
				[
					["~Beginn der Republik nach Vertreibung des Königs", "s1", "509 v. Chr. endet die Königszeit."],
					["~1. Sēcessiō plēbis → Einsetzung der Volkstribunen", "s2", "494 v. Chr. ziehen die Plebejer aus."],
					["~Zwölftafelgesetz öffentlich auf dem Forum", "s3", "Um 450 v. Chr. wird das Recht aufgeschrieben."],
					["~Krieg gegen König Pyrrhos → Herrschaft über Italien", "s4", "280–275 v. Chr. entsteht das Netz der *sociī*."],
				],
				"Der Zeitstrahl der frühen Republik sitzt!",
			),
			place(
				"rows",
				"Begriffe der frühen Republik klären",
				"Verbinde jeden Fachbegriff mit seiner historischen Bedeutung.",
				[
					["sec", "Auszug der Plebejer auf den Heiligen Berg (494)", "verb"],
					["xii", "öffentlich aufgeschriebenes Recht gegen Willkür", "dat"],
					["pyr", "verlustreicher Sieg, der am Ende in die Niederlage führt", "acc"],
					["soc", "vertraglich an Rom gebundene italische Bundesgenossen", "gen"],
				],
				[
					["Sēcessiō plēbis", "sec", "Auszug und Kriegsdienststreik der *plēbs*."],
					["~Zwölftafelgesetz", "xii", "Um 450 v. Chr. auf dem Forum aufgestellt."],
					["~Pyrrhussieg", "pyr", "Benannt nach König Pyrrhos von Epirus."],
					["sociī", "soc", "Roms Bündnispartner in Italien."],
				],
				"Alle vier Schlüsselbegriffe richtig zugeordnet!",
			),
			talk(
				"Vor den Zwölftafeln auf dem Forum",
				"Ein Volkstribun spricht mit Marcus über die Ständekämpfe. Wähle dreimal richtig.",
				"tribun",
				"marcus",
				[
					[
						"~Wie haben wir Plebejer 494 v. Chr. überhaupt mein Amt durchgesetzt?",
						[
							["~Durch die Sēcessiō plēbis: Auszug auf den Heiligen Berg!", "Genau – ohne Plebejer im Heer mussten die Patrizier verhandeln.", true],
							["~Durch ein Bündnis mit Hannibal über die Alpen.", "Hannibal kam erst 218 v. Chr., fast 300 Jahre später."],
						],
					],
					[
						"~Warum war das Zwölftafelgesetz um 450 v. Chr. für arme Bürger so wichtig?",
						[
							["~Weil das Recht erstmals öffentlich aufgeschrieben war und vor Willkür schützte.", "Richtig: Niemand konnte Gesetze mehr geheim umdeuten!", true],
							["~Weil es alle Steuern und Gesetze abschaffte.", "Es schaffte Recht nicht ab, sondern machte es für alle nachlesbar."],
						],
					],
					[
						"~Und was lehrt uns der Krieg gegen König Pyrrhos (280–275 v. Chr.)?",
						[
							["~Ein zu verlustreicher Sieg hilft nichts – Rom blieb standhaft und einte Italien.", "Treffer: daher das Wort „Pyrrhussieg“!", true],
							["~Rom gab ganz Italien an Pyrrhos ab.", "Im Gegenteil: Rom wurde zur Vormacht ganz Italiens."],
						],
					],
				],
				"~Optimē! Du kennst die Wurzeln der römischen Republik.",
				"Alle drei Fragen sicher gelöst!",
				{ look: "2" },
			),
		],
		tips: [
			"Vor den Zwölftafeln kannten nur Patrizier das Gewohnheitsrecht – was änderte die Niederschrift?",
			"Lateinisches Nomen für „Auszug / Abseitsgehen“ vor *plēbis*.",
			"Der König von Epirus gab dem verlustreichen „___sieg“ seinen Namen.",
		],
		slips: [
			"Die Plebejer kämpften für Gleichberechtigung in der Republik, nicht für einen neuen König.",
			"Es ging um römisches Recht auf dem Forum, nicht um Tempel in Süditalien.",
		],
		extra: reqChoice(
			"p3",
			"Was geschah 494 v. Chr. bei der ersten *Sēcessiō plēbis*?",
			"~Auszug der Plebejer → Volkstribunen erkämpft",
			[
				["~Die Patrizier verbrannten die zwölf Gesetzestafeln auf dem Forum.", "Die Zwölftafeln wurden erst ca. 450 v. Chr. auf Drängen der Plebejer geschaffen."],
				["~König Pyrrhos eroberte Rom mit seinen Kriegselefanten.", "Pyrrhos kämpfte erst 280–275 v. Chr. und eroberte Rom nie."],
			],
			"Genau: Die Plebejer zogen 494 v. Chr. auf den Heiligen Berg aus und erkämpften eigene Volkstribunen.",
			"Erinnere dich an den „Streik“ der Plebejer 494 v. Chr.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welchen historischen Ursprung hat das Wort „Pyrrhussieg“ (280–275 v. Chr.)?",
				"~Pyrrhos siegte mit so hohen Verlusten, dass er den Krieg verlor.",
				[
					["~König Pyrrhos gewann ohne einen einzigen Verlust ganz Italien für Griechenland.", "Gerade die gewaltigen eigenen Verluste machten seine Siege wertlos."],
					["~Ein römischer Konsul namens Pyrrhos besiegte Hannibal bei Cannae.", "Pyrrhos war König von Epirus, und bei Cannae siegte Hannibal."],
				],
				"Richtig: König Pyrrhos von Epirus siegte zwar in Schlachten gegen Rom, verlor aber so viele Truppen, dass er letztlich verlor.",
			),
			bonusType(
				"b2",
				"Wie nannten die Römer die vertraglich an Rom gebundenen italischen Bundesgenossen (lateinischer Plural)?",
				["sociī", "socii"],
				"Genau: Die *sociī* (Bundesgenossen) sicherten Roms Herrschaft in Italien durch Verträge statt Zerstörung.",
				"Das lateinische Wort für „Verbündeter / Gefährte“ lautet im Singular *socius*.",
			),
		],
		again: "Zeitleiste der frühen Republik öffnen",
		jobs: [
			"Erkläre, wie *Sēcessiō plēbis* (494) und Zwölftafelgesetz (ca. 450) die Republik stärkten",
			"Begründe, warum Rom besiegte Städte meist als *sociī* band statt sie zu zerstören",
		],
		starts: [
			"~a) Bei der Sēcessiō plēbis …",
			"~b) Durch das Zwölftafelgesetz …",
		],
		topic: "Frühe Republik & Ständekämpfe",
		card: ["lēgēs XII tabulārum", "Zwölftafelgesetz (ca. 450 v. Chr.)"],
	},

	/* ---------- 30. l6-gesellschaft-klientel-organe ---------- */
	{
		id: "l6-gesellschaft-klientel-organe",
		picture: organeScene,
		finalLook: "konsuln senat volk tribun",
		hook: "Macht teilen statt ein neuer König: Tippe alle vier Verfassungsorgane der römischen Republik an!",
		found: "Zwei Konsuln (Annuität & Kollegialität), Senat, Volksversammlung und Volkstribunen (*Vetō!*) kontrollierten sich gegenseitig.",
		explore: {
			kind: "finds",
			spots: [
				{
					id: "konsuln",
					x: 208,
					y: 108,
					w: 170,
					r: 72,
					label: "~Zwei Konsuln",
					ask: "Zwei Konsuln:",
					answer: "Leiten Staat und Heer – aber immer nur 1 Jahr (Annuität) und zu zweit mit gegenseitigem Einspruch (Kollegialität).",
				},
				{
					id: "senat",
					x: 592,
					y: 108,
					w: 170,
					r: 72,
					label: "~Senat",
					ask: "*Senātus*:",
					answer: "Erfahrener Rat ehemaliger Beamter für Außenpolitik, Kriege, Bündnisse und Finanzen.",
				},
				{
					id: "volk",
					x: 208,
					y: 292,
					w: 170,
					r: 72,
					label: "~Volksversammlung",
					ask: "Volksversammlungen (*Comitia*):",
					answer: "Wählten die Beamten und stimmten über Gesetze ab (Reiche hatten dort deutlich mehr Stimmgewicht).",
				},
				{
					id: "tribun",
					x: 592,
					y: 292,
					w: 170,
					r: 72,
					label: "~Volkstribunen",
					ask: "Volkstribunen (*tribūnī plēbis*):",
					answer: "Persönlich unantastbar (*sacrōsānctī*) – mit dem Ruf „*Vetō!*“ stoppten sie Beschlüsse gegen Plebejer.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Ständegesellschaft und Klientelwesen (fidēs)",
				look: "0",
				text: "Rom war eine Ständegesellschaft, die durch das Klientelwesen zusammengehalten wurde – ein gegenseitiges Treueverhältnis (*fidēs*): Der *patrōnus* schützte den *cliēns* vor Gericht und wirtschaftlich; der *cliēns* kam morgens zur *salūtātiō*, begleitete ihn aufs Forum und gab ihm seine Wahlstimme.",
				chips: [
					[c("nom", "patrōnus", "Schutz & Hilfe"), c("abl", "fidēs", "gegenseitige Treue"), c("dat", "cliēns", "salūtātiō & Wahlstimme")],
				],
			},
			{
				kind: "text",
				title: "Annuität und Kollegialität der Konsuln",
				look: "konsuln senat",
				text: "Damit nie wieder ein Alleinherrscher entsteht, galten für hohe Ämter zwei Schutzregeln: *Annuität* (Begrenzung der Amtszeit auf genau ein Jahr, von *annus*) und *Kollegialität* (immer zwei gleichberechtigte Konsuln mit gegenseitigem Einspruchsrecht).",
				chips: [
					[c("nom", "~Annuität", "genau 1 Jahr"), c("verb", "~Kollegialität", "Doppelbesetzung")],
				],
			},
			{
				kind: "text",
				title: "Volksversammlung und Vetō der Volkstribunen",
				look: "volk tribun",
				text: "Neben dem *Senātus* und den *Comitia* wachten die unverletzlichen Volkstribunen (*tribūnī plēbis*): Mit dem kurzen Ruf „*Vetō!*“ („Ich verbiete!“) konnten sie Beschlüsse gegen Plebejer sofort anhalten.",
				chips: [
					[c("verb", "Vetō!", "Ich verbiete!"), c("dat", "tribūnī plēbis", "unantastbare Beschützer")],
				],
			},
		],
		rounds: [
			spot(
				"Die vier Organe auf dem Forum treffen",
				"Tippe genau das Verfassungsorgan an, das zur Aufgabe passt.",
				"0",
				[
					["konsuln", 208, 108, "~2 Konsuln", 72, 170],
					["senat", 592, 108, "~Senat", 72, 170],
					["volk", 208, 292, "~Volksversammlung", 72, 170],
					["tribun", 592, 292, "~Volkstribunen", 72, 170],
				],
				[
					["~Annuität und Kollegialität an der Staatsspitze", "konsuln", "Oben links stehen die zwei Konsuln."],
					["~Berät über Außenpolitik, Kriege und Finanzen", "senat", "Oben rechts sitzt der *Senātus*."],
					["~Wählt Beamte und stimmt über Gesetze ab", "volk", "Unten links stehen die *Comitia*."],
					["~Unverletzlich und ausgestattet mit dem Ruf Vetō!", "tribun", "Unten rechts wachen die Volkstribunen."],
				],
				"Alle vier Verfassungsorgane sicher verortet!",
			),
			place(
				"boxes",
				"Geben und Nehmen im Klientelwesen",
				"Sortiere die sechs Pflichten zwischen *patrōnus* und *cliēns*.",
				[
					["pat", "Der *patrōnus* leistet …", "nom"],
					["cli", "Der *cliēns* leistet …", "dat"],
				],
				[
					["~Schutz vor Gericht", "pat", "Der einflussreiche Patron vertrat seine Klienten vor Gericht."],
					["~Hilfe mit Geld oder Getreide in Notlagen", "pat", "Der Patron sicherte Klienten wirtschaftlich ab."],
					["~Fürsprache durch politisches Ansehen", "pat", "Der Patron nutzte seinen Einfluss für seine Schützlinge."],
					["~salūtātiō (morgendliche Begrüßung)", "cli", "Klienten erschienen früh im Atrium des Patrons."],
					["~Begleitung des Patrons aufs Forum", "cli", "Ein großes Gefolge erhöhte das Ansehen des Patrons."],
					["~Unterstützung bei Wahlen (Stimme)", "cli", "Klienten wählten ihren Patron oder dessen Kandidaten."],
				],
				"Das Netz aus *fidēs* zwischen Patron und Klient sitzt!",
			),
			mixer(
				"Machtkontrolle prüfen",
				"Wähle dreimal die genaue Verfassungsregel.",
				["0", "konsuln", "konsuln senat", "konsuln senat volk tribun"],
				[
					[
						"*Annuität* (von lat. *annus* = Jahr) bedeutet:",
						[
							["~Begrenzung der Amtszeit auf genau ein Jahr.", "Richtig: Jedes Jahr wurden neue Konsuln gewählt!", true],
							["~Lebenslange Herrschaft eines einzigen Königs.", "Genau das wollte die Republik mit der Annuität verhindern."],
						],
					],
					[
						"Mit dem Ruf „*Vetō!*“ konnten unverletzliche Volkstribunen",
						[
							["~Beschlüsse gegen Plebejer stoppen.", "Genau: *vetō* = „Ich verbiete!“.", true],
							["~den Senat vollständig auflösen.", "Das Veto stoppte einzelne Beschlüsse, löste aber den Senat nicht auf."],
						],
					],
					[
						"Gegenseitiges Vertrauen und Treue im Klientelwesen heißt auf Latein:",
						[
							["fidēs", "Treffer: *fidēs* verband *patrōnus* und *cliēns*.", true],
							["cinis", "*cinis* heißt „Asche“ (Vesuv)."],
						],
					],
				],
				"Die Machtkontrolle der Republik hast du voll durchblickt!",
			),
		],
		tips: [
			"Denke an *annus* (Jahr) und *collēga* (Amtsgenosse).",
			"1. Sg. Präsens von *vetāre* („verbieten“): „Ich verbiete!“",
			"Das Wort beginnt mit *salūt-* (wie *salvē* = sei gegrüßt!).",
		],
		slips: [
			"Lebenslange Alleinherrschaft war genau das Königtum, das die Republik abschaffte.",
			"Senat und Volksversammlung waren gerade tragende Organe der Republik.",
		],
		extra: reqChoice(
			"p3",
			"Was bedeutet das römische Verfassungsprinzip „Annuität“ bei hohen Ämtern?",
			"~Begrenzung der Amtszeit auf genau ein Jahr",
			[
				["~Verbot jeder Wiederwahl durch das Losverfahren wie in Athen", "Das Losverfahren war typisch für Athen; Annuität meint die einjährige Amtszeit (*annus*)."],
				["~Wahl von genau zehn Volkstribunen auf Lebenszeit", "Kein hohes Amt der Republik galt auf Lebenszeit."],
			],
			"Genau: Annuität (von *annus* = Jahr) begrenzte die Amtszeit auf genau ein Jahr (neben der Kollegialität).",
			"In „Annuität“ steckt das lateinische Wort *annus* („Jahr“).",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie funktionierte das Schutzrecht „Vetō“ der Volkstribunen (*tribūnī plēbis*)?",
				"~Mit „Vetō!“ stoppten sie Beschlüsse gegen Plebejer.",
				[
					["~Nur der älteste Patrizier durfte „Vetō!“ gegen die Volksversammlung rufen.", "Das Vetorecht war gerade das Schutzinstrument der plebejischen Volkstribunen!"],
					["~Mit „Vetō!“ zwang man Klienten zur morgendlichen salūtātiō.", "Die *salūtātiō* gehörte zum freiwilligen Treueverhältnis des Klientelwesens."],
				],
				"Richtig: Unverletzliche (*sacrōsānctī*) Volkstribunen konnten mit „*Vetō!*“ („Ich verbiete!“) Beschlüsse gegen Plebejer stoppen.",
			),
			bonusChoice(
				"b2",
				"Was kennzeichnete das Klientelwesen zwischen *patrōnus* und *cliēns*?",
				"~Gegenseitige fidēs: Schutz gegen Wahlunterstützung",
				[
					["~Einseitige Sklaverei ohne jede Pflicht für den patrōnus", "Klienten waren freie Bürger; auch der *patrōnus* hatte feste Schutzpflichten (*fidēs*)."],
					["~Ein Militärbündnis zwischen Rom und Karthago zur See", "Das Klientelwesen war ein innerstädtisches Gesellschaftsnetz in Rom."],
				],
				"Genau: *patrōnus* und *cliēns* verband gegenseitige *fidēs* – Schutz vor Gericht und Hilfe gegen *salūtātiō*, Begleitung und Wahlstimme.",
			),
		],
		again: "Übersicht Republik & Klientelwesen öffnen",
		jobs: [
			"Beschreibe das Geben und Nehmen zwischen *patrōnus* und *cliēns* für beide Seiten",
			"Vergleiche Volksversammlung und Volkstribunen beim Schutz ärmerer Bürger",
		],
		starts: [
			"~Der patrōnus half dem cliēns durch …",
			"~Im Gegenzug unterstützte der cliēns …",
		],
		topic: "Ständegesellschaft, Klientelwesen & Organe",
		card: ["Vetō! · Annuität · Kollegialität", "Machtkontrolle in der römischen Republik"],
	},

	/* ---------- 31. l6-hannibal-punische-kriege ---------- */
	{
		id: "l6-hannibal-punische-kriege",
		picture: hannibalScene,
		finalLook: "3",
		hook: "Zieh den Regler durch den 2. Punischen Krieg – von Hannibals Alpenzug 218 v. Chr. bis zu Scipios Sieg bei Zama 202 v. Chr.!",
		found: "Nach dem Alpenzug (218), Cannae (216) und „*Hannibal ante portās!*“ (211) retteten Fabius *Cunctātor*, die treuen *sociī* und Scipios Sieg bei Zama (202) Rom.",
		explore: {
			kind: "slide",
			from: "218 v. Chr.",
			to: "202 v. Chr.",
			label: "Verlauf 2. Punischer Krieg",
			stops: [
				"218 v. Chr.: Hannibal zieht mit Soldaten und Kriegselefanten über die Alpen nach Italien.",
				"216 v. Chr.: Bei Cannae erleidet Rom seine schwerste Niederlage – Fabius *Cunctātor* zermürbt Hannibal durch Abwarten.",
				"211 v. Chr.: Hannibal rückt bis vor Rom („*Hannibal ante portās!*“), doch die meisten *sociī* bleiben Rom treu!",
				"202 v. Chr.: P. Cornēlius Scīpiō (Africānus) landet in Nordafrika und besiegt Hannibal bei Zama.",
			],
			goal: 3,
		},
		pieces: [
			{
				kind: "text",
				title: "Drei Punische Kriege und der Alpenzug (218 v. Chr.)",
				look: "0",
				text: "Im 1. Punischen Krieg (264–241 v. Chr.) rang Rom Karthago Sizilien (erste Provinz) ab. Zu Beginn des 2. Punischen Krieges (218–201 v. Chr.) überquerte Hannibal 218 v. Chr. kühn mit Kriegselefanten die Alpen.",
				chips: [
					[c("abl", "~264–241 v. Chr.", "1. Krieg: Sizilien"), c("verb", "~218 v. Chr.", "Alpenübergang")],
				],
			},
			{
				kind: "text",
				title: "Cannae (216), Fabius Cunctātor & treue sociī",
				look: "2",
				text: "Nach Roms schwerster Niederlage bei Cannae (216 v. Chr.) und selbst als Hannibal 211 v. Chr. vor Rom stand („*Hannibal ante portās!*“), brach Rom nicht zusammen: Fabius *Cunctātor* mied offene Schlachten, und die große Mehrheit der italischen Bundesgenossen (*sociī*) hielt Rom die Treue und stellte weiter Soldaten!",
				chips: [
					[c("verb", "~216 v. Chr.", "Cannae"), c("acc", "~211 v. Chr.", "Hannibal ante portās!"), c("gen", "sociī", "hielten die Treue")],
				],
			},
			{
				kind: "text",
				title: "Wende bei Zama (202 v. Chr.) und 146 v. Chr.",
				look: "3",
				text: "P. Cornēlius Scīpiō (Africānus) landete mit einem Heer in Nordafrika, zwang Hannibal aus Italien abzurücken und besiegte ihn 202 v. Chr. entscheidend bei Zama. Im 3. Punischen Krieg (149–146 v. Chr.) wurde Karthago zerstört.",
				chips: [
					[c("nom", "~202 v. Chr.", "Scipio siegt bei Zama"), c("abl", "~146 v. Chr.", "Zerstörung Karthagos")],
				],
			},
		],
		rounds: [
			place(
				"steps",
				"Den 2. Punischen Krieg ordnen",
				"Bringe die vier Wendepunkte in die genaue zeitliche Abfolge.",
				[
					["s1", "1. 218 v. Chr.", "dat"],
					["s2", "2. 216 v. Chr.", "verb"],
					["s3", "3. 211 v. Chr.", "acc"],
					["s4", "4. 202 v. Chr.", "nom"],
				],
				[
					["~Hannibals Alpenübergang nach Italien", "s1", "218 v. Chr. beginnt der Feldzug nach Italien."],
					["~Schlacht bei Cannae & Strategie des Fabius Cunctātor", "s2", "216 v. Chr. folgt die Einkesselung bei Cannae."],
					["~„Hannibal ante portās!“ vor den Toren Roms", "s3", "211 v. Chr. steht Hannibal vor Rom – nicht schon beim Alpenzug!"],
					["~Scipios entscheidender Sieg bei Zama in Nordafrika", "s4", "202 v. Chr. endet der 2. Punische Krieg entscheidend."],
				],
				"Alle vier Daten sitzen auf den Punkt!",
			),
			place(
				"rows",
				"Personen und Gruppen zuordnen",
				"Ordne jedem Akteur seine entscheidende Rolle im 2. Punischen Krieg zu.",
				[
					["han", "führte 218 v. Chr. Heer und Elefanten über die Alpen", "dat"],
					["fab", "zermürbte Hannibal durch kluges Zögern ohne offene Schlacht", "abl"],
					["sci", "landete in Nordafrika und siegte 202 v. Chr. bei Zama", "nom"],
					["soc", "hielten Rom nach Cannae die Treue und stellten weiter Soldaten", "gen"],
				],
				[
					["~Hannibal Barkas", "han", "Der karthagische Feldherr zog 218 über die Alpen."],
					["~Fabius Cunctātor", "fab", "*Cunctātor* bedeutet „der Zauderer“."],
					["~P. Cornēlius Scīpiō", "sci", "Scipio trug den Krieg nach Nordafrika."],
					["sociī", "soc", "Die treuen italischen Bundesgenossen retteten Rom."],
				],
				"Jede historische Rolle richtig getroffen!",
			),
			talk(
				"Gegenüber vor Zama (202 v. Chr.)",
				"Vor der Entscheidungsschlacht blicken Hannibal und Scipio zurück. Wähle dreimal historisch genau.",
				"hannibal",
				"scipio",
				[
					[
						"~Nach meinem großen Sieg bei Cannae 216 v. Chr. dachte ich, Rom würde sofort aufgeben!",
						[
							["~Unsere Bundesgenossen (sociī) hielten uns die Treue und stellten neue Soldaten!", "Genau darin lag Roms Stärke trotz der Niederlagen!", true],
							["~Wir riefen König Pyrrhos mit Elefanten zu Hilfe.", "Pyrrhos hatte schon Jahrzehnte früher gegen Rom gekämpft."],
						],
					],
					[
						"~Und warum musste ich Italien überhaupt verlassen?",
						[
							["~Weil ich mit meinem Heer in Nordafrika landete und Karthago bedrohte!", "Richtig: Scipios Gegenangriff zwang Hannibal nach Afrika zurück.", true],
							["~Weil der Vesuv 202 v. Chr. meine Flotte zerstörte.", "Der Vesuvausbruch war erst 79 n. Chr.!"],
						],
					],
					[
						"~Wann riefen die Römer in Panik „Hannibal ante portās!“?",
						[
							["~211 v. Chr., als du plötzlich vor den Toren Roms standest – aber die Stadt nicht einnahmst.", "Exakt: 211 v. Chr.!", true],
							["~Schon 264 v. Chr. im Ersten Punischen Krieg auf Sizilien.", "Im 1. Krieg kämpfte noch nicht Hannibal vor Rom."],
						],
					],
				],
				"~Die Geschichte entscheidet sich heute bei Zama.",
				"Alle Fakten sitzen!",
				{ look: "3" },
			),
		],
		tips: [
			"Gesucht sind Roms schwerste Niederlage (216 in Apulien) und Scipios Sieg (202 in Nordafrika).",
			"Der Ort in Apulien (216 v. Chr.) beginnt mit *C-* und hat Doppel-*n*.",
			"Lateinischer Beiname für „der Zauderer“ (zu *cunctārī* = zögern).",
		],
		slips: [
			"450 v. Chr. war das Zwölftafelgesetz, 79 n. Chr. der Vesuvausbruch – nicht der 2. Punische Krieg.",
			"509 v. Chr. begann die Republik, Jahrhunderte vor Hannibal.",
		],
		extra: reqChoice(
			"p3",
			"Warum brach Rom nach den verheerenden Niederlagen gegen Hannibal bis hin zu Cannae nicht zusammen?",
			"~Die meisten Bundesgenossen (sociī) blieben treu und stellten Soldaten.",
			[
				["~Weil Hannibal schon 216 v. Chr. nach seinem Sieg bei Cannae freiwillig nach Spanien heimkehrte.", "Hannibal blieb noch über ein Jahrzehnt lang mit seinem Heer in Italien!"],
				["~Weil der Senat sofort die Republik abschaffte und sich Karthago unterwarf.", "Im Gegenteil: Der Senat hielt mit eiserner *cōnstantia* durch."],
			],
			"Genau: Das Bündnissystem der treuen *sociī* und die Standhaftigkeit des Senats hielten Rom aufrecht.",
			"Denke an Roms italische Bundesgenossen (*sociī*).",
		),
		bonus: [
			bonusType(
				"b1",
				"In welchem Jahr v. Chr. überquerte Hannibal zu Beginn des 2. Punischen Krieges die Alpen? ___ v. Chr.",
				["218"],
				"Richtig: 218 v. Chr. zog Hannibal über die Alpen (216 folgte Cannae, 211 „Hannibal ante portās!“, 202 Zama).",
				"Zwei Jahre vor der Schlacht bei Cannae (216 v. Chr.).",
			),
			bonusChoice(
				"b2",
				"Wie gelang es P. Cornēlius Scīpiō (Africānus) 202 v. Chr., den 2. Punischen Krieg zu entscheiden?",
				"~Landung in Nordafrika → Sieg über Hannibal bei Zama",
				[
					["~Er belagerte Hannibal zehn Jahre lang mit einem hölzernen Pferd in den Alpen.", "Das hölzerne Pferd gehört zum Trojanischen Mythos, nicht zu Scipio."],
					["~Er schloss mit Hannibal in Syrakus einen dauerhaften Frieden ohne Schlacht.", "Die Entscheidung fiel in der Schlacht bei Zama (202 v. Chr.) in Nordafrika."],
				],
				"Genau: Scipios Landung in Nordafrika zwang Hannibal aus Italien abzurücken und führte zum Sieg bei Zama (202 v. Chr.).",
			),
		],
		again: "Zeitleiste der Punischen Kriege öffnen",
		jobs: [
			"Ordne die vier Stationen des 2. Punischen Krieges und erkläre kurz ihre Bedeutung",
			"Übersetze den lateinischen Satz über Hannibal und begründe den Ruf „Hannibal ante portās!“",
		],
		starts: [
			"~1. 218 v. Chr.: Alpenübergang …",
			"~2. 216 v. Chr.: Schlacht bei Cannae …",
		],
		topic: "Hannibal & die Punischen Kriege",
		card: ["Hannibal ante portās!", "Hannibal steht vor den Toren! (211 v. Chr.)"],
	},

	/* ---------- 32. l6-roemische-werte-opfer ---------- */
	{
		id: "l6-roemische-werte-opfer",
		picture: werteScene,
		finalLook: "2",
		hook: "Was hielt Rom nach innen und nach oben zusammen? Klick alle vier Wertbegriffe am Tempelaltar durch!",
		found: "*fidēs*, *cōnstantia*, *concordia* und *clēmentia* prägten den Staat; im Opfer galt streng genaues *dō ut dēs*.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "fidēs",
					say: "*fidēs* = Vertragstreue zwischen Völkern und gegenseitiges Vertrauen zwischen Patron und Klient.",
				},
				{
					text: "cōnstantia",
					say: "*cōnstantia* = unerschütterliche Standhaftigkeit und Besonnenheit selbst nach Cannae.",
				},
				{
					text: "concordia",
					say: "*concordia* („Herz zu Herz“) = innere Eintracht und Versöhnung nach den Ständekämpfen.",
				},
				{
					text: "clēmentia",
					say: "*clēmentia* = Milde und Schonung gegenüber einem Unterlegenen.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "fidēs und cōnstantia in der Krise",
				look: "2",
				text: "Zum römischen *mōs maiōrum* gehören in Klasse 6 vor allem *fidēs* (Vertragstreue & Klientelschutz) und *cōnstantia* (Standhaftigkeit und Besonnenheit, mit der Rom selbst nach der Niederlage bei Cannae nicht aufgab).",
				chips: [
					[c("nom", "fidēs", "Vertragstreue"), c("verb", "cōnstantia", "Standhaftigkeit nach Cannae")],
				],
			},
			{
				kind: "text",
				title: "concordia und clēmentia im Zusammenleben",
				look: "3",
				text: "Nach dem Ende der Ständekämpfe errichteten die Römer der *Concordia* einen Tempel – sie stand für innere Eintracht und Versöhnung zwischen den gesellschaftlichen Gruppen („Herz zu Herz“). *clēmentia* bezeichnete Milde gegenüber Besiegten.",
				chips: [
					[c("gen", "concordia", "innere Eintracht"), c("dat", "clēmentia", "Milde")],
				],
			},
			{
				kind: "text",
				title: "Römisches Opfer: dō ut dēs und Ritualtreue",
				look: "0",
				text: "Im Opfer (*sacrificium*) galt das Vertragsprinzip *dō ut dēs* („Ich gebe, damit du gibst“). Neben unblutigen Gaben (Weihrauch, Wein, *mola salsa*) gab es das dreifache Staatsopfer *suovetaurilia* (*sūs, ovis, taurus*). Ein Versprecher machte das Ritual ungültig; der *haruspex* prüfte die Leber.",
				chips: [
					[c("acc", "dō ut dēs", "Ich gebe, damit du gibst"), c("abl", "suovetaurilia", "sūs · ovis · taurus")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Werte in historische Lagen einordnen",
				"Ordne jeden römischen Wertbegriff der passenden Situation zu.",
				[
					["fid", "Zuverlässigkeit bei Verträgen und im Klientelwesen", "nom"],
					["con", "Standhaftigkeit und Besonnenheit nach Cannae", "verb"],
					["cor", "innere Eintracht und Versöhnung nach den Ständekämpfen", "gen"],
					["cle", "Milde und Schonung gegenüber Unterlegenen", "dat"],
				],
				[
					["fidēs", "fid", "*fidēs* bedeutet Vertrauen und Vertragstreue."],
					["cōnstantia", "con", "*cōnstantia* (zu *stāre*) = festes Standhalten."],
					["concordia", "cor", "In *con-cord-ia* steckt *cor* („Herz“): Herz zu Herz!"],
					["clēmentia", "cle", "*clēmentia* bedeutet Milde."],
				],
				"Alle vier republikanischen Werte genau getroffen!",
			),
			place(
				"boxes",
				"Unblutiges Opfer oder suovetaurilia?",
				"Sortiere die sechs Opfergaben richtig ein.",
				[
					["unblutig", "Unblutige Gaben", "abl"],
					["tier", "Tieropfer (*suovetaurilia*)", "verb"],
				],
				[
					["~Weihrauch", "unblutig", "Weihrauch verbrannte duftend auf dem Altar."],
					["~Wein", "unblutig", "Wein wurde als Trankopfer ausgegossen."],
					["mola salsa", "unblutig", "Gesalzener Opferkuchen (*mola salsa*)."],
					["sūs", "tier", "*sūs* = Schwein (erster Teil von *su-ove-taur-ilia*)."],
					["ovis", "tier", "*ovis* = Schaf (zweiter Teil von *su-ove-taur-ilia*)."],
					["taurus", "tier", "*taurus* = Stier (dritter Teil von *su-ove-taur-ilia*)."],
				],
				"Du kennst alle Bestandteile des römischen Opfers!",
			),
			mixer(
				"Regeln der römischen Religion",
				"Wähle dreimal die zutreffende Erklärung.",
				["0", "1", "2", "3"],
				[
					[
						"Das Opferprinzip *dō ut dēs* bedeutet:",
						[
							["~„Ich gebe, damit du gibst“ – ein genaues Vertragsverhältnis mit den Göttern.", "Genau: Korrektes Ritual sichert den *pāx deōrum*.", true],
							["~„Ich kämpfe, damit du schläfst“ – ein Soldateneid.", "*dō* (ich gebe) + *ut* + *dēs* (du gibst) ist die Opferformel."],
						],
					],
					[
						"Wenn der Priester sich beim Gebet versprach,",
						[
							["~verlor das Ritual seine Gültigkeit und musste von vorn wiederholt werden.", "Richtig: peinliche Wortgenauigkeit war entscheidend!", true],
							["~durfte er das Gebet frei weitersprechen.", "Abweichungen gefährdeten nach römischem Glauben den Frieden mit den Göttern."],
						],
					],
					[
						"Die Leber des Opfertiers prüfte als Fachmann der",
						[
							["haruspex", "Treffer: Der *haruspex* deutete die Eingeweide (Leberschau).", true],
							["tribūnus", "Ein Volkstribun war ein politisches Schutzamt, kein Opferschauer."],
						],
					],
				],
				"Werte und Religion der Republik sitzen!",
			),
		],
		tips: [
			"Römische Religion war ein genaues Rechtsritual – durfte ein Fehler stehen bleiben?",
			"Verwandt mit *stāre* („fest stehen bleiben“): Standhaftigkeit.",
			"Verbinde *sūs* (Schwein) + *ovis* (Schaf) + *taurus* (Stier) zu einem langen Wort!",
		],
		slips: [
			"Im römischen Opfer erfand man nichts frei – jeder Wortlaut lag genau fest.",
			"Ein Versprecher galt als gefährlicher Ritualfehler, niemals als Sieg.",
		],
		extra: reqChoice(
			"p3",
			"Was besagt das römische Opferprinzip „*dō ut dēs*“?",
			"~„Ich gebe, damit du gibst“ (Vertrag durch Ritual)",
			[
				["~„Ich gebe ohne jede Erwartung“ – ein reines Dankeslied ohne Regeln", "Gerade die Gegenseitigkeit und exakte Form prägen *dō ut dēs*."],
				["~„Ich verbiete“ – das Einspruchsrecht der Volkstribunen", "„Ich verbiete“ heißt *Vetō!*, nicht *dō ut dēs*."],
			],
			"Genau: *dō ut dēs* („Ich gebe, damit du gibst“) fasst die römische Vertragsbeziehung zu den Göttern zusammen.",
			"Übersetze *dō* (1. Sg. von *dare*) und *dēs* (2. Sg. Konj. von *dare*).",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welche Bedeutung hat *concordia* im Staat nach dem Ende der Ständekämpfe?",
				"~Innere Eintracht und Versöhnung („Herz zu Herz“)",
				[
					["~Strenge Strafe gegen besiegte Feinde im Krieg außerhalb Italiens", "Schonung gegenüber Besiegten wäre *clēmentia*; *concordia* meint innere Eintracht."],
					["~Genaue Prüfung der Opferleber durch den haruspex am Tempelaltar", "In *con-cord-ia* steckt *cor* (Herz) – Eintracht zwischen Patriziern und Plebejern."],
				],
				"Richtig: *concordia* („Herz zu Herz“) stand für innere Eintracht und Versöhnung zwischen den gesellschaftlichen Gruppen.",
			),
			bonusType(
				"b2",
				"Wie heißt der etruskisch-römische Opferschauer, der beim Tieropfer die Leber prüfte?",
				["haruspex"],
				"Genau: Der *haruspex* untersuchte die Leber als Zeichen göttlicher Zustimmung.",
				"Das lateinische Wort beginnt mit *har-* und endet auf *-spex* (von *specere* = schauen).",
			),
		],
		again: "Übersicht Werte & Opfer noch einmal öffnen",
		jobs: [
			"Ordne *fidēs*, *cōnstantia*, *concordia* und *clēmentia* je einer Situation in Klasse 6 zu",
			"Vergleiche das römische Opferverständnis (*dō ut dēs*) mit persönlichem Beten heute",
		],
		starts: [
			"~fidēs zeigt sich bei …",
			"~cōnstantia zeigte Rom nach …",
			"~concordia bedeutete …",
		],
		topic: "Römische Werte & Opferritual",
		card: ["fidēs · cōnstantia · concordia · dō ut dēs", "Werte und Ritual der römischen Republik"],
	},

	/* ---------- 33. l6-gegenwart-antikenbezuege ---------- */
	{
		id: "l6-gegenwart-antikenbezuege",
		picture: gegenwartScene,
		finalLook: "euro veto pc faden",
		hook: "Die Antike steckt in Geldbeutel, Nachrichten und Computer: Tippe alle vier Gegenwartsspuren an!",
		found: "Europa, Republik, Veto, Pyrrhussieg, Trojaner und Ariadnefaden verbinden deinen Alltag direkt mit Klasse 6 – zugleich prüfen wir antike Ideen kritisch!",
		explore: {
			kind: "finds",
			spots: [
				{
					id: "euro",
					x: 212,
					y: 108,
					w: 164,
					r: 72,
					label: "~Europa heute",
					ask: "Europa:",
					answer: "Name unseres Erdteils – und Motiv z. B. auf griechischen 2-Euro-Münzen sowie den Euro-Banknoten!",
				},
				{
					id: "veto",
					x: 588,
					y: 108,
					w: 164,
					r: 72,
					label: "~Republik und Veto",
					ask: "Republik & Veto:",
					answer: "Von *rēs pūblica* und dem Schutzruf *Vetō!* der Volkstribunen – lebendig in Politik und Recht.",
				},
				{
					id: "pc",
					x: 212,
					y: 292,
					w: 164,
					r: 72,
					label: "~Trojaner in der Informatik",
					ask: "Trojaner (IT-Sicherheit):",
					answer: "Schadprogramm, das sich wie das hölzerne Pferd von Troja als nützliches oder harmloses Programm tarnt.",
				},
				{
					id: "faden",
					x: 588,
					y: 292,
					w: 164,
					r: 72,
					label: "~Ariadnefaden und Pyrrhussieg",
					ask: "Ariadnefaden & Pyrrhussieg:",
					answer: "Rettender Leitfaden aus einem Problem (Theseus/Ariadne) bzw. ein Erfolg mit zu hohen Kosten (Pyrrhos).",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Politik- und Geschichtsbegriffe im Alltag",
				look: "veto",
				text: "Viele Wörter in den Nachrichten stammen direkt aus Klasse 6: *Republik* (*rēs pūblica*), *Veto* (Volkstribunen), *Demokratie* (Athen), *Hannibal ante portās!* (unmittelbare Gefahr) und *Pyrrhussieg* (ein Erfolg mit so hohen Kosten, dass er einer Niederlage gleicht).",
				chips: [
					[c("nom", "~Republik", "rēs pūblica"), c("verb", "~Veto", "Volkstribunen"), c("acc", "~Pyrrhussieg", "zu teurer Sieg")],
				],
			},
			{
				kind: "text",
				title: "Mythenmotive in Technik, Sprache und Geldbeutel",
				look: "euro pc",
				text: "Auch Mythen leben überall weiter: unser Kontinent *Europa* (und Motiv auf 2-Euro-Münzen und Euro-Banknoten), *Trojaner* als getarnte Schadprogramme, *Odyssee* (lange Irrfahrt), *Achillesferse* (verwundbare Stelle), *Ariadnefaden* (Ausweg) und *Ikarus-Flug* (Selbstüberschätzung).",
				chips: [
					[c("nom", "~Europa", "Erdteil & Euro"), c("dat", "~Trojaner", "IT-Tarnung"), c("abl", "~Achillesferse", "Schwachstelle")],
				],
			},
			{
				kind: "text",
				title: "Antike heute kritisch bewerten",
				look: "euro veto pc faden",
				text: "Wir übernehmen antike Ideen nicht blind: Wir schätzen Rechtsstaatlichkeit (Zwölftafeln), Machtteilung und demokratische Mitbestimmung – stellen aber kritisch fest, dass damals Frauen, Sklaven und Zugewanderte ausgeschlossen waren. Heute gelten allgemeine Menschenrechte für alle.",
				chips: [
					[c("gen", "~Schätzen", "Rechtsstaat & Machtteilung"), c("verb", "~Kritisch prüfen", "Menschenrechte für alle!")],
				],
			},
		],
		rounds: [
			spot(
				"Antike heute aufspüren",
				"Tippe das passende Medaillon für jedes Alltagsbeispiel an.",
				"0",
				[
					["euro", 212, 108, "~Europa", 72, 164],
					["veto", 588, 108, "~Republik und Veto", 72, 164],
					["pc", 212, 292, "~Trojaner", 72, 164],
					["faden", 588, 292, "~Ariadnefaden und Pyrrhussieg", 72, 164],
				],
				[
					["~Motiv auf Euro-Banknoten und Name unseres Kontinents", "euro", "Schau links oben auf Europa."],
					["~Einspruchsrecht im Politik-Unterricht", "veto", "Rechts oben stehen Republik und Veto."],
					["~Getarntes Schadprogramm auf dem Computer", "pc", "Links unten steht der IT-Trojaner."],
					["~Kluger Leitfaden aus einem unübersichtlichen Problem", "faden", "Rechts unten steht der Ariadnefaden."],
				],
				"Du siehst die Antike überall im Alltag!",
			),
			place(
				"rows",
				"Redewendungen richtig deuten",
				"Verbinde jeden modernen Ausdruck mit seiner genauen Bedeutung.",
				[
					["pyr", "Erfolg mit so hohen Kosten, dass er fast einer Niederlage gleicht", "verb"],
					["ari", "rettender Leitfaden durch ein unübersichtliches Problem", "abl"],
					["tro", "getarntes Schadprogramm, das sich als nützlich ausgibt", "dat"],
					["han", "Warnruf vor einer unmittelbar bevorstehenden Gefahr", "acc"],
				],
				[
					["~Pyrrhussieg", "pyr", "Benannt nach König Pyrrhos’ verlustreichen Siegen."],
					["~Ariadnefaden", "ari", "Ariadnes Wollknäuel im kretischen Labyrinth."],
					["~Trojanisches Pferd", "tro", "Nach Odysseus’ getarnter Holzpferd-List."],
					["Hannibal ante portās!", "han", "Römischer Schreckensruf aus dem Jahr 211 v. Chr."],
				],
				"Alle vier modernen Ausdrücke sicher erklärt!",
			),
			talk(
				"Was bleibt – und was ändern wir?",
				"Lucia und Marcus diskutieren, wie man heute über Antike urteilt. Wähle dreimal überzeugend.",
				"lucia",
				"marcus",
				[
					[
						"~Warum heißen manche Computerviren heute „Trojaner“?",
						[
							["~Weil sie sich wie das hölzerne Pferd als nützliches Programm tarnen.", "Genau: das Opfer öffnet selbst arglos die Tür!", true],
							["~Weil sie besonders langsame alte Programme sind.", "Entscheidend ist die Tarnung, nicht die Geschwindigkeit."],
						],
					],
					[
						"~Und was können wir aus Athen und Rom heute schätzen – aber auch kritisieren?",
						[
							["~Schätzen: Recht & Machtteilung; kritisieren: Ausschluss von Frauen und Sklaven.", "Stark! So urteilt man differenziert aus heutiger Sicht.", true],
							["~Alles in der Antike war genau gleich wie unsere Menschenrechte heute.", "Nein – Sklaverei und fehlendes Frauenwahlrecht widersprechen heutigen Menschenrechten."],
						],
					],
					[
						"~Wo begegnet dir die mythologische Figur Europa sogar im Geldbeutel?",
						[
							["~Auf der 2-Euro-Münze und im Wasserzeichen der Euro-Banknoten.", "Treffer – und natürlich im Namen unseres Erdteils!", true],
							["~Nur in alten lateinischen Wörterbüchern.", "Sie prägt Münzen, Scheine und unseren Kontinentnamen."],
						],
					],
				],
				"~Gut gesehen – Antike und Gegenwart greifen eng ineinander.",
				"Gespräch souverän gelöst!",
				{ look: "euro veto pc faden" },
			),
		],
		tips: [
			"Überlege, wie das hölzerne Pferd vor Troja getarnt war.",
			"Wer gab Theseus das rettende Wollknäuel im Labyrinth?",
			"Erinnere dich an König Pyrrhos’ zu teure Siege.",
		],
		slips: [
			"Ein Trojaner in der Informatik hat nichts mit Ruderbooten in Ostia zu tun.",
			"Volkstribunen auf dem Forum sind römische Geschichte, nicht der Troja-Mythos.",
		],
		extra: reqChoice(
			"p3",
			"Wo begegnet uns heute der Name der mythologischen Figur „Europa“?",
			"~Als Erdteil sowie auf Euro-Banknoten und 2-Euro-Münzen",
			[
				["~Ausschließlich als Fachwort für eine antike Vulkanwolke am Vesuv", "Die Vulkanwolke heißt nach Plinius „plinianisch“ (*fōrma pīnus*)."],
				["~Nur als Bezeichnung für das römische Wahlrecht im Senat", "Europa ist der Name unseres Kontinents nach der phönizischen Königstochter."],
			],
			"Genau: Nach der mythologischen Prinzessin Europa heißt unser Erdteil – ihr Porträt ziert auch Euro-Banknoten und Münzen.",
			"Schau auf die Landkarte unseres Erdteils und in den Geldbeutel!",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welche moderne Bedeutung hat der Ausdruck „Pyrrhussieg“?",
				"~Ein Erfolg mit so hohen Kosten, dass er einer Niederlage gleicht.",
				[
					["~Ein unerwarteter Zufallssieg ohne jede eigene Anstrengung oder Opfer", "Genau umgekehrt: Er kostet den Sieger fast alle eigenen Kräfte."],
					["~Ein heimlicher Computerangriff durch ein getarntes Geschenk", "Das ist ein Trojanisches Pferd / Trojaner, kein Pyrrhussieg."],
				],
				"Richtig: Ein Pyrrhussieg lohnt sich wegen der enormen eigenen Kosten nicht.",
			),
			bonusType(
				"b2",
				"Welches deutsche Wort aus dem Troja-Mythos bezeichnet bis heute die einzige empfindliche Schwachstelle einer Sache oder Person?",
				["achillesferse"],
				"Genau: Die Achillesferse war die einzige verwundbare Stelle des griechischen Vorkämpfers Achilles.",
				"Verbinde den Namen des stärksten Griechen vor Troja (*Achilles*) mit dem Körperteil am Fuß.",
			),
		],
		again: "Antikenbezüge noch einmal öffnen",
		jobs: [
			"Erkläre drei moderne Ausdrücke aus ihrem antiken Ursprung und ihrer heutigen Nutzung",
			"Beurteile die römische Republik oder Attische Demokratie aus heutiger Sicht",
		],
		starts: [
			"~1. Pyrrhussieg: Ursprung ist …",
			"~2. Trojanisches Pferd: Heute meint man …",
		],
		topic: "Antikenbezüge in unserer Gegenwart",
		card: ["Europa · Veto · Ariadnefaden · Trojaner", "Antike mitten in unserer Gegenwart"],
	},
];
