// Stage 6 (Rom, Italien, Pompeji & Rezeption — Aquaeductus): 5 reactive scenes.
import { BLUE, BROWN, GREEN, INK, PURPLE, RED, TEAL, label } from "./ink";
import { type Picture, at, when } from "./picture";
import { outdoor, sun } from "./props";
import { amphora, archway, banner, boat, column, cypress, person, pine, temple, villa } from "./rome";

/* ---------- 26. l6-rom-topografie ---------- */
export const romTopografieScene: Picture = {
	label: "Karte der Topografie Roms: sieben Hügel, Kapitol mit Iuppitertempel, Forum Romanum und der Tiber Richtung Hafen Ostia.",
	art: `<rect width="800" height="400" fill="#efe2c2"/>
	<path d="M180 0C168 88 228 148 164 232C116 296 146 346 110 400H204C236 338 206 284 252 222C312 142 252 78 264 0Z" fill="#5da6ce"/>
	<path d="M196 16C188 92 242 148 184 228C144 286 168 340 138 388" fill="none" stroke="#d8f0fb" stroke-width="5" stroke-dasharray="14 14" stroke-linecap="round"/>
	<ellipse cx="420" cy="116" rx="112" ry="52" fill="#c7d598" stroke="#8fa661" stroke-width="4"/>
	<ellipse cx="640" cy="120" rx="92" ry="44" fill="#d3dca6" stroke="#8fa661" stroke-width="3"/>
	<ellipse cx="630" cy="288" rx="108" ry="50" fill="#c7d598" stroke="#8fa661" stroke-width="4"/>
	<rect x="336" y="218" width="196" height="84" rx="14" fill="#f3dfb6" stroke="#b99762" stroke-width="4"/>
	${at(420, 120, temple(120, 84, "#fff4da", "#c8694a"), 0.72)}
	${at(630, 294, archway(82, 54, "#e6d2a4"), 0.75)}
	${at(146, 356, boat("#fffdf5"), 0.42)}
	${label(420, 44, "Capitōlium", "#fffdf6", RED, 36)}
	${label(434, 260, "Forum", "#fffdf6", BLUE, 36)}
	${label(122, 168, "Tiber", "#eef7fc", TEAL, 36)}
	${label(138, 356, "→ Ostia", "#eef7fc", BLUE, 36)}
	${label(640, 120, "7 Hügel", "#f7f4e4", GREEN, 36)}
	${when("1", `<circle cx="420" cy="108" r="78" fill="none" stroke="${RED}" stroke-width="7"/>`)}
	${when("2", `<rect x="328" y="210" width="212" height="100" rx="18" fill="none" stroke="${BLUE}" stroke-width="7"/>`)}
	${when("3", `<rect x="26" y="128" width="214" height="260" rx="18" fill="none" stroke="${TEAL}" stroke-width="7"/>`)}`,
};

/* ---------- 27. l6-rom-bauten ---------- */
export const romBautenScene: Picture = {
	label: "Vier Großbauten Roms mit Rundbögen: Aquädukt, Kolosseum, Triumphbogen und Circus Maximus.",
	art: `${outdoor("#9fd3ea", "#fdf0d2", "#c2cf92", "#dcc392")}
	${sun(728, 56, 26)}
	<g transform="translate(152 246)">
		<rect x="-120" y="-128" width="240" height="22" rx="4" fill="#d9b480"/>
		<rect x="-120" y="-136" width="240" height="10" rx="2" fill="#4696c4"/>
		${[-78, 0, 78].map((x) => at(x, 0, archway(76, 108, "#e3caa0"))).join("")}
	</g>
	<g transform="translate(420 250)">
		<rect x="-98" y="-114" width="196" height="114" rx="14" fill="#e8d2a6" stroke="#b99762" stroke-width="4"/>
		${[-66, -22, 22, 66].map((x) => `<rect x="${x - 12}" y="-98" width="24" height="34" rx="12" fill="#6b5138"/><rect x="${x - 12}" y="-50" width="24" height="34" rx="12" fill="#6b5138"/>`).join("")}
	</g>
	<g transform="translate(658 250)">
		${archway(144, 128, "#f0dfc0")}
		<rect x="-78" y="-142" width="156" height="20" rx="4" fill="#e0caa0" stroke="#b99762" stroke-width="3"/>
	</g>
	<g transform="translate(400 356)">
		<ellipse cx="0" cy="0" rx="210" ry="30" fill="#d6b47c" stroke="#9e7a48" stroke-width="4"/>
		<rect x="-94" y="-6" width="188" height="12" rx="6" fill="#b5473a"/>
	</g>
	${label(152, 62, "Aquädukt", "#fffdf6", TEAL, 36)}
	${label(416, 114, "Kolosseum", "#fffdf6", RED, 36)}
	${label(648, 46, "Triumphbogen", "#fffdf6", PURPLE, 36)}
	${label(400, 356, "Circus Maximus", "#fffdf6", BROWN, 36)}
	${when("1", `<rect x="20" y="24" width="264" height="234" rx="18" fill="none" stroke="${TEAL}" stroke-width="7"/>`)}
	${when("2", `<rect x="304" y="76" width="224" height="184" rx="18" fill="none" stroke="${RED}" stroke-width="7"/>`)}
	${when("3", `<rect x="526" y="12" width="254" height="246" rx="18" fill="none" stroke="${PURPLE}" stroke-width="7"/>`)}
	${when("4", `<rect x="176" y="314" width="448" height="80" rx="20" fill="none" stroke="${BROWN}" stroke-width="7"/>`)}`,
};

/* ---------- 28. l6-italien-magna-graecia ---------- */
export const italienScene: Picture = {
	label: "Karte des antiken Italien und der Magna Graecia: Tyrrhenisches Meer im Westen, Adria im Osten, Rom, Kampanien mit Vesuv und Syrakus auf Sizilien.",
	art: `<rect width="800" height="400" fill="#7fc0dc"/>
	<path d="M210 18L360 18L440 88L532 162L632 232L604 256L548 228L522 288L478 308L452 260L402 204L312 138L244 82Z" fill="#dfce9e" stroke="#9b8252" stroke-width="4"/>
	<path d="M352 316L466 308L448 378L368 358Z" fill="#d9c692" stroke="#9b8252" stroke-width="4"/>
	<circle cx="332" cy="144" r="11" fill="${RED}"/>
	<circle cx="436" cy="204" r="11" fill="${BROWN}"/>
	<circle cx="442" cy="356" r="11" fill="${PURPLE}"/>
	${label(136, 224, "Tyrrh. Meer", "#eef7fc", BLUE, 36)}
	${label(648, 96, "Adria", "#eef7fc", TEAL, 36)}
	${label(218, 126, "Rōma", "#fffdf6", RED, 36)}
	${label(582, 188, "Kampanien", "#fffdf6", BROWN, 36)}
	${label(614, 344, "Syrakus", "#fffdf6", PURPLE, 36)}
	${when("1", `<rect x="18" y="182" width="236" height="84" rx="16" fill="none" stroke="${BLUE}" stroke-width="7"/>`)}
	${when("2", `<circle cx="436" cy="204" r="46" fill="none" stroke="${BROWN}" stroke-width="7"/>`)}
	${when("3", `<path d="M332 288H542V392H332Z" rx="16" fill="none" stroke="${PURPLE}" stroke-width="7"/>`)}`,
};

/* ---------- 29. l6-vesuv-pompeji ---------- */
export const vesuvScene: Picture = {
	label: "Der Vesuvausbruch 79 n. Chr.: Pinienförmige Aschewolke über Pompeji und Herkuláneum, beobachtet von Plinius dem Jüngeren.",
	art: `${outdoor("#8d99ae", "#e8d5b7", "#9a8f7a", "#b89f78")}
	<path d="M250 326L424 148L598 326Z" fill="#6b5c52"/>
	<path d="M396 176L424 148L452 176L436 184L424 166L412 184Z" fill="#d95d39"/>
	<path d="M406 150C404 114 406 86 410 66H438C442 86 444 114 442 150Z" fill="#595d68"/>
	<ellipse cx="424" cy="54" rx="146" ry="38" fill="#525661"/>
	<ellipse cx="378" cy="48" rx="68" ry="26" fill="#6b707d"/>
	<ellipse cx="474" cy="50" rx="64" ry="24" fill="#6b707d"/>
	${at(656, 336, temple(124, 92, "#efe0be", "#b5473a"), 0.8)}
	${at(752, 338, cypress, 0.72)}
	${person("plinius", 122, 366, 0.88, { mood: "think" })}
	${when("0", `${label(424, 356, "Vesuv 79 n. Chr.", "#fffdf6", RED, 36)}`)}
	${when("1", `${label(424, 54, "Pinienwolke!", "#fffdf6", INK, 36)}${label(424, 356, "Plinius d. J. schreibt an Tacitus", "#fffdf6", BLUE, 36)}`)}
	${when("2", `${at(656, 224, banner("Pompeji", "verb", 36))}${label(424, 356, "Asche konserviert den Alltag", "#fffdf6", BROWN, 36)}`)}
	${when("3", `${at(144, 152, pine, 0.65)}${label(424, 356, "Schirmpinie als Vergleich", "#fffdf6", GREEN, 36)}`)}`,
};

/* ---------- 30. l6-kunst-rezeption ---------- */
export const kunstScene: Picture = {
	label: "Antike Kunst und ihr Fortleben: Mosaik, griechische Vase, Säule, Sentenz Carpe diem und Markenname Audi.",
	art: `${villa("#7c3e35", "#f3e4c4")}
	<rect x="34" y="42" width="218" height="218" rx="14" fill="#fffdf6" stroke="#b99762" stroke-width="5"/>
	<g transform="translate(143 151)">
		${[-48, -16, 16, 48].flatMap((x, xi) => [-48, -16, 16, 48].map((y, yi) => `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" rx="3" fill="${(xi + yi) % 2 === 0 ? "#2f5fa8" : "#e5b842"}"/>`)).join("")}
	</g>
	<rect x="291" y="42" width="218" height="218" rx="14" fill="#fffdf6" stroke="#b99762" stroke-width="5"/>
	${at(400, 232, amphora("#c45836"), 1.65)}
	<rect x="548" y="42" width="218" height="218" rx="14" fill="#fffdf6" stroke="#b99762" stroke-width="5"/>
	${at(657, 234, column(154, 32, "#f3e7ce"))}
	${when("0", `${label(400, 328, "Mosaik · Vase · Säule · Alltag", "#fffdf6", INK, 36)}`)}
	${when("1", `<rect x="28" y="36" width="230" height="230" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>${label(400, 328, "Mosaike & Fresken (Pompeji)", "#fffdf6", BLUE, 36)}`)}
	${when("2", `<rect x="285" y="36" width="230" height="230" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>${label(400, 328, "Audī! = Höre! (Horch → Audi)", "#fffdf6", RED, 36)}`)}
	${when("3", `<rect x="542" y="36" width="230" height="230" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>${label(400, 328, "Carpe diem! · Errāre hūmānum est.", "#fffdf6", PURPLE, 36)}`)}`,
};
