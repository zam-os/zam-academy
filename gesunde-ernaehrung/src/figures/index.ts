import { esc } from "../workshop";

export interface FigurePart {
  readonly id: string;
  readonly label: string;
  readonly subtitle: string;
  readonly detail: string;
}

export interface FigureDef {
  readonly id: string;
  readonly title: string;
  readonly caption: string;
  readonly ariaLabel: string;
  readonly parts: readonly [FigurePart, FigurePart, FigurePart];
  readonly renderSvg: (selectedIndex: number) => string;
}

function hotspot(figId: string, index: number, sel: number, label: string, tone: string): string {
  const active = index === sel;
  return `class="svg-hotspot ${tone}${active ? " is-selected" : ""}" role="button" tabindex="0" aria-pressed="${active}" aria-label="${esc(label)}" data-figure="${figId}" data-part="${index}"`;
}

function badge(cx: number, cy: number, num: number, fill: string): string {
  return `<circle cx="${cx}" cy="${cy}" r="13" fill="${fill}"/><text x="${cx}" y="${cy + 4.5}" text-anchor="middle" class="svg-badge-num">${num}</text>`;
}

export const FIGURES: Readonly<Record<string, FigureDef>> = {
  "energie-saettigung-alltag": {
    id: "energie-saettigung-alltag",
    title: "Drei Säulen für stabile Sättigung statt Nachmittagstief",
    caption: "Wähle eine Station im Schaubild oder über die Tasten darunter.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Sättigungsarchitektur: Volumen und Energiedichte, Ballaststoffe nach DGE sowie Kombination ohne Kalorienzählen.",
    parts: [
      {
        id: "volumen",
        label: "1 · Energiedichte",
        subtitle: "Mehr Volumen bei gleichen Kalorien",
        detail:
          "Wasser- und gemüsereiche Speisen (niedrige kcal/g) füllen den Magen bei gleicher Kalorienmenge deutlich stärker als trockene Weißmehl-Fett-Snacks (Rolls, 2009).",
      },
      {
        id: "ballaststoffe",
        label: "2 · Ballaststoffe",
        subtitle: "DGE-Richtwert: ≥ 30 g pro Tag",
        detail:
          "Hohe Ballaststoffzufuhr aus Vollkorn, Hülsenfrüchten und Gemüse ging laut Reynolds et al. (2019) mit 15–30 % geringerer Mortalität und seltenerem Typ-2-Diabetes einher.",
      },
      {
        id: "kombi",
        label: "3 · Kluge Kombi",
        subtitle: "Vollkorn + Eiweiß + Pflanzenöl",
        detail:
          "Eine normale Blutzuckerkurve nach Obst oder Hafer ist bei Gesunden völlig physiologisch — die einfache Kombination mit Eiweiß und etwas Pflanzenfett hält die Energie ruhig.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["energie-saettigung-alltag"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("energie-saettigung-alltag", 0, sel, "1. Energiedichte: Mehr Volumen bei gleichen Kalorien", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="56" y="122" width="52" height="32" rx="6" class="svg-warn-fill" opacity="0.5"/>
        <text x="82" y="114" text-anchor="middle" class="svg-sub-tiny">Snack</text>
        <text x="82" y="142" text-anchor="middle" class="svg-sub-tiny">klein</text>
        <rect x="136" y="74" width="66" height="80" rx="6" fill="var(--viz-a)" opacity="0.35" stroke="var(--viz-a)" stroke-width="2"/>
        <text x="169" y="66" text-anchor="middle" class="svg-sub-tiny">Eintopf</text>
        <text x="169" y="118" text-anchor="middle" class="svg-tiny">~500 kcal</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Energiedichte</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Volumen schlägt Mini-Snack</text>
      </g>
      <g ${hotspot("energie-saettigung-alltag", 1, sel, "2. Ballaststoffe: Mindestens 30 Gramm pro Tag", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="278" y="92" class="svg-sub-tiny">Weißmehl-Tag (~12 g)</text>
        <rect x="278" y="98" width="164" height="14" rx="7" class="svg-track"/>
        <rect x="278" y="98" width="66" height="14" rx="7" class="svg-warn-fill" opacity="0.65"/>
        <text x="278" y="132" class="svg-sub-tiny">Vollkorn + Linsen (≥ 30 g)</text>
        <rect x="278" y="138" width="164" height="14" rx="7" class="svg-track"/>
        <rect x="278" y="138" width="164" height="14" rx="7" fill="var(--viz-b)"/>
        <text x="360" y="182" text-anchor="middle" class="svg-label">≥ 30 g Ballaststoffe</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">DGE-Richtwert · 15–30 % Schutz</text>
      </g>
      <g ${hotspot("energie-saettigung-alltag", 2, sel, "3. Kluge Kombination statt Kalorienzählen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="502" y="76" width="178" height="24" rx="6" fill="var(--viz-a)" opacity="0.22"/>
        <text x="591" y="92" text-anchor="middle" class="svg-sub-tiny">Gemüse + Vollkorn</text>
        <rect x="502" y="106" width="178" height="24" rx="6" fill="var(--viz-c)" opacity="0.22"/>
        <text x="591" y="122" text-anchor="middle" class="svg-sub-tiny">Eiweiß (Linsen / Quark / Ei)</text>
        <rect x="502" y="136" width="178" height="24" rx="6" fill="var(--viz-b)" opacity="0.22"/>
        <text x="591" y="152" text-anchor="middle" class="svg-sub-tiny">Pflanzenöl / Nüsse</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Ohne Mess-Zwang</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Ruhige Energie bis abends</text>
      </g>
    </svg>`,
  },

  "trinken-koffein-alkohol": {
    id: "trinken-koffein-alkohol",
    title: "Wasser, freie Zucker, Koffein-Dosis & Alkohol im Tagesverlauf",
    caption: "Klicke einen Bereich an, um die genauen DGE-, WHO- und Studienwerte zu sehen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Getränken: 1,5 Liter Wasser und WHO-Zuckergrenze ohne Süßstoffe, dosisabhängiges Koffein-Timing und DGE-Alkoholregel 2024.",
    parts: [
      {
        id: "zucker",
        label: "1 · Wasser & Zucker",
        subtitle: "1,5 l Wasser · WHO < 50 g / < 25 g",
        detail:
          "Die DGE empfiehlt rund 1,5 l Wasser oder ungesüßten Tee. Die WHO begrenzt freie Zucker auf unter 10 % (< 50 g) bzw. bedingt unter 5 % (< 25 g) — ausdrücklich ohne pauschalen Ersatz durch Süßstoffe (WHO 2023).",
      },
      {
        id: "koffein",
        label: "2 · Koffein-Modell",
        subtitle: "Dosis & Zeit gemeinsam betrachten",
        detail:
          "Gardiner et al. (2023) schätzen 8,8 h für 107 mg und 13,2 h für 217,5 mg. In der Crossover-RCT (Gardiner et al., 2025) zeigte eine 100-mg-Einzeldosis bis 4 h keinen signifikanten Effekt; 400 mg beeinträchtigten innerhalb von 12 h Einschlafen/Architektur (Fragmentierung ab ≤ 8 h). Schwangerschaft: ≤ 200 mg/Tag, keine Energy-Drinks.",
      },
      {
        id: "alkohol",
        label: "3 · Alkohol (DGE 2024)",
        subtitle: "0 g risikofrei · Kinderwunsch: 0 g",
        detail:
          "Laut DGE-Positionspapier (August 2024) gibt es keinen risikofreien Alkoholkonsum (< 27 g/Woche risikoarm nur für gesunde, nicht schwangere Erwachsene). Bereits ab Kinderwunsch und in der Schwangerschaft gilt strikt 0 g.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["trinken-koffein-alkohol"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("trinken-koffein-alkohol", 0, sel, "1. Wasser und freie Zucker ohne Süßstoff-Ersatz", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="48" y="92" class="svg-sub-tiny">WHO &lt; 5 % (25 g) · &lt; 10 % (50 g)</text>
        <rect x="48" y="100" width="162" height="16" rx="7" class="svg-track"/>
        <rect x="48" y="100" width="81" height="16" rx="7" class="svg-ok-fill"/>
        <line x1="129" y1="95" x2="129" y2="120" stroke="currentColor" stroke-width="1.6"/>
        <text x="129" y="135" text-anchor="middle" class="svg-sub-tiny">25 g</text>
        <text x="210" y="135" text-anchor="end" class="svg-sub-tiny">50 g</text>
        <text x="129" y="156" text-anchor="middle" class="svg-sub-tiny">~1,5 l Wasser · keine Süßstoffe</text>
        <text x="129" y="184" text-anchor="middle" class="svg-label">Wasser &amp; Zucker</text>
        <text x="129" y="202" text-anchor="middle" class="svg-sub">DGE &amp; WHO 2015 / 2023</text>
      </g>
      <g ${hotspot("trinken-koffein-alkohol", 1, sel, "2. Dosis- und zeitabhängiges Koffein-Schlafmodell", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="276" y="92" class="svg-sub-tiny">107 mg: ~8,8 h · 218 mg: 13,2 h</text>
        <rect x="276" y="98" width="168" height="14" rx="7" class="svg-track"/>
        <rect x="276" y="98" width="110" height="14" rx="7" fill="var(--viz-b)"/>
        <text x="276" y="130" class="svg-sub-tiny">400 mg RCT: ≤ 12 h Architektur</text>
        <rect x="276" y="136" width="168" height="14" rx="7" class="svg-track"/>
        <rect x="276" y="136" width="154" height="14" rx="7" class="svg-warn-fill" opacity="0.8"/>
        <text x="360" y="184" text-anchor="middle" class="svg-label">Koffein-Timing</text>
        <text x="360" y="202" text-anchor="middle" class="svg-sub">Schwanger: ≤ 200 mg/Tag</text>
      </g>
      <g ${hotspot("trinken-koffein-alkohol", 2, sel, "3. Alkohol nach DGE 2024: 0 Gramm risikofrei", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="502" y="78" width="178" height="30" rx="8" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="97" text-anchor="middle" class="svg-sub-tiny" font-weight="700">0 g = einzig risikofrei</text>
        <rect x="502" y="116" width="178" height="30" rx="8" class="svg-warn-fill" opacity="0.2"/>
        <text x="591" y="135" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Kinderwunsch/SS: strikt 0 g</text>
        <text x="591" y="184" text-anchor="middle" class="svg-label">Alkohol (DGE 2024)</text>
        <text x="591" y="202" text-anchor="middle" class="svg-sub">Risikoarm erst &lt; 27 g/Woche</text>
      </g>
    </svg>`,
  },

  "upf-verarbeitungsgrad": {
    id: "upf-verarbeitungsgrad",
    title: "Verarbeitungsgrad differenziert statt pauschaler Panik",
    caption: "Entdecke, warum Textur und Essgeschwindigkeit den Unterschied machen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Ultra-Processed Foods: Hall-Studie mit plus 508 kcal pro Tag auf gleicher Kalorienskala, Textur und Essgeschwindigkeit sowie sinnvolle verarbeitete Alltags-Basics.",
    parts: [
      {
        id: "hall",
        label: "1 · Hall-RCT (2019)",
        subtitle: "+508 kcal/Tag bei gleichen Makros",
        detail:
          "In der stationären Crossover-RCT von Hall et al. (2019, n = 20) nahmen Erwachsene unter hochverarbeiteter Kost ad libitum +508 kcal/Tag mehr auf (~2 980 vs. ~2 470 kcal/Tag) und legten +0,9 kg zu (vs. −0,9 kg unverarbeitet).",
      },
      {
        id: "textur",
        label: "2 · Textur & Tempo",
        subtitle: "Weich + energiedicht = schneller gegessen",
        detail:
          "Forde et al. (2020; 327 Lebensmittel) verbinden weiche Textur und hohe Energiedichte mit schnellerer Essgeschwindigkeit (bei weiterem Forschungsbedarf zu kausalen Mechanismen). Lane et al. (2024) stufen UPF-Beobachtungsdaten nach GRADE meist als niedrig ein.",
      },
      {
        id: "basics",
        label: "3 · Kluge Basics",
        subtitle: "TK-Gemüse, Linsen im Glas, Vollkornbrot",
        detail:
          "Sinnvoll verarbeitete Grundlebensmittel mit kurzer Zutatenliste (TK-Naturgemüse, passierte Tomaten, gekochte Hülsenfrüchte, Naturjoghurt) sparen Zeit und verbessern die Ernährungsqualität.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["upf-verarbeitungsgrad"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("upf-verarbeitungsgrad", 0, sel, "1. Hall-RCT 2019: Plus 508 Kilokalorien pro Tag", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="148" y="58" text-anchor="middle" class="svg-sub-tiny">Ad libitum (kcal/Tag)</text>
        <rect x="64" y="102" width="44" height="50" rx="5" class="svg-ok-fill" opacity="0.7"/>
        <text x="86" y="96" text-anchor="middle" class="svg-sub-tiny">~2 470</text>
        <text x="86" y="166" text-anchor="middle" class="svg-sub-tiny">Unverarb.</text>
        <rect x="144" y="90" width="44" height="62" rx="5" class="svg-warn-fill" opacity="0.75"/>
        <text x="166" y="84" text-anchor="middle" class="svg-sub-tiny">+508 kcal</text>
        <text x="166" y="166" text-anchor="middle" class="svg-sub-tiny">UPF</text>
        <text x="129" y="188" text-anchor="middle" class="svg-label">Hall et al. (2019)</text>
        <text x="129" y="206" text-anchor="middle" class="svg-sub">−0,9 kg vs. +0,9 kg · n = 20</text>
      </g>
      <g ${hotspot("upf-verarbeitungsgrad", 1, sel, "2. Textur und Essgeschwindigkeit", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="84" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="360" y="102" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Weich + dicht → schnell</text>
        <rect x="269" y="120" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="138" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Bissfest + Fasern → ruhig</text>
        <text x="360" y="188" text-anchor="middle" class="svg-label">Essgeschwindigkeit</text>
        <text x="360" y="206" text-anchor="middle" class="svg-sub">Forde et al. (2020) · GRADE</text>
      </g>
      <g ${hotspot("upf-verarbeitungsgrad", 2, sel, "3. Sinnvoll verarbeitete Alltags-Basics", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="502" y="76" width="178" height="24" rx="6" fill="var(--viz-a)" opacity="0.2"/>
        <text x="591" y="92" text-anchor="middle" class="svg-sub-tiny">TK-Naturgemüse (100 %)</text>
        <rect x="502" y="106" width="178" height="24" rx="6" fill="var(--viz-a)" opacity="0.2"/>
        <text x="591" y="122" text-anchor="middle" class="svg-sub-tiny">Linsen &amp; Bohnen im Glas</text>
        <rect x="502" y="136" width="178" height="24" rx="6" fill="var(--viz-a)" opacity="0.2"/>
        <text x="591" y="152" text-anchor="middle" class="svg-sub-tiny">Naturjoghurt &amp; Vollkornbrot</text>
        <text x="591" y="188" text-anchor="middle" class="svg-label">Kluge Basics nutzen</text>
        <text x="591" y="206" text-anchor="middle" class="svg-sub">Alltagshelfer statt Panik</text>
      </g>
    </svg>`,
  },

  "alltagsteller-makros": {
    id: "alltagsteller-makros",
    title: "Alltagsteller nach DGE 2024: Pflanzenbetont, gute Fette & Salz-Check",
    caption: "Wähle eine Säule für die konkreten DGE-2024- und WHO-Orientierungswerte.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Alltagsteller nach DGE 2024: pflanzliche Basis, Fettqualität und Fleischgrenze sowie Salzreduktion und Sicherheits-Leitplanken.",
    parts: [
      {
        id: "basis",
        label: "1 · Pflanzliche Basis",
        subtitle: "≥ 5 Portionen · Vollkorn · Hülsenfrüchte",
        detail:
          "Mindestens 5 Portionen Gemüse/Obst täglich, konsequent Vollkorn (≥ 30 g Ballaststoffe), mindestens 1×/Woche Hülsenfrüchte und täglich eine kleine Handvoll Nüsse (für Kleinkinder laut Netzwerk Gesund ins Leben nur gemahlen/Mus).",
      },
      {
        id: "fett-fleisch",
        label: "2 · Fett & Fleisch",
        subtitle: "Pflanzenöle · ≤ 300 g Fleisch/Wurst",
        detail:
          "Mehrfach ungesättigte Pflanzenfette (Hooper 2020) sowie Olivenöl/Nüsse (PREDIMED 2018; HR 0,69/0,72) schützen das Herz-Kreislauf-System. Fleisch und Wurst begrenzt die DGE 2024 auf höchstens 300 g/Woche.",
      },
      {
        id: "salz-b12",
        label: "3 · Salz & Kostform",
        subtitle: "Erw. ≤ 6 g · Kind ~1 g · Vegan = B12",
        detail:
          "DEGS1-Alltag: 8,4 g (Frauen) bzw. 10,0 g (Männer) — Erwachsenen-Ziel ≤ 6 g (WHO < 5 g); für Kleinkinder (1–3 J.) nennt die DGE ~1 g Salz (Kinderportion vor dem Salzen abnehmen). Vegane Kost: zwingend Vitamin B12.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["alltagsteller-makros"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("alltagsteller-makros", 0, sel, "1. Pflanzliche Basis: Gemüse, Vollkorn und Hülsenfrüchte", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <circle cx="129" cy="112" r="42" fill="none" stroke="var(--line)" stroke-width="2"/>
        <path d="M129 70 A42 42 0 0 0 129 154 Z" fill="var(--viz-a)" opacity="0.4"/>
        <path d="M129 70 A42 42 0 0 1 171 112 L129 112 Z" fill="var(--viz-b)" opacity="0.4"/>
        <path d="M171 112 A42 42 0 0 1 129 154 L129 112 Z" fill="var(--viz-c)" opacity="0.4"/>
        <text x="108" y="116" text-anchor="middle" class="svg-sub-tiny">½ Gem.</text>
        <text x="148" y="100" text-anchor="middle" class="svg-sub-tiny">¼ VK</text>
        <text x="148" y="130" text-anchor="middle" class="svg-sub-tiny">¼ Eiw.</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Teller-Prinzip</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">≥ 5 Portionen · Vollkorn</text>
      </g>
      <g ${hotspot("alltagsteller-makros", 1, sel, "2. Gute Pflanzenöle und maximal 300 Gramm Fleisch pro Woche", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="80" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="98" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Raps-, Oliven-, Walnussöl</text>
        <rect x="269" y="118" width="182" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="136" text-anchor="middle" class="svg-sub-tiny" font-weight="700">≤ 300 g Fleisch/Wurst/Wo.</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Fett &amp; Fleisch</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">DGE 2024 · PREDIMED</text>
      </g>
      <g ${hotspot("alltagsteller-makros", 2, sel, "3. Salz reduzieren und Sicherheits-Leitplanken", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <text x="510" y="88" class="svg-sub-tiny">DEGS1 Ø Männer: 10,0 g/Tag</text>
        <rect x="510" y="94" width="160" height="12" rx="6" class="svg-track"/>
        <rect x="510" y="94" width="160" height="12" rx="6" class="svg-warn-fill" opacity="0.7"/>
        <text x="510" y="124" class="svg-sub-tiny">Erw.-Ziel: ≤ 6 g (Kind ~1 g)</text>
        <rect x="510" y="130" width="160" height="12" rx="6" class="svg-track"/>
        <rect x="510" y="130" width="96" height="12" rx="6" class="svg-ok-fill"/>
        <text x="591" y="160" text-anchor="middle" class="svg-sub-tiny">Vegan: B12 · Kind: gemahlen</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Salz &amp; Leitplanken</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Sparsam Jodsalz nutzen</text>
      </g>
    </svg>`,
  },

  "zutatenliste-lmiv": {
    id: "zutatenliste-lmiv",
    title: "Drei Prüfstellen auf der Verpackungsrückseite",
    caption: "Klicke eine Station an, um LMIV, Health Claims und Kinder-Marketing sicher zu trennen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Lebensmittelkennzeichnung: absteigende Zutatenliste und QUID, ohne Zuckerzusatz nach Verordnung 1924/2006 und Kinderlebensmittel-Check.",
    parts: [
      {
        id: "lmiv",
        label: "1 · LMIV-Reihenfolge",
        subtitle: "Gewicht · QUID · 14 Allergene",
        detail:
          "Die ersten drei Zutaten zeigen das echte Rezept; bei Brot gilt „Vollkornbrot“ erst ab 90 % Vollkorngetreide (Leitsätze). QUID nennt den Prozentanteil beworbener Zutaten (z. B. 6 % Erdbeeren), und glutenhaltiges Getreide steht namentlich hervorgehoben (WEIZEN, ROGGEN, GERSTE, HAFER).",
      },
      {
        id: "claims",
        label: "2 · Health Claims",
        subtitle: "„Ohne Zuckerzusatz“ ≠ zuckerfrei",
        detail:
          "Geregelt in VO (EG) Nr. 1924/2006: kein zugesetzter Zucker und keine süßenden Zusätze — aber natürlicher Zucker zählt weiter voll mit. Nach § 3 Abs. 6/7 FrSaftErfrischGetrV gilt „ohne Zuckerzusatz“ für Nektar/Mus; für reinen Fruchtsaft gilt „Fruchtsäfte enthalten nur von Natur aus vorkommende Zucker“.",
      },
      {
        id: "kinder",
        label: "3 · Kinder-Marketing",
        subtitle: "Keine geschützte Qualitätskategorie",
        detail:
          "Der Marktcheck der Verbraucherzentrale Baden-Württemberg e. V. (März 2025) zeigt: Produkte mit Comic-Figuren (Süßwaren, Schokolade, Cerealien) enthalten überwiegend viel Zucker und oft auch viel Fett.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["zutatenliste-lmiv"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("zutatenliste-lmiv", 0, sel, "1. LMIV-Zutatenliste: absteigendes Gewicht und QUID", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="76" width="182" height="22" rx="5" fill="var(--viz-a)" opacity="0.32"/>
        <text x="46" y="91" class="svg-sub-tiny" font-weight="600">1. Hauptzutat (größter Anteil)</text>
        <rect x="38" y="104" width="142" height="22" rx="5" fill="var(--viz-a)" opacity="0.2"/>
        <text x="46" y="119" class="svg-sub-tiny" font-weight="600">2. Zucker / Fett?</text>
        <rect x="38" y="132" width="110" height="22" rx="5" class="svg-track"/>
        <text x="46" y="147" class="svg-sub-tiny" font-weight="600">3. QUID (6 %)</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Zutaten &amp; QUID</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">EU-LMIV · 14 Allergene</text>
      </g>
      <g ${hotspot("zutatenliste-lmiv", 1, sel, "2. Health Claims: Ohne Zuckerzusatz ist nicht zuckerfrei", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="78" width="182" height="30" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="97" text-anchor="middle" class="svg-tiny">„Ohne Zuckerzusatz“</text>
        <text x="360" y="128" text-anchor="middle" class="svg-sub-tiny" font-weight="600">≠ zuckerfrei (≤ 0,5 g/100 g)</text>
        <text x="360" y="148" text-anchor="middle" class="svg-sub-tiny">Fruchtzucker zählt weiter mit!</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">VO (EG) 1924/2006</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Nektar/Mus · § 3 FrSaftV</text>
      </g>
      <g ${hotspot("zutatenliste-lmiv", 2, sel, "3. Kinderlebensmittel-Marketing kritisch prüfen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="78" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Front: Comic &amp; Kinder-Optik</text>
        <rect x="500" y="116" width="182" height="28" rx="7" class="svg-row-soft"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="700">Rückseite: 41 g Zucker/100 g</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Kinder-Marketing</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">VZ BW Marktcheck 2025</text>
      </g>
    </svg>`,
  },

  "naehrwerttabelle-nutriscore": {
    id: "naehrwerttabelle-nutriscore",
    title: "100-g-Normierung und Nutri-Score nach Kategorie oder Anlass",
    caption: "Klicke einen Bereich an, um den Portions-Trick und die Nutri-Score-Regel zu vergleichen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Nährwerttabelle: Portions-Trick vs. 100-Gramm-Spalte, freiwilliger Nutri-Score nach Paragraf 4a LMIDV und BZfE-Vergleichsregel.",
    parts: [
      {
        id: "big7",
        label: "1 · Big 7 pro 100 g",
        subtitle: "Portions-Tricks ausschalten",
        detail:
          "30 g Müsli auf der Front verkleinern optisch alle Werte: 7,2 g Zucker pro Portion sind 24 g pro 100 g! Die normierte 100-g/ml-Spalte entlarvt solche Tricks sofort.",
      },
      {
        id: "nutriscore",
        label: "2 · Nutri-Score (§ 4a LMIDV)",
        subtitle: "Freiwillig · seit 2024 geschärft",
        detail:
          "Der Nutri-Score ist in Deutschland nach § 4a LMIDV freiwillig. Seit 2024 bewertet der aktualisierte Algorithmus Zucker, Salz, rotes Fleisch und Ballaststoffe noch strenger (Julia et al., 2025).",
      },
      {
        id: "kategorie",
        label: "3 · Vergleichsregel (BZfE)",
        subtitle: "Gleiche Kategorie oder gleicher Anlass",
        detail:
          "Vergleiche laut BZfE ähnliche Produkte derselben Kategorie (Müsli A vs. B) oder für denselben Verzehrsanlass (Schokoriegel vs. Nüsse als Snack) — nicht Müsli gegen Olivenöl.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["naehrwerttabelle-nutriscore"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("naehrwerttabelle-nutriscore", 0, sel, "1. Big 7 pro 100 Gramm statt kleiner 30-Gramm-Portion", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="48" y="88" class="svg-sub-tiny">Portion (30 g): 7,2 g Zucker</text>
        <rect x="48" y="94" width="162" height="13" rx="6" class="svg-track"/>
        <rect x="48" y="94" width="49" height="13" rx="6" fill="var(--viz-b)" opacity="0.7"/>
        <text x="48" y="126" class="svg-sub-tiny">Pro 100 g: 24,0 g Zucker!</text>
        <rect x="48" y="132" width="162" height="13" rx="6" class="svg-track"/>
        <rect x="48" y="132" width="162" height="13" rx="6" class="svg-warn-fill"/>
        <text x="129" y="182" text-anchor="middle" class="svg-label">100-g-Spalte</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Entlarvt Portions-Tricks</text>
      </g>
      <g ${hotspot("naehrwerttabelle-nutriscore", 1, sel, "2. Freiwilliger Nutri-Score nach Paragraf 4a LMIDV", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="276" y="96" width="30" height="36" rx="6" fill="#1c7a42"/>
        <text x="291" y="119" text-anchor="middle" class="svg-badge-num">A</text>
        <rect x="311" y="96" width="30" height="36" rx="6" fill="#5a8f29"/>
        <text x="326" y="119" text-anchor="middle" class="svg-badge-num">B</text>
        <rect x="346" y="96" width="30" height="36" rx="6" fill="#b58400"/>
        <text x="361" y="119" text-anchor="middle" class="svg-badge-num">C</text>
        <rect x="381" y="96" width="30" height="36" rx="6" fill="#c45c17"/>
        <text x="396" y="119" text-anchor="middle" class="svg-badge-num">D</text>
        <rect x="416" y="96" width="30" height="36" rx="6" fill="#b42828"/>
        <text x="431" y="119" text-anchor="middle" class="svg-badge-num">E</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Nutri-Score (freiwillig)</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">§ 4a LMIDV · Update 2024</text>
      </g>
      <g ${hotspot("naehrwerttabelle-nutriscore", 2, sel, "3. Vergleichsregel nach Produktkategorie oder Verzehrsanlass", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="502" y="78" width="178" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Müsli A vs. Müsli B</text>
        <rect x="502" y="116" width="178" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ Müsli vs. Olivenöl</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Kategorie / Anlass</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">BZfE · Julia et al. (2025)</text>
      </g>
    </svg>`,
  },

  "budget-naehrstoffdichte": {
    id: "budget-naehrstoffdichte",
    title: "Grundpreis (§§ 4, 5 PAngV) & Preis-Nährstoff-Champions",
    caption: "Entdecke, warum Stückpreise täuschen und wie ein 60,00-€-Wochenkorb gelingt.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Budget-Kompetenz: Grundpreis nach Paragraf 4 und 5 PAngV, Abtropfgewicht bei Konserven und günstige Nährstoff-Champions.",
    parts: [
      {
        id: "grundpreis",
        label: "1 · Grundpreis (§ 4 PAngV)",
        subtitle: "Kilopreis statt Stückpreis",
        detail:
          "Ein 200-g-Fitness-Becher für 1,69 € kostet 8,45 €/kg — mehr als das Vierfache eines 1-kg-Naturjoghurts (1,99 €/kg). § 4 PAngV verpflichtet den Handel zur Grundpreisangabe direkt am Regal.",
      },
      {
        id: "abtropf",
        label: "2 · Abtropfgewicht (§ 5)",
        subtitle: "Konserven fair vergleichen",
        detail:
          "§ 5 PAngV legt 1 kg bzw. 1 l als Einheit fest und schreibt bei Konserven mit Aufgussflüssigkeit (Kichererbsen, Bohnen, Mais) den Bezug auf das tatsächliche Abtropfgewicht vor.",
      },
      {
        id: "champions",
        label: "3 · Champions & Rao",
        subtitle: "Hohe Qualität pro Euro",
        detail:
          "Rao et al. (2013) fanden im Schnitt +1,48 USD/Tag für die gesündesten Muster (größter Aufschlag innerhalb Fleisch/Protein mit +0,29 USD/Portion; minimal bei Getreide und Milch). Hafer, Linsen, TK-Naturgemüse, Saisonware und Vollkornbrot entlasten das Budget spürbar.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["budget-naehrstoffdichte"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("budget-naehrstoffdichte", 0, sel, "1. Grundpreis nach Paragraf 4 PAngV vergleichen", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="48" y="88" class="svg-sub-tiny">Fitness-Becher: 8,45 €/kg</text>
        <rect x="48" y="94" width="162" height="13" rx="6" class="svg-track"/>
        <rect x="48" y="94" width="162" height="13" rx="6" class="svg-warn-fill"/>
        <text x="48" y="126" class="svg-sub-tiny">Naturjoghurt 1 kg: 1,99 €/kg</text>
        <rect x="48" y="132" width="162" height="13" rx="6" class="svg-track"/>
        <rect x="48" y="132" width="38" height="13" rx="6" class="svg-ok-fill"/>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Grundpreis (€/kg)</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Pflicht nach § 4 PAngV</text>
      </g>
      <g ${hotspot("budget-naehrstoffdichte", 1, sel, "2. Abtropfgewicht bei Konserven nach Paragraf 5 PAngV", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="302" y="74" width="116" height="78" rx="8" fill="none" stroke="var(--viz-b)" stroke-width="2.2"/>
        <rect x="306" y="78" width="108" height="24" rx="4" class="svg-track"/>
        <text x="360" y="94" text-anchor="middle" class="svg-sub-tiny">Wasser (160 g)</text>
        <rect x="306" y="106" width="108" height="42" rx="4" fill="var(--viz-b)" opacity="0.32"/>
        <text x="360" y="131" text-anchor="middle" class="svg-tiny">240 g Abtropf</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Abtropfgewicht</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Einheiten nach § 5 PAngV</text>
      </g>
      <g ${hotspot("budget-naehrstoffdichte", 2, sel, "3. Preis-Nährstoff-Champions im Wocheneinkauf", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="502" y="76" width="178" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Hafer · Linsen · Kartoffeln</text>
        <rect x="502" y="106" width="178" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="600">TK-Natur- &amp; Saisongemüse</text>
        <rect x="502" y="136" width="178" height="24" rx="6" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Grundpreis → Budget frei</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Qualität pro Euro</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Rao (+1,48 $/Tag) · 60-€-Ziel</text>
      </g>
    </svg>`,
  },

  "einkaufs-umgebungsdesign": {
    id: "einkaufs-umgebungsdesign",
    title: "Umgebungsdesign gegen die 18:30-Uhr-Erschöpfungsfalle",
    caption: "Klicke einen Hebel an, um Einkauf, Sichtbarkeit und Portionsgröße zu verbinden.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Essumgebung: satt mit Standardliste einkaufen, sichtbare 10-Minuten-Abend-Defaults und kleinere Schalen gegen den Portionsgrößeneffekt.",
    parts: [
      {
        id: "liste",
        label: "1 · Satt & Liste",
        subtitle: "Entscheidung vor dem Laden",
        detail:
          "Wer ausgehungert um 18:30 Uhr ohne Liste einkauft, füllt den Korb nach akutem Hunger-Impuls. Eine feste Basisliste nach einer Mahlzeit schützt Budget und Vorrat.",
      },
      {
        id: "defaults",
        label: "2 · Abend-Defaults",
        subtitle: "Zwei 5–10-Minuten-Standards",
        detail:
          "Halte immer zwei komplett mühelose Mahlzeiten auf Augenhöhe griffbereit (z. B. Vollkornbrot + Hummus/Quark + Paprika oder Linsen-Gemüse-Pfanne), damit Lieferdienst nicht die leichteste Option ist.",
      },
      {
        id: "portion",
        label: "3 · Portionsschutz",
        subtitle: "Kleine Schale statt Großtüte",
        detail:
          "Hollands et al. (2015, Cochrane) belegen den robusten Portions- und Packungsgrößeneffekt: Günstige Großpackungen sicher im hinteren Fach lagern und bewusst eine kleine Schale abfüllen.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["einkaufs-umgebungsdesign"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("einkaufs-umgebungsdesign", 0, sel, "1. Satt mit Standardliste einkaufen", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="58" y="74" width="142" height="78" rx="8" fill="none" stroke="var(--viz-a)" stroke-width="2.2"/>
        <text x="72" y="96" class="svg-sub-tiny" font-weight="600">✓ Gemüse &amp; Obst</text>
        <text x="72" y="116" class="svg-sub-tiny" font-weight="600">✓ Vollkorn &amp; Hafer</text>
        <text x="72" y="136" class="svg-sub-tiny" font-weight="600">✓ Linsen &amp; Joghurt</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Satt + Standardliste</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Weniger Impulskäufe</text>
      </g>
      <g ${hotspot("einkaufs-umgebungsdesign", 1, sel, "2. Zwei griffbereite 10-Minuten-Abend-Defaults", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="271" y="78" width="178" height="30" rx="7" class="svg-ok-fill" opacity="0.24"/>
        <text x="360" y="97" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Augenhöhe: Default 1 &amp; 2</text>
        <rect x="271" y="118" width="178" height="30" rx="7" class="svg-track"/>
        <text x="360" y="137" text-anchor="middle" class="svg-sub-tiny">Hinten oben: Snacks</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">18:30-Uhr-Defaults</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Schneller als Lieferdienst</text>
      </g>
      <g ${hotspot("einkaufs-umgebungsdesign", 2, sel, "3. Portionsgrößeneffekt mit kleiner Schale entschärfen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="514" y="78" width="60" height="72" rx="7" class="svg-warn-fill" opacity="0.28" stroke="var(--warn)" stroke-width="1.6"/>
        <text x="544" y="118" text-anchor="middle" class="svg-sub-tiny">Tüte</text>
        <path d="M582 114 H606 M598 106 L608 114 L598 122" fill="none" stroke="var(--viz-c)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M616 106 H670 A27 27 0 0 1 616 106 Z" fill="var(--viz-c)" opacity="0.35" stroke="var(--viz-c)" stroke-width="2"/>
        <text x="643" y="144" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Schale</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Portionsschutz</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Hollands et al. (2015)</text>
      </g>
    </svg>`,
  },

  "mikronaehrstoffe-alltag": {
    id: "mikronaehrstoffe-alltag",
    title: "Vier echte Engpässe sauber lösen — statt blinder Hochdosis-Pillen",
    caption: "Klicke eine Station an, um die aktuellen DGE-, Gesund-ins-Leben- und BfR-Anker zu sehen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Mikronährstoffen: Jod und Vitamin D nach DGE, Folsäure 400 vs. 800 Mikrogramm sowie Eisen-Wechselwirkungen und BfR-Überdosierungsschutz.",
    parts: [
      {
        id: "jod-vitd",
        label: "1 · Jod & Vitamin D",
        subtitle: "Jod 150 µg · Vit. D 20 µg (BfR max. 20 µg)",
        detail:
          "DGE (2025): 150 µg Jod/Tag für Erwachsene (Hebel: sparsam jodiertes Speisesalz; Vorsicht vor Algen-NEM laut DGE FAQ Jod). Vitamin D: 20 µg sind ein Schätzwert; Präparate empfiehlt die DGE nur bei nachgewiesener Unterversorgung UND wenn Kost/Sonne nicht reichen (BfR-PI 27/2023: max. 20 µg/Tag, keine 100-µg-Hochdosis).",
      },
      {
        id: "folsaeure-ss",
        label: "2 · Folsäure (400 / 800 µg)",
        subtitle: "Bis Ende 12. SSW · Jod separat",
        detail:
          "Netzwerk Gesund ins Leben (2026): 400 µg Folsäure/Tag (≥ 4 Wochen vor Konzeption) bzw. 800 µg bei Spätstart — jeweils sofort bis Ende 12. SSW ohne Arzt-Aufschub. Jod: 100–150 µg/Tag in der Schwangerschaft, 100 µg/Tag in der Stillzeit (DGE FAQ Jod: 100 [bis 150] µg) — bei Schilddrüsenerkrankung zwingend erst nach Arztrücksprache!",
      },
      {
        id: "eisen-bfr",
        label: "3 · Eisen & BfR-Schutz",
        subtitle: "Vitamin C hilft · kein Kaffee zur Mahlzeit",
        detail:
          "DGE-Eisen: 11 mg (Männer), 16 mg (prämenopausale) / 14 mg (postmenopausale Frauen). Vitamin C (Paprika/Beeren) fördert pflanzliches Eisen; laut DGE FAQ Eisen während sowie kurz vor/nach Mahlzeiten keinen Kaffee oder schwarzen Tee trinken. BfR FAQ Eisen: kein Eisen-NEM ohne Mangel.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["mikronaehrstoffe-alltag"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("mikronaehrstoffe-alltag", 0, sel, "1. Jod 150 Mikrogramm und Vitamin D 20 Mikrogramm Schätzwert", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Jod 150 µg → Jodsalz</text>
        <rect x="38" y="116" width="182" height="28" rx="7" fill="var(--viz-a)" opacity="0.2"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Vit. D: max. 20 µg (BfR)</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Jod &amp; Vitamin D</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">DGE 2025 · BfR-PI 27/2023</text>
      </g>
      <g ${hotspot("mikronaehrstoffe-alltag", 1, sel, "2. Folsäure 400 vs. 800 Mikrogramm bis Ende 12. SSW und Jod-Vorbehalt", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="76" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">≥ 4 Wo.: 400 µg Folsäure</text>
        <rect x="269" y="106" width="182" height="24" rx="6" fill="var(--viz-b)" opacity="0.24"/>
        <text x="360" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="700">Spätstart: 800 µg Folsäure</text>
        <rect x="269" y="136" width="182" height="24" rx="6" class="svg-warn-fill" opacity="0.2"/>
        <text x="360" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Jod + Schilddrüse → Arzt!</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Folsäure &amp; Jod</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">12. SSW · Schwang./Stillzeit</text>
      </g>
      <g ${hotspot("mikronaehrstoffe-alltag", 2, sel, "3. Pflanzliches Eisen mit Vitamin C und BfR-Überdosierungsschutz", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Linsen + Vitamin C (✓)</text>
        <rect x="500" y="116" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Kaffee/Tee zur Mahlzeit (✕)</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Eisen &amp; BfR-Schutz</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">11 / 16 / 14 mg · kein blindes NEM</text>
      </g>
    </svg>`,
  },

  "kostformen-vegan-trends": {
    id: "kostformen-vegan-trends",
    title: "DGE Vegan (2024) & Diät-Trends im nüchternen RCT-Check",
    caption: "Wähle eine Station, um B12-Pflicht, DIETFITS/Liu-Studien und heimische Alternativen zu prüfen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Kostformen und Diät-Trends: DGE Neubewertung Vegan 2024 mit B12-Pflicht, Langzeit-RCTs bei Übergewicht und Adipositas sowie heimische Basics statt teurer Superfoods.",
    parts: [
      {
        id: "vegan-dge",
        label: "1 · DGE Vegan (2024)",
        subtitle: "B12-Präparat nötig · 4,0 µg = Gesamtzufuhr",
        detail:
          "Gut geplante vegane Kost ist für gesunde Erwachsene laut DGE 2024 möglich — aber nur mit dauerhaftem Vitamin-B12-Präparat und ärztlicher Kontrolle (4,0 µg/Tag ist der Gesamtzufuhr-Schätzwert, keine pauschale Tablettendosis). Für vulnerable Gruppen: weder Empfehlung für noch gegen.",
      },
      {
        id: "rct-trends",
        label: "2 · Diät-RCTs",
        subtitle: "Übergewicht/Adipositas · DIETFITS & Liu",
        detail:
          "Bei Erwachsenen mit Übergewicht/Adipositas zeigten gesundes Low-Fat vs. Low-Carb (Gardner 2018; Sacks 2009) keinen Makro-Vorteil; in Liu et al. (2022) nahmen beide kalorienreduzierten Gruppen ähnlich (~6–8 kg) ab — ohne Zusatzvorteil von 8-h-TRE.",
      },
      {
        id: "heimisch",
        label: "3 · Heimisch statt Hype",
        subtitle: "Leinsamen (≤ 15 g/Mahlz.), Hafer & Beeren",
        detail:
          "Heimische Basics wie Hafer, Walnüsse, Grünkohl, geschrotete Leinsamen (DGE: max. 15 g/Mahlzeit bzw. 20 g/Tag) und heimische Beeren (TK-Beeren laut BfR vor Verzehr auf etwa 90 °C erhitzen) tragen den Alltag ohne teures Superfood-Marketing.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["kostformen-vegan-trends"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("kostformen-vegan-trends", 0, sel, "1. DGE Neubewertung Vegan 2024 mit B12-Pflicht", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="700">Erw.: möglich + B12-Präparat</text>
        <rect x="38" y="116" width="182" height="28" rx="7" fill="var(--viz-a)" opacity="0.2"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Vulnerable: weder für/gegen</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">DGE Vegan 2024</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">4,0 µg Zufuhr · kein Sauerkraut</text>
      </g>
      <g ${hotspot("kostformen-vegan-trends", 1, sel, "2. Langzeit-RCTs bei Übergewicht und Adipositas", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="78" width="182" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Low-Fat ≈ Low-Carb (JAMA)</text>
        <rect x="269" y="116" width="182" height="28" rx="7" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">TRE ≈ Kalorienred. (NEJM)</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Evidenz statt Dogma</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Übergewicht/Adipositas-RCTs</text>
      </g>
      <g ${hotspot("kostformen-vegan-trends", 2, sel, "3. Heimische Basics statt teurer Import-Superfoods", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="76" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Leinsamen ≤ 15 g/Mahlzeit</text>
        <rect x="500" y="106" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="600">TK-Beeren (BfR: erhitzt)</text>
        <rect x="500" y="136" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Hafer, Kohl &amp; Walnüsse</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Heimische Champions</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Alltagsstark ohne Hype</text>
      </g>
    </svg>`,
  },

  "grenzen-essstoerungen-allergien": {
    id: "grenzen-essstoerungen-allergien",
    title: "Klare Grenzen: Alltagswissen vs. Arzt / Beratung vs. Anaphylaxie-Notfall",
    caption: "Klicke eine Stufe an, um Warnzeichen, SGB-V-Wege und die DAAB-Notfallreihenfolge sauber zu trennen.",
    ariaLabel:
      "Dreiteiliges Triage-Schaubild zu klinischen Grenzen: Prävention nach Paragraf 20 SGB V, ärztliche Diagnostik und Therapie nach Paragraf 43 SGB V sowie BIÖG Essstörungen, und DAAB-Anaphylaxie-Notfallplan mit Autoinjektor zuerst und Notruf 112.",
    parts: [
      {
        id: "praevention",
        label: "1 · Prävention (§ 20)",
        subtitle: "Gesunde Alltags-Kurse & Zertifikate",
        detail:
          "§ 20 SGB V unterstützt Präventionskurse für grundsätzlich Gesunde. Verlässliche Qualität zeigen die von Krankenkassen anerkannten Zertifikate: DGE, VDD, VDOE, VFED oder QUETHEB.",
      },
      {
        id: "therapie-bioeg",
        label: "2 · Arzt, § 43 & BIÖG",
        subtitle: "Keine Eigendiagnose · anonyme Hilfe",
        detail:
          "DZG-Regel bei Zöliakie-Verdacht: bis zum Abschluss der ärztlichen Diagnostik unverändert weiter Gluten essen! Bei Erkrankungen ist § 43 SGB V die Basis für ambulante Ernährungstherapie (Kann-Leistung). Bei Essstörungen hilft essstoerungen.bioeg.de.",
      },
      {
        id: "notruf-112",
        label: "3 · Anaphylaxie (DAAB)",
        subtitle: "1. Autoinjektor → 2. Lagern → 3. 112",
        detail:
          "Nach dem DAAB-Anaphylaxie-Notfallplan bei Atemnot, Rachenschwellung oder Kreislaufabfall: Vorhandenen Adrenalin-Autoinjektor sofort als Erstes anwenden, richtig lagern, dann Notruf 112 wählen. Ohne Autoinjektor sofort 112!",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["grenzen-essstoerungen-allergien"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("grenzen-essstoerungen-allergien", 0, sel, "1. Prävention nach Paragraf 20 SGB V und anerkannte Zertifikate", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">§ 20 SGB V: Prävention</text>
        <rect x="38" y="116" width="182" height="28" rx="7" fill="var(--viz-a)" opacity="0.2"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">DGE · VDD · VDOE · VFED</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Gesunde Basis</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Kurse &amp; QUETHEB-Siegel</text>
      </g>
      <g ${hotspot("grenzen-essstoerungen-allergien", 1, sel, "2. Ärztliche Diagnostik, Paragraf 43 SGB V und BIÖG-Portal", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="76" width="182" height="24" rx="6" fill="var(--viz-b)" opacity="0.24"/>
        <text x="360" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">§ 43 SGB V (Kann-Leistung)</text>
        <rect x="269" y="106" width="182" height="24" rx="6" class="svg-warn-fill" opacity="0.2"/>
        <text x="360" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="600">DZG: Gluten vor Test weiter!</text>
        <rect x="269" y="136" width="182" height="24" rx="6" fill="var(--viz-b)" opacity="0.2"/>
        <text x="360" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">BIÖG: essstoerungen.bioeg.de</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Arzt &amp; Fachstelle</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Diagnostik &amp; Essstörungen</text>
      </g>
      <g ${hotspot("grenzen-essstoerungen-allergien", 2, sel, "3. DAAB Anaphylaxie-Notfallplan: Autoinjektor zuerst, dann lagern und Notruf 112", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="78" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.28" stroke="var(--warn)" stroke-width="1.6"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="700">1. Autoinjektor → Lagern</text>
        <rect x="500" y="114" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.2"/>
        <text x="591" y="132" text-anchor="middle" class="svg-sub-tiny" font-weight="700">2. Notruf 112 (ohne Pen: 112!)</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Anaphylaxie-Notfall</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">DAAB-Notfallplan</text>
      </g>
    </svg>`,
  },

  "basisvorrat-komponenten": {
    id: "basisvorrat-komponenten",
    title: "12-Teile-Basisvorrat (4 · 3) & zwei Wochenkomponenten",
    caption: "Entdecke, wie zwölf drehbare Basics und zwei Grundkomponenten den ganzen Werktag tragen.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Basisvorrat: vier Gruppen mit zwölf Grundzutaten, zwei flexible Komponenten statt starrer Tupper-Boxen und sichere BfR-Kühlfrist von zwei bis drei Tagen.",
    parts: [
      {
        id: "vorrat",
        label: "1 · 4 · 3 Basisvorrat",
        subtitle: "12 immer nutzbare Grundbausteine",
        detail:
          "Je 3 Bausteine aus Vollkorn/Stärke (Hafer, Vollkornbrot/-pasta, Kartoffeln), Eiweiß (vorgegarte Linsen/Bohnen im Glas, Quark/Joghurt, Eier), Gemüse (TK-Naturgemüse, passierte Tomaten, Zwiebeln/Karotten) und Fette/Würze (Raps-/Olivenöl, Nüsse, Jodsalz).",
      },
      {
        id: "komponenten",
        label: "2 · 2 Komponenten",
        subtitle: "Abwechslung statt 5 gleicher Boxen",
        detail:
          "Bereite 1–2× pro Woche nur zwei neutrale Grundbausteine vor (z. B. Ofengemüse + Getreide/Hülsenfrüchte) und kombiniere sie unter der Woche mit frischen Toppings — unsere praxisnahe Alltagsempfehlung für knappe Abende.",
      },
      {
        id: "kuehlfrist",
        label: "3 · 2–3 Tage sicher",
        subtitle: "WHO ≤ 2 h RT · BfR flach < 7 °C",
        detail:
          "Gekochte Komponenten laut WHO max. 2 h bei Raumtemperatur stehen lassen, nach BfR in flachen Schalen auf unter +7 °C kühlen und binnen 2 bis 3 Tagen essen. (Monsivais 2014 & Mills 2017 sind Beobachtungsstudien.)",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["basisvorrat-komponenten"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("basisvorrat-komponenten", 0, sel, "1. Zwölf-Teile-Basisvorrat in vier Gruppen", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="76" width="88" height="34" rx="6" fill="var(--viz-a)" opacity="0.22"/>
        <text x="82" y="97" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Vollkorn (3)</text>
        <rect x="132" y="76" width="88" height="34" rx="6" fill="var(--viz-b)" opacity="0.22"/>
        <text x="176" y="97" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Eiweiß (3)</text>
        <rect x="38" y="116" width="88" height="34" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="82" y="137" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Gemüse (3)</text>
        <rect x="132" y="116" width="88" height="34" rx="6" fill="var(--viz-c)" opacity="0.22"/>
        <text x="176" y="137" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Öl/Würze (3)</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">12-Teile-Vorrat</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">4 · 3 drehbare Basics</text>
      </g>
      <g ${hotspot("basisvorrat-komponenten", 1, sel, "2. Zwei modulare Wochenkomponenten für abwechslungsreiche Gerichte", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="76" width="182" height="24" rx="6" fill="var(--viz-b)" opacity="0.24"/>
        <text x="360" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Basis A: Blech Ofengemüse</text>
        <rect x="269" y="106" width="182" height="24" rx="6" fill="var(--viz-b)" opacity="0.24"/>
        <text x="360" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Basis B: Getreide / Linsen</text>
        <rect x="269" y="136" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">→ Bowl · Pfanne · Stulle</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Komponenten-Prep</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Flexibel statt 5× gleich</text>
      </g>
      <g ${hotspot("basisvorrat-komponenten", 2, sel, "3. Sicheres Abkühlen und Verbrauch in zwei bis drei Tagen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">≤ 2 h RT · flach &lt; 7 °C</text>
        <rect x="500" y="116" width="182" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Verbrauch: 2–3 Tage (BfR)</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Sicher &amp; ehrlich</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Beobachtung: Mills / Monsivais</text>
      </g>
    </svg>`,
  },

  "feierabend-low-energy": {
    id: "feierabend-low-energy",
    title: "Zwei Geschwindigkeiten am Feierabend schlagen den Lieferdienst",
    caption: "Klicke einen Modus an, um Zeitbedarf, Bausteine und Sicherheit zu vergleichen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Feierabendküche: 5 bis 10 Minuten Low-Energy-Abendessen ohne Herd, 15 bis 20 Minuten Parallel-Pfanne aus dem Basisvorrat und direkter Vergleich gegen den 35-Minuten-Lieferdienst.",
    parts: [
      {
        id: "low-energy",
        label: "1 · 5–10 Min. Low-Energy",
        subtitle: "Ohne Herd · Akku leer",
        detail:
          "Echtes Roggen-Vollkornbrot (≥ 90 % Vollkorn) + Kräuterquark/Hummus/Ei oder abgespülte vorgegarte Linsen aus dem Glas (BZfE) + Rohkost-Teller + Nüsse: alle 3 Bausteine in ~6–9 Minuten.",
      },
      {
        id: "normal-warm",
        label: "2 · 15–20 Min. Warm",
        subtitle: "Parallel-Pfanne · ≥ 70 °C",
        detail:
          "Vollkornpasta oder vorgekochte Kartoffeln garen parallel zu TK-Naturgemüse, Linsen im Glas und passierten Tomaten — alles (insbesondere TK-Gemüse) mindestens 2 Minuten auf ≥ 70 °C durcherhitzt.",
      },
      {
        id: "vs-lieferdienst",
        label: "3 · Schlägt Lieferdienst",
        subtitle: "6–20 Min. · günstiger & sättigender",
        detail:
          "Während eine Lieferbestellung oft 30–45 Minuten dauert und deutlich mehr kostet, steht dein kompletter Drei-Bausteine-Teller in 6 bis 20 Minuten auf dem Tisch.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["feierabend-low-energy"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("feierabend-low-energy", 0, sel, "1. Fünf bis zehn Minuten Low-Energy-Abendessen ohne Herd", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <text x="46" y="92" class="svg-sub-tiny">Dauer: ~6–9 Min. (kalt)</text>
        <rect x="46" y="98" width="166" height="13" rx="6" class="svg-track"/>
        <rect x="46" y="98" width="42" height="13" rx="6" class="svg-ok-fill"/>
        <rect x="38" y="122" width="182" height="26" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="139" text-anchor="middle" class="svg-sub-tiny" font-weight="600">VK-Brot · Quark/Linsen · Rohkost</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">5–10 Min. Low-Energy</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Akku leer → direkt sicher</text>
      </g>
      <g ${hotspot("feierabend-low-energy", 1, sel, "2. Fünfzehn bis zwanzig Minuten Parallel-Pfanne", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="277" y="92" class="svg-sub-tiny">Dauer: ~15–20 Min. (warm)</text>
        <rect x="277" y="98" width="166" height="13" rx="6" class="svg-track"/>
        <rect x="277" y="98" width="95" height="13" rx="6" fill="var(--viz-b)"/>
        <rect x="269" y="122" width="182" height="26" rx="6" fill="var(--viz-b)" opacity="0.22"/>
        <text x="360" y="139" text-anchor="middle" class="svg-sub-tiny" font-weight="600">VK-Pasta · TK-Gemüse · Linsen</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">15–20 Min. Warm</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">≥ 70 °C (2 Min.) · 1 Pfanne</text>
      </g>
      <g ${hotspot("feierabend-low-energy", 2, sel, "3. Zeitvergleich gegen Lieferdienst", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <text x="508" y="88" class="svg-sub-tiny">Lieferdienst: ~35 Min.</text>
        <rect x="508" y="94" width="166" height="13" rx="6" class="svg-track"/>
        <rect x="508" y="94" width="166" height="13" rx="6" class="svg-warn-fill" opacity="0.75"/>
        <text x="508" y="126" class="svg-sub-tiny">Eigene Modi: 6–20 Min.</text>
        <rect x="508" y="132" width="166" height="13" rx="6" class="svg-track"/>
        <rect x="508" y="132" width="85" height="13" rx="6" class="svg-ok-fill"/>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Schlägt Lieferdienst</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">3/3 Bausteine · deutlich schneller</text>
      </g>
    </svg>`,
  },

  "gar-kuehl-sicherheit": {
    id: "gar-kuehl-sicherheit",
    title: "Temperatur-Schutzschild nach BfR & WHO (Five Keys)",
    caption: "Wähle eine Zone aus, um die exakten Grad- und Zeitgrenzen sicher einzuprägen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Küchensicherheit: Durchgaren und Aufwärmen ab 70 Grad für 2 Minuten sowie Heißhalten ab 60 Grad, Gefahrenzone 10 bis 60 Grad BfR bzw. 5 bis 60 Grad WHO mit 2-Stunden-Grenze, sowie flaches Kühlen unter 7 Grad und MHD vs. Verbrauchsdatum.",
    parts: [
      {
        id: "heiss-70-60",
        label: "1 · ≥ 70 °C / ≥ 60 °C",
        subtitle: "Durchgaren (2 Min.) & Heißhalten",
        detail:
          "BfR: Empfindliche Speisen (Geflügel, Hackfleisch, Ei, Reste sowie TK-Gemüse) an allen Stellen mindestens 2 Minuten auf ≥ 70 °C erhitzen; Tiefkühlbeeren sogar auf etwa 90 °C (hitzeresistente Viren). Heißhalten nur durchgehend bei ≥ 60 °C an allen Stellen.",
      },
      {
        id: "gefahrenzone",
        label: "2 · Gefahrenzone",
        subtitle: "10–60 °C (BfR) · 5–60 °C (WHO)",
        detail:
          "In der Gefahrenzone vermehren sich Bakterien rasch und Sporenbildner (z. B. Bacillus cereus in Reis/Pasta) können hitzestabile Toxine bilden. WHO Five Keys: Gekochtes höchstens 2 Stunden bei Raumtemperatur stehen lassen — nie über Nacht auf dem Herd!",
      },
      {
        id: "kalt-mhd",
        label: "3 · < 7 °C & Daten",
        subtitle: "Flach kühlen · 2–3 Tage · Verbrauchsdatum",
        detail:
          "BfR: Reste in flachen Schalen binnen weniger Stunden auf < 7 °C kühlen (Kühlschrank besser < 5 °C) und binnen 2–3 Tagen essen. BZfE: MHD = Qualitätsdatum (Sinnesprüfung), Verbrauchsdatum = abgelaufene Ware gehört in den Müll!",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["gar-kuehl-sicherheit"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("gar-kuehl-sicherheit", 0, sel, "1. Durchgaren ab 70 Grad für 2 Minuten und Heißhalten ab 60 Grad", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="700">≥ 70 °C · ≥ 2 Min. (Kern)</text>
        <rect x="38" y="116" width="182" height="28" rx="7" fill="var(--viz-a)" opacity="0.22"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Heißhalten: ≥ 60 °C</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Hitze-Schutz</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">BfR-Gar- &amp; Aufwärmregel</text>
      </g>
      <g ${hotspot("gar-kuehl-sicherheit", 1, sel, "2. Gefahrenzone 10 bis 60 Grad BfR beziehungsweise 5 bis 60 Grad WHO", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="78" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.26"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="700">10–60 °C (BfR) · 5–60 (WHO)</text>
        <rect x="269" y="116" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.2"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">WHO: max. 2 h Raumtemp.</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Gefahrenzone meiden</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Nie Topf über Nacht lassen</text>
      </g>
      <g ${hotspot("gar-kuehl-sicherheit", 2, sel, "3. Flaches Kühlen unter 7 Grad und Unterschied MHD vs. Verbrauchsdatum", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="76" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Flach &lt; 7 °C (&lt; 5 °C gut)</text>
        <rect x="500" y="106" width="182" height="24" rx="6" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Reste: 2–3 Tage (BfR)</text>
        <rect x="500" y="136" width="182" height="24" rx="6" class="svg-warn-fill" opacity="0.2"/>
        <text x="591" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Verbrauchsdatum = Stopp!</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Kühlen &amp; Daten</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">MHD prüfen · BZfE &amp; BfR</text>
      </g>
    </svg>`,
  },

  "naehrstoffschonung-acrylamid": {
    id: "naehrstoffschonung-acrylamid",
    title: "Vitaminschonend dünsten, „Vergolden statt verkohlen“ & Reste-Küche",
    caption: "Klicke einen Baustein an, um Garverlust, Acrylamid-Grenze und sichere Resteverwertung zu verbinden.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Gartechnik und Acrylamid: kurzes Dünsten statt Auskochen und vollständiges Durcherhitzen von TK-Gemüse, BfR-Regel Vergolden statt verkohlen ab 120 Grad mit Sprung ab 170 bis 180 Grad und sichere Resteverwertung binnen 2 bis 3 Tagen.",
    parts: [
      {
        id: "duensten",
        label: "1 · Dünsten & TK",
        subtitle: "Wenig Wasser · TK vollständig ≥ 70 °C",
        detail:
          "Folat (DGE FAQ Folat) und Vitamin C sind wasserlöslich und hitzeempfindlich. Kurzes Dünsten mit Deckel oder Dämpfen erhält deutlich mehr als Auskochen — und TK-Naturgemüse wird laut BfR vollständig auf ≥ 70 °C (2 Min.) durcherhitzt.",
      },
      {
        id: "acrylamid",
        label: "2 · ≤ 180 °C (BfR)",
        subtitle: "Ab ~120 °C · Sprung ab 170–180 °C",
        detail:
          "Acrylamid bildet sich beim trockenen Erhitzen stärkereicher Speisen ab ca. 120 °C und steigt ab 170–180 °C sprunghaft an (BfR 2024). Möglichst ≤ 180 °C, nur goldgelb bräunen und verkohlte Stellen entfernen.",
      },
      {
        id: "reste",
        label: "3 · Reste verwandeln",
        subtitle: "Sicher erhitzen · MHD prüfen",
        detail:
          "Sicher gekühlte Reste (< 7 °C, 2–3 Tage) in 10 Minuten zu Pfanne, Suppe oder Sandwich verwandeln (≥ 70 °C / 2 Min.) und MHD-Ware nach Sinnesprüfung nutzen.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["naehrstoffschonung-acrylamid"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("naehrstoffschonung-acrylamid", 0, sel, "1. Kurzes Dünsten und vollständig durcherhitztes Tiefkühl-Naturgemüse", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Dünsten · TK ≥ 70 °C</text>
        <rect x="38" y="116" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ 25 Min. in viel Wasser</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Vitaminschutz</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Folat &amp; Vitamin C erhalten</text>
      </g>
      <g ${hotspot("naehrstoffschonung-acrylamid", 1, sel, "2. BfR Acrylamid-Regel Vergolden statt verkohlen unter 180 Grad", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <text x="277" y="88" class="svg-sub-tiny">Goldgelb (≤ 180 °C)</text>
        <rect x="277" y="94" width="166" height="13" rx="6" class="svg-track"/>
        <rect x="277" y="94" width="96" height="13" rx="6" class="svg-ok-fill"/>
        <text x="277" y="126" class="svg-sub-tiny">&gt; 180 °C (ab ~120 °C Start)</text>
        <rect x="277" y="132" width="166" height="13" rx="6" class="svg-track"/>
        <rect x="277" y="132" width="166" height="13" rx="6" class="svg-warn-fill"/>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Acrylamid senken</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">BfR: Vergolden statt verkohlen</text>
      </g>
      <g ${hotspot("naehrstoffschonung-acrylamid", 2, sel, "3. Sichere Resteverwertung innerhalb von 2 bis 3 Tagen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Pfanne · Suppe · Sandwich</text>
        <rect x="500" y="116" width="182" height="28" rx="7" fill="var(--viz-c)" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">2–3 Tage · ≥ 70 °C (2 Min.)</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Reste nutzen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Spart Geld &amp; Lebensmittel</text>
      </g>
    </svg>`,
  },

  "schwangerschaft-beikost": {
    id: "schwangerschaft-beikost",
    title: "Die ersten 1 000 Tage: Schwangerschaft, Stillzeit & Beikoststart",
    caption: "Klicke eine Phase an, um die Kernanker des Netzwerks Gesund ins Leben zu vergleichen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu den ersten 1 000 Tagen: Schutzregeln vor und in der Schwangerschaft, Infektionsschutz gegen Listeriose und Toxoplasmose sowie Beikoststart im 5. bis 7. Monat nach Reifezeichen.",
    parts: [
      {
        id: "ss-anker",
        label: "1 · Schwangerschaft",
        subtitle: "0 g Alkohol · ≤ 200 mg Koffein · Folsäure & Jod",
        detail:
          "Netzwerk Gesund ins Leben (2026): strikt 0 g Alkohol ab Kinderwunsch, ≤ 200 mg Koffein/Tag, 400 µg Folsäure (≥ 4 Wo. vor Konzeption) bzw. 800 µg bei Spätstart bis Ende 12. SSW sowie Jod (Schwangerschaft 100–150 µg, Stillzeit 100 µg; bei Schilddrüsenerkrankung erst nach Arztrücksprache).",
      },
      {
        id: "infekt-ss",
        label: "2 · Infektionsschutz",
        subtitle: "Listeriose & Toxoplasmose meiden",
        detail:
          "Keine rohen tierischen Produkte, kein geräucherter Fisch, kein Weichkäse mit Schmiere oder Blauschimmelkäse; bodennahes Obst/Gemüse gründlich waschen oder schälen, Eier nur fest, TK-Beeren laut BfR auf etwa 90 °C erhitzen.",
      },
      {
        id: "beikost",
        label: "3 · Beikost & Wasser",
        subtitle: "Beginn 5.–7. Monat (17–26 Wo.)",
        detail:
          "Reifezeichen (Kopf halten, gestützt sitzen, nachlassender Zungenstoßreflex, Interesse), Weiterstillen empfohlen, häufige Allergene nicht verzögern, bei nur selbst gekochtem Brei ~50 µg Jod/Tag beachten und spätestens ab 3. Brei Leitungswasser aus dem Becher.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["schwangerschaft-beikost"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("schwangerschaft-beikost", 0, sel, "1. Schutzregeln vor und in der Schwangerschaft", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="76" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">0 g Alkohol · ≤ 200 mg Kof.</text>
        <rect x="38" y="106" width="182" height="24" rx="6" fill="var(--viz-a)" opacity="0.18"/>
        <text x="129" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Folsäure: 400 / 800 µg</text>
        <rect x="38" y="136" width="182" height="24" rx="6" fill="var(--viz-a)" opacity="0.18"/>
        <text x="129" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Jod: 100–150 / 100 µg</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Schwangerschaft</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Gesund ins Leben (2026)</text>
      </g>
      <g ${hotspot("schwangerschaft-beikost", 1, sel, "2. Schutz vor Listeriose und Toxoplasmose", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="78" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ Roh · Räucherfisch · Schmiere</text>
        <rect x="269" y="116" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Ei fest · TK-Beeren ~90 °C</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Infektionsschutz</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Listeriose &amp; Toxoplasmose</text>
      </g>
      <g ${hotspot("schwangerschaft-beikost", 2, sel, "3. Beikoststart im 5. bis 7. Lebensmonat nach Reifezeichen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="76" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">5.–7. Mon. (17–26 Wo.)</text>
        <rect x="500" y="106" width="182" height="24" rx="6" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Weiterstillen · Reifezeichen</text>
        <rect x="500" y="136" width="182" height="24" rx="6" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Ab 3. Brei: Wasser/Becher</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Beikost &amp; Stillen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Abou-Dakn et al. (2024)</text>
      </g>
    </svg>`,
  },

  "sicherheit-kleinkind-essen": {
    id: "sicherheit-kleinkind-essen",
    title: "Akute Lebensmittelsicherheit im 1.–4. Lebensjahr",
    caption: "Klicke einen Schutzbereich an, um Botulismus-, Aspirations- und Infektionsregeln sauber zu trennen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Kleinkindsicherheit: kein Honig im 1. Lebensjahr gegen Botulismus, exakter Aspirationsschutz für Nüsse, Karotten und Trauben sowie Verzicht auf rohe tierische Produkte und salzarme Kinderportion.",
    parts: [
      {
        id: "botulismus",
        label: "1 · Honig < 1 Jahr tabu",
        subtitle: "BfR: Säuglingsbotulismus",
        detail:
          "Natürlicher Bienenhonig kann Sporen von Clostridium botulinum enthalten — im 1. Lebensjahr strikt weglassen (auch nicht auf Schnuller/Brustwarze oder im Tee; normales Erwärmen tötet Sporen nicht ab).",
      },
      {
        id: "aspiration",
        label: "2 · Textur & Schnitt",
        subtitle: "Nüsse · Karotten · Trauben",
        detail:
          "Nüsse/Mandeln NIE ganz oder gehackt (nur fein gemahlen eingerührt oder glattes Mus dünn aufgestrichen/eingerührt). Harte rohe Karotten fein reiben oder weich garen (Gesund ins Leben / BIÖG). Glatte runde Trauben/Kirschtomaten bei Babys meiden (BIÖG) und für Kleinkinder längs vierteln (NHS).",
      },
      {
        id: "infekt-salz",
        label: "3 · Rohkost & Salz",
        subtitle: "≥ 70 °C · TK-Beeren ~90 °C",
        detail:
          "Keine rohen tierischen Produkte (Rohwurst, Rohmilch, weiche Eier → tierische Speisen ≥ 70 °C / 2 Min.), Tiefkühlbeeren laut BfR auf etwa 90 °C erhitzen. Kinderportion vor dem Salzen abnehmen (DGE 1–3 J.: ~1 g Salz/Tag).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["sicherheit-kleinkind-essen"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("sicherheit-kleinkind-essen", 0, sel, "1. Striktes Honig-Verbot im 1. Lebensjahr wegen Botulismus", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="78" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ Kein Honig &lt; 1 Jahr</text>
        <rect x="38" y="116" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">C. botulinum-Sporen</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Botulismus-Schutz</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">BfR · 1. Lebensjahr</text>
      </g>
      <g ${hotspot("sicherheit-kleinkind-essen", 1, sel, "2. Aspirationsschutz nach Lebensmitteltextur unterscheiden", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="76" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Nüsse: gemahlen / Mus</text>
        <rect x="269" y="106" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Karotte: gerieben / weich</text>
        <rect x="269" y="136" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Trauben: längs vierteln</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Aspirationsschutz</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">BfR · GIL · BIÖG · NHS</text>
      </g>
      <g ${hotspot("sicherheit-kleinkind-essen", 2, sel, "3. Keine rohen Tierprodukte, TK-Beeren auf 90 Grad und Kinderportion vor dem Salzen abnehmen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="78" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Tier ≥ 70 °C · Beeren ~90 °C</text>
        <rect x="500" y="116" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Vor Salzen abnehmen</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Hygiene &amp; Salz</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">BfR · ~1 g Salz (1–3 J.)</text>
      </g>
    </svg>`,
  },

  "getraenke-quetschies-brotdose": {
    id: "getraenke-quetschies-brotdose",
    title: "Kindergetränke, Quetschbeutel-Kritik & 4-Bausteine-Brotdose",
    caption: "Klicke einen Baustein an, um Zahnschutz, Kauen und Kita-Pausenbox zu verbinden.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Kindergetränken und Brotdose: 820 ml Wasser aus Becher oder Tasse, Kritik an Quetschbeuteln wegen Karies und fehlendem Kauen sowie 4-Bausteine-Kita-Brotdose.",
    parts: [
      {
        id: "wasser-becher",
        label: "1 · Wasser & Becher",
        subtitle: "820 ml (1–< 4 J.) · kein Nuckeln",
        detail:
          "Kalt abgelaufenes Leitungswasser oder ungesüßter Tee aus offenem Becher bzw. Tasse ist der beste Durstlöscher — ohne Zucker, ohne zahnschmelzangreifende Säuren und ohne Dauer-Nuckelflasche.",
      },
      {
        id: "quetschies",
        label: "2 · Quetschbeutel-Falle",
        subtitle: "Karies · Säuren · kein Kauen",
        detail:
          "Selbst „100 % Frucht“-Fruchtpüree im Quetschbeutel verleitet zum Dauernuckeln von Fruchtzucker und Säuren (Netzwerk Gesund ins Leben 2023) und umgeht das den zahnschützenden Speichelfluss anregende Kauen.",
      },
      {
        id: "brotdose",
        label: "3 · 4-Fächer-Brotdose",
        subtitle: "Didaktisches 4-Bausteine-Schema",
        detail:
          "Auf Basis von BIÖG & Gesund ins Leben: 1. Vollkornbasis + 2. milder Eiweiß-Belag/Dip + 3. buntes, altersgerecht geschnittenes Gemüse/Obst zum Kauen + 4. Wasser. Spezielle „Kinderlebensmittel“ sind unnötig (VZ Marktcheck 2025 / VZ NRW).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["getraenke-quetschies-brotdose"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("getraenke-quetschies-brotdose", 0, sel, "1. Wasser und ungesüßter Tee aus Becher oder Tasse", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Wasser · Becher/Tasse</text>
        <rect x="38" y="116" width="182" height="28" rx="7" fill="var(--viz-a)" opacity="0.18"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">820 ml/Tag (1–&lt; 4 J.)</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Durstlöscher</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">D-A-CH · Zahnschutz</text>
      </g>
      <g ${hotspot("getraenke-quetschies-brotdose", 1, sel, "2. Kritik an Quetschbeuteln wegen Dauernuckeln und fehlendem Kauen", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="78" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ Dauernuckeln · Karies</text>
        <rect x="269" y="116" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Obststücke kauen</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Quetschbeutel-Check</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Gesund ins Leben (2023)</text>
      </g>
      <g ${hotspot("getraenke-quetschies-brotdose", 2, sel, "3. Einfache 4-Bausteine-Brotdose ohne Kinder-Marketing", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="76" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Vollkorn + Eiweiß-Belag</text>
        <rect x="500" y="106" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Gemüse/Obst sicher klein</text>
        <rect x="500" y="136" width="182" height="24" rx="6" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Keine Comic-Snacks nötig</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Kita-Brotdose</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">BIÖG · VZ Marktcheck 2025</text>
      </g>
    </svg>`,
  },

  "verantwortungsteilung-satter": {
    id: "verantwortungsteilung-satter",
    title: "Verantwortungsteilung nach Satter (sDOR): Zwei klare Bahnen",
    caption: "Klicke eine Bahn an, um Eltern-Aufgaben, Kind-Autonomie und die entlastende Grenze zu sehen.",
    ariaLabel:
      "Dreiteiliges Schaubild zur Verantwortungsteilung nach Satter: Eltern-Bahn mit Was, Wann und Wo, die klare Trennlinie ohne Druck oder Ersatzspeisen sowie die Kind-Bahn mit Ob und Wie viel.",
    parts: [
      {
        id: "eltern-bahn",
        label: "1 · Eltern-Bahn",
        subtitle: "WAS · WANN · WO",
        detail:
          "Eltern wählen ein ausgewogenes Familienangebot (Was), sorgen für verlässliche Mahlzeitenzeiten ohne Dauer-Snacking (Wann) und schaffen einen ruhigen gemeinsamen Essplatz (Wo).",
      },
      {
        id: "trennlinie",
        label: "2 · Doppellinie",
        subtitle: "Kein Druck · kein Ersatzessen",
        detail:
          "Kleine Erstportion anbieten, max. 1–2× freundlich ermutigen ohne Tricks oder Spiele. Beendet das Kind die Mahlzeit, respektieren Eltern das Sättigungssignal und schieben keine Extraspeisen nach.",
      },
      {
        id: "kind-bahn",
        label: "3 · Kind-Bahn",
        subtitle: "OB · WIE VIEL",
        detail:
          "Das gesunde Kind spürt Hunger und Sättigung selbst, darf nachfordern oder aufhören und trainiert dadurch eine verlässliche innere Selbstregulation (Satter 1986/1990; Black & Aboud 2011).",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["verantwortungsteilung-satter"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("verantwortungsteilung-satter", 0, sel, "1. Eltern-Bahn: Was, Wann und Wo", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="76" width="182" height="24" rx="6" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="92" text-anchor="middle" class="svg-sub-tiny" font-weight="600">WAS: Ausgewogene Auswahl</text>
        <rect x="38" y="106" width="182" height="24" rx="6" fill="var(--viz-a)" opacity="0.18"/>
        <text x="129" y="122" text-anchor="middle" class="svg-sub-tiny" font-weight="600">WANN: Fester Rhythmus</text>
        <rect x="38" y="136" width="182" height="24" rx="6" fill="var(--viz-a)" opacity="0.18"/>
        <text x="129" y="152" text-anchor="middle" class="svg-sub-tiny" font-weight="600">WO: Ruhiger Essplatz</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Eltern-Bahn</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Satter sDOR (1986/1990)</text>
      </g>
      <g ${hotspot("verantwortungsteilung-satter", 1, sel, "2. Klare Grenze ohne Druck, Tricks oder Ersatzspeisen", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Kleine Erstportion</text>
        <rect x="269" y="116" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ Tricks · Ersatzessen</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Bleib in deiner Bahn</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Gesund ins Leben · Lohse 2021</text>
      </g>
      <g ${hotspot("verantwortungsteilung-satter", 2, sel, "3. Kind-Bahn: Ob und Wie viel", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="78" width="182" height="28" rx="7" fill="var(--viz-c)" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">OB: Probieren / Ablehnen</text>
        <rect x="500" y="116" width="182" height="28" rx="7" fill="var(--viz-c)" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">WIE VIEL: Hunger &amp; Satt</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Kind-Bahn</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Selbstregulation schützen</text>
      </g>
    </svg>`,
  },

  "picky-eating-ohne-druck": {
    id: "picky-eating-ohne-druck",
    title: "Picky Eating: Warum Druck & Deals scheitern — und Mere Exposure wirkt",
    caption: "Klicke eine Strategie an, um die empirischen Befunde aus RCTs und Metaanalysen zu vergleichen.",
    ariaLabel:
      "Dreiteiliges Schaubild zu Picky Eating: kontraproduktiver Essensdruck nach Galloway 2006, Belohnungshandel nach Birch 1984 sowie wirksames druckfreies Mere Exposure nach Wardle 2003 und Nekitsing 2018.",
    parts: [
      {
        id: "druck",
        label: "1 · Essensdruck (✕)",
        subtitle: "Galloway et al. (2006)",
        detail:
          "„Iss deine Suppe auf!“ löste im Experiment bei Vorschulkindern in der Versuchssituation mehr negative Kommentare und geringeren Verzehr aus.",
      },
      {
        id: "handel",
        label: "2 · Belohnungshandel (✕)",
        subtitle: "Birch et al. (1984) · GIL",
        detail:
          "Im Vorschul-Experiment von Birch (1984) mit ungewohnten Getränken senkte eine „Wenn-dann“-Belohnung die Beliebtheit der Pflicht-Speise — Gesund ins Leben rät klar: Essen nie als Belohnung oder Strafe!",
      },
      {
        id: "exposure",
        label: "3 · Mere Exposure (✓)",
        subtitle: "Nekitsing 2018 · Gesund ins Leben",
        detail:
          "Wiederholtes, druckfreies Anbieten und Probieren in purer Form (oft 8–10+ Probierversuche; Nekitsing 2018: 30 Studien / 44 Arme, n = 4 017; moderate Evidenz laut Gesund ins Leben) baut Akzeptanz auf.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["picky-eating-ohne-druck"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("picky-eating-ohne-druck", 0, sel, "1. Kontraproduktiver Essensdruck nach Galloway 2006", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="78" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ „Iss deine Suppe auf!“</text>
        <rect x="38" y="116" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Mehr Abwehr · weniger gegessen</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Essensdruck</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">Galloway et al. (2006)</text>
      </g>
      <g ${hotspot("picky-eating-ohne-druck", 1, sel, "2. Belohnungshandel mit Nachtisch nach Birch 1984", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="78" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✕ „Erst Erbse, dann Eis“</text>
        <rect x="269" y="116" width="182" height="28" rx="7" class="svg-warn-fill" opacity="0.22"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Gemüse ↓ · Süßes ↑</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Belohnungshandel</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Birch 1984 · Gesund ins Leben</text>
      </g>
      <g ${hotspot("picky-eating-ohne-druck", 2, sel, "3. Wirksames druckfreies Mere Exposure nach Nekitsing 2018", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ 8–10+ Probierversuche</text>
        <rect x="500" y="116" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Druckfrei + Vorbild</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Mere Exposure</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Nekitsing 2018 (n = 4 017)</text>
      </g>
    </svg>`,
  },

  "baukasten-familienessen": {
    id: "baukasten-familienessen",
    title: "Baukasten-Familienessen: Ein Topf, sichere Kinderportion & Mitmachen",
    caption: "Klicke einen Schritt an, um Kurzbestell-Küche dauerhaft durch getrennte Schüsseln zu ersetzen.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Baukasten-Familienessen: gemeinsame salzarme Basis mit Abnehmen der Kinderportion vor dem Salzen, getrennte Schüsseln mit sicherer Komponente und altersgerechtes Einbeziehen.",
    parts: [
      {
        id: "vor-salzen",
        label: "1 · Erst abnehmen",
        subtitle: "Salzarme Basis · nachwürzen",
        detail:
          "Eine gemeinsame Basis nur mit Kräutern kochen, Kinderportion (1–3 J.: ~1 g Salz/Tag) vor dem Salzen abnehmen — Erwachsene würzen am eigenen Teller nach (BIÖG Familienkost).",
      },
      {
        id: "schuesseln",
        label: "2 · Baukasten-Tisch",
        subtitle: "Mind. 1 vertraute Komponente",
        detail:
          "Getreide/Kartoffeln, Eiweiß, gedünstetes Gemüse und Dip stehen einzeln in Schüsseln. Alle essen aus derselben Küche, und mindestens eine vertraute Komponente nimmt den Druck raus.",
      },
      {
        id: "mitmachen",
        label: "3 · Kinder einbeziehen",
        subtitle: "Waschen · Rühren · Wählen",
        detail:
          "Altersgerechte kleine Aufgaben beim Zubereiten machen Zutaten vertraut, fördern Selbstwirksamkeit und hängen laut Dallacker et al. (2019, Beobachtungsstudien) positiv mit der Essqualität zusammen.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["baukasten-familienessen"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("baukasten-familienessen", 0, sel, "1. Basis salzarm kochen und Kinderportion vor dem Salzen abnehmen", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">1. Kinderportion abnehmen</text>
        <rect x="38" y="116" width="182" height="28" rx="7" fill="var(--viz-a)" opacity="0.18"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">2. Erw. am Teller salzen</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Ein Topf · salzarm</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">BIÖG · ~1 g Salz (1–3 J.)</text>
      </g>
      <g ${hotspot("baukasten-familienessen", 1, sel, "2. Getrennte Baukasten-Schüsseln statt Kurzbestell-Küche", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="76" width="86" height="36" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="312" y="98" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Basis (vertraut)</text>
        <rect x="365" y="76" width="86" height="36" rx="7" fill="var(--viz-b)" opacity="0.2"/>
        <text x="408" y="98" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Gemüse</text>
        <rect x="269" y="118" width="86" height="36" rx="7" fill="var(--viz-b)" opacity="0.2"/>
        <text x="312" y="140" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Eiweiß</text>
        <rect x="365" y="118" width="86" height="36" rx="7" fill="var(--viz-b)" opacity="0.2"/>
        <text x="408" y="140" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Dip / Soße</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">Baukasten-Schüsseln</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Keine Extrawurst nötig</text>
      </g>
      <g ${hotspot("baukasten-familienessen", 2, sel, "3. Kinder altersgerecht beim Vorbereiten beteiligen", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Waschen · Rühren · Legen</text>
        <rect x="500" y="116" width="182" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Vertrautheit ohne Zwang</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Altersgerecht helfen</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Dallacker et al. (2019)</text>
      </g>
    </svg>`,
  },

  "familien-wochenrhythmus": {
    id: "familien-wochenrhythmus",
    title: "Familien-Wochenrhythmus: Qualitätsanker ohne Perfektionsdruck",
    caption: "Klicke einen Baustein an, um entspannte Alltagsstrukturen mit realistischer Evidenz zu verbinden.",
    ariaLabel:
      "Dreiteiliges Schaubild zum Familien-Wochenrhythmus: Qualitätsmerkmale gemeinsamer Mahlzeiten ohne Bildschirm, zwei modulare Wochen-Anker plus zwei 10-Minuten-Defaults und gelassener Umgang mit Ausnahmen.",
    parts: [
      {
        id: "tischqualitaet",
        label: "1 · Tisch-Qualität",
        subtitle: "Bildschirm aus · 2–3 h Pausen",
        detail:
          "3 Haupt- + 2 kleine Zwischenmahlzeiten mit 2–3 h essensfreien Pausen (dazwischen nur Wasser/ungesüßter Tee, auch keine Milch), Bildschirmmedien aus, freundliche Atmosphäre (Netzwerk Gesund ins Leben).",
      },
      {
        id: "zwei-anker",
        label: "2 · 2 Anker + Defaults",
        subtitle: "Realistische Arbeitswoche",
        detail:
          "Zwei 20-Minuten-Komponenten-Anker (So + Mi, BfR-sicher flach < 7 °C gekühlt, 2–3 Tage) plus zwei 10-Minuten-Abend-Defaults tragen die ganze Woche ohne Küchen-Burnout.",
      },
      {
        id: "gelassenheit",
        label: "3 · Ohne Perfektion",
        subtitle: "Beobachtungs-Evidenz ehrlich",
        detail:
          "Dallacker et al. (2018/2019) und Yee et al. (2017) stützen sich überwiegend auf Beobachtungsstudien (kleine Effektstärke): hilfreiche Routinen statt Schuldgefühl an Pizza- oder Krankentagen.",
      },
    ],
    renderSvg: (sel) => `<svg class="figure-svg" viewBox="0 0 720 248" role="group" aria-label="${esc(FIGURES["familien-wochenrhythmus"].ariaLabel)}">
      <rect x="0" y="0" width="720" height="248" rx="14" class="svg-canvas"/>
      <g ${hotspot("familien-wochenrhythmus", 0, sel, "1. Qualitätsmerkmale gemeinsamer Mahlzeiten und Essenspausen", "tone-a")}>
        <rect x="24" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(52, 54, 1, "var(--viz-a)")}
        <rect x="38" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="129" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Bildschirm aus · Ruhe</text>
        <rect x="38" y="116" width="182" height="28" rx="7" fill="var(--viz-a)" opacity="0.18"/>
        <text x="129" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">2–3 h Pause (nur Wasser)</text>
        <text x="129" y="182" text-anchor="middle" class="svg-label">Tisch-Qualität</text>
        <text x="129" y="201" text-anchor="middle" class="svg-sub">3 Haupt- + 2 kl. Snacks</text>
      </g>
      <g ${hotspot("familien-wochenrhythmus", 1, sel, "2. Zwei Komponenten-Anker pro Woche plus zwei Abend-Defaults", "tone-b")}>
        <rect x="255" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(283, 54, 2, "var(--viz-b)")}
        <rect x="269" y="78" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="360" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">So + Mi: 2 Prep-Anker</text>
        <rect x="269" y="116" width="182" height="28" rx="7" fill="var(--viz-b)" opacity="0.2"/>
        <text x="360" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">+ 2× 10-Min.-Defaults</text>
        <text x="360" y="182" text-anchor="middle" class="svg-label">2-Anker-Woche</text>
        <text x="360" y="201" text-anchor="middle" class="svg-sub">Kühlen &lt; 7 °C · 2–3 Tage</text>
      </g>
      <g ${hotspot("familien-wochenrhythmus", 2, sel, "3. Ehrliche Einordnung ohne Perfektionsdruck", "tone-c")}>
        <rect x="486" y="26" width="210" height="196" rx="12" class="svg-card"/>
        ${badge(514, 54, 3, "var(--viz-c)")}
        <rect x="500" y="78" width="182" height="28" rx="7" fill="var(--viz-c)" opacity="0.2"/>
        <text x="591" y="96" text-anchor="middle" class="svg-sub-tiny" font-weight="600">Beobachtungs-Evidenz</text>
        <rect x="500" y="116" width="182" height="28" rx="7" class="svg-ok-fill" opacity="0.22"/>
        <text x="591" y="134" text-anchor="middle" class="svg-sub-tiny" font-weight="600">✓ Ausnahmen sind okay</text>
        <text x="591" y="182" text-anchor="middle" class="svg-label">Gelassen bleiben</text>
        <text x="591" y="201" text-anchor="middle" class="svg-sub">Dallacker 2018/19 · Yee 17</text>
      </g>
    </svg>`,
  },
};

export function renderFigure(figureId: string, selectedIndex: number): string {
  const fig = FIGURES[figureId];
  if (!fig) return "";
  const idx = Math.max(0, Math.min(fig.parts.length - 1, selectedIndex));
  const part = fig.parts[idx];
  return `<section class="panel figure-panel" aria-labelledby="fig-${fig.id}">
    <div class="panel-heading"><span class="eyebrow">SCHAUBILD · ENTDECKEN</span></div>
    <h2 id="fig-${fig.id}">${esc(fig.title)}</h2>
    <p class="small">${esc(fig.caption)}</p>
    <div class="figure-frame">${fig.renderSvg(idx)}</div>
    <div class="figure-tabs" role="group" aria-label="Bereiche des Schaubilds">${fig.parts
      .map(
        (p, i) =>
          `<button type="button" class="figure-tab${i === idx ? " active" : ""}" data-figure="${fig.id}" data-part="${i}" aria-pressed="${i === idx}">${esc(p.label)}</button>`,
      )
      .join("")}</div>
    <div class="figure-detail" role="status" aria-live="polite">
      <strong>${esc(part.label)} — ${esc(part.subtitle)}</strong>
      <p>${esc(part.detail)}</p>
    </div>
  </section>`;
}
