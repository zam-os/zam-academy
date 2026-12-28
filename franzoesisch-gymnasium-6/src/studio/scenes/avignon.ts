// Stop 7: Avignon (Feste & Mittwochsvergleich, Schulplakat, Comic in drei Bildern).
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, label, plate } from "./ink";
import { type Picture, at, when } from "./picture";
import { basket, bike, bubble, indoor, outdoor, sun, text } from "./props";
import { calendar, schoolBag } from "./things";

const twoLineSpeech = (
	x: number,
	y: number,
	top: string,
	bottom: string,
	w: number,
	tx: number,
	ty: number,
	colour: string,
): string =>
	at(
		x,
		y,
		bubble(
			w,
			98,
			tx,
			ty,
			at(0, -19, text(top, 36)) + at(0, 21, text(bottom, 36)),
			colour,
		),
	);

/** 24. Feste & konkrete Mittwochsvergleiche: 0 = Start, 1 = rentrée, 2 = galette, 3 = Pâques, 4 = mercredi. */
export const calendrier: Picture = {
	label: "Feste und Schulalltag: Schulbeginn (la rentrée), Dreikönigskuchen (la galette), Ostern (Pâques) und Mittwochsvergleich",
	art: [
		indoor("#f4e8d4", "#bd9165", "#805a36"),
		when(
			"0",
			at(400, 82, text("FÊTES ET MERCREDI", 42, BROWN)) +
				at(160, 224, plate(210, "Rentrée", "#e6f2fb", BLUE, 40)) +
				at(400, 224, plate(210, "Galette", "#fff5cc", BROWN, 40)) +
				at(640, 224, plate(210, "Pâques", "#e6f6ec", GREEN, 40)) +
				label(400, 326, "Jade (12 h) & Ben (15 h)", "#fffdf6", PURPLE, 40),
		),
		// 1: La rentrée (September)
		when(
			"1",
			at(186, 118, calendar("SEPT.", "1", "Rentrée")) +
				at(530, 322, schoolBag("#2f7fb5"), 1.35) +
				label(530, 96, "la rentrée", "#e6f2fb", BLUE, 44) +
				label(530, 174, "Schulbeginn", "#fffdf6", INK, 40),
		),
		// 2: La galette des rois (Janvier + crown + fève)
		when(
			"2",
			at(100, 118, calendar("JANV.", "6", "Galette")) +
				// Golden galette circle + crown + tiny fève
				at(
					516,
					252,
					`<ellipse rx="132" ry="68" fill="#e2a74d" stroke="#9e671e" stroke-width="5"/>` +
						`<path d="M-92-12L92 12M-92 12L92-12M0-54V54" stroke="#b97f2c" stroke-width="4"/>` +
						`<path d="M-64-92L-48-146-16-108 0-154 16-108 48-146 64-92Z" fill="#ffd166" stroke="#b88414" stroke-width="4"/>` +
						`<circle cx="62" cy="14" r="18" fill="#4f94bd" stroke="#fff" stroke-width="4"/>`,
				) +
				label(516, 66, "la galette & la fève", "#fff5cc", BROWN, 42),
		),
		// 3: Pâques (chocolate eggs)
		when(
			"3",
			outdoor("#9ad2ea", "#eef7ec", "#a5d08d", "#74b366") +
				sun(708, 66, 28) +
				at(210, 332, basket(), 1.25) +
				`<ellipse cx="445" cy="316" rx="28" ry="38" fill="#7a4626" stroke="#4d2a16" stroke-width="4"/>` +
				`<ellipse cx="520" cy="324" rx="28" ry="38" fill="#d94f70" stroke="#8f2944" stroke-width="4"/>` +
				`<ellipse cx="595" cy="316" rx="28" ry="38" fill="#f2b632" stroke="#a67514" stroke-width="4"/>` +
				label(400, 82, "Pâques · œufs en chocolat", "#fffdf6", GREEN, 42),
		),
		// 4: Wednesday timetable comparison (proportional bars: 8h–12h = 4h vs 8h–15h = 7h)
		when(
			"4",
			`<rect x="44" y="34" width="712" height="332" rx="16" fill="#fffdf6" stroke="#8a7a64" stroke-width="5"/>` +
				at(400, 82, text("MERCREDI (BEISPIEL)", 40, PURPLE)) +
				// Jade: 4 hours (width 240)
				at(134, 168, text("Jade", 40, BLUE)) +
				`<rect x="218" y="138" width="240" height="58" rx="10" fill="#2f5fa8"/>` +
				at(338, 168, text("→ 12 h", 40, "#fff")) +
				// Ben: 7 hours (width 420)
				at(134, 250, text("Ben", 40, GREEN)) +
				`<rect x="218" y="220" width="420" height="58" rx="10" fill="#2c7040"/>` +
				at(428, 250, text("→ 15 h", 40, "#fff")) +
				label(400, 326, "konkret vergleichen · kein Klischee", "#fff5cc", INK, 36),
		),
	].join(""),
};

/** 25. Schulplakat (erfundenes Beispiel: Samedi 18 mai 14 h, Atelier BD 15 h, Concert 16 h, Gratuit). */
export const affiche: Picture = {
	label: "Erfundenes Schulplakat: Festival du collège, Samstag 18. Mai 14 Uhr, Comic-Workshop 15 Uhr mit Anmeldung, Konzert 16 Uhr, Eintritt frei",
	art: [
		`<rect width="800" height="400" fill="#cfa072"/>`,
		// Poster sheet
		`<rect x="34" y="20" width="732" height="360" rx="14" fill="#fffdf6" stroke="#2f5fa8" stroke-width="6"/>`,
		// Header bar (spot: titre)
		`<rect x="34" y="20" width="732" height="78" rx="12" fill="#2f5fa8"/>`,
		at(286, 60, text("FESTIVAL DU COLLÈGE", 38, "#fff")),
		at(656, 60, plate(190, "EXEMPLE", "#ffe08a", INK, 36)),
		// Date & place line
		at(400, 124, text("Sam. 18 mai · 14 h · Cour du collège", 36, INK)),
		// Highlight boxes per spot
		when("titre all", `<rect x="44" y="26" width="504" height="66" rx="10" fill="none" stroke="#ffd166" stroke-width="6"/>`),
		when("bd all", `<rect x="52" y="150" width="696" height="92" rx="10" fill="#fde8e8" stroke="#b8332a" stroke-width="4"/>`),
		when("concert all", `<rect x="52" y="252" width="380" height="52" rx="10" fill="#e6f2fb" stroke="#2f5fa8" stroke-width="4"/>`),
		when("gratuit all", `<rect x="52" y="312" width="380" height="56" rx="10" fill="#e6f6ec" stroke="#2c7040" stroke-width="4"/>`),
		// Poster details (all >= 36, generous horizontal & vertical room)
		at(400, 178, text("Atelier BD · 15 h", 38, RED)),
		at(400, 218, text("Inscription obligatoire", 36, RED)),
		at(242, 278, text("Concert · 16 h", 38, BLUE)),
		at(242, 340, text("Entrée gratuite", 38, GREEN)),
		// Bike parking notice bottom right
		at(598, 294, bike("#54606f"), 0.52),
		at(598, 340, text("Vélos à l’entrée", 36, BROWN)),
	].join(""),
};

/** 26. Comic in drei Bildern (Case 1, Case 2, Case 3 — Jade & Malik suchen die Fahrkarte). */
export const bd: Picture = {
	label: "Comic in drei Bildern: Case 1 Jade sucht ihr Ticket, Case 2 Malik schaut in die Tasche, Case 3 Jade findet es in ihrer Jackentasche",
	art: [
		`<rect width="800" height="400" fill="#e8e2d5"/>`,
		// Three comic panels (each 244 wide, 356 tall)
		`<rect x="18" y="22" width="244" height="356" rx="10" fill="#fffdf6" stroke="#2a2430" stroke-width="5"/>`,
		`<rect x="278" y="22" width="244" height="356" rx="10" fill="#fffdf6" stroke="#2a2430" stroke-width="5"/>`,
		`<rect x="538" y="22" width="244" height="356" rx="10" fill="#fffdf6" stroke="#2a2430" stroke-width="5"/>`,
		// Panel labels
		at(140, 48, text("Case 1", 36, BLUE)),
		at(400, 48, text("Case 2", 36, PURPLE)),
		at(660, 48, text("Case 3", 36, GREEN)),
		// Start hint
		when("0", label(400, 212, "3 cases · Problem → Suche → Lösung", "#fff5cc", INK, 38)),
		// Beat 1: Case 1 (Jade searching ticket)
		when(
			"1 2 3",
			at(140, 368, figure("jade", { mood: "worried", right: [40, -110, 52, -96] }), 0.72) +
				twoLineSpeech(140, 128, "Où est", "mon billet ?", 222, 0, 66, "#fff5cc"),
		),
		// Beat 2: Case 2 (Caption Plus tard… + Malik checking bag)
		when(
			"2 3",
			at(400, 96, plate(224, "Plus tard…", "#f4eaf9", PURPLE, 36)) +
				at(366, 372, figure("malik", { mood: "think" }), 0.68) +
				at(460, 360, schoolBag("#2f7fb5"), 0.7) +
				twoLineSpeech(400, 184, "Il n’est", "pas ici.", 192, -24, 62, "#e6f2fb"),
		),
		// Beat 3: Case 3 (Jade finds ticket in her pocket!)
		when(
			"3",
			at(660, 368, figure("jade", { mood: "happy", left: [-40, -112, -52, -130] }), 0.72) +
				`<rect x="590" y="264" width="52" height="32" rx="5" fill="#ffe08a" stroke="#b88414" stroke-width="3"/>` +
				twoLineSpeech(660, 128, "Ah, je l’ai", "trouvé !", 216, 0, 66, "#e6f6ec"),
		),
	].join(""),
};
