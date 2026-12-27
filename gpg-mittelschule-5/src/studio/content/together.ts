// Lernbereich 4: quarrels, rules, votes, families and taking part.
import { votes } from "../scenes/bonus";
import {
	access,
	carePicture,
	change,
	council,
	election,
	homes,
	mediation,
	mending,
	messages,
	reasons,
	reasonsForChange,
	rules,
	secrecy,
	stage,
	stairs,
} from "../scenes/together";
import type { StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mixer, place, spot, talk, tap, tune } from "./make";

const quarrel: StudioLesson = {
	id: "gpg5-konflikte",
	picture: stairs,
	explore: {
		kind: "tune",
		controls: [{ id: "s", label: "Stufe", stops: ["1", "2", "3", "4", "5"], slider: true }],
		start: [0],
		read: ([s]) =>
			[
				"Beide wollen den Ball. Noch ist alles leicht zu klären.",
				"Aus dem Wunsch wird ein Vorwurf.",
				"Jetzt tut es weh: Beleidigen und Ausgrenzen.",
				"Aus Wut wird eine Drohung.",
				"Gewalt! Hier hilft nur noch ein Erwachsener.",
			][s],
		goal: ([s]) => s === 4,
	},
	finalLook: "s0",
	hook: "Ein Ball, zwei Kinder. Schieb den Streit die Treppe hinauf! Was verändert sich?",
	found: "Je *früher* man einen Streit anspricht, desto *leichter* ist die Lösung.",
	pieces: [
		{
			title: "Woher Streit kommt",
			text: "Drei Ursachen sind häufig: verschiedene *Wünsche*, ein *Missverständnis* oder *verletzte Gefühle*. Streit gibt es in Familie, Schule und Freundeskreis.",
			picture: reasons,
		},
		{
			title: "Früh lösen",
			text: "Auf den unteren Stufen sind die Gefühle noch nicht so stark verletzt. Früh reden heißt *vorbeugen*, mit Fachwort *Prävention*.",
			look: "s0",
		},
		{
			title: "Stopp bei Gewalt",
			text: "*Gewalt ist nie eine Lösung.* Wird jemand bedroht oder verletzt, holst du sofort Hilfe bei einer Lehrkraft oder einem anderen Erwachsenen.",
			look: "s4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Woher kommt der Streit?",
			"Was ist die Hauptursache?",
			[
				["w", "verschiedene Wünsche", "land"],
				["m", "Missverständnis", "water"],
				["g", "verletzte Gefühle", "fire"],
			],
			[
				["Zwei Geschwister, ein Fernseher, zwei Sendungen", "w", "Beide wollen etwas anderes."],
				["Zwei Gruppen wollen auf denselben Platz", "w", "Der Platz reicht nicht für beide."],
				["Ali denkt, Ben lacht über ihn. Ben lacht über ein Video.", "m", "Ali hat etwas falsch verstanden."],
				["Mama glaubt, die Hausaufgaben fehlen. Tim hat sie schon gemacht.", "m", "Eine Frage würde das klären."],
				["Lea wird als Einzige nicht eingeladen", "g", "Ausgeschlossen zu werden tut weh."],
				["Im Chat wird über Sarahs Frisur gelästert", "g", "Lästern verletzt, auch online."],
			],
			"Wer die Ursache kennt, findet leichter eine Lösung.",
		),
		place(
			"steps",
			"Die Konflikttreppe",
			"Ordne von der untersten zur obersten Stufe.",
			[
				["a", "Stufe 1", "land"],
				["b", "Stufe 2", "sun"],
				["c", "Stufe 3", "earth"],
				["d", "Stufe 4", "fire"],
				["e", "Stufe 5", "plain"],
			],
			[
				["„Ich möchte lieber Fußball spielen.“", "a", "Hier sagt jemand nur seinen Wunsch."],
				["„Immer bestimmst du!“", "b", "Das ist ein Vorwurf."],
				["„Du bist nicht mehr dabei!“", "c", "Hier wird jemand ausgegrenzt."],
				["„Warte nur nach der Schule!“", "d", "Das macht Angst."],
				["Jemand schlägt zu.", "e", "Das ist das Schlimmste."],
			],
			"Auf jeder Stufe kann man umkehren. Unten geht es am leichtesten.",
		),
		mixer(
			"Den Streit früh stoppen",
			"Jonas und Aylin wollen denselben Ball. Was hilft?",
			["s0", "s0", "s0", "s0"],
			[
				["Jonas sagt zuerst:", [["„Immer nimmst du ihn!“", "Das ist ein Vorwurf. Der Streit steigt eine Stufe."], ["„Ich möchte auch gern spielen.“", "", true], ["„Gib her, sonst …!“", "Das ist eine Drohung."]]],
				["Aylin fragt:", [["„Wollen wir zusammen spielen?“", "", true], ["„Na und?“", "So fühlt sich Jonas nicht ernst genommen."], ["„Was geht mich das an?“", "Damit ist nichts gelöst."]]],
				["Wenn es doch gefährlich wird,", [["schaust du nur zu", "Wer bedroht wird, braucht Hilfe."], ["schlägst du mit", "Gewalt macht alles schlimmer."], ["holst du eine Lehrkraft", "", true]], "."],
			],
			"Der Streit bleibt auf Stufe 1 und ist gelöst.",
		),
	],
	tip: "Auf welcher Stufe reden beide noch ruhig?",
	slips: ["Dann sind schon viele Gefühle verletzt.", "Von selbst wird Streit oft größer."],
	practice: [
		tap("ursachen", "Tippe drei häufige Ursachen für Streit an.", ["verschiedene Wünsche", "schönes Wetter", "Missverständnisse", "verletzte Gefühle", "gute Laune"], [0, 2, 3], "Diese drei stecken hinter vielen Konflikten.", "Denk an die drei Bilder."),
		choice("hilfe", "Ein Kind wird geschlagen. Was tust du?", "sofort einen Erwachsenen holen", [["abwarten", "Das Kind braucht jetzt Hilfe."], ["das Handy zum Filmen holen", "Filmen hilft dem Kind nicht."]], "Bei Gewalt ist Hilfe holen kein Petzen.", "Allein ist es zu gefährlich."),
	],
	bonus: [
		choice(
			"chat",
			"Kofi liest: „Kommst du auch mal?“ Er ist beleidigt. Gemeint war eine Einladung. Was hilft?",
			"nachfragen, wie es gemeint war",
			[["vorsichtshalber absagen, ohne zu fragen", "Dann weiß Kofi immer noch nicht, wie der Satz gemeint war."], ["andere raten lassen, was gemeint war", "Wer kann die Absicht sicher erklären?"]],
			"Kofi kann nachfragen, wie es gemeint war. So kann die andere Person die Einladung erklären und das Missverständnis klären.",
		),
		bonusTap(
			"stufen",
			"Die Gruppe sagt erst „Du machst alles falsch!“ und dann „Du darfst nie mehr mitmachen!“ Welche zwei Stufen erkennst du?",
			["Vorwurf", "Sachlicher Meinungsaustausch", "Körperliche Gewalt", "Ausgrenzen"],
			[0, 3],
			"„Du machst alles falsch!“ ist ein Vorwurf. Wer ein Kind ganz vom Mitmachen ausschließt, grenzt es aus. Der Streit wird heftiger.",
			"Was wirft der erste Satz jemandem vor? Was passiert im zweiten mit der Teilnahme?",
		),
	],
	jobs: ["Beschreibe einen Konflikt und seine Ursache. Nenne keine echten Namen.", "Eine Mitschülerin wird ausgelacht. Was könnt ihr tun?"],
	starts: ["Es ging um …", "Die Ursache war …", "Geholfen hätte …"],
	topic: "wie ein Streit Stufe für Stufe wächst",
	note: "Früh reden: Unten ist Streit leicht zu lösen.",
};

const fair: StudioLesson = {
	id: "gpg5-streit-loesen",
	picture: messages,
	explore: {
		kind: "choose",
		options: [
			{ text: "„Du nimmst alles!“", say: "Kofi fühlt sich angegriffen. Er verschränkt die Arme und wehrt sich." },
			{ text: "„Ich ärgere mich …“", say: "Kofi hört zu. Er gibt den Stift zurück und entschuldigt sich." },
		],
	},
	finalLook: "2",
	hook: "Lenas Stift ist weg. Probiere beide Sätze aus! Was macht Kofi?",
	found: "Eine *Ich-Botschaft* greift nicht an. So kann der andere zuhören.",
	pieces: [
		{
			title: "Drei Teile einer Ich-Botschaft",
			text: "Sag, was passiert ist, wie du dich fühlst und was du dir wünschst.",
			chips: [[c("water", "Mein Stift fehlt.", "was passiert ist"), c("fire", "Ich ärgere mich.", "wie ich mich fühle"), c("land", "Frag mich bitte vorher.", "was ich mir wünsche")]],
			look: "2",
		},
		{
			title: "Aktiv zuhören",
			text: "Lass den anderen *ausreden*, schau ihn an und wiederhole mit *eigenen Worten*, was du verstanden hast.",
			look: "0",
		},
		{
			title: "Streitschlichtung",
			text: "Klappt es nicht allein, hilft eine *neutrale Person*. Sie ist für niemanden Partei. Am Ende steht eine *Vereinbarung*. Bei Gewalt greift sofort ein Erwachsener ein.",
			picture: mediation,
			look: "1",
		},
	],
	rounds: [
		mixer(
			"Baue eine Ich-Botschaft",
			"Jonas hört laut Musik. Du machst Hausaufgaben.",
			null,
			[
				["Was passiert ist:", [["„Immer störst du!“", "Das ist ein Vorwurf. Beschreibe nur, was passiert."], ["„Die Musik ist laut, wenn ich lerne.“", "", true], ["„Du bist gemein!“", "Das ist eine Beleidigung."]]],
				["Wie ich mich fühle:", [["„Das ärgert mich.“", "", true], ["„Du nervst alle.“", "Sprich von dir, nicht von allen."], ["„Du bist schuld.“", "Das sagt nichts über dein Gefühl."]]],
				["Was ich mir wünsche:", [["„Hau ab!“", "Das ist kein Wunsch, mit dem man etwas anfangen kann."], ["„Mach das nie wieder!“", "Ein Befehl macht den anderen wütend."], ["„Nimm bitte Kopfhörer.“", "", true]]],
			],
			"Alle drei Teile sind da. So kann Jonas dir helfen.",
		),
		place(
			"steps",
			"Ablauf einer Streitschlichtung",
			"Bring die fünf Schritte in Ordnung.",
			[
				["a", "1. Schritt", "law"],
				["b", "2. Schritt", "water"],
				["c", "3. Schritt", "fire"],
				["d", "4. Schritt", "sun"],
				["e", "5. Schritt", "land"],
			],
			[
				["Begrüßen und Regeln vereinbaren", "a", "Ohne Regeln wird es schnell wieder laut."],
				["Jeder erzählt seine Sicht", "b", "Erst muss jeder wissen, was passiert ist."],
				["Beide nennen Gefühle und Wünsche", "c", "Das kommt nach dem Erzählen."],
				["Gemeinsam Lösungen sammeln", "d", "Erst sammeln, dann auswählen."],
				["Eine Vereinbarung aufschreiben", "e", "So wird die Lösung verbindlich."],
			],
			"Bei der Streitschlichtung gibt es keine Verlierer.",
		),
		talk(
			"Du schlichtest",
			"Kofi hat Lenas Handy fallen lassen. Hilf den beiden.",
			"lena",
			"samira",
			[
				[
					"Kofi hat mein Handy kaputt gemacht!",
					[
						["Kofi ist schuld, Schluss.", "Du bist neutral und ergreifst keine Partei."],
						["Erzähl bitte der Reihe nach. Danach ist Kofi dran.", "", true],
						["Das ist doch nicht schlimm.", "Für Lena ist es schlimm. Nimm sie ernst."],
					],
				],
				[
					"Die Hülle ist gebrochen. Ich bin so wütend!",
					[
						["Dann schrei ihn an.", "Beleidigungen sind gegen die Regeln."],
						["Hör auf zu jammern.", "Gefühle gehören zum Gespräch."],
						["Du bist wütend. Was wünschst du dir?", "", true],
					],
				],
				[
					"Eine Entschuldigung und eine neue Hülle.",
					[
						["Kofi, kannst du damit leben? Dann schreiben wir es auf.", "", true],
						["Ich bestimme: Kofi zahlt ein neues Handy.", "Die beiden finden die Lösung selbst."],
						["Vergesst es einfach.", "Dann bleibt der Streit bestehen."],
					],
				],
			],
			"Danke. Kofi hat sich entschuldigt und wir haben es aufgeschrieben.",
			"Du hast neutral geschlichtet.",
		),
	],
	tip: "Such den Satz, der mit einem eigenen Gefühl beginnt.",
	slips: ["„Du … nie“ ist ein Vorwurf.", "Das ist eine Beleidigung."],
	practice: [
		tap("teile", "Welche drei Teile hat eine Ich-Botschaft?", ["was passiert ist", "wer schuld ist", "wie ich mich fühle", "was ich mir wünsche", "eine Strafe"], [0, 2, 3], "Passiert, gefühlt, gewünscht: Das sind die drei Teile.", "Ein Vorwurf gehört nicht dazu."),
		choice("zuhoeren", "Was gehört zum aktiven Zuhören?", "mit eigenen Worten wiederholen", [["schon die Antwort planen", "Dann hörst du nicht mehr zu."], ["dazwischenreden", "Lass den anderen ausreden."]], "So merkt der andere, dass du ihn verstehst.", "Der andere soll merken, dass du ihn verstanden hast."),
	],
	bonus: [
		choice(
			"vermittlung",
			"Zwei Kinder können sich allein nicht einigen. Wer leitet das Gespräch neutral?",
			"Jemand, der beide Seiten anhört und für keine Partei ergreift",
			[["Ein Freund, der für eines der Kinder argumentiert", "Für eine Seite zu sprechen ist etwas anderes, als zwischen beiden zu vermitteln."], ["Jemand, der die Schuld schon vorher verteilt", "Wer schon entschieden hat, kann den Streit schwer offen anhören."]],
			"Eine neutrale Person hört beide Seiten an und ergreift für keine Partei. So können die Kinder selbst eine Lösung suchen.",
		),
		bonusTap(
			"vereinbarung",
			"Beide Kinder haben erzählt, was sie stört. Welche zwei Schritte führen jetzt zu einer gemeinsamen Vereinbarung?",
			["Zusammen Lösungen sammeln", "Eine Einigung aufschreiben", "Die Schlichtung allein entscheiden lassen", "Nur den ersten Vorschlag festhalten"],
			[0, 1],
			"Die Kinder sammeln zusammen Lösungen und schreiben ihre Einigung auf. Beide müssen mit der Vereinbarung leben können.",
			"Wer soll am Ende mit der Lösung einverstanden sein? Wie bleibt sie in Erinnerung?",
		),
	],
	jobs: ["Verwandle: „Du störst mich immer bei den Hausaufgaben!“", "Ein Handy fiel hinunter. Wie läuft die Schlichtung ab?"],
	starts: ["Wenn du …", "Dann fühle ich mich …", "Ich wünsche mir, dass …"],
	topic: "Du-Botschaft und Ich-Botschaft",
	note: "Passiert, gefühlt, gewünscht: die Ich-Botschaft.",
};

const agreements: StudioLesson = {
	id: "gpg5-regeln",
	picture: rules,
	explore: {
		kind: "tune",
		controls: [{ id: "r", label: "Regel an der Tafel", stops: ["keine Regel", "„Nicht nerven!“", "„Wir lassen andere ausreden.“"] }],
		start: [0],
		read: ([r]) =>
			[
				"Alle reden durcheinander. Niemand hört zu.",
				"Alle sind ratlos: Was genau ist Nerven?",
				"Aylin spricht, Kofi meldet sich. Alle wissen, was zu tun ist.",
			][r],
		goal: ([r]) => r === 2,
	},
	finalLook: "r2",
	hook: "Diese Klasse braucht eine Regel. Welche hilft wirklich? Probiere alle aus!",
	found: "Eine gute Regel sagt *klar und positiv*, was alle tun sollen.",
	pieces: [
		{
			title: "Wozu Regeln?",
			text: "Regeln schützen die *Schwächeren*, sorgen für *Fairness* und vermeiden Streit: in der Familie, in der Klasse, im Verein und im Verkehr.",
			look: "r0",
		},
		{
			title: "Vier Zeichen einer guten Regel",
			text: "Prüfe jede Regel mit diesen vier Punkten.",
			chips: [[c("land", "positiv"), c("water", "klar"), c("law", "für alle gleich"), c("people", "gemeinsam beschlossen")]],
			look: "r2",
		},
		{
			title: "Fair wiedergutmachen",
			text: "Wer eine Regel bricht, macht den Schaden möglichst *wieder gut*. Klappt eine Regel nicht, kann die Gemeinschaft sie gemeinsam *ändern*.",
			picture: mending,
		},
	],
	rounds: [
		place(
			"boxes",
			"Regeln prüfen",
			"Gut oder noch verbessern?",
			[
				["g", "gute Regel", "land"],
				["v", "noch verbessern", "fire"],
			],
			[
				["Wir fragen, bevor wir etwas ausleihen.", "g", "Klar, positiv und für alle gleich."],
				["Im Streit sprechen wir in Ich-Botschaften.", "g", "Alle wissen, was zu tun ist."],
				["Wer etwas kaputt macht, hilft beim Reparieren.", "g", "Das ist eine faire Wiedergutmachung."],
				["Nicht nerven!", "v", "Darunter versteht jeder etwas anderes."],
				["Wer stört, fliegt sofort raus.", "v", "Diese Folge ist zu hart und macht nichts wieder gut."],
				["Jungs nehmen den Fußball zuerst.", "v", "Gilt diese Regel für alle gleich?"],
			],
			"Mit den vier Zeichen kannst du jede Regel prüfen.",
		),
		mixer(
			"Mach die Regel besser",
			"Baue aus schlechten Regeln gute.",
			["r1", "r2", "r2", "r2"],
			[
				["Statt „Nicht schreien!“:", [["„Wir sprechen leise.“", "", true], ["„Schreien ist blöd!“", "Das sagt nicht, was man tun soll."], ["„Mädchen sprechen leise.“", "Die Regel muss für alle gelten."]]],
				["Statt „Seid nett!“:", [["„Seid sehr nett!“", "Das ist immer noch unklar."], ["„Wir grüßen uns am Morgen.“", "", true], ["„Wer nicht nett ist, fliegt!“", "Eine harte Strafe macht die Regel nicht klarer."]]],
				["Statt „Finger weg von meinen Sachen!“:", [["„Niemand hat hier Sachen.“", "So löst man das Problem nicht."], ["„Nehmt, was ihr wollt.“", "Dann gibt es Streit."], ["„Wir fragen, bevor wir etwas nehmen.“", "", true]]],
			],
			"Alle drei Regeln sind jetzt klar und positiv.",
		),
		place(
			"rows",
			"Welche Folge ist fair?",
			"Was macht den Schaden wieder gut?",
			[
				["b", "Buch zerrissen", "people"],
				["m", "Tisch bemalt", "earth"],
				["w", "Mitschüler beleidigt", "fire"],
				["s", "Müll liegen gelassen", "land"],
			],
			[
				["kleben oder ersetzen", "b", "Es geht um Papier."],
				["sauber wischen", "m", "Hier braucht man Lappen und Wasser."],
				["sich entschuldigen", "w", "Hier wurde ein Mensch verletzt."],
				["aufheben und wegwerfen", "s", "Schau auf den Boden."],
			],
			"Die Folge passt jedes Mal zum Fehler.",
		),
	],
	tip: "Welche Regel sagt, was du tun sollst?",
	slips: ["Was „blöd“ ist, versteht jeder anders.", "Regeln gelten für alle gleich, auch für Klassensprecher."],
	practice: [
		tap("zeichen", "Wie ist eine gute Regel? Tippe drei an.", ["klar", "geheim", "für alle gleich", "gemeinsam beschlossen", "möglichst streng"], [0, 2, 3], "Außerdem ist sie positiv formuliert.", "Denk an die vier Zeichen."),
		choice("aendern", "Eine Klassenregel klappt nicht. Was macht die Klasse?", "Sie ändert die Regel gemeinsam.", [["Sie schafft alle Regeln ab.", "Dann gibt es wieder Durcheinander."], ["Jeder macht seine eigene Regel.", "Regeln gelten für alle gleich."]], "Regeln sind nicht für immer festgeschrieben.", "Wer hat die Regel beschlossen?"),
	],
	bonus: [
		choice(
			"bus",
			"„Wer zu spät kommt, muss nachsitzen.“ Der Bus hat oft Verspätung. Was ist das Problem?",
			"Die Regel bestraft Kinder, die nichts dafür können.",
			[["Die Regel lässt offen, welche Folge droht.", "Die Folge steht genau im Satz. Prüfe, ob sie auch fair ist."], ["Die Regel gilt nur für Kinder im Bus.", "Die Regel nennt alle, die zu spät kommen. Wer konnte die Verspätung verhindern?"]],
			"Die Regel bestraft Kinder, die nichts dafür können. Kommt der Bus unverschuldet zu spät, ist Nachsitzen dafür unfair.",
		),
		bonusTap(
			"plakat",
			"Beim Toben zerreißt Ben ein Klassenplakat. Welche zwei Folgen machen gerade diesen Schaden wieder gut?",
			["Den Tafeldienst übernehmen", "Die Risse zusammenkleben", "Die Pausenregel abschreiben", "Fehlende Teile neu zeichnen"],
			[1, 3],
			"Ben kann die Risse zusammenkleben und fehlende Teile neu zeichnen. Beides macht das kaputte Plakat wieder brauchbar.",
			"Überlege, welche Handlungen direkt am beschädigten Gegenstand helfen.",
		),
	],
	jobs: ["Formuliere drei gute Klassenregeln. Begründe eine.", "Verbessere die Regel: „Wer zu spät kommt, muss nachsitzen.“"],
	starts: ["Wir …", "Diese Regel ist wichtig, weil …", "Besser wäre …"],
	topic: "was eine Regel gut macht",
	note: "Positiv, klar, gleich, gemeinsam: gute Regeln.",
};

const voting: StudioLesson = {
	id: "gpg5-klassensprecher",
	picture: election,
	explore: {
		kind: "beats",
		calls: ["Vorstellen", "Wählen", "Auszählen", "Fragen: Nimmst du an?"],
		captions: [
			"Wer möchte? Mira und Kofi melden sich.",
			"Mira stellt sich und ihre Ideen vor.",
			"Alle wählen geheim hinter dem Sichtschutz.",
			"Frau Berger zählt vor der ganzen Klasse aus.",
			"Mira hat mehr Stimmen und nimmt die Wahl an.",
		],
	},
	finalLook: "4",
	hook: "Wahltag in der 5a! Führe die Klasse durch die Wahl.",
	found: "Vorstellen, *geheim* wählen, offen auszählen: So ist eine Wahl fair.",
	pieces: [
		{
			title: "Geheim, frei und gleich",
			text: "*Geheim*: Niemand sieht deine Stimme. *Frei*: Niemand darf dich unter *Druck* setzen. *Gleich*: Jede Stimme zählt gleich viel.",
			picture: secrecy,
		},
		{
			title: "Was Klassensprecher tun",
			text: "Sie *vertreten die ganze Klasse* gegenüber Lehrkräften und Schulleitung. Sie geben Wünsche weiter und vermitteln bei Streit.",
			look: "1",
		},
		{
			title: "So steht es im Gesetz",
			text: "Ab Jahrgangsstufe 5 wählt in Bayern jede Klasse Klassensprecher und Stellvertretung. In der *Klassensprecherversammlung* werden die Schülersprecher gewählt.",
			look: "3",
		},
	],
	rounds: [
		place(
			"steps",
			"Ablauf der Wahl",
			"Bring die Wahl in Ordnung.",
			[
				["a", "zuerst", "sun"],
				["b", "dann", "water"],
				["c", "danach", "people"],
				["d", "als Viertes", "law"],
				["e", "zum Schluss", "land"],
			],
			[
				["Wer kandidieren möchte, meldet sich", "a", "Ohne Kandidaten geht nichts."],
				["Die Kandidaten stellen ihre Ideen vor", "b", "Die Klasse muss wissen, wen sie wählt."],
				["Alle schreiben geheim einen Namen auf", "c", "Das kommt vor dem Zählen."],
				["Die Stimmzettel werden offen gezählt", "d", "Alle dürfen zuschauen."],
				["Die gewählte Person nimmt die Wahl an", "e", "Niemand muss das Amt übernehmen."],
			],
			"Danach wählt ihr noch die Stellvertretung.",
		),
		place(
			"rows",
			"Was wurde verletzt?",
			"Diese Wahlen liefen schief. Welcher Grundsatz fehlt?",
			[
				["g", "geheim", "people"],
				["f", "frei", "fire"],
				["l", "gleich", "law"],
			],
			[
				["Alle rufen ihren Namen laut in die Klasse.", "g", "Jeder hört, wen du wählst."],
				["„Wähl mich, sonst bist du nicht mein Freund!“", "f", "Hier setzt jemand andere unter Druck."],
				["Die Stimmen der großen Kinder zählen doppelt.", "l", "Jede Stimme muss gleich viel zählen."],
			],
			"Geheim, frei und gleich: Alle drei gehören zu einer fairen Wahl.",
		),
		talk(
			"Miras Rede",
			"Hilf Mira bei ihrer Vorstellung.",
			"jonas",
			"mira",
			[
				[
					"Warum willst du Klassensprecherin werden?",
					[
						["Weil ich gern zuhöre und mich für andere einsetze.", "", true],
						["Weil ich dann bestimmen darf.", "Klassensprecher vertreten, sie befehlen nicht."],
						["Weil Kofi doof ist.", "Andere schlechtzumachen ist kein Grund."],
					],
				],
				[
					"Was hast du vor?",
					[
						["Ich schaffe alle Hausaufgaben ab!", "Versprich nichts, was du nicht halten kannst."],
						["Ich frage nach Bällen für die Pause.", "", true],
						["Weiß ich nicht.", "Die Klasse möchte eine Idee hören."],
					],
				],
				[
					"Und wenn dich jemand braucht, der nicht dein Freund ist?",
					[
						["Dann hat er Pech.", "Du vertrittst die ganze Klasse."],
						["Dann soll er jemand anderen fragen.", "Du bist für alle da."],
						["Ich bin für alle da.", "", true],
					],
				],
			],
			"Das klingt gut. Ich überlege mir meine Stimme in Ruhe.",
			"Mira hat ehrliche Gründe und eine echte Idee.",
		),
	],
	tip: "Was könnte passieren, wenn alle deine Stimme sehen?",
	slips: ["Die Klasse entscheidet, nicht die Lehrkraft.", "Das Ergebnis erfahren alle."],
	practice: [
		tap("grund", "Welche drei Wörter beschreiben eine faire Wahl?", ["geheim", "laut", "frei", "gleich", "schnell"], [0, 2, 3], "Geheim, frei und gleich.", "Denk an Lena hinter dem Sichtschutz."),
		choice("aufgabe", "Was ist eine Aufgabe der Klassensprecherin?", "Sie gibt Wünsche der Klasse weiter.", [["Sie verteilt Noten.", "Das machen die Lehrkräfte."], ["Sie bestimmt allein.", "Sie vertritt die Klasse."]], "Sie vertritt die Interessen der ganzen Klasse.", "Für wen spricht sie?"),
	],
	bonus: [
		{ ...bonusType(
			"wahlbild",
			"Alle 24 Kinder haben je eine gültige Stimme abgegeben. Das Bild zeigt die erste Zählung. Wie viele Stimmen fehlen in der Liste noch?",
			["3", "drei", "3 Stimmen", "drei Stimmen"],
			"Es fehlen 3 Stimmen. In der Liste stehen 9 plus 7 plus 5, also 21 Stimmen. Bis 24 fehlen noch 3.",
			"Zähle alle drei Ergebnisse zusammen und vergleiche die Summe mit der Zahl der Kinder.",
		), diagram: votes },
		bonusTap(
			"schulwahl",
			"Die Schule sucht eine Vertretung für alle Klassen. Welche zwei Schritte führen laut Lektion von der Klasse zur Schülervertretung?",
			["Die Schulleitung ernennt die Schülersprecher.", "Die Lehrkräfte wählen die Klassensprecher.", "Die Klasse wählt ihre Klassensprecher.", "Die Klassensprecherversammlung wählt die Schülersprecher."],
			[2, 3],
			"Die Klasse wählt zuerst ihre Klassensprecher. In der Klassensprecherversammlung wählen diese dann die Schülersprecher für die ganze Schule.",
			"Überlege, wer zuerst die Klasse vertritt und wer danach in der Versammlung abstimmt.",
		),
	],
	jobs: ["Welche Aufgaben haben Klassensprecher?", "Schreibe deine eigene Wahlrede."],
	starts: ["Eine Klassensprecherin …", "Wichtig ist, dass …", "Ich möchte …"],
	topic: "eine geheime und faire Wahl",
	note: "Geheim, frei, gleich: So wählt die Klasse.",
};

const circle: StudioLesson = {
	id: "gpg5-klassenrat",
	picture: council,
	explore: {
		kind: "finds",
		spots: [
			{ id: "leitung", x: 250, y: 206, r: 56, label: "Samira im Kreis", ask: "Samira:", answer: "*Leitung*: Sie führt durch das Gespräch." },
			{ id: "protokoll", x: 120, y: 290, r: 56, label: "Kofi mit Papier", ask: "Kofi mit Papier:", answer: "*Protokoll*: Er schreibt Beschlüsse auf." },
			{ id: "zeit", x: 672, y: 280, r: 52, label: "Jonas mit Uhr", ask: "Jonas mit Uhr:", answer: "*Zeitwächter*: Er achtet auf die Zeit." },
			{ id: "regel", x: 562, y: 200, r: 50, label: "Lena mit Karte", ask: "Lena mit Karte:", answer: "*Regelwächter*: Sie achtet auf die Gesprächsregeln." },
			{ id: "post", x: 400, y: 356, r: 48, label: "Roter Kasten", ask: "Roter Kasten:", answer: "*Anliegen*: Lob, Probleme, Wünsche, Ideen" },
		],
	},
	finalLook: "leitung protokoll zeit regel post",
	hook: "Der Klassenrat tagt. Wer hat welche Aufgabe? Tippe an!",
	found: "Im *Klassenrat* besprecht ihr eure Anliegen selbst, mit festen Rollen.",
	pieces: [
		{
			title: "Feste Rollen helfen",
			text: "Alle sitzen im Kreis, zum Beispiel einmal pro Woche. *Leitung*, *Protokoll*, *Zeitwächter* und *Regelwächter* sorgen dafür, dass es klappt.",
			look: "leitung protokoll zeit regel",
		},
		{
			title: "Einen Kompromiss finden",
			text: "Sag deine Meinung und *begründe* sie. Bei einem *Kompromiss* geben *beide Seiten etwas nach*. Dann können alle mit der Lösung leben.",
			look: "leitung",
		},
		{
			title: "Beschließen und umsetzen",
			text: "Ihr stimmt ab. Im *Protokoll* steht, *wer was bis wann* erledigt. Beim nächsten Mal prüft ihr, ob es geklappt hat.",
			look: "protokoll",
		},
	],
	rounds: [
		place(
			"boxes",
			"Was wird hier geübt?",
			"Ordne die Szenen aus dem Klassenrat zu.",
			[
				["z", "aktiv zuhören", "water"],
				["b", "Meinung begründen", "people"],
				["k", "Kompromiss finden", "sun"],
				["u", "Beschluss umsetzen", "land"],
			],
			[
				["Jonas wiederholt, was Mira gesagt hat.", "z", "So zeigt Jonas, dass er sie verstanden hat."],
				["Toni fragt nach: „Meinst du …?“", "z", "Nachfragen hilft beim Verstehen."],
				["„Ich bin für den Tierpark, weil …“", "b", "Achte auf das Wort „weil“."],
				["Fußball und Basketball wechseln sich ab.", "k", "Beide Gruppen geben etwas nach."],
				["Im Protokoll steht, wer die Bälle holt.", "u", "Jetzt weiß jemand, was zu tun ist."],
				["Nach zwei Wochen prüft die Klasse die Regel.", "u", "Klappt es wirklich?"],
			],
			"Demokratie übt man im Kleinen.",
		),
		spot(
			"Wer hilft jetzt?",
			"Tippe auf die Person mit der passenden Rolle.",
			"0",
			[
				["l", 250, 206, "Samira, Leitung", 56],
				["p", 120, 290, "Kofi, Protokoll", 56],
				["z", 672, 280, "Jonas, Zeitwächter", 52],
				["r", 562, 200, "Lena, Regelwächter", 50],
			],
			[
				["„Wir reden schon viel zu lange über den Ausflug!“", "z", "Such das Kind mit der Uhr."],
				["„Aylin hat Toni unterbrochen!“", "r", "Such das Kind mit der Karte."],
				["„Was haben wir letzte Woche beschlossen?“", "p", "Such das Kind mit dem Papier."],
				["„Wer ist als Nächstes dran?“", "l", "Such das Kind, das durch das Gespräch führt."],
			],
			"Jede Rolle macht das Gespräch leichter.",
		),
		mixer(
			"Ausflug: zwei Wünsche",
			"Zehn Kinder wollen ins Schwimmbad, zwölf in den Kletterpark.",
			["0", "leitung", "leitung", "protokoll"],
			[
				["Zuerst", [["stimmen alle sofort ab", "Dann hört niemand die Gründe."], ["nennen beide Gruppen ihre Gründe", "", true], ["entscheidet der Lauteste", "Jede Stimme zählt gleich viel."]], "."],
				["Ein Kompromiss ist:", [["„Jetzt Kletterpark, im Sommer Badetag.“", "", true], ["„Wir sind mehr, also Schluss.“", "Hier gibt nur eine Seite nach."], ["„Dann fahren wir gar nicht.“", "Damit ist niemand zufrieden."]]],
				["Ins Protokoll kommt,", [["wer am lautesten war", "Das hilft niemandem."], ["wer verloren hat", "Bei einem Kompromiss verliert niemand."], ["wer was bis wann erledigt", "", true]], "."],
			],
			"Mit diesem Beschluss können alle leben.",
		),
	],
	tip: "Wer gibt bei einem Kompromiss etwas nach?",
	slips: ["Dann ist die andere Seite unzufrieden.", "Ein Kompromiss beendet den Streit gerade."],
	practice: [
		choice("protokoll", "Wer schreibt die Beschlüsse auf?", "das Protokoll", [["der Zeitwächter", "Er schaut auf die Uhr."], ["die Leitung", "Sie führt durch das Gespräch."]], "So weiß später jeder, was beschlossen wurde.", "Denk an Kofi mit dem Papier."),
		tap("regeln", "Tippe drei gute Gesprächsregeln an.", ["Wir lassen andere ausreden.", "Wer laut ist, hat recht.", "Wir melden uns.", "Wir bleiben beim Thema."], [0, 2, 3], "Mit diesen Regeln kommen alle zu Wort.", "Eine Regel davon ist unfair."),
	],
	bonus: [
		choice(
			"termin",
			"Im Protokoll steht „Mia besorgt die Farben.“ Bei der nächsten Sitzung fehlen sie noch. Welche Ergänzung macht den Auftrag zeitlich überprüfbar?",
			"bis Freitag vor der Pause",
			[["für unser Klassenplakat", "Das beschreibt den Zweck. Bis wann braucht die Klasse die Farben?"], ["gemeinsam mit Toni", "Ein zweiter Name sagt noch nichts über den Zeitpunkt."]],
			"„Bis Freitag vor der Pause“ legt eine Frist fest. Wer was erledigt, steht schon im Protokoll. Jetzt lässt sich auch der Termin prüfen.",
		),
		bonusTap(
			"rollen",
			"Kinder reden durcheinander und die Sitzung dauert schon zu lange. Welche zwei Rollen achten ausdrücklich auf diese beiden Probleme?",
			["Protokoll", "Gesprächsleitung", "Regelwächter", "Zeitwächter"],
			[2, 3],
			"Der Regelwächter erinnert an das Ausredenlassen. Der Zeitwächter achtet darauf, dass der Klassenrat pünktlich endet.",
			"Unterscheide die Aufsicht über Regeln und Zeit von der Leitung und dem Aufschreiben der Beschlüsse.",
		),
	],
	jobs: ["Nenne vier Gesprächsregeln. Welche ist besonders wichtig?", "Schwimmbad oder Kletterpark? Beschreibe den Weg zum Beschluss."],
	starts: ["Zuerst …", "Dann stimmen wir …", "Ein Kompromiss wäre …"],
	topic: "Rollen und Kompromiss im Klassenrat",
	note: "Zuhören, begründen, Kompromiss finden, umsetzen.",
};

const families: StudioLesson = {
	id: "gpg5-familienformen",
	picture: homes,
	explore: {
		kind: "tune",
		controls: [{ id: "f", label: "Haus", stops: ["1", "2", "3", "4", "5", "6"], slider: true }],
		start: [0],
		read: ([f]) =>
			[
				"Mutter, Vater und ihre Kinder, mit oder ohne Trauschein.",
				"Ein Kind lebt mit einem Elternteil.",
				"Zwei Erwachsene bringen Kinder aus früheren Beziehungen mit.",
				"Ein Kind hat zwei Mütter oder zwei Väter.",
				"Großeltern, Eltern und Kinder unter einem Dach.",
				"Eine Familie gibt einem Kind ein sicheres Zuhause.",
			][f],
		goal: ([f]) => f === 5,
	},
	finalLook: "f2",
	hook: "Wer wohnt hier? Schau in alle sechs Häuser!",
	found: "Familie ist, wo Menschen dauerhaft *füreinander sorgen*.",
	pieces: [
		{
			title: "Patchwork und Regenbogen",
			text: "In einer *Patchworkfamilie* bringen Partner Kinder aus früheren Beziehungen mit. In einer *Regenbogenfamilie* hat ein Kind zwei Mütter oder zwei Väter.",
			look: "f3",
		},
		{
			title: "Wenn Eltern sich trennen",
			text: "Das ist für Kinder oft schwer. Die Eltern *bleiben Eltern*. Kinder haben ein Recht auf Kontakt zu beiden, wenn es ihnen guttut.",
			look: "f1",
		},
		{
			title: "Was wirklich zählt",
			text: "Nicht die Form ist wichtig, sondern wie alle *miteinander umgehen*. Manche Paare leben ohne Kinder. Über andere Familien spricht man mit *Respekt*.",
			picture: carePicture,
		},
	],
	rounds: [
		place(
			"rows",
			"Welche Familienform ist es?",
			"Ordne die Kinder ihrer Familie zu.",
			[
				["e", "Ein-Eltern-Familie", "water"],
				["p", "Patchworkfamilie", "sun"],
				["r", "Regenbogenfamilie", "people"],
				["d", "drei Generationen", "earth"],
				["f", "Pflegefamilie", "land"],
			],
			[
				["Emil lebt bei seiner Mutter und besucht den Vater.", "e", "Im Alltag lebt Emil mit einem Elternteil."],
				["Zoe lebt mit Mutter, neuem Partner und dessen Söhnen.", "p", "Zwei Familien sind zusammengewachsen."],
				["Finn hat zwei Mütter.", "r", "Diese Familie heißt wie etwas Buntes am Himmel."],
				["Bei Ayşe wohnen Oma und Opa mit im Haus.", "d", "Zähle: Großeltern, Eltern, Kind."],
				["Lukas lebt bei einer Familie, die ihn betreut.", "f", "Seine Eltern können gerade nicht für ihn sorgen."],
			],
			"Jede Form kann ein gutes Zuhause sein.",
		),
		tune(
			"Such das passende Haus",
			"Stell das Haus ein, das gesucht ist.",
			[{ id: "f", label: "Haus", stops: ["1", "2", "3", "4", "5", "6"], slider: true }],
			[0],
			([f]) => ["Eltern mit Kindern", "Ein-Eltern-Familie", "Patchworkfamilie", "Regenbogenfamilie", "Drei Generationen", "Pflegefamilie"][f],
			[
				["Hier leben Kinder aus zwei früheren Familien zusammen.", ([f]) => f === 2, "Wie bei einer Flickendecke gehören Teile aus zwei Familien zusammen."],
				["Hier lebt die Oma mit im Haus.", ([f]) => f === 4, "Such jemanden mit weißen Haaren."],
				["Hier sorgt eine Mutter allein für ihr Kind.", ([f]) => f === 1, "Such das Haus mit nur zwei Menschen."],
			],
			"Du erkennst Familienformen auf einen Blick.",
		),
		talk(
			"Respektvoll reagieren",
			"Toni ist neu und erzählt von zu Hause. Wie antwortet Samira?",
			"toni",
			"samira",
			[
				[
					"Meine Eltern haben sich getrennt.",
					[
						["Haha, wie blöd!", "Lachen verletzt."],
						["Das ist bestimmt nicht leicht für dich.", "", true],
						["Dann hast du keine Familie mehr.", "Die Eltern bleiben Eltern."],
					],
				],
				[
					"Einige haben gelacht, als ich es erzählt habe.",
					[
						["Selbst schuld, wenn du es sagst.", "Toni hat nichts falsch gemacht."],
						["Lach doch einfach mit.", "So muss Toni seine Gefühle verstecken."],
						["Das war nicht in Ordnung. Ich sage es ihnen.", "", true],
					],
				],
				[
					"Danke. Ich kenne hier noch keinen.",
					[
						["Magst du in der Pause mitspielen?", "", true],
						["Das merkt man.", "Das hilft Toni nicht."],
						["Frag jemand anderen.", "Du kannst selbst etwas tun."],
					],
				],
			],
			"Gern! Jetzt freue ich mich auf die Pause.",
			"Niemand darf wegen seiner Familie ausgegrenzt werden.",
		),
	],
	tip: "Eine Patchworkdecke besteht aus vielen Teilen.",
	slips: ["Das ist eine Ein-Eltern-Familie.", "Das sind drei Generationen unter einem Dach."],
	practice: [
		choice("regenbogen", "Was ist eine Regenbogenfamilie?", "Kinder haben zwei Mütter oder zwei Väter.", [["Die Familie hat ein buntes Haus.", "Die Farbe des Hauses ist egal."], ["Oma und Opa wohnen mit im Haus.", "Das sind drei Generationen."]], "Der Regenbogen steht für Vielfalt.", "Schau noch einmal in Haus 4."),
		tap("wichtig", "Was macht jede gute Familie aus? Tippe zwei an.", ["füreinander sorgen", "ein großes Auto", "einander zuhören", "gleicher Nachname"], [0, 2], "Die Form ist nicht entscheidend.", "Denk an das Bild mit den drei Szenen."),
	],
	bonus: [
		choice(
			"mehrere",
			"Zoe lebt mit Mutter und Stiefvater. Am Wochenende ist sie beim Vater. Was stimmt?",
			"Mutter und Vater bleiben beide ihre Eltern.",
			[["Nur wer im selben Haushalt wohnt, bleibt Elternteil.", "Auch am Wochenende gehört Zoe zur Familie ihres Vaters."], ["Der Stiefvater ersetzt automatisch den Vater.", "Ein neuer Partner ändert nichts daran, wer Zoes Eltern sind."]],
			"Mutter und Vater bleiben beide ihre Eltern. Die Trennung ändert den Wohnort oder den Alltag, aber nicht diese Beziehung.",
		),
		bonusTap(
			"haushalt",
			"Nuri lebt mit seiner Mutter, Oma und Opa in einer Wohnung. Welche zwei Aussagen kannst du daraus sicher ableiten?",
			["Mehrere Generationen wohnen zusammen.", "Seine Eltern sind geschieden.", "Nuri wohnt mit einem Elternteil.", "Die Großeltern übernehmen die ganze Betreuung."],
			[0, 2],
			"Nuri wohnt mit einem Elternteil, seiner Mutter. Mit Oma und Opa leben mehrere Generationen zusammen. Über eine Scheidung oder die Betreuung steht dort nichts.",
			"Unterscheide, wer dort wohnt, von Vermutungen über das Leben der Familie.",
		),
	],
	jobs: ["Beschreibe drei Familienformen. Was haben alle gemeinsam?", "Die Eltern eines Kindes haben sich getrennt, andere lachen. Wie reagierst du?"],
	starts: ["In einer … lebt …", "Alle Familien …", "Ich würde sagen: …"],
	topic: "Familien haben viele Formen",
	note: "Familie ist, wo Menschen füreinander sorgen.",
};

const shift: StudioLesson = {
	id: "gpg5-familienwandel",
	picture: change,
	explore: {
		kind: "tune",
		controls: [
			{ id: "z", label: "Zeit", stops: ["um 1960", "heute"] },
			{ id: "m", label: "Tageszeit", stops: ["Morgen", "Abend"] },
		],
		start: [0, 0],
		read: ([z, m]) =>
			z
				? m
					? "Vater und Mutter kochen, Lena deckt den Tisch."
					: "Beide Eltern gehen zur Arbeit, Lena in die Schule."
				: m
					? "Der Vater liest Zeitung, die Mutter kocht."
					: "Der Vater geht zur Arbeit, die Mutter bleibt zu Hause.",
		goal: ([z, m]) => z === 1 && m === 1,
	},
	finalLook: "z1 m1",
	hook: "Eine Küche, zwei Zeiten. Wer arbeitet, wer kocht? Vergleiche Morgen und Abend!",
	found: "Heute sind viele Familien anders als *früher*. Dafür gibt es Gründe.",
	pieces: [
		{
			title: "Gleiche Rechte",
			text: "Im Grundgesetz steht: *Männer und Frauen sind gleichberechtigt*. Oft arbeiten *beide Eltern*. Kinder sind dann auch in Krippe, Kita oder Ganztagsschule.",
			look: "z1 m0",
		},
		{
			title: "Neue Gesetze",
			text: "*Seit 2017* gibt es die *Ehe für alle*: Auch zwei Frauen oder zwei Männer dürfen in Deutschland heiraten.",
			look: "z1 m1",
		},
		{
			title: "Drei Bereiche wirken zusammen",
			text: "Auch die *Einstellung* hat sich geändert: Viele leben ohne Trauschein. Trennungen kommen häufiger vor. Für die Arbeit ziehen manche weit weg von Verwandten.",
			picture: reasonsForChange,
		},
	],
	rounds: [
		place(
			"boxes",
			"Gründe für den Wandel",
			"Welcher Bereich steckt dahinter?",
			[
				["g", "Gesetze", "law"],
				["a", "Arbeit", "earth"],
				["e", "Einstellung", "land"],
			],
			[
				["Seit 2017 gibt es die Ehe für alle.", "g", "Das hat der Bundestag beschlossen."],
				["Männer und Frauen sind gleichberechtigt.", "g", "Das steht im Grundgesetz."],
				["Beide Eltern haben einen Beruf.", "a", "Hier geht es ums Geldverdienen."],
				["Für eine Stelle zieht die Familie weit weg.", "a", "Warum zieht die Familie um?"],
				["Ohne Trauschein leben ist für viele normal.", "e", "Hier geht es darum, was Menschen denken."],
				["Patchworkfamilien werden eher akzeptiert.", "e", "Hier geht es darum, was Menschen denken."],
			],
			"Gesetze, Arbeit und Einstellungen wirken zusammen.",
		),
		tune(
			"Finde die richtige Szene",
			"Stell Zeit und Tageszeit ein.",
			[
				{ id: "z", label: "Zeit", stops: ["um 1960", "heute"] },
				{ id: "m", label: "Tageszeit", stops: ["Morgen", "Abend"] },
			],
			[0, 1],
			([z, m]) => `${z ? "heute" : "um 1960"}, ${m ? "am Abend" : "am Morgen"}`,
			[
				["Beide Eltern haben eine Tasche für die Arbeit.", ([z, m]) => z === 1 && m === 0, "Zähle die Taschen. Wann verlässt man das Haus?"],
				["Nur der Vater geht zur Arbeit.", ([z, m]) => z === 0 && m === 0, "So galt es vor einigen Jahrzehnten als normal."],
				["Alle helfen beim Abendessen.", ([z, m]) => z === 1 && m === 1, "Such das Bild, in dem Lena den Teller trägt."],
			],
			"Du kannst früher und heute vergleichen.",
		),
		talk(
			"Frag die Oma",
			"Aylins Oma erzählt. Was antwortet Aylin?",
			"granny",
			"aylin",
			[
				[
					"Früher blieb ich zu Hause und Opa verdiente das Geld.",
					[
						["Heute arbeiten oft beide Eltern.", "", true],
						["Heute arbeitet niemand mehr.", "Schau dir das Bild von heute Morgen an."],
						["Das ist heute Vorschrift.", "Familien entscheiden das selbst."],
					],
				],
				[
					"Und wer passt dann auf die Kinder auf?",
					[
						["Niemand.", "Kinder brauchen Betreuung."],
						["Kita und Ganztagsschule helfen den Eltern.", "", true],
						["Der Bundestag.", "Er beschließt Gesetze."],
					],
				],
				[
					"Meine Nachbarinnen haben geheiratet. Zwei Frauen! Geht das?",
					[
						["Nein, das ist verboten.", "Das Gesetz hat sich geändert."],
						["Ja, schon seit 1949.", "1949 entstand das Grundgesetz."],
						["Ja, seit 2017 gibt es die Ehe für alle.", "", true],
					],
				],
			],
			"Schön. Dann backe ich ihnen einen Kuchen!",
			"Du hast drei Gründe für den Wandel erklärt.",
		),
	],
	tip: "Es ist noch gar nicht so lange her.",
	slips: ["1949 entstand das Grundgesetz.", "1990 wurde Deutschland wieder eins."],
	practice: [
		tap("gruende", "Warum sind Familien heute vielfältiger? Tippe drei an.", ["Gleichberechtigung", "größere Fernseher", "Berufe beider Eltern", "neue Gesetze", "mehr Regen"], [0, 2, 3], "Dazu kommen neue Einstellungen.", "Denk an Gesetzbuch und Koffer."),
		choice("grundgesetz", "Was steht im Grundgesetz?", "Männer und Frauen sind gleichberechtigt.", [["Mütter bleiben zu Hause.", "Das war früher oft so, steht aber nicht im Grundgesetz."], ["Väter kochen am Abend.", "Das regelt jede Familie selbst."]], "Gleichberechtigung ist ein Grundrecht.", "Es geht um gleiche Rechte."),
	],
	bonus: [
		choice(
			"quelle",
			"Du suchst eine aktuelle Zahl zu Alleinerziehenden. Wo schaust du nach?",
			"beim Statistischen Bundesamt",
			[["in den Ergebnissen der letzten Klassenumfrage", "Eine Klasse steht nicht für alle Familien in Deutschland."], ["in der Erinnerung einer früheren Generation", "Ein persönlicher Bericht erzählt von früher. Er liefert keine aktuelle Statistik."]],
			"Beim Statistischen Bundesamt findest du aktuelle Zahlen für ganz Deutschland. Einzelne Erinnerungen oder eine Klassenumfrage reichen dafür nicht.",
		),
		bonusTap(
			"umzugsplan",
			"Beide Eltern arbeiten bis nachmittags. Wegen einer neuen Stelle zieht die Familie weit weg von den Großeltern. Welche zwei Folgen lassen sich aus dem Text ableiten?",
			["Die Großeltern holen das Kind wie bisher täglich ab.", "Der Weg zu den Großeltern wird länger.", "Betreuung am Nachmittag kann nötig werden.", "Ein Elternteil muss den Beruf aufgeben."],
			[1, 2],
			"Der Umzug verlängert den Weg zu den Großeltern. Weil beide Eltern arbeiten, kann eine Betreuung am Nachmittag helfen, etwa in der Ganztagsschule.",
			"Prüfe getrennt, was sich durch die Entfernung und was sich durch die Arbeitszeiten ändert.",
		),
	],
	jobs: ["Nenne drei Ursachen für den Wandel. Erkläre eine.", "Suche beim Statistischen Bundesamt eine Zahl zu Familien. Erkläre sie."],
	starts: ["Früher war …", "Heute …", "Ein Grund dafür ist …"],
	topic: "Familie um 1960 und heute",
	note: "Gesetze, Arbeit, Einstellung: Familien wandeln sich.",
};

const inclusion: StudioLesson = {
	id: "gpg5-inklusion",
	picture: access,
	explore: {
		kind: "tune",
		controls: [
			{ id: "r", label: "Eingang", stops: ["Treppe", "Rampe"] },
			{ id: "d", label: "Durchsage", stops: ["nur zum Hören", "auch zum Lesen"] },
		],
		start: [0, 0],
		read: ([r, d]) =>
			r && d
				? "Alle sind drin und wissen Bescheid. Keine Barriere mehr!"
				: r
					? "Mira ist oben. Aber Lena hört die Durchsage nicht."
					: d
						? "Lena liest die Tafel. Aber Mira kommt nicht hinauf."
						: "Mira kommt nicht hinauf und Lena hört die Durchsage nicht.",
		goal: ([r, d]) => r === 1 && d === 1,
	},
	finalLook: "r1 d1",
	hook: "Mira fährt Rollstuhl, Lena hört schlecht. Bau die Schule so um, dass beide mitmachen können!",
	found: "*Barrieren* behindern Menschen. Man kann sie *abbauen*.",
	pieces: [
		{
			title: "Was heißt Inklusion?",
			text: "*Alle gehören von Anfang an dazu* und können mitmachen. Dafür baut man *Barrieren* ab. Seit 2009 gilt dafür in Deutschland die UN-Behindertenrechtskonvention.",
			look: "r1 d1",
		},
		{
			title: "Fragen statt bestimmen",
			text: "Frag, *ob und wie* jemand Hilfe möchte. Schieb niemanden ungefragt. Sprich *direkt mit der Person*, nicht mit ihrer Begleitung.",
			look: "r0 d0",
		},
		{
			title: "Alle haben Stärken",
			text: "Verteilt Aufgaben so, dass *jede und jeder* etwas beiträgt. Lachen über eine Behinderung verletzt. Zusammen etwas zu schaffen verbindet.",
			picture: stage,
		},
	],
	rounds: [
		place(
			"boxes",
			"Wertschätzend oder nicht?",
			"Wie wirkt das auf den anderen?",
			[
				["w", "wertschätzend", "land"],
				["n", "nicht wertschätzend", "fire"],
			],
			[
				["Du fragst Mira, ob du die Tür aufhalten sollst.", "w", "Fragen zeigt Respekt."],
				["Lars ist blind und erzählt gut. Er hält den Vortrag.", "w", "Alle bringen ihre Stärken ein."],
				["Das Sommerfest ist an einem Ort, den alle erreichen.", "w", "So gibt es von Anfang an keine Barriere."],
				["Du redest mit der Begleitung statt mit dem Jungen.", "n", "Sprich mit dem, um den es geht."],
				["Einige lachen über Gebärden.", "n", "Gebärdensprache ist eine vollwertige Sprache."],
				["Du erledigst Pauls Aufgabe ungefragt.", "n", "So kann Paul nichts beitragen."],
			],
			"Auf Augenhöhe sprechen, fragen und alle mitmachen lassen.",
		),
		place(
			"rows",
			"Barriere abbauen",
			"Was hilft hier?",
			[
				["t", "Treppe am Eingang", "earth"],
				["d", "Durchsage am Bahnhof", "water"],
				["a", "Ampel nur mit Licht", "sun"],
				["l", "Text mit schweren Wörtern", "people"],
			],
			[
				["Rampe oder Aufzug", "t", "Hier kommt ein Rollstuhl nicht weiter."],
				["Text auf dem Bildschirm", "d", "Wer nicht hört, kann vielleicht lesen."],
				["Töne zum Hören", "a", "Wer nicht sieht, kann vielleicht hören."],
				["leichte Sprache mit Bildern", "l", "Kurze Sätze helfen vielen."],
			],
			"Oft hilft das nicht nur einem, sondern vielen.",
		),
		mixer(
			"Theater für alle",
			"Eure Klasse plant ein Stück. Mira fährt Rollstuhl, Lena hört schlecht.",
			["r0 d0", "r1 d0", "r1 d0", "r1 d1"],
			[
				["Zuerst", [["entscheidet ihr für die beiden", "Sie wissen selbst am besten, was sie brauchen."], ["fragt ihr beide, was sie sich wünschen", "", true], ["bekommen beide keine Rolle", "Alle gehören dazu."]], "."],
				["Die Bühne bekommt", [["eine Rampe", "", true], ["drei hohe Stufen", "Damit bleibt Mira unten."], ["einen Zaun", "Das wäre eine neue Barriere."]], "."],
				["Den Einsatz gebt ihr", [["leise von hinten", "Lena hört schlecht."], ["gar nicht", "Dann weiß niemand, wann er dran ist."], ["mit einem Handzeichen", "", true]], "."],
			],
			"So können alle auf die Bühne.",
		),
	],
	tip: "Wer weiß am besten, was die Mitschülerin braucht?",
	slips: ["Das ist übergriffig. Vielleicht will sie allein fahren.", "Sprich direkt mit ihr."],
	practice: [
		choice("inklusion", "Was heißt Inklusion?", "Alle gehören von Anfang an dazu.", [["Jeder bleibt für sich.", "Es geht ums Mitmachen."], ["Nur manche dürfen mitmachen.", "Dann wären andere ausgeschlossen."]], "Dafür baut man Barrieren ab.", "Denk an die Schule nach dem Umbau."),
		tap("barrieren", "Welche zwei Dinge sind Barrieren für Mira im Rollstuhl?", ["hohe Bordsteinkante", "breite Tür", "Treppe ohne Aufzug", "Rampe"], [0, 2], "Stufen halten Räder auf.", "Wo kommen Räder nicht weiter?"),
	],
	bonus: [
		choice(
			"durchsage",
			"Die Durchsage zum Raumwechsel erreicht ein gehörloses Kind nicht. Wie kann es den neuen Raum gleichzeitig mit den anderen selbst erfahren?",
			"Den Raum zur selben Zeit auf einem Bildschirm anzeigen",
			[["Die Durchsage noch einmal lauter abspielen", "Die Information kommt wieder nur als Ton an."], ["Den Raum später im Klassenheft eintragen", "Ein Eintrag wäre lesbar. Wann braucht das Kind die Nachricht?"]],
			"Ein Bildschirm zeigt den Raum zur selben Zeit als Text. Das Kind kann ihn selbst lesen, auch wenn es die Durchsage nicht hört.",
		),
		bonusTap(
			"projekt",
			"Eine Gruppe plant einen Film mit einem gehörlosen Mitschüler. Welche zwei Entscheidungen ermöglichen ihm, von Anfang an mitzuarbeiten?",
			["Die Aufgaben nur in Sprachnachrichten verteilen", "Ihn direkt nach seiner Wunschaufgabe fragen", "Seine Begleitung für ihn entscheiden lassen", "Absprachen auch schriftlich festhalten"],
			[1, 3],
			"Die Gruppe fragt ihn direkt nach seiner Wunschaufgabe. Schriftliche Absprachen kann er selbst lesen. So kann er mitentscheiden und mitarbeiten.",
			"Wer soll über die Aufgabe entscheiden und wie erreichen ihn die Absprachen?",
		),
	],
	jobs: ["Was ist eine Barriere und wie baut man sie ab?", "Plant ein Theaterstück, bei dem alle mitmachen können."],
	starts: ["Eine Barriere ist …", "Zum Beispiel …", "Damit alle mitmachen können, …"],
	topic: "eine Schule ohne Barrieren",
	note: "Barrieren abbauen: Alle gehören von Anfang an dazu.",
};

export const TOGETHER: StudioLesson[] = [quarrel, fair, agreements, voting, circle, families, shift, inclusion];
