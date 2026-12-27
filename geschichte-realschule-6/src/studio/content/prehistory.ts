// Lernbereich 2: the child's own past, the Stone Age and the Celts.
import { box, camp, cave, celticTraces, farmstead, oppidum, remains, twoWays } from "../scenes/prehistory";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, talk, tap, tune, type } from "./make";

const memories: StudioLesson = {
	id: "g6-zeit-und-quellen",
	picture: box,
	explore: {
		kind: "finds",
		spots: [
			{ id: "foto", x: 150, y: 172, r: 62, label: "Bild eines Kindes auf der Wiese", ask: "Das Bild:", answer: "ein *Foto*. Es ist eine *bildliche* Quelle." },
			{ id: "zeugnis", x: 300, y: 172, r: 62, label: "Blatt mit Zeilen und Zahlen", ask: "Das Blatt:", answer: "ein *Zeugnis*. Es ist eine *schriftliche* Quelle." },
			{ id: "tier", x: 430, y: 196, r: 58, label: "alter Teddy", ask: "Der Teddy:", answer: "dein erstes *Kuscheltier*. Er ist eine *gegenständliche* Quelle." },
			{ id: "oma", x: 690, y: 220, r: 76, label: "Oma im Sessel, die erzählt", ask: "Die Oma:", answer: "Sie *erzählt* von früher: eine *mündliche* Quelle." },
		],
	},
	finalLook: "0 foto zeugnis tier oma",
	hook: "Auch du hast eine Geschichte! Schau in die *Erinnerungskiste*: Was verrät etwas über dich?",
	found: "Vier Arten: *bildlich, schriftlich, gegenständlich, mündlich*. Alle vier erzählen von dir.",
	pieces: [
		{
			title: "Drei Zeiten",
			text: "Gestern ist *Vergangenheit*, jetzt ist *Gegenwart*, dein Plan für morgen ist *Zukunft*. Wer seine Vergangenheit kennt, versteht besser, wer er heute ist.",
			look: "0 foto",
			chips: [[c("earth", "Vergangenheit"), c("plain", "→"), c("sun", "Gegenwart"), c("plain", "→"), c("water", "Zukunft")]],
		},
		{
			title: "Überrest oder Überlieferung?",
			text: "Ein *Überrest* blieb einfach übrig: ein Topf, Abfall, eine Rechnung. Eine *Überlieferung* wurde *mit Absicht* für später gemacht: ein Denkmal, eine Chronik.",
			picture: remains,
		},
		{
			title: "Zeiten ohne Schrift",
			text: "Aus der Steinzeit gibt es keine Briefe. Fast alles, was wir wissen, stammt von *Überresten* aus dem Boden. Darum ist die *Archäologie* hier so wichtig.",
			look: "0 tier",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Quellenart ist das?",
			"Woraus besteht die Quelle? Leg die Karten in die Kisten.",
			[["s", "schriftlich", "law"], ["m", "mündlich", "people"], ["b", "bildlich", "sun"], ["g", "gegenständlich", "earth"]],
			[
				["deine Geburtsurkunde", "s", "Eine Urkunde ist ein geschriebenes Dokument."],
				["Omas Erzählung vom ersten Schultag", "m", "Sie erzählt es dir. Nichts ist aufgeschrieben."],
				["Foto von deiner Einschulung", "b", "Fotos zeigen etwas im Bild."],
				["römischer Ziegel mit Hundepfote", "g", "Ein Ziegel ist ein Ding zum Anfassen."],
				["Uropas Brief aus dem Urlaub", "s", "In einem Brief stehen Wörter."],
			],
			"Deine Kiste ist sortiert!",
		),
		place(
			"boxes",
			"Zufall oder Absicht?",
			"Sollten *spätere Menschen* sich erinnern?",
			[["r", "Überrest", "earth"], ["u", "Überlieferung", "water"]],
			[
				["zerbrochene Schüssel aus einer Abfallgrube", "r", "Müll wirft man weg, ohne an später zu denken."],
				["Rechnung eines Händlers", "r", "Sie war nur für den Verkauf gedacht."],
				["Inschrift an einem Siegerdenkmal", "u", "Ein Denkmal soll noch lange an den Sieg erinnern."],
				["Chronik über die Taten eines Königs", "u", "Eine Chronik schreibt man bewusst für die Nachwelt."],
				["Tierknochen an einer Feuerstelle", "r", "Das sind Reste einer Mahlzeit."],
			],
			"Der Überrest verstellt sich nicht, die Überlieferung will wirken.",
		),
		talk(
			"Frag deine Oma!",
			"Oma ist *Zeitzeugin*. Wähle kluge Fragen.",
			"grandma",
			"frida",
			[
				["Du willst wissen, wie Schule früher war?", [["Ja! Erzähl mal, wie ein Schultag ablief.", "", true], ["War es gut? Ja oder nein?", "Auf so eine Frage bekommst du nur ein Wort."], ["Nein, ich weiß schon alles.", "Dann erfährst du nichts Neues."]]],
				["Wir waren bestimmt fünfzig Kinder in der Klasse!", [["Hast du davon ein Klassenfoto?", "", true], ["Das schreibe ich als sicher auf.", "Erinnerungen können täuschen. Such eine zweite Quelle."], ["Das glaube ich dir nicht.", "Sag nicht einfach nein. Prüfe es lieber!"]]],
				["Hier, das Foto! Zähl selbst.", [["42. Du hast dich fast richtig erinnert!", "", true], ["Dann war alles gelogen.", "Sich zu irren ist keine Lüge."], ["Das Foto ist egal.", "Gerade das Foto hilft dir beim Prüfen."]]],
			],
			"Na so was! Gut, dass du nachgesehen hast.",
			"Erzählung und Foto zusammen sind stark!",
		),
	],
	tip: "Hat jemand an spätere Menschen gedacht?",
	practice: [
		type("t1", "Oma erzählt von ihrer Schulzeit. Welche *Quellenart* ist das: schriftlich, bildlich, gegenständlich oder …?", ["mündlich", "mündliche Quelle", "eine mündliche Quelle", "mündliche", "muendlich"], "Erzähltes ist eine mündliche Quelle. Schreib es auf, dann geht es nicht verloren.", "In dem Wort steckt der Mund."),
		tap("t2", "Was sind Quellen zu *deiner eigenen* Geschichte?", ["dein Babyfoto", "ein Film über Ritter", "dein Zeugnis", "dein erstes Kuscheltier", "ein Lexikon"], [0, 2, 3], "Foto, Zeugnis und Kuscheltier stammen aus deinem Leben.", "Was hat wirklich mit dir zu tun?"),
		choice("c1", "Warum wissen wir über die Altsteinzeit fast nur aus *Ausgrabungen*?", "Es gab noch keine Schrift.", [["Alle Bücher sind verbrannt.", "Es gab noch gar keine Bücher."], ["Niemand hat danach gesucht.", "Forschende suchen seit langer Zeit danach."]], "Ohne Schrift bleiben nur Überreste im Boden.", "Was hinterlassen Menschen, die nicht schreiben?"),
	],
	bonus: [
		choice("b1", "In 1000 Jahren wird unsere Zeit ausgegraben.\nIn einem Müllberg liegt dein Zeugnis.\nDaneben liegt die Gedenktafel „100 Jahre Realschule“.\nWas ist richtig?", "Zeugnis: Überrest. Tafel: Überlieferung.", [["Beides ist Überlieferung, denn auf beiden steht Text.", "Schrift allein entscheidet nicht. Für wen war der Text gedacht?"], ["Zeugnis: Überlieferung. Tafel: Überrest.", "Wer sollte das Zeugnis lesen? Wer die Tafel?"], ["Beides ist Überrest, denn beides lag im Müll.", "Der Fundort entscheidet nicht, sondern die Absicht."]], "Das Zeugnis war für dich und deine Eltern, nicht für die Nachwelt. Die Tafel soll genau das: an etwas erinnern.", "Für wen wurde der Text geschrieben?"),
		tap("b2", "Oma erzählt: „Als ich fünf war, lag der Schnee zwei Meter hoch!“\nWie kannst du das *prüfen*?", ["mit einer Zeitung aus jenem Winter", "indem du Oma noch einmal fragst", "mit Fotos aus jenem Winter", "mit einem Weihnachtsfilm"], [0, 2], "Gute Prüfquellen stammen aus derselben Zeit und von jemand anderem. Oma würde nur dasselbe noch einmal sagen.", "Welche Quellen sind aus jenem Winter und nicht von Oma?"),
	],
	jobs: ["Nenne drei Quellen zu deiner Geschichte. Welche Art ist es?", "Warum kennen wir die Altsteinzeit fast nur aus Funden?"],
	starts: ["Mein Babyfoto ist eine …", "Mündlich kann mir …", "Ein Überrest ist …"],
	topic: "Quellen zu deinem Leben",
	note: "Foto, Zeugnis, Kuscheltier und Omas Erzählung.",
};

const hunters: StudioLesson = {
	id: "g6-altsteinzeit",
	picture: camp,
	explore: {
		kind: "beats",
		calls: ["Wohin zieht die Herde?", "Alles einpacken!", "Neues Lager bauen"],
		captions: [
			"Eiszeit in Mitteleuropa. Eine kleine Gruppe lagert bei den *Rentieren*. Zelte aus Fell, ein Feuer.",
			"Die Herde *zieht weiter*. Ohne Rentiere gibt es kein Fleisch, keine Felle, keine Knochen.",
			"Zelte abbauen! Mitnehmen kann man nur, was man *tragen* kann.",
			"Neues Lager, neues Feuer. Bald geht es wieder los: So lebten *Jäger und Sammler*.",
		],
	},
	finalLook: "3",
	hook: "Ohne Haus, ohne Feld, mitten in der *Eiszeit*. Begleite eine Gruppe ein Stück!",
	found: "Sie folgten den *Herden*. Darum blieben sie nie lange an einem Ort.",
	pieces: [
		{
			title: "Die längste Zeit von allen",
			text: "Die *Altsteinzeit* begann vor mehr als zwei Millionen Jahren und endete hier um *10 000 v. Chr.* Die Menschen jagten, fischten und *sammelten* Beeren, Nüsse und Wurzeln.",
			look: "0",
		},
		{
			title: "Werkzeug und Feuer",
			text: "Der *Faustkeil* aus Feuerstein schnitt, schabte und hackte. Aus Knochen entstanden *Nadeln*. Das *Feuer* wärmte, gab Licht, hielt Tiere fern und machte Fleisch leichter verdaulich.",
			picture: cave,
			look: "0 feuer keil nadel",
		},
		{
			title: "Kunst in der Eiszeit",
			text: "Menschen malten *Tiere* an Höhlenwände. Auf der *Schwäbischen Alb* fand man rund 40 000 Jahre alte Figuren aus Mammutelfenbein. Was sie bedeuteten, wissen wir *nicht*.",
			picture: cave,
			look: "0 bild",
		},
	],
	rounds: [
		spot(
			"In der Höhle",
			"Welcher Fund verrät das? Tipp ihn an.",
			"0",
			[["bild", 200, 196, "rote Zeichnung an der Wand", 62, 96], ["keil", 128, 344, "spitzer grauer Stein", 50], ["feuer", 330, 344, "Kreis aus Steinen", 54, 68], ["knochen", 492, 344, "dunkler Knochen", 50, 58], ["nadel", 660, 344, "dünner Stab mit Faden", 50, 62]],
			[
				["Damit nähten sie *Kleidung aus Fell*.", "nadel", "Womit näht man heute?"],
				["Hier saßen sie im *Warmen* und Hellen.", "feuer", "Such die Steine im Kreis."],
				["Dieses Werkzeug lag gut in der *Faust*.", "keil", "Der Name steckt schon im Hinweis."],
				["Sie beobachteten Tiere *genau* und malten sie.", "bild", "Schau an die Wand."],
			],
			"Die Höhle hat dir viel erzählt!",
			cave,
		),
		mark(
			"notes",
			"Packen für den Weg",
			"Die Gruppe zieht weiter. Welche vier Dinge nimmt sie mit?",
			[
				["Speere", "Ohne Speere keine Jagd.", true],
				["Felle für das Zelt", "Daraus wird abends wieder ein Zelt.", true],
				["Faustkeil und Knochennadel", "Klein, leicht und jeden Tag nötig.", true],
				["getrocknetes Fleisch", "Vorrat für ein paar Tage passt ins Gepäck.", true],
				["einen Webstuhl", "Den gab es erst in der Jungsteinzeit."],
				["fünf Säcke Getreide", "Felder gab es noch nicht. Und wer sollte sie tragen?"],
			],
			"Leichtes Gepäck, weiter geht’s!",
		),
		place(
			"boxes",
			"Was verraten die Funde?",
			"Ordne jeden Fund zu.",
			[["n", "Nahrung", "land"], ["w", "Werkzeug", "earth"], ["k", "Kunst", "people"]],
			[
				["Rentierknochen mit Schnittspuren", "n", "Jemand hat das Tier zerlegt."],
				["verkohlte Schalen von Haselnüssen", "n", "Nüsse sammelte man zum Essen."],
				["Faustkeil aus Feuerstein", "w", "Damit schnitt und hackte man."],
				["kleines Pferd aus Mammutelfenbein", "k", "Es hatte wohl keinen praktischen Zweck."],
				["gemalte Pferde an einer Höhlenwand", "k", "Jemand hat sie mit Farbe gestaltet."],
			],
			"Aus wenigen Funden wird ein ganzes Leben!",
		),
	],
	tip: "Was gab die Natur, ganz ohne Felder?",
	practice: [
		tap("t1", "Was aßen Menschen in der *Altsteinzeit*?", ["Rentierfleisch", "Brot", "Beeren", "Nüsse", "Käse"], [0, 2, 3], "Brot braucht Felder, Käse braucht Haustiere. Beides kam später.", "Sie jagten und sammelten."),
		type("t2", "Wie heißt das bekannte *Werkzeug aus Feuerstein*, das gut in der Hand liegt?", ["Faustkeil", "der Faustkeil", "ein Faustkeil", "Faustkeile"], "Der Faustkeil war Messer, Schaber und Beil zugleich.", "Es ist ein Keil für die Faust."),
		choice("c1", "Wozu diente das *Feuer* in der Altsteinzeit?", "für Wärme, Licht, Schutz und Essen", [["um Eisen zu schmelzen", "Eisen verarbeitete man erst viel später."], ["um Tontöpfe für den Vorrat zu brennen", "Tongefäße kamen hier erst mit den Bauern."]], "Am Feuer war es warm und hell, Tiere blieben fern, und das Fleisch wurde gar.", "Stell dir eine kalte Eiszeitnacht vor."),
	],
	bonus: [
		choice("b1", "Rentiere kommen im Mai zur Welt.\nAn einem Lagerplatz liegen Knochen von Kälbern, die etwa fünf Monate alt waren.\nZu welcher Jahreszeit lagerte hier eine Gruppe?", "im Herbst", [["im Frühling", "Im Frühling werden die Kälber gerade erst geboren."], ["im Hochsommer", "Zähle ab Mai fünf Monate weiter."], ["mitten im Winter", "Im Januar wären die Kälber schon acht Monate alt."]], "Mai plus fünf Monate ist Oktober. So verraten Tierknochen, wann Menschen an einem Ort waren.", "Zähle die Monate ab der Geburt."),
		tap("b2", "In einer Höhle sind Wildpferde und Stiere an die Wand gemalt.\nWas ist *sicher*, nicht nur vermutet?", ["Die Menschen konnten gut malen.", "Die Bilder waren ein Jagdzauber.", "Sie kannten diese Tiere.", "Der Häuptling hat gemalt."], [0, 2], "Können und Kenntnis sieht man den Bildern an. Warum und von wem sie gemalt wurden, bleibt offen, denn es gab keine Schrift.", "Was siehst du direkt an den Bildern?"),
	],
	jobs: ["Beschreibe einen Tag bei Jägern und Sammlern.", "Höhlenbilder zeigen fast nur Tiere. Was schließt du daraus?"],
	starts: ["Sie lebten von …", "Weil die Herden wanderten, …", "Ihre Werkzeuge waren aus …"],
	topic: "Immer den Herden nach",
	note: "Neues Lager in der Eiszeit: Alles wurde getragen.",
};

const WAY: Control = { id: "a", label: "Lebensweise", stops: ["jagen und sammeln", "Felder bestellen"] };
const YEAR: Control = { id: "e", label: "Wetter", stops: ["gutes Jahr", "Dürre"] };
const TWO_WAYS = [
	["*Jäger und Sammler:* Nahrung für ein paar Tage. Mehr kann niemand tragen.", "*Jäger und Sammler:* Die Herde sucht Wasser. Die Gruppe packt die Zelte und zieht *hinterher*."],
	["*Bauern:* Gute Ernte! Die Tongefäße sind *voll*, das Dorf wächst.", "*Bauern:* Das Korn verdorrt, die Gefäße sind *leer*. Haus und Feld lassen sich nicht mitnehmen."],
];
const farmers: StudioLesson = {
	id: "g6-jungsteinzeit",
	picture: farmstead,
	explore: {
		kind: "beats",
		calls: ["Körner säen", "Tiere zähmen", "Ein Haus bauen", "Ernten!"],
		captions: [
			"Nach der Eiszeit wird es *wärmer*. Wilde Gräser mit essbaren Körnern wachsen.",
			"Menschen streuen Körner in die Erde. Jetzt heißt es *warten und bewachen*, viele Monate lang.",
			"Schafe und Ziegen ziehen ein: Milch, Fleisch und Wolle direkt am *Dorf*.",
			"Wer bleibt, baut fest: ein *Langhaus* aus Holz, Lehm und Schilf.",
			"Ernte! *Tongefäße* schützen die Vorräte vor Nässe und Mäusen. Die Menschen sind *sesshaft*.",
		],
	},
	finalLook: "4",
	hook: "Aus Umherziehenden werden *Bauern*. Lass das Dorf Schritt für Schritt wachsen!",
	found: "Wer sät, muss *bleiben*: Vom Säen bis zur Ernte vergehen Monate.",
	pieces: [
		{
			title: "Aus dem Orient nach Bayern",
			text: "Im *Fruchtbaren Halbmond* in Vorderasien bauten Menschen ab etwa 10 000 v. Chr. Getreide an. Im heutigen *Bayern* lebten die ersten Bauern ab etwa *5500 v. Chr.*",
			look: "1",
		},
		{
			title: "Die neolithische Revolution",
			text: "*Neolithisch* heißt jungsteinzeitlich. *Revolution* meint hier: Das Leben änderte sich von Grund auf. Das dauerte Jahrtausende. Neu waren *Töpfern*, *Weben* und geschliffene Steinbeile.",
			look: "4",
		},
		{
			title: "Mehr Menschen, neue Sorgen",
			text: "Vorräte ernährten mehr Menschen, und manche wurden *Töpfer*. Doch nun gab es *Besitz*, um den man stritt. Und eine *Missernte* brachte Hunger.",
			picture: twoWays,
			look: "a1 e1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Altsteinzeit oder Jungsteinzeit?",
			"Umherziehen oder bleiben? Ordne zu.",
			[["a", "Altsteinzeit", "earth"], ["j", "Jungsteinzeit", "land"]],
			[
				["Eine Gruppe folgt den Rentieren.", "a", "Umherziehen gehört zu Jägern und Sammlern."],
				["Getreide liegt im Tongefäß für den Winter.", "j", "Vorräte und Töpfe gehören zu den Bauern."],
				["Alle schlafen in Zelten aus Fell.", "a", "Zelte kann man mitnehmen."],
				["Eine Frau webt Stoff aus Flachs.", "j", "Weben kam erst mit den Bauern auf."],
				["Kinder hüten Ziegen neben dem Dorf.", "j", "Haustiere und Dörfer gehören zusammen."],
			],
			"Zwei Lebensweisen, klar getrennt!",
		),
		tune(
			"Gutes Jahr, schlechtes Jahr",
			"Stell Lebensweise und Wetter ein. Was passiert?",
			[WAY, YEAR],
			[0, 0],
			([a, e]) => TWO_WAYS[a][e],
			[
				["Wer legt *große Vorräte* an?", ([a, e]) => a === 1 && e === 0, "Vorräte braucht, wer an einem Ort bleibt. Und die Ernte muss gut sein."],
				["Bei wem hilft *Weiterziehen* gegen die Dürre?", ([a, e]) => a === 0 && e === 1, "Wer hat nur leichtes Gepäck? Stell dazu Dürre ein."],
				["Wo bedroht die Dürre ein *ganzes Dorf*?", ([a, e]) => a === 1 && e === 1, "Dörfer gab es erst bei den Bauern."],
			],
			"Vorräte machen sicherer, aber auch abhängig vom Wetter.",
			{ picture: twoWays, look: ([a, e]) => `a${a} e${e}` },
		),
		place(
			"rows",
			"Neue Technik für neue Sorgen",
			"Welche Erfindung hilft?",
			[["s1", "Mäuse fressen das Korn.", "fire"], ["s2", "Bäume stehen im Weg.", "land"], ["s3", "Körner sind steinhart.", "sun"], ["s4", "Felle sind im Sommer zu warm.", "people"]],
			[
				["Gefäß aus gebranntem Ton", "s1", "Mit einem Deckel kommt keine Maus hinein."],
				["geschliffenes Steinbeil", "s2", "Damit konnte man Bäume fällen."],
				["Mahlstein", "s3", "Zwischen zwei Steinen wird Korn zu Mehl."],
				["Webstuhl", "s4", "Aus Flachs und Wolle entstand leichter Stoff."],
			],
			"Steinzeit? Ganz schön schlau!",
		),
	],
	tip: "Wie lange dauert es vom Säen bis zur Ernte?",
	practice: [
		type("t1", "Ab ungefähr welchem Jahr *v. Chr.* lebten im heutigen *Bayern* die ersten Bauern?", ["5500", "5500 v. Chr.", "5 500", "5.500", "um 5500", "ab 5500"], "Der Ackerbau brauchte Jahrtausende von Vorderasien bis nach Bayern.", "Die Zahl liegt zwischen 5000 und 6000."),
		order("o1", "Vom Korn zum *Vorrat*: Ordne die Schritte.", ["Körner säen", "Feld monatelang bewachen", "mit der Sichel ernten", "im Tongefäß lagern"], "Weil das so lange dauert, blieben die Menschen an einem Ort.", "Was macht man zuerst mit einem Korn?"),
		tap("t2", "Was gab es *erst* in der Jungsteinzeit?", ["Langhaus", "Lagerfeuer", "Webstuhl", "Speer", "Haustiere wie Ziegen"], [0, 2, 4], "Feuer und Speere kannten schon die Jäger der Altsteinzeit.", "Was passt nur zu Menschen, die bleiben?"),
	],
	bonus: [
		type("b1", "Beispiel: Ein Dorf erntet 8000 kg Getreide.\n1500 kg davon braucht es als Saatgut.\n30 Menschen essen je 200 kg im Jahr.\nWie viele Kilogramm bleiben als Reserve?", ["500", "500 kg", "500 Kilogramm"], "Essen: 30 · 200 kg = 6000 kg. Es bleiben 8000 − 1500 − 6000 = 500 kg. Fällt eine Ernte aus, ist das viel zu wenig.", "Rechne erst aus, wie viel alle zusammen essen."),
		choice("b2", "Wilder Emmer ist ein Getreide aus Vorderasien. In Bayern wuchs er nie wild.\nTrotzdem lagen in einem bayerischen Dorf von 5300 v. Chr. Körner von Emmer.\nWas folgt daraus?", "Saatgut und Wissen kamen von außen.", [["In Bayern wurde der Ackerbau erfunden.", "Dann hätte die Pflanze hier schon wild wachsen müssen."], ["Die Dorfbewohner waren Jäger und Sammler.", "Sammeln kann man nur, was wild wächst."], ["In Vorderasien gab es keinen Ackerbau.", "Gerade dort hat er begonnen."]], "Eine Pflanze, die hier nicht wild wächst, muss jemand mitgebracht haben: als Saatgut, von Menschen, die damit umgehen konnten.", "Wie kommt eine Pflanze an einen Ort, an dem sie nicht wild wächst?"),
	],
	jobs: ["Erkläre, warum Ackerbau die Menschen sesshaft machte.", "Nur ein Fortschritt? Nenne Vorteil und Nachteil."],
	starts: ["Vom Säen bis zur Ernte …", "Die Vorräte mussten …", "Ein Nachteil war …"],
	topic: "Säen, ernten, bleiben",
	note: "Ein Dorf der ersten Bauern mit Langhaus und Feld.",
};

const celts: StudioLesson = {
	id: "g6-kelten",
	picture: oppidum,
	explore: {
		kind: "finds",
		spots: [
			{ id: "mauer", x: 110, y: 286, r: 60, w: 100, label: "lange Wand aus Holz und Stein", ask: "Rund um die Stadt:", answer: "eine *Mauer* aus Holz, Erde und Stein, rund *sieben Kilometer* lang." },
			{ id: "schmied", x: 252, y: 196, r: 56, label: "Mann mit Hammer", ask: "Der Mann mit dem Hammer:", answer: "ein *Schmied*. Kelten machten aus *Eisen* Werkzeuge und Waffen." },
			{ id: "toepfer", x: 480, y: 200, r: 56, label: "Frau an einer Scheibe", ask: "Die Frau an der Scheibe:", answer: "Sie *töpfert* auf der *Drehscheibe*." },
			{ id: "handel", x: 678, y: 356, r: 52, w: 66, label: "hohe Krüge", ask: "Die Krüge:", answer: "*Wein* aus dem Süden! Die Kelten trieben *Handel* über die Alpen." },
			{ id: "muenze", x: 400, y: 364, r: 44, label: "kleines goldenes Ding auf dem Weg", ask: "Auf dem Weg glitzert es:", answer: "eine *Goldmünze*, hier geprägt. Die Leute nennen sie *Regenbogenschüsselchen*." },
		],
	},
	finalLook: "0 mauer schmied toepfer handel muenze",
	hook: "Eine große Stadt in Bayern, *vor den Römern*? Schau dich im keltischen *Manching* um!",
	found: "*Manching* war ein *Oppidum*: eine große, befestigte Stadt der Kelten.",
	pieces: [
		{
			title: "Viele Stämme, kein Staat",
			text: "Die *Kelten* waren viele Stämme mit ähnlicher Sprache und Kunst. Ab etwa *800 v. Chr.* lebten sie von Frankreich über Süddeutschland bis Böhmen.",
			look: "0 schmied handel",
		},
		{
			title: "Spuren bis heute",
			text: "Manching liegt bei *Ingolstadt*. Auch *Isar* ist vermutlich ein keltischer Name. In Irland, Schottland, Wales und der Bretagne spricht man noch *keltische Sprachen*.",
			picture: celticTraces,
		},
		{
			title: "Beschrieben von Fremden",
			text: "Die Kelten schrieben kaum etwas auf. Griechen und Römer nannten sie *wild*. Aber sie waren oft Gegner! *Funde* aus Manching zeigen eine geordnete Stadt.",
			look: "0 mauer muenze",
		},
	],
	rounds: [
		place(
			"boxes",
			"Woher wissen wir das?",
			"Welche Spur ist das?",
			[["f", "Fund aus dem Boden", "earth"], ["n", "Name oder Sprache", "land"], ["b", "Bericht von Fremden", "water"]],
			[
				["Goldmünzen aus Manching", "f", "Sie wurden ausgegraben."],
				["Mauer aus Holz, Erde und Stein", "f", "Ihre Reste hat man vermessen."],
				["der Flussname Isar", "n", "Namen können Jahrtausende überdauern."],
				["In Wales spricht man Walisisch.", "n", "Walisisch ist eine keltische Sprache."],
				["Ein Römer schreibt über Kelten im Krieg.", "b", "Er war selbst kein Kelte."],
			],
			"Drei Spuren, ein Bild!",
		),
		place(
			"steps",
			"Aufstieg und Ende einer Stadt",
			"Bring die Geschichte in die richtige Reihenfolge.",
			[["s1", "zuerst", "earth"], ["s2", "dann", "land"], ["s3", "danach", "fire"], ["s4", "zuletzt", "law"]],
			[
				["ab 800 v. Chr.: Keltische Stämme leben in Süddeutschland.", "s1", "Die größte Jahreszahl vor Christus kommt zuerst."],
				["Manching wächst zur Stadt mit langer Mauer.", "s2", "Erst kamen die Stämme, später die große Stadt."],
				["um 50 v. Chr.: Manching wird aufgegeben.", "s3", "Das ist schon kurz vor den Römern."],
				["15 v. Chr.: Die Römer erobern das Alpenvorland.", "s4", "Da war Manching bereits verlassen."],
			],
			"Du kennst Bayern vor den Römern!",
		),
		talk(
			"Ein Römer schimpft",
			"Das Gespräch ist erfunden. Verteidige die Kelten!",
			"consul",
			"levent",
			[
				["Die Kelten? Wilde ohne Ordnung!", [["Eine sieben Kilometer lange Mauer baut man nicht ohne Plan.", "", true], ["Das wird schon stimmen.", "Du kennst doch die Funde aus Manching."], ["Kelten gab es gar nicht.", "Doch, ihre Städte und Gräber sind ausgegraben."]]],
				["Aber sie konnten nichts!", [["Sie schmiedeten Eisen und prägten Goldmünzen.", "", true], ["Stimmt, sie lebten in Höhlen.", "Sie lebten in Dörfern und Städten."], ["Sie bauten Pyramiden.", "Die standen in Ägypten."]]],
				["Warum steht das dann in unseren Büchern?", [["Ihr wart Gegner. Und ihr hieltet euch für besser.", "", true], ["Weil Bücher immer recht haben.", "Jeder Text zeigt die Sicht seines Verfassers."], ["Weil die Kelten das bestellt haben.", "Die Kelten hatten auf diese Texte keinen Einfluss."]]],
			],
			"Hm. Vielleicht sollte ich mir Manching ansehen.",
			"Funde helfen gegen Vorurteile!",
		),
	],
	tip: "Wo haben die Kelten Spuren hinterlassen, wenn nicht in Büchern?",
	practice: [
		type("t1", "Wie heißt der Ort bei Ingolstadt, an dem ein großes keltisches *Oppidum* lag?", ["Manching", "Oppidum Manching", "in Manching"], "Das Oppidum Manching war eine der größten keltischen Städte nördlich der Alpen.", "Der Name beginnt mit M."),
		tap("t2", "Was fand man in *Manching*?", ["Reste einer langen Mauer", "eine Pyramide", "Goldmünzen", "Werkstätten", "ein Tagebuch"], [0, 2, 3], "Mauer, Münzen und Werkstätten zeigen: Hier lag eine reiche Stadt.", "Kelten schrieben kaum etwas auf."),
		choice("c1", "Was ist ein *Oppidum*?", "eine große, befestigte Stadt der Kelten", [["ein keltischer König", "Es geht um einen Ort, nicht um einen Menschen."], ["ein besonders langes Schwert aus Eisen", "Eisen schmiedeten die Kelten, aber so heißt kein Schwert."]], "Oppidum ist ein lateinisches Wort für eine befestigte Stadt.", "Denk an die Mauer von Manching."),
	],
	bonus: [
		type("b1", "Die Mauer von Manching war rund 7 km lang.\nFür 1 km brauchst du zu Fuß 15 Minuten.\nWie viele Minuten dauert ein Rundgang um die Stadt?", ["105", "105 Minuten", "105 min"], "7 · 15 Minuten = 105 Minuten. Das ist fast zwei Stunden!", "Rechne für jeden Kilometer 15 Minuten."),
		choice("b2", "Ein antiker Autor behauptet: Kelten leben planlos in den Tag hinein.\nWelcher Fund spricht am *stärksten* dagegen?", "eine Waage mit genauen Gewichten für Münzen", [["ein langes Schwert aus Eisen", "Ein Schwert zeigt Können, aber es sagt wenig über Planung."], ["Scherben von Weinkrügen", "Wein trinken kann man auch ohne Plan."], ["ein Armreif aus buntem Glas", "Schmuck zeigt Geschmack und Können."]], "Wer Münzen genau abwiegt, hat Regeln, Handel und Verwaltung. Das passt nicht zu „planlos“.", "Welcher Fund beweist feste Regeln?"),
	],
	jobs: ["Beschreibe das Oppidum Manching mit drei Merkmalen.", "Kelten galten als wild. Wie prüfst du das?"],
	starts: ["Manching war …", "Geschützt wurde es …", "Die Funde zeigen …"],
	topic: "Eine Stadt vor den Römern",
	note: "Das Oppidum Manching bei Ingolstadt.",
};

export const PREHISTORY: readonly StudioLesson[] = [memories, hunters, farmers, celts];
