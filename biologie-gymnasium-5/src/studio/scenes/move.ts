// Active movement: the skeleton, the spine, four kinds of joints, the arm with
// its two muscles and how to keep all of it healthy.
import { forearm, forearmBones, hand, lowerSkin, muscles, type Pull, upperBone, upperSkin } from "./arm";
import { figure } from "../people";
import { BLUE, BROWN, INK, label, RED } from "./ink";
import { at, move, type Picture, when } from "./picture";
import { arrow, cross, tick } from "./props";
import { brain, lungArt, heart, room } from "./torso";

const BONE = 'fill="#fdf6e0" stroke="#a48d58" stroke-width="3"';
const skeleton = `<g ${BONE}><path d="M-26-158C-28-194 28-194 26-158 26-146 20-142 16-138V-124H-16V-138C-20-142-26-146-26-158Z"/><path d="M-10-84C-48-92-54-40-44-14L-8-30ZM10-84C48-92 54-40 44-14L8-30Z" fill="none" stroke-width="6"/><path d="M-8-66C-40-70-48-44-46-34M8-66C40-70 48-44 46-34M-8-48C-34-50-46-28-45-22M8-48C34-50 46-28 45-22" fill="none" stroke-width="6"/><rect x="-6" y="-88" width="12" height="52" rx="5"/><path d="M-8-34h16v9h-16zM-8-23h16v9h-16zM-8-12h16v9h-16zM-8-1h16v9h-16zM-6-122h12v8h-12zM-6-112h12v8h-12zM-6-102h12v8h-12z"/><path d="M-8 10C-44 4-50 34-28 42-18 46-10 36 0 38 10 36 18 46 28 42 50 34 44 4 8 10Z"/></g><g fill="none" stroke="#a48d58" stroke-width="13" stroke-linecap="round"><path d="M-14-90L-54-86M14-90L54-86M-56-82L-66-22M56-82L66-22M-68-14L-74 40M68-14L74 40M-26 42L-28 104M26 42L28 104M-28 114L-28 172M28 114L28 172M-28 178h-14M28 178h14M-76 50l-3 14M76 50l3 14"/></g><g fill="none" stroke="#fdf6e0" stroke-width="7" stroke-linecap="round"><path d="M-14-90L-54-86M14-90L54-86M-56-82L-66-22M56-82L66-22M-68-14L-74 40M68-14L74 40M-26 42L-28 104M26 42L28 104M-28 114L-28 172M28 114L28 172M-28 178h-14M28 178h14M-76 50l-3 14M76 50l3 14"/></g><g fill="#4b3a2c"><ellipse cx="-10" cy="-162" rx="7" ry="8"/><ellipse cx="10" cy="-162" rx="7" ry="8"/><path d="M0-154l4 9h-8Z"/><path d="M-10-134H10" stroke="#4b3a2c" stroke-width="3" stroke-dasharray="3 3"/></g>`;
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
/* ---------- 1 the skeleton ---------- */
const disc = (id: string, x: number, y: number, bone: string, name: string, art: string): string =>
	when(id, `<path d="M${x < 400 ? x + 68 : x - 68} ${y}L${bone}" stroke="#33415c" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="68" fill="#fffdf6" stroke="#33415c" stroke-width="7"/>${at(x, y, art)}${label(x, y + 95, name, "#fffdf6", RED, 40)}`, "drop-in");
const vertebrae = `<rect x="-52" y="-84" width="104" height="46" rx="12" ${BONE}/><rect x="-52" y="-23" width="104" height="46" rx="12" ${BONE}/><rect x="-52" y="38" width="104" height="46" rx="12" ${BONE}/><rect x="-48" y="-38" width="96" height="15" rx="7" fill="#4aa3c9"/><rect x="-48" y="23" width="96" height="15" rx="7" fill="#4aa3c9"/>`;
export const bones: Picture = {
	label:
		"Ein menschliches Skelett von vorn mit Schädel, Brustkorb, Wirbelsäule, Becken, Armen und Beinen",
	art: `${room}${at(400, 198, skeleton, 1.02)}
	${disc("schaedel", 150, 76, "364 44", "Gehirn", at(0, 224, brain, 1.2))}${disc("rippen", 650, 76, "450 140", "Herz und Lunge", at(0, 24, `${lungArt}${heart}`, 0.76))}${disc("wirbel", 650, 270, "412 196", "Bandscheiben", at(0, 0, vertebrae, 0.6))}
	${when("becken", `<path d="M352 226L262 236" stroke="${INK}" stroke-width="4"/>${label(180, 232, "Becken", "#fffdf6", BROWN, 40)}`)}${when("bein", `<path d="M364 300L286 326" stroke="${INK}" stroke-width="4"/>${label(170, 334, "Beinknochen", "#fffdf6", BROWN, 40)}`)}`,
};
export const discs: Picture = {
	label: "Drei Wirbelkörper von der Seite, dazwischen liegen blaue, elastische Bandscheiben",
	art: `${room}${at(300, 200, vertebrae, 1.95)}<path d="M404 142L520 120M404 262L520 280" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${label(620, 110, "Bandscheibe", "#fffdf6", BLUE, 42)}${label(620, 290, "Bandscheibe", "#fffdf6", BLUE, 42)}${label(120, 90, "Wirbel", "#fffdf6", BROWN, 42)}`,
};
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

/* ---------- 2 four kinds of joints ---------- */
const BONY = 'fill="#fbf3dc" stroke="#cbb787" stroke-width="5"';
const bend = (d: string): string => `<path d="${d}" fill="none" stroke="${BLUE}" stroke-width="10" stroke-linecap="round"/>`;
/** Each model stands around the origin, about 300 high. */
const MODELS = [
	`<path d="M-90-150H76V-82A62 62 0 0 1-64-82L-90-90Z" ${BONY}/><circle cx="6" cy="-60" r="52" ${BONY}/><path d="M-16-14H28L20 110H-8Z" ${BONY}/>${arrow(36, 66, 96, 44, BLUE, 10)}${arrow(-24, 66, -84, 44, BLUE, 10)}${bend("M-52 112a58 17 0 0 0 116 0")}`,
	`<path d="M-32-150H32V-56H-32Z" ${BONY}/><rect x="-60" y="-60" width="120" height="54" rx="27" ${BONY}/><circle cy="-33" r="12" fill="#cbb787"/><path d="M-28-10H28V130H-28Z" ${BONY}/>${bend("M46 92Q104 64 108-6")}${arrow(107, 10, 109, -14, BLUE, 10)}`,
	`<path d="M-56-150H56V-74C32-32-32-32-56-74Z" ${BONY}/><path d="M-72-50C-48-4 48-4 72-50V2L32 110H-32L-72 2Z" ${BONY}/>${arrow(-30, 130, -84, 130, BLUE, 10)}${arrow(30, 130, 84, 130, BLUE, 10)}${arrow(102, 0, 102, 50, BLUE, 10)}${arrow(102, 0, 102, -50, BLUE, 10)}`,
	`<path d="M-24-150H24V60H-24Z" ${BONY}/><ellipse cy="-150" rx="24" ry="9" ${BONY}/><path d="M-96-58C-96-86-40-90-40-58V-34H40V-58C40-90 96-86 96-58V-10C96 20-96 20-96-10Z" ${BONY}/><path d="M-70 60H70V130H-70Z" ${BONY}/>${bend("M-70-112a72 22 0 0 0 140 0")}${arrow(66, -106, 76, -124, BLUE, 10)}`,
];
const TYPES = ["Kugelgelenk", "Scharniergelenk", "Sattelgelenk", "Drehgelenk"];
const openHand = `<path d="M-70 150L-52 40C-60 0-56-30-50-60L-44-128M-20-60L-16-150M14-60L20-140M44-46L56-112" fill="none" stroke="#b87c50" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path d="M-66 150V20C-66-50 58-50 58 10L46 150Z" fill="#b87c50"/>`;
const thumbUp = '<path d="M44 70Q96 40 92-14" fill="none" stroke="#b87c50" stroke-width="31" stroke-linecap="round"/>';
const mark = (x: number, y: number): string => `<circle cx="${x}" cy="${y}" r="25" fill="none" stroke="#f0912c" stroke-width="8"/>`;
export const joints: Picture = {
	label: "Links Malik, rechts groß das Modell eines Gelenks aus zwei Knochen",
	art: `<rect width="800" height="400" fill="#f9e6dc"/><rect x="424" y="16" width="362" height="368" rx="22" fill="#fffaf4" stroke="#e3cbb8" stroke-width="5"/>
	${when("0", at(210, 392, figure("malik", {}), 2))}
	${when("1", `${at(210, 392, figure("malik", { right: [66, -136, 76, -174] }), 2)}${mark(256, 160)}${bend("M262 62a92 92 0 0 1 124 100")}${arrow(384, 146, 386, 172, BLUE, 10)}`)}
	${when("2", `${at(210, 392, figure("malik", { right: [56, -84, 72, -122] }), 2)}${mark(304, 212)}${bend("M368 230Q394 200 380 160")}${arrow(384, 172, 378, 148, BLUE, 10)}`)}
	${when("3", `${at(200, 216, `${openHand}${thumbUp}`, 1.15)}${mark(252, 300)}${bend("M320 160Q300 110 256 104")}${arrow(272, 106, 248, 102, BLUE, 10)}`)}
	${when("4", `${at(210, 392, figure("malik", { glance: 7 }), 2)}${mark(210, 128)}${bend("M150 34Q210 4 270 34")}${arrow(258, 26, 282, 42, BLUE, 10)}`)}
	${MODELS.map((art, i) => when(String(i + 1), `${at(605, 180, art)}${label(605, 350, TYPES[i], "#fffdf6", BROWN, 42)}`)).join("")}${when("0", at(605, 200, `<circle r="70" fill="#f9e6dc"/><path d="M-22-18C-22-58 32-54 30-16 28 6 0 6 0 28M0 50v2" fill="none" stroke="${BROWN}" stroke-width="15" stroke-linecap="round"/>`))}`,
};
const pointer = (id: string, d: string, word: string): string => when(id, `<path d="${d}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${word}`, "drop-in");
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
	${pointer("kopf", "M262 72L372 150", label(148, 70, "Gelenkkopf", "#fffdf6", BROWN, 40))}${pointer("pfanne", "M250 330L340 282", label(166, 332, "Gelenkpfanne", "#fffdf6", BROWN, 40))}${pointer("kapsel", "M572 74L518 136", label(660, 70, "Kapsel", "#fffdf6", RED, 40))}${pointer("knorpel", "M560 208L478 218", label(666, 206, "Knorpel", "#fffdf6", "#1f5f86", 40))}${pointer("schmiere", "M556 330L436 258", label(652, 334, "Schmiere", "#fffdf6", BROWN, 40))}`,
};

/* ---------- 3 bending and stretching ---------- */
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

/* ---------- 4 lifting, carrying, riding ---------- */
const limb = (d: string, colour: string, w: number): string =>
	`<path d="${d}" fill="none" stroke="${colour}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const profile = (x: number, y: number, hair: string, face = "#f2c4a0"): string =>
	at(x, y, `<circle r="25" fill="${face}"/><path d="M-24-4C-26-34 24-38 26-4 14-10 8-18 2-18-8-18-16-10-24-4Z" fill="${hair}"/><path d="M-26 4l-6 5 7 4" fill="${face}"/><circle cx="-13" cy="1" r="3" fill="#2a2430"/>`);

const crate = `<rect x="-38" y="-46" width="76" height="46" rx="5" fill="#e0912c"/><path d="M-38-26H38M-14-46V0M14-46V0" stroke="#a8641a" stroke-width="5"/><g fill="#5f9a45"><rect x="-32" y="-64" width="12" height="20" rx="3"/><rect x="-6" y="-64" width="12" height="20" rx="3"/><rect x="20" y="-64" width="12" height="20" rx="3"/></g>`;

const lifting = `${when("!heben", `${limb("M176 224V292L178 354H160", "#3f5a88", 27)}${limb("M178 220Q168 150 104 178", "#4b9a8a", 42)}${limb("M102 184L78 286", "#3f877a", 20)}${profile(76, 160, "#6b4326")}${at(76, 356, crate)}`)}${when("heben", `${limb("M176 288L116 284 132 354H114", "#3f5a88", 27)}${limb("M176 280L148 190", "#4b9a8a", 42)}${limb("M146 200L118 250 88 262", "#3f877a", 20)}${profile(132, 134, "#6b4326")}${at(76, 298, crate)}`)}`;

const satchel = `<rect x="-36" y="-44" width="72" height="88" rx="14" fill="#d94f70"/><rect x="-26" y="4" width="52" height="32" rx="7" fill="#b8375a"/><path d="M-36-14H36" stroke="#b8375a" stroke-width="6"/>`;

const backView = `${limb("M-15 60V148M15 60V148", "#3f5a88", 25)}<path d="M-28 152h22M6 152h22" stroke="#f7f2e6" stroke-width="13" stroke-linecap="round"/>${limb("M-46-28L-58 46M46-28L58 46", "#e0a53a", 19)}<path d="M-50-30C-46-50 46-50 50-30L36 72H-36Z" fill="#f2b84b"/><circle cy="-74" r="29" fill="#4a2f22"/><path d="M-20-66C-26-20 26-20 20-66Z" fill="#4a2f22"/>`;

const carrying = `${when("!tragen", at(400, 206, `<g transform="rotate(9)">${backView}</g>${at(52, 14, satchel, 1, 12)}<path d="M30-46Q58-52 66-28" stroke="#8f2a48" stroke-width="10" fill="none" stroke-linecap="round"/>`))}${when("tragen", at(400, 206, `${backView}${at(0, 10, satchel)}<path d="M-26-34L-32-46M26-34L32-46" stroke="#8f2a48" stroke-width="10" stroke-linecap="round"/>`))}`;

const cycle = `<g fill="none" stroke="#2b2f3a" stroke-width="7"><circle cx="-58" cy="0" r="40"/><circle cx="62" cy="0" r="40"/></g><path d="M62 0L16-58-42-56-58 0M-42-56L4 0 16-58M4 0H62" fill="none" stroke="#3f8fd0" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-42-56L-46-78-62-84M4-72H32" stroke="#2b2f3a" stroke-width="8" stroke-linecap="round" fill="none"/>`;

const riding = at(668, 312, `${cycle}${limb("M20-84L-14-54 4 4", "#4a4f63", 22)}${limb("M20-90L-6-148", "#8a5fb0", 38)}${limb("M-6-142L-58-90", "#74489a", 17)}${profile(-18, -192, "#2b211c", "#c98e66")}${when("helm", '<path d="M-48-196C-52-236 10-240 14-196Z" fill="#e4553d"/><path d="M-40-206Q-18-224 6-206" stroke="#fff" stroke-width="5" fill="none"/><path d="M-26-196L-20-168" stroke="#2b2f3a" stroke-width="4"/>', "drop-in")}`);

const sign = (id: string, x: number): string =>
	`${when(`!${id}`, at(x, 44, cross("#d2423a", 1.5)))}${when(id, at(x, 44, tick("#2f9a4c", 1.5)), "drop-in")}`;

export const healthy: Picture = {
	label:
		"Drei Szenen: Ein Kind hebt mit rundem Rücken eine Kiste, eines trägt den Ranzen auf einer Schulter, eines fährt ohne Helm Rad",
	art: `<rect width="800" height="400" fill="#fbeee6"/><path d="M264 0V400M536 0V400" stroke="#fff" stroke-width="10"/><rect y="354" width="800" height="46" fill="#d9bfa2"/>${lifting}${carrying}${riding}${sign("heben", 226)}${sign("tragen", 494)}${sign("helm", 760)}`,
};
export const strong: Picture = {
	label: "Links ein Knochen mit Milch, Käse, Brokkoli und Sonne, rechts ein Muskel mit Ei, Fisch und Linsen",
	art: `<rect width="800" height="400" fill="#fbeee6"/><path d="M400 0V400" stroke="#fff" stroke-width="12"/>
	${at(200, 170, `<path d="M-90-22C-120-50-86-78-70-52L70-52C86-78 120-50 90-22 120 6 86 34 70 8H-70C-86 34-120 6-90-22Z" fill="#fdf6e0" stroke="#a48d58" stroke-width="5"/>`)}${at(600, 160, '<path d="M-140 0C-90-6-70-52 0-52S90-6 140 0C90 6 70 44 0 44S-90 6-140 0Z" fill="#c23b33"/><path d="M-160 0H-126M126 0H160" stroke="#f3ead2" stroke-width="15" stroke-linecap="round"/><path d="M-70-14Q0-44 70-14M-80 6Q0-6 80 6M-64 22Q0 38 64 22" fill="none" stroke="#fff" stroke-width="4" opacity=".4"/>')}
	${at(70, 320, '<path d="M-24-76H24V-14Q24 0 12 0H-12Q-24 0-24-14Z" fill="#fff" stroke="#9cc0cc" stroke-width="5"/>')}${at(168, 320, '<path d="M-44 0V-24L44-46V0Z" fill="#f7c948" stroke="#c9942a" stroke-width="4"/><circle cx="-10" cy="-14" r="6" fill="#d9a52e"/><circle cx="22" cy="-22" r="7" fill="#d9a52e"/>')}${at(262, 320, '<path d="M-8 0V-34H8V0Z" fill="#a9c97a"/><g fill="#3f8a45"><circle cx="-24" cy="-44" r="19"/><circle cx="24" cy="-44" r="19"/><circle cy="-58" r="23"/></g>')}${at(346, 286, '<circle r="36" fill="#ffe08a" opacity=".6"/><circle r="24" fill="#ffc94d"/>')}
	${at(478, 320, '<path d="M0-62C24-62 34-34 34-20A34 24 0 0 1-34-20C-34-34-24-62 0-62Z" fill="#f6dfc0" stroke="#cfa968" stroke-width="4"/>')}${at(594, 300, '<path d="M-50 0C-30-30 22-28 44 0 22 28-30 30-50 0ZM40 0L68-22V22Z" fill="#8fb0c4" stroke="#5d8298" stroke-width="4"/><circle cx="-30" cy="-4" r="4" fill="#2a2430"/>')}${at(720, 320, `<path d="M-46-26H46C44 0 24 6 0 6S-44 0-46-26Z" fill="#6fa3c8"/>${Array.from({ length: 9 }, (_, i) => `<ellipse cx="${-34 + i * 8.5}" cy="${-28 - (i % 3) * 5}" rx="8" ry="6" fill="#a8703a"/>`).join("")}`)}
	${label(200, 60, "Calcium, Vitamin D", "#fffdf6", BROWN, 40)}${label(600, 60, "Eiweiß", "#fffdf6", RED, 40)}`,
};
