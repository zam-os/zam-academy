// The people of GPG 6 Mittelschule: Samira (12) and Toni (11) continue their
// journey from Grade 5, joined by figures from medieval life, travels, and the
// local community. A figure stands on the origin (its feet), ~200 units tall.

export type Mood = "happy" | "talk" | "worried" | "think" | "angry";
type Hair =
	| "curls"
	| "ponytail"
	| "long"
	| "short"
	| "bun"
	| "bald"
	| "tonsure"
	| "veil"
	| "hood"
	| "turban";
type Robe = "modern" | "robe" | "dress" | "tunic" | "cloak" | "armour";
interface Look {
	skin: string;
	shade: string;
	hair: string;
	style: Hair;
	robe: Robe;
	top: string;
	trim: string;
	legs?: string;
	shoes?: string;
	beard?: true;
	glasses?: true;
	crown?: true;
	hat?: "cap" | "beret" | "sailor" | "helmet";
}
export const LOOKS = {
	/** The two companions continuing from GPG 5. */
	samira: {
		skin: "#c98f63",
		shade: "#a8714a",
		hair: "#241a18",
		style: "ponytail",
		robe: "modern",
		top: "#f2a53a",
		trim: "#d0801c",
		legs: "#3f5a86",
		shoes: "#c23a2b",
	},
	toni: {
		skin: "#f7d3b5",
		shade: "#e2ac85",
		hair: "#a8602c",
		style: "curls",
		robe: "modern",
		top: "#2f8f8b",
		trim: "#1f6f6c",
		legs: "#5a4a3a",
		shoes: "#f2c14a",
		glasses: true,
	},
	/** Present-day voices (Europe, tourism, home, town hall). */
	mayor: {
		skin: "#eec097",
		shade: "#d79f70",
		hair: "#6e4e3a",
		style: "bun",
		robe: "modern",
		top: "#2f5fa8",
		trim: "#1f447a",
		legs: "#364152",
		shoes: "#2a2430",
		glasses: true,
	},
	neighbor: {
		skin: "#f0c39b",
		shade: "#d9a274",
		hair: "#8d8790",
		style: "short",
		robe: "modern",
		top: "#5f7f5a",
		trim: "#46623f",
		legs: "#4a4458",
		shoes: "#3a2f28",
		beard: true,
	},
	host: {
		skin: "#dba67c",
		shade: "#bd865c",
		hair: "#3a2620",
		style: "long",
		robe: "modern",
		top: "#c85a3a",
		trim: "#9a3f24",
		legs: "#3f4a6a",
		shoes: "#3a2f28",
	},
	guide: {
		skin: "#c98f63",
		shade: "#a8714a",
		hair: "#241a18",
		style: "short",
		robe: "modern",
		top: "#3f7d58",
		trim: "#285a3c",
		legs: "#5a5042",
		shoes: "#3a2f28",
	},
	pupil: {
		skin: "#dba67c",
		shade: "#bd865c",
		hair: "#2c211f",
		style: "long",
		robe: "modern",
		top: "#b84f78",
		trim: "#8a3356",
		legs: "#3f4a6a",
		shoes: "#fffdf6",
	},
	granny: {
		skin: "#f3cba5",
		shade: "#dca87b",
		hair: "#dedae2",
		style: "bun",
		robe: "modern",
		top: "#6d8fb0",
		trim: "#4d6d8c",
		legs: "#5a5560",
		shoes: "#3a2f28",
		glasses: true,
	},
	/** Medieval & early modern figures. */
	duke: {
		skin: "#eec097",
		shade: "#d79f70",
		hair: "#5a3c24",
		style: "short",
		robe: "cloak",
		top: "#9c2f2f",
		trim: "#e0a92e",
		beard: true,
		crown: true,
	},
	guard: {
		skin: "#e8b88e",
		shade: "#c99668",
		hair: "#4a3220",
		style: "short",
		robe: "armour",
		top: "#7c8796",
		trim: "#525b68",
		hat: "helmet",
	},
	abbot: {
		skin: "#eec097",
		shade: "#d79f70",
		hair: "#7a6f66",
		style: "tonsure",
		robe: "robe",
		top: "#4e3c30",
		trim: "#c99e3e",
		beard: true,
	},
	abbess: {
		skin: "#f0c39b",
		shade: "#d9a274",
		hair: "#3a2d28",
		style: "veil",
		robe: "robe",
		top: "#3f3a46",
		trim: "#d8cdb4",
	},
	monk: {
		skin: "#e8b88e",
		shade: "#c99668",
		hair: "#5a4230",
		style: "tonsure",
		robe: "robe",
		top: "#6a4f3a",
		trim: "#9a7a5c",
	},
	peasant: {
		skin: "#d9a274",
		shade: "#b87f52",
		hair: "#6b4728",
		style: "short",
		robe: "tunic",
		top: "#b69c6c",
		trim: "#8a6d42",
	},
	baker: {
		skin: "#f0c39b",
		shade: "#d9a274",
		hair: "#7a4a26",
		style: "bun",
		robe: "dress",
		top: "#d9c9a8",
		trim: "#8a5a2b",
	},
	cobbler: {
		skin: "#dba67c",
		shade: "#bd865c",
		hair: "#3c281e",
		style: "bun",
		robe: "dress",
		top: "#6f866a",
		trim: "#8a5a2b",
	},
	merchant: {
		skin: "#eec097",
		shade: "#d79f70",
		hair: "#3a2418",
		style: "short",
		robe: "cloak",
		top: "#345f8c",
		trim: "#d8a848",
		hat: "beret",
		beard: true,
	},
	scholar: {
		skin: "#b57444",
		shade: "#94592f",
		hair: "#1f1714",
		style: "turban",
		robe: "robe",
		top: "#2f6b7a",
		trim: "#e0b84c",
		beard: true,
	},
	sailor: {
		skin: "#d9a274",
		shade: "#b87f52",
		hair: "#2a1d16",
		style: "short",
		robe: "tunic",
		top: "#2f5a8a",
		trim: "#c8693c",
		hat: "sailor",
	},
	inka: {
		skin: "#b77d52",
		shade: "#98623b",
		hair: "#1c1414",
		style: "long",
		robe: "tunic",
		top: "#b8452e",
		trim: "#e0a92e",
	},
	reformer: {
		skin: "#f0c39b",
		shade: "#d9a274",
		hair: "#4c3828",
		style: "short",
		robe: "robe",
		top: "#2f2c36",
		trim: "#5a5464",
		hat: "beret",
	},
} satisfies Record<string, Look>;

export type Who = keyof typeof LOOKS;

export const NAMES: Record<Who, string> = {
	samira: "Samira",
	toni: "Toni",
	mayor: "Bürgermeisterin",
	neighbor: "Nachbar",
	host: "Wirtin",
	guide: "Stadtführer",
	pupil: "Schülerin",
	granny: "Oma",
	duke: "Herzog",
	guard: "Torwache",
	abbot: "Abt",
	abbess: "Äbtissin",
	monk: "Schreiber",
	peasant: "Bauer",
	baker: "Bäckermeisterin",
	cobbler: "Schusterin",
	merchant: "Kaufmann",
	scholar: "Gelehrter",
	sailor: "Steuermann",
	inka: "Bewohner der Anden",
	reformer: "Prediger",
};

const CAP =
	"M-26 3C-31-34-8-40 2-39 25-39 31-17 26 3 22-9 13-19 0-19-11-18-21-10-26 3Z";

function hairBehind(look: Look): string {
	if (look.style === "ponytail")
		return `<path d="M10-26C42-38 56-4 40 28 37 10 30-2 16-8Z" fill="${look.hair}"/>`;
	if (look.style === "long")
		return `<path d="M-29 0C-33-38 33-38 29 0L33 40C18 48-18 48-33 40Z" fill="${look.hair}"/>`;
	if (look.style === "veil")
		return `<path d="M-32-2C-36-42 36-42 32-2L38 42H-38Z" fill="${look.top}"/>`;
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
	if (look.style === "bald") return "";
	if (look.style === "tonsure")
		return `<path d="M-26-6C-28-22-18-28-14-26C-18-16-18-6-22 2ZM26-6C28-22 18-28 14-26C18-16 18-6 22 2Z" fill="${look.hair}"/>`;
	if (look.style === "veil")
		return `<path d="M-28 2C-30-34 30-34 28 2C20-14-20-14-28 2Z" fill="#fffdf6"/>`;
	if (look.style === "turban")
		return `<path d="M-30-4C-34-44 34-44 30-4C18-14-18-14-30-4Z" fill="#f3ead2"/><path d="M-24-18C-8-28 8-28 24-18M-22-10C-6-20 6-20 22-10" stroke="#c9b48a" stroke-width="3" fill="none"/>`;
	if (look.style === "bun")
		return `<circle cy="-42" r="12" fill="${look.hair}"/><path d="${CAP}" fill="${look.hair}"/>`;
	return `<path d="${CAP}" fill="${look.hair}"/>`;
}
function onTheHead(look: Look): string {
	const parts: string[] = [];
	if (look.crown)
		parts.push(
			'<path d="M-24-22L-20-44-8-32 0-48 8-32 20-44 24-22Z" fill="#e0a92e" stroke="#a67818" stroke-width="2.5"/>',
		);
	if (look.hat === "beret")
		parts.push(
			`<path d="M-30-16C-34-40 34-40 30-16Z" fill="${look.top}"/><path d="M-28-16H28" stroke="${look.trim}" stroke-width="4"/>`,
		);
	if (look.hat === "sailor")
		parts.push(
			'<path d="M-28-14C-24-40 24-40 28-14Z" fill="#c8693c"/><path d="M-30-14H30" stroke="#8f3f28" stroke-width="5"/>',
		);
	if (look.hat === "helmet")
		parts.push(
			'<path d="M-28-6C-32-44 32-44 28-6Z" fill="#8e98a6" stroke="#525b68" stroke-width="3"/><path d="M-32-6H32" stroke="#525b68" stroke-width="5"/>',
		);
	if (look.glasses)
		parts.push(
			'<g fill="none" stroke="#33415c" stroke-width="2"><circle cx="-9.5" cy="2.500" r="7.500"/><circle cx="9.5" cy="2.500" r="7.500"/><path d="M-2 2h4"/></g>',
		);
	return parts.join("");
}
const MOUTH: Record<Mood, string> = {
	happy: '<path d="M-8 12Q0 21 8 12" class="face-line"/>',
	talk: '<ellipse cy="15" rx="5.5" ry="6.5" fill="#6b2430"/><path d="M-3 18Q0 15 3 18" fill="#e5808a"/>',
	worried: '<path d="M-7 17Q0 11 7 17" class="face-line"/>',
	angry: '<path d="M-7 17Q0 11 7 17" class="face-line"/>',
	think: '<path d="M-4 15Q3 12 8 14" class="face-line"/>',
};

/** Head and hair around the origin, about 60 units tall. */
export function head(who: Who, mood: Mood = "happy", glance = 0): string {
	const look: Look = LOOKS[who];
	const brow = mood === "worried" ? 3 : mood === "angry" ? -3 : 0;
	const beard = look.beard
		? `<path d="M-24 4C-22 34-8 40 0 40S22 34 24 4C18 12 12 8 0 8S-18 12-24 4Z" fill="${look.hair}"/>`
		: "";
	return `${hairBehind(look)}<circle cx="-25" cy="4" r="5.5" fill="${look.shade}"/><circle cx="25" cy="4" r="5.5" fill="${look.shade}"/><rect x="-24" y="-28" width="48" height="56" rx="24" fill="${look.skin}"/>${beard}<circle cx="-14" cy="11" r="5" fill="#e8705f" opacity=".28"/><circle cx="14" cy="11" r="5" fill="#e8705f" opacity=".28"/>
		<g class="eyes"><ellipse cx="${-9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><ellipse cx="${9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><circle cx="${-8 + glance}" cy=".6" r="1.1" fill="#fff"/><circle cx="${10 + glance}" cy=".6" r="1.1" fill="#fff"/></g>
		<path d="M-14 ${-6 + brow}L-5 ${-7 - brow}M5 ${-7 - brow}L14 ${-6 + brow}" class="face-line" stroke-width="2"/>${MOUTH[mood]}${hairFront(look)}${onTheHead(look)}`;
}

type Arm = [number, number, number, number];
export interface Pose {
	left?: Arm;
	right?: Arm;
	seated?: boolean;
	mood?: Mood;
	glance?: number;
	holds?: string;
	className?: string;
}

function clothes(look: Look): string {
	const { top, trim, robe } = look;
	if (robe === "modern")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-58C12-52-12-52-25-58Z" fill="${top}"/><path d="M-9-130Q0-120 9-130" fill="none" stroke="${trim}" stroke-width="4"/>`;
	if (robe === "tunic")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L31-42C12-36-12-36-31-42Z" fill="${top}"/><path d="M-25-72H25" stroke="${trim}" stroke-width="7"/>`;
	if (robe === "robe")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L33-14C14-6-14-6-33-14Z" fill="${top}"/><path d="M-24-76H24" stroke="${trim}" stroke-width="6"/>`;
	if (robe === "cloak")
		return `<path d="M-32-112C-30-128-12-130 0-130S30-128 32-112L38-20C14-12-14-12-38-20Z" fill="${top}"/><path d="M-12-126L0-20L12-126" fill="none" stroke="${trim}" stroke-width="6"/>`;
	if (robe === "dress")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L22-94 34-14C14-6-14-6-34-14L-22-94Z" fill="${top}"/><path d="M-22-90H22" stroke="${trim}" stroke-width="6"/>`;
	return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-72 30-42C12-36-12-36-30-42L-25-72Z" fill="${top}"/><path d="M-25-102H25M-25-88H25M-24-74H24" stroke="${trim}" stroke-width="4"/>`;
}

export function figure(who: Who, pose: Pose = {}): string {
	const look: Look = LOOKS[who];
	const left = pose.left ?? [-38, -92, -32, -68];
	const right = pose.right ?? [38, -92, 32, -68];
	const sleeve = look.robe === "modern" ? look.trim : look.top;
	const arm = (from: number, [ex, ey, hx, hy]: Arm) =>
		`<path d="M${from}-116Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${sleeve}" stroke-width="14" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="7.500" fill="${look.skin}"/>`;
	const cloth = look.legs ?? "#5c4d3c";
	const shoe = look.shoes ?? "#5c3d22";
	const legs = pose.seated
		? `<path d="M-10-62H-34V-8M10-62H-12V-8" fill="none" stroke="${cloth}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46-6h20M-24-6h20" stroke="${shoe}" stroke-width="11" stroke-linecap="round"/>`
		: `<path d="M-11-64V-12M11-64V-12" stroke="${cloth}" stroke-width="19" stroke-linecap="round"/><path d="M-19-5h13M6-5h13" stroke="${shoe}" stroke-width="11" stroke-linecap="round"/>`;
	return `<g class="figure ${pose.className ?? ""}">${legs}<rect x="-6" y="-140" width="12" height="20" fill="${look.shade}"/>${clothes(look)}${arm(-23, left)}${arm(23, right)}<g transform="translate(0 -160)"><g class="head">${head(who, pose.mood, pose.glance)}</g></g>${pose.holds ?? ""}</g>`;
}

/** The small portrait next to a speech bubble. */
export function portrait(who: Who, mood: Mood = "happy"): string {
	const look: Look = LOOKS[who];
	return `<svg class="portrait" viewBox="-50 -54 100 100" aria-hidden="true"><circle r="48" fill="${who === "toni" ? "#cfe8e4" : "#fbe3bd"}" cy="-4"/><clipPath id="p-${who}"><path d="M-60-80H60V-4A48 48 0 0 1-60-4Z"/><circle r="48" cy="-4"/></clipPath><g clip-path="url(#p-${who})"><path d="M-36 60C-36 32-20 28 0 28S36 32 36 60Z" fill="${look.top}"/><path d="M-10 29Q0 40 10 29" fill="none" stroke="${look.trim}" stroke-width="5"/><rect x="-7" y="16" width="14" height="16" fill="${look.shade}"/><g class="head">${head(who, mood)}</g></g></svg>`;
}
