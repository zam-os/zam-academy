// Stage 4 (Satzbau, Kasusfunktionen & Nebensätze — Cūria): 5 studio lessons.
// Strictly Grade 6 L2: active indicative only, no passive, no subjunctive.
import { declineQui } from "../forms";
import {
	ablativScene,
	kasusL2Scene,
	nebensaetzeScene,
	relativsatzScene,
	satzgliederScene,
} from "../scenes/syntax";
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
	stones,
	talk,
} from "./make";

export const SYNTAX: StudioLesson[] = [
	/* ---------- 16. l6-satzglieder ---------- */
	{
		id: "l6-satzglieder",
		picture: satzgliederScene,
		finalLook: "3",
		hook: "Klick alle drei Satzbau-Stationen an – warum steht das Verb im Lateinischen meist ganz am Schluss?",
		found: "Prädikat (meist am Satzende) und Subjekt bilden den Satzkern; Objekte hängen vom Verb ab, Attribute gehören zu einem Nomen, Prädikatsnomina stehen bei *esse* im Nominativ.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "~Prädikat am Ende",
					say: "Im lateinischen Aussagesatz steht das gebeugte Verb meist ganz am Ende (*Mārcus epistulam scrībit*).",
				},
				{
					text: "~Adverbiale (hodiē)",
					say: "*hodiē* (heute) antwortet auf „Wann?“ → adverbiale Bestimmung der Zeit.",
				},
				{
					text: "~Prädikatsnomen + Attribut",
					say: "In *Rōma antīqua urbs clāra est* ist *urbs* Prädikatsnomen (im Nominativ bei *esse*) und *clāra* ein Attribut zu *urbs*.",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Satzkern: Prädikat am Ende + Subjekt im Nominativ",
				look: "1",
				text: "Anders als im Deutschen (Verbzweitstellung) steht das gebeugte Prädikat im Lateinischen meist am Satzende: *Mārcus hodiē amīcō bonō epistulam longam scrībit.* Die Endungen zeigen, wer handelt — daher ist die Wortstellung viel freier!",
				chips: [
					[c("nom", "Mārcus", "Subjekt (Nom.)"), c("acc", "epistulam", "Akk.-Objekt"), c("verb", "scrībit", "Prädikat am Ende")],
				],
			},
			{
				kind: "text",
				title: "Adverbiale, Apposition und Attribut",
				look: "2",
				text: "Adverbiale nennen Zeit, Ort oder Grund (*hodiē* = heute). Attribute beschreiben ein Nomen näher (*amīcō bonō*, *epistulam longam*, *urbs clāra*). Ein Einschub wie *fīlius senātōris* („der Sohn des Senators“) heißt Apposition.",
				chips: [
					[c("abl", "hodiē", "Adverbiale der Zeit"), c("gen", "longam / clāra", "Attribute")],
				],
			},
			{
				kind: "text",
				title: "Prädikatsnomen bei esse: immer Nominativ!",
				look: "3",
				text: "Nach *esse* (sein) steht kein Akkusativobjekt, sondern ein Prädikatsnomen im Nominativ: *Rōma antīqua urbs clāra est* („Das alte Rom ist eine berühmte Stadt“) — *urbs* = Prädikatsnomen, *clāra* = Attribut zu *urbs*.",
				chips: [
					[c("nom", "Rōma", "Subjekt"), c("nom", "urbs clāra", "Prädikatsnomen + Attribut"), c("verb", "est")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Satzglieder im Satz bestimmen",
				"Ordne jedem Ausdruck aus dem Material sein genaues Satzglied zu.",
				[
					["subj", "Subjekt (Wer?)", "nom"],
					["dat", "Dativobjekt (Wem?)", "dat"],
					["akk", "Akkusativobjekt (Wen/Was?)", "acc"],
					["adv", "Adverbiale der Zeit (Wann?)", "abl"],
				],
				[
					["Mārcus", "subj", "Nominativ Singular: der Handelnde."],
					["amīcō bonō", "dat", "Dativ Singular: für wen / wem schreibt er?"],
					["epistulam longam", "akk", "Akkusativ Singular: was schreibt er?"],
					["hodiē", "adv", "Zeitangabe „heute“."],
				],
				"Alle vier Satzglieder richtig bestimmt!",
			),
			mark(
				"text",
				"Satzkern markieren",
				"Tippe im Satz genau Subjekt und Prädikat an (2 Wörter).",
				[
					["Mārcus", "Treffer: Subjekt im Nominativ.", true],
					["hodiē", "Adverbiale der Zeit."],
					["amīcō", "Dativobjekt."],
					["epistulam", "Akkusativobjekt."],
					["scrībit.", "Treffer: Prädikat am Satzende!", true],
				],
				"Subjekt und Prädikat sicher gefunden!",
			),
			mixer(
				"Freie Wortstellung durch Endungen",
				"Prüfe dreimal, was die Kasusendungen im Satz verraten.",
				["0", "1", "2", "3"],
				[
					[
						"Was bedeutet *Fēlem canis mordet* (*canis* Nom., *fēlem* Akk.)?",
						[
							["~Der Hund beißt die Katze.", "Genau: *canis* bleibt Subjekt, *fēlem* Objekt — egal welches Wort zuerst steht!", true],
							["~Die Katze beißt den Hund.", "Schau auf die Endung *-em*: *fēlem* ist Akkusativobjekt!"],
						],
					],
					[
						"Wo steht das Prädikat in einem typischen lateinischen Aussagesatz?",
						[
							["~meist ganz am Satzende", "Richtig: im Unterschied zur deutschen Verbzweitstellung.", true],
							["~zwingend immer an zweiter Stelle", "Verbzweitstellung ist typisch deutsch, nicht lateinisch."],
						],
					],
					[
						"In welchem Kasus steht das Prädikatsnomen bei *esse*?",
						[
							["~im Nominativ (wie das Subjekt)", "Genau: *Rōma urbs clāra est*.", true],
							["~im Akkusativ als Objekt", "*esse* hat kein Akkusativobjekt, sondern ein Prädikatsnomen im Nominativ."],
						],
					],
				],
				"Satzbau und Wortstellung sitzen!",
			),
		],
		tips: [
			"*clāra* steht direkt neben *urbs* (gleiches KNG) und beschreibt es näher.",
			"Frage „Wann schreibt Marcus?“ → zeitliche …",
			"*esse* setzt das Prädikatsnomen in denselben Kasus wie das Subjekt.",
		],
		slips: [
			"*est* (*esse*) hat niemals ein Akkusativobjekt.",
			"*clāra* ist ein Adjektiv zu *urbs*, keine Zeitangabe.",
		],
		extra: reqChoice(
			"p3",
			"Wo steht das gebeugte Prädikat in einem typischen lateinischen Aussagesatz?",
			"~meist am Satzende",
			[
				["~zwingend an der zweiten Stelle wie in jedem deutschen Hauptsatz", "Die Verbzweitstellung gilt im Deutschen; im Lateinischen steht das Verb meist am Ende."],
				["~immer direkt vor dem ersten Wort des Satzes als Fragezeichen", "Am Satzanfang steht das Verb nur bei besonderer Betonung, nicht als Regel."],
			],
			"Genau: Das finite Prädikat steht im Lateinischen meist am Satzende (im Unterschied zur deutschen Verbzweitstellung).",
			"Schau auf *scrībit* und *est* im Beispielsatz.",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Warum bedeuten *Canis fēlem mordet* und *Fēlem canis mordet* genau dasselbe?",
				"~Die Kasusendungen legen Subjekt und Objekt fest.",
				[
					["~Weil canis und fēlem im Lateinischen beide dasselbe Tier meinen", "*canis* = Hund, *fēlis* = Katze; entscheidend ist die Endung *-em*."],
					["~Weil im Lateinischen immer das zweite Wort das Subjekt ist", "Nicht der Platz im Satz, sondern der Kasus bestimmt das Subjekt."],
				],
				"Genau: *fēlem* ist durch *-em* eindeutig Akkusativobjekt, *canis* Nominativ-Subjekt — daher darf die Wortstellung frei variieren.",
			),
			bonusTap(
				"b2",
				"Tippe im Satz genau die zwei Wörter an, die als Attribute ein Nomen näher beschreiben.",
				["Rōma", "antīqua", "urbs", "clāra", "est."],
				[1, 3],
				"Richtig: *antīqua* beschreibt *Rōma*, *clāra* beschreibt das Prädikatsnomen *urbs*.",
				"Suche die beiden Adjektive im Satz.",
			),
		],
		again: "Satzbau-Beispiele noch einmal öffnen",
		jobs: [
			"Bestimme alle Satzglieder im ersten Satz und übersetze beide Sätze",
			"Erkläre an *Canis fēlem mordet* vs. *Fēlem canis mordet* die freie lateinische Wortstellung",
		],
		starts: [
			"~Subjekt: Mārcus · Prädikat: …",
			"~Dativobjekt: … · Akkusativobjekt: …",
		],
		topic: "Satzglieder, Prädikatsnomen & Attribut",
		card: ["Rōma antīqua urbs clāra est.", "Das alte Rom ist eine berühmte Stadt."],
	},

	/* ---------- 17. l6-genitiv-dativ-akkusativ ---------- */
	{
		id: "l6-genitiv-dativ-akkusativ",
		picture: kasusL2Scene,
		finalLook: "1",
		hook: "Klick alle vier Kasusfunktionen an – warum heißt *Mārcō duo equī sunt* einfach „Marcus hat zwei Pferde“?",
		found: "Dativus possessivus (*mihi est* = ich habe), Genitiv der Zugehörigkeit (*patris est* = gehört dem Vater), Akkusativ der Zeitdauer (*trēs hōrās*) und *adiuvāre* + Akkusativ.",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Mārcō duo equī sunt.",
					say: "Dativus possessivus: Besitzer im Dativ (*Mārcō*) + *esse* → „Marcus hat zwei Pferde“!",
				},
				{
					text: "Vīlla patris est.",
					say: "Genitiv der Zugehörigkeit (*patris* + *est*) → „Das Landhaus gehört dem Vater.“",
				},
				{
					text: "trēs hōrās scrībit",
					say: "Akkusativ der zeitlichen Ausdehnung (ohne Präposition!): „drei Stunden lang“.",
				},
				{
					text: "frātrem adiuvat",
					say: "Kasusfalle! *adiuvāre* („helfen/unterstützen“) verlangt im Lateinischen den Akkusativ (*frātrem*), nicht Dativ!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Dativus possessivus: Besitz mit Dativ + esse",
				look: "1",
				text: "Statt *habēre* drückt Latein Besitz oft mit dem Dativ der Person + Form von esse aus: *Mihi liber est* = „Ich habe ein Buch“; *Mārcō duo equī sunt* = „Marcus hat zwei Pferde“ (wörtlich: Dem Marcus sind zwei Pferde).",
				chips: [
					[c("dat", "Mārcō", "Besitzer (Dat.)"), c("nom", "duo equī", "Besitz (Nom.)"), c("verb", "sunt", "hat!")],
				],
			},
			{
				kind: "text",
				title: "Genitiv der Zugehörigkeit & Akkusativ der Zeitdauer",
				look: "2",
				text: "Steht bei *esse* ein Genitiv, drückt er Zugehörigkeit aus (*Vīlla patris est* = Das Haus gehört dem Vater). Zeitspannen („Wie lange?“) stehen im bloßen Akkusativ: *trēs hōrās* („drei Stunden lang“), *duōs annōs* („zwei Jahre lang“).",
				chips: [
					[c("gen", "patris est", "gehört dem Vater"), c("acc", "trēs hōrās", "drei Stunden lang")],
				],
			},
			{
				kind: "text",
				title: "Kasus-Unterschied zum Deutschen: adiuvāre + Akk.",
				look: "4",
				text: "Im Deutschen heißt es „jemandem helfen“ (Dativ), aber lateinisch adiuvāre (unterstützen/helfen) verlangt den Akkusativ: *frātrem suum adiuvat* = sie hilft ihrem Bruder, *amīcum adiuvāre* = dem Freund helfen.",
				chips: [
					[c("acc", "amīcum", "lat. Akkusativ!"), c("verb", "adiuvāre", "helfen / unterstützen")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Vier Kasusfunktionen zuordnen",
				"Verbinde jeden lateinischen Ausdruck mit seiner Kasusfunktion.",
				[
					["poss", "Dativus possessivus („hat“)", "dat"],
					["gen", "Genitiv der Zugehörigkeit („gehört“)", "gen"],
					["zeit", "Akkusativ der Zeitdauer („… lang“)", "acc"],
					["verb", "Akkusativobjekt bei adiuvāre", "verb"],
				],
				[
					["Mārcō duo equī sunt", "poss", "Dativ + *esse* drückt Besitz aus."],
					["vīlla patris est", "gen", "Genitiv + *esse* = gehört dem Vater."],
					["trēs hōrās · duōs annōs", "zeit", "Frage „Wie lange?“ → Akkusativ."],
					["frātrem suum adiuvat", "verb", "*adiuvāre* verlangt den Akkusativ."],
				],
				"Alle vier Kasusfunktionen richtig erkannt!",
			),
			mixer(
				"Natürliches Deutsch wählen",
				"Wähle dreimal die treffende Übersetzung.",
				["0", "1", "2", "3"],
				[
					[
						"*Mihi liber est.*",
						[
							["~Ich habe ein Buch.", "Richtig: Dativus possessivus wird mit „haben“ übersetzt.", true],
							["~Das Buch gehört meinem Freund.", "*mihi* heißt „mir“ (1. Sg.) → „Ich habe ein Buch“."],
						],
					],
					[
						"*Vīlla patris est.*",
						[
							["~Das Landhaus gehört dem Vater.", "Genau: Genitiv der Zugehörigkeit bei *esse*.", true],
							["~Der Vater hat ein kleines Landhaus gebaut.", "Im Satz steht kein Verb für „bauen“, sondern *est*."],
						],
					],
					[
						"*Iūlia quīnque diēs labōrat.*",
						[
							["~Iulia arbeitet fünf Tage lang.", "Treffer: Akkusativ der zeitlichen Ausdehnung.", true],
							["~Iulia arbeitet am fünften Tag.", "Ein Zeitpunkt stünde im Ablativ (*quīntō diē*), nicht im Akkusativ."],
						],
					],
				],
				"Alle drei Sätze natürlich übersetzt!",
			),
			talk(
				"Kasus-Check in der Cūria",
				"Iulia prüft Quintus bei *esse* und *adiuvāre*. Wähle dreimal genau passend.",
				"iulia",
				"quintus",
				[
					[
						"~Wie sagst du „Ich habe einen Hund“ (*canis, canis m.*) mit Dativus possessivus?",
						[
							["Mihi canis est.", "Genau: Dativ *mihi* + Subjekt *canis* + *est*!", true],
							["Mē canem est.", "Bei *esse* stehen Dativ + Nominativ, nie doppelter Akkusativ."],
						],
					],
					[
						"~Welchen Kasus setzt du nach *adiuvāre* („den Freund unterstützen / dem Freund helfen“)?",
						[
							["~Den Akkusativ: amīcum adiuvāre.", "Richtig – genau wie im Deutschen „unterstützen“!", true],
							["~Den Dativ: amīcō adiuvāre.", "Vorsicht: *adiuvāre* steht im Lateinischen mit Akkusativ!"],
						],
					],
					[
						"~Woran erkennst du, dass *trēs hōrās* eine Zeitdauer meint?",
						[
							["~Es ist ein Zeitwort im bloßen Akkusativ („drei Stunden lang“).", "Genau!", true],
							["~Es steht mit der Präposition cum im Ablativ.", "Hier steht weder *cum* noch ein Ablativ."],
						],
					],
				],
				"~Jetzt sitzen Dativus possessivus, Genitiv und Zeit-Akkusativ.",
				"Alle drei Fragen gelöst!",
			),
		],
		tips: [
			"Dativ der Person (*Mārcō*) + *sunt* = „Marcus hat …“.",
			"Denke an das deutsche Verb „jemanden unterstützen“ (Wen?).",
			"Frage „Wie lange?“ → zwei Jahre …",
		],
		slips: [
			"Im Satz steht *sunt* (sind), nicht *videt* (sieht).",
			"*equī* ist Subjekt (Nominativ), nicht „gehorchen“.",
		],
		extra: reqChoice(
			"p3",
			"Wie drückt das Lateinische Besitz mit einem Dativus possessivus aus?",
			"~Person im Dativ + Form von esse (Mihi liber est)",
			[
				["~Person im Genitiv Plural + Verb adiuvāre im Akkusativ", "*adiuvāre* heißt „helfen“, nicht „haben“."],
				["~Person im Ablativ mit der Präposition sine + Infinitiv", "*sine* bedeutet „ohne“, genau das Gegenteil von Besitz."],
			],
			"Genau: Person im Dativ + Form von *esse* (*Mihi liber est* = Ich habe ein Buch).",
			"Schau auf *Mārcō duo equī sunt*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Bilde „Ich habe einen Hund“ (*canis*) mit Dativus possessivus: *___ canis est.*",
				["mihi"],
				"Richtig: *Mihi canis est* („Mir ist ein Hund“ → „Ich habe einen Hund“).",
				"Dativ Singular von *ego*.",
			),
			bonusChoice(
				"b2",
				"Welcher Satz kombiniert Dativus possessivus und Akkusativ bei *adiuvāre* grammatisch richtig?",
				"Mārcō amīcus est; Mārcus amīcum adiuvat.",
				[
					["Mārcus amīcō est; Mārcus amīcō adiuvat.", "Zwei Fehler: Besitzer steht im Dativ (*Mārcō*), und *adiuvāre* verlangt Akkusativ (*amīcum*)."],
					["Mārcum amīcus est; Mārcus amīcī adiuvat.", "Weder Akkusativ *Mārcum* noch Genitiv *amīcī* passen hier."],
				],
				"Genau: *Mārcō amīcus est* (Dat. poss.) und *amīcum adiuvat* (Akk. bei *adiuvāre*).",
			),
		],
		again: "Kasus-Sätze noch einmal öffnen",
		jobs: [
			"Übersetze das Material und benenne die Kasusfunktion von *Mārcō*, *patris*, *trēs hōrās* und *frātrem*",
			"Bilde zwei eigene lateinische Sätze mit Dativus possessivus (*canis*) und Zeit-Akkusativ (*quīnque diēs*)",
		],
		starts: [
			"~Marcus hat zwei Pferde, …",
			"~Mārcō: Dativus possessivus",
		],
		topic: "Dativus possessivus, Genitiv & Zeit-Akkusativ",
		card: ["Mārcō duo equī sunt, vīlla patris est.", "Marcus hat zwei Pferde, das Haus gehört dem Vater."],
	},

	/* ---------- 18. l6-ablativ-praepositionen ---------- */
	{
		id: "l6-ablativ-praepositionen",
		picture: ablativScene,
		finalLook: "3",
		hook: "Klick alle drei Fälle an – wann steht ein bloßer Ablativ ohne *cum*, und wann wechselt *in* den Kasus?",
		found: "Sache/Mittel = bloßer Ablativ ohne *cum* (*arātrō*); Begleitung = *cum* + Ablativ (*cum servīs*). Bei *in* gilt: Wo? → Ablativ (*in urbe*), Wohin? → Akkusativ (*in urbem*).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "terram arātrō vertunt",
					say: "Ein Pflug (*arātrum*) ist ein Werkzeug (Sache) → Ablativ des Mittels ohne cum!",
				},
				{
					text: "in agrō / in urbe",
					say: "Frage Wo? (Ruhe an einem Ort) → *in* + Ablativ (*in agrō* = auf dem Feld, *in urbe* = in der Stadt)!",
				},
				{
					text: "in templum / in urbem",
					say: "Frage Wohin? (Bewegung auf ein Ziel) → *in* + Akkusativ (*in templum* = in den Tempel, *in urbem* = in die Stadt)!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Mittel (ohne cum!) vs. Begleitung (mit cum)",
				look: "1",
				text: "Achte auf die wichtigste Ablativ-Regel: Werkzeuge und Mittel (Sachen: „Womit?“) stehen im bloßen Ablativ ohne cum (*arātrō* = mit dem Pflug, *Ablātīvus īnstrūmentī*). Personen als Begleitung stehen mit cum (*cum servīs* = mit den Sklaven). Zeiten stehen oft im bloßen Ablativ (*prīmā lūce* = bei Tagesanbruch).",
				chips: [
					[c("abl", "arātrō", "Womit? (ohne cum!)"), c("nom", "cum servīs", "Mit wem? (Begleitung)"), c("gen", "prīmā lūce", "Wann? (Zeit)")],
				],
			},
			{
				kind: "text",
				title: "Wechselpräposition in: Wo? (Abl.) vs. Wohin? (Akk.)",
				look: "2",
				text: "Bei *in* und *sub* entscheidet die Frage: Wo? verlangt den Ablativ (*in urbe* = in der Stadt, *in agrō* = auf dem Feld); Wohin? verlangt den Akkusativ (*in urbem* = in die Stadt, *in templum* = in den Tempel).",
				chips: [
					[c("nom", "in urbe", "Wo? → Ablativ"), c("verb", "in urbem", "Wohin? → Akkusativ")],
				],
			},
			{
				kind: "text",
				title: "Feste Präpositionen: Akkusativ vs. Ablativ",
				look: "3",
				text: "Lerne Präpositionen immer mit ihrem festen Kasus: mit Akkusativ stehen *per* (durch), *ad* (zu/an), *propter* (wegen); mit Ablativ stehen *cum* (mit), *sine* (ohne), *ex/ē* (aus), *ab/ā* (von), *dē* (über/von herab).",
				chips: [
					[c("verb", "per · ad · propter", "+ Akkusativ"), c("nom", "cum · sine · ex · dē", "+ Ablativ")],
				],
			},
		],
		rounds: [
			place(
				"boxes",
				"Präpositionen nach Kasus ordnen",
				"Sortiere die sechs Präpositionen zu ihrem festen Kasus.",
				[
					["akk", "verlangt Akkusativ", "verb"],
					["abl", "verlangt Ablativ", "nom"],
				],
				[
					["~*per* (durch)", "akk", "*per viam* → Akkusativ."],
					["~*ad* (zu / an)", "akk", "*ad urbem* → Akkusativ."],
					["~*propter* (wegen)", "akk", "*propter perīculum* → Akkusativ."],
					["~*sine* (ohne)", "abl", "*sine amīcīs* → Ablativ."],
					["~*ex* (aus)", "abl", "*ex marī* → Ablativ."],
					["~*cum* (mit)", "abl", "*cum servīs* → Ablativ."],
				],
				"Alle sechs Präpositionen sicher sortiert!",
			),
			place(
				"rows",
				"Die vier Ablativfunktionen erkennen",
				"Ordne jedes Beispiel seiner Ablativfunktion zu.",
				[
					["inst", "Mittel (Womit?)", "nom"],
					["begl", "Begleitung (Mit wem?)", "dat"],
					["zeit", "Zeit (Wann?)", "gen"],
					["ort", "Ort (Wo?)", "abl"],
				],
				[
					["arātrō (mit dem Pflug)", "inst", "Sache ohne *cum* → Ablativ des Mittels."],
					["cum servīs (mit den Sklaven)", "begl", "Person mit *cum* → Begleitung."],
					["prīmā lūce (bei Tagesanbruch)", "zeit", "Zeitpunkt im Ablativ."],
					["in agrō (auf dem Feld)", "ort", "*in* + Ablativ auf die Frage „Wo?“."],
				],
				"Alle vier Ablativfunktionen sitzen!",
			),
			mixer(
				"Wo? oder Wohin? — in + Kasus",
				"Wähle dreimal die genaue Form.",
				["1", "2", "3", "2"],
				[
					[
						"„in der Stadt“ (Frage: Wo?):",
						[
							["in urbe", "Genau: Wo? → *in* + Ablativ (*urbe*).", true],
							["in urbem", "*in urbem* (Akk.) heißt „in die Stadt hinein“ (Wohin?)."],
						],
					],
					[
						"„in den Tempel laufen“ (Frage: Wohin?):",
						[
							["in templum", "Richtig: Wohin? → *in* + Akkusativ (*templum*).", true],
							["in templō", "*in templō* (Abl.) heißt „im Tempel“ (Wo?)."],
						],
					],
					[
						"„mit dem Schwert kämpfen“ (Werkzeug, *gladius*):",
						[
							["gladiō pugnāre", "Treffer: Mittel/Werkzeug steht im bloßen Ablativ ohne *cum*!", true],
							["cum gladiō pugnāre", "Bei Werkzeugen lässt Latein *cum* weg (*Abl. īnstrūmentī*)."],
						],
					],
				],
				"Alle drei Fragen sicher gelöst!",
			),
		],
		tips: [
			"Ein Pflug ist ein Werkzeug („Womit?“).",
			"Denke an *per viam* aus dem Material.",
			"Frage „Wo?“ bei *in* verlangt denselben Kasus wie *in agrō*.",
		],
		slips: [
			"Die Zeitangabe im Satz ist *prīmā lūce*, nicht *arātrō*.",
			"Trennung fragt „Wovon?“, *arātrō* fragt „Womit?“.",
		],
		extra: reqChoice(
			"p3",
			"Wie unterscheiden sich *in urbe* und *in urbem* genau?",
			"~in urbe (Abl.) = Wo?; in urbem (Akk.) = Wohin?",
			[
				["~in urbe ist Plural („in den Städten“), in urbem ist Singular", "Beide Formen stehen im Singular; der Unterschied ist Ablativ vs. Akkusativ."],
				["~in urbe fragt „Wohin?“ (Akkusativ), in urbem fragt „Wo?“ (Ablativ)", "Genau umgekehrt: Ablativ antwortet auf „Wo?“, Akkusativ auf „Wohin?“."],
			],
			"Genau: *in urbe* (Abl.) = Wo? (in der Stadt); *in urbem* (Akk.) = Wohin? (in die Stadt hinein).",
			"Vergleiche *in agrō* (auf dem Feld) und *in templum* (in den Tempel).",
		),
		bonus: [
			bonusChoice(
				"b1",
				"In welchem Satz steht ein echter Ablativ des Mittels (ohne *cum*)?",
				"Agricolae terram arātrō vertunt.",
				[
					["Agricolae cum servīs in agrō labōrant.", "*cum servīs* ist Begleitung (Personen), *in agrō* ist Ortsangabe."],
					["Puerī per viam in templum currunt.", "Hier stehen zwei Akkusative (*per viam*, *in templum*), kein Ablativ."],
				],
				"Genau: *arātrō* („mit dem Pflug“) steht als Werkzeug im bloßen Ablativ ohne *cum*.",
			),
			bonusType(
				"b2",
				"Ergänze *urbs, urbis f.* auf die Frage „Wohin?“ („Die Boten laufen in die Stadt“): *Nūntiī in ___ currunt.*",
				["urbem"],
				"Richtig: *in urbem* (Wohin? → *in* + Akkusativ Singular).",
				"Akkusativ Singular von *urbs, urbis*.",
			),
		],
		again: "Ablativ-Text noch einmal öffnen",
		jobs: [
			"Übersetze beide Sätze und erkläre *cum servīs*, *arātrō* sowie *in agrō* vs. *in templum*",
			"Ordne *sine, ad, propter, ex* ihrem Kasus zu und gib je ein Beispiel für Grund und Trennung",
		],
		starts: [
			"~Bei Tagesanbruch arbeiten die Bauern …",
			"~arātrō steht ohne cum, weil …",
		],
		topic: "Ablativfunktionen & Präpositionen",
		card: ["Prīmā lūce agricolae terram arātrō vertunt.", "Bei Tagesanbruch wenden die Bauern die Erde mit dem Pflug."],
	},

	/* ---------- 19. l6-satzarten-nebensaetze ---------- */
	{
		id: "l6-satzarten-nebensaetze",
		picture: nebensaetzeScene,
		finalLook: "temp kaus kond konz",
		hook: "Tippe alle vier Nebensatz-Felder an – welche Sinnrichtung hat jede Subjunktion?",
		found: "Subjunktionen im Indikativ: *postquam/dum* (temporal), *quod/quia* (kausal), *sī/nisi* (konditional), *quamquam* (konzessiv); Fragen: *cūr*, *nōnne* (ja), *num* (nein).",
		explore: {
			kind: "finds",
			spots: [
				{ id: "temp", x: 210, y: 106, r: 88, label: "temporal", ask: "postquam · dum", answer: "temporal (Zeit): nachdem / während" },
				{ id: "kaus", x: 590, y: 106, r: 88, label: "kausal", ask: "quod · quia", answer: "kausal (Grund): weil / da" },
				{ id: "kond", x: 210, y: 292, r: 88, label: "konditional", ask: "sī · nisi", answer: "konditional (Bedingung): wenn / wenn nicht" },
				{ id: "konz", x: 590, y: 292, r: 88, label: "konzessiv", ask: "quamquam", answer: "konzessiv (Einräumung): obwohl (oft mit *tamen*)" },
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Vier Sinnrichtungen von Adverbialsätzen (Indikativ)",
				look: "temp kaus",
				text: "In Klasse 6 L2 stehen Adverbialsätze im Indikativ: temporal (*postquam* = nachdem, *dum* = während), kausal (*quod, quia* = weil), konditional (*sī* = wenn, *nisi* = wenn nicht), konzessiv (*quamquam* = obwohl, oft mit *tamen* = dennoch).",
				chips: [
					[c("nom", "postquam", "nachdem"), c("verb", "quod", "weil"), c("dat", "sī", "wenn"), c("abl", "quamquam", "obwohl")],
				],
			},
			{
				kind: "text",
				title: "Fragesätze: cūr, nōnne und num",
				look: "kond",
				text: "Wortfragen beginnen mit Fragewörtern wie *cūr?* (warum?) oder *quis?* (wer?). Bei Entscheidungsfragen verrät das Signalwort die erwartete Antwort: nōnne („etwa nicht?“) erwartet ja; num („etwa?“) erwartet nein!",
				chips: [
					[c("nom", "cūr?", "warum?"), c("gen", "nōnne …?", "erwartet „ja“"), c("verb", "num …?", "erwartet „nein“")],
				],
			},
			{
				kind: "text",
				title: "Nebenordnung (nam) vs. Unterordnung (quod)",
				look: "konz",
				text: "Achte auf die deutsche Wortstellung: nam („denn“) verbindet zwei Hauptsätze (Verb an 2. Stelle: „denn es regnet“). quod („weil“) leitet einen Nebensatz ein (Verb am Ende: „weil es regnet“).",
				chips: [
					[c("nom", "~*nam* = denn", "Hauptsatz (Verb Pos. 2)"), c("verb", "~*quod* = weil", "Nebensatz (Verb am Ende)")],
				],
			},
		],
		rounds: [
			place(
				"rows",
				"Subjunktion und Sinnrichtung verbinden",
				"Ordne jede Subjunktion ihrer genauen Sinnrichtung zu.",
				[
					["temp", "temporal (Zeit)", "nom"],
					["kaus", "kausal (Grund)", "verb"],
					["kond", "konditional (Bedingung)", "dat"],
					["konz", "konzessiv (Einräumung)", "abl"],
				],
				[
					["postquam · dum", "temp", "*postquam* = nachdem, *dum* = während."],
					["quod · quia", "kaus", "Beide bedeuten „weil / da“."],
					["sī · nisi", "kond", "*sī* = wenn/falls, *nisi* = wenn nicht."],
					["quamquam", "konz", "*quamquam* = obwohl (oft mit *tamen*)."],
				],
				"Alle vier Sinnrichtungen sitzen!",
			),
			place(
				"boxes",
				"Nebenordnung (Hauptsatz) oder Unterordnung (Nebensatz)?",
				"Sortiere die sechs Konjunktionen richtig ein.",
				[
					["hs", "Nebenordnung (et, sed, nam)", "nom"],
					["ns", "Unterordnung (Nebensatz)", "verb"],
				],
				[
					["~*nam* (denn)", "hs", "Verbindet zwei Hauptsätze."],
					["~*sed* (aber)", "hs", "Verbindet zwei Hauptsätze."],
					["~*et* (und)", "hs", "Nebenordnendes Bindewort."],
					["~*quod* (weil)", "ns", "Leitet einen kausalen Nebensatz ein."],
					["~*postquam* (nachdem)", "ns", "Leitet einen temporalen Nebensatz ein."],
					["~*quamquam* (obwohl)", "ns", "Leitet einen konzessiven Nebensatz ein."],
				],
				"Hauptsatz- und Nebensatz-Einleiter sicher getrennt!",
			),
			mixer(
				"Fragesignale richtig deuten",
				"Entscheide dreimal genau nach dem Fragewort.",
				["temp", "kaus", "kond", "konz"],
				[
					[
						"*Nōnne Rōma pulchra est?*",
						[
							["~Ist Rom etwa nicht schön? (erwartet „ja“)", "Genau: *nōnne* lenkt die Antwort auf „ja“.", true],
							["~Ist Rom etwa schön? (erwartet „nein“)", "Das wäre *num*, nicht *nōnne*."],
						],
					],
					[
						"*Num hostēs timētis?*",
						[
							["~Fürchtet ihr etwa die Feinde? (erwartet „nein“)", "Richtig: *num* erwartet die Antwort „nein“.", true],
							["~Warum fürchtet ihr die Feinde?", "„Warum?“ heißt *cūr?*, nicht *num*."],
						],
					],
					[
						"*Quamquam dux timuit, mīlitēs tamen pugnāvērunt.*",
						[
							["~Obwohl der Anführer sich fürchtete, kämpften die Soldaten dennoch.", "Treffer: *quamquam … tamen* = konzessiv!", true],
							["~Weil der Anführer sich fürchtete, kämpften die Soldaten.", "*quamquam* heißt „obwohl“, nicht „weil“ (*quod*)."],
						],
					],
				],
				"Fragesätze und Adverbialsätze sicher gelöst!",
			),
		],
		tips: [
			"Im Satz steht im Hauptsatz zusätzlich *tamen* („dennoch“)!",
			"*post* = nach → *postquam* = …",
			"Das erste Wort des Materialsatzes (*___ domī manētis?*).",
		],
		slips: [
			"Kausal („weil“) wäre *quod* oder *quia*, nicht *quamquam*.",
			"Temporal („nachdem“) wäre *postquam*.",
		],
		extra: reqChoice(
			"p3",
			"Welche Antwort erwarten die beiden lateinischen Fragepartikeln *nōnne* und *num*?",
			"~nōnne erwartet „ja“; num erwartet „nein“",
			[
				["~nōnne erwartet immer „nein“; num erwartet immer „ja“", "Genau umgekehrt: *nōnne* („etwa nicht?“) erwartet „ja“, *num* („etwa?“) erwartet „nein“."],
				["~Beide bedeuten genau wie cūr immer „warum?“", "„Warum?“ heißt *cūr?*; *nōnne* und *num* leiten Ja-/Nein-Fragen ein."],
			],
			"Genau: *nōnne* („etwa nicht?“) erwartet „ja“, *num* („etwa?“) erwartet „nein“.",
			"In *nōnne* steckt *nōn* („nicht“): „Ist das nicht schön?“ → Ja!",
		),
		bonus: [
			bonusChoice(
				"b1",
				"Wie verändert sich die deutsche Wortstellung zwischen *nam* (denn) und *quod* (weil)?",
				"~nam: Verb an 2. Stelle; quod: Verb am Satzende",
				[
					["~Bei nam steht das Verb am Satzende, bei quod immer ganz am Anfang", "Genau andersherum: *nam* leitet einen Hauptsatz (Pos. 2), *quod* einen Nebensatz (Endstellung) ein."],
					["~Beide verlangen zwingend die Endstellung des Verbs im Deutschen", "Nur unterordnendes *quod* („weil“) stellt das Verb im Deutschen ans Ende."],
				],
				"Richtig: *nam* = Nebenordnung (Hauptsatz, Verb Pos. 2), *quod* = Unterordnung (Nebensatz, Verb am Ende).",
			),
			bonusType(
				"b2",
				"Welche lateinische Subjunktion leitet eine verneinte Bedingung („wenn nicht / falls nicht“) ein?",
				["nisi"],
				"Richtig: *nisi* = „wenn nicht / falls nicht“ (Gegenstück zu *sī*).",
				"Vier Buchstaben, beginnt mit *ni-*.",
			),
		],
		again: "Nebensatz-Material noch einmal öffnen",
		jobs: [
			"Bestimme bei allen vier Sätzen Satzart bzw. Sinnrichtung und übersetze",
			"Erkläre den Unterschied zwischen *nam* und *quod* für die deutsche Wortstellung",
		],
		starts: [
			"~1. Fragesatz (cūr): Warum …",
			"~2. Kausalsatz (quod): Weil …",
		],
		topic: "Satzarten, Fragen & Adverbialsätze",
		card: ["Quamquam dux timuit, mīlitēs tamen pugnāvērunt.", "Obwohl der Anführer sich fürchtete, kämpften die Soldaten dennoch."],
	},

	/* ---------- 20. l6-relativsatz ---------- */
	{
		id: "l6-relativsatz",
		picture: relativsatzScene,
		finalLook: "1",
		hook: "Klick alle drei Relativsatz-Fälle an – warum steht *quem* im Akkusativ, obwohl *Servus* im Nominativ steht?",
		found: "Genus und Numerus übernimmt *quī, quae, quod* vom Bezugswort; der Kasus stammt allein aus dem eigenen Relativsatz. Nach einem Punkt steht der relative Satzanschluss („Dieser / Das“).",
		explore: {
			kind: "choose",
			options: [
				{
					text: "Servus, quem dominus vocat",
					say: "*Servus* liefert m. Sg. → im Relativsatz ist das Pronomen Akkusativobjekt zu *vocat* → *quem*!",
				},
				{
					text: "Urbs, in quā habitāmus",
					say: "*Urbs* liefert f. Sg. → nach *in* (Wo?) verlangt der Relativsatz den Ablativ → *in quā*!",
				},
				{
					text: "Quod ubi cīvēs audīvērunt",
					say: "Am Satzanfang nach einem Punkt steht ein relativer Satzanschluss: „Als die Bürger das hörten …“!",
				},
			],
		},
		pieces: [
			{
				kind: "text",
				title: "Die Grundregel: GN vom Bezugswort, K aus dem Relativsatz!",
				look: "1",
				text: "Ein Relativpronomen (*quī, quae, quod*) verknüpft Haupt- und Nebensatz nach einer festen Arbeitsteilung: Genus und Numerus holt es vom Bezugswort im Hauptsatz; den Kasus bestimmt die Aufgabe im eigenen Relativsatz!",
				chips: [
					[c("nom", "Servus (m. Sg.)", "liefert Genus + Num."), c("verb", "quem (Akk. m. Sg.)", "Kasus von vocat")],
				],
			},
			{
				kind: "text",
				title: "Präpositionen und Neutra im Relativsatz",
				look: "2",
				text: "Steht im Relativsatz eine Präposition, bestimmt sie den Kasus: *Urbs, in quā habitāmus* (f. Sg. von *urbs* + Ablativ nach *in* = „in der“). Beim Neutrum Singular sind Nominativ und Akkusativ gleich: *Templum, quod vidēmus*.",
				chips: [
					[c("abl", "in quā", "Abl. Sg. f."), c("acc", declineQui(0, 3, 2), "Akk. Sg. n. (zu templum)")],
				],
			},
			{
				kind: "text",
				title: "Relativer Satzanschluss nach einem Punkt",
				look: "3",
				text: "Beginnt nach einem Punkt ein neuer Satz mit *Quī, Quae* oder *Quod*, übersetzt du keinen Relativsatz, sondern einen Hauptsatz mit Demonstrativpronomen: Quī = „Dieser / Er“, *Quod* = „Das / Dies“!",
				chips: [
					[c("dat", "Quī (nach Punkt)", "Dieser / Er"), c("dat", "Quod (nach Punkt)", "Das / Dies")],
				],
			},
		],
		rounds: [
			stones(
				"Das passende Relativpronomen wählen",
				"Setze die genaue Form von *quī, quae, quod* ein. Ein Stein bleibt übrig.",
				[
					["*Servus, … dominus vocat* (m. Sg., Akk.)", "", "quem", "Servus, quem …", "verb", "*Servus* (m. Sg.) + Akk. zu *vocat* → *quem*."],
					["*Urbs, in … habitāmus* (f. Sg., Abl.)", "", "quā", "Urbs, in quā …", "abl", "*Urbs* (f. Sg.) + Abl. nach *in* → *quā*."],
					["*Templum, … vidēmus* (n. Sg., Akk.)", "", "quod", "Templum, quod …", "nom", "*Templum* (n. Sg.) + Akk. zu *vidēmus* → *quod*."],
					["*Epistula, … longa est* (f. Sg., Nom.)", "", "quae", "Epistula, quae …", "gen", "*Epistula* (f. Sg.) + Nom. Subjekt → *quae*."],
				],
				"Alle vier Relativpronomina richtig gewählt!",
				[["quōs", "*quōs* ist Akkusativ Plural Maskulinum."]],
			),
			place(
				"boxes",
				"Relativsatz oder relativer Satzanschluss?",
				"Achte auf Komma vs. Punkt! Sortiere die vier Sätze.",
				[
					["rel", "Relativsatz (nach Komma)", "nom"],
					["ans", "Relativer Satzanschluss (nach Punkt)", "dat"],
				],
				[
					["Servus, quem dominus vocat, venit.", "rel", "Eingeschobener Nebensatz nach Komma."],
					["Urbs, in quā habitāmus, pulchra est.", "rel", "Bezieht sich direkt auf *Urbs* vor dem Komma."],
					["Quod ubi cīvēs audīvērunt, gaudēbant.", "ans", "Nach einem Punkt: „Als die Bürger das hörten …“"],
					["Quī statim ad forum vēnit.", "ans", "Neuer Satz nach Punkt: „Dieser kam sofort …“"],
				],
				"Relativsatz und Satzanschluss sicher getrennt!",
			),
			mixer(
				"Genus/Numerus vs. Kasus prüfen",
				"Wähle dreimal die genaue Begründung.",
				["0", "1", "2", "3"],
				[
					[
						"Woher kommen Genus und Numerus von *quem* in *Servus, quem dominus vocat*?",
						[
							["~vom Bezugswort Servus im Hauptsatz (m. Sg.)", "Genau!", true],
							["~vom Verb vocat im Relativsatz", "Das Verb bestimmt nur den Kasus (Akkusativ), nicht Genus und Numerus."],
						],
					],
					[
						"Wie übersetzt du *Quī* am Anfang eines neuen Satzes (nach Punkt)?",
						[
							["~Dieser / Er (und dieser)", "Richtig: relativer Satzanschluss!", true],
							["~Welcher … (als unvollständiger Nebensatz)", "Nach einem Punkt beginnt ein neuer Satz mit „Dieser / Er“."],
						],
					],
					[
						"Welche Form verbindet *Amīcus epistulam scrībit* + *Epistula longa est*?",
						[
							["epistulam, quae longa est", "Treffer: *epistulam* (f. Sg.) + Subjekt im Relativsatz (Nom.) → *quae*!", true],
							["epistulam, quam longa est", "Im Relativsatz ist das Pronomen Subjekt (Nom. *quae*), nicht Akkusativ!"],
						],
					],
				],
				"Relativsatz-Regeln sitzen sicher!",
			),
		],
		tips: [
			"Frage im Relativsatz: „Wen ruft der Herr?“",
			"*templum* ist Neutrum Singular – wie lautet Nom./Akk. Sg. Neutrum von *quī, quae, quod*?",
			"Ersetze „Welcher“ am Satzanfang durch ein deutsches Demonstrativpronomen (m. Sg.).",
		],
		slips: [
			"*servus* steht im Hauptsatz im Nominativ — nicht im Akkusativ.",
			"*dominus* ist das Subjekt (Nominativ) im Relativsatz.",
		],
		extra: reqChoice(
			"p3",
			"Woher stammen Genus, Numerus und Kasus eines lateinischen Relativpronomens?",
			"~Genus & Numerus vom Bezugswort; Kasus aus dem Relativsatz",
			[
				["~Alle drei Merkmale (Kasus, Numerus, Genus) müssen immer exakt vom Bezugswort kopiert werden", "Der Kasus richtet sich nach der Satzrolle im Relativsatz, nicht nach dem Bezugswort!"],
				["~Das Relativpronomen bleibt in allen Sätzen unverändert quī", "*quī, quae, quod* wird nach allen drei Genera, Numeri und Kasus dekliniert."],
			],
			"Genau: Genus und Numerus vom Bezugswort im Hauptsatz; der Kasus ergibt sich aus dem eigenen Relativsatz.",
			"Vergleiche *Servus (Nom.), quem (Akk.) dominus vocat*.",
		),
		bonus: [
			bonusType(
				"b1",
				"Verbinde *Amīcus epistulam scrībit. Epistula longa est.* Ergänze das Relativpronomen: *Amīcus epistulam scrībit, ___ longa est.*",
				[declineQui(0, 0, 1)],
				"Richtig: *quae* (Femininum Singular von *epistula*, Nominativ als Subjekt zu *longa est*).",
				"Welches Geschlecht hat *epistula*, und welche Satzrolle hat das Pronomen vor *longa est*?",
			),
			bonusChoice(
				"b2",
				"Bestimme *quā* in *Urbs, in quā habitāmus, pulchra est* vollständig:",
				"~Ablativ Singular Femininum (nach in: „Wo?“)",
				[
					["~Nominativ Singular Femininum (weil Urbs im Nominativ steht)", "Nach der Präposition *in* (Wo?) steht der Ablativ *quā*, nicht der Nominativ *quae*."],
					["~Akkusativ Plural Neutrum (wegen des langen ā)", "*-ā* mit Makron ist Ablativ Singular Femininum (*in quā* = in der)."],
				],
				"Genau: Femininum Singular vom Bezugswort *Urbs*, Ablativ wegen *in* auf die Frage „Wo?“.",
			),
		],
		again: "Relativsatz-Material noch einmal öffnen",
		jobs: [
			"Bestimme *quem*, *quā* und *Quod* nach Bezugswort, GN und Kasus und übersetze alle drei Sätze",
			"Verbinde *Amīcus epistulam scrībit. Epistula longa est.* mit Relativpronomen und begründe die Form",
		],
		starts: [
			"~quem: Bezugswort Servus (m. Sg.), Kasus …",
			"~quā: Bezugswort Urbs (f. Sg.), Kasus …",
		],
		topic: "Relativpronomen quī, quae, quod & Satzanschluss",
		card: ["Urbs, in quā habitāmus, pulchra est.", "Die Stadt, in der wir wohnen, ist schön."],
	},
];
