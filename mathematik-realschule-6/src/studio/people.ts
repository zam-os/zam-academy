// The people on the building site, drawn from a few shapes. A figure stands on
// the origin (its feet) and is about 200 units tall.

export type Mood = "happy" | "talk" | "worried" | "think";
type Hair = "plaits" | "curls" | "ponytail" | "long" | "short" | "bun";
interface Look {
	skin: string;
	shade: string;
	hair: string;
	style: Hair;
	top: string;
	trim: string;
	legs: string;
	shoes: string;
	glasses?: true;
	/** The colour of the hard hat; without one the hair shows. */
	helmet?: string;
	beard?: true;
}
const LOOKS = {
	/** The two children who build the town. */
	juna: {
		skin: "#f6d0b0",
		shade: "#dda880",
		hair: "#8a4a22",
		style: "ponytail",
		top: "#2f9d8f",
		trim: "#1f7469",
		legs: "#4a5a7a",
		shoes: "#e0662f",
		helmet: "#f49654",
		glasses: true,
	},
	mika: {
		skin: "#c98f63",
		shade: "#a8714a",
		hair: "#241a17",
		style: "curls",
		top: "#3d81cc",
		trim: "#b55c16",
		legs: "#3f4f63",
		shoes: "#f7f3ea",
		helmet: "#f7f3ea",
	},
	/** Runs the building site. */
	okoye: {
		skin: "#7d4e2e",
		shade: "#5f3a21",
		hair: "#1c1513",
		style: "bun",
		top: "#5b67b5",
		trim: "#434d92",
		legs: "#46505f",
		shoes: "#2f2a3a",
		helmet: "#fffdf6",
		glasses: true,
	},
	/** Drives the crane. */
	novak: {
		skin: "#f0c39b",
		shade: "#d9a274",
		hair: "#a9a39a",
		style: "short",
		top: "#c2503a",
		trim: "#97382a",
		legs: "#4c4a46",
		shoes: "#3a2f28",
		helmet: "#2f8fce",
		beard: true,
	},
	/** Friends and neighbours. */
	lina: {
		skin: "#e8b88e",
		shade: "#cb9468",
		hair: "#3a241c",
		style: "long",
		top: "#d9688a",
		trim: "#b14768",
		legs: "#46505f",
		shoes: "#fffdf6",
	},
	tom: {
		skin: "#f4cda8",
		shade: "#dba87c",
		hair: "#d8a848",
		style: "short",
		top: "#4a7fc0",
		trim: "#336199",
		legs: "#5a4a3c",
		shoes: "#c23a2b",
	},
} satisfies Record<string, Look>;
export type Who = keyof typeof LOOKS;
/** Shown above everything the figures say. */
export const NAMES: Record<Who, string> = {
	juna: "Juna",
	mika: "Mika",
	okoye: "Frau Okoye",
	novak: "Herr Novak",
	lina: "Lina",
	tom: "Tom",
};

const CAP =
	"M-26 3C-31-34-8-40 2-39 25-39 31-17 26 3 22-9 13-19 0-19-11-18-21-10-26 3Z";
function hairBehind(look: Look): string {
	if (look.style === "ponytail")
		return `<path d="M10-26C42-38 56-4 40 28 37 10 30-2 16-8Z" fill="${look.hair}"/>`;
	if (look.style === "long")
		return `<path d="M-29 0C-33-38 33-38 29 0L33 40C18 48-18 48-33 40Z" fill="${look.hair}"/>`;
	if (look.style === "plaits")
		return `<g fill="none" stroke="${look.hair}" stroke-width="13" stroke-linecap="round"><path d="M-25 2C-36 14-36 26-32 40M25 2C36 14 36 26 32 40"/></g><path d="M-37 32h10M27 32h10" stroke="${look.top}" stroke-width="6" stroke-linecap="round"/>`;
	return "";
}
function hairFront(look: Look): string {
	if (look.style === "curls")
		return [
			[-21, -17, 10],
			[-11, -27, 12],
			[4, -30, 12],
			[17, -23, 11],
			[25, -9, 7],
			[-26, -5, 7],
			[-3, -19, 9],
			[10, -18, 8],
		]
			.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${look.hair}"/>`)
			.join("");
	if (look.style === "short")
		return `<path d="M-26-1C-32-34-6-41 9-37 27-34 31-14 26 1 23-10 17-16 9-17-3-9-15-12-20-13-24-10-25-5-26-1Z" fill="${look.hair}"/>`;
	if (look.style === "plaits")
		return `<path d="M-26 5C-32-34-8-40 0-39 8-40 32-34 26 5 22-10 10-22 0-26-10-22-22-10-26 5Z" fill="${look.hair}"/>`;
	if (look.style === "bun")
		return `<circle cy="-42" r="12" fill="${look.hair}"/><path d="${CAP}" fill="${look.hair}"/>`;
	return `<path d="${CAP}" fill="${look.hair}"/>`;
}
const hat = (colour: string): string =>
	`<path d="M-29-10C-31-46 31-46 29-10Z" fill="${colour}"/><path d="M-6-39C-8-30-8-20-7-10H7C8-20 8-30 6-39Z" fill="#fff" opacity=".35"/><path d="M-34-10H34Q36-5 30-4H-30Q-36-5-34-10Z" fill="${colour}"/><path d="M-32-5H32" stroke="#23303f" stroke-width="2" opacity=".35"/>`;
const GLASSES =
	'<g fill="none" stroke="#33415c" stroke-width="2"><circle cx="-9.500" cy="2.500" r="7.500"/><circle cx="9.500" cy="2.500" r="7.500"/><path d="M-2 2h4"/></g>';
const onTheHead = (look: Look): string =>
	`${look.glasses ? GLASSES : ""}${look.helmet ? hat(look.helmet) : ""}`;
const MOUTH: Record<Mood, string> = {
	happy: '<path d="M-8 12Q0 21 8 12" class="face-line"/>',
	talk: '<ellipse cy="15" rx="5.5" ry="6.5" fill="#6b2430"/><path d="M-3 18Q0 15 3 18" fill="#e5808a"/>',
	worried: '<path d="M-7 17Q0 11 7 17" class="face-line"/>',
	think: '<path d="M-4 15Q3 12 8 14" class="face-line"/>',
};

/** Head and hair around the origin, about 60 units tall. */
export function head(who: Who, mood: Mood = "happy", glance = 0): string {
	const look: Look = LOOKS[who];
	const brow = mood === "worried" ? 3 : 0;
	const beard = look.beard
		? `<path d="M-24 4C-22 34-8 40 0 40S22 34 24 4C18 12 12 8 0 8S-18 12-24 4Z" fill="${look.hair}"/>`
		: "";
	return `${hairBehind(look)}<circle cx="-25" cy="4" r="5.5" fill="${look.shade}"/><circle cx="25" cy="4" r="5.5" fill="${look.shade}"/><rect x="-24" y="-28" width="48" height="56" rx="24" fill="${look.skin}"/>${beard}<circle cx="-14" cy="11" r="5" fill="#e8705f" opacity=".28"/><circle cx="14" cy="11" r="5" fill="#e8705f" opacity=".28"/>
		<g class="eyes"><ellipse cx="${-9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><ellipse cx="${9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><circle cx="${-8 + glance}" cy=".6" r="1.1" fill="#fff"/><circle cx="${10 + glance}" cy=".6" r="1.1" fill="#fff"/></g>
		<path d="M-14 ${-6 + brow}L-5 ${-7 - brow}M5 ${-7 - brow}L14 ${-6 + brow}" class="face-line" stroke-width="2"/>${MOUTH[mood]}${hairFront(look)}${onTheHead(look)}`;
}

type Arm = [number, number, number, number];
export interface Pose {
	/** Elbow and hand of the left and right arm, measured from the feet. */
	left?: Arm;
	right?: Arm;
	mood?: Mood;
	glance?: number;
	/** Drawn in front of the body, for example a map. */
	holds?: string;
}
function clothes(look: Look): string {
	return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-58C12-52-12-52-25-58Z" fill="${look.top}"/><path d="M-9-130Q0-120 9-130" fill="none" stroke="${look.trim}" stroke-width="4"/>`;
}
export function figure(who: Who, pose: Pose = {}): string {
	const look: Look = LOOKS[who];
	const left = pose.left ?? [-38, -92, -32, -68];
	const right = pose.right ?? [38, -92, 32, -68];
	const arm = (from: number, [ex, ey, hx, hy]: Arm) =>
		`<path d="M${from}-116Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${look.trim}" stroke-width="14" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="7.5" fill="${look.skin}"/>`;
	const legs = `<path d="M-11-64V-12M11-64V-12" stroke="${look.legs}" stroke-width="19" stroke-linecap="round"/><path d="M-19-5h13M6-5h13" stroke="${look.shoes}" stroke-width="11" stroke-linecap="round"/>`;
	return `<g class="figure">${legs}<rect x="-6" y="-140" width="12" height="20" fill="${look.shade}"/>${clothes(look)}${arm(-23, left)}${arm(23, right)}<g transform="translate(0 -160)"><g class="head">${head(who, pose.mood, pose.glance)}</g></g>${pose.holds ?? ""}</g>`;
}

/** The small portrait next to a speech bubble. */
export function portrait(who: Who, mood: Mood = "happy"): string {
	const look: Look = LOOKS[who];
	return `<svg class="portrait" viewBox="-50 -54 100 100" aria-hidden="true"><circle r="48" fill="${who === "mika" ? "#cfe6f5" : "#ffe4b8"}" cy="-4"/><clipPath id="p-${who}"><path d="M-60-80H60V-4A48 48 0 0 1-60-4Z"/><circle r="48" cy="-4"/></clipPath><g clip-path="url(#p-${who})"><path d="M-36 60C-36 32-20 28 0 28S36 32 36 60Z" fill="${look.top}"/><rect x="-7" y="16" width="14" height="16" fill="${look.shade}"/><g class="head">${head(who, mood)}</g></g></svg>`;
}
