import type { ExplorerPart } from "./draw";
import { expGroup, label, P, panel, svg } from "./draw";

const escNumber = (value: number) => Math.round(value * 10) / 10;

const cell = (
  x: number,
  y: number,
  radius: number,
  fill: string,
  cls = "scene-cell",
) =>
  `<g class="${cls}" transform="translate(${x} ${y})">
    <circle r="${radius}" fill="${fill}" fill-opacity=".24" stroke="${fill}" stroke-width="2.4"/>
    <circle cx="${-radius * 0.18}" cy="${-radius * 0.12}" r="${radius * 0.32}" fill="${fill}" fill-opacity=".65"/>
    <circle cx="${radius * 0.32}" cy="${radius * 0.18}" r="${radius * 0.09}" fill="${P.ink}" fill-opacity=".38"/>
  </g>`;

const bacterium = (x: number, y: number, color: string, cls = "") =>
  `<g transform="translate(${x} ${y}) rotate(-18)"><g class="${cls}">
    <rect x="-24" y="-10" width="48" height="20" rx="10" fill="${color}" fill-opacity=".28" stroke="${color}" stroke-width="2"/>
    <path d="M-14-2c8-7 18 7 27-2" stroke="${color}" stroke-width="2.2" fill="none"/>
    <line x1="-31" y1="0" x2="-24" y2="0" stroke="${color}" stroke-width="1.8"/>
    <line x1="24" y1="0" x2="32" y2="0" stroke="${color}" stroke-width="1.8"/>
  </g></g>`;

const virus = (x: number, y: number, color: string, cls = "") =>
  `<g transform="translate(${x} ${y})"><g class="${cls}">
    <circle r="17" fill="${color}" fill-opacity=".28" stroke="${color}" stroke-width="2.2"/>
    <circle r="5" fill="${color}" fill-opacity=".72"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      const x1 = Math.cos(a) * 17;
      const y1 = Math.sin(a) * 17;
      const x2 = Math.cos(a) * 27;
      const y2 = Math.sin(a) * 27;
      return `<line x1="${escNumber(x1)}" y1="${escNumber(y1)}" x2="${escNumber(x2)}" y2="${escNumber(y2)}" stroke="${color}" stroke-width="2"/><circle cx="${escNumber(x2)}" cy="${escNumber(y2)}" r="3" fill="${color}"/>`;
    }).join("")}
  </g></g>`;

const person = (x: number, y: number, color: string = P.blue, cls = "") =>
  `<g transform="translate(${x} ${y})"><g class="${cls}" stroke="${color}" stroke-width="4.5" fill="none" stroke-linecap="round">
    <circle cy="-56" r="17" fill="${color}" fill-opacity=".15"/>
    <path d="M0-36v52M0-17l-34 27M0-17l34 27M0 16L-27 62M0 16l27 46"/>
  </g></g>`;

const antibody = (x: number, y: number, color: string = P.blue, cls = "") =>
  `<g transform="translate(${x} ${y})"><g class="${cls}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round">
    <path d="M0 14V0M0 0l-13-14M0 0l13-14M-13-14l-8-9M13-14l8-9"/>
  </g></g>`;

const flow = (x1: number, y1: number, x2: number, y2: number, color: string, cls = "scene-flow") =>
  `<g class="${cls}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round">
    <path d="M${x1} ${y1} C${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}"/>
    <circle cx="${x2}" cy="${y2}" r="5" fill="${color}" stroke="none"/>
  </g>`;

const hotSpot = (index: number, active: number, x: number, labelText: string) =>
  expGroup(
    index,
    active,
    labelText,
    `<g class="scene-hotspot ${active === index ? "is-active" : ""}">
      <circle class="scene-hotspot-halo" cx="${x}" cy="312" r="23"/>
      <circle class="scene-hotspot-dot" cx="${x}" cy="312" r="15" fill="${active === index ? "var(--accent)" : "var(--surface)"}" stroke="${active === index ? "var(--accent)" : P.line}" stroke-width="2"/>
      ${label(x, 317, String(index + 1), "lbl tiny strong", "middle")}
      ${label(x, 348, labelText, "lbl tiny strong", "middle")}
    </g>`,
  );

const labelBand = (x: number, y: number, width: number, text: string, color: string) =>
  `<rect x="${x}" y="${y}" width="${width}" height="24" rx="12" fill="${color}" fill-opacity=".15" stroke="${color}" stroke-width="1.5"/>
   ${label(x + width / 2, y + 16, text, "lbl tiny strong")}`;

const experiment = () =>
  `<path d="M155 48v82l-39 83q-8 22 17 27h124q25-5 17-27l-39-83V48" fill="var(--f-sky)" fill-opacity=".65" stroke="${P.blue}" stroke-width="3"/>
   <path class="scene-liquid" d="M132 178q63-22 126 0l17 35H115Z" fill="${P.teal}" fill-opacity=".42"/>
   <circle class="scene-bubble scene-delay-1" cx="168" cy="196" r="7" fill="${P.teal}" fill-opacity=".55"/>
   <circle class="scene-bubble scene-delay-2" cx="219" cy="209" r="5" fill="${P.teal}" fill-opacity=".7"/>
   <path d="M145 48h120" stroke="${P.ink}" stroke-width="3"/>
   ${flow(270, 94, 390, 94, P.amber)}
   <g transform="translate(420 72)">
     <line x1="0" y1="0" x2="170" y2="0" class="guide"/>
     <line x1="0" y1="76" x2="170" y2="76" class="guide"/>
     <path d="M10 78 L52 59 L94 46 L136 25" fill="none" stroke="${P.green}" stroke-width="5"/>
     ${[["10",78],["52",59],["94",46],["136",25]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="${P.green}"/>`).join("")}
   </g>
   ${labelBand(92, 255, 180, "Kontrollierter Versuch", P.blue)}
   ${labelBand(386, 255, 180, "Messbare Antwort", P.green)}`;

const dataScene = () =>
  `<g transform="translate(88 54)">
    <rect width="235" height="170" rx="15" class="panel-bg"/>
    ${[0,1,2,3].map((row)=>`<line x1="28" y1="${44+row*34}" x2="207" y2="${44+row*34}" class="guide"/><circle cx="30" cy="${44+row*34}" r="4" fill="${row===2?P.red:P.blue}"/><rect x="48" y="${36+row*34}" width="${32+row*31}" height="12" rx="6" fill="${row===2?P.red:P.blue}" fill-opacity=".45"/>`).join("")}
  </g>
  <g transform="translate(388 50)">
    <line x1="0" y1="165" x2="235" y2="165" class="axes"/>
    <line x1="0" y1="10" x2="0" y2="165" class="axes"/>
    <path class="scene-curve" d="M8 142C56 138 70 92 104 84S176 47 220 26" fill="none" stroke="${P.green}" stroke-width="5"/>
    <path d="M8 118C76 124 118 98 220 94" fill="none" stroke="${P.amber}" stroke-width="3" stroke-dasharray="7 5"/>
  </g>
  ${flow(290, 142, 372, 142, P.amber)}
  ${labelBand(116, 245, 180, "Rohdaten", P.blue)}
  ${labelBand(416, 245, 180, "Muster & Streuung", P.green)}`;

const modelScene = () =>
  `<g transform="translate(126 75)">
    <path d="M0 38Q75-28 150 38Q75 112 0 38Z" fill="${P.blue}" fill-opacity=".2" stroke="${P.blue}" stroke-width="3"/>
    <path d="M34 38Q75 10 116 38Q75 70 34 38Z" fill="var(--f-panel)" stroke="${P.ink}" stroke-width="2"/>
    <circle class="scene-substrate scene-delay-1" cx="166" cy="37" r="13" fill="${P.amber}" stroke="${P.ink}" stroke-width="2"/>
    ${flow(150, 38, 220, 38, P.amber)}
  </g>
  <g transform="translate(414 56)">
    <rect width="190" height="172" rx="18" class="panel-bg"/>
    ${[0,1,2].map((row)=>`<path d="M25 ${44+row*40}c40-34 74 35 140 0" fill="none" stroke="${[P.blue,P.green,P.red][row]}" stroke-width="4" stroke-dasharray="${row===2?"8 5":"0"}"/>`).join("")}
  </g>
  ${labelBand(90, 255, 220, "Modellvorhersage", P.blue)}
  ${labelBand(397, 255, 220, "Grenzen & Alternative", P.red)}`;

const sourceScene = () =>
  `<g transform="translate(108 55)">
    <rect x="0" y="0" width="176" height="206" rx="12" class="panel-bg" stroke-width="2"/>
    <path d="M0 28h176" stroke="${P.blue}" stroke-width="3"/>
    <circle cx="24" cy="14" r="4" fill="${P.red}"/><circle cx="38" cy="14" r="4" fill="${P.amber}"/>
    ${[0,1,2,3,4].map((row)=>`<line x1="24" y1="${55+row*24}" x2="${152-row*9}" y2="${55+row*24}" class="guide" stroke-width="7"/>`).join("")}
  </g>
  <g transform="translate(404 77)">
    <circle r="66" fill="var(--f-sky)" stroke="${P.teal}" stroke-width="4"/>
    <path d="M48 48l72 72" stroke="${P.teal}" stroke-width="15" stroke-linecap="round"/>
    <path d="M-42 2l22 22 47-54" fill="none" stroke="${P.green}" stroke-width="7" stroke-linecap="round"/>
  </g>
  ${flow(285, 155, 334, 130, P.teal)}
  ${labelBand(95, 270, 200, "Quelle & Datum", P.blue)}
  ${labelBand(382, 270, 200, "Beleg prüfen", P.green)}`;

const decisionScene = () =>
  `<g transform="translate(330 62)">
    <path d="M0 0v145M-115 0h230M-94 0l-20 55h84L-50 0M94 0l-42 55h84L114 0" fill="none" stroke="${P.ink}" stroke-width="4"/>
    <path d="M-114 55h84M52 55h84" stroke="${P.amber}" stroke-width="5"/>
    <circle cy="0" r="12" fill="${P.amber}"/>
    <path class="scene-balance" d="M-115 0h230" stroke="${P.amber}" stroke-width="5"/>
    <path d="M-40 146h80" stroke="${P.ink}" stroke-width="6"/>
  </g>
  ${person(138, 196, P.blue)}
  ${person(548, 196, P.green)}
  ${flow(174, 160, 255, 160, P.blue)}
  ${flow(470, 160, 510, 160, P.green)}
  ${labelBand(75, 268, 190, "individuelle Folgen", P.blue)}
  ${labelBand(404, 268, 190, "gesellschaftliche Folgen", P.green)}`;

const microbiome = () =>
  `${person(350, 220, P.ink, "scene-person")}
   <ellipse cx="350" cy="171" rx="39" ry="68" fill="${P.red}" fill-opacity=".12" stroke="${P.red}" stroke-width="2.5"/>
   ${bacterium(336,130,P.green,"scene-microbe scene-delay-1")}
   ${bacterium(367,163,P.blue,"scene-microbe scene-delay-2")}
   ${virus(326,205,P.red,"scene-microbe scene-delay-3")}
   <path class="scene-flow" d="M350 210c58 0 61 35 21 34" stroke="${P.green}" stroke-width="4" fill="none"/>
   ${labelBand(86,255,180,"Haut & Schleimhaut",P.blue)}
   ${labelBand(434,255,180,"Darmgemeinschaft",P.green)}`;

const infection = () =>
  `<g transform="translate(180 150)">
    <circle r="92" fill="${P.sand}" fill-opacity=".16" stroke="${P.amber}" stroke-width="3"/>
    ${bacterium(-32,-18,P.green)}
    ${bacterium(35,18,P.green,"scene-pulse scene-delay-1")}
    ${bacterium(5,53,P.green,"scene-pulse scene-delay-2")}
   </g>
   <g transform="translate(520 150)">
    ${cell(0,0,76,P.blue)}
    ${virus(-10,-25,P.red,"scene-microbe scene-delay-1")}
    ${virus(35,22,P.red,"scene-microbe scene-delay-2")}
    <path class="scene-flow" d="M-15-20c15-24 42-11 42 15s-28 45-44 20" fill="none" stroke="${P.red}" stroke-width="4"/>
   </g>
   ${flow(290,148,398,148,P.red)}
   ${labelBand(90,255,190,"Bakterienzellteilung",P.green)}
   ${labelBand(430,255,190,"Virus im Wirtszyklus",P.red)}`;

const immune = () =>
  `<path d="M110 58h500v185H110Z" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>
   <path d="M110 115c70-36 120 35 185 0s120 32 185 0 88 8 130-4" fill="none" stroke="${P.green}" stroke-width="18" stroke-linecap="round" opacity=".22"/>
   ${cell(220,160,50,P.blue)}
   ${cell(450,160,50,P.purple)}
   ${virus(330,144,P.red,"scene-microbe")}
   ${antibody(288,104,P.blue,"scene-pulse")}
   ${antibody(372,208,P.green,"scene-pulse scene-delay-2")}
   ${flow(235,160,305,146,P.blue)}
   ${flow(353,151,422,158,P.red)}
   ${labelBand(90,260,210,"Unspezifische Barriere",P.green)}
   ${labelBand(386,260,210,"Spezifische Erkennung",P.blue)}`;

const immunization = () =>
  `<g transform="translate(96 64)">
    <path d="M55 0v142M25 18h60M15 122h80" stroke="${P.blue}" stroke-width="7" stroke-linecap="round"/>
    <path d="M55 12l22-18 26 17v43L55 86 9 54V11L35-6Z" fill="${P.blue}" fill-opacity=".2" stroke="${P.blue}" stroke-width="3"/>
    ${antibody(55,42,P.blue,"scene-pulse")}
   </g>
   <g transform="translate(270 75)">
    <line x1="0" y1="140" x2="310" y2="140" class="axes"/>
    <line x1="0" y1="0" x2="0" y2="140" class="axes"/>
    <path class="scene-curve" d="M0 130C45 128 65 105 104 98S155 35 205 30 260 40 310 42" fill="none" stroke="${P.green}" stroke-width="5"/>
    <path d="M0 125C52 125 75 115 125 108S214 68 310 76" fill="none" stroke="${P.blue}" stroke-width="3" stroke-dasharray="8 5"/>
   </g>
   ${labelBand(62,255,190,"Antigene aktivieren",P.blue)}
   ${labelBand(320,255,210,"Gedächtnis über Zeit",P.green)}`;

const antibiotics = () =>
  `<circle cx="342" cy="150" r="124" fill="${P.sand}" fill-opacity=".12" stroke="${P.amber}" stroke-width="3"/>
   ${Array.from({length:8},(_,i)=>bacterium(240+(i%4)*54,90+Math.floor(i/4)*75,i%3===0?P.red:P.green,i%3===0?"scene-pulse":"")).join("")}
   <path class="scene-antibiotic" d="M116 150h108" stroke="${P.blue}" stroke-width="12" stroke-linecap="round"/>
   <path d="M224 126l27 24-27 24" fill="none" stroke="${P.blue}" stroke-width="8"/>
   ${labelBand(90,270,190,"Selektionsdruck",P.blue)}
   ${labelBand(410,270,190,"resistente Varianten",P.red)}`;

const openSystem = () =>
  `${person(350,207,P.blue,"scene-person")}
   <path class="scene-flow" d="M110 115C195 68 250 76 306 126" fill="none" stroke="${P.green}" stroke-width="5"/>
   <path class="scene-flow scene-delay-2" d="M398 132C470 80 555 95 610 146" fill="none" stroke="${P.red}" stroke-width="5"/>
   <circle class="scene-particle scene-delay-1" cx="140" cy="105" r="8" fill="${P.green}"/>
   <circle class="scene-particle scene-delay-2" cx="560" cy="112" r="8" fill="${P.red}"/>
   ${labelBand(85,258,190,"Stoff- & Energieaufnahme",P.green)}
   ${labelBand(428,258,190,"Wärme & Abgabe",P.red)}`;

const molecules = () =>
  `<g transform="translate(80 120)">
    ${[0,1,2,3].map(i=>`<path d="M${i*42} 0l28-18 28 18-28 18Z" fill="${P.amber}" fill-opacity=".3" stroke="${P.amber}" stroke-width="2"/>`).join("")}
    <text class="lbl small strong" x="74" y="70">Kohlenhydrat</text>
   </g>
   <g transform="translate(318 135)">
    <path d="M0 0c35-56 94-52 126 0S98 72 62 52 0 20 0 0Z" fill="${P.purple}" fill-opacity=".22" stroke="${P.purple}" stroke-width="3"/>
    <path d="M26 3c26-20 50 20 76 0" fill="none" stroke="${P.purple}" stroke-width="4"/>
    <text class="lbl small strong" x="30" y="88">Fett</text>
   </g>
   <g transform="translate(535 105)">
    <path class="scene-coil" d="M0 35c18-40 36 44 54 0s36 44 54 0 36 44 54 0" fill="none" stroke="${P.blue}" stroke-width="7"/>
    <circle cx="4" cy="35" r="8" fill="${P.blue}"/><circle cx="58" cy="35" r="8" fill="${P.teal}"/><circle cx="112" cy="35" r="8" fill="${P.green}"/>
    <text class="lbl small strong" x="36" y="106">Protein</text>
   </g>`;

const nutrition = () =>
  `<g transform="translate(124 166)">
    ${person(0,0,P.blue)}
    <circle cx="-28" cy="-95" r="18" fill="${P.amber}" fill-opacity=".18" stroke="${P.amber}" stroke-width="3"/>
    <path d="M-28-110v15l11 6" fill="none" stroke="${P.amber}" stroke-width="3"/>
   </g>
   <g transform="translate(290 150)">
    <circle r="76" fill="var(--surface)" stroke="${P.ink}" stroke-width="4"/>
    <path d="M0 0V-72A72 72 0 0 1 66 24Z" fill="${P.amber}" fill-opacity=".72"/>
    <path d="M0 0l66 24A72 72 0 0 1-36 62Z" fill="${P.blue}" fill-opacity=".65"/>
    <path d="M0 0l-36 62A72 72 0 0 1 0-72Z" fill="${P.green}" fill-opacity=".62"/>
   </g>
   <g transform="translate(456 142)">
    <path d="M0-52C-34-14-34 13 0 34 34 13 34-14 0-52Z" fill="${P.purple}" fill-opacity=".3" stroke="${P.purple}" stroke-width="3"/>
    <circle cx="0" cy="2" r="11" fill="${P.purple}" fill-opacity=".7"/>
    <path d="M-56 40h112" stroke="${P.line}" stroke-width="2"/>
    <circle cx="-34" cy="58" r="10" fill="${P.amber}"/>
    <circle cx="0" cy="58" r="10" fill="${P.green}"/>
    <circle cx="34" cy="58" r="10" fill="${P.blue}"/>
   </g>
   <g transform="translate(622 148)">
    <path d="M-52-35h104v88h-104Z" fill="${P.sand}" fill-opacity=".45" stroke="${P.earth}" stroke-width="3"/>
    <path d="M-34-20c18-28 52-28 68 0-10 31-58 31-68 0Z" fill="${P.green}" fill-opacity=".38" stroke="${P.green}" stroke-width="2.5"/>
    <path d="M26-42v-35h26v35" fill="none" stroke="${P.blue}" stroke-width="5"/>
    <path d="M24-77h30" stroke="${P.blue}" stroke-width="5"/>
   </g>
   ${labelBand(54,248,140,"Bedarf & Alltag",P.blue)}
   ${labelBand(220,248,140,"Makronährstoffe",P.amber)}
   ${labelBand(386,248,140,"Mikronährstoffe",P.purple)}
   ${labelBand(552,248,140,"Praxis & Wasser",P.green)}`;

const enzymeScene = () =>
  `<g transform="translate(55 70)">
    <path d="M0 65C38 0 125 0 154 65C128 155 30 158 0 65Z" fill="${P.blue}" fill-opacity=".22" stroke="${P.blue}" stroke-width="4"/>
    <path d="M154 65l-44-27 2 59Z" fill="var(--f-panel)" stroke="${P.blue}" stroke-width="3"/>
    <path class="scene-substrate" d="M208 42l-43 23 43 23 33-23Z" fill="${P.amber}" fill-opacity=".75" stroke="${P.ink}" stroke-width="2"/>
    ${flow(240,65,158,65,P.amber)}
  </g>
  <g transform="translate(260 62)">
    <path d="M0 135h130" class="axes"/>
    <path d="M0 112C34 70 68 50 130 58" fill="none" stroke="${P.green}" stroke-width="5"/>
    <path d="M0 28c65 0 66 72 130 72" fill="none" stroke="${P.amber}" stroke-width="3" stroke-dasharray="8 5"/>
    <path d="M56 58l24 20 22-38" fill="none" stroke="${P.blue}" stroke-width="4"/>
  </g>
  <g transform="translate(420 72)">
    <path d="M0 140h150" class="axes"/>
    <path d="M0 128C20 119 34 91 55 67S105 33 150 28" fill="none" stroke="${P.blue}" stroke-width="5"/>
    <path d="M0 28h150" class="guide"/>
  </g>
  <g transform="translate(596 66)">
    <path d="M0 150h154" class="axes"/>
    <path d="M0 136C28 126 38 82 68 48 88 22 112 33 122 68c8 30 12 54 32 75" class="scene-curve" fill="none" stroke="${P.red}" stroke-width="5"/>
    <line x1="92" y1="20" x2="92" y2="150" class="guide"/>
  </g>
  ${labelBand(45,252,160,"Passung",P.blue)}
  ${labelBand(238,252,160,"Aktivierungsenergie",P.amber)}
  ${labelBand(407,252,160,"Sättigung",P.blue)}
  ${labelBand(574,252,160,"Temperaturoptimum",P.red)}`;

const digestion = () =>
  `<path d="M110 56c45 0 55 24 45 54-10 31-9 55 40 55h290c39 0 57-25 43-50-11-19-3-42 35-42" fill="none" stroke="${P.red}" stroke-width="18" stroke-linecap="round"/>
   <path class="scene-flow" d="M126 82c42 1 33 54 67 54h225c52 0 58-35 105-35" fill="none" stroke="${P.amber}" stroke-width="7" stroke-dasharray="11 9"/>
   <circle cx="118" cy="56" r="22" fill="${P.amber}" fill-opacity=".35" stroke="${P.amber}" stroke-width="2"/>
   <path d="M225 126c8 35 42 53 75 34s45-50 76-31 50 57 92 28" fill="none" stroke="${P.blue}" stroke-width="14"/>
   ${[140,210,286,360,440,510].map((x,i)=>`<circle class="scene-particle scene-delay-${(i%3)+1}" cx="${x}" cy="${i%2?145:90}" r="${5+i%3}" fill="${i%2?P.blue:P.amber}"/>`).join("")}
   ${labelBand(75,238,175,"Mund & Magen",P.red)}
   ${labelBand(266,238,175,"Dünndarm-Enzyme",P.blue)}
   ${labelBand(456,238,175,"Kleine Teilchen",P.green)}`;

const absorption = () =>
  `<path d="M80 232h560" stroke="${P.red}" stroke-width="3"/>
   ${Array.from({length:9},(_,i)=>`<path d="M${100+i*65} 232V${105-(i%2)*18}q0-35 28-45 28 10 28 45v127" fill="${P.green}" fill-opacity=".16" stroke="${P.green}" stroke-width="3"/>`).join("")}
   <path d="M105 222c72-15 105 16 170 4s96-19 164 2 92 3 166-8" fill="none" stroke="${P.blue}" stroke-width="8"/>
   ${[0,1,2,3,4,5].map((i)=>`<circle class="scene-particle scene-delay-${i%3+1}" cx="${120+i*93}" cy="${74+(i%2)*28}" r="7" fill="${i%2?P.amber:P.blue}"/>`).join("")}
   ${labelBand(86,260,195,"große Oberfläche",P.green)}
   ${labelBand(414,260,195,"Kapillaren & Abtransport",P.blue)}`;

const gasExchange = () =>
  `<g transform="translate(164 150)">
    ${[[-54,-20],[-18,-47],[22,-40],[60,-4],[38,38],[-12,48],[-55,29]].map(([x,y],i)=>`<circle class="scene-breathe scene-delay-${i%3+1}" cx="${x}" cy="${y}" r="${28+(i%3)*5}" fill="${P.blue}" fill-opacity=".2" stroke="${P.blue}" stroke-width="2.5"/>`).join("")}
   </g>
   <path d="M292 92C370 40 460 70 522 150S450 265 380 220" fill="none" stroke="${P.red}" stroke-width="22" opacity=".28"/>
   <path d="M292 92C370 40 460 70 522 150S450 265 380 220" fill="none" stroke="${P.red}" stroke-width="4"/>
   ${[0,1,2,3].map((i)=>`<circle class="scene-gas scene-delay-${i+1}" cx="${258+i*36}" cy="${110+i%2*58}" r="7" fill="${P.blue}"/>`).join("")}
   ${[0,1,2].map((i)=>`<circle class="scene-gas reverse scene-delay-${i+1}" cx="${380+i*42}" cy="${160-(i%2)*54}" r="7" fill="${P.red}"/>`).join("")}
   ${labelBand(80,260,195,"Lungenoberfläche",P.blue)}
   ${labelBand(422,260,195,"Blut & Konzentrationsgefälle",P.red)}`;

const circulation = () =>
  `<g transform="translate(124 142)">
    ${person(0,24,P.blue)}
    <path d="M-62-6C-34-66 30-60 54-3" fill="none" stroke="${P.blue}" stroke-width="9" class="scene-flow"/>
    <path d="M54-3L76-2 59-18" fill="none" stroke="${P.blue}" stroke-width="5"/>
   </g>
   <g transform="translate(290 142)">
    <path d="M-64 0C-40-70 38-68 64-6" fill="none" stroke="${P.red}" stroke-width="10" class="scene-flow scene-delay-2"/>
    <path d="M-76 4L-54 10-65 26" fill="none" stroke="${P.red}" stroke-width="5"/>
    ${person(0,28,P.red)}
   </g>
   <g transform="translate(456 142)">
    <path class="scene-heart" d="M0 40C-72-14-49-84 0-45 49-84 72-14 0 40Z" fill="${P.red}" fill-opacity=".45" stroke="${P.red}" stroke-width="4"/>
    <path d="M-35-20L0-2 35-20M-35 7L0-2 35 7" fill="none" stroke="var(--surface)" stroke-width="5"/>
   </g>
   <g transform="translate(622 142)">
    <circle cx="-34" cy="-34" r="34" fill="${P.amber}" fill-opacity=".25" stroke="${P.amber}" stroke-width="3"/>
    <circle cx="38" cy="16" r="31" fill="${P.green}" fill-opacity=".24" stroke="${P.green}" stroke-width="3"/>
    <circle cx="-32" cy="44" r="30" fill="${P.blue}" fill-opacity=".24" stroke="${P.blue}" stroke-width="3"/>
    <path class="scene-flow" d="M-26-22C18-18 28-4 22 20M-14 48C18 42 48 30 54 16" fill="none" stroke="${P.red}" stroke-width="5"/>
   </g>
   ${labelBand(54,248,140,"zur Lunge",P.blue)}
   ${labelBand(220,248,140,"in den Körper",P.red)}
   ${labelBand(386,248,140,"Klappen & Druck",P.red)}
   ${labelBand(552,248,140,"Organe & Stoffe",P.green)}`;

const prevention = () =>
  `<g transform="translate(236 132)">
    <path d="M0 90C-76 45-60-45 0 8 60-45 76 45 0 90Z" fill="${P.red}" fill-opacity=".42" stroke="${P.red}" stroke-width="4"/>
    <path d="M0 7v83" stroke="var(--surface)" stroke-width="3"/>
   </g>
   <g transform="translate(470 145)">
    <path d="M-16-72C-95-106-115-26-80 48L-30 88V-20L16-4V-74Z" fill="${P.blue}" fill-opacity=".26" stroke="${P.blue}" stroke-width="4"/>
    <path d="M16-72C95-106 115-26 80 48L30 88V-20L-16-4V-74Z" fill="${P.blue}" fill-opacity=".26" stroke="${P.blue}" stroke-width="4"/>
   </g>
   <path class="scene-shield" d="M350 48l78 30v74c0 60-31 94-78 118-47-24-78-58-78-118V78Z" fill="${P.green}" fill-opacity=".14" stroke="${P.green}" stroke-width="4"/>
   <path d="M350 89l11 29 31 1-24 20 8 30-26-17-26 17 8-30-24-20 31-1Z" fill="${P.green}" fill-opacity=".7"/>
   ${labelBand(75,255,180,"Bewegung & Vorsorge",P.green)}
   ${labelBand(448,255,180,"Lunge & Kreislauf",P.blue)}`;

const atpScene = () =>
  `<g transform="translate(150 155)">
    <ellipse rx="95" ry="68" fill="${P.purple}" fill-opacity=".2" stroke="${P.purple}" stroke-width="4"/>
    <path d="M-58-20c32-34 40 38 70 6S48-34 61 12 28 55-4 33-39 7-58-20Z" fill="none" stroke="${P.purple}" stroke-width="5"/>
    <path class="scene-pulse" d="M-18-78v-38M18-78v-38M-34-97h68" stroke="${P.amber}" stroke-width="5"/>
   </g>
   <g transform="translate(440 135)">
    <rect x="-85" y="-45" width="170" height="90" rx="18" fill="var(--surface)" stroke="${P.green}" stroke-width="5"/>
    <rect x="-60" y="-23" width="44" height="46" rx="6" fill="${P.green}"/>
    <rect x="-16" y="-23" width="44" height="46" rx="6" fill="${P.green}" fill-opacity=".62"/>
    <path d="M38-23l-14 25h18l-18 28 45-42H48l12-20Z" fill="${P.amber}" class="scene-pulse"/>
   </g>
   ${flow(260,142,348,142,P.amber)}
   ${flow(525,142,625,142,P.green)}
   ${labelBand(82,260,190,"Glucoseoxidation",P.purple)}
   ${labelBand(414,260,190,"ATP-ADP-Umlauf",P.green)}`;

const energy = () =>
  `${person(160,215,P.blue,"scene-runner")}
   <path class="scene-flow" d="M248 160h176" stroke="${P.red}" stroke-width="7"/>
   <g transform="translate(505 156)">
    <ellipse rx="88" ry="58" fill="${P.purple}" fill-opacity=".22" stroke="${P.purple}" stroke-width="3"/>
    <path d="M-54-20c35-34 45 42 79 8S53-32 61 12" fill="none" stroke="${P.purple}" stroke-width="5"/>
   </g>
   <path d="M228 78C285 30 355 36 418 86" fill="none" stroke="${P.blue}" stroke-width="8" stroke-dasharray="10 8" class="scene-flow"/>
   <circle class="scene-particle scene-delay-1" cx="248" cy="72" r="8" fill="${P.blue}"/>
   ${labelBand(75,260,190,"Leistung & Lactat",P.red)}
   ${labelBand(420,260,190,"Sauerstoff & ATP",P.blue)}`;

const earthTimeline = () =>
  `<g transform="translate(68 66)">
    <rect x="0" y="78" width="430" height="48" rx="10" fill="${P.green}" fill-opacity=".17" stroke="${P.green}" stroke-width="2.5"/>
    <rect x="446" y="78" width="154" height="48" rx="10" fill="${P.red}" fill-opacity=".16" stroke="${P.red}" stroke-width="2.5"/>
    <path d="M446 58v88M600 58v88" stroke="${P.red}" stroke-width="2" stroke-dasharray="5 4"/>
    ${label(215,105,"früher, sehr langer Zeitraum","lbl tiny strong")}
    ${label(523,105,"jüngster Ausschnitt","lbl tiny strong")}
    ${label(523,66,"Zoom: 300.000 Jahre vergrößert","lbl tiny strong")}
    ${bacterium(72,44,P.green)}
    ${cell(250,44,26,P.blue)}
    <g transform="translate(445 42)">
      <circle r="10" fill="${P.amber}"/><circle cx="-16" cy="14" r="8" fill="${P.amber}"/><circle cx="18" cy="14" r="8" fill="${P.amber}"/>
      <path d="M0 10v30M-16 22h32" stroke="${P.amber}" stroke-width="3"/>
    </g>
    <g transform="translate(542 38)">
      <circle cx="0" cy="0" r="16" fill="${P.red}" fill-opacity=".25" stroke="${P.red}" stroke-width="3"/>
      <path d="M0 16v44M-22 32h44M0 60l-22 28M0 60l22 28" stroke="${P.red}" stroke-width="5" stroke-linecap="round"/>
    </g>
    <path d="M446 146h154" stroke="${P.red}" stroke-width="3"/>
    <path d="M446 146v12M600 146v12" stroke="${P.red}" stroke-width="3"/>
    ${label(74,152,"4,6 Mrd.","lbl tiny strong")}
    ${label(430,152,"0,6 Mrd.","lbl tiny strong")}
    ${label(523,172,"Homo sapiens: 300.000 Jahre","lbl tiny strong")}
   </g>
   ${labelBand(52,248,145,"System & Gruppen",P.blue)}
   ${labelBand(218,248,145,"Prokaryoten",P.green)}
   ${labelBand(384,248,145,"Vielzeller",P.amber)}
   ${labelBand(550,248,145,"Homo: junger Zoom",P.red)}`;

const naturalSystem = () =>
  `<g transform="translate(124 142)">
    <path d="M0-56v88M-30-32h60M-18-55c-25 28-23 65 0 84M18-55c25 28 23 65 0 84M0-18l-32 26M0-18l32 26" fill="none" stroke="${P.blue}" stroke-width="4"/>
   </g>
   <g transform="translate(290 138)">
    <path d="M-44-70C-44-18 44-18 44 24S-44 66-44 92M44-70C44-18-44-18-44 24S44 66 44 92" fill="none" stroke="${P.green}" stroke-width="5"/>
    ${[-48,-18,12,42,72].map((y,i)=>`<line x1="${i%2?-26:-42}" y1="${y}" x2="${i%2?26:42}" y2="${y+14}" stroke="${P.green}" stroke-width="2.4"/>`).join("")}
   </g>
   <g transform="translate(456 36)">
    <circle cy="0" r="14" fill="${P.green}"/>
    <path d="M0 14v54M0 42l-72 38M0 42l72 38" fill="none" stroke="${P.ink}" stroke-width="4"/>
    ${person(-72,140,P.blue)}
    <g transform="translate(72 140)" stroke="${P.amber}" stroke-width="5" fill="none" stroke-linecap="round">
      <circle cy="-58" r="18"/><path d="M0-38v48M0-20l-42 50M0-20l42 50M0 10l-28 56M0 10l28 56M-42 30l-20 32M42 30l20 32"/>
    </g>
    ${label(-72,220,"Mensch","lbl tiny strong")}
    ${label(72,220,"Schimpanse","lbl tiny strong")}
   </g>
   <g transform="translate(622 128) scale(.8)">
    <path d="M0-70L65-35v45c0 58-24 96-65 122-41-26-65-64-65-122v-45Z" fill="${P.green}" fill-opacity=".13" stroke="${P.green}" stroke-width="4"/>
    <path d="M-35-10h70M-24 8h48M-35 42H35" stroke="${P.green}" stroke-width="8" stroke-linecap="round"/>
    <path d="M-45 80c25-22 66-22 90 0" fill="none" stroke="${P.green}" stroke-width="4" stroke-dasharray="7 5"/>
   </g>
   ${labelBand(54,264,140,"Anatomie",P.blue)}
   ${labelBand(220,264,140,"Molekülvergleich",P.green)}
   ${labelBand(386,264,140,"gemeinsamer Vorfahr",P.amber)}
   ${labelBand(552,264,140,"keine Rangordnung",P.green)}`;

const humanEvolution = () =>
  `<g transform="translate(124 150)">
    <path d="M-58 44C-70-10-30-78 0-60c29-18 69 50 56 104-19 36-85 39-114 0Z" fill="${P.sand}" stroke="${P.earth}" stroke-width="4"/>
    <path d="M-20 5c22-24 48-24 68 0M-34 52l24-24 34 28" fill="none" stroke="${P.earth}" stroke-width="4"/>
    <path d="M-64 104h126" stroke="${P.line}" stroke-width="2"/>
   </g>
   <g transform="translate(290 126)">
    <path d="M0 0v36M0 36l-70 52M0 36l70 52M-70 88l-28 50M-70 88l28 50M70 88l-28 50M70 88l28 50" fill="none" stroke="${P.green}" stroke-width="4"/>
    <circle r="14" fill="${P.green}"/>
    <circle cx="-98" cy="150" r="18" fill="${P.earth}" fill-opacity=".35" stroke="${P.earth}" stroke-width="3"/>
    <circle cx="-42" cy="150" r="18" fill="${P.blue}" fill-opacity=".35" stroke="${P.blue}" stroke-width="3"/>
    <circle cx="42" cy="150" r="18" fill="${P.purple}" fill-opacity=".35" stroke="${P.purple}" stroke-width="3"/>
    <circle cx="98" cy="150" r="18" fill="${P.red}" fill-opacity=".35" stroke="${P.red}" stroke-width="3"/>
   </g>
   <g transform="translate(456 142)">
    <path d="M-32-70C-32-20 32-20 32 28S-32 70-32 94M32-70C32-20-32-20-32 28S32 70 32 94" fill="none" stroke="${P.green}" stroke-width="5"/>
    ${[-50,-20,10,40,70].map((y,i)=>`<line x1="${i%2?-20:-32}" y1="${y}" x2="${i%2?20:32}" y2="${y+12}" stroke="${P.green}" stroke-width="2.3"/>`).join("")}
   </g>
   <g transform="translate(622 142)">
    ${person(-42,40,P.blue)}
    ${person(42,40,P.red)}
    <path class="scene-flow" d="M-18 8C0-24 26-24 44 8M18 72C0 96-26 96-44 72" fill="none" stroke="${P.amber}" stroke-width="5"/>
    <path d="M-4-56l-28-18 28-20 28 20Z" fill="${P.amber}" fill-opacity=".7" stroke="${P.earth}" stroke-width="2"/>
   </g>
   ${labelBand(54,258,140,"Fossilbefund",P.earth)}
   ${labelBand(220,258,140,"verzweigte Hypothese",P.green)}
   ${labelBand(386,258,140,"Vererbung",P.green)}
   ${labelBand(552,258,140,"kulturelle Weitergabe",P.amber)}`;

const SCENES: Record<string, () => string> = {
  "b10-erkenntnisweg": experiment,
  "b10-untersuchung-daten": dataScene,
  "b10-modell-grenzen": modelScene,
  "b10-quellen-sprache": sourceScene,
  "b10-gesundheit-entscheiden": decisionScene,
  "b10-oekosystem-mensch": microbiome,
  "b10-bakterien-viren": infection,
  "b10-immunsystem-allergien": immune,
  "b10-immunisierung": immunization,
  "b10-antibiotika": antibiotics,
  "b10-offenes-system": openSystem,
  "b10-makronaehrstoffe": molecules,
  "b10-ernaehrung": nutrition,
  "b10-enzyme": enzymeScene,
  "b10-verdauung": digestion,
  "b10-resorption": absorption,
  "b10-gasaustausch": gasExchange,
  "b10-herz-kreislauf": circulation,
  "b10-gesundheitsvorsorge": prevention,
  "b10-atp-zellatmung": atpScene,
  "b10-aerob-anaerob": energy,
  "b10-geschichte-des-lebens": earthTimeline,
  "b10-mensch-im-natursystem": naturalSystem,
  "b10-humanevolution-kulturevolution": humanEvolution,
};

export function renderScene(
  id: string,
  title: string,
  parts: ExplorerPart[],
  activeIndex: number,
): string {
  const scene = SCENES[id]?.() ?? experiment();
  const hotspotX = [124, 290, 456, 622];
  return svg(
    720,
    376,
    title,
    `${panel(8, 8, 704, 276)}
     <g class="bio-scene" data-scene="${id}">
       ${scene}
     </g>
     <path d="M124 312H622" class="scene-rail"/>
     ${parts.map((part, index) => hotSpot(index, activeIndex, hotspotX[index], part.label)).join("")}`,
  );
}
