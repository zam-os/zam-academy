import { circle, infoBox, line, open, path, polygon, polyline, rect, text } from "./svg";

/**
 * Structure drawings of the Biomoleküle stage (S, LB 6): fat, peptide bond,
 * maltose and a soap micelle. They are simplified but chemically correct.
 */

const close = "</svg>";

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
    text(260, 302, ["Drei Estergruppen verbinden Glycerin und Fettsäurereste.", "Gesättigte, gestreckte Ketten packen dicht: fest.", "Z-Doppelbindungen (cis) knicken die Ketten: flüssiges Öl."][example], "lab-text", "middle") +
    close;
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
