import { barRow, label, P, panel, svg } from "../figures/draw";
import { bool, fmtDe, type LabDef, num, str } from "./core";

export function berechneDemografie(params: {
  geburtenrate: number;
  lebenserwartung: number;
  zuwanderung: number;
}): {
  anteilJung: number;
  anteilErwerb: number;
  anteilAlt: number;
  altenquotient: number;
  form: string;
} {
  const { geburtenrate, lebenserwartung, zuwanderung } = params;
  const jungRoh = 10 + (geburtenrate - 1.2) * 8 + zuwanderung * 0.004;
  const altRoh = 14 + (lebenserwartung - 74) * 1.15 - zuwanderung * 0.005;
  const erwerbRoh = 58 + zuwanderung * 0.012 - (lebenserwartung - 80) * 0.35;
  const sum = jungRoh + erwerbRoh + altRoh;
  const anteilJung = Math.round((jungRoh / sum) * 100);
  const anteilAlt = Math.round((altRoh / sum) * 100);
  const anteilErwerb = 100 - anteilJung - anteilAlt;
  const altenquotient = Number(((anteilAlt / anteilErwerb) * 100).toFixed(1));
  const form =
    anteilJung >= anteilAlt + 3
      ? "Pyramide / Bienenkorb"
      : anteilAlt >= anteilJung + 4
        ? "Urnenform (stark alternd)"
        : "Ausgeglichene Glocke";
  return { anteilJung, anteilErwerb, anteilAlt, altenquotient, form };
}

export const demografiePyramideLab: LabDef = {
  title: "Altersaufbau-Modell",
  prompt:
    "Verändere Geburtenrate, Lebenserwartung und Zuwanderung und beobachte Altersgruppen und Altenquotient.",
  init: () => ({
    geburtenrate: 1.5,
    lebenserwartung: 81,
    zuwanderung: 200,
  }),
  controls: () => [
    {
      type: "range",
      key: "geburtenrate",
      label: "Geburtenrate (Kinder je Frau)",
      min: 1.2,
      max: 2.3,
      step: 0.1,
      format: (v) => fmtDe(v, 1),
    },
    {
      type: "range",
      key: "lebenserwartung",
      label: "Mittlere Lebenserwartung",
      min: 74,
      max: 88,
      step: 1,
      format: (v) => `${fmtDe(v)} J.`,
    },
    {
      type: "range",
      key: "zuwanderung",
      label: "Nettozuwanderung (Tsd. / Jahr)",
      min: 0,
      max: 450,
      step: 50,
      format: (v) => `${fmtDe(v)} Tsd.`,
    },
  ],
  goals: (s) => [
    {
      text: "Erreiche das Bestandserhaltungsniveau bei der Geburtenrate (mind. 2,1 Kinder) mit Zuwanderung.",
      met: num(s, "geburtenrate") >= 2.1 && num(s, "zuwanderung") >= 200,
    },
    {
      text: "Simuliere starke Alterung bei niedriger Geburtenrate (höchstens 1,3), hoher Lebenserwartung (ab 85 J.) und kaum Zuwanderung (höchstens 50 Tsd.).",
      met:
        num(s, "geburtenrate") <= 1.3 &&
        num(s, "lebenserwartung") >= 85 &&
        num(s, "zuwanderung") <= 50,
    },
    {
      text: "Dämpfe den Anstieg des Altenquotienten bei moderater Geburtenrate (1,5–1,9) durch hohe Zuwanderung (ab 400 Tsd.).",
      met:
        num(s, "geburtenrate") >= 1.5 &&
        num(s, "geburtenrate") < 2.0 &&
        num(s, "zuwanderung") >= 400,
    },
  ],
  draw: (s) => {
    const out = berechneDemografie({
      geburtenrate: num(s, "geburtenrate"),
      lebenserwartung: num(s, "lebenserwartung"),
      zuwanderung: num(s, "zuwanderung"),
    });
    return svg(
      620,
      204,
      "Modell des demografischen Altersaufbaus",
      `${panel(10, 10, 600, 184)}
       ${label(28, 36, `Modellform: ${out.form}`, "lbl small strong", "start")}
       ${label(592, 36, `Altenquotient: ${fmtDe(out.altenquotient, 1)} je 100 Erwerbst.`, "lbl tiny strong", "end")}
       ${barRow(28, 66, 560, out.anteilAlt / 50, P.amber, "Ältere (ab 65 Jahren)", `${fmtDe(out.anteilAlt)} %`)}
       ${barRow(28, 110, 560, out.anteilErwerb / 75, P.teal, "Erwerbsalter (20–64 Jahre)", `${fmtDe(out.anteilErwerb)} %`)}
       ${barRow(28, 154, 560, out.anteilJung / 50, P.green, "Jüngere (unter 20 Jahren)", `${fmtDe(out.anteilJung)} %`)}`,
    );
  },
  readout: (s) => {
    const out = berechneDemografie({
      geburtenrate: num(s, "geburtenrate"),
      lebenserwartung: num(s, "lebenserwartung"),
      zuwanderung: num(s, "zuwanderung"),
    });
    return `Altersanteile im Modell: unter 20 J. ${fmtDe(out.anteilJung)} %, Erwerbsalter ${fmtDe(out.anteilErwerb)} %, ab 65 J. ${fmtDe(out.anteilAlt)} % · Altenquotient: ${fmtDe(out.altenquotient, 1)} (Modellwert, keine amtliche Einzelprognose).`;
  },
};

export const diagrammVerzerrungLab: LabDef = {
  title: "Diagramm-Prüflabor",
  prompt:
    "Wähle Achsenstart, Zeitfenster und Bezugsgröße für dieselbe Datenreihe und prüfe, wie stark sich die optische Wirkung ändert.",
  init: () => ({
    achsenStart: "null",
    zeitfenster: "lang",
    bezug: "rate",
  }),
  controls: () => [
    {
      type: "choice",
      key: "achsenStart",
      label: "Startpunkt der Y-Achse",
      options: [
        { value: "null", label: "Ab 0 (maßstabsgetreu)" },
        { value: "schnitt", label: "Abgeschnitten (ab 1,40)" },
      ],
    },
    {
      type: "choice",
      key: "zeitfenster",
      label: "Gewähltes Zeitfenster",
      options: [
        { value: "lang", label: "Alle Jahre (J. 1–4)" },
        { value: "abstieg", label: "Nur J. 1–3 (Rückgang)" },
        { value: "erholung", label: "Nur J. 3–4 (Anstieg)" },
      ],
    },
    {
      type: "choice",
      key: "bezug",
      label: "Statistische Bezugsgröße",
      options: [
        { value: "rate", label: "Geburtenziffer (Kinder je Frau)" },
        { value: "absolut", label: "Absolute Geburten (ohne Kohortenbezug)" },
      ],
    },
  ],
  goals: (s) => [
    {
      text: "Erzeuge einen dramatischen „Absturz“ per abgeschnittener Y-Achse im Rückgangs-Zeitfenster.",
      met: str(s, "achsenStart") === "schnitt" && str(s, "zeitfenster") === "abstieg",
    },
    {
      text: "Prüfe mit Null-Achse das Erholungsfenster (J. 3–4) und erkenne den kleinen tatsächlichen Ausschlag.",
      met: str(s, "achsenStart") === "null" && str(s, "zeitfenster") === "erholung",
    },
    {
      text: "Kombiniere absolute Zahlen ohne Bezugsgröße mit abgeschnittener Achse und beobachte das Verzerrungsrisiko.",
      met: str(s, "bezug") === "absolut" && str(s, "achsenStart") === "schnitt",
    },
  ],
  draw: (s) => {
    const cut = str(s, "achsenStart") === "schnitt";
    const win = str(s, "zeitfenster");
    const abs = str(s, "bezug") === "absolut";
    const vals =
      abs
        ? [
            { l: "J. 1", v: 785 },
            { l: "J. 2", v: 760 },
            { l: "J. 3", v: 735 },
            { l: "J. 4", v: 750 },
          ]
        : [
            { l: "J. 1", v: 1.48 },
            { l: "J. 2", v: 1.46 },
            { l: "J. 3", v: 1.43 },
            { l: "J. 4", v: 1.45 },
          ];
    const shown =
      win === "abstieg" ? vals.slice(0, 3) : win === "erholung" ? vals.slice(2) : vals;
    const minY = cut ? (abs ? 720 : 1.4) : 0;
    const maxY = abs ? (cut ? 800 : 1000) : cut ? 1.5 : 2.2;
    const bars = shown
      .map((item, i) => {
        const x = 90 + i * 115;
        const h = Math.max(8, ((item.v - minY) / (maxY - minY)) * 105);
        const y = 165 - h;
        return `<rect x="${x}" y="${y.toFixed(1)}" width="54" height="${h.toFixed(1)}" rx="5" fill="${cut ? P.amber : P.teal}"/>
          ${label(x + 27, y - 6, abs ? `${fmtDe(item.v)} Tsd.` : fmtDe(item.v, 2), "lbl tiny strong")}
          ${label(x + 27, 184, item.l, "lbl tiny")}`;
      })
      .join("");
    return svg(
      620,
      210,
      "Darstellungswirkung demografischer Datenreihen",
      `${panel(10, 10, 600, 190)}
       ${label(28, 34, cut ? "Y-Achse abgeschnitten (Ausschlag stark vergrößert)" : "Y-Achse ab 0 (proportionale Einordnung)", "lbl small strong", "start")}
       <line x1="60" y1="165" x2="570" y2="165" stroke="var(--f-line)" stroke-width="1.6"/>
       ${bars}`,
    );
  },
  readout: (s) => {
    const cut = str(s, "achsenStart") === "schnitt";
    const win = str(s, "zeitfenster");
    const abs = str(s, "bezug") === "absolut";
    return `Darstellungs-Check: ${cut ? "Abgeschnittene Achse überzeichnet kleine Differenzen" : "Null-Achse zeigt realistisches Größenverhältnis"}; Zeitfenster „${win === "lang" ? "Jahre 1–4" : win === "abstieg" ? "Jahre 1–3" : "Jahre 3–4"}“; Kennzahl: ${abs ? "Absolute Zahlen (ohne Elterngenerations-Bezug!)" : "Relative Geburtenziffer je Frau"}.`;
  },
};

export const generationenSolidaritaetLab: LabDef = {
  title: "Generationenvertrag-Simulator",
  prompt:
    "Stelle Beitragssatz, Renteneintrittsalter und Erwerbszuwanderung ein, um Finanzierungsdruck und Generationenausgleich zu testen.",
  init: () => ({
    beitragPct: 18.6,
    rentenalter: 67,
    zuwanderungErwerb: "mittel",
  }),
  controls: () => [
    {
      type: "range",
      key: "beitragPct",
      label: "Rentenbeitragssatz (%)",
      min: 17.5,
      max: 24.0,
      step: 0.5,
      format: (v) => `${fmtDe(v, 1)} %`,
    },
    {
      type: "range",
      key: "rentenalter",
      label: "Regelaltersgrenze",
      min: 65,
      max: 69,
      step: 1,
      format: (v) => `${fmtDe(v)} J.`,
    },
    {
      type: "choice",
      key: "zuwanderungErwerb",
      label: "Erwerbskräftezuwanderung",
      options: [
        { value: "niedrig", label: "Gering" },
        { value: "mittel", label: "Mittel" },
        { value: "hoch", label: "Hoch" },
      ],
    },
  ],
  goals: (s) => [
    {
      text: "Prüfe das Szenario starker Beitragsbelastung für Jüngere (ab 22,0 %) bei geringer Zuwanderung.",
      met: num(s, "beitragPct") >= 22 && str(s, "zuwanderungErwerb") === "niedrig",
    },
    {
      text: "Halte Beiträge stabil (höchstens 19,0 %) durch Anhebung des Renteneintrittsalters ab 68 Jahren.",
      met: num(s, "rentenalter") >= 68 && num(s, "beitragPct") <= 19,
    },
    {
      text: "Erreiche Tragfähigkeit bei regulärer Altersgrenze (höchstens 67 J.) und moderatem Beitrag (höchstens 20,0 %) durch hohe Erwerbszuwanderung.",
      met:
        str(s, "zuwanderungErwerb") === "hoch" &&
        num(s, "beitragPct") <= 20 &&
        num(s, "rentenalter") <= 67,
    },
  ],
  draw: (s) => {
    const beitrag = num(s, "beitragPct");
    const alter = num(s, "rentenalter");
    const zuw = str(s, "zuwanderungErwerb");
    const zuwBonus = zuw === "hoch" ? 12 : zuw === "mittel" ? 6 : 0;
    const deckung = Math.min(
      100,
      Math.max(45, Math.round(52 + (beitrag - 17.5) * 3.8 + (alter - 65) * 6.5 + zuwBonus)),
    );
    const belastungJung = Math.min(100, Math.round((beitrag - 16) * 11));
    return svg(
      620,
      196,
      "Belastung und Deckungsgrad im Umlageverfahren",
      `${panel(10, 10, 600, 176)}
       ${label(28, 36, "Modellrechnung Generationenvertrag (Umlage)", "lbl small strong", "start")}
       ${label(592, 36, `Altersgrenze: ${fmtDe(alter)} J. · Zuwanderung: ${zuw}`, "lbl tiny strong", "end")}
       ${barRow(28, 72, 560, deckung / 100, deckung >= 85 ? P.green : P.amber, "Finanzierungsdeckung der Rentenkasse (Modell)", `${fmtDe(deckung)} %`)}
       ${barRow(28, 124, 560, belastungJung / 100, belastungJung >= 65 ? P.red : P.teal, "Beitragsdruck für Erwerbstätige", `${fmtDe(beitrag, 1)} % Beitrag`)}`,
    );
  },
  readout: (s) => {
    const beitrag = num(s, "beitragPct");
    const alter = num(s, "rentenalter");
    const zuw = str(s, "zuwanderungErwerb");
    return `Modellwert bei ${fmtDe(beitrag, 1)} % Beitrag, Altersgrenze ${fmtDe(alter)} J. und Zuwanderung „${zuw}“: Höhere Lebensarbeitszeit oder mehr Erwerbstätige senken den Konflikt zwischen Beitrags- und Rentenhöhe.`;
  },
};

export const medienInszenierungLab: LabDef = {
  title: "Politikvermittlungs-Labor",
  prompt:
    "Stelle Sendezeit, Personalisierungsgrad und Faktencheck-Einblendung ein und beobachte das Verhältnis von Sachgehalt und Show.",
  init: () => ({
    sendedauer: 45,
    personalisierung: 50,
    faktencheck: false,
  }),
  controls: () => [
    {
      type: "range",
      key: "sendedauer",
      label: "Formatlänge (Sekunden / Minuten-Äquiv.)",
      min: 15,
      max: 90,
      step: 15,
      format: (v) => `${fmtDe(v)} Einh.`,
    },
    {
      type: "range",
      key: "personalisierung",
      label: "Fokus auf Privatleben & Schlagabtausch",
      min: 10,
      max: 90,
      step: 10,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "toggle",
      key: "faktencheck",
      label: "Gegencheck & Gegenposition im Format einbinden",
    },
  ],
  goals: (s) => [
    {
      text: "Erzeuge ein typisches Empörungs-Kurzformat (Dauer höchstens 20, Personalisierung ab 80 %, ohne Faktencheck).",
      met:
        num(s, "sendedauer") <= 20 &&
        num(s, "personalisierung") >= 80 &&
        !bool(s, "faktencheck"),
    },
    {
      text: "Erreiche hohe Sachorientierung (Dauer ab 90, mit Gegencheck, Personalisierung höchstens 40 %).",
      met:
        num(s, "sendedauer") >= 90 &&
        bool(s, "faktencheck") &&
        num(s, "personalisierung") <= 40,
    },
    {
      text: "Teste ein kurzes, aber faires Erklärformat (Dauer höchstens 30, mit aktivem Faktencheck).",
      met: num(s, "sendedauer") <= 30 && bool(s, "faktencheck"),
    },
  ],
  draw: (s) => {
    const dauer = num(s, "sendedauer");
    const pers = num(s, "personalisierung");
    const check = bool(s, "faktencheck");
    const sach = Math.min(
      100,
      Math.max(10, Math.round(dauer * 0.55 + (100 - pers) * 0.45 + (check ? 22 : 0))),
    );
    const info = Math.min(100, Math.round(pers * 0.8 + (dauer <= 30 ? 20 : 5)));
    return svg(
      620,
      196,
      "Verhältnis von Sachgehalt und Infotainment",
      `${panel(10, 10, 600, 176)}
       ${label(28, 36, check ? "Faktencheck & Gegenposition aktiv" : "Ohne Gegenposition / Faktencheck", "lbl small strong", "start")}
       ${barRow(28, 74, 560, sach / 100, sach >= 65 ? P.green : P.amber, "Sachinformation & Nachprüfbarkeit", `${fmtDe(sach)} / 100`)}
       ${barRow(28, 126, 560, info / 100, info >= 75 ? P.red : P.plum, "Infotainment- & Personalisierungsanteil", `${fmtDe(info)} / 100`)}`,
    );
  },
  readout: (s) => {
    const dauer = num(s, "sendedauer");
    const pers = num(s, "personalisierung");
    const check = bool(s, "faktencheck");
    return `Formatprofil: Dauer ${fmtDe(dauer)}, Personalisierung ${fmtDe(pers)} %, Gegencheck ${check ? "eingeblendet" : "fehlt"}. Kurze Videos ohne Faktenprüfung begünstigen Vereinfachung statt politischer Urteilsbildung.`;
  },
};

export const diskursDynamikLab: LabDef = {
  title: "Diskurs- & Bot-Labor",
  prompt:
    "Steuere Social-Bot-Anteil, algorithmische Zuspitzung und Wahl-O-Mat-Orientierung im digitalen Diskurs.",
  init: () => ({
    botsAnteil: 15,
    algoZuspitzung: 50,
    wahlOMat: false,
  }),
  controls: () => [
    {
      type: "range",
      key: "botsAnteil",
      label: "Anteil koordinierter Social Bots (%)",
      min: 0,
      max: 50,
      step: 5,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "range",
      key: "algoZuspitzung",
      label: "Empfehlungs-Zuspitzung (%)",
      min: 10,
      max: 90,
      step: 10,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "toggle",
      key: "wahlOMat",
      label: "Transparente Werkzeuge (z. B. Wahl-O-Mat) nutzen",
    },
  ],
  goals: (s) => [
    {
      text: "Beobachte Diskursverzerrung bei starkem Bot-Einfluss (ab 40 %) und hoher Zuspitzung (ab 75 %).",
      met: num(s, "botsAnteil") >= 40 && num(s, "algoZuspitzung") >= 75,
    },
    {
      text: "Erreiche hohe Vertrauensstabilität mit Wahl-O-Mat und minimaler Bot-Aktivität (höchstens 5 %).",
      met: bool(s, "wahlOMat") && num(s, "botsAnteil") <= 5,
    },
    {
      text: "Prüfe, ob transparente Werkzeuge bei weiterhin starken Bots (ab 30 %) und Zuspitzung (ab 70 %) allein ausreichen.",
      met:
        bool(s, "wahlOMat") &&
        num(s, "botsAnteil") >= 30 &&
        num(s, "algoZuspitzung") >= 70,
    },
  ],
  draw: (s) => {
    const bots = num(s, "botsAnteil");
    const algo = num(s, "algoZuspitzung");
    const wom = bool(s, "wahlOMat");
    const verzerrung = Math.min(100, Math.round(bots * 1.15 + algo * 0.45 - (wom ? 10 : 0)));
    const vertrauen = Math.max(10, Math.min(100, Math.round(85 - bots * 0.9 - algo * 0.35 + (wom ? 18 : 0))));
    return svg(
      620,
      196,
      "Auswirkung digitaler Einflussnahme auf Diskurs und Vertrauen",
      `${panel(10, 10, 600, 176)}
       ${label(28, 36, wom ? "Transparente Orientierung (Wahl-O-Mat) aktiv" : "Ohne transparenten Programmabgleich", "lbl small strong", "start")}
       ${barRow(28, 74, 560, vertrauen / 100, vertrauen >= 60 ? P.green : P.amber, "Vertrauen in repräsentative Willensbildung", `${fmtDe(vertrauen)} / 100`)}
       ${barRow(28, 126, 560, verzerrung / 100, verzerrung >= 65 ? P.red : P.teal, "Verzerrungsdruck auf öffentliche Debatte", `${fmtDe(verzerrung)} / 100`)}`,
    );
  },
  readout: (s) => {
    const bots = num(s, "botsAnteil");
    const algo = num(s, "algoZuspitzung");
    const wom = bool(s, "wahlOMat");
    return `Diskurslage: ${fmtDe(bots)} % Social Bots, ${fmtDe(algo)} % algorithmische Zuspitzung, Wahl-O-Mat ${wom ? "genutzt" : "nicht genutzt"}. Hohe Bot-Verstärkung erzeugt künstliche Mehrheitseindrücke.`;
  },
};

export const netzRegulierungLab: LabDef = {
  title: "Netzregulierungs-Waage",
  prompt:
    "Wähle Löschdruck, Prüfinstanz und DSA-Transparenz und vergleiche Schutz vor Hassrede mit dem Risiko von Overblocking.",
  init: () => ({
    loeschFrist: "standard",
    schrankenPruefung: "mittel",
    transparenzDsa: false,
  }),
  controls: () => [
    {
      type: "choice",
      key: "loeschFrist",
      label: "Haftungs- & Löschdruck",
      options: [
        { value: "keine", label: "Keine Plattformpflicht" },
        { value: "standard", label: "Gestufte Frist (strafbar sofort)" },
        { value: "sofort_hart", label: "Harte Strafandrohung bei Zweifel" },
      ],
    },
    {
      type: "choice",
      key: "schrankenPruefung",
      label: "Prüfinstanz bei Streitfällen",
      options: [
        { value: "einfach", label: "Nur KI-Filter / Konzern" },
        { value: "mittel", label: "Gemeldeter Moderator" },
        { value: "gericht", label: "Einspruch & unabhängiges Gericht" },
      ],
    },
    {
      type: "toggle",
      key: "transparenzDsa",
      label: "DSA-Transparenz (Begründung & Werbekennzeichnung)",
    },
  ],
  goals: (s) => [
    {
      text: "Erkenne akutes Overblocking bei hartem Löschdruck ohne unabhängige Prüfung (nur KI-Filter).",
      met:
        str(s, "loeschFrist") === "sofort_hart" &&
        str(s, "schrankenPruefung") === "einfach",
    },
    {
      text: "Prüfe den Schutzverlust bei völliger Untätigkeit ohne DSA-Transparenz.",
      met: str(s, "loeschFrist") === "keine" && !bool(s, "transparenzDsa"),
    },
    {
      text: "Finde die verfassungsfeste Balance: gestufte Frist, unabhängiger Rechtsweg und DSA-Transparenz.",
      met:
        str(s, "loeschFrist") === "standard" &&
        str(s, "schrankenPruefung") === "gericht" &&
        bool(s, "transparenzDsa"),
    },
  ],
  draw: (s) => {
    const frist = str(s, "loeschFrist");
    const pruef = str(s, "schrankenPruefung");
    const dsa = bool(s, "transparenzDsa");
    const schutz =
      (frist === "keine" ? 20 : frist === "standard" ? 72 : 86) + (dsa ? 12 : 0);
    const overblock =
      (frist === "sofort_hart" ? 72 : frist === "standard" ? 28 : 5) +
      (pruef === "einfach" ? 20 : pruef === "gericht" ? -18 : 0);
    const freiheit = Math.max(10, Math.min(100, 100 - overblock));
    return svg(
      620,
      196,
      "Abwägung von Schutz vor Hassrede und Meinungsfreiheit im Netz",
      `${panel(10, 10, 600, 176)}
       ${label(28, 36, `Schutz nach Art. 5 Abs. 2 GG vs. Freiheit nach Art. 5 Abs. 1 GG`, "lbl small strong", "start")}
       ${barRow(28, 74, 560, Math.min(100, schutz) / 100, schutz >= 75 ? P.green : P.amber, "Schutz vor strafbarer Hetze & Manipulation", `${fmtDe(Math.min(100, schutz))} / 100`)}
       ${barRow(28, 126, 560, freiheit / 100, freiheit >= 75 ? P.teal : P.red, "Schutz vor Overblocking (Erhalt zulässiger Kritik)", `${fmtDe(freiheit)} / 100`)}`,
    );
  },
  readout: (s) => {
    const frist = str(s, "loeschFrist");
    const pruef = str(s, "schrankenPruefung");
    const dsa = bool(s, "transparenzDsa");
    return `Regulierungsprofil: Frist „${frist}“, Prüfung „${pruef}“, DSA-Transparenz ${dsa ? "aktiv" : "aus"}. Nur gerichtliche Einspruchswege und Begründungspflichten schützen zugleich vor Hass und vor Overblocking.`;
  },
};
