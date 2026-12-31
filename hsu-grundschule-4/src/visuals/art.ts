import { escapeHtml } from "../model/format";

type Choice = [label: string, observation: string, thumbnailHtml?: string];

export interface Visual {
	choices: Choice[];
	diagram?: (index: number) => string;
}

// Each button has its own illustration, or they explore one shared diagram.
export function gallery(...choices: [string, string, string][]): Visual {
	return { choices: choices.map(([label, note, art]) => [label, note, drawing(art)]) };
}

export function diagram(
	choices: [label: string, observation: string][],
	draw: (index: number) => string,
): Visual {
	return { choices, diagram: draw };
}

export function drawing(body: string, description?: string): string {
	const wide = description !== undefined;
	return `<svg viewBox="0 0 ${wide ? "360 164" : "120 96"}" ${wide ? `role="img" aria-label="${escapeHtml(description)}"` : 'aria-hidden="true"'}
		fill="none" stroke="#293e46" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4">
		${body}
	</svg>`;
}

export function text(x: number, y: number, value: string, size = 14, color = "#213946") {
	return `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" stroke="none"
		font-size="${size}" font-weight="800">${escapeHtml(value)}</text>`;
}

export function at(x: number, y: number, body: string, scale = 1) {
	return `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
}

export function repeat(count: number, part: (i: number) => string) {
	return Array.from({ length: count }, (_, i) => part(i)).join("");
}

export const sun = `<circle r="16" fill="#ffcd56" stroke="#ba651a"/>
	${repeat(12, (i) => `<path transform="rotate(${i * 30})" d="M0 -21v-5" stroke="#ba651a" stroke-width="3"/>`)}`;
export const drop = `<path d="M0 -31C-6 -19 -22 -3 -22 9a22 22 0 0 0 44 0C22 -4 5 -19 0 -31Z" fill="#66c9ef"/>
	<path d="M-10 2q-7 11 3 17" stroke="white" stroke-width="4"/>`;
export const flame = `<path d="M42 84Q9 67 34 31q2 15 11 18Q38 28 62 6q0 17 15 29l8-10q27 42-7 59Z" fill="#f36433"/>
	<path d="M48 84q-14-20 8-36l2 13 13-15q21 34-1 38Z" fill="#ffdb59" stroke="none"/>`;
export const pine = `<path d="M0 0v-20" stroke="#75472e" stroke-width="6"/>
	<path d="M0 -64l-16 26h7l-14 25h46L9 -38h7Z" fill="#389277"/>
	<path d="M0 -58v42h17L4 -40h7Z" fill="#236755" stroke="none"/>`;
export const book = `<path fill="#f19251" d="M11 23h98v56H11z"/>
	<path fill="#fffdf3" d="M60 26Q42 12 16 17v54q25-5 44 6 19-11 44-6V17Q80 12 60 26z"/>
	<path d="M60 26v51M25 31q11-2 24 3m-24 8q11-2 24 3m20-10q11-6 25-4M69 46q11-6 25-4" stroke="#799ba4"/>`;
export const phone = `<rect x="34" y="6" width="52" height="84" rx="8" fill="#334955"/>
	<rect x="39" y="13" width="42" height="65" rx="4" fill="#fffdf2"/>
	<path stroke="white" d="M55 84h10"/>`;
export const call =
	phone +
	text(60, 44, "112", 21, "#b33328") +
	`<path fill="#3ba87a" d="M46 63q14-17 28 0l-6 5-5-7h-6l-5 7z"/>`;

export function portrait(skin: string, hair: string, shirt: string) {
	return `<path d="M23 91q4-28 37-28t37 28" fill="${shirt}"/>
		<path d="M33 44c-11-8-12 13 0 12q5 17 27 17t27-17c11 0 12-19 0-12V30H33Z" fill="${skin}"/>
		<path d="M31 46C16 9 53 3 66 8q32 1 22 38Q75 39 73 25q-9 10-31 6z" fill="${hair}"/>
		<path d="M47 45v3m25-3v3" stroke-width="4"/><path d="M54 58q6 6 12 0"/>`;
}
