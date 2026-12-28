// Funkbrücke: Sprechen und Zuhören.
import {
	crossing,
	deskTalk,
	doorCase,
	hallBook,
	ropeGame,
	ruleTalk,
	swapSlide,
	townMap,
	TURNS,
	watchSheet,
	yardZones,
} from "../scenes/funkbruecke";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, spot, talk, tap, tune, write } from "./make";

/* ---------- Gehörtes als Wegskizze sichern ---------- */
const arms = ["Schultor", "Bücherei", "Park", "Turnhalle"];
const from = ["vom Schultor", "von der Bücherei", "vom Park", "von der Turnhalle"];
const into = ["zum Schultor", "zur Bücherei", "zum Park", "zur Turnhalle"];
const bends = ["links", "geradeaus", "rechts"];
/** Is this the way from one arm of the crossing to another? */
const leads = (start: string, end: string) => (s: number[]) =>
	arms[s[0]] === start && arms[TURNS[s[0]][s[1]]] === end;
const wegeHoeren: StudioLesson = {
	id: "d6-wege-hoeren",
	picture: townMap,
	explore: {
		kind: "slide",
		from: "Schultor",
		to: "Ziel",
		label: "Mias Weg durch die Stadt",
		stops: [
			"Mia steht am Schultor. Vor ihr plätschert ein Brunnen.",
			"Geradeaus bis zum Brunnen. Und jetzt?",
			"Am Brunnen links ab.",
			"An der Bücherei vorbei. Ist es noch weit?",
			"Nein! Gleich dahinter liegt rechts die Tür zum Jugendzentrum.",
		],
		goal: 4,
	},
	finalLook: "4",
	again: "Die Wegbeschreibung noch einmal lesen",
	headline: "Mia findet hin, ohne zu suchen",
	hook: "Mia ist neu hier und sucht das Jugendzentrum. Schieb sie los und merk dir jede Abzweigung.",
	found: "Start, Richtung, Ort, Ziel: Mehr braucht deine Skizze nicht. Jetzt musst du all das nur noch heraushören.",
	pieces: [
		{
			kind: "listen",
			title: "Erstes Hören: Wo fängt es an, wo hört es auf?",
			text: "Eine Computerstimme beschreibt den Weg. Hör nur auf zwei Dinge: den Start und das Ziel.",
		},
		{
			kind: "listen",
			title: "Zweites Hören: Zeichne mit!",
			text: "Mal für jede Richtung einen Pfeil und für jeden Ort ein Wort. Eine Angabe brauchst du gar nicht.",
			cues: [
				[0, "0"],
				[1.4, "1"],
				[3.4, "2"],
				[4.8, "3"],
				[6.5, "4"],
				[10.2, "5"],
			],
		},
		{
			kind: "text",
			title: "Lücke? Frag nach!",
			text: "Fehlt etwas, rate nicht. Frag nach genau dieser Stelle, dann kann die andere Person sie füllen.",
			chips: [
				[c("fact", "Brunnen → links", "gehört")],
				[c("time", "Meinst du links aus meiner Sicht?", "nachgefragt")],
				[c("guess", "Wird schon rechts sein.", "geraten")],
			],
		},
	],
	rounds: [
		spot(
			"Hast du gut zugehört?",
			"Tippe im Plan auf den Ort, der gemeint ist.",
			"0",
			[
				["gate", 600, 366, "das Schultor", 36],
				["well", 600, 256, "der Brunnen", 40],
				["books", 422, 134, "die Bücherei", 74, 98],
				["youth", 158, 134, "das Jugendzentrum", 76, 150],
				["park", 728, 180, "die Baustelle am Park", 62, 66],
			],
			[
				["Hier beginnt der Weg.", "gate", "Wie hieß der erste Satz der Stimme?"],
				["Hier wechselst du die Richtung.", "well", "Bis dorthin ging es geradeaus."],
				["Daran gehst du nur vorbei.", "books", "Du gehst nicht hinein. Das Ziel liegt direkt dahinter."],
				["Diesen Ort lässt du in der Skizze weg.", "park", "Welche Stelle „betrifft diesen Weg nicht“?"],
			],
			"Start, Abzweigung, Merkpunkt, und eine Angabe zum Weglassen: Deine Ohren funktionieren.",
		),
		tune(
			"Links ist nicht immer links",
			"Du siehst Mia von oben. Ihr linker Handschuh ist rot. Schick sie auf dem Plan zum Ziel.",
			[
				{ id: "f", label: "Mia kommt", stops: from },
				{ id: "g", label: "und geht", stops: bends },
			],
			[0, 1],
			(s) => `Mia kommt ${from[s[0]]}, geht ${bends[s[1]]} und kommt ${into[TURNS[s[0]][s[1]]]}.`,
			[
				["Vom Schultor zur Bücherei", leads("Schultor", "Bücherei"), "Stell den Start ein und schau auf den roten Handschuh."],
				["Von der Turnhalle zur Bücherei", leads("Turnhalle", "Bücherei"), "Jetzt schaut Mia nach unten. Welcher Handschuh zeigt zur Bücherei?"],
				["Vom Park zum Schultor", leads("Park", "Schultor"), "Mia schaut zur Bücherei. Auf welcher Seite liegt das Schultor?"],
			],
			"Zweimal zur Bücherei: erst links, dann rechts! Es kommt darauf an, wohin Mia gerade schaut.",
			{ picture: crossing },
		),
		talk(
			"Opa erklärt den Weg zum Eis",
			"Du bist Mia. Opa beschreibt dir den Weg zur Eisdiele. Frag nach, sobald etwas fehlt.",
			"opa",
			"mia",
			[
				[
					"Geh einfach die Straße runter, und dann musst du links.",
					[
						["Wo genau biege ich links ab?", "Du fragst nach der Stelle, die fehlt.", true],
						["Links, alles klar!", "Links gibt es viele Straßen. Welche meint Opa?"],
						["Welche Sorten haben die denn?", "Erst musst du hinkommen."],
					],
				],
				[
					"Ach so, an der Ampel. Dann siehst du die Eisdiele gleich.",
					[
						["Ich finde sie bestimmt.", "Vielleicht. Eine kurze Frage spart dir das Suchen."],
						["Auf welcher Straßenseite ist sie?", "Damit weißt du, wohin du schauen musst.", true],
						["Warum steht dort eine Ampel?", "Das hilft dir nicht auf dem Weg."],
					],
				],
				[
					"Auf der rechten Seite, neben der Post.",
					[
						["Danke, bis später!", "Eine letzte Probe fehlt noch: Hast du alles richtig verstanden?"],
						["Und wo ist die Post von gestern?", "Opa meint ein Gebäude, keinen Brief."],
						["Also: an der Ampel links, dann rechts neben der Post?", "Wer wiederholt, merkt sofort, ob alles stimmt.", true],
					],
				],
			],
			"Genau so! Und bring mir eine Kugel Zitrone mit.",
			"Zwei gezielte Fragen, einmal wiederholt: So kommt das Eis nicht zu spät.",
		),
	],
	tips: [
		"Such die Frage, auf die „links“ oder „rechts“ die Antwort wäre.",
		"Folge der Stimme Wort für Wort. Welche Notiz geht denselben Weg?",
		"Du hast eben Mia von oben gesehen. Wovon hing links ab?",
	],
	slips: [
		"Das ist geraten. Vielleicht landest du am Park statt am Ziel.",
		"Eine echte Frage, aber sie bringt dich am Brunnen nicht weiter.",
	],
	jobs: ["Zeichne den Weg mit Pfeilen und beschreib ihn.", "Schick ein neues Kind vom Brunnen aus richtig los."],
	starts: ["Vom Schultor aus …", "Am Brunnen …", "Direkt dahinter …"],
	own: tap(
		"extra",
		"Du zeichnest den Weg zum Freibad mit.\nWelche zwei Angaben kommen nicht in die Skizze?",
		[
			"Geh am Kiosk vorbei",
			"und dann rechts.",
			"Der Kiosk hat heute zu.",
			"Hinter der Brücke",
			"liegt links das Freibad.",
			"Dort gibt es gute Pommes.",
		],
		[2, 5],
		"Kiosk, Brücke und Freibad sind Orte auf dem Weg. Ob der Kiosk offen ist und was die Pommes taugen, ändert den Weg nicht.",
		"Frag bei jedem Stück: Laufe ich ohne diese Angabe falsch?",
	),
	bonus: [
		choice(
			"back",
			"Mia geht vom Jugendzentrum denselben Weg zurück zum Schultor. Was tut sie am Brunnen?",
			"Sie geht rechts, denn sie kommt jetzt aus der anderen Richtung.",
			[
				"Sie geht links, denn am Brunnen ging es auch vorhin links.",
				"Sie geht geradeaus, denn das Schultor liegt hinter dem Brunnen.",
				"Sie geht links, denn die Bücherei steht noch am selben Platz.",
			],
			"Auf dem Hinweg kam Mia vom Schultor und bog links ab. Zurück kommt sie von der Bücherei. Das Schultor liegt nun auf ihrer rechten Seite.",
			"Dreh den Plan in Gedanken so, dass du von der Bücherei zum Brunnen schaust.",
		),
		write(
			"third",
			"„Vom Bahnhof bis zur Kirche, dort nach rechts. Dann nimmst du die zweite Straße links. Nein, Moment, die ist gesperrt: also die gleich danach!“\nIn die wievielte Straße biegst du links ein? Schreib nur dieses eine Wort.",
			["dritte", "die dritte", "in die dritte", "die 3.", "3."],
			"Beim Sprechen verbessern sich Leute oft. Dann gilt, was am Schluss gesagt wird. Nach der zweiten Straße kommt die dritte. Wer zu früh weghört, steht vor der Sperre.",
			"Achte auf „Nein, Moment“. Was gilt danach?",
		),
	],
};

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
			text: "Eine Computerstimme liest den Bericht. Hör nur zu und merk dir, was geschah und wie es ausging.",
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
			["Wer", "wer"],
			"Betont ist die Person, also lautet die Frage „Wer?“. Mit Betonung auf „Koffer“ hieße die Frage: Was hast du gefunden?",
			"Das betonte Wort ist die Antwort. Wonach wurde gefragt: nach Ort, Zeit, Ding oder Person?",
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
				["book", 304, 146, "rotes Buch, der erste Kasten", 100, 66],
				["token", 494, 146, "runde Marke in der Mitte", 100, 70],
				["new", 684, 146, "blaues Buch, der letzte Kasten", 100, 66],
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
			"Musikraum am Vormittag: Ada probt bis 10 Uhr leise Gitarre. Zoe tanzt ab 10:30 Uhr. Tim will laut trommeln und niemanden stören.\nWas passt für alle drei?",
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
			"boxes",
			"Der Beobachtungsbogen",
			"Im Bild steht schon eine Zeile. Ergänze zwei weitere zu Sam.",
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

/* ---------- Mit Fragen Zusammenhänge erschließen ---------- */
const interview: StudioLesson = {
	id: "d6-interview",
	picture: deskTalk,
	explore: {
		kind: "choose",
		options: [
			{ text: "„Wie läuft die Ausleihe ab?“", say: "„In der Pause wählen Kinder ein Buch und melden es am Tisch an.“" },
			{ text: "„Warum gibt es eine Schlange?“", say: "„Viele kommen erst kurz vor dem Klingeln.“" },
			{ text: "„Was folgt daraus?“", say: "„Manche schaffen die Ausleihe dann nicht mehr.“" },
			{ text: "„Die Pause ist doch viel zu kurz?“", say: "Frau Kaya nickt nur. Hat sie das wirklich so gemeint?" },
		],
	},
	finalLook: "2",
	again: "Das Interview noch einmal lesen",
	headline: "Drei Fragen erklären die Schlange",
	hook: "Deniz hat ein Mikrofon und vier Fragen. Welche bringt etwas Neues ans Licht? Probiere alle aus.",
	found: "Drei Fragen holen Ablauf, Grund und Folge hervor. Die vierte legt Frau Kaya die Antwort in den Mund.",
	pieces: [
		{
			kind: "text",
			title: "Ablauf, Ursache, Folge",
			text: "Drei Fragen reichen, um eine Sache zu verstehen: Wie geht es? Warum ist es so? Was kommt dabei heraus?",
			leads: true,
			chips: [
				[c("start", "Wie läuft es ab?", "Ablauf")],
				[c("middle", "Wodurch entsteht das?", "Ursache")],
				[c("end", "Was folgt daraus?", "Folge")],
			],
		},
		{
			kind: "text",
			title: "Drei Sorten Fragen",
			text: "Offene Fragen lassen erzählen, geschlossene klären etwas Kurzes. Eine Suggestivfrage verrät schon, was du hören willst. Lass sie weg.",
			chips: [
				[c("fact", "Was machst du in der Pause?", "offen")],
				[c("time", "Bist du in der 6b?", "geschlossen")],
				[c("guess", "Dir ist doch auch langweilig?", "suggestiv")],
			],
		},
		{
			kind: "text",
			title: "Fair fragen, genau notieren",
			text: "Sag, wofür du fragst, und frag, ob die Person einverstanden ist. Schreib auf, was sie gesagt hat, und nicht, was du dir dazu denkst.",
			chips: [
				[c("fact", "„Viele kommen kurz vor dem Klingeln.“", "gesagt")],
				[c("guess", "Die trödeln alle.", "Deutung")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Fragen-Sortierer",
			"Offen, geschlossen oder suggestiv? Ordne die Fragen.",
			[
				["open", "offen", "fact"],
				["closed", "geschlossen", "time"],
				["push", "suggestiv", "guess"],
			],
			[
				["Wie verbringst du den Nachmittag?", "open", "Hier kann jemand lange erzählen."],
				["Was ärgert dich im Schulbus?", "open", "Darauf reicht kein Ja oder Nein."],
				["Hast du ein Fahrrad?", "closed", "Ja oder nein: Mehr will die Frage nicht wissen."],
				["Wann beginnt die Probe?", "closed", "Eine Uhrzeit genügt als Antwort."],
				["Du magst doch bestimmt auch Hunde?", "push", "Achte auf „doch bestimmt“. Welche Antwort wird erwartet?"],
				["Findest du nicht auch, dass es hier zieht?", "push", "„Nicht auch“ schiebt dich zu einem Ja."],
			],
			"„Doch“, „bestimmt“, „nicht auch“: An solchen Wörtern erkennst du die Schubser.",
		),
		talk(
			"Der neue Trinkbrunnen",
			"Du bist Deniz. Befrag die Hausmeisterin für die Pausenpost: erst Ablauf, dann Ursache, dann Folge.",
			"care",
			"deniz",
			[
				[
					"Schieß los, ich habe fünf Minuten Zeit.",
					[
						["Der Brunnen ist doch super, oder?", "So legst du ihr die Antwort in den Mund."],
						["Wie funktioniert der neue Brunnen?", "Damit fragst du nach dem Ablauf.", true],
						["Ist er blau?", "Das siehst du selbst. Was weiß nur sie?"],
					],
				],
				[
					"Hebel drücken, dann läuft kaltes Wasser. Nur am Montag bleibt er bis zur Pause aus.",
					[
						["Montage sind schrecklich, stimmt’s?", "Das ist deine Meinung. Du willst etwas erfahren."],
						["Danke. Wie lange arbeiten Sie schon hier?", "Gerade wurde es spannend. Bleib beim Montag!"],
						["Wodurch kommt das?", "Kurz und genau: Du fragst nach der Ursache.", true],
					],
				],
				[
					"Das Wasser steht über das Wochenende in der Leitung. Ich spüle sie am Montag erst durch.",
					[
						["Welche Folgen hat das für die Kinder?", "Jetzt fehlt nur noch, was daraus folgt.", true],
						["Also ist der Brunnen dauernd kaputt?", "Das hat sie nicht gesagt."],
						["Haben Sie das Spülen etwa vergessen?", "Das ist ein Vorwurf. Sie hat gerade das Gegenteil erklärt."],
					],
				],
			],
			"Am Montag bringen sie besser eine volle Flasche mit. Schreib das ruhig in die Zeitung!",
			"Ablauf, Ursache, Folge: Dein Artikel ist so gut wie fertig.",
		),
		mixer(
			"Drei Schubser werden fair",
			"Such zu jeder Suggestivfrage eine neutrale Fassung.",
			null,
			[
				[
					"„Du liest doch gern?“ wird zu:",
					[
						["„Was liest du zurzeit?“", "Diese Frage setzt voraus, dass die Person gerade etwas liest."],
						["„Welche Rolle spielt Lesen für dich?“", "Viel, wenig, gar keine: Jede Antwort ist möglich.", true],
						["„Liest du etwa nicht gern?“", "„Etwa nicht“ schubst genauso, nur in die andere Richtung."],
					],
				],
				[
					"„Der Test war doch viel zu schwer?“ wird zu:",
					[
						["„Wie schwer fandest du den Test?“", "Von ganz leicht bis ganz schwer passt jede Antwort.", true],
						["„Warum war der Test zu schwer?“", "Hier steht „zu schwer“ schon fest."],
						["„War der Test unfair?“", "Jetzt bringst du ein neues Urteil hinein."],
					],
				],
				[
					"„Du kommst sicher auch zum Fest?“ wird zu:",
					[
						["„Du kommst nicht zum Fest?“", "Das klingt nach einem Vorwurf."],
						["„Alle kommen zum Fest, du auch?“", "Mit „alle“ machst du Druck."],
						["„Was hast du am Tag des Festes vor?“", "Niemand muss sich rechtfertigen.", true],
					],
				],
			],
			"Dreimal ohne Druck gefragt. Jetzt kannst du den Antworten trauen.",
		),
	],
	tips: [
		"Auf welche Frage könnte jemand ganz verschieden antworten?",
		"Wer sind „alle“? Und woher weiß man das?",
		"Frag nach dem Wort, das du nicht verstanden hast.",
	],
	slips: [
		"„Nicht auch“ schiebt die andere Person in eine Richtung.",
		"„Doch sicher“ verrät, welche Antwort du dir wünschst.",
	],
	jobs: ["Entwirf drei Fragen: Ablauf, Ursache, Folge.", "Fass das Interview zusammen und frag noch einmal nach."],
	starts: ["Wie läuft … ab?", "Wodurch entsteht …?", "Welche Folgen hat …?"],
	own: tap(
		"effect",
		"Tippe die zwei Fragen an, die nach einer Folge fragen.",
		[
			"Was passiert, wenn ein Buch zu spät zurückkommt?",
			"Wo stehen die Comics?",
			"Wozu führt das Gedränge am Tisch?",
			"Wer darf hier ausleihen?",
			"Woher kommen die neuen Bücher?",
		],
		[0, 2],
		"„Was passiert, wenn …“ und „Wozu führt …“ fragen nach dem, was danach kommt. Die anderen fragen nach Ort, Personen und Herkunft.",
		"Eine Folge kommt zeitlich danach. Welche Fragen blicken nach vorn?",
	),
	bonus: [
		choice(
			"hidden",
			"Alle vier Fragen beginnen mit einem W-Wort. Eine schubst trotzdem. Welche?",
			"Warum ist es in der Mensa immer so laut?",
			["Wie erlebst du die Mittagspause?", "Was isst du in der Mensa am liebsten?", "Wann gehst du in die Mensa?"],
			"„Warum ist es immer so laut?“ tut so, als stünde der Lärm schon fest. Wer die Mensa ruhig findet, kann darauf kaum antworten. Ein W-Wort allein macht eine Frage nicht neutral.",
			"Welche Frage behauptet nebenbei etwas, das vielleicht gar nicht stimmt?",
		),
		write(
			"neutral",
			"„Findest du nicht auch, dass unser Schulhof langweilig ist?“\nMach daraus eine neutrale Frage. Beginne mit „Wie findest“.",
			["Wie findest du unseren Schulhof?", "Wie findest du den Schulhof?"],
			"„Wie findest du unseren Schulhof?“ lässt jede Antwort zu. „Nicht auch“ und „langweilig“ mussten weg.",
			"Streich das Urteil und alles, was schubst. Was bleibt übrig?",
		),
	],
};

export const SPRECHEN: StudioLesson[] = [
	wegeHoeren,
	hoerbericht,
	feedback,
	kurzvortrag,
	vorlesen,
	gespraech,
	interview,
	szenisch,
];
