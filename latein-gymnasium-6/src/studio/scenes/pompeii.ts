// Stage 5 (Italien, Vesuv & Pompeji — Pompēiī et Vesuvius): 5 reactive scenes.
// Every text uses font-size >= 36; map and gallery layouts keep generous spacing.
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, since, when } from "./picture";
import { dog, outdoor, text } from "./props";
import {
	amphora,
	banner,
	boat,
	person,
	pine,
	scroll,
	sea,
	sign,
	square,
	temple,
	villa,
} from "./rome";

/* ---------- 24. l6-topografie-italien-mittelmeer ---------- */
export const italienKarteScene: Picture = {
	label: "Karte des antiken Italiens und Mittelmeerraums mit Kampanien (Vesuv), Syrakus (Magna Graecia), Karthago und Athen.",
	art: `<rect width="800" height="400" fill="#8bc6e2"/>
	<path d="M160 0L270 0 340 120 432 230 412 260 368 232 346 270 302 250 280 185 215 118 158 55Z" fill="#e6cfa0" stroke="#9e8048" stroke-width="4"/>
	<path d="M292 276L366 270 356 322 296 312Z" fill="#e6cfa0" stroke="#9e8048" stroke-width="4"/>
	<path d="M0 308Q140 296 255 344L275 400H0Z" fill="#dfbe84" stroke="#9e8048" stroke-width="4"/>
	<path d="M518 86L648 92 688 228 632 278 576 238 548 164Z" fill="#e6cfa0" stroke="#9e8048" stroke-width="4"/>
	<path d="M612 324H746V352H612Z" fill="#e6cfa0" stroke="#9e8048" stroke-width="4"/>
	<path d="M718 76H800V256H734Z" fill="#dfbe84" stroke="#9e8048" stroke-width="4"/>
	<circle cx="290" cy="158" r="14" fill="${RED}" stroke="#fff" stroke-width="4"/>
	<circle cx="334" cy="296" r="14" fill="${PURPLE}" stroke="#fff" stroke-width="4"/>
	<circle cx="136" cy="340" r="14" fill="${BROWN}" stroke="#fff" stroke-width="4"/>
	<circle cx="628" cy="210" r="14" fill="${BLUE}" stroke="#fff" stroke-width="4"/>
	${label(170, 92, "Vesuv", "#fffdf6", RED, 36)}
	${label(472, 296, "Syrakus", "#fffdf6", PURPLE, 36)}
	${label(136, 266, "Karthago", "#fffdf6", BROWN, 36)}
	${label(650, 140, "Athen", "#fffdf6", BLUE, 36)}
	${when("vesuv", `<circle cx="290" cy="158" r="34" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("syrakus", `<circle cx="334" cy="296" r="34" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("karthago", `<circle cx="136" cy="340" r="34" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("athen", `<circle cx="628" cy="210" r="34" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 25. l6-vesuv-pompeji-herkulaneum ---------- */
export const vesuvScene: Picture = {
	label: "Der Vesuv am Golf von Neapel: vom Vorbeben 62 n. Chr. über den Ausbruch 79 n. Chr. bis zur Zeitkapsel Pompeji und Herkulaneum.",
	art: `${outdoor("#8ecae6", "#f8e8c8", "#8eb878", "#d7be8c")}
	<path d="M180 330L370 156L430 156L620 330Z" fill="#7c6e68" stroke="#534743" stroke-width="4"/>
	<path d="M0 326H800V400H0Z" fill="#d9c296"/>
	${at(130, 326, temple(130, 86), 0.78)}
	${at(670, 326, temple(130, 86), 0.78)}
	${when("0", `${at(400, 74, banner("62 n. Chr.: Vorbeben", "abl", 36))}${label(140, 364, "Herkulaneum", "#fffdf6", TEAL, 36)}${label(655, 364, "Pompeji", "#fffdf6", RED, 36)}`)}
	${since(1, `<path d="M380 158C382 110 382 90 364 68C320 66 286 42 308 16C340 4 460 4 492 16C514 42 480 66 436 68C418 90 418 110 420 158Z" fill="#635c66" opacity=".92"/>`)}
	${when("1", `${at(610, 88, banner("79 n. Chr.: lapillī", "verb", 36))}<g fill="#4a444d">${[510, 560, 610, 660, 700, 535, 585, 640, 685].map((x, i) => `<circle cx="${x}" cy="${165 + (i % 3) * 42}" r="6"/>`).join("")}</g>${label(580, 364, "Asche & Bimsstein", "#fffdf6", RED, 36)}`)}
	${when("2", `<path d="M368 162L140 318L228 332L394 180Z" fill="#c94a28" opacity=".82"/>${at(196, 88, banner("bis 20 m Glutstrom", "verb", 36))}${label(180, 364, "Herkulaneum", "#fffdf6", RED, 36)}`)}
	${when("3", `${at(400, 88, banner("Zeitkapsel für die Archäologie", "gen", 36))}${label(210, 362, "Holz & Papyri", "#fffdf6", TEAL, 36)}${label(605, 362, "Thermopōlium", "#fffdf6", BROWN, 36)}`)}`,
};

/* ---------- 26. l6-plinius-vesuvbriefe ---------- */
export const pliniusScene: Picture = {
	label: "Plinius der Ältere bricht von Misenum zur Rettungsfahrt auf, während über dem Vesuv eine Pinienwolke aufsteigt.",
	art: `${sea("#9fd2ea", "#3b86ab")}
	<path d="M470 228L610 108L650 108L790 228Z" fill="#70625c"/>
	<path d="M618 110V62C566 56 542 28 572 10H688C718 28 694 56 642 62V110Z" fill="#5e5964"/>
	${at(260, 318, boat("#fff8e6"), 1.05)}
	${person("plinius", 252, 294, 0.72, { right: [44, -104, 52, -124], mood: "happy" })}
	${at(134, 128, scroll(220, 94, text("6,16 & 6,20", 36, BROWN)))}
	${when("0", `${label(450, 360, "Misenum → Vesuv", "#fffdf6", BLUE, 36)}`)}
	${when("1", `${at(630, 180, banner("fōrma pīnus", "stem", 36))}`)}
	${when("2", `${at(410, 86, banner("Fortēs fortūna iuvat!", "verb", 36))}`)}
	${when("3", `${at(400, 358, sign(["Briefe an Tacitus: Augenzeuge 79 n. Chr."], 36, "#fffdf6", BLUE))}`)}
	${when("wolke", `<circle cx="630" cy="60" r="64" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("flotte", `<circle cx="260" cy="256" r="88" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("brief", `<rect x="18" y="74" width="232" height="108" rx="12" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("berg", `<circle cx="630" cy="182" r="66" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 27. l6-funde-kunst-museen ---------- */
export const kunstScene: Picture = {
	label: "Ausgrabungskunst aus Pompeji und dem Antikenmuseum: CAVĒ-CANEM-Mosaik, rotes Wandfresko und griechische Vase.",
	art: `${villa("#a8382e", "#f1dfb8")}
	<rect x="16" y="72" width="276" height="222" rx="10" fill="#eee6d5" stroke="#534743" stroke-width="5"/>
	${at(154, 206, dog({ fur: "#2f2a30", dark: "#19161b", ears: "up" }), 0.62)}
	${at(154, 260, text("CAVĒ CANEM", 36, INK))}
	<rect x="308" y="72" width="210" height="222" rx="10" fill="#b53b30" stroke="#f4ddaa" stroke-width="5"/>
	${at(413, 266, pine, 0.72)}
	${at(413, 114, banner("Fresko", "acc", 36))}
	<rect x="534" y="72" width="246" height="222" rx="10" fill="#2c3548" stroke="#d8c39a" stroke-width="5"/>
	${at(657, 272, amphora("#d96a38"), 1.65)}
	${at(657, 114, banner("Vase", "nom", 36))}
	${when("mosaik", `<rect x="10" y="66" width="288" height="234" rx="12" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("fresko", `<rect x="302" y="66" width="222" height="234" rx="12" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}
	${when("vase", `<rect x="528" y="66" width="258" height="234" rx="12" fill="none" stroke="${GREEN}" stroke-width="7"/>`)}`,
};

/* ---------- 28. l6-griechisches-geistesleben ---------- */
export const archimedesScene: Picture = {
	label: "Griechisches Geistesleben: links die Athener Ekklēsia, rechts Archimedes von Syrakus bei Hebel, Auftrieb und Geometrie.",
	art: `${square("#a8d6ec")}
	${person("archimedes", 640, 366, 1.0, { mood: "think", left: [-46, -104, -56, -124] })}
	${at(160, 298, temple(186, 134), 0.9)}
	${when("0", `${at(400, 178, sign(["Athen & Syrakus", "Politik & Wissenschaft"], 38, "#fffdf6", BLUE))}`)}
	${when("1", `${at(400, 74, banner("Attische Demokratie", "nom", 36))}${at(400, 206, sign(["Ekklēsia · Losverfahren", "ohne Frauen, Sklaven, Metöken"], 36, "#fffdf6", BLUE))}`)}
	${when("2", `${at(400, 74, banner("Heureka! — Auftrieb", "abl", 36))}${at(400, 206, sign(["Auftrieb & Hebelgesetz", "Verteidigung bis 212 v. Chr."], 36, "#fffdf6", TEAL))}`)}
	${when("3", `${at(400, 74, banner("Archimedes · Syrakus", "verb", 36))}<circle cx="330" cy="236" r="56" fill="none" stroke="${RED}" stroke-width="5"/><circle cx="430" cy="236" r="42" fill="none" stroke="${BLUE}" stroke-width="5"/>${label(400, 344, "Nōlī turbāre circulōs meōs!", "#fffdf6", RED, 36)}`)}`,
};
