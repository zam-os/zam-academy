// Stage 1 (Wortschatz & Brücken — Arcus Rōmānus): 5 studio lessons.
import {
	brueckenScene,
	familienScene,
	inschriftenScene,
	kontextScene,
	wortbildungScene,
} from "../scenes/arcus";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	mark,
	mixer,
	place,
	reqChoice,
	spot,
	stones,
	talk,
} from "./make";

export const ARCUS: StudioLesson[] = [
	/* ---------- 1. l6-kontext-wortschatz [RECITE] ---------- */
	{
		id: "l6-kontext-wortschatz",
		picture: kontextScene,
		finalLook: "4",
		hook: "Ein einziges Verb, vier ganz verschiedene Szenen: Klick die Wendungen an und sieh, wie das Begleitwort den Sinn von *petere* und *agere* lenkt.",
		found: "Objekt und Präposition entscheiden immer: Erst der Kontext verrät die passende deutsche Bedeutung.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "auxilium petere",
					say: "Mit einem abstrakten Gut (*auxilium, pācem*) heißt *petere* „um etwas bitten“.",
				},
				{
					text: "urbem petere",
					say: "Mit einem Ort als Ziel (*urbem, Italiam*) heißt *petere* „ansteuern / aufsuchen“.",
				},
				{
					text: "hostem petere",
					say: "Mit einem Gegner (*hostem gladiō*) heißt *petere* „angreifen“.",
				},
				{
					text: "cum cīvibus agere",
					say: "*agere* mit *cum* + Ablativ und *dē pāce* heißt „mit den Bürgern verhandeln“.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "agere: immer nach dem Begleitwort",
				look: "4",
				text: "Viele Grundwörter decken ein ganzes Bedeutungsfeld ab. *agere* meint im Kern „in Bewegung setzen“, übersetzt sich aber je nach Objekt oder Präposition ganz anders.",
				chips: [
					[c("verb", "grātiās agere", "danken"), c("verb", "vītam agere", "führen")],
					[c("abl", "cum cīvibus dē pāce agere", "verhandeln")],
				],
			},
			{
				kind: "text",
				title: "petere: bitten, ansteuern oder angreifen?",
				look: "2",
				text: "Prüfe bei *petere* sofort das Akkusativobjekt: Ein Zielort bedeutet „ansteuern“, ein Wunsch wie *pācem* oder *auxilium* bedeutet „bitten“.",
				chips: [
					[c("acc", "Italiam petere", "ansteuern"), c("acc", "pācem petere", "bitten")],
					[c("abl", "hostem gladiō petere", "angreifen")],
				],
			},
			{
				kind: "text",
				title: "rēs und signum im römischen Alltag",
				look: "1",
				text: "Auch Nomen wie *rēs* und *signum* hängen am Begleitwort: *rēs pūblica* ist der Staat, *rēs gestae* sind Taten (Geschichte), *rēs novae* ein Umsturz; *signum* kann Zeichen, Feldzeichen oder Statue meinen.",
				chips: [
					[c("nom", "rēs pūblica", "Staat"), c("nom", "rēs gestae", "Taten")],
					[c("nom", "rēs novae", "Umsturz"), c("acc", "signum ducis", "Zeichen")],
				],
			},
			{
				kind: "recite",
				title: "Laut lesen und hören",
				text: "Hör dir die drei kurzen Kontextsätze mit *agere*, *petere*, *rēs* und *signum* an und sprich sie deutlich mit.",
			},
		],
		rounds: [
			place(
				"boxes",
				"Welcher Sinn passt?",
				"Ordne jede lateinische Wendung der passenden deutschen Bedeutung zu.",
				[
					["bitten", "bitten / verhandeln", "dat"],
					["ziel", "ansteuern / angreifen", "abl"],
					["tun", "danken / führen", "verb"],
				],
				[
					["pācem petere", "bitten", "*pācem* ist ein Wunsch → um Frieden bitten."],
					["cum cīvibus dē pāce agere", "bitten", "*cum* + Ablativ + *agere* heißt verhandeln."],
					["Italiam petere", "ziel", "Ein Land als Ziel mit *petere* heißt ansteuern / aufsuchen."],
					["hostem gladiō petere", "ziel", "Mit Gegner und Waffe heißt *petere* angreifen."],
					["grātiās agere", "tun", "*grātiās agere* heißt Dank abstatten."],
					["vītam agere", "tun", "*vītam agere* heißt ein Leben führen."],
				],
				"Stark! Du schaust erst auf Objekt und Präposition.",
			),
			mark(
				"text",
				"Spür die Signalwörter auf",
				"Tippe die vier Begleitwörter an, die den Sinn von *agere*, *petere*, *rēs* und *signum* festlegen.",
				[
					["Cōnsul", "Das Subjekt verrät noch nicht, was *agit* bedeutet."],
					["dē pāce", "Richtig: *dē pāce* zeigt, dass *agit* „verhandelt“ heißt.", true],
					["agit.", "Das Verb selbst ist mehrdeutig – such seinen Mitspieler."],
					["Cīvēs", "Wer handelt, klärt noch nicht die Bedeutung von *petunt*."],
					["auxilium", "Genau: *auxilium* lenkt *petunt* auf „um Hilfe bitten“.", true],
					["petunt.", "Suche das Akkusativobjekt zu *petunt*."],
					["Mīlitēs", "Suche das Begleitwort zu *rēs* oder *signum*."],
					["rēs", "Welches Wort gleich danach macht *rēs* eindeutig?"],
					["gestās", "Treffer: *rēs gestae* bedeutet Taten / Geschichte.", true],
					["nārrant", "Das Verb „erzählen“ ist hier eindeutig."],
					["et", "Kleine Konjunktion."],
					["signum", "Welcher Genitiv erklärt, welches *signum* gemeint ist?"],
					["ducis", "Genau: *signum ducis* ist das Signal des Anführers.", true],
					["exspectant.", "Schau auf die Nomen vor den Verben."],
				],
				"Alle vier Schlüsselwörter gefunden!",
			),
			talk(
				"Gespräch vor dem Senat",
				"Ein Senator prüft am Triumphbogen deinen Sprachblick. Wähle dreimal die passende Wendung.",
				"senator",
				"lucia",
				[
					[
						"~Wir brauchen Frieden! Wie sagst du „um Frieden bitten“?",
						[
							["pācem petere", "Richtig: *petere* + Wunsch heißt „um etwas bitten“.", true],
							["Italiam petere", "*Italiam petere* meint „Italien ansteuern“."],
							["pācem gestās", "*gestās* passt zu *rēs gestae*, nicht zu *pācem*."],
						],
					],
					[
						"~Und wie meldest du, dass der Konsul mit den Bürgern über Frieden verhandelt?",
						[
							["Cōnsul cum cīvibus dē pāce agit.", "Genau: *cum* + Ablativ + *agere* heißt „verhandeln“.", true],
							["Cōnsul cīvēs gladiō petit.", "Das hieße „greift die Bürger mit dem Schwert an“!"],
							["Cōnsul grātiās agit.", "*grātiās agere* heißt „danken“, nicht „verhandeln“."],
						],
					],
					[
						"~Zum Schluss: Wie nennen wir die großen Taten und Geschichte Roms?",
						[
							["rēs gestae", "Treffer: *rēs gestae* sind Taten / Geschichte.", true],
							["rēs novae", "*rēs novae* bezeichnet einen politischen Umsturz."],
							["signum pūblicum", "Der Staat heißt *rēs pūblica*, die Taten heißen *rēs gestae*."],
						],
					],
				],
				"~Optimē! Du liest jedes Wort im Zusammenhang.",
				"Perfekt bestanden!",
				{ look: "4" },
			),
		],
		tips: [
			"Achte auf *auxilium* (ein Wunsch) und *ā senātū*: Bittet man oder greift man an?",
			"*urbem* ist ein Ort – wohin bewegt man sich mit *petere*?",
			"Das kurze Wort aus drei Buchstaben steht für „Sache“ und bildet mit *pūblica* den Staat.",
		],
		slips: [
			"„angreifen“ passt nur zu einem Gegner (z. B. *hostem gladiō petere*), nicht zu *auxilium*.",
			"*petere* + *auxilium* meint kein Gebäude, sondern eine Bitte um Hilfe.",
		],
		extra: reqChoice(
			"p3",
			"Welche feste Verbindung mit *rēs* bedeutet „Taten / Geschichte“?",
			"rēs gestae",
			[
				["rēs novae", "*rēs novae* bedeutet „Umsturz / Revolution“."],
				["rēs pūblica", "*rēs pūblica* bezeichnet den Staat (das Gemeinwesen)."],
			],
			"Genau: *rēs gestae* (wörtlich „ausgeführte Dinge“) heißt „Taten / Geschichte“.",
			"In *gestae* steckt *gerere* („ausführen“).",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Woran unterscheidest du *Italiam petere* von *pācem petere*?",
				"~Land = ansteuern; Wunsch wie Frieden = bitten.",
				[
					[
						"~Bei einem Land bedeutet es „bitten“, bei Frieden „angreifen“.",
						"Genau andersherum: *Italiam* ist ein Reiseziel, *pācem* ein erbetenes Gut.",
					],
					[
						"~Beide Wendungen bedeuten immer „mit Bürgern verhandeln“.",
						"„Verhandeln“ drückt *cum* + Ablativ + *agere* aus, nicht *petere*.",
					],
				],
				"*Italiam petere* heißt „Italien ansteuern / aufsuchen“, *pācem petere* dagegen „um Frieden bitten“.",
			),
			bonusType(
				"b2",
				"Übersetze die Wendung *cum cīvibus dē pāce agere*: mit den Bürgern über Frieden ___ (1 deutscher Infinitiv)",
				["verhandeln"],
				"Genau: *cum* + Ablativ + *dē* + *agere* bedeutet „verhandeln“.",
				"Nicht wörtlich „tun“ oder „treiben“ – was tut ein Konsul mit Bürgern über Frieden?",
			),
		],
		again: "Kontextsätze noch einmal öffnen",
		jobs: [
			"Übersetze die drei Kontextsätze und begründe die Wortwahl",
			"Entwirf drei kurze Situationen für die Bedeutungen von *signum*",
		],
		starts: [
			"~Der Konsul verhandelt …",
			"~Die Bürger bitten …",
			"~rēs gestae heißt hier …",
		],
		topic: "agere, petere, rēs, signum im Kontext",
		card: ["Cōnsul cum cīvibus dē pāce agit.", "Der Konsul verhandelt mit den Bürgern über Frieden."],
	},

	/* ---------- 2. l6-wortfelder-familien ---------- */
	{
		id: "l6-wortfelder-familien",
		picture: familienScene,
		finalLook: "scrib duc vesuv republik",
		hook: "Wortfamilie oder Sachfeld? Tippe die vier Tafeln an und vergleiche, was die Wörter jeweils verbindet.",
		found: "Eine Wortfamilie teilt dieselbe Wurzel (*scrīb-*, *dūc-*); ein Sachfeld sammelt verschiedene Wörter zu einem Thema (Vesuv, Republik).",
		explore: {
			kind: "finds",
			spots: [
				{
					id: "scrib",
					x: 204,
					y: 152,
					w: 155,
					r: 48,
					label: "~Wortfamilie scrīb-",
					ask: "Wortfamilie *scrīb-*:",
					answer: "*scrībere*, *scrīptor* (Schriftsteller), *īnscrīptiō*, *dēscrībere* – alle teilen die Wurzel *scrīb-*.",
				},
				{
					id: "duc",
					x: 204,
					y: 286,
					w: 155,
					r: 48,
					label: "~Wortfamilie dūc-",
					ask: "Wortfamilie *dūc-*:",
					answer: "*dūcere* (führen), *dux* (Anführer), *prōdūcere*, *ēducāre* – gemeinsame Wurzel *dūc-/duc-*.",
				},
				{
					id: "vesuv",
					x: 596,
					y: 152,
					w: 155,
					r: 48,
					label: "~Sachfeld Vesuv",
					ask: "Sachfeld Vesuv:",
					answer: "*mōns* (Berg), *ignis* (Feuer), *fūmus* (Rauch), *cinis* (Asche) – verschiedene Wurzeln, ein Thema.",
				},
				{
					id: "republik",
					x: 596,
					y: 286,
					w: 155,
					r: 48,
					label: "~Sachfeld Republik",
					ask: "Sachfeld Republik:",
					answer: "*cōnsul*, *tribūnus*, *plēbs*, *lēx*, *concordia*, *discordia* – ein gemeinsames Geschichtsthema.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Wortfamilie: dieselbe Wurzel",
				look: "scrib duc",
				text: "In einer Wortfamilie steckt in jedem Wort derselbe Laut- und Sinnkern, egal ob Verb oder Nomen: Vom Stamm *dūc-/duc-* (führen) kommt *dux* (Anführer / Feldherr), von *scrīb-* kommt *scrīptor* (Schriftsteller).",
				chips: [
					[c("stem", "dūcere"), c("nom", "dux", "Anführer"), c("verb", "ēducāre", "erziehen")],
					[c("stem", "scrībere"), c("nom", "scrīptor", "Schriftsteller"), c("nom", "īnscrīptiō", "Inschrift")],
				],
			},
			{
				kind: "text",
				title: "Sachfeld: ein Thema, viele Wurzeln",
				look: "vesuv",
				text: "Ein Sachfeld bündelt Wörter aus ganz verschiedenen Wortfamilien, die zu derselben Szene gehören – wie bei Plinius’ Bericht über den Vesuvausbruch.",
				chips: [
					[c("nom", "mōns", "Berg"), c("nom", "ignis", "Feuer"), c("nom", "fūmus", "Rauch"), c("nom", "cinis", "Asche")],
				],
			},
			{
				kind: "text",
				title: "Wortschatz der Republik andocken",
				look: "republik",
				text: "Auch neue Politik- und Geschichtswörter merkst du dir leichter im Sachfeld Republik – oft in Gegensätzen wie *concordia* (Eintracht) und *discordia* (Zwietracht).",
				chips: [
					[c("nom", "cōnsul"), c("nom", "tribūnus"), c("nom", "lēx", "Gesetz")],
					[c("nom", "concordia", "Eintracht"), c("nom", "discordia", "Zwietracht")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Wortfamilie oder Sachfeld?",
				"Sortiere die sechs Kärtchen in die drei passenden Kästen.",
				[
					["duc", "Wortfamilie *dūc-*", "nom"],
					["scrib", "Wortfamilie *scrīb-*", "dat"],
					["vesuv", "Sachfeld Vesuv", "verb"],
				],
				[
					["dux", "duc", "*dux, ducis* trägt die Wurzel *duc-* (führen)."],
					["ēducāre", "duc", "In *ē-duc-āre* steckt der Stamm *duc-*."],
					["scrīptor", "scrib", "*scrīptor* (Schriftsteller) gehört zu *scrībere*."],
					["dēscrībere", "scrib", "Vorsilbe *dē-* + *scrībere* = beschreiben."],
					["fūmus", "vesuv", "*fūmus* (Rauch) gehört zum Sachfeld Vesuvausbruch."],
					["ignis", "vesuv", "*ignis* (Feuer) gehört zum Sachfeld Vesuvausbruch."],
				],
				"Sauber getrennt: Wurzel links, Thema rechts!",
			),
			spot(
				"Tafel-Schnelltest",
				"Tippe auf der Steintafel die Gruppe an, zu der das gesuchte Wort passt.",
				"0",
				[
					["scrib", 204, 152, "~Wortfamilie scrīb-", 48, 155],
					["duc", 204, 286, "~Wortfamilie dūc-", 48, 155],
					["vesuv", 596, 152, "~Sachfeld Vesuv", 48, 155],
					["republik", 596, 286, "~Sachfeld Republik", 48, 155],
				],
				[
					["prōdūcere", "duc", "Schau auf den Wortstamm: *prō-dūc-ere*."],
					["cinis", "vesuv", "*cinis* (Asche) gehört zum Vesuvausbruch."],
					["concordia", "republik", "*concordia* (Eintracht) gehört zur Republik."],
					["scrīptor", "scrib", "Hier steckt *scrīb-* / *scrīpt-* darin."],
				],
				"Jedes Wort sicher auf der Tafel verortet!",
			),
			mixer(
				"Ordne die Regeln",
				"Wähle in jeder Zeile den passenden Baustein für dein Lernnetz.",
				["0", "scrib", "scrib duc", "scrib duc vesuv republik"],
				[
					[
						"Die drei Wörter *fūmus*, *ignis* und *cinis* bilden das",
						[
							["~Sachfeld Vesuvausbruch", "Richtig: verschiedene Wurzeln, ein gemeinsames Thema.", true],
							["~Wortfeld zu scrībere", "Keines der drei Wörter hat die Wurzel *scrīb-*."],
						],
					],
					[
						"Vom Stamm *dūc-/duc-* (führen) stammt das Nomen",
						[
							["dux", "Genau: *dux, ducis* = Anführer / Feldherr.", true],
							["lēx", "*lēx* (Gesetz) hat eine andere Wurzel (*leg-*)."],
						],
					],
					[
						"Das Gegenteil von *concordia* (Eintracht) heißt",
						[
							["discordia", "Richtig: *dis-* (auseinander) + *cor* (Herz) = Zwietracht.", true],
							["īnscrīptiō", "*īnscrīptiō* (Inschrift) gehört zu *scrībere*."],
						],
					],
				],
				"Dein Wortschatznetz steht!",
			),
		],
		tips: [
			"Achte auf den gemeinsamen Stamm am Wortanfang oder in der Mitte: *scrīb-*.",
			"Gesucht ist der lateinische Infinitiv zu *scrīpt-* („schreiben“).",
			"Es beginnt mit *c-* und hat den Genitiv *cineris*.",
		],
		slips: [
			"Keines der drei Wörter bezeichnet Rauch, Feuer oder Asche vom Vesuv.",
			"*dēscrībere* ist ein Verb und hat gar keinen Genitiv.",
		],
		extra: reqChoice(
			"p3",
			"Welches Substantiv gehört zur Wortfamilie von *dūcere* („führen“)?",
			"dux",
			[
				["lēx", "*lēx, lēgis* („Gesetz“) hat nicht die Wurzel *dūc-/duc-*."],
				["fūmus", "*fūmus* („Rauch“) gehört zum Sachfeld Vesuv, nicht zu *dūcere*."],
			],
			"Genau: *dux, ducis m.* („Anführer / Feldherr“) trägt dieselbe Wurzel *duc-* wie *dūcere*.",
			"Suche das Wort mit dem Stamm *duc-*.",
		),
		bonus: [
			bonusTap(
				"b1",
				"Tippe genau die drei Wörter an, die zum Sachfeld „Vesuvausbruch“ bei Plinius gehören.",
				["cōnsul", "fūmus", "scrīptor", "ignis", "tribūnus", "cinis"],
				[1, 3, 5],
				"Richtig: *fūmus* (Rauch), *ignis* (Feuer) und *cinis* (Asche) prägen das Sachfeld Vesuvausbruch.",
				"Sortiere die Politik- und Schreibwörter aus: Gesucht sind Rauch, Feuer und Asche.",
			),
			bonusType(
				"b2",
				"Wie heißt das lateinische Substantiv für „Schriftsteller / Verfasser“ aus der Wortfamilie von *scrībere*?",
				["scrīptor", "scriptor"],
				"Genau: *scrīptor, scrīptōris m.* („Schriftsteller / Verfasser“) gehört über *scrīpt-* zu *scrībere*.",
				"Hänge das Personen-Suffix *-tor* an den Stamm *scrīpt-*.",
			),
		],
		again: "Wortlisten noch einmal öffnen",
		jobs: [
			"Ordne die sechs Wörter begründet in Wortfamilie und Sachfeld",
			"Erstelle drei eigene Wortfamilien zu *vidēre*, *mittere* und *venīre*",
		],
		starts: [
			"~Zur Wortfamilie scrīb- gehören …",
			"~Zum Sachfeld Republik gehören …",
		],
		topic: "Wortfamilien und Sachfelder",
		card: ["scrībere · scrīptor · īnscrīptiō", "eine Wortfamilie mit der Wurzel scrīb-"],
	},

	/* ---------- 3. l6-wortbildung-erschliessen ---------- */
	{
		id: "l6-wortbildung-erschliessen",
		picture: wortbildungScene,
		finalLook: "p4",
		hook: "Steck ein neues Präfix an den Verbstamm und entdecke, wie fünf wichtige Vorsilben der 6. Klasse sofort den Sinn verraten.",
		found: "*con-* (zusammen), *dē-* (herab), *dis-* (auseinander), *ob-* (entgegen) und *trāns-* (hinüber) erschließen Hunderte Verben.",
		explore: {
			kind: "tune",
			controls: [
				{
					id: "p",
					label: "Präfix wählen",
					stops: ["con-", "dē-", "dis-", "ob-", "trāns-"],
				},
			],
			start: [0],
			read: ([p]) =>
				[
					"*con- + venīre → convenīre* = zusammenkommen.",
					"*dē- + scandere → dēscendere* = herabsteigen.",
					"*dis- + cēdere → discēdere* = auseinandergehen / weggehen.",
					"*ob- + sistere → obsistere* = sich entgegenstellen / widerstehen (+ Dat.).",
					"*trāns- + īre → trānsīre* = hinübergehen / überqueren (z. B. *Alpēs trānsīre*).",
				][p],
			goal: ([p]) => p === 4,
		},
		pieces: [
			{
				kind: "text",
				title: "Fünf neue Vorsilben (Präfixe)",
				look: "p3",
				text: "Zerlege ein unbekanntes Verb vor der Wurzel: *con-/com-* heißt „zusammen / ganz“, *dē-* „herab / weg“, *dis-/dī-* „auseinander“, *ob-* „entgegen“ und *trāns-* „hinüber“.",
				chips: [
					[c("abl", "con-", "zusammen"), c("abl", "dē-", "herab"), c("abl", "dis-", "auseinander")],
					[c("verb", "ob-", "entgegen"), c("gen", "trāns-", "hinüber")],
				],
			},
			{
				kind: "text",
				title: "Drei neue Nachsilben (Suffixe)",
				look: "p0",
				text: "Am Wortende verraten Nachsilben die Wortart: *-bilis / -ibilis* bildet Adjektive („-bar / -lich“), *-tūdō* weibliche Eigenschaftsnomen („-heit / -keit“) und *-mentum* ein Mittel oder Ergebnis.",
				chips: [
					[c("nom", "incrēd-ibilis", "unglaublich"), c("nom", "magni-tūdō", "Größe")],
					[c("acc", "monu-mentum", "Denkmal")],
				],
			},
			{
				kind: "text",
				title: "Schritt für Schritt entschlüsseln",
				look: "p4",
				text: "Trenne zuerst Präfix und Suffix ab und prüfe dann den Satzsinn: Aus *ob-* (entgegen) + *sistere* (sich stellen) wird *obsistere* („widerstehen“); aus *in-* + *crēd-* + *-ibilis* wird *incrēdibilis*.",
				chips: [
					[c("verb", "ob-sistere", "widerstehen"), c("gen", "Alpēs trānsīre", "überqueren")],
				],
			},
		],
		rounds: [
			stones(
				"Suffix-Steine einsetzen",
				"Setze jede Nachsilbe an den passenden Stamm. Ein Stein bleibt übrig.",
				[
					["Größe (*magnus*)", "magni", "-tūdō", "Eigenschaftssubstantiv f.", "nom", "*-tūdō* bildet weibliche Eigenschaftsnomen wie *magnitūdō*."],
					["Denkmal (*monēre*)", "monu", "-mentum", "Mittel / Ergebnis n.", "acc", "*-mentum* benennt ein Erinnerungsstück: *monumentum*."],
					["unglaublich (*crēdere*)", "incrēd", "-ibilis", "Möglichkeit („-bar/-lich“)", "dat", "*-ibilis* bildet Adjektive der Möglichkeit."],
				],
				"Alle drei neuen Suffixe sitzen!",
				[["-tor", "*-tor* bildet eine handelnde Person (z. B. *scrīptor*), kein Ding oder Adjektiv."]],
			),
			place(
				"rows",
				"Präfixe entschlüsseln",
				"Ordne jedes zusammengesetzte Verb seiner Bedeutung zu.",
				[
					["trans", "überqueren / hinübergehen", "gen"],
					["ob", "sich entgegenstellen / widerstehen", "verb"],
					["de", "herabsteigen", "abl"],
					["dis", "auseinandergehen / weggehen", "dat"],
				],
				[
					["trānsīre", "trans", "*trāns-* = hinüber + *īre* = gehen."],
					["obsistere", "ob", "*ob-* = entgegen + *sistere* = sich stellen."],
					["dēscendere", "de", "*dē-* = herab + *scandere* = steigen."],
					["discēdere", "dis", "*dis-* = auseinander + *cēdere* = gehen."],
				],
				"Die fünf neuen Präfixe hast du drauf!",
			),
			mark(
				"text",
				"Bausteine im Satz finden",
				"Tippe im Satz genau die vier Wörter mit den neuen Klasse-6-Präfixen oder -Suffixen an.",
				[
					["Cīvēs", "Grundwort ohne neues Präfix oder Suffix."],
					["magnitūdine", "Treffer: *magni-* + Suffix *-tūdō* (Größe).", true],
					["perīculī", "Einfaches Nomen „der Gefahr“."],
					["territī", "Partizip ohne neues Präfix."],
					["mīrābile", "Treffer: *mīrā-* + Suffix *-bilis* (wunderbar).", true],
					["monumentum", "Treffer: *monu-* + Suffix *-mentum* (Denkmal).", true],
					["servāvērunt", "Grundverb ohne Präfix."],
					["et", "Konjunktion."],
					["trāns", "Hier allein als Präposition; suche das zusammengesetzte Verb!"],
					["flūmen", "Einfaches Nomen „Fluss“."],
					["convēnērunt.", "Treffer: Präfix *con-* + *venīre* (kamen zusammen).", true],
				],
				"Alle vier Wortbildungen im Satz erkannt!",
			),
		],
		tips: [
			"Vergleiche *magnus* → *magnitūdō* (die Größe): Welche Wortart entsteht?",
			"*trāns-* heißt „hinüber“, *īre* heißt „gehen“.",
			"*multus* bedeutet „viel“ + Eigenschaftssuffix *-tūdō*.",
		],
		slips: [
			"Personenbezeichnungen enden auf *-tor* (z. B. *scrīptor*), nicht auf *-tūdō*.",
			"*-tūdō* hängt an Adjektiven und bildet Substantive, keine Partizipien.",
		],
		extra: reqChoice(
			"p3",
			"Was bedeutet das Verb *obsistere* (*ob-* + *sistere*)?",
			"~entgegentreten / widerstehen",
			[
				["~zusammenkommen / sich versammeln", "„Zusammen“ drückt *con-* aus (wie in *convenīre*)."],
				["~hinübergehen / überqueren", "„Hinüber“ drückt *trāns-* aus (wie in *trānsīre*)."],
			],
			"Richtig: *ob-* („entgegen“) + *sistere* („sich stellen“) → *obsistere* („sich entgegenstellen / widerstehen“).",
			"Denke an die Richtung der Vorsilbe *ob-*.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Woran erkennst du die Bedeutung des Adjektivs *incrēdibilis*?",
				"~in- (un-) + crēd- (glauben) + -ibilis (-lich) → unglaublich",
				[
					[
						"~in- (hinein) + crēd- (wachsen) + -ibilis (Täter) → hineinwachsend",
						"*-ibilis* bezeichnet keinen Täter, sondern eine Möglichkeit („-bar / -lich“).",
					],
					[
						"~in- (gegen) + crēd- (schreiben) + -ibilis (Werkzeug) → Schreibgerät",
						"Ein Mittel oder Ergebnis endet auf *-mentum*, und *crēdere* heißt „glauben“.",
					],
				],
				"Genau: Das Suffix *-bilis / -ibilis* drückt eine Möglichkeit oder Eignung aus (*incrēdibilis* = unglaublich).",
			),
			bonusType(
				"b2",
				"Wie lautet das lateinische Nomen für „Denkmal / Erinnerungsstück“ aus *monēre* + *-mentum*?",
				["monumentum"],
				"Richtig: *monu-* + *-mentum* = *monumentum* („Denkmal / Erinnerungsmal“).",
				"Verbinde den Stamm *monu-* mit dem Suffix *-mentum*.",
			),
		],
		again: "Baustein-Übersicht noch einmal öffnen",
		jobs: [
			"Zerlege *dēscendere*, *mīrābilis* und *monumentum* in ihre Bausteine",
			"Erschließe die drei hervorgehobenen Wörter im Satz Schritt für Schritt",
		],
		starts: [
			"~dēscendere besteht aus …",
			"~mīrābilis hat das Suffix …",
			"~monumentum bedeutet …",
		],
		topic: "Präfixe con-, dē-, dis-, ob-, trāns- & Suffixe",
		card: ["monumentum · magnitūdō", "Denkmal · Größe"],
	},

	/* ---------- 4. l6-wendungen-inschriften ---------- */
	{
		id: "l6-wendungen-inschriften",
		picture: inschriftenScene,
		finalLook: "dd pp vslm year",
		hook: "Steine erzählen kurz und knapp: Tippe die vier Inschriften auf Bogen und Altar an und entschlüssle die römischen Kürzel.",
		found: "Hinter wenigen Buchstaben stecken ganze Sätze: *D. D.* (gestiftet), *P. P.* (auf öffentliche Kosten) und *V. S. L. M.* (Gelübde erfüllt).",
		explore: {
			kind: "finds",
			spots: [
				{
					id: "dd",
					x: 183,
					y: 195,
					w: 105,
					r: 44,
					label: "D. D.",
					ask: "*D. D.*:",
					answer: "*dōnō dedit* – hat (dies) als Weihegeschenk gestiftet.",
				},
				{
					id: "pp",
					x: 400,
					y: 195,
					w: 98,
					r: 44,
					label: "P. P.",
					ask: "*P. P.*:",
					answer: "*pecūniā pūblicā* – auf öffentliche Kosten bezahlt.",
				},
				{
					id: "vslm",
					x: 617,
					y: 195,
					w: 105,
					r: 44,
					label: "V. S. L. M.",
					ask: "*V. S. L. M.*:",
					answer: "*vōtum solvit libēns meritō* – hat sein Gelübde gern nach Verdienst erfüllt.",
				},
				{
					id: "year",
					x: 485,
					y: 318,
					w: 164,
					r: 42,
					label: "MMXXVI",
					ask: "*MMXXVI*:",
					answer: "1000 + 1000 + 20 + 6 = 2026 (römische Jahreszahl am Portal).",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Feste Wendungen als Einheit lernen",
				look: "0",
				text: "Übersetze feste Wortverbindungen nie starr wörtlich: *bellum gerere* heißt „Krieg führen“, *castra pōnere* „ein Lager aufschlagen“ und *in mātrimōnium dūcere* „heiraten“.",
				chips: [
					[c("acc", "bellum gerere", "Krieg führen"), c("acc", "castra pōnere", "Lager aufschlagen")],
					[c("abl", "memoriā tenēre", "im Gedächtnis behalten")],
				],
			},
			{
				kind: "text",
				title: "Treue halten oder brechen",
				look: "dd",
				text: "In Reden und Verträgen begegnet dir *fidēs*: *fidem servāre* bedeutet „Treue halten / sein Wort halten“, das Gegenteil ist *fidem fallere* oder *fidem violāre* („das Versprechen brechen“).",
				chips: [
					[c("acc", "fidem servāre", "Treue halten"), c("verb", "fidem fallere / violāre", "Versprechen brechen")],
				],
			},
			{
				kind: "text",
				title: "Weihe-Inschriften und Portale lesen",
				look: "dd pp vslm year",
				text: "Auf Altären und Gebäuden spareten Steinmetze Platz mit festen Kürzeln: *D. D.* (*dōnō dedit*), *P. P.* (*pecūniā pūblicā*) und *V. S. L. M.* (*vōtum solvit libēns meritō*). Auch Jahreszahlen wie *MDCCLXX* oder *MMXXVI* folgen den Ziffern bis *M*.",
				chips: [
					[c("verb", "D. D.", "dōnō dedit"), c("abl", "P. P.", "pecūniā pūblicā")],
					[c("dat", "V. S. L. M.", "vōtum solvit libēns meritō")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Wendungen richtig treffen",
				"Verbinde jede lateinische Wendung mit ihrer natürlichen deutschen Übersetzung.",
				[
					["krieg", "Krieg führen", "verb"],
					["lager", "ein Lager aufschlagen", "acc"],
					["treue", "Treue halten / sein Wort halten", "nom"],
					["merk", "im Gedächtnis behalten", "abl"],
				],
				[
					["bellum gerere", "krieg", "*bellum* (Krieg) + *gerere* = Krieg führen."],
					["castra pōnere", "lager", "*castra* (Feldlager) + *pōnere* = ein Lager aufschlagen."],
					["fidem servāre", "treue", "*fidem servāre* = die Treue halten."],
					["memoriā tenēre", "merk", "*memoriā tenēre* = im Gedächtnis behalten."],
				],
				"Keine steife Wort-für-Wort-Falle erwischt dich mehr!",
			),
			spot(
				"Inschriften am Tempel lesen",
				"Tippe am Bogen genau das Kürzel an, das zur deutschen Erklärung passt.",
				"0",
				[
					["dd", 183, 195, "D. D.", 44, 105],
					["pp", 400, 195, "P. P.", 44, 98],
					["vslm", 617, 195, "V. S. L. M.", 44, 105],
					["year", 485, 318, "MMXXVI", 42, 164],
				],
				[
					["~hat als Geschenk gestiftet", "dd", "*dōnō dedit* beginnt mit zweimal D."],
					["~auf öffentliche Kosten", "pp", "*pecūniā pūblicā* wird mit *P. P.* abgekürzt."],
					["~hat sein Gelübde gern erfüllt", "vslm", "*vōtum solvit libēns meritō* hat vier Buchstaben."],
					["~Jahreszahl 2026", "year", "Unten rechts steht *MMXXVI*."],
				],
				"Du liest römische Steine wie ein Archäologe!",
			),
			talk(
				"Unter dem Ehrenbogen",
				"Ein Soldat erzählt Marcus von seinem Vater und dem Lager. Wähle dreimal die treffende Übersetzung.",
				"miles",
				"marcus",
				[
					[
						"Cōnsul castra prope flūmen posuit.",
						[
							["~Der Konsul schlug nahe am Fluss ein Lager auf.", "Genau: *castra pōnere* = ein Lager aufschlagen.", true],
							["~Der Konsul baute am Fluss eine Brücke ab.", "*castra* ist das Lager, *posuit* heißt hier „schlug auf“."],
						],
					],
					[
						"Pater fīliīs dīxit: Fidem servāte!",
						[
							["~Der Vater sagte seinen Söhnen: Haltet die Treue!", "Richtig: *fīliīs* ist Dativ Plural („seinen Söhnen“) und *fidem servāte* heißt „haltet die Treue!“.", true],
							["~Der Vater verbot seinen Söhnen das Versprechen.", "*servāte* ist der Befehl „bewahrt / haltet!“."],
						],
					],
					[
						"Hostēs autem fidem violāvērunt.",
						[
							["~Die Feinde aber brachen ihr Versprechen.", "Treffer: *fidem violāre* / *fallere* ist das Gegenteil von *fidem servāre*.", true],
							["~Die Feinde aber hielten treu ihr Wort.", "*violāre* bedeutet „verletzen / brechen“."],
						],
					],
				],
				"~Bene! Merk dir diese Wendungen fest.",
				"Gespräch souverän gelöst!",
				{ look: "0" },
			),
		],
		tips: [
			"*castra* (Pluralwort!) ist das römische Feldlager.",
			"Nicht wörtlich „Krieg tragen“ – wie sagt man im Deutschen?",
			"*D. D.* steht für *dōnō …* (Perfekt von *dare* = geben).",
		],
		slips: [
			"*castra* bedeutet Feldlager, nicht Stadtmauer, und *pōnere* heißt nicht „abreißen“.",
			"Es geht um ein Lager an Land, nicht um Gepäck auf einem Schiff.",
		],
		extra: reqChoice(
			"p3",
			"Wie lautet die vollständige Auflösung der Weihe-Inschrift *V. S. L. M.*? ",
			"vōtum solvit libēns meritō",
			[
				["vītam servāvit longā memoriā", "Die vier Buchstaben gehören zur Gelübdeformel: *vōtum* (Gelübde) + *solvit* (löste ein)."],
				["victōriam senātuī libenter mīsit", "Es geht um ein Gelübde (*vōtum*), das gern (*libēns*) nach Verdienst (*meritō*) erfüllt wurde."],
			],
			"Genau: *V. S. L. M.* = *vōtum solvit libēns meritō* („hat sein Gelübde gern nach Verdienst erfüllt“).",
			"Das erste Wort ist *vōtum* („Gelübde“).",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie heißt das genaue Gegenteil von *fidem servāre* („Treue halten“)?",
				"fidem violāre",
				[
					["castra pōnere", "*castra pōnere* heißt „ein Lager aufschlagen“."],
					["memoriā tenēre", "*memoriā tenēre* bedeutet „im Gedächtnis behalten“."],
				],
				"Richtig: *fidem servāre* („das Wort halten“) steht im Gegensatz zu *fidem violāre* oder *fidem fallere* („das Versprechen brechen“).",
			),
			bonusType(
				"b2",
				"Löse das Inschriftenkürzel *P. P.* („auf öffentliche Kosten“) auf: ___ pūblicā",
				["pecūniā", "pecunia"],
				"Genau: *P. P.* = *pecūniā pūblicā* („mit öffentlichem Geld / auf öffentliche Kosten“).",
				"Welches lateinische Wort für „Geld“ beginnt mit *p-* und steht hier im Ablativ Singular?",
			),
		],
		again: "Inschriften und Wendungen noch einmal öffnen",
		jobs: [
			"Übersetze die drei Beispiele und löse *V. S. L. M.* sowie *P. P.* auf",
			"Erkläre an *in mātrimōnium dūcere* und *memoriā tenēre*, warum wörtlich scheitert",
		],
		starts: [
			"~Hannibal führte Krieg …",
			"~V. S. L. M. steht für …",
			"~P. P. bedeutet …",
		],
		topic: "Wendungen und Inschriften (D. D., P. P., V. S. L. M.)",
		card: ["Fidem servāte!", "Haltet die Treue!"],
	},

	/* ---------- 5. l6-englisch-romanisch ---------- */
	{
		id: "l6-englisch-romanisch",
		picture: brueckenScene,
		finalLook: "2",
		hook: "Latein öffnet Türen zu Englisch und den romanischen Sprachen: Klick vier Grundwörter an und beobachte die Brücke über Europa.",
		found: "Über dieselbe lateinische Wurzel erkennst du englische Lernwörter (*defend, liberty, memory, divide*) sowie französische und deutsche Verwandte sofort.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "dēfendere",
					say: "Aus *dēfendere* werden engl. *to defend*, frz. *défendre* und dt. *defensiv*.",
				},
				{
					text: "lībertās",
					say: "Die Endung *-tās* wandelt sich regelhaft zu frz. *-té* (*liberté*) und engl. *-ty* (*liberty*).",
				},
				{
					text: "memoria",
					say: "Die Endung *-ia* wird im Englischen oft zu *-y*: *memoria → memory*, *victōria → victory*, *glōria → glory*.",
				},
				{
					text: "dīvidere",
					say: "*dīvidere* → engl. *divide*, dt. *dividieren* (Präsensstamm *dīvid-*), aber *Division* vom PPP-Stamm *dīvīs-*!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Latein hilft dir in Englisch (2. FS)",
				look: "3",
				text: "Ein großer Teil des englischen Wortschatzes kam direkt oder über das Französische aus dem Lateinischen. Feste Endungsmuster helfen beim Erschließen: *-ia → -y* (*memoria → memory*, *glōria → glory*, *historia → history*).",
				chips: [
					[c("nom", "victōria"), c("acc", "~victory", "EN")],
					[c("nom", "memoria"), c("acc", "~memory", "EN")],
				],
			},
			{
				kind: "text",
				title: "Romanische Tochtersprachen im Gleichklang",
				look: "2",
				text: "Die Endung *-tās / -tātem* lebt überall weiter: aus *lībertās* wird frz. *liberté*, ital. *libertà*, span. *libertad* und engl. *liberty*.",
				chips: [
					[c("nom", "lībertās", "LA"), c("dat", "~liberté", "FR"), c("acc", "~liberty", "EN")],
				],
			},
			{
				kind: "text",
				title: "Fremdwort, Lehnübersetzung und PPP-Stamm",
				look: "4",
				text: "Im Deutschen begegnen dir Fremdwörter (*Monument*, *Zivilisation*) und Lehnübersetzungen wie *Inschrift* (nach *īnscrīptiō*). Bei *Division* verrät das *-s-* den PPP-Stamm *dīvīs-* (*dīvidere, dīvīsum*), während *dividieren* dem Präsensstamm *dīvid-* folgt.",
				chips: [
					[c("stem", "dīvid-ere"), c("nom", "~dividieren", "Präsensstamm")],
					[c("verb", "dīvīs-um"), c("acc", "~Division", "PPP-Stamm")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Drei Zielsprachen sortieren",
				"Ordne jedes verwandte Wort der richtigen Sprachfamilie zu.",
				[
					["en", "Englisch", "verb"],
					["fr", "Französisch", "dat"],
					["de", "Deutsch", "gen"],
				],
				[
					["~memory", "en", "*-ia → -y*: *memory* ist Englisch."],
					["~liberty", "en", "*-tās → -ty*: *liberty* ist Englisch."],
					["~liberté", "fr", "*-tās → -té*: *liberté* ist Französisch."],
					["~défendre", "fr", "Mit Akzent *é* und *-re*: *défendre* ist Französisch."],
					["~Inschrift", "de", "*Inschrift* ist eine deutsche Lehnübersetzung zu *īnscrīptiō*."],
					["~Division", "de", "Großgeschriebenes Substantiv aus *dīvīsiō*: Deutsch."],
				],
				"Du siehst die Brücke über alle drei Sprachen!",
			),
			mixer(
				"Endungsbrücken schließen",
				"Wähle in jeder Zeile das Wort, das der Lautregel genau folgt.",
				["0", "1", "2", "4"],
				[
					[
						"Nach der Regel *-ia → -y* passt zu *glōria* im Englischen:",
						[
							["~glory", "Genau: *glōria → glory*, *memoria → memory*.", true],
							["~glass", "*glass* ist ein germanisches Wort, nicht aus *glōria*."],
						],
					],
					[
						"Nach *-tās → -té → -ty* passt zu *lībertās* im Englischen:",
						[
							["~liberty", "Richtig: *lībertās → liberté → liberty*.", true],
							["~library", "*library* kommt von *liber* (Buch), nicht von *lībertās*."],
						],
					],
					[
						"Welcher Stamm von *dīvidere, dīvīsum* erklärt das *-s-* in *Division*?",
						[
							["dīvīs-", "Treffer: *Division* (lat. *dīvīsiō*) stammt vom PPP-Stamm *dīvīs-*.", true],
							["dīvid-", "Vom Präsensstamm *dīvid-* kommt *dividieren*, nicht *Division*."],
						],
					],
				],
				"Alle drei Sprachbrücken stehen!",
			),
			mark(
				"text",
				"Lateinische Wurzeln im englischen Text",
				"Tippe im kurzen englischen Satz die vier Wörter mit lateinischer Wurzel aus dieser Lektion an.",
				[
					["~In", "Kurze englische Präposition."],
					["~our", "Englisches Possessivpronomen."],
					["~memory", "Treffer: aus lat. *memoria*.", true],
					["~we", "Personalpronomen."],
					["~defend", "Treffer: aus lat. *dēfendere*.", true],
					["~our", "Personalpronomen."],
					["~liberty", "Treffer: aus lat. *lībertās*.", true],
					["~with", "Germanische Präposition."],
					["~incredible", "Treffer: aus lat. *incrēdibilis*.", true],
					["~hope.", "Englisches Wort germanischer Herkunft."],
				],
				"Vier lateinische Wurzeln im Englischen sicher erkannt!",
			),
		],
		tips: [
			"Lies die drei Bausteine laut: *in- + crēd- + -ibilis*.",
			"*-ōria* wird im Englischen zu *-ory*.",
			"Aus *im- + poss- + -ibilis* entsteht ein ganz bekanntes englisches Wort.",
		],
		slips: [
			"*interesting* gehört zu *inter-esse*, nicht zu *crēdere* („glauben“).",
			"*inconvenient* gehört zu *convenīre*, nicht zu *crēdere*.",
		],
		extra: reqChoice(
			"p3",
			"Welches englische Substantiv verbindet lat. *lībertās* und frz. *liberté*?",
			"~liberty",
			[
				["~library", "*library* kommt von lat. *liber* („Buch“), nicht von *lībertās*."],
				["~loyalty", "*loyalty* gehört zu *lēx* („Gesetz“), nicht zu *lībertās*."],
			],
			"Genau: Die Endung *-tās* wird über frz. *-té* (*liberté*) im Englischen zu *-ty* (*liberty*).",
			"Achte auf das Muster *-tās → -té → -ty*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Welches englische Wort entspricht lateinisch *memoria* nach dem Muster *-ia → -y*?",
				["memory"],
				"Richtig: *memoria → memory* (genauso wie *glōria → glory* und *historia → history*).",
				"Ersetze die Endung *-ia* am Ende von *memoria* durch *-y*.",
			),
			bonusChoice(
				"b2",
				"Warum schreibt man *Division* mit *-s-*, *dividieren* aber mit *-d-*?",
				"~Division folgt dem PPP-Stamm dīvīs-, dividieren dem Präsensstamm dīvid-.",
				[
					[
						"~Division ist eine Lehnübersetzung wie Inschrift und hat keinen lateinischen Stamm.",
						"*Inschrift* ist eine Lehnübersetzung aus deutschen Teilen; *Division* ist ein Fremdwort direkt aus *dīvīsiō*.",
					],
					[
						"~Beide Wörter stammen vom englischen Verb divide ohne lateinisches PPP.",
						"Das *-s-* in *Division* kommt direkt aus dem lateinischen PPP-Stamm *dīvīs-* (*dīvidere, dīvīsum*).",
					],
				],
				"Genau: Das *-s-* in *Division* (*dīvīsiō*) geht auf den PPP-Stamm *dīvīs-* zurück, *dividieren* dagegen auf den Präsensstamm *dīvid-*.",
			),
		],
		again: "Sprachbrücken noch einmal öffnen",
		jobs: [
			"Erschließe *defend*, *divide* und *memory* mit deutschen oder französischen Parallelen",
			"Erkläre das Muster *-tās → -ty → -té → -tät* an zwei Beispielen",
		],
		starts: [
			"~defend stammt von …",
			"~divide gehört zu …",
			"~memory kommt von …",
		],
		topic: "Sprachbrücken zu Englisch und Romanisch",
		card: ["lībertās · liberté · liberty", "eine Wurzel in drei Sprachen"],
	},
];
