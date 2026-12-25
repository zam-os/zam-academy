// Eighth site, the library: reading, checking, speaking and learning well.
import { gifts, nightFire, speaker, tableau, week } from "../scenes/library";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, talk, tap, type } from "./make";

const overview: StudioLesson = {
	id: "l5-text-erschliessen",
	topic: "Einen Text erkunden",
	picture: nightFire,
	explore: {
		kind: "beats",
		calls: ["Wo und wann?", "Wer?", "Was geschieht?", "Worum geht es?"],
		captions: [
			"Nur die Überschrift ist zu lesen. Alles andere liegt im Dunkeln.",
			"*Nocte*, *in Forō*: Es ist Nacht auf dem Forum.",
			"*Cīvēs, cōnsul, mīlitēs*: Diese Menschen handeln.",
			"*Ignem opprimunt*: Sie löschen das Feuer.",
			"Jetzt kennst du das Thema, und du hast noch keinen Satz übersetzt.",
		],
	},
	finalLook: "4",
	hook: "Ein ganzer Text auf Latein! Mach mit vier Fragen Licht an, bevor du übersetzt.",
	found: "Vier Fragen holen die Szene aus dem Dunkeln. Danach passen auch schwierige Wörter leichter.",
	pieces: [
		{
			kind: "text",
			title: "Erst schauen, dann übersetzen",
			look: "1",
			text: "Lies die Überschrift. Suche Namen, Orte und Zeiten. Das geht schnell und verrät schon viel.",
			chips: [[c("abl", "nocte", "wann?"), c("abl", "in Forō", "wo?")]],
		},
		{
			kind: "text",
			title: "Verben zeigen die Handlung",
			look: "3",
			text: "Unterstreiche die Prädikate der Reihe nach. So siehst du, was passiert.",
			chips: [[c("verb", "clāmant"), c("verb", "portant"), c("verb", "dēfendunt"), c("verb", "opprimunt")]],
		},
		{
			kind: "text",
			title: "Wörter, die zusammengehören",
			look: "4",
			text: "Viele Wörter aus einem Gebiet bilden ein Sachfeld. Es hilft dir, die passende Bedeutung zu wählen.",
			chips: [[c("nom", "flammae"), c("acc", "aquam"), c("acc", "ignem")]],
		},
	],
	rounds: [
		mark(
			"text",
			"Sachfeld „Feuer und Löschen“",
			"Tipp die vier Wörter an, die zum Sachfeld gehören.",
			[
				["Nocte", "Das ist eine Zeitangabe."],
				["flammae", "Flammen: ganz klar Feuer.", true],
				["in Forō", "Das ist eine Ortsangabe."],
				["appārent.", "„Erscheinen“ kann vieles."],
				["Cīvēs", "Das sind Personen."],
				["aquam", "Womit löscht man?", true],
				["portant.", "„Tragen“ passt zu vielen Themen."],
				["Omnēs", "Das heißt „alle“."],
				["ignem", "Das Feuer im Akkusativ.", true],
				["opprimunt.", "Hier heißt es „löschen“.", true],
			],
			"Vier Wörter, ein Thema.",
		),
		place(
			"rows",
			"Vier Fragen an den Text",
			"Welche Wörter beantworten welche Frage?",
			[
				["wer", "Wer handelt?", "nom"],
				["wo", "Wo?", "abl"],
				["wann", "Wann?", "gen"],
				["was", "Was geschieht?", "verb"],
			],
			[
				["cīvēs et mīlitēs", "wer", "Such die Menschen."],
				["in Forō Rōmānō", "wo", "*In* mit Ablativ nennt den Ort."],
				["nocte", "wann", "Schau, wie dunkel es ist."],
				["templum dēfendunt", "was", "Das Verb nennt die Handlung."],
			],
			"Die Szene steht, noch vor dem Übersetzen.",
		),
		mixer(
			"Ein Verb, viele Bedeutungen",
			"Das Thema entscheidet. Welche Übersetzung passt?",
			null,
			[
				["Krieg: *Mīles hostem petit.*", [
					["~Der Soldat greift den Feind an.", "Im Krieg heißt *petere* oft „angreifen“.", true],
					["~Der Soldat bittet um den Feind.", "Passt das zu einer Schlacht?"],
				]],
				["Reise: *Nauta Ītaliam petit.*", [
					["~Der Seemann fährt nach Italien.", "Bei Reisen: „ansteuern“.", true],
					["~Der Seemann greift Italien an.", "Ein Seemann ist noch kein Heer."],
				]],
				["Hof: *Servus equōs agit.*", [
					["~Der Sklave treibt die Pferde an.", "Bei Tieren: „treiben“.", true],
					["~Der Sklave verhandelt mit den Pferden.", "Mit Pferden kann man schlecht verhandeln."],
				]],
				["Politik: *Cōnsul cum hostibus agit.*", [
					["~Der Konsul verhandelt mit den Feinden.", "*Agere cum*: verhandeln mit.", true],
					["~Der Konsul treibt die Feinde vor sich her.", "*Cum hostibus* heißt „mit den Feinden“."],
				]],
			],
			"Mit dem Thema im Kopf findest du die richtige Bedeutung.",
		),
	],
	tips: [
		"Stell dir vor, du siehst die Seite zum ersten Mal. Was fällt dir gleich auf?",
		"Es ist die Göttin des Herdfeuers. Ihr Name steht im Genitiv.",
		"*Nox, noctis*: Dann scheint der Mond.",
	],
	slips: [
		"Ein Wörterbuch hilft später. Zuerst brauchst du den Überblick.",
		"Raten hilft nicht. Der Text selbst gibt dir Hinweise.",
	],
	transfer: [
		choice(
			"t1",
			"Überschrift: *Dē magistrō sevērō*. Welche Wörter erwartest du im Text?",
			"schola, discipulī, tabula",
			[
				["nāvis, mare, ventus", "Das wäre ein Text über eine Seereise."],
				["gladius, hostis, pugnāre", "Das wäre ein Text über einen Krieg."],
			],
			"*Magister* ist der Lehrer. Das Thema ist die Schule.",
		),
		tap("t2", "Tipp die Eigennamen an.", ["Mārcus", "cum sorōre", "in hortum", "venit.", "Ibi", "Quīntum", "videt."], [0, 5], "Eigennamen schreibt man groß, auch mitten im Satz."),
		choice(
			"t3",
			"Im Text stehen *nāvis*, *mare* und *ventus*. Was heißt *Nauta īnsulam petit*?",
			"~Der Seemann steuert die Insel an.",
			[
				["~Der Seemann bittet die Insel.", "Inseln kann man nicht bitten."],
				["~Der Seemann verlangt eine Insel.", "Das Thema ist eine Seereise."],
			],
			"Das Sachfeld „Seefahrt“ verrät die Bedeutung.",
		),
		type("t4", "*Hodiē amīcī in Circum veniunt.* Welches Wort beantwortet „Wann?“", ["hodiē"], "*Hodiē* heißt „heute“."),
	],
	again: "Text noch einmal lesen",
	jobs: [
		"Beantworte die vier Fragen zum Text. Übersetze ihn danach.",
		"Warum hilft ein Sachfeld bei Verben wie *agere* und *petere*?",
	],
	starts: ["Es handeln …", "Die Szene spielt …", "Das Sachfeld ist …"],
	card: ["Quis? Ubi? Quid?", "Wer? Wo? Was?"],
};

const DRAFT: Control[] = [
	{ id: "w", label: "Wer?", stops: ["die Anführer", "der Anführer"] },
	{ id: "g", label: "Was?", stops: ["ein Geschenk", "Geschenke"] },
];
const checking: StudioLesson = {
	id: "l5-uebersetzen-pruefen",
	topic: "Übersetzungen prüfen",
	picture: gifts,
	explore: {
		kind: "tune",
		controls: DRAFT,
		start: [0, 0],
		read: ([w, g]) =>
			`„${w ? "Der Anführer gab" : "Die Anführer gaben"} den tapferen Soldaten ${g ? "große Geschenke" : "ein großes Geschenk"}.“`,
		goal: ([w, g]) => w === 1 && g === 1,
	},
	finalLook: "w1 g1",
	hook: "In diesem Entwurf stecken zwei Fehler. Stell ihn so ein, dass er zum Latein passt.",
	found: "*Dux* ist nur einer. *Dōna magna* sind mehrere. Die Endungen haben es verraten.",
	pieces: [
		{
			kind: "text",
			title: "Erst nur Deutsch lesen",
			look: "w0 g0",
			text: "Lies deinen Satz ohne Latein. Klingt er vollständig und sinnvoll? Wenn nicht, schau noch einmal hin.",
		},
		{
			kind: "text",
			title: "Dann die Endungen prüfen",
			look: "w1 g1",
			text: "Vier Fragen: Stimmt die Zeit? Stimmt die Zahl? Stimmt der Fall? Gehören Adjektiv und Nomen zusammen?",
			chips: [[c("nom", "dux", "einer"), c("dat", "mīlitibus fortibus", "wem?"), c("acc", "dōna magna", "was?"), c("verb", "dedit", "er gab")]],
		},
		{
			kind: "text",
			title: "Vorsicht am Satzanfang",
			look: "w1 g1",
			text: "Das erste Wort ist nicht immer das Subjekt. Ein *-m* am Ende zeigt meist: Das ist das Objekt.",
			chips: [[c("acc", "Fīlium", "den Sohn"), c("nom", "rēx", "der König"), c("verb", "vocāvit.", "rief")]],
		},
	],
	rounds: [
		mark(
			"text",
			"Fehler im Entwurf",
			"*Servī dominō aquam portant.* Tipp die zwei Fehler im Entwurf an.",
			[
				["~Der Sklave", "*Servī … portant*: Es sind mehrere.", true],
				["~trug", "*Portant* steht im Präsens, nicht im Perfekt.", true],
				["~dem Herrn", "*Dominō* ist Dativ. Das stimmt."],
				["~Wasser.", "*Aquam* ist Akkusativ. Das stimmt."],
			],
			"Richtig: „Die Sklaven tragen dem Herrn Wasser.“",
		),
		place(
			"boxes",
			"Welcher Fehler ist es?",
			"Vergleiche Latein und Deutsch.",
			[
				["z", "falsche Zeit", "abl"],
				["n", "falsche Zahl", "gen"],
				["k", "falscher Fall", "acc"],
			],
			[
				["~*vocābat*: er ruft", "z", "*-ba-* zeigt das Imperfekt: Er rief."],
				["~*veniet*: er kommt", "z", "Das e zeigt das Futur: Er wird kommen."],
				["~*puerī clāmant*: der Junge ruft", "n", "*Puerī clāmant*: Es sind mehrere."],
				["~*amīcōs videō*: ich sehe den Freund", "n", "*-ōs* ist Akkusativ Plural."],
				["~*dominum timet*: der Herr hat Angst", "k", "*Dominum* ist das Objekt."],
				["~*puellae dat*: das Mädchen gibt", "k", "*Puellae* ist hier Dativ: dem Mädchen."],
			],
			"Du weißt jetzt nicht nur, dass etwas falsch ist, sondern auch was.",
		),
		mixer(
			"Verbessern",
			"Welche Übersetzung stimmt?",
			null,
			[
				["*Audiet.*", [
					["~Er wird hören.", "Das e ist das Zeichen für die Zukunft.", true],
					["~Er hört.", "Das hieße *audit*."],
				]],
				["*Templa Rōmānī aedificāvērunt.*", [
					["~Die Römer bauten Tempel.", "*Templa* ist hier Akkusativ Plural.", true],
					["~Ein Römer baute den Tempel.", "*Rōmānī* und *templa* sind beide Plural."],
				]],
				["*Magister puerō librum dat.*", [
					["~Der Lehrer gibt dem Jungen ein Buch.", "*Magister* ist Nominativ, *puerō* Dativ.", true],
					["~Der Junge gibt dem Lehrer ein Buch.", "*Puerō* ist Dativ: Ihm wird gegeben."],
				]],
			],
			"Drei Entwürfe sind repariert.",
		),
	],
	tips: [
		"Schau auf die Endungen *-em* und *-ērunt*. Wer begrüßt wen?",
		"*Dīcent* liegt in der Zukunft. Welches Hilfsverb braucht man im Deutschen dafür?",
		"Wer gibt etwas? Auch ein Mann kann auf *-a* enden, wie *nauta*.",
	],
	slips: [
		"*In forō* ist Ablativ und antwortet auf „wo?“. „Auf dem Forum“ stimmt also.",
		"Futur II hieße *salūtāverint*. *-ērunt* zeigt das Perfekt.",
	],
	transfer: [
		choice(
			"t1",
			"*Fīlium pater vocat.* Was stimmt?",
			"~Der Vater ruft den Sohn.",
			[
				["~Der Sohn ruft den Vater.", "*Fīlium* ist Akkusativ, also das Objekt."],
				["~Der Vater rief den Sohn.", "*Vocat* ist Präsens."],
			],
			"Das Objekt steht vorn, das Subjekt danach.",
		),
		tap("t2", "*Crās amīcus epistulam mittet.* Tipp den Fehler im Entwurf an.", ["~Morgen", "~wird", "~der Freund", "~Briefe", "~schicken."], [3], "*Epistulam* ist Singular: einen Brief."),
		type("t3", "*Puellae cantant.* Entwurf: „Das Mädchen singt.“ Schreib den Satz richtig.", ["Die Mädchen singen", "Mädchen singen"], "*-ae* und *-nt*: beides Plural."),
		choice(
			"t4",
			"*Videō puerum currere.* Was stimmt?",
			"~Ich sehe, dass der Junge läuft.",
			[
				["~Ich sehe den Jungen und laufe.", "*Currere* ist Infinitiv. Der Junge läuft, nicht du."],
				["~Der Junge sieht, dass ich laufe.", "*Videō* heißt „ich sehe“."],
			],
			"Akkusativ und Infinitiv werden zum „dass“-Satz.",
		),
	],
	again: "Prüfsatz noch einmal ansehen",
	jobs: [
		"Finde die zwei Fehler im Entwurf und erkläre sie.",
		"Was ist an der Übersetzung mit den Freunden falsch? Verbessere sie.",
	],
	starts: ["Das Subjekt ist …", "Falsch ist …, denn …", "Richtig heißt es: …"],
	card: ["Dux dōna dedit.", "Der Anführer hat Geschenke gegeben."],
};

const speech: StudioLesson = {
	id: "l5-vortrag-stellungnahme",
	topic: "Vorlesen und Meinung sagen",
	picture: speaker,
	explore: {
		kind: "choose",
		options: [
			{ text: "~ganz schnell", say: "Alles klebt zusammen. Niemand versteht den Satz." },
			{ text: "~Wort für Wort", say: "Der Satz zerfällt. Das Publikum wird müde." },
			{ text: "~mit einer Pause", say: "Zwei Teile, eine Pause: Jetzt versteht man, warum das Mädchen sich freut." },
		],
	},
	finalLook: "3",
	hook: "Marcus liest vor. Probier aus, wie das Publikum reagiert!",
	found: "Eine Pause an der richtigen Stelle zeigt, wie der Satz gebaut ist.",
	pieces: [
		{
			kind: "text",
			title: "Wo du Luft holst",
			look: "3",
			text: "Mach eine Pause vor Nebensätzen mit *quod*, *sī* oder *quamquam* und vor dem AcI. Was zusammengehört, bleibt zusammen.",
		},
		{
			kind: "text",
			title: "Meinung in drei Schritten",
			look: "0",
			text: "Sag zuerst, was im Text steht. Prüfe es dann mit Beispielen. Am Ende kommt dein Urteil mit Begründung.",
		},
		{
			kind: "recite",
			title: "Lies laut",
			text: "Lies den Text laut vor. Mach die Pausen so, dass jemand ohne Buch folgen kann.",
		},
	],
	rounds: [
		mark(
			"text",
			"Luft holen",
			"Nach welchen zwei Wörtern machst du mitten im Satz eine Pause? Tipp sie an.",
			[
				["Mārcus", "Subjekt und Verb gehören hier zusammen."],
				["labōrat,", "Danach beginnt der Nebensatz.", true],
				["quamquam", "Das Wort gehört schon zum Nebensatz."],
				["nox est.", "Das ist das Satzende, nicht die Satzmitte."],
				["Magister", "Lies bis zum Verb weiter."],
				["videt", "Danach beginnt der AcI.", true],
				["puerōs", "*Puerōs* und der Infinitiv gehören zusammen."],
				["labōrāre.", "Das ist das Satzende, nicht die Satzmitte."],
			],
			"Beide Pausen zeigen, wo ein neuer Teil beginnt.",
		),
		place(
			"boxes",
			"Wo liegt die Betonung?",
			"Ist die vorletzte Silbe lang oder kurz?",
			[
				["v", "vorletzte Silbe betont", "verb"],
				["d", "drittletzte Silbe betont", "abl"],
			],
			[
				["a-mā-mus", "v", "Das ā ist lang."],
				["nā-tū-ra", "v", "Das ū ist lang."],
				["ma-gis-tra", "v", "Die Silbe *gis* endet auf einen Konsonanten und zählt als lang."],
				["fā-bu-la", "d", "Das u ist kurz."],
				["do-mi-nus", "d", "Das i ist kurz."],
				["fē-mi-na", "d", "Das i ist kurz."],
			],
			"Die Regel gilt für jedes lange Wort.",
		),
		place(
			"steps",
			"Stellung nehmen",
			"*Homō sacra rēs hominī.* Bring die Teile in eine gute Reihenfolge.",
			[
				["1", "der Text", "nom"],
				["2", "damals in Rom", "gen"],
				["3", "unsere Zeit", "acc"],
				["4", "dein Urteil", "verb"],
			],
			[
				["~Seneca sagt: Jeder Mensch ist wertvoll.", "1", "Zuerst gibst du die Aussage wieder."],
				["~In Rom gab es trotzdem Sklaven.", "2", "Das war damals so."],
				["~Heute gelten Menschenrechte für alle.", "3", "Das Wort „heute“ hilft dir."],
				["~Ich stimme Seneca zu, weil niemand weniger wert ist.", "4", "Achte auf „ich“ und „weil“."],
			],
			"Aussage, Beispiele, Urteil: So überzeugst du.",
		),
	],
	tips: [
		"Denk an das Publikum im Bild. Wann haben alle zugehört?",
		"Das Gegenteil ist Krieg.",
		"Die vorletzte Silbe *ni* ist kurz. Dann rückt die Betonung eine Silbe nach vorn.",
	],
	slips: [
		"So hat Marcus am Anfang gelesen. Alle hatten Fragezeichen über dem Kopf.",
		"Die letzte Silbe wird in längeren lateinischen Wörtern nicht betont.",
	],
	transfer: [
		choice(
			"t1",
			"*Avus videt puerōs venīre.* Wo passt eine kleine Pause?",
			"~nach *videt*",
			[
				["~nach *puerōs*", "*Puerōs venīre* gehört zusammen."],
				["~nach *avus*", "*Avus videt* gehört hier zusammen."],
			],
			"Die Pause steht vor dem AcI.",
		),
		tap("t2", "Tipp die betonte Silbe an.", ["im", "pe", "rā", "tor"], [2], "Das ā in der vorletzten Silbe ist lang."),
		choice(
			"t3",
			"„Ich finde den Satz gut.“ Was fehlt dieser Stellungnahme?",
			"~eine Begründung",
			[
				["~ein Fremdwort", "Schwierige Wörter machen eine Meinung nicht besser."],
				["~eine Überschrift", "Wichtiger ist, warum du das findest."],
			],
			"Mit „weil“ wird aus einer Meinung ein Urteil.",
		),
		type("t4", "*Avus gaudet, sī puerī veniunt.* Vor welchem Wort holst du Luft?", ["sī"], "Mit *sī* beginnt der Nebensatz."),
	],
	again: "Text noch einmal lesen",
	jobs: [
		"Markiere zwei Sprechpausen, nenne die betonte Silbe und übersetze den Satz.",
		"Nimm Stellung: Ist Frieden das Beste von allem?",
	],
	starts: ["Der Satz sagt, dass …", "In Rom …, heute …", "Ich finde, …, weil …"],
	card: ["Pācem amāmus.", "Wir lieben den Frieden."],
	ownText: true,
};

const learning: StudioLesson = {
	id: "l5-lernplan-hilfsmittel",
	topic: "Klug lernen",
	picture: week,
	explore: {
		kind: "slide",
		from: "Montag",
		to: "Freitag",
		label: "Lernwoche",
		stops: [
			"Montag: zehn neue Wörter, laut und mit Bildern im Kopf. Zehn Minuten.",
			"Dienstag: Nur die schweren Wörter kommen noch einmal dran.",
			"Mittwoch: Endungen aufsagen, ohne hinzusehen.",
			"Donnerstag: Das Wichtigste farbig einrahmen.",
			"Freitag: ein kurzer Text. Die Mauer steht!",
		],
		goal: 4,
	},
	finalLook: "4",
	hook: "Lucia lernt jeden Tag nur zehn Minuten. Zieh durch die Woche: Was wächst da?",
	found: "Jeden Tag kommt eine Reihe dazu. Was du oft wiederholst, hält.",
	pieces: [
		{
			kind: "text",
			title: "Alles auf einmal hält nicht",
			look: "x",
			text: "Wer alles an einem Abend liest, vergisst schnell. Fünfmal kurz ist besser als einmal lang.",
		},
		{
			kind: "text",
			title: "Der Karteikasten",
			look: "1",
			text: "Gewusst? Die Karte wandert ein Fach weiter. Nicht gewusst? Zurück in Fach 1. So übst du Schweres öfter.",
		},
		{
			kind: "text",
			title: "Brücken und Merkkasten",
			look: "3",
			text: "Eine Eselsbrücke verbindet Neues mit Bekanntem. In einen Merkkasten kommt nur das Wichtigste, farbig und kurz.",
			chips: [[c("nom", "oculus", "Auge"), c("plain", "~Okular am Mikroskop")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Ein Plan für die Probe",
			"Am Montag kommt eine kleine Probe über den Dativ. Verteile die Aufgaben.",
			[
				["1", "zuerst: Wörter", "nom"],
				["2", "dann: Formen", "dat"],
				["3", "zum Schluss: Text", "verb"],
			],
			[
				["~zehn Wörter laut lernen", "1", "Ohne Wörter geht nichts."],
				["~schwere Wörter wiederholen", "1", "Das gehört auch zum Wortschatz."],
				["~*mihi, tibi, eī* aufsagen", "2", "Das sind Formen."],
				["~Endungen des Dativs aufschreiben", "2", "Das sind Formen."],
				["~einen kurzen Text übersetzen", "3", "Dafür brauchst du Wörter und Formen."],
				["~die Übersetzung prüfen", "3", "Das kommt nach dem Übersetzen."],
			],
			"Kleine Portionen, gut verteilt.",
		),
		place(
			"rows",
			"Eselsbrücken",
			"Welches lateinische Wort merkst du dir damit?",
			[
				["n", "Navi im Auto", "nom"],
				["p", "Pedal am Fahrrad", "gen"],
				["c", "Körper", "dat"],
				["t", "Tempo", "acc"],
				["m", "Manuskript", "abl"],
			],
			[
				["nāvis", "n", "Das Schiff muss seinen Weg finden."],
				["pēs, pedis", "p", "Damit trittst du: der Fuß."],
				["corpus", "c", "Das Wort klingt fast wie das deutsche."],
				["tempus", "t", "Es geht um die Zeit."],
				["manus", "m", "Mit der Hand geschrieben."],
			],
			"Fünf Brücken, fünf Wörter im Kopf.",
		),
		mixer(
			"Was hilft jetzt?",
			"Wähle den klügeren Weg.",
			null,
			[
				["Du kennst nur eine Bedeutung von *petere*.", [
					["~Im Verzeichnis alle Bedeutungen lesen", "Dann wählst du die passende.", true],
					["~Immer dieselbe nehmen", "*Petere* hat viele Bedeutungen."],
				]],
				["Du verwechselst *-ō* und *-um*.", [
					["~Eine kleine Tabelle selbst malen", "Wer selbst ordnet, merkt es sich.", true],
					["~Die Buchseite fünfmal still lesen", "Dabei schläft der Kopf leicht ein."],
				]],
				["Du kannst die Wörter nur der Reihe nach.", [
					["~Die Karten mischen", "Dann kennst du sie wirklich.", true],
					["~Die Liste noch einmal von oben lesen", "Dann bleibt es bei der Reihenfolge."],
				]],
			],
			"Für jedes Problem gibt es ein Werkzeug.",
		),
	],
	tips: [
		"Denk an die Mauer. Wann hält sie?",
		"Wie sagt man in England zu Mama und Papa?",
		"Man rahmt das Wichtigste ein. Das Wort beginnt mit „Merk“.",
	],
	slips: [
		"Einmal lesen reicht nicht: Dann liegen die Steine durcheinander.",
		"Ohne Genitiv weißt du bei *rēx* oder *nox* nicht, wie es weitergeht.",
	],
	transfer: [
		choice(
			"t1",
			"Heute ist Sonntag, am Freitag ist die Schulaufgabe. Was hilft am meisten?",
			"~jeden Tag zehn Minuten üben",
			[
				["~am Donnerstag zwei Stunden lesen", "Einmal lang hält schlechter als oft und kurz."],
				["~am Freitag früh im Bus blättern", "Das ist zu spät für fünf Reihen Steine."],
			],
			"Verteilt lernen hält länger.",
		),
		tap("t2", "Wobei arbeitet dein Kopf am meisten? Tipp zwei Wege an.", ["~Formen zudecken und aufsagen", "~still überfliegen", "~sich abfragen lassen", "~das Buch unters Kissen legen"], [0, 2], "Wer sich erinnern muss, lernt."),
		choice(
			"t3",
			"Du suchst *mīsit* im Verzeichnis. Wo schaust du nach?",
			"mittere",
			[
				["mīles", "Das ist der Soldat."],
				["miser", "Das heißt „unglücklich“."],
			],
			"*Mīsit* ist Perfekt von *mittere*. Verben stehen beim Infinitiv.",
		),
		type("t4", "Welches deutsche Wort hilft dir, *nox, noctis* zu behalten?", ["Nacht", "die Nacht", "nachts", "nächtlich"], "*Nox, noctis* und „Nacht“ sind verwandt."),
	],
	again: "Lernregeln noch einmal lesen",
	jobs: [
		"Mach einen Plan für fünf Tage bis zur Schulaufgabe.",
		"Was kann ein eigener Merkkasten besser als eine abgeschriebene Tabelle?",
	],
	starts: ["Am ersten Tag …", "Danach übe ich …", "Im Buch schlage ich nach, wenn …"],
	card: ["Repetītiō est māter studiōrum.", "Wiederholen ist die Mutter des Lernens."],
};

const POSE: Control[] = [
	{ id: "v", label: "Vater", stops: ["geht allein", "wird getragen"] },
	{ id: "g", label: "Gesicht", stops: ["fröhlich", "ernst"] },
	{ id: "s", label: "Sohn", stops: ["bleibt zurück", "an der Hand"] },
];
const together: StudioLesson = {
	id: "l5-kreativ-gemeinsam",
	topic: "Geschichten darstellen",
	picture: tableau,
	explore: {
		kind: "tune",
		controls: POSE,
		start: [0, 0, 0],
		read: ([v, g, s]) =>
			v && g && s
				? "Jetzt sieht man es ohne Worte: Aeneas sorgt für seine Familie."
				: [
						v ? "" : "Der alte Vater kommt kaum mit.",
						g ? "" : "Aeneas lacht, obwohl es brennt.",
						s ? "" : "Der Sohn bleibt am Feuer stehen.",
					]
						.filter(Boolean)
						.join(" "),
		goal: ([v, g, s]) => v === 1 && g === 1 && s === 1,
	},
	finalLook: "v1 g1 s1",
	hook: "Die Klasse stellt die Flucht aus Troja nach, ganz ohne Worte. Stell die Figuren passend auf!",
	found: "Haltung und Gesicht erzählen die Geschichte. Dafür musst du den Text gut verstanden haben.",
	pieces: [
		{
			kind: "text",
			title: "Das Standbild",
			look: "v1 g1 s1",
			text: "Alle bleiben still stehen wie Statuen. Andere Wege: eine Spielszene, ein Comic oder ein Plakat.",
		},
		{
			kind: "text",
			title: "Rückmeldung, die hilft",
			look: "v1 g0 s1",
			text: "Sag zuerst genau, was gelungen ist. Gib dann einen freundlichen Tipp. Das nennt man wertschätzend.",
		},
		{
			kind: "text",
			title: "Allein und im Team",
			look: "v0 g1 s1",
			text: "Verteilt die Aufgaben. Schau erst auf das Lösungsblatt, wenn du es selbst versucht hast.",
		},
	],
	rounds: [
		mark(
			"chat",
			"Welche Rückmeldung hilft?",
			"Eine Gruppe zeigt ihr Plakat. Tipp die drei hilfreichen Nachrichten an.",
			[
				["~Man erkennt sofort, wer Aeneas ist.", "Das ist ein genaues Lob.", true],
				["~Voll langweilig.", "Damit kann niemand etwas verbessern."],
				["~Schreibt noch die lateinischen Namen dazu.", "Ein klarer Tipp.", true],
				["~Unseres war besser.", "Das vergleicht nur."],
				["~Die Farben passen gut zum Feuer.", "Das ist ein genaues Lob.", true],
				["~Egal.", "Das hilft der Gruppe nicht."],
			],
			"Genau, freundlich, hilfreich.",
		),
		talk(
			"Beim Malen",
			"Quintus fragt nach Lucias Bild. Antworte auf Latein.",
			"quintus",
			"lucia",
			[
				["Quid pingis, Lūcia?", [
					["Aenēam pingō.", "„Ich male Aeneas“: Akkusativ.", true],
					["Aenēās pingit.", "Das heißt: Aeneas malt."],
				]],
				["Quem Aenēās portat?", [
					["Patrem portat.", "*Quem?* fragt nach dem Akkusativ.", true],
					["Pater portat.", "Damit würde der Vater tragen."],
				]],
				["Pictūra tua mihi placet!", [
					["Grātiās agō!", "So bedankst du dich.", true],
					["Valē!", "So verabschiedest du dich."],
				]],
			],
			"Nunc nōmina scrībe!",
			"Du kannst auf Latein über dein Bild sprechen.",
		),
		place(
			"rows",
			"Titel für die Ausstellung",
			"Welcher Titel gehört zu welchem Bild?",
			[
				["a", "Vater auf dem Rücken", "nom"],
				["b", "Wölfin mit Kindern", "gen"],
				["c", "Held und Löwe", "verb"],
				["d", "Kahn im Dunkeln", "acc"],
				["e", "Blick zum Himmel", "abl"],
			],
			[
				["Aenēās patrem servat.", "a", "*Patrem* heißt „den Vater“."],
				["Lupa puerōs servat.", "b", "*Lupa* ist die Wölfin."],
				["Herculēs cum leōne pugnat.", "c", "*Leō* ist der Löwe."],
				["Charōn umbram portat.", "d", "Das ist der Fährmann der Toten."],
				["Rōmulus et Remus avēs spectant.", "e", "*Avēs* sind die Vögel."],
			],
			"Die Ausstellung kann öffnen.",
		),
	],
	tips: [
		"Welche Rückmeldung würde dir selbst helfen?",
		"Alle stehen still wie Statuen. Zwei Wörter in einem: „Stand“ und …",
		"In dem Wort steckt „Wert“.",
	],
	slips: [
		"Wer nur schimpft, hilft niemandem. Was war gut, was geht besser?",
		"Schweigen gibt dem Team keinen Hinweis.",
	],
	transfer: [
		choice(
			"t1",
			"Ein Kind steht mit einer Lanze da, das andere mit einem Hammer. Wen stellen sie dar?",
			"Mārs et Volcānus",
			[
				["Iuppiter et Iūnō", "Ihre Zeichen sind Blitz und Pfau."],
				["Rōmulus et Remus", "Zu ihnen passen Wölfin und Vögel."],
			],
			"Mars trägt die Lanze, Vulcanus den Hammer.",
		),
		tap("t2", "Tipp die Rückmeldung an, die weiterhilft.", ["~Das war blöd.", "~Eure Gesichter waren toll, steht nur noch etwas ruhiger.", "~Weiß nicht."], [1], "Erst ein Lob, dann ein genauer Tipp."),
		type("t3", "Übersetze den Bildtitel: *Lupa puerōs servat.*", ["Die Wölfin rettet die Jungen", "Eine Wölfin rettet die Jungen", "Die Wölfin rettet die Buben", "Eine Wölfin rettet die Buben", "Die Wölfin rettet die Kinder", "Eine Wölfin rettet die Kinder", "Die Wölfin rettet die Knaben", "Die Wölfin rettet Jungen", "Eine Wölfin rettet Jungen"], "*Lupa* ist Subjekt, *puerōs* Akkusativ Plural."),
		choice(
			"t4",
			"Freiarbeit an Stationen: Wann nimmst du das Lösungsblatt?",
			"~nach dem eigenen Versuch",
			[
				["~bevor du anfängst", "Dann übst du nur Abschreiben."],
				["~gar nicht", "Dann merkst du deine Fehler nicht."],
			],
			"Erst versuchen, dann vergleichen, dann verstehen.",
		),
	],
	again: "Projektideen noch einmal lesen",
	jobs: [
		"Plane ein Standbild oder Plakat: Figuren, Aufbau, lateinische Überschrift.",
		"Zu dritt an einem Thema: Wie verteilt ihr die Aufgaben fair?",
	],
	starts: ["In der Mitte steht …", "Die Überschrift heißt …", "Gut gelungen ist …"],
	card: ["Aenēās patrem portat.", "Aeneas trägt seinen Vater."],
};

export const LIBRARY: StudioLesson[] = [overview, checking, speech, learning, together];
