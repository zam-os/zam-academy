// Specimens are centred on the origin. They fit inside a 100 × 100 field.
import * as animal from "./fauna";
import * as plant from "./nature";
import { dog, hedgehog } from "./props";
import { at } from "./picture";

const ink = "#284459",
	green = "#388346",
	gold = "#ffb132",
	pink = "#e8676c",
	blue = "#3389b7",
	cream = "#fff5ce";
const dot = (x: number, y: number, r: number, c = ink) =>
	`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const oval = (x: number, y: number, w: number, h: number, c: string) =>
	`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
const draw = (d: string, c = ink, w = 0) =>
	`<path d="${d}" ${w ? `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"` : `fill="${c}"`}/>`;
const repeat = (n: number, fn: (i: number) => string) =>
	Array.from({ length: n }, (_, i) => fn(i)).join("");
const radial = (n: number, art: string) =>
	repeat(n, (i) => at(0, 0, art, 1, (i * 360) / n));
const eye = (x: number, y: number) => dot(x, y, 6, "white") + dot(x, y, 3);
const ticks = repeat(6, (i) =>
	draw(`M-7 ${i * 10 - 26}h${i % 2 ? 7 : 13}`, ink, 2),
);
const note =
	draw("M-33-42H33V42H-33Z", "#ca8653") +
	draw("M-28-36H28V36H-28Z", "#fffefa") +
	draw("M-14-36H14", ink, 11) +
	draw("M-17-15H14M-17 1H18M-17 17H7", blue, 5);
const drop =
	draw("M0-42Q-49 14-21 32Q0 48 21 32Q49 14 0-42", blue) +
	draw("M-15 6Q-20 18-9 23", "#b9edff", 6);
const glass =
	draw("M7 9L35 39", ink, 13) +
	dot(-11, -9, 32, ink) +
	dot(-11, -9, 26, "#b5e3ed") +
	draw("M-29-8Q-28-24-11-27", "white", 5);
const lens = (x: number) =>
	at(
		x,
		0,
		draw("M-12-30H12L21 16H-21Z", ink) +
			dot(0, 17, 21, ink) +
			dot(0, 17, 15, blue) +
			dot(-5, 12, 5, "#bdecfe") +
			draw("M-9-36H9", ink, 8),
	);
const sun =
	radial(12, draw("M0-32V-43", "#d87b20", 5)) +
	dot(0, 0, 26, gold) +
	dot(-8, -9, 8, "#ffe78e");
const flower = plant.blossom(40, "#ffc5cb");
const leaf = at(-19, 34, plant.leaf(79, 35), 1, 30);
const seed = plant.seed("#a74c30", 2.7);
const sprout =
	at(0, 35, plant.bean(58, 0, 1), 0.85) + oval(0, 36, 37, 5, "#9d6943");
const roots =
	draw(
		"M0-40V-11M0-12L-7 11 0 42M0-12L23 10 29 30M-3-7L-29 10-40 28M-7 11L-22 31M16 4L37 10M-27 9L-34 7M-2 23L13 34",
		"#a66a31",
		4,
	) + at(0, -29, plant.leaf(26, 12), 1, 64);
const water = repeat(3, (i) =>
	at(0, 14 + i * 10, draw("M-43 0q11-10 22 0t22 0t22 0t22 0", blue, 4)),
);
const axes = draw("M-39-38V36H41", ink, 4);
const cells = repeat(6, (i) =>
	at(
		((i % 3) - 1) * 27,
		(i < 3 ? -1 : 1) * 19,
		`<rect x="-13" y="-18" width="26" height="36" rx="6" fill="#c6de7d" stroke="#468354" stroke-width="2"/>` +
			dot(3, 5, 6, "#9561b3"),
	),
);
const fish = at(0, 0, animal.trout(), 0.39);
const fishSide = draw("M-30-4Q8-8 30 0", "#fff7b2", 3);
const stickle =
	fish +
	draw("M-28 4Q-17 17-3 11", "#de4428", 5) +
	draw("M-12-11l-2-12M-4-12l-2-13M5-12l-2-11", ink, 2);
const feather = at(
	0,
	0,
	draw("M0 32Q-35 22 0-47Q35-2 0 31", "#53749d") +
		draw("M0 43V-33M0 4L-11-11M0 17L11 1M0-6L9-17", cream, 3),
	1,
	32,
);
const bone =
	draw("M-27 24L28-25", "#946542", 28) +
	draw("M-27 24L28-25", cream, 23) +
	draw("M-24 22L27-23", "#dca560", 15) +
	draw("M-24 16l17 1-2-15 16 1-1-15 17 2-1-13", cream, 4) +
	dot(28, -25, 10, "#9d6336");
const egg =
	draw("M0-42C-34-42-49 42 0 42S34-42 0-42", "#ad7950") +
	draw("M0-38C-30-38-43 38 0 38S30-38 0-38", cream);
const mouse = (fur = "#765447") =>
	draw("M14 8Q46 18 42-11", "#d87768", 3) +
	oval(1, 1, 29, 19, fur) +
	dot(-23, 1, 15, fur) +
	dot(-18, -14, 10, fur) +
	dot(-18, -14, 6, "#ea998e") +
	dot(-37, 5, 4) +
	dot(-29, -1, 2.7);
const birdHead = (beak: string) =>
	dot(12, 0, 31, "#396988") +
	draw("M-12 0Q15 5 38 15Q14 44-12 14Z", "#eee2c3") +
	draw(beak, "#f49b21") +
	eye(0, -8);
const pad = (toes: number) =>
	repeat(toes, (i) =>
		at(0, 2, oval(0, -33, 7, 10, "#79513c"), 1, (i - (toes - 1) / 2) * 28),
	);
const hoof =
	draw("M-29 22Q-42-34 0-37Q42-34 29 22L9 28 0 4-9 28Z", "#79513c") +
	draw("M-23 13Q-26-26 0-27Q26-26 23 13", "#bd9979", 6);
const tooth = (d: string) =>
	draw("M-38 29Q0 12 38 29V42H-38Z", pink) +
	draw(d, "#c79c63") +
	at(0, 0, draw(d, "#fff9e6"), 0.88);
const grass = repeat(7, (i) =>
	at(
		(i - 3) * 9,
		34,
		plant.leaf(50 + (i % 3) * 13, 10, i % 2 ? green : "#8aac33"),
		1,
		(i - 3) * 5,
	),
);
const pond = water + at(-1, -10, fish, 0.85);
const larva = at(-23, 0, animal.tadpole(), 0.64);
const branch = draw("M-18-8L-11-31M-15-16L-25-28M-14-20L0-28", "#cc4655", 4);
const nestling =
	oval(0, 0, 10, 12, "#d68666") +
	draw("M-7-7L-3-25 1-13 9-21 7-6Z", gold) +
	draw("M-7-2Q-4 0-2-2", ink, 1.5);
const rabbit = at(0, 31, plant.hare(), 0.49);
export const ART: Record<string, string> = {
	water: at(0, -23, water),
	bee: at(0, 0, plant.bee(), 0.78),
	sound:
		dot(-27, 0, 7, ink) +
		repeat(3, (i) =>
			at(-25, 0, draw("M13-17 Q31 0 13 17", blue, 3), 1 + i * 0.7),
		),
	bear:
		dot(0, 3, 33, "#854730") +
		dot(-26, -22, 13, "#854730") +
		dot(26, -22, 13, "#854730") +
		eye(-13, -3) +
		eye(13, -3) +
		oval(0, 17, 17, 13, "#f2bc86") +
		dot(0, 12, 6),
	horse:
		draw(
			"M-18 25L-35 16-9-24-11-40 5-30 20-40 21-19 38 32H10L1 4Z",
			"#a3512e",
		) +
		eye(1, -10) +
		dot(-22, 13, 3),
	nut:
		oval(0, 5, 21, 30, "#bc7737") +
		draw("M-28-7Q-29-35 0-29Q29-35 28-7Z", "#695634") +
		draw("M0-27L8-39", ink, 5),
	loop: repeat(4, (i) =>
		at(-32 + i * 21, 2, draw("M0 25V0C-24-48 24-48 1 0", "#51628e", 5)),
	),
	fold:
		repeat(5, (i) => at(0, 40 - i * 13, plant.leaf(33, 8), 1, 15)) +
		draw("M0 40V-40", green, 3),
	sprout,
	seeds: repeat(5, (i) =>
		at((i % 2 ? 20 : -15) + i * 2, (i - 2) * 16, seed, 0.37, i * 40),
	),
	thermo:
		draw("M0-34V20", ink, 21) +
		draw("M0-34V20", "white", 15) +
		dot(0, 24, 17, ink) +
		dot(0, 24, 13, pink) +
		draw("M0-15V21", pink, 7) +
		at(16, -9, ticks, 0.9),
	bars:
		axes +
		[-18, 6, 30]
			.map((x, i) =>
				draw(`M${x} 33V${[4, -27, -12][i]}`, [gold, blue, green][i], 16),
			)
			.join(""),
	sun,
	drop,
	scale: draw("M-20-42H20V42H-20Z", gold) + at(-7, 1, ticks, 1.3),
	note,
	tit: at(0, 20, animal.greatTit(), 0.6),
	clock:
		dot(0, 0, 40, ink) +
		dot(0, 0, 35, cream) +
		radial(12, dot(0, -29, 2)) +
		draw("M0-20V0L16 11", ink, 5),
	glass,
	binocular: lens(-23) + lens(23) + draw("M-13 0H13", ink, 9),
	scope:
		draw("M3-22C49-28 41 36 7 36M-25 38H32M-31 13H6", ink, 9) +
		draw("M-2-25L-20 0", blue, 17) +
		draw("M5-34l-25 35M-25 0l11 8M0-40l13 9", ink, 6) +
		dot(19, 3, 11, gold),
	slice:
		dot(0, 0, 40, green) +
		dot(0, 0, 35, "#d4e782") +
		radial(10, dot(0, 24, 6, "#998250") + dot(0, 24, 3, "#f2c07c")),
	slide: at(
		0,
		0,
		draw("M-44-21H44V21H-44Z", blue) +
			draw("M-42-19H42V19H-42Z", "#addef2") +
			draw("M-20-17H14V17H-20Z", "#fff") +
			at(-3, 0, cells, 0.36),
		1,
		-24,
	),
	cells,
	maple:
		draw("M-28 22Q-36-38 36-39Q23 3-17 25Z", "#cd8b39") +
		draw("M-24 19Q-20-19 31-35M-21 22L18-12M-19 22L6 4", cream, 2) +
		dot(-25, 22, 14, "#945d2c"),
	paper:
		draw("M-22 17L3-42 34-32 1 32-27 39Z", "#fefefe") +
		draw("M-20 25L5-39M-26 35L0 28", ink, 4) +
		dot(-12, 23, 7, pink),
	flower,
	grid:
		draw("M-39-30H39V30H-39Z", "white") +
		draw("M-39-30H39V30H-39ZM-39-10H39M-39 10H39M-12-30V30M12-30V30", ink, 3) +
		draw("M-35-20H35", green, 14),
	line:
		axes +
		draw("M-31 20L-9-8 10 0 37-30", blue, 5) +
		dot(-9, -8, 6, pink) +
		dot(10, 0, 6, pink),
	book:
		draw("M0-25Q-22-40-44-30V30Q-15 24 0 39Q15 24 44 30V-30Q22-40 0-25", blue) +
		at(
			0,
			0,
			draw(
				"M0-24Q-22-44-45-32V25Q-15 20 0 34Q15 20 45 25V-32Q22-44 0-24",
				cream,
			),
			0.91,
		) +
		draw("M0-24V32M-30-13H-11M-30-4H-11", ink, 3) +
		at(21, -3, leaf, 0.39),
	ad:
		draw("M-34-37H34V38H-34Z", pink) +
		radial(9, draw("M-16-3L0-32 14-5", gold)) +
		dot(0, 0, 18, cream) +
		draw("M0-10V1", ink, 6) +
		dot(0, 9, 3),
	bird: at(0, 19, animal.blackbird(true), 0.59),
	cherry:
		draw("M-20 15Q1-19 2-38Q20-13 22 16", green, 4) +
		at(3, -34, plant.leaf(31, 13), 1, 83) +
		oval(-19, 17, 21, 20, "#be3452") +
		oval(20, 18, 20, 19, "#e84e49") +
		dot(-25, 10, 5, "#ffc9ac"),
	seed,
	embryo:
		seed +
		at(0, 0, plant.seed(cream, 2.38)) +
		draw("M-10 4Q15-9 20 4", green, 6) +
		at(-7, 2, plant.leaf(15, 9), 1, -48),
	parachute:
		draw("M0 26V-8", "#946542", 3) +
		oval(0, 29, 5, 12, "#915132") +
		repeat(15, (i) =>
			at(
				0,
				-6,
				draw("M0 0V-34", ink, 2) + dot(0, -35, 4, "#fff"),
				1,
				(i - 7) * 11,
			),
		),
	burr:
		radial(18, draw("M0 22V38q0 8 6 2", "#79652d", 3)) +
		dot(0, 0, 29, "#83a13d") +
		radial(12, dot(0, -20, 3, cream)),
	lotus: at(-5, 3, leaf, 1.2) + at(23, -17, drop, 0.44),
	runner:
		at(-23, 13, sprout, 0.6) +
		at(29, 20, sprout, 0.38) +
		draw("M-22 31Q6-15 29 32", green, 4),
	potato:
		oval(0, 0, 43, 29, "#c89446") +
		dot(-17, -9, 4, "#926033") +
		dot(12, 13, 4, "#926033") +
		at(13, -22, plant.leaf(21, 9), 1, 42),
	rootseed: at(0, -11, seed) + draw("M0-5Q15 3 6 17T11 40", "#90703f", 6),
	roots,
	stem:
		draw("M0-42V41", green, 10) +
		at(0, 14, plant.leaf(50, 21), 1, -56) +
		at(0, -9, plant.leaf(46, 17), 1, 51),
	leaf,
	sugar:
		draw("M0-38L36-17V20L0 41-36 20V-17Z", "#a87839") +
		draw("M0-35L33-16L0 4-33-16Z", cream) +
		draw("M-33-13L-2 7V37L-33 18Z", "#ffd16a") +
		draw("M33-13L2 7V37L33 18Z", "#f29935"),
	heat: repeat(3, (i) =>
		at((i - 1) * 24, 0, draw("M0 36Q-12 19 0 0T0-36", "#d25c29", 7)),
	),
	wood:
		draw("M-41 30V-13L12-39 42-23V21L-9 41Z", "#ae6332") +
		oval(23, -4, 20, 28, "#ebbc7f") +
		oval(23, -4, 13, 20, "#bb7743") +
		oval(23, -4, 10, 16, "#ebbc7f") +
		dot(23, -4, 6, "#985736"),
	coal:
		draw("M-40 15L-28-25 6-37 33-14 40 22 3 39Z", ink) +
		draw("M-28-24L6-37 33-14 1 0Z", "#657486") +
		draw("M-40 15L1 0 3 39Z", "#415266"),
	bend: at(-23, 38, plant.bean(64, 41, 2), 0.86) + at(27, -33, sun, 0.28),
	mimosa:
		draw("M0 42V-39", green, 4) +
		repeat(6, (i) =>
			[-1, 1]
				.map((side) =>
					at(0, 33 - i * 12, plant.leaf(39 - i * 3, 8), 1, side * 70),
				)
				.join(""),
		),
	fish,
	tail:
		draw("M-41-12Q-5-7 29-39Q17 0 32 41Q-5 12-41 14Z", "#a47634") +
		draw("M-28 0L20-25M-28 0H16M-28 0L22 26", cream, 2),
	bladder: fish + oval(-3, -6, 20, 6, "#fff3c9"),
	bone,
	feather,
	hawk: at(0, 16, animal.sparrowhawk(), 0.53),
	sole:
		oval(0, 13, 24, 31, "#79513c") +
		oval(0, -8, 32, 18, "#79513c") +
		at(0, -7, pad(5), 0.88),
	paw: pad(4) + oval(0, 15, 25, 20, "#79513c"),
	hoof,
	dolphin: at(0, 0, animal.dolphin(), 0.32),
	wing:
		draw("M-44 3Q-43-34 46 7Q-12-1-36 13Q-45 14-44 3", blue) +
		draw("M-42-20Q-11-39 39-8M-43 24Q4 11 36 18", ink, 3),
	spring: draw("M0-40L24-28-23-15 23 0-23 14 22 29 0 40", blue, 7),
	fang: tooth("M-21 28L-15-6Q-8-27 23-45Q11-13 19 26Z"),
	grass,
	molar: tooth("M-28 29L-34-23Q-32-37-17-31L-3-21 13-34Q26-38 34-21L29 28Z"),
	hook: birdHead("M-16-10Q-53-16-42 20Q-39 3-14 5Z"),
	cone: birdHead("M-18-14L-47 3-17 13Z"),
	bill:
		birdHead("M-12-4Q-46-6-48 5Q-46 17-11 10Z") + draw("M-43 6L-19 5", ink, 2),
	lizard: at(-5, 9, animal.lizard(), 0.36),
	mouse: mouse(),
	hedgehog: at(3, 23, hedgehog(), 0.58),
	squirrel: at(-5, 32, plant.squirrel(), 0.54),
	frog: at(0, 24, animal.frog("#629543"), 0.6),
	gills:
		fish +
		repeat(4, (i) => at(i * 4, 0, draw("M-25-10Q-15 0-25 10", "#bc3b4e", 3))),
	lung:
		oval(-21, 6, 18, 31, pink) +
		oval(21, 6, 18, 31, pink) +
		draw("M0-40V-7L-19 12M0-7L19 12", ink, 7),
	spawn: at(0, -4, animal.spawn(), 0.72),
	egg,
	yolk: egg + dot(0, 9, 19, gold) + oval(0, -12, 11, 6, pink),
	tadpole: larva,
	larvalGills: larva + branch + at(-34, 0, branch, 1, 180),
	hungryChicks:
		at(-17, 0, nestling, 1.2, -16) +
		at(9, -1, nestling, 1.2, 15) +
		at(0, 26, animal.nest(0), 0.9),
	hen:
		draw("M-15 17V36L-24 39M7 17V36L-2 39", "#c58922", 5) +
		draw("M14-7L38-27 35-12 44-16Q48 1 21 9", ink) +
		oval(1, 2, 31, 23, "#af5330") +
		oval(4, 4, 19, 12, "#d57f3e") +
		oval(-22, -7, 14, 24, "#b95d32") +
		dot(-25, -20, 13, "#b95d32") +
		dot(-32, -32, 5, pink) +
		dot(-23, -35, 7, pink) +
		dot(-15, -32, 5, pink) +
		draw("M-36-23L-48-18-36-14Z", gold) +
		eye(-28, -22),
	stampedEgg:
		egg +
		draw(
			"M-22 8V-6Q-17-12-13-6V8Q-17 14-22 8ZM-8-1H-4M2-8V10Q18 9 10-6L2-8M23-8H17V10H23M17 0H22",
			"#9f4837",
			2.5,
		),
	nest: at(0, 11, animal.nest(), 0.74),
	chick: at(0, 34, animal.chick(), 1),
	stickle,
	dance:
		at(0, -14, stickle, 0.78) +
		at(0, 22, fish, 0.78, 180) +
		draw("M-32 10L-40 0-32-9M32 10L40 0 32-9", blue, 3),
	bat: at(0, 0, plant.batFlying(), 0.45),
	lateral: fish + fishSide,
	snake:
		draw("M32 35Q-44 42-28 20Q-18 6 18 15Q42 18 21-4L-4-25", "#698742", 16) +
		oval(-13, -26, 24, 15, green) +
		eye(-11, -31) +
		dot(-24, -24, 4, gold),
	hare: rabbit,
	owl:
		oval(0, 3, 32, 39, "#81553c") +
		dot(-13, -10, 18, cream) +
		dot(13, -10, 18, cream) +
		eye(-13, -10) +
		eye(13, -10) +
		draw("M-6 2H6L0 15Z", gold) +
		draw("M-11 20L0 26 11 20", cream, 3),
	mole: at(4, 17, animal.mole(), 0.52),
	penguin: at(0, 41, animal.penguin(), 0.66),
	pair:
		at(-12, -19, mouse("#c49f73"), 0.72) + at(10, 20, mouse("#554342"), 0.72),
	family:
		at(0, -12, mouse(), 0.78) +
		at(-20, 21, mouse(), 0.45) +
		at(21, 21, mouse(), 0.45),
	dog: at(0, 33, dog(), 0.48),
	disc:
		draw("M0-45V0", ink, 4) +
		oval(0, 10, 40, 19, ink) +
		oval(0, 7, 40, 18, "#fff") +
		draw("M0 7H40Q40-11 0-11ZM0 7H-40Q-40 25 0 25Z", ink),
	reeds:
		grass +
		draw("M-18 30V-29M15 30V-18", green, 4) +
		draw("M-18-24V-40M15-13V-32", "#99572f", 10) +
		water,
	lily: water + oval(0, 8, 43, 10, green) + at(0, -7, flower, 0.56),
	pond,
	algae:
		repeat(7, (i) =>
			at(
				Math.cos(i * 2.35) * 30,
				Math.sin(i * 2.35) * 30,
				dot(0, 0, 10, green) + dot(0, 0, 7, "#aad152") + dot(2, 1, 3, green),
			),
		) + dot(0, 0, 12, green),
	decay:
		at(-4, -10, plant.leaf(60, 26, "#ab6a40"), 1, 111) +
		repeat(13, (i) =>
			dot(Math.sin(i * 5) * 33, 11 + i * 2, 3 + (i % 3), "#996343"),
		),
	field:
		draw("M-44 26V-9L43-31V26Z", "#bb8b44") + at(9, -2, grass, 0.68) + water,
};
