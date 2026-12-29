// The people of the research camp, drawn from a few shapes.
// A figure stands on the origin (its feet) and is about 200 units tall.

export type Mood = "happy" | "wow" | "worried" | "think";
type Hair = "curls" | "ponytail" | "long" | "bun" | "short" | "braids";
interface Look {
	skin: string;
	shade: string;
	hair: string;
	style: Hair;
	top: string;
	trim: string;
	legs: string;
	shoes: string;
	glasses?: boolean;
	/** A hat against the sun. */
	hat?: string;
	beard?: true;
	/** Behind the head in a small portrait. */
	ring: string;
}
export const LOOKS = {
	/** The two from the research station, a year older. */
	romy: {
		skin: "#f7d3b5",
		shade: "#e2ac85",
		hair: "#b4552d",
		style: "braids",
		top: "#e2b53a",
		trim: "#b98a18",
		legs: "#4a5a7a",
		shoes: "#3f7d5a",
		glasses: true,
		ring: "#fbe3bd",
	},
	malik: {
		skin: "#9a6540",
		shade: "#7d4e2e",
		hair: "#1f1715",
		style: "curls",
		top: "#3b82a8",
		trim: "#29627f",
		legs: "#6b5a45",
		shoes: "#f0953a",
		ring: "#cfe8e4",
	},
	/** New in the camp: asks what others only think. */
	emil: {
		skin: "#f3cba5",
		shade: "#dca87b",
		hair: "#d9b25a",
		style: "short",
		top: "#8f5aa0",
		trim: "#6d3f7d",
		legs: "#4f5b4a",
		shoes: "#7a4a2c",
		ring: "#e6dcf0",
	},
	/** Leads the camp. */
	arzu: {
		skin: "#dba67c",
		shade: "#bd865c",
		hair: "#2c211f",
		style: "bun",
		top: "#3f8f7b",
		trim: "#2a6d5d",
		legs: "#46505f",
		shoes: "#2f2a3a",
		ring: "#dfeecb",
	},
	/** A doctor for children: answers questions in the reading tent. */
	okafor: {
		skin: "#7d4e2e",
		shade: "#5f3a21",
		hair: "#1c1414",
		style: "bun",
		top: "#e9edf0",
		trim: "#b9c4cb",
		legs: "#3f4a6a",
		shoes: "#2f2a3a",
		glasses: true,
		ring: "#f6d9cc",
	},
	/** Looks after the pond. */
	wimmer: {
		skin: "#f0c39b",
		shade: "#d9a274",
		hair: "#a9a39a",
		style: "short",
		top: "#6d7f4a",
		trim: "#4e5e32",
		legs: "#4c5a46",
		shoes: "#3a2f28",
		hat: "#8a6a3c",
		beard: true,
		ring: "#d5e6ef",
	},
	/** Has the vegetable garden. */
	brandl: {
		skin: "#f7d9be",
		shade: "#e0b48e",
		hair: "#8a4a2c",
		style: "long",
		top: "#c2566a",
		trim: "#96394c",
		legs: "#5a6b52",
		shoes: "#3f7d5a",
		ring: "#f8dfe2",
	},
	/** Two invented teenagers for the lessons about growing up. */
	lia: {
		skin: "#e6b48c",
		shade: "#cc9668",
		hair: "#4a2f24",
		style: "long",
		top: "#5f8fbf",
		trim: "#426f9c",
		legs: "#4a4f63",
		shoes: "#8a4a5a",
		ring: "#dce8f4",
	},
	noah: {
		skin: "#f0c8a4",
		shade: "#d8a87e",
		hair: "#6b4a2c",
		style: "short",
		top: "#5f9a6a",
		trim: "#437a4e",
		legs: "#4a4f63",
		shoes: "#3a4a5a",
		ring: "#dcefe0",
	},
} satisfies Record<string, Look>;
export type Who = keyof typeof LOOKS;
/** Shown above everything the figures say. */
export const NAMES: Record<Who, string> = {
	romy: "Romy",
	malik: "Malik",
	emil: "Emil",
	arzu: "Arzu",
	okafor: "Dr. Okafor",
	wimmer: "Herr Wimmer",
	brandl: "Frau Brandl",
	lia: "Lia",
	noah: "Noah",
};

const CAP =
	"M-26 3C-31-34-8-40 2-39 25-39 31-17 26 3 22-9 13-19 0-19-11-18-21-10-26 3Z";

function hairBehind(look: Look): string {
	if (look.style === "ponytail")
		return `<path d="M10-26C42-38 56-4 40 28 37 10 30-2 16-8Z" fill="${look.hair}"/>`;
	if (look.style === "long")
		return `<path d="M-29 0C-33-38 33-38 29 0L33 44C18 52-18 52-33 44Z" fill="${look.hair}"/>`;
	if (look.style === "braids")
		return `<path d="M-24 6C-36 14-38 30-33 44M24 6C36 14 38 30 33 44" fill="none" stroke="${look.hair}" stroke-width="10" stroke-linecap="round"/><path d="M-37 36h8M29 36h8" stroke="#d2493f" stroke-width="5" stroke-linecap="round"/>`;
	return "";
}
/** A brimmed hat, drawn over the hair. */
const hatOf = (colour: string): string =>
	`<path d="M-22-14C-22-42 22-42 22-14Z" fill="${colour}"/><ellipse cy="-14" rx="38" ry="8" fill="${colour}"/><path d="M-22-17C-10-12 10-12 22-17V-23C10-18-10-18-22-23Z" fill="#000" opacity=".25"/>`;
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
			.map(
				([x, y, r]) =>
					`<circle cx="${x}" cy="${y}" r="${r}" fill="${look.hair}"/>`,
			)
			.join("");
	if (look.style === "bun")
		return `<circle cy="-42" r="12" fill="${look.hair}"/><path d="${CAP}" fill="${look.hair}"/>`;
	return `<path d="${CAP}" fill="${look.hair}"/>`;
}
const MOUTH: Record<Mood, string> = {
	happy: '<path d="M-8 12Q0 21 8 12" class="face-line"/>',
	wow: '<ellipse cy="15" rx="5.5" ry="6.5" fill="#6b2430"/><path d="M-3 18Q0 15 3 18" fill="#e5808a"/>',
	worried: '<path d="M-7 17Q0 11 7 17" class="face-line"/>',
	think: '<path d="M-4 15Q3 12 8 14" class="face-line"/>',
};

/** Head and hair around the origin, about 60 units tall. */
export function head(who: Who, mood: Mood = "happy", glance = 0): string {
	const look: Look = LOOKS[who];
	const brow = mood === "worried" ? 3 : 0;
	return `${hairBehind(look)}<circle cx="-25" cy="4" r="5.5" fill="${look.shade}"/><circle cx="25" cy="4" r="5.5" fill="${look.shade}"/><rect x="-24" y="-28" width="48" height="56" rx="24" fill="${look.skin}"/><circle cx="-14" cy="11" r="5" fill="#e8705f" opacity=".28"/><circle cx="14" cy="11" r="5" fill="#e8705f" opacity=".28"/>
		<g class="eyes"><ellipse cx="${-9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><ellipse cx="${9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><circle cx="${-8 + glance}" cy=".6" r="1.1" fill="#fff"/><circle cx="${10 + glance}" cy=".6" r="1.1" fill="#fff"/></g>
		<path d="M-14 ${-6 + brow}L-5 ${-7 - brow}M5 ${-7 - brow}L14 ${-6 + brow}" class="face-line" stroke-width="2"/>${MOUTH[mood]}${hairFront(look)}${
			look.glasses
				? '<g fill="none" stroke="#33415c" stroke-width="2"><circle cx="-9.5" cy="2.5" r="7.5"/><circle cx="9.5" cy="2.5" r="7.5"/><path d="M-2 2h4"/></g>'
				: ""
		}${look.beard ? `<path d="M-23 8C-22 32-8 36 0 36S22 32 23 8C18 16 12 9 0 9S-18 16-23 8Z" fill="${look.hair}"/><path d="M-6 17Q0 21 6 17" class="face-line"/>` : ""}${look.hat ? hatOf(look.hat) : ""}`;
}

type Arm = [number, number, number, number];
export interface Pose {
	/** Elbow and hand of the left and right arm, measured from the feet. */
	left?: Arm;
	right?: Arm;
	seated?: boolean;
	mood?: Mood;
	glance?: number;
	/** Drawn in front of the body, for example a microphone. */
	holds?: string;
	className?: string;
	/** A white coat over the own clothes, for work in the laboratory. */
	coat?: boolean;
}
export function figure(who: Who, pose: Pose = {}): string {
	const own: Look = LOOKS[who];
	const look: Look = pose.coat ? { ...own, trim: "#e3e8ea" } : own;
	const coat = pose.coat
		? '<path d="M-9-130C-22-129-28-124-29-112L-30-40H-7L-4-92ZM9-130C22-129 28-124 29-112L30-40H7L4-92Z" fill="#fbfcfb" stroke="#cdd6d8" stroke-width="2"/><path d="M-9-130L-4-92-15-112ZM9-130L4-92 15-112Z" fill="#e3e8ea"/>'
		: "";
	const left = pose.left ?? [-38, -92, -32, -68];
	const right = pose.right ?? [38, -92, 32, -68];
	const arm = (from: number, [ex, ey, hx, hy]: Arm) =>
		`<path d="M${from}-116Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${look.trim}" stroke-width="14" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="7.5" fill="${look.skin}"/>`;
	const legs = pose.seated
		? `<path d="M-10-62H-34V-8M10-62H-12V-8" fill="none" stroke="${look.legs}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46-6h20M-24-6h20" stroke="${look.shoes}" stroke-width="12" stroke-linecap="round"/>`
		: `<path d="M-11-64V-12M11-64V-12" stroke="${look.legs}" stroke-width="19" stroke-linecap="round"/><path d="M-19-5h13M6-5h13" stroke="${look.shoes}" stroke-width="12" stroke-linecap="round"/>`;
	return `<g class="figure ${pose.className ?? ""}">${legs}<rect x="-6" y="-140" width="12" height="20" fill="${look.shade}"/><path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-58C12-52-12-52-25-58Z" fill="${look.top}"/><path d="M-9-130Q0-120 9-130" fill="none" stroke="${look.trim}" stroke-width="4"/>${coat}${arm(-23, left)}${arm(23, right)}<g transform="translate(0 -160)"><g class="head">${head(who, pose.mood, pose.glance)}</g></g>${pose.holds ?? ""}</g>`;
}

/** The small portrait next to a speech bubble. */
export function portrait(who: Who, mood: Mood = "happy"): string {
	const look: Look = LOOKS[who];
	return `<svg class="portrait" viewBox="-50 -54 100 100" aria-hidden="true"><circle r="48" fill="${look.ring}" cy="-4"/><clipPath id="p-${who}"><path d="M-60-80H60V-4A48 48 0 0 1-60-4Z"/><circle r="48" cy="-4"/></clipPath><g clip-path="url(#p-${who})"><path d="M-36 60C-36 32-20 28 0 28S36 32 36 60Z" fill="${look.top}"/><rect x="-7" y="16" width="14" height="18" fill="${look.shade}"/><g class="head">${head(who, mood)}</g></g></svg>`;
}
