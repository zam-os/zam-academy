import { describe, expect, it } from "vitest";
import secondSetIds from "./fixtures/v0.1-level2-ids.json";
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
import { FIND } from "../src/studio/scenes/home";
import { PLANETS } from "../src/studio/scenes/space";
import { seasonAt } from "../src/studio/scenes/sun";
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
const point = (s: string) => {
	const [lat, lon] = numbers(s);
	return [s.includes("Süd") ? -lat : lat, s.includes("West") ? -lon : lon];
};
type Solve = (task: PracticeTask, lesson: Lesson) => string[];
const calculated: Record<string, Solve> = {
	"karten/gruen": ({ question, diagram }) => {
		const [, a, b] = /Karte A (\p{L}+) und auf Karte B (\p{L}+)/u.exec(question)!;
		const labels = [...diagram!.art.matchAll(/<text [^>]+>([^<]+)<\/text>/g)].map((m) => m[1]);
		const lookup = (start: number, colour: string) => {
			const key = labels.slice(start, start + 5);
			const pos = key.findIndex((s) => s.toLowerCase() === colour);
			expect([1, 3]).toContain(pos);
			const meaning = key[pos + 1];
			expect(diagram!.label).toContain(key[pos] + " bedeutet " + meaning);
			return meaning;
		};
		expect([labels[0], labels[5]]).toEqual(["A · Höhe", "B · Nutzung"]);
		return ["A zeigt " + lookup(0, a) + ", B zeigt " + lookup(5, b) + "."];
	},
	"atlas/suchweg": ({ question }) => {
		const [, col, row] = / ([A-D])(\d)“/.exec(question)!;
		expect(question).toContain("eine Spalte rechts und zwei Zeilen tiefer");
		return [String.fromCharCode(col.charCodeAt(0) + 1) + (Number(row) + 2)];
	},
	"sonnensystem/flug": ({ question }) => {
		expect(question).toContain("nach außen");
		expect(question).toContain("dann noch zwei Planetenbahnen");
		const initial = PLANETS.findIndex(([name]) => question.includes("des " + name));
		expect(initial).toBeGreaterThan(0);
		return [PLANETS[initial + 2][0]];
	},
	"erdbewegungen/w1": ({ question }) => {
		const season = [0, 1, 2, 3].find((month) =>
			question.includes(seasonAt(month, 0).name),
		);
		expect(question).toContain("Australien");
		return [seasonAt(season!, 1).name];
	},
	"leben/vergleich": (task) => {
		const rows = choices(task);
		const distance = (s: string) => s.match(/mittleren Abstand|nah am Stern|weit weg/)![0];
		return rows.filter((s) => rows.some((t) =>
			distance(t) === distance(s) && t.includes("keine") !== s.includes("keine"),
		));
	},
	"satelliten/waldvergleich": (task) => {
		const photos = choices(task);
		expect(task.question).toContain("fünf Jahren");
		return photos.filter((a) => photos.some((b) =>
			a.replace(/\d+/, "") === b.replace(/\d+/, "") &&
			Math.abs(numbers(a)[0] - numbers(b)[0]) === 5,
		));
	},
	"erdgeschichte/w1": ({ question }, lesson) => {
		const [cm, million] = numbers(question);
		const age = lesson.paragraphs.join(" ").match(/(\d+,\d+) Milliarden Jahre/)![1];
		return [String(numbers(age)[0] * 1000 * cm / million)];
	},
	"gradnetz/spiegel": ({ question }) => {
		const [lat, lon] = point(question.split(".")[0]);
		expect(question).toContain("auf demselben Meridian");
		return [`${lat}° Süd, ${Math.abs(lon)}° ${lon < 0 ? "West" : "Ost"}`];
	},
	"gradnetz/gleiche-breite": (task) => {
		const [lat, lon] = point(task.question);
		expect(task.question).toContain("weiter westlich");
		return choices(task).filter((option) => {
			const [y, x] = point(option);
			return y === lat && x < lon;
		});
	},
	"massstab/kartenwechsel": ({ question }) => {
		const [from, length, to] = [...question.matchAll(/1 : (\d+ \d+)|(\d+) cm/g)]
			.map((m) => Number((m[1] ?? m[2]).replace(" ", "")));
		return [String(length * from / to)];
	},
	"orientierung/c3": ({ question }) => {
		const clockwise = ["oben", "rechts", "unten", "links"];
		const north = clockwise.findIndex((direction) => question.includes(direction));
		expect(north).toBeGreaterThanOrEqual(0);
		expect(question).toContain("Osten");
		return [clockwise[(north + 1) % 4]];
	},
	"orientierung/wanderprofil": ({ question }) => {
		const [a, a0, a1, b, b0, b1] = numbers(question);
		expect(a1).not.toBe(b1);
		const slopeA = (a1 - a0) / a;
		const slopeB = (b1 - b0) / b;
		expect(slopeA).not.toBe(slopeB);
		return [`${a1 > b1 ? "A" : "B"} endet höher.`, `${slopeA > slopeB ? "A" : "B"} ist im Mittel steiler.`];
	},
	"deutschland/w1": ({ question }) => {
		expect(question).toContain("München von Berlin aus");
		const [x, y] = FIND.berlin;
		const [toX, toY] = FIND.muenchen;
		return [(toY > y ? "Nord" : "Süd") + (toX > x ? "osten" : "westen")];
	},
	"bayern/amt": (task, lesson) => {
		const { explore } = studioLesson(lesson.id);
		if (explore.kind !== "choose") throw Error("District map missing");
		return choices(task).filter((pair) => {
			const [name, cityAndRiver] = pair.split(" – ");
			const capital = cityAndRiver.split(" ")[0];
			const example = lesson.paragraphs.join(" ").replace(" liegt ", " ");
			return example.includes(cityAndRiver) &&
				explore.options.find((o) => o.text === name)?.say.includes(capital);
		});
	},
	"grosslandschaften/rueckfahrt": ({ question }, lesson) => {
		const order = studioLesson(lesson.id).pieces[0].text.replaceAll("*", "");
		const [regions, stops] = order.split("Beispiel: ");
		const names = stops.replace(".", "").split(", ");
		const between = regions.split(": ")[1].split(".")[0].split(", ");
		expect(question).toContain("vier Stationen aus „Entdecken“");
		expect(question).toContain("zwischen Alpenvorland und Tiefland");
		const index = between.indexOf("Alpenvorland") - 1;
		expect(between[index - 1]).toContain("Tiefland");
		return [names[index]];
	},
	"exkursion/schatten": (task) => {
		const [a, b, at] = numbers(task.question);
		const missing = a === at ? "B" : "A";
		expect([a, b].filter((h) => h === at)).toHaveLength(1);
		return choices(task).filter((option) => option.includes(`Bank ${missing} um ${at} Uhr`));
	},
	"aktuelle-frage/w1": ({ question }) => {
		const [now, planned] = numbers(question);
		expect(question).toContain("Hin- und Rückweg");
		return [String(2 * (now - planned))];
	},
};

// For qualitative judgments the key is hand-written. The middle column
// identifies the relevant lesson material, the last column the explanation
// that must follow a correct answer. Include every requested component.
type Key = [answers: string[], material: string[], explanation: string[]];
const readings: Record<string, Key> = {
	"geographie/regenprobe": [
		["Ich vergleiche den Abfluss vor und nach dem Bau bei gleich starkem und gleich langem Regen."],
		["Asphalt", "versickern", "Belege"], ["vor und nach", "gleichem Regen", "Asphalt"],
	],
	"geographie/c3": [
		["Wem nützt der Parkplatz und wem schadet er?"],
		["Folgen abwägen"], ["nützt", "schadet", "beide Seiten"],
	],
	"medien/baustelle": [
		["Der Steg ist zu sehen, aber laut Meldung im Juli gesperrt."],
		["Augenblick", "Datum"], ["Juli", "Sperre", "ältere Foto"],
	],
	"medien/schulplan": [
		["Senkrechtluftbild vom Schulgelände", "Stadtplan mit Straßennamen"],
		["Senkrecht", "Namen"], ["Senkrechtluftbild", "Dachs", "Stadtplan", "Straßenname"],
	],
	"karten/radplan": [
		["Fahrradständer übernehmen", "Parkende Autos weglassen"],
		["Auswählen", "Vereinfachen"], ["Fahrradständer übernimmst", "Autos weglässt", "Darstellung"],
	],
	"atlas/c2": [
		["Ich vergleiche Land, Region und Nachbarorte."],
		["Land und Nachbarorte"], ["Land, Region und Nachbarorte", "gleichnamige Orte"],
	],
	"sonnensystem/begleiter": [
		["Planet A und sein Mond B werfen Licht zurück."],
		["Monde kreisen um Planeten", "beleuchtet"], ["Planet", "B sein Mond", "B um A kreist", "Licht der Sonne"],
	],
	"erdbewegungen/erdmodell": [
		["Tag und Nacht wechseln, die Tageslänge bleibt gleich."],
		["Achse", "Tag", "Nacht", "schräg"], ["Tag und Nacht", "Drehung", "Ohne Neigung", "gleich lange"],
	],
	"leben/eisfund": [
		["Es gibt Energie und gefrorenes Wasser. Ob Wasser dort flüssig bleibt, ist offen."],
		["Eis", "Hinweis", "Energie"], ["Energie", "gefrorenes Wasser", "flüssiges Wasser", "Messungen nicht"],
	],
	"satelliten/missionsende": [
		["Bei einem Zusammenstoß können Trümmer weitere Satelliten treffen."],
		["Zusammenstößen", "Trümmer"], ["Zusammenstoß", "Trümmer", "weitere Satelliten"],
	],
	"erdgeschichte/modellfehler": [
		["Der Mantel ist eine Schale. Die Erdfrühzeit dauert auf der Zeitlinie am längsten."],
		["Erdfrühzeit", "fast den ganzen Balken", "Erdmantel"], ["Mantel ist eine Schale", "Zeitlinie", "Erdfrühzeit", "größten Teil"],
	],
	"weltkarte/kartenrand": [
		["Die Karte ist anders aufgeteilt. Jetzt liegen sich Asien und Amerika im Bild gegenüber."],
		["Pazifik", "Asien und Amerika"], ["Kartenmitte", "hängt zusammen", "Asien und Amerika"],
	],
	"weltkarte/landmasse": [
		["Europa und Asien hängen zusammen. Wir zählen sie aus geschichtlichen Gründen getrennt."],
		["Europa und Asien", "zusammenhängende Landmasse", "geschichtlichen Gründen"], ["Europa und Asien", "Landmasse", "geschichtlichen Gründen", "sieben"],
	],
	"massstab/c2": [
		["Die alte Verhältniszahl stimmt nicht mehr."],
		["Länge", "Maßstabsleiste"], ["Verhältniszahl stimmt nicht mehr", "doppelt so lang", "Maßstabsleiste"],
	],
	"forschungsreisen/logbuch": [
		["Erster Besuch für den Kapitän, bekannter Hafen für die Fischer"],
		["eine Sicht", "schon dort"], ["erste Besuch", "Kapitän", "Fischer kannten den Hafen"],
	],
	"forschungsreisen/eisfahrt": [
		["Vorräte für Verzögerungen einplanen", "Kleidung gegen die Kälte einpacken"],
		["Vorräte", "Kälte"], ["Vorräte", "Kleidung", "Kälte", "beide Fahrten"],
	],
	"lebensraeume/fotoserie": [
		["An dieser Schule gibt es einen schattigen Warteplatz für Buskinder."],
		["Nachbarn", "Beispiel"], ["schattigen Warteplatz", "dieser Schule", "aller Kinder"],
	],
	"lebensraeume/hausbau": [
		["In A hält ein gedämmter Warteraum die Wärme besser.", "In B sollte es auch für den kühlen Morgen passende Kleidung geben."],
		["gedämmte Häuser", "Tag und Nacht", "Kleidung"], ["gedämmte Warteraum", "Winterkälte", "Wüste B", "morgens kühl", "Kleidung"],
	],
	"platten/grenzspur": [
		["eine mögliche Plattengrenze"],
		["auseinander", "aufeinander zu", "Plattengrenzen"], ["mögliche Plattengrenze", "Häufung", "Zeichen allein"],
	],
	"platten/japan": [
		["Das passiert vor Japan.", "Es kann dort Erdbeben und Vulkane geben."],
		["Japan", "taucht ab", "Vulkane und Erdbeben"], ["Japan", "aufeinander zu", "Abtauchen", "Erdbeben und Vulkane"],
	],
	"gesteine/gesteinsweg": [
		["Umwandlung zu einem Gestein wie Gneis"],
		["ohne es ganz zu schmelzen", "Gneis"], ["Umwandlung", "Gneis", "Druck und Hitze", "festes Gestein"],
	],
	"gesteine/granit": [
		["Sand durch Verwitterung bilden, ablagern und zu Sandstein verkitten", "Granit durch Druck und Hitze zu Gneis umwandeln"],
		["Verwitterung", "verkitten", "Druck und Hitze"], ["Sandstein", "verdichtet", "verkittet", "Gneis", "Druck und Hitze"],
	],
	"abtragung/sandspur": [
		["Transport"], ["transportieren", "Sedimentation"], ["Transport", "mitnimmt", "liegen bleiben"],
	],
	"abtragung/formen": [
		["Dünen in der Sahara", "Delta des Nils"],
		["Delta", "Schlamm", "Sahara", "Dünen"], ["Dünen in der Sahara", "abgelagerten Sand", "Delta des Nils", "abgelagerten Schlamm"],
	],
	"naturrisiken/aue": [
		["Dem Fluss bleibt bei Hochwasser weniger Platz zum Ausbreiten."],
		["freie Aue", "Hochwasser"], ["weniger Platz", "Wasser aufnehmen", "Warnung"],
	],
	"naturrisiken/vulkanort": [
		["Heißes Gestein zum Heizen nutzen", "Bauflächen mithilfe der Gefahrenkarte wählen"],
		["Heißes Gestein", "Gefahrenkarten"], ["Heißes Gestein", "Wärme", "Gefahrenkarte", "risikoärmere Bauflächen"],
	],
	"umwelt/flaschen": [
		["Sie vergleicht gleich lange Zeiträume mit gleich vielen Kindern vor und nach der Aktion."],
		["Einwegflaschen", "Wirkung"], ["vor und nach", "gleich lange", "gleich vielen Kindern", "fehlenden Kinder"],
	],
	"umwelt/wiesenplan": [
		["Es bleibt mehr Platz für Insekten.", "Regen kann auf mehr Fläche versickern."],
		["Insekten", "versickert"], ["Blühfläche", "mehr Platz für Insekten", "Regen", "versickern"],
	],
	"deutschland/landeskarte": [
		["Einmal, als Bundesland und zugleich Bundeshauptstadt."],
		["16 Bundesländern", "Bundeshauptstadt und selbst ein Bundesland"], ["einmal", "16 Länder", "Bundesland", "Bundeshauptstadt"],
	],
	"bayern/flussfahrt": [
		["Vom Main geht es über den Rhein Richtung Nordsee."],
		["Main fließt zum Rhein", "Nordsee"], ["Main mündet in den Rhein", "Richtung Nordsee"],
	],
	"grosslandschaften/hoehenprofil": [
		["Das kann ein Tal innerhalb des Mittelgebirges sein."],
		["Täler und Becken"], ["Tal innerhalb des Mittelgebirges", "unterschiedlich hohe Stellen"],
	],
	"themenkarten/c2": [
		["Vielleicht hat sich nur die Einteilung geändert."],
		["Gleiche Farben", "Legende"], ["Einteilung", "Derselbe Wert", "Farbklassen"],
	],
	"themenkarten/beobachtung": [
		["Wegen der Arbeitsplätze zogen Menschen ins Ruhrgebiet.", "Das Klima erklärt die Weiden im Allgäu."],
		["Beobachtungen", "Vermutung"], ["Arbeitsplätze", "Zuzug", "Klima", "Weiden", "keine Ursachen"],
	],
	"schutzgebiete/brutplatz": [
		["Eine bestimmte Art und ihr Lebensraum sollen erhalten bleiben."],
		["Naturschutzgebiete schützen bestimmte Arten und Lebensräume"], ["Art", "Lebensraum", "Vogel", "Brutplatz"],
	],
	"schutzgebiete/wegegebot": [
		["Vom Weg aus einen Pilz am Stamm zeichnen", "Auf dem Weg bleiben und Spechte beobachten"],
		["Regeln vor Ort", "Spechte"], ["Vom Weg aus zeichnen", "auf dem Weg Spechte beobachten", "Totholz", "Lebensraum"],
	],
	"stadt/fabrik": [
		["Bildung, weil dort jetzt Unterricht stattfindet"],
		["Schule", "Funktion Bildung"], ["Bildung", "unterrichtet", "heutige Funktion"],
	],
	"stadt/umland": [
		["Ein Dorf liefert Gemüse auf den Markt der Stadt.", "Stadtkinder fahren zum Badesee im Nachbardorf."],
		["Waren und Freizeit"], ["Gemüse", "Stadtmarkt", "Stadtkinder", "Badesee", "Stadtgrenze"],
	],
	"exkursion/antwortbogen": [
		["Beide Gruppen verwenden dieselbe Frage.", "Alle antworten freiwillig und ohne Namen."],
		["stimmt ihr ab", "freiwillig", "Namen"], ["Dieselbe Frage", "vergleichbar", "Freiwilliges Antworten ohne Namen"],
	],
	"lebensqualitaet/planwechsel": [
		["Er prüft die Weglänge im Stadtplan mit Maßstab und die Stufen vor Ort."],
		["nicht maßstäblich", "vor Ort"], ["Stadtplan mit Maßstab", "Weglänge", "Stufen", "vor Ort"],
	],
	"lebensqualitaet/rastplatz": [
		["Bank im Schatten neben dem freien Weg", "Bank im Baumschatten mit freier Durchfahrt"],
		["Schatten", "Sitzplätzen", "Rollstuhl"], ["Bank im Schatten", "freien Weg", "Baumschatten", "freier Durchfahrt", "vorbei"],
	],
	"aktuelle-frage/planstand": [
		["Für Juni war ein Umbau geplant. Ob er begonnen hat, muss ich noch prüfen."],
		["Prüft das Datum", "aktuell"], ["für Juni geplant", "begonnen", "offen", "Ankündigung"],
	],
	"quellen/drei-berichte": [
		["die Aussagen der drei Anwohner"],
		["Zeitung", "Stimmen", "Gemeindeplan"], ["Aussagen der drei Anwohner", "selbst gesammelt", "Kopie"],
	],
	"quellen/protokoll": [
		["Am Dienstag fand eine Sitzung statt.", "Der Rat hat die Pflanzung zweier Bäume beschlossen."],
		["prüfen", "Planung"], ["Sitzung am Dienstag", "Beschluss über zwei Bäume", "offen"],
	],
	"urteil/abwaegung": [
		["Mir ist der kürzere Schulweg wichtiger, auch wenn zwei Stellplätze wegfallen."],
		["beide Seiten abwägt"], ["kürzere Schulweg wichtiger", "Verlust der zwei Stellplätze", "Nachteil"],
	],
	"urteil/t2": [
		["Die Kosten kenne ich noch nicht.", "Ich habe nur mittags gemessen."],
		["Grenzen", "nicht weißt"], ["Kosten", "fehlende Angabe", "nur mittags", "Beobachtungszeit"],
	],
};

const reasons: Record<string, string[]> = {
	"karten/gruen": ["Grün steht auf Karte A für tiefes Land", "Gelb auf Karte B für Grünland", "Höhe", "Nutzung"],
	"atlas/suchweg": ["C4", "von Zeile 2 über 3 zu 4"],
	"sonnensystem/flug": ["Mars, Jupiter und Saturn"],
	"erdbewegungen/w1": ["Frühling", "Erdachse", "länger", "kürzer"],
	"leben/vergleich": ["B und D", "mittlerer Entfernung", "keine Lufthülle", "sehr dichte"],
	"satelliten/waldvergleich": ["Nordhang", "Juli 2020", "Juli 2025", "Farbfotos", "Methode"],
	"erdgeschichte/w1": ["46 cm", "4 600 geteilt durch 100"],
	"gradnetz/spiegel": ["20° Süd, 35° West", "Länge gleich"],
	"gradnetz/gleiche-breite": ["48° Nord, 8° Ost", "48° Nord, 2° West", "westlich von 11,5° Ost"],
	"massstab/kartenwechsel": ["6 cm", "3 · 500 m = 1 500 m", "250 m"],
	"orientierung/c3": ["oben", "Uhrzeigersinn", "Vierteldrehung"],
	"orientierung/wanderprofil": ["A endet höher", "B ist im Mittel steiler", "200 m", "100 m"],
	"deutschland/w1": ["Südwesten", "Norden ist Süden", "Osten ist Westen"],
	"bayern/amt": ["Unterfranken", "Würzburg am Main", "Oberpfalz", "Regensburg an der Donau"],
	"grosslandschaften/rueckfahrt": ["Harz", "Mittelgebirgsraum", "Alpenvorland", "Tiefland"],
	"exkursion/schatten": ["Bank A", "13 Uhr", "selben Tag", "Schatten wandert"],
	"aktuelle-frage/w1": ["80 m", "140 m − 100 m = 40 m", "zweimal"],
};

// Other accepted spellings must still name that same answer.
const aliases: Record<string, string[]> = {
	"atlas/suchweg": ["C 4"],
	"sonnensystem/flug": ["Saturnbahn", "Saturns", "die Saturnbahn", "die Bahn des Saturn", "die Bahn des Saturns"],
	"erdbewegungen/w1": ["Frühjahr"],
	"erdgeschichte/w1": ["46 cm", "sechsundvierzig"],
	"massstab/kartenwechsel": ["6 cm", "6cm", "sechs", "sechs Zentimeter", "6 Zentimeter"],
	"deutschland/w1": ["südwestlich", "im Südwesten", "Südwest"],
	"grosslandschaften/rueckfahrt": ["der Harz", "im Harz"],
	"aktuelle-frage/w1": ["80 m", "80 Meter"],
};

const keyOf = (lesson: Lesson, task: PracticeTask) => lesson.id.slice(4) + "/" + task.id;
const all = LESSONS.flatMap((lesson) =>
	studioLesson(lesson.id).bonus.map((task) => ({ lesson, task, key: keyOf(lesson, task) })),
);
describe("one row in every lesson", () => {
	it("has one independent answer check and a reason for every bonus", () => {
		const keys = all.map(({ key }) => key).sort();
		expect(keys).toHaveLength(62);
		expect([...Object.keys(calculated), ...Object.keys(readings)].sort()).toEqual(keys);
		expect(Object.keys(reasons).sort()).toEqual(Object.keys(calculated).sort());
	});
	it.each(LESSONS)("$id keeps the guided tasks first", (lesson) => {
		const { practice, bonus } = studioLesson(lesson.id);
		const row = practiceTasks(lesson);
		expect(row[0].question).toBe(lesson.quiz.question);
		expect(row.slice(1, 3)).toEqual(practice);
		expect(row.slice(3)).toEqual(bonus);
		expect(bonus).toHaveLength(2);
		expect(new Set(row.map((t) => t.question.replace(/[*\s]/g, ""))).size).toBe(5);
	});
	it.each(all)("$key has one answer, a reason and help only on retry", ({ lesson, task, key }) => {
		expect(task.tip).toBeUndefined();
		const expected = calculated[key]?.(task, lesson) ?? readings[key][0];
		const material = [...lesson.paragraphs, ...studioLesson(lesson.id).pieces.map((p) => p.text)]
			.join(" ").replaceAll("*", "");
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
				expect(task.answers).toEqual([...expected, ...aliases[key]]);
				for (const answer of task.answers) expect(solves(task, answer)).toBe(true);
				expect(solves(task, "unbekannt")).toBe(false);
			} else {
				expect(task.segments.length).toBeGreaterThanOrEqual(3);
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

// The fixture is a direct export of practiceTasks(lesson, 2) at 7538a77b.
const oldSets: Record<string, string[]> = secondSetIds;
const unchanged = [
	"geographie/c3", "atlas/c2", "erdbewegungen/w1", "erdgeschichte/w1",
	"massstab/c2", "orientierung/c3", "deutschland/w1", "themenkarten/c2",
	"aktuelle-frage/w1", "urteil/t2",
];

describe("v0.1 evidence", () => {
	it.each(LESSONS)("$id preserves every subset across answers, saves and tab merges", (lesson) => {
		const { id } = lesson;
		const { bonus } = studioLesson(id);
		const old = oldSets[id];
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
		for (let mask = 0; mask < 8; mask++) {
			const saved = parseProgress(JSON.stringify({
				level: 1,
				quizDone: mask & 1 ? [id] : [],
				workshopDone: [id],
				solved: guided.flatMap((t, i) => i && (mask & (1 << i)) ? [`${id}:1:${t.id}`] : []),
			}));
			guided.forEach((t, i) => expect(taskSolved(saved, lesson, t)).toBe(Boolean(mask & (1 << i))));
			expect(starsOf(saved, lesson)).toEqual([true, mask === 7, false]);
			expect(completion(saved).completed).toBe(mask === 7 ? 1 : 0);
		}
	});
});
