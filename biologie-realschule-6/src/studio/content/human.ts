// Lernbereich 2, first half: inheritance, growing up and the human body.
// Facts in plain words, invented examples, never a question about the child.
import {
	cats, consent, cuttings, eggWay, growing, meeting, shields, siblings, spermWay, twoWays,
} from "../scenes/human";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap, tune, type } from "./make";

const HEIGHTS = [8, 12, 19, 30];
const traits: StudioLesson = {
	id: "b6-merkmale",
	picture: cuttings,
	explore: {
		kind: "tune",
		controls: [
			{ id: "w", label: "Wasser für B", stops: ["wenig", "genug"] },
			{ id: "l", label: "Platz für B", stops: ["im Schatten", "in der Sonne"] },
		],
		start: [0, 0],
		read: ([w, l]) => `Nach sechs Wochen: Steckling A ist *30 cm* hoch, Steckling B *${HEIGHTS[w * 2 + l]} cm*.`,
		goal: ([w, l]) => w === 1 && l === 1,
	},
	finalLook: "w0 l0",
	hook: "Beide Stecklinge stammen von *einer* Mutterpflanze. Warum ist B so klein? Hilf ihm!",
	found: "Gleiche *Erbanlagen*, aber andere *Umwelt*: Beides zusammen entscheidet, wie eine Pflanze wächst.",
	pieces: [
		{
			title: "Was ist ein Gen?",
			text: "Ein *Gen* ist ein Abschnitt der *Erbsubstanz*. Es trägt *Erbinformation*. Im Bild stehen die Perlen für Gene. Stecklinge haben dieselben wie ihre Mutterpflanze.",
			look: "w1 l1",
		},
		{
			title: "Zwei wirken zusammen",
			text: "Wie groß ein Mensch wird, hängt von seinen *Genen* ab. Aber auch von Ernährung, Schlaf und Krankheiten.",
			chips: [[c("mind", "Erbanlagen"), c("plain", "+"), c("water", "Umwelt"), c("plain", "→"), c("body", "Körpergröße")]],
		},
		{
			title: "Das wird nicht vererbt",
			text: "Eine *Narbe* oder ein eingerissenes Ohr wird nicht vererbt. Auch *Können* nicht: Klavierspielen muss jeder selbst *lernen*.",
			picture: cats,
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Erworben oder beides zusammen?",
			"Was kam erst im Leben dazu? Und wo wirken Anlagen und Umwelt zusammen?",
			[["u", "erworben oder gelernt", "tool"], ["b", "Anlagen und Umwelt", "plant"]],
			[
				["eine Narbe nach einem Sturz", "u", "Die Verletzung kam erst durch den Unfall."],
				["die Körpergröße eines Menschen", "b", "Gene und Ernährung wirken hier zusammen."],
				["Fahrrad fahren können", "u", "Das muss jeder selbst üben."],
				["die Höhe einer Sonnenblume", "b", "Sie hängt von der Sorte ab und vom Wasser."],
				["ein Loch für den Ohrring", "u", "Das wurde erst später gestochen."],
				["das Gewicht eines Hundes", "b", "Die Rasse zählt, aber auch das Futter."],
			],
			"Richtig sortiert! Oft wirkt beides zusammen.",
		),
		spot(
			"Die Katzenfamilie",
			"Malik erzählt von seiner Katze. Tipp an, was er meint.",
			"0",
			[["ohr", 264, 96, "das rechte Ohr der Mutter mit einer Kerbe", 40], ["band", 220, 224, "das blaue Halsband der Mutter", 34], ["rot", 480, 284, "das ganz rote Kätzchen", 62], ["bunt", 664, 284, "das rot und schwarz gefleckte Kätzchen", 62]],
			[
				["Das kommt von einem *Kampf*. Kein Kätzchen erbt es.", "ohr", "Such bei der Mutter eine Verletzung."],
				["Das hat ihr ein *Mensch* angelegt.", "band", "Such etwas, das nicht zum Körper gehört."],
				["Hier steckt eine *neue Mischung*: Anlagen für Rot und für Schwarz.", "bunt", "Welches Kätzchen hat zwei Farben?"],
				["Dieses Kätzchen ist so *rot* wie seine Mutter.", "rot", "Such das Kätzchen mit nur einer Fellfarbe."],
			],
			"Alles gefunden: vererbt, neu gemischt und erworben.",
			cats,
		),
		talk(
			"Emil fragt nach",
			"Emil hat drei Behauptungen. Gib Malik die Antwort, die *stimmt*.",
			"emil",
			"malik",
			[
				["Meine Cousine spielt toll Klavier. Das hat sie fertig geerbt!", [["Klar, Klavierspielen steht in den Genen.", "Kein Baby kommt als Pianistin auf die Welt."], ["Nein, sie hat es gelernt und geübt.", "", true], ["Gene haben nie etwas mit Lernen zu tun.", "Anlagen können das Lernen leichter machen. „Nie“ ist zu viel."]]],
				["Zwei Stecklinge einer Pflanze werden also immer gleich hoch.", [["Nur wenn Wasser und Licht auch gleich sind.", "", true], ["Ja, denn ihre Gene sind gleich.", "Denk an Steckling B im Schatten."], ["Nein, denn ihre Gene sind verschieden.", "Stecklinge haben dieselben Gene wie die Mutterpflanze."]]],
				["Der Igel hinten hat eine Narbe. Bekommen seine Jungen auch eine?", [["Ja, aber eine kleinere.", "Eine Verletzung ändert die Erbinformation nicht."], ["Nur die Weibchen.", "Mit dem Geschlecht hat das nichts zu tun."], ["Nein, eine Verletzung wird nicht vererbt.", "", true]]],
			],
			"Danke, Malik. Jetzt sehe ich den Unterschied!",
			"Du kennst den Unterschied zwischen geerbt, gelernt und erworben.",
		),
	],
	tip: "Denk an die Perlen im Bild. Was tragen sie?",
	slips: [
		"Was du durch Training lernst, steht nicht fertig in den Genen.",
		"Gene haben alle Lebewesen, und sie sind kein Organ.",
	],
	practice: [
		choice("c1", "Zwei Stecklinge stammen von derselben Pflanze. Einer bleibt viel kleiner.\nWas kann der Grund sein?", "Er bekam weniger Wasser.", [["Er hat kleinere Gene.", "Stecklinge einer Pflanze haben dieselben Gene."], ["Er hat eine andere Mutterpflanze.", "Lies noch einmal: Sie stammen von derselben."], ["Er hat sich das Wachsen nicht gemerkt.", "Wachsen ist keine Lernaufgabe."]], "Die Anlagen sind gleich. Dann muss sich etwas in der Umwelt unterscheiden.", "Was ist bei beiden gleich, was kann verschieden sein?"),
		tap("t2", "Was gibt ein Tier oder ein Mensch *nicht* an die Kinder weiter?", ["eine Narbe am Knie", "Anlagen für die Fellfarbe", "das Schwimmenkönnen", "einen gebrochenen Arm"], [0, 2, 3], "Verletzungen und Gelerntes stehen nicht in der Erbinformation. Anlagen schon.", "Was kam erst im Lauf des Lebens dazu?"),
		choice("c2", "Zwei Schwestern sind 158 cm und 171 cm groß.\nWas darfst du sagen?", "Gene und Umwelt können beide mitspielen.", [["Das liegt allein an den Genen.", "Auch Ernährung oder eine Krankheit beeinflussen das Wachsen."], ["Die Größere hat mehr gegessen.", "Das weißt du nicht, und es wäre höchstens ein Teil der Erklärung."], ["Eine von beiden ist nicht verwandt.", "Auch Geschwister können verschieden groß sein."]], "Aus der Größe allein kannst du nicht ablesen, wie viel von den Genen kommt und wie viel von der Umwelt.", "Vorsicht mit einer einzigen Ursache."),
	],
	bonus: [
		choice("b1", "Du willst prüfen, ob die *Gene* beeinflussen, wie hoch Tomaten werden.\nWelcher Vergleich passt?", "zwei Sorten, beide in der Sonne", [["zwei Stecklinge einer Pflanze, einer im Schatten", "So prüfst du die Umwelt, denn die Gene sind gleich."], ["zwei Sorten, eine davon im Schatten", "Jetzt sind zwei Dinge verschieden. Was war dann die Ursache?"], ["eine Pflanze, die du jeden Tag misst", "Es fehlt etwas zum Vergleichen."]], "Die Sorten haben verschiedene Gene. Sonne, Wasser und Erde bleiben gleich. So bleibt nur ein Unterschied übrig.", "Nur die Gene dürfen verschieden sein."),
		tap("b2", "Eineiige Zwillinge haben fast gleiche Gene. Nur einer spielt jeden Tag Handball.\nWorin können sie sich *trotzdem* unterscheiden? Tipp *zwei* an.", ["in den Genen von ihrer Mutter", "in der Kraft ihrer Arme", "in einer Narbe am Ellenbogen", "in der Frage, wer ihr Vater ist"], [1, 2], "Training und Verletzungen kommen aus der Umwelt. Eltern und Gene haben beide gemeinsam.", "Was kann im Leben der beiden verschieden sein?"),
	],
	jobs: [
		"Zwei gleiche Stecklinge, verschieden viel Wasser: Was zeigt das?",
		"„Klavierspielen ist fertig geerbt.“ Prüfe diese Aussage.",
	],
	starts: ["Gleich sind …", "Verschieden ist …", "Das zeigt, dass …"],
	topic: "Was Gene und Umwelt bewirken",
	note: "Gleiche Gene, andere Umwelt: 30 cm und 8 cm.",
};

const FATHERS: Control = { id: "v", label: "Spermium", stops: ["1", "2", "3"] };
const MOTHERS: Control = { id: "m", label: "Eizelle", stops: ["1", "2", "3"] };
const germCells: StudioLesson = {
	id: "b6-keimzellen",
	picture: meeting,
	explore: {
		kind: "beats",
		calls: ["Losschwimmen", "Treffen", "Verschmelzen", "Teilen"],
		captions: [
			"Links *Spermien* vom Vater, rechts die *Eizelle* der Mutter. Jede trägt Erbinformation.",
			"Die Spermien schwimmen zur Eizelle. Sie ist viel größer als jedes Spermium.",
			"*Ein* Spermium dringt ein. Die anderen kommen nicht mehr hinein.",
			"Beide *verschmelzen*. Jetzt liegt die Erbinformation von beiden Eltern beisammen: *Befruchtung*!",
			"Die Zelle teilt sich, immer wieder. So beginnt ein *neuer Mensch*.",
		],
	},
	finalLook: "3",
	hook: "Wie beginnt ein *neuer Mensch*? Verfolge die winzigen Zellen!",
	found: "Von *beiden* Eltern kommt Erbinformation. Zusammen ergibt sie eine *neue Mischung*.",
	pieces: [
		{
			title: "Männlich und weiblich",
			text: "Spermium und Eizelle heißen *Keimzellen*. Verschmelzen sie, ist das die *Befruchtung*.",
			chips: [[c("water", "Spermium"), c("plain", "+"), c("body", "Eizelle"), c("plain", "→"), c("light", "befruchtete Eizelle")]],
			look: "2",
		},
		{
			title: "Jedes Kind ist neu gemischt",
			text: "In jeder Keimzelle steckt eine andere *Auswahl* von Anlagen. Darum sind *Geschwister* ähnlich und doch verschieden. Vier Perlen sind nur ein Bild: In echt sind es *Tausende* Gene.",
			picture: siblings,
			look: "v0 m0",
		},
		{
			title: "Auch Pflanzen haben Keimzellen",
			text: "Ein *Pollenkorn* bildet einen *Pollenschlauch*. Durch ihn gelangen männliche Keimzellen zur *Eizelle*. Sie liegt gut geschützt in der *Samenanlage*.",
			picture: twoWays,
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Mensch, Pflanze oder beide?",
			"Wo kommt das vor? Leg jede Karte ins passende Feld.",
			[["m", "Mensch", "body"], ["b", "beide", "light"], ["p", "Samenpflanze", "plant"]],
			[
				["Ein Spermium schwimmt zur Eizelle.", "m", "Pflanzen mit Samen brauchen dafür einen Schlauch."],
				["Zwei Keimzellen verschmelzen.", "b", "Das ist bei beiden die Befruchtung."],
				["Ein Pollenschlauch wächst.", "p", "Pollen gibt es nur bei Pflanzen."],
				["Erbinformation wird neu gemischt.", "b", "Das passiert bei jeder Befruchtung."],
				["Die Eizelle liegt in einer Samenanlage.", "p", "Aus der Samenanlage wird später ein Samen."],
			],
			"Der Weg ist anders, das Ziel ist gleich.",
		),
		tune(
			"Ein Kind aus zwei Reihen",
			"Lea und Tom sind *Geschwister*. Wähl ein Spermium und eine Eizelle, bis das Kind rechts passt.",
			[FATHERS, MOTHERS],
			[1, 1],
			([v, m]) => `Spermium *${v + 1}* und Eizelle *${m + 1}*: ${v === 0 && m === 0 ? "dieselben Reihen wie *Lea*" : v === 1 && m === 2 ? "dieselben Reihen wie *Tom*" : "eine *andere* Mischung"}.`,
			[
				["Aus welchen Keimzellen ist *Tom* entstanden?", ([v, m]) => v === 1 && m === 2, "Such zuerst Toms obere, blaue Reihe bei den Spermien."],
				["Leas *eineiige Zwillingsschwester* hat dieselben Reihen wie Lea.", ([v, m]) => v === 0 && m === 0, "Vergleiche beide Reihen mit denen von Lea."],
				["Baue ein Geschwisterkind, das in *keiner* Reihe Lea oder Tom gleicht.", ([v, m]) => v === 2 && m === 1, "Nimm das Spermium und die Eizelle, die noch niemand hatte."],
			],
			"Dieselben Eltern, immer neue Mischungen!",
			{ picture: siblings },
		),
		place(
			"steps",
			"Der Weg bei der Kirsche",
			"Bring die Schritte in die richtige Reihenfolge.",
			[["s1", "zuerst", "plant"], ["s2", "dann", "plant"], ["s3", "danach", "water"], ["s4", "am Ende", "light"]],
			[
				["Pollen landet auf der Narbe.", "s1", "Ohne Pollen kann der Schlauch nicht wachsen."],
				["Ein Pollenschlauch wächst nach unten.", "s2", "Er wächst aus dem Pollenkorn auf der Narbe."],
				["Männliche Keimzellen erreichen die Eizelle.", "s3", "Dafür brauchen sie den fertigen Schlauch."],
				["Zwei Keimzellen verschmelzen.", "s4", "Das ist die Befruchtung, das Ziel des ganzen Weges."],
			],
			"Erst der letzte Schritt ist die Befruchtung.",
		),
	],
	tip: "Schau noch einmal, was beim dritten Knopf passiert.",
	slips: [
		"Das ist die Bestäubung. Die Keimzellen sind noch weit voneinander entfernt.",
		"Beim Wachsen teilen sich Zellen. Es kommt keine neue Erbinformation dazu.",
	],
	practice: [
		type("t1", "Beim Menschen trifft ein Spermium auf eine viel größere Zelle.\nWie heißt sie?", ["Eizelle", "die Eizelle"], "Die Eizelle trägt die Erbinformation der Mutter.", "Im Bild ist sie rund und rosa."),
		choice("c1", "Lea und Tom haben dieselben Eltern.\nWarum sehen sie nicht gleich aus?", "Sie entstanden aus anderen Keimzellen.", [["Tom hat nur Anlagen vom Vater.", "Jedes Kind bekommt Anlagen von beiden Eltern."], ["Lea ist älter als Tom.", "Das Alter ändert die Erbinformation nicht."], ["Geschwister haben keine gemeinsamen Anlagen.", "Doch, darum ähneln sie einander oft."]], "In jeder Keimzelle steckt eine andere Auswahl der elterlichen Anlagen.", "Denk an die drei Spermien und die drei Eizellen mit ihren Perlen."),
		tap("t2", "Was haben Mensch und Kirschbaum bei der Fortpflanzung *gemeinsam*?", ["Es gibt Eizellen.", "Ein Schlauch wächst durch den Griffel.", "Die Anlagen werden neu gemischt.", "Die Spermien schwimmen frei."], [0, 2], "Eizellen und neue Mischungen gibt es bei beiden. Schlauch und schwimmende Spermien nicht.", "Prüf jeden Satz für beide."),
	],
	bonus: [
		type("b1", "Im Perlenmodell gibt es 3 verschiedene Spermien und 3 verschiedene Eizellen.\nWie viele verschiedene Kinder sind möglich?", ["9", "neun"], "Jedes der 3 Spermien passt zu jeder der 3 Eizellen: 3 · 3 = 9 Mischungen. Mit Tausenden Genen sind es unvorstellbar viele.", "Wie viele Kinder gibt es allein mit Spermium 1?"),
		choice("b2", "Eineiige Zwillinge entstehen aus *einer* befruchteten Eizelle, die sich teilt.\nZweieiige Zwillinge ähneln sich nur wie andere Geschwister. Warum?", "Zwei Eizellen, zwei Spermien", [["Eine Eizelle, zwei Spermien", "In eine Eizelle dringt nur ein Spermium ein."], ["Zwei Eizellen, ein Spermium", "Ein Spermium kann nur mit einer Eizelle verschmelzen."]], "Jede Eizelle verschmolz mit einem eigenen Spermium. So entstanden zwei verschiedene Mischungen.", "Wie viele Befruchtungen gab es hier?"),
	],
	jobs: [
		"Vergleiche die Befruchtung beim Menschen und bei einer Samenpflanze.",
		"„Geschwister müssten gleich aussehen.“ Warum stimmt das nicht?",
	],
	starts: ["Gemeinsam ist, dass …", "Beim Menschen …", "Bei der Samenpflanze …"],
	topic: "Aus zwei Zellen wird neues Leben",
	note: "Beide Eltern geben eine Reihe Perlen weiter.",
};

const puberty: StudioLesson = {
	id: "b6-pubertaet",
	picture: growing,
	explore: {
		kind: "slide",
		from: "9 Jahre",
		to: "17 Jahre",
		label: "Alter von Lia und Noah",
		stops: [
			"Mit *9 Jahren* sind beide fast gleich groß. Ihre Geschlechtsorgane sind schon von Geburt an da.",
			"Mit *11* beginnt bei Lia die *Pubertät*. Sie wächst schnell und ist manchmal traurig, ohne Grund.",
			"Mit *13* ist Lia größer. Jetzt geht es auch bei Noah los: Seine *Stimme* kippt beim Reden.",
			"Mit *15* hat Noah sie überholt. Beide wollen mehr *selbst entscheiden*.",
			"Mit *17* ist Noahs Stimme tief, und sein *Bart* wächst. Beide hatten ihr *eigenes Tempo*.",
		],
		goal: 4,
	},
	finalLook: "2",
	hook: "Lia und Noah sind *erfunden*. Schieb den Regler und sieh zu, wie sie groß werden!",
	found: "Beide sind groß geworden, aber *nicht gleichzeitig*. Genau so ist es normal.",
	pieces: [
		{
			title: "Hormone geben das Zeichen",
			text: "*Hormone* sind Botenstoffe im Blut. In der Pubertät steuern sie, wie sich der Körper verändert. *Wann* es losgeht, ist bei jedem anders.",
			look: "1",
		},
		{
			title: "Von Anfang an oder später?",
			text: "Die *Geschlechtsorgane* sind *primäre* Merkmale. Was erst in der Pubertät dazukommt, heißt *sekundär*.",
			chips: [
				[c("body", "Eierstöcke, Hoden", "primär: schon da")],
				[c("mind", "Brust, Bart, tiefe Stimme", "sekundär: kommt später")],
			],
			look: "0",
		},
		{
			title: "Auch die Gefühle wachsen",
			text: "Mal fröhlich, mal wütend, mal unsicher: Das kann dazugehören. Viele wünschen sich mehr *Selbstständigkeit* und mehr Zeit für sich.",
			look: "3",
		},
		{
			title: "Das ist privat",
			text: "Niemand muss von seinem Körper *erzählen*. Hast du Sorgen? Sprich mit einem Erwachsenen, dem du *vertraust*, oder in der *Arztpraxis*.",
			look: "2",
		},
	],
	rounds: [
		place(
			"boxes",
			"Was gehört wohin?",
			"Sortiere die sechs Karten.",
			[["p", "primäres Merkmal", "body"], ["s", "sekundäres Merkmal", "mind"], ["g", "Gefühle und Wünsche", "light"]],
			[
				["Die Eierstöcke sind schon angelegt.", "p", "Sie sind seit der Geburt da."],
				["Die Stimme wird tiefer.", "s", "Das ändert sich erst in der Pubertät."],
				["Der Wunsch, allein zu entscheiden, wächst.", "g", "Das ist keine Veränderung am Körper."],
				["Die Brust entwickelt sich.", "s", "Auch das beginnt erst in der Pubertät."],
				["Die Hoden sind schon angelegt.", "p", "Sie gehören zu den Geschlechtsorganen."],
				["Die Laune wechselt schneller.", "g", "Hier geht es um Gefühle."],
			],
			"Körper und Gefühle: alles richtig sortiert.",
		),
		mark(
			"notes",
			"Der Klassenchat",
			"Ein erfundener Chat. Welche *drei* Nachrichten gehen zu weit?",
			[
				["Treffen wir uns um drei am Weiher?", "Das ist eine freundliche Frage."],
				["Schreibt alle, wie viel ihr wiegt!", "Genau: Das ist privat und geht niemanden etwas an.", true],
				["Wer ist der Kleinste? Haha!", "Genau: Jeder wächst in seinem Tempo. Auslachen verletzt.", true],
				["Du warst heute so still. Geht es dir gut?", "Das ist aufmerksam und lässt dem anderen die Wahl."],
				["Noah piepst! Macht ihn mal nach!", "Genau: Seine Stimme kippt, weil sie sich verändert. Das ist kein Witz.", true],
			],
			"Gut aufgepasst. Respekt fängt beim Schreiben an.",
		),
		talk(
			"Sprechstunde im Lesezelt",
			"Emil fragt Dr. Okafor. Such die Antwort, die *stimmt* und Mut macht.",
			"emil",
			"okafor",
			[
				["Ich bin der Kleinste in der Klasse. Stimmt etwas nicht mit mir?", [["Mit elf muss man 150 cm groß sein.", "So einen festen Plan gibt es nicht."], ["Du musst einfach mehr Sport machen.", "Das Wachsen lässt sich nicht herbeitrainieren."], ["Jeder wächst in seinem eigenen Tempo.", "", true]]],
				["Meine Schwester ist mal fröhlich, mal wütend. Ist sie krank?", [["Starke Gefühle kommen in der Pubertät oft vor.", "", true], ["Ja, das ist gefährlich.", "Wechselnde Laune allein ist keine Krankheit."], ["Sie macht das mit Absicht.", "Gefühle kann man nicht einfach abstellen."]]],
				["Muss ich in der Klasse erzählen, was sich bei mir verändert?", [["Ja, sonst bekommst du eine schlechte Note.", "Dein Körper ist kein Schulstoff."], ["Nein. Das entscheidest du ganz allein.", "", true], ["Nur, wenn die anderen es auch tun.", "Auch dann musst du nicht."]]],
			],
			"Danke. Jetzt bin ich beruhigt!",
			"So klingt eine gute Antwort: richtig und freundlich.",
		),
	],
	tip: "Such etwas, das erst in der Pubertät dazukommt.",
	slips: [
		"Hoden sind schon bei der Geburt da. Also sind sie primäre Merkmale.",
		"Eine Narbe hat mit der Pubertät nichts zu tun.",
	],
	practice: [
		type("t1", "Botenstoffe im Blut steuern, wie sich der Körper verändert.\nWie heißen sie?", ["Hormone", "Hormon", "die Hormone"], "Hormone wandern mit dem Blut durch den ganzen Körper.", "Das Wort beginnt mit H."),
		choice("c1", "Mit 13 ist Lia größer als Noah. Mit 17 ist es umgekehrt.\nWas zeigt das Beispiel?", "Der Zeitplan ist bei jedem anders.", [["Lia hat zu früh angefangen.", "Es gibt kein Zufrüh, nur verschiedene Zeitpunkte."], ["Noah war mit 13 krank.", "Davon steht hier nichts. Seine Pubertät begann nur später."], ["Mädchen werden nie größer als 166 cm.", "Das ist nur Lias Größe. Andere werden größer oder kleiner."]], "Beginn und Tempo der Pubertät unterscheiden sich. Über den Wert eines Menschen sagt das nichts.", "Wer begann früher, wer später?"),
		tap("t2", "Lia wird 13. Was kann *jetzt* zur Pubertät gehören?", ["schnelles Wachsen", "wechselnde Gefühle", "Eierstöcke entstehen erst jetzt", "der Wunsch nach mehr Freiheit"], [0, 1, 3], "Eierstöcke sind schon seit der Geburt da. Alles andere kann in der Pubertät dazukommen.", "Was war schon vorher da?"),
	],
	bonus: [
		choice("b1", "Lias Größe: mit 11 Jahren 146 cm, mit 13 Jahren 159 cm, mit 15 Jahren 165 cm, mit 17 Jahren 166 cm.\nWann ist sie am schnellsten gewachsen?", "zwischen 11 und 13", [["zwischen 13 und 15", "Hier kamen 6 cm dazu. Gab es mehr?"], ["zwischen 15 und 17", "Hier kam nur noch 1 cm dazu."], ["immer gleich schnell", "Rechne die Unterschiede aus. Sie sind verschieden."]], "Zwischen 11 und 13 kamen 13 cm dazu, danach 6 cm und 1 cm. Dieses schnelle Wachsen heißt Wachstumsschub.", "Rechne für jeden Abschnitt den Unterschied aus."),
		tap("b2", "Auf einem Plakat steht: „Mit 12 sind alle in der Pubertät.“\nWelche *zwei* Sätze widerlegen das?", ["Hormone wirken über das Blut.", "Hoden sind primäre Merkmale.", "Bei Lia begann sie mit 11, bei Noah erst mit 13.", "Der Beginn ist von Mensch zu Mensch verschieden."], [2, 3], "Zwei Sätze stimmen zwar, haben aber nichts mit dem Alter zu tun. Nur Beispiel und Regel widerlegen das „alle“.", "Welche Sätze sagen etwas über den Zeitpunkt?"),
	],
	jobs: [
		"Erkläre primäre und sekundäre Merkmale mit je einem Beispiel.",
		"Eine Klasse nach Körpermerkmalen sortieren: Warum geht das nicht?",
	],
	starts: ["Primär heißt …", "Sekundär heißt …", "Gleichaltrige sind verschieden, weil …"],
	topic: "Wie sich Körper und Gefühle verändern",
	note: "13 Jahre: Jeder hat sein eigenes Tempo.",
};

const organs: StudioLesson = {
	id: "b6-organe",
	picture: eggWay,
	explore: {
		kind: "beats",
		calls: ["Eizelle reift", "Eisprung", "Befruchtung", "Einnistung"],
		captions: [
			"Eine Schautafel: in der Mitte die *Gebärmutter*, links und rechts *Eileiter* und *Eierstöcke*.",
			"In einem *Eierstock* reift eine Eizelle heran.",
			"Beim *Eisprung* verlässt sie den Eierstock. Der *Eileiter* fängt sie auf.",
			"Kommen Spermien in den Eileiter, kann eines mit ihr verschmelzen: *Befruchtung*.",
			"Der frühe *Embryo* gelangt in die *Gebärmutter*. Dort nistet er sich ein und kann wachsen.",
		],
	},
	finalLook: "4",
	hook: "Welchen Weg nimmt eine *Eizelle*? Folge ihr auf der Schautafel.",
	found: "Drei Organe, drei Aufgaben: *reifen*, *transportieren*, *wachsen lassen*.",
	pieces: [
		{
			title: "Wenn kein Kind entsteht",
			text: "Dann braucht der Körper die dicke *Schleimhaut* der Gebärmutter nicht. Ein Teil löst sich und fließt mit etwas Blut ab: die *Menstruation*.",
			look: "0",
		},
		{
			title: "Der Weg der Spermien",
			text: "In den *Hoden* (1) entstehen Spermien, im *Nebenhoden* (2) reifen sie. Durch *Samenleiter* (3) und *Harnröhre* (5) gelangen sie nach außen. *Drüsen* (4) geben Flüssigkeit dazu.",
			picture: spermWay,
			look: "0",
		},
		{
			title: "Innen und außen",
			text: "Die *Vagina* verbindet die Gebärmutter mit außen. Äußere Geschlechtsorgane sind bei Mädchen die *Vulva*, bei Jungen *Penis* und *Hodensack*.",
		},
		{
			title: "Sauber und behutsam",
			text: "Wasche die *äußeren* Geschlechtsorgane sanft und trage frische Wäsche. Die Vagina reinigt sich *selbst*. Bei Schmerzen hilft eine Ärztin oder ein Arzt.",
		},
	],
	rounds: [
		spot(
			"Welches Organ ist es?",
			"Dr. Okafor nennt eine Aufgabe. Tipp das Organ auf der Schautafel an.",
			"0",
			[["stock", 594, 200, "das ovale Organ rechts außen", 44], ["leiter", 552, 92, "der gebogene Gang rechts oben", 40], ["mutter", 400, 180, "das große Organ in der Mitte", 62], ["vagina", 400, 320, "der Gang unten in der Mitte", 38]],
			[
				["Hier *reifen* Eizellen heran.", "stock", "Such ein kleines, ovales Organ außen."],
				["Hier kann die *Befruchtung* stattfinden.", "leiter", "Such den Gang, der die Eizelle auffängt."],
				["Hier kann sich ein *Embryo* einnisten und wachsen.", "mutter", "Such das größte Organ auf der Tafel."],
				["Dieser Gang führt nach *außen*.", "vagina", "Such ganz unten auf der Tafel."],
			],
			"Vier Organe, vier Aufgaben. Alles gefunden!",
		),
		place(
			"rows",
			"Fünf Nummern",
			"Leg zu jeder Nummer auf der Tafel, was dort passiert.",
			[["n1", "1 Hoden", "water"], ["n2", "2 Nebenhoden", "plant"], ["n3", "3 Samenleiter", "water"], ["n4", "4 Drüsen", "mind"], ["n5", "5 Harnröhre", "light"]],
			[
				["Hier entstehen Spermien.", "n1", "Das ist der Anfang des Weges."],
				["Hier reifen sie und warten.", "n2", "Das passiert gleich neben dem Ort, wo sie entstehen."],
				["Er führt die Spermien nach oben.", "n3", "Such auf der Tafel die lange blaue Leitung."],
				["Hier kommt Flüssigkeit dazu.", "n4", "Such das Organ unter der Harnblase."],
				["Durch sie gelangen Spermien nach außen.", "n5", "Such die letzte Station."],
			],
			"Der ganze Weg der Spermien!",
			spermWay,
		),
		place(
			"boxes",
			"Gut für den Körper?",
			"Entscheide bei jeder Karte.",
			[["g", "tut gut", "plant"], ["n", "lieber nicht", "body"]],
			[
				["äußere Geschlechtsorgane sanft waschen", "g", "Behutsam und außen ist genau richtig."],
				["die Vagina innen ausspülen", "n", "Sie reinigt sich selbst. Spülen stört dabei."],
				["jeden Tag frische Unterwäsche", "g", "Saubere Wäsche hilft der Haut."],
				["starkes Parfüm auf die Haut sprühen", "n", "Das kann die empfindliche Haut reizen."],
				["bei Schmerzen in die Arztpraxis gehen", "g", "Dort bleibt vertraulich, was du sagst."],
			],
			"Behutsam, außen, sauber: So ist es richtig.",
		),
	],
	tip: "Wo ist der Embryo am Ende der Bilderreihe angekommen?",
	slips: [
		"Im Eierstock reift die Eizelle, bevor sie befruchtet wird.",
		"Die Harnblase sammelt Urin. Zur Fortpflanzung gehört sie nicht.",
	],
	practice: [
		type("t1", "Nach dem Eisprung wird die Eizelle von einem Gang aufgefangen.\nWie heißt er?", ["Eileiter", "der Eileiter", "Eileiters"], "Im Eileiter kann ein Spermium mit der Eizelle verschmelzen.", "Der Gang *leitet* das *Ei* weiter."),
		choice("c1", "Was passiert bei der *Menstruation*?", "Schleimhaut löst sich ab.", [["Eine Eizelle wird befruchtet.", "Dann gäbe es gerade keine Menstruation."], ["Der Eierstock entsteht.", "Eierstöcke sind schon seit der Geburt da."], ["Die Harnblase leert sich.", "Das ist der Gang zur Toilette."]], "Entsteht keine Schwangerschaft, wird ein Teil der Schleimhaut abgestoßen. Dabei fließt etwas Blut.", "Was wird nicht gebraucht, wenn kein Embryo kommt?"),
		order("o1", "Welchen Weg nehmen die Spermien?\nTipp die Stationen in der richtigen Reihenfolge an.", ["Hoden", "Nebenhoden", "Samenleiter", "Harnröhre"], "Sie entstehen im Hoden, reifen im Nebenhoden und gelangen durch Samenleiter und Harnröhre nach außen.", "Wo entstehen sie? Dort beginnt der Weg."),
	],
	bonus: [
		choice("b1", "Bei einer Frau sind beide *Eileiter* verschlossen.\nWas ist die Folge?", "Eizelle und Spermium treffen sich nicht.", [["In den Eierstöcken reifen keine Eizellen.", "Die Eierstöcke arbeiten weiter. Wo ist der Weg versperrt?"], ["In der Gebärmutter fehlt die Schleimhaut.", "Die Schleimhaut baut sich weiter auf."], ["Die Menstruation hört für immer auf.", "Sie kommt aus der Gebärmutter, nicht aus dem Eileiter."]], "Die Eizelle reift, aber ihr Weg ist versperrt. Im Eileiter würden sich die beiden sonst begegnen.", "Wo findet normalerweise die Befruchtung statt?"),
		tap("b2", "Emil zeichnet ein einziges Rohr:\nHoden, Samenleiter, Gebärmutter, Eileiter, Harnröhre.\nWelche *zwei* Organe gehören in einen anderen Körper?", ["Hoden", "Samenleiter", "Gebärmutter", "Eileiter", "Harnröhre"], [2, 3], "Gebärmutter und Eileiter gehören zu den weiblichen Organen. Die anderen drei liegen auf dem Weg der Spermien.", "Vergleiche die beiden Schautafeln."),
	],
	jobs: [
		"Beschreibe den Weg einer Eizelle bis in die Gebärmutter.",
		"Hoden, Samenleiter und Gebärmutter als ein Rohr: Prüfe das Modell.",
	],
	starts: ["Im Eierstock …", "Im Eileiter kann …", "In der Gebärmutter …"],
	topic: "Der Weg von Eizelle und Spermium",
	note: "In der Gebärmutter kann der Embryo wachsen.",
};

const responsibility: StudioLesson = {
	id: "b6-verantwortung",
	picture: shields,
	explore: {
		kind: "choose",
		options: [
			{ text: "Kondom", say: "Das *Kondom* hält Spermien zurück. Richtig benutzt, senkt es auch das Risiko vieler *Infektionen*." },
			{ text: "Pille", say: "Die *Pille* verhindert vor allem den *Eisprung*. Vor Infektionen schützt sie *nicht*." },
			{ text: "keine Verhütung", say: "Spermien können die Eizelle erreichen. Eine *Schwangerschaft* ist möglich, auch beim *ersten Mal*." },
		],
	},
	finalLook: "1",
	hook: "Was schützt *wovor*? Probier alle drei Möglichkeiten aus.",
	found: "*Keine* Methode schützt vor allem. Darum hilft es, Bescheid zu wissen.",
	pieces: [
		{
			title: "Wie eine Schwangerschaft beginnt",
			text: "Beim *Geschlechtsverkehr* kann Sperma in die Vagina gelangen. Spermien wandern durch die Gebärmutter in die *Eileiter*. Dort können sie auf eine Eizelle treffen.",
			look: "3",
		},
		{
			title: "Zwei verschiedene Aufgaben",
			text: "*Verhütung* soll eine Schwangerschaft verhindern. Schutz vor *Infektionen* ist etwas anderes. Ganz sicher ist *keine* Methode.",
			look: "2",
		},
		{
			title: "Ein Nein gilt sofort",
			text: "Nähe braucht *Einverständnis*: Beide sagen *freiwillig* Ja. Jeder darf es sich anders überlegen, *jederzeit*. Niemand schuldet einem anderen Nähe.",
			picture: consent,
			look: "0",
		},
		{
			title: "Hier bekommst du Hilfe",
			text: "Fragen sind immer erlaubt.",
			chips: [
				[c("body", "Arztpraxis"), c("tool", "Beratungsstelle")],
				[c("mind", "Eltern"), c("plant", "Lehrkraft, der du vertraust")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Stimmt das?",
			"Trenne die Tatsachen von den Irrtümern.",
			[["j", "stimmt", "plant"], ["n", "Irrtum", "body"]],
			[
				["Auch beim ersten Mal ist eine Schwangerschaft möglich.", "j", "Der Körper zählt nicht mit."],
				["Die Pille schützt vor Infektionen.", "n", "Sie wirkt auf den Eisprung, nicht auf Erreger."],
				["Ein Ja darf man zurücknehmen.", "j", "Einverständnis gilt nur, solange beide wollen."],
				["Ein Kondom schützt vor jedem Risiko.", "n", "Es senkt das Risiko, aber nicht auf null."],
				["Bei medizinischen Fragen hilft die Arztpraxis.", "j", "Dort arbeiten Fachleute, und es bleibt vertraulich."],
				["Wer Ja gesagt hat, muss weitermachen.", "n", "Niemand muss. Ein Nein gilt sofort."],
			],
			"Alle Irrtümer aufgedeckt!",
		),
		place(
			"boxes",
			"Drei verschiedene Aufgaben",
			"Welche Aufgabe beschreibt der Satz?",
			[["s", "gegen Schwangerschaft", "light"], ["i", "gegen Infektionen", "water"], ["e", "Einverständnis", "mind"]],
			[
				["Die Pille verhindert den Eisprung.", "s", "Ohne Eizelle gibt es keine Befruchtung."],
				["Das Kondom hält Erreger zurück.", "i", "Erreger lösen Infektionen aus."],
				["Beide sagen freiwillig Ja.", "e", "Hier geht es um den Willen der beiden."],
				["Das Kondom hält Spermien zurück.", "s", "Spermien braucht es für die Befruchtung."],
				["Ein Nein wird sofort geachtet.", "e", "Das kann keine Methode ersetzen."],
			],
			"Drei Aufgaben. Keine ersetzt die andere!",
		),
		mark(
			"notes",
			"Lia sagt Nein",
			"Lia schreibt Noah: „Heute keine Umarmung.“ Welche *drei* Antworten achten ihr Nein?",
			[
				["Okay, danke, dass du es sagst.", "Genau: Er nimmt das Nein an.", true],
				["Gestern durfte ich aber!", "Ein Ja von gestern gilt nicht für heute."],
				["Alles gut, dann winken wir uns zu.", "Genau: So geht es für beide.", true],
				["Dann bist du nicht mehr meine Freundin.", "Das ist Druck. Ein Nein braucht keine Strafe."],
				["Sag mir, was für dich passt.", "Genau: Er fragt, statt zu drängen.", true],
			],
			"So sieht Respekt aus.",
		),
	],
	tip: "Achte auf Wörter wie „jede“ und „viele“.",
	slips: [
		"„Jede“ ist zu viel. Ganz sicher ist keine Methode.",
		"Das macht die Pille. Das Kondom ist eine Wand für Spermien.",
	],
	practice: [
		choice("c1", "„Beim ersten Mal kann nichts passieren“, sagt jemand.\nWas antwortest du?", "Doch, es kann ein Kind entstehen.", [["Stimmt, erst ab dem zweiten Mal.", "Spermien und Eizelle können sich immer treffen."], ["Stimmt, wenn beide jung sind.", "Sobald Eizellen reifen und Spermien da sind, ist es möglich."], ["Das weiß niemand genau.", "Doch, das ist gut bekannt."]], "Entscheidend ist, ob ein Spermium eine Eizelle erreicht. Das wievielte Mal es ist, spielt keine Rolle.", "Was braucht es für eine Befruchtung?"),
		tap("t2", "Welche Sätze über die *Pille* stimmen?", ["Sie verhindert Infektionen.", "Sie wirkt auf den Eisprung.", "Sie fängt Spermien auf.", "Sie ist ein Thema für die Arztpraxis."], [1, 3], "Die Pille wirkt mit Hormonen auf den Eisprung. Vor Infektionen schützt sie nicht.", "Denk an das Bild mit dem gestrichelten Kreis."),
		type("t1", "Beide wollen es, freiwillig und ohne Druck.\nWie heißt diese Zustimmung?", ["Einverständnis", "das Einverständnis", "Einwilligung", "die Einwilligung"], "Einverständnis kann jeder jederzeit zurücknehmen.", "Beide sind *ein*verstanden."),
	],
	bonus: [
		choice("b1", "Zwei Erwachsene wollen kein Kind bekommen und sich nicht anstecken.\nSie benutzen bisher nur die Pille. Was fehlt?", "ein Kondom", [["eine zweite Pille", "Auch zwei Pillen halten keine Erreger auf."], ["gründliches Waschen", "Das schützt weder vor einer Schwangerschaft noch sicher vor Infektionen."], ["gar nichts", "Schau, wovor die Pille nicht schützt."]], "Die Pille verhütet eine Schwangerschaft. Das Kondom senkt zusätzlich das Risiko einer Ansteckung.", "Welche der beiden Aufgaben erfüllt die Pille nicht?"),
		tap("b2", "Vier Sätze aus einer Geschichte.\nWelche *zwei* machen *Druck*?", ["„Wenn du mich magst, tust du das.“", "„Alle anderen machen es doch.“", "„Möchtest du das auch?“", "„Wir können jederzeit aufhören.“"], [0, 1], "Wer mit Liebesentzug oder „alle anderen“ drängt, lässt keine freie Wahl. Fragen und Aufhören dürfen gehören zum Einverständnis.", "Bei welchen Sätzen ist ein Nein schwer?"),
	],
	jobs: [
		"Erkläre, was ein Kondom kann und was nicht.",
		"„Die Pille schützt vor allem.“ Berichtige den Satz.",
	],
	starts: ["Ein Kondom hält …", "Es schützt nicht …", "Einverständnis bedeutet …"],
	topic: "Verhütung, Schutz und ein klares Nein",
	note: "Eine Wand für Spermien. Und das Nein gilt!",
};

export const HUMAN: StudioLesson[] = [traits, germCells, puberty, organs, responsibility];
