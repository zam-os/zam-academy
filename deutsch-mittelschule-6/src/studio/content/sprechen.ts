// Funkdeck: Sprechen und Zuhören.
import {
	cupRoom,
	goalBoard,
	groupTalk,
	propsRoom,
	slideTalk,
	soundDesk,
	stationHall,
	voiceDesk,
} from "../scenes/funkdeck";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, spot, talk, tap, tune } from "./make";

/* ---------- Einen Kurzvortrag vorbereiten ---------- */
const talkControls = [
	{ id: "p", label: "Sam steht", stops: ["vor der Folie", "daneben"] },
	{ id: "f", label: "Folie", stops: ["ganzer Text", "drei Stichwörter"] },
	{ id: "b", label: "Blick", stops: ["zur Folie", "ins Publikum"] },
];
const vortrag: StudioLesson = {
	id: "d6-vortrag",
	picture: slideTalk,
	explore: {
		kind: "tune",
		controls: talkControls,
		start: [0, 0, 0],
		read: ([p, f, b]) =>
			!p && !f && !b
				? "Die drei Termine stimmen. Nur kann sie niemand lesen."
				: !p
					? "Sam verdeckt noch einen Teil der Folie."
					: !f
						? "Jetzt ist die Folie frei. Der Text ist aber viel zu klein."
						: !b
							? "Gut lesbar! Sam spricht aber noch mit der Wand."
							: "Alle sehen den Plan, und Sam sieht alle Gesichter.",
		goal: ([p, f, b]) => p + f + b === 3,
	},
	finalLook: "p1 f1 b1",
	again: "Sams Kurzvortrag noch einmal lesen",
	headline: "Drei Wörter schlagen eine volle Folie",
	hook: "Sams Angaben stimmen alle. Trotzdem versteht niemand etwas. Stell so lange um, bis alle mitkommen.",
	found:
		"Der Inhalt war von Anfang an richtig. Geholfen haben drei andere Dinge: Platz, Schriftgröße und Blick. Prüfe sie einzeln.",
	pieces: [
		{
			kind: "text",
			title: "Inhalt und Vortrag sind zweierlei",
			text: "Richtige Termine bleiben richtig, auch wenn man sie schlecht sieht. Sag deshalb zuerst, was schon stimmt.",
			chips: [
				[c("fact", "Die drei Termine stimmen.", "Inhalt")],
				[c("place", "Die Schrift war zu klein.", "Vortrag")],
			],
		},
		{
			kind: "text",
			title: "Drei Teile einer Rückmeldung",
			text: "Nenne, was du beobachtet hast. Erkläre die Wirkung. Schlage dann einen Schritt vor, den Sam wirklich tun kann.",
			leads: true,
			chips: [
				[c("start", "Du standst vor dem Plan.", "Beobachtung")],
				[c("middle", "Ich konnte den Treffpunkt nicht lesen.", "Wirkung")],
				[c("end", "Stell dich daneben.", "Vorschlag")],
			],
		},
		{
			kind: "text",
			title: "Die Folie hilft, sie spricht nicht",
			text: "Wenige große Stichwörter reichen. Den Rest erzählst du. So bleibt dein Blick frei für die Zuhörenden.",
			look: "p1 f1 b1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Rückmeldung in drei Teilen",
			"Was ist Beobachtung, was Wirkung, was Vorschlag?",
			[
				["seen", "Beobachtung", "start"],
				["effect", "Wirkung", "middle"],
				["step", "Vorschlag", "end"],
			],
			[
				["Du hast den Text abgelesen.", "seen", "Das hat man gesehen und gehört. Es ist noch keine Folge."],
				["Du hast kaum ins Publikum geschaut.", "seen", "Das konnten alle beobachten."],
				["Dadurch wurde ich unaufmerksam.", "effect", "„Dadurch“ zeigt eine Folge für die Zuhörenden."],
				["So blieb der Treffpunkt unklar.", "effect", "Hier steht, was bei den anderen ankam."],
				["Zeig nur drei große Stichwörter.", "step", "Das kann Sam beim nächsten Mal tun."],
				["Erkläre den Treffpunkt mit eigenen Worten.", "step", "Das ist eine Bitte für den nächsten Vortrag."],
			],
			"Mit diesen drei Teilen weiß Sam genau, was zu tun ist.",
		),
		mark(
			"chat",
			"Drei Nachrichten helfen nicht",
			"Sam bekommt Rückmeldungen. Tippe auf die drei, mit denen Sam nichts anfangen kann.",
			[
				["Dein Ablauf war klar: erst Lesen, dann Tauschen.", "Das nennt eine genaue Stärke. Es hilft."],
				["War halt langweilig.", "Genau: Es fehlt, welche Stelle gemeint ist.", true],
				["Bei Termin zwei hast du zu leise gesprochen.", "Hier steht eine Stelle, die Sam ändern kann."],
				["Du kannst einfach nicht vortragen.", "Genau: Das trifft den Menschen und nennt keinen Schritt.", true],
				["Zeig beim nächsten Mal auf den Plan.", "Das ist ein klarer Vorschlag."],
				["Super, alles top!", "Genau: Das klingt nett, sagt aber nicht, was gelungen ist.", true],
			],
			"Lob und Kritik helfen erst, wenn eine Stelle dabeisteht.",
		),
		mixer(
			"Sams zweiter Versuch",
			"Wähle die Vorschläge, mit denen der Vortrag gelingt.",
			["p0 f0 b0", "p1 f0 b0", "p1 f1 b0", "p1 f1 b1"],
			[
				[
					"Beim Zeigen",
					[
						["stell dich seitlich hin.", "Jetzt sieht jeder die ganze Folie.", true],
						["bleib dicht vor der Folie.", "Dann bleibt der Plan verdeckt."],
					],
				],
				[
					"Auf die Folie",
					[
						["kommt der ganze Text.", "Den liest niemand mit, und zuhören kann man dabei auch nicht."],
						["kommen drei Stichwörter.", "Groß und schnell zu lesen.", true],
					],
				],
				[
					"Bei der Frage nach dem Treffpunkt",
					[
						["sag: „Steht doch da.“", "Damit bleibt die Frage offen."],
						["antworte und schau die Person an.", "So merkt Sam, ob die Antwort angekommen ist.", true],
					],
				],
			],
			"Dieselben Termine, und diesmal kommen sie an.",
		),
	],
	tips: [
		"Suche die Antwort, die etwas Richtiges stehen lässt und etwas verbessert.",
		"Welcher Anfang handelt von der Leseaktion selbst?",
		"Was kann man auch aus der letzten Reihe lesen?",
	],
	slips: [
		"Die Angaben stimmen doch. Verdeckt war nur die Folie.",
		"Schnelleres Sprechen macht den Plan nicht sichtbar.",
	],
	jobs: [
		"Schreib Sam eine Rückmeldung mit drei Teilen.",
		"Plane einen Vortrag von zwei Minuten und einen Bogen für die Rückmeldung.",
	],
	starts: ["Gut gelungen ist …", "Mir ist aufgefallen, dass …", "Beim nächsten Mal kannst du …"],
	own: order(
		"feedback",
		"Bring die Rückmeldung an Sam in eine sinnvolle Reihenfolge.",
		[
			"Deine drei Termine sind richtig.",
			"Bei Termin drei standst du vor dem Plan.",
			"Deshalb konnte ich den Treffpunkt nicht lesen.",
			"Stell dich beim nächsten Mal daneben.",
		],
		"Erst die Stärke, dann Beobachtung und Wirkung, am Ende der Vorschlag. „Deshalb“ schließt an die Beobachtung an.",
		"Womit fängst du an, damit Sam gern weiterliest?",
	),
	bonus: [
		choice(
			"criterion",
			"Elif schreibt in ihren Rückmeldebogen: „War der Vortrag gut?“\nWelche Frage lässt sich besser beobachten?",
			"Konnte man jedes Stichwort von hinten lesen?",
			["Hat der Vortrag allen gefallen?", "War Sam auf den Vortrag auch wirklich gut vorbereitet?"],
			"Ob man ein Stichwort lesen kann, sieht jeder sofort. Gefallen und Vorbereitung kann man nur vermuten.",
			"Welche Frage könntest du mit einem Blick zur Tafel beantworten?",
		),
		tap(
			"cut",
			"Sam hat zwei Minuten Zeit. Das Thema ist der Ablauf der Leseaktion.\nWelche zwei Punkte gehören nicht in den Vortrag?",
			[
				"Wann sich alle treffen",
				"Wie Sam die Schriftart ausgesucht hat",
				"Was man mitbringen soll",
				"Welches Buch Sam im Sommer gelesen hat",
			],
			[1, 3],
			"Schriftart und Sommerbuch sagen nichts über den Ablauf. Treffzeit und Mitbringen braucht dagegen jeder, der mitmacht.",
			"Frag bei jedem Punkt: Braucht das jemand, der zur Leseaktion kommen will?",
		),
	],
};

/* ---------- Erzählen und wirkungsvoll vorlesen ---------- */
const voice = [
	{ id: "t", label: "Tempo", stops: ["langsam", "mittel", "schnell"] },
	{ id: "l", label: "Lautstärke", stops: ["leise", "mittel", "laut"] },
	{ id: "h", label: "Klang", stops: ["weich", "neutral", "hart"] },
];
const vorlesen: StudioLesson = {
	id: "d6-vorlesen",
	picture: stationHall,
	explore: {
		kind: "words",
		slots: [
			"Elif",
			["atmet aus", "weicht zurück"],
			". Sie fragt",
			["hart und schnell", "ruhig und weich"],
			".",
		],
		goal: "a0 b1",
		say: "Passt! Wer erleichtert ausatmet, spricht ruhig und weich.",
		also: {
			"a1 b0": "Auch das passt zusammen: So klingt Misstrauen. Und wie klingt Elif, wenn sie ausatmet?",
			"a1 b1": "Elif weicht zurück und klingt trotzdem freundlich. Das passt noch nicht zusammen.",
			"a0 b0": "Elif atmet auf, klingt aber wütend. Das passt noch nicht zusammen.",
		},
	},
	finalLook: "a0 b1",
	again: "Die Bahnhofsszene noch einmal lesen",
	headline: "Ein Satz, zwei Stimmungen",
	hook: "Elif fragt: „Du bist schon da?“ Finde den Ton, der zu ihrem Körper passt.",
	found:
		"Dieselben vier Wörter klingen erleichtert oder misstrauisch. Welche Lesart stimmt, verrät die übrige Szene.",
	pieces: [
		{
			kind: "text",
			title: "Der Text gibt dir Zeichen",
			text: "„Elif atmete aus“ und „Zum Glück“ zeigen Erleichterung. Such solche Stellen, bevor du laut liest.",
			leads: true,
			chips: [
				[c("fact", "Elif atmete aus.", "Körper"), c("fact", "„Zum Glück.“", "Worte")],
				[c("end", "erleichtert")],
			],
		},
		{
			kind: "text",
			title: "Vom Zeichen zur Stimme",
			text: "Erleichterung klingt ruhig, und die Frage läuft weich aus. Misstrauen klingt kürzer. Das „Du“ ist dann scharf betont.",
			chips: [
				[c("start", "Du bist schon da?", "weich, ruhig")],
				[c("guess", "DU bist schon da?", "kurz, scharf")],
			],
		},
		{
			kind: "text",
			title: "Kein Ton ohne Grund",
			text: "Begründe deine Lesart: Ich spreche langsamer, weil Elif ausatmet. Ohne Hinweis im Text wäre es nur geraten.",
			look: "a1 b0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Hinweis zeigt was?",
			"Sortiere die Textstellen aus verschiedenen Fassungen der Szene.",
			[
				["relief", "erleichtert", "start"],
				["doubt", "misstrauisch", "guess"],
			],
			[
				["Elif atmete aus.", "relief", "Ausatmen löst die Anspannung."],
				["„Zum Glück.“", "relief", "So spricht jemand, dem eine Sorge abgenommen wird."],
				["Ihre Schultern sanken.", "relief", "Die Schultern werden locker, die Angst lässt nach."],
				["Elif wich einen Schritt zurück.", "doubt", "Wer zurückweicht, sucht Abstand."],
				["„Woher hast du ihn?“", "doubt", "Diese Frage klingt nach einem Verdacht."],
				["Sie ließ den Koffer nicht aus den Augen.", "doubt", "So schaut jemand, der noch nicht vertraut."],
			],
			"Körper und Worte zeigen dir die Stimmung, noch bevor du den Mund aufmachst.",
		),
		mark(
			"text",
			"Wo wartest du kurz?",
			"Tippe auf die drei Stellen, nach denen eine längere Pause passt.",
			[
				["Am Bahnhof", "Der Satz geht hier einfach weiter."],
				["blieb Elif vor dem leeren Schalter stehen.", "Ja. Der Ort ist beschrieben, gleich beginnt etwas Neues.", true],
				["„Du bist", "Mitten in der Frage reißt die Pause den Satz auseinander."],
				["schon da?“, fragte sie.", "Ja. Die Frage steht im Raum, und alle warten auf die Antwort.", true],
				["Aus dem Schatten", "Noch weiß man nicht, wer kommt. Lies erst weiter."],
				["trat Jona mit dem gefundenen Koffer.", "Ja. Jetzt sieht Elif den Koffer. Die Pause lässt ihr Zeit.", true],
				["Elif", "Nach einem einzelnen Namen stockt der Satz."],
			],
			"Punkt und Fragezeichen helfen. Am Ende entscheidet der Sinn.",
		),
		tune(
			"Am Regiepult",
			"Stell Tempo, Lautstärke und Klang für drei Stellen ein.",
			voice,
			[1, 1, 1],
			([t, l, h]) =>
				`${["langsam", "mittleres Tempo", "schnell"][t]}, ${["leise", "mittellaut", "laut"][l]}, ${["weich", "neutral", "hart"][h]}`,
			[
				["Elif ist erleichtert: „Zum Glück.“", ([t, l, h]) => t === 0 && l < 2 && h === 0, "Erleichterung klingt langsam, weich und nicht laut."],
				["Jona ruft über drei Gleise: „Elif, warte!“", ([t, l, h]) => l === 2 && t > 0 && h < 2, "Über drei Gleise muss man laut sein. Eilig ist es auch, böse aber nicht."],
				["Elif ist misstrauisch: „Du bist schon da?“", ([t, l, h]) => h === 2 && l < 2 && t > 0, "Misstrauen klingt kurz und hart. Schreien muss Elif dafür nicht."],
			],
			"Drei Stellen, drei Einstellungen. Und jede hat einen Grund im Text.",
			{ picture: voiceDesk },
		),
	],
	tips: [
		"Lies noch einmal, was Elifs Körper macht und was sie sagt.",
		"Welches Verb steht hinter der Rede? Und was passiert gerade?",
		"Wer zurückweicht, fühlt sich nicht sicher.",
	],
	slips: [
		"Für einen wütenden Ruf gibt es in der Szene keinen Hinweis.",
		"Ohne Pausen und Betonung hört niemand, wie es Elif geht.",
	],
	jobs: [
		"Plane zwei Pausen und eine Betonung für Elifs Erleichterung.",
		"Lies beide Fassungen jemandem vor und frage nach der Wirkung.",
	],
	starts: ["Nach „…“ mache ich eine Pause, weil …", "Das Wort „…“ betone ich …"],
	own: choice(
		"reason",
		"Welche Begründung passt zu einer leisen Stimme?",
		"Ich lese leise, weil Jona im Text „flüstert“.",
		["Ich lese leise, weil mir das schon immer besser gefällt.", "Ich lese leise, weil der Satz kurz ist."],
		"„Flüstert“ steht im Text und verlangt eine leise Stimme. Geschmack und Satzlänge sagen nichts über die Figur.",
		"Welche Begründung zeigt auf ein Wort im Text?",
	),
	bonus: [
		choice(
			"stress",
			"„Jona hat den Koffer gefunden“, sagt Elif. „Nicht der Bahnhofsvorsteher.“\nWelches Wort im ersten Satz betonst du?",
			"Jona",
			["Koffer", "gefunden"],
			"Elif stellt zwei Personen gegenüber: Jona und den Bahnhofsvorsteher. Also trägt der Name die Betonung.",
			"Was stellt Elifs zweiter Satz richtig: die Person, die Sache oder die Handlung?",
		),
		tap(
			"signals",
			"Elif presste die Lippen zusammen. Der Zug fuhr ein. „Schön, dass du auch noch kommst.“ Jona stellte den Koffer ab.\nWelche zwei Stellen zeigen, dass Elif den Satz verärgert meint?",
			[
				"Elif presste die Lippen zusammen.",
				"Der Zug fuhr ein.",
				"„… dass du auch noch kommst.“",
				"Jona stellte den Koffer ab.",
			],
			[0, 2],
			"Zusammengepresste Lippen zeigen Ärger. „Auch noch“ macht aus dem netten „Schön“ einen Vorwurf. Zug und Koffer sagen nichts über Elifs Laune.",
			"Das Wort „Schön“ allein täuscht. Achte auf Elifs Gesicht und auf zwei kleine Wörter.",
		),
	],
};

/* ---------- Im Gespräch einen Streit klären ---------- */
const gespraech: StudioLesson = {
	id: "d6-gespraech",
	picture: groupTalk,
	explore: {
		kind: "choose",
		options: [
			{ text: "„Du bist gegen uns!“", say: "Jo macht noch mehr zu. Dabei wissen wir gar nicht, was hinter dem Schweigen steckt." },
			{ text: "„Egal, weiter!“", say: "Die Zeit läuft, aber Jo ist raus. Später fehlt eine Person für die Lesung." },
			{ text: "„Fehlt dir was?“", say: "Jo dreht sich um: Der Text fehlt noch. Das lässt sich lösen!" },
		],
	},
	finalLook: "3",
	again: "Die Szene mit der Gruppe noch einmal lesen",
	headline: "Eine Frage löst verschränkte Arme",
	hook: "Jo verschränkt die Arme und schaut weg. Probiere aus, was Ari sagen könnte.",
	found:
		"Verschränkte Arme können vieles heißen: Ärger, Kälte, eine offene Frage. Nur Nachfragen klärt es.",
	pieces: [
		{
			kind: "text",
			title: "Sehen ist nicht wissen",
			text: "Du siehst Jos Arme und den Blick. Warum Jo so dasteht, siehst du nicht. Sprich deshalb nur über das, was zu sehen ist.",
			chips: [
				[c("fact", "Jo schaut weg.", "gesehen")],
				[c("guess", "Jo ist gegen uns.", "vermutet")],
			],
		},
		{
			kind: "text",
			title: "Einwand aufgreifen",
			text: "Sag zuerst mit eigenen Worten, was Mina möchte. Schlage dann etwas vor, das dazu passt.",
			leads: true,
			chips: [
				[c("start", "Du willst erst den Text kennen.", "Anliegen")],
				[c("end", "Lasst uns fünf Minuten lesen.", "Vorschlag")],
			],
		},
		{
			kind: "text",
			title: "Dein Körper redet mit",
			text: "Dreh dich zur Person und sprich ruhig. Dieselbe Frage klingt über die Schulter gesprochen schnell genervt.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Gesehen oder vermutet?",
			"Was kann man in der Gruppe sehen und hören, was denkt sich jemand dazu?",
			[
				["seen", "gesehen, gehört", "fact"],
				["guess", "nur vermutet", "guess"],
			],
			[
				["Jo verschränkt die Arme.", "seen", "Das können alle am Tisch sehen."],
				["Mina sagt: „Ich möchte erst den Text kennen.“", "seen", "Diesen Satz haben alle gehört."],
				["Ari will sofort verteilen.", "seen", "Das hat Ari so vorgeschlagen."],
				["Jo hat keine Lust.", "guess", "Das könnte sein. Gesagt hat Jo es nicht."],
				["Mina will die Hauptrolle.", "guess", "Davon hat Mina nichts gesagt."],
				["Jo will die Gruppe ärgern.", "guess", "Das ist eine Unterstellung. Niemand hat gefragt."],
			],
			"Über Gesehenes kannst du sprechen. Nach Vermutungen fragst du.",
		),
		talk(
			"Zehn Minuten bis zur Entscheidung",
			"Du bist Ari. Antworte so, dass Jo wieder mitmacht.",
			"jo",
			"ari",
			[
				[
					"(schaut weg und sagt nichts)",
					[
						["Du sagst gerade wenig. Fehlt dir noch etwas?", "Du beschreibst, was du siehst, und fragst.", true],
						["Typisch, du bist immer beleidigt.", "Das ist ein Vorwurf. Jo wird sich eher wegdrehen."],
					],
				],
				[
					"Ich weiß gar nicht, worum es in dem Text geht.",
					[
						["Das hättest du früher sagen können.", "Stimmt vielleicht, hilft aber gerade niemandem."],
						["Du willst ihn also erst kennen. Mina geht es auch so.", "Du gibst Jos Anliegen wieder. Jo merkt: Ich bin nicht allein.", true],
					],
				],
				[
					"Aber wir haben doch nur zehn Minuten!",
					[
						["Dann lesen wir fünf Minuten und verteilen danach.", "So passen Lesen und Entscheiden in die Zeit.", true],
						["Dann liest eben keiner, und ich verteile.", "Damit sind Jos und Minas Einwand wieder vom Tisch."],
					],
				],
			],
			"Gut. Darf ich den Anfang vorlesen?",
			"Aus Schweigen ist ein Angebot geworden.",
		),
		place(
			"steps",
			"Vom Einwand zur Lösung",
			"Bringe Aris Beitrag in eine gute Reihenfolge.",
			[
				["one", "zuerst", "start"],
				["two", "dann", "middle"],
				["three", "danach", "middle"],
				["four", "am Ende", "end"],
			],
			[
				["Mina, du möchtest den Text vorher kennen.", "one", "Damit zeigst du, dass du zugehört hast. Das kommt zuerst."],
				["Jo, brauchst du auch noch etwas?", "two", "Erst wenn Minas Anliegen klar ist, fragst du weiter."],
				["Lasst uns fünf Minuten lesen und dann verteilen.", "three", "Einen Vorschlag kannst du machen, wenn du beide gehört hast."],
				["Ist das für alle in Ordnung?", "four", "Zustimmen können alle erst, wenn der Vorschlag da ist."],
			],
			"Zuhören, nachfragen, vorschlagen, prüfen: So kommen alle mit.",
		),
	],
	tips: [
		"Welche Antwort findet heraus, was wirklich los ist?",
		"Mina möchte etwas wissen, bevor sie sich entscheidet.",
		"Wie kommen beide zu ihrem Recht, Ari und Mina?",
	],
	slips: [
		"Das weiß niemand. Jo hat noch gar nichts gesagt.",
		"Schweigen ist noch kein Ja.",
	],
	jobs: [
		"Schreib auf, was Ari zu Mina und Jo sagen könnte.",
		"Spiele den Vorschlag zweimal und plane eine Rückfrage.",
	],
	starts: ["Mina, du möchtest …", "Jo, brauchst du …?", "Lasst uns …"],
	own: tap(
		"open",
		"Welche zwei Fragen lassen Jo wirklich erzählen?",
		["Was brauchst du, damit du mitmachen kannst?", "Du bist doch dafür, oder?", "Wie geht es dir mit dem Plan?"],
		[0, 2],
		"Fragen mit „Was“ und „Wie“ lassen Jo Platz. „Du bist doch dafür, oder?“ legt Jo die Antwort schon in den Mund.",
		"Auf welche Fragen kann man nicht nur mit Ja oder Nein antworten?",
	),
	bonus: [
		choice(
			"mirror",
			"Mina sagt: „Wenn wir jetzt sofort Rollen verteilen, bekomme ich vielleicht eine, die ich gar nicht sprechen kann.“\nWelche Antwort gibt Minas Sorge richtig wieder?",
			"Du befürchtest, dass deine Rolle nicht zu dir passt.",
			["Du möchtest lieber gar nicht mitlesen.", "Du findest, dass Ari in der Gruppe immer alles allein bestimmt."],
			"Mina sorgt sich um eine unpassende Rolle. Sie will mitmachen, und über Ari sagt sie nichts.",
			"Bleib genau bei dem, was Mina gesagt hat. Was befürchtet sie?",
		),
		choice(
			"mixed",
			"Ari sagt freundlich: „Klar habe ich Zeit für dich.“ Dabei tippt Ari weiter auf dem Handy.\nWarum glaubt Jo den Worten nicht?",
			"Worte und Körper senden Verschiedenes.",
			["Der Satz ist zu kurz.", "Ari hat nicht höflich genug gesprochen."],
			"Die Worte sagen „Ich habe Zeit“, das Tippen sagt „Ich bin beschäftigt“. Gesprochen hat Ari freundlich, und die Länge des Satzes ist egal.",
			"Vergleiche, was Ari sagt, mit dem, was Ari tut.",
		),
	],
};

/* ---------- Eine Figur spielen ---------- */
const stage = [
	{ id: "p", label: "Vor der Antwort", stops: ["keine Pause", "Pause"] },
	{ id: "s", label: "Stimme", stops: ["leise", "mittel", "laut"] },
	{ id: "g", label: "Geräusch", stops: ["keins", "leises Klirren", "lautes Klirren"] },
];
const rolle: StudioLesson = {
	id: "d6-rolle",
	picture: propsRoom,
	explore: {
		kind: "beats",
		calls: ["Mina fragt", "Jo antwortet", "Was ist das?"],
		captions: [
			"Nur wir im Publikum sehen, was in Jos Tasche liegt.",
			"„Hast du ihn gesehen?“ Mina weiß nichts von Jos Fund.",
			"„Noch nicht“, sagt Jo und hält die Tasche fest.",
			"Es klirrt. Mina bleibt stehen. Jetzt ahnt sie etwas.",
		],
	},
	finalLook: "3",
	again: "Die Szene mit dem Schlüssel noch einmal lesen",
	headline: "Das Klirren verrät Jo",
	hook: "Mina sucht den Schlüssel zur Kiste. Spiele die Szene ab und achte auf die Tasche.",
	found:
		"Jo weiß mehr als Mina. Das Publikum weiß es auch. Genau dieses Geheimnis macht die Szene spannend.",
	pieces: [
		{
			kind: "text",
			title: "Wer weiß was?",
			text: "Kläre zuerst, was deine Figur weiß und was sie will. Daraus folgt, wie sie spricht.",
			chips: [
				[c("subject", "kennt den Fund, will zum Kostüm", "Jo")],
				[c("dative", "sucht noch, will die Kiste öffnen", "Mina")],
			],
		},
		{
			kind: "text",
			title: "Stimme und Körper zeigen es",
			text: "Jo stockt vor der Antwort und hält die Tasche fest. So merkt das Publikum: Da stimmt etwas nicht.",
			look: "2",
		},
		{
			kind: "text",
			title: "Geräusche erzählen mit",
			text: "Ein Klirren sagt mehr als ein langer Satz. Plane, wann es kommt, wie laut es ist und wer es hört.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wer weiß es vor dem Klirren?",
			"Lege jeden Satz zu der Figur, die das weiß.",
			[
				["jo", "nur Jo", "subject"],
				["both", "beide", "middle"],
				["none", "Mina noch nicht", "dative"],
			],
			[
				["Ich habe den Schlüssel gefunden.", "jo", "Das ist Jos Geheimnis."],
				["Ich will zuerst an mein Kostüm.", "jo", "So denkt Jo. Gesagt wird es nicht."],
				["Der Schlüssel zur Kiste fehlt.", "both", "Darum geht es im Gespräch der beiden."],
				["Mina sucht ihn.", "both", "Mina fragt laut danach, also weiß es auch Jo."],
				["Er liegt in Jos Tasche.", "none", "Erst das Klirren bringt Mina auf die Spur."],
			],
			"Wer nichts weiß, fragt. Wer etwas verheimlicht, weicht aus.",
		),
		tune(
			"Am Regiepult",
			"Stell die Szene für drei verschiedene Fassungen ein.",
			stage,
			[0, 1, 0],
			([p, s, g]) =>
				`${p ? "erst Pause, dann Antwort" : "sofort die Antwort"} · ${["leise", "mittellaut", "laut"][s]} · ${["kein Geräusch", "leises Klirren", "lautes Klirren"][g]}`,
			[
				["Jo zögert, und nur das Publikum soll den Schlüssel hören.", ([p, s, g]) => p === 1 && s < 2 && g === 1, "Zögern braucht eine Pause. Ein leises Klirren kann Mina überhören."],
				["Mina soll Jo sofort ertappen.", ([, , g]) => g === 2, "Welches Geräusch kann Mina unmöglich überhören?"],
				["Jo gesteht ruhig und klar. Der Schlüssel ist schon auf dem Tisch.", ([, s, g]) => s === 1 && g === 0, "Wer ruhig gesteht, flüstert nicht und schreit nicht. In der Tasche klirrt nichts mehr."],
			],
			"Ein Regler anders, und schon ist es eine andere Szene.",
			{ picture: soundDesk },
		),
		mark(
			"notes",
			"Rückmeldung an Jo",
			"Drei Zettel nennen eine Stelle und ihre Wirkung. Finde sie.",
			[
				["Du hast super gespielt.", "Nett, aber welche Stelle war gut?"],
				["Als du die Tasche festgehalten hast, wurde ich misstrauisch.", "Stelle: die Tasche. Wirkung: Misstrauen.", true],
				["Nach der Pause vor „Noch nicht“ habe ich dir nicht geglaubt.", "Stelle: die Pause. Wirkung: Zweifel.", true],
				["Die Szene war kurz.", "Das beschreibt die Länge, nicht die Wirkung."],
				["Durch das Klirren wusste ich mehr als Mina.", "Stelle: das Geräusch. Wirkung: ein Geheimnis mit dem Publikum.", true],
				["Mach es beim nächsten Mal besser.", "Was genau? Damit kann Jo nichts anfangen."],
			],
			"So weiß Jo, was funktioniert hat und warum.",
		),
	],
	tips: [
		"Was macht jemand, der etwas verbirgt? Was macht jemand, der sucht?",
		"Was tut Mina gerade? Und was weiß Mina noch nicht?",
		"Zögern muss man sehen oder hören können.",
	],
	slips: [
		"Wie Jo spricht, hängt davon ab, was Jo verbirgt.",
		"Mina hört erst am Ende ein Klirren. Gedanken lesen kann sie nicht.",
	],
	jobs: [
		"Notiere Jos Motiv, Minas Reaktion und ein Geräusch.",
		"Schreibe zwei Enden mit Anweisungen für Stimme und Geräusch.",
	],
	starts: ["Jo möchte …", "Vor der Antwort …", "Nach dem Klirren …"],
	own: choice(
		"minaafter",
		"Mina hört das Klirren. Welche Regie passt dazu?",
		"Mina hält inne und schaut auf die Tasche.",
		["Mina sucht in aller Ruhe hinter dem Vorhang weiter.", "Mina erzählt fröhlich vom Mittagessen."],
		"Das Klirren ist ein Hinweis auf die Tasche. Würde Mina einfach weitersuchen, hätte sie es nicht bemerkt.",
		"Was tust du, wenn du plötzlich etwas Verdächtiges hörst?",
	),
	bonus: [
		tap(
			"motive",
			"Jo ändert die Rolle: „Ich habe den Schlüssel versteckt, weil in der Kiste mein Geschenk für Mina liegt.“\nWelche zwei Spielweisen passen zu diesem neuen Grund?",
			[
				"Jo lächelt heimlich zum Publikum.",
				"Jo schaut Mina böse an.",
				"Jo lenkt Mina freundlich ab.",
				"Jo zittert vor Angst.",
			],
			[0, 2],
			"Jo plant eine Überraschung. Dazu passen ein heimliches Lächeln und freundliches Ablenken. Wut und Angst hätten einen anderen Grund.",
			"Wie fühlt sich jemand, der ein Geschenk geheim hält?",
		),
		choice(
			"evidence",
			"Drei Kinder erklären, warum Jo leise sprechen soll.\nWelche Erklärung stützt sich auf den Text?",
			"Jo hält die Tasche fest und will nicht auffallen.",
			["Leise Stimmen klingen auf jeder Bühne schöner.", "Jo ist bestimmt immer ein ruhiger Mensch."],
			"„Jo hält die Tasche fest“ steht in der Szene. Dass Jo immer ruhig ist oder leise Stimmen schöner klingen, steht dort nicht.",
			"Such die Erklärung, zu der du im Text eine Stelle zeigen kannst.",
		),
	],
};

/* ---------- Deinen nächsten Lernschritt planen ---------- */
const lernziel: StudioLesson = {
	id: "d6-lernziel",
	picture: goalBoard,
	explore: {
		kind: "choose",
		options: [
			{ text: "Er trägt die Tasche.", say: "Passt! Wer für andere trägt, ist hilfsbereit.", at: [140, 314, 46, 108] },
			{ text: "Seine Jacke ist blau.", say: "Passt nicht. Eine Farbe sagt nichts über Ehrlichkeit.", at: [388, 314, 46, 108] },
			{ text: "Er gibt gefundenes Geld zurück.", say: "Passt! So eine Handlung zeigt Ehrlichkeit.", at: [638, 314, 46, 124] },
		],
	},
	finalLook: "4",
	again: "Ziel und Ergebnis noch einmal lesen",
	headline: "Zwei Belege, nur einer hält",
	hook: "„Hilfsbereit“ und „ehrlich“ brauchen je einen Beleg. Tippe die drei Zettel an: Welche taugen?",
	found:
		"Zwei Belege waren das Ziel, zwei standen da. Trotzdem war es nur halb geschafft. Zählen reicht nicht, der Beleg muss passen.",
	pieces: [
		{
			kind: "text",
			title: "Ziel und Ergebnis nebeneinander",
			text: "Leg beides nebeneinander und vergleiche genau. Sag dann ehrlich, was schon gelingt und was noch fehlt.",
			leads: true,
			chips: [
				[c("start", "zwei passende Belege", "Ziel")],
				[c("middle", "einer passt, einer nicht", "Ergebnis")],
				[c("end", "teilweise erreicht", "Urteil")],
			],
		},
		{
			kind: "text",
			title: "Der nächste Schritt folgt daraus",
			text: "Nimm dir genau die Stelle vor, die noch wackelt. „Ich werde besser“ ist zu ungenau, um es später zu prüfen.",
			leads: true,
			chips: [
				[c("guess", "Ich werde besser in Deutsch.", "zu ungenau")],
				[c("fact", "Ich suche eine Handlung, die „ehrlich“ zeigt.", "prüfbar")],
			],
		},
		{
			kind: "text",
			title: "So sieht es am Ende aus",
			text: "Beide Eigenschaften haben jetzt eine Handlung, die passt. Ob das stimmt, kann jeder nachlesen.",
			look: "4",
		},
	],
	rounds: [
		place(
			"steps",
			"Rückblick in vier Schritten",
			"Bringe den Rückblick in die richtige Reihenfolge.",
			[
				["goal", "Ziel", "start"],
				["result", "Ergebnis", "middle"],
				["gap", "Was fehlt noch?", "middle"],
				["next", "Neuer Schritt", "end"],
			],
			[
				["Ich wollte zwei Belege finden.", "goal", "„Ich wollte“ nennt den Plan vom Anfang."],
				["Der Beleg zu „hilfsbereit“ passt.", "result", "Das ist schon gelungen."],
				["Zu „ehrlich“ habe ich nur die Jacke.", "gap", "Hier wackelt der Rückblick noch."],
				["Bis Freitag suche ich eine Handlung zu „ehrlich“.", "next", "Das liegt noch vor dir."],
			],
			"Aus dem Rückblick ist ein Plan geworden.",
		),
		mark(
			"notes",
			"Welche Ziele kann man prüfen?",
			"Finde die drei Ziele, bei denen man am Freitag sicher Ja oder Nein sagen kann.",
			[
				["Ich markiere in drei Absätzen je ein Schlüsselwort.", "Drei Wörter kann man nachzählen.", true],
				["Ich gebe mir mehr Mühe.", "Wie viel ist mehr? Das lässt sich nicht prüfen."],
				["Ich ergänze zwei Gedanken der Figur.", "Zwei neue Gedanken sieht man sofort.", true],
				["Ich lerne Rechtschreibung.", "Das ist riesig. Wann wäre das fertig?"],
				["Ich lese den Text einer Person vor und frage nach der Stimmung.", "Vorgelesen und gefragt: ja oder nein.", true],
				["Ich will nicht mehr so viele Fehler machen.", "Welche Fehler, und wie viele wären in Ordnung?"],
			],
			"Ein gutes Ziel ist klein und hat ein klares Ende.",
		),
		mixer(
			"Vom Ergebnis zum Ziel",
			"Wähle die Sätze, die wirklich weiterhelfen.",
			["0", "1", "1", "4"],
			[
				[
					"Mein Stand:",
					[
						["Ein Beleg passt, der zweite nicht.", "Genau und ehrlich.", true],
						["Lief irgendwie so mittel.", "Das ist ein Gefühl. Was passt, was nicht?"],
					],
				],
				[
					"Mein Hindernis:",
					[
						["Der Text ist blöd.", "Am Text kannst du nichts ändern."],
						["Ich nehme auffällige statt passende Stellen.", "Das kannst du beim nächsten Mal ändern.", true],
					],
				],
				[
					"Mein nächster Schritt:",
					[
						["Ich sammle noch mehr Farben.", "Farben zeigen keine Eigenschaft."],
						["Ich suche eine Tat, die Ehrlichkeit zeigt.", "Der Schritt passt genau zur Lücke.", true],
					],
				],
			],
			"Jetzt halten beide Belege.",
		),
	],
	tips: [
		"Das Ziel hieß: zwei passende Belege. Wie viele passen?",
		"Wo erfährst du beides: was geklappt hat und was nicht?",
		"Welche Eigenschaft hat noch keinen guten Beleg?",
	],
	slips: [
		"Zwei Stellen sind da. Aber zeigt eine Jacke Ehrlichkeit?",
		"Ein Beleg stimmt doch. Das zählt auch.",
	],
	jobs: [
		"Bewerte das Ergebnis und schreibe ein neues Ziel.",
		"Baue einen Rückblickbogen für dein eigenes Lernziel.",
	],
	starts: ["Mein Ziel ist …", "Gelungen ist …", "Als Nächstes suche ich …"],
	own: choice(
		"smaller",
		"Lea will bis morgen „alles über Kommas können“. Welches Ziel ist besser?",
		"Ich setze in fünf Sätzen das Komma vor „weil“.",
		["Ich lerne bis morgen alle Kommaregeln.", "Ich achte ab jetzt in allen Texten mehr auf die Kommas."],
		"Fünf Sätze mit „weil“ schafft Lea bis morgen, und sie kann es nachprüfen. Alle Regeln sind zu viel, „mehr achten“ ist zu ungenau.",
		"Bei welchem Ziel weiß Lea morgen genau, ob sie es geschafft hat?",
	),
	bonus: [
		choice(
			"half",
			"Ziel: Drei Absätze mit je einer Überschrift versehen.\nErgebnis: „Die Ankunft“, „Der Streit“, „Absatz 3“\nWelches Urteil stimmt?",
			"Zwei Überschriften passen, die dritte sagt nichts über den Inhalt.",
			["Geschafft, denn es stehen drei Überschriften da.", "Nicht geschafft, denn eine Überschrift braucht mindestens drei Wörter."],
			"„Absatz 3“ ist nur eine Nummer. „Die Ankunft“ und „Der Streit“ nennen den Inhalt, obwohl sie kurz sind.",
			"Frag bei jeder Überschrift: Weiß ich danach, was im Absatz passiert?",
		),
		order(
			"plan",
			"Bring Toms Notizen in eine sinnvolle Reihenfolge.",
			[
				"Am Montag nahm ich mir vor: drei Fragen im Gespräch stellen.",
				"Am Mittwoch stellte ich zwei.",
				"Die dritte traute ich mich nicht, weil alle durcheinanderredeten.",
				"Nächstes Mal melde ich mich gleich am Anfang.",
			],
			"Auf das Ziel folgt das Ergebnis, dann das Hindernis. Erst daraus ergibt sich der neue Schritt.",
			"Welcher Satz nennt den Plan, welcher den Grund, warum er nicht ganz klappte?",
		),
	],
};

/* ---------- Eine gehörte Detektivgeschichte auswerten ---------- */
const detektiv: StudioLesson = {
	id: "d6-detektivgeschichte",
	picture: cupRoom,
	explore: {
		kind: "finds",
		spots: [
			{ id: "shelf", x: 150, y: 138, r: 56, label: "Oberstes Fach im Regal", ask: "Regal:", answer: "Hier fehlt etwas." },
			{ id: "wet", x: 396, y: 350, r: 38, w: 104, label: "Stelle auf dem Boden", ask: "Boden:", answer: "nasse Spuren" },
			{ id: "window", x: 400, y: 134, r: 74, label: "Fenster", ask: "Fenster:", answer: "Es steht offen, und es regnet." },
		],
	},
	finalLook: "story4",
	again: "Noch einmal hören oder nachlesen",
	headline: "Pokal weg! War es ein Diebstahl?",
	hook: "Der Pokal ist verschwunden. Such im Raum nach drei Hinweisen.",
	found:
		"Drei Hinweise, aber noch keine Lösung. Hör dir jetzt an, was passiert ist. Vielleicht war es gar kein Diebstahl.",
	pieces: [
		{
			kind: "listen",
			title: "Erstes Hören: Was ist passiert?",
			text: "Hör nur zu. Merk dir, wer vorkommt und wo der Pokal am Ende ist.",
		},
		{
			kind: "listen",
			title: "Zweites Hören: mit Bild",
			text: "Jetzt spielt das Bild mit. Achte darauf, was jemand sieht und was jemand nur glaubt.",
			cues: [
				[0, "story0"],
				[3.8, "0"],
				[5.4, "story1"],
				[7.5, "story2"],
				[10.4, "story3"],
				[19.4, "story4"],
			],
		},
		{
			kind: "text",
			title: "Beobachtet oder vermutet?",
			text: "Nasse Spuren zeigen nur: Hier war etwas nass. Dass jemand gestohlen hat, denkt sich Ben dazu.",
			leads: true,
			chips: [
				[c("fact", "nasse Spuren", "beobachtet"), c("guess", "ein Dieb", "vermutet")],
				[c("end", "Regen durchs Fenster", "geklärt")],
			],
		},
		{
			kind: "text",
			title: "Offen darf offen bleiben",
			text: "Eine Frage beantwortet die Geschichte nicht. Schreib sie auf. Rate nicht, wer es war.",
			chips: [[c("plain", "Wer hat das Fenster geöffnet?", "offen")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Sortiere die Fallakte",
			"Was wurde beobachtet, was nur vermutet, was bleibt offen?",
			[
				["seen", "beobachtet", "fact"],
				["guess", "vermutet", "guess"],
				["open", "bleibt offen", "plain"],
			],
			[
				["Nach der Pause war der Pokal weg.", "seen", "Das konnte jeder am leeren Regal sehen."],
				["Auf dem Boden lagen nasse Spuren.", "seen", "Die Spuren waren wirklich da."],
				["„Jemand hat ihn gestohlen!“", "guess", "Das ruft Ben. Gesehen hat er es nicht."],
				["Aylin fand den Pokal im Schrank.", "seen", "Den Pokal hat Aylin selbst gefunden."],
				["Wer hat das Fenster geöffnet?", "open", "Das wusste am Ende niemand."],
			],
			"Mit einer sauberen Akte beschuldigt man niemanden zu früh.",
		),
		place(
			"steps",
			"Was geschah wann?",
			"Ordne die Ereignisse so, wie sie wirklich passiert sind.",
			[
				["one", "1", "start"],
				["two", "2", "middle"],
				["three", "3", "middle"],
				["four", "4", "middle"],
				["five", "5", "end"],
			],
			[
				["Der Pokal steht im Regal.", "one", "So war es vor der Probe."],
				["Regen spritzt durch das offene Fenster.", "two", "Der Regen kam, bevor der Pokal weg war."],
				["Die Hausmeisterin stellt den Pokal in den Schrank.", "three", "Das tat sie wegen des Regens."],
				["Ben ruft: „Gestohlen!“", "four", "Ben sieht erst das leere Regal und ruft dann."],
				["Aylin öffnet den Schrank.", "five", "Aylin fand den Pokal ganz am Schluss."],
			],
			"Erzählt wird es anders: Den Regen erfährt man erst spät. So bleibt es spannend.",
		),
		spot(
			"Zeig es im Raum",
			"Beantworte jede Frage mit einem Tipp ins Bild.",
			"wet window",
			[
				["shelf", 150, 138, "oberstes Regalfach", 56],
				["wetspot", 396, 350, "Pfützen", 38, 104],
				["pane", 400, 134, "offenes Fenster", 74],
				["cabinet", 660, 200, "Schrank", 110],
			],
			[
				["Wo stand der Pokal vor der Probe?", "shelf", "„Vor der Probe stand der Pokal im …“"],
				["Woher kam das Wasser?", "pane", "Es regnete. Wie kam der Regen herein?"],
				["Was brachte Ben auf den falschen Gedanken?", "wetspot", "Ben sah etwas auf dem Boden."],
				["Wo war der Pokal in Sicherheit?", "cabinet", "Die Hausmeisterin wollte ihn trocken halten."],
			],
			"Fall gelöst, und zwar mit Hinweisen statt mit Verdacht.",
		),
	],
	tips: [
		"Was sagt die Hausmeisterin selbst?",
		"Eine der beiden Aussagen konnte jeder am Regal sehen.",
		"Wo der Pokal ist, weiß man am Ende. Und das Fenster?",
	],
	slips: [
		"Ben hat nur gerufen. Er selbst war es nicht.",
		"Über das Fenster heißt es am Ende: „wusste niemand“.",
	],
	jobs: [
		"Fasse den Fall in vier Sätzen zusammen.",
		"Schreibe drei Fragen zum Fall in einer guten Reihenfolge.",
	],
	starts: ["Nach der Pause …", "Ben vermutete …", "In Wirklichkeit …", "Offen bleibt …"],
	own: tap(
		"askcare",
		"Welche zwei Fragen helfen beim Aufklären, ohne jemanden zu beschuldigen?",
		["Wer war in der Pause im Raum?", "Warum hast du den Pokal gestohlen?", "War das Fenster offen?"],
		[0, 2],
		"Beide Fragen suchen nach Hinweisen. „Warum hast du den Pokal gestohlen?“ tut so, als wäre der Dieb schon gefunden.",
		"Eine der Fragen behauptet schon etwas.",
	),
	bonus: [
		choice(
			"crumbs",
			"Auf dem Pult liegen Krümel. Das Pausenbrot von Tom fehlt. Vor dem Fenster sitzt eine Krähe.\nWas kannst du sicher sagen?",
			"Das Brot ist weg, und auf dem Pult liegen Krümel.",
			["Die Krähe hat Toms Brot gefressen.", "Tom hat sein Brot am Pult gegessen und dabei gekrümelt."],
			"Beide Erklärungen wären möglich, gesehen hat es niemand. Sicher sind nur das fehlende Brot und die Krümel.",
			"Trenne, was dort liegt, von dem, was passiert sein könnte.",
		),
		tap(
			"timeline",
			"Um 9 Uhr war die Tür noch zu. Um 10 Uhr stand sie offen. Um halb zehn hatte es geklopft. Später fehlte der Schlüssel.\nWelche zwei Sätze grenzen ein, wann die Tür aufging?",
			[
				"Um 9 Uhr war die Tür noch zu.",
				"Um 10 Uhr stand sie offen.",
				"Um halb zehn hatte es geklopft.",
				"Später fehlte der Schlüssel.",
			],
			[0, 1],
			"Die Tür ging zwischen 9 und 10 Uhr auf. Ein Klopfen öffnet noch keine Tür, und der Schlüssel fehlte erst danach.",
			"Gesucht sind der letzte Zeitpunkt mit „zu“ und der erste mit „offen“.",
		),
	],
};

export const SPRECHEN: StudioLesson[] = [
	vortrag,
	vorlesen,
	gespraech,
	rolle,
	lernziel,
	detektiv,
];
