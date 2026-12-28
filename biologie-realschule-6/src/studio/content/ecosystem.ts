// Lernbereich 4: the hedge beside the camp, its animals and its future.
import {
	ant, bottle, chain, fiveBugs, foodWeb, hedgeLife, indicators, leafYear, oneTree, plans, pyramid, shade, SHADE, twoLives, twoPhotos, wetDays, yearHedge,
} from "../scenes/ecosystem";
import type { StudioLesson } from "../types";
import { c, choice, order, place, spot, talk, tap, tune, type } from "./make";

const habitat: StudioLesson = {
	id: "b6-lebensraum",
	picture: hedgeLife,
	explore: {
		kind: "finds",
		spots: [
			{ id: "licht", x: 90, y: 74, r: 52, label: "gelbe Sonne", ask: "Oben links:", answer: "*Licht*. Es lebt nicht und bestimmt doch, was hier wächst." },
			{ id: "boden", x: 400, y: 368, r: 26, w: 170, label: "brauner Streifen ganz unten", ask: "Ganz unten:", answer: "*Boden*, feucht und kühl. Auch er lebt nicht." },
			{ id: "strauch", x: 380, y: 236, r: 60, w: 130, label: "große grüne Sträucher", ask: "In der Mitte:", answer: "*Sträucher*. Sie leben und geben Futter und Schutz." },
			{ id: "amsel", x: 480, y: 84, r: 44, w: 64, label: "schwarzer Vogel oben auf der Hecke", ask: "Ganz oben:", answer: "eine *Amsel*. Sie frisst Beeren und brütet hier." },
			{ id: "assel", x: 652, y: 262, r: 34, w: 60, label: "kleines graues Tier auf dem Laub", ask: "Auf dem Laub:", answer: "eine *Assel*. Sie braucht den feuchten Boden." },
		],
	},
	finalLook: "0 licht boden strauch amsel assel",
	hook: "Nur eine Hecke? Von wegen! Tipp an, was *alles* dazugehört.",
	found: "*Blau* ist unbelebt, *grün* ist lebendig. Beides zusammen ist ein *Ökosystem*.",
	pieces: [
		{
			title: "Zwei Hälften, ein Ganzes",
			text: "Der Lebensraum heißt *Biotop*. Alle Lebewesen darin heißen *Biozönose*. Zusammen sind sie das *Ökosystem*.",
			chips: [[c("water", "Biotop"), c("plain", "+"), c("plant", "Biozönose"), c("plain", "="), c("mind", "Ökosystem")]],
			look: "0 licht boden strauch amsel assel",
		},
		{
			title: "Was wirkt hier ein?",
			text: "Licht, Wasser, Wärme und Boden sind *abiotische* Faktoren. Fressfeinde, Futter und Konkurrenz sind *biotische*. „Bio“ heißt Leben.",
			chips: [
				[c("water", "Licht, Wasser, Boden", "abiotisch")],
				[c("plant", "Feinde, Futter, Konkurrenz", "biotisch")],
			],
		},
		{
			title: "Von Menschen gepflanzt",
			text: "Diese Hecke steht in einer *Kulturlandschaft*. Menschen haben sie gepflanzt, und trotzdem leben viele Arten darin. In der *Wildnis* greift kaum jemand ein.",
			look: "0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Biotop oder Biozönose?",
			"Was ist unbelebt, was gehört zur Lebensgemeinschaft?",
			[["b", "Biotop", "water"], ["l", "Biozönose", "plant"]],
			[
				["die Temperatur am Boden", "b", "Eine Temperatur lebt nicht."],
				["der Haselstrauch", "l", "Auch Pflanzen sind Lebewesen."],
				["das Regenwasser", "b", "Wasser ist eine unbelebte Bedingung."],
				["Pilze im alten Laub", "l", "Pilze leben, auch wenn sie keine Tiere sind."],
				["das Licht am Mittag", "b", "Licht ist ein abiotischer Faktor."],
				["die Amsel im Nest", "l", "Sie frisst, brütet und singt."],
			],
			"Unbelebt links, lebendig rechts.",
		),
		place(
			"rows",
			"Wer beeinflusst wen?",
			"Welche Beziehung steckt dahinter?",
			[["n", "Nahrung", "animal"], ["s", "Schutz", "plant"], ["k", "Konkurrenz", "body"], ["b", "Die Hecke verändert ihr Biotop.", "water"]],
			[
				["Die Amsel pickt rote Beeren.", "n", "Hier geht es ums Fressen."],
				["Ein Nest liegt zwischen Dornen versteckt.", "s", "Katzen kommen dort kaum hin."],
				["Zwei Sträucher drängen sich zum Licht.", "k", "Beide wollen dasselbe."],
				["Im Schatten bleibt der Boden feucht.", "b", "Etwas Lebendiges verändert etwas Unbelebtes."],
			],
			"Alles hängt zusammen.",
		),
		tune(
			"Hecke wächst",
			"Mittag im Juli, immer derselbe Platz. Die Werte sind *erfunden*.",
			[{ id: "h", label: "Hecke", stops: ["keine", "klein", "dicht"] }],
			[1],
			([h]) => `Der Boden hat *${SHADE[h][0]} °C* und ist *${SHADE[h][1]}*. Asseln: *${["keine", "eine", "drei"][h]}*.`,
			[
				["Zeig den Platz, an dem es für Asseln *zu trocken* ist.", ([h]) => h === 0, "Wo brennt die Sonne auf den Boden?"],
				["Zeig den *kühlsten* Boden.", ([h]) => h === 2, "Viel Schatten hält den Boden kühl."],
				["Zeig den Platz mit *23 °C*.", ([h]) => h === 1, "Der Wert liegt zwischen den beiden anderen."],
			],
			"Mehr Schatten, kühler und feuchter Boden, mehr Asseln.",
			{ picture: shade },
		),
	],
	tip: "*Bio*top oder *Bio*zönose: Welches der beiden ist der *Ort*?",
	slips: [
		"Tiere gehören zur Lebensgemeinschaft, der Biozönose.",
		"Auch Pflanzen leben. Sie gehören zur Biozönose.",
	],
	practice: [
		type("t1", "Amsel, Assel, Hasel und Pilze leben in derselben Hecke.\nWie heißt diese Lebensgemeinschaft mit dem Fachwort?", ["Biozönose", "die Biozönose", "Biozoenose"], "Zur Biozönose gehören alle Lebewesen eines Lebensraums.", "Das Wort beginnt mit *Bio* und endet mit *zönose*."),
		choice("c1", "Unter der Hecke ist es dunkel und feucht. Daneben, in der Sonne, findest du keine Asseln.\nWas passt dazu?", "Asseln brauchen feuchte Plätze.", [["Asseln fressen nur Beeren.", "Über ihr Futter sagt die Beobachtung nichts."], ["Asseln haben die Hecke gebaut.", "Hecken wachsen, sie werden nicht von Asseln gebaut."], ["Sonne zieht Asseln an.", "In der Sonne waren keine."]], "Asseln trocknen leicht aus. Das Biotop bestimmt mit, wer dort leben kann.", "Was ist unter der Hecke anders als daneben?"),
		tap("t2", "Welche Faktoren sind *abiotisch*, also unbelebt?", ["Wind", "Fressfeinde", "Regen", "Bodenart"], [0, 2, 3], "Fressfeinde sind Lebewesen, also ein biotischer Faktor.", "Die Vorsilbe *a* bedeutet hier „nicht“."),
	],
	bonus: [
		choice("b1", "Emil misst unter der Hecke um 7 Uhr 14 °C und daneben um 13 Uhr 26 °C. Er sagt: „Die Hecke kühlt um 12 Grad.“\nWas ist sein Fehler?", "Er hat zu verschiedenen Zeiten gemessen.", [["Er hat falsch gerechnet.", "26 − 14 = 12 stimmt."], ["Er hätte besser im Winter gemessen, nicht im Sommer.", "Die Jahreszeit ist nicht das Problem."], ["Eine Hecke kann gar nicht kühlen.", "Doch, durch Schatten. Aber wie viel, weiß Emil noch nicht."]], "Am Morgen ist es überall kühler. Emil muss an beiden Plätzen zur selben Zeit messen.", "Was war außer dem Platz noch verschieden?"),
		order("b2", "Ordne die Kette. Sie beginnt mit der Hecke und endet bei der Amsel.", ["Die Hecke wirft Schatten.", "Der Boden bleibt feucht.", "Regenwürmer leben nahe der Oberfläche.", "Die Amsel findet leicht Futter."], "Lebendiges verändert Unbelebtes, und das wirkt auf andere Lebewesen zurück.", "Was ist die erste Folge der Hecke?"),
	],
	jobs: [
		"Beschreibe eine Hecke als Ökosystem.",
		"Kühler und feuchter unter der Hecke? Plane eine Messung.",
	],
	starts: ["Unbelebt sind …", "Zur Lebensgemeinschaft gehören …", "Beides hängt zusammen, denn …"],
	topic: "Die Hecke als Ökosystem",
	note: "Unbelebtes und Lebendiges gehören zusammen.",
};

const seasons: StudioLesson = {
	id: "b6-jahreszeiten",
	picture: yearHedge,
	explore: {
		kind: "slide",
		from: "April",
		to: "Dezember",
		label: "Monat an der Hecke",
		stops: [
			"*April:* Die Schlehe blüht weiß, das erste Laub treibt aus. Die Tage werden *länger*.",
			"*Juni:* Dichtes Laub verdeckt ein Nest. Hell ist es bis nach *neun Uhr* abends.",
			"*Oktober:* Bunte Blätter fallen, *Beeren* sind reif. Viele Zugvögel sind fort.",
			"*Dezember:* Alles kahl. Der Boden ist gefroren, die Knospen *warten*.",
		],
		goal: 3,
	},
	finalLook: "2",
	hook: "Dieselbe Hecke, *vier* Monate. Schieb dich durch das Jahr!",
	found: "Nächsten April blüht sie wieder. Das ist ein *Jahresrhythmus*.",
	pieces: [
		{
			title: "Das kommt jedes Jahr",
			text: "*Tageslänge*, Wärme und Wasser ändern sich mit der Jahreszeit. Pflanzen treiben aus und werfen Laub ab, Tiere brüten, ziehen fort oder ruhen.",
			chips: [[c("light", "April"), c("plant", "Juni"), c("animal", "Oktober"), c("water", "Dezember")]],
			look: "0",
		},
		{
			title: "Das bleibt anders",
			text: "Langfristiger *Wandel* zeigt sich erst über *viele Jahre*. Hier steht in der Senke jeden Juni seltener Wasser.",
			picture: wetDays,
			look: "0",
		},
		{
			title: "Fair vergleichen",
			text: "Vergleiche immer *dieselbe Jahreszeit*, denselben Ort und dieselbe Methode. *Warum* sich etwas ändert, brauchst du extra Daten.",
			picture: twoPhotos,
			look: "j1 m0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Rhythmus oder Wandel?",
			"Kommt es jedes Jahr wieder? Oder ändert es sich über viele Jahre?",
			[["r", "Jahresrhythmus", "plant"], ["w", "langfristiger Wandel", "body"]],
			[
				["Im Herbst fällt das Laub.", "r", "Im Frühling ist es wieder da."],
				["Seit zehn Jahren wird die Senke jeden Sommer trockener.", "w", "Zehn Jahre sind mehr als eine Jahreszeit."],
				["Im März kommen die Stare zurück.", "r", "Das tun sie jedes Jahr."],
				["Wo 1990 Wiese war, stehen heute 40 Häuser.", "w", "Die Häuser verschwinden im Herbst nicht wieder."],
				["Im Januar ist der Weiher zugefroren.", "r", "Im Frühling taut er auf."],
			],
			"Wiederkehren oder bleiben: Das ist der Unterschied.",
		),
		place(
			"boxes",
			"Lies die Säulen",
			"Die Zahlen sind *erfunden*. Was zeigt das Diagramm, was zeigt es *nicht*?",
			[["j", "zeigt es", "plant"], ["n", "zeigt es nicht", "plain"]],
			[
				["2017 stand den ganzen Juni über Wasser in der Senke.", "j", "Der Juni hat 30 Tage. Lies die erste Säule."],
				["2025 waren es nur noch 4 Tage.", "j", "Lies die letzte Säule."],
				["Schuld ist die neue Straße.", "n", "Von einer Straße steht nichts im Diagramm."],
				["Von Säule zu Säule wurden es weniger Tage.", "j", "Vergleiche die Höhen der Säulen."],
				["Im Dezember ist die Senke voll.", "n", "Gezählt wurde nur im Juni."],
			],
			"Ablesen darfst du. Ursachen brauchen eigene Belege.",
			wetDays,
		),
		tune(
			"Das passende Foto",
			"Links hängt ein Foto vom *Juni 2015*. Wähle rechts das Foto, das zur Frage passt.",
			[
				{ id: "j", label: "Jahr", stops: ["2015", "2025"] },
				{ id: "m", label: "Monat", stops: ["Juni", "Dezember"] },
			],
			[0, 0],
			([j, m]) => ["Das ist *zweimal dasselbe* Foto.", "Nur der *Monat* ist anders.", "Nur das *Jahr* ist anders.", "*Beides* ist anders: Daraus kannst du wenig schließen."][j * 2 + m],
			[
				["Was ändert sich *im Lauf eines Jahres*?", ([j, m]) => j === 0 && m === 1, "Das Jahr bleibt gleich, der Monat wechselt."],
				["Was hat sich in *zehn Jahren* geändert?", ([j, m]) => j === 1 && m === 0, "Vergleiche Juni mit Juni."],
				["Zeig den Vergleich, der *unfair* ist.", ([j, m]) => j === 1 && m === 1, "Zwei Dinge gleichzeitig sind verschieden."],
			],
			"Eine Frage, ein Unterschied: So wird der Vergleich fair.",
			{ picture: twoPhotos },
		),
	],
	tip: "Was passiert jedes Jahr wieder?",
	slips: [
		"Ein einziges Foto zeigt nur einen Augenblick.",
		"Zwischen Juli und Januar ist es immer verschieden warm. Das ist die Jahreszeit.",
	],
	practice: [
		choice("c1", "Du willst wissen, ob in einem Bach über die Jahre weniger Fische leben.\nWas zählst du?", "jeden Mai dieselbe Stelle", [["einmal im Mai, einmal im Januar", "So siehst du nur den Unterschied zwischen Jahreszeiten."], ["jedes Jahr eine andere Stelle", "Dann vergleichst du verschiedene Orte."], ["einmal ganz genau", "Mit einer Zählung kannst du keinen Wandel erkennen."]], "Gleicher Monat, gleiche Stelle, mehrere Jahre: So bleiben die Zahlen vergleichbar.", "Was muss gleich bleiben, was darf sich ändern?"),
		tap("t2", "Was ändert sich in Bayern *jedes Jahr* mit den Jahreszeiten?", ["die Tageslänge", "die Temperatur", "die Höhe der Zugspitze", "das Laub der Buchen"], [0, 1, 3], "Der Berg bleibt gleich hoch. Alles andere wechselt im Jahreslauf.", "Was sieht im Juli anders aus als im Januar?"),
		type("t1", "In einer Senke stand im Juni 2017 an 30 Tagen Wasser, im Juni 2025 an 4 Tagen.\nUm wie viele Tage ist es weniger?", ["26", "26 Tage", "um 26 Tage", "um 26"], "30 − 4 = 26. Beide Male wurde im Juni gezählt, also ist der Vergleich fair.", "Zieh die kleinere Zahl von der größeren ab."),
	],
	bonus: [
		choice("b1", "Nach dem Fällen der Uferbäume hat der Bach im August 21 °C. Ein altes Bild zeigt ihn im Januar mit Eis. Emil ruft: „Das Fällen hat ihn so warm gemacht!“\nWas fehlt ihm?", "Messwerte aus einem August davor", [["ein schöneres Foto vom Eis", "Ein Foto misst keine Temperatur."], ["ein Bild vom nächsten Januar", "Auch das ist wieder Winter."], ["die Namen der gefällten Bäume", "Die Arten erklären die Temperatur nicht."]], "Emil vergleicht Sommer mit Winter. Erst August gegen August zeigt, ob der Bach wärmer wurde. Ein Bach mit Bäumen als Vergleich hilft auch.", "Welche zwei Dinge sind bei Emil gleichzeitig verschieden?"),
		order("b2", "Ein Forscherteam vermutet: „Unsere Wiese blüht heute *früher* als vor 20 Jahren.“\nOrdne die Schritte der Untersuchung.", ["Frage festlegen: Wann öffnet sich die erste Blüte?", "Jedes Jahr am selben Ort den Tag notieren.", "Die Tage aus allen Jahren vergleichen.", "Erst dann nach Ursachen suchen."], "Zuerst zeigen, *dass* sich etwas ändert, dann fragen, *warum*.", "Kann man die Ursache suchen, bevor man weiß, ob sich etwas ändert?"),
	],
	jobs: [
		"Wenig, viel, kein Laub: Was zeigt die Reihe, was nicht?",
		"Sommerbach und Winterfoto: Prüfe den Vergleich.",
	],
	starts: ["Die Reihe zeigt …", "Das ist ein …, weil …", "Für viele Jahre brauche ich …"],
	topic: "Jahreslauf und langfristiger Wandel",
	note: "Die Hecke im Oktober.",
};

const niches: StudioLesson = {
	id: "b6-nischen",
	picture: oneTree,
	explore: {
		kind: "choose",
		options: [
			{ text: "Amsel", say: "Sie sucht am *Boden* nach Würmern. Oben im Baum singt sie nur.", at: [160, 320, 56] },
			{ text: "Kohlmeise", say: "Sie pickt *Raupen* von den Zweigen und brütet in Baumhöhlen.", at: [250, 146, 48] },
			{ text: "Raupe", say: "Der Eichenwickler frisst *Eichenblätter*. Er schlüpft, wenn sie frisch sind.", at: [690, 172, 40, 62] },
			{ text: "Fledermaus", say: "Tags schläft sie. Erst *nachts* jagt sie Mücken über dem Baum.", at: [520, 216, 40] },
		],
	},
	finalLook: "2",
	hook: "Vier Tiere an *einer* Eiche. Warum streiten sie nicht ums Futter?",
	found: "Anderes Futter, andere Zeit: Jede Art hat ihre *eigene Nische*.",
	pieces: [
		{
			title: "Mehr als eine Adresse",
			text: "Eine *ökologische Nische* umfasst *alles*, was eine Art zum Leben braucht. Dazu gehören auch ihre Beziehungen.",
			chips: [
				[c("animal", "Futter"), c("light", "Tageszeit"), c("water", "Feuchte, Wärme")],
				[c("plant", "Platz für Junge"), c("body", "Feinde")],
			],
		},
		{
			title: "Gebaut für ihre Nische",
			text: "Der spitze Schnabel der Meise passt zu Raupen, die Ohren der Fledermaus zur Nacht. Das sind *Angepasstheiten*. Kein Tier hat sie sich *gewünscht*.",
			look: "4",
		},
		{
			title: "Pflanzen als Zeiger",
			text: "Manche Arten zeigen, wie ein Ort ist. *Brennnesseln* lieben nährstoffreichen Boden, *Moos* mag es feucht. Solche *Zeigerorganismen* sind Hinweise, keine Beweise.",
			picture: indicators,
			look: "0",
		},
	],
	rounds: [
		place(
			"rows",
			"Die Nische der Kohlmeise",
			"Ordne die Karten den Teilen ihrer Nische zu.",
			[["f", "Futter", "animal"], ["b", "Platz für Junge", "plant"], ["z", "Tageszeit", "light"], ["e", "Feind", "body"]],
			[
				["Raupen, im Winter auch Samen", "f", "Wovon wird sie satt?"],
				["Baumhöhle oder Nistkasten", "b", "Wo liegt ihr Nest?"],
				["Sie sucht im Hellen.", "z", "Wann ist sie unterwegs?"],
				["Der Sperber jagt sie.", "e", "Vor wem muss sie sich hüten?"],
			],
			"Vier Teile, eine Nische.",
		),
		spot(
			"Welche Stelle?",
			"Vier Stellen im Garten. Was verraten die *Zeigerpflanzen*?",
			"0",
			[["moos", 106, 230, "Mauer mit grünen Polstern", 100, 84], ["nessel", 318, 270, "hohe grüne Pflanzen am Kompost", 70, 84], ["flechte", 514, 190, "Baumstamm mit grauen und gelben Krusten", 120, 46], ["binse", 694, 290, "dünne Halme im Nassen", 76, 82]],
			[
				["„Hier ist es *schattig und feucht*.“ Darauf deutet *Moos*.", "moos", "Such grüne Polster auf Steinen."],
				["„Hier steckt viel *Dünger* im Boden.“ Darauf deuten *Brennnesseln*.", "nessel", "Such hohe Pflanzen mit gezackten Blättern."],
				["„Hier steht der Boden *unter Wasser*.“ Darauf deuten *Binsen*.", "binse", "Such dünne, runde Halme."],
				["„Hier ist die *Luft* wohl recht sauber.“ Darauf deuten *Flechten* in vielen Formen.", "flechte", "Such Krusten auf der Rinde."],
			],
			"Du kannst einen Ort lesen, ohne zu messen!",
			indicators,
		),
		place(
			"boxes",
			"Hinweis oder Beweis?",
			"An einer Mauer wächst viel Moos. Was darfst du sagen?",
			[["d", "darf ich sagen", "plant"], ["z", "geht zu weit", "body"]],
			[
				["Hier ist es wohl oft feucht.", "d", "Das Wort „wohl“ zeigt: Es ist ein Hinweis."],
				["Hier fließt immer sauberes Wasser.", "z", "Ob Wasser fließt und sauber ist, zeigt Moos nicht."],
				["Ich messe die Feuchte nach.", "d", "So wird aus dem Hinweis ein Beleg."],
				["Das Moos wollte in den Schatten.", "z", "Pflanzen haben keinen bewussten Wunsch."],
				["Ich schaue nach einer Woche noch einmal.", "d", "Wiederholen macht die Aussage sicherer."],
			],
			"Zeiger geben Tipps. Messen gibt Sicherheit.",
		),
	],
	tip: "Ist die Nische nur ein *Ort*? Denk an die vier Tiere.",
	slips: [
		"Alle vier haben dieselbe Adresse, aber nicht dieselbe Nische.",
		"Gebaut wird eine Nische nicht. Das Wort ist ein Bild.",
	],
	practice: [
		choice("c1", "Eine Raupe frisst Kohlblätter, der fertige Kohlweißling saugt Nektar.\nWas ist der Vorteil?", "Junge und Alte nehmen sich nichts weg.", [["Die Raupe lernt so das Fliegen.", "Fliegen kommt mit der Verwandlung, nicht mit dem Futter."], ["Der Falter wird dadurch größer.", "Ein fertiger Falter wächst nicht mehr."], ["Raupe und Falter sind dann zwei verschiedene Arten.", "Es ist dasselbe Tier in zwei Lebensabschnitten."]], "Verschiedenes Futter heißt: weniger Konkurrenz in der eigenen Art.", "Was wäre, wenn beide dasselbe fressen würden?"),
		tap("t2", "Was gehört zur *Nische* des Igels?", ["Er heißt auf Englisch hedgehog.", "Er frisst Käfer und Schnecken.", "Er ist nachts unterwegs.", "Er braucht Laub für den Winter."], [1, 2, 3], "Futter, Zeit und Winterplatz gehören dazu. Der englische Name ist für den Igel egal.", "Was braucht der Igel zum Leben?"),
		type("t1", "Diese Pflanze wächst dort, wo viel Dünger im Boden ist. Wer sie anfasst, bekommt juckende Quaddeln.\nWie heißt sie?", ["Brennnessel", "Brennnesseln", "Brennessel", "die Brennnessel", "Brenn-Nessel"], "Brennnesseln zeigen nährstoffreichen Boden an, zum Beispiel am Kompost.", "Sie *brennt* auf der Haut."),
	],
	bonus: [
		choice("b1", "Im Park jagen *Turmfalke* und *Waldohreule* beide Mäuse, am selben Ort.\nWarum kommen sie sich kaum in die Quere?", "Einer jagt am Tag, eine in der Nacht.", [["Einer frisst Mäuse nur zum Spaß.", "Beide leben davon."], ["Sie sind befreundet und teilen jede Maus.", "Tiere verschiedener Arten teilen ihre Beute nicht absichtlich."], ["Eulen brauchen kein Futter.", "Jedes Tier braucht Futter."]], "Gleiches Futter, gleicher Ort, aber andere Zeit: Die Nischen unterscheiden sich.", "Ort und Futter sind gleich. Was bleibt übrig?"),
		choice("b2", "Zwei Käferarten fressen dieselben Blätter, zur selben Zeit, am selben Strauch. Das Futter wird knapp.\nWas ist auf Dauer am wahrscheinlichsten?", "Eine Art wird dort seltener.", [["Beide Arten werden häufiger.", "Bei knappem Futter? Wovon sollen sie leben?"], ["Die Käfer einigen sich auf Zeiten.", "Käfer treffen keine Absprachen."], ["Der Strauch wächst doppelt so schnell.", "Angefressene Sträucher wachsen eher langsamer."]], "Bei gleicher Nische ist die Konkurrenz am größten. Oft setzt sich eine Art durch.", "Wie groß ist die Konkurrenz, wenn alles gleich ist?"),
	],
	jobs: [
		"Beschreibe drei Teile der Nische einer Raupe.",
		"Moos an der Mauer: Was zeigt es, was beweist es nicht?",
	],
	starts: ["Zur Nische gehört …", "Außerdem braucht sie …", "Der Ort allein …"],
	topic: "Warum eine Eiche für viele reicht",
	note: "Die Meise sucht Raupen, die Amsel Würmer.",
};

const PHASE = [
	["*Eier*, abgelegt auf einem Blatt.", "*Raupe*: Sie frisst und frisst und hat keine Flügel.", "*Puppe*: Innen wird alles umgebaut.", "*Falter*: Er hat Flügel und saugt Nektar."],
	["*Eier*, versteckt im Boden.", "*Junge Larve*: Sie sieht schon aus wie eine kleine Heuschrecke. Flügel fehlen.", "*Ältere Larve*: Nach mehreren Häutungen sind kurze Flügel da.", "*Erwachsen*: Die Flügel sind lang."],
];
const insects: StudioLesson = {
	id: "b6-insekten",
	picture: ant,
	explore: {
		kind: "finds",
		spots: [
			{ id: "kopf", x: 220, y: 190, r: 52, w: 60, label: "großer runder Teil links mit Auge", ask: "Vorn:", answer: "der *Kopf* mit Augen und Mundwerkzeugen." },
			{ id: "fuehler", x: 150, y: 66, r: 38, w: 62, label: "zwei geknickte Fäden ganz oben links", ask: "Ganz oben:", answer: "zwei *Fühler*. Damit riecht und tastet sie." },
			{ id: "brust", x: 376, y: 200, r: 34, w: 72, label: "schmaler Teil in der Mitte", ask: "In der Mitte:", answer: "die *Brust*. Hier sitzen alle Beine." },
			{ id: "beine", x: 390, y: 320, r: 44, w: 190, label: "mehrere lange Beine unten", ask: "Zähl die Beine:", answer: "*Sechs*, also drei Paare. Das hat jedes erwachsene Insekt." },
			{ id: "leib", x: 596, y: 184, r: 66, w: 106, label: "dicker gestreifter Teil rechts", ask: "Hinten:", answer: "der *Hinterleib*. Darin liegen Darm und Herz." },
		],
	},
	finalLook: "0 kopf brust beine leib",
	hook: "Eine Ameise, so groß wie ein Hund! Tipp ihre *fünf* Teile an.",
	found: "Drei Teile, sechs Beine: So sind *alle* erwachsenen Insekten gebaut.",
	pieces: [
		{
			title: "Der Bauplan",
			text: "*Kopf*, *Brust*, *Hinterleib*. Drei Beinpaare an der Brust, meist zwei Fühler. *Flügel* haben viele, aber nicht alle. Spinnen haben *acht* Beine.",
			look: "0 kopf brust leib",
		},
		{
			title: "Mit oder ohne Puppe",
			text: "Schmetterlinge haben eine *Puppe*, Heuschrecken nicht. Ihre Larven ähneln schon früh den Eltern.",
			chips: [
				[c("plain", "Ei"), c("plain", "→"), c("plant", "Raupe"), c("plain", "→"), c("mind", "Puppe"), c("plain", "→"), c("animal", "Falter")],
				[c("plain", "Ei"), c("plain", "→"), c("plant", "Larven"), c("plain", "→"), c("animal", "Heuschrecke")],
			],
		},
		{
			title: "Klein, aber wichtig",
			text: "Insekten *bestäuben* Blüten, *zersetzen* Laub und sind *Futter* für Vögel, Igel und Fledermäuse. Ohne sie fehlt vielen Arten die Nahrung.",
			picture: twoLives,
			look: "a0 s3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Insekt oder nicht?",
			"Zähl im Bild die *Beine* der Tiere A bis E.",
			[["i", "Insekt", "animal"], ["n", "kein Insekt", "plain"]],
			[
				["Tier A", "i", "Zähl links und rechts zusammen: Es sind sechs."],
				["Tier B", "n", "Zähl nach: vier links, vier rechts."],
				["Tier C", "n", "Hier sind es auf jeder Seite sieben."],
				["Tier D", "i", "Auf jeder Seite sind drei Beine."],
				["Tier E", "n", "So viele Beine hat kein Insekt."],
			],
			"Käfer und Ameise sind Insekten. Spinne, Assel und Hundertfüßer nicht.",
			fiveBugs,
		),
		place(
			"steps",
			"Ein Falter entsteht",
			"Bring die Abschnitte in die richtige Reihenfolge.",
			[["s1", "zuerst", "plain"], ["s2", "dann", "plant"], ["s3", "danach", "mind"], ["s4", "zuletzt", "animal"]],
			[
				["Das Weibchen legt Eier auf ein Blatt.", "s1", "So beginnt jedes Insektenleben."],
				["Eine Raupe schlüpft und frisst.", "s2", "Sie kommt aus dem Ei."],
				["Die Raupe wird zur Puppe und ruht.", "s3", "Erst muss sie sich satt gefressen haben."],
				["Ein Falter schlüpft und entfaltet seine Flügel.", "s4", "Er kommt aus der Puppe."],
			],
			"Eine vollständige Verwandlung!",
		),
		tune(
			"Zwei Wege ins Leben",
			"Wähle Tier und Lebensabschnitt.",
			[
				{ id: "a", label: "Tier", stops: ["Schmetterling", "Heuschrecke"] },
				{ id: "s", label: "Abschnitt", stops: ["1", "2", "3", "4"], slider: true },
			],
			[0, 0],
			([a, s]) => PHASE[a][s],
			[
				["Zeig den Abschnitt, den *nur* der Schmetterling hat.", ([a, s]) => a === 0 && s === 2, "Er hängt still an einem Zweig."],
				["Zeig eine *junge Heuschrecke*, der die Flügel noch fehlen.", ([a, s]) => a === 1 && s === 1, "Sie ist schon geschlüpft, aber noch ganz klein."],
				["Zeig das Jungtier, das seinen Eltern *gar nicht* ähnelt.", ([a, s]) => a === 0 && s === 1, "Es kriecht und frisst Blätter."],
			],
			"Der eine baut sich um, der andere wächst Stück für Stück.",
			{ picture: twoLives },
		),
	],
	tip: "Wie viele Beine hatte die Ameise, und wo saßen sie?",
	slips: [
		"Das wären acht Beine. So viele hat eine Spinne.",
		"Insekten sind wirbellos. Außen schützt sie ein harter Panzer.",
	],
	practice: [
		type("t1", "Zwischen Raupe und Falter liegt ein Abschnitt, in dem sich das Tier nicht bewegt und nichts frisst.\nWie heißt er?", ["Puppe", "die Puppe", "Puppenstadium", "Puppenruhe"], "In der Puppe wird der Körper der Raupe zum Falter umgebaut.", "Dasselbe Wort steht für ein Spielzeug."),
		choice("c1", "Emil entdeckt ein Tier mit acht Beinen und ohne Fühler.\nWas ist es am ehesten?", "eine Spinne", [["eine Ameise", "Ameisen haben sechs Beine und zwei Fühler."], ["ein Käfer", "Käfer sind Insekten: sechs Beine."], ["eine Biene", "Auch sie hat nur drei Beinpaare."]], "Acht Beine und keine Fühler: So sind Spinnentiere gebaut.", "Teile die Beine in Paare auf."),
		tap("t2", "Was tun Insekten im *Ökosystem*?", ["Sie bestäuben Blüten.", "Sie sind Nahrung für Vögel.", "Sie fressen totes Laub.", "Sie säugen Jungtiere."], [0, 1, 2], "Säugen können nur Säugetiere. Die anderen Aufgaben übernehmen verschiedene Insektenarten.", "Was gehört zu einer Wirbeltierklasse?"),
	],
	bonus: [
		choice("b1", "Eine Schule hängt ein Insektenhotel auf und mäht gleichzeitig alle Wildblumen ab.\nWas fehlt den Wildbienen jetzt?", "Pollen und Nektar", [["ein Dach über dem Kopf", "Das bietet das Hotel ja gerade."], ["ein Name für das Hotel", "Der Name hilft keiner Biene."], ["Honig aus dem Laden", "Wildbienen sammeln selbst, aber dafür brauchen sie Blüten."]], "Ein Nistplatz allein reicht nicht. Wildbienen brauchen Blüten in der Nähe, viele Arten sogar ganz bestimmte.", "Was braucht eine Biene außer einem Platz zum Nisten?"),
		tap("b2", "Eine *Libellenlarve* lebt lange im Weiher. Dann klettert sie an einem Halm hoch, ihre Haut platzt, und die Libelle fliegt davon. Eine Puppe gibt es nicht.\nWelche *zwei* Sätze stimmen?", ["Ihre Entwicklung gleicht mehr der Heuschrecke.", "Junge und Alte leben in verschiedenen Lebensräumen.", "Sie ist zuerst ein Fisch.", "Sie macht eine Puppenruhe im Wasser."], [0, 1], "Ohne Puppe heißt es *unvollständige* Verwandlung, wie bei der Heuschrecke. Larve und Libelle nutzen Wasser und Luft.", "Achte auf den Satz über die Puppe."),
	],
	jobs: [
		"Vergleiche die Entwicklung von Schmetterling und Heuschrecke.",
		"Insektenhotel ja, Wildblumen nein: Reicht das?",
	],
	starts: ["Beide beginnen als …", "Der Schmetterling …", "Die Heuschrecke …"],
	topic: "Sechs Beine und zwei Lebenswege",
	note: "Kopf, Brust, Hinterleib und sechs Beine.",
};

const web: StudioLesson = {
	id: "b6-nahrungsnetz",
	picture: chain,
	explore: {
		kind: "beats",
		calls: ["Wer frisst das?", "Und wer frisst sie?", "Und wer frisst die?"],
		captions: [
			"Ein *Blatt* fängt Sonnenlicht ein und speichert *Energie*. Der gelbe Balken zeigt, wie viel.",
			"Die *Raupe* frisst das Blatt. Sie verbraucht viel Energie zum Leben, ein Teil geht als *Wärme* weg.",
			"Die *Meise* frisst die Raupe. Wieder bleibt nur ein *kleiner Teil* der Energie.",
			"Der *Sperber* fängt die Meise. Bei ihm kommt am *wenigsten* an.",
		],
	},
	finalLook: "3",
	hook: "Wer frisst wen? Und was passiert dabei mit der *Energie*? Achte auf die gelben Balken!",
	found: "Der Pfeil zeigt immer von der *Nahrung* zum *Fresser*.",
	pieces: [
		{
			title: "Jeder hat eine Rolle",
			text: "Pflanzen stellen Nahrung her: *Produzenten*. Wer andere frisst, heißt *Konsument*. Auch du bist einer.",
			chips: [
				[c("plant", "Blatt", "Produzent"), c("plain", "→"), c("animal", "Raupe", "Konsument")],
				[c("animal", "Meise", "Konsument"), c("plain", "→"), c("animal", "Sperber", "Konsument")],
			],
			look: "3",
		},
		{
			title: "Aus Ketten wird ein Netz",
			text: "Die Meise frisst nicht nur Raupen. Viele *Nahrungsketten* hängen zusammen und bilden ein *Nahrungsnetz*. Fehlt eine Beute, hilft oft eine andere.",
			picture: foodWeb,
			look: "l1 i1",
		},
		{
			title: "Oben wird es eng",
			text: "Auf jeder Stufe geht Energie als *Wärme* weg. Darum wird die *Energiepyramide* nach oben schmaler. Über die *Zahl* der Tiere sagt sie nichts.",
			picture: pyramid,
			look: "0",
		},
	],
	rounds: [
		place(
			"rows",
			"Welcher Pfeil stimmt?",
			"Der Pfeil zeigt von der Nahrung zum Fresser. Was bedeutet er?",
			[["a", "Gras → Hase", "plant"], ["b", "Hase → Fuchs", "animal"], ["m", "Mücke → Fledermaus", "mind"], ["f", "Apfel → Mensch", "body"]],
			[
				["Der Hase frisst Gras.", "a", "Wer steht am Ende des Pfeils? Der frisst."],
				["Der Fuchs frisst den Hasen.", "b", "Lies: Der Hase wird zur Nahrung für …"],
				["Die Fledermaus fängt Insekten.", "m", "Mücken sind Insekten."],
				["Du bist Teil eines Nahrungsnetzes.", "f", "Auch der Mensch ist ein Konsument."],
			],
			"Du kannst Nahrungspfeile lesen!",
		),
		place(
			"boxes",
			"Produzent oder Konsument?",
			"Wer stellt mit Licht selbst Nahrung her?",
			[["p", "Produzent", "plant"], ["k", "Konsument", "animal"]],
			[
				["Haselstrauch", "p", "Er hat grüne Blätter."],
				["Raupe", "k", "Sie frisst Blätter."],
				["Sperber", "k", "Er fängt kleine Vögel."],
				["Gras", "p", "Auch Gras ist eine grüne Pflanze."],
				["Alge im Weiher", "p", "Sie ist grün und nutzt Licht."],
				["Mensch", "k", "Du kannst dich nicht vom Licht ernähren."],
			],
			"Grüne Pflanzen und Algen stellen ihre Nahrung selbst her.",
		),
		tune(
			"Ein Netz im Test",
			"Ändere das Netz und beobachte die *Pfeile* zur Meise. Ein *Modell* ohne echte Zahlen.",
			[
				{ id: "l", label: "Blätter", stops: ["wenige", "viele"] },
				{ id: "i", label: "andere Insekten", stops: ["keine", "viele"] },
			],
			[1, 0],
			([l, i]) =>
				l
					? i
						? "Raupen *und* andere Insekten: Die Meise hat *zwei* Wege zu Futter."
						: "Viele Raupen. Aber die Meise hängt an *einem* einzigen Weg."
					: i
						? "Wenige Raupen. Die Meise kann auf andere Insekten *ausweichen*."
						: "Wenige Blätter, wenige Raupen: Der Meise *fehlt Futter*.",
			[
				["Trockenheit! *Wenige Blätter* und *keine* anderen Insekten.", ([l, i]) => l === 0 && i === 0, "Stell beides auf wenig."],
				["Immer noch wenige Blätter. Gib der Meise eine *andere Nahrung*.", ([l, i]) => l === 0 && i === 1, "Lass die Blätter, wie sie sind."],
				["Es regnet wieder. Stell das Netz mit *beiden* Wegen her.", ([l, i]) => l === 1 && i === 1, "Viele Blätter und viele andere Insekten."],
			],
			"Viele Wege machen ein Netz stabiler.",
			{ picture: foodWeb },
		),
	],
	tip: "Der Pfeil zeigt zum *Fresser*.",
	slips: [
		"Dann müsste der Pfeil andersherum zeigen.",
		"Fressen ist keine Verwandlung.",
	],
	practice: [
		order("o1", "Baue eine Nahrungskette. Beginne mit dem Produzenten.", ["Eichenblatt", "Raupe", "Kohlmeise", "Sperber"], "Jede Stufe ist Nahrung für die nächste.", "Wer nutzt das Sonnenlicht?"),
		choice("c1", "Warum kann ein Sperber nur leben, wenn es in seinem Revier *viele* Meisen gibt?", "Auf jeder Stufe geht Energie verloren.", [["Er frisst jeden Tag alle Meisen.", "Dann gäbe es bald keine mehr."], ["Meisen sind schwerer als er.", "Eine Meise ist viel leichter als ein Sperber."], ["Er jagt am liebsten Vögel mit gelben Federn.", "Die Farbe spielt für den Sperber keine Rolle."]], "Der größte Teil der Energie wird als Wärme abgegeben. Bei den Letzten kommt wenig an.", "Denk an die gelben Balken."),
		type("t1", "Pflanzen stellen mit Licht ihre Nahrung selbst her.\nWie heißen sie im Nahrungsnetz?", ["Produzenten", "Produzent", "die Produzenten", "Erzeuger"], "Von ihnen leben alle anderen, auch die Fleischfresser.", "Das Wort klingt wie *produzieren*, also herstellen."),
	],
	bonus: [
		choice("b1", "In einem Jahr gibt es nur halb so viele Raupen. Die Zahl der Meisen bleibt fast gleich.\nWas erklärt das?", "Sie fanden auch andere Nahrung.", [["Meisen fressen gar keine Raupen.", "Doch, sehr gern sogar. Aber nicht nur."], ["Das Nahrungsnetz ist falsch gezeichnet.", "Ein Netz zeigt Beziehungen. Zahlen sagt es nicht genau voraus."], ["Halb so viele Raupen sind mehr als genug.", "Das kannst du nicht wissen. Such eine Erklärung im Netz."]], "Im Netz führen mehrere Pfeile zur Meise. Außerdem ändern sich Bestände oft erst später.", "Wie viele Pfeile führen zur Meise?"),
		tap("b2", "Auf *einer* großen Eiche fressen 5000 Raupen. Eine Meisenfamilie sucht dort Futter, und manchmal jagt hier ein Sperber.\nWelche *zwei* Aussagen stimmen?", ["Ein einziger Produzent kann sehr viele Tiere ernähren.", "Oben in der Energiepyramide steht die Eiche.", "Weniger Tiere und weniger Energie sind dasselbe.", "Beim Sperber kommt am wenigsten Energie an."], [0, 3], "Hier gibt es *einen* Baum und Tausende Raupen. Die Pyramide zeigt Energie, nicht die Zahl der Lebewesen.", "Vergleiche die Zahl der Lebewesen mit der Energie."),
	],
	jobs: [
		"Erkläre die Kette vom Blatt bis zum Sperber.",
		"Weniger Raupen, aber gleich viele Meisen: Ist das Netz falsch?",
	],
	starts: ["Am Anfang steht …", "Der Pfeil bedeutet …", "Oben kommt weniger an, weil …"],
	topic: "Wer frisst wen, und was kommt an?",
	note: "Bei jedem Schritt wird der Balken kleiner.",
};

const cycle: StudioLesson = {
	id: "b6-stoffkreislauf",
	picture: leafYear,
	explore: {
		kind: "slide",
		from: "Oktober",
		to: "Juni",
		label: "Monat im Wald",
		stops: [
			"*Oktober:* Ein *Haselblatt* fällt zu Boden. Wohin verschwindet es?",
			"*Dezember:* *Asseln* und *Regenwürmer* fressen Löcher hinein. Es wird klein und kleiner.",
			"*April:* *Pilze* und *Bakterien* zerlegen die Reste. Die feinen Fäden im Boden gehören zu den Pilzen.",
			"*Juni:* Übrig sind *Mineralsalze*. Die Hasel nimmt sie mit den *Wurzeln* auf und baut neue Blätter.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Jeden Herbst fällt ein Berg von Laub. Warum *ersticken* Wälder nicht darin? Schieb den Regler!",
	found: "Nichts ist verloren: Aus dem alten Blatt wird *Baustoff* für neue.",
	pieces: [
		{
			title: "Die Zersetzer",
			text: "Pilze und Bakterien heißen *Destruenten*. Sie bauen Totes ab und setzen *Mineralsalze* frei. Asseln und Würmer *zerkleinern* vorher das Laub.",
			look: "2",
		},
		{
			title: "Stoffe im Kreis",
			text: "Was die Destruenten freisetzen, nehmen Pflanzen wieder auf. So *kreisen* die Stoffe. Bei hartem Buchenlaub dauert das Jahre.",
			chips: [
				[c("plant", "Produzenten")],
				[c("animal", "Konsumenten")],
				[c("mind", "Destruenten")],
				[c("tool", "Mineralsalze"), c("plain", "zurück zu den Produzenten")],
			],
			leads: true,
		},
		{
			title: "Energie nicht",
			text: "*Energie* kommt mit dem Licht und geht als *Wärme* weg. Sie kreist nicht. Darum braucht ein Ökosystem immer neues *Sonnenlicht*.",
			picture: bottle,
			look: "l1 z1",
		},
	],
	rounds: [
		place(
			"steps",
			"Der Weg eines Blattes",
			"Bring die Schritte in die richtige Reihenfolge.",
			[["s1", "Schritt 1", "plant"], ["s2", "Schritt 2", "animal"], ["s3", "Schritt 3", "mind"], ["s4", "Schritt 4", "tool"], ["s5", "Schritt 5", "plant"]],
			[
				["Ein Blatt fällt zu Boden.", "s1", "Damit beginnt der Abbau."],
				["Asseln und Würmer zerkleinern es.", "s2", "Erst muss es am Boden liegen."],
				["Pilze und Bakterien bauen die Reste ab.", "s3", "Kleine Stücke lassen sich leichter abbauen."],
				["Mineralsalze werden frei.", "s4", "Das ist das Ergebnis des Abbaus."],
				["Wurzeln nehmen sie auf.", "s5", "Dafür müssen sie erst im Boden gelöst sein."],
			],
			"Der Kreis ist geschlossen.",
		),
		place(
			"boxes",
			"Kreist es oder fließt es?",
			"Stoffe können wiederkehren. Energie nicht.",
			[["k", "kreist", "plant"], ["f", "fließt hindurch", "light"]],
			[
				["Mineralsalze im Boden", "k", "Pflanzen nehmen sie immer wieder auf."],
				["Energie aus dem Sonnenlicht", "f", "Sie muss jeden Tag neu kommen."],
				["Wasser: Regen, Pflanze, Luft, Regen", "k", "Lies das erste und das letzte Wort."],
				["Wärme, die ein Tier abgibt", "f", "Daraus wird kein Sonnenlicht mehr."],
			],
			"Stoffe im Kreis, Energie auf der Durchreise.",
		),
		tune(
			"Garten in der Flasche",
			"Der Garten ist fest verschlossen. So sieht er in diesem *Modell* nach einem Jahr aus.",
			[
				{ id: "l", label: "Licht", stops: ["dunkel", "hell"] },
				{ id: "z", label: "Pilze, Bakterien, Würmer", stops: ["fehlen", "sind da"] },
			],
			[0, 0],
			([l, z]) =>
				l
					? z
						? "Pflanzen wachsen, altes Laub verschwindet. Der Garten *lebt*."
						: "Altes Laub *häuft sich*. Den Pflanzen fehlen *Mineralsalze*."
					: "Ohne Licht kommt keine *Energie* hinein. Die Pflanzen gehen ein.",
			[
				["Zeig, was passiert, wenn *nur die Zersetzer* fehlen.", ([l, z]) => l === 1 && z === 0, "Das Licht muss da sein."],
				["Zeig, was passiert, wenn *nur die Energie* fehlt.", ([l, z]) => l === 0 && z === 1, "Die Zersetzer sind da. Was liefert Energie?"],
				["Stell ein Glas ein, das *lange lebt*.", ([l, z]) => l === 1 && z === 1, "Es braucht beides."],
			],
			"Kreislauf der Stoffe plus Energie von außen: So läuft es.",
			{ picture: bottle },
		),
	],
	tip: "Was tun Pilze und Bakterien mit dem Herbstlaub?",
	slips: [
		"Wärme kann niemand in Sonnenlicht zurückverwandeln.",
		"Grüne Blätter sind Produzenten.",
	],
	practice: [
		type("t1", "Pilze und Bakterien bauen tote Blätter und Tiere ab.\nWie heißt diese Gruppe im Stoffkreislauf?", ["Destruenten", "Destruent", "die Destruenten", "Zersetzer", "die Zersetzer"], "Destruenten schließen den Kreislauf der Stoffe.", "Das Wort beginnt mit D und bedeutet „Zerstörer“."),
		choice("c1", "Frau Brandl verteilt Kompost auf dem Beet. Die Tomaten wachsen gut.\nWas haben sie aus dem Kompost bekommen?", "Mineralsalze", [["Energie wie aus der Sonne", "Ihre Energie holen sie sich aus dem Licht."], ["fertige Tomaten", "Früchte bildet die Pflanze selbst."], ["Samen für neue Blätter", "Blätter wachsen nicht aus Samen im Kompost."]], "Im Kompost haben Destruenten Pflanzenreste abgebaut. Die frei gewordenen Mineralsalze nehmen die Wurzeln auf.", "Was setzen die Destruenten frei?"),
		tap("t2", "Wer hilft mit, dass aus Laub wieder *Erde* wird?", ["Regenwurm", "Sperber", "Schimmelpilz", "Assel"], [0, 2, 3], "Wurm und Assel zerkleinern, der Pilz baut ab. Der Sperber frisst lebende Vögel.", "Wer lebt im Boden oder im Laub?"),
	],
	bonus: [
		choice("b1", "Im Regenwald verschwindet ein Blatt in wenigen Wochen, im kalten Nordwald dauert es Jahre.\nWoran liegt das wohl?", "Destruenten arbeiten bei Wärme schneller.", [["Im Norden gibt es mehr Destruenten.", "Dann müsste es dort schneller gehen."], ["Im Regenwald fällt kein Laub.", "Dort fallen das ganze Jahr über Blätter."], ["Kalte Blätter enthalten keine Stoffe.", "Auch sie bestehen aus Stoffen. Nur der Abbau dauert."]], "Pilze und Bakterien sind bei Wärme und Feuchte viel aktiver. Darum wird Laub in den Tropen schnell abgebaut.", "Was ist im Regenwald anders: Wer arbeitet, oder wie schnell?"),
		tap("b2", "Auf einem Plakat kreisen *Stoffe und Energie* gemeinsam im Kreis.\nWelche *zwei* Änderungen machen es richtig?", ["Die Destruenten weglassen.", "Einen Pfeil von der Sonne zu den Pflanzen malen.", "Bei jedem Lebewesen einen Pfeil „Wärme“ nach außen malen.", "Die Mineralsalze zur Sonne schicken."], [1, 2], "Energie kommt von außen und geht nach außen. Nur die Stoffe bleiben im Kreis.", "Woher kommt Energie, und wohin geht sie?"),
	],
	jobs: [
		"Beschreibe den Weg vom Herbstblatt zurück in eine Pflanze.",
		"„Stoffe und Energie kreisen.“ Was ist daran falsch?",
	],
	starts: ["Zuerst fällt …", "Dann zerkleinern …", "Am Ende nehmen …"],
	topic: "Wohin das Herbstlaub verschwindet",
	note: "Mineralsalze wandern zurück in die Wurzeln.",
};

const protect: StudioLesson = {
	id: "b6-schutz",
	picture: plans,
	explore: {
		kind: "choose",
		options: [
			{ text: "Alles entfernen", say: "Kein Schatten mehr: Der Boden wird *heiß und trocken*. Nest, Beeren und Verstecke sind weg." },
			{ text: "Stück für Stück pflegen", say: "Ein Drittel wird geschnitten, zwei Drittel bleiben. Tiere können *ausweichen*." },
			{ text: "Woanders neu pflanzen", say: "Kleine Sträucher geben noch *kein Versteck*. Bis sie dicht sind, vergehen viele Jahre." },
		],
	},
	finalLook: "2",
	hook: "Am Camp soll der Weg breiter werden. Was passiert mit der *Hecke*? Probier die drei Pläne aus!",
	found: "Jeder Eingriff verändert *Licht, Boden und Wasser*, und damit alle, die hier leben.",
	pieces: [
		{
			title: "Eine Wirkungskette",
			text: "So hängt ein *Eingriff* mit den Lebewesen zusammen. Ein Glied führt zum nächsten.",
			chips: [
				[c("tool", "Hecke weg", "Eingriff")],
				[c("water", "weniger Schatten, Boden trocken", "abiotisch")],
				[c("animal", "Asseln und Amsel finden nichts", "biotisch")],
			],
			leads: true,
			look: "1",
		},
		{
			title: "Gut urteilen",
			text: "Ein Urteil braucht drei Dinge: *Belege*, einen *Maßstab* und *offene Fragen*. „Ich mag Hecken“ reicht nicht.",
			chips: [
				[c("tool", "Im Juni brütet hier eine Amsel.", "Beleg")],
				[c("mind", "Brutplätze sollen bleiben.", "Maßstab")],
				[c("light", "Brütet sie jedes Jahr?", "offene Frage")],
			],
		},
		{
			title: "Was du tun kannst",
			text: "Bleib auf dem Weg und stör keine *Nester*. Schau, was in der Hecke lebt, und erzähl es weiter. Verändere nichts *auf eigene Faust*.",
			look: "2",
		},
	],
	rounds: [
		place(
			"steps",
			"Was folgt woraus?",
			"Die Hecke wird gerodet. Bau die Wirkungskette.",
			[["s1", "Eingriff", "tool"], ["s2", "erste Folge", "light"], ["s3", "dann", "water"], ["s4", "am Ende", "animal"]],
			[
				["Bagger entfernen die Sträucher.", "s1", "Damit greift der Mensch ein."],
				["Die Sonne scheint auf den Boden.", "s2", "Was fehlt sofort, wenn die Sträucher weg sind?"],
				["Der Boden wird warm und trocken.", "s3", "Dafür muss erst die Sonne darauf scheinen."],
				["Asseln und Regenwürmer ziehen sich zurück.", "s4", "Sie brauchen feuchten Boden."],
			],
			"Eingriff, Umwelt, Lebewesen: eine ganze Kette.",
		),
		place(
			"boxes",
			"Beleg, Maßstab oder Frage?",
			"Die Klasse sammelt Karten für ihr Urteil.",
			[["b", "Beleg", "tool"], ["m", "Maßstab", "mind"], ["f", "offene Frage", "light"]],
			[
				["Am 3. Juni lag ein Nest mit drei Eiern in der Hecke.", "b", "Das wurde mit Datum beobachtet."],
				["Kein Tier soll seinen Brutplatz verlieren.", "m", "Das ist ein Ziel, an dem du misst."],
				["Wie breit muss der Weg wirklich sein?", "f", "Das weiß die Klasse noch nicht."],
				["Unter der Hecke waren es mittags 18 °C, daneben 27 °C.", "b", "Das sind gemessene Werte."],
				["Der Schulweg soll sicher sein.", "m", "Auch das ist ein Ziel, keine Messung."],
			],
			"Mit diesen Karten lässt sich gut streiten.",
		),
		talk(
			"Gespräch am Bauzaun",
			"Romy redet mit Herrn Wimmer über die Hecke. Welche Antwort ist *gut begründet*?",
			"wimmer",
			"romy",
			[
				["Die Hecke muss weg, der Weg ist zu schmal.", [["Nein! Hecken sind einfach schön.", "Schön ist Geschmack. Nenn etwas, das er prüfen kann."], ["Im Juni haben wir darin ein Nest gesehen.", "", true], ["Dann ziehen eben alle Tiere um.", "Wohin? In der Nähe gibt es kein Versteck."]]],
				["Wir pflanzen doch hinten zwanzig neue Sträucher.", [["Prima, dann ist alles wie vorher.", "Junge Sträucher geben noch kein Versteck."], ["Neue Sträucher bringen gar nichts.", "Das ist übertrieben. Später helfen sie sehr wohl."], ["Bis die dicht sind, vergehen Jahre.", "", true]]],
				["Was schlägst du also vor?", [["Nur ein Stück schneiden, und erst im Winter.", "", true], ["Den Weg heute Nacht absperren.", "Auf eigene Faust etwas zu sperren ist gefährlich und nicht erlaubt."], ["Alle Wege im Dorf abschaffen.", "Das löst das Problem nicht. Such etwas, das zur Hecke passt."]]],
			],
			"Das klingt vernünftig. Das nehme ich mit in die Sitzung!",
			"Beleg, Einwand, Vorschlag: So überzeugst du.",
		),
	],
	tip: "Such den Satz mit einer *Ursache* und einer *Folge*.",
	slips: [
		"„Immer dieselbe“ stimmt nicht: Es kommt auf Ort und Arten an.",
		"Denk an die kleinen Sträucher: Sie brauchen Jahre.",
	],
	practice: [
		choice("c1", "Die Hecke wird jedes Jahr zu *einem Drittel* geschnitten.\nWas ist der Vorteil für die Tiere?", "Sie finden nebenan noch Verstecke.", [["Sie bekommen mehr Beeren als vorher.", "Geschnittene Sträucher tragen zuerst weniger."], ["Die Hecke wächst nie wieder nach.", "Hecken treiben nach dem Schnitt neu aus."], ["Der Boden wird überall heißer.", "Zwei Drittel geben weiter Schatten."]], "Zwei Drittel bleiben stehen. Bis das nächste Stück drankommt, ist das erste nachgewachsen.", "Wie viel von der Hecke bleibt jedes Mal stehen?"),
		order("o1", "Eine Wiese wird *entwässert*. Ordne die Folgen.", ["Gräben leiten das Wasser ab.", "Der Boden trocknet aus.", "Binsen und Frösche verschwinden.", "Der Storch findet weniger Beute."], "Erst ändert sich das Unbelebte, dann trifft es Pflanzen und Tiere, zuletzt ihre Fresser.", "Beginne mit dem, was der Mensch tut."),
		tap("t2", "Was kannst *du* tun, um Tiere in einer Hecke zu schützen?", ["auf dem Weg bleiben", "den Hund im Frühjahr anleinen", "Nester mit nach Hause nehmen", "keinen Müll hineinwerfen"], [0, 1, 3], "Nester bleiben, wo sie sind. Beim Brüten brauchen Vögel vor allem Ruhe.", "Was würde eine brütende Amsel stören?"),
	],
	bonus: [
		choice("b1", "Zwei Klassen haben je *eine* Stunde geschaut. Klasse A: „Hier leben 3 Vogelarten.“ Klasse B: „Wir haben 3 Vogelarten gesehen.“\nWarum ist der Satz von B besser?", "Er sagt nur, was belegt ist.", [["Er enthält eine höhere Zahl.", "Beide nennen dieselbe Zahl."], ["Er ist viel länger.", "Länge macht einen Satz nicht richtiger."], ["Er beweist, dass es keine vierte Art gibt.", "Gerade das behauptet Klasse B nicht."]], "In einer Stunde sieht man nicht alle Arten. Vielleicht leben dort mehr, etwa Eulen, die nachts jagen.", "Weiß man nach einer Stunde, wer alles dort lebt?"),
		tap("b2", "Ein Bach ist verschmutzt, weil aus einem Rohr Abwasser hineinläuft. Der Ort will Geld ausgeben.\nWelche *zwei* Vorschläge packen die *Ursache* an?", ["das Abwasser in die Kläranlage leiten", "neue Fische in den Bach setzen", "das Rohr finden und schließen", "ein Schild „Schöner Bach“ aufstellen"], [0, 2], "Neue Fische würden im schmutzigen Wasser leiden. Erst muss die Ursache weg.", "Warum ist der Bach schmutzig?"),
	],
	jobs: [
		"Die Hecke soll weg. Beschreibe die Folgen und eine Alternative.",
		"Zwei Beobachtungen, ein Urteil: Was darfst du ehrlich sagen?",
	],
	starts: ["Wenn die Hecke fehlt, …", "Dadurch …", "Besser wäre …, weil …"],
	topic: "Eingriffe prüfen und gut urteilen",
	note: "Stück für Stück: Zwei Drittel bleiben stehen.",
};

export const ECOSYSTEM: StudioLesson[] = [habitat, seasons, niches, insects, web, cycle, protect];
