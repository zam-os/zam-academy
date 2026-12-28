// The people on the journey and in the stories, drawn from a few shapes.
// A figure stands on the origin (its feet) and is about 200 units tall.

export type Mood = "happy" | "sing" | "worried" | "think";
type Hair = "curls" | "ponytail" | "long" | "short" | "bun" | "bob";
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
	lea: { skin: "#f0c29e", shade: "#d9a278", hair: "#4a2a1c", style: "bob", top: "#1c7c7d", trim: "#135a5c", legs: "#334766", shoes: "#f4b942" },
	sam: { skin: "#9e6b48", shade: "#825435", hair: "#1e1717", style: "curls", top: "#d96a38", trim: "#b34f23", legs: "#374f63", shoes: "#f7f3ea" },
	lina: { skin: "#d9a070", shade: "#bd8453", hair: "#2b1b18", style: "curls", top: "#e9574b", trim: "#c23f36", legs: "#34507a", shoes: "#f7f3ea" },
	noe: { skin: "#f3c9a5", shade: "#dda87e", hair: "#6b4a2a", style: "short", top: "#2f7fb5", trim: "#22628d", legs: "#4c5a46", shoes: "#f2b632" },
	zoe: { skin: "#f8d8bd", shade: "#e6b592", hair: "#c65a2c", style: "ponytail", top: "#4f9a55", trim: "#397a40", legs: "#5a4a6f", shoes: "#f7f3ea" },
	nathalie: { skin: "#8a5a3c", shade: "#6f442a", hair: "#1c1414", style: "bun", top: "#f2b632", trim: "#cf9218", legs: "#33506b", shoes: "#f0ece2" },
	leo: { skin: "#f6cfae", shade: "#e5af88", hair: "#d9a441", style: "short", top: "#7fae5c", trim: "#5f8d3f", legs: "#46505f", shoes: "#3a3a44" },
	paul: { skin: "#d6a074", shade: "#b98257", hair: "#2a1c16", style: "short", top: "#4f7d5a", trim: "#3a6044", legs: "#46424f", shoes: "#3a3a44" },
	ines: { skin: "#cf9464", shade: "#b1794b", hair: "#2b1b18", style: "long", top: "#8f5aa8", trim: "#70428a", legs: "#3f4d6b", shoes: "#3a3a44" },
	nina: { skin: "#f4ccb0", shade: "#dda986", hair: "#5a3222", style: "ponytail", top: "#c74c6b", trim: "#9e3652", legs: "#384e6e", shoes: "#f7f3ea" },
	jade: { skin: "#e6ba94", shade: "#ca9970", hair: "#241d26", style: "long", top: "#3a8c7a", trim: "#29695b", legs: "#48445c", shoes: "#f2c24a" },
	petit: { skin: "#f3cdaa", shade: "#dba982", hair: "#b98a4a", style: "bun", top: "#fbf7ee", trim: "#d9d0bd", legs: "#5b6d8f", shoes: "#2f2a3a" },
	morel: { skin: "#efc6a2", shade: "#d6a57b", hair: "#5b4636", style: "short", top: "#33466f", trim: "#243352", legs: "#2f3547", shoes: "#23232c", glasses: true },
	martin: { skin: "#c08552", shade: "#a06a3b", hair: "#3a2418", style: "ponytail", top: "#3f8f93", trim: "#2c6d71", legs: "#4a4458", shoes: "#2f2a3a", glasses: true },
	ben: { skin: "#f4d0b0", shade: "#e0ac86", hair: "#4a3528", style: "short", top: "#e0913a", trim: "#b86f22", legs: "#3f4d6b", shoes: "#f7f3ea" },
} satisfies Record<string, Look>;

/** Shown above everything the figures say. */
export const NAMES: Record<keyof typeof LOOKS, string> = {
	lea: "Léa",
	sam: "Sam",
	lina: "Lina",
	noe: "Noé",
	zoe: "Zoé",
	nathalie: "Nathalie",
	leo: "Léo",
	paul: "Paul",
	ines: "Inès",
	nina: "Nina",
	jade: "Jade",
	petit: "Madame Petit",
	morel: "Monsieur Morel",
	martin: "Madame Martin",
	ben: "Ben",
};
export type Who = keyof typeof LOOKS;

const CAP =
	"M-26 3C-31-34-8-40 2-39 25-39 31-17 26 3 22-9 13-19 0-19-11-18-21-10-26 3Z";

function hairBehind(look: Look): string {
	if (look.style === "ponytail")
		return `<path d="M10-26C42-38 56-4 40 28 37 10 30-2 16-8Z" fill="${look.hair}"/>`;
	if (look.style === "long")
		return `<path d="M-29 0C-33-38 33-38 29 0L33 44C18 52-18 52-33 44Z" fill="${look.hair}"/>`;
	if (look.style === "bob")
		return `<path d="M-30-2C-34-36 34-36 30-2L31 24C16 28-16 28-31 24Z" fill="${look.hair}"/>`;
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
	if (look.style === "bob")
		return `<path d="M-27 2C-32-35-6-41 8-38 27-34 32-12 27 2 22-12 10-16-4-16-14-14-22-8-27 2Z" fill="${look.hair}"/>`;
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
}
export function figure(who: Who, pose: Pose = {}): string {
	const look: Look = LOOKS[who];
	const left = pose.left ?? [-38, -92, -32, -68];
	const right = pose.right ?? [38, -92, 32, -68];
	const arm = (from: number, [ex, ey, hx, hy]: Arm) =>
		`<path d="M${from}-116Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${look.trim}" stroke-width="14" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="7.5" fill="${look.skin}"/>`;
	const legs = pose.seated
		? `<path d="M-10-62H-34V-8M10-62H-12V-8" fill="none" stroke="${look.legs}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46-6h20M-24-6h20" stroke="${look.shoes}" stroke-width="12" stroke-linecap="round"/>`
		: `<path d="M-11-64V-12M11-64V-12" stroke="${look.legs}" stroke-width="19" stroke-linecap="round"/><path d="M-19-5h13M6-5h13" stroke="${look.shoes}" stroke-width="12" stroke-linecap="round"/>`;
	return `<g class="figure ${pose.className ?? ""}">${legs}<rect x="-6" y="-140" width="12" height="20" fill="${look.shade}"/><path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-58C12-52-12-52-25-58Z" fill="${look.top}"/><path d="M-9-130Q0-120 9-130" fill="none" stroke="${look.trim}" stroke-width="4"/>${arm(-23, left)}${arm(23, right)}<g transform="translate(0 -160)"><g class="head">${head(who, pose.mood, pose.glance)}</g></g>${pose.holds ?? ""}</g>`;
}

/** The small portrait next to a speech bubble. */
export function portrait(who: Who, mood: Mood = "happy"): string {
	const look: Look = LOOKS[who];
	const bg = who === "sam" ? "#f6d8b8" : who === "lea" ? "#c8e6e2" : who === "noe" ? "#cfe4f4" : "#fbe3bd";
	return `<svg class="portrait" viewBox="-50 -54 100 100" aria-hidden="true"><circle r="48" fill="${bg}" cy="-4"/><clipPath id="p-${who}"><path d="M-60-80H60V-4A48 48 0 0 1-60-4Z"/><circle r="48" cy="-4"/></clipPath><g clip-path="url(#p-${who})"><path d="M-36 60C-36 32-20 28 0 28S36 32 36 60Z" fill="${look.top}"/><rect x="-7" y="16" width="14" height="18" fill="${look.shade}"/><g class="head">${head(who, mood)}</g></g></svg>`;
}
