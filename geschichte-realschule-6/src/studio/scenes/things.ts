// Things, buildings, animals and plants of eight periods. Every one stands on
// the origin or, where its comment says so, has its middle there. Shapes are
// simplified after finds and old pictures.
import { at } from "./picture";

export const many = (n: number, art: (i: number) => string): string =>
	Array.from({ length: n }, (_, i) => art(i)).join("");

/* ---------- Stone Age and Celts ---------- */
export const tent = '<path d="M-70 0L-8-104 8-104 70 0Z" fill="#a87444"/><path d="M-70 0L-8-104-2-104-20 0Z" fill="#8a5a32"/><path d="M-14 0L4-64 24 0Z" fill="#4a3222"/><path d="M-22-122L8-100M22-122L-8-100M0-126V-100" stroke="#6b4a2a" stroke-width="6" stroke-linecap="round"/><path d="M36-34l12 6M42-12l14 4M28-62l10 6" stroke="#5c3d22" stroke-width="4"/>';
export const fire = '<path d="M-26 0L26-8M-26-8L26 0" stroke="#5c3d22" stroke-width="9" stroke-linecap="round"/><path class="flame" d="M0-6C-26-10-20-36-6-60-4-40 6-44 8-54 26-32 22-8 0-6Z" fill="#f28a22"/><path d="M1-6C-10-10-8-24 1-34 11-22 12-10 1-6Z" fill="#ffd24a"/>';
export const ashes = '<path d="M-26 0L26-8M-26-8L26 0" stroke="#5c3d22" stroke-width="9" stroke-linecap="round"/><path d="M-6-14q-10-12 0-24t0-24" stroke="#8a94a0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>';
export const reindeer = '<path d="M-26-30V0M-14-30V0M16-30V0M28-30V0" stroke="#6b5136" stroke-width="6"/><path d="M-34-56H30C40-56 40-26 30-26H-32C-42-28-42-56-34-56Z" fill="#8f7050"/><path d="M-34-56C-48-72-60-74-62-62L-46-46Z" fill="#8f7050"/><path d="M-50-72C-56-92-44-104-46-116M-50-84L-64-96M-48-96L-34-106M-44-72C-36-88-26-90-22-104" stroke="#c9b48a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-34-54Q-20-34-38-32Z" fill="#e6dcc8"/>';
export const mammoth = '<path d="M-52-50V0M-26-50V0M26-50V0M48-50V0" stroke="#5a3d2a" stroke-width="22"/><path d="M-70-60C-76-120-20-130 6-124 40-122 72-104 70-50 40-36-40-34-70-60Z" fill="#7a5236"/><path d="M-62-104C-96-116-108-78-92-56L-58-54Z" fill="#7a5236"/><path d="M-96-70C-112-46-108-16-96-8" stroke="#7a5236" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M-84-58C-96-24-126-28-124-52" stroke="#fffaf0" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="-82" cy="-84" r="4" fill="#2a2430"/>';
export const longhouse = '<path d="M-130 0V-54H130V0Z" fill="#d9c090"/><path d="M-100 0V-54M-60 0V-54M-20 0V-54M60 0V-54M100 0V-54" stroke="#8a5a2b" stroke-width="7"/><path d="M-152-46L-110-128H110L152-46Z" fill="#c29a4a"/><path d="M-130-66H130M-120-86H120M-112-106H112" stroke="#9c7430" stroke-width="4" stroke-dasharray="14 8"/><path d="M4 0V-44H40V0Z" fill="#4a3222"/>';
export const goat = (coat: string): string =>
	`<path d="M-18-20V0M-8-20V0M10-20V0M18-20V0" stroke="#5c4632" stroke-width="5"/><rect x="-26" y="-42" width="50" height="26" rx="12" fill="${coat}"/><path d="M-24-38C-40-48-46-40-42-30L-28-26Z" fill="${coat}"/><path d="M-34-46C-34-58-26-60-22-56" stroke="#5c4632" stroke-width="4" fill="none"/>`;
export const wheat = (x: number, y: number, h = 34): string =>
	`<path d="M${x} ${y}V${y - h}" stroke="#c99a2e" stroke-width="4"/><path d="M${x} ${y - h - 20}c-9 8-9 18 0 24 9-6 9-16 0-24Z" fill="#e8b93c"/>`;
export const pot = '<path d="M-22 0C-36-22-28-44-14-50V-60H14V-50C28-44 36-22 22 0Z" fill="#b5683c"/><path d="M-28-28L-14-20 0-28 14-20 28-28" stroke="#f1dcae" stroke-width="4" fill="none"/>';
/** Middle at the origin, about 80 high. */
export const handaxe = '<path d="M0-44C22-30 30 6 15 28 4 38-12 36-20 24-30 2-20-32 0-44Z" fill="#9aa6b2"/><path d="M0-44L-6-6 15 28M-6-6L-27 6M-6-6L16-14M-4-22L-16-18" stroke="#6b7682" stroke-width="4" fill="none" stroke-linejoin="round"/>';
/** Ötzi's axe: yew shaft, copper blade; middle at the origin. */
export const copperAxe = '<path d="M-6 58C-10 10-6-30 2-46" stroke="#8a5a2b" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M0-52C18-54 26-46 24-36L2-34Z" fill="#8a5a2b"/><path d="M18-50L54-58C58-48 58-34 52-26L18-36Z" fill="#c8693c" stroke="#8f4322" stroke-width="3"/><path d="M14-54V-32M22-54V-32" stroke="#4a3222" stroke-width="4"/>';
/** A house of the Celts: post frame, thatched roof. */
export const roundHouse = '<path d="M-62 0V-46H62V0Z" fill="#cdb084"/><path d="M-40 0V-46M40 0V-46" stroke="#8a5a2b" stroke-width="7"/><path d="M-82-38L-40-104H40L82-38Z" fill="#a8863c"/><path d="M-66-58H66M-52-80H52" stroke="#86692a" stroke-width="4" stroke-dasharray="12 7"/><path d="M-14 0V-36H14V0Z" fill="#4a3222"/>';
export const anvil = '<path d="M-26 0V-26H26V0Z" fill="#7a5236"/><path d="M-40-46H30C36-46 44-42 48-36H20L16-26H-18L-20-36C-32-36-40-40-40-46Z" fill="#5b6472"/>';

/* ---------- signs of writing, money and measure ---------- */
/** Middle at the origin, radius 46. */
export const coin = (kind: "augustus" | "celt" | "owl" | "plain" = "plain", metal: "gold" | "silver" = kind === "owl" ? "silver" : "gold"): string => {
	const face = {
		augustus: '<path d="M-14 30C-28 18-22-26 2-30 24-28 20-8 25-2L18 4C20 13 14 17 6 17L8 30Z" fill="#a87a1c"/><path d="M-18-14C-10-36 14-36 20-18" stroke="#6f8f3a" stroke-width="6" fill="none"/>',
		celt: '<path d="M-24 18C-14-20 14-26 26-6M-8-22L4-30M8-24L20-28" stroke="#a87a1c" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#a87a1c"><circle cx="-6" cy="16" r="5"/><circle cx="8" cy="10" r="5"/><circle cx="20" cy="14" r="5"/></g>',
		owl: '<path d="M-14 28C-24 0-20-28 0-28S24 0 14 28Z" fill="#7f8894"/><circle cx="-8" cy="-12" r="8" fill="#e6eaee"/><circle cx="8" cy="-12" r="8" fill="#e6eaee"/><circle cx="-8" cy="-12" r="3.500" fill="#2a2430"/><circle cx="8" cy="-12" r="3.500" fill="#2a2430"/><path d="M0-6L-4 2H4Z" fill="#c9922a"/><path d="M-6 28v7M6 28v7" stroke="#7f8894" stroke-width="4"/>',
		plain: '<path d="M-16 0H16M0-16V16" stroke="#a87a1c" stroke-width="7"/>',
	}[kind];
	const silver = metal === "silver";
	return `<circle r="46" fill="${silver ? "#c9d0d8" : "#e0a92e"}" stroke="${silver ? "#8a94a0" : "#a87a1c"}" stroke-width="5"/><circle r="38" fill="none" stroke="${silver ? "#8a94a0" : "#a87a1c"}" stroke-width="2.500" stroke-dasharray="3 5"/>${silver && kind !== "owl" ? face.replaceAll("#a87a1c", "#7f8894").replaceAll("#6f8f3a", "#5b6472") : face}`;
};
/** An open scroll; middle at the origin, 130 wide. */
export const scroll = (paper = "#f6e7c1"): string =>
	`<path d="M-56-38H56V38H-56Z" fill="${paper}"/><path d="M-42-22H40M-42-8H34M-42 6H40M-42 20H20" stroke="#6b5a3a" stroke-width="4.500" stroke-linecap="round"/><path d="M-62-46V46M62-46V46" stroke="#a87a44" stroke-width="13" stroke-linecap="round"/><path d="M-62-52V52M62-52V52" stroke="#6b4a2a" stroke-width="5" stroke-linecap="round"/>`;
export const openBook = (left = "", right = ""): string =>
	`<path d="M-90-50C-60-64-24-62 0-48 24-62 60-64 90-50V50C60 38 24 40 0 54-24 40-60 38-90 50Z" fill="#fffdf6" stroke="#8a94a0" stroke-width="4" stroke-linejoin="round"/><path d="M0-48V54" stroke="#8a94a0" stroke-width="4"/>${left || '<path d="M-74-34H-20M-74-20H-20M-74-6H-20M-74 8H-34" stroke="#7a7f8c" stroke-width="4"/>'}${right || '<path d="M20-34H74M20-20H74" stroke="#7a7f8c" stroke-width="4"/><path d="M22-8H72V26H22Z" fill="#f0dcae"/><path d="M28 22L46-2 64 22Z" fill="#c98f3e"/>'}`;
export const closedBook = (colour = "#2f6db5", inside = ""): string =>
	`<path d="M-44-58H40Q48-58 48-50V58H-36Q-44 58-44 50Z" fill="${colour}"/><path d="M-36 58Q-44 58-44 50T-36 42H48V58Z" fill="#fffdf6" stroke="${colour}" stroke-width="4"/>${inside}`;
/** A papyrus with a few picture signs; middle at the origin. */
export const papyrus = '<path d="M-60-42H60L56 42H-56Z" fill="#ead9a4" stroke="#b59a5a" stroke-width="4"/><path d="M-44-22Q-32-32-20-22 -32-12-44-22Z" fill="none" stroke="#5c4020" stroke-width="4"/><circle cx="-32" cy="-22" r="3" fill="#5c4020"/><path d="M0-30V-12M-7-24H7M22-14C22-30 40-30 40-18L34-12M-42 8q6-8 12 0t12 0M4 20V0H18V20ZM30 20C28 4 44 0 46 10L40 20Z" fill="none" stroke="#5c4020" stroke-width="4" stroke-linejoin="round"/>';
export const hourglass = '<path d="M-26-40H26M-26 40H26" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M-20-36C-20-12-4-8-4 0S-20 12-20 36H20C20 12 4 8 4 0S20-12 20-36Z" fill="#e6f2f8" stroke="#8a94a0" stroke-width="4"/><path d="M-14 32Q0 12 14 32ZM-10-16H10L0-2Z" fill="#e0b45a"/>';
export const trowel = '<path d="M-6 14L-30-20 0-46 30-20 6 14Z" fill="#aab3c0" stroke="#77808e" stroke-width="3"/><path d="M0 12V26" stroke="#5b6472" stroke-width="8"/><path d="M0 26V56" stroke="#b5563a" stroke-width="16" stroke-linecap="round"/>';

/* ---------- Egypt ---------- */
export const palm = '<path d="M0 0C6-40 2-70-6-96" stroke="#8a5a2b" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-6-96C-46-114-56-82-54-68-40-86-24-90-6-96 24-112 46-88 48-70 30-90 12-94-6-96-14-76-30-68-34-54-16-66-6-80-6-96 0-74 14-66 22-52 20-74 8-86-6-96Z" fill="#3f8a4a"/>';
export const mudHut = '<path d="M-34 0V-40H34V0Z" fill="#c99a5e"/><path d="M-38-40H38V-48H-38Z" fill="#a87a44"/><path d="M-10 0V-24H8V0Z" fill="#5c3d22"/>';
export const pyramid = (w = 200, h = 130): string =>
	`<path d="M${-w / 2} 0L0 ${-h} ${w / 2} 0Z" fill="#e2b866"/><path d="M0 ${-h}L${w / 2} 0H${w * 0.12}Z" fill="#bf8f3a"/>`;
/** A river boat without crew, sail set or taken down. */
export const nileBoat = (sail: boolean): string =>
	`<path d="M-120-44C-100 6 90 6 128-54L104-40H-96Z" fill="#a8693c"/><path d="M-96-40H104L98-26H-92Z" fill="#c98a55"/><path d="M0-40V-190" stroke="#6b4a2a" stroke-width="9"/>${sail ? '<path d="M-6-184H70C96-140 96-104 70-70H-6C16-110 16-146-6-184Z" fill="#fffaf0" stroke="#cfc3a8" stroke-width="4"/>' : '<path d="M-54-176H60V-162H-54Z" fill="#fffaf0" stroke="#cfc3a8" stroke-width="4"/>'}`;
/** Crook and flail crossed; middle at the origin. */
export const crook = '<path d="M-24 46L10-26C18-46 40-40 36-24 34-14 24-14 22-20" fill="none" stroke="#e0a92e" stroke-width="10" stroke-linecap="round"/><path d="M-20 34L-15 24M-9 12L-4 2" stroke="#2f5fa8" stroke-width="11"/>';
export const flail = '<path d="M24 46L-14-34" stroke="#e0a92e" stroke-width="9" stroke-linecap="round"/><path d="M-14-34L-40-20M-14-34L-36-4M-14-34L-26 8" stroke="#2f5fa8" stroke-width="6" stroke-linecap="round" stroke-dasharray="9 5"/>';
export const sledge = '<path d="M-76-6H60C72-6 80-14 84-22" stroke="#8a5a2b" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-60-14H52V-78H-60Z" fill="#e2cd9a"/><path d="M-60-78H52L62-88H-48Z" fill="#f2e2b8"/><path d="M52-78L62-88V-24L52-14Z" fill="#c9b078"/><path d="M-40-14V-78M30-14V-78" stroke="#a8803c" stroke-width="4" opacity=".6"/>';
/** The well sweep: a pole with a weight behind and a bucket in front. */
export const shaduf = (down: boolean): string => {
	const [y1, y2] = down ? [-48, -140] : [-140, -48];
	const bucket = down ? 60 : -16;
	return `<path d="M0 0V-96" stroke="#6b4a2a" stroke-width="12"/><path d="M-110 ${y1}L64 ${-96 + ((y2 - y1) * 64) / 220}" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><circle cx="64" cy="${-90 + ((y2 - y1) * 64) / 220}" r="19" fill="#7a5236"/><path d="M-108 ${y1}V${bucket}" stroke="#c9a566" stroke-width="4"/><path d="M-126 ${bucket}H-90L-96 ${bucket + 36}H-120Z" fill="#b5683c"/>`;
};

/* ---------- Greeks ---------- */
export const temple = (stone = "#fbf6ea", shadow = "#d8cdb4"): string =>
	`<path d="M-122 0H122V-10H-122ZM-114-10H114V-20H-114Z" fill="${shadow}"/><path d="M-100-20V-88H100V-20Z" fill="#8a7a62"/><path d="M-94-20V-88M-56-20V-88M-19-20V-88M19-20V-88M56-20V-88M94-20V-88" stroke="${stone}" stroke-width="17"/><path d="M-114-88H114V-104H-114ZM-118-104L0-152 118-104Z" fill="${stone}"/><path d="M-84-108L0-142 84-108Z" fill="${shadow}"/>`;
/** One column; the head shows the style. */
export const column = (style: "doric" | "ionic" | "corinthian", h = 200): string => {
	const base = style === "doric" ? "" : `<path d="M-32 0H32V-12H-32ZM-28-12H28V-22H-28Z" fill="#d8cdb4"/>`;
	const foot = style === "doric" ? 0 : -22;
	const shaft = style === "doric" ? [26, 19] : [21, 18];
	const head = {
		doric: `<path d="M-20 ${-h}L-34 ${-h - 16}H34L20 ${-h}Z" fill="#efe6d2"/><path d="M-38 ${-h - 16}H38V${-h - 32}H-38Z" fill="#fbf6ea" stroke="#cfc3a8" stroke-width="2.500"/>`,
		ionic: `<path d="M-40 ${-h - 26}H40V${-h - 14}H-40Z" fill="#fbf6ea"/><g fill="#fbf6ea" stroke="#a89a78" stroke-width="4"><circle cx="-32" cy="${-h - 6}" r="15"/><circle cx="32" cy="${-h - 6}" r="15"/></g><path d="M-32 ${-h - 6}m-7 0a7 7 0 1 1 7 7M32 ${-h - 6}m7 0a7 7 0 1 0-7 7" fill="none" stroke="#a89a78" stroke-width="3.500"/><path d="M-42 ${-h - 26}H42V${-h - 34}H-42Z" fill="#efe6d2"/>`,
		corinthian: `<path d="M-20 ${-h}L-34 ${-h - 46}H34L20 ${-h}Z" fill="#efe6d2"/><g fill="#cdbf98" stroke="#a89a78" stroke-width="2.500">${[-20, 0, 20].map((x) => `<path d="M${x} ${-h}c-14-12-14-30 0-38 14 8 14 26 0 38Z"/>`).join("")}<path d="M-28 ${-h - 22}c-10-14-6-24-2-26 8 4 10 16 2 26ZM28 ${-h - 22}c10-14 6-24 2-26-8 4-10 16-2 26Z"/></g><path d="M-40 ${-h - 46}H40V${-h - 56}H-40Z" fill="#fbf6ea" stroke="#cfc3a8" stroke-width="2.500"/>`,
	}[style];
	return `${base}<path d="M${-shaft[0]} ${foot}L${-shaft[1]} ${-h}H${shaft[1]}L${shaft[0]} ${foot}Z" fill="#fbf6ea"/><path d="M${-shaft[0] * 0.5} ${foot}L${-shaft[1] * 0.5} ${-h}M0 ${foot}V${-h}M${shaft[0] * 0.5} ${foot}L${shaft[1] * 0.5} ${-h}" stroke="#cfc3a8" stroke-width="4"/>${head}`;
};
/** Amphora with two handles, about 110 high. */
export const amphora = (colour = "#c8693c", band = "#2a2430"): string =>
	`<path d="M-6 0H6L12-14C34-34 34-66 16-80L12-104H-12L-16-80C-34-66-34-34-12-14Z" fill="${colour}"/><path d="M-13-100C-34-98-34-78-24-72M13-100C34-98 34-78 24-72" stroke="${colour}" stroke-width="6" fill="none"/><path d="M-29-50H29" stroke="${band}" stroke-width="7"/><path d="M-16-106H16" stroke="${band}" stroke-width="7" stroke-linecap="round"/>`;
export const wreath = (r = 34, leaf = "#7f9f4a", dark = "#5a7a30"): string =>
	`<path d="M-${r * 0.5} ${r * 0.86}A${r} ${r} 0 1 1 ${r * 0.5} ${r * 0.86}" fill="none" stroke="${dark}" stroke-width="4"/>${many(14, (i) => {
		const a = ((130 + i * 21.5) * Math.PI) / 180;
		const [x, y] = [Math.cos(a) * r, Math.sin(a) * r];
		return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="11" ry="5" fill="${i % 2 ? leaf : dark}" transform="rotate(${((a * 180) / Math.PI + (i % 2 ? 50 : 130)).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
	})}`;
/** A trireme rowing to the left, about 300 long. */
export const trireme = (hull = "#8a4a2a", sail = "", oars = "#c9a566"): string =>
	`${sail ? `<path d="M10-40V-150" stroke="#5c3d22" stroke-width="7"/><path d="M-50-146H74C88-116 86-92 70-66H-52C-36-94-36-118-50-146Z" fill="${sail}" stroke="#cfc3a8" stroke-width="3"/>` : ""}<path d="M-150-6L-176-10-150-20C-130-44-120-42-110-36H120C134-44 140-70 128-84 160-70 158-20 118 4H-120Z" fill="${hull}"/><path d="M-112-28H124" stroke="#e8c46a" stroke-width="5"/><circle cx="-124" cy="-20" r="7" fill="#fffdf6"/><circle cx="-125" cy="-20" r="3" fill="#2a2430"/><path d="${many(12, (i) => `M${-92 + i * 17} -14L${-106 + i * 17} 22`)}" stroke="${oars}" stroke-width="4" stroke-linecap="round"/>`;
export const shard = (letters = ""): string =>
	`<path d="M-48-14L-20-40 32-34 50-4 34 32-16 36-44 14Z" fill="#c8693c" stroke="#8f3f28" stroke-width="4"/>${letters}`;

/* ---------- Romans ---------- */
export const insula = (floors = 4, wall = "#e0a27a"): string =>
	`<path d="M-90 0V${-34 - floors * 44}H90V0Z" fill="${wall}"/><path d="M-100 ${-34 - floors * 44}L-84 ${-58 - floors * 44}H84L100 ${-34 - floors * 44}Z" fill="#b5563a"/>${many(floors, (f) => `${many(4, (i) => `<path d="M${-74 + i * 42} ${-46 - f * 44}v-24h20v24Z" fill="#5c3d2c"/>`)}<path d="M-90 ${-38 - f * 44}H90" stroke="#b9775a" stroke-width="4"/>`)}<path d="M-78 0V-32H-28V0ZM-14 0V-32H14V0ZM28 0V-32H78V0Z" fill="#6b4230"/>`;
export const aqueduct = (arches = 4, w = 90): string => {
	const all = arches * w;
	return `<path d="M${-all / 2} 0V-150H${all / 2}V0Z" fill="#dccba4"/>${many(arches, (i) => `<path d="M${-all / 2 + i * w + 14} 0V-74A${w / 2 - 14} ${w / 2 - 14} 0 0 1 ${-all / 2 + (i + 1) * w - 14}-74V0Z" fill="#cfe4ee"/>`)}<path d="M${-all / 2} -124H${all / 2}" stroke="#b9a67c" stroke-width="5"/><path d="M${-all / 2} -150H${all / 2}V-138H${-all / 2}Z" fill="#4fa8d8"/>`;
};
export const watchtower = '<path d="M-44 0V-120H44V0Z" fill="#e6ddc8"/><path d="M-44 0V-40H44V0Z" fill="#b9ae96"/><path d="M-60-120H60V-108H-60Z" fill="#7a5236"/><path d="M-60-120V-142H60V-120M-36-142V-120M-12-142V-120M12-142V-120M36-142V-120" stroke="#7a5236" stroke-width="6" fill="none"/><path d="M-40-142V-186H40V-142Z" fill="#e6ddc8"/><path d="M-14-142V-172H14V-142Z" fill="#4a3222"/><path d="M-56-184L0-230 56-184Z" fill="#a94f43"/><path d="M-12-54V-84H12V-54Z" fill="#4a3222"/>';
export const posts = (from: number, to: number, y: number): string =>
	many(Math.round((to - from) / 18), (i) => `<path d="M${from + i * 18} ${y}V${y - 74}L${from + i * 18 + 9} ${y - 88} ${from + i * 18 + 18} ${y - 74}V${y}Z" fill="${i % 2 ? "#8a5a32" : "#9c6a3c"}"/>`);
/** The folding chair of the high offices (sella curulis). */
export const curule = '<path d="M-40 0C-36-30 30-30 36-58M40 0C36-30-30-30-36-58" fill="none" stroke="#c98f3e" stroke-width="10" stroke-linecap="round"/><path d="M-46-58H46V-70H-46Z" fill="#9a2f5a"/><circle cy="-24" r="6" fill="#8a5f1c"/>';
/** The seven-armed lampstand of the temple; stands on the origin. */
export const menorah = (colour = "#e0a92e", lit = true): string =>
	`<path d="M-26 0H26L14-14H-14Z" fill="${colour}"/><path d="M0-10V-96M-16-96A16 16 0 0 0 16-96M-34-96A34 34 0 0 0 34-96M-52-96A52 52 0 0 0 52-96" fill="none" stroke="${colour}" stroke-width="7"/>${lit ? [-52, -34, -16, 0, 16, 34, 52].map((x) => `<path class="flame" d="M${x}-100c-6-6-4-14 0-20 4 6 6 14 0 20Z" fill="#f28a22"/>`).join("") : ""}`;
export const fish = (colour = "#2f6db5"): string =>
	`<path d="M-46-16C-20 26 20 22 44 0 20-22-20-26-46 16" fill="none" stroke="${colour}" stroke-width="8" stroke-linecap="round"/><circle cx="22" cy="-4" r="4" fill="${colour}"/>`;
/** The house altar for the gods of the family. */
export const lararium = '<path d="M-44 0V-16H44V0Z" fill="#c9a26a"/><path d="M-36-16V-74M36-16V-74" stroke="#e8dcc0" stroke-width="12"/><path d="M-32-16V-74H32V-16Z" fill="#8f3f3a"/><path d="M-50-74L0-102 50-74Z" fill="#e8dcc0" stroke="#c9a26a" stroke-width="4"/><g fill="#e0a92e"><circle cx="-14" cy="-56" r="6"/><path d="M-22-22L-18-50H-10L-6-22Z"/><circle cx="14" cy="-56" r="6"/><path d="M6-22L10-50H18L22-22Z"/></g>';

/* ---------- between antiquity and the Middle Ages ---------- */
export const church = '<path d="M-64 0V-60H40V0Z" fill="#e6dcc4"/><path d="M-72-60L-52-92H30L48-60Z" fill="#a94f43"/><path d="M40 0V-104H84V0Z" fill="#d8cbb0"/><path d="M34-104L62-144 90-104Z" fill="#8f3f35"/><path d="M62-144V-166M54-158H70" stroke="#5c4632" stroke-width="4"/><path d="M-48-18V-38A8 8 0 0 1-32-38V-18ZM-20-18V-38A8 8 0 0 1-4-38V-18ZM8-18V-38A8 8 0 0 1 24-38V-18ZM54-70V-86A8 8 0 0 1 70-86V-70Z" fill="#5c4632"/>';
/** The great domed church of Constantinople in a few shapes. */
export const dome = '<path d="M-100 0V-50H100V0Z" fill="#e0b99a"/><path d="M-70-50A34 34 0 0 1-6-50ZM6-50A34 34 0 0 1 70-50Z" fill="#b9c6cf"/><path d="M-52-62H52V-50H-52Z" fill="#c99a78"/><path d="M-50-62A50 48 0 0 1 50-62Z" fill="#9fb2bf"/><path d="M0-110V-132M-8-124H8" stroke="#e0a92e" stroke-width="5"/><path d="M-84-14V-32A8 8 0 0 1-68-32V-14ZM-46-14V-32A8 8 0 0 1-30-32V-14ZM-8-14V-32A8 8 0 0 1 8-32V-14ZM30-14V-32A8 8 0 0 1 46-32V-14ZM68-14V-32A8 8 0 0 1 84-32V-14Z" fill="#6b4a3a"/>';
export const mosque = '<path d="M-84 0V-52H84V0Z" fill="#ecdcb8"/><path d="M-40-52A40 42 0 0 1 40-52Z" fill="#5fa89a"/><path d="M0-94V-108" stroke="#c9922a" stroke-width="5"/><path d="M6-118A9 9 0 1 1-2-126 7 7 0 0 0 6-118Z" fill="#c9922a"/><path d="M96 0V-120H116V0Z" fill="#e0cda0"/><path d="M92-120L106-142 120-120Z" fill="#5fa89a"/><path d="M-66 0V-26A12 12 0 0 1-42-26V0ZM-14 0V-28A14 14 0 0 1 14-28V0ZM42 0V-26A12 12 0 0 1 66-26V0Z" fill="#7a5a3a"/>';
export const camel = '<path d="M-34-40V0M-20-40V0M22-40V0M36-40V0" stroke="#a8803c" stroke-width="7" stroke-linecap="round"/><path d="M-44-44C-48-66-30-72-18-74-10-96 12-96 18-74 34-72 46-62 44-44 20-34-22-34-44-44Z" fill="#c99f58"/><path d="M42-60C62-60 58-92 62-104" stroke="#c99f58" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M56-112C64-120 80-114 86-104 82-96 64-94 56-100Z" fill="#c99f58"/><circle cx="68" cy="-108" r="2.500" fill="#2a2430"/><path d="M-22-74C-26-50-8-48-6-72ZM8-72C6-48 26-50 24-72Z" fill="#8f3a4a"/>';
export const horse = (coat = "#8a5a32", dark = "#5c3a1e"): string =>
	`<path d="M-44-44V0M-28-44V0M26-44V0M42-44V0" stroke="${dark}" stroke-width="10" stroke-linecap="round"/><path d="M-52-52C-54-84-30-82 0-80 22-80 44-90 52-66 54-42 36-38 6-38-20-36-48-36-52-52Z" fill="${coat}"/><path d="M36-78C44-100 54-124 70-128L78-120C92-114 100-102 98-96L88-92 72-98 58-62Z" fill="${coat}"/><path d="M70-130C54-128 40-104 34-78" stroke="${dark}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-52-66C-72-60-74-30-68-18" stroke="${dark}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="80" cy="-112" r="3" fill="#2a2430"/>`;
/** The imperial crown of later times, middle at the origin. */
export const crown = '<path d="M-44 26V-14L-28-30-12-16 0-38 12-16 28-30 44-14V26Z" fill="#e0a92e" stroke="#a87a1c" stroke-width="4" stroke-linejoin="round"/><path d="M0-38V-54M-7-47H7" stroke="#a87a1c" stroke-width="5"/><path d="M-44 14H44" stroke="#a87a1c" stroke-width="4"/><g><circle r="7" cy="-2" fill="#b8332a"/><circle cx="-26" cy="0" r="6" fill="#2f5fa8"/><circle cx="26" cy="0" r="6" fill="#2f5fa8"/></g>';
export const font = '<path d="M-20 0H20L12-14H-12Z" fill="#b9ae96"/><path d="M-9-12H9V-32H-9Z" fill="#cfc4b0"/><path d="M-46-66H46C44-40 24-30 0-30S-44-40-46-66Z" fill="#dcd3bf"/><ellipse cy="-66" rx="46" ry="10" fill="#4fa8d8" stroke="#b9ae96" stroke-width="4"/>';
export const sack = '<path d="M-22 0C-30-24-22-44-10-50H10C22-44 30-24 22 0Z" fill="#d8bd86"/><path d="M-12-50C-16-60-6-62 0-56 6-62 16-60 12-50Z" fill="#c4a56a"/><path d="M-11-50H11" stroke="#8a6a34" stroke-width="4"/>';
export const statue = (stone = "#d8d2c2"): string =>
	`<path d="M-34 0V-24H34V0Z" fill="#a89c80"/><path d="M-26-24V-34H26V-24Z" fill="#c4b99c"/>${at(0, -34, `<path d="M-14 0L-18-54C-24-80-14-92 0-92S24-80 18-54L14 0Z" fill="${stone}"/><circle cy="-108" r="15" fill="${stone}"/><path d="M16-84C34-88 38-108 40-122" stroke="${stone}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-16-80C-30-70-28-52-20-44" stroke="${stone}" stroke-width="10" fill="none" stroke-linecap="round"/>`)}`;
/** The she-wolf with the two children of the legend. */
export const wolf = '<path d="M-34-30V0M-22-30V0M26-30V0M38-30V0" stroke="#5b5148" stroke-width="8" stroke-linecap="round"/><path d="M-42-52C-20-62 20-60 44-54 52-40 46-28 36-28H-34C-46-30-48-42-42-52Z" fill="#8a7f72"/><path d="M44-52C60-60 62-34 56-12" stroke="#8a7f72" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-38-54C-48-70-52-78-60-80L-62-92-68-80-74-92-76-78C-82-72-90-64-98-62-98-56-92-52-84-52-72-50-60-44-46-34Z" fill="#8a7f72"/><circle cx="-74" cy="-68" r="2.500" fill="#2a2430"/><circle cx="-98" cy="-60" r="3.500" fill="#2a2430"/><path d="M-30-28q4 7 8 0 4 7 8 0 4 7 8 0" fill="#d9a08a"/><g fill="#eec097"><circle cx="-14" cy="-14" r="6"/><path d="M-20-8H-6V0H-20Z"/><circle cx="8" cy="-14" r="6"/><path d="M2-8H16V0H2Z"/></g><path d="M-19-17a6 6 0 0 1 11-1M3-17a6 6 0 0 1 11-1" stroke="#5b3320" stroke-width="3" fill="none"/>';
