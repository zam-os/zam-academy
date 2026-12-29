// Small drawings for the illustrated travel journal. All use a 100 × 100 grid,
// with the origin at the centre, so a detail can double as a postage stamp.
export const at = (x: number, y: number, art: string, scale = 1) =>
	`<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;
const red = "#f06651",
	gold = "#ffbf3f",
	green = "#39ae82",
	blue = "#589dd9",
	white = "#fff8dd",
	ink = "#233956",
	brown = "#b86d46";
const path = (fill: string, d: string) => `<path fill="${fill}" d="${d}"/>`;
const line = (d: string) => path("none", d);
const dot = (fill: string, x: number, y: number, r: number) =>
	`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const box = (fill: string, x: number, y: number, w: number, h: number, r = 4) =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const wheels =
	dot(ink, -25, 27, 9) +
	dot(ink, 25, 27, 9) +
	dot(white, -25, 27, 3) +
	dot(white, 25, 27, 3);
const windows = [-34, -15, 4, 23]
	.map((x) => box(white, x, -18, 13, 16, 2))
	.join("");
const cloud = path(
	white,
	"M-30 4C-51 2-47-24-26-23C-14-55 22-38 21-22C45-27 53 4 29 4Z",
);
const rim = box(white, -41, -27, 82, 57, 9);
const eyes = dot(ink, -12, -4, 3) + dot(ink, 12, -4, 3);
const icons: Record<string, string> = {
	eraser:
		path(red, "M-43 12L9-35Q15-41 22-34L42-14L-8 35H-21Z") +
		path(white, "M-24-5L0-27L27 0L4 23Z") +
		line("M-8 35H42"),
	house:
		box(white, -32, -5, 64, 43) +
		path(red, "M-43-4L0-41L43-4Z") +
		box(blue, -19, 8, 15, 30) +
		box(gold, 8, 5, 16, 16) +
		line("M16 5V21M8 13H24"),
	shoes: [-18, 17]
		.map((x, i) =>
			at(
				x,
				i ? 11 : -20,
				path(i ? green : blue, "M-22-12Q-10-4 0-14L14-4Q29-2 26 12H-24Z") +
					line("M-22 5H26M-3-7L2-1M4-9L9-4"),
				1.1,
			),
		)
		.join(""),
	dog:
		dot(brown, 0, 1, 33) +
		path("#824736", "M-19-24Q-47-33-45 2T-24 17ZM19-24Q47-33 45 2T24 17Z") +
		dot(white, 0, 15, 19) +
		dot(ink, 0, 7, 6) +
		eyes +
		path(red, "M-7 21H7Q7 42 0 42T-7 21"),
	mouse:
		[-25, 25]
			.map((x) => dot("#a6acc5", x, -19, 19) + dot("#fdafae", x, -19, 10))
			.join("") +
		path("#c5cad7", "M-26 1Q-26-26 0-26T26 1Q25 23 0 36Q-25 23-26 1") +
		at(0, 7, eyes) +
		dot(red, 0, 30, 6) +
		line("M-8 23L-41 12M-8 26L-38 30M8 23L41 12M8 26L38 30"),
	cat:
		path(gold, "M-35-5L-32-37L-14-23Q0-27 14-23L33-37L35 2C40 47-40 47-35-5Z") +
		eyes +
		line(
			"M-3 7L0 10L3 7ZM-12 15Q-7 23 0 10Q7 23 12 15M-24 9L-43 4M-24 14L-43 18M24 9L43 4M24 14L43 18",
		),
	fox:
		path("#e46f2a", "M-36 17L-38-37L-15-23Q0-26 15-23L38-37L36 17L0 40Z") +
		path(white, "M-36 13Q-13 9 0 30Q13 9 36 13L0 40Z") +
		at(0, 6, eyes) +
		dot(ink, 0, 35, 5),
	sheep:
		dot(ink, -31, -6, 10) +
		dot(ink, 31, -6, 10) +
		dot("#655565", 0, 6, 27) +
		[-25, -8, 9, 26]
			.map((x, i) => dot(white, x, i % 3 ? -28 : -22, 13))
			.join("") +
		dot(white, -11, 2, 5) +
		dot(white, 11, 2, 5) +
		dot("#f7b19e", 0, 22, 10),
	lamp:
		path(gold, "M-20-36H20L35 4H-35Z") +
		dot(red, 20, 20, 4) +
		line("M20 5V16M0 5V32") +
		box(blue, -26, 31, 52, 10),
	helmetbike:
		path(blue, "M-43 9A41 41 0 0 1 39 5L46 12H0L-10 23H-43Z") +
		line("M-28 25L-5 41L18 13M-23-8L-11-18M-5-8L7-18M13-8L23-14"),
	apple:
		path(
			red,
			"M0-19C-52-43-43 24-19 35Q-11 39 0 33Q11 39 19 35C43 24 52-43 0-19Z",
		) +
		path(green, "M0-20Q2-45 28-42Q25-20 0-20Z") +
		line("M-7-40L0-20M-24-6L-25 2"),
	wheel:
		dot(white, 0, -6, 33) +
		Array.from(
			{ length: 8 },
			(_, i) =>
				`<g transform="rotate(${i * 45} 0 -6)">${line("M0-6V-39") + dot(i % 2 ? red : blue, 0, -39, 6)}</g>`,
		).join("") +
		path(gold, "M-20 40L0-6L20 40Z") +
		dot(red, 0, -6, 6),
	tower:
		box(blue, -23, -16, 46, 57) +
		box("#d4e4ff", -14, -30, 28, 14) +
		line("M0-44V-30M-12-8V33M0-8V33M12-8V33M-30 41H30"),
	fireworks: [
		[-22, 0],
		[16, -20],
		[19, 19],
	]
		.map(([x, y], i) =>
			at(
				x,
				y,
				dot(gold, 0, 0, 6) +
					Array.from(
						{ length: 8 },
						(_, j) =>
							`<g transform="rotate(${j * 45})">${path(i === 0 ? red : i === 1 ? blue : green, "M-1-11L-3-19L3-19L1-11Z")}</g>`,
					).join(""),
			),
		)
		.join(""),

	ferry:
		box(white, -30, -16, 62, 27) +
		box(red, -19, -35, 12, 19) +
		box(red, 3, -35, 12, 19) +
		[-18, 1, 20].map((x) => dot(blue, x, -4, 5)).join("") +
		path(blue, "M-42 9H43L29 32H-25Z") +
		line("M-43 38Q-34 29-24 38T-4 38T16 38T36 38"),
	cloud: at(0, 12, cloud),
	film:
		box(ink, -38, -30, 76, 61) +
		box(blue, -37, -15, 74, 31) +
		path(white, "M-7-13L17 0-7 13Z") +
		[-30, -14, 2, 18]
			.map((x) => box(white, x, -28, 12, 11, 2) + box(white, x, 18, 12, 11, 2))
			.join(""),
	map:
		path(green, "M-42-25L-14-36 14-26 42-36V24L14 36-14 26-42 36Z") +
		path(white, "M-14-36L14-26V36L-14 26Z") +
		path(red, "M-1 18Q-32-19 0-22Q32-19-1 18Z") +
		dot(white, 0, -9, 6),
	beacon:
		path(white, "M-26 40L-16-16H16L26 40Z") +
		path(red, "M-22 18L-18-2H18L22 18Z") +
		box(gold, -16, -31, 32, 15) +
		path(red, "M-23-31L0-44L23-31Z") +
		line("M-27-23L-41-28M27-23L41-28"),
	drum:
		path(red, "M-38-11H38V25Q0 45-38 25Z") +
		line("M-37-4L-21 29L-3 0L18 29L37-6") +
		path(white, "M-38-11C-38-29 38-29 38-11S-38 7-38-11Z") +
		line("M-42-38L2-10M42-38L18-10") +
		dot(gold, 2, -10, 5) +
		dot(gold, 18, -10, 5),
	calendar:
		box(white, -39, -32, 78, 68, 6) +
		box(red, -39, -32, 78, 20) +
		line("M-22-39V-24M22-39V-24M-24 8L-11 20L19-3"),
	duck:
		path(gold, "M-20-2A18 18 0 1 1 3-10Q27-5 40-15Q42 35 0 35Q-35 35-20-2Z") +
		path(red, "M-28-14L-43-10L-30-4Z") +
		dot(ink, -18, -20, 3) +
		path(white, "M-2 2Q-22 27 24 13Z"),
	flower:
		line("M0-4Q10 19-2 40") +
		path(green, "M3 30Q4 6 36 7Q28 30 3 30Z") +
		[0, 60, 120, 180, 240, 300]
			.map(
				(a) =>
					`<g transform="translate(0 -10) rotate(${a})">${path("#ffda4b", "M0 0Q-25-23 0-33Q25-23 0 0Z")}</g>`,
			)
			.join("") +
		dot("#f58a33", 0, -10, 13),
	headphones:
		path(blue, "M-40 8V-6A40 35 0 0 1 40-6V8H30V-6A30 25 0 0 0-30-6V8Z") +
		box(red, -42, 0, 22, 34, 8) +
		box(red, 20, 0, 22, 34, 8),
	pan:
		path(ink, "M-4-3L35-34Q49-35 42-23L1 8Z") +
		dot("#64758d", -10, 7, 32) +
		dot(gold, -10, 7, 23) +
		box(white, -15, 0, 12, 12, 2),

	backpack:
		line("M-12-29Q0-54 12-29") +
		box("#31745d", -34, -31, 68, 71, 18) +
		box("#71b788", -28, 2, 56, 31, 9) +
		line("M-17 11H17M11 11V17") +
		dot(gold, 0, -13, 8),
	capitol:
		box(white, -21, -19, 42, 29, 18) +
		line("M0-19V-37H18L10-31L18-26H0") +
		box(white, -36, 3, 72, 30) +
		path(gold, "M-43 5L0-10L43 5Z") +
		line("M-26 8V30M-9 8V30M9 8V30M26 8V30") +
		box(white, -42, 30, 84, 8),
	wave:
		path(
			blue,
			"M-46 26C-19 25-18-32 21-31Q37-30 43-13C20-22 9 10 46 21V34H-46Z",
		) +
		path(white, "M-24 0Q-1-42 28-29L42-14L22-14L14-3L5-12L-7-4Z") +
		line("M-25 23Q-6 20-2 9"),
	rain: cloud + line("M-25 15L-34 34M-6 15L-15 34M13 15L4 34M32 15L23 34"),
	sun:
		dot(gold, 0, 0, 25) +
		Array.from(
			{ length: 12 },
			(_, i) => `<g transform="rotate(${i * 30})">${line("M0-34V-43")}</g>`,
		).join(""),
	bus: box(gold, -43, -27, 86, 52, 10) + windows + line("M-42 12H42") + wheels,
	ball:
		dot(white, 0, 0, 39) +
		path(ink, "M0-16L16-4L10 15H-10L-16-4Z") +
		line("M0-16V-38M16-4L36-12M10 15L22 31M-10 15L-22 31M-16-4L-36-12") +
		path(
			ink,
			"M-13-35L0-29L13-35Q0-40-13-35M-38-20L-29-12L-38 0ZM38-20L29-12L38 0ZM8 37L24 25L29 28ZM-8 37L-24 25L-29 28Z",
		),
	bridge:
		line("M-43 33H43M-41 24Q0-28 41 24") +
		box(red, -33, -25, 14, 54) +
		box(red, 19, -25, 14, 54) +
		box(white, -45, 1, 90, 9) +
		line("M-45-3L-26-34Q0 10 26-34L45-3"),
	tree:
		box(brown, -7, 0, 14, 40) +
		path(green, "M0-43L31-9H19L40 17H-40L-19-9H-31Z"),
	ticket:
		path(gold, "M-42-25H42V-8Q24 1 42 10V27H-42V10Q-24 1-42-8Z") +
		line("M16-23V-15M16-5V4M16 15V25M-22-8H6M-22 6H2"),
	train:
		box(blue, -33, -39, 66, 66, 14) +
		box(white, -26, -27, 52, 28) +
		dot(gold, -19, 14, 6) +
		dot(gold, 19, 14, 6) +
		line("M-13 28L-29 43M13 28L29 43M-22 38H22"),
	mountain:
		path(green, "M-46 29L-12-36L4-12L19-24L46 29Z") +
		path(white, "M-28-5L-12-36L4-12L-7-5L-14-13Z"),
	boat:
		path(red, "M-43 13H43L28 34H-26Z") +
		path(white, "M-3 5V-42L-35 5ZM6-24V5H31Z"),
	bike:
		dot(white, -27, 16, 18) +
		dot(white, 27, 16, 18) +
		line("M-27 16L-13-13L0 16H-27M0 16L17-12H-13M27 16L14-27H28M-24-17H-7"),
	guitar:
		path(
			gold,
			"M14-23Q-6-31-12-10Q-42-7-38 17Q-21 49 1 31Q8 23 10 10Q36 3 19-17Z",
		) +
		dot(ink, -9, 5, 9) +
		path(brown, "M-3-6L27-41L39-30L4 1Z") +
		line("M-26 10L-14 22"),
	chat:
		path(white, "M-40-30H40V20H-5L-28 37V20H-40Z") +
		[-21, 0, 21].map((x) => dot(blue, x, -5, 4)).join(""),
	cake:
		path(red, "M-32 2H32L24 36H-24Z") +
		path(white, "M-32 1Q-47-14-24-18Q-15-39 0-27Q23-32 24-16Q48-9 32 1Z") +
		dot(red, 0, -31, 8) +
		line("M-15 10L-12 27M0 10V27M15 10L12 27"),
	clock: dot(red, 0, 0, 40) + dot(white, 0, 0, 33) + line("M0-21V0L17 9"),
	coins:
		box(gold, -38, 4, 49, 10) +
		box(gold, -38, 15, 49, 10) +
		box(gold, -38, 26, 49, 10) +
		dot(gold, 13, -8, 26) +
		dot("#ffe596", 13, -8, 16),
	book:
		path(
			white,
			"M0-24Q-24-36-42-28V29Q-22 21 0 33Q22 21 42 29V-28Q22-36 0-24Z",
		) + line("M0-24V31M-31-14L-12-11M-31 0L-12 4M12-11L31-14M12 4L31 0"),
	lock:
		line("M-20 0V-21C-20-45 20-45 20-21V0") +
		box(gold, -32, -7, 64, 44, 8) +
		dot(ink, 0, 10, 6) +
		line("M0 16V26"),
	camera:
		box(blue, -18, -34, 36, 19) +
		rim +
		dot(ink, 0, 2, 22) +
		dot(blue, 0, 2, 14) +
		dot(white, -4, -3, 4),
	mail: rim + line("M-39-24L0 6L39-24M-39 27L-12-3M39 27L12-3"),
	pencil:
		path(gold, "M-38 40L-32 15L20-36L37-19L-15 34Z") +
		path(red, "M18-34L25-41L42-24L35-17Z") +
		line("M-32 15L-15 34M-24 23L24-25"),
	bag:
		line("M-13-25V-39H13V-25") +
		box(red, -39, -25, 78, 59, 9) +
		box(gold, -24, -25, 9, 59) +
		box(gold, 15, -25, 9, 59),
	cup:
		dot(white, 28, -1, 15) +
		path(white, "M-35-23H24V9Q22 31-4 31Q-35 31-35 9Z") +
		line("M-39 36H33"),
	coat:
		path(
			blue,
			"M-13-35L-30-26L-44 8L-29 15L-20 0V37H20V0L29 15L44 8L30-26L13-35Z",
		) + line("M-13-35L0-14L13-35M0-14V36"),
	star: path(
		gold,
		"M0-42L13-14L44-10L21 11L27 40L0 25L-27 40L-21 11L-44-10L-13-14Z",
	),
	bench:
		box(brown, -39, -26, 78, 24) +
		box(brown, -44, 7, 88, 11) +
		line("M-30-1V35M30-1V35"),
	phone:
		box(ink, -23, -42, 46, 84, 8) +
		box("#a6e2fc", -18, -32, 36, 59) +
		dot(white, 0, 35, 3) +
		line("M30-27Q44-13 31 0M-30-27Q-44-13-31 0"),
	key:
		dot(gold, -17, -15, 23) +
		dot(white, -20, -19, 8) +
		path(gold, "M-6 6L6-6L40 29L28 41L18 31L24 26L16 18L11 23Z"),
	compass:
		dot(gold, 0, 0, 41) +
		dot(white, 0, 0, 33) +
		path(red, "M16-26L9 6L-16 26L-9-6Z") +
		dot(ink, 0, 0, 3),
};
export function motif(icon: string) {
	if (!icons[icon]) throw Error("Unknown drawing: " + icon);
	return `<g stroke="${ink}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</g>`;
}
