// The film set of "Wie ein Film Gefühle weckt": one scene, seen through the
// camera. Slot a is the shot, b the light, c the sound; the looks 1 to 4
// tell the funny version step by step.
import { figure, head } from "../people";
import { at, type Picture, when } from "./picture";
import { grass, outdoor, sparrow, speaker, sun, text, tree, waves } from "./props";

const planks = (x: number, y: number, w: number, h: number, n: number): string =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#aa7253"/><path d="${Array.from({ length: n - 1 }, (_, i) => `M${x + ((i + 1) * w) / n} ${y}v${h}`).join("")}" stroke="#875538" stroke-width="5"/>`;
/** The shed stands on y 316; its door can be closed, ajar or open. */
const shed = (gap: 0 | 1 | 2): string =>
	`${planks(500, 146, 230, 170, 7)}<path d="M474 152L615 62 756 152Z" fill="#624436"/><rect x="566" y="178" width="98" height="138" fill="${gap ? "#2b2027" : "#775a4c"}"/>${
		gap === 0
			? '<path d="M590 178V316M615 178V316M640 178V316" stroke="#5f463a" stroke-width="4"/><circle cx="652" cy="250" r="6" fill="#e8c69a"/>'
			: `<path d="M664 178L${gap === 1 ? 640 : 706} ${gap === 1 ? 184 : 166}V${gap === 1 ? 326 : 334}L664 316Z" fill="#775a4c"/>`
	}`;
const yard = (gap: 0 | 1 | 2 = 0): string =>
	`${outdoor("#a9d9ea", "#f0f8ea")}${at(96, 66, sun(0, 0, 32))}${at(250, 290, tree("#6aa65a", 0.95))}${shed(gap)}${grass(420, 334)}${grass(90, 338)}`;
const duck = `<path d="M-14 0v-14M10 0v-14" stroke="#e08a2e" stroke-width="7" stroke-linecap="round"/><path d="M-50-44C-40-60-10-56 6-52 40-46 52-30 40-14-16 0-40-10-50-44Z" fill="#fff"/><path d="M-30-40C-10-46 14-40 18-24-4-18-24-22-30-40Z" fill="#dfe5ea"/><circle cx="30" cy="-68" r="21" fill="#fff"/><path d="M48-74l32 4-30 12Z" fill="#f2a33a"/><circle cx="35" cy="-73" r="4" fill="#1d1a24"/>`;
const hand = `<path d="M196 350C250 300 300 250 356 214L436 160Q462 146 474 168L488 176 484 206 440 262C404 306 366 330 330 350Z" fill="#f0c39b"/><path d="M196 350L262 276 340 350Z" fill="#8f5aa8"/><path d="M428 168l66-22a15 15 0 0 1 10 28l-58 24M446 196l62-12a14 14 0 0 1 6 27l-60 13M448 222l52-3a13 13 0 0 1 2 26l-56 6" fill="#f0c39b" stroke="#d9a274" stroke-width="5" stroke-linejoin="round"/>`;
const dark = (opacity: number): string =>
	`<rect width="800" height="336" fill="#101532" opacity="${opacity}"/>`;
const track = (colour: string, words: string, sound = true): string =>
	`<rect x="0" y="332" width="800" height="68" fill="${colour}"/>${sound ? `${at(64, 366, speaker(), 0.62)}${at(110, 366, waves("#fff"), 0.8)}` : ""}${at(sound ? 460 : 400, 366, text(words, 46, "#fff"))}`;

export const filmSet: Picture = {
	label: "Ein Kind am Schuppen, durch die Kamera gesehen: ganz, nur das Gesicht oder nur die Hand; Licht und Ton wechseln",
	art: `${when("a0", `${yard()}${at(396, 326, figure("mira", { mood: "happy", glance: 3, right: [48, -96, 62, -88] }), 0.56)}`)}
	${when("a1", `${planks(0, 0, 800, 336, 9)}${at(400, 336, '<path d="M-150 0C-140-86-70-98 0-98S140-86 150 0Z" fill="#8f5aa8"/><rect x="-32" y="-132" width="64" height="60" fill="#d9a274"/>')}${when("b0", at(400, 158, head("mira", "happy", 2), 3.5))}${when("b1", at(400, 158, head("mira", "worried", 3), 3.5))}`)}
	${when("a2", `${planks(0, 0, 800, 336, 6)}<path d="M483 96h34M483 282h34" stroke="#c49e75" stroke-width="18" stroke-linecap="round"/><rect x="468" y="84" width="30" height="210" rx="14" fill="#f3d9ae"/><g class="quiver">${hand}</g>`)}
	${when("b1", `${when("a0", dark(0.62))}${when("a1 a2", dark(0.5))}${when("a0", '<circle cx="96" cy="66" r="34" fill="#f4eecb"/><path d="M664 178L520 330H760Z" fill="#fff" opacity=".06"/>')}`)}
	${when("c0", `${track("#2c7040", "piep, piep, piep")}${when("a0", at(300, 128, sparrow(), 0.9))}`)}${when("c1", track("#8c1f2f", "KNAAARRZ!"))}
	${when("1 2 3 4", `${when("1", yard())}${when("2", yard(1))}${when("3 4", yard(2))}${when("3", at(612, 316, duck, 0.8))}${when("4", at(560, 324, `<g class="bounce">${duck}</g>`, 1.7))}${when("1 2 3", at(396, 326, figure("mira", { mood: "sing", glance: 3, right: [54, -112, 70, -140] }), 0.56))}${when("4", at(330, 326, figure("mira", { mood: "happy", glance: 3, left: [-50, -112, -60, -146], right: [50, -112, 60, -146] }), 0.56))}${when("1 2 3", track("#4b4660", "… Stille …", false))}${when("4", track("#a86a00", "QUAK!"), "drop-in")}`)}
	<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M28 72V28H72M728 28H772V72M28 264V308H72M728 308H772V264"/></g><circle class="twinkle" cx="738" cy="58" r="11" fill="#e0342b"/>`,
};
