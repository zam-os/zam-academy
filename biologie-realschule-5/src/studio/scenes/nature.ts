// Plants and animals that several pictures share. They stand on the origin
// (their feet or the ground) unless their comment says otherwise.
import { at } from "./picture";

const n = (value: number): string => value.toFixed(1);
/* ---------- leaves ---------- */
/** A leaf from its base at the origin to its tip `length` above it. */
const leafOf = (
	length: number,
	half: (t: number) => number,
	fill: string,
	vein: string,
	ribs: number[],
	stalk: number,
): string => {
	const steps = Array.from({ length: 91 }, (_, i) => i / 90);
	const side = (sign: number, order: number[]) =>
		order.map((t) => `${n(sign * half(t))} ${n(-t * length)}`).join("L");
	const rib = ribs
		.map((t) => {
			const end = Math.min(0.97, t + 0.13);
			return `M0 ${n(-t * length)}L${n(half(end) * 0.82)} ${n(-end * length)}M0 ${n(-t * length)}L${n(-half(end) * 0.82)} ${n(-end * length)}`;
		})
		.join("");
	return `<path d="M0 ${stalk}V-6" stroke="${vein}" stroke-width="8" stroke-linecap="round"/><path d="M${side(1, steps)}L${side(-1, [...steps].reverse())}Z" fill="${fill}" stroke="${vein}" stroke-width="3" stroke-linejoin="round"/><path d="M0 0V${n(-length * 0.94)}${rib}" fill="none" stroke="${vein}" stroke-width="4" stroke-linecap="round"/>`;
};
/** Deep, round bays and a very short stalk. */
export const oakLeaf = (length = 250): string =>
	leafOf(
		length,
		(t) =>
			length *
			0.6 *
			t ** 0.75 *
			(1 - t) ** 0.36 *
			(0.6 +
				0.4 * Math.sqrt((1 + Math.cos(2 * Math.PI * (4.4 * t - 0.62))) / 2)) +
			(t < 0.05 ? 5 : 0),
		"#5f9a45",
		"#38662c",
		[0.03, 0.25, 0.48, 0.7],
		22,
	);
/** Smooth, slightly wavy edge, pointed tip, clear side veins. */
export const beechLeaf = (length = 250): string =>
	leafOf(
		length,
		(t) =>
			length *
			0.31 *
			Math.sin(Math.PI * t ** 0.92) ** 0.82 *
			(0.975 + 0.025 * Math.cos(2 * Math.PI * 7 * t)),
		"#6fae4f",
		"#3f7432",
		[0.06, 0.17, 0.28, 0.39, 0.5, 0.61, 0.72],
		44,
	);
const simpleLeaf = (length: number, width: number, fill = "#5fa84e"): string =>
	`<path d="M0 0C${-width} ${-length * 0.25} ${-width * 0.8} ${-length * 0.8} 0 ${-length} ${width * 0.8} ${-length * 0.8} ${width} ${-length * 0.25} 0 0Z" fill="${fill}"/><path d="M0-2V${-length * 0.86}" stroke="#fff" stroke-width="2.5" opacity=".45"/>`;
export const leaf = simpleLeaf;

/* ---------- plants ---------- */
/** A bean plant; bend > 0 leans to the right. */
export const bean = (height = 120, bend = 0, leaves = 2): string => {
	const tip = `${bend} ${-height}`;
	const pairs = Array.from({ length: leaves }, (_, i) => {
		const t = (i + 1) / leaves;
		const x = bend * t * t;
		const y = -height * t;
		const turn = bend * 0.35;
		return `${at(x, y, simpleLeaf(46, 26, i % 2 ? "#6db35a" : "#559b48"), 1, -62 + turn)}${at(x, y, simpleLeaf(46, 26, i % 2 ? "#559b48" : "#6db35a"), 1, 62 + turn)}`;
	}).join("");
	return `<path d="M0 0C0 ${-height * 0.5} ${bend * 0.2} ${-height * 0.8} ${tip}" fill="none" stroke="#6fae57" stroke-width="8" stroke-linecap="round"/>${pairs}${at(bend, -height, simpleLeaf(26, 11, "#8cc76f"), 1, bend * 0.5)}`;
};
export const pot = (w = 90, h = 70, colour = "#c96f48"): string =>
	`<path d="M${-w / 2} ${-h}H${w / 2}L${w / 2 - 12} 0H${-w / 2 + 12}Z" fill="${colour}"/><rect x="${-w / 2 - 6}" y="${-h - 6}" width="${w + 12}" height="16" rx="5" fill="#fff" opacity=".22"/><ellipse cy="${-h - 1}" rx="${w / 2 - 2}" ry="7" fill="#5a4030"/>`;
export const seed = (colour = "#b0563c", s = 1): string =>
	`<g transform="scale(${s})"><path d="M-14 0C-14-10 14-10 14 0 14 9 6 8 0 4-6 8-14 9-14 0Z" fill="${colour}"/><path d="M-3 3Q0 1 3 3" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/></g>`;
/** A cherry blossom from above, origin in the middle. */
export const blossom = (r = 40, colour = "#fff"): string =>
	`${Array.from({ length: 5 }, (_, i) => `<ellipse cy="${-r * 0.58}" rx="${r * 0.4}" ry="${r * 0.46}" fill="${colour}" stroke="#e3c6cf" stroke-width="2" transform="rotate(${i * 72})"/>`).join("")}<g stroke="#d99a2f" stroke-width="2.5">${Array.from({ length: 10 }, (_, i) => `<path d="M0 0V${-r * 0.42}" transform="rotate(${i * 36 + 18})"/>`).join("")}</g><circle r="${r * 0.13}" fill="#7fae5c"/>`;
/** A flower for a meadow: petals around a disc on a stalk. */
export const meadowFlower = (
	height: number,
	colour: string,
	disc = "#f2b632",
	petals = 9,
	r = 17,
): string =>
	`<path d="M0 0Q${height * 0.08} ${-height / 2} 0 ${-height}" fill="none" stroke="#4d8f42" stroke-width="5" stroke-linecap="round"/>${at(1, -height * 0.4, simpleLeaf(24, 8), 1, 50)}<g transform="translate(0 ${-height})">${Array.from({ length: petals }, (_, i) => `<ellipse cy="${-r * 0.8}" rx="${(r * 2.7) / petals}" ry="${r * 0.62}" fill="${colour}" transform="rotate(${(i * 360) / petals})"/>`).join("")}<circle r="${r * 0.42}" fill="${disc}"/></g>`;
export const snowdrop = (h = 70): string =>
	`<path d="M-9 0C-12-30-10-44-16-58M8 0C10-28 10-40 16-50" stroke="#5f9f5a" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M0 0V${-h}C0 ${-h - 14} 18 ${-h - 14} 20 ${-h}" stroke="#5f9f5a" stroke-width="4" fill="none"/><path d="M20 ${-h}C4 ${-h + 8} 6 ${-h + 28} 14 ${-h + 34} 18 ${-h + 26} 20 ${-h + 18} 20 ${-h + 10} 21 ${-h + 18} 24 ${-h + 26} 28 ${-h + 34} 36 ${-h + 26} 36 ${-h + 8} 20 ${-h}Z" fill="#fff" stroke="#cfdcd2" stroke-width="1.5"/><circle cx="20" cy="${-h - 1}" r="5" fill="#4f9150"/>`;

/* ---------- wild animals, all looking to the left ---------- */
export const hare = (fur = "#b08a5e", dark = "#8b683f"): string =>
	`<path d="M56-22C74-24 78-36 70-44 62-44 54-36 56-22Z" fill="#fff"/><path d="M-30-14C-42-52-6-78 28-70 60-64 72-34 58-10 40 2-16 2-30-14Z" fill="${fur}"/><path d="M22-8C10-36 34-52 50-40 64-30 62-10 50-4Z" fill="${dark}" opacity=".45"/><path d="M12-5H58M-34-4H-10" stroke="${dark}" stroke-width="13" stroke-linecap="round"/><path d="M-20-30L-26-6" stroke="${fur}" stroke-width="13" stroke-linecap="round"/><path d="M-26-92C-36-130-24-162-14-164-6-150-8-116-14-90ZM-12-90C-14-128 4-156 14-156 18-140 8-108-2-86Z" fill="${fur}"/><path d="M-14-164C-10-160-8-154-8-148H-22C-20-156-18-162-14-164ZM14-156C16-152 16-146 15-140L2-144C6-150 10-155 14-156Z" fill="#2f2620"/><path d="M-52-66C-52-88-32-98-16-94 2-90 8-70-2-58-14-46-50-46-52-66Z" fill="${fur}"/><path d="M-52-64C-46-54-34-52-26-52-36-46-52-50-52-64Z" fill="#f2e3cd"/><circle cx="-52" cy="-68" r="4" fill="#4a3428"/><g class="eyes"><ellipse cx="-28" cy="-76" rx="4.500" ry="5.500" fill="#22180f"/></g><path d="M-50-60l-18-3M-50-57l-17 4" stroke="#6d5238" stroke-width="2"/>`;
export const squirrel = (): string =>
	`<path class="sway" d="M24-10C78-6 92-66 64-104 50-122 22-116 26-96 44-98 50-78 38-58 28-44 18-30 24-10Z" fill="#b4552d"/><path d="M-20 0C-30-36-8-70 14-64 38-58 42-16 26 0Z" fill="#c8683a"/><path d="M-18-6C-24-34-10-54 0-54 4-34 0-12-6-2Z" fill="#fbf0e0"/><path d="M8-2H36M-22-2H-6" stroke="#a24c27" stroke-width="10" stroke-linecap="round"/><path d="M-14-100L-20-126-2-108ZM2-104L6-128 18-104Z" fill="#a24c27"/><path d="M-42-80C-40-102-18-112 2-104 20-98 22-74 8-64-8-54-40-60-42-80Z" fill="#c8683a"/><path d="M-42-78C-36-66-24-64-14-62-24-54-44-62-42-78Z" fill="#fbf0e0"/><circle cx="-42" cy="-81" r="4" fill="#3b221a"/><g class="eyes"><circle cx="-16" cy="-86" r="5" fill="#1f1510"/><circle cx="-17.500" cy="-87.500" r="1.500" fill="#fff"/></g><path d="M4-46Q-14-34-32-44" fill="none" stroke="#a24c27" stroke-width="10" stroke-linecap="round"/><ellipse cx="-38" cy="-46" rx="9" ry="11" fill="#8a5a33"/><path d="M-47-50Q-38-60-29-50Z" fill="#5f3c20"/>`;
/** Hangs upside down from the origin. */
export const bat = (): string =>
	`<path d="M-6 0V14M6 0V14" stroke="#4b3a3a" stroke-width="5" stroke-linecap="round"/><path d="M0 12C30 10 34 60 12 92 6 98-6 98-12 92-34 60-30 10 0 12Z" fill="#6e5149"/><path d="M-4 16C-44 16-46 66-18 96-14 60-14 40-4 16ZM4 16C44 16 46 66 18 96 14 60 14 40 4 16Z" fill="#4b3a3a"/><circle cy="100" r="16" fill="#6e5149"/><path d="M-14 108L-22 132-4 116ZM14 108L22 132 4 116Z" fill="#4b3a3a"/><circle cx="-6" cy="100" r="2.500" fill="#111"/><circle cx="6" cy="100" r="2.500" fill="#111"/>`;
/** In flight, origin in the middle. */
export const batFlying = (): string =>
	`<g class="flutter"><path d="M-8-4C-34-40-70-36-96-12-78-16-72-4-68 6-56-4-46 2-40 12-30 2-18 4-8 14ZM8-4C34-40 70-36 96-12 78-16 72-4 68 6 56-4 46 2 40 12 30 2 18 4 8 14Z" fill="#4b3a3a"/></g><ellipse cy="4" rx="13" ry="20" fill="#6e5149"/><path d="M-10-16L-15-36-1-22ZM10-16L15-36 1-22Z" fill="#4b3a3a"/><circle cy="-14" r="11" fill="#6e5149"/><circle cx="-4" cy="-15" r="2" fill="#fff"/><circle cx="4" cy="-15" r="2" fill="#fff"/>`;
export const wolf = (): string =>
	`<path d="M62-66C92-64 104-40 100-14 90-20 76-30 60-44Z" fill="#6f7178"/><path d="M-34-30V-5M-12-28V-5M36-28V-5M56-32V-5" stroke="#5b5d64" stroke-width="14" stroke-linecap="round"/><path d="M-48-52C-50-84-16-88 12-84 44-82 72-76 70-48 66-24 34-24 4-26-22-24-46-28-48-52Z" fill="#8a8c93"/><path d="M-46-46C-30-30 10-28 52-34 30-22-34-18-46-46Z" fill="#d9d6cd"/><path d="M-66-104L-64-134-46-114ZM-44-112L-34-138-24-106Z" fill="#5b5d64"/><path d="M-78-88C-74-110-48-118-30-106-16-96-20-66-34-56-48-54-62-62-70-70L-104-68C-110-74-108-82-100-84Z" fill="#8a8c93"/><path d="M-104-68C-92-72-76-74-62-70-54-60-46-56-38-54-52-48-66-54-74-62Z" fill="#e6e3da"/><circle cx="-106" cy="-79" r="5.500" fill="#26262b"/><g class="eyes"><ellipse cx="-66" cy="-90" rx="5" ry="4" fill="#e6b13a"/><circle cx="-67" cy="-90" r="2.400" fill="#1a1a1c"/></g>`;
export const earthworm = (): string =>
	`<path d="M-62-8C-48-30-30-30-18-14S14 4 26-12 54-28 66-12" fill="none" stroke="#c9786f" stroke-width="15" stroke-linecap="round"/><path d="M-62-8C-48-30-30-30-18-14S14 4 26-12 54-28 66-12" fill="none" stroke="#a9584f" stroke-width="15" stroke-dasharray="2 9" opacity=".55"/><path d="M-20-16Q-14-9-8-7" stroke="#e39a90" stroke-width="17" stroke-linecap="round"/>`;
export const bee = (): string =>
	`<g class="quiver"><ellipse cx="-3" cy="-13" rx="9" ry="14" fill="#dff1f8" opacity=".85" transform="rotate(-24)"/><ellipse cx="9" cy="-12" rx="8" ry="13" fill="#dff1f8" opacity=".85" transform="rotate(22)"/></g><ellipse rx="19" ry="12" fill="#f2b632"/><path d="M-5-11.500V11.500M4-11.700V11.700M12-9V9" stroke="#3a2a1a" stroke-width="5"/><circle cx="-18" cy="-1" r="8" fill="#3a2a1a"/><path d="M-22-8l-6-8M-18-9l-1-10" stroke="#3a2a1a" stroke-width="2" stroke-linecap="round"/>`;

/* ---------- farm and home, all looking to the left ---------- */
export const cow = (): string =>
	`<path class="wag" d="M98-112C118-100 114-66 116-46" fill="none" stroke="#8a4f2c" stroke-width="7" stroke-linecap="round"/><path d="M116-50l-6 20h13Z" fill="#5b3520"/><path d="M-52-50V-8M-30-46V-8M62-46V-8M84-52V-8" stroke="#7a4425" stroke-width="17" stroke-linecap="round"/><path d="M-61-5h18M-39-5h18M53-5h18M75-5h18" stroke="#33251d" stroke-width="11" stroke-linecap="round"/><path d="M-72-92C-70-126-30-124 10-122 56-122 102-128 102-92 102-52 78-42 24-42-34-42-70-50-72-92Z" fill="#a9643a"/><path d="M-20-122C6-96 40-98 58-122ZM52-46C56-70 86-76 100-72 96-52 80-44 52-46Z" fill="#f6ecdf"/><path d="M34-44C36-28 62-28 64-44Z" fill="#eeb6a4"/><path d="M-78-138C-92-152-92-164-86-168M-46-142C-38-156-40-166-46-170" fill="none" stroke="#e9dcc3" stroke-width="8" stroke-linecap="round"/><path d="M-94-132C-112-138-122-128-120-120-108-116-98-120-90-126ZM-42-128C-26-136-16-126-18-118-30-114-40-118-46-124Z" fill="#8a4f2c"/><path d="M-94-138C-86-148-54-148-44-138-38-116-44-88-54-76-60-68-82-68-88-76-96-90-100-116-94-138Z" fill="#a9643a"/><path d="M-76-146H-62C-62-124-60-108-58-98H-80C-78-108-76-124-76-146Z" fill="#f6ecdf"/><ellipse cx="-71" cy="-82" rx="21" ry="16" fill="#f3cdbb"/><circle cx="-79" cy="-85" r="3.500" fill="#7a4a3c"/><circle cx="-63" cy="-85" r="3.500" fill="#7a4a3c"/><g class="eyes"><circle cx="-86" cy="-116" r="5" fill="#241812"/><circle cx="-54" cy="-116" r="5" fill="#241812"/></g>`;
export const sheep = (): string =>
	`<path d="M-24-20V-3M-8-18V-3M22-18V-3M36-20V-3" stroke="#4a4038" stroke-width="8" stroke-linecap="round"/><g fill="#f7f2e6"><circle cx="-22" cy="-42" r="21"/><circle cx="0" cy="-52" r="24"/><circle cx="24" cy="-50" r="22"/><circle cx="38" cy="-36" r="18"/><circle cx="10" cy="-32" r="22"/><circle cx="-14" cy="-30" r="18"/></g><path d="M-52-62C-50-76-30-78-26-64-24-48-34-36-42-36-50-38-54-50-52-62Z" fill="#4a4038"/><path d="M-28-64l14-6-6 12Z" fill="#4a4038"/><circle cx="-43" cy="-58" r="2.600" fill="#fff"/>`;
export const rabbit = (fur = "#d8c4a6", dark = "#b79a72"): string =>
	`<circle cx="46" cy="-20" r="11" fill="#fff"/><path d="M-22-6C-30-42 0-56 24-50 48-44 54-14 42-2Z" fill="${fur}"/><path d="M8-3H40M-26-3H-6" stroke="${dark}" stroke-width="10" stroke-linecap="round"/><path d="M-16-70C-24-92-18-112-10-114-4-104-4-84-8-68ZM-6-68C-6-92 4-110 12-108 16-98 8-78 2-66Z" fill="${dark}"/><path d="M-42-50C-40-70-20-76-6-70 8-64 8-44-4-36-18-30-42-34-42-50Z" fill="${fur}"/><circle cx="-41" cy="-52" r="3.500" fill="#b56a66"/><g class="eyes"><circle cx="-20" cy="-56" r="4.500" fill="#2a1d16"/></g><path d="M-38-46l-16-2M-38-43l-15 4" stroke="#8d7450" stroke-width="2"/>`;
export const guineaPig = (fur = "#c98a4a", patch = "#fbf3e4"): string =>
	`<path d="M-30-3h12M20-3h12" stroke="#a86f38" stroke-width="8" stroke-linecap="round"/><path d="M-56-22C-54-48-22-54 6-50 42-48 54-26 46-4 20 2-34 2-46-4-54-8-58-14-56-22Z" fill="${fur}"/><path d="M-10-52C0-34 0-16-8-1-22 0-34-1-40-3-28-16-26-38-28-50Z" fill="${patch}"/><path d="M-32-48C-34-60-20-62-16-52-18-44-28-42-32-48Z" fill="#8f5a33"/><circle cx="-56" cy="-22" r="4" fill="#a5605a"/><g class="eyes"><circle cx="-41" cy="-31" r="4.500" fill="#241812"/></g>`;
/** A clump of dead leaves. */
export const leafPile = (w = 130): string =>
	`<path d="M${-w / 2} 0C${-w * 0.42} ${-w * 0.36} ${-w * 0.14} ${-w * 0.46} 0 ${-w * 0.46}S${w * 0.42} ${-w * 0.34} ${w / 2} 0Z" fill="#9b6233"/>${[
		[-0.3, -0.12, 20, "#c98838"],
		[-0.12, -0.26, -30, "#b5562c"],
		[0.1, -0.32, 50, "#d9a53f"],
		[0.26, -0.14, -60, "#c4702f"],
		[-0.02, -0.08, 80, "#d18f3a"],
		[0.36, -0.04, 10, "#a84f2a"],
		[-0.4, -0.02, -40, "#d9a53f"],
	]
		.map(([x, y, turn, colour]) =>
			at(w * Number(x), w * Number(y), simpleLeaf(26, 11, String(colour)), 1, Number(turn)),
		)
		.join("")}`;
export const hedge = (w = 200, colour = "#4f8a45"): string =>
	`<path d="M${-w / 2} 0V-34a26 26 0 0 1 30-26 30 30 0 0 1 ${w * 0.22}-14 34 34 0 0 1 ${w * 0.26} 0 30 30 0 0 1 ${w * 0.2} 12 26 26 0 0 1 ${w * 0.32 - 30} 30V0Z" fill="${colour}"/><g fill="#fff" opacity=".18"><circle cx="${-w * 0.2}" cy="-48" r="9"/><circle cx="${w * 0.12}" cy="-54" r="11"/></g><g fill="#c43a49"><circle cx="${-w * 0.32}" cy="-24" r="5"/><circle cx="${-w * 0.05}" cy="-34" r="5"/><circle cx="${w * 0.24}" cy="-28" r="5"/><circle cx="${w * 0.36}" cy="-14" r="5"/></g>`;
