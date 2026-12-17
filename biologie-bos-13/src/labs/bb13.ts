import { esc } from "../workshop";
import { choice, fmtDe, range, type LabDef, type LabState } from "./core";
import { cycleLevels, renderLabScene, type LabSceneKind } from "./scenes";

const svg = (
  scene: LabSceneKind,
  title: string,
  detail: string,
  bars: Array<[string, number, string]>,
  suppressed = false,
) =>
  `<svg class="figure-svg lab-visual" viewBox="0 0 920 300" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="904" height="284" rx="18" class="panel-bg"/>
    <text x="28" y="34" class="lbl strong">${esc(title)}</text>
    <text x="28" y="56" class="lbl tiny muted">${esc(detail)}</text>
    <g class="lab-scene" data-lab-scene="${scene}" transform="translate(18 72)">${renderLabScene(scene, bars, suppressed)}</g>
    <line x1="462" y1="70" x2="462" y2="280" class="guide"/>
    ${bars
      .map(([label, value, color], index) => {
        const y = 92 + index * 58;
        const clamped = Math.max(0, Math.min(100, value));
        return `<text x="490" y="${y + 15}" class="lbl tiny">${esc(label)}</text>
          <rect x="490" y="${y + 23}" width="310" height="20" rx="10" fill="var(--soft)"/>
          <rect class="lab-value-bar" x="490" y="${y + 23}" width="${clamped * 3.1}" height="20" rx="10" fill="${color}"/>
          <text x="816" y="${y + 38}" class="lbl tiny strong">${scene === "antibiotika" ? (clamped ? "ja" : "nein") : `${fmtDe(clamped, scene === "hardy_weinberg" ? 1 : 0)} %`}</text>`;
      })
      .join("")}
  </svg>`;

const num = (state: LabState, key: string, fallback: number) =>
  typeof state[key] === "number" ? Number(state[key]) : fallback;

/* 1. LB 1: Versuchsdesign */
export const versuchsdesign: LabDef = {
  title: "Versuchsdesign und Messfehleranalyse",
  prompt: "Stelle Variablenkontrolle, Gerätekalibrierung und Parallelen ein. Prüfe, wann deine Messreihe valide wird.",
  init: () => ({ variablen: "zwei", kalibriert: "nein", parallelen: 1 }),
  controls: () => [
    choice("variablen", "Geänderte Einflussgrößen", [["zwei", "2 zugleich"], ["eine", "genau 1 UV"]]),
    choice("kalibriert", "Messgerät kalibriert", [["nein", "unkalibriert"], ["ja", "kalibriert"]]),
    range("parallelen", "Wiederholungen (n)", 1, 5, 1, (v) => fmtDe(v)),
  ],
  goals: (s) => [
    { text: "Isoliere genau eine unabhängige Variable (UV).", met: s.variablen === "eine" },
    { text: "Beseitige den systematischen Fehler durch Kalibrierung.", met: s.kalibriert === "ja" },
    { text: "Senke den zufälligen Fehler mit mindestens 4 Wiederholungen.", met: num(s, "parallelen", 1) >= 4 },
  ],
  draw: (s) => {
    const ctrl = s.variablen === "eine" ? 90 : 30;
    const valid = (s.variablen === "eine" ? 40 : 10) + (s.kalibriert === "ja" ? 35 : 5) + num(s, "parallelen", 1) * 5;
    return svg("versuchsdesign", "Validität einer Messreihe", `Variablen: ${s.variablen} · Kalibrierung: ${s.kalibriert} · n = ${s.parallelen}.`, [
      ["Variablenkontrolle", ctrl, "var(--f-teal)"],
      ["Gesamtvalidität", Math.min(100, valid), "var(--f-amber)"],
    ]);
  },
  readout: (s) =>
    `Mit ${s.variablen === "eine" ? "genau einer veränderten Variable" : "zwei vermischten Variablen"}, ${s.kalibriert === "ja" ? "kalibriertem Gerät" : "systematischem Kalibrierfehler"} und n = ${s.parallelen} Wiederholungen ist die Aussagekraft ${s.variablen === "eine" && s.kalibriert === "ja" && num(s, "parallelen", 1) >= 4 ? "hoch und belastbar" : "noch eingeschränkt"}.`,
};

/* 2. LB 2: Ruhepotenzial */
export const ruhepotenzial: LabDef = {
  title: "Ruhepotenzial und Na⁺/K⁺-Pumpe",
  prompt: "Verändere K⁺-Permeabilität, Na⁺-Leckstrom und ATP-Zufuhr der Na⁺/K⁺-Pumpe. Beobachte das Membranpotenzial.",
  init: () => ({ kLeck: "hoch", naLeck: "gering", pumpe: "an" }),
  controls: () => [
    choice("kLeck", "K⁺-Leckkanäle", [["hoch", "offen (normal)"], ["gering", "blockiert"]]),
    choice("naLeck", "Na⁺-Leckstrom", [["gering", "gering (normal)"], ["hoch", "stark erhöht"]]),
    choice("pumpe", "Na⁺/K⁺-Pumpe (ATP)", [["an", "aktiv (ATP)"], ["aus", "gestoppt (kein ATP)"]]),
  ],
  goals: (s) => [
    { text: "Untersuche, was bei blockierten K⁺-Leckkanälen geschieht.", met: s.kLeck === "gering" },
    { text: "Simuliere einen stark erhöhten Na⁺-Leckstrom.", met: s.naLeck === "hoch" },
    { text: "Beobachte den langfristigen Effekt eines ATP-Ausfalls der Na⁺/K⁺-Pumpe.", met: s.pumpe === "aus" },
  ],
  draw: (s) => {
    const potMv = s.pumpe === "aus" ? -15 : s.kLeck === "gering" ? -28 : s.naLeck === "hoch" ? -42 : -70;
    const polPct = Math.round((Math.abs(potMv) / 85) * 100);
    const kOut = s.kLeck === "hoch" ? 84 : 18;
    const pumpAct = s.pumpe === "an" ? 88 : 0;
    return svg("ruhepotenzial", "Ruhemembran eines Neurons", `Membranpotenzial: ${fmtDe(potMv)} mV · Pumpe ${s.pumpe}.`, [
      ["K⁺-Ausstrom (passiv)", kOut, "var(--f-green)"],
      ["Polarisierung (|U|)", polPct, "var(--f-blue)"],
      ["Na⁺/K⁺-Pumpenleistung", pumpAct, "var(--f-purple)"],
    ]);
  },
  readout: (s) => {
    const pot = s.pumpe === "aus" ? "−15 mV (Gradienten brechen langfristig zusammen)" : s.kLeck === "gering" ? "−28 mV (zu wenig K⁺-Ausstrom)" : s.naLeck === "hoch" ? "−42 mV (starke Depolarisation durch Na⁺-Einstrom)" : "−70 mV (stabiles Ruhepotenzial)";
    return `Membranpotenzial: ${pot}.`;
  },
};

/* 3. LB 2: Aktionspotenzial & Frequenzcodierung */
export const aktionspotenzial: LabDef = {
  title: "Aktionspotenzial und Frequenzcodierung",
  prompt: "Steigere die Reizstärke über die Schwelle (−50 mV) und prüfe die Auswirkung auf Amplitude, Frequenz und Adaptation.",
  init: () => ({ reiz: 20, adaptation: "aus" }),
  controls: () => [
    range("reiz", "Reizstärke (rel.)", 0, 100, 20, (v) => `${fmtDe(v)} %`),
    choice("adaptation", "Dauerreiz-Adaptation", [["aus", "Beginn des Reizes"], ["an", "anhaltender Dauerreiz"]]),
  ],
  goals: (s) => [
    { text: "Prüfe das Ausbleiben eines AP bei Reizstärke 0 %.", met: num(s, "reiz", 20) === 0 },
    { text: "Erzeuge hohe Impulsfrequenz bei starkem Reiz (≥ 80 %).", met: num(s, "reiz", 20) >= 80 && s.adaptation === "aus" },
    { text: "Beobachte die Frequenzabnahme bei Reizadaptation.", met: num(s, "reiz", 20) >= 60 && s.adaptation === "an" },
  ],
  draw: (s) => {
    const r = num(s, "reiz", 20);
    const supra = r >= 40;
    const amp = supra ? 100 : 0;
    const rawFreq = supra ? Math.min(96, 28 + (r - 40) * 1.1) : 0;
    const freq = s.adaptation === "an" ? Math.round(rawFreq * 0.45) : Math.round(rawFreq);
    return svg("aktionspotenzial", "Alles-oder-nichts & Frequenzcodierung", supra ? `Überschwellig: konstante Spitze +30 mV, Frequenz ${freq} %` : "Unterschwellig: unter −50 mV entsteht kein Aktionspotenzial.", [
      ["AP-Amplitude (konstant)", amp, "var(--f-blue)"],
      ["AP-Frequenz (Hz rel.)", freq, "var(--f-red)"],
    ]);
  },
  readout: (s) => {
    const r = num(s, "reiz", 20);
    if (r < 40) return `Bei ${r} % Reizstärke bleibt die Depolarisation unter −50 mV — nach dem Alles-oder-nichts-Prinzip entsteht kein Aktionspotenzial.`;
    return `Bei ${r} % Reizstärke feuert das Axon konstante +30 mV-Impulse; ${s.adaptation === "an" ? "durch Reizadaptation sinkt die Impulsfrequenz trotz fortdauerndem Reiz deutlich ab" : "eine höhere Reizstärke steigert gezielt die Impulsfrequenz"}.`;
  },
};

/* 4. LB 2: Erregungsleitung */
export const erregungsleitung: LabDef = {
  title: "Kontinuierliche vs. saltatorische Erregungsleitung",
  prompt: "Vergleiche marklose und myelinisierte Axone bei kleinem und großem Durchmesser hinsichtlich Tempo und ATP-Verbrauch.",
  init: () => ({ myelin: "nein", durchmesser: "klein" }),
  controls: () => [
    choice("myelin", "Myelinscheide", [["nein", "marklos"], ["ja", "myelinisiert"]]),
    choice("durchmesser", "Axondurchmesser", [["klein", "dünn (15 µm)"], ["gross", "Riesenaxon (500 µm)"]]),
  ],
  goals: (s) => [
    { text: "Teste ein markloses Riesenaxon (wie beim Tintenfisch).", met: s.myelin === "nein" && s.durchmesser === "gross" },
    { text: "Aktiviere saltatorische Leitung an einer dünnen Wirbeltierfaser.", met: s.myelin === "ja" && s.durchmesser === "klein" },
    { text: "Erreiche maximale Leitungsgeschwindigkeit (myelinisiert + dick).", met: s.myelin === "ja" && s.durchmesser === "gross" },
  ],
  draw: (s) => {
    const speedMs = s.myelin === "ja" ? (s.durchmesser === "gross" ? 120 : 90) : s.durchmesser === "gross" ? 25 : 2;
    const speedPct = Math.round((speedMs / 120) * 100);
    const atpPct = s.myelin === "ja" ? (s.durchmesser === "gross" ? 24 : 14) : s.durchmesser === "gross" ? 96 : 68;
    return svg("erregungsleitung", "Leitungsgeschwindigkeit und Energiebedarf", `${s.myelin === "ja" ? "Saltatorisch" : "Kontinuierlich"} · Tempo ca. ${fmtDe(speedMs)} m/s.`, [
      ["Geschwindigkeit (rel. zu 120 m/s)", speedPct, "var(--f-green)"],
      ["ATP-Bedarf pro Meter", atpPct, "var(--f-red)"],
    ]);
  },
  readout: (s) =>
    `${s.myelin === "ja" ? "Mit Myelinscheide springt die Erregung saltatorisch von Schnürring zu Schnürring" : "Ohne Myelinscheide wandert die Erregung kontinuierlich"}: Tempo ca. ${s.myelin === "ja" ? (s.durchmesser === "gross" ? "120 m/s" : "90 m/s") : s.durchmesser === "gross" ? "25 m/s (hoher Platz- und ATP-Bedarf)" : "2 m/s"}.`,
};

/* 5. LB 2: Synaptische Verrechnung */
export const synapse: LabDef = {
  title: "EPSP/IPSP-Verrechnung und Synapsengifte",
  prompt: "Kombiniere erregende (EPSP) und hemmende (IPSP) Eingänge und teste die Wirkung von Curare.",
  init: () => ({ epsp: 1, ipsp: 0, gift: "keins" }),
  controls: () => [
    range("epsp", "Erregende Eingänge (je +10 mV)", 0, 4, 1, (v) => fmtDe(v)),
    range("ipsp", "Hemmende Eingänge (je −10 mV)", 0, 2, 1, (v) => fmtDe(v)),
    choice("gift", "Fremdstoff an Rezeptor", [["keins", "normal"], ["curare", "Curare (Rezeptorblock)"]]),
  ],
  goals: (s) => [
    { text: "Löse durch räumliche Summation (≥ 2 EPSP ohne Hemmung) ein AP aus.", met: num(s, "epsp", 1) >= 2 && num(s, "ipsp", 0) === 0 && s.gift === "keins" },
    { text: "Unterdrücke zwei EPSP durch mindestens ein hemmendes IPSP.", met: num(s, "epsp", 1) === 2 && num(s, "ipsp", 0) >= 1 && s.gift === "keins" },
    { text: "Blockiere die Signalübertragung mit Curare.", met: s.gift === "curare" && num(s, "epsp", 1) >= 2 },
  ],
  draw: (s) => {
    const e = s.gift === "curare" ? 0 : num(s, "epsp", 1) * 10;
    const i = num(s, "ipsp", 0) * 10;
    const pot = -70 + e - i;
    const sumPct = Math.max(0, Math.min(100, Math.round(((pot + 90) / 60) * 100)));
    return svg("synapse", "Verrechnung am Axonhügel", `Potenzial: ${fmtDe(pot)} mV (Schwelle −50 mV) · Gift: ${s.gift}.`, [
      ["Depolarisationsgrad", sumPct, pot >= -50 ? "var(--f-green)" : "var(--f-amber)"],
      ["Hemmanteil (IPSP/Block)", Math.min(100, i * 3 + (s.gift === "curare" ? 60 : 0)), "var(--f-red)"],
    ]);
  },
  readout: (s) => {
    if (s.gift === "curare") return "Curare blockiert die postsynaptischen ACh-Rezeptoren kompetitiv — trotz Reizung bleibt die Depolarisation aus (schlaffe Lähmung).";
    const pot = -70 + num(s, "epsp", 1) * 10 - num(s, "ipsp", 0) * 10;
    return `Am Axonhügel ergibt die Summation ${fmtDe(pot)} mV — ${pot >= -50 ? "der Schwellenwert (−50 mV) ist erreicht, das Neuron feuert ein Aktionspotenzial" : "der Schwellenwert (−50 mV) wird nicht erreicht"}.`;
  },
};

/* 6. LB 2 (S): Muskelkontraktion */
export const muskelkontraktion: LabDef = {
  title: "Gleitfilamenttheorie und Querbrückenzyklus",
  prompt: "Steuere Ca²⁺-Freisetzung aus dem SR und ATP-Verfügbarkeit. Prüfe normale Kontraktion, Ruhe und Totenstarre.",
  init: () => ({ ca: "niedrig", atp: "vorhanden" }),
  controls: () => [
    choice("ca", "Ca²⁺ im Zellplasma", [["niedrig", "niedrig (Ruhe)"], ["hoch", "hoch (erregt)"]]),
    choice("atp", "ATP-Vorrat", [["vorhanden", "ATP vorhanden"], ["leer", "kein ATP"]]),
  ],
  goals: (s) => [
    { text: "Löse eine aktive Muskelkontraktion mit Ca²⁺ und ATP aus.", met: s.ca === "hoch" && s.atp === "vorhanden" },
    { text: "Erzeuge eine Totenstarre (Ca²⁺ hoch, kein ATP zum Lösen).", met: s.ca === "hoch" && s.atp === "leer" },
    { text: "Prüfe den Zustand ohne Ca²⁺ und ohne ATP.", met: s.ca === "niedrig" && s.atp === "leer" },
  ],
  draw: (s) => {
    const overlap = s.ca === "hoch" ? (s.atp === "vorhanden" ? 88 : 74) : 24;
    const cycle = s.ca === "hoch" && s.atp === "vorhanden" ? 92 : 0;
    return svg("muskelkontraktion", "Sarkomer: Aktin, Myosin, Ca²⁺ & ATP", `Ca²⁺: ${s.ca} · ATP: ${s.atp}.`, [
      ["Filament-Überlappung", overlap, "var(--f-blue)"],
      ["Aktiver Querbrückenzyklus", cycle, "var(--f-green)"],
    ]);
  },
  readout: (s) =>
    s.ca === "hoch" && s.atp === "vorhanden"
      ? "Ca²⁺ gibt die Aktin-Bindungsstellen frei und ATP ermöglicht wiederholte Kraftschläge und das Lösen der Querbrücken — das Sarkomer verkürzt sich aktiv."
      : s.ca === "hoch" && s.atp === "leer"
        ? "Ca²⁺ legt die Bindungsstellen frei, doch ohne ATP lösen sich die Myosinköpfchen nicht mehr vom Aktin — der Muskel versteift (Totenstarre)."
        : "Ohne Ca²⁺ blockiert Tropomyosin die Aktin-Bindungsstellen; der Muskel bleibt entspannt.",
};

/* 7. LB 2 (ABU, GH): Auge & Kontrast */
export const auge_kontrast: LabDef = {
  title: "Phototransduktion und laterale Hemmung",
  prompt: "Variiere Lichteinfall und laterale Hemmung der Horizontalzellen. Beobachte Stäbchenpotenzial und Kantenkontrast.",
  init: () => ({ licht: "dunkel", hemmung: "aus" }),
  controls: () => [
    choice("licht", "Belichtung", [["dunkel", "Dunkelheit"], ["hell", "Helles Licht"]]),
    choice("hemmung", "Laterale Hemmung", [["aus", "aus (Schema)"], ["an", "aktiv (Netzhaut)"]]),
  ],
  goals: (s) => [
    { text: "Schalte Licht ein und beobachte die Hyperpolarisation im Stäbchen.", met: s.licht === "hell" },
    { text: "Aktiviere die laterale Hemmung an einer Hell-Dunkel-Kante.", met: s.hemmung === "an" },
    { text: "Erreiche maximale Kantenverschärfung bei Licht mit lateraler Hemmung.", met: s.licht === "hell" && s.hemmung === "an" },
  ],
  draw: (s) => {
    const hyper = s.licht === "hell" ? 90 : 20;
    const contrast = s.licht === "hell" ? (s.hemmung === "an" ? 94 : 52) : 18;
    return svg("auge_kontrast", "Netzhaut-Verarbeitung", `Licht: ${s.licht} · Laterale Hemmung: ${s.hemmung}.`, [
      ["Stäbchen-Hyperpolarisation", hyper, "var(--f-purple)"],
      ["Wahrgenommener Kantenkontrast", contrast, "var(--f-green)"],
    ]);
  },
  readout: (s) =>
    `${s.licht === "hell" ? "Photonen bauen cGMP ab, schließen Na⁺-Kanäle und hyperpolarisieren die Stäbchen bis −70 mV" : "Im Dunkeln fließt der cGMP-abhängige Na⁺-Dunkelstrom (ca. −40 mV)"}; ${s.hemmung === "an" ? "Horizontalzellen verschärfen Hell-Dunkel-Kanten deutlich" : "ohne laterale Hemmung bleibt die Kante weicher"}.`,
};

/* 8. LB 2 (GH): Sehschärfe & Korrektur */
export const sehschaerfe: LabDef = {
  title: "Fehlsichtigkeit und optische Korrektur",
  prompt: "Wähle eine Fehlsichtigkeit und teste die passende Korrekturlinse für ein scharfes Netzhautbild.",
  init: () => ({ auge: "normal", linse: "keine" }),
  controls: () => [
    choice("auge", "Augapfelbau", [["normal", "normalsichtig"], ["myopie", "Myopie (zu lang)"], ["hyperopie", "Hyperopie (zu kurz)"]]),
    choice("linse", "Korrekturlinse", [["keine", "ohne Brille"], ["konkav", "Zerstreuungslinse (−)"], ["konvex", "Sammellinse (+)"]]),
  ],
  goals: (s) => [
    { text: "Stelle eine unkorrigierte Kurzsichtigkeit (Myopie) dar.", met: s.auge === "myopie" && s.linse === "keine" },
    { text: "Korrigiere die Myopie scharf mit der passenden Linse.", met: s.auge === "myopie" && s.linse === "konkav" },
    { text: "Korrigiere die Weitsichtigkeit (Hyperopie) scharf auf die Netzhaut.", met: s.auge === "hyperopie" && s.linse === "konvex" },
  ],
  draw: (s) => {
    const base = s.auge === "myopie" ? 24 : s.auge === "hyperopie" ? 76 : 50;
    const shift = s.linse === "konkav" ? 26 : s.linse === "konvex" ? -26 : 0;
    const pos = Math.max(10, Math.min(90, base + shift));
    const sharp = Math.max(10, 100 - Math.abs(pos - 50) * 2.5);
    return svg("sehschaerfe", "Bildlage im Auge", `Auge: ${s.auge} · Linse: ${s.linse}.`, [
      ["Brennpunktlage (50 % = Retina)", pos, "var(--f-blue)"],
      ["Sehschärfe", sharp, sharp >= 90 ? "var(--f-green)" : "var(--f-red)"],
    ]);
  },
  readout: (s) =>
    s.auge === "myopie" && s.linse === "konkav"
      ? "Die konkave Zerstreuungslinse verschiebt den Brennpunkt zurück exakt auf die Netzhaut — scharfes Fernsehen."
      : s.auge === "hyperopie" && s.linse === "konvex"
        ? "Die konvexe Sammellinse erhöht die Brechkraft und holt den Brennpunkt auf die Netzhaut vor — scharfes Bild."
        : s.auge === "normal" && s.linse === "keine"
          ? "Im normalsichtigen Auge liegt der Brennpunkt bereits exakt auf der Netzhaut."
          : "Die Bildlage verfehlt die Netzhaut — das Bild erscheint unscharf.",
};

/* 9. LB 3 (ABU, GH): Blutzucker & Diabetes */
export const blutzucker: LabDef = {
  title: "Blutzucker-Regelkreis bei Gesunden und Diabetes",
  prompt: "Simuliere Nüchternzustand oder Mahlzeit bei normaler Regulation, Diabetes Typ 1 und Diabetes Typ 2.",
  init: () => ({ zustand: "nuechtern", typ: "gesund" }),
  controls: () => [
    choice("zustand", "Stoffwechselsituation", [["nuechtern", "nüchtern"], ["mahlzeit", "nach Mahlzeit"]]),
    choice("typ", "Regulationstyp", [["gesund", "gesund"], ["typ1", "Diabetes Typ 1"], ["typ2", "Diabetes Typ 2"]]),
  ],
  goals: (s) => [
    { text: "Beobachte die normale Insulinantwort nach einer Mahlzeit.", met: s.zustand === "mahlzeit" && s.typ === "gesund" },
    { text: "Untersuche den absoluten Insulinmangel bei Typ 1 nach Mahlzeit.", met: s.zustand === "mahlzeit" && s.typ === "typ1" },
    { text: "Prüfe die verminderte Insulinwirkung (Resistenz) bei Typ 2.", met: s.zustand === "mahlzeit" && s.typ === "typ2" },
  ],
  draw: (s) => {
    const sugar = s.zustand === "nuechtern" ? (s.typ === "gesund" ? 32 : 56) : s.typ === "gesund" ? 44 : s.typ === "typ1" ? 94 : 78;
    const insulin = s.typ === "typ1" ? 4 : s.typ === "typ2" ? 34 : s.zustand === "mahlzeit" ? 86 : 36;
    return svg("blutzucker", "Glukosespiegel und Insulinwirkung", `Situation: ${s.zustand} · Typ: ${s.typ}.`, [
      ["Blutzuckerbelastung", sugar, sugar > 65 ? "var(--f-red)" : "var(--f-green)"],
      ["Effektive Insulinwirkung", insulin, "var(--f-blue)"],
    ]);
  },
  readout: (s) =>
    s.typ === "typ1"
      ? "Bei Typ 1 fehlen funktionsfähige β-Zellen: Es wird praktisch kein Insulin gebildet, der Blutzucker steigt stark an und erfordert Insulingabe."
      : s.typ === "typ2"
        ? "Bei Typ 2 reagieren Zielzellen insulinresistent: Trotz körpereigener Ausschüttung bleibt der Blutzucker erhöht; Bewegung und Ernährung verbessern die Sensitivität."
        : `Im gesunden Regelkreis hält ${s.zustand === "mahlzeit" ? "verstärkt ausgeschüttetes Insulin" : "das Gleichgewicht aus Insulin und Glukagon"} den Blutzucker sicher im Sollbereich.`,
};

/* 10. LB 3 (GH): Weiblicher Zyklus */
export const zyklus: LabDef = {
  title: "Hormone im Menstruationszyklus",
  prompt: "Vergleiche den LH-Peak mit und ohne Kombinationspille. Der vereinfachte 28-Tage-Zyklus dient nur als Modell. Die Tage können individuell stark variieren.",
  init: () => ({ tag: 4, pille: "aus" }),
  controls: () => [
    range("tag", "Zyklustag", 1, 28, 1, (v) => `Tag ${fmtDe(v)}`),
    choice("pille", "Hormonelle Verhütung", [["aus", "natürlicher Zyklus"], ["an", "Kombinationspille"]]),
  ],
  goals: (s) => [
    { text: "Finde den LH-Peak im Modellzyklus (Tag 13).", met: num(s, "tag", 4) === 13 && s.pille === "aus" },
    { text: "Beobachte die Progesteron-Dominanz in der Lutealphase (Tag 19–25).", met: num(s, "tag", 4) >= 19 && num(s, "tag", 4) <= 25 && s.pille === "aus" },
    { text: "Prüfe, wie die Kombinationspille den LH-Peak an Tag 13 unterdrückt.", met: num(s, "tag", 4) === 13 && s.pille === "an" },
  ],
  draw: (s) => {
    const d = num(s, "tag", 4);
    const suppressed = s.pille === "an";
    const { lh, progesterone } = cycleLevels(d, suppressed);
    return svg("zyklus", "LH und körpereigenes Progesteron", `Tag ${d} · ${suppressed ? "Kombinationspille" : "natürlicher Zyklus"} · keine Vorhersage fruchtbarer Tage`, [
      ["Zyklusfortschritt", (d / 28) * 100, "var(--f-blue)"],
      ["LH (relativ zum Modellmaximum)", lh, "var(--f-red)"],
      ["Progesteron (relativ zum Modellmaximum)", progesterone, "var(--f-purple)"],
    ], suppressed);
  },
  readout: (s) => {
    const d = num(s, "tag", 4);
    if (s.pille === "an") return `An Tag ${d} unterdrückt die negative Rückkopplung der Pille FSH und LH-Peak — es reift kein Follikel aus und der Eisprung bleibt aus.`;
    if (d <= 5) return `Tag ${d} (Menstruation, frühe Follikelphase): Niedrige Östrogen- und Progesteronwerte; FSH startet die nächste Follikelreifung.`;
    if (d < 10) return `Tag ${d} (Follikelphase): Unter FSH-Einfluss reift ein Follikel heran; steigendes Östrogen baut die Gebärmutterschleimhaut neu auf, Progesteron bleibt niedrig.`;
    if (d <= 15) return `Tag ${d} (fruchtbares Fenster um den Eisprung): Hohes Östrogen löst den LH-Peak aus; Spermienüberlebenszeit macht diese Tage besonders fruchtbar.`;
    if (d <= 25) return `Tag ${d} (Lutealphase): Der Gelbkörper bildet Progesteron, bereitet die Schleimhaut vor und hemmt FSH/LH.`;
    return `Tag ${d} (späte Lutealphase): Ohne Befruchtung bildet sich der Gelbkörper zurück; Progesteron und Östrogen fallen ab und leiten die nächste Menstruation ein.`;
  },
};

/* 11. LB 4 (ABU, S): Artbildung */
export const artbildung: LabDef = {
  title: "Selektion, Gendrift und geografische Isolation",
  prompt: "Verändere Selektionsdruck, geografische Trennung und Generationenzahl, um Artabspaltung zu verfolgen.",
  init: () => ({ umwelt: "gleich", barriere: "offen", gen: 1 }),
  controls: () => [
    choice("umwelt", "Umwelt in Teilgebiet B", [["gleich", "gleich wie A"], ["anders", "andere Nische"]]),
    choice("barriere", "Geografische Barriere", [["offen", "Genfluss offen"], ["getrennt", "kein Genfluss"]]),
    range("gen", "Generationen (× 100)", 1, 5, 1, (v) => fmtDe(v * 100)),
  ],
  goals: (s) => [
    { text: "Unterbrich den Genfluss durch eine geografische Barriere.", met: s.barriere === "getrennt" },
    { text: "Lasse unterschiedliche Selektionsdrücke in Teilgebiet B wirken.", met: s.umwelt === "anders" && s.barriere === "getrennt" },
    { text: "Verfolge die reproduktive Trennung bis 500 Generationen.", met: num(s, "gen", 1) === 5 && s.umwelt === "anders" && s.barriere === "getrennt" },
  ],
  draw: (s) => {
    const g = num(s, "gen", 1);
    const bAllele = s.umwelt === "anders" && s.barriere === "getrennt" ? Math.min(92, 22 + g * 14) : 34;
    const aAllele = 100 - bAllele;
    const split = s.barriere === "getrennt" ? Math.min(96, g * (s.umwelt === "anders" ? 19 : 11)) : 8;
    return svg("artbildung", "Allopatrische Artbildung", `Nach ${g * 100} Generationen · Barriere ${s.barriere}.`, [
      ["Ursprungsvariante A", aAllele, "var(--f-amber)"],
      ["Angepasste Variante B", bAllele, "var(--f-blue)"],
      ["Genetische Trennung", split, "var(--f-green)"],
    ]);
  },
  readout: (s) =>
    s.barriere === "getrennt"
      ? `Ohne Genfluss entwickeln sich beide Teilpopulationen ${s.umwelt === "anders" ? "durch unterschiedliche Selektion besonders rasch" : "vor allem durch Gendrift und Mutationen"} auseinander.`
      : "Solange Genfluss besteht, durchmischt die Paarung den Genpool und bremst eine Artaufspaltung.",
};

/* 12. LB 4 (ABU): Hardy-Weinberg */
// Relative reproductive success is 1 for AA and Aa, 0.5 for aa.
// Normalise the parental contributions before random mating.
function nextAlleleFrequency(state: LabState) {
  const q = num(state, "qPct", 50) / 100;
  return state.selektion === "an" ? (q - 0.5 * q * q) / (1 - 0.5 * q * q) : q;
}

export const hardy_weinberg: LabDef = {
  title: "Hardy-Weinberg-Rechner im Genpool",
  prompt: "Verändere die rezessive Allelhäufigkeit q und beobachte, wie sich AA (p²), Heterozygote (2 · p · q) und aa (q²) verteilen.",
  init: () => ({ qPct: 50, selektion: "aus" }),
  controls: () => [
    range("qPct", "Allelhäufigkeit q (Allel a)", 10, 90, 10, (v) => fmtDe(v / 100, 1)),
    choice("selektion", "Selektion gegen aa", [["aus", "ideal (HW-Gleichgewicht)"], ["an", "aa hat halb so viele Nachkommen"]]),
  ],
  goals: (s) => [
    { text: "Prüfe, wie selten aa (q²) bei q = 0,1 ist — während 18 % Träger (Aa) bleiben.", met: num(s, "qPct", 50) === 10 && s.selektion === "aus" },
    { text: "Untersuche eine Population mit überwiegend rezessivem Allel (q ≥ 0,8).", met: num(s, "qPct", 50) >= 80 },
    { text: "Vergleiche q vor und nach einer Generation mit Selektion gegen aa.", met: s.selektion === "an" },
  ],
  draw: (s) => {
    const q = nextAlleleFrequency(s);
    const p = 1 - q;
    const aa = q * q * 100;
    const Aa = 2 * p * q * 100;
    const AA = p * p * 100;
    return svg("hardy_weinberg", "Nachkommen nach zufälliger Paarung", `p = ${fmtDe(p, 2)} · q = ${fmtDe(q, 2)} · ${s.selektion === "an" ? "Selektion senkt q" : "ideales Gleichgewicht"}.`, [
      ["AA (p²)", AA, "var(--f-blue)"],
      ["Aa (2 · p · q, Träger)", Aa, "var(--f-teal)"],
      ["aa (q², rezessiv)", aa, "var(--f-amber)"],
    ]);
  },
  readout: (s) => {
    const q = nextAlleleFrequency(s);
    const p = 1 - q;
    return `Aus q = ${fmtDe(num(s, "qPct", 50) / 100, 2)} wird nach einer Generation q ≈ ${fmtDe(q, 3)}. Bei zufälliger Paarung erwartest du: AA = ${fmtDe(p * p * 100, 1)} %, Aa = ${fmtDe(2 * p * q * 100, 1)} % und aa = ${fmtDe(q * q * 100, 1)} %${s.selektion === "an" ? " (aa trägt halb so stark zur Folgegeneration bei)" : " (ideales Hardy-Weinberg-Gleichgewicht)"}.`;
  },
};

/* 13. LB 5 (ABU): PCR & Gelelektrophorese */
export const pcr_gel: LabDef = {
  title: "PCR-Vervielfältigung und Gel-Laufstrecke",
  prompt: "Erhöhe die PCR-Zyklen und variiere die DNA-Fragmentlänge. Beobachte Kopienzahl und Bandenlage im Agarosegel.",
  init: () => ({ zyklen: 5, laenge: "lang" }),
  controls: () => [
    range("zyklen", "PCR-Zyklen", 5, 25, 5, (v) => `${fmtDe(v)} Zyklen`),
    choice("laenge", "Ziel-Fragmentlänge", [["lang", "1.200 bp (lang)"], ["mittel", "500 bp (mittel)"], ["kurz", "180 bp (kurz)"]]),
  ],
  goals: (s) => [
    { text: "Erzeuge über eine Million Kopien (≥ 20 Zyklen).", met: num(s, "zyklen", 5) >= 20 },
    { text: "Vergleiche die weite Laufstrecke eines kurzen Fragments (180 bp).", met: s.laenge === "kurz" },
    { text: "Prüfe ein mittleres STR-Fragment (500 bp) nach mindestens 15 Zyklen.", met: s.laenge === "mittel" && num(s, "zyklen", 5) >= 15 },
  ],
  draw: (s) => {
    const z = num(s, "zyklen", 5);
    const copies = Math.pow(2, z);
    const amountPct = Math.min(100, z * 4);
    const runPct = s.laenge === "kurz" ? 88 : s.laenge === "mittel" ? 56 : 24;
    return svg("pcr_gel", "PCR-Ausbeute & Agarosegel", `Nach ${z} Zyklen: ${fmtDe(copies)} Kopien · Fragment ${s.laenge}.`, [
      ["DNA-Bandenstärke (log.)", amountPct, "var(--f-purple)"],
      ["Laufstrecke Richtung Anode (+)", runPct, "var(--f-blue)"],
    ]);
  },
  readout: (s) => {
    const z = num(s, "zyklen", 5);
    return `Nach ${z} PCR-Zyklen entstehen theoretisch ${fmtDe(Math.pow(2, z))} Zielkopien; das ${s.laenge === "kurz" ? "kurze 180-bp-Fragment wandert im Gel besonders weit zur Anode" : s.laenge === "mittel" ? "mittlere 500-bp-Fragment bleibt im mittleren Gelbereich" : "lange 1.200-bp-Fragment wird vom Gelnetz stark gebremst"}.`;
  },
};

/* 14. LB 5 (ABU): Epigenetik */
export const epigenetik: LabDef = {
  title: "Chromatin-Schalter: Methylierung & Acetylierung",
  prompt: "Steuere Promotor-Methylierung und Histon-Acetylierung. Beobachte Chromatinöffnung und Transkriptionsrate bei unveränderter DNA.",
  init: () => ({ methyl: "mittel", acetyl: "niedrig" }),
  controls: () => [
    choice("methyl", "Promotor-Methylierung (−CH₃)", [["niedrig", "niedrig"], ["mittel", "mittel"], ["hoch", "hoch"]]),
    choice("acetyl", "Histon-Acetylierung (Ac)", [["niedrig", "deacetyliert"], ["hoch", "stark acetyliert"]]),
  ],
  goals: (s) => [
    { text: "Schalte das Gen über Euchromatin voll ein (wenig Methyl, viel Acetyl).", met: s.methyl === "niedrig" && s.acetyl === "hoch" },
    { text: "Lege das Gen durch starke Promotor-Methylierung still (Heterochromatin).", met: s.methyl === "hoch" && s.acetyl === "niedrig" },
    { text: "Prüfe den gemischten Zwischenzustand (hohe Methylierung trotz Acetyl).", met: s.methyl === "hoch" && s.acetyl === "hoch" },
  ],
  draw: (s) => {
    const open = (s.acetyl === "hoch" ? 54 : 14) + (s.methyl === "niedrig" ? 42 : s.methyl === "mittel" ? 20 : 0);
    const expr = Math.max(4, Math.min(98, open - (s.methyl === "hoch" ? 10 : 0)));
    return svg("epigenetik", "Epigenetische Genregulation", `DNA-Sequenz bleibt 100 % identisch · Methylierung ${s.methyl}, Acetylierung ${s.acetyl}.`, [
      ["Chromatin-Zugänglichkeit", open, open > 55 ? "var(--f-green)" : "var(--f-red)"],
      ["mRNA-Transkriptionsrate", expr, "var(--f-purple)"],
    ]);
  },
  readout: (s) =>
    s.methyl === "niedrig" && s.acetyl === "hoch"
      ? "Acetylierte Histone und unmethylierter Promotor bilden lockeres Euchromatin — die RNA-Polymerase transkribiert das Gen stark."
      : s.methyl === "hoch" && s.acetyl === "niedrig"
        ? "Starke Cytosin-Methylierung und deacetylierte Histone verdichten das Chromatin zu Heterochromatin — das Gen ist stummgeschaltet."
        : "Das Chromatin befindet sich in einem teilaktiven Übergangszustand; die DNA-Basenfolge bleibt dabei stets unverändert.",
};

/* 15. LB 6 (S): Antibiotika & Resistenz */
export const antibiotika: LabDef = {
  title: "Wo können Antibiotika angreifen?",
  prompt: "Vergleiche zwei Zellstrukturen mit dem Bau eines Grippevirus. Welche Zielstruktur fehlt jeweils?",
  init: () => ({ typ: "bakterium", ziel: "wand" }),
  controls: () => [
    choice("typ", "Modell", [["bakterium", "Bakterium mit Zellwand"], ["virus", "Grippevirus"], ["pilz", "Hefezelle"]]),
    choice("ziel", "Angriffspunkt", [["wand", "Mureinsynthese"], ["ribosom", "bakterielle Ribosomen"]]),
  ],
  goals: (s) => [
    { text: "Prüfe, ob ein Grippevirus Murein bildet.", met: s.typ === "virus" && s.ziel === "wand" },
    { text: "Suche den Angriffspunkt für die Hemmung der bakteriellen Proteinbildung.", met: s.typ === "bakterium" && s.ziel === "ribosom" },
    { text: "Vergleiche die Zellwand einer Hefe mit der des Bakteriums.", met: s.typ === "pilz" && s.ziel === "wand" },
  ],
  draw: (s) => svg("antibiotika", "Zielstrukturen im Vergleich",
    s.ziel === "wand" ? "Gesucht ist die Bildung von Murein." : "Gesucht sind bakterielle Ribosomen.", [
      ["Murein in der Zellwand", s.typ === "bakterium" ? 100 : 0, "var(--f-teal)"],
      ["Bakterielle Ribosomen", s.typ === "bakterium" ? 100 : 0, "var(--f-blue)"],
      ["Zellkern", s.typ === "pilz" ? 100 : 0, "var(--f-purple)"],
    ]),
  readout: (s) => {
    if (s.typ === "virus")
      return "Das Grippevirus besitzt weder Murein noch eigene Ribosomen. Antibiotika treffen das Virus nicht, können aber resistente Bakterien in der normalen Flora begünstigen.";
    if (s.typ === "pilz")
      return s.ziel === "wand"
        ? "Die Hefe hat eine Zellwand mit Chitin und Glucanen. Sie bildet kein Murein."
        : "Die Hefe besitzt im Zellplasma eukaryotische Ribosomen. Diese unterscheiden sich von bakteriellen Ribosomen.";
    return s.ziel === "wand"
      ? "Die Mureinsynthese ist ein möglicher Angriffspunkt. Ob das Bakterium empfindlich ist, lässt sich aus dem Zellbau allein nicht ableiten."
      : "An bakteriellen Ribosomen entstehen Proteine. Manche Antibiotika stören diesen Prozess.";
  },
};

/* 16. LB 6 (S): Antigen-Antikörper-Agglutination */
export const agglutination: LabDef = {
  title: "Modellversuch: Antigen-Antikörper-Agglutination",
  prompt: "Wähle das Antigen auf den Modell-Blutzellen und gib Testserum (Anti-A oder Anti-B) hinzu.",
  init: () => ({ zelle: "0", serum: "antiA" }),
  controls: () => [
    choice("zelle", "Antigen auf Erythrozyten", [["0", "Blutgruppe 0 (kein A/B)"], ["A", "Antigen A"], ["B", "Antigen B"]]),
    choice("serum", "Testserum (Antikörper)", [["antiA", "Anti-A-Serum"], ["antiB", "Anti-B-Serum"]]),
  ],
  goals: (s) => [
    { text: "Löse eine spezifische Agglutination mit Antigen A und Anti-A aus.", met: s.zelle === "A" && s.serum === "antiA" },
    { text: "Löse eine Agglutination mit Antigen B und Anti-B aus.", met: s.zelle === "B" && s.serum === "antiB" },
    { text: "Bestätige das Schlüssel-Schloss-Prinzip (Antigen A + Anti-B verklumpt nicht).", met: s.zelle === "A" && s.serum === "antiB" },
  ],
  draw: (s) => {
    const match = (s.zelle === "A" && s.serum === "antiA") || (s.zelle === "B" && s.serum === "antiB");
    return svg("agglutination", "Antigen-Antikörper-Vernetzungsprobe", `Erythrozyten: ${s.zelle} · Serum: ${s.serum}.`, [
      ["Agglutinationsgrad", match ? 92 : 4, match ? "var(--f-red)" : "var(--f-green)"],
      ["Verträglichkeit", match ? 6 : 96, match ? "var(--f-red)" : "var(--f-green)"],
    ]);
  },
  readout: (s) => {
    const match = (s.zelle === "A" && s.serum === "antiA") || (s.zelle === "B" && s.serum === "antiB");
    return match
      ? `Schlüssel-Schloss-Passung! Die Antikörper des ${s.serum === "antiA" ? "Anti-A" : "Anti-B"}-Serums vernetzen die ${s.zelle}-Antigene zu sichtbaren Verklumpungen (Agglutination).`
      : `Keine Bindung zwischen Zellen der Gruppe ${s.zelle} und ${s.serum === "antiA" ? "Anti-A" : "Anti-B"}-Antikörpern — die Probe bleibt unverklumpt.`;
  },
};

/* 17. LB 6 (S): Impfschutz & Herdenimmunität */
export const impfschutz: LabDef = {
  title: "Aktive/passive Immunisierung und Herdenimmunität",
  prompt: "Wähle Impfart und Impfquote in der Bevölkerung. Prüfe Sofortschutz, Langzeitschutz und Masern-Herdenimmunität.",
  init: () => ({ art: "passiv", quote: 60 }),
  controls: () => [
    choice("art", "Einzelperson: Immunisierung", [["passiv", "passiv (Antikörper)"], ["aktiv", "aktiv (Antigen/mRNA)"]]),
    range("quote", "Bevölkerung mit zwei Masernimpfungen", 40, 95, 5, (v) => `${fmtDe(v)} %`),
  ],
  goals: (s) => [
    { text: "Vergleiche den langfristigen Schutz einer aktiven Schutzimpfung.", met: s.art === "aktiv" },
    { text: "Stelle die Zielquote von 95 % mit zwei Masernimpfungen ein.", met: num(s, "quote", 60) >= 95 },
    { text: "Betrachte die Impflücken bei 40 % Impfquote.", met: num(s, "quote", 60) === 40 },
  ],
  draw: (s) => {
    const q = num(s, "quote", 60);
    const memory = s.art === "aktiv" ? "eigene Gedächtniszellen" : "übertragene Antikörper";
    return svg("impfschutz", "Masernimpfquote in einer Gruppe von 100 Personen", `Einzelperson: ${memory}. Die Gruppenquote wird separat eingestellt.`, [
      ["Kreis · Zweimal geimpft", q, "var(--f-green)"],
      ["Quadrat · Weniger als zwei Impfungen", 100 - q, "var(--f-amber)"],
    ]);
  },
  readout: (s) => {
    const q = num(s, "quote", 60);
    const individual = s.art === "aktiv"
      ? "Die aktive Immunisierung regt die Bildung eigener Gedächtniszellen an."
      : "Übertragene Antikörper wirken sofort und vorübergehend. Sie erzeugen keine eigenen Gedächtniszellen.";
    return `${individual} In der Gruppe haben ${100 - q} von 100 Personen weniger als zwei Masernimpfungen. ${q >= 95 ? "Die Zielquote ist erreicht. Lokale Impflücken können weiterhin Ausbrüche ermöglichen." : "Die Gruppe liegt unter dem Ziel von 95 %. Die Impfquote allein sagt keinen Ausbruch voraus."}`;
  },
};

/* 18. LB 7 (GH): Fotosynthese-Außenfaktoren */
export const fotosynthese_oeko: LabDef = {
  title: "Fotosyntheserate und begrenzender Faktor",
  prompt: "Variiere Lichtintensität, CO₂-Gehalt und Temperatur. Erkenne Lichtsättigung, CO₂-Engpass und Hitzedenaturierung.",
  init: () => ({ licht: "mittel", co2: "normal", temp: 20 }),
  controls: () => [
    choice("licht", "Lichtintensität", [["schwach", "schwach"], ["mittel", "mittel"], ["stark", "stark"]]),
    choice("co2", "CO₂-Konzentration", [["normal", "0,04 % (Luft)"], ["erhoeht", "0,10 % (angereichert)"]]),
    range("temp", "Temperatur", 10, 45, 5, (v) => `${fmtDe(v)} °C`),
  ],
  goals: (s) => [
    { text: "Erreiche maximale Fotosyntheserate (starkes Licht, 0,10 % CO₂, 25–30 °C).", met: s.licht === "stark" && s.co2 === "erhoeht" && num(s, "temp", 20) >= 25 && num(s, "temp", 20) <= 30 },
    { text: "Löse eine Hitzedenaturierung der Enzyme bei 45 °C aus.", met: num(s, "temp", 20) === 45 },
    { text: "Prüfe den Betrieb nahe dem Lichtkompensationspunkt (schwaches Licht).", met: s.licht === "schwach" },
  ],
  draw: (s) => {
    const t = num(s, "temp", 20);
    const tFac = t >= 45 ? 0.05 : t >= 40 ? 0.35 : t >= 25 && t <= 30 ? 1 : t >= 20 ? 0.85 : 0.45;
    const lCap = s.licht === "schwach" ? 24 : s.licht === "mittel" ? 64 : 100;
    const cCap = s.co2 === "erhoeht" ? 100 : 62;
    const rate = Math.round(Math.min(lCap, cCap) * tFac);
    return svg("fotosynthese_oeko", "Wasserpest-Versuch (Außenfaktoren)", `Licht: ${s.licht} · CO₂: ${s.co2} · Temperatur: ${t} °C.`, [
      ["Fotosyntheserate (O₂)", rate, "var(--f-teal)"],
      ["Enzymaktivität (Temperatur)", Math.round(tFac * 100), t >= 40 ? "var(--f-red)" : "var(--f-green)"],
    ]);
  },
  readout: (s) => {
    const t = num(s, "temp", 20);
    if (t >= 45) return "Bei 45 °C denaturieren die Fotosynthese-Enzyme — trotz Licht und CO₂ bricht die Sauerstoffabgabe ein.";
    if (s.licht === "stark" && s.co2 === "normal") return "Im Starklicht liegt Lichtsättigung vor: Die geringe CO₂-Konzentration (0,04 %) wirkt jetzt als begrenzender Minimumfaktor.";
    return `Bei ${s.licht === "mittel" ? "mittlerem" : s.licht === "stark" ? "starkem" : "schwachem"} Licht, ${s.co2 === "erhoeht" ? "0,10 % CO₂" : "0,04 % CO₂"} und ${t} °C bestimmt der knappste Faktor die Netto-Sauerstoffproduktion.`;
  },
};

/* 19. LB 7 (GH): Populationswachstum */
export const population_oeko: LabDef = {
  title: "Logistisches Populationswachstum und Umweltkapazität K",
  prompt: "Verändere Bestandsgröße und Umweltkapazität K. Beobachte, wie dichteabhängige Faktoren das Wachstum abbremsen.",
  init: () => ({ bestand: 20, kapazitaet: "mittel" }),
  controls: () => [
    range("bestand", "Aktueller Bestand (Individuen)", 10, 100, 10, (v) => fmtDe(v)),
    choice("kapazitaet", "Umweltkapazität K", [["niedrig", "K = 50 (knapp)"], ["mittel", "K = 80 (normal)"], ["hoch", "K = 100 (reich)"]]),
  ],
  goals: (s) => [
    { text: "Finde den Bereich stärksten Wachstums (Bestand ≈ K / 2 bei K = 80 → 40).", met: num(s, "bestand", 20) === 40 && s.kapazitaet === "mittel" },
    { text: "Erreiche das Gleichgewicht an der Kapazitätsgrenze (Bestand = K = 80).", met: num(s, "bestand", 20) === 80 && s.kapazitaet === "mittel" },
    { text: "Beobachte Bestandsrückgang bei Überschreitung einer knappen Kapazität (K = 50, Bestand ≥ 70).", met: s.kapazitaet === "niedrig" && num(s, "bestand", 20) >= 70 },
  ],
  draw: (s) => {
    const n = num(s, "bestand", 20);
    const K = s.kapazitaet === "niedrig" ? 50 : s.kapazitaet === "hoch" ? 100 : 80;
    const fillPct = Math.min(100, Math.round((n / K) * 100));
    const growth = n > K ? 0 : Math.round((4 * (n / K) * (1 - n / K)) * 100);
    return svg("population_oeko", "Dichteabhängiges Wachstum", `N = ${n} · Umweltkapazität K = ${K}.`, [
      ["Auslastung von K", fillPct, n > K ? "var(--f-red)" : "var(--f-blue)"],
      ["Aktuelle Zuwachsrate", growth, "var(--f-green)"],
    ]);
  },
  readout: (s) => {
    const n = num(s, "bestand", 20);
    const K = s.kapazitaet === "niedrig" ? 50 : s.kapazitaet === "hoch" ? 100 : 80;
    if (n > K) return `Der Bestand (${n}) überschreitet die Umweltkapazität K (${K}): Nahrungsmangel und Konkurrenz lassen die Population schrumpfen.`;
    if (n === K) return `An der Umweltkapazität (N = K = ${K}) halten sich Geburten- und Sterberate im Gleichgewicht — kein Nettozuwachs mehr.`;
    return `Bei N = ${n} und K = ${K} wächst die Population logistisch; am höchsten ist der Zuwachs nahe der halben Kapazität (K / 2).`;
  },
};

/* 20. LB 7 (ABU): Waldnutzung & Ellenberg */
export const ellenberg_wald: LabDef = {
  title: "Waldumbau, Ellenberg-Standort und Wilddichte",
  prompt: "Kombiniere Standortklima, Waldtyp und Wilddichte. Prüfe Vitalität, Verjüngung und Borkenkäferrisiko.",
  init: () => ({ wald: "fichte", klima: "trocken", wild: "hoch" }),
  controls: () => [
    choice("wald", "Waldtyp", [["fichte", "Fichten-Monokultur"], ["plenter", "Buchen-Tannen-Plenterwald"]]),
    choice("klima", "Standort (Ellenberg F/T)", [["trocken", "warm & trocken (Tiefland)"], ["feucht", "kühl & frisch (Bergwald)"]]),
    choice("wild", "Wilddichte (Verbiss)", [["hoch", "überhöht"], ["angepasst", "angepasst"]]),
  ],
  goals: (s) => [
    { text: "Prüfe die Fichte an ihrem natürlichen Bergwald-Standort (kühl & frisch).", met: s.wald === "fichte" && s.klima === "feucht" },
    { text: "Baue im warmen Tiefland zu einem stabilen Plenterwald um.", met: s.wald === "plenter" && s.klima === "trocken" },
    { text: "Sichere Naturverjüngung und Höchststabilität mit angepasster Wilddichte.", met: s.wald === "plenter" && s.wild === "angepasst" },
  ],
  draw: (s) => {
    const fit = s.wald === "plenter" ? (s.klima === "trocken" ? 84 : 92) : s.klima === "feucht" ? 72 : 22;
    const stab = Math.min(96, Math.round(fit * 0.72 + (s.wild === "angepasst" ? 26 : 4)));
    return svg("ellenberg_wald", "Synökologische Waldbewertung", `${s.wald === "plenter" ? "Plenterwald" : "Fichten-Monokultur"} · ${s.klima} · Wilddichte ${s.wild}.`, [
      ["Standortpassung (Ellenberg)", fit, "var(--f-green)"],
      ["Stabilität gegen Sturm & Käfer", stab, stab < 50 ? "var(--f-red)" : "var(--f-teal)"],
    ]);
  },
  readout: (s) =>
    s.wald === "fichte" && s.klima === "trocken"
      ? "Im warm-trockenen Tiefland steht die flachwurzelnde Fichten-Monokultur außerhalb ihres Ellenberg-Optimums — akute Borkenkäfer- und Windwurfgefahr."
      : s.wald === "plenter" && s.wild === "angepasst"
        ? "Der stufige Mischwald mit angepasster Wilddichte sichert Naturverjüngung, Mullboden, Artenvielfalt und hohe Klimastabilität."
        : `Standortpassung und Stabilität sind mittelhoch; ${s.wild === "hoch" ? "hoher Wildverbiss gefährdet jedoch junge Tannen und Eichen" : "angepasste Wilddichte schützt die Verjüngung"}.`,
};

/* 21. LB 7 (ABU, GH): Ozonschicht & Luftschadstoffe */
export const ozon_immission: LabDef = {
  title: "Stratosphärische Ozonschicht und bodennahe Immissionen",
  prompt: "Steuere FCKW-Emissionen (Stratosphäre) und NOₓ-Verkehrsemissionen bei Sommersonne (Troposphäre).",
  init: () => ({ fckw: "hoch", nox: "hoch" }),
  controls: () => [
    choice("fckw", "FCKW-Eintrag (Stratosphäre)", [["hoch", "hoch (vor Montreal)"], ["verboten", "gestoppt (Montreal)"]]),
    choice("nox", "NOₓ + Sonne (Troposphäre)", [["hoch", "starker Verkehr"], ["reduziert", "Filter & Verkehrswende"]]),
  ],
  goals: (s) => [
    { text: "Beobachte die Erholung der Ozonschicht durch das FCKW-Verbot.", met: s.fckw === "verboten" },
    { text: "Senke den bodennahen Sommersmog durch NOₓ-Minderung.", met: s.nox === "reduziert" },
    { text: "Erreiche saubere Luft in beiden Atmosphärenschichten zugleich.", met: s.fckw === "verboten" && s.nox === "reduziert" },
  ],
  draw: (s) => {
    const stratO3 = s.fckw === "verboten" ? 92 : 34;
    const burden = (s.fckw === "hoch" ? 48 : 8) + (s.nox === "hoch" ? 44 : 10);
    return svg("ozon_immission", "Ozon in 25 km Höhe vs. am Boden", `FCKW: ${s.fckw} · NOₓ: ${s.nox}.`, [
      ["Schutz-Ozonschicht (Stratosphäre)", stratO3, "var(--f-blue)"],
      ["UV-B- & Sommersmog-Belastung", burden, burden > 50 ? "var(--f-red)" : "var(--f-green)"],
    ]);
  },
  readout: (s) =>
    `${s.fckw === "verboten" ? "Ohne FCKW-Chlorradikale stabilisiert sich der schützende stratosphärische Ozonkreislauf" : "FCKW-Chlorradikale bauen stratosphärisches Ozon katalytisch ab und lassen gefährliche UV-B-Strahlung durch"}; ${s.nox === "reduziert" ? "geringe NOₓ-Werte halten bodennahes Reizgas-Ozon niedrig" : "hohe NOₓ-Emissionen bilden bei Sonne gesundheitsschädlichen Sommersmog"}.`,
};

/* 22. LB 7 (ABU, GH): Gewässergüte & BSB5 */
export const gewaesser_bsb5: LabDef = {
  title: "Gewässerqualität: BSB₅, EGW, Temperatur und Klärstufe",
  prompt: "Verändere Abwasserlast, Wassertemperatur und Kläranlage. Beobachte Sauerstoffgehalt, EGW und Saprobienindex.",
  init: () => ({ last: "hoch", temp: 22, klaerung: "keine" }),
  controls: () => [
    choice("last", "Organische Einleitung", [["gering", "gering"], ["hoch", "stark (300 mg/L BSB₅)"]]),
    range("temp", "Wassertemperatur", 10, 26, 4, (v) => `${fmtDe(v)} °C`),
    choice("klaerung", "Kläranlage", [["keine", "ungeklärt"], ["dreistufig", "3-stufig geklärt"]]),
  ],
  goals: (s) => [
    { text: "Entlaste das Gewässer durch eine 3-stufige Kläranlage.", met: s.klaerung === "dreistufig" },
    { text: "Prüfe den Doppelstress aus hoher Last und Hitze (26 °C, ungeklärt).", met: s.last === "hoch" && num(s, "temp", 22) === 26 && s.klaerung === "keine" },
    { text: "Erreiche Gewässergüteklasse I–II (kühles Wasser ≤ 14 °C, geklärt).", met: num(s, "temp", 22) <= 14 && s.klaerung === "dreistufig" },
  ],
  draw: (s) => {
    const t = num(s, "temp", 22);
    const bsbPct = s.klaerung === "dreistufig" ? (s.last === "hoch" ? 16 : 8) : s.last === "hoch" ? 90 : 38;
    const o2Pct = Math.max(8, Math.min(98, Math.round(108 - bsbPct * 0.72 - (t - 10) * 1.6)));
    return svg("gewaesser_bsb5", "Fließgewässer-Monitor (BSB₅ & O₂)", `Temperatur: ${t} °C · Klärung: ${s.klaerung}.`, [
      ["Gelöster Sauerstoff (O₂)", o2Pct, o2Pct < 45 ? "var(--f-red)" : "var(--f-blue)"],
      ["Organische Zehrung (BSB₅)", bsbPct, "var(--f-amber)"],
    ]);
  },
  readout: (s) => {
    const t = num(s, "temp", 22);
    if (s.klaerung === "dreistufig") {
      if (t <= 14) {
        return `Nach 3-stufiger Reinigung (mechanisch, Belebtschlamm, Phosphatfällung) im kühlen Wasser (${t} °C) bleiben BSB₅ niedrig und O₂-Gehalt hoch — Gewässergüteklasse I–II (Steinfliegen-/Eintagsfliegenlarven).`;
      }
      return `Nach 3-stufiger Reinigung bleibt der BSB₅ zwar niedrig, doch bei ${t} °C sinkt die physikalische O₂-Löslichkeit spürbar (eher Güteklasse II) — für Gewässergüteklasse I–II muss das Wasser zusätzlich kühl bleiben (≤ 14 °C).`;
    }
    return `Ungeklärte ${s.last === "hoch" ? "starke" : "mäßige"} Einleitung bei ${t} °C lässt Destruenten viel O₂ verbrauchen (hoher BSB₅${t >= 18 ? ", zusätzlich geringere O₂-Löslichkeit durch Wärme" : ""}) — Saprobienindex steigt Richtung Güteklasse III–IV (Tubifex).`;
  },
};
