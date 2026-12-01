import { barRow, label, P, panel, svg } from "../figures/draw";
import { bool, fmtDe, type LabDef, num, str } from "./core";

export function haushaltStatus(pflicht: number, freizeit: number, jugendtreff: number) {
  const total = pflicht + freizeit + jugendtreff;
  const pflichtOk = pflicht >= 65;
  const withinBudget = total <= 100;
  return {
    total,
    remaining: 100 - total,
    pflichtOk,
    withinBudget,
    valid: pflichtOk && withinBudget,
  };
}

export const bayernOrganeLab: LabDef = {
  title: "Zusammenwirken der bayerischen Verfassungsorgane",
  prompt:
    "Erprobe parlamentarische Gesetzgebung, Volksbegehren/Volksentscheid und Verfassungskontrolle im Freistaat Bayern.",
  init: () => ({ verfahren: "parlament", eintragungPct: 5, verfassungsPruefung: false }),
  controls: () => [
    {
      type: "choice",
      key: "verfahren",
      label: "Politischer Prozess in Bayern",
      options: [
        { value: "parlament", label: "Parlamentsgesetzgebung" },
        { value: "volksbegehren", label: "Volksbegehren & Volksentscheid" },
        { value: "kontrolle", label: "Regierungskontrolle" },
      ],
    },
    {
      type: "range",
      key: "eintragungPct",
      label: "Eintragung bei Volksbegehren (Quorum Art. 74 BayVerf: 10 %)",
      min: 2,
      max: 15,
      step: 1,
      format: (v) => `${fmtDe(v)} %`,
    },
    {
      type: "toggle",
      key: "verfassungsPruefung",
      label: "Prüfung durch den Bayerischen Verfassungsgerichtshof aktivieren",
    },
  ],
  goals: (s) => [
    {
      text: "Wähle das Volksbegehren und erreiche mindestens die 10-%-Hürde aus Art. 74 BayVerf.",
      met: str(s, "verfahren") === "volksbegehren" && num(s, "eintragungPct") >= 10,
    },
    {
      text: "Untersuche die parlamentarische Kontrolle der Staatsregierung durch den Landtag.",
      met: str(s, "verfahren") === "kontrolle",
    },
    {
      text: "Schalte die verfassungsgerichtliche Kontrolle durch den Verfassungsgerichtshof zu.",
      met: bool(s, "verfassungsPruefung"),
    },
  ],
  draw: (s) => {
    const ver = str(s, "verfahren");
    const pct = num(s, "eintragungPct");
    const vgh = bool(s, "verfassungsPruefung");
    const reached10 = pct >= 10;
    const cards = [
      {
        title: "Bayerischer Landtag",
        sub: ver === "kontrolle" ? "Anfragen & Ausschüsse" : "Gesetze & Haushalt",
        active: true,
        c: P.blue,
      },
      {
        title: "Staatsregierung",
        sub: ver === "kontrolle" ? "Antwortpflicht & Vollzug" : "Entwürfe & Ministerien",
        active: true,
        c: P.teal,
      },
      {
        title: "Volk (Art. 74 BayVerf)",
        sub: ver === "volksbegehren" ? `${fmtDe(pct)} % eingetragen` : "Wahlen & Volksentscheid",
        active: ver === "volksbegehren",
        c: reached10 ? P.green : P.amber,
      },
      {
        title: "Verfassungsgerichtshof",
        sub: vgh ? "Prüfung aktiv" : "Wacht über BayVerf",
        active: vgh,
        c: P.amber,
      },
    ];
    return svg(
      640,
      216,
      "Zusammenspiel der bayerischen Verfassungsorgane",
      `${panel(6, 6, 628, 204, "panel-bg")}
       ${cards
         .map((card, i) => {
           const x = 18 + i * 152;
           return `<rect x="${x}" y="22" width="144" height="86" rx="10" fill="${card.active ? card.c : "var(--surface)"}" stroke="${card.c}" stroke-width="2"/>
             ${label(x + 72, 52, card.title, card.active ? "lbl tiny on-dark strong" : "lbl tiny strong")}
             ${label(x + 72, 78, card.sub, card.active ? "lbl tiny on-dark" : "lbl tiny muted")}`;
         })
         .join("")}
       ${barRow(22, 158, 596, Math.min(1, pct / 15), reached10 ? P.green : P.amber, "Eintragung Volksbegehren (Quorum Art. 74: 10 %)", `${fmtDe(pct)} % · ${reached10 ? "erreicht" : "unter 10 %"}`)}`,
    );
  },
  readout: (s) => {
    const ver = str(s, "verfahren");
    const pct = num(s, "eintragungPct");
    const vgh = bool(s, "verfassungsPruefung");
    const court = vgh
      ? " Der Verfassungsgerichtshof prüft, ob Entwurf oder Gesetz mit der Bayerischen Verfassung vereinbar sind."
      : "";
    if (ver === "volksbegehren") {
      return pct >= 10
        ? `Mit ${fmtDe(pct)} % ist die 10-%-Hürde aus Art. 74 BayVerf erfüllt: Der Ministerpräsident legt den Entwurf dem Landtag vor; lehnt dieser ab, folgt der Volksentscheid.${court}`
        : `Aktuell sind erst ${fmtDe(pct)} % eingetragen – für ein erfolgreiches Volksbegehren verlangt Art. 74 BayVerf mindestens ein Zehntel (10 %) der Stimmberechtigten.${court}`;
    }
    if (ver === "kontrolle") {
      return `Der Landtag wählt den Ministerpräsidenten und kontrolliert die Staatsregierung über Anfragen, Ausschüsse und Haushaltsrechte.${court}`;
    }
    return `In der Parlamentsgesetzgebung bringen Staatsregierung oder Abgeordnete Entwürfe ein; Fachausschüsse und Plenum des Landtags beraten und beschließen.${court}`;
  },
};

export const aufgabenVerteilungLab: LabDef = {
  title: "Zuständigkeits-Kompass: Kommune vs. Freistaat",
  prompt:
    "Ordne öffentliche Aufgaben zwischen Gemeinde, Landkreis und Freistaat Bayern zu und vergleiche Bürgernähe mit landesweiter Einheitlichkeit.",
  init: () => ({ aufgabe: "feuerwehr", ebene: "landkreis" }),
  controls: () => [
    {
      type: "choice",
      key: "aufgabe",
      label: "Öffentliche Aufgabe",
      options: [
        { value: "feuerwehr", label: "Freiwillige Feuerwehr" },
        { value: "jugendtreff", label: "Örtlicher Jugendtreff" },
        { value: "oepnv", label: "Überörtlicher Schulbus / ÖPNV" },
        { value: "abitur", label: "Abituranforderungen Bayern" },
      ],
    },
    {
      type: "choice",
      key: "ebene",
      label: "Zugewiesene Entscheidungsebene",
      options: [
        { value: "gemeinde", label: "Gemeinde (dezentral)" },
        { value: "landkreis", label: "Landkreis (Kreisebene)" },
        { value: "freistaat", label: "Freistaat Bayern (zentral)" },
      ],
    },
  ],
  goals: (s) => [
    {
      text: "Weise den örtlichen Jugendtreff der Gemeinde als bürgernächster Ebene zu.",
      met: str(s, "aufgabe") === "jugendtreff" && str(s, "ebene") === "gemeinde",
    },
    {
      text: "Ordne landesweite Abituranforderungen zentral dem Freistaat Bayern zu.",
      met: str(s, "aufgabe") === "abitur" && str(s, "ebene") === "freistaat",
    },
    {
      text: "Ordne den überörtlichen ÖPNV und Schulbusverkehr dem Landkreis zu.",
      met: str(s, "aufgabe") === "oepnv" && str(s, "ebene") === "landkreis",
    },
  ],
  draw: (s) => {
    const auf = str(s, "aufgabe");
    const eb = str(s, "ebene");
    const ideal: Record<string, string> = {
      feuerwehr: "gemeinde",
      jugendtreff: "gemeinde",
      oepnv: "landkreis",
      abitur: "freistaat",
    };
    const match = ideal[auf] === eb;
    const buergernaehe = eb === "gemeinde" ? 92 : eb === "landkreis" ? 68 : 34;
    const einheit = eb === "freistaat" ? 94 : eb === "landkreis" ? 64 : 32;
    return svg(
      640,
      204,
      "Balance zwischen Bürgernähe und landesweiter Einheitlichkeit",
      `${panel(6, 6, 628, 192, "panel-bg")}
       ${label(22, 32, match ? "Passende Zuordnung nach dem Subsidiaritätsprinzip" : "Spannung: Aufgabe und gewählte Ebene passen nicht optimal zusammen", "lbl small strong", "start")}
       ${barRow(22, 72, 596, buergernaehe / 100, P.teal, "Bürgernähe & Ortsanpassung (Dezentral)", `${fmtDe(buergernaehe)} %`)}
       ${barRow(22, 126, 596, einheit / 100, P.blue, "Landesweite Einheitlichkeit & Standards", `${fmtDe(einheit)} %`)}
       ${label(22, 174, match ? "Vorteil: Größe, Finanzkraft und Ortsnähe stehen im Gleichgewicht." : "Hinweis: Prüfe, ob eine kleinere oder größere Ebene passender wäre.", "lbl tiny muted", "start")}`,
    );
  },
  readout: (s) => {
    const auf = str(s, "aufgabe");
    const eb = str(s, "ebene");
    if (auf === "abitur") {
      return eb === "freistaat"
        ? "Richtig eingeordnet: Zentrale Vorgaben auf Landesebene sichern vergleichbare Bildungsabschlüsse in ganz Bayern."
        : "Würde jede Kommune eigene Abiturregeln aufstellen, verlören Abschlüsse ihre landesweite Vergleichbarkeit.";
    }
    if (auf === "oepnv") {
      return eb === "landkreis"
        ? "Passend: Buslinien verbinden mehrere Dörfer und Schulen – der Landkreis koordiniert diesen überörtlichen Verkehr wirksam."
        : "Einzelne kleine Gemeinden können Busnetze über Gemeindegrenzen hinweg kaum allein abstimmen.";
    }
    if (auf === "jugendtreff") {
      return eb === "gemeinde"
        ? "Bürgernah gelöst: Im eigenen Wirkungskreis kennt die Gemeinde lokale Bedürfnisse Jugendlicher am besten."
        : "Eine zentrale Regelung aus München wäre weit entfernt von der tatsächlichen Situation im Ortsteil.";
    }
    return eb === "gemeinde"
      ? "Pflichtaufgabe vor Ort: Die örtliche Feuerwehr sorgt im eigenen Wirkungskreis für schnellen Brandschutz."
      : "Die Freiwillige Feuerwehr ist in Bayern grundsätzlich Pflichtaufgabe der einzelnen Gemeinde, unterstützt durch den Landkreis.";
  },
};

export const kommunalHaushaltLab: LabDef = {
  title: "Haushalts-Werkstatt der Beispielgemeinde",
  prompt:
    "Verteile genau 100 Haushaltseinheiten auf gesetzliche Pflichtaufgaben (mindestens 65) sowie die beiden freiwilligen Bereiche Freizeit und Jugendtreff.",
  init: () => ({ pflicht: 60, freizeit: 15, jugendtreff: 10 }),
  controls: () => [
    {
      type: "range",
      key: "pflicht",
      label: "Pflichtaufgaben (Schulen, Feuerwehr, Straßen, Abfall)",
      min: 50,
      max: 85,
      step: 5,
      format: (v) => `${fmtDe(v)} Punkte`,
    },
    {
      type: "range",
      key: "freizeit",
      label: "Freiwillig: Bücherei & Sportanlagen",
      min: 0,
      max: 40,
      step: 5,
      format: (v) => `${fmtDe(v)} Punkte`,
    },
    {
      type: "range",
      key: "jugendtreff",
      label: "Freiwillig: Jugendtreff & Jugendprojekte",
      min: 0,
      max: 40,
      step: 5,
      format: (v) => `${fmtDe(v)} Punkte`,
    },
  ],
  goals: (s) => {
    const p = num(s, "pflicht");
    const f = num(s, "freizeit");
    const j = num(s, "jugendtreff");
    const st = haushaltStatus(p, f, j);
    return [
      {
        text: "Decke alle Pflichtaufgaben (mind. 65 Punkte) innerhalb des Budgets von 100 Punkten ab.",
        met: st.valid,
      },
      {
        text: "Stelle dem Jugendtreff mindestens 20 Punkte bereit, ohne das 100-Punkte-Budget zu überschreiten.",
        met: st.withinBudget && j >= 20,
      },
      {
        text: "Beschließe einen ausgeglichenen 100-Punkte-Haushalt mit Pflichtaufgaben (mind. 65) und je mind. 15 Punkten für beide freiwilligen Bereiche.",
        met: st.valid && st.total === 100 && f >= 15 && j >= 15,
      },
    ];
  },
  draw: (s) => {
    const p = num(s, "pflicht");
    const f = num(s, "freizeit");
    const j = num(s, "jugendtreff");
    const st = haushaltStatus(p, f, j);
    const barW = 596;
    const scale = Math.max(100, st.total);
    const wP = (p / scale) * barW;
    const wF = (f / scale) * barW;
    const wJ = (j / scale) * barW;
    const limitX = 22 + (100 / scale) * barW;
    return svg(
      640,
      216,
      "Maßstäblicher Haushaltsbalken der Beispielgemeinde",
      `${panel(6, 6, 628, 204, "panel-bg")}
       ${label(22, 30, `Verplant: ${fmtDe(st.total)} von 100 Punkten (${st.withinBudget ? `noch ${fmtDe(st.remaining)} frei` : `Defizit ${fmtDe(Math.abs(st.remaining))}!`})`, "lbl small strong", "start")}
       <rect x="22" y="54" width="${barW}" height="28" rx="8" fill="var(--line)" opacity="0.45"/>
       <rect x="22" y="54" width="${wP}" height="28" rx="6" fill="${st.pflichtOk ? P.blue : P.red}"/>
       <rect x="${22 + wP}" y="54" width="${wF}" height="28" fill="${P.amber}"/>
       <rect x="${22 + wP + wF}" y="54" width="${wJ}" height="28" rx="6" fill="${P.green}"/>
       <line x1="${limitX}" y1="46" x2="${limitX}" y2="90" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 3"/>
       ${label(limitX, 106, "100er-Budgetgrenze", "lbl tiny strong", "end")}
       ${barRow(22, 132, 596, p / 100, st.pflichtOk ? P.blue : P.red, "Pflichtaufgaben (Minimum: 65)", `${fmtDe(p)} / 100`)}
       ${barRow(22, 178, 596, (f + j) / 100, P.green, "Freiwillige Aufgaben (Sport & Jugend)", `${fmtDe(f + j)} / 100`)}`,
    );
  },
  readout: (s) => {
    const p = num(s, "pflicht");
    const f = num(s, "freizeit");
    const j = num(s, "jugendtreff");
    const st = haushaltStatus(p, f, j);
    if (!st.withinBudget) {
      return `Haushalt nicht ausgeglichen: ${fmtDe(st.total)} verplante Punkte übersteigen die verfügbaren 100 Einnahmepunkte.`;
    }
    if (!st.pflichtOk) {
      return `Pflichtaufgaben unterdeckt (${fmtDe(p)} statt mindestens 65): Schulen, Feuerwehr und Straßen müssen gesetzlich zuerst gesichert werden.`;
    }
    return `Gültiger Haushaltsentwurf (${fmtDe(st.total)} von 100 Punkten): Pflichtaufgaben (${fmtDe(p)}) sind gesichert; für Bücherei/Sport (${fmtDe(f)}) und Jugendtreff (${fmtDe(j)}) bleiben ${fmtDe(f + j)} Punkte.`;
  },
};

export const globalisierungPerspektivenLab: LabDef = {
  title: "Globalisierungs-Perspektivencheck",
  prompt:
    "Vergleiche Chancen und Herausforderungen in verschiedenen Branchen aus der Sicht unterschiedlicher Betroffener und prüfe die Wirkung verbindlicher Standards.",
  init: () => ({ branche: "elektronik", perspektive: "jugend", regeln: false }),
  controls: () => [
    {
      type: "choice",
      key: "branche",
      label: "Handlungsfeld",
      options: [
        { value: "textil", label: "Textil & Kleidung" },
        { value: "elektronik", label: "Smartphones & Elektronik" },
        { value: "austausch", label: "Wissen & Jugendaustausch" },
      ],
    },
    {
      type: "choice",
      key: "perspektive",
      label: "Blickwinkel",
      options: [
        { value: "jugend", label: "Jugendliche in Deutschland" },
        { value: "beschaeftigte", label: "Beschäftigte in Produktionsländern" },
        { value: "umwelt", label: "Klima & Ressourcen" },
      ],
    },
    {
      type: "toggle",
      key: "regeln",
      label: "Verbindliche Sozial- und Umweltstandards entlang der Lieferkette",
    },
  ],
  goals: (s) => [
    {
      text: "Betrachte die Textilbranche aus Sicht der Beschäftigten in Produktionsländern.",
      met: str(s, "branche") === "textil" && str(s, "perspektive") === "beschaeftigte",
    },
    {
      text: "Prüfe die ökologischen Folgen der Elektronikproduktion für Klima und Ressourcen.",
      met: str(s, "branche") === "elektronik" && str(s, "perspektive") === "umwelt",
    },
    {
      text: "Aktiviere verbindliche Sozial- und Umweltstandards, um Risiken im Modell zu senken.",
      met: bool(s, "regeln"),
    },
  ],
  draw: (s) => {
    const b = str(s, "branche");
    const p = str(s, "perspektive");
    const reg = bool(s, "regeln");
    const chance =
      b === "austausch"
        ? 88
        : p === "jugend"
          ? 78
          : p === "beschaeftigte"
            ? reg ? 72 : 46
            : reg ? 60 : 32;
    const risiko =
      b === "austausch"
        ? reg ? 18 : 26
        : p === "jugend"
          ? reg ? 24 : 40
          : p === "beschaeftigte"
            ? reg ? 38 : 82
            : reg ? 44 : 86;
    return svg(
      640,
      196,
      "Modellvergleich von Chancen und Risiken nach Branche und Perspektive",
      `${panel(6, 6, 628, 184, "panel-bg")}
       ${label(22, 32, `Perspektivcheck (${b} · ${p})${reg ? " · mit verbindlichen Standards" : " · unregulierter Wettbewerb"}`, "lbl small strong", "start")}
       ${barRow(22, 74, 596, chance / 100, P.green, "Chancen (Teilhabe, Einkommen, Wissenszugang – Modellwert)", `${fmtDe(chance)} %`)}
       ${barRow(22, 130, 596, risiko / 100, P.red, "Herausforderungen & Belastungen (Modellwert)", `${fmtDe(risiko)} %`)}`,
    );
  },
  readout: (s) => {
    const b = str(s, "branche");
    const p = str(s, "perspektive");
    const reg = bool(s, "regeln");
    if (b === "austausch") {
      return "Internationaler Schüler- und Wissensaustausch bietet hohe Chancen für interkulturelle Verständigung; faire Förderprogramme helfen, soziale Hürden abzubauen.";
    }
    if (p === "beschaeftigte") {
      return reg
        ? "Verbindliche Arbeitsstandards und Prüfungen in Lieferketten schützen Löhne und Gesundheit in den Produktionsländern deutlich besser."
        : "Ohne verbindliche Standards geraten Arbeiterinnen in Textil- und Elektronikfabriken unter starken Preis- und Zeitdruck.";
    }
    if (p === "umwelt") {
      return reg
        ? "Umweltauflagen, langlebige Geräte und Recyclingpflichten bremsen Ressourcenverbrauch und Emissionen in globalen Lieferketten."
        : "Lange Transportwege, Rohstoffabbau und Kurzlebigkeit belasten Wasser, Böden und Weltklima erheblich.";
    }
    return "Für Jugendliche hier stehen große Auswahl und günstige Preise häufig in Spannung zur Verantwortung entlang globaler Lieferketten.";
  },
};

export const sdgKooperationLab: LabDef = {
  title: "SDG-Kooperationslabor",
  prompt:
    "Teste am Beispiel globaler Handlungsfelder der Agenda 2030, warum internationale Zusammenarbeit das Freifahrerproblem überwindet.",
  init: () => ({ ziel: "sdg4", kooperierend: 20, kontrolle: false }),
  controls: () => [
    {
      type: "choice",
      key: "ziel",
      label: "Globales Handlungsfeld (UN-SDG)",
      options: [
        { value: "sdg13", label: "SDG 13 · Klimaschutz" },
        { value: "sdg6", label: "SDG 6 · Sauberes Wasser" },
        { value: "sdg4", label: "SDG 4 · Hochwertige Bildung" },
      ],
    },
    {
      type: "range",
      key: "kooperierend",
      label: "Anteil aktiv kooperierender Staaten",
      min: 10,
      max: 100,
      step: 10,
      format: (v) => `${fmtDe(v)} % der Staaten`,
    },
    {
      type: "toggle",
      key: "kontrolle",
      label: "Transparenzberichte, gemeinsame Finanzierung & Technologiehilfe aktiv",
    },
  ],
  goals: (s) => [
    {
      text: "Prüfe beim SDG 13 (Klimaschutz), wie gering die Wirkung bei einem Alleingang (max. 20 % der Staaten) bleibt.",
      met: str(s, "ziel") === "sdg13" && num(s, "kooperierend") <= 20,
    },
    {
      text: "Steigere die internationale Kooperation auf mindestens 80 % der Staaten.",
      met: num(s, "kooperierend") >= 80,
    },
    {
      text: "Schalte Transparenzberichte und Technologiehilfen zu, um das Freifahrerproblem zu senken.",
      met: bool(s, "kontrolle"),
    },
  ],
  draw: (s) => {
    const ziel = str(s, "ziel");
    const koop = num(s, "kooperierend");
    const kon = bool(s, "kontrolle");
    const zielWirkung = Math.min(96, Math.round(koop * 0.72) + (kon ? 22 : 0));
    const freifahrer = Math.max(8, 100 - koop - (kon ? 15 : 0));
    return svg(
      640,
      200,
      "Modellwirkung internationaler Kooperation bei den UN-Nachhaltigkeitszielen",
      `${panel(6, 6, 628, 188, "panel-bg")}
       ${label(22, 32, `Globales Ziel ${ziel.toUpperCase()} · Kooperation ${fmtDe(koop)} %${kon ? " · mit Kontrollmechanismus" : ""}`, "lbl small strong", "start")}
       ${barRow(22, 72, 596, zielWirkung / 100, P.green, "Erreichbarkeit des globalen Ziels (Modellwert)", `${fmtDe(zielWirkung)} %`)}
       ${barRow(22, 126, 596, freifahrer / 100, P.amber, "Trittbrettfahrer-Risiko (Modellwert)", `${fmtDe(freifahrer)} %`)}`,
    );
  },
  readout: (s) => {
    const ziel = str(s, "ziel");
    const koop = num(s, "kooperierend");
    const kon = bool(s, "kontrolle");
    if (koop <= 20) {
      return `Bei nur ${fmtDe(koop)} % Beteiligung scheitern globale Ziele wie ${ziel.toUpperCase()} am Freifahrerproblem: Wenige Vorreiter tragen Kosten, während Untätige den globalen Trend bestimmen.`;
    }
    return kon
      ? `Bei ${fmtDe(koop)} % Beteiligung mit gemeinsamen Berichten und Technologiehilfen steigt die Zielwirkung stark – Vertrauen reduziert Trittbrettfahrerei.`
      : `Schon ${fmtDe(koop)} % kooperative Staaten verbessern die Lage, doch ohne transparente Kontrollen und Unterstützung bleibt das Trittbrettfahrer-Risiko erhöht.`;
  },
};

export const akteureGlobalLab: LabDef = {
  title: "Akteure-Mix für globale Herausforderungen",
  prompt:
    "Kombiniere staatliche Entwicklungspolitik (BMZ), kirchliche Hilfsorganisationen und unabhängige NGOs in drei Krisenszenarien.",
  init: () => ({ krise: "bildung", staat: true, kirche: false, ngo: false }),
  controls: () => [
    {
      type: "choice",
      key: "krise",
      label: "Globales Szenario",
      options: [
        { value: "nothilfe", label: "Medizinische Krisennothilfe" },
        { value: "lieferkette", label: "Menschenrechte in Lieferketten" },
        { value: "bildung", label: "Langfristiger Bildungsaufbau" },
      ],
    },
    {
      type: "toggle",
      key: "staat",
      label: "Staatliche Akteure (BMZ / Abkommen & Steuermittel)",
    },
    {
      type: "toggle",
      key: "kirche",
      label: "Kirchliche Hilfsorganisationen (lokale Partnernetze)",
    },
    {
      type: "toggle",
      key: "ngo",
      label: "Unabhängige NGOs (z. B. Amnesty / Ärzte ohne Grenzen)",
    },
  ],
  goals: (s) => [
    {
      text: "Aktiviere im Szenario „Medizinische Krisennothilfe“ eine unabhängige NGO (z. B. Ärzte ohne Grenzen).",
      met: str(s, "krise") === "nothilfe" && bool(s, "ngo"),
    },
    {
      text: "Verbinde bei „Menschenrechte in Lieferketten“ staatliche Regeln mit unabhängiger NGO-Kontrolle.",
      met: str(s, "krise") === "lieferkette" && bool(s, "staat") && bool(s, "ngo"),
    },
    {
      text: "Kombiniere staatliche Mittel, kirchliche Partnernetze und unabhängige NGOs gleichzeitig.",
      met: bool(s, "staat") && bool(s, "kirche") && bool(s, "ngo"),
    },
  ],
  draw: (s) => {
    const kr = str(s, "krise");
    const st = bool(s, "staat");
    const ki = bool(s, "kirche");
    const ng = bool(s, "ngo");
    const schnelligkeit = Math.min(95, (ng ? 50 : 12) + (ki ? 28 : 8) + (st ? 14 : 0));
    const langfrist = Math.min(95, (st ? 48 : 10) + (ki ? 30 : 8) + (ng ? 16 : 0));
    const kritik = Math.min(95, (ng ? 58 : 10) + (ki ? 24 : 5) + (st ? 10 : 0));
    return svg(
      640,
      216,
      "Wirkungsprofil von staatlichen und zivilgesellschaftlichen Akteuren",
      `${panel(6, 6, 628, 204, "panel-bg")}
       ${label(22, 30, `Szenario: ${kr === "nothilfe" ? "Medizinische Nothilfe" : kr === "lieferkette" ? "Lieferketten & Rechte" : "Bildungsaufbau"}`, "lbl small strong", "start")}
       ${barRow(22, 66, 596, schnelligkeit / 100, P.green, "Schnelle Hilfe vor Ort (Modellwert)", `${fmtDe(schnelligkeit)} %`)}
       ${barRow(22, 114, 596, langfrist / 100, P.blue, "Langfristige Infrastruktur & Finanzkraft", `${fmtDe(langfrist)} %`)}
       ${barRow(22, 162, 596, kritik / 100, P.amber, "Unabhängige Kontrolle & öffentlicher Druck", `${fmtDe(kritik)} %`)}`,
    );
  },
  readout: (s) => {
    const active = [
      bool(s, "staat") ? "Staat/BMZ" : "",
      bool(s, "kirche") ? "Kirchliche Hilfswerke" : "",
      bool(s, "ngo") ? "Unabhängige NGOs" : "",
    ].filter(Boolean);
    if (active.length === 0) {
      return "Kein Akteur aktiviert – wähle mindestens einen staatlichen oder zivilgesellschaftlichen Akteur.";
    }
    if (active.length === 3) {
      return `Starkes Zusammenspiel (${active.join(" + ")}): Langfristige Finanzierung und Verträge ergänzen sich mit Ortsnähe und unabhängiger Kritik.`;
    }
    return `Aktiv: ${active.join(" + ")}. Jeder Akteur bringt eigene Stärken ein, stößt allein aber bei Finanzen, Gesetzgebung oder Unabhängigkeit an Grenzen.`;
  },
};
