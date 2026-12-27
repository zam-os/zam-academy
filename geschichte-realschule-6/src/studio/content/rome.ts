// Lernbereich 5: Rome, from the village to the empire and what is left of it.
import {
	border, classroom, diaspora, facade, faith, familia, homes, languages, legend, limesMap, realm, republic, signs, streetRules, synagogue, tenement, titusArch, traces, trial, turning, values, words,
} from "../scenes/rome";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, place, spot, talk, tap, tune, type } from "./make";

const YEAR: Control = { id: "m", label: "Karte aus dem Jahr", stops: ["753 v. Chr.", "270 v. Chr.", "146 v. Chr.", "14 n. Chr.", "117 n. Chr."] };
const beginnings: StudioLesson = {
	id: "g6-rom-anfaenge",
	picture: realm,
	explore: {
		kind: "slide",
		from: "Dorf",
		to: "Weltreich",
		label: "Zeit von 753 v. Chr. bis 117 n. Chr.",
		stops: [
			"*753 v. Chr.*, so erzählt die Sage, entsteht Rom: ein Dorf am Fluss Tiber.",
			"Durch Kriege und Bündnisse beherrscht Rom jetzt fast ganz *Italien*.",
			"*Karthago* ist zerstört. Rom beherrscht das westliche Mittelmeer und Griechenland.",
			"Als Kaiser *Augustus* stirbt, reicht das Reich bis an Rhein und Donau.",
			"Unter Kaiser *Trajan* ist das Reich so groß wie nie, von Britannien bis Mesopotamien.",
		],
		goal: 4,
	},
	finalLook: "4",
	hook: "Ein *Dorf* am Tiber wird zum Weltreich! Schieb die Zeit nach vorn und sieh zu.",
	found: "Rom wuchs über *Jahrhunderte*: erst Italien, dann das ganze Mittelmeer.",
	pieces: [
		{
			title: "Die Sage von der Wölfin",
			text: "Die Zwillinge *Romulus und Remus* wurden ausgesetzt, eine *Wölfin* säugte sie. Später gründete Romulus Rom und erschlug seinen Bruder. Diese *Sage* zeigt, wie sich die Römer selbst sahen.",
			picture: legend,
			look: "sage",
		},
		{
			title: "Was sagen die Funde?",
			text: "Das Jahr *753 v. Chr.* haben römische Gelehrte erst viel später *errechnet*. Auf dem Hügel Palatin fand man Reste von Hütten. Sie sind sogar *älter*.",
			picture: legend,
			look: "fund",
		},
		{
			title: "Vom König zu den Provinzen",
			text: "Um *509 v. Chr.* vertrieben die Römer ihren letzten König. Eroberte Gebiete wurden *Provinzen*. Das Mittelmeer nannten die Römer bald „*unser Meer*“.",
			look: "raender",
		},
	],
	rounds: [
		tune(
			"Fragen an die Karte",
			"Orange ist das Gebiet Roms. Such zu jeder Frage die *passende Karte*.",
			[YEAR],
			[0],
			([m]) => `Diese Karte zeigt das Jahr *${YEAR.stops[m]}*`.replace(/\.\*$/, ".*"),
			[
				["Welcher Zeitpunkt? Rom beherrscht *nur Italien*.", ([m]) => m === 1, "Nur der Stiefel darf gefärbt sein."],
				["Was ist neu? *Griechenland* gehört zum ersten Mal dazu.", ([m]) => m === 2, "Griechenland liegt rechts neben Italien."],
				["Was liegt außerhalb? *Britannien* gehört noch nicht dazu, Ägypten schon.", ([m]) => m === 3, "Ägypten liegt unten rechts, Britannien oben links."],
				["Wann ist das Reich *am größten*?", ([m]) => m === 4, "Vergleiche alle Karten miteinander."],
			],
			"Zeitpunkt, Neues, Außerhalb: So liest du jede Geschichtskarte!",
			{ picture: realm, look: ([m]) => String(m) },
		),
		place(
			"boxes",
			"Sage oder Wissenschaft?",
			"Woher wissen wir das?",
			[["s", "erzählt die Sage", "fire"], ["f", "zeigen Funde und Forschung", "earth"]],
			[
				["Eine Wölfin säugt zwei Kinder.", "s", "Das ist eine Erzählung mit einer Botschaft."],
				["Die Zwillinge sind Söhne des Kriegsgottes Mars.", "s", "So machten sich die Römer zu Nachkommen eines Gottes."],
				["Romulus erschlägt Remus im Streit.", "s", "Auch das gehört zur Erzählung."],
				["Auf dem Palatin standen schon früh Hütten.", "f", "Spuren der Hütten hat man ausgegraben."],
				["Das Jahr 753 wurde später ausgerechnet.", "f", "Das weiß man von römischen Gelehrten."],
			],
			"Die Sage sagt wenig über 753, aber viel über die Römer!",
		),
		place(
			"steps",
			"Rom wächst",
			"Ordne von früh nach spät.",
			[["s1", "zuerst", "earth"], ["s2", "dann", "law"], ["s3", "danach", "land"], ["s4", "später", "fire"], ["s5", "zuletzt", "sun"]],
			[
				["753 v. Chr.: Gründung nach der Sage", "s1", "Bei v. Chr. ist die größte Zahl am ältesten."],
				["509 v. Chr.: Der letzte König wird vertrieben.", "s2", "Danach ist Rom eine Republik."],
				["218 v. Chr.: Hannibal zieht mit Elefanten über die Alpen.", "s3", "Er kämpfte für Karthago gegen Rom."],
				["146 v. Chr.: Karthago wird zerstört.", "s4", "Das war nach Hannibals Zug."],
				["117 n. Chr.: Das Reich ist am größten.", "s5", "Das ist das einzige Jahr nach Christi Geburt."],
			],
			"Fast 900 Jahre auf einen Blick!",
		),
	],
	tip: "Schau dir das Ende von „Verstehen“ noch einmal an.",
	practice: [
		type("t1", "In welchem Jahr *v. Chr.* wurde Rom nach der Sage gegründet?", ["753", "753 v. Chr."], "Der Merkvers heißt: Sieben, fünf, drei, Rom schlüpft aus dem Ei.", "Das Jahr beginnt mit einer 7 und endet mit einer 3."),
		choice("c1", "Woher wissen wir, dass auf dem Hügel *Palatin* schon früh Menschen wohnten?", "von Resten alter Hütten", [["aus der Sage von der Wölfin", "Eine Sage ist kein Beleg dafür, wer wo wohnte."], ["aus einem Brief, den Romulus schrieb", "Von Romulus gibt es keinen Brief. Er gehört zur Sage."]], "Die Hütten sind sogar älter als das Jahr, das die Sage nennt.", "Wer findet Spuren im Boden?"),
		tap("t2", "Welche Gebiete gehörten *117 n. Chr.* zum Reich?", ["Britannien", "Griechenland", "Schweden", "Ägypten"], [0, 1, 3], "Der Norden Europas blieb außerhalb.", "Eines der vier liegt weit nördlich der Grenze."),
	],
	bonus: [
		type("b1", "753 v. Chr. soll Rom gegründet worden sein.\n117 n. Chr. war das Reich am größten.\nWie viele Jahre liegen ungefähr dazwischen?", ["870", "869", "870 Jahre", "869 Jahre"], "753 + 117 = 870. Du gehst zuerst bis zu Christi Geburt und dann weiter. Ganz genau sind es 869 Jahre, weil es kein Jahr null gibt.", "Zeichne eine Zeitleiste: links v. Chr., rechts n. Chr."),
		choice("b2", "Auf einer Münze um 269 v. Chr. prägten die Römer die Wölfin mit den Zwillingen.\nWas beweist die Münze?", "Damals kannten die Römer die Sage.", [["Die Wölfin hat wirklich gelebt.", "Eine Münze zeigt, woran Menschen glaubten, nicht, was geschah."], ["Rom wurde 269 v. Chr. gegründet.", "Die Münze entstand Jahrhunderte nach der Gründung."], ["Romulus ließ die Münze prägen.", "Vergleiche das Jahr der Münze mit dem Jahr der Sage."]], "Eine Quelle beweist immer etwas über ihre eigene Zeit. Die Münze zeigt: Die Sage war damals bekannt und wichtig genug für das Geld.", "Aus welcher Zeit stammt die Quelle?"),
	],
	jobs: ["Erzähle die Sage. Warum ist sie keine Quelle für 753?", "Beschreibe, wie Rom von 270 v. Chr. bis 117 n. Chr. wuchs."],
	starts: ["Die Sage erzählt …", "Die Funde zeigen …", "Um 270 v. Chr. beherrschte Rom …"],
	topic: "Von der Wölfin zum Weltreich",
	note: "Das Römische Reich im Jahr 117 n. Chr.",
};

const res: StudioLesson = {
	id: "g6-republik",
	picture: republic,
	explore: {
		kind: "choose",
		options: [
			{ text: "zwei Konsuln", say: "Sie führen Heer und Regierung, aber nur *ein Jahr*. Und sie sind *zu zweit*: Jeder kann den anderen bremsen." },
			{ text: "Senat", say: "Frühere Beamte, *ein Leben lang* dabei. Der Senat lenkt Geld und Außenpolitik. Er ist am *mächtigsten*." },
			{ text: "Volksversammlung", say: "Bürger *wählen* die Beamten und stimmen über *Gesetze* ab. Die Stimmen der Reichen zählen mehr." },
			{ text: "Volkstribun", say: "Er schützt die einfachen Bürger. Mit *Veto*, ich verbiete, stoppt er Entscheidungen." },
			{ text: "Diktator", say: "Nur im *Notfall* herrscht einer allein, und das höchstens *sechs Monate*." },
		],
	},
	finalLook: "0",
	hook: "Nie wieder ein *König*! Wer hat jetzt das Sagen? Tipp alle fünf an.",
	found: "In der *Republik* ist die Macht *verteilt*. Keiner soll allein bestimmen.",
	pieces: [
		{
			title: "Zwei Regeln gegen Könige",
			text: "*Res publica* heißt öffentliche Sache. Alle hohen Ämter galten nur *ein Jahr* und hatten *mindestens zwei* Inhaber. So kontrollierten sie sich gegenseitig.",
			look: "1",
			chips: [[c("sun", "nur ein Jahr"), c("plain", "+"), c("people", "mindestens zwei"), c("plain", "→"), c("law", "kein König")]],
		},
		{
			title: "Patrizier und Plebejer",
			text: "*Patrizier* waren alte, reiche Familien. Die meisten Bürger waren *Plebejer*: Bauern, Handwerker, Händler. Sie erkämpften sich *Volkstribunen* und um 450 v. Chr. aufgeschriebene Gesetze, die *zwölf Tafeln*.",
			look: "4",
		},
		{
			title: "Gehört der Staat wirklich allen?",
			text: "Verteilt hieß nicht *gleich* verteilt: Der *Senat* und die reichen Familien hatten das größte Gewicht. *Frauen und Sklaven* durften weder wählen noch ein Amt haben.",
			look: "2",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wer macht was?",
			"Ordne die Aufgaben zu.",
			[["s", "Senat", "earth"], ["k", "Konsuln", "water"], ["v", "Volksversammlung", "land"], ["t", "Volkstribun", "fire"]],
			[
				["berät über Krieg, Frieden und Geld", "s", "Diesen Rat bilden frühere Beamte."],
				["besteht aus Mitgliedern auf Lebenszeit", "s", "Alle anderen hatten ihr Amt nur ein Jahr."],
				["führen für ein Jahr das Heer", "k", "Sie stehen zu zweit an der Spitze."],
				["wählt die Beamten", "v", "Hier stimmen die Bürger ab."],
				["ruft „Veto!“ und schützt die Plebejer", "t", "Er ist der Beschützer der einfachen Bürger."],
			],
			"Du kennst dich in Rom aus!",
		),
		mark(
			"notes",
			"Regeln gegen einen neuen König",
			"Welche *drei* Regeln galten wirklich?",
			[
				["Jedes hohe Amt dauert nur ein Jahr.", "So blieb niemand lange an der Macht.", true],
				["Jedes hohe Amt haben mindestens zwei Männer.", "Einer konnte den anderen bremsen.", true],
				["Ein Diktator herrscht höchstens sechs Monate.", "Nach dem Notfall war Schluss.", true],
				["Der älteste Sohn erbt das Amt.", "So wäre es bei Königen. In Rom wurde gewählt."],
				["Alle Ämter werden ausgelost.", "Das kennst du aus Athen, nicht aus Rom."],
				["Der Senat wird jedes Jahr aufgelöst.", "Senatoren blieben ein Leben lang im Senat."],
			],
			"Rom hatte aus der Königszeit gelernt!",
		),
		talk(
			"Ein Plebejer beschwert sich",
			"Das Gespräch ist erfunden. Wäge ab: *Hat er recht?*",
			"plebeian",
			"frida",
			[
				["Dieser Staat gehört doch nur den Senatoren!", [["Sie haben am meisten Einfluss. Aber ihr habt auch Rechte erkämpft.", "", true], ["Nein, alle sind völlig gleich.", "Die Stimmen der Reichen zählten mehr."], ["Ja, ihr habt gar keine Rechte.", "Doch, zum Beispiel wählt ihr Volkstribunen."]]],
				["Welche Rechte denn?", [["Ihr habt Volkstribunen, und die Gesetze stehen auf zwölf Tafeln.", "", true], ["Ihr dürft jederzeit König werden.", "Könige wollte in Rom niemand mehr."], ["Ihr bestimmt allein über die Staatskasse.", "Über das Geld bestimmte der Senat."]]],
				["Und warum sind aufgeschriebene Gesetze gut?", [["Jeder kann sich darauf berufen. Kein Richter kann sie einfach ändern.", "", true], ["Weil Stein schön aussieht.", "Es geht um Sicherheit vor Willkür."], ["Weil nur Reiche sie kennen dürfen.", "Im Gegenteil: Sie hingen öffentlich aus."]]],
			],
			"Stimmt. Wir haben etwas erreicht, aber noch nicht genug.",
			"Ein abgewogenes Urteil: beide Seiten gehört!",
		),
	],
	tip: "Sieh dir den passenden Platz im Bild noch einmal an.",
	practice: [
		tap("c1", "Was *erkämpften* sich die Plebejer?", ["Volkstribunen", "eine eigene Königin", "aufgeschriebene Gesetze", "ein Ende des Senats"], [0, 2], "Volkstribunen schützten sie, und in den zwölf Tafeln stand das Recht für alle fest. Den Senat gab es weiter.", "Einen König wollte in Rom niemand mehr."),
		type("t1", "Mit welchem Wort stoppte ein *Volkstribun* eine Entscheidung?", ["Veto", "Veto!", "ein Veto"], "Veto ist Latein und heißt: Ich verbiete.", "Das Wort benutzen wir noch heute: ein … einlegen."),
		type("t2", "Wie viele *Monate* durfte ein Diktator höchstens herrschen?", ["6", "sechs", "6 Monate", "sechs Monate"], "Danach musste er die Macht zurückgeben.", "Es ist ein halbes Jahr."),
	],
	bonus: [
		choice("b1", "Zwei Konsuln führen Rom.\nDer eine will Krieg, der andere sagt Nein.\nWas ist der *Vorteil* dieser Regel, was der *Nachteil*?", "Keiner kann allein entscheiden, aber es kann lange dauern.", [["Es geht immer schnell, aber es ist teuer.", "Streit macht Entscheidungen nicht schneller."], ["Der Stärkere gewinnt, und das ist gerecht.", "Beide Konsuln hatten gleich viel Macht."], ["Das Volk entscheidet allein, aber der Senat wird dafür aufgelöst.", "Der Senat blieb bestehen."]], "Kontrolle kostet Zeit. Für Notfälle gab es darum den Diktator: schnelle Entscheidungen, aber nur kurz.", "Was passiert, wenn sich beide nicht einigen?"),
		tap("b2", "Heute gibt es in Deutschland Regeln, die an Rom erinnern.\nWelche *zwei* sollen ebenfalls verhindern, dass einer zu mächtig wird?", ["Wahlen in festen Abständen", "Schulpflicht", "Gerichte, die die Regierung kontrollieren", "Tempolimit in Orten"], [0, 2], "Macht auf Zeit und gegenseitige Kontrolle: Diese beiden Ideen kennst du aus der Republik.", "Such nach Macht auf Zeit und nach Kontrolle."),
	],
	jobs: ["Wie verhinderten die Römer einen neuen König?", "„Die Republik gehört nur den Senatoren.“ Hat der Plebejer recht?"],
	starts: ["Jedes Amt galt …", "Die Plebejer hatten …", "Trotzdem hatte der Senat …"],
	topic: "Senat, Konsuln und Volk",
	note: "Verteilte Macht: So funktionierte die Republik.",
};

const RULER: Control = { id: "w", label: "Herrscher", stops: ["Caesar", "Augustus"] };
const VIEW: Control = { id: "v", label: "Vorhang", stops: ["zu", "offen"] };
const RULERS = [
	["*Caesar* zeigt allen, dass er allein herrscht: Diktator auf *Lebenszeit*.", "Hinter Caesar stehen Soldaten. Aber das versteckt er auch gar nicht."],
	["*Augustus* steht zwischen den Senatoren, als wäre er einer von ihnen.", "Hinter dem Vorhang: *Legionen und Geld*. Darauf stützt sich seine Macht."],
];
const caesar: StudioLesson = {
	id: "g6-caesar-augustus",
	picture: turning,
	explore: {
		kind: "beats",
		calls: ["Er soll sein Heer entlassen", "Caesar siegt", "Der 15. März", "Augustus macht es anders"],
		captions: [
			"*Caesar* erobert Gallien, das heutige Frankreich. Seine Soldaten folgen ihm, nicht dem Senat.",
			"Statt das Heer zu entlassen, überschreitet er den Fluss *Rubikon*. Jetzt ist *Bürgerkrieg*.",
			"44 v. Chr. ist er *Diktator auf Lebenszeit*. Viele Senatoren sind entsetzt.",
			"Am 15. März 44 v. Chr. ermorden ihn Senatoren. Sie wollen die *Republik* retten. Vergeblich!",
			"27 v. Chr. gibt Caesars Erbe die Macht scheinbar zurück. Er heißt nun *Augustus*, der Erhabene.",
		],
	},
	finalLook: "4",
	hook: "Ein Fluss, ein Mord und ein Kaiser, der sich nicht so nennt. So *endet die Republik*.",
	found: "Aus der Republik wurde ein *Kaiserreich*. Augustus herrschte allein, sagte es aber nicht.",
	pieces: [
		{
			title: "Erster Bürger",
			text: "Augustus nannte sich *Princeps*, erster Bürger. Senat und Konsuln blieben. Doch er befehligte die meisten *Legionen*. Diese Herrschaft hinter republikanischer *Fassade* heißt *Prinzipat*.",
			picture: facade,
			look: "w1 v1",
		},
		{
			title: "Friede und Bauten",
			text: "Nach langen Bürgerkriegen brachte Augustus *Frieden* im Inneren. Er ließ Straßen, Tempel und Wasserleitungen bauen. Um *Christi Geburt* lebten die Menschen im *Zeitalter des Augustus*.",
			look: "4",
		},
		{
			title: "Aus einem Namen wird ein Titel",
			text: "Spätere Herrscher nannten sich alle *Caesar*. Daraus wurde unser Wort *Kaiser*. Auch die Monate *Juli* (Julius Caesar) und *August* erinnern an die beiden.",
			look: "2",
		},
	],
	rounds: [
		tune(
			"Vor und hinter dem Vorhang",
			"Links siehst du den Auftritt, hinter dem Vorhang die Macht.",
			[RULER, VIEW],
			[0, 1],
			([w, v]) => RULERS[w][v],
			[
				["Zeig, was die Römer von *Augustus* sehen sollten.", ([w, v]) => w === 1 && v === 0, "Er wollte wie ein Bürger unter Bürgern wirken. Was verbarg er?"],
				["Zeig, worauf sich *Augustus* wirklich stützte.", ([w, v]) => w === 1 && v === 1, "Zieh den Vorhang auf!"],
				["Zeig, wer *offen* allein herrschte.", ([w]) => w === 0, "Er saß im Senat auf einem goldenen Sessel."],
			],
			"Fassade durchschaut!",
			{ picture: facade, look: ([w, v]) => `w${w} v${v}` },
		),
		place(
			"boxes",
			"Prüfe die Quelle",
			"Augustus schreibt: „Ich übertraf alle *an Ansehen*, an *Amtsgewalt* aber besaß ich nicht mehr als die anderen, die mit mir ein Amt innehatten.“",
			[["q", "steht in der Quelle", "earth"], ["a", "zeigen andere Belege", "law"], ["n", "folgt daraus nicht", "fire"]],
			[
				["Augustus hatte das höchste Ansehen.", "q", "Lies den ersten Teil des Satzes."],
				["Er hatte nicht mehr Amtsgewalt als seine Kollegen.", "q", "Das behauptet er im zweiten Teil."],
				["Er befehligte die meisten Legionen.", "a", "Von Legionen steht im Satz nichts."],
				["Senat und Konsuln gab es weiter.", "a", "Das wissen wir aus vielen anderen Quellen."],
				["Alle Römer fanden ihn bescheiden.", "n", "Was andere dachten, verrät der Satz nicht."],
			],
			"Gut geprüft: Er lässt das Wichtigste weg!",
		),
		place(
			"steps",
			"Von der Republik zum Kaiser",
			"Ordne das 1. Jahrhundert v. Chr.",
			[["s1", "zuerst", "earth"], ["s2", "dann", "water"], ["s3", "danach", "fire"], ["s4", "später", "plain"], ["s5", "zuletzt", "law"]],
			[
				["Caesar erobert Gallien.", "s1", "Damit gewann er Ruhm und ein treues Heer."],
				["Er überschreitet den Rubikon.", "s2", "Damit begann der Bürgerkrieg."],
				["Er wird Diktator auf Lebenszeit.", "s3", "Erst musste er den Bürgerkrieg gewinnen."],
				["Senatoren ermorden ihn.", "s4", "Sie fürchteten seine Alleinherrschaft."],
				["Augustus wird Princeps.", "s5", "Das war 27 v. Chr., 17 Jahre nach dem Mord."],
			],
			"Das Ende der Republik in fünf Schritten!",
		),
	],
	tip: "Denk an den Vorhang: Was zeigte er, was nicht?",
	practice: [
		choice("c1", "Warum *ermordeten* Senatoren Caesar?", "Sie wollten die Republik retten.", [["Er hatte den Krieg in Gallien verloren.", "Er hatte Gallien erobert. Das machte ihn mächtig."], ["Er wollte alle Legionen für immer entlassen.", "Im Gegenteil: Auf sein Heer stützte er sich."]], "Caesar war Diktator auf Lebenszeit. Doch nach dem Mord kam neuer Bürgerkrieg, keine Republik.", "Ein Diktator durfte eigentlich nur ein halbes Jahr herrschen."),
		type("t1", "Welches deutsche Wort entstand aus dem Namen *Caesar*?", ["Kaiser", "der Kaiser"], "Die Römer sprachen Caesar ungefähr wie Kaisar aus.", "Sprich das C wie ein K."),
		tap("t2", "Was gehört zu *Augustus*?", ["27 v. Chr.", "Überschreiten des Rubikon", "neue Tempel und Straßen", "Frieden nach den Bürgerkriegen"], [0, 2, 3], "Den Rubikon überschritt Caesar.", "Eine Karte gehört zu Caesar."),
	],
	bonus: [
		tap("b1", "Augustus schreibt: „Ich besaß nicht mehr Amtsgewalt als die anderen, die mit mir ein Amt innehatten.“\nWelche *zwei* Fragen musst du an diese Quelle stellen?", ["Wer schreibt das, und mit welcher Absicht?", "Wie viel kostete der Stein?", "Was verschweigt er?", "War das Wetter gut?"], [0, 2], "Er schreibt über sich selbst und will gut dastehen. Das Heer und das Geld erwähnt er in diesem Satz nicht.", "Der Verfasser schreibt über sich selbst."),
		choice("b2", "Die Mörder Caesars riefen, sie hätten die Freiheit gerettet.\n17 Jahre später herrschte Augustus allein.\nWas zeigt das?", "Ein Mord ändert nicht die Ursachen der Krise.", [["Die Mörder hatten Erfolg.", "Blieb die Republik denn bestehen?"], ["Augustus war einer der Mörder.", "Er war Caesars Adoptivsohn und Erbe."], ["Danach wählten die Römer wieder einen König wie früher.", "Einen König gab es nicht mehr."]], "Die Feldherren hatten noch immer eigene Heere, und viele Menschen wünschten sich vor allem Frieden. Darum half der Mord der Republik nicht.", "Warum war einer mit einem eigenen Heer so mächtig?"),
	],
	jobs: ["Caesar und Augustus: Worin unterschied sich ihr Auftreten?", "Prüfe die Aussage des Augustus."],
	starts: ["Caesar zeigte offen …", "Augustus dagegen …", "In Wirklichkeit …"],
	topic: "Vom Rubikon zum ersten Bürger",
	note: "Augustus zwischen Senatoren: ein Bürger wie alle?",
};

const HOUSE: Control = { id: "h", label: "Mietshäuser", stops: ["bis 20 m", "so hoch wie möglich"] };
const CART: Control = { id: "k", label: "Lastkarren", stops: ["auch am Tag", "nur nachts"] };
const city: StudioLesson = {
	id: "g6-stadt-rom",
	picture: tenement,
	explore: {
		kind: "finds",
		spots: [
			{ id: "dach", x: 160, y: 104, r: 52, w: 110, label: "Menschen unter dem Dach", ask: "Oben unter dem Dach:", answer: "enge Kammern, *ohne Wasser und Toilette*. Billig, aber gefährlich." },
			{ id: "feuer", x: 350, y: 108, r: 44, label: "Flammen im obersten Stock", ask: "Die Flammen oben:", answer: "Gekocht wird auf *offenem Feuer*. Häuser brennen oft oder stürzen ein." },
			{ id: "laden", x: 230, y: 334, r: 52, w: 120, label: "Raum im Erdgeschoss mit Broten", ask: "Ganz unten:", answer: "*Läden und Werkstätten*. Solche Mietshäuser heißen *Insulae*." },
			{ id: "karren", x: 584, y: 338, r: 60, w: 96, label: "Wagen auf der Straße", ask: "Der Wagen in der Nacht:", answer: "Lastkarren dürfen *tagsüber* nicht in die Stadt. Dafür rumpeln sie *nachts*." },
			{ id: "brunnen", x: 724, y: 318, r: 56, label: "Becken mit fließendem Wasser", ask: "Das Becken am Rand:", answer: "Wasser holt man am *öffentlichen Brunnen*. *Aquädukte* bringen es aus den Bergen." },
		],
	},
	finalLook: "0 dach feuer laden karren brunnen",
	hook: "Mitternacht in *Rom*, und niemand kann schlafen! Schau dich im Mietshaus um.",
	found: "Rom war die größte Stadt ihrer Zeit: eng, laut und voller *Gefahren*.",
	pieces: [
		{
			title: "Eine Million Menschen",
			text: "So viele lebten nach Schätzungen um *Christi Geburt* in Rom. Reiche hatten Häuser mit *Innenhof*. Die meisten wohnten in *Insulae*, mehrstöckigen Mietshäusern.",
			look: "0 dach laden",
		},
		{
			title: "Rom sucht Lösungen",
			text: "*Augustus* begrenzte die Höhe der Häuser und gründete eine *Feuerwehr*. Ein großer Kanal, die *Cloaca Maxima*, leitete Schmutzwasser in den Tiber. Arme Bürger bekamen *Getreide* geschenkt.",
			picture: streetRules,
			look: "h0 k1",
		},
		{
			title: "Und in München?",
			text: "Knappe Wohnungen, Verkehr, Müll, schlechte *Luft*: Große Städte kennen das bis heute. Aber wir haben Wasser in *jeder Wohnung*, Kläranlagen und Gesetze zum Schutz der Mieter.",
			look: "0 karren brunnen",
		},
	],
	rounds: [
		tune(
			"Du regierst Rom",
			"Stell die Regeln ein und sieh, was geschieht.",
			[HOUSE, CART],
			[1, 0],
			([h, k]) => `${h ? "Die hohen Häuser bekommen *Risse*, Feuer erreicht man kaum." : "Die Häuser stehen *sicherer*."} ${k ? "Am Tag ist Platz für *Fußgänger*, nachts wird es laut." : "Karren *verstopfen* die Gassen."}`,
			[
				["Es sollen weniger Häuser *einstürzen*.", ([h]) => h === 0, "Welche Häuser bekommen Risse?"],
				["Fußgänger sollen am Tag *durchkommen*.", ([, k]) => k === 1, "Was verstopft die Gasse?"],
				["Zeig beide Regeln, die es in Rom *wirklich* gab.", ([h, k]) => h === 0 && k === 1, "Augustus begrenzte die Höhe. Und wann durften die Karren fahren?"],
			],
			"Gelöst! Nur schlafen kann jetzt keiner mehr.",
			{ picture: streetRules, look: ([h, k]) => `h${h} k${k}` },
		),
		place(
			"rows",
			"Problem und Antwort",
			"Was half wogegen?",
			[["s1", "Wasser fehlt", "water"], ["s2", "Brände", "fire"], ["s3", "Einstürze", "earth"], ["s4", "Gedränge am Tag", "people"], ["s5", "Hunger", "land"]],
			[
				["Aquädukte und Brunnen", "s1", "Sie bringen etwas aus den Bergen in die Stadt."],
				["Feuerwehr des Augustus", "s2", "Sie rückte mit Eimern und Haken aus."],
				["Höchsthöhe für Häuser", "s3", "Je höher, desto wackliger."],
				["Fahrverbot für Lastkarren", "s4", "Danach war in den Gassen mehr Platz."],
				["kostenloses Getreide", "s5", "Der Staat verteilte es an arme Bürger."],
			],
			"Fünf Probleme, fünf Antworten!",
		),
		place(
			"boxes",
			"Rom und München",
			"Vergleiche die Großstädte.",
			[["r", "nur im alten Rom", "earth"], ["m", "nur in München heute", "water"], ["b", "in beiden", "people"]],
			[
				["Man holt Wasser am Brunnen, weil es in der Wohnung keins gibt.", "r", "Heute kommt es aus dem Hahn."],
				["Der Abfall landet einfach auf der Straße.", "r", "Heute gibt es eine Müllabfuhr."],
				["Kläranlagen reinigen das Schmutzwasser.", "m", "In Rom floss es ungereinigt in den Fluss."],
				["Abgase von Autos verschmutzen die Luft.", "m", "In Rom war es der Rauch von Herden und Werkstätten."],
				["Wohnungen sind knapp und teuer.", "b", "Dieses Problem kennen beide Städte."],
			],
			"Ähnliche Probleme, bessere Mittel!",
		),
	],
	tip: "Denk an die Menschen, die du im Mietshaus entdeckt hast.",
	practice: [
		choice("c1", "Wie kam *sauberes Wasser* in die Stadt?", "über Aquädukte zu den Brunnen", [["mit Lastkarren aus dem Tiber", "In den Tiber floss das Schmutzwasser."], ["durch einen Wasserhahn in jeder Wohnung", "In den Mietshäusern gab es meist kein Wasser."]], "Die Aquädukte brachten es aus den Bergen. Die meisten holten es dann am Brunnen.", "Denk an die langen Brücken mit Bögen."),
		type("t1", "Wie hießen die mehrstöckigen *Mietshäuser*? (Mehrzahl)", ["Insulae", "die Insulae", "Insula"], "Insula heißt eigentlich Insel.", "Das Wort beginnt mit Ins…"),
		tap("t2", "Welche *Gefahren* drohten in den oberen Stockwerken?", ["Brände", "Überschwemmung", "Einsturz", "zu viel Platz"], [0, 2], "Darum waren diese Wohnungen am billigsten.", "Augustus erließ gegen beide Gefahren Regeln."),
	],
	bonus: [
		type("b1", "Beispiel: Ein Mietshaus darf höchstens 20 Meter hoch sein.\nDas Erdgeschoss mit dem Laden ist 4 Meter hoch, jedes weitere Stockwerk 3 Meter.\nWie viele *weitere* Stockwerke sind höchstens erlaubt?", ["5", "fünf", "5 Stockwerke"], "20 − 4 = 16. Fünf Stockwerke brauchen 5 · 3 = 15 Meter, das passt. Ein sechstes wäre zu hoch.", "Zieh zuerst das Erdgeschoss ab."),
		choice("b2", "Der Dichter Juvenal schreibt spöttisch:\nIn Rom sterbe man an Schlafmangel, schlafen könnten dort nur die Reichen.\nWas verrät dir das über die Stadt?", "Wie ruhig man lebte, hing vom Geld ab.", [["In Rom starben jede Nacht Tausende.", "Ein Spötter übertreibt. Was meint er eigentlich?"], ["Reiche arbeiteten nachts.", "Er sagt, dass sie schlafen konnten."], ["In Rom war es nachts still.", "Dann würde sich niemand über Schlafmangel beklagen."]], "Spott übertreibt, hat aber einen wahren Kern: Reiche wohnten hinter dicken Mauern und Höfen, Arme über der Gasse.", "Wer wohnte an der Straße, wer hinter einem Innenhof?"),
	],
	jobs: ["Wie wohnte man in einer Insula? Nenne zwei Gefahren.", "Vergleiche Rom mit einer Großstadt von heute."],
	starts: ["Unten im Haus …", "Gefährlich war …", "Heute dagegen …"],
	topic: "Leben im Mietshaus",
	note: "Mitternacht in Rom: eng, laut und gefährlich.",
};

const family: StudioLesson = {
	id: "g6-familie",
	picture: familia,
	explore: {
		kind: "choose",
		options: [
			{ text: "der Vater", say: "Er ist der *pater familias*. Er bestimmt über alle: Heirat, Geld und *Strafen*, solange er lebt." },
			{ text: "die Mutter", say: "Die *matrona* leitet den Haushalt und ist angesehen. Politische Rechte hat sie *keine*." },
			{ text: "der erwachsene Sohn", say: "Er hat schon ein Amt und trotzdem *nichts Eigenes*: Alles gehört seinem Vater." },
			{ text: "die Tochter", say: "Wen sie *heiratet*, vereinbaren die Väter. Oft ist sie dann noch sehr jung." },
			{ text: "der Sklave", say: "Auch er gehört zur *familia*. Er ist unfrei und kann verkauft werden." },
		],
	},
	finalLook: "0",
	hook: "Fünf Menschen, *eine* Familie. Wer darf hier was? Tipp jeden an.",
	found: "Zur *familia* gehörten alle im Haus. Der *pater familias* hatte die Macht.",
	pieces: [
		{
			title: "Drei wichtige Werte",
			text: "*Pietas:* Pflichtgefühl gegenüber Göttern, Familie und Staat. *Fides:* Treue zum gegebenen Wort. *Virtus:* Tüchtigkeit und Tapferkeit. Vorbild waren die *Vorfahren*.",
			picture: values,
		},
		{
			title: "Mehr Freiheit als in Athen",
			text: "Römische Frauen durften mit zum *Gastmahl* und in die Stadt. Vor dem Gesetz standen sie aber meist unter der *Aufsicht* eines Mannes.",
			look: "2",
		},
		{
			title: "Familie heute",
			text: "Heute sind Männer und Frauen *gleichberechtigt*, Kinder haben *eigene Rechte*. Gewalt in der Erziehung ist *verboten*. Und Familien sind vielfältig: mit einem Elternteil, zwei Müttern, zwei Vätern …",
			picture: homes,
		},
	],
	rounds: [
		place(
			"boxes",
			"Welcher Wert ist das?",
			"Ordne die Beispiele zu.",
			[["p", "Pietas: Pflichtgefühl", "sun"], ["f", "Fides: Treue", "water"], ["v", "Virtus: Tapferkeit", "fire"]],
			[
				["Ein Sohn opfert am Hausaltar den Ahnen.", "p", "Es geht um die Pflicht gegenüber Göttern und Vorfahren."],
				["Eine Tochter pflegt ihren alten Vater.", "p", "Fürsorge für die Familie war Pflicht."],
				["Ein Kaufmann hält sein Versprechen, obwohl es ihn Geld kostet.", "f", "Er steht zu seinem Wort."],
				["Ein Freund hilft vor Gericht, wie er es zugesagt hat.", "f", "Auch hier zählt das gegebene Wort."],
				["Ein Soldat hält im Kampf mutig seinen Platz.", "v", "Hier zeigt sich Tapferkeit."],
			],
			"Verlässlich sein, das zählt bis heute!",
		),
		talk(
			"Ein Beamter ohne Taschengeld",
			"Das Gespräch ist erfunden. Der Sohn ist *35* und hat ein hohes Amt.",
			"consul",
			"levent",
			[
				["Ich habe ein Landgut gekauft. Es gehört mir!", [["Eigentlich gehört es deinem Vater, solange er lebt.", "", true], ["Glückwunsch, dann gehört es dir.", "Auch erwachsene Söhne besaßen nichts Eigenes."], ["Es gehört dem Senat.", "Der Senat kümmerte sich um den Staat."]]],
				["Aber ich bin doch 35!", [["Das Alter ist egal. Entscheidend ist, dass dein Vater lebt.", "", true], ["Ab 18 darfst du alles.", "Volljährig mit 18, das gilt heute in Deutschland."], ["Dann bist du noch zu jung.", "Auch mit 50 wäre es nicht anders."]]],
				["Und wie ist das bei euch?", [["Mit 18 entscheiden wir selbst, Männer und Frauen gleich.", "", true], ["Genauso, der Vater bestimmt immer.", "Heute haben Eltern gleiche Rechte, und Erwachsene entscheiden selbst."], ["Bei uns entscheidet der Bürgermeister.", "Der hat mit deinem Besitz nichts zu tun."]]],
			],
			"Mit 18? Ich werde blass vor Neid!",
			"Die Macht des Vaters endete erst mit seinem Tod.",
		),
		place(
			"boxes",
			"Damals und heute",
			"Was gilt wann?",
			[["d", "im alten Rom", "earth"], ["h", "heute in Deutschland", "water"], ["b", "damals und heute", "people"]],
			[
				["Der Vater darf seine Kinder schlagen.", "d", "Heute ist Gewalt in der Erziehung verboten."],
				["Die Väter vereinbaren die Hochzeit.", "d", "Heute wählt man selbst."],
				["Beide Eltern entscheiden gemeinsam.", "h", "In Rom entschied der pater familias."],
				["Zwei Frauen können heiraten.", "h", "Das ist in Deutschland seit 2017 möglich."],
				["Man hält in der Familie zusammen.", "b", "Zusammenhalt war damals wichtig und ist es heute."],
			],
			"Werte bleiben, Rechte ändern sich!",
		),
	],
	tip: "Wer stand im Bild in der Mitte?",
	practice: [
		choice("c1", "Was durften Frauen in *Rom*, was in Athen nicht üblich war?", "mit zum Gastmahl gehen", [["den Senat wählen", "Politische Rechte hatten auch Römerinnen nicht."], ["ein hohes Amt im Staat übernehmen", "Alle Ämter hatten Männer."]], "Die matrona war angesehen und ging auch in die Stadt. Mitbestimmen durfte sie nicht.", "Es geht um einen Abend mit Gästen."),
		type("t1", "Welcher römische Wert bedeutet *Treue zum gegebenen Wort*?", ["Fides", "fides"], "Fides galt auch bei Verträgen und unter Freunden.", "Es ist der mittlere der drei Werte."),
		tap("t2", "Wer gehörte zur römischen *familia*?", ["Vater und Mutter", "Kinder", "Sklaven des Haushalts", "alle Nachbarn"], [0, 1, 2], "Die familia war größer als unsere Familie, denn auch Sklaven zählten dazu.", "Alle, die im selben Haus unter dem Vater standen."),
	],
	bonus: [
		choice("b1", "Auf einem römischen Grabstein für eine Frau steht:\n„Sie hütete das Haus, sie spann Wolle.“\nWas erfährst du sicher?", "wofür Frauen damals gelobt wurden", [["was diese Frau am liebsten tat", "Der Stein sagt nicht, was sie selbst wollte."], ["dass alle Frauen nur zu Hause waren", "Viele Frauen arbeiteten auch in Läden oder auf Feldern."], ["dass sie reich war", "Darüber steht nichts auf dem Stein."]], "Eine Grabinschrift ist ein Lob. Sie zeigt, welches Bild von Frauen als vorbildlich galt, nicht das ganze Leben.", "Wer schreibt so einen Stein, und wozu?"),
		tap("b2", "Ein römischer Vater von damals besucht dich heute.\nWelche *zwei* Dinge verbietet ihm heute das Gesetz?", ["sein Kind zu schlagen", "ein Versprechen zu halten", "seine Tochter gegen ihren Willen zu verheiraten", "die Großeltern zu ehren"], [0, 2], "Kinder haben ein Recht auf gewaltfreie Erziehung, und niemand darf zur Ehe gezwungen werden. Treue und Respekt sind weiter erwünscht.", "Such nach Dingen, die anderen schaden."),
	],
	jobs: ["Beschreibe die Macht des pater familias mit Beispielen.", "Vergleiche die Rolle der Frau in Rom mit heute."],
	starts: ["Der pater familias durfte …", "Die matrona …", "Heute dagegen …"],
	topic: "Der Vater, die Seinen und ihre Werte",
	note: "Eine familia: fünf Menschen, ein Herr im Haus.",
};

const FENCE: Control = { id: "b", label: "Limes aus", stops: ["Holz", "Holz, Wall und Graben", "Stein"] };
const GATE: Control = { id: "t", label: "Tor", stops: ["zu", "offen"] };
const FENCES = ["Zuerst steht dort eine *Palisade* aus Holzpfählen.", "Weiter im Westen kommen später *Wall und Graben* dazu.", "In *Raetien*, also in Bayern, baut man später eine *Steinmauer*."];
const provinces: StudioLesson = {
	id: "g6-provinzen",
	picture: limesMap,
	explore: {
		kind: "choose",
		options: [
			{ text: "Augusta Vindelicum", say: "Das ist *Augsburg*! Hier saß der Statthalter, hier war die *Hauptstadt* der Provinz." },
			{ text: "Castra Regina", say: "Das ist *Regensburg*! Ab 179 n. Chr. lag hier eine ganze Legion. Das *Nordtor* steht noch." },
			{ text: "Cambodunum", say: "Das ist *Kempten*, eine der ältesten Städte Deutschlands." },
			{ text: "Batavis", say: "Das ist *Passau*. Hier waren Soldaten vom Stamm der *Bataver* stationiert." },
			{ text: "Biriciana", say: "Das ist *Weißenburg*: ein Kastell mit großen *Thermen*, ganz nah am Limes." },
		],
	},
	finalLook: "0",
	hook: "Diese Städte liegen in *Bayern*! Finde heraus, wie sie heute heißen.",
	found: "Ab 15 v. Chr. gehörte Südbayern zu Rom, als Teil der Provinz *Raetien*.",
	pieces: [
		{
			title: "Provinz Raetien",
			text: "Eine *Provinz* ist ein erobertes Gebiet außerhalb Italiens. Ein *Statthalter* verwaltet sie, die Bewohner zahlen *Steuern*. Raetien reichte von den Alpen bis über die *Donau*.",
			look: "0",
			chips: [[c("fire", "Soldaten"), c("plain", "→"), c("earth", "Straßen"), c("plain", "→"), c("people", "Städte"), c("plain", "→"), c("law", "Latein")]],
		},
		{
			title: "Der Limes",
			text: "Diese Grenze war rund *550 Kilometer* lang, mit Wachtürmen und Kastellen. An Toren wurde *kontrolliert*, Händler durften durch. Um *260 n. Chr.* zogen sich die Römer an die Donau zurück.",
			picture: border,
			look: "b2 t1",
		},
		{
			title: "Bayern wird römisch",
			text: "Die Menschen übernahmen nach und nach Bäder, *Gutshöfe*, Götter und Latein. Das heißt *Romanisierung*. Viele deutsche Wörter stammen daher: *Mauer, Fenster, Keller, Ziegel, Wein*.",
			picture: words,
		},
	],
	rounds: [
		tune(
			"Dienst am Limes",
			"Bau den Limes um und regle den Verkehr am Tor.",
			[FENCE, GATE],
			[0, 0],
			([b, t]) => `${FENCES[b]} ${t ? "Das Tor ist *offen*: Der Händler zahlt Zoll und geht hindurch." : "Das Tor ist *zu*: Niemand kommt durch."}`,
			[
				["Ein Händler hat seinen *Zoll bezahlt*.", ([, t]) => t === 1, "Der Limes war keine völlig dichte Mauer."],
				["In Raetien wird das Holz durch etwas *Haltbareres* ersetzt. Der Verkehr läuft weiter.", ([b, t]) => b === 2 && t === 1, "Was hält länger als Holz? Und das Tor?"],
				["Nachts darf *niemand* durch, auch nicht am neuen Steinbau.", ([b, t]) => b === 2 && t === 0, "Lass die Mauer stehen und schau auf das Tor."],
			],
			"Kontrollieren statt absperren: So arbeitete der Limes!",
			{ picture: border, look: ([b, t]) => `b${b} t${t}` },
		),
		spot(
			"Auf Exkursion",
			"Was haben die Römer in Bayern *hinterlassen*? Tipp es an.",
			"0",
			[["tor", 124, 200, "großer Steinbogen", 66, 92], ["turm", 300, 180, "schmaler Turm", 54], ["stein", 470, 288, "Stein mit Zahlen", 50], ["bad", 660, 206, "Becken mit Säulen", 60, 118], ["geld", 660, 344, "Kasten aus Glas", 46, 88]],
			[
				["Von hier aus gaben Soldaten mit *Feuer* Zeichen zum nächsten Posten.", "turm", "Man musste weit sehen können."],
				["In *Weißenburg* ging man hier baden, mit Fußbodenheizung!", "bad", "Such das Wasser."],
				["In *Regensburg* kam man hier in das Legionslager.", "tor", "Es heißt Porta Praetoria und hat einen Bogen."],
				["Er zeigte an der Straße, wie *weit* es noch war.", "stein", "Meilen standen in römischen Zahlen darauf."],
			],
			"Alles echt römisch, alles in Bayern!",
			traces,
		),
		place(
			"boxes",
			"Wie Rom das Leben prägte",
			"Zu welchem Bereich gehört die Spur?",
			[["m", "Militär und Grenze", "fire"], ["w", "Wirtschaft und Verkehr", "earth"], ["a", "Alltag und Kultur", "people"]],
			[
				["Reste von Wachtürmen", "m", "Dort hielten Soldaten Wache."],
				["Via Claudia Augusta über die Alpen", "w", "Das ist eine wichtige Straße nach Augsburg."],
				["römische Münzen in einem Händlerhaus", "w", "Mit Geld wird gehandelt."],
				["ein Gutshof mit beheiztem Bad", "a", "So lebte man auf römische Art."],
				["Wörter wie Fenster und Keller", "a", "Sprache gehört zum täglichen Leben."],
			],
			"Drei Bereiche, eine Romanisierung!",
		),
	],
	tip: "Überleg, welche Stadt den Namen des Kaisers trägt.",
	practice: [
		type("t1", "Wer *verwaltete* eine Provinz im Auftrag Roms?", ["Statthalter", "der Statthalter", "ein Statthalter"], "In Raetien regierte er von Augsburg aus. Die Bewohner zahlten ihm Steuern für Rom.", "Das Wort beginnt mit Statt."),
		choice("c1", "Was bedeutet *Romanisierung*?", "Die Bewohner übernehmen nach und nach römische Lebensweise.", [["Alle Bewohner ziehen nach Rom.", "Die Menschen blieben, ihr Leben änderte sich."], ["Rom baut um jede Provinz die gleiche Mauer aus Stein und Holz.", "Es geht um Sprache, Bauweise und Alltag."]], "Das dauerte viele Generationen. Einheimisches und Römisches mischten sich.", "Denk an Bäder, Götter und Sprache."),
		tap("t2", "Welche Wörter haben wir von den *Römern* übernommen?", ["Fenster", "Wald", "Mauer", "Wein"], [0, 2, 3], "fenestra, murus und vinum: Mit der Sache kam das Wort.", "Drei davon hängen mit Hausbau und Weinbau zusammen."),
	],
	bonus: [
		choice("b1", "„Der Limes war eine Mauer, die Römer und Germanen völlig trennte.“\nWelcher Fund spricht am deutlichsten *dagegen*?", "römische Waren in germanischen Dörfern nördlich davon", [["Reste einer hohen Steinmauer mit Wachtürmen im Altmühltal", "Eine Mauer spricht eher für die Behauptung."], ["ein Wachturm mit Feuerstelle", "Das zeigt Überwachung, aber keinen Austausch."], ["ein römischer Helm in Augsburg", "Augsburg lag innerhalb des Reichs."]], "Waren auf der anderen Seite zeigen: Es wurde über die Grenze gehandelt. Der Limes sollte kontrollieren, nicht völlig absperren.", "Such einen Fund, der auf der anderen Seite lag."),
		type("b2", "Der Limes war rund 550 Kilometer lang.\nEin Bote schafft zu Pferd etwa 50 Kilometer am Tag.\nWie viele *Tage* braucht er vom Rhein bis zur Donau?", ["11", "elf", "11 Tage"], "550 : 50 = 11 Tage. Darum gaben die Soldaten Nachrichten von Turm zu Turm weiter, mit Feuer, Rauch oder Hornsignalen. Das ging viel schneller.", "Teile den Weg durch die Strecke eines Tages."),
	],
	jobs: ["Erkläre Romanisierung mit zwei Beispielen aus Bayern.", "„Der Limes trennte Römer und Germanen völlig.“ Stimmt das?"],
	starts: ["Romanisierung bedeutet …", "In Augsburg …", "An den Toren …"],
	topic: "Römer in Bayern",
	note: "Raetien und der Limes auf der Karte.",
};

const jews: StudioLesson = {
	id: "g6-juden",
	picture: diaspora,
	explore: {
		kind: "beats",
		calls: ["Ein Aufstand gegen Rom", "Wohin jetzt?", "Weiter bis an den Rhein"],
		captions: [
			"In *Jerusalem* steht der Tempel, das Zentrum des Judentums. Jüdische Gemeinden gibt es auch schon in anderen Städten.",
			"*70 n. Chr.* schlagen römische Truppen einen Aufstand nieder und *zerstören den Tempel*.",
			"Ab 135 dürfen Juden Jerusalem nicht mehr betreten. Immer mehr leben *verstreut*: in der *Diaspora*.",
			"*321 n. Chr.* nennt ein Erlass Juden in *Köln*. Er ist das älteste schriftliche Zeugnis jüdischen Lebens in Deutschland.",
		],
	},
	finalLook: "3",
	hook: "Ein Tempel wird *zerstört*. Geht damit auch der Glaube verloren? Folge den Menschen.",
	found: "*Diaspora* heißt Zerstreuung: Juden lebten in vielen Ländern und blieben eine *Gemeinschaft*.",
	pieces: [
		{
			title: "Was hält zusammen?",
			text: "Juden glauben an *einen* Gott. Ihre Grundlage ist die *Tora*, die fünf Bücher Mose. *Rabbiner* lehren sie. In der *Synagoge* wird gebetet und gelernt, zu Hause der *Sabbat* gefeiert.",
			picture: synagogue,
			look: "schrein leuchter lehrer sabbat",
		},
		{
			title: "Geduldet …",
			text: "Rom *erlaubte* den Juden ihre Religion. Sie mussten dem Kaiser nicht opfern. Doch hohe Steuern und *Missachtung* ihres Glaubens führten 66 n. Chr. zum Aufstand.",
			look: "0",
		},
		{
			title: "… und bekämpft",
			text: "Der *Titusbogen* in Rom feiert den Sieg: Soldaten tragen den siebenarmigen *Leuchter* des Tempels als Beute. Für Juden erinnert das Bild bis heute an einen großen *Verlust*.",
			picture: titusArch,
		},
	],
	rounds: [
		spot(
			"In der Synagoge",
			"Such, was den Glauben *lebendig* hält.",
			"0",
			[["schrein", 374, 210, "Schrank mit Schriftrollen", 74, 78], ["leuchter", 170, 220, "Leuchter mit sieben Armen", 76, 96], ["lehrer", 560, 292, "Mann mit einer offenen Rolle", 60, 90], ["sabbat", 712, 318, "Tisch mit Brot und Kerze", 58, 80]],
			[
				["Hier liegen die *fünf Bücher Mose*.", "schrein", "Die Tora steht auf langen Rollen."],
				["Er *erklärt* die Schrift und lehrt die Kinder.", "lehrer", "Rabbiner bedeutet Lehrer."],
				["So einer stand einst im *Tempel* und wurde geraubt.", "leuchter", "Zähl die Arme: Es sind sieben."],
				["Brot und Kerzen stehen bereit: Der *Ruhetag* beginnt.", "sabbat", "Der Sabbat beginnt am Freitagabend zu Hause."],
			],
			"Dafür braucht man keinen Tempel!",
			synagogue,
		),
		place(
			"steps",
			"Vom Tempel nach Köln",
			"Ordne die Ereignisse.",
			[["s1", "zuerst", "earth"], ["s2", "dann", "fire"], ["s3", "danach", "plain"], ["s4", "später", "law"], ["s5", "zuletzt", "water"]],
			[
				["63 v. Chr.: Pompeius erobert Jerusalem.", "s1", "Das ist das einzige Jahr vor Christi Geburt."],
				["66 n. Chr.: Ein Aufstand beginnt.", "s2", "Er war die Folge von Steuern und Missachtung."],
				["70 n. Chr.: Der Tempel wird zerstört.", "s3", "So endete der erste Aufstand."],
				["135 n. Chr.: Juden dürfen Jerusalem nicht mehr betreten.", "s4", "Das folgte auf einen weiteren Aufstand."],
				["321 n. Chr.: Ein Erlass nennt Juden in Köln.", "s5", "Das ist fast 200 Jahre später."],
			],
			"Rund 400 Jahre jüdische Geschichte!",
		),
		place(
			"boxes",
			"Wie ging Rom mit den Juden um?",
			"Ordne ein.",
			[["d", "Rom duldet", "land"], ["g", "Rom übt Gewalt aus", "fire"]],
			[
				["Juden dürfen ihren Sabbat halten.", "d", "Ihre Religion war erlaubt."],
				["Sie müssen dem Kaiser nicht opfern.", "d", "Das war eine besondere Ausnahme."],
				["Truppen zerstören den Tempel.", "g", "Das geschah nach dem Aufstand, 70 n. Chr."],
				["Der Leuchter wird als Beute durch Rom getragen.", "g", "Was anderen heilig ist, wird zur Siegesbeute."],
				["Jerusalem wird für Juden verboten.", "g", "Das folgte auf den Aufstand von 132 bis 135."],
			],
			"Geduldet, solange niemand die Herrschaft Roms anzweifelte.",
		),
	],
	tip: "Denk an die Karte: Was geschah in Jerusalem, und was danach?",
	practice: [
		choice("c1", "Welches *Recht* hatten Juden unter römischer Herrschaft?", "Sie mussten dem Kaiser nicht opfern.", [["Sie mussten keine Steuern zahlen.", "Die Steuern waren sogar hoch, auch darum kam es zum Aufstand."], ["Sie durften ihren eigenen Kaiser wählen.", "Es gab nur einen Kaiser, und der saß in Rom."]], "Rom duldete ihre Religion. Andere mussten mit dem Opfer ihre Treue zeigen.", "Womit zeigten andere dem Kaiser ihre Treue?"),
		type("t1", "Wie heißt das Leben der Juden *verstreut* in vielen Ländern?", ["Diaspora", "die Diaspora", "Diaspora."], "Das griechische Wort bedeutet Zerstreuung.", "Das Wort beginnt mit Dia…"),
		tap("t2", "Was wurde nach dem Verlust des Tempels *besonders wichtig*?", ["die Synagoge", "die Tora", "ein neuer Kaiser", "die Rabbiner"], [0, 1, 3], "Lernen, Beten und Feiern ging überall, auch ohne Tempel.", "Drei davon hast du im Lehrraum gefunden."),
	],
	bonus: [
		choice("b1", "In einem Buch steht: „Seit 321 n. Chr. leben Juden in Deutschland.“\nWas ist *genauer*?", "Aus dem Jahr 321 stammt das älteste schriftliche Zeugnis.", [["Vor dem Jahr 321 lebte ganz sicher noch kein einziger Jude in Köln.", "Ein Zeugnis zeigt nur, dass es sie da schon gab."], ["321 wurde Deutschland gegründet.", "Köln gehörte damals zum Römischen Reich."], ["321 kamen alle Juden nach Köln.", "Der Erlass betraf Juden, die schon dort lebten."]], "Der Erlass spricht von Juden, die schon in Köln wohnten. Wie lange schon, verrät er nicht. Ein erstes Zeugnis ist nicht der Anfang.", "Muss etwas erst dann beginnen, wenn zum ersten Mal jemand darüber schreibt?"),
		choice("b2", "Der Titusbogen zeigt den Triumph der römischen Soldaten.\nWessen Sicht *fehlt* auf dem Bild?", "die Sicht der besiegten Juden", [["die Sicht des Kaisers", "Den Kaiser feiert der Bogen gerade."], ["die Sicht der Soldaten", "Sie sind groß zu sehen, als Sieger."], ["Keine, das Bild ist vollständig.", "Wer hat den Bogen bauen lassen, und wer nicht?"]], "Denkmäler zeigen die Sicht derer, die sie bauen. Um Geschichte zu verstehen, musst du auch nach den anderen fragen.", "Wer hat verloren?"),
	],
	jobs: ["Erkläre Diaspora. Wie blieb der Glaube lebendig?", "Beurteile, wie Rom mit den Juden umging."],
	starts: ["Diaspora bedeutet …", "Ohne Tempel wurde …", "Rom erlaubte …, aber …"],
	topic: "Glaube in der Zerstreuung",
	note: "Jüdische Gemeinden von Jerusalem bis Köln.",
};

const christians: StudioLesson = {
	id: "g6-christentum",
	picture: faith,
	explore: {
		kind: "beats",
		calls: ["Die Botschaft geht auf Reisen", "Verfolgt!", "Kaiser Konstantin entscheidet", "Und 380 n. Chr.?"],
		captions: [
			"In *Jerusalem* wird Jesus von Nazareth gekreuzigt. Seine Anhänger glauben: Er ist *auferstanden*.",
			"*Paulus* und andere tragen den Glauben in Städte rund ums Mittelmeer, sogar nach *Rom*.",
			"Nach dem Brand Roms 64 n. Chr. lässt Kaiser *Nero* Christen hinrichten. Weitere *Verfolgungen* folgen.",
			"*313 n. Chr.* gibt Konstantin allen *Religionsfreiheit*. Überall entstehen Gemeinden.",
			"*380 n. Chr.* wird das Christentum *Staatsreligion*. Jetzt geraten andere Religionen unter Druck.",
		],
	},
	finalLook: "4",
	hook: "Erst *verfolgt*, 350 Jahre später *Staatsreligion*. Verfolge die Spur auf der Karte.",
	found: "In 350 Jahren wurde aus einer kleinen Gemeinschaft die Religion des ganzen *Reiches*.",
	pieces: [
		{
			title: "Warum wurden Christen verfolgt?",
			text: "Rom duldete viele Götter, verlangte aber *Opfer* für Staatsgötter und Kaiser. Das galt als *Zeichen der Treue*. Christen glaubten an einen einzigen Gott und *weigerten* sich.",
			picture: trial,
		},
		{
			title: "Warum wurden es trotzdem mehr?",
			text: "Die Gemeinden halfen *Armen, Kranken und Witwen*. Ihr Zeichen war oft der *Fisch*. Auf Griechisch stecken in dem Wort die Anfangsbuchstaben von: Jesus Christus, Gottes Sohn, Retter.",
			picture: signs,
		},
		{
			title: "Ein Umbruch für Europa",
			text: "Kaiser *Theodosius* machte den Glauben zur Pflicht, die alten Opfer wurden verboten. *Kirchen, Bischöfe und Feste* überdauerten später sogar das Römische Reich.",
			look: "4",
		},
	],
	rounds: [
		talk(
			"Vor dem Statthalter",
			"Das Gespräch ist erfunden. Erklär Statthalter *Plinius*, was die Christen *denken*.",
			"governor",
			"frida",
			[
				["Ein paar Körner Weihrauch für den Kaiser! Ist das so schwer?", [["Christen opfern nur ihrem einen Gott.", "", true], ["Sie haben keinen Weihrauch.", "Es geht nicht ums Material, sondern um den Glauben."], ["Sie wollen selbst Kaiser werden.", "Darum ging es ihnen nicht."]]],
				["Wer nicht opfert, ist ein Feind des Staates!", [["Sie zahlen Steuern und halten Gesetze. Nur opfern wollen sie nicht.", "", true], ["Stimmt, sie wollen Rom zerstören.", "Dafür gibt es keine Belege."], ["Dann opfern sie eben den Göttern.", "Genau das lehnten sie ab."]]],
				["Die Juden müssen doch auch nicht opfern …", [["Genau, für sie macht Rom eine Ausnahme.", "", true], ["Doch, alle Juden opfern dem Kaiser.", "Rom hatte sie davon befreit."], ["Es gab keine Juden im Reich.", "Es gab jüdische Gemeinden in vielen Städten."]]],
			],
			"Hm. Ich werde den Kaiser um Rat fragen.",
			"Opfer als Zeichen der Treue: Daran entzündete sich der Streit.",
		),
		place(
			"boxes",
			"Brief des Plinius",
			"„Wer es zugab, den habe ich ein *zweites und drittes Mal* gefragt und ihm die Todesstrafe angedroht. Wer dabei blieb, den ließ ich *abführen*.“",
			[["q", "steht im Brief", "earth"], ["d", "schließe ich daraus", "people"], ["n", "steht nicht darin", "fire"]],
			[
				["Plinius fragte mehrmals nach.", "q", "Lies, was mit denen geschah, die es zugaben."],
				["Wer Christ blieb, wurde abgeführt.", "q", "Das steht im letzten Satz."],
				["Schon das Christsein wurde bestraft.", "d", "Ein anderes Verbrechen nennt er nicht. Das folgerst du."],
				["Er wollte Beschuldigten Zeit zum Nachgeben lassen.", "d", "Warum sonst fragte er dreimal?"],
				["So machten es alle Statthalter.", "n", "Er schreibt nur von sich."],
			],
			"Ein Brief, eine Sicht: gut getrennt!",
		),
		place(
			"steps",
			"Der Weg des Christentums",
			"Ordne die Schritte.",
			[["s1", "zuerst", "earth"], ["s2", "dann", "water"], ["s3", "danach", "fire"], ["s4", "später", "land"], ["s5", "zuletzt", "law"]],
			[
				["Jesus wird gekreuzigt.", "s1", "Damit beginnt der Weg, um 30 n. Chr."],
				["Paulus gründet Gemeinden.", "s2", "Er reiste in den Jahren danach."],
				["Nero lässt Christen hinrichten.", "s3", "Das war 64 n. Chr., nach dem Brand Roms."],
				["Konstantin erlaubt den Glauben.", "s4", "Das war 313 n. Chr."],
				["Das Christentum wird Staatsreligion.", "s5", "Das war 380 n. Chr."],
			],
			"Verfolgt, erlaubt, vorgeschrieben!",
		),
	],
	tip: "Was verlangte Rom von allen, und wer weigerte sich?",
	practice: [
		choice("c1", "Warum gewannen die Gemeinden trotz der Verfolgung *neue Mitglieder*?", "Sie halfen Armen und Kranken.", [["Der Kaiser schenkte jedem Christen Geld.", "Im Gegenteil: Mehrere Kaiser ließen Christen verfolgen."], ["Sie zwangen ihre Nachbarn zur Taufe.", "Solche Macht hatten die kleinen Gemeinden nicht."]], "Wer in Not war, fand in der Gemeinde Hilfe, zum Beispiel Witwen.", "Was taten die Gemeinden für Witwen?"),
		type("t1", "In welchem Jahr *n. Chr.* wurde das Christentum Staatsreligion?", ["380", "380 n. Chr."], "Das geschah unter Kaiser Theodosius.", "Es war 67 Jahre nach 313."),
		tap("t2", "Was gehört zu Kaiser *Konstantin*?", ["313 n. Chr.", "Religionsfreiheit", "Brand von Rom", "Verbot des Christentums"], [0, 1], "Konstantin förderte die Christen. Der Brand gehört in die Zeit Neros.", "Er beendete die Verfolgung."),
	],
	bonus: [
		choice("b1", "313 n. Chr.: Jeder darf glauben, was er will.\n380 n. Chr.: Das Christentum wird Staatsreligion.\nWas ist der wichtigste *Unterschied*?", "313 wurde Glaube frei, 380 wurde ein Glaube vorgeschrieben.", [["Beide Male wurde das Christentum verboten.", "313 wurde es erlaubt."], ["313 galt nur für Christen, 380 bekamen alle Religionen dieselben Rechte.", "Es ist fast umgekehrt: 313 galt für alle."], ["Es gibt keinen Unterschied.", "Überlege, was ein Anhänger der alten Götter 381 noch durfte."]], "Religionsfreiheit heißt: Jeder wählt selbst. Eine Staatsreligion setzt andere unter Druck. In Deutschland gilt heute Religionsfreiheit.", "Was bedeutet das jeweils für jemanden, der an Jupiter glaubt?"),
		choice("b2", "Trajan antwortet Plinius: Man soll Christen nicht suchen.\nWerden sie angezeigt und opfern sie nicht, soll man sie bestrafen.\nWas war daran für Christen *gefährlich*?", "Jeder Nachbar konnte sie anzeigen.", [["Soldaten durchsuchten jede Woche alle Häuser.", "Gesucht werden sollten sie gerade nicht."], ["Sie mussten nach Rom ziehen.", "Davon steht nichts in der Antwort."], ["Nichts, sie waren jetzt frei.", "Was geschah nach einer Anzeige?"]], "Ohne Suche war es oft ruhig. Aber ein Streit mit einem Nachbarn reichte für eine Anzeige. So lebten Christen lange in Unsicherheit.", "Wer konnte eine Bestrafung auslösen?"),
	],
	jobs: ["Warum wurden Christen verfolgt, obwohl Rom viele Götter duldete?", "Was erfährst du aus dem Brief des Plinius und was nicht?"],
	starts: ["Rom verlangte …", "Christen weigerten sich, weil …", "Der Brief zeigt nur …"],
	topic: "Verfolgt, erlaubt, Staatsreligion",
	note: "Vom kleinen Kreis zur Religion des Reiches.",
};

const heritage: StudioLesson = {
	id: "g6-erbe-roms",
	picture: languages,
	explore: {
		kind: "choose",
		options: [
			{ text: "Italienisch", say: "*notte*. Gut zu hören: Das t aus dem lateinischen *noctem* ist noch da." },
			{ text: "Französisch", say: "*nuit*. Aus dem lateinischen Wort wurde nur eine kurze Silbe." },
			{ text: "Spanisch", say: "*noche*. Hier wurde aus ct ein weiches tsch." },
			{ text: "Portugiesisch", say: "*noite*. Fast wie bei den Nachbarn in Spanien, aber eben nur fast." },
			{ text: "Rumänisch", say: "*noapte*. Auch weit im Osten lebt das Latein weiter: im Namen *Rumänien* steckt Rom!" },
		],
	},
	finalLook: "6",
	hook: "Wie sagt man *Nacht*? Hör dich in fünf Sprachen um. Fällt dir etwas auf?",
	found: "Die *romanischen Sprachen* stammen alle vom *Latein* der Römer ab.",
	pieces: [
		{
			title: "Rom in deinem Klassenzimmer",
			text: "Du schreibst mit dem *lateinischen Alphabet*. Die Monate *Juli und August* heißen nach Caesar und Augustus. Und unser Wort *Fenster* kommt von fenestra.",
			picture: classroom,
			look: "schrift kalender",
		},
		{
			title: "Recht und Bauwerke",
			text: "Kaiser *Justinian* ließ das römische *Recht* sammeln. Das beeinflusste Gesetze in vielen Ländern, auch bei uns. Auch *Bogen* und *Kuppel* baut man bis heute.",
			picture: classroom,
			look: "bogen recht",
		},
		{
			title: "Aber nicht alles ist römisch",
			text: "*Skandinavien* und der Norden Deutschlands gehörten nie dauerhaft zum Reich. Europa hat auch *griechische, jüdische, germanische, slawische und arabische* Wurzeln.",
			look: "0",
		},
	],
	rounds: [
		spot(
			"Römer im Klassenzimmer",
			"Wo steckt hier *Rom*?",
			"0",
			[["schrift", 170, 120, "Tafel", 60, 110], ["kalender", 378, 218, "Kalenderblatt", 48], ["bogen", 616, 150, "Blick aus dem Fenster", 72, 118], ["recht", 620, 284, "dickes Buch", 40, 70], ["uhr", 376, 78, "Uhr", 66]],
			[
				["Diese *Zeichen* brachten die Römer in viele Länder.", "schrift", "Damit schreibst du jeden Tag."],
				["So bauten die Römer ihre Brücken: mit runden *Bögen*.", "bogen", "Schau hinaus!"],
				["Hier steht der Name des *ersten Kaisers*.", "kalender", "Er lebte um Christi Geburt und hat einen Sommermonat."],
				["Hier zeigen römische *Zahlen* etwas an.", "uhr", "V ist fünf, X ist zehn."],
				["Regeln für *Verträge und Eigentum* gehen auf Rom zurück.", "recht", "Sie stehen in einem Gesetzbuch."],
			],
			"Fünf Spuren in einem einzigen Raum!",
			classroom,
		),
		mark(
			"notes",
			"Sprachfamilie gesucht",
			"Welche *vier* Sprachen stammen vom Latein ab? Vergleiche das Wort für „Nacht“.",
			[
				["Italienisch: notte", "Die Verwandtschaft mit noctem ist deutlich.", true],
				["Rumänisch: noapte", "Auch Rumänisch ist eine romanische Sprache.", true],
				["Spanisch: noche", "Spanisch ist eine romanische Sprache.", true],
				["Französisch: nuit", "Französisch ist eine romanische Sprache.", true],
				["Englisch: night", "Das klingt eher wie das deutsche Nacht: Englisch ist germanisch."],
				["Finnisch: yö", "Dieses Wort sieht ganz anders aus."],
			],
			"Eine große Familie mit einer Großmutter: Latein!",
		),
		place(
			"boxes",
			"„Rom ist die Wurzel Europas“",
			"Stimmt das? Sammle Argumente.",
			[["j", "spricht dafür", "land"], ["n", "schränkt es ein", "fire"]],
			[
				["Fünf große Sprachen stammen vom Latein ab.", "j", "Das verbindet viele Länder."],
				["Römisches Recht wirkt in vielen Gesetzen weiter.", "j", "Auch das ist eine Gemeinsamkeit."],
				["Das Christentum verbreitete sich im Römischen Reich.", "j", "Es prägte später ganz Europa."],
				["Skandinavien war nie römisch.", "n", "Es liegt trotzdem in Europa."],
				["Mathematik und Theater kommen von den Griechen.", "n", "Es gibt also noch andere Wurzeln."],
			],
			"Eine wichtige Wurzel, aber nicht die einzige!",
		),
	],
	tip: "Vergleiche die Wörter für Nacht noch einmal.",
	practice: [
		choice("c1", "„In Europa stammt *alles* von den Römern.“ Was antwortest du?", "Nein, es gibt viele Wurzeln.", [["Ja, denn Rom beherrschte ganz Europa.", "Skandinavien gehörte nie zum Reich."], ["Nein, von den Römern blieb gar nichts übrig.", "Du schreibst gerade mit ihren Buchstaben!"]], "Auch Griechen, Juden, Germanen, Slawen und Araber haben Europa geprägt.", "Woher kommen Theater und Mathematik?"),
		type("t1", "Welcher *Monat* ist nach dem ersten Kaiser benannt?", ["August", "der August"], "Der Juli davor erinnert an Julius Caesar.", "Es ist ein Sommermonat."),
		tap("t2", "Was gehört zum *Erbe Roms*?", ["lateinisches Alphabet", "Regeln im Recht", "Smartphone", "Bauen mit Bögen"], [0, 1, 3], "Sprache, Recht und Bauweise wirken bis heute.", "Eines davon ist erst wenige Jahre alt."),
	],
	bonus: [
		tap("b1", "Das lateinische Wort für Milch ist *lac* (lactem).\nDu siehst vier Wörter für Milch. Welche *zwei* stammen von Latein ab?", ["latte (Italienisch)", "milk (Englisch)", "leche (Spanisch)", "mleko (Polnisch)"], [0, 2], "Aus lactem wurde latte und leche, so wie aus noctem notte und noche wurde. Milk und mleko beginnen mit m wie das deutsche Milch.", "Erinnere dich an notte und noche. Welche Wörter haben dasselbe Muster?"),
		choice("b2", "Die Monatsnamen September, Oktober, November und Dezember enthalten die lateinischen Zahlen 7, 8, 9 und 10.\nDer September ist aber unser neunter Monat.\nWie lässt sich das erklären?", "Das römische Jahr begann früher im März.", [["Die Römer konnten nicht zählen.", "Sie bauten Wasserleitungen über viele Kilometer. Rechnen konnten sie."], ["Der September hatte früher sieben Tage.", "Es geht um den Platz im Jahr, nicht um die Länge."], ["Caesar und Augustus haben zwei Monate dazugeschenkt.", "Juli und August gab es schon vorher, unter anderen Namen."]], "Zählst du ab März, ist der September wirklich der siebte Monat. Der Name blieb, auch als der Jahresanfang auf den Januar rückte.", "Zähl rückwärts: September 7, August 6 … Bei welchem Monat steht die 1?"),
	],
	jobs: ["Drei Beispiele für das Erbe Roms: Erkläre eines genauer.", "„Rom ist die Wurzel Europas.“ Was meinst du?"],
	starts: ["Jeden Tag benutze ich …", "Dafür spricht …", "Allerdings …"],
	topic: "Latein lebt weiter",
	note: "Fünf Sprachen, ein Ursprung: Latein.",
};

export const ROME: readonly StudioLesson[] = [beginnings, res, caesar, city, family, provinces, jews, christians, heritage];
