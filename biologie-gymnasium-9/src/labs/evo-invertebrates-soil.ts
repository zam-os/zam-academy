import { arrow, label, labels, P, panel, svg } from "../figures/draw";
import { choice, fmtDe, range, type LabDef } from "./core";

const STRATA = [
  { key: "tief", age: "ca. 165 Mio. J.", group: "Kleine Raubdinosaurier", traits: "Zähne, lange Schwanzwirbelsäule, Handkrallen, noch keine Flugfedern" },
  { key: "mittel", age: "ca. 150 Mio. J.", group: "Archaeopteryx (Brückentier)", traits: "Mosaik: Zähne + Krallen + Knochenschwanz UND asymmetrische Federn + Gabelbein" },
  { key: "ober", age: "ca. 60 Mio. J.", group: "Moderne Vögel", traits: "Zahnloser Schnabel, kurzer Steißknochen, starker Brustbeinkamm für Flugmuskeln" },
];

export const fossilien: LabDef = {
  title: "Gesteinsschichten & Brückentier Archaeopteryx",
  prompt: "Wähle verschiedene geologische Tiefen und werte die Fossilmerkmale aus, um die Übergangsform Archaeopteryx einzuordnen.",
  init: () => ({ layer: "tief", check: "alter" }),
  controls: () => [
    choice("layer", "Sedimentschicht (Alter)", [
      ["tief", "Untere Schicht (~165 Mio. J.)"],
      ["mittel", "Mittlere Schicht (~150 Mio. J.)"],
      ["ober", "Obere Schicht (~60 Mio. J.)"],
    ]),
    choice("check", "Untersuchung", [
      ["alter", "Nur Gesteinsalter ablesen"],
      ["merkmale", "Fossilmerkmale vergleichen"],
    ]),
  ],
  goals: (s) => [
    { text: "Untersuche die Übergangsschicht mit dem Mosaikfossil Archaeopteryx.", met: s.layer === "mittel" && s.check === "merkmale" },
    { text: "Prüfe ältere Raubdinosaurier-Merkmale in der untersten Schicht.", met: s.layer === "tief" && s.check === "merkmale" },
    { text: "Vergleiche abgeleitete Merkmale moderner Vögel in der oberen Schicht.", met: s.layer === "ober" && s.check === "merkmale" },
  ],
  draw: (s) => {
    const idx = STRATA.findIndex((st) => st.key === s.layer);
    const active = STRATA[idx] ?? STRATA[0];
    const showTraits = s.check === "merkmale";
    return svg(
      640,
      215,
      `Sedimentschicht ${active.age}: ${active.group}`,
      `${panel(6, 6, 628, 203)}
       ${STRATA.map((st, i) => {
         const y = 148 - i * 54;
         const on = st.key === s.layer;
         return `<rect x="24" y="${y}" width="220" height="46" rx="6" fill="${on ? P.amber : P.sand}" fill-opacity="${on ? 0.35 : 0.4}" stroke="${on ? "var(--accent)" : P.line}" stroke-width="${on ? 3 : 1.4}"/>
           ${label(134, y + 28, `${st.age}`, "lbl small strong")}`;
       }).join("")}
       ${label(270, 56, showTraits ? active.group : `Tiefe: ${active.age}`, "lbl strong", "start")}
       ${labels(270, 92, showTraits ? active.traits : "Schalte auf „Fossilmerkmale vergleichen“,\num den Skelettbau dieser Schicht zu prüfen.", "lbl small", "start", 20)}
       ${label(270, 178, "Tiefe Schichten sind in ungestörter Abfolge älter als obere.", "lbl tiny muted", "start")}`,
    );
  },
  readout: (s) => {
    const active = STRATA.find((st) => st.key === s.layer) ?? STRATA[0];
    if (s.check !== "merkmale")
      return `Schichtalter ${active.age}: Wähle „Fossilmerkmale vergleichen“, um die enthaltenen Skelettmerkmale auszuwerten.`;
    return `${active.group} (${active.age}): ${active.traits}.`;
  },
};

function darkBeetleCount(variant: string, bg: string, gen: number): number {
  if (variant !== "ja") return 0;
  return bg === "dunkel"
    ? Math.min(19, Math.round(10 + gen * 1.15))
    : Math.max(1, Math.round(10 - gen * 1.15));
}

export const selektion: LabDef = {
  title: "Variabilität und Selektion über Generationen",
  prompt: "Wähle Untergrund und genetische Ausgangsvielfalt und verfolge den Populationswandel über bis zu 8 Generationen.",
  init: () => ({ var: "ja", bg: "dunkel", gen: 0 }),
  controls: () => [
    choice("var", "Erbliche Farbunterschiede zu Beginn", [
      ["nein", "Nur helle Käfer (keine Variabilität)"],
      ["ja", "Gemischt: 10 hell + 10 dunkel"],
    ]),
    choice("bg", "Waldbodenfarbe (Selektion durch Vögel)", [
      ["hell", "Heller Sandboden"],
      ["dunkel", "Dunkle Vulkanasche"],
    ]),
    range("gen", "Generationen", 0, 8, 2, (v) => `Generation ${fmtDe(v)}`),
  ],
  goals: (s) => [
    { text: "Erkenne ohne Variabilität, dass bei dunklem Boden keine Anpassung erfolgt.", met: s.var === "nein" && s.bg === "dunkel" && Number(s.gen) >= 4 },
    { text: "Beobachte auf dunklem Boden mit Variabilität die Zunahme dunkler Käfer.", met: s.var === "ja" && s.bg === "dunkel" && Number(s.gen) >= 6 },
    { text: "Beobachte umgekehrt auf hellem Boden den Vorteil heller Käfer.", met: s.var === "ja" && s.bg === "hell" && Number(s.gen) >= 6 },
  ],
  draw: (s) => {
    const g = Number(s.gen);
    const dark = darkBeetleCount(String(s.var), String(s.bg), g);
    const light = 20 - dark;
    return svg(
      640,
      215,
      `Generation ${fmtDe(g)}: ${fmtDe(light)} helle und ${fmtDe(dark)} dunkle Käfer`,
      `${panel(6, 6, 628, 203)}
       ${label(28, 34, `Generation ${fmtDe(g)} · Untergrund: ${s.bg === "dunkel" ? "dunkel" : "hell"} (Gesamtzahl: 20 Käfer)`, "lbl small strong", "start")}
       ${label(28, 86, "Helle Käfer", "lbl small", "start")}
       <rect x="160" y="70" width="320" height="20" rx="6" fill="var(--soft)"/>
       <rect x="160" y="70" width="${Math.round((light / 20) * 320)}" height="20" rx="6" fill="${P.sand}" stroke="${P.ink}" stroke-width="1"/>
       ${label(494, 85, `${fmtDe(light)} Tiere`, "lbl small strong", "start")}
       ${label(28, 126, "Dunkle Käfer", "lbl small", "start")}
       <rect x="160" y="110" width="320" height="20" rx="6" fill="var(--soft)"/>
       <rect x="160" y="110" width="${Math.round((dark / 20) * 320)}" height="20" rx="6" fill="${P.earth}"/>
       ${label(494, 125, `${fmtDe(dark)} Tiere`, "lbl small strong", "start")}
       ${label(28, 174, s.var === "nein" ? "Ohne erbliche Vielfalt hat Selektion keinen Ansatzpunkt!" : "Besser getarnte Tiere überleben häufiger und geben ihre Gene weiter.", "lbl small", "start")}`,
    );
  },
  readout: (s) => {
    if (s.var === "nein")
      return "Keine genetische Variabilität vorhanden: Auch über viele Generationen auf dunklem Boden kann sich kein dunkler Typ anreichern.";
    const g = Number(s.gen);
    const dark = darkBeetleCount(String(s.var), String(s.bg), g);
    return `Generation ${fmtDe(g)} auf ${s.bg === "dunkel" ? "dunklem" : "hellem"} Boden: ${fmtDe(20 - dark)} helle und ${fmtDe(dark)} dunkle Käfer.`;
  },
};

export const isolation: LabDef = {
  title: "Geographische Isolation und Artbildung",
  prompt: "Trenne zwei Teilpopulationen durch eine Barriere und verfolge über lange Zeiträume den Weg zu zwei Arten.",
  init: () => ({ barrier: "offen", time: 0 }),
  controls: () => [
    choice("barrier", "Räumliche Trennung", [
      ["offen", "Offener Austausch (kein Hindernis)"],
      ["gebirge", "Gebirge / Meeresarm trennt"],
    ]),
    range("time", "Entwicklungszeit", 0, 2, 1, (v) => (v === 0 ? "0 Jahre" : v === 1 ? "200000 Jahre" : "2 Mio. Jahre")),
  ],
  goals: (s) => [
    { text: "Unterbrich den Genfluss durch eine geographische Barriere.", met: s.barrier === "gebirge" && Number(s.time) >= 1 },
    { text: "Verfolge nach 2 Mio. Jahren Trennung die Entstehung zweier getrennter Arten.", met: s.barrier === "gebirge" && Number(s.time) === 2 },
    { text: "Prüfe, dass ohne Barriere auch nach langer Zeit ein gemeinsamer Genpool bleibt.", met: s.barrier === "offen" && Number(s.time) === 2 },
  ],
  draw: (s) => {
    const t = Number(s.time);
    const split = s.barrier === "gebirge";
    const twoSpecies = split && t === 2;
    return svg(
      640,
      210,
      `Artbildung: Barriere ${split ? "vorhanden" : "keine"}, Status ${twoSpecies ? "2 Arten" : "1 Art"}`,
      `${panel(6, 6, 628, 198)}
       <circle cx="150" cy="108" r="52" fill="${P.green}" fill-opacity="0.2" stroke="${P.green}" stroke-width="2.5"/>
       ${label(150, 112, twoSpecies ? "Inselart A" : "Teilgruppe A", "lbl small strong")}
       ${split ? `<rect x="272" y="42" width="44" height="132" rx="8" fill="${P.stone}" fill-opacity="0.6" stroke="${P.ink}" stroke-width="1.6"/>${label(294, 192, "Barriere", "lbl tiny strong")}` : `${arrow(210, 100, 380, 100)}${arrow(380, 116, 210, 116)}${label(295, 86, "Genfluss", "lbl tiny strong")}`}
       <circle cx="440" cy="108" r="52" fill="${twoSpecies ? P.purple : split && t === 1 ? P.amber : P.green}" fill-opacity="0.2" stroke="${twoSpecies ? P.purple : split && t === 1 ? P.amber : P.green}" stroke-width="2.5"/>
       ${label(440, 112, twoSpecies ? "Inselart B" : "Teilgruppe B", "lbl small strong")}
       ${labels(512, 104, twoSpecies ? "2 getrennte\nArten!" : "1 Art", "lbl small strong", "start", 17)}`,
    );
  },
  readout: (s) => {
    const t = Number(s.time);
    if (s.barrier === "offen")
      return "Ohne geographische Barriere bleibt der Genfluss offen – alle Teilgruppen verschmelzen immer wieder zu einer einzigen Art.";
    if (t === 0) return "Zu Beginn der Trennung gehören beide isolierten Gruppen noch derselben Ausgangsart an.";
    if (t === 1) return "Nach 200000 Jahren sammeln sich getrennte Mutationen und Anpassungen an.";
    return "Nach 2 Millionen Jahren Trennung bleiben beide Populationen selbst bei erneutem Kontakt fortpflanzungsmäßig getrennt – zwei Arten sind entstanden.";
  },
};

export const skelett: LabDef = {
  title: "Skelettbauplan & Muskelansatz",
  prompt: "Vergleiche Chitin-Außenskelett, Wirbeltier-Innenskelett und Regenwurm-Hydroskelett in Beuge- und Streckbewegung.",
  init: () => ({ typ: "insekt", phase: "beugen" }),
  controls: () => [
    choice("typ", "Tiergruppe", [
      ["insekt", "Insekt (Außenskelett)"],
      ["wirbeltier", "Wirbeltier (Innenskelett)"],
      ["regenwurm", "Regenwurm (Hydroskelett)"],
    ]),
    choice("phase", "Muskelaktion", [
      ["beugen", "Beuger / Ringmuskel aktiv"],
      ["strecken", "Strecker / Längsmuskel aktiv"],
    ]),
  ],
  goals: (s) => [
    { text: "Bewege das Chitin-Außenskelett des Insekts im Streckzustand.", met: s.typ === "insekt" && s.phase === "strecken" },
    { text: "Vergleiche dies mit dem äußeren Muskelansatz beim Wirbeltier-Innenskelett.", met: s.typ === "wirbeltier" },
    { text: "Prüfe das Ausstrecken eines Segments durch den Ringmuskel beim Hydroskelett.", met: s.typ === "regenwurm" && s.phase === "beugen" },
  ],
  draw: (s) => {
    const bent = s.phase === "beugen";
    let art = "";
    if (s.typ === "insekt") {
      art = `<rect x="80" y="72" width="140" height="44" rx="14" fill="var(--surface)" stroke="${P.amber}" stroke-width="5"/>
        <rect x="96" y="84" width="108" height="20" rx="6" fill="${P.red}" fill-opacity="0.5"/>
        <rect x="${bent ? 226 : 228}" y="${bent ? 92 : 76}" width="${bent ? 42 : 110}" height="${bent ? 88 : 36}" rx="12" fill="var(--surface)" stroke="${P.amber}" stroke-width="5"/>`;
    } else if (s.typ === "wirbeltier") {
      art = `<rect x="84" y="88" width="136" height="16" rx="7" fill="var(--surface)" stroke="${P.blue}" stroke-width="3"/>
        <ellipse cx="152" cy="70" rx="50" ry="12" fill="${P.red}" fill-opacity="0.45"/>
        <rect x="${bent ? 222 : 226}" y="${bent ? 94 : 88}" width="${bent ? 16 : 104}" height="${bent ? 86 : 16}" rx="7" fill="var(--surface)" stroke="${P.blue}" stroke-width="3"/>`;
    } else {
      const w = bent ? 220 : 140;
      const h = bent ? 34 : 58;
      art = `<rect x="110" y="${110 - h / 2}" width="${w}" height="${h}" rx="16" fill="${P.sky}" stroke="${P.teal}" stroke-width="2.6"/>
        <line x1="170" y1="${110 - h / 2}" x2="170" y2="${110 + h / 2}" stroke="${P.teal}" stroke-width="1.8"/>`;
    }
    return svg(
      640,
      205,
      `Skelettmodell ${s.typ} (${s.phase})`,
      `${panel(6, 6, 628, 193)}
       ${art}
       ${label(380, 74, s.typ === "insekt" ? "Muskeln im Chitinpanzer" : s.typ === "wirbeltier" ? "Muskeln außen am Knochen" : "Kammerflüssigkeit als Polster", "lbl small strong", "start")}
       ${labels(380, 108, s.typ === "regenwurm" ? (bent ? "Ringmuskel verengt Segment → wird lang & dünn" : "Längsmuskel verkürzt Segment → wird kurz & dick") : (bent ? "Gelenk gebeugt: Gegenspieler entspannt" : "Gelenk gestreckt: Gegenspieler kontrahiert"), "lbl small", "start", 20)}`,
    );
  },
  readout: (s) => {
    if (s.typ === "insekt")
      return `Insekten-Außenskelett (${s.phase}): Alle Muskeln liegen geschützt im Chitinrohr und brauchen regelmäßige Häutungen zum Wachsen.`;
    if (s.typ === "wirbeltier")
      return `Wirbeltier-Innenskelett (${s.phase}): Muskeln setzen außen am lebendigen Knochen an, der kontinuierlich mitwächst.`;
    return `Regenwurm-Hydroskelett: ${s.phase === "beugen" ? "Der Ringmuskel presst das flüssigkeitsgefüllte Segment dünn nach vorn." : "Der Längsmuskel zieht das Segment kurz und dick nach."}`;
  },
};

export const metamorphose: LabDef = {
  title: "Hormonelle Steuerung der Metamorphose",
  prompt: "Steuere Häutungs- und Juvenilhormon und vergleiche vollkommene und allmähliche Verwandlung.",
  init: () => ({ art: "vollkommen", ecdy: "aus", juv: "hoch" }),
  controls: () => [
    choice("art", "Verwandlungsform", [
      ["vollkommen", "Vollkommen (Schmetterling)"],
      ["allmaehlich", "Allmählich (Heuschrecke)"],
    ]),
    choice("ecdy", "Häutungshormon (Ecdyson)", [
      ["aus", "Ruhe (keine Häutung)"],
      ["ein", "Ausschüttung (Häutungsreiz)"],
    ]),
    choice("juv", "Juvenilhormon-Spiegel", [
      ["hoch", "Hoch (Jugendhormon)"],
      ["niedrig", "Sehr niedrig"],
    ]),
  ],
  goals: (s) => [
    { text: "Löse bei hohem Juvenilhormon eine Wachstumshäutung zur nächsten Larve aus.", met: s.ecdy === "ein" && s.juv === "hoch" },
    { text: "Löse beim Schmetterling mit niedrigem Juvenilhormon die Verpuppung aus.", met: s.art === "vollkommen" && s.ecdy === "ein" && s.juv === "niedrig" },
    { text: "Erreiche bei der Heuschrecke ohne Puppe direkt die nächste bzw. geflügelte Entwicklungsstufe.", met: s.art === "allmaehlich" && s.ecdy === "ein" && s.juv === "niedrig" },
  ],
  draw: (s) => {
    const molt = s.ecdy === "ein";
    const lowJuv = s.juv === "niedrig";
    const result = !molt
      ? "Keine Häutung (Larve wächst nicht)"
      : !lowJuv
        ? "Nächste, größere Larvenstufe"
        : s.art === "vollkommen"
          ? "Puppenstadium → Umbau zum Falter"
          : "Letzte Häutung → erwachsene Heuschrecke (ohne Puppe!)";
    return svg(
      640,
      205,
      `Metamorphose-Steuerung: ${result}`,
      `${panel(6, 6, 628, 193)}
       <rect x="24" y="42" width="160" height="58" rx="10" fill="var(--surface)" stroke="${molt ? P.amber : P.line}" stroke-width="2"/>
       ${label(104, 68, "Häutungshormon", "lbl small strong")}
       ${label(104, 88, molt ? "Ausschüttung aktiv" : "ausgeschaltet", "lbl tiny")}
       <rect x="206" y="42" width="160" height="58" rx="10" fill="var(--surface)" stroke="${lowJuv ? P.purple : P.green}" stroke-width="2"/>
       ${label(286, 68, "Juvenilhormon", "lbl small strong")}
       ${label(286, 88, lowJuv ? "stark abgesunken" : "hoch im Blut", "lbl tiny")}
       ${arrow(372, 71, 404, 71)}
       <rect x="408" y="42" width="208" height="58" rx="10" fill="${P.purple}" fill-opacity="0.16" stroke="${P.purple}" stroke-width="2.2"/>
       ${labels(512, 68, result, "lbl tiny strong", "middle", 16)}
       ${label(24, 152, `Entwicklungstyp: ${s.art === "vollkommen" ? "Ei → Raupe → Puppe → Falter" : "Ei → Nymphen mit wachsenden Flügeln → Imago"}`, "lbl small strong", "start")}`,
    );
  },
  readout: (s) => {
    if (s.ecdy === "aus")
      return "Ohne den Impuls des Häutungshormons platzt der alte Chitinpanzer nicht auf.";
    if (s.juv === "hoch")
      return "Häutungshormon plus hohes Juvenilhormon bewahren den Larvenzustand (reine Größenzunahme).";
    return s.art === "vollkommen"
      ? "Vollkommene Verwandlung: Häutungshormon bei niedrigem Juvenilhormon führt in die Puppenruhe mit völligem Umbau zu Falter."
      : "Allmähliche Verwandlung: Ohne Puppenstadium schlüpft aus der letzten Nymphe direkt das geschlechtsreife Insekt.";
  },
};

export const facettenauge: LabDef = {
  title: "Facettenauge, Bienen-Farbsehen & Linsenauge",
  prompt: "Vergleiche zeitliche Auflösung und Farbspektrum von Honigbiene und Mensch.",
  init: () => ({ eye: "linse", light: "rot" }),
  controls: () => [
    choice("eye", "Augentyp", [
      ["linse", "Linsenauge (Wirbeltier/Mensch)"],
      ["facette", "Facettenauge (Honigbiene)"],
    ]),
    choice("light", "Blütenfarbe", [
      ["rot", "Reines Rot (ohne UV)"],
      ["uv", "Gelb/Blau mit UV-Saftmal"],
    ]),
  ],
  goals: (s) => [
    { text: "Prüfe, warum das Bienen-Facettenauge eine rein rote Blüte schlecht abhebt.", met: s.eye === "facette" && s.light === "rot" },
    { text: "Entdecke das UV-Saftmal als Wegweiser für die Honigbiene.", met: s.eye === "facette" && s.light === "uv" },
    { text: "Vergleiche Bildschärfe und Zeitauflösung mit dem Wirbeltier-Linsenauge.", met: s.eye === "linse" && s.light === "uv" },
  ],
  draw: (s) => {
    const bee = s.eye === "facette";
    const uv = s.light === "uv";
    const visible = bee ? uv : true;
    const hz = bee ? 220 : 60;
    return svg(
      640,
      210,
      `${bee ? "Facettenauge" : "Linsenauge"} bei ${uv ? "UV-Blüte" : "roter Blüte"}`,
      `${panel(6, 6, 628, 198)}
       <circle cx="136" cy="108" r="56" fill="${visible ? (uv ? P.amber : P.red) : P.stone}" fill-opacity="${visible ? 0.35 : 0.4}" stroke="${P.ink}" stroke-width="2"/>
       ${uv && bee ? `<circle cx="136" cy="108" r="22" fill="${P.purple}" fill-opacity="0.92"/>${label(136, 112, "UV-Ziel", "lbl tiny on-dark strong")}` : label(136, 112, visible ? "Blüte klar" : "Dunkel / grau", "lbl small strong")}
       ${label(240, 56, bee ? "Facettenauge (viele Einzelaugen)" : "Linsenauge (verformbare Linse)", "lbl strong", "start")}
       ${label(240, 90, `Zeitauflösung (Bewegungen): bis ${fmtDe(hz)} Bilder/s`, "lbl small", "start")}
       <rect x="240" y="102" width="340" height="14" rx="6" fill="var(--soft)"/>
       <rect x="240" y="102" width="${Math.round((hz / 250) * 340)}" height="14" rx="6" fill="${P.blue}"/>
       ${label(240, 146, bee ? "Räumliche Schärfe geringer, aber extrem großes Blickfeld & UV-Sicht" : "Hohe Detail- & Fernschärfe, Spektrum Blau–Grün–Rot (kein UV)", "lbl tiny muted", "start")}`,
    );
  },
  readout: (s) => {
    if (s.eye === "facette" && s.light === "rot")
      return "Bienen sehen kein langwelliges Rot — eine rein rote Blüte ohne UV-Anteil wirkt auf sie dunkel vor Laub.";
    if (s.eye === "facette")
      return "Mit bis zu über 200 Bildern/s und UV-Wahrnehmung erkennt die Biene schnelle Flugbewegungen und das verborgene UV-Saftmal.";
    return "Das menschliche Linsenauge löst Details in der Ferne viel schärfer auf und sieht Rot, nimmt aber UV-Muster auf Blüten nicht wahr.";
  },
};

const SOILS: Record<string, { name: string; hold: number; air: number; drain: number; note: string }> = {
  sand: { name: "Sandboden (grobe Körner)", hold: 24, air: 52, drain: 76, note: "Weite Grobporen → Wasser sickert schnell durch, gut belüftet" },
  lehm: { name: "Lehmboden (Sand + Schluff + Ton)", hold: 56, air: 28, drain: 44, note: "Ausgewogene Mittelporen → speichert viel nutzbares Wasser bei guter Luft" },
  ton: { name: "Tonboden (feinste Teilchen)", hold: 78, air: 10, drain: 22, note: "Enge Feinporen → hohe Wasserkapazität, neigt verdichtet zu Staunässe" },
};

export const bodenwasser: LabDef = {
  title: "Korngröße und Wasserkapazität im Boden",
  prompt: "Gieße 100 ml Wasser auf Sand, Lehm oder Ton und prüfe den Einfluss von Verdichtung auf Wasser und Bodenluft.",
  init: () => ({ soil: "sand", pack: "verdichtet" }),
  controls: () => [
    choice("soil", "Bodenart (Korngröße)", [
      ["sand", "Sandboden"],
      ["lehm", "Lehmboden"],
      ["ton", "Tonboden"],
    ]),
    choice("pack", "Bodengefüge", [
      ["locker", "Locker-krümelig"],
      ["verdichtet", "Stark verdichtet"],
    ]),
  ],
  goals: (s) => [
    { text: "Prüfe den raschen Wasserdurchlauf in lockerem Sandboden.", met: s.soil === "sand" && s.pack === "locker" },
    { text: "Finde das günstige Verhältnis aus Wasserkapazität und Luft in lockerem Lehm.", met: s.soil === "lehm" && s.pack === "locker" },
    { text: "Beobachte Staunässe und Luftmangel bei verdichtetem Tonboden.", met: s.soil === "ton" && s.pack === "verdichtet" },
  ],
  draw: (s) => {
    const d = SOILS[String(s.soil)] ?? SOILS.sand;
    const dense = s.pack === "verdichtet";
    const hold = dense ? Math.min(92, d.hold + 10) : d.hold;
    const drain = 100 - hold;
    const air = dense ? Math.max(2, d.air - 8) : d.air;
    return svg(
      640,
      215,
      `${d.name} (${s.pack}): ${fmtDe(hold)} ml gehalten`,
      `${panel(6, 6, 628, 203)}
       ${label(28, 34, `${d.name} · Zustand: ${s.pack} · Aufguss: 100 ml`, "lbl small strong", "start")}
       ${label(28, 76, "Im Boden gehalten", "lbl small", "start")}
       <rect x="200" y="60" width="300" height="20" rx="6" fill="var(--soft)"/>
       <rect x="200" y="60" width="${Math.round((hold / 100) * 300)}" height="20" rx="6" fill="${P.blue}"/>
       ${label(514, 75, `${fmtDe(hold)} ml`, "lbl small strong", "start")}
       ${label(28, 114, "Abgelaufen (Sickerwasser)", "lbl small", "start")}
       <rect x="200" y="98" width="300" height="20" rx="6" fill="var(--soft)"/>
       <rect x="200" y="98" width="${Math.round((drain / 100) * 300)}" height="20" rx="6" fill="${P.teal}"/>
       ${label(514, 113, `${fmtDe(drain)} ml`, "lbl small strong", "start")}
       ${label(28, 152, "Luftgehalt im Porenraum", "lbl small", "start")}
       <rect x="200" y="136" width="300" height="20" rx="6" fill="var(--soft)"/>
       <rect x="200" y="136" width="${Math.round((air / 60) * 300)}" height="20" rx="6" fill="${air < 10 ? P.red : P.green}"/>
       ${label(514, 151, `${fmtDe(air)} %`, "lbl small strong", "start")}
       ${label(28, 186, dense ? "Verdichtung zerdrückt Poren → Sauerstoffmangel und Oberflächenabfluss!" : d.note, "lbl tiny muted", "start")}`,
    );
  },
  readout: (s) => {
    const d = SOILS[String(s.soil)] ?? SOILS.sand;
    return `${d.name} (${s.pack}): ${d.note}.`;
  },
};

export const kohlenstoff: LabDef = {
  title: "Humusbildung, Mineralisierung & Kohlenstoffatomkreislauf",
  prompt: "Steuere die Bodenorganismen und prüfe, was mit Laub, Humus und CO₂-Rückfluss geschieht, wenn Herbstlaub komplett entfernt wird.",
  init: () => ({ leaf: "belassen", wuermer: "fehlen", bakterien: "gehemmt" }),
  controls: () => [
    choice("leaf", "Herbstlaub auf dem Boden", [
      ["belassen", "Liegen lassen (Laubschicht)"],
      ["entfernen", "Komplett abtransportieren"],
    ]),
    choice("wuermer", "Regenwürmer & Bodentiere", [
      ["aktiv", "Aktiv"],
      ["fehlen", "Stark reduziert"],
    ]),
    choice("bakterien", "Bakterien & Pilze", [
      ["aktiv", "Aktiv"],
      ["gehemmt", "Gehemmt (z. B. Trockenheit)"],
    ]),
  ],
  goals: (s) => [
    { text: "Beobachte den vollständigen, geschlossenen Kohlenstoffkreislauf.", met: s.leaf === "belassen" && s.wuermer === "aktiv" && s.bakterien === "aktiv" },
    { text: "Prüfe den Laub-Stau bei fehlenden Regenwürmern trotz aktiver Bakterien.", met: s.leaf === "belassen" && s.wuermer === "fehlen" && s.bakterien === "aktiv" },
    { text: "Untersuche den Humusschwund bei dauerhaftem Entfernen des Herbstlaubs.", met: s.leaf === "entfernen" },
  ],
  draw: (s) => {
    const noLeaf = s.leaf === "entfernen";
    const noWorm = s.wuermer === "fehlen";
    const noBac = s.bakterien === "gehemmt";
    const humus = noLeaf ? 15 : noWorm ? 35 : 85;
    const minerals = noLeaf ? 18 : noBac ? 22 : noWorm ? 45 : 88;
    const co2Return = noLeaf ? 20 : noBac ? 25 : 86;
    return svg(
      640,
      215,
      `Kohlenstoffatomkreislauf: Humusaufbau ${fmtDe(humus)} %, Mineralisierung ${fmtDe(minerals)} %`,
      `${panel(6, 6, 628, 203)}
       ${label(28, 34, "Leistung des Boden-Kreislaufs", "lbl small strong", "start")}
       ${label(28, 78, "Humusbildung", "lbl small", "start")}
       <rect x="190" y="62" width="300" height="20" rx="6" fill="var(--soft)"/>
       <rect x="190" y="62" width="${Math.round((humus / 100) * 300)}" height="20" rx="6" fill="${P.earth}"/>
       ${label(504, 77, `${fmtDe(humus)} %`, "lbl small strong", "start")}
       ${label(28, 118, "Mineralisierung", "lbl small", "start")}
       <rect x="190" y="102" width="300" height="20" rx="6" fill="var(--soft)"/>
       <rect x="190" y="102" width="${Math.round((minerals / 100) * 300)}" height="20" rx="6" fill="${P.teal}"/>
       ${label(504, 117, `${fmtDe(minerals)} %`, "lbl small strong", "start")}
       ${label(28, 158, "CO₂-Rückfluss an Luft", "lbl small", "start")}
       <rect x="190" y="142" width="300" height="20" rx="6" fill="var(--soft)"/>
       <rect x="190" y="142" width="${Math.round((co2Return / 100) * 300)}" height="20" rx="6" fill="${P.green}"/>
       ${label(504, 157, `${fmtDe(co2Return)} %`, "lbl small strong", "start")}
       ${label(28, 190, noLeaf ? "Ohne Laubnachschub verhungern Zersetzer und Humus schwindet!" : noWorm ? "Ohne Regenwürmer bleibt Laub unzerkleinert oben liegen." : noBac ? "Ohne Bakterien fehlt die vollständige Mineralisierung." : "Laub → Humusbildung → Mineralisierung & CO₂-Kreislauf geschlossen.", "lbl tiny muted", "start")}`,
    );
  },
  readout: (s) => {
    if (s.leaf === "entfernen")
      return "Fehlender Laubnachschub: Destruenten verlieren Nahrung, Humusgehalt und natürliche Mineralstoff-Nachlieferung brechen ein.";
    if (s.wuermer === "fehlen")
      return "Ohne Regenwürmer wird Falllaub kaum in tiefere Schichten gezogen und mit Mineralien vermischt.";
    if (s.bakterien === "gehemmt")
      return "Stoffwechselvielfältige Bakterien und Pilze sind gehemmt — Humus wird kaum mehr zu Mineralsalzen und CO₂ mineralisiert.";
    return "Geschlossener Kohlenstoffatomkreislauf: Produzenten binden CO₂, Regenwürmer bilden Humus und Bakterien liefern Mineralsalze und CO₂ zurück.";
  },
};
