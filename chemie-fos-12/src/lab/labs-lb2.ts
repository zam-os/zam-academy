import {
  ALKOHOLE,
  FRAKTIONEN,
  GRUPPEN,
  LOESEMITTEL,
  LOESLICHKEIT_TEXT,
  LOESTOFFE,
  SAEUREN,
  esterBildung,
  fraktionBei,
  loeslichkeitsStufe,
  molekuel,
  wechselwirkung,
  zahl,
  type Funktionsgruppe,
  type Molekuel,
} from "../chemistry/model-lb2";
import type { LabDefinition, LabValues, ReadoutValues } from "../model/types";
import { experimentLabs, type Experiment } from "./experiment";
import { choice, goal, range, read } from "./kit";
import {
  arrow,
  circle,
  line,
  open,
  polygon,
  rect,
  text,
  textLines,
  textWidth,
  wrapToWidth,
} from "./svg";

/**
 * Labore des Lernbereichs 2: Nomenklatur, Elementnachweis, Destillation,
 * Löslichkeit, Veresterung und Verseifung.
 */

// ─── Nomenklatur mit funktionellen Gruppen ──────────────────────────────

const GRUPPEN_IDS: Funktionsgruppe[] = [
  "alkohol",
  "aldehyd",
  "keton",
  "carbonsaeure",
  "ester",
  "halogen",
];

/**
 * Text in eine Spalte umbrechen. Gebrochen wird an Wortgrenzen; ein einzelnes
 * langes Wort bleibt ungeteilt in seiner Zeile, damit kein Name zerrissen wird.
 */
function spaltenZeilen(content: string, spaltenBreite: number, cls: string): string[] {
  const woerter = content.split(/\s+/).filter(Boolean);
  const langstes = woerter.reduce((max, wort) => Math.max(max, textWidth(wort, cls)), 0);
  return wrapToWidth(content, Math.max(spaltenBreite, langstes), cls);
}

/** Die Gruppe, die an der gezeichneten Stelle hängt. */
function gruppeLabel(m: Molekuel): string {
  switch (m.gruppe) {
    case "alkohol":
      return "−OH";
    case "aldehyd":
      return "−CHO";
    case "keton":
      return ">C=O";
    case "carbonsaeure":
      return "−COOH";
    case "ester":
      return "−COOCH₃";
    case "halogen":
      return "−Cl";
  }
}

/** Zeichnet die Kohlenstoffkette mit der funktionellen Gruppe. */
function ketteZeichnung(m: Molekuel, kette: number): string {
  const anzahl = Math.max(2, Math.min(4, kette));
  const x0 = 260 - ((anzahl - 1) * 62) / 2;
  const y = 104;
  let out = "";
  for (let i = 0; i < anzahl; i++) {
    const x = x0 + i * 62;
    out += circle(x, y, 16, "lab-fill-a") + text(x, y + 5, "C", "lab-text-big", "middle");
    if (i > 0) out += line(x - 46, y, x - 18, y, "lab-bond");
  }
  const stelle = m.gruppe === "aldehyd" || m.gruppe === "carbonsaeure" || m.gruppe === "ester"
    ? 0
    : Math.min(anzahl - 1, Math.max(0, m.position - 1));
  const x = x0 + stelle * 62;
  const beschriftung = gruppeLabel(m);
  out += line(x, y + 16, x, y + 46, "lab-bond");
  const breite = beschriftung.length * 7 + 14;
  out += rect(x - breite / 2, y + 46, breite, 24, "lab-box", 'rx="6"');
  out += text(x, y + 63, beschriftung, "lab-text-small", "middle");
  return out;
}

/** Zwei Balken: Siedepunkt des Moleküls und des zugrunde liegenden Alkans. */
function siedepunktBalken(m: Molekuel): string {
  const min = -120;
  const max = 200;
  const x0 = 60;
  const breite = 400;
  const skala = (t: number) => x0 + (breite * (t - min)) / (max - min);
  const werte = m.siedepunkt === null ? [] : [
    { label: m.name, wert: m.siedepunkt, klasse: "lab-bar-a" },
    { label: m.alkan.name, wert: m.alkan.siedepunkt, klasse: "lab-bar-b" },
  ];
  let out = line(x0, 258, x0 + breite, 258, "lab-axis");
  for (const t of [-100, -50, 0, 50, 100, 150, 200]) {
    out += line(skala(t), 254, skala(t), 262, "lab-guide");
    out += text(skala(t), 274, String(t), "lab-text-tick", "middle");
  }
  werte.forEach((w, i) => {
    const y = 194 + i * 32;
    const ende = skala(w.wert);
    out += rect(x0, y, Math.max(2, ende - x0), 16, w.klasse, 'rx="3"');
    out += text(x0, y - 4, `${w.label}: ${zahl(w.wert, 1)} °C`, "lab-text-small");
    out += text(Math.min(x0 + breite, ende + 6), y + 12, `${zahl(w.wert, 1)} °C`, "lab-text-tick");
  });
  if (m.siedepunkt !== null) {
    const delta = m.siedepunkt - m.alkan.siedepunkt;
    out += text(x0 + breite, 252, `ΔT = ${zahl(delta, 1)} K`, "lab-text-small", "end");
  }
  return out;
}

/** Fünf Stufen von unlöslich bis beliebig. */
function loeslichkeitsSkala(stufe: number): string {
  let out = "";
  for (let i = 0; i < 5; i++) {
    const x = 258 + i * 40;
    const gefuellt = i < stufe;
    out += rect(x, 288, 32, 16, gefuellt ? "lab-fill-ok-strong" : "lab-chip", 'rx="4"');
    out += text(x + 16, 300, String(i), "lab-text-tick", "middle");
  }
  out += text(60, 300, "Löslichkeit in Wasser:", "lab-text-small");
  return out;
}

export const nomenklaturLab: LabDefinition = {
  kind: "nomenklatur-organik",
  title: "Name, Summenformel und Eigenschaften organischer Moleküle",
  intro:
    "Stelle Kettengliederzahl, funktionelle Gruppe und deren Position ein. Der Name folgt aus diesen drei Angaben; danach vergleichst du Siedepunkt und Löslichkeit mit dem zugrunde liegenden Alkan.",
  params: [
    range("kette", "C-Atome in der Kette", 2, 4, 3, 1),
    choice("gruppe", "Funktionelle Gruppe", GRUPPEN.map((g) => g.name), 0),
    range("position", "Position der Gruppe", 1, 4, 1, 1),
  ],
  readouts: [
    read("name", "IUPAC-Name", (v) => molekuel(v.kette, GRUPPEN_IDS[v.gruppe] ?? "alkohol", v.position).name),
    read("formel", "Summenformel", (v) => molekuel(v.kette, GRUPPEN_IDS[v.gruppe] ?? "alkohol", v.position).formel),
    read("siedepunkt", "Siedepunkt", (v) => {
      const m = molekuel(v.kette, GRUPPEN_IDS[v.gruppe] ?? "alkohol", v.position);
      return m.siedepunkt === null ? "—" : `${zahl(m.siedepunkt, 1)} °C`;
    }),
    read("alkan", "Zum Vergleich: Alkan", (v) => {
      const m = molekuel(v.kette, GRUPPEN_IDS[v.gruppe] ?? "alkohol", v.position);
      return `${m.alkan.name}, ${zahl(m.alkan.siedepunkt, 1)} °C`;
    }),
    read("deltaT", "Siedepunkt-Differenz zum Alkan", (v) => {
      const m = molekuel(v.kette, GRUPPEN_IDS[v.gruppe] ?? "alkohol", v.position);
      return m.siedepunkt === null ? 0 : m.siedepunkt - m.alkan.siedepunkt;
    }, "K", 1),
    read("wasser", "Löslichkeit in Wasser", (v) => {
      const m = molekuel(v.kette, GRUPPEN_IDS[v.gruppe] ?? "alkohol", v.position);
      return m.gueltig ? m.wasser : "—";
    }),
    read("hinweis", "Regel", (v) => molekuel(v.kette, GRUPPEN_IDS[v.gruppe] ?? "alkohol", v.position).hinweis),
  ],
  goals: [
    goal("g-ethanol", "Nenne Ethanol und vergleiche seinen Siedepunkt mit Ethan", (_v, r) =>
      r.name === "Ethanol" && Number(r.deltaT) > 150),
    goal("g-ester", "Nenne den Ester Methylbutanoat", (_v, r) => r.name === "Methylbutanoat"),
    goal("g-keton", "Finde die Stellung, die es für ein Keton nicht gibt", (v, r) =>
      v.gruppe === 2 && v.position === 1 && String(r.hinweis).includes("Aldehyd")),
  ],
  view: {
    render: (v: LabValues, r: ReadoutValues) => {
      const m = molekuel(v.kette, GRUPPEN_IDS[v.gruppe] ?? "alkohol", v.position);
      const name = String(r.name ?? "");
      let out = open(`${name} – Molekülmodell`);
      out += text(260, 30, name, "lab-text-big", "middle");
      out += text(260, 52, String(r.formel ?? ""), "lab-text", "middle");
      out += text(260, 72, `Funktionelle Gruppe: ${GRUPPEN[v.gruppe]?.name ?? "—"}`, "lab-text-small", "middle");
      out += ketteZeichnung(m, v.kette);
      out += siedepunktBalken(m);
      out += loeslichkeitsSkala(m.gueltig ? m.loeslichkeit : 0);
      out += textLines(260, 320, String(r.hinweis ?? ""), 480, "lab-text-small", "middle", 16);
      return out + "</svg>";
    },
  },
};

// ─── Elementnachweis (Modellversuch) ────────────────────────────────────

export const EXPERIMENTS: Record<string, Experiment> = {
  elementnachweis: {
    title: "Elemente in organischen Molekülen nachweisen",
    options: [
      "Nur Kohlenstoff",
      "Nur Wasserstoff",
      "Nur Sauerstoff",
      "Kohlenstoff und Wasserstoff",
      "Kohlenstoff, Wasserstoff und Sauerstoff",
    ],
    cases: [
      {
        name: "Kalkwasser trübt sich milchig",
        observation:
          "Das klare Kalkwasser wird milchig: Es ist Calciumcarbonat entstanden. Damit ist der Kohlenstoff der Probe nachgewiesen.",
        answer: 0,
      },
      {
        name: "Kobaltchlorid-Papier färbt sich rosa",
        observation:
          "Das blaue Kobaltchlorid-Papier färbt sich rosa: Es ist Wasser entstanden. Damit ist der Wasserstoff der Probe nachgewiesen.",
        answer: 1,
      },
      {
        name: "Differenzmethode mit Kupfer(II)-oxid",
        observation:
          "Das schwarze Kupfer(II)-oxid wird zu rotem Kupfer reduziert, die Verbindung wird oxidiert. Aus der Einwaage und den Massen von Kohlenstoffdioxid und Wasser ergibt sich der Sauerstoffanteil der Probe.",
        answer: 2,
      },
      {
        name: "Verbrennung liefert Ruß und Kondenswasser",
        observation:
          "Der Ruß belegt Kohlenstoff, das Kondenswasser belegt Wasserstoff: In der Verbrennung sind beide Elemente nachgewiesen.",
        answer: 3,
      },
    ],
  },
};

const INTROS: Record<string, string> = {
  elementnachweis:
    "Wähle einen Versuch, stelle deine Vermutung auf und starte den Modellversuch. Trage danach ein, welches Element der Befund zeigt.",
};

// ─── Destillation ───────────────────────────────────────────────────────

export const destillationLab: LabDefinition = {
  kind: "destillation",
  title: "Destillation: Siedebereiche und Fraktionen — Modell der Raffineriedestillation, kein Versuch im Unterricht",
  intro:
    "Das Modell zeigt die Raffineriedestillation, keine Versuchsanleitung für den Unterricht. Stelle die Temperatur am Destillat ein und beobachte, welche Fraktion gerade abläuft. Mit den Mengen an Destillat und Rückstand bestimmst du den Massenanteil.",
  params: [
    range("temperatur", "Temperatur am Destillat", 20, 300, 40, 10, "°C"),
    range("destillat", "Destillatmenge", 50, 500, 100, 10, "kg"),
    range("rueckstand", "Rückstandsmenge im Kolben", 20, 300, 200, 10, "kg"),
  ],
  readouts: [
    read("fraktion", "Fraktion am Thermometer", (v) => fraktionBei(v.temperatur).name),
    read("bereich", "Siedebereich", (v) => {
      const f = fraktionBei(v.temperatur);
      return `${zahl(f.von, 0)} °C bis ${zahl(f.bis, 0)} °C`;
    }),
    read("ausgang", "Ausgangsmenge", (v) => v.destillat + v.rueckstand, "kg", 0),
    read("anteil", "Massenanteil Destillat", (v) =>
      (v.destillat / (v.destillat + v.rueckstand)) * 100, "%", 1),
  ],
  goals: [
    goal("g-kerosin", "Stelle die Temperatur so ein, dass Kerosin destilliert", (v) =>
      fraktionBei(v.temperatur).name === "Kerosin"),
    goal("g-anteil", "Erhöhe den Massenanteil des Destillats auf über 60 %", (_v, r) =>
      Number(r.anteil) > 60),
    goal("g-diesel", "Stelle die Temperatur auf den Bereich der Dieselfraktion", (v) =>
      fraktionBei(v.temperatur).name === "Diesel"),
  ],
  view: {
    render: (v: LabValues, r: ReadoutValues) => {
      const f = fraktionBei(v.temperatur);
      const min = 20;
      const max = 300;
      const x0 = 40;
      const breite = 440;
      const skala = (t: number) => x0 + (breite * (t - min)) / (max - min);
      let out = open(`Destillation bei ${zahl(v.temperatur, 0)} °C: ${f.name}`);
      out += polygon([
        { x: 96, y: 120 }, { x: 40, y: 226 }, { x: 152, y: 226 },
      ], "lab-glass");
      out += line(96, 120, 96, 96, "lab-tube");
      out += line(80, 168, 88, 168, "lab-thermo");
      out += circle(84, 168, 7, "lab-thermo");
      out += text(96, 104, `${zahl(v.temperatur, 0)} °C`, "lab-text-small", "middle");
      out += arrow(158, 170, 216, 170, "lab-side-a");
      out += rect(216, 156, 96, 28, "lab-glass-box", 'rx="8"');
      out += text(264, 175, "Kühler", "lab-text-small", "middle");
      out += arrow(312, 170, 360, 170, "lab-side-a");
      out += polygon([
        { x: 400, y: 150 }, { x: 372, y: 228 }, { x: 428, y: 228 },
      ], "lab-glass");
      out += rect(378, 214, 44, 14, "lab-fill-a", 'rx="3"');
      out += text(400, 244, "Destillat", "lab-text-small", "middle");
      // Temperaturachse mit den Fraktionsbereichen. Jede Spalte trägt ihren
      // Namen in zwei Zeilen, damit er nicht in die Nachbarspalte ragt.
      const saeulen = FRAKTIONEN.map((band) => {
        const von = skala(Math.max(band.von, min));
        const bis = skala(Math.min(band.bis, max));
        const zeilen = bis - von > 44 ? spaltenZeilen(band.name, bis - von, "lab-text-tick") : [];
        return { band, von, bis, zeilen };
      });
      const zeilenHoehe = 13;
      const spaltenHoehe = 8 + Math.max(1, ...saeulen.map((s) => s.zeilen.length)) * zeilenHoehe;
      for (const spalte of saeulen) {
        if (spalte.bis <= spalte.von) continue;
        out += rect(spalte.von, 264, spalte.bis - spalte.von, spaltenHoehe, spalte.band.von < 0 ? "lab-chip" : "lab-fill-a", 'rx="3"');
        const ersteZeile = 264 + (spaltenHoehe - spalte.zeilen.length * zeilenHoehe) / 2 + 10;
        spalte.zeilen.forEach((zeile, i) => {
          out += text((spalte.von + spalte.bis) / 2, ersteZeile + i * zeilenHoehe, zeile, "lab-text-tick", "middle");
        });
      }
      // Temperaturmarke über der Achse, sie kreuzt keine Spaltenbeschriftung.
      out += line(skala(v.temperatur), 252, skala(v.temperatur), 258, "lab-side-b");
      out += polygon([
        { x: skala(v.temperatur) - 5, y: 258 },
        { x: skala(v.temperatur) + 5, y: 258 },
        { x: skala(v.temperatur), y: 264 },
      ], "lab-side-b");
      out += text(skala(v.temperatur), 312, `${zahl(v.temperatur, 0)} °C`, "lab-text-small", "middle");
      out += text(40, 244, `Fraktion: ${f.name}`, "lab-text");
      out += text(40, 330, `Destillat ${zahl(v.destillat, 0)} kg, Rückstand ${zahl(v.rueckstand, 0)} kg, Anteil ${zahl(Number(r.anteil ?? 0), 1)} %`, "lab-text-small");
      return out + "</svg>";
    },
  },
};

// ─── Löslichkeit und Lösungsmittel ──────────────────────────────────────

export const loeslichkeitLab: LabDefinition = {
  kind: "loeslichkeit",
  title: "Lösemittel wählen: Löslichkeit und Wechselwirkungen",
  intro:
    "Wähle das Lösemittel und den gelösten Stoff. Das Modell vergleicht die Mischbarkeit und begründet das Ergebnis mit der Molekülstruktur und den zwischenmolekularen Wechselwirkungen.",
  params: [
    choice("loesemittel", "Lösemittel", LOESEMITTEL.map((l) => l.name), 0),
    choice("loestoff", "Gelöster Stoff", LOESTOFFE.map((s) => s.name), 1),
  ],
  readouts: [
    read("stufe", "Löslichkeitsstufe", (v) =>
      loeslichkeitsStufe(LOESTOFFE[v.loestoff]?.name ?? "", LOESEMITTEL[v.loesemittel]?.name ?? ""), "", 0),
    read("text", "Löslichkeit", (v) =>
      LOESLICHKEIT_TEXT[loeslichkeitsStufe(LOESTOFFE[v.loestoff]?.name ?? "", LOESEMITTEL[v.loesemittel]?.name ?? "")]),
    read("wechselwirkung", "Dominante Wechselwirkung", (v) => {
      const wechsel = wechselwirkung(
        LOESEMITTEL[v.loesemittel] ?? LOESEMITTEL[0],
        LOESTOFFE[v.loestoff] ?? LOESTOFFE[0],
      );
      return wechsel.typ;
    }),
    read("begruendung", "Begründung", (v) => {
      const wechsel = wechselwirkung(
        LOESEMITTEL[v.loesemittel] ?? LOESEMITTEL[0],
        LOESTOFFE[v.loestoff] ?? LOESTOFFE[0],
      );
      return wechsel.text;
    }),
  ],
  goals: [
    goal("g-wasser-oel", "Zeige, dass Öl in Wasser unlöslich ist", (v, r) =>
      v.loesemittel === 0 && v.loestoff === 0 && Number(r.stufe) === 0),
    goal("g-hexan-oel", "Finde das Lösungsmittel für Öl ohne polare Wechselwirkungen", (v, r) =>
      v.loestoff === 0 && v.loesemittel === 1 && Number(r.stufe) === 4),
    goal("g-benzoetanol", "Begründe die Löslichkeit von Benzoesäure in Ethanol", (v, r) =>
      v.loestoff === 4 && v.loesemittel === 2 && Number(r.stufe) === 3),
  ],
  view: {
    render: (v: LabValues, r: ReadoutValues) => {
      const loesemittel = LOESEMITTEL[v.loesemittel] ?? LOESEMITTEL[0];
      const loestoff = LOESTOFFE[v.loestoff] ?? LOESTOFFE[0];
      const stufe = Number(r.stufe ?? 0);
      const wechsel = wechselwirkung(loesemittel, loestoff);
      let out = open(`${loestoff.name} in ${loesemittel.name}`);
      // Becher mit dem gelösten Stoff.
      out += rect(40, 150, 100, 110, "lab-glass", 'rx="6"');
      out += circle(90, 205, 16, "lab-fill-b-strong");
      out += text(90, 276, loestoff.name, "lab-text-small", "middle");
      out += text(90, 292, loestoff.formel, "lab-text-tick", "middle");
      out += text(90, 138, "gelöster Stoff", "lab-text-small", "middle");
      out += arrow(150, 205, 206, 205, "lab-side-a");
      // Becher mit dem Lösungsmittel.
      out += rect(216, 150, 100, 110, "lab-glass", 'rx="6"');
      out += rect(220, 176, 92, 80, "lab-water", 'rx="4"');
      out += text(266, 276, loesemittel.name, "lab-text-small", "middle");
      out += text(266, 292, loesemittel.formel, "lab-text-tick", "middle");
      out += text(266, 138, "Lösemittel", "lab-text-small", "middle");
      out += arrow(326, 205, 382, 205, "lab-side-a");
      // Ergebnisbecher.
      out += rect(392, 150, 100, 110, "lab-glass", 'rx="6"');
      if (stufe >= 3) {
        out += rect(396, 170, 92, 86, "lab-fill-ok-strong", 'rx="4"');
        out += text(442, 214, "homogen", "lab-text-small", "middle");
      } else if (stufe === 2) {
        out += rect(396, 186, 92, 70, "lab-fill-a", 'rx="4"');
        out += text(442, 226, "gelöst", "lab-text-small", "middle");
      } else if (stufe === 1) {
        out += rect(396, 214, 92, 42, "lab-fill-b", 'rx="4"');
        out += text(442, 238, "wenig gelöst", "lab-text-tick", "middle");
      } else {
        out += rect(396, 226, 92, 30, "lab-fill-bad", 'rx="4"');
        out += text(442, 246, "zwei Schichten", "lab-text-tick", "middle");
      }
      out += text(442, 276, "Mischung", "lab-text-small", "middle");
      // Wechselwirkungen.
      for (let i = 0; i < 3; i++) {
        const y = 96 + i * 14;
        if (wechsel.passt && loestoff.polar && loesemittel.wasserstoffbruecke) {
          out += line(250, y, 290, y, "lab-hbond");
        } else if (wechsel.passt) {
          out += line(250, y, 290, y, "lab-vdw");
        } else {
          out += line(250, y, 290, y, "lab-dashed");
        }
      }
      out += text(270, 76, wechsel.typ, "lab-text-small", "middle");
      // Löslichkeitsskala.
      for (let i = 0; i < 5; i++) {
        const x = 180 + i * 34;
        out += rect(x, 302, 26, 14, i < stufe ? "lab-fill-ok-strong" : "lab-chip", 'rx="3"');
      }
      out += text(60, 332, `Stufe ${stufe} von 4: ${String(r.text ?? "")}`, "lab-text-small");
      return out + "</svg>";
    },
  },
};

// ─── Veresterung ────────────────────────────────────────────────────────

const SAEURENMASSE = 120;

export const veresterungLab: LabDefinition = {
  kind: "veresterung",
  title: "Veresterung: Edukte, Produkt und abgespaltenes Wasser",
  intro:
    `Wähle Alkohol und Carbonsäure und stelle die Masse des Alkohols ein. Die Carbonsäure liegt mit ${SAEURENMASSE} g im Überschuss vor: Katalytisch wirken H⁺-Ionen, ein Teil der Säure wird zum Ester umgesetzt.`,
  params: [
    choice("alkohol", "Alkohol", ALKOHOLE.map((a) => a.name), 1),
    choice("saeure", "Carbonsäure", SAEUREN.map((s) => s.name), 0),
    range("masse", "Masse des Alkohols", 10, 120, 30, 1, "g"),
  ],
  readouts: [
    read("gleichung", "Reaktionsgleichung", (v) => {
      const alkohol = ALKOHOLE[v.alkohol] ?? ALKOHOLE[1];
      const saeure = SAEUREN[v.saeure] ?? SAEUREN[0];
      return esterBildung(alkohol, saeure).gleichung;
    }),
    read("nAlkohol", "Stoffmenge Alkohol", (v) => {
      const alkohol = ALKOHOLE[v.alkohol] ?? ALKOHOLE[1];
      return v.masse / alkohol.masse;
    }, "mol", 3),
    read("nEster", "Stoffmenge Ester (theoretisch)", (v) => {
      const alkohol = ALKOHOLE[v.alkohol] ?? ALKOHOLE[1];
      const saeure = SAEUREN[v.saeure] ?? SAEUREN[0];
      return Math.min(v.masse / alkohol.masse, SAEURENMASSE / saeure.masse);
    }, "mol", 3),
    read("mEster", "Masse Ester (theoretisch)", (v) => {
      const alkohol = ALKOHOLE[v.alkohol] ?? ALKOHOLE[1];
      const saeure = SAEUREN[v.saeure] ?? SAEUREN[0];
      const ester = esterBildung(alkohol, saeure);
      return Math.min(v.masse / alkohol.masse, SAEURENMASSE / saeure.masse) * ester.masse;
    }, "g", 1),
    read("limitierend", "Limitierender Reaktionspartner", (v) => {
      const alkohol = ALKOHOLE[v.alkohol] ?? ALKOHOLE[1];
      const saeure = SAEUREN[v.saeure] ?? SAEUREN[0];
      return v.masse / alkohol.masse > SAEURENMASSE / saeure.masse ? alkohol.name : saeure.name;
    }),
  ],
  goals: [
    goal("g-mehr-mol", "Setze die Masse so, dass mehr als 1,00 mol Ethanol umgesetzt werden", (v, r) =>
      v.alkohol === 1 && Number(r.nAlkohol) > 1),
    goal("g-saeure-limit", "Stelle die Masse so, dass die Carbonsäure vollständig umgesetzt wird", (v, r) => {
      const saeure = SAEUREN[v.saeure] ?? SAEUREN[0];
      return v.alkohol === 1 && Number(r.nAlkohol) >= SAEURENMASSE / saeure.masse - 0.01;
    }),
    goal("g-methanol", "Wähle Methanol und setze mehr als 2,00 mol Alkohol ein", (v, r) =>
      v.alkohol === 0 && Number(r.nAlkohol) > 2),
  ],
  view: {
    render: (v: LabValues, r: ReadoutValues) => {
      const alkohol = ALKOHOLE[v.alkohol] ?? ALKOHOLE[1];
      const saeure = SAEUREN[v.saeure] ?? SAEUREN[0];
      const ester = esterBildung(alkohol, saeure);
      let out = open(`Veresterung von ${alkohol.name} mit ${saeure.name}`);
      // Edukte und Produkte als Kästen.
      const kasten = (x: number, breite: number, titel: string, formel: string, klasse: string) =>
        rect(x, 96, breite, 74, "lab-box", 'rx="10"') +
        text(x + breite / 2, 120, titel, "lab-text-small", "middle") +
        text(x + breite / 2, 146, formel, "lab-text-big", "middle") +
        rect(x, 96, breite, 74, klasse, 'rx="10"');
      out += kasten(16, 96, "Alkohol", alkohol.formel, "lab-fill-a");
      out += text(128, 138, "+", "lab-text-big", "middle");
      out += kasten(146, 112, "Carbonsäure", saeure.formel, "lab-fill-a");
      out += arrow(274, 138, 326, 138, "lab-side-b");
      out += text(300, 126, "H⁺", "lab-text-small", "middle");
      out += kasten(338, 96, "Ester", ester.formel, "lab-fill-b");
      out += text(452, 138, "+", "lab-text-big", "middle");
      out += text(466, 146, "H₂O", "lab-text-big", "start");
      out += text(260, 196, String(r.gleichung ?? ""), "lab-text-small", "middle");
      // Mengen als Balken.
      const nAlkohol = Number(r.nAlkohol ?? 0);
      const nEster = Number(r.nEster ?? 0);
      const max = 2.5;
      out += text(40, 232, "Stoffmengen:", "lab-text");
      out += rect(40, 242, 200, 16, "lab-chip", 'rx="3"');
      out += rect(40, 242, Math.max(2, 200 * Math.min(1, nAlkohol / max)), 16, "lab-bar-a", 'rx="3"');
      out += text(248, 255, `${zahl(nAlkohol, 3)} mol Alkohol`, "lab-text-small");
      out += rect(40, 270, 200, 16, "lab-chip", 'rx="3"');
      out += rect(40, 270, Math.max(2, 200 * Math.min(1, nEster / max)), 16, "lab-bar-b", 'rx="3"');
      out += text(248, 283, `${zahl(nEster, 3)} mol Ester`, "lab-text-small");
      out += text(40, 310, `Masse Ester (theoretisch): ${zahl(Number(r.mEster ?? 0), 1)} g`, "lab-text");
      out += text(40, 330, `Limitierend: ${String(r.limitierend ?? "")}`, "lab-text-small");
      return out + "</svg>";
    },
  },
};

// ─── Verseifung ─────────────────────────────────────────────────────────

const ESTERMASSE = 10;
const LAUGENKONZENTRATION = 1;

export const verseifungLab: LabDefinition = {
  kind: "verseifung",
  title: "Verseifung: Gleichgewicht verschieben",
  intro:
    `Im Reagenzglas liegen ${zahl(ESTERMASSE, 1)} g Ethylethanoat. Du gibst Wasser, verdünnte Säure oder Natronlauge (1,0 mol/L) dazu und beobachtest, wie das Gleichgewicht liegt.`,
  params: [
    choice("zusatz", "Zusatz", ["nur Wasser", "verdünnte Säure", "Natronlauge"], 0),
    range("wasser", "Wassermenge", 20, 240, 100, 20, "mL"),
    range("laugen", "Natronlauge", 0, 240, 0, 20, "mL"),
  ],
  readouts: [
    read("gleichgewicht", "Gleichgewichtslage", (v) => {
      const nEster = ESTERMASSE / esterBildung(ALKOHOLE[1], SAEUREN[0]).masse;
      const nWasser = v.wasser / 1000;
      if (v.zusatz === 2) return "vollständig umgesetzt: Die Lauge zieht das Gleichgewicht ganz nach rechts.";
      if (nWasser > nEster) return "Wasser im Überschuss: Das Gleichgewicht liegt auf der Seite der Produkte.";
      if (nWasser < nEster) return "Wasser ist limitierend: Das Gleichgewicht liegt auf der Seite der Edukte.";
      return "Stöchiometrisches Verhältnis: Beide Seiten sind im Gleichgewicht vertreten.";
    }),
    read("rolle", "Rolle des Zusatzes", (v) => {
      if (v.zusatz === 0) return "Ohne Zusatz läuft die Hydrolyse nur sehr langsam ab.";
      if (v.zusatz === 1) return "Die Säure ist Katalysator: Sie beschleunigt, verschiebt das Gleichgewicht aber nicht.";
      return "Die Lauge ist nicht nur Katalysator: Sie bindet die Säure, das Gleichgewicht wird verschoben.";
    }),
    read("anteil", "Anteil umgesetzter Ester", (v) => {
      const nEster = ESTERMASSE / esterBildung(ALKOHOLE[1], SAEUREN[0]).masse;
      if (v.zusatz !== 2) return 0;
      return Math.min(1, (v.laugen / 1000) * LAUGENKONZENTRATION / nEster) * 100;
    }, "%", 1),
    read("esterMasse", "Verseifter Ester", (v) => {
      const ester = esterBildung(ALKOHOLE[1], SAEUREN[0]);
      const nEster = ESTERMASSE / ester.masse;
      if (v.zusatz !== 2) return 0;
      return Math.min(1, (v.laugen / 1000) * LAUGENKONZENTRATION / nEster) * ESTERMASSE;
    }, "g", 2),
    read("seife", "Natriumacetat (Salz der Essigsäure)", (v) => {
      const nEster = ESTERMASSE / esterBildung(ALKOHOLE[1], SAEUREN[0]).masse;
      const mSeife = molareMasseNatriumacetat();
      if (v.zusatz !== 2) return 0;
      return Math.min(1, (v.laugen / 1000) * LAUGENKONZENTRATION / nEster) * mSeife;
    }, "g", 2),
    read("wasserUeberschuss", "Wasserüberschuss", (v) => {
      const nEster = ESTERMASSE / esterBildung(ALKOHOLE[1], SAEUREN[0]).masse;
      return (v.wasser / 1000) / nEster;
    }, "", 2),
  ],
  goals: [
    goal("g-lauge", "Wähle Natronlauge und setze sie vollständig zu", (v, r) =>
      v.zusatz === 2 && Number(r.anteil) > 99.9),
    goal("g-saeure", "Wähle verdünnte Säure: Sie beschleunigt nur", (v) => v.zusatz === 1),
    goal("g-wasser", "Sorge für Wasserüberschuss", (_v, r) => Number(r.wasserUeberschuss) > 1),
  ],
  view: {
    render: (v: LabValues, r: ReadoutValues) => {
      let out = open(`Verseifung von Ethylethanoat`);
      // Gleichgewichtsschema.
      const kasten = (x: number, breite: number, titel: string, formel: string, klasse: string) =>
        rect(x, 110, breite, 66, "lab-box", 'rx="10"') +
        text(x + breite / 2, 134, titel, "lab-text-small", "middle") +
        text(x + breite / 2, 158, formel, "lab-text-big", "middle") +
        rect(x, 110, breite, 66, klasse, 'rx="10"');
      out += kasten(16, 96, "Ester", "C₄H₈O₂", "lab-fill-a");
      out += text(126, 150, "+", "lab-text-big", "middle");
      out += kasten(146, 80, "Wasser", "H₂O", "lab-fill-a");
      out += line(240, 144, 300, 144, "lab-side-b");
      out += polygon([
        { x: 296, y: 139 }, { x: 286, y: 144 }, { x: 296, y: 149 },
      ], "lab-side-b");
      out += polygon([
        { x: 244, y: 139 }, { x: 254, y: 144 }, { x: 244, y: 149 },
      ], "lab-side-b");
      out += text(270, 132, v.zusatz === 2 ? "OH⁻" : v.zusatz === 1 ? "H⁺" : "—", "lab-text-small", "middle");
      out += kasten(316, 100, "Carbonsäure", "C₂H₄O₂", "lab-fill-b");
      out += text(430, 150, "+", "lab-text-big", "middle");
      out += text(448, 158, "C₂H₆O", "lab-text-big");
      // Umsatzbalken.
      const anteil = Number(r.anteil ?? 0);
      out += text(40, 220, "Umsatz:", "lab-text");
      out += rect(40, 230, 200, 16, "lab-chip", 'rx="3"');
      out += rect(40, 230, Math.max(2, 200 * Math.min(1, anteil / 100)), 16, anteil > 99.9 ? "lab-bar-ok" : "lab-bar-b", 'rx="3"');
      out += text(248, 243, `${zahl(anteil, 1)} %`, "lab-text-small");
      // Carboxylat-Ion: das Salz der Essigsäure.
      out += text(40, 276, "Carboxylat-Ion:", "lab-text");
      out += text(160, 276, "CH₃—COO⁻", "lab-text-big");
      out += text(260, 276, "Salz der Essigsäure, keine Seife", "lab-text-tick");
      out += textLines(40, 310, String(r.gleichgewicht ?? ""), 470, "lab-text-small", "start", 18);
      return out + "</svg>";
    },
  },
};

/** Molare Masse des Natriumacetats (Salz der Essigsäure) in g/mol. */
function molareMasseNatriumacetat(): number {
  return 2 * 12.01 + 3 * 1.008 + 2 * 16.0 + 22.99;
}

// ─── Zusammenstellung ───────────────────────────────────────────────────

export const LABS: Record<string, LabDefinition> = {
  "nomenklatur-organik": nomenklaturLab,
  destillation: destillationLab,
  loeslichkeit: loeslichkeitLab,
  veresterung: veresterungLab,
  verseifung: verseifungLab,
  ...experimentLabs(EXPERIMENTS, INTROS),
};
