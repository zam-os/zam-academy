// Reactive 800×400 opening scenes for NT6 2.1 (Objektorientierte Informationsdarstellung).
// Every SVG text element is at least 36 units tall so it stays >= 14.4 px on 320 px screens.
import {
  AMBER,
  AMBER_SOFT,
  BLUE,
  GREEN,
  GREEN_SOFT,
  INK,
  ORANGE,
  PANEL,
  PAPER,
  SLATE,
  TEAL,
  TEAL_SOFT,
  arrow,
  backdrop,
  box,
  dot,
  line,
  plate,
  stroke,
  text,
  tick,
} from "./ink";
import { type Picture, at, when } from "./picture";

/** 1.1 Darstellungsformen von Information (choose: 0..3) */
export const PIC_DARSTELLUNG: Picture = {
  label: "Vier Darstellungsformen für unterschiedliche Situationen im Vergleich",
  art:
    backdrop("teal", 400) +
    box(46, 86, 708, 224, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
    when(
      "0",
      plate(400, 44, "Langer Fließtext", AMBER_SOFT, INK) +
        line(92, 134, 700, 134, SLATE, 10) +
        line(92, 170, 668, 170, SLATE, 10) +
        line(92, 206, 688, 206, SLATE, 10) +
        line(92, 242, 540, 242, SLATE, 10) +
        plate(400, 276, "Wort für Wort lesen", AMBER_SOFT, INK) +
        plate(400, 358, "Passt die Form zur Lage?", PAPER, TEAL),
    ) +
    when(
      "1",
      plate(400, 44, "Wegskizze zum Ziel", TEAL_SOFT, TEAL) +
        plate(158, 250, "Schule", PANEL, INK) +
        plate(636, 146, "Halle", GREEN_SOFT, GREEN) +
        stroke("M244 250H392V146H534", TEAL, 10) +
        arrow(500, 146, 558, 146, TEAL, 10) +
        tick(702, 146, 0.9) +
        plate(400, 358, "Richtung auf einen Blick", GREEN_SOFT, GREEN),
    ) +
    when(
      "2",
      plate(400, 44, "Liniendiagramm", TEAL_SOFT, TEAL) +
        line(134, 114, 134, 278, INK, 5) +
        line(134, 278, 692, 278, INK, 5) +
        stroke("M174 244L296 204L418 144L540 176L652 126", BLUE, 8) +
        dot(174, 244, 10, BLUE) +
        dot(296, 204, 10, BLUE) +
        dot(418, 144, 10, BLUE) +
        dot(540, 176, 10, BLUE) +
        dot(652, 126, 10, BLUE) +
        text(174, 294, "Mo", 36, SLATE) +
        text(418, 294, "Mi", 36, SLATE) +
        text(652, 294, "Fr", 36, SLATE) +
        tick(708, 132, 0.9) +
        plate(400, 358, "Steigen & Fallen sofort klar", GREEN_SOFT, GREEN),
    ) +
    when(
      "3",
      plate(400, 44, "Handzeichen im Lärm", TEAL_SOFT, TEAL) +
        box(84, 124, 232, 148, AMBER_SOFT, 16, `stroke="${ORANGE}" stroke-width="4"`) +
        stroke("M134 176Q154 156 174 176T214 176T254 176", ORANGE, 6) +
        stroke("M134 220Q154 200 174 220T214 220T254 220", ORANGE, 6) +
        text(200, 248, "Lärm", 36, ORANGE) +
        arrow(336, 198, 424, 198, TEAL, 8) +
        box(444, 124, 272, 148, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="4"`) +
        text(566, 198, "STOPP", 42, GREEN) +
        tick(676, 198, 0.9) +
        plate(400, 358, "Zweck · Empfänger · Lage", GREEN_SOFT, GREEN),
    ),
};

/** 1.2 Objekte, Attribute, Methoden und Punktnotation (beats: 0..3) */
export const PIC_PUNKTNOTATION: Picture = {
  label: "Ein Objekt banner ändert Farbe, Breite und Position über Punktnotation",
  art:
    backdrop("teal", 400) +
    box(28, 28, 408, 274, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
    box(454, 28, 318, 274, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
    box(454, 28, 318, 60, TEAL_SOFT, 14, `stroke="${TEAL}" stroke-width="3"`) +
    text(613, 58, "banner", 38, TEAL) +
    when(
      "0",
      box(66, 110, 164, 92, BLUE, 14, `stroke="${INK}" stroke-width="4"`) +
        text(148, 156, "banner", 36, PAPER) +
        text(613, 126, "farbe = blau", 36, INK) +
        text(613, 184, "breite = 80", 36, INK) +
        text(613, 242, "x = 60, y = 70", 36, SLATE) +
        plate(400, 352, "Objekt mit Anfangswerten", PAPER, INK),
    ) +
    when(
      "1",
      box(66, 110, 164, 92, ORANGE, 14, `stroke="${INK}" stroke-width="4"`) +
        text(148, 156, "banner", 36, PAPER) +
        text(613, 126, "farbe = orange", 36, ORANGE) +
        text(613, 184, "breite = 80", 36, INK) +
        text(613, 242, "x = 60, y = 70", 36, SLATE) +
        plate(400, 352, "banner.farbe = orange", AMBER_SOFT, ORANGE),
    ) +
    when(
      "2",
      box(66, 110, 274, 92, ORANGE, 14, `stroke="${INK}" stroke-width="4"`) +
        text(203, 156, "banner", 36, PAPER) +
        text(613, 126, "farbe = orange", 36, INK) +
        text(613, 184, "breite = 160", 36, TEAL) +
        text(613, 242, "x = 60, y = 70", 36, SLATE) +
        plate(400, 352, "banner.breite = 160", TEAL_SOFT, TEAL),
    ) +
    when(
      "3",
      box(66, 90, 250, 82, PANEL, 14, `stroke="${SLATE}" stroke-width="3" stroke-dasharray="10 8"`) +
        arrow(110, 130, 154, 178, GREEN, 8) +
        box(144, 176, 266, 92, ORANGE, 14, `stroke="${INK}" stroke-width="4"`) +
        text(277, 222, "banner", 36, PAPER) +
        text(613, 126, "farbe = orange", 36, INK) +
        text(613, 184, "breite = 160", 36, INK) +
        text(613, 242, "x = 140, y = 90", 36, GREEN) +
        plate(400, 352, "banner.verschieben(80, 20)", GREEN_SOFT, GREEN),
    ),
};

/** 1.3 Klassen, Objekt- und Klassendiagramme (beats: 0..3) */
export const PIC_KLASSEN: Picture = {
  label: "Vom konkreten Objektdiagramm zur abstrakten Klassenkarte mit Enthält-Pfeil",
  art:
    backdrop("teal", 400) +
    when(
      "0",
      box(52, 60, 696, 236, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
        box(100, 114, 244, 130, BLUE, 14, `stroke="${INK}" stroke-width="4"`) +
        text(222, 179, "r1", 44, PAPER) +
        box(456, 130, 198, 98, AMBER, 14, `stroke="${INK}" stroke-width="4"`) +
        text(555, 179, "r2", 44, INK) +
        plate(400, 352, "Zwei konkrete Rechtecke", PAPER, INK),
    ) +
    when(
      "1",
      box(34, 42, 354, 254, PAPER, 16, `stroke="${BLUE}" stroke-width="4"`) +
        box(34, 42, 354, 60, PANEL, 14, `stroke="${BLUE}" stroke-width="3"`) +
        text(211, 72, "r1 : RECHTECK", 36, BLUE) +
        text(211, 152, "breite = 120", 36, INK) +
        text(211, 226, "farbe = blau", 36, INK) +
        box(412, 42, 354, 254, PAPER, 16, `stroke="${ORANGE}" stroke-width="4"`) +
        box(412, 42, 354, 60, AMBER_SOFT, 14, `stroke="${ORANGE}" stroke-width="3"`) +
        text(589, 72, "r2 : RECHTECK", 36, ORANGE) +
        text(589, 152, "breite = 60", 36, INK) +
        text(589, 226, "farbe = gelb", 36, INK) +
        plate(400, 352, "Objektkarten: mit Werten", TEAL_SOFT, TEAL),
    ) +
    when(
      "2",
      box(176, 36, 448, 260, PAPER, 16, `stroke="${TEAL}" stroke-width="5"`) +
        box(176, 36, 448, 62, TEAL_SOFT, 14, `stroke="${TEAL}" stroke-width="4"`) +
        text(400, 67, "RECHTECK", 40, TEAL) +
        text(400, 144, "breite · farbe", 36, INK) +
        line(204, 186, 596, 186, SLATE, 3) +
        text(400, 238, "verschieben()", 36, SLATE) +
        plate(400, 352, "Klassenkarte: Bauplan", TEAL_SOFT, TEAL),
    ) +
    when(
      "3",
      box(160, 28, 480, 76, PAPER, 14, `stroke="${TEAL}" stroke-width="4"`) +
        text(400, 66, "GRAFIKDOKUMENT", 36, TEAL) +
        arrow(400, 104, 400, 214, TEAL, 8) +
        plate(554, 158, "enthält", GREEN_SOFT, GREEN) +
        box(220, 214, 360, 78, PAPER, 14, `stroke="${BLUE}" stroke-width="4"`) +
        text(400, 253, "RECHTECK", 38, BLUE) +
        plate(400, 352, "Ganzes enthält Teil", GREEN_SOFT, GREEN),
    ),
};

/** 1.4 Vektor- und Pixelgrafik unter der Zoom-Lupe (slide: 0..3) */
export const PIC_VEKTOR_PIXEL: Picture = {
  label: "Pixelgrafik mit Rasterstufen im Vergleich zur scharfen Vektorgrafik",
  art(look) {
    const step = Number(look) || 0;
    const gridN = [8, 6, 4, 3][step] ?? 4;
    const labels = [
      "Zoom 1×: beide wirken glatt",
      "Zoom 4×: Raster zeigt Stufen",
      "Zoom 8×: Treppen vs. scharf",
      "Zoom 12×: Raster vs. Form",
    ];
    const cell = 180 / gridN;
    let pixels = "";
    for (let r = 0; r < gridN; r++) {
      for (let c = 0; c < gridN; c++) {
        const onDiag = Math.abs(r + c - (gridN - 1)) <= 0.6;
        const fill = onDiag ? BLUE : "#eef5fa";
        pixels += box(116 + c * cell, 104 + r * cell, cell - 2, cell - 2, fill, 2);
      }
    }
    return (
      backdrop("teal", 400) +
      box(32, 26, 352, 276, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
      text(208, 64, "Pixelgrafik", 38, BLUE) +
      box(114, 102, 184, 184, PAPER, 8, `stroke="${SLATE}" stroke-width="3"`) +
      pixels +
      box(416, 26, 352, 276, PAPER, 18, `stroke="${TEAL}" stroke-width="4"`) +
      text(592, 64, "Vektorgrafik", 38, TEAL) +
      box(500, 102, 184, 184, TEAL_SOFT, 8, `stroke="${TEAL}" stroke-width="3"`) +
      line(520, 266, 664, 122, TEAL, 16) +
      dot(592, 194, 24, GREEN) +
      plate(400, 352, labels[step] ?? labels[0], step >= 2 ? GREEN_SOFT : PAPER, step >= 2 ? GREEN : INK)
    );
  },
};

/** 1.5 Vektorgrafikdokumente: Ebenen und Gruppieren (beats: 0..3) */
export const PIC_EBENEN: Picture = {
  label: "Ein verdecktes Textfeld wird nach vorne geholt, mit einem Kreis ergänzt und gruppiert",
  art:
    backdrop("teal", 400) +
    box(46, 28, 708, 278, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
    when(
      "0",
      box(260, 114, 280, 74, PANEL, 10, `stroke="${SLATE}" stroke-width="3" stroke-dasharray="10 8"`) +
        box(210, 84, 380, 170, BLUE, 16, `stroke="${INK}" stroke-width="4"`) +
        text(400, 169, "RECHTECK", 38, PAPER) +
        plate(400, 354, "Textfeld verdeckt dahinter", AMBER_SOFT, ORANGE),
    ) +
    when(
      "1",
      box(210, 84, 380, 170, BLUE, 16, `stroke="${INK}" stroke-width="4"`) +
        box(264, 112, 272, 74, PAPER, 12, `stroke="${INK}" stroke-width="4"`) +
        text(400, 149, "INFO", 42, BLUE) +
        plate(400, 354, "Ebene vorne: lesbar", TEAL_SOFT, TEAL),
    ) +
    when(
      "2",
      box(210, 84, 380, 170, BLUE, 16, `stroke="${INK}" stroke-width="4"`) +
        box(294, 108, 256, 70, PAPER, 12, `stroke="${INK}" stroke-width="4"`) +
        text(422, 143, "INFO", 42, BLUE) +
        dot(256, 206, 32, GREEN, `stroke="${PAPER}" stroke-width="4"`) +
        plate(400, 354, "Kreis auf dem Schild", TEAL_SOFT, TEAL),
    ) +
    when(
      "3",
      box(190, 66, 420, 206, "none", 18, `stroke="${AMBER}" stroke-width="6" stroke-dasharray="14 10"`) +
        box(180, 56, 20, 20, AMBER, 4) +
        box(600, 56, 20, 20, AMBER, 4) +
        box(180, 262, 20, 20, AMBER, 4) +
        box(600, 262, 20, 20, AMBER, 4) +
        box(210, 84, 380, 170, BLUE, 16, `stroke="${INK}" stroke-width="4"`) +
        box(294, 108, 256, 70, PAPER, 12, `stroke="${INK}" stroke-width="4"`) +
        text(422, 143, "INFO", 42, BLUE) +
        dot(256, 206, 32, GREEN, `stroke="${PAPER}" stroke-width="4"`) +
        tick(666, 118, 0.95) +
        plate(400, 354, "Gruppiert: eine Einheit", GREEN_SOFT, GREEN),
    ),
};

/** 1.6 Textdokumente: TEXTDOKUMENT -> ABSATZ -> ZEICHEN (finds: dok, absatz, zeichen) */
export const PIC_TEXTDOKUMENT: Picture = {
  label: "Schachtelung aus TEXTDOKUMENT, ABSATZ und ZEICHEN zum Antippen",
  art(look) {
    const parts = new Set(look.split(" "));
    const hiDok = parts.has("dok");
    const hiAbs = parts.has("absatz");
    const hiZch = parts.has("zeichen");
    return (
      backdrop("teal", 400) +
      box(
        48,
        24,
        704,
        352,
        hiDok ? TEAL_SOFT : PAPER,
        20,
        `stroke="${hiDok ? TEAL : INK}" stroke-width="${hiDok ? 6 : 4}"`,
      ) +
      text(348, 66, "TEXTDOKUMENT", 38, hiDok ? TEAL : INK) +
      box(
        92,
        108,
        616,
        242,
        hiAbs ? GREEN_SOFT : PANEL,
        16,
        `stroke="${hiAbs ? GREEN : SLATE}" stroke-width="${hiAbs ? 6 : 3}"`,
      ) +
      text(328, 152, "ABSATZ", 38, hiAbs ? GREEN : SLATE) +
      line(130, 196, 520, 196, SLATE, 6) +
      box(
        136,
        220,
        494,
        106,
        hiZch ? AMBER_SOFT : PAPER,
        14,
        `stroke="${hiZch ? ORANGE : BLUE}" stroke-width="${hiZch ? 6 : 3}"`,
      ) +
      text(326, 273, "ZEICHEN: A", 40, hiZch ? ORANGE : BLUE)
    );
  },
};

/** 1.7 Multimediadokumente: Folien, Medien und Modi (choose: 0..3) */
export const PIC_MULTIMEDIA: Picture = {
  label: "Eine Präsentationsfolie im Bearbeitungsmodus, im Vorführmodus und mit Methoden",
  art:
    backdrop("teal", 400) +
    when(
      "0",
      box(88, 36, 624, 266, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
        text(400, 82, "FOLIE 1", 40, TEAL) +
        plate(224, 174, "TEXT", PANEL, INK) +
        plate(404, 174, "BILD", TEAL_SOFT, TEAL) +
        plate(576, 174, "AUDIO", AMBER_SOFT, ORANGE) +
        plate(400, 354, "MULTIMEDIADOKUMENT", PAPER, INK),
    ) +
    when(
      "1",
      box(68, 28, 664, 274, PAPER, 16, `stroke="${INK}" stroke-width="4"`) +
        box(68, 28, 664, 54, PANEL, 12, `stroke="${SLATE}" stroke-width="3"`) +
        box(92, 42, 44, 26, TEAL, 6) +
        box(152, 42, 44, 26, BLUE, 6) +
        box(212, 42, 44, 26, AMBER, 6) +
        text(496, 55, "Werkzeuge", 36, SLATE) +
        box(86, 100, 124, 182, PANEL, 10, `stroke="${SLATE}" stroke-width="3"`) +
        box(102, 118, 92, 58, TEAL_SOFT, 6, `stroke="${TEAL}" stroke-width="3"`) +
        box(102, 194, 92, 58, PAPER, 6, `stroke="${SLATE}" stroke-width="2"`) +
        box(234, 100, 474, 182, PAPER, 12, `stroke="${BLUE}" stroke-width="4" stroke-dasharray="10 8"`) +
        text(471, 192, "Objekte anordnen", 38, BLUE) +
        plate(400, 354, "Bearbeiten: gestalten", TEAL_SOFT, TEAL),
    ) +
    when(
      "2",
      box(56, 28, 688, 274, INK, 18) +
        box(82, 50, 636, 230, PAPER, 12) +
        text(400, 114, "Honigbienen", 44, TEAL) +
        box(144, 166, 224, 82, AMBER_SOFT, 12, `stroke="${AMBER}" stroke-width="4"`) +
        text(256, 207, "BILD", 36, ORANGE) +
        text(522, 207, "Vollbild", 38, BLUE) +
        plate(400, 354, "Vorführen: Vollbild", GREEN_SOFT, GREEN),
    ) +
    when(
      "3",
      box(56, 28, 688, 274, INK, 18) +
        box(82, 50, 636, 230, PAPER, 12) +
        arrow(128, 134, 212, 134, GREEN, 8) +
        plate(416, 134, "einblenden()", GREEN_SOFT, GREEN) +
        at(
          168,
          224,
          box(-28, -22, 28, 44, ORANGE, 6) +
            stroke("M14 -16Q30 0 14 16M28 -26Q52 0 28 26", ORANGE, 6),
        ) +
        plate(436, 224, "abspielen()", AMBER_SOFT, ORANGE) +
        plate(400, 354, "Klick ruft Methode auf", GREEN_SOFT, GREEN),
    ),
};
