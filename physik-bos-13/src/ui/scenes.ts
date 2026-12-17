import { fmt } from "../exercises/format";
import {
  colorOf,
  comptonShiftPm,
  doubleSlitEvents,
  E1_BOX_NM,
  electronRadius,
  gammaOf,
  hydrogenWavelengthNm,
  MO_K_EDGE,
  ringRadiusMm,
  visibility,
} from "../models/labs";
import {
  BACKGROUND,
  COUNTS,
  DAMPING,
  ENERGY,
  gratingAngle,
  TIMES,
  URANIUM_SERIES,
} from "../models/labs-abu";
import { boundState, POTENTIALS } from "../models/schroedinger";
import {
  area,
  arrow,
  dot,
  type Figure,
  frame,
  line,
  onFrame,
  type Point,
  polar,
  rect,
  sample,
  seconds,
  span,
  stroke,
  TAU,
  text,
  type Tone,
} from "./figure-kit";

/**
 * One drawing per model. It stands above the diagram of the lab and shows the
 * apparatus or the mechanism behind the curve. The tones acc, x and one belong
 * to the curves of the diagram, so the drawings use the other ones.
 */
type Scene = (x: number) => Figure;

/** The visible colour of a wavelength, for light that is drawn as light. */
export function lightColor(nm: number): string {
  const [r, g, b] =
    nm < 440
      ? [(440 - nm) / 60, 0, 1]
      : nm < 490
        ? [0, (nm - 440) / 50, 1]
        : nm < 510
          ? [0, 1, (510 - nm) / 20]
          : nm < 580
            ? [(nm - 510) / 70, 1, 0]
            : nm < 645
              ? [1, (645 - nm) / 65, 0]
              : [1, 0, 0];
  const edge = nm < 420 ? 0.5 + (nm - 380) / 80 : nm > 700 ? 0.6 : 1;
  const channel = (value: number) =>
    Math.round(255 * Math.min(1, Math.max(0, value)) * Math.max(0.35, edge));
  return `rgb(${channel(r)},${channel(g)},${channel(b)})`;
}
const isVisible = (nm: number) => nm >= 380 && nm <= 780;
const beam = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 3,
) =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" style="stroke:${color};stroke-width:${width}px;stroke-linecap:round"/>`;
const small = "tick";
/** Field lines pointing out of the page. */
const points = (
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  step: number,
) => {
  let out = "";
  for (let x = x0; x <= x1; x += step)
    for (let y = y0; y <= y1; y += step)
      out += circle(x, y, 5, "mute", "thin") + dot(x, y, 1.6, "mute");
  return out;
};
/** Field lines pointing into the page. */
const crosses = (
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  step: number,
) => {
  let out = "";
  for (let x = x0; x <= x1; x += step)
    for (let y = y0; y <= y1; y += step)
      out +=
        line(x - 4, y - 4, x + 4, y + 4, "mute", "thin") +
        line(x - 4, y + 4, x + 4, y - 4, "mute", "thin");
  return out;
};
const circle = (x: number, y: number, r: number, tone: Tone, extra = "") =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="ln q-${tone} ${extra}"/>`;
const arc = (
  cx: number,
  cy: number,
  r: number,
  from: number,
  to: number,
  tone: Tone,
  extra = "",
) =>
  stroke(
    sample(from, to, 48, (a) => a).map(([a]) => polar(cx, cy, r, a)),
    tone,
    extra,
  );
/** A vertical coil spring between two heights. */
const spring = (x: number, y0: number, y1: number, tone: Tone) => {
  const turns = 9,
    points: Point[] = [[x, y0]];
  for (let i = 0; i < turns * 2; i++)
    points.push([
      x + (i % 2 ? -11 : 11),
      y0 + 8 + ((y1 - y0 - 16) * (i + 0.5)) / (turns * 2),
    ]);
  points.push([x, y1]);
  return stroke(points, tone);
};
/** A horizontal bar with its label on the left and its value on the right. */
const bar = (
  y: number,
  share: number,
  label: string,
  value: string,
  tone: Tone,
) =>
  text(150, y + 14, label, "ink", "end", small) +
  rect(160, y, 220, 18, "mute", "soft") +
  rect(160, y, 220 * Math.min(1, Math.max(0, share)), 18, tone) +
  text(390, y + 14, value, "ink", "start", small);
/** Capacitor and coil connected to a loop. */
const circuit = (x: number, y: number, plate: number) =>
  line(x, y, x + 70, y, "ink") +
  line(x + 70, y, x + 70, y + 32, "ink") +
  arc(x + 70, y + 39, 7, 90, -90, "ink") +
  arc(x + 70, y + 53, 7, 90, -90, "ink") +
  arc(x + 70, y + 67, 7, 90, -90, "ink") +
  line(x + 70, y + 74, x + 70, y + 106, "ink") +
  line(x, y + 106, x + 70, y + 106, "ink") +
  line(x, y, x, y + 46, "ink") +
  line(x, y + 60, x, y + 106, "ink") +
  line(x - plate, y + 46, x + plate, y + 46, "v", "thick") +
  line(x - plate, y + 60, x + plate, y + 60, "v", "thick");
const wave = (
  x0: number,
  x1: number,
  y: number,
  amplitude: number,
  length: number,
  tone: Tone,
  phase = 0,
  extra = "",
) =>
  stroke(
    sample(x0, x1, 120, (x) => y - amplitude * Math.sin((TAU * (x - x0)) / length + phase)),
    tone,
    extra,
  );
const colored = (points: Point[], color: string, width = 3) =>
  `<path d="${points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")}" style="fill:none;stroke:${color};stroke-width:${width}px"/>`;

/** Light through a grating onto a screen: maxima of every possible order. */
function gratingScene(nm: number, d: number, title: string): Figure {
  const color = lightColor(nm);
  let rays = "";
  for (let k = 0; (k * nm) / d < 1 && k <= 4; k++) {
    const angle = gratingAngle(nm, k, d);
    const y = 200 * Math.tan((angle * Math.PI) / 180);
    for (const side of k ? [1, -1] : [1]) {
      if (y > 80) {
        const x = 130 + (80 / y) * 200;
        rays += beam(130, 100, x, 100 - side * 80, color, 1.6);
        if (side > 0) rays += text(x + 4, 13, `k = ${k}`, "ink", "middle", small);
        continue;
      }
      rays +=
        beam(130, 100, 330, 100 - side * y, color, k ? 2 : 3.4) +
        `<circle cx="332" cy="${(100 - side * y).toFixed(1)}" r="6" style="fill:${color}"/>` +
        (side > 0 ? text(346, 104 - y, `k = ${k}`, "ink", "start", small) : "");
    }
  }
  return {
    height: 200,
    label: `${title}. Licht mit ${fmt(nm)} nm, ${colorOf(nm)}. Maximum 1. Ordnung unter ${fmt(gratingAngle(nm, 1, d), 1)} Grad.`,
    body:
      rect(18, 88, 52, 24, "mute") +
      beam(70, 100, 126, 100, color, 3.4) +
      `<path d="M130 20V180" class="ln q-ink dash"/>` +
      line(332, 14, 332, 186, "mute", "thick") +
      rays +
      text(44, 130, "Laser", "ink", "middle", small) +
      text(130, 196, "Gitter", "ink", "middle", small) +
      text(346, 184, "Schirm", "ink", "start", small),
    legend: [],
  };
}
/** A source, distance rings and the share that reaches a small area. */
function sourceScene(r: number, max: number, unit: string, name: string): Figure {
  const x = 70 + (340 * r) / max;
  const rays = [-24, -16, -8, 0, 8, 16, 24]
    .map((a) => {
      // Every ray ends at the edge of the drawing, 62 units above or below.
      const slope = Math.tan((a * Math.PI) / 180);
      const reach = Math.min(390, Math.abs(62 / (slope || 1e-9)));
      return line(70, 70, 70 + reach, 70 - reach * slope, "e", "thin");
    })
    .join("");
  const hits = [-24, -16, -8, 0, 8, 16, 24].filter(
    (a) => Math.abs((x - 70) * Math.tan((a * Math.PI) / 180)) <= 22,
  ).length;
  return {
    height: 182,
    label: `Eine kleine Quelle strahlt nach allen Seiten. Im Abstand ${fmt(r)} m treffen ${hits} von 7 gezeichneten Strahlen dieselbe Fläche.`,
    body:
      rays +
      dot(70, 70, 13, "f") +
      rect(x - 4, 48, 8, 44, "v") +
      span(70, x, 152, "s") +
      text((70 + x) / 2, 174, `r = ${fmt(r)} m`, "s", "middle", small) +
      text(52, 74, name, "ink", "end", small) +
      text(Math.min(x, 430), 14, unit, "v", "middle", small),
    legend: [
      ["e", "Strahlung"],
      ["v", "Gleich große Empfangsfläche"],
      ["s", "Abstand"],
    ],
  };
}
/** Energy levels as horizontal lines. */
const level = (y: number, label: string, value: string, tone: Tone = "ink") =>
  line(150, y, 330, y, tone) +
  text(140, y + 5, label, tone, "end", small) +
  text(340, y + 5, value, tone, "start", small);
const nucleusDots = (cx: number, cy: number, A: number, Z: number, r: number) =>
  Array.from({ length: A }, (_, i) => {
    const radius = r * 0.95 * Math.sqrt(i + 0.5),
      angle = i * 2.399963;
    // Spread the protons evenly over the spiral.
    const proton = Math.floor(((i + 1) * Z) / A) > Math.floor((i * Z) / A);
    return dot(
      cx + radius * Math.cos(angle),
      cy + radius * Math.sin(angle),
      r * 0.86,
      proton ? "f" : "v",
    );
  }).join("");

export const SCENES: Record<string, Scene> = {
  "ef-beschleunigen": (U) => {
    const v = Math.sqrt(U / 500);
    const lane = (y: number, sign: string, share: number, tone: Tone) =>
      dot(112, y, 13, tone, "soft-strong") +
      text(112, y + 5, sign, "ink") +
      arrow(130, y, 130 + 190 * share, y, "v");
    return {
      height: 176,
      label: `Plattenkondensator mit ${fmt(U)} V. Das Elektron wird zur positiven, das Proton zur negativen Platte beschleunigt. Beide erhalten ${fmt(U)} eV, das Elektron wird 43-mal so schnell.`,
      body:
        rect(84, 22, 8, 56, "t") +
        rect(372, 22, 8, 56, "f") +
        rect(84, 100, 8, 56, "f") +
        rect(372, 100, 8, 56, "t") +
        text(70, 56, "−", "t", "middle", "strong") +
        text(394, 56, "+", "f", "middle", "strong") +
        text(70, 134, "+", "f", "middle", "strong") +
        text(394, 134, "−", "t", "middle", "strong") +
        lane(50, "e⁻", v, "mute") +
        lane(128, "p⁺", v / 43, "mute") +
        text(240, 94, `Energiegewinn für beide: ${fmt(U)} eV`, "ink", "middle", small),
      legend: [
        ["v", "Endgeschwindigkeit"],
        ["f", "Positive Platte"],
        ["t", "Negative Platte"],
      ],
    };
  },
  "ef-lorentz": (B) => {
    const r = electronRadius(2e6, B * 1e-3) * 1000;
    const R = Math.min(84, (84 * r) / 5.7);
    const cx = 240,
      cy = 98;
    const visible = r <= 5.7;
    return {
      height: 198,
      label: `Magnetfeld senkrecht in die Zeichenebene. Das Elektron läuft auf einer Kreisbahn mit ${fmt(r)} mm Radius. Die Kraft zeigt zum Mittelpunkt.`,
      body:
        crosses(60, 14, 430, 190, 44) +
        (visible
          ? circle(cx, cy, R, "s") + dot(cx, cy, 3, "ink")
          : arc(240, 198 + 120, 220, 125, 55, "s")) +
        (visible
          ? arrow(cx, cy - R, cx + 62, cy - R, "v") +
            arrow(cx, cy - R, cx, cy - R + Math.min(R - 4, 40), "f", "over") +
            dot(cx, cy - R, 7, "e")
          : arrow(240, 98, 310, 98, "v") +
            arrow(240, 98, 240, 140, "f", "over") +
            dot(240, 98, 7, "e")) +
        text(cx + (visible ? R : 60) + 12, cy + 5, `r = ${fmt(r)} mm`, "s", "start"),
      legend: [
        ["mute", "Magnetfeld in die Ebene hinein"],
        ["e", "Elektron"],
        ["v", "Geschwindigkeit"],
        ["f", "Lorentzkraft"],
        ["s", "Bahn"],
      ],
    };
  },
  "ef-filter": (U) => {
    const v0 = U / 100;
    const track = (v: number, tone: Tone, name: string, side: number) => {
      const bend = Math.max(-62, Math.min(62, 34 * ((v - v0) / v0) * 2));
      const end = 96 - bend;
      return (
        stroke(
          sample(0, 1, 30, (t) => 96 - bend * t * t).map(([t, y]) => [
            90 + 270 * t,
            y,
          ]),
          tone,
        ) +
        text(372, (side > 0 ? Math.min(end, 78) : side < 0 ? Math.max(end, 114) : 96) + 5, name, tone, "start", small)
      );
    };
    const slow = Math.max(0.5, v0 - 1),
      fast = v0 + 1;
    return {
      height: 196,
      label: `Gekreuzte Felder zwischen zwei Platten. Nur Teilchen mit ${fmt(v0)} mal zehn hoch sechs Meter pro Sekunde fliegen gerade durch die Blende.`,
      body:
        crosses(110, 44, 340, 150, 46) +
        rect(90, 14, 270, 9, "f") +
        rect(90, 170, 270, 9, "v") +
        arrow(62, 60, 62, 134, "a") +
        text(46, 74, "E", "a") +
        line(30, 96, 90, 96, "mute", "dash") +
        track(fast, "e", `${fmt(fast)} zu schnell`, 1) +
        track(slow, "t", `${fmt(slow)} zu langsam`, -1) +
        track(v0, "ok", `${fmt(v0)} passt`, 0),
      legend: [
        ["f", "Positive Platte"],
        ["v", "Negative Platte"],
        ["a", "Elektrisches Feld"],
        ["mute", "Magnetfeld in die Ebene hinein"],
        ["ok", "Bahnen mit v in 10⁶ m/s (positive Teilchen)"],
      ],
    };
  },
  "ef-massenspektrometer": (u) => {
    const radius = (m: number) => Math.sqrt(m) * 1.61;
    const scale = 11.6;
    const half = (m: number, tone: Tone, extra = "") => {
      const R = radius(m) * scale;
      return arc(110 + R, 150, R, 180, 0, tone, extra) + dot(110 + 2 * R, 150, 6, tone);
    };
    return {
      height: 196,
      label: `Ein Ion mit ${fmt(u)} u läuft auf einem Halbkreis mit ${fmt(radius(u))} cm Radius und trifft ${fmt(2 * radius(u))} cm vom Spalt entfernt auf den Detektor.`,
      body:
        points(120, 20, 440, 130, 46) +
        line(60, 150, 450, 150, "ink", "thick") +
        arrow(110, 188, 110, 158, "v") +
        text(98, 184, "500 eV", "ink", "end", small) +
        half(1, "mute", "dash") +
        half(u, "s") +
        text(110 + 2 * radius(u) * scale, 172, `${fmt(u)} u`, "s"),
      legend: [
        ["s", "Gewähltes Ion"],
        ["mute", "Ion mit 1 u zum Vergleich; Punkte: Magnetfeld aus der Ebene heraus"],
        ["v", "Flugrichtung"],
      ],
    };
  },
  "ef-bucherer": (v) => {
    const classical = v,
      relativistic = v * gammaOf(v);
    return {
      height: 132,
      label: `Bei ${fmt(v)} c ist der relativistische Impuls ${fmt(gammaOf(v))}-mal so groß wie der klassisch berechnete.`,
      body:
        bar(12, v, "Geschwindigkeit", `${fmt(v)} c`, "v") +
        line(380, 6, 380, 36, "bad") +
        bar(50, classical / 3.1, "p klassisch", `${fmt(classical)} m₀c`, "mute") +
        bar(88, relativistic / 3.1, "p relativistisch", `${fmt(relativistic)} m₀c`, "f"),
      legend: [
        ["v", "Geschwindigkeit"],
        ["bad", "Grenze: Lichtgeschwindigkeit"],
        ["mute", "Klassisch: p = m₀v"],
        ["f", "Relativistisch: p = γm₀v"],
      ],
    };
  },
  "ef-beschleuniger": (p) => {
    const magnets = Array.from({ length: 8 }, (_, i) => {
      const a = 22.5 + i * 45;
      const [x, y] = polar(170, 100, 78, a);
      return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(90 - a).toFixed(1)})">${rect(-16, -9, 32, 18, "f", p > 6 ? "" : p > 3 ? "hatch" : "soft-strong")}</g>`;
    }).join("");
    return {
      height: 204,
      label: `Ringbeschleuniger mit 100 m Radius. Acht Magnete halten Elektronen mit ${fmt(p)} GeV/c auf der Bahn, die Flussdichte beträgt ${fmt(p / 29.98, 3)} T.`,
      body:
        circle(170, 100, 78, "s") +
        magnets +
        rect(160, 12, 20, 20, "e") +
        `<g class="spin" style="transform-origin:170px 100px;--turn:${seconds(3)}">${dot(248, 100, 7, "v", "ring")}</g>` +
        line(170, 100, 225, 155, "mute", "dash thin") +
        text(176, 104, "r = 100 m", "ink", "start", small) +
        text(300, 62, `p = ${fmt(p)} GeV/c`, "v", "start") +
        text(300, 92, `B = ${fmt(p / 29.98, 3)} T`, "f", "start") +
        text(300, 122, "Radius bleibt gleich", "ink", "start", small),
      legend: [
        ["f", "Ablenkmagnete, kräftiger bei großem B"],
        ["e", "Beschleunigungsstrecke"],
        ["v", "Elektronen"],
        ["s", "Ringbahn"],
      ],
      motion: "Ein Umlauf in starker Zeitlupe: In Wirklichkeit dauert er etwa 2 µs.",
    };
  },
  "ef-ladung": (n) => ({
    height: 190,
    label: `Ein Öltröpfchen mit ${fmt(n)} Elementarladungen schwebt zwischen geladenen Platten. Elektrische Kraft und Gewichtskraft sind gleich groß.`,
    body:
      rect(70, 14, 300, 9, "f") +
      rect(70, 167, 300, 9, "v") +
      text(390, 24, "+", "f", "start", "strong") +
      text(390, 178, "−", "v", "start", "strong") +
      dot(220, 95, 26, "e", "soft-strong") +
      circle(220, 95, 26, "e") +
      Array.from({ length: n }, (_, i) => {
        const [x, y] = n === 1 ? [220, 95] : polar(220, 95, 13, (360 * i) / n);
        return dot(x, y, 4.6, "v");
      }).join("") +
      arrow(160, 95, 160, 40, "a") +
      arrow(160, 95, 160, 150, "t") +
      text(148, 60, "qE", "a", "end") +
      text(148, 138, "mg", "t", "end") +
      text(262, 100, `q = ${fmt(n)} · e`, "ink", "start"),
    legend: [
      ["e", "Öltröpfchen"],
      ["v", "Überschüssige Elektronen, negative Platte"],
      ["f", "Positive Platte"],
      ["a", "Elektrische Kraft"],
      ["t", "Gewichtskraft"],
    ],
  }),
  "ef-forschung": (E) => {
    const lambda = 1.239841984 / E;
    return {
      height: 150,
      label: `Vergleich eines Protons mit 1,7 fm Durchmesser und der Wellenlänge ${fmt(lambda, 3)} fm.`,
      body:
        dot(250, 72, 62, "f", "soft-strong") +
        circle(250, 72, 62, "f") +
        dot(232, 52, 9, "v") +
        dot(272, 60, 9, "v") +
        dot(250, 96, 9, "t") +
        wave(20, 460, 72, 16, (lambda * 124) / 1.7, "e", 0, "thin") +
        text(250, 148, "Proton: rund 1,7 fm", "ink", "middle", small),
      legend: [
        ["e", "Wellenlänge der Elektronen im selben Maßstab"],
        ["f", "Proton"],
        ["v", "Up-Quarks"],
        ["t", "Down-Quark"],
      ],
    };
  },
  "ew-schwingkreis": (C) => ({
    height: 148,
    label: `Schwingkreis aus Spule und Kondensator mit ${fmt(C)} Mikrofarad. Größere Platten stehen für eine größere Kapazität.`,
    body:
      circuit(190, 20, 14 + 6 * C) +
      text(190 - 22 - 6 * C, 78, `C = ${fmt(C)} µF`, "v", "end", small) +
      text(278, 78, "L = 0,10 H", "ink", "start", small),
    legend: [["v", "Kondensatorplatten"]],
  }),
  "ew-energie": (degrees) => {
    const el = Math.cos((degrees * Math.PI) / 180) ** 2,
      u = Math.cos((degrees * Math.PI) / 180),
      i = -Math.sin((degrees * Math.PI) / 180);
    const strength = (share: number) => Math.round(share * 4);
    return {
      height: 152,
      label: `Schwingkreis beim Phasenwinkel ${fmt(degrees)} Grad. ${fmt(el * 100, 0)} Prozent der Energie stecken im elektrischen, der Rest im magnetischen Feld.`,
      body:
        circuit(90, 24, 30) +
        Array.from({ length: strength(el) }, (_, k) =>
          u >= 0
            ? arrow(69 + k * 14, 72, 69 + k * 14, 83, "v", "thin")
            : arrow(69 + k * 14, 83, 69 + k * 14, 72, "v", "thin"),
        ).join("") +
        Array.from({ length: strength(1 - el) }, (_, k) =>
          arc(150, 77, 22 + 5 * k, 60, -60, "f", "thin"),
        ).join("") +
        (Math.abs(i) > 0.1
          ? arrow(125 - 22 * i, 14, 125 + 22 * i, 14, "e")
          : text(125, 14, "I = 0", "e", "middle", small)) +
        `<g transform="translate(134 22) scale(.76 1)">${bar(14, el, "elektrisch", `${fmt(10 * el, 1)} mJ`, "v")}${bar(52, 1 - el, "magnetisch", `${fmt(10 * (1 - el), 1)} mJ`, "f")}</g>`,
      legend: [
        ["v", "Elektrisches Feld im Kondensator"],
        ["f", "Magnetfeld der Spule"],
        ["e", "Strom"],
      ],
    };
  },
  "ew-daempfung": (mode) => {
    const decay = [0, 0.15, 0.8][mode];
    return {
      height: 132,
      label: `Amplitude nach 0 bis 5 Perioden: ${[0, 1, 2, 3, 4, 5].map((k) => fmt(100 * Math.exp(-decay * k), 0)).join(", ")} Prozent.`,
      body: [0, 1, 2, 3, 4, 5]
        .map((k) => {
          const share = Math.exp(-decay * k),
            x = 64 + k * 66;
          return (
            rect(x, 14, 36, 86, "mute", "soft") +
            rect(x, 100 - 86 * share, 36, 86 * share, "e") +
            text(x + 18, 118, `${k} T`, "ink", "middle", small)
          );
        })
        .join(""),
      legend: [
        ["e", "Amplitude nach jeder Periode"],
        ["mute", "Startwert"],
      ],
    };
  },
  "ew-rueckkopplung": (mode) => {
    const tone: Tone = (["bad", "mute", "ok"] as const)[mode];
    return {
      height: 160,
      label: `Schwingkreis, Verstärker und Rückkopplungsspule im Kreis. ${["Die zurückgeführte Spannung wirkt der Schwingung entgegen.", "Es wird keine Energie zurückgeführt.", "Die zurückgeführte Energie gleicht die Verluste aus."][mode]}`,
      body:
        rect(40, 22, 120, 46, "v", "soft-strong") +
        text(100, 50, "Schwingkreis", "ink", "middle", small) +
        arrow(164, 45, 296, 45, "ink") +
        text(230, 36, "steuert", "ink", "middle", small) +
        `<path d="M300 16L400 45L300 74Z" class="fl q-e soft-strong"/>` +
        text(336, 50, "Verstärker", "ink", "middle", small) +
        line(404, 45, 440, 45, "ink") +
        line(440, 45, 440, 128, tone) +
        (mode === 1
          ? line(440, 128, 300, 128, "mute", "dash") +
            text(170, 133, "keine Rückkopplung", "mute", "middle", small)
          : arrow(440, 128, 100, 128, tone) +
            line(100, 128, 100, 72, tone) +
            text(
              270,
              118,
              mode === 2 ? "in Phase: Energie kommt an" : "Gegenphase: bremst",
              tone,
              "middle",
              small,
            )),
      legend: [
        ["v", "Bestimmt die Frequenz"],
        ["e", "Liefert die Energie"],
        ["ok", "Rückkopplung unterstützt"],
        ["bad", "Rückkopplung dämpft"],
      ],
    };
  },
  "ew-gekoppelt": (f) => {
    const det = 4 * (f / 100 - 100 / f),
      u = 1 / Math.sqrt(1 + det * det);
    const loops = Array.from({ length: 5 }, (_, i) =>
      arc(98, 40 + i * 18, 10, 90, -90, "ink"),
    ).join("");
    return {
      height: 152,
      label: `Zwei Spulen ohne Verbindung. Bei ${fmt(f)} Kilohertz leuchtet die Lampe im Resonatorkreis mit ${fmt(100 * u * u, 0)} Prozent der größten Leistung.`,
      body:
        loops +
        `<g transform="translate(330 0) scale(-1 1)">${loops}</g>` +
        line(98, 22, 40, 22, "ink") +
        line(98, 122, 40, 122, "ink") +
        circle(40, 72, 20, "v") +
        line(40, 22, 40, 52, "ink") +
        line(40, 92, 40, 122, "ink") +
        text(40, 77, "~", "v", "middle", "strong") +
        Array.from({ length: 4 }, (_, i) =>
          line(116 + i * 2, 38 + i * 23, 214 - i * 2, 38 + i * 23, "f", "thin dash"),
        ).join("") +
        line(232, 22, 350, 22, "ink") +
        line(232, 122, 350, 122, "ink") +
        line(350, 22, 350, 48, "ink") +
        line(350, 96, 350, 122, "ink") +
        `<circle cx="350" cy="72" r="${(24 + 22 * u).toFixed(1)}" class="fl q-e" style="fill-opacity:${(0.35 * u * u).toFixed(2)}"/>` +
        `<circle cx="350" cy="72" r="23" class="fl q-e" style="fill-opacity:${(0.12 + 0.88 * u * u).toFixed(2)}"/>` +
        circle(350, 72, 23, "ink") +
        text(404, 66, `${fmt(100 * u * u, 0)} %`, "ink", "start") +
        text(404, 86, "Leistung", "ink", "start", small),
      legend: [
        ["v", "Erreger mit einstellbarer Frequenz"],
        ["f", "Gemeinsames Magnetfeld"],
        ["e", "Lampe im Resonatorkreis"],
      ],
    };
  },
  "ew-dipol": (position) => {
    const x0 = 70,
      length = 340,
      at = x0 + (length * position) / 100;
    const current = sample(0, 1, 60, (u) => 88 - 58 * Math.sin(Math.PI * u)).map(
      ([u, y]): Point => [x0 + length * u, y],
    );
    const voltage = sample(0, 1, 60, (u) => 88 - 58 * Math.cos(Math.PI * u)).map(
      ([u, y]): Point => [x0 + length * u, y],
    );
    return {
      height: 176,
      label: `Stabdipol mit der Verteilung von Strom und Spannung. Gewählter Ort bei ${fmt(position)} Prozent der Länge.`,
      body:
        area([[x0, 88], ...current, [x0 + length, 88]], "e") +
        stroke(current, "e") +
        stroke(voltage, "v", "dash") +
        rect(x0, 83, length, 10, "ink") +
        line(at, 18, at, 160, "mute", "dash thin") +
        dot(at, 88 - 58 * Math.sin((Math.PI * position) / 100), 5, "e") +
        dot(at, 88 - 58 * Math.cos((Math.PI * position) / 100), 5, "v") +
        text(x0, 172, "Ende", "ink", "middle", small) +
        text(240, 172, "Mitte", "ink", "middle", small) +
        text(x0 + length, 172, "Ende", "ink", "middle", small),
      legend: [
        ["e", "Stromamplitude"],
        ["v", "Spannungsamplitude"],
        ["ink", "Metallstab mit der Länge λ/2"],
      ],
    };
  },
  "ew-abstrahlung": (f) => {
    const length = 299.792458 / (2 * f);
    const px = 44 * length;
    const lobe = sample(0, 360, 120, (a) => a).map(([a]): Point => {
      const s = Math.sin((a * Math.PI) / 180) ** 2;
      const [x, y] = polar(330, 100, 92 * s, 90 - a);
      return [x, y];
    });
    return {
      height: 204,
      label: `Links ein Dipol für ${fmt(f)} Megahertz mit ${fmt(length)} Metern Länge. Rechts die Richtcharakteristik: am stärksten senkrecht zur Achse, null in Achsenrichtung.`,
      body:
        rect(95, 100 - px / 2, 9, px, "ink") +
        line(128, 100 - px / 2, 128, 100 + px / 2, "s") +
        line(122, 100 - px / 2, 134, 100 - px / 2, "s") +
        line(122, 100 + px / 2, 134, 100 + px / 2, "s") +
        text(140, 105, `${fmt(length)} m`, "s", "start") +
        area(lobe, "e", "soft-strong") +
        stroke(lobe, "e") +
        line(330, 18, 330, 182, "ink", "thick") +
        text(330, 200, "keine Abstrahlung", "ink", "middle", small) +
        text(420, 56, "maximal", "e", "middle", small),
      legend: [
        ["s", "Optimale Länge λ/2"],
        ["e", "Abgestrahlte Intensität je Richtung"],
        ["ink", "Dipol von der Seite"],
      ],
    };
  },
  "ew-dipol-interferenz": (ds) => {
    const shift = (ds / 4) * 110;
    const first = sample(60, 420, 160, (x) => 34 - 18 * Math.sin((TAU * (x - 60)) / 110));
    const second = sample(60, 420, 160, (x) => 88 - 18 * Math.sin((TAU * (x - 60 - shift)) / 110));
    const sum = sample(
      60,
      420,
      160,
      (x) =>
        156 -
        18 *
          (Math.sin((TAU * (x - 60)) / 110) +
            Math.sin((TAU * (x - 60 - shift)) / 110)),
    );
    return {
      height: 204,
      label: `Zwei Wellen mit ${fmt(ds)} cm Gangunterschied und ihre Überlagerung darunter.`,
      body:
        dot(40, 34, 8, "v") +
        dot(40, 88, 8, "t") +
        stroke(first, "v") +
        stroke(second, "t") +
        line(60, 156, 420, 156, "mute", "dash thin") +
        stroke(sum, "e", "thick") +
        text(34, 161, "Summe", "e", "middle", small) +
        text(440, 62, `Δs = ${fmt(ds / 4)} λ`, "ink", "middle", small),
      legend: [
        ["v", "Welle von Dipol 1"],
        ["t", "Welle von Dipol 2"],
        ["e", "Überlagerung am Empfänger"],
      ],
    };
  },
  "ew-lichtwelle": (degrees) => {
    const rest = Math.cos((degrees * Math.PI) / 180);
    const filter = (x: number, angle: number) =>
      dot(x, 84, 46, "mute", "soft") +
      circle(x, 84, 46, "ink") +
      [-24, -12, 0, 12, 24]
        .map((o) => {
          const a = ((90 - angle) * Math.PI) / 180,
            h = Math.sqrt(44 * 44 - o * o);
          const nx = Math.sin(a) * o,
            ny = Math.cos(a) * o;
          return line(
            x + nx - Math.cos(a) * h,
            84 + ny + Math.sin(a) * h,
            x + nx + Math.cos(a) * h,
            84 + ny - Math.sin(a) * h,
            "mute",
            "thin",
          );
        })
        .join("");
    const swing = (x: number, angle: number, size: number) => {
      const a = ((90 - angle) * Math.PI) / 180;
      return size > 3
        ? arrow(x, 84, x + Math.cos(a) * size, 84 - Math.sin(a) * size, "e") +
            arrow(x, 84, x - Math.cos(a) * size, 84 + Math.sin(a) * size, "e")
        : text(x, 90, "dunkel", "ink", "middle", small);
    };
    return {
      height: 176,
      label: `Licht durch zwei Polarisationsfilter. Der zweite ist um ${fmt(degrees)} Grad gedreht und lässt ${fmt(100 * rest * rest, 0)} Prozent der Intensität durch.`,
      body:
        filter(90, 0) +
        swing(180, 0, 38) +
        filter(280, degrees) +
        swing(400, degrees, 38 * rest) +
        text(90, 152, "1. Filter", "ink", "middle", small) +
        text(280, 152, `2. Filter, ${fmt(degrees)}°`, "ink", "middle", small) +
        text(400, 152, `${fmt(100 * rest * rest, 0)} %`, "ink", "middle", small),
      legend: [
        ["e", "Schwingungsrichtung des elektrischen Feldes"],
        ["mute", "Durchlassrichtung der Filter"],
      ],
    };
  },
  "ew-strahlung": (r) => sourceScene(r, 4, "Person", "1 W"),
  "ew-gitter": (nm) => gratingScene(nm, 2000, "Gitter mit 500 Linien pro Millimeter"),
  "ew-spektren": (degrees) => {
    const nmAt = (a: number) => (1e6 / 600) * Math.sin((a * Math.PI) / 180);
    const x = (a: number) => 40 + ((a - 5) / 25) * 400;
    const strip = Array.from({ length: 100 }, (_, i) => {
      const a = 5 + (25 * (i + 0.5)) / 100,
        nm = nmAt(a);
      return isVisible(nm)
        ? `<rect x="${(x(a) - 2.1).toFixed(1)}" y="26" width="4.4" height="52" style="fill:${lightColor(nm)}"/>`
        : "";
    }).join("");
    const nm = nmAt(degrees);
    return {
      height: 124,
      label: `Spektrum 1. Ordnung über dem Beugungswinkel. Bei ${fmt(degrees)} Grad liegt ${fmt(nm, 0)} Nanometer, ${colorOf(nm)}.`,
      body:
        rect(40, 26, 400, 52, "ink", "soft") +
        strip +
        line(x(degrees), 24, x(degrees), 88, "ink", "thick") +
        text(x(degrees), 108, `${fmt(nm, 0)} nm`, "ink") +
        text(40, 18, "UV", "ink", "start", small) +
        text(440, 18, "Infrarot", "ink", "end", small),
      legend: [["ink", "Gewählter Winkel"]],
    };
  },
  "ew-anwendung": (x) => {
    const y = 100 - x * 10.5;
    return {
      height: 196,
      label: `Laserlicht trifft senkrecht auf eine Scheibe. Das Maximum 1. Ordnung liegt auf dem Schirm in 10 cm Abstand ${fmt(x)} cm neben der Mitte.`,
      body:
        line(60, 22, 60, 178, "t", "thick") +
        Array.from({ length: 15 }, (_, i) => line(60, 28 + i * 10, 68, 28 + i * 10, "t", "thin")).join("") +
        line(300, 8, 300, 192, "ink", "thick") +
        beam(440, 100, 64, 100, lightColor(650), 3) +
        beam(64, 100, 300, y, lightColor(650), 2) +
        beam(64, 100, 300, 200 - y, lightColor(650), 2) +
        line(316, 100, 316, y, "s") +
        text(326, (100 + y) / 2 + 5, `x = ${fmt(x)} cm`, "s", "start") +
        span(64, 300, 186, "mute") +
        text(180, 178, "L = 10 cm", "ink", "middle", small) +
        rect(440, 88, 34, 24, "mute"),
      legend: [
        ["t", "Scheibe mit parallelen Spuren"],
        ["ink", "Schirm mit Loch für den Laserstrahl"],
        ["s", "Gemessener Abstand"],
      ],
    };
  },
  "qa-doppelspalt": (count) => {
    const dots = doubleSlitEvents(count)
      .map(([y, h]) => dot(62 + ((y + 3) / 6) * 394, 16 + h * 104, 2.3, "e"))
      .join("");
    return {
      height: 148,
      label: `Schirm mit ${fmt(count)} einzelnen Auftreffpunkten. ${count >= 200 ? "Helle und dunkle Streifen sind zu erkennen." : "Die Punkte wirken noch zufällig verteilt."}`,
      body:
        rect(56, 10, 406, 116, "ink", "soft") +
        dots +
        text(259, 144, `${fmt(count)} Elektronen, jedes hinterlässt einen Punkt`, "ink", "middle", small),
      legend: [["e", "Nachweis eines einzelnen Elektrons"]],
    };
  },
  "qa-welcher-weg": (p) => {
    const V = visibility(p);
    const stripes = Array.from({ length: 80 }, (_, i) => {
      const y = -2 + (4 * (i + 0.5)) / 80;
      const value = (1 + V * Math.cos(Math.PI * y)) / 2;
      return `<rect x="${(62 + i * 4.925).toFixed(1)}" y="84" width="5.2" height="46" class="fl q-e" style="fill-opacity:${value.toFixed(2)}"/>`;
    }).join("");
    return {
      height: 152,
      label: `Doppelspalt mit Wegmarkierung. Bei ${fmt(p)} Prozent Unterscheidbarkeit haben die Streifen den Kontrast ${fmt(V)}.`,
      body:
        rect(62, 34, 130, 9, "ink") +
        rect(216, 34, 86, 9, "ink") +
        rect(326, 34, 130, 9, "ink") +
        dot(204, 22, 9, "f", p ? "" : "soft") +
        dot(314, 22, 9, "v", p ? "" : "soft") +
        text(394, 26, p === 0 ? "keine Markierung" : `Markierung ${fmt(p)} %`, "ink", "middle", small) +
        line(204, 46, 250, 80, "mute", "dash thin") +
        line(314, 46, 268, 80, "mute", "dash thin") +
        rect(60, 82, 398, 50, "ink", "soft") +
        stripes +
        text(259, 149, `Kontrast V = ${fmt(V)}`, "ink", "middle", small),
      legend: [
        ["f", "Markierung an Spalt 1"],
        ["v", "Markierung an Spalt 2"],
        ["e", "Helligkeit auf dem Schirm"],
      ],
    };
  },
  "qa-elektronenbeugung": (U) => {
    const inner = ringRadiusMm(U),
      outer = ringRadiusMm(U, 0.123);
    const k = 1.95;
    return {
      height: 196,
      label: `Leuchtschirm mit zwei Beugungsringen. Innerer Ring ${fmt(inner, 1)} mm, äußerer Ring ${fmt(outer, 1)} mm bei ${fmt(U)} Volt.`,
      body:
        dot(170, 98, 92, "ink", "soft") +
        circle(170, 98, 92, "mute") +
        dot(170, 98, 6, "ok") +
        circle(170, 98, inner * k, "ok", "thick") +
        circle(170, 98, outer * k, "ok") +
        line(170, 98, 170 + inner * k, 98, "s") +
        text(290, 74, `innen: ${fmt(inner, 1)} mm`, "s", "start") +
        text(290, 100, `außen: ${fmt(outer, 1)} mm`, "ok", "start") +
        text(290, 128, `U = ${fmt(U)} V`, "ink", "start", small),
      legend: [
        ["ok", "Leuchtende Ringe (d = 0,213 nm und 0,123 nm)"],
        ["s", "Radius des inneren Rings"],
      ],
    };
  },
  "qa-fotoeffekt": (f) => {
    const energy = 0.4135667696 * f,
      kin = Math.max(0, energy - 2),
      nm = 2997.92458 / f;
    const color = isVisible(nm) ? lightColor(nm) : "";
    const photon = sample(30, 150, 80, (x) => 52 - 11 * Math.sin((TAU * (x - 30) * f) / 260)).map(
      ([x, y]): Point => [x, y + (x - 30) * 0.28],
    );
    return {
      height: 172,
      label: `Photon mit ${fmt(energy)} eV trifft auf Metall mit 2,0 eV Austrittsarbeit. ${kin > 0 ? `Ein Elektron verlässt das Metall mit höchstens ${fmt(kin)} eV.` : "Es wird kein Elektron ausgelöst."}`,
      body:
        rect(40, 92, 190, 34, "mute") +
        text(135, 114, "Metall, W = 2,0 eV", "ink", "middle", small) +
        (color ? colored(photon, color) : stroke(photon, "t")) +
        (kin > 0
          ? arrow(162, 84, 162 + 26 * kin + 14, 84 - 18 * kin - 6, "v") + dot(162, 86, 7, "v")
          : text(190, 74, "kein Elektron", "bad", "start", small)) +
        line(320, 148, 440, 148, "ink") +
        rect(332, 148 - 24 * energy, 36, 24 * energy, "e") +
        rect(392, 100, 36, 48, "mute") +
        rect(392, 148 - 24 * (2 + kin), 36, 24 * kin, "v") +
        text(350, 166, "hf", "ink", "middle", small) +
        text(410, 166, "W + Rest", "ink", "middle", small),
      legend: [
        ["e", "Energie des Photons"],
        ["mute", "Metall und Austrittsarbeit"],
        ["v", "Elektron und seine kinetische Energie"],
        ["t", "Ultraviolettes oder infrarotes Photon"],
      ],
    };
  },
  "qa-compton": (phi) => {
    const before = 10,
      after = 10 + comptonShiftPm(phi),
      a = (phi * Math.PI) / 180;
    const px = 1 / before - Math.cos(a) / after,
      py = Math.sin(a) / after;
    const recoil = Math.atan2(py, px),
      size = Math.hypot(px, py) / 0.2;
    const packet = (angle: number, length: number, start: number) =>
      sample(0, 92, 90, (s) => 9 * Math.sin((TAU * s) / length)).map(
        ([s, h]): Point => [
          230 + (start + s) * Math.cos(angle) - h * Math.sin(angle),
          100 - (start + s) * Math.sin(angle) - h * Math.cos(angle),
        ],
      );
    // Near 180° the scattered photon would cover the incoming one.
    const aside = phi > 150 ? ' transform="translate(0 26)"' : "";
    const [tx, ty] = polar(230, 100, 46, phi / 2);
    return {
      height: 204,
      label: `Photon mit 10 pm trifft ein Elektron und wird um ${fmt(phi)} Grad gestreut. Danach hat es ${fmt(after)} pm.`,
      body:
        stroke(packet(Math.PI, 15, 22), "e") +
        text(60, 78, "λ = 10 pm", "e", "middle", small) +
        `<g${aside}>${stroke(packet(a, 15 * (after / before) ** 1.6, 22), "f")}</g>` +
        (phi > 0 ? arc(230, 100, 30, 0, phi, "mute", "thin") + text(tx, ty + 4, `${fmt(phi)}°`, "ink", "middle", small) : "") +
        (size > 0.05
          ? arrow(230, 100, 230 + 110 * size * Math.cos(recoil), 100 + 110 * size * Math.sin(recoil), "v")
          : "") +
        dot(230, 100, 8, "v") +
        text(440, 190, `λ′ = ${fmt(after)} pm`, "f", "end", small),
      legend: [
        ["e", "Photon vorher"],
        ["f", "Gestreutes Photon (Längenänderung überhöht)"],
        ["v", "Elektron mit Rückstoßimpuls"],
      ],
    };
  },
  "qa-atomanregung": (E) => {
    const hit = E >= 4.9,
      y = (e: number) => 150 - 17 * e;
    return {
      height: 178,
      label: `Quecksilberatom mit einem Niveau bei 4,9 eV. Das Elektron mit ${fmt(E)} eV ${hit ? `regt es an und behält ${fmt(E - 4.9)} eV` : "reicht nicht für die Anregung"}.`,
      body:
        rect(60, y(E), 34, 150 - y(E), "v") +
        text(77, 168, "vorher", "ink", "middle", small) +
        line(160, y(0), 300, y(0), "ink", "thick") +
        line(160, y(4.9), 300, y(4.9), hit ? "f" : "mute", "thick") +
        text(230, y(0) + 18, "Grundzustand", "ink", "middle", small) +
        text(300, y(4.9) - 8, "4,9 eV", hit ? "f" : "ink", "end", small) +
        dot(hit ? 230 : 190, (hit ? y(4.9) : y(0)) - 1, 8, "f") +
        (hit ? arrow(190, y(0) - 4, 190, y(4.9) + 4, "f") : "") +
        rect(372, y(hit ? E - 4.9 : E), 34, 150 - y(hit ? E - 4.9 : E), "v") +
        text(389, 168, "nachher", "ink", "middle", small) +
        arrow(104, 108, 148, 108, "mute") +
        arrow(314, 108, 358, 108, "mute"),
      legend: [
        ["v", "Kinetische Energie des stoßenden Elektrons"],
        ["f", "Elektron im Atom"],
      ],
    };
  },
  "qa-wasserstoff": (n) => {
    const y = (k: number) => 22 + (150 * 4 * 0.98) / (k * k) ;
    const nm = hydrogenWavelengthNm(2, n);
    const color = isVisible(nm) ? lightColor(nm) : "";
    return {
      height: 196,
      label: `Energieniveaus des Wasserstoffatoms. Übergang von n = ${n} nach n = 2 mit ${fmt(nm, 0)} Nanometern, ${colorOf(nm)}.`,
      body:
        [2, 3, 4, 5, 6, 7, 8]
          .map(
            (k) =>
              line(120, y(k), 320, y(k), k === n || k === 2 ? "ink" : "mute", k === n || k === 2 ? "" : "thin") +
              (k < 6 ? text(k === 4 ? 78 : 112, y(k) + 4, `n = ${k}`, "ink", "end", small) : "") +
              (k === n && k > 5 ? text(328, y(k) + 4, `n = ${k}`, "ink", "start") : ""),
          )
          .join("") +
        text(112, 190, "n = 1 bei −13,6 eV (außerhalb)", "ink", "start", small) +
        (color
          ? beam(220, y(n) + 2, 220, y(2) - 12, color, 4) +
            `<path d="M220 ${(y(2) - 2).toFixed(1)}l-7 -13h14z" style="fill:${color}"/>` +
            colored(sample(236, 420, 120, (x) => 110 - 9 * Math.sin(((x - 236) * TAU * 25) / nm)), color)
          : arrow(220, y(n) + 2, 220, y(2) - 2, "t") +
            wave(236, 420, 110, 9, nm / 25, "t")) +
        text(330, 136, `${fmt(nm, 0)} nm`, "ink", "middle"),
      legend: [
        ["ink", "Beteiligte Niveaus"],
        ["t", "Ultraviolette Strahlung"],
      ],
    };
  },
  "qa-potenzialtopf": (n) => {
    const y = (k: number) => 186 - (164 * k * k) / 16;
    return {
      height: 206,
      label: `Potenzialtopf mit den ersten vier Niveaus im Verhältnis 1 zu 4 zu 9 zu 16. Niveau ${n} ist besetzt, seine Aufenthaltswahrscheinlichkeit ist als Helligkeit gezeichnet.`,
      body:
        Array.from({ length: 60 }, (_, i) => {
          const value = Math.sin((Math.PI * n * (i + 0.5)) / 60) ** 2;
          return `<rect x="${(150 + i * 3).toFixed(1)}" y="${(y(n) - 9).toFixed(1)}" width="3.2" height="18" class="fl q-e" style="fill-opacity:${(0.06 + 0.9 * value).toFixed(2)}"/>`;
        }).join("") +
        line(150, 10, 150, 190, "ink", "thick") +
        line(330, 10, 330, 190, "ink", "thick") +
        line(150, 190, 330, 190, "ink", "thick") +
        [1, 2, 3, 4]
          .map(
            (k) =>
              line(150, y(k), 330, y(k), k === n ? "f" : "mute", k === n ? "" : "thin") +
              text(140, y(k) + 5, `n = ${k}`, k === n ? "f" : "ink", "end", small) +
              text(342, y(k) + 5, `${fmt(E1_BOX_NM * k * k)} eV`, k === n ? "f" : "ink", "start", small),
          )
          .join(""),
      legend: [
        ["f", "Gewähltes Niveau"],
        ["e", "Aufenthaltswahrscheinlichkeit"],
        ["ink", "Unendlich hohe Wände, Breite 1,0 nm"],
      ],
    };
  },
  "qa-mehrdimensional": (ratioYX) => {
    const w = 150,
      cells = 18;
    const map = (x0: number, nx: number, ny: number) => {
      const size = w / cells,
        rows = Math.round(cells * ratioYX);
      let out = "";
      const scale = 1 / Math.max(1, ratioYX / 1.1);
      for (let i = 0; i < cells; i++)
        for (let j = 0; j < rows; j++) {
          const value =
            (Math.sin((Math.PI * nx * (i + 0.5)) / cells) *
              Math.sin((Math.PI * ny * (j + 0.5)) / rows)) **
            2;
          out += `<rect x="${(x0 + i * size * scale).toFixed(1)}" y="${(16 + j * size * scale).toFixed(1)}" width="${(size * scale + 0.3).toFixed(1)}" height="${(size * scale + 0.3).toFixed(1)}" class="fl q-e" style="fill-opacity:${(0.05 + 0.9 * value).toFixed(2)}"/>`;
        }
      return (
        out +
        `<rect x="${x0}" y="16" width="${(w * scale).toFixed(1)}" height="${(size * rows * scale).toFixed(1)}" class="ln q-ink"/>` +
        text(x0 + (w * scale) / 2, 34 + size * rows * scale, `(${nx},${ny})`, "ink")
      );
    };
    const a = 4 + 1 / ratioYX ** 2,
      b = 1 + 4 / ratioYX ** 2;
    return {
      height: 210,
      label: `Blick auf zwei Seiten des Kastens: Zustände (2,1) und (1,2) beim Kantenverhältnis ${fmt(ratioYX)}. ${ratioYX === 1 ? "Beide haben dieselbe Energie." : "Der zweite liegt tiefer."}`,
      body:
        map(34, 2, 1) +
        map(210, 1, 2) +
        line(392, 190 - 30 * a, 428, 190 - 30 * a, "v", "thick") +
        line(432, 190 - 30 * b, 468, 190 - 30 * b, "f", "thick") +
        text(410, 180 - 30 * a, "(2,1)", "v", "middle", small) +
        text(450, 208 - 30 * b, "(1,2)", "f", "middle", small) +
        text(430, 202, "Energie", "ink", "middle", small),
      legend: [
        ["e", "Aufenthaltswahrscheinlichkeit"],
        ["v", "Energie des Zustands (2,1)"],
        ["f", "Energie des Zustands (1,2)"],
      ],
    };
  },
  "qa-mehrelektronen": (N) => {
    const k = N / 2,
      y = (n: number) => 186 - (170 * n * n) / 25;
    return {
      height: 204,
      label: `${N} Elektronen besetzen die untersten ${k} Niveaus doppelt. Die erste Anregung führt von Niveau ${k} nach Niveau ${k + 1}.`,
      body:
        line(150, 8, 150, 192, "ink", "thick") +
        line(330, 8, 330, 192, "ink", "thick") +
        line(150, 192, 330, 192, "ink", "thick") +
        [1, 2, 3, 4, 5]
          .map(
            (n) =>
              line(152, y(n), 328, y(n), "mute", "thin") +
              text(140, y(n) + (n === 1 ? 8 : 5), `n = ${n}`, "ink", "end", small) +
              (n <= k
                ? arrow(206, y(n) + 7, 206, y(n) - 9, "v") + arrow(230, y(n) - 9, 230, y(n) + 7, "f")
                : ""),
          )
          .join("") +
        arrow(286, y(k) - 3, 286, y(k + 1) + 3, "e") +
        text(342, (y(k) + y(k + 1)) / 2 + 5, `${fmt((2 * k + 1) * E1_BOX_NM)} eV`, "e", "start"),
      legend: [
        ["v", "Elektron mit Spin ↑"],
        ["f", "Elektron mit Spin ↓"],
        ["e", "Erste Anregung"],
      ],
    };
  },
  "qa-potenziale": (mode) => {
    const p = POTENTIALS[mode];
    const states = [1, 2, 3].map((n) => boundState(mode, n));
    const [y0, y1] = [
      [-0.3, 4.6],
      [-0.4, 5.6],
      [-0.3, 3.7],
      [-16, 1.6],
    ][mode];
    const [x0, x1] = mode === 0 ? [-0.25, 1.25] : [p.from, p.to];
    const fr = frame({
      left: 58,
      top: 34,
      bottom: 250,
      x0,
      x1,
      y0,
      y1,
      xLabel: mode === 3 ? "Abstand r vom Kern in nm" : "Ort x in nm",
      yLabel: "Energie in eV",
    });
    const height = (y1 - y0) * [0.085, 0.085, 0.1, 0.075][mode];
    const tones: Tone[] = ["v", "f", "s"];
    const waves = states
      .map(({ energy, psi }, i) => {
        const points = psi
          .filter((_, j) => j % 20 === 0)
          .map((value, j): Point => [
            p.from + ((p.to - p.from) * j * 20) / (psi.length - 1),
            energy + value * height * (psi[40] < 0 ? -1 : 1),
          ]);
        return (
          line(fr.x(x0), fr.y(energy), fr.x(x1), fr.y(energy), tones[i], "thin dash") +
          stroke(onFrame(fr, points), tones[i])
        );
      })
      .join("");
    const wall =
      mode === 0
        ? line(fr.x(0), 34, fr.x(0), fr.y(0), "ink", "thick") +
          line(fr.x(1), 34, fr.x(1), fr.y(0), "ink", "thick") +
          line(fr.x(0), fr.y(0), fr.x(1), fr.y(0), "ink", "thick")
        : stroke(
            onFrame(fr, mode === 1
              ? [[x0, 5], [0, 5], [0, 0], [1, 0], [1, 5], [x1, 5]]
              : sample(mode === 3 ? 0.02 : x0, x1, 200, p.v)),
            "ink",
            "thick",
          );
    return {
      height: 292,
      label: `${p.label}. Berechnete Energien: ${states.map(({ energy }) => `${fmt(energy)} eV`).join(", ")}. Jede Wellenfunktion ist auf der Höhe ihrer Energie gezeichnet.`,
      body: fr.axes + fr.plot(wall + waves),
      legend: [
        ["ink", "Potenzielle Energie V"],
        ["v", "ψ₁ auf der Höhe E₁"],
        ["f", "ψ₂ auf der Höhe E₂"],
        ["s", "ψ₃ auf der Höhe E₃"],
      ],
    };
  },
  "qa-roentgen": (U) => ({
    height: 168,
    label: `Röntgenröhre mit ${fmt(U)} Kilovolt. Elektronen treffen auf die Molybdänanode, Röntgenstrahlung tritt seitlich aus.`,
    body:
      `<rect x="50" y="24" width="330" height="84" rx="26" class="fl q-mute soft"/>` +
      `<rect x="50" y="24" width="330" height="84" rx="26" class="ln q-ink"/>` +
      stroke(sample(0, 4, 40, (t) => 66 + 14 * Math.sin(TAU * t)).map(([t, y]) => [78 + t * 5, y]), "f") +
      [52, 66, 80].map((y) => arrow(112, y, 330 - (y - 34) * 0.53, y, "v", U > 60 ? "" : U > 30 ? "hatch" : "soft-strong")).join("") +
      `<path d="M318 34h34v64h-64z" class="fl q-ink"/>` +
      [0, 1, 2].map((i) => wave(0, 46, 0, 5, 12 - 0.06 * U, "e").replace("<path", `<path transform="translate(${292 + i * 18} 112) rotate(90)"`)).join("") +
      text(86, 128, "Kathode", "ink", "middle", small) +
      text(364, 128, "Anode (Mo)", "ink", "start", small) +
      text(420, 60, `${fmt(U)} kV`, "v", "middle") +
      text(180, 150, U > MO_K_EDGE ? "Bremsstrahlung und Kα-Linie" : "nur Bremsstrahlung", "e", "middle", small),
    legend: [
      ["f", "Glühkathode"],
      ["v", "Beschleunigte Elektronen"],
      ["e", "Röntgenstrahlung"],
    ],
  }),
  "kp-kernaufbau": (A) => {
    const Z = Math.round(A / (1.98 + 0.0155 * A ** (2 / 3)));
    return {
      height: 190,
      label: `Kern mit ${Z} Protonen und ${A - Z} Neutronen, schematisch als Kugelhaufen.`,
      body:
        nucleusDots(170, 95, A, Z, 5.6) +
        text(300, 76, `Z ≈ ${Z} Protonen`, "f", "start") +
        text(300, 104, `N ≈ ${A - Z} Neutronen`, "v", "start") +
        text(300, 132, `A = ${A} Nukleonen`, "ink", "start"),
      legend: [
        ["f", "Protonen"],
        ["v", "Neutronen"],
      ],
    };
  },
  "kp-radioaktivitaet": (mode) => {
    const stop = [150, 262, 470][mode];
    const tone: Tone = (["f", "v", "e"] as const)[mode];
    return {
      height: 160,
      label: `${["Alphastrahlung endet im Papier.", "Betastrahlung durchdringt Papier und endet im Aluminium.", "Gammastrahlung durchdringt alle Schichten, Blei schwächt sie."][mode]}`,
      body:
        rect(150, 20, 4, 104, "mute") +
        rect(252, 20, 18, 104, "mute", "hatch") +
        rect(360, 20, 40, 104, "ink") +
        [46, 72, 98]
          .map((y, i) =>
            mode === 2
              ? wave(52, i === 1 ? 466 : 376, y, 6, 16, tone)
              : arrow(52, y, stop, y, tone),
          )
          .join("") +
        dot(38, 72, 15, tone) +
        text(38, 78, ["α", "β", "γ"][mode], "ink") +
        text(152, 144, "Papier", "ink", "middle", small) +
        text(261, 144, "Aluminium", "ink", "middle", small) +
        text(380, 144, "Blei", "ink", "middle", small),
      legend: [[tone, ["Heliumkerne", "Elektronen", "Photonen"][mode]]],
    };
  },
  "kp-kernreaktionen": (dm) => {
    const tilt = Math.max(-11, Math.min(11, dm * 220));
    return {
      height: 178,
      label: `Waage mit Ausgangsteilchen links und Produkten rechts. ${dm > 0 ? "Die Produkte sind leichter, Energie wird frei." : dm < 0 ? "Die Produkte sind schwerer, Energie muss zugeführt werden." : "Beide Seiten sind gleich schwer."}`,
      body:
        `<path d="M240 60L222 150H258Z" class="fl q-mute"/>` +
        `<g transform="rotate(${(-tilt).toFixed(1)} 240 60)">${line(110, 60, 370, 60, "ink", "thick")}${rect(84, 30, 52, 28, "v")}${rect(344, 30, 52, 28, "s")}</g>` +
        text(110, 170, "Ausgangsteilchen", "ink", "middle", small) +
        text(370, 170, "Produkte", "ink", "middle", small) +
        (Math.abs(dm) > 1e-9
          ? text(240, 34, `Q = ${fmt(dm * 931.5, 1)} MeV`, dm > 0 ? "ok" : "bad")
          : text(240, 34, "Q = 0", "ink")),
      legend: [
        ["v", "Masse vorher"],
        ["s", "Masse nachher"],
        ["ok", "Energie wird frei"],
        ["bad", "Energie muss zugeführt werden"],
      ],
    };
  },
  "kp-zerfallsspektren": (mode) => ({
    height: 152,
    label: `${["Zweikörperzerfall: Tochterkern und Alphateilchen fliegen genau entgegengesetzt auseinander.", "Dreikörperzerfall: Tochterkern, Elektron und Antineutrino teilen sich Energie und Impuls.", "Ein angeregter Kern gibt nacheinander zwei Gammaquanten ab."][mode]}`,
    body:
      mode === 0
        ? dot(240, 76, 22, "mute") +
          arrow(216, 76, 160, 76, "s") +
          arrow(264, 76, 410, 76, "f") +
          text(150, 60, "Np-237", "s", "middle", small) +
          text(400, 60, "α, 5,49 MeV", "f", "middle", small)
        : mode === 1
          ? dot(240, 76, 22, "mute") +
            arrow(218, 84, 160, 106, "s") +
            arrow(258, 64, 372, 22, "v") +
            arrow(258, 88, 340, 124, "t") +
            text(140, 122, "Ni-60", "s", "middle", small) +
            text(400, 22, "Elektron", "v", "middle", small) +
            text(388, 136, "Antineutrino", "t", "middle", small)
          : level(24, "2,51 MeV", "angeregt") +
            level(86, "1,33 MeV", "angeregt") +
            level(136, "0 MeV", "Ni-60 stabil") +
            arrow(200, 26, 200, 84, "e") +
            arrow(260, 88, 260, 134, "e") +
            text(210, 60, "1,17 MeV", "e", "start", small) +
            text(270, 116, "1,33 MeV", "e", "start", small),
    legend: [
      ["s", "Tochterkern"],
      ["f", "Alphateilchen"],
      ["v", "Elektron"],
      ["t", "Antineutrino"],
      ["e", "Gammaquanten"],
    ],
  }),
  "kp-zerfallsgesetz": (t) => {
    const left = Math.round(100 * 2 ** (-t / 8));
    // A fixed shuffled order in which the hundred nuclei decay.
    const rank = (i: number) => (i * 37 + 11) % 100;
    return {
      height: 172,
      label: `Von 100 Kernen sind nach ${fmt(t)} Tagen noch ${left} nicht zerfallen.`,
      body:
        Array.from({ length: 100 }, (_, i) =>
          rank(i) < left
            ? dot(50 + (i % 20) * 17, 24 + Math.floor(i / 20) * 27, 7, "f")
            : `<circle cx="${50 + (i % 20) * 17}" cy="${24 + Math.floor(i / 20) * 27}" r="6" class="ln q-mute thin"/>`,
        ).join("") +
        text(430, 66, `${left}`, "f", "middle", "strong") +
        text(430, 86, "übrig", "ink", "middle", small) +
        text(212, 164, `nach ${fmt(t)} Tagen, T₁/₂ = 8 Tage`, "ink", "middle", small),
      legend: [
        ["f", "Noch nicht zerfallen"],
        ["mute", "Zerfallen"],
      ],
    };
  },
  "kp-abschirmung": (x) => {
    const through = Math.round(16 * 2 ** (-x / 4)),
      width = 14 * x;
    return {
      height: 172,
      label: `Von 16 Gammaquanten durchdringen im Mittel ${fmt(16 * 2 ** (-x / 4), 1)} die ${fmt(x)} mm dicke Bleischicht.`,
      body:
        rect(160, 8, width, 132, "ink", "hatch") +
        Array.from({ length: 16 }, (_, i) => {
          const y = 16 + i * 7.7,
            rank = (i * 7 + 3) % 16,
            passes = rank < through;
          // Photons that are removed end somewhere inside the layer.
          const end = passes ? 440 : 160 + width * (0.12 + (0.8 * ((i * 5) % 16)) / 16);
          return line(50, y, end, y, "e", "thin") + (passes ? "" : dot(end, y, 2.6, "f"));
        }).join("") +
        text(160 + width / 2, 160, `${fmt(x)} mm Blei`, "ink", "middle", small) +
        text(440, 160, `${through} von 16`, "e", "end", small),
      legend: [
        ["e", "Gammaquanten"],
        ["f", "Absorbiert oder herausgestreut"],
        ["ink", "Bleischicht"],
      ],
    };
  },
  "kp-streuung": (E) => {
    const pc = Math.sqrt((E + 0.511) ** 2 - 0.511 ** 2),
      lambda = 1239.841984 / pc;
    return {
      height: 162,
      label: `Atomkern mit 10 fm Durchmesser und Elektronenwelle mit ${fmt(lambda, 1)} fm Wellenlänge im selben Maßstab.`,
      body:
        dot(240, 74, 55, "f", "soft-strong") +
        circle(240, 74, 55, "f") +
        wave(20, 460, 74, 20, lambda * 11, "v") +
        span(185, 295, 144, "mute") +
        text(306, 149, "10 fm", "ink", "start", small) +
        text(60, 24, `λ = ${fmt(lambda, 1)} fm`, "v", "start"),
      legend: [
        ["f", "Atomkern"],
        ["v", "Elektronenwelle"],
      ],
    };
  },
  "kp-strahlenschutz": (D) => {
    const cell = (x: number, title: string, body: string) =>
      `<rect x="${x}" y="28" width="180" height="104" rx="16" class="ln q-mute"/>` +
      text(x + 90, 18, title, "ink", "middle", small) +
      body;
    return {
      height: 164,
      label: `Gleiche Energiedosis ${fmt(D)} mGy. Gammastrahlung verteilt die Ionisationen, Alphastrahlung häuft sie auf einer kurzen Spur.`,
      body:
        cell(
          40,
          "Gamma: verstreut",
          Array.from({ length: 18 }, (_, i) =>
            dot(54 + 154 * ((i * 0.618034 + 0.3) % 1), 40 + 82 * ((i * 0.414214 + 0.2) % 1), 3.4, "e"),
          ).join(""),
        ) +
        cell(
          260,
          "Alpha: dichte Spur",
          Array.from({ length: 18 }, (_, i) => dot(288 + i * 4.6, 112 - i * 3.2, 3.4, "f")).join(""),
        ) +
        text(130, 154, `${fmt(D)} mSv`, "e") +
        text(350, 154, `${fmt(20 * D)} mSv`, "f"),
      legend: [
        ["e", "Ionisationen durch Gammastrahlung"],
        ["f", "Ionisationen durch Alphastrahlung"],
      ],
    };
  },
  "ms-kenngroessen": (T) => ({
    height: 206,
    label: `Federpendel mit 4 cm Amplitude und ${fmt(T)} s Periodendauer an einer Skala.`,
    body:
      line(130, 14, 250, 14, "ink", "thick") +
      `<g class="still">${spring(190, 14, 92, "mute")}</g>` +
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map((i) => line(300, 72 + i * 11, i % 4 ? 308 : 316, 72 + i * 11, "ink", "thin"))
        .join("") +
      text(324, 77, "+4 cm", "ink", "start", small) +
      text(324, 121, "0 cm (Ruhelage)", "ink", "start", small) +
      text(324, 165, "−4 cm", "ink", "start", small) +
      line(150, 116, 296, 116, "mute", "dash thin") +
      line(262, 72, 262, 116, "s") +
      text(254, 98, "A", "s", "end") +
      `<g class="osc" style="--amp:-44px;--half:${seconds(T / 2)}">${rect(164, 94, 52, 44, "v")}</g>`,
    legend: [
      ["v", "Schwingender Körper"],
      ["s", "Amplitude"],
      ["mute", "Feder und Ruhelage"],
    ],
    motion: "Der Körper schwingt mit der eingestellten Periodendauer. Stoppe zehn Schwingungen.",
  }),
  "ms-gleichungen": (degrees) => {
    const [px, py] = polar(140, 92, 70, degrees);
    const v = Math.cos((degrees * Math.PI) / 180),
      a = -Math.sin((degrees * Math.PI) / 180);
    return {
      height: 190,
      label: `Zeiger bei ${fmt(degrees)} Grad. Seine Höhe ist die Elongation des Körpers rechts daneben.`,
      body:
        circle(140, 92, 70, "mute", "thin") +
        line(60, 92, 440, 92, "mute", "dash thin") +
        arrow(140, 92, px, py, "s") +
        line(px, py, 290, py, "s", "dash thin") +
        line(290, 12, 290, 172, "mute", "thin") +
        dot(290, py, 12, "e") +
        (Math.abs(v) > 0.02 ? arrow(326, py, 326, py - 44 * v, "v") : text(330, py - 8, "v = 0", "v", "start", small)) +
        (Math.abs(a) > 0.02 ? arrow(392, py, 392, py - 44 * a, "a") : text(396, py - 8, "a = 0", "a", "start", small)) +
        text(140, 184, `ωt = ${fmt(degrees)}°`, "ink", "middle", small),
      legend: [
        ["s", "Zeiger und seine Projektion"],
        ["e", "Schwingender Körper"],
        ["v", "Geschwindigkeit"],
        ["a", "Beschleunigung"],
      ],
    };
  },
  "ms-zeitpunkte": (t) => {
    const angle = (360 * t) / TIMES.T;
    const x = Math.cos((angle * Math.PI) / 180),
      v = -Math.sin((angle * Math.PI) / 180);
    const other = (TIMES.T - t) % TIMES.T;
    const [px, py] = polar(140, 92, 70, 90 + angle);
    const [qx, qy] = polar(140, 92, 70, 90 - angle);
    return {
      height: 190,
      label: `Zur Zeit ${fmt(t)} s ist die Elongation ${fmt(TIMES.A * x)} cm. Dieselbe Elongation gehört auch zur Zeit ${fmt(other)} s.`,
      body:
        circle(140, 92, 70, "mute", "thin") +
        line(60, 92, 440, 92, "mute", "dash thin") +
        arrow(140, 92, qx, qy, "t", "thin") +
        arrow(140, 92, px, py, "s") +
        line(Math.min(px, qx), py, 290, py, "s", "dash thin") +
        line(290, 12, 290, 172, "mute", "thin") +
        dot(290, py, 12, "e") +
        (Math.abs(v) > 0.02 ? arrow(326, py, 326, py - 44 * v, "v") : text(330, py - 8, "v = 0", "v", "start", small)) +
        text(140, 184, `t = ${fmt(t)} s und ${fmt(other)} s`, "ink", "middle", small),
      legend: [
        ["s", "Zeiger zur gewählten Zeit"],
        ["t", "Zeiger mit gleicher Projektion"],
        ["e", "Schwingender Körper"],
        ["v", "Geschwindigkeit"],
      ],
    };
  },
  "ms-rueckstellkraft": (m) => {
    const size = 24 + 16 * Math.cbrt(m);
    const body = (x: number, y: number, force: number, label: string) =>
      spring(x, 14, y - size / 2, "mute") +
      rect(x - size / 2, y - size / 2, size, size, "e") +
      (force ? arrow(x + size / 2 + 14, y, x + size / 2 + 14, y + force, "f") : "") +
      text(x, 196, label, "ink", "middle", small);
    return {
      height: 206,
      label: `Körper mit ${fmt(m)} kg an einer Feder in drei Lagen. Die Rückstellkraft zeigt immer zur Ruhelage.`,
      body:
        line(50, 14, 430, 14, "ink", "thick") +
        line(50, 104, 430, 104, "mute", "dash thin") +
        body(110, 72, 32, "oberhalb: F nach unten") +
        body(250, 104, 0, "Ruhelage: F = 0") +
        body(380, 136, -32, "unterhalb: F nach oben") +
        text(250, 109, `${fmt(m)} kg`, "ink", "middle", small),
      legend: [
        ["f", "Rückstellkraft"],
        ["e", "Körper"],
        ["mute", "Feder und Ruhelage"],
      ],
    };
  },
  "ms-pendel": (l) => {
    const length = 34 + 62 * l;
    return {
      height: 206,
      label: `Fadenpendel mit ${fmt(l)} m Länge, um einen kleinen Winkel ausgelenkt.`,
      body:
        line(170, 14, 310, 14, "ink", "thick") +
        line(240, 14, 240, 190, "mute", "dash thin") +
        `<g class="swing" style="transform-origin:240px 14px;--half:${seconds(Math.PI * Math.sqrt(l / 9.81))}">${line(240, 14, 240, 14 + length, "s")}${dot(240, 14 + length, 13, "e")}</g>` +
        text(300, 14 + length / 2, `ℓ = ${fmt(l)} m`, "s", "start"),
      legend: [
        ["s", "Faden"],
        ["e", "Pendelkörper"],
        ["mute", "Ruhelage"],
      ],
      motion: "Das Pendel schwingt mit der Periodendauer, die es auf der Erde hätte.",
    };
  },
  "ms-energie": (x) => {
    const pot = (x / 100 / ENERGY.A) ** 2;
    const cx = 240 + 12 * x;
    const coil = Array.from({ length: 19 }, (_, i): Point => [
      40 + ((cx - 66) * i) / 18,
      i === 0 || i === 18 ? 42 : 42 + (i % 2 ? 11 : -11),
    ]);
    return {
      height: 158,
      label: `Wagen an einer Feder bei ${fmt(x)} cm. ${fmt(100 * pot, 0)} Prozent der Energie sind potenziell, ${fmt(100 - 100 * pot, 0)} Prozent kinetisch.`,
      body:
        rect(30, 14, 10, 52, "ink") +
        stroke(coil, "mute") +
        rect(cx - 26, 22, 52, 34, "e") +
        dot(cx - 14, 62, 6, "ink") +
        dot(cx + 14, 62, 6, "ink") +
        line(30, 69, 450, 69, "ink", "thin") +
        line(240, 12, 240, 69, "mute", "dash thin") +
        bar(88, pot, "potenziell", `${fmt(200 * pot, 0)} mJ`, "s") +
        bar(120, 1 - pot, "kinetisch", `${fmt(200 - 200 * pot, 0)} mJ`, "v"),
      legend: [
        ["s", "Potenzielle Energie"],
        ["v", "Kinetische Energie"],
        ["e", "Wagen"],
        ["mute", "Feder und Ruhelage"],
      ],
    };
  },
  "ms-daempfung": (mode) => ({
    height: 132,
    label: `Schwingungsenergie nach 0 bis 5 Perioden: ${[0, 1, 2, 3, 4, 5].map((k) => fmt(100 * Math.exp(-2 * DAMPING[mode] * k), 0)).join(", ")} Prozent. Der Rest ist innere Energie.`,
    body: [0, 1, 2, 3, 4, 5]
      .map((k) => {
        const share = Math.exp(-2 * DAMPING[mode] * k),
          x = 64 + k * 66;
        return (
          rect(x, 14, 36, 86 * (1 - share), "f", "soft-strong") +
          rect(x, 100 - 86 * share, 36, 86 * share, "s") +
          text(x + 18, 118, `${k} T`, "ink", "middle", small)
        );
      })
      .join(""),
    legend: [
      ["s", "Schwingungsenergie"],
      ["f", "In innere Energie umgewandelt"],
    ],
  }),
  "mw-ausbreitung": (f) => {
    const px = 400 / 8,
      length = (4 / f) * px;
    return {
      height: 150,
      label: `Gekoppelte Teilchen auf einer Welle. Die Wellenlänge beträgt ${fmt(4 / f)} m.`,
      body:
        Array.from({ length: 33 }, (_, i) => {
          const x = 45 + i * 12.5;
          const amp = 26;
          return (
            line(x, 60, x, 60 - amp * Math.sin((TAU * (x - 45)) / length), "mute", "thin") +
            dot(x, 60 - amp * Math.sin((TAU * (x - 45)) / length), 4.4, i === 8 ? "f" : "v")
          );
        }).join("") +
        // From crest to crest; the longest wave is measured between its zeros.
        (length < 400
          ? span(45 + length / 4, 45 + (5 * length) / 4, 112, "s")
          : span(45, 445, 112, "s")) +
        text(Math.min(240, 45 + (3 * length) / 4), 138, `λ = ${fmt(4 / f)} m`, "s", "middle", small) +
        arrow(392, 18, 452, 18, "e"),
      legend: [
        ["v", "Teilchen des Seils"],
        ["f", "Ein Teilchen: schwingt nur auf und ab"],
        ["s", "Wellenlänge"],
        ["e", "Ausbreitungsrichtung"],
      ],
    };
  },
  "mw-huygens": (mode) => {
    const lambda = 24,
      half = [6, 24, 60][mode],
      count = [1, 4, 9][mode];
    const sources = Array.from({ length: count }, (_, i) =>
      count === 1 ? 100 : 100 - half + (2 * half * (i + 0.5)) / count,
    );
    const radius = 4 * lambda;
    const wavelets = sources
      .map((y) => arc(180, y, radius, 88, -88, "mute", "thin"))
      .join("");
    // The envelope: circles at the edges, a straight front in between.
    const edge = half - half / count;
    const envelope = (r: number): string =>
      stroke(
        [
          ...sample(80, 0, 24, (a) => a).map(([a]) => polar(180, 100 - edge, r, a)),
          ...sample(0, -80, 24, (a) => a).map(([a]) => polar(180, 100 + edge, r, a)),
        ],
        "v",
        r === radius ? "thick" : "",
      );
    return {
      height: 204,
      label: `Gerade Wellenfronten treffen auf einen Spalt. Dahinter ${["läuft eine fast kreisförmige Welle weit in den Schattenraum", "ist die Front deutlich gekrümmt", "bleibt die Front in der Mitte gerade"][mode]}.`,
      body:
        [0, 1, 2, 3].map((i) => line(170 - 8 - i * lambda, 14, 170 - 8 - i * lambda, 186, "e")).join("") +
        rect(174, 6, 10, 94 - half, "ink") +
        rect(174, 100 + half, 10, 98 - half, "ink") +
        wavelets +
        [1, 2, 3, 4, 5, 6].map((i) => envelope(i * lambda)).join("") +
        sources.map((y) => dot(180, y, 3.4, "f")).join("") +
        arrow(40, 100, 84, 100, "ink"),
      legend: [
        ["e", "Ankommende Fronten"],
        ["f", "Ausgangspunkte der Elementarwellen"],
        ["mute", "Elementarwellen"],
        ["v", "Einhüllende: neue Wellenfronten"],
      ],
    };
  },
  "mw-interferenz": (ds) => {
    const scale = 13,
      s1 = 8,
      s2 = s1 + ds,
      d = 6;
    // P lies at the distances s1 and s2 from two sources 6 cm apart.
    const y = (s2 * s2 - s1 * s1) / (2 * d),
      x = Math.sqrt(Math.max(0, s1 * s1 - (y - d / 2) ** 2));
    const cx = 120,
      cy = 108;
    const a: Point = [cx, cy - (d / 2) * scale],
      b: Point = [cx, cy + (d / 2) * scale];
    const p: Point = [cx + x * scale, cy - y * scale];
    const rings = (centre: Point, tone: Tone) =>
      [1, 2, 3, 4, 5, 6, 7]
        .map((k) => circle(centre[0], centre[1], k * 2 * scale, tone, "thin"))
        .join("");
    const phase = 360 * (ds / 2);
    const [zx, zy] = polar(390, 60, 34, phase);
    return {
      height: 216,
      label: `Zwei Kreiswellen und ein Punkt P mit ${fmt(ds)} cm Gangunterschied. Die Zeiger schließen den Winkel ${fmt(phase % 360)} Grad ein.`,
      body:
        `<svg x="0" y="0" width="300" height="216" viewBox="0 0 300 216">${rings(a, "v")}${rings(b, "t")}${line(a[0], a[1], p[0], p[1], "v", "thick")}${line(b[0], b[1], p[0], p[1], "t", "thick")}${dot(a[0], a[1], 6, "v")}${dot(b[0], b[1], 6, "t")}${dot(p[0], p[1], 7, "e", "ring")}${text(p[0] + 16, p[1] + 5, "P", "ink")}</svg>` +
        arrow(350, 60, 384, 60, "v") +
        arrow(384, 60, zx - 6, zy, "t") +
        (Math.hypot(zx - 356, zy - 60) > 4
          ? arrow(350, 84 + Math.max(0, zy - 60), 350 + Math.hypot(zx - 356, zy - 60), 84 + Math.max(0, zy - 60), "e")
          : text(350, 88 + Math.max(0, zy - 60), "Summe null", "e", "start", small)) +
        text(322, 160, `s₁ = ${fmt(s1)} cm`, "v", "start", small) +
        text(322, 180, `s₂ = ${fmt(s2)} cm`, "t", "start", small) +
        text(322, 200, `Δs = ${fmt(ds / 2)} λ`, "ink", "start", small),
      legend: [
        ["v", "Welle und Weg von Erreger 1"],
        ["t", "Welle und Weg von Erreger 2"],
        ["e", "Punkt P und Summe der Zeiger"],
      ],
    };
  },
  "mw-licht": (nm) => gratingScene(nm, 1e6 / 300, "Gitter mit 300 Strichen pro Millimeter"),
  "kp-kernenergie": (k) => {
    let body = "";
    const generations: Point[][] = [[[50, 96]]];
    for (let g = 1; g < 5; g++) {
      const number = k ** g;
      generations.push(
        Array.from({ length: number }, (_, i): Point => [
          50 + g * 95,
          number === 1 ? 96 : 14 + ((i + 0.5) * 164) / number,
        ]),
      );
    }
    generations.forEach((points, g) => {
      points.forEach(([x, y], i) => {
        if (g > 0) {
          const [px, py] = generations[g - 1][k === 2 ? Math.floor(i / 2) : 0];
          body += line(px, py, x, y, "v", "thin");
        }
      });
    });
    if (k < 2)
      for (let g = 0; g < (k ? 5 : 1); g++)
        for (const dy of k ? [34] : [34, -34])
          body +=
            line(50 + g * 95, 96, 86 + g * 95, 96 + dy, "v", "thin") +
            rect(82 + g * 95, 90 + dy, 12, 12, "mute");
    body += generations
      .flat()
      .map(([x, y]) => dot(x, y, k === 2 && x > 400 ? 4.6 : 9, "f"))
      .join("");
    return {
      height: 208,
      label: `Kettenreaktion über fünf Generationen mit ${generations.map((x) => x.length).join(", ")} Spaltungen.`,
      body:
        body +
        [1, 2, 3, 4, 5].map((g) => text(50 + (g - 1) * 95, 202, `${g}.`, "ink", "middle", small)).join(""),
      legend: [
        ["f", "Gespaltener Uran-235-Kern"],
        ["v", "Neutron"],
        ["mute", "Eingefangenes Neutron (Steuerstab)"],
      ],
    };
  },
  "kp-umwandlungen": (step) => {
    const x = (Z: number) => 60 + (Z - 80) * 31,
      y = (A: number) => 24 + (238 - A) * 6.2;
    const path = URANIUM_SERIES.slice(0, step + 1);
    const now = path[step];
    return {
      height: 280,
      label: `Uranreihe bis ${now.symbol}-${now.A}. ${step ? `Letzter Schritt: ${now.by}.` : "Anfang der Reihe."}`,
      body:
        [82, 84, 86, 88, 90, 92].map((Z) => line(x(Z), 14, x(Z), 232, "mute", "thin dash") + text(x(Z), 250, String(Z), "ink", "middle", small)).join("") +
        [238, 230, 222, 214, 206].map((A) => text(40, y(A) + 4, String(A), "ink", "end", small)).join("") +
        URANIUM_SERIES.map(({ A, Z }) => dot(x(Z), y(A), 5, "mute", "soft-strong")).join("") +
        path
          .slice(1)
          .map((to, i) =>
            arrow(x(path[i].Z), y(path[i].A), x(to.Z), y(to.A), to.by.startsWith("α") ? "f" : "v"),
          )
          .join("") +
        dot(x(now.Z), y(now.A), 9, "e", "ring") +
        (now.by.startsWith("β")
          ? text(x(now.Z), y(now.A) + 25, `${now.symbol}-${now.A}`, "ink")
          : text(x(now.Z) - 15, y(now.A) + 5, `${now.symbol}-${now.A}`, "ink", "end")) +
        text(448, 272, "Kernladungszahl Z", "ink", "end", small) +
        text(14, 12, "A", "ink", "start", small),
      legend: [
        ["f", "α-Zerfall"],
        ["v", "β⁻-Zerfall"],
        ["e", "Aktuelles Nuklid"],
      ],
    };
  },
  "kp-nachweis": (mode) => {
    const net = COUNTS[mode] - BACKGROUND;
    const end = (kind: number) =>
      mode === 0 || kind === 2 || (kind === 1 && mode === 1) ? 300 : 172;
    return {
      height: 190,
      label: `Präparat, ${["kein Absorber", "ein Blatt Papier", "5 mm Aluminium"][mode]} und Zählrohr. Netto ${net} Impulse pro Minute.`,
      body:
        rect(34, 46, 26, 62, "ink") +
        text(47, 126, "Präparat", "ink", "middle", small) +
        (mode ? rect(170, 26, mode === 1 ? 4 : 18, 100, "mute") : "") +
        arrow(66, 54, end(0), 54, "f") +
        arrow(66, 77, end(1), 77, "v") +
        wave(66, end(2), 100, 5, 14, "e") +
        `<rect x="306" y="44" width="136" height="66" rx="12" class="ln q-ink"/>` +
        line(316, 77, 430, 77, "ink", "thin") +
        text(374, 34, "Zählrohr", "ink", "middle", small) +
        `<g transform="translate(0 144)">${bar(0, net / 600, "netto", `${net} pro min`, "s")}</g>`,
      legend: [
        ["f", "α-Strahlung"],
        ["v", "β-Strahlung"],
        ["e", "γ-Strahlung"],
        ["s", "Nettozählrate"],
      ],
    };
  },
  "kp-abstand": (r) => sourceScene(r, 4, "Dosimeter", "Quelle"),
};
