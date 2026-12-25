// The people on the journey and in the stories, drawn from a few shapes.
// A figure stands on the origin (its feet) and is about 200 units tall.

export type Mood = "happy" | "sing" | "worried" | "think";
type Hair = "curls" | "ponytail" | "long" | "short" | "bun";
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
}
export const LOOKS = {
	mia: { skin: "#f6cfae", shade: "#e5af88", hair: "#8a4b2a", style: "ponytail", top: "#f2b632", trim: "#d8951a", legs: "#34507a", shoes: "#f7f3ea" },
	conor: { skin: "#f7d6ba", shade: "#e2b18c", hair: "#3a2620", style: "curls", top: "#4f9a55", trim: "#397a40", legs: "#4a4f66", shoes: "#f0ece2" },
	owen: { skin: "#8a5a3c", shade: "#6f442a", hair: "#1c1414", style: "short", top: "#e07a3a", trim: "#bd5d22", legs: "#33415c", shoes: "#f0ece2" },
	peter: { skin: "#f0c39b", shade: "#d9a274", hair: "#6b3b24", style: "curls", top: "#7a86cc", trim: "#5965a8", legs: "#3f4d6b", shoes: "#f7f3ea" },
	sam: { skin: "#f0c39b", shade: "#d9a274", hair: "#3a2418", style: "short", top: "#5b8fd0", trim: "#3f6fae", legs: "#5b5148", shoes: "#f7f3ea" },
	ruby: { skin: "#f0c39b", shade: "#d9a274", hair: "#7a4326", style: "ponytail", top: "#f2a33a", trim: "#cc7f1c", legs: "#2f5d63", shoes: "#f7f3ea" },
	taylor: { skin: "#f3cdaa", shade: "#dba982", hair: "#b98a4a", style: "bun", top: "#3f7a8c", trim: "#2c5d6d", legs: "#46505f", shoes: "#2f2a3a" },
	paul: { skin: "#b77d52", shade: "#98623b", hair: "#2a1c16", style: "short", top: "#4f7d5a", trim: "#3a6044", legs: "#46424f", shoes: "#3a3a44" },
	grace: { skin: "#f3cdaa", shade: "#dba982", hair: "#e6e2ea", style: "bun", top: "#c96a8a", trim: "#a44e6d", legs: "#6a5a7f", shoes: "#5a4032", glasses: true },
	kenji: { skin: "#f1cda4", shade: "#d8ab7c", hair: "#1f1a1e", style: "short", top: "#fffdf6", trim: "#d2423a", legs: "#2e4a68", shoes: "#e9574b" },
	anna: { skin: "#f6d2b4", shade: "#e0b08a", hair: "#b5652c", style: "long", top: "#3f9aa8", trim: "#2b7480", legs: "#5a4a6f", shoes: "#f7f3ea" },
	lucy: { skin: "#f6d2b4", shade: "#e0b08a", hair: "#b5652c", style: "ponytail", top: "#e27d95", trim: "#bf5a73", legs: "#34507a", shoes: "#f7f3ea" },
	tom: { skin: "#f6d2b4", shade: "#e0b08a", hair: "#b5652c", style: "curls", top: "#7fae5c", trim: "#5f8d3f", legs: "#46505f", shoes: "#e9574b" },
	nora: { skin: "#8a5a3c", shade: "#6f442a", hair: "#1c1414", style: "bun", top: "#f2a33a", trim: "#cc7f1c", legs: "#2f5d63", shoes: "#f7f3ea" },
	jack: { skin: "#f3c9a5", shade: "#dda87e", hair: "#c65a2c", style: "curls", top: "#5b8fd0", trim: "#3f6fae", legs: "#5b5148", shoes: "#f0ece2" },
	sarah: { skin: "#f6d2b4", shade: "#e0b08a", hair: "#8a4b2a", style: "bun", top: "#c96a8a", trim: "#a44e6d", legs: "#3f4d6b", shoes: "#3a3a44" },
	green: { skin: "#f3cdaa", shade: "#dba982", hair: "#d9d6de", style: "short", top: "#4f7d5a", trim: "#3a6044", legs: "#5b5148", shoes: "#5a4032", glasses: true },
} satisfies Record<string, Look>;
export type Who = keyof typeof LOOKS;
/** Shown above everything the figures say. */
export const NAMES: Record<Who, string> = {
	mia: "Mia",
	conor: "Conor",
	owen: "Owen",
	peter: "Peter",
	sam: "Sam",
	ruby: "Ruby",
	taylor: "Mrs Taylor",
	paul: "Paul",
	grace: "Grandma Grace",
	kenji: "Kenji",
	anna: "Anna",
	lucy: "Lucy",
	tom: "Tom",
	nora: "Nora",
	jack: "Jack",
	sarah: "Sarah",
	green: "Mr Green",
};

const CAP =
	"M-26 3C-31-34-8-40 2-39 25-39 31-17 26 3 22-9 13-19 0-19-11-18-21-10-26 3Z";

function hairBehind(look: Look): string {
	if (look.style === "ponytail")
		return `<path d="M10-26C42-38 56-4 40 28 37 10 30-2 16-8Z" fill="${look.hair}"/>`;
	if (look.style === "long")
		return `<path d="M-29 0C-33-38 33-38 29 0L33 44C18 52-18 52-33 44Z" fill="${look.hair}"/>`;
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
			.map(
				([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${look.hair}"/>`,
			)
			.join("");
	if (look.style === "short")
		return `<path d="M-26-1C-32-34-6-41 9-37 27-34 31-14 26 1 23-10 17-16 9-17-3-9-15-12-20-13-24-10-25-5-26-1Z" fill="${look.hair}"/>`;
	if (look.style === "bun")
		return `<circle cy="-42" r="12" fill="${look.hair}"/><path d="${CAP}" fill="${look.hair}"/>`;
	return `<path d="${CAP}" fill="${look.hair}"/>`;
}
const MOUTH: Record<Mood, string> = {
	happy: '<path d="M-8 12Q0 21 8 12" class="face-line"/>',
	sing: '<ellipse cy="15" rx="5.5" ry="6.5" fill="#6b2430"/><path d="M-3 18Q0 15 3 18" fill="#e5808a"/>',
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
		}`;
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
	/** Other clothes than usual. */
	wears?: Partial<Pick<Look, "top" | "trim" | "legs" | "shoes">>;
	/** The school uniform: blue jumper, black trousers. */
	uniform?: boolean;
}
export function figure(who: Who, pose: Pose = {}): string {
	const own: Look = LOOKS[who];
	const look: Look = pose.uniform
		? { ...own, top: "#2f66b0", trim: "#234f8c", legs: "#2b2d36", shoes: "#23232c" }
		: { ...own, ...pose.wears };
	const tie = pose.uniform
		? '<path d="M-11-131L0-114 11-131Z" fill="#fff"/><path d="M8-106h12v9q0 5-6 8-6-3-6-8Z" fill="#f2c14a"/>'
		: "";
	const left = pose.left ?? [-38, -92, -32, -68];
	const right = pose.right ?? [38, -92, 32, -68];
	const arm = (from: number, [ex, ey, hx, hy]: Arm) =>
		`<path d="M${from}-116Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${look.trim}" stroke-width="14" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="7.5" fill="${look.skin}"/>`;
	const legs = pose.seated
		? `<path d="M-10-62H-34V-8M10-62H-12V-8" fill="none" stroke="${look.legs}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46-6h20M-24-6h20" stroke="${look.shoes}" stroke-width="12" stroke-linecap="round"/>`
		: `<path d="M-11-64V-12M11-64V-12" stroke="${look.legs}" stroke-width="19" stroke-linecap="round"/><path d="M-19-5h13M6-5h13" stroke="${look.shoes}" stroke-width="12" stroke-linecap="round"/>`;
	return `<g class="figure ${pose.className ?? ""}">${legs}<rect x="-6" y="-140" width="12" height="20" fill="${look.shade}"/><path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-58C12-52-12-52-25-58Z" fill="${look.top}"/><path d="M-9-130Q0-120 9-130" fill="none" stroke="${look.trim}" stroke-width="4"/>${tie}${arm(-23, left)}${arm(23, right)}<g transform="translate(0 -160)"><g class="head">${head(who, pose.mood, pose.glance)}</g></g>${pose.holds ?? ""}</g>`;
}

/** The small portrait next to a speech bubble. */
export function portrait(who: Who, mood: Mood = "happy"): string {
	const look: Look = LOOKS[who];
	return `<svg class="portrait" viewBox="-50 -54 100 100" aria-hidden="true"><circle r="48" fill="${who === "sam" ? "#cfe3f5" : "#fbe3bd"}" cy="-4"/><clipPath id="p-${who}"><path d="M-60-80H60V-4A48 48 0 0 1-60-4Z"/><circle r="48" cy="-4"/></clipPath><g clip-path="url(#p-${who})"><path d="M-36 60C-36 32-20 28 0 28S36 32 36 60Z" fill="${look.top}"/><rect x="-7" y="16" width="14" height="18" fill="${look.shade}"/><g class="head">${head(who, mood)}</g></g></svg>`;
}
