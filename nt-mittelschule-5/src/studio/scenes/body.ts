// The body: a see-through torso with four organ systems, the way of an apple,
// the skeleton, the spine and its egg test, joints, the arm and a healthy back.
import {
	forearm,
	forearmBones,
	hand,
	lowerSkin,
	muscles,
	type Pull,
	upperBone,
	upperSkin,
} from "./arm";
import { BLUE, BROWN, GREEN, INK, label, RED } from "./ink";
import { at, move, type Picture, when } from "./picture";
import { arrow, cross, indoor, tick } from "./props";

const room = indoor("#f6e6df", "#c5a79b", "#a98678");

/* ---------- the see-through body; its origin lies in the chest ---------- */
const SKIN = "#edbd9a";
const skin = `<path d="M-84-88C-116-82-122-40-126 20L-138 170H-108L-96 20ZM84-88C116-82 122-40 126 20L138 170H108L96 20Z" fill="${SKIN}" opacity=".8"/><path d="M-18-128V-108C-24-96-60-98-84-88-102-80-100-56-96-30L-80 40C-76 80-86 120-92 190H92C86 120 76 80 80 40L96-30C100-56 102-80 84-88 60-98 24-96 18-108V-128Z" fill="#f6d5bc"/><ellipse cy="-168" rx="41" ry="50" fill="#f6d5bc"/><path d="M-41-170c-9-4-12 16-2 22M41-170c9-4 12 16 2 22" fill="#f6d5bc"/>`;
const brain = `<path d="M-28-184C-32-210-8-216 0-208 8-216 32-210 28-184 30-168 12-162 0-168-12-162-30-168-28-184Z" fill="#e7a0b2" stroke="#b9607a" stroke-width="3"/><path d="M0-208V-170M-20-194q8 4 14-2M-22-180q8 6 16 0M20-194q-8 4-14-2M22-180q-8 6-16 0" stroke="#b9607a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const nerves = `${brain}<g fill="none" stroke="#d99a1c" stroke-linecap="round"><path d="M0-166V112" stroke-width="8"/><path d="M0-84C-50-80-92-80-108-10L-122 130M0-84C50-80 92-80 108-10L122 130M0-30C-30-26-50-10-62 10M0-30C30-26 50-10 62 10M0 100C-30 116-46 140-52 184M0 100C30 116 46 140 52 184M0 40C-24 44-40 54-52 70M0 40C24 44 40 54 52 70" stroke-width="4"/></g>`;
const airway = `<path d="M0-150V-60" stroke="#7fb6cf" stroke-width="13" stroke-linecap="round"/><path d="M-6-112H6M-6-102H6M-6-92H6M-6-82H6M-6-72H6" stroke="#fff" stroke-width="3"/><path d="M0-62L-26-42M0-62L26-42" stroke="#7fb6cf" stroke-width="9" stroke-linecap="round"/>`;
const lungArt = `<path d="M-14-60C-34-94-64-70-72-12-74 14-44 14-14 0Z" fill="#ef9fa0" stroke="#c4686c" stroke-width="3"/><path d="M14-60C34-94 64-70 72-12 74 14 50 14 34 4 24-10 14-20 14-32Z" fill="#ef9fa0" stroke="#c4686c" stroke-width="3"/>`;
const twigs = `<path d="M-26-42C-36-34-42-22-46-8M-32-34C-42-36-50-32-56-24M-26-40C-28-26-28-14-28-4M26-42C36-34 42-22 46-8M32-34C42-36 50-32 56-24" fill="none" stroke="#7fb6cf" stroke-width="5" stroke-linecap="round"/>`;
const lungs = `${lungArt}${airway}${twigs}`;
const heartOrgan = (s = 1): string =>
	`<g transform="scale(${s})"><path d="M-12-44C-12-62-24-64-26-74M8-46C6-66 18-70 30-66M22-40C30-54 40-54 46-50" fill="none" stroke="#b8433c" stroke-width="13" stroke-linecap="round"/><path d="M-40-20C-42-50-6-54 2-38 14-54 46-46 44-14 42 20 14 44-8 54-28 38-40 10-40-20Z" fill="#d0504a"/><path d="M2-36C-6-10 0 18-8 50" fill="none" stroke="#9c302c" stroke-width="5"/><path d="M-28-22C-30-34-20-42-12-40" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>`;
const heart = at(6, -14, heartOrgan(0.46));
const vessels = `<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M4-34C2-66 2-120-8-150M10 10C12 60 12 90 14 120L40 188M4-40C40-80 86-84 100-20L116 130" stroke="#d0504a"/><path d="M-4-34C-6-66-10-110-18-140M-2 10C-6 60-6 90-14 120L-40 188M-4-40C-40-80-86-84-100-20L-116 130" stroke="#5b7fc4"/></g>${heart}`;
const gullet = '<path d="M0-140V20" stroke="#d98a6a" stroke-width="9" stroke-linecap="round"/><path d="M-12-142Q0-132 12-142" stroke="#b8433c" stroke-width="6" fill="none" stroke-linecap="round"/>';
const stomach = '<path d="M-4 16C2 8 8 14 14 20 26 4 56 14 54 40 52 66 18 72-8 60-14 54-10 46-4 48 10 50 12 40 4 32-2 28-6 24-4 16Z" fill="#e79a7c" stroke="#b8603e" stroke-width="3"/>';
const smallGut = '<path d="M-22 84H20Q30 84 30 92T20 100H-20Q-30 100-30 108T-20 116H20Q28 116 28 124T18 131H-14" fill="none" stroke="#b8603e" stroke-width="14" stroke-linecap="round"/><path d="M-22 84H20Q30 84 30 92T20 100H-20Q-30 100-30 108T-20 116H20Q28 116 28 124T18 131H-14" fill="none" stroke="#f0b295" stroke-width="9" stroke-linecap="round"/>';
const largeGut = '<path d="M-44 132V84Q-44 70-30 70H32Q48 70 48 84V130Q48 146 28 146 6 146 4 166" fill="none" stroke="#8f5a43" stroke-width="18" stroke-linecap="round"/><path d="M-44 132V84Q-44 70-30 70H32Q48 70 48 84V130Q48 146 28 146 6 146 4 166" fill="none" stroke="#c98a6c" stroke-width="12" stroke-linecap="round" stroke-dasharray="11 5"/>';
const gut = `${gullet}${largeGut}${smallGut}${stomach}`;
/** In the order of the control: breathing, blood, digestion, nerves. */
const SYSTEM_ART = [lungs, `<g class="blood">${vessels}</g>`, gut, nerves];
const organs = `${brain}${lungArt}${airway}${heart}${gut}`;
const halo = (id: string, art: string): string =>
	when(id, `<g fill="none" stroke="#f0912c" stroke-width="7">${art}</g>`);
const point = (look: string, x: number, y: number, name: string, tx: number, ty: number): string =>
	when(look, `<path d="M${x} ${y}L${tx} ${ty}" stroke="${INK}" stroke-width="4"/>${label(x, y, name, "#fffdf6", INK, 38)}`);
export const torso: Picture = {
	label:
		"Durchsichtiger Oberkörper von vorn mit Gehirn, Lunge, Herz, Magen und Darm",
	art: `${room}${at(400, 224, `${skin}${when("0", organs)}${when("a0 a1 a2 a3", `<g opacity=".16">${organs}</g>`)}${SYSTEM_ART.map((art, i) => when(`a${i}`, art)).join("")}
	${halo("hirn", '<ellipse cy="-186" rx="38" ry="32"/>')}${halo("lunge", '<ellipse cy="-28" rx="84" ry="58"/>')}${halo("herz", '<circle cx="8" cy="-12" r="32"/>')}${halo("magen", '<ellipse cx="24" cy="38" rx="40" ry="34"/>')}${halo("darm", '<rect x="-60" y="58" width="122" height="98" rx="24"/>')}`)}
	${point("hirn", 640, 40, "Gehirn", 436, 40)}${point("lunge", 150, 170, "Lunge", 332, 190)}${point("herz", 660, 150, "Herz", 440, 208)}${point("magen", 660, 232, "Magen", 462, 262)}${point("darm", 660, 330, "Darm", 462, 330)}
	${["Atmung", "Blutkreislauf", "Verdauung", "Nerven"].map((name, i) => when(`a${i}`, label(650, 60, name, "#fffdf6", [BLUE, RED, BROWN, "#7a5200"][i], 42))).join("")}`,
};

/* ---------- the way of an apple ---------- */
const apple = `<circle cx="-6" r="13" fill="#d2423a"/><circle cx="7" r="13" fill="#d2423a"/><path d="M0-10Q2-20 8-22" stroke="#6b4a2a" stroke-width="4" fill="none"/><path d="M4-16q10-8 16 0-8 8-16 0Z" fill="#5fa84e"/>`;
const crumbs = (colour: string): string =>
	`<g fill="${colour}"><circle cx="-10" cy="-3" r="6"/><circle cx="3" cy="-8" r="5"/><circle cx="8" cy="5" r="6"/><circle cx="-4" cy="7" r="5"/></g>`;
const dotted = (colour: string, places: number[][], r = 10): string =>
	`<g fill="${colour}">${places.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
/** What the lens shows at each station; the origin is its middle. */
const STATIONS = [
	at(0, 10, apple, 4.4),
	`<rect x="-150" y="-150" width="300" height="300" fill="#b8433c"/><g fill="#fffdf6" stroke="#d9d2c0" stroke-width="4">${[-90, -45, 0, 45, 90].map((x) => `<path d="M${x - 20}-104h40v52q-20 22-40 0ZM${x - 20} 108h40v-46q-20-22-40 0Z"/>`).join("")}</g><path d="M-110 66C-60 18 60 18 110 66V150H-110Z" fill="#e88a90" opacity=".85"/>${dotted("#d2423a", [[-40, 4], [-8, -14], [26, 6], [52, -12], [-66, -14]], 14)}${dotted("#a9d8ea", [[-24, -30], [40, -34], [70, 10], [-86, 14]], 7)}`,
	`<path d="M-52-150C-64-90-24-70-30-40-70-10-70 30-32 56-24 90-50 110-46 150H46C50 110 24 90 32 56 70 30 70-10 30-40 24-70 64-90 52-150Z" fill="#f3b69c" stroke="#b8603e" stroke-width="9"/><ellipse cy="8" rx="34" ry="36" fill="#d2423a"/>${arrow(-104, -52, -44, -44, "#b8603e", 9)}${arrow(104, -52, 44, -44, "#b8603e", 9)}${arrow(0, 62, 0, 110, RED, 10)}`,
	`<path d="M-30-150C-20-90-10-70 20-74 70-90 120-60 112 0 104 80 20 116-50 92-108 70-100 20-70 10-40 0-60-60-70-150Z" fill="#f3b69c" stroke="#b8603e" stroke-width="9"/><path d="M-78 34C-40 20 60 18 100 26 86 82 10 102-46 82-82 66-88 50-78 34Z" fill="#e79a4c"/>${dotted("#d2423a", [[-30, 50], [14, 44], [54, 56], [-6, 72]], 9)}${dotted("#fff27a", [[10, -30], [46, -16], [70, -40], [30, 4]], 8)}`,
	`<rect x="-150" y="-150" width="300" height="300" fill="#fdeee2"/><path d="M-150 30H-116V-40q16-24 32 0V30h16V-40q16-24 32 0V30h16V-40q16-24 32 0V30h16V-40q16-24 32 0V30h16V-40q16-24 32 0V30H150V74H-150Z" fill="#f0a98c" stroke="#b8603e" stroke-width="5"/><rect x="-150" y="80" width="300" height="34" fill="#c23b33"/>${dotted("#f2b632", [[-126, -80], [-60, -70], [-10, -92], [44, -70], [100, -86], [-28, -6], [68, 0], [-100, 96], [-20, 98], [70, 96]], 9)}${arrow(-60, 44, -60, 88, "#a06a00", 8)}${arrow(28, 44, 28, 88, "#a06a00", 8)}`,
	`<path d="M-150-62Q-120-84-90-62T-30-62T30-62T90-62T150-62V62Q120 84 90 62T30 62T-30 62T-90 62T-150 62Z" fill="#dba185" stroke="#8f5a43" stroke-width="9"/><path d="M-100-10Q-40-36 20-12T110-4V26Q40 44-20 28T-100 26Z" fill="#8a5a33"/><g fill="#3f8fd0">${[[-60, 86], [0, 92], [60, 86]].map(([x, y]) => `<path d="M${x} ${y - 14}c-9 13-10 22 0 26 10-4 9-13 0-26Z"/>`).join("")}</g>${arrow(-60, 40, -60, 72, "#2f6fae", 8)}${arrow(0, 40, 0, 76, "#2f6fae", 8)}${arrow(60, 40, 60, 72, "#2f6fae", 8)}`,
	`<path d="M-50-150V40Q-50 84-22 110H22Q50 84 50 40V-150Z" fill="#dba185" stroke="#8f5a43" stroke-width="9"/><ellipse cy="10" rx="30" ry="52" fill="#7a4b28"/>${arrow(0, 74, 0, 132, BROWN, 10)}`,
];
const PLACES = ["Apfel", "Mund", "Speiseröhre", "Magen", "Dünndarm", "Dickdarm", "Enddarm"];
export const foodWay: Picture = {
	label:
		"Links ein durchsichtiger Oberkörper mit Speiseröhre, Magen und Darm, rechts eine Lupe, die zeigt, was an der Stelle passiert",
	art: `${room}${at(210, 224, `${skin}${gut}<path d="M-18-196h10M8-196h10" stroke="#8a5a44" stroke-width="5" stroke-linecap="round"/>`)}
	${move("0:330,96,1.6 1:210,88,1 2:210,150,1 3:236,262,1 4:210,322,1 5:166,300,1 6:214,372,1", `<circle r="25" fill="#fffdf6" opacity=".55"/>${when("0", apple)}${when("1 2", crumbs("#d2423a"))}${when("3", crumbs("#e79a4c"))}${when("4", crumbs("#f2b632"))}${when("5 6", crumbs("#6b4a2a"))}`)}
	<path d="M344 214L462 200" stroke="#33415c" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/>
	<clipPath id="station"><circle cx="600" cy="188" r="134"/></clipPath><circle cx="600" cy="188" r="138" fill="#fffdf6"/><g clip-path="url(#station)">${STATIONS.map((art, i) => when(`${i}`, at(600, 188, art))).join("")}</g><circle cx="600" cy="188" r="138" fill="none" stroke="#33415c" stroke-width="9"/>
	${PLACES.map((name, i) => when(`${i}`, label(600, 362, name, "#fffdf6", RED, 42))).join("")}`,
};

/* ---------- skeleton ---------- */
const BONE = 'fill="#fdf6e0" stroke="#a48d58" stroke-width="3"';
const skeleton = `<g ${BONE}><path d="M-26-158C-28-194 28-194 26-158 26-146 20-142 16-138V-124H-16V-138C-20-142-26-146-26-158Z"/><path d="M-10-84C-48-92-54-40-44-14L-8-30ZM10-84C48-92 54-40 44-14L8-30Z" fill="none" stroke-width="6"/><path d="M-8-66C-40-70-48-44-46-34M8-66C40-70 48-44 46-34M-8-48C-34-50-46-28-45-22M8-48C34-50 46-28 45-22" fill="none" stroke-width="6"/><rect x="-6" y="-88" width="12" height="52" rx="5"/><path d="M-8-34h16v9h-16zM-8-23h16v9h-16zM-8-12h16v9h-16zM-8-1h16v9h-16zM-6-122h12v8h-12zM-6-112h12v8h-12zM-6-102h12v8h-12z"/><path d="M-8 10C-44 4-50 34-28 42-18 46-10 36 0 38 10 36 18 46 28 42 50 34 44 4 8 10Z"/></g><g fill="none" stroke="#a48d58" stroke-width="13" stroke-linecap="round"><path d="M-14-90L-54-86M14-90L54-86M-56-82L-66-22M56-82L66-22M-68-14L-74 40M68-14L74 40M-26 42L-28 104M26 42L28 104M-28 114L-28 172M28 114L28 172M-28 178h-14M28 178h14M-76 50l-3 14M76 50l3 14"/></g><g fill="none" stroke="#fdf6e0" stroke-width="7" stroke-linecap="round"><path d="M-14-90L-54-86M14-90L54-86M-56-82L-66-22M56-82L66-22M-68-14L-74 40M68-14L74 40M-26 42L-28 104M26 42L28 104M-28 114L-28 172M28 114L28 172M-28 178h-14M28 178h14M-76 50l-3 14M76 50l3 14"/></g><g fill="#4b3a2c"><ellipse cx="-10" cy="-162" rx="7" ry="8"/><ellipse cx="10" cy="-162" rx="7" ry="8"/><path d="M0-154l4 9h-8Z"/><path d="M-10-134H10" stroke="#4b3a2c" stroke-width="3" stroke-dasharray="3 3"/></g>`;
const disc = (id: string, x: number, y: number, bone: string, name: string, art: string): string =>
	when(id, `<path d="M${x < 400 ? x + 68 : x - 68} ${y}L${bone}" stroke="#33415c" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="68" fill="#fffdf6" stroke="#33415c" stroke-width="7"/>${at(x, y, art)}${label(x, y + 95, name, "#fffdf6", RED, 40)}`, "drop-in");
const cord = `<rect x="-70" y="-84" width="96" height="46" rx="12" ${BONE}/><rect x="-70" y="-23" width="96" height="46" rx="12" ${BONE}/><rect x="-70" y="38" width="96" height="46" rx="12" ${BONE}/><rect x="-66" y="-38" width="88" height="15" rx="7" fill="#4aa3c9"/><rect x="-66" y="23" width="88" height="15" rx="7" fill="#4aa3c9"/><path d="M42-92V92" stroke="#f2b632" stroke-width="19" stroke-linecap="round"/><path d="M42-60h34M42 0h34M42 60h34" stroke="#f2b632" stroke-width="8" stroke-linecap="round"/>`;
export const bones: Picture = {
	label:
		"Ein menschliches Skelett von vorn mit Schädel, Brustkorb, Wirbelsäule, Becken, Armen und Beinen",
	art: `${room}${at(400, 198, skeleton, 1.02)}
	${when("kopf", '<ellipse cx="400" cy="38" rx="40" ry="42" fill="#7a3fb0" opacity=".4"/>')}${when("rumpf", '<path d="M344 88H456L444 184 456 246H344L356 184Z" fill="#c23b33" opacity=".35"/>')}${when("glieder", '<g stroke="#2f6fd0" stroke-width="34" stroke-linecap="round" opacity=".38" fill="none"><path d="M338 118L326 250M462 118L474 250M372 256V376M428 256V376"/></g>')}
	${when("kopf", label(620, 60, "Schädel", "#fffdf6", "#5b2a86", 42))}${when("rumpf", label(630, 170, "Rumpf", "#fffdf6", RED, 42))}${when("glieder", label(620, 300, "Gliedmaßen", "#fffdf6", BLUE, 42))}
	${disc("schaedel", 150, 76, "364 44", "Gehirn", at(0, 224, brain, 1.2))}${disc("rippen", 650, 76, "450 140", "Herz und Lunge", at(0, 24, `${lungArt}${heart}`, 0.76))}${disc("wirbel", 650, 270, "412 196", "Rückenmark", at(6, 0, cord, 0.6))}
	${when("becken", `<path d="M352 226L262 236" stroke="${INK}" stroke-width="4"/>${label(190, 240, "Becken", "#fffdf6", BROWN, 40)}`)}${when("bein", `<path d="M364 276L286 312" stroke="${INK}" stroke-width="4"/>${label(170, 324, "Oberschenkel", "#fffdf6", BROWN, 40)}`)}`,
};

/* ---------- the spine and its egg test ---------- */
const curve = (t: number): number =>
	t < 0.24
		? -13 * Math.sin((Math.PI * t) / 0.24)
		: t < 0.58
			? 20 * Math.sin((Math.PI * (t - 0.24)) / 0.34)
			: t < 0.86
				? -17 * Math.sin((Math.PI * (t - 0.58)) / 0.28)
				: 17 * Math.sin((Math.PI * (t - 0.86)) / 0.2);
const spine = (() => {
	const count = 17;
	let art = "";
	for (let i = 0; i < count; i++) {
		const t = (i + 0.5) / count;
		const turn = (Math.atan2(curve(t + 0.02) - curve(t - 0.02), 0.04 * 230) * -180) / Math.PI;
		const w = 20 + t * 13;
		const y = -230 + t * 230;
		art += `<g transform="translate(${curve(t).toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)})"><rect x="${(-w / 2).toFixed(1)}" y="-5" width="${w.toFixed(1)}" height="9" rx="3" ${BONE}/><path d="M${(w / 2).toFixed(1)} 0l12 5" stroke="#a48d58" stroke-width="5" stroke-linecap="round"/><rect x="${(-w / 2 + 1).toFixed(1)}" y="4.5" width="${(w - 2).toFixed(1)}" height="5" rx="2.5" fill="#4aa3c9"/></g>`;
	}
	return art;
})();
const egg = '<path d="M0-70C24-70 36-40 36-24A36 26 0 0 1-36-24C-36-40-24-70 0-70Z" fill="#fff3dc" stroke="#cfa968" stroke-width="4"/><circle cx="-11" cy="-34" r="4" fill="#2a2024"/><circle cx="11" cy="-34" r="4" fill="#2a2024"/>';
const crack = '<path d="M-34-34L-18-44-8-30 6-46 18-32 34-42" fill="none" stroke="#8a5a2a" stroke-width="5" stroke-linejoin="round"/>';
const broken = '<path d="M-52-6C-60-34-44-40-34-34L-22-18-8-30 6-14 20-28 34-16C46-34 60-20 52-2 30 12-30 12-52-6Z" fill="#fff3dc" stroke="#cfa968" stroke-width="4"/><ellipse cy="2" rx="56" ry="12" fill="#fff" opacity=".9"/><circle cx="4" cy="-3" r="15" fill="#f5b52a"/>';
const hop = (x: number, high: number): string =>
	`${arrow(x, 356 - high, x, 352, RED, 10)}<path d="M${x - 30} 368h60" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>`;
export const eggTest: Picture = {
	label:
		"Modellversuch: links ein gerader Holzstab, rechts eine doppelt geschwungene Feder wie die Wirbelsäule, auf beiden steht oben ein Ei",
	art: `${room}<rect y="366" width="800" height="34" fill="#c8b08e"/>
	${when("m1", '<rect x="430" y="20" width="250" height="342" rx="26" fill="#fffdf6" opacity=".7"/>')}${when("m0", '<rect x="110" y="20" width="250" height="342" rx="26" fill="#fffdf6" opacity=".7"/>')}
	${move("m1+h1:560,362,0.95 m0:560,362 m1:560,362", spine)}<rect x="226" y="132" width="18" height="230" rx="4" fill="#d3a066" stroke="#9c6b35" stroke-width="4"/>
	${when("!m0 h0", at(235, 136, egg))}${when("m0+h0", at(235, 136, crack))}${when("m0+h1", at(235, 136, broken))}${at(560, 136, egg)}
	${when("m0+h0", hop(150, 50))}${when("m0+h1", hop(150, 160))}${when("m1+h0", hop(470, 50))}${when("m1+h1", hop(470, 160))}
	${when("m0+h1", '<path d="M176 110l-24-14M294 110l24-14M180 150h-28M290 150h28" stroke="#d2423a" stroke-width="9" stroke-linecap="round"/>')}${when("m1", '<path d="M618 190q14 24 0 48t0 48" fill="none" stroke="#2f9a4c" stroke-width="8" stroke-linecap="round"/>')}
	${when("m1", at(640, 92, `<circle r="38" fill="#fffdf6"/>${tick("#2f9a4c", 1.3)}`), "drop-in")}${when("m0", at(340, 92, `<circle r="38" fill="#fffdf6"/>${cross("#d2423a", 1.3)}`), "drop-in")}`,
};
/** Look 0: standing at ease; 1: a jump presses the discs together. */
export const discs: Picture = {
	label:
		"Drei Wirbel von der Seite, dazwischen blaue Bandscheiben, dahinter im Wirbelkanal das gelbe Rückenmark",
	art: `${room}${at(330, 200, cord, 1.9)}
	${label(120, 200, "Wirbel", "#fffdf6", BROWN, 42)}<path d="M140 118L214 144" stroke="${INK}" stroke-width="4"/>${label(150, 92, "Bandscheibe", "#fffdf6", BLUE, 42)}${label(630, 150, "Rückenmark", "#fffdf6", BROWN, 42)}<path d="M512 150H434" stroke="${INK}" stroke-width="4"/>`,
};

/* ---------- joints ---------- */
const BONY = 'fill="#fbf3dc" stroke="#cbb787" stroke-width="5"';
export const joints: Picture = {
	label:
		"Drei Gelenke als Modell: Beim Kugelgelenk sitzt eine Kugel in einer Pfanne, das Scharniergelenk klappt wie eine Tür, beim Sattelgelenk liegen zwei Sättel aufeinander",
	art: `<rect width="800" height="400" fill="#f9e6dc"/><path d="M266 0V400M534 0V400" stroke="#fff" stroke-width="12"/>
	<path d="M50 60H216V128A62 62 0 0 1 76 128L50 120Z" ${BONY}/><circle cx="146" cy="150" r="52" ${BONY}/><path d="M124 196H168L160 290H132Z" ${BONY}/>${arrow(176, 262, 226, 244, BLUE, 9)}${arrow(116, 262, 66, 244, BLUE, 9)}<path d="M92 292a56 16 0 0 0 108 0" fill="none" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/>
	<path d="M368 40H432V134H368Z" ${BONY}/><rect x="340" y="130" width="120" height="54" rx="27" ${BONY}/><circle cx="400" cy="157" r="12" fill="#cbb787"/><path d="M372 180H428V290H372Z" ${BONY}/><path d="M446 262Q500 240 504 180" fill="none" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/>${arrow(502, 196, 504, 174, BLUE, 9)}
	<path d="M612 44H724V120C700 162 636 162 612 120Z" ${BONY}/><path d="M596 144C620 190 716 190 740 144V196L700 290H636L596 196Z" ${BONY}/>${arrow(640, 306, 594, 306, BLUE, 9)}${arrow(696, 306, 742, 306, BLUE, 9)}${arrow(762, 220, 762, 262, BLUE, 9)}${arrow(762, 220, 762, 178, BLUE, 9)}
	${label(133, 358, "Kugel", "#fffdf6", BROWN, 40)}${label(400, 358, "Scharnier", "#fffdf6", BROWN, 40)}${label(667, 358, "Sattel", "#fffdf6", BROWN, 40)}`,
};
const pointer = (d: string): string =>
	`<path d="${d}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
export const joint: Picture = {
	label:
		"Aufgeschnittenes Gelenk: Der runde Gelenkkopf sitzt in der Gelenkpfanne, dazwischen liegen Knorpel und Gelenkschmiere, außen die Gelenkkapsel",
	art: `<rect width="800" height="400" fill="#f9e6dc"/>
	<path d="M362 0H438C436 50 446 84 462 116A84 84 0 1 1 338 116C354 84 364 50 362 0Z" fill="#fbf3dc" stroke="#cbb787" stroke-width="5"/>
	<path d="M306 218A104 104 0 0 0 494 218L508 250C494 300 448 322 446 400H354C352 322 306 300 292 250Z" fill="#fbf3dc" stroke="#cbb787" stroke-width="5"/>
	<path d="M481 195A84 84 0 0 1 319 195" fill="none" stroke="#6bb3d6" stroke-width="13" stroke-linecap="round"/>
	<path d="M490 222A104 104 0 0 1 310 222" fill="none" stroke="#6bb3d6" stroke-width="13" stroke-linecap="round"/>
	<path d="M485 208A94 94 0 0 1 315 208" fill="none" stroke="#f7d774" stroke-width="7" stroke-linecap="round"/>
	<path d="M356 74C286 110 262 200 296 268M444 74C514 110 538 200 504 268" fill="none" stroke="#c4604c" stroke-width="10" stroke-linecap="round"/>
	${pointer("M262 72L372 150M250 330L340 282M572 74L518 136M560 208L478 218M556 330L436 258")}
	${label(148, 70, "Gelenkkopf", "#fffdf6", BROWN, 40)}${label(166, 332, "Gelenkpfanne", "#fffdf6", BROWN, 40)}${label(660, 70, "Kapsel", "#fffdf6", RED, 40)}${label(666, 206, "Knorpel", "#fffdf6", "#1f5f86", 40)}${label(652, 334, "Schmiere", "#fffdf6", BROWN, 40)}`,
};

/* ---------- bending and stretching ---------- */
/** Angles of the elbow, from stretched to bent. */
export const ANGLES = [160, 140, 120, 100, 80, 60, 40] as const;
export const pullAt = (angle: number): Pull =>
	angle <= 100 ? "biceps" : angle >= 150 ? "triceps" : "none";
const ARM_LOOKS = ANGLES.map((angle, i): [string, number] => [`a${i}`, angle]);
const armWords = (looks: string, front: string, back: string): string =>
	when(
		looks,
		`${label(610, 60, `Bizeps ${front}`, "#fffdf6", front === "zieht" ? RED : BROWN, 40)}${label(610, 128, `Trizeps ${back}`, "#fffdf6", back === "zieht" ? RED : BROWN, 40)}`,
	);
export const armPull: Picture = {
	label:
		"Durchsichtiger Arm mit Oberarmknochen, Ellbogengelenk und Unterarm; vorn liegt der Bizeps, hinten der Trizeps",
	art: `${room}${at(250, 262, `${upperSkin()}${forearm(ARM_LOOKS.map(([look, angle]) => [look, angle - 90]), `${lowerSkin()}${hand()}${forearmBones}`)}${upperBone}${ARM_LOOKS.map(([look, angle]) => when(look, muscles(angle - 90, pullAt(angle)))).join("")}<circle r="15" fill="none" stroke="#4aa3c9" stroke-width="6"/>`, 1.02)}
	${armWords("a0", "locker", "zieht")}${armWords("a1 a2", "locker", "locker")}${armWords("a3 a4 a5 a6", "zieht", "locker")}`,
};

/* ---------- a healthy back ---------- */
const limb = (d: string, colour: string, w: number): string =>
	`<path d="${d}" fill="none" stroke="${colour}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const profile = (x: number, y: number, hair: string, face = "#f2c4a0"): string =>
	at(x, y, `<circle r="25" fill="${face}"/><path d="M-24-4C-26-34 24-38 26-4 14-10 8-18 2-18-8-18-16-10-24-4Z" fill="${hair}"/><path d="M-26 4l-6 5 7 4" fill="${face}"/><circle cx="-13" cy="1" r="3" fill="#2a2430"/>`);
const crate = `<rect x="-38" y="-46" width="76" height="46" rx="5" fill="#e0912c"/><path d="M-38-26H38M-14-46V0M14-46V0" stroke="#a8641a" stroke-width="5"/><g fill="#5f9a45"><rect x="-32" y="-64" width="12" height="20" rx="3"/><rect x="-6" y="-64" width="12" height="20" rx="3"/><rect x="20" y="-64" width="12" height="20" rx="3"/></g>`;
const lifting = `${when("h0", `${limb("M176 224V292L178 354H160", "#3f5a88", 27)}${limb("M178 220Q168 150 104 178", "#4b9a8a", 42)}${limb("M102 184L78 286", "#3f877a", 20)}${profile(76, 160, "#e0b050")}${at(76, 356, crate)}`)}${when("h1", `${limb("M176 288L116 284 132 354H114", "#3f5a88", 27)}${limb("M176 280L148 190", "#4b9a8a", 42)}${limb("M146 200L118 250 88 262", "#3f877a", 20)}${profile(132, 134, "#e0b050")}${at(76, 298, crate)}`)}`;
const satchel = `<rect x="-36" y="-44" width="72" height="88" rx="14" fill="#d94f70"/><rect x="-26" y="4" width="52" height="32" rx="7" fill="#b8375a"/><path d="M-36-14H36" stroke="#b8375a" stroke-width="6"/>`;
const backView = `${limb("M-15 60V148M15 60V148", "#3f5a88", 25)}<path d="M-28 152h22M6 152h22" stroke="#f7f2e6" stroke-width="13" stroke-linecap="round"/>${limb("M-46-28L-58 46M46-28L58 46", "#e0a53a", 19)}<path d="M-50-30C-46-50 46-50 50-30L36 72H-36Z" fill="#f2b84b"/><circle cy="-74" r="29" fill="#c9692f"/><path d="M-20-66C-26-20 26-20 20-66Z" fill="#c9692f"/>`;
const carrying = `${when("t0", at(400, 206, `<g transform="rotate(9)">${backView}</g>${at(52, 14, satchel, 1, 12)}<path d="M30-46Q58-52 66-28" stroke="#8f2a48" stroke-width="10" fill="none" stroke-linecap="round"/>`))}${when("t1", at(400, 206, `${backView}${at(0, 10, satchel)}<path d="M-26-34L-32-46M26-34L32-46" stroke="#8f2a48" stroke-width="10" stroke-linecap="round"/>`))}`;
const chair = '<path d="M668 300H740V356M676 300V356M740 300V206" fill="none" stroke="#8a5a33" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>';
const sitting = `<path d="M556 262H642M578 262V356" stroke="#8a5a33" stroke-width="11" stroke-linecap="round"/>${chair}${limb("M706 288H652V350H634", "#46505f", 25)}
	${when("s0", `${limb("M708 280Q712 206 662 196", "#8a6fc0", 40)}${limb("M664 206L650 250 622 240", "#674d9b", 17)}<rect x="598" y="210" width="20" height="38" rx="4" fill="#1c1820" transform="rotate(-16 608 229)"/>${at(634, 176, `<g transform="rotate(-26)">${profile(0, 0, "#2c211f", "#dba67c")}</g>`)}`)}
	${when("s1", `${limb("M710 280L706 190", "#8a6fc0", 40)}${limb("M704 200L684 246 636 250", "#674d9b", 17)}<path d="M580 256L604 246 640 254" fill="none" stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"/>${profile(700, 142, "#2c211f", "#dba67c")}`)}`;
const verdict = (id: string, x: number): string =>
	`${when(`${id}0`, at(x, 44, cross("#d2423a", 1.5)))}${when(`${id}1`, at(x, 44, tick("#2f9a4c", 1.5)), "drop-in")}`;
export const healthy: Picture = {
	label:
		"Drei Szenen: Jonas hebt eine Getränkekiste, Mila trägt den Ranzen, Jana sitzt am Tisch",
	art: `<rect width="800" height="400" fill="#fbeee6"/><path d="M264 0V400M536 0V400" stroke="#fff" stroke-width="10"/><rect y="354" width="800" height="46" fill="#d9bfa2"/>${lifting}${carrying}${sitting}${verdict("h", 226)}${verdict("t", 494)}${verdict("s", 760)}`,
};
const bottle = '<path d="M-13-76V-92H13V-76L20-60V0H-20V-60Z" fill="#8fd0e8" stroke="#3f8fb0" stroke-width="4"/><rect x="-12" y="-100" width="24" height="11" fill="#2f6db5"/>';
const books = (n: number): string =>
	Array.from({ length: n }, (_, i) => `<rect x="${i * 25}" y="${-96 + (i % 3) * 9}" width="22" height="${96 - (i % 3) * 9}" fill="${["#c23b33", "#2f6db5", "#3f9f45", "#e0a53a", "#7a3fb0", "#5b6472", "#d2527e", "#2f8f8b"][i]}"/>`).join("");
/** The satchel in kilograms for books b and bottles f. */
export const WEIGHTS = [[8.1, 7.3], [5.2, 4.4]];
export const satchelScale: Picture = {
	label:
		"Milas Schulranzen steht offen auf einer Waage; hinten ragen Bücher heraus, an der Seite stecken Trinkflaschen",
	art: `${room}<rect y="352" width="800" height="48" fill="#c8b08e"/>${at(170, 218, `${when("k0", `<g transform="rotate(9)">${backView}</g>${at(52, 14, satchel, 1, 12)}<path d="M30-46Q58-52 66-28" stroke="#8f2a48" stroke-width="10" fill="none" stroke-linecap="round"/>`)}${when("k1", `${backView}${at(0, 10, satchel)}<path d="M-26-34L-32-46M26-34L32-46" stroke="#8f2a48" stroke-width="10" stroke-linecap="round"/>`)}`, 0.96)}
	<rect x="400" y="334" width="300" height="24" rx="8" fill="#5b6472"/>
	${when("b0", at(448, 214, books(8)))}${when("b1", at(490, 214, books(4)))}${when("f0", at(672, 334, bottle))}${when("f0 f1", at(424, 334, bottle))}
	<path d="M452 192H644V314Q644 334 624 334H472Q452 334 452 314Z" fill="#d94f70"/><rect x="484" y="262" width="128" height="58" rx="12" fill="#b8375a"/><path d="M452 220H644" stroke="#b8375a" stroke-width="9"/>
	${WEIGHTS.map((row, b) => row.map((kg, f) => when(`b${b}+f${f}`, label(560, 52, `${kg.toFixed(1).replace(".", ",")} kg`, kg > 6 ? "#ffd9d2" : "#d9f0dc", kg > 6 ? RED : GREEN, 50))).join("")).join("")}`,
};
