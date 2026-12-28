// The people of Rome, Campania, Republic and Myth, drawn from reusable shapes.
// A figure stands on the origin (its feet) and is about 200 units tall.

export type Mood = "happy" | "sing" | "worried" | "think";
type Hair = "curls" | "ponytail" | "long" | "short" | "bun" | "bald";
type Robe = "tunic" | "toga" | "stola" | "armour";
interface Look {
	skin: string;
	shade: string;
	hair: string;
	style: Hair;
	robe: Robe;
	top: string;
	trim: string;
	beard?: true;
	bulla?: true;
	stripe?: true;
	laurel?: true;
	helmet?: string;
}

export const LOOKS = {
	lucia: { skin: "#eec097", shade: "#d79f70", hair: "#5b3320", style: "ponytail", robe: "tunic", top: "#f2b13a", trim: "#b8332a" },
	marcus: { skin: "#f3cba5", shade: "#dca87b", hair: "#2f211b", style: "curls", robe: "tunic", top: "#fbf6ea", trim: "#3f6fae", bulla: true },
	iulia: { skin: "#8a5a3c", shade: "#6f442a", hair: "#1c1414", style: "bun", robe: "tunic", top: "#4fa7a0", trim: "#2b7480" },
	quintus: { skin: "#b77d52", shade: "#98623b", hair: "#2a1c16", style: "short", robe: "tunic", top: "#8cb36a", trim: "#5f8d3f", bulla: true },
	mater: { skin: "#eec097", shade: "#d79f70", hair: "#5b3320", style: "bun", robe: "stola", top: "#c96a8a", trim: "#f4d9a0" },
	pater: { skin: "#f3cba5", shade: "#dca87b", hair: "#3a2620", style: "short", robe: "toga", top: "#fbf6ea", trim: "#d8cfba" },
	senator: { skin: "#f0c39b", shade: "#d9a274", hair: "#d9d6de", style: "short", robe: "toga", top: "#fffdf6", trim: "#d8cfba", stripe: true },
	magister: { skin: "#c98f63", shade: "#a8714a", hair: "#7d7480", style: "bald", robe: "stola", top: "#7a86cc", trim: "#e9e3d2", beard: true },
	miles: { skin: "#d9a274", shade: "#b87f52", hair: "#3a2418", style: "short", robe: "armour", top: "#b8332a", trim: "#8f241d", helmet: "#c9a24a" },
	hostis: { skin: "#f0c39b", shade: "#d9a274", hair: "#c65a2c", style: "long", robe: "tunic", top: "#5f7f5a", trim: "#8a5a2b", beard: true },
	nuntius: { skin: "#8a5a3c", shade: "#6f442a", hair: "#1c1414", style: "short", robe: "tunic", top: "#e07a3a", trim: "#8f4a1c" },
	nauta: { skin: "#b77d52", shade: "#98623b", hair: "#1c1414", style: "curls", robe: "tunic", top: "#4d86b8", trim: "#fffdf6", beard: true },
	poeta: { skin: "#f0c39b", shade: "#d9a274", hair: "#4a2f20", style: "short", robe: "toga", top: "#fffdf6", trim: "#d8cfba", laurel: true },
	plinius: { skin: "#f0c39b", shade: "#d9a274", hair: "#4a3222", style: "short", robe: "toga", top: "#fffdf6", trim: "#a84a2a", stripe: true },
	archimedes: { skin: "#eec097", shade: "#d79f70", hair: "#e6e2ea", style: "bald", robe: "stola", top: "#5278a8", trim: "#f4d9a0", beard: true },
	hannibal: { skin: "#c98f63", shade: "#a8714a", hair: "#1f1818", style: "curls", robe: "armour", top: "#7a2a6a", trim: "#521a47", beard: true, helmet: "#96a2b0" },
	scipio: { skin: "#f0c39b", shade: "#d9a274", hair: "#4a3222", style: "short", robe: "armour", top: "#b8332a", trim: "#8f241d", helmet: "#e0b64a" },
	daedalus: { skin: "#e0b088", shade: "#c59066", hair: "#c4c0cc", style: "short", robe: "tunic", top: "#b98a52", trim: "#6f4a2e", beard: true },
	ikarus: { skin: "#f3cba5", shade: "#dca87b", hair: "#6b3e22", style: "curls", robe: "tunic", top: "#5ba3c9", trim: "#2f5fa8" },
	orpheus: { skin: "#f0c39b", shade: "#d9a274", hair: "#3d271c", style: "long", robe: "tunic", top: "#74408f", trim: "#f4d9a0", laurel: true },
	odysseus: { skin: "#c98f63", shade: "#a8714a", hair: "#2b1d17", style: "curls", robe: "armour", top: "#2f5fa8", trim: "#1c3d6e", beard: true },
	ovid: { skin: "#f0c39b", shade: "#d9a274", hair: "#4a2f20", style: "short", robe: "toga", top: "#fbf6ea", trim: "#b5473a", laurel: true },
	tribun: { skin: "#d9a274", shade: "#b87f52", hair: "#2f211b", style: "short", robe: "toga", top: "#f5ebd4", trim: "#8c4a12" },
} satisfies Record<string, Look>;

export type Who = keyof typeof LOOKS;

export const NAMES: Record<Who, string> = {
	lucia: "Lucia",
	marcus: "Marcus",
	iulia: "Iulia",
	quintus: "Quintus",
	mater: "Cornelia",
	pater: "Tullius",
	senator: "Senator",
	magister: "Lehrer",
	miles: "Soldat",
	hostis: "Gegner",
	nuntius: "Bote",
	nauta: "Seemann",
	poeta: "Dichter",
	plinius: "Plinius",
	archimedes: "Archimedes",
	hannibal: "Hannibal",
	scipio: "Scipio",
	daedalus: "Daedalus",
	ikarus: "Ikarus",
	orpheus: "Orpheus",
	odysseus: "Odysseus",
	ovid: "Ovid",
	tribun: "Volkstribun",
};

const CAP =
	"M-26 3C-31-34-8-40 2-39 25-39 31-17 26 3 22-9 13-19 0-19-11-18-21-10-26 3Z";

function hairBehind(look: Look): string {
	if (look.style === "ponytail")
		return `<path d="M10-26C42-38 56-4 40 28 37 10 30-2 16-8Z" fill="${look.hair}"/>`;
	if (look.style === "long")
		return `<path d="M-29 0C-33-38 33-38 29 0L33 40C18 48-18 48-33 40Z" fill="${look.hair}"/>`;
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
	if (look.style === "bald")
		return `<path d="M-26 6C-31-8-28-20-22-24-23-14-23-4-20 6ZM26 6C31-8 28-20 22-24 23-14 23-4 20 6Z" fill="${look.hair}"/>`;
	if (look.style === "bun")
		return `<circle cy="-42" r="12" fill="${look.hair}"/><path d="${CAP}" fill="${look.hair}"/>`;
	return `<path d="${CAP}" fill="${look.hair}"/>`;
}
function onTheHead(look: Look): string {
	if (look.helmet)
		return `<path d="M-6-50C-22-74 30-78 34-46L22-36Z" fill="#b8332a"/><path d="M-29 4C-33-44 33-44 29 4L22 16C24-2 20-12 0-12S-24-2-22 16Z" fill="${look.helmet}"/><path d="M-29-10H29" stroke="#8a6a22" stroke-width="4"/>`;
	if (look.laurel)
		return `<g fill="#4f9150">${[-26, -19, -10, 0, 10, 19, 26].map((x, i) => `<ellipse cx="${x}" cy="${-27 + Math.abs(i - 3) * 5}" rx="7" ry="3.600" transform="rotate(${(i - 3) * 22} ${x} ${-27 + Math.abs(i - 3) * 5})"/>`).join("")}</g>`;
	return "";
}
const MOUTH: Record<Mood, string> = {
	happy: '<path d="M-8 12Q0 21 8 12" class="face-line"/>',
	sing: '<ellipse cy="15" rx="5.5" ry="6.5" fill="#6b2430"/><path d="M-3 18Q0 15 3 18" fill="#e5808a"/>',
	worried: '<path d="M-7 17Q0 11 7 17" class="face-line"/>',
	think: '<path d="M-4 15Q3 12 8 14" class="face-line"/>',
};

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
	left?: Arm;
	right?: Arm;
	seated?: boolean;
	mood?: Mood;
	glance?: number;
	holds?: string;
	className?: string;
	wears?: Partial<Pick<Look, "top" | "trim" | "robe">>;
}
const BELT = "#7d5128";
function clothes(look: Look): string {
	const { top, trim, robe } = look;
	const stripe = look.stripe
		? '<path d="M-7-129L-9-76H9L7-129Z" fill="#7a2a6a"/>'
		: "";
	if (robe === "toga")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L33-16C14-8-14-8-33-16Z" fill="${top}"/>${stripe}<path d="M-28-108C-14-70 14-54 32-50L33-16C8-18-22-46-33-84Z" fill="${top}" stroke="${trim}" stroke-width="3"/><path d="M-24-88C-10-58 12-40 32-36M-26-60C-14-40 4-26 22-20" fill="none" stroke="${trim}" stroke-width="3"/>`;
	if (robe === "stola")
		return `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L22-94 36-10C14-4-14-4-36-10L-22-94Z" fill="${top}"/><path d="M-22-94H22" stroke="${trim}" stroke-width="6"/><path d="M-12-88L-18-12M0-88V-9M12-88L18-12" stroke="#000" stroke-width="2.500" opacity=".14"/><path d="M-35-16Q0-8 35-16" fill="none" stroke="${trim}" stroke-width="5"/>`;
	const skirt = `<path d="M-27-112C-26-128-12-130 0-130S26-128 27-112L25-78 32-42C12-36-12-36-32-42L-25-78Z" fill="${top}"/>`;
	if (robe === "armour")
		return `${skirt}<path d="M-26-114C-24-128-12-130 0-130S24-128 26-114L24-72H-24Z" fill="#aab3c0"/><path d="M-25-104H25M-25-92H25M-24-81H24" stroke="#77808e" stroke-width="4"/><path d="M-22-70V-46M-11-70V-44M0-70V-42M11-70V-44M22-70V-46" stroke="#8a6a3a" stroke-width="7"/>`;
	return `${skirt}<path d="M-25-78H25" stroke="${BELT}" stroke-width="6"/><path d="M-31-45Q0-37 31-45" fill="none" stroke="${trim}" stroke-width="5"/><path d="M-9-130Q0-120 9-130" fill="none" stroke="${trim}" stroke-width="4"/>`;
}
export function figure(who: Who, pose: Pose = {}): string {
	const look: Look = { ...LOOKS[who], ...pose.wears };
	const left = pose.left ?? [-38, -92, -32, -68];
	const right = pose.right ?? [38, -92, 32, -68];
	const sleeve =
		look.robe === "armour" ? look.top : look.robe === "toga" ? "#efe6d2" : look.top;
	const arm = (from: number, [ex, ey, hx, hy]: Arm) =>
		`<path d="M${from}-116Q${ex} ${ey} ${hx} ${hy}" fill="none" stroke="${look.skin}" stroke-width="12" stroke-linecap="round"/><path d="M${from}-116Q${(from + ex) / 2} ${(-116 + ey) / 2} ${ex * 0.72 + from * 0.28} ${ey * 0.72 - 32}" fill="none" stroke="${sleeve}" stroke-width="16" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="7.5" fill="${look.skin}"/>`;
	const legs = pose.seated
		? `<path d="M-10-56H-34V-8M10-56H-12V-8" fill="none" stroke="${look.skin}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M-44-5h18M-22-5h18" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>`
		: `<path d="M-12-50V-10M12-50V-10" stroke="${look.skin}" stroke-width="13" stroke-linecap="round"/><path d="M-20-5h13M7-5h13" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M-18-16h12M6-16h12" stroke="#8a5a2b" stroke-width="3"/>`;
	const bulla = look.bulla
		? '<path d="M-10-128L0-106 10-128" fill="none" stroke="#7d5128" stroke-width="2.500"/><circle cy="-103" r="6" fill="#e6b422" stroke="#a87d00" stroke-width="2"/>'
		: "";
	return `<g class="figure ${pose.className ?? ""}">${legs}<rect x="-6" y="-140" width="12" height="20" fill="${look.shade}"/>${clothes(look)}${bulla}${arm(-23, left)}${arm(23, right)}<g transform="translate(0 -160)"><g class="head">${head(who, pose.mood, pose.glance)}</g></g>${pose.holds ?? ""}</g>`;
}

export function portrait(who: Who, mood: Mood = "happy"): string {
	const look: Look = LOOKS[who];
	return `<svg class="portrait" viewBox="-50 -54 100 100" aria-hidden="true"><circle r="48" fill="${who === "marcus" ? "#cfe3f5" : "#fbe3bd"}" cy="-4"/><clipPath id="p-${who}"><path d="M-60-80H60V-4A48 48 0 0 1-60-4Z"/><circle r="48" cy="-4"/></clipPath><g clip-path="url(#p-${who})"><path d="M-36 60C-36 32-20 28 0 28S36 32 36 60Z" fill="${look.top}"/><path d="M-10 29Q0 40 10 29" fill="none" stroke="${look.trim}" stroke-width="5"/><rect x="-7" y="16" width="14" height="16" fill="${look.shade}"/>${look.bulla ? '<circle cy="42" r="5" fill="#e6b422" stroke="#a87d00" stroke-width="1.500"/>' : ""}<g class="head">${head(who, mood)}</g></g></svg>`;
}
