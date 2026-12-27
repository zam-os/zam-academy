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
import { MAPS, spotOn } from "../src/studio/scenes/maps";
import { CONTINENTS } from "../src/studio/scenes/world";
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
type Solve = (task: PracticeTask, lesson: Lesson) => string[];
const calculated: Record<string, Solve> = {
	"sonnensystem/grenzpaar": (_, l) => {
		expect(materialOf(l)).toContain("vier inneren Planeten");
		return [PLANETS.slice(3, 5).map(([name]) => name).join(" und ")];
	},
	"sonnensystem/landung": (t, l) => {
		expect(materialOf(l)).toContain("vier inneren Planeten sind klein und haben festen Boden");
		const inner = PLANETS.slice(0, 4).map(([name]) => name);
		return choices(t).filter((name) => inner.includes(name));
	},
	"kontinente/reiseweg": (t, l) => {
		expect(t.question).toContain("über das Uralgebirge nach Osten");
		const [, east] = /östlich von Europa liegt (\w+)/.exec(materialOf(l))!;
		return [east];
	},
	"kontinente/aequator": (t) => {
		// Check an actual crossing in a single polygon on the lesson map.
		const equator = spotOn("world", 0, 0)[1];
		return choices(t).filter((name) => {
			const [, , layer] = CONTINENTS.find(([, label]) => name === label)!;
			return MAPS.world.layers.continents.some(({ id, d }) =>
				id === layer && d.split("M").some((ring) => {
					const y = [...ring.matchAll(/-?[\d.]+ (-?[\d.]+)/g)].map((p) => Number(p[1]));
					return y.some((v) => v < equator) && y.some((v) => v > equator);
				}));
		});
	},
	"globus-karte/nordpfeil": (t) => {
		const { art, label } = t.diagram!;
		const points = [...art.matchAll(/translate\((\d+) (\d+)\)"><circle/g)];
		const [[, ax, ay], [, bx, by]] = points;
		expect(labels(t)).toEqual(["A", "B", "N"]);
		expect(ax).toBe(bx);
		expect(Number(ay)).toBeGreaterThan(Number(by));
		expect(label).toContain("B genau über A");
		const [, tail, head] = /M(\d+) 90H(\d+)/.exec(art)!;
		expect(label).toContain("nach rechts");
		return [Number(head) > Number(tail) ? "Westen" : "Osten"];
	},
	"klimazonen/polreise": (t, l) => {
		expect(t.question).toContain("vom Nordpol zum Äquator");
		const latitudes = numbers(materialOf(l));
		expect(latitudes).toContain(66.5);
		expect(latitudes).toContain(23.5);
		return choices(t).filter((s) => s.includes("Polarkreis") && numbers(s)[0] === Math.max(...latitudes.filter((n) => n <= 90)));
	},
	"karten-lesen/strecke": (t) => {
		const [scale, cm] = numbers(t.question.replace(/(\d) (?=\d{3})/g, "$1")).slice(1);
		return count((scale * cm) / 100_000);
	},
	"karten-lesen/relief": (t, l) => {
		const [a, b, c, ...colours] = labels(t);
		const path = [a, b, c];
		expect(materialOf(l)).toContain("Grün für tiefes");
		expect(materialOf(l)).toContain("Gelb und Braun");
		const order = ["Grün", "Gelb", "Braun"].map((colour) => {
			const point = path[colours.indexOf(colour)];
			expect(t.diagram!.label).toContain(point + " auf " + colour);
			return point;
		});
		return ["Von " + order[0] + " über " + order[1] + " nach " + order[2]];
	},
	"bayern/boot": (t, l) => {
		expect(t.question).toContain("von Regensburg nach Passau");
		const [, direction] = /Donau von Westen (nach \w+)/.exec(materialOf(l))!;
		return [direction];
	},
	"bayern/postkarten": (t, l) => {
		const material = materialOf(l);
		const rivers = new Map([
			["Würzburg", /Würzburg liegt am (\w+)/.exec(material)![1]],
			["Augsburg", /Augsburg am (\w+)/.exec(material)![1]],
			["Nürnberg", /durch sie fließt die (\w+)/.exec(material)![1]],
			["Passau", /In Passau münden Inn und Ilz in die (\w+)/.exec(material)![1]],
		]);
		return choices(t).filter((s) => {
			const [city, river] = s.split(/ am | an der /);
			expect(rivers.has(city)).toBe(true);
			return rivers.get(city) !== river;
		});
	},
	"zeitleiste/haus": (t) => {
		expect(t.question.match(/v\. Chr\./g)).toHaveLength(2);
		const [built, burned] = numbers(t.question);
		return count(built - burned);
	},
	"zeitleiste/fundzeit": (t) => {
		const years = labels(t).filter((word) => /^\d+$/.test(word)).map(Number);
		expect(years).toEqual(numbers(t.diagram!.label));
		expect(labels(t).filter((s) => s === "v. Chr.")).toHaveLength(3);
		const [a, b, c] = [...t.diagram!.art.matchAll(/translate\((\d+) 193\)"><circle/g)].map((m) => Number(m[1]));
		expect(c - b).toBe(b - a);
		return [(years[0] + years[1]) / 2 + " v. Chr."];
	},
	"rom-reich/dakien": (t, l) => {
		const [year] = numbers(t.question);
		const since = Number(/seit (\d+) n\. Chr\. auch Dakien/.exec(materialOf(l))![1]);
		expect(since).toBeLessThan(year);
		return choices(t).filter((s) => s.includes("muss hinein") && numbers(s)[0] === since);
	},
	"volksversammlung/mehrheit": (t, l) => {
		const [yes, no] = numbers(t.question);
		expect(materialOf(l)).toContain("entschied die Mehrheit");
		return [yes > no ? "Das Gesetz ist beschlossen." : "Das Gesetz ist abgelehnt."];
	},
	"griechen-erbe/buchstaben": (t, l) => {
		const [, a, b] = /stehen (\w+) und (\w+)/.exec(t.question)!;
		return [/Wort (\w+) setzt sich/.exec(materialOf(l))![1]].filter((s) =>
			s === a + b.toLowerCase().slice(0, -1));
	},
	"klassensprecher/wahlbild": (t) => {
		const [children] = numbers(t.question);
		const votes = labels(t).filter((word) => /^\d+$/.test(word)).map(Number);
		expect(votes).toEqual(numbers(t.diagram!.label));
		const widths = [...t.diagram!.art.matchAll(/width="(\d+)" height="62"/g)].map((m) => Number(m[1]));
		expect(widths).toEqual(votes.map((n) => n * widths[0] / votes[0]));
		return count(children - votes.reduce((sum, n) => sum + n, 0));
	},
};
const reasons: Record<string, string[]> = {
	"sonnensystem/grenzpaar": ["Mars", "letzte innere", "Mit Jupiter beginnt die äußere"],
	"sonnensystem/landung": ["Mars, Venus und Merkur", "inneren Planeten", "festen Boden"],
	"kontinente/reiseweg": ["Asien", "nördlich von Afrika", "Am Ural", "nach Osten"],
	"kontinente/aequator": ["Afrika und Südamerika", "beiden Seiten des Äquators"],
	"globus-karte/nordpfeil": ["nach Westen", "nach rechts", "Westen oben"],
	"klimazonen/polreise": ["Polarkreis bei etwa 66,5", "näher am Nordpol", "Wendekreis bei etwa 23,5"],
	"karten-lesen/strecke": ["1 cm für 1 km", "7 cm", "7 km"],
	"karten-lesen/relief": ["Von A über B nach C", "Grün", "tiefes Land", "Gelb für mittlere Höhen", "Braun für die Berge"],
	"bayern/boot": ["nach Osten", "von Westen nach Osten", "Passau nach Regensburg"],
	"bayern/postkarten": ["vertauscht", "Würzburg liegt am Main", "Augsburg am Lech"],
	"zeitleiste/haus": ["50 Jahre", "kleiner", "Von 100 bis 50"],
	"zeitleiste/fundzeit": ["200 v. Chr.", "zwei gleiche Schritte von je 100 Jahren", "kleiner"],
	"rom-reich/dakien": ["nördlich der Donau", "seit 106 n. Chr.", "117 n. Chr."],
	"volksversammlung/mehrheit": ["beschlossen", "2100 gegen 1900", "Mehrheit"],
	"griechen-erbe/buchstaben": ["Alphabet", "Alpha und Beta", "ersten beiden Buchstaben"],
	"klassensprecher/wahlbild": ["9 plus 7 plus 5", "21 Stimmen", "Bis 24 fehlen noch 3"],
};
const aliases: Record<string, string[]> = {
	"globus-karte/nordpfeil": ["West", "W"],
	"karten-lesen/strecke": ["7 km", "7 Kilometer", "sieben", "sieben Kilometer"],
	"zeitleiste/haus": ["50 Jahre", "fünfzig"],
	"zeitleiste/fundzeit": ["200 v. Chr", "200 v.Chr.", "200 v Chr", "200 vor Christus", "200 v Chr."],
	"griechen-erbe/buchstaben": ["das Alphabet"],
	"klassensprecher/wahlbild": ["drei", "3 Stimmen", "drei Stimmen"],
};

// Hand-written key for qualitative decisions. Each entry checks the selected
// answer, supporting evidence in the lesson, and the reason shown on success.
type Reading = [answer: string[], evidence: string[], reasoning: string[]];
const readings: Record<string, Reading> = {
	"erde-entstehung/strahlung": [["Sie schützt vor gefährlicher Strahlung."], ["Atmosphäre", "schützt vor gefährlicher Strahlung"], ["Lufthülle schützt", "Strahlung aus dem All", "Abstand"]],
	"erde-entstehung/abkuehlung": [["Eine feste Kruste entsteht.", "Regen füllt die Ozeane."], ["kühlte sie ab", "feste Kruste", "als Regen", "ersten winzigen Lebewesen"], ["kühlte ab", "feste Kruste", "Regen füllte die Ozeane", "Erst dann"]],
	"globus-karte/greenwich": [["Sie führt durch Greenwich.", "Sie verbindet beide Pole."], ["Nordpol durch Greenwich", "zum Südpol"], ["Nullmeridian verbindet Nordpol und Südpol", "durch Greenwich"]],
	"klimazonen/berg": [["Meere, Gebirge und Winde verändern das Klima."], ["Meere, Gebirge und Winde verschieben"], ["Meere, Gebirge und Winde", "Klima vor Ort", "geraden Linien"]],
	"deutschland/flussweg": [["Es gelangt in den Rhein.", "Es treibt weiter nach Norden."], ["Main mündet in den Rhein", "fließen nach Norden"], ["Main mündet in den Rhein", "weiter nach Norden"]],
	"deutschland/seenland": [["Im Alpenvorland"], ["Alpenvorland ist hügelig", "Seen", "Gletscher"], ["Zwischen den Mittelgebirgen und den Alpen", "Alpenvorland", "Gletscher"]],
	"bayern-kueste/beide": [["Nationalparks", "Urlaubsgäste"], ["Beide Räume haben Nationalparks", "viele Urlaubsgäste"], ["Nationalparks schützen", "Alpen", "Wattenmeer", "Urlaubsgäste", "Wandern oder Baden"]],
	"bayern-kueste/kultur": [["Eine Seilbahn und ein Hafen"], ["Kulturraum", "Seilbahnen", "Häfen"], ["Seilbahn", "Hafen", "Kulturraum", "Menschen haben beide"]],
	"energie/solar": [["Auch Solaranlagen brauchen Platz und Material."], ["Strom aus Sonne und Wind braucht Platz und Material"], ["Solaranlagen brauchen Platz und Material", "weniger Anlagen"]],
	"energie/heizvergleich": [["Sie verbrennt weniger Gas.", "Es entstehen weniger Abgase."], ["Gas erzeugt", "Dabei entstehen Abgase"], ["weniger Wärme entweicht", "weniger Gas", "weniger Abgase"]],
	"umwelt-alltag/hofladen": [["Kurzer Weg, aber Energie zum Heizen nötig"], ["kurze Wege", "beheizten Gewächshäuser"], ["Hof ist nah", "Weg kurz", "beheizten Gewächshaus", "Heizenergie"]],
	"umwelt-alltag/papier": [["Papier getrennt sammeln", "Örtliche Sammelregeln erfragen"], ["getrennt", "aus altem Papier", "Gemeinde selbst"], ["Getrennt", "Papier", "wiederverwerten", "Sammelregeln erfragen", "jede Gemeinde"]],
	"altsteinzeit/lager": [["Menschen nähten Felle zu Kleidung zusammen."], ["Knochen schnitzten sie Nadeln", "Kleidung aus Fellen"], ["Knochennadeln", "Felle zu Kleidung zusammennähen", "Löcher am Rand"]],
	"altsteinzeit/feuernacht": [["Licht bei Dunkelheit", "Schutz vor wilden Tieren"], ["Feuer gab Wärme, Licht und Schutz vor Tieren"], ["Feuer spendet Licht", "wilde Tiere fernhalten", "Felle"]],
	"jungsteinzeit/vorratsfund": [["Die Ernte aufbewahren"], ["Vorräte bewahrten sie in Gefäßen", "Sicheln ernteten sie Getreide"], ["Tontopf", "Ernte aufbewahren", "Sicheln", "Abschneiden"]],
	"jungsteinzeit/geraete": [["Geschliffenes Steinbeil", "Webstuhl"], ["Steinbeilen fällten sie Bäume", "Webstuhl stellten sie Stoffe her"], ["Steinbeil fällten", "Bäume", "Webstuhl", "Stoffe"]],
	"jaeger-bauern/nebeneinander": [["Der Wandel dauerte viele Generationen."], ["viele Generationen", "beide Lebensweisen nebeneinander"], ["viele Generationen", "zur selben Zeit"]],
	"jaeger-bauern/dorfleben": [["Krankheiten breiten sich leichter aus.", "Mehr Menschen können ein Handwerk ausüben."], ["Krankheiten leichter", "Töpfer", "Nicht mehr alle mussten Nahrung beschaffen"], ["engem Kontakt", "Krankheiten leichter", "Ernte für alle", "Handwerk"]],
	"nil/flutjahr": [["Eine schwache Flut und Hunger"], ["Hochland von Äthiopien", "Flut zu niedrig, drohte Hunger"], ["Weniger Regen in Äthiopien", "schwachen Flut", "Wasser", "Hunger"]],
	"nil/dorfplatz": [["Höher als das Hochwasser", "Nahe am fruchtbaren Uferstreifen"], ["schmaler Streifen", "zerstörte sie Dämme und Häuser"], ["höher als das Hochwasser", "trocken", "fruchtbaren Uferstreifen", "Wege zu den Feldern kurz"]],
	"nil-leistungen/lastfahrt": [["Hin mit der Strömung, zurück mit Nordwind"], ["Mit der Strömung fuhren Schiffe nach Norden", "Wind meist aus Norden", "nach Süden"], ["Strömung", "nach Norden", "Rückweg nach Süden", "Nordwind", "aus Norden"]],
	"nil-leistungen/hochfeld": [["Ein Kanal", "Ein Schaduf"], ["Kanäle", "Schaduf", "höher gelegene Felder"], ["Kanal leitet", "Hebebalken des Schadufs", "heben", "höhere Fläche"]],
	"nil-heute/abusimbel": [["Sonst wäre er im Stausee versunken."], ["Nasser-Stausee", "Für den See mussten", "Abu Simbel"], ["staute den Nil", "Abu Simbel", "im Stausee versunken"]],
	"nil-heute/schiffstage": [["Getreide nach Kairo liefern", "Gäste zu Tempeln bringen"], ["Schiffe transportieren Waren", "Kreuzfahrten zu den alten Tempeln"], ["Getreide nach Kairo", "Gäste zu Tempeln", "Waren und Menschen"]],
	"rom-reich/bote": [["Feste Straßen", "Latein als gemeinsame Sprache"], ["gut ausgebaute Straßen", "lateinische Sprache"], ["Feste Straßen", "schnellen Reisen", "Latein", "Nachricht"]],
	"limes/bauspuren": [["Die Steinmauer ersetzte eine Holzpalisade.", "In Augsburg lag die Hauptstadt."], ["Hauptstadt Augusta Vindelicum", "Augsburg", "Steinmauer die Palisade"], ["Raetien ersetzte die Steinmauer", "Holzpalisade", "Provinzhauptstadt", "Augsburg"]],
	"limes/eining": [["Die Linie bei Eining beenden. Weiter östlich folgte die Grenze der Donau."], ["bis Eining an der Donau", "Fluss die Grenze"], ["Bei Eining", "Donau", "Fluss selbst die Grenze"]],
	"roemer-spuren/krug": [["Ein Stück aus Italien gelangte bis nach Augsburg."], ["Norditalien über die Alpen bis nach Augsburg", "Reisen und Handel"], ["aus Italien", "in Augsburg gefunden", "Transport zwischen den Regionen", "Weg", "bleibt offen"]],
	"roemer-spuren/orte": [["Nordtor in Regensburg", "Kastell Abusina in Eining"], ["Regensburg", "Nordtors des Legionslagers", "In Eining zeigt das Kastell Abusina"], ["Nordtor in Regensburg", "Legionslager", "Kastell Abusina in Eining", "Lager für Soldaten"]],
	"aegypten-alltag/feldpause": [["Während der Flut konnten sie die Felder kaum bearbeiten."], ["Felder unter Wasser", "auf großen Baustellen"], ["Flut", "Felder unter Wasser", "kaum bearbeiten", "Baustellen"]],
	"aegypten-alltag/erntebuch": [["Die Ernte zählen", "Den Anteil für den Pharao berechnen"], ["zählten Ernten, berechneten Abgaben", "Pharao"], ["Schreiber zählten die Ernte", "berechneten", "Anteil für den Pharao", "Listen"]],
	"pyramide/aufstieg": [["Er kann aufsteigen."], ["Bauernsohn", "Schreiberschule", "Schreiber in der Verwaltung"], ["als Schreiber aufsteigen", "höher als Bauern"]],
	"pyramide/verwalten": [["Wesir", "Schreiber"], ["Wesir, der für den Pharao das Land verwaltete", "Schreiber in der Verwaltung"], ["Wesir leitet", "Verwaltung", "Schreiber erledigen", "Schreibarbeiten"]],
	"volksversammlung/ratsarbeit": [["Das Los hat mich bestimmt.", "Wir bereiten Beschlüsse vor."], ["500 ausgelosten Bürgern", "bereitete die Beschlüsse vor"], ["Los bestimmte", "500 Bürger", "bereiteten Beschlüsse vor", "Volksversammlung"]],
	"demokratie/abgeordnete": [["Die Gewählten entscheiden für andere."], ["Abgeordnete", "repräsentative Demokratie"], ["Gewählten entscheiden für andere", "Abgeordnete", "Gesetze beschließen"]],
	"demokratie/abwaegen": [["Auch einfache Bürger konnten Ämter erhalten.", "Frauen durften nicht mitentscheiden."], ["Ämter wurden ausgelost", "einfache Bürger", "Frauen, Sklaven und Zugezogene waren ausgeschlossen"], ["Durch das Los", "einfache Bürger", "Ämter", "Frauen", "ausgeschlossen"]],
	"griechen-erbe/programm": [["Ein Amt auslosen", "Mit Mehrheit abstimmen"], ["Abstimmen mit Mehrheit", "Losen von Ämtern"], ["Amt auslosen", "Mehrheit abstimmen", "politische Verfahren", "entschieden gemeinsam"]],
	"konflikte/chat": [["nachfragen, wie es gemeint war"], ["Missverständnisse", "anspricht"], ["nachfragen", "Einladung erklären", "Missverständnis klären"]],
	"konflikte/stufen": [["Vorwurf", "Ausgrenzen"], ["Vorwürfe", "Beleidigungen und Ausgrenzen"], ["alles falsch", "Vorwurf", "vom Mitmachen ausschließt", "grenzt es aus"]],
	"streit-loesen/vermittlung": [["Jemand, der beide Seiten anhört und für keine Partei ergreift"], ["neutrale Person", "für niemanden Partei"], ["hört beide Seiten an", "ergreift für keine Partei", "selbst eine Lösung"]],
	"streit-loesen/vereinbarung": [["Zusammen Lösungen sammeln", "Eine Einigung aufschreiben"], ["Gemeinsam sammeln sie Lösungen", "schreiben am Ende eine Vereinbarung"], ["zusammen Lösungen", "schreiben ihre Einigung auf", "Beide müssen"]],
	"regeln/bus": [["Die Regel bestraft Kinder, die nichts dafür können."], ["faire Folge", "zum Fehler passt"], ["nichts dafür können", "unverschuldet", "Nachsitzen", "unfair"]],
	"regeln/plakat": [["Die Risse zusammenkleben", "Fehlende Teile neu zeichnen"], ["Wiedergutmachung", "hilft beim Reparieren"], ["Risse zusammenkleben", "fehlende Teile neu zeichnen", "wieder brauchbar"]],
	"klassensprecher/schulwahl": [["Die Klasse wählt ihre Klassensprecher.", "Die Klassensprecherversammlung wählt die Schülersprecher."], ["wählt jede Klasse", "Klassensprecherversammlung", "Schülersprecher"], ["Klasse wählt zuerst ihre Klassensprecher", "Klassensprecherversammlung", "Schülersprecher für die ganze Schule"]],
	"klassenrat/termin": [["bis Freitag vor der Pause"], ["wer was bis wann", "prüft ihr"], ["Bis Freitag vor der Pause", "Frist", "Termin prüfen"]],
	"klassenrat/rollen": [["Regelwächter", "Zeitwächter"], ["Zeitwächter achtet auf die Zeit", "Regelwächter auf die Gesprächsregeln"], ["Regelwächter", "Ausredenlassen", "Zeitwächter", "pünktlich endet"]],
	"familienformen/mehrere": [["Mutter und Vater bleiben beide ihre Eltern."], ["Eltern bleiben aber Eltern", "trennen"], ["Mutter und Vater bleiben", "Trennung", "nicht diese Beziehung"]],
	"familienformen/haushalt": [["Mehrere Generationen wohnen zusammen.", "Nuri wohnt mit einem Elternteil."], ["einem Elternteil", "Großeltern unter einem Dach"], ["einem Elternteil, seiner Mutter", "Oma und Opa", "mehrere Generationen", "Betreuung steht dort nichts"]],
	"familienwandel/quelle": [["beim Statistischen Bundesamt"], ["aktuellen Zahlen des Statistischen Bundesamts"], ["Statistischen Bundesamt", "aktuelle Zahlen für ganz Deutschland", "Klassenumfrage reichen dafür nicht"]],
	"familienwandel/umzugsplan": [["Der Weg zu den Großeltern wird länger.", "Betreuung am Nachmittag kann nötig werden."], ["weit weg von Großeltern", "Ganztagsschule"], ["verlängert den Weg zu den Großeltern", "beide Eltern arbeiten", "Betreuung am Nachmittag"]],
	"inklusion/durchsage": [["Den Raum zur selben Zeit auf einem Bildschirm anzeigen"], ["Durchsage erreicht gehörlose Menschen nicht", "Text auf dem Bildschirm"], ["Bildschirm", "zur selben Zeit als Text", "selbst lesen"]],
	"inklusion/projekt": [["Ihn direkt nach seiner Wunschaufgabe fragen", "Absprachen auch schriftlich festhalten"], ["direkt mit der Person", "Text auf dem Bildschirm", "alle haben Stärken"], ["direkt nach seiner Wunschaufgabe", "Schriftliche Absprachen", "selbst lesen", "mitentscheiden"]],
};

const keyOf = (lesson: Lesson, task: PracticeTask) => lesson.id.slice("gpg5-".length) + "/" + task.id;
const all = LESSONS.flatMap((lesson) =>
	studioLesson(lesson.id).bonus.map((task) => ({ lesson, task, key: keyOf(lesson, task) })),
);
describe("one row in every lesson", () => {
	it("has one independent answer check and a reason for every bonus", () => {
		const keys = all.map(({ key }) => key).sort();
		expect(keys).toHaveLength(68);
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
				expect(task.answers).toHaveLength(key === "sonnensystem/landung" ? 3 : 2);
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

// Both rows are direct exports of practiceTasks(lesson, level) at b4612f1a.
const oldSets: Record<string, { guided: string[]; advanced: string[] }> = savedIds;
const unchanged = [
	"sonnensystem/landung",
	"kontinente/aequator",
	"klimazonen/berg",
	"karten-lesen/strecke",
	"bayern/boot",
	"bayern-kueste/beide",
	"energie/solar",
	"zeitleiste/haus",
	"nil-heute/abusimbel",
	"pyramide/aufstieg",
	"volksversammlung/mehrheit",
	"konflikte/chat",
	"regeln/bus",
	"familienformen/mehrere",
	"familienwandel/quelle",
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
