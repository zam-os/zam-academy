import { fmt } from "../exercises/format";
import type { LabValues } from "../model/types";
import { energyChain, frame, label, small, title, vcoil } from "./draw";
import { EFFICIENCIES, PLANTS, PLANT_PROFILES, lineCurrent, lineLossShare, type EnergyForm } from "./physics";
import { arrow, circle, line, path, polygon, rect, text } from "./svg";

const PLANT_CHAINS: EnergyForm[][] = [
	["chem", "heat", "kin", "el"],
	["pot", "kin", "el"],
	["kin", "el"],
];

/** Four station boxes along the bottom of a plant drawing, the active one highlighted. */
function stationRow(plant: number, station: number): string {
	return PLANTS[plant].stations
		.map(([name], i) => {
			const x = 22 + i * 120;
			return rect(x, 196, 116, 36, i + 1 === station ? "ph-ok" : "ph-panel", 'rx="9"') + text(x + 58, 219, (i + 1) + ". " + name, "ph-station", "middle");
		})
		.join("");
}

function thermal(active: number): string {
	const on = (i: number) => (active === i ? " active" : "");
	return (
		rect(40, 80, 80, 90, "ph-plant" + on(1), 'rx="8"') +
		path("M58 160 q8 -24 0 -40 q16 14 12 40 M82 160 q8 -22 0 -36 q16 12 12 36", "ph-flame") +
		line(120, 100, 170, 100, "ph-steam") +
		polygon([{ x: 170, y: 80 }, { x: 240, y: 95 }, { x: 240, y: 145 }, { x: 170, y: 160 }], "ph-plant" + on(2)) +
		line(240, 120, 280, 120, "ph-wire thick") +
		circle(310, 120, 30, "ph-motor" + on(3)) +
		text(310, 126, "G", "ph-title", "middle") +
		path("M380 170 L392 80 L448 80 L460 170 Z", "ph-plant" + on(4)) +
		path("M400 72 q10 -16 20 0 q10 -16 20 0", "ph-steam") +
		line(240, 150, 392, 150, "ph-steam")
	);
}

function hydro(active: number): string {
	const on = (i: number) => (active === i ? " active" : "");
	return (
		path("M20 70 L150 70 L150 110 L20 110 Z", "ph-water" + on(1)) +
		path("M150 60 L170 60 L170 180 L150 180 Z", "ph-dam") +
		path("M160 110 L300 160", "ph-pipe" + on(2)) +
		circle(320, 160, 26, "ph-plant" + on(3)) +
		path("M308 152 l24 16 M308 168 l24 -16", "ph-wire thin") +
		line(346, 160, 380, 160, "ph-wire thick") +
		circle(410, 160, 28, "ph-motor" + on(4)) +
		text(410, 166, "G", "ph-title", "middle") +
		path("M330 186 L500 186", "ph-water-line")
	);
}

function wind(active: number): string {
	const on = (i: number) => (active === i ? " active" : "");
	const hub = { x: 200, y: 108 };
	return (
		[80, 108, 136].map((y) => arrow(30, y, 110, y, active === 1 ? "ph-field-arrow" : "ph-arrow-soft", 2)).join("") +
		line(hub.x, hub.y, hub.x, 186, "ph-tower") +
		[90, 210, 330].map((a) => path(`M${hub.x} ${hub.y} L${(hub.x + 54 * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(hub.y - 54 * Math.sin((a * Math.PI) / 180)).toFixed(1)}`, "ph-blade-line" + on(2))).join("") +
		rect(206, 96, 64, 24, "ph-plant" + on(3), 'rx="8"') +
		text(238, 113, "G", "ph-label", "middle") +
		line(hub.x, 186, 330, 186, "ph-wire") +
		rect(330, 140, 70, 48, "ph-plant" + on(4), 'rx="6"') +
		vcoil(352, 146, 182, 4, 18, "ph-coil") +
		vcoil(378, 146, 182, 6, 18, "ph-coil")
	);
}

export function plantDrawing(v: LabValues): string {
	const station = v.station ? PLANTS[v.plant].stations[v.station - 1] : null;
	return frame(
		PLANTS[v.plant].name + (station ? ", Station " + station[0] + ": " + station[1] : ", Überblick."),
		title(260, 34, PLANTS[v.plant].name) +
			[thermal, hydro, wind][v.plant](v.station) +
			stationRow(v.plant, v.station) +
			energyChain(30, 250, 460, PLANT_CHAINS[v.plant]) +
			small(260, 312, station ? station[0] + ": " + station[1].split(":")[0] : "Gehe die Stationen 1 bis 4 durch."),
	);
}

export function efficiencyDrawing(v: LabValues): string {
	const eta = EFFICIENCIES[v.plant].eta;
	const total = 180 * (v.e / 1000);
	const useW = total * eta;
	const wasteW = total - useW;
	const y0 = 170 - total / 2;
	return frame(
		EFFICIENCIES[v.plant].name + ": " + v.e + " MWh zugeführt, " + fmt(v.e * eta, 0) + " MWh elektrische Energie, " + fmt(v.e * (1 - eta), 0) + " MWh Abwärme.",
		title(260, 34, EFFICIENCIES[v.plant].name + " · η ≈ " + fmt(eta * 100, 0) + " %") +
			rect(40, y0, 160, Math.max(2, total), "ph-e ph-e-chem") +
			small(120, y0 - 8, "zugeführt " + v.e + " MWh") +
			path(`M200 ${y0} L330 ${y0} L330 ${y0 + useW} L200 ${y0 + useW} Z`, "ph-e ph-e-el") +
			path(`M200 ${y0 + useW} C260 ${y0 + useW} 260 ${280 - wasteW} 330 ${280 - wasteW} L330 280 C260 280 260 ${y0 + total} 200 ${y0 + total} Z`, "ph-e ph-e-heat") +
			arrow(330, y0 + useW / 2, 352, y0 + useW / 2, "ph-arrow", 2) +
			text(358, y0 + useW / 2 + 5, "Strom " + fmt(v.e * eta, 0) + " MWh", "ph-label", "start") +
			arrow(330, 280 - wasteW / 2, 352, 280 - wasteW / 2, "ph-arrow", 2) +
			text(358, 280 - wasteW / 2 + 5, "Abwärme " + fmt(v.e * (1 - eta), 0) + " MWh", "ph-label", "start") +
			small(260, 322, "Breite der Pfeile entspricht der Energie (Richtwerte)"),
	);
}

export function compareDrawing(v: LabValues): string {
	const p = PLANT_PROFILES[v.plant];
	const row = (y: number, name: string, value: string, good: boolean) =>
		rect(30, y, 460, 44, good ? "ph-ok" : "ph-bad", 'rx="10"') + text(46, y + 19, name, "ph-label", "start") + text(46, y + 37, value, "ph-small", "start") + text(470, y + 30, good ? "+" : "−", "ph-title", "end");
	return frame(
		p.name + ". Wirkungsgrad " + p.eta + ". " + p.fuel + ". " + p.co2 + ". " + p.control + ".",
		title(260, 34, p.name) +
			row(56, "Wirkungsgrad", p.eta, v.plant >= 2 || v.plant === 1) +
			row(108, "Wirtschaftlichkeit", p.fuel, !p.fuelCost) +
			row(160, "Umweltverträglichkeit", p.co2, !p.emits) +
			row(212, "Verfügbarkeit", p.control, !p.weather) +
			small(260, 286, "+ spricht eher dafür · − spricht eher dagegen") +
			small(260, 306, "Kein Kraftwerk ist in allen Punkten das beste."),
	);
}

function tower(x: number, h: number): string {
	return path(`M${x - 12} 230 L${x} ${230 - h} L${x + 12} 230 M${x - 18} ${236 - h + 12} L${x + 18} ${236 - h + 12}`, "ph-tower");
}

export function lineDrawing(v: LabValues): string {
	const i = lineCurrent(v.kv);
	const loss = lineLossShare(v.kv);
	const thick = Math.min(18, 2 + i / 30);
	return frame(
		"10 MW werden mit " + v.kv + " kV übertragen. Stromstärke " + fmt(i, 1) + " A, Wärmeverlust " + fmt(loss * 100, 2) + " Prozent.",
		title(260, 34, v.kv + " kV · " + fmt(i, 1) + " A · Verlust " + fmt(loss * 100, 2) + " %") +
			rect(20, 150, 70, 80, "ph-plant", 'rx="6"') +
			small(55, 248, "Kraftwerk") +
			rect(100, 170, 40, 60, "ph-plant", 'rx="4"') +
			small(120, 262, "Umspann-") +
			small(120, 278, "werk") +
			tower(200, 110) +
			tower(300, 110) +
			tower(400, 110) +
			`<path d="M140 140 Q200 ${120 + thick} 250 132 Q300 ${120 + thick} 350 132 Q400 ${120 + thick} 450 140" class="ph-line ${loss > 0.05 ? "hot" : ""}" stroke-width="${thick.toFixed(1)}" fill="none" />` +
			rect(450, 170, 50, 60, "ph-house") +
			polygon([{ x: 444, y: 172 }, { x: 475, y: 140 }, { x: 506, y: 172 }], "ph-house") +
			small(475, 248, "Stadt") +
			rect(110, 310, 300, 20, "ph-box", 'rx="6"') +
			rect(110, 310, Math.max(2, 300 * Math.min(1, loss * 2)), 20, "ph-e ph-e-heat", 'rx="6"') +
			small(110, 304, "Wärmeverlust der Leitung (Balken voll = 50 %)", "start") +
			label(260, 70, "Linienstärke zeigt die Stromstärke"),
	);
}
