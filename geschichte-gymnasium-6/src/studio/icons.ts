// The 36 finds of the museum, one for each lesson of Geschichte 6 Gymnasium.
// Each is drawn around the origin in a box of about 100 by 100 units.
import { at } from "./scenes/picture";
import { text } from "./scenes/props";
import {
	amphora,
	camel,
	closedBook,
	coin,
	crook,
	crown,
	curule,
	fish,
	flail,
	font,
	handaxe,
	horse,
	lararium,
	menorah,
	papyrus,
	pot,
	pyramid,
	shaduf,
	shard,
	temple,
	trireme,
	trowel,
	watchtower,
	wolf,
	wreath,
} from "./scenes/things";

const STONE = "#cfc6b2";

export const ICONS: Record<string, string> = {
	// LB 1 · Der Mensch und seine Geschichte
	"gg6-zeit-und-geschichte": `<path d="M-50-14H36L52 0 36 14H-50Z" fill="#f3d9a0" stroke="#a87a1c" stroke-width="4" stroke-linejoin="round"/>${["#2a6f97", "#8a5200", "#a83a32", "#2b7a40"].map((fill, i) => `<path d="M${-34 + i * 21}-${i % 2 ? 0 : 34}V${i % 2 ? 34 : 0}" stroke="${fill}" stroke-width="6"/><circle cx="${-34 + i * 21}" cy="${i % 2 ? 36 : -36}" r="10" fill="${fill}"/>`).join("")}`,
	"gg6-quellen-und-darstellung": `${at(0, 0, closedBook("#2f6db5"), 0.78)}${at(4, -14, text("Q/D", 25, "#fff"))}`,
	"gg6-archaeologie-ausgrabung": at(0, 6, trowel, 1.05, -28),
	"gg6-altsteinzeit": at(0, 4, handaxe, 1.15),
	"gg6-jungsteinzeit-wandel": at(0, 46, pot, 1.5),

	// LB 2 · Ägypten – eine frühe Hochkultur
	"gg6-aegypten-nil-karte": '<path d="M-48-34L-16-42 16-34 48-42V34L16 42-16 34-48 42Z" fill="#f3e6c4" stroke="#a89062" stroke-width="4" stroke-linejoin="round"/><path d="M-16-42V34M16-34V42" stroke="#cdb98c" stroke-width="3"/><path d="M2 36C-4 14 8-4-2-24M-2-24L-18-36M-2-24L14-36" stroke="#3f8fce" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M2 36C-4 14 8-4-2-24" stroke="#5a9a5a" stroke-width="14" opacity=".35" fill="none"/>',
	"gg6-niljahr-bewaesserung": at(14, 44, shaduf(false), 0.5),
	"gg6-merkmale-hochkultur": at(0, 0, papyrus, 0.78),
	"gg6-pyramiden-religion": at(0, 34, pyramid(100, 74), 1),
	"gg6-pharao-monarchie": `${at(-10, 0, crook, 0.95)}${at(12, 0, flail, 0.95)}`,

	// LB 3 · Die griechische Antike
	"gg6-griechenland-polis": at(0, 38, temple(), 0.42),
	"gg6-kolonisation-migration": at(0, 48, amphora(), 0.95),
	"gg6-kultur-olympia-theater": at(0, 0, wreath(36), 1),
	"gg6-weg-zur-demokratie-solon": at(
		0,
		0,
		shard(at(0, 0, text("ΘΕΜ", 30, "#3a1d10"))),
		0.85,
	),
	"gg6-perserkriege-demokratie": at(-2, 26, trireme("#8a4a2a", "#f6ecd2"), 0.38),
	"gg6-attische-demokratie-perikles":
		'<path d="M-40 46H40V34H-40Z" fill="#b9ae96"/><path d="M-26 34L-20-20H20L26 34Z" fill="#d8cdb4" stroke="#a89c80" stroke-width="4"/><path d="M-34-20L-28-34H34L28-20Z" fill="#c98f3e" stroke="#8a5a2b" stroke-width="4"/><path d="M-22-38L22-46" stroke="#fffdf6" stroke-width="7"/><path d="M-8 4H8M-8 16H8" stroke="#a89c80" stroke-width="4"/>',

	// LB 4 · Menschen machen Geschichte (Längsschnitt)
	"gg6-hatschepsut-herrscherin":
		'<path d="M-12-44H12L16 30C12 44 24 48 16 52 0 56-14 50-16 30Z" fill="#2f5fa8"/><path d="M-13-26H13M-14-8H14M-15 10H15M-15 28H16" stroke="#e0a92e" stroke-width="6"/><path d="M-14-46C-30-50-40-42-46-34M14-46C30-50 40-42 46-34" stroke="#e0a92e" stroke-width="5" fill="none" stroke-linecap="round"/>',
	"gg6-themistokles-politik": at(0, 0, coin("owl", "silver"), 0.95),
	"gg6-alexander-weltreich": at(-6, 42, horse("#2a2430", "#100c12"), 0.6),
	"gg6-einfluss-persoenlichkeiten": `<path d="M-38 48H38V36H-38ZM-28 36H28V8H-28Z" fill="#b9ae96"/><path d="M-20 14H20V30H-20Z" fill="#e6dcc4"/><path d="M-16 8L-12-22H12L16 8Z" fill="${STONE}"/><path d="M12-18L30-40" stroke="${STONE}" stroke-width="9" stroke-linecap="round"/><path d="M-12-18L-20-2" stroke="${STONE}" stroke-width="9" stroke-linecap="round"/><circle cy="-33" r="11" fill="${STONE}"/><path d="M-11-38L-7-48 0-42 7-48 11-38Z" fill="#a89c80"/>`,

	// LB 5 · Das Imperium Romanum
	"gg6-rom-gruendung-mythos": at(4, 34, wolf, 0.64),
	"gg6-roemische-republik": at(0, 36, curule, 1),
	"gg6-expansion-weltreich":
		'<path d="M0 48V-20" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/><path d="M-18-8H18" stroke="#e0a92e" stroke-width="7" stroke-linecap="round"/><path d="M0-22C-16-24-34-40-44-34-36-18-24-10-12-8H12C24-10 36-18 44-34 34-40 16-24 0-22Z" fill="#e0a92e" stroke="#a87a1c" stroke-width="3"/><circle cy="-32" r="9" fill="#e0a92e" stroke="#a87a1c" stroke-width="3"/><path d="M-18 8H18V26H-18Z" fill="#b8332a" stroke="#e0a92e" stroke-width="3"/>',
	"gg6-caesar-augustus-prinzipat": `${at(0, 0, wreath(36, "#e0a92e", "#a87a1c"))}<path d="M-14 38L0 32 14 38M-14 38L-24 50M14 38L24 50" stroke="#b8332a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
	"gg6-provinzen-bayern-limes": at(0, 48, watchtower, 0.46),
	"gg6-juden-im-reich-diaspora": at(0, 46, menorah(), 0.62),
	"gg6-christen-staatsreligion": at(0, 0, fish(), 0.9),

	// LB 6 · Von der Antike zum Mittelalter
	"gg6-voelkerwanderung-zerfall":
		'<path d="M-44 44H44V32H-44Z" fill="#b9ae96"/><path d="M-28 32V-22L-14-34-4-20 8-36 28-16V32Z" fill="#fbf6ea" stroke="#d8cdb4" stroke-width="4" stroke-linejoin="round"/><path d="M-14 30V-22M0 30V-14M14 30V-20" stroke="#d8cdb4" stroke-width="5"/><path d="M30 28L48 20 50 32Z" fill="#e6dcc4"/>',
	"gg6-ausbreitung-islam-dreiteilung": at(-6, 40, camel, 0.7),
	"gg6-frankenreich-traditionen": at(0, 40, font, 1.05),
	"gg6-karl-der-grosse-kaisertum": at(0, 6, crown, 1.02),
	"gg6-epochengrenzen-kontinuitaet":
		'<circle r="44" fill="#fffdf6" stroke="#8a5a2b" stroke-width="6"/><circle r="34" fill="#f3e6c4" stroke="#c9a566" stroke-width="3"/><path d="M0-30L10 0 0 30-10 0Z" fill="#2f5fa8"/><path d="M0-30L10 0H-10Z" fill="#b8332a"/><circle r="6" fill="#fffdf6" stroke="#2a2430" stroke-width="3"/>',

	// LB 7 · Leben in der Familie (Längsschnitt)
	"gg6-familie-athen":
		'<path d="M-36 46V-40M36 46V-40M-42-34H42M-42 30H42" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M-24-30V26M-12-30V26M0-30V26M12-30V26M24-30V26" stroke="#d8c8a4" stroke-width="3"/><path d="M-26-26H26V6H-26Z" fill="#8a5aa0"/><path d="M-26-14H26M-26-2H26" stroke="#e0b45a" stroke-width="5"/><circle cx="-18" cy="36" r="5" fill="#a87a44"/><circle cx="0" cy="36" r="5" fill="#a87a44"/><circle cx="18" cy="36" r="5" fill="#a87a44"/>',
	"gg6-familie-rom-familia": at(0, 46, lararium, 0.86),
	"gg6-familie-wandel-heute": `${at(0, 0, closedBook("#2b7a40"), 0.78)}${at(4, -14, text("GG", 28, "#fff"))}`,
	"gg6-familie-laengsschnitt":
		'<rect x="-46" y="-36" width="92" height="72" rx="8" fill="#fffdf6" stroke="#8a5a2b" stroke-width="6"/><rect x="-36" y="-26" width="72" height="52" fill="#e6f2f8"/><circle cx="-18" cy="-8" r="9" fill="#d9a274"/><path d="M-30 26C-30 8-6 8-6 26Z" fill="#2f6db5"/><circle cx="16" cy="-8" r="9" fill="#c08656"/><path d="M4 26C4 8 28 8 28 26Z" fill="#b8332a"/><circle cx="0" cy="2" r="7" fill="#eec097"/><path d="M-10 26C-10 13 10 13 10 26Z" fill="#2b7a40"/>',
};
