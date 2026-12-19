import { sourceUrl } from "./curriculum/sources";
import occupationMap from "./media/besatzungszonen-1946.jpg?inline";
import saigon from "./media/saigon-1968.jpg?inline";
import { esc } from "./workshop";

type MapPoint = [label: string, detail: string, column: 1 | 2 | 3, row: 1 | 2 | 3 | 4, highlighted?: boolean];
type MapLayer = { label: string; note: string; key: string; points: MapPoint[] };
type HistoryMap = { title: string; layers: MapLayer[] };

const occupation: MapLayer = {
  label: "1945 · vier Zonen", key: "Orte innerhalb der vier Besatzungszonen",
  note: "Berlin hat vier eigene Sektoren. Die Ostgebiete stehen überwiegend unter polnischer Verwaltung.",
  points: [
    ["Hamburg", "Britische Zone", 1, 1, true],
    ["Berlin", "Vier Sektoren", 2, 1, true],
    ["Stettin", "Polnische Verwaltung", 3, 1],
    ["Leipzig", "Sowjetische Zone", 2, 2, true],
    ["Mainz", "Französische Zone", 1, 3, true],
    ["München", "US-Zone", 2, 4, true],
  ],
};

const maps: Record<string, HistoryMap> = {
  "potsdam-besatzung": {
    title: "Besatzungsräume und Berlin",
    layers: [
      occupation,
      {
        label: "1945 · Berlin im Detail", key: "Drei Westsektoren Berlins",
        note: "Der sowjetische Sektor bildet den Ostteil der Stadt. Die drei Westsektoren liegen im Nordwesten, Westen und Süden.",
        points: [
          ["Nordwesten", "Französischer Sektor", 1, 1, true],
          ["Ostteil", "Sowjetischer Sektor", 3, 2],
          ["Westen", "Britischer Sektor", 1, 2, true],
          ["Süden", "US-Sektor", 2, 3, true],
        ],
      },
    ],
  },
  staatsgruendungen: {
    title: "Von den Zonen zu zwei Staaten",
    layers: [
      occupation,
      {
        label: "Ende 1949 · zwei Staaten", key: "Orte in der Bundesrepublik oder DDR",
        note: "Das Saarland stand außerhalb der Bundesrepublik unter französischem Einfluss. Für Groß-Berlin galten weiterhin Viermächterechte.",
        points: [
          ["Hamburg", "Bundesrepublik", 1, 1, true],
          ["Berlin", "Sonderstatus, Ost-Berlin als Regierungssitz der DDR", 2, 1],
          ["Stettin", "Unter polnischer Verwaltung", 3, 1],
          ["Bonn", "Regierungssitz der Bundesrepublik", 1, 2, true],
          ["Leipzig", "DDR", 2, 2, true],
          ["Mainz", "Bundesrepublik", 1, 3, true],
          ["München", "Bundesrepublik", 2, 4, true],
        ],
      },
    ],
  },
  blockbildung: {
    title: "Bündnisse in Europa 1955",
    layers: [
      {
        label: "NATO", key: "Beispiele für NATO-Mitglieder",
        note: "Die NATO verband europäische Staaten mit Kanada und den USA. Die Bundesrepublik trat 1955 bei.",
        points: [["Großbritannien", "NATO seit 1949", 1, 1, true], ["Bundesrepublik", "NATO seit 1955", 2, 2, true], ["Polen", "Warschauer Pakt", 3, 2], ["Frankreich", "NATO seit 1949", 1, 3, true], ["Österreich", "Neutral", 2, 4]],
      },
      {
        label: "Warschauer Pakt", key: "Beispiele für Mitglieder des Warschauer Pakts",
        note: "Der Pakt stand unter sowjetischer Führung. DDR, Polen und Ungarn gehörten 1955 zu den Gründungsmitgliedern.",
        points: [["Bundesrepublik", "NATO", 1, 2], ["DDR", "Warschauer Pakt", 2, 2, true], ["Polen", "Warschauer Pakt", 3, 2, true], ["Österreich", "Neutral", 2, 3], ["Ungarn", "Warschauer Pakt", 3, 3, true]],
      },
    ],
  },
  "ostblock-umbruch": {
    title: "Ostmitteleuropa im Umbruch",
    layers: [
      {
        label: "1989 · Entscheidungen und Proteste", key: "Ausgewählte Schauplätze des Umbruchs",
        note: "Wahlen, Proteste und Ausreisen setzten die Regierungen auf verschiedenen Wegen unter Druck.",
        points: [["DDR", "Demonstrationen, Maueröffnung", 1, 1, true], ["Polen", "Runder Tisch und teilweise freie Wahlen", 2, 1, true], ["Tschechoslowakei", "Samtene Revolution", 1, 2, true], ["Österreich", "Ziel vieler Ausreisender", 1, 3], ["Ungarn", "Grenzöffnung nach Österreich", 2, 3, true], ["Rumänien", "Gewaltsamer Umbruch", 3, 3, true]],
      },
      {
        label: "1990/91 · Folgen für die Ordnung", key: "Beispiele politischer Veränderungen",
        note: "Die Staaten gingen unterschiedliche Wege. 1991 lösten sich der Warschauer Pakt und die Sowjetunion auf.",
        points: [["Deutschland", "Seit Oktober 1990 vereinigt", 1, 1, true], ["Polen", "Ende der kommunistischen Regierung", 2, 1, true], ["Sowjetunion", "Auflösung Ende 1991", 3, 1, true], ["Tschechoslowakei", "Freie Wahlen 1990", 1, 2, true], ["Ungarn", "Freie Parlamentswahl 1990", 2, 3, true], ["Rumänien", "Ende der Ceaușescu-Herrschaft", 3, 3, true]],
      },
    ],
  },
  entkolonialisierung: {
    title: "Vom kolonialen Herrschaftsraum zu neuen Staaten",
    layers: [
      {
        label: "1947 · Teilung", key: "Regionen, die von der Grenzziehung geteilt wurden",
        note: "Indien lag zwischen West- und Ostpakistan. Vergleiche die Skizze mit der verlinkten Karte des Punjab.",
        points: [["Punjab", "Neue Grenze zwischen Pakistan und Indien", 1, 1, true], ["Westpakistan", "Westlicher Landesteil", 1, 2], ["Indien", "Unabhängiger Staat", 2, 3], ["Bengalen", "Geteilt zwischen Indien und Pakistan", 3, 2, true], ["Ostpakistan", "Bis 1955 offiziell Ostbengalen", 3, 3]],
      },
      {
        label: "1971/72 · spätere Entwicklungen", key: "Zwei unterschiedliche Folgen",
        note: "Die Unabhängigkeit Bangladeschs und die Kontrolllinie in Kaschmir betreffen unterschiedliche Regionen.",
        points: [["Kaschmir", "Kontrolllinie ab 1972", 2, 1, true], ["Pakistan", "Ehemaliger westlicher Landesteil", 1, 2], ["Indien", "Unabhängiger Staat", 2, 3], ["Bangladesch", "Seit 1971 unabhängig", 3, 3, true]],
      },
    ],
  },
};

const diagrams: Record<string, { title: string; rows: Array<[string, string, string]>; note: string }> = {
  "weimarer-verfassung": {
    title: "Wer wählt, ernennt und kontrolliert?",
    rows: [
      ["Wahlberechtigte", "wählen", "Reichstag und Reichspräsidenten"],
      ["Reichspräsident", "ernennt", "Reichskanzler"],
      ["Reichspräsident", "erlässt in Notlagen", "Maßnahmen nach Artikel 48"],
      ["Reichstag", "kann Aufhebung verlangen für", "Maßnahmen nach Artikel 48"],
    ],
    note: "Die Pfeile zeigen Zuständigkeiten. Artikel 25 erlaubte dem Reichspräsidenten zusätzlich, den Reichstag aufzulösen.",
  },
  stabilisierung: {
    title: "Die Stabilisierung hatte mehrere Grundlagen",
    rows: [["Währungsreform", "stabilisiert", "Geldwert"], ["Dawes-Plan und US-Kredite", "erleichtern", "Zahlungen und Investitionen"], ["Locarno", "fördert", "Außenpolitische Annäherung"]],
    note: "Kredite stützten die Wirtschaft und konnten bei einer Krise abgezogen werden.",
  },
  diktaturaufbau: {
    title: "Welche Kontrollmöglichkeiten verschwanden?",
    rows: [["Reichstagsbrandverordnung", "setzt außer Kraft", "Wichtige Grundrechte"], ["Ermächtigungsgesetz", "umgeht", "Parlamentarische Gesetzgebung"], ["Gleichschaltung und Terror", "zerstören", "Unabhängige Organisationen"]],
    note: "Die unterschiedlichen Maßnahmen griffen ineinander.",
  },
  "rechte-durchsetzen": {
    title: "Wer ist wofür zuständig?",
    rows: [["Betroffene", "nutzen zunächst", "Nationale Rechtsmittel"], ["Gerichtshof", "prüft", "Beschwerde und Konventionsrechte"], ["Ministerkomitee", "überwacht", "Umsetzung durch den Staat"]],
    note: "Der Gerichtshof und das Ministerkomitee gehören zum Europarat.",
  },
  "bayern-neuanfang": {
    title: "Mehrere Probleme trafen aufeinander",
    rows: [["Kriegszerstörung", "verringert", "Verfügbaren Wohnraum"], ["Flucht und Vertreibung", "vergrößern", "Bedarf an Unterkunft"], ["Besatzungsmacht und Landespolitik", "organisieren", "Demokratischen Neuanfang"]],
    note: "Die politische Neuordnung änderte die Versorgungslage nicht unmittelbar.",
  },
  "kuba-krise": {
    title: "Welche Zugeständnisse waren möglich?",
    rows: [["Sowjetunion", "sagt öffentlich zu", "Sowjetische Raketen aus Kuba abziehen"], ["USA", "sagen öffentlich zu", "Kuba nicht überfallen"], ["USA", "stellen vertraulich in Aussicht", "US-Raketen aus der Türkei abziehen"]],
    note: "Lies die Briefe mit Blick auf Publikum, Datum und Grenze der Aussage.",
  },
};

function renderMap(id: string, map: HistoryMap, requested: number): string {
  const selected = map.layers[requested] ? requested : 0;
  const layer = map.layers[selected];
  return `<figure class="history-visual">
    <figcaption><strong>${esc(map.title)}</strong><span class="visual-kicker">Lageskizze · Auswahl von Orten und Gebieten · Norden oben</span></figcaption>
    <label class="map-select">Kartenansicht
      <select data-map="${esc(id)}">${map.layers.map(({ label }, index) => `<option value="${index}" ${index === selected ? "selected" : ""}>${esc(label)}</option>`).join("")}</select>
    </label>
    <ul class="sketch">${layer.points.map(([name, detail, column, row, highlighted]) =>
      `<li class="map-point${highlighted ? " highlighted" : ""}" style="--column:${column};--row:${row}"><strong>${esc(name)}</strong><span>${esc(detail)}</span></li>`
    ).join("")}</ul>
    <p class="map-key"><span aria-hidden="true"></span>${esc(layer.key)}</p>
    <p class="small">${esc(layer.note)} Die Skizze dient der Orientierung und zeichnet keine historischen Grenzlinien nach.</p>
  </figure>`;
}

export function renderOccupationSource(): string {
  return `<details class="history-visual archive-map">
    <summary>Quellenkarte ansehen · Besatzungszonen 1946</summary>
    <figure class="picture-source">
      <img src="${occupationMap}" width="1436" height="1188" alt="Karte mit rot gezeichneten Zonengrenzen. Die britische Zone liegt im Nordwesten, die französische im Südwesten, die amerikanische im Süden und die sowjetische im Osten. Berlin ist innerhalb der sowjetischen Zone separat eingezeichnet.">
      <figcaption class="small">U.S. Army · Darstellung von 1975 für den Stand 1946. Durchgezogene rote Linien markieren die Zonengrenzen. Für die Berliner Sektoren nutze die Skizze oben. <a href="${esc(sourceUrl("besatzungskarte-us"))}" target="_blank" rel="noopener">Bildnachweis ↗</a></figcaption>
    </figure>
  </details>`;
}

export function mapViewCount(id: string): number {
  return maps[id]?.layers.length ?? 0;
}

export function renderVisual(id: string, selected = 0): string {
  if (maps[id]) return renderMap(id, maps[id], selected);
  if (diagrams[id]) {
    const { title, rows, note } = diagrams[id];
    return `<figure class="history-visual"><figcaption><strong>${esc(title)}</strong></figcaption><ul class="flow-diagram">${rows.map(([start, arrow, end]) =>
      `<li><strong>${esc(start)}</strong><span class="flow-arrow">${esc(arrow)} <span aria-hidden="true">→</span></span><strong>${esc(end)}</strong></li>`
    ).join("")}</ul><p class="small">${esc(note)}</p></figure>`;
  }
  if (id === "vietnam") {
    return `<figure class="history-visual picture-source"><img src="${saigon}" width="888" height="1050" alt="Schwarzweißfoto einer Straße. Zwei Militärpolizisten halten sich hinter einem Baum auf. Einer steht, der andere sitzt auf dem Gehweg."><figcaption><strong>US-Militärpolizei nahe der Botschaft in Saigon</strong><span class="visual-kicker">U.S. Army · 31. Januar 1968 · während der Tet-Offensive</span><a href="${esc(sourceUrl("tet-foto"))}" target="_blank" rel="noopener">Archivangaben und Bildnachweis ↗</a></figcaption></figure>`;
  }
  return "";
}
