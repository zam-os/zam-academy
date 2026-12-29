// Stage 5 (AcI & Übersetzungsmethodik — Bibliothēca): 5 reactive scenes.
// Strictly Grade 6 L2: active AcI only (Inf. Präsens & Inf. Perfekt Aktiv), no passive.
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { text } from "./props";
import { banner, chain, person, sign, villa } from "./rome";

/* ---------- 21. l6-aci-grundbau ---------- */
export const aciGrundbauScene: Picture = {
	label: "Aufbau des aktiven AcI in der Bibliothēca: Kopfverb, Subjektsakkusativ und Infinitiv werden zum deutschen dass-Satz.",
	art: `${villa("#6a3f68", "#f3e3c2")}
	${person("iulia", 88, 366, 0.82, { mood: "happy" })}
	<rect x="166" y="28" width="606" height="340" rx="18" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${when("0", `${at(469, 86, banner("Der AcI (Aktiv)", "stem", 36))}${at(469, 218, sign(["Mārcus videt amīcum venīre.", "Kopfverb + Akk. + Inf."], 36, "#f7f1e3", INK))}`)}
	${when("1", `${at(469, 82, banner("1. Kopfverb erkennen", "verb", 36))}${at(469, 192, chain([["Mārcus"], ["videt", RED], ["amīcum"], ["venīre."]], 36))}${label(469, 304, "videt = Wahrnehmen → dass", "#fdf0ed", RED, 36)}`)}
	${when("2", `${at(469, 82, banner("2. Akkusativ → Subjekt", "acc", 36))}${at(469, 192, chain([["videt"], ["amīcum", BROWN], ["venīre", BLUE]], 38))}${label(469, 304, "dass der Freund kommt", "#f8f0df", BROWN, 36)}`)}
	${when("3", `${at(469, 82, banner("3. Zwei Akkusative trennen", "nom", 36))}${at(469, 192, chain([["rēgem", BLUE], ["urbem", PURPLE], ["dēfendere", RED]], 36))}${label(469, 304, "rēgem = Subj. · urbem = Obj.", "#eef4fc", BLUE, 36)}`)}`,
};

/* ---------- 22. l6-aci-zeitverhaeltnisse ---------- */
export const aciZeitScene: Picture = {
	label: "Zeitverhältnisse im aktiven AcI: Infinitiv Präsens (gleichzeitig) und Infinitiv Perfekt Aktiv auf -isse (vorzeitig).",
	art: `${villa("#543a6b", "#f2e2c2")}
	<rect x="24" y="24" width="366" height="162" rx="16" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	${at(207, 78, text("sciunt + servāre", 36, BLUE))}
	${at(207, 136, text("→ rettet (Präs.)", 36, INK))}
	<rect x="410" y="24" width="366" height="162" rx="16" fill="#fffdf6" stroke="${TEAL}" stroke-width="5"/>
	${at(593, 78, text("scīvērunt + -āre", 36, TEAL))}
	${at(593, 136, text("→ rettete (Prät.)", 36, INK))}
	<rect x="24" y="212" width="366" height="162" rx="16" fill="#fffdf6" stroke="${PURPLE}" stroke-width="5"/>
	${at(207, 266, text("sciunt + -āvisse", 36, PURPLE))}
	${at(207, 324, text("→ hat gerettet", 36, INK))}
	<rect x="410" y="212" width="366" height="162" rx="16" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${at(593, 266, text("scīvērunt + -isse", 36, RED))}
	${at(593, 324, text("→ hatte gerettet", 36, INK))}
	${when("1", `<rect x="20" y="18" width="376" height="174" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("2", `<rect x="404" y="18" width="376" height="174" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("3", `<rect x="20" y="206" width="376" height="174" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("4", `<rect x="404" y="206" width="376" height="174" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 23. l6-uebersetzungstechniken ---------- */
export const technikScene: Picture = {
	label: "Satzerschließung in der Bibliothēca: Teilsätze trennen, Prädikate bestimmen, Subjekt und Objekte abfragen.",
	art: `${villa("#3d596b", "#f3e4c6")}
	<rect x="28" y="30" width="744" height="340" rx="18" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${when("0", `${at(400, 88, banner("Konstruktionsmethode", "stem", 36))}${at(400, 224, sign(["Quamquam hostēs clāmant,", "cīvēs, quī in forō sunt, pārent."], 36, "#f7f1e3", INK))}`)}
	${when("1", `${at(400, 82, banner("1. Teilsätze trennen", "abl", 36))}${at(400, 200, sign(["[Quamquam … clāmant,]", "cīvēs, (quī … sunt), pārent."], 36, "#eef7f5", TEAL))}${label(400, 314, "Konzessiv · Hauptsatz · Relativsatz", "#eef7f5", TEAL, 36)}`)}
	${when("2", `${at(400, 82, banner("2. Prädikate zuerst!", "verb", 36))}${at(400, 198, chain([["clāmant", RED], ["sunt", BLUE], ["pārent", RED]], 40))}${label(400, 312, "Jeder Teilsatz hat ein Verb!", "#fdf0ed", RED, 36)}`)}
	${when("3", `${at(400, 82, banner("3. Abfragen nach Kasus", "dat", 36))}${at(400, 198, chain([["cīvēs", BLUE], ["cōnsulī", PURPLE], ["pārent", RED]], 38))}${label(400, 312, "Wer? cīvēs · Wem? cōnsulī (Dat.)", "#f5eef9", PURPLE, 36)}`)}`,
};

/* ---------- 24. l6-fehleranalyse ---------- */
export const fehlerScene: Picture = {
	label: "Fehleranalyse an einer Schülerübersetzung: Numerus/KNG, Tempuszeichen und Subjekt-Objekt-Rollen prüfen.",
	art: `${villa("#7a4438", "#f3e3c2")}
	<rect x="28" y="30" width="744" height="340" rx="18" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${when("0", `${at(400, 86, banner("3-Punkte-Kontrolle", "stem", 36))}${at(400, 222, sign(["Mīlitēs fortēs dūxerant rēgem,", "hostēs urbem nōn cēpērunt."], 36, "#f7f1e3", INK))}`)}
	${when("1", `${at(400, 82, banner("1. Numerus & KNG", "nom", 36))}${at(400, 198, chain([["Mīlitēs fortēs", BLUE], ["→ Plural!", GREEN]], 38))}${label(400, 312, "die tapferen Soldaten (nicht Sg.)", "#eef4fc", BLUE, 36)}`)}
	${when("2", `${at(400, 82, banner("2. Tempuszeichen", "verb", 36))}${at(400, 198, chain([["dūx-", INK], ["era-", RED], ["nt", BLUE]], 46))}${label(400, 312, "Plusquamperfekt: hatten geführt", "#fdf0ed", RED, 36)}`)}
	${when("3", `${at(400, 82, banner("3. Subjekt vs. Objekt", "acc", 36))}${at(400, 198, chain([["hostēs", BLUE], ["urbem", BROWN], ["cēpērunt", RED]], 38))}${label(400, 312, "3. Pl. → hostēs = Subjekt (Nom.)", "#f8f0df", BROWN, 36)}`)}`,
};

/* ---------- 25. l6-textarbeit-lernen ---------- */
export const textarbeitScene: Picture = {
	label: "Textaufbau mit Prīmō, Deinde, Dēnique und Lernorganisation in kurzen täglichen Einheiten.",
	art: `${villa("#3d6154", "#f3e4c6")}
	<rect x="28" y="36" width="232" height="226" rx="16" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	${at(144, 96, banner("Prīmō", "nom", 36))}
	${at(144, 174, text("1. Zuerst", 36, INK))}
	${at(144, 224, text("Einleitung", 36, BLUE))}
	<rect x="284" y="36" width="232" height="226" rx="16" fill="#fffdf6" stroke="${PURPLE}" stroke-width="5"/>
	${at(400, 96, banner("Deinde", "dat", 36))}
	${at(400, 174, text("2. Dann", 36, INK))}
	${at(400, 224, text("Fortgang", 36, PURPLE))}
	<rect x="540" y="36" width="232" height="226" rx="16" fill="#fffdf6" stroke="${GREEN}" stroke-width="5"/>
	${at(656, 96, banner("Dēnique", "gen", 36))}
	${at(656, 174, text("3. Endlich", 36, INK))}
	${at(656, 224, text("Abschluss", 36, GREEN))}
	${label(400, 330, "Täglich 15 Min. statt 5-Std.-Pauken!", "#fffdf6", RED, 36)}
	${when("1", `<rect x="22" y="30" width="244" height="238" rx="18" fill="none" stroke="${RED}" stroke-width="7"/>`)}
	${when("2", `<rect x="278" y="30" width="244" height="238" rx="18" fill="none" stroke="${RED}" stroke-width="7"/>`)}
	${when("3", `<rect x="534" y="30" width="244" height="238" rx="18" fill="none" stroke="${RED}" stroke-width="7"/>`)}`,
};
