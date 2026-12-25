// "Das Geräusch in der Aula": a dark hall and a torch. The child finds the
// four facts of the opening; the mixer then lets the scene grow tense.
import { figure } from "../people";

export interface Find {
	id: string;
	ask: string;
	answer: string;
	label: string;
	x: number;
	y: number;
}
export const FINDS: Find[] = [
	{
		id: "when",
		ask: "Wann?",
		answer: "nach dem Unterricht",
		label: "Die Uhr an der Wand anleuchten",
		x: 168,
		y: 92,
	},
	{
		id: "where",
		ask: "Wo?",
		answer: "vor der Bühne in der Aula",
		label: "Die Bühne anleuchten",
		x: 470,
		y: 150,
	},
	{
		id: "why",
		ask: "Warum?",
		answer: "die Jacke holen",
		label: "Den Stuhl anleuchten",
		x: 262,
		y: 296,
	},
	{
		id: "what",
		ask: "Was ist seltsam?",
		answer: "Hinter dem Vorhang klirrt ein Schlüssel.",
		label: "Den Boden am Vorhang anleuchten",
		x: 646,
		y: 286,
	},
];

let count = 0;
export function torchScene(
	options: { search?: boolean; beat?: number; found?: string[] } = {},
): string {
	const id = `torch${++count}`;
	const found = options.found ?? [];
	const folds = (from: number, to: number) => {
		const parts: string[] = [];
		for (let x = from; x < to; x += 24)
			parts.push(
				`<path d="M${x} 74h24v206q-12 12-24 0Z" fill="${(x - from) % 48 ? "#a52a3a" : "#c43a49"}"/>`,
			);
		return parts.join("");
	};
	return `<svg class="scene torch-scene ${options.search ? "searching" : ""}" viewBox="0 0 800 400" data-beat="${options.beat ?? 0}" ${options.search ? 'role="group" aria-label="Dunkle Aula mit Bühne und Vorhang. Vier Stellen lassen sich anleuchten."' : 'role="img" aria-label="Sami mit einer Taschenlampe in der dunklen Aula"'}>
	<defs><radialGradient id="${id}g"><stop offset=".5" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="400"><rect width="800" height="400" fill="#fff"/><circle class="light" cx="400" cy="230" r="118" fill="url(#${id}g)"/><g class="lit">${FINDS.map((f) => `<circle class="lit-spot ${found.includes(f.id) ? "on" : ""}" data-lit="${f.id}" cx="${f.x}" cy="${f.y}" r="62" fill="url(#${id}g)"/>`).join("")}</g></mask></defs>
	<rect width="800" height="400" fill="#d9b98c"/><path d="M0 0H800V60H0Z" fill="#b98f61"/><path d="M0 300H800V400H0Z" fill="#a8743f"/><path d="M0 322H800M0 348H800M0 376H800" stroke="#8f5f31" stroke-width="3"/>
	<g transform="translate(168 92)"><circle r="42" fill="#fff8e6" stroke="#5c4632" stroke-width="8"/><path d="M0-30v6M0 24v6M-30 0h6M24 0h6" stroke="#5c4632" stroke-width="4"/><path d="M0 0L16 14M0 0V-24" stroke="#2c2435" stroke-width="5" stroke-linecap="round"/><circle r="4" fill="#c43a49"/></g>
	<path d="M330 280H800V326H330Z" fill="#7d5128"/><path d="M330 280H800V290H330Z" fill="#c98f52"/>
	<path d="M346 60H800V280H346Z" fill="#3a2130"/>
	<g class="shadow" fill="#1b0f18" transform="translate(672 282)"><circle cy="-128" r="26"/><circle cx="6" cy="-160" r="12"/><path d="M-36 0C-36-78-20-100 0-100S38-78 38 0Z"/></g>
	<g class="curtain-left">${folds(346, 540)}</g><g class="curtain-right">${folds(540, 804)}</g><path d="M336 50H800V84q-19 20-38 0t-39 0-39 0-39 0-39 0-39 0-39 0-39 0-39 0-39 0-39 0-36 0Z" fill="#8c2030"/><path d="M336 46H800V56H336Z" fill="#e0b04c"/>
	<g transform="translate(262 296)"><path d="M-30-46V50M30-46V50M-30 4H30" stroke="#5c4632" stroke-width="8" stroke-linecap="round"/><path d="M-32-52C-20-62 20-62 32-52L42 24H-42Z" fill="#2f8f7b"/><path d="M0-58V24M-22-4h12M10-4h12" stroke="#1f6f5f" stroke-width="4"/><path d="M-30-50Q-52-20-48 14M30-50Q52-20 48 14" stroke="#1f6f5f" stroke-width="13" fill="none" stroke-linecap="round"/></g>
	<g class="keys" transform="translate(646 286)"><circle r="13" fill="none" stroke="#f0c64a" stroke-width="5"/><path d="M10 8L34 20M28 17l-4 8M34 20l-4 8M-6 12L-18 32M-14 26l8 4M4 13L8 38M8 32h8" stroke="#f0c64a" stroke-width="5" fill="none" stroke-linecap="round"/><g class="clink" stroke="#fff3b8" stroke-width="5" stroke-linecap="round"><path d="M-26-16l-14-10M-4-28v-16M22-20l12-12"/></g></g>
	<rect class="dark" width="800" height="400" fill="#0c1026" mask="url(#${id}m)"/>
	<g class="sami"><g transform="translate(92 402)"><g class="walk">${figure("sami", { mood: "worried", glance: 3, right: [48, -100, 66, -96], holds: '<g transform="translate(66 -98) rotate(-16)"><rect x="-6" y="-6" width="30" height="13" rx="4" fill="#4c5a78"/><path d="M22-10h11v21H22Z" fill="#8797bb"/><path d="M33-8v17" stroke="#fff3b8" stroke-width="4"/></g>' })}</g></g></g>
	${options.search ? FINDS.map((f) => `<g class="find ${found.includes(f.id) ? "found" : ""}" role="button" tabindex="0" data-find="${f.id}" aria-label="${f.label}" transform="translate(${f.x} ${f.y})"><circle r="56" fill="transparent"/><circle class="find-ring" r="56" fill="none"/></g>`).join("") : ""}
	</svg>`;
}

export function aimLight(scene: Element | null, x: number, y: number): void {
	const light = scene?.querySelector(".light");
	light?.setAttribute("cx", String(Math.round(x)));
	light?.setAttribute("cy", String(Math.round(y)));
}
