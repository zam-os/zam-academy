import { fmt } from "../exercises/format";
import type { LabValues } from "../model/types";
import { frame, label, small, title, trace } from "./draw";
import {
	EAR_STATIONS,
	MEDIA,
	NOISE_MEASURES,
	NOISE_SOURCES,
	SOUND_SOURCES,
	STRING_TENSIONS,
	hearingRisk,
	levelAtEar,
	loudnessWord,
	pitchWord,
	stringFrequency,
} from "./physics";
import { arrow, circle, line, path, rect, text } from "./svg";

function sourceShape(source: number, vib: boolean): string {
	const w = vib ? 6 : 0;
	switch (source) {
		case 0:
			return path(`M${70 - w} 120 L${70 - w} 200 M${90 + w} 120 L${90 + w} 200 M70 200 Q80 215 90 200 M80 210 L80 260`, "ph-fork");
		case 1:
			return line(40, 165, 120, 165, "ph-wire thin") + path(`M40 165 Q80 ${165 - 4 * w} 120 165`, "ph-string") + rect(30, 150, 10, 30, "ph-wood") + rect(120, 150, 10, 30, "ph-wood");
		case 2:
			return rect(30, 130, 40, 70, "ph-device", 'rx="6"') + path(`M70 130 L${110 + w} 100 L${110 + w} 230 L70 200 Z`, "ph-membrane");
		default:
			return rect(40, 150, 90, 70, "ph-drum", 'rx="10"') + path(`M40 150 Q85 ${150 + w} 130 150`, "ph-membrane");
	}
}

export function sourceDrawing(v: LabValues): string {
	const medium = MEDIA[v.medium];
	const particles: string[] = [];
	if (v.medium !== 2) {
		for (let col = 0; col < 22; col++) {
			const x = 150 + col * 15;
			const dense = v.vib ? Math.cos(((x - 150) / 60) * Math.PI) : 0;
			for (let row = 0; row < (v.medium === 1 ? 9 : 6); row++) {
				const y = 100 + row * (v.medium === 1 ? 16 : 24) + (col % 2) * 6;
				particles.push(circle(x + dense * 4, y, v.medium === 1 ? 3.2 : 3, "ph-particle" + (v.vib && dense > 0.5 ? " dense" : "")));
			}
		}
	}
	return frame(
		SOUND_SOURCES[v.source] + " in " + medium.name + ". " + (v.vib ? (v.medium === 2 ? "Sie schwingt, aber es gibt keine Teilchen für Schall." : "Schallwellen breiten sich aus.") : "Die Quelle ruht."),
		rect(140, 84, 360, 170, v.medium === 1 ? "ph-water-box" : v.medium === 2 ? "ph-vacuum" : "ph-air-box", 'rx="12"') +
			particles.join("") +
			sourceShape(v.source, v.vib === 1) +
			(v.vib && v.medium !== 2 ? arrow(330, 274, 440, 274, "ph-arrow", 2) + small(385, 296, "Ausbreitung") : "") +
			text(470, 76, medium.name, "ph-small", "end") +
			title(260, 40, v.vib ? (v.medium === 2 ? "Im Vakuum: kein Schall" : "Schallwelle: Verdichtung und Verdünnung") : "Die Quelle ruht: kein Schall") +
			small(260, 322, v.medium === 2 ? "Ohne Teilchen kann nichts weitergestoßen werden." : "Dunkle Punkte: Verdichtung · helle Lücken: Verdünnung"),
	);
}

/** A schematic ear cross-section with the station highlighted. */
export function earDrawing(v: LabValues): string {
	const hl = (i: number) => (v.view === 0 && v.station === i ? " active" : "");
	const balance = v.view === 1 ? " active" : "";
	return frame(
		v.view === 1 ? "Ohr im Schnitt. Hervorgehoben: das Gleichgewichtsorgan im Innenohr." : "Ohr im Schnitt. Station " + v.station + ": " + EAR_STATIONS[v.station].name + ", " + EAR_STATIONS[v.station].part + ".",
		rect(20, 60, 130, 230, "ph-zone", 'rx="12"') +
			rect(150, 60, 140, 230, "ph-zone-2", 'rx="12"') +
			rect(290, 60, 210, 230, "ph-zone", 'rx="12"') +
			small(85, 80, "äußeres Ohr") +
			small(220, 80, "Mittelohr") +
			small(395, 80, "Innenohr") +
			(v.station === 0 && v.view === 0 ? path("M30 170 q10 -14 20 0 q10 14 20 0", "ph-wave-line") : "") +
			path("M40 110 Q20 170 50 230 Q70 250 80 220 Q60 170 80 120 Z", "ph-ear" + hl(1)) +
			rect(80, 158, 70, 24, "ph-ear" + hl(2), 'rx="10"') +
			line(152, 145, 152, 195, "ph-drum-skin" + hl(3)) +
			circle(176, 160, 9, "ph-bone" + hl(4)) +
			circle(210, 152, 9, "ph-bone" + hl(5)) +
			path("M232 150 l22 0 l6 14 l-28 8 Z", "ph-bone" + hl(6)) +
			path("M330 176 a34 34 0 1 1 30 34 a22 22 0 1 1 -12 -30 a10 10 0 1 1 6 12", "ph-cochlea" + hl(7)) +
			path("M330 146 a18 18 0 1 1 30 -26 M340 136 a14 14 0 1 1 26 6", "ph-balance" + balance) +
			path("M392 206 Q440 216 490 254", "ph-nerve" + hl(8)) +
			small(108, 204, "Gehörgang") +
			small(152, 216, "Trommelfell") +
			small(176, 140, "Hammer") +
			small(214, 128, "Amboss") +
			small(252, 196, "Steigbügel") +
			small(352, 252, "Schnecke") +
			small(376, 110, "Gleichgewichtsorgan", "start") +
			small(488, 238, "Hörnerv", "end") +
			title(260, 36, v.view === 1 ? "Gleichgewichtsorgan" : EAR_STATIONS[v.station].name) +
			label(260, 318, v.view === 1 ? "meldet Lage und Drehung des Kopfes" : EAR_STATIONS[v.station].job.split(":")[0]),
	);
}

export function pitchDrawing(v: LabValues): string {
	const f = stringFrequency(v.length, STRING_TENSIONS[v.tension].t);
	const x1 = 60;
	const x2 = 60 + v.length * 4.4;
	return frame(
		"Saite mit " + v.length + " cm, Spannung " + STRING_TENSIONS[v.tension].label + ": " + fmt(f, 0) + " Hz, " + pitchWord(f) + ".",
		title(260, 34, fmt(f, 0) + " Hz · " + pitchWord(f)) +
			rect(40, 70, 20, 40, "ph-wood") +
			rect(x2, 70, 12, 40, "ph-wood") +
			path(`M${x1} 90 Q${(x1 + x2) / 2} ${90 - 14} ${x2} 90 Q${(x1 + x2) / 2} ${90 + 14} ${x1} 90`, "ph-string") +
			small((x1 + x2) / 2, 128, v.length + " cm, " + STRING_TENSIONS[v.tension].label + " gespannt") +
			trace(40, 150, 440, 140, (t) => Math.sin(2 * Math.PI * f * t * 0.005), 1.2) +
			small(260, 308, "Oszilloskop: 5 ms · mehr Wellen = höhere Frequenz = höherer Ton") +
			small(260, 328, "Je kürzer und straffer die Saite, desto höher der Ton."),
	);
}

export function loudnessDrawing(v: LabValues): string {
	return frame(
		"Schwingung mit Amplitude " + v.amp + " und " + v.f + " Hz: " + loudnessWord(v.amp) + ", " + pitchWord(v.f) + ".",
		title(260, 34, loudnessWord(v.amp) + " · " + pitchWord(v.f)) +
			trace(40, 60, 440, 220, (t) => v.amp * Math.sin(2 * Math.PI * v.f * t * 0.01), 11) +
			line(30, 170, 30, 170 - (v.amp / 11) * 110, "ph-mark") +
			text(24, 170 - (v.amp / 22) * 110, "A", "ph-label", "end") +
			small(260, 300, "Höhe der Welle = Amplitude → Lautstärke") +
			small(260, 320, "Abstand der Wellen → Frequenz → Tonhöhe"),
	);
}

export function noiseDrawing(v: LabValues): string {
	const db = levelAtEar(v.source, v.measure);
	const y = (d: number) => 290 - ((d - 20) / 110) * 240;
	const marks = [30, 60, 85, 120]
		.map((d) => line(70, y(d), 100, y(d), d === 85 ? "ph-mark" : "ph-axis") + small(62, y(d) + 4, d + " dB", "end"))
		.join("");
	const measure = NOISE_MEASURES[v.measure];
	return frame(
		NOISE_SOURCES[v.source].name + " mit " + NOISE_SOURCES[v.source].db + " dB, Maßnahme " + measure.name + ": am Ohr " + db + " dB, " + hearingRisk(db) + ".",
		rect(70, y(130), 30, y(20) - y(130), "ph-box", 'rx="6"') +
			rect(70, y(85), 30, y(20) - y(85), "ph-ok") +
			rect(70, y(130), 30, y(85) - y(130), "ph-bad") +
			marks +
			(v.measure ? arrow(140, y(NOISE_SOURCES[v.source].db), 104, y(NOISE_SOURCES[v.source].db), "ph-arrow-soft", 2) : "") +
			arrow(140, y(db), 104, y(db), db >= 85 ? "ph-force" : "ph-arrow", 3) +
			(v.measure ? text(150, y(NOISE_SOURCES[v.source].db) + 5, "Quelle " + NOISE_SOURCES[v.source].db + " dB", "ph-small", "start") : "") +
			text(150, y(db) + 18, "am Ohr " + db + " dB", "ph-label", "start") +
			rect(300, 90, 190, 150, "ph-panel", 'rx="12"') +
			text(395, 120, NOISE_SOURCES[v.source].name, "ph-title", "middle") +
			text(395, 150, measure.name, "ph-label", "middle") +
			text(395, 172, measure.where || "ohne Schutz", "ph-small", "middle") +
			text(395, 210, db >= 85 ? "⚠ Gefahr für das Gehör" : "✓ unbedenklich", db >= 85 ? "ph-warn" : "ph-good", "middle") +
			title(260, 34, "Schallpegel am Ohr: " + db + " dB") +
			small(395, 270, "Grenze für Dauerbelastung: 85 dB"),
	);
}
