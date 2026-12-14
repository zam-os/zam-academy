import { label } from "./draw";

const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const precipitation = [75, 58, 51, 45, 37, 29, 20, 25, 50, 80, 85, 79];
const temperature = [4, 6, 9, 13, 17, 21, 24, 23, 19, 14, 9, 5];

export function climateDiagram(): string {
  const x = (month: number) => 70 + 37 * month;
  const y = (mm: number) => 210 - 1.8 * mm;
  const grid = [0, 20, 40, 60, 80, 100].map((mm) =>
    `<line x1="52" x2="495" y1="${y(mm)}" y2="${y(mm)}" stroke="var(--line)"/>${label(45,y(mm)+4,String(mm),"diagram-label","end")}${label(503,y(mm)+4,String(mm/2),"diagram-label","start")}`,
  ).join("");
  const bars = precipitation.map((mm, i) =>
    `<rect x="${x(i)-10}" y="${y(mm)}" width="20" height="${1.8*mm}" fill="#478ec1"/>${label(x(i),232,months[i],"diagram-label")}`,
  ).join("");
  const curve = temperature.map((degrees, i) => `${x(i)},${y(degrees*2)}`).join(" ");
  return `<figure class="lesson-figure"><svg class="figure-svg" viewBox="0 0 550 250" role="img" aria-label="Fiktive Station. Im Juli 24 Grad Celsius und 20 Millimeter. Im Januar 4 Grad Celsius und 75 Millimeter. Das meiste Wasser fällt im Herbst und Winter.">
    ${label(43,18,"mm","diagram-label","end")}${label(505,18,"°C","diagram-label","start")}${grid}${bars}
    <polyline points="${curve}" fill="none" stroke="#dc7131" stroke-width="4" stroke-linejoin="round"/>
  </svg><figcaption><strong>Übungsstation mit trockenen Sommern</strong> · Blaue Balken: Niederschlag. Orange Linie: Temperatur. Auf diesen Achsen entsprechen 2 mm einem Grad Celsius.</figcaption></figure>`;
}

export function soilProfile(): string {
  return `<figure class="lesson-figure"><svg class="figure-svg" viewBox="0 0 550 226" role="img" aria-label="Schema Parabraunerde: Humoser Ah-Horizont, tonverarmter Al-Horizont, tonangereicherter Bt-Horizont, darunter das Ausgangsmaterial im C-Horizont.">
    <rect x="18" y="12" width="185" height="38" fill="#624536"/>
    <rect x="18" y="50" width="185" height="42" fill="#aa805a"/>
    <rect x="18" y="92" width="185" height="79" fill="#a66042"/>
    <rect x="18" y="171" width="185" height="44" fill="#ceb785"/>
    <path d="M92 57v63m-8-10 8 10 8-10" fill="none" stroke="#fff4dd" stroke-width="4"/>
    ${label(222,35,"Ah · humoser Oberboden","diagram-label","start")}
    ${label(222,76,"Al · Ton verlagert sich nach unten","diagram-label","start")}
    ${label(222,127,"Bt · Ton reichert sich an","diagram-label","start")}
    ${label(222,198,"C · Ausgangsmaterial","diagram-label","start")}
  </svg><figcaption><strong>Vereinfachtes Profil einer Parabraunerde</strong> · Der Pfeil zeigt Tonverlagerung. Die tatsächliche Mächtigkeit der Horizonte hängt unter anderem von Ausgangsmaterial und Standort ab.</figcaption></figure>`;
}

export function weatherMap(): string {
  return `<figure class="lesson-figure"><svg class="figure-svg" viewBox="0 0 550 250" role="img" aria-label="Fiktive Wetterkarte der Britischen Inseln: tiefster Druck westlich der Inseln. Eng benachbarte Isobaren im Westen, Warmfront nach Osten, nach Südwesten ausgreifende Kaltfront.">
    <rect width="550" height="250" rx="8" fill="var(--f-sea)"/>
    <path d="M296 101l20-13 14 9-5 24-19 10-19-9zm56-39 24-11 11 15-12 17 20 24 1 32-27 4-23-15 17-11-2-26-12-10zM435 162l45-17 70-16v121H403l3-32 31-17z" fill="var(--f-land)" stroke="var(--f-line)" stroke-width="1.5"/>
    <g fill="none" stroke="var(--f-line)" stroke-width="1.4">
      <ellipse cx="149" cy="93" rx="49" ry="28"/>
      <ellipse cx="149" cy="93" rx="73" ry="47"/>
      <ellipse cx="149" cy="93" rx="108" ry="70"/>
      <path d="M20 3C109 -5 241 -15 278 57Q322 154 240 193Q134 219 9 166"/>
    </g>
    <path d="M185 93Q232 93 266 111T378 138" fill="none" stroke="#d33651" stroke-width="4"/>
    <path d="M221 101q11-20 23 5m27 7q13-19 25 7m31 8q12-20 24 6" fill="#d33651"/>
    <path d="M192 98Q171 131 166 159T98 221" fill="none" stroke="#2687ce" stroke-width="4"/>
    <path d="M179 117l-25 7 15 13zm-16 36-26 8 20 13zm-27 37-27 1 16 17z" fill="#2687ce"/>
    ${label(149,103,"T","diagram-label")}
    ${label(102,66,"996 hPa","diagram-label","start")}
    ${label(92,45,"1.000 hPa","diagram-label","start")}
    ${label(91,21,"1.004 hPa","diagram-label","start")}
    ${label(304,37,"Britische Inseln","diagram-label","start")}
    ${label(491,197,"H","diagram-label")}
  </svg><figcaption><strong>Schematische Wetterlage am Atlantik</strong> · T: Tief. H: Hoch. Die Isobaren verbinden Orte gleichen Luftdrucks. Halbkreise markieren die Warmfront, Dreiecke die Kaltfront.</figcaption></figure>`;
}

export function circulationProfile(): string {
  const cells = [
    { x: 32, w: 138, name: "Hadley-Zelle", direction: 1 },
    { x: 182, w: 138, name: "Ferrel-Zelle", direction: -1 },
    { x: 332, w: 138, name: "Polarzelle", direction: 1 },
  ];
  return `<figure class="lesson-figure"><svg class="figure-svg" viewBox="0 0 502 166" role="img" aria-label="Idealisiertes Drei-Zellen-Modell: Aufstieg am Äquator und in den subpolaren Breiten, Absinken in den Subtropen und am Pol.">
    <path d="M20 122H482" stroke="var(--line)" stroke-width="2"/>
    ${cells.map(({ x, w, name, direction }) => {
      const centre = x+w/2;
      return `<path d="M${x} 104V66Q${x+w/2} 7 ${x+w} 66V104Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
      <path d="M${centre-direction*14} 43H${centre+direction*14}m${-direction*7} -6 ${direction*7} 6 ${-direction*7} 6" fill="none" stroke="var(--accent)" stroke-width="2"/>
      ${label(centre,84,name,"diagram-label")}`;
    }).join("")}
    ${label(32,147,"Äquator","diagram-label")}
    ${label(176,147,"30°","diagram-label")}
    ${label(326,147,"60°","diagram-label")}
    ${label(470,147,"Pol","diagram-label")}
  </svg><figcaption><strong>Drei-Zellen-Modell einer Halbkugel</strong> · Am Äquator und um 60° steigt Luft im Mittel auf. Um 30° und am Pol sinkt sie. Die Zellen liegen in Wirklichkeit nicht fest bei diesen Breiten.</figcaption></figure>`;
}
