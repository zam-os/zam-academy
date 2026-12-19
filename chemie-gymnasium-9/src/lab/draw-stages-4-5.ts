import {
  BOILING_SERIES_M60,
  DIPOLE_MOLECULES,
  EN_ELEMENTS,
  FORMAL_CHARGE_SPECIES,
  FUNCTIONAL_GROUPS,
  HYDROCARBON_ISOMERS,
  POLYOL_VISCOSITY,
  SALT_SOLUTION_DATA,
  SOLUBILITY_CASES,
  bondPolarity,
  ezConfiguration,
  formalCharge,
  h2PotentialEnergy,
  he2RepulsionEnergy,
  lookupEpa,
  orbitalOccupancy,
  solutionDeltaT,
  waterDensity,
} from "../chemistry/model";
import { fmt, round } from "../exercises/format";
import type { LabKind, LabValues, ReadoutValues } from "../model/types";
import {
  DARSTELLUNG_MOLECULES,
  FUNCTIONAL_SAMPLES,
  ISOMER_PRESETS,
  LEWIS_MOLECULES,
  iupacOxygenResult,
} from "./definitions";
import { Plot, arrow, circle, clipped, handle, line, rect, text } from "./svg";

const caption = (content: string) => text(260, 326, content, "lab-text-small", "middle");
const MO_PLOT = new Plot(40, 220, -480, 220, { x: 56, y: 24, w: 432, h: 252 });
const DENS_PLOT = new Plot(-10, 25, 0.9, 1.01, { x: 56, y: 24, w: 230, h: 248 });

export function drawStage4to5(kind: LabKind, v: LabValues, _r: ReadoutValues): string | null {
  switch (kind) {
    case "orbital-valenzstrich": {
      const st = orbitalOccupancy(v.valence, v.period1 === 1);
      const count = st.orbitalSlots;
      const startX = count === 1 ? 210 : 72;
      let out = "";
      for (let i = 0; i < count; i++) {
        const cx = startX + i * 100;
        const isPaired = i < st.pairedOccupied;
        const isSingle = i >= st.pairedOccupied && i < st.pairedOccupied + st.singleOccupied;
        out += circle(cx, 126, 38, isPaired ? "lab-orbital-pair" : "lab-orbital");
        if (isPaired) {
          out += circle(cx - 12, 126, 7, "lab-electron") + circle(cx + 12, 126, 7, "lab-electron");
          out += text(cx, 184, "Elektronenpaar", "lab-text-c", "middle");
        } else if (isSingle) {
          out += circle(cx, 126, 7, "lab-electron");
          out += text(cx, 184, "einfach (bindend)", "lab-text-a", "middle");
        } else {
          out += text(cx, 184, "unbesetzt", "lab-text-muted", "middle");
        }
      }
      out += handle("valence", 72 + ((v.valence - 1) / 7) * 376, 232, "Valenzelektronen ziehen");
      out += line(72, 232, 448, 232, "lab-axis");
      out += text(260, 272, `Bindigkeit = ${st.singleOccupied} · freie Paare = ${st.pairedOccupied}`, "lab-text-big", "middle");
      return out + caption("Einfach besetzte Valenzorbitale bestimmen die typische Bindigkeit.");
    }

    case "mo-wasserstoff": {
      const f = v.pair === 0 ? h2PotentialEnergy : he2RepulsionEnergy;
      const curE = f(v.dist);
      const pt = MO_PLOT.P(v.dist, curE);
      let out = `<defs>${MO_PLOT.clip("mo-clip")}</defs>`;
      out += MO_PLOT.grid(30, 30, "r / pm", "E / kJ/mol", 100, 100);
      out += clipped("mo-clip", MO_PLOT.graph(f, v.pair === 0 ? "lab-curve" : "lab-curve-2"));
      out += circle(pt.x, pt.y, 7, "lab-fill-b-strong");
      out += handle("dist", pt.x, pt.y, "Kernabstand r auf der Potentialkurve ziehen");
      // MO-Schema-Kasten rechts oben
      out += rect(340, 36, 134, 86, "lab-panel", 'rx="8"');
      out += line(360, 62, 454, 62, "lab-orbital-anti") + text(462, 66, "σ*", "lab-text-small", "start");
      out += line(360, 102, 454, 102, "lab-side-a") + text(462, 106, "σ", "lab-text-small", "start");
      out += circle(394, 102, 5, "lab-electron") + circle(418, 102, 5, "lab-electron");
      if (v.pair === 1) {
        out += circle(394, 62, 5, "lab-electron") + circle(418, 62, 5, "lab-electron");
      }
      return out + caption(v.pair === 0 ? `H₂ bei r = ${v.dist} pm: E = ${fmt(round(curE, 0), 0)} kJ/mol` : "He₂: antibindendes σ* besetzt → keine Bindung.");
    }

    case "lewis-labor": {
      const m = LEWIS_MOLECULES[v.mol];
      const bondCls = v.focus === 2 ? "lab-thin" : "lab-side-a";
      const pairCls = v.focus === 1 ? "lab-thin" : "lab-side-c";
      const centralAtoms = ["O", "N", "C", "C", "N", "Cl"];
      const centralSym = centralAtoms[v.mol] ?? "X";
      let out = rect(60, 44, 400, 210, "lab-box", 'rx="14"');
      out += text(260, 74, `${m.name} (${m.formula})`, "lab-text-big", "middle");
      // Sauberes Valenzstrich-Schema je Molekül
      out += circle(260, 148, 18, "lab-atom-n") + text(260, 153, centralSym, "lab-atom-label", "middle");
      if (v.mol === 0) {
        // H2O
        out += line(244, 156, 198, 180, bondCls) + line(276, 156, 322, 180, bondCls);
        out += circle(184, 186, 13, "lab-atom-h") + text(184, 190, "H", "lab-atom-label", "middle");
        out += circle(336, 186, 13, "lab-atom-h") + text(336, 190, "H", "lab-atom-label", "middle");
        out += line(248, 122, 272, 122, pairCls) + line(248, 114, 272, 114, pairCls);
      } else if (v.mol === 1) {
        // NH3
        out += line(244, 156, 198, 182, bondCls) + line(260, 166, 260, 194, bondCls) + line(276, 156, 322, 182, bondCls);
        out += circle(186, 188, 12, "lab-atom-h") + text(186, 192, "H", "lab-atom-label", "middle");
        out += circle(260, 206, 12, "lab-atom-h") + text(260, 210, "H", "lab-atom-label", "middle");
        out += circle(334, 188, 12, "lab-atom-h") + text(334, 192, "H", "lab-atom-label", "middle");
        out += line(246, 122, 274, 122, pairCls);
      } else if (v.mol === 2) {
        // CH4
        out += line(260, 130, 260, 102, bondCls) + line(260, 166, 260, 194, bondCls);
        out += line(242, 148, 214, 148, bondCls) + line(278, 148, 306, 148, bondCls);
        for (const [hx, hy] of [[260, 92], [260, 204], [202, 148], [318, 148]]) {
          out += circle(hx, hy, 12, "lab-atom-h") + text(hx, hy + 4, "H", "lab-atom-label", "middle");
        }
      } else if (v.mol === 3) {
        // CO2
        out += line(206, 144, 242, 144, bondCls) + line(206, 152, 242, 152, bondCls);
        out += line(278, 144, 314, 144, bondCls) + line(278, 152, 314, 152, bondCls);
        out += circle(190, 148, 16, "lab-atom-o") + text(190, 153, "O", "lab-atom-label", "middle");
        out += circle(330, 148, 16, "lab-atom-o") + text(330, 153, "O", "lab-atom-label", "middle");
        out += line(174, 126, 206, 126, pairCls) + line(174, 170, 206, 170, pairCls);
        out += line(314, 126, 346, 126, pairCls) + line(314, 170, 346, 170, pairCls);
      } else if (v.mol === 4) {
        // N2
        out += line(278, 141, 326, 141, bondCls) + line(278, 148, 326, 148, bondCls) + line(278, 155, 326, 155, bondCls);
        out += circle(344, 148, 18, "lab-atom-n") + text(344, 153, "N", "lab-atom-label", "middle");
        out += line(234, 134, 234, 162, pairCls) + line(370, 134, 370, 162, pairCls);
      } else {
        // HCl
        out += line(206, 148, 242, 148, bondCls);
        out += circle(192, 148, 13, "lab-atom-h") + text(192, 152, "H", "lab-atom-label", "middle");
        out += line(248, 122, 272, 122, pairCls) + line(248, 174, 272, 174, pairCls) + line(286, 134, 286, 162, pairCls);
      }
      out += text(172, 234, `Bindende Paare: ${m.bondingPairs}`, "lab-text-a", "middle");
      out += text(348, 234, `Freie Paare (Zentralatom): ${m.lonePairsCentral}`, "lab-text-c", "middle");
      return out + caption("Valenzstrichformeln zeigen bindende und freie Elektronenpaare.");
    }

    case "mesomerie-formal": {
      const sp = FORMAL_CHARGE_SPECIES[v.species];
      let out = rect(46, 44, 428, 220, "lab-box", 'rx="14"');
      out += text(260, 76, `${sp.name} (${sp.formula}) · Ansicht ${v.struct}/3`, "lab-text-big", "middle");
      sp.atoms.forEach((a, idx) => {
        const y = 120 + idx * 42;
        const fc = formalCharge(a.valence, a.freeE, a.bonds);
        const fcTxt = fc === 0 ? "0" : fc > 0 ? `+${fc}` : String(fc).replace("-", "−");
        out += rect(74, y - 20, 372, 34, "lab-chip", 'rx="8"');
        out += text(92, y + 2, `${a.label}: ${a.valence} − ${a.freeE} − ${a.bonds}`, "lab-text", "start");
        out += text(428, y + 2, `FL = ${fcTxt}`, fc === 0 ? "lab-text-ok" : "lab-text-b", "end");
      });
      return out + caption("Formalladung = Valenzelektronen − freie Elektronen − Bindungszahl.");
    }

    case "epa-geometrie": {
      const g = lookupEpa(v.bonding, v.lone);
      const cx = 240;
      const cy = 152;
      let out = rect(36, 32, 448, 250, "lab-box", 'rx="14"');
      if (g) {
        // Partner zeichnen nach Bindungspartnerzahl
        const angles =
          g.totalGroups === 2
            ? [180, 0]
            : g.totalGroups === 3
              ? [-90, 150, 30]
              : [-90, 165, 65, -20];
        for (let i = 0; i < g.bondingGroups; i++) {
          const rad = (angles[i] * Math.PI) / 180;
          const px = cx + 76 * Math.cos(rad);
          const py = cy + 76 * Math.sin(rad);
          out += line(cx, cy, px, py, "lab-bond");
          out += circle(px, py, 14, "lab-atom-h");
        }
        for (let j = g.bondingGroups; j < g.totalGroups; j++) {
          const rad = (angles[j] * Math.PI) / 180;
          const px = cx + 52 * Math.cos(rad);
          const py = cy + 52 * Math.sin(rad);
          out += circle(px, py, 16, "lab-orbital-pair");
        }
        out += circle(cx, cy, 18, "lab-atom-c");
        out += text(cx, 58, `${g.molecularShape} · Winkel ca. ${fmt(g.angleDeg, 1)}°`, "lab-text-big", "middle");
        out += text(cx, 266, `Elektronengruppen: ${g.totalGroups} (${g.electronGeometry}) · Bsp.: ${g.example}`, "lab-text-small", "middle");
      } else {
        out += text(cx, 154, "Kombination überschreitet 4 Elektronengruppen (Oktett)", "lab-text-bad", "middle");
      }
      out += handle("bonding", 110 + (v.bonding - 2) * 140, 296, "Zahl der Bindungspartner ziehen");
      return out + caption("Freie Paare brauchen mehr Raum und verkleinern den Bindungswinkel.");
    }

    case "darstellungs-wechsler": {
      const m = DARSTELLUNG_MOLECULES[v.mol];
      const modes = ["Molekülformel", "Valenzstrichformel", "Halbstrukturformel", "Skelettformel", "Keilstrichformel"];
      const texts = [m.molecular, m.valenz, m.half, m.skeletal, m.wedge];
      let out = rect(46, 52, 428, 196, "lab-box", 'rx="14"');
      out += text(260, 92, `${m.name}`, "lab-text-big", "middle");
      out += text(260, 124, modes[v.mode], "lab-text-a", "middle");
      out += rect(76, 144, 368, 66, "lab-fill-ok", 'rx="10"');
      out += text(260, 182, texts[v.mode], "lab-text", "middle");
      return out + caption("Darstellung passend wählen: Summen-, Bau- oder 3D‑Keilformel.");
    }

    case "isomere-baukasten": {
      const p = ISOMER_PRESETS[v.preset];
      let out = rect(46, 48, 428, 224, "lab-box", 'rx="14"');
      out += text(260, 82, `${p.name} · ${p.formula}`, "lab-text-big", "middle");
      if (p.ring === 1) {
        const sides = p.chain;
        for (let i = 0; i < sides; i++) {
          const a1 = (i / sides) * Math.PI * 2 - Math.PI / 2;
          const a2 = ((i + 1) / sides) * Math.PI * 2 - Math.PI / 2;
          const x1 = 260 + 54 * Math.cos(a1);
          const y1 = 172 + 54 * Math.sin(a1);
          const x2 = 260 + 54 * Math.cos(a2);
          const y2 = 172 + 54 * Math.sin(a2);
          out += line(x1, y1, x2, y2, "lab-bond");
          out += circle(x1, y1, 10, "lab-atom-c");
        }
      } else {
        const x0 = 260 - ((p.chain - 1) * 56) / 2;
        for (let i = 0; i < p.chain - 1; i++) {
          out += line(x0 + i * 56, 174, x0 + (i + 1) * 56, 174, "lab-bond");
        }
        for (let i = 0; i < p.chain; i++) {
          out += circle(x0 + i * 56, 174, 10, "lab-atom-c");
        }
        if (p.branches >= 1) {
          const bx = x0 + 56;
          out += line(bx, 174, bx, 126, "lab-bond") + circle(bx, 126, 10, "lab-atom-c");
        }
        if (p.branches >= 2) {
          const bx = x0 + 56;
          out += line(bx, 174, bx, 222, "lab-bond") + circle(bx, 222, 10, "lab-atom-c");
        }
      }
      return out + caption(p.kind);
    }

    case "ez-isomerie": {
      const lTopLabel = v.left === 1 ? "H" : "CH₃";
      const lBotLabel = v.left === 0 ? "H" : "CH₃";
      const rTopLabel = v.right === 0 ? "CH₃" : "H";
      const rBotLabel = v.right === 0 ? "H" : "CH₃";
      const cfg =
        v.left === 2
          ? "keine"
          : ezConfiguration(
              v.left === 0 ? 6 : 1,
              v.left === 0 ? 1 : 6,
              v.right === 0 ? 6 : 1,
              v.right === 0 ? 1 : 6,
            );
      let out = rect(60, 44, 400, 232, "lab-box", 'rx="14"');
      // C=C Doppelbindung
      out += line(215, 155, 305, 155, "lab-bond") + line(215, 165, 305, 165, "lab-bond");
      out += line(215, 160, 150, 106, "lab-bond") + line(215, 160, 150, 214, "lab-bond");
      out += line(305, 160, 370, 106, "lab-bond") + line(305, 160, 370, 214, "lab-bond");
      out += circle(215, 160, 14, "lab-atom-c") + text(215, 164, "C", "lab-atom-label", "middle");
      out += circle(305, 160, 14, "lab-atom-c") + text(305, 164, "C", "lab-atom-label", "middle");
      out += text(136, 102, lTopLabel, lTopLabel === "CH₃" ? "lab-text-a" : "lab-text-muted", "end");
      out += text(136, 220, lBotLabel, lBotLabel === "CH₃" ? "lab-text-a" : "lab-text-muted", "end");
      out += text(384, 102, rTopLabel, rTopLabel === "CH₃" ? "lab-text-b" : "lab-text-muted", "start");
      out += text(384, 220, rBotLabel, rBotLabel === "CH₃" ? "lab-text-b" : "lab-text-muted", "start");
      out += text(
        260,
        258,
        cfg === "keine" ? "Keine E/Z‑Isomerie" : `Konfiguration: (${cfg})‑But‑2‑en`,
        cfg === "keine" ? "lab-text-bad" : "lab-text-ok",
        "middle",
      );
      return out + caption("Gleiche Seite = (Z)usammen · gegenüberliegende Seite = (E)ntgegen.");
    }

    case "bindungspolaritaet": {
      const ea = EN_ELEMENTS[v.a];
      const eb = EN_ELEMENTS[v.b];
      const pol = bondPolarity(ea.en, eb.en);
      const shift = clampOffset((eb.en - ea.en) * 28, -56, 56);
      let out = rect(66, 56, 388, 196, "lab-box", 'rx="14"');
      // Elektronendichtewolke verschoben zum elektronegativeren Atom
      out += `<ellipse cx="${(260 + shift * 0.45).toFixed(1)}" cy="146" rx="108" ry="42" class="${pol.deltaEn > 0.4 ? "lab-esp-neg" : "lab-esp-mid"}" />`;
      out += circle(185, 146, 22, "lab-atom-n") + text(185, 151, ea.symbol, "lab-atom-label", "middle");
      out += circle(335, 146, 22, "lab-atom-o") + text(335, 151, eb.symbol, "lab-atom-label", "middle");
      out += text(185, 196, `EN = ${fmt(ea.en, 1)}`, "lab-text-small", "middle");
      out += text(335, 196, `EN = ${fmt(eb.en, 1)}`, "lab-text-small", "middle");
      if (ea.en !== eb.en) {
        out += ea.en > eb.en
          ? arrow(305, 108, 215, 108, "lab-side-a", 2.5) + text(185, 108, "δ⁻", "lab-text-bad", "middle") + text(335, 108, "δ⁺", "lab-text-a", "middle")
          : arrow(215, 108, 305, 108, "lab-side-a", 2.5) + text(185, 108, "δ⁺", "lab-text-a", "middle") + text(335, 108, "δ⁻", "lab-text-bad", "middle");
      }
      out += text(260, 282, `ΔEN = ${fmt(pol.deltaEn, 1)} → ${pol.kind}`, "lab-text", "middle");
      return out + caption("Großes ΔEN zieht das Paar zum elektronegativeren Atom.");
    }

    case "molekuelpolaritaet-dipol": {
      const m = DIPOLE_MOLECULES[v.mol];
      const fieldOn = v.field === 1;
      let out = rect(60, 48, 400, 214, "lab-box", 'rx="14"');
      if (fieldOn) {
        out += rect(76, 86, 24, 140, "lab-esp-neg", 'rx="6"') + text(88, 160, "−", "lab-text-big", "middle");
        out += rect(420, 86, 24, 140, "lab-esp-pos", 'rx="6"') + text(432, 160, "+", "lab-text-big", "middle");
      }
      // Ladungscodierte Elektronendichteoberfläche schematisch
      if (m.isDipole) {
        const shiftX = fieldOn ? -24 : 0;
        out += circle(246 + shiftX, 146, 36, "lab-esp-neg") + text(232 + shiftX, 150, "δ⁻", "lab-text", "middle");
        out += circle(286 + shiftX, 162, 30, "lab-esp-pos") + text(296 + shiftX, 166, "δ⁺", "lab-text", "middle");
      } else {
        out += circle(260, 154, 46, "lab-esp-mid") + text(260, 158, m.formula, "lab-text-big", "middle");
      }
      out += text(260, 76, `${m.name} (${m.shape})`, "lab-text", "middle");
      out += text(
        260,
        244,
        m.isDipole ? (fieldOn ? "Dipol richtet sich im Feld aus!" : "Dipol (unsymmetrisch)") : "Ladungsschwerpunkte fallen zusammen (kein Dipol)",
        m.isDipole ? "lab-text-ok" : "lab-text-muted",
        "middle",
      );
      return out + caption("Rot (δ⁻) und Blau (δ⁺) getrennt → polares Dipolmolekül.");
    }

    case "funktionsgruppen-scanner": {
      const s = FUNCTIONAL_SAMPLES[v.sample];
      const g = FUNCTIONAL_GROUPS[v.highlight];
      const match = s.multi ? v.highlight === 0 || v.highlight === 3 : s.group === v.highlight;
      let out = rect(46, 52, 428, 200, match ? "lab-fill-ok" : "lab-box", 'rx="14"');
      out += text(260, 96, s.name, "lab-text-big", "middle");
      out += text(260, 134, s.formula, "lab-text-a", "middle");
      out += rect(96, 156, 328, 66, "lab-panel", 'rx="10"');
      out += text(260, 184, `Gesucht: ${g.groupName} (${g.formulaPattern})`, "lab-text", "middle");
      out += text(260, 208, match ? "In diesem Molekül vorhanden!" : "Nicht enthalten", match ? "lab-text-ok" : "lab-text-bad", "middle");
      return out + caption("Funktionelle Gruppen prägen Stoffklasse und Reaktionen.");
    }

    case "iupac-baukasten": {
      const res = iupacOxygenResult(v.chain, v.group, v.pos);
      let out = rect(36, 48, 448, 214, res.valid ? "lab-fill-ok" : "lab-fill-bad", 'rx="14"');
      const x0 = 260 - ((v.chain - 1) * 64) / 2;
      for (let i = 0; i < v.chain - 1; i++) {
        out += line(x0 + i * 64, 156, x0 + (i + 1) * 64, 156, "lab-bond");
      }
      for (let i = 0; i < v.chain; i++) {
        const cx = x0 + i * 64;
        const isPos = i + 1 === v.pos;
        out += circle(cx, 156, 15, isPos ? "lab-atom-o" : "lab-atom-c");
        out += text(cx, 160, `C${i + 1}`, "lab-atom-label", "middle");
      }
      out += text(260, 92, res.name, "lab-text-big", "middle");
      out += text(260, 212, res.formula, "lab-text", "middle");
      return out + caption(res.note.slice(0, 74));
    }

    case "wechselwirkungen-modell": {
      const gap = (v.dist - 140) * 0.6;
      const x1 = 220 - gap * 0.5;
      const x2 = 300 + gap * 0.5;
      const strength = round([6, 18, 42, 85][v.kind] * Math.pow(200 / v.dist, 2.2), 1);
      let out = rect(36, 44, 448, 224, "lab-box", 'rx="14"');
      out += circle(x1, 146, 30, v.kind === 3 ? "lab-cation" : "lab-atom-o");
      out += circle(x2, 146, 30, v.kind >= 1 ? "lab-atom-n" : "lab-atom-c");
      out += line(x1 + 32, 146, x2 - 32, 146, v.kind >= 2 ? "lab-hbond" : "lab-vdw");
      out += handle("dist", x2, 146, "Abstand zwischen den Teilchen ziehen");
      const barW = Math.min(340, strength * 3.2);
      out += rect(90, 214, barW, 22, v.kind >= 2 ? "lab-bar-ok" : "lab-bar-a", 'rx="6"');
      out += text(260, 202, `Relative Anziehung: ${fmt(strength, 1)} (Abstand ${v.dist} pm)`, "lab-text", "middle");
      return out + caption("H‑Brücken und Ion‑Dipol‑Kräfte sind stärker als London‑Kräfte.");
    }

    case "eigenschaften-vergleich": {
      let out = rect(30, 32, 460, 250, "lab-plot-bg", 'rx="10"');
      if (v.series === 2) {
        POLYOL_VISCOSITY.forEach((p, i) => {
          const y = 74 + i * 64;
          const barW = Math.max(12, Math.log10(p.viscosityMPas * 10 + 1) * 70);
          out += text(46, y - 6, `${p.name}`, "lab-text", "start");
          out += rect(46, y + 4, barW, 24, "lab-bar-c", 'rx="5"');
          const visc = p.viscosityMPas >= 1000 ? String(Math.round(p.viscosityMPas)) : fmt(p.viscosityMPas, 1);
          out += text(54 + barW, y + 21, `${visc} mPa·s`, "lab-text-small", "start");
        });
      } else {
        const list =
          v.series === 0
            ? BOILING_SERIES_M60.filter((r) => r.name !== "Propanal")
            : HYDROCARBON_ISOMERS.slice(2, 5);
        const yTemp = 250 - ((v.temp + 20) / 160) * 180;
        out += line(44, yTemp, 476, yTemp, "lab-side-b");
        out += text(470, yTemp - 6, `${fmt(v.temp, 0)} °C`, "lab-text-b", "end");
        list.forEach((item, i) => {
          const x = 70 + i * (v.series === 0 ? 100 : 132);
          const boilY = 250 - ((item.boilingC + 20) / 160) * 180;
          const h = Math.max(8, 250 - boilY);
          const gas = v.temp >= item.boilingC;
          out += rect(x, boilY, 54, h, gas ? "lab-bar-ghost" : "lab-bar-a", 'rx="6"');
          out += text(x + 27, 270, item.name.slice(0, 12), "lab-text-tick", "middle");
          out += text(x + 27, Math.max(46, boilY - 6), `${fmt(item.boilingC, 1)} °C`, "lab-text-tick", "middle");
        });
        out += handle("temp", 56, yTemp, "Temperatur ziehen");
      }
      return out + caption("Krafttyp und Verzweigung steuern Siedetemperatur & Viskosität.");
    }

    case "erdoel-fraktionen": {
      let out = rect(100, 44, 140, 240, "lab-glass-box", 'rx="12"');
      const bands = [
        { y: 48, h: 48, lbl: "Gas (< 40 °C)", cls: "lab-fill-a" },
        { y: 98, h: 66, lbl: "Benzin / Lösemittel", cls: "lab-fill-ok" },
        { y: 166, h: 60, lbl: "Diesel / Kerosin", cls: "lab-fill-b" },
        { y: 228, h: 52, lbl: "Schmieröl / Bitumen", cls: "lab-shape-2" },
      ];
      bands.forEach((b) => {
        out += rect(108, b.y, 124, b.h, b.cls, 'rx="6"');
        out += text(170, b.y + b.h / 2 + 4, b.lbl, "lab-text-small", "middle");
      });
      const hy = 48 + ((v.temp - 20) / 340) * 232;
      out += line(86, hy, 254, hy, "lab-side-b");
      out += handle("temp", 254, hy, "Säulentemperatur ziehen");
      out += rect(278, 70, 212, 166, "lab-box", 'rx="12"');
      out += text(384, 108, `${fmt(v.temp, 0)} °C`, "lab-text-big", "middle");
      out += text(384, 144, v.temp < 180 ? "kurzkettige Alkane" : "langkettige Alkane", "lab-text", "middle");
      out += text(384, 180, v.view === 0 ? "Einsatz: Technik & Alltag" : "Umwelt: VOC / Altöl schützen", "lab-text-small", "middle");
      return out + caption("Längere Ketten → stärkere London‑Kräfte und höhere Siedepunkte.");
    }

    case "wasser-loeslichkeit": {
      const dens = waterDensity(v.temp, v.temp <= 0);
      const mix = SOLUBILITY_CASES[v.mix];
      const f = (t: number) => waterDensity(t, t <= 0);
      const pt = DENS_PLOT.P(v.temp, dens);
      let out = `<defs>${DENS_PLOT.clip("dens-clip")}</defs>`;
      out += DENS_PLOT.grid(10, 10, "ϑ / °C", "ρ / g/cm³", 0.02, 0.04);
      out += clipped("dens-clip", DENS_PLOT.graph(f, "lab-curve"));
      out += circle(pt.x, pt.y, 6, "lab-fill-b-strong");
      out += handle("temp", pt.x, pt.y, "Wassertemperatur ziehen");
      // Löslichkeits-Becher rechts
      out += rect(318, 56, 172, 196, "lab-glass-box", 'rx="12"');
      out += rect(324, 128, 160, 118, mix.dissolves ? "lab-sol-blue" : "lab-sol-yellow", 'rx="6"');
      out += text(404, 86, `${mix.solute} in`, "lab-text-small", "middle");
      out += text(404, 106, `${mix.solvent}`, "lab-text", "middle");
      out += text(404, 186, mix.dissolves ? "mischt / löst sich" : "2 Phasen / unlöslich", mix.dissolves ? "lab-text-ok" : "lab-text-bad", "middle");
      return out + caption(`Bei ${fmt(v.temp, 0)} °C: ρ = ${fmt(dens, 4)} g/cm³ (Dichtemaximum 4 °C).`);
    }

    case "loesungskalorimeter": {
      const s = SALT_SOLUTION_DATA[v.salt];
      const dt = round(solutionDeltaT(s, v.mass, v.water), 1);
      const dtClamped = Math.max(-18, Math.min(25, dt));
      const mercY = 178 - dtClamped * 3.8;
      let out = rect(70, 82, 176, 196, "lab-glass-box", 'rx="12"');
      out += rect(76, 134, 164, 138, s.soluble ? "lab-sol-blue" : "lab-sol-murky", 'rx="6"');
      if (!s.soluble) out += rect(86, 250, 144, 18, "lab-ppt-white", 'rx="4"');
      // Thermometer
      out += rect(200, 62, 18, 180, "lab-glass-box", 'rx="9"');
      out += rect(204, mercY, 10, 246 - mercY, "lab-thermo", 'rx="5"');
      out += circle(209, 248, 13, "lab-thermo");
      // Energiebalken rechts
      out += rect(278, 60, 212, 216, "lab-box", 'rx="12"');
      out += text(384, 88, `${s.formula}: Δϑ = ${fmt(dt, 1)} K`, dt > 0 ? "lab-text-bad" : dt < 0 ? "lab-text-a" : "lab-text", "middle");
      const latW = Math.min(140, (s.latticeBreakKj / 2500) * 140);
      const hydW = Math.min(140, (Math.abs(s.hydrationKj) / 2500) * 140);
      out += text(296, 122, `Gitter (+${s.latticeBreakKj} kJ/mol)`, "lab-text-small", "start") + rect(296, 130, latW, 22, "lab-bar-b", 'rx="4"');
      out += text(296, 178, `Hydratation (−${Math.abs(s.hydrationKj)} kJ/mol)`, "lab-text-small", "start") + rect(296, 186, hydW, 22, "lab-bar-a", 'rx="4"');
      out += handle("mass", 296 + ((v.mass - 2) / 18) * 160, 246, "Salzmasse m ziehen");
      out += text(384, 266, `m(Salz) = ${v.mass} g in ${v.water} g Wasser`, "lab-text-tick", "middle");
      return out + caption("Hydratation vs. Gitterenergie bestimmt Erwärmung oder Abkühlung.");
    }

    default:
      return null;
  }
}

function clampOffset(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
