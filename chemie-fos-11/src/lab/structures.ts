import { arrow, circle, infoBox, line, open, path, polygon, polyline, rect, text } from "./svg";

/**
 * Structure drawings of Chemie 11. They are simplified but chemically
 * correct: substituent positions in the Fischer and Haworth projections
 * follow the conventions the lessons teach.
 */

const close = "</svg>";

/** One Fischer cross: vertical bonds lead back, horizontal bonds come forward. */
function fischerCentre(cx: number, cy: number, left: string, right: string, star = false): string {
  return (
    line(cx - 46, cy, cx + 46, cy, "lab-side-b") +
    line(cx, cy - 24, cx, cy + 24, "lab-side-b") +
    text(cx - 52, cy + 5, left, "lab-text", "end") +
    text(cx + 52, cy + 5, right, "lab-text", "start") +
    (star ? circle(cx, cy, 6, "lab-fill-a-strong") : circle(cx, cy, 3, "lab-ink"))
  );
}

function fischerChain(cx: number, top: string, centres: Array<[string, string]>, bottom: string, y0 = 74, star = true): string {
  let out = text(cx, y0 - 30, top, "lab-text", "middle");
  centres.forEach(([l, r], i) => {
    out += fischerCentre(cx, y0 + i * 48, l, r, star);
  });
  out += text(cx, y0 + centres.length * 48 - 4, bottom, "lab-text", "middle");
  return out;
}

/** Glycerinaldehyd and glucose in the Fischer projection. */
export function fischerDrawing(example: number): string {
  if (example === 2) {
    return (
      open("D-Glucose in der Fischer-Projektion") +
      fischerChain(200, "CHO", [["H", "OH"], ["HO", "H"], ["H", "OH"], ["H", "OH"]], "CH₂OH", 70) +
      rect(260, 202, 70, 30, "lab-fill-ok", 'rx="8"') +
      text(370, 222, "unterstes Stereozentrum: OH rechts → D", "lab-text-small", "start") +
      text(260, 316, "C1 (oxidiertes Ende) steht oben; C2 bis C5 sind Stereozentren.", "lab-text", "middle") +
      close
    );
  }
  const d = example === 0;
  return (
    open(d ? "D-Glycerinaldehyd in der Fischer-Projektion" : "L-Glycerinaldehyd in der Fischer-Projektion") +
    fischerChain(170, "CHO", [[d ? "H" : "HO", d ? "OH" : "H"]], "CH₂OH", 150) +
    text(340, 120, "waagrecht: zum Betrachter", "lab-text-small") +
    text(340, 142, "senkrecht: vom Betrachter weg", "lab-text-small") +
    text(340, 184, d ? "OH rechts → D-Form" : "OH links → L-Form", "lab-text", "start") +
    text(260, 300, d ? "D-Glycerinaldehyd ist die Bezugssubstanz für alle D-Zucker." : "L-Glycerinaldehyd ist das Spiegelbild der D-Form.", "lab-text", "middle") +
    close
  );
}

/** Lactic acid: mirror images, the stereocentre, and a molecule without one. */
export function chiralDrawing(example: number): string {
  if (example === 2) {
    return (
      open("Propan-2-ol hat kein Stereozentrum") +
      fischerChain(200, "CH₃", [["H", "OH"]], "CH₃", 150, false) +
      text(330, 140, "Zwei gleiche Substituenten (CH₃)", "lab-text-small") +
      text(330, 162, "→ kein asymmetrisches C-Atom", "lab-text-small") +
      text(260, 300, "Das Spiegelbild lässt sich mit dem Molekül zur Deckung bringen.", "lab-text", "middle") +
      close
    );
  }
  if (example === 1) {
    return (
      open("Das asymmetrische C-Atom der Milchsäure") +
      circle(260, 160, 26, "lab-fill-a-strong") + text(260, 166, "C*", "lab-atom-label", "middle") +
      [["COOH", 260, 70], ["CH₃", 260, 260], ["OH", 380, 166], ["H", 140, 166]].map(([label, x, y]) =>
        line(260, 160, Number(x), Number(y) - 6, "lab-bond") + circle(Number(x), Number(y) - 6, 24, "lab-chip") + text(Number(x), Number(y), String(label), "lab-text", "middle"),
      ).join("") +
      text(260, 312, "Vier verschiedene Substituenten: Das C-Atom ist ein Stereozentrum.", "lab-text", "middle") +
      close
    );
  }
  return (
    open("D- und L-Milchsäure als Spiegelbilder") +
    fischerChain(140, "COOH", [["H", "OH"]], "CH₃", 150) +
    fischerChain(380, "COOH", [["HO", "H"]], "CH₃", 150) +
    line(260, 60, 260, 260, "lab-dashed") +
    text(260, 280, "Spiegelebene", "lab-text-small", "middle") +
    text(140, 230, "D-Milchsäure", "lab-text", "middle") +
    text(380, 230, "L-Milchsäure", "lab-text", "middle") +
    text(260, 316, "Enantiomere: Bild und Spiegelbild, nicht deckungsgleich", "lab-text", "middle") +
    close
  );
}

/** A Haworth six-ring with ring O at the back right. */
function haworthRing(x: number, y: number, subs: { up: string[]; down: string[] }, label = ""): string {
  // Ring corners: C1 right, C2 front right, C3 front left, C4 left, C5 back left, O back right.
  const pts = [
    { x: x + 70, y }, // C1
    { x: x + 40, y: y + 26 }, // C2
    { x: x - 40, y: y + 26 }, // C3
    { x: x - 70, y }, // C4
    { x: x - 40, y: y - 22 }, // C5
    { x: x + 40, y: y - 22 }, // O
  ];
  let out = polygon(pts, "lab-fill-a") + line(pts[1].x, pts[1].y, pts[2].x, pts[2].y, "lab-side-b");
  out += text(pts[5].x + 4, pts[5].y - 6, "O", "lab-text", "middle");
  const at = [0, 1, 2, 3, 4];
  at.forEach((i) => {
    const p = pts[i];
    if (subs.up[i]) out += line(p.x, p.y, p.x, p.y - 30, "lab-bond") + text(p.x, p.y - 36, subs.up[i], "lab-text-small", "middle");
    if (subs.down[i]) out += line(p.x, p.y, p.x, p.y + 30, "lab-bond") + text(p.x, p.y + 44, subs.down[i], "lab-text-small", "middle");
  });
  if (label) out += text(x, y + 84, label, "lab-text", "middle");
  return out;
}

/** D-Glucose: open chain, α- and β-pyranose in the Haworth projection. */
export function haworthDrawing(example: number): string {
  if (example === 0) {
    return (
      open("Ringschluss der D-Glucose: Halbacetal aus C1 und O5") +
      fischerChain(130, "C1HO", [["H", "OH"], ["HO", "H"], ["H", "OH"], ["H", "O5H"]], "CH₂OH", 70) +
      arrow(220, 160, 300, 160, "lab-side-a") +
      text(260, 148, "Ringschluss", "lab-text-small", "middle") +
      haworthRing(400, 160, { up: ["", "", "OH", "", "CH₂OH"], down: ["OH / H", "OH", "", "OH", ""] }) +
      text(260, 316, "Das O-Atom an C5 greift das Carbonyl-C1 an: Es entsteht ein Halbacetal.", "lab-text", "middle") +
      close
    );
  }
  const alpha = example === 1;
  return (
    open(alpha ? "α-D-Glucopyranose in der Haworth-Projektion" : "β-D-Glucopyranose in der Haworth-Projektion") +
    haworthRing(260, 150, {
      up: [alpha ? "H" : "OH", "H", "OH", "H", "CH₂OH"],
      down: [alpha ? "OH" : "H", "OH", "H", "OH", "H"],
    }, alpha ? "α-D-Glucopyranose" : "β-D-Glucopyranose") +
    circle(330, alpha ? 194 : 106, 16, "lab-fill-ok") +
    text(400, alpha ? 200 : 112, alpha ? "OH an C1 unten: α" : "OH an C1 oben: β", "lab-text", "start") +
    text(260, 316, "Anomere unterscheiden sich nur am anomeren C-Atom C1.", "lab-text", "middle") +
    close
  );
}

/** Disaccharides as two linked rings. */
export function disaccharideDrawing(example: number): string {
  const cases = [
    { title: "Maltose: α-1,4-glykosidische Bindung", left: "α-Glc", right: "Glc", link: "C1–O–C4 (α)", free: true },
    { title: "Lactose: β-1,4-glykosidische Bindung", left: "β-Gal", right: "Glc", link: "C1–O–C4 (β)", free: true },
    { title: "Saccharose: α-1,β-2-glykosidische Bindung", left: "α-Glc", right: "β-Fru", link: "C1–O–C2", free: false },
  ];
  const c = cases[example];
  const hex = (x: number, y: number) => polygon([
    { x: x + 50, y }, { x: x + 25, y: y + 30 }, { x: x - 25, y: y + 30 }, { x: x - 50, y }, { x: x - 25, y: y - 30 }, { x: x + 25, y: y - 30 },
  ], "lab-fill-a");
  const pent = (x: number, y: number) => polygon([
    { x, y: y - 36 }, { x: x + 40, y: y - 8 }, { x: x + 26, y: y + 32 }, { x: x - 26, y: y + 32 }, { x: x - 40, y: y - 8 },
  ], "lab-fill-b");
  return (
    open(c.title) +
    hex(150, 150) + text(150, 156, c.left, "lab-text", "middle") +
    (example === 2 ? pent(370, 150) : hex(370, 150)) + text(370, 156, c.right, "lab-text", "middle") +
    line(200, 150, 320, 150, "lab-side-a") + circle(260, 150, 10, "lab-fill-bad") + text(260, 132, "O", "lab-text", "middle") +
    text(260, 190, c.link, "lab-text-small", "middle") +
    (c.free
      ? circle(420, 120, 14, "lab-fill-ok") + text(420, 96, "freies Halbacetal", "lab-text-small", "middle")
      : text(260, 230, "beide anomeren C-Atome gebunden", "lab-text-small", "middle")) +
    text(260, 290, c.free ? "reduzierend: Fehling-Probe positiv" : "nicht reduzierend: Fehling-Probe negativ", c.free ? "lab-text-ok" : "lab-text-bad", "middle") +
    text(260, 316, c.title, "lab-text", "middle") +
    close
  );
}

/** Starch and cellulose chains. */
export function polysaccharideDrawing(example: number): string {
  let beads = "";
  if (example === 0) {
    for (let i = 0; i < 14; i++) {
      const x = 80 + i * 26;
      const y = 150 + 34 * Math.sin(i * 0.9);
      beads += circle(x, y, 11, "lab-fill-a-strong");
    }
    beads += polyline(Array.from({ length: 14 }, (_, i) => ({ x: 80 + i * 26, y: 150 + 34 * Math.sin(i * 0.9) })), "lab-thin");
    beads += circle(260, 150, 14, "lab-dye-blue") + text(260, 214, "Iod in der Helix: blauviolett", "lab-text-small", "middle");
    return open("Amylose: α-1,4-verknüpfte Helix") + beads + text(260, 300, "Amylose: unverzweigte Kette aus α-1,4-verknüpfter Glucose, schraubig gewunden", "lab-text", "middle") + close;
  }
  if (example === 1) {
    const main = Array.from({ length: 12 }, (_, i) => ({ x: 60 + i * 34, y: 170 }));
    beads += polyline(main, "lab-thin") + main.map((p) => circle(p.x, p.y, 11, "lab-fill-a-strong")).join("");
    for (const start of [3, 8]) {
      const branch = Array.from({ length: 4 }, (_, i) => ({ x: main[start].x + 20 + i * 30, y: 140 - i * 18 }));
      beads += line(main[start].x, main[start].y, branch[0].x, branch[0].y, "lab-side-a") + branch.map((p) => circle(p.x, p.y, 10, "lab-fill-b-strong")).join("");
    }
    return open("Amylopektin und Glykogen: verzweigte Ketten") + beads + text(260, 240, "Verzweigung über α-1,6-glykosidische Bindungen", "lab-text-small", "middle") + text(260, 300, "Glykogen ist noch stärker verzweigt als Amylopektin.", "lab-text", "middle") + close;
  }
  for (const y of [110, 160, 210]) {
    const chain = Array.from({ length: 12 }, (_, i) => ({ x: 60 + i * 36, y }));
    beads += polyline(chain, "lab-thin") + chain.map((p, i) => circle(p.x, p.y, 11, i % 2 === 0 ? "lab-fill-a-strong" : "lab-fill-a")).join("");
  }
  for (let i = 0; i < 12; i += 2) beads += line(60 + i * 36, 121, 60 + i * 36, 149, "lab-hbond") + line(60 + i * 36, 171, 60 + i * 36, 199, "lab-hbond");
  return open("Cellulose: gestreckte β-1,4-Ketten mit Wasserstoffbrücken") + beads + text(260, 270, "Gestrichelt: Wasserstoffbrücken zwischen den Ketten", "lab-text-small", "middle") + text(260, 300, "Cellulose: β-1,4-verknüpft, gestreckt, parallele Ketten bilden Fasern", "lab-text", "middle") + close;
}

/** Fats: glycerol backbone with three fatty acid chains. */
export function fatDrawing(example: number): string {
  const zigzag = (y: number, kinked: boolean) => polyline(
    [{ x: 208, y }, { x: 244, y: y - 10 }, { x: 280, y }, { x: 316, y: y - 10 }, { x: 352, y }, { x: 382, y: y + (kinked ? 22 : -10) }, { x: kinked ? 388 : 427, y: y + (kinked ? 64 : 0) }],
    "lab-side-b",
  ) + (kinked ? line(349, y + 6, 378, y + 28, "lab-side-a") : "");
  const rows = example === 2 ? [95, 160, 225] : [128, 169, 210];
  return open("Fettmolekül aus Glycerin und drei Fettsäureresten") +
    (example === 0 ? rect(46, 104, 100, 130, "lab-fill-a", 'rx="14"') + text(96, 173, "Glycerin", "lab-text", "middle") : "") +
    rows.map((y) => (example === 0 ? line(146, y, 165, y, "lab-side-a") + text(185, y + 5, "O–C=O", "lab-text", "middle") : "") + zigzag(y, example === 2)).join("") +
    text(260, 302, ["Drei Estergruppen verbinden Glycerin und Fettsäurereste.", "Gesättigte, gestreckte Ketten packen dicht: fest.", "cis-Doppelbindungen knicken die Ketten: flüssiges Öl."][example], "lab-text", "middle") +
    close;
}

/** A benzene ring as a hexagon with an inner circle. */
function benzene(x: number, y: number, r = 34, offset = Math.PI / 6): string {
  const pts = Array.from({ length: 6 }, (_, i) => ({ x: x + r * Math.cos((Math.PI / 3) * i + offset), y: y + r * Math.sin((Math.PI / 3) * i + offset) }));
  return polygon(pts, "lab-fill-a") + circle(x, y, r * 0.55, "lab-thin");
}

/** The three painkillers with their functional groups. */
export function painkillerDrawing(example: number): string {
  if (example === 0) {
    return (
      open("Acetylsalicylsäure mit Carboxygruppe und Estergruppe") +
      benzene(220, 170) +
      line(220, 136, 220, 96, "lab-bond") + text(220, 86, "COOH", "lab-text", "middle") +
      rect(178, 58, 84, 36, "lab-ok-stroke", 'rx="8" fill="none"') + text(300, 80, "Carboxygruppe", "lab-text-ok", "start") +
      line(250, 153, 290, 140, "lab-bond") + text(296, 145, "O–C(=O)–CH₃", "lab-text", "start") +
      text(330, 172, "Estergruppe", "lab-text-b", "start") +
      text(260, 300, "ASS: Salicylsäure, deren OH-Gruppe mit Ethansäure verestert ist", "lab-text", "middle") +
      close
    );
  }
  if (example === 1) {
    return (
      open("Ibuprofen mit Carboxygruppe und Stereozentrum") +
      benzene(250, 170, 34, 0) +
      line(216, 170, 176, 170, "lab-bond") + text(110, 176, "(CH₃)₂CH–CH₂", "lab-text", "middle") +
      line(284, 170, 324, 170, "lab-bond") + circle(330, 170, 6, "lab-fill-a-strong") +
      text(330, 150, "C*", "lab-text-small", "middle") +
      line(336, 170, 370, 170, "lab-bond") + text(400, 176, "COOH", "lab-text", "middle") +
      line(330, 176, 330, 206, "lab-bond") + text(330, 222, "CH₃", "lab-text", "middle") +
      text(260, 280, "Stereozentrum: (S)- und (R)-Ibuprofen", "lab-text-b", "middle") +
      text(260, 304, "Wirksam an der COX ist vor allem (S)-Ibuprofen.", "lab-text", "middle") +
      close
    );
  }
  return (
    open("Paracetamol mit phenolischer OH-Gruppe und Amidgruppe") +
    benzene(250, 170) +
    line(250, 136, 250, 100, "lab-bond") + text(250, 90, "HO", "lab-text", "middle") +
    line(250, 204, 250, 236, "lab-bond") + text(250, 252, "NH–C(=O)–CH₃", "lab-text", "middle") +
    text(340, 94, "Hydroxygruppe", "lab-text-ok", "start") +
    text(340, 256, "Amidgruppe", "lab-text-b", "start") +
    text(260, 304, "Paracetamol: 4-Aminophenol, dessen NH₂-Gruppe acetyliert ist", "lab-text", "middle") +
    close
  );
}

/** Lock-and-key model, competitive and allosteric inhibition. */
export function lockKeyDrawing(example: number): string {
  const enzyme = path("M90 250 Q80 120 200 110 L230 110 L245 140 L275 140 L290 110 L320 110 Q440 120 430 250 Z", "lab-fill-b");
  const substrate = (y: number) => path(`M232 ${y} L245 ${y + 30} L275 ${y + 30} L288 ${y} Z`, "lab-fill-a-strong");
  if (example === 0) {
    return open("Schlüssel-Schloss-Prinzip") + enzyme + substrate(80) + arrow(260, 74, 260, 104, "lab-side-a") +
      text(260, 64, "Substrat", "lab-text", "middle") + text(260, 210, "Enzym mit aktivem Zentrum", "lab-text", "middle") +
      text(260, 300, "Nur ein passendes Substrat bindet: Substratspezifität", "lab-text", "middle") + close;
  }
  if (example === 1) {
    return open("Kompetitive Hemmung") + enzyme +
      rect(240, 110, 40, 30, "lab-fill-bad", 'rx="6"') + text(260, 130, "I", "lab-atom-label", "middle") +
      substrate(40) + text(330, 60, "Substrat findet keinen Platz", "lab-text-small", "start") +
      text(260, 210, "Hemmstoff im aktiven Zentrum", "lab-text", "middle") +
      text(260, 300, "Mehr Substrat verdrängt den Hemmstoff: Die Hemmung ist überwindbar.", "lab-text", "middle") + close;
  }
  return open("Allosterische, nicht-kompetitive Hemmung") +
    path("M90 250 Q80 120 200 110 L230 110 L238 126 L282 126 L290 110 L320 110 Q440 120 430 250 Z", "lab-fill-b") +
    circle(400, 230, 18, "lab-fill-bad") + text(400, 236, "I", "lab-atom-label", "middle") +
    substrate(70) + text(330, 80, "passt nicht mehr", "lab-text-small", "start") +
    text(260, 210, "Hemmstoff an anderer Stelle verformt das Zentrum", "lab-text", "middle") +
    text(260, 300, "Mehr Substrat hilft nicht: Die Höchstgeschwindigkeit sinkt.", "lab-text", "middle") + close;
}

/** Retrosynthesis: cut the ester or amide bond and add back water. */
export function retroDrawing(example: number): string {
  const cases = [
    { target: "Acetylsalicylsäure", bond: "Ester", left: "Salicylsäure (OH-Gruppe)", right: "Ethansäure bzw. Ethansäureanhydrid" },
    { target: "Paracetamol", bond: "Amid", left: "4-Aminophenol (NH₂-Gruppe)", right: "Ethansäure bzw. Ethansäureanhydrid" },
    { target: "Benzocain", bond: "Ester", left: "4-Aminobenzoesäure (COOH-Gruppe)", right: "Ethanol" },
  ];
  const c = cases[example];
  return (
    open(`Retrosynthese von ${c.target}`) +
    rect(150, 40, 220, 54, "lab-fill-a", 'rx="12"') + text(260, 72, c.target, "lab-text-big", "middle") +
    text(260, 118, `${c.bond}bindung gedanklich spalten (⇒)`, "lab-text-small", "middle") +
    line(260, 96, 260, 140, "lab-dashed") +
    path("M240 140 L180 190 M280 140 L340 190", "lab-side-a") +
    rect(30, 196, 220, 58, "lab-fill-b", 'rx="12"') + text(140, 230, c.left, "lab-text-small", "middle") +
    rect(270, 196, 220, 58, "lab-fill-b", 'rx="12"') + text(380, 230, c.right, "lab-text-small", "middle") +
    text(260, 300, `Hinreaktion: Kondensation zum ${c.bond}`, "lab-text", "middle") +
    close
  );
}

/** Condensation to ester and amide, the electron-pair arrows of the key step. */
export function condensationDrawing(example: number): string {
  if (example === 2) {
    return (
      open("Peptidbindung als Amidbindung") +
      text(120, 160, "H₂N–CHR–C", "lab-text-big", "middle") +
      line(190, 150, 190, 118, "lab-side-b") + text(190, 108, "O", "lab-text-big", "middle") +
      line(205, 156, 250, 156, "lab-side-a") + text(275, 162, "N", "lab-text-big", "middle") +
      line(275, 172, 275, 204, "lab-side-b") + text(275, 222, "H", "lab-text-big", "middle") +
      text(370, 162, "–CHR′–COOH", "lab-text-big", "middle") +
      rect(176, 96, 116, 136, "lab-ok-stroke", 'rx="10" fill="none"') +
      text(260, 300, "Die Amidgruppe –CO–NH– verbindet die Bausteine; Wasser wurde abgespalten.", "lab-text", "middle") +
      close
    );
  }
  const amide = example === 1;
  return (
    open(amide ? "Angriff einer Aminogruppe am Carbonyl-C" : "Angriff einer Hydroxygruppe am Carbonyl-C") +
    rect(35, 44, 450, 231, "lab-box", 'rx="18"') +
    text(140, 166, amide ? "R′–NH₂" : "R′–OH", "lab-text-big", "middle") +
    text(300, 110, "O", "lab-text-big", "middle") +
    line(295, 120, 295, 150, "lab-side-b") + line(305, 120, 305, 150, "lab-side-b") +
    text(300, 174, "C", "lab-text-big", "middle") +
    line(312, 166, 360, 180, "lab-side-a") + text(380, 190, "R", "lab-text-big", "middle") +
    line(300, 186, 300, 214, "lab-side-b") + text(300, 236, "OH", "lab-text-big", "middle") +
    path("M168 172 Q220 220 284 178 M274 184l10-6-4 12", "lab-side-c") +
    text(260, 314, amide ? "Das freie Elektronenpaar am N greift das positivierte C an." : "Das freie Elektronenpaar am O greift das positivierte C an.", "lab-text", "middle") +
    close
  );
}

/** Maltose from two glucose rings: the glycosidic bond as product of a condensation. */
export function maltoseDrawing(): string {
  const hex = (x: number, y: number) => polygon([
    { x: x + 50, y }, { x: x + 25, y: y + 30 }, { x: x - 25, y: y + 30 }, { x: x - 50, y }, { x: x - 25, y: y - 30 }, { x: x + 25, y: y - 30 },
  ], "lab-fill-a");
  return (
    open("Maltose: zwei Glucose-Ringe, verbunden über eine glykosidische Bindung") +
    hex(150, 150) + text(150, 156, "Glucose", "lab-text", "middle") +
    hex(370, 150) + text(370, 156, "Glucose", "lab-text", "middle") +
    line(200, 150, 320, 150, "lab-side-a") + circle(260, 150, 11, "lab-atom-o") + text(260, 132, "O", "lab-text", "middle") +
    text(260, 196, "glykosidische Bindung (C1–O–C4)", "lab-text-small", "middle") +
    text(260, 250, "Glucose + Glucose → Maltose + H₂O", "lab-text", "middle") +
    text(260, 300, "Viele Glucose-Bausteine auf diese Weise verknüpft ergeben Stärke.", "lab-text-small", "middle") +
    close
  );
}

/** A micelle: soap anions surround an oil droplet with their lipophilic tails. */
export function micelleDrawing(): string {
  let out = open("Micelle: Seifen-Anionen umhüllen ein Öltröpfchen");
  out += circle(220, 170, 70, "lab-sol-yellow") + text(220, 175, "Öl", "lab-text", "middle");
  for (let i = 0; i < 14; i++) {
    const a = (2 * Math.PI * i) / 14;
    const inner = { x: 220 + 40 * Math.cos(a), y: 170 + 40 * Math.sin(a) };
    const outer = { x: 220 + 96 * Math.cos(a), y: 170 + 96 * Math.sin(a) };
    out += line(inner.x, inner.y, outer.x, outer.y, "lab-bond") + circle(outer.x, outer.y, 9, "lab-anion");
  }
  out += infoBox(350, 90, [
    ["Kopf: –COO⁻ (hydrophil)", "lab-text-small"],
    ["Schwanz: Kohlenwasserstoffkette", "lab-text-small"],
    ["(lipophil) ragt ins Öl", "lab-text-small"],
    ["außen: Wasser", "lab-text-small"],
  ]);
  return out + close;
}
