// The skin: a block cut out of it, and a day at the lake with the sun high up.
import { figure } from "../people";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, move, type Picture, when } from "./picture";
import { arrow, cross, outdoor, sun, tick } from "./props";

/* ---------- 1 the three layers ---------- */
const row = (y: number, colour: string, edge: string, seed: number): string =>
	Array.from({ length: 15 }, (_, i) => `<ellipse cx="${74 + i * 34 + ((i * seed) % 7)}" cy="${y + ((i * 5) % 6)}" rx="18" ry="9" fill="${colour}" stroke="${edge}" stroke-width="2"/>`).join("");
const fat = Array.from({ length: 24 }, (_, i) => `<ellipse cx="${84 + (i % 8) * 64 + (Math.floor(i / 8) % 2) * 30}" cy="${318 + Math.floor(i / 8) * 28}" rx="34" ry="17" fill="#f7dc7a" stroke="#d9b13a" stroke-width="3"/>`).join("");
const gland = `<path d="M430 118V214" stroke="#4f9fd0" stroke-width="8" fill="none"/><path d="M430 214C404 214 404 240 430 238S458 262 430 262 402 244 416 228" stroke="#4f9fd0" stroke-width="9" fill="none" stroke-linecap="round"/>`;
const hair = `<path d="M218 270C214 200 232 120 262 32" stroke="#5c3a28" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M206 276a13 13 0 0 1 26 0c0 12-26 12-26 0Z" fill="#5c3a28"/><path d="M240 176c18-8 30 6 24 20s-24 12-30-2Z" fill="#f2cf5b" stroke="#c9a53a" stroke-width="3"/>`;
const vessel = `<path d="M54 282C140 262 180 296 280 280S470 290 566 272" stroke="#c23a2b" stroke-width="10" fill="none"/><path d="M130 276C126 240 140 210 134 178M338 282C344 240 330 214 340 180M508 280C504 250 520 220 510 180" stroke="#c23a2b" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const touch = `<path d="M520 290C526 250 530 210 526 176M84 296C80 250 90 220 86 178" stroke="#d99a1c" stroke-width="6" fill="none"/><ellipse cx="526" cy="170" rx="13" ry="18" fill="#ffd76a" stroke="#b07a10" stroke-width="4"/><ellipse cx="86" cy="172" rx="13" ry="18" fill="#ffd76a" stroke="#b07a10" stroke-width="4"/>`;
const shine = (id: string, d: string): string =>
	when(id, `<path d="${d}" fill="none" stroke="#2f6db5" stroke-width="8" stroke-linejoin="round"/>`);
export const skin: Picture = {
	label:
		"Ein Stück Haut von der Seite, stark vergrößert: oben die dünne Oberhaut, darunter die rote Lederhaut mit Haar, Schweißdrüse, Tastkörperchen und Blutgefäßen, unten gelbes Fett",
	art: `<rect width="800" height="400" fill="#e6f1f4"/><clipPath id="block"><path d="M54 120Q180 108 310 118T566 116V390H54Z"/></clipPath>
	<g clip-path="url(#block)"><rect x="54" y="100" width="512" height="300" fill="#ec9a90"/><rect x="54" y="290" width="512" height="110" fill="#f2cf5b"/>${fat}<rect x="54" y="100" width="512" height="66" fill="#f4cda8"/>${row(124, "#f7dcc0", "#d9a981", 3)}${row(144, "#f1bf98", "#cf9870", 5)}<g fill="#8a5a38">${[110, 190, 300, 372, 470, 540].map((x) => `<circle cx="${x}" cy="160" r="7"/>`).join("")}</g></g>
	<path d="M54 168H566M54 290H566" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>${vessel}${touch}${gland}${hair}
	${when("schweiss sport", `<g fill="#4f9fd0" class="waves">${[[430, 96], [408, 80], [452, 78]].map(([x, y]) => `<path d="M${x} ${y - 18}c-9 13-10 20 0 24 10-4 9-11 0-24Z"/>`).join("")}</g>`)}${when("sport", '<path d="M130 276C126 240 140 210 134 178M338 282C344 240 330 214 340 180M508 280C504 250 520 220 510 180" stroke="#d2322a" stroke-width="15" fill="none" stroke-linecap="round"/>')}
	${shine("ober", "M50 104H570V168H50Z")}${shine("leder", "M50 168H570V290H50Z")}${shine("unter", "M50 290H570V396H50Z")}
	${when("ober schichten", label(684, 128, "Oberhaut", "#fffdf6", BROWN, 40))}${when("leder schichten", label(684, 226, "Lederhaut", "#fffdf6", RED, 40))}${when("unter schichten", label(684, 336, "Unterhaut", "#fffdf6", BROWN, 40))}
	${when("haar", label(350, 44, "Haar", "#fffdf6", INK, 38))}${when("schweiss", label(640, 56, "Schweißdrüse", "#fffdf6", BLUE, 38))}${when("tast", `<path d="M622 270L540 186" stroke="${INK}" stroke-width="4"/>${label(686, 276, "Tasten", "#fffdf6", INK, 38)}`)}`,
};

/* ---------- 2 a day at the lake ---------- */
const umbrella = `<path d="M0 0V-236" stroke="#8a5a33" stroke-width="9" stroke-linecap="round"/><path d="M-120-170C-96-256 96-256 120-170Z" fill="#e5763a"/><path d="M-60-170C-50-240 50-240 60-170Z" fill="#fffdf6"/><path d="M-120-170C-96-256 96-256 120-170" fill="none" stroke="#b9541f" stroke-width="5"/>`;
const hat = '<g transform="translate(0 -24)"><path d="M-48 6C-30-6 30-6 48 6 30 14-30 14-48 6Z" fill="#f2d48a"/><path d="M-26 2C-28-34 28-34 26 2Z" fill="#f2d48a"/><path d="M-26-2C-10 4 10 4 26-2" stroke="#c23a2b" stroke-width="7" fill="none"/></g>';
const cream = `<path d="M-18-70H18V0H-18Z" fill="#ffc53d"/><path d="M-12-86H12V-70H-12Z" fill="#fffdf6"/><circle cy="-36" r="12" fill="#fffdf6"/>`;
const burnt = (x: number, y: number, r: number): string => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e0432f" opacity=".5"/>`;
/** Look z0 to z4: hour; h0/h1 hat and shirt, c0/c1 cream, s0/s1 shade. */
export const HOURS = [8, 10, 12, 14, 18];
const SUNS: [number, number][] = [[80, 210], [180, 110], [330, 50], [500, 74], [720, 190]];
export const lake: Picture = {
	label:
		"Ein Badesee im Sommer: Ben steht am Ufer, daneben ein Sonnenschirm; die Sonne wandert mit der Uhrzeit",
	art: `${outdoor("#5fb4e6", "#eaf6f4", "#8cc074", "#ecd9a4")}<path d="M0 262Q200 250 400 264T800 256V318Q600 330 400 316T0 322Z" fill="#4f9fd0"/><path d="M60 286q18-9 36 0t36 0M560 292q18-9 36 0t36 0" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>
	${move(`0:330,50 ${SUNS.map((p, i) => `z${i}:${p.join(",")}`).join(" ")}`, `${sun(0, 0, 32)}`)}
	${when("z2+s0 z3+s0", `<g stroke="#7a3fb0" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 12" class="waves"><path style="--i:0" d="M390 86L396 150"/><path style="--i:1" d="M430 80L426 146"/><path style="--i:2" d="M470 92L454 156"/></g>`)}
	${when("s1", at(420, 378, umbrella, 1.25), "drop-in")}
	${when("s1", '<ellipse cx="420" cy="382" rx="130" ry="13" fill="#7a6a4a" opacity=".45"/>')}
	${at(420, 384, `${when("h0", figure("ben", { mood: "happy", wears: "" }))}${when("h1", figure("ben", { mood: "happy", wears: hat }))}`, 1.02)}
	${when("z2+h0+c0+s0 z3+h0+c0+s0", `<g transform="translate(420 384)">${burnt(-10, -156, 9)}${burnt(12, -156, 9)}${burnt(0, -170, 8)}</g>`)}
	${when("c1", at(556, 372, cream))}
	${HOURS.map((h, i) => when(`z${i}`, label(90, 46, `${h} Uhr`, "#fffdf6", INK, 40))).join("")}
	${when("z2 z3", label(700, 46, "UV hoch", "#e9d3f5", "#5b2a86", 40))}
	${when("z2+h1+c1+s1 z3+h1+c1+s1", `${at(560, 160, `<circle r="42" fill="#fffdf6"/>${tick("#2f9a4c", 1.4)}`)}`, "drop-in")}${when("z2+h0+c0+s0 z3+h0+c0+s0", at(560, 160, `<circle r="42" fill="#fffdf6"/>${cross("#d2423a", 1.4)}`))}`,
};
/** Three dangers and their pictures, for one explanation. */
export const dangers: Picture = {
	label:
		"Drei Bilder nebeneinander: eine Sonne mit violetten Strahlen, ein aufgeschürftes Knie mit Pflaster und eine Flasche Reiniger mit Warnzeichen",
	art: `<rect width="800" height="400" fill="#fbeee6"/><path d="M266 0V400M534 0V400" stroke="#fff" stroke-width="12"/>
	${sun(133, 130, 52)}<g stroke="#7a3fb0" stroke-width="9" stroke-linecap="round" stroke-dasharray="16 13">${[-1, 0, 1].map((k) => `<path d="M${133 + k * 44} 214L${133 + k * 60} 296"/>`).join("")}</g>
	<path d="M400 60V180C400 230 410 250 400 310" stroke="#f3cba5" stroke-width="74" stroke-linecap="round" fill="none"/><path d="M370 172q28-14 58 2M372 190q26 12 54 0" stroke="#d2322a" stroke-width="7" stroke-linecap="round" fill="none"/>${at(402, 226, '<rect x="-46" y="-15" width="92" height="30" rx="15" fill="#e8b27c" stroke="#b9805a" stroke-width="3"/><rect x="-16" y="-15" width="32" height="30" fill="#fff5e6"/>', 1, -12)}
	${at(667, 310, '<path d="M-52-150H20V-190H-30L-60-206" stroke="#33415c" stroke-width="12" fill="none"/><path d="M-56-150H26C54-130 58-110 58-90V0H-58V-90C-58-116-60-130-56-150Z" fill="#8fd0c0" stroke="#33415c" stroke-width="5"/><path d="M0-104L44-60 0-16-44-60Z" fill="#fff" stroke="#d2322a" stroke-width="8"/><path d="M-6-86H6L3-50H-3Z" fill="#1c1820"/><circle cy="-38" r="6" fill="#1c1820"/>')}
	${label(133, 358, "UV-Strahlen", "#fffdf6", "#5b2a86", 38)}${label(400, 358, "Wunden", "#fffdf6", RED, 38)}${label(667, 358, "Reiniger", "#fffdf6", GREEN, 38)}${arrow(133, 300, 133, 322, "#7a3fb0", 8)}`,
};
