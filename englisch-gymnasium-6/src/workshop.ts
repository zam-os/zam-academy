import { diagram } from "./places-map";
import { at, motif } from "./studio/art";
import { esc } from "./practice";
import {
	renderPictureScene,
	renderTownMap,
	renderUkRegionsMap,
	renderUsRegionsMap,
} from "./places-map";
import { findLesson } from "./curriculum";
import type { Lesson, Level } from "./types";
export type ComparisonAdjective = "fast" | "exciting" | "good";

export function comparisonSentence(
	bikeScore: number,
	trainScore: number,
	adjective: ComparisonAdjective,
): string {
	const a = Math.max(1, Math.min(5, Math.round(bikeScore)));
	const b = Math.max(1, Math.min(5, Math.round(trainScore)));
	const forms: Record<ComparisonAdjective, { base: string; comp: string }> = {
		fast: { base: "fast", comp: "faster" },
		exciting: {
			base: "exciting",
			comp: "more exciting",
		},
		good: { base: "good", comp: "better" },
	};
	const f = forms[adjective];
	if (a === b) return `The bike is as ${f.base} as the train.`;
	if (a > b)
		return `The bike is ${f.comp} than the train. The bike wins this round.`;
	return `The train is ${f.comp} than the bike. The train wins this round.`;
}

function timeline(id: string) {
	const past = {
		name: "Simple past",
		pin: [142, 86],
		note: "I lost my key yesterday.",
		trace: "M125 86H159",
	} as const;
	const now = {
		name: "Present perfect",
		pin: [506, 86],
		note: "I have lost my key. I can't open the door.",
		trace: "M142 86H506",
	} as const;
	const background = {
		name: "Past progressive",
		pin: [188, 86],
		note: "I was reading when the phone rang.",
		trace: "M58 86H324",
	} as const;
	const event = {
		name: "Simple past",
		pin: [188, 86],
		note: "The phone rang while I was reading.",
		trace: "M188 46V127",
	} as const;
	const options =
		id === "e6-past-progressive"
			? [background, event]
			: id === "e6-present-perfect"
				? [now, past]
				: [past, now];
	return (
		diagram(
			"0 0 560 160",
			"Time runs from left to right. The clock marks now.",
			`<rect width="560" height="160" fill="#d2eaf5" rx="18"/><path class="timeline-axis" d="M22 86H536L521 72M536 86L521 100M506 62V130" stroke="#1b3c58" stroke-width="5" fill="none"/>${at(506, 33, motif("clock"), 0.58)}`,
			options,
		) +
		(id === "e6-past-progressive"
			? "<p>Was lief schon? Was geschah plötzlich? Wechsle zwischen Zeitspanne und Ereignis.</p>"
			: "<p>Links liegt die Vergangenheit. Die Uhr zeigt jetzt. Wechsle zwischen dem Zeitpunkt und der Folge für heute.</p>")
	);
}
function comparison() {
	return `<p>Vergib erfundene Punkte von 1 bis 5. Mehr Punkte bedeuten eine höhere Bewertung.</p>
 <label>Eigenschaft <select id="adjective" lang="en"><option>fast</option><option>exciting</option><option>good</option></select></label>
 ${["Rad", "Zug"].map((label, i) => `<label class="bar">${label}<input type="range" id="compare-${i ? "b" : "a"}" min="1" max="5" value="${i ? 4 : 2}"><output id="score-${i}">${i ? 4 : 2}</output></label>`).join("")}
 <p lang="en" id="compare-en" role="status"></p>`;
}
function illustration(l: Lesson) {
	switch (l.kind) {
		case "map-uk":
			return renderUkRegionsMap();
		case "map-us":
			return renderUsRegionsMap();
		case "picture":
			return renderPictureScene();
		case "directions":
			return renderTownMap();
		case "timeline":
			return timeline(l.id);
		case "comparison":
			return comparison();
		default:
			return "";
	}
}
function title(l: Lesson) {
	switch (l.kind) {
		case "timeline":
			return "Zeitstrahl ausprobieren";
		case "picture":
			return "Den Park erkunden";
		case "comparison":
			return "Rad und Zug vergleichen";
		case "directions":
			return "Stadtplan · erfundene Wege";
		default:
			return "Kartenskizze · Norden oben";
	}
}
export function explorer(id: string) {
	const l = findLesson(id)!;
	const art = illustration(l);
	return art
		? `<details class="explorer"><summary>${title(l)}</summary>${art}</details>`
		: "";
}
export function readingIllustration(id: string) {
	const l = findLesson(id)!;
	const art = illustration(l);
	return art ? `<div class="explorer"><h3>${title(l)}</h3>${art}</div>` : "";
}
export function writingMaterial(l: Lesson, slot: Level) {
	if (["map-uk", "map-us", "picture", "directions"].includes(l.kind))
		return `<div class="explorer">${illustration(l)}</div>`;
	if (slot === 2 && l.id === "e6-story-writing")
		return `<div class="comic">${["crate", "map", "key"].map((icon) => `<svg aria-hidden="true" viewBox="-52 -52 104 104">${motif(icon)}</svg>`).join("")}</div>`;
	if (l.id === "e6-listening")
		return `<p class="excerpt" lang="en">Bristol station · signal problem · twenty minutes late · worried, then relieved · ferry will wait · 6:30 outside the main gate</p>`;
	if (
		slot === 1 &&
		[
			"e6-current-events",
			"e6-menu-recipe",
			"e6-poem",
			"e6-mediation-oral",
			"e6-mediation-written",
		].includes(l.id)
	) {
		const source: Record<string, string> = {
			"e6-current-events":
				"What happened? When? Where? Who took part? Which source did you check, and when?",
			"e6-menu-recipe":
				"Pancakes · Mix flour, eggs, milk and salt. Fry in butter. Serve with lemon and sugar or fresh berries.",
			"e6-poem": l.material,
			"e6-mediation-oral": l.material.split("\nMissing word")[0],
			"e6-mediation-written":
				"Saturday · Dolphins of Cornwall · Documentary at 17:15 with Q&A. Students £5 before Friday, £7 at the door. Bring your student card!",
		};
		return `<p class="excerpt material" lang="en">${esc(source[l.id])}</p>`;
	}
	return "";
}
export function bindExplorer(container: HTMLElement) {
	for (const b of container.querySelectorAll<HTMLButtonElement>("[data-pin]")) {
		b.onclick = () => {
			const [x, y] = b.dataset.pin!.split(",");
			container
				.querySelector("#pin")!
				.setAttribute("transform", `translate(${x} ${y})`);
			container
				.querySelector("#trace")!
				.setAttribute("d", b.dataset.trace ?? "");
			container.querySelector("#pin-label")!.textContent = b.textContent;
			container.querySelector("#area")!.textContent = " · " + b.dataset.area;
			for (const other of container.querySelectorAll("[data-pin]"))
				other.setAttribute("aria-pressed", String(other === b));
		};
	}
	const a = container.querySelector<HTMLInputElement>("#compare-a");
	const b = container.querySelector<HTMLInputElement>("#compare-b");
	const attr = container.querySelector<HTMLSelectElement>("#adjective");
	if (a && b && attr) {
		const update = () => {
			container.querySelector("#score-0")!.textContent = a.value;
			container.querySelector("#score-1")!.textContent = b.value;
			container.querySelector("#compare-en")!.textContent = comparisonSentence(
				+a.value,
				+b.value,
				attr.value as ComparisonAdjective,
			);
		};
		for (const ctrl of [a, b, attr]) ctrl.addEventListener("input", update);
		update();
	}
}
