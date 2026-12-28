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
const shoe =
	path(red, "M-39-17H-17Q-5-7 12-4Q36-5 36 14H-39Z") +
	box(white, -40, 10, 78, 10) +
	line("M-12-13L-18-5M-2-9L-8-2");
const icons: Record<string, string> = {
	capitol:
		box(white, -21, -19, 42, 29, 18) +
		line("M0-19V-37H18L10-31L18-26H0") +
		box(white, -36, 3, 72, 30) +
		path(gold, "M-43 5L0-10L43 5Z") +
		line("M-26 8V30M-9 8V30M9 8V30M26 8V30") +
		box(white, -42, 30, 84, 8),
	island:
		path(gold, "M-45 33Q-9 4 44 31Q0 42-45 33Z") +
		path(brown, "M-9 22Q9-1 3-21L-4-20Q2 3-20 23Z") +
		path(
			green,
			"M0-22Q-27-48-40-8L-11-18Q-22-12-20 5L1-16L20 3L13-15L40-8Q31-39 6-24Q6-36 17-40Q-3-47 0-22Z",
		),
	wave:
		path(
			blue,
			"M-46 26C-19 25-18-32 21-31Q37-30 43-13C20-22 9 10 46 21V34H-46Z",
		) +
		path(white, "M-24 0Q-1-42 28-29L42-14L22-14L14-3L5-12L-7-4Z") +
		line("M-25 23Q-6 20-2 9"),
	rain: cloud + line("M-25 15L-34 34M-6 15L-15 34M13 15L4 34M32 15L23 34"),
	snow:
		cloud +
		[-26, 0, 26]
			.map((x) => at(x, 24, line("M0-11V11M-9-5L9 5M-9 5L9-5")))
			.join(""),
	sun:
		dot(gold, 0, 0, 25) +
		Array.from(
			{ length: 12 },
			(_, i) => `<g transform="rotate(${i * 30})">${line("M0-34V-43")}</g>`,
		).join(""),
	blocks:
		box(red, -41, -10, 28, 47) +
		box(blue, -15, -38, 30, 75) +
		box(gold, 14, -24, 26, 61) +
		line(
			"M-31 2h7M-31 15h7M-5-26H5M-5-12H5M-5 2H5M-5 16H5M23-10h8M23 4h8M23 18h8",
		),
	bus: box(gold, -43, -27, 86, 52, 10) + windows + line("M-42 12H42") + wheels,
	ball:
		dot(white, 0, 0, 39) +
		path(ink, "M0-16L16-4L10 15H-10L-16-4Z") +
		line("M0-16V-38M16-4L36-12M10 15L22 31M-10 15L-22 31M-16-4L-36-12") +
		path(
			ink,
			"M-13-35L0-29L13-35Q0-40-13-35M-38-20L-29-12L-38 0ZM38-20L29-12L38 0ZM8 37L24 25L29 28ZM-8 37L-24 25L-29 28Z",
		),
	oval:
		path(brown, "M-43 22Q-39-38 43-22Q37 35-43 22Z") +
		line("M-18 6L18-7M-13-2L-9 10M-3-6L2 6M8-9L13 2M-31-5L-20 22M20-22L31 5"),
	bottle:
		path(
			blue,
			"M-11-31H11V-19Q22-13 22-5V32Q22 40 14 40H-14Q-22 40-22 32V-5Q-22-13-11-19Z",
		) +
		box(red, -14, -42, 28, 12) +
		box(white, -22, 0, 44, 25) +
		path(green, "M0 4Q15 21 0 21Q-15 21 0 4Z"),
	bulb:
		path(gold, "M-13 18C-13 5-30 2-28-15A28 28 0 0 1 28-15C30 2 13 5 13 18Z") +
		line("M-13 26H13M-7 34H7M0 16V-3L-9-11M0-3L9-11"),
	bin:
		path(green, "M-29-21H29L23 39H-23Z") +
		box(green, -36, -29, 72, 10) +
		line("M-10-29V-37H10V-29M-12-6V24M0-6V24M12-6V24"),
	pie:
		path(brown, "M-42-5L-28 25H28L42-5Z") +
		path(gold, "M-43-5Q-34-41 0-20Q34-41 43-5Q0 10-43-5Z") +
		line("M-17-15L-13-10M0-12V-7M17-15L13-10"),
	leaf:
		path("#fa8947", "M-31 35Q-50-19 35-38Q38 44-31 35Z") +
		line("M-38 42L22-20M-14 16V-6M1 2H22"),
	fire:
		path(
			red,
			"M0 41Q-44 37-30-20L-17-3Q0-16-5-43Q22-27 21 2L33-9Q45 36 0 41Z",
		) + path(gold, "M0 38Q-23 32 0 0Q23 31 0 38Z"),
	bridge:
		line("M-43 33H43M-41 24Q0-28 41 24") +
		box(red, -33, -25, 14, 54) +
		box(red, 19, -25, 14, 54) +
		box(white, -45, 1, 90, 9) +
		line("M-45-3L-26-34Q0 10 26-34L45-3"),
	market:
		box(gold, -34, -10, 68, 46) +
		box(white, -26, -4, 52, 23) +
		path(red, "M-30-34H30L44-7H-44Z") +
		path(white, "M-17-34L-24-7H-9L-6-34ZM6-34L9-7H24L17-34Z") +
		line("M-40 20H40"),
	tree:
		box(brown, -7, 0, 14, 40) +
		path(green, "M0-43L31-9H19L40 17H-40L-19-9H-31Z"),
	ticket:
		path(gold, "M-42-25H42V-8Q24 1 42 10V27H-42V10Q-24 1-42-8Z") +
		line("M16-23V-15M16-5V4M16 15V25M-22-8H6M-22 6H2"),
	arrows:
		path(blue, "M-39-24H16V-37L42-17L16 2V-10H-39Z") +
		path(red, "M39 10H-16V-2L-42 17L-16 37V24H39Z"),
	train:
		box(blue, -33, -39, 66, 66, 14) +
		box(white, -26, -27, 52, 28) +
		dot(gold, -19, 14, 6) +
		dot(gold, 19, 14, 6) +
		line("M-13 28L-29 43M13 28L29 43M-22 38H22"),
	castle:
		path(
			"#ca9066",
			"M-40 35V-34H-31V-23H-22V-34H-13V-9H13V-34H22V-23H31V-34H40V35Z",
		) +
		path(ink, "M-10 34V15Q0-1 10 15V34Z") +
		line("M-26-8V2M26-8V2"),
	mountain:
		path(green, "M-46 29L-12-36L4-12L19-24L46 29Z") +
		path(white, "M-28-5L-12-36L4-12L-7-5L-14-13Z"),
	boat:
		path(red, "M-43 13H43L28 34H-26Z") +
		path(white, "M-3 5V-42L-35 5ZM6-24V5H31Z"),
	sign:
		box(brown, -5, -38, 10, 78) +
		path(green, "M-38-29H22L41-16L22-3H-38Z") +
		path(gold, "M37 5H-22L-41 17L-22 29H37Z"),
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
	notes:
		path(blue, "M-22-24L31-38V-22L-22-8Z") +
		line("M-22-8V24M31-22V12") +
		dot(red, -31, 24, 11) +
		dot(red, 22, 12, 11),
	chat:
		path(white, "M-40-30H40V20H-5L-28 37V20H-40Z") +
		[-21, 0, 21].map((x) => dot(blue, x, -5, 4)).join(""),
	cake:
		path(red, "M-32 2H32L24 36H-24Z") +
		path(white, "M-32 1Q-47-14-24-18Q-15-39 0-27Q23-32 24-16Q48-9 32 1Z") +
		dot(red, 0, -31, 8) +
		line("M-15 10L-12 27M0 10V27M15 10L12 27"),
	shoes: at(5, -16, shoe, 0.83) + at(-5, 12, shoe),
	clock: dot(red, 0, 0, 40) + dot(white, 0, 0, 33) + line("M0-21V0L17 9"),
	bowl:
		path(blue, "M-43-1H43Q33 40 0 37Q-33 40-43-1Z") +
		line("M-19-11q8-6 1-13t1-12M1-11q8-6 1-13t1-12M21-11q8-6 1-13t1-12"),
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
	search:
		dot("#94d8ed", -9, -9, 29) +
		path(brown, "M9 16L16 9L42 34L34 42Z") +
		line("M-26-11Q-24-23-11-25"),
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
	hat:
		path(red, "M-38 16C-38-33 23-45 27 9L-38 21Z") +
		path(white, "M-9 16L27 9L44 21Z"),
	key:
		dot(gold, -17, -15, 23) +
		dot(white, -20, -19, 8) +
		path(gold, "M-6 6L6-6L40 29L28 41L18 31L24 26L16 18L11 23Z"),
	cat:
		path("#f9a551", "M-34-31L-11-18H11L34-31V4C35 45-35 45-34 4Z") +
		dot(ink, -14, 0, 3) +
		dot(ink, 14, 0, 3) +
		line("M-4 10Q0 16 4 10M-17 10L-42 6M17 10L42 6M-17 15L-42 20M17 15L42 20"),
	compass:
		dot(gold, 0, 0, 41) +
		dot(white, 0, 0, 33) +
		path(red, "M16-26L9 6L-16 26L-9-6Z") +
		dot(ink, 0, 0, 3),
	board:
		box(green, -45, -6, 90, 15, 7) +
		at(0, -6, wheels) +
		line("M-43-3L-47-12M43-3L47-12"),
};
export function motif(icon: string) {
	if (!icons[icon]) throw Error("Unknown drawing: " + icon);
	return `<g stroke="${ink}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</g>`;
}
