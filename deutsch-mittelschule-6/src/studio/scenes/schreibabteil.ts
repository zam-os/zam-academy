// Pictures of the room "Schreibabteil" (Schreiben).
import { figure } from "../people";
import { at, type Picture, since, when } from "./picture";
import {
	arrow,
	book,
	bubble,
	indoor,
	lines,
	outdoor,
	pencil,
	sheet,
	shelf,
	table,
	text,
	thought,
	tick,
	waves,
} from "./props";

/* ---------- Schreibplan: vor dem Fest, nach dem Fest ---------- */
const slip = (words: string, w: number, colour = "#fffdf6") =>
	sheet(w, 62, text(words, 36), colour);
export const beforeAfter: Picture = {
	label: "Ein Zeitstrahl: links die Zeit vor dem Lesefest, in der Mitte das Festzelt, rechts die Zeit danach",
	art: `${outdoor("#bfe3f0", "#f3f6dc", "#a3d08c", "#8cc07c")}
	<path d="M30 344H770" stroke="#33415c" stroke-width="8" stroke-linecap="round"/><path d="M750 326l22 18-22 18" fill="none" stroke="#33415c" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
	${at(400, 340, '<path d="M-92 0V-92H92V0Z" fill="#fff6e4"/><path d="M-60 0V-92M-20 0V-92M20 0V-92M60 0V-92" stroke="#e4572e" stroke-width="18"/><path d="M-112-88L0-168 112-88Z" fill="#c9402b"/><path d="M0-168v-34l34 12-34 12" fill="#ffd166" stroke="#8a5a34" stroke-width="4"/><path d="M-24 0V-50Q0-72 24-50V0Z" fill="#5b3a29"/>')}
	${at(400, 374, text("Lesefest", 38))}
	${at(150, 374, text("vorher", 36, "#24505f"))}${at(650, 374, text("nachher", 36, "#24505f"))}
	${when("0", `${at(130, 70, slip("Termin", 190))}${at(370, 74, slip("Regenort", 220))}${at(640, 70, slip("Rückmeldung", 280))}${at(150, 180, slip("Auflösung", 230))}${at(650, 180, slip("Vorhang: rot", 260))}`)}
	${when("1", `${at(150, 70, slip("Termin", 240, "#d9f0c9"))}${at(150, 150, slip("Regenort", 240, "#d9f0c9"))}${at(150, 230, slip("Mitmachen", 240, "#d9f0c9"))}${at(150, 306, text("Einladung", 38, "#24693a"))}`, "drop-in")}
	${when("2", `${at(646, 70, slip("Ablauf", 284, "#ffe3c2"))}${at(646, 150, slip("Besucher", 284, "#ffe3c2"))}${at(646, 230, slip("Rückmeldung", 284, "#ffe3c2"))}${at(650, 306, text("Bericht", 38, "#8a3d0c"))}`, "drop-in")}`,
};

/* ---------- Erzählen: im alten Musikraum ---------- */
const cupboard = (open: boolean) =>
	`<rect x="-110" y="-270" width="220" height="270" rx="8" fill="#6b4630"/><rect x="-98" y="-258" width="196" height="246" fill="#2a1c18"/>${
		open
			? `<path d="M-98-258L-160-236V8L-98-12Z" fill="#8a5a3c"/><path d="M98-258L160-236V8L98-12Z" fill="#8a5a3c"/><ellipse cx="0" cy="-30" rx="88" ry="16" fill="#ffe28a" opacity=".5"/><g transform="translate(0 -24)"><rect x="-54" y="-36" width="70" height="32" rx="8" fill="#d2423a"/><rect x="16" y="-52" width="34" height="48" rx="5" fill="#b5322c"/><rect x="23" y="-44" width="20" height="16" fill="#ffe28a"/><path d="M-44-36v-16h14v16" fill="#33415c"/><g fill="#2b2f3f" stroke="#f0c64a" stroke-width="4"><circle cx="-36" cy="0" r="10"/><circle cx="-8" cy="0" r="10"/><circle cx="32" cy="0" r="10"/></g></g>`
			: '<rect x="-98" y="-258" width="96" height="240" fill="#8a5a3c"/><rect x="2" y="-258" width="96" height="240" fill="#8a5a3c"/><g fill="none" stroke="#6b4630" stroke-width="5"><rect x="-86" y="-244" width="72" height="96"/><rect x="-86" y="-132" width="72" height="96"/><rect x="14" y="-244" width="72" height="96"/><rect x="14" y="-132" width="72" height="96"/></g><circle cx="-12" cy="-138" r="6" fill="#e0a92b"/><circle cx="12" cy="-138" r="6" fill="#e0a92b"/>'
	}`;
const cello = `<ellipse cx="0" cy="-52" rx="40" ry="46" fill="#a5562f"/><ellipse cx="0" cy="-108" rx="28" ry="32" fill="#a5562f"/><path d="M0-210V-30" stroke="#4a2a18" stroke-width="10"/><path d="M-14-40V-74M14-40V-74" stroke="#4a2a18" stroke-width="5"/>`;
export const musicRoom: Picture = {
	label: "Ein alter Musikraum mit Cello und einem großen Schrank, davor steht Lea",
	art: `${indoor("#e4d3b4", "#a9744a")}
	${at(110, 372, cello)}${at(560, 346, cupboard(false))}
	${when("a0", at(300, 384, figure("lea", { mood: "happy", glance: 3 })))}
	${when("a1 z", '<rect width="800" height="400" fill="#10142e" opacity=".62"/>')}
	${when("a1", `<g class="twinkle"><path d="M458 340H662L720 392H400Z" fill="#ffe28a" opacity=".55"/><rect x="462" y="332" width="196" height="9" fill="#fff2a8"/></g>${at(300, 384, figure("lea", { mood: "worried", glance: 4 }))}`)}
	${when("a0+b0", at(560, 40, text("Geräusch", 38, "#7a4a1e")), "drop-in")}${when("a1+b0", at(560, 40, text("Geräusch", 38, "#ffd9a8")), "drop-in")}
	${when("b1", `${at(690, 200, waves("#ff9d5c"))}${at(300, 110, text("schrrr …", 46, "#ff9d5c"))}`, "quiver")}
	${when("z", `${at(560, 346, cupboard(true))}${at(300, 384, figure("lea", { mood: "happy", glance: 4, right: [52, -108, 74, -130] }))}${at(250, 110, bubble(330, 92, 40, 92, text("Nur ein Zug!", 42)))}`)}`,
};

/* ---------- Weiterschreiben: vor der Tür ---------- */
const wallDoor = `<rect x="330" y="60" width="180" height="290" rx="6" fill="#5b3a29"/><rect x="344" y="74" width="152" height="276" fill="#4d86b8"/><rect x="362" y="96" width="116" height="100" rx="5" fill="none" stroke="#386a96" stroke-width="6"/><rect x="362" y="216" width="116" height="110" rx="5" fill="none" stroke="#386a96" stroke-width="6"/><circle cx="364" cy="206" r="9" fill="#ffd166"/>`;
const keys = `<path d="M0 0C-26-30-60-20-84 6" fill="none" stroke="#d2423a" stroke-width="8" stroke-linecap="round"/><g fill="none" stroke="#c9a227" stroke-width="7"><circle cx="8" cy="8" r="13"/><path d="M18 18L48 46M36 34l10-9M46 44l10-9"/><path d="M8 22V62M8 46h12M8 58h12"/></g>`;
export const lockedRoom: Picture = {
	label: "Ein Kind steht vor einer verschlossenen Tür, unter der ein roter Faden hervorschaut",
	art: `${indoor("#dfe6f2", "#a9744a")}${wallDoor}
	<path d="M392 350C370 366 350 352 326 372" fill="none" stroke="#d2423a" stroke-width="8" stroke-linecap="round"/>
	${when("0", `${at(180, 384, figure("jona", { mood: "worried", glance: 4 }))}${at(420, 34, text("klirr!", 44, "#c2452f"), 1)}`)}
	${when("1", `${at(180, 384, figure("jona", { mood: "happy", glance: 5 }))}<path d="M210 226L530 130V300Z" fill="#8fe0ff" opacity=".4"/><rect x="528" y="120" width="216" height="190" rx="12" fill="#e9f6fb" stroke="#5fb4de" stroke-width="6" stroke-dasharray="14 10"/>${at(640, 210, keys, 1.25)}${at(640, 74, text("unmöglich", 42, "#c2452f"))}`, "drop-in")}
	${when("2", `${at(180, 384, figure("jona", { mood: "think", glance: 4 }))}${at(190, 82, thought(300, 108, 0, 88, at(20, -18, keys, 0.8)))}${at(640, 210, text("vielleicht", 42, "#24693a"))}`, "drop-in")}
	${when("3", `<path d="M344 74H496V350H344Z" fill="#ffe7a8"/><path d="M344 74L300 96V372L344 350Z" fill="#386a96"/>${at(424, 350, figure("ari", { mood: "happy", glance: -4 }), 0.92)}${at(330, 362, keys, 0.8)}${at(180, 384, figure("jona", { mood: "happy", glance: 4 }))}${at(640, 130, bubble(270, 130, -146, 60, `${at(0, -26, text("Psst, eine", 38))}${at(0, 26, text("Probe!", 38))}`))}`, "drop-in")}`,
};

/* ---------- Tierbeschreibung: die Katze im Hof ---------- */
const greyCat = `<path d="M96-20C170-10 196-70 168-116" fill="none" stroke="#3d4252" stroke-width="26" stroke-linecap="round"/><path d="M-92 0C-112-74-54-108 20-104 88-100 128-56 116 0Z" fill="#9aa1b0"/><path d="M-20-100C-12-84-12-70-16-58M24-104C32-86 32-70 28-56M66-92C72-78 72-66 68-54" fill="none" stroke="#7c8394" stroke-width="8" stroke-linecap="round"/><g fill="#fffdf6"><rect x="-86" y="-26" width="38" height="28" rx="13"/><rect x="-38" y="-26" width="38" height="28" rx="13"/></g><path d="M-76-2v-9M-64-2v-9M-28-2v-9M-16-2v-9" stroke="#c5c9d4" stroke-width="4"/><g transform="translate(-52 -108)"><path d="M-46-22L-50-78-12-50Z" fill="#9aa1b0"/><path d="M-41-34L-43-62-22-47Z" fill="#e7a9ad"/><path d="M46-22L50-78 34-66 36-54 24-58 12-50Z" fill="#9aa1b0"/><ellipse cx="0" cy="-14" rx="54" ry="45" fill="#9aa1b0"/><path d="M-10-56v18M0-58v20M10-56v18" stroke="#7c8394" stroke-width="6" stroke-linecap="round"/><ellipse cx="-21" cy="-18" rx="11" ry="12" fill="#f4e285"/><ellipse cx="21" cy="-18" rx="11" ry="12" fill="#f4e285"/><ellipse cx="-21" cy="-18" rx="4" ry="10" fill="#22252e"/><ellipse cx="21" cy="-18" rx="4" ry="10" fill="#22252e"/><path d="M-6 2h12L0 9Z" fill="#d98a90"/><path d="M0 9q-8 10-15 4M0 9q8 10 15 4" fill="none" stroke="#555b6b" stroke-width="4" stroke-linecap="round"/><path d="M-30 6l-34-6M-30 12l-34 4M30 6l34-6M30 12l34 4" stroke="#e8ebf2" stroke-width="3"/></g>`;
export const yardCat: Picture = {
	label: "Eine graue Katze duckt sich im Hof hinter einen Eimer",
	art: `${outdoor("#cfe6ee", "#f3ecd8", "#b9c9a0", "#b8a98c")}<path d="M0 40H800V250H0Z" fill="#d9b48c"/><path d="M0 92H800M0 146H800M0 200H800M100 40V92M300 40V92M500 40V92M700 40V92M200 92V146M400 92V146M600 92V146M100 146V200M300 146V200M500 146V200M700 146V200M200 200V250M400 200V250M600 200V250" stroke="#c49a70" stroke-width="5"/><path d="M0 250H800" stroke="#9a7450" stroke-width="7"/>
	${at(400, 350, greyCat, 1.35)}
	${at(498, 372, '<path d="M-62-128H62L48 0H-48Z" fill="#5a8fb8"/><ellipse cx="0" cy="-128" rx="62" ry="14" fill="#3f6f94"/><path d="M-60-128C-52-196 52-196 60-128" fill="none" stroke="#33415c" stroke-width="7"/>')}
	${when("ear", '<circle cx="392" cy="112" r="34" fill="none" stroke="#c2452f" stroke-width="8"/>', "drop-in")}
	${when("paw", '<rect x="274" y="308" width="136" height="54" rx="26" fill="none" stroke="#c2452f" stroke-width="8"/>', "drop-in")}
	${when("tail", '<ellipse cx="614" cy="254" rx="52" ry="92" fill="none" stroke="#c2452f" stroke-width="8"/>', "drop-in")}
	${when("mood", at(650, 92, `${thought(220, 92, -120, 60, text("Angriff?", 40, "#7a4a1e"))}`), "drop-in")}`,
};

/* ---------- Brief: Antwort an die Büchereileitung ---------- */
const readers = (who: ("lina" | "tom" | "mira" | "sam" | "elif" | "ben")[], x: number, y: number, gap = 74, s = 0.72) =>
	who.map((name, i) => at(x + i * gap, y, figure(name, { mood: "happy", glance: 2 }), s)).join("");
export const quietLibrary: Picture = {
	label: "Die Schulbücherei: links liest ein Kind in Ruhe, in der Mitte steht die Leiterin",
	art: `${indoor("#e8dcc4", "#a9744a")}${at(100, 300, shelf(170, 230, 3, 5))}
	${when("0 2", '<path d="M560 40V400" stroke="#8a5a34" stroke-width="16"/>')}
	${at(170, 388, `${table(120, "#c98a55", 60)}`)}${at(150, 392, figure("amira", { mood: "happy", glance: 2, seated: true }), 0.82)}
	${when("0", `${at(330, 388, figure("aydin", { mood: "worried", glance: 3 }))}${at(380, 84, bubble(300, 126, -30, 104, `${at(0, -26, text("Wird das nicht", 36))}${at(0, 26, text("zu laut?", 36))}`))}`)}
	${when("1", `${at(330, 388, figure("aydin", { mood: "worried", glance: 3 }))}${readers(["lina", "tom", "mira"], 440, 384, 70, 0.7)}${readers(["sam", "elif", "ben"], 650, 384, 60, 0.7)}${at(330, 100, text("???", 70, "#c2452f"))}${at(600, 130, waves("#e4572e"))}${at(470, 170, waves("#e4572e"))}`, "drop-in")}
	${when("2", `${at(330, 388, figure("aydin", { mood: "happy", glance: 3 }))}${readers(["lina", "tom"], 430, 384, 74, 0.72)}${readers(["sam", "elif"], 640, 384, 80, 0.72)}${at(430, 74, sheet(220, 66, text("Gruppe 1", 40, "#24693a")))}${at(684, 74, sheet(210, 66, text("Gruppe 2", 40, "#2f6db5")))}${at(330, 152, tick("#2f9a4c", 1.4))}`, "drop-in")}`,
};

/* ---------- Überarbeiten: was im Kopf der Leserin ankommt ---------- */
const games = `<rect x="-52" y="-22" width="104" height="44" rx="6" fill="#e4572e"/><rect x="-40" y="-60" width="80" height="38" rx="6" fill="#4f94bd"/><circle cx="-18" cy="0" r="8" fill="#fff"/><circle cx="18" cy="0" r="8" fill="#fff"/>`;
export const fuzzyNote: Picture = {
	label: "Links ein Zettel mit einem unklaren Entwurf, rechts Elif mit einer Denkblase",
	art: `${indoor("#dcebd8", "#a9744a")}
	${at(214, 176, sheet(400, 290, `${when("0", `${at(0, -100, text("Freitag machen", 38))}${at(0, -46, `${text("wir das. Dann", 38)}`)}${at(0, 8, text("machen wir es", 38))}${at(0, 62, text("dann in der aula", 38))}`)}${when("1", `${at(0, -100, text("Spieleaktion", 42, "#24693a"))}${at(0, -46, text("Dann machen", 38))}${at(0, 8, text("wir es dann", 38))}${at(0, 62, text("in der aula", 38))}`)}${when("2", `${at(0, -100, text("Spieleaktion", 42))}${at(0, -46, text("Zuerst zurück-", 38, "#24693a"))}${at(0, 8, text("geben, dann neue", 38, "#24693a"))}${at(0, 62, text("holen in der aula", 38))}`)}${when("3", `${at(0, -100, text("Spieleaktion", 42))}${at(0, -46, text("Zuerst zurückgeben,", 35))}${at(0, 8, text("danach in der Aula", 38, "#24693a"))}${at(0, 62, text("neu ausleihen.", 38, "#24693a"))}`)}`))}
	${at(640, 388, `${when("0 1", figure("elif", { mood: "worried", glance: -4 }))}${when("2", figure("elif", { mood: "think", glance: -4 }))}${when("3", figure("elif", { mood: "happy", glance: -4 }))}`)}
	${at(610, 104, thought(330, 150, 24, 100, `${when("0", text("???", 76, "#c2452f"))}${when("1", `${at(-70, 24, games, 0.9)}${at(70, 0, text("wann?", 40, "#c2452f"))}`)}${when("2 3", `${at(-96, 22, games, 0.72)}${at(-8, 0, arrow(-34, 0, 30, 0, "#24693a", 9))}${at(92, 22, games, 0.72)}`)}`))}`,
};

/* ---------- Handschrift: Tempo und Druck ---------- */
const letters = (word: string, step: number, wild: number, size: number) =>
	[...word]
		.map((letter, i) => at(i * step, ((i * 7) % 5) * wild - wild * 2, text(letter, size, "#26407a", 'font-style="italic"'), 1, (((i * 11) % 7) - 3) * wild))
		.join("");
export const pressTest: Picture = {
	label: "Ein Heft mit einer Schreibprobe, daneben die Rückseite des Blatts",
	art: `<rect width="800" height="400" fill="#c98a55"/><path d="M0 120H800M0 260H800" stroke="#b5773f" stroke-width="5"/>
	${at(270, 190, sheet(480, 250, `<path d="M-226-34H226M-226 46H226" stroke="#9fc0e0" stroke-width="4"/>${when("t0", `${at(-196, -56, letters("DieAusleiheendet", 24, 2.4, 42))}${at(-196, 24, letters("nachdergroßenPause", 22, 2.4, 42))}`)}${when("t1 t2", `${at(0, -56, text("Die Ausleihe endet", 46, "#26407a", 'font-style="italic"'))}${at(0, 24, text("nach der großen Pause.", 37, "#26407a", 'font-style="italic"'))}`)}`))}
	${at(640, 170, sheet(230, 210, `${when("d0", `<g fill="none" stroke="#9c8f74" stroke-width="7" stroke-linecap="round"><path d="M-84-26l22-22 14 26 20-30 18 32 24-26 20 22 26-18M-84 34l20-20 18 24 22-28 16 30 24-24 22 20 22-16"/></g>`)}${when("d1", '<g stroke="#e4dcc8" stroke-width="4" stroke-linecap="round" fill="none"><path d="M-84-26l22-22 14 26 20-30 18 32 24-26 20 22 26-18M-84 34l20-20 18 24 22-28 16 30 24-24 22 20 22-16"/></g>')}`, "#f6efdd"))}
	${at(640, 34, text("Rückseite", 40, "#fff8e6"))}${at(270, 34, text("Schreibprobe", 40, "#fff8e6"))}
	${when("d0", `<g fill="none" stroke="#5b2a1e" stroke-width="7" stroke-linecap="round"><path d="M372 372l-22 8M384 350l-24-10M404 338l-10-24"/></g>${at(490, 340, pencil(130, "#d2423a"), 1, -24)}${at(650, 350, text("fester Druck", 40, "#fff8e6"))}`)}${when("d1", `${at(500, 352, pencil(130, "#2f9a4c"), 1, -12)}${at(650, 350, text("lockere Hand", 40, "#fff8e6"))}`)}
	${at(170, 362, `${when("t0", text("sehr schnell", 40, "#fff8e6"))}${when("t1", text("zügig", 40, "#fff8e6"))}${when("t2", text("sehr langsam", 40, "#fff8e6"))}`)}`,
};

/* ---------- Dokument: welches Bild hilft? ---------- */
const crate = (colour: string) =>
	`<path d="M-52-56H52L44 0H-44Z" fill="${colour}"/><path d="M-50-38H50M-47-20H47" stroke="#000" stroke-width="4" opacity=".18"/>`;
export const pageForBen: Picture = {
	label: "Links eine Informationsseite mit leerem Bildfeld, rechts steht Ben neben Kiste und Tisch",
	art: `${indoor("#dfe6f2", "#b98555")}
	${at(196, 188, sheet(340, 330, `${at(0, -128, text("Spieleausleihe", 42))}${at(-140, -84, lines(280, 2, "#9aa3b5", 18))}${when("0", '<rect x="-140" y="-36" width="280" height="170" rx="8" fill="none" stroke="#9aa3b5" stroke-width="6" stroke-dasharray="14 12"/>')}${when("0", at(0, 50, text("Bild?", 48, "#7a7f8e")))}${when("1", `<rect x="-140" y="-36" width="280" height="170" rx="8" fill="#eaf4df"/>${at(-82, 60, crate("#e4572e"), 0.8)}${arrow(-26, 34, 24, 34, "#24693a", 9)}${at(86, 60, table(96, "#8a5a34", 44))}${at(86, 14, games, 0.42)}${at(-74, 102, text("zurück", 35, "#24693a"))}${at(82, 102, text("neu", 35, "#24693a"))}`, "drop-in")}${when("2", '<rect x="-140" y="-36" width="280" height="170" rx="8" fill="#8fcbe6"/><path d="M-140 70H140V134H-140Z" fill="#f2d79a"/><path d="M-140 44H140V74H-140Z" fill="#3f8fbf"/><circle cx="88" cy="-2" r="20" fill="#ffd166"/><path d="M-60 90C-56 50-52 30-40 4" fill="none" stroke="#8a5a34" stroke-width="12" stroke-linecap="round"/><path d="M-40 4c-30-22-54-8-62 10 22-8 40-6 62-10 26-20 52-10 60 10-22-8-40-6-60-10 6-20 24-28 40-22-16 4-28 12-40 22Z" fill="#3f8f55"/>', "drop-in")}`))}
	${at(480, 366, crate("#e4572e"))}${at(690, 366, table(150, "#8a5a34", 76))}${at(690, 268, games, 0.6)}
	${at(580, 392, `${when("0", figure("ben", { mood: "think", glance: -4 }))}${when("1", figure("ben", { mood: "happy", glance: -4, left: [-52, -96, -76, -72] }))}${when("2", figure("ben", { mood: "worried", glance: -4 }))}`)}
	${when("1", `${at(580, 100, bubble(380, 126, 0, 104, `${at(0, -26, text("Erst in die Kiste,", 38))}${at(0, 26, text("dann zum Tisch!", 38))}`))}`, "drop-in")}
	${when("2", `${at(580, 100, bubble(380, 126, 0, 104, `${at(0, -26, text("Gibt es hier", 38))}${at(0, 26, text("einen Strand?", 38))}`))}`, "drop-in")}`,
};

/* ---------- Formular: Deniz im Sportverein ---------- */
export const tableTennis: Picture = {
	label: "Eine Turnhalle mit Tischtennisplatte, Trainerin und Deniz",
	art: `${indoor("#d3e6ea", "#d2a05f")}<path d="M0 60H800" stroke="#fff" stroke-width="8" opacity=".7"/>
	${when("a1", `${at(470, 380, '<path d="M-170-92H170L190-74H-190Z" fill="#2f7a5a"/><path d="M-150-74V0M150-74V0" stroke="#33415c" stroke-width="10"/><path d="M0-122V-80" stroke="#fff" stroke-width="7"/><path d="M-6-120H6V-84H-6Z" fill="#fff" opacity=".6"/>')}`)}
	${when("a0", `${at(340, 92, bubble(410, 130, -120, 104, `${at(0, -28, text("Die Gruppe Yilmaz?", 36))}${at(0, 26, text("Kenne ich nicht.", 36))}`))}${at(620, 384, figure("deniz", { mood: "worried", glance: -4 }))}`)}
	${when("a0+b0", at(500, 384, '<path d="M-40-110H40V-84C40-50 18-40 6-38V-18H26V0H-26V-18H-6V-38C-18-40-40-50-40-84Z" fill="#ffd166" stroke="#c98a1f" stroke-width="5" stroke-linejoin="round"/><path d="M-40-100h-20c0 30 12 40 26 42M40-100h20c0 30-12 40-26 42" fill="none" stroke="#c98a1f" stroke-width="7"/>'), "drop-in")}
	${at(150, 384, `${when("a0", figure("trainer", { mood: "worried", glance: 4 }))}${when("a1", figure("trainer", { mood: "happy", glance: 4, right: [52, -104, 74, -112], holds: '<path d="M72-110l16-18" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/><circle cx="98" cy="-140" r="19" fill="#c2452f"/>' }))}`)}
	${when("a1+b0", `${at(700, 384, figure("deniz", { mood: "worried", glance: -4, left: [-44, -140, -54, -176] }))}<g stroke="#fff" stroke-width="8" stroke-linecap="round"><path d="M300 200L560 120M330 226L590 148"/></g><circle cx="612" cy="118" r="15" fill="#ff9d3c"/>${at(330, 110, text("Zisch!", 54, "#c2452f"))}`, "drop-in")}
	${when("a1+b1", `${at(700, 384, figure("deniz", { mood: "happy", glance: -4, left: [-52, -104, -74, -112], holds: '<path d="M-72-110l-16-18" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/><circle cx="-98" cy="-140" r="19" fill="#2f6db5"/>' }))}<path d="M300 236Q450 90 596 232" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/><circle cx="450" cy="162" r="15" fill="#ff9d3c"/>${at(450, 86, text("Schön langsam!", 44, "#24505f"))}`, "drop-in")}`,
};

/* ---------- Argumentieren: der Klassenrat ---------- */
const voter = (who: "mia" | "nuri" | "jo", x: number, yes: string, no: string) =>
	`${at(x, 384, `${when(yes, figure(who, { mood: "happy", glance: -3, left: [-46, -140, -50, -178] }), "")}${when(no, figure(who, { mood: "worried", glance: -3 }))}`)}${when(yes, at(x - 52, 176, `<rect x="-32" y="-34" width="64" height="58" rx="8" fill="#2f9a4c"/>${at(0, -6, tick("#fff", 0.9))}`), "drop-in")}`;
export const classCouncil: Picture = {
	label: "Der Klassenrat: Aylin schlägt eine Pausenöffnung der Bücherei vor, drei Kinder hören zu",
	art: `${indoor("#f0e0c0", "#a9744a")}
	${at(150, 384, figure("aylin", { mood: "sing", glance: 4, right: [52, -106, 72, -138] }))}
	${voter("mia", 420, "a1", "a0")}${voter("nuri", 560, "a1", "a0")}${voter("jo", 700, "b1", "b0")}
	${at(700, 392, '<rect x="-52" y="-6" width="104" height="8" rx="4" fill="#000" opacity=".12"/>')}
	${when("a0", at(270, 74, bubble(420, 92, -92, 118, text("… weil ich es will!", 42))), "drop-in")}
	${when("a1", at(270, 74, bubble(420, 92, -92, 118, text("… für Buskinder!", 42))), "drop-in")}
	${when("b0", at(648, 74, bubble(270, 100, 30, 116, at(0, -20, text("Und meine", 36)) + at(0, 22, text("Pause?", 36)))), "drop-in")}
	${when("b1", at(648, 74, bubble(270, 100, 30, 116, at(0, -20, text("Abwechseln?", 36)) + at(0, 22, text("Fair!", 36)))), "drop-in")}`,
};

/* ---------- Aufruf: ein Flyer entsteht ---------- */
export const flyerWall: Picture = {
	label: "Ein Flyer an der Wand, vor dem nach und nach mehr Kinder stehen bleiben",
	art: `${indoor("#dcebd8", "#b98555")}
	${at(214, 190, sheet(388, 340, `${when("0", at(-140, -110, lines(280, 11, "#b9bfcc", 22)))}${since(1, `${at(0, -124, text("Tausch", 50, "#c2452f"))}${at(0, -72, text("dein Buch!", 50, "#c2452f"))}${at(-40, 24, book("#2f6db5", 44, 54), 1, -8)}${at(40, 24, book("#e0a92b", 44, 54), 1, 8)}`)}${when("1", at(-140, 54, lines(280, 5, "#b9bfcc", 20)))}${since(2, `${at(0, 56, text("Donnerstag, Aula,", 38))}${at(0, 98, text("große Pause", 38))}`)}${since(3, at(0, 142, text("Neues zum Lesen!", 38, "#24693a")))}`))}
	${when("0", `${at(520, 392, figure("tom", { mood: "think", glance: 5 }))}${at(690, 392, figure("mira", { mood: "think", glance: 5 }))}`)}
	${since(1, at(470, 392, figure("tom", { mood: "happy", glance: -5 })))}
	${when("1", `${at(690, 392, figure("mira", { mood: "think", glance: 5 }))}${at(560, 116, bubble(270, 92, -70, 116, text("Aber wann?", 40)))}`)}
	${since(2, at(590, 392, figure("mira", { mood: "happy", glance: -5 })))}
	${when("2", at(600, 116, bubble(300, 92, -10, 116, text("Und warum?", 40))), "drop-in")}
	${when("3", `${at(710, 392, figure("sam", { mood: "happy", glance: -5 }))}${at(600, 116, bubble(320, 92, 90, 116, text("Ich bin dabei!", 42)))}`, "drop-in")}`,
};

/* ---------- Bericht: Vorgänge zählen ---------- */
const counter = (label: string, looks: [string, string][]) =>
	`${sheet(290, 120, `${at(0, -28, text(label, 38))}${looks.map(([look, n]) => when(look, at(0, 28, text(n, 52, "#c2452f")))).join("")}`)}`;
export const oneChild: Picture = {
	label: "Ein Ausgabetisch mit zwei Zählern für Rückgaben und Ausleihen, davor steht Mia",
	art: `${indoor("#d9ecdf", "#b98555")}
	${at(170, 84, counter("Rückgaben", [["0", "0"], ["1", "1"], ["2 3 4", "2"]]))}${at(630, 84, counter("Ausleihen", [["0 1 2", "0"], ["3 4", "1"]]))}
	${at(400, 392, `${when("0", figure("mia", { mood: "happy", glance: -3, left: [-44, -100, -34, -110], holds: `<g transform="translate(-44 -100) scale(.5)">${games}</g><g transform="translate(44 -100) scale(.5)">${games}</g>` }))}${when("1", figure("mia", { mood: "happy", glance: -4, left: [-56, -100, -84, -106], holds: `<g transform="translate(44 -100) scale(.5)">${games}</g>` }))}${when("2", figure("mia", { mood: "happy", glance: -4, left: [-56, -100, -84, -106] }))}${when("3", figure("mia", { mood: "happy", glance: 4, right: [56, -100, 84, -106], holds: `<g transform="translate(96 -122) scale(.5)">${games}</g>` }))}${when("4", figure("mia", { mood: "happy", glance: 0 }))}`)}
	${at(170, 380, table(220, "#8a5a34", 90))}${at(630, 380, table(220, "#8a5a34", 90))}
	${since(1, at(120, 268, games, 0.7), "drop-in")}${since(2, at(216, 268, games, 0.7), "drop-in")}
	${at(580, 268, games, 0.7)}${when("0 1 2", at(676, 268, games, 0.7))}
	${when("4", at(400, 100, text("1 Kind", 48, "#24693a")), "drop-in")}`,
};

/* ---------- Vorgang: drei Anweisungen, drei Ergebnisse ---------- */
export const literalFold: Picture = {
	label: "Ben sitzt mit einem Blatt Papier am Tisch, neben ihm liegt ein offenes Buch",
	art: `${indoor("#f0e0c0", "#a9744a")}
	${at(150, 392, `${when("0", figure("ben", { mood: "happy", glance: 4 }))}${when("1", figure("ben", { mood: "happy", glance: 4, right: [52, -104, 74, -112] }))}${when("2", figure("ben", { mood: "think", glance: 4 }))}${when("3", figure("ben", { mood: "happy", glance: 4, right: [52, -104, 74, -112] }))}`)}
	${at(520, 392, table(500, "#b5773f", 100))}
	${at(660, 296, `<path d="M0-6C-30-20-64-20-92-10V-96C-64-106-30-106 0-92 30-106 64-106 92-96V-10C64-20 30-20 0-6Z" fill="#fffaf0" stroke="#c9a26a" stroke-width="5" stroke-linejoin="round"/><path d="M0-6V-92" stroke="#c9a26a" stroke-width="4"/>`)}
	${when("0", at(420, 176, `${sheet(130, 184)}<path d="M-60-88H60M-60 88H60" stroke="#e8e0cc" stroke-width="3"/>`))}
	${when("1", `${at(420, 232, '<path d="M-52 20L-60-18-30-50 4-44 40-56 60-16 46 26 8 44-28 40Z" fill="#fffdf6" stroke="#b9b09a" stroke-width="4" stroke-linejoin="round"/><path d="M-40-8L-10-22 6 6 34-18M-24 26L6 6 30 26" fill="none" stroke="#b9b09a" stroke-width="4"/>')}${at(430, 94, text("Kleiner ist es …", 42, "#7a4a1e"))}`, "drop-in")}
	${when("2", `${at(420, 226, `${sheet(130, 96)}<path d="M-64-46H64" stroke="#c9b48d" stroke-width="7"/>`)}${at(430, 94, text("Quer. Zu breit!", 42, "#c2452f"))}`, "drop-in")}
	${when("3", `${at(660, 214, '<rect x="-22" y="-112" width="44" height="150" rx="3" fill="#ffd166"/><path d="M-20-112V38" stroke="#c98a1f" stroke-width="5"/>')}${at(430, 94, text("Längs. Passt!", 42, "#24693a"))}${at(420, 226, tick("#2f9a4c", 1.8))}`, "drop-in")}`,
};
