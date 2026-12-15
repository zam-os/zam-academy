import type { ExplorerPart } from "./draw";
import { expGroup, label, P, panel, svg } from "./draw";

const escNum = (value: number) => Math.round(value * 10) / 10;

const flow = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  cls = "scene-flow",
) =>
  `<g class="${cls}" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round">
    <path d="M${x1} ${y1} C${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}"/>
    <circle cx="${x2}" cy="${y2}" r="4.5" fill="${color}" stroke="none"/>
  </g>`;

const labelBand = (
  x: number,
  y: number,
  width: number,
  text: string,
  color: string,
) =>
  `<rect x="${x}" y="${y}" width="${width}" height="24" rx="12" fill="${color}" fill-opacity=".16" stroke="${color}" stroke-width="1.5"/>
   ${label(x + width / 2, y + 16, text, "lbl tiny strong")}`;

const box = (
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  title: string,
  lines: string[],
) =>
  `<g transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" rx="14" fill="${color}" fill-opacity=".13" stroke="${color}" stroke-width="2.2"/>
    ${label(w / 2, 26, title, "lbl small strong")}
    ${lines
      .map((line, i) => label(w / 2, 52 + i * 22, line, "lbl tiny"))
      .join("")}
  </g>`;

const hotSpot = (
  index: number,
  active: number,
  x: number,
  labelText: string,
) =>
  expGroup(
    index,
    active,
    labelText,
    `<g class="scene-hotspot ${active === index ? "is-active" : ""}">
      <circle class="scene-hotspot-halo" cx="${x}" cy="312" r="22"/>
      <circle class="scene-hotspot-dot" cx="${x}" cy="312" r="14" fill="${active === index ? "var(--accent)" : "var(--surface)"}" stroke="${active === index ? "var(--accent)" : P.line}" stroke-width="2"/>
      ${label(x, 317, String(index + 1), "lbl tiny strong", "middle")}
      ${label(x, 348, labelText, "lbl tiny strong", "middle")}
    </g>`,
  );

const antibody = (x: number, y: number, color: string = P.blue) =>
  `<g transform="translate(${x} ${y})" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round">
    <path d="M0 16V0M0 0l-11-12M0 0l11-12M-11-12l-6-7M11-12l6-7"/>
  </g>`;

const helix = (x: number, y: number, colorA: string, colorB: string) =>
  `<g transform="translate(${x} ${y})" fill="none" stroke-width="3">
    <path d="M0 0c24 14 24 30 0 44s-24 30 0 44 24 30 0 44" stroke="${colorA}"/>
    <path d="M26 0c-24 14-24 30 0 44s24 30 0 44-24 30 0 44" stroke="${colorB}"/>
    ${[14, 36, 58, 80, 102, 124]
      .map(
        (yy) =>
          `<line x1="6" y1="${yy}" x2="20" y2="${yy}" stroke="${P.line}" stroke-width="2"/>`,
      )
      .join("")}
  </g>`;

/* ---------- 41 Scene Drawings ---------- */

const SCENES: Record<string, () => string> = {
  "bf13-modelle-erkenntnisweg": () =>
    `${box(54, 56, 178, 162, P.blue, "Ideelles Modell", ["Ionentheorie", "Regelkreis", "Gleitfilamente", "→ prüfbare Prognose"])}
     ${flow(238, 136, 286, 136, P.amber)}
     ${box(292, 56, 168, 162, P.amber, "Erkenntnisweg", ["Beobachtung", "Wenn-dann-Hypothese", "Test & Falsifikation", "→ Vorläufigkeit"])}
     ${flow(466, 136, 514, 136, P.purple)}
     ${box(520, 56, 168, 162, P.purple, "Grenzen", ["Vereinfachung", "Historische Einmaligkeit", "Fakten ≠ Werturteil", "→ Ethik ergänzen"])}
     ${labelBand(64, 244, 160, "Modellleistung", P.blue)}
     ${labelBand(294, 244, 164, "Falsifizierbarkeit", P.amber)}
     ${labelBand(520, 244, 168, "Erkenntnisgrenze", P.purple)}`,

  "bf13-experiment-quellen-daten": () =>
    `<g transform="translate(54 56)">
       <rect width="192" height="164" rx="14" class="panel-bg"/>
       ${label(96, 24, "Versuchsdesign", "lbl small strong")}
       <rect x="20" y="42" width="66" height="92" rx="10" fill="${P.teal}" fill-opacity=".22" stroke="${P.teal}" stroke-width="2"/>
       ${label(53, 84, "Test", "lbl tiny strong")}
       ${label(53, 104, "1 UV", "lbl tiny")}
       <rect x="106" y="42" width="66" height="92" rx="10" fill="${P.stone}" fill-opacity=".22" stroke="${P.line}" stroke-width="2"/>
       ${label(139, 84, "Kontrolle", "lbl tiny strong")}
       ${label(139, 104, "n ≥ 3", "lbl tiny")}
     </g>
     ${flow(252, 136, 294, 136, P.red)}
     <g transform="translate(300 56)">
       <rect width="176" height="164" rx="14" class="panel-bg"/>
       ${label(88, 24, "Fehleranalyse", "lbl small strong")}
       <circle cx="52" cy="84" r="30" fill="none" stroke="${P.line}" stroke-width="2"/>
       <circle cx="64" cy="70" r="4" fill="${P.red}"/><circle cx="68" cy="74" r="4" fill="${P.red}"/><circle cx="62" cy="76" r="4" fill="${P.red}"/>
       ${label(52, 136, "Systematisch", "lbl tiny")}
       <circle cx="128" cy="84" r="30" fill="none" stroke="${P.line}" stroke-width="2"/>
       <circle cx="118" cy="74" r="4" fill="${P.blue}"/><circle cx="138" cy="92" r="4" fill="${P.blue}"/><circle cx="126" cy="86" r="4" fill="${P.blue}"/>
       ${label(128, 136, "Zufällig", "lbl tiny")}
     </g>
     ${flow(482, 136, 520, 136, P.green)}
     ${box(526, 56, 162, 164, P.green, "Quellen-Check", ["Autor / Institution", "Datum & Methodik", "Originalstudie", "Interessen prüfen"])}
     ${labelBand(68, 244, 168, "1 Variable + Kontrolle", P.teal)}
     ${labelBand(308, 244, 164, "Kalibrierung & Streuung", P.red)}
     ${labelBand(528, 244, 160, "Belegbare Quellen", P.green)}`,

  "bf13-ethik-bewertung-praxis": () =>
    `${box(50, 58, 148, 160, P.blue, "1. Fakten", ["Wirkmechanismus", "Risiko & Daten", "Unsicherheiten"])}
     ${flow(202, 136, 232, 136, P.amber)}
     <g transform="translate(236 58)">
       <rect width="206" height="160" rx="14" class="panel-bg"/>
       ${label(103, 24, "2. Dilemma & Perspektiven", "lbl small strong")}
       <path d="M103 48v82M48 64h110" stroke="${P.ink}" stroke-width="3"/>
       <path d="M48 64l-18 36h36Z M158 64l-18 36h36Z" fill="${P.amber}" fill-opacity=".3" stroke="${P.amber}" stroke-width="2"/>
       ${label(48, 118, "Individuum", "lbl tiny")}${label(158, 118, "Gesellschaft", "lbl tiny")}
       ${label(103, 146, "fpA · Medizin · Umwelt", "lbl tiny muted")}
     </g>
     ${flow(446, 136, 478, 136, P.green)}
     ${box(482, 58, 206, 160, P.green, "3. Urteil & Gesetz", ["Werte gewichten", "GenTG / GenDG / WHG", "Eigene Position", "begründet vertreten"])}
     ${labelBand(62, 244, 130, "Sachbasis", P.blue)}
     ${labelBand(254, 244, 174, "Perspektivenwechsel", P.amber)}
     ${labelBand(500, 244, 176, "Kriteriengeleitetes Urteil", P.green)}`,

  "bf13-sinne-reiz-reaktion": () =>
    `${box(44, 62, 132, 152, P.amber, "Reiz & Organ", ["Licht · Schall", "Druck · Chemie", "Rezeptorpotenzial"])}
     ${flow(180, 136, 214, 136, P.blue)}
     ${box(218, 62, 130, 152, P.blue, "Afferenz", ["Sensorisches", "Neuron", "→ zum ZNS"])}
     ${flow(352, 136, 386, 136, P.purple)}
     ${box(390, 62, 134, 152, P.purple, "ZNS", ["Rückenmark", "(Reflex)", "Großhirn (bewusst)"])}
     ${flow(528, 136, 560, 136, P.green)}
     ${box(564, 62, 132, 152, P.green, "Effektor", ["Efferenz", "Motoneuron", "Muskel / Drüse"])}
     ${labelBand(66, 244, 168, "Adäquater Reiz", P.amber)}
     ${labelBand(286, 244, 168, "ZNS-Schaltstelle", P.purple)}
     ${labelBand(512, 244, 168, "Reflex / Willkür", P.green)}`,

  "bf13-neuron-ruhepotenzial": () =>
    `<g transform="translate(50 56)">
       <rect width="330" height="168" rx="14" class="panel-bg"/>
       ${label(165, 24, "Multipolares Neuron", "lbl small strong")}
       <path d="M58 64l24 22M46 92l34 6M56 122l26-16" stroke="${P.blue}" stroke-width="3" stroke-linecap="round"/>
       <circle cx="96" cy="96" r="24" fill="${P.blue}" fill-opacity=".22" stroke="${P.blue}" stroke-width="2.6"/>
       <circle cx="96" cy="96" r="8" fill="${P.purple}"/>
       <line x1="120" y1="96" x2="292" y2="96" stroke="${P.amber}" stroke-width="5"/>
       ${[138, 186, 234].map((x) => `<rect x="${x}" y="84" width="36" height="24" rx="10" fill="${P.teal}" fill-opacity=".35" stroke="${P.teal}" stroke-width="2"/>`).join("")}
       <path d="M292 96l18-16M292 96l18 16" stroke="${P.blue}" stroke-width="3"/>
       <circle cx="314" cy="80" r="6" fill="${P.red}"/><circle cx="314" cy="112" r="6" fill="${P.red}"/>
       ${label(96, 142, "Dendriten & Soma", "lbl tiny")}${label(210, 142, "Myelin & Schnürringe", "lbl tiny")}
     </g>
     <g transform="translate(402 56)">
       <rect width="286" height="168" rx="14" class="panel-bg"/>
       ${label(143, 24, "Ruhemembran (−70 mV)", "lbl small strong")}
       <rect x="20" y="38" width="246" height="44" rx="8" fill="${P.sky}" fill-opacity=".5"/>
       ${label(143, 64, "Außen (+): viel Na⁺, Cl⁻", "lbl tiny strong")}
       <rect x="20" y="88" width="246" height="14" rx="4" fill="${P.amber}" fill-opacity=".45"/>
       <rect x="64" y="82" width="26" height="26" rx="6" fill="${P.green}"/>
       <rect x="184" y="82" width="36" height="26" rx="6" fill="${P.purple}"/>
       ${label(77, 99, "K⁺", "lbl tiny on-dark strong")}${label(202, 99, "ATP", "lbl tiny on-dark strong")}
       <rect x="20" y="108" width="246" height="46" rx="8" fill="${P.purple}" fill-opacity=".14"/>
       ${label(143, 134, "Innen (−): viel K⁺, A⁻ · 3 Na⁺ raus / 2 K⁺ rein", "lbl tiny strong")}
     </g>
     ${labelBand(64, 244, 174, "Struktur & Funktion", P.blue)}
     ${labelBand(280, 244, 180, "K⁺-Leckstrom (passiv)", P.green)}
     ${labelBand(498, 244, 184, "Na⁺/K⁺-Pumpe (ATP)", P.purple)}`,

  "bf13-aktionspotenzial-codierung": () =>
    `<g transform="translate(56 48)">
       <rect width="384" height="180" rx="14" class="panel-bg"/>
       <line x1="48" y1="154" x2="360" y2="154" class="axes"/>
       <line x1="48" y1="26" x2="48" y2="154" class="axes"/>
       <line x1="48" y1="112" x2="356" y2="112" class="guide" stroke-dasharray="5 4"/>
       <path d="M52 126h46l18-16 26-72 28 100 26 4 34-16h124" fill="none" stroke="${P.blue}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
       ${label(28, 44, "+30", "lbl tiny")}${label(28, 114, "−50", "lbl tiny")}${label(28, 132, "−70", "lbl tiny")}
       ${label(148, 32, "Overshoot (Na⁺ ein)", "lbl tiny strong")}
       ${label(272, 74, "Repolarisation (K⁺ aus)", "lbl tiny")}
       ${label(248, 168, "Hyperpolarisation", "lbl tiny muted")}
     </g>
     <g transform="translate(458 48)">
       <rect width="228" height="180" rx="14" class="panel-bg"/>
       ${label(114, 26, "Frequenzcodierung", "lbl small strong")}
       ${label(114, 54, "Schwacher Reiz (niedrige Frequenz)", "lbl tiny muted")}
       <path d="M22 90h26l6-24 6 24h56l6-24 6 24h76" fill="none" stroke="${P.teal}" stroke-width="2.6"/>
       ${label(114, 122, "Starker Reiz (hohe Frequenz)", "lbl tiny muted")}
       <path d="M22 158h14l5-24 5 24h14l5-24 5 24h14l5-24 5 24h14l5-24 5 24h14l5-24 5 24h24" fill="none" stroke="${P.red}" stroke-width="2.6"/>
     </g>
     ${labelBand(64, 244, 174, "Alles-oder-nichts", P.blue)}
     ${labelBand(276, 244, 180, "Refraktärphase", P.purple)}
     ${labelBand(494, 244, 184, "Frequenz = Stärke", P.red)}`,

  "bf13-erregungsleitung": () =>
    `<g transform="translate(52 50)">
       <rect width="636" height="82" rx="14" class="panel-bg"/>
       ${label(118, 22, "Kontinuierlich (marklos, ~1 m/s)", "lbl tiny strong")}
       <rect x="24" y="38" width="588" height="22" rx="10" fill="${P.amber}" fill-opacity=".22" stroke="${P.amber}" stroke-width="2"/>
       ${[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => `<path d="M${x} 32c14-14 28-14 42 0" fill="none" stroke="${P.red}" stroke-width="2.4"/>`).join("")}
     </g>
     <g transform="translate(52 144)">
       <rect width="636" height="86" rx="14" class="panel-bg"/>
       ${label(132, 22, "Saltatorisch (myelinisiert, bis 120 m/s)", "lbl tiny strong")}
       <line x1="24" y1="54" x2="612" y2="54" stroke="${P.blue}" stroke-width="6"/>
       ${[44, 184, 324, 464].map((x) => `<rect x="${x}" y="38" width="114" height="32" rx="14" fill="${P.teal}" fill-opacity=".35" stroke="${P.teal}" stroke-width="2.2"/>`).join("")}
       <path class="scene-flow" d="M36 42C80 6 126 6 170 42C214 6 260 6 304 42C348 6 394 6 446 42C490 6 540 6 590 42" fill="none" stroke="${P.green}" stroke-width="3.6"/>
     </g>
     ${labelBand(64, 246, 174, "Dichte Na⁺-Kanäle überall", P.amber)}
     ${labelBand(276, 246, 182, "Sprung von Schnürring", P.teal)}
     ${labelBand(498, 246, 180, "Schnell & ATP-sparend", P.green)}`,

  "bf13-synapse-verrechnung": () =>
    `<g transform="translate(50 50)">
       <rect width="332" height="176" rx="14" class="panel-bg"/>
       ${label(166, 22, "Chemische Synapse (ACh)", "lbl small strong")}
       <path d="M120 34v32c0 24-36 32-36 52h164c0-20-36-28-36-52V34" fill="${P.blue}" fill-opacity=".16" stroke="${P.blue}" stroke-width="2.4"/>
       <circle cx="138" cy="84" r="10" fill="${P.amber}" fill-opacity=".45" stroke="${P.amber}" stroke-width="2"/>
       <circle cx="174" cy="94" r="10" fill="${P.amber}" fill-opacity=".45" stroke="${P.amber}" stroke-width="2"/>
       <circle cx="204" cy="80" r="10" fill="${P.amber}" fill-opacity=".45" stroke="${P.amber}" stroke-width="2"/>
       ${label(68, 96, "Ca²⁺ →", "lbl tiny strong")}
       <rect x="64" y="138" width="204" height="24" rx="8" fill="${P.teal}" fill-opacity=".28" stroke="${P.teal}" stroke-width="2"/>
       ${label(166, 154, "Postsynapse: Na⁺-Kanal + AChE", "lbl tiny strong")}
     </g>
     <g transform="translate(400 50)">
       <rect width="288" height="176" rx="14" class="panel-bg"/>
       ${label(144, 24, "EPSP + IPSP Verrechnung", "lbl small strong")}
       <rect x="24" y="44" width="108" height="36" rx="8" fill="${P.green}" fill-opacity=".2" stroke="${P.green}" stroke-width="2"/>
       ${label(78, 66, "EPSP (+Na⁺)", "lbl tiny strong")}
       <rect x="156" y="44" width="108" height="36" rx="8" fill="${P.red}" fill-opacity=".2" stroke="${P.red}" stroke-width="2"/>
       ${label(210, 66, "IPSP (+Cl⁻)", "lbl tiny strong")}
       ${flow(78, 84, 140, 118, P.green)}${flow(210, 84, 148, 118, P.red)}
       <rect x="52" y="122" width="184" height="38" rx="10" fill="${P.purple}" fill-opacity=".2" stroke="${P.purple}" stroke-width="2"/>
       ${label(144, 145, "Axonhügel: ≥ −50 mV → AP", "lbl tiny strong")}
     </g>
     ${labelBand(64, 244, 174, "Exocytose (Ca²⁺)", P.blue)}
     ${labelBand(280, 244, 180, "Schlüssel-Schloss", P.teal)}
     ${labelBand(498, 244, 184, "Räumlich & zeitlich", P.purple)}`,

  "bf13-neurotoxine-sucht": () =>
    `${box(48, 56, 192, 164, P.red, "Präsynapse & Spalt", ["Botulinum: keine Vesikel", "Kokain: blockt Wiederaufn.", "Insektizid: blockt AChE", "→ schlaff vs. Krampf"])}
     ${flow(246, 136, 280, 136, P.amber)}
     ${box(284, 56, 184, 164, P.amber, "Postsynapse", ["Curare: blockt ACh-R", "Atropin: Parasymp. aus", "Morphin: Opioid-R", "→ Schmerz vs. Risiko"])}
     ${flow(474, 136, 506, 136, P.purple)}
     ${box(510, 56, 182, 164, P.purple, "Suchtkreislauf", ["Dopamin-Überreizung", "Rezeptor-Abbau", "Toleranz & Entzug", "→ Prävention & Hilfe"])}
     ${labelBand(62, 244, 174, "Angriffsort bestimmt Folge", P.red)}
     ${labelBand(284, 244, 180, "Medikament vs. Missbrauch", P.amber)}
     ${labelBand(506, 244, 184, "Belohnungssystem", P.purple)}`,

  "bf13-skelettmuskel-sarkomer": () =>
    `<g transform="translate(50 50)">
       <rect width="640" height="178" rx="14" class="panel-bg"/>
       ${label(320, 24, "Sarkomer zwischen zwei Z-Scheiben (Gleitfilamenttheorie)", "lbl small strong")}
       <line x1="80" y1="44" x2="80" y2="162" stroke="${P.purple}" stroke-width="6"/>
       <line x1="560" y1="44" x2="560" y2="162" stroke="${P.purple}" stroke-width="6"/>
       <line x1="320" y1="44" x2="320" y2="162" stroke="${P.line}" stroke-width="2" stroke-dasharray="4 4"/>
       ${[62, 102, 142].map((y) => `<line x1="80" y1="${y}" x2="262" y2="${y}" stroke="${P.blue}" stroke-width="4"/><line x1="378" y1="${y}" x2="560" y2="${y}" stroke="${P.blue}" stroke-width="4"/>`).join("")}
       ${[82, 122].map((y) => `<line x1="184" y1="${y}" x2="456" y2="${y}" stroke="${P.red}" stroke-width="7" stroke-linecap="round"/>`).join("")}
       ${label(80, 174, "Z-Scheibe", "lbl tiny strong")}${label(320, 174, "M-Linie (Myosin)", "lbl tiny strong")}${label(560, 174, "Z-Scheibe", "lbl tiny strong")}
       ${label(170, 54, "Aktin →", "lbl tiny strong")}${label(470, 54, "← Aktin", "lbl tiny strong")}
     </g>
     ${labelBand(64, 244, 174, "Ca²⁺ löst Blockade", P.blue)}
     ${labelBand(278, 244, 182, "Myosin-Kraftschlag", P.red)}
     ${labelBand(498, 244, 184, "ATP löst Querbrücke", P.purple)}`,

  "bf13-nervensystem-gliederung": () =>
    `${box(48, 54, 212, 168, P.blue, "ZNS (5 Gehirnabschnitte)", ["Großhirn · Zwischenhirn", "Mittelhirn · Kleinhirn", "Nachhirn (Atmung/Herz)", "+ Rückenmark (Reflexe)"])}
     ${flow(266, 136, 298, 136, P.teal)}
     ${box(302, 54, 194, 168, P.teal, "PNS & Vegetatives NS", ["Somatisch (Willkür)", "Sympathikus (Leistung)", "Parasympathikus (Ruhe)", "→ Antagonismus"])}
     ${flow(502, 136, 530, 136, P.green)}
     ${box(534, 54, 158, 168, P.green, "Evolution", ["Nervennetz", "→ Strickleiter", "→ Neuralrohr", "→ Rindenfaltung"])}
     ${labelBand(68, 244, 176, "ZNS-Arbeitsteilung", P.blue)}
     ${labelBand(298, 244, 184, "Sympathikus vs. Para.", P.teal)}
     ${labelBand(520, 244, 172, "Cephalisation", P.green)}`,

  "bf13-auge-phototransduktion": () =>
    `<g transform="translate(50 50)">
       <rect width="318" height="178" rx="14" class="panel-bg"/>
       ${label(159, 24, "Augapfel & Strahlengang", "lbl small strong")}
       <circle cx="172" cy="106" r="56" fill="${P.sky}" fill-opacity=".45" stroke="${P.blue}" stroke-width="3"/>
       <ellipse cx="132" cy="106" rx="10" ry="26" fill="var(--surface)" stroke="${P.teal}" stroke-width="2.5"/>
       <path d="M52 86l80 6 96 14M52 126l80-6 96-14" fill="none" stroke="${P.amber}" stroke-width="2.5"/>
       <circle cx="228" cy="106" r="5" fill="${P.red}"/>
       ${label(86, 156, "Hornhaut/Linse", "lbl tiny")}${label(238, 156, "Netzhaut", "lbl tiny")}
     </g>
     <g transform="translate(384 50)">
       <rect width="304" height="178" rx="14" class="panel-bg"/>
       ${label(152, 24, "Phototransduktion & Kontrast", "lbl small strong")}
       ${box(14, 38, 128, 122, P.purple, "Stäbchen", ["Photon → Rhodopsin", "cGMP ↓ → Na⁺ zu", "Hyperpolarisation"])}
       ${box(160, 38, 130, 122, P.green, "Netzhaut-Netz", ["Zapfen: 1:1 scharf", "Stäbchen: Konvergenz", "Laterale Hemmung"])}
     </g>
     ${labelBand(64, 244, 174, "Optischer Apparat", P.blue)}
     ${labelBand(278, 244, 182, "Licht → Hyperpolar.", P.purple)}
     ${labelBand(498, 244, 184, "Kontrastverstärkung", P.green)}`,

  "bf13-sehstoerungen-augenmedizin": () =>
    `${box(48, 56, 200, 164, P.blue, "Myopie (Kurzsichtigkeit)", ["Augapfel zu lang", "Brennpunkt vor Retina", "Korrektur: Zerstreuungs-", "linse (konkav)"])}
     ${box(270, 56, 200, 164, P.teal, "Hyperopie (Weitsicht)", ["Augapfel zu kurz", "Brennpunkt hinter Retina", "Korrektur: Sammel-", "linse (konvex)"])}
     ${box(492, 56, 200, 164, P.red, "Augenerkrankungen", ["Katarakt: Linsentrübung", "Glaukom: Sehnerv/Druck", "AMD: Sehgrube-Verlust", "Prävention: Tageslicht"])}
     ${labelBand(66, 244, 168, "Brechungsfehler", P.blue)}
     ${labelBand(284, 244, 174, "Optische Korrektur", P.teal)}
     ${labelBand(506, 244, 178, "Vorsorge & Studien", P.red)}`,

  "bf13-hormone-hierarchie": () =>
    `${box(48, 56, 198, 164, P.blue, "Hydrophile Hormone", ["z. B. Adrenalin, Insulin", "Membranrezeptor außen", "cAMP / Kinase-Kaskade", "→ rasche Zellreaktion"])}
     ${box(268, 56, 198, 164, P.purple, "Steroidhormon", ["lipophil (z. B. Cortisol)", "durchdringt Membran", "intrazellulärer Rezeptor", "→ steuert Transkription"])}
     ${box(488, 56, 204, 164, P.teal, "Hierarchie & Pflanzen", ["Hypothalamus (RH)", "→ Hypophyse (SH)", "→ Zieldrüse (Hormon)", "Pflanze: Ethen (Reife)"])}
     ${labelBand(66, 244, 168, "Schlüssel-Schloss", P.blue)}
     ${labelBand(284, 244, 174, "Zellulärer Weg", P.purple)}
     ${labelBand(504, 244, 180, "Nerven-Hormon-Brücke", P.teal)}`,

  "bf13-blutzucker-schilddruese": () =>
    `<g transform="translate(48 52)">
       <rect width="316" height="174" rx="14" class="panel-bg"/>
       ${label(158, 24, "Blutzucker-Regelkreis", "lbl small strong")}
       <rect x="20" y="42" width="122" height="44" rx="10" fill="${P.blue}" fill-opacity=".2" stroke="${P.blue}" stroke-width="2"/>
       ${label(81, 68, "Insulin (β) ↓", "lbl tiny strong")}
       <rect x="174" y="42" width="122" height="44" rx="10" fill="${P.amber}" fill-opacity=".2" stroke="${P.amber}" stroke-width="2"/>
       ${label(235, 68, "Glukagon (α) ↑", "lbl tiny strong")}
       <rect x="48" y="112" width="220" height="44" rx="10" fill="${P.green}" fill-opacity=".18" stroke="${P.green}" stroke-width="2"/>
       ${label(158, 138, "Sollwert ~70–100 mg/dL", "lbl tiny strong")}
     </g>
     <g transform="translate(380 52)">
       <rect width="312" height="174" rx="14" class="panel-bg"/>
       ${label(156, 24, "Schilddrüsen-Rückkopplung", "lbl small strong")}
       <rect x="46" y="40" width="220" height="30" rx="8" fill="${P.purple}" fill-opacity=".18" stroke="${P.purple}" stroke-width="1.8"/>
       ${label(156, 59, "Hypothalamus (TRH) → Hypophyse (TSH)", "lbl tiny strong")}
       <rect x="46" y="88" width="220" height="30" rx="8" fill="${P.teal}" fill-opacity=".2" stroke="${P.teal}" stroke-width="1.8"/>
       ${label(156, 107, "Schilddrüse + Iod → Thyroxin (T3/T4)", "lbl tiny strong")}
       ${label(156, 146, "Negative Rückkopplung (−) · Über-/Unterfunktion", "lbl tiny muted")}
     </g>
     ${labelBand(64, 244, 174, "Typ 1 vs. Typ 2", P.blue)}
     ${labelBand(280, 244, 180, "Negative Rückkopplung", P.green)}
     ${labelBand(498, 244, 184, "TSH ↔ Thyroxin", P.teal)}`,

  "bf13-weiblicher-zyklus": () =>
    `<g transform="translate(50 48)">
       <rect width="640" height="182" rx="14" class="panel-bg"/>
       ${label(320, 22, "Hormonverlauf im 28-Tage-Menstruationszyklus", "lbl small strong")}
       <line x1="48" y1="154" x2="608" y2="154" class="axes"/>
       <line x1="328" y1="36" x2="328" y2="154" stroke="${P.red}" stroke-width="2" stroke-dasharray="5 4"/>
       <path d="M52 142C160 138 250 118 310 68 330 88 390 120 470 100 540 112 585 138 604 144" fill="none" stroke="${P.blue}" stroke-width="3.2" stroke-linecap="round"/>
       <path d="M52 146h254l16-102 16 102h266" fill="none" stroke="${P.red}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M52 150h276C380 140 430 62 490 66 550 70 584 138 604 148" fill="none" stroke="${P.purple}" stroke-width="3.2" stroke-linecap="round"/>
       ${label(140, 170, "Tag 1–13: Follikelphase", "lbl tiny")}${label(328, 170, "Tag 14: Eisprung (LH-Peak)", "lbl tiny strong")}${label(510, 170, "Tag 15–28: Lutealphase", "lbl tiny")}
     </g>
     ${labelBand(64, 246, 174, "Östrogen (blau)", P.blue)}
     ${labelBand(278, 246, 182, "LH-Peak (rot)", P.red)}
     ${labelBand(498, 246, 184, "Progesteron (violett)", P.purple)}`,

  "bf13-disstress-regulation": () =>
    `${box(46, 56, 152, 162, P.amber, "Stressor", ["Bewertung im", "Gehirn &", "Hypothalamus"])}
     ${flow(202, 102, 246, 92, P.red)}
     ${flow(202, 162, 246, 176, P.purple)}
     <g transform="translate(250 52)">
       <rect width="232" height="78" rx="12" fill="${P.red}" fill-opacity=".14" stroke="${P.red}" stroke-width="2"/>
       ${label(116, 26, "Schnell: Sympathikus", "lbl tiny strong")}
       ${label(116, 50, "Nebennierenmark → Adrenalin (s)", "lbl tiny")}
       <rect y="94" width="232" height="78" rx="12" fill="${P.purple}" fill-opacity=".14" stroke="${P.purple}" stroke-width="2"/>
       ${label(116, 120, "Langsam: HHN-Achse", "lbl tiny strong")}
       ${label(116, 144, "CRH → ACTH → Cortisol (min/h)", "lbl tiny")}
     </g>
     ${flow(486, 136, 520, 136, P.green)}
     ${box(524, 56, 168, 162, P.green, "Balance", ["Disstress: Blutdruck,", "Infekte, Schlaf↓", "Gegenpol: Sport,", "Schlaf, Pausen"])}
     ${labelBand(64, 244, 174, "Eustress vs. Disstress", P.amber)}
     ${labelBand(280, 244, 180, "Adrenalin & Cortisol", P.red)}
     ${labelBand(498, 244, 184, "Parasympathikus stärken", P.green)}`,

  "bf13-systematik-theorien": () =>
    `${box(48, 56, 182, 164, P.stone, "Linné / Cuvier", ["Binäre Nomenklatur", "Artenkonstanz", "Katastrophentheorie"])}
     ${flow(234, 136, 264, 136, P.amber)}
     ${box(268, 56, 196, 164, P.amber, "Lamarck (1809)", ["Gebrauch/Nichtgebrauch", "Vererbung erworbener", "Eigenschaften (widerlegt)"])}
     ${flow(468, 136, 498, 136, P.green)}
     ${box(502, 56, 190, 164, P.green, "Darwin & Moderne", ["Ungerichtete Variation", "Natürliche Selektion", "Stammbaum & Endosymb."])}
     ${labelBand(64, 244, 174, "Historischer Wandel", P.stone)}
     ${labelBand(278, 244, 182, "Gerichtet vs. ungerichtet", P.amber)}
     ${labelBand(498, 244, 184, "Hypothesengeleitet", P.green)}`,

  "bf13-evolutionsbelege-anatomie": () =>
    `${box(48, 54, 200, 168, P.green, "Homologie (Divergenz)", ["Gleicher Grundbauplan", "Hand · Flügel · Walflosse", "Lage · Qualität · Stetigkeit"])}
     ${box(270, 54, 200, 168, P.amber, "Analogie (Konvergenz)", ["Gleiche Funktion", "Anderer Bauplan", "Maulwurf vs. Grille", "Hai vs. Delfin"])}
     ${box(492, 54, 200, 168, P.blue, "Fossil & Embryo", ["Archaeopteryx (Mosaik)", "Rudiment: Walbecken", "Atavismus · Ontogenese"])}
     ${labelBand(64, 244, 174, "Gemeinsamer Vorfahre", P.green)}
     ${labelBand(278, 244, 182, "Umweltanpassung", P.amber)}
     ${labelBand(498, 244, 184, "Brückentiere & Reste", P.blue)}`,

  "bf13-molekulare-stammbaeume": () =>
    `<g transform="translate(50 50)">
       <rect width="306" height="176" rx="14" class="panel-bg"/>
       ${label(153, 24, "Sequenzvergleich (Cytochrom c)", "lbl small strong")}
       ${[
         ["Mensch", "A T G C C A T G", "0 Diff.", P.green],
         ["Schimpanse", "A T G C C A T G", "0 Diff.", P.green],
         ["Hund", "A T A C C G T G", "11 Diff.", P.blue],
         ["Hefe", "G C A T G G A C", "44 Diff.", P.amber],
       ]
         .map(
           ([sp, seq, diff, col], i) =>
             `<rect x="16" y="${38 + i * 32}" width="274" height="24" rx="6" fill="${col}" fill-opacity=".14"/>
              ${label(24, 54 + i * 32, sp, "lbl tiny strong", "start")}
              ${label(162, 54 + i * 32, seq, "lbl tiny", "middle")}
              ${label(282, 54 + i * 32, diff, "lbl tiny strong", "end")}`,
         )
         .join("")}
     </g>
     <g transform="translate(376 50)">
       <rect width="314" height="176" rx="14" class="panel-bg"/>
       ${label(157, 24, "Kladogramm & Methoden", "lbl small strong")}
       <path d="M56 150l94-94M150 56l44 44M110 96l36 36M194 100l56-44" fill="none" stroke="${P.blue}" stroke-width="3" stroke-linecap="round"/>
       ${label(56, 166, "Vorfahre", "lbl tiny")}${label(150, 48, "Mensch/Schimp.", "lbl tiny strong")}${label(250, 48, "Hund", "lbl tiny")}
       ${label(157, 152, "DNA-Hybridisierung · Präzipitintest", "lbl tiny muted")}
     </g>
     ${labelBand(64, 244, 174, "Universeller Code", P.green)}
     ${labelBand(278, 244, 182, "Molekulare Distanz", P.blue)}
     ${labelBand(498, 244, 184, "Konvergenz entlarven", P.amber)}`,

  "bf13-synthetische-artbildung": () =>
    `${box(48, 56, 198, 164, P.blue, "Variabilität", ["Mutation (neue Allele)", "Rekombination", "→ Basis jeder Evolution"])}
     ${flow(250, 136, 274, 136, P.amber)}
     ${box(278, 56, 196, 164, P.amber, "Wandel im Genpool", ["Natürliche Selektion", "Sexuelle Selektion", "Gendrift (Zufall)"])}
     ${flow(478, 136, 500, 136, P.green)}
     ${box(504, 56, 188, 164, P.green, "Artbildung & Ende", ["Isolation (kein Genfluss)", "Adaptive Radiation", "Koevolution · Aussterben"])}
     ${labelBand(64, 244, 174, "Genetische Vielfalt", P.blue)}
     ${labelBand(278, 244, 182, "Gerichtet vs. Zufall", P.amber)}
     ${labelBand(498, 244, 184, "Reproduktive Trennung", P.green)}`,

  "bf13-hardy-weinberg": () =>
    `<g transform="translate(64 48)">
       <rect width="220" height="182" rx="14" class="panel-bg"/>
       ${label(110, 22, "Kombinationsquadrat", "lbl small strong")}
       <rect x="44" y="42" width="90" height="72" fill="${P.blue}" fill-opacity=".28" stroke="${P.blue}" stroke-width="2"/>
       <rect x="134" y="42" width="54" height="72" fill="${P.teal}" fill-opacity=".28" stroke="${P.teal}" stroke-width="2"/>
       <rect x="44" y="114" width="90" height="44" fill="${P.teal}" fill-opacity=".28" stroke="${P.teal}" stroke-width="2"/>
       <rect x="134" y="114" width="54" height="44" fill="${P.amber}" fill-opacity=".32" stroke="${P.amber}" stroke-width="2"/>
       ${label(89, 82, "AA = p²", "lbl tiny strong")}${label(161, 82, "Aa = pq", "lbl tiny strong")}
       ${label(89, 140, "Aa = pq", "lbl tiny strong")}${label(161, 140, "aa = q²", "lbl tiny strong")}
       ${label(89, 36, "p", "lbl tiny strong")}${label(161, 36, "q", "lbl tiny strong")}
     </g>
     ${flow(292, 138, 336, 138, P.green)}
     ${box(342, 48, 344, 182, P.green, "Hardy-Weinberg-Gesetz", ["p + q = 1   und   p² + 2 · p · q + q² = 1", "Ideal: groß · Panmixie · keine Mutation", "keine Migration · keine Selektion", "Reale Abweichung → Evolution wirkt!"])}
     ${labelBand(64, 246, 174, "Allelanteile p und q", P.blue)}
     ${labelBand(278, 246, 182, "Konduktoren 2 · p · q", P.teal)}
     ${labelBand(498, 246, 184, "Ideal vs. real", P.green)}`,

  "bf13-verhalten-soziobiologie": () =>
    `${box(48, 54, 198, 168, P.blue, "Proximat vs. Ultimat", ["Wie? (Hormone, Reize,", "Nerven, Lernen)", "Wozu? (Fitness- und", "Anpassungswert)"])}
     ${box(268, 54, 202, 168, P.amber, "Soziobiologie", ["Bienenstaat: 75 % Gene", "→ Altruismus (indirekt)", "Demutsgesten hemmen", "Aggression · Tierhaltung"])}
     ${box(492, 54, 200, 168, P.green, "Signalfälschung", ["Mimese: Zweig-Tarnung", "Mimikry: Schwebfliege", "ahmt Wespe nach", "Pheromonfalle (Agrar)"])}
     ${labelBand(64, 244, 174, "Zwei Erklärungsebenen", P.blue)}
     ${labelBand(278, 244, 182, "Verwandtenselektion", P.amber)}
     ${labelBand(498, 244, 184, "Signale & Artgerecht", P.green)}`,

  "bf13-evolution-mensch": () =>
    `${box(48, 54, 194, 168, P.earth, "Schimpanse", ["C-Wirbelsäule", "Schmales Becken", "Greiffuß · Diastema", "Hirn ~400 cm³"])}
     ${flow(246, 136, 272, 136, P.amber)}
     ${box(276, 54, 196, 168, P.amber, "Australopithecus", ["Aufrechter Gang!", "Schüsselbecken", "Zentrales Hinterhaupt", "Hirn ~450 cm³"])}
     ${flow(476, 136, 502, 136, P.green)}
     ${box(506, 54, 188, 168, P.green, "Homo sapiens", ["Doppel-S-Wirbelsäule", "Gewölbter Standfuß", "Hirn ~1.400 cm³", "Kulturelle Evolution"])}
     ${labelBand(64, 244, 174, "Gemeinsamer Vorfahre", P.earth)}
     ${labelBand(278, 244, 182, "Bipedie vor Großhirn", P.amber)}
     ${labelBand(498, 244, 184, "Sprache & Werkzeug", P.green)}`,

  "bf13-gentechnik-verfahren": () =>
    `<g transform="translate(48 52)">
       <rect width="176" height="172" rx="14" class="panel-bg"/>
       ${label(88, 24, "cDNA & Schere", "lbl small strong")}
       ${helix(74, 38, P.purple, P.blue)}
       ${label(88, 162, "Restriktionsenzym", "lbl tiny")}
     </g>
     ${flow(228, 136, 260, 136, P.teal)}
     <g transform="translate(264 52)">
       <rect width="186" height="172" rx="14" class="panel-bg"/>
       ${label(93, 24, "Hybridplasmid", "lbl small strong")}
       <circle cx="93" cy="96" r="44" fill="none" stroke="${P.teal}" stroke-width="8"/>
       <path d="M93 52a44 44 0 0 1 44 44" fill="none" stroke="${P.red}" stroke-width="9"/>
       ${label(93, 100, "Zielgen", "lbl tiny strong")}
       ${label(93, 158, "Ligase + Markergen", "lbl tiny")}
     </g>
     ${flow(454, 136, 486, 136, P.green)}
     ${box(490, 52, 202, 172, P.green, "Transfer & GenTG", ["Bakterium: Humaninsulin", "Agrobacterium / Genkanone", "Herbizidresistenz prüfen", "Vorsorgeprinzip (GenTG)"])}
     ${labelBand(64, 244, 174, "Intronfreie cDNA", P.purple)}
     ${labelBand(278, 244, 182, "Vektor & Marker", P.teal)}
     ${labelBand(498, 244, 184, "Rot vs. Grün + Recht", P.green)}`,

  "bf13-pcr-gelelektrophorese": () =>
    `${box(48, 52, 274, 174, P.purple, "PCR im Thermocycler (2ⁿ)", ["1. Denaturierung: 95 °C (Trennung)", "2. Hybridisierung: 55–65 °C (Primer)", "3. Elongation: 72 °C (Taq-Pol.)", "→ 20 Zyklen = > 1 Mio. Kopien"])}
     ${flow(326, 136, 366, 136, P.blue)}
     <g transform="translate(370 52)">
       <rect width="320" height="174" rx="14" class="panel-bg"/>
       ${label(160, 24, "Agarose-Gelelektrophorese (− → +)", "lbl small strong")}
       <rect x="24" y="42" width="272" height="114" rx="8" fill="${P.blue}" fill-opacity=".1" stroke="${P.blue}" stroke-width="2"/>
       ${[
         [48, [58, 84, 114, 136], "Leiter"],
         [116, [66, 118], "Mutter"],
         [184, [84, 118], "Kind"],
         [248, [84, 132], "Vater"],
       ]
         .map(
           ([x, ys, lbl]) =>
             `${(ys as number[]).map((yy) => `<rect x="${(x as number) - 14}" y="${yy}" width="28" height="7" rx="3" fill="${P.purple}"/>`).join("")}${label(x as number, 150, lbl as string, "lbl tiny")}`,
         )
         .join("")}
     </g>
     ${labelBand(64, 244, 174, "Taq statt Helicase", P.purple)}
     ${labelBand(278, 244, 182, "Kurz läuft weiter", P.blue)}
     ${labelBand(498, 244, 184, "STR-Fingerabdruck", P.teal)}`,

  "bf13-dna-analytik-diagnostik": () =>
    `${box(48, 54, 198, 168, P.purple, "DNA-Analytik", ["Southern Blot + Sonde", "DNA-Chip (Microarray)", "paralleler Mutations-", "und Aktivitätstest"])}
     ${box(268, 54, 202, 168, P.blue, "PND & PID", ["NIPT: Blut (ohne Risiko)", "Chorion / Amniozentese", "(invasiv, sehr genau)", "PID: IVF + Ethikprüfung"])}
     ${box(492, 54, 200, 168, P.green, "GenDG-Schutz", ["Ärztliche Beratung", "Einwilligung zwingend", "Kein Versicherer-Zwang", "Recht auf Nichtwissen"])}
     ${labelBand(64, 244, 174, "Molekulare Sonden", P.purple)}
     ${labelBand(278, 244, 182, "Nicht-invasiv vs. invasiv", P.blue)}
     ${labelBand(498, 244, 184, "Selbstbestimmung", P.green)}`,

  "bf13-stammzellen-gentherapie": () =>
    `${box(48, 54, 202, 168, P.red, "Totipotent & ES", ["Zygote → ganzer Mensch", "ES-Zellen: pluripotent", "Embryo wird zerstört", "→ strenges Verbot (DE)"])}
     ${box(270, 54, 198, 168, P.green, "Adult & iPS", ["Knochenmarkspende", "iPS: reprogrammierte", "eigene Körperzellen", "→ ethisch unbedenklich"])}
     ${box(490, 54, 202, 168, P.purple, "Gentherapie", ["Somatisch: nur Patient,", "nicht vererbbar", "Keimbahn: vererbbar,", "in DE strikt verboten"])}
     ${labelBand(64, 244, 174, "Schutzstatus Embryo", P.red)}
     ${labelBand(278, 244, 182, "iPS als Alternative", P.green)}
     ${labelBand(498, 244, 184, "Somatisch vs. Keimbahn", P.purple)}`,

  "bf13-epigenetik": () =>
    `<g transform="translate(50 52)">
       <rect width="310" height="174" rx="14" class="panel-bg"/>
       ${label(155, 24, "Euchromatin (Gen EIN)", "lbl small strong")}
       ${[76, 156, 236].map((x) => `<circle cx="${x}" cy="96" r="22" fill="${P.green}" fill-opacity=".24" stroke="${P.green}" stroke-width="2.2"/><circle cx="${x}" cy="66" r="7" fill="${P.amber}"/>`).join("")}
       <path d="M36 96h238" stroke="${P.blue}" stroke-width="3.2"/>
       ${label(155, 148, "Acetylierung (Ac) → locker → Transkription", "lbl tiny")}
     </g>
     <g transform="translate(380 52)">
       <rect width="310" height="174" rx="14" class="panel-bg"/>
       ${label(155, 24, "Heterochromatin (Gen AUS)", "lbl small strong")}
       ${[112, 155, 198].map((x) => `<circle cx="${x}" cy="96" r="20" fill="${P.red}" fill-opacity=".22" stroke="${P.red}" stroke-width="2.2"/><circle cx="${x}" cy="68" r="6" fill="${P.purple}"/>`).join("")}
       <path d="M90 96h130" stroke="${P.ink}" stroke-width="4"/>
       ${label(155, 148, "DNA-Methylierung (−CH₃) → dicht → stumm", "lbl tiny")}
     </g>
     ${labelBand(64, 244, 174, "Gleiche DNA-Sequenz", P.green)}
     ${labelBand(278, 244, 182, "Zwillingsforschung", P.amber)}
     ${labelBand(498, 244, 184, "Reversibel (kein Lamarck)", P.purple)}`,

  "bf13-infektion-antibiotika": () =>
    `${box(46, 54, 188, 168, P.teal, "Bakterien", ["Prokaryoten", "Murein-Zellwand", "70S-Ribosomen", "✓ Antibiotika wirken"])}
     ${box(252, 54, 188, 168, P.red, "Viren", ["Kein Stoffwechsel", "Keine Zellwand", "Kaperung Wirtszelle", "✕ Antibiotika nutzlos"])}
     ${box(458, 54, 234, 168, P.amber, "Pilze, Parasiten & Resistenz", ["Chitinwand · Einzeller", "Fehleinnahme → Selektion", "resistenter Keime (MRSA)", "→ Diagnose & volle Dauer"])}
     ${labelBand(64, 244, 174, "Bakterielle Ziele", P.teal)}
     ${labelBand(278, 244, 182, "Virus braucht Hygiene", P.red)}
     ${labelBand(498, 244, 184, "Resistenz verhindern", P.amber)}`,

  "bf13-immunabwehr-spezifisch": () =>
    `${box(46, 54, 170, 168, P.amber, "Unspezifisch", ["Haut · Schleimhaut", "Makrophagen", "Antigenpräsentation", "auf MHC-II"])}
     ${flow(220, 136, 250, 136, P.purple)}
     ${box(254, 54, 152, 168, P.purple, "T-Helferzelle", ["Erkennt Fremd", "Steuert beide", "spezifischen", "Abwehrzweige"])}
     ${flow(410, 102, 444, 92, P.blue)}
     ${flow(410, 162, 444, 172, P.red)}
     <g transform="translate(448 52)">
       <rect width="244" height="78" rx="12" fill="${P.blue}" fill-opacity=".14" stroke="${P.blue}" stroke-width="2"/>
       ${antibody(34, 42, P.blue)}
       ${label(144, 32, "Humoral (B → Plasmaz.)", "lbl tiny strong")}
       ${label(144, 54, "Antikörper & Agglutination", "lbl tiny")}
       <rect y="94" width="244" height="78" rx="12" fill="${P.red}" fill-opacity=".14" stroke="${P.red}" stroke-width="2"/>
       ${label(122, 124, "Zellulär (T-Killerzellen)", "lbl tiny strong")}
       ${label(122, 146, "Beseitigt infizierte Zellen", "lbl tiny")}
     </g>
     ${labelBand(64, 244, 174, "Selbst vs. Fremd", P.amber)}
     ${labelBand(278, 244, 182, "Schaltstelle T-Helfer", P.purple)}
     ${labelBand(498, 244, 184, "Gedächtniszellen", P.blue)}`,

  "bf13-impfschutz-fehlreaktionen": () =>
    `<g transform="translate(48 50)">
       <rect width="326" height="176" rx="14" class="panel-bg"/>
       ${label(163, 24, "Aktive vs. passive Immunisierung", "lbl small strong")}
       <line x1="34" y1="150" x2="306" y2="150" class="axes"/>
       <path d="M40 144C74 140 94 102 124 108 160 116 196 42 238 48 272 54 292 64 302 68" fill="none" stroke="${P.green}" stroke-width="3.4" stroke-linecap="round"/>
       <path d="M40 54C74 68 112 118 164 146h136" fill="none" stroke="${P.blue}" stroke-width="3" stroke-dasharray="6 4" stroke-linecap="round"/>
       ${label(226, 40, "Aktiv (Gedächtnis)", "lbl tiny strong")}
       ${label(98, 66, "Passiv (Sofort)", "lbl tiny")}
     </g>
     ${box(394, 50, 298, 176, P.red, "Fehlreaktionen & Netz", ["Allergie: IgE → Histamin", "Autoimmun: z. B. Multiple Sklerose", "Transplantation: fremdes MHC", "AIDS (HIV) · Psychoneuroimmun."])}
     ${labelBand(64, 244, 174, "Herdenimmunität", P.green)}
     ${labelBand(278, 244, 182, "Sofort- vs. Langschutz", P.blue)}
     ${labelBand(498, 244, 184, "Wissen & Toleranz", P.red)}`,

  "bf13-assimilation-abiotik": () =>
    `<g transform="translate(48 50)">
       <rect width="318" height="176" rx="14" class="panel-bg"/>
       ${label(159, 24, "Toleranzkurve (Abiotik)", "lbl small strong")}
       <line x1="34" y1="146" x2="294" y2="146" class="axes"/>
       <path class="scene-curve" d="M44 144C96 144 114 48 164 48s68 96 120 96" fill="none" stroke="${P.green}" stroke-width="3.6"/>
       <rect x="128" y="48" width="72" height="98" fill="${P.green}" fill-opacity=".14"/>
       ${label(164, 100, "Präferenz", "lbl tiny strong")}${label(70, 162, "Min.", "lbl tiny")}${label(256, 162, "Max.", "lbl tiny")}
     </g>
     <g transform="translate(384 50)">
       <rect width="308" height="176" rx="14" class="panel-bg"/>
       ${label(154, 24, "Fotosynthese-Außenfaktoren", "lbl small strong")}
       <line x1="34" y1="146" x2="286" y2="146" class="axes"/>
       <path class="scene-curve" d="M40 140C84 104 134 74 274 72" fill="none" stroke="${P.amber}" stroke-width="3.2"/>
       <path class="scene-curve" d="M40 140C92 84 150 48 274 44" fill="none" stroke="${P.teal}" stroke-width="3.2"/>
       ${label(220, 92, "0,04 % CO₂", "lbl tiny")}${label(220, 62, "0,10 % CO₂", "lbl tiny strong")}
       ${label(154, 164, "6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂", "lbl tiny muted")}
     </g>
     ${labelBand(64, 244, 174, "Stenök = Bioindikator", P.green)}
     ${labelBand(278, 244, 182, "Lichtsättigung", P.amber)}
     ${labelBand(498, 244, 184, "Minimumfaktor", P.teal)}`,

  "bf13-biotik-parasiten": () =>
    `<g transform="translate(48 50)">
       <rect width="318" height="176" rx="14" class="panel-bg"/>
       ${label(159, 24, "Lotka-Volterra (Räuber & Beute)", "lbl small strong")}
       <line x1="30" y1="150" x2="292" y2="150" class="axes"/>
       <path class="scene-curve" d="M36 116C74 46 116 46 154 116S234 156 286 76" fill="none" stroke="${P.green}" stroke-width="3.2"/>
       <path class="scene-curve" d="M36 134C96 144 120 62 174 88S250 148 286 108" fill="none" stroke="${P.red}" stroke-width="3.2"/>
       ${label(98, 50, "Beute", "lbl tiny strong")}${label(190, 74, "Räuber (verzögert)", "lbl tiny strong")}
     </g>
     ${box(384, 50, 308, 176, P.purple, "Population, Symbiose & Malaria", ["Logistisches Wachstum bis Kapazität K", "r- vs. K-Strategen · Darmbakterien", "Plasmodium: Anopheles ↔ Mensch", "Schutz: Moskitonetz, Repellent, Proph."])}
     ${labelBand(64, 244, 174, "3 Lotka-Volterra-Regeln", P.green)}
     ${labelBand(278, 244, 182, "Dichteabhängig (K)", P.blue)}
     ${labelBand(498, 244, 184, "Parasitenschutz", P.purple)}`,

  "bf13-suesswassersee-kreislaeufe": () =>
    `<g transform="translate(48 50)">
       <rect width="336" height="176" rx="14" class="panel-bg"/>
       ${label(168, 24, "Energiepyramide (10-%-Regel)", "lbl small strong")}
       <rect x="44" y="130" width="248" height="30" rx="6" fill="${P.green}" fill-opacity=".32" stroke="${P.green}" stroke-width="2"/>
       ${label(168, 149, "Produzenten (10.000 kJ)", "lbl tiny strong")}
       <rect x="80" y="96" width="176" height="28" rx="6" fill="${P.teal}" fill-opacity=".3" stroke="${P.teal}" stroke-width="2"/>
       ${label(168, 114, "Primärkonsumenten (1.000 kJ)", "lbl tiny")}
       <rect x="116" y="64" width="104" height="26" rx="6" fill="${P.blue}" fill-opacity=".3" stroke="${P.blue}" stroke-width="2"/>
       ${label(168, 81, "Fische (100 kJ)", "lbl tiny")}
       <rect x="142" y="36" width="52" height="22" rx="6" fill="${P.red}" fill-opacity=".3" stroke="${P.red}" stroke-width="2"/>
       ${label(168, 51, "Hecht", "lbl tiny")}
     </g>
     ${box(400, 50, 292, 176, P.teal, "Stoffkreislauf & Nische", ["C-, N- & Wasserkreislauf geschlossen", "Destruenten → Mineralisation", "Konkurrenzausschluss → Einnischung", "Störung: Eutrophierung · Neobiota"])}
     ${labelBand(64, 244, 174, "Offener Energiefluss", P.green)}
     ${labelBand(278, 244, 182, "Stoffkreisläufe (C, N)", P.teal)}
     ${labelBand(498, 244, 184, "Ökologische Nische", P.blue)}`,

  "bf13-waldnutzung-ellenberg": () =>
    `<g transform="translate(48 52)">
       <rect width="206" height="172" rx="14" class="panel-bg"/>
       ${label(103, 24, "Fichten-Monokultur", "lbl small strong")}
       ${[44, 84, 124, 164].map((x) => `<path d="M${x} 136V58M${x - 16} 116l16-58 16 58Z" fill="${P.earth}" fill-opacity=".28" stroke="${P.earth}" stroke-width="2"/>`).join("")}
       ${label(103, 158, "Flachwurzler · Rohhumus", "lbl tiny muted")}
     </g>
     <g transform="translate(268 52)">
       <rect width="212" height="172" rx="14" class="panel-bg"/>
       ${label(106, 24, "Dauer- & Plenterwald", "lbl small strong")}
       <circle cx="56" cy="90" r="24" fill="${P.green}" fill-opacity=".3" stroke="${P.green}" stroke-width="2"/>
       <path d="M56 114v24" stroke="${P.earth}" stroke-width="4"/>
       <path d="M108 138V50M92 114l16-64 16 64Z" fill="${P.teal}" fill-opacity=".3" stroke="${P.teal}" stroke-width="2"/>
       <circle cx="162" cy="106" r="18" fill="${P.green}" fill-opacity=".35" stroke="${P.green}" stroke-width="2"/>
       <path d="M162 124v14" stroke="${P.earth}" stroke-width="3"/>
       ${label(106, 158, "Stufig · Tiefwurzler · Mull", "lbl tiny muted")}
     </g>
     ${box(494, 52, 198, 172, P.red, "Ellenberg & Schäden", ["L, T, F, R, N (1–9)", "Lametta / Storchennest", "Wildverbiss entmischt", "Borkenkäferkalamität"])}
     ${labelBand(64, 244, 174, "Risiko Monokultur", P.earth)}
     ${labelBand(278, 244, 182, "Stabiler Mischwald", P.green)}
     ${labelBand(498, 244, 184, "Schadensursachen", P.red)}`,

  "bf13-ozonschicht-luftschadstoffe": () =>
    `<g transform="translate(48 48)">
       <rect width="644" height="182" rx="14" class="panel-bg"/>
       <rect x="18" y="20" width="608" height="68" rx="10" fill="${P.blue}" fill-opacity=".16" stroke="${P.blue}" stroke-width="2"/>
       ${label(322, 44, "Stratosphäre (20–30 km): Ozonschicht schützt vor UV-B", "lbl small strong")}
       ${label(322, 68, "O₂ + O ⇌ O₃   |   FCKW → Cl· + O₃ → ClO· + O₂ (katalytischer Abbau)", "lbl tiny")}
       <rect x="18" y="102" width="608" height="64" rx="10" fill="${P.amber}" fill-opacity=".16" stroke="${P.amber}" stroke-width="2"/>
       ${label(322, 126, "Troposphäre (0–12 km): Bodennahe Luftschadstoffe & Immissionen", "lbl small strong")}
       ${label(322, 150, "Sommersmog-O₃ (aus NOₓ + Sonne) · CO (Hämoglobin) · Schwermetalle", "lbl tiny")}
     </g>
     ${labelBand(64, 246, 174, "UV-Schutzschild (O₃)", P.blue)}
     ${labelBand(278, 246, 182, "Cl·-Radikalkette", P.red)}
     ${labelBand(498, 246, 184, "Montreal & Filter", P.amber)}`,

  "bf13-gewaesserguete-saprobien": () =>
    `<g transform="translate(48 50)">
       <rect width="644" height="176" rx="14" class="panel-bg"/>
       ${label(322, 24, "Längsschnitt eines Flusses: Einleitung, Sauerstofftief & Selbstreinigung", "lbl small strong")}
       <line x1="42" y1="146" x2="612" y2="146" class="axes"/>
       <path d="M46 58h90C180 62 206 134 268 134 344 134 420 74 606 66" fill="none" stroke="${P.blue}" stroke-width="3.6" stroke-linecap="round"/>
       <path d="M46 136h90l42-78C236 60 330 124 606 132" fill="none" stroke="${P.red}" stroke-width="3" stroke-dasharray="6 4" stroke-linecap="round"/>
       ${label(92, 48, "O₂ hoch (Kl. I)", "lbl tiny strong")}${label(256, 52, "BSB₅ hoch (1 EGW = 60 g/d)", "lbl tiny strong")}${label(510, 56, "Selbstreinigung (Kl. II)", "lbl tiny strong")}
       ${label(268, 162, "Tubifex · Zuckmückenlarve", "lbl tiny muted")}${label(92, 162, "Steinfliegenlarve", "lbl tiny muted")}
     </g>
     ${labelBand(64, 244, 174, "BSB₅ & EGW", P.red)}
     ${labelBand(278, 244, 182, "Saprobienindex", P.blue)}
     ${labelBand(498, 244, 184, "3-stufige Kläranlage", P.teal)}`,

  "bf13-landbau-gewaesserschutz": () =>
    `${box(48, 54, 200, 168, P.green, "Ökologischer Landbau", ["Weite Fruchtfolge", "Leguminosen (N₂-Fix.)", "Gründüngung", "Geschlossene Kreisläufe"])}
     ${box(270, 54, 200, 168, P.red, "Belastungsrisiken", ["Nitrat > 50 mg/L", "NH₃, CH₄, N₂O (Luft)", "Pestizid-Abschwemmung", "Intensive Tierhaltung"])}
     ${box(492, 54, 200, 168, P.blue, "Schutz & Gesetze", ["Nₘᵢₙ-Bedarfsdüngung", "Randstreifen · Mulchsaat", "WHG · Düngeverordnung", "Naturschutzgesetz"])}
     ${labelBand(64, 244, 174, "Biologische N-Düngung", P.green)}
     ${labelBand(278, 244, 182, "Grundwasser & Luft", P.red)}
     ${labelBand(498, 244, 184, "WHG & DüV", P.blue)}`,

  "bf13-neobiota-lebensraeume": () =>
    `${box(48, 54, 206, 168, P.green, "Anthropogene Lebensräume", ["Feuchtwiese · Magerrasen", "Hohes Licht · mager", "Seltene Arten schützen", "Pflege: späte Mahd"])}
     ${box(274, 54, 198, 168, P.red, "Drüsiges Springkraut", ["Neophyt aus Himalaya", "Tausende Schleudersamen", "Verdrängt Uferflora", "→ Winter-Ufererosion"])}
     ${box(492, 54, 200, 168, P.amber, "Kamberkrebs", ["Neozoon (Nordamerika)", "Konkurrenzstark", "Überträgt Krebspest", "→ bedroht Edelkrebs"])}
     ${labelBand(64, 244, 174, "Kulturlandschaft pflegen", P.green)}
     ${labelBand(278, 244, 182, "Invasiver Neophyt", P.red)}
     ${labelBand(498, 244, 184, "Invasives Neozoon", P.amber)}`,

  "bf13-heilpflanzen-systematik": () =>
    `${box(48, 54, 198, 168, P.amber, "Asteraceae & Lamiaceae", ["Körbchen: Kamille,", "Löwenzahn", "4-kantig & Lippe:", "Thymian, Salbei, Melisse"])}
     ${box(268, 54, 202, 168, P.green, "Weitere & Standorte", ["Hirtentäschel (Kreuz)", "Frauenmantel (Rose)", "Brennnessel (Stickstoff)", "Lungenkraut (Laubwald)"])}
     ${box(492, 54, 200, 168, P.red, "Wirkung & Vorsicht", ["Ätherische Öle · Bitter-", "Gerb- & Schleimstoffe", "Fingerhut: hochgiftig!", "Dolden: Schierling!"])}
     ${labelBand(64, 244, 174, "Familienmerkmale", P.amber)}
     ${labelBand(278, 244, 182, "Standort → Fundort", P.green)}
     ${labelBand(498, 244, 184, "Dosis & Bestimmung", P.red)}`,
};

export function renderScene(
  id: string,
  title: string,
  parts: ExplorerPart[],
  activeIndex: number,
): string {
  const safeIndex = Math.max(0, Math.min(parts.length - 1, activeIndex));
  const body = SCENES[id]?.() ?? SCENES["bf13-modelle-erkenntnisweg"]();
  const xs = [110, 290, 470, 646];
  const spots = parts
    .slice(0, 4)
    .map((part, index) =>
      hotSpot(index, safeIndex, escNum(xs[index] ?? 110 + index * 170), part.label),
    )
    .join("");
  return svg(
    740,
    370,
    title,
    `${panel(6, 6, 728, 358)}
     <g class="bio-scene" data-scene="${id}">
       ${label(370, 32, title, "lbl small strong")}
       ${body}
     </g>
     <line x1="36" y1="282" x2="704" y2="282" class="guide"/>
     ${spots}`,
  );
}
