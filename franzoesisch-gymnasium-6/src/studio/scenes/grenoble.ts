// Stop 6: Grenoble (Austauschformular, Bahnhofsansage, Menü & Crêpe-Rezept).
import { BLUE, BROWN, GREEN, INK, RED, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { indoor, speaker, table, text, waves } from "./props";
import { bowl, crepe, fastTrain, rails } from "./things";

/** 21. Austauschformular (fiktive Daten: Jade Legrand, 8 mai, Nantes). */
export const formulaire: Picture = {
	label: "Fiktives Austauschformular für Jade Legrand mit Vorname, Nachname, Geburtsdatum, Adresse, Ort und Hobbys",
	art: [
		indoor("#e7ecf2", "#9ba7b8", "#657488"),
		// Form card
		`<rect x="42" y="22" width="716" height="356" rx="16" fill="#fffdf6" stroke="#4f6c94" stroke-width="5"/>`,
		`<rect x="42" y="22" width="716" height="62" rx="14" fill="#2f5fa8"/>`,
		at(400, 54, text("FICHE D’ÉCHANGE · EXEMPLE", 40, "#fff")),
		// Row highlights
		when("prenom all", `<rect x="60" y="92" width="322" height="60" rx="10" fill="#fff3be" stroke="#d99a1e" stroke-width="4"/>`),
		when("nom all", `<rect x="398" y="92" width="340" height="60" rx="10" fill="#fde8e8" stroke="#b8332a" stroke-width="4"/>`),
		when("naissance all", `<rect x="60" y="160" width="678" height="58" rx="10" fill="#e6f2fb" stroke="#2f5fa8" stroke-width="4"/>`),
		when("ville all", `<rect x="60" y="294" width="678" height="62" rx="10" fill="#e6f6ec" stroke="#2c7040" stroke-width="4"/>`),
		// Form text (all >= 36, plenty of breathing room)
		at(221, 122, text("Prénom : Jade", 38, INK)),
		at(568, 122, text("Nom : Legrand", 38, RED)),
		at(400, 189, text("Date de naissance : 8 mai", 38, BLUE)),
		at(400, 254, text("Adresse : 7, rue des Écoles", 38, INK)),
		at(400, 325, text("44000 Nantes · vélo, musique", 36, GREEN)),
	].join(""),
};

/** 22. Bahnhofsansage (Hörlektion): beats 0..3 (Lyon 9 h V.4; Nantes 10 h 30 → 11 h V.6). */
export const trajet: Picture = {
	label: "Abfahrtstafel am Bahnhof: Lyon 9 Uhr Gleis 4 und Nantes neu um 11 Uhr statt 10:30 Uhr von Gleis 6",
	art: [
		indoor("#e4eaf2", "#8e9bb0", "#5b687d"),
		rails(378),
		// Departure board
		`<rect x="34" y="24" width="732" height="236" rx="16" fill="#1d2b45" stroke="#6d7f9c" stroke-width="5"/>`,
		at(220, 62, text("DÉPARTS", 40, "#ffe08a")),
		// Speaker on top right of board
		at(690, 64, speaker(), 0.56),
		when("1 2 3", at(604, 64, waves("#ffe08a", 3), 0.72)),
		// Row 1: Lyon 9 h Voie 4 (always valid)
		`<rect x="54" y="96" width="692" height="64" rx="10" fill="#293d60"/>`,
		at(400, 128, text("Lyon · 9 h · Voie 4", 42, "#ffffff")),
		// Row 2: Nantes old vs new
		`<rect x="54" y="176" width="692" height="68" rx="10" fill="#293d60"/>`,
		when("0 1", at(400, 210, text("Nantes · 10 h 30 · Voie 6", 42, "#d8e3f2"))),
		when(
			"2 3",
			`<rect x="54" y="176" width="692" height="68" rx="10" fill="#3b2c1a" stroke="#ffd166" stroke-width="4"/>` +
				at(400, 210, text("Nantes · 11 h · Voie 6 !", 42, "#ffe08a")),
		),
		// Fast train rolling in
		when("0 1 2", at(430, 376, fastTrain(350, "#2f7fb5"), 0.92)),
		when("3", at(220, 376, fastTrain(390, "#c43a49"), 0.92)),
		when("1", label(210, 314, "Annonce !", "#fff5cc", RED, 40)),
		when("2 3", label(170, 314, "au lieu de 10 h 30", "#fff5cc", BROWN, 36)),
	].join(""),
};

/** 23. Menü & Crêpe-Rezept: beats 0 = Menu du jour, 1 = farine dans un bol, 2 = œufs + lait, 3 = faites cuire. */
export const restaurant: Picture = {
	label: "Tageskarte im Bistro (Suppe, Käse-Crêpe, Obstsalat) und die drei Schritte des Crêpe-Rezepts",
	art: [
		indoor("#f5e4c8", "#bc8d60", "#825a36"),
		// Left: Bistro menu slate (x=24..456, width 432)
		`<rect x="24" y="28" width="432" height="340" rx="14" fill="#26323d" stroke="#8a5f3b" stroke-width="6"/>`,
		at(240, 76, text("MENU DU JOUR", 42, "#ffe08a")),
		`<path d="M52 106H428" stroke="#6f8090" stroke-width="3"/>`,
		at(240, 152, text("1. Soupe de légumes", 38, "#eef4f8")),
		at(240, 224, text("2. Crêpe au fromage", 38, "#fff5cc")),
		at(240, 296, text("3. Salade de fruits", 38, "#c9f2d4")),
		// Right: Kitchen recipe counter (x=474..782)
		at(628, 362, table(294, "#c98a55", 88)),
		when("0", label(628, 128, "Recette · 3 étapes", "#fffdf6", INK, 36) + at(628, 274, bowl("#2f5fa8"))),
		when(
			"1",
			label(628, 92, "1 · D’abord", "#e6f2fb", BLUE, 40) +
				label(628, 162, "farine → bol", "#fffdf6", INK, 38) +
				at(628, 274, bowl("#2f5fa8")),
		),
		when(
			"2",
			label(628, 92, "2 · Ensuite", "#e6f6ec", GREEN, 40) +
				label(628, 162, "2 œufs + lait", "#fffdf6", INK, 38) +
				at(588, 274, bowl("#2c7040")) +
				`<ellipse cx="678" cy="252" rx="16" ry="22" fill="#f7e3c3" stroke="#b9935c" stroke-width="3"/>` +
				`<ellipse cx="716" cy="252" rx="16" ry="22" fill="#f7e3c3" stroke="#b9935c" stroke-width="3"/>`,
		),
		when(
			"3",
			label(628, 92, "3 · Enfin", "#fde8e8", RED, 40) +
				label(628, 162, "faites cuire !", "#fff5cc", RED, 38) +
				at(628, 274, crepe, 1.15),
		),
	].join(""),
};
