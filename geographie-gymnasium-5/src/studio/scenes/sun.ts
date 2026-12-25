// Sun and earth: day and night on a turning globe and the year with its
// tilted axis.
import { landOf, onEarth } from "./globe";
import { INK, label } from "./ink";
import { at, move, type Picture, when } from "./picture";
import { arrow, night, sun } from "./props";

/* ---------- 1 day and night ---------- */
/** Time of day in Bavaria for each stop; the sun stands on the left. */
export const HOURS = [6, 9, 12, 15, 18, 21, 0, 3];
const R = 150;
/** Middle of the globe in the picture. */
const [CX, CY] = [280, 224];
const TILT = 50;
const lonAt = (hour: number): number => 11 + 90 - 15 * (hour - 12);
const pin = `<path d="M0 0C-5-14-17-20-17-34a17 17 0 0 1 34 0C17-20 5-14 0 0Z" fill="#d2322a" stroke="#fff" stroke-width="4"/><circle cy="-34" r="6" fill="#fff"/>`;
/** Where Bavaria lies on the drawn globe at this time. */
export const bavaria = (hour: number): [number, number] => {
	const [x, y] = onEarth(11, 49, R, lonAt(hour), TILT);
	return [CX + x, CY + y];
};
const home = `<path d="M-34 0V-44L0-74 34-44V0Z" fill="#e8a27c"/><path d="M-44-40L0-82 44-40" stroke="#a94f43" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="-9" y="-28" width="18" height="28" fill="#7d5638"/>`;
/** The sky over the house, looking south: the sun rises on the left. */
const sky = HOURS.map((hour, i) => {
	const day = hour > 6 && hour < 18;
	const edge = hour === 6 || hour === 18;
	const a = ((hour - 6) / 12) * Math.PI;
	const [x, y] = [635 - Math.cos(a) * 112, 262 - Math.sin(a) * 156];
	const colour = day ? ["#8fd0ee", "#e3f4f5"] : edge ? ["#6f7fc0", "#ffb27a"] : ["#141a3d", "#33406f"];
	return when(
		`${i}`,
		`<rect x="490" y="60" width="290" height="250" fill="${colour[1]}"/><rect x="490" y="60" width="290" height="150" fill="${colour[0]}" opacity=".75"/>${day || edge ? sun(Math.round(x), Math.round(y), 26) : '<g fill="#fff6cf"><circle cx="530" cy="100" r="4"/><circle cx="590" cy="140" r="3"/><circle cx="730" cy="110" r="4"/><circle cx="690" cy="170" r="3"/><circle cx="548" cy="200" r="3"/></g><path d="M700 92a26 26 0 1 0 22 40 22 22 0 0 1-22-40Z" fill="#fff0b0"/>'}<path d="M490 290Q640 268 780 290V360H490Z" fill="${day ? "#86bd6c" : edge ? "#5f8f58" : "#2c4a45"}"/>${at(640, 296, home)}${day || edge ? "" : '<rect x="617" y="254" width="13" height="13" fill="#ffd76a"/><rect x="650" y="254" width="13" height="13" fill="#ffd76a"/>'}`,
	);
}).join("");
const ALL = "0 1 2 3 4 5 6 7";
const rays = (x: number, w: number): string =>
	[-2, -1, 0, 1, 2].map((k) => arrow(x, 205 + k * 62, x + w - (k % 2 ? 0 : 6), 205 + k * 62, "#ffc53d", 7)).join("");
export const dayNight: Picture = {
	label:
		"Links die Sonne, in der Mitte die Erdkugel mit einer hellen und einer dunklen Hälfte und einer Nadel in Bayern, rechts der Himmel über einem Haus in Bayern",
	art: `${night("#0b1030", "#1c2558")}<circle cx="-34" cy="205" r="96" fill="#ffc53d"/><circle cx="-34" cy="205" r="122" fill="#ffb02e" opacity=".25"/>${rays(84, 46)}
	<g transform="translate(${CX} ${CY})"><circle r="${R}" fill="#4f9fd0"/>${HOURS.map((hour, i) => when(i === 2 ? `2 frei` : `${i}`, `<path d="${landOf(R, lonAt(hour), TILT)}" fill="#79b765" stroke="#79b765" stroke-width="2"/>`, "quick")).join("")}<path d="M0-${R}A${R} ${R} 0 0 1 0 ${R}Z" fill="#070b24" opacity=".68"/><circle r="${R}" fill="none" stroke="#bfe2f5" stroke-width="3" opacity=".6"/></g>
	${when("frei", `<path d="M184 186Q280 276 376 186" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="3 13" stroke-linecap="round"/>${arrow(360, 202, 384, 178, "#fff", 6)}`)}
	${move(HOURS.map((hour, i) => `${i}:${bavaria(hour).join(",")}`).join(" "), when(ALL, pin))}
	${when(ALL, `<clipPath id="sky"><rect x="490" y="66" width="290" height="258" rx="18"/></clipPath><g clip-path="url(#sky)">${sky}</g><rect x="490" y="66" width="290" height="258" rx="18" fill="none" stroke="#fffdf6" stroke-width="7"/>`)}
	${HOURS.map((hour, i) => when(`${i}`, label(635, 34, `Bayern: ${hour} Uhr`, "#fffdf6", INK, 38))).join("")}
	${when("1 2 3", label(635, 362, "Tag", "#ffe08a", INK))}${when("5 6 7", label(635, 362, "Nacht", "#33406f", "#fff"))}${when("0", label(635, 362, "Sonnenaufgang", "#ffd0a8", INK))}${when("4", label(635, 362, "Sonnenuntergang", "#ffd0a8", INK))}
	${when("frei", `${label(640, 120, "Tagseite", "#ffe08a", INK)}${arrow(560, 120, 216, 140, "#ffe08a", 5)}${label(640, 300, "Nachtseite", "#33406f", "#fff")}${arrow(536, 300, 366, 290, "#8fa3dc", 5)}`)}`,
};
