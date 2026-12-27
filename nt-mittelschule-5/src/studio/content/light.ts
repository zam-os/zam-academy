// Lernbereich 2, second part: the skin and how to protect it, light and
// shadow, mirrors and traffic, colours, and the eye.
import { screens } from "../scenes/bonus";
import { ANGLES, colours, eye, lorry, mirror, prism, road, seenAs, shadow, sharpAt, SPOTS } from "../scenes/light";
import { dangers, HOURS, lake, skin } from "../scenes/skin";
import type { Control, StudioLesson } from "../types";
import { bonusTap, c, choice, mixer, place, spot, tap, tune, type } from "./make";

const skinLayers: StudioLesson = {
	id: "nt5-haut-aufbau-eigenschaften",
	picture: skin,
	explore: {
		kind: "finds",
		spots: [
			{ id: "ober", x: 170, y: 134, r: 30, label: "ganz oben", ask: "die dünne Schicht oben", answer: "*Oberhaut*: Verhornte Zellen halten Schmutz und Keime ab. *Pigmente* schützen vor UV-Licht." },
			{ id: "leder", x: 310, y: 236, r: 38, label: "in der Mitte", ask: "die rote Schicht in der Mitte", answer: "*Lederhaut*: fest, voller Blutgefäße, Drüsen und Nerven." },
			{ id: "unter", x: 230, y: 346, r: 38, label: "ganz unten", ask: "die gelbe Schicht unten", answer: "*Unterhaut*: Fett polstert dich und hält dich warm." },
			{ id: "schweiss", x: 430, y: 240, r: 36, label: "blauer Kanal", ask: "der blaue Schlauch", answer: "*Schweißdrüse*: Schweiß kommt durch diesen Kanal nach oben und kühlt dich." },
			{ id: "tast", x: 526, y: 176, r: 32, label: "gelber Punkt am Nerv", ask: "der gelbe Punkt am Nerv", answer: "*Tastkörperchen*: Es meldet Druck und Berührung an dein Gehirn." },
		],
	},
	finalLook: "schichten",
	hook: "Deine Haut unter der Riesenlupe! Tippe an, was darin steckt.",
	found: "Drei Schichten: *Oberhaut, Lederhaut, Unterhaut*. Jede hat ihre Aufgabe.",
	pieces: [
		{
			title: "Oberhaut: der Schutzschild",
			text: "Außen liegen *verhornte, abgestorbene Zellen*. *Pigmentzellen* bilden den Farbstoff *Melanin* gegen UV-Licht. An der Fußsohle ist die Haut dick, am Augenlid hauchdünn.",
			look: "ober",
		},
		{
			title: "Lederhaut: die Werkstatt",
			text: "Hier liegen *Haarwurzeln, Schweißdrüsen, Talgdrüsen, Blutgefäße* und *Sinneszellen* für Druck, Schmerz, Wärme und Kälte. Talg hält die Haut geschmeidig.",
			look: "leder",
		},
		{
			title: "Unterhaut: das Polster",
			text: "Das *Fettgewebe* federt Stöße ab und hält die Körperwärme fest. Die Haut ist 1,5 bis 2 m² groß, dehnbar und unser größtes Organ zum Fühlen und Schützen.",
			look: "unter",
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Schicht macht das?",
			"Sortiere die Aufgaben.",
			[["o", "Oberhaut", "matter"], ["l", "Lederhaut", "heat"], ["u", "Unterhaut", "light"]],
			[
				["hält Schmutz und Keime ab", "o", "Der Schutzschild liegt ganz außen."],
				["bildet Pigmente gegen UV-Licht", "o", "Das Licht trifft zuerst die oberste Schicht."],
				["gibt Schweiß zum Kühlen ab", "l", "Suche im Bild die Schweißdrüse."],
				["spürt, ob etwas rau oder heiß ist", "l", "Suche im Bild die Tastkörperchen."],
				["lässt Haare wachsen", "l", "Wo sitzt die Haarwurzel?"],
				["polstert Stöße ab", "u", "Fett ist weich."],
				["hält die Körperwärme fest", "u", "Fett leitet Wärme schlecht."],
			],
			"Drei Schichten, drei Berufe.",
		),
		spot(
			"Finde die Teile",
			"Tippe im Bild auf das richtige Teil.",
			"0",
			[["haar", 220, 262, "dunkle Verdickung am unteren Ende des Haars", 34], ["schweiss", 428, 240, "blauer, eingerollter Schlauch", 36], ["tast", 526, 176, "gelber Punkt rechts am Nerv", 32], ["unter", 260, 350, "gelbe Schicht ganz unten", 38], ["ober", 340, 134, "helle Schicht ganz oben", 30]],
			[
				["Hier wächst das Haar.", "haar", "Folge dem Haar bis an sein unteres Ende."],
				["Hier entsteht der Schweiß.", "schweiss", "Gesucht ist der eingerollte Schlauch."],
				["Hier liegt das Fettpolster.", "unter", "Das Polster liegt am tiefsten."],
				["Hier sind die Zellen verhornt.", "ober", "Verhornte Zellen liegen ganz außen."],
				["Hier spürst du einen Druck.", "tast", "Gesucht ist ein kleiner gelber Punkt an einem Nerv."],
			],
			"Du kennst dich in deiner Haut aus!",
		),
		mixer(
			"Rot und nass beim Sport",
			"Mila ist gerannt. Was macht ihre Haut?",
			["0", "0", "sport", "sport schweiss"],
			[
				["Die Muskeln erzeugen viel", [["Wärme", "", true], ["Kälte", "Beim Rennen wird dir heiß."]], "."],
				["Die Blutgefäße werden", [["weiter", "", true], ["enger", "Enge Gefäße halten die Wärme im Körper."]], ": Die Haut wird rot."],
				["Der Schweiß verdunstet und", [["kühlt die Haut", "", true], ["wärmt die Haut", "Denk ans Gefühl, wenn du nass aus dem Wasser kommst."]], "."],
			],
			"Rot werden und schwitzen: So kühlt sich dein Körper.",
		),
	],
	tip: "Such im Bild: Wo beginnt der blaue Schlauch?",
	slips: ["Außen liegen nur verhornte Zellen. Sie sind sehr dünn.", "So tief reicht die Haut nicht."],
	practice: [
		choice("reihe", "Welche Reihenfolge stimmt von außen nach innen?", "Oberhaut, Lederhaut, Unterhaut", [["Lederhaut, Oberhaut, Unterhaut", "„Ober“ heißt: ganz oben."], ["Unterhaut, Lederhaut, Oberhaut", "Das ist genau umgekehrt."]], "Oben die Oberhaut, in der Mitte die Lederhaut, unten die Unterhaut.", "Die Namen „Ober“ und „Unter“ verraten es."),
		tap("leder", "Was liegt in der Lederhaut?", ["Schweißdrüsen", "Blutgefäße", "Fettpolster", "Haarwurzeln"], [0, 1, 3], "Das Fettpolster liegt darunter, in der Unterhaut.", "Schau dir die rote Schicht an."),
	],
	bonus: [
		choice(
			"wal",
			"Robben leben im eiskalten Wasser. Welche Hautschicht ist bei ihnen wohl besonders dick?",
			"die Unterhaut mit viel Fett",
			[["die Oberhaut mit ihren Hornzellen", "Hornzellen schützen die Oberfläche. Gesucht ist ein Polster gegen Wärmeverlust."], ["die Lederhaut mit ihren Schweißdrüsen", "Schweiß hilft beim Abkühlen. Welche Schicht hält Wärme im Körper?"]],
			"Die Unterhaut mit viel Fett ist besonders dick. Das Fettgewebe isoliert und bremst den Wärmeverlust an das kalte Wasser.",
		),
		bonusTap(
			"druesen",
			"Nele zeichnet zwei Hautdrüsen. Eine hilft beim Abkühlen, die andere hält die Haut geschmeidig. Welche beiden Stoffe geben sie ab?",
			["Melanin", "Schweiß", "Blut", "Talg"],
			[1, 3],
			"Schweiß aus den Schweißdrüsen hilft beim Abkühlen. Talg aus den Talgdrüsen hält die Haut geschmeidig. Melanin ist ein Farbstoff.",
			"Suche in den beiden Aufgaben der Drüsen Hinweise darauf, welche Stoffe sie bilden.",
		),
	],
	jobs: ["Stell die drei Schichten und ihre Aufgaben vor.", "Warum wirst du beim Sport rot und nass?"],
	starts: ["Ganz außen liegt …", "In der Lederhaut …", "Die Unterhaut …"],
	topic: "was in der Haut steckt",
	note: "Drei Schichten halten zusammen.",
};

const PROTECT: Control[] = [
	{ id: "z", label: "Uhrzeit", stops: HOURS.map((h) => `${h} Uhr`), slider: true },
	{ id: "h", label: "Hut", stops: ["ohne", "auf"] },
	{ id: "c", label: "Sonnencreme", stops: ["ohne", "dick eingecremt"] },
	{ id: "s", label: "Sonnenschirm", stops: ["zu", "auf"] },
];
const readLake = ([z, h, cr, s]: number[]): string => {
	if (z === 0 || z === 4) return `*${HOURS[z]} Uhr*: Die Sonne steht tief. Die UV-Strahlung ist *schwach*.`;
	if (z === 1) return "*10 Uhr*: Die UV-Strahlung nimmt zu. Jetzt spätestens eincremen!";
	const open = [h ? "" : "Hut", cr ? "" : "Creme", s ? "" : "Schatten"].filter(Boolean);
	if (!open.length) return `*${HOURS[z]} Uhr*: UV stark, aber Ben ist *gut geschützt*.`;
	return open.length === 3
		? `*${HOURS[z]} Uhr*: UV stark! Schon nach *wenigen Minuten* droht ein Sonnenbrand.`
		: `*${HOURS[z]} Uhr*: UV stark! Es fehlt noch: *${open.join(" und ")}*.`;
};
const protect: StudioLesson = {
	id: "nt5-hautschutz-hauttypen",
	picture: lake,
	explore: {
		kind: "tune",
		controls: PROTECT,
		start: [0, 0, 0, 0],
		read: readLake,
		goal: ([z, h, cr, s]) => z === 2 && h + cr + s === 3,
	},
	finalLook: "z2 h1 c1 s1",
	hook: "Ben ist um *12 Uhr* am See. Stell die Uhr und schütze Bens Haut!",
	found: "Mittags ist *UV-Strahlung* am stärksten. Erst *alles zusammen* schützt gut.",
	pieces: [
		{
			title: "Was der Haut schadet",
			text: "*UV-Strahlung* macht Sonnenbrand und auf Dauer *Hautkrebs*. *Schürfwunden* lassen Keime herein. Starke *Reiniger* zerstören den Schutzfilm der Haut.",
			picture: dangers,
			look: "0",
		},
		{
			title: "Hauttyp und Eigenschutzzeit",
			text: "Sehr helle Haut (Typ I) wird mittags oft in *unter 10 Minuten* rot, helle (Typ II) nach 10 bis 20. Dunklere Haut hält länger. Schutz brauchen *alle*!",
			look: "z2 h0 c0 s0",
		},
		{
			title: "Vier Schützer",
			text: "*Schatten* von 11 bis 15 Uhr, *Hut, Sonnenbrille* und dichte *Kleidung*, *Creme* mit hohem *LSF*, kurze Zeit in der Sonne. LSF 30 verlängert die Eigenschutzzeit nur rechnerisch. Nie ausreizen!",
			look: "z2 h1 c1 s1",
		},
	],
	rounds: [
		tune(
			"Ein Tag am See",
			"Stell die Uhr und den Schutz passend ein.",
			PROTECT,
			[2, 0, 0, 0],
			readLake,
			[
				["Such eine Zeit mit *schwacher* UV-Strahlung.", ([z]) => z === 0 || z === 4, "Morgens und abends steht die Sonne tief."],
				["Es ist 14 Uhr. Setz zuerst den *Hut* auf!", ([z, h]) => z === 3 && h === 1, "Stell die Uhr auf 14 Uhr und setz den Hut auf."],
				["Es ist 14 Uhr. Schütze Ben jetzt *rundum*!", ([z, h, cr, s]) => z === 3 && h + cr + s === 3, "Hut, Creme und Schirm gehören zusammen."],
			],
			"Bens Haut ist sicher.",
		),
		place(
			"boxes",
			"Gefahr oder Schutz?",
			"Sortiere die Situationen.",
			[["uv", "Gefahr: UV und Hitze", "heat"], ["me", "Gefahr: Verletzung", "matter"], ["ok", "guter Schutz", "safe"]],
			[
				["mittags ohne T-Shirt am See liegen", "uv", "Zwischen 11 und 15 Uhr ist die UV-Strahlung am stärksten."],
				["lange ohne Hut in der prallen Sonne", "uv", "Am Kopf droht ein Sonnenstich."],
				["Abflussreiniger ohne Handschuhe", "me", "Der Reiniger greift die Haut an."],
				["raue Kisten ohne Handschuhe tragen", "me", "Dabei gibt es Schürfwunden und Blasen."],
				["Schnorcheln im UV-Shirt", "ok", "Dichter Stoff hält UV-Strahlen ab."],
				["alle zwei Stunden nachcremen", "ok", "Schwimmen und Schwitzen tragen die Creme ab."],
			],
			"Du erkennst Gefahren rechtzeitig.",
		),
		mixer(
			"Bens roter Rücken",
			"Ben hat beim Schwimmen nichts gemerkt. Abends brennt der Rücken. Warum?",
			null,
			[
				["Das Wasser hat die Haut", [["gekühlt", "", true], ["geschützt", "UV-Strahlen dringen auch ins Wasser ein."]], "."],
				["Die Rötung kommt", [["erst Stunden später", "", true], ["sofort", "Ben sah die Rötung erst am Abend."]], "."],
				["Nach dem Baden muss man", [["neu eincremen", "", true], ["nichts mehr tun", "Wasser und Handtuch tragen die Creme ab."]], "."],
			],
			"UV-Strahlung spürst du nicht. Warte nie auf das Brennen!",
		),
	],
	tip: "LSF heißt Lichtschutzfaktor. Ein Faktor ist eine Zahl zum Malnehmen.",
	slips: ["Auch mit Creme ist die Zeit in der Sonne begrenzt.", "Gegen Sonnenstich hilft der Hut, nicht die Creme."],
	practice: [
		choice("mittag", "Wann ist die UV-Strahlung im Sommer am stärksten?", "zwischen 11 und 15 Uhr", [["morgens um 8 Uhr", "Da steht die Sonne noch tief."], ["abends um 19 Uhr", "Da steht die Sonne schon wieder tief."]], "Mittags steht die Sonne hoch, die UV-Strahlung ist stark.", "Stell im Bild die Uhr: Wann erscheint „UV hoch“?"),
		tap("schutz", "Was schützt vor Sonnenbrand?", ["Schatten", "dichte Kleidung", "nasse Haut", "Sonnencreme"], [0, 1, 3], "Wasser auf der Haut schützt nicht vor UV-Strahlung.", "Eines davon fühlt sich nur kühl an."),
	],
	bonus: [
		bonusTap(
			"schutzfilm",
			"Bei zwei Notizen passen Ursache und Wirkung zusammen. Welche sind es?",
			["Reibung und Sonnenbrand", "Schürfwunde und Eintrittsstelle für Keime", "UV-Strahlung und Schürfwunde", "Starker Reiniger und beschädigter Schutzfilm"],
			[1, 3],
			"Eine Schürfwunde öffnet Keimen einen Weg durch die Haut. Ein starker Reiniger kann den natürlichen Schutzfilm der Haut angreifen.",
			"Unterscheide eine Verletzung durch Reibung von einer Schädigung durch einen chemischen Stoff.",
		),
		choice(
			"typ",
			"Amir hat dunkle Haut (Typ V). Was stimmt?",
			"Amir hat mehr Eigenschutz, braucht aber auch Schutz.",
			[["Bei diesem Hauttyp zeigt jede Rötung sofort den Beginn eines Schadens.", "Hautschäden lassen sich nicht zuverlässig an einer sofortigen Rötung erkennen."], ["Bei gleicher UV-Strahlung röten sich alle Hauttypen gleich schnell.", "Vergleiche die Eigenschutzzeit verschiedener Hauttypen."]],
			"Amir hat mehr Eigenschutz als ein Kind mit sehr heller Haut. Trotzdem kann UV-Strahlung seine Haut schädigen. Darum braucht auch er Sonnenschutz.",
		),
	],
	jobs: ["Was gilt für Typ I und Typ IV gleich?", "Warum wartest du nicht, bis die Haut brennt?"],
	starts: ["Sehr helle Haut …", "Beide brauchen aber …", "Zwischen 11 und 15 Uhr …"],
	topic: "Schutz vor UV-Strahlen",
	note: "Schatten, Hut, Creme, kurze Zeit",
};

const BEAR: Control[] = [{ id: "p", label: "Platz des Bären", stops: ["ganz nah an der Lampe", "nah an der Lampe", "weiter weg", "nah an der Wand"], slider: true }];
const lightShadow: StudioLesson = {
	id: "nt5-licht-und-schatten",
	picture: shadow,
	explore: {
		kind: "tune",
		controls: BEAR,
		start: [2],
		read: ([p]) => ["Der Schatten ist *riesig*! Er passt nicht mehr auf die Wand.", "Der Schatten ist viel *größer* als der Bär.", "Der Schatten ist etwas größer als der Bär.", "Der Schatten ist fast so *klein* wie der Bär."][p],
		goal: ([p]) => p === 0,
	},
	finalLook: "p0",
	hook: "Mach aus dem kleinen Bären ein *riesiges Schattenmonster*!",
	found: "Nah an der Lampe wird der Schatten *groß*, nah an der Wand *klein*.",
	pieces: [
		{
			title: "Immer geradeaus",
			text: "Licht breitet sich von der Lichtquelle *geradlinig nach allen Seiten* aus. Es biegt nie um die Ecke. Die gestrichelte Linie zeigt so einen Lichtstrahl.",
			look: "p2",
		},
		{
			title: "So entsteht Schatten",
			text: "Ein *undurchsichtiger Körper* hält das Licht auf. Dahinter bleibt ein dunkler Raum: der *Schattenraum*. An der Wand siehst du das Schattenbild.",
			look: "p1",
		},
		{
			title: "Zwei Lampen, zwei Schatten",
			text: "Wohin *gar kein Licht* kommt, ist der *Kernschatten*. Wo noch *eine* der Lampen hinleuchtet, ist der hellere *Halbschatten*.",
			look: "zwei",
		},
	],
	rounds: [
		tune(
			"Schattentheater",
			"Stell den Bären an den richtigen Platz.",
			BEAR,
			[1],
			([p]) => `Der Bär steht *${BEAR[0].stops[p]}*.`,
			[
				["Das Bärenkind: Der Schatten soll möglichst klein sein.", ([p]) => p === 3, "Geh mit dem Bären zur Wand."],
				["Der Bärenriese: Der Schatten soll die Wand füllen.", ([p]) => p === 0, "Geh mit dem Bären zur Lampe."],
			],
			"Du bist Schattenregie!",
		),
		place(
			"boxes",
			"Licht, Halbschatten, Kernschatten",
			"Zwei Flutlichter A und B beleuchten eine Säule. Wie hell ist es?",
			[["l", "volles Licht", "light"], ["h", "Halbschatten", "plain"], ["k", "Kernschatten", "tool"]],
			[
				["Licht von A und von B kommt an.", "l", "Beide Lampen leuchten hierher."],
				["Nur A leuchtet hierher.", "h", "Eine der Lampen fehlt."],
				["Nur B leuchtet hierher.", "h", "Eine der Lampen fehlt."],
				["Weder A noch B kommt an.", "k", "Hier ist es am dunkelsten."],
				["Die Säule verdeckt beide Lampen.", "k", "Kein Licht heißt: der dunkelste Schatten."],
				["Hier ist es grau, nicht schwarz.", "h", "Ein bisschen Licht ist noch da."],
			],
			"Zähl einfach, wie viele Lampen du siehst.",
		),
		mixer(
			"Warum hast du einen Schatten?",
			"Bau die Erklärung zusammen.",
			["p3", "p3", "p2", "p1"],
			[
				["Licht läuft", [["geradeaus", "", true], ["um die Ecke", "Sonst gäbe es keinen Schatten."]], "."],
				["Dein Körper ist", [["undurchsichtig", "", true], ["durchsichtig", "Durchsichtig ist zum Beispiel eine Glasscheibe."]], "."],
				["Hinter dir", [["fehlt das Licht", "", true], ["entsteht schwarzes Licht", "Schwarzes Licht gibt es nicht. Dunkel heißt: kein Licht."]], "."],
			],
			"Schatten ist kein Ding, sondern fehlendes Licht.",
		),
	],
	tip: "Denk an den Bären: Wo stand er, als der Schatten riesig war?",
	slips: ["Direkt an der Wand wird der Schatten nur so groß wie die Hand.", "Die Lampe muss auf die Hand scheinen."],
	practice: [
		choice("gerade", "Wie breitet sich Licht aus?", "geradlinig nach allen Seiten", [["in Bögen", "Dann könntest du um die Ecke sehen."], ["nur nach unten", "Eine Kerze siehst du von allen Seiten."]], "Licht läuft von der Quelle aus immer geradeaus.", "Schau dir die gestrichelte Linie im Bild an."),
		tap("schatten", "Was brauchst du für ein sichtbares Schattenbild?", ["eine Lichtquelle", "einen undurchsichtigen Körper", "ein Mikrofon", "eine Fläche dahinter"], [0, 1, 3], "Der Körper hält Licht der Lampe auf. Auf der Fläche dahinter siehst du das Schattenbild.", "Eines davon hat mit Tönen zu tun."),
	],
	bonus: [
		{ ...bonusTap(
			"lampen",
			"Zwei Lampen beleuchten einen Schirm. Die Tabelle zeigt, wo ihr Licht ankommt. An welchen beiden Stellen entsteht Halbschatten?",
			["A", "B", "C", "D"],
			[0, 3],
			"Bei A kommt nur das Licht der ersten Lampe an, bei D nur das der zweiten. Mit genau einer von zwei Lampen entsteht Halbschatten. B bleibt ganz dunkel und C ist voll beleuchtet.",
			"Zähle für jede Stelle einzeln, von wie vielen Lampen dort Licht ankommt.",
		), diagram: screens },
		choice(
			"ausfall",
			"Eine Lampe beleuchtet einen undurchsichtigen Ball im dunklen Zimmer. Mia zieht den Schirm hinter dem Ball weg. Was bleibt im Modell erhalten?",
			"Der Schattenraum hinter dem Ball",
			[["Nur ein dunkler Fleck direkt auf dem Ball", "Wohin gelangen die Strahlen, die am Ball aufgehalten werden?"], ["Ein Schattenbild an der bisherigen Stelle des Schirms", "Worauf könnte dort noch ein Bild zu sehen sein?"]],
			"Der Schattenraum hinter dem Ball bleibt erhalten. Der Ball hält die Strahlen weiter auf. Auf dem Schirm konnte man einen Schnitt durch diesen Raum sehen.",
		),
	],
	jobs: ["Beschreibe den Versuch mit Lampe, Bär und Wand.", "Warum hat ein Spieler im Flutlicht zwei Schatten?"],
	starts: ["Die Lampe schickt Licht …", "Der Bär hält …", "Schiebe ich ihn näher …"],
	topic: "ein Bär wirft Schatten",
	note: "Nah an der Lampe wird der Schatten riesig.",
};

const ANGLE: Control[] = [{ id: "w", label: "Winkel der Lampe", stops: ANGLES.map((a) => `${a}°`) }];
const DRESS: Control[] = [{ id: "k", label: "Kleidung", stops: ["schwarze Jacke", "heller Kittel", "Warnweste"] }];
const mirrors: StudioLesson = {
	id: "nt5-reflexion-strassenverkehr",
	picture: road,
	explore: {
		kind: "tune",
		controls: DRESS,
		start: [0],
		read: ([k]) => ["Schwarz *verschluckt* das Licht. Nele ist kaum zu sehen!", "Heller Stoff *streut* das Licht in alle Richtungen.", "Reflektoren werfen das Licht *genau zum Auto zurück*!"][k],
		goal: ([k]) => k === 2,
	},
	finalLook: "k2",
	hook: "Es ist dunkel, ein Auto kommt. Womit wird Nele am *besten gesehen*?",
	found: "*Reflektoren* leuchten nicht selbst. Sie werfen Licht *zurück*.",
	pieces: [
		{
			title: "Das Reflexionsgesetz",
			text: "Ein Spiegel wirft Licht nach einer festen Regel zurück: *Einfallswinkel = Ausfallswinkel*. Kommt der Strahl mit 40° an, geht er mit 40° weiter.",
			picture: mirror,
			look: "w1",
		},
		{
			title: "Katzenaugen und Streifen",
			text: "In *Reflektoren* stecken winzige Spiegelecken. Sie schicken das Scheinwerferlicht *zum Fahrer zurück*. Darum gehören sie an Rad, Ranzen und Jacke.",
			look: "k2",
		},
		{
			title: "Der tote Winkel",
			text: "Neben, hinter und vor einem Lkw gibt es Zonen, die der Fahrer *nicht sieht*. Halte *Abstand*, fahre *nie rechts neben* einen abbiegenden Lkw, suche *Blickkontakt*.",
			picture: lorry,
			look: "zone rechts",
		},
	],
	rounds: [
		tune(
			"Triff das Ziel!",
			"Lenke den Lichtstrahl mit dem Spiegel.",
			ANGLE,
			[1],
			([w]) => `Einfallswinkel *${ANGLES[w]}°*, Ausfallswinkel *${ANGLES[w]}°*.`,
			[
				["Der Strahl soll mit 60° weitergehen.", ([w]) => w === 2, "Beide Winkel sind immer gleich groß."],
				["Der Strahl soll steil nach oben: mit 20°.", ([w]) => w === 0, "Stell die Lampe steiler über den Spiegel."],
			],
			"Einfallswinkel gleich Ausfallswinkel!",
			{ picture: mirror },
		),
		spot(
			"Wo ist es sicher?",
			"Der Lkw blinkt rechts. Tippe auf die Stelle.",
			"mark",
			[["rechts", ...SPOTS.rechts, "Rad rechts neben dem Lkw", 40], ["hinten", ...SPOTS.hinten, "Rad ganz dicht hinter dem Lkw", 38], ["vorn", ...SPOTS.vorn, "Rad ganz dicht vor dem Führerhaus", 38], ["weit", ...SPOTS.weit, "Rad mit viel Abstand hinter dem Lkw", 38]],
			[
				["Hier überrollt dich der Lkw beim Abbiegen!", "rechts", "Der Lkw biegt nach rechts ab. Wer steht dort?"],
				["Hier sieht dich der Fahrer über dem Lenkrad nicht.", "vorn", "Das Führerhaus ist hoch. Direkt davor ist nichts zu sehen."],
				["Zu dicht: Hier zeigt dich kein Spiegel.", "hinten", "Der Anhänger verdeckt alles, was direkt an ihm klebt."],
				["Hier wartest du sicher.", "weit", "Sicher ist, wer viel Abstand hält."],
			],
			"Merke: Siehst du das Gesicht im Spiegel, sieht der Fahrer dich.",
			lorry,
		),
		place(
			"boxes",
			"Sicher oder gefährlich?",
			"Ordne die Situationen im Verkehr.",
			[["s", "sicher", "safe"], ["g", "gefährlich", "heat"]],
			[
				["Speichenreflektoren und Licht am Rad", "s", "Beides macht dich sichtbar."],
				["gelbe Weste mit Streifen im Nebel", "s", "Die Streifen werfen Licht zurück."],
				["hinter dem Lkw warten, mit Abstand", "s", "So bleibst du im Blick."],
				["im November dunkel gekleidet ohne Licht", "g", "Schwarz verschluckt das Licht."],
				["rechts am blinkenden Lkw vorbei nach vorn", "g", "Genau dort liegt der tote Winkel."],
				["dicht vor einem Bus über die Straße", "g", "Der Fahrer sitzt hoch und sieht dich nicht."],
			],
			"Sehen und gesehen werden!",
		),
	],
	tip: "Was macht Schwarz mit dem Licht? Und was machen Reflektoren?",
	slips: ["Reflektoren brauchen keinen Strom. Sie werfen fremdes Licht zurück.", "Schwarz sendet kein Licht aus, es verschluckt Licht."],
	practice: [
		type("winkel", "Licht trifft mit einem Einfallswinkel von 35° auf einen Spiegel. Wie groß ist der Ausfallswinkel?", ["35", "35°", "35 Grad"], "Einfallswinkel und Ausfallswinkel sind gleich groß.", "Beide Winkel sind immer gleich."),
		tap("tot", "Wo liegt am Lkw ein toter Winkel?", ["rechts daneben", "dicht dahinter", "weit weg auf dem Gehweg", "dicht davor"], [0, 1, 3], "Mit viel Abstand sieht dich der Fahrer.", "Denk an die roten Zonen."),
	],
	bonus: [
		bonusTap(
			"lichtweg",
			"Eine Lampe beleuchtet eine raue, dunkle Fläche. Nach dem Polieren spiegelt die Fläche. Welche zwei Beobachtungen passen zu diesem Unterschied?",
			["Vorher wird ein Teil des Lichts in viele Richtungen gestreut.", "Vorher kommt jeder Strahl genau zur Lampe zurück.", "Nachher verteilt die glatte Fläche jeden Strahl in alle Richtungen.", "Nachher wirft die glatte Fläche einen Strahl in eine bestimmte Richtung zurück."],
			[0, 3],
			"Die raue Fläche verschluckt viel Licht und streut den Rest in viele Richtungen. An der glatten Fläche bestimmt der Einfallswinkel, in welche Richtung der Strahl zurückgeworfen wird.",
			"Vergleiche, was mit einem einzelnen Strahl am Spiegel und mit Licht auf rauem Asphalt passiert.",
		),
		choice(
			"sichtfeld",
			"Im Modell verdeckt ein Lkw einen Teil der Straße. Ein Kind steht außerhalb der Sicht durch Fenster und Spiegel. Warum hilft ein heller Reflektor allein dort nicht?",
			"Es fehlt ein sichtbarer Lichtweg zum Fahrer.",
			[["Der Reflektor lenkt Licht immer nur zur Seite.", "Überlege, wohin ein Rückstrahler das Licht schickt."], ["Ein heller Reflektor vergrößert das Sichtfeld des Spiegels.", "Die Helligkeit ändert nicht, welche Stellen der Spiegel zeigt."]],
			"Im toten Winkel fehlt ein sichtbarer Lichtweg zum Fahrer. Ein Reflektor kann Licht zurückwerfen, aber die verdeckte Stelle bleibt außerhalb des Sichtfelds.",
		),
	],
	jobs: ["Erkläre das Reflexionsgesetz und den Reflektor.", "Wie verhältst du dich neben einem Lkw?"],
	starts: ["Trifft Licht auf einen Spiegel, …", "Ein Reflektor schickt …", "Schwarze Kleidung dagegen …"],
	topic: "gesehen werden im Dunkeln",
	note: "Einfallswinkel gleich Ausfallswinkel",
};

const LAMP: Control[] = [
	{ id: "d", label: "Gegenstand", stops: ["roter Apfel", "grünes Blatt", "weißes Hemd"] },
	{ id: "l", label: "Lampe", stops: ["weiß", "rot", "grün"] },
];
const readColour = ([d, l]: number[]): string => {
	const [name] = seenAs(l, d);
	const thing = ["Der Apfel", "Das Blatt", "Das Hemd"][d];
	return name === "fast schwarz"
		? `${thing} sieht *fast schwarz* aus. Er oder es schluckt dieses Licht.`.replace("Er oder es", d ? "Es" : "Er")
		: `${thing} sieht *${name}* aus und wirft dieses Licht zurück.`;
};
const colour: StudioLesson = {
	id: "nt5-spektral-und-koerperfarben",
	picture: colours,
	explore: {
		kind: "tune",
		controls: LAMP,
		start: [0, 0],
		read: readColour,
		goal: ([d, l]) => d === 0 && l === 2,
	},
	finalLook: "d0 l2",
	hook: "Zaubertrick: Mach aus dem *roten* Apfel einen *schwarzen*! Du darfst nur die Lampe ändern.",
	found: "Farbe ist *zurückgeworfenes Licht*. Fehlt Rot in der Lampe, bleibt der Apfel dunkel.",
	pieces: [
		{
			title: "Weiß ist ein Gemisch",
			text: "Ein *Prisma* lenkt die Farben verschieden stark ab und fächert weißes Licht auf: *Rot, Orange, Gelb, Grün, Blau, Violett*. Das sind die *Spektralfarben*.",
			picture: prism,
			look: "0",
		},
		{
			title: "Der Regenbogen",
			text: "Am Himmel fächern *Regentropfen* das Sonnenlicht auf. Die Sonne steht dabei immer *hinter dir*, der Regen vor dir.",
			picture: prism,
			look: "w",
		},
		{
			title: "Warum der Apfel rot ist",
			text: "Er *verschluckt (absorbiert)* die anderen Farben und *reflektiert* fast nur Rot. *Weiß* reflektiert fast alles. *Schwarz* absorbiert fast alles und wird in der Sonne heiß.",
			look: "d0 l0",
		},
	],
	rounds: [
		tune(
			"Lampenlabor",
			"Stell Gegenstand und Lampe passend ein.",
			LAMP,
			[2, 0],
			readColour,
			[
				["Das Hemd soll rot aussehen.", ([d, l]) => d === 2 && l === 1, "Weiß wirft jedes Licht zurück, auch farbiges."],
				["Das Blatt soll fast schwarz aussehen.", ([d, l]) => d === 1 && l === 1, "Welches Licht verschluckt ein grünes Blatt?"],
				["Das Blatt soll grün leuchten, die Lampe ist nicht weiß.", ([d, l]) => d === 1 && l === 2, "Welches farbige Licht wirft ein grünes Blatt zurück?"],
			],
			"Du sagst Farben voraus!",
		),
		place(
			"boxes",
			"Was macht die Oberfläche?",
			"Weißes Licht fällt auf diese Dinge.",
			[["w", "reflektiert fast alles", "light"], ["s", "absorbiert fast alles", "tool"], ["f", "reflektiert nur eine Farbe", "safe"]],
			[
				["frischer Schnee", "w", "Schnee sieht weiß aus."],
				["weißes T-Shirt", "w", "Weiß heißt: alle Farben kommen zurück."],
				["schwarzer Asphalt im Juli", "s", "Er wird heiß, weil er das Licht schluckt."],
				["schwarzes Auto", "s", "Schwarz heißt: fast kein Licht kommt zurück."],
				["blaue Mülltonne", "f", "Nur Blau kommt in dein Auge."],
				["rote Mohnblume", "f", "Nur Rot kommt in dein Auge."],
			],
			"Absorbieren und reflektieren: Das macht die Farbe.",
		),
		mixer(
			"Weißes und schwarzes Auto",
			"Beide standen im Sommer in der Sonne. Welches ist innen heißer?",
			null,
			[
				["Schwarzer Lack", [["absorbiert das Licht", "", true], ["reflektiert das Licht", "Dann sähe das Auto weiß aus."]], "."],
				["Aus dem Licht wird", [["Wärme", "", true], ["Farbe", "Fass im Sommer mal schwarzen Asphalt an."]], "."],
				["Weißer Lack bleibt kühler, denn er", [["wirft das Licht zurück", "", true], ["verschluckt das Licht", "Weiß entsteht gerade, wenn alles zurückkommt."]], "."],
			],
			"Darum sind in heißen Ländern viele Häuser weiß.",
		),
	],
	tip: "Probier es im Bild von „Entdecken“: roter Apfel, grüne Lampe.",
	slips: ["In grünem Licht steckt kein Blau.", "Für Weiß müssten alle Farben zurückkommen."],
	practice: [
		choice("prisma", "Was macht ein Prisma mit weißem Licht?", "Es fächert es in Farben auf.", [["Es färbt das Licht rot.", "Rot steckt schon im weißen Licht."], ["Es löscht das Licht.", "Das Licht kommt auf der anderen Seite heraus."]], "Weißes Licht ist ein Gemisch aus allen Spektralfarben.", "Denk an das bunte Band hinter dem Glas."),
		tap("spektral", "Welche sind Spektralfarben?", ["Rot", "Braun", "Grün", "Violett"], [0, 2, 3], "Braun kommt im Regenbogen nicht vor.", "Welche Farben siehst du im Regenbogen?"),
	],
	bonus: [
		choice(
			"abend",
			"Abends steht die Sonne im Westen, im Osten regnet es. Wo suchst du den Regenbogen?",
			"im Osten",
			[["im Westen", "Dort steht die Sonne. Für einen Regenbogen ist sie hinter dir."], ["im Süden", "Dann wäre die Sonne seitlich von dir. Wo müsste sie für einen Regenbogen stehen?"]],
			"Im Osten fällt Regen und die Sonne im Westen steht hinter dir, wenn du nach Osten schaust. Die Tropfen fächern das Licht zum Regenbogen auf.",
		),
		bonusTap(
			"dach",
			"Zwei Dächer bestehen aus demselben Material. Eines ist weiß, eines schwarz. Welche zwei Aussagen erklären, warum das schwarze Dach in der Sonne wärmer wird?",
			["Weiß absorbiert alle Farben.", "Schwarz absorbiert viel Licht.", "Weiß wirft viel Licht zurück.", "Beide Dächer nehmen gleich viel Licht auf."],
			[1, 2],
			"Schwarz absorbiert viel Licht und wird dadurch warm. Weiß wirft viel Licht zurück und nimmt weniger davon auf.",
			"Überlege bei jeder Farbe, wie viel Licht zum Auge zurückkommt und wie viel das Dach aufnimmt.",
		),
	],
	jobs: ["Erkläre Prisma, Absorption und Reflexion.", "Wer spielt am Himmel das Prisma?"],
	starts: ["Weißes Licht besteht aus …", "Ein weißes Auto …", "Schwarz dagegen …"],
	topic: "ein schwarzer roter Apfel",
	note: "In weißem Licht stecken alle Farben.",
};

const GLASSES: Control[] = [
	{ id: "a", label: "Auge", stops: ["normal", "zu lang", "zu kurz"] },
	{ id: "b", label: "Brille", stops: ["keine", "Zerstreuungslinse", "Sammellinse"] },
];
const readEye = ([a, b]: number[]): string => {
	const s = sharpAt(a, b);
	return s === 0
		? "Die Strahlen treffen sich *genau auf der Netzhaut*. Alles ist scharf!"
		: `Die Strahlen treffen sich *${s < 0 ? "vor" : "hinter"} der Netzhaut*. Das Bild ist unscharf.`;
};
const seeing: StudioLesson = {
	id: "nt5-auge-und-brille",
	picture: eye,
	explore: {
		kind: "tune",
		controls: GLASSES,
		start: [1, 0],
		read: readEye,
		goal: ([a, b]) => a === 1 && b === 1,
	},
	finalLook: "a1 b1",
	hook: "Dieses Auge ist *zu lang* gebaut. Welche Brille holt den roten Punkt *auf die Netzhaut*?",
	found: "Die *Zerstreuungslinse* schiebt den Punkt nach hinten: *scharf!*",
	pieces: [
		{
			title: "Der Weg des Lichts",
			text: "Licht fällt durch die *Hornhaut* und das Loch der *Pupille*. Die *Augenlinse* ist eine Sammellinse. Sie bündelt das Licht auf der *Netzhaut*.",
			look: "0 horn pupille linse netz",
		},
		{
			title: "Kopfüber und klein",
			text: "Die Lichtstrahlen *kreuzen* sich im Auge. Darum steht das Bild auf der Netzhaut *auf dem Kopf* und ist *verkleinert*. Dein *Gehirn* dreht es wieder um.",
			look: "0 bild",
		},
		{
			title: "Zwei Sehfehler, zwei Linsen",
			text: "Beim *zu langen* und beim *zu kurzen* Augapfel hilft jeweils eine Linse:",
			chips: [
				[c("cold", "Ferne unscharf, Punkt vor der Netzhaut", "kurzsichtig"), c("cold", "Zerstreuungslinse", "Brille")],
				[c("heat", "Nähe unscharf, Punkt hinter der Netzhaut", "weitsichtig"), c("heat", "Sammellinse", "Brille")],
			],
			look: "a2 b2",
		},
	],
	rounds: [
		tune(
			"Beim Optiker",
			"Such für jedes Kind Auge und Brille.",
			GLASSES,
			[0, 0],
			readEye,
			[
				["Jonas ist kurzsichtig. Mach das Bild scharf!", ([a, b]) => a === 1 && b === 1, "Kurzsichtig heißt: Augapfel zu lang, Punkt vor der Netzhaut."],
				["Timo ist weitsichtig. Mach das Bild scharf!", ([a, b]) => a === 2 && b === 2, "Weitsichtig heißt: Augapfel zu kurz, Punkt hinter der Netzhaut."],
				["Jana hat gesunde Augen und setzt Omas Sammellinse auf.", ([a, b]) => a === 0 && b === 2, "Stell das normale Auge und die Sammellinse ein."],
			],
			"Die falsche Brille macht auch gute Augen unscharf.",
		),
		spot(
			"Teile des Auges",
			"Tippe auf das richtige Teil.",
			"0",
			[["horn", 398, 150, "durchsichtige Wölbung ganz vorn", 26], ["pupille", 428, 270, "blauer Ring mit Loch vor der Linse", 28], ["linse", 456, 200, "hellblaue ovale Form hinter dem Loch", 30], ["netz", 604, 200, "rote Schicht ganz hinten", 40]],
			[
				["Hier trifft das Licht zuerst auf.", "horn", "Gesucht ist die durchsichtige Schicht ganz außen vorn."],
				["Sie bündelt das Licht.", "linse", "Gesucht ist die ovale Sammellinse."],
				["Hier entsteht das Bild.", "netz", "Gesucht ist die Schicht ganz hinten im Auge."],
				["Das Loch wird im Hellen kleiner.", "pupille", "Gesucht ist die Öffnung im farbigen Ring."],
			],
			"Du kennst den Weg des Lichts.",
		),
		place(
			"boxes",
			"Kurz- oder weitsichtig?",
			"Sortiere die Merkmale.",
			[["k", "kurzsichtig", "cold"], ["w", "weitsichtig", "heat"], ["b", "bei allen Augen", "safe"]],
			[
				["Die Tafel ist unscharf.", "k", "Wer in der Ferne schlecht sieht, sieht in der Nähe gut."],
				["Der Augapfel ist zu lang.", "k", "Der Punkt liegt dann vor der Netzhaut."],
				["Das Buch ist unscharf.", "w", "Wer in der Nähe schlecht sieht, sieht in der Ferne besser."],
				["Hilfe: Glas, das in der Mitte dicker ist", "w", "In der Mitte dicker ist die Sammellinse."],
				["Das Bild auf der Netzhaut steht kopf.", "b", "Lichtstrahlen kreuzen sich in jedem Auge."],
				["Hilfe: Glas, das am Rand dicker ist", "k", "Am Rand dicker ist die Zerstreuungslinse."],
			],
			"Mit dem richtigen Glas sieht jeder scharf.",
		),
	],
	tip: "Kurzsichtig: Der Punkt liegt zu weit vorn. Wohin muss er?",
	slips: ["Eine Sammellinse zieht den Punkt noch weiter nach vorn.", "Durch Holz kommt kein Licht."],
	practice: [
		tap("bild", "Wie sieht das Bild auf der Netzhaut aus?", ["auf dem Kopf", "verkleinert", "schwarz-weiß", "riesengroß"], [0, 1], "Das Gehirn dreht das Bild wieder richtig herum.", "Denk an die Blume im Auge. Zwei Antworten stimmen."),
		choice("netzhaut", "Wo entsteht das scharfe Bild im Auge?", "auf der Netzhaut", [["auf der Hornhaut", "Die Hornhaut ist vorn und durchsichtig."], ["in der Pupille", "Die Pupille ist nur ein Loch."]], "Die Netzhaut ist lichtempfindlich und liegt ganz hinten.", "Sie liegt ganz hinten im Auge."),
	],
	bonus: [
		choice(
			"weglicht",
			"Ein Lichtstrahl kommt von einer Kerze ins Auge. Auf welchem Weg erreicht er die Linse?",
			"Erst durch die Hornhaut, dann durch die Pupille",
			[["Erst durch die Pupille, dann durch die Hornhaut", "Die Hornhaut liegt ganz vorn. Welche Öffnung liegt dahinter?"], ["Erst durch die Netzhaut, dann durch die Pupille", "Die Netzhaut liegt hinten im Auge. Wo tritt das Licht vorn ein?"]],
			"Zuerst durchquert das Licht die durchsichtige Hornhaut. Durch die Öffnung der Pupille gelangt es danach zur Linse.",
		),
		bonusTap(
			"weitsicht",
			"Beim Lesen läge der scharfe Bildpunkt im Augenmodell hinter der Netzhaut. Welche zwei Angaben passen dazu?",
			["Der Augapfel ist im Modell zu lang.", "Eine Zerstreuungslinse bringt den Bildpunkt nach vorn.", "Der Augapfel ist im Modell zu kurz.", "Eine Sammellinse bündelt das Licht früher."],
			[2, 3],
			"Bei einem zu kurzen Augapfel liegt der Bildpunkt hinter der Netzhaut. Eine Sammellinse bündelt das Licht stärker, sodass die Strahlen sich früher treffen.",
			"Prüfe, ob die Strahlen früher oder später zusammentreffen müssen. Was macht eine Sammellinse?",
		),
	],
	jobs: ["Beschreibe den Weg des Lichts und die zwei Brillen.", "Warum sieht Jana mit Omas Brille schlecht?"],
	starts: ["Licht gelangt durch …", "Beim kurzsichtigen Auge …", "Die Zerstreuungslinse …"],
	topic: "ein Auge und seine Brille",
	note: "Das Bild steht kopf, das Gehirn dreht es.",
};

export const LIGHT: StudioLesson[] = [skinLayers, protect, lightShadow, mirrors, colour, seeing];
