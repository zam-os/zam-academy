import { fmt } from "../exercises/format";
import { CELL_PARTS, CELL_TYPES, bacteriaAfter, remainingShare, yoghurtPh } from "../lab/biology";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const cellsLab: LabDefinition = {
	kind: "cells",
	title: "Drei Zelltypen im Vergleich",
	intro: "Wähle einen Zelltyp und ein Zellbestandteil. Das Bild zeigt, ob die Zelle ihn besitzt und wozu er dient.",
	params: [{ ...select("cell", "Zelltyp", CELL_TYPES), value: 2 }, { ...select("part", "Bestandteil", CELL_PARTS.map((p) => p.name)), value: 3 }],
	readouts: [
		{ key: "has", label: "vorhanden?", emphasis: true, compute: (v) => (CELL_PARTS[v.part].has[v.cell] ? "ja" : "nein") },
		{ key: "job", label: "Aufgabe", compute: (v) => CELL_PARTS[v.part].job },
		{ key: "all", label: "Kommt vor in", compute: (v) => CELL_TYPES.filter((_c, i) => CELL_PARTS[v.part].has[i]).join(", ") },
	],
	goals: [
		goal("kern", "Zeige, wo das Erbgut einer Bakterienzelle liegt.", (v) => v.cell === 0 && v.part === 4),
		goal("chloro", "Finde den Bestandteil, mit dem nur die Pflanzenzelle Fotosynthese betreibt.", (v) => v.cell === 1 && v.part === 5),
		goal("common", "Finde einen Bestandteil, den alle drei Zelltypen haben, und zeige ihn bei der Bakterienzelle.", (v) => v.cell === 0 && CELL_PARTS[v.part].has.every(Boolean)),
	],
};

const decomposersLab: LabDefinition = {
	kind: "decomposers",
	title: "Ein Apfelrest im Komposthaufen",
	intro: "Vergleiche einen Apfelrest im Kompost mit einem in einer keimfreien, verschlossenen Dose. Das Modell zeigt, wie viel nach einigen Wochen übrig ist.",
	params: [select("microbes", "Umgebung", ["keimfrei (ohne Mikroorganismen)", "Kompost (Bakterien und Pilze)"]), slider("weeks", "Zeit", 0, 12, 0, "Wochen")],
	readouts: [
		{ key: "left", label: "noch übrig", unit: "%", digits: 0, emphasis: true, compute: (v) => 100 * remainingShare(v.microbes, v.weeks) },
		{ key: "made", label: "daraus entstanden", compute: (v) => (v.microbes && v.weeks ? "Humus, Mineralstoffe, Kohlenstoffdioxid und Wasser" : "nichts") },
	],
	goals: [
		goal("half", "Zeige: Im Kompost ist schon nach wenigen Wochen weniger als die Hälfte übrig.", (v) => v.microbes === 1 && remainingShare(1, v.weeks) < 0.5),
		goal("sterile", "Zeige: Ohne Mikroorganismen bleibt der Apfelrest auch nach 12 Wochen erhalten.", (v) => v.microbes === 0 && v.weeks === 12),
		goal("almost", "Lass den Apfelrest im Kompost fast ganz verschwinden: weniger als 10 % übrig.", (v) => v.microbes === 1 && remainingShare(1, v.weeks) < 0.1),
	],
};

const fermentLab: LabDefinition = {
	kind: "fermentation",
	title: "Joghurt selbst machen",
	intro: "Milch, etwas Joghurt mit lebenden Milchsäurebakterien, die richtige Temperatur und Zeit: Stelle ein und beobachte den pH-Wert. Joghurt ist fertig, wenn der pH-Wert etwa 4,5 erreicht.",
	params: [{ ...select("starter", "Joghurtkulturen", ["nicht zugegeben", "zugegeben"]), value: 1 }, slider("t", "Temperatur", 10, 60, 20, "°C", 5), slider("h", "Zeit", 0, 12, 0, "h")],
	readouts: [
		{ key: "ph", label: "pH-Wert der Milch (Modell)", digits: 1, emphasis: true, compute: (v) => yoghurtPh(v.starter, v.t, v.h) },
		{ key: "state", label: "Ergebnis", compute: (v) => (yoghurtPh(v.starter, v.t, v.h) <= 4.6 ? "fester, säuerlicher Joghurt" : yoghurtPh(v.starter, v.t, v.h) <= 5.5 ? "die Milch dickt langsam ein" : "flüssige Milch") },
		{ key: "bacteria", label: "Milchsäurebakterien", compute: (v) => (!v.starter ? "keine" : v.t >= 55 ? "abgetötet: zu heiß" : v.t < 30 ? "arbeiten nur sehr langsam" : "wandeln Milchzucker in Milchsäure um") },
	],
	goals: [
		goal("yoghurt", "Mach fertigen Joghurt.", (v) => yoghurtPh(v.starter, v.t, v.h) <= 4.6),
		goal("hot", "Zeige: Bei zu großer Hitze entsteht auch nach 12 Stunden kein Joghurt.", (v) => v.starter === 1 && v.t >= 55 && v.h === 12),
		goal("nostarter", "Zeige: Ohne Bakterien bleibt die Milch bei 40 °C flüssig.", (v) => v.starter === 0 && v.t === 40 && v.h === 12),
	],
};

export const STAGE_MIKROORGANISMEN = makeStage(
	{
		id: "mikroorganismen",
		stageNumber: 7,
		title: "Mikroorganismen",
		subtitle: "Zellen, Zersetzer und Bakterien in Lebensmitteln",
		icon: "🦠",
		accent: "#4d7c0f",
		badgeTitle: "Mikrobenkennerin und Mikrobenkenner",
		lehrplanLabel: "NT8 · 3.1 Bedeutung von Mikroorganismen",
	},
	[
		{
			id: "zellen-vergleichen",
			title: "Bakterien-, Pflanzen- und Tierzellen",
			subtitle: "Vergleiche Aufbau und Funktion der drei Zelltypen und die Vermehrung von Bakterien.",
			section: "3.1",
			tracks: ["M"],
			why: "Bakterien sind winzige, aber vollständige Lebewesen aus einer einzigen Zelle. Der Vergleich mit deinen eigenen Zellen zeigt, was sie besonders macht.",
			text: [
				"Alle Zellen haben eine <strong>Zellmembran</strong>, die sie abgrenzt, und <strong>Zellplasma</strong>. <strong>Pflanzen- und Tierzellen</strong> haben einen <strong>Zellkern</strong> mit dem Erbgut. Pflanzenzellen haben zusätzlich eine feste <strong>Zellwand</strong>, eine große <strong>Vakuole</strong> und <strong>Chloroplasten</strong> für die Fotosynthese.",
				"<strong>Bakterien</strong> sind viel kleiner und haben <strong>keinen Zellkern</strong>: Ihr Erbgut liegt frei im Zellplasma. Sie haben eine Zellwand, manche eine <strong>Geißel</strong> zur Fortbewegung.",
				"Bakterien vermehren sich durch <strong>Zweiteilung</strong>: Eine Zelle teilt sich in zwei gleiche Tochterzellen. Unter günstigen Bedingungen (Wärme, Feuchtigkeit, Nahrung) geschieht das etwa alle 20 Minuten. So werden aus einem Bakterium in wenigen Stunden Tausende.",
			],
			example: "Ein Bakterium landet in warmer Milch. Teilt es sich alle 20 Minuten, gibt es nach einer Stunde 2 · 2 · 2 = 8 Bakterien, nach zwei Stunden 64 und nach vier Stunden schon 4096.",
			rule: "Alle Zellen haben Zellmembran und Zellplasma. Pflanzen- und Tierzellen haben einen Zellkern, Bakterien nicht. Bakterien vermehren sich durch Zweiteilung.",
			formulas: [
				{ name: "Zellvergleich", html: "Bakterium: kein Zellkern · Pflanze: Zellwand, Vakuole, Chloroplasten · Tier: Zellkern, keine Zellwand", quantities: "alle: Zellmembran, Zellplasma" },
				{ name: "Zweiteilung", html: "Anzahl verdoppelt sich je Teilung", quantities: "Modell: eine Teilung alle 20 Minuten" },
			],
			quiz: { q: "Was haben Bakterien im Gegensatz zu Tierzellen nicht?", right: "Einen Zellkern", wrong: ["Eine Zellmembran", "Zellplasma"], why: "Ihr Erbgut liegt frei im Zellplasma." },
			lab: cellsLab,
			exercises: [
				{
					id: "teilung",
					make: (rng, level) => {
						const start = rng.pick([1, 2, 5, 10]);
						if (level === 1) {
							const n = rng.pick([2, 3, 4, 5]);
							return numberTask(level, {
								prompt: `${start > 1 ? start + " Bakterien teilen" : "Ein Bakterium teilt"} sich ${n}-mal hintereinander. Wie viele Bakterien gibt es danach?`,
								given: [`Anfang: ${start}`, `${n} Teilungen`],
								hint: "Jede Teilung verdoppelt die Anzahl.",
								answer: start * 2 ** n,
								unit: "",
								digits: 0,
								label: "Bakterien",
								steps: [`${start} · 2 · 2 … (${n}-mal)`, `${start} · ${2 ** n}`, `<strong>${start * 2 ** n}</strong>`],
								slips: [{ value: start * 2 * n, hint: "Jede Teilung verdoppelt; das ist mehr als nur 2 · n." }],
							});
						}
						const minutes = rng.pick([60, 80, 100, 120]);
						const end = bacteriaAfter(start, minutes);
						return numberTask(level, {
							prompt: `In warmer Milch teilen sich Bakterien alle 20 Minuten. Am Anfang sind es ${start}. Wie viele sind es nach ${minutes} Minuten?`,
							given: [`Anfang: ${start}`, "Teilung alle 20 min", `Zeit: ${minutes} min`],
							hint: "",
							answer: end,
							unit: "",
							digits: 0,
							label: "Bakterien",
							steps: [`Teilungen: ${minutes} : 20 = ${minutes / 20}`, `${start} · 2 hoch ${minutes / 20}`, `<strong>${fmt(end, 0)}</strong>`],
							slips: [{ value: start * (minutes / 20) * 2, hint: "Die Anzahl verdoppelt sich bei jeder Teilung; multipliziere immer wieder mit 2." }],
						});
					},
				},
				choicePool("bestandteile", "Membran und Plasma haben alle; den Zellkern nur Pflanze und Tier.", [
					{ q: "Welcher Bestandteil kommt nur in Pflanzenzellen vor?", right: "Chloroplasten", wrong: ["Zellmembran", "Zellplasma"], why: "Sie dienen der Fotosynthese." },
					{ q: "Wo liegt das Erbgut eines Bakteriums?", right: "Frei im Zellplasma", wrong: ["Im Zellkern", "In der Vakuole"], why: "Bakterien haben keinen Zellkern." },
					{ q: "Welcher Bestandteil fehlt der Tierzelle?", right: "Die Zellwand", wrong: ["Die Zellmembran", "Der Zellkern"], why: "Tierzellen sind nur von einer Membran umgeben." },
				], [
					{ q: "Warum können Bakterien keine Fotosynthese wie Pflanzen betreiben?", right: "Sie haben keine Chloroplasten.", wrong: ["Weil sie keine Zellmembran haben.", "Weil sie zu groß sind."], why: "Die meisten Bakterien ernähren sich von anderen Stoffen." },
					{ q: "Was haben Bakterien und Pflanzenzellen gemeinsam, aber nicht die Tierzelle?", right: "Eine Zellwand", wrong: ["Einen Zellkern", "Chloroplasten"], why: "Beide haben eine feste Wand." },
					{ q: "Wozu dient manchen Bakterien eine Geißel?", right: "Zur Fortbewegung", wrong: ["Zur Fotosynthese", "Zum Speichern von Zellsaft"], why: "Sie dreht sich wie ein Propeller." },
				]),
				choicePool("vermehrung", "Zweiteilung: aus 1 werden 2", [
					{ q: "Wie vermehren sich Bakterien?", right: "Durch Zweiteilung", wrong: ["Durch Samen", "Durch Eier"], why: "Eine Zelle teilt sich in zwei." },
					{ q: "Welche Bedingungen fördern die Vermehrung von Bakterien?", right: "Wärme, Feuchtigkeit und Nahrung", wrong: ["Kälte und Trockenheit", "Salz und Säure in großen Mengen"], why: "Darum verderben Lebensmittel im Warmen schneller." },
					{ q: "Warum stellt man Lebensmittel in den Kühlschrank?", right: "Kälte verlangsamt die Vermehrung der Bakterien.", wrong: ["Kälte tötet alle Bakterien sofort.", "Bakterien mögen Kälte."], why: "Die Teilungen werden seltener." },
				], [
					{ q: "Warum wird aus wenigen Bakterien in kurzer Zeit eine riesige Zahl?", right: "Bei jeder Teilung verdoppelt sich die Anzahl.", wrong: ["Weil jedes Bakterium jedes Mal 100 neue bildet.", "Weil Bakterien nicht sterben."], why: "Verdoppeln führt schnell zu großen Zahlen." },
					{ q: "Warum soll man Speisen nicht stundenlang warm stehen lassen?", right: "Bakterien vermehren sich darin stark und können krank machen.", wrong: ["Weil das Essen kalt wird.", "Weil Bakterien Wärme nicht mögen."], why: "Wärme beschleunigt die Zweiteilung." },
					{ q: "Was zeigt der Vergleich der Zelltypen?", right: "Alle Lebewesen bestehen aus Zellen, die aber verschieden gebaut sind.", wrong: ["Bakterien sind keine Lebewesen.", "Alle Zellen sind gleich gebaut."], why: "Grundbausteine teilen alle, Besonderheiten nicht." },
				]),
			],
			done: "Du vergleichst Bakterien-, Pflanzen- und Tierzellen und erklärst die Zweiteilung.",
		},
		{
			id: "destruenten",
			title: "Mikroorganismen halten die Natur am Laufen",
			subtitle: "Erkläre Bedeutung und Vielfalt der Mikroorganismen, besonders als Destruenten.",
			section: "3.1",
			why: "Ohne Bakterien und Pilze würden Laub, tote Tiere und Abfälle liegen bleiben. Sie sorgen dafür, dass Stoffe wieder in den Kreislauf kommen.",
			text: [
				"<strong>Mikroorganismen</strong> sind Lebewesen, die so klein sind, dass man sie nur mit dem Mikroskop sieht: vor allem <strong>Bakterien</strong> und viele <strong>Pilze</strong> (z. B. Hefen und Schimmelpilze). Sie leben fast überall: im Boden, im Wasser, auf der Haut und im Darm.",
				"Viele von ihnen sind <strong>Destruenten</strong> (Zersetzer). Sie bauen tote Pflanzen und Tiere, Laub und Abfälle ab. Dabei entstehen Humus, Kohlenstoffdioxid, Wasser und Mineralstoffe, die Pflanzen wieder aufnehmen. So schließt sich der Kreislauf der Stoffe.",
				"Nur wenige Mikroorganismen machen krank. Viele sind nützlich: Darmbakterien helfen bei der Verdauung, Bakterien reinigen Abwasser im Klärwerk, andere stellen Lebensmittel und Medikamente her.",
			],
			example: "Ein Apfelrest auf dem Kompost ist nach einigen Wochen verschwunden: Bakterien und Pilze haben ihn zersetzt. In einem keimfreien, luftdicht verschlossenen Glas hält er viel länger, weil keine Zersetzer an ihn herankommen.",
			rule: "Bakterien und Pilze zersetzen als Destruenten tote Stoffe zu Mineralstoffen, die Pflanzen wieder nutzen. Die meisten Mikroorganismen sind nützlich.",
			formulas: [
				{ name: "Destruenten", html: "tote Stoffe → Humus, Mineralstoffe, Kohlenstoffdioxid, Wasser", quantities: "Bakterien und Pilze" },
				{ name: "Stoffkreislauf", html: "Pflanzen → Tiere → Destruenten → Mineralstoffe → Pflanzen", quantities: "nichts geht verloren" },
			],
			quiz: { q: "Was machen Destruenten?", right: "Sie zersetzen tote Pflanzen und Tiere.", wrong: ["Sie stellen Zucker durch Fotosynthese her.", "Sie fressen nur lebende Tiere."], why: "Sie führen die Stoffe in den Kreislauf zurück." },
			lab: decomposersLab,
			exercises: [
				choicePool("rolle", "Zersetzer schließen den Kreislauf.", [
					{ q: "Welche Lebewesen sind typische Destruenten?", right: "Bakterien und Pilze", wrong: ["Rehe und Hasen", "Bäume und Gräser"], why: "Sie bauen tote Stoffe ab." },
					{ q: "Was entsteht beim Zersetzen von Laub?", right: "Humus und Mineralstoffe", wrong: ["Neues Laub", "Plastik"], why: "Pflanzen nehmen die Mineralstoffe wieder auf." },
					{ q: "Was würde ohne Destruenten passieren?", right: "Tote Pflanzen und Tiere würden sich anhäufen.", wrong: ["Pflanzen würden schneller wachsen.", "Nichts würde sich ändern."], why: "Die Stoffe kämen nicht in den Kreislauf zurück." },
				], [
					{ q: "Warum braucht ein Wald Pilze und Bakterien im Boden?", right: "Sie machen aus Laub Mineralstoffe, die die Bäume wieder aufnehmen.", wrong: ["Weil sie die Bäume fressen.", "Weil sie Sauerstoff herstellen."], why: "Ohne sie würde der Boden verarmen." },
					{ q: "Warum verrottet Laub im Winter langsamer?", right: "Bei Kälte arbeiten die Zersetzer langsamer.", wrong: ["Weil Laub im Winter nicht tot ist.", "Weil Zersetzer Kälte brauchen."], why: "Wärme beschleunigt ihren Stoffwechsel." },
					{ q: "Was zeigt der Vergleich zwischen Kompost und keimfreier Dose?", right: "Ohne Mikroorganismen findet keine Zersetzung statt.", wrong: ["Dass Luft allein den Apfel zersetzt.", "Dass Äpfel von selbst verschwinden."], why: "Erst die Zersetzer bauen den Apfel ab." },
				]),
				{
					id: "zersetzung",
					make: (rng, level) => {
						if (level === 1) {
							const weeks = rng.pick([1, 2, 3]);
							const left = 100 * 0.75 ** weeks;
							return numberTask(level, {
								prompt: `Im Modell bauen Zersetzer jede Woche ein Viertel des noch vorhandenen Apfelrests ab. Wie viel Prozent sind nach ${weeks} Woche${weeks > 1 ? "n" : ""} noch übrig?`,
								given: ["Anfang: 100 %", `${weeks} Woche${weeks > 1 ? "n" : ""}`],
								hint: "Jede Woche bleiben drei Viertel übrig: · 0,75",
								answer: left,
								unit: "%",
								digits: 1,
								steps: ["Jede Woche bleiben 75 % des Rests.", `100 % · 0,75${weeks > 1 ? " hoch " + weeks : ""}`, `<strong>${fmt(left, 1)} %</strong>`],
								slips: [{ value: 100 - 25 * weeks, hint: "Es wird ein Viertel des jeweils noch vorhandenen Rests abgebaut, nicht jedes Mal 25 % vom Anfang." }],
							});
						}
						const mass = rng.pick([80, 120, 200]);
						const share = rng.pick([0.4, 0.6, 0.75]);
						return numberTask(level, {
							prompt: `Ein Komposthaufen enthält ${mass} kg Grünabfall. Nach einem Jahr sind ${fmt(share * 100, 0)} % davon zu Humus, Wasser und Gasen abgebaut. Wie viele kg Abfall wurden zersetzt?`,
							given: [`${mass} kg`, `${fmt(share * 100, 0)} % abgebaut`],
							hint: "",
							answer: mass * share,
							unit: "kg",
							digits: 0,
							steps: [`${fmt(share * 100, 0)} % von ${mass} kg`, `${mass} kg · ${fmt(share, 2)}`, `<strong>${fmt(mass * share, 0)} kg</strong>`],
						});
					},
				},
				choicePool("vielfalt", "Die meisten Mikroorganismen nützen.", [
					{ q: "Welche Aussage ist richtig?", right: "Die meisten Mikroorganismen sind harmlos oder nützlich.", wrong: ["Alle Mikroorganismen machen krank.", "Mikroorganismen gibt es nur im Krankenhaus."], why: "Krankheitserreger sind die Ausnahme." },
					{ q: "Wo helfen dir Bakterien jeden Tag?", right: "Im Darm bei der Verdauung", wrong: ["In den Knochen beim Wachsen", "In den Augen beim Sehen"], why: "Darmbakterien zerlegen Nahrungsbestandteile." },
					{ q: "Wozu nutzt ein Klärwerk Bakterien?", right: "Sie bauen Schmutzstoffe im Abwasser ab.", wrong: ["Sie färben das Wasser.", "Sie erhitzen das Wasser."], why: "Sie zersetzen gelöste Stoffe." },
				], [
					{ q: "Warum ist ein Antibiotikum für die Darmflora ein Problem?", right: "Es tötet auch nützliche Darmbakterien ab.", wrong: ["Weil es Viren vermehrt.", "Weil Darmbakterien schädlich sind."], why: "Antibiotika unterscheiden nicht zwischen nützlich und schädlich." },
					{ q: "Welche Mikroorganismen werden zur Herstellung von Medikamenten genutzt?", right: "Schimmelpilze liefern zum Beispiel Penicillin.", wrong: ["Keine, Medikamente entstehen nur im Labor ohne Lebewesen.", "Nur Viren"], why: "Penicillin stammt ursprünglich aus einem Schimmelpilz." },
					{ q: "Warum sind Mikroorganismen für das Leben auf der Erde unverzichtbar?", right: "Ohne sie stünde der Kreislauf der Stoffe still.", wrong: ["Weil sie den Sauerstoff verbrauchen.", "Weil sie Krankheiten verbreiten."], why: "Sie recyceln die Bausteine des Lebens." },
				]),
			],
			done: "Du erklärst die Bedeutung der Mikroorganismen als Destruenten und ihre Vielfalt.",
		},
		{
			id: "lebensmittel-mikroben",
			title: "Bakterien und Pilze machen Lebensmittel",
			subtitle: "Erläutere den Einsatz von Mikroorganismen bei der Herstellung von Lebensmitteln.",
			section: "3.1",
			why: "Joghurt, Sauerkraut, Brot und Käse gäbe es ohne Mikroorganismen nicht. Sie arbeiten für uns, wenn wir ihnen die richtigen Bedingungen geben.",
			text: [
				"Bei <strong>Joghurt</strong> wandeln <strong>Milchsäurebakterien</strong> den Milchzucker in <strong>Milchsäure</strong> um. Die Säure lässt das Milcheiweiß gerinnen: Die Milch wird dick und säuerlich. Am besten arbeiten die Bakterien bei etwa 40 bis 45 °C.",
				"Auch <strong>Sauerkraut</strong> entsteht durch Milchsäuregärung: Gehobelter Weißkohl wird mit Salz in ein Gefäß gepresst; Milchsäurebakterien säuern ihn bei Raumtemperatur über einige Wochen. Die Säure macht ihn lange haltbar.",
				"Für <strong>Brot</strong> nutzt man <strong>Hefepilze</strong>: Bei der alkoholischen Gärung bilden sie aus Zucker Kohlenstoffdioxid (und etwas Alkohol, der beim Backen verdampft). Das Gas lockert den Teig. Schimmelpilze und Bakterien reifen außerdem viele Käsesorten.",
			],
			example: "Lena verrührt einen Liter Milch mit einem Löffel Naturjoghurt und hält ihn sieben Stunden bei 42 °C warm. Der pH-Wert sinkt von etwa 6,6 auf etwa 4,5, die Milch ist fest. Ohne den Löffel Joghurt oder bei 60 °C wäre sie flüssig geblieben.",
			rule: "Milchsäurebakterien machen aus Milchzucker Milchsäure (Joghurt, Sauerkraut). Hefepilze bilden Kohlenstoffdioxid, das Brotteig lockert. Sie brauchen passende Temperatur und Zeit.",
			formulas: [
				{ name: "Milchsäuregärung", html: "Milchzucker → Milchsäure", quantities: "Joghurt (etwa 40 bis 45 °C), Sauerkraut" },
				{ name: "Alkoholische Gärung", html: "Zucker → Kohlenstoffdioxid + Alkohol", quantities: "Hefe lockert den Brotteig" },
			],
			quiz: { q: "Warum wird Milch bei der Joghurtherstellung dick?", right: "Milchsäure lässt das Milcheiweiß gerinnen.", wrong: ["Weil Wasser verdunstet.", "Weil man Mehl zugibt."], why: "Die Bakterien säuern die Milch." },
			lab: fermentLab,
			exercises: [
				choicePool("welche", "Milchsäurebakterien oder Hefe?", [
					{ q: "Welche Mikroorganismen machen Joghurt?", right: "Milchsäurebakterien", wrong: ["Hefepilze", "Schimmelpilze"], why: "Sie bilden Milchsäure." },
					{ q: "Was lockert einen Hefeteig?", right: "Kohlenstoffdioxid, das die Hefe bildet", wrong: ["Milchsäure", "Sauerstoff aus der Luft"], why: "Die Gasblasen lassen den Teig aufgehen." },
					{ q: "Was macht Sauerkraut haltbar?", right: "Die Milchsäure", wrong: ["Die Kälte im Keller", "Der Zucker"], why: "In saurer Umgebung verderben Lebensmittel langsamer." },
				], [
					{ q: "Warum geht ein Hefeteig im Kühlschrank kaum auf?", right: "Bei Kälte arbeiten die Hefepilze sehr langsam.", wrong: ["Weil Hefe im Kühlschrank Milchsäure bildet.", "Weil Kälte den Zucker zerstört."], why: "Mikroorganismen brauchen Wärme." },
					{ q: "Warum gibt man einen Löffel fertigen Joghurt zur Milch?", right: "Er enthält die lebenden Milchsäurebakterien.", wrong: ["Für den Geschmack allein", "Damit die Milch kälter wird"], why: "Die Bakterien vermehren sich in der Milch." },
					{ q: "Wohin verschwindet der Alkohol aus dem Brotteig?", right: "Er verdampft beim Backen.", wrong: ["Er bleibt im Brot.", "Er wird zu Milchsäure."], why: "Die Hitze treibt ihn aus." },
				]),
				{
					id: "joghurt",
					make: (rng, level) => {
						if (level === 1) {
							const start = rng.pick([6.6, 6.5, 6.7]);
							const end = rng.pick([4.4, 4.5, 4.6]);
							return numberTask(level, {
								prompt: `Milch hat zu Beginn einen pH-Wert von ${fmt(start, 1)}, fertiger Joghurt von ${fmt(end, 1)}. Um wie viel ist der pH-Wert gesunken?`,
								given: [`Anfang: pH ${fmt(start, 1)}`, `Ende: pH ${fmt(end, 1)}`],
								hint: "Unterschied = Anfang − Ende",
								answer: start - end,
								unit: "",
								digits: 1,
								label: "Unterschied",
								steps: ["Bilde die Differenz.", `${fmt(start, 1)} − ${fmt(end, 1)}`, `<strong>${fmt(start - end, 1)}</strong>`],
							});
						}
						const litres = rng.pick([1, 2, 3]);
						const spoons = rng.pick([1, 2]);
						return numberTask(level, {
							prompt: `Auf einen Liter Milch kommen ${spoons} Esslöffel Naturjoghurt mit lebenden Kulturen. Wie viele Esslöffel brauchst du für ${litres + 1} Liter?`,
							given: [`${spoons} EL pro Liter`, `${litres + 1} Liter`],
							hint: "",
							answer: spoons * (litres + 1),
							unit: "",
							digits: 0,
							label: "Esslöffel",
							steps: ["Die Menge ist proportional zur Milchmenge.", `${spoons} · ${litres + 1}`, `<strong>${spoons * (litres + 1)} Esslöffel</strong>`],
						});
					},
				},
				choicePool("bedingungen", "Temperatur und Zeit entscheiden.", [
					{ q: "Bei welcher Temperatur arbeiten Joghurtbakterien am besten?", right: "Bei etwa 40 bis 45 °C", wrong: ["Bei etwa 5 °C", "Bei etwa 80 °C"], why: "Zu kalt arbeiten sie langsam, zu heiß sterben sie." },
					{ q: "Was passiert mit Joghurtbakterien bei 60 °C?", right: "Sie sterben ab.", wrong: ["Sie arbeiten doppelt so schnell.", "Nichts"], why: "Zu große Hitze tötet sie." },
					{ q: "Woran erkennst du, dass der Joghurt fertig ist?", right: "Er ist fest und säuerlich, der pH-Wert liegt bei etwa 4,5.", wrong: ["Er ist noch flüssig und süß.", "Er ist gelb geworden."], why: "Genug Milchsäure ist entstanden." },
				], [
					{ q: "Warum pasteurisiert man Milch vor der Joghurtherstellung?", right: "Damit unerwünschte Keime abgetötet sind und nur die Joghurtkulturen wachsen.", wrong: ["Damit die Milch süßer wird.", "Damit die Joghurtbakterien sterben."], why: "Die gewünschten Bakterien kommen erst danach dazu." },
					{ q: "Warum hält Sauerkraut monatelang, frischer Kohl nur Tage?", right: "Die Milchsäure hemmt Fäulnisbakterien.", wrong: ["Weil Sauerkraut keine Zellen mehr hat.", "Weil Sauerkraut kein Wasser enthält."], why: "Saure Umgebung konserviert." },
					{ q: "Was ist der Unterschied zwischen Gärung und Verderben?", right: "Bei der Gärung wirken gewünschte Mikroorganismen, beim Verderben unerwünschte.", wrong: ["Es gibt keinen Unterschied.", "Gärung passiert ohne Mikroorganismen."], why: "Man steuert, welche Mikroorganismen wachsen." },
				]),
			],
			done: "Du erläuterst, wie Mikroorganismen Joghurt, Sauerkraut und Brot herstellen.",
		},
	],
);
