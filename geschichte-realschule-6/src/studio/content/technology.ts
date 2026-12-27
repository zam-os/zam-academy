// Lernbereich 7: technology through the ages, asked with the same questions.
import {
	arch, basins, clothing, firemaking, hearth, nets, news, nilometer, questions, roadSection, shadufWork, smelting, surplus, watched, waterway, weapons,
} from "../scenes/technology";
import type { Control, StudioLesson } from "../types";
import { c, choice, order, place, talk, tap, tune, type } from "./make";

const STONE: Control = { id: "s", label: "zweiter Stein", stops: ["Kieselstein", "Schwefelkies"] };
const TINDER: Control = { id: "z", label: "Unterlage", stops: ["nasses Gras", "trockener Zunder"] };
const BLOW: Control = { id: "p", label: "Pusten", stops: ["nein", "sanft"] };
const WEAPON: Control = { id: "w", label: "Waffe", stops: ["Faustkeil", "Speer", "Speerschleuder", "Pfeil und Bogen"] };
const REACH = [
	"*Faustkeil*: Du müsstest das Tier *berühren*. Sehr gefährlich!",
	"*Speer*: Er fliegt ein *kleines Stück*. Du musst nah heran.",
	"*Speerschleuder*: Sie verlängert deinen Arm. Der Speer fliegt *deutlich weiter*.",
	"*Pfeil und Bogen*: leise, schnell und genau, auch aus *großer Entfernung*.",
];
const survival: StudioLesson = {
	id: "g6-ueberleben",
	picture: firemaking,
	explore: {
		kind: "tune",
		controls: [STONE, TINDER, BLOW],
		start: [0, 0, 0],
		look: ([s, z, p]) => `s${s} z${z} p${p}`,
		read: ([s, z, p]) =>
			s === 0
				? "Ein paar schwache Blitze, aber *keine heißen Funken*."
				: z === 0
				? "Heiße Funken! Doch im nassen Gras *verlöschen* sie."
				: p === 0
				? "Der Zunder *glimmt*. Was braucht die Glut jetzt noch?"
				: "*Feuer!* Funken, trockener Zunder und Luft haben es geschafft.",
		goal: ([s, z, p]) => s === 1 && z === 1 && p === 1,
	},
	finalLook: "s1 z1 p1",
	hook: "Eiszeit, Nacht, minus zwanzig Grad. Ihr braucht *Feuer*. Probier aus, was funktioniert!",
	found: "*Feuerstein*, *Schwefelkies* und trockener *Zunder*: So machten Menschen selbst Feuer.",
	pieces: [
		{
			title: "Was Feuer alles kann",
			text: "Feuer gab *Wärme* und *Licht* und hielt *Tiere fern*. *Gekochtes* ist leichter zu verdauen. Ötzi trug einen *Zunderschwamm* bei sich, einen Baumpilz, der Funken auffängt.",
			picture: hearth,
			look: "0",
			chips: [[c("fire", "Wärme"), c("sun", "Licht"), c("earth", "Kochen"), c("law", "Schutz")]],
		},
		{
			title: "Kleidung und Behausung",
			text: "Mit *Knochennadeln* nähten Menschen warme Kleidung aus Fell. Ihre *Zelte* nahmen sie mit. Erst die Bauern der *Jungsteinzeit* bauten Langhäuser, webten Stoffe und schliffen Beile.",
			picture: clothing,
			look: "0",
		},
		{
			title: "Sicherer jagen",
			text: "Waffen reichten immer *weiter*: vom Faustkeil über Speere, wie man sie in *Schöningen* fand, bis zu *Pfeil und Bogen*. So wurde die Jagd sicherer. Oft jagte man *gemeinsam*.",
			picture: weapons,
			look: "w3",
		},
	],
	rounds: [
		place(
			"rows",
			"Problem und Lösung",
			"Welche Erfindung hilft?",
			[["k", "Mir ist kalt am Körper.", "water"], ["n", "In der Nacht kommen Wölfe.", "law"], ["w", "Wir ziehen morgen weiter.", "land"], ["t", "Das Rentier ist zu weit weg.", "earth"], ["b", "Der Baum muss gefällt werden.", "fire"]],
			[
				["Knochennadel und Fell", "k", "Damit näht man etwas zum Anziehen."],
				["Lagerfeuer", "n", "Wilde Tiere meiden es."],
				["Zelt aus Stangen und Fellen", "w", "Man kann es abbauen und tragen."],
				["Speerschleuder", "t", "Sie wirft weiter als der Arm allein."],
				["geschliffenes Steinbeil", "b", "Damit rodeten die ersten Bauern den Wald."],
			],
			"Fünf Probleme, fünf kluge Lösungen!",
		),
		place(
			"steps",
			"Feuer machen",
			"Bring die Schritte in Ordnung.",
			[["s1", "1", "earth"], ["s2", "2", "sun"], ["s3", "3", "fire"], ["s4", "4", "water"], ["s5", "5", "law"]],
			[
				["trockenen Zunder auflockern", "s1", "Erst alles vorbereiten, dann schlagen!"],
				["Feuerstein auf Schwefelkies schlagen", "s2", "So entstehen die Funken."],
				["Ein Funke bringt den Zunder zum Glimmen.", "s3", "Vorher braucht es Funken."],
				["trockenes Gras dazulegen und sanft pusten", "s4", "Luft macht aus Glut eine Flamme."],
				["dünne Zweige, dann dicke Äste auflegen", "s5", "Dicke Äste brennen erst, wenn die Flamme steht."],
			],
			"Dein Lager ist warm!",
		),
		tune(
			"Die richtige Waffe",
			"Je besser die Waffe, desto *weiter weg* darf das Tier sein.",
			[WEAPON],
			[0],
			([w]) => REACH[w],
			[
				["Du hast *nur deinen Arm* und einen angespitzten Stab.", ([w]) => w === 1, "Der Stab ist ganz aus Holz."],
				["Ein Haken aus *Geweih* macht deinen Arm länger.", ([w]) => w === 2, "Der Haken schiebt den Speer an."],
				["Du *spannst eine Sehne* und lässt los.", ([w]) => w === 3, "Diese Waffe hat eine Schnur."],
			],
			"Mit jeder Erfindung wurde die Jagd sicherer!",
			{ picture: weapons, look: ([w]) => `w${w}` },
		),
	],
	tip: "Probier das Feuermachen noch einmal aus.",
	practice: [
		type("t1", "Wie heißt der *Baumpilz*, den Ötzi zum Feuermachen bei sich trug?", ["Zunderschwamm", "der Zunderschwamm", "Zunderpilz", "Zunder"], "Der Pilz fängt Funken auf und glimmt lange weiter.", "Im Namen steckt das Wort Zunder."),
		choice("c1", "Welchen Vorteil hatte *gekochtes* Essen?", "Es ist leichter zu kauen und zu verdauen.", [["Es wird durch das Kochen mehr.", "Die Menge bleibt etwa gleich."], ["Man braucht dafür kein Holz.", "Gerade fürs Kochen brauchte man Holz."]], "Viele Pflanzen und Fleisch werden erst durch Hitze richtig bekömmlich.", "Denk an ein rohes und ein gebratenes Stück Fleisch."),
		order("t2", "Ordne die Werkzeuge vom *ältesten* zum *jüngsten*.", ["Faustkeil", "Speer aus Holz", "Speerschleuder", "Beil aus Kupfer"], "Der Faustkeil ist über eine Million Jahre alt. Kupfer kam erst gegen Ende der Jungsteinzeit.", "Metall kam zuletzt."),
	],
	bonus: [
		tap("b1", "In Schöningen lagen uralte *Holzspeere* zwischen vielen Pferdeknochen.\nAuf den Knochen sieht man Schnitte.\nWelche *zwei* Schlüsse sind gut begründet?", ["Menschen jagten dort Pferde.", "Menschen ritten auf Pferden.", "Sie zerlegten die Tiere mit scharfen Steinen.", "Sie hielten Pferde im Stall."], [0, 2], "Speere und Knochen zusammen sprechen für Jagd, die Schnitte für das Zerlegen. Vom Reiten oder von Ställen erzählt der Fund nichts.", "Was genau kann man an Speeren und Schnitten ablesen?"),
		choice("b2", "Forschende finden sehr alte, verbrannte Erde.\nAuch ein *Blitz* kann Feuer legen.\nWas spricht am stärksten dafür, dass *Menschen* das Feuer nutzten?", "Am selben Platz brannte es sehr oft, mit Knochen darin.", [["Rundherum sind auf einer großen Fläche alle Bäume verkohlt.", "Das passt eher zu einem Waldbrand."], ["Die Erde ist rot und hart.", "So sieht Erde nach jedem Feuer aus."], ["Der Platz liegt auf einem hohen Hügel.", "Dort schlägt der Blitz besonders oft ein."]], "Ein Blitz trifft selten immer wieder dieselbe kleine Stelle. Knochen in der Asche zeigen, dass dort gegessen wurde.", "Was macht ein Lagerfeuer anders als ein Waldbrand?"),
	],
	jobs: ["Erkläre an zwei Beispielen, wie Feuer das Leben veränderte.", "Welche Technik war die wichtigste? Vergleiche mit einer anderen."],
	starts: ["Ohne Feuer …", "Mit der Nadel konnte man …", "Am wichtigsten finde ich …"],
	topic: "Feuer, Fell und Fernwaffen",
	note: "Funken, Zunder, Luft: Feuer!",
};

const FLOOD: Control = { id: "f", label: "Nilflut", stops: ["zu niedrig", "gut", "zu hoch"] };
const DUES: Control = { id: "a", label: "Abgaben", stops: ["wenig", "viel"] };
const egypt: StudioLesson = {
	id: "g6-technik-aegypten",
	picture: shadufWork,
	explore: {
		kind: "beats",
		calls: ["Eimer hinunterziehen", "Eimer füllen", "Loslassen", "Ausgießen"],
		captions: [
			"Der Nil liegt *unten*, dein trockenes Feld *oben*. Wie kommt das Wasser hinauf?",
			"Du ziehst den Eimer am Seil hinunter. Das *Gewicht aus Lehm* steigt in die Höhe.",
			"Der Eimer läuft voll. Jetzt ist er richtig schwer.",
			"Das Gewicht sinkt und *hebt* den vollen Eimer fast von allein.",
			"Wasser marsch! Es fließt durch den *Kanal* aufs Feld.",
		],
	},
	finalLook: "4 gewicht kanal",
	hook: "Du bist Bauer am *Nil*. Hol das Wasser hinauf auf dein Feld!",
	found: "Der *Schaduf* ist ein Hebel: Das *Gegengewicht* spart Kraft.",
	pieces: [
		{
			title: "Becken und Kanäle",
			text: "*Erdwälle* teilten die Felder in Becken. Die Nilflut füllte sie, fruchtbarer *Schlamm* blieb liegen. *Kanäle* leiteten Wasser weiter. Danach maßen Feldmesser mit *Seilen* die Grenzen neu aus.",
			picture: basins,
			look: "0",
		},
		{
			title: "Das Nilometer",
			text: "An einer Treppe mit Strichen lasen Beamte die *Höhe der Flut* ab. Daraus schätzten sie die *Ernte* und legten die *Abgaben* fest. Schreiber notierten alles auf Papyrus.",
			picture: nilometer,
			look: "f1 a1",
		},
		{
			title: "Wasser macht mächtig",
			text: "Gute Ernten brachten *Überschuss*. Damit versorgte der Staat Handwerker, Priester, Beamte und Soldaten. Wer Wasser, Vorräte und Listen kontrollierte, hatte *Macht*: der *Pharao*.",
			picture: surplus,
			look: "0",
			chips: [[c("water", "Wasser"), c("plain", "→"), c("sun", "Überschuss"), c("plain", "→"), c("law", "Macht")]],
		},
	],
	rounds: [
		tune(
			"Du liest das Nilometer ab",
			"Stell die Flut ein und leg *gerechte* Abgaben fest.",
			[FLOOD, DUES],
			[1, 0],
			([f, a]) => `Die Flut ist *${FLOOD.stops[f]}*. Du verlangst *${DUES.stops[a]}* Getreide.`,
			[
				["Schwarzer Schlamm liegt auf allen Feldern. Die Speicher werden *voll*.", ([f, a]) => f === 1 && a === 1, "Nach einer guten Flut wächst viel. Was heißt das für die Abgaben?"],
				["Auf den oberen Feldern kam *kein Wasser* an.", ([f, a]) => f === 0 && a === 0, "Die Flut war schwach, die Ernte wird klein."],
				["Das Wasser reißt *Dämme und Häuser* mit.", ([f, a]) => f === 2 && a === 0, "Zu viel Wasser schadet. Können die Bauern dann viel abgeben?"],
			],
			"Der Pharao ist zufrieden und die Bauern werden satt!",
			{ picture: nilometer, look: ([f, a]) => `f${f} a${a}` },
		),
		place(
			"boxes",
			"Wofür ist die Technik gut?",
			"Ordne zu.",
			[["w", "Wasser nutzen", "water"], ["m", "Messen und Planen", "law"], ["b", "Bauen und Bewegen", "earth"]],
			[
				["Erdwälle halten das Flutwasser auf dem Feld.", "w", "Das Feld soll lange nass bleiben."],
				["Ein Schöpfbalken hebt Eimer um Eimer.", "w", "Das ist der Schaduf."],
				["Eine Treppe mit Strichen zeigt den Wasserstand.", "m", "Hier wird abgelesen und gerechnet."],
				["Seile zeigen, wo ein Feld endet.", "m", "Die Flut hatte die Grenzen verwischt."],
				["Steinblöcke gleiten auf Schlitten über Rampen.", "b", "So entstanden Pyramiden."],
			],
			"Technik im ganzen Land!",
		),
		place(
			"steps",
			"Vom Wasser zur Macht",
			"Was folgt woraus?",
			[["s1", "zuerst", "water"], ["s2", "dann", "land"], ["s3", "danach", "earth"], ["s4", "später", "people"], ["s5", "am Ende", "law"]],
			[
				["Kanäle und Becken bewässern die Felder.", "s1", "Ohne Wasser wächst nichts."],
				["Es wächst mehr, als die Bauern selbst brauchen.", "s2", "Das ist der Überschuss."],
				["Beamte ziehen einen Teil als Abgaben ein.", "s3", "Einsammeln kann man erst nach der Ernte."],
				["Der Staat ernährt damit Priester, Handwerker und Soldaten.", "s4", "Dafür braucht er volle Speicher."],
				["Viele Menschen hängen vom Pharao ab.", "s5", "Das ist das Ergebnis der ganzen Kette."],
			],
			"So stärkte Technik die Herrschaft!",
		),
	],
	tip: "Lass den Schöpfbalken noch einmal arbeiten.",
	practice: [
		type("t1", "Wie heißt der ägyptische *Schöpfbalken* mit Gegengewicht?", ["Schaduf", "der Schaduf", "Schaduff", "Shaduf"], "Schöpfbalken wie der Schaduf sind an manchen Orten bis heute in Gebrauch.", "Das Wort beginnt mit Scha."),
		choice("c1", "Warum mussten die Felder *nach jeder Flut* neu vermessen werden?", "Das Wasser hatte die Grenzen verwischt.", [["Der Pharao wollte jedes Jahr neue Felder.", "Es ging um die alten Felder."], ["Die Seile waren nass geworden.", "Die Seile waren nur das Messgerät."]], "Schlamm bedeckte das Land. Feldmesser spannten Seile und zogen die Grenzen neu.", "Wie sah das Land unter dem Schlamm aus?"),
		tap("t2", "Was *bringt Wasser* aufs Feld?", ["Schaduf", "Nilometer", "Kanal", "Becken mit Erdwällen"], [0, 2, 3], "Das Nilometer misst nur, wie hoch die Flut steht.", "Eines der vier misst nur."),
	],
	bonus: [
		choice("b1", "Das Nilometer zeigt eine sehr *niedrige* Flut.\nEin Beamter verlangt trotzdem *volle* Abgaben.\nWas ist die wahrscheinlichste Folge?", "Die Bauern hungern, und der Pharao verliert Vertrauen.", [["Die Ernte fällt dadurch größer aus.", "Abgaben lassen kein Getreide wachsen."], ["Die Speicher bleiben voll, und das ganze Land ist zufrieden.", "Woher soll das Getreide kommen?"], ["Die nächste Flut steigt höher.", "Die Flut hängt vom Regen weit im Süden ab."]], "Der Pharao sollte für Ordnung und volle Speicher sorgen. Darum nützte ihm das Messen: So konnte er planen.", "Was bleibt den Bauern nach der Abgabe?"),
		type("b2", "Ein Beispiel zum Rechnen:\nEin Schaduf hebt mit jedem Eimer *20 Liter*.\nEin Arbeiter schafft *3 Eimer* in der Minute.\nWie viele *Liter* hebt er in einer Stunde?", ["3600", "3600 l", "3600 Liter", "3.600", "3 600"], "20 · 3 = 60 Liter in der Minute, 60 · 60 = 3600 Liter in der Stunde. So wird aus einem einfachen Hebel eine große Hilfe.", "Rechne erst aus, wie viel er in einer Minute hebt."),
	],
	jobs: ["Beschreibe zwei Techniken, mit denen Wasser aufs Feld kam.", "Warum stärkte die Bewässerung den Pharao?"],
	starts: ["Bei der Nilflut …", "Mit dem Schaduf …", "Den Überschuss …"],
	topic: "Wasser lenken am Nil",
	note: "Der Schaduf hebt Wasser aufs Feld.",
};

const SLOPE: Control = { id: "g", label: "Gefälle", stops: ["bergauf", "leicht bergab", "steil bergab"] };
const BRIDGE: Control = { id: "b", label: "Tal", stops: ["ohne Brücke", "mit Bögen"] };
const ancient: StudioLesson = {
	id: "g6-technik-antike",
	picture: waterway,
	explore: {
		kind: "tune",
		controls: [SLOPE, BRIDGE],
		start: [0, 0],
		look: ([g, b]) => `g${g} b${b}`,
		read: ([g, b]) =>
			g === 0
				? "*Bergauf* fließt kein Wasser. Der Brunnen bleibt leer."
				: b === 0
				? "Das Wasser fließt los und stürzt *ins Tal*. Hier fehlt etwas."
				: g === 2
				? "*Zu steil!* Das Wasser schießt herab und beschädigt die Rinne."
				: "*Geschafft!* Sanft bergab, hoch über das Tal: Der Brunnen sprudelt.",
		goal: ([g, b]) => g === 1 && b === 1,
	},
	finalLook: "g1 b1",
	hook: "In der Stadt ist der Brunnen leer. *Bau* eine Wasserleitung aus den Bergen!",
	found: "*Aquädukte* führten Wasser mit *leichtem Gefälle* über viele Kilometer in die Städte.",
	pieces: [
		{
			title: "Straßen in Schichten",
			text: "Römerstraßen liefen möglichst *gerade* und lagen auf mehreren *Schichten*. Viele hatten statt Pflaster eine Decke aus Kies. *Legionen, Boten und Händler* kamen schnell voran.",
			picture: roadSection,
			look: "4",
		},
		{
			title: "Bogen und Beton",
			text: "Im *Rundbogen* hält der *Schlussstein* alle Steine zusammen. Aus Kalk, Sand, Wasser und Steinen mischten die Römer *Beton*. Daraus ist die Kuppel des *Pantheon* in Rom.",
			picture: arch,
			look: "k1",
		},
		{
			title: "Der Preis der Technik",
			text: "Für Thermen, Schiffe und Schmelzöfen fällte man ganze *Wälder*. Beim Gewinnen von Silber gelangte *Blei* in die Luft. Forschende finden es noch heute im *Eis Grönlands*.",
			picture: smelting,
			look: "blei",
		},
	],
	rounds: [
		place(
			"steps",
			"Bau eine Römerstraße",
			"Beginne *ganz unten* in der Grube.",
			[["s1", "ganz unten", "earth"], ["s2", "darüber", "land"], ["s3", "weiter oben", "sun"], ["s4", "ganz oben", "law"]],
			[
				["große Steine", "s1", "Sie tragen alles andere."],
				["Schotter", "s2", "Hier kann Regenwasser versickern."],
				["feiner Kies mit Mörtel", "s3", "Er macht die Fläche eben und fest."],
				["gewölbtes Pflaster", "s4", "Darauf laufen Menschen, Regen fließt zur Seite ab."],
			],
			"So beschreiben Fachbücher eine besonders gute Römerstraße!",
		),
		place(
			"boxes",
			"Nutzen und Preis",
			"Was half beim *Herrschen*, was im *Alltag*, was schadete der *Umwelt*?",
			[["h", "Herrschaft", "fire"], ["a", "Alltag", "water"], ["u", "Folge für die Umwelt", "land"]],
			[
				["Legionen marschieren schnell an die Grenze.", "h", "Damit hielt Rom seine Provinzen fest."],
				["Trieren mit drei Reihen Ruderern machen Athen zur Seemacht.", "h", "Kriegsschiffe sichern Macht."],
				["Frisches Wasser fließt in Brunnen und Thermen.", "a", "Das merkten die Menschen jeden Tag."],
				["Die Schraube des Archimedes hebt Wasser auf Felder.", "a", "Der griechische Gelehrte half damit den Bauern."],
				["Für die Heizung der Thermen brennen ganze Wälder.", "u", "Was fehlt danach in der Landschaft?"],
				["Schmelzöfen blasen Blei in die Luft.", "u", "Spuren davon liegen im Eis Grönlands."],
			],
			"Technik hat fast immer zwei Seiten!",
		),
		talk(
			"Soll die Straße gebaut werden?",
			"Das Gespräch ist erfunden. *Berate* den Statthalter einer Provinz.",
			"governor",
			"frida",
			[
				["Eine Straße bis an den Rhein? Das ist doch viel zu teuer!", [["Aber Soldaten sind dann in Tagen statt in Wochen dort.", "", true], ["Stimmt, Wege braucht niemand.", "Wie sollen dann Befehle und Waren ankommen?"], ["Bau sie, damit sie Feinde abhält.", "Straßen verbinden. Abhalten sollte der Limes."]]],
				["Gut. Und was haben die Leute in den Dörfern davon?", [["Händler bringen Waren, und sie können selbst mehr verkaufen.", "", true], ["Nichts, nur der Kaiser darf sie benutzen.", "Auch Händler und Reisende nutzten die Straßen."], ["Sie müssen nie mehr arbeiten.", "Denk an Handel, nicht an Wunder."]]],
				["Dann lasse ich den ganzen Wald am Weg fällen.", [["Nur so viel wie nötig. Ohne Wald wird der Boden weggespült.", "", true], ["Ja, Bäume wachsen über Nacht nach.", "Ein Wald braucht viele Jahrzehnte."], ["Wald ist für niemanden wichtig.", "Er liefert Holz und hält den Boden fest."]]],
			],
			"Du denkst weiter als meine Baumeister. Fangen wir an!",
			"Nutzen und Folgen abgewogen: gut beraten!",
		),
	],
	tip: "Bau die Wasserleitung noch einmal.",
	practice: [
		type("t1", "Wie heißen die römischen *Wasserleitungen* mit leichtem Gefälle?", ["Aquädukte", "Aquädukt", "Aquaedukte", "Aquaedukt", "die Aquädukte"], "Aqua ist das lateinische Wort für Wasser.", "Der Anfang heißt Aqua, das ist Latein für Wasser."),
		choice("c1", "Welcher Stein hält einen *Rundbogen* zusammen?", "der Schlussstein ganz oben", [["der Meilenstein am Rand", "Meilensteine zeigten Entfernungen an Straßen."], ["der größte Stein ganz unten", "Unten steht der Bogen nur auf."]], "Er wird zuletzt eingesetzt. Dann drücken sich die Steine gegenseitig fest.", "Er wird als letzter eingesetzt."),
		tap("t2", "Was verdanken wir den *Griechen*?", ["die Triere", "die Wasserschraube des Archimedes", "die Kuppel des Pantheon", "das Netz der Römerstraßen"], [0, 1], "Pantheon und Straßennetz bauten die Römer.", "Zwei der vier stammen aus Rom oder dem Römischen Reich."),
	],
	bonus: [
		type("b1", "Die Wasserleitung nach Nîmes war etwa *50 Kilometer* lang.\nVom Anfang bis zum Ende fiel sie nur ungefähr *12 Meter und 50 Zentimeter*.\nWie viele *Zentimeter* Gefälle sind das auf einen Kilometer?", ["25", "25 cm", "25 Zentimeter"], "1250 cm : 50 = 25 cm. Auf einen ganzen Kilometer ist das kaum zu sehen. So genau konnten römische Baumeister messen!", "Rechne die 12 Meter und 50 Zentimeter zuerst ganz in Zentimeter um."),
		choice("b2", "Im Eis Grönlands gibt es für die Zeit um 100 n. Chr. viel *Blei*, für die Zeit um 260 n. Chr. nur wenig.\nWas könnte der Grund sein?", "In der Krise schmolz man weniger Silber.", [["Das Blei ist im Eis verschwunden.", "Warum sollte es nur in einer Schicht verschwinden?"], ["Um 100 gab es noch keine Münzen.", "Unter Kaiser Trajan prägte man sehr viele Münzen."], ["Um 260 eroberten die Römer Grönland.", "So weit kamen die Römer nie."]], "Im 3. Jahrhundert steckte das Reich in Bürgerkriegen und Geldnot. Das Eis erzählt also dasselbe wie die schlechten Münzen.", "Was geschah im 3. Jahrhundert mit Kaisern und Münzen?"),
	],
	jobs: ["Warum waren Straßen für die Herrschaft Roms so wichtig?", "Beurteile römische Technik: Nutzen und Folgen."],
	starts: ["Auf den Straßen …", "Ein Aquädukt braucht …", "Für die Umwelt bedeutete das …"],
	topic: "Straßen, Bögen und Beton",
	note: "Ein Aquädukt: sanft bergab bis in die Stadt.",
};

const today: StudioLesson = {
	id: "g6-technik-heute",
	picture: questions,
	explore: {
		kind: "choose",
		options: [
			{ text: "Was ändert sich im Alltag?", say: "Du findest den Bus und erreichst Freunde. Aber das Gerät *lenkt auch ab*." },
			{ text: "Wer bestimmt darüber?", say: "Wer die *Daten* hat, hat *Macht*. Kameras können schützen, aber auch überwachen." },
			{ text: "Was kostet es die Natur?", say: "Für Akkus baut man *Metalle* ab. Geräte und Rechenzentren brauchen viel *Strom*." },
		],
	},
	finalLook: "namen",
	hook: "Was steckt hinter einem *Smartphone*? Stell ihm drei Fragen!",
	found: "Mit *drei Fragen* untersuchst du jede Technik: *Alltag, Macht, Umwelt*.",
	pieces: [
		{
			title: "Was gerade neu ist",
			text: "*Navigation* zeigt den Weg, *Künstliche Intelligenz* schreibt Texte und erkennt Bilder. Was sich gerade ändert, liest du in den *Nachrichten*. Diese Lektion hat den Stand *November 2026*.",
			picture: news,
			look: "0",
		},
		{
			title: "Alte und neue Netze",
			text: "Auf *Römerstraßen* reisten Soldaten, Waren und Briefe. Im *Internet* reisen Daten in Sekunden um die Welt. Beides verbindet. Doch das Internet gehört *keinem einzelnen Herrscher*.",
			picture: nets,
			look: "0",
		},
		{
			title: "Wer macht die Regeln?",
			text: "Am Nil führten *Schreiber* die Listen. Heute sammeln *Firmen und Staaten* Daten, zum Nutzen oder zur Überwachung. In einer *Demokratie* reden Bürgerinnen und Bürger über die Regeln mit.",
			picture: watched,
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Frage steckt dahinter?",
			"Ordne die Beispiele zu.",
			[["a", "Alltag", "land"], ["m", "Macht", "fire"], ["u", "Umwelt", "earth"]],
			[
				["Eine App zeigt dir, wann dein Bus kommt.", "a", "Hier wird etwas leichter."],
				["Familien telefonieren per Video mit Verwandten im Ausland.", "a", "Es geht um das Leben zu Hause."],
				["Eine Firma speichert, wo Millionen Menschen gerade sind.", "m", "Wer weiß hier sehr viel über andere?"],
				["Ein Staat lässt Kameras Gesichter erkennen.", "m", "Wer beobachtet hier wen?"],
				["Für Akkus gräbt man in Bergwerken nach Metall.", "u", "Was geschieht mit der Landschaft?"],
				["Rechenzentren brauchen Strom und Kühlwasser.", "u", "Auch unsichtbare Technik verbraucht etwas."],
			],
			"Drei Fragen, die immer passen!",
		),
		place(
			"boxes",
			"Straße oder Internet?",
			"Vergleiche zwei *Netze* aus zwei Zeiten.",
			[["r", "nur Römerstraßen", "earth"], ["b", "beide", "people"], ["i", "nur Internet", "water"]],
			[
				["Das Netz verbindet Menschen in einem großen Gebiet.", "b", "Denk an Boten und an Nachrichten."],
				["Wer das Netz kontrolliert, gewinnt Macht.", "b", "Das galt für Kaiser und gilt für große Firmen."],
				["Eine Nachricht aus Rom braucht Wochen bis nach Britannien.", "r", "Zu Fuß und zu Pferd geht es langsam."],
				["Ein einziger Herrscher lässt es bauen und nutzt es für sein Heer.", "r", "Wer herrschte über das ganze Netz?"],
				["Es reicht um die ganze Welt.", "i", "Welches Netz hört nicht am Meer auf?"],
			],
			"Verglichen, aber nicht gleichgesetzt!",
		),
		talk(
			"Kameras auf dem Pausenhof?",
			"Das Gespräch ist erfunden. *Frag nach*, bevor du urteilst.",
			"worker",
			"frida",
			[
				["Wir hängen Kameras auf. Dann ist alles sicher!", [["Wer darf die Bilder sehen, und wie lange bleiben sie gespeichert?", "", true], ["Welche Farbe haben die Kameras?", "Die Farbe sagt nichts über Macht."], ["Prima, dann muss niemand mehr nachdenken.", "Gerade jetzt lohnt sich das Nachfragen."]]],
				["Das weiß ich nicht. Ist das wichtig?", [["Ja. Wer die Bilder hat, weiß, wer sich mit wem trifft.", "", true], ["Nein, Bilder verraten nie etwas.", "Man erkennt Gesichter und Freundschaften."], ["Nur wenn die Bilder hübsch sind.", "Es geht um Daten über Menschen."]]],
				["Und wer soll das entscheiden?", [["Alle zusammen: Schule, Eltern und wir, nach dem Gesetz.", "", true], ["Der, der die Kameras verkauft.", "Er verdient daran."], ["Niemand, Technik entscheidet von selbst.", "Regeln machen immer Menschen."]]],
			],
			"Dann setzen wir uns erst einmal zusammen.",
			"Gute Fragen sind der Anfang jeder Entscheidung.",
		),
	],
	tip: "Tipp die drei Kreise im Bild noch einmal an.",
	practice: [
		type("t1", "Drei Fragen an jede Technik: Alltag, Macht und …? *Welche fehlt?*", ["Umwelt", "die Umwelt", "Natur"], "Rohstoffe, Strom und Abfall gehören immer dazu.", "Denk an das Bergwerk im Bild."),
		choice("c1", "Wer hatte im alten Ägypten Macht, weil er die *Aufzeichnungen* führte?", "die Beamten und Schreiber", [["die Bauern", "Sie lieferten Abgaben ab, führten aber keine Listen."], ["die Händler aus Rom", "Rom spielte im alten Ägypten noch keine Rolle."]], "Wer aufschreibt, was andere besitzen und abgeben, hat Einfluss. Das gilt auch für Daten.", "Sie konnten lesen und schreiben."),
		tap("t2", "Was belastet die *Umwelt*?", ["Bergwerke für das Metall in Akkus", "ein ausgeliehenes Buch", "Strom für Rechenzentren", "alte Handys im Müll"], [0, 2, 3], "Metall wird abgebaut, Rechenzentren brauchen Strom und Kühlwasser, und im Müll gehen Rohstoffe verloren.", "Eines davon benutzen viele Menschen nacheinander."),
	],
	bonus: [
		choice("b1", "Ein Kaiser lässt seinen Namen groß auf einen Aquädukt schreiben.\nDu stellst *deine drei Fragen*. Welche Antwort gehört zur Frage nach der *Macht*?", "Jeder, der Wasser holt, sieht, wem er es verdankt.", [["Der Weg zum Wasser wird viel kürzer.", "Das ist die Frage nach dem Alltag."], ["Für den Bau fehlen danach viele Bäume.", "Das ist die Frage nach der Umwelt."], ["Das Wasser fließt mit leichtem Gefälle.", "Das erklärt, wie die Technik funktioniert."]], "Die drei Fragen passen auf jede Zeit. Mit Bauwerken warben Herrscher für sich, so wie heute Firmen mit ihrem Namen.", "Wer gewinnt durch die Inschrift Ansehen?"),
		tap("b2", "Eine Firma wirbt: „Unser Programm schreibt dir alle Texte. *Kostenlos!*“\nWelche *zwei* Fragen decken auf, was dahintersteckt?", ["Womit verdient die Firma dann ihr Geld?", "Seit wann gibt es Computer?", "Was geschieht mit dem, was ich eintippe?", "Wie viele Texte schafft es am Tag?"], [0, 2], "Was nichts kostet, bezahlst du oft mit deinen Daten oder mit deiner Aufmerksamkeit.", "Frag nach Geld und nach Daten."),
	],
	jobs: ["Untersuche eine Technik von heute mit den drei Fragen.", "Vergleiche Römerstraßen und Internet."],
	starts: ["Im Alltag …", "Macht hat, wer …", "Für die Umwelt bedeutet das …"],
	topic: "Drei Fragen an die Technik",
	note: "Alltag, Macht, Umwelt: drei Fragen an jede Technik.",
};

export const TECHNOLOGY: StudioLesson[] = [survival, egypt, ancient, today];
