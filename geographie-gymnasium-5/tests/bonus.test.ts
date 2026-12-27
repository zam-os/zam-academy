import { describe, expect, it } from "vitest";
import savedIds from "./fixtures/v0.1-practice-ids.json";
import { LESSONS } from "../src/curriculum";
import type { Lesson } from "../src/model/types";
import {
	completion,
	isComplete,
	mergeProgress,
	parseProgress,
	recordTask,
} from "../src/storage/progress";
import { studioLesson } from "../src/studio/content";
import { solves } from "../src/studio/engine";
import { PLANETS } from "../src/studio/scenes/space";
import {
	practiceTasks,
	requiredTasks,
	starsOf,
	taskSolved,
} from "../src/studio/stars";
import type { PracticeTask } from "../src/studio/types";

// Read the learner's prompt, choices and lesson material independently of
// the stored answer and its explanation. Each check returns the visible answer.
const numbers = (s: string) =>
	(s.match(/\d+(?:,\d+)?/g) ?? []).map((n) => Number(n.replace(",", ".")));
function choices(task: PracticeTask): string[] {
	if (task.kind === "type") throw Error("No choices");
	return task.kind === "tap" ? task.segments : [task.answer, ...task.wrong];
}
const materialOf = (lesson: Lesson) =>
	[...lesson.paragraphs, ...studioLesson(lesson.id).pieces.map((p) => p.text)]
		.join(" ").replaceAll("*", "");
const labels = (task: PracticeTask) =>
	[...task.diagram!.art.matchAll(/<text [^>]+>([^<]+)<\/text>/g)].map((m) => m[1]);
const count = (value: number) => [String(value)];
const digitWords: Record<string, number> = { ein: 1, eine: 1, zwei: 2, drei: 3 };
type Solve = (task: PracticeTask, lesson: Lesson) => string[];
const calculated: Record<string, Solve> = {
	"kartenarten/kartenpaar": (t) => {
		const [, a, b] = /Karte A (\p{L}+) und auf Karte B (\p{L}+)/u.exec(t.question)!;
		const legend = labels(t);
		const lookup = (start: number, colour: string) => {
			const key = legend.slice(start, start + 5);
			const pos = key.findIndex((s) => s.toLowerCase() === colour);
			expect([1, 3]).toContain(pos);
			const meaning = key[pos + 1];
			expect(t.diagram!.label).toContain(key[pos] + " bedeutet " + meaning);
			return meaning;
		};
		expect([legend[0], legend[5]]).toEqual(["A · Höhe", "B · Nutzung"]);
		const height = lookup(0, a) === "hohes Land" ? "hoch" : "tief";
		const land = lookup(5, b);
		return [height + " gelegen und " + (land === "Wald" ? "bewaldet" : "als Grünland genutzt")];
	},
	"atlas/see": (t) => {
		const [, col, row, across, down] = /in ([A-Z])(\d)\. .*liegt (\w+) Spalten nach rechts und (\w+) Zeile tiefer/.exec(t.question)!;
		const grid = labels(t);
		expect(grid).toEqual(["A", "1", "B", "2", "C", "3", "D", "4"]);
		expect(t.diagram!.label).toContain("Bergsee liegt in " + col + row);
		return [grid[grid.indexOf(col) + 2 * digitWords[across]] +
			grid[grid.indexOf(row) + 2 * digitWords[down]]];
	},
	"materialien/w1": (t) => count(numbers(t.question).reduce((sum, n) => sum + n)),
	"diagramm/vergleich": (t) => {
		const [, a, b, h] = numbers(t.question);
		return ["B zeigt " + (b === 2 * a ? "doppelt" : "halb") + " so viel Regen wie A.",
			"A zeigt " + a * h + " mm und B zeigt " + b * h + " mm."];
	},
	"exkursion/bach": (t) => {
		const [hour, bridge, mill] = numbers(t.question);
		return ["An der Brücke war es um " + hour + " Uhr " + (bridge < mill ? "kühler." : "wärmer."),
			"Der Unterschied betrug um " + hour + " Uhr " + Math.abs(bridge - mill) + " °C."];
	},
	"sonnensystem/bewegungen": (_, l) => {
		const text = materialOf(l);
		const rotation = Number(/Achsendrehung in etwa (\d+) Stunden/.exec(text)![1]);
		const year = Number(/Umlauf um die Sonne in etwa (\d+) Tagen/.exec(text)![1]);
		return count(year * 24 / rotation);
	},
	"sonnensystem/paare": (t) => {
		const order = PLANETS.map(([name]) => name);
		return choices(t).filter((option) => {
			const [a, b] = option.split(" und ");
			return order.slice(0, 4).includes(a) && order.slice(4).includes(b);
		});
	},
	"schalenbau/bohrung": (t) => {
		const [depth, a, b] = numbers(t.question);
		const end = (crust: number) => depth < crust ? "in der Kruste" : "im Mantel";
		return ["A " + end(a) + ", B " + end(b)];
	},
	"schalenbau/rest": (t) => {
		const [base, crust] = numbers(t.question);
		return count(base - crust);
	},
	"kontinente/anteil": (t, l) => {
		const percent = Number(/etwa (\d+) Prozent sind Land/.exec(materialOf(l))![1]);
		return count(numbers(t.question)[0] * percent / 100);
	},
	"himmelsrichtungen/w1": (t) => {
		const [, from, direction, to] = /(\w+) liegt (\p{L}+) von (\p{L}+)\./u.exec(t.question)!;
		expect(t.question).toContain(to + " von " + from);
		const reverse: Record<string, string> = { westlich: "Osten", östlich: "Westen", nördlich: "Süden", südlich: "Norden" };
		return [reverse[direction]];
	},
	"himmelsrichtungen/gedreht": (t) => {
		const north = ["oben", "rechts", "unten", "links"].indexOf(/zeigt .* nach (\w+)/.exec(t.question)![1]);
		expect(north).toBeGreaterThanOrEqual(0);
		const rose = ["Norden", "Osten", "Süden", "Westen"];
		return ["oben " + rose[(4 - north) % 4] + ", unten " + rose[(6 - north) % 4]];
	},
	"gradnetz/minuten": (t, l) => {
		const [start, minutes, end] = numbers(t.question);
		const perDegree = Number(/Ein Grad hat (\d+) Minuten/.exec(materialOf(l))![1]);
		return count((end - start) * perDegree - minutes);
	},
	"hoehen/anstiege": (t) => {
		const [a, b, c, d] = numbers(labels(t).join(" "));
		expect(numbers(t.diagram!.label)).toEqual([a, b, c, d]);
		expect(t.diagram!.label).toContain("je einen Kilometer");
		const winner = b - a > d - c ? "A" : "B";
		return [winner + ", weil er auf gleicher Strecke mehr Höhe gewinnt."];
	},
	"massstab/rueckweg": (t) => {
		const [km, one, scale] = numbers(t.question.replace(/(\d) (?=\d{3})/g, "$1"));
		return count(km * 100000 * one / scale);
	},
	"massstab/ausschnitt": (t) => {
		const [, a, , b] = numbers(t.question.replace(/(\d) (?=\d{3})/g, "$1"));
		const [detail, wide] = a < b ? ["A", "B"] : ["B", "A"];
		return [detail + " bietet mehr Platz für einzelne Häuser.", wide + " reicht weiter ins Umland."];
	},
	"grosslandschaften/reise": (t, l) => {
		const route = /Merke dir je ein Beispiel: ([^.]+)/.exec(materialOf(l))![1].split(", ");
		for (const place of route) expect(t.question).toContain(place);
		return count(route.indexOf(/Platz liegt (\p{L}+)/u.exec(t.question)![1]) + 1);
	},
	"bayern-naturraum/route": (t, l) => {
		const regions = studioLesson(l.id).pieces.map((p) => p.text).join(" ").split(". ");
		return choices(t).filter((pair) => {
			const [a, b] = pair.split(/ zu[rm] /).map((part) => part.replace(/^vo(m|n den) /, "").replace("Großen", "Großer"));
			return regions.some((part) => part.includes(a) && part.includes(b));
		});
	},
	"profil/laenge": (t) => {
		const [cm, km, length] = numbers(t.question);
		return count(length * cm / km);
	},
	"wetter-messen/luecke": (t) => {
		const [mean, morning, evening] = numbers(t.question);
		return count(3 * mean - morning - evening);
	},
	"agrarraeume/lieferung": (t, l) => {
		const sequence = /Milch aus dem Allgäu: ([^.]+)/.exec(materialOf(l))![1].split(", ");
		return choices(t).filter((leg) => {
			const [a, b] = leg.split(/ zu[rm] /);
			return sequence[sequence.indexOf(a) + 1] === b;
		});
	},
	"oeko-konventionell/flaeche": (t) => {
		const [total, organic, other] = numbers(t.question);
		return count(total / organic - total / other);
	},
	"verwaltung/w1": (_, l) => {
		const [, a, b] = /(\d+) Landkreise und (\d+) kreisfreie Städte/.exec(materialOf(l))!;
		return count(Number(a) + Number(b));
	},
	"verdichtungsraeume/dichte": (t) => {
		const [a, areaA, b, areaB] = numbers(t.question);
		return count(Math.max(a / areaA, b / areaB));
	},
	"stadt-umland/klinik": (t) => {
		const [total, town] = numbers(t.question.replace(/(\d) (?=\d{3})/g, "$1"));
		return count(total - town);
	},
	"stadtplan/umstieg": (t) => {
		const routes = [...t.question.matchAll(/vom (\w+) über den (\w+) zu[rm] (\w+)/g)].map((m) => m.slice(1));
		expect(routes).toHaveLength(2);
		expect(labels(t).sort()).toEqual([...new Set(routes.flat())].sort());
		for (const [a, b, c] of routes) expect(t.diagram!.label).toContain(a + " über " + b + " zu" + (c === "See" ? "m " : "r ") + c);
		return routes[0].filter((stop) => routes[1].includes(stop));
	},
	"kartierung/leerstand": (t) => {
		const [, old, now] = /steht (\w+) leer, später sind es (\w+)/.exec(t.question)!;
		const numerals = ["null", "einer", "zwei", "drei", "vier", "fünf", "sechs", "sieben"];
		return count(numerals.indexOf(now) - numerals.indexOf(old));
	},
};

// Anchors for both the result and the reasoning, even on computed answers.
const reasons: Record<string, string[]> = {
	"kartenarten/kartenpaar": ["Gelb", "hohes Land", "Grün", "Wald", "hoch und ist bewaldet"],
	"atlas/see": ["über C zu D", "unter 2", "D3"],
	"materialien/w1": ["3 + 0 + 11 + 6 + 2", "22 mm"],
	"diagramm/vergleich": ["3 mal 2", "6 mm", "3 mal 4", "12 mm", "doppelt"],
	"exkursion/bach": ["12 °C", "15 °C", "Brücke", "3 °C kühler"],
	"sonnensystem/bewegungen": ["365 Tage", "einmal um ihre Achse", "365 Drehungen"],
	"sonnensystem/paare": ["inneren Gesteinsplaneten", "äußere Planeten", "Venus mit Saturn", "Merkur mit Uranus"],
	"schalenbau/bohrung": ["weniger als 40", "A endet in der Kruste", "noch 4 km in den Mantel"],
	"schalenbau/rest": ["50 km Kruste", "2850 km Mantel"],
	"kontinente/anteil": ["zweimal 30", "60 Landflächen"],
	"himmelsrichtungen/w1": ["Westen", "Richtung um", "im Osten"],
	"himmelsrichtungen/gedreht": ["Uhrzeigersinn", "unten Osten", "oben Westen"],
	"gradnetz/minuten": ["60 − 45", "15 Minuten"],
	"hoehen/anstiege": ["100 m", "200 m", "derselben Strecke ist B deshalb steiler"],
	"massstab/rueckweg": ["500 m", "3000 m", "sechsmal", "6 cm"],
	"massstab/ausschnitt": ["50 m", "1000 m", "einzelne Häuser", "weiter ins Umland"],
	"grosslandschaften/reise": ["Harz", "München im Alpenvorland", "dritte Station", "Zugspitze"],
	"bayern-naturraum/route": ["Chiemsee und Münchner Ebene", "Alpenvorland", "Großer Arber und Fichtelgebirge", "Ostbayerischen Mittelgebirge"],
	"profil/laenge": ["850 geteilt durch 50", "17 cm"],
	"wetter-messen/luecke": ["3 mal 9", "Abzug von 6 und 8", "13 °C"],
	"agrarraeume/lieferung": ["Vom Hof geht die Milch direkt zur Molkerei", "zum Großhandel", "Vom Großhandel geht sie direkt zum Laden", "keine weitere Station"],
	"oeko-konventionell/flaeche": ["24 geteilt durch 4", "6 Hektar", "4 Hektar", "2 Hektar"],
	"verwaltung/w1": ["71 Landkreise", "25 kreisfreie Städte", "keinem Landkreis", "96"],
	"verdichtungsraeume/dichte": ["6000 geteilt durch 3", "2000", "9000 geteilt durch 9", "1000", "A ist deshalb dunkler"],
	"stadt-umland/klinik": ["schon enthalten", "200 000 minus 60 000", "140 000"],
	"stadtplan/umstieg": ["blaue Linie", "rote", "Beide halten am Park"],
	"kartierung/leerstand": ["6 minus 1", "um 5 gestiegen"],
};

const aliases: Record<string, string[]> = {
	"atlas/see": ["D 3"],
	"materialien/w1": ["22 mm"],
	"sonnensystem/bewegungen": ["365 Mal", "365-mal"],
	"schalenbau/rest": ["2850 km", "2850km", "2 850", "2 850 km"],
	"himmelsrichtungen/w1": ["im Osten", "östlich", "Ost"],
	"gradnetz/minuten": ["15′", "15 Minuten"],
	"massstab/rueckweg": ["6 cm", "6cm", "sechs"],
	"grosslandschaften/reise": ["3.", "drei", "dritter", "dritten", "auf dem dritten Platz"],
	"profil/laenge": ["17 cm", "17cm"],
	"wetter-messen/luecke": ["13 °C", "13°C", "13 Grad"],
	"oeko-konventionell/flaeche": ["2 ha", "2ha", "2 Hektar"],
	"verdichtungsraeume/dichte": ["2 000", "2000 Einwohner", "2000 Menschen"],
	"stadt-umland/klinik": ["140 000"],
	"stadtplan/umstieg": ["am Park", "im Park", "beim Park", "Haltestelle Park"],
	"kartierung/leerstand": ["fünf", "5 Räume", "5 Läden"],
};

// Hand-written key for qualitative decisions. Keep the answer, lesson evidence
// and essential parts of the explanation separate. The lesson text is available
// again after an unsuccessful attempt.
type Reading = [answer: string[], evidence: string[], reasoning: string[]];
const readings: Record<string, Reading> = {
	"kartenarten/belege": [["Farben für Getreidearten", "Farben für die Zahl der Gäste"], ["Landwirtschaft", "Tourismus"], ["Getreidearten", "Gästezahlen", "eigenes Thema"]],
	"atlas/c2": [["Ich achte auf Zusätze wie „an der Aisch“ und prüfe die Nachbarorte."], ["Register", "Planquadrat"], ["an der Aisch", "grenzt", "Nachbarorte"]],
	"materialien/c2": [["Vermutlich brachte ein Regengebiet am Mittwoch so viel Wasser."], ["Erklären", "Woran"], ["Regengebiet", "mögliche Ursache"]],
	"diagramm/c2": [["Neben Balken ist Platz für die langen Namen."], ["waagrecht", "lang"], ["waagrechten Balken", "Platz", "Bergnamen"]],
	"exkursion/c2": [["Ist das Wasser im Schatten kälter als in der Sonne?"], ["Leitfrage", "Ort und Uhrzeit"], ["Schatten", "Sonne", "Temperaturen", "zur gleichen Zeit"]],
	"kontinente/grenze": [["Europa und Asien hängen zusammen.", "Die Grenze beruht auf einer Vereinbarung."], ["Uralgebirge", "Menschen festgelegt"], ["Landmasse", "Vereinbarung", "Ural", "keinem Gebirgskamm"]],
	"erde-einzigartig/schutz": [["Geladene Teilchen von der Sonne werden abgelenkt."], ["Magnetfeld", "geladene Teilchen"], ["Magnetfeld lenkt", "Teilchen", "Ablenkung fehlt"]],
	"erde-einzigartig/lebensraum": [["das Wasser im Fluss", "der Boden der Äcker"], ["Lebensgrundlagen", "Schmutz"], ["Schadstoffe im Wasser", "Boden der Äcker", "fehlen Beobachtungen"]],
	"erde-schuetzen/saison": [["frische Äpfel vom Nachbarhof im Oktober"], ["regional und saisonal"], ["Oktober", "Erntezeit", "Hof liegt nah"]],
	"erde-schuetzen/plastik": [["ein Vogel mit einer Schnur um das Bein", "Plastik im Magen eines Fisches"], ["Plastikmüll", "verfangen"], ["Vogel", "Schnur verfangen", "Fisch", "Plastik verschluckt"]],
	"globus-karte/auswahl": [["Stadtplan, dann Deutschlandkarte"], ["Schulweg", "Deutschlandkarte"], ["Stadtplan", "einzelnen Straßen", "Deutschlandkarte", "Bayern"]],
	"globus-karte/pole": [["Die Flächen auf einem Globus vergleichen", "Die mögliche Verzerrung am Pol beachten"], ["Polen", "Größenverhältnisse"], ["Am Pol", "verzerren", "Flächen am Globus"]],
	"gradnetz/c3": [["Der ganze Breitenkreis passt. Die Länge fehlt."], ["Breitenkreise", "Meridiane"], ["ganzen Breitenkreis", "Länge legt fest"]],
	"hoehen/schatten": [["Schummerung mit Licht aus Nordwesten", "Höhenpunkt 1456 m am Gipfel"], ["Nordwesten", "Höhenpunkt"], ["Schummerung", "Nordwesten", "räumlich", "1456 m", "genaue Gipfelhöhe"]],
	"geomedien/privat": [["wo ihre Wege beginnen", "wann sie das Haus verlässt"], ["Standort teilt", "Daten"], ["Startorte und Zeiten", "Wege beginnen", "das Haus verlässt"]],
	"geomedien/orientieren": [["Beide Straßennamen suchen und ihren Schnittpunkt markieren."], ["Akku", "Papierkarte"], ["beide Straßen", "Schnittpunkt", "genauer"]],
	"grosslandschaften/muendung": [["Donau nach Osten zum Schwarzen Meer, Elbe nach Norden zur Nordsee"], ["bergab", "Elbe", "Donau"], ["Gefälle", "Osten zum Schwarzen Meer", "Norden zur Nordsee"]],
	"bayern-naturraum/regen": [["Von der Wasserscheide geht es auf zwei Seiten bergab."], ["Hauptwasserscheide", "Main", "Donau"], ["verschiedene Richtungen bergab", "Main im Norden", "Donau im Süden"]],
	"profil/vertauscht": [["Der Streifen wurde beim Übertragen von rechts nach links statt von links nach rechts gelesen."], ["Papierstreifen", "übertragen"], ["falschen Ende", "tauschen Start und Ziel", "Höhe gleich"]],
	"kraefte/c2": [["Sie werden gleichzeitig abgetragen."], ["Gebirge", "Abtragung"], ["gleichzeitig abgetragen", "Wasser, Eis und Wind", "Hebung fast aus"]],
	"kraefte/folge": [["Wurzeln lockern Fels → Verwitterung", "Regen spült Stücke fort → Abtragung"], ["Wurzeln", "Abtragung"], ["Lockern durch Wurzeln ist Verwitterung", "Fortspülen durch Regen ist Abtragung"]],
	"gesteine/c3": [["Er entstand aus heißer Schmelze."], ["Schmelze", "Granit", "Fossilien"], ["Granit erstarrt", "heißer Schmelze", "nicht wie in abgelagerten Schichten"]],
	"gesteine/spuren": [["Hier lag früher ein Meer.", "Am Boden lagerten sich Schichten ab."], ["Ammoniten", "Kalkstein"], ["Ammoniten lebten im Meer", "Schichten", "verfestigten"]],
	"alpen/c3": [["ein scharfer Grat"], ["Kare", "Grat"], ["beiden Seiten Mulden", "scharfer Grat"]],
	"alpen/spuren": [["zuerst ein enges V", "später ein breiter Talboden durch Eis"], ["Fluss", "Gletscher"], ["Fluss", "enges V", "Eis schleift", "breiter Talboden"]],
	"alpenvorland/c2": [["Schmelzwasser hat dort viel Kies abgelagert."], ["Schotterebene", "Schmelzwasser"], ["Schmelzwasser", "Kies", "Schotterebene", "abgelagert"]],
	"alpenvorland/erkunden": [["eine Wiese auf der Grundmoräne", "eine Kiesgrube auf der Schotterebene"], ["Grundmoräne", "Schotterebene"], ["Wiese", "Schutt", "Kiesgrube", "Schmelzwassers"]],
	"alpen-nutzung/c3": [["Angebote zum Wandern und Baden im Sommer"], ["Tourismus", "Erholung"], ["Wandern und Baden", "schneefreien Monaten", "Skisaison"]],
	"alpen-nutzung/planung": [["Wasserbedarf für Schneekanonen", "Strombedarf für Schneekanonen"], ["Schneekanonen", "Wasser und Strom"], ["Wasser für den Schnee", "Strom für den Betrieb"]],
	"naturgefahren/meldung": [["Eine Sturmflut hat das Küstendorf erreicht."], ["Sturmflut", "Meerwasser"], ["Starker Wind", "Sturmflut", "salziges Meerwasser"]],
	"naturgefahren/massnahmen": [["einen Hochwasserwarndienst nutzen", "dem Fluss eine freie Aue lassen"], ["Warndienste", "Auen"], ["Hochwasserwarndienst", "frühzeitig", "freien Aue", "ausbreiten"]],
	"mittelgebirge/formen": [["Horst und Schichtstufe"], ["Harz", "Scholle", "Kalkstein"], ["gehobene Scholle", "Horst", "Kalkstein", "Schichtstufe"]],
	"mittelgebirge/profil": [["zuerst ein steiler Anstieg", "hinter der Kante ein flacherer Verlauf"], ["steil", "flach"], ["steil", "harter Kalkstein", "flachere Rückseite"]],
	"nationalpark/c2": [["um Nachbarwälder vor dem Borkenkäfer zu schützen"], ["Randbereich", "Nachbarwälder"], ["Ausbreitung des Borkenkäfers", "Nachbarwälder", "bremsen"]],
	"nationalpark/wald": [["Junge Bäume wachsen zwischen den Stämmen.", "Verschiedene Arten besiedeln die Lücken."], ["Sturm", "artenreicher"], ["ohne Pflanzung", "junge Bäume", "Verschiedene Arten"]],
	"kueste/c2": [["an einem Haken oder einer Nehrung"], ["Strömung", "Haken", "Nehrung"], ["Strömung", "ablagert", "Haken", "Nehrung"]],
	"kueste/wasser": [["A passt zur Nordsee.", "Bei A kann sich Watt bilden."], ["Nordsee", "Gezeiten"], ["A passt zur Nordsee", "Gezeiten", "frei", "Watt"]],
	"wattenmeer/kette": [["Sie finden weniger Nahrung im Watt."], ["Wattwürmer", "Zugvögel"], ["Muscheln sind Nahrung", "sterben", "weniger zu fressen"]],
	"wattenmeer/schutz": [["Vorland vor dem Deich erhalten", "Sand am Strand aufspülen"], ["Vorland", "aufgespült"], ["Vorland bremst", "Aufgespülter Sand", "ergänzt"]],
	"laendlicher-raum/hof": [["Erholung anbieten", "Strom erzeugen"], ["Erholung", "Energie"], ["Ferienhaus", "erholen", "Solaranlage erzeugt Strom"]],
	"laendlicher-raum/versorgung": [["Die Bewohner eröffnen gemeinsam einen täglich geöffneten Dorfladen."], ["Busse", "Dorfladen"], ["täglich geöffneter Dorfladen", "ohne Auto", "vom Bus unabhängig"]],
	"wetter-messen/bericht": [["jeden Tag zu denselben Zeiten messen", "Temperatur als Linie und Regen als Säulen zeigen"], ["denselben Zeiten", "Linie", "Säulen"], ["denselben Zeiten", "vergleichen", "Linie", "Temperaturverlauf", "Säulen", "Regenmengen"]],
	"boden/rolle": [["in der knirschenden Probe, weil sie groben Sand enthält"], ["Sand", "knirscht", "Ton"], ["knirschende Probe", "lockeren Sand", "schneller als durch dichten Ton"]],
	"boden/staub": [["vom Wind gebracht", "besonders fruchtbarer Löss"], ["Löss", "Wind"], ["Wind brachte", "Staub", "fruchtbare Löss"]],
	"einflussfaktoren/maschinen": [["Auf ebenem Gelände können die Maschinen leichter fahren."], ["Relief", "Maschinen"], ["Relief", "Ebene", "leichter fahren", "steilen Hang"]],
	"einflussfaktoren/anbau": [["fruchtbarer Lössboden", "ein steigender Weizenpreis"], ["Lössboden", "Weizen", "Preise"], ["Lössboden", "Wachstum", "steigender Weizenpreis", "Verkauf"]],
	"agrarraeume/c3": [["fruchtbaren Lössboden"], ["Magdeburger Börde", "Lössboden"], ["Beide Gebiete", "fruchtbaren Lössboden", "Ackerbau"]],
	"oeko-konventionell/einkauf": [["Ort des Anbaus", "Erntezeit in der Region"], ["EU-Bio-Siegel", "Jahreszeit"], ["Anbauort", "Wegs", "Erntezeit", "Saison"]],
	"verwaltung/brief": [["an das bayerische Landesparlament in München"], ["Parlament", "Schulen", "München"], ["Bundesland zuständig", "Landesparlament", "München"]],
	"verdichtungsraeume/c2": [["Sie liegen dicht beieinander und sind eng verbunden."], ["Nürnberg", "Fürth", "Erlangen"], ["dicht beieinander", "Wohnort und Arbeitsplatz", "Verbindungen"]],
	"stadtentwicklung/c3": [["Viele zogen wegen der Arbeit in Fabriken her."], ["19. Jahrhundert", "Fabriken"], ["Fabriken", "Arbeitsplätze", "vom Land"]],
	"stadtentwicklung/alter": [["enge, krumme Gassen", "Marktplatz mit Kirche und Rathaus"], ["Gassen", "Rathaus"], ["krumme Gassen", "Marktplatz", "mittelalterlichen Stadt"]],
	"stadtgliederung/c3": [["Erholung"], ["Parks", "Erholung"], ["Erholung", "spazieren", "ausruhen"]],
	"stadtgliederung/plan": [["Wohnhäuser an einer ruhigen Straße", "ein öffentlicher Sportplatz"], ["Wohngebiete", "Sportplätze"], ["Wohnhäuser", "Wohnen", "Sportplatz", "Erholung"]],
	"suburbanisierung/kunden": [["Frühere Stammkunden kaufen ihre Schuhe jetzt im neuen Zentrum."], ["Kundschaft", "Einkaufszentren"], ["frühere Stammkunden", "neuen Zentrum", "fehlen"]],
	"suburbanisierung/umzug": [["günstigeres Bauland", "eine S-Bahn in die Stadt"], ["Bauland", "S-Bahn"], ["Günstigeres Bauland", "Hausbau", "S-Bahn", "Arbeitsplatz"]],
	"stadt-umland/gegenstrom": [["Morgens gibt es Fahrten in beide Richtungen."], ["Berufsverkehr", "arbeiten"], ["Mira", "in die Stadt", "Tim ins Dorf", "beide Richtungen"]],
	"stadtplan/weg": [["die Bahnhofstraße bis zur ersten Kreuzung nehmen", "ab der Kreuzung nach Westen zum Kirchturm gehen"], ["Straßennamen", "Himmelsrichtungen"], ["Bahnhofstraße", "Westen zum Kirchturm", "beim Umdrehen gleich"]],
	"kartierung/vergleich": [["Beide Karten mit derselben Legende neu kennzeichnen."], ["Legende", "Nutzung"], ["gemeinsamen Legende", "gleiche Nutzungen gleich", "getrennt"]],
	"nachhaltige-stadt/bauen": [["eine alte Fabrik am Bahnhof durch Wohnungen ersetzen"], ["Fabrikflächen", "Fuß-"], ["Fabrikgelände am Bahnhof", "bereits genutztem Boden", "Fußweg"]],
	"nachhaltige-stadt/alltag": [["einen Laden im Erdgeschoss eröffnen", "eine Arztpraxis im Viertel einrichten"], ["Wohnen", "mischen"], ["Laden", "Arztpraxis", "Versorgung", "kürzer"]],
};

const keyOf = (lesson: Lesson, task: PracticeTask) => lesson.id.slice("geogym5-".length) + "/" + task.id;
const all = LESSONS.flatMap((lesson) =>
	studioLesson(lesson.id).bonus.map((task) => ({ lesson, task, key: keyOf(lesson, task) })),
);
describe("one row in every lesson", () => {
	it("has one independent answer check and a reason for every bonus", () => {
		const keys = all.map(({ key }) => key).sort();
		expect(keys).toHaveLength(88);
		expect([...Object.keys(calculated), ...Object.keys(readings)].sort()).toEqual(keys);
		expect(Object.keys(reasons).sort()).toEqual(Object.keys(calculated).sort());
	});
	it.each(LESSONS)("$id keeps the guided tasks first", (lesson) => {
		const { practice, bonus } = studioLesson(lesson.id);
		const row = practiceTasks(lesson);
		expect(row[0].question).toBe(lesson.quiz.question);
		expect(row.slice(1, 3)).toEqual(practice);
		expect(row.slice(3)).toEqual(bonus);
		expect(row.slice(0, 3).every((task) => task.tip?.length)).toBe(true);
		expect(new Set(row.map((t) => t.id)).size).toBe(5);
		expect(bonus).toHaveLength(2);
		expect(new Set(row.map((t) => t.question.replace(/[*\s]/g, ""))).size).toBe(5);
	});
	it.each(all)("$key has one answer, a reason and help only on retry", ({ lesson, task, key }) => {
		expect(task.tip).toBeUndefined();
		const expected = calculated[key]?.(task, lesson) ?? readings[key][0];
		const material = materialOf(lesson);
		for (const term of readings[key]?.[1] ?? []) expect(material).toContain(term);
		for (const phrase of reasons[key] ?? readings[key][2]) expect(task.explain).toContain(phrase);
		if (task.kind === "choice") {
			expect(choices(task).length).toBeGreaterThanOrEqual(3);
			expect(new Set(choices(task)).size).toBe(choices(task).length);
			expect(choices(task).filter((option) => solves(task, option))).toEqual(expected);
			expect(task.hints).toHaveLength(task.wrong.length);
			for (const hint of task.hints!) expect(hint.length).toBeGreaterThan(12);
		} else {
			expect(task.retry?.length).toBeGreaterThan(12);
			if (task.kind === "type") {
				expect(task.answers).toEqual([...expected, ...(aliases[key] ?? [])]);
				for (const answer of task.answers) expect(solves(task, answer)).toBe(true);
				expect(solves(task, "unbekannt")).toBe(false);
			} else {
				expect(task.segments.length).toBeGreaterThanOrEqual(4);
				expect(task.answers).toHaveLength(2);
				expect(new Set(task.segments).size).toBe(task.segments.length);
				// Try every possible selection, including empty and all.
				const matches: string[][] = [];
				for (let mask = 0; mask < 2 ** task.segments.length; mask++) {
					const picked = task.segments.flatMap((_, i) => mask & (1 << i) ? [i] : []);
					if (solves(task, picked)) matches.push(picked.map((i) => task.segments[i]));
				}
				expect(matches).toEqual([expected]);
			}
		}
	});
});

// Both rows are direct exports of practiceTasks(lesson, level) at f5ec71a3.
const oldSets: Record<string, { guided: string[]; advanced: string[] }> = savedIds;
const unchanged = [
	"atlas/c2",
	"materialien/w1",
	"materialien/c2",
	"diagramm/c2",
	"exkursion/c2",
	"himmelsrichtungen/w1",
	"gradnetz/c3",
	"kraefte/c2",
	"gesteine/c3",
	"alpen/c3",
	"alpenvorland/c2",
	"alpen-nutzung/c3",
	"nationalpark/c2",
	"kueste/c2",
	"agrarraeume/c3",
	"verwaltung/w1",
	"verdichtungsraeume/c2",
	"stadtentwicklung/c3",
	"stadtgliederung/c3",
];

describe("v0.1 evidence", () => {
	it.each(LESSONS)("$id preserves every subset across answers, saves and tab merges", (lesson) => {
		const { id } = lesson;
		const { bonus } = studioLesson(id);
		const old = oldSets[id].advanced;
		for (const task of bonus)
			expect(old.includes(task.id)).toBe(unchanged.includes(keyOf(lesson, task)));

		for (let mask = 0; mask < 2 ** old.length; mask++) {
			const passed = old.filter((_, n) => mask & (1 << n));
			const solved = passed.map((t) => `${id}:2:${t}`);
			const full = passed.length === old.length;
			const before = parseProgress(JSON.stringify({ level: 2, solved, workshopDone: [id] }));
			expect(before.solved).toEqual(solved);
			expect(starsOf(before, lesson)).toEqual([true, full, passed.length >= 2]);
			for (const task of requiredTasks(lesson)) expect(taskSolved(before, lesson, task)).toBe(full);
			for (const task of bonus) {
				expect(taskSolved(before, lesson, task)).toBe(passed.includes(task.id));
				const tab = structuredClone(before);
				recordTask(tab, lesson, task);
				const once = parseProgress(JSON.stringify(tab));
				expect(isComplete(once, id)).toBe(full);
				expect(starsOf(once, lesson)[2]).toBe(new Set([...passed, task.id]).size >= 2);
			}
			const one = structuredClone(before);
			const two = structuredClone(before);
			recordTask(one, lesson, bonus[0]);
			recordTask(two, lesson, bonus[1]);
			const after = parseProgress(JSON.stringify(mergeProgress(one, two, before)));
			expect(after.solved.filter((s) => s.startsWith(id + ":2:"))).toEqual(solved);
			expect(starsOf(after, lesson)).toEqual([true, full, true]);
			expect(completion(after).completed).toBe(full ? 1 : 0);
			after.workshopDone = [];
			expect(starsOf(after, lesson)).toEqual([false, full, true]);
			expect(isComplete(after, id)).toBe(false);
		}
	});

	it.each(LESSONS)("$id keeps partial and complete guided work", (lesson) => {
		const { id } = lesson;
		const guided = requiredTasks(lesson);
		expect(guided.map((task) => task.id)).toEqual(oldSets[id].guided);
		for (let mask = 0; mask < 8; mask++) {
			const saved = parseProgress(JSON.stringify({
				level: 1,
				quizDone: mask & 1 ? [id] : [],
				workshopDone: [id],
				solved: oldSets[id].guided.flatMap((key, i) => i && (mask & (1 << i)) ? [`${id}:1:${key}`] : []),
			}));
			guided.forEach((t, i) => expect(taskSolved(saved, lesson, t)).toBe(Boolean(mask & (1 << i))));
			expect(starsOf(saved, lesson)).toEqual([true, mask === 7, false]);
			expect(completion(saved).completed).toBe(mask === 7 ? 1 : 0);
		}
	});
});
