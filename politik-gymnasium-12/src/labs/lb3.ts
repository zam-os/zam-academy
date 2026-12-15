/**
 * Models for stage 3 (eA: Theorien & Utopien): a two-axis map of political
 * theories, Montesquieu's separation of powers and a check of own utopias
 * against the freiheitliche demokratische Grundordnung.
 */
import { label, labels, P, panel, svg } from "../figures/draw";
import { bool, fmtDe, type LabDef, num, str } from "./core";

export type Stroemung = "liberalismus" | "konservatismus" | "sozialismus";

const PROTOTYP: Record<Stroemung, { umverteilung: number; tradition: number; menschenbild: string; name: string }> = {
  liberalismus: { umverteilung: 20, tradition: 30, menschenbild: "individuum", name: "Liberalismus" },
  konservatismus: { umverteilung: 45, tradition: 85, menschenbild: "gemeinschaft", name: "Konservatismus" },
  sozialismus: { umverteilung: 90, tradition: 20, menschenbild: "verhaeltnisse", name: "Sozialismus" },
};

/** Nearest ideal type on the two axes; a matching Menschenbild counts in its favour. */
export function naechsteStroemung(params: {
  umverteilung: number;
  tradition: number;
  menschenbild: string;
}): { stroemung: Stroemung; distanz: number; eindeutig: boolean } {
  let best: { stroemung: Stroemung; distanz: number; score: number } | undefined;
  for (const key of Object.keys(PROTOTYP) as Stroemung[]) {
    const p = PROTOTYP[key];
    const d = Math.hypot(params.umverteilung - p.umverteilung, params.tradition - p.tradition);
    const score = d - (params.menschenbild === p.menschenbild ? 20 : 0);
    if (!best || score < best.score) best = { stroemung: key, distanz: d, score };
  }
  const match = PROTOTYP[best!.stroemung].menschenbild === params.menschenbild;
  return { stroemung: best!.stroemung, distanz: best!.distanz, eindeutig: match && best!.distanz <= 25 };
}

const MENSCHENBILD: Record<string, string> = {
  individuum: "freies, vernunftbegabtes Individuum",
  gemeinschaft: "in Familie, Tradition und Gemeinschaft eingebunden",
  verhaeltnisse: "durch gesellschaftliche Verhältnisse geprägt",
};

export const ideologieKompassLab: LabDef = {
  title: "Theorien-Kompass",
  prompt:
    "Verorte eine Position: Wie viel staatliche Umverteilung, wie viel Bewahrung von Tradition – und welches Menschenbild?",
  init: () => ({ umverteilung: 50, tradition: 50, menschenbild: "individuum" }),
  controls: () => [
    {
      type: "range",
      key: "umverteilung",
      label: "Staatliche Umverteilung für mehr Gleichheit",
      min: 0,
      max: 100,
      step: 5,
      format: (v) => `${fmtDe(v)} / 100`,
    },
    {
      type: "range",
      key: "tradition",
      label: "Bewahrung gewachsener Ordnungen und Traditionen",
      min: 0,
      max: 100,
      step: 5,
      format: (v) => `${fmtDe(v)} / 100`,
    },
    {
      type: "choice",
      key: "menschenbild",
      label: "Menschenbild",
      options: [
        { value: "individuum", label: "Freies Individuum" },
        { value: "gemeinschaft", label: "Eingebunden in Gemeinschaft" },
        { value: "verhaeltnisse", label: "Geprägt durch Verhältnisse" },
      ],
    },
  ],
  goals: (s) => {
    const r = naechsteStroemung({
      umverteilung: num(s, "umverteilung"),
      tradition: num(s, "tradition"),
      menschenbild: str(s, "menschenbild"),
    });
    return [
      { text: "Bilde ein eindeutig liberales Profil.", met: r.eindeutig && r.stroemung === "liberalismus" },
      { text: "Bilde ein eindeutig konservatives Profil.", met: r.eindeutig && r.stroemung === "konservatismus" },
      { text: "Bilde ein eindeutig sozialistisches Profil.", met: r.eindeutig && r.stroemung === "sozialismus" },
    ];
  },
  draw: (s) => {
    const u = num(s, "umverteilung");
    const t = num(s, "tradition");
    const X = (v: number) => 90 + v * 4.6;
    const Y = (v: number) => 200 - v * 1.7;
    const r = naechsteStroemung({ umverteilung: u, tradition: t, menschenbild: str(s, "menschenbild") });
    const colours: Record<Stroemung, string> = { liberalismus: P.blue, konservatismus: P.slate, sozialismus: P.red };
    return svg(
      620,
      250,
      "Zwei Achsen politischer Theorien",
      `${panel(10, 10, 600, 230)}
       <line x1="90" y1="200" x2="560" y2="200" stroke="var(--line)" stroke-width="2"/>
       <line x1="90" y1="200" x2="90" y2="26" stroke="var(--line)" stroke-width="2"/>
       ${label(325, 226, "staatliche Umverteilung →", "lbl tiny")}
       ${labels(48, 100, "Tradition\n↑", "lbl tiny", "middle", 14)}
       ${(Object.keys(PROTOTYP) as Stroemung[])
         .map((k) => {
           const p = PROTOTYP[k];
           return `<ellipse cx="${X(p.umverteilung)}" cy="${Y(p.tradition)}" rx="${25 * 4.6}" ry="${25 * 1.7}" fill="${colours[k]}" opacity="${r.stroemung === k ? 0.28 : 0.12}"/>${label(X(p.umverteilung), Y(p.tradition) + 4, p.name, "lbl tiny strong")}`;
         })
         .join("")}
       <circle cx="${X(u)}" cy="${Y(t)}" r="9" fill="var(--f-ink)" stroke="var(--f-panel)" stroke-width="3"/>`,
    );
  },
  readout: (s) => {
    const r = naechsteStroemung({
      umverteilung: num(s, "umverteilung"),
      tradition: num(s, "tradition"),
      menschenbild: str(s, "menschenbild"),
    });
    return `Am nächsten liegt der ${PROTOTYP[r.stroemung].name}${r.eindeutig ? " – das Profil ist eindeutig" : " – das Profil ist noch gemischt"}. Menschenbild: ${MENSCHENBILD[str(s, "menschenbild")]}. Reale Parteien verbinden meist Elemente mehrerer Strömungen.`;
  },
};

export type Ordnung = "absolutismus" | "konzentration" | "gewaltenteilung" | "verfassungsstaat";

export function bewerteGewalten(params: {
  legislative: string;
  exekutive: string;
  judikative: string;
  volk: boolean;
}): Ordnung {
  const { legislative, exekutive, judikative, volk } = params;
  const krone = [legislative, exekutive, judikative].filter((h) => h === "krone").length;
  if (krone === 3) return "absolutismus";
  if (krone >= 2) return "konzentration";
  if (volk && exekutive === "regierung") return "verfassungsstaat";
  return "gewaltenteilung";
}

const ORDNUNG_TEXT: Record<Ordnung, string> = {
  absolutismus: "Absolutismus: Der Monarch macht die Gesetze, führt sie aus und richtet. Nach Montesquieu gibt es dann keine Freiheit.",
  konzentration: "Machtkonzentration: Zwei Gewalten liegen in derselben Hand – Willkür ist möglich.",
  gewaltenteilung: "Gewaltenteilung nach Montesquieu: Gesetzgebung, Ausführung und Rechtsprechung liegen in verschiedenen Händen und begrenzen sich gegenseitig.",
  verfassungsstaat: "Demokratischer Verfassungsstaat: Gewaltenteilung und Volkssouveränität (Rousseau) – alle Staatsgewalt geht vom Volke aus (Art. 20 GG).",
};

export const gewaltenteilungLab: LabDef = {
  title: "Gewaltenteilungs-Labor",
  prompt:
    "Verteile die drei Gewalten und entscheide, ob das Parlament vom Volk gewählt wird. Welche Ordnung entsteht?",
  init: () => ({ legislative: "krone", exekutive: "krone", judikative: "gerichte", volk: false }),
  controls: () => [
    {
      type: "choice",
      key: "legislative",
      label: "Gesetzgebung",
      options: [
        { value: "krone", label: "Monarch" },
        { value: "parlament", label: "Parlament" },
      ],
    },
    {
      type: "choice",
      key: "exekutive",
      label: "Ausführung",
      options: [
        { value: "krone", label: "Monarch" },
        { value: "regierung", label: "Gewählte Regierung" },
      ],
    },
    {
      type: "choice",
      key: "judikative",
      label: "Rechtsprechung",
      options: [
        { value: "krone", label: "Monarch" },
        { value: "gerichte", label: "Unabhängige Gerichte" },
      ],
    },
    { type: "toggle", key: "volk", label: "Das Parlament wird vom Volk gewählt (Volkssouveränität)" },
  ],
  goals: (s) => {
    const o = bewerteGewalten({
      legislative: str(s, "legislative"),
      exekutive: str(s, "exekutive"),
      judikative: str(s, "judikative"),
      volk: bool(s, "volk"),
    });
    return [
      { text: "Stelle eine absolutistische Ordnung her.", met: o === "absolutismus" },
      { text: "Verwirkliche Montesquieus Gewaltenteilung mit dem Monarchen als ausführender Gewalt.", met: o === "gewaltenteilung" && str(s, "exekutive") === "krone" },
      { text: "Baue einen demokratischen Verfassungsstaat.", met: o === "verfassungsstaat" },
    ];
  },
  draw: (s) => {
    const holder: Record<string, string> = { krone: "Monarch", parlament: "Parlament", regierung: "Regierung", gerichte: "Gerichte" };
    const colour: Record<string, string> = { krone: P.rust, parlament: P.teal, regierung: P.blue, gerichte: P.plum };
    const cols = [
      ["Gesetzgebung", str(s, "legislative")],
      ["Ausführung", str(s, "exekutive")],
      ["Rechtsprechung", str(s, "judikative")],
    ];
    const o = bewerteGewalten({
      legislative: str(s, "legislative"),
      exekutive: str(s, "exekutive"),
      judikative: str(s, "judikative"),
      volk: bool(s, "volk"),
    });
    return svg(
      620,
      230,
      "Verteilung der drei Gewalten",
      `${panel(10, 10, 600, 210)}
       <path d="M310 22 L560 70 L60 70 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
       ${label(310, 60, "Staat", "lbl small strong")}
       ${cols
         .map(
           ([name, h], i) =>
             `<rect x="${88 + i * 160}" y="78" width="124" height="96" rx="8" fill="${colour[h]}" opacity="0.8"/>${label(150 + i * 160, 104, name, "lbl tiny on-dark strong")}${label(150 + i * 160, 140, holder[h], "lbl small on-dark strong")}`,
         )
         .join("")}
       <rect x="60" y="178" width="500" height="10" fill="var(--line)"/>
       ${label(310, 208, bool(s, "volk") ? "Fundament: Volkssouveränität (Wahlen)" : "Fundament: Herrschaft ohne Wahl", "lbl tiny strong")}
       ${o === "absolutismus" || o === "konzentration" ? `<line x1="88" y1="126" x2="532" y2="126" stroke="${P.red}" stroke-width="4" stroke-dasharray="10 6"/>` : ""}`,
    );
  },
  readout: (s) =>
    ORDNUNG_TEXT[
      bewerteGewalten({
        legislative: str(s, "legislative"),
        exekutive: str(s, "exekutive"),
        judikative: str(s, "judikative"),
        volk: bool(s, "volk"),
      })
    ],
};

/** Checks an own utopia: compatible with the fdGO only if decided democratically and opposition remains possible. */
export function pruefeUtopie(params: {
  weg: string;
  opposition: boolean;
  tempo: string;
}): { fdgo: boolean; realistisch: boolean } {
  return {
    fdgo: params.weg === "parlament" && params.opposition,
    realistisch: params.tempo === "schrittweise",
  };
}

const VISION: Record<string, string> = {
  klima: "klimaneutrale Städte",
  ki: "KI-gestützte Verwaltung",
  beteiligung: "Bürgerräte in jeder Gemeinde",
};

export const utopiePruefstandLab: LabDef = {
  title: "Utopie-Prüfstand",
  prompt:
    "Wähle eine Vision und lege fest, wie sie verwirklicht werden soll. Ist sie mit der freiheitlichen demokratischen Grundordnung vereinbar – und realistisch?",
  init: () => ({ vision: "klima", weg: "experten", opposition: true, tempo: "sofort" }),
  controls: () => [
    {
      type: "choice",
      key: "vision",
      label: "Vision",
      options: Object.entries(VISION).map(([value, l]) => ({ value, label: l })),
    },
    {
      type: "choice",
      key: "weg",
      label: "Wer entscheidet über die Umsetzung?",
      options: [
        { value: "parlament", label: "Gewähltes Parlament" },
        { value: "experten", label: "Nicht gewählter Expertenrat" },
        { value: "fuehrung", label: "Eine Partei oder Führungsperson" },
      ],
    },
    { type: "toggle", key: "opposition", label: "Kritik und Opposition bleiben erlaubt" },
    {
      type: "choice",
      key: "tempo",
      label: "Tempo",
      options: [
        { value: "schrittweise", label: "In korrigierbaren Schritten" },
        { value: "sofort", label: "Sofort und vollständig" },
      ],
    },
  ],
  goals: (s) => {
    const r = pruefeUtopie({ weg: str(s, "weg"), opposition: bool(s, "opposition"), tempo: str(s, "tempo") });
    return [
      {
        text: "Zeige, wann eine Utopie zur Diktatur wird: Führung setzt durch, Opposition verboten.",
        met: str(s, "weg") === "fuehrung" && !bool(s, "opposition"),
      },
      { text: "Finde einen fdGO-konformen, aber unrealistischen Entwurf.", met: r.fdgo && !r.realistisch },
      { text: "Finde einen fdGO-konformen und realistischen Entwurf.", met: r.fdgo && r.realistisch },
    ];
  },
  draw: (s) => {
    const r = pruefeUtopie({ weg: str(s, "weg"), opposition: bool(s, "opposition"), tempo: str(s, "tempo") });
    const row = (y: number, t: string, ok: boolean) =>
      `<rect x="40" y="${y}" width="540" height="40" rx="10" fill="${ok ? P.green : P.red}" opacity="0.18"/>
       <circle cx="66" cy="${y + 20}" r="11" fill="${ok ? P.green : P.red}"/>
       ${label(64, y + 25, ok ? "✓" : "✗", "lbl small on-dark strong")}
       ${label(90, y + 25, t, "lbl small strong", "start")}`;
    return svg(
      620,
      220,
      "Prüfung einer eigenen Utopie",
      `${panel(10, 10, 600, 200)}
       ${label(310, 40, `Vision: ${VISION[str(s, "vision")]}`, "lbl small strong")}
       ${row(58, "Demokratisch beschlossen und änderbar", str(s, "weg") === "parlament")}
       ${row(106, "Pluralismus: Opposition und Kritik möglich", bool(s, "opposition"))}
       ${row(154, "Realistisch: in korrigierbaren Schritten", r.realistisch)}`,
    );
  },
  readout: (s) => {
    const r = pruefeUtopie({ weg: str(s, "weg"), opposition: bool(s, "opposition"), tempo: str(s, "tempo") });
    if (str(s, "weg") === "fuehrung" && !bool(s, "opposition"))
      return "Unvereinbar mit der fdGO: Wer eine Utopie gegen alle Kritik durchsetzt, errichtet eine Diktatur – so werden Utopien zu Dystopien.";
    if (!r.fdgo)
      return "Problematisch: Ohne gewähltes Parlament oder ohne erlaubte Opposition fehlt die demokratische Legitimation.";
    return r.realistisch
      ? "fdGO-konform und realistisch: Die Vision wird demokratisch beschlossen, bleibt kritisierbar und lässt sich Schritt für Schritt korrigieren."
      : "fdGO-konform, aber unrealistisch: Eine sofortige Gesamtumsetzung unterschätzt Kosten, Nebenwirkungen und widerstreitende Interessen.";
  },
};
