import { arrow, f1, fmtDe, label, labels, svg } from "./draw";

export type BarRow = readonly [name: string, value: number, colorIdx?: number];

export function comparisonBars(
  title: string,
  rows: readonly BarRow[],
  unit: string,
  maximum: number,
  subtitle = "",
): string {
  const body = rows
    .map(([name, value, colorIdx], i) => {
      const y = 46 + 40 * i;
      const w = Math.max(2, Math.min(270, (270 * Math.max(0, value)) / maximum));
      const c = colorIdx ?? (i % 4);
      const valText = `${fmtDe(value, Number.isInteger(value) ? 0 : 1)}${unit ? ` ${unit}` : ""}`;
      return (
        label(228, y + 19, name, "lbl small", "end") +
        `<rect class="geo-bar-bg" x="238" y="${y}" width="270" height="26" rx="6"/>` +
        `<rect class="geo-color-${c}" x="238" y="${y}" width="${f1(w)}" height="26" rx="6"/>` +
        label(516, y + 19, valText, "lbl small strong", "start")
      );
    })
    .join("");
  const h = 72 + 40 * rows.length;
  return svg(
    600,
    h,
    title,
    label(300, 24, title, "lbl strong") +
      body +
      (subtitle ? label(300, h - 10, subtitle, "lbl tiny muted") : ""),
  );
}

/** Stacked proportional 100%-bar comparison (strictly scaled). */
export function stackedBars(
  title: string,
  items: ReadonlyArray<{
    label: string;
    segments: ReadonlyArray<{ name: string; pct: number; cls: string }>;
  }>,
  subtitle = "",
): string {
  const barX = 186;
  const barW = 368;
  const body = items
    .map((item, i) => {
      const y = 48 + 58 * i;
      let offset = 0;
      const segs = item.segments
        .map((seg) => {
          const w = (barW * seg.pct) / 100;
          const segX = barX + offset;
          offset += w;
          const txt = w > 54 ? label(segX + w / 2, y + 19, `${fmtDe(seg.pct, 0)} %`, "lbl tiny strong") : "";
          return `<rect class="${seg.cls}" x="${f1(segX)}" y="${y}" width="${f1(w)}" height="28"/>${txt}`;
        })
        .join("");
      return label(176, y + 19, item.label, "lbl small strong", "end") + segs;
    })
    .join("");
  const legendItems = items[0]?.segments ?? [];
  const legY = 48 + 58 * items.length + 10;
  const legend = legendItems
    .map((seg, i) => {
      const lx = 44 + i * 182;
      return (
        `<rect class="${seg.cls}" x="${lx}" y="${legY}" width="14" height="12" rx="3"/>` +
        label(lx + 20, legY + 10, seg.name, "lbl tiny", "start")
      );
    })
    .join("");
  const h = legY + 38;
  return svg(
    580,
    h,
    title,
    label(290, 24, title, "lbl strong") +
      body +
      legend +
      (subtitle ? label(290, h - 8, subtitle, "lbl tiny muted") : ""),
  );
}

/** Barycentric ternary diagram: primary (bottom-left), secondary (bottom-right), tertiary (top). */
export function ternaryDiagramSvg(
  primary: number,
  secondary: number,
  tertiary: number,
  captionLabel: string,
  extraPoints: ReadonlyArray<{ name: string; p: number; s: number; t: number }> = [],
): string {
  // Equilateral triangle: A(left, bottom) = 100% primary, B(right, bottom) = 100% secondary, C(top) = 100% tertiary
  const xL = 146;
  const xR = 434;
  const side = xR - xL; // 288
  const triH = side * Math.sqrt(3) / 2; // 249.4
  const yBase = 312;
  const yTop = yBase - triH; // 62.6

  const pt = (p: number, s: number, t: number): [number, number] => {
    const sum = p + s + t || 100;
    const sn = s / sum;
    const tn = t / sum;
    const x = xL + (sn + 0.5 * tn) * side;
    const y = yBase - tn * triH;
    return [x, y];
  };

  // Grid lines every 20%
  const grid = [20, 40, 60, 80]
    .map((v) => {
      const [x1, y1] = pt(100 - v, 0, v);
      const [x2, y2] = pt(0, 100 - v, v);
      const [x3, y3] = pt(v, 100 - v, 0);
      const [x4, y4] = pt(v, 0, 100 - v);
      const [x5, y5] = pt(0, v, 100 - v);
      const [x6, y6] = pt(100 - v, v, 0);
      return (
        `<line class="geo-ternary-grid" x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}"/>` +
        `<line class="geo-ternary-grid" x1="${f1(x3)}" y1="${f1(y3)}" x2="${f1(x4)}" y2="${f1(y4)}"/>` +
        `<line class="geo-ternary-grid" x1="${f1(x5)}" y1="${f1(y5)}" x2="${f1(x6)}" y2="${f1(y6)}"/>` +
        label(x1 - 8, y1 + 4, `${v}`, "lbl tiny muted", "end") +
        label(x6, yBase + 14, `${v}`, "lbl tiny muted")
      );
    })
    .join("");

  const extras = extraPoints
    .map((ex) => {
      const [exX, exY] = pt(ex.p, ex.s, ex.t);
      return (
        `<circle class="geo-focus-dot" cx="${f1(exX)}" cy="${f1(exY)}" r="4.5"/>` +
        label(exX + 8, exY + 4, ex.name, "lbl tiny strong", "start")
      );
    })
    .join("");

  const [mx, my] = pt(primary, secondary, tertiary);
  const [hx1, hy1] = pt(100 - tertiary, 0, tertiary);
  const [hx2, hy2] = pt(primary, 100 - primary, 0);
  const [hx3, hy3] = pt(0, secondary, 100 - secondary);
  const dotLabelX = Math.max(100, Math.min(480, mx));

  return svg(
    580,
    364,
    `Dreiecksdiagramm der Wirtschaftssektoren: ${captionLabel}`,
    label(290, 20, captionLabel, "lbl small strong") +
      `<polygon class="geo-ternary-tri" points="${xL},${f1(yBase)} ${xR},${f1(yBase)} ${f1((xL + xR) / 2)},${f1(yTop)}"/>` +
      grid +
      `<line class="geo-obs-line" x1="${f1(mx)}" y1="${f1(my)}" x2="${f1(hx1)}" y2="${f1(hy1)}"/>` +
      `<line class="geo-obs-line" x1="${f1(mx)}" y1="${f1(my)}" x2="${f1(hx2)}" y2="${f1(hy2)}"/>` +
      `<line class="geo-obs-line" x1="${f1(mx)}" y1="${f1(my)}" x2="${f1(hx3)}" y2="${f1(hy3)}"/>` +
      extras +
      `<circle class="geo-ternary-dot" cx="${f1(mx)}" cy="${f1(my)}" r="6.5"/>` +
      label(dotLabelX, my - 11, "Aktuell", "lbl tiny strong") +
      label((xL + xR) / 2, yTop - 10, "Tertiärsektor (100 %)", "lbl small strong") +
      label(24, yBase + 18, "Primärsektor (100 %)", "lbl small strong", "start") +
      label(556, yBase + 18, "Sekundärsektor (100 %)", "lbl small strong", "end") +
      label(290, 354, `Aktueller Punkt: Primär ${fmtDe(primary, 0)} % · Sekundär ${fmtDe(secondary, 0)} % · Tertiär ${fmtDe(tertiary, 0)} % (Summe = 100 %)`, "lbl tiny muted"),
  );
}

/** Age pyramid across 8 cohorts (0–9 to 70+); strictly scaled horizontal bars. */
export function agePyramidSvg(
  title: string,
  malePct: readonly number[],
  femalePct: readonly number[],
  subtitle: string,
  maxPct = 14,
): string {
  const labelsCohorts = ["0–9", "10–19", "20–29", "30–39", "40–49", "50–59", "60–69", "70+"];
  const center = 290;
  const maxBar = 200;
  const rowH = 26;
  const baseBottom = 258;

  const rows = labelsCohorts
    .map((age, i) => {
      const y = baseBottom - (i + 1) * rowH;
      const mw = (maxBar * Math.min(maxPct, malePct[i] ?? 0)) / maxPct;
      const fw = (maxBar * Math.min(maxPct, femalePct[i] ?? 0)) / maxPct;
      return (
        `<rect class="geo-pyramid-male" x="${f1(center - 24 - mw)}" y="${y}" width="${f1(mw)}" height="20" rx="3"/>` +
        `<rect class="geo-pyramid-female" x="${f1(center + 24)}" y="${y}" width="${f1(fw)}" height="20" rx="3"/>` +
        label(center, y + 14, age, "lbl tiny strong")
      );
    })
    .join("");

  const axis = [0, 5, 10]
    .map((p) => {
      const dx = (maxBar * p) / maxPct;
      return (
        `<line class="geo-axis" x1="${f1(center - 24 - dx)}" y1="46" x2="${f1(center - 24 - dx)}" y2="${baseBottom}"/>` +
        `<line class="geo-axis" x1="${f1(center + 24 + dx)}" y1="46" x2="${f1(center + 24 + dx)}" y2="${baseBottom}"/>` +
        label(center - 24 - dx, baseBottom + 14, `${p} %`, "lbl tiny muted") +
        label(center + 24 + dx, baseBottom + 14, `${p} %`, "lbl tiny muted")
      );
    })
    .join("");

  return svg(
    580,
    296,
    title,
    label(290, 22, title, "lbl strong") +
      label(170, 42, "Männlich", "lbl tiny strong") +
      label(410, 42, "Weiblich", "lbl tiny strong") +
      axis +
      rows +
      label(290, 288, subtitle, "lbl tiny muted"),
  );
}

/** Dual comparison diagram: China 1970 vs. 2025 + Sector triangle overview. */
export function dreieckUndPyramideSchema(): string {
  return ternaryDiagramSvg(
    10,
    45,
    45,
    "Industrieland-Beispiel",
    [
      { name: "Dienstleistung (5 / 20 / 75 %)", p: 5, s: 20, t: 75 },
      { name: "Agrarstaat (50 / 20 / 30 %)", p: 50, s: 20, t: 30 },
    ],
  );
}

export function chinaPyramideVergleichSvg(): string {
  // China 2025 approximate cohort distribution (% of total pop per 10-year age band, male/female)
  const male2025 = [4.8, 5.9, 6.2, 7.8, 7.2, 8.1, 5.4, 3.8];
  const female2025 = [4.3, 5.3, 5.6, 7.3, 7.0, 8.0, 5.6, 4.7];
  return agePyramidSvg(
    "Altersaufbau Chinas (Modellverteilung 2025)",
    male2025,
    female2025,
    "Schmale Jugendbasis · starker Mittelbau · wachsende Seniorenkohorten",
    10,
  );
}

/** Continental temperature profile across Eurasia (from Atlantic Brest to Yakutsk). */
export function continentalClimateSvg(
  janWest: number,
  janMoskau: number,
  janJakutsk: number,
  julWest = 17,
  julMoskau = 19,
  julJakutsk = 19,
  eastName = "Jakutsk\n(Extrem)",
): string {
  const stations = [
    { name: "Brest\n(Atlantik)", jan: janWest, jul: julWest, x: 105 },
    { name: "Berlin\n(Übergang)", jan: Math.round((janWest + janMoskau) / 2), jul: 19, x: 225 },
    { name: "Moskau\n(Kontinental)", jan: janMoskau, jul: julMoskau, x: 350 },
    { name: eastName, jan: janJakutsk, jul: julJakutsk, x: 475 },
  ];
  const y0 = 114; // 0 °C
  const scale = 2.4; // 1 °C = 2,4 px -> +25°C = 54, -45°C = 222
  const ty = (t: number) => y0 - t * scale;

  const grid = [20, 0, -20, -40]
    .map(
      (t) =>
        `<line class="${t === 0 ? "geo-zero-line" : "geo-axis"}" x1="56" y1="${f1(ty(t))}" x2="536" y2="${f1(ty(t))}"/>` +
        label(48, ty(t) + 4, `${fmtDe(t, 0)} °C`, "lbl tiny", "end"),
    )
    .join("");

  const bars = stations
    .map((st) => {
      const yTop = ty(st.jul);
      const yBot = ty(st.jan);
      const amp = st.jul - st.jan;
      const janStr = `${st.jan > 0 ? `+${fmtDe(st.jan, 0)}` : fmtDe(st.jan, 0)} °C`;
      const janLabel =
        st.jan >= 4
          ? label(st.x + 9, yBot + 2, janStr, "lbl tiny strong", "start")
          : label(st.x, Math.max(yBot + 15, y0 + 17), janStr, "lbl tiny strong");
      return (
        `<line class="geo-cold-current" x1="${st.x}" y1="${f1(yTop)}" x2="${st.x}" y2="${f1(yBot)}"/>` +
        `<circle class="geo-temp-dot" cx="${st.x}" cy="${f1(yTop)}" r="5"/>` +
        `<circle class="geo-focus-dot" cx="${st.x}" cy="${f1(yBot)}" r="5"/>` +
        label(st.x, yTop - 9, `+${fmtDe(st.jul, 0)} °C`, "lbl tiny strong") +
        janLabel +
        label(st.x, 246, `Δ ${fmtDe(amp, 0)} K`, "lbl tiny muted") +
        labels(st.x, 266, st.name, "lbl tiny", "middle", 13)
      );
    })
    .join("");

  return svg(
    580,
    296,
    "Zunehmende Kontinentalität von West nach Ost über Eurasien",
    label(290, 22, "Kontinentalität: Januar- vs. Julimittel von Westeuropa nach Sibirien", "lbl strong") +
      grid +
      bars,
  );
}

/** USA West-East cross-section at ~40° N (Pacific -> Sierra/Rockies -> Great Plains -> Appalachians -> Atlantic). */
export function usaCrossSectionSvg(
  westRainMm: number,
  leeRainMm: number,
  plainsRainMm: number,
  eastRainMm: number,
  airMode: "westwind" | "meridional",
): string {
  const relief = "M40 205 L70 205 L105 148 L130 185 L175 112 L215 170 L370 186 L425 154 L465 198 L540 205 V225 H40 Z";
  const cols = [
    { name: "Pazifik-\nLuv", mm: westRainMm, x: 76 },
    { name: "Großes\nBecken (Lee)", mm: leeRainMm, x: 162 },
    { name: "Great\nPlains", mm: plainsRainMm, x: 296 },
    { name: "Ost-\nküste", mm: eastRainMm, x: 470 },
  ];
  const barMax = 1800;
  const bars = cols
    .map((c) => {
      const h = Math.max(4, Math.min(72, (72 * c.mm) / barMax));
      return (
        `<rect class="geo-rain" x="${c.x - 14}" y="${f1(225 - h)}" width="28" height="${f1(h)}" rx="2"/>` +
        label(c.x, 225 - h - 6, `${fmtDe(c.mm, 0)} mm`, "lbl tiny strong") +
        labels(c.x, 244, c.name, "lbl tiny", "middle", 12)
      );
    })
    .join("");

  const arrows =
    airMode === "westwind"
      ? arrow(42, 92, 102, 76, "geo-wind-arrow") +
        arrow(182, 82, 232, 134, "geo-dry-arrow") +
        label(72, 66, "Feuchte Pazifikluft (Steigungsregen)", "lbl tiny strong", "start") +
        label(245, 118, "Trockener Föhn-Lee", "lbl tiny strong", "start")
      : arrow(290, 56, 290, 122, "geo-cold-arrow") +
        arrow(338, 130, 338, 66, "geo-warm-arrow") +
        label(284, 52, "Polare Kaltluft (Nord)", "lbl tiny strong", "end") +
        label(346, 62, "Golfluft (Süd)", "lbl tiny strong", "start");

  return svg(
    580,
    274,
    "Profilschnitt durch die USA bei 40° N: Relief und Jahresniederschlag",
    label(290, 22, "USA-Kausalprofil (40° N): Reliefbarrieren und Luftmassen", "lbl strong") +
      `<rect class="sea" x="30" y="205" width="42" height="20"/>` +
      `<rect class="sea" x="492" y="205" width="58" height="20"/>` +
      `<path class="geo-sand" d="${relief}"/>` +
      label(175, 102, "Rockies", "lbl tiny strong") +
      label(425, 144, "Appalachen", "lbl tiny strong") +
      arrows +
      bars,
  );
}

/** Agrobusiness Ogallala groundwater + soil erosion live diagram. */
export function ogallalaSoilSvg(
  entnahmeMm: number,
  neubildungMm: number,
  erosionIdx: number,
  methodLabel: string,
): string {
  const maxBar = 140;
  const wEnt = Math.min(260, (260 * entnahmeMm) / maxBar);
  const wNeu = Math.min(260, (260 * neubildungMm) / maxBar);
  const wEro = Math.min(260, (260 * erosionIdx) / 100);
  const tableDrop = Math.min(54, Math.max(8, (entnahmeMm - neubildungMm) * 0.45 + 14));

  return svg(
    580,
    246,
    "Grundwasserbilanz Ogallala-Aquifer und Bodenerosion im US-Agrobusiness",
    label(290, 22, `Agrobusiness-Modell (${methodLabel})`, "lbl strong") +
      `<rect class="geo-ground-band" x="28" y="46" width="220" height="140" rx="8"/>` +
      `<rect class="geo-crop-strip" x="28" y="46" width="220" height="16" rx="4"/>` +
      `<rect class="geo-water-lens" x="36" y="${f1(110 + tableDrop)}" width="204" height="${f1(72 - tableDrop)}" rx="4"/>` +
      label(138, 86, "Ogallala-Grundwasserleiter", "lbl tiny strong") +
      label(138, 174, `Absenkung je nach Entnahme`, "lbl tiny") +
      label(272, 68, "Entnahme", "lbl small", "start") +
      `<rect class="geo-bar-bg" x="272" y="76" width="260" height="20" rx="5"/>` +
      `<rect class="geo-color-1" x="272" y="76" width="${f1(wEnt)}" height="20" rx="5"/>` +
      label(532, 68, `${fmtDe(entnahmeMm, 0)} mm`, "lbl tiny strong", "end") +
      label(272, 118, "Neubildung", "lbl small", "start") +
      `<rect class="geo-bar-bg" x="272" y="126" width="260" height="20" rx="5"/>` +
      `<rect class="geo-color-0" x="272" y="126" width="${f1(wNeu)}" height="20" rx="5"/>` +
      label(532, 118, `${fmtDe(neubildungMm, 0)} mm`, "lbl tiny strong", "end") +
      label(272, 168, "Erosionsdruck", "lbl small", "start") +
      `<rect class="geo-bar-bg" x="272" y="176" width="260" height="20" rx="5"/>` +
      `<rect class="geo-color-3" x="272" y="176" width="${f1(wEro)}" height="20" rx="5"/>` +
      label(532, 168, `${fmtDe(erosionIdx, 0)} Pkt.`, "lbl tiny strong", "end") +
      label(290, 232, "Übersteigt Entnahme die Neubildung (~20 mm/Jahr), sinkt der fossile Grundwasserspiegel ab.", "lbl tiny muted"),
  );
}

/** Water engineering trade-off SVG for China (dam / retention / transfer). */
export function damConflictSvg(
  floodSafety: number,
  socialLoad: number,
  ecoLoad: number,
  stauPct: number,
): string {
  const damH = 62 + stauPct * 0.45;
  return svg(
    580,
    244,
    "Zielkonflikt im Wasserbau zwischen Hochwasserschutz, Sozial- und Ökologielast",
    label(290, 22, "Wasserbau-Abwägung: Schutzgewinn vs. soziale & ökologische Folgen", "lbl strong") +
      `<rect class="geo-sky-band" x="26" y="42" width="226" height="148" rx="8"/>` +
      `<rect class="geo-flood-water" x="26" y="${f1(188 - damH * 0.78)}" width="118" height="${f1(damH * 0.78)}"/>` +
      `<rect class="geo-dam-wall" x="142" y="${f1(188 - damH)}" width="22" height="${f1(damH)}"/>` +
      `<rect class="geo-flood-water" x="164" y="${f1(188 - Math.max(16, (100 - floodSafety) * 0.42))}" width="88" height="${f1(Math.max(16, (100 - floodSafety) * 0.42))}"/>` +
      label(84, 178, "Stausee-Pegel", "lbl tiny strong") +
      label(208, 178, "Unterlauf", "lbl tiny strong") +
      comparisonRow("Schutz vor Flut", floodSafety, 0, 274, 58) +
      comparisonRow("Soziale Last (Umsiedlung)", socialLoad, 1, 274, 108) +
      comparisonRow("Öko-Eingriff (Sediment/Fisch)", ecoLoad, 3, 274, 158) +
      label(290, 230, "Hoher Rückhalt senkt Flutspitzen unterhalb, verschärft aber Stausee-Umsiedlung und Sedimentstau.", "lbl tiny muted"),
  );
}

function comparisonRow(text: string, pct: number, c: number, x: number, y: number): string {
  const w = Math.max(3, Math.min(266, (266 * Math.min(100, Math.max(0, pct))) / 100));
  return (
    label(x, y, text, "lbl small", "start") +
    `<rect class="geo-bar-bg" x="${x}" y="${y + 8}" width="266" height="20" rx="5"/>` +
    `<rect class="geo-color-${c}" x="${x}" y="${y + 8}" width="${f1(w)}" height="20" rx="5"/>` +
    label(x + 266, y, `${fmtDe(pct, 0)} %`, "lbl tiny strong", "end")
  );
}

/** Atoll freshwater lens & Australia drought/fire vulnerability SVG. */
export function oceaniaVulnerabilitySvg(
  mode: "atoll" | "australien",
  seaOrDrought: number,
  protection: number,
  riskIdx: number,
): string {
  if (mode === "atoll") {
    const seaTop = 128 - seaOrDrought * 0.45; // higher sea compresses lens
    const lensH = Math.max(6, 40 - seaOrDrought * 0.45 + protection * 0.14);
    return svg(
      580,
      238,
      "Atoll-Süßwasserlinse unter Meeresspiegelanstieg und Schutzmaßnahmen",
      label(290, 22, "Pazifik-Atoll: Gefährdung der Süßwasserlinse", "lbl strong") +
        `<rect class="geo-sky-band" x="26" y="42" width="240" height="148" rx="8"/>` +
        `<rect class="geo-salt-water" x="26" y="${f1(seaTop)}" width="240" height="${f1(190 - seaTop)}"/>` +
        `<path class="geo-sand" d="M68 ${f1(seaTop + 8)} Q146 86 224 ${f1(seaTop + 8)} L236 186 H56 Z"/>` +
        `<ellipse class="geo-water-lens" cx="146" cy="${f1(136 + seaOrDrought * 0.18)}" rx="56" ry="${f1(lensH * 0.45)}"/>` +
        label(146, 86, "Atoll-Insel (1–3 m ü. M.)", "lbl tiny strong") +
        label(146, 174, "Salzwasser verdrängt Süßwasserlinse", "lbl tiny strong") +
        comparisonRow("Gesamtvulnerabilität", riskIdx, 1, 288, 68) +
        comparisonRow("Schutzwirkung (Mangroven/Tanks)", protection, 0, 288, 128) +
        label(290, 226, "Mangroven und Regenwassertanks dämpfen Schäden spürbar, ersetzen aber keinen globalen Klimaschutz.", "lbl tiny muted"),
    );
  }
  return svg(
    580,
    238,
    "Australien: Dürre- und Buschbrandrisiko vs. Schutzmaßnahmen",
    label(290, 22, "Australien: Dürre- und Buschbrand-Vulnerabilität", "lbl strong") +
      `<rect class="geo-ground-band" x="26" y="42" width="240" height="148" rx="8"/>` +
      `<rect class="geo-fire-glow" x="62" y="${f1(152 - seaOrDrought * 0.72)}" width="168" height="${f1(38 + seaOrDrought * 0.72)}" rx="8"/>` +
      label(146, 80, "Trockenes Eukalyptus-Umland", "lbl tiny strong") +
      label(146, 166, "Hitze- & Brandintensität", "lbl tiny strong") +
      comparisonRow("Brand- & Dürrevulnerabilität", riskIdx, 1, 288, 68) +
      comparisonRow("Schutz (Cultural Burning / Warnsystem)", protection, 0, 288, 128) +
      label(290, 226, "Kontrollierte Frühjahrsfeuer und Frühwarnung dämpfen extreme Hitzeschäden.", "lbl tiny muted"),
  );
}

/** Smartphone supply-chain carbon footprint & metal recycling SVG. */
export function supplyChainBarsSvg(
  repairLabel: string,
  totalKg: number,
  perYearKg: number,
  recyclingPct: number,
): string {
  const wPerYear = Math.max(4, Math.min(520, (520 * perYearKg) / 65));
  const wRec = Math.max(4, Math.min(520, (520 * recyclingPct) / 100));
  return svg(
    580,
    218,
    "Smartphone-Lieferkette: Jährliche Klimabelastung und Metallrecycling",
    label(290, 22, `Smartphone-Lieferkette (${repairLabel})`, "lbl strong") +
      label(28, 62, "Jährliche Klimabelastung (Herstellung + Nutzung / Jahr)", "lbl small", "start") +
      `<rect class="geo-bar-bg" x="28" y="72" width="520" height="24" rx="5"/>` +
      `<rect class="geo-color-1" x="28" y="72" width="${f1(wPerYear)}" height="24" rx="5"/>` +
      label(548, 62, `${fmtDe(perYearKg, 1)} kg CO₂e / Jahr`, "lbl small strong", "end") +
      label(28, 126, "Metall-Recyclingquote (Sekundärrohstoffe)", "lbl small", "start") +
      `<rect class="geo-bar-bg" x="28" y="136" width="520" height="24" rx="5"/>` +
      `<rect class="geo-color-0" x="28" y="136" width="${f1(wRec)}" height="24" rx="5"/>` +
      label(548, 126, `${fmtDe(recyclingPct, 0)} %`, "lbl small strong", "end") +
      label(
        290,
        202,
        `Gesamtbilanz: ${fmtDe(totalKg, 1)} kg CO₂e · Längere Nutzung und Modulbauweise strecken den Herstellungsrucksack.`,
        "lbl tiny muted",
      ),
  );
}

/** Travel sustainability SVG comparing flight CO2/week and local share in Oceania. */
export function travelSustainabilitySvg(
  labelMode: string,
  co2PerWeekKg: number,
  localSharePct: number,
): string {
  const wCo2 = Math.max(4, Math.min(520, (520 * co2PerWeekKg) / 2500));
  const wLoc = Math.max(4, Math.min(520, (520 * localSharePct) / 100));
  return svg(
    580,
    218,
    "Klimabilanz pro Aufenthaltswoche und lokale Wertschöpfung bei Jugendreisen",
    label(290, 22, `Reiseform-Bilanz (${labelMode})`, "lbl strong") +
      label(28, 62, "Flug- & Reiseemission pro Woche", "lbl small", "start") +
      `<rect class="geo-bar-bg" x="28" y="72" width="520" height="24" rx="5"/>` +
      `<rect class="geo-color-1" x="28" y="72" width="${f1(wCo2)}" height="24" rx="5"/>` +
      label(548, 62, `${fmtDe(co2PerWeekKg, 0)} kg CO₂e / Woche`, "lbl small strong", "end") +
      label(28, 126, "Anteil lokaler Wertschöpfung vor Ort (gegen Sickerrate)", "lbl small", "start") +
      `<rect class="geo-bar-bg" x="28" y="136" width="520" height="24" rx="5"/>` +
      `<rect class="geo-color-0" x="28" y="136" width="${f1(wLoc)}" height="24" rx="5"/>` +
      label(548, 126, `${fmtDe(localSharePct, 0)} % lokal`, "lbl small strong", "end") +
      label(290, 202, "Lange Aufenthalte strecken Fernflugemissionen; lokale Betriebe senken die Sickerrate.", "lbl tiny muted"),
  );
}

export function globalisierungChancenRisikenSvg(): string {
  return comparisonBars(
    "Bayerischer Mittelstand & Globalisierung (Orientierungsindex)",
    [
      ["Exportchancen (Spezialmaschinen)", 85, 0],
      ["Know-how & Fachkräfteaustausch", 72, 2],
      ["Lieferketten-Ausfallrisiko", 64, 1],
      ["Preisdruck Standardprodukte", 78, 3],
    ],
    "Pkt.",
    100,
    "Modellwerte (0–100): Chancen durch Weltmärkte stehen konkrete Verwundbarkeiten gegenüber.",
  );
}

export function usaMigrationDisparitaetenSvg(): string {
  return comparisonBars(
    "Bevölkerungsveränderung in ausgewählten US-Staaten (2010–2020)",
    [
      ["Texas (Sun Belt)", 15.9, 0],
      ["Florida (Sun Belt)", 14.6, 0],
      ["USA Gesamt", 7.4, 2],
      ["Pennsylvania (Nordost)", 2.4, 1],
    ],
    "%",
    20,
    "Sun-Belt-Staaten verzeichnen kräftigen Zuzug; einzelne Rust-Belt-Staaten stagnierten oder schrumpften leicht.",
  );
}
