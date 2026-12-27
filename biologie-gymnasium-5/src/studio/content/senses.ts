// Lernbereich 2.3: from the stimulus to the reaction, and how to protect the
// senses.
import { brake, chain, feelsTwo, loud, ruler, senses, snow, twoPoints } from "../scenes/senses";
import type { StudioLesson } from "../types";
import { c, choice, mark, place, spot, tap, tune, type } from "./make";

const organs: StudioLesson = {
	id: "bg5-sinnesorgane",
	picture: senses,
	explore: {
		kind: "finds",
		spots: [
			{ id: "auge", x: 350, y: 158, r: 40, label: "Auge", ask: "Das Auge:", answer: "Seine Sinneszellen sprechen auf *Licht* an." },
			{ id: "ohr", x: 520, y: 180, r: 40, label: "Ohr", ask: "Das Ohr:", answer: "nimmt *Schall* auf und merkt, wie du *liegst und dich drehst*." },
			{ id: "nase", x: 400, y: 206, r: 34, label: "Nase", ask: "Die Nase:", answer: "bemerkt *Duftstoffe* in der Luft." },
			{ id: "zunge", x: 400, y: 276, r: 34, label: "Zunge", ask: "Die Zunge:", answer: "bemerkt gelöste *Geschmacksstoffe*, zum Beispiel Saures." },
			{ id: "haut", x: 650, y: 306, r: 46, label: "Hand", ask: "Die Haut:", answer: "spürt *Druck, Wärme, Kälte und Schmerz*." },
		],
	},
	finalLook: "0 auge ohr nase zunge haut",
	hook: "Sehen, hören, riechen, schmecken, fühlen: Wo passiert das? Tipp auf Maliks *fünf Sinnesorgane*!",
	found: "Jedes *Sinnesorgan* ist auf *seinen* Reiz spezialisiert.",
	pieces: [
		{
			title: "Ein Reiz trifft auf Sinneszellen",
			text: "Ein *Reiz* ist eine Einwirkung von außen. *Sinneszellen* im Sinnesorgan nehmen ihn auf, jede Sorte nur *eine bestimmte Reizart*.",
			look: "0 auge ohr nase zunge haut",
			chips: [
				[c("light", "Netzhaut im Auge", "Licht"), c("water", "Innenohr", "Schall, Lage")],
				[c("plant", "Nase", "Duft"), c("animal", "Zunge", "Geschmack"), c("body", "Haut", "Druck, Kälte")],
			],
		},
		{
			title: "Das Gehirn macht den Eindruck",
			text: "Alle Sinneszellen wandeln Reize in *Signale* um. *Nerven* leiten sie zum *Gehirn*. Erst dort entsteht der Eindruck: „heiß“ oder „süß“.",
			look: "0 auge ohr",
		},
		{
			title: "Fingerspitze oder Unterarm?",
			text: "Zwei Zirkelspitzen, ganz nah beieinander: Die *Fingerspitze* spürt *zwei*, der Unterarm nur *eine*. Denn in der Fingerspitze liegen die Tastsinneszellen *viel dichter*.",
			picture: twoPoints,
			look: "o1 w1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Organ nimmt den Reiz auf?",
			"Ordne die Situationen.",
			[["a", "Auge", "light"], ["o", "Ohr", "water"], ["n", "Nase und Zunge", "animal"], ["h", "Haut", "body"]],
			[
				["Die Ampel springt auf Grün.", "a", "Hier wird Licht aufgenommen."],
				["Du liest eine Nachricht.", "a", "Buchstaben siehst du."],
				["Eine Fahrradklingel ertönt.", "o", "Das ist Schall."],
				["Du merkst, dass du dich im Karussell drehst.", "o", "Der Sinn für Drehungen sitzt im Innenohr."],
				["Es riecht nach frischem Brot.", "n", "Duftstoffe schweben in der Luft."],
				["Die Herdplatte fühlt sich heiß an.", "h", "Wärme und Schmerz spürst du außen am Körper."],
			],
			"Fünf Sinne, fünf Organe!",
		),
		tune(
			"Die Zirkelprobe",
			"Stell den Zirkel ein. Die Abstände sind Beispielwerte. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "o", label: "Hautstelle", stops: ["Fingerspitze", "Unterarm"] }, { id: "w", label: "Abstand", stops: ["3 mm", "10 mm", "40 mm"] }],
			[1, 1],
			([o, w]) => `${["Fingerspitze", "Unterarm"][o]}: Du spürst *${feelsTwo(o, w) ? "zwei Punkte" : "nur einen Punkt"}*.`,
			[
				["Finde den *kleinsten* Abstand, bei dem du *zwei* Punkte spürst.", ([o, w]) => o === 0 && w === 0, "Wo liegen die Tastsinneszellen am dichtesten?"],
				["Nimm *denselben* kleinen Abstand am *Unterarm*.", ([o, w]) => o === 1 && w === 0, "Der Abstand bleibt bei 3 mm, nur die Hautstelle ändert sich."],
				["Jetzt soll auch der *Unterarm zwei* Punkte spüren.", ([o, w]) => o === 1 && w === 2, "Zieh die Spitzen weiter auseinander."],
			],
			"Fingerspitzen sind echte Tastprofis!",
			{ picture: twoPoints },
		),
		mark(
			"notes",
			"Was gilt für alle Sinnesorgane?",
			"Tippe auf die drei Sätze, die *immer* stimmen.",
			[
				["Sie enthalten spezialisierte Sinneszellen.", "Das haben alle fünf gemeinsam.", true],
				["Sie wandeln Reize in Signale um.", "Diese Signale brauchen die Nerven.", true],
				["Ihre Signale gelangen über Nerven zum Gehirn.", "Dort entsteht der Eindruck.", true],
				["Sie nehmen Licht auf.", "Das kann nur ein einziges Organ."],
				["Sie liegen alle im Gesicht.", "Haut hast du am ganzen Körper."],
			],
			"Verschiedene Reize, ein Prinzip.",
		),
	],
	tip: "Auf welchen Reiz sprach das Auge im Bild an?",
	slips: ["Dafür hast du die Ohren.", "Die riecht deine Nase."],
	practice: [
		tap("t1", "Was spürst du mit der *Haut*?", ["Druck", "Kälte", "Duft", "Schmerz"], [0, 1, 3], "In der Haut liegen verschiedene Sinneszellen.", "Eines bemerkt die Nase."),
		type("t2", "Wohin leiten die Nerven die Signale der *Sinnesorgane*?", ["Gehirn", "zum Gehirn", "ins Gehirn", "das Gehirn"], "Erst im Gehirn entsteht der Eindruck.", "Es liegt im Kopf."),
		choice("c2", "Dir wird auf dem *Karussell* schwindlig. Welches Organ meldet das Drehen?", "das Innenohr", [["die Zunge", "Sie bemerkt Geschmacksstoffe."], ["die Nase", "Sie bemerkt Duftstoffe."]], "Im Innenohr sitzen auch Sinneszellen für Lage und Drehung.", "Das Organ liegt tief im Kopf. Es kann noch mehr, als Drehungen zu melden."),
	],
	bonus: [
		choice("braille", "Die Punkte der Blindenschrift liegen sehr eng beieinander. Man liest sie mit den Fingerkuppen.\nWarum geht das nicht mit dem Unterarm?", "Dort würdest du mehrere Punkte als einen spüren.", [["Dort gibt es keine Sinneszellen.", "Auch am Unterarm spürst du Berührungen."], ["Der Unterarm ist weiter vom Gehirn entfernt.", "Er liegt sogar näher am Gehirn als die Finger."], ["Dort spürst du nur Wärme und Kälte.", "Die Haut spürt überall auch Druck und Schmerz."]], "Am Unterarm liegen die Tastsinneszellen weit auseinander. Feine Unterschiede bemerkst du dort nicht.", "Denk an die Zirkelprobe: Wo spürst du zwei Spitzen erst bei großem Abstand?"),
		choice("cold", "Mia hat starken Schnupfen. Süß und salzig schmeckt sie noch, aber Erdbeere und Himbeere kann sie nicht mehr unterscheiden.\nWarum?", "Der Duft erreicht ihre Riechsinneszellen nicht.", [["Der Schnupfen hat ihre Zunge gelähmt.", "Süß und salzig schmeckt sie ja noch."], ["Beim Schnupfen verlieren Früchte ihr Aroma.", "Die Früchte sind wie immer. Geändert hat sich etwas bei Mia."], ["Ihr Gehirn verarbeitet keine Signale mehr.", "Dann könnte sie auch süß und salzig nicht mehr schmecken."]], "Die Zunge meldet nur Geschmack wie süß, sauer, salzig und bitter. Das Aroma erkennst du mit der Nase, und die ist verstopft.", "Welches Organ ist bei Schnupfen verstopft? Und was nimmt es wahr?"),
	],
	jobs: ["Die Haut hat viele verschiedene Sinneszellen. Erkläre!", "Fingerkuppe ab 3 mm, Unterarm ab 40 mm: Werte die Zirkelprobe aus."],
	starts: ["In der Haut liegen …", "An der Fingerkuppe …", "Daraus schließe ich …"],
	topic: "Reize und Sinnesorgane",
	note: "Fünf Organe, fünf Reize, *ein* Gehirn!",
};

const reaction: StudioLesson = {
	id: "bg5-reiz-reaktion",
	picture: chain,
	explore: {
		kind: "beats",
		calls: ["zum Auge", "weiterleiten", "ins Gehirn", "Befehl senden", "zugreifen"],
		captions: [
			"Ein Ball fliegt heran. Sein Licht ist der *Reiz*.",
			"Das *Sinnesorgan* nimmt den Reiz auf: das Auge.",
			"Ein *Nerv* leitet die Signale weiter.",
			"Das *Gehirn* verarbeitet: Wohin fliegt der Ball?",
			"Ein *Nerv* bringt den Befehl zum Arm.",
			"Der *Muskel* arbeitet. Die *Reaktion*: gefangen!",
		],
	},
	finalLook: "5",
	hook: "Ein Ball fliegt heran, du fängst ihn. Was passiert *dazwischen* in dir? Geh Schritt für Schritt mit!",
	found: "Vom Reiz zur Reaktion läuft immer *dieselbe Kette* ab.",
	pieces: [
		{
			title: "Die Reiz-Reaktions-Kette",
			text: "So läuft *jede* Reaktion auf einen Reiz ab, die du steuerst:",
			look: "4",
			chips: [
				[c("light", "Reiz"), c("water", "Sinnesorgan"), c("mind", "Nerv")],
				[c("mind", "Gehirn"), c("mind", "Nerv"), c("body", "Muskel"), c("animal", "Reaktion")],
			],
		},
		{
			title: "Immer dieselben Stationen",
			text: "Ball, Ampel oder Essensduft: Die *Stationen* bleiben gleich. Nur das *Sinnesorgan* und die *Muskeln* wechseln.",
			look: "1",
		},
		{
			title: "Jede Station braucht Zeit",
			text: "Das *Gehirn* vergleicht mit Erfahrungen und entscheidet. Darum vergeht zwischen Reiz und Reaktion immer eine kurze *Reaktionszeit*.",
			look: "3",
		},
	],
	rounds: [
		place(
			"steps",
			"Die rote Ampel",
			"Bring die Kette in die richtige *Reihenfolge*.",
			[["1", "zuerst", "light"], ["2", "dann", "water"], ["3", "danach", "mind"], ["4", "zuletzt", "body"]],
			[
				["Rotes Licht trifft das Auge.", "1", "Am Anfang steht der Reiz."],
				["Ein Nerv leitet Signale zum Gehirn.", "2", "Das Auge hat den Reiz schon umgewandelt."],
				["Das Gehirn entscheidet: stehen bleiben!", "3", "Erst müssen die Signale angekommen sein."],
				["Nerven melden es den Muskeln, die Beine bremsen.", "4", "Das ist die Reaktion."],
			],
			"Die Kette läuft, du stehst!",
		),
		spot(
			"Wo ist die Station?",
			"Tippe im Bild auf die richtige Stelle.",
			"0",
			[["ball", 720, 96, "roter Ball", 48], ["auge", 226, 78, "Auge", 30], ["hirn", 210, 26, "Gehirn", 30], ["arm", 350, 200, "Arm", 50]],
			[
				["Von hier kommt der *Reiz*.", "ball", "Was fliegt heran?"],
				["Hier wird der Reiz *aufgenommen*.", "auge", "Womit siehst du den Ball?"],
				["Hier wird *entschieden*.", "hirn", "Es liegt im Schädel."],
				["Hier wird die *Reaktion* ausgeführt.", "arm", "Welche Muskeln greifen zu?"],
			],
			"Alle Stationen gefunden!",
		),
		place(
			"rows",
			"Welches Organ, welcher Reiz?",
			"Womit beginnt die Kette?",
			[["a", "Auge", "light"], ["o", "Ohr", "water"], ["n", "Nase", "animal"], ["h", "Haut", "body"]],
			[
				["Ein Ball fliegt auf dich zu.", "a", "Du siehst ihn kommen."],
				["Jemand ruft deinen Namen.", "o", "Das ist Schall."],
				["Essensduft lockt dich in die Küche.", "n", "Das sind Duftstoffe."],
				["Eine Mücke krabbelt auf dem Arm.", "h", "Du spürst sie."],
			],
			"Nur der Anfang wechselt.",
		),
	],
	tip: "Was kam im Bild nach dem Auge?",
	slips: ["Der Muskel kommt erst fast am Ende.", "Das Gehirn bekommt nur Signale über Nerven."],
	practice: [
		type("t1", "Reiz, Sinnesorgan, Nerv, …: Welche Station *verarbeitet* jetzt?", ["Gehirn", "das Gehirn"], "Das Gehirn verarbeitet und entscheidet.", "Sie liegt im Kopf."),
		choice("c1", "Deine Freundin *ruft* dich, du drehst dich um. Was ist der *Reiz*?", "der Schall ihrer Stimme", [["das Umdrehen", "Das ist die Reaktion."], ["dein Gehirn", "Es verarbeitet den Reiz."]], "Der Schall trifft auf dein Ohr.", "Womit fängt alles an?"),
		choice("c3", "In welcher Station wird mit *Erfahrungen* verglichen?", "im Gehirn", [["im Muskel", "Er führt Befehle aus."], ["im Nerv", "Er leitet nur weiter."]], "„Rot heißt stehen“ weiß dein Gehirn.", "Wo wird entschieden, was du tust?"),
	],
	bonus: [
		choice("c2", "Bei Mia ist der *Sehnerv* unterbrochen. Was geschieht?", "Mia sieht mit diesem Auge nichts.", [["Der Muskel übernimmt das Sehen.", "Muskeln führen nur Bewegungen aus."], ["Der Reiz kommt gar nicht im Auge an.", "Das Licht trifft weiter auf die Netzhaut."]], "Das Auge nimmt den Reiz auf, aber die Signale erreichen das Gehirn nicht. Fehlt eine Station, reißt die Kette.", "Welche Station fällt aus? Was kommt bei den Stationen danach noch an?"),
		tap("ball", "Tim beschreibt, wie er einen Ball fängt.\nWelche *zwei* Sätze sind falsch?", ["Licht vom Ball trifft auf mein Auge.", "Das Auge entscheidet: fangen!", "Nerven leiten den Befehl zu den Armen.", "Dort verkürzt sich die Haut.", "Meine Hände greifen den Ball."], [1, 3], "Entschieden wird im Gehirn, das Auge wandelt nur den Reiz um. Und verkürzen können sich nur Muskeln.", "Prüf bei jedem Satz: Macht dieser Körperteil das wirklich?"),
	],
	jobs: ["Deine Freundin ruft, du drehst dich um. Zeichne die Kette mit Pfeilen!", "Rote Ampel und Essensduft: Vergleiche die zwei Ketten."],
	starts: ["Reiz → …", "Gleich ist …", "Verschieden sind …"],
	topic: "Vom Reiz zur Reaktion",
	note: "Auge, Nerv, Gehirn, Nerv, Muskel: gefangen!",
};

const quick: StudioLesson = {
	id: "bg5-reaktionszeit",
	picture: ruler,
	explore: {
		kind: "slide",
		from: "blitzschnell",
		to: "langsam",
		label: "Reaktion",
		stops: [
			"Nach *5 cm* gefangen: nur etwa 0,1 s. So schnell ist *kaum jemand*!",
			"*10 cm*: etwa 0,14 s. Sehr schnell!",
			"*20 cm*: etwa 0,2 s. Das schaffen viele.",
			"*30 cm*: etwa 0,25 s. Da war jemand *abgelenkt*.",
		],
		goal: 3,
	},
	finalLook: "2",
	hook: "Frau Lechner lässt das Lineal fallen, *ohne Ankündigung*. Wie weit fällt es, bis Malik zugreift?",
	found: "Je *weiter* das Lineal fällt, desto *länger* war die Reaktionszeit.",
	pieces: [
		{
			title: "Reaktionszeit und Reaktionsweg",
			text: "*Reaktionszeit*: die Zeit zwischen Reiz und Reaktion. *Reaktionsweg*: der Weg, den du in dieser Zeit *zurücklegst*, noch *bevor* du bremst.",
			picture: brake,
			look: "v1 k0",
		},
		{
			title: "Fast ein Meter!",
			text: "0,2 s klingen wenig. Mit dem Fahrrad bei *15 km/h* rollst du dabei schon *fast einen Meter* weiter. *Höheres Tempo* macht den Weg länger.",
			look: "2",
		},
		{
			title: "Was dich langsam macht",
			text: "*Alkohol* und andere Suchtmittel bremsen das *Gehirn*. Auch *Müdigkeit* und *Ablenkung*, etwa das Handy, verlängern die Reaktionszeit.",
			picture: brake,
			look: "v0 k1",
		},
	],
	rounds: [
		tune(
			"Schaffst du es vor dem Ball?",
			"Stell die Fahrt ein. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "v", label: "Tempo", stops: ["langsam", "schnell"] }, { id: "k", label: "Blick", stops: ["auf der Straße", "auf dem Handy"] }],
			[1, 1],
			([v, k]) => `${v ? "Schnell" : "Langsam"}, Blick ${k ? "aufs Handy: *langer* Reaktionsweg" : "auf die Straße: *kurzer* Reaktionsweg"}${v && k ? ". *Zu spät!*" : "."}`,
			[
				["Fahr *schnell*, aber mit möglichst *kurzem* Reaktionsweg.", ([v, k]) => v === 1 && k === 0, "Schau dorthin, wo es wichtig ist."],
				["Halte an, so *früh* es geht.", ([v, k]) => v === 0 && k === 0, "Tempo runter und Blick nach vorn."],
				["Zeige: Auch *langsam* verlängert das *Handy* den Weg.", ([v, k]) => v === 0 && k === 1, "Tempo langsam, Blick auf dem Handy."],
			],
			"Blick nach vorn und Tempo runter!",
			{ picture: brake },
		),
		place(
			"boxes",
			"Länger oder kürzer?",
			"Wie wirkt sich das aus?",
			[["l", "macht die Reaktion langsamer", "body"], ["s", "hilft dir, rechtzeitig zu halten", "plant"]],
			[
				["beim Radfahren eine Nachricht lesen", "l", "Der Blick ist nicht auf der Straße."],
				["nach einer zu kurzen Nacht losfahren", "l", "Müdigkeit verlangsamt das Gehirn."],
				["laute Musik im Kopfhörer", "l", "Wichtige Geräusche werden überhört."],
				["Alkohol getrunken haben", "l", "Er stört die Verarbeitung im Gehirn."],
				["aufmerksam sein, beide Hände am Lenker", "s", "So bemerkst du den Reiz sofort."],
				["an unübersichtlichen Stellen langsamer fahren", "s", "Der Reaktionsweg wird kürzer."],
			],
			"Klarer Kopf, kurzer Weg!",
		),
		mark(
			"notes",
			"Was macht Alkohol?",
			"Tippe auf die drei richtigen Wirkungen.",
			[
				["Das Gehirn verarbeitet Reize langsamer.", "Darum dauert die Reaktion länger.", true],
				["Man sieht unscharf.", "Auch die Sinne sind gestört.", true],
				["Man schätzt Gefahren falsch ein.", "Das macht ihn so tückisch.", true],
				["Die Muskeln werden stärker.", "Das Gegenteil von Hilfe: Du wirst unsicher."],
				["Er wirkt nur im Magen.", "Er gelangt mit dem Blut ins Gehirn."],
			],
			"Alkohol und Straße: niemals zusammen.",
		),
	],
	tip: "Wo in der Reizkette stört Alkohol?",
	slips: ["Stärker macht Alkohol niemanden.", "Er gelangt mit dem Blut auch ins Gehirn."],
	practice: [
		choice("c1", "Bei Paul fällt das Lineal *15 cm*, bei Lea *30 cm*. Wer war schneller?", "Paul, denn sein Lineal ist weniger weit gefallen.", [["Lea, denn 30 ist mehr als 15.", "Mehr Weg heißt: später gefangen."], ["Beide gleich schnell.", "Die Fallwege sind verschieden."]], "Kurzer Fallweg, kurze Reaktionszeit.", "Je weiter, desto langsamer."),
		tap("t1", "Was *verlängert* die Reaktionszeit?", ["Müdigkeit", "Ablenkung", "Aufmerksamkeit", "Alkohol"], [0, 1, 3], "Aufmerksam reagierst du am schnellsten.", "Eines hilft dir."),
		type("t2", "Wie heißt der Weg, den du *zwischen Reiz und Reaktion* zurücklegst?", ["Reaktionsweg", "der Reaktionsweg"], "Danach beginnt erst der Bremsweg.", "Der Weg danach heißt Bremsweg. Wie heißt dann der Weg, solange du noch nicht reagiert hast?"),
	],
	bonus: [
		type("phone", "Mit 15 km/h fährt ein Fahrrad in jeder Sekunde etwa 4 m weit.\nAufmerksam bremst Paul nach 1 Sekunde, mit Blick aufs Handy erst nach 3 Sekunden.\nUm wie viele Meter wird sein Reaktionsweg länger?", ["8", "8 m", "8 Meter", "um 8 m", "um 8 Meter", "acht"], "Aufmerksam sind es 4 m, mit dem Handy 3 · 4 m = 12 m. Paul fährt also 8 m weiter, bevor er überhaupt bremst.", "Rechne beide Wege aus. Wie groß ist der Unterschied?"),
		choice("asked", "Lea macht den Linealtest. So weit fällt das Lineal:\n1. Versuch: 28 cm\n2. Versuch: 22 cm\n3. Versuch: 19 cm\n4. Versuch: 18 cm\n5. Versuch: 27 cm\nBeim 5. Versuch hat Tim sie etwas gefragt. Was sagt der letzte Wert?", "Die Frage hat Lea abgelenkt.", [["Das Lineal ist schneller gefallen.", "Ein Lineal fällt jedes Mal gleich schnell."], ["Lea hat durch das Üben nachgelassen.", "Bis zum 4. Versuch wurde sie immer besser."], ["Lea hat schneller reagiert als vorher.", "Je weiter das Lineal fällt, desto länger war die Reaktionszeit."]], "Mit Übung reagierte Lea schneller. Abgelenkt bemerkte sie das Fallen erst spät, so wie jemand am Handy im Verkehr.", "Wurde Leas Reaktionszeit beim letzten Mal länger oder kürzer? Was war anders?"),
	],
	jobs: ["Paul 15 cm, Lea 30 cm: Wer hat schneller reagiert? Begründe.", "„Ein Bier, und ich fahre sicher Rad.“ Antworte mit Argumenten aus der Biologie!"],
	starts: ["Schneller war …, denn …", "Alkohol verlangsamt …", "Im Straßenverkehr …"],
	topic: "Das fallende Lineal",
	note: "Handy weg: Das spart viele Meter!",
};

const protect: StudioLesson = {
	id: "bg5-sinne-schuetzen",
	picture: loud,
	explore: {
		kind: "slide",
		from: "leise",
		to: "laut",
		label: "Lautstärke",
		stops: [
			"*30 dB*: so leise wie ein ruhiges Zimmer.",
			"*60 dB*: so laut wie ein Fernseher. Kein Problem.",
			"*85 dB*: Ab hier kann das Gehör *Schaden nehmen*!",
			"*100 dB*: Disko! Feine Härchen *knicken ab* und wachsen nicht nach.",
		],
		goal: 3,
	},
	finalLook: "0",
	hook: "Malik dreht die Musik auf. Was geschieht mit den *Sinneszellen* in seinem Ohr? Schieb den Regler!",
	found: "Zu laut ist *für immer*: Zerstörte *Hörsinneszellen* wachsen nicht nach.",
	pieces: [
		{
			title: "Ab 85 Dezibel wird es gefährlich",
			text: "Lautstärke misst man in *Dezibel (dB)*. Ab etwa *85 dB* kann Lärm dem Gehör schaden, umso eher, *je länger* er dauert.",
			look: "2",
		},
		{
			title: "Ohren schützen",
			text: "Kopfhörer *leiser* stellen, *Abstand* zu Lautsprechern halten, *Gehörschutz* tragen, *Ruhepausen* machen.",
			look: "1",
		},
		{
			title: "Unsichtbar: UV-Strahlung",
			text: "Sie kann *Haut und Augen* verbrennen. Schütze dich: *Sonnenbrille mit UV-Schutz*, Schatten, Kleidung, Hut, Sonnencreme. Schau *nie* direkt in die Sonne!",
			picture: snow,
			look: "b2 h1",
		},
	],
	rounds: [
		tune(
			"Ein Tag im Schnee",
			"Rüste Mia aus. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "b", label: "Brille", stops: ["keine", "dunkel, ohne UV-Schutz", "mit UV-Schutz"] }, { id: "h", label: "Mütze und Sonnencreme", stops: ["nein", "ja"] }],
			[0, 0],
			([b, h]) => `${["Ohne Brille trifft UV-Strahlung das *Auge*", "Dunkles Glas: Die *Pupille wird weit*, UV kommt trotzdem durch", "Das Glas hält *UV-Strahlung* ab"][b]}. Haut ${h ? "*geschützt*" : "*ungeschützt*"}.`,
			[
				["Schütze *zuerst nur die Haut*.", ([b, h]) => b === 0 && h === 1, "Mütze und Creme ja, Brille noch nicht."],
				["Zeige die *schlechteste Brille* für die Augen.", ([b]) => b === 1, "Welche macht die Pupille weit und hält UV nicht ab?"],
				["Schütze jetzt *Augen und Haut*.", ([b, h]) => b === 2 && h === 1, "Die Brille braucht UV-Schutz, und die Haut auch."],
			],
			"Mia ist rundum geschützt!",
			{ picture: snow },
		),
		place(
			"boxes",
			"Was wird geschützt?",
			"Ordne die Maßnahmen.",
			[["o", "das Gehör", "water"], ["a", "die Augen", "light"], ["h", "die Haut", "body"]],
			[
				["Ohrstöpsel beim Konzert", "o", "Sie dämpfen den Schall."],
				["Kopfhörer leiser stellen", "o", "Weniger Dezibel direkt am Ohr."],
				["Brille mit UV-Schutz beim Skifahren", "a", "Schnee wirft viel Strahlung zurück."],
				["nie direkt in die Sonne schauen", "a", "Das helle Licht schadet der Netzhaut."],
				["mittags im Schatten bleiben", "h", "Mittags ist die UV-Strahlung am stärksten."],
				["Sonnencreme im Freibad", "h", "Sie beugt Sonnenbrand vor."],
			],
			"Gut geschützt durch den Tag!",
		),
		place(
			"steps",
			"Von leise nach laut",
			"Ordne nach der *Lautstärke*.",
			[["1", "etwa 30 dB", "plant"], ["2", "etwa 60 dB", "water"], ["3", "ab etwa 85 dB", "light"], ["4", "etwa 100 dB", "body"]],
			[
				["ein ruhiges Zimmer", "1", "Hier ist es am leisesten."],
				["ein Fernseher", "2", "Lauter als ein stilles Zimmer, aber harmlos."],
				["Grenze: Das Gehör kann Schaden nehmen.", "3", "Das war die rote Linie im Bild."],
				["eine Diskothek", "4", "Hier brauchst du Gehörschutz."],
			],
			"Jetzt kennst du die Skala!",
		),
	],
	tip: "Wo lag im Bild die rote Linie?",
	slips: ["So leise ist ein ruhiges Zimmer.", "So laut wird es nicht einmal am Flughafen."],
	practice: [
		tap("t1", "Was schützt dein *Gehör*?", ["Ohrstöpsel", "Ruhepausen", "Sonnenbrille", "Abstand zum Lautsprecher"], [0, 1, 3], "Die Brille schützt die Augen.", "Eines gehört zu den Augen."),
		type("t2", "In welcher Einheit misst man die *Lautstärke*?", ["Dezibel", "dB", "in Dezibel"], "Ein Fernseher bringt es auf etwa 60 dB.", "Abgekürzt: dB."),
		tap("t3", "Wo ist die *UV-Strahlung* besonders stark?", ["im Schnee", "im Gebirge", "abends im Zimmer", "am Wasser"], [0, 1, 3], "Schnee und Wasser werfen Licht zurück.", "Wo ist die Luft dünn? Wo wird viel Licht zurückgeworfen?"),
	],
	bonus: [
		type("band", "Faustregel: Bei 85 dB kann Lärm nach etwa acht Stunden am Tag schaden. Mit je 3 dB mehr halbiert sich diese Zeit.\nEine Band spielt mit 94 dB.\nNach wie vielen Minuten kann das schaden?", ["60", "60 Minuten", "60 min", "1 Stunde", "eine Stunde", "sechzig"], "88 dB: 4 Stunden, 91 dB: 2 Stunden, 94 dB: 1 Stunde, also 60 Minuten. Ein bisschen lauter heißt: viel kürzer.", "Geh in Schritten von 3 dB von 85 bis 94 und halbiere jedes Mal."),
		choice("chin", "Beim Skifahren bekommt Tim einen Sonnenbrand unter dem Kinn. Dort scheint die Sonne nie direkt hin.\nWie kommt das?", "Der Schnee wirft UV-Strahlung nach oben.", [["Die Kälte verbrennt die Haut.", "Kälte kann die Haut schädigen, aber ein Sonnenbrand kommt von UV-Strahlung."], ["Unter dem Kinn ist die Haut am wärmsten.", "Die Wärme der Haut macht keinen Sonnenbrand."], ["Die Sonne steht im Winter besonders tief.", "Auch die tiefe Sonne scheint nicht von unten."]], "Die Strahlung trifft auf den Schnee und kommt von unten zurück. Deshalb gehört Sonnencreme auch unter das Kinn.", "Von welcher Seite muss die Strahlung kommen? Was liegt dort?"),
	],
	jobs: ["Warum schadet lange laute Musik im Kopfhörer? Nenne zwei Schutzmaßnahmen.", "Billige dunkle Brillen ohne UV-Schutz für den Skiurlaub: Bewerte!"],
	starts: ["Lärm zerstört …", "Schützen kann man sich, indem …", "Dunkle Gläser …"],
	topic: "Ohren und Augen schützen",
	note: "85 dB merken und Pausen machen!",
};

export const SENSES = [organs, reaction, quick, protect];
