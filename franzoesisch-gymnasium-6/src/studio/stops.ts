// The eight stops of the Grade 6 (1. Fremdsprache) train journey — the second
// leg of Lina and Noé's tour through France, continuing from Grade 5 into eight
// brand-new towns. Each stop emblem is drawn around the origin.
import type { MapPoint } from "./scenes/map";
import { FRANCE_CITIES } from "./scenes/map";

export interface Stop {
	name: string;
	at: MapPoint;
	/** The side of the pin on which its name stands. */
	side: "left" | "right" | "below";
	sign: string;
}

/* Nantes: castle towers & green tram along the Loire. */
const nantes = `<path d="M-54 24H54V50H-54Z" fill="#5aa9d6"/><path d="M-38 24V-22H-14V24ZM14 24V-22H38V24ZM-14 24V-12H14V24Z" fill="#efe4cf" stroke="#8a7a62" stroke-width="2"/><path d="M-40-22L-26-44-12-22ZM12-22L26-44 40-22Z" fill="#506480"/><rect x="-28" y="4" width="56" height="18" rx="6" fill="#2c7d42"/><path d="M-20 8h10v8h-10ZM-5 8h10v8H-5ZM10 8h10v8H10Z" fill="#e6f5ea"/>`;

/* Brest: Atlantic harbour bridge and spinning wind vane. */
const brest = `<path d="M-54 24H54V50H-54Z" fill="#2f7fb5"/><path d="M-50 18Q0-8 50 18" fill="none" stroke="#c44536" stroke-width="6"/><path d="M-28 24V-28M28 24V-28" stroke="#c44536" stroke-width="6"/><path d="M-52 12H52" stroke="#5c5560" stroke-width="4"/><path d="M-40-32q10-8 20 0t20 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-26" r="10" fill="#ffe08a"/>`;

/* Caen: limestone castle battlements and Normandy flag. */
const caen = `<path d="M-42 40V-8H42V40Z" fill="#f2e4c4"/><path d="M-42-8V-20H-28V-8H-14V-20H0V-8H14V-20H28V-8H42V-20" fill="#e4d0a6" stroke="#8a7254" stroke-width="2"/><path d="M-12 40V10a12 12 0 0 1 24 0V40Z" fill="#5c4632"/><path d="M0-20V-46" stroke="#5c4632" stroke-width="3"/><path d="M0-46L26-38 0-30Z" fill="#c43a49"/>`;

/* Reims: twin Gothic cathedral towers with rose window. */
const reims = `<path d="M-36 40V-30H-14V40ZM14 40V-30H36V40ZM-14 40V-14H14V40Z" fill="#eddcb8" stroke="#8a7656" stroke-width="2"/><path d="M-36-30L-25-48-14-30ZM14-30L25-48 36-30Z" fill="#c9b48a"/><circle cx="0" cy="-2" r="11" fill="#2f5f9e" stroke="#f7e9c4" stroke-width="3"/><path d="M-9 40V20a9 9 0 0 1 18 0V40Z" fill="#6b533b"/>`;

/* Dijon: Burgundian glazed diamond roof and golden owl crest. */
const dijon = `<path d="M-38 40V4H38V40Z" fill="#f7ebd2"/><path d="M-44 6L0-36 44 6Z" fill="#a8473a"/><path d="M-24 6L0-18 24 6 0 22Z" fill="#f2b632" opacity=".85"/><path d="M-12 6L0-6 12 6 0 14Z" fill="#2c7d42"/><path d="M-10 40V22H10V40Z" fill="#6b4a2a"/>`;

/* Grenoble: Alpine peaks with two round cable-car bubbles. */
const grenoble = `<path d="M-54 44L-18-30 16 44ZM-12 44L24-38 54 44Z" fill="#7c8ea8"/><path d="M-28-10L-18-30-8-10-18-16ZM12-14L24-38 36-14 24-22Z" fill="#fff"/><path d="M-48 4L48-26" stroke="#33303c" stroke-width="3"/><circle cx="-18" cy="-4" r="11" fill="#e9574b" stroke="#fff" stroke-width="2.5"/><circle cx="14" cy="-14" r="11" fill="#f2b632" stroke="#fff" stroke-width="2.5"/>`;

/* Avignon: golden bridge arches across the Rhône under southern sun. */
const avignon = `<circle cx="28" cy="-28" r="13" fill="#ffc94d"/><path d="M-54 22H54V50H-54Z" fill="#4f99c7"/><path d="M-54 4H26V22H14a10 12 0 0 0-20 0H-18a10 12 0 0 0-20 0H-54Z" fill="#e6c894" stroke="#9e7f4f" stroke-width="2"/><path d="M-34 4V-16H-18V4Z" fill="#efe0bc" stroke="#9e7f4f" stroke-width="2"/><path d="M-36-16L-26-28-16-16Z" fill="#c4513f"/>`;

/* Angoulême: France's famous comic (BD) town — speech bubble & sketchbook. */
const angouleme = `<rect x="-38" y="-28" width="76" height="52" rx="14" fill="#fffdf6" stroke="#7446a8" stroke-width="5"/><path d="M-8 24L-18 42 6 24Z" fill="#fffdf6" stroke="#7446a8" stroke-width="4" stroke-linejoin="round"/><path d="M-22-10H22M-22 4H14" stroke="#2f5f9e" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="4" r="4" fill="#e9574b"/>`;

export const STOPS: Record<string, Stop> = {
	"f1-journee": { name: "Nantes", at: FRANCE_CITIES.Nantes, side: "below", sign: nantes },
	"f1-grammaire": { name: "Brest", at: FRANCE_CITIES.Brest, side: "right", sign: brest },
	"f1-pronoms": { name: "Caen", at: FRANCE_CITIES.Caen, side: "below", sign: caen },
	"f1-passe": { name: "Reims", at: FRANCE_CITIES.Reims, side: "right", sign: reims },
	"f1-voyage": { name: "Dijon", at: FRANCE_CITIES.Dijon, side: "left", sign: dijon },
	"f1-voyager": { name: "Grenoble", at: FRANCE_CITIES.Grenoble, side: "left", sign: grenoble },
	"f1-culture": { name: "Avignon", at: FRANCE_CITIES.Avignon, side: "below", sign: avignon },
	"f1-outils": { name: "Angoulême", at: FRANCE_CITIES.Angoulême, side: "below", sign: angouleme },
};
