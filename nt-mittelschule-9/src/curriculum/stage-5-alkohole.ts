import { fmt } from "../exercises/format";
import {
	ALKANOL_BOILING,
	ALKANOL_NAMES,
	DRINKS,
	FOODS,
	SAMPLES,
	TESTS,
	alcoholEffect,
	alcoholGrams,
	alkanolFormula,
	alkanolWater,
	bloodAlcohol,
	bloodSugar,
	distillate,
	fermentAlcohol,
	testResult,
} from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const R_VALUES = [0.7, 0.6] as const;

const ethanolLab: LabDefinition = {
	kind: "ethanol",
	title: "Gärung und Destillation",
	intro: "Lass Hefe in Traubensaft arbeiten und destilliere dann den Wein. Die Werte sind Modellwerte.",
	params: [
		select("step", "Schritt", ["Gärung im Gärröhrchen", "Destillation des Weins"]),
		{ ...slider("days", "Gärdauer", 0, 14, 0, "Tage"), showIf: (v) => v.step === 0 },
		{ ...slider("t", "Temperatur der Gärung", 10, 50, 20, "°C", 5), showIf: (v) => v.step === 0 },
		{ ...slider("d", "Temperatur im Destillierkolben", 20, 110, 20, "°C", 2), showIf: (v) => v.step === 1 },
	],
	readouts: [
		{ key: "alc", label: "Alkoholgehalt im Gäransatz", unit: "% vol", digits: 1, emphasis: true, compute: (v) => fermentAlcohol(v.days, v.t) },
		{ key: "yeast", label: "Hefe", compute: (v) => (v.t > 40 ? "abgestorben: zu heiß" : fermentAlcohol(v.days, v.t) >= 14 ? "stellt die Arbeit ein: zu viel Alkohol" : v.t < 20 ? "arbeitet langsam: zu kalt" : "wandelt Zucker in Ethanol und Kohlenstoffdioxid um") },
		{ key: "dist", label: "Was verdampft", compute: (v) => (v.step === 1 ? distillate(v.d) : "–") },
	],
	goals: [
		goal("wine", "Gewinne durch Gärung mindestens 12 % vol Alkohol.", (v) => v.step === 0 && fermentAlcohol(v.days, v.t) >= 12),
		goal("hot", "Zeige: Über 40 °C entsteht auch nach einer Woche kein Alkohol.", (v) => v.step === 0 && v.t > 40 && v.days >= 7),
		goal("ethanol", "Destilliere so, dass vor allem Ethanol verdampft.", (v) => v.step === 1 && v.d >= 78 && v.d < 100),
	],
};

const bloodLab: LabDefinition = {
	kind: "blood-alcohol",
	title: "Alkohol im Blut",
	intro: "Wähle Getränk, Menge und Person. Das Modell (Widmark-Formel) schätzt den Blutalkohol in Promille. Echte Werte schwanken von Mensch zu Mensch; für Jugendliche ist jede Menge schädlich.",
	params: [
		select("drink", "Getränk", DRINKS.map((d) => d.name)),
		slider("n", "Anzahl", 0, 5, 0, ""),
		slider("m", "Körpermasse", 40, 100, 60, "kg", 5),
		select("r", "Person", ["männlich (Faktor 0,7)", "weiblich (Faktor 0,6)"]),
		slider("h", "Zeit seit dem Trinken", 0, 10, 0, "h"),
	],
	readouts: [
		{ key: "g", label: "Alkohol getrunken", unit: "g", digits: 1, compute: (v) => alcoholGrams(v.drink, v.n) },
		{ key: "bac", label: "Blutalkohol", unit: "‰", digits: 2, emphasis: true, compute: (v) => bloodAlcohol(alcoholGrams(v.drink, v.n), v.m, R_VALUES[v.r], v.h) },
		{ key: "effect", label: "Wirkung", compute: (v) => (v.n ? alcoholEffect(bloodAlcohol(alcoholGrams(v.drink, v.n), v.m, R_VALUES[v.r], v.h)) : "kein Alkohol getrunken") },
	],
	goals: [
		goal("two", "Zeige: Bei 50 kg Körpermasse bringen schon zwei Bier über 0,5 ‰.", (v) => v.drink === 0 && v.n === 2 && v.m === 50 && v.h === 0),
		goal("down", "Finde heraus, wie lange es dauert, bis ein Glas Wein abgebaut ist (0 ‰).", (v) => v.drink === 1 && v.n === 1 && v.h > 0 && bloodAlcohol(alcoholGrams(1, 1), v.m, R_VALUES[v.r], v.h) === 0 && bloodAlcohol(alcoholGrams(1, 1), v.m, R_VALUES[v.r], v.h - 1) > 0),
		goal("danger", "Zeige eine Menge, bei der Vergiftungsgefahr besteht (ab 2 ‰).", (v) => v.h === 0 && bloodAlcohol(alcoholGrams(v.drink, v.n), v.m, R_VALUES[v.r], 0) >= 2),
	],
};

const alkanolLab: LabDefinition = {
	kind: "alkanols",
	title: "Die homologe Reihe der Alkanole",
	intro: "Verlängere die Kohlenstoffkette eines Alkanols. Die Hydroxygruppe –OH bleibt am Kettenende.",
	params: [slider("n", "Kohlenstoffatome", 1, 6, 1, "")],
	readouts: [
		{ key: "name", label: "Name", emphasis: true, compute: (v) => ALKANOL_NAMES[v.n - 1] },
		{ key: "formula", label: "Summenformel", compute: (v) => alkanolFormula(v.n) },
		{ key: "boil", label: "Siedetemperatur", unit: "°C", digits: 0, compute: (v) => ALKANOL_BOILING[v.n - 1] },
		{ key: "water", label: "mit Wasser", compute: (v) => alkanolWater(v.n) },
	],
	goals: [
		goal("propanol", "Baue Propanol.", (v) => v.n === 3),
		goal("limit", "Finde das erste Alkanol, das sich nur begrenzt mit Wasser mischt.", (v) => v.n === 4),
		goal("ethanol", "Baue das Alkanol, das in Bier und Wein steckt.", (v) => v.n === 2),
	],
};

const carbLab: LabDefinition = {
	kind: "carbohydrates",
	title: "Nachweis von Stärke und Glucose",
	intro: "Gib einen Nachweis zu einer Probe. Iod-Kaliumiodid-Lösung färbt Stärke blauschwarz, ein Glucose-Teststreifen zeigt freie Glucose an.",
	params: [select("s", "Probe", SAMPLES.map((s) => s.name)), select("test", "Nachweis", TESTS)],
	readouts: [
		{ key: "result", label: "Beobachtung", emphasis: true, compute: (v) => testResult(v.s, v.test).text },
		{ key: "kind", label: "Art des Kohlenhydrats", compute: (v) => SAMPLES[v.s].kind || "–" },
		{ key: "units", label: "Bausteine", compute: (v) => SAMPLES[v.s].units || "–" },
	],
	goals: [
		goal("starch", "Weise Stärke in der Kartoffelstärke nach.", (v) => v.s === 3 && v.test === 0),
		goal("glucose", "Weise Glucose im Traubenzucker nach.", (v) => v.s === 1 && v.test === 1),
		goal("sucrose", "Zeige: Haushaltszucker gibt mit dem Glucose-Teststreifen keine Farbänderung.", (v) => v.s === 2 && v.test === 1),
	],
};

const sugarLab: LabDefinition = {
	kind: "blood-sugar",
	title: "Der Blutzucker nach dem Essen",
	intro: "Wähle ein Lebensmittel und verfolge den Blutzucker in den Stunden danach. Die Kurven sind Modellwerte für einen gesunden Menschen.",
	params: [select("food", "Gegessen", FOODS), slider("min", "Zeit nach dem Essen", 0, 180, 0, "min", 10)],
	readouts: [
		{ key: "sugar", label: "Blutzucker", unit: "mg/dl", digits: 0, emphasis: true, compute: (v) => bloodSugar(v.food, v.min) },
		{ key: "feel", label: "Wirkung", compute: (v) => {
			const s = bloodSugar(v.food, v.min);
			return s >= 130 ? "schneller Energieschub" : s < 85 ? "Blutzucker sinkt unter den Ausgangswert: Heißhunger möglich" : "gleichmäßige Versorgung";
		} },
	],
	goals: [
		goal("peak", "Finde die Spitze des Blutzuckers nach Traubenzucker.", (v) => v.food === 0 && v.min === 30),
		goal("dip", "Zeige, wann der Blutzucker nach Traubenzucker unter den Ausgangswert fällt.", (v) => v.food === 0 && bloodSugar(0, v.min) < 85),
		goal("steady", "Zeige: Zwei Stunden nach Vollkornbrot liegt der Blutzucker noch über dem Ausgangswert.", (v) => v.food === 2 && v.min >= 120 && bloodSugar(2, v.min) > 90),
	],
};

export const STAGE_ALKOHOLE = makeStage(
	{
		id: "alkohole-kohlenhydrate",
		stageNumber: 5,
		title: "Alkohole und Kohlenhydrate",
		subtitle: "Ethanol, Alkohol im Körper, Alkanole, Zucker und Stärke",
		icon: "🍞",
		accent: "#a21caf",
		badgeTitle: "Biomolekül-Kennerin und Biomolekül-Kenner",
		lehrplanLabel: "NT9 · 2.4 Biomoleküle: Alkohole und Kohlenhydrate",
	},
	[
		{
			id: "ethanol",
			title: "Ethanol: Gärung, Destillation, Eigenschaften",
			subtitle: "Erläutere die Gewinnung von Ethanol und beschreibe seine Eigenschaften.",
			section: "2.4",
			why: "Ethanol steckt in Bier, Desinfektionsmittel und Benzin. Hergestellt wird es seit Jahrtausenden von winzigen Pilzen.",
			text: [
				"Bei der <strong>alkoholischen Gärung</strong> wandeln Hefepilze Zucker ohne Sauerstoff in <strong>Ethanol</strong> und Kohlenstoffdioxid um: Glucose → Ethanol + Kohlenstoffdioxid. Hefe arbeitet am besten bei etwa 30 °C; über etwa 40 °C stirbt sie ab, und ab etwa 14 % vol Alkohol stellt sie die Arbeit ein. Kalkwasser im Gärröhrchen trübt sich: Nachweis von Kohlenstoffdioxid.",
				"Stärkere Getränke und reines Ethanol gewinnt man durch <strong>Destillation</strong>: Ethanol siedet schon bei 78 °C, Wasser erst bei 100 °C. Beim Erhitzen verdampft zuerst vor allem Ethanol, wird im Kühler wieder flüssig und aufgefangen.",
				"<strong>Eigenschaften</strong>: Ethanol (C₂H₅OH) ist farblos, riecht typisch, ist leicht entzündlich und brennt mit fast unsichtbarer Flamme. Es mischt sich mit Wasser und löst auch Fette. <strong>Verwendung</strong>: als Brennstoff (Brennspiritus) und Treibstoff (Beimischung im Benzin), als Lösungsmittel (Desinfektionsmittel, Parfüm) und als Genussmittel in Getränken.",
			],
			example: "Traubensaft mit Hefe gärt bei 30 °C. Im Modell steigt der Alkoholgehalt um 1,5 % vol pro Tag: Nach 8 Tagen sind es 1,5 · 8 = 12 % vol, ungefähr so viel wie in Wein. Destilliert man den Wein bei etwa 80 °C, tropft vor allem Ethanol aus dem Kühler.",
			rule: "Hefe wandelt Zucker ohne Sauerstoff in Ethanol und Kohlenstoffdioxid um (Gärung). Durch Destillation trennt man Ethanol (Siedetemperatur 78 °C) vom Wasser. Ethanol ist brennbar, mit Wasser mischbar und ein gutes Lösungsmittel.",
			formulas: [
				{ name: "Alkoholische Gärung", html: "Glucose → Ethanol + Kohlenstoffdioxid", quantities: "Hefe, ohne Sauerstoff, am besten um 30 °C" },
				{ name: "Ethanol", html: "C₂H₅OH · Siedetemperatur 78 °C", quantities: "farblos, brennbar, mit Wasser mischbar" },
			],
			quiz: { q: "Warum kann man Ethanol durch Destillation vom Wasser trennen?", right: "Ethanol siedet bei niedrigerer Temperatur als Wasser.", wrong: ["Ethanol ist schwerer als Wasser.", "Ethanol mischt sich nicht mit Wasser."], why: "78 °C gegenüber 100 °C: Ethanol verdampft zuerst." },
			lab: ethanolLab,
			exercises: [
				choicePool("gaerung", "Glucose → Ethanol + Kohlenstoffdioxid", [
					{ q: "Welche Lebewesen führen die alkoholische Gärung durch?", right: "Hefepilze", wrong: ["Grünpflanzen", "Viren"], why: "Hefe gewinnt so Energie ohne Sauerstoff." },
					{ q: "Welches Gas entsteht bei der Gärung?", right: "Kohlenstoffdioxid", wrong: ["Sauerstoff", "Methan"], why: "Es trübt Kalkwasser." },
					{ q: "Bei welcher Temperatur arbeitet Hefe am besten?", right: "bei etwa 30 °C", wrong: ["bei etwa 0 °C", "bei etwa 80 °C"], why: "Über 40 °C stirbt sie ab." },
				], [
					{ q: "Warum entstehen durch Gärung höchstens etwa 14 % vol Alkohol?", right: "Mehr Alkohol vergiftet die Hefe selbst.", wrong: ["Weil dann der Saft verdunstet", "Weil Hefe nur 14 Tage lebt"], why: "Für stärkere Getränke braucht man Destillation." },
					{ q: "Warum geht Hefeteig im warmen Raum auf?", right: "Die Hefe bildet Kohlenstoffdioxid, das den Teig lockert.", wrong: ["Weil Alkohol den Teig aufbläht", "Weil der Teig schmilzt"], why: "Das Gas bildet Blasen im Teig." },
					{ q: "Ein Gäransatz steht im Kühlschrank bei 5 °C. Was erwartest du?", right: "Die Gärung läuft kaum.", wrong: ["Sie läuft schneller.", "Die Hefe bildet Sauerstoff."], why: "Hefe arbeitet bei Kälte langsam." },
				]),
				{
					id: "gaerdauer",
					make: (rng, level) => {
						if (level === 1) {
							const days = rng.pick([4, 6, 8]);
							return numberTask(level, {
								prompt: `Im Modell steigt der Alkoholgehalt bei 30 °C um 1,5 % vol pro Tag. Wie viel % vol sind nach ${days} Tagen erreicht?`,
								given: ["1,5 % vol pro Tag", `${days} Tage`],
								hint: "Alkoholgehalt = Zunahme pro Tag · Tage",
								answer: 1.5 * days,
								unit: "% vol",
								digits: 0,
								steps: ["Zunahme pro Tag mal Tage.", `1,5 · ${days}`, `<strong>${fmt(1.5 * days, 0)} % vol</strong>`],
							});
						}
						const ml = rng.pick([200, 500, 750]);
						const vol = rng.pick([10, 12, 14]);
						return numberTask(level, {
							prompt: `Eine Flasche enthält ${ml} ml Wein mit ${vol} % vol. Wie viele Milliliter reines Ethanol stecken darin?`,
							given: [`${ml} ml`, `${vol} % vol`],
							hint: "",
							answer: (ml * vol) / 100,
							unit: "ml",
							digits: 0,
							steps: [`${vol} % von ${ml} ml`, `${ml} · ${vol} : 100`, `<strong>${fmt((ml * vol) / 100, 0)} ml</strong>`],
							slips: [{ value: ml * vol, hint: "Prozent heißt „von hundert“: Teile noch durch 100." }],
						});
					},
				},
				choicePool("eigenschaften", "brennbar · mischbar · löst Fette", [
					{ q: "Wofür nutzt man Ethanol als Lösungsmittel?", right: "In Desinfektionsmitteln und Parfüm", wrong: ["Als Kühlmittel im Kühlschrank", "Als Dünger"], why: "Ethanol löst Fette und viele Duftstoffe." },
					{ q: "Was bedeutet das Flammensymbol auf einer Flasche Brennspiritus?", right: "Der Inhalt ist entzündbar.", wrong: ["Der Inhalt ist giftig für Fische.", "Der Inhalt ist ätzend."], why: "Ethanol brennt leicht." },
					{ q: "Bei welcher Temperatur siedet Ethanol?", right: "78 °C", wrong: ["100 °C", "0 °C"], why: "Niedriger als Wasser." },
				], [
					{ q: "Warum ist eine Ethanolflamme gefährlich?", right: "Sie ist bei Tageslicht kaum zu sehen.", wrong: ["Sie ist besonders kalt.", "Sie erlischt nie."], why: "Man unterschätzt leicht, dass es brennt." },
					{ q: "Warum entfernt Ethanol Fettflecken, Wasser aber nicht?", right: "Ethanol löst Fette, Wasser nicht.", wrong: ["Weil Ethanol schwerer ist", "Weil Wasser zu kalt ist"], why: "Ethanol mischt sich mit Wasser und mit Fetten." },
					{ q: "Warum mischt man Ethanol dem Benzin bei?", right: "Es kann aus nachwachsenden Pflanzen hergestellt werden.", wrong: ["Weil es nicht brennt", "Weil es Erdöl enthält"], why: "So wird ein Teil des fossilen Treibstoffs ersetzt." },
				]),
			],
			done: "Du erklärst Gärung und Destillation und beschreibst die Eigenschaften von Ethanol.",
		},
		{
			id: "alkohol-koerper",
			title: "Alkohol und der Körper",
			subtitle: "Leite aus der Wirkung von Alkohol Regeln für einen verantwortungsvollen Umgang ab.",
			section: "2.4",
			why: "Alkohol ist ein Zellgift, auch wenn er überall angeboten wird. Wer seine Wirkung kennt, kann für sich entscheiden und weiß, wann Hilfe nötig ist.",
			text: [
				"Ethanol gelangt über Magen und Darm schnell ins <strong>Blut</strong> und damit ins Gehirn. Dort wirkt es als <strong>Nervengift</strong>: Erst lassen Aufmerksamkeit und Reaktion nach, dann enthemmt es, man überschätzt sich, Gleichgewicht und Sprache sind gestört. Ab etwa 2 ‰ droht eine <strong>Alkoholvergiftung</strong> mit Bewusstlosigkeit: Notruf 112, die Person in die stabile Seitenlage bringen und nicht allein lassen.",
				"Die <strong>Leber</strong> baut Alkohol ab, etwa 0,1 ‰ pro Stunde; schneller geht es nicht, auch nicht mit Kaffee oder kaltem Wasser. Wer regelmäßig trinkt, schädigt Leber, Gehirn und Herz und kann <strong>abhängig</strong> werden. Bei Jugendlichen ist das Gehirn noch in Entwicklung; sie vertragen Alkohol schlechter.",
				"Darum gibt es <strong>Regeln</strong>: Bier, Wein und Sekt erst ab 16, Schnaps und Alkopops erst ab 18 (Jugendschutzgesetz § 9). Wer in der Probezeit oder unter 21 ist, darf vor und beim Autofahren keinen Alkohol trinken (Straßenverkehrsgesetz § 24c); für alle anderen gilt am Steuer 0,5 ‰ als Grenze (§ 24a). Eigene Regeln helfen: Nein sagen dürfen, nicht mit Leuten fahren, die getrunken haben, und auf andere achten. Informationen und Selbsttests gibt es auf <a href=\"https://www.kenn-dein-limit.de/\" target=\"_blank\" rel=\"noopener\">kenn-dein-limit.de</a> und <a href=\"https://www.drugcom.de/\" target=\"_blank\" rel=\"noopener\">drugcom.de</a> des Bundesinstituts für Öffentliche Gesundheit.",
			],
			example: "Zwei Bier (je 0,5 l, 5 % vol) enthalten 2 · 500 ml · 0,05 · 0,8 g/ml = 40 g Alkohol. Bei einem Jungen mit 50 kg schätzt die Widmark-Formel 40 g : (50 kg · 0,7) ≈ 1,14 ‰. Bis der Alkohol abgebaut ist, vergehen rund 11 Stunden.",
			rule: "Alkohol ist ein Nervengift. Die Leber baut nur etwa 0,1 ‰ pro Stunde ab. Für Jugendliche gelten Altersgrenzen, für junge Fahrerinnen und Fahrer null Promille. Bei Bewusstlosigkeit: Notruf 112 und stabile Seitenlage.",
			formulas: [
				{ name: "Alkohol in Gramm", html: "m = V · Alkoholgehalt · 0,8 g/ml", quantities: "V Getränkemenge in ml, Alkoholgehalt als Dezimalzahl" },
				{ name: "Blutalkohol (Widmark, Schätzung)", html: "Promille = m : (Körpermasse · r)", quantities: "r ≈ 0,7 (männlich), 0,6 (weiblich); Abbau etwa 0,1 ‰ pro Stunde" },
			],
			quiz: { q: "Was hilft, um schneller nüchtern zu werden?", right: "Nichts: Die Leber baut nur etwa 0,1 ‰ pro Stunde ab.", wrong: ["Ein starker Kaffee", "Eine kalte Dusche"], why: "Nur die Zeit senkt den Blutalkohol." },
			lab: bloodLab,
			exercises: [
				{
					id: "alkoholmenge",
					make: (rng, level) => {
						if (level === 1) {
							const d = rng.int(0, 3);
							const n = rng.int(1, 3);
							const g = alcoholGrams(d, n);
							return numberTask(level, {
								prompt: `Wie viel Gramm Alkohol enthalten ${n} · ${DRINKS[d].name}?`,
								given: [`${n} Getränke zu ${DRINKS[d].ml} ml`, `${DRINKS[d].vol} % vol`, "1 ml Alkohol wiegt 0,8 g"],
								hint: "m = Anzahl · Menge in ml · Alkoholgehalt : 100 · 0,8",
								answer: g,
								unit: "g",
								digits: 1,
								steps: ["Erst die Milliliter Alkohol, dann mal 0,8.", `${n} · ${DRINKS[d].ml} · ${DRINKS[d].vol} : 100 · 0,8`, `<strong>${fmt(g, 1)} g</strong>`],
								slips: [{ value: (n * DRINKS[d].ml * DRINKS[d].vol) / 100, hint: "Das sind Milliliter; ein Milliliter Alkohol wiegt nur 0,8 g." }],
							});
						}
						const mass = rng.pick([50, 60, 70, 80]);
						const n = rng.pick([2, 3, 4]);
						const g = alcoholGrams(0, n);
						const p = bloodAlcohol(g, mass, 0.7, 0);
						return numberTask(level, {
							prompt: `Ein junger Mann (${mass} kg, r = 0,7) trinkt ${n} Bier (je 0,5 l, 5 % vol). Schätze seinen Blutalkohol in Promille direkt nach dem Trinken.`,
							given: [`${n} · 500 ml Bier, 5 % vol`, `${mass} kg`, "r = 0,7"],
							hint: "",
							answer: p,
							unit: "‰",
							digits: 2,
							tolerance: 0.03,
							steps: [`Alkohol: ${n} · 500 · 0,05 · 0,8 = ${fmt(g, 0)} g`, `${fmt(g, 0)} : (${mass} · 0,7)`, `<strong>≈ ${fmt(p, 2)} ‰</strong>`],
							slips: [{ value: g / mass, hint: "Teile durch Körpermasse mal r, nicht nur durch die Körpermasse." }],
						});
					},
				},
				{
					id: "abbau",
					make: (rng, level) => {
						if (level === 1) {
							const p = rng.pick([0.4, 0.6, 0.8, 1.2]);
							return numberTask(level, {
								prompt: `Jemand hat ${fmt(p, 1)} ‰ Alkohol im Blut. Die Leber baut etwa 0,1 ‰ pro Stunde ab. Nach wie vielen Stunden ist der Alkohol abgebaut?`,
								given: [`${fmt(p, 1)} ‰`, "Abbau 0,1 ‰ pro Stunde"],
								hint: "Zeit = Blutalkohol : Abbau pro Stunde",
								answer: p / 0.1,
								unit: "h",
								digits: 0,
								steps: ["Teile durch den Abbau pro Stunde.", `${fmt(p, 1)} : 0,1`, `<strong>${fmt(p / 0.1, 0)} h</strong>`],
							});
						}
						const p = rng.pick([0.8, 1.0, 1.4]);
						const h = rng.pick([3, 4, 5]);
						return numberTask(level, {
							prompt: `Um Mitternacht hat eine Person ${fmt(p, 1)} ‰. Wie viel Promille hat sie im Modell noch ${h} Stunden später, wenn sie morgens zur Schule oder Arbeit fahren will?`,
							given: [`${fmt(p, 1)} ‰ um 0 Uhr`, `${h} Stunden`],
							hint: "",
							answer: p - 0.1 * h,
							unit: "‰",
							digits: 1,
							steps: [`Abbau: ${h} · 0,1 ‰ = ${fmt(0.1 * h, 1)} ‰`, `${fmt(p, 1)} − ${fmt(0.1 * h, 1)}`, `<strong>${fmt(p - 0.1 * h, 1)} ‰</strong>: noch nicht fahrtauglich (Restalkohol).`],
						});
					},
				},
				choicePool("regeln", "Altersgrenzen, 0 ‰ für junge Fahrer, im Notfall 112", [
					{ q: "Ab welchem Alter dürfen Jugendliche nach dem Jugendschutzgesetz Schnaps kaufen?", right: "ab 18", wrong: ["ab 14", "ab 16"], why: "Bier, Wein und Sekt ab 16, Spirituosen ab 18." },
					{ q: "Welche Promillegrenze gilt für Fahranfänger in der Probezeit?", right: "0 ‰: kein Alkohol", wrong: ["0,5 ‰", "1,1 ‰"], why: "Das gilt auch für alle unter 21." },
					{ q: "Ein Freund ist nach Alkohol nicht mehr ansprechbar. Was tust du?", right: "Notruf 112, stabile Seitenlage, bei ihm bleiben", wrong: ["Ihn ausschlafen lassen und gehen", "Ihm Kaffee einflößen"], why: "Eine Alkoholvergiftung kann lebensgefährlich sein." },
				], [
					{ q: "Warum ist Alkohol für Jugendliche besonders schädlich?", right: "Ihr Gehirn ist noch in Entwicklung.", wrong: ["Weil sie mehr Leber haben", "Weil Alkohol für Erwachsene gesund ist"], why: "Auch die Gefahr einer Abhängigkeit ist größer." },
					{ q: "Warum fahren viele Unfälle unter Alkohol mit überhöhter Geschwindigkeit?", right: "Alkohol enthemmt und führt zu Selbstüberschätzung.", wrong: ["Weil Alkohol die Augen schärft", "Weil Alkohol Reaktionen beschleunigt"], why: "Gleichzeitig wird die Reaktion langsamer." },
					{ q: "Welche eigene Regel hilft auf einer Party am meisten?", right: "Nicht bei jemandem mitfahren, der getrunken hat.", wrong: ["So lange trinken wie die anderen", "Alkohol mit Energydrinks mischen"], why: "So schützt du dich, auch wenn du selbst nichts trinkst." },
				]),
			],
			done: "Du beschreibst die Wirkung von Alkohol und begründest Regeln für einen verantwortungsvollen Umgang.",
		},
		{
			id: "alkanole",
			title: "Die homologe Reihe der Alkanole",
			subtitle: "Erstelle Molekülmodelle von Alkoholen und schließe auf die homologe Reihe der Alkanole.",
			section: "2.4",
			tracks: ["M"],
			why: "Methanol und Ethanol sehen gleich aus und riechen ähnlich, aber schon wenig Methanol kann blind machen. Ihr Bau erklärt die Gemeinsamkeiten.",
			text: [
				"Ersetzt man in einem Alkan ein Wasserstoffatom durch eine <strong>Hydroxygruppe –OH</strong>, entsteht ein <strong>Alkanol</strong>. Der Name ist der des Alkans mit der Nachsilbe <strong>‑ol</strong>: Methan → Methanol, Ethan → Ethanol, Propan → Propanol.",
				"Die Alkanole bilden eine <strong>homologe Reihe</strong>: Jedes Glied hat eine CH₂-Gruppe mehr als das vorige. Die allgemeine Summenformel ist C<sub>n</sub>H<sub>2n+1</sub>OH. Methanol CH₃OH, Ethanol C₂H₅OH, Propanol C₃H₇OH, Butanol C₄H₉OH.",
				"Mit der Kettenlänge ändern sich die Eigenschaften: Die <strong>Siedetemperatur</strong> steigt. Die –OH-Gruppe macht kurze Alkanole <strong>mit Wasser mischbar</strong>; je länger der unpolare Kohlenwasserstoffrest, desto schlechter mischen sie sich. <strong>Methanol</strong> ist sehr giftig (Gefahrstoff: Totenkopf), schon kleine Mengen schädigen den Sehnerv.",
			],
			example: "Propanol hat 3 Kohlenstoffatome. Nach C<sub>n</sub>H<sub>2n+1</sub>OH: 2 · 3 + 1 = 7 Wasserstoffatome an der Kette, also C₃H₇OH, zusammen 8 Wasserstoffatome. Es siedet bei 97 °C und mischt sich mit Wasser.",
			rule: "Alkanole tragen eine Hydroxygruppe –OH, ihr Name endet auf ‑ol. Allgemeine Summenformel C<sub>n</sub>H<sub>2n+1</sub>OH. Mit der Kettenlänge steigt die Siedetemperatur, die Mischbarkeit mit Wasser nimmt ab.",
			formulas: [
				{ name: "Alkanole", html: "C<sub>n</sub>H<sub>2n+1</sub>OH", quantities: "n Anzahl der Kohlenstoffatome, Nachsilbe ‑ol" },
				{ name: "Hydroxygruppe", html: "–O–H", quantities: "macht kurze Alkanole mit Wasser mischbar" },
			],
			quiz: { q: "Welche Summenformel hat Butanol?", right: "C₄H₉OH", wrong: ["C₄H₁₀", "C₄H₈OH"], why: "n = 4: 2 · 4 + 1 = 9 Wasserstoffatome an der Kette." },
			lab: alkanolLab,
			exercises: [
				{
					id: "wasserstoff",
					make: (rng, level) => {
						const n = rng.int(3, 6);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Wie viele Wasserstoffatome hat ${ALKANOL_NAMES[n - 1]} insgesamt (n = ${n})?`,
								given: [`n = ${n}`, "C<sub>n</sub>H<sub>2n+1</sub>OH"],
								hint: "An der Kette 2 · n + 1, dazu das H der OH-Gruppe.",
								answer: 2 * n + 2,
								unit: "",
								digits: 0,
								label: "H-Atome",
								steps: [`Kette: 2 · ${n} + 1 = ${2 * n + 1}`, `${2 * n + 1} + 1 (OH-Gruppe)`, `<strong>${2 * n + 2}</strong>`],
								slips: [{ value: 2 * n + 1, hint: "Zähle auch das Wasserstoffatom der OH-Gruppe." }],
							});
						}
						return numberTask(level, {
							prompt: `Ein Alkanol hat ${2 * n + 2} Wasserstoffatome. Wie viele Kohlenstoffatome hat es?`,
							given: [`${2 * n + 2} H-Atome`],
							hint: "",
							answer: n,
							unit: "",
							digits: 0,
							label: "C-Atome",
							steps: ["Ein H sitzt an der OH-Gruppe, die Kette trägt 2n + 1.", `(${2 * n + 2} − 2) : 2`, `<strong>${n}</strong> (${ALKANOL_NAMES[n - 1]})`],
						});
					},
				},
				choicePool("namen", "Name des Alkans + ‑ol", [
					{ q: "Wie heißt das Alkanol mit drei Kohlenstoffatomen?", right: "Propanol", wrong: ["Propan", "Butanol"], why: "Propan + ‑ol." },
					{ q: "Woran erkennst du ein Alkanol?", right: "An der Hydroxygruppe –OH", wrong: ["An einer Doppelbindung", "An einem Metallatom"], why: "Sie gibt den Alkanolen ihre Eigenschaften." },
					{ q: "Was ist eine homologe Reihe?", right: "Stoffe, deren Moleküle sich jeweils um eine CH₂-Gruppe unterscheiden", wrong: ["Stoffe mit gleicher Siedetemperatur", "Stoffe aus einem Element"], why: "Wie bei den Alkanen." },
				], [
					{ q: "Warum ist Methanol in Getränken so gefährlich?", right: "Es ist sehr giftig und kann den Sehnerv schädigen.", wrong: ["Es macht Getränke sauer.", "Es ist nicht brennbar."], why: "Es sieht aus wie Ethanol, ist aber viel giftiger." },
					{ q: "Hexanol mischt sich kaum mit Wasser, Ethanol schon. Warum?", right: "Der lange Kohlenwasserstoffrest überwiegt die OH-Gruppe.", wrong: ["Hexanol hat keine OH-Gruppe.", "Hexanol ist ein Gas."], why: "Je länger die Kette, desto alkanähnlicher." },
					{ q: "Welche Siedetemperatur erwartest du für Pentanol im Vergleich zu Butanol (118 °C)?", right: "höher", wrong: ["niedriger", "gleich"], why: "Längere Kette, höhere Siedetemperatur: Pentanol siedet bei etwa 138 °C." },
				]),
				choicePool("vergleich", "Alkan, Alken, Alkanol", [
					{ q: "Was unterscheidet Ethanol von Ethan?", right: "Ethanol hat eine OH-Gruppe.", wrong: ["Ethanol hat eine Doppelbindung.", "Ethanol hat mehr Kohlenstoffatome."], why: "Ein H ist durch –OH ersetzt." },
					{ q: "Welcher Stoff mischt sich mit Wasser?", right: "Ethanol", wrong: ["Ethan", "Octan"], why: "Die OH-Gruppe macht es möglich." },
					{ q: "Welche Formel gehört zu Methanol?", right: "CH₃OH", wrong: ["CH₄", "C₂H₅OH"], why: "Ein Kohlenstoffatom mit OH-Gruppe." },
				], [
					{ q: "Warum siedet Ethanol (78 °C) viel höher als Ethan (−89 °C)?", right: "Die OH-Gruppen halten die Moleküle stärker zusammen.", wrong: ["Weil Ethanol leichter ist", "Weil Ethan mehr Atome hat"], why: "Darum ist Ethanol bei Raumtemperatur flüssig." },
					{ q: "Was haben alle Alkanole gemeinsam?", right: "Eine OH-Gruppe und die Nachsilbe ‑ol", wrong: ["Sie sind alle Gase.", "Sie sind alle ungiftig."], why: "Darum heißen sie Alkanole." },
					{ q: "Ein Molekül hat die Formel C₂H₄. Was ist es?", right: "Ein Alken (Ethen)", wrong: ["Ein Alkanol", "Ein Alkan"], why: "C<sub>n</sub>H<sub>2n</sub> ohne OH-Gruppe." },
				]),
			],
			done: "Du baust Alkanole, benennst sie und erklärst ihre homologe Reihe.",
		},
		{
			id: "kohlenhydrate",
			title: "Kohlenhydrate: Glucose als Baustein",
			subtitle: "Beschreibe den Aufbau von Kohlenhydraten und die Bedeutung der Glucose.",
			section: "2.4",
			why: "Brot, Nudeln, Obst und Süßigkeiten liefern Kohlenhydrate. Fast alle sind aus demselben kleinen Baustein gebaut.",
			text: [
				"Pflanzen bilden bei der Fotosynthese <strong>Glucose</strong> (Traubenzucker, C₆H₁₂O₆). Glucose ist der <strong>Grundbaustein</strong> der meisten Kohlenhydrate und der wichtigste Energielieferant unserer Zellen.",
				"<strong>Einfachzucker</strong> bestehen aus einem Baustein: Glucose, Fructose (Fruchtzucker). <strong>Zweifachzucker</strong> aus zwei: Haushaltszucker (Saccharose) aus Glucose und Fructose. <strong>Vielfachzucker</strong> aus Hunderten bis Tausenden Glucose-Bausteinen: <strong>Stärke</strong> als Speicher in Kartoffel und Getreide, Cellulose als Baustoff der Zellwände.",
				"<strong>Nachweise</strong>: Iod-Kaliumiodid-Lösung färbt Stärke blauschwarz. Ein Glucose-Teststreifen verfärbt sich, wenn freie Glucose vorliegt; Haushaltszucker zeigt er nicht an, weil die Glucose darin gebunden ist. Bei der Verdauung zerlegen Enzyme Stärke und Zweifachzucker wieder in Einfachzucker, die ins Blut gehen.",
			],
			example: "Ein Tropfen Iod-Kaliumiodid-Lösung auf eine Kartoffelscheibe färbt sie blauschwarz: Stärke. Ein Glucose-Teststreifen in Apfelsaft verfärbt sich: freie Glucose. In Wasser gelöster Haushaltszucker verändert den Teststreifen nicht.",
			rule: "Glucose ist der Grundbaustein der Kohlenhydrate: Einfachzucker (Glucose), Zweifachzucker (Haushaltszucker) und Vielfachzucker (Stärke, Cellulose). Iod-Kaliumiodid-Lösung weist Stärke nach, der Teststreifen Glucose.",
			formulas: [
				{ name: "Glucose", html: "C₆H₁₂O₆", quantities: "Traubenzucker, Einfachzucker" },
				{ name: "Kohlenhydrate", html: "Einfachzucker → Zweifachzucker → Vielfachzucker", quantities: "1 · 2 · viele Bausteine" },
				{ name: "Nachweise", html: "Stärke + Iod-Kaliumiodid → blauschwarz · Glucose → Teststreifen verfärbt sich", quantities: "" },
			],
			quiz: { q: "Woraus besteht Stärke?", right: "Aus vielen verknüpften Glucose-Bausteinen", wrong: ["Aus Fructose und Eiweiß", "Aus Ethanol"], why: "Stärke ist ein Vielfachzucker." },
			lab: carbLab,
			exercises: [
				choicePool("bausteine", "Einfach-, Zweifach-, Vielfachzucker", [
					{ q: "Zu welcher Gruppe gehört Haushaltszucker?", right: "Zweifachzucker", wrong: ["Einfachzucker", "Vielfachzucker"], why: "Er besteht aus Glucose und Fructose." },
					{ q: "Welcher Stoff ist ein Vielfachzucker?", right: "Stärke", wrong: ["Glucose", "Fructose"], why: "Viele Glucose-Bausteine sind verknüpft." },
					{ q: "Wo bilden Pflanzen Glucose?", right: "Bei der Fotosynthese in den Blättern", wrong: ["In den Wurzeln aus Erde", "Nur in Früchten aus Wasser"], why: "Aus Kohlenstoffdioxid und Wasser mit Lichtenergie." },
				], [
					{ q: "Warum schmeckt Brot nach langem Kauen süß?", right: "Ein Enzym im Speichel zerlegt Stärke in Zucker.", wrong: ["Weil Brot Zucker enthält, der erst spät schmeckt", "Weil der Speichel Zucker enthält"], why: "Die Verdauung der Stärke beginnt im Mund." },
					{ q: "Warum ist Glucose für den Körper so wichtig?", right: "Sie ist der wichtigste Energielieferant der Zellen.", wrong: ["Sie baut die Knochen auf.", "Sie ist ein Vitamin."], why: "Alle anderen Kohlenhydrate werden zu ihr abgebaut." },
					{ q: "Welche Aufgabe hat Cellulose in der Pflanze?", right: "Sie baut die Zellwände auf.", wrong: ["Sie speichert Energie in der Knolle.", "Sie leitet Strom."], why: "Auch sie besteht aus Glucose-Bausteinen." },
				]),
				choicePool("nachweis", "Iod → Stärke · Teststreifen → Glucose", [
					{ q: "Iod-Kaliumiodid-Lösung färbt eine Probe blauschwarz. Was enthält sie?", right: "Stärke", wrong: ["Glucose", "Ethanol"], why: "Das ist der Stärkenachweis." },
					{ q: "Womit weist du Glucose nach?", right: "Mit einem Glucose-Teststreifen", wrong: ["Mit Kalkwasser", "Mit Iod-Kaliumiodid-Lösung"], why: "Er reagiert auf freie Glucose." },
					{ q: "Welche Farbe hat Iod-Kaliumiodid-Lösung ohne Stärke?", right: "gelbbraun", wrong: ["blauschwarz", "grün"], why: "Blauschwarz zeigt Stärke an." },
				], [
					{ q: "Haushaltszucker zeigt mit dem Glucose-Teststreifen keine Verfärbung. Warum?", right: "Seine Glucose ist an Fructose gebunden, nicht frei.", wrong: ["Er enthält keinen Kohlenstoff.", "Der Teststreifen ist kaputt."], why: "Der Streifen erkennt nur freie Glucose." },
					{ q: "Ein Pudding färbt sich mit Iod-Kaliumiodid blauschwarz. Was folgt?", right: "Er enthält Stärke als Bindemittel.", wrong: ["Er enthält keinen Zucker.", "Er ist verdorben."], why: "Puddingpulver besteht vor allem aus Stärke." },
					{ q: "Wie zeigst du, dass Speichel Stärke abbaut?", right: "Stärkelösung mit Speichel warm stellen: Der Iodtest wird schwächer, der Glucose-Test positiv.", wrong: ["Speichel mit Kalkwasser mischen", "Stärke kochen und sofort testen"], why: "Ein Kontrollansatz ohne Speichel gehört dazu." },
				]),
				{
					id: "bausteinzahl",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.pick([6, 10, 12, 20]);
							return numberTask(level, {
								prompt: `Wie viele Kohlenstoffatome stecken in ${n} Glucosemolekülen (C₆H₁₂O₆)?`,
								given: [`${n} Moleküle`, "C₆H₁₂O₆"],
								hint: "Jedes Glucosemolekül hat 6 Kohlenstoffatome.",
								answer: 6 * n,
								unit: "",
								digits: 0,
								label: "C-Atome",
								steps: ["6 Kohlenstoffatome je Molekül.", `${n} · 6`, `<strong>${6 * n}</strong>`],
								slips: [{ value: 12 * n, hint: "12 ist die Zahl der Wasserstoffatome." }],
							});
						}
						const grams = rng.pick([50, 60, 75]);
						const share = rng.pick([10, 20]);
						return numberTask(level, {
							prompt: `Ein Riegel wiegt ${grams} g und enthält ${share} % Ballaststoffe sowie ${100 - share - 30} % Zucker. Wie viel Gramm Zucker sind das?`,
							given: [`${grams} g`, `${100 - share - 30} % Zucker`],
							hint: "",
							answer: (grams * (100 - share - 30)) / 100,
							unit: "g",
							digits: 1,
							steps: [`${100 - share - 30} % von ${grams} g`, `${grams} · ${100 - share - 30} : 100`, `<strong>${fmt((grams * (100 - share - 30)) / 100, 1)} g</strong>`],
							slips: [{ value: (grams * share) / 100, hint: "Gefragt ist der Zucker, nicht die Ballaststoffe." }],
						});
					},
				},
			],
			done: "Du beschreibst den Aufbau der Kohlenhydrate aus Glucose und weist Stärke und Glucose nach.",
		},
		{
			id: "zucker-ernaehrung",
			title: "Zucker und Stärke in der Ernährung",
			subtitle: "Erläutere die Bedeutung von Zucker und Stärke und leite Regeln für einen gesundheitsbewussten Umgang ab.",
			section: "2.4",
			why: "Ein Schokoriegel macht schnell munter und bald wieder müde. Vollkornbrot hält länger satt. Der Blutzucker erklärt warum.",
			text: [
				"Kohlenhydrate sind unsere wichtigste <strong>Energiequelle</strong>. Zucker (Einfach- und Zweifachzucker) gelangt sehr schnell ins Blut: Der <strong>Blutzucker</strong> steigt steil an. Das Hormon Insulin sorgt dafür, dass die Zellen die Glucose aufnehmen; danach kann der Blutzucker sogar unter den Ausgangswert sinken, und Heißhunger kommt auf.",
				"<strong>Stärke</strong>, besonders aus Vollkorn, wird erst langsam zu Glucose verdaut. Der Blutzucker steigt flacher und bleibt länger gleichmäßig; Ballaststoffe sättigen zusätzlich und fördern die Verdauung. Überschüssige Energie speichert der Körper als Fett. Zu viel Zucker begünstigt <strong>Übergewicht</strong>, <strong>Karies</strong> und auf Dauer Diabetes Typ 2.",
				"<strong>Regeln</strong>: Vollkornprodukte statt Weißmehl wählen, Wasser statt süßer Getränke trinken, Süßes als Genuss in kleinen Mengen und danach Zähne putzen, Zutatenlisten lesen (Zucker versteckt sich auch als Glucosesirup oder Dextrose). Die Deutsche Gesellschaft für Ernährung empfiehlt, höchstens 10 % der Energie aus freiem Zucker aufzunehmen: bei 2000 kcal am Tag etwa 50 g (<a href=\"https://www.dge.de/gesunde-ernaehrung/faq/lebensmittelbezogene-ernaehrungsempfehlungen-dge/\" target=\"_blank\" rel=\"noopener\">DGE: Fragen und Antworten</a>).",
			],
			example: "Nach Traubenzucker steigt der Blutzucker im Modell in 30 Minuten von 90 auf 150 mg/dl und fällt nach zwei Stunden unter 90. Nach Vollkornbrot steigt er nur auf etwa 112 mg/dl und liegt nach zwei Stunden noch knapp darüber: gleichmäßige Versorgung.",
			rule: "Zucker lässt den Blutzucker schnell steigen und fallen; Stärke aus Vollkorn liefert Energie langsam und gleichmäßig. Gesund: Vollkorn statt Weißmehl, Wasser statt Limo, Süßes in kleinen Mengen, Zähne putzen.",
			formulas: [
				{ name: "Energie aus Zucker", html: "1 g Zucker ≈ 4 kcal", quantities: "10 % von 2000 kcal = 200 kcal ≈ 50 g Zucker" },
				{ name: "Blutzucker", html: "Zucker → schneller Anstieg · Vollkorn-Stärke → langsamer Anstieg", quantities: "Insulin senkt den Blutzucker" },
			],
			quiz: { q: "Warum hält Vollkornbrot länger satt als Traubenzucker?", right: "Seine Stärke wird langsam zu Glucose abgebaut.", wrong: ["Weil es keine Kohlenhydrate enthält", "Weil es mehr Zucker enthält"], why: "Der Blutzucker steigt flach und bleibt länger gleichmäßig." },
			lab: sugarLab,
			exercises: [
				{
					id: "zuckerwuerfel",
					make: (rng, level) => {
						if (level === 1) {
							const ml = rng.pick([330, 500, 1000]);
							const per100 = rng.pick([8, 10, 11]);
							return numberTask(level, {
								prompt: `Eine Limonade enthält ${per100} g Zucker pro 100 ml. Wie viel Zucker steckt in ${ml} ml?`,
								given: [`${per100} g pro 100 ml`, `${ml} ml`],
								hint: "Zucker = Menge : 100 · Zucker pro 100 ml",
								answer: (ml / 100) * per100,
								unit: "g",
								digits: 1,
								steps: [`${ml} ml sind ${fmt(ml / 100, 1)}-mal 100 ml.`, `${fmt(ml / 100, 1)} · ${per100} g`, `<strong>${fmt((ml / 100) * per100, 1)} g</strong>`],
								slips: [{ value: per100, hint: "Das ist nur der Zucker in 100 ml." }],
							});
						}
						const kcal = rng.pick([1800, 2000, 2400]);
						return numberTask(level, {
							prompt: `Jemand braucht ${kcal} kcal am Tag. Höchstens 10 % davon sollen aus freiem Zucker kommen; 1 g Zucker liefert etwa 4 kcal. Wie viel Gramm Zucker sind das höchstens?`,
							given: [`${kcal} kcal`, "10 %", "1 g ≈ 4 kcal"],
							hint: "",
							answer: kcal / 10 / 4,
							unit: "g",
							digits: 0,
							steps: [`10 % von ${kcal} kcal = ${kcal / 10} kcal`, `${kcal / 10} : 4`, `<strong>${kcal / 40} g</strong>`],
							slips: [{ value: kcal / 10, hint: "Das sind Kilokalorien; teile noch durch 4 kcal pro Gramm." }],
						});
					},
				},
				choicePool("blutzucker", "Zucker: schnell rauf, schnell runter · Vollkorn: gleichmäßig", [
					{ q: "Welches Lebensmittel lässt den Blutzucker am schnellsten steigen?", right: "Traubenzucker", wrong: ["Vollkornbrot", "Haferflocken mit Milch"], why: "Glucose geht ohne Verdauung ins Blut." },
					{ q: "Welches Hormon senkt den Blutzucker?", right: "Insulin", wrong: ["Adrenalin", "Testosteron"], why: "Es hilft den Zellen, Glucose aufzunehmen." },
					{ q: "Was macht der Körper mit überschüssiger Energie aus der Nahrung?", right: "Er speichert sie als Fett.", wrong: ["Er scheidet sie sofort aus.", "Er wandelt sie in Knochen um."], why: "Darum begünstigt zu viel Zucker Übergewicht." },
				], [
					{ q: "Warum bekommt man nach einem Schokoriegel oft bald wieder Hunger?", right: "Der Blutzucker fällt nach dem schnellen Anstieg unter den Ausgangswert.", wrong: ["Weil Schokolade keine Energie hat", "Weil Zucker den Magen dehnt"], why: "Insulin holt die Glucose schnell aus dem Blut." },
					{ q: "Warum ist Vollkornbrot vor einer Prüfung günstiger als Süßigkeiten?", right: "Es liefert Energie gleichmäßig über längere Zeit.", wrong: ["Weil es mehr Zucker hat", "Weil es schneller verdaut wird"], why: "Kein Leistungstief durch Blutzuckerabfall." },
					{ q: "Was begünstigt zu viel Zucker auf Dauer?", right: "Karies, Übergewicht und Diabetes Typ 2", wrong: ["Bessere Zähne", "Stärkere Knochen"], why: "Darum gilt: Süßes nur in kleinen Mengen." },
				]),
				choicePool("ernaehrungsregeln", "Vollkorn, Wasser, Süßes in kleinen Mengen", [
					{ q: "Was trinkst du am besten gegen Durst?", right: "Wasser oder ungesüßten Tee", wrong: ["Limonade", "Energydrinks"], why: "Süße Getränke liefern viel versteckten Zucker." },
					{ q: "Unter welchem Namen versteckt sich Zucker in Zutatenlisten?", right: "Glucosesirup", wrong: ["Vollkornmehl", "Ballaststoffe"], why: "Auch Dextrose und Fruktose sind Zucker." },
					{ q: "Was hilft nach Süßem gegen Karies?", right: "Zähne putzen", wrong: ["Noch mehr Süßes", "Ein Glas Limonade"], why: "Bakterien im Mund verwerten den Zucker zu Säure." },
				], [
					{ q: "Ein Müsli wirbt mit „ohne Zuckerzusatz“, enthält aber Glucosesirup. Was folgt?", right: "Es enthält trotzdem zugesetzten Zucker in anderer Form.", wrong: ["Es ist zuckerfrei.", "Glucosesirup ist ein Ballaststoff."], why: "Zutatenlisten genau lesen." },
					{ q: "Welche Mahlzeit passt am besten zu den Regeln?", right: "Vollkornbrot mit Käse, Gemüse und Wasser", wrong: ["Weißbrot mit Nuss-Nougat-Creme und Cola", "Ein Schokoriegel und ein Energydrink"], why: "Langsame Kohlenhydrate, kein Zucker im Getränk." },
					{ q: "Warum sind Ballaststoffe wichtig, obwohl sie kaum Energie liefern?", right: "Sie sättigen und fördern die Verdauung.", wrong: ["Sie sind ein Ersatz für Wasser.", "Sie lassen den Blutzucker steigen."], why: "Vollkorn liefert viele davon." },
				]),
			],
			done: "Du erklärst die Wirkung von Zucker und Stärke und begründest Regeln für eine gesunde Ernährung.",
		},
	],
);
