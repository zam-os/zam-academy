// The people of the journey, drawn from a few shapes. A figure stands on the
// origin (its feet) and is about 200 units tall. Clothes of past times are
// simplified after finds and old pictures.

export type Mood = "happy" | "talk" | "worried" | "think" | "angry";
type Hair = "curls" | "ponytail" | "long" | "short" | "bun" | "bald" | "wig" | "scarf";
type Robe = "modern" | "fur" | "kilt" | "robe" | "dress" | "armour";
interface Look {
	skin: string;
	shade: string;
	hair: string;
	style: Hair;
	robe: Robe;
	/** Colour of the clothes, of hem and sleeves, of trousers and shoes. */
	top: string;
	trim: string;
	legs?: string;
	shoes?: string;
	beard?: true;
	glasses?: true;
	crown?: true;
	helmet?: true;
}
export const LOOKS = {
	/** The two companions. */
	samira: { skin: "#c98f63", shade: "#a8714a", hair: "#241a18", style: "ponytail", robe: "modern", top: "#f2a53a", trim: "#d0801c", legs: "#3f5a86", shoes: "#c23a2b" },
	toni: { skin: "#f7d3b5", shade: "#e2ac85", hair: "#a8602c", style: "curls", robe: "modern", top: "#2f8f8b", trim: "#1f6f6c", legs: "#5a4a3a", shoes: "#f2c14a", glasses: true },
	/** The class of today. */
	jonas: { skin: "#f3cba5", shade: "#dca87b", hair: "#e0b050", style: "short", robe: "modern", top: "#4d86b8", trim: "#33668f", legs: "#46505f", shoes: "#2f2a3a" },
	aylin: { skin: "#dba67c", shade: "#bd865c", hair: "#2c211f", style: "long", robe: "modern", top: "#c2527e", trim: "#99395f", legs: "#3f4a6a", shoes: "#fffdf6" },
	kofi: { skin: "#7d4e2e", shade: "#5f3a21", hair: "#1c1414", style: "short", robe: "modern", top: "#6fae57", trim: "#4c873a", legs: "#4a4458", shoes: "#f2c14a" },
	lena: { skin: "#f7d3b5", shade: "#e2ac85", hair: "#7a4524", style: "bun", robe: "modern", top: "#8a6fc0", trim: "#674d9b", legs: "#46505f", shoes: "#c23a2b" },
	mira: { skin: "#eab48a", shade: "#cc9266", hair: "#c2602a", style: "ponytail", robe: "modern", top: "#3c8d8a", trim: "#256a67", legs: "#5a4a7a", shoes: "#fffdf6" },
	teacher: { skin: "#eec097", shade: "#d79f70", hair: "#8d8790", style: "bun", robe: "modern", top: "#7a5a7a", trim: "#5d435d", legs: "#3f4350", shoes: "#2f2a3a", glasses: true },
	mother: { skin: "#dba67c", shade: "#bd865c", hair: "#3a2620", style: "long", robe: "modern", top: "#d0693f", trim: "#a84c27", legs: "#46505f", shoes: "#3a2f28" },
	father: { skin: "#f0c39b", shade: "#d9a274", hair: "#3a2620", style: "short", robe: "modern", top: "#5f7f5a", trim: "#46623f", legs: "#4a4458", shoes: "#3a2f28", beard: true },
	granny: { skin: "#f3cba5", shade: "#dca87b", hair: "#dedae2", style: "bun", robe: "modern", top: "#6d8fb0", trim: "#4d6d8c", legs: "#5a5560", shoes: "#3a2f28", glasses: true },
	fisher: { skin: "#eab48a", shade: "#cc9266", hair: "#8d8790", style: "short", robe: "modern", top: "#f0c22e", trim: "#c99a10", legs: "#2f5fa8", shoes: "#2f7a4a", beard: true },
	herder: { skin: "#f0c39b", shade: "#d9a274", hair: "#5a4632", style: "ponytail", robe: "modern", top: "#b8332a", trim: "#8f241d", legs: "#6b5136", shoes: "#4a3a2a" },
	karim: { skin: "#b57444", shade: "#94592f", hair: "#2a1c16", style: "short", robe: "modern", top: "#dfe8ee", trim: "#b9c8d2", legs: "#5a6a7a", shoes: "#6b4a2a", beard: true },
	/** Stone Age. */
	hunter: { skin: "#a8714a", shade: "#87552f", hair: "#2c1d16", style: "long", robe: "fur", top: "#9a6a3c", trim: "#6f4a28", beard: true },
	gatherer: { skin: "#b77d52", shade: "#98623b", hair: "#33211a", style: "long", robe: "fur", top: "#b08050", trim: "#7a5230" },
	farmer: { skin: "#d9a274", shade: "#b87f52", hair: "#5b3320", style: "bun", robe: "dress", top: "#c9b48a", trim: "#8f7a50" },
	/** Egypt at the Nile. */
	pharaoh: { skin: "#a8683c", shade: "#874e29", hair: "#1c1414", style: "bald", robe: "kilt", top: "#fffdf6", trim: "#e0a92e", crown: true },
	scribe: { skin: "#a8683c", shade: "#874e29", hair: "#1c1414", style: "wig", robe: "kilt", top: "#fffdf6", trim: "#2f8f8b" },
	peasant: { skin: "#94592f", shade: "#754221", hair: "#1c1414", style: "short", robe: "kilt", top: "#eadfc4", trim: "#b59a6a" },
	potter: { skin: "#a8683c", shade: "#874e29", hair: "#1c1414", style: "short", robe: "kilt", top: "#eadfc4", trim: "#b5563a" },
	priest: { skin: "#b57444", shade: "#94592f", hair: "#1c1414", style: "bald", robe: "robe", top: "#fffdf6", trim: "#d8cfba" },
	/** Athens. */
	citizen: { skin: "#d9a274", shade: "#b87f52", hair: "#3a2620", style: "curls", robe: "robe", top: "#fbf6ea", trim: "#2f6db5", beard: true },
	speaker: { skin: "#eec097", shade: "#d79f70", hair: "#8d8790", style: "curls", robe: "robe", top: "#fbf6ea", trim: "#b8332a", beard: true },
	athenian: { skin: "#eec097", shade: "#d79f70", hair: "#3a2620", style: "bun", robe: "dress", top: "#e8c9a0", trim: "#8a5aa0" },
	foreigner: { skin: "#b77d52", shade: "#98623b", hair: "#1c1414", style: "short", robe: "robe", top: "#a9c08a", trim: "#6f8a50" },
	slave: { skin: "#c98f63", shade: "#a8714a", hair: "#2a1c16", style: "short", robe: "kilt", top: "#b9a98b", trim: "#7d6a4c" },
	/** Romans at the Limes. */
	soldier: { skin: "#d9a274", shade: "#b87f52", hair: "#3a2418", style: "short", robe: "armour", top: "#b8332a", trim: "#8f241d", helmet: true },
	trader: { skin: "#f0c39b", shade: "#d9a274", hair: "#c98a3a", style: "long", robe: "dress", top: "#6f8f6a", trim: "#8a5a2b", beard: true },
} satisfies Record<string, Look>;
export type Who = keyof typeof LOOKS;
/** Shown above everything the figures say. */
export const NAMES: Record<Who, string> = {
	samira: "Samira",
	toni: "Toni",
	jonas: "Jonas",
	aylin: "Aylin",
	kofi: "Kofi",
	lena: "Lena",
	mira: "Mira",
	teacher: "Frau Berger",
	mother: "Mama",
	father: "Papa",
	granny: "Oma",
	fisher: "Fischer Hinnerk",
	herder: "Sennerin Resi",
	karim: "Bauer Karim",
	hunter: "Jäger",
	gatherer: "Sammlerin",
	farmer: "Bäuerin",
	pharaoh: "Pharao",
	scribe: "Schreiber",
	peasant: "Bauer",
	potter: "Töpfer",
	priest: "Priester",
	citizen: "Bürger",
	speaker: "Redner",
	athenian: "Athenerin",
	foreigner: "Fremder",
	slave: "Sklave",
	soldier: "Soldat",
	trader: "Germanischer Händler",
};

const CAP =
	"M-26 3C-31-34-8-40 2-39 25-39 31-17 26 3 22-9 13-19 0-19-11-18-21-10-26 3Z";

function hairBehind(look: Look): string {
	if (look.style === "ponytail")
		return `<path d="M10-26C42-38 56-4 40 28 37 10 30-2 16-8Z" fill="${look.hair}"/>`;
	if (look.style === "long")
		return `<path d="M-29 0C-33-38 33-38 29 0L33 40C18 48-18 48-33 40Z" fill="${look.hair}"/>`;
	if (look.style === "wig")
		return `<path d="M-31-2C-35-40 35-40 31-2L34 30H-34Z" fill="${look.hair}"/>`;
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
	if (look.style === "wig")
		return `<path d="M-29 2C-33-38 33-38 29 2L24-10H-24Z" fill="${look.hair}"/><path d="M-26-12H26" stroke="#e0a92e" stroke-width="4"/>`;
	if (look.style === "bun")
		return `<circle cy="-42" r="12" fill="${look.hair}"/><path d="${CAP}" fill="${look.hair}"/>`;
	return `<path d="${CAP}" fill="${look.hair}"/>`;
}
function onTheHead(look: Look): string {
	if (look.crown)
		return `<path d="M-28 4C-36-42 36-42 28 4L36 44H22L24-8C12-16-12-16-24-8L-22 44H-36Z" fill="#e0a92e"/><path d="M-33 14H-23M-34 26H-23M-35 38H-22M23 14H33M23 26H34M22 38H35M-29-10C-16-22 16-22 29-10M-26-20C-14-31 14-31 26-20" stroke="#2f5fa8" stroke-width="5" fill="none"/><path d="M0-44C-7-38-5-30 0-26 5-30 7-38 0-44Z" fill="#c23a2b"/>`;
	if (look.helmet)
		return `<path d="M-6-50C-22-74 30-78 34-46L22-36Z" fill="#b8332a"/><path d="M-29 4C-33-44 33-44 29 4L22 16C24-2 20-12 0-12S-24-2-22 16Z" fill="#c9a24a"/><path d="M-29-10H29" stroke="#8a6a22" stroke-width="4"/>`;
	if (look.glasses)
		return '<g fill="none" stroke="#33415c" stroke-width="2"><circle cx="-9.5" cy="2.500" r="7.500"/><circle cx="9.5" cy="2.500" r="7.500"/><path d="M-2 2h4"/></g>';
	return "";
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
	/** Elbow and hand of the left and right arm, measured from the feet. */
	left?: Arm;
	right?: Arm;
	seated?: boolean;
	mood?: Mood;
	glance?: number;
	/** Drawn in front of the body, for example a spear. */
	holds?: string;
	className?: string;
}
const BARE_ARMS: Robe[] = ["fur", "kilt", "dress", "robe"];
function clothes(look: Look): string {
	const { top, trim, robe } = look;
	if (robe === "modern")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-58C12-52-12-52-25-58Z" fill="${top}"/><path d="M-9-130Q0-120 9-130" fill="none" stroke="${trim}" stroke-width="4"/>`;
	if (robe === "fur")
		return `<path d="M-27-112C-26-128-12-130 0-130L27-108 25-78 34-44 22-50 14-38 2-48-10-36-18-48-34-42-25-78Z" fill="${top}"/><path d="M27-108C10-108-14-116-20-126" stroke="${trim}" stroke-width="7" fill="none"/><path d="M-25-78H25" stroke="${trim}" stroke-width="6"/><path d="M-12-100l4 8M8-96l5 7M-4-66l4 8M14-64l4 7M-18-62l3 8" stroke="${trim}" stroke-width="4" stroke-linecap="round"/>`;
	if (robe === "kilt")
		return `<path d="M-26-112C-25-128-12-130 0-130S25-128 26-112L22-76H-22Z" fill="${look.skin}"/><path d="M-22-84H22L31-42C12-36-12-36-31-42Z" fill="${top}"/><path d="M-22-82H22" stroke="${trim}" stroke-width="7"/>${look.crown || look.style === "wig" ? `<path d="M-19-128C-12-108 12-108 19-128" fill="none" stroke="${trim}" stroke-width="9"/>` : ""}`;
	if (robe === "robe")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L33-16C14-8-14-8-33-16Z" fill="${top}"/><path d="M-28-108C-14-70 14-54 32-50L33-16C8-18-22-46-33-84Z" fill="${top}" stroke="#d8cfba" stroke-width="3"/><path d="M-24-88C-10-58 12-40 32-36" fill="none" stroke="#d8cfba" stroke-width="3"/><path d="M-33-18Q0-8 33-18" fill="none" stroke="${trim}" stroke-width="5"/>`;
	if (robe === "dress")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L22-94 34-14C14-6-14-6-34-14L-22-94Z" fill="${top}"/><path d="M-22-92H22" stroke="${trim}" stroke-width="6"/><path d="M-10-86L-15-14M10-86L15-14" stroke="#000" stroke-width="2.500" opacity=".14"/><path d="M-33-20Q0-12 33-20" fill="none" stroke="${trim}" stroke-width="5"/>`;
	return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-78 32-42C12-36-12-36-32-42L-25-78Z" fill="${top}"/><path d="M-26-114C-24-128-12-130 0-130S24-128 26-114L24-72H-24Z" fill="#aab3c0"/><path d="M-25-104H25M-25-92H25M-24-81H24" stroke="#77808e" stroke-width="4"/><path d="M-22-70V-46M-11-70V-44M0-70V-42M11-70V-44M22-70V-46" stroke="#8a6a3a" stroke-width="7"/>`;
}
export function figure(who: Who, pose: Pose = {}): string {
	const look: Look = LOOKS[who];
	const left = pose.left ?? [-38, -92, -32, -68];
	const right = pose.right ?? [38, -92, 32, -68];
	const bare = BARE_ARMS.includes(look.robe);
	const sleeve = look.robe === "modern" ? look.trim : look.top;
	const arm = (from: number, [ex, ey, hx, hy]: Arm) =>
		`<path d="M${from}-116Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${bare ? look.skin : sleeve}" stroke-width="${bare ? 12 : 14}" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="7.500" fill="${look.skin}"/>`;
	const trousers = look.robe === "modern";
	const cloth = trousers ? look.legs : look.skin;
	const shoe = trousers ? look.shoes : "#8a5a2b";
	const legs = pose.seated
		? `<path d="M-10-62H-34V-8M10-62H-12V-8" fill="none" stroke="${cloth}" stroke-width="${trousers ? 18 : 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46-6h20M-24-6h20" stroke="${shoe}" stroke-width="11" stroke-linecap="round"/>`
		: `<path d="M-11-64V-12M11-64V-12" stroke="${cloth}" stroke-width="${trousers ? 19 : 13}" stroke-linecap="round"/><path d="M-19-5h13M6-5h13" stroke="${shoe}" stroke-width="11" stroke-linecap="round"/>`;
	return `<g class="figure ${pose.className ?? ""}">${legs}<rect x="-6" y="-140" width="12" height="20" fill="${look.shade}"/>${clothes(look)}${arm(-23, left)}${arm(23, right)}<g transform="translate(0 -160)"><g class="head">${head(who, pose.mood, pose.glance)}</g></g>${pose.holds ?? ""}</g>`;
}

/** The small portrait next to a speech bubble. */
export function portrait(who: Who, mood: Mood = "happy"): string {
	const look: Look = LOOKS[who];
	const chest = look.robe === "kilt" ? look.skin : look.top;
	return `<svg class="portrait" viewBox="-50 -54 100 100" aria-hidden="true"><circle r="48" fill="${who === "toni" ? "#cfe8e4" : "#fbe3bd"}" cy="-4"/><clipPath id="p-${who}"><path d="M-60-80H60V-4A48 48 0 0 1-60-4Z"/><circle r="48" cy="-4"/></clipPath><g clip-path="url(#p-${who})"><path d="M-36 60C-36 32-20 28 0 28S36 32 36 60Z" fill="${chest}"/><path d="M-10 29Q0 40 10 29" fill="none" stroke="${look.trim}" stroke-width="5"/><rect x="-7" y="16" width="14" height="16" fill="${look.shade}"/><g class="head">${head(who, mood)}</g></g></svg>`;
}
