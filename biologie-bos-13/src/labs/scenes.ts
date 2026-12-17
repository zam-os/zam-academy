import { fmtDe } from "./core";
import { esc } from "../workshop";
import { P } from "../figures/draw";

type LabBar = [string, number, string];
export type LabSceneKind =
  | "versuchsdesign"
  | "ruhepotenzial"
  | "aktionspotenzial"
  | "erregungsleitung"
  | "synapse"
  | "muskelkontraktion"
  | "auge_kontrast"
  | "sehschaerfe"
  | "blutzucker"
  | "zyklus"
  | "artbildung"
  | "hardy_weinberg"
  | "pcr_gel"
  | "epigenetik"
  | "antibiotika"
  | "agglutination"
  | "impfschutz"
  | "fotosynthese_oeko"
  | "population_oeko"
  | "ellenberg_wald"
  | "ozon_immission"
  | "gewaesser_bsb5";

const num = (value: number) => Math.round(value * 10) / 10;
const pct = (bars: LabBar[], index: number, fallback = 0) =>
  num(Math.max(0, Math.min(100, Number(bars[index]?.[1] ?? fallback))));

const labTitle = (title: string) =>
  `<text class="lbl strong" x="0" y="0">${esc(title)}</text>`;

const meterScene = (
  title: string,
  leftLabel: string,
  rightLabel: string,
  valA: number,
  valB: number,
  colA: string,
  colB: string,
) => {
  const hA = Math.max(12, Math.round(valA * 1.15));
  const hB = Math.max(12, Math.round(valB * 1.15));
  return `<g transform="translate(18 16)">
    <rect x="8" y="14" width="388" height="172" rx="16" fill="${P.sky}" fill-opacity=".35" stroke="${P.line}" stroke-width="2"/>
    <rect x="66" y="${152 - hA}" width="84" height="${hA}" rx="10" fill="${colA}" fill-opacity=".42" stroke="${colA}" stroke-width="2.5"/>
    <rect x="242" y="${152 - hB}" width="84" height="${hB}" rx="10" fill="${colB}" fill-opacity=".42" stroke="${colB}" stroke-width="2.5"/>
    <line x1="36" y1="152" x2="368" y2="152" class="axes"/>
    <text x="108" y="174" class="lbl tiny strong" text-anchor="middle">${esc(leftLabel)}</text>
    <text x="284" y="174" class="lbl tiny strong" text-anchor="middle">${esc(rightLabel)}</text>
    ${labTitle(title)}
  </g>`;
};

/** Schematic relative hormone levels, not probabilities or clinical measurements. */
export function cycleLevels(day: number, suppressed: boolean) {
  const peak = (center: number, spread: number) =>
    Math.exp(-(((day - center) / spread) ** 2));
  return {
    lh: suppressed ? 6 : 8 + 92 * peak(13, 1),
    progesterone: suppressed ? 3 : 4 + 96 * peak(21, 4),
  };
}

export function renderLabScene(kind: LabSceneKind, bars: LabBar[], suppressed = false): string {
  const b0 = pct(bars, 0);
  const b1 = pct(bars, 1);
  const b2 = pct(bars, 2);

  switch (kind) {
    case "versuchsdesign":
      return meterScene(
        "Versuchsdesign & Datenvalidität",
        "Variablenkontrolle",
        "Validität",
        b0,
        b1,
        P.teal,
        P.amber,
      );

    case "ruhepotenzial": {
      const kCount = Math.max(2, Math.round(b0 / 16));
      const pumpOn = b2 > 40;
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="58" rx="12" fill="${P.sky}" fill-opacity=".55"/>
        <text x="202" y="46" class="lbl tiny strong" text-anchor="middle">Außenraum (+) · viel Na⁺, Cl⁻</text>
        <rect x="8" y="78" width="388" height="20" rx="6" fill="${P.amber}" fill-opacity=".45"/>
        <rect x="78" y="70" width="52" height="36" rx="8" fill="${P.green}"/>
        <text x="104" y="92" class="lbl tiny on-dark strong" text-anchor="middle">K⁺ (${kCount})</text>
        <rect x="252" y="70" width="84" height="36" rx="8" fill="${pumpOn ? P.purple : P.red}"/>
        <text x="294" y="92" class="lbl tiny on-dark strong" text-anchor="middle">${pumpOn ? "Na⁺/K⁺ EIN" : "Pumpe AUS"}</text>
        <rect x="8" y="104" width="388" height="72" rx="12" fill="${P.purple}" fill-opacity=".16"/>
        <text x="202" y="144" class="lbl tiny strong" text-anchor="middle">Zellinneres (−) · viel K⁺, A⁻</text>
        ${labTitle("Membranpermeabilität & Pumpe")}
      </g>`;
    }

    case "aktionspotenzial": {
      const spikes = Math.max(0, Math.round(b1 / 16));
      const wave =
        spikes === 0
          ? `<path d="M26 146h348" fill="none" stroke="${P.line}" stroke-width="3"/>`
          : `<path d="M26 146${Array.from({ length: spikes }, () => `h16l8-96 10 112 8-16h12`).join("")}H374" fill="none" stroke="${P.blue}" stroke-width="3.2" stroke-linejoin="round"/>`;
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>
        <line x1="26" y1="118" x2="374" y2="118" stroke="${P.red}" stroke-width="1.6" stroke-dasharray="5 4"/>
        <text x="368" y="112" class="lbl tiny" text-anchor="end">Schwelle −50 mV</text>
        ${wave}
        <text x="202" y="176" class="lbl tiny strong" text-anchor="middle">${spikes === 0 ? "Unterschwellig — kein AP" : `${spikes} Impulse · konstante Amplitude`}</text>
        ${labTitle("Oszilloskop: Frequenzcodierung")}
      </g>`;
    }

    case "erregungsleitung": {
      const myelin = b0 > 55;
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>
        <line x1="28" y1="108" x2="376" y2="108" stroke="${P.blue}" stroke-width="${Math.max(4, Math.round(b0 / 12))}"/>
        ${
          myelin
            ? [48, 152, 256]
                .map(
                  (x) =>
                    `<rect x="${x}" y="86" width="84" height="44" rx="16" fill="${P.teal}" fill-opacity=".38" stroke="${P.teal}" stroke-width="2.5"/>`,
                )
                .join("") +
              `<path class="lab-flow" d="M36 86C80 34 114 34 144 86C184 34 218 34 248 86C288 34 322 34 360 86" fill="none" stroke="${P.green}" stroke-width="4"/>`
            : `<path class="lab-flow" d="M36 92c14-18 28-18 42 0s28-18 42 0 28-18 42 0 28-18 42 0 28-18 42 0 28-18 42 0 28-18 42 0" fill="none" stroke="${P.amber}" stroke-width="3.5"/>`
        }
        <text x="202" y="166" class="lbl tiny strong" text-anchor="middle">${myelin ? "Saltatorisch: schnell & ATP-sparend" : "Kontinuierlich: langsamer & hoher ATP-Bedarf"}</text>
        ${labTitle("Axontyp & Leitungsmodus")}
      </g>`;
    }

    case "synapse": {
      const fires = b0 >= 65;
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>
        <rect x="26" y="34" width="110" height="46" rx="10" fill="${P.green}" fill-opacity=".22" stroke="${P.green}" stroke-width="2"/>
        <text x="81" y="61" class="lbl tiny strong" text-anchor="middle">EPSP (+)</text>
        <rect x="26" y="110" width="110" height="46" rx="10" fill="${P.red}" fill-opacity=".22" stroke="${P.red}" stroke-width="2"/>
        <text x="81" y="137" class="lbl tiny strong" text-anchor="middle">IPSP (−)</text>
        <path d="M138 57l66 36M138 133l66-36" stroke="${P.ink}" stroke-width="2.5"/>
        <circle cx="242" cy="95" r="38" fill="${fires ? P.green : P.amber}" fill-opacity=".26" stroke="${fires ? P.green : P.amber}" stroke-width="3"/>
        <text x="242" y="99" class="lbl tiny strong" text-anchor="middle">${fires ? "AP feuert!" : "Unter Schwelle"}</text>
        <line x1="280" y1="95" x2="378" y2="95" stroke="${fires ? P.green : P.line}" stroke-width="5"/>
        ${labTitle("Synaptische Verrechnung am Axonhügel")}
      </g>`;
    }

    case "muskelkontraktion": {
      const shift = Math.round((b0 / 100) * 56);
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>
        <line x1="${36 + shift}" y1="34" x2="${36 + shift}" y2="162" stroke="${P.purple}" stroke-width="6"/>
        <line x1="${368 - shift}" y1="34" x2="${368 - shift}" y2="162" stroke="${P.purple}" stroke-width="6"/>
        ${[58, 98, 138]
          .map(
            (y) =>
              `<line x1="${36 + shift}" y1="${y}" x2="${156 + shift}" y2="${y}" stroke="${P.blue}" stroke-width="4"/><line x1="${248 - shift}" y1="${y}" x2="${368 - shift}" y2="${y}" stroke="${P.blue}" stroke-width="4"/>`,
          )
          .join("")}
        ${[78, 118].map((y) => `<line x1="126" y1="${y}" x2="278" y2="${y}" stroke="${P.red}" stroke-width="7" stroke-linecap="round"/>`).join("")}
        <text x="202" y="176" class="lbl tiny strong" text-anchor="middle">Sarkomer-Überlappung: ${fmtDe(b0, 1)} %</text>
        ${labTitle("Sarkomer & Querbrückenzyklus")}
      </g>`;
    }

    case "auge_kontrast":
      return meterScene(
        "Stäbchen-Hyperpolarisation & Kontrast",
        "Hyperpolarisation",
        "Kantenkontrast",
        b0,
        b1,
        P.purple,
        P.green,
      );

    case "sehschaerfe": {
      const focusX = 248 + Math.round((b0 - 50) * 1.1);
      const sharp = Math.abs(focusX - 248) <= 10;
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>
        <circle cx="204" cy="100" r="62" fill="${P.sky}" fill-opacity=".45" stroke="${P.blue}" stroke-width="3"/>
        <ellipse cx="156" cy="100" rx="10" ry="26" fill="var(--surface)" stroke="${P.teal}" stroke-width="2.5"/>
        <path d="M44 78h112L${focusX} 100M44 122h112L${focusX} 100" fill="none" stroke="${sharp ? P.green : P.red}" stroke-width="2.8"/>
        <circle cx="${focusX}" cy="100" r="6" fill="${sharp ? P.green : P.red}"/>
        <text x="202" y="176" class="lbl tiny strong" text-anchor="middle">${sharp ? "Scharf auf der Netzhaut!" : focusX < 248 ? "Brennpunkt vor Netzhaut (Myopie)" : "Brennpunkt hinter Netzhaut (Hyperopie)"}</text>
        ${labTitle("Strahlengang & Brillenkorrektur")}
      </g>`;
    }

    case "blutzucker":
      return meterScene(
        "Blutzucker-Regelkreis",
        "Blutzucker (rel.)",
        "Insulinwirkung",
        b0,
        b1,
        b0 > 70 ? P.red : P.green,
        P.blue,
      );

    case "zyklus": {
      const x = (day: number) => 28 + ((day - 1) / 27) * 344;
      const day = Math.round((b0 / 100) * 28);
      const points = (key: "lh" | "progesterone") =>
        Array.from({ length: 28 }, (_, i) =>
          `${num(x(i + 1))},${num(154 - cycleLevels(i + 1, suppressed)[key])}`,
        ).join(" ");
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>
        <line x1="28" y1="154" x2="372" y2="154" class="axes"/>
        <polyline points="${points("lh")}" fill="none" stroke="${P.red}" stroke-width="3"/>
        <polyline points="${points("progesterone")}" fill="none" stroke="${P.purple}" stroke-width="3" stroke-dasharray="6 3"/>
        <line x1="${x(day)}" y1="26" x2="${x(day)}" y2="154" stroke="${P.ink}" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="${x(day)}" cy="${154 - b1}" r="5" fill="${P.red}"/>
        <circle cx="${x(day)}" cy="${154 - b2}" r="5" fill="${P.purple}"/>
        <text x="202" y="174" class="lbl tiny strong" text-anchor="middle">Tag ${day} von 28 · Progesteron gestrichelt</text>
        ${labTitle("Relative Hormonwerte im Modell")}
      </g>`;
    }

    case "artbildung": {
      const barrier = b2 >= 50;
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="18" fill="${P.land}" stroke="${P.earth}" stroke-width="2.4"/>
        ${barrier ? `<rect x="194" y="20" width="16" height="160" rx="6" fill="${P.earth}" fill-opacity=".75"/>` : ""}
        ${Array.from({ length: Math.max(2, Math.round(b0 / 14)) }, (_, i) => `<circle cx="${44 + ((i * 41) % 130)}" cy="${52 + ((i * 37) % 104)}" r="9" fill="${P.amber}" fill-opacity=".65" stroke="${P.ink}" stroke-width="1.5"/>`).join("")}
        ${Array.from({ length: Math.max(2, Math.round(b1 / 14)) }, (_, i) => `<circle cx="${234 + ((i * 39) % 132)}" cy="${52 + ((i * 43) % 104)}" r="9" fill="${P.blue}" fill-opacity=".72" stroke="${P.ink}" stroke-width="1.5"/>`).join("")}
        ${labTitle("Genpool, Isolation & Artbildung")}
      </g>`;
    }

    case "hardy_weinberg": {
      const wAA = b0 * 3.4;
      const wAa = b1 * 3.4;
      const waa = b2 * 3.4;
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>
        <rect x="30" y="54" width="${wAA}" height="74" rx="6" fill="${P.blue}" fill-opacity=".42" stroke="${P.blue}" stroke-width="2"/>
        <rect x="${30 + wAA}" y="54" width="${wAa}" height="74" rx="6" fill="${P.teal}" fill-opacity=".42" stroke="${P.teal}" stroke-width="2"/>
        <rect x="${30 + wAA + wAa}" y="54" width="${waa}" height="74" rx="6" fill="${P.amber}" fill-opacity=".5" stroke="${P.amber}" stroke-width="2"/>
        <text x="202" y="156" class="lbl tiny strong" text-anchor="middle">AA (p²): ${fmtDe(b0, 1)} % · Aa (2pq): ${fmtDe(b1, 1)} % · aa (q²): ${fmtDe(b2, 1)} %</text>
        ${labTitle("Genotypanteile im Genpool (100 %)")}
      </g>`;
    }

    case "pcr_gel": {
      const bandY = 44 + Math.round((b1 / 100) * 102);
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="${P.blue}" fill-opacity=".08" stroke="${P.blue}" stroke-width="2"/>
        <text x="48" y="34" class="lbl tiny strong">− Kathode</text>
        <text x="358" y="174" class="lbl tiny strong" text-anchor="end">+ Anode</text>
        ${[52, 78, 108, 138].map((y) => `<rect x="52" y="${y}" width="44" height="7" rx="3" fill="${P.line}"/>`).join("")}
        <rect x="164" y="${bandY}" width="64" height="${Math.max(6, Math.round(b0 / 10))}" rx="4" fill="${P.purple}"/>
        <rect x="278" y="${Math.min(148, bandY + 18)}" width="64" height="8" rx="4" fill="${P.teal}"/>
        <text x="196" y="34" class="lbl tiny strong" text-anchor="middle">PCR-Probe</text>
        ${labTitle("Agarosegel: Größe & Menge")}
      </g>`;
    }

    case "epigenetik": {
      const open = b0 > 55;
      const gap = open ? 96 : 48;
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="var(--surface)" stroke="${P.line}" stroke-width="2"/>
        <line x1="40" y1="100" x2="364" y2="100" stroke="${open ? P.green : P.red}" stroke-width="4"/>
        ${[0, 1, 2].map((i) => `<circle cx="${202 + (i - 1) * gap}" cy="100" r="24" fill="${open ? P.green : P.red}" fill-opacity=".28" stroke="${open ? P.green : P.red}" stroke-width="2.5"/>`).join("")}
        <text x="202" y="164" class="lbl tiny strong" text-anchor="middle">${open ? "Euchromatin: locker → Transkription aktiv" : "Heterochromatin: dicht → Gen stumm"}</text>
        ${labTitle("Chromatinpackung & Genaktivität")}
      </g>`;
    }

    case "antibiotika": {
      const yeast = b2 > 0;
      const virus = !yeast && !b0;
      return `<g transform="translate(18 16)">
        ${labTitle(virus ? "Grippevirus" : yeast ? "Hefezelle" : "Bakterium")}
        <ellipse cx="187" cy="93" rx="${virus ? 61 : 118}" ry="61" fill="${P.sky}" stroke="${virus ? P.red : yeast ? P.amber : P.teal}" stroke-width="7"/>
        ${yeast ? `<circle cx="185" cy="93" r="33" fill="${P.purple}" fill-opacity=".4"/>`
          : `<path d="M142 94q20-48 40 0t45 0" fill="none" stroke="${P.ink}" stroke-width="4"/>`}
        ${b1 ? [110, 142, 175, 206, 241, 270].map(x => `<circle cx="${x}" cy="${x % 3 ? 121 : 64}" r="6" fill="${P.blue}"/>`).join("") : ""}
        <text x="187" y="185" text-anchor="middle" class="lbl tiny strong">${virus ? "Hülle und Erbmaterial" : yeast ? "Pilzzellwand und Zellkern" : "Mureinwand und Ribosomen"}</text>
      </g>`;
    }

    case "agglutination": {
      const clumps = b0 > 50;
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="var(--surface)" stroke="${clumps ? P.red : P.green}" stroke-width="2.8"/>
        ${
          clumps
            ? `<circle cx="156" cy="96" r="22" fill="${P.red}" fill-opacity=".42" stroke="${P.red}" stroke-width="2.5"/>
               <circle cx="184" cy="108" r="20" fill="${P.red}" fill-opacity=".42" stroke="${P.red}" stroke-width="2.5"/>
               <circle cx="212" cy="92" r="22" fill="${P.red}" fill-opacity=".42" stroke="${P.red}" stroke-width="2.5"/>
               <circle cx="238" cy="108" r="18" fill="${P.red}" fill-opacity=".42" stroke="${P.red}" stroke-width="2.5"/>`
            : [86, 154, 232, 304]
                .map(
                  (x, i) =>
                    `<circle cx="${x}" cy="${74 + (i % 2) * 44}" r="16" fill="${P.green}" fill-opacity=".32" stroke="${P.green}" stroke-width="2.2"/>`,
                )
                .join("")
        }
        <text x="202" y="168" class="lbl tiny strong" text-anchor="middle">${clumps ? "Agglutination (Verklumpung!)" : "Keine Verklumpung (verträglich)"}</text>
        ${labTitle("Antigen-Antikörper-Reaktion")}
      </g>`;
    }

    case "impfschutz":
      return `<g transform="translate(18 16)">
        ${labTitle("Jedes Zeichen steht für eine Person")}
        ${Array.from({ length: 100 }, (_, i) => {
          const x = 26 + (i % 10) * 36;
          const y = 24 + Math.floor(i / 10) * 18;
          return i < b0
            ? `<circle cx="${x}" cy="${y}" r="6" fill="${P.green}"/>`
            : `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="none" stroke="${P.amber}" stroke-width="2.5"/>`;
        }).join("")}
      </g>`;

    case "fotosynthese_oeko": {
      const bubbles = Math.max(1, Math.round(b0 / 12));
      return `<g transform="translate(18 16)">
        <rect x="8" y="14" width="388" height="172" rx="16" fill="${P.sky}" fill-opacity=".42" stroke="${P.teal}" stroke-width="2.2"/>
        <path d="M120 164c0-56 32-94 74-106 8 44-16 86-54 106Z" fill="${P.green}" fill-opacity=".42" stroke="${P.green}" stroke-width="2.4"/>
        ${Array.from({ length: bubbles }, (_, i) => `<circle cx="${210 + ((i * 23) % 130)}" cy="${148 - ((i * 19) % 102)}" r="6" fill="${P.teal}" fill-opacity=".65"/>`).join("")}
        <text x="202" y="176" class="lbl tiny strong" text-anchor="middle">Relative O₂-Abgabe: ${fmtDe(b0, 1)} %</text>
        ${labTitle("Wasserpest: Außenfaktoren")}
      </g>`;
    }

    case "population_oeko":
      return meterScene(
        "Logistisches Populationswachstum",
        "Bestand (rel. zu K)",
        "Wachstumsrate",
        b0,
        b1,
        P.blue,
        P.green,
      );

    case "ellenberg_wald":
      return meterScene(
        "Waldvitalität & Klimastabilität",
        "Standortpassung",
        "Bestandsstabilität",
        b0,
        b1,
        P.green,
        b1 < 45 ? P.red : P.teal,
      );

    case "ozon_immission":
      return meterScene(
        "Stratosphäre vs. Troposphäre",
        "Ozonschicht (O₃)",
        "Boden-Smog / UV-Last",
        b0,
        b1,
        P.blue,
        P.red,
      );

    case "gewaesser_bsb5":
      return meterScene(
        "Gewässergüte & Sauerstoffbilanz",
        "Gelöster Sauerstoff",
        "Organische Last (BSB₅)",
        b0,
        b1,
        b0 < 40 ? P.red : P.blue,
        P.amber,
      );
  }
}
