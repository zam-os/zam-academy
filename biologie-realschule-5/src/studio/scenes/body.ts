// The body room: a see-through torso, breath and blood, the way of an apple
// and of a nerve signal, skeleton, spine, the arm and a healthy back.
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
import { BROWN, GREEN, INK, label, RED } from "./ink";
import { heartOrgan } from "./life";
import { at, move, type Picture, since, when } from "./picture";
import { arrow, cross, indoor, tick } from "./props";

const room = indoor("#f6e6df", "#c5a79b", "#a98678");

/* ---------- the see-through body; its origin lies in the chest ---------- */
const SKIN = "#edbd9a";
const skin = `<path d="M-84-88C-116-82-122-40-126 20L-138 170H-108L-96 20ZM84-88C116-82 122-40 126 20L138 170H108L96 20Z" fill="${SKIN}" opacity=".8"/><path d="M-18-128V-108C-24-96-60-98-84-88-102-80-100-56-96-30L-80 40C-76 80-86 120-92 190H92C86 120 76 80 80 40L96-30C100-56 102-80 84-88 60-98 24-96 18-108V-128Z" fill="#f6d5bc"/><ellipse cy="-168" rx="41" ry="50" fill="#f6d5bc"/><path d="M-41-170c-9-4-12 16-2 22M41-170c9-4 12 16 2 22" fill="#f6d5bc"/>`;
const bones = `<g fill="none" stroke="#cbb787" stroke-width="7" stroke-linecap="round"><path d="M0-96V150" stroke-width="13" stroke-dasharray="9 5" stroke-linecap="butt"/><path d="M-76-84Q-30-94 0-78 30-94 76-84"/><path d="M-10-70C-60-70-70-40-62-20M10-70C60-70 70-40 62-20M-10-46C-60-46-72-16-64 4M10-46C60-46 72-16 64 4M-10-22C-52-22-68 6-60 24M10-22C52-22 68 6 60 24"/><path d="M-62 116C-70 146-30 160-8 142M62 116C70 146 30 160 8 142M-62 116Q-34 104-10 120M62 116Q34 104 10 120"/><path d="M-94-74L-112 24-120 120M94-74L112 24 120 120" stroke-width="10"/></g>`;
const brain = `<path d="M-28-184C-32-210-8-216 0-208 8-216 32-210 28-184 30-168 12-162 0-168-12-162-30-168-28-184Z" fill="#e7a0b2" stroke="#b9607a" stroke-width="3"/><path d="M0-208V-170M-20-194q8 4 14-2M-22-180q8 6 16 0M20-194q-8 4-14-2M22-180q-8 6-16 0" stroke="#b9607a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const nerves = `${brain}<g fill="none" stroke="#d99a1c" stroke-linecap="round"><path d="M0-166V112" stroke-width="8"/><path d="M0-84C-50-80-92-80-108-10L-122 130M0-84C50-80 92-80 108-10L122 130M0-30C-30-26-50-10-62 10M0-30C30-26 50-10 62 10M0 100C-30 116-46 140-52 184M0 100C30 116 46 140 52 184M0 40C-24 44-40 54-52 70M0 40C24 44 40 54 52 70" stroke-width="4"/></g>`;
const airway = `<path d="M0-150V-60" stroke="#7fb6cf" stroke-width="13" stroke-linecap="round"/><path d="M-6-112H6M-6-102H6M-6-92H6M-6-82H6M-6-72H6" stroke="#fff" stroke-width="3"/><path d="M0-62L-26-42M0-62L26-42" stroke="#7fb6cf" stroke-width="9" stroke-linecap="round"/>`;
const lungArt = `<path d="M-14-60C-34-94-64-70-72-12-74 14-44 14-14 0Z" fill="#ef9fa0" stroke="#c4686c" stroke-width="3"/><path d="M14-60C34-94 64-70 72-12 74 14 50 14 34 4 24-10 14-20 14-32Z" fill="#ef9fa0" stroke="#c4686c" stroke-width="3"/>`;
const twigs = `<path d="M-26-42C-36-34-42-22-46-8M-32-34C-42-36-50-32-56-24M-26-40C-28-26-28-14-28-4M26-42C36-34 42-22 46-8M32-34C42-36 50-32 56-24" fill="none" stroke="#7fb6cf" stroke-width="5" stroke-linecap="round"/>`;
const lungs = `${lungArt}${airway}${twigs}`;
const heart = at(6, -14, heartOrgan(0.46));
const vessels = `<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M4-34C2-66 2-120-8-150M10 10C12 60 12 90 14 120L40 188M4-40C40-80 86-84 100-20L116 130" stroke="#d0504a"/><path d="M-4-34C-6-66-10-110-18-140M-2 10C-6 60-6 90-14 120L-40 188M-4-40C-40-80-86-84-100-20L-116 130" stroke="#5b7fc4"/></g>${heart}`;
const gullet = '<path d="M0-140V20" stroke="#d98a6a" stroke-width="9" stroke-linecap="round"/><path d="M-12-142Q0-132 12-142" stroke="#b8433c" stroke-width="6" fill="none" stroke-linecap="round"/>';
const stomach = '<path d="M-4 16C2 8 8 14 14 20 26 4 56 14 54 40 52 66 18 72-8 60-14 54-10 46-4 48 10 50 12 40 4 32-2 28-6 24-4 16Z" fill="#e79a7c" stroke="#b8603e" stroke-width="3"/>';
const smallGut = '<path d="M-22 84H20Q30 84 30 92T20 100H-20Q-30 100-30 108T-20 116H20Q28 116 28 124T18 131H-14" fill="none" stroke="#b8603e" stroke-width="14" stroke-linecap="round"/><path d="M-22 84H20Q30 84 30 92T20 100H-20Q-30 100-30 108T-20 116H20Q28 116 28 124T18 131H-14" fill="none" stroke="#f0b295" stroke-width="9" stroke-linecap="round"/>';
const largeGut = '<path d="M-44 132V84Q-44 70-30 70H32Q48 70 48 84V130Q48 146 28 146 6 146 4 166" fill="none" stroke="#8f5a43" stroke-width="18" stroke-linecap="round"/><path d="M-44 132V84Q-44 70-30 70H32Q48 70 48 84V130Q48 146 28 146 6 146 4 166" fill="none" stroke="#c98a6c" stroke-width="12" stroke-linecap="round" stroke-dasharray="11 5"/>';
const gut = `${gullet}${largeGut}${smallGut}${stomach}`;
const kidneys = '<path d="M-52 30C-70 28-72 62-52 64-42 62-42 54-46 48-42 42-42 32-52 30ZM52 30C70 28 72 62 52 64 42 62 42 54 46 48 42 42 42 32 52 30Z" fill="#9c4a4a" stroke="#6e2f30" stroke-width="3"/>';
const bladder = '<path d="M-44 52C-34 100-24 130-10 156M44 52C34 100 24 130 10 156" fill="none" stroke="#c9a53a" stroke-width="4"/><path d="M-20 160C-20 146 20 146 20 160 18 180-18 180-20 160Z" fill="#f2cf5b" stroke="#b08a1c" stroke-width="3"/>';
const pelvis = '<ellipse cy="152" rx="46" ry="26" fill="#c79be0" stroke="#7d4fa0" stroke-width="5"/><path d="M-14 152a8 8 0 1 0 .1 0M14 152a8 8 0 1 0 .1 0" fill="#7d4fa0"/>';
/** In the order of the control in the workshop. */
const SYSTEM_ART = [bones, lungs, vessels, gut, nerves, `${kidneys}${bladder}`, pelvis];
const organs = `${brain}${lungArt}${airway}${heart}${kidneys}${gut}${bladder}`;
const halo = (id: string, art: string): string =>
	when(id, `<g fill="none" stroke="#f0912c" stroke-width="7">${art}</g>`);
const point = (look: string, x: number, y: number, name: string, tx: number, ty: number): string =>
	when(look, `<path d="M${x} ${y}L${tx} ${ty}" stroke="${INK}" stroke-width="4"/>${label(x, y, name, "#fffdf6", INK, 38)}`);
export const torso: Picture = {
	label:
		"Durchsichtiger Oberkörper von vorn mit Gehirn, Lunge, Herz, Magen, Darm, Nieren und Harnblase",
	art: `${room}${at(400, 224, `${skin}${when("0", organs)}${when("a0 a1 a2 a3 a4 a5 a6", `<g opacity=".16">${organs}</g>`)}${SYSTEM_ART.map((art, i) => when(`a${i}`, art)).join("")}
	${halo("hirn", '<ellipse cy="-186" rx="38" ry="32"/>')}${halo("lunge", '<ellipse cy="-28" rx="84" ry="58"/>')}${halo("herz", '<circle cx="8" cy="-12" r="32"/>')}${halo("magen", '<ellipse cx="24" cy="38" rx="40" ry="34"/>')}${halo("darm", '<rect x="-60" y="58" width="122" height="98" rx="24"/>')}${halo("niere", '<ellipse cx="-57" cy="47" rx="20" ry="27"/><ellipse cx="57" cy="47" rx="20" ry="27"/>')}`)}
	${point("hirn", 640, 40, "Gehirn", 436, 40)}${point("lunge", 150, 170, "Lunge", 332, 190)}${point("herz", 660, 150, "Herz", 440, 208)}${point("magen", 660, 232, "Magen", 462, 262)}${point("darm", 660, 330, "Darm", 462, 330)}${point("niere", 150, 270, "Nieren", 326, 270)}`,
};

/* ---------- 2 breath and blood ---------- */
const dots = (colour: string, places: number[][]): string =>
	`<g fill="${colour}" stroke="#fff" stroke-width="2">${places.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`).join("")}</g>`;
const O2 = "#2f7fd0";
const CO2 = "#6b6f7a";
export const breath: Picture = {
	label:
		"Oberkörper mit Luftröhre, Lunge und Herz; daneben vergrößert ein Lungenbläschen mit einem feinen Blutgefäß",
	art: `${room}${at(236, 268, `${skin}<path d="M-24-172q8 6 16 0M8-172q8 6 16 0M-10-136q10 6 20 0" fill="none" stroke="#8a5a44" stroke-width="4" stroke-linecap="round"/>${when("3", `<g class="blood">${vessels}</g>`)}${move("0:0,0 1:0,0,1.12 4:0,0", lungs)}${when("!3", heart)}${when("3", at(0, 0, `${heart}<g fill="none" stroke="#d0504a" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M-44-34q-12 20 0 40M58-34q12 20 0 40"/></g>`))}`, 1.32)}
	${when("1", `${dots(O2, [[206, 60], [262, 44], [236, 92], [236, 128], [236, 166], [206, 214], [268, 214], [180, 244], [292, 244]])}${arrow(150, 40, 190, 58, O2, 8)}`)}
	${when("4", `${dots(CO2, [[210, 210], [262, 210], [236, 164], [236, 126], [236, 90], [204, 52], [270, 46]])}${arrow(196, 60, 150, 36, CO2, 8)}`)}
	${when("0 1", label(596, 60, "Lungenbläschen", "#fffdf6", INK, 38))}
	<path d="M330 250L470 150M330 262L470 300" stroke="#33415c" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>
	${at(600, 230, `<circle r="140" fill="#fffaf4" stroke="#33415c" stroke-width="8"/><path d="M-20-128V-70C-86-78-108-14-84 34-56 78 48 78 76 34 100-14 74-78 12-70V-128" fill="#dff1f8" stroke="#ef9fa0" stroke-width="9"/><path d="M-126 14C-104 108 96 112 126 14" fill="none" stroke="#5b7fc4" stroke-width="28"/>${since(2, '<path d="M0 86C62 84 108 62 126 14" fill="none" stroke="#d0504a" stroke-width="28"/>')}`)}
	${when("2", `${dots(O2, [[570, 220], [610, 236], [640, 208], [622, 268], [650, 300], [690, 282]])}${arrow(610, 262, 618, 304, O2, 8)}${dots(CO2, [[500, 296], [534, 322], [540, 250]])}${arrow(524, 306, 538, 266, CO2, 8)}${label(520, 40, "Sauerstoff", "#fffdf6", O2, 38)}`)}
	${when("3", `${label(600, 60, "Blut fließt weiter", "#fffdf6", RED, 38)}${arrow(560, 326, 690, 290, "#fff", 8)}`)}
	${when("4", label(600, 60, "Kohlenstoffdioxid", "#fffdf6", INK, 38))}`,
};

/* ---------- 3 the way of an apple, and a hot pot ---------- */
const apple = `<circle cx="-6" r="13" fill="#d2423a"/><circle cx="7" r="13" fill="#d2423a"/><path d="M0-10Q2-20 8-22" stroke="#6b4a2a" stroke-width="4" fill="none"/><path d="M4-16q10-8 16 0-8 8-16 0Z" fill="#5fa84e"/>`;
const crumbs = (colour: string): string =>
	`<g fill="${colour}"><circle cx="-10" cy="-3" r="6"/><circle cx="3" cy="-8" r="5"/><circle cx="8" cy="5" r="6"/><circle cx="-4" cy="7" r="5"/></g>`;
const armLine = (d: string, w = 32): string =>
	`<path d="${d}" fill="none" stroke="${SKIN}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** An open hand at the end of such an arm, fingers to the right. */
const palm = (x: number, y: number, turn = 0): string =>
	at(x, y, `<path d="M-6 0L14-2M12-8L36-12M14-2L40-2M12 5L36 8" stroke="${SKIN}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M0-8L10-24" stroke="${SKIN}" stroke-width="10" stroke-linecap="round"/><circle cx="4" r="16" fill="${SKIN}"/>`, 1, turn);
const pot = `<rect x="-84" y="70" width="168" height="90" fill="#6b7686"/><rect x="-92" y="58" width="184" height="14" rx="5" fill="#33415c"/><path d="M-44 54C-30 66 30 66 44 54Z" fill="#f0912c"/><path d="M-58-14H58V42a14 14 0 0 1-14 14H-44a14 14 0 0 1-14-14Z" fill="#c5ccd6"/><path d="M-66-14H66" stroke="#8a94a0" stroke-width="9" stroke-linecap="round"/><path d="M-24-34q-10-14 0-28t0-28M14-34q-10-14 0-28t0-28" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
export const appleAndNerve: Picture = {
	label:
		"Durchsichtiger Oberkörper mit Speiseröhre, Magen, Darm und Nieren; rechts steht ein heißer Topf auf dem Herd",
	art: `${room}${at(704, 246, pot)}
	${when("0 1 2 3 4", `${armLine("M296 150Q352 190 400 262L470 286")}${palm(480, 290, 18)}`)}${when("5", `${armLine("M296 150Q380 210 470 250L586 252")}${palm(600, 252)}`)}${when("6", `${armLine("M296 150Q390 220 430 200L450 110")}${palm(452, 98, -78)}`)}
	${at(210, 224, `${skin}${brain}${kidneys}${gut}${bladder}`)}
	${move("0:330,60,1.5 1:210,84,1.1 2:236,264,1 3:210,322,1 4:256,320,1", `${when("0 1", apple)}${when("2", crumbs("#d2423a"))}${when("3", crumbs("#f2b632"))}${when("4", crumbs("#6b4a2a"))}`)}
	${when("3", '<g fill="#f2b632"><circle cx="140" cy="300" r="7"/><circle cx="130" cy="330" r="7"/><circle cx="286" cy="306" r="7"/><circle cx="296" cy="334" r="7"/></g>')}
	${when("1", label(520, 56, "Mund: kauen", "#fffdf6", RED))}${when("2", label(520, 56, "Magen: zerlegen", "#fffdf6", RED))}${when("3", label(530, 56, "Dünndarm: ins Blut", "#fffdf6", RED))}${when("4", label(540, 56, "Dickdarm: Wasser", "#fffdf6", RED))}
	${when("5", `<path d="M618 252H470Q380 210 296 150L210 160V44" fill="none" stroke="#d99a1c" stroke-width="7" stroke-dasharray="2 14" stroke-linecap="round"/>${arrow(560, 226, 486, 214, "#d99a1c", 9)}${label(520, 56, "Reiz: heiß!", "#fffdf6", RED)}`)}
	${when("6", `<path d="M210 44V160L296 150Q390 220 430 200L450 112" fill="none" stroke="#d99a1c" stroke-width="7" stroke-dasharray="2 14" stroke-linecap="round"/>${label(600, 56, "Hand weg!", "#fffdf6", GREEN)}`)}`,
};

/* ---------- 4 skeleton and spine ---------- */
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
		art += `<g transform="translate(${curve(t).toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)})"><rect x="${(-w / 2).toFixed(1)}" y="-5" width="${w.toFixed(1)}" height="9" rx="3" ${BONE}/><path d="M${(w / 2).toFixed(1)} 0l12 5" stroke="#a48d58" stroke-width="5" stroke-linecap="round"/><rect x="${(-w / 2 + 1).toFixed(1)}" y="4.500" width="${(w - 2).toFixed(1)}" height="5" rx="2.500" fill="#4aa3c9"/></g>`;
	}
	return art;
})();
const headSide = `<path d="M-40-26C-44-66 34-74 40-32 42-8 26 0 12 4H-18C-40 4-38-10-46-14Z" fill="#f6d5bc"/><path d="M-20-32C-24-58 24-62 28-32 28-18 8-14-2-18-14-14-20-22-20-32Z" fill="#e7a0b2" stroke="#b9607a" stroke-width="3"/>`;
const hit = (x: number, y: number): string =>
	`<path d="M${x - 56} ${y}l-22-14M${x - 58} ${y + 26}h-26M${x + 56} ${y}l22-14M${x + 58} ${y + 26}h26" stroke="#d2423a" stroke-width="9" stroke-linecap="round"/>`;
export const spineJump: Picture = {
	label:
		"Links ein Skelett von vorn, in der Mitte eine gerade Stange mit Kopf, rechts eine doppelt geschwungene Wirbelsäule mit Kopf",
	art: `${room}<rect y="366" width="800" height="34" fill="#c8b08e"/>${at(140, 192, skeleton)}
	${move("0:430,340 1:430,364", `<rect x="-9" y="-236" width="18" height="236" rx="4" fill="#d3a066" stroke="#9c6b35" stroke-width="4"/>${at(0, -236, headSide)}`)}
	${move("0:660,340 2:660,364,0.96", `${spine}${at(0, -230, headSide)}`)}
	${when("1", `${hit(430, 90)}<path d="M388 384l-20 8M472 384l20 8" stroke="#d2423a" stroke-width="8" stroke-linecap="round"/>${label(430, 34, "harter Stoß", "#fffdf6", RED, 38)}`)}
	${when("2", `<path d="M604 170q-14 24 0 48t0 48M722 170q14 24 0 48t0 48" fill="none" stroke="#2f9a4c" stroke-width="7" stroke-linecap="round"/>${label(660, 34, "federt ab", "#fffdf6", GREEN, 38)}`)}`,
};

/* ---------- 5 bending and stretching ---------- */
/** Angles of the elbow in the workshop, from stretched to bent. */
export const ANGLES = [160, 140, 120, 100, 80, 60, 40] as const;
export const pullAt = (angle: number): Pull =>
	angle <= 80 ? "biceps" : angle >= 150 ? "triceps" : "none";
const ARM_LOOKS: [look: string, angle: number][] = [
	["0", 160],
	["1", 110],
	["2", 50],
	...ANGLES.map((angle, i): [string, number] => [`a${i}`, angle]),
];
const armWords = (looks: string, front: string, back: string): string =>
	when(
		looks,
		`${label(600, 74, `Bizeps: ${front}`, "#fffdf6", front === "zieht" ? RED : BROWN, 40)}${label(600, 142, `Trizeps: ${back}`, "#fffdf6", back === "zieht" ? RED : BROWN, 40)}`,
	);
export const armPull: Picture = {
	label:
		"Durchsichtiger Arm mit Oberarmknochen, Ellbogengelenk und Unterarm; vorn liegt der Bizeps, hinten der Trizeps",
	art: `${room}${at(250, 262, `${upperSkin()}${forearm(ARM_LOOKS.map(([look, angle]) => [look, angle - 90]), `${lowerSkin()}${hand()}${forearmBones}`)}${upperBone}${ARM_LOOKS.map(([look, angle]) => when(look, muscles(angle - 90, pullAt(angle)))).join("")}<circle r="15" fill="none" stroke="#4aa3c9" stroke-width="6"/>`, 1.02)}
	${armWords("0 a0", "locker", "zieht")}${armWords("1 a1 a2 a3", "hält leicht", "locker")}${armWords("2 a4 a5 a6", "zieht", "locker")}`,
};

/* ---------- 6 three scenes for a healthy back ---------- */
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
		"Drei Szenen: Jonas hebt mit rundem Rücken eine Kiste, Mia trägt den Ranzen auf einer Schulter, Lukas fährt ohne Helm Rad",
	art: `<rect width="800" height="400" fill="#fbeee6"/><path d="M264 0V400M536 0V400" stroke="#fff" stroke-width="10"/><rect y="354" width="800" height="46" fill="#d9bfa2"/>${lifting}${carrying}${riding}${sign("heben", 226)}${sign("tragen", 494)}${sign("helm", 760)}`,
};

/* ---------- a joint cut open, for one explanation ---------- */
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
