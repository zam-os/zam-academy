import draisine from "./draisine.webp";
import hochrad from "./hochrad.webp";
import niederrad from "./niederrad.webp";
import { escapeHtml } from "../model/format";
import type { Visual } from "./art";

export const bicycles = [
	{
		id: "draisine",
		name: "Draisine",
		era: "1817",
		photo: draisine,
		alt: "Laufmaschine aus Holz mit lenkbarem Vorderrad und ohne Pedale.",
		note: "Am Lenker bewegst du das Vorderrad. Pedale fehlen. Du stößt dich mit den Füßen vom Boden ab.",
		x: 57,
		y: 18,
		credit: "Draisine im Bild, um 1820 · Kurpfälzisches Museum Heidelberg · Daderot · CC0",
		source:
			"https://commons.wikimedia.org/wiki/File:Draisine_or_Laufmaschine,_c._1820_-_Kurpf%C3%A4lzisches_Museum_der_Stadt_Heidelberg_-_Heidelberg,_Germany_-_DSC01526.jpg",
	},
	{
		id: "hochrad",
		name: "Hochrad",
		era: "um 1870",
		photo: hochrad,
		alt: "Hochrad mit kleinem Hinterrad. Die Pedale sitzen an der Achse des großen Vorderrads.",
		note: "Eine Umdrehung der Pedale dreht das große Vorderrad genau einmal. Du kommst weit, sitzt aber sehr hoch.",
		x: 59,
		y: 60,
		credit: "Hochrad im Bild, um 1890 · Braunschweigisches Landesmuseum · Daderot · CC0",
		source:
			"https://commons.wikimedia.org/wiki/File:Penny-farthing_(hochrad),_Salzderhelden_bei_Einbeck,_c._1890_AD_-_Braunschweigisches_Landesmuseum_-_DSC04809.JPG",
	},
	{
		id: "niederrad",
		name: "Niederrad",
		era: "ab 1885",
		photo: niederrad,
		alt: "Rover mit niedrigem Sattel und Kette vom Kettenblatt zur Hinterachse.",
		note: "Die Kette überträgt deine Kraft auf das Hinterrad. So kannst du tiefer sitzen und trotzdem schnell fahren.",
		x: 65,
		y: 75,
		credit: "Rover von 1885 · Science Museum London · Jonathan Cardy · CC BY-SA 3.0",
		source: "https://commons.wikimedia.org/wiki/File:Rover_safety_bicycle_of_1885_(left_cropped).jpg",
	},
];

type Bicycle = (typeof bicycles)[number];

export function bikePhoto(bike: Bicycle): string {
	return `<figure class="museum-photo">
		<div><img src="${bike.photo}" alt="${escapeHtml(bike.alt)}">
			<span class="photo-ring" style="left:${bike.x}%;top:${bike.y}%" aria-hidden="true"></span>
		</div>
		<figcaption>${escapeHtml(bike.credit)}</figcaption>
	</figure>`;
}

export const bicycleTimeline: Visual = {
	choices: bicycles.map((bike) => [
		bike.name,
		bike.note,
		`<img src="${bike.photo}" alt=""><small>${bike.era}</small>`,
	]),
	diagram: (i) => bikePhoto(bicycles[i]),
};

// Keep source and licence URLs readable in the offline edition without outgoing links.
export function photoCredits(): string {
	return `<details class="reading photo-credits"><summary>Bildnachweise zur Fahrradgeschichte</summary>
		${bicycles.map((bike) => `<p>${escapeHtml(bike.credit)}<br>${escapeHtml(bike.source)}</p>`).join("")}
		<p>Fotos von Wikimedia Commons, verkleinert und als WebP gespeichert. Die Markierungen liegen über den Fotos.
		Das Rover-Foto steht weiterhin unter CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/).
		CC0: https://creativecommons.org/publicdomain/zero/1.0/</p></details>`;
}
