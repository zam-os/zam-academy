// The people of the newspaper and of the stories, drawn from a few shapes.
// A figure stands on the origin (its feet) and is about 200 units tall.

export type Mood = "happy" | "sing" | "worried" | "think" | "asleep";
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
	headphones?: boolean;
}
export const LOOKS = {
	juna: {
		skin: "#f6cfae",
		shade: "#e5af88",
		hair: "#a8492c",
		style: "ponytail",
		top: "#f2b632",
		trim: "#d8951a",
		legs: "#34507a",
		shoes: "#f7f3ea",
		glasses: true,
	},
	emre: {
		skin: "#dba476",
		shade: "#bf8456",
		hair: "#2f211c",
		style: "curls",
		top: "#2f8f7b",
		trim: "#1f6f5f",
		legs: "#5a4a6f",
		shoes: "#e9574b",
		headphones: true,
	},
	leila: {
		skin: "#c98a5c",
		shade: "#ab6f44",
		hair: "#231a1c",
		style: "long",
		top: "#d94f70",
		trim: "#b23656",
		legs: "#2e4a68",
		shoes: "#f7f3ea",
	},
	jona: {
		skin: "#f3c9a5",
		shade: "#dda87e",
		hair: "#c98b3a",
		style: "short",
		top: "#3f7fc4",
		trim: "#2d639e",
		legs: "#5b5148",
		shoes: "#3a3a44",
	},
	sami: {
		skin: "#b97a50",
		shade: "#9a613b",
		hair: "#1d1717",
		style: "short",
		top: "#e07a3a",
		trim: "#bd5d22",
		legs: "#33415c",
		shoes: "#f0ece2",
	},
	ari: {
		skin: "#eab98f",
		shade: "#d39a6c",
		hair: "#5a3420",
		style: "short",
		top: "#e9574b",
		trim: "#c03f36",
		legs: "#3f4d6b",
		shoes: "#f7f3ea",
	},
	jo: {
		skin: "#f8d8bd",
		shade: "#e6b592",
		hair: "#e0b25a",
		style: "bun",
		top: "#5b8fd0",
		trim: "#3f6fae",
		legs: "#6a5a7f",
		shoes: "#3a3a44",
	},
	nuri: {
		skin: "#cf9566",
		shade: "#b37a4c",
		hair: "#2a1e1c",
		style: "curls",
		top: "#7fae5c",
		trim: "#5f8d3f",
		legs: "#4a4f66",
		shoes: "#f0ece2",
	},
	mira: {
		skin: "#f0c39b",
		shade: "#d9a274",
		hair: "#6b3b24",
		style: "ponytail",
		top: "#8f5aa8",
		trim: "#70428a",
		legs: "#33506b",
		shoes: "#f2b632",
	},
	lina: {
		skin: "#8a5a3c",
		shade: "#6f442a",
		hair: "#1c1414",
		style: "bun",
		top: "#f2a33a",
		trim: "#cc7f1c",
		legs: "#2f5d63",
		shoes: "#f7f3ea",
	},
	amira: {
		skin: "#d9a06e",
		shade: "#bd8452",
		hair: "#2b1a18",
		style: "ponytail",
		top: "#3c9aa0",
		trim: "#2a777d",
		legs: "#7a4a5c",
		shoes: "#f2b632",
	},
	mia: {
		skin: "#8f5b3c",
		shade: "#734628",
		hair: "#231a18",
		style: "bun",
		top: "#e27d95",
		trim: "#c05f78",
		legs: "#3d4d6b",
		shoes: "#f7f3ea",
	},
	tom: {
		skin: "#f3c9a5",
		shade: "#dba982",
		hair: "#c98a3a",
		style: "short",
		top: "#5c7fb8",
		trim: "#436497",
		legs: "#4f4a45",
		shoes: "#d9513f",
	},
	jonas: {
		skin: "#eec39a",
		shade: "#d4a377",
		hair: "#6b4a2f",
		style: "curls",
		top: "#7fae5c",
		trim: "#628c43",
		legs: "#3f4a66",
		shoes: "#f2b632",
	},
	lea: {
		skin: "#f4cdab",
		shade: "#dcab86",
		hair: "#3a2a24",
		style: "long",
		top: "#4f94bd",
		trim: "#38749a",
		legs: "#6b4a6f",
		shoes: "#f7f3ea",
	},
	sam: {
		skin: "#edc199",
		shade: "#d3a075",
		hair: "#3b2a22",
		style: "curls",
		top: "#3c8d8a",
		trim: "#2a6c69",
		legs: "#55506f",
		shoes: "#f2b632",
	},
	elif: {
		skin: "#d9a273",
		shade: "#bd8455",
		hair: "#2b1c1b",
		style: "ponytail",
		top: "#7a5bb0",
		trim: "#5d4290",
		legs: "#2f4a66",
		shoes: "#f7f3ea",
	},
	mina: {
		skin: "#a86c45",
		shade: "#8b5533",
		hair: "#1f1717",
		style: "bun",
		top: "#f2a03d",
		trim: "#cf7f1f",
		legs: "#3d4d6b",
		shoes: "#f7f3ea",
	},
	ben: {
		skin: "#f6d2b3",
		shade: "#e0b08a",
		hair: "#8a4a26",
		style: "short",
		top: "#4f94bd",
		trim: "#38749a",
		legs: "#5b5148",
		shoes: "#d9513f",
	},
	aylin: {
		skin: "#e3b083",
		shade: "#c89263",
		hair: "#33221d",
		style: "long",
		top: "#3f9a6a",
		trim: "#2c7550",
		legs: "#433a5a",
		shoes: "#f2b632",
	},
	alex: {
		skin: "#f0c7a0",
		shade: "#d7a67b",
		hair: "#d3a24c",
		style: "curls",
		top: "#d2574a",
		trim: "#a93d33",
		legs: "#33415c",
		shoes: "#f0ece2",
	},
	deniz: {
		skin: "#cf9767",
		shade: "#b27b4c",
		hair: "#241a19",
		style: "short",
		top: "#56708f",
		trim: "#3e5571",
		legs: "#4a3d34",
		shoes: "#f2b632",
	},
	lio: {
		skin: "#e9bd92",
		shade: "#cf9f70",
		hair: "#4a2c1e",
		style: "curls",
		top: "#4f94bd",
		trim: "#38749a",
		legs: "#5b5148",
		shoes: "#f2b632",
	},
	mila: {
		skin: "#f6cfae",
		shade: "#e0b08a",
		hair: "#d9a441",
		style: "ponytail",
		top: "#e9574b",
		trim: "#c03f36",
		legs: "#33415c",
		shoes: "#f7f3ea",
	},
	eva: {
		skin: "#c98a5c",
		shade: "#ab6f44",
		hair: "#2a1a16",
		style: "long",
		top: "#3f9a6a",
		trim: "#2c7550",
		legs: "#433a5a",
		shoes: "#f2b632",
	},
	kim: {
		skin: "#f0c7a0",
		shade: "#d7a67b",
		hair: "#1f1a1c",
		style: "short",
		top: "#7a5bb0",
		trim: "#5d4290",
		legs: "#3f4d6b",
		shoes: "#d9513f",
	},
	/** The two of the Greek saga. */
	theseus: {
		skin: "#d9a273",
		shade: "#bd8455",
		hair: "#3a241a",
		style: "curls",
		top: "#f3ecd8",
		trim: "#c9a86b",
		legs: "#d9a273",
		shoes: "#8a5a34",
	},
	ariadne: {
		skin: "#e3b083",
		shade: "#c89263",
		hair: "#33221d",
		style: "bun",
		top: "#8f5aa8",
		trim: "#70428a",
		legs: "#8f5aa8",
		shoes: "#c9a227",
	},
	/** The child of the fairy tale. */
	kind: {
		skin: "#e8b98f",
		shade: "#cb996e",
		hair: "#7a4a2c",
		style: "short",
		top: "#a9764f",
		trim: "#87593a",
		legs: "#6f6355",
		shoes: "#5a4032",
	},
	/** Grown-ups: the caretaker, a teacher, the librarian, a trainer and a grandfather. */
	care: {
		skin: "#efc6a2",
		shade: "#d6a57b",
		hair: "#8f8b95",
		style: "bun",
		top: "#3f7a8c",
		trim: "#2c5d6d",
		legs: "#46505f",
		shoes: "#2f2a3a",
	},
	wart: {
		skin: "#d8a37a",
		shade: "#bb855c",
		hair: "#4a3a34",
		style: "short",
		top: "#4a6f8a",
		trim: "#34546b",
		legs: "#39434f",
		shoes: "#2f2a3a",
	},
	aydin: {
		skin: "#d9a578",
		shade: "#bd8757",
		hair: "#33231f",
		style: "long",
		top: "#3c8d6a",
		trim: "#2a6d50",
		legs: "#4b3f5c",
		shoes: "#7a3d35",
		glasses: true,
	},
	kaya: {
		skin: "#eec39c",
		shade: "#d3a074",
		hair: "#6b3a2e",
		style: "bun",
		top: "#8a4f8f",
		trim: "#6b3a70",
		legs: "#3f4a5c",
		shoes: "#4a2f3a",
		glasses: true,
	},
	trainer: {
		skin: "#b77d52",
		shade: "#98623b",
		hair: "#3a2418",
		style: "ponytail",
		top: "#d94f70",
		trim: "#b23656",
		legs: "#39404f",
		shoes: "#f7f3ea",
	},
	opa: {
		skin: "#f3cdaa",
		shade: "#dba982",
		hair: "#eceaf0",
		style: "short",
		top: "#7d8f5a",
		trim: "#617142",
		legs: "#5b5148",
		shoes: "#5a4032",
		glasses: true,
	},
} satisfies Record<string, Look>;
export type Who = keyof typeof LOOKS;
export const NAMES: Record<Who, string> = {
	juna: "Juna",
	emre: "Emre",
	leila: "Leila",
	jona: "Jona",
	sami: "Sami",
	ari: "Ari",
	jo: "Jo",
	nuri: "Nuri",
	mira: "Mira",
	lina: "Lina",
	amira: "Amira",
	mia: "Mia",
	tom: "Tom",
	jonas: "Jonas",
	lea: "Lea",
	sam: "Sam",
	elif: "Elif",
	mina: "Mina",
	ben: "Ben",
	aylin: "Aylin",
	alex: "Alex",
	deniz: "Deniz",
	lio: "Lio",
	mila: "Mila",
	eva: "Eva",
	kim: "Kim",
	theseus: "Theseus",
	ariadne: "Ariadne",
	kind: "das Kind",
	care: "Hausmeisterin",
	wart: "Hausmeister",
	aydin: "Frau Aydin",
	kaya: "Frau Kaya",
	trainer: "Trainerin",
	opa: "Opa",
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
	asleep: '<ellipse cy="15" rx="3.500" ry="4" fill="#6b2430"/>',
};

/** Head and hair around the origin, about 60 units tall. */
export function head(who: Who, mood: Mood = "happy", glance = 0): string {
	const look: Look = LOOKS[who];
	const brow = mood === "worried" ? 3 : 0;
	return `${hairBehind(look)}<circle cx="-25" cy="4" r="5.5" fill="${look.shade}"/><circle cx="25" cy="4" r="5.5" fill="${look.shade}"/><rect x="-24" y="-28" width="48" height="56" rx="24" fill="${look.skin}"/><circle cx="-14" cy="11" r="5" fill="#e8705f" opacity=".28"/><circle cx="14" cy="11" r="5" fill="#e8705f" opacity=".28"/>
		${mood === "asleep" ? '<path d="M-14 2Q-9 7-4 2M4 2Q9 7 14 2" class="face-line"/>' : `<g class="eyes"><ellipse cx="${-9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><ellipse cx="${9 + glance}" cy="2" rx="3.1" ry="4" fill="#2a2024"/><circle cx="${-8 + glance}" cy=".6" r="1.1" fill="#fff"/><circle cx="${10 + glance}" cy=".6" r="1.1" fill="#fff"/></g>`}
		<path d="M-14 ${-6 + brow}L-5 ${-7 - brow}M5 ${-7 - brow}L14 ${-6 + brow}" class="face-line" stroke-width="2"/>${MOUTH[mood]}${hairFront(look)}${
			look.glasses
				? '<g fill="none" stroke="#33415c" stroke-width="2"><circle cx="-9.5" cy="2.5" r="7.5"/><circle cx="9.5" cy="2.5" r="7.5"/><path d="M-2 2h4"/></g>'
				: ""
		}${
			look.headphones
				? '<path d="M-28 4C-32-46 32-46 28 4" fill="none" stroke="#34323f" stroke-width="5"/><rect x="-34" y="-4" width="11" height="19" rx="5" fill="#e9574b"/><rect x="23" y="-4" width="11" height="19" rx="5" fill="#e9574b"/>'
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
	return `<svg class="portrait" viewBox="-50 -54 100 100" aria-hidden="true"><circle r="48" fill="${who === "juna" ? "#cfe8e4" : "#fbe3bd"}" cy="-4"/><clipPath id="p-${who}"><path d="M-60-80H60V-4A48 48 0 0 1-60-4Z"/><circle r="48" cy="-4"/></clipPath><g clip-path="url(#p-${who})"><path d="M-36 60C-36 32-20 28 0 28S36 32 36 60Z" fill="${look.top}"/><rect x="-7" y="16" width="14" height="18" fill="${look.shade}"/><g class="head">${head(who, mood)}</g></g></svg>`;
}
