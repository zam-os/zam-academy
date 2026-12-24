// Pictures of the fourth stop, Wales: hobbies, helping others, media, trips
// and holidays by the sea.
import { figure, type Who } from "../people";
import {
	BLUE,
	GREEN,
	INK,
	label,
	line,
	PURPLE,
	RED,
	widthOf,
} from "./ink";
import { at, type Picture, since, when } from "./picture";
import {
	cloud,
	crow,
	indoor,
	moon,
	outdoor,
	pane,
	sun,
	table,
	text,
} from "./props";

const kid = (who: Who, x: number, y: number, extra = {}, s = 1): string =>
	at(x, y, figure(who, { mood: "happy", ...extra }), s);

/* ---------- hobbies in the youth club ---------- */
const orange = `<circle r="24" fill="#e2762c" stroke="#7a3a10" stroke-width="4"/><path d="M-24 0H24M0-24V24M-17-17Q0 0-17 17M17-17Q0 0 17 17" fill="none" stroke="#7a3a10" stroke-width="3"/>`;
const drums = `<ellipse cy="-44" rx="62" ry="50" fill="#c9372c" stroke="#fff" stroke-width="7"/><ellipse cy="-44" rx="44" ry="34" fill="#fdf6e4"/><path d="M-112-92H-62V-54H-112ZM62-92H112V-54H62Z" fill="#c9372c"/><path d="M-114-98H-60V-88H-114ZM60-98H114V-88H60Z" fill="#fdf6e4"/><path d="M-102-54L-110 0M-72-54L-64 0M102-54L110 0M72-54L64 0M-150 0V-150M150 0V-150" stroke="#54606f" stroke-width="6"/><ellipse cx="-150" cy="-152" rx="38" ry="7" fill="#f0c64a"/><ellipse cx="150" cy="-152" rx="38" ry="7" fill="#f0c64a"/>`;
export const hobbies: Picture = {
	label:
		"Jugendclub in Cardiff: Owen spielt Basketball und Schlagzeug, Zara schwimmt und turnt auf dem Schwebebalken",
	art: `${when("0 1", `${indoor("#e9e2f4", "#d79b5c", "#a8703a")}<path d="M560 60H760V190H560Z" fill="#fff" stroke="#54606f" stroke-width="6"/><path d="M624 110H696V160H624Z" fill="none" stroke="${RED}" stroke-width="6"/><path d="M606 168H714" stroke="${RED}" stroke-width="9" stroke-linecap="round"/><path d="M614 172L632 232H688L706 172M632 172L650 232M660 172V232M688 172L670 232" fill="none" stroke="#8b97a5" stroke-width="4"/>`)}
	${when("0", `${kid("owen", 170, 392)}${kid("zara", 320, 392, { right: [46, -140, 52, -188] })}${label(280, 80, "Youth Club Cardiff")}`)}
	${when("1", `${kid("owen", 330, 392, { left: [30, -150, 46, -190], right: [60, -138, 70, -178] })}<g class="bounce">${at(440, 154, orange)}</g>${label(260, 80, "play basketball")}`, "drop-in")}
	${when("2", `<rect width="800" height="400" fill="#d8eef4"/><path d="M0 60H800V84H0Z" fill="#b9dce6"/>${at(330, 330, figure("zara", { mood: "sing", left: [-52, -120, -92, -148], right: [52, -108, 92, -96] }))}<path d="M0 226Q50 212 100 226T200 226 300 226 400 226 500 226 600 226 700 226 800 226V400H0Z" fill="#48a6c9"/><g class="drift"><path d="M40 280q30-14 60 0t60 0M430 300q30-14 60 0t60 0M600 262q30-14 60 0t60 0M210 350q30-14 60 0t60 0" fill="none" stroke="#c9ecf5" stroke-width="7" stroke-linecap="round"/></g>${label(610, 130, "go swimming")}`, "drop-in")}
	${when("3", `${indoor("#f6e6da", "#8fb8d8", "#6b94b5")}<path d="M170 296H630V318H170Z" fill="#c98a55"/><path d="M210 318V392M590 318V392" stroke="#7a4d2c" stroke-width="14"/>${kid("zara", 400, 298, { left: [-54, -128, -92, -150], right: [54, -128, 92, -150] })}${label(610, 60, "do gymnastics")}`, "drop-in")}
	${when("4", `${indoor("#e9e2f4", "#8a6a96", "#664b72")}${kid("owen", 400, 360, { left: [-46, -108, -74, -124], right: [46, -108, 74, -128], holds: '<path d="M74-128L104-112M-74-124L-104-108" stroke="#c98a55" stroke-width="7" stroke-linecap="round"/>' })}${at(400, 394, drums)}<g fill="${PURPLE}" class="drift"><path d="M600 190v-62l34-10v60" fill="none" stroke="${PURPLE}" stroke-width="7"/><ellipse cx="592" cy="192" rx="13" ry="9"/><ellipse cx="626" cy="180" rx="13" ry="9"/></g>${label(400, 64, "play the drums")}`, "drop-in")}`,
};

/* ---------- charity week ---------- */
const cake = (icing: string): string =>
	`<path d="M-13-4L-17-24H17L13-4Z" fill="#c98a55"/><path d="M-19-23C-22-40-6-46 0-50 6-46 22-40 19-23Z" fill="${icing}"/><circle cy="-50" r="5" fill="${RED}"/>`;
const sum = (value: string, y: number, h: number, colour: string): string =>
	`<rect x="640" y="${y}" width="112" height="${h}" fill="${colour}"/>${at(696, y + h / 2, text(value, 40, "#fff"))}`;
export const charityWeek: Picture = {
	label:
		"Spendenwoche: Montag ohne Schuluniform, Mittwoch Kuchenverkauf, Samstag Sponsorenlauf im Regen; ein Spendenglas füllt sich bis 580 Pfund",
	art: `${when("0", `${indoor("#f5ecd6", "#c79a68", "#9b7143")}${kid("maya", 200, 392, { uniform: true, right: [54, -116, 86, -140] })}${kid("ben", 380, 392, { uniform: true })}${label(300, 90, "Charity Week")}`)}
	${when("1", `${outdoor("#a9dbef", "#f4f8e2", "#b5d79c", "#c9c2b4")}${kid("maya", 120, 392)}${kid("ben", 250, 392)}${kid("zara", 380, 392)}${kid("owen", 510, 392)}${label(310, 70, "Non-uniform day")}`, "drop-in")}
	${when("2", `${indoor("#f5ecd6", "#c79a68", "#9b7143")}${kid("ben", 170, 372)}${kid("holly", 430, 372, { left: [-52, -116, -72, -142] })}${at(300, 396, table(480, "#d9a066", 112))}${[100, 160, 220, 300, 360, 430, 490].map((x, i) => at(x, 286, cake(["#f7a8bd", "#fff1c9", "#b7e0c1"][i % 3]))).join("")}${label(300, 70, "Bake Sale")}`, "drop-in")}
	${when("3", `${outdoor("#b7c8d4", "#dfe8ea", "#9fc48b", "#cdbb96")}${at(130, 80, cloud("#8d9aa8"), 1.3)}${at(440, 60, cloud("#8d9aa8"), 1.2)}<g stroke="#5f8fb5" stroke-width="5" stroke-linecap="round" class="drift"><path d="${Array.from({ length: 18 }, (_, i) => `M${30 + ((i * 97) % 580)} ${120 + ((i * 53) % 150)}l-8 24`).join("")}"/></g>${kid("maya", 150, 392, { left: [-44, -98, -30, -128], right: [44, -98, 58, -84] })}${kid("patel", 310, 392, { left: [-44, -98, -30, -128], right: [44, -98, 58, -84] })}${kid("ben", 470, 392, { left: [-44, -98, -30, -128], right: [44, -98, 58, -84] })}${label(312, 150, "Sponsored walk: 5 km")}`, "drop-in")}
	<path d="M604 0H800V400H604Z" fill="#fffaf0"/>
	${since(1, sum("£180", 262, 98, "#8a5200"), "drop-in")}${since(2, sum("£140", 184, 78, "#b32a22"), "drop-in")}${since(3, sum("£260", 52, 132, GREEN), "drop-in")}
	<path d="M632 44V350C632 366 640 372 654 372H738C752 372 760 366 760 350V44" fill="none" stroke="#7d8b99" stroke-width="8"/><path d="M618 40H774" stroke="#7d8b99" stroke-width="12" stroke-linecap="round"/>`,
};

/* ---------- how often? ---------- */
const OFTEN: [string, number, string][] = [
	["never", 0, RED],
	["sometimes", 2, "#8a5200"],
	["often", 4, "#5b6b1c"],
	["usually", 6, GREEN],
	["always", 7, BLUE],
];
export const phoneWeek: Picture = {
	label:
		"Leo am Abend im Bett; sieben Kästchen von Montag bis Sonntag zeigen, an wie vielen Abenden das Handy aus ist",
	art: `<rect width="800" height="400" fill="#38406e"/><path d="M0 300H800V400H0Z" fill="#5a4a63"/>${at(110, 90, pane(140, 116, "#141a3d"))}${moon(140, 74, 15)}
	<path d="M44 210H64V392H44ZM340 262H358V392H340Z" fill="#7a4d2c"/><path d="M54 296H350V384H54Z" fill="#8a5a3a"/>${at(130, 356, figure("leo", { mood: "happy", right: [50, -112, 66, -148] }), 0.98)}<path d="M60 276Q200 252 346 282V350H60Z" fill="#5f8fc9"/><path d="M60 276Q200 252 346 282V300Q200 272 60 296Z" fill="#cfe0f5"/>
	${when("0 1 2 3", `<g class="shine"><rect x="180" y="172" width="34" height="56" rx="6" fill="#1f2430"/><rect x="185" y="178" width="24" height="42" rx="2" fill="#9fe0ff"/></g>`)}${when("4", `<rect x="180" y="172" width="34" height="56" rx="6" fill="#1f2430"/>`)}
	<rect x="378" y="36" width="406" height="330" rx="18" fill="#fffdf6"/>
	${OFTEN.map(([word, nights, colour], i) => when(`${i}`, `${at(581, 104, text(word, 64, colour))}${Array.from({ length: 7 }, (_, d) => (d < nights ? `<rect x="${396 + d * 54}" y="178" width="46" height="64" rx="8" fill="${colour}"/><path d="M${406 + d * 54} 212l10 12 18-26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` : "")).join("")}${at(581, 320, text(`${nights} of 7 nights`, 44, INK))}`, "drop-in")).join("")}
	${Array.from({ length: 7 }, (_, d) => `<rect x="${396 + d * 54}" y="178" width="46" height="64" rx="8" fill="none" stroke="#8b93a3" stroke-width="4"/>`).join("")}`,
};

/* ---------- sights in London and Cardiff ---------- */
export const SIGHTS = {
	ben: [96, 128],
	eye: [262, 150],
	tower: [462, 226],
	bridge: [672, 218],
} as const;
const wheel = `<g><circle r="96" fill="none" stroke="#f4f7fa" stroke-width="10"/><circle r="84" fill="none" stroke="#c9d6e0" stroke-width="4"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0 0L${(90 * Math.cos((i * Math.PI) / 6)).toFixed(1)} ${(90 * Math.sin((i * Math.PI) / 6)).toFixed(1)}" stroke="#c9d6e0" stroke-width="3"/><circle cx="${(104 * Math.cos((i * Math.PI) / 6)).toFixed(1)}" cy="${(104 * Math.sin((i * Math.PI) / 6)).toFixed(1)}" r="9" fill="#5f8fc9"/>`).join("")}<circle r="10" fill="#f4f7fa"/></g>`;
const sight = (id: keyof typeof SIGHTS, value: string, x: number, y: number): string =>
	when(id, label(x, y, value), "drop-in");
export const thames: Picture = {
	label:
		"London an der Themse, von links: Uhrturm mit Big Ben, Riesenrad London Eye, Tower of London mit Raben, Tower Bridge. Die Abstände sind verkürzt.",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#b9cfa9", "#a7bd92")}${at(400, 60, cloud(), 0.9)}
	<path d="M64 300V84H128V300Z" fill="#d9b36c"/><path d="M58 84H134V66H58Z" fill="#b98f48"/><path d="M66 66L96 6 126 66Z" fill="#5a6a72"/><circle cx="96" cy="112" r="24" fill="#fffdf6" stroke="#7a5a24" stroke-width="5"/><path d="M96 112V96M96 112L108 118" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M80 150V288M96 150V288M112 150V288" stroke="#b98f48" stroke-width="5"/><path d="M0 250H64V300H0ZM128 250H156V300H128Z" fill="#d9b36c"/>
	<path d="M262 150L214 306M262 150L310 306" stroke="#f4f7fa" stroke-width="10"/>${at(262, 150, wheel)}
	<path d="M372 306V252H552V306Z" fill="#c9bfa8"/><path d="M372 252v-14h20v14h20v-14h20v14h20v-14h20v14h20v-14h20v14h20v-14h20v14h20V262H372Z" fill="#c9bfa8"/><path d="M414 306V160H510V306Z" fill="#e6dec9"/><path d="M406 160V130H430V160ZM494 160V130H518V160Z" fill="#e6dec9"/><path d="M402 132L418 104 434 132ZM490 132L506 104 522 132Z" fill="#6f8a8f"/><path d="M430 190h16v26h-16ZM478 190h16v26h-16ZM430 236h16v26h-16ZM478 236h16v26h-16Z" fill="#7a705c"/>${at(562, 300, crow(), 0.42)}
	<path d="M578 262H800V280H578Z" fill="#5f8fae"/><path d="M620 330V150H662V330ZM716 330V150H758V330Z" fill="#cdbfa2"/><path d="M614 152L641 104 668 152ZM710 152L737 104 764 152Z" fill="#6b7f94"/><path d="M662 172H716V186H662Z" fill="#5f8fae"/><path d="M578 262Q604 240 620 176M758 176Q776 240 800 262" fill="none" stroke="#5f8fae" stroke-width="7"/><path d="M632 200h18v30h-18ZM728 200h18v30h-18Z" fill="#7a705c"/>
	<path d="M0 306Q100 294 200 306T400 306 600 306 800 306V400H0Z" fill="#5f9fc0"/><g class="drift" fill="none" stroke="#d5edf5" stroke-width="5" stroke-linecap="round"><path d="M50 340q22-9 44 0t44 0M330 336q22-9 44 0t44 0M560 368q22-9 44 0t44 0"/></g><g class="sway">${at(250, 366, `<path d="M-70-24H76L56 0H-54Z" fill="#fff"/><path d="M-48-44H44V-24H-48Z" fill="#d2352a"/><path d="M-38-39h14v10h-14ZM-14-39H0v10h-14ZM10-39h14v10H10Z" fill="#d5ecf3"/>`)}</g>
	${sight("ben", "Big Ben", 100, 350)}${sight("eye", "London Eye", 330, 350)}${sight("tower", "Tower of London", 520, 60)}${sight("bridge", "Tower Bridge", 640, 350)}`,
};
/** Places at Cardiff Castle that the commands ask for. */
export const CASTLE = {
	keep: [392, 128],
	wall: [130, 262],
	rooms: [676, 156],
	picnic: [250, 350],
	raincoat: [556, 330],
} as const;
export const cardiff: Picture = {
	label:
		"Cardiff Castle: runder Burgturm auf dem Hügel, lange Burgmauer, bunter Uhrturm, davor ein Picknick und eine Jacke auf der Bank",
	art: `${outdoor("#a9d5ec", "#fdf1d8", "#a9cd8c", "#8fbd74")}${at(170, 70, cloud())}
	<path d="M230 290Q300 176 392 172T556 290Z" fill="#7fb064"/><path d="M322 180V92H462V180Q392 200 322 180Z" fill="#c4b99f"/><path d="M322 92V74H346V92H364V74H388V92H406V74H430V92H444V74H462V100H322Z" fill="#c4b99f"/><path d="M380 178V146Q392 134 404 146V178Z" fill="#5a4a3a"/><path d="M342 122h12v24h-12ZM430 122h12v24h-12Z" fill="#7a705c"/><path d="M392 74V34" stroke="#7a5a3a" stroke-width="5"/><path d="M392 34H440V60H392Z" fill="#fff"/><path d="M392 47H440V60H392Z" fill="#3a9a4c"/><path d="M402 52C408 40 420 38 432 44L426 48 430 56H404Z" fill="#c9372c"/>
	<path d="M0 300V232H24V246H48V232H72V246H96V232H120V246H144V232H168V246H192V232H216V246H262V300Z" fill="#b8ab8f"/><path d="M0 268H262M40 246V268M110 246V268M180 246V268M70 268V300M150 268V300" stroke="#998c70" stroke-width="4"/>
	<path d="M632 300V100H722V300Z" fill="#d9c9a4"/><path d="M622 104L677 26 732 104Z" fill="#4d6a94"/><circle cx="677" cy="138" r="24" fill="#24407a" stroke="#f0c64a" stroke-width="6"/><path d="M677 138V122M677 138H688" stroke="#f0c64a" stroke-width="5"/><path d="M646 190h24v44h-24Z" fill="#c9372c"/><path d="M684 190h24v44h-24Z" fill="#2f8a8c"/><path d="M646 246h24v40h-24Z" fill="#f0a92e"/><path d="M684 246h24v40h-24Z" fill="${PURPLE}"/><path d="M722 300V210H800V300Z" fill="#d9c9a4"/><path d="M722 212L760 176 800 212Z" fill="#4d6a94"/>
	${at(250, 392, `<path d="M-86-8L-60-52H66L92-8Z" fill="#fff"/><path d="M-74-28H80M-50-52L-62-8M-8-52L-8-8M34-52L46-8" stroke="${RED}" stroke-width="7"/><path d="M-30-60H14V-34H-30Z" fill="#c98f5a"/><path d="M-26-60Q-8-92 10-60" fill="none" stroke="#a3703f" stroke-width="6"/><circle cx="40" cy="-38" r="11" fill="#d2423a"/>`)}${at(120, 394, figure("mia", { mood: "happy", seated: true }), 0.74)}
	${at(556, 388, `<path d="M-60-44H60V-34H-60ZM-50-34V0M50-34V0" fill="#8a5a3a" stroke="#8a5a3a" stroke-width="8"/><path d="M-28-92H28L40-44H-40Z" fill="#f2c230"/><path d="M-14-92Q0-110 14-92L0-78Z" fill="#d9a51c"/><path d="M0-78V-44" stroke="#b9860e" stroke-width="4"/>`)}`,
};

/* ---------- Easter in Cornwall, Saturday in Brighton ---------- */
const sandcastle = `<path d="M-84 0L-70-52H70L84 0Z" fill="#dcb673"/><path d="M-62-52V-92H-50V-82H-38V-92H-26V-52ZM26-52V-92H38V-82H50V-92H62V-52ZM-18-52V-112H-8V-102H8V-112H18V-52Z" fill="#e9c98a"/><path d="M-12 0V-24Q0-38 12-24V0Z" fill="#a9803f"/><path d="M0-112V-150" stroke="#8a5a3a" stroke-width="4"/><path d="M0-150L34-138 0-126Z" fill="${RED}"/>`;
const crab = `<g class="quiver"><path d="M-26-10L-40 0M26-10L40 0M-22-4L-30 6M22-4L30 6M-24-20L-42-32M24-20L42-32" stroke="#b8401f" stroke-width="5" stroke-linecap="round"/><ellipse cy="-14" rx="27" ry="17" fill="#e2572c"/><circle cx="-46" cy="-36" r="10" fill="#e2572c"/><circle cx="46" cy="-36" r="10" fill="#e2572c"/><path d="M-9-30V-38M9-30V-38" stroke="#b8401f" stroke-width="4"/><circle cx="-9" cy="-40" r="5" fill="#fff"/><circle cx="9" cy="-40" r="5" fill="#fff"/><circle cx="-9" cy="-40" r="2.4" fill="${INK}"/><circle cx="9" cy="-40" r="2.4" fill="${INK}"/></g>`;
const mine = `<path d="M-46 0V-110H30V0Z" fill="#a08d78"/><path d="M-54-108L-8-140 38-108Z" fill="#6b5c50"/><path d="M32 0V-172H56V0Z" fill="#8f7c68"/><path d="M28-172H60V-162H28Z" fill="#6b5c50"/><path d="M-30-80h20v28h-20ZM-2-80h20v28H-2ZM-20-32H6V0H-20Z" fill="#4a4038"/>`;
const pasty = `<path d="M-42 0C-46-34 46-34 42 0Z" fill="#d99a4e"/><path d="M-42 0q7-12 14-4t14-6 14 4 14-6 14 4 14-2" fill="none" stroke="#a8692a" stroke-width="6" stroke-linecap="round"/>`;
const coach = `<path d="M-196-150H150C182-150 196-120 196-84V-22H-196Z" fill="#2f8a8c"/><path d="M-180-132H-120V-84H-180ZM-108-132H-48V-84H-108ZM-36-132H24V-84H-36ZM36-132H96V-84H36ZM110-132H146C168-130 178-108 180-84H110Z" fill="#d5ecf3"/><path d="M-196-62H196" stroke="#fff" stroke-width="8"/><g fill="#23232c"><circle cx="-120" cy="-20" r="25"/><circle cx="116" cy="-20" r="25"/></g><g fill="#c9d3dc"><circle cx="-120" cy="-20" r="10"/><circle cx="116" cy="-20" r="10"/></g>`;
const heading = (time: string, verb: string, colour: string): string =>
	`<path d="M0 0H800V74H0Z" fill="#fffdf6"/>${line(time, 28, 52, INK, 44)}${line(verb, 780 - widthOf(verb, 44), 52, colour, 44)}`;
export const holidays: Picture = {
	label:
		"Drei Ferienbilder: letzten Montag Wind an einer alten Zinnmine, letzten Freitag Sonne und Sandburg am Strand von St Ives, nächsten Samstag ein Reisebus nach Brighton",
	art: `${when("0", `${outdoor("#a9bccb", "#dfe6e6", "#8fae86", "#7a9c6e")}${at(560, 340, mine, 1.2)}<g class="drift">${at(240, 130, cloud("#7d8b99"), 1.2)}<path d="M60 190q40-24 80 0t80 0M330 220q40-24 80 0t80 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>${kid("liam", 180, 392, { right: [46, -104, 62, -124], holds: at(76, -118, pasty, 0.7) })}${heading("last Monday", "we visited", BLUE)}`)}
	${when("1", `<rect width="800" height="400" fill="#9fd4ee"/>${sun(700, 130, 30)}<path d="M0 190H800V300H0Z" fill="#3f93b8"/><g class="drift" fill="none" stroke="#dff3f9" stroke-width="6" stroke-linecap="round"><path d="M60 224q26-12 52 0t52 0M330 214q26-12 52 0t52 0M560 240q26-12 52 0t52 0"/></g><path d="M0 286Q200 262 400 282T800 272V400H0Z" fill="#f0d79c"/>${at(390, 384, sandcastle)}${kid("liam", 210, 392, { right: [54, -108, 88, -120], holds: `<path d="M84-122L116-88" stroke="#8a5a3a" stroke-width="7"/><path d="M108-96L132-74 118-62 98-84Z" fill="${RED}"/>` })}<path d="M560 392Q570 336 620 340T700 336 790 392Z" fill="#8d9aa0"/><path d="M596 372Q640 348 740 372 690 390 596 372Z" fill="#5fb0cf"/>${at(672, 372, crab, 0.86)}${heading("last Friday", "we built", BLUE)}`, "drop-in")}
	${when("2", `${outdoor("#a9dbef", "#fdf1d8", "#b9cfa9", "#b9b4ac")}<path d="M0 330H800V400H0Z" fill="#8d8a86"/><path d="M30 366H110M190 366H270M350 366H430M510 366H590M670 366H750" stroke="#fff" stroke-width="7"/><g class="bounce">${at(330, 352, coach)}${at(328, 312, text("Brighton", 40, "#fff"))}</g>${at(690, 392, figure("holly", { mood: "happy", right: [46, -140, 52, -186] }))}${heading("next Saturday", "we’re visiting", RED)}`, "drop-in")}`,
};
/** Things on the beach. */
export const BEACH = {
	castle: [390, 316],
	crab: [672, 352],
	sun: [700, 130],
	sea: [470, 232],
} as const;

/* ---------- the postcard ---------- */
const pier = `<path d="M0 0H250V12H0Z" fill="#8a5a3a"/><path d="M20 12V56M70 12V56M120 12V56M170 12V56M220 12V56" stroke="#6b4329" stroke-width="7"/><path d="M150 0V-34H236V0Z" fill="#fff"/><path d="M142-34Q193-72 244-34Z" fill="#c9372c"/><path d="M40 0V-24H100V0Z" fill="#fff"/><path d="M34-24L70-46 106-24Z" fill="#2f8a8c"/>`;
export const cardParts: Picture = {
	label:
		"Postkarte aus Brighton: links Strand mit Pier und Holly, rechts entstehen Anrede, Gegenwart, Vergangenheit und Gruß",
	art: `<rect width="800" height="400" fill="#c9a878"/><g><rect x="16" y="18" width="768" height="364" rx="10" fill="#fffdf6"/><path d="M28 30H340V370H28Z" fill="#a5d8ee"/>${sun(84, 84, 26)}<path d="M28 190H340V280H28Z" fill="#3f93b8"/>${at(96, 190, pier, 0.94)}<path d="M28 270Q180 250 340 268V370H28Z" fill="#d8c3a0"/><g fill="#b39c78"><circle cx="60" cy="344" r="9"/><circle cx="110" cy="356" r="7"/><circle cx="286" cy="350" r="10"/><circle cx="314" cy="322" r="7"/><circle cx="54" cy="306" r="7"/></g>${at(196, 368, figure("holly", { mood: "happy", right: [40, -112, 40, -140], holds: `<path d="M32-146H50L41-118Z" fill="#d99a4e"/><circle cx="41" cy="-152" r="13" fill="#f28aa5"/>` }), 0.92)}
	<path d="M712 34H768V104H712Z" fill="${BLUE}"/><path d="M718 40H762V98H718Z" fill="none" stroke="#fff" stroke-width="3"/><path d="M722 84V60L732 70 740 54 748 70 758 60V84Z" fill="#fff"/></g>
	${since(1, line("Dear Ben,", 366, 88, PURPLE, 40), "drop-in")}${since(2, `${line("Right now I’m", 366, 158, GREEN, 40)}${line("eating ice cream.", 366, 208, GREEN, 40)}`, "drop-in")}${since(3, line("Yesterday Max won!", 366, 278, BLUE, 40), "drop-in")}${since(4, line("See you! Holly", 366, 348, RED, 40), "drop-in")}
	${when("0", `<g stroke="#d8cdb6" stroke-width="4"><path d="M366 100H690M366 170H760M366 220H760M366 290H760M366 356H760"/></g>`)}`,
};
