// Stop 2: Brest (Adjektive, Demonstrativa, Verneinung, Relativsätze, Verben).
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, label, plate, speech } from "./ink";
import { type Picture, at, when } from "./picture";
import {
	arrow,
	bike,
	cross,
	door,
	house,
	indoor,
	outdoor,
	sun,
	table,
	text,
	tree,
} from "./props";
import { awning, bowl, crepe, racket, schoolBag } from "./things";

/** 5. Adjektivangleichung & -stellung: tune n0..n3 × c0..c1 (all grammatically right!). */
export const accord: Picture = {
	label: "Platz in Brest mit Fahrrädern, Häusern und Park zum Anpassen und Platzieren von Adjektiven",
	art: [
		outdoor("#94cde6", "#ebf6ee", "#9ecd8a", "#72b066"),
		sun(708, 66, 28),
		// n0: un vélo (vert / rouge)
		when(
			"n0+c0",
			at(400, 326, bike("#2c8a48"), 1.25) +
				label(400, 92, "un vélo vert", "#fffdf6", GREEN, 44),
		),
		when(
			"n0+c1",
			at(400, 326, bike("#d2423a"), 1.25) +
				label(400, 92, "un vélo rouge", "#fffdf6", RED, 44),
		),
		// n1: une petite rue (verte / blanche)
		when(
			"n1+c0",
			at(230, 324, house("#e7b98f", "#a94f43")) +
				at(570, 324, house("#e7b98f", "#a94f43")) +
				`<path d="M350 398L385 268H415L450 398Z" fill="#b7c0cb"/>` +
				at(400, 272, tree("#2c8a48", 0.72)) +
				label(400, 92, "une petite rue verte", "#fffdf6", GREEN, 42),
		),
		when(
			"n1+c1",
			at(230, 324, house("#f7f4ec", "#7b8a99")) +
				at(570, 324, house("#f7f4ec", "#7b8a99")) +
				`<path d="M350 398L385 268H415L450 398Z" fill="#d8dde4"/>` +
				label(400, 92, "une petite rue blanche", "#fffdf6", BLUE, 42),
		),
		// n2: deux petites maisons (vertes / blanches)
		when(
			"n2+c0",
			at(275, 330, house("#74b876", "#3d7a46"), 0.95) +
				at(525, 330, house("#74b876", "#3d7a46"), 0.95) +
				label(400, 92, "deux petites maisons vertes", "#fffdf6", GREEN, 40),
		),
		when(
			"n2+c1",
			at(275, 330, house("#fffdf6", "#a94f43"), 0.95) +
				at(525, 330, house("#fffdf6", "#a94f43"), 0.95) +
				label(400, 92, "deux petites maisons blanches", "#fffdf6", BLUE, 40),
		),
		// n3: deux grandes places (vertes / rouges)
		when(
			"n3+c0",
			`<rect x="108" y="218" width="250" height="120" rx="14" fill="#63aa61" stroke="#fffdf6" stroke-width="5"/>` +
				`<rect x="442" y="218" width="250" height="120" rx="14" fill="#63aa61" stroke="#fffdf6" stroke-width="5"/>` +
				at(233, 294, tree("#2c7040", 0.55)) +
				at(567, 294, tree("#2c7040", 0.55)) +
				label(400, 92, "deux grandes places vertes", "#fffdf6", GREEN, 40),
		),
		when(
			"n3+c1",
			`<rect x="108" y="218" width="250" height="120" rx="14" fill="#d96357" stroke="#fffdf6" stroke-width="5"/>` +
				`<rect x="442" y="218" width="250" height="120" rx="14" fill="#d96357" stroke="#fffdf6" stroke-width="5"/>` +
				label(400, 92, "deux grandes places rouges", "#fffdf6", RED, 40),
		),
	].join(""),
};

/** 6. Demonstrativbegleiter: 0 = Start, 1 = ce sac, 2 = cet hôtel, 3 = cette veste, 4 = ces chaussures. */
export const demonstratifs: Picture = {
	label: "Marktstand und Hotel in Brest: ce sac, cet hôtel, cette veste und ces chaussures",
	art: [
		outdoor("#9ad2ea", "#eef6ef", "#9fcd8c", "#74b366"),
		// Market awning left-center
		at(258, 126, awning(430, "#c43a49", "#fff8ec")),
		`<rect x="52" y="240" width="412" height="92" rx="8" fill="#c98a55" stroke="#7d4f28" stroke-width="4"/>`,
		// 1: sac (x=130, y=240)
		at(130, 240, schoolBag("#d97724"), 0.9),
		// 3: veste (x=266, y=240)
		at(
			266,
			234,
			`<path d="M-34-62L-14-74H14L34-62 44-16 26-12 20-40V10H-20V-40L-26-12-44-16Z" fill="#2f7fb5" stroke="#1e5378" stroke-width="4"/>`,
		),
		// 4: chaussures (x=392, y=240)
		at(
			392,
			238,
			`<rect x="-46" y="-28" width="42" height="24" rx="9" fill="#74408f"/><rect x="4" y="-28" width="42" height="24" rx="9" fill="#74408f"/>`,
		),
		// 2: Hôtel on the right (x=646, y=322)
		at(
			646,
			328,
			`<rect x="-98" y="-208" width="196" height="208" rx="8" fill="#f3dfc0" stroke="#8a5f3b" stroke-width="4"/>` +
				`<rect x="-82" y="-190" width="164" height="54" rx="8" fill="#2f5fa8"/>` +
				at(0, -163, text("HÔTEL", 40, "#fff")) +
				`<rect x="-26" y="-76" width="52" height="76" fill="#7a4e32"/>`,
		),
		// Dynamic highlight & badge
		when("0", label(400, 68, "ce · cet · cette · ces", "#fffdf6", INK, 42)),
		when(
			"1",
			`<circle cx="130" cy="204" r="64" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(400, 68, "ce sac (m. Kons.)", "#fff5cc", BLUE, 42),
		),
		when(
			"2",
			`<rect x="538" y="108" width="216" height="230" rx="12" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(380, 68, "cet hôtel (m. h)", "#fff5cc", PURPLE, 42),
		),
		when(
			"3",
			`<circle cx="266" cy="204" r="62" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(400, 68, "cette veste (f.)", "#fff5cc", RED, 42),
		),
		when(
			"4",
			`<circle cx="392" cy="222" r="58" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(400, 68, "ces chaussures (Pl.)", "#fff5cc", GREEN, 42),
		),
	].join(""),
};

/** 7. Verneinung: 0 = Start, 1 = ne … plus, 2 = ne … jamais, 3 = ne … rien, 4 = passé composé. */
export const negation: Picture = {
	label: "Léa in Brest: ne … plus (kein Kino mehr), ne … jamais (nie allein Tennis), ne … rien (leere Tasche)",
	art: [
		indoor("#ece4d4", "#ba8e63", "#7d5836"),
		at(160, 358, figure("lea", { mood: "think", right: [46, -110, 62, -98] })),
		when("0", label(485, 194, "ne … plus · jamais · rien", "#fffdf6", INK, 42)),
		// 1: ne ... plus (cinema ticket crossed out)
		when(
			"1",
			at(
				500,
				186,
				`<rect x="-210" y="-110" width="420" height="220" rx="16" fill="#fffdf6" stroke="#b8332a" stroke-width="5"/>` +
					at(0, -56, text("Mardi · Cinéma", 42, INK)) +
					at(0, 12, cross("#d2423a", 1.7)) +
					at(0, 74, text("ne va plus", 42, RED)),
			),
		),
		// 2: ne ... jamais (tennis racket alone crossed out)
		when(
			"2",
			at(
				500,
				186,
				`<rect x="-210" y="-110" width="420" height="220" rx="16" fill="#fffdf6" stroke="#2f5fa8" stroke-width="5"/>` +
					at(-120, 42, racket, 0.9) +
					at(18, -18, text("seule ?", 42, INK)) +
					at(146, -18, cross("#d2423a", 1.2)) +
					at(0, 72, text("ne joue jamais", 42, BLUE)),
			),
		),
		// 3: ne ... rien (empty open bag)
		when(
			"3",
			at(
				500,
				186,
				`<rect x="-210" y="-110" width="420" height="220" rx="16" fill="#fffdf6" stroke="#74408f" stroke-width="5"/>` +
					at(-100, 44, schoolBag("#74408f"), 0.95) +
					at(60, -14, text("leer !", 42, PURPLE)) +
					at(0, 72, text("ne trouve rien", 42, PURPLE)),
			),
		),
		// 4: passé composé frame around auxiliary
		when(
			"4",
			at(
				500,
				186,
				`<rect x="-235" y="-110" width="470" height="220" rx="16" fill="#fffdf6" stroke="#2c7040" stroke-width="5"/>` +
					at(0, -48, text("Je n’ai jamais", 44, GREEN)) +
					at(0, 12, text("visité Nantes.", 42, INK)) +
					at(0, 72, text("Klammer um ai", 38, BROWN)),
			),
		),
	].join(""),
};

/** 8. Relativsätze qui / que / où: 0 = Start, 1 = qui (Subjekt), 2 = que (Objekt), 3 = où (Ort). */
export const relatifs: Picture = {
	label: "Skatepark in Brest: Zoé (qui), Helm ihres Bruders (que) und der Sportpark (où)",
	art: [
		outdoor("#94cde6", "#eef7ec", "#a3d18d", "#74b366"),
		sun(712, 66, 28),
		at(684, 314, tree("#59994a", 0.9)),
		// Zoé on skateboard left (qui)
		at(
			210,
			346,
			`<rect x="-46" y="-8" width="92" height="12" rx="6" fill="#d95b4c"/><circle cx="-26" cy="8" r="7" fill="#2a2430"/><circle cx="26" cy="8" r="7" fill="#2a2430"/>` +
				at(0, -10, figure("zoe", { mood: "happy", right: [44, -108, 60, -96] }), 0.95),
		),
		// Helmet in center (que)
		at(
			425,
			296,
			`<path d="M-42 0A42 40 0 0 1 42 0Z" fill="#2f7fb5" stroke="#1e5378" stroke-width="4"/><path d="M-42 0H42" stroke="#ffe08a" stroke-width="8"/>`,
		),
		// Park sign right (où)
		at(
			612,
			318,
			`<path d="M0 0V-112" stroke="#5c4632" stroke-width="8"/><rect x="-78" y="-164" width="156" height="58" rx="10" fill="#2c7040" stroke="#fff" stroke-width="4"/>` +
				at(0, -135, text("PARC", 42, "#fff")),
		),
		// Interactive indicators
		when("0", label(400, 74, "qui · que · où", "#fffdf6", INK, 44)),
		when(
			"1",
			arrow(210, 122, 210, 166, BLUE, 8) +
				label(340, 76, "la fille qui fait du skate", "#e6f2fb", BLUE, 40),
		),
		when(
			"2",
			arrow(425, 122, 425, 240, RED, 8) +
				label(410, 76, "le casque que son frère porte", "#fde8e8", RED, 38),
		),
		when(
			"3",
			arrow(612, 118, 612, 148, GREEN, 8) +
				label(430, 76, "le parc où je joue", "#e6f6ec", GREEN, 42),
		),
	].join(""),
};

/** 9. Verben auf -ir: finir (mit -iss- Brücke im Plural) vs. sortir (ohne -iss-). */
const IR_PERSONS = ["je", "il / elle", "nous", "vous", "ils / elles"];
const FINIR_FORMS = ["je finis", "il finit", "nous finissons", "vous finissez", "ils finissent"];
const SORTIR_FORMS = ["je sors", "il sort", "nous sortons", "vous sortez", "ils sortent"];
export const verbesIr: Picture = {
	label: "Vergleich der Verben finir und sortir mit oder ohne -iss- im Plural",
	art: [
		indoor("#e9edf4", "#9aa7b8", "#5f6c80"),
		// Left panel: Verb header
		`<rect x="38" y="34" width="724" height="332" rx="18" fill="#fffdf6" stroke="#8a96a8" stroke-width="5"/>`,
		...IR_PERSONS.flatMap((_, pi) => {
			const plural = pi >= 2;
			return [
				when(
					`v0+p${pi}`,
					at(400, 96, plate(290, "finir", "#2f5fa8", "#fff", 46)) +
						at(400, 204, plate(430, FINIR_FORMS[pi], "#e6f2fb", BLUE, 48)) +
						at(
							400,
							304,
							plate(
								430,
								plural ? "Plural mit -iss-" : "Singular: kein -iss-",
								plural ? "#fff5cc" : "#eef2f6",
								plural ? RED : INK,
								40,
							),
						),
				),
				when(
					`v1+p${pi}`,
					at(400, 96, plate(290, "sortir", "#2c7040", "#fff", 46)) +
						at(400, 204, plate(430, SORTIR_FORMS[pi], "#e6f6ec", GREEN, 48)) +
						at(
							400,
							304,
							plate(430, "kein -iss- im Plural", "#eef2f6", GREEN, 40),
						),
				),
			];
		}),
	].join(""),
};

/** 10. Savoir, mettre, ouvrir: 0 = Start, 1 = savoir (crêpes), 2 = ouvrir (placard), 3 = mettre (bol). */
export const verbesUtiles: Picture = {
	label: "Koch-AG in Brest: Jade kann Crêpes machen (savoir), Schrank öffnen (ouvrir) und Mehl in die Schüssel geben (mettre)",
	art: [
		indoor("#f6e4c8", "#c29263", "#8a5f3b"),
		// Kitchen cupboard on left (ouvrir)
		at(154, 312, when("0 1 3", door("#4f86b5", false)) + when("2", door("#4f86b5", true))),
		// Kitchen table center-right
		at(520, 358, table(360, "#c98a55", 88)),
		// Bowl on table (mettre)
		at(445, 270, bowl("#2c7040")),
		// Crêpe plate on table (savoir)
		at(610, 270, crepe),
		// Jade standing behind table
		at(325, 358, figure("jade", { mood: "happy", right: [46, -110, 62, -96] })),
		// Status banners
		when("0", label(430, 74, "savoir · ouvrir · mettre", "#fffdf6", INK, 42)),
		when(
			"1",
			`<circle cx="610" cy="252" r="66" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				speech(470, 76, "Je sais faire !", 80, 56, "#fff5cc", 42),
		),
		when(
			"2",
			`<rect x="86" y="102" width="136" height="218" rx="10" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(460, 76, "nous ouvrons (wie -er)", "#e6f2fb", BLUE, 42),
		),
		when(
			"3",
			`<circle cx="445" cy="250" r="62" fill="none" stroke="#ffd166" stroke-width="8"/>` +
				label(460, 76, "nous mettons", "#e6f6ec", GREEN, 44),
		),
	].join(""),
};
