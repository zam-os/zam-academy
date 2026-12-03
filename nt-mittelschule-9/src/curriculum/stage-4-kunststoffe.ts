import { fmt } from "../exercises/format";
import { DISPOSALS, ITEMS, PLASTICS, PLASTIC_GROUPS, PROCESSES, plasticState, recyclingRoute } from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const STRUCTURES = ["Fadenmoleküle, nicht vernetzt", "eng vernetzte Moleküle", "weitmaschig vernetzte Moleküle"] as const;

const plasticsLab: LabDefinition = {
	kind: "plastics",
	title: "Der Wärmetest für Kunststoffe",
	intro: "Lege eine Kunststoffprobe auf die Heizplatte und erhöhe die Temperatur. Am Verhalten erkennst du die Gruppe. Die Temperaturen sind Modellwerte; im echten Versuch gehören die Proben in den Abzug.",
	params: [select("p", "Probe", PLASTICS.map((p) => p.name)), slider("t", "Temperatur", 20, 300, 20, "°C", 20)],
	readouts: [
		{ key: "state", label: "Verhalten", emphasis: true, compute: (v) => plasticState(PLASTICS[v.p].group, v.t) },
		{ key: "group", label: "Gruppe", compute: (v) => (v.p ? PLASTIC_GROUPS[Math.max(0, PLASTICS[v.p].group)] : "–") },
		{ key: "structure", label: "Bau der Moleküle", compute: (v) => (v.p ? STRUCTURES[Math.max(0, PLASTICS[v.p].group)] : "–") },
	],
	goals: [
		goal("soft", "Mach einen Thermoplast weich und verformbar, aber noch nicht flüssig.", (v) => PLASTICS[v.p].group === 0 && v.t >= 100 && v.t < 160),
		goal("hard", "Zeige: Die Steckdose bleibt bei 200 °C hart.", (v) => v.p === 3 && v.t >= 200 && v.t < 260),
		goal("rubber", "Zeige: Gummi schmilzt nicht, sondern zersetzt sich bei großer Hitze.", (v) => v.p === 4 && v.t >= 240),
	],
};

const peLab: LabDefinition = {
	kind: "polyethylene",
	title: "Vom Ethen zum Produkt aus Polyethylen",
	intro: "Verknüpfe Ethenmoleküle zu einer Kette und wähle ein Fertigungsverfahren. Echte Ketten bestehen aus vielen Tausend Bausteinen.",
	params: [slider("n", "verknüpfte Ethenmoleküle", 1, 12, 1, ""), select("proc", "Fertigungsverfahren", PROCESSES.map((p) => p.name))],
	readouts: [
		{ key: "c", label: "Kohlenstoffatome in der Kette", digits: 0, emphasis: true, compute: (v) => 2 * v.n },
		{ key: "kind", label: "Stoff", compute: (v) => (v.n === 1 ? "Ethen (Monomer, Gas)" : v.n < 8 ? "kurze Kette: noch kein Kunststoff" : "Polyethylen (Polymer, Thermoplast)") },
		{ key: "product", label: "Produkte", compute: (v) => PROCESSES[v.proc].product || "–" },
	],
	goals: [
		goal("c20", "Baue eine Kette mit 20 Kohlenstoffatomen.", (v) => 2 * v.n === 20),
		goal("bags", "Mach aus Polyethylen (mindestens 8 Bausteine) Tüten.", (v) => v.n >= 8 && v.proc === 2),
		goal("crates", "Mach aus Polyethylen (mindestens 8 Bausteine) Flaschenkästen.", (v) => v.n >= 8 && v.proc === 1),
	],
};

const recyclingLab: LabDefinition = {
	kind: "recycling",
	title: "Der Weg eines Kunststoffgegenstands",
	intro: "Wähle einen Gegenstand und den Weg, auf dem er entsorgt wird. Das Bild zeigt, welche Art von Recycling folgt und wo die Grenzen liegen.",
	params: [select("item", "Gegenstand", ITEMS.map((i) => i.name)), select("way", "Entsorgung", DISPOSALS)],
	readouts: [
		{ key: "kind", label: "Recycling", emphasis: true, compute: (v) => recyclingRoute(v.item, v.way).kind },
		{ key: "note", label: "Was passiert", compute: (v) => recyclingRoute(v.item, v.way).note },
		{ key: "plastic", label: "Material", compute: (v) => ITEMS[v.item].plastic || "–" },
	],
	goals: [
		goal("bottle", "Bring die PET-Flasche auf den Weg, der zu neuen Flaschen führt.", (v) => v.item === 1 && v.way === 1),
		goal("energy", "Zeige, was mit dem Joghurtbecher im Restmüll geschieht.", (v) => v.item === 2 && v.way === 3),
		goal("limit", "Zeige eine Grenze des Recyclings: die Steckdose aus Duroplast in der Wertstofftonne.", (v) => v.item === 3 && v.way === 2),
	],
};

export const STAGE_KUNSTSTOFFE = makeStage(
	{
		id: "kunststoffe",
		stageNumber: 4,
		title: "Kunststoffe",
		subtitle: "Thermoplaste, Duroplaste, Elastomere, Polyethylen und Recycling",
		icon: "♻️",
		accent: "#2463af",
		badgeTitle: "Kunststoffexpertin und Kunststoffexperte",
		lehrplanLabel: "NT9 · 2.3 Kunststoffe",
	},
	[
		{
			id: "kunststoffe",
			title: "Thermoplaste, Duroplaste und Elastomere",
			subtitle: "Teile Kunststoffe nach ihren Eigenschaften in Gruppen ein und zeige ihre Verwendung.",
			section: "2.3",
			why: "Warum schmilzt eine Plastiktüte im Feuer, eine Steckdose aber nicht? Der Bau der Moleküle entscheidet, wofür ein Kunststoff taugt.",
			text: [
				"<strong>Kunststoffe</strong> bestehen aus <strong>Makromolekülen</strong>: riesigen Molekülen aus vielen gleichen Bausteinen. Die meisten werden aus Erdöl hergestellt. Sie sind leicht, gut formbar, isolieren elektrisch und rosten nicht, bleiben aber in der Umwelt sehr lange erhalten.",
				"<strong>Thermoplaste</strong> bestehen aus nicht vernetzten Fadenmolekülen. Beim Erwärmen werden sie weich, schmelzen und lassen sich neu formen und schweißen. Beispiele: Polyethylen (PE, Tüten, Flaschen), Polystyrol (PS, Joghurtbecher), PET (Getränkeflaschen).",
				"<strong>Duroplaste</strong> sind eng vernetzt. Sie bleiben beim Erhitzen hart und zersetzen sich erst bei hohen Temperaturen: gut für Steckdosen, Pfannengriffe und Arbeitsplatten. <strong>Elastomere</strong> sind weitmaschig vernetzt und <strong>gummielastisch</strong>: Sie lassen sich dehnen und federn zurück, schmelzen aber nicht. Beispiele: Reifen, Dichtungen, Gummibänder.",
			],
			example: "Im Wärmetest (im Abzug) wird ein Stück Plastiktüte bei etwa 100 °C weich und schmilzt dann: ein Thermoplast. Ein Bruchstück einer Steckdose bleibt hart und verkohlt erst bei großer Hitze: ein Duroplast. Ein Stück Fahrradschlauch bleibt dehnbar und zersetzt sich schließlich: ein Elastomer.",
			rule: "Thermoplaste (Fadenmoleküle) werden beim Erwärmen weich und schmelzen. Duroplaste (eng vernetzt) bleiben hart. Elastomere (weitmaschig vernetzt) sind gummielastisch. Daraus folgt ihre Verwendung.",
			formulas: [
				{ name: "Thermoplast", html: "Fadenmoleküle → schmelzbar, verformbar, schweißbar", quantities: "PE, PS, PET: Tüten, Becher, Flaschen" },
				{ name: "Duroplast", html: "eng vernetzt → bleibt hart, zersetzt sich bei großer Hitze", quantities: "Steckdosen, Pfannengriffe" },
				{ name: "Elastomer", html: "weitmaschig vernetzt → gummielastisch", quantities: "Reifen, Dichtungen" },
			],
			quiz: { q: "Aus welcher Gruppe sollte ein Pfannengriff sein?", right: "Duroplast", wrong: ["Thermoplast", "Elastomer"], why: "Er darf beim Kochen nicht weich werden." },
			lab: plasticsLab,
			exercises: [
				choicePool("gruppen", "Schmilzt → Thermoplast, bleibt hart → Duroplast, dehnbar → Elastomer", [
					{ q: "Zu welcher Gruppe gehört ein Gummiband?", right: "Elastomer", wrong: ["Thermoplast", "Duroplast"], why: "Es ist dehnbar und federt zurück." },
					{ q: "Zu welcher Gruppe gehört eine PET-Flasche?", right: "Thermoplast", wrong: ["Duroplast", "Elastomer"], why: "Sie lässt sich einschmelzen und neu formen." },
					{ q: "Zu welcher Gruppe gehört das Gehäuse einer Steckdose?", right: "Duroplast", wrong: ["Thermoplast", "Elastomer"], why: "Es muss auch warm hart bleiben." },
				], [
					{ q: "Eine Probe wird beim Erhitzen weich und lässt sich zu einem Faden ziehen. Was ist sie?", right: "Ein Thermoplast", wrong: ["Ein Duroplast", "Ein Elastomer"], why: "Nur Fadenmoleküle können aneinander vorbeigleiten." },
					{ q: "Warum ist ein Autoreifen aus einem Elastomer?", right: "Er muss sich verformen und wieder zurückfedern.", wrong: ["Weil er schmelzen soll", "Weil Elastomere besonders hart sind"], why: "Die weitmaschige Vernetzung macht ihn elastisch." },
					{ q: "Welche Gruppe lässt sich schweißen?", right: "Thermoplaste", wrong: ["Duroplaste", "Elastomere"], why: "Sie werden beim Erwärmen weich und verbinden sich." },
				]),
				choicePool("struktur", "Vernetzung bestimmt das Verhalten.", [
					{ q: "Woraus bestehen Kunststoffe?", right: "Aus Makromolekülen, also Riesenmolekülen aus vielen Bausteinen", wrong: ["Aus Metallatomen", "Aus Salzkristallen"], why: "Viele gleiche Bausteine bilden lange Ketten." },
					{ q: "Wie sind die Moleküle eines Duroplasts gebaut?", right: "Eng vernetzt", wrong: ["Als lose Fäden", "Weitmaschig vernetzt"], why: "Die Vernetzung hält sie auch in der Hitze fest." },
					{ q: "Wie sind die Moleküle eines Thermoplasts gebaut?", right: "Als nicht vernetzte Fäden", wrong: ["Eng vernetzt", "Als Kugeln"], why: "Die Fäden gleiten bei Wärme aneinander vorbei." },
				], [
					{ q: "Warum schmilzt ein Duroplast nicht?", right: "Die eng vernetzten Moleküle können nicht aneinander vorbeigleiten; vorher zerbrechen Bindungen.", wrong: ["Weil er kein Kohlenstoff enthält", "Weil er immer kalt ist"], why: "Darum zersetzt er sich statt zu schmelzen." },
					{ q: "Warum springt ein Gummiband nach dem Dehnen zurück?", right: "Die weitmaschigen Vernetzungen ziehen die Moleküle in ihre Lage zurück.", wrong: ["Weil es aus Metall ist", "Weil es schmilzt"], why: "Weitmaschig vernetzt heißt elastisch." },
					{ q: "Was ist ein Nachteil der Langlebigkeit von Kunststoffen?", right: "In der Umwelt zerfallen sie nur langsam zu Mikroplastik.", wrong: ["Sie rosten.", "Sie leiten Strom."], why: "Darum gehören sie in die Sammlung." },
				]),
				choicePool("verwendung", "Eigenschaften bestimmen die Verwendung.", [
					{ q: "Warum sind Kabel mit Kunststoff ummantelt?", right: "Kunststoffe isolieren elektrisch.", wrong: ["Damit der Strom schneller fließt", "Weil Kunststoff Strom leitet"], why: "Die Hülle schützt vor einem Stromschlag." },
					{ q: "Welcher Kunststoff eignet sich für eine Dichtung im Wasserhahn?", right: "Ein Elastomer", wrong: ["Ein Duroplast", "Ein spröder Thermoplast"], why: "Eine Dichtung muss sich anpressen und zurückfedern." },
					{ q: "Warum sind viele Verpackungen aus Kunststoff?", right: "Er ist leicht, billig und lässt sich gut formen.", wrong: ["Weil er schwer ist", "Weil er zerfällt"], why: "Leicht und formbar spart Material und Transport." },
				], [
					{ q: "Warum macht man Arbeitsplatten in der Küche aus Duroplast-Harz?", right: "Sie bleiben bei heißen Töpfen fest und sind kratzfest.", wrong: ["Weil man sie einschmelzen will", "Weil sie gummielastisch sind"], why: "Hitze verformt sie nicht." },
					{ q: "Warum lassen sich Thermoplaste leichter recyceln als Duroplaste?", right: "Man kann sie einschmelzen und neu formen.", wrong: ["Weil sie schwerer sind", "Das ist umgekehrt."], why: "Duroplaste schmelzen nicht." },
					{ q: "Ein Spielzeughersteller will eine Ente, die sich drücken lässt und zurückfedert. Welche Gruppe wählt er?", right: "Ein Elastomer", wrong: ["Ein Duroplast", "Einen harten Thermoplast"], why: "Drücken und Zurückfedern verlangt Elastizität." },
				]),
			],
			done: "Du teilst Kunststoffe in Thermoplaste, Duroplaste und Elastomere ein und begründest ihre Verwendung.",
		},
		{
			id: "polyethylen",
			title: "Polyethylen: vom Ethen zur Tüte",
			subtitle: "Beschreibe die Bildung von Polyethylen und ausgewählte Fertigungsverfahren.",
			section: "2.3",
			tracks: ["M"],
			why: "Polyethylen ist der meistverwendete Kunststoff. Seine Moleküle entstehen, indem sich Tausende Ethenmoleküle die Hand geben.",
			text: [
				"Bei der <strong>Polymerisation</strong> öffnet sich die Doppelbindung vieler <strong>Ethenmoleküle</strong> (Monomere). Sie verbinden sich zu einer langen Kette, dem <strong>Polymer</strong> Polyethylen (PE). Vereinfacht: viele CH₂=CH₂ → …–CH₂–CH₂–CH₂–CH₂–… Eine Kette enthält Tausende Bausteine.",
				"<strong>Steckbrief Polyethylen</strong>: ein Thermoplast, wachsartig, leichter als Wasser (schwimmt), beständig gegen viele Säuren und Laugen, brennbar. Weiches PE dient für Tüten und Folien, festes PE für Flaschen, Kanister und Kästen. Zum Vergleich <strong>Polystyrol</strong> (PS): hart und spröde oder aufgeschäumt als Styropor, für Joghurtbecher und Verpackungen.",
				"PE wird als Granulat geliefert, geschmolzen und geformt. Beim <strong>Spritzgießen</strong> wird die Schmelze in eine Form gepresst (Eimer, Flaschenkästen). Beim <strong>Folienblasen</strong> wird ein Schlauch aus Schmelze aufgeblasen (Tüten, Folien). Beim <strong>Blasformen</strong> wird ein Schmelzeschlauch in einer Form zu einem Hohlkörper aufgeblasen (Flaschen, Kanister).",
			],
			example: "Verbinden sich 1000 Ethenmoleküle (je 2 Kohlenstoffatome), entsteht eine Kette mit 2 · 1000 = 2000 Kohlenstoffatomen. Aus dem geschmolzenen Granulat bläst eine Maschine einen dünnen Schlauch, der zu Tüten verschweißt wird.",
			rule: "Polymerisation: Viele Ethenmoleküle verbinden sich unter Öffnen der Doppelbindung zu Polyethylen, einem Thermoplast. Spritzgießen, Folienblasen und Blasformen formen daraus Produkte.",
			formulas: [
				{ name: "Polymerisation von Ethen", html: "n CH₂=CH₂ → –(CH₂–CH₂)<sub>n</sub>–", quantities: "n Monomere, je 2 Kohlenstoffatome" },
				{ name: "Fertigungsverfahren", html: "Spritzgießen → Eimer, Kästen · Folienblasen → Tüten · Blasformen → Flaschen", quantities: "aus geschmolzenem Granulat" },
			],
			quiz: { q: "Was geschieht bei der Polymerisation von Ethen?", right: "Die Doppelbindungen öffnen sich und die Moleküle verbinden sich zu langen Ketten.", wrong: ["Ethen verbrennt zu Kohlenstoffdioxid.", "Ethen zerfällt in Wasserstoff."], why: "So entsteht Polyethylen." },
			lab: peLab,
			exercises: [
				{
					id: "monomere",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.pick([50, 100, 500, 1000, 2000]);
							return numberTask(level, {
								prompt: `${n} Ethenmoleküle verbinden sich zu einer Polyethylenkette. Wie viele Kohlenstoffatome hat die Kette?`,
								given: [`${n} Ethenmoleküle`, "Ethen: C₂H₄"],
								hint: "Jedes Ethenmolekül bringt 2 Kohlenstoffatome mit.",
								answer: 2 * n,
								unit: "",
								digits: 0,
								label: "C-Atome",
								steps: ["Je Baustein 2 Kohlenstoffatome.", `${n} · 2`, `<strong>${fmt(2 * n, 0)}</strong>`],
								slips: [{ value: n, hint: "Jeder Baustein enthält zwei Kohlenstoffatome." }],
							});
						}
						const n = rng.pick([300, 600, 1500, 4000]);
						return numberTask(level, {
							prompt: `Eine Polyethylenkette hat ${fmt(4 * n, 0)} Wasserstoffatome. Aus wie vielen Ethenmolekülen ist sie entstanden?`,
							given: [`${fmt(4 * n, 0)} H-Atome`, "Ethen: C₂H₄"],
							hint: "",
							answer: n,
							unit: "",
							digits: 0,
							label: "Ethenmoleküle",
							steps: ["Jeder Baustein bringt 4 Wasserstoffatome mit.", `${fmt(4 * n, 0)} : 4`, `<strong>${fmt(n, 0)}</strong>`],
							slips: [{ value: 2 * n, hint: "Ethen hat vier Wasserstoffatome, nicht zwei." }],
						});
					},
				},
				choicePool("polymerisation", "Monomer → Polymer", [
					{ q: "Wie heißen die Bausteine eines Kunststoffs?", right: "Monomere", wrong: ["Polymere", "Isomere"], why: "Viele Monomere bilden ein Polymer." },
					{ q: "Was ist das Monomer von Polyethylen?", right: "Ethen", wrong: ["Methan", "Ethanol"], why: "Ethen hat die nötige Doppelbindung." },
					{ q: "Zu welcher Kunststoffgruppe gehört Polyethylen?", right: "Thermoplast", wrong: ["Duroplast", "Elastomer"], why: "Seine Fadenmoleküle sind nicht vernetzt." },
				], [
					{ q: "Warum kann Ethan kein Polyethylen bilden, Ethen aber schon?", right: "Nur Ethen hat eine Doppelbindung, die sich öffnen kann.", wrong: ["Weil Ethan flüssig ist", "Weil Ethan mehr Kohlenstoff hat"], why: "Die Doppelbindung ist die Voraussetzung." },
					{ q: "Warum schwimmt eine PE-Flasche ohne Inhalt auf Wasser?", right: "Polyethylen ist leichter als Wasser.", wrong: ["Weil sie hohl ist, PE selbst sinkt sofort", "Weil PE Luft bildet"], why: "Seine Dichte ist kleiner als die von Wasser." },
					{ q: "Was unterscheidet Polystyrol von Polyethylen im Steckbrief?", right: "PS ist hart und spröde oder aufgeschäumt, PE ist wachsartig und biegsam.", wrong: ["PS ist ein Elastomer.", "Es gibt keinen Unterschied."], why: "Andere Monomere, andere Eigenschaften." },
				]),
				choicePool("verfahren", "Spritzgießen, Folienblasen, Blasformen", [
					{ q: "Mit welchem Verfahren stellt man Plastiktüten her?", right: "Folienblasen", wrong: ["Spritzgießen", "Destillation"], why: "Ein Schlauch aus Schmelze wird aufgeblasen." },
					{ q: "Mit welchem Verfahren entsteht ein Flaschenkasten?", right: "Spritzgießen", wrong: ["Folienblasen", "Blasformen"], why: "Die Schmelze wird in eine Form gepresst." },
					{ q: "In welcher Form wird Kunststoff an Fabriken geliefert?", right: "Als Granulat", wrong: ["Als Gas", "Als fertige Tüten"], why: "Das Granulat wird geschmolzen und geformt." },
				], [
					{ q: "Warum lassen sich nur Thermoplaste so verarbeiten?", right: "Nur sie lassen sich schmelzen und in Form bringen.", wrong: ["Weil sie hart sind", "Weil sie kein Erdöl enthalten"], why: "Duroplaste und Elastomere schmelzen nicht." },
					{ q: "Welches Verfahren nutzt man für einen Kanister?", right: "Blasformen", wrong: ["Folienblasen", "Spritzgießen eines flachen Teils"], why: "Ein Hohlkörper wird in der Form aufgeblasen." },
					{ q: "Warum kann aus alten PE-Flaschen wieder Granulat werden?", right: "Polyethylen ist ein Thermoplast und lässt sich erneut schmelzen.", wrong: ["Weil es dabei zu Ethen zerfällt", "Das ist nicht möglich."], why: "Das nennt man Werkstoffrecycling." },
				]),
			],
			done: "Du beschreibst die Polymerisation von Ethen und Fertigungsverfahren für Polyethylen.",
		},
		{
			id: "recycling",
			title: "Recycling von Kunststoffen",
			subtitle: "Beschreibe den Wertstoffkreislauf und erläutere Möglichkeiten und Grenzen des Recyclings.",
			section: "2.3",
			why: "Eine Plastikflasche kann wieder eine Flasche werden oder jahrzehntelang als Müll im Meer treiben. Es hängt auch davon ab, wie du sie entsorgst.",
			text: [
				"Der <strong>Wertstoffkreislauf</strong> eines Kunststoffgegenstands: Rohstoff (meist Erdöl) → Kunststoff → Produkt → Nutzung → Sammlung (Pfandautomat, Gelber Sack oder Wertstofftonne) → Sortierung → Recycling → neuer Rohstoff oder neues Produkt.",
				"Es gibt drei Wege: Beim <strong>Werkstoffrecycling</strong> werden sortenreine Thermoplaste gereinigt, geschmolzen und neu geformt. Beim <strong>Rohstoffrecycling</strong> zerlegt man Kunststoffe chemisch in Öle und Gase, aus denen neue Stoffe entstehen. Beim <strong>Energierecycling</strong> werden sie verbrannt; die Wärme liefert Strom und Heizwärme, der Stoff ist aber verloren.",
				"<strong>Grenzen</strong>: Verbunde aus verschiedenen Stoffen lassen sich schwer trennen, verschmutzte Abfälle verschlechtern die Qualität, und bei jedem Durchgang werden die Ketten kürzer. Duroplaste und Elastomere lassen sich nicht einschmelzen. Darum gilt: vermeiden vor wiederverwenden vor recyceln. Eine <strong>Ökobilanz</strong> vergleicht die Umweltwirkungen eines Produkts über sein ganzes Leben: Rohstoff, Herstellung, Transport, Nutzung und Entsorgung.",
			],
			example: "Eine PET-Pfandflasche kommt in den Pfandautomaten, wird sortenrein gesammelt, gewaschen und zu Flocken zerkleinert. Aus den geschmolzenen Flocken entstehen neue Flaschen. Ein Joghurtbecher mit Alu-Deckel im Restmüll wird dagegen verbrannt: Nur seine Energie wird genutzt.",
			rule: "Werkstoffrecycling formt sortenreine Thermoplaste neu, Rohstoffrecycling zerlegt Kunststoffe chemisch, Energierecycling verbrennt sie. Verbunde, Verschmutzung und Duroplaste begrenzen das Recycling.",
			formulas: [
				{ name: "Recyclingarten", html: "Werkstoff- · Rohstoff- · Energierecycling", quantities: "neu formen · chemisch zerlegen · verbrennen" },
				{ name: "Rangfolge", html: "vermeiden → wiederverwenden → recyceln → energetisch nutzen", quantities: "Ökobilanz: ganzes Leben eines Produkts" },
			],
			quiz: { q: "Welche Recyclingart erhält den Kunststoff als Werkstoff?", right: "Werkstoffrecycling", wrong: ["Energierecycling", "Deponieren"], why: "Der Kunststoff wird geschmolzen und neu geformt." },
			lab: recyclingLab,
			exercises: [
				choicePool("recyclingarten", "neu formen · chemisch zerlegen · verbrennen", [
					{ q: "Was passiert beim Energierecycling?", right: "Der Kunststoff wird verbrannt, die Wärme genutzt.", wrong: ["Er wird zu neuen Flaschen geschmolzen.", "Er wird in Öle zerlegt."], why: "Der Stoff selbst ist danach verloren." },
					{ q: "Was passiert beim Rohstoffrecycling?", right: "Der Kunststoff wird chemisch in Öle und Gase zerlegt.", wrong: ["Er wird nur gewaschen.", "Er wird vergraben."], why: "Aus den Bruchstücken entstehen neue Stoffe." },
					{ q: "Wohin gehört ein leerer Joghurtbecher?", right: "In den Gelben Sack oder die Wertstofftonne", wrong: ["In den Biomüll", "In die Natur"], why: "Von dort kommt er zur Sortierung." },
				], [
					{ q: "Warum trennt man den Alu-Deckel vom Joghurtbecher?", right: "Sortenreine Stoffe lassen sich besser recyceln.", wrong: ["Weil Alu verbrennt", "Das ist egal."], why: "Verbunde erschweren die Trennung." },
					{ q: "Warum ist Werkstoffrecycling nicht beliebig oft möglich?", right: "Bei jedem Schmelzen werden die Ketten kürzer, die Qualität sinkt.", wrong: ["Weil der Kunststoff schwerer wird", "Weil er zu Metall wird"], why: "Man mischt oft neuen Kunststoff bei." },
					{ q: "Warum ist Vermeiden besser als Recyceln?", right: "Was nicht hergestellt wird, braucht weder Rohstoff noch Energie für Herstellung und Recycling.", wrong: ["Weil Recycling verboten ist", "Weil Recycling nichts bringt"], why: "Auch Recycling kostet Energie." },
				]),
				{
					id: "einsparung",
					make: (rng, level) => {
						if (level === 1) {
							const total = rng.pick([200, 400, 500, 800]);
							const share = rng.pick([40, 50, 60]);
							return numberTask(level, {
								prompt: `Eine Sortieranlage erhält ${total} kg Kunststoff. ${share} % davon werden zu Granulat recycelt. Wie viele kg sind das?`,
								given: [`${total} kg`, `${share} % Werkstoffrecycling`],
								hint: "Masse = Gesamtmasse · Anteil : 100",
								answer: (total * share) / 100,
								unit: "kg",
								digits: 0,
								steps: [`${share} % von ${total} kg`, `${total} · ${share} : 100`, `<strong>${fmt((total * share) / 100, 0)} kg</strong>`],
							});
						}
						const fills = rng.pick([10, 15, 20]);
						const grams = rng.pick([25, 30, 40]);
						return numberTask(level, {
							prompt: `Im Modell wird eine Mehrwegflasche ${fills}-mal befüllt und ersetzt dabei ${fills} Einwegflaschen mit je ${grams} g Kunststoff. Wie viel Kunststoff wird eingespart, wenn die Mehrwegflasche selbst ${2 * grams} g wiegt?`,
							given: [`${fills} Befüllungen`, `Einwegflasche: ${grams} g`, `Mehrwegflasche: ${2 * grams} g`],
							hint: "",
							answer: fills * grams - 2 * grams,
							unit: "g",
							digits: 0,
							steps: [`Einweg: ${fills} · ${grams} g = ${fills * grams} g`, `${fills * grams} g − ${2 * grams} g`, `<strong>${fills * grams - 2 * grams} g</strong>`],
							slips: [{ value: fills * grams, hint: "Ziehe die Masse der Mehrwegflasche selbst ab." }],
						});
					},
				},
				choicePool("grenzen", "Verbunde, Schmutz und Duroplaste begrenzen das Recycling.", [
					{ q: "Warum lässt sich eine Steckdose aus Duroplast nicht werkstofflich recyceln?", right: "Duroplaste schmelzen nicht.", wrong: ["Weil sie zu leicht ist", "Weil sie aus Metall ist"], why: "Sie zersetzen sich statt zu schmelzen." },
					{ q: "Was vergleicht eine Ökobilanz?", right: "Die Umweltwirkungen eines Produkts über sein ganzes Leben", wrong: ["Nur den Preis", "Nur die Farbe"], why: "Von der Herstellung bis zur Entsorgung." },
					{ q: "Was passiert mit Kunststoff, der achtlos in die Natur gelangt?", right: "Er zerfällt langsam zu Mikroplastik.", wrong: ["Er verschwindet in wenigen Tagen.", "Er wird zu Erdöl."], why: "Tiere nehmen die Teilchen auf." },
				], [
					{ q: "Eine Ökobilanz vergleicht Mehrweg- und Einwegflasche. Was gehört dazu?", right: "Rohstoff, Herstellung, Transportwege, Reinigung und Entsorgung", wrong: ["Nur das Gewicht der leeren Flasche", "Nur die Werbung"], why: "Auch lange Transportwege für Mehrweg zählen." },
					{ q: "Warum landen auch Thermoplaste oft in der Verbrennung?", right: "Gemischte oder verschmutzte Abfälle lassen sich nicht sortenrein trennen.", wrong: ["Weil Thermoplaste nicht schmelzen", "Weil Verbrennen verboten ist"], why: "Werkstoffrecycling braucht saubere, sortenreine Ware." },
					{ q: "Welche Verpackung schneidet in einer qualitativen Ökobilanz meist am besten ab?", right: "Eine oft wiederbefüllte Mehrwegverpackung mit kurzen Wegen", wrong: ["Eine Einwegverpackung aus Verbundmaterial", "Eine Verpackung, die in die Natur gelangt"], why: "Viele Nutzungen verteilen den Aufwand." },
				]),
			],
			done: "Du beschreibst den Wertstoffkreislauf und bewertest Möglichkeiten und Grenzen des Recyclings.",
		},
	],
);
