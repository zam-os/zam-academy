import { barRow, label, labels, P, panel, svg } from "../figures/draw";
import { bool, fmtDe, type LabDef, num, str } from "./core";

export function pruefeGesetzgebung(params: {
  initiator: string;
  typ: string;
  brVotum: string;
  vermittlung: boolean;
}): {
  status: "tritt_in_kraft" | "ueberstimmbar" | "kompromiss_offen" | "gescheitert";
  text: string;
  fortschrittPct: number;
} {
  const { initiator, typ, brVotum, vermittlung } = params;
  const initName =
    initiator === "regierung"
      ? "Bundesregierung"
      : initiator === "bundestag"
        ? "Mitte des Bundestages"
        : "Bundesrat";
  if (brVotum === "zustimmung") {
    return {
      status: "tritt_in_kraft",
      fortschrittPct: 100,
      text: `Initiative durch ${initName}: Nach drei Lesungen im Bundestag stimmt auch der Bundesrat zu – der Bundespräsident fertigt das Gesetz aus.`,
    };
  }
  if (typ === "einspruch") {
    return {
      status: "ueberstimmbar",
      fortschrittPct: vermittlung ? 78 : 70,
      text: `Einspruchsgesetz (Initiative: ${initName}): ${
        vermittlung
          ? "Nach Anrufung des Vermittlungsausschusses legt der Bundesrat Einspruch ein, "
          : "Der Bundesrat legt Einspruch ein, "
      }doch der Bundestag kann diesen nach Art. 77 Abs. 4 GG überstimmen.`,
    };
  }
  if (vermittlung) {
    return {
      status: "kompromiss_offen",
      fortschrittPct: 54,
      text: `Zustimmungsgesetz im Vermittlungsausschuss (Initiative: ${initName}): Ohne geänderten Kompromiss und ausdrückliche Zustimmung des Bundesrates tritt das Gesetz nicht in Kraft.`,
    };
  }
  return {
    status: "gescheitert",
    fortschrittPct: 22,
    text: `Zustimmungsgesetz gescheitert (Initiative: ${initName}): Die fehlende Zustimmung des Bundesrates blockiert das Gesetz endgültig.`,
  };
}

export const politikzyklusLab: LabDef = {
  title: "Politikzyklus-Steuerlabor",
  prompt:
    "Steuere Phase, politischen Akteur und Kompromissbereitschaft durch den Politikzyklus und beobachte den Einfluss auf Mehrheit und Ergebnis.",
  init: () => ({ phase: "problem", akteur: "regierung", kompromiss: false }),
  controls: () => [
    {
      type: "choice",
      key: "phase",
      label: "Phase im Politikzyklus",
      options: [
        { value: "problem", label: "1. Problem" },
        { value: "auseinandersetzung", label: "2. Auseinandersetzung" },
        { value: "entscheidung", label: "3. Entscheidung" },
        { value: "umsetzung", label: "4. Umsetzung" },
        { value: "bewertung", label: "5. Bewertung" },
      ],
    },
    {
      type: "choice",
      key: "akteur",
      label: "Fokussierter Akteur",
      options: [
        { value: "regierung", label: "Bundesregierung" },
        { value: "opposition", label: "Opposition" },
        { value: "medien", label: "Medien" },
        { value: "verbaende", label: "Verbände" },
      ],
    },
    {
      type: "toggle",
      key: "kompromiss",
      label: "Kompromiss- & Mehrheitsbereitschaft aktivieren",
    },
  ],
  goals: (s) => [
    {
      text: "Prüfe in der Phase Auseinandersetzung den Einfluss von Opposition oder Medien.",
      met:
        str(s, "phase") === "auseinandersetzung" &&
        (str(s, "akteur") === "opposition" || str(s, "akteur") === "medien"),
    },
    {
      text: "Erkunde die Phase Bewertung (Evaluation), um neue Rückkopplungen sichtbar zu machen.",
      met: str(s, "phase") === "bewertung",
    },
    {
      text: "Organisiere in der Entscheidungsphase eine tragfähige Mehrheit durch Kompromissbereitschaft.",
      met: str(s, "phase") === "entscheidung" && bool(s, "kompromiss"),
    },
  ],
  draw: (s) => {
    const phase = str(s, "phase");
    const akteur = str(s, "akteur");
    const komp = bool(s, "kompromiss");

    const phaseIdx: Record<string, number> = {
      problem: 1,
      auseinandersetzung: 2,
      entscheidung: 3,
      umsetzung: 4,
      bewertung: 5,
    };
    const einfluss =
      akteur === "regierung"
        ? phase === "entscheidung" || phase === "umsetzung"
          ? 90
          : 72
        : akteur === "opposition"
          ? phase === "auseinandersetzung" || phase === "bewertung"
            ? 84
            : 45
          : akteur === "medien"
            ? phase === "problem" || phase === "auseinandersetzung" || phase === "bewertung"
              ? 88
              : 48
            : phase === "auseinandersetzung" || phase === "problem"
              ? 82
              : 50;
    const mehrheit =
      phase === "entscheidung" ? (komp ? 92 : 44) : komp ? 78 : 54;
    const akzeptanz = Math.min(96, (komp ? 76 : 46) + (phase === "bewertung" ? 12 : 8));

    return svg(
      620,
      206,
      "Akteurseinfluss und Mehrheitsbildung im Politikzyklus",
      `${panel(8, 8, 604, 190, "panel-bg")}
       ${label(24, 34, `Phase ${fmtDe(phaseIdx[phase])} von 5 · Wechselwirkung zwischen Akteur und Mehrheit`, "lbl small strong", "start")}
       ${barRow(24, 62, 572, einfluss / 100, P.blue, "Einfluss des gewählten Akteurs in dieser Phase", `${fmtDe(einfluss)} %`)}
       ${barRow(24, 108, 572, mehrheit / 100, komp ? P.teal : P.amber, "Chance auf stabile parlamentarische Mehrheit", `${fmtDe(mehrheit)} %`)}
       ${barRow(24, 154, 572, akzeptanz / 100, P.green, "Tragfähigkeit & gesellschaftliche Akzeptanz", `${fmtDe(akzeptanz)} %`)}`,
    );
  },
  readout: (s) => {
    const phase = str(s, "phase");
    const akteur = str(s, "akteur");
    const komp = bool(s, "kompromiss");
    const phaseNames: Record<string, string> = {
      problem: "1. Problem",
      auseinandersetzung: "2. Auseinandersetzung",
      entscheidung: "3. Entscheidung",
      umsetzung: "4. Umsetzung",
      bewertung: "5. Bewertung",
    };
    const akteurNames: Record<string, string> = {
      regierung: "Bundesregierung",
      opposition: "Opposition",
      medien: "Medien",
      verbaende: "Verbände",
    };
    return `Phase „${phaseNames[phase]}“, Akteur „${akteurNames[akteur]}“${komp ? " mit Kompromissbereitschaft" : " ohne Kompromissbereitschaft"}: ${
      phase === "bewertung"
        ? "Die Bewertung deckt Wirkungen und Lücken im Alltag auf – daraus entsteht häufig der Anstoß für den nächsten Politikzyklus."
        : komp
          ? "Gegenseitiges Entgegenkommen verbindet Interessen zu tragfähigen Mehrheiten."
          : "Strikte Maximalforderungen erhöhen das Risiko von Blockaden vor der Abstimmung."
    }`;
  },
};

export const kanzlerSpielraumLab: LabDef = {
  title: "Kanzler-Spielraum-Labor",
  prompt:
    "Untersuche, wie Koalitionsform, Bundesrat, Fraktionsgeschlossenheit und Medien den realen Handlungsspielraum des Bundeskanzlers beeinflussen.",
  init: () => ({
    koalition: "zweier",
    bundesrat: "eigen",
    geschlossenheit: 80,
    mediendruck: false,
  }),
  controls: () => [
    {
      type: "choice",
      key: "koalition",
      label: "Regierungsbündnis im Bundestag",
      options: [
        { value: "zweier", label: "Zweierkoalition" },
        { value: "dreier", label: "Dreierkoalition" },
      ],
    },
    {
      type: "choice",
      key: "bundesrat",
      label: "Mehrheitsverhältnis im Bundesrat",
      options: [
        { value: "eigen", label: "Günstige Ländermehrheit" },
        { value: "gegen", label: "Gegenläufige Ländermehrheit" },
      ],
    },
    {
      type: "range",
      key: "geschlossenheit",
      label: "Geschlossenheit der Regierungsfraktionen",
      min: 40,
      max: 100,
      step: 10,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "toggle",
      key: "mediendruck",
      label: "Starken öffentlichen & medialen Gegenwind simulieren",
    },
  ],
  goals: (s) => [
    {
      text: "Prüfe den engen Spielraum in einer Dreierkoalition mit gegenläufiger Bundesratsmehrheit.",
      met:
        str(s, "koalition") === "dreier" && str(s, "bundesrat") === "gegen",
    },
    {
      text: "Simuliere sinkende Fraktionsgeschlossenheit (höchstens 50 %) unter starkem Mediendruck.",
      met: num(s, "geschlossenheit") <= 50 && bool(s, "mediendruck"),
    },
    {
      text: "Vergleiche das Maximum: Zweierkoalition, günstige Ländermehrheit und 100 % Geschlossenheit.",
      met:
        str(s, "koalition") === "zweier" &&
        str(s, "bundesrat") === "eigen" &&
        num(s, "geschlossenheit") === 100,
    },
  ],
  draw: (s) => {
    const dreier = str(s, "koalition") === "dreier";
    const gegen = str(s, "bundesrat") === "gegen";
    const geschl = num(s, "geschlossenheit");
    const druck = bool(s, "mediendruck");

    const spielraum = Math.max(
      12,
      Math.min(
        96,
        Math.round(geschl * 0.65 + (dreier ? -16 : 14) + (gegen ? -18 : 14) + (druck ? -10 : 4)),
      ),
    );
    const abstimmung = Math.min(98, (dreier ? 62 : 34) + (gegen ? 24 : 4));
    const kompromissBedarf = Math.min(98, 100 - spielraum + (gegen ? 12 : 0));

    return svg(
      620,
      206,
      "Handlungsspielraum und Abhängigkeiten des Bundeskanzlers",
      `${panel(8, 8, 604, 190, "panel-bg")}
       ${label(24, 34, "Richtlinienkompetenz (Art. 65 GG) unter realen Bedingungen", "lbl small strong", "start")}
       ${barRow(24, 62, 572, spielraum / 100, spielraum >= 65 ? P.teal : P.amber, "Tatsächlicher Gestaltungsspielraum", `${fmtDe(spielraum)} %`)}
       ${barRow(24, 108, 572, abstimmung / 100, P.blue, "Koalitions- und Länder-Abstimmungsaufwand", `${fmtDe(abstimmung)} %`)}
       ${barRow(24, 154, 572, kompromissBedarf / 100, kompromissBedarf >= 60 ? P.red : P.green, "Zwang zu Kompromissen & Korrekturen", `${fmtDe(kompromissBedarf)} %`)}`,
    );
  },
  readout: (s) => {
    const dreier = str(s, "koalition") === "dreier";
    const gegen = str(s, "bundesrat") === "gegen";
    const geschl = num(s, "geschlossenheit");
    const druck = bool(s, "mediendruck");
    return `${dreier ? "Dreierkoalition" : "Zweierkoalition"}, ${gegen ? "gegenläufiger Bundesrat" : "günstige Bundesratsmehrheit"}, ${fmtDe(geschl)} % Geschlossenheit${druck ? ", hoher Mediendruck" : ""}: ${
      dreier && gegen
        ? "Stark eingeschränkter Spielraum – trotz Art. 65 GG entscheidet vor allem Verhandlungsgeschick mit Partnern und Ländern."
        : "Je geschlossener Koalition und Fraktionen stehen, desto wirksamer greift die Richtlinienkompetenz."
    }`;
  },
};

export const gesetzgebungLab: LabDef = {
  title: "Gesetzgebungs- & Vermittlungs-Labor",
  prompt:
    "Teste an Gesetzesinitiative, Gesetzestyp und Bundesratsvotum, wann der Bundestag überstimmen kann und wann ein Gesetz scheitert.",
  init: () => ({
    initiator: "regierung",
    typ: "einspruch",
    brVotum: "zustimmung",
    vermittlung: false,
  }),
  controls: () => [
    {
      type: "choice",
      key: "initiator",
      label: "Gesetzesinitiative (Art. 76 GG)",
      options: [
        { value: "regierung", label: "Bundesregierung" },
        { value: "bundestag", label: "Mitte des Bundestages" },
        { value: "bundesrat", label: "Bundesrat" },
      ],
    },
    {
      type: "choice",
      key: "typ",
      label: "Verfassungsrechtlicher Gesetzestyp",
      options: [
        { value: "einspruch", label: "Einspruchsgesetz" },
        { value: "zustimmung", label: "Zustimmungsgesetz" },
      ],
    },
    {
      type: "choice",
      key: "brVotum",
      label: "Votum des Bundesrates (Art. 77 GG)",
      options: [
        { value: "zustimmung", label: "Stimmt zu" },
        { value: "einspruch", label: "Legt Einspruch ein" },
        { value: "ablehnung", label: "Lehnt ab" },
      ],
    },
    {
      type: "toggle",
      key: "vermittlung",
      label: "Vermittlungsausschuss (Art. 77 Abs. 2 GG) anrufen",
    },
  ],
  goals: (s) => [
    {
      text: "Löse bei einem Zustimmungsgesetz durch Ablehnung des Bundesrates (ohne Vermittlung) das Scheitern aus.",
      met:
        str(s, "typ") === "zustimmung" &&
        str(s, "brVotum") === "ablehnung" &&
        !bool(s, "vermittlung"),
    },
    {
      text: "Beobachte am Einspruchsgesetz das Zurückweisungsrecht des Bundestages.",
      met: str(s, "typ") === "einspruch" && str(s, "brVotum") === "einspruch",
    },
    {
      text: "Starte eine Initiative aus Bundestag oder Bundesrat samt Vermittlungsausschuss.",
      met:
        str(s, "initiator") !== "regierung" && bool(s, "vermittlung"),
    },
  ],
  draw: (s) => {
    const res = pruefeGesetzgebung({
      initiator: str(s, "initiator"),
      typ: str(s, "typ"),
      brVotum: str(s, "brVotum"),
      vermittlung: bool(s, "vermittlung"),
    });
    const col =
      res.status === "tritt_in_kraft"
        ? P.green
        : res.status === "gescheitert"
          ? P.red
          : P.amber;
    const statusLabel =
      res.status === "tritt_in_kraft"
        ? "Beschlossen → Ausfertigung durch Bundespräsident"
        : res.status === "ueberstimmbar"
          ? "Einspruch des Bundesrates vom Bundestag überstimmbar"
          : res.status === "kompromiss_offen"
            ? "Vermittlungsausschuss berät Kompromiss für neue Abstimmung"
            : "Gescheitert (Zustimmung des Bundesrates fehlt)";

    return svg(
      620,
      198,
      "Ablauf des Gesetzgebungsverfahrens auf Bundesebene",
      `${panel(8, 8, 604, 182, "panel-bg")}
       ${label(24, 34, "Stationen: 1. Initiative → 2. Bundestag (3 Lesungen) → 3. Bundesrat → 4. Ausfertigung", "lbl tiny strong", "start")}
       ${barRow(24, 72, 572, res.fortschrittPct / 100, col, "Verfahrensstand bis zum Bundesgesetzblatt", `${fmtDe(res.fortschrittPct)} %`)}
       <rect x="24" y="114" width="572" height="54" rx="10" fill="${col}"/>
       ${labels(310, 146, statusLabel, "lbl tiny on-dark strong", "middle", 15)}`,
    );
  },
  readout: (s) =>
    pruefeGesetzgebung({
      initiator: str(s, "initiator"),
      typ: str(s, "typ"),
      brVotum: str(s, "brVotum"),
      vermittlung: bool(s, "vermittlung"),
    }).text,
};

export const organisationenKompassLab: LabDef = {
  title: "Internationale Organisationen-Kompass",
  prompt:
    "Ordne Aufgabenfeld und internationale Organisation einander zu und prüfe rechtliche Bindung und Grundgesetz-Bezug.",
  init: () => ({ feld: "frieden", org: "eu" }),
  controls: () => [
    {
      type: "choice",
      key: "feld",
      label: "Internationales Handlungsfeld",
      options: [
        { value: "frieden", label: "Weltfrieden & Klimaziele" },
        { value: "binnenmarkt", label: "Binnenmarkt & Roaming" },
        { value: "verteidigung", label: "Bündnisverteidigung" },
        { value: "menschenrechte", label: "EGMR & Menschenrechte" },
      ],
    },
    {
      type: "choice",
      key: "org",
      label: "Ausgewählte Organisation",
      options: [
        { value: "un", label: "UN" },
        { value: "eu", label: "EU" },
        { value: "nato", label: "NATO" },
        { value: "europarat", label: "Europarat" },
        { value: "osze", label: "OSZE" },
      ],
    },
  ],
  goals: (s) => [
    {
      text: "Ordne Binnenmarkt & unmittelbares Recht der passenden Organisation (EU) zu.",
      met: str(s, "feld") === "binnenmarkt" && str(s, "org") === "eu",
    },
    {
      text: "Finde die eigenständige Organisation hinter dem Menschenrechtsgerichtshof EGMR (Europarat).",
      met: str(s, "feld") === "menschenrechte" && str(s, "org") === "europarat",
    },
    {
      text: "Ordne Bündnisverteidigung nach Art. 5 dem transatlantischen Bündnis (NATO) zu.",
      met: str(s, "feld") === "verteidigung" && str(s, "org") === "nato",
    },
  ],
  draw: (s) => {
    const feld = str(s, "feld");
    const org = str(s, "org");
    const exactMatch =
      (feld === "frieden" && (org === "un" || org === "osze")) ||
      (feld === "binnenmarkt" && org === "eu") ||
      (feld === "verteidigung" && org === "nato") ||
      (feld === "menschenrechte" && org === "europarat");
    const passung = exactMatch ? 95 : 24;
    const bindung =
      org === "eu" ? 94 : org === "nato" ? 80 : org === "europarat" ? 76 : org === "un" ? 64 : 45;

    return svg(
      620,
      204,
      "Passung und rechtliche Bindung internationaler Organisationen",
      `${panel(8, 8, 604, 188, "panel-bg")}
       ${label(24, 34, `Zuordnungstest · Verfassungsbasis: ${org === "eu" ? "Art. 23 GG" : "Art. 24–25 GG"}`, "lbl small strong", "start")}
       ${barRow(24, 66, 572, passung / 100, exactMatch ? P.green : P.red, "Fachliche Passung zwischen Aufgabe und Organisation", `${fmtDe(passung)} %`)}
       ${barRow(24, 118, 572, bindung / 100, P.blue, "Rechtliche Integrations- und Bindungstiefe", `${fmtDe(bindung)} %`)}
       ${label(24, 174, exactMatch ? "Treffer: Diese Organisation besitzt hier das zentrale Mandat." : "Nicht verwechseln: Prüfe das tatsächliche Mandat dieser Organisation.", "lbl tiny strong", "start")}`,
    );
  },
  readout: (s) => {
    const feld = str(s, "feld");
    const org = str(s, "org");
    const notes: Record<string, string> = {
      un: "Vereinte Nationen (UN): weltweite Friedenssicherung, Charta-Völkerrecht und globale Klimaziele für 193 Staaten.",
      eu: "Europäische Union (EU): supranationales Recht nach Art. 23 GG für Binnenmarkt, Verbraucherschutz und gemeinsame Standards (27 Staaten).",
      nato: "NATO: transatlantisches Sicherheits- und Verteidigungsbündnis mit Beistandspflicht (Art. 5 Nordatlantikvertrag).",
      europarat:
        "Europarat (46 Staaten): eigenständige Organisation in Straßburg – wacht über Menschenrechtskonvention und EGMR (nicht identisch mit der EU!).",
      osze: "OSZE (57 Staaten): umfassendes Dialogforum für Vertrauensbildung, Rüstungskontrolle und Wahlbeobachtung.",
    };
    const right =
      (feld === "frieden" && (org === "un" || org === "osze")) ||
      (feld === "binnenmarkt" && org === "eu") ||
      (feld === "verteidigung" && org === "nato") ||
      (feld === "menschenrechte" && org === "europarat");
    return `${right ? "Passendes Mandat" : "Anderer Zuständigkeitsschwerpunkt"}: ${notes[org]}`;
  },
};

export const multilateralismusLab: LabDef = {
  title: "Multilateralismus-Verhandlungs-Labor",
  prompt:
    "Verändere Teilnehmerzahl, Abstimmungsregel und Konfliktniveau und analysiere die Spannung zwischen Handlungsfähigkeit und staatlicher Souveränität.",
  init: () => ({ staaten: 45, regel: "einstimmig", konflikt: 50 }),
  controls: () => [
    {
      type: "range",
      key: "staaten",
      label: "Beteiligte Staaten am Verhandlungstisch",
      min: 15,
      max: 195,
      step: 30,
      format: (v) => `${fmtDe(v)} Staaten`,
    },
    {
      type: "choice",
      key: "regel",
      label: "Abstimmungsregel",
      options: [
        { value: "einstimmig", label: "Einstimmigkeit / Vetorecht" },
        { value: "mehrheit", label: "Qualifizierte Mehrheit" },
      ],
    },
    {
      type: "range",
      key: "konflikt",
      label: "Interessengegensätze zwischen den Staaten",
      min: 10,
      max: 90,
      step: 20,
      format: (v) => `${fmtDe(v)} %`,
    },
  ],
  goals: (s) => {
    const staaten = num(s, "staaten");
    const regel = str(s, "regel");
    const konf = num(s, "konflikt");
    const handlung =
      regel === "einstimmig"
        ? Math.max(8, 72 - konf * 0.55 - staaten * 0.14)
        : Math.max(28, 92 - konf * 0.4 - staaten * 0.05);
    return [
      {
        text: "Beobachte im großen Kreis (mind. 135 Staaten) bei Einstimmigkeit und hohem Konflikt (≥ 70 %) die Blockadegefahr.",
        met:
          staaten >= 135 && regel === "einstimmig" && konf >= 70,
      },
      {
        text: "Wechsle zur qualifizierten Mehrheit, um Handlungsfähigkeit trotz vieler Staaten zu steigern.",
        met: regel === "mehrheit",
      },
      {
        text: "Erreiche bei hohem Konflikt (≥ 70 %) durch Mehrheitsregel über 50 % Einigungswahrscheinlichkeit.",
        met: regel === "mehrheit" && konf >= 70 && handlung > 50,
      },
    ];
  },
  draw: (s) => {
    const staaten = num(s, "staaten");
    const regel = str(s, "regel");
    const konf = num(s, "konflikt");
    const handlung =
      regel === "einstimmig"
        ? Math.max(8, 72 - konf * 0.55 - staaten * 0.14)
        : Math.max(28, 92 - konf * 0.4 - staaten * 0.05);
    const souveraen =
      regel === "einstimmig" ? 95 : Math.max(35, 65 - konf * 0.2);
    const blockaderisiko = Math.min(96, 100 - handlung);

    return svg(
      620,
      206,
      "Chancen und Grenzen multinationaler Entscheidungsregeln",
      `${panel(8, 8, 604, 190, "panel-bg")}
       ${label(24, 34, `${fmtDe(staaten)} Staaten · ${regel === "einstimmig" ? "Einstimmigkeit" : "Qualifizierte Mehrheit"}`, "lbl small strong", "start")}
       ${barRow(24, 62, 572, handlung / 100, handlung >= 55 ? P.teal : P.amber, "Wahrscheinlichkeit zügiger gemeinsamer Beschlüsse", `${fmtDe(handlung)} %`)}
       ${barRow(24, 108, 572, souveraen / 100, P.blue, "Schutz nationaler Souveränität vor Überstimmung", `${fmtDe(souveraen)} %`)}
       ${barRow(24, 154, 572, blockaderisiko / 100, blockaderisiko > 60 ? P.red : P.green, "Blockaderisiko durch Einzelinteressen", `${fmtDe(blockaderisiko)} %`)}`,
    );
  },
  readout: (s) => {
    const staaten = num(s, "staaten");
    const regel = str(s, "regel");
    const konf = num(s, "konflikt");
    return `${fmtDe(staaten)} Staaten bei ${fmtDe(konf)} % Interessengegensatz und ${regel === "einstimmig" ? "Einstimmigkeit" : "qualifizierter Mehrheit"}: ${
      regel === "einstimmig"
        ? "Kein Staat wird überstimmt, aber schon ein einzelnes Veto blockiert gemeinsame Lösungen."
        : "Mehrheitsregeln sichern Handlungsfähigkeit, verlangen aber Vertrauen und Akzeptanz überstimmter Minderheiten."
    }`;
  },
};

export const medienFramingLab: LabDef = {
  title: "Außenpolitik-Medien-Check",
  prompt:
    "Vergleiche Medienformate zur Außenpolitik und aktiviere die Prüfschritte gegen einseitiges Framing.",
  init: () => ({
    format: "clip",
    primaer: false,
    gegenpos: false,
    trennung: false,
  }),
  controls: () => [
    {
      type: "choice",
      key: "format",
      label: "Ausgangsbeitrag",
      options: [
        { value: "clip", label: "Social-Media-Kurzclip" },
        { value: "kommentar", label: "Redaktionskommentar" },
        { value: "agentur", label: "Agentur- & Korrespondentenbericht" },
      ],
    },
    {
      type: "toggle",
      key: "primaer",
      label: "Primärquelle / Vertragstext prüfen",
    },
    {
      type: "toggle",
      key: "gegenpos",
      label: "Gegenposition & Parteienbandbreite einholen",
    },
    {
      type: "toggle",
      key: "trennung",
      label: "Nachricht sauber von Meinung trennen",
    },
  ],
  goals: (s) => [
    {
      text: "Wähle den Agentur-/Korrespondentenbericht mit aktiver Trennung von Nachricht und Meinung.",
      met: str(s, "format") === "agentur" && bool(s, "trennung"),
    },
    {
      text: "Gleiche einen wertenden Kommentar durch Primärquelle und Gegenposition aus.",
      met:
        str(s, "format") === "kommentar" &&
        bool(s, "primaer") &&
        bool(s, "gegenpos"),
    },
    {
      text: "Aktiviere alle drei Prüfregeln für maximale Debattenübersicht.",
      met:
        bool(s, "primaer") && bool(s, "gegenpos") && bool(s, "trennung"),
    },
  ],
  draw: (s) => {
    const fmt = str(s, "format");
    const p = bool(s, "primaer");
    const g = bool(s, "gegenpos");
    const t = bool(s, "trennung");
    const basis = fmt === "agentur" ? 40 : fmt === "kommentar" ? 28 : 12;
    const uebersicht = Math.min(
      100,
      basis + (p ? 20 : 0) + (g ? 22 : 0) + (t ? 18 : 0) + (p && g && t ? 28 : 0),
    );
    const framing = Math.max(8, (fmt === "clip" ? 88 : fmt === "kommentar" ? 66 : 36) - (p ? 16 : 0) - (g ? 18 : 0) - (t ? 14 : 0));

    return svg(
      620,
      204,
      "Auswertung außenpolitischer Medienberichte",
      `${panel(8, 8, 604, 188, "panel-bg")}
       ${label(24, 34, "Qualität deiner Medienauswertung", "lbl small strong", "start")}
       ${barRow(24, 66, 572, uebersicht / 100, uebersicht >= 80 ? P.green : P.teal, "Überblick über Fakten und Debattenbandbreite", `${fmtDe(uebersicht)} %`)}
       ${barRow(24, 118, 572, framing / 100, framing > 55 ? P.red : P.amber, "Risiko unbemerkter Verzerrung (einseitiges Framing)", `${fmtDe(framing)} %`)}
       ${label(24, 174, p && g && t ? "Alle drei Prüfschritte aktiv: belastbare Grundlage für ein eigenes Urteil." : "Aktiviere fehlende Prüfschritte, um Framing offenzulegen.", "lbl tiny strong", "start")}`,
    );
  },
  readout: (s) => {
    const fmt = str(s, "format");
    const checks = [
      bool(s, "primaer") ? "Primärquelle" : "",
      bool(s, "gegenpos") ? "Gegenposition" : "",
      bool(s, "trennung") ? "Nachricht/Meinung getrennt" : "",
    ].filter(Boolean);
    return `Ausgangsformat ${fmt === "clip" ? "Kurzclip" : fmt === "kommentar" ? "Kommentar" : "Agenturbericht"} · Prüfschritte: ${checks.length ? checks.join(", ") : "keine aktiv"}. ${
      checks.length === 3
        ? "Vollständiger Mediencheck: Unterschiedliche Parteipositionen und Fakten sind sauber geprüft."
        : "Ohne Gegenprüfung dominiert schnell die Auswahl des jeweiligen Formats."
    }`;
  },
};
