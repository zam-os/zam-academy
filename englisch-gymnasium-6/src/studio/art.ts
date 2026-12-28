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
const icons: Record<string, string> = {
	ferry:
		box(white, -30, -16, 62, 27) +
		box(red, -19, -35, 12, 19) +
		box(red, 3, -35, 12, 19) +
		[-18, 1, 20].map((x) => dot(blue, x, -4, 5)).join("") +
		path(blue, "M-42 9H43L29 32H-25Z") +
		line("M-43 38Q-34 29-24 38T-4 38T16 38T36 38"),
	locker:
		box(blue, -32, -40, 64, 80, 5) +
		box(white, -24, -33, 48, 66, 2) +
		line("M-12-24H12M-12-16H12M-12-8H12M12 5V18") +
		dot(gold, 12, 14, 7),
	pancakes:
		box(blue, -42, 25, 84, 10) +
		[-1, 0, 1].map((n) => box(gold, -36, n * 14 - 6, 72, 16, 8)).join("") +
		path(brown, "M-28-19L-5-27H28L20-18V-2Q12 6 8-2V-12H-28Z") +
		box(white, -14, -32, 23, 11),

	cloud: at(0, 12, cloud),
	card:
		box(blue, -42, -26, 84, 54, 8) +
		dot(white, -22, -6, 9) +
		path(gold, "M-36 17Q-24-9-8 17Z") +
		line("M0-12H33M0 0H19M0 12H27"),
	cue:
		box(white, -37, -30, 74, 60) +
		line("M-20-15H22M-20 0H28M-20 15H12") +
		box(red, -27, -38, 18, 14),
	film:
		box(ink, -38, -30, 76, 61) +
		box(blue, -37, -15, 74, 31) +
		path(white, "M-7-13L17 0-7 13Z") +
		[-30, -14, 2, 18]
			.map((x) => box(white, x, -28, 12, 11, 2) + box(white, x, 18, 12, 11, 2))
			.join(""),
	thermo:
		path(white, "M-10 12V-28a10 10 0 0 1 20 0V12a17 17 0 1 1-20 0Z") +
		dot(red, 0, 26, 10) +
		box(red, -4, -12, 8, 36) +
		line("M18-25H34M18-14H28M18-3H34"),
	map:
		path(green, "M-42-25L-14-36 14-26 42-36V24L14 36-14 26-42 36Z") +
		path(white, "M-14-36L14-26V36L-14 26Z") +
		path(red, "M-1 18Q-32-19 0-22Q32-19-1 18Z") +
		dot(white, 0, -9, 6),
	cross:
		box(white, -38, -38, 76, 76, 13) +
		path(green, "M-11-29H11V-11H29V11H11V29H-11V11H-29V-11H-11Z"),
	beacon:
		path(white, "M-26 40L-16-16H16L26 40Z") +
		path(red, "M-22 18L-18-2H18L22 18Z") +
		box(gold, -16, -31, 32, 15) +
		path(red, "M-23-31L0-44L23-31Z") +
		line("M-27-23L-41-28M27-23L41-28"),
	helmet:
		path(red, "M-23-20Q-11-58 34-32L41-14Q17-25-3-15Z") +
		path(
			gold,
			"M-35 6C-36-35 29-34 32 0L42 11H25L28 34L12 39L4 7H-20L-26 31L-34 26Z",
		) +
		box(brown, -39, -3, 58, 12) +
		dot(white, 16, 5, 7),
	wall:
		[-28, -6, 16]
			.map((y, i) =>
				[-42, -14, 14]
					.map((x) => box(i === 1 ? "#c8996e" : "#efbd87", x, y, 28, 21, 2))
					.join(""),
			)
			.join("") + line("M-34-31V-39H-17V-31M14-31V-39H31V-31"),
	road:
		path("#778394", "M-39 38L-10-37H10L39 38Z") +
		box(white, -2, -27, 4, 10) +
		box(white, -3, -9, 6, 13) +
		box(white, -4, 15, 8, 17),
	spring:
		path(blue, "M-41 10Q-4-10 41 10L32 32Q0 45-32 32Z") +
		path("#b6edec", "M-41 10Q0 32 41 10Q0-8-41 10Z") +
		[-18, 0, 18].map((x) => at(x, 0, line("M0 0C18-15-17-20 1-37"))).join(""),
	drum:
		path(red, "M-38-11H38V25Q0 45-38 25Z") +
		line("M-37-4L-21 29L-3 0L18 29L37-6") +
		path(white, "M-38-11C-38-29 38-29 38-11S-38 7-38-11Z") +
		line("M-42-38L2-10M42-38L18-10") +
		dot(gold, 2, -10, 5) +
		dot(gold, 18, -10, 5),
	tent:
		path(green, "M-42 30L-8-31 16-24 44 31Z") +
		path(gold, "M-42 30L-8-31 22 30Z") +
		path(brown, "M-23 30L-9-7 4 30Z") +
		line("M-13-41L-8-31L-2-41"),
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
	houseboat:
		path(blue, "M-44 13H44L30 35H-29Z") +
		box(white, -30, -24, 60, 37) +
		path(red, "M-40-22L0-44 40-22Z") +
		box(gold, -9, -14, 18, 27) +
		line("M-38 42Q-28 35-18 42T2 42 22 42 42 42"),
	crate:
		box(brown, -34, -23, 68, 58) +
		path(gold, "M-34-23L-18-36H42L34-23Z") +
		line("M-34-8H34M-34 20H34M0-23V35"),
	left:
		box(brown, -5, -26, 10, 65) +
		path(green, "M-44-13L-13-37V-26H39V0H-13V11Z"),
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
