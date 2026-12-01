import { fmt } from "../exercises/format";
import type { Lesson, ModelKind } from "../model/types";
import {
  atmosphereAbsorption,
  BALANCE_U,
  celsius,
  charge,
  closedPressure,
  DYE_THRESHOLD,
  ELEMENTARY_CHARGE,
  excites,
  feedbackSteps,
  feedbackTotal,
  FINGERPRINTS,
  flaskLosses,
  G,
  GAS_ABSORPTION,
  gasPressure,
  HEAT_CAPACITY,
  heatingState,
  heightEnergy,
  HYDROGEN_LEVELS,
  HYDROGEN_LINES,
  halfpipeShares,
  innerEnergy,
  jarRise,
  kineticEnergy,
  LIFT_HEIGHT,
  LIFT_MASS,
  LIGHT_NM,
  liftForce,
  liftPath,
  MODEL_SCENARIOS,
  modelValues,
  OBSERVATIONS,
  oceanEnergy,
  oceanRise,
  PARAMS,
  photonEnergy,

  powerBalance,
  relativeKinetic,
  RUNNER_MASS,
  seriesPotentials,
  SIGMA,
  SODIUM_LINE,
  spectralRegion,
  speedAt,
  stairPower,
  surfaceTemperature,
  temperatureRise,
  THREE_R1,
  THREE_R2,
  THREE_U,
  threeResistors,
  transition,
  wallFlux,
  windowFlux,
  yearlyEnergy,
  type ModelState,
} from "../models";
import { esc } from "../workshop";
import {
  arrow,
  bars,
  diagram,
  dot,
  graph,
  label,
  line,
  path,
  rect,
  type Point,
} from "./figures";

export { initialModelState, type ModelState } from "../models";

function readouts(...rows: [string, string][]): string {
  return `<div class="readouts"><dl>${rows.map(([name, value]) => `<div><dt>${esc(name)}</dt><dd>${esc(value)}</dd></div>`).join("")}</dl></div>`;
}
const quantity = (value: number, unit: string, digits = 3) =>
  `${fmt(value, digits)}${unit === "°" || unit === "" ? "" : " "}${unit}`;
const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** "6,24 · 10¹⁸": large and small numbers in the way the lesson writes them. */
export function sci(value: number, digits = 2): string {
  if (value === 0) return "0";
  let exponent = Math.floor(Math.log10(Math.abs(value)));
  let mantissa = Number((value / 10 ** exponent).toFixed(digits));
  if (Math.abs(mantissa) >= 10) {
    mantissa /= 10;
    exponent += 1;
  }
  const power = String(Math.abs(exponent))
    .split("")
    .map((d) => SUPERSCRIPT[Number(d)])
    .join("");
  return `${fmt(mantissa, digits)} · 10${exponent < 0 ? "⁻" : ""}${power}`;
}
const component = (x: number, y: number, name: string, active = true) =>
  `<rect class="ph9-${active ? "blue" : "muted"} ph9-box" x="${x - 24}" y="${y - 11}" width="48" height="22" rx="3"/>` +
  label(name, x - 12, y + 4);
const source = (u: number) =>
  line([39, 89], [85, 89], "green") +
  line([48, 122], [76, 122], "green") +
  label("+", 94, 93, "green") +
  label("−", 94, 127, "green") +
  label(quantity(u, "V"), 17, 209);

function circuit(
  u: number,
  r: number[],
  mode: "series" | "parallel",
): string {
  const currents =
    mode === "series"
      ? r.map(() => u / r.reduce((a, b) => a + b, 0))
      : r.map((resistance) => u / resistance);
  const total =
    mode === "series" ? currents[0] : currents.reduce((a, b) => a + b, 0);
  const wires =
    mode === "series"
      ? path([
          [62, 89],
          [62, 45],
          [410, 45],
          [410, 175],
          [62, 175],
          [62, 122],
        ])
      : path([
          [62, 89],
          [62, 45],
          [150 + (r.length - 1) * 90, 45],
        ]) +
        path([
          [62, 122],
          [62, 175],
          [150 + (r.length - 1) * 90, 175],
        ]);
  const drawing =
    mode === "series"
      ? r
          .map((_, i) => {
            const x = 140 + i * 103;
            return (
              component(x, 45, `R${["₁", "₂", "₃"][i]}`) +
              label(quantity(currents[i] * r[i], "V"), x - 20, 83, "green")
            );
          })
          .join("") + arrow([240, 175], [180, 175], "blue")
      : r
          .map((_, i) => {
            const x = 150 + i * 90;
            return (
              path([
                [x, 45],
                [x, 92],
              ]) +
              arrow([x, 114], [x, 175], "blue") +
              component(x, 104, `R${["₁", "₂", "₃"][i]}`) +
              dot(x, 45, "ink") +
              dot(x, 175, "ink") +
              label(quantity(currents[i], "A"), x - 23, 207, "blue")
            );
          })
          .join("");
  const description =
    mode === "series"
      ? `Ein Stromweg. Die Stromstärke ist überall ${quantity(total, "A")}; die Spannungen an den Widerständen addieren sich zu ${quantity(u, "V")}.`
      : `Parallele Zweige an derselben Spannung ${quantity(u, "V")}. Die Zweigströme addieren sich zu ${quantity(total, "A")}.`;
  return diagram("Schaltbild", description, wires + source(u) + drawing);
}

function mixedCircuit(r3: number): string {
  const s = threeResistors(1, r3);
  return diagram(
    "Schaltbild: R₁ vor zwei parallelen Zweigen",
    `Am Knoten liegt das Potential ${quantity(s.node, "V")}. Durch R₁ fließen ${quantity(s.total, "A")}; der Strom teilt sich in ${quantity(s.i[1], "A")} und ${quantity(s.i[2], "A")}.`,
    path([
      [62, 89],
      [62, 45],
      [350, 45],
    ]) +
      path([
        [62, 122],
        [62, 175],
        [350, 175],
      ]) +
      source(THREE_U) +
      component(150, 45, "R₁") +
      label(quantity(s.u[0], "V"), 130, 83, "green") +
      [250, 350]
        .map(
          (x, i) =>
            path([
              [x, 45],
              [x, 99],
            ]) +
            arrow([x, 121], [x, 175], "blue") +
            component(x, 110, `R${["₂", "₃"][i]}`) +
            label(quantity(s.i[i + 1], "A"), x - 23, 207, "blue"),
        )
        .join("") +
      dot(250, 45, "pink", 6) +
      dot(250, 175, "ink") +
      label(`Knoten: ${quantity(s.node, "V")}`, 262, 30, "pink"),
  );
}

/** Spectrum strip from 380 nm to 750 nm, with bright or dark lines. */
function spectrum(kind: number): string {
  const x = (nm: number) => 40 + ((nm - 380) / 370) * 380;
  const hue: Record<number, string> = {
    656: "#e5383b",
    589: "#ffc300",
    486: "#22a7c8",
    434: "#4d5bd6",
    410: "#7b2fbf",
  };
  const continuous = kind === 0 || kind === 3;
  const strip = continuous
    ? `<rect x="40" y="60" width="380" height="70" fill="url(#rainbow)"/>`
    : `<rect x="40" y="60" width="380" height="70" fill="#0b0d16"/>`;
  const lines =
    kind === 1
      ? HYDROGEN_LINES.map(
          (nm) =>
            `<rect x="${x(nm) - 2}" y="60" width="4" height="70" fill="${hue[nm]}"/>`,
        ).join("")
      : kind === 2
        ? `<rect x="${x(SODIUM_LINE) - 2.5}" y="60" width="5" height="70" fill="${hue[589]}"/>`
        : kind === 3
          ? `<rect x="${x(SODIUM_LINE) - 2.5}" y="60" width="5" height="70" fill="#0b0d16"/>`
          : "";
  const marks = (kind === 0 ? [400, 500, 600, 700] : kind === 1 ? HYDROGEN_LINES : [SODIUM_LINE])
    .map((nm, i) => line([x(nm), 132], [x(nm), 140 + 16 * (i % 2)], "ink") + label(`${nm} nm`, x(nm) - 20, 156 + 16 * (i % 2)))
    .join("");
  const text = [
    "Kontinuierliches Spektrum: Alle Farben gehen ohne Lücke ineinander über.",
    "Emissions-Linienspektrum von Wasserstoff: helle Linien bei 656 nm, 486 nm, 434 nm und 410 nm.",
    "Emissions-Linienspektrum von Natrium: eine helle gelbe Linie bei 589 nm.",
    "Absorptionsspektrum: Kalter Natriumdampf absorbiert das Licht bei 589 nm; dort liegt eine dunkle Linie.",
  ][kind];
  return diagram(
    "Spektrum hinter dem Prisma",
    text,
    `<defs><linearGradient id="rainbow" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#7b2fbf"/><stop offset="0.25" stop-color="#2b59c3"/><stop offset="0.45" stop-color="#1fa26b"/><stop offset="0.6" stop-color="#f2d02c"/><stop offset="0.75" stop-color="#f28c28"/><stop offset="1" stop-color="#c81d25"/></linearGradient></defs>` +
      strip +
      lines +
      marks +
      label("380 nm", 30, 52) +
      label("750 nm", 392, 52) +
      label(["Glühlampe", "Wasserstofflampe", "Natriumdampflampe", "Glühlampe hinter kaltem Natriumdampf"][kind], 40, 206),
  );
}

function levelDiagram(fromIndex: number, toIndex: number): string {
  const y = (ev: number) => (ev < 5 ? 205 : 160 - (ev - 10) * 42);
  const sub = (n: number) => "₀₁₂₃₄₅₆₇₈₉"[n];
  const eV = (ev: number) => (ev === 0 ? "0 eV" : `${ev.toFixed(2).replace(".", ",")} eV`);
  // E₄ and E₅ lie close together: E₅ is labelled above its line, E₄ below.
  const textY = (i: number, ev: number) => y(ev) + (i === 4 ? -4 : i === 3 ? 14 : 4);
  const t = transition(fromIndex, toIndex);
  const levels = HYDROGEN_LEVELS.map(
    (ev, i) =>
      line([110, y(ev)], [330, y(ev)], i + 1 === t?.from || i + 1 === t?.to ? "blue" : "muted") +
      label(`E${sub(i + 1)}`, 82, textY(i, ev)) +
      label(eV(ev), 340, textY(i, ev), "muted"),
  ).join("");
  const breakMarks = line([105, 180], [115, 176], "muted") + line([105, 186], [115, 182], "muted");
  const jump = t
    ? arrow([220, y(HYDROGEN_LEVELS[t.from - 1])], [220, y(HYDROGEN_LEVELS[t.to - 1])], "pink") +
      path(
        Array.from({ length: 9 }, (_, n): Point => [232 + n * 6, (y(HYDROGEN_LEVELS[t.to - 1]) + y(HYDROGEN_LEVELS[t.from - 1])) / 2 + (n % 2 ? -5 : 5)]),
        "gold",
      )
    : "";
  return diagram(
    "Energiestufen des Wasserstoffatoms",
    t
      ? `Übergang von E${sub(t.from)} nach E${sub(t.to)}: Das Photon trägt ${quantity(t.ev, "eV", 2)} (etwa ${fmt(t.nm, 0)} nm, ${spectralRegion(t.nm)}).`
      : "Kein Emissionsübergang: Das Zielniveau muss tiefer liegen als das Startniveau.",
    levels + breakMarks + jump + label("Energie über dem Grundzustand", 150, 226, "muted"),
  );
}

function atmosphereChart(v: ModelState): string {
  const lx = (lambda: number) => 50 + (360 * Math.log(lambda / 0.2)) / Math.log(250);
  const ly = (a: number) => 186 - 140 * a;
  const samples = Array.from({ length: 241 }, (_, n) => 0.2 * 250 ** (n / 240));
  const curve = (f: (l: number) => number, colour: "muted" | "blue") =>
    path(samples.map((l): Point => [lx(l), ly(f(l))]), colour);
  const gases = (["h2o", "co2", "o3"] as const)
    .filter((gas) => v[gas])
    .map((gas) => curve(GAS_ABSORPTION[gas], "muted"))
    .join("");
  const any = v.h2o || v.co2 || v.o3;
  return diagram(
    "Absorption der Atmosphäre (schematisch)",
    any
      ? `Blau: Überlagerung der eingeschalteten Gase. Im atmosphärischen Fenster bei 11 µm absorbieren sie zusammen etwa ${fmt(100 * atmosphereAbsorption(11, v), 0)} %, bei 15 µm etwa ${fmt(100 * atmosphereAbsorption(15, v), 0)} %.`
      : "Ohne absorbierende Gase ist die Modellatmosphäre bei allen Wellenlängen durchlässig.",
    rect(lx(0.3), 24, lx(2) - lx(0.3), 8, "gold") +
      label("Sonnenlicht", lx(0.3), 18, "gold") +
      rect(lx(5), 24, lx(40) - lx(5), 8, "pink") +
      label("Wärmestrahlung der Erde", lx(5), 18, "pink") +
      line([50, 186], [412, 186], "ink") +
      line([50, 186], [50, 40], "ink") +
      [0.3, 1, 3, 10, 30]
        .map((l) => line([lx(l), 186], [lx(l), 192], "ink") + label(`${fmt(l, 1)} µm`, lx(l) - 14, 206))
        .join("") +
      label("100 %", 8, ly(1) + 4) +
      label("0 %", 18, ly(0) + 4) +
      label("Wellenlänge (logarithmisch)", 290, 224) +
      gases +
      (any ? curve((l) => atmosphereAbsorption(l, v), "blue") : ""),
  );
}

function particleBox(count: number, speedFactor: number, width = 300, x0 = 40): string {
  const dots = Array.from({ length: count }, (_, n) => {
    const x = x0 + 18 + ((n * 67) % (width - 36));
    const y = 46 + ((n * 41) % 130);
    const angle = (n * 2.39996) % (2 * Math.PI);
    const length = 22 * speedFactor;
    return (
      dot(x, y, "blue", 4) +
      (length > 1 ? arrow([x, y], [x + length * Math.cos(angle), y + length * Math.sin(angle)], "gold") : "")
    );
  }).join("");
  return `<rect class="ph9-box ph9-ink" x="${x0}" y="30" width="${width}" height="160" rx="6"/>` + dots;
}

function modelBody(kind: ModelKind, v: ModelState): string {
  switch (kind) {
    case "halfpipe": {
      const s = halfpipeShares(v.pos, v.friction);
      const X = (x: number) => 40 + 2.6 * x;
      const Y = (h: number) => 196 - 150 * h;
      const track = Array.from({ length: 41 }, (_, n): Point => [X(n * 2.5), Y(((n * 2.5 - 50) / 50) ** 2)]);
      const x = v.pos <= 50 ? v.pos : 50 + 50 * Math.sqrt(v.friction ? 0.8 : 1) * ((v.pos - 50) / 50);
      return (
        diagram(
          "Skaterin in der Halfpipe",
          `Höhenenergie ${fmt(s.potential, 0)} %, kinetische Energie ${fmt(s.kinetic, 0)} %${v.friction ? `, innere Energie ${fmt(s.inner, 0)} %` : ""} der Startenergie.`,
          path(track, "ink") +
            line([X(0), Y(1)], [X(100), Y(1)], "muted", true) +
            label("Starthöhe", X(100) - 64, Y(1) - 6, "muted") +
            dot(X(x), Y(s.height) - 7, "pink", 7) +
            label("Skaterin", X(x) - 24, Y(s.height) - 20, "pink"),
        ) +
        bars(
          "Energieanteile",
          "Die Summe der drei Säulen bleibt 100 % der Startenergie.",
          [
            { label: "Höhenenergie", value: s.potential, text: `${fmt(s.potential, 0)} %`, colour: "blue" },
            { label: "kinetisch", value: s.kinetic, text: `${fmt(s.kinetic, 0)} %`, colour: "gold" },
            { label: "innere Energie", value: s.inner, text: `${fmt(s.inner, 0)} %`, colour: "pink" },
          ],
          100,
        )
      );
    }
    case "energiegroessen": {
      const eh = heightEnergy(v.m, v.h),
        ek = kineticEnergy(v.m, v.v);
      return (
        bars(
          "Höhenenergie und kinetische Energie",
          `Ein Körper mit ${quantity(v.m, "kg")} in ${quantity(v.h, "m")} Höhe, der sich mit ${quantity(v.v, "m/s")} bewegt.`,
          [
            { label: "Höhenenergie", value: eh, text: quantity(eh, "J", 1), colour: "blue" },
            { label: "kinetische Energie", value: ek, text: quantity(ek, "J", 1), colour: "gold" },
          ],
          981,
          "lab-svg",
        ) +
        readouts(
          ["Höhenenergie m · g · h", quantity(eh, "J", 2)],
          ["Kinetische Energie ½ · m · v²", quantity(ek, "J", 2)],
        )
      );
    }
    case "energiebilanz": {
      const speed = speedAt(v.h0, v.h);
      const Y = (h: number) => 200 - 8 * h;
      const carX = speed === null ? 40 : 40 + (220 * (v.h0 - v.h)) / v.h0;
      const eh = speed === null ? 100 : (100 * v.h) / v.h0,
        ek = speed === null ? 0 : 100 - eh;
      return (
        diagram(
          "Wagen auf einer reibungsfreien Bahn",
          speed === null
            ? `Diese Höhe erreicht der Wagen ohne Antrieb nicht: Er startet in ${quantity(v.h0, "m")}.`
            : `In ${quantity(v.h, "m")} Höhe hat der Wagen etwa ${quantity(speed, "m/s", 2)}. Die Gesamtenergie bleibt gleich.`,
          line([40, Y(v.h0)], [260, 200], "ink") +
            line([30, 200], [280, 200], "ink") +
            line([30, Y(v.h)], [280, Y(v.h)], "muted", true) +
            dot(carX, speed === null ? Y(v.h0) - 6 : Y(v.h) - 6, "pink", 7) +
            label(`Start ${quantity(v.h0, "m")}`, 44, Y(v.h0) - 12) +
            rect(320, 200 - 1.6 * eh, 40, 1.6 * eh, "blue") +
            rect(390, 200 - 1.6 * ek, 40, 1.6 * ek, "gold") +
            label("Höhe", 322, 216, "blue") +
            label("Bewegung", 380, 216, "gold"),
        ) +
        readouts(
          ["Höhenenergie (Anteil)", `${fmt(eh, 1)} %`],
          ["Kinetische Energie (Anteil)", `${fmt(ek, 1)} %`],
          ["Geschwindigkeit", speed === null ? "nicht erreichbar" : quantity(speed, "m/s", 2)],
        )
      );
    }
    case "hubarbeit": {
      const f = liftForce(v.way, v.l),
        s = liftPath(v.way, v.l);
      const scale = 60;
      const base = Math.sqrt(Math.max(0, v.l ** 2 - LIFT_HEIGHT ** 2));
      const x1 = 330,
        x0 = x1 - base * scale;
      const top: Point = [x1, 190 - LIFT_HEIGHT * scale];
      return (
        diagram(
          "Eine Kiste auf 1,5 m Höhe bringen",
          v.way
            ? `Über die ${quantity(v.l, "m")} lange Rampe genügen ${quantity(f, "N", 1)} längs des Weges.`
            : `Senkrecht braucht es die ganze Gewichtskraft von ${quantity(f, "N", 1)} über ${quantity(LIFT_HEIGHT, "m")}.`,
          line([20, 190], [440, 190], "ink") +
            line([x1, 190], top, "ink") +
            line(top, [440, top[1]], "ink") +
            (v.way ? line([x0, 190], top, "blue") : "") +
            (v.way
              ? arrow([x0 + 20, 172], [x0 + 20 + (top[0] - x0) * 0.4, 172 - (190 - top[1]) * 0.4], "pink")
              : arrow([x1 + 40, 170], [x1 + 40, top[1] + 4], "pink")) +
            `<rect class="ph9-box ph9-blue" x="${(v.way ? x0 + 8 : x1 + 22).toFixed(1)}" y="166" width="36" height="22" rx="3"/>` +
            label("Kiste 20 kg", 30, 30) +
            label(v.way ? `Rampe ${quantity(v.l, "m")}` : "Senkrecht", 30, 50, "blue"),
        ) +
        readouts(
          ["Kraft längs des Weges", quantity(f, "N", 1)],
          ["Weg", quantity(s, "m")],
          ["Arbeit W = F · s", quantity(f * s, "J", 1)],
          ["Hubarbeit m · g · h", quantity(LIFT_MASS * G * LIFT_HEIGHT, "J", 1)],
        )
      );
    }
    case "leistung": {
      const w = heightEnergy(v.m, 3),
        p = stairPower(v.m, 3, v.t);
      return (
        diagram(
          "Treppenlauf über 3 m Höhe",
          `${quantity(v.m, "kg")} in ${quantity(v.t, "s")}: Hubarbeit ${quantity(w, "J", 1)}, Leistung ${quantity(p, "W", 1)}.`,
          path(
            Array.from({ length: 11 }, (_, n): Point => [40 + 25 * Math.ceil(n / 2), 190 - 25 * Math.floor(n / 2)]),
            "ink",
          ) +
            dot(178, 52, "pink", 8) +
            line([178, 60], [178, 80], "pink") +
            rect(330, 190 - 0.13 * p, 50, 0.13 * p, "gold") +
            line([320, 190 - 0.13 * 500], [390, 190 - 0.13 * 500], "muted", true) +
            label("500 W", 396, 190 - 0.13 * 500 + 4, "muted") +
            label(quantity(p, "W", 0), 330, 182 - 0.13 * p, "gold"),
        ) +
        readouts(
          ["Gewichtskraft", quantity(v.m * G, "N", 1)],
          ["Hubarbeit", quantity(w, "J", 1)],
          ["Leistung P = W / t", quantity(p, "W", 1)],
        )
      );
    }
    case "treppenlauf": {
      const h = (v.n * v.step) / 100;
      const p = stairPower(RUNNER_MASS, h, v.t);
      const fast = stairPower(RUNNER_MASS, h, v.t - 0.2),
        slow = stairPower(RUNNER_MASS, h, v.t + 0.2);
      const shown = Math.min(v.n, 30);
      const stepW = 300 / shown,
        stepH = (150 * v.step) / (20 * 30);
      return (
        diagram(
          "Messung am Treppenhaus",
          `${v.n} Stufen zu je ${quantity(v.step, "cm")} ergeben ${quantity(h, "m", 2)} Höhe. Läuferin: ${RUNNER_MASS} kg.`,
          path(
            Array.from({ length: 2 * shown + 1 }, (_, n): Point => [60 + stepW * Math.ceil(n / 2), 196 - stepH * Math.floor(n / 2)]),
            "ink",
          ) +
            arrow([400, 196], [400, 196 - stepH * shown], "green") +
            label(quantity(h, "m", 2), 406, 120, "green") +
            label(`Stoppuhr: ${quantity(v.t, "s", 1)}`, 60, 40, "pink"),
        ) +
        readouts(
          ["Höhenunterschied", quantity(h, "m", 2)],
          ["Hubarbeit", quantity(heightEnergy(RUNNER_MASS, h), "J", 0)],
          ["Leistung", quantity(p, "W", 0)],
          ["Bereich bei ±0,2 s", `${fmt(slow, 0)} W bis ${fmt(fast, 0)} W`],
        )
      );
    }
    case "ladung": {
      const q = charge(v.i, v.t);
      const n = Math.round(4 + 8 * v.i);
      return (
        diagram(
          "Ladung durch einen Leiterquerschnitt",
          `In ${quantity(v.t, "s")} fließen bei ${quantity(v.i, "A", 1)} insgesamt ${quantity(q, "C", 1)}. Das sind etwa ${sci(q / ELEMENTARY_CHARGE)} Elektronen.`,
          `<rect class="ph9-medium" x="30" y="85" width="400" height="60" rx="8"/>` +
            line([230, 70], [230, 160], "pink", true) +
            label("Querschnitt", 200, 62, "pink") +
            Array.from({ length: n }, (_, k) => dot(44 + ((k * 372) / n) % 372, 100 + ((k * 13) % 30), "blue", 4)).join("") +
            arrow([300, 180], [380, 180], "blue") +
            label("Elektronen", 300, 205, "blue"),
        ) +
        readouts(
          ["Ladung Q = I · t", quantity(q, "C", 1)],
          ["Anzahl Elementarladungen", sci(q / ELEMENTARY_CHARGE)],
        )
      );
    }
    case "potential": {
      const s = seriesPotentials(v.u, v.r2);
      const Y = (phi: number) => 186 - 12 * phi;
      return (
        diagram(
          "Potentiale im Stromkreis",
          `Die Quelle hebt jedes Coulomb auf ${quantity(v.u, "V")}. An R₁ sinkt das Potential um ${quantity(s.u1, "V", 2)}, an R₂ um ${quantity(s.u2, "V", 2)}.`,
          line([40, 186], [440, 186], "muted") +
            path(
              [
                [50, Y(0)],
                [90, Y(0)],
                [110, Y(v.u)],
                [190, Y(v.u)],
                [230, Y(s.middle)],
                [310, Y(s.middle)],
                [350, Y(0)],
                [430, Y(0)],
              ],
              "blue",
            ) +
            label("Quelle", 72, 210, "green") +
            label("R₁", 204, 210) +
            label("R₂", 324, 210) +
            label(quantity(v.u, "V"), 128, Y(v.u) - 8, "blue") +
            label(quantity(s.middle, "V", 2), 246, Y(s.middle) - 8, "blue") +
            label("0 V", 380, Y(0) - 8, "blue"),
        ) +
        readouts(
          ["Stromstärke", quantity(s.i, "A", 3)],
          ["Energie pro Coulomb an R₁", quantity(s.u1, "J", 2)],
          ["Energie pro Coulomb an R₂", quantity(s.u2, "J", 2)],
        )
      );
    }
    case "drei-widerstaende": {
      const s = threeResistors(v.mode, v.r3);
      const r = [THREE_R1, THREE_R2, v.r3];
      return (
        (v.mode === 1 ? mixedCircuit(v.r3) : circuit(THREE_U, r, v.mode === 0 ? "series" : "parallel")) +
        readouts(
          ...r.map((x, n): [string, string] => [
            `R${["₁", "₂", "₃"][n]} = ${fmt(x, 0)} Ω`,
            `${quantity(s.u[n], "V", 2)} · ${quantity(s.i[n], "A", 3)}`,
          ]),
          ["Strom aus der Quelle", quantity(s.total, "A", 3)],
        )
      );
    }
    case "leistungsbilanz": {
      const b = powerBalance(v.mode, v.r2);
      return (
        circuit(BALANCE_U, [10, v.r2], v.mode ? "parallel" : "series") +
        bars(
          "Leistungsbilanz",
          `Die Quelle gibt ${quantity(b.source, "W", 2)} ab; das ist die Summe aus ${quantity(b.p1, "W", 2)} und ${quantity(b.p2, "W", 2)}.`,
          [
            { label: "R₁", value: b.p1, text: quantity(b.p1, "W", 2), colour: "blue" },
            { label: "R₂", value: b.p2, text: quantity(b.p2, "W", 2), colour: "green" },
            { label: "Quelle", value: b.source, text: quantity(b.source, "W", 2), colour: "gold" },
          ],
          7.2,
        ) +
        readouts(
          ["R₁: U und I", `${quantity(b.u1, "V", 2)} · ${quantity(b.i1, "A", 3)}`],
          ["R₂: U und I", `${quantity(b.u2, "V", 2)} · ${quantity(b.i2, "A", 3)}`],
        )
      );
    }
    case "wirkungsgrad": {
      const useful = (v.pin * v.eta) / 100,
        waste = v.pin - useful;
      const k = 0.5;
      return (
        diagram(
          "Energieflussdiagramm",
          `Von ${quantity(v.pin, "W")} werden ${quantity(useful, "W")} genutzt; ${quantity(waste, "W")} gehen ungenutzt an die Umgebung.`,
          `<path class="ph9-gold" d="M30 100H230" style="stroke-width:${(k * v.pin).toFixed(1)}px"/>` +
            `<path class="ph9-blue" d="M230 ${100 - (k * waste) / 2}H420" style="stroke-width:${(k * useful).toFixed(1)}px"/>` +
            `<path class="ph9-pink" d="M230 ${100 + (k * useful) / 2}Q300 ${100 + (k * useful) / 2} 320 190" style="stroke-width:${(k * waste).toFixed(1)}px"/>` +
            label("aufgenommen", 40, 40, "gold") +
            label("genutzt", 360, 40, "blue") +
            label("ungenutzt", 330, 214, "pink"),
        ) +
        readouts(
          ["Genutzte Leistung", quantity(useful, "W")],
          ["Wirkungsgrad η", `${fmt(v.eta, 0)} %`],
          ["Aufgenommene Energie", quantity((v.pin * v.t) / 1000, "kWh", 3)],
          ["Genutzte Energie", quantity((useful * v.t) / 1000, "kWh", 3)],
        )
      );
    }
    case "fluoreszenz": {
      const ev = photonEnergy(LIGHT_NM[v.light]);
      const glows = excites(v.light);
      const colour = (["pink", "pink", "green", "blue", "muted"] as const)[v.light];
      return (
        diagram(
          "Leuchtfarbe im Licht einer Lampe",
          glows
            ? `Jedes Photon trägt ${quantity(ev, "eV", 2)}: genug für die Anregung. Die Farbe leuchtet grün.`
            : `Jedes Photon trägt nur ${quantity(ev, "eV", 2)}: zu wenig, egal wie viele Photonen ankommen.`,
          `<circle class="ph9-gold" cx="60" cy="110" r="22"/>` +
            label("Lampe", 38, 158) +
            Array.from({ length: v.bright }, (_, n) => arrow([90, 60 + n * 11], [280, 60 + n * 11], colour)).join("") +
            `<rect class="ph9-box ph9-ink" x="300" y="45" width="40" height="130" rx="4"/>` +
            (glows ? Array.from({ length: v.bright }, (_, n) => dot(370 + (n % 3) * 18, 60 + n * 11, "green", 5)).join("") : "") +
            label("Leuchtfarbe", 290, 196),
        ) +
        readouts(
          ["Energie eines Photons", quantity(ev, "eV", 2)],
          ["Nötig für die Anregung", quantity(DYE_THRESHOLD, "eV", 1)],
          ["Angeregte Farbstoffteilchen pro Sekunde (relativ)", glows ? fmt(v.bright, 0) : "0"],
        )
      );
    }
    case "spektrum":
      return spectrum(v.source);
    case "energiestufen": {
      const t = transition(v.from, v.to);
      return (
        levelDiagram(v.from, v.to) +
        readouts(
          ["Photonenenergie", t ? quantity(t.ev, "eV", 2) : "kein Photon"],
          ["Wellenlänge", t ? quantity(t.nm, "nm", 0) : "–"],
          ["Bereich", t ? spectralRegion(t.nm) : "–"],
        )
      );
    }
    case "atmosphaere":
      return atmosphereChart(v);
    case "temperatur":
      return (
        diagram(
          "Gasteilchen im Teilchenmodell",
          v.t === 0
            ? "Am absoluten Nullpunkt hätten die Teilchen im Modell keine Bewegungsenergie mehr."
            : `Bei ${quantity(v.t, "K", 0)} ist die mittlere kinetische Energie ${fmt(relativeKinetic(v.t), 2)}-mal so groß wie bei 300 K.`,
          particleBox(12, Math.sqrt(v.t / 300), 380, 40),
        ) +
        readouts(
          ["Absolute Temperatur", quantity(v.t, "K", 0)],
          ["Celsius-Temperatur", quantity(celsius(v.t), "°C", 2)],
          ["Mittlere kinetische Energie (300 K = 1)", fmt(relativeKinetic(v.t), 2)],
        )
      );
    case "teilchen": {
      const e = innerEnergy(v.n, v.theta),
        start = innerEnergy(20, 20);
      return (
        diagram(
          "Teilchen einer Probe",
          `${v.n} Teilchen bei ${quantity(v.theta, "°C", 0)}. Die Pfeile zeigen ihre Bewegung; ihre Abstände stehen für die potentielle Energie.`,
          particleBox(v.n, Math.sqrt((v.theta + 273.15) / 293.15), 380, 40),
        ) +
        bars(
          "Innere Energie in Modelleinheiten",
          `Innere Energie ${fmt(e.total, 1)} Modelleinheiten; die Startprobe hatte ${fmt(start.total, 1)}.`,
          [
            { label: "kinetisch", value: e.kinetic, text: fmt(e.kinetic, 1), colour: "gold" },
            { label: "potentiell", value: e.potential, text: fmt(e.potential, 1), colour: "blue" },
            { label: "innere Energie", value: e.total, text: fmt(e.total, 1), colour: "green" },
          ],
          70,
        )
      );
    }
    case "erwaermungskurve": {
      const s = heatingState(v.t);
      const X = (t: number) => 56 + 34 * t;
      const Y = (temp: number) => 166 - 1.2 * temp;
      const curve = Array.from({ length: 101 }, (_, n): Point => [X(n / 10), Y(heatingState(n / 10).temperature)]);
      const phaseText = {
        fest: "Eis wird wärmer",
        schmelzen: "Eis schmilzt",
        fluessig: "Wasser wird wärmer",
        sieden: "Wasser siedet",
      }[s.phase];
      return (
        diagram(
          "Erwärmungskurve von 100 g Eis",
          `Nach ${quantity(v.t, "min", 1)}: ${phaseText}, ${quantity(s.temperature, "°C", 1)}.`,
          line([56, 190], [56, 30], "ink") +
            line([56, 190], [420, 190], "ink") +
            [-20, 0, 50, 100].map((temp) => line([56, Y(temp)], [420, Y(temp)], "muted", true) + label(`${temp === -20 ? "−20" : temp} °C`, 6, Y(temp) + 4)).join("") +
            [0, 2, 4, 6, 8, 10].map((t) => label(`${t}`, X(t) - 4, 206)).join("") +
            label("Heizdauer in min", 300, 224) +
            path(curve, "blue") +
            dot(X(v.t), Y(s.temperature), "pink", 6),
        ) +
        readouts(
          ["Zugeführte Energie", quantity(s.energy, "kJ", 1)],
          ["Temperatur", quantity(s.temperature, "°C", 1)],
          ["Zustand", phaseText],
          ["Anteil Wasserdampf", `${fmt(100 * s.steam, 0)} %`],
        )
      );
    }
    case "gasdruck": {
      const p = gasPressure(v.n, v.v, v.t);
      return (
        diagram(
          "Gas in einem Behälter",
          `${v.n} Teilchen in ${quantity(v.v, "L")} bei ${quantity(v.t, "K", 0)}: Der Druck beträgt ${quantity(p, "bar", 2)}.`,
          particleBox(v.n, Math.sqrt(v.t / 300), 90 * v.v, 40) +
            label(`Druck: ${quantity(p, "bar", 2)}`, 40, 214, "pink"),
        ) +
        readouts(
          ["Druck", quantity(p, "bar", 2)],
          ["Volumen", quantity(v.v, "L")],
          ["Absolute Temperatur", quantity(v.t, "K", 0)],
        )
      );
    }
    case "druckaenderung": {
      const p = closedPressure(v.v, v.t);
      const length = 1.4 * v.v;
      const flow = v.valve ? (p > 1 + 1e-9 ? "out" : p < 1 - 1e-9 ? "in" : "none") : "closed";
      return (
        diagram(
          "Eingeschlossenes Gas mit Kolben und Ventil",
          flow === "closed"
            ? `Ventil zu. Im Gefäß herrschen ${quantity(p, "bar", 2)}, außen 1 bar.`
            : flow === "none"
              ? "Ventil offen. Innen und außen herrscht derselbe Druck; es strömt keine Luft."
              : `Ventil offen. Luft strömt ${flow === "out" ? "aus dem Gefäß nach außen" : "von außen in das Gefäß"}, vom höheren zum niedrigeren Druck.`,
          `<rect class="ph9-box ph9-ink" x="40" y="70" width="${length.toFixed(1)}" height="90" rx="4"/>` +
            `<rect class="ph9-fill ph9-muted" x="${(40 + length).toFixed(1)}" y="64" width="10" height="102"/>` +
            line([50 + length, 115], [440, 115], "ink") +
            label(quantity(p, "bar", 2), 52, 120, "pink") +
            line([40, 70], [40, 40], "ink") +
            label(v.valve ? "Ventil offen" : "Ventil zu", 46, 36, v.valve ? "green" : "muted") +
            (flow === "out" ? arrow([40, 60], [40, 16], "blue") : flow === "in" ? arrow([60, 18], [44, 58], "blue") : ""),
        ) +
        readouts(
          ["Volumen (Start = 100 %)", `${fmt(v.v, 0)} %`],
          ["Temperatur", `${fmt(v.t, 0)} K · ${fmt(celsius(v.t), 2)} °C`],
          ["Druck im Gefäß", quantity(p, "bar", 2)],
        )
      );
    }
    case "waermekapazitaet": {
      const dt = temperatureRise(v.e, v.material, v.m);
      const name = ["Wasser", "Aluminium", "Kupfer"][v.material];
      return (
        bars(
          "Temperaturerhöhung",
          `${quantity(v.e, "kJ")} erwärmen ${quantity(v.m, "kg", 1)} ${name} um ${quantity(dt, "K", 1)}.`,
          [{ label: name, value: dt, text: quantity(dt, "K", 1), colour: "pink" }],
          660,
          "lab-svg",
        ) +
        readouts(
          ["Spezifische Wärmekapazität", `${fmt(HEAT_CAPACITY[v.material], 2)} kJ/(kg · K)`],
          ["Temperaturerhöhung ΔT = ΔE / (c · m)", quantity(dt, "K", 1)],
        )
      );
    }
    case "waerme-arbeit": {
      const du = v.q + v.w;
      return bars(
        "Energiebilanz eines Körpers",
        du === 0
          ? "Die innere Energie bleibt gleich: Was hineinkommt, geht auch wieder hinaus."
          : `Die innere Energie ${du > 0 ? "steigt" : "sinkt"} um ${quantity(Math.abs(du), "kJ")}.`,
        [
          { label: "Wärme Q", value: v.q, text: quantity(v.q, "kJ"), colour: "pink" },
          { label: "Arbeit W", value: v.w, text: quantity(v.w, "kJ"), colour: "blue" },
          { label: "ΔU = Q + W", value: du, text: quantity(du, "kJ"), colour: "green" },
        ],
        60,
        "lab-svg",
      );
    }
    case "thermoskanne": {
      const l = flaskLosses(v.vacuum, v.mirror, v.lid);
      return (
        bars(
          "Energieverlust einer Kanne mit 1 kg heißem Tee",
          `Insgesamt ${quantity(l.total, "W", 1)} (Modellwerte). Von 90 °C auf 60 °C dauert es etwa ${fmt(l.hours, 1)} h.`,
          [
            { label: "Wärmeleitung", value: l.conduction, text: quantity(l.conduction, "W", 1), colour: "blue" },
            { label: "Konvektion", value: l.convection, text: quantity(l.convection, "W", 1), colour: "green" },
            { label: "Wärmestrahlung", value: l.radiation, text: quantity(l.radiation, "W", 1), colour: "gold" },
          ],
          15,
          "lab-svg",
        ) +
        readouts(
          ["Verlustleistung gesamt", quantity(l.total, "W", 1)],
          ["Abkühlung von 90 °C auf 60 °C", `${fmt(l.hours, 1)} h`],
        )
      );
    }
    case "treibhausversuch": {
      const a = jarRise(v.d, 0, v.t),
        b = jarRise(v.d, v.gas, v.t);
      const sample = (co2: number) => Array.from({ length: 21 }, (_, t): Point => [t, jarRise(v.d, co2, t)]);
      return (
        graph(
          "Temperaturerhöhung in zwei Gläsern",
          `Simulierte Beispielwerte nach ${quantity(v.t, "min", 0)}: Glas A +${fmt(a, 1)} K, Glas B +${fmt(b, 1)} K. Deine Messwerte nimmst du im Versuch selbst auf.`,
          "Zeit t in min",
          "Erwärmung in K",
          20,
          30,
          sample(v.gas),
          [v.t, b],
          sample(0),
        ) +
        readouts(
          ["Glas A (Luft)", `+${fmt(a, 1)} K`],
          [`Glas B (${v.gas ? "viel CO₂" : "Luft"})`, `+${fmt(b, 1)} K`],
          ["Unterschied B − A", quantity(b - a, "K", 1)],
        )
      );
    }
    case "strahlungsgleichgewicht": {
      const ts = surfaceTemperature(v.eps, v.s);
      const ground = SIGMA * ts ** 4;
      const absorbed = v.eps * ground;
      return (
        diagram(
          "Energieflüsse im Einschichtmodell",
          `Oberfläche ${fmt(celsius(ts), 1)} °C. Boden strahlt ${fmt(ground, 0)} W/m² ab; ${fmt(absorbed, 0)} W/m² nimmt die Atmosphäre auf, die Hälfte davon strahlt sie zurück.`,
          `<rect class="ph9-medium" x="20" y="80" width="420" height="40" rx="6"/>` +
            label("Atmosphäre", 26, 100) +
            line([20, 196], [440, 196], "ink") +
            label("Erdoberfläche", 26, 214) +
            arrow([70, 20], [70, 192], "gold") +
            label(`${fmt(v.s, 0)} W/m²`, 78, 40, "gold") +
            arrow([180, 192], [180, 20], "pink") +
            label(`${fmt(ground, 0)}`, 188, 170, "pink") +
            label(`${fmt((1 - v.eps) * ground, 0)} ins All`, 188, 36, "pink") +
            arrow([300, 82], [300, 20], "pink") +
            label(`${fmt(absorbed / 2, 0)} nach oben`, 308, 36, "pink") +
            arrow([390, 118], [390, 192], "pink") +
            label(`${fmt(absorbed / 2, 0)} zurück`, 330, 160, "pink"),
        ) +
        readouts(
          ["Oberflächentemperatur", `${fmt(celsius(ts), 1)} °C · ${fmt(ts, 1)} K`],
          ["Abstrahlung ins All gesamt", quantity((1 - v.eps / 2) * ground, "W/m²", 0)],
          ["Absorbierte Sonnenstrahlung", quantity(v.s, "W/m²", 0)],
        )
      );
    }
    case "argumentkette": {
      const ok = [v.cause === 0, v.mech === 0, v.effect === 0];
      const causeNote = [
        "Messungen zeigen mehr CO₂ in der Luft; es stammt vor allem aus der Verbrennung fossiler Energieträger.",
        "Wasserdampf aus Kühltürmen regnet nach wenigen Tagen aus; wie viel Wasserdampf die Luft hält, bestimmt vor allem ihre Temperatur.",
        "Die direkte Abwärme ist im weltweiten Mittel sehr klein gegenüber der zusätzlichen Gegenstrahlung.",
      ][v.cause];
      const mechNote = [
        "CO₂ absorbiert Infrarotstrahlung des Bodens und strahlt einen Teil zurück.",
        "CO₂ ist für sichtbares Licht durchlässig.",
        "CO₂ erzeugt in der Luft keine Energie durch eine Reaktion.",
      ][v.mech];
      const effectNote = [
        "Wärmeres Meerwasser dehnt sich aus; der Meeresspiegel steigt.",
        "Die Ozonschicht hängt nicht von dieser Erwärmung ab.",
        "Mehr Reflexion würde die Erde kühlen, nicht erwärmen.",
      ][v.effect];
      const box = (x: number, text: string, fits: boolean) =>
        `<rect class="ph9-box ph9-${fits ? "green" : "pink"}" x="${x}" y="70" width="120" height="70" rx="8"/>` +
        label(fits ? "✓ schlüssig" : "✗ prüfen", x + 10, 110, fits ? "green" : "pink") +
        label(text, x + 10, 60);
      return (
        diagram(
          "Argumentationskette",
          `${causeNote} ${mechNote} ${effectNote}`,
          box(20, "Ursache", ok[0]) +
            arrow([142, 105], [168, 105], "ink") +
            box(170, "Mechanismus", ok[1]) +
            arrow([292, 105], [318, 105], "ink") +
            box(320, "Folge", ok[2]),
        ) +
        readouts(["Ursache", causeNote], ["Mechanismus", mechNote], ["Folge", effectNote])
      );
    }
    case "einsparung": {
      const e = yearlyEnergy(v.p, v.h);
      return (
        bars(
          "Energiebedarf in einem Jahr",
          `${quantity(v.p, "W")} an ${v.h} h pro Tag: ${quantity(e, "kWh", 2)} im Jahr.`,
          [
            { label: "pro Tag (Wh)", value: v.p * v.h, text: `${fmt(v.p * v.h, 0)} Wh`, colour: "blue" },
            { label: "pro Jahr (kWh)", value: e, text: quantity(e, "kWh", 2), colour: "gold" },
          ],
          480,
          "lab-svg",
        ) +
        readouts(
          ["Energie pro Jahr", quantity(e, "kWh", 2)],
          ["In Megajoule", quantity(e * 3.6, "MJ", 1)],
        )
      );
    }
    case "ozean": {
      const e = oceanEnergy(v.d, v.dt),
        rise = oceanRise(v.d, v.dt);
      const h = 0.15 * v.d;
      return (
        diagram(
          "Wassersäule unter 1 m² Meeresoberfläche",
          `${quantity(v.d, "m", 0)} Wasser um ${quantity(v.dt, "K", 1)} erwärmen: ${quantity(e, "MJ", 1)}. Die Säule dehnt sich um ${quantity(rise, "cm", 1)} aus.`,
          `<rect class="ph9-medium" x="160" y="30" width="80" height="${h.toFixed(1)}"/>` +
            rect(160, 30, 80, h, "blue") +
            line([140, 30], [260, 30], "ink") +
            label("Meeresoberfläche", 270, 34) +
            label(`${fmt(v.d, 0)} m tief`, 270, 30 + h / 2) +
            line([160, 30 + 150], [240, 30 + 150], "muted", true) +
            label("1000 m", 270, 184, "muted"),
        ) +
        readouts(
          ["Energie pro m²", quantity(e, "MJ", 1)],
          ["Damit ließe sich die Luftsäule darüber (rund 10 MJ pro K) erwärmen um", quantity(e / 10, "K", 1)],
          ["Anstieg durch Ausdehnung", quantity(rise, "cm", 1)],
        )
      );
    }
    case "rueckkopplung": {
      const steps = feedbackSteps(v.dt0, v.f, 5);
      const total = feedbackTotal(v.dt0, v.f);
      return bars(
        "Erwärmung durch Anstoß und Rückkopplung",
        `Anstoß ${quantity(v.dt0, "K", 1)}; die Balken zeigen die ersten vier Runden. Mit dem Faktor ${fmt(v.f, 1)} nähert sich die Erwärmung nach unendlich vielen Runden dem Grenzwert ${quantity(total, "K", 2)}.`,
        [
          ...steps.map((value, n) => ({
            label: n ? `Runde ${n}` : "Anstoß",
            value,
            text: fmt(value, 2),
            colour: (n ? "gold" : "blue") as "gold" | "blue",
          })),
          { label: "Grenzwert", value: total, text: fmt(total, 2), colour: "pink" },
        ],
        5,
        "lab-svg",
      );
    }
    case "fingerabdruck": {
      const entry = FINGERPRINTS[v.hyp][v.test];
      return (
        diagram(
          "Vorhersage und Beobachtung",
          `${entry.prediction} ${OBSERVATIONS[v.test]} ${entry.fits ? "Das passt zusammen." : "Das widerspricht der Beobachtung."}`,
          `<rect class="ph9-box ph9-blue" x="20" y="50" width="190" height="110" rx="8"/>` +
            label("Vorhersage der Hypothese", 30, 40, "blue") +
            `<rect class="ph9-box ph9-green" x="250" y="50" width="190" height="110" rx="8"/>` +
            label("Beobachtung", 260, 40, "green") +
            label(entry.fits ? "✓ passt" : "✗ passt nicht", 180, 196, entry.fits ? "green" : "pink") +
            label(["Stärkere Sonne", "Mehr Treibhausgase", "Ozean gibt Wärme ab"][v.hyp], 30, 105) +
            label(["Stratosphäre", "Infrarot im CO₂-Bereich", "Energie im Ozean"][v.test], 260, 105),
        ) +
        readouts(["Vorhersage", entry.prediction], ["Beobachtung", OBSERVATIONS[v.test]])
      );
    }
    case "daemmung": {
      const wall = wallFlux(v.d),
        win = windowFlux();
      return (
        bars(
          "Wärmeströme bei 20 K Temperaturunterschied",
          `10 m² Mauer mit ${quantity(v.d, "cm", 0)} Dämmung: ${quantity(wall, "W", 1)}.${v.window ? ` Das Fenster lässt ${quantity(win, "W", 0)} durch.` : ""}`,
          [
            { label: "Wand", value: wall, text: quantity(wall, "W", 1), colour: "blue" },
            ...(v.window ? [{ label: "Fenster", value: win, text: quantity(win, "W", 0), colour: "gold" as const }] : []),
            { label: "gesamt", value: wall + (v.window ? win : 0), text: quantity(wall + (v.window ? win : 0), "W", 1), colour: "pink" },
          ],
          540,
          "lab-svg",
        ) +
        readouts(
          ["Wärmewiderstand Mauerwerk", "0,04 K/W"],
          ["Wärmewiderstand Dämmung", quantity(v.d / 100 / 0.4, "K/W", 3)],
          ["Wärmestrom durch die Wand", quantity(wall, "W", 1)],
          ["Fenster (Modellwert)", "1 W pro m² und Kelvin"],
        )
      );
    }
  }
}

export const controlValue = (
  kind: ModelKind,
  key: string,
  value: number,
): string => {
  const unit = PARAMS[kind].find((p) => p.key === key)?.unit;
  return unit ? quantity(value, unit) : fmt(value, 2);
};

export function renderModelOutput(kind: ModelKind, values: ModelState): string {
  return `<div class="model-output">${modelBody(kind, values)}</div>`;
}

export function renderModel(
  lesson: Lesson,
  reached: string[],
  state: ModelState,
): string {
  const kind = lesson.model;
  const v = modelValues(kind, state);
  const goals = MODEL_SCENARIOS[kind];
  return `<section class="panel exploration"><div class="panel-heading"><span class="eyebrow">MODELLLABOR</span><span class="done-mark" role="status">${reached.length} / ${goals.length} Ziele</span></div>
  <h2>Verändern und beobachten</h2><ul class="lab-goals">${goals
    .map(
      (goal) =>
        `<li>${reached.includes(goal.id) ? "✓ Erreicht" : "○ Offen"} · ${esc(goal.label)}</li>`,
    )
    .join("")}</ul>
  <div class="model-controls">${PARAMS[kind]
    .map((p) =>
      p.options
        ? `<fieldset class="control"><legend>${esc(p.label)}</legend><div class="segmented">${p.options
            .map(
              (option, i) =>
                `<button type="button" data-model-choice="${p.key}" data-value="${i}" aria-pressed="${v[p.key] === i}">${esc(option)}</button>`,
            )
            .join("")}</div></fieldset>`
        : `<label class="control"><span class="control-head"><span>${esc(p.label)}</span><output data-value-for="${p.key}">${esc(controlValue(kind, p.key, v[p.key]))}</output></span><input type="range" data-model-range="${p.key}" min="${p.min}" max="${p.max}" step="${p.step}" value="${v[p.key]}"></label>`,
    )
    .join("")}</div>
  ${renderModelOutput(kind, v)}</section>`;
}
