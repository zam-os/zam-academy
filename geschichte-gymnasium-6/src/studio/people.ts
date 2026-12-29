// The people of the dig and of past times, drawn from a few shapes. A figure
// stands on the origin (its feet) and is about 200 units tall. Clothes of past
// times are simplified after finds and old pictures.

export type Mood = "happy" | "talk" | "worried" | "think" | "angry";
type Hair = "curls" | "ponytail" | "long" | "short" | "bun" | "bald" | "wig" | "braids";
type Robe = "modern" | "fur" | "kilt" | "robe" | "toga" | "dress" | "tunic" | "armour";
/** What sits on the head: signs of rank, protection or work. */
type Hat = "nemes" | "helmet" | "greek" | "laurel" | "crown" | "mitre" | "bearskin" | "sunhat" | "cap" | "turban";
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
	/** A mantle over the shoulders. */
	cloak?: string;
	beard?: "full" | "royal";
	glasses?: true;
	hat?: Hat;
}
const FAIR = { skin: "#f3cba5", shade: "#dca87b" };
const WARM = { skin: "#d9a274", shade: "#b87f52" };
const TAN = { skin: "#c08656", shade: "#9d683d" };
const NILE = { skin: "#a8683c", shade: "#874e29" };
const DARK = { skin: "#7d4e2e", shade: "#5f3a21" };
const LINEN = "#fffdf6";
export const LOOKS = {
	/** The two children of the summer dig, and its leader. */
	frida: { skin: "#f7d3b5", shade: "#e2ac85", hair: "#c4722c", style: "braids", robe: "modern", top: "#3c8d8a", trim: "#256a67", legs: "#7a6246", shoes: "#5a3d28", hat: "sunhat" },
	levent: { skin: "#dba67c", shade: "#bd865c", hair: "#2c211f", style: "curls", robe: "modern", top: "#e0913a", trim: "#b86a18", legs: "#4a5a6a", shoes: "#5a3d28" },
	moser: { ...FAIR, hair: "#8d8790", style: "bun", robe: "modern", top: "#8f4f3a", trim: "#6d3827", legs: "#5c5a48", shoes: "#3a2f28", glasses: true },
	/** People of today. */
	grandma: { ...FAIR, hair: "#dedae2", style: "bun", robe: "modern", top: "#6d8fb0", trim: "#4d6d8c", legs: "#5a5560", shoes: "#3a2f28", glasses: true },
	nurse: { ...DARK, hair: "#1c1414", style: "bun", robe: "modern", top: "#5fa8b8", trim: "#3f8494", legs: "#5fa8b8", shoes: "#fffdf6" },
	pupil: { ...WARM, hair: "#5b3320", style: "ponytail", robe: "modern", top: "#b9527e", trim: "#93395f", legs: "#3f4a6a", shoes: "#fffdf6" },
	worker: { ...TAN, hair: "#2a1c16", style: "short", robe: "modern", top: "#6a7f4a", trim: "#4d6033", legs: "#4a4458", shoes: "#3a2f28" },
	/** Stone Age and Celts. */
	hunter: { skin: "#a8714a", shade: "#87552f", hair: "#2c1d16", style: "long", robe: "fur", top: "#9a6a3c", trim: "#6f4a28", beard: "full" },
	gatherer: { skin: "#b77d52", shade: "#98623b", hair: "#33211a", style: "long", robe: "fur", top: "#b08050", trim: "#7a5230" },
	farmer: { ...WARM, hair: "#5b3320", style: "bun", robe: "dress", top: "#c9b48a", trim: "#8f7a50" },
	oetzi: { ...WARM, hair: "#3a2618", style: "long", robe: "fur", top: "#a88a5e", trim: "#6d5434", beard: "full", hat: "bearskin" },
	smith: { ...FAIR, hair: "#a8602c", style: "long", robe: "tunic", top: "#7a8f5a", trim: "#b5563a", legs: "#8a5a3a", beard: "full" },
	celt: { ...FAIR, hair: "#d0953f", style: "braids", robe: "dress", top: "#4f7f9a", trim: "#d0a02e", cloak: "#8a4a5a" },
	/** Egypt. */
	pharaoh: { ...NILE, hair: "#1c1414", style: "bald", robe: "kilt", top: LINEN, trim: "#e0a92e", hat: "nemes", beard: "royal" },
	queen: { ...NILE, hair: "#1c1414", style: "wig", robe: "dress", top: LINEN, trim: "#e0a92e" },
	scribe: { ...NILE, hair: "#1c1414", style: "wig", robe: "kilt", top: LINEN, trim: "#2f8f8b" },
	vizier: { ...NILE, hair: "#1c1414", style: "wig", robe: "robe", top: LINEN, trim: "#2f5fa8" },
	peasant: { skin: "#94592f", shade: "#754221", hair: "#1c1414", style: "short", robe: "kilt", top: "#eadfc4", trim: "#b59a6a" },
	craftsman: { ...NILE, hair: "#1c1414", style: "short", robe: "kilt", top: "#eadfc4", trim: "#b5563a" },
	priest: { skin: "#b57444", shade: "#94592f", hair: "#1c1414", style: "bald", robe: "robe", top: LINEN, trim: "#d8cfba" },
	/** Greeks and their neighbours. */
	citizen: { ...WARM, hair: "#3a2620", style: "curls", robe: "robe", top: "#fbf6ea", trim: "#2f6db5", beard: "full" },
	speaker: { skin: "#eec097", shade: "#d79f70", hair: "#8d8790", style: "curls", robe: "robe", top: "#fbf6ea", trim: "#b8332a", beard: "full" },
	athenian: { skin: "#eec097", shade: "#d79f70", hair: "#3a2620", style: "bun", robe: "dress", top: "#e8c9a0", trim: "#8a5aa0" },
	metic: { skin: "#b77d52", shade: "#98623b", hair: "#1c1414", style: "short", robe: "robe", top: "#a9c08a", trim: "#6f8a50", beard: "full" },
	slave: { ...TAN, hair: "#2a1c16", style: "short", robe: "tunic", top: "#b9a98b", trim: "#7d6a4c" },
	hoplite: { ...WARM, hair: "#3a2418", style: "short", robe: "armour", top: "#b8332a", trim: "#8f241d", hat: "greek" },
	athlete: { ...WARM, hair: "#3a2620", style: "curls", robe: "kilt", top: "#fbf6ea", trim: "#d9c9a4" },
	persian: { ...TAN, hair: "#1c1414", style: "curls", robe: "robe", top: "#7a5aa8", trim: "#e0a92e", beard: "full", hat: "cap" },
	themistokles: { ...WARM, hair: "#3a2620", style: "short", robe: "armour", top: "#2f5fa8", trim: "#e0a92e", cloak: "#b8332a", beard: "full", hat: "greek" },
	alexander: { ...FAIR, hair: "#c98a3a", style: "curls", robe: "armour", top: "#a83c6a", trim: "#7c2a4e", cloak: "#6a3f9a" },
	/** Romans and the people of their empire. */
	senator: { ...WARM, hair: "#9a949c", style: "short", robe: "toga", top: "#fbf6ea", trim: "#9a2f5a" },
	consul: { ...WARM, hair: "#4a3226", style: "short", robe: "toga", top: "#fbf6ea", trim: "#9a2f5a" },
	plebeian: { ...TAN, hair: "#3a2620", style: "short", robe: "tunic", top: "#c98a4a", trim: "#8f5a28" },
	caesar: { ...FAIR, hair: "#6a5a50", style: "short", robe: "toga", top: "#b8332a", trim: "#e0a92e", hat: "laurel" },
	augustus: { ...FAIR, hair: "#a8803c", style: "short", robe: "toga", top: "#fbf6ea", trim: "#7a3f9a", hat: "laurel" },
	father: { ...WARM, hair: "#3a2620", style: "short", robe: "toga", top: "#fbf6ea", trim: "#a89a80" },
	matron: { ...WARM, hair: "#4a2c1c", style: "bun", robe: "dress", top: "#7fa8b8", trim: "#e0b45a" },
	daughter: { ...WARM, hair: "#5b3320", style: "ponytail", robe: "dress", top: "#e8b0a0", trim: "#b8605a" },
	legionary: { ...WARM, hair: "#3a2418", style: "short", robe: "armour", top: "#b8332a", trim: "#8f241d", hat: "helmet" },
	trader: { ...FAIR, hair: "#c98a3a", style: "long", robe: "tunic", top: "#6f8f6a", trim: "#8a5a2b", legs: "#7a6246", beard: "full" },
	rabbi: { ...WARM, hair: "#5a4632", style: "short", robe: "robe", top: "#efe6d2", trim: "#2f5fa8", beard: "full", hat: "cap" },
	christian: { ...TAN, hair: "#2a1c16", style: "long", robe: "dress", top: "#b9c8a0", trim: "#7a8a5a" },
	governor: { ...FAIR, hair: "#5a4a3a", style: "short", robe: "toga", top: "#fbf6ea", trim: "#b8332a" },
	/** Between antiquity and the Middle Ages. */
	goth: { ...FAIR, hair: "#c98a3a", style: "long", robe: "tunic", top: "#8a5a4a", trim: "#d0a02e", legs: "#5a5a48", cloak: "#5a6a4a", beard: "full" },
	basileus: { ...WARM, hair: "#3a2620", style: "short", robe: "robe", top: "#6a3f9a", trim: "#e0a92e", hat: "crown", beard: "full" },
	merchant: { ...TAN, hair: "#1c1414", style: "short", robe: "robe", top: "#4f8f7a", trim: "#e0c48a", beard: "full", hat: "turban" },
	scholar: { ...NILE, hair: "#3a2620", style: "short", robe: "robe", top: "#d8c48a", trim: "#8a5a2b", beard: "full", hat: "turban" },
	clovis: { ...FAIR, hair: "#a8602c", style: "long", robe: "tunic", top: "#8f3a3a", trim: "#e0a92e", legs: "#5a5a48", cloak: "#4a5f8a", beard: "full" },
	charles: { ...FAIR, hair: "#b5a58a", style: "long", robe: "tunic", top: "#3f6a9a", trim: "#e0a92e", legs: "#6a4a3a", cloak: "#b8332a", beard: "full", hat: "crown" },
	pope: { ...FAIR, hair: "#c9c2c8", style: "short", robe: "robe", top: "#fffdf6", trim: "#e0a92e", hat: "mitre" },
	monk: { ...FAIR, hair: "#6a4a30", style: "short", robe: "robe", top: "#7a5a40", trim: "#5a4028" },
	frank: { ...FAIR, hair: "#8a5a30", style: "short", robe: "tunic", top: "#9aa86a", trim: "#6a7a40", legs: "#6a5a48", beard: "full" },
} satisfies Record<string, Look>;
export type Who = keyof typeof LOOKS;
/** Shown above everything the figures say. */
export const NAMES: Record<Who, string> = {
	frida: "Frida",
	levent: "Levent",
	moser: "Frau Moser",
	grandma: "Oma",
	nurse: "Sanitäterin",
	pupil: "Klassensprecherin",
	worker: "Bauleiter",
	hunter: "Jäger",
	gatherer: "Sammlerin",
	farmer: "Bäuerin",
	oetzi: "Mann aus dem Eis",
	smith: "Schmied",
	celt: "Keltin",
	pharaoh: "Pharao",
	queen: "Königin",
	scribe: "Schreiber",
	vizier: "Wesir",
	peasant: "Bauer",
	craftsman: "Handwerker",
	priest: "Priester",
	citizen: "Bürger",
	speaker: "Redner",
	athenian: "Athenerin",
	metic: "Metöke",
	slave: "Sklave",
	hoplite: "Hoplit",
	athlete: "Athlet",
	persian: "Perser",
	themistokles: "Themistokles",
	alexander: "Alexander",
	senator: "Senator",
	consul: "Konsul",
	plebeian: "Plebejer",
	caesar: "Caesar",
	augustus: "Augustus",
	father: "Vater",
	matron: "Mutter",
	daughter: "Tochter",
	legionary: "Legionär",
	trader: "Händler",
	rabbi: "Rabbiner",
	christian: "Christin",
	governor: "Statthalter",
	goth: "Gote",
	basileus: "Kaiser in Byzanz",
	merchant: "Händler aus Mekka",
	scholar: "Gelehrter",
	clovis: "Chlodwig",
	charles: "Karl der Große",
	pope: "Papst",
	monk: "Mönch",
	frank: "Franke",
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
	if (look.style === "braids")
		return `<path d="M-25-6C-38 10-34 30-31 44M25-6C38 10 34 30 31 44" fill="none" stroke="${look.hair}" stroke-width="11" stroke-linecap="round" stroke-dasharray="7 3"/><path d="M-29-2C-33-38 33-38 29-2Z" fill="${look.hair}"/>`;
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
const HATS: Record<Hat, string> = {
	nemes: `<path d="M-28 4C-36-42 36-42 28 4L36 44H22L24-8C12-16-12-16-24-8L-22 44H-36Z" fill="#e0a92e"/><path d="M-33 14H-23M-34 26H-23M-35 38H-22M23 14H33M23 26H34M22 38H35M-29-10C-16-22 16-22 29-10M-26-20C-14-31 14-31 26-20" stroke="#2f5fa8" stroke-width="5" fill="none"/><path d="M0-44C-7-38-5-30 0-26 5-30 7-38 0-44Z" fill="#c23a2b"/>`,
	helmet: `<path d="M-6-50C-22-74 30-78 34-46L22-36Z" fill="#b8332a"/><path d="M-29 4C-33-44 33-44 29 4L22 16C24-2 20-12 0-12S-24-2-22 16Z" fill="#c9a24a"/><path d="M-29-10H29" stroke="#8a6a22" stroke-width="4"/>`,
	greek: `<path d="M-32-20C-34-66 34-66 34-20L26-30C20-50-20-50-26-30Z" fill="#b8332a"/><path d="M-28 6C-32-44 32-44 28 6L24 22 16 20V-2L6-8H-6L-16-2V20L-24 22Z" fill="#c08a3a"/><path d="M0-34V8" stroke="#8a5f1c" stroke-width="5"/>`,
	laurel: `<g fill="#5f8f3a" stroke="#3f6a24" stroke-width="1.500">${[-26, -19, -10, 10, 19, 26].map((x, i) => `<ellipse cx="${x}" cy="${-14 - (26 - Math.abs(x)) * 0.5}" rx="8" ry="4" transform="rotate(${[-70, -45, -20, 20, 45, 70][i]} ${x} ${-14 - (26 - Math.abs(x)) * 0.5})"/>`).join("")}</g>`,
	crown: `<path d="M-26-14V-36L-14-26 0-42 14-26 26-36V-14C10-22-10-22-26-14Z" fill="#e0a92e" stroke="#a87a1c" stroke-width="2"/><g><circle cy="-26" r="4" fill="#b8332a"/><circle cx="-15" cy="-22" r="3" fill="#2f5fa8"/><circle cx="15" cy="-22" r="3" fill="#2f5fa8"/></g>`,
	mitre: `<path d="M-24-14L-20-46 0-70 20-46 24-14C10-22-10-22-24-14Z" fill="#fffdf6" stroke="#e0a92e" stroke-width="4"/><path d="M0-62V-22M-14-40H14" stroke="#e0a92e" stroke-width="5"/>`,
	bearskin: `<path d="M-28-4C-34-50 34-50 28-4 16-16-16-16-28-4Z" fill="#4a3424"/><path d="M-20-20l-5 9M-6-30l-3 9M10-30l2 9M21-20l4 8" stroke="#6d5034" stroke-width="3" stroke-linecap="round"/>`,
	sunhat: `<path d="M-20-20C-20-50 20-50 20-20Z" fill="#ecd9a0"/><ellipse cy="-20" rx="42" ry="9" fill="#ecd9a0"/><path d="M-20-24C-8-18 8-18 20-24" stroke="#b8605a" stroke-width="6" fill="none"/>`,
	cap: `<path d="M-25-10C-24-44 24-44 25-10 10-18-10-18-25-10Z" fill="#fffdf6" stroke="#8a7a5a" stroke-width="2.500"/>`,
	turban: `<path d="M-29-6C-36-50 36-50 29-6 14-18-14-18-29-6Z" fill="#fffdf6"/><path d="M-28-14C-10-34 14-40 26-28M-27-24C-12-42 8-44 16-38" stroke="#cfc3a8" stroke-width="4" fill="none"/>`,
};
function onTheHead(look: Look, bareheaded: boolean): string {
	const glasses = look.glasses
		? '<g fill="none" stroke="#33415c" stroke-width="2"><circle cx="-9.5" cy="2.500" r="7.500"/><circle cx="9.5" cy="2.500" r="7.500"/><path d="M-2 2h4"/></g>'
		: "";
	return `${look.hat && !bareheaded ? HATS[look.hat] : ""}${glasses}`;
}
const MOUTH: Record<Mood, string> = {
	happy: '<path d="M-8 12Q0 21 8 12" class="face-line"/>',
	talk: '<ellipse cy="15" rx="5.5" ry="6.5" fill="#6b2430"/><path d="M-3 18Q0 15 3 18" fill="#e5808a"/>',
	worried: '<path d="M-7 17Q0 11 7 17" class="face-line"/>',
	angry: '<path d="M-7 17Q0 11 7 17" class="face-line"/>',
	think: '<path d="M-4 15Q3 12 8 14" class="face-line"/>',
};

/** Head and hair around the origin, about 60 units tall. */
export function head(who: Who, mood: Mood = "happy", glance = 0, bareheaded = false): string {
	const look: Look = LOOKS[who];
	const brow = mood === "worried" ? 3 : mood === "angry" ? -3 : 0;
	const beard = look.beard === "royal"
		? '<path d="M-5 24H5L7 50C4 56-4 56-7 50Z" fill="#2f5fa8"/><path d="M-6 32H6M-6 40H6M-7 48H7" stroke="#e0a92e" stroke-width="2.500"/>'
		: look.beard
		? `<path d="M-24 4C-22 34-8 40 0 40S22 34 24 4C18 12 12 8 0 8S-18 12-24 4Z" fill="${look.hair}"/>`
		: "";
	return `${hairBehind(look)}<circle cx="-25" cy="4" r="5.5" fill="${look.shade}"/><circle cx="25" cy="4" r="5.5" fill="${look.shade}"/><rect x="-24" y="-28" width="48" height="56" rx="24" fill="${look.skin}"/>${beard}<circle cx="-14" cy="11" r="5" fill="#e8705f" opacity=".28"/><circle cx="14" cy="11" r="5" fill="#e8705f" opacity=".28"/>
		<g class="eyes"><ellipse cx="${-9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><ellipse cx="${9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><circle cx="${-8 + glance}" cy=".6" r="1.1" fill="#fff"/><circle cx="${10 + glance}" cy=".6" r="1.1" fill="#fff"/></g>
		<path d="M-14 ${-6 + brow}L-5 ${-7 - brow}M5 ${-7 - brow}L14 ${-6 + brow}" class="face-line" stroke-width="2"/>${MOUTH[mood]}${hairFront(look)}${onTheHead(look, bareheaded)}`;
}

type Arm = [number, number, number, number];
export interface Pose {
	/** Elbow and hand of the left and right arm, measured from the feet. */
	left?: Arm;
	right?: Arm;
	seated?: boolean;
	/** Without crown, helmet or hat. */
	bareheaded?: boolean;
	mood?: Mood;
	glance?: number;
	/** Drawn in front of the body, for example a spear. */
	holds?: string;
	className?: string;
}
const BARE_ARMS: Robe[] = ["fur", "kilt", "dress", "robe", "toga"];
function clothes(look: Look): string {
	const { top, trim, robe } = look;
	if (robe === "modern")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-58C12-52-12-52-25-58Z" fill="${top}"/><path d="M-9-130Q0-120 9-130" fill="none" stroke="${trim}" stroke-width="4"/>`;
	if (robe === "fur")
		return `<path d="M-27-112C-26-128-12-130 0-130L27-108 25-78 34-44 22-50 14-38 2-48-10-36-18-48-34-42-25-78Z" fill="${top}"/><path d="M27-108C10-108-14-116-20-126" stroke="${trim}" stroke-width="7" fill="none"/><path d="M-25-78H25" stroke="${trim}" stroke-width="6"/><path d="M-12-100l4 8M8-96l5 7M-4-66l4 8M14-64l4 7M-18-62l3 8" stroke="${trim}" stroke-width="4" stroke-linecap="round"/>`;
	if (robe === "kilt")
		return `<path d="M-26-112C-25-128-12-130 0-130S25-128 26-112L22-76H-22Z" fill="${look.skin}"/><path d="M-22-84H22L31-42C12-36-12-36-31-42Z" fill="${top}"/><path d="M-22-82H22" stroke="${trim}" stroke-width="7"/>${look.hat === "nemes" || look.style === "wig" ? `<path d="M-19-128C-12-108 12-108 19-128" fill="none" stroke="${trim}" stroke-width="9"/>` : ""}`;
	if (robe === "robe")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L33-16C14-8-14-8-33-16Z" fill="${top}"/><path d="M-28-108C-14-70 14-54 32-50L33-16C8-18-22-46-33-84Z" fill="${top}" stroke="#d8cfba" stroke-width="3"/><path d="M-24-88C-10-58 12-40 32-36" fill="none" stroke="#d8cfba" stroke-width="3"/><path d="M-33-18Q0-8 33-18" fill="none" stroke="${trim}" stroke-width="5"/>`;
	if (robe === "toga")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L33-16C14-8-14-8-33-16Z" fill="${top}"/><path d="M-20-126C-30-90-26-50-32-16M-18-124C4-96 26-86 33-76" fill="none" stroke="${trim}" stroke-width="8"/><path d="M-28-60C-8-46 14-46 33-62M-30-40C-8-26 14-26 33-42" fill="none" stroke="#000" stroke-width="3" opacity=".14"/>`;
	if (robe === "tunic")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L24-78 32-42C12-36-12-36-32-42L-24-78Z" fill="${top}"/><path d="M-24-80H24" stroke="${trim}" stroke-width="7"/><path d="M-32-45C-12-39 12-39 32-45M-10-129Q0-118 10-129" stroke="${trim}" stroke-width="5" fill="none"/>`;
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
	const cloak = look.cloak
		? `<path d="M-20-128C-46-100-44-50-46-22H46C44-50 46-100 20-128Z" fill="${look.cloak}"/>`
		: "";
	const arm = (from: number, [ex, ey, hx, hy]: Arm) =>
		`<path d="M${from}-116Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${bare ? look.skin : sleeve}" stroke-width="${bare ? 12 : 14}" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="7.500" fill="${look.skin}"/>`;
	const trousers = look.legs !== undefined;
	const cloth = trousers ? look.legs : look.skin;
	const shoe = look.shoes ?? "#8a5a2b";
	const legs = pose.seated
		? `<path d="M-10-62H-34V-8M10-62H-12V-8" fill="none" stroke="${cloth}" stroke-width="${trousers ? 18 : 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46-6h20M-24-6h20" stroke="${shoe}" stroke-width="11" stroke-linecap="round"/>`
		: `<path d="M-11-64V-12M11-64V-12" stroke="${cloth}" stroke-width="${trousers ? 19 : 13}" stroke-linecap="round"/><path d="M-19-5h13M6-5h13" stroke="${shoe}" stroke-width="11" stroke-linecap="round"/>`;
	return `<g class="figure ${pose.className ?? ""}">${cloak}${legs}<rect x="-6" y="-140" width="12" height="20" fill="${look.shade}"/>${clothes(look)}${arm(-23, left)}${arm(23, right)}<g transform="translate(0 -160)"><g class="head">${head(who, pose.mood, pose.glance, pose.bareheaded)}</g></g>${pose.holds ?? ""}</g>`;
}

/** The small portrait next to a speech bubble. */
export function portrait(who: Who, mood: Mood = "happy"): string {
	const look: Look = LOOKS[who];
	const chest = look.robe === "kilt" ? look.skin : look.top;
	return `<svg class="portrait" viewBox="-50 -54 100 100" aria-hidden="true"><circle r="48" fill="${who === "levent" ? "#cfe8e4" : "#fbe3bd"}" cy="-4"/><clipPath id="p-${who}"><path d="M-60-80H60V-4A48 48 0 0 1-60-4Z"/><circle r="48" cy="-4"/></clipPath><g clip-path="url(#p-${who})"><path d="M-36 60C-36 32-20 28 0 28S36 32 36 60Z" fill="${chest}"/><path d="M-10 29Q0 40 10 29" fill="none" stroke="${look.trim}" stroke-width="5"/><rect x="-7" y="16" width="14" height="16" fill="${look.shade}"/><g class="head">${head(who, mood)}</g></g></svg>`;
}
