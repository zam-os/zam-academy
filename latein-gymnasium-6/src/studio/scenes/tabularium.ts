// Stage 8 (Methodik & Übersetzen — Tabulārium): 5 reactive scenes.
// Every text uses font-size >= 36; clean architecture for syntax, methods, checks & teamwork.
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { text } from "./props";
import { banner, chain, person, sign, square, tabula, villa } from "./rome";

/* ---------- 40. l6-satzanalyse-pc-nebensaetze ---------- */
export const satzanalyseScene: Picture = {
	label: "Satzanalyse-Werkbank im Tabulārium: Nebensätze abtrennen, Hauptsatzgerüst sichern und PC-Klammer nach KNG abgrenzen.",
	art: `${villa("#3d5a73", "#f1e1be")}
	<rect x="34" y="42" width="732" height="316" rx="18" fill="#fffdf6" stroke="#b99f6f" stroke-width="5"/>
	${when("0", `${at(400, 86, banner("Komplexer Satz in 3 Schritten", "stem", 36))}${at(400, 232, sign(["Cum Hannibal Alpēs trānsīsset,", "cōnsul perīculō commōtus", "mīlitēs dūxit."], 36, "#f7f1e3", INK))}`)}
	${when("1", `${at(400, 92, banner("1. Nebensatz bis zum Verb!", "verb", 36))}${at(400, 204, chain([["Cum Hannibal Alpēs", RED], ["trānsīsset,", RED]], 38))}${label(400, 306, "endet am eigenen konjugierten Verb", "#fdf0ed", RED, 36)}`)}
	${when("2", `${at(400, 92, banner("2. Hauptsatzgerüst sichern", "nom", 36))}${at(400, 204, chain([["cōnsul", BLUE], ["mīlitēs"], ["dūxit", BLUE]], 42))}${label(400, 306, "Subjekt + Hauptprädikat stehen fest", "#eef4fc", BLUE, 36)}`)}
	${when("3", `${at(400, 92, banner("3. [PC]-Klammer nach KNG", "gen", 36))}${at(400, 204, chain([["cōnsul", BLUE], ["[perīculō", GREEN], ["commōtus]", BLUE]], 40))}${label(400, 306, "KNG: cōnsul ↔ commōtus", "#edf7f0", GREEN, 36)}`)}`,
};

/* ---------- 41. l6-uebersetzungstechniken ---------- */
export const technikenScene: Picture = {
	label: "Drei Übersetzungstechniken im Tabulārium: Wort-für-Wort, Wortblockmethode und Konstruktionsmethode am selben Satz.",
	art: `${villa("#5f4c3a", "#f2e1be")}
	<rect x="44" y="24" width="712" height="104" rx="14" fill="#fffdf6" stroke="#b99f6f" stroke-width="4"/>
	${at(400, 56, text("Hāc vōce excitātī mīlitēs", 36, INK))}
	${at(400, 100, text("ad portās cucurrērunt.", 36, INK))}
	${when("0", `${at(400, 254, sign(["3 Werkzeuge", "Wähle eine Übersetzungstechnik!"], 38, "#fffdf6", BLUE))}`)}
	${when("1", `${at(400, 178, banner("Wort-für-Wort (nur Roh-Entwurf)", "verb", 36))}${at(400, 294, sign(["Durch diese Stimme aufgeschreckt", "Soldaten liefen → umbauen!"], 36, "#fdf0ed", RED))}`)}
	${when("2", `${at(400, 178, banner("Wortblockmethode (links → rechts)", "gen", 36))}${at(400, 294, sign(["[Hāc vōce excitātī mīlitēs]", "[ad portās] [cucurrērunt]"], 36, "#edf7f0", GREEN))}`)}
	${when("3", `${at(400, 178, banner("Konstruktionsmethode (Prädikat → ?)", "nom", 36))}${at(400, 294, sign(["1. cucurrērunt (liefen) → Wer?", "2. mīlitēs [Hāc vōce excitātī]"], 36, "#eef4fc", BLUE))}`)}`,
};

/* ---------- 42. l6-fehleranalyse-textaufbau ---------- */
export const fehlerScene: Picture = {
	label: "Korrekturtisch im Tabulārium: Vier typische Klasse-6-Fehler erkennen und sauber berichtigen.",
	art: `${villa("#7a3b3b", "#f2e1be")}
	${at(400, 200, tabula(716, 326))}
	${when("0", `${at(400, 198, sign(["4-Punkte-Fehlercheck", "Klick einen Stolperstein an!"], 38, "#fffdf6", RED))}`)}
	${when("1", `${at(400, 114, banner("1. Passiv-Dreher", "verb", 36))}${at(400, 244, sign(["Urbs ā mīlitibus servāta est", "✓ wurde von Soldaten gerettet"], 36, "#fffdf6", GREEN))}`)}
	${when("2", `${at(400, 114, banner("2. est-Zeitfalle", "acc", 36))}${at(400, 244, sign(["Templum captum est", "✓ wurde eingenommen (nicht: wird!)"], 36, "#fffdf6", BROWN))}`)}
	${when("3", `${at(400, 114, banner("3. PC-Kasusfalle", "nom", 36))}${at(400, 244, sign(["Puer fīliam rīdentem vīdit", "✓ fīliam ↔ rīdentem (Akk.!)"], 36, "#fffdf6", BLUE))}`)}
	${when("4", `${at(400, 114, banner("4. tam … ut nōn", "dat", 36))}${at(400, 244, sign(["Konsekutivsatz mit ut nōn", "✓ so …, dass … nicht (nicht: damit!)"], 36, "#fffdf6", PURPLE))}`)}`,
};

/* ---------- 43. l6-lernstrategien-pruefung ---------- */
export const lernenScene: Picture = {
	label: "Vier Lernkarten auf dem Studiertisch: Stammformen-Eselsbrücken über Englisch und Deutsch sowie Nachschlage-Regel.",
	art: `${villa("#3d6a5a", "#f2e2be")}
	<rect x="40" y="34" width="340" height="148" rx="16" fill="#fffdf6" stroke="${BLUE}" stroke-width="5"/>
	${at(210, 86, text("captum", 40, BLUE))}
	${at(210, 138, text("EN: capture", 36, INK))}
	<rect x="420" y="34" width="340" height="148" rx="16" fill="#fffdf6" stroke="${RED}" stroke-width="5"/>
	${at(590, 86, text("scrīptum", 40, RED))}
	${at(590, 138, text("DE: Skript", 36, INK))}
	<rect x="40" y="218" width="340" height="148" rx="16" fill="#fffdf6" stroke="${PURPLE}" stroke-width="5"/>
	${at(210, 270, text("missum", 40, PURPLE))}
	${at(210, 322, text("DE/EN: Mission", 36, INK))}
	<rect x="420" y="218" width="340" height="148" rx="16" fill="#fffdf6" stroke="${TEAL}" stroke-width="5"/>
	${at(590, 270, text("Nachschlagen", 38, TEAL))}
	${at(590, 322, text("veterum → vetus", 36, INK))}
	${when("captum", `<rect x="34" y="28" width="352" height="160" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("scriptum", `<rect x="414" y="28" width="352" height="160" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("missum", `<rect x="34" y="212" width="352" height="160" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("lexikon", `<rect x="414" y="212" width="352" height="160" rx="18" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 44. l6-kreativ-praesentation-team ---------- */
export const teamScene: Picture = {
	label: "Kreativ-Ausstellung im Tabulārium: Museumsplakat zu Pompeji, Comic-Storyboard und wertschätzendes Team-Feedback.",
	art: `${square("#a8d6ec")}
	${person("lucia", 100, 366, 0.86, { mood: "happy" })}
	${person("marcus", 700, 366, 0.86, { mood: "happy" })}
	${when("0", `${at(400, 184, sign(["Kreativ & im Team", "Plakat · Comic · Feedback"], 38, "#fffdf6", BLUE))}`)}
	${when("1", `${at(400, 74, banner("Museumsplakat Pompeji", "verb", 36))}${at(400, 214, sign(["Pompēiī annō LXXIX", "cinere opertī"], 38, "#fffdf6", RED))}`)}
	${when("2", `${at(400, 74, banner("Comic & Hörszene", "nom", 36))}${at(400, 214, sign(["4 klare Stationen", "kurze lateinische Zitate"], 36, "#fffdf6", BLUE))}`)}
	${when("3", `${at(400, 74, banner("Faires Team-Feedback", "gen", 36))}${at(400, 214, sign(["1. Erst Anerkennung", "2. Konkreter Formhinweis"], 36, "#fffdf6", GREEN))}`)}`,
};
