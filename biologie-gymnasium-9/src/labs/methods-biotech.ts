import { label, labels, P, panel, svg } from "../figures/draw";
import { choice, fmtDe, range, type LabDef } from "./core";

export const trial: LabDef = {
  title: "Hefegärung quantitativ planen",
  prompt: "Stelle Temperatur und Zucker für den Testansatz ein und prüfe den Vergleich mit der Kontrolle.",
  init: () => ({ temp: 20, sugar: "5", equalHefe: "nein" }),
  controls: () => [
    range("temp", "Temperatur Testansatz", 10, 65, 5, (v) => `${fmtDe(v)} °C`),
    choice("sugar", "Zuckergehalt Testansatz", [
      ["0", "0 % (kein Zucker)"],
      ["5", "5 % Zucker"],
    ]),
    choice("equalHefe", "Hefemenge in beiden Gläsern", [
      ["nein", "Ungleich (Störfaktor!)"],
      ["ja", "Gleich (Konstante)"],
    ]),
  ],
  goals: (s) => [
    {
      text: "Wähle 5 % Zucker bei gleicher Hefemenge und prüfe das Optimum um 35 °C.",
      met: s.sugar === "5" && s.equalHefe === "ja" && Number(s.temp) >= 35 && Number(s.temp) <= 40,
    },
    {
      text: "Erhitze den Testansatz auf 65 °C, um die Schädigung der Zellen zu beobachten.",
      met: Number(s.temp) === 65 && s.sugar === "5",
    },
    {
      text: "Prüfe den Kontrollansatz ohne Zucker (0 %) bei gleicher Hefemenge.",
      met: s.sugar === "0" && s.equalHefe === "ja",
    },
  ],
  draw: (s) => {
    const t = Number(s.temp);
    const hasSugar = s.sugar === "5";
    const gasCtrl = 0;
    const rawRate = !hasSugar ? 0 : t >= 60 ? 1 : Math.max(2, Math.round(35 * Math.exp(-Math.pow((t - 37) / 17, 2))));
    const gasTest = s.equalHefe === "ja" ? rawRate : Math.round(rawRate * 1.4);
    const maxGas = 50;
    const hCtrl = Math.round((gasCtrl / maxGas) * 120);
    const hTest = Math.min(120, Math.round((gasTest / maxGas) * 120));
    return svg(
      640,
      230,
      `Hefegärung Testansatz ${fmtDe(t)} Grad, ${gasTest} ml Gas gegen Kontrolle ${gasCtrl} ml`,
      `${panel(6, 6, 628, 218)}
       ${label(24, 32, `Vergleich nach 10 min · Test (${fmtDe(t)} °C, ${s.sugar} % Zucker) vs. Kontrolle (0 % Zucker)`, "lbl small strong", "start")}
       <rect x="110" y="64" width="76" height="126" rx="8" fill="var(--surface)" stroke="${P.teal}" stroke-width="2"/>
       <rect x="114" y="${188 - hCtrl}" width="68" height="${Math.max(4, hCtrl)}" rx="4" fill="${P.teal}"/>
       ${label(148, 208, `Kontrolle: ${fmtDe(gasCtrl)} ml`, "lbl tiny strong")}
       <rect x="270" y="64" width="76" height="126" rx="8" fill="var(--surface)" stroke="${P.amber}" stroke-width="2"/>
       <rect x="274" y="${188 - hTest}" width="68" height="${Math.max(4, hTest)}" rx="4" fill="${s.equalHefe === "ja" ? P.amber : P.red}"/>
       ${label(308, 208, `Test: ${fmtDe(gasTest)} ml`, "lbl tiny strong")}
       ${labels(420, 96, s.equalHefe === "ja" ? "Variablenkontrolle erfüllt:\nNur ein Faktor verändert" : "Störfaktor aktiv!\nHefemenge unterscheidet sich!", s.equalHefe === "ja" ? "lbl small strong" : "lbl small", "start", 18)}
       ${label(420, 152, t >= 60 ? "Zellen bei Hitze geschädigt" : hasSugar ? "Aktive CO₂-Bildung" : "Ohne Zucker kein Gas", "lbl tiny muted", "start")}`,
    );
  },
  readout: (s) => {
    const t = Number(s.temp);
    if (s.equalHefe === "nein")
      return `Unfairer Vergleich: Bei ungleicher Hefemenge lässt sich bei ${fmtDe(t)} °C nicht auf den Einfluss von Temperatur oder Zucker schließen.`;
    if (s.sugar === "0")
      return `Kontrollversuch ohne Zucker bei ${fmtDe(t)} °C: 0 ml Kohlenstoffdioxid — beweist, dass Zucker als Nährstoff nötig ist.`;
    if (t >= 60)
      return `Bei ${fmtDe(t)} °C entstehen kaum Blasen (ca. 1 ml): Die Enzyme der Hefezellen werden durch Hitze geschädigt.`;
    return `Fairer Vergleich bei ${fmtDe(t)} °C mit 5 % Zucker und gleicher Hefemenge: Die Messkurve erreicht nahe 35–40 °C ihr Maximum.`;
  },
};

export const mikroskop: LabDef = {
  title: "Mikroskop-Scharfstellen und Gesamtvergrößerung",
  prompt: "Wähle Objektiv, Trieb und Blende für eine klare Beobachtung ohne Deckglasschaden.",
  init: () => ({ obj: "4", trieb: "grob", blende: 1 }),
  controls: () => [
    choice("obj", "Objektiv (Okular 10×)", [
      ["4", "4× (Übersicht)"],
      ["10", "10× (Mittel)"],
      ["40", "40× (Detail)"],
    ]),
    choice("trieb", "Fokustrieb", [
      ["grob", "Grobtrieb"],
      ["fein", "Feintrieb"],
    ]),
    range("blende", "Blendenstufe", 1, 3, 1, (v) => `Stufe ${fmtDe(v)}`),
  ],
  goals: (s) => [
    { text: "Stelle in der Übersicht (4×) auf guten Kontrast (Blende 2).", met: s.obj === "4" && s.blende === 2 },
    { text: "Vergrößere 100-fach (10×-Objektiv).", met: s.obj === "10" },
    { text: "Nutze bei 400-facher Vergrößerung sicher nur den Feintrieb.", met: s.obj === "40" && s.trieb === "fein" },
  ],
  draw: (s) => {
    const obj = Number(s.obj);
    const mag = 10 * obj;
    const radius = obj === 4 ? 14 : obj === 10 ? 28 : 54;
    const crash = obj === 40 && s.trieb === "grob";
    const contrast = Number(s.blende) === 2 ? 1 : Number(s.blende) === 1 ? 0.5 : 0.72;
    return svg(
      640,
      220,
      `Mikroskop-Sehfeld bei ${fmtDe(mag)}-facher Vergrößerung`,
      `${panel(6, 6, 628, 208)}
       <circle cx="170" cy="110" r="82" fill="var(--surface)" stroke="${crash ? P.red : P.teal}" stroke-width="3"/>
       <ellipse cx="170" cy="110" rx="${radius}" ry="${Math.round(radius * 0.68)}" fill="${P.green}" fill-opacity="${contrast * 0.25}" stroke="${P.green}" stroke-width="2.2"/>
       <circle cx="170" cy="110" r="${Math.max(4, Math.round(radius * 0.28))}" fill="${P.purple}" fill-opacity="${contrast * 0.6}"/>
       ${crash ? label(170, 114, "Deckglasdruck!", "lbl small strong") : ""}
       ${label(310, 58, `Gesamtvergrößerung: 10 · ${fmtDe(obj)} = ${fmtDe(mag)}-fach`, "lbl small strong", "start")}
       ${label(310, 96, `Aktiver Trieb: ${s.trieb === "grob" ? "Grobtrieb" : "Feintrieb"}`, "lbl small", "start")}
       ${label(310, 128, `Kontrast (Blende ${fmtDe(Number(s.blende))}): ${Number(s.blende) === 2 ? "ausgewogen" : Number(s.blende) === 1 ? "zu dunkel" : "überstrahlt"}`, "lbl small", "start")}
       ${label(310, 166, crash ? "Warnung: Bei 40× niemals Grobtrieb nutzen!" : "Präparat sicher im Abstand", crash ? "lbl tiny strong" : "lbl tiny muted", "start")}`,
    );
  },
  readout: (s) => {
    const obj = Number(s.obj);
    const mag = 10 * obj;
    if (obj === 40 && s.trieb === "grob")
      return `Achtung bei ${fmtDe(mag)}-fach: Der Arbeitsabstand ist winzig — der Grobtrieb drückt das Objektiv auf das Deckglas! Auf Feintrieb wechseln.`;
    return `Gesamtvergrößerung ${fmtDe(mag)}-fach mit ${s.trieb === "grob" ? "Grobtrieb" : "Feintrieb"} und Blendenstufe ${fmtDe(Number(s.blende))}.`;
  },
};

const INSECT_KEY_SPECIES = [
  { key: "laufkaefer", name: "Goldlaufkäfer", legs: "6", wings: "hart", fly: "nein", note: "6 Beine, harte Flügeldecken über dem Rücken → Käfer" },
  { key: "wanze", name: "Beerenwanze", legs: "6", wings: "halb", fly: "ja", note: "6 Beine, halbverhärtete Vorderflügel + Stechrüssel → Wanze" },
  { key: "schwebfliege", name: "Schwebfliege", legs: "6", wings: "1paar", fly: "ja", note: "6 Beine, 1 Paar häutige Flügel + Schwingkölbchen → Zweiflügler" },
  { key: "spinne", name: "Gartenkreuzspinne", legs: "8", wings: "keine", fly: "nein", note: "8 Beine, keine Flügel und keine Fühler → Spinnentier (kein Insekt)" },
];

export const schluessel: LabDef = {
  title: "Insekten kriteriengeleitet bestimmen",
  prompt: "Prüfe Beinzahl und Flügelbau, um vier Fundtiere mithilfe eines dichotomen Schlüssels zuzuordnen.",
  init: () => ({ legs: "6", wings: "1paar" }),
  controls: () => [
    choice("legs", "1. Frage: Anzahl der Laufbeine", [
      ["8", "8 Beine"],
      ["6", "6 Beine"],
    ]),
    choice("wings", "2. Frage: Vorderflügel / Flügelbau", [
      ["keine", "Keine Flügel"],
      ["hart", "Harte Flügeldecken"],
      ["halb", "Halbdecken + Stechrüssel"],
      ["1paar", "1 Flügelpaar + Kölbchen"],
    ]),
  ],
  goals: (s) => [
    { text: "Bestimme die Gartenkreuzspinne (8 Beine, keine Flügel).", met: s.legs === "8" && s.wings === "keine" },
    { text: "Bestimme den Goldlaufkäfer (6 Beine, harte Flügeldecken).", met: s.legs === "6" && s.wings === "hart" },
    { text: "Bestimme die Beerenwanze (6 Beine, Halbdecken).", met: s.legs === "6" && s.wings === "halb" },
  ],
  draw: (s) => {
    const match = INSECT_KEY_SPECIES.find((sp) => sp.legs === s.legs && sp.wings === s.wings);
    const valid = Boolean(match);
    return svg(
      640,
      210,
      "Dichotomes Bestimmungsdiagramm für Wirbellose",
      `${panel(6, 6, 628, 198)}
       <rect x="24" y="42" width="164" height="58" rx="10" fill="var(--surface)" stroke="${P.teal}" stroke-width="2"/>
       ${label(106, 68, `1 · Beinzahl: ${s.legs}`, "lbl small strong")}
       ${label(106, 88, s.legs === "6" ? "→ Insekt" : "→ Spinnentier", "lbl tiny")}
       <rect x="220" y="42" width="190" height="58" rx="10" fill="var(--surface)" stroke="${P.amber}" stroke-width="2"/>
       ${label(315, 68, "2 · Flügelmerkmal", "lbl small strong")}
       ${label(315, 88, s.wings === "keine" ? "ungeflügelt" : s.wings === "hart" ? "harte Deckflügel" : s.wings === "halb" ? "Halbdecken" : "1 Paar + Kölbchen", "lbl tiny")}
       <rect x="440" y="42" width="176" height="58" rx="10" fill="${valid ? P.green : P.red}" fill-opacity="0.18" stroke="${valid ? P.green : P.red}" stroke-width="2.2"/>
       ${label(528, 70, valid ? match!.name : "Kombination unplausibel", "lbl small strong")}
       ${label(528, 90, valid ? "Eindeutig bestimmt" : "Merkmale neu prüfen", "lbl tiny")}
       ${label(320, 152, valid ? match!.note : "Keines der vier Vergleichstiere vereint diese Merkmalskombination.", "lbl small")}`,
    );
  },
  readout: (s) => {
    const match = INSECT_KEY_SPECIES.find((sp) => sp.legs === s.legs && sp.wings === s.wings);
    return match
      ? `Bestimmungsergebnis: ${match.name} (${match.note}).`
      : "Diese Merkmalskombination passt auf keines der Beispieltiere – prüfe Beinzahl und Flügelbau gemeinsam.";
  },
};

export const wachstum: LabDef = {
  title: "Bakterienwachstum durch Zweiteilung",
  prompt: "Verändere Temperatur und Zeitspanne, um exponentielle Verdopplung und Überdauerung zu beobachten.",
  init: () => ({ temp: "20", hours: 0 }),
  controls: () => [
    choice("temp", "Umgebungstemperatur", [
      ["4", "4 °C (Kühlschrank)"],
      ["20", "20 °C (Raum)"],
      ["37", "37 °C (Optimum)"],
      ["80", "80 °C (Hitze)"],
    ]),
    range("hours", "Beobachtungsdauer", 0, 4, 1, (v) => `${fmtDe(v)} Std.`),
  ],
  goals: (s) => [
    { text: "Beobachte bei 37 °C nach 3 Stunden die exponentielle Zunahme.", met: s.temp === "37" && Number(s.hours) >= 3 },
    { text: "Vergleiche dies mit stark gebremster Teilung bei 4 °C nach 3 Stunden.", met: s.temp === "4" && Number(s.hours) >= 3 },
    { text: "Prüfe bei 80 °C das Verhalten von aktiven Zellen und Endosporen.", met: s.temp === "80" && Number(s.hours) >= 1 },
  ],
  draw: (s) => {
    const h = Number(s.hours);
    const genPerHour = s.temp === "4" ? 0.25 : s.temp === "20" ? 1 : s.temp === "37" ? 2 : 0;
    const cells = s.temp === "80" ? (h === 0 ? 100 : 0) : Math.round(100 * Math.pow(2, h * genPerHour));
    const maxCells = 100 * Math.pow(2, 8);
    const pts = [0, 1, 2, 3, 4]
      .filter((step) => step <= h)
      .map((step) => {
        const val = s.temp === "80" ? (step === 0 ? 100 : 0) : 100 * Math.pow(2, step * genPerHour);
        const x = 90 + step * 110;
        const y = 176 - Math.round((Math.min(val, maxCells) / maxCells) * 124);
        return `${x},${y}`;
      })
      .join(" ");
    return svg(
      640,
      220,
      `Bakterienzahl nach ${fmtDe(h)} Stunden bei ${s.temp} °C: ${fmtDe(cells)} aktive Zellen`,
      `${panel(6, 6, 628, 208)}
       ${label(24, 30, `Start: 100 Zellen · Temperatur: ${s.temp} °C · Aktuell: ${fmtDe(cells)} aktive Zellen`, "lbl small strong", "start")}
       <polyline points="90,48 90,176 550,176" stroke="${P.ink}" stroke-width="1.8" fill="none"/>
       ${pts ? `<polyline points="${pts}" stroke="${s.temp === "80" ? P.red : P.blue}" stroke-width="3" fill="none"/>` : ""}
       ${[0, 1, 2, 3, 4].map((step) => label(90 + step * 110, 198, `${step} h`, "lbl tiny")).join("")}
       ${s.temp === "80" && h >= 1 ? label(340, 108, "Aktive Zellen sterben ab — Bakteriensporen können überdauern!", "lbl small strong") : ""}`,
    );
  },
  readout: (s) => {
    const h = Number(s.hours);
    const genPerHour = s.temp === "4" ? 0.25 : s.temp === "20" ? 1 : s.temp === "37" ? 2 : 0;
    const cells = s.temp === "80" ? (h === 0 ? 100 : 0) : Math.round(100 * Math.pow(2, h * genPerHour));
    if (s.temp === "80" && h >= 1)
      return `Nach ${fmtDe(h)} Std. bei 80 °C sind alle aktiven Zellen abgetötet, aber Überdauerungsstadien (Endosporen) einiger Arten überleben und keimen beim Abkühlen wieder aus.`;
    return `Nach ${fmtDe(h)} Std. bei ${s.temp} °C ergeben sich im Modell rund ${fmtDe(cells)} aktive Bakterien (ungeschlechtliche Zweiteilung).`;
  },
};

export const bioreaktor: LabDef = {
  title: "Bioreaktor: Gärung, Zellatmung & Biogas",
  prompt: "Kombiniere Mikroorganismus und Sauerstoffangebot und beobachte Stoffwechselprodukte und Energie.",
  init: () => ({ org: "hefe", air: "aerob" }),
  controls: () => [
    choice("org", "Mikroorganismus", [
      ["hefe", "Backhefe"],
      ["milch", "Milchsäurebakterien"],
      ["methan", "Methanbildner"],
    ]),
    choice("air", "Bedingung im Tank", [
      ["aerob", "Mit Sauerstoff (aerob)"],
      ["anaerob", "Ohne Sauerstoff (anaerob)"],
    ]),
  ],
  goals: (s) => [
    { text: "Schalte Backhefe auf anaerob, um die alkoholische Gärung zu prüfen.", met: s.org === "hefe" && s.air === "anaerob" },
    { text: "Erzeuge mit Milchsäurebakterien ohne Sauerstoff Milchsäure.", met: s.org === "milch" && s.air === "anaerob" },
    { text: "Gewinne mit Methanbildnern unter Luftabschluss Biogas (Methan).", met: s.org === "methan" && s.air === "anaerob" },
  ],
  draw: (s) => {
    let bars: Array<[string, number, string]> = [];
    let schema = "";
    if (s.org === "hefe" && s.air === "aerob") {
      schema = "Traubenzucker + Sauerstoff → CO₂ + Wasser";
      bars = [["CO₂-Gas", 85, P.blue], ["Ethanol", 0, P.amber], ["Energie/Zelle", 95, P.green]];
    } else if (s.org === "hefe" && s.air === "anaerob") {
      schema = "Traubenzucker → Ethanol + CO₂";
      bars = [["CO₂-Gas", 55, P.blue], ["Ethanol", 70, P.amber], ["Energie/Zelle", 20, P.green]];
    } else if (s.org === "milch" && s.air === "anaerob") {
      schema = "Zucker → Milchsäure (pH sinkt)";
      bars = [["Milchsäure", 88, P.teal], ["Gasbildung", 0, P.blue], ["Energie/Zelle", 20, P.green]];
    } else if (s.org === "milch" && s.air === "aerob") {
      schema = "Geringe Gärung oder Hemmung je nach Stamm";
      bars = [["Milchsäure", 22, P.teal], ["CO₂-Gas", 18, P.blue], ["Energie/Zelle", 28, P.green]];
    } else if (s.org === "methan" && s.air === "anaerob") {
      schema = "Organische Reste → Methan + CO₂ (Biogas)";
      bars = [["Methan (CH₄)", 65, P.purple], ["CO₂-Gas", 35, P.blue], ["Energie/Zelle", 25, P.green]];
    } else {
      schema = "Störung: Sauerstoff vergiftet strenge Methanbildner!";
      bars = [["Methan (CH₄)", 0, P.purple], ["CO₂-Gas", 10, P.blue], ["Aktivität", 0, P.red]];
    }
    return svg(
      640,
      220,
      `Bioreaktor-Auswertung: ${schema}`,
      `${panel(6, 6, 628, 208)}
       ${label(28, 34, `Reaktionsschema: ${schema}`, "lbl small strong", "start")}
       ${bars
         .map(([name, val, col], i) => {
           const y = 72 + i * 44;
           const w = Math.round((val / 100) * 320);
           return `${label(28, y + 14, name, "lbl small", "start")}
             <rect x="190" y="${y}" width="320" height="20" rx="6" fill="var(--soft)"/>
             <rect x="190" y="${y}" width="${w}" height="20" rx="6" fill="${col}"/>
             ${label(526, y + 15, `${fmtDe(val)} %`, "lbl small strong", "start")}`;
         })
         .join("")}`,
    );
  },
  readout: (s) => {
    if (s.org === "methan" && s.air === "aerob")
      return "Fehlschlag im Biogasfermenter: Methanbildner sind streng anaerob und stellen bei Lufteinbruch die Methanproduktion sofort ein.";
    if (s.org === "hefe" && s.air === "aerob")
      return "Aerobe Zellatmung: Hefe gewinnt viel Energie, teilt sich rasch und lockert Brotteig mit CO₂ (kein Alkohol).";
    if (s.org === "hefe")
      return "Alkoholische Gärung ohne O₂: Hefe produziert Ethanol und CO₂ bei geringerer Energieausbeute.";
    if (s.org === "milch" && s.air === "anaerob")
      return "Milchsäuregärung: Ohne O₂ entsteht reine Milchsäure ohne Gas — ideal für Joghurt, Käse, Sauerkraut und Silage.";
    if (s.org === "methan")
      return "Anaerobe Biogaserzeugung: Methanbildner liefern brennbares Methan aus Reststoffen und Gülle.";
    return "Mit Luftzufuhr verlangsamt sich die reine Milchsäuregärung deutlich.";
  },
};

export const kuehlkette: LabDef = {
  title: "Lebensmittelhygiene & Kühlkette prüfen",
  prompt: "Steuere Lagertemperatur, Bretter-Trennung und Kerntemperatur beim Braten von rohem Geflügel.",
  init: () => ({ lagertemp: "22", brett: "gleich", garen: 55 }),
  controls: () => [
    choice("lagertemp", "Lagerung vor dem Kochen", [
      ["4", "4 °C (Kühlschrank)"],
      ["22", "22 °C (Küchentisch)"],
    ]),
    choice("brett", "Schneidebrett für Fleisch & Salat", [
      ["gleich", "Dasselbe Brett"],
      ["getrennt", "Getrennte Bretter"],
    ]),
    range("garen", "Kerntemperatur beim Braten", 55, 75, 10, (v) => `${fmtDe(v)} °C`),
  ],
  goals: (s) => [
    { text: "Unterbrich die Übertragung auf den Salat durch getrennte Bretter.", met: s.brett === "getrennt" },
    { text: "Senke die Lagertemperatur auf 4 °C, um das Wachstum zu bremsen.", met: s.lagertemp === "4" },
    { text: "Erreiche eine sichere Gesamtzubereitung (4 °C, getrennt, 75 °C Kern).", met: s.lagertemp === "4" && s.brett === "getrennt" && Number(s.garen) === 75 },
  ],
  draw: (s) => {
    const tempRisk = s.lagertemp === "22" ? 45 : 8;
    const crossRisk = s.brett === "gleich" ? 40 : 0;
    const heatRisk = Number(s.garen) < 70 ? 35 : 0;
    const total = Math.min(100, tempRisk + crossRisk + heatRisk);
    const barCol = total <= 10 ? P.green : total <= 50 ? P.amber : P.red;
    return svg(
      640,
      210,
      `Hygienebewertung: Gesamtrisiko ${fmtDe(total)} Prozent`,
      `${panel(6, 6, 628, 198)}
       ${label(28, 34, "Keimbelastungs- und Infektionsrisiko am Teller", "lbl small strong", "start")}
       <rect x="28" y="54" width="560" height="26" rx="8" fill="var(--soft)"/>
       <rect x="28" y="54" width="${Math.round((total / 100) * 560)}" height="26" rx="8" fill="${barCol}"/>
       ${label(28, 114, `• Lagerung (${s.lagertemp} °C): ${s.lagertemp === "4" ? "Vermehrung stark gebremst" : "rasche Zellteilung"}`, "lbl small", "start")}
       ${label(28, 144, `• Arbeitsfläche: ${s.brett === "getrennt" ? "keine Kreuzkontamination auf Rohkost" : "Keime wandern direkt auf den Salat!"}`, "lbl small", "start")}
       ${label(28, 174, `• Erhitzen (${fmtDe(Number(s.garen))} °C): ${Number(s.garen) >= 70 ? "aktive Erreger im Fleisch abgetötet" : "unter 70 °C überleben Keime im Kern"}`, "lbl small", "start")}`,
    );
  },
  readout: (s) => {
    if (s.lagertemp === "4" && s.brett === "getrennt" && Number(s.garen) >= 70)
      return "Vorbildliche Küchenhygiene: Lückenlose Kühlung (4 °C), getrennte Bretter und 75 °C Kerntemperatur schützen zuverlässig.";
    return `Noch offene Risikopunkte (Lagerung ${s.lagertemp} °C, Bretter ${s.brett}, Kern ${fmtDe(Number(s.garen))} °C) erhöhen die Keimzahl deutlich.`;
  },
};

const PRESERVE_DATA: Record<string, { name: string; months: number; vitamins: number; spores: string; quality: string }> = {
  kuehl: { name: "Kühlen (5 °C)", months: 1, vitamins: 92, spores: "bleiben aktivierbar", quality: "frischer Geschmack, kurze Haltbarkeit" },
  tief: { name: "Tiefgefrieren (−18 °C)", months: 10, vitamins: 84, spores: "überleben in Ruhe", quality: "hoher Vitaminerhalt, braucht Dauerstrom" },
  past: { name: "Pasteurisieren (75 °C)", months: 1, vitamins: 82, spores: "überleben teilweise", quality: "frisch, nach Öffnung kühlpflichtig" },
  steril: { name: "Sterilisieren (>120 °C)", months: 18, vitamins: 52, spores: "inaktiviert", quality: "monatelang ungekühlt, Kochgeschmack" },
  trocken: { name: "Trocknen", months: 12, vitamins: 64, spores: "gehemmt (kein Wasser)", quality: "leicht und fest, Konsistenz stark verändert" },
};

export const konservierung: LabDef = {
  title: "Konservierungsverfahren vergleichen",
  prompt: "Wähle verschiedene Methoden und vergleiche Haltbarkeitsdauer, Vitaminerhalt und Wirkung auf Sporen.",
  init: () => ({ mode: "kuehl" }),
  controls: () => [
    choice("mode", "Verfahren", [
      ["kuehl", "Kühlen (5 °C)"],
      ["tief", "Tiefgefrieren (−18 °C)"],
      ["past", "Pasteurisieren (75 °C)"],
      ["steril", "Sterilisieren (>120 °C)"],
      ["trocken", "Trocknen"],
    ]),
  ],
  goals: (s) => [
    { text: "Finde ein Verfahren mit >80 % Vitaminerhalt und mindestens 6 Monaten Haltbarkeit.", met: s.mode === "tief" },
    { text: "Prüfe, welches Wärmeverfahren auch Sporen zuverlässig inaktiviert.", met: s.mode === "steril" },
    { text: "Untersuche Wasserentzug ohne Strombedarf bei Lagerung.", met: s.mode === "trocken" },
  ],
  draw: (s) => {
    const d = PRESERVE_DATA[String(s.mode)] ?? PRESERVE_DATA.kuehl;
    const unit = d.months === 1 ? "Monat" : "Monate";
    const wDur = Math.round((d.months / 18) * 340);
    const wVit = Math.round((d.vitamins / 100) * 340);
    return svg(
      640,
      215,
      `${d.name}: Haltbarkeit ${fmtDe(d.months)} ${unit}, Vitaminerhalt ${fmtDe(d.vitamins)} Prozent`,
      `${panel(6, 6, 628, 203)}
       ${label(28, 34, d.name, "lbl small strong", "start")}
       ${label(28, 76, "Haltbarkeit", "lbl small", "start")}
       <rect x="170" y="60" width="340" height="20" rx="6" fill="var(--soft)"/>
       <rect x="170" y="60" width="${wDur}" height="20" rx="6" fill="${P.blue}"/>
       ${label(524, 75, `${fmtDe(d.months)} Mon.`, "lbl small strong", "start")}
       ${label(28, 118, "Vitaminerhalt", "lbl small", "start")}
       <rect x="170" y="102" width="340" height="20" rx="6" fill="var(--soft)"/>
       <rect x="170" y="102" width="${wVit}" height="20" rx="6" fill="${P.green}"/>
       ${label(524, 117, `${fmtDe(d.vitamins)} %`, "lbl small strong", "start")}
       ${label(28, 160, `Sporenstatus: ${d.spores}`, "lbl small", "start")}
       ${label(28, 186, `Qualitätswirkung: ${d.quality}`, "lbl tiny muted", "start")}`,
    );
  },
  readout: (s) => {
    const d = PRESERVE_DATA[String(s.mode)] ?? PRESERVE_DATA.kuehl;
    const unit = d.months === 1 ? "Monat" : "Monate";
    return `${d.name}: ca. ${fmtDe(d.months)} ${unit} haltbar, rund ${fmtDe(d.vitamins)} % Vitaminerhalt; Sporen ${d.spores} (${d.quality}).`;
  },
};
