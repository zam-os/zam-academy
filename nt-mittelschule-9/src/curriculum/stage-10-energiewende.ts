import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import { DEMAND, STEADY, WEATHERS, energyMix, solarPower, windPower } from "../lab/physics";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const mixLab: LabDefinition = {
	kind: "energy-mix",
	title: "Der Energiemix eines Modelllandes",
	intro: "Verteile die Deckung des Primärenergiebedarfs eines erfundenen Landes auf Energieträger. Was nicht von Kohle, Kernenergie und erneuerbaren Energien kommt, liefern Erdöl und Erdgas. Die CO₂-Zahl ist ein Vergleichswert im Modell.",
	params: [
		slider("coal", "Kohle", 0, 40, 25, "%", 5),
		slider("nuc", "Kernenergie", 0, 30, 10, "%", 5),
		slider("ren", "erneuerbare Energien", 0, 80, 15, "%", 5),
	],
	readouts: [
		{ key: "oil", label: "Erdöl und Erdgas", unit: "%", digits: 0, compute: (v) => energyMix(v.coal, v.nuc, v.ren).oilGas },
		{ key: "co2", label: "CO₂-Ausstoß (Vergleichswert)", digits: 0, emphasis: true, compute: (v) => energyMix(v.coal, v.nuc, v.ren).co2 },
		{ key: "valid", label: "Bilanz", compute: (v) => (energyMix(v.coal, v.nuc, v.ren).valid ? "Bedarf gedeckt" : "mehr als 100 %: verringere einen Anteil") },
	],
	goals: [
		goal("exit", "Steige aus Kernenergie und Kohle aus, wie es Deutschland beschlossen hat.", (v) => v.nuc === 0 && v.coal === 0 && energyMix(v.coal, v.nuc, v.ren).valid),
		goal("half", "Decke mindestens die Hälfte mit erneuerbaren Energien.", (v) => v.ren >= 50 && energyMix(v.coal, v.nuc, v.ren).valid),
		goal("climate", "Halbiere den CO₂-Ausstoß gegenüber dem Start (60) oder besser.", (v) => energyMix(v.coal, v.nuc, v.ren).valid && energyMix(v.coal, v.nuc, v.ren).co2 <= 30),
	],
};

const renewLab: LabDefinition = {
	kind: "renewables",
	title: "Strom für eine Kleinstadt",
	intro: "Wähle das Wetter und die Uhrzeit. Photovoltaik, Wind sowie Biomasse und Wasserkraft liefern zusammen Strom; die Stadt braucht 70 Einheiten (Modellwerte).",
	params: [select("w", "Wetter", WEATHERS), slider("h", "Uhrzeit", 0, 24, 6, "Uhr")],
	readouts: [
		{ key: "solar", label: "Photovoltaik", digits: 0, compute: (v) => solarPower(v.w, v.h) },
		{ key: "wind", label: "Windkraft", digits: 0, compute: (v) => windPower(v.w) },
		{ key: "steady", label: "Biomasse und Wasserkraft", digits: 0, compute: () => STEADY },
		{ key: "sum", label: "zusammen (Bedarf 70)", digits: 0, emphasis: true, compute: (v) => solarPower(v.w, v.h) + windPower(v.w) + STEADY },
		{ key: "gap", label: "Bilanz", compute: (v) => {
			const d = solarPower(v.w, v.h) + windPower(v.w) + STEADY - DEMAND;
			return d >= 0 ? `Überschuss ${d}: speichern oder abgeben` : `Lücke ${-d}: Speicher, Import oder Gaskraftwerk nötig`;
		} },
	],
	goals: [
		goal("noon", "Decke den Bedarf an einem sonnigen Sommertag mit Sonnenstrom.", (v) => v.w === 0 && solarPower(0, v.h) + windPower(0) + STEADY >= DEMAND),
		goal("night", "Zeige: In einer windigen Nacht reicht der Strom auch ohne Sonne.", (v) => v.w === 1 && solarPower(1, v.h) === 0 && windPower(1) + STEADY >= DEMAND),
		goal("winter", "Zeige die Lücke an einem trüben, windstillen Wintertag zur Mittagszeit.", (v) => v.w === 2 && v.h >= 11 && v.h <= 13),
	],
};

export const STAGE_ENERGIEWENDE = makeStage(
	{
		id: "energiewende",
		stageNumber: 10,
		title: "Energieversorgung im Wandel",
		subtitle: "Primärenergiebedarf und regenerative Energieträger",
		icon: "🌬️",
		accent: "#047857",
		badgeTitle: "Energiewende-Expertin und Energiewende-Experte",
		lehrplanLabel: "NT9 · 4.3 Energieversorgung im Wandel",
	},
	[
		{
			id: "primaerenergie",
			title: "Der Primärenergiebedarf und seine Deckung",
			subtitle: "Beschreibe, wie sich die Anteile der Energieträger verändern, um politische Entscheidungen nachzuvollziehen.",
			section: "4.3",
			why: "Woher kommt die Energie für Heizung, Auto und Handy? Die Antwort hat sich in den letzten Jahrzehnten stark verändert, und sie verändert sich weiter.",
			text: [
				"<strong>Primärenergie</strong> ist die Energie, die in den natürlichen Quellen steckt, bevor sie umgewandelt wird: in Erdöl, Erdgas, Kohle, Uran, Wind, Sonnenstrahlung, Wasser und Biomasse. Der <strong>Primärenergiebedarf</strong> eines Landes umfasst Strom, Wärme und Verkehr. Die Anteile der Energieträger zeigt man meist in einem Kreis- oder Balkendiagramm, ihre Entwicklung in einem Liniendiagramm.",
				"In Deutschland decken Erdöl und Erdgas den größten Teil des Bedarfs. Der Anteil der <strong>erneuerbaren Energien</strong> ist seit dem Jahr 2000 stark gewachsen, der Anteil der Kohle gesunken, und Kernenergie trägt seit April 2023 nichts mehr bei. Aktuelle Zahlen für Deutschland findest du beim <a href=\"https://www.umweltbundesamt.de/daten/energie/primaerenergieverbrauch\" target=\"_blank\" rel=\"noopener\">Umweltbundesamt</a> und bei der <a href=\"https://ag-energiebilanzen.de/\" target=\"_blank\" rel=\"noopener\">AG Energiebilanzen</a>; vergleiche sie mit Bayern oder der Europäischen Union.",
				"Hinter den Veränderungen stehen <strong>gesellschaftspolitische Entscheidungen</strong>: der Ausstieg aus der Kernenergie nach Fukushima, der Kohleausstieg spätestens bis Ende 2038 (Kohleverstromungsbeendigungsgesetz), der Ausbau erneuerbarer Energien für den Klimaschutz und das Ziel, weniger abhängig von Importen fossiler Energieträger zu sein. Energiesparen senkt den Bedarf selbst, z. B. durch Wärmedämmung und effiziente Geräte.",
			],
			example: "Ein Modellland deckt seinen Bedarf zu 25 % mit Kohle, zu 10 % mit Kernenergie und zu 15 % mit erneuerbaren Energien. Erdöl und Erdgas liefern den Rest: 100 % − 25 % − 10 % − 15 % = 50 %. Steigt der erneuerbare Anteil auf 50 % und fallen Kohle und Kernenergie weg, sinkt der CO₂-Vergleichswert von 60 auf 35.",
			rule: "Primärenergie steckt in den natürlichen Energieträgern. In Deutschland wächst der Anteil der erneuerbaren Energien, Kernenergie ist seit 2023 abgeschaltet, Kohle soll bis spätestens 2038 folgen. Gründe sind Klimaschutz, Sicherheit und Unabhängigkeit.",
			formulas: [
				{ name: "Anteile", html: "Anteil = Energie aus einem Träger : gesamte Primärenergie · 100 %", quantities: "alle Anteile zusammen 100 %" },
				{ name: "Energieträger", html: "fossil: Erdöl, Erdgas, Kohle · Kernenergie: Uran · erneuerbar: Wind, Sonne, Wasser, Biomasse", quantities: "" },
			],
			quiz: { q: "Warum sinkt der Anteil der Kohle in Deutschland?", right: "Ihre Verbrennung setzt viel CO₂ frei; der Ausstieg ist bis spätestens 2038 beschlossen.", wrong: ["Weil es keine Kohle mehr gibt", "Weil Kohle radioaktiv ist"], why: "Klimaschutz ist ein Hauptgrund." },
			lab: mixLab,
			exercises: [
				{
					id: "anteile",
					make: (rng, level) => {
						if (level === 1) {
							const coal = rng.pick([10, 15, 20]);
							const ren = rng.pick([20, 25, 30]);
							return numberTask(level, {
								prompt: `Ein Modellland deckt seinen Primärenergiebedarf zu ${coal} % mit Kohle und zu ${ren} % mit erneuerbaren Energien, den Rest mit Erdöl und Erdgas. Wie groß ist der Anteil von Erdöl und Erdgas?`,
								given: [`Kohle ${coal} %`, `erneuerbar ${ren} %`],
								hint: "Alle Anteile zusammen ergeben 100 %.",
								answer: 100 - coal - ren,
								unit: "%",
								digits: 0,
								steps: ["Vom Ganzen die bekannten Anteile abziehen.", `100 − ${coal} − ${ren}`, `<strong>${100 - coal - ren} %</strong>`],
							});
						}
						const total = rng.pick([2000, 2500, 4000]);
						const share = rng.pick([12, 16, 20, 24]);
						return numberTask(level, {
							prompt: `Ein Modellland braucht im Jahr ${fmt(total, 0)} Petajoule Primärenergie. Davon stammen ${fmt((total * share) / 100, 0)} Petajoule aus erneuerbaren Energien. Wie groß ist ihr Anteil?`,
							given: [`gesamt ${fmt(total, 0)} PJ`, `erneuerbar ${fmt((total * share) / 100, 0)} PJ`],
							hint: "",
							answer: share,
							unit: "%",
							digits: 0,
							steps: ["Teil durch Ganzes, mal 100.", `${fmt((total * share) / 100, 0)} : ${fmt(total, 0)} · 100`, `<strong>${share} %</strong>`],
							slips: [{ value: (total * share) / 100, hint: "Gefragt ist der Anteil in Prozent, nicht die Energiemenge." }],
						});
					},
				},
				choicePool("entscheidungen", "Atomausstieg 2023, Kohleausstieg bis spätestens 2038, Ausbau der Erneuerbaren", [
					{ q: "Was ist Primärenergie?", right: "die Energie in den natürlichen Quellen vor der Umwandlung", wrong: ["nur der Strom aus der Steckdose", "die Energie, die ein Auto verbraucht"], why: "Zum Beispiel die Energie in Erdöl oder im Wind." },
					{ q: "Welche Energieträger decken in Deutschland den größten Teil des Primärenergiebedarfs?", right: "Erdöl und Erdgas", wrong: ["Kernenergie", "Wasserkraft"], why: "Vor allem für Verkehr und Wärme." },
					{ q: "Bis wann soll Deutschland spätestens aus der Kohleverstromung aussteigen?", right: "bis Ende 2038", wrong: ["bis 2023", "bis 2100"], why: "So steht es im Kohleverstromungsbeendigungsgesetz." },
				], [
					{ q: "Warum beschloss Deutschland 2011 den schnelleren Atomausstieg?", right: "Nach dem Unfall in Fukushima wurden die Risiken neu bewertet.", wrong: ["Weil das Uran ausging", "Weil Kernkraftwerke viel CO₂ ausstoßen"], why: "Eine politische Entscheidung nach einem Unglück." },
					{ q: "Warum ist der Anteil von Erdöl am Primärenergiebedarf schwer zu senken?", right: "Verkehr und Heizung brauchen ihn, und Alternativen wie E-Autos und Wärmepumpen verbreiten sich erst.", wrong: ["Weil Erdöl erneuerbar ist", "Weil Erdöl keinen CO₂-Ausstoß hat"], why: "Der Wandel braucht Zeit und Investitionen." },
					{ q: "Was senkt den Primärenergiebedarf selbst, statt ihn anders zu decken?", right: "Energiesparen, z. B. Wärmedämmung und effiziente Geräte", wrong: ["mehr Kohlekraftwerke", "längere Autofahrten"], why: "Die sauberste Energie ist die nicht verbrauchte." },
				]),
				choicePool("diagramme", "Kreisdiagramm: Anteile · Liniendiagramm: Entwicklung", [
					{ q: "Welches Diagramm zeigt die Anteile in einem Jahr am besten?", right: "ein Kreisdiagramm", wrong: ["ein Liniendiagramm über Jahrzehnte", "eine Tabelle ohne Zahlen"], why: "Die Teile ergeben den ganzen Kreis." },
					{ q: "Welches Diagramm zeigt die Entwicklung über viele Jahre?", right: "ein Liniendiagramm", wrong: ["ein Kreisdiagramm", "ein Foto"], why: "Die Zeit läuft auf der Rechtsachse." },
					{ q: "Wo findest du verlässliche aktuelle Zahlen zum Energieverbrauch in Deutschland?", right: "beim Umweltbundesamt oder der AG Energiebilanzen", wrong: ["in einem Werbeprospekt", "in einem Kommentar ohne Quelle"], why: "Amtliche und fachliche Quellen nennen ihre Daten." },
				], [
					{ q: "Ein Liniendiagramm zeigt: Der Anteil der Erneuerbaren steigt seit 2000. Welche Aussage passt?", right: "Ihr Ausbau wurde politisch gefördert und gewollt.", wrong: ["Erneuerbare werden bald verboten.", "Der Bedarf ist auf null gesunken."], why: "Entscheidungen zeigen sich in den Daten." },
					{ q: "Der Anteil der Kernenergie sinkt in einem Diagramm 2023 auf null. Was ist der Grund?", right: "Die letzten Kernkraftwerke wurden am 15. April 2023 abgeschaltet.", wrong: ["Das Uran war verbraucht.", "Ein Messfehler"], why: "Eine gesellschaftspolitische Entscheidung." },
					{ q: "Warum sollte man Zahlen aus verschiedenen Jahren und Ländern mit Quelle angeben?", right: "Nur so kann man sie prüfen und richtig vergleichen.", wrong: ["Weil Zahlen sonst falsch sind", "Weil Quellen nicht wichtig sind"], why: "Gute Recherche nennt ihre Quellen." },
				]),
			],
			done: "Du beschreibst, wie sich die Deckung des Primärenergiebedarfs verändert, und nennst die Entscheidungen dahinter.",
		},
		{
			id: "regenerative-energien",
			title: "Regenerative Energieträger im Vergleich",
			subtitle: "Vergleiche regenerative Energieträger und wäge ihre Vor- und Nachteile ab.",
			section: "4.3",
			why: "Sonne und Wind kosten nichts und gehen nie aus. Trotzdem ist es schwierig, eine Stadt rund um die Uhr nur mit ihnen zu versorgen.",
			text: [
				"<strong>Windkraft</strong>: Windräder wandeln Bewegungsenergie der Luft in elektrische Energie um. Vorteile: kein CO₂ im Betrieb, an Land und auf See viel Leistung. Nachteile: Leistung schwankt mit dem Wind, Eingriff ins Landschaftsbild, Gefahr für Vögel und Fledermäuse, Abstand zu Wohnhäusern nötig. <strong>Photovoltaik</strong>: Solarzellen wandeln Licht direkt in elektrische Energie um. Vorteile: auf jedem Dach möglich, leise, wartungsarm. Nachteile: nachts kein Strom, im Winter wenig, Flächen- und Rohstoffbedarf.",
				"<strong>Wasserkraft</strong>: Laufwasser- und Speicherkraftwerke nutzen fließendes oder gestautes Wasser; sie liefern gleichmäßig und lassen sich gut regeln, in Bayern z. B. an Isar, Lech und Inn. Nachteile: kaum neue Standorte, Eingriffe in Flüsse, Hindernis für Fische. <strong>Biomasse</strong>: Holz, Biogas und Pflanzenöl liefern Wärme und Strom und sind speicherbar. Nachteile: Anbauflächen konkurrieren mit Nahrungsmitteln, Monokulturen.",
				"Weil Sonne und Wind schwanken, braucht eine Versorgung aus erneuerbaren Energien einen <strong>Mix</strong> verschiedener Träger, <strong>Speicher</strong> (Batterien, Pumpspeicherkraftwerke, Wasserstoff) und gut ausgebaute <strong>Netze</strong>, die Strom aus dem windreichen Norden in den Süden bringen.",
			],
			example: "Die Modellstadt braucht 70 Einheiten. An einem sonnigen Sommertag liefert Photovoltaik mittags 60, Wind 5, Biomasse und Wasserkraft 20: zusammen 85, ein Überschuss von 15. Am trüben, windstillen Wintertag sind es mittags nur 10 + 5 + 20 = 35: Es fehlen 35 Einheiten.",
			rule: "Wind und Sonne liefern sauberen, aber schwankenden Strom; Wasserkraft und Biomasse liefern gleichmäßig, haben aber wenige Standorte oder brauchen Fläche. Eine sichere Versorgung braucht Mix, Speicher und Netze.",
			formulas: [
				{ name: "Bilanz", html: "Überschuss oder Lücke = Erzeugung − Bedarf", quantities: "positiv: speichern · negativ: Speicher, Import, Reservekraftwerk" },
				{ name: "Energieumwandlungen", html: "Wind: Bewegungsenergie → elektrische Energie · Photovoltaik: Strahlungsenergie → elektrische Energie", quantities: "" },
			],
			quiz: { q: "Was ist der größte Nachteil von Photovoltaik?", right: "Nachts liefert sie keinen Strom, im Winter wenig.", wrong: ["Sie stößt viel CO₂ aus.", "Sie ist sehr laut."], why: "Darum braucht man Speicher und andere Träger." },
			lab: renewLab,
			exercises: [
				{
					id: "bilanz",
					make: (rng, level) => {
						if (level === 1) {
							const solar = rng.pick([10, 30, 45]);
							const wind = rng.pick([5, 20, 40]);
							return numberTask(level, {
								prompt: `Eine Stadt braucht 70 Einheiten Strom. Photovoltaik liefert ${solar}, Wind ${wind}, Biomasse und Wasserkraft 20. Wie viele Einheiten werden insgesamt erzeugt?`,
								given: [`Photovoltaik ${solar}`, `Wind ${wind}`, "Biomasse und Wasserkraft 20"],
								hint: "Erzeugung = Summe aller Träger",
								answer: solar + wind + 20,
								unit: "Einheiten",
								digits: 0,
								steps: ["Alle Beiträge addieren.", `${solar} + ${wind} + 20`, `<strong>${solar + wind + 20} Einheiten</strong> (${solar + wind + 20 >= 70 ? "reicht" : "reicht nicht"})`],
							});
						}
						const area = rng.pick([20, 30, 40]);
						const per = rng.pick([150, 200]);
						return numberTask(level, {
							prompt: `Ein Hausdach hat ${area} m² Solarmodule. Jeder Quadratmeter liefert im Jahr etwa ${per} kWh. Ein Haushalt braucht 3000 kWh im Jahr. Wie viel Prozent seines Bedarfs deckt die Anlage rechnerisch?`,
							given: [`${area} m²`, `${per} kWh pro m² und Jahr`, "Bedarf 3000 kWh"],
							hint: "",
							answer: ((area * per) / 3000) * 100,
							unit: "%",
							digits: 0,
							steps: [`Ertrag: ${area} · ${per} = ${fmt(area * per, 0)} kWh`, `${fmt(area * per, 0)} : 3000 · 100`, `<strong>${fmt(((area * per) / 3000) * 100, 0)} %</strong>; im Winter und nachts reicht es trotzdem nicht ohne Speicher.`],
							slips: [{ value: area * per, hint: "Gefragt ist der Anteil in Prozent." }],
						});
					},
				},
				choicePool("vergleich-energie", "Wind und Sonne schwanken, Wasser und Biomasse sind gleichmäßig.", [
					{ q: "Welcher Energieträger liefert auch bei Windstille und nachts gleichmäßig Strom?", right: "Wasserkraft", wrong: ["Photovoltaik", "Windkraft"], why: "Flüsse fließen Tag und Nacht." },
					{ q: "Welcher Nachteil gehört zur Windkraft?", right: "Die Leistung schwankt mit dem Wind.", wrong: ["Sie stößt viel CO₂ aus.", "Sie braucht Uran."], why: "Bei Flaute steht das Windrad." },
					{ q: "Welcher Nachteil gehört zur Biomasse?", right: "Anbauflächen konkurrieren mit Nahrungsmitteln.", wrong: ["Sie ist nicht speicherbar.", "Sie liefert nur nachts."], why: "Mais für Biogas wächst auf Ackerland." },
				], [
					{ q: "Warum baut man Stromleitungen von Nord- nach Süddeutschland?", right: "Im Norden weht mehr Wind; der Strom wird im Süden gebraucht.", wrong: ["Weil im Süden keine Sonne scheint", "Damit Strom nach Norden fließt"], why: "Netze verbinden Erzeugung und Verbrauch." },
					{ q: "Wozu dient ein Pumpspeicherkraftwerk?", right: "Es pumpt bei Überschuss Wasser nach oben und erzeugt bei Bedarf Strom.", wrong: ["Es erzeugt Strom aus Kohle.", "Es kühlt Solarmodule."], why: "Ein großer Energiespeicher." },
					{ q: "Warum ist ein Mix verschiedener erneuerbarer Träger besser als nur einer?", right: "Ihre Schwankungen gleichen sich teilweise aus.", wrong: ["Weil einer allein zu billig wäre", "Weil sonst zu viel CO₂ entsteht"], why: "Im Winter weht oft mehr Wind, im Sommer scheint mehr Sonne." },
				]),
				choicePool("abwaegen", "Vor- und Nachteile begründet gegeneinander abwägen", [
					{ q: "Welcher Vorteil gilt für alle regenerativen Energieträger?", right: "Sie gehen nicht zur Neige.", wrong: ["Sie liefern immer gleich viel.", "Sie brauchen keine Fläche."], why: "Sonne, Wind und Wasser erneuern sich." },
					{ q: "Was spricht für Photovoltaik auf dem eigenen Dach?", right: "Strom entsteht dort, wo er gebraucht wird, leise und ohne CO₂ im Betrieb.", wrong: ["Sie liefert nachts am meisten.", "Sie braucht Brennstoff."], why: "Keine zusätzliche Fläche nötig." },
					{ q: "Was ist ein Nachteil der Wasserkraft?", right: "Staustufen sind Hindernisse für Fische.", wrong: ["Sie ist nicht regelbar.", "Sie stößt viel CO₂ aus."], why: "Fischtreppen helfen nur teilweise." },
				], [
					{ q: "Eine Gemeinde plant ein Windrad. Welches Argument wiegt sie gegen den Klimaschutz ab?", right: "Landschaftsbild, Schutz von Vögeln und Abstand zu Wohnhäusern", wrong: ["Der CO₂-Ausstoß des Windrads im Betrieb", "Der Uranverbrauch"], why: "Windräder stoßen im Betrieb kein CO₂ aus." },
					{ q: "Warum reicht es nicht, nur viele Solarmodule zu bauen?", right: "Nachts und im Winter fehlt dann Strom; Speicher und andere Träger sind nötig.", wrong: ["Weil Solarmodule im Sommer nichts liefern", "Weil es zu viel Strom gäbe, der nie fehlt"], why: "Erzeugung und Bedarf müssen jederzeit zusammenpassen." },
					{ q: "Welche Lösung hilft an einem trüben, windstillen Wintertag?", right: "Strom aus Speichern, Biomasse, Wasserkraft oder Import", wrong: ["mehr Solarmodule abschalten", "nichts, es gibt dann eben keinen Strom"], why: "Darum braucht man steuerbare Quellen und Speicher." },
				]),
			],
			done: "Du vergleichst Windkraft, Photovoltaik, Wasserkraft und Biomasse und wägst ihre Vor- und Nachteile ab.",
		},
	],
);
