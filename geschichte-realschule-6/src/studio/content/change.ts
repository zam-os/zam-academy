// Lernbereich 6: from antiquity to the Middle Ages.
import {
	abbey, arrival, baptism, bishops, caravan, charlesMap, clovisMap, coronation, deposed, duties, fall, market, remains, saxons, silver, spread, strands, threeWorlds, trek, twoEmperors, wandering,
} from "../scenes/change";
import type { Control, StudioLesson } from "../types";
import { c, choice, order, place, spot, talk, tap, tune, type } from "./make";

const COIN: Control = { id: "m", label: "Münze", stops: ["um Christi Geburt", "um 180", "um 250", "um 270"] };
const PRICE: Control = { id: "p", label: "Der Bäcker verlangt", stops: ["eine Münze", "viele Münzen"] };
const SHARES = ["fast alles", "etwa drei Viertel", "nicht einmal die Hälfte", "fast nichts mehr"];
const end: StudioLesson = {
	id: "g6-untergang-roms",
	picture: fall,
	explore: {
		kind: "beats",
		calls: ["Die Kaiser wechseln", "Das Geld verliert an Wert", "Die Grenze hält nicht", "Das Reich wird geteilt"],
		captions: [
			"Vier Säulen tragen das Römische Reich im Westen. Noch hält das Dach.",
			"Im 3. Jahrhundert rufen Soldaten in 50 Jahren mehr als *zwanzig Kaiser* aus. Sie bekämpfen sich.",
			"In den Münzen steckt immer weniger Silber. Das Geld verliert an Wert, die *Steuern steigen*.",
			"Um 375 ziehen die *Hunnen* nach Westen. *Germanische Gruppen* drängen über Rhein und Donau.",
			"395 wird das Reich geteilt. *476* setzt ein germanischer Heerführer den letzten Kaiser im Westen ab.",
		],
	},
	finalLook: "4",
	hook: "Warum stürzt ein *Weltreich* ein? Drück die Knöpfe und beobachte die Säulen.",
	found: "Nicht eine Ursache allein, sondern *viele zusammen* brachten Westrom zu Fall.",
	pieces: [
		{
			title: "Von innen und von außen",
			text: "*Innere Ursachen* lagen im Reich selbst: Machtkämpfe, schlechtes Geld, hohe Steuern. *Äußere Ursachen* kamen dazu: Germanen und Hunnen. 410 und 455 wurde sogar *Rom geplündert*.",
			look: "3",
			chips: [[c("fire", "von innen"), c("plain", "+"), c("water", "von außen"), c("plain", "→"), c("earth", "476")]],
		},
		{
			title: "Der letzte Kaiser",
			text: "476 setzte *Odoaker* den jungen Kaiser *Romulus Augustulus* ab. Viele lassen damit das *Mittelalter* beginnen. *Ostrom* mit der Hauptstadt Konstantinopel bestand noch fast tausend Jahre, bis *1453*.",
			picture: deposed,
			look: "0",
		},
		{
			title: "Was blieb?",
			text: "Latein, römisches *Recht*, die *Bischöfe* in den Städten und große Güter mit abhängigen Bauern blieben. Historiker nennen das *Kontinuität*. Was neu ist, heißt *Wandel*.",
			picture: remains,
			look: "kirche sprache land",
		},
	],
	rounds: [
		place(
			"boxes",
			"Ursache oder Überbleibsel?",
			"Was schwächte Westrom, und was überlebte es?",
			[["i", "innere Ursache", "fire"], ["a", "äußere Ursache", "water"], ["b", "blieb nach 476", "land"]],
			[
				["In 50 Jahren gibt es mehr als zwanzig Kaiser.", "i", "Machtkämpfe schwächten das Reich von innen."],
				["Die Hunnen ziehen aus Asien nach Westen.", "a", "Sie kamen von weit außerhalb des Reiches."],
				["Bischöfe leiten die Gemeinden in den Städten.", "b", "Die Kirche überdauerte das Ende Westroms."],
				["Die Münzen enthalten immer weniger Silber.", "i", "Das Geld prägten die Römer selbst."],
				["Westgoten plündern 410 die Stadt Rom.", "a", "Die Westgoten griffen die Stadt an."],
				["Gesetze werden auf Latein aufgeschrieben.", "b", "Sprache und Recht lebten in den neuen Reichen weiter."],
			],
			"Drei Fächer, sauber getrennt!",
		),
		tune(
			"Das Brot und die Münze",
			"Das helle Stück im Kreis ist das *Silber* in der Münze. Die Werte sind gerundet.",
			[COIN, PRICE],
			[1, 0],
			([m, p]) => `Münze *${COIN.stops[m]}*: ${SHARES[m]} ist Silber. Du lässt den Bäcker *${PRICE.stops[p]}* verlangen.`,
			[
				["Dieser Münze *vertraut* jeder. Eine reicht für das Brot.", ([m, p]) => m === 0 && p === 0, "Such die Münze mit dem meisten Silber und den kleinsten Preis."],
				["Fast kein Silber mehr! Was macht der Bäcker?", ([m, p]) => m === 3 && p === 1, "Wenn die Münze wenig wert ist, will er mehr davon."],
				["Etwas *weniger als die Hälfte* ist Silber. Der Preis ist schon gestiegen.", ([m, p]) => m === 2 && p === 1, "Schau, wo der helle Teil etwas kleiner ist als der dunkle."],
			],
			"Weniger Silber, höhere Preise: Das ist Geldentwertung!",
			{ picture: silver, look: ([m, p]) => `${m} p${p}` },
		),
		place(
			"steps",
			"Westrom bricht zusammen",
			"Leg jedes Ereignis zu seinem Jahr.",
			[["s1", "um 375", "earth"], ["s2", "395", "land"], ["s3", "410", "fire"], ["s4", "476", "law"], ["s5", "1453", "water"]],
			[
				["Die Hunnen lösen Wanderungen aus.", "s1", "Damit gerieten viele Gruppen in Bewegung."],
				["Das Reich wird in West und Ost geteilt.", "s2", "Das geschah vor der Plünderung Roms."],
				["Westgoten plündern Rom.", "s3", "Da war das Reich schon geteilt."],
				["Der letzte Kaiser im Westen wird abgesetzt.", "s4", "Mit diesem Jahr endet Westrom."],
				["Auch Ostrom geht unter.", "s5", "Es bestand fast tausend Jahre länger."],
			],
			"Vom ersten Riss bis zum Ende Ostroms!",
		),
	],
	tip: "Schau noch einmal auf die Säulen.",
	practice: [
		type("t1", "In welchem Jahr *n. Chr.* endete das Weströmische Reich?", ["476", "476 n. Chr."], "476 setzte Odoaker den letzten Kaiser im Westen ab.", "Das Jahr steht im letzten Bild über dem eingestürzten Dach."),
		choice("c1", "In den Münzen steckt immer weniger Silber. Was ist die *Folge*?", "Die Preise steigen.", [["Die Steuern fallen weg.", "Im Gegenteil: Der Staat brauchte mehr Geld."], ["Das Brot wird billiger.", "Für schlechtes Geld gibt niemand mehr her."]], "Händler verlangen mehr Münzen, wenn jede einzelne weniger wert ist.", "Denk an den Bäcker."),
		tap("t2", "Was gab es auch *nach 476* im Westen?", ["die lateinische Sprache", "einen Kaiser in Rom", "Bischöfe", "römisches Recht"], [0, 2, 3], "Nur der Kaiser fehlte im Westen, und das über 300 Jahre lang.", "Was endete 476?"),
	],
	bonus: [
		choice("b1", "Eine Forscherin sagt:\n„Rom ist nicht an einem Tag gefallen. Es hat sich langsam *verwandelt*.“\nWelcher Fund stützt sie am besten?", "ein lateinisches Gesetzbuch der Westgoten von 506", [["eine Brandschicht aus dem Jahr 455", "Sie zeigt eine Zerstörung, keine langsame Verwandlung."], ["eine Silbermünze des Kaisers Augustus", "Sie stammt aus der Zeit lange vor der Krise."], ["ein Schwert der Hunnen von der Donau", "Es zeigt den Druck von außen."]], "Dreißig Jahre nach 476 ließ ein germanischer König römisches Recht auf Latein aufschreiben. Das Alte lebte im Neuen weiter.", "Such etwas Römisches aus der Zeit nach 476."),
		tap("b2", "Wäre Westrom auch *ohne* die Hunnen in Schwierigkeiten geraten?\nWelche *zwei* Tatsachen sprechen für Ja?", ["Schon im 3. Jahrhundert bekämpften sich viele Kaiser.", "Um 375 kamen Reiter aus Asien.", "Das Geld verlor lange vorher an Wert.", "410 wurde Rom geplündert."], [0, 2], "Die Krise begann über hundert Jahre vor dem Zug der Hunnen. Der Druck von außen traf ein schon geschwächtes Reich.", "Such nach Problemen, die älter sind als 375."),
	],
	jobs: ["Nenne je zwei innere und äußere Ursachen für das Ende Westroms.", "„476 war alles Römische vorbei.“ Prüfe diese Aussage."],
	starts: ["Von innen schwächte …", "Von außen kamen …", "Trotzdem blieb …"],
	topic: "Warum Westrom zerfiel",
	note: "476 n. Chr.: Das Dach ist eingestürzt.",
};

const worlds: StudioLesson = {
	id: "g6-dreiteilung",
	picture: wandering,
	explore: {
		kind: "choose",
		options: [
			{ text: "Hunnen", say: "Reiter aus den Steppen *Asiens*. Um 375 ziehen sie nach Westen. Viele Gruppen fliehen vor ihnen." },
			{ text: "Westgoten", say: "Sie überqueren die Donau, plündern *410* Rom und gründen ein Reich in Südgallien und *Spanien*." },
			{ text: "Vandalen", say: "Sie ziehen durch Spanien bis nach *Nordafrika*. Von dort plündern sie *455* Rom." },
			{ text: "Angeln und Sachsen", say: "Sie fahren über die Nordsee nach *Britannien*. Von den Angeln hat *England* seinen Namen." },
			{ text: "Langobarden", say: "Sie ziehen erst *568* nach Italien. Die *Lombardei* ist nach ihnen benannt." },
		],
	},
	finalLook: "6",
	hook: "Halb *Europa* ist unterwegs! Tipp die fünf Gruppen an und folge ihren Wegen.",
	found: "Auf dem Boden des Römischen Reiches entstanden *neue Reiche*.",
	pieces: [
		{
			title: "Warum die Anführungszeichen?",
			text: "Bei der „*Völkerwanderung*“ zogen keine geschlossenen Völker, sondern Krieger mit ihren Familien. Unterwegs *mischten* sich die Gruppen, oft über *Jahrzehnte*. Pfeile auf Karten vereinfachen das stark.",
			picture: trek,
			look: "0",
		},
		{
			title: "Drei Welten um 750",
			text: "Im Osten bestand das *Byzantinische Reich* mit der Hauptstadt *Konstantinopel*. Im Süden herrschten muslimische *Kalifen*. Im Westen lag das *lateinisch-christliche* Europa mit Papst und Franken.",
			picture: threeWorlds,
			look: "west ost sued",
		},
		{
			title: "Damals und heute",
			text: "Auch heute verlassen Menschen ihre Heimat wegen *Krieg oder Hunger*. Damals nahmen sich bewaffnete Gruppen oft *Land*. Heute suchen meist Einzelne und Familien *Schutz und Arbeit*, und Gesetze regeln das.",
			picture: arrival,
			look: "0",
		},
	],
	rounds: [
		spot(
			"Drei Farben, drei Welten",
			"Die Karte zeigt die Zeit *um 750*. Tipp die richtige Farbe an.",
			"0",
			[["west", 292, 150, "orangefarbenes Gebiet", 62], ["ost", 560, 190, "violettes Gebiet", 54], ["sued", 300, 300, "grünes Gebiet", 64]],
			[
				["Hier herrscht ein *Kalif*. Man spricht *Arabisch*.", "sued", "Das Gebiet reicht rund um den Süden des Mittelmeers."],
				["Hier liegt *Konstantinopel*. Man spricht *Griechisch*.", "ost", "Es ist der Rest des Oströmischen Reiches."],
				["Hier leben die *Franken*. Gottesdienst feiert man auf *Latein*.", "west", "Dort liegt heute Frankreich."],
				["Dieses Gebiet reicht von *Spanien bis Persien*.", "sued", "Es ist das größte der drei."],
				["Hier regiert noch immer ein *Kaiser*.", "ost", "Im Westen gab es 750 keinen Kaiser."],
			],
			"Aus einem Reich am Mittelmeer sind drei Welten geworden!",
			threeWorlds,
		),
		place(
			"rows",
			"Wer zog wohin?",
			"Leg jeder Gruppe ihr Ziel dazu.",
			[["w", "Westgoten", "fire"], ["v", "Vandalen", "law"], ["a", "Angeln, Sachsen", "land"], ["l", "Langobarden", "earth"], ["f", "Franken", "water"]],
			[
				["nach Spanien", "w", "Sie kamen über Rom und Südgallien dorthin."],
				["nach Nordafrika", "v", "Sie setzten von Spanien aus über das Meer."],
				["nach Britannien", "a", "Sie fuhren mit Schiffen über die Nordsee."],
				["nach Norditalien", "l", "Dort heißt eine Gegend heute noch Lombardei."],
				["nach Gallien", "f", "Das Land heißt nach ihnen heute Frankreich."],
			],
			"Fünf Wege, fünf neue Reiche!",
		),
		place(
			"boxes",
			"Damals, heute oder beides?",
			"Vergleiche *sachlich*: Was gilt wann?",
			[["d", "nur damals", "earth"], ["b", "damals und heute", "people"], ["h", "nur heute", "water"]],
			[
				["Menschen fliehen vor Krieg und Hunger.", "b", "Dieser Grund ist sehr alt und sehr aktuell."],
				["Mit der Zeit leben Einheimische und Zugewanderte gemeinsam.", "b", "Schau, was nach vielen Jahren geschieht."],
				["Bewaffnete Gruppen gründen auf fremdem Boden ein eigenes Reich.", "d", "So machten es Westgoten und Vandalen."],
				["Wer bleiben darf, steht in Gesetzen und Verträgen der Staaten.", "h", "Solche Regeln gab es damals nicht."],
				["Viele kommen allein oder als Familie und suchen Arbeit.", "h", "Damals zogen meist große Gruppen."],
			],
			"Ähnlich, aber nicht gleich: gut verglichen!",
		),
	],
	tip: "Sieh dir die Karte der drei Welten noch einmal an.",
	practice: [
		type("t1", "Wie hieß die *Hauptstadt* des Byzantinischen Reiches?", ["Konstantinopel"], "Heute heißt die Stadt Istanbul.", "Die Stadt trägt den Namen des Kaisers Konstantin."),
		choice("c1", "Welche Sprache verband die *islamische Welt* um 750?", "Arabisch", [["Latein", "Latein war die Sprache von Kirche und Recht im Westen."], ["Griechisch", "Griechisch sprach man in Byzanz."]], "Arabisch war die Sprache des Korans, der Verwaltung und des Handels.", "In welcher Sprache ist der Koran geschrieben?"),
		order("t2", "Ordne von *früh* nach *spät*.", ["Die Hunnen ziehen nach Westen.", "Westgoten plündern Rom.", "Westrom endet.", "Langobarden ziehen nach Italien.", "Das Mittelmeer ist dreigeteilt."], "Um 375, 410, 476, 568 und um 750: Fast 400 Jahre liegen dazwischen.", "Die Plünderung Roms geschah vor dem Ende Westroms."),
	],
	bonus: [
		tap("b1", "Auf einer Karte zeigt ein dicker Pfeil den Weg der Westgoten von der Donau bis nach Spanien.\nWelche *zwei* Dinge verrät der Pfeil *nicht*?", ["dass der Zug Jahrzehnte dauerte", "in welche Richtung sie zogen", "dass sich unterwegs andere anschlossen", "wo sie ankamen"], [0, 2], "Eine Karte vereinfacht. Der Pfeil sieht nach einem Volk und einer Reise aus. In Wirklichkeit veränderte sich die Gruppe immer wieder.", "Was kann man von einem Pfeil ablesen, was nicht?"),
		choice("b2", "Um 200 segelt ein Händler von Konstantinopel nach Spanien.\nUm 750 macht ein anderer dieselbe Reise.\nWas ist für den zweiten *neu*?", "Er kommt in ein anderes Reich mit anderer Sprache.", [["Er darf das Mittelmeer mit seinem Schiff nicht mehr befahren.", "Handel gab es über das Meer hinweg weiter."], ["Er braucht nun überall Latein.", "Um 750 sprach man in Spanien bei den Herrschenden Arabisch."], ["Er zahlt überall mit demselben Geld.", "Das galt eher um 200, als alles zu einem Reich gehörte."]], "Um 200 war das ganze Mittelmeer römisch. Um 750 lag zwischen Start und Ziel eine Grenze zwischen zwei Welten.", "Zu welchem Reich gehörten Start und Ziel um 200, zu welchem um 750?"),
	],
	jobs: ["Nenne die drei Welten um 750 mit je einem Merkmal.", "Vergleiche die Wanderungen damals mit Migration heute."],
	starts: ["Im Osten lag …", "Von Spanien bis Persien …", "Ähnlich ist …, anders ist …"],
	topic: "Wanderungen und drei Welten",
	note: "Wege durch Europa, um 375 bis 568.",
};

const islam: StudioLesson = {
	id: "g6-islam",
	picture: spread,
	explore: {
		kind: "slide",
		from: "zwei Städte",
		to: "Großreich",
		label: "Zeit von 622 bis um 750",
		stops: [
			"*622* wird Mohammed in Mekka verfolgt und zieht nach *Medina*. Das ist die *Hidschra*.",
			"*632* stirbt Mohammed. Viele Stämme *Arabiens* folgen seiner Lehre.",
			"*661*: Die Heere der *Kalifen* haben Syrien, Ägypten und Persien erobert.",
			"Um *750* reicht das Reich von *Spanien* bis an den *Indus*.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Am Anfang stehen *zwei Städte* in der Wüste. Schieb die Zeit weiter und staune!",
	found: "In gut *hundert Jahren* entstand ein Reich von Spanien bis zum Indus.",
	pieces: [
		{
			title: "Mohammed und die Hidschra",
			text: "*Mohammed* wurde um 570 in Mekka geboren. Er rief zum Glauben an den *einen Gott* auf. Mit der *Hidschra*, dem Zug nach Medina 622, beginnt die *islamische Zeitrechnung*.",
			picture: caravan,
			look: "0",
		},
		{
			title: "Fünf Grundpflichten",
			text: "Muslime sprechen das *Glaubensbekenntnis*, beten, geben Almosen, fasten im *Ramadan* und pilgern, wenn sie können, nach *Mekka*. Die Botschaften, die Mohammed verkündete, stehen im *Koran*.",
			picture: duties,
			look: "d1 d2 d3 d4 d5",
		},
		{
			title: "Warum ging es so schnell?",
			text: "*Byzanz und Persien* waren vom Krieg erschöpft. Der gemeinsame *Glaube* einte die Stämme, ihre Reiter waren schnell. Christen und Juden durften gegen eine *Steuer* ihren Glauben behalten.",
			picture: market,
			look: "0",
		},
	],
	rounds: [
		spot(
			"Fünf Grundpflichten",
			"Welches Zeichen passt?",
			"0",
			[["d1", 90, 164, "Sprechblase", 72], ["d2", 245, 236, "Teppich", 72], ["d3", 400, 164, "Hand mit Münzen", 72], ["d4", 555, 236, "leere Schale mit Mond", 72], ["d5", 710, 164, "schwarzer Würfel", 72]],
			[
				["Im *Ramadan* isst und trinkt man erst nach Sonnenuntergang.", "d4", "Such die leere Schale."],
				["Fünfmal am Tag wendet man sich in Richtung *Mekka*.", "d2", "Dabei kniet man auf einer sauberen Unterlage."],
				["Wer genug hat, gibt armen Menschen etwas ab.", "d3", "Such das Zeichen für Geben."],
				["Einmal im Leben reist man zur *Kaaba*, wenn man kann.", "d5", "Die Kaaba ist ein schwarz verhülltes Gebäude."],
				["Man spricht aus, woran man glaubt.", "d1", "Such das Zeichen für Sprechen."],
			],
			"Alle fünf Grundpflichten gefunden!",
			duties,
		),
		place(
			"boxes",
			"Drei Voraussetzungen",
			"Was half bei der schnellen Ausbreitung?",
			[["n", "Schwäche der Nachbarn", "fire"], ["s", "Stärke der Eroberer", "land"], ["u", "Umgang mit den Eroberten", "people"]],
			[
				["Byzanz und Persien haben jahrzehntelang Krieg geführt.", "n", "Beide Reiche waren danach erschöpft."],
				["Viele Christen in Ägypten streiten mit der Kirche in Konstantinopel.", "n", "Der Streit schwächte Byzanz von innen."],
				["Der Glaube eint Stämme, die sich vorher bekämpften.", "s", "Das gab den Heeren Zusammenhalt."],
				["Reiter auf Pferden und Kamelen sind schnell am Ziel.", "s", "Es geht um das Heer."],
				["Juden und Christen dürfen gegen eine Steuer ihren Glauben behalten.", "u", "Es geht um die Menschen in den eroberten Städten."],
			],
			"Erst alles zusammen erklärt das Tempo!",
		),
		place(
			"steps",
			"Von Mekka bis Gallien",
			"Ordne von früh nach spät.",
			[["s1", "um 570", "earth"], ["s2", "622", "sun"], ["s3", "632", "law"], ["s4", "711", "land"], ["s5", "732", "fire"]],
			[
				["Mohammed wird in Mekka geboren.", "s1", "Damit beginnt die Reihe."],
				["Er zieht nach Medina.", "s2", "Mit diesem Jahr beginnt die islamische Zeitrechnung."],
				["Er stirbt, Kalifen folgen ihm nach.", "s3", "Zehn Jahre nach der Hidschra."],
				["Muslimische Heere setzen nach Spanien über.", "s4", "Zuerst mussten sie Nordafrika erobern."],
				["Ein fränkisches Heer hält sie in Gallien auf.", "s5", "Nach Gallien kamen sie erst über Spanien."],
			],
			"Von der Geburt Mohammeds bis zur Schlacht zwischen Tours und Poitiers!",
		),
	],
	tip: "Schieb die Zeit im ersten Bild noch einmal zurück.",
	practice: [
		type("t1", "In welchem Jahr zog Mohammed von *Mekka nach Medina*?", ["622", "622 n. Chr."], "Mit der Hidschra 622 beginnt die islamische Zeitrechnung.", "Es ist das erste Jahr auf dem Schieber."),
		choice("c1", "Wer führte die Muslime *nach Mohammeds Tod*?", "die Kalifen", [["der Kaiser in Konstantinopel", "Er war ihr Gegner."], ["die Bischöfe", "Bischöfe leiten christliche Gemeinden."]], "Kalif bedeutet Nachfolger.", "Das Wort heißt übersetzt: Nachfolger."),
		tap("t2", "Was gehört zu den *fünf Grundpflichten*?", ["Gebet", "Taufe", "Fasten im Ramadan", "Almosen"], [0, 2, 3], "Die Taufe gehört zum Christentum.", "Eines davon kennst du aus der Kirche."),
	],
	bonus: [
		choice("b1", "Ein islamisches Jahr richtet sich nach dem *Mond* und hat etwa 354 Tage.\nUnser Jahr hat 365 Tage.\nWas folgt daraus für den Ramadan?", "Er wandert durch alle Jahreszeiten.", [["Er liegt immer im Winter.", "Dann müssten beide Jahre gleich lang sein."], ["Er dauert jedes Jahr elf Tage länger.", "Der Monat bleibt gleich lang. Sein Beginn verschiebt sich."], ["Er fällt alle vier Jahre aus.", "Er findet in jedem islamischen Jahr statt."]], "365 − 354 = 11. Darum beginnt der Ramadan bei uns jedes Jahr etwa elf Tage früher.", "Rechne aus, um wie viele Tage sich die Jahre unterscheiden."),
		tap("b2", "Eine christliche Familie in Damaskus lebt um 660 unter einem *Kalifen*.\nWelche *zwei* Sätze passen zu ihr?", ["Wir zahlen eine besondere Steuer.", "Wir mussten sofort Muslime werden.", "Wir hören jetzt oft Arabisch.", "Wir gehören noch zu Byzanz."], [0, 2], "Christen und Juden durften ihren Glauben behalten, hatten aber nicht dieselben Rechte wie Muslime. Arabisch wurde nach und nach die gemeinsame Sprache.", "Wie gingen die Eroberer mit Christen und Juden um?"),
	],
	jobs: ["Erkläre, was die Hidschra ist und warum 622 wichtig ist.", "Nenne drei Gründe für die schnelle Ausbreitung."],
	starts: ["Die Hidschra ist …", "Die Nachbarreiche waren …", "Christen und Juden durften …"],
	topic: "Der Islam breitet sich aus",
	note: "Das Reich der Kalifen um 750.",
};

const franks: StudioLesson = {
	id: "g6-franken",
	picture: clovisMap,
	explore: {
		kind: "beats",
		calls: ["Er siegt in Gallien", "Er lässt sich taufen", "Er wird immer mächtiger"],
		captions: [
			"Um 482 wird *Chlodwig* König über einen kleinen Teil der *Franken*. Seine Familie heißt *Merowinger*.",
			"486 besiegt er den letzten *römischen Machthaber* in Gallien. Sein Gebiet wächst weit nach Süden.",
			"Um 500 lässt er sich *katholisch taufen*, wahrscheinlich in Reims. So glaubt er wie die meisten Menschen in Gallien.",
			"Er schaltet andere fränkische Könige aus. Als er 511 stirbt, gehört ihm *der größte Teil Galliens*.",
		],
	},
	finalLook: "3",
	hook: "Ein kleiner König, ein Sieg, eine *Taufe*. Klick dich durch und sieh, was daraus wird!",
	found: "Aus einem kleinen Gebiet wurde um 500 das *Frankenreich*.",
	pieces: [
		{
			title: "Eine kluge Taufe",
			text: "Die Menschen in Gallien und ihre Bischöfe waren *katholisch*. Andere germanische Könige folgten einer anderen christlichen Richtung. Mit der Taufe gewann Chlodwig *Kirche und Bevölkerung* für sich.",
			picture: baptism,
			look: "namen",
		},
		{
			title: "Drei Traditionen",
			text: "*Germanisch* war der König als siegreicher Anführer. *Römisch* waren Latein, Münzen und Städte. *Christlich* waren Bischöfe und Klöster. Das Frankenreich *verband* alle drei.",
			picture: strands,
			look: "0",
		},
		{
			title: "Missionare in Bayern",
			text: "*Kilian* wirkte in Würzburg, *Emmeram* in Regensburg. Sie warben für den christlichen Glauben. *739* richtete *Bonifatius* vier Bistümer ein: Regensburg, Passau, Freising und Salzburg.",
			picture: bishops,
			look: "reg pas fre sal 739",
		},
	],
	rounds: [
		spot(
			"Vier Bistümer von 739",
			"Welche Stadt ist gemeint?",
			"0",
			[["reg", 400, 130, "nördlichster Punkt", 46], ["pas", 534, 194, "Punkt ganz im Osten", 46], ["fre", 365, 223, "Punkt am kleineren Fluss in der Mitte", 46], ["sal", 493, 314, "Punkt ganz im Süden", 46]],
			[
				["*Passau*: Hier treffen sich Donau, Inn und Ilz.", "pas", "Die Stadt liegt ganz im Osten Bayerns."],
				["*Regensburg*: Hier macht die Donau ihren nördlichsten Bogen.", "reg", "Folge der Donau bis zu ihrer höchsten Stelle auf der Karte."],
				["*Salzburg*: Die Stadt liegt heute in Österreich.", "sal", "Such den Punkt am Rand der Alpen."],
				["*Freising*: Die Stadt liegt an der Isar, nördlich von München.", "fre", "Die Isar fließt von Süden zur Donau."],
			],
			"Bonifatius hätte seine Freude an dir!",
			bishops,
		),
		place(
			"boxes",
			"Woher kommt das?",
			"Germanisch, römisch oder christlich?",
			[["g", "germanisch", "land"], ["r", "römisch", "fire"], ["c", "christlich", "water"]],
			[
				["Die Krieger schwören ihrem König Treue.", "g", "Solche Gefolgschaft war bei den Germanen Brauch."],
				["Der König muss Siege vorweisen.", "g", "Kriegsglück galt als Zeichen eines guten Königs."],
				["Gesetze schreibt man auf Latein auf.", "r", "Denk an die Sprache der alten Verwaltung."],
				["In den Städten prägt man Münzen.", "r", "Städte und Münzen gab es dort schon vor den Franken."],
				["Bischöfe beraten den König.", "c", "Sie gehören zur Kirche."],
				["Mönche gründen Klöster.", "c", "Mönche leben nach ihrem Glauben."],
			],
			"Das Frankenreich hat drei Wurzeln!",
		),
		talk(
			"Chlodwig braucht Rat",
			"Das Gespräch ist erfunden. Wäge ab: *Was nützt ihm die Taufe?*",
			"clovis",
			"levent",
			[
				["Ich habe Gallien erobert. Wozu brauche ich auch noch die Bischöfe?", [["Sie sind in den Städten angesehen, und die Menschen hören auf sie.", "", true], ["Sie sind die besten Krieger.", "Bischöfe leiteten Gemeinden, keine Heere."], ["Sie sind dir egal, du hast ja gewonnen.", "Regieren ist schwerer als erobern."]]],
				["Andere germanische Könige sind auch Christen. Das genügt doch!", [["Sie folgen einer anderen Richtung. Die Menschen hier sind katholisch.", "", true], ["Ja, alle glauben genau dasselbe.", "Es gab zwei Richtungen, und sie stritten miteinander."], ["Dann bleib bei den alten Göttern.", "So bliebest du deinem Volk in Gallien fremd."]]],
				["Und was gewinne ich?", [["Die Kirche und die Bevölkerung Galliens stehen hinter dir.", "", true], ["Der Papst macht dich zum Kaiser.", "Kaiser wurde ein Frankenkönig erst 300 Jahre später."], ["Du bekommst viel Gold vom Papst.", "Davon ist nichts überliefert."]]],
			],
			"Gut. Dann führt mich zum Taufbecken!",
			"Glaube und Politik gehörten hier zusammen.",
		),
	],
	tip: "Klick das erste Bild noch einmal durch.",
	practice: [
		type("t1", "Wer richtete *739* in Bayern Bistümer wie Regensburg und Freising ein?", ["Bonifatius", "Bischof Bonifatius", "der heilige Bonifatius", "Bonifazius"], "Es waren vier: Regensburg, Passau, Freising und Salzburg.", "Der Name des Missionars beginnt mit Boni."),
		order("t2", "Bring Chlodwigs Aufstieg in die *richtige Reihenfolge*.", ["König eines Teilstammes", "Sieg über den römischen Machthaber", "katholische Taufe", "Herrscher über den größten Teil Galliens"], "Um 482, 486, um 500 und 511.", "Zuerst war er König eines kleinen Gebiets."),
		choice("c1", "Was brachten die *Klöster* ins Land?", "Schulen und lateinische Bücher", [["ein großes Heer für den König", "Mönche waren keine Soldaten."], ["Bistümer in Gallien", "Bistümer gab es in Gallien schon zur Römerzeit."]], "In den Klöstern lernte man lesen und schreiben, und Mönche schrieben Bücher ab.", "Wer konnte damals lesen und schreiben?"),
	],
	bonus: [
		choice("b1", "Um 510 lässt ein Frankenkönig Gesetze aufschreiben.\nSie sind auf *Latein* verfasst. Wer stiehlt, zahlt eine Buße an den Bestohlenen, wie es bei den Franken *alter Brauch* ist.\nWas zeigt diese Quelle?", "Römisches und Germanisches verbinden sich.", [["Die Franken hatten alles Römische abgeschafft.", "In welcher Sprache sind die Gesetze geschrieben?"], ["Das römische Recht galt unverändert weiter.", "Woher stammt die Regel mit der Buße?"], ["Die Kirche allein machte die Gesetze.", "Der König ließ sie aufschreiben."]], "Die Schrift und die Sprache sind römisch, der Inhalt ist fränkischer Brauch. So sah das Frankenreich an vielen Stellen aus.", "Prüfe Sprache und Inhalt einzeln."),
		tap("b2", "Stell dir vor, Chlodwig hätte sich *nicht* katholisch taufen lassen.\nWelche *zwei* Folgen wären wahrscheinlich?", ["Die Bischöfe hätten ihn weniger unterstützt.", "Er wäre römischer Kaiser geworden.", "Die Gallorömer hätten ihn eher als Fremden gesehen.", "Die Hunnen hätten Gallien verlassen."], [0, 2], "Was wäre gewesen, wenn? Solche Fragen helfen dir, die wirkliche Bedeutung der Taufe zu erkennen.", "Wen gewann er durch die Taufe für sich?"),
	],
	jobs: ["Beschreibe Chlodwigs Aufstieg in drei Schritten.", "Warum war die Mission für Bayern wichtig?"],
	starts: ["Zuerst war Chlodwig …", "Durch die Taufe …", "Im Jahr 739 …"],
	topic: "Chlodwig und das Frankenreich",
	note: "Chlodwigs Reich im Jahr 511.",
};

const QUESTION: Control = { id: "q", label: "Frage", stops: ["Wer hilft ihm?", "Wo regiert er?", "Was glaubt er?", "Wer krönt ihn?"] };
const COMPARED = [
	"Augustus bezahlt *Soldaten und Beamte*. Karl vertraut auf die *Treue* seiner Gefolgsleute und gibt ihnen dafür Land.",
	"Augustus regiert von *Rom* aus. Karl *reist* mit seinem Hof von Pfalz zu Pfalz.",
	"Augustus ehrt die *römischen Götter*. Karl versteht sich als Beschützer der *Kirche*.",
	"Augustus bekam *keine Krone*. Karl krönt der *Papst*.",
];
const charles: StudioLesson = {
	id: "g6-karl",
	picture: coronation,
	explore: {
		kind: "finds",
		spots: [
			{ id: "papst", x: 500, y: 232, r: 52, label: "Mann mit hoher weißer Mütze", ask: "Der Mann im weißen Gewand:", answer: "*Papst Leo III.* Dass ein Papst den Kaiser krönt, ist *neu*." },
			{ id: "krone", x: 366, y: 158, r: 40, w: 48, label: "Krone in der Luft", ask: "Die Krone:", answer: "Sie macht Karl zum *Kaiser*. Seit *476* gab es im Westen keinen mehr." },
			{ id: "karl", x: 344, y: 290, r: 52, label: "kniender Mann mit Bart", ask: "Der Mann auf den Knien:", answer: "*Karl*, König der Franken. Er betet in der *Peterskirche* in Rom." },
			{ id: "franken", x: 108, y: 268, r: 56, w: 90, label: "zwei Krieger links", ask: "Die Männer links:", answer: "Fränkische *Gefolgsleute*. Sie haben Karl Treue geschworen." },
			{ id: "roemer", x: 706, y: 268, r: 56, w: 88, label: "zwei Leute rechts", ask: "Die Leute rechts:", answer: "Menschen aus *Rom*. Sie rufen Karl laut zum Kaiser aus." },
		],
	},
	finalLook: "0 papst krone karl franken roemer",
	hook: "Weihnachten im Jahr *800* in Rom. Was geschieht hier? Tipp alles an!",
	found: "Am *25. Dezember 800* bekam der Westen wieder einen *Kaiser*, eng verbunden mit der Kirche.",
	pieces: [
		{
			title: "Ein Kaiser auf Reisen",
			text: "Karls Reich reichte von der Nordsee bis Mittelitalien. Eine feste Hauptstadt fehlte: Der Hof zog von *Pfalz* zu Pfalz, am liebsten nach *Aachen*. *Grafen* verwalteten das Land.",
			picture: charlesMap,
			look: "pfalz",
		},
		{
			title: "Krieg und Zwang",
			text: "Über dreißig Jahre kämpfte Karl gegen die *Sachsen* und *zwang* sie zur Taufe. Nach fränkischen Berichten ließ er 782 viele Gefangene töten. 788 setzte er *Bayerns Herzog Tassilo* ab.",
			picture: saxons,
			look: "0",
		},
		{
			title: "Schule und Schrift",
			text: "Karl förderte *Klosterschulen* und eine klare, gut lesbare *Schrift*. Aus ihr wurden unsere *Kleinbuchstaben*. Er starb 814 in Aachen.",
			picture: abbey,
			look: "0",
		},
	],
	rounds: [
		tune(
			"Zwei Kaiser im Vergleich",
			"800 Jahre liegen zwischen *Augustus* und *Karl*. Stell die Frage, die passt.",
			[QUESTION],
			[0],
			([q]) => COMPARED[q],
			[
				["Einer hat eine Hauptstadt, der andere ist *unterwegs*.", ([q]) => q === 1, "Es geht um den Ort, von dem aus sie herrschen."],
				["Hier spielt auf einmal der *Papst* mit.", ([q]) => q === 3, "Es geht um einen feierlichen Augenblick."],
				["Einmal zählt *Geld*, einmal *Treue*.", ([q]) => q === 0, "Es geht um die Menschen, auf die sie sich stützen."],
				["Hier *Tempel*, dort *Kirche*.", ([q]) => q === 2, "Es geht um die Religion."],
			],
			"Vier Fragen, vier Unterschiede!",
			{ picture: twoEmperors, look: ([q]) => `q${q}` },
		),
		place(
			"boxes",
			"Wie in der Antike oder neu?",
			"Vergleiche Karl mit den *römischen Kaisern*.",
			[["k", "Kontinuität: wie früher", "earth"], ["w", "Wandel: neu", "sun"]],
			[
				["Karl trägt den Titel Kaiser.", "k", "Den Titel hatten schon die Römer."],
				["Urkunden schreibt man auf Latein.", "k", "Latein war schon die Sprache der Römer."],
				["Der Kaiser will über viele Völker herrschen.", "k", "Denk an das Römische Reich."],
				["Der Papst setzt ihm die Krone auf.", "w", "Zur Zeit des Augustus gab es keine Christen."],
				["Der Hof reist von Pfalz zu Pfalz.", "w", "Römische Kaiser hatten eine Hauptstadt."],
				["Gefolgsleute bekommen Land für ihre Treue.", "w", "Augustus bezahlte Soldaten und Beamte."],
			],
			"Alter Titel, neuer Inhalt!",
		),
		place(
			"boxes",
			"Wer könnte so sprechen?",
			"Die Sätze sind erfunden. Ordne sie einer *Sicht* zu.",
			[["h", "Karls Hof", "water"], ["s", "ein Sachse", "fire"], ["f", "Forschende heute", "law"]],
			[
				["Unser Herr bringt den Heiden endlich den rechten Glauben!", "h", "So lobt man seinen eigenen König."],
				["Er nimmt uns unsere Götter und unsere Freiheit.", "s", "Hier spricht jemand, der besiegt wurde."],
				["Er förderte Schulen, führte aber auch grausame Kriege.", "f", "Dieser Satz nennt beide Seiten."],
				["Kein König war je so gerecht und stark wie er.", "h", "Das ist reines Lob."],
				["Mein Bruder kam 782 nicht mehr zurück.", "s", "In diesem Jahr ließ Karl Gefangene töten."],
				["Unsere Berichte stammen fast alle von Franken.", "f", "Dieser Satz prüft die Quellen."],
			],
			"Du hast gehört, wer da spricht!",
		),
	],
	tip: "Denk an die Szene in der Peterskirche.",
	practice: [
		type("t1", "In welchem *Jahr* wurde Karl der Große zum Kaiser gekrönt?", ["800", "800 n. Chr.", "im Jahr 800"], "Es war der Weihnachtstag des Jahres 800.", "Es ist eine runde Zahl."),
		choice("c1", "Was geht auf die *Schrift* aus Karls Zeit zurück?", "unsere Kleinbuchstaben", [["die römischen Zahlen", "Die waren schon in der Antike in Gebrauch."], ["die Bildzeichen der Hieroglyphen", "Die kennst du aus Ägypten."]], "Karl förderte eine klare, gut lesbare Schrift. In den Klosterschulen lernte man sie.", "In diesem Satz findest du sie fast überall."),
		tap("t2", "Was war bei Karl *anders* als bei Augustus?", ["der Titel Kaiser", "die Krönung durch den Papst", "das Regieren auf Reisen", "die lateinischen Urkunden"], [1, 2], "Titel und Sprache blieben gleich. Das ist Kontinuität.", "Zwei Dinge gab es schon in Rom."),
	],
	bonus: [
		tap("b1", "Einhard kannte Karl gut und schrieb sein Leben auf.\nEr behauptet: Karl hätte die Kirche an diesem Tag nicht betreten, wenn er vom Plan des Papstes *gewusst* hätte.\nWelche *zwei* Erklärungen sind möglich?", ["Karl sollte bescheiden wirken.", "Karl war kein Christ.", "Karl wollte die Krone nicht dem Papst verdanken.", "Karl hatte den Papst noch nie getroffen."], [0, 2], "Ob Karl wirklich nichts wusste, bezweifeln viele Forschende. Einhard schrieb als Bewunderer. Darum fragt man immer: Wem nützt dieser Satz?", "Einhard bewunderte Karl. Wie sollte Karl auf die Leser wirken?"),
		type("b2", "476 wurde der letzte Kaiser im Westen abgesetzt.\nDann wurde Karl gekrönt.\nWie viele *Jahre* gab es dort keinen Kaiser?", ["324", "324 Jahre"], "800 − 476 = 324. So lange gab es im Westen keinen Kaiser. In Konstantinopel regierten in dieser Zeit weiter Kaiser.", "Du brauchst das Jahr der Krönung."),
	],
	jobs: ["Beschreibe die Kaiserkrönung: Wann, wo, durch wen?", "Vergleiche Karl mit Augustus: Was blieb, was war neu?"],
	starts: ["Am 25. Dezember 800 …", "Wie bei Augustus …", "Neu war …"],
	topic: "Karl der Große wird Kaiser",
	note: "Weihnachten 800 in der Peterskirche in Rom.",
};

export const CHANGE: StudioLesson[] = [end, worlds, islam, franks, charles];
