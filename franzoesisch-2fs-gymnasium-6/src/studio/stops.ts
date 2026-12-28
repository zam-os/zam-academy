// The eight stops of the Grade 6 2FS train journey around France, one per stage.
// Every town is a new stop compared to Grade 5, with a freshly drawn landmark.
import type { MapPoint } from "./scenes/map";
import { FRANCE_CITIES } from "./scenes/map";

export interface Stop {
	name: string;
	at: MapPoint;
	/** The side of the pin on which its name stands. */
	side: "left" | "right" | "below";
	sign: string;
}

/* Nice: Mediterranean sun, waves and a curved palm on the Promenade. */
const nice = `<circle cx="-22" cy="-26" r="14" fill="#ffc94d"/><path d="M-54 22H54V50H-54Z" fill="#3a92c4"/><path d="M-54 12H54V24H-54Z" fill="#f3dfb6"/><path d="M16 14C12-8 14-26 24-38" fill="none" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/><path d="M24-38C6-42-4-32-10-20 4-24 14-26 24-38ZM24-38C36-46 48-38 52-24 40-30 32-30 24-38ZM24-38C10-50-4-48-12-40 2-40 12-38 24-38ZM24-38C34-26 42-16 44-4 34-14 28-24 24-38Z" fill="#4f9a55"/><path d="M-40 34q8-5 16 0t16 0 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;

/* Montpellier: sunlit double-tier stone aqueduct arches and cypresses. */
const montpellier = `<path d="M-54 24H54V50H-54Z" fill="#9bc77d"/><path d="M-48 26V-16H48V26H38V8a8 10 0 0 0-16 0V26H8V8a8 10 0 0 0-16 0V26H-22V8a8 10 0 0 0-16 0V26Z" fill="#e6cfa3" stroke="#b99c6b" stroke-width="2"/><path d="M-48-16H48V-26H-48Z" fill="#d9bc88"/><path d="M-36-26V-38h10v12ZM-14-26V-38h10v12ZM8-26V-38h10v12ZM30-26V-38h10v12Z" fill="#e6cfa3"/><path d="M-42 36C-44 10-38-4-36-10-34-4-28 10-30 36Z" fill="#2f6f44"/><path d="M36 36C34 14 40 2 42-4 44 2 50 14 48 36Z" fill="#2f6f44"/>`;

/* Bayonne: colourful red-and-green Basque timbered facades over the river. */
const bayonne = `<path d="M-54 28H54V50H-54Z" fill="#4a95bf"/><path d="M-44 28V-14H-4V28Z" fill="#fff6e6"/><path d="M-4-14H44V28H-4Z" fill="#fbf0d9"/><path d="M-48-12L-24-36 0-12Z" fill="#b83b36"/><path d="M-6-12L20-38 48-12Z" fill="#2c7040"/><path d="M-44 4H-4M-24-14V28M-44-14L-24 4-4-14" fill="none" stroke="#b83b36" stroke-width="4"/><path d="M-4 4H44M20-14V28M-4-14L20 4 44-14" fill="none" stroke="#2c7040" stroke-width="4"/><g fill="#33415c"><rect x="-36" y="-8" width="9" height="10"/><rect x="-18" y="-8" width="9" height="10"/><rect x="4" y="-8" width="10" height="10"/><rect x="26" y="-8" width="10" height="10"/></g>`;

/* La Rochelle: twin medieval stone harbour towers over the Atlantic. */
const laRochelle = `<path d="M-54 22H54V50H-54Z" fill="#3b88b8"/><path d="M-42 26V-28H-14V26Z" fill="#d8cbb2" stroke="#998a6f" stroke-width="2"/><path d="M14 26V-20H42V26Z" fill="#cfc1a5" stroke="#998a6f" stroke-width="2"/><path d="M-44-28h6v-8h6v8h6v-8h6v8h6v-8h4v8" fill="#d8cbb2" stroke="#998a6f" stroke-width="2"/><path d="M14-20L28-44 42-20Z" fill="#5b6d8f"/><path d="M-14 14Q0 22 14 14" fill="none" stroke="#5c4632" stroke-width="4" stroke-dasharray="5 3"/><path d="M-32-12h8v12h-8ZM24-6h8v12h-8Z" fill="#4b4238"/>`;

/* Saint-Malo: granite ramparts, watchtower and striped sail on the sea. */
const saintMalo = `<path d="M-54 20H54V50H-54Z" fill="#2f7fa8"/><path d="M-50 26V-4H50V26Z" fill="#9a9590"/><path d="M-50-4h12v-9h12v9h12v-9h12v9h12v-9h12v9h12v-9h16v9" fill="#b3ada6"/><path d="M-10-4V-36H14V-4Z" fill="#8c8680"/><path d="M-12-36L2-52 16-36Z" fill="#46556e"/><path d="M26 24V-12" stroke="#5c4632" stroke-width="3"/><path d="M28-10C44 0 44 12 42 22H28Z" fill="#fff"/><path d="M28 0H42M28 10H43" stroke="#2f5f9e" stroke-width="4"/>`;

/* Rouen: golden Gros-Horloge clock arch spanning a lane. */
const rouen = `<path d="M-54 24H54V50H-54Z" fill="#c9b99a"/><path d="M-46 28V-26H-22V28ZM22 28V-26H46V28Z" fill="#e6cfa8"/><path d="M-24-22H24V8H14a14 16 0 0 0-28 0H-24Z" fill="#d4b888"/><circle cy="-8" r="16" fill="#2f4f7f" stroke="#e8b838" stroke-width="4"/><path d="M0-8V-19M0-8L8-4" stroke="#ffe28a" stroke-width="3" stroke-linecap="round"/><path d="M-48-26L-34-44-20-26ZM20-26L34-44 48-26Z" fill="#7a4b3a"/>`;

/* Nancy: Place Stanislas gilded wrought-iron arch gate. */
const nancy = `<path d="M-54 26H54V50H-54Z" fill="#d9cbb0"/><path d="M-42 28V-22H-26V28ZM26 28V-22H42V28Z" fill="#f0e4cc" stroke="#b9a582" stroke-width="2"/><path d="M-26-14C-16-42 16-42 26-14" fill="none" stroke="#2b2f3f" stroke-width="5"/><path d="M-18 28V-16M-6 28V-24M6 28V-24M18 28V-16" stroke="#2b2f3f" stroke-width="3"/><circle cy="-36" r="7" fill="#f2b632"/><path d="M-22-24L0-36 22-24" fill="none" stroke="#f2b632" stroke-width="3.5"/>`;

/* Annecy: snowy Alpine peaks above a turquoise lake and stone island arch. */
const annecy = `<path d="M-54 14L-24-36 4 14Z" fill="#8c92a0"/><path d="M-8 14L24-44 54 14Z" fill="#767d8e"/><path d="M-34-18L-24-36-14-18-24-22ZM12-22L24-44 36-22 24-27Z" fill="#fff"/><path d="M-54 14H54V50H-54Z" fill="#2da5b0"/><path d="M-24 30V4L0-10 24 4V30Z" fill="#f0dcc0"/><path d="M-26 6L0-12 26 6" fill="none" stroke="#a8493c" stroke-width="6"/><path d="M-8 30V16a8 8 0 0 1 16 0V30Z" fill="#4f6c80"/>`;

export const STOPS: Record<string, Stop> = {
	"f2-rencontres": { name: "Nice", at: FRANCE_CITIES.Nice, side: "below", sign: nice },
	"f2-vie": { name: "Montpellier", at: FRANCE_CITIES.Montpellier, side: "below", sign: montpellier },
	"f2-verbes": { name: "Bayonne", at: FRANCE_CITIES.Bayonne, side: "below", sign: bayonne },
	"f2-echanges": { name: "La Rochelle", at: FRANCE_CITIES["La Rochelle"], side: "right", sign: laRochelle },
	"f2-journee": { name: "Saint-Malo", at: FRANCE_CITIES["Saint-Malo"], side: "below", sign: saintMalo },
	"f2-france": { name: "Rouen", at: FRANCE_CITIES.Rouen, side: "right", sign: rouen },
	"f2-comprendre": { name: "Nancy", at: FRANCE_CITIES.Nancy, side: "left", sign: nancy },
	"f2-outils": { name: "Annecy", at: FRANCE_CITIES.Annecy, side: "left", sign: annecy },
};
