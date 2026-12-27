// Lernbereich 8: famous persons, what they could do and how they are remembered.
import { ageing, chapel, fame, helpers, imageMaker, march, monument, punt, reign, successors, twoViews } from "../scenes/lives";
import type { Control, StudioLesson } from "../types";
import { choice, mark, place, talk, tap, tune, type } from "./make";

const DRESS: Control = { id: "k", label: "Kleidung", stops: ["langes Kleid", "Königsschurz"] };
const BEARD: Control = { id: "b", label: "Bart", stops: ["ohne", "mit Königsbart"] };
const HEAD: Control = { id: "t", label: "Kopf", stops: ["Haare", "Königstuch"] };
const hatshepsut: StudioLesson = {
	id: "g6-hatschepsut",
	picture: reign,
	explore: {
		kind: "finds",
		spots: [
			{ id: "bart", x: 420, y: 232, r: 44, label: "blauer Bart am Kinn", ask: "Der blaue Bart:", answer: "Ein künstlicher *Königsbart*, Zeichen jedes Pharaos. Ihn trägt eine Frau: *Hatschepsut*!" },
			{ id: "helfer", x: 552, y: 262, r: 56, w: 50, label: "Mann mit Liste", ask: "Der Mann mit der Liste:", answer: "Hohe *Beamte und Priester* halfen ihr. Allein hätte sie nicht regieren können." },
			{ id: "schiff", x: 150, y: 300, r: 58, w: 108, label: "Schiff mit kleinen Bäumen", ask: "Die Bäume auf dem Schiff:", answer: "Myrrhenbäume aus dem fernen Land *Punt*. Auch Weihrauch und Gold sind an Bord." },
			{ id: "tempel", x: 296, y: 180, r: 46, w: 60, label: "Gebäude mit Terrassen", ask: "Das große Gebäude:", answer: "Ihr Tempel in *Deir el-Bahari*. Bilder darin zeigen ihre Erfolge." },
			{ id: "mauer", x: 706, y: 268, r: 66, label: "zerkratzte Stelle an der Mauer", ask: "Die zerkratzte Mauer:", answer: "Hier war ihr *Bild*. Lange nach ihrem Tod hat man es *ausgehackt*." },
		],
	},
	finalLook: "0 tempel schiff bart helfer mauer",
	hook: "Dieser *Pharao* hat ein Geheimnis. Findest du alle fünf Spuren?",
	found: "Rund zwanzig Jahre lang regierte eine *Frau* Ägypten als *Pharao*.",
	pieces: [
		{
			title: "Von der Witwe zum Pharao",
			text: "Hatschepsut war *Tochter* eines Pharaos und Witwe von *Thutmosis II.* Ihr *Stiefsohn* war noch ein Kind. Erst regierte sie für ihn, dann ließ sie sich selbst krönen.",
			picture: helpers,
			look: "0",
		},
		{
			title: "Ihre Leistungen",
			text: "Sie herrschte etwa von *1479 bis 1458 v. Chr.* Sie ließ den Tempel in *Deir el-Bahari* bauen und schickte Schiffe nach *Punt*.",
			picture: punt,
			look: "0",
		},
		{
			title: "Warum der Bart?",
			text: "Ein Pharao galt als *Mann*. Darum zeigte sie sich oft mit Bart und männlichem Körper. Lange nach ihrem Tod entfernte man viele Bilder. Warum, ist *umstritten*.",
			picture: imageMaker,
			look: "k1 b1 t1",
		},
	],
	rounds: [
		tune(
			"In der Werkstatt",
			"Hatschepsut wurde sehr *verschieden* dargestellt. Stell die Statue ein.",
			[DRESS, BEARD, HEAD],
			[0, 1, 0],
			([k, b, t]) => `Die Statue trägt ${["ein *langes Kleid*", "den *Königsschurz*"][k]}, ${["*keinen Bart*", "den *Königsbart*"][b]} und ${["*langes Haar*", "das *Königstuch*"][t]}.`,
			[
				["Die *Königin* an der Seite ihres Mannes, ohne Zeichen eines Pharaos.", ([k, b, t]) => k === 0 && b === 0 && t === 0, "Bart, Tuch und Schurz gehören zum Pharao."],
				["Ein frühes Bild: Kleid einer Frau ohne Bart, aber schon das *Tuch* des Königs.", ([k, b, t]) => k === 0 && b === 0 && t === 1, "Nur ein einziges Königszeichen ist schon da."],
				["Der *Pharao*, wie ihn in Ägypten jeder erwartet.", ([k, b, t]) => k === 1 && b === 1 && t === 1, "Jetzt müssen alle drei Königszeichen her."],
			],
			"Mit jedem Zeichen wurde sie mehr zum Pharao!",
			{ picture: imageMaker, look: ([k, b, t]) => `k${k} b${b} t${t}` },
		),
		place(
			"boxes",
			"Möglichkeiten und Grenzen",
			"Was half ihr, was stand ihr im Weg?",
			[["m", "machte es möglich", "land"], ["g", "setzte ihr Grenzen", "fire"], ["d", "so zeigte sie sich", "sun"]],
			[
				["Sie ist Tochter eines Pharaos.", "m", "Die Herkunft gab ihr einen Anspruch auf den Thron."],
				["Hohe Beamte und Priester stehen auf ihrer Seite.", "m", "Ohne Helfer kann niemand regieren."],
				["Ein Pharao soll ein Mann sein.", "g", "Das erwarteten die Menschen damals."],
				["Der Thron ist für den Stiefsohn vorgesehen.", "g", "Eigentlich sollte er herrschen."],
				["Statuen zeigen sie mit Königsbart.", "d", "Es geht um ihr Bild in der Öffentlichkeit."],
				["Ihr Tempel erzählt von der Fahrt nach Punt.", "d", "Bauten verkünden Erfolge."],
			],
			"Viel erreicht, trotz fester Rollen!",
		),
		place(
			"boxes",
			"Sicher oder vermutet?",
			"Warum fehlen heute so viele ihrer Bilder?",
			[["s", "sicher belegt", "earth"], ["v", "nur vermutet", "water"]],
			[
				["Ihr Name wurde an vielen Wänden ausgehackt.", "s", "Die Spuren sieht man heute noch."],
				["Das geschah erst lange nach ihrem Tod.", "s", "Forschende können die Spuren zeitlich einordnen."],
				["Thutmosis III. wollte seinem Sohn den Thron sichern.", "v", "Über seine Gründe schrieb er nichts auf."],
				["Eine Frau als Pharao passte vielen nicht.", "v", "Das ist eine mögliche Erklärung."],
				["Er war sein Leben lang wütend auf sie.", "v", "Gefühle lassen sich an Mauern nicht ablesen."],
			],
			"So arbeiten Forschende: Spur und Deutung trennen!",
		),
	],
	tip: "Such im ersten Bild noch einmal die fünf Spuren.",
	practice: [
		type("t1", "Hatschepsut herrschte etwa von 1479 bis 1458 v. Chr. Wie viele *Jahre* sind das?", ["21", "21 Jahre", "einundzwanzig"], "1479 − 1458 = 21. Erst regierte sie für ihren Stiefsohn, dann als Pharao.", "Zieh die kleinere Zahl von der größeren ab."),
		choice("c1", "Warum regierte sie zuerst *für ihren Stiefsohn*?", "Er war noch ein Kind.", [["Er war auf der Fahrt nach Punt.", "Diese Fahrt fand erst unter ihrer Herrschaft statt."], ["Er wollte kein Pharao werden.", "Nach ihrem Tod herrschte er noch viele Jahre."]], "Thutmosis III. war beim Tod seines Vaters noch klein. Später wurde er selbst ein mächtiger Pharao.", "Schau dir seine Größe im Bild an."),
		tap("t2", "Was brachten die Schiffe aus *Punt* mit?", ["Weihrauch", "Kartoffeln", "Myrrhenbäume", "Gold"], [0, 2, 3], "Kartoffeln kamen erst vor rund 500 Jahren aus Amerika.", "Eines der vier wuchs damals nur in Amerika."),
	],
	bonus: [
		choice("b1", "Auf einer Statue trägt Hatschepsut den *Königsbart*.\nDie Inschrift daneben nennt sie „*Tochter* des Sonnengottes“.\nWas zeigt das?", "Sie verbarg nicht, dass sie eine Frau war.", [["Der Steinmetz hat sich verschrieben.", "Solche weiblichen Titel gibt es auf vielen ihrer Statuen."], ["Niemand in Ägypten kannte die Wahrheit.", "Wer die Inschrift las, wusste Bescheid."], ["Die Statue zeigt ihre Tochter.", "Titel und Name gehören zum Pharao selbst."]], "Der Bart war ein Zeichen des Amtes, keine Verkleidung. Bild und Text zusammen verraten mehr als das Bild allein.", "Vergleiche, was das Bild und was der Text sagt."),
		tap("b2", "Hätte Hatschepsut auch als *Bauerntochter* Pharao werden können?\nWelche *zwei* Tatsachen sprechen dagegen?", ["Nur die Königsfamilie hatte Anspruch auf den Thron.", "Ihr Tempel steht noch heute.", "Beamte folgten ihr, weil sie schon Königin war.", "In Punt wuchsen Myrrhenbäume."], [0, 2], "Auch bei großen Persönlichkeiten zählen Herkunft und Helfer. Niemand macht Geschichte ganz allein.", "Was brachte sie durch ihre Familie mit?"),
	],
	jobs: ["Stelle Hatschepsut vor: Herkunft, Herrschaft, Leistungen.", "Welche Möglichkeiten und Grenzen hatte sie als Frau?"],
	starts: ["Hatschepsut war …", "Ihr half, dass …", "Schwierig war, dass …"],
	topic: "Eine Frau als Pharao",
	note: "Hatschepsut, Pharao mit Königsbart.",
};

const alexander: StudioLesson = {
	id: "g6-alexander",
	picture: march,
	explore: {
		kind: "beats",
		calls: ["Schlacht bei Issos", "Das Perserreich fällt", "Weiter nach Osten", "Zurück nach Babylon"],
		captions: [
			"336 v. Chr. wird *Alexander* mit zwanzig Jahren König von *Makedonien*. 334 zieht er gegen das Perserreich.",
			"333 besiegt er den Perserkönig bei *Issos*. Bald darauf gründet er in Ägypten die Stadt *Alexandria*.",
			"331 siegt er bei *Gaugamela*, 330 steht er in *Persepolis*. Das Perserreich ist besiegt.",
			"326 am *Indus*: Seine erschöpften Soldaten wollen *nicht mehr weiter*. Er muss umkehren.",
			"323 stirbt er in *Babylon*, mit nur 32 Jahren.",
		],
	},
	finalLook: "4",
	hook: "Mit zwanzig ist er *König*, mit dreißig herrscht er über ein Weltreich. Zieh mit!",
	found: "In elf Jahren eroberte *Alexander* ein Reich von Griechenland bis zum *Indus*.",
	pieces: [
		{
			title: "Städte und Kultur",
			text: "Viele neue Städte hießen *Alexandria*. Die in Ägypten wurde ein Zentrum von *Handel und Wissenschaft*. Griechische Sprache und Kultur mischten sich mit fremden. Das nennt man *Hellenismus*.",
			look: "staedte",
		},
		{
			title: "Groß für wen?",
			text: "Griechen bewunderten ihn. Doch er ließ *Theben* zerstören, *Persepolis* ging in Flammen auf, und viele Menschen starben. In persischen Überlieferungen ist er oft ein *Zerstörer*.",
			picture: twoViews,
			look: "0",
		},
		{
			title: "Das Reich zerbricht",
			text: "Es gab *keinen erwachsenen Erben*. Alexanders Feldherren, die *Diadochen*, kämpften um die Macht und teilten das Reich in mehrere Königreiche, zum Beispiel Ägypten.",
			picture: successors,
			look: "0",
		},
	],
	rounds: [
		place(
			"steps",
			"Dreizehn Jahre König",
			"Leg jedes Ereignis zu seinem Jahr.",
			[["s1", "336 v. Chr.", "earth"], ["s2", "333 v. Chr.", "fire"], ["s3", "331 v. Chr.", "sun"], ["s4", "326 v. Chr.", "water"], ["s5", "323 v. Chr.", "law"]],
			[
				["Alexander wird König von Makedonien.", "s1", "Damit beginnt seine Herrschaft."],
				["Er siegt bei Issos.", "s2", "Das war seine erste Schlacht gegen den Perserkönig selbst."],
				["Er gründet Alexandria in Ägypten.", "s3", "Nach Ägypten kam er erst nach dem Sieg bei Issos."],
				["Am Indus kehrt das Heer um.", "s4", "So weit im Osten war er erst spät."],
				["Er stirbt in Babylon.", "s5", "Damit endet seine Herrschaft."],
			],
			"Dreizehn Jahre, die viel verändert haben!",
		),
		place(
			"boxes",
			"Wer könnte so urteilen?",
			"Die Sätze sind erfunden. Ordne sie einer *Sicht* zu.",
			[["g", "ein Makedone damals", "water"], ["p", "eine Perserin damals", "fire"], ["h", "ein Urteil von heute", "law"]],
			[
				["Unser König hat das mächtigste Reich der Welt besiegt!", "g", "Hier ist jemand stolz auf den Sieg."],
				["Er hat uns Beute, Land und Ruhm gebracht.", "g", "Wer bekam die Beute?"],
				["Sie haben unsere Königsstadt niedergebrannt.", "p", "Gemeint ist Persepolis."],
				["Jetzt herrschen Fremde in unseren Städten.", "p", "Hier spricht jemand aus dem besiegten Land."],
				["Seine Feldzüge waren kühn, kosteten aber sehr viele Leben.", "h", "Dieser Satz nennt beide Seiten."],
				["Der Beiname „der Große“ zeigt nur eine Sicht.", "h", "Hier denkt jemand über den Namen nach."],
			],
			"Es kommt darauf an, wer urteilt!",
		),
		talk(
			"Am Ende der Kräfte",
			"Das Gespräch ist erfunden. Erkläre Alexander, *warum* sein Heer umkehren will.",
			"alexander",
			"levent",
			[
				["Warum bleiben meine Soldaten stehen? Dort drüben liegt Indien!", [["Sie marschieren seit acht Jahren und wollen nach Hause.", "", true], ["Sie haben ihre Schwerter vergessen.", "Es geht nicht um die Waffen."], ["Sie wollen lieber nach Rom.", "Rom spielte für sie noch keine Rolle."]]],
				["Aber ich bin unbesiegt! Reicht das nicht?", [["Nein. Auch ein großer Feldherr braucht Menschen, die ihm folgen.", "", true], ["Doch, du kannst allein weiterkämpfen.", "Ein Einzelner erobert kein Land."], ["Ja, Könige brauchen kein Heer.", "Womit hast du denn gesiegt?"]]],
				["Gut, kehren wir um. Und was wird aus meinem Reich?", [["Du musst klären, wer nach dir herrscht. Sonst gibt es Streit.", "", true], ["Es hält von allein zusammen.", "Es ist riesig und erst wenige Jahre alt."], ["Das regeln die Perser schon.", "Ihr König ist besiegt."]]],
			],
			"Darum kümmere ich mich später … in Babylon.",
			"Dazu kam es nicht mehr. Ein Einzelner hält kein Weltreich zusammen.",
		),
	],
	tip: "Klick den Zug auf der Karte noch einmal durch.",
	practice: [
		type("t1", "In welchem Jahr *v. Chr.* starb Alexander in Babylon?", ["323", "323 v. Chr."], "Er wurde nur 32 Jahre alt.", "Das Jahr steht am Ende von „Verstehen“."),
		choice("c1", "Was bedeutet *Hellenismus*?", "Griechische Kultur mischt sich mit anderen Kulturen.", [["Alexander verbietet in seinem Reich alle fremden Bräuche.", "Er übernahm sogar selbst persische Bräuche."], ["Die Perser erobern Griechenland.", "Es war umgekehrt."]], "Hellenen ist der Name, den die Griechen sich selbst gaben.", "In dem Wort steckt Hellas, das ist Griechenland."),
		tap("t2", "Was gehört zu *Alexander*?", ["Sieg über das Perserreich", "Bau der Pyramiden", "neue Städte wie Alexandria", "Umkehr am Indus"], [0, 2, 3], "Die Pyramiden waren damals schon über 2000 Jahre alt.", "Eines der vier ist viel älter."),
	],
	bonus: [
		choice("b1", "In Ägypten ließ sich Alexander als *Pharao* darstellen.\nIn Persien trug er *persische Kleidung*.\nWas wollte er damit vermutlich erreichen?", "Die Menschen sollten ihn als ihren Herrscher annehmen.", [["Er wollte nicht erkannt werden.", "Seine Bilder waren überall zu sehen."], ["Er schämte sich für Makedonien.", "Er blieb König der Makedonen."], ["Die Griechen sollten ihn für seine schönen Kleider loben.", "Viele Makedonen ärgerten sich darüber."]], "Auch Hatschepsut und Augustus nutzten Zeichen, die die Menschen schon kannten. Herrschaft braucht Zustimmung.", "Für wen waren diese Bilder und Kleider gedacht?"),
		tap("b2", "In einem Buch steht: „Alexander war der größte Held aller Zeiten.“\nWelche *zwei* Angaben fehlen für ein *faires* Urteil?", ["wie viele Menschen in seinen Kriegen starben", "wie sein Pferd hieß", "wie die Besiegten über ihn dachten", "wer sein Lehrer war"], [0, 2], "Pferd und Lehrer sind spannend, helfen aber nicht beim Urteil. Sein Pferd hieß Bukephalos, sein Lehrer war Aristoteles.", "Wer kommt in dem Satz nicht zu Wort?"),
	],
	jobs: ["Nenne drei Leistungen Alexanders. Warum zerfiel sein Reich?", "Verdient er den Beinamen „der Große“?"],
	starts: ["Alexander eroberte …", "Aus Sicht der Besiegten …", "Nach seinem Tod …"],
	topic: "Alexander: groß für wen?",
	note: "Alexanders Zug von Makedonien bis zum Indus.",
};

const PERSON: Control = { id: "p", label: "Herrscher", stops: ["Augustus", "Karl der Große"] };
const TRACE: Control = { id: "m", label: "Spur", stops: ["Münze", "Bauwerk", "heute"] };
const TRACES = [
	["Sein *Kopf* ist auf Münzen im ganzen Reich. So kennt ihn jeder.", "Der *Friedensaltar* in Rom feiert den Frieden unter seiner Herrschaft.", "Die Stadt *Augsburg* und der Monat *August* tragen seinen Namen."],
	["Karl zeigt sich mit *Lorbeerkranz*, wie ein römischer Kaiser.", "Die *Pfalzkapelle* in Aachen: Karl ließ sie prächtig bauen.", "Aachen verleiht den *Karlspreis* an Menschen, die sich um Europa verdient machen."],
];
const statesmen: StudioLesson = {
	id: "g6-staatsmaenner",
	picture: fame,
	explore: {
		kind: "tune",
		controls: [PERSON, TRACE],
		start: [0, 0],
		look: ([p, m]) => `p${p} m${m}`,
		read: ([p, m]) => TRACES[p][m],
		goal: ([p, m]) => p === 1 && m === 2,
	},
	finalLook: "p1 m2",
	hook: "Zwei Kaiser wollten nie vergessen werden. Welche Spur von *Karl* gibt es *heute*?",
	found: "Herrscher sorgten mit *Münzen und Bauten* für ihr Bild. Wir erinnern uns bis heute.",
	pieces: [
		{
			title: "Für immer jung",
			text: "Statuen zeigen Augustus *immer jung* und stark, auch als er alt war. Er starb mit 75 Jahren. Solche Bilder zeigen, wie ein Herrscher *gesehen werden wollte*. Dazu passt sein *Tatenbericht*.",
			picture: ageing,
			look: "0",
		},
		{
			title: "Karl knüpft an Rom an",
			text: "Für seine Kapelle in *Aachen* ließ Karl Säulen aus *Italien* holen. Sein Vertrauter *Einhard* beschrieb ihn als gerecht, fromm und tapfer. Das ist *Lob*, kein neutraler Bericht.",
			picture: chapel,
			look: "0",
		},
		{
			title: "Ein Denkmal, zwei Meinungen",
			text: "Manche nennen Karl „*Vater Europas*“. Den *Sachsen* brachte er Krieg und *Zwangstaufe*. Auch *Caesar* wird bewundert, doch sein Krieg in Gallien kostete sehr viele Menschen das Leben.",
			picture: monument,
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Eigenlob, Erinnerung, Kritik",
			"Ordne zu.",
			[["s", "Selbstdarstellung", "sun"], ["e", "Erinnerung heute", "water"], ["k", "kritische Sicht", "fire"]],
			[
				["Auf Münzen steht der Ehrenname Augustus.", "s", "Wer ließ die Münzen prägen?"],
				["Säulen aus Italien schmücken Karls Kapelle.", "s", "Karl wollte zeigen: Ich bin wie ein römischer Kaiser."],
				["Aachen verleiht den Karlspreis.", "e", "Das geschieht in unserer Zeit."],
				["Eine bayerische Stadt heißt Augsburg.", "e", "Der Name lebt bis heute weiter."],
				["Sächsische Familien verlieren im Krieg ihre Angehörigen.", "k", "Hier geht es um die, die leiden mussten."],
				["Caesars Krieg tötet sehr viele Menschen in Gallien.", "k", "Dieser Satz blickt auf die Opfer."],
			],
			"Drei Blicke auf große Namen!",
		),
		mark(
			"notes",
			"Lob oder Bericht?",
			"So ähnlich könnte ein *Vertrauter* über seinen Kaiser schreiben. Welche *drei* Sätze sind *Lob*?",
			[
				["Niemand war so gerecht wie er.", "So ein Vergleich lässt sich nicht nachprüfen.", true],
				["Er starb im Januar 814 in Aachen.", "Das ist eine Angabe, die man prüfen kann."],
				["Er ertrug jedes Unglück mit größter Tapferkeit.", "Hier wird ein Mensch bewundert.", true],
				["Er ließ in Aachen eine Kapelle bauen.", "Die Kapelle steht noch, das ist nachprüfbar."],
				["Alle Völker liebten ihn.", "Die Sachsen sahen das anders.", true],
				["Der Papst krönte ihn in Rom.", "Das berichten mehrere Quellen."],
			],
			"Du liest Quellen mit wachem Blick!",
		),
		talk(
			"Vater Europas?",
			"Das Gespräch ist erfunden. Finde ein *abgewogenes* Urteil.",
			"pupil",
			"levent",
			[
				["Unsere Schule soll Karlsschule heißen. Karl war doch der Vater Europas!", [["Sein Reich verband viele Länder. Aber es gibt auch eine andere Seite.", "", true], ["Stimmt, er war in allem ein Vorbild.", "Und die Kriege gegen die Sachsen?"], ["Nein, er hat gar nichts geleistet.", "Er förderte Schulen, Schrift und Kirche."]]],
				["Welche andere Seite?", [["Er führte lange Krieg gegen die Sachsen und zwang sie zur Taufe.", "", true], ["Er konnte nicht reiten.", "Darum geht es nicht, und es stimmt auch nicht."], ["Er war kein Kaiser.", "Im Jahr 800 wurde er gekrönt."]]],
				["Und was machen wir jetzt mit dem Namen?", [["Wir zeigen beides, zum Beispiel auf einer Tafel am Eingang.", "", true], ["Wir reden nicht über die Kriege.", "Dann fehlt die Hälfte der Geschichte."], ["Wir lassen das Los entscheiden.", "Ein Urteil braucht Gründe."]]],
			],
			"Eine Tafel mit beiden Seiten. Das schlage ich vor!",
			"Erinnern heißt auch nachfragen!",
		),
	],
	tip: "Such die Spuren im ersten Bild noch einmal ab.",
	practice: [
		type("t1", "Welche *bayerische Stadt* trägt den Namen des Augustus?", ["Augsburg"], "Die Römer nannten sie Augusta Vindelicum.", "Sie liegt am Lech."),
		choice("c1", "Wie lobte *Einhard* seinen Kaiser Karl?", "Er beschrieb ihn als gerecht, fromm und tapfer.", [["Er baute ihm in Rom einen großen Altar des Friedens.", "Der Friedensaltar gehört zu Augustus."], ["Er nannte eine Stadt nach ihm.", "Einhard schrieb ein Buch."]], "Einhard war Karls Vertrauter. Darum prüfen wir sein Lob besonders genau.", "Einhard schrieb Karls Leben auf."),
		tap("t2", "Womit warb *Augustus* für sich?", ["Münzen mit seinem Kopf", "Kleinbuchstaben", "Statuen, die ihn jung zeigen", "öffentlicher Tatenbericht"], [0, 2, 3], "Aus der Schrift der Zeit Karls entstanden unsere Kleinbuchstaben.", "Eines der vier gehört zu Karl."),
	],
	bonus: [
		choice("b1", "Eine Politikerin zeigt im Internet nur Fotos, auf denen sie *jung und sportlich* aussieht.\nWomit kannst du das am besten vergleichen?", "mit den Statuen des Augustus", [["mit dem Karlspreis in Aachen", "Den Preis vergibt eine Stadt heute an andere."], ["mit den Klagen der Sachsen", "Dort sprechen Menschen, die unter Karl litten."], ["mit dem Ortsschild von Augsburg", "Das Schild erinnert nur an einen Namen."]], "Beide wählen aus, was die anderen sehen sollen. Deine Frage bleibt dieselbe: Was fehlt auf dem Bild?", "Wer bestimmt in beiden Fällen, was man sieht?"),
		tap("b2", "Eine Stadt will einen Platz nach *Caesar* benennen.\nWelche *zwei* Gründe sollte sie gut abwägen?", ["Er veränderte die Geschichte Europas.", "Sein Name ist kurz.", "Sein Krieg in Gallien kostete sehr viele Menschen das Leben.", "Es gibt schon einen Monat Juli."], [0, 2], "Ein Straßenname ehrt einen Menschen. Darum streiten Städte manchmal darüber, ob ein alter Name noch passt.", "Such einen Grund dafür und einen dagegen."),
	],
	jobs: ["Erkläre an zwei Beispielen, wie sich Augustus oder Karl darstellte.", "„Karl war der Vater Europas.“ Beurteile aus zwei Blickwinkeln."],
	starts: ["Auf Münzen …", "Heute erinnert …", "Aus Sicht der Sachsen …"],
	topic: "Wie Herrscher berühmt bleiben",
	note: "Der Karlspreis erinnert heute an Karl.",
};

export const LIVES: StudioLesson[] = [hatshepsut, alexander, statesmen];
