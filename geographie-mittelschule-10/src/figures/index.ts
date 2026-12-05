import asia from "../data/asia.json";
import { esc } from "../workshop";
import { arrow, label, labels, part, svg } from "./draw";

function block(
  id: string,
  title: string,
  info: string,
  x: number,
  y: number,
  width: number,
  lines: string,
  tone = "cool",
): string {
  return part(
    id,
    title,
    info,
    `
    <rect class="geo-node ${tone}" x="${x}" y="${y}" width="${width}" height="63" rx="13"/>
    ${labels(x + width / 2, y + (lines.includes("\n") ? 25 : 37), lines, "lbl strong")}
  `,
  );
}

function indiaMap(): string {
  const { k, c, lonMin, latMax } = asia.projection;
  const scale = 4;
  const left = 534;
  const top = 102;
  const project = (lon: number, lat: number) => ({
    x: ((lon - lonMin) * k * c - left) * scale,
    y: ((latMax - lat) * k - top) * scale,
  });
  const point = (
    lon: number,
    lat: number,
    city: string,
    info: string,
    dx: number,
  ) => {
    const { x, y } = project(lon, lat);
    return part(
      city.toLowerCase(),
      city,
      info,
      `<circle class="geo-pin" cx="${x}" cy="${y}" r="8"/>
      ${label(x + dx, y + 5, city, "lbl strong", dx < 0 ? "end" : "start")}`,
    );
  };
  return svg(
    440,
    335,
    "Südasien: Küsten, Himalaya, Delhi und Mumbai",
    `
    <rect class="geo-sea" width="440" height="335" rx="12"/>
    <path d="${asia.land}" class="geo-land" transform="scale(${scale}) translate(${-left},${-top})"/>
    ${part(
      "himalaya",
      "Himalaya",
      "Der Himalaya liegt nördlich von Delhi. Die Linie zeigt nur seine ungefähre Lage.",
      `
      <path class="geo-ridge" d="M143 55Q183 102 265 111Q290 112 312 103"/>
      ${label(227, 71, "Himalaya", "lbl strong")}`,
    )}
    ${point(77.209, 28.614, "Delhi", "Delhi liegt in Nordindien im Binnenland. Neu-Delhi liegt innerhalb des Hauptstadtterritoriums Delhi.", -15)}
    ${point(72.877, 19.076, "Mumbai", "Mumbai liegt deutlich weiter südlich an Indiens Westküste am Arabischen Meer.", -15)}
    ${label(177, 174, "INDIEN", "lbl strong")}
    ${labels(70, 244, "Arabisches\nMeer", "lbl")}
    ${labels(292, 214, "Golf von\nBengalen", "lbl")}
    ${arrow(405, 61, 405, 35)}${label(405, 25, "N", "lbl strong")}
  `,
  );
}

function comparison(): string {
  const rows = [
    {
      id: "erstes-jahr",
      y: 58,
      title: "Erstes Jahr",
      city: 3,
      total: 10,
      text: "3 von 10 Millionen",
    },
    {
      id: "zweites-jahr",
      y: 146,
      title: "Zweites Jahr",
      city: 4.5,
      total: 15,
      text: "4,5 von 15 Millionen",
    },
  ];
  return svg(
    440,
    254,
    "Vergleich der Stadt- und Gesamtbevölkerung in zwei fiktiven Jahren",
    `
    ${label(24, 27, "Bevölkerung in Millionen", "lbl strong", "start")}
    ${rows
      .map(({ id, y, title, city, total, text }) =>
        part(
          id,
          title,
          `${text} leben in Städten. Das sind 30 %.`,
          `
        <rect class="geo-total" x="24" y="${y}" width="${total * 24}" height="30" rx="8"/>
        <rect class="geo-city" x="24" y="${y}" width="${city * 24}" height="30" rx="8"/>
        ${label(24, y + 52, `${title} · ${text}`, "lbl", "start")}
      `,
        ),
      )
      .join("")}
    <rect class="geo-city" x="24" y="221" width="18" height="14" rx="3"/>
    ${label(49, 233, "Stadtbevölkerung", "lbl", "start")}
    <rect class="geo-total" x="222" y="221" width="18" height="14" rx="3"/>
    ${label(247, 233, "übrige Bevölkerung", "lbl", "start")}
  `,
  );
}

function stack(
  title: string,
  entries: Array<[string, string, string]>,
  layout: "sequence" | "comparison" = "sequence",
): string {
  const sequence = layout === "sequence";
  return svg(
    440,
    265,
    title,
    entries
      .map(([heading, text, info], index) => {
        const y = 12 + index * 89;
        return (
          block(
            `${sequence ? "schritt" : "vergleich"}-${index + 1}`,
            heading,
            info,
            54,
            y,
            332,
            text,
            index === 1 ? "warm" : "cool",
          ) +
          (sequence && index < entries.length - 1
            ? arrow(220, y + 64, 220, y + 86)
            : "")
        );
      })
      .join(""),
  );
}

function risk(): string {
  return svg(
    440,
    225,
    "Dasselbe Hitzeereignis, verschiedene Möglichkeiten zum Schutz",
    `
    ${block("hitze", "Gemeinsame Gefährdung", "Die Lufttemperatur ist an beiden Haltestellen gleich hoch.", 84, 11, 272, "Gleiche Lufttemperatur", "warm")}
    ${arrow(161, 75, 120, 115)}${arrow(279, 75, 320, 115)}
    ${block("schatten", "Haltestelle mit Schatten", "Kurzes Warten, Schatten und Zugang zu Wasser verringern die Belastung.", 11, 120, 198, "Kurz warten\nim Schatten", "green")}
    ${block("sonne", "Haltestelle ohne Schatten", "Lange Wartezeiten in direkter Sonne erhöhen die Exposition. Ohne Trinkwasser ist Schutz schwieriger.", 231, 120, 198, "Lange warten\nin der Sonne", "warm")}
    ${label(110, 211, "Wasser verfügbar", "lbl")}
    ${label(330, 211, "Wasser fehlt", "lbl")}
  `,
  );
}

function network(): string {
  return svg(
    440,
    286,
    "Wirkungsnetz zwischen Flächennutzung, Stadthitze und Kühlung",
    `
    ${block("gruen", "Weniger Stadtgrün", "Wo Bäume verschwinden, gehen Schatten und bei ausreichendem Wasser auch Verdunstungskühlung verloren.", 10, 13, 160, "Weniger\nStadtgrün", "green")}
    ${arrow(174, 44, 257, 44)}
    ${block("hitze", "Mehr Wärme draußen", "Stadthitze kann durch weniger Grün und durch lokale Abwärme verstärkt werden.", 262, 13, 168, "Mehr Wärme\ndraußen", "warm")}
    ${arrow(346, 80, 346, 121)}
    ${block("kuehlung", "Mehr Klimaanlagenbetrieb", "Steigt der Kühlbedarf, laufen Klimaanlagen häufiger. Fossiler Zusatzstrom kann außerdem Treibhausgase verursachen.", 262, 125, 168, "Mehr Betrieb\nvon Klimaanlagen")}
    ${arrow(258, 160, 174, 160)}
    ${block("abwaerme", "Mehr Abwärme", "Die vor Ort abgegebene Wärme kann die Außenluft zusätzlich erwärmen.", 10, 125, 160, "Mehr\nAbwärme", "warm")}
    <path class="geo-return" d="M90 190V242H221V68H251"/>
    ${arrow(240, 68, 257, 68)}
    ${label(156, 268, "Rückkopplung", "lbl strong")}
  `,
  );
}

const FIGURES = {
  "indien-karte": {
    caption: "Südasien. Küsten nach Natural Earth, Gebirgslage vereinfacht.",
    draw: indiaMap,
  },
  "quellen-pruefen": {
    caption: "Vom Messwert zur Aussage.",
    draw: () =>
      stack("Drei Prüfungen für Karten", [
        [
          "Messgröße",
          "Was wird gemessen?",
          "Oberflächentemperatur und Lufttemperatur sind unterschiedliche Messgrößen.",
        ],
        [
          "Raum",
          "Wo wurde gemessen?",
          "Ein Landesmittel kann heiße Straßen in einzelnen Stadtteilen verdecken.",
        ],
        [
          "Zeit",
          "Wann wurde gemessen?",
          "Ein einzelner Tag lässt sich nicht als Trend über Jahrzehnte lesen.",
        ],
      ]),
  },
  stadtwachstum: {
    caption: "Fiktive Übungszahlen. Beide Balken verwenden dieselbe Skala.",
    draw: comparison,
  },
  hitzerisiko: {
    caption: "Zwei fiktive Haltestellen bei gleicher Lufttemperatur.",
    draw: risk,
  },
  wirkungsnetz: {
    caption:
      "Das Netz zeigt mögliche lokale Wirkungen. Die Pfeile geben die Wirkungsrichtung an.",
    draw: network,
  },
  hitzeschutz: {
    caption: "Prüfe für jede Maßnahme Ort, Zeit und tatsächlichen Zugang.",
    draw: () =>
      stack(
        "Drei Wirkungsorte des Hitzeschutzes",
        [
          [
            "Am Warteplatz",
            "Warteplatz\nSchatten im Freien",
            "Ein Schattendach schützt dort, wo Menschen in der direkten Sonne warten.",
          ],
          [
            "In der Wohnung",
            "Wohnung\nWeniger aufgeheiztes Dach",
            "Ein helles Dach kann die Wärmebelastung im Gebäude verringern.",
          ],
          [
            "Auf dem Weg",
            "Fußweg\nTrinkwasser in Reichweite",
            "Eine erreichbare, betriebsbereite Trinkstelle erleichtert den Zugang zu Wasser.",
          ],
        ],
        "comparison",
      ),
  },
  laenderportraet: {
    caption: "Vom Recherchieren zum Urteil.",
    draw: () =>
      stack("Drei Teile des Porträts", [
        [
          "Befund",
          "Lage und datierte Belege",
          "Welche Beobachtung oder Messung kannst du verorten?",
        ],
        [
          "Erklärung",
          "Wirkungsnetz",
          "Wie hängen mindestens zwei Ursachen mit deiner Beobachtung zusammen?",
        ],
        [
          "Urteil",
          "Abwägen und prüfen",
          "Triff eine begründete Empfehlung und erkläre, welche Information noch fehlt.",
        ],
      ]),
  },
};

export function renderFigure(id: string): string {
  const figure = FIGURES[id as keyof typeof FIGURES];
  if (!figure) return "";
  return `<figure class="lesson-figure">${figure.draw()}
    <p class="figure-explorer" role="status">Wähle einen markierten Bereich für Details.</p>
    <figcaption>${esc(figure.caption)}</figcaption>
  </figure>`;
}
