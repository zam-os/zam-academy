// Stop 4: Reims (Passé composé mit avoir, mit être, Wochenend-Geschichte).
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, label, plate } from "./ink";
import { type Picture, at, when } from "./picture";
import { arrow, indoor, outdoor, text } from "./props";
import { apple, awning, cake, fastTrain, rails } from "./things";

/** 14. Passé composé mit avoir: tune s0..s3 × v0..v4 (no subject agreement). */
const AVOIR_SUBJ = ["J’ai", "Elle a", "Nous avons", "Elles ont"];
const AVOIR_PART = ["joué", "fini", "mis", "ouvert", "lu"];
const AVOIR_INF = ["jouer", "finir", "mettre", "ouvrir", "lire"];
export const avoirPasse: Picture = {
	label: "Baukasten für das passé composé mit avoir in Reims: Hilfsverb im Präsens plus Partizip",
	art: [
		indoor("#ece8df", "#b4916a", "#7a5d3d"),
		`<rect x="40" y="30" width="720" height="340" rx="18" fill="#fffdf6" stroke="#a6957c" stroke-width="5"/>`,
		at(400, 82, text("HIER · PASSÉ COMPOSÉ (AVOIR)", 40, BROWN)),
		...AVOIR_SUBJ.flatMap((aux, si) =>
			AVOIR_PART.map((part, vi) =>
				when(
					`s${si}+v${vi}`,
					at(238, 186, plate(290, aux, "#e6f2fb", BLUE, 46)) +
						at(408, 186, text("+", 50, INK)) +
						at(560, 186, plate(240, part, "#fde8e8", RED, 46)) +
						label(
							400,
							296,
							`${AVOIR_INF[vi]} → ${part} (bleibt gleich)`,
							"#fff5cc",
							INK,
							40,
						),
				),
			),
		),
	].join(""),
};

/** 15. Passé composé mit être: tune s0..s3 × v0..v3 (subject agreement -e, -s, -es!). */
const ETRE_SUBJ: { label: string; aux: string; ending: string; note: string; figs: string }[] = [
	{
		label: "Malik",
		aux: "Malik est",
		ending: "",
		note: "m. Sg. → kein Zusatz",
		figs: at(175, 376, figure("malik", { mood: "happy" }), 0.85),
	},
	{
		label: "Lina",
		aux: "Lina est",
		ending: "e",
		note: "f. Sg. → + e",
		figs: at(175, 376, figure("lina", { mood: "happy" }), 0.85),
	},
	{
		label: "Ils",
		aux: "Ils sont",
		ending: "s",
		note: "m. Pl. → + s",
		figs:
			at(130, 376, figure("malik", { mood: "happy" }), 0.82) +
			at(215, 376, figure("lina", { mood: "happy" }), 0.82),
	},
	{
		label: "Elles",
		aux: "Elles sont",
		ending: "es",
		note: "f. Pl. → + es",
		figs:
			at(130, 376, figure("lina", { mood: "happy" }), 0.82) +
			at(215, 376, figure("zoe", { mood: "happy" }), 0.82),
	},
];
const ETRE_STEMS = ["arrivé", "parti", "allé", "sorti"];
export const etrePasse: Picture = {
	label: "Bahnhof in Reims: passé composé mit être und sichtbarer Partizipangleichung (-e, -s, -es)",
	art: [
		outdoor("#94cde6", "#eef6ee", "#a5d08d", "#75b368"),
		rails(366),
		at(470, 366, fastTrain(320, "#2f7fb5"), 0.85),
		...ETRE_SUBJ.flatMap((s, si) =>
			ETRE_STEMS.map((stem, vi) =>
				when(
					`s${si}+v${vi}`,
					s.figs +
						at(
							482,
							122,
							`<rect x="-254" y="-80" width="508" height="162" rx="16" fill="#fffdf6" stroke="#2c7040" stroke-width="5"/>` +
								at(0, -24, text(`${s.aux} ${stem}${s.ending}.`, 44, GREEN)) +
								at(0, 42, plate(420, s.note, "#fff5cc", PURPLE, 40)),
						),
				),
			),
		),
	].join(""),
};

/** 16. Wochenend-Erzählung in drei Bildern: beats 0..3 (D’abord, Puis, Ensuite) + "cards" (drei Bilder ohne französische Lösungswörter). */
export const weekend: Picture = {
	label: "Wochenende in drei Bildern: erst Markt (d’abord), dann Äpfel kaufen (puis), danach Kuchen backen (ensuite)",
	art: [
		indoor("#f3e8d8", "#b98a5f", "#805a36"),
		// Frame 1: D'abord (market)
		`<rect x="26" y="48" width="234" height="296" rx="14" fill="#eef6ee" stroke="#2f5fa8" stroke-width="5"/>`,
		when("0 1 2 3", at(143, 86, text("1 · D’abord", 40, BLUE))),
		when("cards", at(143, 86, text("Bild 1", 40, BLUE))),
		when(
			"1 2 3 cards",
			at(143, 122, awning(210, "#c43a49", "#fff8ec")) +
				at(143, 308, figure("jade", { mood: "happy" }), 0.65),
		),
		when("1 2 3", at(143, 326, plate(210, "au marché", "#fffdf6", INK, 38))),
		// Arrow 1 -> 2
		when("2 3 cards", arrow(262, 196, 282, 196, BLUE, 7)),
		// Frame 2: Puis (apples)
		`<rect x="283" y="48" width="234" height="296" rx="14" fill="#fff8ec" stroke="#2c7040" stroke-width="5"/>`,
		when("0 1 2 3", at(400, 86, text("2 · Puis", 40, GREEN))),
		when("cards", at(400, 86, text("Bild 2", 40, GREEN))),
		when(
			"2 3 cards",
			at(362, 232, apple("#d2423a"), 1.15) +
				at(438, 232, apple("#63aa54"), 1.15),
		),
		when("2 3", at(400, 326, plate(220, "des pommes", "#fffdf6", INK, 36))),
		// Arrow 2 -> 3
		when("3 cards", arrow(519, 196, 539, 196, GREEN, 7)),
		// Frame 3: Ensuite (tart)
		`<rect x="540" y="48" width="234" height="296" rx="14" fill="#fef2e6" stroke="#b8332a" stroke-width="5"/>`,
		when("0 1 2 3", at(657, 86, text("3 · Ensuite", 40, RED))),
		when("cards", at(657, 86, text("Bild 3", 40, RED))),
		when("3 cards", at(657, 248, cake(3), 0.95)),
		when("3", at(657, 326, plate(210, "une tarte !", "#fffdf6", RED, 38))),
		when("0", label(400, 206, "Samedi en trois images", "#fffdf6", INK, 44)),
	].join(""),
};
