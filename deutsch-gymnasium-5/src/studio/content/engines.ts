// The three lessons whose pictures have an engine of their own: the melody,
// the torch and the sentence train.
import type { StudioLesson, Wagon } from "../types";
import { c } from "./make";

/* ---------- Eine Fabel hörend verstehen ---------- */
export const listening: StudioLesson = {
	id: "d5-fabelhoeren",
	scene: "rain",
	again: "Noch einmal hören oder nachlesen",
	headline: "Kleiner Käfer, großes Blatt",
	hook: "Lass es stärker regnen. Was macht die Maus dann wohl?",
	found:
		"Du hast eine Vermutung. Beim Hören findest du heraus, ob sie stimmt. So hörst du gleich viel genauer zu.",
	pieces: [
		{
			kind: "listen",
			picture: false,
			title: "Erstes Hören: Wer und was?",
			text: "Achte auf die Figuren und auf ihr Problem. Ein Bild gibt es noch nicht.",
		},
		{
			kind: "listen",
			picture: true,
			title: "Zweites Hören: Was verändert sich?",
			text: "Jetzt spielt das Bild mit. Achte auf die entscheidende Handlung und den Ausgang.",
		},
		{
			kind: "text",
			title: "Nur Stichwörter",
			text: "Schreib keine ganzen Sätze mit. Ein Stichwort reicht, damit du dich erinnerst.",
			chips: [
				[c("plain", "Eine Maus suchte Schutz vor dem Regen.", "gehört")],
				[c("start", "Maus: Schutz vor Regen", "notiert")],
			],
		},
		{
			kind: "text",
			title: "Mit eigenen Worten",
			text: "Sag, was geschieht. Du musst nicht jeden Satz wiederholen. Fehlt dir etwas, dann frag genau nach.",
			chips: [
				[
					c(
						"middle",
						"Warum wollte die Maus zuerst nicht unter das Blatt?",
						"genaue Nachfrage",
					),
				],
			],
		},
		{
			kind: "text",
			title: "Dein Urteil",
			text: "Erzähl erst, was geschieht. Dann urteile und begründe es mit einer Handlung, die du gehört hast.",
			chips: [
				[c("subject", "Die Maus handelt am Ende rücksichtsvoll,", "Urteil")],
				[c("fact", "weil sie dem Käfer Platz macht.", "Beleg")],
			],
		},
	],
	rounds: [
		{
			kind: "place",
			layout: "boxes",
			title: "Stichwörter ordnen",
			prompt:
				"Zieh jedes Stichwort zum richtigen Teil der Geschichte. Du kannst auch erst das Stichwort und dann den Teil antippen.",
			zones: [
				{ id: "problem", label: "Problem", role: "start" },
				{ id: "action", label: "Handlung", role: "middle" },
				{ id: "ending", label: "Ausgang", role: "end" },
			],
			cards: [
				{
					id: "thanks",
					text: "Maus bedankt sich",
					zone: "ending",
					hint: "Wofür bedankt sich die Maus? Das muss vorher schon passiert sein.",
				},
				{
					id: "shelter",
					text: "Maus sucht Schutz",
					zone: "problem",
					hint: "Damit fängt alles an: Die Maus hat eine Schwierigkeit.",
				},
				{
					id: "offer",
					text: "Käfer bietet Platz an",
					zone: "action",
					hint: "Hier tut jemand etwas, damit das Problem kleiner wird.",
				},
				{
					id: "dry",
					text: "beide bleiben trocken",
					zone: "ending",
					hint: "Das Problem ist gelöst. Zu welchem Teil gehört das?",
				},
				{
					id: "refuse",
					text: "Maus lehnt zuerst ab",
					zone: "action",
					hint: "Das passiert nach dem Angebot und vor der Lösung.",
				},
				{
					id: "heavier",
					text: "Regen wird stärker",
					zone: "action",
					hint: "Das bringt die Maus dazu, sich anders zu entscheiden. Es liegt also in der Mitte.",
				},
			],
			done: "Problem, Handlung, Ausgang: Mit diesen drei Teilen kannst du jede kurze Geschichte nacherzählen.",
		},
		{
			kind: "mark",
			layout: "notes",
			title: "Emres Notizzettel prüfen",
			prompt:
				"Emre hat nicht gut zugehört. Zwei Stichwörter stimmen nicht. Tippe sie an.",
			need: 2,
			segments: [
				{
					text: "Maus: sucht Schutz",
					target: false,
					hint: "Das stimmt. Die Maus sucht Schutz vor dem Regen.",
				},
				{
					text: "Käfer: baut ein Haus",
					target: true,
					hint: "Genau. Der Käfer baut nichts, er bietet einen Platz unter dem Blatt an.",
				},
				{
					text: "Maus: „viel zu klein“",
					target: false,
					hint: "Das stimmt. So spricht die Maus über den Käfer.",
				},
				{
					text: "Maus: rückt zur Seite",
					target: false,
					hint: "Das stimmt. Am Ende macht die Maus dem Käfer Platz.",
				},
				{
					text: "Käfer: will Geld dafür",
					target: true,
					hint: "Genau. Von Geld ist in der Geschichte keine Rede.",
				},
			],
			done: "Gut geprüft. In eine Nacherzählung gehört nur, was wirklich vorkam.",
		},
		{
			kind: "mixer",
			scene: "none",
			title: "Eigene Worte finden",
			prompt:
				"Wähle jeweils den Satz, der stimmt und nicht abgeschrieben ist.",
			lines: [
				{
					before: "",
					after: "",
					options: [
						{
							text: "Eine Maus suchte Schutz vor dem Regen.",
							strong: false,
							hint: "Das ist Wort für Wort aus dem Hörtext. Sag es anders.",
						},
						{
							text: "Eine Maus braucht einen trockenen Platz.",
							strong: true,
							hint: "Das sind eigene Worte, und das Problem ist klar.",
						},
						{
							text: "Eine Maus will im Regen baden.",
							strong: false,
							hint: "Das kam nicht vor. Die Maus wollte weg vom Regen.",
						},
					],
				},
				{
					before: "",
					after: "",
					options: [
						{
							text: "Der Käfer schickt die Maus weg.",
							strong: false,
							hint: "Umgekehrt: Der Käfer bietet Platz an.",
						},
						{
							text: "„Du bist viel zu klein, um mir zu helfen.“",
							strong: false,
							hint: "Das ist abgeschrieben. Was denkt die Maus über den Käfer?",
						},
						{
							text: "Die Maus traut dem Käfer nichts zu.",
							strong: true,
							hint: "Genau das meint die Maus, und du sagst es selbst.",
						},
					],
				},
				{
					before: "",
					after: "",
					options: [
						{
							text: "Beide sitzen geschützt da, und die Maus ist dankbar.",
							strong: true,
							hint: "Der Ausgang ist vollständig: Lösung und Veränderung.",
						},
						{
							text: "Am Ende bleibt die Maus im Regen.",
							strong: false,
							hint: "Hör den Schluss noch einmal. Die Maus kriecht doch unter das Blatt.",
						},
						{
							text: "Das Blatt hielt beide trocken.",
							strong: false,
							hint: "Das ist Wort für Wort aus dem Hörtext. Sag es anders.",
						},
					],
				},
			],
			done: "Drei Sätze, und die Geschichte ist erzählt. In deinen eigenen Worten!",
		},
	],
	tips: [
		"Frag dich: Wer ist dabei, was passiert, und wie geht es aus?",
		"Was ist groß genug, um beide trocken zu halten?",
		"Vergleiche, was die Maus am Anfang sagt und was sie am Ende tut.",
	],
	slips: [
		"Den genauen Wortlaut merkt sich kaum jemand. Knapp heißt: nur das Wichtigste.",
		"Dein Urteil kommt danach. Zuerst muss man wissen, was geschieht.",
	],
	jobs: [
		"Erzähl die Fabel in drei Sätzen nach.",
		"Widersprich mit zwei Hinweisen aus der Fabel und urteile über die Maus.",
	],
	starts: ["Die Maus braucht Schutz, weil …", "Der Käfer bietet …", "Am Ende …"],
	practice: {
		1: [
			{
				kind: "choice",
				id: "question",
				question: "Welche Nachfrage klärt, warum die Maus ihre Meinung ändert?",
				answer: "Was geschah, als der Regen stärker wurde?",
				wrong: ["Welche Farbe hatte das Blatt?", "Wie heißt der Käfer?"],
				explain:
					"Der stärkere Regen ist der Wendepunkt. Farbe und Name kommen in der Geschichte gar nicht vor.",
				tip: "Eine gute Nachfrage trifft die Stelle, an der sich etwas ändert.",
			},
		],
		2: [
			{
				kind: "choice",
				id: "order",
				question:
					"Ein Kind erzählt: „Die Maus sagt danke, dann trifft sie den Käfer, dann fängt es an zu regnen.“ Was stimmt nicht?",
				answer: "die Reihenfolge",
				wrong: ["die Figuren", "der Ort"],
				explain:
					"Zuerst regnet es, dann bietet der Käfer Platz an, und erst am Ende bedankt sich die Maus.",
			},
			{
				kind: "tap",
				id: "turn",
				question: "An welcher Stelle ändert die Maus ihr Verhalten?",
				segments: [
					"Ein Käfer bot ihr Platz an.",
					"„Du bist viel zu klein“, sagte die Maus.",
					"Als der Regen stärker wurde, kroch sie doch zu ihm.",
					"Das Blatt hielt beide trocken.",
				],
				answers: [2],
				explain: "Das Wort „doch“ zeigt es: Die Maus entscheidet sich um.",
			},
			{
				kind: "choice",
				id: "ending",
				question: "Welcher Satz nennt den Ausgang, ohne etwas zu erfinden?",
				answer:
					"Beide bleiben unter dem Blatt trocken, und die Maus macht dem Käfer Platz.",
				wrong: [
					"Die Maus und der Käfer ziehen zusammen in ein Haus.",
					"Der Käfer fliegt beleidigt davon.",
				],
				explain:
					"Ein gemeinsames Haus und ein beleidigter Käfer kommen im Hörtext nicht vor.",
			},
			{
				kind: "choice",
				id: "moral",
				question: "Welche Situation aus dem Alltag passt zur Lehre der Fabel?",
				answer: "Ein jüngeres Kind zeigt dir, wie eine Aufgabe geht.",
				wrong: [
					"Du kaufst dir einen neuen Regenschirm.",
					"Du siehst im Wald ein großes Tier.",
				],
				explain:
					"Die Fabel zeigt: Auch jemand Kleines kann dir helfen. Um Regen oder Größe allein geht es nicht.",
			},
		],
	},
};

/* ---------- Figuren und ihre Entscheidungen verstehen ---------- */
export const characters: StudioLesson = {
	id: "d5-figuren",
	scene: "melody",
	again: "Die ganze Geschichte lesen",
	headline: "Duett am Rand des Pausenhofs",
	hook: "Leila probt für das Schulfest. Lass sie anfangen und schau, was passiert.",
	found:
		"Dass Jona weitersummt, steht in der Geschichte. Warum Jona das tut, steht dort nicht. Das kannst du nur vermuten.",
	pieces: [
		{
			kind: "text",
			title: "Drei Fragen an eine Figur",
			text: "Mit diesen Fragen lernst du jede Figur kennen.",
			chips: [
				[
					c("fact", "Was tut sie?"),
					c("guess", "Was will sie?"),
					c("middle", "Was hindert sie?"),
				],
			],
		},
		{
			kind: "text",
			title: "Beobachtung",
			text: "Eine Beobachtung steht im Text. Du kannst mit dem Finger darauf zeigen.",
			chips: [[c("fact", "Nuri drehte das Blatt um.", "steht im Text")]],
		},
		{
			kind: "text",
			title: "Vermutung mit Beleg",
			text: "Eine Vermutung erklärt, warum jemand etwas tut. Sie braucht einen Beleg aus dem Text.",
			chips: [
				[c("guess", "Nuri hat vielleicht Angst vor Ärger.", "Vermutung")],
				[c("fact", "Das Plakat hat einen Riss.", "Beleg")],
			],
		},
		{
			kind: "text",
			title: "Der Ort hilft mit",
			text: "Der Ort kann erklären, warum sich eine Figur so verhält. Wo es laut ist, probt man lieber am Rand.",
			chips: [[c("place", "am Rand des lauten Pausenhofs", "Ort")]],
		},
	],
	rounds: [
		{
			kind: "mark",
			layout: "text",
			title: "Handlungen finden",
			prompt:
				"Tippe drei Stellen an, an denen Leila oder Jona etwas tut. Nicht jede Stelle passt.",
			need: 3,
			segments: [
				{
					text: "Beim Schulfest",
					target: false,
					hint: "Das sagt dir, zu welchem Anlass die Szene spielt.",
				},
				{
					text: "probte Leila",
					target: true,
					hint: "Ja, Leila tut etwas: Sie probt.",
				},
				{
					text: "am Rand des lauten Pausenhofs",
					target: false,
					hint: "Das ist der Ort. Gesucht ist, was jemand tut.",
				},
				{
					text: "ein Lied, das ihr Großvater ihr beigebracht hatte.",
					target: false,
					hint: "Das geschah schon früher. Such, was jetzt passiert.",
				},
				{
					text: "Als sie mitten in der Melodie stockte,",
					target: true,
					hint: "Ja, hier hört Leila plötzlich auf zu singen.",
				},
				{
					text: "summte Jona von der Bank aus weiter.",
					target: true,
					hint: "Ja, das ist Jonas Handlung.",
				},
				{
					text: "Leila rückte zur Seite",
					target: true,
					hint: "Ja, Leila macht Platz.",
				},
				{
					text: "und lud Jona ein, mit auf die Bühne zu kommen.",
					target: true,
					hint: "Ja, Leila lädt Jona ein.",
				},
			],
			done: "Das alles steht im Text. Solche Stellen sind deine Belege.",
		},
		{
			kind: "place",
			layout: "boxes",
			title: "Belege zuordnen",
			prompt: "Welche Handlung stützt welche Vermutung? Zieh den Beleg dorthin.",
			zones: [
				{
					id: "unsure",
					label: "Leila ist vielleicht unsicher.",
					role: "guess",
				},
				{
					id: "help",
					label: "Jona möchte vermutlich helfen.",
					role: "guess",
				},
				{
					id: "trust",
					label: "Leila will wohl mit Jona auftreten.",
					role: "guess",
				},
			],
			cards: [
				{
					id: "invite",
					text: "Leila lädt Jona auf die Bühne ein.",
					zone: "trust",
					hint: "Wen holt Leila zu sich? Such die Vermutung über beide zusammen.",
				},
				{
					id: "stop",
					text: "Leila stockt mitten in der Melodie.",
					zone: "unsure",
					hint: "Hier geht es darum, wie es Leila beim Singen geht.",
				},
				{
					id: "hum",
					text: "Jona summt weiter.",
					zone: "help",
					hint: "Das tut Jona. Welche Vermutung handelt nur von Jona?",
				},
			],
			done: "Jede Vermutung hat jetzt einen Beleg. So überzeugst du auch andere.",
		},
		{
			kind: "place",
			layout: "boxes",
			title: "Text oder Vermutung?",
			prompt: "Sortiere: Was steht im Text, was hat jemand nur vermutet?",
			zones: [
				{ id: "fact", label: "Steht im Text", role: "fact" },
				{ id: "guess", label: "Ist eine Vermutung", role: "guess" },
			],
			cards: [
				{
					id: "nervous",
					text: "Leila ist aufgeregt.",
					zone: "guess",
					hint: "Such im Text nach „aufgeregt“. Findest du es?",
				},
				{
					id: "edge",
					text: "Leila probt am Rand des Pausenhofs.",
					zone: "fact",
					hint: "Schau an den Anfang der Geschichte.",
				},
				{
					id: "grandfather",
					text: "Der Großvater hat Leila das Lied beigebracht.",
					zone: "fact",
					hint: "Lies noch einmal nach, woher Leila das Lied kennt.",
				},
				{
					id: "always",
					text: "Jona wollte schon immer auftreten.",
					zone: "guess",
					hint: "Das könnte sein. Aber steht es auch da?",
				},
				{
					id: "bench",
					text: "Jona summt von der Bank aus.",
					zone: "fact",
					hint: "Diese Stelle hast du vorhin markiert.",
				},
				{
					id: "courage",
					text: "Jona will Leila Mut machen.",
					zone: "guess",
					hint: "Das ist ein möglicher Grund. Der Text nennt ihn nicht.",
				},
			],
			done: "Du trennst sicher, was erzählt wird und was du dir dazu denkst.",
		},
	],
	tips: [
		"„Ausdrücklich“ heißt: Du kannst auf die Wörter im Text zeigen.",
		"Was muss passieren, damit Jona überhaupt weitersummen kann?",
		"Leila macht Platz und lädt Jona ein. Was sagt das über die beiden?",
	],
	slips: [
		"Vorführen? Das steht nirgends, es passt auch nicht zum Summen.",
		"Vom Komponieren steht nichts im Satz.",
	],
	jobs: [
		"Wo sind die beiden? Und warum hilft Jona wohl?",
		"Stell die Einladung als Standbild dar und vergleiche mit deinem Alltag.",
	],
	starts: ["Die Szene spielt …", "Jona summt vielleicht, weil …"],
	practice: {
		1: [
			{
				kind: "choice",
				id: "guess",
				question: "Welcher Satz ist eine Vermutung?",
				answer: "Jona möchte Leila wohl Mut machen.",
				wrong: ["Jona summt weiter.", "Leila probt ein Lied."],
				explain:
					"Wörter wie „wohl“ oder „vielleicht“ zeigen: Das ist eine Vermutung.",
				tip: "Achte auf kleine Wörter, die unsicher klingen.",
			},
		],
		2: [
			{
				kind: "choice",
				id: "evidence",
				question: "Du vermutest: Leila teilt gern. Welcher Beleg passt?",
				answer: "Leila rückt zur Seite und lädt Jona ein.",
				wrong: [
					"Leila probt am Rand des Pausenhofs.",
					"Der Großvater hat ihr das Lied beigebracht.",
				],
				explain:
					"Leila gibt einen Teil der Bühne ab. Die beiden anderen Sätze sagen nichts über das Teilen.",
			},
			{
				kind: "choice",
				id: "because",
				question: "Welcher Satz verbindet eine Vermutung mit einem Beleg?",
				answer:
					"Vielleicht will Jona helfen, denn Jona summt weiter, als Leila stockt.",
				wrong: [
					"Jona will helfen, das ist einfach so.",
					"Jona summt, und der Pausenhof ist laut.",
				],
				explain:
					"„Vielleicht“ kennzeichnet die Vermutung, und nach „denn“ folgt der Beleg.",
			},
			{
				kind: "choice",
				id: "place",
				question: "Warum probt Leila wohl gerade am Rand des Pausenhofs?",
				answer: "Dort ist es vermutlich ruhiger als mitten im Lärm.",
				wrong: [
					"Dort wartet ihr Großvater auf sie.",
					"Dort findet gerade Unterricht statt.",
				],
				explain:
					"Der Text nennt den Pausenhof laut. Vom Großvater oder vom Unterricht an diesem Ort steht nichts da.",
			},
			{
				kind: "tap",
				id: "nuri",
				question: "Tippe auf den Satz, der etwas vermutet.",
				segments: [
					"Nuri las die Nachricht.",
					"Nuri legte das Handy weg.",
					"Vielleicht war Nuri enttäuscht.",
					"Nuri starrte aus dem Fenster.",
				],
				answers: [2],
				explain:
					"Die anderen drei Sätze erzählen, was Nuri tut. Die Enttäuschung ist eine Deutung.",
			},
		],
	},
};

/* ---------- Ein Erlebnis spannend erzählen ---------- */
export const story: StudioLesson = {
	id: "d5-erzaehlen",
	scene: "torch",
	again: "Den Erzählplan ansehen",
	headline: "Das Klirren in der Aula",
	hook: "Es ist dunkel in der Aula. Beweg die Taschenlampe und tippe an, was du entdeckst.",
	found:
		"Wann, wo, warum und was: Mit vier Funden steht der Anfang deiner Geschichte. Und irgendetwas ist hinter dem Vorhang.",
	pieces: [
		{
			kind: "text",
			title: "Der Anfang",
			text: "Führe knapp ein. Wer liest, will schnell wissen, worum es geht.",
			chips: [
				[
					c("subject", "Sami", "Wer?"),
					c("time", "nach dem Unterricht", "Wann?"),
					c("place", "in der Aula", "Wo?"),
					c("start", "will die Jacke holen", "Was zu Beginn?"),
				],
			],
		},
		{
			kind: "text",
			title: "Die Spannung steigt",
			text: "Dann verändert ein Ereignis alles. Im Hauptteil steigt die Spannung bis zur entscheidenden Stelle.",
			chips: [
				[
					c("start", "Etwas klirrt."),
					c("middle", "Der Vorhang zuckt."),
					c("verb", "Sami greift danach …"),
				],
			],
		},
		{
			kind: "text",
			title: "Der Ausgang",
			text: "Zeig am Ende, wie es weitergeht und wie sich alles auflöst.",
			chips: [[c("end", "Es war nur die Hausmeisterin, die ihren Schlüsselbund suchte.")]],
		},
		{
			kind: "text",
			title: "Man muss es hören und sehen",
			text: "Treffende Verben, Sinneseindrücke und wörtliche Rede machen die Szene lebendig.",
			chips: [
				[
					c("verb", "Unter der Bank zitterte etwas.", "treffendes Verb"),
					c("guess", "„Keine Angst“, flüsterte Elif.", "wörtliche Rede"),
				],
			],
		},
		{
			kind: "text",
			title: "Eine Zeitform",
			text: "Bleib beim Erzählen in einer Zeitform. Meist ist das das Präteritum.",
			chips: [[c("verb", "holte"), c("verb", "klirrte"), c("verb", "zuckte")]],
		},
	],
	rounds: [
		{
			kind: "place",
			layout: "arc",
			title: "Spannungsbogen bauen",
			prompt: "Bring die Sätze in die richtige Reihenfolge auf dem Bogen.",
			zones: [
				{ id: "1", label: "1", role: "start" },
				{ id: "2", label: "2", role: "middle" },
				{ id: "3", label: "3", role: "middle" },
				{ id: "4", label: "4", role: "verb" },
				{ id: "5", label: "5", role: "end" },
			],
			cards: [
				{
					id: "curtain",
					text: "Dann zuckt auch noch der Vorhang.",
					zone: "3",
					hint: "„Auch noch“ heißt: Davor ist schon etwas Seltsames passiert.",
				},
				{
					id: "end",
					text: "Die Hausmeisterin freut sich über ihren Schlüsselbund.",
					zone: "5",
					hint: "Damit ist alles aufgelöst.",
				},
				{
					id: "start",
					text: "Sami holt nach dem Unterricht die Jacke aus der Aula.",
					zone: "1",
					hint: "Hier erfährst du Wer, Wann und Wo.",
				},
				{
					id: "peak",
					text: "Sami streckt die Hand nach dem Vorhang aus und zögert.",
					zone: "4",
					hint: "Hier ist es am spannendsten. Wo ist der Bogen am höchsten?",
				},
				{
					id: "clink",
					text: "Hinter der Bühne klirrt etwas.",
					zone: "2",
					hint: "Das ist das erste seltsame Zeichen nach dem Anfang.",
				},
			],
			done: "Die Spannung steigt bis zu Nummer 4 und löst sich dann auf.",
		},
		{
			kind: "mixer",
			scene: "torch",
			title: "Wörter mit Wirkung",
			prompt: "Such für jede Lücke das Wort, bei dem es spannend wird. Schau auf das Bild.",
			lines: [
				{
					before: "Sami",
					after: "durch die dunkle Aula.",
					options: [
						{
							text: "ging",
							strong: false,
							hint: "„Ging“ stimmt, aber man sieht nichts Besonderes vor sich.",
						},
						{
							text: "schlich",
							strong: true,
							hint: "„Schlich“ klingt leise und vorsichtig. Man hält den Atem an.",
						},
						{
							text: "hüpfte",
							strong: false,
							hint: "„Hüpfte“ klingt fröhlich. Das nimmt die Spannung weg.",
						},
					],
				},
				{
					before: "Hinter der Bühne",
					after: "",
					options: [
						{
							text: "klirrte Metall.",
							strong: true,
							hint: "Dieses Geräusch kann man hören.",
						},
						{
							text: "war etwas.",
							strong: false,
							hint: "Was war da? So kann sich niemand das Geräusch vorstellen.",
						},
						{
							text: "gab es ein Geräusch.",
							strong: false,
							hint: "Welches Geräusch? Ein genaues Verb hilft.",
						},
					],
				},
				{
					before: "Plötzlich",
					after: "der Vorhang.",
					options: [
						{
							text: "hing",
							strong: false,
							hint: "Ein Vorhang hängt immer. Da passiert nichts.",
						},
						{
							text: "bewegte sich",
							strong: false,
							hint: "Das stimmt, aber es geht genauer: schnell und kurz.",
						},
						{
							text: "zuckte",
							strong: true,
							hint: "„Zuckte“ ist schnell und unheimlich.",
						},
					],
				},
			],
			done: "Drei treffende Verben, und die Aula wird unheimlich.",
		},
		{
			kind: "place",
			layout: "boxes",
			title: "Mit allen Sinnen",
			prompt: "Welcher Sinn ist gemeint? Zieh jeden Satz zum richtigen Sinn.",
			zones: [
				{ id: "hear", label: "hören", role: "time" },
				{ id: "see", label: "sehen", role: "place" },
				{ id: "feel", label: "fühlen", role: "verb" },
			],
			cards: [
				{
					id: "heart",
					text: "Samis Herz pochte wild.",
					zone: "feel",
					hint: "Das merkt Sami im eigenen Körper.",
				},
				{
					id: "boards",
					text: "Die Bretter knarrten.",
					zone: "hear",
					hint: "Knarren ist ein Geräusch.",
				},
				{
					id: "light",
					text: "Ein Lichtstreifen fiel auf den Boden.",
					zone: "see",
					hint: "Licht nimmst du mit den Augen wahr.",
				},
				{
					id: "cold",
					text: "Samis Finger wurden eiskalt.",
					zone: "feel",
					hint: "Kälte spürst du auf der Haut.",
				},
				{
					id: "metal",
					text: "Metall klirrte leise.",
					zone: "hear",
					hint: "Klirren ist ein Geräusch.",
				},
				{
					id: "shadow",
					text: "Ein Schatten huschte vorbei.",
					zone: "see",
					hint: "Einen Schatten nimmst du mit den Augen wahr.",
				},
			],
			done: "Ein oder zwei Sinneseindrücke reichen, und man ist mitten in der Szene.",
		},
	],
	tips: [
		"Was muss man am Anfang wissen, um die Geschichte zu verstehen?",
		"Bei welchem Satz hast du sofort ein Geräusch im Ohr?",
		"Am Ende muss klar sein, was es mit dem Geräusch auf sich hatte.",
	],
	slips: [
		"Damit verrätst du schon das Ende.",
		"Eine Lehre braucht die Fabel. Hier zählt der Anfang.",
	],
	jobs: [
		"Schreib den Anfang und einen spannenden Satz zum Vorhang.",
		"Schreib die ganze Geschichte. Lass uns zappeln.",
	],
	starts: ["An einem Abend …", "Plötzlich bewegte sich …"],
	practice: {
		1: [
			{
				kind: "choice",
				id: "tense",
				question:
					"Welches Verb passt in die Lücke? „Sami öffnete die Tür. Dann ___ er in die dunkle Aula.“",
				answer: "schlich",
				wrong: ["schleicht", "wird schleichen"],
				explain:
					"„Öffnete“ steht im Präteritum. Also bleibt auch „schlich“ im Präteritum.",
				tip: "In welcher Zeitform steht „öffnete“?",
			},
		],
		2: [
			{
				kind: "choice",
				id: "delay",
				question: "Welche Stelle zögert den spannendsten Moment hinaus?",
				answer:
					"Sami streckte die Hand aus. Er zögerte. Dann zog er langsam den Vorhang zur Seite.",
				wrong: [
					"Sami zog den Vorhang weg, und alles war gut.",
					"Es war ein ganz normaler Nachmittag in der Schule.",
				],
				explain:
					"Mehrere kleine Schritte und das Zögern lassen die Leserinnen und Leser warten.",
			},
			{
				kind: "choice",
				id: "speech",
				question: "Wo sind die Zeichen der wörtlichen Rede richtig gesetzt?",
				answer: "„Wer ist da?“, rief Sami.",
				wrong: ["„Wer ist da“, rief Sami?", "Wer ist da?, „rief Sami.“"],
				explain:
					"Das Fragezeichen gehört zur Frage in die Anführungszeichen. Danach folgt ein Komma.",
			},
			{
				kind: "choice",
				id: "close",
				question: "Welcher Satz löst die Geschichte auf?",
				answer:
					"Die Hausmeisterin bedankte sich, und Sami nahm endlich seine Jacke mit.",
				wrong: [
					"Nach dem Unterricht ging Sami in die Aula.",
					"Hinter dem Vorhang klirrte es noch einmal.",
				],
				explain:
					"Alles ist geklärt, und Sami hat die Jacke. Der Weg in die Aula gehört an den Anfang, neues Klirren würde nur neue Spannung aufbauen.",
			},
			{
				kind: "choice",
				id: "show",
				question:
					"Welcher Satz zeigt Samis Angst, ohne das Wort „Angst“ zu benutzen?",
				answer: "Sami hielt die Luft an und rührte sich nicht.",
				wrong: ["Sami hatte große Angst.", "Sami mochte die Aula sehr."],
				explain:
					"Man sieht, was Sami tut, und spürt die Angst selbst. Das wirkt stärker als das Wort.",
			},
		],
	},
};

/* ---------- Satzglieder finden und verschieben ---------- */
export const DISCOVERY_TRAIN: Wagon[] = [
	{ id: "time", role: "time", start: "Am Morgen", mid: "am Morgen" },
	{ id: "subject", role: "subject", start: "Nele", mid: "Nele" },
	{ id: "verb", role: "verb", start: "Gibt", mid: "gibt" },
	{ id: "dative", role: "dative", start: "Dem Hund", mid: "dem Hund" },
	{ id: "accusative", role: "accusative", start: "Einen Napf", mid: "einen Napf" },
];
const LONG_TRAIN: Wagon[] = [
	...DISCOVERY_TRAIN,
	{ id: "place", role: "place", start: "Im Hof", mid: "im Hof" },
];
export const sentenceParts: StudioLesson = {
	id: "d5-satzglieder",
	scene: "train",
	again: "Die Sätze ansehen",
	headline: "Satzzug fährt pünktlich ab",
	hook: "Der Satzzug steht. Das Signal zeigt Rot. Bring die Wagen in Ordnung und drück auf Abfahrt!",
	found:
		"Im Aussagesatz steht das gebeugte Verb an zweiter Stelle. Davor passt genau ein Satzglied, egal wie lang es ist.",
	pieces: [
		{
			kind: "text",
			title: "Umstellprobe",
			text: "Was beim Verschieben zusammenbleibt, ist ein Satzglied. Nur das gebeugte Verb behält seinen Platz.",
			chips: [
				[
					c("subject", "Nele"),
					c("verb", "füttert"),
					c("time", "am frühen Morgen"),
					c("accusative", "den Hund."),
				],
				[
					c("time", "Am frühen Morgen"),
					c("verb", "füttert"),
					c("subject", "Nele"),
					c("accusative", "den Hund."),
				],
			],
		},
		{
			kind: "text",
			title: "Ersatzprobe",
			text: "Ein ganzes Satzglied kannst du durch ein kurzes Wort ersetzen.",
			chips: [
				[
					c("time", "Am frühen Morgen"),
					c("verb", "füttert"),
					c("subject", "Nele"),
					c("accusative", "den Hund."),
				],
				[
					c("time", "Heute"),
					c("verb", "füttert"),
					c("subject", "Nele"),
					c("accusative", "ihn."),
				],
			],
		},
		{
			kind: "text",
			title: "Subjekt und Prädikat",
			text: "Das Subjekt findest du mit „Wer oder was?“. Zum Prädikat gehören das gebeugte Verb und alle weiteren Verbteile.",
			chips: [
				[
					c("time", "Am Abend"),
					c("verb", "hat", "Prädikat"),
					c("subject", "sie", "Wer?"),
					c("accusative", "das Tor"),
					c("verb", "abgeschlossen.", "Prädikat"),
				],
			],
		},
		{
			kind: "text",
			title: "Zwei Objekte",
			text: "Nach dem Dativobjekt fragst du mit „Wem?“, nach dem Akkusativobjekt mit „Wen oder was?“.",
			chips: [
				[
					c("subject", "Nele"),
					c("verb", "gibt"),
					c("dative", "dem Hund", "Wem?"),
					c("accusative", "einen Napf.", "Was?"),
				],
			],
		},
		{
			kind: "text",
			title: "Zeit und Ort",
			text: "Angaben der Zeit heißen Temporaladverbiale, Angaben des Ortes Lokaladverbiale.",
			chips: [
				[
					c("time", "Am Morgen", "Wann?"),
					c("verb", "füttert"),
					c("subject", "Nele"),
					c("place", "im Hof", "Wo?"),
					c("accusative", "den Hund."),
				],
			],
		},
		{
			kind: "text",
			title: "Was muss, was kann?",
			text: "Subjekt und Prädikat braucht dein Aussagesatz immer. Angaben zu Zeit und Ort machen ihn genauer.",
			chips: [
				[
					c("subject", "Nele", "Subjekt"),
					c("verb", "füttert", "Prädikat"),
					c("accusative", "den Hund."),
				],
				[
					c("subject", "Nele"),
					c("verb", "füttert"),
					c("time", "am Morgen", "genauer"),
					c("accusative", "den Hund."),
				],
			],
		},
		{
			kind: "text",
			title: "Abwechslung am Satzanfang",
			text: "Beginnt jeder Satz mit „Nele“, klingt dein Text eintönig. Stell um: Mal führt die Zeit den Zug an, mal der Ort.",
			chips: [
				[
					c("time", "Am Morgen"),
					c("verb", "kommt"),
					c("subject", "Nele."),
				],
				[
					c("place", "Im Hof"),
					c("verb", "wartet"),
					c("subject", "der Hund."),
				],
			],
		},
	],
	rounds: [
		{
			kind: "shunt",
			title: "Drei Abfahrten",
			prompt:
				"Lass den Zug dreimal abfahren. Jedes Mal soll ein anderes Satzglied ganz vorne stehen.",
			wagons: LONG_TRAIN,
			order: ["time", "verb", "subject", "dative", "place", "accusative"],
			need: 3,
			done: "Drei Sätze aus denselben Wagen. Das gebeugte Verb blieb immer an zweiter Stelle.",
		},
		{
			kind: "place",
			layout: "train",
			replaces: true,
			title: "Kurze Wörter einsetzen",
			prompt: "Ersetze die Wagen durch kurze Wörter. Nur das Verb „gibt“ bleibt, wie es ist.",
			zones: [
				{ id: "time", label: "Am Morgen", role: "time" },
				{ id: "verb", label: "gibt", role: "verb" },
				{ id: "subject", label: "Nele", role: "subject" },
				{ id: "dative", label: "dem Hund", role: "dative" },
				{ id: "place", label: "im Hof", role: "place" },
				{ id: "accusative", label: "einen Napf.", role: "accusative" },
			],
			cards: [
				{
					id: "him",
					text: "ihm",
					zone: "dative",
					hint: "„Ihm“ antwortet auf „Wem?“. Wem gibt Nele den Napf?",
				},
				{
					id: "there",
					text: "dort",
					zone: "place",
					hint: "„Dort“ ist ein Ort. Such den Wagen mit der Antwort auf „Wo?“.",
				},
				{
					id: "she",
					text: "sie",
					zone: "subject",
					hint: "„Sie“ steht hier für eine Person: Wer gibt den Napf?",
				},
				{
					id: "something",
					text: "etwas.",
					zone: "accusative",
					hint: "„Etwas“ antwortet auf „Was?“. Was gibt Nele dem Hund?",
				},
				{
					id: "then",
					text: "Dann",
					zone: "time",
					hint: "„Dann“ ist eine Zeitangabe und wird hier großgeschrieben. Wo beginnt der Satz?",
				},
			],
			done: "„Dann gibt sie ihm dort etwas.“ Jedes Satzglied außer dem Prädikat ließ sich als Ganzes ersetzen.",
		},
		{
			kind: "place",
			layout: "train",
			title: "Fragen ankuppeln",
			prompt:
				"Häng an jeden Wagen die passende Frage. Dann bekommt er Farbe.",
			zones: [
				{
					id: "time",
					label: "Am Morgen",
					role: "time",
					reveal: "Temporaladverbiale",
				},
				{ id: "verb", label: "gibt", role: "verb", reveal: "Prädikat" },
				{ id: "subject", label: "Nele", role: "subject", reveal: "Subjekt" },
				{
					id: "dative",
					label: "dem Hund",
					role: "dative",
					reveal: "Dativobjekt",
				},
				{
					id: "place",
					label: "im Hof",
					role: "place",
					reveal: "Lokaladverbiale",
				},
				{
					id: "accusative",
					label: "einen Napf.",
					role: "accusative",
					reveal: "Akkusativobjekt",
				},
			],
			cards: [
				{
					id: "whom",
					text: "Wem?",
					zone: "dative",
					hint: "Wem gibt Nele einen Napf? Such das Lebewesen, das etwas bekommt.",
				},
				{
					id: "where",
					text: "Wo?",
					zone: "place",
					hint: "Wo gibt Nele dem Hund einen Napf? Such den Ort.",
				},
				{
					id: "who",
					text: "Wer oder was?",
					zone: "subject",
					hint: "Wer oder was gibt dem Hund einen Napf? Such die handelnde Person.",
				},
				{
					id: "does",
					text: "Was geschieht?",
					zone: "verb",
					hint: "Such das Verb.",
				},
				{
					id: "what",
					text: "Wen oder was?",
					zone: "accusative",
					hint: "Wen oder was gibt Nele dem Hund? Such den Gegenstand.",
				},
				{
					id: "when",
					text: "Wann?",
					zone: "time",
					hint: "Wann gibt Nele dem Hund einen Napf? Such die Zeit.",
				},
			],
			done: "Sechs Fragen, sechs Namen. Mit den Fragen bestimmst du jedes Satzglied.",
		},
	],
	tips: [
		"„Ihm“ antwortet auf „Wem?“.",
		"„Wo?“ fragt nach einem Ort.",
		"Frag vom Verb aus: Wen oder was gibt Nele dem Hund?",
	],
	slips: [
		"„Hund“ allein geht nicht: „dem ihm“ klingt falsch.",
		"Das sind zwei Satzglieder. „Ihm“ ersetzt nur eines.",
	],
	jobs: [
		"Stell den Satz um: Der Ort kommt nach vorn.",
		"Schreib zweimal über das Füttern, mit neuem Anfang.",
	],
	starts: ["Im Garten …", "Das Subjekt ist …"],
	practice: {
		1: [
			{
				kind: "tap",
				id: "subject",
				question: "Tippe auf das Subjekt.",
				segments: ["Im Hof", "bellt", "am Abend", "der kleine Hund."],
				answers: [3],
				explain:
					"Wer oder was bellt? Der kleine Hund. Das Subjekt muss nicht vorne stehen.",
				tip: "Frag: Wer oder was bellt?",
			},
		],
		2: [
			{
				kind: "tap",
				id: "predicate",
				question: "Das Prädikat hat hier zwei Teile. Tippe beide an.",
				segments: ["Am Abend", "hat", "sie", "das Tor", "abgeschlossen."],
				answers: [1, 4],
				explain:
					"„Hat“ und „abgeschlossen“ gehören zusammen, auch wenn sie weit auseinanderstehen.",
			},
			{
				kind: "choice",
				id: "omit",
				question:
					"„Nele füttert im Hof den Hund.“ Was kannst du weglassen, und der Satz ist noch vollständig?",
				answer: "im Hof",
				wrong: ["Nele", "füttert"],
				explain:
					"„Nele füttert den Hund“ ist ein vollständiger Satz. „Im Hof“ ist eine zusätzliche Ortsangabe.",
			},
			{
				kind: "choice",
				id: "begin",
				question:
					"„Nele holt den Napf. Nele füllt Wasser ein. Nele ruft den Hund.“ Welche Fassung klingt abwechslungsreicher?",
				answer:
					"„Zuerst holt Nele den Napf. Dann füllt sie Wasser ein. Im Hof ruft sie den Hund.“",
				wrong: [
					"„Nele holt den Napf und Nele füllt Wasser ein und Nele ruft den Hund.“",
					"„Den Napf Nele holt. Wasser Nele füllt ein. Den Hund Nele ruft.“",
				],
				explain:
					"Jeder Satz beginnt anders, und das gebeugte Verb bleibt an zweiter Stelle.",
			},
			{
				kind: "choice",
				id: "whole",
				question:
					"„Der kleine Hund von nebenan schläft am Nachmittag.“ Welche Gruppe verschiebst du als Ganzes?",
				answer: "der kleine Hund von nebenan",
				wrong: ["der kleine Hund", "von nebenan schläft"],
				explain:
					"Umgestellt heißt es: „Am Nachmittag schläft der kleine Hund von nebenan.“ Die ganze Gruppe bleibt zusammen.",
			},
		],
	},
};
