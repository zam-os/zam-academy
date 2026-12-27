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
	"forscherweg/beleg": (t) => {
		const [, , warm, a, cold, b] = labels(t);
		const [first, second] = numbers(a + " " + b);
		expect([warm, cold]).toEqual(["warm", "kalt"]);
		expect(t.diagram!.label).toContain(`Warm ${a}, kalt ${b}`);
		expect(first).toBeLessThan(second);
		expect(second / first).toBe(2);
		return ["Im warmen Wasser geht es schneller.", "Im kalten Wasser dauert es doppelt so lange."];
	},
	"geraete-und-protokoll/umzug": (t, l) => {
		const text = materialOf(l);
		const pouring = text.match(/Mit dem (\w+) füllst du um/)![1];
		const magnifying = text.match(/Die (\w+) vergrößert/)![1];
		return choices(t).filter((part) => [pouring, magnifying].includes(part));
	},
	"fachsprache-und-diagramme/ablesen": (t) => {
		const [a, b, c, start, middle, end, target] = numbers(t.question);
		const rate = (middle - start) / (b - a);
		expect((end - middle) / (c - b)).toBe(rate);
		return count(end + rate * (target - c));
	},
	"fachsprache-und-diagramme/quelle": (t, l) => {
		const text = materialOf(l);
		expect(text).toContain("Kinderlexikon oder auf Behördenseiten");
		return choices(t).filter((s) => /Kinderlexikon|Behörde/.test(s));
	},
	"jahreszeiten/lichtzeit": (t) => {
		const [june, december, day] = numbers(t.question);
		return count((day - december) - (day - june));
	},
	"sonne-energiequelle/ventilator": (_, l) =>
		[materialOf(l).match(/Im Ventilator wird daraus (\w+)\./)![1]],
	"temperaturskala-thermometer/kurve": (t) => {
		const [from, to] = numbers(t.question);
		const ticks = labels(t);
		const at = (hour: number) => {
			const tick = ticks.indexOf(hour + " Uhr");
			const [value] = numbers(ticks[tick - 1]);
			expect(t.diagram!.label).toContain(`${hour} Uhr ${value} °C`);
			return value;
		};
		return count(at(to) - at(from));
	},
	"waermeausdehnung/bruecke": (t) => {
		const [gap, left, right] = labels(t).flatMap(numbers);
		expect(numbers(t.diagram!.label)).toEqual([gap, left, right]);
		return count(gap - left - right);
	},
	"waermeleiter-isolatoren/kochtopf": (t, l) => {
		const text = materialOf(l);
		const fast = text.match(/vor allem Metalle: (.*?)\./)![1];
		const slow = text.match(/sehr langsam weiter: (.*?)\./)![1];
		return choices(t).filter((s) => {
			const [part, material] = s.split(" aus ");
			return (part === "Boden" ? fast : slow).includes(material);
		});
	},
	"waermetransport/ausgleich": (t) => {
		const [drink, room] = numbers(t.question);
		return count(room - drink);
	},
	"licht-und-schatten/lampen": (t) => {
		const rows = labels(t).slice(3);
		const litByOne: string[] = [];
		while (rows.length) {
			const [where, first, second] = rows.splice(0, 3);
			expect(t.diagram!.label).toContain(`${where} ${first}, ${second}`);
			if ([first, second].filter((s) => s === "ja").length === 1) litByOne.push(where);
		}
		return litByOne;
	},
	"spektral-und-koerperfarben/abend": (t, l) => {
		expect(materialOf(l)).toContain("hinter dir, der Regen vor dir");
		const [, sun, rain] = t.question.match(/Sonne im (\w+), im (\w+) regnet/)!;
		expect([sun, rain]).toEqual(["Westen", "Osten"]);
		return ["im " + rain];
	},
	"gesund-im-alltag/pausen": (t) => {
		const [start, step, end] = numbers(t.question);
		expect(step).toBeGreaterThan(0);
		const times = [];
		for (let m = start * 60 + step; m < end * 60; m += step)
			times.push(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} Uhr`);
		return times;
	},
	"ernaehrung-bewerten/rechnung": (t) => {
		const [one, total] = numbers(t.question);
		return count(total / one);
	},
	"wirbelsaeule/wirbelmodell": (t, l) => {
		expect(t.diagram!.art.match(/<ellipse /g)).toHaveLength(3);
		expect(t.diagram!.label).not.toContain("Wirbelkanal");
		return [materialOf(l).match(/Löcher der Wirbel bilden zusammen den (\w+)/)![1]];
	},
	"gelenke-und-muskeln/greifarm": (_, l) => {
		const text = materialOf(l);
		const top = text.match(/(\w+gelenk) \(.*?\): alle Richtungen/)![1];
		const middle = text.match(/(\w+gelenk) \([^)]+\): beugen und strecken/)![1];
		return [top + " und " + middle];
	},
	"gelenke-und-muskeln/gleiten": (_, l) =>
		materialOf(l).match(/([^.]+) lassen beide gleiten\./)![1].trim().split(" und "),
	"haltung-und-sport/ausgleich": (t) => {
		const [left, right] = numbers(t.question);
		return count(left - (left + right) / 2);
	},
	"aggregatzustaende/teilchenbild": (t) => {
		// In equal boxes only the liquid is both closely packed and irregular.
		const boxes = t.diagram!.art.split('<rect width="234"').slice(1);
		expect(boxes).toHaveLength(3);
		return labels(t).filter((_, i) => {
			const dots = [...boxes[i].matchAll(/<circle cx="(\d+)" cy="(\d+)"/g)];
			const rows = new Set(dots.map((m) => m[2]));
			return dots.length > 6 && rows.size > dots.length / 2;
		});
	},
	"stoffeigenschaften-steckbrief/fasern": (_, l) =>
		[materialOf(l).match(/(\w+): helle Fasern, unlöslich/)![1]],
	"trennverfahren/salzgarten": (_, l) =>
		[materialOf(l).match(/Verdampfen \((\w+)\)/)![1]],
	"trennverfahren/siebauswahl": (t) => {
		const [opening] = numbers(t.question);
		return choices(t).filter((size) => numbers(size)[0] < opening);
	},
};

const reasons: Record<string, string[]> = {
	"forscherweg/beleg": ["30 Sekunden", "60 Sekunden", "schneller", "doppelt so lange"],
	"geraete-und-protokoll/umzug": ["Trichter leitet", "Lupe vergrößert"],
	"fachsprache-und-diagramme/ablesen": ["2 Minuten", "um 5 °C", "25 °C"],
	"fachsprache-und-diagramme/quelle": ["Kinderlexikon", "Seite einer Behörde", "Redaktion oder Fachstelle"],
	"jahreszeiten/lichtzeit": ["8 Stunden Nacht", "16 Stunden Nacht", "8 Stunden länger"],
	"sonne-energiequelle/ventilator": ["zum Drehen", "Bewegungsenergie"],
	"temperaturskala-thermometer/kurve": ["8 Uhr sind es 12 °C", "10 Uhr 18 °C", "um 6 Grad"],
	"waermeausdehnung/bruecke": ["12 mm", "3 mm", "4 mm", "bleiben 5 mm"],
	"waermeleiter-isolatoren/kochtopf": ["Aluminium leitet Wärme schnell", "Holz gibt Wärme nur langsam"],
	"waermetransport/ausgleich": ["22 °C", "Von 6 °C", "um 16 Grad"],
	"licht-und-schatten/lampen": ["Bei A", "der ersten Lampe", "bei D", "der zweiten", "genau einer"],
	"spektral-und-koerperfarben/abend": ["Im Osten fällt Regen", "im Westen steht hinter dir"],
	"gesund-im-alltag/pausen": ["15:20 Uhr", "15:40 Uhr", "20 weitere Minuten"],
	"ernaehrung-bewerten/rechnung": ["8 Stück", "24 g", "3 g"],
	"wirbelsaeule/wirbelmodell": ["Öffnungen", "Wirbelkanal", "Rückenmark"],
	"gelenke-und-muskeln/greifarm": ["Kugelgelenk viele Richtungen", "Scharniergelenk zum Beugen"],
	"gelenke-und-muskeln/gleiten": ["Knorpel", "Gelenkschmiere", "Reibung"],
	"haltung-und-sport/ausgleich": ["1 kg", "3 kg und rechts sind dann auch 3 kg"],
	"aggregatzustaende/teilchenbild": ["In B", "dicht beieinander", "vorbeigleiten"],
	"stoffeigenschaften-steckbrief/fasern": ["Papier", "hellen Fasern", "löst sich nicht"],
	"trennverfahren/salzgarten": ["Eindampfen", "Wasserdampf", "Salz bleibt"],
	"trennverfahren/siebauswahl": ["1 mm und 2 mm", "schmaler", "3 mm"],
};

// Hand-written answer key for the remaining situations. Each entry also
// checks the relevant teaching material and the reason given after success.
type Reading = [answer: string[], evidence: string[], explanation: string[]];
const readings: Record<string, Reading> = {
	"forscherweg/falschvermutet": [
		["Ich schreibe das Ergebnis ehrlich auf."], ["beobachtest genau", "wertest aus"],
		["Ergebnis ehrlich", "Vermutung stützt oder ihr widerspricht"],
	],
	"geraete-und-protokoll/luecke": [
		["Die Beschreibung der Durchführung"], ["Geräte und Material, Durchführung, Beobachtung"],
		["Durchführung", "Schritt für Schritt", "wiederholen"],
	],
	"gefahrstoffe-und-sicherheit/spiritus": [
		["Beide Gefahren gelten gleichzeitig."], ["Flamme: entzündbar", "Ausrufezeichen: reizend"],
		["gleichzeitig", "Flamme warnt vor Entzündbarkeit", "Ausrufezeichen kann vor Reizung"],
	],
	"gefahrstoffe-und-sicherheit/begriffe": [
		["Der Stoff kann die Haut verätzen.", "Der Stoff kann Metall angreifen."],
		["Tropfen auf Hand und Metall: ätzend"], ["Ätzwirkung", "Haut verätzen und Metall angreifen"],
	],
	"modelle-verstehen/lampe": [
		["Wie ein Ort ins Licht kommt", "Wie die Erdachse geneigt ist"],
		["schräge Erdachse", "Lampe", "Tag und Nacht"], ["aus dem Schatten ins Licht", "Neigung der Erdachse"],
	],
	"modelle-verstehen/grenze": [
		["eine Grenze des Modells"], ["Schaumstoffschichten", "Kein Modell zeigt alles"],
		["Grenze des Modells", "Aufbau", "Heilung lebender Haut nicht zeigen"],
	],
	"tag-und-nacht/globus": [
		["Der Abend"], ["eigenen Schatten", "abends im Westen"],
		["Abend beginnt", "aus dem Licht in den Schatten"],
	],
	"tag-und-nacht/himmel": [
		["Die Erde dreht sich nach Osten.", "Wir drehen uns mit der Erde mit."],
		["Wir drehen uns nach Osten mit"], ["Erde dreht sich nach Osten", "wir drehen uns mit", "nach Westen"],
	],
	"jahreszeiten/sueden": [
		["Dort ist Sommer.", "Die Südhalbkugel ist zur Sonne geneigt."],
		["Südhalbkugel", "zur Sonne hin"], ["Südhalbkugel ist im Dezember zur Sonne geneigt", "Sommer", "steiler"],
	],
	"sonne-energiequelle/sonnenofen": [
		["Spiegel lenken viele Strahlen auf eine kleine Stelle.", "Dort wird Strahlungsenergie zu Wärmeenergie."],
		["Hohlspiegel bündelt", "Mont-Louis"], ["Spiegel bündeln", "kleinen Stelle", "Strahlungsenergie zu Wärmeenergie"],
	],
	"temperaturskala-thermometer/messgeraet": [
		["Backofen und robustes Bimetallthermometer", "Zimmer und Flüssigkeitsthermometer"],
		["robust für Backöfen", "Zimmertemperaturen", "35 °C bis 42 °C"],
		["Bimetallthermometer passt zum Backofen", "Flüssigkeitsthermometer zum Zimmer", "engen Bereich"],
	],
	"waermeausdehnung/streifen": [
		["Die Metalle sind fest verbunden.", "Ein Metall dehnt sich stärker aus."],
		["Metalle fest verbunden", "Eines dehnt sich stärker aus"], ["stärker aus", "fest verbunden", "nicht getrennt verlängern"],
	],
	"waermeleiter-isolatoren/kuehlbox": [
		["Der Eiswürfel ohne Wolle schmilzt zuerst."], ["Isolatoren geben Wärme nur sehr langsam", "Wolle"],
		["ohne Wolle schmilzt zuerst", "Wolle isoliert", "Eis langsamer"],
	],
	"waermetransport/heizkoerper": [
		["Warme Luft steigt auf und trägt Wärme mit.", "Im Metall geben Teilchen Wärme weiter."],
		["warme Luft steigt auf", "festen Körper geben Teilchen die Wärme weiter"],
		["Warme Luft steigt auf", "Im festen Metall", "ohne mitzuwandern"],
	],
	"haut-aufbau-eigenschaften/wal": [
		["die Unterhaut mit viel Fett"], ["isoliert die Unterhaut mit ihrem Fettgewebe"],
		["Unterhaut mit viel Fett", "isoliert", "Wärmeverlust"],
	],
	"haut-aufbau-eigenschaften/druesen": [
		["Schweiß", "Talg"], ["Schweißdrüsen zum Abkühlen", "Talg hält die Haut geschmeidig"],
		["Schweiß", "beim Abkühlen", "Talg", "geschmeidig"],
	],
	"hautschutz-hauttypen/schutzfilm": [
		["Schürfwunde und Eintrittsstelle für Keime", "Starker Reiniger und beschädigter Schutzfilm"],
		["Schürfwunden lassen Keime herein", "Reiniger zerstören den Schutzfilm"],
		["Schürfwunde öffnet Keimen", "Reiniger", "Schutzfilm der Haut angreifen"],
	],
	"hautschutz-hauttypen/typ": [
		["Amir hat mehr Eigenschutz, braucht aber auch Schutz."], ["Dunklere Haut hält länger", "Schutz brauchen alle"],
		["mehr Eigenschutz", "UV-Strahlung seine Haut schädigen", "Sonnenschutz"],
	],
	"licht-und-schatten/ausfall": [
		["Der Schattenraum hinter dem Ball"], ["Dahinter bleibt ein dunkler Raum", "Schattenbild"],
		["Schattenraum hinter dem Ball bleibt", "hält die Strahlen weiter auf"],
	],
	"reflexion-strassenverkehr/lichtweg": [
		["Vorher wird ein Teil des Lichts in viele Richtungen gestreut.", "Nachher wirft die glatte Fläche einen Strahl in eine bestimmte Richtung zurück."],
		["glatte Fläche", "schwach gestreut", "Einfallswinkel"],
		["raue Fläche", "streut den Rest in viele Richtungen", "glatten Fläche bestimmt der Einfallswinkel"],
	],
	"reflexion-strassenverkehr/sichtfeld": [
		["Es fehlt ein sichtbarer Lichtweg zum Fahrer."], ["Zone ohne Spiegeleinsicht", "zur Lichtquelle"],
		["toten Winkel", "fehlt ein sichtbarer Lichtweg", "außerhalb des Sichtfelds"],
	],
	"spektral-und-koerperfarben/dach": [
		["Schwarz absorbiert viel Licht.", "Weiß wirft viel Licht zurück."],
		["Weiß reflektiert fast alles", "Schwarz absorbiert fast"],
		["Schwarz absorbiert viel Licht", "warm", "Weiß wirft viel Licht zurück"],
	],
	"auge-und-brille/weglicht": [
		["Erst durch die Hornhaut, dann durch die Pupille"], ["Hornhaut und das Loch der Pupille"],
		["Zuerst", "Hornhaut", "Öffnung der Pupille", "danach zur Linse"],
	],
	"auge-und-brille/weitsicht": [
		["Der Augapfel ist im Modell zu kurz.", "Eine Sammellinse bündelt das Licht früher."],
		["zu kurzen Augapfel", "hier hilft eine Sammellinse"],
		["zu kurzen Augapfel", "hinter der Netzhaut", "Sammellinse bündelt", "früher"],
	],
	"organsysteme-ueberblick/aufregung": [
		["das Nervensystem"], ["Nervensystem", "steuert all diese Abläufe"],
		["Nervensystem steuert das Herz", "ohne bewussten Befehl"],
	],
	"organsysteme-ueberblick/atemluft": [
		["Sauerstoff hinein", "Kohlenstoffdioxid hinaus"], ["nimmt Sauerstoff aus der Luft auf und gibt Kohlenstoffdioxid ab"],
		["Lunge nimmt Sauerstoff", "gibt Kohlenstoffdioxid an die Luft ab"],
	],
	"gesund-im-alltag/erholung": [
		["Schlaf hilft den Muskeln, sich zu erholen.", "Bewegung stärkt auch die Knochen."],
		["Muskeln sich erholen", "stärkt Herz, Lunge und Knochen"],
		["Im Schlaf erholen sich die Muskeln", "Bewegung im Freien stärkt auch die Knochen"],
	],
	"weg-der-nahrung/bewegung": [
		["Muskelwellen der Speiseröhre schieben den Bissen weiter."], ["Wellen der Muskeln schieben den Bissen"],
		["Muskelwellen in der Speiseröhre schieben", "auch im Liegen"],
	],
	"weg-der-nahrung/mundarbeit": [
		["Die Zähne zerkleinern das Brot.", "Der Speichel beginnt, Stärke abzubauen."],
		["Zähne zerkleinern", "Speichel beginnt, Stärke abzubauen"],
		["Zähne zerkleinern", "Speichel beginnt schon im Mund", "Stärke abzubauen"],
	],
	"naehrstoffe-und-energie/baer": [
		["Fett als Energiespeicher"], ["Fette", "Energiespeicher und Kälteschutz"],
		["Fett dient als Energiespeicher", "Winter", "Kälte"],
	],
	"naehrstoffe-und-energie/mineralien": [
		["Calcium für feste Knochen", "Eisen für den Sauerstofftransport"],
		["Calcium für starke Knochen", "Eisen für den Sauerstofftransport"],
		["Calcium stärkt", "Knochen", "Eisen hilft beim Sauerstofftransport"],
	],
	"ernaehrung-bewerten/wochenplan": [
		["Wie er sich an vielen gewöhnlichen Tagen ernährt"], ["Gewohnheiten über Monate und Jahre"],
		["viele gewöhnliche Tage", "regelmäßig", "einzelnes Stück Kuchen"],
	],
	"skelett-aufbau/knochenbau": [
		["Innen ist er leicht gebaut.", "Blutgefäße versorgen ihn."], ["innen leicht gebaut", "Blutgefäße versorgen"],
		["leicht gebaut", "spart Gewicht", "Blutgefäße versorgen", "lebendem Gewebe"],
	],
	"skelett-aufbau/rumpfkiste": [
		["Der Oberarmknochen"], ["Schultergürtel, Becken", "Gliedmaßen (Arme und Beine)"],
		["Oberarmknochen gehört zum Arm", "Gliedmaßen", "Becken und Schultergürtel gehören zum Rumpf"],
	],
	"wirbelsaeule/blick": [
		["Gleiche Stöße auf zwei Drähte, die sich nur in der Form unterscheiden"],
		["geraden Holzstab", "gebogene Doppel-S-Feder"],
		["gerader", "doppelt gebogener Draht gleicher Art", "gleiche Stöße", "nur die Form"],
	],
	"haltung-und-sport/lernplatz": [
		["Zwischendurch aufstehen und sich strecken", "Die Sitzhaltung öfter wechseln"],
		["Setz dich oft anders hin, steh auf, streck dich"],
		["aufsteht und sich streckt", "Wechsel der Sitzhaltung", "verteilt die Belastung"],
	],
	"reinstoffe-stoffgemische/stehen": [
		["eine Suspension"], ["Suspension: Feste Teilchen schweben in Flüssigkeit"],
		["Suspension", "Feste Schlammteilchen", "setzten sich mit der Zeit am Boden ab"],
	],
	"reinstoffe-stoffgemische/tropfen": [
		["Emulsion"], ["Emulsion", "Tröpfchen"], ["Emulsion", "Tröpfchen einer Flüssigkeit", "anderen Flüssigkeit"],
	],
	"aggregatzustaende/umgiessen": [
		["Die Form ändert sich, das Volumen bleibt gleich."], ["Volumen bleibt gleich, die Form passt sich dem Gefäß an"],
		["Form der Schale", "aneinander vorbeigleiten", "Volumen gleich"],
	],
	"stoffeigenschaften-steckbrief/abgleich": [
		["Löst sich gut in Wasser", "Bleibt am Magneten nicht hängen"],
		["Eisen: glänzt grau, unlöslich, magnetisch"], ["in Wasser unlöslich", "vom Magneten angezogen", "widersprechen"],
	],
	"muell-und-recycling/becher": [
		["So kann die Anlage beide Stoffe trennen."], ["sortenrein", "Aluminium bleibt liegen"],
		["Stoffe trennen", "Deckel aus Aluminium", "Becher aus Kunststoff", "sortenrein"],
	],
	"muell-und-recycling/vorauswahl": [
		["Große Kartons mit Greifern auslesen", "Kleine Krümel durch ein Sieb fallen lassen"],
		["Greifer große Teile", "kleine Krümel durch ein Gitter"],
		["Greifer lesen große Kartons aus", "Siebs fallen kleine Krümel", "unterschiedliche Größe"],
	],
};
const aliases: Record<string, string[]> = {
	"fachsprache-und-diagramme/ablesen": ["25 °C", "25°C", "25 Grad"],
	"jahreszeiten/lichtzeit": ["acht", "8 Stunden", "acht Stunden", "8 h"],
	"sonne-energiequelle/ventilator": ["Bewegung", "kinetische Energie"],
	"temperaturskala-thermometer/kurve": ["6 Grad", "6 °C", "6°C", "sechs", "sechs Grad"],
	"waermeausdehnung/bruecke": ["5 mm", "5 Millimeter", "fünf", "fünf Millimeter"],
	"waermetransport/ausgleich": ["16 °C", "16°C", "16 Grad", "sechzehn", "sechzehn Grad"],
	"ernaehrung-bewerten/rechnung": ["8 Stück", "acht"],
	"wirbelsaeule/wirbelmodell": ["der Wirbelkanal", "ein Wirbelkanal", "Spinalkanal", "Rückenmarkskanal"],
	"haltung-und-sport/ausgleich": ["1 kg", "1 Kilogramm", "ein Kilo", "ein Kilogramm", "eins", "1 Kilo"],
	"reinstoffe-stoffgemische/tropfen": ["eine Emulsion"],
	"aggregatzustaende/teilchenbild": ["Kasten B", "Bild B", "Modell B"],
	"stoffeigenschaften-steckbrief/fasern": ["das Papier"],
	"trennverfahren/salzgarten": ["Verdampfen", "Verdunsten", "das Eindampfen", "das Verdampfen", "das Verdunsten"],
};

const keyOf = (lesson: Lesson, task: PracticeTask) => lesson.id.slice("nt5-".length) + "/" + task.id;
const all = LESSONS.flatMap((lesson) =>
	studioLesson(lesson.id).bonus.map((task) => ({ lesson, task, key: keyOf(lesson, task) })),
);
describe("one row in every lesson", () => {
	it("has one independent answer check and a reason for every bonus", () => {
		const keys = all.map(({ key }) => key).sort();
		expect(keys).toHaveLength(64);
		expect([...Object.keys(calculated), ...Object.keys(readings)].sort()).toEqual(keys);
		expect(Object.keys(reasons).sort()).toEqual(Object.keys(calculated).sort());
	});
	it("distinguishes the shadow on a screen from the region behind the ball", () => {
		const lesson = studioLesson("nt5-licht-und-schatten");
		const image = lesson.practice.find((t) => t.id === "schatten")!;
		expect(image.question).toContain("Schattenbild");
		expect(image.explain).toContain("Auf der Fläche dahinter");
		expect(solves(image, [0, 1, 3])).toBe(true);
		const space = lesson.bonus.find((t) => t.id === "ausfall")!;
		expect(space.question).toContain("zieht den Schirm");
		expect(solves(space, "Der Schattenraum hinter dem Ball")).toBe(true);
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

// Both rows are direct exports of practiceTasks(lesson, level) at 9d7d6655.
const oldSets: Record<string, { guided: string[]; advanced: string[] }> = savedIds;
const unchanged = [
	"forscherweg/falschvermutet",
	"gefahrstoffe-und-sicherheit/spiritus",
	"modelle-verstehen/grenze",
	"fachsprache-und-diagramme/ablesen",
	"fachsprache-und-diagramme/quelle",
	"haut-aufbau-eigenschaften/wal",
	"hautschutz-hauttypen/typ",
	"spektral-und-koerperfarben/abend",
	"organsysteme-ueberblick/aufregung",
	"naehrstoffe-und-energie/baer",
	"ernaehrung-bewerten/rechnung",
	"reinstoffe-stoffgemische/stehen",
	"muell-und-recycling/becher",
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
