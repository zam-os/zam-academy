// Stop 8: Angoulême (Laute & Akzente, Abrufübung & Überarbeiten).
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, label, plate } from "./ink";
import { type Picture, at, when } from "./picture";
import { arrow, indoor, openBook, speaker, text, tick, waves } from "./props";

/** 27. Laute, Lautschrift & Akzente (Hörlektion): 0 = Start, 1 = rue/roue, 2 = bon/vin, 3 = é & où/ou, 4 = tu lis. */
export const sons: Picture = {
	label: "Laut- und Akzentstudio: rue und roue, Nasalvokale bon und vin, Akzente bei été, école und où sowie stummes End-s in tu lis",
	art: [
		indoor("#ece8f2", "#8e9bb0", "#5b687d"),
		`<rect x="34" y="24" width="732" height="352" rx="18" fill="#fffdf6" stroke="#6f6a8a" stroke-width="5"/>`,
		at(104, 82, speaker(), 0.68),
		when("1 2 3 4", at(164, 82, waves("#74408f", 3), 0.74)),
		when(
			"0",
			at(446, 82, text("SONS ET ACCENTS", 44, PURPLE)) +
				at(224, 212, plate(290, "rue /y/ · roue /u/", "#e6f2fb", BLUE, 38)) +
				at(576, 212, plate(290, "bon · vin", "#fde8e8", RED, 40)) +
				at(400, 310, plate(540, "été · école · où / ou · tu lis", "#fff5cc", INK, 38)),
		),
		// 1: rue /ʁy/ vs roue /ʁu/
		when(
			"1",
			at(460, 82, text("/y/ vs. /u/", 46, BLUE)) +
				at(235, 204, plate(290, "rue  /ʁy/", "#e6f2fb", BLUE, 46)) +
				at(565, 204, plate(290, "roue  /ʁu/", "#fde8e8", RED, 46)) +
				label(400, 312, "rund + Zunge vorn vs. hinten", "#fff5cc", INK, 38),
		),
		// 2: Nasal vowels bon /bɔ̃/ & vin /vɛ̃/
		when(
			"2",
			at(460, 82, text("Nasalvokale", 46, RED)) +
				at(235, 204, plate(290, "bon  /bɔ̃/", "#fde8e8", RED, 46)) +
				at(565, 204, plate(290, "vin  /vɛ̃/", "#f4eaf9", PURPLE, 46)) +
				label(400, 312, "n nicht als eigenes n sprechen", "#fff5cc", INK, 38),
		),
		// 3: é (été, école) & où vs ou
		when(
			"3",
			at(460, 82, text("Akzente: é und ù", 44, GREEN)) +
				at(235, 198, plate(290, "été · l’école", "#e6f6ec", GREEN, 42)) +
				at(565, 198, plate(290, "où ? vs. ou", "#fff5cc", BROWN, 42)) +
				label(400, 312, "où = wo · ou = oder", "#e6f2fb", BLUE, 42),
		),
		// 4: silent final -s in tu lis
		when(
			"4",
			at(460, 82, text("Stummes Schluss-s", 44, PURPLE)) +
				at(360, 206, plate(210, "tu li", "#e6f2fb", BLUE, 52)) +
				`<rect x="474" y="177" width="84" height="58" rx="10" fill="#f3f4f6" stroke="#9aa3b5" stroke-width="4" stroke-dasharray="9 6"/>` +
				at(516, 206, text("s", 52, "#7b8494")) +
				label(400, 312, "geschrieben, einzeln nicht hörbar", "#fff5cc", INK, 38),
		),
	].join(""),
};

/** 28. Vokabelheft & Zwei-Durchgänge-Überarbeitung: beats 0..3. */
export const revision: Picture = {
	label: "Lernheft von Lina: erst rechte Seite abdecken und abrufen, dann in zwei Durchgängen Sinn und Angleichung prüfen",
	art: [
		indoor("#f3e6d0", "#b88a5d", "#7d5836"),
		// Open notebook backdrop
		at(400, 384, openBook(690)),
		// Beat 0: Cover right side (active recall)
		when(
			"0",
			at(400, 44, text("1 · ABDECKEN & ABRUFEN", 38, BLUE)) +
				at(212, 184, plate(220, "Bahnhof", "#fffdf6", INK, 38)) +
				`<rect x="412" y="152" width="290" height="64" rx="12" fill="#2f5fa8"/>` +
				at(557, 184, text("? ? ?", 42, "#ffe08a")) +
				label(400, 304, "Erst selbst erinnern!", "#fff5cc", BLUE, 38),
		),
		// Beat 1: Uncover & check word chunk
		when(
			"1",
			at(400, 44, text("2 · PRÜFEN ALS GRUPPE", 38, GREEN)) +
				at(198, 184, plate(200, "Bahnhof", "#fffdf6", INK, 38)) +
				at(512, 184, plate(330, "la gare · à la gare", "#e6f6ec", GREEN, 36)) +
				at(718, 184, tick(GREEN, 0.9)) +
				label(400, 304, "Wortgruppe statt Einzelwort", "#fff5cc", GREEN, 38),
		),
		// Beat 2: Two-pass editing — Pass 1: Sinn & Reihenfolge
		when(
			"2",
			at(400, 44, text("DURCHGANG 1 · SINN", 38, PURPLE)) +
				at(228, 186, plate(240, "D’abord…", "#f4eaf9", PURPLE, 40)) +
				arrow(364, 186, 436, 186, PURPLE, 8) +
				at(572, 186, plate(240, "Puis…", "#f4eaf9", PURPLE, 40)) +
				label(400, 304, "Erst Inhalt & Reihenfolge prüfen", "#fff5cc", PURPLE, 38),
		),
		// Beat 3: Pass 2: One grammar rule (accord)
		when(
			"3",
			at(400, 44, text("DURCHGANG 2 · REGEL", 38, RED)) +
				at(400, 146, plate(450, "Elles sont arrivé", "#fde8e8", RED, 38)) +
				arrow(400, 180, 400, 212, GREEN, 8) +
				at(400, 248, plate(450, "Elles sont arrivées", "#e6f6ec", GREEN, 38)) +
				at(668, 248, tick(GREEN, 0.9)) +
				label(400, 336, "Morgen wiederholen: l’accord", "#fff5cc", GREEN, 38),
		),
	].join(""),
};
