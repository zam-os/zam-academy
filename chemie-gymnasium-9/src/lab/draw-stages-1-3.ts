import {
  BATTERY_CELLS,
  ELECTROLYSIS_SETUPS,
  METAL_REDOX_SERIES,
  PSE_20,
  SALT_FORMATION_ENERGIES,
  SPECTRA,
  SUCCESSIVE_IE,
  balancedMetalRedox,
  formatIonCharge,
  ionChargeByMainGroup,
  saltIonTransferOnly,
  saltTotalReactionEnergy,
  weightedAtomicMass,
} from "../chemistry/model";
import { fmt } from "../exercises/format";
import type { LabKind, LabValues, ReadoutValues } from "../model/types";
import { DONATOR_REACTIONS, FORMEL_SAMPLES } from "./definitions";
import { arrow, circle, handle, line, path, rect, text } from "./svg";

const caption = (content: string) => text(260, 326, content, "lab-text-small", "middle");
const intFmt = (value: number) => String(Math.round(value)).replace("-", "−");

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

export function drawStage1to3(kind: LabKind, v: LabValues, _r: ReadoutValues): string | null {
  switch (kind) {
    case "fehlerquellen": {
      const target = 5.0;
      const mean = target + v.bias;
      const offsets = [-0.4, 0.3, -0.2, 0.4, -0.1, 0.2, -0.3, 0.1];
      let out = rect(36, 36, 448, 224, "lab-plot-bg", 'rx="10"');
      const yTarget = 148;
      // Sollwert-Linie
      out += line(56, yTarget, 464, yTarget, "lab-side-ok");
      out += text(62, yTarget - 8, "Sollwert: 5,0 °C (Blindprobe)", "lab-text-ok", "start");
      if (v.mode === 2) {
        out += rect(100, 92, 320, 108, "lab-fill-bad", 'rx="12"');
        out += text(260, 138, "Nicht messbare Fragestellung", "lab-text-bad", "middle");
        out += text(260, 162, "Keine chemischen Messdaten erfassbar", "lab-text-small", "middle");
      } else {
        const yMean = 148 - v.bias * 26;
        out += line(56, yMean, 464, yMean, Math.abs(v.bias) < 0.05 ? "lab-curve" : "lab-curve-2");
        for (let i = 0; i < v.trials; i++) {
          const px = 82 + i * 48;
          const py = yMean + offsets[i] * 26;
          out += circle(px, py, 6, "lab-point-a");
        }
        out += handle("bias", 442, yMean, "Systematische Abweichung ziehen");
        out += handle("trials", 82 + (v.trials - 1) * 48, 240, "Anzahl Messwiederholungen ziehen");
        out += text(
          260,
          62,
          `Mittelwert: ${fmt(mean, 1)} °C · Stichprobe n = ${v.trials}`,
          Math.abs(v.bias) < 0.05 ? "lab-text-ok" : "lab-text-b",
          "middle",
        );
      }
      return out + caption("Ziehe die Punkte für Abweichung und Wiederholungszahl n.");
    }

    case "formel-uebersetzer": {
      const m = FORMEL_SAMPLES[v.mol];
      const names = ["Molekülformel", "Halbstrukturformel", "Skelettformel", "Räumlich / Keilstrich"];
      const vals = [m.molecular, m.semi, m.skeletal, m.wedge];
      let out = rect(36, 36, 448, 120, "lab-box", 'rx="14"');
      out += text(260, 70, `${m.name} · ${names[v.repr]}`, "lab-text-big", "middle");
      out += text(260, 114, vals[v.repr], "lab-text-a", "middle");
      // Mini-Ansicht von Skelett / Struktur rechts bzw. unten
      out += rect(36, 174, 448, 116, "lab-chip", 'rx="12"');
      if (v.mol === 0) {
        out += line(140, 232, 185, 212, "lab-bond") + line(185, 212, 230, 232, "lab-bond");
        out += text(254, 236, "OH", "lab-text-b", "middle");
        out += circle(140, 232, 5, "lab-atom-c") + circle(185, 212, 5, "lab-atom-c");
      } else if (v.mol === 1) {
        out += line(145, 232, 195, 214, "lab-bond") + line(193, 214, 235, 232, "lab-bond") + line(198, 220, 240, 238, "lab-bond");
        out += text(254, 242, "O", "lab-text-b", "middle");
      } else if (v.mol === 2) {
        out += line(140, 232, 188, 214, "lab-bond") + line(188, 214, 232, 232, "lab-bond");
        out += line(184, 214, 184, 184, "lab-bond") + line(192, 214, 192, 184, "lab-bond");
        out += text(188, 178, "O", "lab-text-b", "middle") + text(254, 236, "OH", "lab-text-b", "middle");
      } else {
        out += line(160, 222, 220, 222, "lab-bond") + line(160, 215, 220, 215, "lab-bond") + line(160, 229, 220, 229, "lab-bond");
        out += text(144, 226, "C (−1)", "lab-text-a", "end") + text(236, 226, "O (+1)", "lab-text-b", "start");
      }
      out += text(365, 216, "Stoff- vs. Teilchenebene:", "lab-text-small", "middle");
      out += text(365, 238, m.molecular, "lab-text", "middle");
      return out + caption("Stoffebene (beobachtbar) vs. Teilchenebene (Teilchenmodell).");
    }

    case "energiestufen": {
      const s = SUCCESSIVE_IE[v.elem];
      const k = Math.min(v.step, s.energies.length);
      const maxE = s.energies[s.energies.length - 1];
      let out = rect(28, 30, 260, 256, "lab-plot-bg", 'rx="10"');
      // Balkendiagramm der Ionisierungsenergien
      s.energies.forEach((val, i) => {
        const x = 44 + i * 46;
        const h = Math.max(8, (Math.log10(val) / Math.log10(maxE)) * 186);
        const y = 252 - h;
        const isCurrent = i + 1 === k;
        const isInner = i + 1 > s.valence;
        const cls = isCurrent ? "lab-bar-b" : isInner ? "lab-bar-c" : "lab-bar-a";
        out += rect(x, y, 32, h, cls, 'rx="4"');
        out += text(x + 16, 270, `IE${i + 1}`, "lab-text-tick", "middle");
        if (isCurrent) out += text(x + 16, y - 6, intFmt(val), "lab-text-small", "middle");
      });
      out += handle("step", 44 + (k - 1) * 46 + 16, 278, "Entferntes Elektron k ziehen");
      // Energiestufen-Schalen rechts
      const cx = 402;
      const cy = 158;
      out += circle(cx, cy, 86, "lab-orbit-fill") + circle(cx, cy, 52, "lab-orbit") + circle(cx, cy, 18, "lab-cation");
      out += text(cx, cy + 4, s.symbol, "lab-atom-label", "middle");
      // Elektronen auf äußerster Stufe (verbleibend)
      const remainingVal = Math.max(0, s.valence - k);
      for (let i = 0; i < remainingVal; i++) {
        const ang = (i / Math.max(1, s.valence)) * Math.PI * 2 - Math.PI / 2;
        out += circle(cx + 86 * Math.cos(ang), cy + 86 * Math.sin(ang), 6, "lab-electron");
      }
      out += text(402, 46, `${s.name}: ${s.valence} Valenzelektronen`, "lab-text", "middle");
      out += text(
        402,
        276,
        k > s.valence ? "Sprung in innere Energiestufe!" : `Valenzelektron ${k} von ${s.valence}`,
        k > s.valence ? "lab-text-bad" : "lab-text-ok",
        "middle",
      );
      return out + caption("Logarithmische Höhe zeigt den Sprung zwischen zwei Energiestufen.");
    }

    case "linienspektrum": {
      const spec = SPECTRA[v.elem];
      const left = 40;
      const right = 480;
      const xOf = (nm: number) => left + ((nm - 390) / (780 - 390)) * (right - left);
      let out = flame(110, 210, spec.flameCss, 0.72);
      out += text(110, 274, `Flamme: ${spec.flameColor}`, "lab-text", "middle");
      // Dunkler Spektralkasten rechts
      out += rect(200, 48, 290, 124, "lab-spectrum-bg", 'rx="8"');
      const sLeft = 212;
      const sRight = 478;
      const sx = (nm: number) => sLeft + ((nm - 390) / (780 - 390)) * (sRight - sLeft);
      for (const l of spec.lines) {
        const lx = sx(l.nm);
        out += `<line x1="${lx.toFixed(1)}" y1="60" x2="${lx.toFixed(1)}" y2="158" stroke="${l.colorHex}" stroke-width="4" />`;
        out += text(lx, 188, `${l.nm} nm`, "lab-text-tick", "middle");
      }
      const cx = sx(v.wl);
      out += line(cx, 52, cx, 168, "lab-side-b");
      out += handle("wl", cx, 110, "Wellenlänge λ auf eine Linie ziehen");
      // Wellenlängenskala unten
      for (const tick of [400, 500, 600, 700]) {
        out += text(sx(tick), 210, `${tick}`, "lab-text-tick", "middle");
      }
      const hit = spec.lines.find((l) => Math.abs(l.nm - v.wl) <= 4);
      out += text(
        345,
        244,
        hit ? `Treffer: ${hit.nm} nm (${hit.label})` : `Cursor: ${v.wl} nm`,
        hit ? "lab-text-ok" : "lab-text",
        "middle",
      );
      void xOf;
      return out + caption(`${spec.name} (${spec.symbol}): Ziehe den Cursor auf Spektrallinien.`);
    }

    case "pse-gekuerzt": {
      const e = PSE_20[v.z - 1];
      let out = "";
      // Kompaktes 8-Spalten × 4-Zeilen gekürztes PSE (H..Ca)
      PSE_20.forEach((el) => {
        const col = el.mainGroup - 1;
        const row = el.period - 1;
        const x = 40 + col * 36;
        const y = 34 + row * 48;
        const cls =
          el.kind === "Metall"
            ? "lab-pse-metal"
            : el.kind === "Halbmetall"
              ? "lab-pse-semi"
              : "lab-pse-nonmetal";
        out += rect(x, y, 32, 42, cls, 'rx="5"');
        if (el.z === v.z) out += rect(x - 2, y - 2, 36, 46, "lab-select", 'rx="7"');
        out += text(x + 16, y + 16, `${el.z}`, "lab-text-tick", "middle");
        out += text(x + 16, y + 33, el.symbol, "lab-atom-label", "middle");
      });
      // Steckbrief rechts
      out += rect(344, 34, 152, 210, "lab-box", 'rx="12"');
      out += text(420, 66, `${e.symbol} · ${e.name}`, "lab-text-big", "middle");
      out += text(420, 96, `Z = ${e.z} Protonen`, "lab-text-small", "middle");
      out += text(420, 118, `A ≈ ${e.massNumber} Nukleonen`, "lab-text-small", "middle");
      out += text(420, 146, `${e.period}. Periode (${e.shells.length} Stufen)`, "lab-text-a", "middle");
      out += text(420, 168, `${e.mainGroup}. Hauptgruppe`, "lab-text-b", "middle");
      out += text(420, 194, `${e.valence} Valenz‑e⁻`, "lab-text-ok", "middle");
      out += text(420, 222, e.kind, "lab-text-muted", "middle");
      return out + caption("Periode = besetzte Energiestufen · Hauptgruppe = Valenzelektronen.");
    }

    case "isotope-modellvergleich": {
      const m1 = v.elem === 0 ? 34.97 : v.elem === 1 ? 10.01 : 23.99;
      const m2 = v.elem === 0 ? 36.97 : v.elem === 1 ? 11.01 : 25.49;
      const l1 = v.elem === 0 ? "³⁵Cl" : v.elem === 1 ? "¹⁰B" : "²⁴Mg";
      const l2 = v.elem === 0 ? "³⁷Cl" : v.elem === 1 ? "¹¹B" : "²⁵/²⁶Mg";
      const avg = weightedAtomicMass([
        { massU: m1, percent: v.pct1 },
        { massU: m2, percent: 100 - v.pct1 },
      ]);
      const p1w = Math.max(4, (v.pct1 / 100) * 340);
      const p2w = Math.max(4, ((100 - v.pct1) / 100) * 340);
      let out = rect(46, 52, 428, 120, "lab-box", 'rx="12"');
      out += text(260, 82, `Mischungsverhältnis: ${v.pct1} % ${l1} · ${100 - v.pct1} % ${l2}`, "lab-text", "middle");
      out += rect(90, 102, p1w, 28, "lab-bar-a", 'rx="4"');
      out += rect(90 + p1w, 102, p2w, 28, "lab-bar-b", 'rx="4"');
      out += handle("pct1", 90 + (v.pct1 / 100) * 340, 116, "Isotopenanteil ziehen");
      // Waage / Skala unten
      const xMin = 90;
      const xMax = 430;
      const frac = (avg - m1) / Math.max(0.01, m2 - m1);
      const xMark = xMin + frac * (xMax - xMin);
      out += line(xMin, 232, xMax, 232, "lab-axis-thick");
      out += circle(xMin, 232, 7, "lab-point-a") + text(xMin, 260, `${fmt(m1, 2)} u`, "lab-text-small", "middle");
      out += circle(xMax, 232, 7, "lab-point-b") + text(xMax, 260, `${fmt(m2, 2)} u`, "lab-text-small", "middle");
      out += circle(xMark, 232, 10, "lab-point-ok");
      out += text(xMark, 208, `Ar = ${fmt(avg, 2)} u`, "lab-text-ok", "middle");
      return out + caption("Der Mittelwert verschiebt sich zum häufigeren Isotop.");
    }

    case "edelgasregel-ionenladung": {
      const zs = [11, 12, 13, 8, 17];
      const z = zs[v.target];
      const el = PSE_20[z - 1];
      const q = z - v.electrons;
      const expectedQ = ionChargeByMainGroup(el.mainGroup, el.z) ?? 0;
      const ok = v.electrons === el.z - expectedQ;
      let out = circle(180, 165, 96, "lab-orbit") + circle(180, 165, 60, "lab-orbit");
      out += circle(180, 165, 24, "lab-cation");
      out += text(180, 170, `${el.symbol} (${z}+)`, "lab-atom-label", "middle");
      // Valenzelektronen außen
      const outer = v.electrons <= 10 ? v.electrons - 2 : v.electrons - 10;
      for (let i = 0; i < Math.max(0, outer); i++) {
        const ang = (i / Math.max(1, outer)) * Math.PI * 2 - Math.PI / 2;
        out += circle(180 + 96 * Math.cos(ang), 165 + 96 * Math.sin(ang), 6.5, "lab-electron");
      }
      out += handle("electrons", 180 + 96, 165, "Elektronenzahl über Ziehen anpassen");
      // Info-Box rechts
      out += rect(316, 70, 174, 186, ok ? "lab-fill-ok-strong" : "lab-box", 'rx="14"');
      out += text(403, 108, `${el.symbol} · Z = ${z}`, "lab-text-big", "middle");
      out += text(403, 138, `Elektronen: ${v.electrons}`, "lab-text", "middle");
      out += text(403, 168, `Ladung: ${formatIonCharge(q)}`, q === 0 ? "lab-text-muted" : "lab-text-b", "middle");
      out += text(403, 210, ok ? "Edelgaskonfiguration!" : "Noch keine Edelgasschale", ok ? "lab-text-ok" : "lab-text-small", "middle");
      return out + caption("Elektronen abgeben oder aufnehmen bis zur Edelgasschale.");
    }

    case "elektrolyse": {
      const s = ELECTROLYSIS_SETUPS[v.setup];
      const active = v.voltage >= s.minVoltage;
      let out = rect(110, 110, 300, 170, "lab-glass-box", 'rx="10"');
      out += rect(114, 150, 292, 126, active ? "lab-sol-blue" : "lab-sol-clear", 'rx="6"');
      // Elektroden
      out += rect(150, 96, 20, 150, "lab-shape-2", 'rx="4"') + text(160, 86, "Kathode (−)", "lab-text-a", "middle");
      out += rect(350, 96, 20, 150, "lab-shape-2", 'rx="4"') + text(360, 86, "Anode (+)", "lab-text-b", "middle");
      // Stromquelle oben
      out += rect(206, 26, 108, 46, "lab-chip", 'rx="10"');
      out += text(260, 54, `${fmt(v.voltage, 1)} V`, active ? "lab-text-ok" : "lab-text", "middle");
      out += handle("voltage", 206 + (v.voltage / 5.0) * 108, 72, "Gleichspannung U ziehen");
      // Ionen und Abscheidung
      out += circle(210, 210, 14, "lab-cation") + text(210, 214, s.cation.replace(/[²⁺]/g, ""), "lab-atom-label", "middle");
      out += circle(306, 210, 14, "lab-anion") + text(306, 214, s.anion.replace(/[⁻]/g, ""), "lab-atom-label", "middle");
      if (active) {
        out += arrow(200, 185, 172, 185, "lab-side-a", 2.2);
        out += arrow(320, 185, 348, 185, "lab-side-b", 2.2);
        out += text(160, 266, s.cathodeReaction, "lab-text-small", "middle");
        out += text(360, 266, s.anodeReaction, "lab-text-small", "middle");
      } else {
        out += text(260, 258, `Mindestspannung ca. ${fmt(s.minVoltage, 1)} V`, "lab-text-small", "middle");
      }
      return out + caption(`${s.name}: Kathode (−) reduziert, Anode (+) oxidiert.`);
    }

    case "salzbildung-energie": {
      const s = SALT_FORMATION_ENERGIES[v.salt];
      const e0 = 0;
      const e1 = s.atomizationAndDissociation;
      const e2 = e1 + s.ionizationEnergy;
      const e3 = e2 + s.electronGainEnergy;
      const e4 = saltTotalReactionEnergy(s);
      const levels = [e0, e1, e2, e3, e4];
      const names = ["Elemente", "Atome (g)", "Ionenbildung", "Anionen", "Salzkristall"];
      const yScale = (val: number) => 170 - (val / Math.max(600, e2)) * 120;
      let out = rect(30, 28, 460, 268, "lab-plot-bg", 'rx="10"');
      out += line(46, yScale(0), 474, yScale(0), "lab-dashed");
      levels.forEach((val, idx) => {
        const x = 60 + idx * 82;
        const y = Math.max(46, Math.min(274, yScale(val)));
        out += line(x, y, x + 56, y, idx === v.step ? "lab-side-b" : "lab-side-a");
        out += text(x + 28, y - 6, names[idx], "lab-text-tick", "middle");
      });
      const curY = Math.max(46, Math.min(274, yScale(levels[v.step])));
      out += handle("step", 88 + v.step * 82, curY, "Energieschritt ziehen");
      out += text(
        260,
        282,
        `Nur Ionenbildung: +${intFmt(saltIonTransferOnly(s))} kJ/mol · Mit Gitterenergie (${intFmt(s.latticeEnergy)}): ${intFmt(e4)} kJ/mol`,
        "lab-text-small",
        "middle",
      );
      return out + caption(`${s.name} (${s.formula}): Gitterenergie macht Reaktion exotherm.`);
    }

    case "donator-akzeptor": {
      const r = DONATOR_REACTIONS[v.rx];
      let out = rect(40, 62, 180, 174, "lab-fill-a", 'rx="14"');
      out += rect(300, 62, 180, 174, "lab-fill-b", 'rx="14"');
      out += text(130, 92, "Donator (Reduktionsmittel)", "lab-text-small", "middle");
      out += text(390, 92, "Akzeptor (Oxidationsmittel)", "lab-text-small", "middle");
      out += text(130, 134, r.donator, "lab-text", "middle");
      out += text(390, 134, r.acceptor, "lab-text", "middle");
      out += text(130, 198, r.oxHalf, "lab-text-a", "middle");
      out += text(390, 198, r.redHalf, "lab-text-b", "middle");
      if (v.phase >= 1) {
        out += arrow(224, 148, 294, 148, "lab-side-ok", 3.2);
        out += text(260, 134, `${r.electrons} e⁻`, "lab-text-ok", "middle");
      }
      out += text(260, 268, v.phase === 2 ? `Gesamt: ${r.overall}` : "Phase 0→2 zeigt Übergang und Produkte", "lab-text", "middle");
      return out + caption("Oxidation = Elektronenabgabe · Reduktion = Elektronenaufnahme.");
    }

    case "metall-tauchversuch": {
      const m = METAL_REDOX_SERIES[v.metal];
      const ion = METAL_REDOX_SERIES[v.ion];
      const res = balancedMetalRedox(v.metal, v.ion);
      const solCls = v.ion === 4 ? "lab-sol-blue" : v.ion === 3 ? "lab-sol-clear" : "lab-sol-clear";
      let out = rect(140, 66, 240, 200, "lab-glass-box", 'rx="12"');
      out += rect(146, 126, 228, 134, solCls, 'rx="6"');
      // Metallblech
      out += rect(238, 42, 44, 178, "lab-shape-2", 'rx="6"');
      if (v.dipped === 1 && res.occurs) {
        out += rect(236, 128, 48, 92, ion.symbol === "Cu" ? "lab-atom-cu" : "lab-atom-ag", 'rx="4"');
      }
      out += text(260, 32, `${m.symbol}‑Blech in ${ion.ionFormula}‑Lösung`, "lab-text", "middle");
      out += text(
        260,
        292,
        v.dipped === 0 ? "Bereit zum Eintauchen" : res.occurs ? res.overall : `Keine Reaktion (${m.symbol} ist edler/gleich edel)`,
        v.dipped === 0 ? "lab-text-muted" : res.occurs ? "lab-text-ok" : "lab-text-bad",
        "middle",
      );
      return out + caption("Unedleres Metall überträgt Elektronen auf edlere Metall‑Ionen.");
    }

    case "redoxreihe": {
      let out = "";
      METAL_REDOX_SERIES.forEach((m, idx) => {
        const y = 44 + idx * 40;
        const w = 70 + m.reducingRank * 40;
        const sel = idx === v.metalA || idx === v.metalB;
        out += rect(90, y, w, 26, sel ? "lab-bar-b" : "lab-bar-a", 'rx="6"');
        out += text(80, y + 18, `${m.symbol} / ${m.ionFormula}`, "lab-text", "end");
        out += text(98 + w, y + 18, idx === 0 ? "sehr unedel" : idx === 5 ? "edel" : "", "lab-text-small", "start");
      });
      return out + caption("Oben = stärkerer Donator (gibt leichter Elektronen ab).");
    }

    case "batterie-labor": {
      const c = BATTERY_CELLS[v.cell];
      const on = v.closed === 1;
      let out = rect(60, 128, 160, 136, "lab-glass-box", 'rx="10"') + rect(300, 128, 160, 136, "lab-glass-box", 'rx="10"');
      out += rect(210, 152, 100, 26, "lab-insulation", 'rx="6"') + text(260, 169, "Stromschlüssel", "lab-text-tick", "middle");
      out += rect(108, 108, 22, 120, "lab-shape-2", 'rx="4"') + text(98, 98, "Anode (−)", "lab-text-a", "end");
      out += rect(390, 108, 22, 120, "lab-shape-2", 'rx="4"') + text(422, 98, "Kathode (+)", "lab-text-b", "start");
      // Draht und Lampe oben
      out += path("M 119 108 V 52 H 236 M 284 52 H 401 V 108", "lab-wire");
      out += circle(260, 52, 22, on ? "lab-lamp-on" : "lab-lamp-off");
      out += text(260, 57, `${fmt(c.voltageV, 2)} V`, "lab-atom-label", "middle");
      if (on) {
        out += arrow(150, 40, 218, 40, "lab-side-a", 2.2) + text(184, 30, "e⁻", "lab-text-a", "middle");
        out += arrow(302, 40, 370, 40, "lab-side-a", 2.2);
      }
      out += text(140, 286, c.anodeReaction, "lab-text-small", "middle");
      out += text(380, 286, c.cathodeReaction, "lab-text-small", "middle");
      return out + caption(`${c.name}: Elektronen fließen außen vom Minus- zum Pluspol.`);
    }

    case "akku-zyklus": {
      const charging = v.mode === 1;
      let out = rect(130, 84, 260, 104, "lab-box", 'rx="14"');
      out += rect(390, 114, 16, 44, "lab-shape-2", 'rx="4"');
      const fillW = Math.max(0, (v.soc / 100) * 244);
      out += rect(138, 92, fillW, 88, v.soc > 20 ? "lab-fill-ok-strong" : "lab-fill-bad", 'rx="8"');
      out += handle("soc", 138 + fillW, 136, "Ladezustand in Prozent ziehen");
      out += text(260, 142, `${v.soc} % geladen`, "lab-text-big", "middle");
      out += text(
        260,
        228,
        charging ? "Laden = erzwungene Elektrolyse (Zn²⁺ + 2 I⁻ → Zn + I₂)" : "Entladen = freiwillig (Zn + I₂ → Zn²⁺ + 2 I⁻)",
        charging ? "lab-text-b" : "lab-text-a",
        "middle",
      );
      out += text(260, 258, `Reaktanten Zn/I₂: ${v.soc} % · Produkte Zn²⁺/I⁻: ${100 - v.soc} %`, "lab-text-small", "middle");
      return out + caption("Laden und Entladen kehren die Redoxreaktion um.");
    }

    default:
      return null;
  }
}
