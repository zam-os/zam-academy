import {
  ALKANE_NAMES,
  alkaneCombustion,
  alkaneFormula,
  ANIONS,
  BALANCES,
  BOND_REACTIONS,
  CALORIMETER_SETUPS,
  calorimeterDeltaT,
  CATIONS,
  co2ForEnergy,
  CONTENT_SAMPLES,
  detectedSpecies,
  displayMass,
  EQUATION_REACTIONS,
  fieldForMass,
  FUELS,
  fmtSigned,
  fmtTemp,
  GAS_REACTIONS,
  gasReactionResult,
  heatingCurveTemp,
  INDICATOR_SAMPLES,
  indicatorGroup,
  ION_REAGENTS,
  ION_TABLE,
  ionLabel,
  lindeFractionation,
  MASS_SPEC_SAMPLES,
  mixtureKind,
  NONMETAL_PAIRS,
  PARTICLE_SPECIES,
  PHASE_SUBSTANCES,
  PHASES,
  PSE,
  saltFormulaCounts,
  SEPARATION_METHODS,
  SEPARATION_MIXTURES,
  STOICH_REACTIONS,
  SUBSTANCES,
  stateOfMatter,
  VM_NORM,
  WEIGH_GASES,
  weighedGasMass,
  weighedRatio,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabKind, LabValues, ReadoutValues } from "../model/types";
import { EXPERIMENTS, lindeAirTemp, MODEL_BENCH } from "./definitions";
import {
  arrow,
  circle,
  clamp,
  clipped,
  handle,
  line,
  open,
  Plot,
  path,
  rect,
  text,
  type LabView,
} from "./svg";

/** Element colours of the drawings (CSS classes lab-atom-*), so one atom kind always looks the same. */
const ATOM_CLASS: Record<string, string> = {
  H: "lab-atom-h",
  O: "lab-atom-o",
  C: "lab-atom-c",
  N: "lab-atom-n",
  Cl: "lab-atom-cl",
  S: "lab-atom-s",
  Fe: "lab-atom-fe",
  Na: "lab-atom-na",
  Mg: "lab-atom-metal",
  Cu: "lab-atom-cu",
  F: "lab-atom-cl",
  P: "lab-atom-p",
};

const atom = (x: number, y: number, label: string, cls = "lab-fill-a", radius = 20) =>
  circle(x, y, radius, cls) + text(x, y + 5, label, "lab-atom-label", "middle");

/** A drawn atom in its element colour. */
const el = (x: number, y: number, symbol: string, radius = 16) =>
  atom(x, y, symbol, ATOM_CLASS[symbol] ?? "lab-atom-x", radius);

/** A diatomic molecule of two touching atoms. */
const di = (x: number, y: number, a: string, b: string, radius = 13) =>
  el(x - radius * 0.8, y, a, radius) + el(x + radius * 0.8, y, b, radius);

/** A test tube with content height 0..1 and a colour class for the liquid. */
function tube(x: number, y: number, h: number, fill: number, liquidCls: string, label = ""): string {
  const w = 46;
  const liquidTop = y + h - h * fill;
  return (
    path(
      `M ${x - w / 2} ${y} V ${y + h - w / 2} A ${w / 2} ${w / 2} 0 0 0 ${x + w / 2} ${y + h - w / 2} V ${y}`,
      "lab-glass",
    ) +
    (fill > 0
      ? path(
          `M ${x - w / 2 + 3} ${liquidTop} V ${y + h - w / 2} A ${w / 2 - 3} ${w / 2 - 3} 0 0 0 ${x + w / 2 - 3} ${y + h - w / 2} V ${liquidTop} Z`,
          liquidCls,
        )
      : "") +
    (label ? text(x, y - 10, label, "lab-text-small", "middle") : "")
  );
}

/** A Bunsen burner flame with a colour class. */
function flame(x: number, y: number, cls: string, scale = 1): string {
  const s = scale;
  return (
    rect(x - 16 * s, y, 32 * s, 60 * s, "lab-shape-2", 'rx="5"') +
    path(
      `M ${x} ${y - 120 * s} Q ${x + 38 * s} ${y - 54 * s} ${x + 18 * s} ${y} H ${x - 18 * s} Q ${x - 38 * s} ${y - 54 * s} ${x} ${y - 120 * s} Z`,
      cls,
    ) +
    path(
      `M ${x} ${y - 60 * s} Q ${x + 16 * s} ${y - 26 * s} ${x + 8 * s} ${y} H ${x - 8 * s} Q ${x - 16 * s} ${y - 26 * s} ${x} ${y - 60 * s} Z`,
      "lab-flame-core",
    )
  );
}

const caption = (content: string) => text(260, 326, content, "lab-text-small", "middle");

function drawExperiment(kind: LabKind, v: LabValues): string {
  const experiment = EXPERIMENTS[kind];
  if (!experiment) return "";
  const current = experiment.cases[v.case];
  const correct = v.prediction - 1 === current.answer;
  const title = current.name.length > 60 ? `${current.name.slice(0, 58)}…` : current.name;
  const icons: Partial<Record<LabKind, string>> = {
    ghs: "⚠️",
    erkenntnisweg: "🔬",
    quellencheck: "📰",
    nachweise: "🧪",
    reaktionsmerkmale: "🔥",
  };
  // One step per option, the prediction highlighted, the right one marked after the run.
  const n = experiment.options.length;
  const gap = Math.min(78, 430 / n);
  const x0 = 260 - ((n - 1) * gap) / 2;
  let chips = "";
  experiment.options.forEach((_, i) => {
    const x = x0 + i * gap;
    const chosen = v.prediction - 1 === i;
    const right = v.observed === 1 && current.answer === i;
    const cls = right ? "lab-fill-ok-strong" : chosen ? "lab-fill-b-strong" : "lab-chip";
    chips += circle(x, 214, 20, cls) + text(x, 220, String(i + 1), "lab-atom-label", "middle");
  });
  return (
    rect(30, 40, 460, 128, "lab-box", 'rx="18"') +
    text(66, 112, icons[kind] ?? "🧪", "lab-emoji-big", "middle") +
    text(104, 84, `Fall ${v.case + 1}`, "lab-text-muted", "start") +
    text(104, 112, title, "lab-text", "start") +
    text(
      104,
      144,
      v.observed ? (correct ? "✓ Vermutung bestätigt" : "↻ Vermutung überprüfen") : "1. Vermutung wählen · 2. Modellversuch starten",
      v.observed ? (correct ? "lab-text-ok" : "lab-text-bad") : "lab-text-small",
      "start",
    ) +
    text(260, 188, "Antwortmöglichkeiten (Nummer wie in der Auswahl)", "lab-text-small", "middle") +
    chips +
    caption(v.observed ? "Lies die Auswertung unter der Zeichnung." : "Grün markiert nach dem Versuch die richtige Antwort.")
  );
}

const ENERGY_PLOT = new Plot(0, 10, 0, 170, { x: 58, y: 20, w: 430, h: 286 });
const BOIL_PLOT = new Plot(0, 12, 15, 118, { x: 58, y: 20, w: 430, h: 286 });
const KAT_PLOT = new Plot(0, 10, 0, 10, { x: 60, y: 40, w: 300, h: 230 });

function draw(kind: LabKind, v: LabValues, _r: ReadoutValues): string {
  if (EXPERIMENTS[kind]) return drawExperiment(kind, v);

  switch (kind) {
    case "modellgrenzen": {
      const { fits } = MODEL_BENCH;
      const names = ["Teilchenmodell", "Dalton", "Elektronengas", "Kern-Hülle"];
      const ok = fits[v.phenomenon].includes(v.model);
      let out = "";
      names.forEach((n, idx) => {
        const x = 78 + idx * 122;
        const selected = idx === v.model;
        const fit = fits[v.phenomenon].includes(idx);
        out += rect(x - 54, 64, 108, 122, selected ? (fit ? "lab-fill-ok-strong" : "lab-fill-bad") : "lab-box", 'rx="14"');
        // a tiny pictogram of each model
        if (idx === 0) out += circle(x - 16, 108, 9, "lab-atom-x") + circle(x + 4, 120, 9, "lab-atom-x") + circle(x + 18, 100, 9, "lab-atom-x");
        if (idx === 1) out += el(x - 14, 112, "C", 11) + el(x + 14, 112, "O", 11);
        if (idx === 2) {
          for (let i = 0; i < 3; i++) out += circle(x - 22 + i * 22, 112, 9, "lab-cation");
          out += circle(x - 11, 100, 3.5, "lab-electron") + circle(x + 11, 124, 3.5, "lab-electron") + circle(x + 26, 96, 3.5, "lab-electron");
        }
        if (idx === 3) out += circle(x, 112, 22, "lab-orbit") + circle(x, 112, 5, "lab-cation") + circle(x + 22, 112, 3.5, "lab-electron");
        out += text(x, 160, n, "lab-text-small", "middle");
        out += text(x, 178, fit ? "erklärt es" : "Grenze", fit ? "lab-text-ok" : "lab-text-muted", "middle");
        if (idx < 3) out += arrow(x + 56, 125, x + 66, 125, "lab-axis", 1.6);
      });
      out += text(260, 228, MODEL_BENCH.phenomena[v.phenomenon], "lab-text", "middle");
      out += text(
        260,
        258,
        ok ? (v.model === fits[v.phenomenon][0] ? "Einfachstes passendes Modell gewählt" : "Passt – aber ein einfacheres reicht") : "Dieses Modell stößt hier an seine Grenze",
        ok ? "lab-text-ok" : "lab-text-bad",
        "middle",
      );
      return out + caption("Modelle werden weiterentwickelt, wenn ein Phänomen nicht mehr erklärbar ist.");
    }

    case "kenngroessen": {
      const s = SUBSTANCES[v.sample];
      const mass = s.density * v.vol;
      const waterTop = 250 - v.vol * 3.0;
      return (
        rect(90, 65, 96, 215, "lab-glass-box", 'rx="8"') +
        rect(94, waterTop, 88, 280 - waterTop, s.magnetic ? "lab-atom-fe" : "lab-fill-a-strong", 'rx="4"') +
        line(90, 280, 186, 280, "lab-axis") +
        text(138, 48, `V = ${v.vol} cm³`, "lab-text", "middle") +
        handle("vol", 138, waterTop, "Volumen V einstellen") +
        rect(280, 225, 170, 36, "lab-shape-2", 'rx="8"') +
        rect(300, 212, 130, 13, "lab-axis-fill", 'rx="4"') +
        rect(322, 150, 86, 62, "lab-fill-b-strong", 'rx="8"') +
        text(365, 188, s.formula, "lab-text-big", "middle") +
        text(365, 250, `m = ${fmt(mass, 1)} g`, "lab-text", "middle") +
        (s.magnetic ? rect(440, 140, 26, 70, "lab-magnet", 'rx="5"') + text(453, 130, "N S", "lab-text-small", "middle") : "") +
        caption(`ρ = m / V = ${fmt(s.density, 2)} g/cm³ · ${s.name}`)
      );
    }

    case "siedekurve": {
      const f = (t: number) => heatingCurveTemp(v.salt, t);
      const pure = (t: number) => heatingCurveTemp(0, t);
      const curT = f(v.time);
      const pt = BOIL_PLOT.P(v.time, curT);
      return (
        `<defs>${BOIL_PLOT.clip("boil-clip")}</defs>` +
        BOIL_PLOT.grid(2, 2, "t / min", "ϑ / °C", 20, 20) +
        clipped("boil-clip", (v.salt > 0 ? BOIL_PLOT.graph(pure, "lab-curve-dashed") : "") + BOIL_PLOT.graph(f, "lab-curve")) +
        circle(pt.x, pt.y, 6, "lab-fill-b-strong") +
        handle("time", pt.x, pt.y, "Erhitzungsdauer t ziehen") +
        text(
          275,
          44,
          v.salt === 0 ? `Reines Wasser: ${fmt(curT, 1)} °C (Haltepunkt 100 °C)` : `Salzlösung (${v.salt} %): ${fmt(curT, 1)} °C (Siedebereich)`,
          "lab-text-small",
          "middle",
        )
      );
    }

    case "teilchenmodell": {
      const sub = PHASE_SUBSTANCES[v.substance];
      const st = stateOfMatter(sub, v.temp);
      const mercY = 270 - ((v.temp + 100) / 240) * 190;
      const cls = ["lab-atom-o", "lab-atom-n", "lab-atom-p", "lab-atom-c"][v.substance];
      let particles = "";
      if (st === "fest") {
        for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) particles += circle(145 + c * 32, 165 + r * 32, 13, cls);
      } else if (st === "flüssig") {
        const pts = [
          [130, 220], [162, 226], [195, 218], [228, 225], [260, 220], [290, 226],
          [145, 250], [178, 248], [212, 252], [246, 247], [278, 251],
          [160, 276], [196, 275], [230, 277], [265, 275],
        ];
        for (const [x, y] of pts) particles += circle(x, y, 13, cls);
      } else {
        const pts = [
          [118, 95], [205, 82], [292, 104], [154, 152], [256, 146],
          [125, 228], [222, 215], [302, 238], [176, 272], [275, 276],
        ];
        for (const [x, y] of pts) particles += circle(x, y, 12, cls) + arrow(x + 13, y - 6, x + 28, y - 15, "lab-axis", 1.5);
      }
      return (
        rect(96, 56, 236, 244, "lab-glass-box", 'rx="14"') +
        particles +
        text(214, 324, `${sub.name}: ${st}`, "lab-text", "middle") +
        rect(406, 68, 20, 210, "lab-glass-box", 'rx="10"') +
        rect(410, mercY, 12, 282 - mercY, "lab-thermo", 'rx="6"') +
        circle(416, 284, 16, "lab-thermo") +
        handle("temp", 416, mercY, "Temperatur ϑ ziehen") +
        text(416, 48, fmtTemp(v.temp), "lab-text", "middle")
      );
    }

    case "gemischarten": {
      const kind = mixtureKind(PHASES[v.dispersed], PHASES[v.medium], v.homogeneous === 1);
      const mediumCls = ["lab-mix-solid", "lab-mix-liquid", "lab-mix-gas"][v.medium];
      const dotCls = ["lab-atom-s", "lab-atom-o", "lab-atom-h"][v.dispersed];
      let dots = "";
      if (v.homogeneous === 1) {
        for (let i = 0; i < 30; i++) {
          const x = 92 + ((i * 53) % 180);
          const y = 92 + ((i * 37) % 170);
          dots += circle(x, y, 5, dotCls);
        }
      } else {
        const blobs = [[120, 120], [220, 110], [150, 210], [250, 220], [190, 165]];
        for (const [x, y] of blobs) {
          dots += circle(x, y, 22, dotCls);
        }
      }
      return (
        rect(78, 76, 210, 200, mediumCls, 'rx="16"') +
        dots +
        text(183, 60, `${PHASES[v.dispersed]} in ${PHASES[v.medium]}`, "lab-text", "middle") +
        rect(318, 110, 170, 120, kind ? "lab-fill-ok-strong" : "lab-box", 'rx="14"') +
        text(403, 156, kind ? kind.name : "kein Name", "lab-text-big", "middle") +
        text(403, 184, kind ? (kind.homogeneous ? "homogen" : "heterogen") : "–", "lab-text-small", "middle") +
        text(403, 208, kind ? kind.example.split(",")[0] : "", "lab-text-small", "middle") +
        caption(v.homogeneous ? "Homogen: einheitlich, keine Bestandteile erkennbar" : "Heterogen: Bestandteile sind (mit Mikroskop) erkennbar")
      );
    }

    case "trennwerkstatt": {
      const ok = SEPARATION_MIXTURES[v.mixture].method === v.method;
      const m = v.method;
      let apparatus = "";
      if (m === 0) apparatus = path("M150 110 L230 110 L190 170 Z", "lab-filter") + tube(190, 186, 90, 0.5, ok ? "lab-sol-clear" : "lab-sol-murky");
      if (m === 1) apparatus = rect(140, 190, 100, 40, "lab-glass-box", 'rx="10"') + flame(190, 250, "lab-flame-blue", 0.4) + (ok ? text(190, 182, "Salz bleibt zurück", "lab-text-small", "middle") : "");
      if (m === 2)
        apparatus =
          circle(160, 210, 34, "lab-glass-box") +
          line(184, 186, 280, 140, "lab-tube") +
          rect(216, 150, 60, 14, "lab-cooler", 'rx="6"') +
          tube(296, 160, 90, ok ? 0.4 : 0.15, "lab-fill-a-strong") +
          flame(160, 270, "lab-flame-blue", 0.35);
      if (m === 3) {
        apparatus = rect(150, 86, 90, 200, "lab-paper", 'rx="4"') + rect(140, 250, 110, 36, "lab-fill-a", 'rx="6"');
        if (ok) apparatus += circle(195, 130, 10, "lab-dye-blue") + circle(195, 170, 10, "lab-dye-red") + circle(195, 210, 10, "lab-dye-yellow");
        else apparatus += circle(195, 240, 12, "lab-dye-black");
      }
      if (m === 4) apparatus = tube(190, 110, 150, 0.6, ok ? "lab-tea" : "lab-sol-clear") + circle(180, 220, 8, "lab-leaf") + circle(200, 236, 8, "lab-leaf");
      return (
        rect(30, 40, 300, 268, "lab-box", 'rx="18"') +
        apparatus +
        text(180, 66, SEPARATION_METHODS[m].name, "lab-text", "middle") +
        rect(350, 92, 140, 150, ok ? "lab-fill-ok-strong" : "lab-box", 'rx="14"') +
        text(420, 132, ok ? "✓ getrennt" : "✗ vermischt", ok ? "lab-text-ok" : "lab-text-bad", "middle") +
        text(420, 162, `Gemisch ${v.mixture + 1}`, "lab-text-small", "middle") +
        text(420, 186, SEPARATION_METHODS[m].principle.split(" ")[0], "lab-text-small", "middle") +
        caption(ok ? "Das Trennprinzip passt zur unterschiedlichen Stoffeigenschaft." : "Wähle das Verfahren mit dem passenden Unterschied.")
      );
    }

    case "nachweise":
      return "";

    case "linde": {
      const liquid = v.cycles === 6 && v.preclean === 1;
      const blocked = v.preclean === 0 && v.cycles >= 2;
      const f = lindeFractionation(v.temp);
      const handleY = clamp(268 - ((v.temp + 205) / 30) * 200, 68, 268);
      let loop = "";
      const steps = ["verdichten", "kühlen", "entspannen"];
      steps.forEach((s, i) => {
        const x = 70 + i * 92;
        loop += rect(x - 38, 70, 76, 44, i === 2 ? "lab-fill-a-strong" : "lab-box", 'rx="10"') + text(x, 97, s, "lab-text-small", "middle");
        if (i < 2) loop += arrow(x + 40, 92, x + 52, 92, "lab-axis", 1.6);
      });
      loop += path("M 254 114 Q 254 150 160 150 Q 70 150 70 116", "lab-curve-dashed");
      return (
        loop +
        text(160, 178, blocked ? "❄ Rohre vereisen!" : liquid ? "flüssige Luft" : `Luft: ${fmtTemp(lindeAirTemp(v.cycles))}`, blocked ? "lab-text-bad" : "lab-text", "middle") +
        tube(160, 196, 100, liquid ? 0.6 : 0, "lab-fill-a-strong", "") +
        text(160, 316, `Durchläufe: ${v.cycles} von 6`, "lab-text-small", "middle") +
        rect(320, 48, 120, 244, "lab-glass-box", 'rx="22"') +
        (liquid
          ? text(380, 96, `N₂: ${f.n2}`, "lab-text-small", "middle") +
            text(380, 172, `Ar: ${f.ar}`, "lab-text-small", "middle") +
            text(380, 252, `O₂: ${f.o2}`, "lab-text-small", "middle") +
            line(470, 68, 470, 268, "lab-axis") +
            handle("temp", 470, handleY, "Kolonnentemperatur ϑ ziehen") +
            text(470, 46, fmtTemp(v.temp), "lab-text-small", "middle")
          : text(380, 172, "Kolonne leer", "lab-text-small", "middle"))
      );
    }

    case "gehalt": {
      const s = CONTENT_SAMPLES[v.sample];
      const b = BALANCES[v.balance];
      const shown = displayMass((s.wPercent / 100) * v.mass, b.resolution);
      const digits = b.resolution >= 1 ? 0 : b.resolution >= 0.1 ? 1 : 2;
      return (
        tube(100, 90, 150, Math.min(0.9, v.mass / 110), "lab-fill-a-strong", `${v.mass} g Lösung`) +
        arrow(140, 170, 200, 170, "lab-axis") +
        text(170, 158, "eindampfen", "lab-text-small", "middle") +
        rect(210, 150, 90, 40, "lab-glass-box", 'rx="12"') +
        circle(240, 176, 6, "lab-ppt-white") + circle(258, 180, 5, "lab-ppt-white") + circle(272, 175, 6, "lab-ppt-white") +
        flame(255, 250, "lab-flame-blue", 0.35) +
        rect(330, 200, 160, 50, "lab-shape-2", 'rx="10"') +
        rect(350, 210, 120, 30, "lab-display", 'rx="6"') +
        text(410, 231, `${fmt(shown, digits)} g`, "lab-display-text", "middle") +
        text(410, 272, b.name.split(" (")[0], "lab-text-small", "middle") +
        text(410, 120, `w = ${fmt(v.mass ? (shown / v.mass) * 100 : 0, 2)} %`, "lab-text-big", "middle") +
        text(410, 146, `wahr: ${fmt(s.wPercent, 1)} %`, "lab-text-small", "middle") +
        caption("w(Reinstoff) = m(Reinstoff) / m(Gemisch)")
      );
    }

    case "indikator": {
      const s = INDICATOR_SAMPLES[v.sample];
      const cls = v.added ? s.css : "lab-sol-clear";
      const order = ["stark sauer", "sauer", "neutral", "basisch", "stark basisch"];
      const scaleCls = ["lab-ind-red", "lab-ind-pink", "lab-ind-violet", "lab-ind-blue", "lab-ind-yellow"];
      let scale = "";
      order.forEach((name, i) => {
        scale += rect(250 + i * 46, 230, 44, 30, scaleCls[i], 'rx="4"');
        if (v.added && s.kind === name) scale += rect(248 + i * 46, 228, 48, 34, "lab-select", 'rx="6"');
      });
      return (
        tube(130, 70, 200, 0.7, cls, s.name.split(" (")[0]) +
        (v.added ? "" : text(130, 300, "Indikator zugeben!", "lab-text-small", "middle")) +
        text(365, 120, v.added ? indicatorGroup(s.kind) : "?", "lab-text-big", "middle") +
        text(365, 150, v.added ? `Farbe: ${s.colour}` : "farblose Lösung", "lab-text-small", "middle") +
        scale +
        text(250, 280, "sauer", "lab-text-small", "start") +
        text(365, 280, "neutral", "lab-text-small", "middle") +
        text(480, 280, "basisch", "lab-text-small", "end") +
        caption("Farbskala von Rotkohlsaft (Blaukraut)")
      );
    }

    case "reaktionsmerkmale":
      return "";

    case "energiediagramm": {
      const peakUncat = Math.max(v.ee, v.ep) + v.ea;
      const peakCat = Math.max(v.ee, v.ep) + v.ea / 2;
      const profile = (peak: number) => (x: number) => {
        if (x <= 2) return v.ee;
        if (x >= 8) return v.ep;
        const u = (x - 2) / 6;
        const base = v.ee + (v.ep - v.ee) * (3 * u * u - 2 * u * u * u);
        const bump = (peak - Math.max(v.ee, v.ep) + Math.abs(v.ep - v.ee) * 0.5) * Math.sin(Math.PI * u) ** 2;
        return base + bump;
      };
      const pProd = ENERGY_PLOT.P(9, v.ep);
      const exo = v.ep < v.ee;
      return (
        `<defs>${ENERGY_PLOT.clip("en-clip")}</defs>` +
        ENERGY_PLOT.grid(2, 2, "Reaktionsverlauf", "Eᵢ / kJ", 20, 40, false) +
        clipped("en-clip", ENERGY_PLOT.graph(profile(peakUncat), "lab-curve") + (v.cat === 1 ? ENERGY_PLOT.graph(profile(peakCat), "lab-curve-2") : "")) +
        (v.ep !== v.ee ? arrow(ENERGY_PLOT.X(9.6), ENERGY_PLOT.Y(v.ee), ENERGY_PLOT.X(9.6), ENERGY_PLOT.Y(v.ep), exo ? "lab-side-ok" : "lab-side-b", 2.5) : "") +
        handle("ep", pProd.x, pProd.y, "Innere Energie der Produkte ziehen") +
        text(108, ENERGY_PLOT.Y(v.ee) - 8, `Edukte (${v.ee} kJ)`, "lab-text-small", "middle") +
        text(410, ENERGY_PLOT.Y(v.ep) - 8, `Produkte (${v.ep} kJ)`, "lab-text-small", "middle") +
        text(275, 38, `ΔEᵢ = ${fmtSigned(v.ep - v.ee, 0, "kJ")} · E_A = ${v.cat === 1 ? v.ea / 2 : v.ea} kJ`, "lab-text-small", "middle")
      );
    }

    case "katalyse": {
      const plot = KAT_PLOT;
      const eas = [[6, 2], [8, 4], [7, 1]][v.rx];
      const ea = v.cat ? eas[1] : eas[0];
      const runs = v.supply >= ea;
      const hill = (h: number) => (x: number) => (x < 2 || x > 8 ? (x > 8 ? 0.5 : 2) : 2 + (0.5 - 2) * ((x - 2) / 6) + h * Math.sin((Math.PI * (x - 2)) / 6));
      const ballY = plot.Y(2 + Math.min(v.supply, ea));
      return (
        `<defs>${plot.clip("kat-clip")}</defs>` +
        plot.grid(2, 1, "Reaktionsverlauf", "Energie", 2, 1, false) +
        clipped("kat-clip", plot.graph(hill(eas[0]), "lab-curve") + (v.cat ? plot.graph(hill(eas[1]), "lab-curve-2") : "")) +
        circle(plot.X(runs ? 9 : 2.6), runs ? plot.Y(0.5) - 10 : ballY - 10, 10, runs ? "lab-fill-ok-strong" : "lab-fill-b-strong") +
        handle("supply", plot.X(1.2), plot.Y(2 + v.supply), "Zugeführte Energie ziehen") +
        rect(380, 70, 120, 60, v.cat ? "lab-fill-ok-strong" : "lab-box", 'rx="12"') +
        text(440, 96, v.cat ? "mit Katalysator" : "ohne", "lab-text-small", "middle") +
        text(440, 118, `E_A = ${ea}`, "lab-text", "middle") +
        rect(380, 150, 120, 60, runs ? "lab-fill-ok-strong" : "lab-fill-bad", 'rx="12"') +
        text(440, 186, runs ? "läuft ab" : "läuft nicht", "lab-text", "middle") +
        text(440, 236, `zugeführt: ${v.supply}`, "lab-text-small", "middle") +
        caption("Ein Katalysator senkt die Aktivierungsenergie und liegt danach unverändert vor.")
      );
    }

    case "umgruppierung": {
      const after = v.stage === 1;
      let body = "";
      if (v.process === 0 || v.process === 2) {
        const cls = v.process === 0 ? "lab-atom-s" : "lab-atom-o";
        for (let i = 0; i < 8; i++) {
          const x = after && v.process === 2 ? 110 + ((i * 97) % 300) : 150 + (i % 4) * 34 + (after ? ((i * 7) % 9) : 0);
          const y = after && v.process === 2 ? 90 + ((i * 61) % 170) : 150 + Math.floor(i / 4) * 34;
          body += circle(x, y, 14, cls);
        }
      } else if (v.process === 1) {
        for (let i = 0; i < 4; i++) {
          if (after) body += el(140 + i * 70, 170, "Fe", 16) + el(140 + i * 70 + 26, 170, "S", 14);
          else body += el(140 + i * 60, 130, "Fe", 16) + el(140 + i * 60, 220, "S", 14);
        }
      } else {
        if (!after) body += di(150, 130, "H", "H") + di(150, 200, "H", "H") + di(330, 165, "O", "O", 15);
        else
          body +=
            el(170, 160, "O", 18) + el(146, 186, "H", 12) + el(194, 186, "H", 12) +
            el(330, 160, "O", 18) + el(306, 186, "H", 12) + el(354, 186, "H", 12);
      }
      return (
        rect(42, 52, 436, 224, "lab-box", 'rx="16"') +
        body +
        text(260, 76, after ? "nachher" : "vorher", "lab-text", "middle") +
        caption(v.process === 1 || v.process === 3 ? "Chemische Reaktion: Atome gruppieren sich um, keines geht verloren" : "Physikalischer Vorgang: dieselben Teilchen")
      );
    }

    case "massenerhaltung": {
      const closed = v.system === 1;
      const starts = [105.0, 104.2, 102.0];
      const opens = [105.6, 103.6, 101.1];
      const shown = v.stage === 0 || closed ? starts[v.exp] : opens[v.exp];
      return (
        circle(200, 170, 56, "lab-glass-box") +
        rect(186, 82, 28, 40, "lab-glass-box", 'rx="4"') +
        (closed ? circle(200, 72, v.stage ? 24 : 16, "lab-balloon") : arrow(200, 82, 200, 48, "lab-curve-dashed", 1.6)) +
        (v.stage ? circle(200, 186, 18, v.exp === 0 ? "lab-atom-fe" : "lab-fill-b-strong") : circle(200, 186, 18, v.exp === 0 ? "lab-atom-metal" : "lab-fill-a-strong")) +
        rect(120, 236, 160, 40, "lab-shape-2", 'rx="10"') +
        rect(150, 244, 100, 24, "lab-display", 'rx="6"') +
        text(200, 262, `${fmt(shown, 1)} g`, "lab-display-text", "middle") +
        rect(320, 110, 170, 110, v.stage && closed ? "lab-fill-ok-strong" : "lab-box", 'rx="14"') +
        text(405, 146, closed ? "geschlossen" : "offen", "lab-text", "middle") +
        text(405, 176, v.stage ? `Δm = ${fmtSigned(shown - starts[v.exp], 1, "g")}` : "Startwert", "lab-text-big", "middle") +
        caption("Gesetz von der Erhaltung der Masse: Im geschlossenen System bleibt die Masse gleich.")
      );
    }

    case "stoffsystematik": {
      const magnetNear = v.test === 1;
      let body = "";
      if (v.sample === 0) {
        for (let i = 0; i < 6; i++) body += el(135 + (i % 3) * 52, 130 + Math.floor(i / 3) * 52, "Fe", 19);
      } else if (v.sample === 1) {
        for (let i = 0; i < 6; i++) body += el(135 + (i % 3) * 52, 130 + Math.floor(i / 3) * 52, "S", 19);
      } else if (v.sample === 2) {
        for (let i = 0; i < 3; i++) {
          body += el(magnetNear ? 335 : 135 + i * 52, 125 + (magnetNear ? i * 38 : 0), "Fe", 18);
          body += el(135 + i * 52, 200, "S", 18);
        }
      } else {
        for (let r = 0; r < 2; r++)
          for (let c = 0; c < 4; c++) {
            const fe = (r + c) % 2 === 0;
            body += el(125 + c * 40, 135 + r * 40, fe ? "Fe" : "S", 18);
          }
      }
      return (
        rect(48, 56, 424, 224, "lab-box", 'rx="16"') +
        body +
        (magnetNear ? rect(372, 92, 34, 130, "lab-magnet", 'rx="6"') + rect(406, 92, 34, 130, "lab-magnet-s", 'rx="6"') + text(406, 84, "Magnet", "lab-text-small", "middle") : "") +
        caption(["Element Eisen", "Element Schwefel", "Gemenge aus Eisen und Schwefel", "Verbindung Eisensulfid"][v.sample])
      );
    }

    case "elementklassen": {
      const sel = PSE[v.element];
      let grid = "";
      const cw = 52;
      const ch = 50;
      for (const e of PSE) {
        const x = 40 + (e.col - 1) * cw;
        const y = 40 + (e.row - 1) * ch;
        const cls = e.kind === "Metall" ? "lab-pse-metal" : e.kind === "Halbmetall" ? "lab-pse-semi" : "lab-pse-nonmetal";
        grid += rect(x, y, cw - 4, ch - 4, cls, 'rx="6"');
        grid += text(x + (cw - 4) / 2, y + 26, e.symbol, "lab-text", "middle");
        grid += text(x + (cw - 4) / 2, y + 41, fmt(e.mass, 1), "lab-text-tick", "middle");
        if (e === sel) grid += rect(x - 3, y - 3, cw + 2, ch + 2, "lab-select", 'rx="8"');
      }
      // Treppenlinie between metals and nonmetals (drawn after B/Si/Ge)
      grid += path("M 144 90 V 140 H 196 V 240", "lab-stair");
      return (
        grid +
        rect(40, 250, 18, 14, "lab-pse-metal", 'rx="3"') + text(64, 262, "Metall", "lab-text-small") +
        rect(140, 250, 18, 14, "lab-pse-semi", 'rx="3"') + text(164, 262, "Halbmetall", "lab-text-small") +
        rect(260, 250, 18, 14, "lab-pse-nonmetal", 'rx="3"') + text(284, 262, "Nichtmetall", "lab-text-small") +
        text(260, 296, `${sel.name}: ${sel.kind}, ${fmt(sel.mass, 1)} u`, "lab-text", "middle") +
        caption("Ausschnitt aus dem Periodensystem (Atommassen gerundet)")
      );
    }

    case "bindungsbilanz": {
      const r = BOND_REACTIONS[v.rx];
      const scale = 0.11;
      const base = 250;
      const top = base - r.split * scale;
      const end = top + r.form * scale;
      const exo = r.form > r.split;
      return (
        line(60, base, 470, base, "lab-grid") +
        rect(70, base - 6, 90, 12, "lab-fill-b-strong", 'rx="4"') +
        text(115, base + 26, "Edukte", "lab-text-small", "middle") +
        (v.step >= 1 ? arrow(180, base, 180, top, "lab-side-b", 4) + rect(200, top - 6, 90, 12, "lab-box", 'rx="4"') + text(245, top - 14, "freie Atome", "lab-text-small", "middle") + text(176, (base + top) / 2, "Spalten", "lab-text-small", "end") : "") +
        (v.step >= 2 ? arrow(310, top, 310, end, "lab-side-ok", 4) + rect(330, end - 6, 90, 12, "lab-fill-ok-strong", 'rx="4"') + text(375, end + 26, "Produkte", "lab-text-small", "middle") + text(316, (top + end) / 2, "Bilden", "lab-text-small", "start") : "") +
        text(260, 36, r.equation, "lab-text", "middle") +
        (v.step >= 2 ? text(460, 70, exo ? "exotherm" : "endotherm", exo ? "lab-text-ok" : "lab-text-bad", "end") : "") +
        caption("Pfeillängen maßstäblich nach Tabellenwerten der Bindungsenergien")
      );
    }

    case "volumengesetz": {
      const r = GAS_REACTIONS[v.rx];
      const res = gasReactionResult(r, v.va, v.vb);
      const symA = r.a.replace(/[₀-₉]/g, "");
      const symB = r.b.replace(/[₀-₉]/g, "");
      const syringe = (x: number, vol: number, label: string, mol: (i: number) => string) => {
        let s = rect(x, 70, 120, 34, "lab-glass-box", 'rx="6"') + rect(x, 74, vol * 2, 26, "lab-fill-a", 'rx="4"');
        for (let i = 0; i < Math.round(vol / 10); i++) s += mol(i);
        return s + text(x + 60, 60, label, "lab-text-small", "middle");
      };
      const molA = (i: number) => di(17 + 40 + i * 20, 87, symA, symA, 6);
      const molB = (i: number) => di(17 + 220 + i * 20, 87, symB, symB, 6);
      let products = "";
      const nProd = Math.round(res.product / 10);
      for (let i = 0; i < nProd; i++) {
        const x = 60 + (i % 9) * 46;
        const y = 190 + Math.floor(i / 9) * 40;
        if (r.product === "HCl") products += di(x, y, "H", "Cl", 9);
        else if (r.product === "H₂O") products += el(x, y, "O", 11) + el(x - 12, y + 10, "H", 7) + el(x + 12, y + 10, "H", 7);
        else products += el(x, y, "N", 11) + el(x - 13, y + 9, "H", 7) + el(x + 13, y + 9, "H", 7) + el(x, y - 14, "H", 7);
      }
      return (
        syringe(40, v.va, `${v.va} ml ${r.a}`, molA) +
        syringe(220, v.vb, `${v.vb} ml ${r.b}`, molB) +
        text(410, 92, "→ mischen", "lab-text-small", "middle") +
        rect(40, 150, 440, 120, "lab-box", 'rx="14"') +
        products +
        text(260, 170, `${fmt(res.product, 1)} ml ${r.product}`, "lab-text", "middle") +
        caption(res.leftA < 0.05 && res.leftB < 0.05 ? `Kein Rest: Verhältnis ${r.ratio.join(" : ")} getroffen` : "Ein Gas bleibt übrig – ändere die Volumen")
      );
    }

    case "gaswaegung": {
      const g = WEIGH_GASES[v.gas];
      const m = weighedGasMass(v.vol, g.M);
      const mH = weighedGasMass(v.vol, 2);
      const tilt = clamp((g.M - 2) * 0.35, 0, 24);
      return (
        line(120, 160 + tilt, 400, 160 - tilt, "lab-axis-thick") +
        path("M 245 250 L 260 160 L 275 250 Z", "lab-shape-2") +
        circle(130, 120 + tilt, 34, "lab-gasball") + text(130, 125 + tilt, g.formula, "lab-text", "middle") +
        circle(390, 120 - tilt, 34, "lab-gasball") + text(390, 125 - tilt, "H₂", "lab-text", "middle") +
        text(130, 200 + tilt, `${fmt(m, 5)} g`, "lab-text-small", "middle") +
        text(390, 200 - tilt, `${fmt(mH, 5)} g`, "lab-text-small", "middle") +
        text(260, 50, `${v.vol} ml je Kugel · gleich viele Moleküle`, "lab-text-small", "middle") +
        text(260, 286, `m(${g.formula}) : m(H₂) = ${fmt(weighedRatio(v.vol, g.M), 1)} : 1`, "lab-text-big", "middle") +
        caption("Gleiche Volumen verschiedener Gase enthalten gleich viele Teilchen (Avogadro).")
      );
    }

    case "massenspektrometer": {
      const sample = MASS_SPEC_SAMPLES[v.sample];
      const hit = detectedSpecies(sample, v.b);
      const plot = new Plot(10, 50, 0, 1, { x: 290, y: 90, w: 200, h: 150 });
      let peaks = "";
      for (const sp of sample.species) {
        const x = plot.X(sp.mass);
        const on = hit?.mass === sp.mass;
        peaks += line(x, plot.Y(0), x, plot.Y(0.85), on ? "lab-peak-on" : "lab-peak");
        peaks += text(x, plot.Y(0.85) - 6, sp.formula, on ? "lab-text-ok" : "lab-text-tick", "middle");
      }
      let beams = "";
      for (const sp of sample.species) {
        const bend = clamp((v.b - fieldForMass(sp.mass)) * 18, -80, 80);
        beams += path(`M 40 200 L 120 200 Q 200 200 ${240 - bend * 0.2} ${120 + bend}`, hit?.mass === sp.mass ? "lab-curve" : "lab-curve-dashed");
      }
      return (
        rect(30, 186, 70, 28, "lab-box", 'rx="6"') + text(65, 204, "Quelle", "lab-text-small", "middle") +
        rect(120, 110, 110, 150, "lab-magnetfield", 'rx="12"') + text(175, 278, `Feld ${fmt(v.b, 1)}`, "lab-text-small", "middle") +
        beams +
        rect(232, 108, 18, 24, hit ? "lab-fill-ok-strong" : "lab-box", 'rx="3"') +
        text(241, 100, "Detektor", "lab-text-tick", "middle") +
        plot.grid(10, 1, "m / u", "", 1, 1, false) +
        peaks +
        caption(hit ? `Treffer: ${hit.formula} (${hit.mass} u)` : "Leichte Teilchen werden stärker abgelenkt als schwere.")
      );
    }

    case "nomenklatur": {
      const p = NONMETAL_PAIRS[v.pair];
      let mol = el(200, 170, p.a.symbol, 22);
      if (v.na === 2) mol = el(180, 170, p.a.symbol, 22) + el(222, 170, p.a.symbol, 22);
      for (let i = 0; i < v.nb; i++) {
        const ang = (Math.PI * 2 * i) / v.nb - Math.PI / 2;
        mol += el(201 + Math.cos(ang) * 64, 170 + Math.sin(ang) * 60, p.b.symbol, 15);
      }
      return (
        rect(40, 50, 320, 250, "lab-box", 'rx="18"') +
        mol +
        rect(380, 110, 120, 110, "lab-fill-a", 'rx="14"') +
        text(440, 150, `${p.a.symbol}: ${v.na}`, "lab-text", "middle") +
        text(440, 182, `${p.b.symbol}: ${v.nb}`, "lab-text", "middle") +
        caption("mono · di · tri · tetra · penta · hexa")
      );
    }

    case "gleichungswaage": {
      const r = EQUATION_REACTIONS[v.rx];
      const balanced = r.atoms.every((at) => v.a * at.counts[0] + v.b * at.counts[1] === v.c * at.counts[2]);
      const sumAB = r.atoms.reduce((acc, at) => acc + v.a * at.counts[0] + v.b * at.counts[1], 0);
      const sumC = r.atoms.reduce((acc, at) => acc + v.c * at.counts[2], 0);
      const leftCount = r.isDecomposition ? sumC : sumAB;
      const rightCount = r.isDecomposition ? sumAB : sumC;
      const tilt = clamp((rightCount - leftCount) * 3, -16, 16);
      let bars = "";
      r.atoms.forEach((at, i) => {
        const sideAB = v.a * at.counts[0] + v.b * at.counts[1];
        const sideC = v.c * at.counts[2];
        const left = r.isDecomposition ? sideC : sideAB;
        const right = r.isDecomposition ? sideAB : sideC;
        for (let k = 0; k < Math.min(left, 12); k++) bars += circle(100 + k * 9, 120 + i * 22 - tilt, 4, ATOM_CLASS[at.symbol] ?? "lab-atom-x");
        for (let k = 0; k < Math.min(right, 12); k++) bars += circle(310 + k * 9, 120 + i * 22 + tilt, 4, ATOM_CLASS[at.symbol] ?? "lab-atom-x");
      });
      return (
        rect(42, 48, 436, 228, "lab-box", 'rx="16"') +
        rect(88, 98 - tilt, 124, 64, balanced ? "lab-fill-ok-strong" : "lab-fill-b", 'rx="10"') +
        rect(298, 98 + tilt, 124, 64, balanced ? "lab-fill-ok-strong" : "lab-fill-a", 'rx="10"') +
        bars +
        text(150, 182 - tilt, `${leftCount} Atome`, "lab-text-small", "middle") +
        text(360, 182 + tilt, `${rightCount} Atome`, "lab-text-small", "middle") +
        line(115, 196 - tilt, 405, 196 + tilt, "lab-axis-thick") +
        path("M245 252 L260 196 L275 252 Z", "lab-shape-2") +
        caption(balanced ? "Ausgeglichen: Jede Atomart ist links und rechts gleich oft vertreten." : "Noch nicht ausgeglichen – passe die Koeffizienten an.")
      );
    }

    case "molmasse": {
      const sp = PARTICLE_SPECIES[v.species];
      return (
        rect(44, 52, 196, 212, "lab-box", 'rx="16"') +
        atom(142, 136, sp.formula, "lab-fill-a-strong", 34) +
        text(142, 198, "1 Teilchen", "lab-text", "middle") +
        text(142, 224, `${fmt(sp.massE24g, 2)} · 10⁻²⁴ g`, "lab-text-small", "middle") +
        arrow(248, 156, 276, 156, "lab-side-a") +
        text(262, 140, "· N_A", "lab-text-tick", "middle") +
        rect(284, 52, 196, 212, "lab-box", 'rx="16"') +
        rect(322, 108, 120, 74, "lab-fill-ok-strong", 'rx="12"') +
        text(382, 142, `${fmt(v.moles, 1)} mol ${sp.formula}`, "lab-text", "middle") +
        text(382, 166, `m = ${fmt(v.moles * sp.molarMass, 1)} g`, "lab-text", "middle") +
        text(382, 224, `M = ${fmt(sp.molarMass, 1)} g/mol`, "lab-text-small", "middle") +
        caption("M = m(Teilchen) · N_A mit N_A = 6,022 · 10²³ mol⁻¹")
      );
    }

    case "quantitaetsgroessen": {
      const vol = v.n * VM_NORM;
      const pistonX = 110 + (v.n / 3.0) * 280;
      let dots = "";
      for (let i = 0; i < Math.round(v.n * 4); i++) dots += circle(116 + ((i * 41) % Math.max(20, pistonX - 120)), 120 + ((i * 29) % 84), 6, "lab-atom-n");
      return (
        rect(96, 104, 326, 116, "lab-glass-box", 'rx="10"') +
        rect(100, 108, pistonX - 100, 108, "lab-fill-a", 'rx="6"') +
        dots +
        rect(pistonX, 100, 16, 124, "lab-shape-2", 'rx="4"') +
        rect(pistonX + 16, 154, 80, 16, "lab-axis-fill", 'rx="4"') +
        handle("n", pistonX + 8, 162, "Kolben für Stoffmenge n ziehen") +
        text(260, 76, `n = ${fmt(v.n, 1)} mol → V = ${fmt(vol, 1)} l`, "lab-text", "middle") +
        caption("V = n · Vₘ mit Vₘ = 22,4 l/mol bei 0 °C und 1013 hPa")
      );
    }

    case "stoffumsatz": {
      const r = STOICH_REACTIONS[v.rx];
      const n1 = v.mEdukt / r.eduktM;
      const n2 = n1 * (r.produktNu / r.eduktNu);
      const m2 = n2 * r.produktM;
      const h1 = clamp(n1 * 22, 12, 175);
      const h2 = clamp(n2 * 22, 12, 175);
      return (
        rect(44, 48, 432, 232, "lab-box", 'rx="16"') +
        rect(112, 240 - h1, 88, h1, "lab-fill-b-strong", 'rx="6"') +
        rect(320, 240 - h2, 88, h2, "lab-fill-ok-strong", 'rx="6"') +
        arrow(218, 168, 302, 168, "lab-side-a") +
        text(260, 148, `${r.eduktNu} : ${r.produktNu}`, "lab-text", "middle") +
        text(156, 262, `${r.eduktFormula}: ${fmt(n1, 2)} mol (${v.mEdukt} g)`, "lab-text-small", "middle") +
        text(364, 262, `${r.produktFormula}: ${fmt(n2, 2)} mol (${fmt(m2, 1)} g)`, "lab-text-small", "middle") +
        caption(r.equation)
      );
    }

    case "alkanverbrennung": {
      const c = alkaneCombustion(v.n, v.oxygen);
      const flameCls = ["lab-flame-yellow", "lab-flame-orange", "lab-flame-blue"][v.oxygen];
      let chainSvg = "";
      const gap = Math.min(44, 230 / v.n);
      const x0 = 175 - ((v.n - 1) * gap) / 2;
      for (let i = 0; i < v.n; i++) {
        if (i > 0) chainSvg += line(x0 + (i - 1) * gap + 12, 170, x0 + i * gap - 12, 170, "lab-bond");
        chainSvg += el(x0 + i * gap, 170, "C", 12);
        chainSvg += circle(x0 + i * gap, 146, 6, "lab-atom-h") + circle(x0 + i * gap, 194, 6, "lab-atom-h");
      }
      chainSvg += circle(x0 - 22, 170, 6, "lab-atom-h") + circle(x0 + (v.n - 1) * gap + 22, 170, 6, "lab-atom-h");
      return (
        rect(30, 48, 290, 220, "lab-box", 'rx="16"') +
        chainSvg +
        text(175, 92, `${ALKANE_NAMES[v.n]} (${alkaneFormula(v.n)})`, "lab-text", "middle") +
        text(175, 240, "homologe Reihe CₙH₂ₙ₊₂", "lab-text-small", "middle") +
        flame(410, 230, flameCls, 1) +
        (v.oxygen === 0 ? circle(404, 92, 10, "lab-soot") + circle(420, 74, 8, "lab-soot") : "") +
        caption(c.equation)
      );
    }

    case "energietraeger": {
      let bars = "";
      const max = 12;
      FUELS.forEach((f, i) => {
        const val = co2ForEnergy(f, 100);
        const h = (val / max) * 170;
        const x = 50 + i * 54;
        bars += rect(x, 250 - h, 40, Math.max(2, h), i === v.fuel ? "lab-fill-b-strong" : f.origin === "fossil" ? "lab-bar-c" : "lab-bar-ok", 'rx="4"');
        bars += text(x + 20, 268, f.formula, "lab-text-tick", "middle");
        bars += text(x + 20, 244 - h, fmt(val, 1), "lab-text-tick", "middle");
      });
      const f = FUELS[v.fuel];
      return (
        text(165, 46, "kg CO₂ je 100 MJ", "lab-text-small", "middle") +
        line(40, 250, 320, 250, "lab-axis") +
        bars +
        // Kohlenstoffatom-Kreislauf
        circle(420, 80, 34, "lab-fill-a") + text(420, 85, "Luft", "lab-text-small", "middle") +
        rect(372, 170, 96, 36, "lab-leaf-box", 'rx="10"') + text(420, 193, "Pflanzen", "lab-text-small", "middle") +
        rect(372, 250, 96, 36, f.origin === "fossil" ? "lab-fill-b-strong" : "lab-box", 'rx="10"') + text(420, 273, "fossil", "lab-text-small", "middle") +
        arrow(400, 112, 400, 166, "lab-side-ok", 2) +
        arrow(440, 166, 440, 116, f.origin === "nachwachsend" ? "lab-side-b" : "lab-side-a", 2) +
        (f.origin === "fossil" ? arrow(470, 250, 452, 110, "lab-side-b", 2.5) : "") +
        caption(`${f.name}: ${f.origin}`)
      );
    }

    case "kalorimeter": {
      const s = CALORIMETER_SETUPS[v.setup];
      const dT = calorimeterDeltaT(v.fuel, v.water, s.efficiency);
      const mercY = 250 - clamp(dT * 3, 0, 170);
      return (
        (v.setup === 2 ? rect(110, 60, 180, 160, "lab-insulation", 'rx="20"') : "") +
        (v.setup === 1 ? rect(126, 70, 148, 150, "lab-tin", 'rx="10"') : "") +
        rect(140, 90, 120, 90, "lab-glass-box", 'rx="10"') +
        rect(144, 180 - clamp(v.water / 4, 20, 80), 112, clamp(v.water / 4, 20, 80) - 4, "lab-fill-a-strong", 'rx="6"') +
        flame(200, 270, "lab-flame-blue", 0.45) +
        rect(340, 60, 20, 200, "lab-glass-box", 'rx="10"') +
        rect(344, mercY, 12, 260 - mercY, "lab-thermo", 'rx="6"') +
        circle(350, 264, 15, "lab-thermo") +
        text(410, 140, `ΔT = ${fmt(dT, 1)} K`, "lab-text-big", "middle") +
        text(410, 170, `${fmt(s.efficiency * 100, 0)} % genutzt`, "lab-text-small", "middle") +
        caption("Q = c · m · ΔT mit c(Wasser) = 4,19 J/(g · K)")
      );
    }

    case "leitfaehigkeit": {
      if (v.mode === 1) {
        const repel = v.rods === 0;
        return (
          rect(130, 70, 20, 180, "lab-rod-plastic", 'rx="8"') +
          rect(repel ? 330 : 250, 70, 20, 180, v.rods === 0 ? "lab-rod-plastic" : "lab-rod-glass", 'rx="8"') +
          text(140, 60, "− − −", "lab-text-bad", "middle") +
          text(repel ? 340 : 260, 60, repel ? "− − −" : "+ + +", repel ? "lab-text-bad" : "lab-text-ok", "middle") +
          (repel ? arrow(170, 160, 120, 160, "lab-side-b") + arrow(310, 160, 360, 160, "lab-side-b") : arrow(170, 160, 220, 160, "lab-side-ok") + arrow(240, 160, 196, 160, "lab-side-ok")) +
          caption(repel ? "Gleichartige Ladungen stoßen sich ab." : "Verschiedenartige Ladungen ziehen sich an.")
        );
      }
      const sub = v.sub;
      const lights = (sub === 0 && v.state < 2) || (sub === 1 && v.state > 0);
      const liquid = v.state === 2 ? "lab-fill-a" : v.state === 1 ? "lab-melt" : "lab-solid";
      let particles = "";
      if (sub === 1) {
        for (let i = 0; i < 8; i++) {
          const x = v.state === 0 ? 180 + (i % 4) * 26 : 170 + ((i * 47) % 110);
          const y = v.state === 0 ? 220 + Math.floor(i / 4) * 26 : 200 + ((i * 31) % 50);
          particles += circle(x, y, 9, i % 2 ? "lab-anion" : "lab-cation");
        }
      }
      if (sub === 0) for (let i = 0; i < 6; i++) particles += circle(180 + i * 18, 236, 9, "lab-cation") + circle(189 + i * 18, 224, 3, "lab-electron");
      if (sub >= 2) for (let i = 0; i < 6; i++) particles += circle(175 + i * 20, 230 + (i % 2) * 14, 8, "lab-atom-x");
      return (
        rect(150, 180, 180, 100, "lab-glass-box", 'rx="12"') +
        rect(154, 196, 172, 80, liquid, 'rx="8"') +
        particles +
        line(190, 120, 190, 250, "lab-wire") + line(290, 120, 290, 250, "lab-wire") +
        line(190, 120, 290, 120, "lab-wire") +
        circle(240, 100, 24, lights ? "lab-lamp-on" : "lab-lamp-off") +
        text(240, 106, lights ? "💡" : "", "lab-text", "middle") +
        text(240, 306, `${["Kupfer", "Natriumchlorid", "Zucker", "dest. Wasser"][sub]} · ${["fest", "Schmelze", "Lösung"][v.state]}`, "lab-text-small", "middle")
      );
    }

    case "elektronengas": {
      const shift = v.model === 1 && v.test === 1 ? v.shift * 44 : 0;
      let lattice = "";
      for (let r = 0; r < 3; r++)
        for (let c = 0; c < 6; c++) {
          const x = 110 + c * 44 + (r === 0 ? shift : 0);
          const y = 110 + r * 44;
          lattice += v.model === 0 ? circle(x, y, 19, "lab-atom-metal") : circle(x, y, 16, "lab-cation") + text(x, y + 5, "+", "lab-atom-label", "middle");
        }
      if (v.model === 1)
        for (let i = 0; i < 22; i++) {
          const x = 96 + ((i * 59) % 250) + (v.test === 0 ? 10 : 0);
          const y = 92 + ((i * 37) % 120);
          lattice += circle(x, y, 3.5, "lab-electron");
        }
      return (
        rect(70, 70, 330, 150, "lab-box", 'rx="16"') +
        lattice +
        (v.test === 0 ? text(60, 150, "−", "lab-text-big", "middle") + text(420, 150, "+", "lab-text-big", "middle") + (v.model === 1 ? arrow(140, 236, 340, 236, "lab-side-a") : "") : "") +
        (v.test === 1 ? text(110 + shift, 70, "🔨", "lab-emoji", "middle") + handle("shift", 110 + 5 * 44 + shift, 110, "Obere Schicht verschieben") : "") +
        (v.test === 2 ? arrow(440, 40, 360, 90, "lab-side-b") + arrow(360, 90, 450, 120, v.model === 1 ? "lab-side-b" : "lab-curve-dashed") : "") +
        caption(v.model === 0 ? "Daltons massive Kugeln: keine Ladungen – Grenze des Modells" : "Positive Atomrümpfe im Elektronengas")
      );
    }

    case "teilchenverbaende": {
      const molecular = v.pair <= 1;
      let body = "";
      if (v.level === 0) {
        body = molecular
          ? tube(200, 90, 160, 0.0, "lab-sol-clear", v.pair === 0 ? "Gas: Chlorwasserstoff" : "Gas: Kohlenstoffdioxid") + text(200, 200, "farbloses Gas", "lab-text-small", "middle")
          : rect(140, 130, 120, 100, "lab-crystal", 'rx="4"') + text(200, 186, "Kristall", "lab-text", "middle");
      } else if (molecular) {
        const make = (x: number, y: number) =>
          v.pair === 0 ? di(x, y, "H", "Cl", 12) : el(x, y, "C", 12) + el(x - 22, y, "O", 12) + el(x + 22, y, "O", 12);
        body = make(130, 120) + make(270, 110) + make(160, 220) + make(290, 220);
      } else {
        const [a, b] = v.pair === 2 ? ["Na⁺", "Cl⁻"] : ["Mg²⁺", "O²⁻"];
        for (let r = 0; r < 4; r++)
          for (let c = 0; c < 5; c++) {
            const plus = (r + c) % 2 === 0;
            body += atom(110 + c * 44, 100 + r * 44, plus ? a : b, plus ? "lab-cation" : "lab-anion", plus ? 15 : 21);
          }
      }
      return (
        rect(60, 60, 290, 230, "lab-box", 'rx="16"') +
        body +
        rect(370, 100, 130, 130, molecular ? "lab-fill-a" : "lab-fill-b", 'rx="14"') +
        text(435, 146, molecular ? "Moleküle" : "Ionengitter", "lab-text", "middle") +
        text(435, 174, molecular ? "gerichtet" : "ungerichtet", "lab-text-small", "middle") +
        text(435, 200, molecular ? "Molekülformel" : "Verhältnisformel", "lab-text-small", "middle") +
        caption(molecular ? "Nichtmetall + Nichtmetall → molekulare Verbindung" : "Metall + Nichtmetall → Salz")
      );
    }

    case "salzformel": {
      const c = CATIONS[v.cat];
      const a = ANIONS[v.an];
      const net = v.nc * c.charge + v.na * a.charge;
      let ions = "";
      for (let i = 0; i < v.nc; i++) ions += atom(120, 90 + i * 64, ionLabel(c), "lab-cation", 26);
      for (let i = 0; i < v.na; i++) ions += atom(300, 80 + i * 54, ionLabel(a), "lab-anion", 24);
      const tilt = clamp(net * 5, -20, 20);
      return (
        ions +
        line(110, 290 + tilt, 310, 290 - tilt, "lab-axis-thick") +
        path("M 200 290 L 190 316 L 210 316 Z", "lab-shape-2") +
        text(110, 284 + tilt, `+${v.nc * c.charge}`, "lab-text-ok", "middle") +
        text(310, 284 - tilt, fmtSigned(v.na * a.charge), "lab-text-bad", "middle") +
        rect(370, 120, 130, 90, net === 0 ? "lab-fill-ok-strong" : "lab-box", 'rx="14"') +
        text(435, 160, saltFormulaCounts(c, v.nc, a, v.na), "lab-text-big", "middle") +
        text(435, 188, net === 0 ? "neutral" : `Ladung ${fmtSigned(net)}`, "lab-text-small", "middle")
      );
    }

    case "salzeigenschaften": {
      const shift = v.state === 0 ? v.shift * 44 : 0;
      const broken = v.state === 0 && v.shift === 0.5;
      const [cat, an] = v.salt === 0 ? ["Na⁺", "Cl⁻"] : ["Cu²⁺", "Cl⁻"];
      const catCls = v.salt === 0 ? "lab-cation" : "lab-cation-cu";
      let body = "";
      if (v.state === 0) {
        for (let r = 0; r < 3; r++)
          for (let c = 0; c < 6; c++) {
            const plus = (r + c) % 2 === 0;
            const x = 110 + c * 44 + (r === 0 ? shift : 0);
            const y = 110 + r * 44 + (broken && r === 0 ? -14 : 0);
            body += atom(x, y, plus ? cat : an, plus ? catCls : "lab-anion", plus ? 14 : 19);
          }
        body += handle("shift", 110 + 5 * 44 + shift, broken ? 96 : 110, "Obere Ionenschicht verschieben");
        if (broken) body += path("M 90 130 L 380 130", "lab-crack");
      } else {
        for (let i = 0; i < 10; i++) {
          const plus = i % 2 === 0;
          const x = plus ? 130 + (i % 5) * 18 : 270 + (i % 5) * 18;
          const y = 100 + ((i * 37) % 110);
          body += atom(x, y, plus ? cat : an, plus ? catCls : "lab-anion", plus ? 12 : 15);
        }
        body += text(84, 160, "−", "lab-text-big", "middle") + text(384, 160, "+", "lab-text-big", "middle");
      }
      return (
        rect(70, 70, 330, 170, v.state === 2 ? "lab-fill-a" : v.state === 1 ? "lab-melt" : "lab-box", 'rx="16"') +
        body +
        caption(broken ? "Gleich geladene Ionen liegen übereinander: Abstoßung – der Kristall bricht" : v.state === 0 ? "Ionengitter: ungerichtete Anziehung in alle Richtungen" : "Bewegliche Ionen wandern zu den entgegengesetzt geladenen Polen")
      );
    }

    case "ionennachweis": {
      const obs = ION_TABLE[v.sample][v.reagent];
      const isFlame = v.reagent === ION_REAGENTS.length - 1;
      const baseCls = v.sample === 6 ? "lab-sol-blue" : v.sample === 7 ? "lab-sol-yellow" : "lab-sol-clear";
      let scene = "";
      if (isFlame) {
        scene = flame(170, 250, obs.css === "lab-flame-none" ? "lab-flame-blue" : obs.css, 1) + line(110, 110, 166, 160, "lab-wire");
      } else {
        const liquid = obs.kind === "colour" ? obs.css : baseCls;
        scene = tube(170, 80, 190, 0.6, liquid, "");
        if (obs.kind === "precipitate") for (let i = 0; i < 9; i++) scene += circle(156 + (i % 3) * 14, 236 + Math.floor(i / 3) * 9, 5, obs.css);
        if (obs.kind === "gas") for (let i = 0; i < 6; i++) scene += circle(160 + (i % 3) * 10, 200 - i * 14, 4, "lab-bubble");
        if (obs.kind === "gas" && obs.detects) scene += tube(260, 120, 140, 0.6, "lab-ppt-white", "Kalkwasser");
        scene += path("M 150 40 L 190 40 L 176 70 L 164 70 Z", "lab-dropper");
      }
      return (
        scene +
        rect(320, 90, 180, 150, obs.detects ? "lab-fill-ok-strong" : "lab-box", 'rx="14"') +
        text(410, 128, obs.detects ? "positiv" : "kein Nachweis", obs.detects ? "lab-text-ok" : "lab-text-muted", "middle") +
        text(410, 160, obs.detects ? obs.detects.split(" (")[0] : "", "lab-text-small", "middle") +
        text(410, 182, obs.detects ? `(${obs.detects.split(" (")[1] ?? ""}` : "", "lab-text-small", "middle") +
        caption(obs.text.length > 70 ? `${obs.text.slice(0, 68)}…` : obs.text)
      );
    }

    case "rutherford": {
      const coreX = 320;
      const coreY = 170;
      const startY = coreY - v.b * 1.3;
      let ray = "";
      if (v.b === 0) ray = arrow(70, coreY, 294, coreY, "lab-curve-2") + arrow(294, coreY + 12, 92, coreY + 26, "lab-curve-2");
      else if (v.b <= 30) ray = path(`M 70 ${startY} Q ${coreX - 18} ${startY} 445 ${startY - (40 - v.b) * 2.4}`, "lab-curve-2");
      else ray = arrow(70, startY, 455, startY - 4, "lab-curve");
      let electrons = "";
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6;
        electrons += circle(coreX + Math.cos(ang) * 90, coreY + Math.sin(ang) * 90, 4, "lab-electron");
      }
      return (
        circle(coreX, coreY, 118, "lab-orbit-fill") +
        electrons +
        circle(coreX, coreY, 12, "lab-cation") +
        text(coreX, coreY + 4, "+", "lab-atom-label", "middle") +
        ray +
        handle("b", 96, startY, "Abstand b des α-Teilchens ziehen") +
        caption(`Abstand b = ${v.b} pm · winziger positiver Kern, fast leere Hülle mit Elektronen`)
      );
    }

    default:
      return "";
  }
}

export function labView(kind: LabKind): LabView {
  const render = (v: LabValues, r: ReadoutValues) => `${open(kind)}${draw(kind, v, r)}</svg>`;
  switch (kind) {
    case "kenngroessen":
      return { render, handles: { vol: { y: "vol", drag: (p) => ({ vol: Math.round((250 - p.y) / 3.0 / 5) * 5 }) } } };
    case "siedekurve":
      return { render, handles: { time: { x: "time", drag: (p) => ({ time: Math.round(BOIL_PLOT.invX(p.x)) }) } } };
    case "teilchenmodell":
      return { render, handles: { temp: { y: "temp", drag: (p) => ({ temp: Math.round((((270 - p.y) / 190) * 240 - 100) / 20) * 20 }) } } };
    case "linde":
      return { render, handles: { temp: { y: "temp", drag: (p) => ({ temp: -205 + Math.round((((268 - p.y) / 200) * 30) / 3) * 3 }) } } };
    case "energiediagramm":
      return { render, handles: { ep: { y: "ep", drag: (p) => ({ ep: Math.round(ENERGY_PLOT.invY(p.y) / 20) * 20 }) } } };
    case "quantitaetsgroessen":
      return { render, handles: { n: { x: "n", drag: (p) => ({ n: Math.round(((p.x - 110) / 280) * 3.0 * 2) / 2 }) } } };
    case "rutherford":
      return { render, handles: { b: { y: "b", drag: (p) => ({ b: Math.round((170 - p.y) / 1.3 / 10) * 10 }) } } };
    case "katalyse":
      return { render, handles: { supply: { y: "supply", drag: (p) => ({ supply: Math.round(KAT_PLOT.invY(p.y) - 2) }) } } };
    case "elektronengas":
      return { render, handles: { shift: { x: "shift", drag: (p) => ({ shift: Math.round(((p.x - 330) / 44) * 2) / 2 }) } } };
    case "salzeigenschaften":
      return { render, handles: { shift: { x: "shift", drag: (p) => ({ shift: Math.round(((p.x - 330) / 44) * 2) / 2 }) } } };
    default:
      return { render };
  }
}
