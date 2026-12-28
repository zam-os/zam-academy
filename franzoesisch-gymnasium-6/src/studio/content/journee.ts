// Stop 1: Nantes (Tagesablauf, Vorschläge, große Zahlen, Schulalltag).
import { clock24, intentions, nombres, quotidien, routine } from "../scenes/nantes";
import { bigNumberWord, clockLabel } from "../tools";
import type { StudioLesson } from "../types";
import {
	bonusChoice,
	bonusTap,
	bonusType,
	c,
	mixer,
	place,
	reqChoice,
	shunt,
	spot,
	talk,
	tune,
} from "./make";

const CLOCK_HOURS = [7, 8, 12, 16, 21];
const CLOCK_MINS = [0, 15, 30];

export const JOURNEE: StudioLesson[] = [
	{
		id: "f6-1-routine",
		picture: routine,
		explore: {
			kind: "slide",
			from: "7 h",
			to: "16 h",
			label: "Tageszeit in Nantes einstellen",
			stops: [
				"7 Uhr: *À sept heures, je prends le petit déjeuner.*",
				"8 Uhr: *Je vais au collège à huit heures.*",
				"12 Uhr: *À midi, je mange à la cantine.*",
				"16 Uhr: *Je rentre à seize heures, puis je joue avec mon frère.*",
			],
			goal: 3,
		},
		finalLook: "3",
		hook: "Schieb den Tag durch Nantes voran. Achte darauf, wie Uhrzeit und *puis* die Schritte ordnen!",
		found: "Zeitangabe und Handlung stehen klar nebeneinander, und *puis* zeigt den nächsten Schritt.",
		pieces: [
			{
				kind: "text",
				title: "Zeit und Handlung",
				look: "0",
				text: "Starte mit der Zeit und setze die Handlung dahinter. Für Gewohnheiten passen *tous les jours* oder *le lundi* (*Le lundi, je vais au collège.*).",
				chips: [
					[
						c("time", "À sept heures,", "Wann?"),
						c("subject", "je", "Wer?"),
						c("verb", "prends"),
						c("object", "le petit déjeuner."),
					],
					[
						c("time", "Le lundi,", "Wann?"),
						c("subject", "je"),
						c("verb", "vais"),
						c("place", "au collège."),
					],
				],
			},
			{
				kind: "text",
				title: "Satzkern wie im Englischen",
				look: "1",
				text: "Der Kern bleibt wie im Englischen (*I have breakfast*): *je* + *prends* + *mon petit déjeuner*. Die Zeit steht vorn oder hinten.",
				chips: [
					[
						c("subject", "Je"),
						c("verb", "rentre"),
						c("time", "à seize heures."),
					],
					[
						c("time", "À seize heures,"),
						c("subject", "je"),
						c("verb", "rentre."),
					],
				],
			},
			{
				kind: "text",
				title: "24-Stunden-Uhr und puis",
				look: "3",
				text: "Fahrpläne zählen Stunden bis 23 Uhr (*seize heures*, *midi* für 12 Uhr). Mit *puis* hängst du den nächsten Schritt an.",
				chips: [
					[
						c("subject", "Je"),
						c("verb", "rentre,"),
						c("helper", "puis", "danach"),
						c("subject", "je"),
						c("verb", "joue."),
					],
				],
			},
		],
		rounds: [
			tune(
				"Die 24-Stunden-Uhr",
				"Stell die Uhr am Bahnhof von Nantes auf die drei Ansagen ein.",
				[
					{ id: "h", label: "Stunde", stops: ["7 h", "8 h", "12 h", "16 h", "21 h"] },
					{ id: "m", label: "Minuten", stops: ["00", "15", "30"] },
				],
				[0, 0],
				([hi, mi]) =>
					`Auf der Tafel steht *${clockLabel(CLOCK_HOURS[hi], CLOCK_MINS[mi])}*.`,
				[
					[
						"huit heures trente",
						([h, m]) => CLOCK_HOURS[h] === 8 && CLOCK_MINS[m] === 30,
						"Stell 8 h und 30 ein.",
					],
					[
						"midi quinze",
						([h, m]) => CLOCK_HOURS[h] === 12 && CLOCK_MINS[m] === 15,
						"*Midi* ist 12 Uhr, *quinze* sind 15 Minuten.",
					],
					[
						"seize heures",
						([h, m]) => CLOCK_HOURS[h] === 16 && CLOCK_MINS[m] === 0,
						"*Seize heures* ist 16 Uhr glatt (00).",
					],
				],
				"Jede Uhrzeit sitzt auf die Minute!",
				{ picture: clock24 },
			),
			shunt(
				"Der Tages-Zug",
				"Schick den Satz zweimal los: einmal mit *Je* vorn, einmal mit *À seize heures* vorn.",
				[
					["s", "subject", "je", "Je"],
					["v", "verb", "rentre", "Rentre"],
					["t", "time", "à seize heures", "À seize heures,"],
				],
				["s", "v"],
				["v", "s", "t"],
				2,
				"Der Satzkern *je rentre* bleibt immer zusammen!",
				["s", "t"],
			),
			place(
				"steps",
				"Ein Schultag der Reihe nach",
				"Ordne die vier Stationen vom Morgen bis zum Nachmittag.",
				[
					["s1", "7 Uhr", "time"],
					["s2", "8 Uhr", "time"],
					["s3", "12 Uhr", "time"],
					["s4", "16 Uhr · puis", "helper"],
				],
				[
					["À sept heures, je prends le petit déjeuner.", "s1", "Das Frühstück kommt zuerst um 7 Uhr."],
					["Je vais au collège à huit heures.", "s2", "Um 8 Uhr geht es zur Schule."],
					["À midi, je mange à la cantine.", "s3", "*Midi* ist 12 Uhr mittags."],
					["Je rentre à seize heures, puis je joue.", "s4", "Um 16 Uhr heimkommen, danach (*puis*) spielen."],
				],
				"Vom Frühstück bis zum Nachmittag stimmt die Reihenfolge!",
			),
		],
		tips: [
			"Achte im Text darauf, was genau nach *puis* geschieht.",
			"Wie heißt die Zahl 16 auf Französisch?",
			"Welches Wort bedeutet „danach“ und verbindet zwei Schritte?",
		],
		slips: [
			"Das Frühstück steht ganz am Anfang um sieben Uhr.",
			"Die Kantine kommt schon um *midi* (12 Uhr).",
		],
		extra: reqChoice(
			"p3",
			"Wie sagst du „Montags gehe ich zur Schule“?",
			"Le lundi, je vais au collège.",
			[
				["À midi, je mange à la cantine.", "Das beschreibt das Mittagessen in der Kantine."],
				["Je rentre chez moi à seize heures.", "Das sagt, wann du nach Hause kommst."],
			],
			"*Le lundi* drückt eine regelmäßige Gewohnheit am Montag aus.",
			"Für Gewohnheiten steht der Artikel *le* vor dem Wochentag.",
		),
		bonus: [
			bonusType(
				"b1",
				"Schreibe die Fahrplanzeit 21:15 Uhr in Worten auf Französisch.",
				[clockLabel(21, 15)],
				"*Vingt et une heures quinze*: Vor *heures* wird *un* weiblich (*une*).",
				"21 heißt *vingt et un*; vor *heures* steht *vingt et une*, dahinter *quinze*.",
			),
			bonusChoice(
				"b2",
				"Welcher Satz behält die französische Wortstellung auch nach der Zeitangabe?",
				"À dix-huit heures, je mange avec mon frère.",
				[
					["À dix-huit heures, mange je avec mon frère.", "Im Französischen tauschen Verb und Subjekt hier nicht den Platz."],
					["Je à dix-huit heures mange avec mon frère.", "Die Zeitangabe trennt Subjekt und Verb nicht."],
				],
				"Auch nach einer Zeitangabe bleibt der Kern *je mange* (Subjekt + Verb) erhalten.",
			),
		],
		again: "Ganzen Text zu *Ma journée* lesen",
		jobs: [
			"Sprich einen Schultag mit zwei Uhrzeiten und *puis* laut und notiere ihn.",
			"Extra: Vergleiche deinen Schultag mit einem Samstag (zwei Uhrzeiten).",
		],
		starts: [
			"Le lundi, à sept heures,",
			"Je vais au collège à",
			"Je rentre à seize heures, puis",
		],
		topic: "Tagesablauf und 24-Stunden-Uhr",
		card: "À sept heures, je prends le petit déjeuner.",
	},

	{
		id: "f6-1-intentions",
		picture: intentions,
		explore: {
			kind: "choose",
			options: [
				{
					text: "On pourrait aller au cinéma",
					say: "Ein Vorschlag an die Gruppe: *On pourrait* + Infinitiv.",
					at: [176, 226, 70],
				},
				{
					text: "pour jouer au basket",
					say: "Der Zweck steht nach *pour*: *j’aimerais aller au parc pour jouer au basket.*",
					at: [612, 224, 70],
				},
				{
					text: "Ça m’a plu !",
					say: "Ein Rückblick auf gestern: *Le film de jeudi, ça m’a plu.*",
					at: [405, 114, 54],
				},
			],
		},
		finalLook: "2",
		hook: "Lina und Noé planen ihr Wochenende in Nantes. Tippe auf Kino, Park und Film-Rückblick!",
		found: "*On pourrait* schlägt vor, *j’aimerais* wünscht, *pour* nennt den Zweck und *ça m’a plu* blickt zurück.",
		pieces: [
			{
				kind: "text",
				title: "Wünsche und Vorschläge",
				look: "1",
				text: "Mit *On pourrait* + Infinitiv schlägst du etwas vor („wir könnten“). Mit *J’aimerais* + Infinitiv nennst du deinen Wunsch.",
				chips: [
					[c("helper", "On pourrait", "Vorschlag"), c("verb", "aller"), c("place", "au cinéma.")],
					[c("helper", "J’aimerais", "Wunsch"), c("verb", "aller"), c("place", "au parc.")],
				],
			},
			{
				kind: "text",
				title: "Zweck und Grund",
				look: "2",
				text: "*Pour* + Infinitiv nennt das Ziel („wozu?“). *Parce que* + ganzer Satz nennt den Grund („warum?“).",
				chips: [
					[c("subject", "On"), c("verb", "va"), c("place", "au parc"), c("helper", "pour", "wozu?"), c("verb", "jouer.")],
					[c("helper", "parce que", "warum?"), c("subject", "j’"), c("verb", "aime"), c("object", "le basket.")],
				],
			},
			{
				kind: "text",
				title: "Gefallen und Rückblick",
				look: "3",
				text: "*Ça me plaît* passt für jetzt, *Ça m’a plu* für etwas Vergangenes (*Le film d’hier, ça m’a plu.*). Abneigung: *Je n’aime pas…*",
				chips: [
					[c("time", "Le film d’hier,"), c("subject", "ça"), c("verb", "m’a plu.", "Vergangenheit")],
					[c("subject", "Ça"), c("verb", "me plaît !", "jetzt")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Vorschlag, Wunsch oder Rückblick?",
				"Sortiere die vier Wendungen in das passende Fach.",
				[
					["propose", "Vorschlag / Wunsch", "helper"],
					["why", "Zweck / Grund", "verb"],
					["like", "Bewertung", "object"],
				],
				[
					["On pourrait aller au cinéma.", "propose", "*On pourrait* macht einen Vorschlag."],
					["J’aimerais aller au parc.", "propose", "*J’aimerais* nennt einen Wunsch."],
					["pour jouer au basket", "why", "*Pour* + Infinitiv nennt den Zweck."],
					["parce que j’aime le sport", "why", "*Parce que* nennt den Grund."],
					["Ça m’a plu !", "like", "*Ça m’a plu* bewertet etwas Vergangenes."],
				],
				"Alle Bausteine für Verabredungen sind sortiert!",
			),
			mixer(
				"Wochenendplan bauen",
				"Wähle für jede Zeile den passenden Baustein.",
				["0", "1", "2", "3"],
				[
					[
						"",
						[
							["On pourrait", "Passt! *On pourrait* schlägt der Gruppe etwas vor.", true],
							["Ça m’a plu", "*Ça m’a plu* bewertet etwas Vergangenes, kein Vorschlag."],
						],
						" aller au cinéma vendredi.",
					],
					[
						"Samedi, j’aimerais aller au parc ",
						[
							["pour", "Genau: *pour* + Infinitiv gibt den Zweck an.", true],
							["parce que", "Nach *parce que* folgt ein ganzer Satz mit Subjekt und Verb."],
						],
						" jouer au basket.",
					],
					[
						"Le film d’hier, ",
						[
							["ça m’a plu !", "Richtig! Für *hier* (gestern) steht *ça m’a plu*.", true],
							["ça me plaît !", "Für den gestrigen Film passt die Vergangenheit *ça m’a plu*."],
						],
						"",
					],
				],
				"Euer Plan für Freitag und Samstag steht!",
			),
			talk(
				"Verabredung in Nantes",
				"Reagiere auf Linas Ideen und schlage eine Alternative vor.",
				"lina",
				"noe",
				[
					[
						"On pourrait aller au cinéma vendredi ?",
						[
							["Ça me plaît ! Et samedi, j’aimerais aller au parc pour jouer.", "Super reagiert und einen Wunsch mit Zweck ergänzt!", true],
							["Je suis allé au parc mardi.", "Lina fragt nach dem kommenden Wochenende."],
							["Le parc est à droite.", "Das erklärt einen Weg, antwortet aber nicht auf den Vorschlag."],
						],
					],
					[
						"Bonne idée ! Pourquoi le parc ?",
						[
							["Parce que j’aime le basket.", "Genau: *parce que* + ganzer Satz begründet deinen Wunsch.", true],
							["Pour le basket.", "Für einen Grund mit Satz brauchst du *parce que*."],
							["On pourrait vendredi.", "Hier fehlt der Grund für den Park."],
						],
					],
				],
				"D’accord, on fait les deux !",
				"Ihr habt euch für beide Tage verabredet!",
				{ look: "2" },
			),
		],
		tips: [
			"Suche im Text die Stelle mit *pour* hinter *au parc*.",
			"Welches kleine Wort steht vor einem Infinitiv für „um zu“?",
			"Wie leitet man einen Gruppen-Vorschlag („wir könnten“) ein?",
		],
		slips: [
			"Der Film war für Freitag vorgeschlagen, nicht für den Park.",
			"Im Text steht *pour jouer au basket*, nicht ausruhen.",
		],
		extra: reqChoice(
			"p3",
			"Wie sagst du, dass dir der gestrige Film gefallen hat?",
			"Le film d’hier, ça m’a plu.",
			[
				["Le film d’hier, ça me plaît.", "*Ça me plaît* bezieht sich auf die Gegenwart."],
				["Le film d’hier, on pourrait.", "*On pourrait* macht einen Vorschlag, keine Bewertung."],
			],
			"*Ça m’a plu* drückt Gefallen über etwas Vergangenes aus.",
			"Achte auf die Vergangenheit für *hier* (gestern).",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Welches Wort verbindet den Grund mit einem ganzen Satz? *On va au stade ___ on aime le foot.*",
				"parce qu’",
				[
					["pour", "Nach *pour* steht direkt ein Infinitiv, kein Subjekt *on*."],
					["puis", "*Puis* reiht Handlungen aneinander, nennt aber keinen Grund."],
				],
				"*Parce que* (vor Vokal *parce qu’*) leitet einen ganzen Begründungssatz ein.",
			),
			bonusType(
				"b2",
				"Schreibe mit *J’aimerais*, dass du gern schwimmen möchtest (*nager*).",
				["J’aimerais nager.", "J’aimerais nager"],
				"Nach *J’aimerais* folgt direkt der Infinitiv *nager*.",
				"Beginne mit *J’aimerais* und hänge direkt den Infinitiv *nager* an.",
			),
		],
		again: "Gespräch zu *On pourrait aller au cinéma* lesen",
		jobs: [
			"Verabrede dich für Samstag: Mach einen Vorschlag und nenne mit *pour* das Ziel.",
			"Extra: Formuliere einen Gegenvorschlag und beziehe dich auf ein vergangenes Erlebnis.",
		],
		starts: [
			"On pourrait aller",
			"J’aimerais aller au parc pour",
			"Le film d’hier, ça m’a plu, mais",
		],
		topic: "Vorschläge machen und begründen",
		card: "On pourrait aller au cinéma ?",
	},

	{
		id: "f6-1-nombres",
		picture: nombres,
		explore: {
			kind: "slide",
			from: "200",
			to: "1 000 000",
			label: "Zahlen von 200 bis 1 000 000 erkunden",
			stops: [
				"200 (ohne weitere Zahl): *deux cents* – glatte Hunderter bekommen ein *-s*.",
				"201: *deux cent un* – folgt eine Zahl, fällt das *-s* weg.",
				"2 345: *deux mille trois cent quarante-cinq* – Block für Block lesen.",
				"3 000: *trois mille* – *mille* bekommt nie ein *-s*.",
				"1 000 000: *un million* – *million* ist ein Nomen (*deux millions*).",
			],
			goal: 4,
		},
		finalLook: "podium",
		hook: "Schieb die Zähltafel der Bibliothek in Nantes bis zu einer Million hoch. Wo steht ein *-s* und wo nicht?",
		found: "*Cents* trägt ein *-s*, wenn keine Zahl folgt; *mille* bleibt unverändert, *million* bekommt im Plural *-s*.",
		pieces: [
			{
				kind: "text",
				title: "Cent und mille",
				look: "0",
				text: "Glatte Mehrzahlen von *cent* bekommen ein *-s*, wenn keine weitere Zahl folgt: *deux cents* (auch in *deux cents livres*). Folgt eine Zahl, fällt es weg: *deux cent un*. *Mille* bleibt unverändert (*trois mille*).",
				chips: [
					[c("object", "deux cents", "200 · ohne Folgezahl"), c("helper", "deux cent un", "201 · kein -s")],
					[c("object", "trois mille", "3 000 · ohne -s")],
				],
			},
			{
				kind: "text",
				title: "Stellenblöcke und Millionen",
				look: "4",
				text: "Lies große Zahlen in Blöcken: 2 345 = *deux mille trois cent quarante-cinq*. *Million* ist ein Nomen: *un million*, *deux millions*.",
				chips: [
					[c("object", "un million", "1 000 000"), c("object", "deux millions", "2 000 000 · +s")],
				],
			},
			{
				kind: "text",
				title: "Ordnungszahlen: Position statt Anzahl",
				look: "podium",
				text: "*Premier/première* und *-ième* nennen die Reihenfolge: *la première rue*, *la deuxième rue*, *le centième jour*, *le millième visiteur*, *le millionième ticket*. *Deux mille* = Anzahl, *le deux-millième* = Position.",
				chips: [
					[c("place", "la première rue", "1. (f.)"), c("place", "la deuxième rue", "2.")],
					[c("time", "le centième", "100."), c("time", "le millième", "1 000.")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Mit -s oder ohne -s?",
				"Sortiere die vier Zahlen richtig nach der *-s*-Regel.",
				[
					["withs", "Mit -s", "verb"],
					["nos", "Ohne -s", "helper"],
				],
				[
					["deux cents", "withs", "Glatte 200 ohne weitere Zahl bekommt ein *-s*."],
					["deux millions", "withs", "*Million* ist ein Nomen und bekommt im Plural *-s*."],
					["deux cent un", "nos", "Hinter *cent* folgt *un* – deshalb kein *-s*."],
					["trois mille", "nos", "*Mille* ist immer unverändert."],
				],
				"Du beherrschst die *-s*-Regeln für *cent*, *mille* und *million*!",
			),
			mixer(
				"Anzahl oder Position?",
				"Wähle in jedem Satz die passende Zahlform für den Lesewettbewerb.",
				["0", "1", "3", "podium"],
				[
					[
						"La bibliothèque a ",
						[
							["trois mille", "Genau: *trois mille* nennt die Anzahl ohne *-s*.", true],
							["trois milles", "*Mille* bekommt nie ein *-s*."],
						],
						" livres.",
					],
					[
						"Le ",
						[
							["centième", "Richtig: *le centième* bezeichnet die Position 100.", true],
							["cent", "*Cent* wäre die Anzahl 100, nicht der Hundertste."],
						],
						" lecteur reçoit une BD.",
					],
					[
						"Tournez dans la ",
						[
							["première", "Genau: *rue* ist weiblich, also *première*.", true],
							["premier", "*Rue* ist weiblich; *premier* wäre männlich."],
						],
						" rue.",
					],
				],
				"Anzahl und Reihenfolge sitzen!",
			),
			place(
				"rows",
				"Ziffer trifft Wort",
				"Ordne jeder Zahl oder Position die richtige französische Form zu.",
				[
					["n200", "200", "object"],
					["n201", "201", "object"],
					["n1m", "1 000 000", "time"],
					["o1000", "der 1 000.", "helper"],
				],
				[
					["deux cents", "n200", "Glatte 200 trägt ein *-s*."],
					["deux cent un", "n201", "201: *cent* ohne *-s* vor *un*."],
					["un million", "n1m", "1 000 000 heißt *un million*."],
					["le millième", "o1000", "Die 1 000. Position heißt *le millième*."],
				],
				"Alle großen Zahlen und Ordnungszahlen zugeordnet!",
			),
		],
		tips: [
			"Achte auf das Ende *-ième* in *le centième*.",
			"Bleibt *mille* mit oder ohne *-s*?",
			"Ist *la rue* männlich oder weiblich?",
		],
		slips: [
			"*Le premier lecteur* bekommt ein Buch, keine BD.",
			"*Mille* wäre tausend; im Text steht *le centième*.",
		],
		extra: reqChoice(
			"p3",
			"Wie schreibst du 200, wenn keine weitere Zahl folgt (z.\u00a0B. *deux ___ livres*)?",
			"deux cents",
			[
				["deux cent", "Wenn keine weitere Zahl folgt, bekommt glattes *cent* im Plural ein *-s*."],
				["deux cent un", "Das ist 201, nicht 200."],
			],
			"Glatte Mehrzahlen von *cent* tragen ein *-s*, sobald keine weitere Zahl folgt – auch mitten im Satz (*deux cents livres*).",
			"Folgt hinter 200 noch eine weitere Zahl? Nein – also mit *-s*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Schreibe die Zahl 2 300 auf Französisch.",
				[bigNumberWord(2300)],
				"*Deux mille trois cents*: *mille* bleibt ohne *-s*, glattes *trois cents* am Ende bekommt *-s*.",
				"Setze *deux mille* (ohne *-s*) und *trois cents* (glatt am Ende mit *-s*) zusammen.",
			),
			bonusChoice(
				"b2",
				"Wie heißt „der tausendste Gast“ im Stadion?",
				"le millième visiteur",
				[
					["mille visiteurs", "Das nennt die Anzahl (1 000 Gäste), keine Position."],
					["le centième visiteur", "Das ist der hundertste Gast, nicht der tausendste."],
				],
				"Die Endung *-ième* bildet aus *mille* die Ordnungszahl *le millième*.",
			),
		],
		again: "Text zum *Concours de lecture* lesen",
		jobs: [
			"Erfinde einen Wettbewerb mit einer Zahl über 100 und den ersten zwei Plätzen.",
			"Extra: Nenne für ein fiktives Stadion 2 140 Plätze, den 1 000. Gast und 1 Million Besucher.",
		],
		starts: [
			"Nous avons deux cent cinquante",
			"Lina est première, Malik est",
			"Le millième visiteur reçoit",
		],
		topic: "Große Zahlen und Ordnungszahlen",
		card: "deux mille trois cent quarante-cinq",
	},

	{
		id: "f6-1-quotidien",
		picture: quotidien,
		explore: {
			kind: "finds",
			spots: [
				{
					id: "timetable",
					x: 205,
					y: 130,
					r: 72,
					label: "~Stundenplan für Dienstag",
					ask: "Stundenplan",
					answer: "*Mardi à huit heures : maths. À dix heures : français.*",
				},
				{
					id: "veste",
					x: 434,
					y: 280,
					r: 56,
					label: "~Blaue Jacke",
					ask: "Blaue Jacke",
					answer: "*Jade met une veste bleue.*",
				},
				{
					id: "pull",
					x: 536,
					y: 280,
					r: 56,
					label: "~Roter Pullover",
					ask: "Roter Pullover",
					answer: "*Lina porte un pull rouge.*",
				},
				{
					id: "basket",
					x: 205,
					y: 332,
					r: 64,
					label: "~Basketball und Turnschuhe",
					ask: "Nach dem Unterricht",
					answer: "*Après les cours, Lina joue au basket* – mit *des baskets*!",
				},
			],
		},
		finalLook: "all",
		hook: "Tippe im Flur in Nantes auf Stundenplan, Jacke, Pullover und Basketball!",
		found: "Stundenplan, Hobbys (*vélo*, *basket*, *musique*) und Kleidung (*veste*, *pull*, *baskets*) gehören zum Alltag.",
		pieces: [
			{
				kind: "text",
				title: "Stundenplan, Hobbys und Kleidung",
				look: "timetable veste pull",
				text: "Lies erst den Tag, dann die Uhrzeit: *Mardi à huit heures : maths.* Nach den Stunden: *Je fais du vélo*, *Je joue au basket*, *J’écoute de la musique*. Kleidung: *un pull*, *une veste*, *des baskets*.",
				chips: [
					[c("time", "Mardi à 10 h :"), c("object", "français")],
					[c("object", "une veste", "Jacke"), c("object", "un pull", "Pullover"), c("object", "des baskets")],
				],
			},
			{
				kind: "text",
				title: "Umschreiben und Gegenteile",
				look: "all",
				text: "Fehlt ein Wort, umschreibe es über Ort oder Zweck: *une médiathèque* = *un endroit où on peut lire et écouter de la musique*. Gegenteile helfen auch: *chaud* ↔ *froid*.",
				chips: [
					[c("object", "chaud", "warm"), c("helper", "~↔"), c("object", "froid", "kalt")],
				],
			},
			{
				kind: "text",
				title: "Arbeitsaufträge und Satzbegriffe",
				look: "timetable",
				text: "In Aufgaben bedeuten *Reliez* „verbindet“, *Soulignez* „unterstreicht“ und *Complétez* „ergänzt“. Im Satz heißt das Subjekt *sujet* und die gebeugte Verbform *verbe conjugué*.",
				chips: [
					[c("verb", "Reliez", "Verbindet"), c("verb", "Soulignez", "Unterstreicht"), c("verb", "Complétez", "Ergänzt")],
					[c("subject", "sujet", "Subjekt"), c("verb", "verbe conjugué", "gebeugtes Verb")],
				],
			},
		],
		rounds: [
			spot(
				"Finde es im Flur",
				"Tippe im Bild an, wonach Lina fragt.",
				"0",
				[
					["timetable", 205, 130, "~Stundenplan", 72],
					["veste", 434, 280, "~Blaue Jacke", 56],
					["pull", 536, 280, "~Roter Pullover", 56],
					["basket", 205, 332, "~Basketball", 64],
				],
				[
					["Jade met une veste bleue.", "veste", "Die blaue Jacke hängt links am Haken."],
					["Lina porte un pull rouge.", "pull", "Der rote Pullover hängt rechts daneben."],
					["Mardi à dix heures : français.", "timetable", "Schau links oben auf den Stundenplan."],
					["Après les cours, Lina joue au basket.", "basket", "Der Basketball liegt links unten am Boden."],
				],
				"Alles im Flur auf Anhieb gefunden!",
			),
			place(
				"rows",
				"Arbeitsaufträge verstehen",
				"Ordne jedem französischen Auftrag die deutsche Bedeutung zu.",
				[
					["rel", "Verbindet", "verb"],
					["sou", "Unterstreicht", "verb"],
					["com", "Ergänzt", "verb"],
					["opp", "Gegenteil von *chaud*", "object"],
				],
				[
					["Reliez", "rel", "*Reliez* heißt „verbindet“."],
					["Soulignez", "sou", "*Soulignez* heißt „unterstreicht“."],
					["Complétez", "com", "*Complétez* heißt „ergänzt“."],
					["froid", "opp", "*Froid* (kalt) ist das Gegenteil von *chaud*."],
				],
				"Aufträge und Gegenteile sitzen!",
			),
			talk(
				"Ein Wort umschreiben",
				"Jade erklärt ein Wort und fragt nach deinem Nachmittag.",
				"jade",
				"lina",
				[
					[
						"Je cherche un endroit où on peut lire et écouter de la musique.",
						[
							["C’est une médiathèque !", "Genau! Über Ort und Funktion hast du das Wort erkannt.", true],
							["C’est un pull rouge.", "Ein Pullover ist kein Ort zum Lesen."],
							["Il fait très chaud.", "Das beschreibt das Wetter, keinen Ort."],
						],
					],
					[
						"Il fait froid aujourd’hui. Qu’est-ce que tu portes après les cours ?",
						[
							["Je porte une veste bleue et des baskets.", "Passend zu kaltem Wetter und Bewegung!", true],
							["Mardi à huit heures, j’ai maths.", "Jade fragt nach deiner Kleidung, nicht nach Mathe."],
							["Reliez les deux phrases.", "Das ist ein Arbeitsauftrag, keine Antwort über Kleidung."],
						],
					],
				],
				"Super, on joue au basket après les cours !",
				"Gespräch über Alltag und Kleidung gemeistert!",
				{ look: "all" },
			),
		],
		tips: [
			"Lies im Stundenplan die Uhrzeit *à dix heures* nach.",
			"Wie heißt „Jacke“ auf Französisch?",
			"Wie heißt „kalt“ als Gegenteil von *chaud*?",
		],
		slips: [
			"*Maths* hat Lina schon um acht Uhr.",
			"*Sport* steht im Stundenplan nicht für zehn Uhr.",
		],
		extra: reqChoice(
			"p3",
			"Was bedeutet *Reliez* in einer Arbeitsanweisung?",
			"~Verbindet.",
			[
				["~Unterstreicht.", "„Unterstreicht“ heißt *Soulignez*."],
				["~Ergänzt.", "„Ergänzt“ heißt *Complétez*."],
			],
			"*Reliez* fordert dazu auf, passende Teile miteinander zu verbinden.",
			"Denk an die drei Befehle *reliez*, *soulignez*, *complétez*.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie umschreibst du das unbekannte Wort *une patinoire* (Eisbahn) am besten auf Französisch?",
				"Un endroit où on peut patiner sur la glace.",
				[
					["Un pull rouge pour le collège.", "Ein Pullover ist Kleidung, kein Ort zum Schlittschuhlaufen."],
					["Un cours de maths le mardi matin.", "Das beschreibt Unterricht, keine Eisbahn."],
				],
				"Mit *un endroit où on peut…* umschreibst du einen Ort über seine Funktion.",
			),
			bonusTap(
				"b2",
				"Tippe im Satz auf das *verbe conjugué* (gebeugte Verb).",
				["Mardi,", "Lina", "porte", "un pull", "rouge."],
				[2],
				"*Porte* ist das gebeugte Verb zum Subjekt *Lina*.",
				"Suche das Wort, das angibt, was das Subjekt *Lina* tut.",
			),
		],
		again: "Text zu *Après les cours* lesen",
		jobs: [
			"Beschreibe einen fiktiven Dienstag mit Fach, Hobby und Kleidungsstück.",
			"Extra: Umschreibe *une patinoire* auf Französisch und schlage eine Aktivität vor.",
		],
		starts: [
			"Mardi à huit heures, j’ai",
			"Après les cours, je",
			"Il fait froid, je porte",
		],
		topic: "Stundenplan, Freizeit und Kleidung",
		card: "Après les cours, je joue au basket.",
	},
];
