// The people of the laboratory, drawn from a few shapes. A figure stands on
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
	/** An open white coat over the shirt. */
	coat?: true;
	/** Safety goggles pushed up on the hair. */
	goggles?: true;
	glasses?: true;
	beard?: true;
	/** Smaller than the others: a younger child. */
	small?: true;
}
export const LOOKS = {
	/** The two companions. */
	nele: { skin: "#f6d0b0", shade: "#dfa983", hair: "#b4532a", style: "plaits", top: "#2f8f8b", trim: "#1f6f6c", legs: "#3f5a86", shoes: "#f2c14a", coat: true, goggles: true },
	tarek: { skin: "#b87c50", shade: "#965f38", hair: "#201817", style: "curls", top: "#e5763a", trim: "#b9541f", legs: "#4a4458", shoes: "#5bb0c9", coat: true, goggles: true },
	/** Friends and family. */
	mila: { skin: "#f6d0b0", shade: "#dfa983", hair: "#c9692f", style: "ponytail", top: "#f2b84b", trim: "#cf8f1e", legs: "#7a5aa8", shoes: "#c23a2b", small: true },
	jonas: { skin: "#f3cba5", shade: "#dca87b", hair: "#e0b050", style: "short", top: "#4d86b8", trim: "#33668f", legs: "#46505f", shoes: "#2f2a3a" },
	ben: { skin: "#f9dcc4", shade: "#e4b594", hair: "#d98a3f", style: "short", top: "#6fae57", trim: "#4c873a", legs: "#3f4a6a", shoes: "#fffdf6" },
	timo: { skin: "#8a5a38", shade: "#6b4227", hair: "#1c1414", style: "short", top: "#c2527e", trim: "#99395f", legs: "#46505f", shoes: "#f2c14a", glasses: true },
	jana: { skin: "#dba67c", shade: "#bd865c", hair: "#2c211f", style: "long", top: "#8a6fc0", trim: "#674d9b", legs: "#46505f", shoes: "#c23a2b" },
	teacher: { skin: "#7d4e2e", shade: "#5f3a21", hair: "#1c1414", style: "bun", top: "#d9a53f", trim: "#a87b1c", legs: "#3a3f55", shoes: "#2f2a3a", coat: true, glasses: true },
} satisfies Record<string, Look>;
export type Who = keyof typeof LOOKS;
/** Shown above everything the figures say. */
export const NAMES: Record<Who, string> = {
	nele: "Nele",
	tarek: "Tarek",
	mila: "Mila",
	jonas: "Jonas",
	ben: "Ben",
	timo: "Timo",
	jana: "Jana",
	teacher: "Frau Adler",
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
			.map(
				([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${look.hair}"/>`,
			)
			.join("");
	if (look.style === "short")
		return `<path d="M-26-1C-32-34-6-41 9-37 27-34 31-14 26 1 23-10 17-16 9-17-3-9-15-12-20-13-24-10-25-5-26-1Z" fill="${look.hair}"/>`;
	if (look.style === "plaits")
		return `<path d="M-26 5C-32-34-8-40 0-39 8-40 32-34 26 5 22-10 10-22 0-26-10-22-22-10-26 5Z" fill="${look.hair}"/>`;
	if (look.style === "bun")
		return `<circle cy="-42" r="12" fill="${look.hair}"/><path d="${CAP}" fill="${look.hair}"/>`;
	return `<path d="${CAP}" fill="${look.hair}"/>`;
}
/** Goggles in front of the eyes, or pushed up on the forehead. */
export const goggles = (up = false): string =>
	`<g transform="translate(0 ${up ? -24 : 2})"><path d="M-27 0H27" stroke="#33415c" stroke-width="5"/><rect x="-21" y="-9" width="42" height="18" rx="9" fill="#bfe6f5" opacity="${up ? 1 : 0.55}"/><rect x="-21" y="-9" width="42" height="18" rx="9" fill="none" stroke="#33415c" stroke-width="3.5"/></g>`;
function onTheHead(look: Look): string {
	if (look.goggles) return goggles(true);
	if (look.glasses)
		return '<g fill="none" stroke="#33415c" stroke-width="2"><circle cx="-9.5" cy="2.5" r="7.5"/><circle cx="9.5" cy="2.5" r="7.5"/><path d="M-2 2h4"/></g>';
	return "";
}
const MOUTH: Record<Mood, string> = {
	happy: '<path d="M-8 12Q0 21 8 12" class="face-line"/>',
	talk: '<ellipse cy="15" rx="5.5" ry="6.5" fill="#6b2430"/><path d="M-3 18Q0 15 3 18" fill="#e5808a"/>',
	worried: '<path d="M-7 17Q0 11 7 17" class="face-line"/>',
	think: '<path d="M-4 15Q3 12 8 14" class="face-line"/>',
};

/** Head and hair around the origin, about 60 units tall. */
export function head(
	who: Who,
	mood: Mood = "happy",
	glance = 0,
	wears?: string,
	hair?: Hair,
): string {
	const look: Look = hair ? { ...LOOKS[who], style: hair } : LOOKS[who];
	const brow = mood === "worried" ? 3 : 0;
	const beard = look.beard
		? `<path d="M-24 4C-22 34-8 40 0 40S22 34 24 4C18 12 12 8 0 8S-18 12-24 4Z" fill="${look.hair}"/>`
		: "";
	return `${hairBehind(look)}<circle cx="-25" cy="4" r="5.5" fill="${look.shade}"/><circle cx="25" cy="4" r="5.5" fill="${look.shade}"/><rect x="-24" y="-28" width="48" height="56" rx="24" fill="${look.skin}"/>${beard}<circle cx="-14" cy="11" r="5" fill="#e8705f" opacity=".28"/><circle cx="14" cy="11" r="5" fill="#e8705f" opacity=".28"/>
		<g class="eyes"><ellipse cx="${-9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><ellipse cx="${9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><circle cx="${-8 + glance}" cy=".6" r="1.1" fill="#fff"/><circle cx="${10 + glance}" cy=".6" r="1.1" fill="#fff"/></g>
		<path d="M-14 ${-6 + brow}L-5 ${-7 - brow}M5 ${-7 - brow}L14 ${-6 + brow}" class="face-line" stroke-width="2"/>${MOUTH[mood]}${hairFront(look)}${wears ?? onTheHead(look)}`;
}

type Arm = [number, number, number, number];
export interface Pose {
	/** Elbow and hand of the left and right arm, measured from the feet. */
	left?: Arm;
	right?: Arm;
	mood?: Mood;
	glance?: number;
	/** Drawn in front of the body, for example a flask. */
	holds?: string;
	/** On the head instead of the usual goggles; empty for nothing. */
	wears?: string;
	/** Another hair style than usual, for example tied back. */
	hair?: Hair;
}
function clothes(look: Look): string {
	const shirt = `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-58C12-52-12-52-25-58Z" fill="${look.top}"/><path d="M-9-130Q0-120 9-130" fill="none" stroke="${look.trim}" stroke-width="4"/>`;
	return look.coat
		? `${shirt}<path d="M-28-112C-27-128-16-130-9-130L-11-40-31-42ZM28-112C27-128 16-130 9-130L11-40 31-42Z" fill="#f6f9fb" stroke="#c5d0d8" stroke-width="2.5"/><path d="M-25-70h9M16-70h9" stroke="#c5d0d8" stroke-width="3"/>`
		: shirt;
}
export function figure(who: Who, pose: Pose = {}): string {
	const look: Look = LOOKS[who];
	const left = pose.left ?? [-38, -92, -32, -68];
	const right = pose.right ?? [38, -92, 32, -68];
	const sleeve = look.coat ? "#e3ebf0" : look.trim;
	const arm = (from: number, [ex, ey, hx, hy]: Arm) =>
		`<path d="M${from}-116Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${sleeve}" stroke-width="14" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="7.5" fill="${look.skin}"/>`;
	const legs = `<path d="M-11-64V-12M11-64V-12" stroke="${look.legs}" stroke-width="19" stroke-linecap="round"/><path d="M-19-5h13M6-5h13" stroke="${look.shoes}" stroke-width="11" stroke-linecap="round"/>`;
	return `<g class="figure" ${look.small ? 'transform="scale(.8)"' : ""}>${legs}<rect x="-6" y="-140" width="12" height="20" fill="${look.shade}"/>${clothes(look)}${arm(-23, left)}${arm(23, right)}<g transform="translate(0 -160)"><g class="head">${head(who, pose.mood, pose.glance, pose.wears, pose.hair)}</g></g>${pose.holds ?? ""}</g>`;
}

/** The small portrait next to a speech bubble. */
export function portrait(who: Who, mood: Mood = "happy"): string {
	const look: Look = LOOKS[who];
	const chest = look.coat ? "#f6f9fb" : look.top;
	return `<svg class="portrait" viewBox="-50 -54 100 100" aria-hidden="true"><circle r="48" fill="${who === "tarek" ? "#d3e6f2" : "#ffe4b8"}" cy="-4"/><clipPath id="p-${who}"><path d="M-60-80H60V-4A48 48 0 0 1-60-4Z"/><circle r="48" cy="-4"/></clipPath><g clip-path="url(#p-${who})"><path d="M-36 60C-36 32-20 28 0 28S36 32 36 60Z" fill="${chest}"/><path d="M-11 28L0 52 11 28Z" fill="${look.top}"/><rect x="-7" y="16" width="14" height="16" fill="${look.shade}"/><g class="head">${head(who, mood)}</g></g></svg>`;
}
