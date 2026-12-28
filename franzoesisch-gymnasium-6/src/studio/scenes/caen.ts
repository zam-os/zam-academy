// Stop 3: Caen (Direkte, indirekte und betonte Pronomen).
import { figure } from "../people";
import { BLUE, GREEN, INK, PURPLE, RED, label, plate, speech } from "./ink";
import { type Picture, at, when } from "./picture";
import { arrow, bike, indoor, outdoor, phone, sun, text } from "./props";
import { bus, sign } from "./things";

/** 11. Direkte Objektpronomen le / la / l’ / les: 0 = Start, 1 = le, 2 = les, 3 = la (vor Infinitiv), 4 = l’. */
export const objetsDirects: Picture = {
	label: "Bahnhofsvorplatz in Caen: Fahrrad (le), Fahrpläne (les), Buslinie 2 (la) und Buch öffnen (l’)",
	art: [
		outdoor("#97cde6", "#eef7ec", "#a5d08d", "#74b366"),
		sun(714, 68, 28),
		at(146, 356, bike("#2f7fb5"), 0.82),
		at(418, 314, sign(228, "HORAIRES", "#2c7040")),
		at(650, 356, bus("#d95b4c"), 0.82),
		at(246, 378, figure("lina", { mood: "happy", right: [44, -108, 60, -96] }), 0.84),
		// Top banner showing pronoun replacing direct object
		when("0", label(400, 72, "le · la · l’ · les", "#fffdf6", INK, 44)),
		when(
			"1",
			`<circle cx="146" cy="308" r="74" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(400, 72, "le vélo → Elle le trouve.", "#e6f2fb", BLUE, 42),
		),
		when(
			"2",
			`<rect x="296" y="156" width="244" height="76" rx="12" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(400, 72, "les horaires → Elle les montre.", "#e6f6ec", GREEN, 40),
		),
		when(
			"3",
			`<rect x="542" y="254" width="218" height="110" rx="14" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(400, 72, "la ligne 2 → Elle va la prendre.", "#fde8e8", RED, 40),
		),
		when(
			"4",
			label(400, 72, "le livre → Je vais l’ouvrir.", "#f4eaf9", PURPLE, 42),
		),
	].join(""),
};

/** 12. Direkte vs. indirekte Objektpronomen: 0 = Start, 1 = voir (le/la/les), 2 = téléphoner à (lui), 3 = donner à (leur). */
export const objetsIndirects: Picture = {
	label: "Caen: Sehen ohne à (le/la/les) im Vergleich zu anrufen und geben mit à (lui/leur)",
	art: [
		indoor("#f3e3c8", "#c29263", "#8a5f3b"),
		at(170, 358, figure("jade", { mood: "happy", right: [48, -110, 66, -98] })),
		// 1: voir (direct, NO à)
		when(
			"0 1",
			at(615, 358, figure("lina", { mood: "happy" })) +
				arrow(248, 224, 540, 224, BLUE, 8) +
				label(395, 184, "voir (ohne à)", "#e6f2fb", BLUE, 40),
		),
		when("0", label(400, 74, "voir → la · parler à → lui", "#fffdf6", INK, 42)),
		when("1", label(400, 74, "Elle voit Lina → Elle la voit.", "#e6f2fb", BLUE, 40)),
		// 2: téléphoner à (indirect -> lui)
		when(
			"2",
			at(400, 290, phone(106, 174, at(0, -96, text("à", 54, RED)))) +
				at(635, 358, figure("lina", { mood: "happy" })) +
				label(400, 74, "téléphoner à → Elle lui téléphone.", "#fde8e8", RED, 38),
		),
		// 3: donner à ses cousins (plural indirect -> leur)
		when(
			"3",
			at(560, 358, figure("malik", { mood: "happy" })) +
				at(675, 358, figure("noe", { mood: "happy" })) +
				arrow(248, 226, 488, 226, GREEN, 8) +
				at(370, 226, plate(144, "à + Pl.", "#fff5cc", GREEN, 40)) +
				label(400, 74, "donner aux cousins → Elle leur donne.", "#e6f6ec", GREEN, 38),
		),
	].join(""),
};

/** 13. Betonte Pronomen (moi, toi, lui, elle, nous, vous, eux, elles): 0..4. */
export const disjoints: Picture = {
	label: "Kinofoyer in Caen: Wer kommt mit? Moi, avec elle, avec eux und avec nous",
	art: [
		indoor("#ede2d2", "#a87e58", "#745234"),
		// Cinema poster backdrop
		`<rect x="52" y="18" width="696" height="72" rx="14" fill="#2b344d" stroke="#c9a26a" stroke-width="4"/>`,
		at(400, 54, text("CINÉMA DE CAEN", 42, "#ffe08a")),
		// Characters in lobby
		at(165, 374, figure("lina", { mood: "happy", right: [46, -124, 58, -148] }), 0.92),
		at(355, 374, figure("zoe", { mood: "happy" }), 0.92),
		at(540, 374, figure("malik", { mood: "happy" }), 0.92),
		at(655, 374, figure("noe", { mood: "happy" }), 0.92),
		// Look cues (above all heads!)
		when("0", label(400, 134, "Qui vient ? · Avec qui ?", "#fffdf6", INK, 40)),
		when("1", speech(215, 136, "Moi !", -35, 52, "#fff5cc", 42)),
		when(
			"2",
			`<rect x="298" y="180" width="114" height="198" rx="14" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(400, 134, "avec Zoé → avec elle", "#fde8e8", RED, 40),
		),
		when(
			"3",
			`<rect x="480" y="180" width="232" height="198" rx="14" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(380, 134, "avec Malik et Tom → avec eux", "#e6f2fb", BLUE, 40),
		),
		when(
			"4",
			label(400, 134, "Et toi ? Tu viens avec nous ?", "#e6f6ec", GREEN, 40),
		),
	].join(""),
};
