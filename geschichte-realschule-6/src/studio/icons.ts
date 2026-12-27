// The finds of the museum, one for each lesson. Each is drawn around the
// origin in a box of about 100 by 100 units.
import { at } from "./scenes/picture";
import { text } from "./scenes/props";
import {
	amphora, aqueduct, camel, closedBook, coin, column, copperAxe, crook, crown, curule, fish, flail, font, handaxe, horse, insula, lararium, menorah, nileBoat, papyrus, pot, pyramid, shaduf, shard, trireme, watchtower, wolf, wreath,
} from "./scenes/things";

const STONE = "#cfc6b2";
export const ICONS: Record<string, string> = {
	"g6-quellen": at(0, 0, coin("augustus"), 0.95),
	"g6-zeitleiste": `<path d="M-50-14H36L52 0 36 14H-50Z" fill="#f3d9a0" stroke="#a87a1c" stroke-width="4" stroke-linejoin="round"/>${["#2a6f97", "#8a5200", "#a83a32", "#2b7a40"].map((fill, i) => `<path d="M${-34 + i * 21}-${i % 2 ? 0 : 34}V${i % 2 ? 34 : 0}" stroke="${fill}" stroke-width="6"/><circle cx="${-34 + i * 21}" cy="${i % 2 ? 36 : -36}" r="10" fill="${fill}"/>`).join("")}`,
	"g6-karten": '<path d="M-48-34L-16-42 16-34 48-42V34L16 42-16 34-48 42Z" fill="#f3e6c4" stroke="#a89062" stroke-width="4" stroke-linejoin="round"/><path d="M-16-42V34M16-34V42" stroke="#cdb98c" stroke-width="3"/><path d="M-40 6C-26-6-10 14 4 2S30-4 42 6V32L16 40-16 32-40 38Z" fill="#8fc6e6"/><path d="M-34-18L-8-8 12-20 34-6" stroke="#b8332a" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="1 11"/>',
	"g6-archaeologie": at(-8, -4, copperAxe, 0.78),
	"g6-informieren": `${at(0, 0, closedBook("#2f6db5"), 0.78)}${at(4, -14, text("A–Z", 27, "#fff"))}`,
	"g6-erzaehlen": `<path d="M-44-48H44V48H-44Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="4"/><path d="M-36-40H-2V-2H-36ZM6-40H36V-2H6ZM-36 6H36V40H-36Z" fill="#f6d9a0" stroke="#2a2430" stroke-width="3"/><path d="M-28-32H-10V-20H-18L-24-14V-20H-28Z" fill="#fff" stroke="#2a2430" stroke-width="2.500"/><circle cx="21" cy="-18" r="9" fill="#d2423a"/><path d="M-30 34L-14 14 2 34ZM4 34L16 20 28 34Z" fill="#6a9a5a"/>`,
	"g6-zeit-und-quellen": '<path d="M-44-8H44V40H-44Z" fill="#b57a45" stroke="#7a4f2a" stroke-width="4"/><path d="M-50-20H50V-4H-50Z" fill="#c98d57" stroke="#7a4f2a" stroke-width="4"/><path d="M-26-20V-48H6V-20Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="3"/><circle cx="-10" cy="-36" r="7" fill="#e0a08c"/><circle cx="24" cy="-30" r="13" fill="#8a5a32"/><circle cx="15" cy="-42" r="5" fill="#8a5a32"/><circle cx="33" cy="-42" r="5" fill="#8a5a32"/><path d="M-12 10H12V22H-12Z" fill="#fffdf6"/>',
	"g6-altsteinzeit": at(0, 4, handaxe, 1.15),
	"g6-jungsteinzeit": at(0, 46, pot, 1.5),
	"g6-kelten": at(0, 0, coin("celt"), 0.95),
	"g6-nil": at(0, 26, nileBoat(true), 0.42),
	"g6-pharao": `${at(-10, 0, crook, 0.95)}${at(12, 0, flail, 0.95)}`,
	"g6-pyramiden": at(0, 34, pyramid(100, 74), 1),
	"g6-hochkultur": at(0, 0, papyrus, 0.78),
	"g6-polis": at(0, 0, coin("owl"), 0.95),
	"g6-kolonisation": at(0, 48, amphora(), 0.95),
	"g6-kultur-griechen": at(0, 0, wreath(36), 1),
	"g6-kunst-griechen": at(0, 48, column("ionic", 96), 0.74),
	"g6-verfassungen": at(0, 0, shard(at(0, 0, text("ΘΕΜ", 30, "#3a1d10"))), 0.85),
	"g6-perserkriege": at(-2, 26, trireme("#8a4a2a", "#f6ecd2"), 0.38),
	"g6-perikles": '<path d="M-40 46H40V34H-40Z" fill="#b9ae96"/><path d="M-26 34L-20-20H20L26 34Z" fill="#d8cdb4" stroke="#a89c80" stroke-width="4"/><path d="M-34-20L-28-34H34L28-20Z" fill="#c98f3e" stroke="#8a5a2b" stroke-width="4"/><path d="M-22-38L22-46" stroke="#fffdf6" stroke-width="7"/><path d="M-8 4H8M-8 16H8" stroke="#a89c80" stroke-width="4"/>',
	"g6-rom-anfaenge": at(4, 34, wolf, 0.64),
	"g6-republik": at(0, 36, curule, 1),
	"g6-caesar-augustus": `${at(0, 0, wreath(36, "#e0a92e", "#a87a1c"))}<path d="M-14 38L0 32 14 38M-14 38L-24 50M14 38L24 50" stroke="#b8332a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
	"g6-stadt-rom": at(0, 46, insula(3), 0.46),
	"g6-familie": at(0, 46, lararium, 0.86),
	"g6-provinzen": at(0, 48, watchtower, 0.46),
	"g6-juden": at(0, 46, menorah(), 0.62),
	"g6-christentum": at(0, 0, fish(), 0.9),
	"g6-erbe-roms": `<path d="M-46-34H46V34H-46Z" fill="#d8c8a4" stroke="#a89572" stroke-width="5"/><path d="M-38-26H38V26H-38Z" fill="#e6d8b6"/>${at(0, 0, text("ABC", 36, "#6b4a2a"))}`,
	"g6-untergang-roms": '<path d="M-44 44H44V32H-44Z" fill="#b9ae96"/><path d="M-28 32V-22L-14-34-4-20 8-36 28-16V32Z" fill="#fbf6ea" stroke="#d8cdb4" stroke-width="4" stroke-linejoin="round"/><path d="M-14 30V-22M0 30V-14M14 30V-20" stroke="#d8cdb4" stroke-width="5"/><path d="M30 28L48 20 50 32Z" fill="#e6dcc4"/>',
	"g6-dreiteilung": `<path d="M-46-46H46V46H-46Z" fill="#e0a92e" stroke="#a87a1c" stroke-width="4"/><circle cy="-2" r="27" fill="#f6d77a"/><path d="M-22 46C-22 22 22 22 22 46Z" fill="#6f3f92"/><rect x="-13" y="-20" width="26" height="32" rx="13" fill="#e8b48c"/><path d="M-17-14V-28L-8-22 0-32 8-22 17-28V-14Z" fill="#fff6df" stroke="#a87a1c" stroke-width="2.500"/><circle cx="-5" cy="-4" r="2.200" fill="#2a2024"/><circle cx="5" cy="-4" r="2.200" fill="#2a2024"/><path d="M-46-24H46M-46 0H-20M20 0H46M-46 24H-22M22 24H46M-24-46V-28M0-46V-34M24-46V-28M-34-24V46M34-24V46" stroke="#fff6df" stroke-width="2" opacity=".75"/>`,
	"g6-islam": at(-6, 40, camel, 0.7),
	"g6-franken": at(0, 40, font, 1.05),
	"g6-karl": at(0, 6, crown, 1.02),
	"g6-ueberleben": '<path d="M-40 14C-46-14-20-34 8-32 38-30 48-8 40 14 30 36-32 38-40 14Z" fill="#5b6672"/><path d="M-18-24L-4 4 28 24M-4 4L-34 18M8-32L18-6 42-2" stroke="#8d99a6" stroke-width="4" fill="none"/><path d="M34-44l6 10 11 3-9 7 2 12-10-7-11 5 4-11-8-8 11-1Z" fill="#ffc94d"/>',
	"g6-technik-aegypten": at(14, 44, shaduf(false), 0.5),
	"g6-technik-antike": at(0, 40, aqueduct(3, 60), 0.5),
	"g6-technik-heute": '<rect x="-28" y="-50" width="56" height="100" rx="10" fill="#2a2430"/><rect x="-22" y="-40" width="44" height="78" rx="3" fill="#dff0f8"/><g fill="#5a86bf"><rect x="-17" y="-34" width="14" height="14" rx="4"/><rect x="3" y="-34" width="14" height="14" rx="4"/></g><path d="M-16 24L-4 8 6 16 17-4" stroke="#b8332a" stroke-width="5" fill="none"/><circle cy="44" r="3" fill="#8a94a0"/>',
	"g6-hatschepsut": '<path d="M-12-44H12L16 30C12 44 24 48 16 52 0 56-14 50-16 30Z" fill="#2f5fa8"/><path d="M-13-26H13M-14-8H14M-15 10H15M-15 28H16" stroke="#e0a92e" stroke-width="6"/><path d="M-14-46C-30-50-40-42-46-34M14-46C30-50 40-42 46-34" stroke="#e0a92e" stroke-width="5" fill="none" stroke-linecap="round"/>',
	"g6-alexander": at(-6, 42, horse("#2a2430", "#100c12"), 0.6),
	"g6-staatsmaenner": `<path d="M-38 48H38V36H-38ZM-28 36H28V8H-28Z" fill="#b9ae96"/><path d="M-20 14H20V30H-20Z" fill="#e6dcc4"/><path d="M-16 8L-12-22H12L16 8Z" fill="${STONE}"/><path d="M12-18L30-40" stroke="${STONE}" stroke-width="9" stroke-linecap="round"/><path d="M-12-18L-20-2" stroke="${STONE}" stroke-width="9" stroke-linecap="round"/><circle cy="-33" r="11" fill="${STONE}"/><path d="M-11-38L-7-48 0-42 7-48 11-38Z" fill="#a89c80"/>`,
};
