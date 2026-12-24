// The eight stops of the train journey, one for each stage. A stop is a real
// town on the map of France; its sign is drawn around the origin.
import type { MapPoint } from "./scenes/map";
import { FRANCE_CITIES } from "./scenes/map";

export interface Stop {
	name: string;
	at: MapPoint;
	/** The side of the pin on which its name stands. */
	side: "left" | "right" | "below";
	sign: string;
}
/* A timbered house of the old town, with a stork on the roof. */
const strasbourg = `<path d="M-32 40V-10H32V40Z" fill="#fbf0d8"/><path d="M-40-8L0-40 40-8Z" fill="#a8473a"/><path d="M-32-10V40M0-10V40M32-10V40M-32 14H32M-32-10L0 14 32-10" fill="none" stroke="#7a4b2c" stroke-width="5"/><path d="M-9 40V20H9V40Z" fill="#7a4b2c"/><path d="M20-30V-46" stroke="#e07a3a" stroke-width="3"/><path d="M8-50C14-58 28-58 32-48L20-44Z" fill="#fff" stroke="#33303c" stroke-width="2"/><path d="M10-51L-3-47" stroke="#e07a3a" stroke-width="4" stroke-linecap="round"/>`;
/* Two rivers meet below a hill with houses. */
const lyon = `<path d="M-54 24C-30-14 10-26 54-6V50H-54Z" fill="#8fc07a"/><path d="M-54 50C-24 26-10 24 4 50ZM54 30C34 30 14 36 4 50H54Z" fill="#5aa9d6"/><path d="M-26 20V-8H-4V20ZM2 16V-18H22V16Z" fill="#f0b27a"/><path d="M-30-7L-15-20 0-7ZM-2-17L12-30 26-17Z" fill="#b8503f"/><path d="M-20 0h9v8h-9ZM8-9h8v8H8Z" fill="#fff4c4"/>`;
/* A sailing boat in the old harbour, in full sun. */
const marseille = `<circle cx="26" cy="-28" r="13" fill="#ffc94d"/><path d="M-54 22H54V50H-54Z" fill="#3f97c9"/><path d="M-30 18H34L24 34H-20Z" fill="#fff"/><path d="M-30 18H34L32 23H-27Z" fill="#c43a49"/><path d="M0 16V-44" stroke="#5c4632" stroke-width="4"/><path d="M4-42C30-26 30-4 28 10H4Z" fill="#fff8e2"/><path d="M-4-34C-22-20-24-2-24 10H-4Z" fill="#f7d9a0"/>`;
/* The pink brick town: a tower with rows of arches. */
const toulouse = `<path d="M-40 40V8H40V40Z" fill="#d98a72"/><path d="M-16 40V-14H16V40Z" fill="#c8705a"/><path d="M-12-14V-30H12V-14Z" fill="#d98a72"/><path d="M-9-30L0-54 9-30Z" fill="#8f4a3c"/><g fill="#6f3429"><path d="M-9 0a4 4 0 0 1 8 0v10h-8ZM1 0a4 4 0 0 1 8 0v10H1ZM-7-22a3 3 0 0 1 6 0v6h-6ZM1-22a3 3 0 0 1 6 0v6H1ZM-34 22a5 5 0 0 1 10 0v18h-10ZM24 22a5 5 0 0 1 10 0v18H24Z"/></g><path d="M-7 40V26a7 7 0 0 1 14 0V40Z" fill="#6f3429"/>`;
/* A stone bridge with arches over the Garonne, and a tram. */
const bordeaux = `<path d="M-54 20H54V50H-54Z" fill="#5aa9d6"/><path d="M-54 6H54V18H-54Z" fill="#d8b98a"/><path d="M-54 18H54V36H46a10 13 0 0 0-20 0H14a10 13 0 0 0-20 0H-18a10 13 0 0 0-20 0H-54Z" fill="#c79f6b"/><rect x="-34" y="-20" width="66" height="24" rx="8" fill="#3c8d8a"/><path d="M-27-14h12v9h-12ZM-9-14H3v9H-9ZM9-14h12v9H9Z" fill="#e6f5ea"/><path d="M-20-20L-12-34H8" fill="none" stroke="#33303c" stroke-width="3"/><circle cx="-20" cy="6" r="4" fill="#33303c"/><circle cx="18" cy="6" r="4" fill="#33303c"/>`;
const paris = `<path d="M-34 42C-14 30-6-10-3-48H3C6-10 14 30 34 42H18C14 26 6 22 0 22S-14 26-18 42Z" fill="#7a6352"/><path d="M-20 18H20V24H-20ZM-11-8H11V-3H-11Z" fill="#5c483a"/><path d="M0-48V-56" stroke="#5c483a" stroke-width="3"/><path d="M-9 14L9 0M9 14L-9 0" stroke="#5c483a" stroke-width="2.500"/>`;
/* A lighthouse on the rocky coast of Brittany. */
const rennes = `<path d="M-54 26H54V50H-54Z" fill="#3f8fbf"/><path d="M-40 34C-30 16 26 14 42 34Z" fill="#7d7a80"/><path d="M-12 22L-8-28H8L12 22Z" fill="#fff"/><path d="M-11 8L-10-4H10L11 8ZM-9-16L-8-28H8L9-16Z" fill="#c43a49"/><path d="M-11-28H11V-33H-11Z" fill="#33303c"/><path d="M-7-33V-45H7V-33Z" fill="#ffe28a"/><path d="M-9-45L0-54 9-45Z" fill="#c43a49"/><path d="M9-42L44-52V-28ZM-9-42L-44-52V-28Z" fill="#fff2a8" opacity=".75"/>`;
/* Gabled houses on the main square, with flags for a feast. */
const lille = `<path d="M-46 40V-4L-40-12-34-20-28-28-22-20-16-12-10-4V40Z" fill="#d98a4a"/><path d="M-10 40V-14L-4-22 4-32 12-22 18-14V40Z" fill="#b8503f"/><path d="M18 40V-4L24-12 32-22 40-12 46-4V40Z" fill="#e2b45c"/><g fill="#fff4d6"><path d="M-36 2h7v11h-7ZM-26 2h7v11h-7ZM-2-6h6v12h-6ZM7-6h6v12H7ZM25 2h6v11h-6ZM34 2h6v11h-6Z"/></g><path d="M-3 40V20H11V40Z" fill="#6f3429"/><path d="M-50-38Q0-14 50-38" fill="none" stroke="#33303c" stroke-width="2"/><path d="M-38-33l10 5-8 8ZM-14-27l12 2-7 9ZM8-26l12-2-5 10ZM30-31l10-5-1 11Z" fill="#2f7fb5"/>`;

export const STOPS: Record<string, Stop> = {
	rencontres: { name: "Strasbourg", at: FRANCE_CITIES.Strasbourg, side: "left", sign: strasbourg },
	vie: { name: "Lyon", at: FRANCE_CITIES.Lyon, side: "left", sign: lyon },
	verbes: { name: "Marseille", at: FRANCE_CITIES.Marseille, side: "below", sign: marseille },
	echanges: { name: "Toulouse", at: FRANCE_CITIES.Toulouse, side: "below", sign: toulouse },
	journee: { name: "Bordeaux", at: FRANCE_CITIES.Bordeaux, side: "right", sign: bordeaux },
	france: { name: "Paris", at: FRANCE_CITIES.Paris, side: "below", sign: paris },
	comprendre: { name: "Rennes", at: FRANCE_CITIES.Rennes, side: "below", sign: rennes },
	outils: { name: "Lille", at: FRANCE_CITIES.Lille, side: "right", sign: lille },
};
