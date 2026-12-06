import { barRow, label, labels, P, panel, svg, wrapSvgText } from "../figures/draw";
import { bool, fmtDe, type LabDef, num, str } from "./core";

export function pruefeWehrhafteDemokratie(params: {
  instrument: string;
  tatbestand: string;
  pruefung: string;
}): {
  zulaessig: boolean;
  status: "abgewiesen" | "zulaessig" | "missbrauch";
  text: string;
} {
  const { instrument, tatbestand, pruefung } = params;
  if (tatbestand === "kritik") {
    return {
      zulaessig: false,
      status: "abgewiesen",
      text: "Unzulässig: Scharfe Regierungskritik ist durch Art. 5 GG geschützt – kein Anwendungsfall der wehrhaften Demokratie.",
    };
  }
  if (instrument === "verein_verbot") {
    if (pruefung === "bverfg") {
      return {
        zulaessig: false,
        status: "abgewiesen",
        text: "Falsches Organ: Vereinsverbote nach Art. 9 Abs. 2 GG (§ 3 VereinsG) verfügt das Innenministerium unter Kontrolle der Verwaltungsgerichte – nicht das BVerfG.",
      };
    }
    return {
      zulaessig: pruefung === "minister_gericht",
      status: pruefung === "behoerde_ohne" ? "missbrauch" : "zulaessig",
      text:
        pruefung === "behoerde_ohne"
          ? "Rechtsstaatsmangel: Auch ein Vereinsverbot nach Art. 9 Abs. 2 GG muss gerichtlich voll überprüfbar sein."
          : "Art. 9 Abs. 2 GG (§ 3 VereinsG) greift: Innenministerium darf verfassungsfeindliche Vereinigung unter gerichtlicher Kontrolle verbieten.",
    };
  }
  if (pruefung !== "bverfg") {
    return {
      zulaessig: false,
      status: "missbrauch",
      text: "Verfassungswidrig: Nach Art. 21 Abs. 4 GG besitzt ausschließlich das Bundesverfassungsgericht das Entscheidungsmonopol (Parteienprivileg).",
    };
  }
  if (instrument === "partei_verbot" && tatbestand === "verfassungsfeindlich") {
    return {
      zulaessig: false,
      status: "abgewiesen",
      text: "Verbotsantrag gescheitert: Verfassungsfeindliche Ziele allein genügen laut BVerfG nicht – es fehlt die planvolle Durchsetzungskraft (Art. 21 Abs. 2 GG).",
    };
  }
  return {
    zulaessig: true,
    status: "zulaessig",
    text:
      instrument === "partei_finanz"
        ? "Art. 21 Abs. 3 GG greift: Das Bundesverfassungsgericht darf eine aktiv verfassungsfeindliche Partei auch ohne volle Potenzialität von der staatlichen Finanzierung ausschließen."
        : "Art. 21 Abs. 2 GG greift: Das Bundesverfassungsgericht kann bei aktiv kämpferischem Handeln mit Durchsetzungsgefahr ein Parteiverbot aussprechen.",
  };
}

export function pruefePlebiszitBayern(params: {
  ebene: string;
  einwohnerKat: string;
  unterschriftenPct: number;
  zustimmungJaPct: number;
  beteiligungAnteilPct: number;
  verfassung: boolean;
}): {
  unterschriftQuorum: number;
  abstimmQuorum: number;
  zulaessig: boolean;
  angenommen: boolean;
  text: string;
} {
  const {
    ebene,
    einwohnerKat,
    unterschriftenPct,
    zustimmungJaPct,
    beteiligungAnteilPct,
    verfassung,
  } = params;
  if (ebene === "kommune") {
    const unterschriftQuorum =
      einwohnerKat === "klein" ? 10 : einwohnerKat === "mittel" ? 6 : 3;
    const abstimmQuorum =
      einwohnerKat === "klein" ? 20 : einwohnerKat === "mittel" ? 15 : 10;
    const zulaessig = unterschriftenPct >= unterschriftQuorum;
    const mehrheitOk = zustimmungJaPct > 50;
    const quorumOk = beteiligungAnteilPct >= abstimmQuorum;
    const angenommen = zulaessig && mehrheitOk && quorumOk;
    const text = !zulaessig
      ? `Bürgerbegehren unzulässig: Nach Art. 18a Abs. 6 BayGO sind mind. ${fmtDe(unterschriftQuorum)} % Unterschriften nötig (aktuell ${fmtDe(unterschriftenPct)} %).`
      : !mehrheitOk
        ? `Bürgerentscheid abgelehnt: Keine Mehrheit der gültigen Stimmen (${fmtDe(zustimmungJaPct)} % Ja).`
        : !quorumOk
          ? `Quorum verfehlt: Mehrheit zwar erreicht, aber Ja-Stimmen umfassen nur ${fmtDe(beteiligungAnteilPct)} % statt mind. ${fmtDe(abstimmQuorum)} % aller Stimmberechtigten (Art. 18a Abs. 12 BayGO).`
          : `Bürgerentscheid erfolgreich: Mehrheit (${fmtDe(zustimmungJaPct)} %) UND Zustimmungsquorum (${fmtDe(beteiligungAnteilPct)} % ≥ ${fmtDe(abstimmQuorum)} %) erfüllt.`;
    return { unterschriftQuorum, abstimmQuorum, zulaessig, angenommen, text };
  }

  const unterschriftQuorum = 10;
  const abstimmQuorum = verfassung ? 25 : 0;
  const zulaessig = unterschriftenPct >= unterschriftQuorum;
  const mehrheitOk = zustimmungJaPct > 50;
  const quorumOk = !verfassung || beteiligungAnteilPct >= 25;
  const angenommen = zulaessig && mehrheitOk && quorumOk;
  const text = !zulaessig
    ? `Volksbegehren gescheitert: Nach Art. 74 Abs. 1 BV i. V. m. Art. 65 Abs. 3 BayLWG müssen sich mind. 10 % der Stimmberechtigten binnen 14 Tagen eintragen (aktuell ${fmtDe(unterschriftenPct)} %).`
    : !mehrheitOk
      ? `Volksentscheid abgelehnt: Keine Mehrheit der gültigen Stimmen (${fmtDe(zustimmungJaPct)} % Ja).`
      : !quorumOk
        ? `Verfassungsänderung gescheitert: Nach Art. 79 Abs. 1 Nr. 2 BayLWG müssen die Ja-Stimmen mind. 25 % aller Stimmberechtigten entsprechen (aktuell ${fmtDe(beteiligungAnteilPct)} %).`
        : `Volksentscheid angenommen: ${fmtDe(zustimmungJaPct)} % Ja${verfassung ? ` und ${fmtDe(beteiligungAnteilPct)} % aller Stimmberechtigten (≥ 25 % Verfassungsquorum)` : " (einfache Mehrheit bei einfachem Landesgesetz genügt)"}.`;
  return { unterschriftQuorum, abstimmQuorum, zulaessig, angenommen, text };
}

export const freiheitSicherheitLab: LabDef = {
  title: "Rechtsstaat- & Pre-Crime-Labor",
  prompt:
    "Teste Eingriffstiefe, gerichtliche Kontrolle und Transparenz bei sicherheitspolitischen Maßnahmen.",
  init: () => ({
    massnahme: "anlassbezogen",
    kontrolle: "richtervorbehalt",
    kiTransparenz: false,
  }),
  controls: () => [
    {
      type: "choice",
      key: "massnahme",
      label: "Art der Sicherheitsmaßnahme",
      options: [
        { value: "anlassbezogen", label: "Ermittlung bei Tatverdacht" },
        { value: "vorfeld_breit", label: "Anlasslose Vorfeld- & Pre-Crime-Erfassung" },
        { value: "algorithmus", label: "KI-Prognosesoftware für Risikoanalyse" },
      ],
    },
    {
      type: "choice",
      key: "kontrolle",
      label: "Kontrollverfahren",
      options: [
        { value: "richtervorbehalt", label: "Richtervorbehalt & Art. 19 Abs. 4 GG" },
        { value: "keine", label: "Interne Behördenfreigabe ohne Gericht" },
      ],
    },
    {
      type: "toggle",
      key: "kiTransparenz",
      label: "Offene Kriterien, Prüfsiegel & menschliche Haftung",
    },
  ],
  goals: (s) => [
    {
      text: "Beobachte die Grundrechtsgefährdung bei breiter Pre-Crime-Erfassung ohne richterliche Kontrolle.",
      met: str(s, "massnahme") === "vorfeld_breit" && str(s, "kontrolle") === "keine",
    },
    {
      text: "Prüfe das Problem fehlender Nachvollziehbarkeit beim Einsatz von Algorithmen ohne Transparenz.",
      met: str(s, "massnahme") === "algorithmus" && !bool(s, "kiTransparenz"),
    },
    {
      text: "Erreiche rechtsstaatliche Weiterentwicklung bei Algorithmen durch Transparenz UND Richtervorbehalt.",
      met:
        str(s, "massnahme") === "algorithmus" &&
        bool(s, "kiTransparenz") &&
        str(s, "kontrolle") === "richtervorbehalt",
    },
  ],
  draw: (s) => {
    const m = str(s, "massnahme");
    const k = str(s, "kontrolle");
    const tr = bool(s, "kiTransparenz");
    const rechtsstaatScore =
      (m === "anlassbezogen" ? 65 : m === "algorithmus" ? 45 : 25) +
      (k === "richtervorbehalt" ? 25 : -20) +
      (m === "algorithmus" && tr ? 22 : 0);
    const sicherheitScore = m === "anlassbezogen" ? 65 : m === "algorithmus" ? 80 : 75;
    const boundedR = Math.max(10, Math.min(100, rechtsstaatScore));
    return svg(
      620,
      196,
      "Rechtsstaatliche Kontrolle und Sicherheit im Vergleich",
      `${panel(10, 10, 600, 176)}
       ${label(28, 36, k === "richtervorbehalt" ? "Rechtsweggarantie (Art. 19 Abs. 4 GG) gesichert" : "Warnung: fehlende unabhängige Gerichtskontrolle", "lbl small strong", "start")}
       ${barRow(28, 74, 560, boundedR / 100, boundedR >= 70 ? P.green : P.red, "Wahrung von Unschuldsvermutung & Verhältnismäßigkeit", `${fmtDe(boundedR)} / 100`)}
       ${barRow(28, 126, 560, sicherheitScore / 100, P.blue, "Präventiver Informations- & Sicherheitsnutzen", `${fmtDe(sicherheitScore)} / 100`)}`,
    );
  },
  readout: (s) => {
    const m = str(s, "massnahme");
    const k = str(s, "kontrolle");
    const tr = bool(s, "kiTransparenz");
    return `Prüfbild: Maßnahme „${m}“, Kontrolle „${k}“, Algorithmus-Transparenz ${tr ? "aktiv" : "aus"}. Unschuldsvermutung und Rechtsweggarantie verlangen begründete Einzelprüfung statt geheimer Software-Prognosen.`;
  },
};

export const wehrhafteDemokratieLab: LabDef = {
  title: "Prüfstand Wehrhafte Demokratie",
  prompt:
    "Prüfe anhand realer Verfassungsregeln, wann Vereinsverbot, Finanzierungsausschluss oder Parteiverbot zulässig sind.",
  init: () => ({
    instrument: "partei_verbot",
    tatbestand: "kritik",
    pruefung: "bverfg",
  }),
  controls: () => [
    {
      type: "choice",
      key: "instrument",
      label: "Instrument der wehrhaften Demokratie",
      options: [
        { value: "verein_verbot", label: "Vereinsverbot (Art. 9 Abs. 2 GG)" },
        { value: "partei_finanz", label: "Finanzierungsausschluss (Art. 21 Abs. 3 GG)" },
        { value: "partei_verbot", label: "Parteiverbot (Art. 21 Abs. 2 GG)" },
      ],
    },
    {
      type: "choice",
      key: "tatbestand",
      label: "Verhalten der Organisation",
      options: [
        { value: "kritik", label: "Scharfe demokratische Opposition" },
        { value: "verfassungsfeindlich", label: "Gegen FDGO ohne Durchsetzungskraft" },
        { value: "aktiv_kaempferisch", label: "Planvoll aktiv gegen FDGO + Potenzial" },
      ],
    },
    {
      type: "choice",
      key: "pruefung",
      label: "Zuständige Entscheidungsinstanz",
      options: [
        { value: "bverfg", label: "Bundesverfassungsgericht (Art. 21 Abs. 4)" },
        { value: "minister_gericht", label: "Innenministerium mit Gerichtskontrolle" },
        { value: "behoerde_ohne", label: "Regierungsbeschluss ohne Gericht" },
      ],
    },
  ],
  goals: (s) => [
    {
      text: "Wende das Vereinsverbot (Art. 9 Abs. 2 GG) rechtlich korrekt gegen eine verfassungsfeindliche Vereinigung an.",
      met:
        str(s, "instrument") === "verein_verbot" &&
        str(s, "tatbestand") === "verfassungsfeindlich" &&
        str(s, "pruefung") === "minister_gericht" &&
        pruefeWehrhafteDemokratie({
          instrument: str(s, "instrument"),
          tatbestand: str(s, "tatbestand"),
          pruefung: str(s, "pruefung"),
        }).zulaessig,
    },
    {
      text: "Prüfe den Ausschluss von der staatlichen Parteienfinanzierung (Art. 21 Abs. 3 GG) beim BVerfG.",
      met:
        str(s, "instrument") === "partei_finanz" &&
        str(s, "tatbestand") === "aktiv_kaempferisch" &&
        str(s, "pruefung") === "bverfg",
    },
    {
      text: "Erfülle die strengen Voraussetzungen für ein Parteiverbot durch das BVerfG (Art. 21 Abs. 2 GG).",
      met:
        str(s, "instrument") === "partei_verbot" &&
        str(s, "tatbestand") === "aktiv_kaempferisch" &&
        str(s, "pruefung") === "bverfg",
    },
  ],
  draw: (s) => {
    const res = pruefeWehrhafteDemokratie({
      instrument: str(s, "instrument"),
      tatbestand: str(s, "tatbestand"),
      pruefung: str(s, "pruefung"),
    });
    const col =
      res.status === "zulaessig"
        ? P.green
        : res.status === "abgewiesen"
          ? P.amber
          : P.red;
    return svg(
      620,
      166,
      "Verfassungsprüfung der wehrhaften Demokratie",
      `${panel(10, 10, 600, 146)}
       <rect x="26" y="26" width="170" height="28" rx="8" fill="${col}"/>
       ${label(111, 45, res.status === "zulaessig" ? "Zulässig" : res.status === "abgewiesen" ? "Hürde nicht erfüllt" : "Unzulässig", "lbl tiny on-dark strong")}
       ${labels(28, 80, wrapSvgText(res.text, 72), "lbl tiny", "start", 17)}`,
    );
  },
  readout: (s) =>
    pruefeWehrhafteDemokratie({
      instrument: str(s, "instrument"),
      tatbestand: str(s, "tatbestand"),
      pruefung: str(s, "pruefung"),
    }).text,
};

export const verbotAnreizLab: LabDef = {
  title: "Klimaschutz-Steuerungslabor",
  prompt:
    "Vergleiche reines Ordnungsrecht mit CO₂-Bepreisung und sozialem Klimageld hinsichtlich Akzeptanz, Lenkung und Freiheit.",
  init: () => ({
    modus: "mischung",
    co2Preis: 45,
    klimageld: false,
  }),
  controls: () => [
    {
      type: "choice",
      key: "modus",
      label: "Steuerungsansatz",
      options: [
        { value: "verbot", label: "Starres Verbot (Ordnungsrecht)" },
        { value: "anreiz", label: "Reine Anreiz- & Preissteuerung" },
        { value: "mischung", label: "Leitplanken + Anreize" },
      ],
    },
    {
      type: "range",
      key: "co2Preis",
      label: "CO₂-Preissignal (€ / t)",
      min: 20,
      max: 120,
      step: 15,
      format: (v) => `${fmtDe(v)} €`,
    },
    {
      type: "toggle",
      key: "klimageld",
      label: "Sozialer Ausgleich (Klimageld pro Kopf)",
    },
  ],
  goals: (s) => [
    {
      text: "Teste ein reines Verbot und beobachte die Folgen für Wahlfreiheit und Kontrollaufwand.",
      met: str(s, "modus") === "verbot",
    },
    {
      text: "Prüfe die soziale Schieflage eines hohen CO₂-Preises (ab 90 €) ohne Klimageld.",
      met:
        str(s, "modus") === "anreiz" &&
        num(s, "co2Preis") >= 90 &&
        !bool(s, "klimageld"),
    },
    {
      text: "Kombiniere Leitplanken mit kräftigem Preissignal (ab 75 €) UND sozialem Klimageld.",
      met:
        str(s, "modus") === "mischung" &&
        num(s, "co2Preis") >= 75 &&
        bool(s, "klimageld"),
    },
  ],
  draw: (s) => {
    const modus = str(s, "modus");
    const preis = num(s, "co2Preis");
    const geld = bool(s, "klimageld");
    const wirkung =
      modus === "verbot"
        ? 84
        : Math.min(95, Math.round(32 + preis * 0.48 + (modus === "mischung" ? 14 : 0)));
    const freiheit = modus === "verbot" ? 28 : modus === "mischung" ? 72 : 88;
    const fairness =
      (geld ? 82 : Math.max(20, Math.round(70 - preis * 0.42))) +
      (modus === "verbot" ? -8 : 0);
    return svg(
      620,
      204,
      "Vergleich von Verbot, Anreiz und sozialer Fairness",
      `${panel(10, 10, 600, 184)}
       ${barRow(28, 42, 560, wirkung / 100, P.green, "Steuerungswirkung (Emissionsminderung)", `${fmtDe(wirkung)} / 100`)}
       ${barRow(28, 92, 560, freiheit / 100, P.teal, "Wahlfreiheit & Eigenverantwortung", `${fmtDe(freiheit)} / 100`)}
       ${barRow(28, 142, 560, Math.max(10, Math.min(100, fairness)) / 100, fairness >= 65 ? P.blue : P.red, "Soziale Fairness für kleinere Einkommen", `${fmtDe(Math.max(10, Math.min(100, fairness)))} / 100`)}`,
    );
  },
  readout: (s) => {
    const modus = str(s, "modus");
    const preis = num(s, "co2Preis");
    const geld = bool(s, "klimageld");
    return `Instrumenten-Mix: Modus „${modus}“, CO₂-Preis ${fmtDe(preis)} €/t, Klimageld ${geld ? "aktiv" : "aus"}. Hohe Preise ohne Rückerstattung belasten einkommensschwache Haushalte überproportional.`;
  },
};

export const plebiszitBayernLab: LabDef = {
  title: "Bayern-Plebiszit-Prüfstand",
  prompt:
    "Prüfe anhand der exakten Quoren aus Art. 18a BayGO sowie Art. 74 BV und BayLWG, wann Bürger- und Volksentscheide in Bayern Erfolg haben.",
  init: () => ({
    ebene: "kommune",
    einwohnerKat: "klein",
    unterschriftenPct: 6,
    zustimmungJaPct: 48,
    beteiligungAnteilPct: 16,
    verfassung: false,
  }),
  controls: (s) => {
    const isKommune = str(s, "ebene") === "kommune";
    return [
      {
        type: "choice",
        key: "ebene",
        label: "Politische Ebene in Bayern",
        options: [
          { value: "kommune", label: "Gemeinde (Art. 18a BayGO)" },
          { value: "land", label: "Freistaat Bayern (Art. 74 BV)" },
        ],
      },
      ...(isKommune
        ? [
            {
              type: "choice" as const,
              key: "einwohnerKat",
              label: "Gemeindegröße",
              options: [
                { value: "klein", label: "bis 10 000 Ew. (10 % / 20 %)" },
                { value: "mittel", label: "50 001–100 000 Ew. (6 % / 15 %)" },
                { value: "gross", label: "über 500 000 Ew. (3 % / 10 %)" },
              ],
            },
          ]
        : [
            {
              type: "toggle" as const,
              key: "verfassung",
              label: "Vorhaben ändert die Bayerische Verfassung (25-%-Quorum)",
            },
          ]),
      {
        type: "range",
        key: "unterschriftenPct",
        label: isKommune ? "Unterschriften Bürgerbegehren (%)" : "Eintragungen Volksbegehren (%)",
        min: 2,
        max: 20,
        step: 1,
        format: (v) => `${fmtDe(v)} %`,
      },
      {
        type: "range",
        key: "zustimmungJaPct",
        label: "Ja-Anteil an gültigen Stimmen (%)",
        min: 35,
        max: 75,
        step: 5,
        format: (v) => `${fmtDe(v)} %`,
      },
      {
        type: "range",
        key: "beteiligungAnteilPct",
        label: "Ja-Stimmen an allen Stimmberechtigten (%)",
        min: 5,
        max: 35,
        step: 1,
        format: (v) => `${fmtDe(v)} %`,
      },
    ];
  },
  goals: (s) => {
    const res = pruefePlebiszitBayern({
      ebene: str(s, "ebene"),
      einwohnerKat: str(s, "einwohnerKat"),
      unterschriftenPct: num(s, "unterschriftenPct"),
      zustimmungJaPct: num(s, "zustimmungJaPct"),
      beteiligungAnteilPct: num(s, "beteiligungAnteilPct"),
      verfassung: bool(s, "verfassung"),
    });
    return [
      {
        text: "Bringe in einer kleinen Gemeinde (bis 10 000 Ew.) ein Bürgerbegehren samt Bürgerentscheid erfolgreich durch.",
        met:
          str(s, "ebene") === "kommune" &&
          str(s, "einwohnerKat") === "klein" &&
          res.angenommen,
      },
      {
        text: "Führe auf Landesebene ein einfaches Gesetz per Volksbegehren und Volksentscheid zum Erfolg.",
        met:
          str(s, "ebene") === "land" && !bool(s, "verfassung") && res.angenommen,
      },
      {
        text: "Zeige auf Landesebene, wie eine Verfassungsänderung trotz Mehrheit der gültigen Stimmen am 25-%-Quorum scheitert.",
        met:
          str(s, "ebene") === "land" &&
          bool(s, "verfassung") &&
          res.zulaessig &&
          num(s, "zustimmungJaPct") > 50 &&
          !res.angenommen,
      },
    ];
  },
  draw: (s) => {
    const ebene = str(s, "ebene");
    const uPct = num(s, "unterschriftenPct");
    const jaPct = num(s, "zustimmungJaPct");
    const betPct = num(s, "beteiligungAnteilPct");
    const res = pruefePlebiszitBayern({
      ebene,
      einwohnerKat: str(s, "einwohnerKat"),
      unterschriftenPct: uPct,
      zustimmungJaPct: jaPct,
      beteiligungAnteilPct: betPct,
      verfassung: bool(s, "verfassung"),
    });
    return svg(
      620,
      206,
      "Prüfung bayerischer Quoren bei Bürger- und Volksentscheiden",
      `${panel(10, 10, 600, 186)}
       ${label(28, 36, res.angenommen ? "Ergebnis: Vorhaben erfolgreich beschlossen" : "Ergebnis: Hürde noch nicht erfüllt", "lbl small strong", "start")}
       ${barRow(28, 72, 560, Math.min(1, uPct / 20), res.zulaessig ? P.green : P.red, `Hürde 1 (Antrag / Begehren: mind. ${fmtDe(res.unterschriftQuorum)} %)`, `${fmtDe(uPct)} %`)}
       ${barRow(28, 120, 560, jaPct / 100, jaPct > 50 ? P.green : P.amber, "Hürde 2 (Mehrheit gültiger Stimmen > 50 %)", `${fmtDe(jaPct)} % Ja`)}
       ${barRow(28, 168, 560, Math.min(1, betPct / 35), res.abstimmQuorum === 0 || betPct >= res.abstimmQuorum ? P.teal : P.red, res.abstimmQuorum > 0 ? `Hürde 3 (Zustimmungsquorum mind. ${fmtDe(res.abstimmQuorum)} %)` : "Kein Zustimmungsquorum (einfaches Landesgesetz)", `${fmtDe(betPct)} %`)}`,
    );
  },
  readout: (s) =>
    pruefePlebiszitBayern({
      ebene: str(s, "ebene"),
      einwohnerKat: str(s, "einwohnerKat"),
      unterschriftenPct: num(s, "unterschriftenPct"),
      zustimmungJaPct: num(s, "zustimmungJaPct"),
      beteiligungAnteilPct: num(s, "beteiligungAnteilPct"),
      verfassung: bool(s, "verfassung"),
    }).text,
};

export const bundesPlebiszitLab: LabDef = {
  title: "Bundesplebiszit-Szenario",
  prompt:
    "Entwirf ein Szenario für mögliche bundesweite Volksentscheide und prüfe Schutz vor Missbrauch sowie Handlungsfähigkeit.",
  init: () => ({
    quorumPct: 10,
    themenTabu: "grundrechte",
    stufen: "dreistufig",
    laenderMehrheit: false,
  }),
  controls: () => [
    {
      type: "range",
      key: "quorumPct",
      label: "Zustimmungsquorum (% aller Wahlberechtigten)",
      min: 0,
      max: 35,
      step: 5,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "choice",
      key: "themenTabu",
      label: "Themenbeschränkungen",
      options: [
        { value: "offen", label: "Keine (auch Steuern & Verfassung)" },
        { value: "grundrechte", label: "Nur Art. 79 Abs. 3 GG tabu" },
        { value: "streng", label: "Grundrechte + Haushalt/Steuern tabu" },
      ],
    },
    {
      type: "choice",
      key: "stufen",
      label: "Verfahrensaufbau",
      options: [
        { value: "direkt", label: "Schnelle Direktabstimmung" },
        { value: "dreistufig", label: "3 Stufen mit Bundestags-Gegenvorschlag" },
      ],
    },
    {
      type: "toggle",
      key: "laenderMehrheit",
      label: "Zusätzliche Mehrheit in über der Hälfte der Länder",
    },
  ],
  goals: (s) => [
    {
      text: "Prüfe das Risiko ungeschützter Plebiszite (0-%-Quorum und keine Themenbeschränkung).",
      met: num(s, "quorumPct") === 0 && str(s, "themenTabu") === "offen",
    },
    {
      text: "Erreiche hohen Minderheiten- & Föderalismus-Schutz (ab 25-%-Quorum und Ländermehrheit).",
      met: num(s, "quorumPct") >= 25 && bool(s, "laenderMehrheit"),
    },
    {
      text: "Konstruiere das ausgewogene Modell (Haushalt/Grundrechte tabu, 3 Stufen, 15–25 % Quorum, Ländermehrheit).",
      met:
        str(s, "themenTabu") === "streng" &&
        str(s, "stufen") === "dreistufig" &&
        num(s, "quorumPct") >= 15 &&
        num(s, "quorumPct") <= 25 &&
        bool(s, "laenderMehrheit"),
    },
  ],
  draw: (s) => {
    const q = num(s, "quorumPct");
    const tabu = str(s, "themenTabu");
    const stufen = str(s, "stufen");
    const laender = bool(s, "laenderMehrheit");
    const schutz =
      (tabu === "streng" ? 45 : tabu === "grundrechte" ? 25 : 5) +
      (stufen === "dreistufig" ? 25 : 0) +
      (laender ? 18 : 0) +
      Math.min(12, q * 0.4);
    const machbarkeit = Math.max(15, 95 - q * 1.4 - (laender ? 12 : 0));
    return svg(
      620,
      196,
      "Bewertung eines Bundesplebiszit-Szenarios",
      `${panel(10, 10, 600, 176)}
       ${label(28, 36, `Verfassungs- & Föderalismusschutz vs. reale Hürdenhöhe`, "lbl small strong", "start")}
       ${barRow(28, 74, 560, Math.min(100, schutz) / 100, schutz >= 75 ? P.green : P.red, "Schutz vor Haushaltschaos & Überstimmung kleiner Länder", `${fmtDe(Math.min(100, Math.round(schutz)))} / 100`)}
       ${barRow(28, 126, 560, machbarkeit / 100, machbarkeit >= 45 ? P.blue : P.amber, "Praktische Erreichbarkeit durch Bürgerinitiativen", `${fmtDe(Math.round(machbarkeit))} / 100`)}`,
    );
  },
  readout: (s) => {
    const q = num(s, "quorumPct");
    const tabu = str(s, "themenTabu");
    const stufen = str(s, "stufen");
    const laender = bool(s, "laenderMehrheit");
    return `Szenario: Quorum ${fmtDe(q)} %, Themen „${tabu}“, Verfahren „${stufen}“, Ländermehrheit ${laender ? "erforderlich" : "nein"}. Klare Themenausschlüsse und dreistufige Beratung verhindern Kurzschlussentscheidungen.`;
  },
};

export const foederalismusVergleichLab: LabDef = {
  title: "Föderalismus- vs. Zentralismus-Waage",
  prompt:
    "Gewichte die Kriterien Vielfalt/Gewaltenteilung gegen Tempo/Einheitlichkeit für unterschiedliche Politikfelder.",
  init: () => ({
    gewichtungVielfalt: 50,
    gewichtungTempo: 50,
    politikfeld: "schule",
  }),
  controls: () => [
    {
      type: "range",
      key: "gewichtungVielfalt",
      label: "Gewicht: Bürgernähe, Machtkontrolle & Vielfalt",
      min: 10,
      max: 100,
      step: 10,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "range",
      key: "gewichtungTempo",
      label: "Gewicht: Einheitlichkeit & schnelles Tempo",
      min: 10,
      max: 100,
      step: 10,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "choice",
      key: "politikfeld",
      label: "Beispiel-Politikfeld",
      options: [
        { value: "schule", label: "Schule & Kultur" },
        { value: "katastrophe", label: "Überregionaler Katastrophenschutz" },
        { value: "nahverkehr", label: "ÖPNV & Infrastruktur vor Ort" },
      ],
    },
  ],
  goals: (s) => [
    {
      text: "Gib Vielfalt und vertikaler Gewaltenteilung klares Vorrecht (mind. 80 % gegenüber höchstens 30 % Tempo).",
      met:
        num(s, "gewichtungVielfalt") >= 80 && num(s, "gewichtungTempo") <= 30,
    },
    {
      text: "Prüfe eine zentralistische Priorität (Einheitlichkeit mind. 80 %, Vielfalt höchstens 30 %).",
      met:
        num(s, "gewichtungTempo") >= 80 && num(s, "gewichtungVielfalt") <= 30,
    },
    {
      text: "Teste beim überregionalen Katastrophenschutz hohen Koordinations- und Tempobedarf (mind. 70 %).",
      met:
        str(s, "politikfeld") === "katastrophe" && num(s, "gewichtungTempo") >= 70,
    },
  ],
  draw: (s) => {
    const v = num(s, "gewichtungVielfalt");
    const t = num(s, "gewichtungTempo");
    const feld = str(s, "politikfeld");
    const foedFit = Math.min(
      100,
      Math.round(v * 0.78 + (100 - t) * 0.18 + (feld !== "katastrophe" ? 12 : 0)),
    );
    const zentFit = Math.min(
      100,
      Math.round(t * 0.78 + (100 - v) * 0.18 + (feld === "katastrophe" ? 12 : 0)),
    );
    return svg(
      620,
      196,
      "Passung von Föderalismus und Zentralismus je Kriteriengewicht",
      `${panel(10, 10, 600, 176)}
       ${label(28, 36, `Politikfeld: ${feld === "schule" ? "Schule & Kultur" : feld === "katastrophe" ? "Katastrophenschutz" : "ÖPNV & Kommune"}`, "lbl small strong", "start")}
       ${barRow(28, 74, 560, foedFit / 100, P.teal, "Eignung föderalistische Ordnung", `${fmtDe(foedFit)} / 100`)}
       ${barRow(28, 126, 560, zentFit / 100, P.amber, "Eignung zentralistische Ordnung", `${fmtDe(zentFit)} / 100`)}`,
    );
  },
  readout: (s) => {
    const v = num(s, "gewichtungVielfalt");
    const t = num(s, "gewichtungTempo");
    const feld = str(s, "politikfeld");
    return `Kriteriengewicht: Vielfalt/Kontrolle ${fmtDe(v)} %, Tempo/Einheitlichkeit ${fmtDe(t)} % im Feld „${feld}“. Der Vergleich hängt davon ab, welche demokratischen Werte Vorrang erhalten.`;
  },
};
