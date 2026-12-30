// Reactive 800×400 opening scenes for NT6 2.2 (Präsentation & Urheberrecht)
// and NT6 2.3 (Hierarchische Strukturen & Dateisystem).
// Every SVG text element is at least 36 units tall.
import {
  AMBER,
  AMBER_INK,
  AMBER_SOFT,
  BLUE,
  GREEN,
  GREEN_SOFT,
  INDIGO,
  INDIGO_SOFT,
  INK,
  ORANGE,
  PANEL,
  PAPER,
  RED,
  RED_SOFT,
  SLATE,
  TEAL,
  TEAL_SOFT,
  arrow,
  backdrop,
  box,
  cross,
  dot,
  line,
  plate,
  stroke,
  text,
  tick,
} from "./ink";
import { type Picture, when } from "./picture";

/** 2.1 Präsentationen planen und gestalten (slide: 0..3, amber) */
export const PIC_PRAESENTATION: Picture = {
  label: "Präsentationsfolie entwickelt sich von überladenem Fließtext zu klaren Stichpunkten",
  art(look) {
    const step = Number(look) || 0;
    const good = step === 3;
    const okSize = step >= 2;
    const slideBg = step === 0 ? "#eef2f6" : step === 1 ? "#f7f3e8" : "#fffdf7";
    const lineCol = step === 0 ? "#9aa6b5" : step === 1 ? SLATE : INK;
    const captions = [
      "90 Wörter · 14 pt · flau",
      "48 Wörter · 18 pt · zu eng",
      "24 Wörter · 24 pt · lesbar",
      "≤ 30 Wörter · ≥ 24 pt · klar",
    ];
    let body = "";
    if (step === 0) {
      body =
        line(118, 128, 668, 128, lineCol, 7) +
        line(118, 158, 650, 158, lineCol, 7) +
        line(118, 188, 672, 188, lineCol, 7) +
        line(118, 218, 642, 218, lineCol, 7) +
        line(118, 248, 610, 248, lineCol, 7) +
        cross(678, 80, 0.95);
    } else if (step === 1) {
      body =
        text(122, 134, "• Zu lange Sätze", 36, SLATE, "start") +
        text(122, 192, "• Kaum Platz", 36, SLATE, "start") +
        text(122, 250, "• 18 pt noch klein", 36, ORANGE, "start");
    } else if (step === 2) {
      body =
        text(126, 138, "• 3 Stichpunkte", 38, INK, "start") +
        text(126, 198, "• Schrift 24 pt", 38, INK, "start") +
        text(126, 258, "• Starker Kontrast", 38, BLUE, "start");
    } else {
      body =
        text(126, 138, "• 3 Stichpunkte", 38, INK, "start") +
        text(126, 198, "• Schrift 24 pt", 38, INK, "start") +
        text(126, 258, "• Ruhig einblenden", 38, GREEN, "start") +
        tick(678, 80, 0.95);
    }
    return (
      backdrop("amber", 400) +
      box(74, 30, 652, 274, slideBg, 18, `stroke="${good ? GREEN : INK}" stroke-width="${good ? 5 : 4}"`) +
      text(122, 78, "Vortragsfolie", 40, okSize ? AMBER_INK : "#8795a5", "start") +
      body +
      plate(
        400,
        354,
        captions[step] ?? captions[0],
        good ? GREEN_SOFT : step === 0 ? RED_SOFT : AMBER_SOFT,
        good ? GREEN : step === 0 ? RED : AMBER_INK,
      )
    );
  },
};

/** 2.2 Urheberrecht und Quellenangaben (choose: 0..3, amber) */
export const PIC_URHEBER: Picture = {
  label: "Drei Bildquellen im Urheberrechts-Check: eigenes Foto, freie Lizenz und Google",
  art:
    backdrop("amber", 400) +
    when(
      "0",
      box(34, 62, 224, 218, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="4"`) +
        text(146, 146, "Eigenes", 36, GREEN) +
        text(146, 204, "Foto", 36, GREEN) +
        box(288, 62, 224, 218, TEAL_SOFT, 16, `stroke="${TEAL}" stroke-width="4"`) +
        text(400, 146, "CC BY", 38, TEAL) +
        text(400, 204, "+ Quelle", 36, TEAL) +
        box(542, 62, 224, 218, RED_SOFT, 16, `stroke="${RED}" stroke-width="4"`) +
        text(654, 146, "Quelle:", 36, RED) +
        text(654, 204, "Google?", 36, RED) +
        plate(400, 352, "Prüfe alle drei Quellen!", PAPER, AMBER_INK),
    ) +
    when(
      "1",
      box(92, 48, 616, 244, GREEN_SOFT, 18, `stroke="${GREEN}" stroke-width="5"`) +
        text(370, 124, "Eigenes Foto / Grafik", 40, GREEN) +
        text(370, 196, "Du bist selbst Urheber", 36, INK) +
        tick(652, 108, 1) +
        plate(400, 352, "Erlaubt ohne Lizenz", GREEN_SOFT, GREEN),
    ) +
    when(
      "2",
      box(66, 48, 668, 244, TEAL_SOFT, 18, `stroke="${TEAL}" stroke-width="5"`) +
        text(376, 114, "Freie Lizenz (CC BY / CC0)", 38, TEAL) +
        text(400, 182, "Urheber · Titel · Lizenz", 36, INK) +
        text(400, 242, "URL · Abrufdatum", 36, SLATE) +
        tick(682, 102, 1) +
        plate(400, 352, "Erlaubt mit voller Quelle", GREEN_SOFT, GREEN),
    ) +
    when(
      "3",
      box(88, 48, 624, 244, RED_SOFT, 18, `stroke="${RED}" stroke-width="5"`) +
        text(374, 124, "„Quelle: Google“", 42, RED) +
        text(400, 202, "Suchmaschine ≠ Urheber", 36, INK) +
        cross(656, 108, 1) +
        plate(400, 352, "Nicht erlaubt!", RED_SOFT, RED),
    ),
};

/** 3.1 Hierarchische Strukturen und Baumdiagramme (finds: wurzel, inner, blatt, indigo) */
export const PIC_BAUM: Picture = {
  label: "Baumdiagramm mit Wurzel, inneren Knoten, Kanten und Blättern zum Antippen",
  art(look) {
    const parts = new Set(look.split(" "));
    const hiRoot = parts.has("wurzel");
    const hiInner = parts.has("inner");
    const hiLeaf = parts.has("blatt");
    const node = (cx: number, cy: number, w: number, label: string, on: boolean, tone: string) =>
      box(
        cx - w / 2,
        cy - 32,
        w,
        64,
        on ? GREEN_SOFT : PAPER,
        14,
        `stroke="${on ? GREEN : tone}" stroke-width="${on ? 6 : 4}"`,
      ) + text(cx, cy, label, 36, on ? GREEN : INK);

    return (
      backdrop("indigo", 400) +
      line(340, 102, 200, 166, hiRoot || hiInner ? GREEN : SLATE, 6) +
      line(340, 102, 486, 166, hiRoot || hiInner ? GREEN : SLATE, 6) +
      line(200, 230, 118, 294, hiInner || hiLeaf ? GREEN : SLATE, 6) +
      line(200, 230, 304, 294, hiInner || hiLeaf ? GREEN : SLATE, 6) +
      line(486, 230, 496, 294, hiInner || hiLeaf ? GREEN : SLATE, 6) +
      node(340, 70, 196, "Wurzel", hiRoot, INDIGO) +
      node(200, 198, 166, "Ast A", hiInner, BLUE) +
      node(486, 198, 166, "Ast B", hiInner, BLUE) +
      node(118, 326, 164, "Blatt 1", hiLeaf, TEAL) +
      node(304, 326, 164, "Blatt 2", hiLeaf, TEAL) +
      node(496, 326, 164, "Blatt 3", hiLeaf, TEAL)
    );
  },
};

/** 3.2 Dateisystem: Ordner, Dateien und OOP-Sicht (beats: 0..3, indigo) */
export const PIC_DATEISYSTEM: Picture = {
  label: "Dateisystem vom unsortierten Ordner über Baum und Objektkarten zum Klassendiagramm",
  art:
    backdrop("indigo", 400) +
    when(
      "0",
      box(78, 42, 644, 256, PAPER, 18, `stroke="${INK}" stroke-width="4"`) +
        text(400, 86, "Ordner Schule (flach)", 38, ORANGE) +
        plate(224, 168, "Bild1.svg", PANEL, INK) +
        plate(538, 168, "Bio.pdf", PANEL, INK) +
        plate(224, 240, "Text.odt", PANEL, INK) +
        plate(538, 240, "Folie.odp", PANEL, INK) +
        plate(400, 352, "Alles auf einer Ebene", AMBER_SOFT, ORANGE),
    ) +
    when(
      "1",
      line(400, 102, 232, 168, INDIGO, 6) +
        line(400, 102, 574, 168, INDIGO, 6) +
        line(232, 224, 232, 264, GREEN, 6) +
        plate(400, 72, "Schule", INDIGO_SOFT, INDIGO) +
        plate(232, 194, "Informatik", TEAL_SOFT, TEAL) +
        plate(574, 194, "Biologie", TEAL_SOFT, TEAL) +
        plate(232, 286, "Plakat.svg", PAPER, INK) +
        plate(400, 354, "Ordner innen · Dateien außen", GREEN_SOFT, GREEN),
    ) +
    when(
      "2",
      box(22, 62, 356, 212, PAPER, 16, `stroke="${INDIGO}" stroke-width="4"`) +
        box(22, 62, 356, 62, INDIGO_SOFT, 14, `stroke="${INDIGO}" stroke-width="3"`) +
        text(200, 93, "Schule : ORDNER", 36, INDIGO) +
        text(200, 178, "Name = Schule", 36, INK) +
        arrow(378, 168, 434, 168, INDIGO, 8) +
        box(434, 62, 344, 212, PAPER, 16, `stroke="${TEAL}" stroke-width="4"`) +
        box(434, 62, 344, 62, TEAL_SOFT, 14, `stroke="${TEAL}" stroke-width="3"`) +
        text(606, 93, "Plakat : DATEI", 36, TEAL) +
        text(606, 178, "Dateityp = svg", 36, INK) +
        plate(400, 352, "Objektdiagramm: konkret", INDIGO_SOFT, INDIGO),
    ) +
    when(
      "3",
      stroke("M164 162C164 82 296 82 296 154", GREEN, 7) +
        arrow(296, 128, 296, 162, GREEN, 7) +
        plate(230, 48, "enthält", GREEN_SOFT, GREEN) +
        box(86, 162, 260, 114, PAPER, 16, `stroke="${INDIGO}" stroke-width="5"`) +
        text(216, 219, "ORDNER", 40, INDIGO) +
        arrow(346, 219, 476, 219, INDIGO, 8) +
        box(476, 162, 238, 114, PAPER, 16, `stroke="${TEAL}" stroke-width="5"`) +
        text(595, 219, "DATEI", 40, TEAL) +
        plate(400, 352, "Rekursiv: ORDNER in ORDNER", GREEN_SOFT, GREEN),
    ),
};

/** 3.3 Dateipfade angeben und verfolgen (beats: 0..3, indigo) */
export const PIC_PFADE: Picture = {
  label: "Absoluter Pfad ab Wurzel H: im Vergleich zum relativen Pfad ab Klasse6",
  art:
    backdrop("indigo", 400) +
    when(
      "0",
      arrow(136, 78, 194, 78, SLATE, 6) +
        arrow(382, 78, 442, 78, SLATE, 6) +
        arrow(526, 110, 388, 176, SLATE, 6) +
        arrow(416, 212, 488, 212, SLATE, 6) +
        plate(94, 78, "H:", INDIGO_SOFT, INDIGO) +
        plate(288, 78, "Klasse6", PANEL, INK) +
        plate(566, 78, "Informatik", PANEL, INK) +
        plate(336, 212, "Bilder", PANEL, INK) +
        plate(596, 212, "Logo.svg", PAPER, INK) +
        plate(400, 344, "Weg durch den Dateibaum", PAPER, INK),
    ) +
    when(
      "1",
      arrow(136, 78, 194, 78, GREEN, 8) +
        arrow(382, 78, 442, 78, GREEN, 8) +
        arrow(526, 110, 388, 176, GREEN, 8) +
        arrow(416, 212, 488, 212, GREEN, 8) +
        plate(94, 78, "H:", GREEN_SOFT, GREEN) +
        plate(288, 78, "Klasse6", GREEN_SOFT, GREEN) +
        plate(566, 78, "Informatik", GREEN_SOFT, GREEN) +
        plate(336, 212, "Bilder", GREEN_SOFT, GREEN) +
        plate(596, 212, "Logo.svg", GREEN_SOFT, GREEN) +
        plate(400, 344, "H:\\Klasse6\\Informatik\\Bilder\\Logo.svg", GREEN_SOFT, GREEN),
    ) +
    when(
      "2",
      arrow(136, 78, 194, 78, SLATE, 4) +
        arrow(382, 78, 442, 78, TEAL, 8) +
        arrow(526, 110, 388, 176, TEAL, 8) +
        arrow(416, 212, 488, 212, TEAL, 8) +
        plate(94, 78, "H:", PANEL, SLATE) +
        plate(288, 78, "Klasse6", AMBER_SOFT, AMBER_INK) +
        plate(566, 78, "Informatik", TEAL_SOFT, TEAL) +
        plate(336, 212, "Bilder", TEAL_SOFT, TEAL) +
        plate(596, 212, "Logo.svg", TEAL_SOFT, TEAL) +
        dot(288, 34, 10, AMBER) +
        plate(400, 344, "Relativ: Informatik\\Bilder\\Logo.svg", TEAL_SOFT, TEAL),
    ) +
    when(
      "3",
      box(46, 58, 336, 218, PAPER, 16, `stroke="${BLUE}" stroke-width="4"`) +
        text(214, 126, "Windows", 40, BLUE) +
        text(214, 208, "Trenner: \\", 40, INK) +
        box(418, 58, 336, 218, PAPER, 16, `stroke="${INDIGO}" stroke-width="4"`) +
        text(586, 126, "Linux / Netz", 40, INDIGO) +
        text(586, 208, "Trenner: /", 40, INK) +
        plate(400, 354, "Eindeutig auf dem Server", GREEN_SOFT, GREEN),
    ),
};
