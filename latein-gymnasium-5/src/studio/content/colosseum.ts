// Fifth site, the Colosseum: the city of Rome, its buildings and its models.
import {
	buildings,
	keystone,
	PLACES,
	romeMap,
	templeKit,
	waterway,
} from "../scenes/colosseum";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, tap, tune, type } from "./make";

const hills: StudioLesson = {
	id: "l5-rom-topografie",
	topic: "Die sieben Hügel",
	picture: romeMap,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Tiberinsel", say: "Hier konnte man den Fluss leicht überqueren. An dieser Stelle trafen sich die Wege.", at: [...PLACES.island, 46] },
			{ text: "~Kapitol", say: "Der kleinste und steilste Hügel: Burg und Tempel des Jupiter.", at: [...PLACES.capitol, 40, 88] },
			{ text: "~Palatin", say: "Hier lagen später die Paläste der Kaiser.", at: [...PLACES.palatine, 40, 92] },
			{ text: "~Forum", say: "Der große Platz im Tal: Politik, Gericht, Handel und Tempel an einem Ort.", at: [...PLACES.forum, 32, 78] },
		],
	},
	finalLook: "4",
	hook: "Ein Fluss, eine Insel, sieben Hügel. Tipp die Karte an: Warum steht Rom genau hier?",
	found: "Am Fluss kommt man gut voran und kann handeln, auf den Hügeln ist man sicher. Darum wuchs hier eine Stadt.",
	pieces: [
		{
			kind: "text",
			title: "Sieben Dörfer werden eine Stadt",
			look: "0",
			text: "Auf den Hügeln standen zuerst kleine Dörfer. Im sumpfigen Tal dazwischen legten die Römer später das Forum an.",
			chips: [[c("nom", "Capitōlium"), c("nom", "Palātium"), c("nom", "Aventīnus")]],
		},
		{
			kind: "text",
			title: "Das Forum Romanum",
			look: "4",
			text: "Im Rathaus *Cūria* tagte der Senat. Von der Rednerbühne *Rōstra* sprach man zum Volk. In den Basiliken wurde gehandelt und gerichtet.",
		},
		{
			kind: "text",
			title: "Das Kapitol",
			look: "2",
			text: "Oben stand der größte Tempel, der des Jupiter. Siegreiche Feldherren zogen im Triumph hinauf und opferten dort.",
			chips: [[c("nom", "Templum"), c("gen", "Iovis", "des Jupiter")]],
		},
	],
	rounds: [
		spot(
			"Stadtführung",
			"Tipp den Ort auf der Karte an.",
			"0",
			[
				["tiber", ...PLACES.tiber, "~der Fluss links", 40],
				["cap", ...PLACES.capitol, "~Kapitol", 40, 88],
				["for", ...PLACES.forum, "~Forum", 32, 80],
				["pal", ...PLACES.palatine, "~Palatin", 40, 92],
				["ave", ...PLACES.aventine, "~Aventin", 40, 90],
				["cir", PLACES.circus[0] + 20, PLACES.circus[1], "~Circus", 26, 100],
			],
			[
				["~Hier opfern siegreiche Feldherren dem Jupiter.", "cap", "Der Tempel des Jupiter steht auf dem Hügel nah am Fluss."],
				["~Hier reden Politiker, Richter und Händler.", "for", "Such das Tal zwischen Kapitol und Palatin."],
				["~Hier bauen später die Kaiser.", "pal", "Such den Hügel südlich vom Forum."],
				["~Hier rasen die Rennwagen.", "cir", "Such die lange Bahn zwischen Palatin und Aventin."],
				["~Hier fahren die Handelsschiffe.", "tiber", "Schiffe brauchen Wasser."],
			],
			"Du findest dich in Rom zurecht.",
		),
		place(
			"boxes",
			"Fluss oder Hügel?",
			"Welcher Vorteil gehört wohin?",
			[
				["f", "Vorteil am Fluss", "nom"],
				["h", "Vorteil auf dem Hügel", "gen"],
			],
			[
				["~Schiffe bringen Waren", "f", "Schiffe fahren auf dem Fluss."],
				["~Händler überqueren die Furt", "f", "Eine Furt ist eine flache Stelle im Fluss."],
				["~Salz kommt vom Meer herauf", "f", "Der Weg vom Meer führt am Fluss entlang."],
				["~Feinde sieht man früh", "h", "Von oben hat man die beste Sicht."],
				["~Hochwasser kommt nicht hin", "h", "Wasser steigt nicht auf den Berg."],
				["~Steile Hänge schützen", "h", "Hänge gibt es am Hügel."],
			],
			"Handel unten, Sicherheit oben.",
		),
		place(
			"rows",
			"Was steht wo?",
			"Leg das lateinische Wort zur Erklärung.",
			[
				["a", "Rednerbühne", "nom"],
				["b", "Halle für Handel und Gericht", "gen"],
				["c", "Hügel", "acc"],
				["d", "Fluss", "abl"],
			],
			[
				["Rōstra", "a", "Von hier sprachen die Politiker."],
				["basilica", "b", "Später wurden Kirchen nach diesem Vorbild gebaut."],
				["collis", "c", "*Septem collēs* heißt „sieben Hügel“."],
				["flūmen", "d", "*Tiberis flūmen* ist der Fluss Tiber."],
			],
			"Die Karte spricht jetzt Latein.",
		),
	],
	tips: [
		"Das eine liegt im Tal, das andere darüber.",
		"Sprich „Palast“ langsam. Welcher Hügelname klingt ähnlich?",
		"Das Rathaus am Forum. Das Wort beginnt mit C.",
	],
	slips: [
		"Paläste und Wagenrennen gab es, aber an anderen Orten der Karte.",
		"Schau auf die Karte: Beide Orte liegen mitten in der Stadt.",
	],
	transfer: [
		choice(
			"t1",
			"Du bist Händler und kommst mit dem Schiff. Wo betrittst du die Stadt?",
			"~am Tiber, nahe der Insel",
			[
				["~auf dem Esquilin", "Der Esquilin ist ein Hügel weit weg vom Fluss."],
				["~auf dem Palatin", "Dort wohnten später die Kaiser."],
			],
			"Am Tiber lag der Flusshafen der Stadt.",
		),
		tap("t2", "Tipp den Namen des Flusses an.", ["Rōma", "in", "septem", "collibus", "ad", "Tiberim", "flūmen", "stat."], [5], "*Tiberim* ist der Akkusativ von *Tiberis*."),
		choice(
			"t3",
			"Zwischen welchen beiden Hügeln liegt der Circus Maximus?",
			"~Palatin und Aventin",
			[
				["~Kapitol und Quirinal", "Schau auf der Karte weiter unten."],
				["~Esquilin und Viminal", "Die liegen im Osten, die Rennbahn im Süden."],
			],
			"Das lange Tal war wie gemacht für eine Rennbahn.",
		),
		type("t4", "Wie viele Hügel hat Rom nach der Überlieferung? (lateinisches Zahlwort)", ["septem"], "*Rōma in septem collibus stat.*"),
	],
	again: "Karte noch einmal ansehen",
	jobs: [
		"Übersetze den Text über Rom und nenne drei Bauwerke am Forum.",
		"Warum genau hier? Nenne einen Vorteil für den Handel und einen für die Sicherheit.",
	],
	starts: ["Rom liegt …", "Am Forum standen …", "Die Tiberinsel war …"],
	card: ["Forum Rōmānum", "der Hauptplatz von Rom"],
};

const games: StudioLesson = {
	id: "l5-spiele-bauten",
	topic: "Arena, Rennbahn, Bogen",
	picture: buildings,
	explore: {
		kind: "choose",
		options: [
			{ text: "~Kolosseum", say: "Ein ovaler Riese. Rund 50 000 Menschen passten hinein." },
			{ text: "~Unter dem Sand", say: "Unter dem Boden lagen Gänge. Aufzüge hoben Tiere in die Arena." },
			{ text: "Circus Maximus", say: "Eine Rennbahn, über 600 Meter lang. Vier Pferde zogen jeden Wagen." },
			{ text: "~Konstantinsbogen", say: "Drei Durchgänge und viele Bilder aus Stein: ein Denkmal für einen Sieg." },
		],
	},
	finalLook: "3",
	hook: "Sieh dir drei berühmte Bauten an. Und schau auch unter den Boden!",
	found: "Oval für Kämpfe, lang für Rennen, Bogen für den Sieg: Die Form verrät den Zweck.",
	pieces: [
		{
			kind: "text",
			title: "Das Amphitheater",
			look: "2",
			text: "*Arēna* heißt „Sand“. Er bedeckte den Holzboden. Gladiatoren und Tiere mussten dort um ihr Leben kämpfen.",
		},
		{
			kind: "text",
			title: "Der Circus",
			look: "3",
			text: "Die Wagen fuhren um eine Mauer in der Mitte, die *spīna*. Die Wendemarken heißen *mētae*.",
			chips: [[c("nom", "Aurīgae"), c("acc", "equōs"), c("verb", "incitant.")]],
		},
		{
			kind: "text",
			title: "Brot und Spiele",
			look: "1",
			text: "Der Eintritt war meist frei. Kaiser und Politiker bezahlten alles, denn sie wollten beim Volk beliebt sein.",
			chips: [[c("acc", "pānem"), c("plain", "et"), c("acc", "circēnsēs")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wohin gehst du?",
			"Welches Bauwerk passt?",
			[
				["k", "Kolosseum", "verb"],
				["c", "Circus Maximus", "nom"],
				["b", "Triumphbogen", "acc"],
			],
			[
				["gladiātōrēs", "k", "Gladiatoren kämpften im Amphitheater."],
				["~Aufzüge unter dem Boden", "k", "Sie lagen unter der Arena."],
				["quadrīgae", "c", "Das sind Wagen mit vier Pferden."],
				["mētae", "c", "Um die Wendemarken fuhren die Wagen."],
				["~drei Durchgänge", "b", "Schau noch einmal auf das vierte Bild."],
				["~Denkmal für einen Sieg", "b", "*Arcus triumphālis* heißt „Triumphbogen“."],
			],
			"Alle Besucher sind am richtigen Ort.",
		),
		mixer(
			"Der Reiseführer irrt sich",
			"Wähle, was wirklich stimmt.",
			null,
			[
				["Das Kolosseum ist", [
					["~oval", "Darum konnten alle gut sehen.", true],
					["~viereckig", "Schau es dir im Bild noch einmal an."],
				], "und hat kein festes Dach."],
				["Im Circus fahren die Wagen", [
					["~um die Mitte herum", "Um die *spīna* und die Wendemarken.", true],
					["~einmal geradeaus", "Am Ende der Bahn mussten sie wenden."],
				], "und werden angefeuert."],
				["Der Konstantinsbogen steht", [
					["~neben dem Kolosseum", "Beide stehen dort noch heute.", true],
					["~im Hafen", "Er steht mitten in Rom."],
				], "und erinnert an einen Sieg."],
			],
			"Dir macht kein Reiseführer etwas vor.",
		),
		place(
			"boxes",
			"Brot und Spiele: gut oder schlecht?",
			"Sortiere die Gründe. Beide Seiten gibt es wirklich.",
			[
				["p", "Darum gefiel es vielen Römern", "gen"],
				["n", "Das sehen wir heute kritisch", "verb"],
			],
			[
				["~Der Eintritt ist frei", "p", "Auch arme Menschen durften zusehen."],
				["~Alle treffen sich", "p", "Die Spiele waren ein großes Fest."],
				["~Es ist spannend", "p", "Viele hatten eine Lieblingsmannschaft."],
				["~Menschen und Tiere sterben", "n", "Hier geht es um Leben und Tod."],
				["~Politiker kaufen sich Beliebtheit", "n", "So lenkten sie von Problemen ab."],
				["~Sklaven werden gezwungen", "n", "Die meisten Gladiatoren kämpften nicht freiwillig."],
			],
			"Du kannst die Spiele von zwei Seiten sehen.",
		),
	],
	tips: [
		"Denk an die Formen: das eine rundherum, das andere lang.",
		"Was lag auf dem Holzboden des Kolosseums?",
		"Quadrigen auf langer Bahn. Setz zwei Wörter zusammen: Wagen und …",
	],
	slips: [
		"Theaterstücke gab es im Theater. Und für Rennwagen ist die Arena zu klein.",
		"Schau auf Bild eins und Bild drei. Sehen die gleich aus?",
	],
	transfer: [
		choice(
			"t1",
			"In Trier steht ein antiker Bau mit ovaler Arena. Was war das?",
			"~ein Amphitheater",
			[
				["~ein Circus", "Ein Circus ist lang und schmal."],
				["~ein Triumphbogen", "Ein Bogen hat keine Arena."],
			],
			"Amphitheater gab es in vielen Städten des Reiches.",
		),
		tap("t2", "Tipp das Subjekt an: Wer treibt die Pferde an?", ["In", "Circō", "aurīgae", "equōs", "incitant."], [2], "*Aurīgae* sind die Wagenlenker."),
		type("t3", "Wie viele Pferde zogen eine *quadrīga*? (Zahl)", ["4", "vier"], "In *quadrīga* steckt *quattuor*."),
		choice(
			"t4",
			"Warum bezahlten Kaiser die Spiele?",
			"~Sie wollten beim Volk beliebt sein.",
			[
				["~Das Volk zwang sie dazu.", "Sie taten es freiwillig, aber mit einem Ziel."],
				["~Sie verdienten am Eintritt.", "Der Eintritt war meist frei."],
			],
			"Wer Brot und Spiele gab, wurde bejubelt.",
		),
	],
	again: "Bauten noch einmal ansehen",
	jobs: [
		"Übersetze den Text über das Amphitheater. Warum steht der Bogen gerade dort?",
		"„Brot und Spiele“: Warum gaben die Kaiser so viel Geld aus? Was denkst du heute darüber?",
	],
	starts: ["Die Zuschauer sehen …", "Der Bogen erinnert …", "Ich finde das …, weil …"],
	card: ["In arēnā pugnant.", "Sie kämpfen in der Arena."],
};

const water: StudioLesson = {
	id: "l5-thermen-aquaedukt-ostia",
	topic: "Wasser, Bäder, Hafen",
	picture: waterway,
	explore: {
		kind: "slide",
		from: "bergauf",
		to: "steil",
		label: "Gefälle der Wasserleitung",
		stops: [
			"Bergauf fließt kein Wasser. Es läuft zurück.",
			"Ganz eben: Das Wasser steht fast still.",
			"Sanft bergab: Das Wasser fließt ruhig bis ins Bad!",
			"Sehr steil: Das Wasser schießt und beschädigt den Kanal.",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "Bring das Wasser vom Berg ins Bad! Wie schräg muss die Leitung sein?",
	found: "Das Gefälle muss stimmen: ganz wenig bergab, viele Kilometer lang. Pumpen brauchten die Römer dafür nicht.",
	pieces: [
		{
			kind: "text",
			title: "Aquädukte",
			look: "2",
			text: "Elf große Leitungen brachten Quellwasser nach Rom. Das meiste floss unter der Erde. Bogen baute man nur über Tälern.",
			chips: [[c("gen", "aquae"), c("plain", "+"), c("verb", "dūcere"), c("plain", "~Wasser führen")]],
		},
		{
			kind: "text",
			title: "Thermen",
			look: "2",
			text: "Baden war billig und beliebt. Es gab Becken mit kaltem, lauwarmem und heißem Wasser, dazu Sport und Bücher.",
			chips: [[c("abl", "frīgidārium", "kalt"), c("plain", "tepidārium", "lauwarm"), c("verb", "caldārium", "heiß")]],
		},
		{
			kind: "text",
			title: "Ostia",
			look: "0",
			text: "Im Hafen Ostia kam Getreide über das Meer an. Kähne brachten es den Tiber hinauf nach Rom, also gegen den Strom.",
		},
	],
	rounds: [
		place(
			"steps",
			"Ein Nachmittag in den Thermen",
			"Bring den Besuch in die übliche Reihenfolge.",
			[
				["1", "umziehen", "plain"],
				["2", "Sport treiben", "gen"],
				["3", "lauwarm", "acc"],
				["4", "heiß", "verb"],
				["5", "zuletzt kalt", "abl"],
			],
			[
				["apodytērium", "1", "Das ist der Umkleideraum."],
				["palaestra", "2", "Das ist der Sportplatz."],
				["tepidārium", "3", "*Tepidus* heißt „lauwarm“."],
				["caldārium", "4", "*Calidus* heißt „heiß“."],
				["frīgidārium", "5", "*Frīgidus* heißt „kalt“."],
			],
			"Sauber, warm und erfrischt.",
		),
		mixer(
			"Baumeister gesucht",
			"Welche Lösung wählt der römische Ingenieur?",
			null,
			[
				["Ein tiefes Tal liegt im Weg.", [
					["~Er baut Bogenreihen.", "So bleibt die Leitung auf der richtigen Höhe.", true],
					["~Er führt den Kanal steil hinunter und wieder hinauf.", "Offen fließendes Wasser läuft nicht bergauf."],
				]],
				["Ein Hügel liegt im Weg.", [
					["~Er gräbt einen Tunnel.", "Das sanfte Gefälle bleibt erhalten.", true],
					["~Er baut die Leitung über den Gipfel.", "Dann müsste das Wasser bergauf."],
				]],
				["Das Wasser soll sauber bleiben.", [
					["~Er deckt den Kanal ab.", "So bleiben Schmutz und Tiere draußen.", true],
					["~Er leitet den Tiber in die Brunnen.", "Der Tiber war schmutzig. Darum holte man Quellwasser."],
				]],
			],
			"Rom hat Wasser!",
		),
		place(
			"steps",
			"Das Getreide reist nach Rom",
			"Verfolge das Korn bis zum Bäcker.",
			[
				["1", "zuerst", "gen"],
				["2", "dann", "nom"],
				["3", "danach", "acc"],
				["4", "zuletzt", "verb"],
			],
			[
				["~Bauern in Ägypten ernten es", "1", "Ohne Ernte kein Getreide."],
				["~Es fährt über das Mittelmeer", "2", "Große Frachtschiffe laden es ein."],
				["~In Ostia wird es umgeladen", "3", "Der Hafen liegt an der Mündung."],
				["~Ein Kahn bringt es in die Stadt", "4", "Kähne fahren den Tiber hinauf."],
			],
			"Eine Millionenstadt wird satt.",
		),
	],
	tips: [
		"*Aqua* und *dūcere*: Was wird hier geführt?",
		"Der Hafen liegt an der Mündung. Der Name beginnt mit O.",
		"*Calidus* heißt „heiß“. Die Räume enden alle auf *-ārium*.",
	],
	slips: [
		"Schiffe fuhren den Tiber hinauf, nicht über die Bogen.",
		"Eine Mauer mit so vielen Öffnungen hält keinen Angreifer auf.",
	],
	transfer: [
		choice(
			"t1",
			"Ein neuer Aquädukt ist viel zu steil geplant. Was passiert?",
			"~Das Wasser beschädigt den Kanal.",
			[
				["~Das Wasser bleibt stehen.", "Das passiert bei einer ebenen Leitung."],
				["~Das Wasser fließt zurück.", "Das passiert, wenn es bergauf gehen soll."],
			],
			"Darum maßen die Ingenieure das Gefälle sehr genau.",
		),
		type("t2", "In welchem Raum war das Wasser kalt? (lateinisches Wort)", ["frīgidārium"], "*Frīgidus* heißt „kalt“."),
		tap("t3", "Tipp an, woher das Wasser kommt.", ["Aquaeductūs", "aquam", "pūram", "ex montibus", "in urbem", "dūcunt."], [3], "*Ex montibus*: aus den Bergen."),
		choice(
			"t4",
			"Was unterscheidet Thermen von einem einfachen Bad zu Hause?",
			"~Man traf sich, trieb Sport und konnte lesen.",
			[
				["~Nur Senatoren durften hinein.", "Der Eintritt war für fast alle erschwinglich."],
				["~Es gab nur kaltes Wasser.", "Es gab drei Temperaturen."],
			],
			"Thermen waren auch Treffpunkte.",
		),
	],
	again: "Wasserweg noch einmal ansehen",
	jobs: [
		"Übersetze die beiden Sätze. Warum reichte der Tiber allein nicht?",
		"Beschreibe einen Nachmittag in den Thermen und vergleiche ihn mit einem Schwimmbad heute.",
	],
	starts: ["Zuerst gehe ich …", "Der Tiber war …", "Anders als heute …"],
	card: ["Aquam in urbem dūcunt.", "Sie leiten Wasser in die Stadt."],
};

const art: StudioLesson = {
	id: "l5-caput-mundi-kunst",
	topic: "Rundbogen, Kuppel, Mosaik",
	picture: keystone,
	explore: {
		kind: "beats",
		calls: ["Gerüst bauen", "Steine setzen", "Schlussstein!", "Gerüst weg?"],
		captions: [
			"Zwei Pfeiler stehen schon. Wie kommt ein Bogen darüber?",
			"Zuerst baut man ein Gerüst aus Holz.",
			"Von beiden Seiten kommen Steine dazu, geschnitten wie Keile.",
			"Oben fehlt einer: der Schlussstein. Jetzt klemmt alles fest.",
			"Das Gerüst ist weg, und der Bogen hält sich selbst.",
		],
	},
	finalLook: "4",
	hook: "Bau einen Bogen, der ohne Gerüst hält. Traust du dich, darunter zu stehen?",
	found: "Jeder Stein drückt auf seine Nachbarn. So trägt ein Bogen auch schwere Lasten.",
	pieces: [
		{
			kind: "text",
			title: "Vom Bogen zur Kuppel",
			look: "3",
			text: "Viele Bogen hintereinander ergeben ein Gewölbe. Das Pantheon hat eine riesige Kuppel aus römischem Beton.",
			chips: [[c("nom", "arcus", "Bogen"), c("nom", "opus caementīcium", "Gussbeton")]],
		},
		{
			kind: "text",
			title: "Das Haupt der Welt",
			look: "0",
			text: "So nannten die Römer ihre Stadt. Aus einem Dorf wurde die Hauptstadt eines Reiches rund um das Mittelmeer.",
			chips: [[c("nom", "caput", "Haupt, Kopf"), c("gen", "mundī", "der Welt")]],
		},
		{
			kind: "text",
			title: "Spuren bei uns",
			look: "4",
			text: "Regensburg hieß *Castra Rēgīna*, Augsburg *Augusta Vindelicōrum*. In Museen siehst du Porträts, Reliefs und Mosaike.",
		},
	],
	rounds: [
		place(
			"boxes",
			"Römisch oder nicht?",
			"Was ist typisch für die römische Baukunst?",
			[
				["r", "typisch römisch", "verb"],
				["n", "aus einer anderen Zeit", "plain"],
			],
			[
				["~Rundbogen", "r", "Du hast gerade einen gebaut."],
				["~Kuppel aus Beton", "r", "Denk an das Pantheon."],
				["~Mosaikboden", "r", "Viele kleine Steinchen ergeben ein Bild."],
				["~Spitzbogen", "n", "Den Spitzbogen findest du an gotischen Kirchen des Mittelalters."],
				["~Hochhaus aus Glas", "n", "Das ist modern."],
				["~Turm aus Stahl", "n", "Stahltürme gibt es erst seit dem 19. Jahrhundert."],
			],
			"Du hast den Blick eines Baumeisters.",
		),
		mark(
			"notes",
			"Spurensuche in der Stadt",
			"Eine Klasse notiert, was sie sieht. Tipp drei römische Spuren an.",
			[
				["~Das Rathaus hat Säulen und einen Giebel.", "Wie ein römischer Tempel.", true],
				["~Vor dem Bahnhof stehen Fahrräder.", "Fahrräder gab es in Rom nicht."],
				["~Die alte Brücke hat runde Bogen.", "Der Rundbogen ist typisch römisch.", true],
				["~Im Museum liegt ein Boden aus bunten Steinchen.", "Das ist ein Mosaik.", true],
				["~Am Kiosk gibt es Eis.", "Lecker, aber keine römische Spur."],
			],
			"Rom ist näher, als man denkt.",
		),
		place(
			"rows",
			"Im Antikenmuseum",
			"Leg den Fachbegriff zur Beschreibung.",
			[
				["a", "Kopf und Schultern aus Stein", "nom"],
				["b", "Bild ragt aus der Platte", "gen"],
				["c", "Bild aus kleinen Steinen", "verb"],
				["d", "runde Decke", "abl"],
			],
			[
				["~Porträtbüste", "a", "Römische Büsten zeigen Menschen oft so, wie sie wirklich aussahen."],
				["~Relief", "b", "Auf Triumphbogen sieht man viele davon."],
				["~Mosaik", "c", "Du sammelst selbst welche!"],
				["~Kuppel", "d", "Das Pantheon hat eine."],
			],
			"Der nächste Museumsbesuch kann kommen.",
		),
	],
	tips: [
		"*Caput* kennst du von „Kapitän“ und „Kapitel“: Kopf, Haupt.",
		"Zwei Wörter, zwei Fälle: Wer oder was? Und wessen?",
		"Denk an das Pantheon, oder an das, was du gerade gebaut hast.",
	],
	slips: [
		"Der Hafen hieß Ostia. *Caput* heißt „Haupt“.",
		"*Caput* ist der Kopf, nicht der Rand.",
	],
	transfer: [
		choice(
			"t1",
			"Was passiert, wenn man das Gerüst vor dem Schlussstein wegnimmt?",
			"~Der Bogen stürzt ein.",
			[
				["~Der Bogen hält trotzdem.", "Oben fehlt der Stein, der alles festklemmt."],
				["~Der Bogen wird spitz.", "Die Form ändert sich nicht, aber er hält nicht."],
			],
			"Erst der Schlussstein macht den Bogen fest.",
		),
		type("t2", "Welches Wort in *caput mundī* steht im Genitiv?", ["mundī"], "*Mundī*: der Welt. Wessen Haupt? Das der Welt."),
		choice(
			"t3",
			"Eine Büste zeigt einen alten Mann mit Falten und großer Nase. Was passt?",
			"~Sie ist wahrscheinlich römisch.",
			[
				["~Sie zeigt sicher einen Gott.", "Götter stellte man meist jung und schön dar."],
				["~Sie ist sicher modern.", "Auch Römer ließen sich so zeigen, wie sie aussahen."],
			],
			"Viele römische Porträts zeigen Menschen mit ihren Falten.",
		),
		tap("t4", "Welche zwei Bauwerke haben Rundbogen?", ["~Aquädukt", "~Zelt", "~Kolosseum", "~Pyramide"], [0, 2], "Beide bestehen aus vielen Bogen."),
	],
	again: "Bogenbau noch einmal ansehen",
	jobs: [
		"Erkläre den Ehrentitel und nenne drei römische Spuren an einem Bauwerk von heute.",
		"Vergleiche ein römisches Porträt mit einer griechischen Statue. Was machte das Pantheon möglich?",
	],
	starts: ["Rom hieß so, weil …", "An unserem Rathaus …", "Der Bogen hält, weil …"],
	card: ["Rōma caput mundī.", "Rom, das Haupt der Welt."],
};

const KIT: Control[] = [
	{ id: "b", label: "Unterbau", stops: ["~Stufen ringsum", "~hohes Podium"] },
	{ id: "s", label: "Säulen", stops: ["~dorisch", "~ionisch", "~korinthisch"] },
];
const temple = ([b, s]: number[]): string =>
	`${b ? "Hohes Podium mit Treppe vorn: Das ist römisch." : "Stufen auf allen Seiten: Das ist griechisch."} ${["Schlichte Säulen.", "Säulen mit Schnecken.", "Säulen mit Blättern."][s]}`;
const greek: StudioLesson = {
	id: "l5-griechenland-rom",
	topic: "Griechenland in Rom",
	picture: templeKit,
	explore: {
		kind: "tune",
		controls: KIT,
		start: [0, 0],
		read: temple,
		goal: ([b, s]) => b === 1 && s === 2,
	},
	finalLook: "b1 s2",
	hook: "Ein griechischer Tempel. Bau ihn um: hohes Podium, Säulen mit Blättern!",
	found: "Dach und Säulen kommen aus Griechenland, das hohe Podium aus Italien. So mischten die Römer Fremdes und Eigenes.",
	pieces: [
		{
			kind: "text",
			title: "Drei Säulen",
			look: "b0 s1",
			text: "Dorisch ist schlicht, ionisch hat Schnecken, korinthisch hat Blätter. Die Römer liebten die mit den Blättern.",
		},
		{
			kind: "text",
			title: "Götter mit zwei Namen",
			look: "b1 s2",
			text: "Die Römer setzten ihre Götter mit den griechischen gleich. Darum haben viele zwei Namen.",
			chips: [[c("nom", "Iuppiter"), c("plain", "~Zeus")], [c("nom", "Minerva"), c("plain", "~Athene")]],
		},
		{
			kind: "text",
			title: "Lehrer und Geschichten",
			look: "b0 s0",
			text: "Reiche Familien holten griechische Lehrer. Griechische Statuen, Theaterstücke und Gedichte wurden zum Vorbild. Der Dichter Horaz schrieb: Das eroberte Griechenland nahm den wilden Sieger gefangen.",
			chips: [[c("nom", "Graecia capta"), c("acc", "ferum victōrem"), c("verb", "cēpit.")]],
		},
	],
	rounds: [
		tune(
			"Tempel nach Wunsch",
			"Bau, was bestellt wird.",
			KIT,
			[1, 1],
			temple,
			[
				["Ein griechischer Tempel mit schlichten Säulen.", ([b, s]) => b === 0 && s === 0, "Griechisch: Stufen ringsum. Schlicht: dorisch."],
				["Ein römischer Tempel mit Schnecken an den Säulen.", ([b, s]) => b === 1 && s === 1, "Römisch: hohes Podium. Schnecken: ionisch."],
				["Ein griechischer Tempel mit Blättern an den Säulen.", ([b, s]) => b === 0 && s === 2, "Griechisch: Stufen ringsum. Blätter: korinthisch."],
			],
			"Architekt in zwei Sprachen!",
		),
		place(
			"rows",
			"Griechisch und römisch",
			"Leg zum griechischen Vorbild, was in Rom daraus wurde.",
			[
				["a", "Zeus, der oberste Gott", "nom"],
				["b", "Athene, Göttin der Klugheit", "gen"],
				["c", "Säulen mit Blättern", "acc"],
				["d", "Homers Geschichten von Troja", "verb"],
			],
			[
				["Iuppiter", "a", "Der höchste römische Gott."],
				["Minerva", "b", "Die römische Göttin der Klugheit."],
				["~korinthische Säulen in Rom", "c", "Rom übernahm die Form der Säulen."],
				["~Vergils Gedicht über Aeneas", "d", "Aeneas kam aus Troja."],
			],
			"Zwei Kulturen, eine Verbindung.",
		),
		mixer(
			"Wer hat wen besiegt?",
			"Horaz spielt mit Worten. Löse das Rätsel.",
			null,
			[
				["Mit dem Heer siegten", [
					["~die Römer.", "Griechenland wurde ein Teil des Reiches.", true],
					["~die Griechen.", "*Graecia capta* heißt „das eroberte Griechenland“."],
				]],
				["Mit Kunst und Bildung siegten", [
					["~die Griechen.", "Die Römer lernten von ihnen.", true],
					["~die Soldaten.", "Kunst und Bildung sind keine Waffen."],
				]],
				["Der „wilde Sieger“ ist also", [
					["~Rom.", "Rom wurde vom Schönen „gefangen“.", true],
					["~Griechenland.", "*Victor* ist der Sieger im Krieg."],
				]],
			],
			"Ein Vers, zwei Siege.",
		),
	],
	tips: [
		"Es gibt zwei Siege: einen mit dem Heer, einen mit Kunst.",
		"Such das erste Wort im Vers von Horaz.",
		"Worauf steht der römische Tempel, den du gebaut hast?",
	],
	slips: [
		"*Graecia capta*: Griechenland wurde erobert, nicht Rom.",
		"Im Gegenteil: Die Römer sammelten griechische Kunst.",
	],
	transfer: [
		choice(
			"t1",
			"Ein Bau hat Schnecken an den Säulen. Wie heißt dieser Stil?",
			"~ionisch",
			[
				["~dorisch", "Dorische Säulen sind schlicht."],
				["~korinthisch", "Korinthische Säulen haben Blätter."],
			],
			"Die Schnecken nennt man auch Voluten.",
		),
		choice(
			"t2",
			"Ein Tempel hat nur vorn eine Treppe. Woher kommt er wahrscheinlich?",
			"~aus der römischen Welt",
			[
				["~aus Griechenland", "Dort gehen die Stufen um den ganzen Tempel."],
				["~aus Ägypten", "Von dort kennen wir andere Tempel, mit großen Toren."],
			],
			"Podium und Treppe vorn sind typisch römisch.",
		),
		type("t3", "Wie nannten die Römer Athene?", ["Minerva"], "Minerva ist die römische Göttin der Klugheit."),
		tap("t4", "Wer wird gefangen genommen? Tipp beide Wörter an.", ["Graecia", "capta", "ferum", "victōrem", "cēpit."], [2, 3], "*Ferum victōrem* ist Akkusativ: den wilden Sieger."),
	],
	again: "Tempel noch einmal ansehen",
	jobs: [
		"Nenne für Tempelbau, Götter und Bildung je ein Beispiel für griechischen Einfluss.",
		"Erkläre den Vers des Horaz mit eigenen Worten. Warum blieben die Römer stolz auf ihr Latein?",
	],
	starts: ["Am Tempel sieht man …", "Zeus heißt in Rom …", "Horaz meint …"],
	card: ["Graecia ferum victōrem cēpit.", "Griechenland nahm den wilden Sieger gefangen."],
};

export const COLOSSEUM: StudioLesson[] = [hills, games, water, art, greek];
