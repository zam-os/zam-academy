import { sourceUrl } from "./curriculum/sources";
import cduPoster from "./media/cdu-wahlplakat-1957.jpg?inline";
import { esc } from "./workshop";

type Step = [label: string, detail: string];

const sequences: Record<string, { title: string; steps: Step[] }> = {
  "zwei-staaten": { title: "Wer kontrolliert die Regierung?", steps: [
    ["Bundesrepublik", "Freie Wahl → Parlament mit Opposition → Regierung kann abgelöst werden"],
    ["DDR", "Einheitsliste → von der SED geführte Volkskammer → kein freier Machtwechsel"],
  ] },
  "sed-alltag": { title: "Der Aufstand vom Juni 1953", steps: [
    ["Auslöser", "Höhere Arbeitsnormen"], ["Ausweitung", "Streiks und politische Forderungen"], ["Niederschlagung", "Sowjetische Truppen und DDR-Sicherheitsorgane"],
  ] },
  "migration-aufbau": { title: "Drei Wege in die Bundesrepublik", steps: [
    ["Nach 1945", "Flucht und Vertreibung → Existenz neu aufbauen"],
    ["Bis zum Mauerbau", "Flucht aus der DDR → politische und berufliche Möglichkeiten"],
    ["Ab 1955", "Arbeitsanwerbung → Industrie, Familien und Vereine"],
  ] },
  "juedisches-leben": { title: "Gemeinden organisieren sich", steps: [
    ["Nach 1945", "Überlebende, Rückkehrende und Geflüchtete gründen Gemeinden."],
    ["1950", "Der Zentralrat bündelt die Interessen jüdischer Gemeinden."],
    ["Ab 1990", "Zuwanderung aus der ehemaligen Sowjetunion stärkt viele Gemeinden."],
  ] },
  "gesellschaft-im-wandel": { title: "Drei historische Ebenen im Vergleich", steps: [
    ["Protest", "Öffentlich Kritik äußern und Unterstützende gewinnen"],
    ["Reform", "Durch politische Verfahren Regeln ändern"],
    ["Terrorismus", "Mit Gewalt Angst verbreiten und Druck ausüben"],
  ] },
  "deutsch-deutsche-beziehungen": { title: "Abgrenzung und Annäherung", steps: [
    ["1955", "NATO ↔ Warschauer Pakt"], ["1961", "Abriegelung Berlins"], ["1972", "Grundlagenvertrag"], ["1987", "Honecker in Bonn"],
  ] },
  "friedliche-revolution": { title: "Druck aus mehreren Richtungen", steps: [
    ["Innerhalb der DDR", "Opposition und Demonstrationen werden sichtbarer."],
    ["Über die Grenzen", "Ausreise und Flucht verstärken den Druck."],
    ["International", "Gorbatschows Reformkurs verändert den Handlungsspielraum."],
  ] },
  "deutsche-einheit": { title: "Zwei Vertragsebenen", steps: [
    ["Innerdeutsch", "Einigungsvertrag → Beitritt und Übergangsvorschriften"],
    ["International", "Zwei-plus-Vier-Vertrag → Grenzen, Vorbehaltsrechte und Souveränität"],
  ] },
  "europaeische-integration": { title: "Verträge mit unterschiedlicher Reichweite", steps: [
    ["1951/57", "Verträge für gemeinsame Märkte werden unterzeichnet."], ["1963", "Zwei Staaten vertiefen ihre Zusammenarbeit."], ["1992/93", "Der Vertrag von Maastricht gründet die EU."],
  ] },
  "globalisierung": { title: "Vereinfachte Lieferkette eines T-Shirts", steps: [
    ["Anbau", "Baumwolle ernten"], ["Verarbeitung", "Stoff herstellen"], ["Fertigung", "T-Shirt nähen"], ["Verkauf", "Ware im Handel anbieten"],
  ] },
  "terrorismus-2001": { title: "Wer handelt auf welcher Ebene?", steps: [
    ["11. September 2001", "Al-Qaida verübt Anschläge."], ["12. September 2001", "Der UN-Sicherheitsrat fordert internationale Zusammenarbeit."], ["Oktober 2001", "Die NATO bestätigt die Voraussetzungen für den Bündnisfall."],
  ] },
  "deutschland-international": { title: "Prüffragen für einen Auslandseinsatz", steps: [
    ["Ziel", "Was soll der Einsatz erreichen?"], ["Völkerrecht", "Auf welcher Grundlage handeln die beteiligten Staaten?"], ["Parlament", "Wie entscheidet der Bundestag über die deutsche Beteiligung?"],
  ] },
};

interface MapSlice {
  label: string;
  detail: string;
  draw: () => string;
}

const euCountries: Array<[name: string, col: number, row: number, joined: 0 | 2004 | 2007 | 2013]> = [
  ["Finnland", 6, 1, 0], ["Schweden", 5, 1, 0], ["Estland", 6, 2, 2004],
  ["Irland", 1, 3, 0], ["V. Königreich", 2, 3, 0], ["Dänemark", 4, 3, 0], ["Lettland", 6, 3, 2004],
  ["Niederlande", 3, 4, 0], ["Deutschland", 4, 4, 0], ["Polen", 5, 4, 2004], ["Litauen", 6, 4, 2004],
  ["Belgien", 3, 5, 0], ["Tschechien", 5, 5, 2004], ["Slowakei", 6, 5, 2004],
  ["Frankreich", 2, 6, 0], ["Luxemburg", 3, 6, 0], ["Österreich", 4, 6, 0], ["Ungarn", 5, 6, 2004], ["Rumänien", 6, 6, 2007],
  ["Portugal", 1, 7, 0], ["Spanien", 2, 7, 0], ["Italien", 3, 7, 0], ["Slowenien", 4, 7, 2004], ["Kroatien", 5, 7, 2013], ["Bulgarien", 6, 7, 2007],
  ["Malta", 3, 8, 2004], ["Griechenland", 6, 8, 0], ["Zypern", 7, 8, 2004],
];

function euMap(year: number): string {
  const tiles = euCountries.map(([name, col, row, joined]) => {
    const status = joined === 0 ? "old" : joined <= year ? "joined" : "outside";
    const text = status === "old" ? "EU-15 im Jahr 2003" : status === "joined" ? `Beitritt ${joined}` : "kein Mitglied";
    return `<li class="eu-tile ${status}" style="--col:${col};--row:${row}"><span>${esc(name)}</span><small>${text}</small></li>`;
  }).join("");
  return `<ul class="eu-map" aria-label="Räumlich vereinfachte Länderübersicht. Eine Kachel pro Land.">${tiles}</ul>`;
}

function berlinMap(open: boolean): string {
  return `<div class="berlin-region">
    <strong>DDR</strong>
    <div class="berlin-inset"><span>West-Berlin</span><span class="berlin-crossing ${open ? "open" : "closed"}" aria-hidden="true">${open ? "↔" : "╳"}</span><span>Ost-Berlin</span></div>
    <span class="small">Stadtumriss und Sektorengrenze schematisch · West-Berlin war kein Teil der DDR.</span>
  </div>`;
}

const maps: Record<string, { title: string; source: string; slices: MapSlice[] }> = {
  "berliner-mauer": {
    title: "Berlin vor und nach der Abriegelung", source: "mauer",
    slices: [
      { label: "Vor dem 13. August 1961", detail: "Die Sektorengrenze war zunächst durchlässig. Von West-Berlin aus konnten Menschen in die Bundesrepublik weiterreisen.", draw: () => berlinMap(true) },
      { label: "Ab dem 13. August 1961", detail: "Die DDR sperrte die Sektorengrenze und die Übergänge um West-Berlin. Familien und Arbeitswege wurden getrennt.", draw: () => berlinMap(false) },
    ],
  },
  "eu-osterweiterung": {
    title: "EU-Mitgliedschaft im Zeitvergleich", source: "eu-erweiterung",
    slices: [
      { label: "2003 · EU-15", detail: "Ausgangslage vor der Erweiterung. Die Kacheln zeigen ausgewählte Länder in ungefährer geografischer Lage.", draw: () => euMap(2003) },
      { label: "2004 · EU-25", detail: "Zehn Länder treten bei, darunter Polen, Tschechien und die drei baltischen Staaten.", draw: () => euMap(2004) },
      { label: "2007 · EU-27", detail: "Bulgarien und Rumänien treten der EU bei. Das Vereinigte Königreich war in allen drei gezeigten Jahren Mitglied.", draw: () => euMap(2007) },
    ],
  },
  "weltpolitik-uno": {
    title: "Kuwait und seine Nachbarschaft", source: "kuwait",
    slices: [
      { label: "Regionaler Überblick", detail: "Kuwait liegt am Persischen Golf. Die Landesgrenze zu Irak verläuft nördlich und westlich von Kuwait, Saudi-Arabien liegt südlich.", draw: () => `<div class="gulf-map" role="img" aria-label="Kartenskizze: Irak nördlich und westlich von Kuwait, Saudi-Arabien südlich, Persischer Golf östlich."><b class="iraq">Irak</b><b class="kuwait">Kuwait</b><b class="saudi">Saudi-Arabien</b><b class="gulf">Persischer Golf</b></div>` },
      { label: "UN-Abstimmung · 29. November 1990", detail: "12 Ja-Stimmen, 2 Nein-Stimmen, 1 Enthaltung. Die Sowjetunion stimmte zu. China enthielt sich.", draw: () => `<div class="vote-bar" role="img" aria-label="Von 15 Sitzen: 12 Ja, 2 Nein und 1 Enthaltung."><span>12 Ja</span><span>2 Nein</span><span>1 Enth.</span></div><a href="${esc(sourceUrl("golf"))}" target="_blank" rel="noopener">Resolution 678 und Abstimmung ↗</a>` },
    ],
  },
};

function posters(): string {
  return `<div class="poster-comparison">
    <figure class="history-visual"><figcaption><strong>CDU · Bundestagswahl 1957</strong></figcaption>
      <img src="${cduPoster}" width="635" height="900" alt="Ein farbiges Porträt Konrad Adenauers steht über dem Slogan Keine Experimente und dem Kürzel CDU.">
      <p class="small">Paul Aigner / CDU, Stiftung Haus der Geschichte, EB 1993/04/085. <a href="https://creativecommons.org/licenses/by-sa/3.0/de/" target="_blank" rel="noopener">CC BY-SA 3.0 DE</a> · verkleinert.</p>
      <a href="${esc(sourceUrl("cdu-plakat"))}" target="_blank" rel="noopener">Archivobjekt öffnen ↗</a>
    </figure>
    <figure class="history-visual"><figcaption><strong>SED · Deutschlandkampagne 1951</strong></figcaption>
      <div class="poster-sketch" role="img" aria-label="Befundskizze: Eine große Figur weist auf einen Tisch mit freien Plätzen.">
        <span class="sketch-person">Große Figur</span><span class="sketch-arrow" aria-hidden="true">→</span><span class="sketch-table">Konferenztisch<br>mit freien Plätzen</span>
      </div>
      <p class="small">Befundskizze zum SED-Plakat „Fordert gesamtdeutsche Beratung!“; Amt für Information, 1951.</p>
      <a href="${esc(sourceUrl("sed-plakat"))}" target="_blank" rel="noopener">Original im Archiv ansehen ↗</a>
    </figure>
  </div>`;
}

export const hasVisual = (id: string): boolean => id in maps || id in sequences || id === "politische-werbung";

export function renderVisual(id: string, selected = 0): string {
  if (id === "politische-werbung") return posters();
  const map = maps[id];
  if (map) {
    const slice = map.slices[selected] ?? map.slices[0];
    return `<figure class="history-visual"><figcaption><strong>${esc(map.title)}</strong></figcaption>
      <label class="map-select">Ansicht <select data-map="${id}">${map.slices.map((option, i) =>
        `<option value="${i}" ${option === slice ? "selected" : ""}>${esc(option.label)}</option>`,
      ).join("")}</select></label>
      <div class="map-content">${slice.draw()}</div>
      <p class="small" role="status">${esc(slice.detail)}</p>
      <a class="small" href="${esc(sourceUrl(map.source))}" target="_blank" rel="noopener">Archiv und Kartenbasis ↗</a>
    </figure>`;
  }
  const sequence = sequences[id];
  if (!sequence) return "";
  return `<figure class="history-visual"><figcaption><strong>${esc(sequence.title)}</strong></figcaption>
    <ol class="history-steps">${sequence.steps.map(([label, detail]) =>
      `<li><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    ).join("")}</ol>
  </figure>`;
}
