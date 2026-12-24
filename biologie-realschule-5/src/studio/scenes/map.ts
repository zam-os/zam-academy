// The research station from above: a forest behind, three houses, a wide
// meadow in front. Each finished lesson brings one small thing to life.
import {
	batFlying,
	bean,
	bee,
	beechLeaf,
	blossom,
	cow,
	earthworm,
	guineaPig,
	hare,
	meadowFlower,
	oakLeaf,
	pot,
	rabbit,
	sheep,
	snowdrop,
	squirrel,
} from "./nature";
import { at } from "./picture";
import { dog, hedgehog, sun, tree } from "./props";

const microscope = `<path d="M-30 0H30V-9H-30Z" fill="#26304a"/><path d="M4-62C30-50 34-24 18-8H4C18-24 16-40 0-46Z" fill="#33415c"/><rect x="-12" y="-72" width="17" height="40" rx="4" fill="#4a5a7a"/><rect x="-10" y="-84" width="13" height="14" rx="3" fill="#26304a"/><rect x="-24" y="-24" width="40" height="6" rx="2" fill="#26304a"/><path d="M-8-32H1V-26H-8Z" fill="#c5ccd6"/>`;
const flask = `<path d="M-7-44V-28L-24-4Q-26 0-20 0H20Q26 0 24-4L7-28V-44Z" fill="#eef8fb" stroke="#8fb0bd" stroke-width="3"/><path d="M-15-16L-22-4Q-23-2-19-2H19Q23-2 22-4L15-16Z" fill="#5fb38a"/><path d="M-10-45H10" stroke="#8fb0bd" stroke-width="5" stroke-linecap="round"/>`;
const heartSign = `<path d="M0 26C-40 0-34-32-14-32-4-32 0-24 0-20 0-24 4-32 14-32 34-32 40 0 0 26Z" fill="#d0504a"/>`;

/** One drawing per area, around the origin in a field of 100 by 100. */
export const SIGNS: Record<string, string> = {
	methoden: `<circle r="46" fill="#dbe9f2"/>${at(0, 34, microscope, 0.86)}`,
	lebewesen: `<circle r="46" fill="#dff0dc"/>${at(0, 36, `${pot(44, 32)}${at(0, -32, bean(64, 0, 2), 0.52)}`)}`,
	koerper: `<circle r="46" fill="#f8e2dc"/>${at(0, 4, heartSign)}<path d="M-34 4H-12L-6-10 4 18 10 4H34" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`,
	umgebung: `<circle r="46" fill="#f2e8cd"/>${at(2, 34, hare(), 0.44)}`,
};

const window_ = (x: number, y: number, w: number, h: number): string =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#d6f0f7" stroke="#fff" stroke-width="6"/>`;
const LAB = `<path d="M34 200H238V336H34Z" fill="#8fb4cc"/><path d="M34 244H238M34 290H238" stroke="#7ba2bb" stroke-width="4"/><path d="M14 206L50 152H222L258 206Z" fill="#33526e"/><path d="M190 152V126H212V152Z" fill="#5d7488"/>${window_(52, 226, 88, 66)}<path d="M168 336V250a22 22 0 0 1 44 0V336Z" fill="#33526e"/><circle cx="202" cy="296" r="4" fill="#f2c14a"/>`;
const GREENHOUSE = `<path d="M290 196L398 130 506 196V322H290Z" fill="#d9f2ea" opacity=".94"/><path d="M290 322V196L398 130 506 196V322" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/><path d="M398 130V322M344 164V322M452 164V322M290 196H506M290 260H506" stroke="#fff" stroke-width="5"/><path d="M286 312H510V326H286Z" fill="#8a6440"/>`;
const BODYROOM = `<path d="M560 200H770V336H560Z" fill="#e9b7a4"/><path d="M546 206L584 152H748L784 206Z" fill="#9c4a40"/>${window_(580, 226, 112, 74)}<path d="M716 336V262a19 19 0 0 1 38 0V336Z" fill="#7d352d"/>${at(664, 180, heartSign, 0.42)}`;
const FOREST = [
	[24, 158, "#4c7f52", 0.94],
	[92, 146, "#5a8f5c", 1],
	[166, 140, "#447548", 0.96],
	[244, 146, "#5a8f5c", 1.02],
	[320, 134, "#4c7f52", 0.9],
	[476, 134, "#5a8f5c", 0.92],
	[546, 148, "#447548", 1],
	[626, 140, "#5a8f5c", 0.96],
	[700, 146, "#4c7f52", 1.02],
	[776, 154, "#5a8f5c", 0.96],
]
	.map(([x, y, colour, s]) => at(Number(x), Number(y), tree(String(colour), Number(s))))
	.join("");
const POND = `<ellipse cx="640" cy="528" rx="116" ry="34" fill="#6fb6d6"/><ellipse cx="640" cy="524" rx="104" ry="27" fill="#93cde6"/><path d="M590 522h34M650 534h40" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M738 530V478M750 532V488M730 532V496" stroke="#6d8f3f" stroke-width="5" stroke-linecap="round"/><path d="M738 482V466M750 492V478" stroke="#7a4a2a" stroke-width="9" stroke-linecap="round"/>`;
const FIELD_ = `<path d="M22 590Q110 520 268 530L300 590Z" fill="#b48c5a"/><path d="M70 590Q140 546 270 548M140 590Q190 566 282 566" stroke="#94703f" stroke-width="5" fill="none"/>`;
const PATHS = `<path d="M190 336Q220 372 330 372H480Q610 372 640 336M398 326V372M400 372Q420 430 396 590" fill="none" stroke="#e6d3a5" stroke-width="22" stroke-linecap="round"/>`;

/** What each lesson adds, in the order in which things overlap. */
const SOUVENIRS: Record<string, string> = {
	// in the laboratory
	"b5-mikroskop": at(92, 290, microscope, 0.7),
	"b5-geraete": at(126, 290, flask, 0.72),
	"b5-beobachten-vergleichen": `<g transform="translate(306 404) rotate(-5)"><rect x="-37" y="-30" width="74" height="54" rx="4" fill="#fffdf6" stroke="#8a6440" stroke-width="3"/>${at(-17, 13, oakLeaf(), 0.15)}${at(17, 13, beechLeaf(), 0.15)}</g>`,
	"b5-erkenntnisweg": `<path d="M60 326H112L106 340H66Z" fill="#c96f48"/><g stroke="#5fa84e" stroke-width="4" stroke-linecap="round">${[66, 74, 82, 90, 98, 106].map((x, i) => `<path d="M${x} 326v${-12 - (i % 3) * 4}"/>`).join("")}</g><g fill="#6fbf58">${[66, 74, 82, 90, 98, 106].map((x, i) => `<circle cx="${x}" cy="${312 - (i % 3) * 4}" r="5"/>`).join("")}</g>`,
	"b5-modelle-protokolle": '<rect x="140" y="304" width="20" height="28" rx="2" fill="#fffdf6" stroke="#8a6440" stroke-width="4"/><path d="M145 313h10M145 320h10" stroke="#5d7488" stroke-width="3"/>',
	"b5-quellen-vortrag": '<path d="M218 338V306H262V338" fill="none" stroke="#8a6440" stroke-width="6"/><path d="M214 308V288H266V308Z" fill="#fffdf6" stroke="#8a6440" stroke-width="4"/><path d="M224 298H256" stroke="#33526e" stroke-width="5"/>',
	"b5-fakten-bewerten": at(228, 414, sheep(), 0.62),
	// in the greenhouse
	"b5-kennzeichen-tier": at(322, 300, earthworm(), 0.32),
	"b5-pflanzen-leben": at(372, 312, `${pot(38, 28, "#c96f48")}${at(0, -28, bean(70, 14, 3), 0.8)}`),
	"b5-zelle-grundbaustein": `<rect x="410" y="214" width="34" height="36" rx="7" fill="#dff0cf" stroke="#4f7c3a" stroke-width="5"/><circle cx="421" cy="228" r="6" fill="#9a5b9c"/><circle cx="434" cy="240" r="4" fill="#4f9d43"/>`,
	"b5-organismus-ebenen": at(478, 312, `${pot(36, 26, "#4d86b8")}${at(0, -26, meadowFlower(44, "#f2a0b8", "#f2b632", 8, 14))}`),
	// in the body room
	"b5-organe-arbeitsteilung": '<path d="M596 298V268Q596 256 610 256H616V248H624V256H630Q644 256 644 268V298Z" fill="#f6d5bc"/><circle cx="620" cy="242" r="10" fill="#f6d5bc"/><path d="M606 266q8-6 12 6t-10 8ZM634 266q-8-6-12 6t10 8Z" fill="#ef9fa0"/><path d="M612 286H628V296H612Z" fill="#c98a6c"/>',
	"b5-skelett-wirbelsaeule": '<g stroke="#fdf6e0" stroke-width="5" stroke-linecap="round" fill="none"><path d="M668 262V286M656 268H680M658 276H678M668 286L660 298M668 286L676 298"/></g><circle cx="668" cy="250" r="9" fill="#fdf6e0"/><circle cx="665" cy="250" r="2" fill="#4b3a2c"/><circle cx="671" cy="250" r="2" fill="#4b3a2c"/>',
	"b5-atmung-kreislauf": at(552, 226, '<path d="M0 0V-40" stroke="#8a6440" stroke-width="5"/><path d="M0-40L44-34 40-18 0-22Z" fill="#fff"/><path d="M12-38L26-36 24-20 12-21Z" fill="#d0504a"/>', 0.9),
	"b5-verdauung-nerven": '<rect x="566" y="322" width="44" height="16" rx="4" fill="#a87d52"/><circle cx="578" cy="318" r="8" fill="#d2423a"/><circle cx="592" cy="316" r="8" fill="#e0a53a"/><circle cx="602" cy="320" r="7" fill="#6fae5f"/>',
	"b5-muskeln-gelenke": '<path d="M636 330H676" stroke="#4a5a7a" stroke-width="6"/><circle cx="636" cy="330" r="10" fill="#4a5a7a"/><circle cx="676" cy="330" r="10" fill="#4a5a7a"/>',
	"b5-gesunderhaltung": '<g fill="none" stroke="#2b2f3a" stroke-width="4"><circle cx="704" cy="360" r="15"/><circle cx="746" cy="360" r="15"/></g><path d="M746 360L730 338H712L704 360M712 338L726 360 730 338M726 360H746" fill="none" stroke="#3f8fd0" stroke-width="4" stroke-linejoin="round"/><path d="M718 330q10-14 20 0Z" fill="#e4553d"/>',
	// outside
	"b5-wildtiere": `${at(516, 104, batFlying(), 0.42)}${at(292, 150, squirrel(), 0.34)}${at(500, 432, hedgehog(), 0.62)}`,
	"b5-haustiere-zucht": at(462, 520, dog(), 0.62),
	"b5-nutztiere-haltung": at(104, 456, cow(), 0.72),
	"b5-heimtiere-verantwortung": `${at(720, 440, '<path d="M-34 0V-34H34V0Z" fill="#c98f5a"/><path d="M-42-32L0-60 42-32Z" fill="#a94f43"/><path d="M-12 0V-14a12 12 0 0 1 24 0V0Z" fill="#4b3a2c"/>')}${at(668, 446, rabbit(), 0.52)}${at(620, 450, guineaPig(), 0.46)}`,
	"b5-bluetenpflanzen-bau": `${at(338, 470, meadowFlower(54, "#fff"))}${at(364, 488, meadowFlower(44, "#f6d23c", "#e0912c", 11, 13))}${at(318, 494, meadowFlower(38, "#e58ab0", "#f2b632", 8, 13))}`,
	"b5-bluete-vielfalt": `${at(560, 384, '<path d="M0 0C-4-24 2-40 0-56M0-34L-22-56M0-40L20-62" stroke="#7d5a3a" stroke-width="8" fill="none" stroke-linecap="round"/>')}${[[540, 322, 15], [562, 312, 17], [584, 318, 15], [548, 340, 13], [576, 338, 13]].map(([x, y, r]) => at(x, y, blossom(r))).join("")}${at(606, 336, bee(), 0.6)}${at(524, 392, snowdrop(26), 0.8)}`,
	"b5-wild-kulturpflanzen": [[74, 572], [122, 560], [172, 556]].map(([x, y]) => at(x, y, '<path d="M-20 0C-28-16-14-22-6-18M20 0C28-16 14-22 6-18" fill="#6fa85c"/><circle cy="-12" r="14" fill="#c5e0a4" stroke="#7fa85c" stroke-width="3"/><path d="M0 2V-22" stroke="#fff" stroke-width="2.500"/>')).join(""),
	"b5-nutzpflanzen-getreide": `<g stroke="#c9a03f" stroke-width="4" stroke-linecap="round">${[206, 220, 234, 248, 262].map((x, i) => `<path d="M${x} ${584 - (i % 2) * 6}V${544 - (i % 2) * 6}"/>`).join("")}</g><g fill="#e0a93a">${[206, 220, 234, 248, 262].map((x, i) => `<ellipse cx="${x}" cy="${534 - (i % 2) * 6}" rx="6" ry="14"/>`).join("")}</g>`,
};
/** What waits at the same place until the lesson is finished. */
const WAITING: Record<string, [number, number]> = {
	"b5-wild-kulturpflanzen": [122, 562],
	"b5-nutzpflanzen-getreide": [234, 566],
	"b5-bluetenpflanzen-bau": [340, 486],
	"b5-bluete-vielfalt": [560, 384],
	"b5-pflanzen-leben": [372, 312],
	"b5-organismus-ebenen": [478, 312],
};
export const SOUVENIR_IDS = Object.keys(SOUVENIRS);

export function stationMap(done: (id: string) => boolean): string {
	const life = (ids: string[]): string =>
		ids
			.map((id) =>
				done(id)
					? `<g class="life">${SOUVENIRS[id]}</g>`
					: WAITING[id]
						? `<ellipse cx="${WAITING[id][0]}" cy="${WAITING[id][1] - 2}" rx="17" ry="6" fill="#8a6240"/><path d="M${WAITING[id][0]} ${WAITING[id][1] - 6}q-7-10-12-4M${WAITING[id][0]} ${WAITING[id][1] - 6}q5-12 12-6" stroke="#6fae5f" stroke-width="4" fill="none" stroke-linecap="round"/>`
						: "",
			)
			.join("");
	return `<rect width="${800}" height="590" fill="#bfe3ef"/>${sun(400, 46, 19)}<path d="M0 118Q200 84 400 112T800 104V590H0Z" fill="#7fae66"/>${FOREST}<path d="M0 180Q200 160 400 172T800 176V590H0Z" fill="#93c172"/><path d="M0 390Q260 360 520 392T800 382V590H0Z" fill="#a3cc7e"/>${PATHS}${LAB}${GREENHOUSE}${BODYROOM}${POND}${FIELD_}${life(SOUVENIR_IDS)}`;
}
