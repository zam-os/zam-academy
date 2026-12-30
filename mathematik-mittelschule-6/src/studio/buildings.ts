import { ALL_LESSONS } from "../curriculum";
import { stops } from "./content/stops";
import { box, dot, INK, stroke, times } from "./scenes/ink";
import { at } from "./scenes/picture";

export const buildingName = (id: string) => stops[id].house;
export const planNumber = (id: string) => ALL_LESSONS.findIndex((l) => l.id === id) + 1;
const roofs = ["#b33d39", "#225d80", "#176b62", "#823967", "#7a4931"];
const walls = [
	"#ffdb85",
	"#91d7cb",
	"#f9b398",
	"#92c5df",
	"#f8cfb9",
	"#feebb1",
	"#bda9dc",
];
/** Seven different quays. Every new facade gets a sign from its own trade. */
export function building(id: string): string {
	const i = planNumber(id) - 1,
		h = 48 + 10 * (i % 3),
		roof = roofs[i % 5],
		wall = walls[i % 7];
	const crest =
		i % 3 === 0
			? `M-47 -${h}l47 -27 47 27Z`
			: i % 3 === 1
				? `M-47 -${h}l12 -17h68l14 17Z`
				: `M-46 -${h}v-9h92v9Z`;
	const shop =
		box(-40, -h, 80, h, wall, 3) +
		box(26, -h, 14, h, "#63333c", 0, 'opacity=".15"') +
		`<path d="${crest}" fill="${roof}"/>` +
		box(-9, -27, 18, 27, INK, 3) +
		dot(4, -11, 1.8, "#ffe885") +
		times(2, (j) =>
			at(
				j ? 24 : -24,
				0,
				box(-9, -25, 18, 17, "#28506c", 2) +
					box(-7, -23, 14, 13, "#fff4bf", 1) +
					stroke("M0-24v14", INK, 1.6),
			),
		) +
		times(9, (j) => box(-40.5 + 9 * j, -34, 9, 7, j % 2 ? roof : "#fffaf0", 2)) +
		(i % 2
			? stroke(`M26 -${h}v-27`, INK, 2) + box(27, -h - 27, 19, 10, "#ed553a")
			: "");
	const tower =
		`<path d="M-25 0L-16-75H16L25 0Z" fill="${wall}"/><path d="M-20-20H20M-19-40H19" stroke="${roof}" stroke-width="10"/>` +
		box(-22, -81, 44, 21, INK, 4) +
		box(-16, -78, 32, 14, "#ffffbd") +
		`<path d="M-25-81L0-101 25-81Z" fill="${roof}"/>` +
		box(-6, -14, 12, 14, INK, 2);
	const insignia = [
		stroke("M-8 2q4-6 8 0t8 0", "white", 3),
		dot(0, 0, 8, "none", 'stroke="white" stroke-width="3"'),
		stroke("M-7 6L0-7L7 6Z", "white", 3),
		stroke("M-7 0H7M0-7V7", "white", 3),
		stroke("M-6 6L6-6", "white", 3),
	];
	return (
		(i === 13 || i === 16 || i === 27 ? tower : shop) +
		at(
			0,
			i === 13 || i === 16 || i === 27 ? -43 : -h + 3,
			dot(0, 0, 13, INK) + insignia[i % 5],
		)
	);
}
export const buildingIcon = (id: string): string =>
	`<svg class="building-icon" viewBox="-54 -108 108 112" aria-hidden="true">${building(id)}</svg>`;
