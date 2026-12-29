// Stage 7 (Geschichte & Alltag Roms — Lūdus): 5 reactive scenes.
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { text } from "./props";
import {
	banner,
	boat,
	crown,
	person,
	rome,
	scroll,
	sign,
	square,
	stilus,
	tabula,
	villa,
} from "./rome";

/* ---------- 31. l6-gruendung-koenigszeit ---------- */
export const koenigszeitScene: Picture = {
	label: "Epochenachse von Aeneas (Vergil) über die Gründung Roms 753 v. Chr. (Romulus, Livius) bis zum Ende der Königszeit 509 v. Chr.",
	art: `${rome("#9ed3ea", "#fdf0d2")}
	<path d="M56 264H744" stroke="#7d5128" stroke-width="8" stroke-linecap="round"/>
	<circle cx="150" cy="264" r="16" fill="${BLUE}"/>
	<circle cx="400" cy="264" r="16" fill="${RED}"/>
	<circle cx="650" cy="264" r="16" fill="${PURPLE}"/>
	${at(150, 212, boat("#fffdf5"), 0.56)}
	${at(400, 178, crown, 1.05)}
	${person("poeta", 650, 232, 0.54, { mood: "happy" })}
	${label(150, 326, "Aeneas", "#fffdf6", BLUE, 36)}
	${label(400, 326, "753 v. Chr.", "#fffdf6", RED, 36)}
	${label(650, 326, "509 v. Chr.", "#fffdf6", PURPLE, 36)}
	${when("0", `${label(400, 62, "Mythos → Gründung → Republik", "#fffdf6", INK, 36)}`)}
	${when("1", `<circle cx="150" cy="264" r="28" fill="none" stroke="${GREEN}" stroke-width="7"/>${label(400, 62, "Vergil (Aeneis): Troja → Latium", "#fffdf6", BLUE, 36)}`)}
	${when("2", `<circle cx="400" cy="264" r="28" fill="none" stroke="${GREEN}" stroke-width="7"/>${label(400, 62, "Livius: Romulus gründet Rom (753)", "#fffdf6", RED, 36)}`)}
	${when("3", `<circle cx="650" cy="264" r="28" fill="none" stroke="${GREEN}" stroke-width="7"/>${label(400, 62, "509: Sturz des Tarquinius Superbus", "#fffdf6", PURPLE, 36)}`)}`,
};

/* ---------- 32. l6-fruehe-republik ---------- */
export const republikScene: Picture = {
	label: "Politische Organe der frühen Republik ab 509 v. Chr.: zwei Konsuln, Senat, Volksversammlung und Volkstribun mit Vetorecht.",
	art: `${square("#a8d6ec")}
	${person("tribun", 82, 364, 0.82, { mood: "happy" })}
	<rect x="160" y="28" width="624" height="340" rx="18" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	<rect x="180" y="52" width="280" height="128" rx="14" fill="#eef4fc" stroke="${BLUE}" stroke-width="4"/>
	${at(320, 96, text("2 Konsuln", 36, BLUE))}
	${at(320, 144, text("je 1 Jahr", 36, INK))}
	<rect x="484" y="52" width="280" height="128" rx="14" fill="#fdf0ed" stroke="${RED}" stroke-width="4"/>
	${at(624, 96, text("Senātus", 36, RED))}
	${at(624, 144, text("Beratung", 36, INK))}
	<rect x="180" y="204" width="280" height="140" rx="14" fill="#eef7f0" stroke="${GREEN}" stroke-width="4"/>
	${at(320, 252, text("Populus", 36, GREEN))}
	${at(320, 300, text("Wahl · Gesetz", 36, INK))}
	<rect x="484" y="204" width="280" height="140" rx="14" fill="#f5eef9" stroke="${PURPLE}" stroke-width="4"/>
	${at(624, 252, text("Tribūnus", 36, PURPLE))}
	${at(624, 300, text("Vetō! · Schutz", 36, INK))}
	${when("1", `<rect x="174" y="46" width="292" height="140" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("2", `<rect x="478" y="46" width="292" height="140" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("3", `<rect x="478" y="198" width="292" height="152" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 33. l6-werte-familie ---------- */
export const familieScene: Picture = {
	label: "Römische familia unter dem pater familiās, der Wert pietās und das dreiteilige Namenssystem (tria nōmina).",
	art: `${villa("#94463b", "#f3e3c2")}
	${person("pater", 104, 366, 0.84, { mood: "happy" })}
	${person("mater", 696, 366, 0.84, { mood: "happy" })}
	<rect x="182" y="34" width="436" height="332" rx="18" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${when("0", `${at(400, 96, banner("familia & tria nōmina", "stem", 36))}${at(400, 224, sign(["Mārcus Tullius Cicerō", "Tochter: Tullia"], 36, "#f7f1e3", INK))}`)}
	${when("1", `${at(400, 92, banner("1. pietās (Leitwert)", "verb", 36))}${at(400, 226, sign(["Pflicht gegen Götter,", "Eltern und Staat!"], 36, "#fdf0ed", RED))}`)}
	${when("2", `${at(400, 92, banner("2. pater familiās", "nom", 36))}${at(400, 226, sign(["Hausgemeinschaft:", "Familie + Sklaven"], 36, "#eef4fc", BLUE))}`)}
	${when("3", `${at(400, 92, banner("3. tria nōmina", "dat", 36))}${at(400, 224, sign(["Mārcus (Vor) · Tullius", "(Sippe) · Cicerō (Bei)"], 36, "#f5eef9", PURPLE))}`)}`,
};

/* ---------- 34. l6-sklaven-gladiatoren ---------- */
export const sklavenScene: Picture = {
	label: "Römische Kleidung zeigt den Stand: Tunika (alle), Toga (freie männliche Bürger), Stola (verheiratete Bürgerin).",
	art: `${square("#a8d6ec")}
	<rect x="36" y="32" width="224" height="336" rx="18" fill="#fffdf6" stroke="${BROWN}" stroke-width="5"/>
	${person("quintus", 148, 294, 0.78, { mood: "happy" })}
	${label(148, 336, "Tunika", "#f8f0df", BROWN, 36)}
	<rect x="288" y="32" width="224" height="336" rx="18" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	${person("pater", 400, 294, 0.78, { mood: "happy" })}
	${label(400, 336, "Toga", "#eef4fc", BLUE, 36)}
	<rect x="540" y="32" width="224" height="336" rx="18" fill="#fffdf6" stroke="${PURPLE}" stroke-width="5"/>
	${person("mater", 652, 294, 0.78, { mood: "happy" })}
	${label(652, 336, "Stola", "#f5eef9", PURPLE, 36)}
	${when("1", `<rect x="30" y="26" width="236" height="348" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("2", `<rect x="282" y="26" width="236" height="348" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("3", `<rect x="534" y="26" width="236" height="348" rx="20" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 35. l6-schule-kalender ---------- */
export const schuleKalenderScene: Picture = {
	label: "Römische Schule und Kalender: Wachstafel (tabula cērāta) mit stilus, Papyrusrolle (volūmen) und Kalenden, Nonen, Iden.",
	art: `${villa("#6b4f3a", "#f2e1be")}
	${person("magister", 98, 366, 0.84, { mood: "happy" })}
	<rect x="178" y="30" width="594" height="340" rx="18" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${when("0", `${at(344, 180, tabula(190, 130, text("ABC", 44, "#f7eed8")))}${at(472, 224, stilus, 1.3)}${at(626, 180, scroll(170, 108, text("volūmen", 36, INK)))}${label(475, 320, "Schule · Bücher · Kalender", "#f7f1e3", INK, 36)}`)}
	${when("1", `${at(350, 166, tabula(210, 140, text("tabula", 40, "#f7eed8")))}${at(526, 222, stilus, 1.5)}${label(475, 314, "Wachstafel + stilus (löschbar!)", "#eef4fc", BLUE, 36)}`)}
	${when("2", `${at(475, 164, scroll(320, 126, text("volūmen (Papyrus)", 36, INK)))}${label(475, 314, "Magister → Gramm. → Rhētor", "#fdf0ed", RED, 36)}`)}
	${when("3", `${at(475, 152, sign(["Kal. (1.) · Non. (5./7.)", "Iden (13./15.) · ab März"], 36, "#eef7f5", TEAL))}${label(475, 314, "Sept.=7 · Okt.=8 · Dez.=10", "#eef7f5", TEAL, 36)}`)}`,
};
