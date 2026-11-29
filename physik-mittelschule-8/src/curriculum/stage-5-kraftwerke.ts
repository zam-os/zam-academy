import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import { EFFICIENCIES, LINE_VOLTAGES_KV, PLANTS, PLANT_PROFILES, lineCurrent, lineLossShare } from "../lab/physics";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const plantLab: LabDefinition = {
	kind: "power-plant",
	title: "Ein Rundgang durch drei Kraftwerke",
	intro: "Wähle ein Kraftwerk und gehe Station für Station weiter. Jede Station zeigt, welche Energieumwandlung dort passiert.",
	params: [select("plant", "Kraftwerk", PLANTS.map((p) => p.name)), slider("station", "Station", 0, 4, 0, "")],
	readouts: [
		{ key: "name", label: "Station", emphasis: true, compute: (v) => (v.station ? PLANTS[v.plant].stations[v.station - 1][0] : "Überblick") },
		{ key: "job", label: "Was passiert", compute: (v) => (v.station ? PLANTS[v.plant].stations[v.station - 1][1] : "Gehe die Stationen der Reihe nach durch.") },
	],
	goals: [
		goal("boiler", "Finde im Wärmekraftwerk die Station, an der chemische Energie zu Wärme wird.", (v) => v.plant === 0 && v.station === 1),
		goal("lake", "Finde im Wasserkraftwerk die Station, an der die Energie als Lageenergie gespeichert ist.", (v) => v.plant === 1 && v.station === 1),
		goal("generator", "Finde in der Windkraftanlage den Generator.", (v) => v.plant === 2 && v.station === 3),
	],
};

const efficiencyLab: LabDefinition = {
	kind: "efficiency",
	title: "Wie viel wird zu elektrischer Energie?",
	intro: "Wähle ein Kraftwerk und die zugeführte Energie. Das Pfeildiagramm zeigt den Anteil, der als elektrische Energie herauskommt, und die Abwärme. Die Wirkungsgrade sind gerundete Richtwerte.",
	params: [select("plant", "Kraftwerk", EFFICIENCIES.map((e) => e.name + " (etwa " + fmt(e.eta * 100, 0) + " %)")), slider("e", "zugeführte Energie", 100, 1000, 500, "MWh", 100)],
	readouts: [
		{ key: "eta", label: "Wirkungsgrad", unit: "%", digits: 0, emphasis: true, compute: (v) => EFFICIENCIES[v.plant].eta * 100 },
		{ key: "use", label: "elektrische Energie", unit: "MWh", digits: 0, compute: (v) => v.e * EFFICIENCIES[v.plant].eta },
		{ key: "waste", label: "Abwärme und Verluste", unit: "MWh", digits: 0, compute: (v) => v.e * (1 - EFFICIENCIES[v.plant].eta) },
	],
	goals: [
		goal("best", "Finde das Kraftwerk mit dem höchsten Wirkungsgrad.", (v) => v.plant === 2),
		goal("coal", "Führe dem Kohlekraftwerk 1000 MWh zu und lies ab: 400 MWh werden zu elektrischer Energie.", (v) => v.plant === 0 && v.e === 1000),
		goal("gas", "Stelle beim Gas-und-Dampf-Kraftwerk genau 200 MWh Abwärme ein.", (v) => v.plant === 1 && Math.abs(v.e * (1 - EFFICIENCIES[1].eta) - 200) < 1e-6),
	],
};

const compareLab: LabDefinition = {
	kind: "plant-compare",
	title: "Kraftwerke im Vergleich",
	intro: "Wähle ein Kraftwerk. Die Karte fasst Wirkungsgrad, Wirtschaftlichkeit und Umweltverträglichkeit zusammen. Aktuelle Zahlen zu Kosten und Anteilen recherchierst du in amtlichen Quellen.",
	params: [select("plant", "Kraftwerk", PLANT_PROFILES.map((p) => p.name))],
	readouts: [
		{ key: "eta", label: "Wirkungsgrad", compute: (v) => PLANT_PROFILES[v.plant].eta },
		{ key: "fuel", label: "Wirtschaftlichkeit", compute: (v) => PLANT_PROFILES[v.plant].fuel },
		{ key: "co2", label: "Umweltverträglichkeit", emphasis: true, compute: (v) => PLANT_PROFILES[v.plant].co2 },
		{ key: "control", label: "Verfügbarkeit", compute: (v) => PLANT_PROFILES[v.plant].control },
	],
	goals: [
		goal("clean", "Finde ein Kraftwerk, das steuerbar ist und im Betrieb kein CO₂ ausstößt.", (v) => !PLANT_PROFILES[v.plant].emits && !PLANT_PROFILES[v.plant].weather),
		goal("fast", "Finde ein Kraftwerk, das schnell steuerbar ist, aber CO₂ ausstößt.", (v) => v.plant === 1),
		goal("weather", "Finde ein Kraftwerk, dessen Leistung vom Wetter abhängt.", (v) => PLANT_PROFILES[v.plant].weather),
	],
};

const lineLab: LabDefinition = {
	kind: "transmission",
	title: "Strom auf die Reise schicken",
	intro: "Ein Kraftwerk schickt 10 MW über eine lange Leitung (Modell: 20 Ω). Wähle die Übertragungsspannung und vergleiche Stromstärke und Wärmeverlust.",
	params: [{ type: "choice", key: "kv", label: "Übertragungsspannung", value: 110, options: LINE_VOLTAGES_KV.map((kv) => ({ value: kv, label: kv + " kV" })) }],
	readouts: [
		{ key: "i", label: "Stromstärke in der Leitung", unit: "A", digits: 1, emphasis: true, compute: (v) => lineCurrent(v.kv) },
		{ key: "loss", label: "Wärmeverlust der Leitung", unit: "%", digits: 2, compute: (v) => 100 * lineLossShare(v.kv) },
		{ key: "lossKw", label: "Wärmeverlust", unit: "kW", digits: 1, compute: (v) => (lineLossShare(v.kv) * 10_000_000) / 1000 },
	],
	goals: [
		goal("small", "Bring den Wärmeverlust unter 1 %.", (v) => lineLossShare(v.kv) < 0.01),
		goal("thirty", "Senke die Stromstärke unter 30 A.", (v) => lineCurrent(v.kv) < 30),
		goal("half", "Zeige: Mit 20 kV ginge die Hälfte der Energie als Wärme verloren.", (v) => v.kv === 20),
	],
};

export const STAGE_KRAFTWERKE = makeStage(
	{
		id: "kraftwerke",
		stageNumber: 5,
		title: "Energieversorgung durch Kraftwerke",
		subtitle: "Energieketten, Wirkungsgrad und Hochspannung",
		icon: "🏭",
		accent: "#2463af",
		badgeTitle: "Netzexperte",
		lehrplanLabel: "NT8 · 2.4 Energieversorgung durch Kraftwerke",
	},
	[
		{
			id: "kraftwerke",
			title: "Wie Kraftwerke Strom erzeugen",
			subtitle: "Ordne Kraftwerkstypen Energieumwandlungsketten zu und benenne ihre Bestandteile.",
			section: "2.4",
			why: "Wenn du ein Gerät einsteckst, arbeitet irgendwo ein Kraftwerk. Fast alle funktionieren nach demselben Grundprinzip: Etwas dreht eine Turbine, die Turbine dreht einen Generator.",
			text: [
				"Im <strong>Wärmekraftwerk</strong> (Kohle, Gas, Müll oder Biomasse) verbrennt der Brennstoff im <strong>Kessel</strong>. Mit der Wärme wird Wasser zu heißem Dampf. Der Dampf strömt durch die <strong>Turbine</strong> und dreht sie. Die Turbine treibt den <strong>Generator</strong> an. Hinter der Turbine wird der Dampf im Kondensator wieder zu Wasser; die Abwärme gibt der <strong>Kühlturm</strong> an die Umgebung ab. Energiekette: chemische Energie → Wärmeenergie → Bewegungsenergie → elektrische Energie.",
				"Im <strong>Speicherwasserkraftwerk</strong> hat das Wasser im hochgelegenen <strong>Stausee</strong> Lageenergie. Es strömt durch das <strong>Druckrohr</strong> nach unten, dreht die Turbine und den Generator: Lageenergie → Bewegungsenergie → elektrische Energie. Ein <strong>Laufwasserkraftwerk</strong> nutzt das fließende Wasser eines Flusses.",
				"In der <strong>Windkraftanlage</strong> dreht der Wind die Rotorblätter, in der Gondel sitzt der Generator: Bewegungsenergie der Luft → elektrische Energie. In jedem Kraftwerk erhöht am Ende ein <strong>Transformator</strong> die Spannung für das Netz.",
			],
			example:
				"Ein Kohlekraftwerk: Kohle verbrennt im Kessel (chemische Energie → Wärme), der Dampf dreht die Turbine (Wärme → Bewegung), die Turbine dreht den Generator (Bewegung → elektrische Energie), der Kühlturm gibt Abwärme ab.",
			rule: "Fast jedes Kraftwerk dreht eine Turbine, die einen Generator antreibt. Wärmekraftwerk: chemische Energie → Wärme → Bewegung → elektrische Energie; Wasserkraftwerk: Lageenergie → Bewegung → elektrische Energie.",
			formulas: [
				{ name: "Wärmekraftwerk", html: "Kessel → Turbine → Generator → Transformator (Kühlturm für Abwärme)", quantities: "chemische Energie → Wärme → Bewegung → elektrische Energie" },
				{ name: "Wasserkraftwerk", html: "Stausee → Druckrohr → Turbine → Generator", quantities: "Lageenergie → Bewegung → elektrische Energie" },
			],
			quiz: { q: "Welches Bauteil haben Wärmekraftwerk, Wasserkraftwerk und Windkraftanlage gemeinsam?", right: "Den Generator", wrong: ["Den Kühlturm", "Den Stausee"], why: "In allen dreht sich ein Generator und erzeugt elektrische Energie durch Induktion." },
			lab: plantLab,
			exercises: [
				choicePool(
					"ketten",
					"Wärmekraftwerk: chemisch → Wärme → Bewegung → elektrisch",
					[
						{ q: "Welche Energiekette passt zum Speicherwasserkraftwerk?", right: "Lageenergie → Bewegungsenergie → elektrische Energie", wrong: ["chemische Energie → Wärme → elektrische Energie", "Strahlungsenergie → chemische Energie"], why: "Das Wasser im Stausee liegt hoch." },
						{ q: "Welche Energieform hat die Kohle?", right: "Chemische Energie", wrong: ["Lageenergie", "Elektrische Energie"], why: "Sie wird beim Verbrennen frei." },
						{ q: "Welche Energiekette passt zur Windkraftanlage?", right: "Bewegungsenergie der Luft → elektrische Energie", wrong: ["Lageenergie → Wärme", "chemische Energie → Bewegungsenergie"], why: "Der Wind dreht den Rotor." },
					],
					[
						{ q: "Ein Müllheizkraftwerk verbrennt Abfall. Zu welchem Typ gehört es?", right: "Zum Wärmekraftwerk", wrong: ["Zum Wasserkraftwerk", "Zur Windkraftanlage"], why: "Es erzeugt Dampf durch Verbrennung." },
						{ q: "In welcher Reihenfolge wird die Energie im Wärmekraftwerk umgewandelt?", right: "chemische Energie → Wärme → Bewegungsenergie → elektrische Energie", wrong: ["Wärme → chemische Energie → elektrische Energie → Bewegung", "elektrische Energie → Wärme → chemische Energie"], why: "Kessel, Turbine, Generator." },
						{ q: "Ein Laufwasserkraftwerk steht an einem Fluss. Woher kommt die Energie des Wassers?", right: "Das Wasser fließt bergab und hat Bewegungsenergie aus Lageenergie.", wrong: ["Das Wasser enthält Kohle.", "Das Wasser wird vorher erhitzt."], why: "Am Ende steckt die Sonne dahinter, die Wasser verdunsten lässt." },
					],
				),
				choicePool(
					"bauteile",
					"Kessel, Turbine, Generator, Kühlturm, Transformator",
					[
						{ q: "Was passiert im Kessel eines Wärmekraftwerks?", right: "Brennstoff verbrennt, Wasser wird zu Dampf.", wrong: ["Der Generator dreht sich.", "Die Spannung wird erhöht."], why: "Hier entsteht die Wärme." },
						{ q: "Was dreht den Generator im Wärmekraftwerk?", right: "Die Dampfturbine", wrong: ["Der Kühlturm", "Der Transformator"], why: "Der Dampf strömt durch die Turbine." },
						{ q: "Wozu dient der Kühlturm?", right: "Er gibt die Abwärme an die Umgebung ab.", wrong: ["Er erzeugt elektrische Energie.", "Er speichert Kohle."], why: "Der Dampf muss wieder zu Wasser werden." },
					],
					[
						{ q: "Warum steht am Ende jedes Kraftwerks ein Transformator?", right: "Er erhöht die Spannung für die Übertragung im Netz.", wrong: ["Er erzeugt die elektrische Energie.", "Er kühlt den Dampf."], why: "Hohe Spannung verringert die Verluste in den Leitungen." },
						{ q: "Was haben Dampfturbine und Wasserturbine gemeinsam?", right: "Ein strömender Stoff dreht ein Schaufelrad.", wrong: ["Beide verbrennen Kohle.", "Beide erzeugen Wärme."], why: "Dampf oder Wasser übertragen ihre Bewegungsenergie." },
						{ q: "Warum braucht ein Wasserkraftwerk keinen Kühlturm?", right: "Es arbeitet nicht mit Dampf und Verbrennung.", wrong: ["Weil Wasser nie warm wird.", "Weil es keinen Generator hat."], why: "Der Umweg über die Wärme fehlt." },
					],
				),
				choicePool(
					"prinzip",
					"Turbine dreht Generator, Generator nutzt Induktion.",
					[
						{ q: "Welches physikalische Prinzip nutzt der Generator im Kraftwerk?", right: "Die elektromagnetische Induktion", wrong: ["Die Verbrennung", "Die Lichtbrechung"], why: "Ein drehender Magnet induziert in Spulen eine Spannung." },
						{ q: "Was wird im Generator umgewandelt?", right: "Bewegungsenergie in elektrische Energie", wrong: ["Wärme in chemische Energie", "Licht in Lageenergie"], why: "Die Turbine treibt ihn an." },
						{ q: "Was erzeugen Kraftwerksgeneratoren?", right: "Wechselspannung", wrong: ["Gleichspannung", "Gar keine Spannung"], why: "Der Magnet dreht sich, die Feldrichtung wechselt." },
					],
					[
						{ q: "Welche Energieform nutzt eine Windkraftanlage letztlich, wenn man weit zurückdenkt?", right: "Strahlungsenergie der Sonne, die Luft ungleich erwärmt", wrong: ["Kernenergie aus dem Erdinneren", "Chemische Energie der Luft"], why: "Ungleich erwärmte Luft erzeugt Wind." },
						{ q: "Was ist bei Wind- und Wasserkraftwerken anders als beim Kohlekraftwerk?", right: "Es wird kein Brennstoff verbrannt.", wrong: ["Sie haben keinen Generator.", "Sie erzeugen Gleichspannung."], why: "Die Energie kommt aus Wind oder Wasser." },
						{ q: "Ein Pumpspeicherkraftwerk pumpt nachts Wasser hoch. Wozu?", right: "Um Energie als Lageenergie zu speichern und später wieder Strom zu erzeugen", wrong: ["Um das Wasser zu reinigen", "Um den Stausee zu kühlen"], why: "Es arbeitet wie ein großer Speicher." },
					],
				),
			],
			done: "Du ordnest Kraftwerken ihre Energieketten und Bauteile zu.",
		},
		{
			id: "wirkungsgrad",
			title: "Der Wirkungsgrad von Kraftwerken",
			subtitle: "Bewerte mit dem Wirkungsgrad, wie effizient ein Kraftwerk Energie umwandelt.",
			section: "2.4",
			why: "Ein Kohlekraftwerk verwandelt mehr als die Hälfte der Energie seines Brennstoffs in Abwärme. Der Wirkungsgrad macht sichtbar, wie viel wirklich als Strom ankommt.",
			text: [
				"Der <strong>Wirkungsgrad</strong> η (sprich: eta) gibt an, welcher Anteil der zugeführten Energie als nutzbare Energie herauskommt: <strong>η = genutzte Energie : zugeführte Energie</strong>. Man gibt ihn meist in Prozent an. Er ist immer kleiner als 100 %, weil bei jeder Umwandlung ein Teil der Energie entwertet wird.",
				"Gerundete Richtwerte: Ein <strong>Kohlekraftwerk</strong> erreicht etwa 40 %, ein <strong>Gas-und-Dampf-Kraftwerk</strong> etwa 60 %, ein <strong>Wasserkraftwerk</strong> etwa 90 %. Wärmekraftwerke haben einen kleineren Wirkungsgrad, weil viel Energie als Abwärme über Kühlturm und Abgase verloren geht.",
				"Die <strong>Effizienz</strong> lässt sich verbessern, zum Beispiel mit moderneren Turbinen oder mit <strong>Kraft-Wärme-Kopplung</strong>: Die Abwärme heizt über Fernwärme Wohnungen. Für die <strong>Wirtschaftlichkeit</strong> zählt auch, was Bau, Brennstoff und Betrieb kosten. Ein hoher Wirkungsgrad spart Brennstoff und damit Geld.",
			],
			example:
				"Einem Kohlekraftwerk werden 1000 MWh chemische Energie zugeführt. Es liefert 400 MWh elektrische Energie. η = 400 MWh : 1000 MWh = 0,4 = 40 %. Die übrigen 600 MWh gehen als Abwärme an die Umgebung.",
			rule: "Wirkungsgrad η = genutzte Energie : zugeführte Energie, angegeben in Prozent. Je größer η, desto weniger Energie wird entwertet.",
			formulas: [
				{ name: "Wirkungsgrad", html: "η = E<sub>nutz</sub> : E<sub>zu</sub>", quantities: "in Prozent; immer kleiner als 100 %" },
				{ name: "Richtwerte", html: "Kohle etwa 40 % · Gas und Dampf etwa 60 % · Wasser etwa 90 %", quantities: "gerundete Werte, je nach Anlage verschieden" },
			],
			quiz: { q: "Ein Kraftwerk hat den Wirkungsgrad 40 %. Was bedeutet das?", right: "40 % der zugeführten Energie werden zu elektrischer Energie.", wrong: ["40 % der Energie gehen verloren.", "Das Kraftwerk läuft nur 40 % der Zeit."], why: "Der Wirkungsgrad ist der genutzte Anteil." },
			lab: efficiencyLab,
			exercises: [
				{
					id: "eta",
					make: (rng, level) => {
						const e = rng.pick([200, 400, 500, 800, 1000]);
						const eta = rng.pick([0.35, 0.4, 0.45, 0.6, 0.9]);
						if (level === 1) {
							const used = e * eta;
							return numberTask(level, {
								prompt: `Einem Kraftwerk werden ${e} MWh zugeführt. Es liefert ${fmt(used, 0)} MWh elektrische Energie. Berechne den Wirkungsgrad in Prozent.`,
								given: [`E zu = ${e} MWh`, `E nutz = ${fmt(used, 0)} MWh`],
								hint: "η = E nutz : E zu · 100 %",
								answer: eta * 100,
								unit: "%",
								digits: 0,
								steps: ["Teile die genutzte durch die zugeführte Energie.", `${fmt(used, 0)} : ${e} = ${fmt(eta, 2)}`, `<strong>${fmt(eta * 100, 0)} %</strong>`],
								slips: [{ value: (e / used) * 100, hint: "Teile die genutzte Energie durch die zugeführte, nicht umgekehrt." }],
							});
						}
						return numberTask(level, {
							prompt: `Ein Kraftwerk hat einen Wirkungsgrad von ${fmt(eta * 100, 0)} %. Ihm werden ${e} MWh zugeführt. Wie viel Energie geht als Abwärme und Verlust verloren?`,
							given: [`η = ${fmt(eta * 100, 0)} %`, `E zu = ${e} MWh`],
							hint: "",
							answer: e * (1 - eta),
							unit: "MWh",
							digits: 0,
							steps: [`Genutzt: ${e} MWh · ${fmt(eta, 2)} = ${fmt(e * eta, 0)} MWh`, `${e} MWh − ${fmt(e * eta, 0)} MWh`, `<strong>${fmt(e * (1 - eta), 0)} MWh</strong>`],
							slips: [{ value: e * eta, hint: "Das ist die genutzte Energie. Gefragt ist der Rest." }],
						});
					},
				},
				{
					id: "bedarf",
					make: (rng, level) => {
						const eta = rng.pick([0.4, 0.5, 0.6, 0.8]);
						if (level === 1) {
							const e = rng.pick([100, 250, 500, 1000]);
							return numberTask(level, {
								prompt: `Ein Kraftwerk mit ${fmt(eta * 100, 0)} % Wirkungsgrad bekommt ${e} MWh zugeführt. Wie viel elektrische Energie liefert es?`,
								given: [`η = ${fmt(eta * 100, 0)} %`, `E zu = ${e} MWh`],
								hint: "E nutz = E zu · η",
								answer: e * eta,
								unit: "MWh",
								digits: 0,
								steps: [`${fmt(eta * 100, 0)} % = ${fmt(eta, 2)}`, `${e} MWh · ${fmt(eta, 2)}`, `<strong>${fmt(e * eta, 0)} MWh</strong>`],
							});
						}
						const out = rng.pick([200, 400, 600, 1200]);
						return numberTask(level, {
							prompt: `Ein Kraftwerk soll ${out} MWh elektrische Energie liefern. Sein Wirkungsgrad beträgt ${fmt(eta * 100, 0)} %. Wie viel Energie muss ihm zugeführt werden?`,
							given: [`E nutz = ${out} MWh`, `η = ${fmt(eta * 100, 0)} %`],
							hint: "",
							answer: out / eta,
							unit: "MWh",
							digits: 0,
							steps: ["Stelle um: E zu = E nutz : η", `${out} MWh : ${fmt(eta, 2)}`, `<strong>${fmt(out / eta, 0)} MWh</strong>`],
							slips: [{ value: out * eta, hint: "Zugeführt wird mehr, als herauskommt: Teile durch den Wirkungsgrad." }],
						});
					},
				},
				choicePool(
					"bewerten",
					"Hoher Wirkungsgrad: wenig Abwärme, weniger Brennstoff.",
					[
						{ q: "Welches Kraftwerk hat den höchsten Wirkungsgrad?", right: "Das Wasserkraftwerk", wrong: ["Das Kohlekraftwerk", "Das Gas-und-Dampf-Kraftwerk"], why: "Es wandelt ohne den Umweg über Wärme um." },
						{ q: "Warum kann ein Wirkungsgrad nie 100 % erreichen?", right: "Bei jeder Umwandlung wird ein Teil der Energie entwertet.", wrong: ["Weil Kraftwerke Energie vernichten.", "Weil das Messgerät ungenau ist."], why: "Es entsteht immer auch Wärme." },
						{ q: "Wo geht im Kohlekraftwerk die meiste Energie verloren?", right: "Als Abwärme über Kühlturm und Abgase", wrong: ["Im Generator als Licht", "Im Transformator als Schall"], why: "Der Dampf muss abgekühlt werden." },
					],
					[
						{ q: "Was bedeutet Kraft-Wärme-Kopplung?", right: "Die Abwärme wird zum Heizen genutzt, statt sie ungenutzt abzugeben.", wrong: ["Zwei Kraftwerke werden zusammengeschaltet.", "Der Generator wird gekühlt."], why: "So wird mehr der zugeführten Energie genutzt." },
						{ q: "Warum ist ein höherer Wirkungsgrad auch wirtschaftlich gut?", right: "Für die gleiche elektrische Energie braucht man weniger Brennstoff.", wrong: ["Weil das Kraftwerk dann kleiner aussieht.", "Weil Strom dann teurer verkauft werden kann."], why: "Brennstoff kostet Geld." },
						{ q: "Was gehört außer dem Wirkungsgrad zur Wirtschaftlichkeit eines Kraftwerks?", right: "Kosten für Bau, Brennstoff und Betrieb", wrong: ["Die Farbe des Kühlturms", "Die Zahl der Fenster"], why: "Alle Kosten zählen im Verhältnis zur erzeugten Energie." },
					],
				),
			],
			done: "Du berechnest Wirkungsgrade und bewertest damit Kraftwerke.",
		},
		{
			id: "kraftwerke-vergleichen",
			title: "Kraftwerke vergleichen",
			subtitle: "Vergleiche Kraftwerkstypen nach Wirkungsgrad, Wirtschaftlichkeit und Umweltverträglichkeit.",
			section: "2.4",
			tracks: ["M"],
			why: "Welche Kraftwerke ein Land baut, wird politisch diskutiert. Mit drei Kriterien kannst du die Argumente sachlich ordnen.",
			text: [
				"<strong>Wirkungsgrad:</strong> Wie viel der zugeführten Energie wird zu elektrischer Energie? Wasserkraftwerke liegen vorn, Kohlekraftwerke hinten.",
				"<strong>Wirtschaftlichkeit:</strong> Was kosten Bau, Brennstoff, Wartung und Rückbau im Verhältnis zur erzeugten Energie? Wind- und Wasserkraft brauchen keinen Brennstoff, sind aber teuer im Bau. Kohle- und Gaskraftwerke müssen ständig Brennstoff kaufen. Wichtig ist auch, ob ein Kraftwerk jederzeit steuerbar ist oder vom Wetter abhängt.",
				"<strong>Umweltverträglichkeit:</strong> Werden im Betrieb CO₂ und Schadstoffe ausgestoßen? Wie groß ist der Eingriff in die Landschaft, wie viel Lärm entsteht, welche Abfälle bleiben? Kein Kraftwerk ist in allen Punkten das beste. Aktuelle Zahlen zu Kosten und Anteilen recherchierst du in amtlichen Quellen, zum Beispiel beim Umweltbundesamt.",
			],
			example:
				"Speicherwasserkraftwerk und Kohlekraftwerk sind beide steuerbar. Das Wasserkraftwerk hat einen viel höheren Wirkungsgrad und stößt im Betrieb kein CO₂ aus, braucht aber einen großen Stausee in einem Tal. Das Kohlekraftwerk lässt sich fast überall bauen, stößt aber viel CO₂ aus.",
			rule: "Kraftwerke vergleicht man nach Wirkungsgrad, Wirtschaftlichkeit und Umweltverträglichkeit. Jedes Kraftwerk hat Vor- und Nachteile.",
			formulas: [
				{ name: "Drei Kriterien", html: "Wirkungsgrad · Wirtschaftlichkeit · Umweltverträglichkeit", quantities: "dazu: steuerbar oder wetterabhängig" },
				{ name: "Wirtschaftlichkeit", html: "Bau + Brennstoff + Betrieb im Verhältnis zur erzeugten Energie", quantities: "aktuelle Zahlen aus amtlichen Quellen" },
			],
			quiz: { q: "Welches Kraftwerk stößt im Betrieb kein CO₂ aus und ist trotzdem jederzeit steuerbar?", right: "Ein Speicherwasserkraftwerk", wrong: ["Ein Kohlekraftwerk", "Eine Windkraftanlage"], why: "Solange Wasser im Stausee ist, kann es Strom liefern, wenn er gebraucht wird." },
			lab: compareLab,
			exercises: [
				choicePool(
					"kriterien",
					"Wirkungsgrad, Wirtschaftlichkeit, Umweltverträglichkeit",
					[
						{ q: "Zu welchem Kriterium gehört der CO₂-Ausstoß?", right: "Umweltverträglichkeit", wrong: ["Wirkungsgrad", "Wirtschaftlichkeit"], why: "CO₂ verstärkt den Treibhauseffekt." },
						{ q: "Zu welchem Kriterium gehören die Brennstoffkosten?", right: "Wirtschaftlichkeit", wrong: ["Umweltverträglichkeit", "Wirkungsgrad"], why: "Es geht um Geld im Verhältnis zur erzeugten Energie." },
						{ q: "Welches Kraftwerk braucht keinen Brennstoff?", right: "Die Windkraftanlage", wrong: ["Das Kohlekraftwerk", "Das Gas-und-Dampf-Kraftwerk"], why: "Der Wind kostet nichts." },
					],
					[
						{ q: "Warum ist eine Windkraftanlage allein keine sichere Versorgung?", right: "Bei Windstille liefert sie keinen Strom.", wrong: ["Weil sie zu viel CO₂ ausstößt.", "Weil sie einen Stausee braucht."], why: "Sie ist wetterabhängig." },
						{ q: "Was spricht für ein Gas-und-Dampf-Kraftwerk im Vergleich zum Kohlekraftwerk?", right: "Höherer Wirkungsgrad und weniger CO₂-Ausstoß", wrong: ["Es braucht keinen Brennstoff.", "Es stößt gar kein CO₂ aus."], why: "Es verbrennt Erdgas effizienter." },
						{ q: "Was ist ein Nachteil eines großen Speicherwasserkraftwerks?", right: "Ein ganzes Tal wird geflutet; Lebensräume gehen verloren.", wrong: ["Es stößt viel CO₂ aus.", "Es hat einen sehr kleinen Wirkungsgrad."], why: "Umweltverträglichkeit umfasst auch den Eingriff in die Natur." },
					],
				),
				choicePool(
					"abwaegen",
					"Kein Kraftwerk ist in allen Punkten das beste.",
					[
						{ q: "Welche Aussage ist sachlich?", right: "Kohlekraftwerke stoßen im Betrieb mehr CO₂ aus als Gaskraftwerke.", wrong: ["Kohlekraftwerke sind hässlich.", "Windräder sind die schönsten Kraftwerke."], why: "Sie lässt sich mit Messwerten prüfen." },
						{ q: "Warum braucht ein Stromnetz auch steuerbare Kraftwerke?", right: "Damit auch bei Windstille und Dunkelheit genug Strom da ist", wrong: ["Weil steuerbare Kraftwerke billiger sind", "Weil nur sie Wechselspannung liefern"], why: "Verbrauch und Erzeugung müssen immer zusammenpassen." },
						{ q: "Wo findest du aktuelle Zahlen zu Kraftwerken?", right: "In amtlichen Quellen wie dem Umweltbundesamt", wrong: ["In Werbeprospekten", "In einem Gerücht aus dem Netz"], why: "Seriöse Quellen nennen geprüfte Daten." },
					],
					[
						{ q: "Eine Gemeinde will ein Kraftwerk bauen. Wie geht sie sachlich vor?", right: "Für jede Möglichkeit Wirkungsgrad, Kosten und Umweltfolgen vergleichen und dann entscheiden", wrong: ["Das Kraftwerk wählen, das am größten ist", "Das erste Angebot annehmen"], why: "So wird die Entscheidung begründet." },
						{ q: "Warum hat ein Wärmekraftwerk mit Kraft-Wärme-Kopplung eine bessere Energiebilanz?", right: "Seine Abwärme heizt Gebäude, die sonst eigene Heizungen bräuchten.", wrong: ["Weil es keinen Brennstoff braucht.", "Weil es mehr Strom aus nichts erzeugt."], why: "Mehr der zugeführten Energie wird genutzt." },
						{ q: "Zwei Argumente: „billiger Brennstoff“ und „hoher CO₂-Ausstoß“. Wie gehst du damit um?", right: "Beide gegeneinander abwägen, weil sie zu verschiedenen Kriterien gehören", wrong: ["Nur das erste zählen", "Beide ignorieren"], why: "Wirtschaftlichkeit und Umwelt stehen oft im Gegensatz." },
					],
				),
				choicePool(
					"steuerbar",
					"Steuerbar oder wetterabhängig?",
					[
						{ q: "Welches Kraftwerk ist wetterabhängig?", right: "Die Windkraftanlage", wrong: ["Das Kohlekraftwerk", "Das Gas-und-Dampf-Kraftwerk"], why: "Ohne Wind kein Strom." },
						{ q: "Welches Kraftwerk lässt sich besonders schnell hoch- und herunterfahren?", right: "Das Gas-und-Dampf-Kraftwerk", wrong: ["Das Kohlekraftwerk", "Die Windkraftanlage"], why: "Gaskraftwerke reagieren schnell." },
						{ q: "Was bedeutet „steuerbar“?", right: "Das Kraftwerk liefert Strom, wann er gebraucht wird.", wrong: ["Das Kraftwerk steht auf Rädern.", "Das Kraftwerk zahlt Steuern."], why: "Es ist nicht vom Wetter abhängig." },
					],
					[
						{ q: "Wie kann man wetterabhängige Kraftwerke besser nutzen?", right: "Mit Speichern wie Pumpspeicherkraftwerken oder Akkus", wrong: ["Indem man die Windräder abschaltet", "Indem man mehr Kohle verbrennt, wenn es windig ist"], why: "Speicher gleichen Erzeugung und Verbrauch aus." },
						{ q: "Warum läuft ein Kohlekraftwerk oft gleichmäßig durch?", right: "Es lässt sich nur langsam hoch- und herunterfahren.", wrong: ["Weil es keinen Brennstoff braucht.", "Weil es wetterabhängig ist."], why: "Große Kessel brauchen Zeit, um ihre Leistung zu ändern." },
						{ q: "Was ist sachlich ein Vorteil von Windkraft gegenüber Kohle?", right: "Kein Brennstoff und kein CO₂ im Betrieb", wrong: ["Sie liefert auch bei Windstille Strom.", "Sie hat keinen Generator."], why: "Das betrifft Wirtschaftlichkeit und Umwelt." },
					],
				),
			],
			done: "Du vergleichst Kraftwerke nach Wirkungsgrad, Wirtschaftlichkeit und Umweltverträglichkeit.",
		},
		{
			id: "hochspannung",
			title: "Warum Strom mit Hochspannung reist",
			subtitle: "Begründe die Übertragung elektrischer Energie mit Hochspannung und die Rolle der Umspannwerke.",
			section: "2.4",
			why: "Zwischen Kraftwerk und Steckdose liegen oft Hunderte Kilometer. Ohne Hochspannung käme ein großer Teil der Energie nie bei dir an.",
			text: [
				"Der Weg der elektrischen Energie: Der Generator im Kraftwerk liefert etwa 10 bis 27 kV. Ein <strong>Umspannwerk</strong> spannt auf 220 kV oder 380 kV hoch. Über <strong>Hochspannungsleitungen</strong> geht die Energie quer durchs Land. Weitere Umspannwerke spannen auf 110 kV und 20 kV herunter. Eine <strong>Trafostation</strong> im Wohngebiet liefert schließlich 230 V für die Steckdose.",
				"<strong>Begründung:</strong> Jede Leitung hat einen Widerstand und erwärmt sich, wenn Strom fließt. Je größer die Stromstärke, desto größer der Wärmeverlust. Nach P = U · I braucht man für dieselbe Leistung bei hoher Spannung nur eine kleine Stromstärke. Doppelte Spannung bedeutet halbe Stromstärke, und die Leitung erwärmt sich dann sogar nur noch ein Viertel so stark.",
				"Ohne Umspannwerke ginge es also nicht: Hochspannung ist für die Übertragung nötig, im Haushalt wäre sie lebensgefährlich. Halte dich deshalb von Hochspannungsleitungen fern; lass keine Drachen oder Drohnen in ihrer Nähe steigen.",
			],
			example:
				"Ein Kraftwerk schickt 10 MW über eine Leitung. Bei 110 kV fließen 10 000 000 W : 110 000 V ≈ 91 A. Bei 380 kV sind es nur etwa 26 A. Im Modell der App sinkt der Wärmeverlust der Leitung dadurch von etwa 1,7 % auf etwa 0,14 %.",
			rule: "Für die gleiche Leistung bedeutet hohe Spannung eine kleine Stromstärke und damit kleine Wärmeverluste in den Leitungen. Umspannwerke spannen hoch und wieder herunter.",
			formulas: [
				{ name: "Stromstärke in der Leitung", html: "I = P : U", quantities: "gleiche Leistung, höhere Spannung → kleinere Stromstärke" },
				{ name: "Spannungsebenen", html: "380 kV / 220 kV → 110 kV → 20 kV → 230 V", quantities: "Umspannwerke und Trafostationen" },
			],
			quiz: { q: "Warum wird elektrische Energie mit Hochspannung übertragen?", right: "Die Stromstärke ist dann klein und die Leitungen erwärmen sich weniger.", wrong: ["Weil Hochspannung mehr Energie erzeugt.", "Weil der Strom dann schneller ankommt."], why: "Kleine Stromstärke, kleine Wärmeverluste." },
			lab: lineLab,
			exercises: [
				{
					id: "strom",
					make: (rng, level) => {
						const mw = rng.pick([10, 20, 50, 100]);
						if (level === 1) {
							const kv = rng.pick([100, 200, 250, 400, 500]);
							const i = (mw * 1_000_000) / (kv * 1000);
							return numberTask(level, {
								prompt: `Eine Leitung überträgt ${mw} MW bei ${kv} kV. Wie groß ist die Stromstärke?`,
								given: [`P = ${mw} MW = ${fmt(mw * 1_000_000, 0)} W`, `U = ${kv} kV = ${fmt(kv * 1000, 0)} V`],
								hint: "I = P : U (in W und V)",
								answer: i,
								unit: "A",
								digits: 0,
								steps: ["Rechne in Watt und Volt um.", `${fmt(mw * 1_000_000, 0)} W : ${fmt(kv * 1000, 0)} V`, `<strong>${fmt(i, 0)} A</strong>`],
								slips: [{ value: mw / kv, hint: "Rechne MW in W und kV in V um, bevor du teilst." }],
							});
						}
						const low = rng.pick([10, 20]);
						const high = rng.pick([200, 400]);
						return numberTask(level, {
							prompt: `Dieselbe Leistung von ${mw} MW wird einmal mit ${low} kV und einmal mit ${high} kV übertragen. Wievielmal kleiner ist die Stromstärke bei ${high} kV?`,
							given: [`${low} kV`, `${high} kV`],
							hint: "",
							answer: high / low,
							unit: "",
							digits: 0,
							label: "Faktor",
							steps: ["Bei gleicher Leistung gilt: I = P : U. Die Stromstärke sinkt im gleichen Verhältnis, in dem die Spannung steigt.", `${high} kV : ${low} kV`, `<strong>${high / low}-mal kleiner</strong>`],
						});
					},
				},
				choicePool(
					"weg",
					"Kraftwerk → Umspannwerk (hoch) → Leitung → Umspannwerk (herunter) → Trafostation → Haus",
					[
						{ q: "Was passiert im Umspannwerk am Kraftwerk?", right: "Die Spannung wird hochgespannt.", wrong: ["Die Spannung wird heruntergespannt.", "Der Strom wird gespeichert."], why: "Für die Fernübertragung braucht man Hochspannung." },
						{ q: "Welche Spannung liefert die Steckdose im Haushalt?", right: "230 V", wrong: ["380 kV", "20 kV"], why: "Die Trafostation spannt auf 230 V herunter." },
						{ q: "Welches Gerät steckt in jedem Umspannwerk?", right: "Ein Transformator", wrong: ["Ein Generator", "Ein Elektromotor"], why: "Er spannt hoch oder herunter." },
					],
					[
						{ q: "In welcher Reihenfolge durchläuft die Energie die Spannungsebenen?", right: "Kraftwerk → 380 kV → 110 kV → 20 kV → 230 V", wrong: ["Kraftwerk → 230 V → 20 kV → 380 kV", "Kraftwerk → 20 kV → 230 V → 380 kV"], why: "Erst hochspannen, dann stufenweise herunter." },
						{ q: "Warum gibt es nicht nur eine Spannungsebene?", right: "Für weite Strecken lohnt sich Höchstspannung, für den Ort genügen kleinere Spannungen.", wrong: ["Weil jedes Kraftwerk eine eigene Spannung erfindet.", "Weil Hochspannung billiger ist als Kupfer."], why: "Jede Ebene passt zu ihrer Aufgabe." },
						{ q: "Warum steht die Trafostation nahe bei den Häusern?", right: "Erst kurz vor den Häusern wird auf die ungefährlichere Haushaltsspannung heruntergespannt.", wrong: ["Weil sie Strom erzeugt.", "Weil sie Wärme liefert."], why: "Mit 230 V wären lange Leitungen verlustreich." },
					],
				),
				choicePool(
					"begruenden",
					"Hohe Spannung → kleine Stromstärke → kleine Wärmeverluste",
					[
						{ q: "Warum erwärmen sich Leitungen?", right: "Sie haben einen Widerstand, durch den Strom fließt.", wrong: ["Weil die Sonne sie aufheizt.", "Weil Hochspannung Wärme erzeugt, auch ohne Strom."], why: "Strom durch einen Widerstand erzeugt Wärme." },
						{ q: "Was passiert mit der Stromstärke, wenn man bei gleicher Leistung die Spannung verdoppelt?", right: "Sie halbiert sich.", wrong: ["Sie verdoppelt sich.", "Sie bleibt gleich."], why: "P = U · I." },
						{ q: "Warum ist Hochspannung im Haushalt nicht erlaubt?", right: "Sie wäre lebensgefährlich.", wrong: ["Weil Geräte dann zu langsam laufen.", "Weil sie zu teuer wäre."], why: "Deshalb wird vorher heruntergespannt." },
					],
					[
						{ q: "Bei 20 kV ginge im Modell die Hälfte der Energie als Wärme verloren, bei 380 kV nur etwa 0,14 %. Was folgt daraus?", right: "Fernleitungen brauchen Hochspannung, sonst käme wenig Energie an.", wrong: ["20 kV ist besser, weil sie sicherer ist.", "Die Spannung spielt für die Verluste keine Rolle."], why: "Kleine Stromstärke senkt die Verluste stark." },
						{ q: "Was wäre eine andere, aber schlechtere Möglichkeit, die Verluste zu senken?", right: "Viel dickere Kupferleitungen; das wäre sehr teuer und schwer.", wrong: ["Die Leitungen schwarz anstreichen", "Die Masten höher bauen"], why: "Dicke Leitungen haben weniger Widerstand, kosten aber viel." },
						{ q: "Warum darf man unter Hochspannungsleitungen keinen Drachen steigen lassen?", right: "Über eine feuchte Schnur oder einen Lichtbogen kann Strom durch den Körper fließen.", wrong: ["Weil der Drache den Strom stiehlt.", "Weil das Magnetfeld den Drachen anzieht."], why: "Hochspannung kann auch über kleine Abstände überschlagen." },
					],
				),
			],
			done: "Du begründest mit P = U · I, warum Energie mit Hochspannung übertragen wird.",
		},
	],
);
