import { barRow, label, labels, P, panel, svg } from "../figures/draw";
import { bool, fmtDe, type LabDef, num, str } from "./core";

export function pruefeVerfassungsAenderung(
  vorhaben: string,
  btPct: number,
  brPct: number,
): {
  status: "gesperrt" | "angenommen" | "abgelehnt";
  zulaessig: boolean;
  text: string;
} {
  if (vorhaben === "foederalismus" || vorhaben === "wuerde") {
    const grund =
      vorhaben === "wuerde"
        ? "die Menschenwürde und Grundrechtsbindung nach Art. 1 GG"
        : "die Gliederung des Bundes in Länder nach Art. 20 und Art. 79 Abs. 3 GG";
    return {
      status: "gesperrt",
      zulaessig: false,
      text: `Unzulässig nach Art. 79 Abs. 3 GG (Ewigkeitsklausel): Selbst ${fmtDe(btPct)} % im Bundestag und ${fmtDe(brPct)} % im Bundesrat dürfen ${grund} nicht antasten.`,
    };
  }
  const mehrheitOk = btPct >= 67 && brPct >= 67;
  if (mehrheitOk) {
    return {
      status: "angenommen",
      zulaessig: true,
      text: `Verfassungsänderung nach Art. 79 Abs. 2 GG zulässig und beschlossen: Beide Kammern erreichen die Zweidrittelmehrheit (${fmtDe(btPct)} % / ${fmtDe(brPct)} %), und Art. 79 Abs. 3 GG bleibt gewahrt.`,
    };
  }
  return {
    status: "abgelehnt",
    zulaessig: true,
    text: `Grundsätzlich änderbarer Verfassungsbereich, aber Hürde verfehlt: Nach Art. 79 Abs. 2 GG sind mindestens zwei Drittel (66,7 %) in Bundestag und Bundesrat nötig.`,
  };
}

export function berechneBundestagsSitze(params: {
  pctA: number;
  pctD: number;
  klausel: number;
  grundmandateD: boolean;
}): {
  pctA: number;
  pctB: number;
  pctC: number;
  pctD: number;
  pctE: number;
  seatsA: number;
  seatsB: number;
  seatsC: number;
  seatsD: number;
  seatsE: number;
  unberuecksichtigtPct: number;
  dImBundestag: boolean;
} {
  const { pctA, pctD, klausel, grundmandateD } = params;
  const rest = 100 - pctA - pctD;
  const pctB = Math.round(rest * 0.32);
  const pctC = Math.round(rest * 0.35);
  const pctE = 100 - pctA - pctD - pctB - pctC;
  const dImBundestag = pctD >= klausel || grundmandateD;

  // Sitzverteilung nach § 5 BWahlG (Sainte-Laguë/Schepers, Divisorverfahren mit
  // Standardrundung): äquivalent zur sequenziellen Vergabe über ungerade Teiler.
  const parties = [
    { key: "A", pct: pctA, ok: true, seats: 0 },
    { key: "B", pct: pctB, ok: true, seats: 0 },
    { key: "C", pct: pctC, ok: true, seats: 0 },
    { key: "D", pct: pctD, ok: dImBundestag, seats: 0 },
    { key: "E", pct: pctE, ok: true, seats: 0 },
  ];
  const eligible = parties.filter((party) => party.ok && party.pct > 0);
  if (eligible.length > 0) {
    for (let seat = 0; seat < 630; seat++) {
      let best = eligible[0];
      for (let i = 1; i < eligible.length; i++) {
        const candidate = eligible[i];
        const diff =
          candidate.pct * (2 * best.seats + 1) -
          best.pct * (2 * candidate.seats + 1);
        if (diff > 0 || (diff === 0 && candidate.key < best.key)) {
          best = candidate;
        }
      }
      best.seats += 1;
    }
  }
  const map = Object.fromEntries(parties.map((p) => [p.key, p.seats])) as Record<
    string,
    number
  >;
  return {
    pctA,
    pctB,
    pctC,
    pctD,
    pctE,
    seatsA: map.A,
    seatsB: map.B,
    seatsC: map.C,
    seatsD: map.D,
    seatsE: map.E,
    unberuecksichtigtPct: dImBundestag ? 0 : pctD,
    dImBundestag,
  };
}

export const inselspielRegelLab: LabDef = {
  title: "Inselspiel-Regellabor",
  prompt:
    "Erprobe am Inselspiel, wie Entscheidungsregel, Konfliktdruck und Minderheitenschutz das Zusammenleben verändern.",
  init: () => ({
    regel: "staerkeren",
    konfliktdruck: 50,
    minderheitenschutz: false,
  }),
  controls: () => [
    {
      type: "choice",
      key: "regel",
      label: "Entscheidungsregel der Gruppe",
      options: [
        { value: "staerkeren", label: "Recht des Stärkeren" },
        { value: "mehrheit", label: "Mehrheitsprinzip" },
        { value: "einstimmig", label: "Einstimmigkeit" },
      ],
    },
    {
      type: "range",
      key: "konfliktdruck",
      label: "Knappheit & Konfliktdruck",
      min: 20,
      max: 90,
      step: 10,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "toggle",
      key: "minderheitenschutz",
      label: "Grundrechte & Minderheitenschutz verankern",
    },
  ],
  goals: (s) => [
    {
      text: "Beobachte im Recht des Stärkeren die Eskalation bei hohem Konfliktdruck (mind. 70 %).",
      met:
        str(s, "regel") === "staerkeren" && num(s, "konfliktdruck") >= 70,
    },
    {
      text: "Wähle das Mehrheitsprinzip ohne Grundrechte und prüfe die Lage von Minderheiten.",
      met:
        str(s, "regel") === "mehrheit" && !bool(s, "minderheitenschutz"),
    },
    {
      text: "Verbinde Mehrheitsprinzip und Grundrechte für stabile Handlungsfähigkeit mit Schutz für alle.",
      met: str(s, "regel") === "mehrheit" && bool(s, "minderheitenschutz"),
    },
  ],
  draw: (s) => {
    const regel = str(s, "regel");
    const druck = num(s, "konfliktdruck");
    const schutz = bool(s, "minderheitenschutz");

    const frieden =
      regel === "staerkeren"
        ? Math.max(10, 45 - druck * 0.4 + (schutz ? 15 : 0))
        : regel === "mehrheit"
          ? Math.min(96, 72 - druck * 0.25 + (schutz ? 30 : 0))
          : Math.max(25, 76 - druck * 0.35 + (schutz ? 12 : 0));
    const handlung =
      regel === "staerkeren"
        ? 42
        : regel === "mehrheit"
          ? schutz
            ? 84
            : 90
          : Math.max(12, 55 - druck * 0.45);
    const minderheit =
      regel === "staerkeren"
        ? schutz
          ? 38
          : 12
        : regel === "mehrheit"
          ? schutz
            ? 92
            : 28
          : schutz
            ? 95
            : 72;

    return svg(
      620,
      206,
      "Modellauswertung zum Inselspiel",
      `${panel(8, 8, 604, 190, "panel-bg")}
       ${label(24, 34, "Wirkung auf das Zusammenleben der Gruppe", "lbl small strong", "start")}
       ${barRow(24, 62, 572, frieden / 100, P.teal, "Innerer Frieden & Vertrauen", `${fmtDe(frieden)} %`)}
       ${barRow(24, 108, 572, handlung / 100, P.blue, "Entscheidungs- und Handlungsfähigkeit", `${fmtDe(handlung)} %`)}
       ${barRow(24, 154, 572, minderheit / 100, schutz ? P.green : P.amber, "Schutz Schwächerer & Minderheiten", `${fmtDe(minderheit)} %`)}`,
    );
  },
  readout: (s) => {
    const regel = str(s, "regel");
    const druck = num(s, "konfliktdruck");
    const schutz = bool(s, "minderheitenschutz");
    if (regel === "staerkeren") {
      return `Recht des Stärkeren bei ${fmtDe(druck)} % Konfliktdruck: Ohne verbindliche Gewaltenschranke wächst die Unsicherheit massiv – Schwächere bleiben schutzlos.`;
    }
    if (regel === "einstimmig") {
      return `Einstimmigkeit bei ${fmtDe(druck)} % Konfliktdruck: Jeder Einzelne hat ein Veto. Der Schutz vor Überstimmung ist hoch, aber schnelle Entscheidungen blockieren leicht.`;
    }
    return schutz
      ? `Mehrheitsprinzip mit Grundrechten bei ${fmtDe(druck)} % Konfliktdruck: Die Gruppe bleibt handlungsfähig, und unantastbare Grundrechte schützen Minderheiten vor Übergriffen.`
      : `Mehrheitsprinzip ohne Grundrechte bei ${fmtDe(druck)} % Konfliktdruck: Entscheidungen fallen rasch, doch die Mehrheit könnte Einzelne oder Minderheiten benachteiligen.`;
  },
};

export const grundrechteAbwaegungLab: LabDef = {
  title: "Grundrechts-Abwägungs-Labor",
  prompt:
    "Prüfe an vier Konfliktfällen Schutzbereich, Schranken (Art. 5 Abs. 2 GG) und Verhältnismäßigkeit einer staatlichen Maßnahme.",
  init: () => ({
    fall: "rathaus",
    verbot: "verbot",
    schutzbereich: false,
    mildestesMittel: false,
  }),
  controls: () => [
    {
      type: "choice",
      key: "fall",
      label: "Alltagsfall auswählen",
      options: [
        { value: "rathaus", label: "Scharfe Rathauskritik" },
        { value: "chat", label: "Beleidigung im Klassenchat" },
        { value: "demo", label: "Demo nahe Wohngebiet" },
        { value: "satire", label: "Satire-Plakat" },
      ],
    },
    {
      type: "choice",
      key: "verbot",
      label: "Staatliche Maßnahme",
      options: [
        { value: "verbot", label: "Totalverbot verhängen" },
        { value: "auflage", label: "Mildere Auflage / Einzelfallgrenze" },
        { value: "frei", label: "Unverändert zulassen" },
      ],
    },
    {
      type: "toggle",
      key: "schutzbereich",
      label: "Schutzbereich & Schranke (Art. 5 Abs. 2 GG) prüfen",
    },
    {
      type: "toggle",
      key: "mildestesMittel",
      label: "Verhältnismäßigkeit (mildestes wirksames Mittel) prüfen",
    },
  ],
  goals: (s) => [
    {
      text: "Prüfe am Klassenchat-Fall Schutzbereich und Schranken bei persönlicher Beleidigung.",
      met: str(s, "fall") === "chat" && bool(s, "schutzbereich"),
    },
    {
      text: "Wähle bei Demo oder Satire eine mildere Auflage statt Totalverbot und prüfe Verhältnismäßigkeit.",
      met:
        (str(s, "fall") === "demo" || str(s, "fall") === "satire") &&
        str(s, "verbot") === "auflage" &&
        bool(s, "mildestesMittel"),
    },
    {
      text: "Schütze sachliche Rathauskritik durch vollständige Zulassung samt Schutzbereichsprüfung.",
      met:
        str(s, "fall") === "rathaus" &&
        str(s, "verbot") === "frei" &&
        bool(s, "schutzbereich"),
    },
  ],
  draw: (s) => {
    const fall = str(s, "fall");
    const verbot = str(s, "verbot");
    const check1 = bool(s, "schutzbereich");
    const check2 = bool(s, "mildestesMittel");

    const meinungGewicht =
      fall === "chat" ? 20 : fall === "demo" ? 80 : fall === "satire" ? 85 : 95;
    const schutzGewicht =
      fall === "chat" ? 95 : fall === "demo" ? 55 : fall === "satire" ? 45 : 20;
    const balance =
      verbot === "frei"
        ? fall === "rathaus"
          ? 92
          : fall === "chat"
            ? 20
            : 58
        : verbot === "auflage"
          ? fall === "demo" || fall === "satire"
            ? 90
            : fall === "chat"
              ? 84
              : 60
          : fall === "chat"
            ? 78
            : 18;

    return svg(
      620,
      210,
      "Abwägung kollidierender Grundrechte",
      `${panel(8, 8, 604, 194, "panel-bg")}
       ${label(24, 34, `Grundrechts-Prüfung · Prüfschritte: ${(check1 ? 1 : 0) + (check2 ? 1 : 0)} / 2 aktiv`, "lbl small strong", "start")}
       ${barRow(24, 64, 572, meinungGewicht / 100, P.teal, "Gewicht von Meinungs-/Versammlungsfreiheit", `${fmtDe(meinungGewicht)} Pkt.`)}
       ${barRow(24, 112, 572, schutzGewicht / 100, P.amber, "Gewicht von Ehre / Jugendschutz / Ruhe", `${fmtDe(schutzGewicht)} Pkt.`)}
       ${barRow(24, 160, 572, balance / 100, balance >= 80 ? P.green : P.red, "Verfassungsrechtlicher Ausgleich (praktische Konkordanz)", `${fmtDe(balance)} %`)}`,
    );
  },
  readout: (s) => {
    const fall = str(s, "fall");
    const verbot = str(s, "verbot");
    if (fall === "rathaus") {
      return verbot === "frei"
        ? "Scharfe Kritik an einer Stadtverwaltung fällt in den Kern von Art. 5 Abs. 1 GG – zulassen wahrt die demokratische Kontrolle."
        : "Ein Verbot oder eine Einschränkung sachlicher Behördenkritik wäre unverhältnismäßig und greift zu tief in die Meinungsfreiheit ein.";
    }
    if (fall === "chat") {
      return verbot === "frei"
        ? "Gezielte Beleidigung und Herabwürdigung verletzen Menschenwürde und persönliche Ehre (Art. 5 Abs. 2 GG) – schrankenloses Gewährenlassen verletzt die Betroffenen."
        : "Schutz der persönlichen Ehre begrenzt hier die Äußerung nach Art. 5 Abs. 2 GG; Löschung und gezielte Sanktion sind verfassungsrechtlich zulässig.";
    }
    return verbot === "auflage"
      ? "Klare Auflagen (z. B. Zeit- oder Lärmgrenzen bzw. Schutz vor konkreten Übergriffen) sind das mildere, verhältnismäßige Mittel zur praktischen Konkordanz."
      : verbot === "verbot"
        ? "Ein pauschales Totalverbot verfehlt meist die Erforderlichkeit, weil mildere Auflagen Grundrechte besser ausgleichen."
        : "Ohne jede Ausgleichsregel bleiben berechtigte Schutzinteressen von Anwohnern oder Betroffenen unberücksichtigt.";
  },
};

export const verfassungsPruefstandLab: LabDef = {
  title: "Art.-79-GG-Prüfstand",
  prompt:
    "Teste an vier Verfassungsänderungen das Zusammenspiel aus Zweidrittelmehrheiten (Art. 79 Abs. 2 GG) und Ewigkeitsklausel (Art. 79 Abs. 3 GG).",
  init: () => ({ vorhaben: "wahlalter", btPct: 55, brPct: 55 }),
  controls: () => [
    {
      type: "choice",
      key: "vorhaben",
      label: "Geplante Grundgesetzänderung",
      options: [
        { value: "wahlalter", label: "Wahlalter 16 (Art. 38 GG)" },
        { value: "digitalpakt", label: "Digital-Kooperation (Art. 104c GG)" },
        { value: "foederalismus", label: "Bundesländer abschaffen" },
        { value: "wuerde", label: "Art. 1 GG einschränken" },
      ],
    },
    {
      type: "range",
      key: "btPct",
      label: "Zustimmung im Bundestag",
      min: 50,
      max: 100,
      step: 5,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "range",
      key: "brPct",
      label: "Zustimmung im Bundesrat",
      min: 50,
      max: 100,
      step: 5,
      format: (v) => `${fmtDe(v)} %`,
    },
  ],
  goals: (s) => [
    {
      text: "Bringe eine änderbare Reform (Wahlalter oder Digital-Kooperation) über die 2/3-Hürde in beiden Häusern.",
      met:
        (str(s, "vorhaben") === "wahlalter" ||
          str(s, "vorhaben") === "digitalpakt") &&
        num(s, "btPct") >= 67 &&
        num(s, "brPct") >= 67,
    },
    {
      text: "Prüfe bei 100 % Zustimmung in beiden Kammern die Sperrwirkung gegen die Abschaffung der Bundesländer.",
      met:
        str(s, "vorhaben") === "foederalismus" &&
        num(s, "btPct") === 100 &&
        num(s, "brPct") === 100,
    },
    {
      text: "Teste für Art. 1 GG mit breiter Mehrheit (mind. 70 %), dass die Ewigkeitsklausel jede Aushöhlung sperrt.",
      met:
        str(s, "vorhaben") === "wuerde" &&
        num(s, "btPct") >= 70 &&
        num(s, "brPct") >= 70,
    },
  ],
  draw: (s) => {
    const bt = num(s, "btPct");
    const br = num(s, "brPct");
    const res = pruefeVerfassungsAenderung(str(s, "vorhaben"), bt, br);
    const markerX = 24 + 572 * (66.7 / 100);
    const badgeFill =
      res.status === "angenommen"
        ? P.green
        : res.status === "gesperrt"
          ? P.red
          : P.amber;
    const badgeText =
      res.status === "angenommen"
        ? "Zulässig & beschlossen (Art. 79 Abs. 2 GG)"
        : res.status === "gesperrt"
          ? "Gesperrt durch Ewigkeitsklausel (Art. 79 Abs. 3 GG)"
          : "2/3-Mehrheit (66,7 %) noch nicht in beiden Häusern erreicht";

    return svg(
      620,
      206,
      "Prüfung einer Grundgesetzänderung nach Art. 79 GG",
      `${panel(8, 8, 604, 190, "panel-bg")}
       ${label(24, 34, "Mehrheits- und Verfassungskern-Prüfung", "lbl small strong", "start")}
       ${barRow(24, 62, 572, bt / 100, bt >= 67 ? P.teal : P.amber, "Bundestag (Schwelle: zwei Drittel = 66,7 %)", `${fmtDe(bt)} %`)}
       ${barRow(24, 108, 572, br / 100, br >= 67 ? P.blue : P.amber, "Bundesrat (Schwelle: zwei Drittel = 66,7 %)", `${fmtDe(br)} %`)}
       <line x1="${markerX.toFixed(1)}" y1="48" x2="${markerX.toFixed(1)}" y2="128" stroke="var(--f-ink)" stroke-width="1.8" stroke-dasharray="4 3"/>
       <rect x="24" y="144" width="572" height="36" rx="8" fill="${badgeFill}"/>
       ${label(310, 167, badgeText, "lbl tiny on-dark strong")}`,
    );
  },
  readout: (s) =>
    pruefeVerfassungsAenderung(
      str(s, "vorhaben"),
      num(s, "btPct"),
      num(s, "brPct"),
    ).text,
};

export const filterblasenFeedLab: LabDef = {
  title: "Filterblasen- & Urteils-Labor",
  prompt:
    "Verändere Feed-Einseitigkeit, Quellenanzahl und Gegenperspektive und miss die Folgen für dein politisches Urteil.",
  init: () => ({ einseitigkeit: 80, quellen: 1, gegenblick: false }),
  controls: () => [
    {
      type: "range",
      key: "einseitigkeit",
      label: "Algorithmische Klick-Einseitigkeit",
      min: 10,
      max: 100,
      step: 10,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "range",
      key: "quellen",
      label: "Genutzte unabhängige Quellen",
      min: 1,
      max: 5,
      step: 1,
      format: (v) => `${fmtDe(v)} Quellen`,
    },
    {
      type: "toggle",
      key: "gegenblick",
      label: "Seriöse Gegenperspektive & Primärquelle prüfen",
    },
  ],
  goals: (s) => [
    {
      text: "Senke die Klick-Einseitigkeit im Feed auf höchstens 30 %.",
      met: num(s, "einseitigkeit") <= 30,
    },
    {
      text: "Vergleiche mindestens 4 unabhängige Quellen für deine Meinungsbildung.",
      met: num(s, "quellen") >= 4,
    },
    {
      text: "Kombiniere mindestens 3 Quellen, höchstens 50 % Einseitigkeit und aktive Gegenprüfung.",
      met:
        bool(s, "gegenblick") &&
        num(s, "quellen") >= 3 &&
        num(s, "einseitigkeit") <= 50,
    },
  ],
  draw: (s) => {
    const eins = num(s, "einseitigkeit");
    const q = num(s, "quellen");
    const g = bool(s, "gegenblick");
    const vielfalt = Math.min(100, q * 14 + (g ? 24 : 0) + (100 - eins) * 0.25);
    const risiko = Math.max(5, eins * 0.72 - q * 7 - (g ? 16 : 0));
    const qualitaet = Math.min(100, Math.round(vielfalt * 0.65 + (100 - risiko) * 0.35));

    return svg(
      620,
      206,
      "Perspektivenspektrum und Filterblasen-Risiko",
      `${panel(8, 8, 604, 190, "panel-bg")}
       ${label(24, 34, "Wirkung auf deine politische Urteilsbildung", "lbl small strong", "start")}
       ${barRow(24, 62, 572, vielfalt / 100, P.teal, "Perspektivenvielfalt im Überblick", `${fmtDe(vielfalt)} %`)}
       ${barRow(24, 108, 572, risiko / 100, risiko > 50 ? P.red : P.amber, "Filterblasen- & Polarisationsrisiko", `${fmtDe(risiko)} %`)}
       ${barRow(24, 154, 572, qualitaet / 100, P.green, "Belastbarkeit von Sach- und Werturteil", `${fmtDe(qualitaet)} %`)}`,
    );
  },
  readout: (s) => {
    const eins = num(s, "einseitigkeit");
    const q = num(s, "quellen");
    const g = bool(s, "gegenblick");
    return `${fmtDe(q)} Quelle(n) bei ${fmtDe(eins)} % Feed-Einseitigkeit${g ? " mit Gegenperspektive & Primärquelle" : " ohne Gegenprüfung"}: ${
      g && q >= 3 && eins <= 50
        ? "Gute Urteilsbasis – Sachfakten und konkurrierende Werte sind sauber gegeneinander abgewogen."
        : "Erhöhte Verzerrungsgefahr – Gegenargumente und Primärbelege fehlen noch zu stark."
    }`;
  },
};

export const lobbyEinflussLab: LabDef = {
  title: "Interessen- & Gemeinwohl-Labor",
  prompt:
    "Vergleiche Strategien von Verbänden und NGOs und prüfe, wie Transparenzregeln einseitigen Druck begrenzen.",
  init: () => ({
    gruppe: "industrie",
    strategie: "hintergrund",
    transparenz: false,
  }),
  controls: () => [
    {
      type: "choice",
      key: "gruppe",
      label: "Interessengruppe / Akteur",
      options: [
        { value: "industrie", label: "Industrieverband" },
        { value: "gewerkschaft", label: "Gewerkschaft" },
        { value: "umwelt", label: "Umwelt-NGO" },
        { value: "verbrauch", label: "Verbraucherverband" },
      ],
    },
    {
      type: "choice",
      key: "strategie",
      label: "Einflussstrategie",
      options: [
        { value: "hintergrund", label: "Stilles Einzelgespräch" },
        { value: "anhoerung", label: "Öffentliche Fachanhörung" },
        { value: "kampagne", label: "Medien- & Bürgerkampagne" },
      ],
    },
    {
      type: "toggle",
      key: "transparenz",
      label: "Lobbyregister & Gegenanhörung aktivieren",
    },
  ],
  goals: (s) => [
    {
      text: "Prüfe das Engagement einer Umwelt- oder Verbraucher-NGO mit transparenter Gegenanhörung.",
      met:
        (str(s, "gruppe") === "umwelt" || str(s, "gruppe") === "verbrauch") &&
        bool(s, "transparenz"),
    },
    {
      text: "Wähle die öffentliche Fachanhörung im Parlament als offenen Informationsweg.",
      met: str(s, "strategie") === "anhoerung",
    },
    {
      text: "Kombiniere Lobbyregister & Gegenanhörung mit öffentlichem oder kampagnengestütztem Verfahren.",
      met:
        bool(s, "transparenz") && str(s, "strategie") !== "hintergrund",
    },
  ],
  draw: (s) => {
    const strat = str(s, "strategie");
    const transp = bool(s, "transparenz");
    const fach = strat === "anhoerung" ? 90 : strat === "kampagne" ? 58 : 74;
    const nachvollzug = (strat === "hintergrund" ? 20 : strat === "anhoerung" ? 72 : 68) + (transp ? 26 : 0);
    const balance = Math.min(100, (transp ? 55 : 22) + (strat === "anhoerung" ? 38 : 22));

    return svg(
      620,
      206,
      "Einfluss von Interessengruppen und Gemeinwohl-Balance",
      `${panel(8, 8, 604, 190, "panel-bg")}
       ${label(24, 34, "Demokratische Einordnung des Verbandseinflusses", "lbl small strong", "start")}
       ${barRow(24, 62, 572, fach / 100, P.blue, "Eingebrachtes Praxis- und Fachwissen", `${fmtDe(fach)} %`)}
       ${barRow(24, 108, 572, Math.min(100, nachvollzug) / 100, P.teal, "Öffentliche Transparenz & Nachvollziehbarkeit", `${fmtDe(Math.min(100, nachvollzug))} %`)}
       ${barRow(24, 154, 572, balance / 100, transp ? P.green : P.amber, "Absicherung des Gemeinwohls gegen Einseitigkeit", `${fmtDe(balance)} %`)}`,
    );
  },
  readout: (s) => {
    const gruppe = str(s, "gruppe");
    const strat = str(s, "strategie");
    const transp = bool(s, "transparenz");
    const labelMap: Record<string, string> = {
      industrie: "Industrieverband",
      gewerkschaft: "Gewerkschaft",
      umwelt: "Umwelt-NGO",
      verbrauch: "Verbraucherverband",
    };
    return `${labelMap[gruppe]} über ${strat === "anhoerung" ? "öffentliche Fachanhörung" : strat === "kampagne" ? "öffentliche Kampagne" : "stilles Hintergrundgespräch"}${transp ? " mit Lobbyregister & Gegenanhörung" : " ohne Registerabgleich"}: ${
      transp
        ? "Auftraggeber und Gegenpositionen sind offen sichtbar – das Parlament kann fundiert zwischen Teilinteressen abwägen."
        : "Partikularinteressen wirken wenig transparent; Gegeninteressen drohen unterzugehen."
    }`;
  },
};

export const bundestagswahlLab: LabDef = {
  title: "Bundestagswahl-Simulator (630 Sitze)",
  prompt:
    "Beobachte, wie Zweitstimmen, Sperrklausel und Grundmandatsklausel (3 Direktmandate) die Sitzverteilung auf 630 feste Sitze prägen.",
  init: () => ({
    pctA: 22,
    pctD: 4,
    klausel: "5",
    grundmandateD: false,
  }),
  controls: () => [
    {
      type: "range",
      key: "pctA",
      label: "Zweitstimmenanteil Partei A",
      min: 20,
      max: 42,
      step: 2,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "range",
      key: "pctD",
      label: "Zweitstimmenanteil Kleinpartei D",
      min: 2,
      max: 8,
      step: 1,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "choice",
      key: "klausel",
      label: "Sperrklausel (Hürde)",
      options: [
        { value: "0", label: "0 % (keine)" },
        { value: "3", label: "3 % Hürde" },
        { value: "5", label: "5 % Hürde" },
      ],
    },
    {
      type: "toggle",
      key: "grundmandateD",
      label: "Partei D gewinnt 3 Wahlkreise (Grundmandatsklausel)",
    },
  ],
  goals: (s) => {
    const res = berechneBundestagsSitze({
      pctA: num(s, "pctA"),
      pctD: num(s, "pctD"),
      klausel: Number(str(s, "klausel")),
      grundmandateD: bool(s, "grundmandateD"),
    });
    return [
      {
        text: "Teste für Kleinpartei D unter 5 % eine niedrigere Sperrklausel (3 % oder 0 %, ohne Grundmandate).",
        met:
          num(s, "pctD") < 5 &&
          Number(str(s, "klausel")) < 5 &&
          !bool(s, "grundmandateD"),
      },
      {
        text: "Löse bei 5-%-Hürde und unter 5 % Zweitstimmen den Einzug von Partei D über 3 Wahlkreise aus.",
        met:
          Number(str(s, "klausel")) === 5 &&
          num(s, "pctD") < 5 &&
          bool(s, "grundmandateD"),
      },
      {
        text: "Erreiche eine Zweierkoalition A + B mit mindestens 316 von 630 Sitzen.",
        met: res.seatsA + res.seatsB >= 316,
      },
    ];
  },
  draw: (s) => {
    const res = berechneBundestagsSitze({
      pctA: num(s, "pctA"),
      pctD: num(s, "pctD"),
      klausel: Number(str(s, "klausel")),
      grundmandateD: bool(s, "grundmandateD"),
    });
    const rows = [
      { name: `Partei A (${fmtDe(res.pctA)} %)`, seats: res.seatsA, col: P.teal },
      { name: `Partei B (${fmtDe(res.pctB)} %)`, seats: res.seatsB, col: P.blue },
      { name: `Partei C (${fmtDe(res.pctC)} %)`, seats: res.seatsC, col: P.green },
      {
        name: `Partei D (${fmtDe(res.pctD)} %${res.dImBundestag ? "" : " · raus"})`,
        seats: res.seatsD,
        col: res.dImBundestag ? P.amber : P.red,
      },
      { name: `Partei E (${fmtDe(res.pctE)} %)`, seats: res.seatsE, col: P.plum },
    ];
    const barX = 212;
    const barW = 290;
    const halfX = barX + (316 / 320) * barW;
    return svg(
      620,
      254,
      "Sitzverteilung im Bundestag mit 630 festen Sitzen",
      `${panel(8, 8, 604, 238, "panel-bg")}
       ${label(24, 30, `630 Sitze gesamt · A + B: ${fmtDe(res.seatsA + res.seatsB)} Sitze (Mehrheit ab 316)`, "lbl small strong", "start")}
       ${label(halfX, 48, "316", "lbl tiny muted")}
       ${rows
         .map((r, i) => {
           const y = 58 + i * 30;
           const w = Math.max(0, (r.seats / 320) * barW);
           return `${label(24, y + 14, r.name, "lbl tiny strong", "start")}
             <rect x="${barX}" y="${y + 2}" width="${barW}" height="15" rx="6" fill="var(--line)" opacity="0.45"/>
             <rect x="${barX}" y="${y + 2}" width="${w > 0 ? Math.max(5, w).toFixed(1) : 0}" height="15" rx="6" fill="${r.col}"/>
             ${label(592, y + 14, `${fmtDe(r.seats)} Sitze`, "lbl tiny strong", "end")}`;
         })
         .join("")}
       <line x1="${halfX.toFixed(1)}" y1="53" x2="${halfX.toFixed(1)}" y2="206" stroke="var(--f-ink)" stroke-width="1.5" stroke-dasharray="4 3"/>
       ${labels(24, 228, `Unberücksichtigte Zweitstimmen: ${fmtDe(res.unberuecksichtigtPct)} % · Koalition A + B: ${res.seatsA + res.seatsB >= 316 ? "eigene Mehrheit" : "ohne Mehrheit (Dreierbündnis nötig)"}`, "lbl tiny strong", "start", 14)}`,
    );
  },
  readout: (s) => {
    const res = berechneBundestagsSitze({
      pctA: num(s, "pctA"),
      pctD: num(s, "pctD"),
      klausel: Number(str(s, "klausel")),
      grundmandateD: bool(s, "grundmandateD"),
    });
    return `A ${fmtDe(res.seatsA)} · B ${fmtDe(res.seatsB)} · C ${fmtDe(res.seatsC)} · D ${fmtDe(res.seatsD)} · E ${fmtDe(res.seatsE)} = 630 Sitze. ${
      res.dImBundestag
        ? "Partei D zieht ein; alle 100 % der Zweitstimmen sind im Parlament abgebildet."
        : `Partei D scheitert an der Hürde; ${fmtDe(res.unberuecksichtigtPct)} % der Zweitstimmen bleiben unberücksichtigt und stärken rechnerisch die übrigen Parteien.`
    }`;
  },
};
