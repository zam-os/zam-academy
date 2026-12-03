import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import { K_OPTIONS, fissions, reactor } from "../lab/physics";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const chainLab: LabDefinition = {
	kind: "chain-reaction",
	title: "Die Kettenreaktion",
	intro: "Eine Spaltung setzt Neutronen frei, die weitere Kerne spalten können. Wähle, wie viele davon im Mittel eine neue Spaltung auslösen, und verfolge die Generationen.",
	params: [select("k", "Neutronen je Spaltung, die weiterspalten", K_OPTIONS.map((o) => o.name)), slider("g", "Generation", 0, 10, 0, "")],
	readouts: [
		{ key: "n", label: "Spaltungen in dieser Generation", digits: 2, emphasis: true, compute: (v) => fissions(v.k, v.g) },
		{ key: "state", label: "Kettenreaktion", compute: (v) => ["bricht ab", "gesteuert: gleichmäßige Leistung wie im Kernkraftwerk", "ungesteuert: wächst lawinenartig wie in einer Atombombe"][v.k] },
	],
	goals: [
		goal("bomb", "Zeige eine ungesteuerte Kettenreaktion mit über 1000 Spaltungen in einer Generation.", (v) => fissions(v.k, v.g) > 1000),
		goal("steady", "Zeige: Gesteuert gibt es auch in der 10. Generation genau eine Spaltung.", (v) => v.k === 1 && v.g === 10),
		goal("stop", "Lass die Kettenreaktion abbrechen: weniger als 0,01 Spaltungen.", (v) => fissions(v.k, v.g) < 0.01),
	],
};

const reactorLab: LabDefinition = {
	kind: "reactor",
	title: "Ein Kernkraftwerk im Modell",
	intro: "Steuerstäbe fangen Neutronen ab. Fahre sie ein oder aus und beobachte Leistung und Wärme im Reaktorkern. Auch abgeschaltet erzeugen die Spaltprodukte noch Wärme (Nachwärme).",
	params: [slider("rods", "Steuerstäbe eingefahren", 0, 100, 50, "%", 10), select("cool", "Kühlung", ["läuft", "ausgefallen"])],
	readouts: [
		{ key: "power", label: "Leistung der Kettenreaktion", unit: "%", digits: 0, emphasis: true, compute: (v) => reactor(v.rods, v.cool ? 0 : 1).power },
		{ key: "heat", label: "Wärme im Kern", unit: "%", digits: 0, compute: (v) => reactor(v.rods, v.cool ? 0 : 1).heat },
		{ key: "state", label: "Zustand", compute: (v) => reactor(v.rods, v.cool ? 0 : 1).state },
	],
	goals: [
		goal("full", "Fahre den Reaktor mit voller Leistung bei laufender Kühlung.", (v) => v.rods === 0 && v.cool === 0),
		goal("off", "Schalte den Reaktor ab.", (v) => v.rods === 100 && v.cool === 0),
		goal("after", "Zeige: Auch abgeschaltet droht ohne Kühlung eine Kernschmelze.", (v) => v.rods === 100 && v.cool === 1),
	],
};

export const STAGE_KERNENERGIE = makeStage(
	{
		id: "kernenergie",
		stageNumber: 9,
		title: "Kernenergie",
		subtitle: "Kernspaltung, Kettenreaktion, Nutzen und Risiken",
		icon: "⚛️",
		accent: "#b42e2e",
		badgeTitle: "Kernphysik-Kennerin und Kernphysik-Kenner",
		lehrplanLabel: "NT9 · 4.2 Kernenergie",
	},
	[
		{
			id: "kernspaltung",
			title: "Kernspaltung und Kettenreaktion",
			subtitle: "Beschreibe die Spaltung von Uran‑235 und die Bedingungen einer Kettenreaktion.",
			section: "4.2",
			why: "Ein paar Gramm Uran setzen so viel Energie frei wie Tonnen von Kohle. Ob daraus Strom wird oder eine Bombe, hängt davon ab, wie man die Kettenreaktion lenkt.",
			text: [
				"1938 beschossen <strong>Otto Hahn</strong> und <strong>Fritz Strassmann</strong> Uran mit Neutronen und fanden das viel leichtere Barium. <strong>Lise Meitner</strong> deutete das Ergebnis: Der Urankern war gespalten worden. Im <strong>Atomkernmodell</strong>: Ein langsames Neutron trifft einen Kern Uran‑235. Der Kern wird instabil und zerplatzt in zwei mittelschwere Kerne, z. B. Barium‑141 und Krypton‑92; dabei werden 2 bis 3 Neutronen frei.",
				"<strong>Energie</strong>: Die Bruchstücke fliegen mit großer Geschwindigkeit auseinander; ihre Bewegungsenergie wird beim Abbremsen zu Wärme. Zusammen haben die Bruchstücke etwas weniger Masse als Urankern und Neutron vorher; diese Masse wird als Energie frei. Pro Kern ist das millionenfach mehr als bei einer chemischen Verbrennung.",
				"<strong>Kettenreaktion</strong>: Die freien Neutronen können weitere Urankerne spalten. Bedingungen: genug spaltbares Uran‑235 auf engem Raum (kritische Masse), Neutronen, die langsam genug sind (ein Moderator wie Wasser bremst sie), und mindestens ein Neutron je Spaltung, das eine neue Spaltung auslöst. Spalten mehr als eines weiter, wächst die Kette lawinenartig: <strong>ungesteuert</strong> wie in einer Atombombe. Im Kernkraftwerk fangen <strong>Steuerstäbe</strong> überzählige Neutronen ab: Die Kettenreaktion ist <strong>gesteuert</strong>. Ein Modellversuch sind Mausefallen mit Tischtennisbällen oder eine Reihe von Streichhölzern.",
			],
			example: "Spaltung: <sup>235</sup>U + 1 Neutron → <sup>141</sup>Ba + <sup>92</sup>Kr + 3 Neutronen + Energie. Probe der Massenzahlen: links 235 + 1 = 236, rechts 141 + 92 + 3 = 236. Löst jede Spaltung zwei weitere aus, sind es in der 10. Generation 2<sup>10</sup> = 1024 Spaltungen.",
			rule: "Ein langsames Neutron spaltet Uran‑235 in zwei mittelschwere Kerne, 2 bis 3 Neutronen und viel Energie. Lösen die Neutronen weitere Spaltungen aus, entsteht eine Kettenreaktion: ungesteuert in der Atombombe, gesteuert durch Steuerstäbe im Kernkraftwerk.",
			formulas: [
				{ name: "Spaltung von Uran‑235", html: "<sup>235</sup>U + n → <sup>141</sup>Ba + <sup>92</sup>Kr + 3 n + Energie", quantities: "n Neutron; Massenzahlen links und rechts 236" },
				{ name: "Kettenreaktion", html: "Spaltungen in Generation g = k<sup>g</sup>", quantities: "k Neutronen je Spaltung, die weiterspalten: k < 1 Abbruch, k = 1 gesteuert, k > 1 ungesteuert" },
			],
			quiz: { q: "Wozu dienen die Steuerstäbe im Kernkraftwerk?", right: "Sie fangen Neutronen ab und halten die Kettenreaktion gleichmäßig.", wrong: ["Sie liefern zusätzliche Neutronen.", "Sie kühlen das Wasser."], why: "So spaltet je Spaltung im Mittel genau ein Neutron weiter." },
			lab: chainLab,
			exercises: [
				{
					id: "generationen",
					make: (rng, level) => {
						const g = rng.int(4, 10);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Jede Spaltung löst im Modell zwei weitere aus. Wie viele Spaltungen gibt es in der ${g}. Generation?`,
								given: ["2 Spaltungen je Spaltung", `Generation ${g}`],
								hint: "Spaltungen = 2 hoch Generation",
								answer: 2 ** g,
								unit: "",
								digits: 0,
								label: "Spaltungen",
								steps: ["In jeder Generation verdoppelt sich die Zahl.", `2<sup>${g}</sup>`, `<strong>${fmt(2 ** g, 0)}</strong>`],
								slips: [{ value: 2 * g, hint: "Die Zahl verdoppelt sich; multipliziere g-mal mit 2." }],
							});
						}
						const free = rng.pick([2, 3]);
						const ba = free === 3 ? 141 : 144;
						return numberTask(level, {
							prompt: `Uran‑235 wird von einem Neutron gespalten. Es entstehen Barium‑${ba}, ein Kryptonkern und ${free} Neutronen. Welche Massenzahl hat der Kryptonkern?`,
							given: ["<sup>235</sup>U + 1 n", `Barium‑${ba}`, `${free} Neutronen`],
							hint: "",
							answer: 236 - ba - free,
							unit: "",
							digits: 0,
							label: "A =",
							steps: ["Massenzahlen links und rechts sind gleich: 235 + 1 = 236.", `236 − ${ba} − ${free}`, `<strong>${236 - ba - free}</strong> (Krypton‑${236 - ba - free})`],
							slips: [{ value: 235 - ba - free, hint: "Zähle das Neutron, das den Kern trifft, links mit." }, { value: 236 - ba, hint: "Ziehe auch die freien Neutronen ab." }],
						});
					},
				},
				choicePool("spaltung", "Neutron trifft U‑235 → zwei Bruchstücke + 2 bis 3 Neutronen + Energie", [
					{ q: "Was löst die Spaltung von Uran‑235 aus?", right: "ein langsames Neutron", wrong: ["ein Elektron", "Licht"], why: "Es macht den Kern instabil." },
					{ q: "Wer entdeckte 1938 die Kernspaltung?", right: "Otto Hahn und Fritz Strassmann, gedeutet von Lise Meitner", wrong: ["Marie und Pierre Curie", "Henri Becquerel"], why: "Sie fanden Barium im bestrahlten Uran." },
					{ q: "Was wird bei einer Spaltung neben den Bruchstücken frei?", right: "2 bis 3 Neutronen und viel Energie", wrong: ["Sauerstoff", "ein Urankern"], why: "Die Neutronen können weiterspalten." },
				], [
					{ q: "Woher kommt die Energie bei der Kernspaltung?", right: "Die Bruchstücke haben zusammen etwas weniger Masse; diese wird als Energie frei.", wrong: ["Aus dem Verbrennen von Uran mit Sauerstoff", "Aus der Elektrizität im Kern"], why: "Masse und Energie hängen zusammen." },
					{ q: "Warum braucht man für eine Kettenreaktion eine Mindestmenge Uran?", right: "Sonst entweichen zu viele Neutronen, bevor sie einen Kern treffen.", wrong: ["Weil wenig Uran nicht strahlt", "Weil Uran sonst schmilzt"], why: "Das ist die kritische Masse." },
					{ q: "Was zeigt der Mausefallenversuch?", right: "Eine ausgelöste Falle löst weitere aus: eine Kettenreaktion.", wrong: ["Wie man Mäuse fängt", "Wie Uran aussieht"], why: "Die Bälle spielen die Neutronen." },
				]),
				choicePool("steuerung", "k < 1 Abbruch · k = 1 gesteuert · k > 1 ungesteuert", [
					{ q: "Wann ist eine Kettenreaktion gesteuert?", right: "wenn je Spaltung genau ein Neutron eine neue Spaltung auslöst", wrong: ["wenn jedes Neutron weiterspaltet", "wenn keine Neutronen frei werden"], why: "Dann bleibt die Leistung gleich." },
					{ q: "Wo läuft eine ungesteuerte Kettenreaktion ab?", right: "in einer Atombombe", wrong: ["in einem Kernkraftwerk im Normalbetrieb", "in einer Batterie"], why: "Die Zahl der Spaltungen wächst lawinenartig." },
					{ q: "Was bremst die Neutronen im Reaktor?", right: "der Moderator, z. B. Wasser", wrong: ["die Steuerstäbe", "die Kühltürme"], why: "Nur langsame Neutronen spalten Uran‑235 gut." },
				], [
					{ q: "Was passiert, wenn man alle Steuerstäbe einfährt?", right: "Zu wenige Neutronen spalten weiter: Die Kettenreaktion bricht ab.", wrong: ["Die Leistung steigt.", "Nichts."], why: "So wird ein Reaktor abgeschaltet." },
					{ q: "Warum ist eine Kettenreaktion mit k = 2 so gefährlich?", right: "Die Zahl der Spaltungen verdoppelt sich in Sekundenbruchteilen immer wieder.", wrong: ["Weil sie sofort aufhört", "Weil sie keine Energie freisetzt"], why: "Nach 10 Generationen sind es über 1000 Spaltungen." },
					{ q: "Welche Aufgabe hat das Wasser im Reaktor außer der Kühlung?", right: "Es bremst die Neutronen als Moderator.", wrong: ["Es spaltet die Urankerne.", "Es fängt alle Neutronen ab."], why: "Fällt es weg, verändert sich die Kettenreaktion." },
				]),
			],
			done: "Du beschreibst die Spaltung von Uran‑235 und erklärst, wann eine Kettenreaktion entsteht und wie sie gesteuert wird.",
		},
		{
			id: "kernenergie-bewerten",
			title: "Kernenergie: Nutzen und Risiken abwägen",
			subtitle: "Wäge Nutzen und Risiken der Kernenergie aus verschiedenen Perspektiven ab und stütze eine eigene Position.",
			section: "4.2",
			why: "Deutschland hat seine letzten Kernkraftwerke 2023 abgeschaltet, andere Länder bauen neue. Wer mitreden will, braucht Fakten und muss Werte benennen.",
			text: [
				"Im <strong>Kernkraftwerk</strong> erhitzt die gesteuerte Kettenreaktion Wasser. Der Dampf treibt eine Turbine mit Generator an: Kernenergie wird zu Wärme, Bewegungsenergie und elektrischer Energie. <strong>Nutzen</strong>: Im Betrieb entsteht kaum Kohlenstoffdioxid, die Leistung ist unabhängig von Wind und Sonne, und wenig Brennstoff liefert sehr viel Energie.",
				"<strong>Risiken</strong>: Fällt die Kühlung aus, kann der Kern auch nach dem Abschalten durch die Nachwärme schmelzen. In <strong>Tschernobyl</strong> (1986) explodierte ein Reaktor; radioaktive Stoffe verteilten sich über Europa. In <strong>Fukushima</strong> (2011) fiel nach Erdbeben und Tsunami die Kühlung aus, es kam zu Kernschmelzen. Abgebrannte Brennelemente strahlen zehntausende Jahre; ihr <strong>Transport</strong> in Castor-Behältern ist aufwendig, und für hochradioaktiven Abfall sucht Deutschland noch ein <strong>Endlager</strong> (<a href=\"https://www.bge.de/de/endlagersuche/\" target=\"_blank\" rel=\"noopener\">Bundesgesellschaft für Endlagerung</a>). Uran muss abgebaut werden, und Kernkraftwerke sind teuer und brauchen lange Bauzeiten.",
				"Nach Fukushima beschloss der Bundestag den Ausstieg; am 15. April 2023 gingen die letzten drei Kernkraftwerke in Deutschland vom Netz. Andere Länder setzen weiter auf Kernenergie, oft mit dem Argument Klimaschutz. Eine <strong>eigene Position</strong> nennt Argumente aus mehreren Perspektiven (Klima, Sicherheit, Kosten, künftige Generationen), gewichtet sie und sagt, welche Werte dahinterstehen.",
			],
			example: "Pro: „Kernkraftwerke stoßen im Betrieb kaum CO₂ aus und liefern rund um die Uhr Strom.“ Contra: „Der Abfall strahlt zehntausende Jahre, und ein Unfall kann große Gebiete unbewohnbar machen.“ Eine Position: „Mir ist wichtig, künftigen Generationen keine Lasten aufzubürden. Darum finde ich den Ausstieg richtig, auch wenn Strom dann anders klimafreundlich erzeugt werden muss.“",
			rule: "Kernkraftwerke liefern viel Energie fast ohne CO₂ im Betrieb. Risiken sind Unfälle (Tschernobyl 1986, Fukushima 2011), langlebiger Atommüll, Transporte und die ungelöste Endlagerfrage. Eine eigene Position stützt sich auf Fakten und benennt die eigenen Werte.",
			formulas: [
				{ name: "Energieumwandlung im Kernkraftwerk", html: "Kernenergie → Wärme → Bewegungsenergie (Turbine) → elektrische Energie (Generator)", quantities: "" },
				{ name: "Abwägen", html: "Fakten (pro und contra) + Gewichtung + Werte → eigene Position", quantities: "" },
			],
			quiz: { q: "Warum muss ein abgeschalteter Reaktor weiter gekühlt werden?", right: "Die Spaltprodukte erzeugen durch ihren Zerfall weiter Wärme.", wrong: ["Weil die Kettenreaktion weiterläuft", "Weil das Wasser sonst gefriert"], why: "Diese Nachwärme führte in Fukushima zur Kernschmelze." },
			lab: reactorLab,
			exercises: [
				choicePool("argumente", "Pro und Contra auseinanderhalten", [
					{ q: "Welches ist ein Argument für die Kernenergie?", right: "Im Betrieb entsteht kaum Kohlenstoffdioxid.", wrong: ["Der Abfall strahlt sehr lange.", "Unfälle können große Gebiete verseuchen."], why: "Die anderen beiden sind Argumente dagegen." },
					{ q: "Was geschah 2011 in Fukushima?", right: "Nach Erdbeben und Tsunami fiel die Kühlung aus; Reaktorkerne schmolzen.", wrong: ["Ein Reaktor wurde planmäßig abgeschaltet.", "Ein Endlager wurde eröffnet."], why: "Danach beschloss Deutschland den Ausstieg." },
					{ q: "Wann gingen die letzten Kernkraftwerke in Deutschland vom Netz?", right: "im April 2023", wrong: ["1986", "2011"], why: "Am 15. April 2023." },
				], [
					{ q: "Welche Perspektive steht hinter dem Argument „Wir dürfen künftigen Generationen keinen Atommüll hinterlassen“?", right: "Verantwortung für künftige Generationen", wrong: ["kurzfristige Kosten", "Bequemlichkeit"], why: "Ein Wert, kein Messergebnis." },
					{ q: "Warum ist die Endlagersuche so schwierig?", right: "Der Abfall muss für sehr lange Zeit sicher von Mensch und Umwelt abgeschlossen bleiben, und niemand möchte das Lager vor der Haustür.", wrong: ["Weil Atommüll nicht strahlt", "Weil es zu wenig Abfall gibt"], why: "Geologie und Akzeptanz spielen eine Rolle." },
					{ q: "Was macht eine Position gut begründet?", right: "Sie nennt Argumente beider Seiten, gewichtet sie und benennt die eigenen Werte.", wrong: ["Sie wiederholt nur eine Seite besonders laut.", "Sie verzichtet auf Fakten."], why: "Andere können dann nachvollziehen, warum du so denkst." },
				]),
				{
					id: "steuerstaebe",
					make: (rng, level) => {
						if (level === 1) {
							const rods = rng.pick([20, 30, 60, 70]);
							return numberTask(level, {
								prompt: `Im Modellreaktor sind die Steuerstäbe zu ${rods} % eingefahren. Die Leistung beträgt 100 % minus den eingefahrenen Anteil. Wie groß ist die Leistung?`,
								given: [`${rods} % eingefahren`],
								hint: "Leistung = 100 % − eingefahrener Anteil",
								answer: 100 - rods,
								unit: "%",
								digits: 0,
								steps: ["Vom Ganzen abziehen.", `100 − ${rods}`, `<strong>${100 - rods} %</strong>`],
							});
						}
						const n = rng.int(2, 4);
						return numberTask(level, {
							prompt: `Cäsium‑137 aus einem Reaktorunfall hat eine Halbwertszeit von 30 Jahren. Nach wie vielen Jahren ist nur noch 1/${2 ** n} der ursprünglichen Menge übrig?`,
							given: ["Halbwertszeit 30 Jahre", `Rest 1/${2 ** n}`],
							hint: "",
							answer: 30 * n,
							unit: "Jahre",
							digits: 0,
							steps: [`1/${2 ** n} = (1/2)<sup>${n}</sup>: ${n} Halbwertszeiten`, `${n} · 30`, `<strong>${30 * n} Jahre</strong>`],
							slips: [{ value: 30 * 2 ** n, hint: "Zähle die Halbierungen, nicht den Nenner." }],
						});
					},
				},
				choicePool("kraftwerk", "Kettenreaktion → Wärme → Dampf → Turbine → Generator", [
					{ q: "Was treibt im Kernkraftwerk die Turbine an?", right: "Wasserdampf", wrong: ["Uran direkt", "Wind"], why: "Die Kernspaltung erhitzt das Wasser." },
					{ q: "Wie heißen die Behälter, in denen abgebrannte Brennelemente transportiert werden?", right: "Castor-Behälter", wrong: ["Gelbe Säcke", "Pfandflaschen"], why: "Sie schirmen die Strahlung ab." },
					{ q: "Was geschah 1986 in Tschernobyl?", right: "Ein Reaktor explodierte; radioaktive Stoffe verteilten sich über Europa.", wrong: ["Ein Erdbeben zerstörte ein Endlager.", "Die Kernspaltung wurde entdeckt."], why: "Bis heute ist die Umgebung gesperrt." },
				], [
					{ q: "Warum nennen manche Kernenergie klimafreundlich, andere nicht nachhaltig?", right: "Sie stößt im Betrieb kaum CO₂ aus, hinterlässt aber langlebigen Abfall und braucht Uranabbau.", wrong: ["Weil sie Kohle verbrennt", "Weil sie nur nachts läuft"], why: "Je nach Gewichtung fällt das Urteil anders aus." },
					{ q: "Was zeigt das Modell, wenn die Kühlung bei eingefahrenen Steuerstäben ausfällt?", right: "Die Nachwärme heizt den Kern weiter auf: Kernschmelze droht.", wrong: ["Nichts passiert, der Reaktor ist aus.", "Die Leistung steigt auf 100 %."], why: "Kühlung ist auch nach dem Abschalten nötig." },
					{ q: "Welches Argument nennen Länder, die neue Kernkraftwerke bauen?", right: "Sie wollen CO₂-arm Strom erzeugen, unabhängig von Wetter und Gasimporten.", wrong: ["Kernkraftwerke sind besonders billig und schnell gebaut.", "Atommüll ist harmlos."], why: "Klimaschutz und Versorgungssicherheit." },
				]),
			],
			done: "Du wägst Nutzen und Risiken der Kernenergie ab und begründest eine eigene Position.",
		},
	],
);
