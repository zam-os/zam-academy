import type { Lesson } from "../model/types";
import { esc } from "../workshop";
import { geographicMap, LESSON_MAPS } from "./maps";
import { climateDiagram, soilProfile, weatherMap } from "./profiles";

export function renderFigure(lesson: Lesson): string {
  const map = LESSON_MAPS[lesson.id];
  const location = map
    ? `<figure class="lesson-figure">${geographicMap(map.title, map.extent, map.sites)}<figcaption><strong>${esc(map.title)}</strong> · ${esc(map.caption)}</figcaption></figure>`
    : "";
  const detail = lesson.id === "karten" ? observation()
    : lesson.id === "klimadiagramm" ? climateDiagram()
    : lesson.id === "feldarbeit" ? weatherMap() + soilProfile()
    : lesson.id === "uebergang" ? transition()
    : lesson.id === "stadtmodell" ? patterns()
    : "";
  return `${location}${detail}<figure class="lesson-figure"><ol class="concept-diagram" aria-label="Zusammenhang">${lesson.diagram.map((part) => `<li>${esc(part)}</li>`).join("")}</ol></figure>`;
}

function observation(): string {
  return `<figure class="lesson-figure"><svg class="figure-svg" viewBox="0 0 480 175" role="img" aria-label="Zwei schematische Falschfarbenbilder. Bei gleichem Flusslauf erscheint im Sommer mehr rote Vegetation als im Winter.">
    ${["Januar","Juli"].map((month,i)=>`<g transform="translate(${i*242} 0)">
      <rect width="238" height="140" rx="8" fill="#6ba6a2"/>
      <path d="M0 94L91 61L102 139H0ZM135 0H238V50L162 71Z" fill="${i?"#b63345":"#987f71"}"/>
      <path d="M2 32L238 99M180 0L147 140" stroke="#ded7b5" stroke-width="5"/>
      <path d="M70 0Q176 48 123 90T96 140" fill="none" stroke="#133b63" stroke-width="15"/>
      ${Array.from({length:i?12:4},(_,j)=>`<circle cx="${22+j%4*19}" cy="${20+Math.floor(j/4)*21}" r="9" fill="#d53557"/>`).join("")}
      <text x="119" y="163" text-anchor="middle" fill="var(--ink)">${month}</text></g>`).join("")}
  </svg><figcaption>Schematische Falschfarbenbilder · Rot zeigt aktive Vegetation, Dunkelblau Wasser, helle Linien Wege. Welche Änderung könnte allein an der Jahreszeit liegen?</figcaption></figure>`;
}

function transition(): string {
  return `<figure class="lesson-figure"><svg class="figure-svg" viewBox="0 0 500 226" role="img" aria-label="Zuerst fällt die Sterberate, später die Geburtenrate. Die Fläche dazwischen zeigt die zeitweise große Differenz.">
    <g fill="var(--accent-soft)"><path d="M30 52H215C320 52 280 169 406 169H470V181H224C111 181 155 66 64 66H30Z"/></g>
    <path d="M30 52H215C320 52 280 169 406 169H470" stroke="#df7636" stroke-width="4" fill="none"/>
    <path d="M30 66H64C155 66 111 181 224 181H470" stroke="#2896bc" stroke-dasharray="8 4" stroke-width="4" fill="none"/>
    <g fill="var(--ink)" font-size="15"><text x="30" y="32">Geburtenrate</text><text x="30" y="101">Sterberate</text>
    <text x="158" y="131">Zuwachs</text><text x="370" y="212">Zeit →</text></g>
  </svg><figcaption>Demographischer Übergang · Schematische Jahresraten je 1 000 Personen. Lies den senkrechten Abstand der Kurven als natürliche Wachstumsrate.</figcaption></figure>`;
}

function patterns(): string {
  return `<figure class="lesson-figure"><svg class="figure-svg" viewBox="0 0 510 192" role="img" aria-label="Ein Zentrum mit konzentrischen Ringen, ein Verkehrskorridor mit Sektoren und ein Stadtgebiet mit drei Kernen im Vergleich.">
    ${["Ringe","Sektoren","Mehrere Kerne"].map((name,i)=>`<g transform="translate(${85+170*i} 78)">
      <circle r="71" fill="var(--accent-soft)" stroke="var(--accent)"/>
      ${i===0?'<circle r="47" fill="#45ad9d"/><circle r="29" fill="#eaa646"/>':i===1?'<path d="M0 0L-67 -23A71 71 0 0 1 -40 -58Z" fill="#45ad9d"/><path d="M0 0L69 -15A71 71 0 0 1 66 26Z" fill="#eaa646"/>':'<circle cx="-32" cy="-31" r="19" fill="#45ad9d"/><circle cx="34" cy="24" r="24" fill="#eaa646"/>'}
      <circle r="13" fill="#be4565"/><text y="100" fill="var(--ink)" text-anchor="middle">${name}</text></g>`).join("")}
  </svg><figcaption>Idealtypen im Grundriss · Rot markiert die Innenstadt. Weitere Farben zeigen schematisch unterschiedliche Nutzungsräume. Welches Muster passt zu einem zweiten Bürozentrum am Flughafen?</figcaption></figure>`;
}
