// Funkbrücke: Sprechen und Zuhören.
import {
	councilList,
	doorCase,
	gameBox,
	hallBook,
	ropeGame,
	ruleTalk,
	swapSlide,
	watchSheet,
	yardZones,
} from "../scenes/funkbruecke";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, spot, talk, tap, write } from "./make";

/* ---------- Einen Hörbericht ordnen ---------- */
const hoerbericht: StudioLesson = {
	id: "d6-hoerbericht",
	picture: ropeGame,
	explore: {
		kind: "beats",
		calls: ["Ziehen!", "Stopp!", "Und jetzt?", "Aber warum?"],
		captions: [
			"Dienstag, zehn Uhr: Die sechsten Klassen ziehen am Seil.",
			"Ratsch! Das Seil reißt in der Mitte.",
			"Die Sportlehrerin unterbricht das Spiel. Niemand ist verletzt.",
			"Nach einer Kontrolle geht es mit einem neuen Seil weiter.",
			"Warum das erste Seil riss? Das zeigt kein Bild.",
		],
	},
	finalLook: "4",
	again: "Den Bericht des Schulradios noch einmal lesen",
	headline: "Seil gerissen, Ursache offen",
	hook: "Das Schulradio meldet einen Vorfall. Schau dir erst die Bilder an. Gleich hörst du den Bericht dazu.",
	found:
		"Vier Bilder, ein Ablauf. Eine Frage bleibt übrig: Warum riss das Seil? Hör genau hin, ob der Bericht es verrät.",
	pieces: [
		{
			kind: "listen",
			title: "Erstes Hören: Worum geht es?",
			text: "Hör nur zu. Merk dir, was geschah und wie es ausging. Mitschreiben musst du noch nicht.",
		},
		{
			kind: "listen",
			title: "Zweites Hören: Wer, was, wann, wo?",
			text: "Jetzt läuft das Bild mit. Notiere zu jeder W-Frage höchstens drei Wörter.",
			cues: [
				[0, "0"],
				[6.9, "1"],
				[9.8, "2"],
				[14.3, "3"],
				[18.5, "4"],
			],
		},
		{
			kind: "text",
			title: "Gesagt, offen oder erfunden?",
			text: "Eine Zusammenfassung nimmt nur, was der Bericht hergibt. Offene Fragen darfst du nennen, aber nicht selbst beantworten.",
			chips: [
				[c("fact", "Das Seil riss beim Tauziehen.", "gesagt")],
				[c("time", "Warum es riss, ist nicht geklärt.", "offen")],
				[c("guess", "Jemand hat daran geschnitten.", "erfunden")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Der Ablauf auf dem Schulhof",
			"Bring die vier Meldungen in die richtige Folge.",
			[
				["a", "zuerst", "start"],
				["b", "dann", "middle"],
				["c", "danach", "middle"],
				["d", "zuletzt", "end"],
			],
			[
				["Das Spiel der sechsten Klassen beginnt.", "a", "Ohne Spiel gäbe es kein Tauziehen."],
				["Das Seil reißt.", "b", "Das geschah fünf Minuten nach dem Start."],
				["Die Sportlehrerin unterbricht das Spiel.", "c", "Sie reagiert auf etwas. Worauf?"],
				["Mit einem neuen Seil geht es weiter.", "d", "Vorher wurde noch kontrolliert."],
			],
			"Start, Riss, Pause, Fortsetzung: So lässt sich der Bericht nacherzählen.",
		),
		mark(
			"text",
			"Vier W-Angaben im Notizblock",
			"Tippe an, was auf diese Fragen antwortet: Wann? Wo? Wer? Was geschah?",
			[
				["Am Dienstag um zehn Uhr", "Genau: Das beantwortet „Wann?“.", true],
				["startete", "Das Verb allein beantwortet keine der vier Fragen."],
				["auf dem Schulhof", "Genau: Das beantwortet „Wo?“.", true],
				["das Spiel", "Welches Spiel? Such lieber, was dabei passierte."],
				["der sechsten Klassen.", "Genau: Das beantwortet „Wer?“.", true],
				["Dann", "„Dann“ ordnet nur. Es ist keine der vier Angaben."],
				["riss beim Tauziehen das Seil.", "Genau: Das ist der Vorfall, also „Was?“.", true],
			],
			"Vier kurze Angaben, und die Meldung steht.",
		),
		place(
			"boxes",
			"Was gibt der Bericht her?",
			"Sortiere: Was wurde gesagt, was bleibt offen, was ist erfunden?",
			[
				["said", "gesagt", "fact"],
				["open", "offen", "time"],
				["made", "erfunden", "guess"],
			],
			[
				["Niemand wurde verletzt.", "said", "Dieser Satz kommt fast wörtlich im Bericht vor."],
				["Vor dem Weiterspielen gab es eine Kontrolle.", "said", "Hör noch einmal auf den Satz mit dem neuen Seil."],
				["Warum riss das Seil?", "open", "Der Bericht stellt die Frage, beantwortet sie aber nicht."],
				["Welche Klasse hat gewonnen?", "open", "Dazu sagt der Bericht nichts. Raten hilft nicht."],
				["Das Seil war uralt und morsch.", "made", "Das wäre möglich. Gesagt hat es niemand."],
				["Zwei Klassen haben sich gestritten.", "made", "Von Streit ist im Bericht keine Rede."],
			],
			"Nur die erste Kiste kommt in die Zusammenfassung. Die zweite darfst du als offene Frage nennen.",
		),
	],
	tips: [
		"Achte auf das Wort „ungeklärt“. Darf danach eine Erklärung stehen?",
		"Geh in Gedanken zum zweiten Bild: Wer greift ein?",
		"Such den Satz, den die Stimme wirklich gesagt hat.",
	],
	slips: [
		"Das würde etwas erklären, was der Bericht offen lässt.",
		"Wichtig ist die Frage nach dem Grund schon. Nur die Antwort fehlt noch.",
	],
	jobs: ["Notiere vier W-Angaben und drei Schritte.", "Fass den Bericht für ein Kind zusammen, das gefehlt hat."],
	starts: ["Am Dienstag …", "Beim Tauziehen …", "Noch nicht geklärt ist …"],
	own: choice(
		"first",
		"Ein Kind war am Dienstag krank und fragt, was los war. Womit fängst du an?",
		"Auf dem Schulhof ist beim Tauziehen ein Seil gerissen, verletzt wurde niemand.",
		["Eine Stimme sagte zuerst: Schulradio, Übungsbericht.", "Es gab eine Kontrolle, und danach kam ein neues Seil."],
		"Das Wichtigste kommt zuerst: was geschah und wie es ausging. Einzelheiten folgen später.",
		"Was will das Kind als Allererstes wissen?",
	),
	bonus: [
		tap(
			"summary",
			"Ali hat den Bericht zusammengefasst.\nWelche zwei Sätze stehen nicht im Bericht?",
			[
				"Das Seil war alt und riss deshalb.",
				"Die Sportlehrerin unterbrach das Spiel.",
				"Zum Glück blieben alle unverletzt.",
				"Die Schule kauft jetzt dickere Seile.",
				"Später wurde weitergespielt.",
			],
			[0, 3],
			"„Alt“ wäre eine Ursache, und die ist ungeklärt. Von einem Einkauf erzählt der Bericht nichts. Die drei anderen Sätze sind belegt.",
			"Prüfe jeden Satz einzeln: Welche Stelle im Hörtext sagt das?",
		),
		order(
			"timeline",
			"Ein Satz erzählt nicht der Reihe nach:\n„Bevor ein neues Seil kam, wurde kontrolliert, denn das alte war gerissen, obwohl erst fünf Minuten gespielt worden war.“\nOrdne nach der Zeit.",
			["Das Spiel läuft fünf Minuten.", "Das alte Seil reißt.", "Es wird kontrolliert.", "Ein neues Seil kommt."],
			"„Bevor“, „war gerissen“ und „gespielt worden war“ zeigen, was früher lag: erst das Spiel, dann der Riss, dann die Kontrolle, zuletzt das neue Seil.",
			"Achte auf „bevor“ und auf die Formen mit „war“.",
		),
	],
};

/* ---------- Wertschätzend Rückmeldung geben ---------- */
const feedback: StudioLesson = {
	id: "d6-feedback",
	picture: ruleTalk,
	explore: {
		kind: "choose",
		options: [
			{ text: "„Du bist schlecht!“", say: "Lina ist verletzt. Was sie ändern könnte, weiß sie nicht." },
			{ text: "„Irgendwie komisch.“", say: "Lina grübelt: Was war komisch? Welche Stelle?" },
			{
				text: "„Mach nach jeder Regel eine Pause, bitte.“",
				say: "Das probiert Lina sofort aus. Jetzt stehen drei Regeln auf Nuris Zettel.",
			},
		],
	},
	finalLook: "3",
	again: "Nuris Rückmeldung noch einmal lesen",
	headline: "Eine Pause rettet drei Regeln",
	hook: "Lina erklärt drei Spielregeln im Eiltempo. Nuri hat erst eine notiert. Was sollte Nuri sagen?",
	found:
		"Alle drei Sätze sind Kritik. Nur einer nennt eine Stelle und einen Schritt. Deshalb hilft auch nur dieser eine.",
	pieces: [
		{
			kind: "text",
			title: "Drei Teile, eine Rückmeldung",
			text: "Sag, was du beobachtet hast. Erkläre, wie es bei dir ankam. Schlag etwas vor, das man ausprobieren kann.",
			leads: true,
			chips: [
				[c("start", "Bei den drei Regeln hast du sehr schnell gesprochen.", "Beobachtung")],
				[c("middle", "Ich konnte nur eine notieren.", "Wirkung")],
				[c("end", "Mach nach jeder Regel eine Pause.", "Vorschlag")],
			],
		},
		{
			kind: "text",
			title: "Auch Lob braucht eine Stelle",
			text: "„Super!“ klingt nett, hilft aber kaum. Nenne genau, was gelungen ist. Dann weiß Lina, was so bleiben kann.",
			chips: [
				[c("guess", "Du bist ein Genie!", "ohne Stelle")],
				[c("fact", "Die Reihenfolge der Regeln war klar.", "mit Stelle")],
			],
		},
		{
			kind: "text",
			title: "Und wenn du Rückmeldung bekommst?",
			text: "Frag nach, welche Stelle gemeint ist. Probiere den Vorschlag aus. Prüfe danach, ob es wirklich besser geworden ist.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Rückmeldung zu einem Reisevortrag",
			"Was ist Beobachtung, was Wirkung, was Vorschlag?",
			[
				["seen", "Beobachtung", "start"],
				["effect", "Wirkung", "middle"],
				["step", "Vorschlag", "end"],
			],
			[
				["Die Ortsnamen hast du sehr leise gesagt.", "seen", "Das konnte jeder im Raum hören. Eine Folge ist es noch nicht."],
				["Du hast die Fotos schnell weitergeklickt.", "seen", "Das haben alle gesehen."],
				["Darum fehlt mir jetzt der dritte Ort.", "effect", "„Darum“ zeigt, was beim Zuhören herauskam."],
				["So konnte ich kein Bild zu Ende ansehen.", "effect", "Hier steht, wie es beim Publikum ankam."],
				["Sprich die Namen etwas lauter.", "step", "Das kann man beim nächsten Mal tun."],
				["Lass jedes Foto kurz stehen.", "step", "Das ist eine Bitte für den nächsten Versuch."],
			],
			"Beobachtung, Wirkung, Vorschlag: Alle drei zusammen machen Kritik brauchbar.",
		),
		mixer(
			"Hilf Nuri beim Formulieren",
			"Wähle die Sätze, mit denen Lina etwas anfangen kann.",
			["0", "0", "0", "3"],
			[
				[
					"Zuerst, was gelungen ist:",
					[
						["„Toll, super, weiter so!“", "Nett gemeint. Welche Stelle war denn gut?"],
						["„Man wusste immer, welche Regel dran ist.“", "Das kann so bleiben, und Lina weiß es jetzt.", true],
					],
				],
				[
					"Dann die schwierige Stelle:",
					[
						["„Regel zwei kam, bevor ich Regel eins aufgeschrieben hatte.“", "Genau beobachtet, ohne Vorwurf.", true],
						["„Du redest immer viel zu schnell.“", "„Immer“ trifft Lina selbst, nicht die eine Stelle."],
					],
				],
				[
					"Zum Schluss:",
					[
						["„Mach es nächstes Mal besser.“", "Besser, aber wie? Es fehlt der Schritt."],
						["„Zähl nach jeder Regel leise bis drei.“", "Das kann Lina gleich ausprobieren.", true],
					],
				],
			],
			"So hat Nuri nichts beschönigt, und Lina hört trotzdem gern zu.",
		),
		talk(
			"Frag nach!",
			"Du bist Lina. Nuri sagt dir, wie der Vortrag ankam. Wähle Antworten, die dich weiterbringen.",
			"nuri",
			"lina",
			[
				[
					"Mir ging das zu schnell.",
					[
						["Dann hör eben besser zu!", "So ist das Gespräch vorbei, und du weißt nichts Neues."],
						["An welcher Stelle bist du ausgestiegen?", "Mit dieser Frage wird aus dem Gefühl eine Stelle.", true],
						["Gut, dann lasse ich die Regeln weg.", "Dann fehlt das Wichtigste. Frag erst nach."],
					],
				],
				[
					"Bei den Regeln. Ich habe nur eine auf dem Zettel.",
					[
						["Hilft dir nach jeder Regel eine kurze Pause?", "Ein Vorschlag, den ihr prüfen könnt.", true],
						["Eine Regel reicht doch auch.", "Nuri braucht alle drei zum Mitspielen."],
						["Du schreibst einfach zu langsam.", "Das ist ein Gegenangriff."],
					],
				],
				[
					"Ja, das könnte klappen.",
					[
						["Schön, dann sind wir fertig.", "Ob es klappt, wisst ihr noch gar nicht."],
						["Vielleicht mache ich das irgendwann.", "So erfährst du nie, ob die Pause hilft."],
						["Ich versuche es gleich. Zähl mit, ob du alle drei hast.", "So prüfst du, ob es besser geworden ist.", true],
					],
				],
			],
			"Eins, zwei, drei. Jetzt habe ich alle Regeln!",
			"Nachfragen, ausprobieren, prüfen: So wird aus Kritik ein besserer Vortrag.",
		),
	],
	tips: [
		"Such den Satz mit einer Stelle und einem nächsten Schritt.",
		"Welcher Satz handelt vom Vortrag und nicht vom Menschen?",
		"Kritik ist ein Angebot. Was machst du damit, bevor du es übernimmst?",
	],
	slips: [
		"Das trifft die Person. Welche Stelle könnte sie ändern?",
		"„Komisch“ kann alles heißen. Hier fehlt eine Stelle.",
	],
	jobs: ["Gib Rückmeldung zu einem Vortrag mit leisen Ortsnamen.", "Frag nach, wenn jemand nur „zu langweilig“ sagt."],
	starts: ["Gut gefallen hat mir, dass …", "Bei … ist mir aufgefallen, …", "Versuch einmal, …"],
	own: tap(
		"effect",
		"Ben gibt Rückmeldung. Tippe den Satz an, der eine Wirkung beschreibt.",
		["Die Uhrzeiten hast du genuschelt.", "Sag sie bitte zweimal.", "Ich weiß deshalb nicht, wann es losgeht."],
		[2],
		"„Ich weiß deshalb nicht …“ sagt, was bei Ben ankam. Davor stehen eine Beobachtung und ein Vorschlag.",
		"Welcher Satz erzählt, was beim Zuhören passiert ist?",
	),
	bonus: [
		choice(
			"praise",
			"Tom hat einen Lageplan gezeigt. Mia sagt: „Die Karte war super!“ Ali sagt: „Mit dem roten Pfeil fand ich den Weg sofort.“\nWessen Lob hilft Tom mehr?",
			"Alis Lob, denn Tom weiß nun, was er wieder so machen kann.",
			[
				"Mias Lob, denn „super“ ist das stärkste Wort, das man sagen kann.",
				"Beide gleich, denn beide loben die Karte.",
				"Keines, denn nur Kritik bringt weiter.",
			],
			"Ali nennt die Stelle (roter Pfeil) und die Wirkung (Weg sofort gefunden). „Super“ sagt nicht, was Tom beibehalten soll.",
			"Stell dir Toms nächste Karte vor. Welcher Satz sagt ihm, was darauf muss?",
		),
		order(
			"plan",
			"Jemand sagt zu deinem Vortrag nur: „Zu langweilig!“\nWie machst du daraus einen Plan? Ordne die Schritte.",
			[
				"Fragen, bei welchem Teil es langweilig wurde",
				"Eine Änderung für diesen Teil aussuchen",
				"Den geänderten Teil noch einmal vortragen",
				"Fragen, ob es jetzt spannender war",
			],
			"Ohne die Stelle weißt du nicht, was du ändern sollst. Und erst nach dem neuen Versuch kannst du fragen, ob er gewirkt hat.",
			"Was musst du wissen, bevor du etwas änderst?",
		),
	],
};

/* ---------- Mit Stimme und Blick gestalten ---------- */
const vorlesen: StudioLesson = {
	id: "d6-vorlesen",
	picture: doorCase,
	explore: {
		kind: "tune",
		controls: [
			{ id: "p", label: "Vor „ein riesiger Koffer“", stops: ["keine Pause", "Pause"] },
			{ id: "v", label: "Leas Stimme", stops: ["laut", "geflüstert"] },
		],
		start: [0, 0],
		read: ([p, v]) =>
			!p && !v
				? "Alles gleich laut und ohne Halt. Der Koffer geht unter."
				: !v
					? "Jetzt fällt der Koffer auf. Aber im Text flüstert Lea."
					: !p
						? "Das Flüstern passt. Der Koffer ist noch leicht zu überhören."
						: "Die Pause macht den Koffer riesig, das Flüstern macht ihn unheimlich.",
		goal: ([p, v]) => p === 1 && v === 1,
	},
	finalLook: "p1 v1",
	again: "Die Szene mit dem Koffer noch einmal lesen",
	headline: "Drei Schläge aus dem Koffer",
	hook: "Lea steht vor einem Koffer, der eben noch nicht da war. Stell die Stimme so ein, dass es spannend wird.",
	found: "Kein Wort hat sich geändert. Pause und Lautstärke allein lenken, was die Zuhörenden sehen.",
	pieces: [
		{
			kind: "text",
			title: "Lies in Sprechgruppen",
			text: "Was zusammengehört, liest du in einem Zug. Ein Strich im Text zeigt dir, wo du kurz innehältst.",
			chips: [
				[c("place", "Vor der Tür /"), c("verb", "stand plötzlich /"), c("subject", "ein riesiger Koffer.")],
			],
		},
		{
			kind: "text",
			title: "Der Text verrät die Stimme",
			text: "Such nach Wörtern, die sagen, wie etwas klingt. Lauter ist nicht automatisch spannender.",
			chips: [
				[c("plain", "„… flüsterte sie.“"), c("fact", "leise")],
				[c("plain", "„Es klopfte dreimal.“"), c("fact", "drei kurze Halte")],
			],
		},
		{
			kind: "text",
			title: "Heb den Blick, wo du Zeit hast",
			text: "Such dir vorher eine Stelle aus, zum Beispiel nach „Lea blieb stehen“. Dort schaust du kurz auf und findest die Zeile leicht wieder.",
			look: "p1 v1",
		},
	],
	rounds: [
		mark(
			"text",
			"Setz drei Pausen",
			"Nach welchen drei Wörtern hältst du kurz inne? Tippe sie an.",
			[
				["Vor der", "Hier trennst du „der“ von „Tür“. Das gehört zusammen."],
				["Tür", "Genau: Der Ort ist genannt. Was ist dort?", true],
				["stand", "Nach „stand“ wartet noch niemand auf eine Überraschung."],
				["plötzlich", "Genau: Die Pause vor dem Fund macht neugierig.", true],
				["ein", "„ein“ gehört zum Koffer."],
				["riesiger", "Reiß „riesiger“ nicht vom Koffer weg."],
				["Koffer.", "Genau: Der Satz ist zu Ende, und das Bild darf wirken.", true],
				["Lea blieb", "Hier fehlt noch das zweite Wort des Verbs."],
				["stehen.", "Danach endet unser Ausschnitt. Such drei Stellen davor."],
			],
			"Drei Pausen, drei Bilder: Tür, Spannung, Koffer.",
		),
		place(
			"boxes",
			"Wie klingt das?",
			"Welche Sprechweise passt zu welcher Stelle?",
			[
				["low", "leise", "place"],
				["fast", "schnell", "time"],
				["slow", "langsam", "start"],
				["loud", "laut", "end"],
			],
			[
				["„Pst, das Baby schläft“, hauchte Mia.", "low", "„Pst“ und „hauchte“ sagen dir, wie laut es ist."],
				["„Lauf, der Bus fährt ab!“", "fast", "Mia hat keine Sekunde übrig. Laut allein genügt nicht."],
				["Müde schleppte sich Opa die Treppe hinauf.", "slow", "Lies so, wie Opa geht."],
				["„Tooor!“, brüllte das ganze Stadion.", "loud", "„Brüllte“ lässt keine Wahl."],
			],
			"Verben wie „hauchen“ und „brüllen“ sind Regieanweisungen für deine Stimme.",
		),
		mixer(
			"Mach die Szene unheimlich",
			"Wähle, was zu einer beunruhigten Lea passt.",
			null,
			[
				[
					"Die Stimme ist",
					[
						["hell und hüpfend.", "So klingt Vorfreude auf ein Geschenk."],
						["tief und gedämpft.", "Da stellen sich einem die Haare auf.", true],
					],
				],
				[
					"Vor dem Klopfen kommt",
					[
						["eine lange Pause.", "Alle halten den Atem an.", true],
						["gleich der nächste Satz.", "Dann ist das Klopfen vorbei, bevor man erschrickt."],
					],
				],
				[
					"Der Blick geht",
					[
						["die ganze Zeit ins Heft.", "So verlierst du dein Publikum."],
						["nach „Lea blieb stehen“ kurz ins Publikum.", "An dieser Stelle hast du Zeit dafür.", true],
					],
				],
			],
			"Derselbe Text, eine neue Stimmung. Für eine neugierige Lea würdest du anders wählen.",
		),
	],
	tips: [
		"Wann horchst du auf: wenn alles gleich schnell geht oder wenn es kurz still wird?",
		"Such das Wort, das die Lautstärke verrät.",
		"Was hilft den Zuhörenden, den Satz richtig zu verstehen?",
	],
	slips: [
		"Tempo allein macht atemlos. Wo bleibt Zeit zum Staunen?",
		"Wenn alles betont ist, fällt nichts mehr auf.",
	],
	jobs: ["Setz drei Pausen in den Koffertext und begründe eine Betonung.", "Plane die Szene zweimal: neugierig und beunruhigt."],
	starts: ["Vor der Tür / …", "Ich betone … , weil …", "Die Pause vor … bewirkt, dass …"],
	own: choice(
		"stress",
		"„Vor der Tür stand plötzlich ein riesiger Koffer.“\nDu möchtest zeigen, wie groß der Fund ist. Welches Wort betonst du?",
		"riesiger",
		["Tür", "stand", "ein"],
		"„Riesiger“ sagt etwas über die Größe. Betonst du „Tür“, geht es um den Ort.",
		"Welches Wort beschreibt die Größe?",
	),
	bonus: [
		choice(
			"lineend",
			"Zwei Gedichtzeilen:\n„Der Mond ging auf und warf sein Licht\nauf Dächer, Turm und Wetterhahn.“\nWie liest du das Ende der ersten Zeile?",
			"fast ohne Pause, weil der Satz weitergeht",
			[
				"mit langer Pause, weil dort die Zeile endet",
				"mit gesenkter Stimme, weil der Gedanke fertig ist",
				"lauter als alles andere, weil „Licht“ hell ist",
			],
			"„… warf sein Licht auf Dächer“ gehört zusammen. Die Betonung folgt dem Sinn, nicht dem Zeilenende.",
			"Lies nur die erste Zeile. Ist der Satz schon fertig?",
		),
		write(
			"contrast",
			"Lea ruft: „ICH habe den Koffer gefunden!“ Sie betont das erste Wort.\nAuf welche Frage antwortet sie damit? Ergänze das Fragewort: „___ hat den Koffer gefunden?“",
			["wer"],
			"Betont ist die Person, also lautet die Frage „Wer?“. Mit Betonung auf „Koffer“ hieße die Frage: Was hast du gefunden?",
			"Das betonte Wort ist die Antwort. Wonach wurde gefragt: nach Ort, Zeit, Ding oder Person?",
		),
	],
};

/* ---------- Mit Stichworten frei sprechen ---------- */
const freiSprechen: StudioLesson = {
	id: "d6-frei-sprechen",
	picture: gameBox,
	explore: {
		kind: "choose",
		options: [
			{ text: "Ein Erlebnis erzählen", say: "Der Ball fehlt, Lio kriecht unter die Bank. Alle wollen wissen, wie es ausgeht." },
			{ text: "Die Ausleihe erklären", say: "Ort, Name, Rückgabe: Jetzt kann Eva selbst ein Spiel holen." },
			{ text: "Für eine zweite Kiste werben", say: "Vorschlag und Grund: Der Klassenrat kann darüber entscheiden." },
		],
	},
	finalLook: "2",
	again: "Die Angaben zur Spielkiste noch einmal lesen",
	headline: "Eine Kiste, drei Reden",
	hook: "Über dieselbe Spielkiste kann man ganz verschieden reden. Probiere die drei Beiträge aus.",
	found: "Die Kiste bleibt gleich. Was du sagst und in welcher Reihenfolge, hängt von deinem Ziel ab.",
	pieces: [
		{
			kind: "text",
			title: "Was soll hängen bleiben?",
			text: "Überleg zuerst dein Ziel. Danach ordnest du deine Stichwörter.",
			chips: [
				[c("start", "Ball weg → Suche → Fund", "erzählen")],
				[c("fact", "Ort → Name → Rückgabe", "informieren")],
				[c("end", "Vorschlag → Grund → Bitte", "argumentieren")],
			],
		},
		{
			kind: "text",
			title: "Der Zettel erinnert, du sprichst",
			text: "Auf dem Zettel steht nur ein Wort je Gedanke. Den ganzen Satz bildest du beim Reden.",
			leads: true,
			chips: [
				[c("plain", "Liste", "auf dem Zettel")],
				[c("subject", "Tragt euren Namen in die Liste ein.", "gesprochen")],
			],
		},
		{
			kind: "text",
			title: "Denk an die Neuen",
			text: "Erkläre ein unbekanntes Wort gleich an einem Beispiel: „Auf der Ausleihliste steht zum Beispiel: Lio, Ball.“",
			look: "2",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Satz gehört wohin?",
			"Drei Kinder reden über die Spielkiste. Sortiere ihre Sätze.",
			[
				["tell", "erzählen", "start"],
				["inform", "informieren", "fact"],
				["argue", "argumentieren", "end"],
			],
			[
				["Keiner fand den Ball, bis Lio unter die Bank kroch.", "tell", "Hier passiert etwas, und es geht gut aus."],
				["Da lag er ja, ganz staubig!", "tell", "So klingt ein Fund in einer Geschichte."],
				["Die Kiste steht auf dem Pausenhof.", "inform", "Das ist eine Angabe, die neue Kinder brauchen."],
				["Das Spiel muss vor dem Klingeln zurück sein.", "inform", "Eine Regel, kein Vorschlag und kein Erlebnis."],
				["Mit zwei Kisten müsste niemand warten.", "argue", "Das ist ein Grund für etwas Neues."],
				["Lasst es uns eine Woche lang ausprobieren!", "argue", "Hier bittet jemand den Klassenrat um etwas."],
			],
			"Ein Thema, drei Ziele. Die Zuhörenden merken sofort, was du willst.",
		),
		mark(
			"notes",
			"Kürze den Zettel",
			"Drei Stichwörter reichen für die Erklärung. Welche nimmst du?",
			[
				["Ihr findet die Kiste", "Das ist schon ein halber Satz. Nimm nur den Ort."],
				["Pausenhof", "Genau: Das Wort erinnert dich an den Ort.", true],
				["Ihr müsst euch bitte", "Diese Wörter fallen dir beim Sprechen von selbst ein."],
				["Name + Spiel", "Genau: Das steht in der Liste.", true],
				["ausgedacht im Klassenrat", "Zum Ausleihen braucht das niemand."],
				["vor dem Klingeln zurück", "Genau: Ohne diese Angabe kommt das Spiel zu spät.", true],
			],
			"Ort, Liste, Rückgabe. Mehr muss auf dem Zettel nicht stehen.",
		),
		mixer(
			"Dein Beitrag für neue Kinder",
			"Wähle Einstieg, Erklärung und Schluss.",
			["0", "0", "0", "2"],
			[
				[
					"Du beginnst:",
					[
						["„Also, ähm, ich soll hier was sagen.“", "Danach weiß noch niemand, worum es geht."],
						["„So leiht ihr euch ein Spiel aus.“", "Das Ziel steht im ersten Satz.", true],
					],
				],
				[
					"Zur Ausleihliste sagst du:",
					[
						["„Da steht zum Beispiel: Lio, Ball.“", "Mit dem Beispiel ist das Wort erklärt.", true],
						["„Die kennt ihr ja.“", "Neue Kinder kennen sie gerade nicht."],
					],
				],
				[
					"Du endest:",
					[
						["„So, das war es irgendwie.“", "Der letzte Satz bleibt im Kopf. Verschenk ihn nicht."],
						["„Merkt euch: vor dem Klingeln zurück!“", "Die wichtigste Regel kommt am Schluss noch einmal.", true],
					],
				],
			],
			"Ziel, Beispiel, Merksatz: So können die Neuen gleich mitspielen.",
		),
	],
	tips: [
		"Geh in Gedanken zur Kiste: Was tust du zuerst, was zuletzt?",
		"Die Kinder wollen wissen, wie es geht. Welcher Satz sagt das an?",
		"Im Klassenrat soll nach deinem Schlusssatz etwas entschieden werden.",
	],
	slips: [
		"Diese Wörter passen zu einer Geschichte, nicht zu einer Erklärung.",
		"So baust du eine Diskussion auf. Hier soll jemand etwas ausleihen können.",
	],
	jobs: ["Notiere drei Stichwörter und sag deinen Beitrag laut.", "Wirb im Klassenrat für eine zweite Spielkiste."],
	starts: ["Auf dem Pausenhof …", "Ich schlage vor, …", "Merkt euch: …"],
	own: order(
		"story",
		"Du erzählst vom Probelauf mit der Spielkiste. Ordne deine Stichwörter.",
		["Kiste geöffnet", "Ball fehlt", "Suche auf dem Hof", "Fund unter der Bank"],
		"Eine Erzählung folgt dem Ereignis: Es beginnt ruhig, etwas geht schief, am Ende löst es sich.",
		"Womit endet die Geschichte?",
	),
	bonus: [
		tap(
			"gaps",
			"Mira erklärt neuen Kindern: „Holt euch ein Spiel, schreibt euch auf und bringt es rechtzeitig zurück.“ Alle schauen ratlos.\nWelche zwei Angaben fehlen ihnen?",
			[
				"wer die Kiste bezahlt hat",
				"wo die Kiste steht",
				"wie lange Mira schon mitmacht",
				"bis wann „rechtzeitig“ ist",
				"welches Spiel Mira am liebsten mag",
			],
			[1, 3],
			"Ohne den Ort finden sie die Kiste nicht, und „rechtzeitig“ kann alles heißen. Die anderen Angaben braucht zum Ausleihen niemand.",
			"Spiel es durch: Du bist neu und willst jetzt sofort ein Spiel holen. Wo hakt es?",
		),
		choice(
			"parents",
			"Am Elternabend bittest du um gebrauchte Spiele für die Kiste.\nWelcher Satz passt an den Schluss?",
			"„Haben Sie zu Hause ein Spiel übrig?“",
			[
				"„Vor dem Klingeln müssen alle Spiele wieder in der Kiste liegen.“",
				"„Und so fand Lio den Ball unter der Bank.“",
				"„Deshalb gibt es bei uns eine Ausleihliste mit Name und Spiel.“",
			],
			"Die Eltern sollen etwas mitbringen. Regel und Geschichte gehören zu anderen Beiträgen.",
			"Was sollen die Eltern nach deinem letzten Satz tun?",
		),
	],
};

/* ---------- Einen Kurzvortrag sichtbar gliedern ---------- */
const kurzvortrag: StudioLesson = {
	id: "d6-kurzvortrag",
	picture: swapSlide,
	explore: {
		kind: "choose",
		options: [
			{ text: "Nur etwas kürzen", say: "Immer noch viel Text. Die einen lesen, die anderen hören zu." },
			{ text: "Drei Schritte mit Pfeilen", say: "Ein Blick genügt. Jetzt hören alle, was Mira dazu erklärt." },
			{ text: "Schöne Buchbilder", say: "Hübsch! Aber wie der Tausch läuft, sieht man nicht." },
		],
	},
	finalLook: "2",
	again: "Die Angaben zum Büchertausch noch einmal lesen",
	headline: "Drei Kästen erklären den Tausch",
	hook: "Mira hat ihren ganzen Vortrag auf die Folie geschrieben. Die Klasse liest und hört nicht mehr zu. Was hilft?",
	found: "Die Folie soll zeigen, was man schlecht nur mit Worten sagen kann. Hier ist das der Ablauf.",
	pieces: [
		{
			kind: "text",
			title: "Eine Frage führt durch den Vortrag",
			text: "Stell am Anfang eine Leitfrage. Zwei oder drei Punkte beantworten sie. Am Ende sicherst du das Wichtigste.",
			leads: true,
			chips: [
				[c("start", "Wie läuft unser Büchertausch?", "Einstieg")],
				[c("middle", "Buch → Marke → neues Buch", "Hauptteil")],
				[c("end", "Freitag, nur gut erhaltene Bücher", "Schluss")],
			],
		},
		{
			kind: "text",
			title: "Das Bild zeigt, du erklärst",
			text: "Kurze Beschriftungen reichen. Zeig beim Sprechen auf den Schritt, den du gerade erklärst.",
			look: "2",
		},
		{
			kind: "text",
			title: "Erkläre neue Wörter sofort",
			text: "„Tauschmarke“ kennt noch niemand. Sag gleich, wozu sie gut ist, und zeig am besten eine.",
			chips: [
				[c("subject", "Tauschmarke", "neues Wort"), c("fact", "Damit darfst du dir ein Buch aussuchen.", "Erklärung")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Miras Vortrag in fünf Teilen",
			"Welcher Satz gehört an welche Stelle?",
			[
				["in", "Einstieg", "start"],
				["one", "Schritt 1", "middle"],
				["two", "Schritt 2", "middle"],
				["three", "Schritt 3", "middle"],
				["out", "Schluss", "end"],
			],
			[
				["Wie kommst du ohne Geld an neuen Lesestoff?", "in", "Eine Frage macht neugierig, bevor es losgeht."],
				["Du bringst ein gut erhaltenes Buch mit.", "one", "Ohne Buch gibt es nichts zu tauschen."],
				["Am Tisch bekommst du dafür eine Marke.", "two", "Vorher hast du dein Buch abgegeben."],
				["Mit der Marke suchst du dir ein anderes Buch aus.", "three", "Die Marke musst du schon haben."],
				["Denk daran: Freitag, und nichts Beschädigtes!", "out", "Das Wichtigste wird noch einmal gesichert."],
			],
			"Frage, drei Schritte, Merksatz: Das Publikum weiß immer, wo Mira gerade ist.",
		),
		spot(
			"Zeig auf den richtigen Schritt",
			"Mira spricht, du bist ihre Hand. Tippe auf der Folie an, was sie gerade erklärt.",
			"2",
			[
				["book", 304, 128, "rotes Buch, der erste Kasten", 74],
				["token", 494, 128, "runde Marke in der Mitte", 74],
				["new", 684, 128, "blaues Buch, der letzte Kasten", 74],
			],
			[
				["„Damit dürft ihr euch etwas aussuchen.“", "token", "Womit bezahlt man beim Tauschen?"],
				["„Fehlen Seiten? Dann nehmen wir es nicht an.“", "book", "Sie spricht vom Buch, das du mitbringst."],
				["„Und das nehmt ihr mit nach Hause.“", "new", "Was hat man am Ende in der Hand?"],
			],
			"Wort und Finger zeigen dasselbe. So geht niemand verloren.",
		),
		mixer(
			"Miras Auftritt",
			"Wähle, was beim Vortragen hilft.",
			["0", "1", "1", "2"],
			[
				[
					"Auf dem Zettel steht",
					[
						["„Für jedes abgegebene Buch erhaltet ihr …“", "Einen ganzen Satz liest man ab."],
						["„Marke = 1 Buch“.", "Kurz genug für einen schnellen Blick.", true],
					],
				],
				[
					"Mira schaut",
					[
						["kurz auf den Zettel und dann zur Klasse.", "So sieht sie, ob alle mitkommen.", true],
						["so lange auf den Zettel, bis alles gesagt ist.", "Dann redet sie mit dem Papier."],
					],
				],
				[
					"Am Ende fragt sie:",
					[
						["„Habt ihr alles verstanden?“", "Da nicken alle. Ob es stimmt, erfährt sie nicht."],
						["„Was müsst ihr am Freitag mitbringen?“", "Die Antwort zeigt, ob der Kern angekommen ist.", true],
					],
				],
			],
			"Kurzer Zettel, freier Blick, echte Frage. So kommt der Vortrag an.",
		),
	],
	tips: [
		"Welche Folie zeigt den Ablauf auf einen Blick?",
		"Welches Wort hören die Fünftklässler zum ersten Mal?",
		"Dein Publikum möchte dein Gesicht sehen.",
	],
	slips: [
		"Wer liest, kann nicht gleichzeitig zuhören.",
		"Hübsche Bilder sind kein Ablauf. Was sollen sie erklären?",
	],
	jobs: ["Schreib einen Stichwortzettel zum Büchertausch.", "Plane einen Vortrag von einer Minute für neue Kinder."],
	starts: ["Einstieg: …", "Schritt 1: …", "Am Ende frage ich: …"],
	own: choice(
		"question",
		"Mira sucht eine Leitfrage für ihren Vortrag. Welche passt?",
		"Wie komme ich durch Tauschen an ein neues Buch?",
		["Wer hat den Buchdruck erfunden?", "Welches Buch ist das dickste der Welt?"],
		"Alle drei Schritte beantworten diese Frage. Zu den anderen Fragen sagt der Vortrag nichts.",
		"Welche Frage beantworten Buch, Marke und neues Buch zusammen?",
	),
	bonus: [
		tap(
			"cut",
			"Mira hat nur eine Minute. Ihre Leitfrage lautet: „Wie läuft der Büchertausch?“\nWelche zwei Sätze streicht sie?",
			[
				"Papier wird meist aus Holzfasern gemacht.",
				"Bringt ein gut erhaltenes Buch mit.",
				"Am Tisch bekommt ihr eine Marke.",
				"Meine Tante arbeitet in einem Buchladen.",
				"Mit der Marke wählt ihr ein anderes Buch.",
			],
			[0, 3],
			"Papier und Tante haben mit Büchern zu tun, beantworten aber die Leitfrage nicht. Die drei anderen Sätze sind die Schritte.",
			"Lies nach jedem Satz die Leitfrage noch einmal. Hilft er bei der Antwort?",
		),
		choice(
			"chart",
			"Nächste Woche berichtet Mira: „An welchem der drei Tage wurden die meisten Bücher getauscht?“\nWelche Darstellung passt dazu?",
			"drei Säulen, für jeden Tag eine",
			["drei Kästen mit Pfeilen", "ein großes Foto vom Tauschtisch am Freitag", "eine Liste aller Buchtitel in alphabetischer Folge"],
			"Bei „die meisten“ vergleicht man Mengen. Verschieden hohe Säulen zeigen das sofort. Pfeile zeigen einen Ablauf.",
			"Diesmal geht es nicht um eine Reihenfolge. Worum dann?",
		),
	],
};

/* ---------- Im Gespräch gemeinsam weiterkommen ---------- */
const gespraech: StudioLesson = {
	id: "d6-gespraech",
	picture: yardZones,
	explore: {
		kind: "choose",
		options: [
			{ text: "„Du bist rücksichtslos!“", say: "Mila ist gekränkt. Vom Lesen weiß sie immer noch nichts." },
			{ text: "Ohne ein Wort weggehen", say: "Ben ist sauer, Mila ahnungslos. Morgen fliegt der Ball wieder." },
			{
				text: "„Beim Lesen verliere ich sonst den Faden.“",
				say: "Jetzt versteht Mila, worum es geht. Die beiden teilen den Hof auf.",
			},
		],
	},
	finalLook: "3",
	again: "Das Gespräch von Mila und Ben noch einmal lesen",
	headline: "Ein Kreidestrich beendet den Streit",
	hook: "Milas Ball landet schon wieder neben Bens Buch. Wie kann Ben reagieren? Probiere alles aus.",
	found: "Erst als Ben sagte, was bei ihm passiert, konnte Mila eine Lösung vorschlagen.",
	pieces: [
		{
			kind: "text",
			title: "Vorwurf oder Ich-Botschaft?",
			text: "Ein Vorwurf urteilt über den anderen. Eine Ich-Botschaft sagt, was bei dir passiert und was du brauchst.",
			chips: [
				[c("guess", "Du bist rücksichtslos!", "Vorwurf")],
				[c("fact", "Ich verliere beim Lesen den Faden.", "Ich-Botschaft")],
			],
		},
		{
			kind: "text",
			title: "Vorsicht, Falle!",
			text: "„Ich finde, du bist gemein“ beginnt mit „ich“ und bleibt trotzdem ein Vorwurf. Frag dich: Geht es um mich oder um ein Urteil?",
			chips: [[c("guess", "Ich finde, du bist gemein.", "getarnter Vorwurf")]],
		},
		{
			kind: "text",
			title: "Aufgreifen, begründen, vorschlagen",
			text: "Zeig zuerst, dass du zugehört hast. Sag dann deinen Wunsch mit Grund. Zuletzt suchst du eine Lösung für beide.",
			leads: true,
			chips: [
				[c("start", "Du möchtest Ball spielen.", "aufgreifen")],
				[c("middle", "Ich brauche daneben Ruhe zum Lesen.", "begründen")],
				[c("end", "Können wir zwei Bereiche festlegen?", "vorschlagen")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Lass dich nicht täuschen",
			"Ich-Botschaft oder Vorwurf? Achte nicht nur auf das erste Wort.",
			[
				["me", "Ich-Botschaft", "fact"],
				["you", "Vorwurf", "guess"],
			],
			[
				["Mir ist es hier zu laut zum Rechnen.", "me", "Es steht kein „ich“ da, aber es geht um das eigene Befinden."],
				["Ich erschrecke, wenn der Ball neben mir aufprallt.", "me", "Hier sagt jemand, was bei ihm passiert."],
				["Ich möchte auch einmal werfen.", "me", "Ein Wunsch ist kein Vorwurf."],
				["Ich finde, du bist ein Angeber.", "you", "Trotz „ich“: Das ist ein Urteil über den anderen."],
				["Nie lässt du mich mitspielen!", "you", "„Nie“ macht aus einem Ärger eine Anklage."],
				["Ihr denkt immer nur an euch.", "you", "Das behauptet etwas über andere."],
			],
			"Nicht das Wort „ich“ zählt. Es zählt, von wem der Satz wirklich handelt.",
		),
		talk(
			"Bleib im Gespräch",
			"Du bist Ben. Mila will den ganzen Hof für sich. Finde mit ihr eine Lösung.",
			"mila",
			"ben",
			[
				[
					"Der ganze Hof ist zum Ballspielen da!",
					[
						["Unsinn, du hast keine Ahnung.", "Jetzt streitet ihr über Ahnung statt über den Hof."],
						["Du brauchst viel Platz zum Spielen. Ich lese hier gern.", "Du hast ihren Wunsch aufgegriffen und deinen dazugestellt.", true],
						["Dann gehe ich eben.", "So erfährt Mila nicht, was du brauchst."],
					],
				],
				[
					"Lies doch einfach weiter. Was stört dich denn?",
					[
						["Du zielst mit Absicht auf mich.", "Das vermutest du nur."],
						["Ach, gar nichts.", "Dann ändert sich auch nichts."],
						["Wenn der Ball neben mir landet, verliere ich den Faden.", "Eine genaue Ich-Botschaft. Das kann Mila nachvollziehen.", true],
					],
				],
				[
					"Du brauchst also einen ruhigen Platz.",
					[
						["Ja. Wollen wir den Hof aufteilen?", "Ein Vorschlag, bei dem beide etwas bekommen.", true],
						["Ja, und zwar den ganzen Hof.", "Jetzt machst du es wie Mila am Anfang."],
						["Das habe ich doch die ganze Zeit gesagt!", "Recht haben hilft gerade niemandem."],
					],
				],
			],
			"Abgemacht! Hier wird gespielt, drüben wird gelesen.",
			"Beide Wünsche passen auf einen Hof, weil beide sie ausgesprochen haben.",
		),
		mixer(
			"Alle reden durcheinander",
			"Sechs Kinder planen die beiden Bereiche. Mit welchen Sätzen hilfst du der Gruppe?",
			["0", "0", "0", "3"],
			[
				[
					"Als Regel schlägst du vor:",
					[
						["„Tom und Mia sagen ab jetzt nichts mehr.“", "Eine faire Regel gilt für alle."],
						["„Jeder darf seinen Satz zu Ende sagen.“", "Das gilt für alle und lässt sich einhalten.", true],
					],
				],
				[
					"Du fragst die Ballkinder:",
					[
						["„Wie viel Platz braucht ihr zum Werfen?“", "Mit der Antwort könnt ihr weiterplanen.", true],
						["„Warum seid ihr eigentlich so laut?“", "Das klingt nach Frage und ist ein Vorwurf."],
					],
				],
				[
					"Zum Schluss sagst du:",
					[
						["„Irgendwer lässt sich schon was einfallen.“", "Dann bleibt alles, wie es ist."],
						["„Wir ziehen eine Linie mit Kreide.“", "Das könnt ihr gleich in der nächsten Pause tun.", true],
					],
				],
			],
			"Eine Regel, eine echte Frage, ein machbarer Schritt.",
		),
	],
	tips: [
		"Such den Satz, der von den eigenen Bedürfnissen handelt.",
		"Bevor du auf einen Gedanken antwortest, musst du ihn kennen.",
		"Ein Grund erklärt, wozu etwas gut ist.",
	],
	slips: [
		"Der Satz beginnt mit „ich“, urteilt aber über andere.",
		"Das ist ein Verbot. Das eigene Bedürfnis fehlt.",
	],
	jobs: ["Schreib drei Beiträge: aufgreifen, begründen, vorschlagen.", "Hilf einer Gruppe, in der zwei ständig gleichzeitig reden."],
	starts: ["Du möchtest also …", "Ich wünsche mir …, weil …", "Können wir …?"],
	own: tap(
		"pickup",
		"Ben sagt: „Mir ist es in der Mensa zu laut zum Reden.“ Tippe die Antwort an, die seinen Gedanken aufgreift.",
		["Dann iss doch woanders.", "Du möchtest dich beim Essen also unterhalten können.", "Ich mag am liebsten Nudeln."],
		[1],
		"Der Satz sagt mit eigenen Worten, was Ben braucht. Die anderen beiden schieben seinen Gedanken weg.",
		"Welche Antwort zeigt, dass jemand zugehört hat?",
	),
	bonus: [
		choice(
			"rewrite",
			"Vorwurf: „Du hörst mir nie zu!“\nWie sagst du dasselbe als Ich-Botschaft?",
			"Ich möchte meinen Satz gern zu Ende bringen.",
			[
				"Ich finde, du hörst mir wirklich niemals richtig zu.",
				"Ich weiß genau, dass dich das nicht interessiert.",
				"Man wird hier ja leider nie gehört.",
			],
			"Der Satz nennt den eigenen Wunsch. „Ich finde, du …“ und „Ich weiß, dass du …“ sind Urteile über den anderen, und „man“ versteckt, um wen es geht.",
			"Streiche in Gedanken alles, was über den anderen urteilt. Welcher Satz bleibt ganz stehen?",
		),
		choice(
			"room",
			"Drei Wünsche für den Musikraum am Vormittag: Ada probt bis 10 Uhr leise Gitarre. Zoe tanzt ab 10:30 Uhr. Tim will laut trommeln und niemanden stören.\nWelcher Vorschlag passt für alle drei?",
			"Tim trommelt zwischen Adas Probe und Zoes Tanz.",
			[
				"Tim trommelt vor 10 Uhr, dafür aber nur ganz kurz.",
				"Tim trommelt, während Zoe tanzt, dann hat sie Musik.",
				"Ada und Zoe suchen sich einen anderen Raum.",
			],
			"Von 10 bis 10:30 Uhr ist der Raum frei. Beim Trommeln vor 10 Uhr wäre Ada gestört, und ob Zoe Trommeln möchte, hat niemand gefragt.",
			"Wann ist der Raum frei? Schreib dir die Zeiten untereinander.",
		),
	],
};

/* ---------- Einen Appell begründet vertreten ---------- */
const diskutieren: StudioLesson = {
	id: "d6-diskutieren",
	picture: councilList,
	explore: {
		kind: "beats",
		calls: ["Vorschlag machen", "Grund nennen", "Sam antworten", "Um etwas bitten"],
		captions: [
			"Eva denkt an eine Ausleihliste. Sam brummt: „Das dauert!“",
			"„Wir führen eine Liste ein.“ Alle hören zu, niemand meldet sich.",
			"„So sehen wir, welches Spiel fehlt.“ Zwei Hände gehen hoch.",
			"„Name und Spiel reichen, Sam.“ Jetzt ist auch Sam dabei.",
			"„Probiert es bitte eine Woche aus!“ Alle vier machen mit.",
		],
	},
	finalLook: "4",
	again: "Die Ausgangslage im Klassenrat noch einmal lesen",
	headline: "Klassenrat testet die Liste",
	hook: "Eva wirbt im Klassenrat für eine Ausleihliste. Bau ihre Rede Stück für Stück und zähl die Hände.",
	found: "Der Vorschlag allein überzeugte niemanden. Erst Grund, Antwort und Bitte brachten die Hände nach oben.",
	pieces: [
		{
			kind: "text",
			title: "Vier Bausteine",
			text: "Eine Behauptung sagt, was du willst. Ein Grund sagt, warum. Ein Beispiel macht ihn greifbar. Ein Appell bittet um eine Handlung.",
			leads: true,
			chips: [
				[c("subject", "Wir brauchen eine Liste.", "Behauptung")],
				[c("fact", "So sehen wir, was fehlt.", "Grund")],
				[c("time", "Beim Probelauf war ein Ball weg.", "Beispiel")],
				[c("end", "Tragt bitte Name und Spiel ein.", "Appell")],
			],
		},
		{
			kind: "text",
			title: "Antworte auf das, was gesagt wurde",
			text: "Hör den Einwand zu Ende. Sam sorgt sich um die Zeit. Also muss deine Antwort von der Zeit handeln.",
			leads: true,
			chips: [
				[c("guess", "Das Eintragen dauert zu lange.", "Einwand")],
				[c("fact", "Zwei kurze Angaben reichen.", "Antwort")],
			],
		},
		{
			kind: "text",
			title: "Bitte um etwas, das man tun kann",
			text: "„Seid ordentlicher!“ klingt streng und bleibt unklar. Sag genau, was die anderen machen sollen.",
			chips: [
				[c("guess", "Seid ordentlicher!", "unklar")],
				[c("fact", "Schreibt euch vor dem Spielen ein.", "machbar")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Eine Plane für die Bank",
			"Lio wirbt für eine Plane über der Hofbank. Welcher Satz ist welcher Baustein?",
			[
				["claim", "Behauptung", "subject"],
				["reason", "Grund", "fact"],
				["example", "Beispiel", "time"],
				["appeal", "Appell", "end"],
			],
			[
				["Unsere Hofbank braucht eine Plane.", "claim", "Hier steht nur, was Lio will."],
				["Nach einem Schauer bleibt sie sonst lange nass.", "reason", "Der Satz antwortet auf „Warum?“."],
				["Gestern standen wir alle, obwohl die Sonne schien.", "example", "Das ist an einem bestimmten Tag passiert."],
				["Legt sie bitte nach der Pause auf die Bank.", "appeal", "Hier sollen andere etwas tun."],
			],
			"Vier Sätze, vier Aufgaben. Zusammen überzeugen sie.",
		),
		mark(
			"cut",
			"Triff den Einwand",
			"Sam sagt: „Das Eintragen dauert zu lange.“ Welche drei Antworten gehen darauf ein?",
			[
				["Name und Spiel reichen, das sind zwei Wörter.", "Genau: Wenig zu schreiben spart Zeit.", true],
				["Listen sind eben modern.", "Mit der Zeit hat das nichts zu tun."],
				["Der Stift hängt gleich an der Kiste.", "Genau: Niemand muss erst einen Stift suchen.", true],
				["Mia findet die Liste auch gut.", "Mias Meinung macht das Schreiben nicht kürzer."],
				["Wer nichts ausleiht, schreibt auch nichts.", "Genau: Die meisten verlieren gar keine Zeit.", true],
				["Du bist immer dagegen!", "Das greift Sam an und lässt den Einwand stehen."],
			],
			"Drei Antworten zum Thema Zeit. Damit fühlt sich Sam ernst genommen.",
		),
		talk(
			"Sam hat noch Fragen",
			"Du bist Eva. Sam ist noch nicht überzeugt. Antworte genau auf das, was gesagt wird.",
			"sam",
			"eva",
			[
				[
					"Und wenn sich keiner einträgt?",
					[
						["Doch, alle werden die Liste lieben!", "Das kannst du nicht wissen."],
						["Das merken wir nach einer Woche Probe.", "Ihr probiert es aus und entscheidet dann.", true],
						["Dann spiel du eben nicht mit.", "Sam hat eine Frage gestellt, keinen Streit begonnen."],
					],
				],
				[
					"Wer soll denn nachsehen, ob alles zurück ist?",
					[
						["Wir wechseln uns ab. Heute fange ich an.", "Klar geregelt, und du gehst voran.", true],
						["Keine Ahnung, irgendwer.", "Dann macht es niemand."],
						["Na du, du hast ja gefragt.", "So wird aus einer Frage eine Strafe."],
					],
				],
				[
					"Die Erstklässler können noch nicht schreiben.",
					[
						["Die Großen schreiben dafür sehr schön.", "Den Kleinen hilft das nicht."],
						["Das Eintragen dauert nur Sekunden.", "Das war die Antwort auf den ersten Einwand."],
						["Für sie kleben wir Bilder der Spiele auf.", "Damit können auch die Kleinen mitmachen.", true],
					],
				],
			],
			"Gut, eine Woche bin ich dabei.",
			"Du hast jeden Einwand einzeln beantwortet. Das überzeugt mehr als lautes Reden.",
		),
	],
	tips: [
		"Ein Appell braucht zwei Dinge: was zu tun ist und warum.",
		"Welcher Satz erklärt, wobei die Liste hilft?",
		"Bei welcher Bitte weißt du genau, was du tun sollst?",
	],
	slips: [
		"Lauter wird es dadurch schon, überzeugender nicht.",
		"Das Beispiel muss zum selben Vorschlag gehören.",
	],
	jobs: ["Ergänze Evas Vorschlag um Grund und Appell.", "Antworte Sam und schlag eine Probewoche vor."],
	starts: ["Ich bin für …", "So können wir …", "Lasst uns …"],
	own: tap(
		"reason",
		"Mira möchte lüften. Tippe den Teil an, der den Grund nennt.",
		["Wir sollten ein Fenster öffnen,", "denn die Luft ist stickig.", "Machst du es bitte auf, Tom?"],
		[1],
		"„Denn“ leitet den Grund ein. Davor steht die Behauptung, danach der Appell an Tom.",
		"Welcher Teil antwortet auf die Frage „Warum?“?",
	),
	bonus: [
		tap(
			"weak",
			"Vorschlag im Klassenrat: „Der Schulhof braucht eine große Uhr.“\nWelche zwei Sätze stützen den Vorschlag nicht?",
			[
				"Viele kommen zu spät, weil sie die Zeit nicht sehen.",
				"Beim Spielen überhört man leicht den Gong.",
				"Uhren gibt es seit vielen Hundert Jahren.",
				"Am Montag fragten mich fünf Kinder nach der Uhrzeit.",
				"Meine Armbanduhr ist blau.",
			],
			[2, 4],
			"Dass Uhren alt sind und eine davon blau ist, erklärt nicht, wozu der Hof eine braucht. Die anderen Sätze sind Gründe oder ein passendes Beispiel.",
			"Setz hinter den Vorschlag „weil“ und lies den Satz weiter. Ergibt es einen Grund?",
		),
		choice(
			"counter",
			"Tom schlägt vor: „Wir verlegen die Lesestunde in den Park.“ Aylin wendet ein: „Und wenn es regnet?“\nWelche Antwort geht darauf ein?",
			"Dann lesen wir wie bisher im Klassenzimmer.",
			[
				"Im Park ist die Luft aber viel frischer als bei uns im Klassenzimmer.",
				"Du magst wohl keine Parks.",
				"Es ist doch nur eine Stunde in der Woche, das schaffen wir schon.",
			],
			"Aylin fragt nach dem Regen, und nur diese Antwort sagt, was dann geschieht. Frische Luft ist ein neuer Grund, keine Antwort.",
			"Wovor hat Aylin Sorge? Such die Antwort, nach der diese Sorge weg ist.",
		),
	],
};

/* ---------- Figuren durch Spiel verstehen ---------- */
const szenisch: StudioLesson = {
	id: "d6-szenisch",
	picture: hallBook,
	explore: {
		kind: "tune",
		controls: [
			{ id: "h", label: "Das Heft", stops: ["locker", "eng am Körper"] },
			{ id: "b", label: "Der Blick", stops: ["zu Jo", "zur Tür"] },
			{ id: "s", label: "Die Stimme", stops: ["laut", "leise"] },
		],
		start: [0, 0, 0],
		read: ([h, b, s]) =>
			h + b + s === 3
				? "So sieht Unsicherheit aus: Sam klammert, schaut weg und spricht leise."
				: h + b + s === 0
					? "Sam steht offen da und fordert laut. Das wirkt entschlossen."
					: h + b + s === 1
						? "Etwas wackelt schon. Zwei Zeichen wirken noch entschlossen."
						: "Fast! Ein Zeichen passt noch nicht zu einem unsicheren Sam.",
		goal: ([h, b, s]) => h + b + s === 3,
	},
	finalLook: "h1 b1 s1",
	again: "Die Szene mit dem Heft noch einmal lesen",
	headline: "Heft ohne Namen sorgt für Streit",
	hook: "Sam hat ein Heft gefunden, Jo will es haben. Stell Sam so ein, dass man die Unsicherheit sieht.",
	found: "Der Text blieb gleich. Heft, Blick und Stimme haben gezeigt, wie es in Sam aussieht.",
	pieces: [
		{
			kind: "text",
			title: "Was will die Figur?",
			text: "Frag vor dem Spielen nach dem Motiv, also dem Wunsch hinter der Handlung. Der Text gibt dir Hinweise.",
			chips: [
				[c("subject", "„Ich bringe es lieber ins Sekretariat.“", "Sam will es sicher abgeben")],
				[c("dative", "„Gib es mir!“", "Jo will es haben")],
			],
		},
		{
			kind: "text",
			title: "Vier Mittel, um etwas zu zeigen",
			text: "Du spielst mit Stimme und Körper. Schon eine kleine Änderung lässt die Figur anders wirken.",
			chips: [
				[c("verb", "leise, stockend", "Stimme"), c("place", "zur Tür zeigen", "Gestik")],
				[c("time", "Stirn runzeln", "Mimik"), c("start", "aufrecht stehen", "Haltung")],
			],
		},
		{
			kind: "text",
			title: "Beobachte die Figur, nicht das Kind",
			text: "Sag, was du gesehen hast und wie es wirkt. „Jo ist gemein“ beschreibt nichts, was man ändern könnte.",
			leads: true,
			chips: [
				[c("fact", "Jo verschränkt die Arme.", "gesehen")],
				[c("end", "Das wirkt abweisend.", "Wirkung")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Womit wird gespielt?",
			"Ordne die Regieanweisungen den vier Mitteln zu.",
			[
				["voice", "Stimme", "verb"],
				["face", "Mimik", "time"],
				["hands", "Gestik", "place"],
				["body", "Haltung", "start"],
			],
			[
				["spricht stockend", "voice", "Das hört man."],
				["wird plötzlich laut", "voice", "Das hört man."],
				["zieht die Augenbrauen hoch", "face", "Das geschieht im Gesicht."],
				["winkt ab", "hands", "Dafür braucht man die Hand."],
				["zeigt auf das Heft", "hands", "Eine Bewegung mit Arm und Hand."],
				["steht kerzengerade da", "body", "Das betrifft den ganzen Körper."],
			],
			"Mimik im Gesicht, Gestik mit den Händen, Haltung im ganzen Körper, dazu die Stimme.",
		),
		place(
			"rows",
			"Fülle den Beobachtungsbogen",
			"Der Bogen im Bild hat schon eine Zeile. Ordne zwei weitere Beobachtungen zu Sam ein.",
			[
				["means", "Mittel", "verb"],
				["spot", "Stelle", "place"],
				["effect", "Wirkung", "end"],
			],
			[
				["leise Stimme", "means", "Das hört man. Es ist ein Mittel."],
				["Blick zur Tür", "means", "Das sieht man. Es ist ein Mittel."],
				["bei „Ich bringe es lieber …“", "spot", "Ein Zitat zeigt, wo in der Szene du gerade bist."],
				["nach Jos „Gib es mir!“", "spot", "Damit findet man die Stelle wieder."],
				["unsicher", "effect", "So kommt die Figur bei dir an."],
				["möchte gern weg", "effect", "Das schließt du aus dem, was du siehst."],
			],
			"Mit Mittel, Stelle und Wirkung weiß Sam genau, was angekommen ist.",
			{ picture: watchSheet, look: "0" },
		),
		mixer(
			"Schreib die Szene weiter",
			"Aus dem Streit soll Zusammenarbeit werden. Was passt?",
			["h0 b0 s0", "h1 b0 s0", "h1 b1 s0", "h1 b1 s1"],
			[
				[
					"Sam sagt:",
					[
						["„Das Heft gehört Lea, das weiß ich.“", "Im Heft steht kein Name. Woher sollte Sam das wissen?"],
						["„Komm, wir geben es zusammen ab.“", "Das passt zu Sams Wunsch und bezieht Jo ein.", true],
					],
				],
				[
					"Jo",
					[
						["löst die verschränkten Arme.", "Man sieht: Der Widerstand lässt nach.", true],
						["dreht Sam den Rücken zu.", "Das zeigt noch mehr Abwehr."],
					],
				],
				[
					"und antwortet",
					[
						["scharf: „Von mir aus.“", "Der scharfe Ton passt nicht zu den gelösten Armen."],
						["ruhig: „Gut, ich komme mit.“", "Stimme und Körper sagen jetzt dasselbe.", true],
					],
				],
			],
			"Der Konflikt löst sich, ohne dass jemand plötzlich etwas weiß, was nicht im Text steht.",
		),
	],
	tips: [
		"Such den Satz mit etwas Sichtbarem und seiner Wirkung.",
		"Was ist mit den Figuren möglich, ohne Neues zu erfinden?",
		"Welche Angaben könnte Sam beim nächsten Spielen nutzen?",
	],
	slips: [
		"Das ist ein Urteil über Jo. Was hast du gesehen?",
		"Hier wird das spielende Kind bewertet, nicht die Figur beschrieben.",
	],
	jobs: ["Schreib zwei Regieanweisungen für Sam.", "Schreib die Szene um und gib dem Publikum einen Beobachtungsauftrag."],
	starts: ["Sam hält das Heft …", "Das zeigt, dass …", "Beobachtet, ob …"],
	own: choice(
		"direct",
		"Sam soll diesmal entschlossen wirken. Mit welcher Anweisung kann das Kind etwas anfangen, das Sam spielt?",
		"Steh aufrecht und schau Jo beim Sprechen an.",
		["Weich einen Schritt zurück und murmle.", "Sei einfach mutiger."],
		"Aufrecht stehen und anschauen kann man spielen. „Sei mutiger“ sagt nicht, womit man es zeigt, und Zurückweichen wirkt unsicher.",
		"Welche Anweisung kannst du sofort vormachen?",
	),
	bonus: [
		choice(
			"irony",
			"Jo sagt: „Na toll.“ Alle sollen merken, dass Jo sich nicht freut.\nWie spielt Jo den Satz?",
			"gedehnt, mit einem Blick zur Decke",
			[
				"hell und schnell, mit offenen Armen",
				"laut lachend, mit einem Klaps auf Sams Schulter",
				"flüsternd, mit leuchtenden Augen",
			],
			"Die Wörter klingen nach Freude. Der gedehnte Ton und der Blick zur Decke sagen das Gegenteil. So versteht das Publikum, was gemeint ist.",
			"Sag den Satz laut, während du genervt bist. Was machen Stimme und Augen?",
		),
		tap(
			"toofar",
			"Vier Kinder deuten die Szene mit dem Heft. Dort weiß Jo angeblich, wem es gehört, und Sam zögert.\nWelche zwei Deutungen lassen sich mit dem Text nicht begründen?",
			[
				"Sam ist sich nicht sicher, ob Jo recht hat.",
				"Jo hat das Heft gestern selbst verloren.",
				"Jo ärgert sich über Sams Antwort.",
				"Sam und Jo waren früher beste Freunde.",
			],
			[1, 3],
			"Von einem verlorenen Heft und einer alten Freundschaft steht nichts da. Sams Zögern und Jos verschränkte Arme stützen dagegen die anderen beiden.",
			"Such zu jeder Deutung einen Satz aus der Szene. Bei welchen findest du keinen?",
		),
	],
};

export const SPRECHEN: StudioLesson[] = [
	hoerbericht,
	feedback,
	vorlesen,
	freiSprechen,
	kurzvortrag,
	gespraech,
	diskutieren,
	szenisch,
];
