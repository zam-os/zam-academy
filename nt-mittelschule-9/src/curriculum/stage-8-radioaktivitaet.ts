import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import {
	ABSORBERS,
	BACKGROUND,
	DELTA_A,
	DELTA_Z,
	DETECTORS,
	HALF_LIVES,
	NUCLIDES,
	RADIATIONS,
	SOURCES,
	c14Age,
	countRate,
	daughter,
	nucleiLeft,
	realDaughter,
	transmitted,
} from "../lab/physics";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const detectorLab: LabDefinition = {
	kind: "detector",
	title: "Radioaktive Strahlung nachweisen",
	intro: "Wähle eine Quelle, ein Nachweisgerät und den Abstand. Auch ohne Quelle zählt das Zählrohr ein paar Impulse: die natürliche Umgebungsstrahlung (Nullrate). Die Werte sind Modellwerte.",
	params: [select("src", "Quelle", SOURCES), select("det", "Nachweis", DETECTORS), slider("d", "Abstand", 2, 30, 10, "cm", 2)],
	readouts: [
		{ key: "rate", label: "Zählrate", unit: "Impulse pro Minute", digits: 0, emphasis: true, compute: (v) => countRate(v.src, v.d) },
		{ key: "show", label: "Beobachtung", compute: (v) => {
			const net = countRate(v.src, v.d) - BACKGROUND;
			if (v.det === 0) return net > 0 ? "Das Zählrohr knackt häufiger als bei der Nullrate." : "nur die Nullrate";
			if (v.det === 1) return v.src === 3 && v.d <= 10 ? "Das Fotopapier ist an der Stelle der Quelle geschwärzt." : "kaum Schwärzung";
			return v.src === 3 ? "viele Nebelspuren, die von der Quelle ausgehen" : "ab und zu eine einzelne Nebelspur aus der Umgebung";
		} },
		{ key: "kind", label: "Art", compute: (v) => (v.src === 0 ? "natürliche Strahlung der Umgebung" : v.src === 3 ? "künstlich hergestelltes Präparat" : "natürliche Radioaktivität im Stoff") },
	],
	goals: [
		goal("granite", "Zeige mit dem Zählrohr: Ein Granitstein aus 4 cm Abstand strahlt etwas mehr als die Umgebung.", (v) => v.src === 1 && v.det === 0 && v.d === 4),
		goal("photo", "Schwärze Fotopapier mit dem Prüfstrahler, wie Becquerel seine Fotoplatte.", (v) => v.src === 3 && v.det === 1 && v.d <= 10),
		goal("distance", "Gehe mit dem Zählrohr so weit vom Prüfstrahler weg, dass weniger als 100 Impulse pro Minute ankommen.", (v) => v.src === 3 && v.det === 0 && countRate(3, v.d) < 100),
	],
};

const typesLab: LabDefinition = {
	kind: "radiation-types",
	title: "Alpha, Beta, Gamma und ihre Abschirmung",
	intro: "Stelle ein Hindernis zwischen Quelle und Zählrohr. Die Balken zeigen, welcher Anteil der Strahlung durchkommt (gerundete Modellwerte bei kleinem Abstand).",
	params: [select("r", "Strahlung", RADIATIONS.map((r) => r.name)), select("abs", "Hindernis", ABSORBERS)],
	readouts: [
		{ key: "through", label: "kommt durch", unit: "%", digits: 0, emphasis: true, compute: (v) => transmitted(v.r, v.abs) },
		{ key: "what", label: "Was ist das?", compute: (v) => RADIATIONS[v.r].what },
		{ key: "range", label: "Reichweite", compute: (v) => RADIATIONS[v.r].range },
	],
	goals: [
		goal("alpha", "Halte Alphastrahlung mit dem einfachsten Hindernis auf.", (v) => v.r === 0 && v.abs === 1),
		goal("beta", "Finde das Hindernis, das Betastrahlung gerade abhält.", (v) => v.r === 1 && v.abs === 2),
		goal("gamma", "Schwäche Gammastrahlung auf ein Zehntel.", (v) => v.r === 2 && v.abs === 3),
	],
};

const decayLab: LabDefinition = {
	kind: "decay-equation",
	title: "Zerfallsgleichungen aufstellen",
	intro: "Wähle einen Kern. Stelle ein, wie sich Massenzahl und Ordnungszahl beim Zerfall ändern; das Periodensystem liefert das Symbol des neuen Kerns.",
	params: [
		select("n", "Mutterkern", NUCLIDES.map((n) => n.name)),
		select("da", "Massenzahl A", DELTA_A),
		{ ...select("dz", "Ordnungszahl Z", DELTA_Z), value: 2 },
	],
	readouts: [
		{ key: "eq", label: "Deine Gleichung", emphasis: true, compute: (v) => {
			if (!v.n) return "–";
			const n = NUCLIDES[v.n];
			const d = daughter(v.n, v.da, v.dz);
			const symbol = d.symbol || "?";
			const particle = v.da === 1 ? " + He‑4 (α)" : v.dz === 3 ? " + Elektron (β)" : " + ?";
			return `${n.name} (Z = ${n.z}) → ${symbol}‑${d.a} (Z = ${d.z})${particle}`;
		} },
		{ key: "check", label: "Prüfung", compute: (v) => (!v.n ? "–" : daughter(v.n, v.da, v.dz).right ? "richtig: " + NUCLIDES[v.n].decay + "-Zerfall zu " + realDaughter(v.n) : NUCLIDES[v.n].name + " ist ein " + NUCLIDES[v.n].decay + "-Strahler; prüfe die Regeln") },
	],
	goals: [
		goal("radium", "Stelle die Gleichung für den Alphazerfall von Radium‑226 richtig auf.", (v) => v.n === 1 && daughter(1, v.da, v.dz).right),
		goal("carbon", "Stelle die Gleichung für den Betazerfall von Kohlenstoff‑14 richtig auf.", (v) => v.n === 4 && daughter(4, v.da, v.dz).right),
		goal("iodine", "Stelle die Gleichung für den Betazerfall von Iod‑131 richtig auf.", (v) => v.n === 6 && daughter(6, v.da, v.dz).right),
	],
};

const halfLifeLab: LabDefinition = {
	kind: "half-life",
	title: "Die Zerfallskurve",
	intro: "Wähle einen radioaktiven Stoff und lass Zeit vergehen. Von 1000 Kernen zerfällt in jeder Halbwertszeit die Hälfte; welcher Kern als Nächstes zerfällt, ist Zufall.",
	params: [select("s", "Stoff", HALF_LIVES.map((h) => h.name)), slider("t", "vergangene Halbwertszeiten", 0, 6, 0, "", 0.5)],
	readouts: [
		{ key: "left", label: "noch nicht zerfallene Kerne", digits: 0, emphasis: true, compute: (v) => nucleiLeft(v.t) },
		{ key: "time", label: "vergangene Zeit", compute: (v) => fmt(v.t * HALF_LIVES[v.s].value, 1) + " " + HALF_LIVES[v.s].unit },
		{ key: "activity", label: "Aktivität (Start 8000 Bq)", unit: "Bq", digits: 0, compute: (v) => 8000 * 0.5 ** v.t },
	],
	goals: [
		goal("half", "Warte, bis die Hälfte der Kerne zerfallen ist.", (v) => v.t === 1),
		goal("eighth", "Warte, bis nur noch ein Achtel übrig ist.", (v) => v.t === 3),
		goal("rest", "Zeige: Auch nach sechs Halbwertszeiten ist noch Strahlung da.", (v) => v.t === 6),
	],
};

const datingLab: LabDefinition = {
	kind: "dating",
	title: "Altersbestimmung mit der C14-Methode",
	intro: "Lebewesen nehmen Kohlenstoff‑14 auf, solange sie leben. Danach zerfällt er mit einer Halbwertszeit von 5730 Jahren. Stelle ein, wie viel Prozent des ursprünglichen C‑14 ein Fund noch enthält.",
	params: [slider("p", "verbliebener Anteil C‑14", 1, 100, 100, "%")],
	readouts: [
		{ key: "age", label: "Alter des Fundes", unit: "Jahre", digits: 0, emphasis: true, compute: (v) => c14Age(v.p) },
		{ key: "halves", label: "Halbwertszeiten", digits: 1, compute: (v) => Math.log2(100 / v.p) },
	],
	goals: [
		goal("half", "Datiere einen Fund, der noch etwa die Hälfte seines C‑14 hat (48 bis 52 %).", (v) => v.p >= 48 && v.p <= 52),
		goal("oetzi", "Finde den Anteil für die Gletschermumie „Ötzi“: etwa 5000 bis 5500 Jahre alt.", (v) => c14Age(v.p) >= 5000 && c14Age(v.p) <= 5500),
		goal("quarter", "Datiere einen Fund, der etwa zwei Halbwertszeiten alt ist (23 bis 27 % C‑14).", (v) => v.p >= 23 && v.p <= 27),
	],
};

export const STAGE_RADIOAKTIVITAET = makeStage(
	{
		id: "radioaktivitaet",
		stageNumber: 8,
		title: "Radioaktivität",
		subtitle: "Nachweis, Strahlungsarten, Zerfall, Halbwertszeit, Nutzen und Risiken",
		icon: "☢️",
		accent: "#946200",
		badgeTitle: "Strahlenschutz-Expertin und Strahlenschutz-Experte",
		lehrplanLabel: "NT9 · 4.1 Grundlagen der Radioaktivität",
	},
	[
		{
			id: "radioaktivitaet",
			title: "Natürliche und künstliche Radioaktivität",
			subtitle: "Unterscheide natürliche und künstliche Radioaktivität und beschreibe, wie man Strahlung nachweist.",
			section: "4.1",
			why: "Radioaktive Strahlung ist überall: im Gestein, in der Luft, in deinem eigenen Körper. Man sieht, hört und riecht sie nicht. Darum braucht man Geräte, um sie nachzuweisen.",
			text: [
				"Manche Atomkerne sind instabil. Sie zerfallen von selbst und senden dabei Strahlung aus: <strong>Radioaktivität</strong>. 1896 entdeckte <strong>Henri Becquerel</strong>, dass Uransalz eine eingepackte Fotoplatte schwärzt. <strong>Marie und Pierre Curie</strong> fanden 1898 die stark strahlenden Elemente Polonium und Radium und prägten den Begriff Radioaktivität.",
				"<strong>Natürliche Radioaktivität</strong> stammt aus Gestein (z. B. Granit), aus dem Edelgas Radon im Boden und in Kellern, aus Kalium in Lebensmitteln und im Körper, aus Kohlenstoff‑14 und aus der kosmischen Strahlung. <strong>Künstliche Radioaktivität</strong> entsteht durch den Menschen: in Kernkraftwerken, bei der Herstellung von Präparaten für Medizin und Technik und durch frühere Atombombentests.",
				"<strong>Nachweis</strong>: Das <strong>Geiger-Müller-Zählrohr</strong> zählt Strahlungsteilchen als Knacken oder Impulse pro Minute. <strong>Fotopapier</strong> wird durch Strahlung geschwärzt. In der <strong>Nebelkammer</strong> hinterlassen Teilchen kurze Nebelspuren. Ohne Quelle misst das Zählrohr die <strong>Nullrate</strong>, die natürliche Umgebungsstrahlung; sie muss von jeder Messung abgezogen werden.",
			],
			example: "Ohne Quelle zählt das Zählrohr im Modell 20 Impulse pro Minute (Nullrate). Ein Granitstein in 4 cm Abstand ergibt 35 Impulse pro Minute. Von ihm selbst stammen also 35 − 20 = 15 Impulse pro Minute.",
			rule: "Instabile Kerne zerfallen und senden Strahlung aus. Natürliche Radioaktivität kommt aus Gestein, Luft, Nahrung und Weltall, künstliche aus Kernkraftwerken, Medizin und Technik. Nachweis mit Zählrohr, Fotopapier oder Nebelkammer; die Nullrate wird abgezogen.",
			formulas: [
				{ name: "Zählrate der Quelle", html: "Zählrate der Quelle = Messwert − Nullrate", quantities: "in Impulsen pro Minute" },
				{ name: "Nachweisgeräte", html: "Geiger-Müller-Zählrohr · Fotopapier · Nebelkammer", quantities: "zählt · schwärzt · zeigt Spuren" },
			],
			quiz: { q: "Warum zählt ein Zählrohr auch ohne radioaktive Quelle Impulse?", right: "Es misst die natürliche Umgebungsstrahlung (Nullrate).", wrong: ["Weil es kaputt ist", "Weil es selbst radioaktiv ist"], why: "Strahlung aus Gestein, Luft und Weltall ist überall." },
			lab: detectorLab,
			exercises: [
				{
					id: "nullrate",
					make: (rng, level) => {
						if (level === 1) {
							const zero = rng.pick([18, 20, 24]);
							const net = rng.pick([15, 40, 120]);
							return numberTask(level, {
								prompt: `Ein Zählrohr misst mit einer Probe ${zero + net} Impulse pro Minute, ohne Probe ${zero}. Wie viele Impulse pro Minute stammen von der Probe?`,
								given: [`mit Probe: ${zero + net} Impulse pro Minute`, `Nullrate: ${zero} Impulse pro Minute`],
								hint: "Zählrate der Probe = Messwert − Nullrate",
								answer: net,
								unit: "Impulse pro Minute",
								digits: 0,
								steps: ["Nullrate abziehen.", `${zero + net} − ${zero}`, `<strong>${net} Impulse pro Minute</strong>`],
								slips: [{ value: zero + net, hint: "Ziehe die Nullrate der Umgebung ab." }],
							});
						}
						const zero = rng.pick([20, 25, 30]);
						const minutes = rng.pick([5, 10]);
						const net = rng.pick([12, 30, 60]);
						return numberTask(level, {
							prompt: `Ohne Probe zählt ein Zählrohr ${zero} Impulse pro Minute. Mit einer Probe Kalidünger zählt es in ${minutes} Minuten insgesamt ${(zero + net) * minutes} Impulse. Wie viele Impulse pro Minute stammen vom Dünger?`,
							given: [`Nullrate ${zero} Impulse pro Minute`, `${(zero + net) * minutes} Impulse in ${minutes} min`],
							hint: "",
							answer: net,
							unit: "Impulse pro Minute",
							digits: 0,
							steps: [`Messwert pro Minute: ${(zero + net) * minutes} : ${minutes} = ${zero + net}`, `${zero + net} − ${zero}`, `<strong>${net} Impulse pro Minute</strong>`],
							slips: [{ value: zero + net, hint: "Ziehe noch die Nullrate ab." }, { value: (zero + net) * minutes - zero, hint: "Rechne erst auf eine Minute um." }],
						});
					},
				},
				choicePool("natuerlich-kuenstlich", "natürlich: Gestein, Radon, Nahrung, Weltall · künstlich: Kernkraftwerk, Medizin, Technik", [
					{ q: "Welche Quelle ist natürlich radioaktiv?", right: "Granitgestein", wrong: ["ein Präparat aus der Klinik", "Abfall aus einem Kernkraftwerk"], why: "Es enthält von Natur aus Uran und Thorium." },
					{ q: "Wer entdeckte 1896 die Radioaktivität?", right: "Henri Becquerel", wrong: ["Otto Hahn", "Gregor Mendel"], why: "Uransalz schwärzte seine Fotoplatte." },
					{ q: "Welches Gerät macht Spuren von Strahlungsteilchen sichtbar?", right: "die Nebelkammer", wrong: ["das Thermometer", "das Mikroskop"], why: "Die Teilchen hinterlassen kurze Nebelstreifen." },
				], [
					{ q: "Warum lüftet man in manchen Gegenden Keller regelmäßig?", right: "Das radioaktive Edelgas Radon aus dem Boden sammelt sich dort.", wrong: ["Weil Keller Strahlung erzeugen", "Weil Radon Sauerstoff verbraucht"], why: "Radon ist eine wichtige natürliche Strahlenquelle." },
					{ q: "Was entdeckten Marie und Pierre Curie?", right: "die stark strahlenden Elemente Polonium und Radium", wrong: ["die Kernspaltung", "das Zählrohr"], why: "Sie prägten den Begriff Radioaktivität." },
					{ q: "Warum ist auch dein Körper schwach radioaktiv?", right: "Er enthält natürliche radioaktive Kerne, z. B. Kalium‑40 und Kohlenstoff‑14.", wrong: ["Weil er Strahlung speichert", "Das stimmt nicht."], why: "Sie kommen mit der Nahrung in den Körper." },
				]),
				choicePool("nachweis-strahlung", "Zählrohr zählt, Fotopapier schwärzt, Nebelkammer zeigt Spuren", [
					{ q: "Was zeigt ein Geiger-Müller-Zählrohr an?", right: "Impulse pro Zeit, oft als Knacken", wrong: ["die Temperatur der Quelle", "die Farbe der Strahlung"], why: "Jedes Teilchen löst einen Impuls aus." },
					{ q: "Wie wies Becquerel die Strahlung nach?", right: "mit einer Fotoplatte, die geschwärzt wurde", wrong: ["mit einem Zählrohr", "mit einem Thermometer"], why: "Das Zählrohr gab es damals noch nicht." },
					{ q: "Was ist die Nullrate?", right: "die Zählrate ohne Quelle, aus der Umgebung", wrong: ["eine Messung bei 0 °C", "die Zählrate einer kaputten Quelle"], why: "Sie wird von Messwerten abgezogen." },
				], [
					{ q: "Warum braucht man ein Messgerät, um Radioaktivität zu bemerken?", right: "Der Mensch hat kein Sinnesorgan für diese Strahlung.", wrong: ["Weil Strahlung zu laut ist", "Weil sie nur nachts auftritt"], why: "Man sieht, hört, riecht und fühlt sie nicht." },
					{ q: "Warum nimmt die Zählrate ab, wenn du das Zählrohr von der Quelle entfernst?", right: "Die Strahlung verteilt sich auf eine größere Fläche.", wrong: ["Weil die Quelle weniger strahlt", "Weil die Luft sie heizt"], why: "Abstand halten schützt." },
					{ q: "Welches Gerät liefert eine Zahl, mit der man zwei Proben vergleichen kann?", right: "das Zählrohr", wrong: ["das Fotopapier", "die Nebelkammer"], why: "Es misst Impulse pro Minute." },
				]),
			],
			done: "Du unterscheidest natürliche und künstliche Radioaktivität und weist Strahlung nach.",
		},
		{
			id: "strahlungsarten",
			title: "Alpha-, Beta- und Gammastrahlung",
			subtitle: "Beschreibe Entstehung und Eigenschaften radioaktiver Strahlung und angemessene Abschirmung.",
			section: "4.1",
			why: "Ein Blatt Papier schützt vor Alphastrahlung, gegen Gammastrahlung braucht man dicke Bleiwände. Wer weiß, welche Strahlung es ist, kann sich richtig schützen.",
			text: [
				"Ein Atomkern besteht aus <strong>Protonen</strong> und <strong>Neutronen</strong>. Atome eines Elements mit verschieden vielen Neutronen heißen <strong>Isotope</strong>, z. B. Kohlenstoff‑12 und Kohlenstoff‑14. Manche Isotope sind instabil und zerfallen: Der Kern wandelt sich um und sendet dabei Strahlung aus.",
				"<strong>Alphastrahlung (α)</strong> besteht aus Heliumkernen (2 Protonen, 2 Neutronen). Sie kommt in Luft nur wenige Zentimeter weit und wird schon von Papier oder der Haut aufgehalten; gelangt ein Alphastrahler aber in den Körper, z. B. eingeatmet, schädigt sie Zellen stark. <strong>Betastrahlung (β)</strong> besteht aus schnellen Elektronen aus dem Kern; ein paar Millimeter Aluminium halten sie auf. <strong>Gammastrahlung (γ)</strong> ist energiereiche elektromagnetische Strahlung; sie lässt sich mit Blei oder Beton nur schwächen, nie ganz abhalten.",
				"Radioaktive Strahlung ist <strong>ionisierend</strong>: Sie kann Moleküle in Zellen zerstören und das Erbgut verändern. Schutz nach der <strong>3-A-Regel</strong>: <strong>Abstand</strong> halten, <strong>Abschirmung</strong> verwenden, <strong>Aufenthaltsdauer</strong> kurz halten. Und: radioaktive Stoffe nicht einatmen, essen oder berühren.",
			],
			example: "Ein Zählrohr misst vor einem Präparat ohne Hindernis viele Impulse. Mit einem Blatt Papier bleibt die Zählrate fast gleich, mit 3 mm Aluminium sinkt sie stark, mit Blei sinkt sie weiter, aber nicht auf die Nullrate. Das Präparat sendet also Beta- und Gammastrahlung aus, aber kaum Alphastrahlung.",
			rule: "α: Heliumkerne, von Papier gestoppt. β: Elektronen, von wenigen Millimetern Aluminium gestoppt. γ: energiereiche Strahlung, von Blei nur geschwächt. Schutz: Abstand, Abschirmung, kurze Aufenthaltsdauer.",
			formulas: [
				{ name: "Abschirmung", html: "α: Papier · β: wenige mm Aluminium · γ: Blei, Beton (nur Schwächung)", quantities: "" },
				{ name: "3-A-Regel", html: "Abstand · Abschirmung · Aufenthaltsdauer", quantities: "Schutz vor Strahlung" },
			],
			quiz: { q: "Welche Strahlung wird schon von einem Blatt Papier aufgehalten?", right: "Alphastrahlung", wrong: ["Betastrahlung", "Gammastrahlung"], why: "Die schweren Heliumkerne kommen nicht weit." },
			lab: typesLab,
			exercises: [
				choicePool("arten", "α Papier · β Aluminium · γ Blei", [
					{ q: "Woraus besteht Betastrahlung?", right: "aus schnellen Elektronen aus dem Atomkern", wrong: ["aus Heliumkernen", "aus Licht"], why: "Ein Neutron wandelt sich dabei in ein Proton um." },
					{ q: "Welche Strahlung hat die größte Reichweite?", right: "Gammastrahlung", wrong: ["Alphastrahlung", "Betastrahlung"], why: "Sie lässt sich nur schwächen." },
					{ q: "Was sind Isotope?", right: "Atome eines Elements mit verschieden vielen Neutronen", wrong: ["Atome verschiedener Elemente", "Moleküle aus zwei Atomen"], why: "Zum Beispiel C‑12 und C‑14." },
				], [
					{ q: "Warum ist ein eingeatmeter Alphastrahler besonders gefährlich?", right: "Im Körper trifft die Strahlung Zellen direkt und schädigt sie stark.", wrong: ["Weil Alphastrahlung Blei durchdringt", "Weil sie im Körper zu Gammastrahlung wird"], why: "Außen schützt die Haut, innen nicht." },
					{ q: "Ein Präparat: Papier ändert nichts, Aluminium stoppt fast alles. Welche Strahlung sendet es?", right: "Betastrahlung", wrong: ["Alphastrahlung", "Gammastrahlung"], why: "Gamma käme durch Aluminium hindurch." },
					{ q: "Warum heißt die Strahlung ionisierend?", right: "Sie kann Atome und Moleküle verändern und so Zellen und Erbgut schädigen.", wrong: ["Weil sie aus Ionen in der Luft besteht", "Weil sie nur Metalle trifft"], why: "Darum ist Schutz wichtig." },
				]),
				{
					id: "abschirmung",
					make: (rng, level) => {
						if (level === 1) {
							const rate = rng.pick([400, 800, 1200]);
							return numberTask(level, {
								prompt: `Hinter einer Bleiplatte kommen 10 % einer Gammastrahlung an. Ohne Platte zählt das Zählrohr ${rate} Impulse pro Minute (ohne Nullrate). Wie viele sind es mit Platte?`,
								given: [`${rate} Impulse pro Minute`, "10 % kommen durch"],
								hint: "10 % = ein Zehntel: Zählrate : 10",
								answer: rate / 10,
								unit: "Impulse pro Minute",
								digits: 0,
								steps: ["10 % von der Zählrate.", `${rate} : 10`, `<strong>${rate / 10} Impulse pro Minute</strong>`],
							});
						}
						const rate = rng.pick([800, 1600, 3200]);
						const plates = rng.pick([2, 3]);
						return numberTask(level, {
							prompt: `Jede Bleiplatte halbiert im Modell eine Gammastrahlung. Ohne Blei werden ${fmt(rate, 0)} Impulse pro Minute gezählt (ohne Nullrate). Wie viele sind es hinter ${plates} Platten?`,
							given: [`${fmt(rate, 0)} Impulse pro Minute`, `${plates} Platten, jede halbiert`],
							hint: "",
							answer: rate / 2 ** plates,
							unit: "Impulse pro Minute",
							digits: 0,
							steps: [`${plates}-mal halbieren`, `${fmt(rate, 0)} : ${2 ** plates}`, `<strong>${fmt(rate / 2 ** plates, 0)} Impulse pro Minute</strong>: weniger, aber nie null`],
							slips: [{ value: rate / (2 * plates), hint: "Jede Platte halbiert das, was ankommt: Teile mehrmals durch 2." }],
						});
					},
				},
				choicePool("schutz", "Abstand, Abschirmung, Aufenthaltsdauer", [
					{ q: "Was bedeutet die 3-A-Regel?", right: "Abstand, Abschirmung, kurze Aufenthaltsdauer", wrong: ["Atmen, Anfassen, Abwaschen", "Alpha, Aluminium, Atom"], why: "So verringert man die Strahlenbelastung." },
					{ q: "Womit schützt sich das Personal beim Röntgen in der Praxis?", right: "mit Bleischürzen und Bleiwänden", wrong: ["mit Papier", "mit Sonnencreme"], why: "Blei schwächt energiereiche Strahlung." },
					{ q: "Was gilt für den Umgang mit radioaktiven Präparaten in der Schule?", right: "nur mit Zange anfassen, nicht essen und trinken, Abstand halten", wrong: ["mit bloßen Händen anfassen", "in die Tasche stecken"], why: "So gelangt nichts in den Körper." },
				], [
					{ q: "Ein Arbeiter muss an eine Gammaquelle. Was hilft am meisten, wenn er keine dickere Wand hat?", right: "Abstand vergrößern und so kurz wie möglich bleiben", wrong: ["ein Blatt Papier vorhalten", "die Quelle anfassen, um sie wegzutragen"], why: "Zwei der drei A." },
					{ q: "Warum reicht Aluminium als Abschirmung für einen Gammastrahler nicht?", right: "Gammastrahlung dringt durch dünnes Aluminium fast ungeschwächt.", wrong: ["Weil Aluminium selbst strahlt", "Weil Aluminium schmilzt"], why: "Man braucht Blei oder Beton." },
					{ q: "Warum ist Gammastrahlung von außen gefährlicher als Alphastrahlung von außen?", right: "Sie durchdringt die Haut und erreicht innere Organe.", wrong: ["Weil sie aus Heliumkernen besteht", "Weil sie langsamer ist"], why: "Alpha bleibt in der Hornhaut stecken." },
				]),
			],
			done: "Du unterscheidest Alpha-, Beta- und Gammastrahlung und wählst den passenden Schutz.",
		},
		{
			id: "zerfallsgleichungen",
			title: "Zerfallsgleichungen",
			subtitle: "Stelle Alpha- und Betazerfälle mit Reaktionsgleichungen dar.",
			section: "4.1",
			tracks: ["M"],
			why: "Aus Radium wird Radon, aus Kohlenstoff‑14 wird Stickstoff. Mit zwei einfachen Regeln kannst du vorhersagen, was aus einem zerfallenden Kern wird.",
			text: [
				"Ein Kern wird durch zwei Zahlen beschrieben: die <strong>Massenzahl A</strong> (Protonen + Neutronen, oben) und die <strong>Ordnungszahl Z</strong> (Protonen, unten). Die Ordnungszahl legt das Element fest. Radium‑226: A = 226, Z = 88, geschrieben <sup>226</sup><sub>88</sub>Ra.",
				"<strong>Alphazerfall</strong>: Der Kern gibt einen Heliumkern <sup>4</sup><sub>2</sub>He ab. Die Massenzahl sinkt um 4, die Ordnungszahl um 2; es entsteht ein anderes Element. <sup>226</sup><sub>88</sub>Ra → <sup>222</sup><sub>86</sub>Rn + <sup>4</sup><sub>2</sub>He.",
				"<strong>Betazerfall</strong>: Im Kern wandelt sich ein Neutron in ein Proton und ein Elektron um; das Elektron verlässt den Kern. Die Massenzahl bleibt gleich, die Ordnungszahl steigt um 1. <sup>14</sup><sub>6</sub>C → <sup>14</sup><sub>7</sub>N + Elektron. <strong>Gammastrahlung</strong> wird oft zusätzlich abgegeben; sie ändert A und Z nicht. In jeder Gleichung stimmen die Summen von A und Z links und rechts überein.",
			],
			example: "Iod‑131 (Z = 53) ist ein Betastrahler. A bleibt 131, Z wird 53 + 1 = 54. Im Periodensystem ist Z = 54 Xenon: <sup>131</sup><sub>53</sub>I → <sup>131</sup><sub>54</sub>Xe + Elektron. Probe: links A = 131, rechts 131 + 0; Z links 53, rechts 54 − 1 (Elektron) = 53.",
			rule: "Alphazerfall: A − 4, Z − 2, ein Heliumkern wird frei. Betazerfall: A bleibt, Z + 1, ein Elektron wird frei. Die Ordnungszahl bestimmt das neue Element; A und Z sind auf beiden Seiten gleich.",
			formulas: [
				{ name: "Alphazerfall", html: "<sup>A</sup><sub>Z</sub>X → <sup>A−4</sup><sub>Z−2</sub>Y + <sup>4</sup><sub>2</sub>He", quantities: "A Massenzahl, Z Ordnungszahl" },
				{ name: "Betazerfall", html: "<sup>A</sup><sub>Z</sub>X → <sup>A</sup><sub>Z+1</sub>Y + Elektron", quantities: "ein Neutron wird zum Proton" },
			],
			quiz: { q: "Was entsteht beim Alphazerfall von Uran‑238 (Z = 92)?", right: "Thorium‑234 (Z = 90)", wrong: ["Uran‑234 (Z = 92)", "Neptunium‑238 (Z = 93)"], why: "A − 4 = 234, Z − 2 = 90." },
			lab: decayLab,
			exercises: [
				{
					id: "alpha",
					make: (rng, level) => {
						const n = rng.pick([1, 2, 3]);
						const nu = NUCLIDES[n];
						if (level === 1) {
							return numberTask(level, {
								prompt: `${nu.name} (Z = ${nu.z}) ist ein Alphastrahler. Welche Massenzahl hat der Tochterkern?`,
								given: [`A = ${nu.a}`, `Z = ${nu.z}`, "Alphazerfall"],
								hint: "Alphazerfall: Massenzahl − 4",
								answer: nu.a - 4,
								unit: "",
								digits: 0,
								label: "A =",
								steps: ["Ein Heliumkern mit A = 4 geht weg.", `${nu.a} − 4`, `<strong>${nu.a - 4}</strong> (${realDaughter(n)})`],
								slips: [{ value: nu.a - 2, hint: "Die Massenzahl sinkt um 4, die Ordnungszahl um 2." }],
							});
						}
						return numberTask(level, {
							prompt: `${nu.name} zerfällt durch Alphastrahlung. Welche Ordnungszahl hat der neue Kern, wenn ${nu.name.split("‑")[0]} die Ordnungszahl ${nu.z} hat?`,
							given: [`Z = ${nu.z}`],
							hint: "",
							answer: nu.z - 2,
							unit: "",
							digits: 0,
							label: "Z =",
							steps: ["Zwei Protonen gehen mit dem Heliumkern weg.", `${nu.z} − 2`, `<strong>${nu.z - 2}</strong> (${realDaughter(n)})`],
							slips: [{ value: nu.z - 4, hint: "Die Ordnungszahl sinkt nur um 2; um 4 sinkt die Massenzahl." }],
						});
					},
				},
				{
					id: "beta",
					make: (rng, level) => {
						const n = rng.pick([4, 5, 6]);
						const nu = NUCLIDES[n];
						if (level === 1) {
							return numberTask(level, {
								prompt: `${nu.name} (Z = ${nu.z}) ist ein Betastrahler. Welche Ordnungszahl hat der Tochterkern?`,
								given: [`A = ${nu.a}`, `Z = ${nu.z}`, "Betazerfall"],
								hint: "Betazerfall: Ordnungszahl + 1, Massenzahl gleich",
								answer: nu.z + 1,
								unit: "",
								digits: 0,
								label: "Z =",
								steps: ["Ein Neutron wird zum Proton.", `${nu.z} + 1`, `<strong>${nu.z + 1}</strong> (${realDaughter(n)})`],
								slips: [{ value: nu.z - 1, hint: "Beim Betazerfall kommt ein Proton dazu." }],
							});
						}
						return numberTask(level, {
							prompt: `Beim Betazerfall von ${nu.name} entsteht ${realDaughter(n)}. Wie viele Neutronen hat der Tochterkern? (Neutronen = A − Z)`,
							given: [`Mutterkern: A = ${nu.a}, Z = ${nu.z}`],
							hint: "",
							answer: nu.a - nu.z - 1,
							unit: "",
							digits: 0,
							label: "Neutronen",
							steps: [`Tochterkern: A = ${nu.a}, Z = ${nu.z + 1}`, `${nu.a} − ${nu.z + 1}`, `<strong>${nu.a - nu.z - 1}</strong>: ein Neutron weniger als vorher`],
							slips: [{ value: nu.a - nu.z, hint: "Das ist die Neutronenzahl des Mutterkerns; ein Neutron wurde zum Proton." }],
						});
					},
				},
				choicePool("regeln-zerfall", "α: A − 4, Z − 2 · β: A gleich, Z + 1", [
					{ q: "Was gibt die Ordnungszahl Z an?", right: "die Zahl der Protonen", wrong: ["die Zahl der Neutronen", "die Masse in Gramm"], why: "Sie bestimmt das Element." },
					{ q: "Was ändert sich beim Betazerfall?", right: "Die Ordnungszahl steigt um 1.", wrong: ["Die Massenzahl sinkt um 4.", "Nichts."], why: "Ein Neutron wird zum Proton." },
					{ q: "Welches Teilchen gibt ein Alphastrahler ab?", right: "einen Heliumkern", wrong: ["ein Elektron", "ein Neutron"], why: "2 Protonen und 2 Neutronen." },
				], [
					{ q: "Warum ändert Gammastrahlung das Element nicht?", right: "Sie trägt keine Protonen oder Neutronen weg.", wrong: ["Weil sie aus Heliumkernen besteht", "Weil sie die Ordnungszahl erhöht"], why: "Sie gibt nur Energie ab." },
					{ q: "Warum entsteht beim Alphazerfall ein anderes Element?", right: "Die Zahl der Protonen ändert sich.", wrong: ["Weil die Massenzahl gleich bleibt", "Weil Elektronen dazukommen"], why: "Z legt das Element fest." },
					{ q: "Wie prüfst du eine Zerfallsgleichung?", right: "Die Summen von A und von Z müssen links und rechts gleich sein.", wrong: ["Rechts muss mehr stehen.", "Nur die Symbole müssen gleich sein."], why: "Kein Teilchen geht verloren." },
				]),
			],
			done: "Du stellst Gleichungen für Alpha- und Betazerfälle auf und prüfst sie.",
		},
		{
			id: "halbwertszeit",
			title: "Halbwertszeit und Zerfallskurve",
			subtitle: "Nutze Halbwertszeiten und Zerfallskurven für Aussagen über den Zerfall radioaktiver Stoffe.",
			section: "4.1",
			why: "Manche radioaktiven Stoffe sind nach Tagen fast verschwunden, andere strahlen noch nach Jahrtausenden. Die Halbwertszeit sagt dir, wie lange.",
			text: [
				"Welcher Kern als Nächstes zerfällt, ist Zufall. Bei sehr vielen Kernen gilt aber eine feste Regel: Nach einer bestimmten Zeit, der <strong>Halbwertszeit</strong>, ist die Hälfte der Kerne zerfallen. Nach zwei Halbwertszeiten ist noch ein Viertel übrig, nach drei ein Achtel und so weiter. Ganz null wird es nie.",
				"Die <strong>Zerfallskurve</strong> zeigt die Zahl der noch nicht zerfallenen Kerne über der Zeit: Sie fällt erst steil und dann immer flacher. Jeder Stoff hat seine eigene Halbwertszeit: Radon‑222 etwa 3,8 Tage, Iod‑131 etwa 8 Tage, Cäsium‑137 etwa 30 Jahre, Kohlenstoff‑14 etwa 5730 Jahre, Uran‑238 Milliarden Jahre.",
				"Die <strong>Aktivität A</strong> gibt an, wie viele Kerne pro Sekunde zerfallen. Einheit: <strong>1 Becquerel (Bq) = 1 Kernzerfall pro Sekunde</strong>. Mit den Kernen halbiert sich auch die Aktivität in jeder Halbwertszeit. Stoffe mit kurzer Halbwertszeit strahlen heftig, aber kurz; Stoffe mit langer Halbwertszeit strahlen schwächer, aber sehr lange. Darum muss Atommüll für sehr lange Zeit sicher gelagert werden.",
			],
			example: "Eine Klinik erhält Iod‑131 mit 8000 Bq (Halbwertszeit 8 Tage). Nach 8 Tagen sind es 4000 Bq, nach 16 Tagen 2000 Bq, nach 24 Tagen 1000 Bq. Von 1000 Kernen sind nach drei Halbwertszeiten noch 1000 : 8 = 125 übrig.",
			rule: "In jeder Halbwertszeit zerfällt die Hälfte der noch vorhandenen Kerne. Nach n Halbwertszeiten ist der Anteil (1/2)<sup>n</sup> übrig. Die Aktivität in Becquerel (1 Bq = 1 Zerfall pro Sekunde) halbiert sich ebenso.",
			formulas: [
				{ name: "Zerfallsgesetz", html: "N = N<sub>0</sub> · (1/2)<sup>n</sup>", quantities: "N₀ Kerne am Anfang, n Zahl der Halbwertszeiten" },
				{ name: "Aktivität", html: "1 Bq = 1 Kernzerfall pro Sekunde", quantities: "halbiert sich in jeder Halbwertszeit" },
			],
			quiz: { q: "Wie viel ist von einem radioaktiven Stoff nach zwei Halbwertszeiten noch übrig?", right: "ein Viertel", wrong: ["nichts", "die Hälfte"], why: "1/2 · 1/2 = 1/4." },
			lab: halfLifeLab,
			exercises: [
				{
					id: "rest",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.int(1, 4);
							const start = rng.pick([800, 1600, 3200]);
							return numberTask(level, {
								prompt: `Ein Präparat hat ${fmt(start, 0)} Bq. Wie groß ist die Aktivität nach ${n} Halbwertszeiten?`,
								given: [`${fmt(start, 0)} Bq`, `${n} Halbwertszeiten`],
								hint: "In jeder Halbwertszeit halbieren: Start : 2 hoch n",
								answer: start / 2 ** n,
								unit: "Bq",
								digits: 0,
								steps: [`${n}-mal halbieren`, `${fmt(start, 0)} : ${2 ** n}`, `<strong>${fmt(start / 2 ** n, 0)} Bq</strong>`],
								slips: [{ value: start - (start / 2) * n, hint: "Es zerfällt jedes Mal die Hälfte des Rests, nicht des Anfangs." }],
							});
						}
						const h = rng.pick(HALF_LIVES.filter((x) => x.unit === "Tage" && x.value === 8));
						const n = rng.int(2, 5);
						const start = rng.pick([4000, 8000, 16000]);
						return numberTask(level, {
							prompt: `${h.name} hat eine Halbwertszeit von ${h.value} Tagen. Eine Probe hat ${fmt(start, 0)} Bq. Welche Aktivität hat sie nach ${n * h.value} Tagen?`,
							given: [`Halbwertszeit ${h.value} Tage`, `${fmt(start, 0)} Bq`, `${n * h.value} Tage`],
							hint: "",
							answer: start / 2 ** n,
							unit: "Bq",
							digits: 0,
							steps: [`${n * h.value} Tage : ${h.value} Tage = ${n} Halbwertszeiten`, `${fmt(start, 0)} : ${2 ** n}`, `<strong>${fmt(start / 2 ** n, 0)} Bq</strong>`],
							slips: [{ value: start / 2 ** (n * h.value), hint: "Rechne erst aus, wie viele Halbwertszeiten vergangen sind." }],
						});
					},
				},
				{
					id: "dauer",
					make: (rng, level) => {
						const n = rng.int(2, 5);
						if (level === 1) {
							const t = rng.pick([8, 30]);
							const unit = t === 8 ? "Tage" : "Jahre";
							return numberTask(level, {
								prompt: `Die Halbwertszeit eines Stoffes beträgt ${t} ${unit}. Nach wie vielen ${unit}n ist nur noch 1/${2 ** n} übrig?`,
								given: [`Halbwertszeit ${t} ${unit}`, `Rest 1/${2 ** n}`],
								hint: `1/${2 ** n} = (1/2)<sup>${n}</sup>: also ${n} Halbwertszeiten`,
								answer: n * t,
								unit,
								digits: 0,
								steps: [`1/${2 ** n} sind ${n} Halbierungen.`, `${n} · ${t}`, `<strong>${n * t} ${unit}</strong>`],
								slips: [{ value: 2 ** n * t, hint: "Zähle die Halbierungen, nicht den Bruch." }],
							});
						}
						const start = 2 ** n * 100;
						return numberTask(level, {
							prompt: `Cäsium‑137 (Halbwertszeit 30 Jahre) gelangte bei einem Unfall in den Boden. Eine Probe hatte damals ${fmt(start, 0)} Bq, heute 100 Bq. Wie viele Jahre sind vergangen?`,
							given: [`damals ${fmt(start, 0)} Bq`, "heute 100 Bq", "Halbwertszeit 30 Jahre"],
							hint: "",
							answer: 30 * n,
							unit: "Jahre",
							digits: 0,
							steps: [`${fmt(start, 0)} : 100 = ${2 ** n} = 2<sup>${n}</sup>, also ${n} Halbwertszeiten`, `${n} · 30 Jahre`, `<strong>${30 * n} Jahre</strong>`],
						});
					},
				},
				choicePool("kurve", "Hälfte, Viertel, Achtel … nie ganz null", [
					{ q: "Was ist die Halbwertszeit?", right: "die Zeit, nach der die Hälfte der Kerne zerfallen ist", wrong: ["die Zeit, nach der alles zerfallen ist", "die halbe Lebensdauer eines Menschen"], why: "Sie ist für jeden Stoff fest." },
					{ q: "Was bedeutet 1 Becquerel?", right: "ein Kernzerfall pro Sekunde", wrong: ["ein Kern pro Stunde", "ein Gramm Uran"], why: "Einheit der Aktivität." },
					{ q: "Wie sieht eine Zerfallskurve aus?", right: "erst steil, dann immer flacher fallend", wrong: ["eine gerade Linie bis null", "steigend"], why: "Es zerfällt immer die Hälfte des Rests." },
				], [
					{ q: "Warum benutzt man in der Medizin Stoffe mit kurzer Halbwertszeit?", right: "Sie strahlen nur kurz im Körper und sind bald abgeklungen.", wrong: ["Weil sie billiger sind", "Weil sie gar nicht strahlen"], why: "Die Strahlenbelastung bleibt gering." },
					{ q: "Warum ist Atommüll mit langen Halbwertszeiten ein großes Problem?", right: "Er strahlt Tausende von Jahren und muss so lange sicher gelagert werden.", wrong: ["Weil er sofort explodiert", "Weil er schnell verschwindet"], why: "Daher die Endlagersuche." },
					{ q: "Kann man vorhersagen, wann ein bestimmter Kern zerfällt?", right: "Nein, das ist Zufall; nur für viele Kerne gilt die Halbwertszeit.", wrong: ["Ja, genau nach einer Halbwertszeit", "Ja, wenn man ihn erhitzt"], why: "Es ist ein statistisches Gesetz." },
				]),
			],
			done: "Du nutzt Halbwertszeiten, Zerfallskurven und die Aktivität für Aussagen über radioaktiven Zerfall.",
		},
		{
			id: "strahlung-nutzen",
			title: "Radioaktivität in Medizin und Technik",
			subtitle: "Beschreibe Nutzen und Risiken radioaktiver Stoffe in Medizin und Technik.",
			section: "4.1",
			why: "Radioaktive Stoffe finden Krebs, zerstören Tumoren und verraten das Alter einer Mumie. Dieselbe Strahlung kann aber auch krank machen.",
			text: [
				"<strong>Medizin</strong>: In der <strong>Strahlendiagnostik</strong> bekommt ein Patient einen schwach radioaktiven Stoff mit kurzer Halbwertszeit; eine Kamera zeigt, wo er sich anreichert, z. B. Iod in der Schilddrüse. In der <strong>Strahlentherapie</strong> zerstört gezielte Strahlung Krebszellen; gesundes Gewebe wird so gut wie möglich geschont.",
				"<strong>Technik</strong>: Bei der <strong>Leckstellensuche</strong> gibt man einen radioaktiven Stoff in eine Rohrleitung und spürt mit dem Zählrohr auf, wo er austritt. Bei der <strong>Werkstoffprüfung</strong> durchleuchtet Gammastrahlung Schweißnähte und Bauteile, ohne sie zu zerstören. Die <strong>C14-Methode</strong> bestimmt das Alter von Funden aus Holz, Knochen oder Stoff: Lebewesen nehmen Kohlenstoff‑14 auf, nach dem Tod zerfällt er mit 5730 Jahren Halbwertszeit.",
				"<strong>Risiken</strong>: Strahlung kann Zellen töten oder ihr Erbgut verändern; Folgen können Krebs und Schäden bei Nachkommen sein. Die Wirkung auf den Menschen misst man in <strong>Sievert (Sv)</strong>, benannt nach dem Strahlenforscher <strong>Rolf Sievert</strong>; Alphastrahlung im Körper wirkt dabei stärker als Beta- oder Gammastrahlung. Nach dem Strahlenschutzgesetz (§ 80) darf ein Mensch der Bevölkerung durch genehmigte Tätigkeiten höchstens 1 Millisievert im Jahr zusätzlich erhalten; die natürliche Strahlung kommt dazu. Aktuelle Werte veröffentlicht das <a href=\"https://www.bfs.de/DE/themen/ion/umwelt/umwelt_node.html\" target=\"_blank\" rel=\"noopener\">Bundesamt für Strahlenschutz</a>.",
			],
			example: "Ein Holzstück aus einem Grab enthält noch 25 % des C‑14 eines lebenden Baumes. 25 % sind (1/2)², also sind zwei Halbwertszeiten vergangen: 2 · 5730 = 11.460 Jahre.",
			rule: "Radioaktive Stoffe helfen bei Diagnose und Therapie, bei Leck- und Werkstoffprüfung und bei der Altersbestimmung (C14-Methode). Ihre Strahlung kann Zellen und Erbgut schädigen; die Wirkung wird in Sievert gemessen, für die Bevölkerung gilt ein Grenzwert von 1 mSv pro Jahr aus Tätigkeiten.",
			formulas: [
				{ name: "C14-Methode", html: "Alter = n · 5730 Jahre", quantities: "n Zahl der Halbwertszeiten, aus dem Rest an C‑14" },
				{ name: "Wirkung auf den Menschen", html: "1 Sievert (Sv) = 1000 Millisievert (mSv)", quantities: "Grenzwert Bevölkerung: 1 mSv pro Jahr aus Tätigkeiten" },
			],
			quiz: { q: "Warum lässt sich mit C‑14 das Alter eines Knochens bestimmen?", right: "Nach dem Tod zerfällt das C‑14 mit bekannter Halbwertszeit, ohne nachgeliefert zu werden.", wrong: ["Weil Knochen mit dem Alter schwerer werden", "Weil C‑14 im Knochen entsteht"], why: "Der Rest an C‑14 zeigt die vergangene Zeit." },
			lab: datingLab,
			exercises: [
				{
					id: "c14",
					make: (rng, level) => {
						const n = rng.int(1, 4);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Ein Fund enthält noch ${fmt(100 / 2 ** n, 2)} % seines ursprünglichen C‑14. Das sind ${n} Halbwertszeiten. Wie alt ist er?`,
								given: [`${n} Halbwertszeiten`, "Halbwertszeit 5730 Jahre"],
								hint: "Alter = Zahl der Halbwertszeiten · 5730 Jahre",
								answer: 5730 * n,
								unit: "Jahre",
								digits: 0,
								steps: ["Halbwertszeiten mal 5730 Jahre.", `${n} · 5730`, `<strong>${fmt(5730 * n, 0)} Jahre</strong>`],
							});
						}
						return numberTask(level, {
							prompt: `Ein Stück Holz aus einer Ausgrabung enthält noch ${fmt(100 / 2 ** n, 2)} % des C‑14 eines lebenden Baumes. Wie alt ist das Holz?`,
							given: [`${fmt(100 / 2 ** n, 2)} % C‑14`, "Halbwertszeit 5730 Jahre"],
							hint: "",
							answer: 5730 * n,
							unit: "Jahre",
							digits: 0,
							steps: [`${fmt(100 / 2 ** n, 2)} % = (1/2)<sup>${n}</sup> · 100 %: ${n} Halbwertszeiten`, `${n} · 5730`, `<strong>${fmt(5730 * n, 0)} Jahre</strong>`],
							slips: [{ value: 5730, hint: "Zähle, wie oft sich der Anteil halbiert hat." }],
						});
					},
				},
				choicePool("anwendungen", "Diagnose, Therapie, Leckstellen, Werkstoffe, C14-Methode", [
					{ q: "Wozu dient die Strahlentherapie?", right: "Sie zerstört Krebszellen.", wrong: ["Sie heilt Knochenbrüche.", "Sie bestimmt das Alter von Funden."], why: "Gezielte Strahlung schädigt die Tumorzellen." },
					{ q: "Wie findet man mit Radioaktivität ein Leck in einer unterirdischen Leitung?", right: "Man gibt einen radioaktiven Stoff hinein und sucht mit dem Zählrohr, wo er austritt.", wrong: ["Man erhitzt die Leitung.", "Man gräbt alles auf."], why: "Die Zählrate steigt über dem Leck." },
					{ q: "Welche Halbwertszeit hat Kohlenstoff‑14?", right: "etwa 5730 Jahre", wrong: ["etwa 8 Tage", "etwa 30 Jahre"], why: "Darum eignet er sich für archäologische Funde." },
				], [
					{ q: "Warum kann man mit der C14-Methode keine Steine datieren?", right: "Steine waren nie Lebewesen und haben kein C‑14 aus der Luft aufgenommen.", wrong: ["Weil Steine zu schwer sind", "Weil C‑14 in Steinen nie zerfällt"], why: "Die Methode gilt für ehemals lebende Stoffe." },
					{ q: "Warum durchstrahlt man Schweißnähte mit Gammastrahlung?", right: "Man sieht Fehler im Inneren, ohne das Bauteil zu zerstören.", wrong: ["Weil Gammastrahlung Nähte schweißt", "Weil Gammastrahlung Rost entfernt"], why: "Zerstörungsfreie Werkstoffprüfung." },
					{ q: "Wieso nimmt man für die Schilddrüsen-Diagnose Iod?", right: "Die Schilddrüse reichert Iod an; so wird sie sichtbar.", wrong: ["Weil Iod nicht strahlt", "Weil Iod Knochen färbt"], why: "Der radioaktive Stoff geht genau dorthin." },
				]),
				choicePool("risiken", "Sievert misst die Wirkung, 1 mSv Grenzwert pro Jahr", [
					{ q: "In welcher Einheit misst man die Wirkung von Strahlung auf den Menschen?", right: "Sievert (Sv)", wrong: ["Becquerel (Bq)", "Volt (V)"], why: "Becquerel zählt Zerfälle, Sievert bewertet die Wirkung." },
					{ q: "Welche Folge kann starke Strahlung haben?", right: "Krebs und Schäden am Erbgut", wrong: ["bessere Sehkraft", "stärkere Knochen"], why: "Sie verändert Moleküle in den Zellen." },
					{ q: "Welcher Grenzwert gilt für die Bevölkerung aus genehmigten Tätigkeiten?", right: "1 Millisievert im Jahr", wrong: ["1 Sievert pro Tag", "kein Grenzwert"], why: "So steht es im Strahlenschutzgesetz." },
				], [
					{ q: "Warum ist die Strahlentherapie trotz ihrer Risiken sinnvoll?", right: "Der Nutzen, Krebs zu heilen, überwiegt das Risiko für gesundes Gewebe.", wrong: ["Weil Strahlung harmlos ist", "Weil sie Krebs auslöst"], why: "Nutzen und Risiko werden abgewogen." },
					{ q: "Warum gilt der Grenzwert von 1 mSv nicht für die natürliche Strahlung?", right: "Sie lässt sich nicht genehmigen oder abschalten; der Grenzwert gilt für zusätzliche Strahlung durch Tätigkeiten.", wrong: ["Weil natürliche Strahlung ungefährlich ist", "Weil es keine natürliche Strahlung gibt"], why: "Er begrenzt, was der Mensch hinzufügt." },
					{ q: "Warum bewertet Sievert Alphastrahlung im Körper höher als Gammastrahlung?", right: "Alphateilchen geben ihre Energie auf kurzer Strecke ab und schädigen Zellen dort stark.", wrong: ["Weil Alphastrahlung weiter reicht", "Weil Gammastrahlung harmlos ist"], why: "Die biologische Wirkung ist verschieden." },
				]),
			],
			done: "Du beschreibst Anwendungen radioaktiver Stoffe in Medizin und Technik und bewertest ihre Risiken.",
		},
	],
);
