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
