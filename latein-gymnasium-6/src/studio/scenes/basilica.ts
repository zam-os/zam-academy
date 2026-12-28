// Stage 4 (Satzlehre & Konstruktionen — Basilica): 7 reactive scenes.
// Every text uses font-size >= 36; all Latin forms match forms.ts & PR #198 guards.
import { BLUE, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { arrow, text } from "./props";
import {
	banner,
	chain,
	cypress,
	person,
	rome,
	sign,
	site,
	square,
	villa,
} from "./rome";

/* ---------- 17. l6-praedikativum-doppelter-kasus ---------- */
export const praedikativumScene: Picture = {
	label: "In der Basilika: Vergleich von Prädikativum, doppeltem Akkusativ (Aktiv) und doppeltem Nominativ (Passiv).",
	art: `${square("#a8d6ec")}
	${person("senator", 98, 366, 0.84, { mood: "happy" })}
	${person("scipio", 702, 366, 0.84, { mood: "happy" })}
	${when("0", `${at(400, 170, sign(["Doppelter Kasus", "& Prädikativum"], 40, "#fffdf6", BLUE))}`)}
	${when("1", `${at(400, 66, banner("Prädikativum", "abl", 36))}${at(400, 176, chain([["Eurōpa", BLUE], ["puella", TEAL], ["lēgit"]], 38))}${label(400, 304, "„als Mädchen“ / Adverb", "#fffdf6", TEAL, 36)}`)}
	${when("2", `${at(400, 66, banner("Doppelter Akkusativ (Aktiv)", "acc", 36))}${at(400, 176, chain([["eum", "#8a5200"], ["tribūnum", "#8a5200"], ["creāvit"]], 38))}${label(400, 304, "wählte ihn zum Tribunen", "#fffdf6", "#8a5200", 36)}`)}
	${when("3", `${at(400, 66, banner("Doppelter Nominativ (Passiv)", "nom", 36))}${at(400, 176, chain([["Scīpiō", BLUE], ["cōnsul", BLUE], ["creātus est"]], 36))}${label(400, 304, "wurde zum Konsul gewählt", "#fffdf6", BLUE, 36)}`)}`,
};

/* ---------- 18. l6-kasusfunktionen-gen-dat-abl ---------- */
export const kasusScene: Picture = {
	label: "Drei Tafeln in der Basilika: Genitivus subiectīvus/obiectīvus, Genitiv/Ablativ der Beschaffenheit und doppelter Dativ.",
	art: `${villa("#9d4a3a", "#f0dbb0")}
	${when("0", `${at(400, 184, sign(["Neue Kasusfunktionen", "Genitiv · Dativ · Ablativ"], 38, "#fffdf6", BLUE))}`)}
	${when("1", `${at(400, 62, banner("Gen. subiectīvus vs. obiectīvus", "gen", 36))}${at(215, 200, sign(["amor mātris", "Liebe der Mutter"], 36, "#fffdf6", GREEN))}${at(585, 200, sign(["amor patriae", "Liebe zur Heimat"], 36, "#fffdf6", RED))}`)}
	${when("2", `${at(400, 62, banner("Gen. / Abl. quālitātis (+ Adj.!)", "abl", 36))}${at(400, 188, chain([["vir"], ["summī ingeniī", TEAL]], 44))}${label(400, 316, "von höchstem Verstand", "#fffdf6", TEAL, 38)}`)}
	${when("3", `${at(400, 62, banner("Dat. commodī + Dat. fīnālis", "dat", 36))}${at(400, 188, chain([["legiōnem"], ["sociīs", PURPLE], ["auxiliō", RED], ["mīsit"]], 36))}${label(400, 316, "für wen? · wozu (zur Hilfe)?", "#fffdf6", PURPLE, 36)}`)}`,
};

/* ---------- 19. l6-konjunktiv-irrealis ---------- */
const IRREALIS_DATA: readonly [
	tag: string,
	lat: string,
	de: string,
	col: string,
][] = [
	["Irrealis der Gegenwart", "Sī hīc essēs, mē iuvārēs.", "Wenn du jetzt hier wärst …", BLUE],
	["Gegenwart ohne sī", "Sine tē perīrem.", "Ohne dich würde ich umkommen.", TEAL],
	["Irrealis der Vergangenheit", "Sī hīc fuissēs, mē iūvissēs.", "Wenn du damals hier gewesen wärst …", RED],
	["Vergangenheit ohne sī", "Sine vōbīs ego periissem.", "Ohne euch wäre ich umgekommen.", PURPLE],
];

export const irrealisScene: Picture = {
	label: "Gedankenbogen der Basilika: Konjunktiv Imperfekt für die Gegenwart, Konjunktiv Plusquamperfekt für die Vergangenheit.",
	art: `${rome("#9ecde6", "#f8e9ca")}
	<rect x="64" y="42" width="672" height="310" rx="22" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${[0, 1].flatMap((z) =>
		[0, 1].map((p) => {
			const [tag, lat, de, col] = IRREALIS_DATA[z * 2 + p];
			return when(
				`z${z}+p${p}`,
				`${at(400, 96, banner(tag, z === 0 ? "nom" : "verb", 36))}
				${at(400, 198, text(lat, 38, col))}
				${label(400, 294, de, "#f7f1e3", INK, 36)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 20. l6-final-konsekutiv-ut ---------- */
export const utScene: Picture = {
	label: "Zwei Torbögen für ut: links Absicht (Finalsatz: ut / nē), rechts Folge (Konsekutivsatz: tam … ut / ut nōn).",
	art: `${square("#a8d6ec")}
	<rect x="18" y="26" width="374" height="346" rx="18" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	<rect x="408" y="26" width="374" height="346" rx="18" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${at(205, 68, banner("Final (Ziel)", "nom", 36))}
	${at(595, 68, banner("Konsekutiv", "verb", 36))}
	<rect x="30" y="114" width="350" height="122" rx="14" fill="#eef4fc" stroke="#c8d9ee" stroke-width="3"/>
	${at(205, 154, text("ut = damit", 36, BLUE))}
	${at(205, 202, text("nē = damit nicht", 36, BLUE))}
	<rect x="420" y="114" width="350" height="122" rx="14" fill="#fdf0ed" stroke="#e9c8c0" stroke-width="3"/>
	${at(595, 154, text("tam … ut = sodass", 36, RED))}
	${at(595, 202, text("ut nōn (nicht)", 36, RED))}
	${when("1", `<rect x="12" y="20" width="386" height="358" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/><rect x="30" y="264" width="350" height="76" rx="12" fill="#eef4fc" stroke="${BLUE}" stroke-width="3"/>${at(205, 304, text("lēgī, ut discerem", 36, BLUE))}`)}
	${when("2", `<rect x="12" y="20" width="386" height="358" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/><rect x="30" y="264" width="350" height="76" rx="12" fill="#eef4fc" stroke="${BLUE}" stroke-width="3"/>${at(205, 304, text("nē urbs caperētur", 36, BLUE))}`)}
	${when("3", `<rect x="402" y="20" width="386" height="358" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/><rect x="420" y="264" width="350" height="76" rx="12" fill="#fdf0ed" stroke="${RED}" stroke-width="3"/>${at(595, 304, text("tantus: ut fugerent", 36, RED))}`)}
	${when("4", `<rect x="402" y="20" width="386" height="358" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/><rect x="420" y="264" width="350" height="76" rx="12" fill="#fdf0ed" stroke="${RED}" stroke-width="3"/>${at(595, 304, text("tam: ut nōn vidēret", 36, RED))}`)}`,
};

/* ---------- 21. l6-cum-nebensaetze ---------- */
export const cumScene: Picture = {
	label: "Wegweiser für das Wort cum: Präposition (+ Ablativ), Indikativsatz und Konjunktivsätze (als/weil/obwohl).",
	art: `${villa("#3d6a7a", "#f2e2be")}
	${when("0", `${at(400, 184, sign(["Das vielseitige cum", "Prüfe den Begleiter!"], 40, "#fffdf6", TEAL))}`)}
	${when("1", `${at(400, 74, banner("Präposition (+ Abl.)", "abl", 36))}${at(400, 188, chain([["cum", TEAL], ["mīlitibus"]], 48))}${label(400, 308, "mit den Soldaten (kein Verb!)", "#fffdf6", TEAL, 36)}`)}
	${when("2", `${at(400, 74, banner("cum + Indikativ", "nom", 36))}${at(400, 188, chain([["cum", BLUE], ["pugnant"]], 48))}${label(400, 308, "wenn / sooft sie kämpfen", "#fffdf6", BLUE, 36)}`)}
	${when("3", `${at(400, 74, banner("cum + Konj. (nārr. / caus.)", "verb", 36))}${at(400, 188, chain([["cum", RED], ["cēpissent"]], 48))}${label(400, 308, "als / nachdem / weil (vorzeitig)", "#fffdf6", RED, 36)}`)}
	${when("4", `${at(400, 74, banner("cum concessīvum (+ tamen!)", "dat", 36))}${at(400, 188, chain([["cum", PURPLE], ["essent …"], ["tamen", PURPLE]], 42))}${label(400, 308, "obwohl …, dennoch …", "#fffdf6", PURPLE, 36)}`)}`,
};

/* ---------- 22. l6-passiver-aci ---------- */
const ACI_MATRIX: readonly [lat: string, de: string, tag: string][] = [
	["Sciō urbem dēfendī.", "… dass die Stadt verteidigt wird.", "Präsens + gleichzeitig"],
	["Sciō urbem captam esse.", "… dass sie eingenommen worden ist.", "Präsens + vorzeitig"],
	["Scīvī urbem dēfendī.", "… dass die Stadt verteidigt wurde.", "Vergangenheit + gleichzeitig"],
	["Scīvī urbem captam esse.", "… dass sie eingenommen worden war.", "Vergangenheit + vorzeitig"],
];

export const aciScene: Picture = {
	label: "2×2-Zeittafel für den passiven AcI: Kopfverb und Passiv-Infinitiv bestimmen das deutsche Tempus.",
	art: `${site("#a9d6ec")}${at(92, 316, cypress, 0.82)}${at(714, 316, cypress, 0.82)}
	<rect x="62" y="38" width="676" height="320" rx="20" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${[0, 1].flatMap((k) =>
		[0, 1].map((i) => {
			const [lat, de, tag] = ACI_MATRIX[k * 2 + i];
			return when(
				`k${k}+i${i}`,
				`${at(400, 92, banner(tag, i === 0 ? "nom" : "verb", 36))}
				${at(400, 194, text(lat, 40, i === 0 ? BLUE : RED))}
				${label(400, 294, de, "#f7f1e3", INK, 36)}`,
			);
		}),
	).join("")}`,
};

/* ---------- 23. l6-participium-coniunctum ---------- */
const PC_WAYS: readonly [tag: string, line1: string, line2: string, col: string][] = [
	["1. Relativsatz", "Die Stadt, die eingenommen", "worden war, brannte.", BLUE],
	["2. Adverbialsatz", "Nachdem die Stadt eingenommen", "worden war, brannte sie.", RED],
	["3. Beiordnung („und“)", "Die Stadt wurde eingenommen", "und brannte.", GREEN],
	["4. Präpositional", "Nach der Einnahme der Stadt", "brannte sie.", PURPLE],
];

export const pcScene: Picture = {
	label: "Participium-Coniunctum-Klammer: KNG-Brücke verbindet Bezugswort und Partizip; vier Übersetzungswege stehen bereit.",
	art: `${villa("#6a4b32", "#f3e3c2")}
	<rect x="12" y="34" width="776" height="118" rx="16" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	${at(400, 92, chain([["Urbs", BLUE], ["[ab hostibus"], ["capta]", BLUE], ["ardēbat"]], 36))}
	${arrow(158, 152, 514, 152, RED, 6)}
	${when("0", `${at(400, 274, sign(["KNG: Urbs ↔ capta", "Wähle einen Übersetzungsweg!"], 36, "#fffdf6", INK))}`)}
	${PC_WAYS.map(
		([tag, l1, l2, col], i) =>
			when(
				String(i + 1),
				`${at(400, 200, banner(tag, i === 0 ? "nom" : i === 1 ? "verb" : i === 2 ? "gen" : "dat", 36))}
				${at(400, 304, sign([l1, l2], 36, "#fffdf6", col))}`,
			),
	).join("")}`,
};
