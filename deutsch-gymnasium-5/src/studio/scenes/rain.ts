// "Die Maus und das Blatt": the picture plays the story in seven beats.
// 0 alone in the rain, 1 the beetle offers room, 2 the mouse refuses,
// 3 the rain gets heavier, 4 she creeps over, 5 both are dry, 6 she makes room.

export const RAIN_BEATS: readonly number[] = [0.35, 0.35, 0.4, 1, 1, 0.9, 0.55];

/** Second at which each beat begins in fabel.wav (measured from its pauses). */
export const RAIN_CUES: readonly number[] = [0, 3.5, 6.2, 10.1, 11.9, 13.4, 15.2];

export const beatAt = (seconds: number): number =>
	RAIN_CUES.reduce((beat, start, i) => (seconds >= start ? i : beat), 0);

const DROPS = 70;
function drops(): string {
	let seed = 7;
	const next = () => {
		seed = (seed * 16807) % 2147483647;
		return seed / 2147483647;
	};
	return Array.from({ length: DROPS }, (_, i) => {
		const x = Math.round(next() * 860 - 20);
		const length = Math.round(14 + next() * 16);
		return `<line class="drop" style="--y:${Math.round(next() * 360 + 40)}px;--at:${((i + 1) / DROPS).toFixed(2)};animation-delay:-${(next() * 1.2).toFixed(2)}s;animation-duration:${(0.55 + next() * 0.4).toFixed(2)}s" x1="${x}" y1="-30" x2="${x - 5}" y2="${length - 30}"/>`;
	}).join("");
}

let count = 0;
export function rainScene(beat = 0, rain: number = RAIN_BEATS[beat]): string {
	const id = `rain${++count}`;
	return `<svg class="scene rain-scene" viewBox="0 0 800 400" data-beat="${beat}" style="--rain:${rain}" role="img" aria-label="Eine Maus im Regen, daneben ein Käfer unter einem großen Blatt">
	<defs><linearGradient id="${id}s" x2="0" y2="1"><stop stop-color="#8fc3d9"/><stop offset="1" stop-color="#dff0e2"/></linearGradient><linearGradient id="${id}l" x2="1" y2="1"><stop stop-color="#7cc15a"/><stop offset="1" stop-color="#3f8a45"/></linearGradient><clipPath id="${id}c"><path clip-rule="evenodd" d="M0 0H800V400H0ZM424 190H742V400H452Z"/></clipPath></defs>
	<rect width="800" height="400" fill="url(#${id}s)"/><rect class="gloom" width="800" height="400" fill="#23405c"/>
	<g class="clouds" fill="#f4f8f8"><path d="M60 82a30 30 0 0 1 48-24 40 40 0 0 1 72 6 28 28 0 0 1 20 52H78a26 26 0 0 1-18-34Z"/><path d="M330 60a26 26 0 0 1 42-20 34 34 0 0 1 60 4 24 24 0 0 1 16 44H346a22 22 0 0 1-16-28Z"/><path d="M590 74a24 24 0 0 1 38-18 34 34 0 0 1 60 4 24 24 0 0 1 14 42H604a20 20 0 0 1-14-28Z"/></g>
	<path d="M0 262C120 214 260 220 400 262S680 296 800 240V400H0Z" fill="#9ccb86"/><path d="M0 318C160 284 320 300 470 318S700 340 800 312V400H0Z" fill="#6fae62"/>
	<g fill="#4f9150"><path d="M30 352q6-40 2-60 12 26 6 60ZM48 352q14-34 20-44 0 24-12 44ZM368 372q4-36-2-52 14 20 10 52ZM384 372q12-28 20-36-2 22-12 36ZM764 366q2-40-6-60 18 24 14 60Z"/></g>
	<g><rect x="110" y="318" width="10" height="26" rx="4" fill="#f5ead7"/><path d="M92 322a23 20 0 0 1 46 0Z" fill="#d9513f"/><circle cx="106" cy="313" r="3.4" fill="#fff"/><circle cx="121" cy="315" r="3" fill="#fff"/></g>
	<ellipse class="puddle" cx="250" cy="372" rx="120" ry="11" fill="#cfe6f1"/>
	<path d="M728 366C742 300 736 226 700 172" fill="none" stroke="#3f7d3f" stroke-width="13" stroke-linecap="round"/>
	<g class="beetle"><g transform="translate(652 352)"><path d="M-26 0l-9 14M-6 3l-3 14M14 2l6 13" stroke="#2c2435" stroke-width="5" stroke-linecap="round"/><path d="M-44-6C-44-46 36-48 38-4 20 8-28 8-44-6Z" fill="#3f5fb5"/><path d="M-6-37C-2-20 0-8-2 3" stroke="#2c4387" stroke-width="3" fill="none"/><path d="M-34-20C-26-34-12-38-2-37" stroke="#8fa7ea" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-48" cy="-14" r="16" fill="#2c2435"/><path d="M-56-26q-8-18-20-18M-44-29q0-16-8-24" stroke="#2c2435" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="-54" cy="-17" r="5" fill="#fff"/><circle cx="-55.500" cy="-16" r="2.300" fill="#111"/><path d="M-60-6q6 5 12 1" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path class="beckon" d="M-34-4Q-58 2-70-10" stroke="#2c2435" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>
	<g class="mouse"><g class="mouse-body"><path class="tail" d="M-44-10C-86-2-84-48-108-40" fill="none" stroke="#c98f94" stroke-width="6" stroke-linecap="round"/><path d="M-48-4C-54-54 0-66 30-44 44-32 44-8 38 0 14 6-30 6-48-4Z" fill="#9a8f8c"/><path d="M-8 0C-8-22 28-26 36-2Z" fill="#d9cfca"/><circle cx="14" cy="-72" r="16" fill="#9a8f8c"/><circle cx="14" cy="-72" r="9" fill="#e6b3b4"/><path d="M14-44C18-74 58-72 72-36 60-16 26-16 14-44Z" fill="#a79c98"/><circle cx="34" cy="-74" r="17" fill="#a79c98"/><circle cx="34" cy="-73" r="10" fill="#f0c1c1"/><g class="eyes"><circle cx="50" cy="-46" r="4.600" fill="#211b1c"/><circle cx="51.500" cy="-47.500" r="1.400" fill="#fff"/></g><circle cx="72" cy="-36" r="4.500" fill="#d36f7d"/><path class="mouse-sad" d="M54-30q6-5 11-1" stroke="#3c3231" stroke-width="2.200" fill="none" stroke-linecap="round"/><path class="mouse-glad" d="M52-32q7 7 14 0" stroke="#3c3231" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M-20 0v10M20 0v10" stroke="#c98f94" stroke-width="7" stroke-linecap="round"/></g>
		<g class="wet" fill="#bfe0f0"><path d="M-30-62q6 9 0 13-7-4 0-13ZM2-98q6 9 0 13-7-4 0-13ZM62-74q6 9 0 13-7-4 0-13Z"/></g></g>
	<g class="leaf"><path d="M392 206C424 104 560 60 716 178 742 200 748 214 746 226 640 176 500 176 392 206Z" fill="url(#${id}l)"/><path d="M400 202C500 150 620 150 738 214M480 172q-4-28 8-52M560 156q2-34 22-48M636 160q14-22 34-24" fill="none" stroke="#cdeaa8" stroke-width="4" stroke-linecap="round" opacity=".75"/></g>
	<g clip-path="url(#${id}c)" class="rainfall">${drops()}</g>
	<g class="splashes" stroke="#e8f6fb" stroke-width="3" stroke-linecap="round" fill="none"><path d="M470 158l-8-12M474 156v-14M560 136l-8-12M565 134l3-14M640 144l-7-12M645 143l5-13"/></g>
	<g class="say say-offer" transform="translate(560 262)"><path d="M-62-34H34a18 18 0 0 1 18 18V8A18 18 0 0 1 34 26H22L26 46 2 26H-62A18 18 0 0 1-80 8V-16A18 18 0 0 1-62-34Z" fill="#fff"/><path d="M-60 6C-48-22-20-26 4-10-14-8-32-6-60 6Z" fill="#59a84d"/><path d="M20-20l12 12-12 12M-2-8H30" transform="rotate(180 14 -4)" stroke="#33415c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
	<g class="say say-refuse" transform="translate(300 226)"><path d="M-58-40H44A18 18 0 0 1 62-22V10A18 18 0 0 1 44 28H-18L-34 52-36 28H-58A18 18 0 0 1-76 10V-22A18 18 0 0 1-58-40Z" fill="#fff"/><path d="M-46 8C-46-10-18-12-16 8Z" fill="#3f5fb5"/><circle cx="-48" cy="5" r="6" fill="#2c2435"/><path d="M12-20L42 12M42-20L12 12" stroke="#d2423a" stroke-width="8" stroke-linecap="round"/></g>
	<g class="say say-thanks" transform="translate(520 236)"><path d="M-40-34H40A18 18 0 0 1 58-16V8A18 18 0 0 1 40 26H4L-8 46-14 26H-40A18 18 0 0 1-58 8V-16A18 18 0 0 1-40-34Z" fill="#fff"/><path d="M0 18C-32-4-22-26-8-24-2-23 0-17 0-15 0-17 2-23 8-24 22-26 32-4 0 18Z" fill="#dc4d62"/></g>
	</svg>`;
}

export function setRain(scene: Element | null, beat: number, rain?: number): void {
	const svg = scene as SVGElement | null;
	if (!svg) return;
	svg.dataset.beat = String(beat);
	svg.style.setProperty("--rain", String(rain ?? RAIN_BEATS[beat]));
}
