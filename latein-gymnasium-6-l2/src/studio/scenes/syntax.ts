// Stage 4 (Satzbau, Kasusfunktionen & Nebensätze — Cūria): 5 reactive scenes.
// Strictly Grade 6 L2: active indicative only, no passive, no subjunctive.
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { text } from "./props";
import { banner, chain, person, sign, square, villa } from "./rome";

/* ---------- 16. l6-satzglieder ---------- */
export const satzgliederScene: Picture = {
	label: "Satzbau in der Cūria: Subjekt, Objekte, Adverbiale, Attribut, Prädikatsnomen und Prädikat am Satzende.",
	art: `${villa("#3d5a73", "#f1e1be")}
	<rect x="30" y="36" width="740" height="328" rx="18" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${when("0", `${at(400, 92, banner("Satzkern & Satzglieder", "stem", 36))}${at(400, 224, sign(["Mārcus hodiē epistulam scrībit.", "Rōma antīqua urbs clāra est."], 36, "#f7f1e3", INK))}`)}
	${when("1", `${at(400, 92, banner("Prädikat am Satzende", "verb", 36))}${at(400, 200, chain([["Mārcus", BLUE], ["epistulam"], ["scrībit.", RED]], 40))}${label(400, 304, "Subjekt (Nom.) + Verb am Ende", "#fdf0ed", RED, 36)}`)}
	${when("2", `${at(400, 92, banner("Adverbiale Bestimmung", "abl", 36))}${at(400, 200, chain([["Mārcus"], ["hodiē", TEAL], ["scrībit."]], 42))}${label(400, 304, "hodiē = heute (Zeit-Adverbiale)", "#eef7f5", TEAL, 36)}`)}
	${when("3", `${at(400, 92, banner("Prädikatsnomen + Attribut", "nom", 36))}${at(400, 200, chain([["Rōma", BLUE], ["urbs", BLUE], ["clāra", GREEN], ["est."]], 38))}${label(400, 304, "urbs = Prädikatsnomen · clāra = Attr.", "#eef4fc", BLUE, 36)}`)}`,
};

/* ---------- 17. l6-genitiv-dativ-akkusativ ---------- */
export const kasusL2Scene: Picture = {
	label: "Drei zentrale Kasusfunktionen in der Cūria: Dativus possessivus, Genitiv der Zugehörigkeit und Akkusativ der Zeitdauer.",
	art: `${square("#a8d6ec")}
	${when("0", `${at(400, 184, sign(["Genitiv · Dativ · Akkusativ", "Wähle eine Kasusfunktion!"], 38, "#fffdf6", BLUE))}`)}
	${when("1", `${at(400, 74, banner("Dativus possessivus (Besitz)", "dat", 36))}${at(400, 188, chain([["Mārcō", PURPLE], ["duo equī", BLUE], ["sunt."]], 42))}${label(400, 308, "Marcus hat zwei Pferde!", "#fffdf6", PURPLE, 36)}`)}
	${when("2", `${at(400, 74, banner("Genitiv der Zugehörigkeit", "gen", 36))}${at(400, 188, chain([["Vīlla", BLUE], ["patris", GREEN], ["est."]], 44))}${label(400, 308, "Das Haus gehört dem Vater.", "#fffdf6", GREEN, 36)}`)}
	${when("3", `${at(400, 74, banner("Akkusativ der Zeitdauer", "acc", 36))}${at(400, 188, chain([["trēs hōrās", BROWN], ["scrībit"]], 44))}${label(400, 308, "drei Stunden lang (wie lange?)", "#fffdf6", BROWN, 36)}`)}
	${when("4", `${at(400, 74, banner("adiuvāre + Akkusativ!", "verb", 36))}${at(400, 188, chain([["frātrem", RED], ["adiuvat"]], 46))}${label(400, 308, "hilft dem Bruder (lat. Akk.!)", "#fffdf6", RED, 36)}`)}`,
};

/* ---------- 18. l6-ablativ-praepositionen ---------- */
export const ablativScene: Picture = {
	label: "Ablativfunktionen und Präpositionen: arātrō (Mittel ohne cum), cum servīs (Begleitung), in urbe (Wo?) vs. in urbem (Wohin?).",
	art: `${villa("#7a4a2b", "#f3e3c2")}
	<rect x="20" y="24" width="370" height="350" rx="18" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	<rect x="410" y="24" width="370" height="350" rx="18" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${at(205, 64, banner("Ablativ (Wo?)", "nom", 36))}
	${at(595, 64, banner("Akk. (Wohin?)", "verb", 36))}
	<rect x="34" y="110" width="342" height="114" rx="14" fill="#eef4fc" stroke="#c8d9ee" stroke-width="3"/>
	${at(205, 148, text("arātrō (Mittel)", 36, BLUE))}
	${at(205, 194, text("cum servīs · sine", 36, INK))}
	<rect x="420" y="110" width="350" height="114" rx="14" fill="#fdf0ed" stroke="#e9c8c0" stroke-width="3"/>
	${at(595, 148, text("per · ad · propter", 36, RED))}
	${at(595, 194, text("in urbem (Ziel)", 36, INK))}
	${when("1", `<rect x="14" y="18" width="382" height="362" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/><rect x="34" y="256" width="342" height="84" rx="12" fill="#eef4fc" stroke="${BLUE}" stroke-width="3"/>${at(205, 298, text("Mittel ohne cum!", 36, BLUE))}`)}
	${when("2", `<rect x="14" y="18" width="382" height="362" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/><rect x="34" y="256" width="342" height="84" rx="12" fill="#eef4fc" stroke="${BLUE}" stroke-width="3"/>${at(205, 298, text("in urbe = Wo?", 36, BLUE))}`)}
	${when("3", `<rect x="404" y="18" width="382" height="362" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/><rect x="420" y="256" width="350" height="84" rx="12" fill="#fdf0ed" stroke="${RED}" stroke-width="3"/>${at(595, 298, text("in urbem = Ziel", 36, RED))}`)}`,
};

/* ---------- 19. l6-satzarten-nebensaetze ---------- */
export const nebensaetzeScene: Picture = {
	label: "Vier Adverbialsätze im Indikativ (postquam, quod, sī, quamquam) und Fragesignale (cūr, nōnne, num).",
	art: `${square("#a8d6ec")}
	<rect x="36" y="30" width="348" height="154" rx="16" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	${at(210, 84, text("postquam · dum", 36, BLUE))}
	${at(210, 138, text("temporal (Zeit)", 36, INK))}
	<rect x="416" y="30" width="348" height="154" rx="16" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${at(590, 84, text("quod · quia", 36, RED))}
	${at(590, 138, text("kausal (Grund)", 36, INK))}
	<rect x="36" y="216" width="348" height="154" rx="16" fill="#fffdf6" stroke="${PURPLE}" stroke-width="5"/>
	${at(210, 270, text("sī · nisi", 36, PURPLE))}
	${at(210, 324, text("konditional", 36, INK))}
	<rect x="416" y="216" width="348" height="154" rx="16" fill="#fffdf6" stroke="${TEAL}" stroke-width="5"/>
	${at(590, 270, text("quamquam", 36, TEAL))}
	${at(590, 324, text("obwohl (konz.)", 36, INK))}
	${when("temp", `<rect x="30" y="24" width="360" height="166" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("kaus", `<rect x="410" y="24" width="360" height="166" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("kond", `<rect x="30" y="210" width="360" height="166" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("konz", `<rect x="410" y="210" width="360" height="166" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 20. l6-relativsatz ---------- */
export const relativsatzScene: Picture = {
	label: "Relativpronomen quī, quae, quod in der Cūria: Genus und Numerus vom Bezugswort, Kasus aus dem Relativsatz.",
	art: `${villa("#2f5a6a", "#f2e1be")}
	${person("senator", 98, 366, 0.84, { mood: "happy" })}
	${when("0", `${at(472, 184, sign(["quī · quae · quod", "Genus/Num. ≠ Kasus!"], 38, "#fffdf6", BLUE))}`)}
	${when("1", `${at(472, 74, banner("Bezugswort → Genus & Num.", "nom", 36))}${at(472, 192, chain([["Servus,", BLUE], ["quem", RED], ["vocat"]], 40))}${label(472, 304, "m. Sg. · Akk. (zu vocat)", "#fffdf6", RED, 36)}`)}
	${when("2", `${at(472, 74, banner("Präposition im Relativsatz", "abl", 36))}${at(472, 192, chain([["Urbs,", BLUE], ["in quā", TEAL], ["habitāmus"]], 38))}${label(472, 304, "f. Sg. · Abl. (nach in)", "#fffdf6", TEAL, 36)}`)}
	${when("3", `${at(472, 74, banner("Relativer Satzanschluss", "dat", 36))}${at(472, 192, chain([["Quī", PURPLE], ["statim vēnit."]], 40))}${label(472, 304, "Nach Punkt: „Dieser / Er …“", "#fffdf6", PURPLE, 36)}`)}`,
};
