// Seventh site, the Capitol: worship, gods, the underworld and old stories.
import {
	gods,
	sacrifice,
	SIGN_SPOTS,
	signHall,
	TEMPLE_SPOTS,
	twins,
	underworld,
	voyage,
} from "../scenes/capitol";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, tap, type } from "./make";

const worship: StudioLesson = {
	id: "l5-religion-auspizien",
	topic: "Opfer und Vogelzeichen",
	picture: sacrifice,
	explore: {
		kind: "beats",
		calls: ["Gaben bringen", "Feuer und Gebet", "Zeichen suchen", "Was hofft man?"],
		captions: [
			"Ein Tempel auf dem Kapitol. Davor steht ein Altar, unter freiem Himmel.",
			"*Dō*: Ich gebe. Der Priester bringt Wein und Kuchen.",
			"Er betet laut und genau nach den Regeln. Der Rauch steigt auf.",
			"Ein Augur beobachtet Vögel. Was wollen die Götter?",
			"*Ut dēs*: damit du gibst. Man hofft auf eine gute Ernte.",
		],
	},
	finalLook: "4",
	hook: "Was geschieht vor einem römischen Tempel? Führ das Opfer Schritt für Schritt durch.",
	found: "Der Mensch gibt, damit die Gottheit auch gibt. Das Opfer findet draußen statt, nicht im Tempel.",
	pieces: [
		{
			kind: "text",
			title: "Dō ut dēs",
			look: "1",
			text: "Religion war für die Römer vor allem richtiges Tun: das richtige Opfer, die richtigen Worte.",
			chips: [[c("verb", "Dō", "Ich gebe,"), c("abl", "ut dēs", "damit du gibst")]],
		},
		{
			kind: "text",
			title: "Das Haus der Gottheit",
			look: "4",
			text: "Im Innenraum, der *cella*, stand das Götterbild. Die Menschen versammelten sich draußen am Altar.",
			chips: [[c("nom", "cella", "Innenraum"), c("nom", "āra", "Altar")]],
		},
		{
			kind: "text",
			title: "Vogelschau",
			look: "3",
			text: "Der Augur grenzte ein Stück Himmel ab und deutete Flug und Rufe der Vögel. In großer Not fragte man auch Orakel.",
			chips: [[c("stem", "avis", "Vogel"), c("plain", "+"), c("stem", "specere", "schauen")]],
		},
	],
	rounds: [
		spot(
			"Rundgang im Heiligtum",
			"Tipp an, wo es geschieht.",
			"3",
			[
				["s", ...TEMPLE_SPOTS.statue, "~Götterbild im Innenraum", 56],
				["a", ...TEMPLE_SPOTS.altar, "~Altar vor dem Tempel", 52],
				["t", ...TEMPLE_SPOTS.stairs, "~Treppe", 48],
				["b", TEMPLE_SPOTS.birds[0] + 40, TEMPLE_SPOTS.birds[1] - 6, "~Beobachtungsfeld am Himmel", 56],
			],
			[
				["~Hier wird das Opfer dargebracht.", "a", "Das Opfer findet draußen am Feuer statt."],
				["~Hier steht das Bild des Gottes.", "s", "Schau in den geschlossenen Raum hinein."],
				["~Hier sucht der Augur nach Zeichen.", "b", "Er beobachtet Vögel."],
				["~Hier steigt der Priester zum Tempel hinauf.", "t", "Beim römischen Tempel ist sie nur vorn."],
			],
			"Du kennst dich im Heiligtum aus.",
		),
		place(
			"steps",
			"Ein Opfer nach den Regeln",
			"Bring die Schritte in die richtige Reihenfolge.",
			[
				["1", "zuerst", "nom"],
				["2", "dann", "gen"],
				["3", "danach", "acc"],
				["4", "am Ende", "abl"],
			],
			[
				["Augur avēs spectat.", "1", "Zuerst fragt man: Sind die Götter einverstanden?"],
				["Sacerdōs dōna ad āram portat.", "2", "Dann bringt der Priester Gaben zum Altar."],
				["Deōs ōrat: „Dō ut dēs!“", "3", "Er betet laut."],
				["Deī agrōs servant.", "4", "Zum Schluss hofft man auf ihren Schutz."],
			],
			"Das Opfer ist gelungen.",
		),
		place(
			"boxes",
			"Damals und heute",
			"Wozu passt die Beschreibung?",
			[
				["r", "römischer Tempel", "verb"],
				["h", "Kirche, Synagoge, Moschee", "nom"],
			],
			[
				["~Die Menschen bleiben draußen", "r", "Drinnen stand nur das Götterbild."],
				["~Geopfert wird am Altar im Freien", "r", "Schau noch einmal auf das Feuer."],
				["~Vogelflug wird gedeutet", "r", "Das war die Aufgabe des Augurs."],
				["~Die Gemeinde versammelt sich drinnen", "h", "Hier betet man gemeinsam im Raum."],
				["~Es wird aus einer heiligen Schrift gelesen", "h", "Bibel, Tora und Koran sind heilige Schriften."],
				["~Man glaubt an einen Gott", "h", "Die Römer verehrten viele Götter."],
			],
			"Verschieden, und doch suchen Menschen überall Halt.",
		),
	],
	tips: [
		"Übersetze einzeln: *dō* heißt „ich gebe“, *dēs* „du gibst“.",
		"Er schaut nach Vögeln. Im Wort steckt au- wie in *auspicium*.",
		"Das Wort klingt wie „Zelle“.",
	],
	slips: [
		"Es geht gerade um eine Gegenleistung: *ut dēs*.",
		"Die Römer glaubten, dass Götter Gebete hören. Darum opferten sie.",
	],
	transfer: [
		choice(
			"t1",
			"Eine Bäuerin verspricht Ceres einen Kuchen, wenn es regnet. Welcher Satz passt?",
			"Dō ut dēs.",
			[
				["Post scrīptum.", "Das steht unter Briefen."],
				["Caput mundī.", "Das ist ein Name für Rom."],
			],
			"Gabe und Gegengabe gehören zusammen.",
		),
		tap("t2", "Tipp den Ort des Opfers an.", ["Sacerdōs", "ante templum", "ad āram", "dōna", "dat."], [1, 2], "Vor dem Tempel, am Altar."),
		choice(
			"t3",
			"Der Konsul will losziehen. Was macht der Augur?",
			"~Er beobachtet Vögel und deutet sie.",
			[
				["~Er schließt den Tempel ab.", "Er sucht nach Zeichen der Götter."],
				["~Er kämpft in der Arena.", "Dort kämpfen Gladiatoren."],
			],
			"Ohne günstige Zeichen fing man nichts Wichtiges an.",
		),
		type("t4", "Welches Tier steckt in *auspicium*? (deutsches Wort)", ["Vogel", "der Vogel"], "*Avis* heißt „Vogel“."),
	],
	again: "Opfer noch einmal ansehen",
	jobs: [
		"Erkläre Aufbau und Ablauf eines Opfers. Was macht der Augur?",
		"Vergleiche den römischen Tempel mit einer Kirche, Synagoge oder Moschee.",
	],
	starts: ["Der Altar steht …", "In der *cella* …", "Heute versammeln sich …"],
	card: ["Dō ut dēs.", "Ich gebe, damit du gibst."],
};

const olympians: StudioLesson = {
	id: "l5-olympier",
	topic: "Götter und ihre Zeichen",
	picture: gods,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Blitz", say: "Der höchste Gott: *Iuppiter*. Der Adler ist sein Vogel. Griechisch: Zeus." },
			{ text: "~Dreizack", say: "*Neptūnus*, der Gott des Meeres. Griechisch: Poseidon." },
			{ text: "~Leier", say: "*Apollō*, der Gott der Musik und des Lichts. Griechisch: Apollon." },
			{ text: "~Hammer", say: "*Volcānus*, der Schmied der Götter. Griechisch: Hephaistos." },
		],
	},
	finalLook: "1",
	hook: "Eine Statue ohne Namen. Gib ihr ein Zeichen in die Hand: Wer ist es?",
	found: "Götter erkennst du an ihrem Zeichen. Es heißt Attribut und sagt, wofür die Gottheit zuständig ist.",
	pieces: [
		{
			kind: "text",
			title: "Zwei Namen, eine Gottheit",
			look: "2",
			text: "Die Römer verbanden ihre Götter mit den Göttern vom Olymp. Darum gibt es fast jeden Namen doppelt.",
			chips: [[c("nom", "Neptūnus"), c("plain", "~Poseidon")], [c("nom", "Venus"), c("plain", "~Aphrodite")]],
		},
		{
			kind: "text",
			title: "Die drei vom Kapitol",
			look: "1",
			text: "Im größten Tempel wohnten drei zusammen: Jupiter, seine Frau Juno und Minerva. Man nennt sie Kapitolinische Trias.",
			chips: [[c("nom", "Iuppiter"), c("nom", "Iūnō"), c("nom", "Minerva")]],
		},
		{
			kind: "text",
			title: "Zwei Lieblinge der Römer",
			look: "4",
			text: "Mars galt als Vater von Romulus. Vesta hütete das Herdfeuer. Es durfte in Rom nie ausgehen.",
			chips: [[c("nom", "Mārs"), c("plain", "~Ares")], [c("nom", "Vesta"), c("plain", "~Hestia")]],
		},
	],
	rounds: [
		spot(
			"Im Museum",
			"Die Statuen sind fort, ihre Zeichen sind noch da. Tipp das richtige an.",
			"0",
			[
				["w", ...SIGN_SPOTS[0], "~Hut mit Flügeln", 70],
				["o", ...SIGN_SPOTS[1], "~Eule", 70],
				["b", ...SIGN_SPOTS[2], "~Bogen mit Pfeil", 70],
				["s", ...SIGN_SPOTS[3], "~Lanze", 70],
				["d", ...SIGN_SPOTS[4], "~Taube", 70],
				["c", ...SIGN_SPOTS[5], "~Ähren", 70],
			],
			[
				["~Der schnelle Bote der Götter", "w", "Wer schnell sein muss, hätte gern Flügel."],
				["~Die Göttin der Jagd", "b", "Womit jagt man?"],
				["~Der Gott des Krieges", "s", "Such eine Waffe für die Schlacht."],
				["~Die Göttin der Ernte", "c", "Was wächst auf dem Feld?"],
				["~Die Göttin der Liebe", "d", "Zwei davon sitzen gern zusammen."],
				["~Die Göttin der Klugheit", "o", "Welches Tier gilt als klug?"],
			],
			"Alle sechs Statuen haben ihr Zeichen zurück.",
			signHall,
		),
		place(
			"rows",
			"Griechisch trifft Römisch",
			"Leg den römischen Namen zum griechischen.",
			[
				["z", "Zeus: Himmel und Blitz", "nom"],
				["h", "Hera: Ehe und Familie", "gen"],
				["p", "Poseidon: Meer", "acc"],
				["a", "Ares: Krieg", "verb"],
				["d", "Demeter: Ernte", "abl"],
			],
			[
				["Iuppiter", "z", "Der Gott mit dem Adler."],
				["Iūnō", "h", "Die Frau des höchsten Gottes."],
				["Neptūnus", "p", "Der Gott mit dem Dreizack."],
				["Mārs", "a", "Der Vater des Romulus."],
				["Cerēs", "d", "Denk an Cerealien."],
			],
			"Fünf Götter, zehn Namen.",
		),
		mixer(
			"Götter in unserer Sprache",
			"Welche Gottheit steckt im Wort?",
			null,
			[
				["Im Wort „Vulkan“ steckt", [
					["Volcānus.", "Der Schmied mit dem Feuer.", true],
					["Vesta.", "Sie hütet auch Feuer, aber am Herd."],
				]],
				["Im Wort „März“ steckt", [
					["Mārs.", "Im März begann früher das Jahr und auch die Zeit der Feldzüge.", true],
					["Mercurius.", "Er steckt im französischen Wort für Mittwoch: mercredi."],
				]],
				["Im Wort „Cerealien“ steckt", [
					["Cerēs.", "Die Göttin des Getreides.", true],
					["Venus.", "Sie ist die Göttin der Liebe."],
				]],
				["Im Wort „Juni“ steckt vermutlich", [
					["Iūnō.", "Die Göttin der Ehe.", true],
					["Diāna.", "Sie ist die Göttin der Jagd."],
				]],
			],
			"Die alten Götter leben in unseren Wörtern.",
		),
	],
	tips: [
		"Klugheit und Handwerk. Sie wohnt mit Jupiter und Juno auf dem Kapitol.",
		"Ihr Zeichen ist der Bogen. Der Name beginnt mit D.",
		"Im Französischen heißt der Mittwoch nach ihm: mercredi.",
	],
	slips: [
		"Sie jagt mit Pfeil und Bogen, nicht mit der Eule.",
		"Ihr Vogel ist die Taube.",
	],
	transfer: [
		choice(
			"t1",
			"Eine Münze zeigt eine Frau mit Pfau. Wer ist es?",
			"Iūnō",
			[
				["Cerēs", "Sie trägt Ähren."],
				["Vesta", "Zu ihr gehört das Herdfeuer."],
			],
			"Der Pfau ist das Tier der Juno.",
		),
		type("t2", "Wie heißt Zeus bei den Römern? (deutsch oder lateinisch)", ["Iuppiter", "Jupiter", "Juppiter"], "Der höchste Gott, mit Blitz und Adler."),
		tap("t3", "Tipp die drei Gottheiten vom Kapitol an.", ["Iuppiter", "Mārs", "Iūnō", "Volcānus", "Minerva"], [0, 2, 4], "Jupiter, Juno und Minerva bilden die Trias."),
		choice(
			"t4",
			"Ein Kaufmann will gute Geschäfte machen. Wem opfert er am ehesten?",
			"~dem Gott mit den Flügelschuhen",
			[
				["~dem Gott mit dem Dreizack", "Er ist für das Meer zuständig."],
				["~der Göttin mit dem Bogen", "Sie ist für die Jagd zuständig."],
			],
			"Merkur beschützte auch die Kaufleute.",
		),
	],
	again: "Statuen noch einmal ansehen",
	jobs: [
		"Nenne zu Dreizack, Hammer und Ähren beide Namen der Gottheit und ihr Gebiet.",
		"Wer gehört zur Kapitolinischen Trias? Warum waren Mars und Vesta so wichtig?",
	],
	starts: ["Der Dreizack gehört …", "Griechisch heißt er …", "Mars galt als …"],
	card: ["Iuppiter deōrum rēx est.", "Jupiter ist der König der Götter."],
};

const shadows: StudioLesson = {
	id: "l5-tod-unterwelt",
	topic: "Grab und Unterwelt",
	picture: underworld,
	explore: {
		kind: "beats",
		calls: ["Blumen bringen", "Zum Fluss", "Zum Tor", "Ins Licht"],
		captions: [
			"Ein Grab an der Straße nach Rom. D. M. heißt: den guten Geistern der Toten.",
			"Die Familie bringt Blumen. So wird niemand vergessen.",
			"In der Sage geht die Seele weiter: Charon fährt sie über den Fluss Styx.",
			"Am Tor wacht *Cerberus*, ein Hund mit drei Köpfen.",
			"Wer gut gelebt hat, kommt ins *Ēlysium*: Dort ist es hell und friedlich.",
		],
	},
	finalLook: "4",
	hook: "Was dachten die Römer über den Tod? Begleite eine Seele aus der Sage auf ihrem Weg.",
	found: "Die Gräber waren wirklich da, die Reise ist eine Sage. Beides half, an die Verstorbenen zu denken.",
	pieces: [
		{
			kind: "text",
			title: "Gräber an der Straße",
			look: "0",
			text: "In der Stadt durfte man niemanden bestatten, aus religiösen Gründen und wegen der Sauberkeit. Darum säumen die Gräber Straßen wie die *Via Appia*. Wer den Namen las, hielt die Erinnerung wach.",
			chips: [[c("dat", "Dīs Mānibus", "den Totengeistern")]],
		},
		{
			kind: "text",
			title: "Die Münze",
			look: "2",
			text: "Manche bekamen eine Münze in den Mund gelegt. Damit sollte die Seele den Fährmann bezahlen.",
			chips: [[c("nom", "umbra", "Schatten"), c("nom", "nāvicula", "kleiner Kahn")]],
		},
		{
			kind: "text",
			title: "Zwei Wege",
			look: "4",
			text: "Unten herrschten Pluto und Proserpina. Richter entschieden: Gute kamen ins Elysium, Frevler in den Tartarus.",
		},
	],
	rounds: [
		place(
			"steps",
			"Der Weg der Seele",
			"Ordne die Stationen der Sage.",
			[
				["1", "zuerst", "stem"],
				["2", "dann", "nom"],
				["3", "danach", "acc"],
				["4", "zuletzt", "gen"],
			],
			[
				["Familia sepulcrum ōrnat.", "1", "Die Familie schmückt das Grab, noch auf der Erde."],
				["Umbra ad flūmen venit.", "2", "Der Schatten kommt zum Fluss."],
				["Charōn umbram trāns flūmen portat.", "3", "Der Fährmann bringt sie hinüber."],
				["Iūdicēs dē vītā iūdicant.", "4", "Am Ende urteilen die Richter."],
			],
			"Du kennst den ganzen Weg.",
		),
		place(
			"boxes",
			"Wirklich oder Sage?",
			"Was gab es wirklich, was wurde erzählt?",
			[
				["w", "gab es wirklich", "nom"],
				["s", "gehört zur Sage", "dat"],
			],
			[
				["~Gräber an der Via Appia", "w", "Du kannst sie heute noch besuchen."],
				["~Inschriften mit D. M.", "w", "Viele davon stehen in Museen."],
				["~Münzen in Gräbern", "w", "Forscher haben sie gefunden."],
				["~ein Hund mit drei Köpfen", "s", "So ein Tier gibt es nicht."],
				["~ein Fährmann für Seelen", "s", "Davon erzählen die Dichter."],
				["~drei Richter unter der Erde", "s", "Davon erzählen die Dichter."],
			],
			"Du trennst Funde und Sagen.",
		),
		place(
			"rows",
			"Wer oder was ist das?",
			"Leg den Namen zur Beschreibung.",
			[
				["a", "Fluss in der Unterwelt", "nom"],
				["b", "König der Unterwelt", "verb"],
				["c", "seine Frau", "gen"],
				["d", "heller Ort der Guten", "acc"],
				["e", "Ort der Strafe", "stem"],
			],
			[
				["Styx", "a", "Dort wartet der Kahn."],
				["Plūtō", "b", "Griechisch heißt er Hades."],
				["Prōserpina", "c", "Griechisch heißt sie Persephone."],
				["Ēlysium", "d", "Schau auf das letzte Bild."],
				["Tartarus", "e", "Dorthin kommen die Frevler."],
			],
			"Die Unterwelt hat jetzt Namen.",
		),
	],
	tips: [
		"Wer rudert die Seelen über den Fluss? Der will bezahlt werden.",
		"Er steht im zweiten Bild im Kahn. Der Name beginnt mit Ch.",
		"Er wacht am Tor. Der Name beginnt mit C.",
	],
	slips: [
		"Im Tempel legte man Gaben auf den Altar, nicht in den Mund.",
		"Mit dem Circus hat ein Grab nichts zu tun.",
	],
	transfer: [
		choice(
			"t1",
			"Ein Bauer bei Regensburg findet einen Stein mit „D M“. Was ist es wahrscheinlich?",
			"~ein römischer Grabstein",
			[
				["~ein Meilenstein", "Darauf stünden Entfernungen."],
				["~eine Sonnenuhr", "Darauf stünden Stundenlinien."],
			],
			"*Dīs Mānibus*: Auch bei uns lebten Römer.",
		),
		tap("t2", "Tipp an, wie Charon die Schatten hinüberbringt.", ["Charōn", "animās", "nāviculā suā", "trāns flūmen", "portat."], [2], "*Nāviculā suā*: mit seinem Kahn. Ein Ablativ des Mittels."),
		choice(
			"t3",
			"Warum freuten sich Tote nach römischer Vorstellung über Leser am Grab?",
			"~Wer den Namen las, erinnerte sich an sie.",
			[
				["~Die Leser bezahlten Eintritt.", "Die Gräber standen frei an der Straße."],
				["~Die Leser bewachten das Tor.", "Das Tor bewacht der Hund in der Sage."],
			],
			"Gelesen zu werden hieß: nicht vergessen sein.",
		),
		type("t4", "Wie viele Köpfe hat der Hund am Tor? (lateinisches Zahlwort im Nominativ, Maskulinum)", ["trēs"], "*Trēs*: drei. Im Text steht der Ablativ *tribus*."),
	],
	again: "Stationen noch einmal ansehen",
	jobs: [
		"Übersetze den Text über die Schatten. Warum lagen die Gräber vor der Stadt?",
		"Beschreibe den Weg der Seele. Wie denken wir heute an Verstorbene?",
	],
	starts: ["Zuerst kommt der Schatten …", "Die Gräber lagen …", "Heute bringen wir …"],
	card: ["Umbra ad flūmen venit.", "Der Schatten kommt zum Fluss."],
};

const heroes: StudioLesson = {
	id: "l5-herkules-aeneas",
	topic: "Herkules und Aeneas",
	picture: voyage,
	explore: {
		kind: "slide",
		from: "Troja",
		to: "Latium",
		label: "Reise des Aeneas",
		stops: [
			"Troja brennt. Aeneas flieht mit Vater, Sohn und den Hausgöttern.",
			"Kreta: Hier wollen sie bleiben. Aber die Götter schicken sie weiter.",
			"Sizilien: Hier stirbt der alte Vater Anchises.",
			"Karthago: Königin Dido liebt Aeneas. Trotzdem muss er fort.",
			"Latium: Das Ziel! Hier leben später seine Nachfahren, die Römer.",
		],
		goal: 4,
	},
	finalLook: "4",
	hook: "Troja brennt! Bring das Schiff des Aeneas quer über das Mittelmeer nach Italien.",
	found: "Eine lange Irrfahrt mit einem Ziel. So verbanden die Römer ihre Stadt mit dem berühmten Troja.",
	pieces: [
		{
			kind: "text",
			title: "Aeneas trägt Verantwortung",
			look: "0",
			text: "Er rettet kein Gold, sondern Menschen und Götter. Darum ist er das Vorbild für *pietās*.",
			chips: [[c("nom", "Aenēās"), c("acc", "patrem et fīlium"), c("verb", "servāvit.")]],
		},
		{
			kind: "text",
			title: "Herkules ist stark und zäh",
			look: "h",
			text: "Zwölf schwere Aufgaben musste er lösen. Der Hydra wuchsen für jeden Kopf zwei neue nach. Sein Neffe half ihm mit Feuer.",
			chips: [[c("nom", "Herculēs"), c("verb", "virtūte"), c("verb", "vīcit.")]],
		},
		{
			kind: "text",
			title: "Familie mit einer Göttin",
			look: "4",
			text: "Aeneas war der Sohn der Venus. Die Familie der Julier, auch Caesar, behauptete: Wir stammen von ihm ab.",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Held?",
			"Wer hat was getan?",
			[
				["h", "Herkules", "verb"],
				["a", "Aeneas", "nom"],
			],
			[
				["~kämpft mit dem Löwen von Nemea", "h", "Das war seine erste Aufgabe."],
				["~besiegt die Hydra", "h", "Schau auf das Bild mit den vielen Köpfen."],
				["~holt den Höllenhund herauf", "h", "Dafür braucht man sehr viel Kraft."],
				["~trägt seinen Vater aus der Stadt", "a", "Das war in Troja."],
				["~verlässt Königin Dido", "a", "Das war in Karthago."],
				["~landet in Latium", "a", "Sein Schiff kommt endlich an."],
			],
			"Zwei Helden, zwei Lebensgeschichten.",
		),
		mixer(
			"Übersetze die Heldentaten",
			"Welche Übersetzung stimmt genau?",
			null,
			[
				["*Herculēs leōnem superāvit.*", [
					["~Herkules besiegte den Löwen.", "*Leōnem* ist Akkusativ.", true],
					["~Der Löwe besiegte Herkules.", "*Leōnem* endet auf m: Er wird besiegt."],
				]],
				["*Aenēās ad Ītaliam nāvigāvit.*", [
					["~Aeneas fuhr nach Italien.", "*Ad* mit Akkusativ: wohin?", true],
					["~Aeneas kam aus Italien.", "Das wäre *ex Ītaliā*."],
				]],
				["*Rōmānī Herculem ob virtūtem laudant.*", [
					["~Die Römer loben Herkules wegen seiner Tapferkeit.", "*Ob* heißt „wegen“.", true],
					["~Herkules lobt die tapferen Römer.", "*Herculem* ist Akkusativ, also das Objekt."],
				]],
			],
			"Heldentaten, sauber übersetzt.",
		),
		mark(
			"text",
			"Zwei Vorbilder",
			"Tipp die zwei Stellen an, die *pietās* zeigen: Fürsorge für Familie und Götter.",
			[
				["~Aeneas nimmt den Vater auf die Schultern.", "Fürsorge für die Eltern.", true],
				["~Er sieht das Feuer.", "Sehen allein ist noch keine Fürsorge."],
				["~Er rettet die Bilder der Hausgötter.", "Achtung vor den Göttern.", true],
				["~Ein Sturm treibt die Schiffe ab.", "Das ist ein Unglück, keine Tat."],
				["~Herkules schwingt die Keule.", "Das zeigt Kraft und Mut, also *virtūs*."],
			],
			"Du erkennst den Unterschied zwischen *virtūs* und *pietās*.",
		),
	],
	tips: [
		"Wen trägt er, wen führt er an der Hand? Und welche Götter gehören ins Haus?",
		"*Duodecim labōrēs*: Die Zahl kennst du von der Uhr.",
		"Er hat zwei Namen. Einer beginnt mit A, der andere klingt nach den Juliern.",
	],
	slips: [
		"Karthago erreicht er erst später. Und das Forum gab es noch nicht.",
		"Der Sonnenwagen gehört in eine andere Sage.",
	],
	transfer: [
		choice(
			"t1",
			"Welche Tat zeigt *virtūs*?",
			"~Herkules stellt sich dem Löwen.",
			[
				["~Aeneas nimmt seinen Sohn an die Hand.", "Das zeigt *pietās*."],
				["~Dido lädt Aeneas zum Essen ein.", "Das ist Gastfreundschaft."],
			],
			"*Virtūs* heißt Tapferkeit und Tatkraft.",
		),
		tap("t2", "Tipp an, woher Aeneas den Vater rettete.", ["Aenēās", "ē Trōiā", "patrem", "et fīlium", "servāvit."], [1], "*Ē Trōiā*: aus Troja."),
		choice(
			"t3",
			"Wer ist die Mutter des Aeneas?",
			"Venus",
			[
				["Iūnō", "Juno war im Gegenteil böse auf Aeneas."],
				["Dīdō", "Dido war die Königin von Karthago."],
			],
			"Darum nannten sich die Julier Nachfahren einer Göttin.",
		),
		type("t4", "In welcher Landschaft Italiens landet Aeneas? (ein Name)", ["Latium"], "Von *Latium* kommt das Wort „Latein“."),
	],
	again: "Reise noch einmal ansehen",
	jobs: [
		"Nenne drei Taten des Herkules. Warum war die Flucht aus Troja für die Römer so wichtig?",
		"Übersetze die Sätze über beide Helden. Welcher Wert gehört zu wem?",
	],
	starts: ["Herkules hat …", "Aeneas rettete …", "Die Römer glaubten, …"],
	card: ["Aenēās patrem servāvit.", "Aeneas hat seinen Vater gerettet."],
};

const founding: StudioLesson = {
	id: "l5-romulus-koenige-quellen",
	topic: "Romulus, Remus und Rom",
	picture: twins,
	explore: {
		kind: "beats",
		calls: ["Wer hört sie?", "Jahre später", "Eine Stadt!"],
		captions: [
			"Ein Korb schwimmt auf dem Tiber. Darin liegen Zwillinge: Romulus und Remus.",
			"Eine Wölfin gibt ihnen Milch. Später nimmt ein Hirte sie auf.",
			"Die Brüder sind erwachsen. Wer darf die Stadt gründen? Sie fragen die Vögel.",
			"Romulus baut eine Mauer auf dem Palatin. Die Stadt heißt *Rōma*.",
		],
	},
	finalLook: "3",
	hook: "Zwei Babys in einem Korb auf dem Fluss. Erzähl weiter: Wie wird daraus eine Stadt?",
	found: "So erzählten die Römer den Anfang ihrer Stadt. Das Jahr der Sage ist 753 v. Chr.",
	pieces: [
		{
			kind: "text",
			title: "Ein Streit mit schlimmem Ende",
			look: "2",
			text: "Die Brüder stritten, wer die Stadt gründen darf. Die Vögel sprachen für Romulus. Remus verspottete die Mauer, und Romulus erschlug ihn.",
		},
		{
			kind: "text",
			title: "Sabinerinnen und Könige",
			look: "3",
			text: "Die Römer raubten Frauen der Sabiner. Diese stifteten später Frieden. Sieben Könige herrschten, der letzte wurde 509 v. Chr. vertrieben.",
			chips: [[c("nom", "Rōmulus", "der erste"), c("nom", "Tarquinius Superbus", "der letzte")]],
		},
		{
			kind: "recite",
			title: "Lies laut",
			text: "Lies die Geschichte laut vor. Mach nach jedem Satz eine kleine Pause.",
		},
	],
	rounds: [
		place(
			"steps",
			"Vom Anfang bis zum letzten König",
			"Ordne die Sage.",
			[
				["1", "ganz am Anfang", "stem"],
				["2", "viele Jahre später", "nom"],
				["3", "753 v. Chr.", "verb"],
				["4", "bald danach", "acc"],
				["5", "509 v. Chr.", "abl"],
			],
			[
				["~Aeneas landet in Latium", "1", "Aeneas ist der Vorfahre aller anderen."],
				["~Eine Wölfin rettet Zwillinge", "2", "Die Zwillinge stammen von Aeneas ab."],
				["~Romulus gründet Rom", "3", "Das ist das Jahr der Gründung."],
				["~Die Sabinerinnen stiften Frieden", "4", "Das geschah unter dem ersten König."],
				["~Der siebte König wird vertrieben", "5", "Damit endet die Zeit der Könige."],
			],
			"Die Geschichte Roms von Anfang an.",
		),
		place(
			"boxes",
			"Dichter oder Geschichtsschreiber?",
			"Was passt zu Vergil, was zu Livius?",
			[
				["v", "Vergil", "gen"],
				["l", "Livius", "nom"],
			],
			[
				["~schreibt in Versen", "v", "Er war ein Dichter."],
				["~erzählt von Aeneas", "v", "Sein Werk heißt Aeneis."],
				["Aenēis", "v", "Darin steckt der Name Aeneas."],
				["~schreibt keine Verse", "l", "Er war Geschichtsschreiber."],
				["~erzählt von den Königen", "l", "Er schrieb die Geschichte der Stadt auf."],
				["Ab urbe conditā", "l", "So heißt das Werk: „Seit der Gründung der Stadt“."],
			],
			"Zwei Autoren, zwei Arten zu erzählen.",
		),
		mark(
			"notes",
			"Sage oder Tatsache?",
			"Tipp die drei Hinweise an, dass Romulus zu einer Sage gehört.",
			[
				["~Der Vater der Zwillinge ist ein Gott.", "Götter als Väter gibt es nur in Sagen.", true],
				["~Eine Wölfin säugt Menschenkinder.", "Das ist sehr unwahrscheinlich.", true],
				["~Am Tiber standen früh kleine Hütten.", "Das haben Forscher wirklich gefunden."],
				["~Livius schreibt 700 Jahre später darüber.", "Er war nicht dabei und kannte nur Erzählungen.", true],
				["~Rom liegt am Tiber.", "Das stimmt noch heute."],
			],
			"Du liest eine Sage wie eine Forscherin.",
		),
	],
	tips: [
		"Der eine schrieb die *Aenēis*, der andere *Ab urbe conditā*.",
		"Sein Beiname heißt „der Hochmütige“ und beginnt mit S.",
		"Er schrieb in Versen über Aeneas. Der Name beginnt mit V.",
	],
	slips: [
		"Homer erzählte von Troja, aber auf Griechisch und nicht von Rom.",
		"Die beiden kommen in Sagen vor. Geschrieben haben sie nichts.",
	],
	transfer: [
		choice(
			"t1",
			"*Lupa Rōmulum et Remum servāvit.* Wer hat wen gerettet?",
			"~Die Wölfin die Zwillinge",
			[
				["~Die Zwillinge die Wölfin", "*Lupa* ist Nominativ."],
				["~Der Hirte die Wölfin", "Ein Hirte kommt in diesem Satz nicht vor."],
			],
			"*Rōmulum et Remum* ist Akkusativ.",
		),
		type("t2", "In welchem Jahr v. Chr. wurde Rom nach der Sage gegründet? (Zahl)", ["753"], "„Sieben-fünf-drei: Rom schlüpft aus dem Ei.“"),
		tap("t3", "Tipp den Infinitiv an.", ["Rōmulus", "urbem", "condere", "volēbat."], [2], "*Condere* heißt „gründen“."),
		choice(
			"t4",
			"Warum glauben wir Livius nicht alles?",
			"~Er lebte Jahrhunderte nach Romulus.",
			[
				["~Er schrieb auf Griechisch.", "Livius schrieb auf Latein."],
				["~Er war der letzte König.", "Er war Geschichtsschreiber."],
			],
			"Aus so alter Zeit gab es kaum Aufzeichnungen.",
		),
	],
	again: "Bilder noch einmal ansehen",
	jobs: [
		"Ordne die vier Stationen vom ältesten zum jüngsten Ereignis, mit je einem Stichwort.",
		"Vergleiche Vergil und Livius. Woran merkst du, dass es Sagen sind?",
	],
	starts: ["Zuerst landet …", "Vergil war …", "Es ist eine Sage, weil …"],
	card: ["Lupa eōs servāvit.", "Eine Wölfin hat sie gerettet."],
};

export const CAPITOL: StudioLesson[] = [worship, olympians, shadows, heroes, founding];
