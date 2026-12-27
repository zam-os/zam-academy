// Pictures of the room "Lesedeck" (Mit Texten und Medien umgehen).
import { figure } from "../people";
import { at, move, type Picture, since, when } from "./picture";
import {
	bubble,
	cloud,
	clock,
	cross,
	indoor,
	lines,
	moon,
	night,
	outdoor,
	pane,
	phone,
	sheet,
	sun,
	table,
	text,
	thought,
	tick,
	tree,
	waves,
} from "./props";

/* ---------- Lesespuren: die Trinkstation ---------- */
const jug = (level: string) =>
	`<path d="M-30-96H30L36 0H-36Z" fill="#e9f6fb" opacity=".9"/><path d="M30-80C62-80 62-26 34-26" fill="none" stroke="#c5dfe9" stroke-width="9"/>${level}<path d="M-30-96H30L36 0H-36Z" fill="none" stroke="#8db7c8" stroke-width="5"/>`;
const water = (h: number) =>
	`<path d="M${-34 + h * 0.06} ${-h}H${34 - h * 0.06}L36 0H-36Z" fill="#5fb4de"/>`;
export const waterJugs: Picture = {
	label: "Zwei Wasserkannen auf einem Tisch, darüber ein Zettel mit dem Wort erschöpft",
	art: `${outdoor("#bfe3f0", "#eef8ea")}
	${at(400, 384, table(560, "#d79a5f", 96))}
	${at(300, 290, jug(`${when("0", water(82))}${when("1", water(44))}${when("4", water(82))}`))}
	${at(500, 290, jug(`${when("0 1", water(82))}${when("2", water(14))}${when("4", water(82))}`))}
	${when("1 2", `${at(120, 384, figure("nuri", { mood: "happy", glance: 4, right: [48, -100, 58, -124] }))}${at(690, 384, figure("lina", { mood: "happy", glance: -4, left: [-48, -100, -58, -124] }))}`)}
	${when("3", `${at(120, 384, figure("nuri", { mood: "worried", glance: 4 }))}${at(690, 384, figure("lina", { mood: "worried", glance: -4 }))}`)}
	${when("4", at(690, 384, figure("lina", { mood: "happy", glance: -4, left: [-60, -120, -112, -168] })))}
	${at(400, 76, `${sheet(384, 100, `${when("0 1", text("erschöpft?", 46, "#7a5a16"))}${when("2 3", text("erschöpft …", 46, "#c2452f"))}${when("4", text("= aufgebraucht", 42, "#24693a"))}`)}`)}
	${when("3", `${at(300, 170, cross("#d2423a", 0.9))}${at(500, 170, cross("#d2423a", 0.9))}`, "drop-in")}`,
};

/* ---------- Gedicht: Im leeren Saal ---------- */
export const emptyHall: Picture = {
	label: "Ein leerer dunkler Saal mit einer großen Uhr und langen Schatten",
	art: `<rect width="800" height="400" fill="#2f3358"/><path d="M0 300H800V400H0Z" fill="#4a3f5e"/><path d="M0 300H800" stroke="#6a5b86" stroke-width="6"/>
	<g fill="#8f9ad6" opacity=".35"><path d="M30 40h70v150H30ZM130 40h70v150h-70Z"/></g><g fill="#c9d2ff" opacity=".16"><path d="M70 300L20 400H130L150 300ZM180 300L160 400H270L260 300Z"/></g>
	${at(400, 118, clock(4, 20, 74))}
	${when("a0", at(400, 118, `<g class="quiver" stroke="#ffd166" stroke-width="9" stroke-linecap="round"><path d="M-118-40l-26-12M-124 0h-28M-118 40l-26 12M118-40l26-12M124 0h28M118 40l26 12"/></g>`))}
	${when("a0", at(552, 128, `<g class="swing"><path d="M0 0L66-52" stroke="#c98a55" stroke-width="14" stroke-linecap="round"/><path d="M-24-28L8-52 30-22-2 2Z" fill="#8b93a7" transform="rotate(20)"/></g>`))}
	${when("a1", at(400, 118, `<g fill="none" stroke="#a7e3c0" stroke-width="8" stroke-linecap="round"><path d="M100-30q24 30 0 60M128-44q34 44 0 88M-100-30q-24 30 0 60M-128-44q-34 44 0 88"/></g>`))}
	${when("a1", at(566, 120, '<g fill="#ffd9e2"><circle cx="0" cy="24" r="12"/><path d="M8 24V-28l30-10v52" fill="none" stroke="#ffd9e2" stroke-width="8"/><circle cx="30" cy="14" r="12"/></g>'))}
	${when("b0", `<g fill="#171935" opacity=".8"><path d="M210 384L340 330l30 14L250 400ZM420 330l130 54-20 16H460l-60-60Z"/></g>`)}
	${when("b1", `<path d="M690 0L800 0V300H640Z" fill="#ffe7a8" opacity=".55"/><path d="M640 300H800V400H590Z" fill="#ffe7a8" opacity=".5"/>`)}
	${at(300, 392, `${when("b0", figure("mira", { mood: "think", glance: 4 }))}${when("b1", figure("mira", { mood: "happy", glance: 4 }))}`)}
	${when("b1", at(690, 392, figure("jonas", { mood: "happy", glance: -4, left: [-50, -112, -68, -150] })))}`,
};

/* ---------- Buch: Der verschlossene Koffer ---------- */
const koffer = (open: boolean) =>
	`<rect x="-74" y="-78" width="148" height="78" rx="10" fill="#a5562f"/><path d="M-24-78v-16h48v16" fill="none" stroke="#6b3419" stroke-width="9"/><path d="M-46-78V0M46-78V0" stroke="#7d3d1e" stroke-width="8"/>${open ? '<path d="M-74-78L-60-134H60L74-78Z" fill="#c97a4c"/><path d="M-50-78c10-34 34-40 50-24 18-16 40-8 50 24Z" fill="#7a5bb0"/><circle cx="-14" cy="-92" r="5" fill="#ffd166"/><circle cx="18" cy="-88" r="5" fill="#ffd166"/>' : '<rect x="-14" y="-50" width="28" height="24" rx="5" fill="#e0a92b"/>'}`;
export const suitcaseBook: Picture = {
	label: "Ein aufgeschlagenes Buch, aus dem eine Szene mit einem Koffer aufsteigt",
	art: `${indoor("#e6dcf4", "#a9744a")}
	${at(400, 384, `<path d="M0-8C-90-46-220-46-330-22V-62C-220-86-90-86 0-48C90-86 220-86 330-62V-22C220-46 90-46 0-8Z" fill="#fffdf6" stroke="#c9b48d" stroke-width="4"/><path d="M0-48V-8" stroke="#c9b48d" stroke-width="5"/>`)}
	${when("0", `${at(400, 316, koffer(false))}${at(400, 116, thought(330, 112, 0, 92, at(0, 0, text("Diebstahl?", 48, "#c2452f"))))}`)}
	${since(1, `${at(220, 330, figure("jo", { mood: "happy", glance: 4, right: [48, -84, 70, -62] }))}${at(580, 330, `${when("1", figure("mina", { mood: "worried", glance: -4 }))}${when("2 3", figure("mina", { mood: "happy", glance: -4, left: [-48, -84, -70, -62] }))}`)}${at(400, 318, `${when("1", koffer(false))}${when("2 3", koffer(true))}`)}`)}
	${when("1", at(290, 72, bubble(360, 86, -60, 76, text("Nicht geöffnet!", 42))), "drop-in")}
	${when("2", at(540, 72, bubble(330, 86, 36, 76, text("Alles noch da!", 42))), "drop-in")}
	${when("3", `${at(400, 84, thought(330, 96, 0, 88, at(0, 0, text("Vertrauen?", 48, "#24693a"))))}`, "drop-in")}`,
};

/* ---------- Sachtext: Ausleihe ---------- */
const boxes = (n: number, x: number) =>
	Array.from({ length: n }, (_, i) => {
		const col = i % 6;
		const row = Math.floor(i / 6);
		return `<rect x="${x + col * 40}" y="${250 - row * 52}" width="34" height="44" rx="5" fill="${["#e4572e", "#f3a712", "#4f94bd", "#7fae5c", "#8f5aa8", "#3c8d8a"][(i + row) % 6]}"/><path d="M${x + col * 40 + 8} ${262 - row * 52}h18" stroke="#fff" stroke-width="4" opacity=".7"/>`;
	}).join("");
export const lending: Picture = {
	label: "Zwei Stapel mit Spielen: am Montag 18, am Dienstag 12",
	art: `${indoor("#d9ecdf", "#b98555")}
	<path d="M60 300H340V318H60ZM460 300H740V318H460Z" fill="#8a5a34"/>
	${boxes(18, 80)}${boxes(12, 480)}
	${at(200, 88, sheet(200, 72, text("Montag", 42)))}${at(600, 88, sheet(200, 72, text("Dienstag", 42)))}
	${when("mo", at(200, 354, text("18 Spiele", 44, "#fff8e6")), "drop-in")}${when("tu", at(600, 354, text("12 Spiele", 44, "#fff8e6")), "drop-in")}
	${when("diff", `<rect x="474" y="136" width="246" height="56" rx="10" fill="none" stroke="#c2452f" stroke-width="7" stroke-dasharray="12 12"/>${at(597, 166, text("6 weniger", 42, "#c2452f"))}`, "drop-in")}
	${when("why", at(400, 180, text("?", 110, "#c2452f")), "drop-in")}`,
};

/* ---------- Medienwahl: Schatten auf dem Schulhof ---------- */
export const shadeYard: Picture = {
	label: "Ein Schulhof mit Baum und Bank, daneben drei Medien: Interview, Trailer und Bauplan",
	art: `${outdoor("#bfe3f0", "#f3f6dc", "#a3d08c", "#d8c79a")}${sun(92, 74, 36)}
	${when("0 1 2", at(180, 360, tree("#6aa65a", 1.5)))}
	${when("1", `<ellipse cx="190" cy="364" rx="130" ry="20" fill="#5c7a4a" opacity=".5"/>${at(262, 376, figure("aydin", { mood: "sing", glance: 3 }), 0.92)}${at(530, 104, bubble(440, 140, -196, 104, `${at(0, -28, text("Im Schatten bleiben", 38))}${at(0, 26, text("alle gern sitzen.", 38))}`))}`, "drop-in")}
	${when("2", `<rect x="330" y="52" width="430" height="290" rx="16" fill="#2b2540"/><rect x="346" y="68" width="398" height="258" fill="#4d3f7a"/>${at(610, 190, '<circle r="46" fill="#ffd166"/><path d="M-46 0H46M0-46C-24-20-24 20 0 46M0-46C24-20 24 20 0 46" fill="none" stroke="#c98a1f" stroke-width="6"/>')}${at(450, 318, figure("tom", { mood: "worried", glance: 5 }), 0.85)}${at(560, 110, text("Bald im Kino!", 44, "#ffd166"))}`, "drop-in")}
	${when("3", `<rect x="60" y="40" width="680" height="320" rx="8" fill="#2f6db5"/><g stroke="#8fb8e6" stroke-width="2" opacity=".6">${Array.from({ length: 13 }, (_, i) => `<path d="M${108 + i * 48} 40V360"/>`).join("")}${Array.from({ length: 6 }, (_, i) => `<path d="M60 ${88 + i * 48}H740"/>`).join("")}</g><g fill="none" stroke="#fff" stroke-width="6"><rect x="130" y="110" width="440" height="190"/><circle cx="230" cy="200" r="56"/><path d="M340 240h150v30H340Z"/></g>${at(350, 78, text("12 m", 42, "#fff"))}${at(642, 204, text("6 m", 42, "#fff"))}`, "drop-in")}
	${when("0", `${at(420, 220, sheet(130, 150, `${at(-8, 6, waves("#2f9a4c"))}`))}${at(568, 220, sheet(130, 150, '<path d="M-22-32L30 0-22 32Z" fill="#c2452f"/>'))}${at(716, 220, sheet(130, 150, '<g fill="none" stroke="#2f6db5" stroke-width="7"><rect x="-38" y="-40" width="76" height="80"/><path d="M-38 0H38M0-40V0"/></g>'))}${at(420, 108, text("A", 48))}${at(568, 108, text("B", 48))}${at(716, 108, text("C", 48))}`)}`,
};

/* ---------- Recherche: Museum ---------- */
const museum = `<path d="M-150-120H150V0H-150Z" fill="#efe2c8"/><path d="M-170-120L0-190 170-120Z" fill="#c9a86b"/><path d="M-120-104V0M-60-104V0M60-104V0M120-104V0" stroke="#d3bf95" stroke-width="22"/><path d="M-26-80H26V0H-26Z" fill="#6f4a2e"/><path d="M-170 0H170V14H-170Z" fill="#c9a86b"/>`;
export const museumTrip: Picture = {
	label: "Eine Klasse vor dem Museum, daneben Museumsseite, Werbeflyer und Buch",
	art: `${outdoor("#bcdff0", "#f4f1e2", "#a8c98a", "#cfd3d8")}
	${at(400, 316, museum)}${at(400, 158, text("Museum", 38, "#6b4a1c"))}
	${at(124, 236, sheet(220, 196, `<rect x="-110" y="-98" width="220" height="34" fill="#2f6db5"/>${at(0, -36, text("Gruppen", 40, "#2f6db5"))}${when("0 2 3", at(-70, 2, lines(140, 5, "#9aa3b5", 18)))}${when("1", `${at(0, 14, text("nur mit", 38, "#c2452f"))}${at(0, 60, text("Anmeldung", 36, "#c2452f"))}`)}`, "#ffffff"))}
	${at(672, 236, `<g transform="rotate(4)">${sheet(228, 196, `${at(0, -56, text("Jederzeit", 40, "#fff"))}${at(0, -6, text("spontan!", 40, "#fff"))}${when("0 1 3", at(-60, 46, lines(120, 2, "#ffe2b8", 18)))}${when("2", at(0, 56, text("Ausstellung", 34, "#fff3c4")))}`, "#e4572e")}</g>`)}
	${when("3", `${at(400, 390, `<path d="M-230-10C-150-34-60-30 0-10 60-30 150-34 230-10V-122C150-146 60-142 0-122-60-142-150-146-230-122Z" fill="#fffdf6" stroke="#8a5a34" stroke-width="6"/>${at(-112, -92, text("S. 8", 36, "#6a6278"))}${at(-112, -46, text("Ausstellung", 34, "#6a6278"))}${at(112, -92, text("S. 15", 38, "#24693a"))}${at(112, -46, text("Workshops", 36, "#24693a"))}`)}`, "drop-in")}`,
};

/* ---------- Film: Hof und Schuppen ---------- */
const shed = `<path d="M-84-120H84V0H-84Z" fill="#8f5d3c"/><path d="M-104-112L0-178 104-112Z" fill="#5f3b2a"/><path d="M-34-92H34V0H-34Z" fill="#5a3a28"/><circle cx="20" cy="-46" r="6" fill="#e0a92b"/>`;
export const filmYard: Picture = {
	label: "Ein Filmbild mit drei Reglern: Ausschnitt, Licht und Ton. Ein Kind geht zu einem Schuppen",
	art: `<rect width="800" height="400" fill="#15131f"/>
	${when("a0", `<g>${when("l0", `${outdoor("#8fcbe6", "#e6f5ea")}${sun(110, 80, 34)}`)}${when("l1", `${night("#141a3d", "#2f3a68")}<path d="M0 322H800V400H0Z" fill="#1f2a3d"/>${moon(110, 80, 30)}`)}${at(560, 350, shed)}${at(300, 366, figure("nuri", { mood: "happy", glance: 5, right: [44, -92, 40, -66] }), 0.7)}${when("l1", '<rect width="800" height="400" fill="#101634" opacity=".32"/>')}</g>`)}
	${when("a1", `<rect width="800" height="400" fill="#7b5238"/><path d="M150 0V400M330 0V400M510 0V400M690 0V400" stroke="#5f3b2a" stroke-width="9"/>${at(560, 210, '<rect x="-34" y="-86" width="68" height="172" rx="16" fill="#c9a86b"/><path d="M0-20H-130" stroke="#e8cf94" stroke-width="30" stroke-linecap="round"/><circle cy="54" r="14" fill="#5f3b2a"/>')}<g class="shiver">${at(330, 214, '<path d="M-360 190L-130 40C-104 10-60-24-10-34L70-42C96-44 104-14 80-6L20 6 90 0C114 0 116 28 92 32L26 40 80 40C100 42 100 66 78 68L10 78C-30 92-70 96-110 130L-240 260Z" fill="#cf9566"/><path d="M-10-34L70-42M20 6L90 0M26 40H80" stroke="#a9714a" stroke-width="5" fill="none"/>')}</g>${when("l1", '<rect width="800" height="400" fill="#0c1030" opacity=".52"/>')}`)}
	${when("s0", at(690, 84, `<g><circle r="46" fill="#fff" opacity=".92"/><path d="M-22 10C-20-14 6-22 20-6L34-10 24 4C20 20-6 28-22 10Z" fill="#4f94bd"/><path d="M-6 22v10M6 22v10" stroke="#7a5a3a" stroke-width="4"/></g>`))}
	${when("s1", at(690, 84, `<g class="quiver"><circle r="46" fill="#fff" opacity=".92"/><path d="M-30 8l12-26 14 40 14-46 14 40 10-20" fill="none" stroke="#c2452f" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/></g>`))}
	<path d="M0 0H800V22H0ZM0 378H800V400H0Z" fill="#0d0b14"/>`,
};

/* ---------- Medienzeit: Sams Mittwoch ---------- */
export const mediaDay: Picture = {
	label: "Eine Zeitleiste von 0 bis 45 Minuten mit einem Balken fürs Spiel und einem für die Musik",
	art: `${indoor("#f6e3c5", "#b98555")}
	${at(108, 384, `${when("0 2", figure("sam", { mood: "happy", glance: 3, left: [-36, -86, -14, -80], right: [36, -86, 14, -80] }))}${when("1", figure("sam", { mood: "think", glance: 3 }))}`)}
	<rect x="214" y="44" width="560" height="276" rx="14" fill="#fffdf6"/>
	<path d="M250 256H738" stroke="#33415c" stroke-width="6" stroke-linecap="round"/>
	${[0, 15, 30, 45].map((m, i) => `<path d="M${254 + i * 158} 246v20" stroke="#33415c" stroke-width="6"/>${at(254 + i * 158, 292, text(String(m), 38))}`).join("")}
	<rect x="254" y="84" width="316" height="62" rx="10" fill="#e4572e"/>${at(412, 115, text("Spiel", 40, "#fff"))}
	${move("0:570,166 1:412,166 2:254,166", '<rect width="158" height="62" rx="10" fill="#2f8f7b"/><text x="79" y="31" text-anchor="middle" dominant-baseline="central" font-size="38" font-weight="700" fill="#fff">Musik</text>')}
	${when("0", `<path d="M728 66V262" stroke="#c2452f" stroke-width="6" stroke-dasharray="10 10"/>`)}
	${when("1 2", `<path d="M570 66V262" stroke="#2f9a4c" stroke-width="6" stroke-dasharray="10 10"/>`)}
	${when("2", at(664, 160, `<circle r="50" fill="#e2f4e6"/>${tick("#2f9a4c", 1.6)}`), "drop-in")}`,
};

/* ---------- Chat: Ganz toll gemacht! ---------- */
export const chatTone: Picture = {
	label: "Ein Handy mit der Nachricht: Ganz toll gemacht! Daneben Jo und Alex",
	art: `${indoor("#dfe3f5", "#9a7a5c")}
	${at(400, 392, phone(270, 372, `<rect x="-116" y="-330" width="232" height="60" rx="10" fill="#5b6ea8"/>`))}
	${at(400, 90, text("Gruppe", 40, "#fff"))}
	${at(400, 178, `<rect x="-116" y="-46" width="232" height="96" rx="16" fill="#fff"/>${at(0, -20, text("Ganz toll", 40))}${at(0, 24, text("gemacht!", 40))}`)}
	${when("2 3", at(400, 292, `<rect x="-116" y="-46" width="232" height="96" rx="16" fill="#d9f2e0"/>${when("2", `${at(0, -20, text("Meinst du", 38, "#24693a"))}${at(0, 24, text("die Lösung?", 38, "#24693a"))}`)}${when("3", `${at(0, -20, text("Ja, die war", 38, "#24693a"))}${at(0, 24, text("echt klug!", 38, "#24693a"))}`)}`), "drop-in")}
	${at(140, 388, `${when("0", figure("jo", { mood: "think", glance: 4 }))}${when("1", figure("jo", { mood: "worried", glance: 4, left: [-46, -108, -24, -132], right: [46, -108, 24, -132] }))}${when("2", figure("jo", { mood: "sing", glance: 4, right: [46, -100, 60, -126] }))}${when("3", figure("jo", { mood: "happy", glance: 4 }))}`)}
	${at(664, 388, `${when("0 1", figure("alex", { mood: "think", glance: -3 }))}${when("2 3", figure("alex", { mood: "happy", glance: -4, left: [-46, -100, -60, -126] }))}`)}
	${when("0", at(140, 92, thought(160, 110, 0, 84, text("?", 84, "#5b6ea8"))))}
	${when("1", at(140, 92, thought(210, 110, 0, 84, text("Spott!", 48, "#c2452f"))), "drop-in")}`,
};

/* ---------- Sage: der Felsen am Steinsee ---------- */
const lake = `<path d="M0 300C160 280 300 292 420 300S690 312 800 296V400H0Z" fill="#5a9cc0"/><path d="M60 336h90M250 356h110M520 340h100M640 370h90" stroke="#a9d8ea" stroke-width="5" stroke-linecap="round"/>`;
const fist = `<path d="M-92 0C-100-60-84-96-54-104-50-130-20-134-8-112 4-130 36-128 40-104 62-112 88-96 84-66 98-40 92-14 88 0Z" fill="#8d8796"/><path d="M-54-104C-60-84-56-66-46-58M-8-112C-14-90-10-70 0-62M40-104C34-84 36-68 46-60M-76-30C-40-48 20-46 66-30" fill="none" stroke="#6b6577" stroke-width="7" stroke-linecap="round"/>`;
export const giantRock: Picture = {
	label: "Ein See mit einem Felsen, der wie eine Faust aussieht",
	art: `${when("d0", `${outdoor("#a9d8ea", "#eef6e4", "#8fbf82", "#7ab36b")}${sun(690, 66, 32)}`)}${when("d1", `${night("#161c42", "#46548c")}<path d="M0 250C150 190 300 210 430 250S700 270 800 220V400H0Z" fill="#26345a"/>${moon(690, 70, 32)}`)}
	${lake}${when("d1", '<path d="M0 296H800V400H0Z" fill="#12183a" opacity=".45"/>')}
	${when("w1", `<g opacity=".9" class="breathe"><path d="M300 330C270 210 300 120 372 92 356 40 440 20 470 62 498 96 486 116 470 122 560 140 590 220 580 330Z" fill="#6d7fb8"/><circle cx="410" cy="68" r="7" fill="#1d2448"/><circle cx="446" cy="68" r="7" fill="#1d2448"/><path d="M408 94q18 12 38 0" stroke="#1d2448" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M340 150C250 180 230 240 268 292" fill="none" stroke="#6d7fb8" stroke-width="44" stroke-linecap="round"/></g>`)}
	${at(210, 336, fist)}
	${when("w1", at(620, 150, text("Brumm …", 54, "#ffe9b0")))}
	${when("w0", `${at(600, 356, figure("mina", { mood: "happy", glance: -3, right: [48, -100, 62, -120] }), 0.9)}${at(660, 240, '<path d="M-24 8C-26-26 26-26 24 8Z" fill="#e4572e"/><path d="M-28 6H28V18H-28Z" fill="#fff1dc"/><circle cy="-22" r="8" fill="#fff1dc"/>')}`)}`,
};

/* ---------- Belege: Flur und Tür ---------- */
export const darkHallway: Picture = {
	label: "Mina und Jo in einem Flur vor einer offenen Tür",
	art: `${when("!r1", '<rect width="800" height="400" fill="#3b3450"/><path d="M0 0L250 90V310L0 400ZM800 0L560 90V310L800 400Z" fill="#2c263e"/><path d="M0 400L250 310H560L800 400Z" fill="#4a4060"/>')}
	${when("r1", `<rect width="800" height="400" fill="#fbe9bf"/><path d="M0 0L250 90V310L0 400ZM800 0L560 90V310L800 400Z" fill="#f3d595"/><path d="M0 400L250 310H560L800 400Z" fill="#d9a566"/>${at(80, 170, `<g transform="skewY(18)">${pane(90, 90)}</g>`)}`)}
	<path d="M318 110H492V310H318Z" fill="#bfe3f0"/><path d="M318 110H492V310H318Z" fill="none" stroke="#8a5a34" stroke-width="12"/>
	${when("r1", `${at(650, 372, figure("lina", { mood: "sing", glance: -3 }), 0.8)}${at(724, 380, figure("nuri", { mood: "happy", glance: -3 }), 0.8)}`)}
	${at(420, 372, figure("jo", { mood: "happy", glance: -4 }))}
	${at(270, 384, `${when("!r1", figure("mina", { mood: "worried", glance: 5, right: [54, -96, 116, -78] }))}${when("r1", figure("mina", { mood: "happy", glance: 5, right: [54, -96, 116, -78] }))}`)}
	${when("q", `${at(180, 88, bubble(300, 96, 60, 86, `${at(0, -20, text("Warte, ich", 38))}${at(0, 24, text("komme mit!", 38))}`))}`, "drop-in")}
	${when("hand", `<circle cx="386" cy="306" r="34" fill="none" stroke="#ffd166" stroke-width="8"/>`, "drop-in")}
	${when("dark", at(626, 70, text("eng und dunkel", 38, "#ffd166")), "drop-in")}`,
};

/* ---------- Perspektive: zwei Seiten einer Tür ---------- */
export const twoSides: Picture = {
	label: "Ein Haus im Querschnitt: links ein Kind im Flur, rechts Jo vor der Tür, dazwischen die Tür",
	art: `<rect width="410" height="400" fill="#f1d9b3"/><rect x="410" width="390" height="400" fill="#bfe3f0"/><path d="M0 336H410V400H0Z" fill="#a9744a"/><path d="M410 336H800V400H410Z" fill="#8bb574"/>${at(700, 88, sun(0, 0, 28))}${at(560, 78, cloud(), 0.7)}
	<path d="M394 0H426V400H394Z" fill="#8a5a34"/>${when("0", '<path d="M398 120H422V336H398Z" fill="#d96a4b"/>')}${when("1 2", '<path d="M398 120H422V336H398Z" fill="#bfe3f0"/><path d="M398 120L330 146V352L398 336Z" fill="#d96a4b"/>')}
	${at(226, 380, `${when("0", figure("amira", { mood: "think", glance: 5, right: [52, -110, 84, -112] }))}${when("1 2", figure("amira", { mood: "happy", glance: 5 }))}`)}
	${at(560, 380, `${when("0 1", figure("jo", { mood: "happy", glance: -4 }))}${when("2", figure("jo", { mood: "sing", glance: -4 }))}`)}
	${when("1", `${at(210, 88, thought(340, 104, 10, 84, `${at(0, -22, text("Er lächelt.", 38))}${at(0, 24, text("Aber warum?", 38, "#c2452f"))}`))}<rect x="426" width="374" height="400" fill="#fff" opacity=".12"/>`, "drop-in")}
	${when("2", at(600, 88, thought(330, 104, -30, 84, `${at(0, -22, text("Endlich Pause!", 38))}${at(0, 24, text("Mein Brot!", 38, "#24693a"))}`)), "drop-in")}`,
};
