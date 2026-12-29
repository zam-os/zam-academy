import type { LabDefinition, LabValues, Stage } from "../model/types";
import { caseLab } from "../lab/case-lab";
import { clamp, line, open, rect, text, W, wrapText } from "../lab/svg";
import { cases, cc, lesson, numberField, textField, withSlips } from "./helpers";
import { fmt } from "../exercises/format";

const STAGE_ID = "stage-1-informationsaustausch";

// ─── Lab 1: Verfeinerte Suchstrategien ───────────────────────────────────────

interface SearchHit {
  title: string;
  year: number;
  domain: string;
  exactPhrase: boolean;
  shop: boolean;
  song: boolean;
  relevant: boolean;
}

const SEARCH_HITS: SearchHit[] = [
  { title: "Biber-Schutz in Bayern (lfu.bayern.de)", year: 2025, domain: "bayern.de", exactPhrase: true, shop: false, song: false, relevant: true },
  { title: "Lebensraum Biber (stmelf.bayern.de)", year: 2024, domain: "bayern.de", exactPhrase: true, shop: false, song: false, relevant: true },
  { title: "Naturpark-Bericht: Biber (bayern.de)", year: 2022, domain: "bayern.de", exactPhrase: true, shop: false, song: false, relevant: true },
  { title: "Merkblatt Biberberatung (lfu.bayern.de)", year: 2016, domain: "bayern.de", exactPhrase: true, shop: false, song: false, relevant: true },
  { title: "Kinderlied: Der kleine Biber in Bayern", year: 2023, domain: "musik.example", exactPhrase: true, shop: false, song: true, relevant: false },
  { title: "Biber-Bettwäsche Bayern · Online-Shop", year: 2025, domain: "shop.example", exactPhrase: false, shop: true, song: false, relevant: false },
  { title: "Flanell-Bettwäsche Biber · Shop", year: 2024, domain: "kauf.example", exactPhrase: false, shop: true, song: false, relevant: false },
  { title: "Reiseblog: Biber an der Isar beobachtet", year: 2023, domain: "blog.example", exactPhrase: false, shop: false, song: false, relevant: true },
  { title: "Alte Schülerzeitung über Biber in Bayern", year: 2012, domain: "schule.example", exactPhrase: true, shop: false, song: false, relevant: true },
  { title: "Vereinsfest FC Bayern · Biber-Maskottchen", year: 2024, domain: "verein.example", exactPhrase: false, shop: false, song: false, relevant: false },
];

function filterHits(v: LabValues): SearchHit[] {
  return SEARCH_HITS.filter((hit) => {
    if (v.begriff === 1 && !hit.exactPhrase) return false;
    if (v.ausschluss === 1 && hit.song) return false;
    if (v.ausschluss === 2 && hit.shop) return false;
    if (v.siteFilter === 1 && hit.domain !== "bayern.de") return false;
    if (hit.year < v.zeitraum) return false;
    return true;
  });
}

function queryString(v: LabValues): string {
  const parts = [v.begriff === 1 ? '"biber in bayern"' : "biber bayern"];
  if (v.ausschluss === 1) parts.push("-lied");
  if (v.ausschluss === 2) parts.push("-bettwäsche -shop");
  if (v.siteFilter === 1) parts.push("site:bayern.de");
  if (v.zeitraum > 2010) parts.push(`ab ${v.zeitraum}`);
  return parts.join(" ");
}

const suchLab: LabDefinition = {
  kind: "ms6-such-labor",
  title: "Such-Filter-Werkstatt",
  intro:
    "Du recherchierst für ein Referat über den Biber in Bayern. Kombiniere exakte Wortfolge, Ausschlusswörter, Domain-Filter und Zeitraum so, dass nur passende Fachtreffer bleiben.",
  params: [
    {
      key: "begriff",
      type: "choice",
      label: "Suchbegriff",
      options: [
        { value: 0, label: "biber bayern (lose Wörter)" },
        { value: 1, label: '"biber in bayern" (exakte Wortfolge)' },
      ],
      value: 0,
    },
    {
      key: "ausschluss",
      type: "choice",
      label: "Ausschluss mit Bindestrich (-)",
      options: [
        { value: 0, label: "kein Ausschluss" },
        { value: 1, label: "-lied (Seiten mit ‚lied‘ ausschließen)" },
        { value: 2, label: "-bettwäsche -shop (diese Wörter ausschließen)" },
      ],
      value: 0,
    },
    {
      key: "siteFilter",
      type: "choice",
      label: "Webseiten-Filter",
      options: [
        { value: 0, label: "alle Webseiten" },
        { value: 1, label: "site:bayern.de (amtliche Fachseiten)" },
      ],
      value: 0,
    },
    {
      key: "zeitraum",
      type: "range",
      label: "Nur Treffer ab Jahr",
      unit: "",
      min: 2010,
      max: 2026,
      step: 2,
      value: 2010,
    },
  ],
  readouts: [
    { key: "query", label: "Suchanfrage", compute: (v) => queryString(v) },
    {
      key: "hits",
      label: "Treffer gesamt",
      emphasis: true,
      compute: (v) => {
        const list = filterHits(v);
        const rel = list.filter((h) => h.relevant).length;
        const noise = list.length - rel;
        return `${list.length} (${rel} fachlich · ${noise} unpassend)`;
      },
    },
  ],
  goals: [
    {
      id: "g1",
      text: "Schließe Seiten mit ‚Bettwäsche‘ oder ‚Shop‘ über -bettwäsche -shop aus.",
      check: (v) => v.ausschluss === 2 && filterHits(v).every((h) => !h.shop),
    },
    {
      id: "g2",
      text: "Suche nach der exakten Wortfolge „biber in bayern“ ab dem Jahr 2022.",
      check: (v) => v.begriff === 1 && v.zeitraum >= 2022,
    },
    {
      id: "g3",
      text: "Erreiche eine rein fachliche Liste (mindestens 2 Fachtreffer, 0 unpassende) mit site:bayern.de ab 2022.",
      check: (v) => {
        const list = filterHits(v);
        const rel = list.filter((h) => h.relevant).length;
        const noise = list.length - rel;
        return v.siteFilter === 1 && v.zeitraum >= 2022 && rel >= 2 && noise === 0;
      },
    },
  ],
  witnesses: {
    g1: { begriff: 0, ausschluss: 2, siteFilter: 0, zeitraum: 2010 },
    g2: { begriff: 1, ausschluss: 0, siteFilter: 0, zeitraum: 2022 },
    g3: { begriff: 1, ausschluss: 2, siteFilter: 1, zeitraum: 2022 },
  },
  view: {
    handles: {
      zeitHandle: {
        x: "zeitraum",
        drag(point): Partial<LabValues> {
          const t = clamp((point.x - 44) / 432, 0, 1);
          const yr = Math.round((2010 + t * 16) / 2) * 2;
          return { zeitraum: clamp(yr, 2010, 2026) };
        },
      },
    },
    render(v) {
      const list = filterHits(v);
      const hx = 44 + ((v.zeitraum - 2010) / 16) * 432;
      const queryLines = wrapText(`Suche: ${queryString(v)}`, 56);
      let out = open("Such-Filter-Werkstatt");
      out += rect(20, 10, W - 40, 44, "lab-panel", 'rx="8"');
      queryLines.forEach((ln, idx) => {
        const ly = queryLines.length === 1 ? 37 : 28 + idx * 16;
        out += text(32, ly, ln, "lab-text-small");
      });

      const shown = list.slice(0, 5);
      if (shown.length === 0) {
        out += rect(20, 62, W - 40, 190, "lab-shape", 'rx="10"');
        out += text(260, 160, "Keine Treffer für diesen Filter (Zeitraum lockern!).", "lab-text-muted", "middle");
      } else {
        shown.forEach((hit, idx) => {
          const y = 62 + idx * 38;
          out += rect(20, y, W - 40, 33, hit.relevant ? "lab-fill-ok" : "lab-fill-b", 'rx="8"');
          out += text(32, y + 21, `${hit.relevant ? "✓" : "✗"} ${hit.title}`, hit.relevant ? "lab-text-ok" : "lab-text-b");
          out += text(W - 32, y + 21, String(hit.year), "lab-text-small", "end");
        });
      }
      if (list.length > 5) {
        out += text(260, 266, `… und ${list.length - 5} weitere Treffer`, "lab-text-muted", "middle");
      }

      // Zeitschieber unten
      out += line(44, 294, 476, 294, "lab-thin");
      out += `<g class="lab-handle lab-handle-a" data-handle="zeitHandle" tabindex="0" role="slider" aria-label="Treffer ab Jahr" aria-valuemin="2010" aria-valuemax="2026" aria-valuenow="${v.zeitraum}">`;
      out += `<circle cx="${hx}" cy="294" r="16" class="lab-handle-hit" />`;
      out += `<circle cx="${hx}" cy="294" r="7.5" class="lab-handle-dot" />`;
      out += text(clamp(hx, 64, W - 64), 322, `ab ${v.zeitraum}`, "lab-text-a", "middle");
      out += "</g>";
      out += text(44, 282, "2010", "lab-text-tick");
      out += text(476, 282, "2026", "lab-text-tick", "end");
      return `${out}</svg>`;
    },
  },
};

// ─── Lab 2: Informationsqualität & Medienwirkung ─────────────────────────────

const quellenPrueferLab: LabDefinition = {
  kind: "ms6-quellen-pruefer",
  title: "Quellen-Prüfer für Online-Artikel",
  intro:
    "Bewerte einen Webseiten-Fund anhand von Absender, Tonfall, unabhängigen Belegen und Alter. Ziehe an den Punkten oder stelle die Felder um.",
  params: [
    {
      key: "absender",
      type: "choice",
      label: "Absender / Impressum",
      options: [
        { value: 0, label: "Anonyme Seite ohne Impressum" },
        { value: 1, label: "Werbeartikel eines Herstellers" },
        { value: 2, label: "Fachinstitut / Behörde mit Impressum" },
      ],
      value: 0,
    },
    {
      key: "tonfall",
      type: "choice",
      label: "Sprache und Überschrift",
      options: [
        { value: 0, label: "Reißerisch (‚UNGLAUBLICHER SKANDAL!‘)" },
        { value: 1, label: "Sachlich mit klaren Fakten und Grenzen" },
      ],
      value: 0,
    },
    {
      key: "quellenAnzahl",
      type: "range",
      label: "Unabhängige Belege / Zweitquellen",
      unit: "Quellen",
      min: 0,
      max: 3,
      step: 1,
      value: 0,
    },
    {
      key: "alterJahre",
      type: "range",
      label: "Alter des Beitrags",
      unit: "Jahre",
      min: 0,
      max: 12,
      step: 1,
      value: 10,
    },
  ],
  readouts: [
    {
      key: "vertrauen",
      label: "Vertrauenswürdigkeit",
      compute: (v) =>
        v.absender === 2 && v.tonfall === 1
          ? "Vertrauenswürdig und sachlich"
          : v.absender === 1
            ? "Vorsicht: Werbeinteresse möglich"
            : "Ungeprüft oder reißerisch",
    },
    {
      key: "aktualitaet",
      label: "Aktualität & Belege",
      compute: (v) =>
        `${v.quellenAnzahl} Belege · ${v.alterJahre} ${v.alterJahre === 1 ? "Jahr" : "Jahre"} alt`,
    },
    {
      key: "urteil",
      label: "Qualitätsurteil",
      emphasis: true,
      compute: (v) =>
        v.absender === 2 && v.tonfall === 1 && v.quellenAnzahl >= 2 && v.alterJahre <= 2
          ? "Hohe Informationsqualität"
          : "Noch nicht zitierfähig",
    },
  ],
  goals: [
    {
      id: "g1",
      text: "Wähle eine vertrauenswürdige Quelle mit Impressum und sachlichem Tonfall.",
      check: (v) => v.absender === 2 && v.tonfall === 1,
    },
    {
      id: "g2",
      text: "Stelle mindestens 2 unabhängige Belege und höchstens 2 Jahre Alter ein.",
      check: (v) => v.quellenAnzahl >= 2 && v.alterJahre <= 2,
    },
    {
      id: "g3",
      text: "Erfülle alle vier Qualitätskriterien gleichzeitig (‚Hohe Informationsqualität‘).",
      check: (v) => v.absender === 2 && v.tonfall === 1 && v.quellenAnzahl >= 2 && v.alterJahre <= 2,
    },
  ],
  witnesses: {
    g1: { absender: 2, tonfall: 1, quellenAnzahl: 0, alterJahre: 10 },
    g2: { absender: 0, tonfall: 0, quellenAnzahl: 2, alterJahre: 1 },
    g3: { absender: 2, tonfall: 1, quellenAnzahl: 2, alterJahre: 1 },
  },
  view: {
    handles: {
      belegeHandle: {
        x: "quellenAnzahl",
        drag(point): Partial<LabValues> {
          const t = clamp((point.x - 50) / 180, 0, 1);
          return { quellenAnzahl: clamp(Math.round(t * 3), 0, 3) };
        },
      },
      alterHandle: {
        x: "alterJahre",
        drag(point): Partial<LabValues> {
          const t = clamp((point.x - 280) / 190, 0, 1);
          return { alterJahre: clamp(Math.round(t * 12), 0, 12) };
        },
      },
    },
    render(v) {
      const topOk = v.absender === 2 && v.tonfall === 1;
      const allOk = topOk && v.quellenAnzahl >= 2 && v.alterJahre <= 2;
      const headline =
        v.tonfall === 1
          ? "Trinkwasserbericht 2026: Messwerte im Überblick"
          : "SCHOCK-BERICHT: DAS VERSCHWEIGEN SIE DIR!!";
      const sender =
        v.absender === 2
          ? "Hrsg.: Landesamt für Umwelt · Impressum vollständig"
          : v.absender === 1
            ? "Gesponsert von Filter-Profi GmbH (Anzeige)"
            : "Unbekannter Blog · kein Impressum";

      const bx = 50 + (v.quellenAnzahl / 3) * 180;
      const ax = 280 + (v.alterJahre / 12) * 190;

      let out = open("Quellen-Prüfer");
      out += rect(20, 16, W - 40, 134, allOk ? "lab-fill-ok" : "lab-panel", 'rx="12"');
      out += text(36, 46, headline, v.tonfall === 1 ? "lab-text-ok" : "lab-text-bad");
      out += text(36, 72, sender, v.absender === 2 ? "lab-text-small" : "lab-text-b");
      out += text(
        36,
        102,
        `Belege: ${v.quellenAnzahl}  ·  Alter: ${v.alterJahre} ${v.alterJahre === 1 ? "Jahr" : "Jahre"}`,
        v.quellenAnzahl >= 2 && v.alterJahre <= 2 ? "lab-text-ok" : "lab-text-muted",
      );
      out += rect(36, 114, W - 72, 24, allOk ? "lab-fill-ok" : "lab-bad", 'rx="6"');
      out += text(260, 130, allOk ? "✓ Hohe Informationsqualität bestätigt" : "✗ Prüfkriterien noch nicht alle erfüllt", allOk ? "lab-text-ok" : "lab-text-bad", "middle");

      // Zwei getrennte Regler im SVG
      out += rect(20, 174, 230, 130, "lab-shape", 'rx="10"');
      out += text(135, 198, "Unabhängige Belege", "lab-text", "middle");
      out += line(50, 236, 230, 236, "lab-thin");
      out += `<g class="lab-handle lab-handle-a" data-handle="belegeHandle" tabindex="0" role="slider" aria-label="Anzahl Belege" aria-valuemin="0" aria-valuemax="3" aria-valuenow="${v.quellenAnzahl}">`;
      out += `<circle cx="${bx}" cy="236" r="16" class="lab-handle-hit" />`;
      out += `<circle cx="${bx}" cy="236" r="7.5" class="lab-handle-dot" />`;
      out += text(bx, 266, `${v.quellenAnzahl} Quellen`, v.quellenAnzahl >= 2 ? "lab-text-ok" : "lab-text-bad", "middle");
      out += "</g>";

      out += rect(270, 174, 230, 130, "lab-shape", 'rx="10"');
      out += text(385, 198, "Alter des Beitrags", "lab-text", "middle");
      out += line(280, 236, 470, 236, "lab-thin");
      out += `<g class="lab-handle lab-handle-b" data-handle="alterHandle" tabindex="0" role="slider" aria-label="Alter in Jahren" aria-valuemin="0" aria-valuemax="12" aria-valuenow="${v.alterJahre}">`;
      out += `<circle cx="${ax}" cy="236" r="16" class="lab-handle-hit" />`;
      out += `<circle cx="${ax}" cy="236" r="7.5" class="lab-handle-dot" />`;
      out += text(ax, 266, `${v.alterJahre} J.`, v.alterJahre <= 2 ? "lab-text-ok" : "lab-text-bad", "middle");
      out += "</g>";

      out += text(260, 326, "Ziehe die Punkte oder nutze die Auswahlfelder unten.", "lab-text-muted", "middle");
      return `${out}</svg>`;
    },
  },
};

// ─── Lab 3: Urheberrecht & Creative-Commons-Lizenzprüfer ─────────────────────

interface LicenseCheck {
  allowed: boolean;
  badges: string[];
  reason: string;
}

const LICENSE_NAMES = [
  "Alle Rechte vorbehalten",
  "CC0 (gemeinfrei)",
  "CC BY",
  "CC BY-SA",
  "CC BY-NC",
  "CC BY-ND",
] as const;

const USAGE_NAMES = [
  "Unverändert teilen (+ Quelle)",
  "Privat bearbeiten (nicht teilen)",
  "Bearbeitet teilen (+ Quelle)",
  "Kommerziell nutzen (+ Quelle)",
  "Ohne Urhebernennung teilen",
] as const;

function checkLicense(lizenz: number, nutzung: number): LicenseCheck {
  const badgeMap: string[][] = [
    ["© geschützt"],
    ["CC0", "frei"],
    ["CC", "BY"],
    ["CC", "BY", "SA"],
    ["CC", "BY", "NC"],
    ["CC", "BY", "ND"],
  ];
  const badges = badgeMap[lizenz] ?? ["?"];
  if (lizenz === 0) {
    return {
      allowed: false,
      badges,
      reason: "Ohne Erlaubnis oder freie Lizenz darf ein fremdes Werk nicht frei weitergegeben werden.",
    };
  }
  if (lizenz === 1) {
    return {
      allowed: true,
      badges,
      reason: "CC0 ist gemeinfrei: Nutzung, Bearbeitung und Weitergabe sind frei; eine Fundstelle ist fairer Stil.",
    };
  }
  if (nutzung === 4) {
    return {
      allowed: false,
      badges,
      reason: "Das Kürzel BY verlangt beim Weitergeben immer eine klare Namensnennung des Urhebers.",
    };
  }
  if (lizenz === 4 && nutzung === 3) {
    return {
      allowed: false,
      badges,
      reason: "NC (Non-Commercial) verbietet kommerzielle Zwecke und Verkaufsaktionen.",
    };
  }
  if (lizenz === 5 && nutzung === 1) {
    return {
      allowed: true,
      badges,
      reason: "Erlaubt: CC BY-ND gestattet private Bearbeitungen für sich selbst, solange sie nicht geteilt werden.",
    };
  }
  if (lizenz === 5 && nutzung === 2) {
    return {
      allowed: false,
      badges,
      reason: "ND (No Derivatives) verbietet das Teilen oder Veröffentlichen bearbeiteter Fassungen.",
    };
  }
  if (lizenz === 3 && nutzung === 2) {
    return {
      allowed: true,
      badges,
      reason: "Erlaubt mit Namensnennung – die geteilte Bearbeitung muss aber unter derselben Lizenz (SA) stehen.",
    };
  }
  return {
    allowed: true,
    badges,
    reason: "Diese Nutzung erfüllt die gewählten Creative-Commons-Bedingungen vollständig.",
  };
}

const ccWerkstattLab: LabDefinition = {
  kind: "ms6-cc-werkstatt",
  title: "Creative-Commons-Lizenzprüfer",
  intro:
    "Teste Creative-Commons-Lizenzen gegen fünf Nutzungsfälle – achte besonders bei CC BY-ND auf den Unterschied zwischen rein privatem Bearbeiten und dem Veröffentlichen einer Bearbeitung.",
  params: [
    {
      key: "lizenz",
      type: "choice",
      label: "Lizenz des fremden Bildes",
      options: LICENSE_NAMES.map((label, value) => ({ value, label })),
      value: 0,
    },
    {
      key: "nutzung",
      type: "choice",
      label: "Geplante Nutzung",
      options: [
        { value: 0, label: "Unverändert veröffentlichen (mit vollständiger Quelle)" },
        { value: 1, label: "Privat zuschneiden / notieren (nicht teilen)" },
        { value: 2, label: "Zugeschnitten / beschriftet veröffentlichen (+ Quelle)" },
        { value: 3, label: "Unverändert auf verkauften Heften drucken (kommerziell)" },
        { value: 4, label: "Im Internet ohne Namensnennung posten" },
      ],
      value: 4,
    },
  ],
  readouts: [
    {
      key: "status",
      label: "Ergebnis",
      emphasis: true,
      compute: (v) => (checkLicense(v.lizenz, v.nutzung).allowed ? "Erlaubt" : "Nicht erlaubt"),
    },
    {
      key: "hinweis",
      label: "Begründung",
      compute: (v) => checkLicense(v.lizenz, v.nutzung).reason,
    },
  ],
  goals: [
    {
      id: "g1",
      text: "Prüfe bei CC BY-ND die rein private Bearbeitung (ohne Teilen).",
      check: (v) => v.lizenz === 5 && v.nutzung === 1,
    },
    {
      id: "g2",
      text: "Prüfe bei CC BY-ND das Veröffentlichen einer Bearbeitung und erkenne das Weitergabeverbot.",
      check: (v) => v.lizenz === 5 && v.nutzung === 2,
    },
    {
      id: "g3",
      text: "Wähle das Veröffentlichen einer Bearbeitung mit Quelle und eine CC-Lizenz, die geteilte Bearbeitungen erlaubt.",
      check: (v) => v.nutzung === 2 && v.lizenz >= 1 && checkLicense(v.lizenz, v.nutzung).allowed,
    },
  ],
  witnesses: {
    g1: { lizenz: 5, nutzung: 1 },
    g2: { lizenz: 5, nutzung: 2 },
    g3: { lizenz: 2, nutzung: 2 },
  },
  view: {
    render(v) {
      const res = checkLicense(v.lizenz, v.nutzung);
      let out = open("Creative-Commons-Lizenzprüfer");
      out += rect(24, 18, W - 48, 94, "lab-panel", 'rx="12"');
      out += text(42, 46, `Lizenz: ${LICENSE_NAMES[v.lizenz]}`, "lab-text-big");
      let bx = 42;
      res.badges.forEach((badge) => {
        const bw = Math.max(72, badge.length * 10 + 28);
        out += rect(bx, 60, bw, 34, "lab-fill-a", 'rx="17"');
        out += text(bx + bw / 2, 82, badge, "lab-text-a", "middle");
        bx += bw + 10;
      });

      out += rect(24, 128, W - 48, 54, "lab-shape", 'rx="10"');
      out += text(42, 160, `Plan: ${USAGE_NAMES[v.nutzung]}`, "lab-text");

      const reasonLines = wrapText(res.reason, 56);
      out += rect(24, 198, W - 48, 122, res.allowed ? "lab-fill-ok" : "lab-bad", 'rx="12"');
      out += text(260, 232, res.allowed ? "✓ Nutzung erlaubt" : "✗ Nutzung nicht erlaubt", res.allowed ? "lab-text-ok" : "lab-text-bad", "middle");
      reasonLines.forEach((ln, idx) => {
        const ry = reasonLines.length <= 2 ? 264 + idx * 20 : 258 + idx * 19;
        out += text(260, ry, ln, "lab-text-small", "middle");
      });
      return `${out}</svg>`;
    },
  },
};

// ─── Lab 4: Personenbezogene Daten (Sortier-Werkstatt) ────────────────────────

const datenLab = caseLab({
  kind: "ms6-daten-werkstatt",
  title: "Datenschutz-Werkstatt im Schulalltag",
  intro: "Ordne jeden Alltagssachverhalt der passenden Bewertung zu.",
  categories: [
    "Personenbezogene Daten (besonders schützen)",
    "Allgemeine Sachangabe (unbedenklich)",
    "Sicherheitsrisiko bzw. Rechtsverstoß",
  ],
  cases: [
    {
      short: "Name, Adresse und Geburtsdatum",
      text: "Vollständiger Name, Wohnadresse und Geburtsdatum in einem Online-Formular",
      answer: 0,
      why: "Diese Angaben identifizieren eine bestimmte Person direkt und gehören zu den personenbezogenen Daten.",
      hint: "Kann man damit genau herausfinden, wer gemeint ist und wo die Person wohnt?",
    },
    {
      short: "Juli-Temperatur in Bayern",
      text: "Die durchschnittliche Tagestemperatur im Juli in Bayern (20 Grad Celsius)",
      answer: 1,
      why: "Das ist eine allgemeine Wetterangabe ohne Bezug zu einer einzelnen Person.",
      hint: "Lässt sich aus einer Landestemperatur eine bestimmte Person erkennen?",
    },
    {
      short: "Video eines Mitschülers teilen",
      text: "Ohne zu fragen ein Video eines Mitschülers im Klassenchat weiterleiten",
      answer: 2,
      why: "Das Recht am eigenen Bild schützt Fotos und Videos – Verbreitung ohne Einwilligung ist ein Verstoß.",
      hint: "Darf man Bild- oder Videoaufnahmen anderer einfach ohne deren Zustimmung verschicken?",
    },
    {
      short: "Schulrechner offen lassen",
      text: "Den eigenen Schul-Account nach der Stunde im Computerraum offen stehen lassen",
      answer: 2,
      why: "Unberechtigte Dritte könnten auf deine Dateien und Nachrichten zugreifen – immer abmelden oder sperren.",
      hint: "Was kann passieren, wenn nach dir die nächste Gruppe am selben Platz sitzt?",
    },
    {
      short: "Standortverlauf & Handynummer",
      text: "Standortverlauf und private Handynummer für eine einfache Spiel-App freigeben",
      answer: 0,
      why: "Handynummer und Bewegungsprofil sind personenbezogene Daten, die eine Spiele-App nach Datensparsamkeit nicht braucht.",
      hint: "Bewegungsdaten und Telefonnummern verweisen direkt auf dich.",
    },
    {
      short: "Öffnungszeiten Stadtbücherei",
      text: "Öffnungszeiten der Stadtbücherei auf der öffentlichen Webseite der Gemeinde",
      answer: 1,
      why: "Öffnungszeiten einer Einrichtung betreffen keine einzelne Privatperson.",
      hint: "Geht es um eine Privatperson oder um allgemeine Öffnungszeiten?",
    },
  ],
  goals: [
    { text: "Erkenne beide schützenswerten personenbezogenen Datensätze (Fall 1 und Fall 5).", cases: [0, 4] },
    { text: "Erkenne beide Sicherheitsrisiken bzw. Rechtsverstöße (Fall 3 und Fall 4).", cases: [2, 3] },
    { text: "Ordne alle sechs Fälle richtig ein.", cases: [0, 1, 2, 3, 4, 5] },
  ],
});

// ─── Lab 5: Passwörter & Schutz vor Schadsoftware ────────────────────────────

function charsetSize(code: number): number {
  return [26, 52, 62, 80][code] ?? 26;
}

function minLenForCharset(zeichensatz: number): number {
  if (zeichensatz === 3) return 12;
  if (zeichensatz === 2) return 15;
  if (zeichensatz === 1) return 20;
  return 27; // nur Kleinbuchstaben allein erfüllen keinen 2-Arten-Schutz
}

function strongByLengthAndSet(v: LabValues): boolean {
  return v.laenge >= minLenForCharset(v.zeichensatz);
}

function samplePassword(v: LabValues): string {
  const pool =
    v.persoenlich === 0
      ? "max2014geheim!max2014geh!!"
      : v.zeichensatz === 0
        ? "kranichwolketannegabelmond"
        : v.zeichensatz === 1
          ? "KranichWolkeTanneGabelMond"
          : v.zeichensatz === 2
            ? "Kranich7Wolke4Tanne9Gabel2"
            : "M6k!sZ9#pW3?bL2&tQ8+nR5@yF";
  return pool.slice(0, v.laenge);
}

function comboMagnitude(alphabet: number, len: number): string {
  const log10 = len * Math.log10(alphabet);
  if (log10 < 6) return `ca. ${fmt(Math.round(alphabet ** len), 0)}`;
  if (log10 < 9) return `ca. ${fmt(Math.round(alphabet ** len / 1e6), 0)} Mio.`;
  if (log10 < 12) return `ca. ${fmt(Math.round(alphabet ** len / 1e9), 0)} Mrd.`;
  if (log10 < 15) return `über ${fmt(Math.floor(alphabet ** len / 1e12), 0)} Bio.`;
  return `über 10^${Math.floor(log10)} Möglichkeiten`;
}

const passwortLab: LabDefinition = {
  kind: "ms6-passwort-labor",
  title: "Passwort- und Geräteschutz-Labor",
  intro:
    "Erkunde das Zusammenspiel von Passwortlänge, Zeichenvorrat, Nicht-Erratbarkeit und Einzigartigkeit (z. B. kurzes komplexes Passwort oder lange Passphrase aus mindestens 20 Zeichen).",
  params: [
    {
      key: "laenge",
      type: "range",
      label: "Passwortlänge",
      unit: "Zeichen",
      min: 4,
      max: 26,
      step: 1,
      value: 6,
    },
    {
      key: "zeichensatz",
      type: "choice",
      label: "Verwendete Zeichenarten",
      options: [
        { value: 0, label: "Nur Kleinbuchstaben (26)" },
        { value: 1, label: "Groß- und Kleinbuchstaben (52)" },
        { value: 2, label: "Buchstaben + Ziffern (62)" },
        { value: 3, label: "Groß + Klein + Ziffern + Sonderzeichen (80)" },
      ],
      value: 0,
    },
    {
      key: "persoenlich",
      type: "choice",
      label: "Erratbarkeit & Einzigartigkeit",
      options: [
        { value: 0, label: "Privatdaten / Wörterbuchwort oder mehrfach genutzt" },
        { value: 1, label: "Nicht erratbar (Merksatz/Passphrase) & nur 1 Dienst" },
      ],
      value: 0,
    },
    {
      key: "schutz",
      type: "choice",
      label: "Virenschutz und Updates",
      options: [
        { value: 0, label: "Ausgeschaltet / Updates aufgeschoben" },
        { value: 1, label: "Virenschutz aktuell & Updates aktiviert" },
      ],
      value: 0,
    },
  ],
  readouts: [
    {
      key: "kombis",
      label: "Mögliche Kombinationen",
      compute: (v) => comboMagnitude(charsetSize(v.zeichensatz), v.laenge),
    },
    {
      key: "status",
      label: "Schutzniveau",
      emphasis: true,
      compute: (v) =>
        strongByLengthAndSet(v) && v.persoenlich === 1 && v.schutz === 1
          ? "Sehr gut geschützt"
          : v.persoenlich === 0
            ? "Leicht erratbar oder mehrfach genutzt!"
            : "Zu kurz für den gewählten Zeichensatz oder Geräteschutz offen",
    },
  ],
  goals: [
    {
      id: "g1",
      text: "Teste eine lange Passphrase: mind. 20 Zeichen aus 2 Zeichenarten (Groß/Klein), nicht erratbar und einzigartig.",
      check: (v) => v.persoenlich === 1 && v.zeichensatz === 1 && v.laenge >= 20,
    },
    {
      id: "g2",
      text: "Erreiche starken Schutz über höhere Komplexität: 12 bis 16 Zeichen mit allen 4 Zeichenarten (einzigartig).",
      check: (v) => v.persoenlich === 1 && v.zeichensatz === 3 && v.laenge >= 12 && v.laenge <= 16,
    },
    {
      id: "g3",
      text: "Sichere Passwort und Gerät gemeinsam (‚Sehr gut geschützt‘ inkl. Virenschutz & Updates).",
      check: (v) => strongByLengthAndSet(v) && v.persoenlich === 1 && v.schutz === 1,
    },
  ],
  witnesses: {
    g1: { laenge: 22, zeichensatz: 1, persoenlich: 1, schutz: 0 },
    g2: { laenge: 14, zeichensatz: 3, persoenlich: 1, schutz: 0 },
    g3: { laenge: 22, zeichensatz: 1, persoenlich: 1, schutz: 1 },
  },
  view: {
    handles: {
      laengeHandle: {
        x: "laenge",
        drag(point): Partial<LabValues> {
          const t = clamp((point.x - 44) / 432, 0, 1);
          return { laenge: clamp(Math.round(4 + t * 22), 4, 26) };
        },
      },
    },
    render(v) {
      const lenOk = strongByLengthAndSet(v);
      const pwOk = lenOk && v.persoenlich === 1;
      const allOk = pwOk && v.schutz === 1;
      const minStrong = minLenForCharset(v.zeichensatz);
      const hx = 44 + ((v.laenge - 4) / 22) * 432;
      const sample = samplePassword(v);
      let out = open("Passwort- und Geräteschutz-Labor");
      out += rect(24, 18, W - 48, 66, pwOk ? "lab-fill-ok" : "lab-panel", 'rx="12"');
      out += text(260, 44, `Beispiel: ${sample}`, "lab-text-big", "middle");
      out += text(
        260,
        68,
        `${v.laenge} Zeichen · Zeichenvorrat ${charsetSize(v.zeichensatz)} (${comboMagnitude(charsetSize(v.zeichensatz), v.laenge)})`,
        "lab-text-small",
        "middle",
      );

      // Längen-Handle
      out += line(44, 114, 476, 114, "lab-thin");
      if (minStrong <= 26) {
        const zx = 44 + ((minStrong - 4) / 22) * 432;
        out += rect(zx, 108, 476 - zx, 12, "lab-fill-ok", 'rx="6"');
      }
      out += `<g class="lab-handle lab-handle-a" data-handle="laengeHandle" tabindex="0" role="slider" aria-label="Passwortlänge" aria-valuemin="4" aria-valuemax="26" aria-valuenow="${v.laenge}">`;
      out += `<circle cx="${hx}" cy="114" r="16" class="lab-handle-hit" />`;
      out += `<circle cx="${hx}" cy="114" r="7.5" class="lab-handle-dot" />`;
      out += text(clamp(hx, 64, W - 64), 142, `${v.laenge} Zeichen`, lenOk ? "lab-text-ok" : "lab-text-bad", "middle");
      out += "</g>";

      const thresholdNote =
        minStrong <= 26 ? `${v.zeichensatz + 1} Arten: ≥ ${minStrong} Z.` : "Ab 2 Zeichenarten";
      const checks = [
        { label: `Länge (${v.laenge}) & Vorrat`, ok: lenOk },
        { label: thresholdNote, ok: lenOk },
        { label: "Unerratbar & 1 Dienst", ok: v.persoenlich === 1 },
        { label: "Virenschutz & Updates", ok: v.schutz === 1 },
      ];
      checks.forEach((c, i) => {
        const cx = 24 + (i % 2) * 242;
        const cy = 162 + Math.floor(i / 2) * 56;
        out += rect(cx, cy, 230, 44, c.ok ? "lab-fill-ok" : "lab-bad", 'rx="10"');
        out += text(cx + 115, cy + 27, `${c.ok ? "✓" : "✗"} ${c.label}`, c.ok ? "lab-text-ok" : "lab-text-bad", "middle");
      });

      out += rect(24, 282, W - 48, 36, allOk ? "lab-fill-ok" : "lab-shape", 'rx="10"');
      out += text(260, 304, allOk ? "Starkes einzigartiges Passwort + Geräteschutz" : "Prüfe Länge × Vorrat, Einzigartigkeit und Geräteschutz", allOk ? "lab-text-small lab-text-ok" : "lab-text-muted", "middle");
      return `${out}</svg>`;
    },
  },
};

// ─── Lab 6: Bedeutung von Datensicherung ─────────────────────────────────────

function backupOutcome(v: LabValues): { status: string; ok: boolean; detail: string } {
  if (v.ereignis === 0) {
    return { status: "Normalbetrieb", ok: v.ort >= 2 && v.intervall <= 7, detail: "Teste nun einen Störfall, um die Datensicherung zu prüfen." };
  }
  if (v.ereignis === 1) {
    return v.ort >= 2
      ? { status: "Daten gerettet", ok: true, detail: "Getrennter Speicher überlebt den Defekt der internen Festplatte." }
      : { status: "Datenverlust!", ok: false, detail: "Kopie auf derselben Festplatte fällt beim Hardwaredefekt mit aus." };
  }
  if (v.ereignis === 2) {
    return v.ort === 3
      ? { status: "Daten gerettet", ok: true, detail: "Die getrennte Schulcloud schützt vor Verschlüsselung lokal verbundener Medien." }
      : { status: "Daten gefährdet!", ok: false, detail: "Schadsoftware kann am Laptop angeschlossene Medien mit verschlüsseln." };
  }
  if (v.ort === 0) {
    return { status: "Daten verloren!", ok: false, detail: "Ohne jede Sicherung ist die versehentlich gelöschte Datei weg." };
  }
  return v.intervall <= 7
    ? { status: "Daten aktuell gerettet", ok: true, detail: `Höchstens ${v.intervall} ${v.intervall === 1 ? "Tag" : "Tage"} Arbeitsstand betroffen.` }
    : { status: "Große Datenlücke!", ok: false, detail: `Letzte Sicherung vor ${v.intervall} Tagen – wochenlange Arbeit fehlt.` };
}

const backupLab: LabDefinition = {
  kind: "ms6-backup-labor",
  title: "Datensicherungs-Simulator",
  intro:
    "Wähle Speicherort, Sicherungsabstand und teste verschiedene Schadensfälle, um echte Datensicherung von Scheinsicherheit zu unterscheiden.",
  params: [
    {
      key: "ort",
      type: "choice",
      label: "Wo liegen deine Dateien?",
      options: [
        { value: 0, label: "Nur ein Ordner auf dem Laptop" },
        { value: 1, label: "Zweiter Ordner auf derselben Festplatte" },
        { value: 2, label: "Laptop + externer USB-Stick" },
        { value: 3, label: "Laptop + externer USB-Stick + Schulcloud" },
      ],
      value: 0,
    },
    {
      key: "intervall",
      type: "range",
      label: "Sicherungsabstand",
      unit: "Tage",
      min: 1,
      max: 30,
      step: 1,
      value: 30,
    },
    {
      key: "ereignis",
      type: "choice",
      label: "Simulierter Vorfall",
      options: [
        { value: 0, label: "Kein Vorfall (Normalbetrieb)" },
        { value: 1, label: "Festplatte des Laptops ist defekt" },
        { value: 2, label: "Schadsoftware befällt alle angesteckten Laufwerke" },
        { value: 3, label: "Wichtige Projektdatei heute versehentlich gelöscht" },
      ],
      value: 0,
    },
  ],
  readouts: [
    {
      key: "ergebnis",
      label: "Ergebnis nach Vorfall",
      emphasis: true,
      compute: (v) => backupOutcome(v).status,
    },
    {
      key: "erklaerung",
      label: "Auswirkung",
      compute: (v) => backupOutcome(v).detail,
    },
  ],
  goals: [
    {
      id: "g1",
      text: "Prüfe, was bei ‚Festplatte defekt‘ passiert, wenn die Kopie auf demselben Laptop liegt.",
      check: (v) => v.ort <= 1 && v.ereignis === 1,
    },
    {
      id: "g2",
      text: "Rette die Daten beim Festplattendefekt durch ein getrenntes Speichermedium.",
      check: (v) => v.ort >= 2 && v.ereignis === 1,
    },
    {
      id: "g3",
      text: "Sichere höchstens alle 7 Tage auf zwei getrennten Wegen (Stick + Schulcloud) und bestehe den Schadsoftware-Test.",
      check: (v) => v.ort === 3 && v.intervall <= 7 && v.ereignis === 2,
    },
  ],
  witnesses: {
    g1: { ort: 1, intervall: 30, ereignis: 1 },
    g2: { ort: 2, intervall: 30, ereignis: 1 },
    g3: { ort: 3, intervall: 7, ereignis: 2 },
  },
  view: {
    handles: {
      intervallHandle: {
        x: "intervall",
        drag(point): Partial<LabValues> {
          const t = clamp((point.x - 44) / 432, 0, 1);
          return { intervall: clamp(Math.round(1 + t * 29), 1, 30) };
        },
      },
    },
    render(v) {
      const res = backupOutcome(v);
      const laptopOk = v.ereignis === 0;
      const stickOk = v.ort >= 2 && v.ereignis !== 2;
      const cloudOk = v.ort === 3;
      const hx = 44 + ((v.intervall - 1) / 29) * 432;

      let out = open("Datensicherungs-Simulator");
      const places = [
        { x: 24, title: "Laptop-Festplatte", active: true, safe: laptopOk, note: v.ort === 1 ? "2 Ordner (selbe Platte)" : "Originaldatei" },
        { x: 184, title: "Externer USB-Stick", active: v.ort >= 2, safe: stickOk, note: v.ort >= 2 ? "Getrenntes Medium" : "Nicht genutzt" },
        { x: 344, title: "Schulcloud", active: v.ort === 3, safe: cloudOk, note: v.ort === 3 ? "Räumlich getrennt" : "Nicht genutzt" },
      ];
      places.forEach((p) => {
        const cls = !p.active ? "lab-shape" : p.safe ? "lab-fill-ok" : "lab-bad";
        out += rect(p.x, 22, 150, 96, cls, 'rx="10"');
        out += text(p.x + 75, 52, p.title, "lab-text-small", "middle");
        out += text(p.x + 75, 76, !p.active ? "—" : p.safe ? "✓ intakt" : "✗ betroffen", !p.active ? "lab-text-muted" : p.safe ? "lab-text-ok" : "lab-text-bad", "middle");
        out += text(p.x + 75, 100, p.note, "lab-text-small", "middle");
      });

      const detailLines = wrapText(res.detail, 58);
      out += rect(24, 132, W - 48, 86, res.ok ? "lab-fill-ok" : v.ereignis === 0 ? "lab-panel" : "lab-bad", 'rx="12"');
      out += text(260, 158, res.status, res.ok ? "lab-text-ok" : v.ereignis === 0 ? "lab-text-big" : "lab-text-bad", "middle");
      detailLines.forEach((ln, idx) => {
        const dy = detailLines.length === 1 ? 188 : 182 + idx * 19;
        out += text(260, dy, ln, "lab-text-small", "middle");
      });

      out += text(44, 246, "Sicherungsabstand: jeder 1. bis 30. Tag", "lab-text-small");
      out += line(44, 272, 476, 272, "lab-thin");
      out += rect(44, 266, ((7 - 1) / 29) * 432, 12, "lab-fill-ok", 'rx="6"');
      out += `<g class="lab-handle lab-handle-a" data-handle="intervallHandle" tabindex="0" role="slider" aria-label="Sicherungsabstand in Tagen" aria-valuemin="1" aria-valuemax="30" aria-valuenow="${v.intervall}">`;
      out += `<circle cx="${hx}" cy="272" r="16" class="lab-handle-hit" />`;
      out += `<circle cx="${hx}" cy="272" r="7.5" class="lab-handle-dot" />`;
      out += text(clamp(hx, 64, W - 64), 302, `alle ${v.intervall} Tage`, v.intervall <= 7 ? "lab-text-ok" : "lab-text-bad", "middle");
      out += "</g>";
      return `${out}</svg>`;
    },
  },
};

// ─── Stage 1 Definition ───────────────────────────────────────────────────────

export const STAGE_INFORMATIONSAUSTAUSCH: Stage = {
  id: STAGE_ID,
  stageNumber: 1,
  title: "Digitaler Informationsaustausch",
  subtitle: "Suchstrategien, Informationsqualität, Urheberrecht, Datenschutz, Passwörter und Datensicherung",
  icon: "🔍",
  accent: "#0f766e",
  badgeTitle: "Sicherer Informationsprofi",
  lehrplanLabel: "Inf6 LB 1",
  module: "1",
  lessons: [
    lesson(STAGE_ID, "1", 1, {
      id: "ms6-suchstrategien",
      title: "Verfeinerte Suchstrategien",
      subtitle: "Exakte Wortfolgen, Begriffe ausschließen, Seiten- und Zeitfilter gezielt kombinieren",
      why: "Wer nur ein einzelnes Wort eintippt, bekommt oft unpassende Zufallstreffer – mit Suchoperatoren findest du in Sekunden gezielte Fachseiten.",
      html: `<p>In Klasse 5 hast du bereits erste Internetdienste genutzt und einfache Begriffe in eine Suchmaschine eingegeben. In Klasse 6 lernst du <strong>verfeinerte Suchstrategien</strong>, damit du auch bei schwierigen Schulthemen zielgenau verlässliche Treffer findest.</p>
<ul>
<li><strong>Gezielte Stichwörter:</strong> Verzichte auf lange Fragesätze und kombiniere treffende Fachwörter (z. B. <code>biber lebensraum bayern</code> statt „Wo wohnt eigentlich der Biber?“).</li>
<li><strong>Exakte Wortfolge <code>"..."</code>:</strong> Wörter in Anführungszeichen sucht die Maschine genau in dieser Reihenfolge nebeneinander, etwa <code>"biber in bayern"</code>.</li>
<li><strong>Begriffe ausschließen <code>-wort</code>:</strong> Ein Bindestrich/Minuszeichen direkt vor einem Wort (ohne Leerzeichen dazwischen!) schließt Seiten aus, die dieses Wort enthalten, z. B. <code>-bettwäsche -shop</code>.</li>
<li><strong>Webseiten einschränken <code>site:</code>:</strong> Mit <code>site:bayern.de</code> oder <code>site:.de</code> durchsuchst du gezielt bestimmte Seitenbereiche, z. B. amtliche Landesstellen.</li>
<li><strong>Dateityp &amp; Zeitraum:</strong> Mit <code>filetype:pdf</code> findest du gezielt Arbeitsblätter oder Berichte; über die Filter der Suchmaschine grenzst du Treffer auf aktuelle Jahre ein.</li>
</ul>
<div class="example"><strong>Beispiel:</strong> Die Suche <code>biber bayern</code> zeigt auch Seiten zu Bettwäsche-Shops und Kinderliedern. Erst die verfeinerte Abfrage <code>"biber in bayern" -bettwäsche -shop site:bayern.de</code> blendet diese unpassenden Themen aus und liefert gezielt Fachseiten bayerischer Umweltämter.</div>
<div class="merke"><strong>Merke:</strong> Mit Anführungszeichen (<code>"..."</code>), Ausschluss (<code>-wort</code> ohne Leerzeichen), Domain-Filter (<code>site:</code>), Dateityp (<code>filetype:</code>) und Zeitraum filterst du Treffer gezielt vor.</div>`,
      rule: 'Exakte Wortfolge ("...") + Ausschluss (-wort) + Domain/Typ (site:, filetype:) = präzise Treffer',
      terms: [
        ['Exakte Wortfolge ("...")', 'Findet die Wörter exakt in dieser Reihenfolge', 'Verhindert verstreute Zufallstreffer'],
        ["Ausschluss (-wort)", "Schließt Treffer mit diesem Wort aus (Bindestrich ohne Leerzeichen)", "z. B. jaguar -auto"],
        ["Domain- und Dateifilter", "site:domain.de begrenzt die Seite · filetype:pdf sucht PDF-Dateien", "Ideal für amtliche Berichte und Merkblätter"],
      ],
      quiz: [
        "Mit welcher Eingabe schließt du bei der Suche nach dem Tier ‚Jaguar‘ gezielt Seiten zum Thema ‚Auto‘ aus?",
        "jaguar -auto",
        "jaguar - auto (mit Leerzeichen)",
        "jaguar ohne auto (ausgeschrieben)",
        "Nur der Bindestrich/das Minuszeichen direkt ohne Leerzeichen vor dem unerwünschten Wort (-auto) schließt dieses Wort aus.",
      ],
      lab: suchLab,
      exercises: [
        cases(
          "ms6-suche-operatoren",
          [
            cc(
              "Du suchst genau nach dem Buchtitel ‚Der rote Faden‘ und willst keine Seiten, auf denen die drei Wörter verstreut stehen.",
              '"Der rote Faden" (exakte Wortfolge)',
              ["Der -rote -Faden", "site:Der_rote_Faden"],
              "Anführungszeichen erzwingen genau diese zusammenhängende Wortfolge.",
              "Welches Zeichenpaar hält mehrere Wörter genau in ihrer Reihenfolge zusammen?",
            ),
            cc(
              "Für ein Umweltreferat möchtest du nur amtliche Seiten aus Bayern mit der Endung bayern.de durchsuchen.",
              "biber site:bayern.de",
              ["biber -bayern.de ohne Blogs", "biber filetype:bayern.de"],
              "Mit site:bayern.de grenzt du die Suche auf genau diesen Webseitenbereich ein.",
              "Welcher Suchoperator beschränkt Treffer auf eine bestimmte Internet-Domain?",
            ),
            cc(
              "Du möchtest nur Informationsblätter im PDF-Format zum Thema Hochwasserschutz finden.",
              "hochwasserschutz filetype:pdf",
              ["hochwasserschutz -pdf (ohne Datei)", '"hochwasserschutz pdf datei"'],
              "Der Operator filetype:pdf filtert gezielt auf PDF-Dokumente.",
              "Welcher Suchoperator wählt ein bestimmtes Dateiformat aus?",
            ),
          ],
          [
            cc(
              "Für GPG suchst du ein offizielles PDF zum Thema Jugendschutz direkt von einer bayerischen Landesbehörde (bayern.de). Welche Kombination passt?",
              "jugendschutz site:bayern.de filetype:pdf",
              ['"jugendschutz bayern" -pdf', "jugendschutz -site:bayern.de"],
              "site:bayern.de begrenzt die Quelle auf Landesbehörden und filetype:pdf wählt gezielt offizielle Infoblätter.",
              "Kombiniere den Webseiten-Filter für Bayern mit dem passenden Dateityp-Operator.",
            ),
            cc(
              "Eine Schülerin tippt ‚Was ist eigentlich der Unterschied zwischen einem Laptop und einem Tablet bitte?‘ ein und findet Foren. Was hilft am stärksten?",
              "Kurze Schlüsselwörter wie ‚laptop tablet unterschied‘ nutzen",
              ["Alle Wörter der Frage vollständig in Großbuchstaben eintippen und doppelt eingeben", "Jedes Fragewort einzeln in Anführungszeichen setzen"],
              "Suchmaschinen arbeiten mit klaren Schlüsselwörtern viel genauer als mit umgangssprachlichen Füllwörtern.",
              "Braucht eine Suchmaschine höfliche Sätze oder klare Schlüsselwörter?",
            ),
            cc(
              "Für das Jahr 2026 suchst du aktuelle Fahrradregeln und findest viele veraltete Texte aus 2011. Was hilft am zuverlässigsten?",
              "Im Suchfilter den Zeitraum auf das letzte Jahr setzen",
              ["Den Suchbegriff mehrfach wiederholt direkt hintereinander in das Feld tippen", "Die gefundenen Webseiten nach alphabetischer Adresse ordnen"],
              "Der Zeitfilter der Suchmaschine sortiert überholte Treffer aus früheren Jahren aus.",
              "Welches Werkzeug der Suchmaschine schließt veraltete Beiträge aus?",
            ),
          ],
        ),
        {
          id: "ms6-suche-anfrage-bauen",
          make(rng, level) {
            if (level === 1) {
              const casesL1 = [
                {
                  topic: "den Schutz des Eisvogels",
                  phrase: '"eisvogel schutz"',
                  exclude: "restaurant",
                  answer: '"eisvogel schutz" -restaurant',
                  alt: '-restaurant "eisvogel schutz"',
                  noQuotes: "eisvogel schutz -restaurant",
                },
                {
                  topic: "die historische Altstadt von Regensburg",
                  phrase: '"altstadt regensburg"',
                  exclude: "hotel",
                  answer: '"altstadt regensburg" -hotel',
                  alt: '-hotel "altstadt regensburg"',
                  noQuotes: "altstadt regensburg -hotel",
                },
                {
                  topic: "das richtige Verhalten bei Gewitter",
                  phrase: '"verhalten bei gewitter"',
                  exclude: "roman",
                  answer: '"verhalten bei gewitter" -roman',
                  alt: '-roman "verhalten bei gewitter"',
                  noQuotes: "verhalten bei gewitter -roman",
                },
              ];
              const item = rng.pick(casesL1);
              return {
                prompt: `Baue eine verfeinerte Suchanfrage für ${item.topic} als exakte Wortfolge und schließe Treffer zum Wort „${item.exclude}“ aus.`,
                given: [
                  `Exakte Wortfolge: ${item.phrase}`,
                  `Auszuschließen: ${item.exclude}`,
                ],
                formulaHint: 'Setze die exakte Wortfolge in "..." und stelle direkt ohne Leerzeichen vor das auszuschließende Wort ein -.',
                feedbackHint: 'Prüfe beide Operatoren: exakte Wortfolge in "..." und direkt -wort ohne Leerzeichen.',
                fields: [
                  textField(
                    "Suchanfrage",
                    [item.answer, item.alt],
                    'z. B. "wortfolge" -ausschluss',
                    [
                      [item.noQuotes, 'Vergiss die Anführungszeichen "..." um die exakte Wortfolge nicht.'],
                      [`${item.phrase} ${item.exclude}`, `Setze direkt vor „${item.exclude}“ ein - ohne Leerzeichen.`],
                      [`${item.phrase} - ${item.exclude}`, "Zwischen - und dem Wort darf kein Leerzeichen stehen."],
                    ],
                    false,
                    true,
                  ),
                ],
                steps: [
                  `Exakte Wortfolge mit Anführungszeichen: ${item.phrase}`,
                  `Ausschluss direkt mit Bindestrich davor: -${item.exclude}`,
                  `<strong>${item.answer}</strong>`,
                ],
              };
            }
            const casesL2 = [
              {
                thema: "ein PDF zu Wasserkraft auf der Domain bayern.de ohne Seiten mit dem Wort ‚shop‘",
                a1: "wasserkraft site:bayern.de filetype:pdf -shop",
                a2: "wasserkraft filetype:pdf site:bayern.de -shop",
                a3: '"wasserkraft" site:bayern.de filetype:pdf -shop',
                noSite: "wasserkraft filetype:pdf -shop",
                noPdf: "wasserkraft site:bayern.de -shop",
                noExclude: "wasserkraft site:bayern.de filetype:pdf",
              },
              {
                thema: "die exakte Wortfolge ‚solarenergie schule‘ auf der Domain bildung.de als PDF",
                a1: '"solarenergie schule" site:bildung.de filetype:pdf',
                a2: '"solarenergie schule" filetype:pdf site:bildung.de',
                a3: 'site:bildung.de "solarenergie schule" filetype:pdf',
                noSite: '"solarenergie schule" filetype:pdf',
                noPdf: '"solarenergie schule" site:bildung.de',
                noExclude: "solarenergie schule site:bildung.de filetype:pdf",
              },
            ];
            const item = rng.pick(casesL2);
            return {
              prompt: `Formuliere eine Suchanfrage für ${item.thema}.`,
              given: ["Nutze passende Suchoperatoren ohne überflüssige Füllwörter."],
              feedbackHint: "Kombiniere Hauptbegriff, site:-Domain, filetype:pdf und gegebenenfalls -ausschluss direkt ohne Leerzeichen.",
              fields: [
                textField(
                  "Suchanfrage",
                  [item.a1, item.a2, item.a3],
                  "Suchbegriff site:... filetype:...",
                  [
                    [item.noSite, "Ergänze den Domain-Filter site:... laut Aufgabe."],
                    [item.noPdf, "Vergiss den Dateityp-Filter filetype:pdf nicht."],
                    [item.noExclude, "Prüfe, ob noch ein Ausschluss mit - oder exakte Anführungszeichen fehlen."],
                    [
                      item.a1.replace("site:", "site: "),
                      "Nach site: bzw. filetype: darf kein Leerzeichen stehen.",
                    ],
                  ],
                  false,
                  true,
                ),
              ],
              steps: [
                "Bestimme Hauptbegriff bzw. exakte Wortfolge.",
                "Ergänze site:-Filter, filetype:pdf und gegebenenfalls -ausschluss.",
                `<strong>${item.a1}</strong>`,
              ],
            };
          },
        },
      ],
    }),

    lesson(STAGE_ID, "1", 2, {
      id: "ms6-informationsqualitaet",
      title: "Informationen kritisch prüfen und Medienwirkung einschätzen",
      subtitle: "Qualitätskriterien für digitale Informationen anwenden und Beeinflussung erkennen",
      why: "Im Internet kann jede Person alles veröffentlichen – ohne Qualitätsprüfung übernimmst du Fehler, veraltete Zahlen oder versteckte Werbung.",
      html: `<p>Eine Suchmaschine listet Treffer danach auf, wie gut Schlüsselwörter passen – nicht automatisch danach, ob eine Information richtig oder ausgewogen ist. Darum prüfst du digitales Informationsmaterial anhand klarer <strong>Beurteilungskriterien</strong>:</p>
<ul>
<li><strong>Informationsgehalt:</strong> Bietet die Seite nachprüfbare Fakten, Zahlen und Erklärungen statt leerer Behauptungen?</li>
<li><strong>Vertrauenswürdigkeit der Quelle:</strong> Wer steht hinter der Seite (Impressum, Fachbehörde, Museum, Schulbuchverlag oder anonymer Blog)? Verfolgt der Anbieter eigene Verkaufs- oder Werbeziele?</li>
<li><strong>Aktualität:</strong> Wann wurde der Beitrag verfasst oder zuletzt aktualisiert?</li>
<li><strong>Gegenprüfung (Zweitquelle):</strong> Bestätigen zwei voneinander unabhängige, verlässliche Quellen dieselbe Aussage?</li>
<li><strong>Medienwirkung:</strong> Achte darauf, wie Überschriften in Großbuchstaben, dramatische Musik oder bearbeitete Bilder starke Gefühle wie Angst oder Wut auslösen und dadurch Meinungen steuern sollen.</li>
</ul>
<div class="example"><strong>Beispiel:</strong> Ein Video verspricht „DIE WAHRHEIT ÜBER ALLE ENERGY-DRINKS!!“ ohne Namen des Autors und verlinkt direkt auf einen eigenen Shop. Eine Fachseite des Bundeszentrums für Ernährung dagegen nennt Autoren, Datum, Studien und Vor- und Nachteile sachlich.</div>
<div class="merke"><strong>Merke:</strong> Prüfe bei digitalen Informationen stets <strong>Informationsgehalt</strong>, <strong>Vertrauenswürdigkeit (Impressum &amp; Absicht)</strong>, <strong>Aktualität</strong> und eine <strong>Zweitquelle</strong> – und durchschaue emotionale Medienwirkung.</div>`,
      rule: "Qualität = hoher Informationsgehalt + vertrauenswürdige Quelle (Impressum) + Aktualität + Zweitquelle",
      terms: [
        ["Informationsgehalt", "Nachprüfbare Fakten, Zahlen und klare Erklärungen statt bloßer Parolen", "Zeigt, wie ergiebig der Beitrag ist"],
        ["Vertrauenswürdigkeit der Quelle", "Klarer Herausgeber im Impressum, Fachkompetenz, erkennbare Absicht", "Trennt Information von Werbung"],
        ["Medienwirkung", "Gezielter Einsatz von Schlagzeilen, Bildern, Ton und Wortwahl auf Gefühle und Meinung", "Emotionale Aufmachung kritisch hinterfragen"],
      ],
      quiz: [
        "Welche Quelle ist für ein Sachthema im Schulreferat am vertrauenswürdigsten?",
        "Eine Fachseite mit Impressum, aktuellem Datum und belegten Zahlen",
        "Ein bekannter Freizeitblog mit vielen Kommentaren",
        "Ein langer Testbericht direkt auf einer Verkaufsseite des Herstellers",
        "Impressum, Sachlichkeit, Aktualität und Belege zeigen, wer verantwortlich ist und worauf sich die Aussagen stützen.",
      ],
      lab: quellenPrueferLab,
      exercises: [
        cases(
          "ms6-qualitaet-kriterien",
          [
            cc(
              "Auf einer Webseite findest du ein beeindruckendes Ergebnis, aber weder Autor noch Impressum und kein Datum. Wie gehst du vor?",
              "Die Aussage zuerst in einer zweiten, unabhängigen Fachquelle gegenprüfen",
              [
                "Die Zahl übernehmen, weil die Seite modern wirkt",
                "Nachsehen, ob viele Leserinnen positive Kommentare schreiben",
              ],
              "Ohne erkennbare Verantwortliche und Aktualität lässt sich die Zuverlässigkeit nicht einschätzen.",
              "Wie prüfst du Aussagen einer unbekannten Seite?",
            ),
            cc(
              "Was erfährst du beim Blick ins Impressum einer Webseite?",
              "Wer die Seite betreibt und für den Inhalt verantwortlich ist",
              [
                "Wie viele Besucherinnen den Artikel in der vergangenen Woche gelesen und geteilt haben",
                "Welche Lehrkraft die Seite bereits überprüft hat",
              ],
              "Das Impressum benennt Herausgeber und Kontaktadresse – ein zentraler Anhaltspunkt für Seriosität.",
              "Wozu dient das gesetzlich vorgesehene Impressum?",
            ),
            cc(
              "Welche Angabe hilft dir, veraltete Daten auszusortieren?",
              "Das Veröffentlichungs- oder Aktualisierungsdatum des Artikels",
              [
                "Das Datum, an dem dein Computer zuletzt gestartet wurde",
                "Die durchschnittliche Anzahl an Absätzen und Bildern auf der gesamten Startseite",
              ],
              "Besonders bei Bevölkerungs-, Technik- oder Umweltzahlen entscheidet das Erstellungsdatum über die Brauchbarkeit.",
              "Welches Merkmal verrät, wie neu eine Information ist?",
            ),
          ],
          [
            cc(
              "Ein professionell wirkender Artikel auf ‚gesund-kaufen.example‘ warnt vor normalen Trinkflaschen und verlinkt am Ende eine eigene Spezialflasche. Welches Kriterium mahnt zur Vorsicht?",
              "Die Seite verfolgt eine Verkaufsabsicht statt neutraler Aufklärung",
              [
                "Der Artikel nutzt zu viele Fachbegriffe aus Chemie",
                "Der Beitrag wirkt schlicht und nennt kaum Werbeslogans",
              ],
              "Wer eigene Produkte verkauft, hat ein klares Eigeninteresse und wählt Fakten oft einseitig aus.",
              "Frage nach der Absicht des Herausgebers: informieren oder verkaufen?",
            ),
            cc(
              "Du findest eine Zahl aus dem Jahr 2012 zur Smartphone-Nutzung von Jugendlichen. Warum eignet sie sich nicht für einen Bericht über das Jahr 2026?",
              "Sie ist veraltet – die Nutzung hat sich stark verändert",
              [
                "Weil Zahlen aus dem Internet nach genau fünf Jahren rechtlich nicht mehr zitiert werden dürfen",
                "Weil vor über zehn Jahren noch keine Umfragen erlaubt waren",
              ],
              "Technik- und Mediennutzung wandeln sich rasch – ein Beleg aus 2012 beschreibt nicht die heutige Situation.",
              "Welches Qualitätskriterium passt bei einer 14 Jahre alten Technikzahl nicht?",
            ),
            cc(
              "Zwei unabhängige Fachquellen nennen dieselbe Einwohnerzahl, eine kleine Fanseite nennt das Doppelte. Was schließt du daraus?",
              "Den beiden Fachquellen folgen und den Ausreißer streichen",
              [
                "Den Durchschnitt aus allen drei genannten Werten berechnen und als neuen Wert eintragen",
                "Die größere Zahl wählen, weil sie meistens aktueller ist",
              ],
              "Die Gegenprüfung mit mehreren unabhängigen Fachquellen entlarvt Ausreißer und Falschmeldungen.",
              "Wozu dient die Zweitquellen-Prüfung?",
            ),
          ],
        ),
        cases(
          "ms6-medienwirkung-analyse",
          [
            cc(
              "Ein Clip nutzt Gruselmusik, schnelle Schnitte und ‚SCHOCK FÜR ALLE SCHÜLER!!‘. Was soll diese Aufmachung bewirken?",
              "Starke Gefühle wecken, damit man rasch klickt und teilt, bevor man prüft",
              [
                "Nüchtern verschiedene Gegenargumente gegenüberstellen",
                "Eine geordnete Liste von Fachlinks einblenden",
              ],
              "Starke Gefühle überdecken ruhiges Prüfen – genau deshalb prüfen wir Medienwirkung bewusst.",
              "Welche Wirkung haben Schock-Überschriften und dramatische Effekte auf Betrachter?",
            ),
            cc(
              "Warum wirken bearbeitete oder aus dem Zusammenhang gerissene Bilder besonders stark auf Leserinnen und Leser?",
              "Bilder prägen sich sofort emotional ein und bleiben ungeprüft hängen",
              [
                "Weil jedes Foto vor dem Hochladen ins Internet erst amtlich auf Echtheit geprüft werden muss",
                "Weil digitale Bilder immer ihren echten Aufnahmeort zeigen",
              ],
              "Ein Bild erzeugt sofort einen Eindruck – daher prüfen wir Bildquelle, Kontext und mögliche Bearbeitung.",
              "Warum vertrauen viele Menschen Bildern schneller als langem Text?",
            ),
            cc(
              "Woran erkennst du einen sachlichen Bericht im Vergleich zu einem reißerischen Meinungsbeitrag?",
              "An ruhiger Sprache, belegten Fakten und genannten Grenzen",
              [
                "An möglichst vielen Ausrufezeichen, Großbuchstaben und zugespitzten Gefühlsbegriffen im Titel",
                "Daran, dass jede andere Ansicht knapp abgetan wird",
              ],
              "Sachliche Information trennt Fakten von Wertungen und bleibt in der Wortwahl ruhig.",
              "Wie unterscheiden sich sachliche Information und emotionale Beeinflussung sprachlich?",
            ),
          ],
          [
            cc(
              "Ein Video-Creator zeigt ein Getränk ‚zufällig‘ in jedem Clip ohne Werbehinweis und lobt es stark. Wie ordnest du das ein?",
              "Versteckte Produktplatzierung nutzt Sympathie gezielt als Werbung",
              [
                "Es ist eine neutrale Prüfung des Angebots",
                "Ohne offizielles Werbelogo entsteht keine Werbewirkung",
              ],
              "Wer eine bekannte Person mag, übernimmt Empfehlungen unkritischer – genau darauf baut Schleichwerbung.",
              "Warum setzen Unternehmen sympathische Vorbilder statt nüchterner Tabellen ein?",
            ),
            cc(
              "Unter einem reißerischen Beitrag stehen hunderte empörte Kommentare ohne Beleg. Was ist dein nächster Schritt?",
              "Erst Originalquelle und sachliche Fachmedien prüfen",
              [
                "Den Beitrag sofort in der Klassengruppe teilen, damit auch alle anderen schnell mitdiskutieren können",
                "Die häufigste Meinung in den Kommentaren übernehmen",
              ],
              "Viele emotionale Kommentare ersetzen keine geprüften Fakten und verstärken oft nur Gruppendruck.",
              "Bedeuten viele Aufregungs-Kommentare automatisch, dass ein Beitrag stimmt?",
            ),
            cc(
              "Eine Schlagzeile behauptet ‚Fast alle Jugendlichen sitzen nur vor dem Bildschirm‘, beruht aber auf 12 Bekannten. Welche Wirkung nutzt sie?",
              "Starke Verallgemeinerung trotz winziger Datenbasis",
              [
                "Sie fasst alle verlässlichen Landesstatistiken der letzten Jahre sachlich und vollständig zusammen",
                "Sie beweist das Freizeitverhalten aller Jugendlichen sicher",
              ],
              "Überschriften spitzen oft zu – erst der Blick auf Datenbasis, Methode und Umfang zeigt den echten Informationsgehalt.",
              "Vergleiche das Versprechen der Überschrift mit den tatsächlichen Zahlen im Text.",
            ),
          ],
        ),
      ],
    }),

    lesson(STAGE_ID, "1", 3, {
      id: "ms6-urheberrecht-lizenzen",
      title: "Urheberrecht und Lizenzmodelle (Creative Commons)",
      subtitle: "Fremde Werke rechtmäßig nutzen, Creative-Commons-Lizenzen unterscheiden und sauber zitieren",
      why: "Einfach ein Bild aus der Suchmaschine zu kopieren verstößt gegen das Urheberrecht – freie Lizenzen zeigen dir den sauberen Weg.",
      html: `<p>In Klasse 5 hast du bereits erste Quellen zu deiner Stoffsammlung notiert. Jetzt lernst du die Regeln des <strong>Urheber- und Lizenzrechts</strong> genauer kennen. Sobald ein Mensch ein Foto schießt, einen Text schreibt, eine Grafik zeichnet oder Musik komponiert, entsteht automatisch das <strong>Urheberrecht</strong> – auch ohne ein kleines ©-Zeichen.</p>
<p>Fremde Werke darfst du nicht einfach beliebig weitergeben oder ins Netz stellen. Neben der Verwendung <strong>eigener</strong> Fotos und Zeichnungen helfen dir <strong>Lizenzmodelle</strong> wie <strong>Creative Commons (CC)</strong>. Über vier einfache Kürzel legt die Urheberin fest, was beim Nutzen und Weitergeben erlaubt ist:</p>
<ul>
<li><code>CC0</code> (gemeinfrei): Nutzung, Veränderung und Weitergabe sind ohne einschränkende Pflichten frei erlaubt.</li>
<li><code>BY</code> (Namensnennung): Beim Weitergeben musst du Urheber, Titel, Lizenz und Fundstelle nennen.</li>
<li><code>SA</code> (Weitergabe unter gleichen Bedingungen): Geteilte bearbeitete Fassungen müssen dieselbe Lizenz behalten.</li>
<li><code>NC</code> (nicht kommerziell): Keine Nutzung für kommerzielle Zwecke bzw. Verkauf.</li>
<li><code>ND</code> (keine Bearbeitung): Du darfst eine bearbeitete oder zugeschnittene Fassung <strong>nicht veröffentlichen oder weitergeben</strong> (für eigene rein private Notizen ohne Weitergabe bleibt das Anpassen jedoch erlaubt).</li>
</ul>
<div class="example"><strong>Beispiel:</strong> Ein Foto steht unter <code>CC BY-NC</code>. Du darfst es im nicht-kommerziellen Schulprojekt einbauen und musst Urheber, Titel, Link, Abrufdatum und <code>CC BY-NC</code> angeben. Auf verkaufte Schulfest-T-Shirts darf das Motiv wegen <code>NC</code> nicht. Eine Angabe wie „Quelle: Google“ ist <strong>niemals</strong> gültig.</div>
<div class="merke"><strong>Merke:</strong> Fremde Werke stehen automatisch unter Urheberrecht. Nutze eigene Werke oder freie Lizenzen wie Creative Commons, beachte jedes Lizenzkürzel (<code>BY</code>, <code>SA</code>, <code>NC</code>, <code>ND</code> beim Teilen) und gib eine vollständige Quelle an – niemals bloß eine Suchmaschine.</div>`,
      rule: "Urheberrecht gilt automatisch · CC-Kürzel beachten (BY, SA, NC, ND) · Suchmaschinen sind keine Quellen",
      terms: [
        ["Urheberrecht", "Schützt automatisch Texte, Fotos, Grafiken, Musik und Videos", "Gilt ab Erstellung auch ohne ©-Symbol"],
        ["Creative Commons (CC)", "BY = Namensnennung · SA = gleiche Lizenz · NC = nicht kommerziell · ND = keine bearbeitete Fassung teilen · CC0 = frei", "Erlaubt Nutzung unter festen Bedingungen"],
        ["Vollständige Quellenangabe", "Urheber · Titel · genaue URL / Buch · Lizenz · Abrufdatum", "„Quelle: Google“ reicht nicht"],
      ],
      quiz: [
        "Was verbietet das Lizenzkürzel ‚ND‘ bei einem Bild mit der Lizenz ‚CC BY-ND‘?",
        "Bearbeitete Fassungen des Werks zu teilen oder zu veröffentlichen",
        "Das unveränderte Werk mit Quelle anzuzeigen",
        "Das Bild rein privat für eigene Notizen anzupassen",
        "ND steht für ‚No Derivatives‘: Rein privat darfst du das Werk zuschneiden, aber veränderte Fassungen darfst du nicht teilen oder veröffentlichen.",
      ],
      lab: ccWerkstattLab,
      exercises: [
        cases(
          "ms6-urh-cc-faelle",
          [
            cc(
              "Ein Foto im Internet trägt kein ©-Symbol und keinen Lizenzhinweis. Darfst du es einfach für deine Klassen-Webseite übernehmen?",
              "Nein, das Urheberrecht schützt fremde Werke automatisch",
              [
                "Ja, ohne sichtbares ©-Symbol steht das Bild automatisch für alle frei unter Creative Commons",
                "Ja, wenn du es vorher zuschneidest oder umfärbst",
              ],
              "Das Urheberrecht entsteht automatisch und erfordert Erlaubnis oder eine passende freie Lizenz.",
              "Braucht das Urheberrecht in Deutschland ein besonderes ©-Symbol?",
            ),
            cc(
              "Du findest eine Zeichnung unter ‚CC BY‘ und willst sie in einem Handout weitergeben. Welche Bedingung musst du erfüllen?",
              "Urheber, Titel, genaue Fundstelle und die Lizenz ‚CC BY‘ nennen",
              [
                "Nur den Namen der Suchmaschine unter das Bild schreiben",
                "Eine CC-BY-Zeichnung bleibt nur im privaten Ordner",
              ],
              "BY verpflichtet zur Namensnennung mit Titel, Link und Angabe der Lizenz.",
              "Wofür steht das Kürzel BY bei Creative Commons?",
            ),
            cc(
              "Welches Lizenzmodell verzichtet auf einschränkende Bedingungen und gibt das Werk gemeinfrei frei?",
              "CC0 (gemeinfrei)",
              ["CC BY-ND (keine Bearbeitung teilen)", "Alle Rechte vorbehalten"],
              "Mit CC0 verzichtet der Urheber auf einschränkende Vorbehalte und gibt das Werk gemeinfrei frei.",
              "Welches CC-Kürzel trägt eine Null für ‚keine Bedingungen‘?",
            ),
          ],
          [
            cc(
              "Für die Schülerzeitung soll ein Foto unter ‚CC BY-ND‘ zugeschnitten und mit Sprechblasen veröffentlicht werden. Ist das erlaubt?",
              "Nein, denn ‚ND‘ verbietet das Veröffentlichen bearbeiteter Fassungen",
              [
                "Ja, denn ‚BY‘ erlaubt jede inhaltliche Veränderung",
                "Ja, wenn das bearbeitete Bild kleiner abgedruckt wird",
              ],
              "Wegen ND darfst du das Foto nur unverändert teilen oder veröffentlichen – für bloße eigene Notizen wäre eine Anpassung erlaubt.",
              "Unterscheide genau: privates Bearbeiten ohne Teilen vs. Veröffentlichen der Bearbeitung unter ‚ND‘.",
            ),
            cc(
              "Eine Schülerfirma verkauft selbst gestaltete Postkarten und möchte eine Grafik mit ‚CC BY-NC‘ aufdrucken. Darf sie das?",
              "Nein, ‚NC‘ verbietet die kommerzielle Nutzung",
              [
                "Ja, solange der gesamte Verkaufserlös anschließend in die gemeinsame Klassenkasse fließt",
                "Ja, wenn der Urhebername auf der Rückseite steht",
              ],
              "NC (Non-Commercial) schließt kommerzielle Verwendung gegen Bezahlung aus.",
              "Prüfe das Kürzel ‚NC‘ im Lizenzmodell!",
            ),
            cc(
              "Du bearbeitest eine Landkarte mit ‚CC BY-SA‘ und lädst deine neue Karte auf der Schulplattform hoch. Was fordert ‚SA‘?",
              "Die neue Karte ebenfalls unter ‚CC BY-SA‘ weiterzugeben",
              [
                "Die neue bearbeitete Karte zwingend gemeinfrei unter ‚CC0‘ ganz ohne Namensnennung anzubieten",
                "Alle anderen Bilder der Seite auf ‚CC BY-SA‘ umzustellen",
              ],
              "SA (Share Alike) sichert, dass Weiterentwicklungen frei bleiben und unter gleichen Bedingungen geteilt werden.",
              "Wofür steht ‚SA‘ (Weitergabe unter gleichen Bedingungen)?",
            ),
          ],
        ),
        cases(
          "ms6-urh-quellenangabe",
          [
            cc(
              "Welche Angabe unter einem Bild auf deinem Arbeitsblatt ist FACHLICH UNZUREICHEND?",
              "„Quelle: Google Bilder“",
              [
                "„Foto ‚Waldkauz‘ von Max Beispiel, CC BY, commons.wikimedia.org/wiki/File:Waldkauz.jpg, abgerufen am 20. November 2026“",
                "„Eigenes Foto aus dem Schulgarten, 12. Mai 2026“",
              ],
              "Google ist eine Suchmaschine und weder Urheber noch der echte Fundort des Bildes.",
              "Hat eine Suchmaschine das Foto selbst erstellt?",
            ),
            cc(
              "Welche Bausteine gehören zu einer vollständigen Online-Quellenangabe für eine frei lizenzierte Grafik?",
              "Urheber, Titel, genaue Internetadresse (URL), Abrufdatum und Lizenz",
              [
                "Nur der Name der Plattform und der Suchbegriff",
                "Überschrift der Präsentation und Dateiformat",
              ],
              "Nur mit allen fünf Angaben lässt sich die Herkunft eindeutig nachweisen und die Lizenz einhalten.",
              "Welche Infos braucht man, um genau das Bild samt Lizenz prüfen zu können?",
            ),
            cc(
              "Warum notierst du bei Internetquellen immer das Abrufdatum?",
              "Weil Webseiten sich ändern oder verschwinden können",
              [
                "Weil Internet-Links aus technischen Gründen automatisch nach genau einer Woche ungültig werden",
                "Weil Quellen ohne Datum nicht gespeichert werden",
              ],
              "Das Abrufdatum hält fest, wann genau der zitierte Stand online zu lesen war.",
              "Bleibt eine Internetseite dauerhaft unverändert?",
            ),
          ],
          [
            cc(
              "Du nimmst für ein Referat über die Donau selbst ein Foto am Flussufer auf. Wie kennzeichnet man es am besten?",
              "Mit ‚Eigenes Foto‘ (und Datum/Ort)",
              [
                "Mit ‚Quelle: Google‘ zur rechtlichen Absicherung bei der Abgabe",
                "Mit der Lizenz eines fremden Online-Lexikons",
              ],
              "Auch bei eigenen Bildern macht ein kurzer Hinweis sofort klar, dass keine fremden Rechte verletzt wurden.",
              "Wem gehören selbst aufgenommene Fotos?",
            ),
            cc(
              "Du nutzt für einen Vortrag ein Zitat aus einem gedruckten Lexikon. Was gehört in die Quellenangabe?",
              "Autor/Herausgeber, Buchtitel, Erscheinungsjahr und Seitenzahl",
              [
                "Nur der eigene Titel des Referats zusammen mit dem allgemeinen Hinweis ‚Aus einem gedruckten Lexikon‘",
                "Eine geschätzte Internetadresse des Buchverlags",
              ],
              "Auch gedruckte Bücher werden genau mit Titel, Herausgeber, Jahr und Seitenzahl belegt.",
              "Wie findet eine Leserin deine Textstelle im Buch exakt wieder?",
            ),
            cc(
              "Ein Mitschüler schreibt nur ‚Bild: Wikipedia‘ unter jedes CC-BY-Foto und lässt die Lizenz weg. Reicht das?",
              "Nein – es fehlen Urheber, Dateilink, Abrufdatum und Lizenzname",
              [
                "Ja, der Plattformname reicht als Nachweis völlig aus",
                "Ja, solange die Fotos nur im Unterricht gezeigt werden",
              ],
              "Der Plattformname ersetzt weder den Namen des Fotografen noch die verpflichtende Lizenzangabe.",
              "Wer ist Urheber eines Fotos auf Wikimedia Commons – die Plattform oder der Fotograf?",
            ),
          ],
        ),
      ],
    }),

    lesson(STAGE_ID, "1", 4, {
      id: "ms6-personenbezogene-daten",
      title: "Personenbezogene Daten erkennen und schützen",
      subtitle: "Persönliche Angaben einordnen, Datensparsamkeit leben und Rechte am eigenen Bild achten",
      why: "Einmal unbedacht geteilte Privatdaten, Fotos oder offene Konten lassen sich im Netz kaum noch zurückholen.",
      html: `<p>Sobald Informationen eine bestimmte Person direkt oder über Umwege eindeutig erkennbar machen, heißen sie <strong>personenbezogene Daten</strong>. Dazu zählen etwa der volle Name, die Wohnadresse, das Geburtsdatum, Handynummern, E-Mail-Adressen, Schulnoten, Standortverläufe sowie Fotos und Videos einer Person.</p>
<p>Um deine Daten vor dem Zugriff unberechtigter Dritter zu schützen, setzt du im Alltag drei einfache Regeln um:</p>
<ul>
<li><strong>Datensparsamkeit:</strong> Gib bei Anmeldungen, Foren oder Spielen nur wirklich nötige Angaben ein – nutze nach Möglichkeit einen Spitznamen statt deines echten Namens.</li>
<li><strong>Recht am eigenen Bild:</strong> Fotos oder Videos anderer Personen darfst du nicht ohne deren Zustimmung aufnehmen, verschicken oder veröffentlichen.</li>
<li><strong>Geräte &amp; Berechtigungen sichern:</strong> Sperre Tablet und Smartphone beim Weglegen mit PIN oder Muster, melde dich am Schulrechner nach jeder Stunde ab und prüfe bei Apps, ob sie wirklich Zugriff auf Kamera, Mikrofon oder Standort brauchen.</li>
</ul>
<div class="example"><strong>Beispiel:</strong> Eine Taschenlampen-App verlangt beim Installieren Zugriff auf dein Adressbuch und deinen Standort. Nach dem Grundsatz der Datensparsamkeit lehnt man diese überflüssigen Berechtigungen ab oder wählt eine sichere Alternative.</div>
<div class="merke"><strong>Merke:</strong> Schütze personenbezogene Daten im Alltag durch <strong>Datensparsamkeit</strong>, geprüfte <strong>App-Berechtigungen</strong>, das <strong>Abmelden bzw. Sperren</strong> von Geräten und das <strong>Recht am eigenen Bild</strong>.</div>`,
      rule: "Personenbezogene Daten sparsam weitergeben · Geräte sperren/abmelden · Recht am eigenen Bild wahren",
      terms: [
        ["Personenbezogene Daten", "Alle Angaben zu einer bestimmten oder bestimmbaren Person", "z. B. Name, Adresse, Telefonnummer, Foto, Standort"],
        ["Datensparsamkeit", "Nur Daten angeben, die für den jeweiligen Zweck nötig sind", "Spitznamen statt Klarnamen nutzen"],
        ["Recht am eigenen Bild", "Jede Person bestimmt selbst über Fotos und Videos von sich", "Fremde Aufnahmen nie ungefragt teilen"],
      ],
      quiz: [
        "Welcher Grundsatz schützt deine Daten bei der Anmeldung auf einer Freizeitplattform am wirksamsten?",
        "Datensparsamkeit: nur nötige Angaben und Spitznamen",
        "Wohnadresse eintragen, Profil aber privat lassen",
        "Mit starkem Passwort sind beliebige Privatdaten unkritisch",
        "Je weniger persönliche Daten auf Plattformen liegen, desto geringer ist das Risiko bei Datenlecks oder Missbrauch durch Dritte.",
      ],
      lab: datenLab,
      exercises: [
        cases(
          "ms6-daten-erkennen",
          [
            cc(
              "Welche Information gehört eindeutig zu den personenbezogenen Daten?",
              "Deine Handynummer und Wohnadresse",
              [
                "Die durchschnittliche Höhe der Zugspitze in Metern über dem Meeresspiegel",
                "Die Durchschnittszahl der Regentage im April",
              ],
              "Handynummer und Wohnadresse ordnen Angaben direkt dir als Person zu.",
              "Woran lässt sich eine konkrete einzelne Person erkennen?",
            ),
            cc(
              "Auf einem Klassenfoto sind zwölf Kinder deutlich erkennbar. Darf man das Foto einfach öffentlich hochladen?",
              "Nein – es braucht die Einwilligung der Abgebildeten",
              [
                "Ja, sobald man selbst auch deutlich erkennbar auf demselben Gruppenfoto zu sehen ist",
                "Ja, solange darunter keine Vor- und Nachnamen stehen",
              ],
              "Jeder abgebildete Mensch entscheidet mit, ob Aufnahmen von ihm veröffentlicht werden.",
              "Welches Recht schützt Menschen auf Fotos und Videos?",
            ),
            cc(
              "Warum sollte eine einfache Notiz-App keinen dauerhaften Zugriff auf deinen GPS-Standort erhalten?",
              "Sie braucht ihn nicht – unnötiges Sammeln von Standortdaten widerspricht Datensparsamkeit",
              [
                "Weil Standortdaten dauerhaftes Netz verlangen",
                "Weil Notiz-Apps ohne GPS keine Bilder speichern",
              ],
              "Nach dem Prinzip der Datensparsamkeit vergibst du nur notwendige App-Berechtigungen.",
              "Braucht eine Notiz-App deinen Aufenthaltsort?",
            ),
          ],
          [
            cc(
              "In einem Forum steht kein Name, aber: ‚Der Sechstklässler aus Zimmer 204 der Mittelschule Musterdorf, der gestern das Radrennen gewann.‘ Personenbezogen?",
              "Ja, denn eine Person ist damit eindeutig bestimmbar",
              [
                "Nein, erst die vollständige Kombination aus Vorname, Nachname und Hausnummer gilt als personenbezogen",
                "Nein, weil schulische Wettkämpfe öffentlich sind",
              ],
              "Auch indirekt identifizierbare Angaben zählen zu den personenbezogenen Daten.",
              "Kann man die gemeinte Person trotz fehlendem Namen zweifelsfrei herausfinden?",
            ),
            cc(
              "Ein Mitschüler will deinen Schul-Account kurz mitbenutzen, weil er sein Kennwort vergessen hat. Was ist richtig?",
              "Zugangsdaten geheim halten – die Lehrkraft hilft ihm",
              [
                "Ihm dein Kennwort kurz auf einen Zettel schreiben, wenn er es nach der Stunde wieder wegwirft",
                "Ihn tippen lassen, solange du direkt daneben sitzt",
              ],
              "Wer unter deinem Konto handelt, greift auf deine privaten Daten zu; Handlungen werden dir zugerechnet.",
              "Warum bleiben Zugangsdaten streng persönlich?",
            ),
            cc(
              "Die Pausenglocke läutet im Computerraum. Was tust du, bevor du aufstehst?",
              "Kurz abmelden oder den Bildschirm sperren",
              [
                "Einfach gehen, weil jeder Schulrechner offene Konten beim Klingeln sofort von selbst abmeldet",
                "Nur den Monitor ausschalten, dann ist das Konto gesperrt",
              ],
              "Nur den Bildschirm auszuschalten sperrt das Konto nicht – jeder Handgriff danach wäre weiterhin in deinem Namen.",
              "Reicht es, lediglich den Monitor auszuschalten?",
            ),
          ],
        ),
        cases(
          "ms6-daten-schutzmassnahmen",
          [
            cc(
              "Welche Einstellung schützt ein kurz liegengelassenes Smartphone sofort vor fremden Blicken?",
              "Bildschirmsperre mit PIN, Muster oder Biometrie",
              [
                "Das vollständige Abschalten aller Benachrichtigungen und das Einschalten des Flugmodus",
                "App-Symbole auf die zweite Startseite verschieben",
              ],
              "Ohne Bildschirmsperre kann jede fremde Person sofort Nachrichten, Fotos und Konten öffnen.",
              "Wie verhinderst du, dass Finder direkt auf deine Apps zugreifen?",
            ),
            cc(
              "Ein Online-Quiz verlangt neben einem Spitznamen auch deine Handynummer und Schule. Wie entscheidest du?",
              "Keine echten Privatdaten angeben oder ein seriöses Angebot ohne Datenzwang wählen",
              [
                "Alle Felder wahrheitsgemäß ausfüllen",
                "Stattdessen die Handynummer deiner Eltern eintragen",
              ],
              "Unnötige Datensammlungen meidest du konsequent (Datensparsamkeit); fremde Daten gibt man ohnehin nie ein.",
              "Darfst du für ein einfaches Online-Quiz deine Privatnummer preisgeben?",
            ),
            cc(
              "Wann prüfst du die Berechtigungen einer App am sinnvollsten?",
              "Schon beim Installieren und regelmäßig in den Einstellungen",
              [
                "Erst wenn das Gerät eine deutliche Warnung über zu wenig freien Speicherplatz anzeigt",
                "Gar nicht, denn App-Stores prüfen alle Rechte",
              ],
              "Unnötige Zugriffe auf Kontakte, Kamera, Mikrofon und Standort verhinderst du direkt beim Einrichten.",
              "Wann kannst du überflüssige App-Rechte abdrehen?",
            ),
          ],
          [
            cc(
              "Eine kostenlose Foto-App möchte Kontakte, Standort und Kalender auslesen. Was machst du?",
              "Verweigern – gezielter Zugriff auf gewählte Fotos reicht",
              [
                "Alle Rechte erlauben, weil kostenlose Bildprogramme diese Daten für eine saubere Farbberechnung brauchen",
                "Nur den Kalender sperren, Standort aber freigeben",
              ],
              "Auch für gute Funktionen genügt der minimal nötige Zugriff auf einzelne gewählte Dateien.",
              "Welche Daten braucht ein Fotoprogramm wirklich?",
            ),
            cc(
              "Warum klickst du auf einem fremden PC auf ‚Abmelden‘ statt nur das Browserfenster zu schließen?",
              "Erst Abmelden beendet deine angemeldete Sitzung sicher",
              [
                "Weil der Browser beim Schließen des Fensters automatisch eine ungeschützte Kopie aller Passwörter speichert",
                "Weil offene Webseiten sonst im Hintergrund weiterlaufen",
              ],
              "Auf fremden Geräten kann die Sitzung beim bloßen Schließen eines Tabs gespeichert bleiben – erst Abmelden beendet sie.",
              "Was passiert auf einem fremden PC, wenn man angemeldet bleibt?",
            ),
            cc(
              "Ein Freund bittet dich, ein peinliches Foto aus der Umkleide sofort zu löschen. Was gilt?",
              "Sofort endgültig löschen – niemand darf gegen seinen Willen festgehalten werden",
              [
                "Behalten und fest versprechen, es niemandem zu zeigen",
                "Das Gesicht zuschneiden und privat teilen",
              ],
              "Das Recht am eigenen Bild und Persönlichkeitsrechte verbieten unerwünschte Aufnahmen und verlangen das Löschen.",
              "Darf ein Bild gegen den Willen der abgebildeten Person behalten werden?",
            ),
          ],
        ),
      ],
    }),

    lesson(STAGE_ID, "1", 5, {
      id: "ms6-passwoerter-virenschutz",
      title: "Sichere Passwörter und Schutz vor Schadsoftware",
      subtitle: "Passwortlänge, Nicht-Erratbarkeit und Einzigartigkeit nutzen sowie Geräte absichern",
      why: "Ein kurzes, erratbares oder mehrfach genutztes Passwort und fehlende Updates öffnen fremden Personen die Tür zu deinen Konten.",
      html: `<p>Um deine Konten und Geräte vor unbefugtem Zugriff zu schützen, greifen <strong>starke Passwörter</strong> und ein aktueller <strong>Schutz vor Schadsoftware</strong> Hand in Hand.</p>
<ul>
<li><strong>Länge und Nicht-Erratbarkeit statt starrer Sonderzeichen-Pflicht:</strong> Ein Passwort schützt vor allem durch seine <strong>Länge</strong>, dadurch, dass es <strong>nicht erratbar</strong> ist (keine Namen, Geburtsdaten, Tastaturmuster oder Wörterbuchwörter), und durch <strong>Einzigartigkeit</strong> (für jeden Dienst ein eigenes Passwort).</li>
<li><strong>Zwei bewährte Wege (nach BSI-Empfehlung):</strong>
  <br>– <em>Komplexes Passwort</em> mit mindestens <code>12</code> Zeichen aus verschiedenen Zeichenarten (z. B. über die <strong>Merksatz-Methode</strong> aus den Anfangsbuchstaben eines Satzes wie „Meine 6. Klasse hat heute Informatik um 8 Uhr!“ → <code>M6KhhI&amp;u8U!26</code>);
  <br>– oder eine <em>lange Passphrase</em> mit etwa <code>20</code> bis <code>25</code> Zeichen aus schon zwei Zeichenarten, etwa vier unzusammenhängenden Wörtern mit Groß- und Kleinbuchstaben (z. B. <code>KranichWolkeTanneGabel</code>).</li>
<li><strong>Virenschutzprogramme &amp; Updates:</strong> Ein aktuelles <strong>Virenschutzprogramm</strong> erkennt bekannte Schadsoftware (Viren, Trojaner). Genauso wichtig sind <strong>regelmäßige Updates</strong> für Betriebssystem und Apps, weil sie Sicherheitslücken schließen, sowie Vorsicht bei unbekannten Mail-Anhängen.</li>
</ul>
<div class="example"><strong>Beispiel:</strong> <code>Haus#9!</code> nutzt zwar alle vier Zeichenarten, ist mit <code>7</code> Zeichen aber viel zu kurz – und steht es auf mehreren Seiten, gefährdet ein Leck alle Konten. Eine einzigartige Passphrase wie <code>KranichWolkeTanneGabel</code> (<code>22</code> Zeichen, 2 Zeichenarten) oder ein langer Merksatz wie <code>M6KhhI&amp;u8U!26</code> widerstehen automatischem Ausprobieren dagegen sehr stark.</div>
<div class="merke"><strong>Merke:</strong> Stärke entsteht durch <strong>Länge</strong>, <strong>Nicht-Erratbarkeit</strong> (Passphrase mit <code>20</code>–<code>25</code> Zeichen aus 2 Arten oder mind. <code>12</code> Zeichen mit höherer Vielfalt) und <strong>ein eigenes Passwort je Dienst</strong> – ergänzt durch aktuellen <strong>Virenschutz</strong> und <strong>Updates</strong>.</div>`,
      rule: "Stark = lang + nicht erratbar (z. B. ≥ 20 Z. mit 2 Arten oder ≥ 12 Z. komplex) + je Dienst einzigartig + Updates",
      terms: [
        ["Starkes Passwort / Passphrase", "Nicht erratbar + je Dienst einzigartig: ca. 20–25 Zeichen (2 Arten) oder mind. 12 Zeichen (komplex)", "Länge schlägt starre Sonderzeichen-Tricks"],
        ["Virenschutzprogramm", "Prüft Dateien und Downloads auf bekannte Schadsoftware", "Muss stets aktuell gehalten werden"],
        ["Schadsoftware & Updates", "Viren oder Trojaner nutzen oft veraltete Programme aus", "Sicherheitsupdates zeitnah installieren"],
      ],
      quiz: [
        "Welches Konto-Passwort bietet laut BSI-Empfehlung verlässlichen Schutz?",
        "KranichWolkeTanneGabel (22 Zeichen, nur ein Dienst)",
        "Haus#9! (alle vier Zeichenarten, auch in zwei weiteren Online-Shops)",
        "Lukas2014!Bayern (Vorname und Geburtsjahr)",
        "Länge, Unvorhersehbarkeit (keine Privatdaten) und Einzigartigkeit je Dienst zählen am meisten – auch eine 22-stellige Passphrase aus zwei Zeichenarten ist sehr stark.",
      ],
      lab: passwortLab,
      exercises: [
        cases(
          "ms6-passwort-bewerten",
          [
            cc(
              "Warum bleibt ‚Hund123!‘ trotz Großbuchstabe, Ziffer und Ausrufezeichen leicht angreifbar?",
              "Zu kurz (8 Zeichen) und ein bekanntes Wörterbuchwort",
              [
                "Weil es nicht mindestens zwölf verschiedene Sonderzeichen an unterschiedlichen Stellen enthält",
                "Weil ein Passwort immer zwei Ziffern braucht",
              ],
              "Wörterbuchwörter mit angehängtem ‚123!‘ stehen in jeder Angreiferliste und die Länge ist zu kurz – egal wie viele Zeichenarten darin stecken.",
              "Prüfe Länge und Erratbarkeit statt nur nach einem Sonderzeichen zu schauen.",
            ),
            cc(
              "Warum solltest du nicht überall genau dasselbe Passwort verwenden?",
              "Nach einem Datenleck bei einem Dienst wären sofort alle anderen Konten gefährdet",
              [
                "Weil sich dasselbe Passwort nach einigen Monaten abnutzt",
                "Weil Suchmaschinen gleiche Passwörter blockieren",
              ],
              "Einzigartige Passwörter je Dienst (oder mit sicherem Passwort-Manager) begrenzen Schäden bei Datenlecks auf genau einen Dienst.",
              "Was passiert, wenn eines deiner Konten ein Datenleck hat?",
            ),
            cc(
              "Welche zwei Maßnahmen schützen deinen Rechner technisch am zuverlässigsten vor Schadsoftware?",
              "Aktuelles Virenschutzprogramm und regelmäßige Sicherheitsupdates",
              [
                "Immer denselben Webbrowser verwenden und abends den gesamten Zwischenspeicher leeren",
                "Programme im Ordner regelmäßig umbenennen",
              ],
              "Updates schließen bekannte Sicherheitslücken und der Virenschutz prüft Dateien laufend auf Schädlinge.",
              "Wie wehrt man bekannte Lücken und infizierte Dateien ab?",
            ),
          ],
          [
            cc(
              "Eine Schülerin wählt allein für die Schulcloud die 22-stellige Passphrase ‚KranichWolkeTanneGabel‘ (ohne Sonderzeichen). Wie beurteilst du sie?",
              "Sehr stark – lang, unerratbar und einzigartig",
              [
                "Völlig unsicher – ohne mindestens eine Ziffer und ein Sonderzeichen ist wirklich jedes Passwort sofort geknackt",
                "Zu lang, sodass Browser die letzten Zeichen abschneiden",
              ],
              "Es gibt keine starre Pflicht zu allen vier Zeichenarten: Eine lange, nicht erratbare und einzigartige Passphrase (20–25 Zeichen, 2 Arten) bietet sehr hohen Schutz.",
              "Vergleiche das Zusammenspiel von großer Länge, Nicht-Erratbarkeit und Einzigartigkeit.",
            ),
            cc(
              "Du bekommst eine Mail von einem unbekannten Absender mit dem Anhang ‚Gewinn_Dokument.exe‘. Wie reagierst du?",
              "Anhang nicht öffnen, E-Mail löschen oder eine vertraute Person fragen",
              [
                "Anhang kurz öffnen und im Textfenster nachsehen",
                "Dem Absender kurz antworten und nachfragen",
              ],
              "Ausführbare Dateien (.exe) von unbekannten Absendern enthalten häufig Schadsoftware.",
              "Ist ein unbekannter Programm-Anhang harmlos?",
            ),
            cc(
              "Warum genügt ein Virenschutz allein nicht, wenn jemand alle System-Updates ein Jahr lang ablehnt?",
              "Offene Sicherheitslücken bleiben für neue Angriffe nutzbar",
              [
                "Weil jedes Virenschutzprogramm nach genau zwölf Monaten automatisch alle gespeicherten Passwörter sperrt",
                "Weil ohne Updates das WLAN unverschlüsselt sendet",
              ],
              "Virenschutz und zeitnahe Updates ergänzen sich als Schutzschicht gegen unterschiedliche Angriffe.",
              "Was genau reparieren regelmäßige Software-Updates?",
            ),
          ],
        ),
        {
          id: "ms6-passwort-kombinationen",
          make(rng, level) {
            if (level === 1) {
              const digits = rng.pick([2, 3, 4]);
              const answer = 10 ** digits;
              const sumWrong = 10 * digits;
              return {
                prompt: `Ein Fahrradschloss bzw. eine PIN hat ${digits} Stellen, an jeder Stelle stehen die 10 Ziffern von 0 bis 9 zur Wahl. Wie viele verschiedene Codes gibt es insgesamt?`,
                given: [
                  `Stellen: ${digits}`,
                  "Möglichkeiten je Stelle: 10 (Ziffern 0 bis 9)",
                ],
                formulaHint: "Multipliziere die Möglichkeiten je Stelle miteinander (10 · 10 · ...).",
                feedbackHint: "Multipliziere für jede Stelle mit 10 – addiere die Stellen nicht.",
                fields: [
                  withSlips(
                    numberField("Möglichkeiten =", answer),
                    [sumWrong, "Du hast addiert statt multipliziert – je Stelle vervielfachen sich die Möglichkeiten."],
                    [10 ** (digits - 1), `Prüfe die Stellenzahl: es sind ${digits} Stellen, nicht ${digits - 1}.`],
                  ),
                ],
                steps: [
                  `Für jede der ${digits} Stellen gibt es 10 Möglichkeiten.`,
                  `Multiplizieren: ${Array.from({ length: digits }, () => "10").join(" · ")} = ${fmt(answer, 0)}`,
                  `<strong>${fmt(answer, 0)}</strong>`,
                ],
              };
            }
            const useFactor = rng.next() < 0.5;
            if (useFactor) {
              const extra = rng.pick([1, 2, 3]);
              const factor = 10 ** extra;
              return {
                prompt: `Eine reine Ziffern-PIN wird um ${extra} zusätzliche Ziffer${extra === 1 ? "" : "n"} (0 bis 9) verlängert. Mit welchem Faktor vervielfacht sich dadurch die Zahl der möglichen PINs?`,
                given: [
                  `Zusätzliche Stellen: ${extra}`,
                  "Je zusätzliche Stelle: 10 neue Möglichkeiten (0 bis 9)",
                ],
                feedbackHint: "Jede zusätzliche Ziffer verzehnfacht die Kombinationen: rechne 10 hoch Anzahl neuer Stellen.",
                fields: [
                  withSlips(
                    numberField("Faktor =", factor),
                    [10 * extra, "Jede neue Stelle verzehnfacht die Gesamtzahl – multipliziere 10 miteinander, addiere nicht."],
                  ),
                ],
                steps: [
                  "Jede weitere Ziffernstelle verzehnfacht alle bisherigen Kombinationen.",
                  extra === 1
                    ? "Für 1 zusätzliche Ziffernstelle (0–9) gibt es genau 10 Möglichkeiten → Faktor 10."
                    : `Bei ${extra} weiteren Stellen: ${Array.from({ length: extra }, () => "10").join(" · ")} = ${fmt(factor, 0)}`,
                  `<strong>Faktor ${fmt(factor, 0)}</strong>`,
                ],
              };
            }
            const len = 2;
            const ziffern = 10 ** len;
            const buchstaben = 26 ** len;
            const diff = buchstaben - ziffern;
            return {
              prompt: `Vergleiche zwei 2-stellige Codes: Code A nutzt nur die 10 Ziffern (0–9), Code B nutzt die 26 Kleinbuchstaben (a–z). Wie viele Möglichkeiten hat Code B mehr als Code A?`,
              given: [
                "Code A: 2 Stellen mit je 10 Ziffern",
                "Code B: 2 Stellen mit je 26 Kleinbuchstaben",
              ],
              feedbackHint: "Berechne zuerst 26 · 26 und 10 · 10, dann bilde die Differenz beider Ergebnisse.",
              fields: [
                withSlips(
                  numberField("Unterschied =", diff),
                  [buchstaben, "Das sind alle Möglichkeiten von Code B – ziehe noch die Möglichkeiten von Code A ab."],
                  [52 - 20, "Multipliziere erst die Möglichkeiten je Stelle (26 · 26 und 10 · 10), bevor du abziehst."],
                ),
              ],
              steps: [
                `Code A: 10 · 10 = ${ziffern}`,
                `Code B: 26 · 26 = ${buchstaben}`,
                `<strong>Unterschied: ${buchstaben} − ${ziffern} = ${diff}</strong>`,
              ],
            };
          },
        },
      ],
    }),

    lesson(STAGE_ID, "1", 6, {
      id: "ms6-datensicherung",
      title: "Datenverlust vermeiden: Bedeutung von Datensicherung",
      subtitle: "Ursachen von Datenverlust verstehen und Backups auf getrennten Speichermedien planen",
      why: "Wenn ein Tablet herunterfällt oder eine Datei aus Versehen gelöscht wird, rettet dich nur eine echte Datensicherung.",
      html: `<p>Wichtige Schulprojekte, Familienfotos oder Referate können durch verschiedene Ereignisse plötzlich verloren gehen: eine defekte Festplatte, versehentliches Überschreiben oder Löschen, Diebstahl eines Geräts oder verschlüsselnde Schadsoftware.</p>
<p>Darum hat eine regelmäßige <strong>Datensicherung (Backup)</strong> große Bedeutung:</p>
<ul>
<li><strong>Getrenntes Speichermedium:</strong> Eine zweite Kopie im anderen Ordner auf derselben Festplatte ist <strong>keine</strong> echte Datensicherung – geht diese Platte kaputt, sind beide Kopien verloren.</li>
<li><strong>Unterschiedliche Orte schützen doppelt:</strong> Sichere wichtige Dateien auf einem getrennten Datenträger (z. B. externer USB-Stick oder externe Festplatte) und bei besonders wichtigen Daten zusätzlich an einem zweiten Ort (z. B. sichere Schulcloud).</li>
<li><strong>Regelmäßig sichern &amp; prüfen:</strong> Je kürzer der Sicherungsabstand (z. B. wöchentlich oder nach jedem Projekttag), desto weniger Arbeit geht im Ernstfall verloren. Stichproben prüfen, ob sich Dateien wirklich zurückladen lassen.</li>
</ul>
<div class="example"><strong>Beispiel:</strong> Vor der Projektprüfung speichert Samira ihre Präsentation und Fotos sowohl auf dem Laptop als auch jede Woche auf einem beschrifteten USB-Stick im Federmäppchen und in der Schulcloud. Als ihr Laptop einen Festplattenschaden hat, lädt sie alle Daten innerhalb weniger Minuten wieder her.</div>
<div class="merke"><strong>Merke:</strong> Echte Datensicherung heißt: regelmäßig wichtige Dateien auf <strong>getrennten Speichermedien</strong> (ideal an zwei Orten) sichern und niemals nur eine Kopie auf demselben Gerät ablegen.</div>`,
      rule: "Echtes Backup = regelmäßig + getrenntes Speichermedium (+ ideal zweiter Ort)",
      terms: [
        ["Datensicherung (Backup)", "Kopie wichtiger Daten auf einem unabhängigen, getrennten Speicher", "Schützt vor Defekt, Verlust und versehentlichem Löschen"],
        ["Scheinsicherheit", "Zweite Kopie auf derselben Festplatte oder im selben Ordner", "Schützt nicht bei Hardware-Defekt oder Diebstahl"],
        ["Sicherungsabstand", "Zeitraum zwischen zwei Backups (z. B. täglich oder wöchentlich)", "Bestimmt den höchstmöglichen Verlust neuer Änderungen"],
      ],
      quiz: [
        "Warum schützt eine Kopie deines Referats in einem zweiten Ordner derselben Laptop-Festplatte nicht zuverlässig?",
        "Beide Kopien liegen auf derselben Festplatte und fallen bei einem Defekt aus",
        "Ein zweiter Ordner belegt zu viel Speicherplatz",
        "Strg+S schützt bereits genauso gut gegen Defekte",
        "Nur ein räumlich und technisch getrenntes Medium (z. B. USB-Stick oder Cloud) übersteht einen Festplattenschaden oder Geräteverlust.",
      ],
      lab: backupLab,
      exercises: [
        cases(
          "ms6-backup-faelle",
          [
            cc(
              "Tim legt einen Ordner ‚Referat_Sicherung‘ auf dem Desktop desselben Computers an. Schützt das vor einem Festplattenschaden?",
              "Nein, beide Ordner liegen auf derselben Platte",
              [
                "Ja, solange der Sicherungsordner zusätzlich mit einem eigenen Kennwort vor fremden Blicken geschützt ist",
                "Ja, getrennte Desktop-Ordner sichern sich gegenseitig",
              ],
              "Erst ein zweites, getrenntes Speichermedium schützt bei einem Defekt des Hauptlaufwerks.",
              "Auf welchem Bauteil liegen sowohl das Original als auch der zweite Ordner?",
            ),
            cc(
              "Was ist ein häufiger Grund dafür, dass wichtige Daten ganz ohne technischen Defekt verschwinden?",
              "Versehentliches Löschen, Überschreiben einer Datei oder Verlust des Geräts",
              [
                "Das Umbenennen eines Ordners in Kleinbuchstaben",
                "Häufiges Öffnen derselben Datei in Textprogrammen",
              ],
              "Bedienfehler wie versehentliches Löschen passieren täglich – ein Backup macht sie rückgängig.",
              "Kann ein Mensch wichtige Dateien aus Versehen selbst verlieren?",
            ),
            cc(
              "Warum lohnt sich eine kurze Probe-Wiederherstellung nach dem Backup?",
              "Man prüft, ob die Dateien wirklich vollständig lesbar sind",
              [
                "Damit beschädigte Dateien beim Kopieren automatisch erkannt und ohne dein Zutun repariert werden",
                "Damit alte Sicherungen vom Stick entfernt werden",
              ],
              "Eine Sicherung, die sich im Ernstfall nicht öffnen lässt, nützt nichts – ein kurzes Prüfen gibt Sicherheit.",
              "Woher weißt du, ob ein Backup im Ernstfall wirklich funktioniert?",
            ),
          ],
          [
            cc(
              "Eine Schülerin sichert ihr Jahresprojekt einmal im September und danach bis Mai nie wieder. Im Mai stürzt der Rechner ab. Welches Problem entsteht?",
              "Die Arbeit aus fast acht Monaten fehlt im Backup",
              [
                "Es entsteht kein Verlust, weil ein altes Backup neue Änderungen im Hintergrund automatisch nachzieht",
                "Nur gelöschte Entwürfe fehlen, offene Projekte bleiben",
              ],
              "Ein Backup hält immer nur den Stand fest, den die Dateien zum Zeitpunkt der Sicherung hatten.",
              "Was steht in einer acht Monate alten Kopie über die Arbeit von gestern?",
            ),
            cc(
              "Warum steckt man eine externe Backup-Platte nach dem Kopieren wieder ab oder nutzt zusätzlich die Schulcloud?",
              "Damit Schadsoftware am PC nicht auch das Backup befällt",
              [
                "Weil dauerhaft angeschlossene externe Festplatten nach einem Neustart alle alten Kopien überschreiben",
                "Damit der Ruhemodus keine Dateien verschiebt",
              ],
              "Getrennt gelagerte Datenträger oder eine Cloud-Sicherung bleiben unberührt, wenn Schadsoftware lokale Laufwerke befällt.",
              "Was passiert mit einem dauerhaft angeschlossenen Laufwerk bei Schadsoftware auf dem PC?",
            ),
            cc(
              "Du hast nur einen 4-GB-USB-Stick frei, deine Fotosammlung ist aber 60 GB groß. Welche Lösung ist sinnvoll?",
              "Wichtigstes sofort auf den Stick und für alle Fotos ein größeres externes Medium nutzen",
              [
                "Den Großteil ungesichert auf dem Laptop lassen",
                "Alle Fotos in einen zweiten Ordner derselben Platte legen",
              ],
              "Priorisieren rettet das Wichtigste sofort, ersetzt für den Rest aber kein passend dimensioniertes externes Backup.",
              "Welches Prinzip schützt alle unersetzlichen Dateien zuverlässig?",
            ),
          ],
        ),
        {
          id: "ms6-backup-speicher",
          make(rng, level) {
            if (level === 1) {
              const fotos = rng.pick([120, 180, 240, 320]);
              const texte = rng.pick([15, 25, 40]);
              const folien = rng.pick([45, 65, 85]);
              const total = fotos + texte + folien;
              return {
                prompt: "Du willst deinen gesamten Projektordner auf einem USB-Stick sichern. Wie viel Speicherplatz in MB belegt die Datensicherung insgesamt?",
                given: [
                  `Projektfotos: ${fotos} MB`,
                  `Textdokumente: ${texte} MB`,
                  `Präsentation: ${folien} MB`,
                ],
                formulaHint: "Addiere die Dateigrößen aller drei Ordnerbestandteile.",
                feedbackHint: "Zähle Projektfotos, Textdokumente und Präsentation zusammen.",
                fields: [
                  withSlips(
                    numberField("Gesamtgröße =", total, "MB"),
                    [fotos + texte, "Vergiss die Präsentation nicht."],
                    [fotos + folien, "Zähle auch die Textdokumente mit."],
                  ),
                ],
                steps: [
                  "Alle Bestandteile des Projektordners addieren:",
                  `${fotos} MB + ${texte} MB + ${folien} MB = ${total} MB`,
                  `<strong>${total} MB</strong>`,
                ],
              };
            }
            const stickGb = rng.pick([2, 4, 8]);
            const backupMb = rng.pick([300, 400, 600, 750]);
            const stickMb = stickGb * 1000;
            const count = Math.floor(stickMb / backupMb);
            return {
              prompt: `Ein USB-Stick hat ${stickGb} GB freien Speicherplatz (rechne 1 GB = 1000 MB). Ein vollständiges Backup deines Projekts benötigt ${backupMb} MB. Wie viele vollständige Sicherungen passen höchstens auf den Stick?`,
              given: [
                `Freier Speicher: ${stickGb} GB (1 GB = 1000 MB)`,
                `Größe einer Sicherung: ${backupMb} MB`,
              ],
              feedbackHint: "Rechne zuerst GB in MB um (· 1000), teile durch die Sicherungsgröße und runde ab.",
              fields: [
                withSlips(
                  numberField("Anzahl Sicherungen =", count),
                  [Math.ceil(stickMb / backupMb), "Eine angebrochene letzte Kopie reicht nicht für eine vollständige Sicherung – runde ab."],
                  [Math.floor(stickGb / backupMb), "Rechne zuerst GB in MB um (1 GB = 1000 MB)."],
                ),
              ],
              steps: [
                `Speicher in MB umrechnen: ${stickGb} · 1000 MB = ${stickMb} MB`,
                `Teilen: ${stickMb} : ${backupMb} = ${fmt(stickMb / backupMb, 2)}`,
                `Nur vollständige Sicherungen zählen: <strong>${count}</strong>`,
              ],
            };
          },
        },
      ],
    }),
  ],
};
