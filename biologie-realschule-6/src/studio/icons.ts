// One small drawing for every lesson, in a square from -54 to 54. It marks
// the lesson on the map of the camp and names its print on the line.
import {
	blackbird,
	butterfly,
	caterpillar,
	frog,
	lizard,
	mole,
	sparrowhawk,
	trout,
} from "./scenes/fauna";
import { bean, bee, blossom, earthworm, leaf, seed } from "./scenes/nature";
import { at } from "./scenes/picture";
import { hedgehog } from "./scenes/props";

export const ICONS: Record<string, string> = {
	"b6-forschen": `${[-26, 26].map((x, i) => `<ellipse cx="${x}" cy="24" rx="24" ry="9" fill="#dfeef2" stroke="#8fb0bd" stroke-width="3"/>${at(x, 22, i ? seed("#b0563c", 0.9) : bean(34, 0, 1))}`).join("")}`,
	"b6-mikroskop": '<path d="M-30 44H32" stroke="#3a4456" stroke-width="11" stroke-linecap="round"/><path d="M22 40C46 14 34-18 8-24" fill="none" stroke="#4a5a7a" stroke-width="12" stroke-linecap="round"/><path d="M-26 16H22" stroke="#3a4456" stroke-width="8" stroke-linecap="round"/><g transform="rotate(-24)"><rect x="-16" y="-44" width="20" height="46" rx="4" fill="#6f86b5"/><rect x="-13" y="-56" width="14" height="14" rx="3" fill="#2a2430"/><rect x="-12" y="2" width="12" height="14" rx="2" fill="#c5d0d6"/></g>',
	"b6-bestimmen": `<path d="M0-22V-6M0-6H-30V10M0-6H30V10" fill="none" stroke="#5c4632" stroke-width="6" stroke-linejoin="round"/><circle cy="-34" r="14" fill="#f2c14a" stroke="#5c4632" stroke-width="3"/>${at(-24, 44, blackbird(), 0.42)}${at(28, 42, frog(), 0.42)}`,
	"b6-quellen": '<path d="M-36-40V36H42" fill="none" stroke="#4a5a7a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22 18L4 0 32-32" fill="none" stroke="#2c7d42" stroke-width="7" stroke-linecap="round"/><circle cx="-22" cy="18" r="7" fill="#c23a2b"/><circle cx="4" r="7" fill="#c23a2b"/><circle cx="32" cy="-32" r="7" fill="#c23a2b"/>',
	"b6-bewerten": '<path d="M-18 48V-30C-18-44 14-44 14-30" fill="none" stroke="#4a5a7a" stroke-width="7" stroke-linecap="round"/><path d="M-4-26H34L28-38H2Z" fill="#3a4456"/><path d="M-2-24H32L46 40H-10Z" fill="#ffe08a" opacity=".75"/>',
	"b6-merkmale": `<g transform="translate(-22 6)"><path d="M-18-26L-14-42-2-32 10-42 14-26Z" fill="#c8783a"/><ellipse cy="-14" rx="20" ry="18" fill="#c8783a"/><path d="M-22 36C-24-6 24-6 22 36Z" fill="#c8783a"/><circle cx="-8" cy="-16" r="3" fill="#2a2024"/><circle cx="8" cy="-16" r="3" fill="#2a2024"/><path d="M-4-8h8l-4 5Z" fill="#e8aea2"/></g><g transform="translate(26 22) scale(.62)"><path d="M-18-26L-14-42-2-32 10-42 14-26Z" fill="#3f3a40"/><ellipse cy="-14" rx="20" ry="18" fill="#c8783a"/><path d="M-22 36C-24-6 24-6 22 36Z" fill="#c8783a"/><circle cx="-8" cy="-16" r="3.500" fill="#2a2024"/><circle cx="8" cy="-16" r="3.500" fill="#2a2024"/><path d="M-4-8h8l-4 5Z" fill="#e8aea2"/></g>`,
	"b6-keimzellen": '<circle cx="-12" r="34" fill="#f7cdbd" stroke="#d98a76" stroke-width="4"/><circle cx="-14" r="13" fill="#c86a5a"/><g fill="none" stroke="#3f6b9a" stroke-width="4" stroke-linecap="round"><path d="M36-6q6-6 4-14t6-12M38 14q8 2 8 10t6 10"/></g><ellipse cx="32" cy="-3" rx="8" ry="6" fill="#3f6b9a"/><ellipse cx="33" cy="12" rx="8" ry="6" fill="#3f6b9a"/>',
	"b6-pubertaet": '<rect x="-34" y="-48" width="20" height="96" rx="3" fill="#f2c14a" stroke="#a87b1c" stroke-width="3"/><path d="M-32-30h9M-32-14h14M-32 2h9M-32 18h14M-32 34h9" stroke="#6b4c10" stroke-width="3"/><path d="M12 46V-6M34 46V-26" stroke="#7446a8" stroke-width="14" stroke-linecap="round"/><circle cx="12" cy="-20" r="9" fill="#e2ac85"/><circle cx="34" cy="-41" r="9" fill="#9a6540"/>',
	"b6-organe": '<path d="M-46-34C-28-42-10-40 0-30 10-40 28-42 46-34V34C28 28 10 30 0 40-10 30-28 28-46 34Z" fill="#fffdf6" stroke="#7446a8" stroke-width="5" stroke-linejoin="round"/><path d="M0-30V38" stroke="#7446a8" stroke-width="4"/><path d="M-34-18h20M-34-4h22M-34 10h18" stroke="#b9a7cf" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="-12" r="7" fill="#c98a76"/><path d="M14 20C14 4 34 4 34 20Z" fill="#c98a76"/>',
	"b6-verantwortung": '<path d="M-48-34H6a10 10 0 0 1 10 10V0a10 10 0 0 1-10 10H-20L-34 24V10H-48a6 6 0 0 1-6-6V-28a6 6 0 0 1 6-6Z" fill="#7446a8"/><path d="M44-6H18V2a16 16 0 0 1-16 16H-8v6a8 8 0 0 0 8 8H20L34 46V32H44a8 8 0 0 0 8-8V2a8 8 0 0 0-8-8Z" fill="#e0912e"/><path d="M-32-12l8 8 16-17" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
	"b6-vermehrung": '<path d="M-40 38C-18 4 14 4 40 36" fill="none" stroke="#b8604a" stroke-width="5"/><path d="M-6-12C-34-14-32 20-6 36 20 20 22-14-6-12Z" transform="translate(6 2)" fill="#d2392c"/><path d="M0-10l-20-4 10-12-4-12 14 8 14-8-4 12 10 12Z" fill="#4c9a3e"/><g fill="#ffe08a"><circle cx="-10" cy="6" r="2.500"/><circle cx="2" cy="10" r="2.500"/><circle cx="12" cy="4" r="2.500"/><circle cx="-4" cy="20" r="2.500"/><circle cx="6" cy="22" r="2.500"/></g>',
	"b6-bluete": blossom(50, "#fff4f6"),
	"b6-bestaeubung": at(2, 4, bee(), 2.1),
	"b6-fruechte": `<path d="M0 50V-8" stroke="#5f9f5a" stroke-width="5" stroke-linecap="round"/><circle cy="-12" r="34" fill="#fff" opacity=".7"/><g stroke="#8a9aa8" stroke-width="2.500">${Array.from({ length: 14 }, (_, i) => `<path d="M0-12L${(Math.cos((i * Math.PI) / 7) * 34).toFixed(0)} ${(Math.sin((i * Math.PI) / 7) * 34 - 12).toFixed(0)}"/>`).join("")}</g><circle cy="-12" r="8" fill="#8a6238"/>`,
	"b6-keimung": '<path d="M-48 14H48V48H-48Z" fill="#7a5638"/><path d="M0 24C-2 0-4-20 6-30" fill="none" stroke="#8cc76f" stroke-width="8" stroke-linecap="round"/><path d="M6-30C-6-50-32-46-36-34-22-22-6-22 6-30ZM6-30C16-50 40-46 42-36 32-22 18-22 6-30Z" fill="#5fa84e"/><path d="M0 26q-10 8-14 18M0 26q10 8 12 18" fill="none" stroke="#f1e6cf" stroke-width="4" stroke-linecap="round"/>',
	"b6-wirbeltierklassen": `<path d="M-44 20C-20-30 16-34 46-10" fill="none" stroke="#d9cba0" stroke-width="7"/>${Array.from({ length: 8 }, (_, i) => { const t = i / 7; const x = -44 + 90 * t; const y = 20 - 88 * t + 58 * t * t; return `<rect x="${(x - 5).toFixed(0)}" y="${(y - 11).toFixed(0)}" width="10" height="22" rx="4" fill="#fbf3dc" stroke="#b7a270" stroke-width="2.500" transform="rotate(${(-46 + 72 * t).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; }).join("")}`,
	"b6-fische": at(-2, 0, trout(), 0.45),
	"b6-amphibien": at(0, 34, frog(), 0.76),
	"b6-reptilien": at(-12, 14, lizard(), 0.4, -14),
	"b6-voegel": '<path d="M-30 46C-12 10 8-24 34-46 44-14 26 22-14 28Z" fill="#7b8fb5"/><path d="M-34 50C-10 12 10-18 32-42" stroke="#f7f3ea" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M14-20l16 6M4-6l16 6M-8 10l14 4" stroke="#5b6f95" stroke-width="3"/>',
	"b6-saeugetiere": at(2, 24, mole(), 0.62),
	"b6-temperatur": '<rect x="-11" y="-50" width="22" height="74" rx="11" fill="#fff" stroke="#8a9aa8" stroke-width="4"/><circle cy="32" r="18" fill="#d2423a"/><path d="M0 32V-22" stroke="#d2423a" stroke-width="10" stroke-linecap="round"/><path d="M18-36h12M18-18h8M18 0h12" stroke="#8a9aa8" stroke-width="4" stroke-linecap="round"/>',
	"b6-verhalten": `${at(18, 44, blackbird(true), 0.72)}<g fill="none" stroke="#2f6db5" stroke-width="5" stroke-linecap="round"><path d="M-40-34q-8 10-2 20M-50-42q-14 18-3 36"/></g>`,
	"b6-lebensraum": `<path d="M0 50C-4 30 4 16 0 4" stroke="#4d8f42" stroke-width="5" fill="none"/>${at(0, 32, leaf(28, 12), 1, 60)}${at(0, 36, leaf(28, 12), 1, -60)}<g transform="translate(0 -12)">${Array.from({ length: 5 }, (_, i) => `<path d="M0 0C-20-12-18-36 0-32 18-36 20-12 0 0Z" fill="#f2a9bd" stroke="#d97f98" stroke-width="2" transform="rotate(${i * 72})"/>`).join("")}<circle r="9" fill="#f2c632"/></g>`,
	"b6-jahreszeiten": `${at(-24, 0, leaf(46, 22, "#8cc76f"), 1, -20)}${at(24, 0, leaf(46, 22, "#4c9a3e"), 1, 20)}${at(-24, 48, leaf(46, 22, "#e0912e"), 1, -20)}<g transform="translate(24 28)" stroke="#5b7fa8" stroke-width="4" stroke-linecap="round"><path d="M0-20V20M-17-10L17 10M-17 10L17-10"/></g>`,
	"b6-nischen": `${at(-6, 16, leaf(96, 40, "#6db35a"), 1, 84)}${at(4, 10, caterpillar(), 0.72)}`,
	"b6-insekten": at(0, 0, butterfly(), 0.66),
	"b6-nahrungsnetz": at(0, 40, sparrowhawk(), 0.66),
	"b6-stoffkreislauf": at(0, 24, earthworm(), 0.76),
	"b6-schutz": at(4, 30, hedgehog(), 0.7),
};
