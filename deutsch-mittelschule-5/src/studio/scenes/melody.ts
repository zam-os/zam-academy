// "Die fremde Melodie": 0 before the rehearsal, 1 Leila sings and falters,
// 2 Jona hums on, 3 Leila moves aside and Jona joins her.
import { figure } from "../people";

export const MELODY_BEATS = 4;

const note = (x: number, y: number, colour: string, i: number, broken = false) =>
	`<g class="note ${broken ? "broken" : ""}" style="--i:${i}" transform="translate(${x} ${y})"><g><ellipse cx="0" cy="0" rx="10" ry="7.500" transform="rotate(-18)" fill="${colour}"/><path d="M9-3V-42${i % 2 ? "q16 6 12 22" : ""}" stroke="${colour}" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>`;

export function melodyScene(beat = 0): string {
	const mic =
		'<g transform="translate(20 -128)"><path d="M0 4L12 26" stroke="#39363f" stroke-width="7" stroke-linecap="round"/><circle r="8.500" fill="#8f8b99"/></g>';
	return `<svg class="scene melody-scene" viewBox="0 0 800 400" data-beat="${beat}" role="img" aria-label="Leila probt am Rand des Pausenhofs, Jona sitzt auf einer Bank">
	<defs><linearGradient id="melody-sky" x2="0" y2="1"><stop stop-color="#ffd9a1"/><stop offset="1" stop-color="#fff3d8"/></linearGradient></defs>
	<rect width="800" height="400" fill="url(#melody-sky)"/><circle cx="694" cy="70" r="34" fill="#ffb84d" opacity=".8"/>
	<path d="M250 66H646V262H250Z" fill="#e8a27c"/><path d="M236 70L448 14 660 70Z" fill="#a94f43"/><path d="M412 196h72v66h-72Z" fill="#7a3d35"/><circle cx="448" cy="50" r="13" fill="#fff6e3"/><path d="M448 42v8l6 4" stroke="#7a3d35" stroke-width="3" fill="none"/>
	<g fill="#bfe1e8" stroke="#fff6e3" stroke-width="5">${[276, 338, 512, 574].flatMap((x) => [92, 166].map((y) => `<path d="M${x} ${y}h46v46h-46Z"/>`)).join("")}</g>
	<path d="M0 258H800V400H0Z" fill="#cfb994"/><path d="M0 258H800V272H0Z" fill="#b69c74"/><path d="M96 400C120 340 170 300 220 272M560 272C640 310 690 350 706 400" stroke="#e4d3b2" stroke-width="7" fill="none"/>
	<path d="M0 96Q130 150 262 88T540 84 800 104" fill="none" stroke="#8a5b46" stroke-width="3"/><g>${[20, 74, 128, 182, 236, 300, 362, 424, 486, 548, 612, 676, 738].map((x, i) => `<path class="flag" style="--i:${i}" d="M${x} ${104 + Math.round(16 * Math.sin(i * 0.9))}h28l-14 30Z" fill="${["#d94f70", "#3f7fc4", "#f2b632", "#2f8f7b"][i % 4]}"/>`).join("")}</g>
	<g class="crowd" fill="#8f7c93" opacity=".5">${[300, 338, 384, 520, 566, 604].map((x, i) => `<g class="crowd-kid" style="--i:${i}"><circle cx="${x}" cy="232" r="11"/><path d="M${x - 14} 286v-26a14 14 0 0 1 28 0v26Z"/></g>`).join("")}</g>
	<path d="M42 300C36 200 40 150 58 96" stroke="#7d5638" stroke-width="22" stroke-linecap="round"/><g fill="#6aa65a"><circle cx="36" cy="84" r="50"/><circle cx="84" cy="62" r="46"/><circle cx="60" cy="30" r="44"/></g>
	<g transform="translate(610 344)"><path d="M-84-52H84M-84-32H84" stroke="#9c6a3f" stroke-width="13" stroke-linecap="round"/><path d="M-66-30V20M66-30V20" stroke="#5d4635" stroke-width="10" stroke-linecap="round"/></g>
	<g class="spot"><ellipse cx="236" cy="376" rx="132" ry="16" fill="#fff6cf" opacity=".85"/></g>
	<g class="notes leila-notes">${note(286, 196, "#b8315a", 0)}${note(330, 172, "#b8315a", 1)}${note(374, 190, "#b8315a", 2)}${note(418, 214, "#8d8790", 3, true)}</g>
	<g class="notes jona-notes">${note(462, 184, "#1f5fa8", 0)}${note(506, 164, "#1f5fa8", 1)}${note(550, 178, "#1f5fa8", 2)}</g>
	<g class="notes duet-notes">${note(92, 178, "#1f5fa8", 0)}${note(136, 148, "#b8315a", 1)}${note(318, 146, "#1f5fa8", 2)}${note(362, 168, "#b8315a", 3)}${note(408, 144, "#1f5fa8", 4)}</g>
	<g class="leila"><g transform="translate(220 378)"><g class="mood-sing">${figure("leila", { mood: "sing", right: [42, -92, 26, -116], holds: mic })}</g><g class="mood-worried">${figure("leila", { mood: "worried", glance: 1, right: [42, -92, 32, -76] })}</g><g class="mood-invite">${figure("leila", { mood: "happy", glance: 2, right: [44, -104, 62, -106], left: [-42, -92, -26, -116], holds: '<g transform="translate(-22 -128)"><path d="M0 4L-8 22" stroke="#39363f" stroke-width="7" stroke-linecap="round"/><circle r="8.500" fill="#8f8b99"/></g>' })}</g></g></g>
	<g class="jona-seated"><g transform="translate(622 372)">${figure("jona", { seated: true, mood: "happy", glance: -3 })}</g></g>
	<g class="jona-standing"><g transform="translate(300 380)">${figure("jona", { mood: "sing", glance: -2, left: [-40, -96, -44, -104] })}</g></g>
	</svg>`;
}
export function setBeat(scene: Element | null, beat: number): void {
	if (scene) (scene as SVGElement).dataset.beat = String(beat);
}
