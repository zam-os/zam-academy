// Pictures of the room "Funkdeck" (Sprechen und Zuhören).
import { figure, head } from "../people";
import { at, move, type Picture, when } from "./picture";
import {
	arrow,
	bubble,
	clock,
	cross,
	indoor,
	lines,
	night,
	pane,
	sheet,
	shelf,
	text,
	tick,
	waves,
} from "./props";

/* ---------- Kurzvortrag: Sam und die Folie ---------- */
const audience = [90, 205, 320, 590, 705]
	.map((x, i) =>
		at(
			x,
			392,
			`<path d="M-46 30C-46-14-24-22 0-22S46-14 46 30Z" fill="${["#e07a3a", "#5b8fd0", "#7fae5c", "#8f5aa8", "#d94f70"][i]}"/><circle cy="-46" r="28" fill="${["#3b2a22", "#c98b3a", "#231a1c", "#8a4a26", "#2b1c1b"][i]}"/>`,
		),
	)
	.join("");
export const slideTalk: Picture = {
	label: "Sam hält vor der Klasse einen Vortrag, hinter Sam hängt eine Folie",
	art: `${indoor("#d5e4ef", "#b98d62")}
	<rect x="236" y="34" width="344" height="216" rx="8" fill="#4b4660"/><rect x="246" y="44" width="324" height="196" fill="#fffdf6"/>
	${when("f0", `<g>${at(262, 62, lines(288, 11, "#8b93a7", 16))}</g>`)}
	${when("f1", `${at(408, 82, text("Ziel", 44, "#2f6db5"))}${at(408, 142, text("Ablauf", 44, "#2f9a4c"))}${at(408, 202, text("Treffpunkt", 44, "#c2452f"))}`)}
	${move("p0:410,372 p1:656,356", `${when("b0", figure("sam", { mood: "think", glance: -4, left: [-46, -108, -58, -146] }))}${when("b1", figure("sam", { mood: "sing", glance: 0, left: [-48, -104, -70, -134] }))}`)}
	${audience}
	${when("p0+f0 p0+f1", at(90, 296, text("?", 60, "#d2423a")))}${when("f0", at(320, 296, text("?", 60, "#d2423a")))}${when("b0", at(705, 296, text("?", 60, "#d2423a")))}
	${when("p1+f1+b1", `${at(90, 296, tick("#2f9a4c", 1.3))}${at(320, 296, tick("#2f9a4c", 1.3))}${at(748, 296, tick("#2f9a4c", 1.3))}`, "drop-in")}`,
};

/* ---------- Vorlesen: Elif am Bahnhof ---------- */
const suitcase = `<rect x="-34" y="-56" width="68" height="52" rx="8" fill="#a5562f"/><path d="M-14-56v-12h28v12" fill="none" stroke="#6b3419" stroke-width="7"/><path d="M-18-56v52M18-56v52" stroke="#7d3d1e" stroke-width="5"/>`;
export const stationHall: Picture = {
	label: "Elif steht nachts am leeren Bahnhofsschalter, Jona kommt mit einem Koffer aus dem Schatten",
	art: `${night("#1f2750", "#55639b")}<path d="M0 318H800V400H0Z" fill="#8b8397"/><path d="M0 318H800" stroke="#6a6278" stroke-width="7"/>
	<path d="M20 58H270V318H20Z" fill="#c98a55"/><path d="M8 44H282V72H8Z" fill="#8e5432"/><rect x="58" y="100" width="172" height="112" rx="8" fill="#fff0c4"/><path d="M58 156H230M144 100V212" stroke="#8e5432" stroke-width="6"/><path d="M44 212H246V230H44Z" fill="#6f3f22"/>${at(145, 274, text("Schalter", 40, "#fff3d6"))}
	<path d="M560 60H800V318H560Z" fill="#161a36" opacity=".72"/>
	${at(698, 72, clock(10, 10, 40))}
	${at(456, 80, bubble(336, 112, -74, 92, at(0, -22, text("Du bist schon da?", 36))))}
	${at(694, 366, `${figure("jona", { mood: "happy", glance: -4, left: [-46, -90, -58, -64], right: [40, -92, 34, -68] })}${at(-66, -4, suitcase)}`)}
	${move("a0:372,372 a1:326,372", `${when("a0", figure("elif", { mood: "happy", glance: 5 }))}${when("a1", figure("elif", { mood: "worried", glance: 5, left: [-46, -108, -24, -132], right: [46, -108, 40, -140] }))}`)}
	${when("a0", at(444, 232, '<g class="quiver" fill="none" stroke="#dff3ff" stroke-width="7" stroke-linecap="round"><path d="M0 0q22-14 44 0t44 0M10 24q18-12 36 0t36 0"/></g>'))}
	${when("a1", at(430, 344, arrow(40, 0, -26, 0, "#ffd166", 9)))}
	${when("b1", at(360, 108, '<path d="M0 0q24-18 48 0t48 0 48 0 48 0" fill="none" stroke="#2f9a4c" stroke-width="9" stroke-linecap="round"/>'))}
	${when("b0", at(360, 108, '<path d="M0 0l16-15 20 28 22-30 20 32 22-30 20 30 22-28 20 26 24-13" fill="none" stroke="#d2423a" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>'))}`,
};
const fader = (x: number, id: string, colour: string): string =>
	`<path d="M${x} 92V290" stroke="#171421" stroke-width="16" stroke-linecap="round"/>${move(`${id}0:${x},278 ${id}1:${x},192 ${id}2:${x},106`, `<rect x="-40" y="-20" width="80" height="40" rx="10" fill="${colour}"/><path d="M-26 0H26" stroke="#fff" stroke-width="5"/>`)}`;
export const voiceDesk: Picture = {
	label: "Ein Mischpult mit drei Reglern: Tempo, Lautstärke und Härte der Stimme",
	art: `<rect width="800" height="400" fill="#c98650"/><rect x="24" y="22" width="752" height="356" rx="26" fill="#383347"/><rect x="40" y="38" width="720" height="324" rx="18" fill="#4b4660"/>
	${fader(130, "t", "#f2b632")}${fader(270, "l", "#5bb0a0")}${fader(410, "h", "#e9574b")}
	${at(130, 334, text("Tempo", 36, "#fff"))}${at(270, 334, text("Laut", 36, "#fff"))}${at(410, 334, text("Härte", 36, "#fff"))}
	<rect x="500" y="66" width="236" height="150" rx="14" fill="#171421"/>
	${when("h0", at(518, 142, '<path d="M0 0q25-52 50 0t50 0 50 0 50 0" fill="none" stroke="#a7e3c0" stroke-width="10" stroke-linecap="round"/>'))}
	${when("h1", at(518, 142, '<path d="M0 0q16-60 33 0t33 0 33 0 33 0 33 0 33 0" fill="none" stroke="#ffd166" stroke-width="10" stroke-linecap="round"/>'))}
	${when("h2", at(518, 142, '<path d="M0 0l20-50 24 96 24-104 26 108 24-104 26 96 24-92 30 50" fill="none" stroke="#ff8f7f" stroke-width="10" stroke-linejoin="round"/>'))}
	${at(618, 300, head("elif", "sing"), 1.3)}`,
};

/* ---------- Gespräch: Jo schweigt ---------- */
const crossed = `<path d="M-30-86C-10-70 14-74 30-92M30-84C10-70-14-74-30-94" fill="none" stroke="#3f6fae" stroke-width="13" stroke-linecap="round"/>`;
export const groupTalk: Picture = {
	label: "Ari, Mina und Jo planen am Tisch eine Klassenlesung. Jo verschränkt die Arme",
	art: `${indoor("#dfeed8", "#b98555")}
	${at(392, 82, clock(10, 50, 42))}
	${at(150, 374, `${when("0 1", figure("ari", { mood: "sing", glance: 4, right: [52, -112, 84, -134] }))}${when("2 3", figure("ari", { mood: "happy", glance: 4 }))}`)}
	${at(388, 374, `${when("0 2 3", figure("mina", { mood: "happy", glance: 4, right: [44, -104, 52, -140] }))}${when("1", figure("mina", { mood: "worried", glance: -3 }))}`)}
	${at(650, 374, `${when("0", figure("jo", { mood: "think", glance: 8, left: [-34, -88, 20, -84], right: [34, -88, -20, -88], holds: crossed }))}${when("1", figure("jo", { mood: "worried", glance: 9, left: [-34, -88, 20, -84], right: [34, -88, -20, -88], holds: crossed }))}${when("2", figure("jo", { mood: "think", glance: 8, left: [-34, -88, 20, -84], right: [34, -88, -20, -88], holds: crossed }))}${when("3", figure("jo", { mood: "sing", glance: -5, left: [-48, -104, -66, -132] }))}`)}
	<path d="M60 334H740V352H60Z" fill="#fff1dc"/><path d="M84 352V400M716 352V400" stroke="#6f4a2e" stroke-width="12"/>${at(270, 330, '<path d="M-40 0L-30-14H40L34 0Z" fill="#fffdf6" stroke="#c9b48d" stroke-width="3"/>')}${at(510, 330, '<path d="M-40 0L-30-14H40L34 0Z" fill="#fffdf6" stroke="#c9b48d" stroke-width="3"/>')}
	${when("1", at(172, 96, bubble(300, 92, -14, 90, `${at(0, -20, text("Du bist", 38, "#c2452f"))}${at(0, 22, text("gegen uns!", 38, "#c2452f"))}`, "#ffe1da")), "drop-in")}
	${when("2", at(172, 104, bubble(290, 78, -14, 84, text("Egal, weiter!", 38, "#7a5a16"), "#fff0c4")), "drop-in")}
	${when("3", `${at(172, 104, bubble(300, 78, -14, 84, text("Fehlt dir was?", 38, "#24693a"), "#dff5e4"))}${at(640, 92, bubble(262, 74, 20, 76, text("Ja: der Text!", 38, "#2a2430")))}`, "drop-in")}`,
};

/* ---------- Rolle: der Schlüssel in der Tasche ---------- */
const key = `<g fill="none" stroke="#e0a92b" stroke-width="7" stroke-linecap="round"><circle cx="-16" cy="0" r="11"/><path d="M-5 0H26M16 0v11M26 0v13"/></g>`;
const bag = (open: string) =>
	`<path d="M-34-50H34L42 0H-42Z" fill="#7a5bb0"/><path d="M-18-50C-18-84 18-84 18-50" fill="none" stroke="#523a80" stroke-width="7"/>${open}`;
export const propsRoom: Picture = {
	label: "Auf der Bühne: Mina sucht einen Schlüssel, Jo hält eine Tasche fest",
	art: `<rect width="800" height="400" fill="#3a2436"/><path d="M0 0H800V34H0Z" fill="#a32b3f"/><path d="M0 0H92C104 130 74 230 28 330H0ZM800 0H708C696 130 726 230 772 330H800Z" fill="#c43a49"/><path d="M34 0C44 120 26 220 0 300M766 0C756 120 774 220 800 300" stroke="#8c2030" stroke-width="7" fill="none"/>
	<path d="M0 330H800V400H0Z" fill="#a8703f"/><path d="M0 330H800" stroke="#7a4a26" stroke-width="7"/><ellipse cx="400" cy="352" rx="310" ry="30" fill="#ffe9b0" opacity=".28"/>
	${at(400, 350, `<rect x="-70" y="-84" width="140" height="84" rx="8" fill="#8a5a34"/><path d="M-70-54H70" stroke="#5f3b1f" stroke-width="6"/><rect x="-15" y="-64" width="30" height="30" rx="5" fill="#e0a92b"/>`)}${at(400, 236, text("Kostüme", 38, "#ffe9b0"))}
	${at(220, 376, `${when("0 1", figure("mina", { mood: "think", glance: 3, right: [46, -98, 60, -120] }))}${when("2", figure("mina", { mood: "worried", glance: 5 }))}${when("3", figure("mina", { mood: "think", glance: 6, right: [48, -112, 38, -150] }))}`)}
	${at(588, 376, `${when("0 1", figure("jo", { mood: "happy", glance: -3, left: [-42, -84, -22, -64], right: [42, -84, 22, -64] }))}${when("2 3", figure("jo", { mood: "worried", glance: 7, left: [-42, -84, -22, -64], right: [42, -84, 22, -64] }))}${at(0, -26, bag(""))}`)}
	${when("0 1 3", at(588, 332, key))}
	${when("1", at(262, 92, bubble(300, 82, -24, 78, text("Hast du ihn?", 40, "#2a2430"))), "drop-in")}
	${when("2", at(560, 92, bubble(310, 82, 20, 78, text("Noch nicht …", 40, "#2a2430"))), "drop-in")}
	${when("3", `${at(648, 330, waves("#ffd166"))}${at(400, 88, text("Kling!", 66, "#ffd166"))}`, "drop-in")}`,
};
export const soundDesk: Picture = {
	label: "Ein Regiepult: links die Pause vor der Antwort, in der Mitte die Stimme, rechts das Geräusch",
	art: `<rect width="800" height="400" fill="#5a2a3a"/><rect x="22" y="24" width="756" height="352" rx="24" fill="#2f2a3a"/>
	<path d="M280 44V356M520 44V356" stroke="#4b4660" stroke-width="6"/>
	${at(150, 74, text("Pause", 40, "#ffe9b0"))}${at(400, 74, text("Stimme", 40, "#ffe9b0"))}${at(650, 74, text("Geräusch", 40, "#ffe9b0"))}
	${when("p0", at(150, 220, '<path d="M-60 0H60" stroke="#5bb0a0" stroke-width="16" stroke-linecap="round"/>'))}${when("p1", at(150, 220, '<g fill="#f2b632"><circle cx="-52" r="15"/><circle r="15"/><circle cx="52" r="15"/></g>'))}
	${when("s0", at(400, 224, waves("#a7e3c0", 1), 1.4))}${when("s1", at(400, 224, waves("#ffd166", 2), 1.4))}${when("s2", at(400, 224, waves("#ff8f7f", 3), 1.4))}${at(370, 224, head("jo", "sing"), 1.1)}
	${when("g0", at(650, 220, cross("#8b849c", 1.8)))}${when("g1", at(634, 220, `${key}${at(48, 0, waves("#a7e3c0", 1), 0.8)}`, 1.5))}${when("g2", at(620, 220, `${key}${at(48, 0, waves("#ffd166", 3), 0.9)}`, 1.5))}`,
};

/* ---------- Lernziel: passt der Beleg? ---------- */
const person = (trait: string, inside: string, colour: string) =>
	`${sheet(230, 214, `${at(0, -76, text(trait, 38, colour))}${inside}`)}`;
export const goalBoard: Picture = {
	label: "Eine Pinnwand: links die Eigenschaft hilfsbereit, rechts die Eigenschaft ehrlich, darunter drei Textstellen",
	art: `<rect width="800" height="400" fill="#e9c48f"/><rect x="16" y="14" width="768" height="372" rx="12" fill="#a86f43"/><rect x="30" y="28" width="740" height="344" fill="#dfb47f"/>
	${at(150, 140, person("hilfsbereit", at(0, 22, `<path d="M-34 44C-34 6-20-2 0-2S34 6 34 44Z" fill="#5c7fb8"/><g transform="translate(0 -26) scale(.8)">${head("tom")}</g>`), "#24693a"))}
	${at(610, 140, person("ehrlich", at(0, 22, `<path d="M-34 44C-34 6-20-2 0-2S34 6 34 44Z" fill="#5c7fb8"/><g transform="translate(0 -26) scale(.8)">${head("tom")}</g>`), "#2f5fa8"))}
	${at(140, 314, sheet(210, 84, `${at(-56, 26, '<path d="M-24-36H24L30 0H-30Z" fill="#d96a4b"/><path d="M-12-36c0-22 24-22 24 0" fill="none" stroke="#9c4128" stroke-width="6"/>')}${at(36, 0, text("trägt", 38))}`))}
	${at(388, 314, sheet(210, 84, `${at(-54, 30, '<path d="M-28-52L-12-60H12L28-52 40-22 26-16 24 0H-24L-26-16-40-22Z" fill="#3f7fc4"/>')}${at(38, 0, text("blau", 38))}`))}
	${at(638, 314, sheet(244, 84, `${at(-82, 0, '<circle r="27" fill="#f2b632" stroke="#b98312" stroke-width="5"/><text text-anchor="middle" dominant-baseline="central" font-size="36" font-weight="700" fill="#7a5408">€</text>')}${at(32, 0, text("zurück", 38))}`))}
	${when("1 4", `<path d="M150 270V250" stroke="#2f9a4c" stroke-width="10" stroke-linecap="round"/>${at(258, 146, tick("#2f9a4c", 1.6))}`, "drop-in")}
	${when("2", `<path d="M430 270L520 218" stroke="#d2423a" stroke-width="10" stroke-dasharray="4 20" stroke-linecap="round"/>${at(470, 146, cross("#d2423a", 1.5))}`, "drop-in")}
	${when("3 4", `<path d="M636 270L620 250" stroke="#2f9a4c" stroke-width="10" stroke-linecap="round"/>${at(480, 146, tick("#2f9a4c", 1.6))}`, "drop-in")}`,
};

/* ---------- Detektivgeschichte: der Pokal ---------- */
const cup = `<path d="M-24-70H24C24-38 14-26 0-24-14-26-24-38-24-70Z" fill="#f2b632"/><path d="M-24-62C-46-62-42-36-16-36M24-62C46-62 42-36 16-36" fill="none" stroke="#d8951a" stroke-width="7"/><path d="M-5-26H5V-10H-5Z" fill="#d8951a"/><path d="M-20-12H20V0H-20Z" fill="#8a5a34"/>`;
const puddles = `<g fill="#6fb3d9" stroke="#4a90ba" stroke-width="3"><ellipse cx="0" cy="0" rx="34" ry="9"/><ellipse cx="72" cy="16" rx="26" ry="8"/><ellipse cx="132" cy="2" rx="20" ry="6"/></g>`;
const rain = `<g stroke="#e8f6ff" stroke-width="6" stroke-linecap="round" class="quiver"><path d="M12 14l-10 26M48 6l-10 26M88 20l-10 26M30 62l-10 26M70 58l-10 26M108 66l-10 26"/></g>`;
export const cupRoom: Picture = {
	label: "Ein Probenraum mit Regal, Fenster und Schrank. Der Pokal fehlt im Regal",
	art: `${indoor("#dcd6ec", "#a9744a")}
	${at(150, 312, shelf(190, 216, 3, 9))}<path d="M66 104H234V174H66Z" fill="#54331a"/>
	${when("story0", at(150, 172, cup, 0.86))}${when("!story0", at(150, 134, '<path d="M-22-26H22V22H-22Z" fill="none" stroke="#ffe9b0" stroke-width="5" stroke-dasharray="7 9"/>'))}
	<g>${at(334, 70, `${pane(130, 130, "#7f9fbe")}${when("window story3", `<path d="M130 0L176-18V148L130 130Z" fill="#cfe6f2" stroke="#fffaf0" stroke-width="8"/>${rain}`)}`)}</g>
	${when("wet story1 story2 story3 story4", at(330, 346, puddles))}
	${at(660, 318, `<rect x="-76" y="-230" width="152" height="230" rx="6" fill="#8a5a34"/><path d="M0-222V-8" stroke="#5f3b1f" stroke-width="6"/><circle cx="-14" cy="-112" r="6" fill="#e0a92b"/><circle cx="14" cy="-112" r="6" fill="#e0a92b"/>`)}
	${when("story4", at(660, 318, `<path d="M0-222H70V-8H0Z" fill="#3a2414"/><path d="M70-222L112-206V8L70-8Z" fill="#a0693c"/>${at(34, -90, cup, 0.8)}`))}
	${when("story2", `${at(505, 384, figure("ben", { mood: "sing", glance: -3, left: [-48, -112, -70, -146] }))}${at(500, 118, bubble(170, 76, 6, 74, text("Diebe!", 42, "#c2452f"), "#ffe1da"))}`, "drop-in")}
	${when("story3 story4", at(505, 384, figure("aylin", { mood: "happy", glance: 4, right: [44, -104, 58, -132] })))}
	${when("shelf", at(236, 74, text("weg!", 44, "#c2452f")), "drop-in")}`,
};
