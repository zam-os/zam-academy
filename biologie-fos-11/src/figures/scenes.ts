import type { ExplorerPart } from "./draw";
import { expGroup, label, P, panel, svg } from "./draw";

const escNum = (value: number) => Math.round(value * 10) / 10;

const flow = (x1: number, y1: number, x2: number, y2: number, color: string, cls = "scene-flow") =>
  `<g class="${cls}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round">
    <path d="M${x1} ${y1} C${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}"/>
    <circle cx="${x2}" cy="${y2}" r="5" fill="${color}" stroke="none"/>
  </g>`;

const labelBand = (x: number, y: number, width: number, text: string, color: string) =>
  `<rect x="${x}" y="${y}" width="${width}" height="24" rx="12" fill="${color}" fill-opacity=".16" stroke="${color}" stroke-width="1.5"/>
   ${label(x + width / 2, y + 16, text, "lbl tiny strong")}`;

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

const antibody = (x: number, y: number, color: string = P.blue, cls = "") =>
  `<g transform="translate(${x} ${y})"><g class="${cls}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round">
    <path d="M0 16V0M0 0l-12-13M0 0l12-13M-12-13l-7-8M12-13l7-8"/>
  </g></g>`;

const bacterium = (x: number, y: number, color: string, cls = "") =>
  `<g transform="translate(${x} ${y}) rotate(-14)"><g class="${cls}">
    <rect x="-24" y="-10" width="48" height="20" rx="10" fill="${color}" fill-opacity=".26" stroke="${color}" stroke-width="2.2"/>
    <path d="M-14 -1c7-6 18 6 27-2" stroke="${color}" stroke-width="2" fill="none"/>
    <line x1="-32" y1="0" x2="-24" y2="0" stroke="${color}" stroke-width="1.8"/>
    <line x1="24" y1="0" x2="32" y2="0" stroke="${color}" stroke-width="1.8"/>
  </g></g>`;

const virus = (x: number, y: number, color: string, cls = "") =>
  `<g transform="translate(${x} ${y})"><g class="${cls}">
    <circle r="17" fill="${color}" fill-opacity=".25" stroke="${color}" stroke-width="2.2"/>
    <circle r="5" fill="${color}" fill-opacity=".75"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      const x1 = escNum(Math.cos(a) * 17);
      const y1 = escNum(Math.sin(a) * 17);
      const x2 = escNum(Math.cos(a) * 26);
      const y2 = escNum(Math.sin(a) * 26);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2"/><circle cx="${x2}" cy="${y2}" r="2.8" fill="${color}"/>`;
    }).join("")}
  </g></g>`;

/* ---------- LB 1: Denk- und Arbeitsweisen ---------- */

const basiskonzepte = () =>
  `<g transform="translate(86 58)">
    <rect width="168" height="162" rx="22" fill="${P.blue}" fill-opacity=".14" stroke="${P.blue}" stroke-width="3"/>
    <ellipse cx="84" cy="82" rx="54" ry="30" fill="var(--surface)" stroke="${P.purple}" stroke-width="2.6"/>
    <path d="M40 82c14-18 22 18 36 0s22-18 36 0 12 18 16 0" fill="none" stroke="${P.purple}" stroke-width="2.4"/>
    ${label(84, 30, "Schema-Modell", "lbl tiny strong")}
  </g>
  ${flow(264, 138, 326, 138, P.amber)}
  <g transform="translate(336 58)">
    <rect width="150" height="162" rx="16" class="panel-bg" stroke-width="2"/>
    <circle cx="75" cy="56" r="26" fill="${P.green}" fill-opacity=".22" stroke="${P.green}" stroke-width="2.5"/>
    <circle cx="75" cy="56" r="10" fill="${P.green}"/>
    <path d="M36 122h78M36 142h58" stroke="${P.ink}" stroke-width="3"/>
    ${label(75, 22, "System & Grenze", "lbl tiny strong")}
  </g>
  <g transform="translate(508 58)">
    <rect width="164" height="162" rx="16" fill="${P.stone}" fill-opacity=".2" stroke="${P.ink}" stroke-width="2.5"/>
    ${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${48 + (i % 2) * 56}" cy="${56 + Math.floor(i / 2) * 38}" rx="28" ry="15" fill="${P.ink}" fill-opacity=".14" stroke="${P.ink}" stroke-width="1.5"/>`).join("")}
    ${label(82, 24, "EM-Realaufnahme", "lbl tiny strong")}
  </g>
  ${labelBand(68, 244, 194, "Struktur & Funktion", P.blue)}
  ${labelBand(280, 244, 168, "Systemebenen", P.amber)}
  ${labelBand(468, 244, 196, "Modell vs. Realität", P.purple)}`;

const erkenntnisweg = () =>
  `<g transform="translate(64 62)">
    <circle cx="56" cy="56" r="42" fill="${P.sky}" stroke="${P.amber}" stroke-width="3.5"/>
    <path d="M84 86l38 38" stroke="${P.amber}" stroke-width="11" stroke-linecap="round"/>
    <circle cx="56" cy="56" r="14" fill="${P.teal}" fill-opacity=".35" stroke="${P.teal}" stroke-width="2"/>
  </g>
  ${flow(190, 120, 250, 120, P.amber)}
  <g transform="translate(262 60)">
    <rect width="176" height="132" rx="14" fill="var(--surface)" stroke="${P.blue}" stroke-width="2.5"/>
    <text x="88" y="34" class="lbl small strong" text-anchor="middle">Wenn UV steigt,</text>
    <text x="88" y="56" class="lbl small strong" text-anchor="middle">dann ändert AV …</text>
    <path d="M26 88h124" class="guide"/>
    <text x="88" y="112" class="lbl tiny muted" text-anchor="middle">falsifizierbar &amp; messbar</text>
  </g>
  ${flow(446, 120, 502, 120, P.green)}
  <g transform="translate(514 54)">
    <rect width="154" height="148" rx="14" class="panel-bg"/>
    <line x1="20" y1="122" x2="134" y2="122" class="axes"/>
    <line x1="20" y1="28" x2="20" y2="122" class="axes"/>
    <path class="scene-curve" d="M28 112C54 102 74 58 124 44" fill="none" stroke="${P.green}" stroke-width="4.5"/>
    <path d="M104 42l24 8m-24 8l24-16" stroke="${P.red}" stroke-width="2.5"/>
    ${label(77, 22, "Gültigkeitsbereich", "lbl tiny strong")}
  </g>
  ${labelBand(54, 244, 152, "Beobachtung", P.amber)}
  ${labelBand(228, 244, 198, "Prüfbare Hypothese", P.blue)}
  ${labelBand(454, 244, 206, "Test & Vorläufigkeit", P.green)}`;

const experimentValiditaet = () =>
  `<g transform="translate(68 48)">
    <path d="M40 16v58l-28 66q-6 18 14 22h84q20-4 14-22l-28-66V16" fill="${P.sky}" fill-opacity=".65" stroke="${P.blue}" stroke-width="3"/>
    <path d="M24 114q44-16 88 0l10 28H14Z" fill="${P.teal}" fill-opacity=".42"/>
    <circle class="scene-bubble scene-delay-1" cx="50" cy="128" r="5" fill="${P.teal}"/>
    <circle class="scene-bubble scene-delay-2" cx="82" cy="122" r="4" fill="${P.teal}"/>
    <path d="M32 16h72" stroke="${P.ink}" stroke-width="3"/>
    ${label(68, 184, "Testansatz", "lbl tiny strong")}
  </g>
  <g transform="translate(248 48)">
    <path d="M40 16v58l-28 66q-6 18 14 22h84q20-4 14-22l-28-66V16" fill="var(--surface)" stroke="${P.ink}" stroke-width="2.6"/>
    <path d="M24 126h88l10 16H14Z" fill="${P.stone}" fill-opacity=".28"/>
    <path d="M32 16h72" stroke="${P.ink}" stroke-width="3"/>
    ${label(68, 184, "Kontrolle", "lbl tiny strong")}
  </g>
  ${flow(384, 128, 444, 128, P.amber)}
  <g transform="translate(456 54)">
    <rect width="206" height="164" rx="14" class="panel-bg"/>
    ${[0, 1, 2].map((i) => `<line x1="22" y1="${42 + i * 38}" x2="184" y2="${42 + i * 38}" class="guide"/><circle cx="32" cy="${42 + i * 38}" r="7" fill="${i === 1 ? P.red : P.green}"/><text x="50" y="${46 + i * 38}" class="lbl tiny">${i === 0 ? "1 Variable geändert" : i === 1 ? "Undichter Stopfen!" : "3× Wasserbad-Parallelen"}</text>`).join("")}
  </g>
  ${labelBand(68, 246, 178, "Test & Kontrolle", P.blue)}
  ${labelBand(268, 246, 178, "Fehlerquelle finden", P.red)}
  ${labelBand(468, 246, 186, "Valides Design", P.green)}`;

const quellenFpa = () =>
  `<g transform="translate(72 48)">
    <rect width="160" height="176" rx="12" class="panel-bg" stroke-width="2"/>
    <path d="M0 28h160" stroke="${P.blue}" stroke-width="3"/>
    <circle cx="20" cy="14" r="4" fill="${P.red}"/><circle cx="34" cy="14" r="4" fill="${P.amber}"/>
    ${[0, 1, 2, 3].map((i) => `<line x1="20" y1="${56 + i * 24}" x2="${140 - i * 10}" y2="${56 + i * 24}" class="guide" stroke-width="6"/>`).join("")}
    <path d="M108 134l12 12 22-26" fill="none" stroke="${P.green}" stroke-width="5" stroke-linecap="round"/>
  </g>
  ${flow(244, 134, 294, 134, P.teal)}
  <g transform="translate(306 54)">
    <rect width="154" height="164" rx="14" fill="${P.teal}" fill-opacity=".14" stroke="${P.teal}" stroke-width="2.5"/>
    <text x="77" y="40" class="lbl small strong" text-anchor="middle">fpA-Betrieb</text>
    <text x="77" y="70" class="lbl tiny" text-anchor="middle">4 °C Kühlung</text>
    <text x="77" y="92" class="lbl tiny" text-anchor="middle">Hygiene &amp; pH</text>
    <text x="77" y="114" class="lbl tiny" text-anchor="middle">Biogasanlage</text>
    <text x="77" y="138" class="lbl tiny muted" text-anchor="middle">→ Zellgesetz</text>
  </g>
  ${flow(472, 134, 520, 134, P.amber)}
  <g transform="translate(596 90)">
    <path d="M0 0v92M-56 0h112" stroke="${P.ink}" stroke-width="3.5"/>
    <path d="M-56 0l-16 44h32Z M56 0l-16 44h32Z" fill="${P.amber}" fill-opacity=".3" stroke="${P.amber}" stroke-width="2"/>
    <circle cx="0" cy="0" r="8" fill="${P.amber}"/>
    ${label(0, 114, "Abwägen", "lbl tiny strong")}
  </g>
  ${labelBand(68, 244, 174, "Quelle & Beleg", P.blue)}
  ${labelBand(286, 244, 182, "fpA-Erklärung", P.teal)}
  ${labelBand(506, 244, 162, "Gesundheitsurteil", P.amber)}`;

/* ---------- LB 2: Grundlagen der Evolution ---------- */

const kennzeichenLeben = () =>
  `<g transform="translate(158 140)">
    <circle r="68" fill="${P.green}" fill-opacity=".14" stroke="${P.green}" stroke-width="3"/>
    <circle r="22" fill="${P.green}" fill-opacity=".35" stroke="${P.green}" stroke-width="2"/>
    ${label(0, 5, "Zelle", "lbl tiny strong")}
    ${[
      [-76, -68, "Stoffwechsel"],
      [76, -68, "Reizbarkeit"],
      [-94, 0, "Bewegung"],
      [94, 0, "Wachstum"],
      [0, 92, "Vermehrung & Erbe"],
    ].map(([x, y, txt]) => `<rect x="${Number(x) - 50}" y="${Number(y) - 14}" width="100" height="24" rx="12" fill="var(--surface)" stroke="${P.green}" stroke-width="1.6"/>${label(Number(x), Number(y) + 2, String(txt), "lbl tiny")}`).join("")}
  </g>
  <line x1="364" y1="36" x2="364" y2="254" stroke="${P.line}" stroke-dasharray="6 6" stroke-width="2"/>
  <g transform="translate(534 128)">
    <rect x="-126" y="-82" width="252" height="164" rx="16" fill="${P.red}" fill-opacity=".1" stroke="${P.red}" stroke-width="2.5"/>
    ${virus(-50, -10, P.red, "scene-microbe")}
    <text x="58" y="-22" class="lbl small strong" text-anchor="middle">Virus</text>
    <text x="58" y="4" class="lbl tiny" text-anchor="middle">✗ keine Zelle</text>
    <text x="58" y="24" class="lbl tiny" text-anchor="middle">✗ kein eigener</text>
    <text x="58" y="40" class="lbl tiny" text-anchor="middle">Stoffwechsel</text>
    <text x="58" y="62" class="lbl tiny strong" text-anchor="middle">✓ braucht Wirt</text>
  </g>
  ${labelBand(68, 246, 232, "6 Kennzeichen des Lebens", P.green)}
  ${labelBand(436, 246, 200, "Grenzfall Virus", P.red)}`;

const taxonomieStammbaum = () =>
  `<g transform="translate(52 44)">
    ${["Domäne", "Reich", "Stamm", "Klasse", "Ordnung", "Familie", "Gattung", "Art"].map((rank, i) => {
      const w = 236 - i * 20;
      const x = (236 - w) / 2;
      const y = i * 25;
      return `<rect x="${x}" y="${y}" width="${w}" height="21" rx="6" fill="${i < 2 ? P.amber : i < 5 ? P.blue : P.green}" fill-opacity="${0.22 + i * 0.05}" stroke="${P.ink}" stroke-width="1.2"/>
        ${label(118, y + 14, rank, "lbl tiny strong")}`;
    }).join("")}
  </g>
  <line x1="312" y1="36" x2="312" y2="256" stroke="${P.line}" stroke-width="1.5" stroke-dasharray="5 5"/>
  <g transform="translate(334 44)">
    <rect width="342" height="192" rx="14" class="panel-bg"/>
    <path d="M28 156L112 118M112 118L178 148M112 118L158 78M158 78L232 104M158 78L206 36M206 36L248 20M206 36L248 54" fill="none" stroke="${P.green}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="28" cy="156" r="6" fill="${P.ink}"/>
    <circle cx="112" cy="118" r="5" fill="${P.green}"/>
    <circle cx="158" cy="78" r="5" fill="${P.green}"/>
    <circle cx="206" cy="36" r="5" fill="${P.green}"/>
    ${label(182, 168, "Fische", "lbl tiny")}
    ${label(238, 122, "Amphibien", "lbl tiny")}
    ${label(256, 24, "Vögel", "lbl tiny strong", "start")}
    ${label(256, 58, "Reptilien", "lbl tiny", "start")}
    ${label(102, 36, "Säuger", "lbl tiny strong")}
    <path d="M112 118L102 50" fill="none" stroke="${P.blue}" stroke-width="3"/>
  </g>
  ${labelBand(68, 250, 210, "8 Rangstufen", P.blue)}
  ${labelBand(384, 250, 244, "Verwandtschaft im Stammbaum", P.green)}`;

const evolutionArtbildung = () =>
  `<g transform="translate(56 46)">
    <rect width="176" height="172" rx="14" class="panel-bg"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${46 + (i % 3) * 42}" cy="${56 + Math.floor(i / 3) * 52}" r="14" fill="${i % 2 === 0 ? P.amber : P.earth}" fill-opacity=".75" stroke="${P.ink}" stroke-width="2"/>`).join("")}
    ${label(88, 28, "1. Variabilität", "lbl tiny strong")}
  </g>
  ${flow(242, 130, 284, 130, P.amber)}
  <g transform="translate(292 46)">
    <rect width="150" height="172" rx="14" class="panel-bg"/>
    <path d="M75 34L44 152h62Z" fill="${P.earth}" fill-opacity=".35" stroke="${P.earth}" stroke-width="3"/>
    <circle cx="32" cy="86" r="12" fill="${P.amber}"/>
    <circle cx="118" cy="116" r="12" fill="${P.blue}"/>
    ${label(75, 28, "2. Barriere", "lbl tiny strong")}
  </g>
  ${flow(452, 130, 492, 130, P.green)}
  <g transform="translate(502 46)">
    <rect width="170" height="172" rx="14" class="panel-bg"/>
    <circle cx="52" cy="96" r="24" fill="${P.amber}" fill-opacity=".32" stroke="${P.amber}" stroke-width="2.5"/>
    <circle cx="120" cy="96" r="24" fill="${P.blue}" fill-opacity=".32" stroke="${P.blue}" stroke-width="2.5"/>
    <line x1="86" y1="62" x2="86" y2="140" stroke="${P.red}" stroke-width="3" stroke-dasharray="5 4"/>
    ${label(85, 28, "3. Art A ≠ Art B", "lbl tiny strong")}
  </g>
  ${labelBand(68, 244, 152, "Erbliche Vielfalt", P.amber)}
  ${labelBand(286, 244, 162, "Isolation & Auslese", P.earth)}
  ${labelBand(498, 244, 178, "Neue Arten", P.blue)}`;

/* ---------- LB 3: Cytologie ---------- */

const procyteEucyte = () =>
  `<g transform="translate(60 54)">
    <rect width="248" height="168" rx="46" fill="${P.teal}" fill-opacity=".16" stroke="${P.teal}" stroke-width="3.5"/>
    <path d="M58 78c18-30 46 32 66-2s44-24 62 6" fill="none" stroke="${P.teal}" stroke-width="3"/>
    <circle cx="196" cy="54" r="11" fill="none" stroke="${P.amber}" stroke-width="2.6"/>
    <circle cx="80" cy="128" r="4" fill="${P.ink}"/><circle cx="112" cy="134" r="4" fill="${P.ink}"/><circle cx="148" cy="126" r="4" fill="${P.ink}"/>
    <path d="M-24 84Q-8 66 0 84" fill="none" stroke="${P.teal}" stroke-width="2.5"/>
    ${label(124, 24, "Procyte (1–5 µm)", "lbl small strong")}
    ${label(124, 154, "Nucleoid + Plasmid + 70S", "lbl tiny muted")}
  </g>
  <g transform="translate(362 34)">
    <rect width="308" height="202" rx="34" fill="${P.blue}" fill-opacity=".12" stroke="${P.blue}" stroke-width="3.5"/>
    <circle cx="114" cy="96" r="46" fill="${P.purple}" fill-opacity=".24" stroke="${P.purple}" stroke-width="3"/>
    <circle cx="114" cy="96" r="14" fill="${P.purple}" fill-opacity=".6"/>
    <ellipse cx="230" cy="70" rx="32" ry="18" fill="${P.red}" fill-opacity=".22" stroke="${P.red}" stroke-width="2.2"/>
    <rect x="192" y="114" width="66" height="36" rx="10" fill="${P.green}" fill-opacity=".22" stroke="${P.green}" stroke-width="2"/>
    ${label(154, 22, "Eucyte (10–100 µm)", "lbl small strong")}
    ${label(114, 168, "Zellkern", "lbl tiny strong")}
    ${label(230, 174, "Organellen", "lbl tiny strong")}
  </g>
  ${labelBand(68, 248, 224, "ohne Kernhülle (Kokke/Bazillus)", P.teal)}
  ${labelBand(390, 248, 246, "kompartimentiert mit Zellkern", P.blue)}`;

const mikroskopieOrganellen = () =>
  `<g transform="translate(48 48)">
    <rect width="286" height="174" rx="14" class="panel-bg"/>
    ${label(143, 24, "Auflösung & Größenbereich", "lbl small strong")}
    <rect x="24" y="48" width="238" height="18" rx="9" fill="${P.blue}" fill-opacity=".24" stroke="${P.blue}" stroke-width="1.5"/>
    ${label(143, 61, "Lichtmikroskop: ≥ 200 nm (Zellkern, Chloroplast)", "lbl tiny")}
    <rect x="24" y="84" width="238" height="18" rx="9" fill="${P.purple}" fill-opacity=".24" stroke="${P.purple}" stroke-width="1.5"/>
    ${label(143, 97, "Elektronenmikroskop: < 1 nm (Ribosom, Membran)", "lbl tiny")}
    <line x1="24" y1="132" x2="262" y2="132" class="axes"/>
    <circle cx="52" cy="132" r="5" fill="${P.purple}"/>${label(52, 156, "8 nm", "lbl tiny")}
    <circle cx="116" cy="132" r="5" fill="${P.purple}"/>${label(116, 156, "25 nm", "lbl tiny")}
    <circle cx="182" cy="132" r="5" fill="${P.blue}"/>${label(182, 156, "5 µm", "lbl tiny")}
    <circle cx="240" cy="132" r="5" fill="${P.green}"/>${label(240, 156, "50 µm", "lbl tiny")}
  </g>
  <g transform="translate(362 48)">
    <rect width="144" height="174" rx="44" fill="${P.red}" fill-opacity=".1" stroke="${P.red}" stroke-width="2.5"/>
    <circle cx="72" cy="72" r="24" fill="${P.purple}" fill-opacity=".28" stroke="${P.purple}" stroke-width="2"/>
    <ellipse cx="72" cy="128" rx="28" ry="14" fill="${P.red}" fill-opacity=".24" stroke="${P.red}" stroke-width="1.8"/>
    ${label(72, 24, "Tierzelle", "lbl tiny strong")}
  </g>
  <g transform="translate(524 48)">
    <rect width="148" height="174" rx="14" fill="${P.green}" fill-opacity=".14" stroke="${P.green}" stroke-width="5"/>
    <rect x="24" y="36" width="100" height="84" rx="26" fill="${P.sky}" stroke="${P.blue}" stroke-width="2"/>
    <circle cx="48" cy="144" r="14" fill="${P.purple}" fill-opacity=".35" stroke="${P.purple}" stroke-width="2"/>
    <ellipse cx="102" cy="144" rx="18" ry="10" fill="${P.green}" fill-opacity=".6" stroke="${P.green}" stroke-width="2"/>
    ${label(74, 24, "Pflanzenzelle", "lbl tiny strong")}
  </g>
  ${labelBand(68, 244, 244, "LM vs. EM Auflösung", P.purple)}
  ${labelBand(362, 244, 310, "Zellwand · Vakuole · Chloroplast", P.green)}`;

const biomembranKompartiment = () =>
  `<g transform="translate(38 26)">
    ${Array.from({ length: 13 }, (_, i) => {
      const x = 24 + i * 36;
      return i === 4 || i === 9 ? "" :
        `<circle cx="${x}" cy="52" r="10" fill="${P.blue}" fill-opacity=".68" stroke="${P.ink}" stroke-width="1.4"/>
         <path d="M${x - 4} 62v26M${x + 4} 62v26M${x - 4} 110v26M${x + 4} 110v26" stroke="${P.amber}" stroke-width="2.4"/>
         <circle cx="${x}" cy="146" r="10" fill="${P.blue}" fill-opacity=".68" stroke="${P.ink}" stroke-width="1.4"/>`;
    }).join("")}
    <rect x="149" y="34" width="38" height="128" rx="14" fill="${P.teal}" fill-opacity=".28" stroke="${P.teal}" stroke-width="3"/>
    <rect x="326" y="34" width="44" height="128" rx="14" fill="${P.purple}" fill-opacity=".28" stroke="${P.purple}" stroke-width="3"/>
    <path class="scene-flow" d="M168 18v156" stroke="${P.teal}" stroke-width="4" fill="none"/>
    <path class="scene-flow scene-delay-2" d="M348 174V18" stroke="${P.purple}" stroke-width="4" fill="none"/>
    ${label(168, 192, "Tunnel (passiv)", "lbl tiny strong")}
    ${label(348, 192, "Carrier / ATP (aktiv)", "lbl tiny strong")}
    ${label(574, 58, "Kompartimente", "lbl small strong")}
    <rect x="514" y="72" width="120" height="66" rx="14" fill="${P.green}" fill-opacity=".16" stroke="${P.green}" stroke-width="2"/>
    ${label(574, 110, "getrennte Räume", "lbl tiny")}
  </g>
  ${labelBand(62, 248, 224, "Phospholipid-Doppelschicht", P.blue)}
  ${labelBand(312, 248, 214, "Passiv vs. Sym-/Antiport", P.purple)}`;

const osmoseScene = () =>
  `<g transform="translate(52 46)">
    <rect width="174" height="172" rx="14" fill="${P.green}" fill-opacity=".12" stroke="${P.green}" stroke-width="4.5"/>
    <rect x="10" y="34" width="154" height="128" rx="16" fill="${P.blue}" fill-opacity=".35" stroke="${P.blue}" stroke-width="2.5"/>
    ${label(87, 24, "Hypotonisch", "lbl small strong")}
    ${label(87, 102, "Voller Turgor", "lbl tiny strong")}
  </g>
  <g transform="translate(268 46)">
    <rect width="174" height="172" rx="14" fill="${P.green}" fill-opacity=".12" stroke="${P.green}" stroke-width="4.5"/>
    <rect x="18" y="42" width="138" height="114" rx="18" fill="${P.blue}" fill-opacity=".24" stroke="${P.blue}" stroke-width="2.2"/>
    ${label(87, 24, "Isotonisch", "lbl small strong")}
    ${label(87, 102, "Gleichgewicht", "lbl tiny strong")}
  </g>
  <g transform="translate(484 46)">
    <rect width="174" height="172" rx="14" fill="${P.green}" fill-opacity=".12" stroke="${P.green}" stroke-width="4.5"/>
    <path d="M38 56q49 20 98 0q-18 46 0 92q-49-20-98 0q18-46 0-92Z" fill="${P.red}" fill-opacity=".22" stroke="${P.red}" stroke-width="2.6"/>
    <circle class="scene-particle" cx="152" cy="96" r="5" fill="${P.blue}"/>
    ${label(87, 24, "Hypertonisch", "lbl small strong")}
    ${label(87, 104, "Plasmolyse", "lbl tiny strong")}
  </g>
  ${labelBand(68, 244, 152, "Wassereinstrom", P.blue)}
  ${labelBand(282, 244, 152, "Netto = 0", P.teal)}
  ${labelBand(492, 244, 174, "Wasserverlust (hyperton.)", P.red)}`;

/* ---------- LB 4: Mikrobiologie ---------- */

const bakterienVermehrung = () =>
  `<g transform="translate(64 50)">
    <rect width="268" height="170" rx="14" class="panel-bg"/>
    <line x1="30" y1="142" x2="246" y2="142" class="axes"/>
    <line x1="30" y1="26" x2="30" y2="142" class="axes"/>
    <path class="scene-curve" d="M34 136H68C98 134 116 42 152 38h78" fill="none" stroke="${P.teal}" stroke-width="4.5"/>
    ${label(52, 156, "Lag", "lbl tiny")}
    ${label(116, 156, "Log (2ⁿ)", "lbl tiny strong")}
    ${label(198, 156, "Stationär", "lbl tiny")}
    ${label(138, 22, "Wachstumskurve", "lbl tiny strong")}
  </g>
  <g transform="translate(364 50)">
    <rect width="300" height="170" rx="14" class="panel-bg"/>
    ${bacterium(82, 92, P.teal, "scene-microbe")}
    ${bacterium(222, 92, P.blue, "scene-microbe scene-delay-2")}
    <line x1="114" y1="92" x2="190" y2="92" stroke="${P.amber}" stroke-width="4"/>
    <circle class="scene-particle" cx="152" cy="92" r="8" fill="${P.amber}"/>
    ${label(150, 26, "Konjugation über Sexpilus", "lbl tiny strong")}
    ${label(150, 146, "Plasmidtransfer → Resistenz / Variabilität", "lbl tiny muted")}
  </g>
  ${labelBand(86, 244, 214, "Spaltung & Exponentiell", P.teal)}
  ${labelBand(396, 244, 236, "Plasmidtransfer & Mutation", P.amber)}`;

const autotrophHeterotroph = () =>
  `<g transform="translate(64 56)">
    <rect width="220" height="156" rx="16" fill="${P.green}" fill-opacity=".16" stroke="${P.green}" stroke-width="3"/>
    ${label(110, 34, "Autotroph (Produzent)", "lbl small strong")}
    ${label(110, 68, "CO₂ + H₂O + Licht / chem. E", "lbl tiny")}
    ${label(110, 102, "→ Glucose + O₂", "lbl tiny strong")}
  </g>
  <g transform="translate(432 56)">
    <rect width="220" height="156" rx="16" fill="${P.amber}" fill-opacity=".16" stroke="${P.amber}" stroke-width="3"/>
    ${label(110, 34, "Heterotroph (Verwerter)", "lbl small strong")}
    ${label(110, 68, "Organische Biomasse + O₂", "lbl tiny")}
    ${label(110, 102, "→ ATP + CO₂ + Mineralstoffe", "lbl tiny strong")}
  </g>
  ${flow(294, 96, 422, 96, P.green)}
  ${flow(422, 168, 294, 168, P.amber, "scene-flow scene-delay-2")}
  ${label(358, 80, "Biomasse + O₂", "lbl tiny strong")}
  ${label(358, 194, "CO₂ + Mineralstoffe", "lbl tiny strong")}
  ${labelBand(78, 244, 194, "Aufbau aus Anorganik", P.green)}
  ${labelBand(442, 244, 200, "Remineralisierung", P.amber)}`;

const mikrobenBiotech = () =>
  `<g transform="translate(56 48)">
    <rect width="176" height="172" rx="14" class="panel-bg"/>
    ${label(88, 26, "Wachstumsfaktoren", "lbl tiny strong")}
    <path d="M22 138Q88 28 154 138" fill="none" stroke="${P.teal}" stroke-width="4"/>
    ${label(42, 154, "Psychro", "lbl tiny")}
    ${label(88, 154, "Meso", "lbl tiny strong")}
    ${label(138, 154, "Thermo", "lbl tiny")}
  </g>
  <g transform="translate(268 48)">
    <rect width="178" height="172" rx="14" fill="${P.amber}" fill-opacity=".14" stroke="${P.amber}" stroke-width="2.5"/>
    ${label(89, 30, "Gärung (anaerob)", "lbl tiny strong")}
    ${label(89, 68, "Lactobacillus → pH ↓", "lbl tiny")}
    ${label(89, 98, "Hefe → Ethanol + CO₂", "lbl tiny")}
    ${label(89, 134, "Salz / Kälte schützt", "lbl tiny muted")}
  </g>
  <g transform="translate(480 48)">
    <path d="M20 76Q90 12 160 76v96H20Z" fill="${P.green}" fill-opacity=".18" stroke="${P.green}" stroke-width="3"/>
    <path d="M20 124h140" stroke="${P.earth}" stroke-width="2.5"/>
    ${label(90, 62, "CH₄ + CO₂", "lbl small strong")}
    ${label(90, 148, "Biogasfermenter", "lbl tiny strong")}
    ${label(90, 164, "strikt ohne O₂", "lbl tiny muted")}
  </g>
  ${labelBand(68, 244, 160, "T · pH · Wasser · O₂", P.teal)}
  ${labelBand(276, 244, 166, "Gärung & Haltbarkeit", P.amber)}
  ${labelBand(488, 244, 166, "Methanbildung", P.green)}`;

const pilzeScene = () =>
  `<g transform="translate(64 50)">
    <rect width="268" height="172" rx="14" class="panel-bg"/>
    <path d="M26 138h216M46 138c14-36 32-36 46 0M142 138c14-56 36-56 50 0" fill="none" stroke="${P.earth}" stroke-width="3"/>
    <path d="M132 76c0-36 72-36 72 0Z" fill="${P.amber}" fill-opacity=".42" stroke="${P.earth}" stroke-width="2.6"/>
    <rect x="160" y="76" width="16" height="62" fill="${P.sand}" stroke="${P.earth}" stroke-width="2"/>
    <circle cx="56" cy="82" r="16" fill="${P.teal}" fill-opacity=".3" stroke="${P.teal}" stroke-width="2"/>
    <circle cx="76" cy="70" r="8" fill="${P.teal}" fill-opacity=".45" stroke="${P.teal}" stroke-width="2"/>
    ${label(72, 40, "Sprossung", "lbl tiny strong")}
    ${label(168, 28, "Fruchtkörper", "lbl tiny strong")}
  </g>
  <g transform="translate(370 50)">
    <rect width="286" height="172" rx="14" class="panel-bg"/>
    <rect x="20" y="40" width="246" height="48" rx="10" fill="${P.green}" fill-opacity=".18" stroke="${P.green}" stroke-width="2"/>
    ${label(143, 68, "Brot · Bier · Edelschimmel", "lbl small strong")}
    <rect x="20" y="106" width="246" height="48" rx="10" fill="${P.red}" fill-opacity=".16" stroke="${P.red}" stroke-width="2"/>
    ${label(143, 134, "Mykotoxine & Getreide-Mykosen", "lbl small strong")}
  </g>
  ${labelBand(84, 244, 224, "Asexuell & sexuell", P.earth)}
  ${labelBand(390, 244, 244, "Lebensmittel vs. Ernteschaden", P.red)}`;

/* ---------- LB 5: Biomoleküle ---------- */

const kohlenhydrateScene = () =>
  `<g transform="translate(56 54)">
    <polygon points="56,30 88,48 88,84 56,102 24,84 24,48" fill="${P.amber}" fill-opacity=".35" stroke="${P.amber}" stroke-width="3"/>
    ${label(56, 132, "Glucose", "lbl tiny strong")}
    <polygon points="154,32 184,54 172,90 136,90 124,54" fill="${P.blue}" fill-opacity=".3" stroke="${P.blue}" stroke-width="3"/>
    ${label(154, 132, "Fructose", "lbl tiny strong")}
  </g>
  <g transform="translate(274 54)">
    <polygon points="44,34 72,50 72,82 44,98 16,82 16,50" fill="${P.amber}" fill-opacity=".35" stroke="${P.amber}" stroke-width="2.8"/>
    <line x1="72" y1="66" x2="96" y2="66" stroke="${P.ink}" stroke-width="3"/>
    <polygon points="124,34 152,50 152,82 124,98 96,82 96,50" fill="${P.amber}" fill-opacity=".35" stroke="${P.amber}" stroke-width="2.8"/>
    ${label(84, 132, "Disaccharid (−H₂O)", "lbl tiny strong")}
  </g>
  <g transform="translate(474 44)">
    <rect width="194" height="176" rx="14" class="panel-bg"/>
    ${[0, 1, 2, 3].map((i) => `<polygon points="${38 + i * 38},34 ${52 + i * 38},42 ${52 + i * 38},58 ${38 + i * 38},66 ${24 + i * 38},58 ${24 + i * 38},42" fill="${P.amber}" fill-opacity=".42" stroke="${P.amber}" stroke-width="2"/>`).join("")}
    <polygon points="114,76 128,84 128,100 114,108 100,100 100,84" fill="${P.amber}" fill-opacity=".42" stroke="${P.amber}" stroke-width="2"/>
    ${label(97, 124, "Stärke / Glykogen", "lbl tiny strong")}
    <path d="M24 142h146M24 154h146" stroke="${P.green}" stroke-width="4.5"/>
    ${label(97, 170, "Cellulose-Faser", "lbl tiny strong")}
  </g>
  ${labelBand(64, 244, 184, "Monosaccharide", P.amber)}
  ${labelBand(276, 244, 166, "Disaccharide", P.blue)}
  ${labelBand(476, 244, 190, "Speicher & Zellwand", P.green)}`;

const lipideScene = () =>
  `<g transform="translate(56 48)">
    <rect width="268" height="174" rx="14" class="panel-bg"/>
    <rect x="26" y="34" width="22" height="114" rx="6" fill="${P.amber}" fill-opacity=".4" stroke="${P.amber}" stroke-width="2.5"/>
    <path d="M48 52h178" stroke="${P.ink}" stroke-width="4"/>
    <path d="M48 90h178" stroke="${P.ink}" stroke-width="4"/>
    <path d="M48 128h96l36 22h46" fill="none" stroke="${P.blue}" stroke-width="4"/>
    ${label(152, 24, "Triglycerid (Glycerin + 3 FS)", "lbl tiny strong")}
    ${label(164, 166, "Knick = ungesättigt", "lbl tiny muted")}
  </g>
  <g transform="translate(366 48)">
    <rect width="292" height="174" rx="14" class="panel-bg"/>
    <circle cx="90" cy="68" r="24" fill="${P.blue}" fill-opacity=".55" stroke="${P.blue}" stroke-width="3"/>
    ${label(90, 72, "PO₄", "lbl tiny strong")}
    <path d="M78 92v66M102 92l8 34-10 32" fill="none" stroke="${P.amber}" stroke-width="4"/>
    <text x="202" y="64" class="lbl tiny strong" text-anchor="middle">hydrophiler Kopf</text>
    <text x="202" y="102" class="lbl tiny" text-anchor="middle">2 hydrophobe</text>
    <text x="202" y="120" class="lbl tiny" text-anchor="middle">Schwänze</text>
    <text x="202" y="152" class="lbl tiny muted" text-anchor="middle">→ Biomembran</text>
  </g>
  ${labelBand(72, 244, 232, "Kondensation & Fettsäuren", P.amber)}
  ${labelBand(396, 244, 232, "Phospholipid-Bauplan", P.blue)}`;

const proteineScene = () =>
  `<g transform="translate(46 48)">
    <rect width="144" height="172" rx="14" class="panel-bg"/>
    ${[0, 1, 2, 3, 4].map((i) => `<circle cx="${32 + i * 20}" cy="84" r="9" fill="${[P.blue, P.amber, P.green, P.purple, P.red][i]}"/>`).join("")}
    ${label(72, 26, "1. Primär", "lbl tiny strong")}
    ${label(72, 134, "AS-Kette", "lbl tiny muted")}
  </g>
  <g transform="translate(206 48)">
    <rect width="144" height="172" rx="14" class="panel-bg"/>
    <path class="scene-coil" d="M36 52c26 0 26 24 0 24s-26 24 0 24 26 24 0 24" fill="none" stroke="${P.purple}" stroke-width="4"/>
    <path d="M92 60l24 14-24 14 24 14-24 14" fill="none" stroke="${P.blue}" stroke-width="3.5"/>
    ${label(72, 26, "2. Sekundär", "lbl tiny strong")}
    ${label(72, 146, "Helix / Faltblatt", "lbl tiny muted")}
  </g>
  <g transform="translate(366 48)">
    <rect width="144" height="172" rx="14" class="panel-bg"/>
    <path d="M40 120C28 52 108 38 112 90c4 52-62 66-72 30Z" fill="${P.teal}" fill-opacity=".28" stroke="${P.teal}" stroke-width="3"/>
    <path d="M60 66c36 16-14 48 26 58" fill="none" stroke="${P.teal}" stroke-width="3"/>
    ${label(72, 26, "3. / 4. Raumform", "lbl tiny strong")}
    ${label(72, 152, "Untereinheiten", "lbl tiny muted")}
  </g>
  <g transform="translate(526 48)">
    <rect width="144" height="172" rx="14" fill="${P.red}" fill-opacity=".12" stroke="${P.red}" stroke-width="2.5"/>
    <path d="M26 112c26-50 40 34 62-22s28 46 38-8" fill="none" stroke="${P.red}" stroke-width="3.5"/>
    ${label(72, 26, "Denaturiert", "lbl tiny strong")}
    ${label(72, 152, "Hitze / Säure", "lbl tiny muted")}
  </g>
  ${labelBand(68, 244, 198, "Aminosäuren → Faltung", P.purple)}
  ${labelBand(362, 244, 286, "Raumform & Funktionsverlust", P.red)}`;

const naehrwertScene = () =>
  `<g transform="translate(56 44)">
    <rect width="268" height="178" rx="14" class="panel-bg"/>
    ${label(134, 24, "Brennwerte je 1 g", "lbl small strong")}
    ${[
      ["Kohlenhydrate", 17, 110, P.amber],
      ["Proteine", 17, 110, P.blue],
      ["Fette", 37, 238, P.purple],
    ].map(([name, val, w, color], i) => {
      const y = 48 + i * 42;
      return `<text x="20" y="${y}" class="lbl tiny">${name}</text>
        <rect x="20" y="${y + 6}" width="${w}" height="14" rx="7" fill="${color}"/>
        <text x="${28 + Number(w)}" y="${y + 18}" class="lbl tiny strong">${val} kJ/g</text>`;
    }).join("")}
  </g>
  <g transform="translate(364 44)">
    <rect width="296" height="178" rx="14" class="panel-bg"/>
    <polygon points="148,22 252,162 44,162" fill="${P.green}" fill-opacity=".14" stroke="${P.green}" stroke-width="2.5"/>
    <line x1="68" y1="130" x2="228" y2="130" stroke="${P.green}" stroke-width="2"/>
    <line x1="92" y1="98" x2="204" y2="98" stroke="${P.amber}" stroke-width="2"/>
    <line x1="118" y1="64" x2="178" y2="64" stroke="${P.red}" stroke-width="2"/>
    ${label(148, 152, "Wasser · Gemüse · Vollkorn", "lbl tiny strong")}
    ${label(148, 118, "Protein & Öle", "lbl tiny")}
    ${label(148, 86, "Sparsam", "lbl tiny")}
  </g>
  ${labelBand(74, 244, 232, "17 vs. 37 kJ/g & Nachweise", P.purple)}
  ${labelBand(390, 244, 242, "Stoffliche Nährstoffdichte", P.green)}`;

/* ---------- LB 6: Cytogenetik ---------- */

const dnaChromatin = () =>
  `<g transform="translate(56 46)">
    <rect width="194" height="174" rx="14" class="panel-bg"/>
    <circle cx="44" cy="72" r="14" fill="${P.amber}" fill-opacity=".45" stroke="${P.amber}" stroke-width="2.5"/>
    <polygon points="88,52 110,68 102,94 74,94 66,68" fill="${P.blue}" fill-opacity=".35" stroke="${P.blue}" stroke-width="2.5"/>
    <rect x="122" y="58" width="52" height="28" rx="6" fill="${P.green}" fill-opacity=".38" stroke="${P.green}" stroke-width="2.5"/>
    ${label(97, 26, "Nukleotid", "lbl tiny strong")}
    ${label(44, 108, "P", "lbl tiny strong")}
    ${label(88, 114, "Zucker", "lbl tiny")}
    ${label(148, 108, "A/T/C/G", "lbl tiny strong")}
    ${label(97, 154, "A=T · C≡G", "lbl tiny strong")}
  </g>
  <g transform="translate(276 46)">
    <rect width="174" height="174" rx="14" class="panel-bg"/>
    ${[0, 1, 2].map((i) => `<circle cx="${52 + i * 34}" cy="${74 + (i % 2) * 30}" r="18" fill="${P.purple}" fill-opacity=".28" stroke="${P.purple}" stroke-width="2.4"/>`).join("")}
    <path d="M26 74c24-28 50 40 76 0s36-30 56 4" fill="none" stroke="${P.blue}" stroke-width="3"/>
    ${label(87, 26, "Chromatin & Histone", "lbl tiny strong")}
  </g>
  <g transform="translate(476 46)">
    <rect width="194" height="174" rx="14" class="panel-bg"/>
    <path d="M52 50v100" stroke="${P.blue}" stroke-width="10" stroke-linecap="round"/>
    <path d="M118 50L154 150M154 50L118 150" stroke="${P.blue}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="136" cy="100" r="7" fill="${P.amber}"/>
    ${label(97, 26, "1- vs. 2-Chromatid", "lbl tiny strong")}
    ${label(97, 166, "22 Autosomen + XX/XY", "lbl tiny muted")}
  </g>
  ${labelBand(68, 244, 174, "Doppelhelix-Bausteine", P.blue)}
  ${labelBand(276, 244, 174, "Histon-Aufwicklung", P.purple)}
  ${labelBand(476, 244, 194, "Homologe & Gonosomen", P.amber)}`;

const zellzyklusMitose = () =>
  `<g transform="translate(154 134)">
    <circle r="76" fill="none" stroke="${P.line}" stroke-width="16"/>
    <path d="M-76 0A76 76 0 1 1 54 -54" fill="none" stroke="${P.blue}" stroke-width="16"/>
    <path d="M54 -54A76 76 0 0 1 76 0" fill="none" stroke="${P.red}" stroke-width="16"/>
    ${label(0, -4, "G₁ → S → G₂", "lbl tiny strong")}
    ${label(0, 16, "Interphase", "lbl tiny muted")}
    ${label(74, -68, "Mitose", "lbl tiny strong")}
  </g>
  <g transform="translate(272 48)">
    ${["Pro", "Meta", "Ana", "Telo"].map((phase, i) => {
      const x = i * 96;
      return `<rect x="${x}" y="0" width="84" height="122" rx="12" class="panel-bg"/>
        ${label(x + 42, 22, phase, "lbl tiny strong")}
        ${i === 0 ? `<circle cx="${x + 42}" cy="70" r="24" fill="none" stroke="${P.purple}" stroke-dasharray="4 4" stroke-width="2"/><path d="M${x + 32} 56l20 28M${x + 52} 56l-20 28" stroke="${P.blue}" stroke-width="3"/>` : ""}
        ${i === 1 ? `<line x1="${x + 42}" y1="36" x2="${x + 42}" y2="108" class="guide"/><path d="M${x + 26} 62h32M${x + 26} 80h32" stroke="${P.blue}" stroke-width="4"/>` : ""}
        ${i === 2 ? `<path d="M${x + 28} 54l-8 16 8 16M${x + 56} 54l8 16-8 16" fill="none" stroke="${P.blue}" stroke-width="4"/>` : ""}
        ${i === 3 ? `<circle cx="${x + 26}" cy="70" r="14" fill="${P.purple}" fill-opacity=".22" stroke="${P.purple}" stroke-width="2"/><circle cx="${x + 58}" cy="70" r="14" fill="${P.purple}" fill-opacity=".22" stroke="${P.purple}" stroke-width="2"/>` : ""}`;
    }).join("")}
    <rect x="0" y="136" width="372" height="36" rx="10" fill="${P.amber}" fill-opacity=".14" stroke="${P.amber}" stroke-width="1.8"/>
    ${label(186, 158, "Metaphase-Karyogramm: 46,XX / 46,XY", "lbl tiny strong")}
  </g>
  ${labelBand(68, 244, 180, "Zellzyklus (2n → 2n)", P.blue)}
  ${labelBand(322, 244, 300, "4 Mitosephasen & Karyogramm", P.purple)}`;

const replikationScene = () =>
  `<g transform="translate(42 44)">
    <rect width="256" height="178" rx="14" class="panel-bg"/>
    ${label(128, 24, "Meselson-Stahl", "lbl small strong")}
    ${[
      ["Gen 0", [0], P.purple, "100 % ¹⁵N"],
      ["Gen 1", [1], P.amber, "100 % Hybrid"],
      ["Gen 2", [1, 2], P.blue, "50 / 50"],
    ].map(([g, bands, col, txt], i) => {
      const x = 28 + i * 82;
      return `<rect x="${x}" y="42" width="34" height="82" rx="10" fill="var(--surface)" stroke="${P.ink}" stroke-width="2"/>
        ${(bands as number[]).map((b) => `<rect x="${x + 4}" y="${96 - b * 20}" width="26" height="6" rx="3" fill="${col}"/>`).join("")}
        ${label(x + 17, 142, String(g), "lbl tiny strong")}
        ${label(x + 17, 158, String(txt), "lbl tiny muted")}`;
    }).join("")}
  </g>
  <g transform="translate(320 44)">
    <rect width="348" height="178" rx="14" class="panel-bg"/>
    <path d="M26 88h92l74-42h124M118 88l74 44h124" fill="none" stroke="${P.purple}" stroke-width="4.5"/>
    <path class="scene-flow" d="M192 60h116" fill="none" stroke="${P.blue}" stroke-width="4.5"/>
    <path d="M204 118h30M244 118h30M284 118h28" stroke="${P.amber}" stroke-width="4.5"/>
    <circle cx="118" cy="88" r="14" fill="${P.green}" fill-opacity=".55" stroke="${P.green}" stroke-width="2.5"/>
    ${label(174, 24, "Replikationsgabel (5'→3')", "lbl small strong")}
    ${label(248, 40, "Leitstrang", "lbl tiny strong")}
    ${label(248, 152, "Okazaki-Fragmente (Ligase)", "lbl tiny strong")}
  </g>
  ${labelBand(64, 246, 212, "Semikonservativer Beweis", P.amber)}
  ${labelBand(342, 246, 304, "Helicase · Polymerase · Ligase", P.blue)}`;

/* ---------- LB 7: Immunologie ---------- */

const virenPhage = () =>
  `<g transform="translate(132 132)">
    <polygon points="0,-74 34,-54 34,-18 0,2 -34,-18 -34,-54" fill="${P.purple}" fill-opacity=".26" stroke="${P.purple}" stroke-width="3"/>
    <path d="M-12-46c10-10 14 10 24 0" fill="none" stroke="${P.purple}" stroke-width="2.5"/>
    <rect x="-8" y="2" width="16" height="46" fill="${P.blue}" fill-opacity=".35" stroke="${P.blue}" stroke-width="2.5"/>
    <path d="M-14 48l-34 32M-8 48l-16 36M8 48l16 36M14 48l34 32" stroke="${P.ink}" stroke-width="3"/>
    ${label(0, 108, "Bakteriophage", "lbl tiny strong")}
  </g>
  <g transform="translate(268 48)">
    <rect width="218" height="174" rx="14" class="panel-bg"/>
    ${label(109, 26, "Vermehrung in Wirtszelle", "lbl tiny strong")}
    <rect x="20" y="46" width="178" height="44" rx="10" fill="${P.red}" fill-opacity=".18" stroke="${P.red}" stroke-width="2"/>
    ${label(109, 72, "Lytisch: Kopie → Lyse", "lbl tiny strong")}
    <rect x="20" y="106" width="178" height="44" rx="10" fill="${P.teal}" fill-opacity=".18" stroke="${P.teal}" stroke-width="2"/>
    ${label(109, 132, "Lysogen: Prophage im Genom", "lbl tiny strong")}
  </g>
  <g transform="translate(520 48)">
    <rect width="152" height="174" rx="14" fill="${P.red}" fill-opacity=".12" stroke="${P.red}" stroke-width="2.5"/>
    ${virus(76, 76, P.red, "scene-pulse")}
    ${label(76, 134, "Keine Zellwand", "lbl tiny strong")}
    ${label(76, 152, "→ Antibiotika ✗", "lbl tiny strong")}
  </g>
  ${labelBand(64, 246, 160, "Aufbau", P.purple)}
  ${labelBand(268, 246, 218, "Lytisch vs. lysogen", P.teal)}
  ${labelBand(514, 246, 162, "Wirkstoffgrenze", P.red)}`;

const infektionenWirtschaft = () =>
  `<g transform="translate(56 48)">
    <rect width="184" height="174" rx="14" class="panel-bg"/>
    <path d="M92 40c46 18 54 90 0 112C38 130 46 58 92 40Z" fill="${P.green}" fill-opacity=".32" stroke="${P.green}" stroke-width="2.8"/>
    <circle cx="76" cy="84" r="10" fill="${P.amber}"/><circle cx="108" cy="108" r="12" fill="${P.amber}"/><circle cx="88" cy="126" r="8" fill="${P.amber}"/>
    ${label(92, 26, "Pflanze (TMV)", "lbl tiny strong")}
  </g>
  <g transform="translate(268 48)">
    <rect width="184" height="174" rx="14" class="panel-bg"/>
    ${bacterium(92, 74, P.teal, "scene-microbe")}
    ${virus(92, 128, P.red, "scene-pulse")}
    ${label(92, 26, "Tier & Mensch", "lbl tiny strong")}
  </g>
  <g transform="translate(480 48)">
    <rect width="184" height="174" rx="14" fill="${P.red}" fill-opacity=".12" stroke="${P.red}" stroke-width="2.5"/>
    ${[56, 98, 140].map((y, i) => `<rect x="24" y="${y}" width="${136 - i * 24}" height="18" rx="6" fill="${P.red}" fill-opacity="${0.7 - i * 0.16}"/>`).join("")}
    ${label(92, 26, "Wirtschaftsfolgen", "lbl tiny strong")}
    ${label(92, 48, "Ernte · Sperre · Ausfall", "lbl tiny muted")}
  </g>
  ${labelBand(64, 244, 168, "Mosaik & Kümmerwuchs", P.amber)}
  ${labelBand(276, 244, 168, "Salmonellen & Influenza", P.teal)}
  ${labelBand(488, 244, 168, "Ertrag & Quarantäne", P.red)}`;

const spezifischeAbwehr = () =>
  `<g transform="translate(56 48)">
    <rect width="160" height="172" rx="14" class="panel-bg"/>
    <circle cx="80" cy="78" r="30" fill="${P.teal}" fill-opacity=".22" stroke="${P.teal}" stroke-width="2.6"/>
    <circle cx="110" cy="78" r="8" fill="${P.red}"/>
    ${label(80, 26, "Makrophage +", "lbl tiny strong")}
    ${label(80, 140, "T-Helferzelle", "lbl tiny strong")}
  </g>
  ${flow(224, 102, 268, 86, P.blue)}
  ${flow(224, 146, 268, 166, P.red, "scene-flow scene-delay-2")}
  <g transform="translate(278 48)">
    <rect width="184" height="172" rx="14" class="panel-bg"/>
    ${antibody(64, 96, P.blue, "scene-pulse")}
    ${antibody(124, 96, P.blue, "scene-pulse scene-delay-2")}
    <circle cx="52" cy="72" r="7" fill="${P.red}"/><circle cx="136" cy="72" r="7" fill="${P.red}"/>
    ${label(92, 26, "Humoral: Antikörper", "lbl tiny strong")}
    ${label(92, 148, "B-Zelle → Plasmazelle", "lbl tiny muted")}
  </g>
  <g transform="translate(488 48)">
    <rect width="176" height="172" rx="14" fill="${P.red}" fill-opacity=".12" stroke="${P.red}" stroke-width="2.5"/>
    <rect x="24" y="64" width="54" height="54" rx="12" fill="${P.stone}" fill-opacity=".35" stroke="${P.ink}" stroke-width="2"/>
    <circle cx="122" cy="91" r="24" fill="${P.red}" fill-opacity=".32" stroke="${P.red}" stroke-width="2.6"/>
    ${label(88, 26, "Zellulär: T-Killer", "lbl tiny strong")}
    ${label(88, 148, "zerstört Wirtszelle", "lbl tiny muted")}
  </g>
  ${labelBand(68, 244, 152, "Antigen-Signal", P.teal)}
  ${labelBand(286, 244, 174, "Schlüssel-Schloss (Y)", P.blue)}
  ${labelBand(496, 244, 166, "Befallene Zelle stoppen", P.red)}`;

const immunisierungScene = () =>
  `<g transform="translate(64 46)">
    <rect width="388" height="178" rx="14" class="panel-bg"/>
    <line x1="36" y1="146" x2="362" y2="146" class="axes"/>
    <line x1="36" y1="28" x2="36" y2="146" class="axes"/>
    <path class="scene-curve" d="M38 144h36c22 0 30-42 48-42s28 32 58 34c24 2 28-96 50-98s34 40 124 44" fill="none" stroke="${P.green}" stroke-width="4.5"/>
    <path d="M38 56c36 4 64 56 112 86" fill="none" stroke="${P.blue}" stroke-width="3.5" stroke-dasharray="6 4"/>
    ${label(122, 86, "1. Primär", "lbl tiny strong")}
    ${label(246, 30, "2. Sekundärantwort", "lbl tiny strong")}
    ${label(92, 48, "Passiv", "lbl tiny strong")}
  </g>
  <g transform="translate(480 46)">
    <rect width="184" height="178" rx="14" fill="${P.amber}" fill-opacity=".14" stroke="${P.amber}" stroke-width="2.5"/>
    ${label(92, 28, "Herdenschutz", "lbl small strong")}
    ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${44 + (i % 3) * 48}" cy="${74 + Math.floor(i / 3) * 44}" r="14" fill="${i === 4 ? P.red : P.green}" fill-opacity=".45" stroke="${i === 4 ? P.red : P.green}" stroke-width="2"/>`).join("")}
    ${label(92, 160, "Impfung schützt Risiko", "lbl tiny muted")}
  </g>
  ${labelBand(68, 246, 174, "Antigen → Gedächtnis", P.green)}
  ${labelBand(266, 246, 174, "Passiv = Sofortschutz", P.blue)}
  ${labelBand(480, 246, 184, "Impfquote entscheidet", P.amber)}`;

const hivScene = () =>
  `<g transform="translate(64 46)">
    <rect width="268" height="176" rx="14" class="panel-bg"/>
    ${virus(84, 96, P.red, "scene-pulse")}
    ${flow(120, 96, 172, 96, P.red)}
    <rect x="180" y="52" width="68" height="88" rx="16" fill="${P.blue}" fill-opacity=".2" stroke="${P.blue}" stroke-width="2.5"/>
    ${label(214, 92, "CD4+", "lbl tiny strong")}
    ${label(214, 110, "T-Helfer", "lbl tiny")}
    ${label(134, 24, "Retrovirus (RNA → DNA)", "lbl tiny strong")}
  </g>
  <g transform="translate(364 46)">
    <rect width="300" height="176" rx="14" class="panel-bg"/>
    ${["Reverse Transkriptase", "Integrase", "Protease"].map((step, i) => `<rect x="20" y="${38 + i * 40}" width="188" height="28" rx="8" fill="${P.purple}" fill-opacity=".18" stroke="${P.purple}" stroke-width="1.8"/>${label(114, 56 + i * 40, step, "lbl tiny strong")}<text x="242" y="${56 + i * 40}" class="lbl tiny strong" text-anchor="middle">Blocker</text>`).join("")}
    ${label(150, 24, "Kombinationstherapie (ART)", "lbl tiny strong")}
  </g>
  ${labelBand(68, 244, 256, "T-Helferzellen & AIDS-Schwelle", P.red)}
  ${labelBand(384, 244, 256, "Enzymhemmung & Kondom-Schutz", P.purple)}`;

const fehlreaktionenBlut = () =>
  `<g transform="translate(42 46)">
    <rect width="296" height="176" rx="14" class="panel-bg"/>
    ${[
      ["Abstoßung", "fremdes MHC-Organ", P.purple],
      ["Allergie", "Harmloses → Histamin", P.amber],
      ["Autoimmun", "Angriff auf eigenes Gewebe", P.red],
    ].map(([t, d, c], i) => `<rect x="16" y="${34 + i * 44}" width="264" height="34" rx="10" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="1.8"/>${label(28, 55 + i * 44, `${t}: ${d}`, "lbl tiny strong", "start")}`).join("")}
    ${label(148, 22, "Fehlreaktionen & Therapie", "lbl tiny strong")}
  </g>
  <g transform="translate(366 46)">
    <rect width="302" height="176" rx="14" class="panel-bg"/>
    ${[
      ["A", "Anti-B", P.red],
      ["B", "Anti-A", P.blue],
      ["AB", "kein AK", P.purple],
      ["0", "Anti-A/B", P.green],
    ].map(([grp, ak, col], i) => {
      const x = 46 + i * 68;
      return `<circle cx="${x}" cy="84" r="24" fill="${col}" fill-opacity=".28" stroke="${col}" stroke-width="2.5"/>
        ${label(x, 89, grp, "lbl small strong")}
        ${label(x, 128, ak, "lbl tiny muted")}`;
    }).join("")}
    ${label(151, 24, "AB0 & Rhesus: keine Agglutination", "lbl tiny strong")}
  </g>
  ${labelBand(74, 244, 232, "MHC · IgE · Selbsttoleranz", P.amber)}
  ${labelBand(398, 244, 236, "Transfusion & Rhesus-Regel", P.red)}`;

/* ---------- LB 8: Biologisches Praktikum ---------- */

const prakMikroskop = () =>
  `<g transform="translate(64 44)">
    <rect width="194" height="178" rx="14" class="panel-bg"/>
    <path d="M58 156h86M100 156V64l22-34M74 62h54M66 106h68" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
    <rect x="86" y="68" width="22" height="24" rx="4" fill="${P.blue}" fill-opacity=".35" stroke="${P.blue}" stroke-width="2"/>
    <circle cx="100" cy="48" r="10" fill="${P.amber}" fill-opacity=".45" stroke="${P.amber}" stroke-width="2"/>
    ${label(97, 24, "4× → 10× → 40× Feintrieb", "lbl tiny strong")}
  </g>
  <g transform="translate(288 44)">
    <rect width="174" height="178" rx="14" class="panel-bg"/>
    <rect x="26" y="42" width="122" height="32" rx="6" fill="var(--surface)" stroke="${P.green}" stroke-width="2"/>
    <path d="M46 74v44M78 74v44M110 74v44M140 74v44" stroke="${P.green}" stroke-width="2"/>
    <path d="M26 118h122" stroke="${P.green}" stroke-width="2"/>
    ${label(87, 24, "Blattquerschnitt → 3D", "lbl tiny strong")}
    ${label(87, 150, "Bleistiftlinie · Maßstab", "lbl tiny muted")}
  </g>
  <g transform="translate(492 44)">
    <rect width="174" height="178" rx="14" class="panel-bg"/>
    <rect x="26" y="84" width="122" height="22" rx="4" fill="${P.sky}" stroke="${P.blue}" stroke-width="2"/>
    <rect x="66" y="74" width="44" height="10" fill="${P.green}" fill-opacity=".45" stroke="${P.green}" stroke-width="1.8"/>
    <path class="scene-flow" d="M26 95h122" stroke="${P.red}" stroke-width="3"/>
    ${label(87, 24, "NaCl durchsaugen", "lbl tiny strong")}
    ${label(87, 144, "Plasmolyse live", "lbl tiny muted")}
  </g>
  ${labelBand(68, 244, 184, "Strahlengang & Blende", P.blue)}
  ${labelBand(288, 244, 174, "Zeichnung & 3D-Raum", P.green)}
  ${labelBand(492, 244, 174, "Osmose-Präparat", P.red)}`;

const prakMikrobiologie = () =>
  `<g transform="translate(56 44)">
    <rect width="290" height="178" rx="14" class="panel-bg"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${28 + i * 64}" y="48" width="38" height="86" rx="10" fill="${P.teal}" fill-opacity="${0.65 - i * 0.14}" stroke="${P.teal}" stroke-width="2"/>${label(47 + i * 64, 154, `10⁻${i + 1}`, "lbl tiny strong")}`).join("")}
    ${label(145, 24, "Dekadische Verdünnung (1 : 10)", "lbl tiny strong")}
  </g>
  <g transform="translate(376 44)">
    <rect width="290" height="178" rx="14" class="panel-bg"/>
    <line x1="28" y1="142" x2="264" y2="142" class="axes"/>
    <path class="scene-curve" d="M36 138C74 134 102 42 146 42s72 92 110 96" fill="none" stroke="${P.blue}" stroke-width="4.5"/>
    <line x1="146" y1="36" x2="146" y2="142" stroke="${P.amber}" stroke-width="2.5" stroke-dasharray="5 4"/>
    ${label(146, 24, "Mittelwert x̄ ± Standardabweichung s", "lbl tiny strong")}
    ${label(146, 162, "30–300 KBE/Platte · Autoklav", "lbl tiny muted")}
  </g>
  ${labelBand(78, 244, 240, "Steril & Verdünnungsreihe", P.teal)}
  ${labelBand(404, 244, 232, "Biostatistik & Aussagekraft", P.blue)}`;

const prakElodea = () =>
  `<g transform="translate(56 44)">
    <rect width="268" height="178" rx="14" class="panel-bg"/>
    <circle cx="54" cy="96" r="20" fill="${P.amber}" fill-opacity=".65" stroke="${P.amber}" stroke-width="3"/>
    <path d="M84 96h34" stroke="${P.amber}" stroke-width="3" stroke-dasharray="5 4"/>
    <rect x="128" y="42" width="112" height="118" rx="10" fill="${P.sky}" fill-opacity=".65" stroke="${P.blue}" stroke-width="2.5"/>
    <path d="M184 148V74M184 128l-20-16M184 128l20-16M184 102l-18-14M184 102l18-14" stroke="${P.green}" stroke-width="3.5"/>
    <circle class="scene-bubble scene-delay-1" cx="182" cy="60" r="5" fill="${P.teal}"/>
    <circle class="scene-bubble scene-delay-2" cx="192" cy="48" r="4" fill="${P.teal}"/>
    ${label(134, 24, "Elodea + NaHCO₃ (O₂-Blasen)", "lbl tiny strong")}
  </g>
  <g transform="translate(356 44)">
    <rect width="308" height="178" rx="14" class="panel-bg"/>
    <line x1="36" y1="142" x2="278" y2="142" class="axes"/>
    <line x1="36" y1="30" x2="36" y2="142" class="axes"/>
    <path class="scene-curve" d="M40 136C86 78 134 52 268 50" fill="none" stroke="${P.green}" stroke-width="4.5"/>
    <path d="M40 136C116 116 184 44 214 58c20 10 34 62 54 78" fill="none" stroke="${P.red}" stroke-width="3" stroke-dasharray="6 4"/>
    ${label(154, 24, "Licht · CO₂ · Temperatur-Optimum", "lbl tiny strong")}
    ${label(218, 160, "Minimumgesetz", "lbl tiny muted")}
  </g>
  ${labelBand(68, 244, 240, "Wasserpest-Bläschenzählung", P.green)}
  ${labelBand(384, 244, 248, "Sättigung & Temperaturoptimum", P.amber)}`;

const prakBlattfarbstoffe = () =>
  `<g transform="translate(56 44)">
    <rect width="234" height="178" rx="14" class="panel-bg"/>
    <rect x="78" y="34" width="78" height="128" rx="6" fill="var(--surface)" stroke="${P.ink}" stroke-width="2"/>
    <line x1="84" y1="46" x2="150" y2="46" stroke="${P.blue}" stroke-width="2" stroke-dasharray="4 3"/>
    <rect x="88" y="56" width="58" height="8" rx="4" fill="${P.amber}"/>
    <rect x="88" y="78" width="58" height="8" rx="4" fill="var(--gold)"/>
    <rect x="88" y="102" width="58" height="8" rx="4" fill="${P.teal}"/>
    <rect x="88" y="124" width="58" height="8" rx="4" fill="${P.green}"/>
    ${label(117, 24, "Chromatografie (Rf)", "lbl tiny strong")}
  </g>
  <g transform="translate(320 44)">
    <rect width="344" height="178" rx="14" class="panel-bg"/>
    <line x1="36" y1="142" x2="316" y2="142" class="axes"/>
    <line x1="36" y1="30" x2="36" y2="142" class="axes"/>
    <path class="scene-curve" d="M44 134C72 34 94 34 122 126C150 138 202 136 226 126C252 40 274 44 298 134" fill="none" stroke="${P.green}" stroke-width="4.5"/>
    ${label(84, 158, "Blau 450", "lbl tiny strong")}
    ${label(176, 158, "Grünlücke", "lbl tiny muted")}
    ${label(264, 158, "Rot 660", "lbl tiny strong")}
    ${label(172, 24, "Fotometer: Absorption (400–700 nm)", "lbl tiny strong")}
  </g>
  ${labelBand(68, 244, 210, "Aceton-Extrakt & DC-Trennung", P.amber)}
  ${labelBand(356, 244, 272, "Chlorophyll-Spektrum & Grünlücke", P.green)}`;

const prakUmwelt = () =>
  `<g transform="translate(56 44)">
    <rect width="268" height="178" rx="14" class="panel-bg"/>
    <path d="M22 118c44-24 88 20 132 0s68-22 92 2v36H22Z" fill="${P.sea}" stroke="${P.blue}" stroke-width="2.5"/>
    <circle cx="76" cy="96" r="16" fill="${P.green}" fill-opacity=".35" stroke="${P.green}" stroke-width="2"/>
    <circle cx="204" cy="96" r="16" fill="${P.red}" fill-opacity=".35" stroke="${P.red}" stroke-width="2"/>
    ${label(76, 68, "Steinfliege (I)", "lbl tiny strong")}
    ${label(204, 68, "Tubifex (III–IV)", "lbl tiny strong")}
    ${label(134, 24, "Saprobiensystem", "lbl tiny strong")}
  </g>
  <g transform="translate(356 44)">
    <rect width="308" height="178" rx="14" class="panel-bg"/>
    <rect x="24" y="42" width="120" height="114" rx="10" fill="${P.earth}" fill-opacity=".2" stroke="${P.earth}" stroke-width="2"/>
    <line x1="24" y1="78" x2="144" y2="78" stroke="${P.earth}" stroke-width="2"/>
    <line x1="24" y1="116" x2="144" y2="116" stroke="${P.earth}" stroke-width="2"/>
    ${label(84, 64, "Laubstreu", "lbl tiny")}
    ${label(84, 102, "Humus", "lbl tiny strong")}
    ${label(84, 140, "Mineralboden", "lbl tiny")}
    <line x1="176" y1="138" x2="286" y2="138" class="axes"/>
    <path d="M184 60L224 94L276 130" fill="none" stroke="${P.red}" stroke-width="4.5"/>
    ${label(232, 24, "Schadstoff ↑ → Vitalität ↓", "lbl tiny strong")}
  </g>
  ${labelBand(68, 244, 240, "Gewässergüte & Tierschutz", P.blue)}
  ${labelBand(384, 244, 254, "Bodenprofil & Statistik-Test", P.earth)}`;

const prakPflanzen = () =>
  `<g transform="translate(56 44)">
    <rect width="268" height="178" rx="14" class="panel-bg"/>
    <text x="134" y="54" class="lbl strong" text-anchor="middle">Bellis perennis L.</text>
    <rect x="26" y="74" width="96" height="30" rx="8" fill="${P.blue}" fill-opacity=".16" stroke="${P.blue}" stroke-width="1.8"/>
    ${label(74, 94, "Gattung (Groß)", "lbl tiny strong")}
    <rect x="138" y="74" width="104" height="30" rx="8" fill="${P.green}" fill-opacity=".16" stroke="${P.green}" stroke-width="1.8"/>
    ${label(190, 94, "Epitheton (klein)", "lbl tiny strong")}
    ${label(134, 138, "dichotomer Schlüssel", "lbl tiny muted")}
    ${label(134, 24, "Binäre Nomenklatur", "lbl tiny strong")}
  </g>
  <g transform="translate(356 44)">
    <rect width="308" height="178" rx="14" class="panel-bg"/>
    ${[
      ["Poaceae", "Halm · Ähre", P.amber],
      ["Fabaceae", "Schmetterling · Hülse", P.green],
      ["Brassicaceae", "4 Kreuzblätter · Schote", P.blue],
      ["Asteraceae / Lamiaceae", "Körbchen / 4-kantig", P.purple],
    ].map(([fam, feat, col], i) => `<rect x="20" y="${34 + i * 33}" width="268" height="26" rx="8" fill="${col}" fill-opacity=".15" stroke="${col}" stroke-width="1.6"/>${label(32, 51 + i * 33, `${fam}: ${feat}`, "lbl tiny strong", "start")}`).join("")}
    ${label(154, 22, "Familien & Zeigerpflanzen", "lbl tiny strong")}
  </g>
  ${labelBand(68, 244, 240, "Artname & Schlüssel", P.blue)}
  ${labelBand(384, 244, 254, "5 Familien · Stickstoff-/Kalkzeiger", P.green)}`;

const SCENES: Record<string, () => string> = {
  "bf11-basiskonzepte-modelle": basiskonzepte,
  "bf11-erkenntnisweg-grenzen": erkenntnisweg,
  "bf11-experiment-validitaet": experimentValiditaet,
  "bf11-quellen-fpa-bewerten": quellenFpa,
  "bf11-kennzeichen-leben": kennzeichenLeben,
  "bf11-taxonomie-stammbaum": taxonomieStammbaum,
  "bf11-evolution-artbildung": evolutionArtbildung,
  "bf11-procyte-eucyte": procyteEucyte,
  "bf11-mikroskopie-organellen": mikroskopieOrganellen,
  "bf11-biomembran-kompartiment": biomembranKompartiment,
  "bf11-membrantransport-osmose": osmoseScene,
  "bf11-bakterien-vermehrung": bakterienVermehrung,
  "bf11-autotroph-heterotroph": autotrophHeterotroph,
  "bf11-mikroben-wachstum-biotech": mikrobenBiotech,
  "bf11-pilze-fortpflanzung-nutzen": pilzeScene,
  "bf11-kohlenhydrate": kohlenhydrateScene,
  "bf11-lipide-phospholipide": lipideScene,
  "bf11-proteine-strukturebenen": proteineScene,
  "bf11-naehrwert-ernaehrung": naehrwertScene,
  "bf11-dna-chromatin-chromosomen": dnaChromatin,
  "bf11-zellzyklus-mitose-karyogramm": zellzyklusMitose,
  "bf11-replikation-meselson-stahl": replikationScene,
  "bf11-viren-bakteriophage": virenPhage,
  "bf11-infektionen-wirtschaft": infektionenWirtschaft,
  "bf11-spezifische-immunabwehr": spezifischeAbwehr,
  "bf11-immunisierung-impfschutz": immunisierungScene,
  "bf11-hiv-retrovirus": hivScene,
  "bf11-fehlreaktionen-blutgruppen": fehlreaktionenBlut,
  "bf11-prak-mikroskopieren": prakMikroskop,
  "bf11-prak-mikrobiologie": prakMikrobiologie,
  "bf11-prak-fotosynthese-elodea": prakElodea,
  "bf11-prak-blattfarbstoffe": prakBlattfarbstoffe,
  "bf11-prak-umweltfaktoren": prakUmwelt,
  "bf11-prak-pflanzensystematik": prakPflanzen,
};

export function renderScene(
  id: string,
  title: string,
  parts: ExplorerPart[],
  activeIndex: number,
): string {
  const scene = SCENES[id]?.() ?? basiskonzepte();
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
