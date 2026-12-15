import { esc, fmt } from "../format";
import {
  basketInflation,
  currentAccount,
  dailyRate,
  realRate,
  tariffMarket,
} from "../model/calculations";
import { type LabDef, mapRange, points, step, svg } from "./engine";

const slider = (
  key: string,
  label: string,
  unit: string,
  value: number,
  min: number,
  max: number,
  step: number,
) => ({ key, label, unit, value, min, max, step });
const select = (key: string, label: string, options: string[], value = 0) => ({
  key,
  label,
  value,
  options: options.map((text, i) => ({ label: text, value: i })),
});
const euro = (value: number) => `${fmt(value)} €`;
const percent = (value: number) => `${fmt(value)} %`;
const flow = (body: string) => `<div class="flow">${body}</div>`;

/** Horizontal bars that may be negative; the zero line sits in the middle. */
function signedBars(label: string, series: Array<[name: string, value: number]>, unit: string, maximum: number) {
  const zero = 300;
  const body = series
    .map(([name, value], i) => {
      const y = 14 + i * 46;
      const width = Math.min(150, (Math.abs(value) / maximum) * 150);
      const x = value >= 0 ? zero : zero - width;
      return `<text x="8" y="${y + 24}">${esc(name)}</text>
        <rect x="${x}" y="${y + 8}" width="${width}" height="22" rx="4" class="${value >= 0 ? "lab-bar-1" : "lab-bar-2"}"/>
        <text x="${value >= 0 ? zero - 8 : zero + 8}" y="${y + 24}" text-anchor="${value >= 0 ? "end" : "start"}">${fmt(value)} ${esc(unit)}</text>`;
    })
    .join("");
  return svg(
    label,
    `${body}<line x1="${zero}" x2="${zero}" y1="8" y2="${20 + series.length * 46}" class="chart-axis"/>`,
    480,
    26 + series.length * 46,
  );
}

/* ---------- Zivilrecht ---------- */

export const LEISTUNGSSTOERUNG: LabDef = {
  kind: "leistungsstoerung",
  title: "Welche Rechte hat der Gläubiger?",
  intro:
    "Ein Kaufvertrag ist gestört. Wähle die Art der Pflichtverletzung, ob eine angemessene Frist erfolglos abgelaufen ist und ob der Verkäufer die Störung zu vertreten hat.",
  sliders: [],
  selects: [
    select("kind", "Art der Pflichtverletzung", ["Leistung kommt zu spät", "Sache ist mangelhaft", "Schutzpflicht verletzt (§ 241 Abs. 2 BGB)"]),
    select("deadline", "Frist zur Leistung oder Nacherfüllung", ["Keine Frist gesetzt", "Frist gesetzt und erfolglos abgelaufen"]),
    select("fault", "Vertretenmüssen des Verkäufers", ["Nicht zu vertreten", "Vorsatz oder Fahrlässigkeit"]),
  ],
  goals: [
    {
      id: "statt",
      text: "Mache Schadensersatz statt der Leistung möglich.",
      test: ({ kind, deadline, fault }) => kind < 2 && deadline === 1 && fault === 1,
    },
    {
      id: "nur-ruecktritt",
      text: "Stelle einen Fall her, in dem Rücktritt möglich ist, Schadensersatz aber nicht.",
      test: ({ kind, deadline, fault }) => kind < 2 && deadline === 1 && fault === 0,
    },
    {
      id: "ohne-frist",
      text: "Erreiche einen Schadensersatzanspruch, für den keine Frist nötig ist.",
      test: ({ kind, deadline, fault }) => kind === 2 && deadline === 0 && fault === 1,
    },
  ],
  witness: {
    statt: { deadline: 1, fault: 1 },
    "nur-ruecktritt": { deadline: 1 },
    "ohne-frist": { kind: 2, fault: 1 },
  },
  view: ({ kind, deadline, fault }) => {
    const protective = kind === 2;
    const rows = protective
      ? [
          step(fault ? "ok" : "no", "Schadensersatz neben der Leistung", "§ 280 Abs. 1 BGB: Pflichtverletzung und Vertretenmüssen genügen, keine Frist."),
          step("skip", "Rücktritt", "Nur ausnahmsweise, wenn das Festhalten am Vertrag unzumutbar ist (§ 324 BGB)."),
          step("skip", "Schadensersatz statt der Leistung", "Nur bei Unzumutbarkeit der Leistung (§ 282 BGB)."),
        ]
      : [
          ...(kind === 1 ? [step("ok", "Nacherfüllung", "Vorrangig: Reparatur oder neue Sache nach Wahl des Käufers (§ 439 BGB).")] : []),
          step(deadline ? "ok" : "no", "Rücktritt", "§ 323 BGB: erfolglose Frist, kein Vertretenmüssen nötig."),
          step(deadline && fault ? "ok" : "no", "Schadensersatz statt der Leistung", "§§ 280, 281 BGB: erfolglose Frist und Vertretenmüssen."),
          kind === 0
            ? step(
                deadline && fault ? "ok" : "no",
                "Verzögerungsschaden",
                !deadline
                  ? "Verzug fehlt: Dafür braucht es eine Mahnung oder einen Kalendertermin (§ 286 BGB)."
                  : fault
                    ? "§§ 280 Abs. 1 und 2, 286 BGB: Die Fristsetzung nach Fälligkeit wirkt zugleich als Mahnung, der Verkäufer ist in Verzug."
                    : "Ohne Vertretenmüssen kein Verzug (§ 286 Abs. 4 BGB).",
              )
            : step(fault ? "ok" : "no", "Schadensersatz neben der Leistung", "Für Folgeschäden des Mangels, § 280 Abs. 1 BGB."),
        ];
    return {
      figure: flow(rows.join("")),
      readouts: [
        ["Schuldverhältnis", "Kaufvertrag"],
        ["Frist", deadline ? "erfolglos abgelaufen" : "keine"],
        ["Vertretenmüssen", fault ? "ja (vermutet nach § 280 Abs. 1 Satz 2 BGB)" : "nein, Verkäufer entlastet"],
      ],
      note: "Grün: Recht besteht. Rot: Voraussetzung fehlt. Grau: nur in Ausnahmefällen. Rücktritt und Schadensersatz lassen sich verbinden (§ 325 BGB).",
    };
  },
};

export const VERZUG: LabDef = {
  kind: "verzug",
  title: "Ist der Verkäufer in Verzug?",
  intro: "Die Lieferung ist fällig und bleibt aus. Verändere Leistungszeit, Mahnung und Vertretenmüssen und beobachte, ob Verzug eintritt.",
  sliders: [],
  selects: [
    select("calendar", "Vereinbarte Leistungszeit", ["„sobald wie möglich“", "Kalendertermin, etwa „am 2. Mai“"]),
    select("reminder", "Mahnung nach Fälligkeit", ["Keine Mahnung", "Käuferin hat gemahnt"]),
    select("fault", "Grund der Verspätung", ["Unvorhersehbares Unwetter, nicht zu vertreten", "Bestellung vergessen, fahrlässig"]),
  ],
  goals: [
    { id: "mahnung", text: "Begründe Verzug durch eine Mahnung.", test: ({ calendar, reminder, fault }) => calendar === 0 && reminder === 1 && fault === 1 },
    { id: "kalender", text: "Begründe Verzug ganz ohne Mahnung.", test: ({ calendar, reminder, fault }) => calendar === 1 && reminder === 0 && fault === 1 },
    { id: "kein-verzug", text: "Zeige: Trotz Mahnung tritt kein Verzug ein.", test: ({ reminder, fault }) => reminder === 1 && fault === 0 },
  ],
  witness: {
    mahnung: { reminder: 1, fault: 1 },
    kalender: { calendar: 1, fault: 1 },
    "kein-verzug": { reminder: 1 },
  },
  view: ({ calendar, reminder, fault }) => {
    const warned = calendar === 1 || reminder === 1;
    const delay = warned && fault === 1;
    return {
      figure: flow(
        [
          step("ok", "Fälligkeit", "Die Leistung ist fällig und bleibt aus."),
          step(warned ? "ok" : "no", "Mahnung", calendar ? "Entbehrlich: Die Leistungszeit ist nach dem Kalender bestimmt (§ 286 Abs. 2 Nr. 1 BGB)." : reminder ? "Die Käuferin hat nach Fälligkeit gemahnt (§ 286 Abs. 1 BGB)." : "Ohne Kalendertermin ist eine Mahnung nötig."),
          step(fault ? "ok" : "no", "Vertretenmüssen", fault ? "Vergessen ist fahrlässig (§ 276 BGB)." : "Ein unvorhersehbares Unwetter hat der Verkäufer nicht zu vertreten (§ 286 Abs. 4 BGB)."),
          step(delay ? "ok" : "no", "Verzug", delay ? "Der Verzögerungsschaden ist zu ersetzen." : "Kein Verzug, also kein Verzögerungsschaden."),
        ].join(""),
      ),
      readouts: [
        ["Verzug", delay ? "ja" : "nein"],
        ["Rechtsfolge", delay ? "Verzögerungsschaden (§§ 280 Abs. 1 und 2, 286 BGB)" : "Erst nach erfolgloser Frist: Rücktritt (§ 323 BGB)"],
      ],
      note: "Unabhängig vom Verzug kann die Käuferin eine angemessene Frist setzen; läuft sie erfolglos ab, darf sie zurücktreten.",
    };
  },
};

export const GEWAEHRLEISTUNG: LabDef = {
  kind: "gewaehrleistung",
  title: "Mängelrechte Schritt für Schritt",
  intro: "Eine gekaufte Sache ist mangelhaft. Stelle ein, wie weit die Nacherfüllung gediehen ist, wie schwer der Mangel wiegt und ob der Verkäufer ihn zu vertreten hat.",
  sliders: [],
  selects: [
    select("stage", "Stand der Nacherfüllung", ["Noch nicht verlangt", "Verlangt, Frist läuft", "Frist erfolglos oder zwei Reparaturen gescheitert"]),
    select("serious", "Gewicht des Mangels", ["Unerheblich, etwa ein kleiner Kratzer", "Erheblich, die Sache ist kaum nutzbar"]),
    select("fault", "Vertretenmüssen", ["Verkäufer trifft kein Verschulden", "Verkäufer hat den Mangel zu vertreten"]),
  ],
  goals: [
    { id: "minderung", text: "Ermögliche eine Minderung, während der Rücktritt ausgeschlossen bleibt.", test: ({ stage, serious }) => stage === 2 && serious === 0 },
    { id: "alles", text: "Öffne Rücktritt und Schadensersatz statt der Leistung zugleich.", test: ({ stage, serious, fault }) => stage === 2 && serious === 1 && fault === 1 },
    { id: "ohne-ersatz", text: "Mache den Rücktritt möglich, aber keinen Schadensersatz.", test: ({ stage, serious, fault }) => stage === 2 && serious === 1 && fault === 0 },
  ],
  witness: {
    minderung: { stage: 2 },
    alles: { stage: 2, serious: 1, fault: 1 },
    "ohne-ersatz": { stage: 2, serious: 1 },
  },
  view: ({ stage, serious, fault }) => {
    const open = stage === 2;
    return {
      figure: flow(
        [
          step(open ? "skip" : "ok", "Nacherfüllung", open ? "Gescheitert; jetzt stehen die weiteren Rechte offen." : stage ? "Der Verkäufer hat bis Fristende Zeit zur Reparatur oder Ersatzlieferung." : "Zuerst muss der Käufer Nacherfüllung verlangen (§ 439 BGB)."),
          step(open && serious ? "ok" : "no", "Rücktritt", !open ? "Erst nach erfolgloser Frist." : serious ? "Möglich (§§ 437 Nr. 2, 440, 323 BGB)." : "Ausgeschlossen bei unerheblichem Mangel (§ 323 Abs. 5 Satz 2 BGB)."),
          step(open ? "ok" : "no", "Minderung", open ? "Möglich, auch bei unerheblichem Mangel (§ 441 BGB)." : "Erst nach erfolgloser Frist."),
          step(open && fault ? "ok" : "no", "Schadensersatz statt der Leistung", !open ? "Erst nach erfolgloser Frist." : fault ? "Möglich (§§ 437 Nr. 3, 280, 281 BGB); bei unerheblichem Mangel nicht statt der ganzen Leistung." : "Der Verkäufer hat den Mangel nicht zu vertreten."),
        ].join(""),
      ),
      readouts: [
        ["Rücktritt", open && serious ? "möglich" : "nicht möglich"],
        ["Minderung", open ? "möglich" : "noch nicht"],
        ["Schadensersatz statt der Leistung", open && fault ? "möglich" : "nicht möglich"],
      ],
      note: "Beim Verbrauchsgüterkauf genügt statt einer ausdrücklichen Frist, dass eine angemessene Zeit ab der Mängelanzeige verstrichen ist (§ 475d BGB).",
    };
  },
};

export const BEWEISLAST: LabDef = {
  kind: "beweislast",
  title: "Wer muss den Mangel beweisen?",
  intro: "Ein Mangel zeigt sich einige Monate nach der Übergabe. Verändere den Zeitpunkt, die Rolle der Käuferin und die Art der Ware.",
  sliders: [slider("month", "Mangel zeigt sich nach", "Monaten", 3, 0, 30, 1)],
  selects: [
    select("buyer", "Käuferin", ["Verbraucherin kauft beim Händler", "Unternehmerin kauft beim Händler"]),
    select("animal", "Ware", ["Gewöhnliche Ware, etwa ein Handy", "Lebendes Tier, etwa ein Hund"]),
  ],
  goals: [
    { id: "lange", text: "Zeige einen Fall, in dem die Vermutung nach mehr als sechs Monaten noch greift.", test: ({ month, buyer, animal }) => buyer === 0 && animal === 0 && month > 6 && month <= 12 },
    { id: "beweisen", text: "Stelle ein: Die Rechte bestehen noch, aber die Verbraucherin muss den Mangel beweisen.", test: ({ month, buyer }) => buyer === 0 && month > 12 && month <= 24 },
    { id: "tier", text: "Zeige, dass die Vermutung beim Tier früher endet als bei gewöhnlicher Ware.", test: ({ month, buyer, animal }) => buyer === 0 && animal === 1 && month > 6 && month <= 12 },
  ],
  witness: {
    lange: { month: 10 },
    beweisen: { month: 18 },
    tier: { month: 9, animal: 1 },
  },
  view: ({ month, buyer, animal }) => {
    const limit = animal ? 6 : 12;
    const presumed = buyer === 0 && month <= limit;
    const timely = month <= 24;
    const x = (m: number) => mapRange(m, [0, 30], [30, 450]);
    return {
      figure: svg(
        "Zeitleiste von der Übergabe bis zur Verjährung",
        `<rect x="${x(0)}" y="40" width="${x(buyer === 0 ? limit : 0) - x(0)}" height="34" class="lab-zone-yes"/>
        <rect x="${x(buyer === 0 ? limit : 0)}" y="40" width="${x(24) - x(buyer === 0 ? limit : 0)}" height="34" class="lab-zone-maybe"/>
        <rect x="${x(24)}" y="40" width="${x(30) - x(24)}" height="34" class="lab-zone-no"/>
        <line x1="${x(month)}" x2="${x(month)}" y1="26" y2="92" class="chart-marker"/>
        <text x="${x(month)}" y="20" text-anchor="middle">Mangel</text>
        ${[0, 6, 12, 24, 30].map((m) => `<text x="${x(m)}" y="112" text-anchor="middle">${m}</text>`).join("")}
        <text x="240" y="138" text-anchor="middle">Monate seit Übergabe</text>`,
        480,
        150,
      ),
      readouts: [
        ["Vermutung nach § 477 BGB", buyer === 1 ? "gilt nicht unter Unternehmern" : presumed ? "greift" : "abgelaufen"],
        ["Beweislast", !timely ? "–" : presumed ? "Händler muss Mangelfreiheit beweisen" : "Käuferin muss beweisen"],
        ["Mängelrechte", timely ? "noch nicht verjährt" : "regelmäßig verjährt (zwei Jahre)"],
      ],
      note: "Grün: Vermutung, Gelb: Rechte mit Beweislast der Käuferin, Rot: verjährt. Vereinfachung: Sonderregeln wie § 475e BGB können die Verjährung verlängern.",
    };
  },
};

export const WIDERRUF: LabDef = {
  kind: "widerruf",
  title: "Läuft die Widerrufsfrist noch?",
  intro: "Eine Verbraucherin hat online bestellt. Stelle ein, wie viele Tage seit dem Erhalt der Ware vergangen sind und ob sie ordnungsgemäß belehrt wurde.",
  sliders: [slider("day", "Tage seit Erhalt der Ware", "Tage", 5, 0, 420, 1)],
  selects: [select("informed", "Widerrufsbelehrung", ["Ordnungsgemäß belehrt", "Belehrung fehlt"])],
  goals: [
    { id: "abgelaufen", text: "Lass die Frist trotz Belehrung ablaufen.", test: ({ day, informed }) => informed === 0 && day > 14 },
    { id: "verlaengert", text: "Ermögliche einen Widerruf nach mehr als 100 Tagen.", test: ({ day, informed }) => informed === 1 && day > 100 && day <= 379 },
    { id: "erloschen", text: "Zeige, dass das Widerrufsrecht auch ohne Belehrung erlischt.", test: ({ day, informed }) => informed === 1 && day > 379 },
  ],
  witness: { abgelaufen: { day: 20 }, verlaengert: { day: 150, informed: 1 }, erloschen: { day: 400, informed: 1 } },
  view: ({ day, informed }) => {
    const missing = informed === 1;
    const limit = missing ? 379 : 14;
    const open = day <= limit;
    const x = (d: number) => mapRange(d, [0, 420], [30, 450]);
    return {
      figure: svg(
        "Widerrufsfrist auf einer Zeitleiste",
        `<rect x="${x(0)}" y="40" width="${x(limit) - x(0)}" height="34" class="lab-zone-yes"/>
        <rect x="${x(limit)}" y="40" width="${x(420) - x(limit)}" height="34" class="lab-zone-no"/>
        <line x1="${x(day)}" x2="${x(day)}" y1="26" y2="92" class="chart-marker"/>
        <text x="${x(day)}" y="20" text-anchor="middle">heute</text>
        ${[0, 14, 100, 200, 300, 379].map((d) => `<text x="${x(d)}" y="112" text-anchor="middle">${d}</text>`).join("")}
        <text x="240" y="138" text-anchor="middle">Tage seit Erhalt der Ware</text>`,
        480,
        150,
      ),
      readouts: [
        ["Fristende", missing ? "spätestens 12 Monate und 14 Tage nach Erhalt (rund 379 Tage)" : "14 Tage nach Erhalt"],
        ["Widerruf möglich", open ? "ja, ohne Begründung" : "nein"],
      ],
      note: "Zur Fristwahrung genügt die rechtzeitige Absendung (§ 355 Abs. 1 BGB). Die Tageszahl für zwölf Monate ist hier vereinfacht.",
    };
  },
};

/* ---------- Strafrecht ---------- */

export const STRAFTAT: LabDef = {
  kind: "straftat",
  title: "Strafbar oder nicht? Der dreistufige Aufbau",
  intro: "Eine Person stößt eine andere zu Boden, die sich verletzt. Verändere die Tatsachen und beobachte, auf welcher Stufe die Prüfung endet.",
  sliders: [],
  selects: [
    select("objective", "Äußeres Geschehen", ["Stoß ging ins Leere, niemand verletzt", "Stoß verursacht eine Verletzung"]),
    select("intent", "Innere Seite", ["Versehentlich gestolpert", "Wollte verletzen"]),
    select("justified", "Lage", ["Kein Angriff vorausgegangen", "Abwehr eines gegenwärtigen Angriffs mit dem mildesten Mittel"]),
    select("age", "Alter der handelnden Person", ["17 Jahre", "12 Jahre"]),
  ],
  goals: [
    { id: "strafbar", text: "Stelle eine strafbare vorsätzliche Körperverletzung her.", test: ({ objective, intent, justified, age }) => objective === 1 && intent === 1 && justified === 0 && age === 0 },
    { id: "gerechtfertigt", text: "Lass die Strafbarkeit an der Rechtswidrigkeit scheitern.", test: ({ objective, intent, justified }) => objective === 1 && intent === 1 && justified === 1 },
    { id: "ohne-schuld", text: "Die Tat ist rechtswidrig, aber ohne Schuld begangen.", test: ({ objective, intent, justified, age }) => objective === 1 && intent === 1 && justified === 0 && age === 1 },
  ],
  witness: {
    strafbar: { objective: 1, intent: 1 },
    gerechtfertigt: { objective: 1, intent: 1, justified: 1 },
    "ohne-schuld": { objective: 1, intent: 1, age: 1 },
  },
  view: ({ objective, intent, justified, age }) => {
    const tb = objective === 1;
    const subj = intent === 1;
    const rw = subj && justified === 0;
    const guilt = rw && age === 0;
    const verdict = !subj
      ? tb
        ? "Kein Vorsatz; zu prüfen bliebe fahrlässige Körperverletzung (§ 229 StGB)."
        : "Weder Verletzung noch Vorsatz: nicht strafbar. Eine fahrlässige Tat setzt einen eingetretenen Erfolg voraus."
      : !rw
        ? "Durch Notwehr gerechtfertigt (§ 32 StGB), nicht strafbar."
        : !guilt
          ? "Schuldunfähig nach § 19 StGB, nicht strafbar."
          : tb
            ? "Strafbar nach § 223 StGB."
            : "Strafbar wegen versuchter Körperverletzung (§ 223 Abs. 2 StGB).";
    return {
      figure: flow(
        [
          step(tb ? "ok" : "no", "Objektiver Tatbestand", tb ? "Handlung, Verletzungserfolg und Kausalität liegen vor." : "Kein Verletzungserfolg: Eine vollendete Tat liegt nicht vor."),
          step(subj ? "ok" : "no", "Subjektiver Tatbestand", subj ? (tb ? "Vorsatz: Wissen und Wollen der Verletzung." : "Vorsatz liegt vor; weil der Erfolg fehlt, wird ein Versuch geprüft.") : "Kein Vorsatz."),
          step(!subj ? "skip" : rw ? "ok" : "no", "Rechtswidrigkeit", rw ? "Kein Rechtfertigungsgrund." : !subj ? "Entfällt mangels Vorsatz." : "Notwehr rechtfertigt die Tat."),
          step(!rw ? "skip" : guilt ? "ok" : "no", "Schuld", guilt ? "Schuldfähig, kein Entschuldigungsgrund." : !rw ? "Nicht mehr zu prüfen." : "Unter 14 Jahren schuldunfähig."),
        ].join(""),
      ),
      readouts: [["Ergebnis", verdict]],
      note: "Jugendliche ab 14 Jahren werden nach dem Jugendgerichtsgesetz behandelt; das Modell zeigt nur die Stufen der Strafbarkeit.",
    };
  },
};

export const GELDSTRAFE: LabDef = {
  kind: "geldstrafe",
  title: "Tagessätze: dieselbe Schuld, unterschiedliche Summen",
  intro: "Die Zahl der Tagessätze spiegelt die Schuld, ihre Höhe das Einkommen. Verändere beides und vergleiche Geldstrafe und Ersatzfreiheitsstrafe.",
  sliders: [
    slider("units", "Zahl der Tagessätze", "", 30, 10, 360, 10),
    slider("income", "Nettoeinkommen im Monat", "€", 1500, 300, 9000, 100),
  ],
  selects: [],
  goals: [
    { id: "hoch", text: "Erreiche eine Geldstrafe von mindestens 10 000 € mit höchstens 60 Tagessätzen.", test: ({ units, income }) => units <= 60 && units * dailyRate(income) >= 10000 },
    { id: "niedrig", text: "Stelle mehr als 90 Tagessätze ein, deren Summe trotzdem unter 1 500 € bleibt.", test: ({ units, income }) => units > 90 && units * dailyRate(income) < 1500 },
    { id: "ersatz", text: "Zeige eine Strafe, für die bei Nichtzahlung mindestens 60 Tage Ersatzfreiheitsstrafe drohen.", test: ({ units }) => units / 2 >= 60 },
  ],
  witness: { hoch: { units: 60, income: 5100 }, niedrig: { units: 100, income: 300 }, ersatz: { units: 120 } },
  view: ({ units, income }) => {
    const rate = dailyRate(income);
    const total = units * rate;
    const width = Math.min(400, (total / 60000) * 400);
    return {
      figure: svg(
        "Geldstrafe als Balken",
        `<text x="20" y="30">Tagessätze: ${fmt(units)} (Schuld)</text>
        <rect x="20" y="40" width="${(units / 360) * 400}" height="18" rx="4" class="lab-bar-0"/>
        <text x="20" y="88">Tagessatz: ${euro(rate)} (Einkommen)</text>
        <rect x="20" y="98" width="${(rate / 300) * 400}" height="18" rx="4" class="lab-bar-1"/>
        <text x="20" y="146">Geldstrafe: ${euro(total)}</text>
        <rect x="20" y="156" width="${width}" height="22" rx="4" class="lab-bar-2"/>`,
        480,
        196,
      ),
      readouts: [
        ["Tagessatz", `${euro(income)} : 30 ${income % 30 === 0 ? "=" : "≈"} ${euro(rate)}`],
        ["Geldstrafe", `${fmt(units)} · ${euro(rate)} = ${euro(total)}`],
        ["Ersatzfreiheitsstrafe", `${fmt(units / 2)} Tage`],
      ],
      note: "Vereinfachung: Tagessatz = monatliches Nettoeinkommen : 30, abgerundet auf volle Euro, zwischen 1 € und 30 000 € (§ 40 StGB). Zwei Tagessätze entsprechen einem Tag Ersatzfreiheitsstrafe (§ 43 StGB).",
    };
  },
};

/* ---------- Geld und Preisniveau ---------- */

const BASKET: Array<[key: string, label: string, weight: number]> = [
  ["housing", "Wohnen", 35],
  ["food", "Nahrungsmittel", 15],
  ["energy", "Energie", 10],
  ["other", "Übrige Güter", 40],
];

export const WARENKORB: LabDef = {
  kind: "warenkorb",
  title: "Ein Warenkorb bestimmt die Inflationsrate",
  intro: "Die Gewichte entsprechen vereinfacht den Ausgabenanteilen eines Haushalts. Verändere die Preisänderungen der vier Gruppen.",
  sliders: [
    slider("housing", "Wohnen (35 %)", "%", 3, -5, 20, 0.5),
    slider("food", "Nahrungsmittel (15 %)", "%", 4, -5, 20, 0.5),
    slider("energy", "Energie (10 %)", "%", 8, -10, 30, 0.5),
    slider("other", "Übrige Güter (40 %)", "%", 2, -5, 20, 0.5),
  ],
  selects: [],
  goals: [
    { id: "ziel", text: "Bringe die Inflationsrate in den Bereich von 1,8 % bis 2,2 %.", test: (s) => { const r = basketInflation(BASKET.map(([k, , w]) => [w, s[k]])); return r >= 1.8 && r <= 2.2; } },
    { id: "deflation", text: "Erzeuge eine negative Inflationsrate.", test: (s) => basketInflation(BASKET.map(([k, , w]) => [w, s[k]])) < 0 },
    { id: "energie", text: "Lass nur Energie teurer werden (alle anderen 0 %) und erreiche trotzdem mindestens 2 %.", test: (s) => s.housing === 0 && s.food === 0 && s.other === 0 && basketInflation(BASKET.map(([k, , w]) => [w, s[k]])) >= 2 },
  ],
  witness: {
    ziel: { housing: 2, food: 2, energy: 2, other: 2 },
    deflation: { housing: -1, food: -1, energy: -1, other: -1 },
    energie: { housing: 0, food: 0, energy: 20, other: 0 },
  },
  view: (s) => {
    const parts = BASKET.map(([k, label, w]): [string, number] => [label, (w * s[k]) / 100]);
    const rate = basketInflation(BASKET.map(([k, , w]) => [w, s[k]]));
    return {
      figure: signedBars("Beitrag jeder Gütergruppe zur Inflationsrate in Prozentpunkten", [...parts, ["Inflationsrate", rate]], "%", 4),
      readouts: [
        ["Inflationsrate", percent(rate)],
        ["Abstand zum EZB-Ziel", `${fmt(rate - 2)} Prozentpunkte`],
      ],
      note: "Beitrag = Gewicht · Preisänderung. Ein großes Gewicht macht auch kleine Änderungen wichtig. Die Gewichte sind ein Lernbeispiel, nicht das amtliche Wägungsschema.",
    };
  },
};

export const REALZINS: LabDef = {
  kind: "realzins",
  title: "Nominalzins und Realzins",
  intro: "Du legst 10 000 € für ein Jahr an. Verändere Nominalzins und Inflationsrate und beobachte die Kaufkraft deines Guthabens.",
  sliders: [
    slider("nominal", "Nominalzins", "%", 3, 0, 8, 0.25),
    slider("inflation", "Inflationsrate", "%", 2, -2, 10, 0.25),
  ],
  selects: [],
  goals: [
    { id: "negativ", text: "Lass die Kaufkraft sinken, obwohl der Kontostand wächst.", test: ({ nominal, inflation }) => nominal > 0 && realRate(nominal, inflation) < 0 },
    { id: "zwei", text: "Erreiche einen Realzins von mindestens 2 %.", test: ({ nominal, inflation }) => realRate(nominal, inflation) >= 2 },
    { id: "null", text: "Stelle einen Realzins von genau 0 % ein, bei mindestens 4 % Inflation.", test: ({ nominal, inflation }) => inflation >= 4 && Math.abs(realRate(nominal, inflation)) < 0.005 },
  ],
  witness: { negativ: { nominal: 1, inflation: 4 }, zwei: { nominal: 4, inflation: 1 }, null: { nominal: 5, inflation: 5 } },
  view: ({ nominal, inflation }) => {
    const balance = 10000 * (1 + nominal / 100);
    const real = balance / (1 + inflation / 100);
    const r = realRate(nominal, inflation);
    const y = (v: number) => mapRange(v, [8000, 11000], [190, 20]);
    return {
      figure: svg(
        "Kontostand und Kaufkraft nach einem Jahr",
        `<path class="chart-axis" d="M60 20 V190 H460"/>
        <line x1="60" x2="460" y1="${y(10000)}" y2="${y(10000)}" class="chart-marker"/>
        <text x="64" y="${y(10000) - 6}">Einlage 10 000 €</text>
        <rect x="130" y="${y(balance)}" width="100" height="${190 - y(balance)}" class="lab-bar-1"/>
        <rect x="290" y="${y(real)}" width="100" height="${190 - y(real)}" class="${real >= 10000 ? "lab-bar-1" : "lab-bar-2"}"/>
        <text x="180" y="212" text-anchor="middle">Kontostand</text>
        <text x="340" y="212" text-anchor="middle">Kaufkraft</text>
        <text x="180" y="${y(balance) - 6}" text-anchor="middle">${euro(Math.round(balance))}</text>
        <text x="340" y="${y(real) - 6}" text-anchor="middle">${euro(Math.round(real))}</text>`,
        480,
        222,
      ),
      readouts: [
        ["Realzins (genau)", percent(Math.round(r * 100) / 100)],
        ["Realzins (Näherung)", percent(nominal - inflation)],
        ["Wer gewinnt?", r < 0 ? "Schuldner, Sparer verlieren" : r > 0 ? "Sparer erhalten real mehr" : "Kaufkraft bleibt gleich"],
      ],
      note: "Genau: (1 + Nominalzins) : (1 + Inflationsrate) − 1. Die Näherung Nominalzins − Inflationsrate wird bei hohen Raten ungenauer.",
    };
  },
};

export const TRANSMISSION: LabDef = {
  kind: "transmission",
  title: "Transmission: vom Leitzins zu den Preisen",
  intro: "Stelle eine Leitzinsänderung ein und wähle die Stimmung der Unternehmen. Die Pfeile zeigen die beabsichtigte Wirkung im vereinfachten Modell.",
  sliders: [slider("change", "Leitzinsänderung", "Prozentpunkte", 0, -1, 1, 0.25)],
  selects: [select("mood", "Erwartungen der Unternehmen", ["Stabil", "Sehr pessimistisch"])],
  goals: [
    { id: "expansiv", text: "Setze einen expansiven Impuls, der die Nachfrage belebt.", test: ({ change, mood }) => change <= -0.5 && mood === 0 },
    { id: "kontraktiv", text: "Setze einen kontraktiven Impuls gegen hohen Preisdruck.", test: ({ change }) => change >= 0.5 },
    { id: "grenze", text: "Zeige eine Grenze: Die Zinsen sinken, aber die Investitionen springen nicht an.", test: ({ change, mood }) => change <= -0.5 && mood === 1 },
  ],
  witness: { expansiv: { change: -0.5 }, kontraktiv: { change: 0.75 }, grenze: { change: -1, mood: 1 } },
  view: ({ change, mood }) => {
    const dir = Math.sign(change);
    const arrow = (d: number) => (d > 0 ? "↑" : d < 0 ? "↓" : "→");
    const blocked = dir < 0 && mood === 1;
    const nodes: Array<[string, number]> = [
      ["Leitzins", dir],
      ["Kreditzinsen der Banken", dir],
      ["Euro-Wechselkurs", dir],
      ["Investitionen und Konsum", blocked ? 0 : -dir],
      ["Gesamtwirtschaftliche Nachfrage", blocked ? 0 : -dir],
      ["Preisdruck", blocked ? 0 : -dir],
    ];
    return {
      figure: svg(
        "Wirkungskette der Geldpolitik",
        nodes
          .map(([label, d], i) => {
            const y = 10 + i * 44;
            return `<rect x="20" y="${y}" width="440" height="34" rx="8" class="${d > 0 ? "lab-zone-no" : d < 0 ? "lab-zone-yes" : "lab-zone-maybe"}"/>
            <text x="36" y="${y + 23}">${esc(label)}</text><text x="440" y="${y + 24}" text-anchor="end" style="font-size:20px">${arrow(d)}</text>`;
          })
          .join(""),
        480,
        276,
      ),
      readouts: [
        ["Richtung", dir < 0 ? "expansiv" : dir > 0 ? "kontraktiv" : "unverändert"],
        ["Wirkung auf die Nachfrage", blocked ? "kaum, Pessimismus bremst" : dir < 0 ? "steigt mit Verzögerung" : dir > 0 ? "sinkt mit Verzögerung" : "keine"],
      ],
      note: "Die Wirkung tritt mit langen, schwankenden Verzögerungen ein. Rot: steigt, Grün: sinkt, Gelb: kaum Veränderung.",
    };
  },
};

/** A simplified learning rule for the lab only; it is not a rule of the ECB. */
export function stance(inflation: number, core: number, growth: number) {
  if (inflation >= 3 && growth < 0) return "conflict" as const;
  if (inflation >= 3 && core >= 3) return "tighten" as const;
  if (inflation <= 1 && core <= 1.5) return "ease" as const;
  return "hold" as const;
}

export const LAGEBILD: LabDef = {
  kind: "lagebild",
  title: "Lagebild für den EZB-Rat",
  intro: "Stelle realwirtschaftliche und monetäre Größen ein. Eine vereinfachte Lernregel zeigt, welche Richtung sie nahelegen; der EZB-Rat wägt in Wirklichkeit viel mehr ab.",
  sliders: [
    slider("inflation", "Inflationsrate (HVPI)", "%", 2.4, -1, 8, 0.1),
    slider("core", "Kerninflation", "%", 2.3, 0, 7, 0.1),
    slider("growth", "BIP-Wachstum", "%", 1, -3, 4, 0.1),
    slider("money", "Wachstum der Geldmenge M3", "%", 4, 0, 12, 0.5),
  ],
  selects: [],
  goals: [
    { id: "straffen", text: "Stelle eine Lage her, die eine Zinserhöhung nahelegt.", test: ({ inflation, core, growth }) => stance(inflation, core, growth) === "tighten" },
    { id: "lockern", text: "Stelle eine Lage her, die eine Zinssenkung nahelegt.", test: ({ inflation, core, growth }) => stance(inflation, core, growth) === "ease" },
    { id: "konflikt", text: "Erzeuge einen Zielkonflikt: hohe Inflation bei schrumpfender Wirtschaft.", test: ({ inflation, core, growth }) => stance(inflation, core, growth) === "conflict" },
  ],
  witness: {
    straffen: { inflation: 4, core: 3.5 },
    lockern: { inflation: 0.5, core: 1 },
    konflikt: { inflation: 5, growth: -1 },
  },
  view: ({ inflation, core, growth, money }) => {
    const verdict = stance(inflation, core, growth);
    const text = {
      tighten: "Breiter Preisdruck: Eine Zinserhöhung liegt nahe.",
      ease: "Inflation deutlich unter dem Ziel: Eine Zinssenkung liegt nahe.",
      conflict: "Zielkonflikt: Hohe Inflation trifft auf eine schrumpfende Wirtschaft; jede Entscheidung hat hohe Kosten.",
      hold: "Lage nahe am Ziel oder uneindeutig: Abwarten und beobachten liegt nahe.",
    }[verdict];
    const bar = (label: string, value: number, y: number, max: number) =>
      `<text x="10" y="${y + 16}">${esc(label)}</text><rect x="230" y="${y + 2}" width="${Math.max(0, Math.min(230, (Math.abs(value) / max) * 230))}" height="18" rx="4" class="${value < 0 ? "lab-bar-2" : "lab-bar-0"}"/><text x="470" y="${y + 16}" text-anchor="end">${percent(value)}</text>`;
    return {
      figure: svg(
        "Kennzahlen des Lagebilds",
        `${bar("Inflation (HVPI)", inflation, 10, 8)}${bar("Kerninflation", core, 44, 8)}${bar("BIP-Wachstum", growth, 78, 8)}${bar("Geldmenge M3", money, 112, 12)}
        <line x1="${230 + (2 / 8) * 230}" x2="${230 + (2 / 8) * 230}" y1="6" y2="70" class="chart-marker"/><text x="${230 + (2 / 8) * 230}" y="150" text-anchor="middle">Ziel 2 %</text>`,
        480,
        160,
      ),
      readouts: [
        ["Einschätzung der Lernregel", text],
        ["Monetäres Signal", money >= 8 ? "Kräftiges Geldmengenwachstum deutet auf künftigen Preisdruck." : "Kein auffälliges Geldmengenwachstum."],
      ],
      note: "Lernregel: Zinserhöhung ab 3 % Inflation und 3 % Kerninflation bei nicht schrumpfender Wirtschaft; Zinssenkung bei höchstens 1 % Inflation und 1,5 % Kerninflation. Sie ersetzt keine Analyse.",
    };
  },
};

/* ---------- Außenhandel und Währung ---------- */

export const ZAHLUNGSBILANZ: LabDef = {
  kind: "zahlungsbilanz",
  title: "Die Leistungsbilanz eines Modelllands",
  intro: "Das Modellland hat ein BIP von 1 000 Mrd. €. Verändere die Teilbilanzen und beobachte den Saldo.",
  sliders: [
    slider("exports", "Warenexporte", "Mrd. €", 150, 100, 220, 5),
    slider("imports", "Warenimporte", "Mrd. €", 150, 100, 220, 5),
    slider("services", "Saldo der Dienstleistungen", "Mrd. €", 0, -40, 20, 1),
    slider("primary", "Saldo der Primäreinkommen", "Mrd. €", 10, -20, 40, 1),
    slider("secondary", "Saldo der Sekundäreinkommen", "Mrd. €", -10, -30, 0, 1),
  ],
  selects: [],
  goals: [
    { id: "trotz", text: "Erreiche einen Leistungsbilanzüberschuss trotz Defizit bei den Dienstleistungen.", test: (s) => s.services < 0 && currentAccount(s.exports - s.imports, s.services, s.primary, s.secondary) > 0 },
    { id: "defizit", text: "Erzeuge ein Defizit von mehr als 4 % des BIP.", test: (s) => currentAccount(s.exports - s.imports, s.services, s.primary, s.secondary) < -40 },
    { id: "gegenlaeufig", text: "Zeige einen Warenhandelsüberschuss bei einem Leistungsbilanzdefizit.", test: (s) => s.exports > s.imports && currentAccount(s.exports - s.imports, s.services, s.primary, s.secondary) < 0 },
  ],
  witness: {
    trotz: { exports: 180, services: -10 },
    defizit: { imports: 200, services: -10 },
    gegenlaeufig: { exports: 160, services: -20 },
  },
  view: (s) => {
    const goods = s.exports - s.imports;
    const balance = currentAccount(goods, s.services, s.primary, s.secondary);
    return {
      figure: signedBars(
        "Teilbilanzen und Leistungsbilanzsaldo",
        [
          ["Warenhandel", goods],
          ["Dienstleistungen", s.services],
          ["Primäreinkommen", s.primary],
          ["Sekundäreinkommen", s.secondary],
          ["Leistungsbilanz", balance],
        ],
        "Mrd. €",
        120,
      ),
      readouts: [
        ["Leistungsbilanzsaldo", `${fmt(balance)} Mrd. €`],
        ["In % des BIP", percent(balance / 10)],
        ["Spiegelbild in der Kapitalbilanz", balance > 0 ? "Nettokapitalexport" : balance < 0 ? "Nettokapitalimport" : "ausgeglichen"],
      ],
      note: "Grün: Einnahmen überwiegen, Rot: Ausgaben überwiegen. Die EU beobachtet Salden über 6 % und unter −4 % des BIP im Dreijahresdurchschnitt.",
    };
  },
};

/** The euro market of the lab: demand 174 − 80·e plus shifts, supply 20 + 60·e plus shifts, in Mrd. € per period. */
export function euroMarket(usDemand: number, euDemand: number, rateGap: number) {
  const dShift = usDemand + 5 * rateGap;
  const sShift = euDemand - 5 * rateGap;
  const rate = (174 - 20 + dShift - sShift) / 140;
  return { rate, volume: 174 + dShift - 80 * rate, dShift, sShift };
}

export const DEVISENMARKT: LabDef = {
  kind: "devisenmarkt",
  title: "Der Devisenmarkt für Euro",
  intro: "Der Kurs gibt an, wie viele US-Dollar ein Euro kostet. Verschiebe Nachfrage und Angebot und beobachte den Gleichgewichtskurs.",
  sliders: [
    slider("us", "US-Käufe von Gütern aus dem Euroraum", "Mrd. €", 0, -20, 20, 2),
    slider("eu", "Käufe des Euroraums von US-Gütern", "Mrd. €", 0, -20, 20, 2),
    slider("gap", "Zinsvorsprung des Euroraums", "Prozentpunkte", 0, -2, 2, 0.5),
  ],
  selects: [],
  goals: [
    { id: "auf", text: "Lass den Euro auf mindestens 1,25 US-$ aufwerten.", test: ({ us, eu, gap }) => euroMarket(us, eu, gap).rate >= 1.25 },
    { id: "ab", text: "Lass den Euro auf höchstens 0,95 US-$ abwerten.", test: ({ us, eu, gap }) => euroMarket(us, eu, gap).rate <= 0.95 },
    { id: "beide", text: "Verschiebe Angebot und Nachfrage so, dass der Kurs bei 1,10 US-$ bleibt.", test: ({ us, eu, gap }) => us !== 0 && eu !== 0 && Math.abs(euroMarket(us, eu, gap).rate - 1.1) < 0.005 },
  ],
  witness: { auf: { us: 20, gap: 1 }, ab: { eu: 20, gap: -1 }, beide: { us: 10, eu: 10 } },
  view: ({ us, eu, gap }) => {
    const m = euroMarket(us, eu, gap);
    const x = (q: number) => mapRange(q, [0, 180], [60, 450]);
    const y = (e: number) => mapRange(e, [0.6, 1.6], [230, 20]);
    const demand = (e: number) => 174 + m.dShift - 80 * e;
    const supply = (e: number) => 20 + m.sShift + 60 * e;
    const line = (f: (e: number) => number, cls: string) =>
      `<polyline class="chart-line ${cls}" points="${points([0.6, 1.6].map((e) => [x(f(e)), y(e)]))}"/>`;
    return {
      figure: svg(
        "Angebot und Nachfrage am Devisenmarkt für Euro",
        `<path class="chart-axis" d="M60 20 V230 H460"/>
        <text x="64" y="16">US-$ je €</text><text x="455" y="250" text-anchor="end">Menge Euro</text>
        ${[0.8, 1.0, 1.2, 1.4].map((e) => `<text x="54" y="${y(e) + 5}" text-anchor="end">${fmt(e)}</text>`).join("")}
        ${line(demand, "chart-series-0")}${line(supply, "chart-series-1")}
        <line x1="60" x2="${x(m.volume)}" y1="${y(m.rate)}" y2="${y(m.rate)}" class="chart-marker"/>
        <circle cx="${x(m.volume)}" cy="${y(m.rate)}" r="6" class="chart-series-2"/>
        <text x="70" y="268" class="chart-series-0">Nachfrage nach €</text><text x="260" y="268" class="chart-series-1">Angebot an €</text>`,
        480,
        280,
      ),
      readouts: [
        ["Gleichgewichtskurs", `1 € = ${fmt(Math.round(m.rate * 100) / 100)} US-$`],
        ["Gegenüber 1,10 US-$", m.rate > 1.105 ? "Aufwertung des Euro" : m.rate < 1.095 ? "Abwertung des Euro" : "unverändert"],
        ["Gehandelte Menge", `${fmt(Math.round(m.volume))} Mrd. €`],
      ],
      note: "Ein Zinsvorsprung lockt Kapital an: mehr Nachfrage und weniger Angebot an Euro. Die Kurven sind ein Lernmodell.",
    };
  },
};

/** Model market of the tariff lab, in thousand units and euro: demand 180 − 6p, supply 4p. */
const TARIFF = { a: 180, b: 6, c: 0, d: 4 };
export const tariffState = (world: number, tariff: number) => {
  const free = tariffMarket(TARIFF.a, TARIFF.b, TARIFF.c, TARIFF.d, world, 0);
  const now = tariffMarket(TARIFF.a, TARIFF.b, TARIFF.c, TARIFF.d, world, tariff);
  const loss = 0.5 * (now.price - world) ** 2 * (TARIFF.b + TARIFF.d);
  return { free, now, loss };
};

export const ZOLL: LabDef = {
  kind: "zoll",
  title: "Ein Zoll im Marktmodell",
  intro: "Ein kleines Land importiert Fahrräder zum Weltmarktpreis. Lege den Zoll fest und beobachte Inlandspreis, Produktion, Importe und Zolleinnahmen.",
  sliders: [
    slider("world", "Weltmarktpreis", "€", 10, 6, 16, 0.5),
    slider("tariff", "Zoll je Stück", "€", 0, 0, 12, 0.5),
  ],
  selects: [],
  goals: [
    { id: "halb", text: "Halbiere die Importe gegenüber dem Freihandel.", test: ({ world, tariff }) => { const s = tariffState(world, tariff); return tariff > 0 && s.free.imports > 0 && s.now.imports > 0 && s.now.imports <= s.free.imports / 2; } },
    { id: "prohibitiv", text: "Setze einen Zoll, der jeden Import verhindert.", test: ({ world, tariff }) => tariff > 0 && tariffState(world, tariff).now.imports === 0 },
    { id: "einnahmen", text: "Erziele Zolleinnahmen von mindestens 150 Tsd. €.", test: ({ world, tariff }) => tariffState(world, tariff).now.revenue >= 150 },
  ],
  witness: { halb: { tariff: 4 }, prohibitiv: { tariff: 9 }, einnahmen: { tariff: 3 } },
  view: ({ world, tariff }) => {
    const { free, now, loss } = tariffState(world, tariff);
    const x = (q: number) => mapRange(q, [0, 180], [60, 450]);
    const y = (p: number) => mapRange(p, [0, 30], [230, 20]);
    return {
      figure: svg(
        "Angebot, Nachfrage, Weltmarktpreis und Zoll",
        `<path class="chart-axis" d="M60 20 V230 H460"/>
        <text x="64" y="16">Preis in €</text><text x="455" y="250" text-anchor="end">Menge in Tsd. Stück</text>
        <polyline class="chart-line chart-series-0" points="${points([[x(180), y(0)], [x(0), y(30)]])}"/>
        <polyline class="chart-line chart-series-1" points="${points([[x(0), y(0)], [x(120), y(30)]])}"/>
        <line x1="60" x2="450" y1="${y(world)}" y2="${y(world)}" class="chart-marker"/>
        <line x1="60" x2="450" y1="${y(now.price)}" y2="${y(now.price)}" class="chart-marker"/>
        ${now.imports > 0 ? `<rect x="${x(now.supply)}" y="${y(now.price)}" width="${x(now.demand) - x(now.supply)}" height="${y(world) - y(now.price)}" class="lab-area-1"/>` : ""}
        <text x="452" y="${y(world) + 16}" text-anchor="end">Weltmarktpreis</text>
        ${now.price > world ? `<text x="452" y="${y(now.price) - 6}" text-anchor="end">Inlandspreis mit Zoll</text>` : ""}
        <text x="20" y="268" class="chart-series-0">Nachfrage</text><text x="130" y="268" class="chart-series-1">Inlandsangebot</text><text x="470" y="268" text-anchor="end">Fläche: Zolleinnahmen</text>`,
        480,
        280,
      ),
      readouts: [
        ["Inlandspreis", euro(Math.round(now.price * 100) / 100)],
        ["Importe", `${fmt(Math.round(now.imports * 10) / 10)} Tsd. Stück (Freihandel: ${fmt(Math.round(free.imports * 10) / 10)})`],
        ["Inlandsproduktion", `${fmt(Math.round(now.supply * 10) / 10)} Tsd. Stück`],
        ["Zolleinnahmen", `${fmt(Math.round(now.revenue * 10) / 10)} Tsd. €`],
        ["Effizienzverlust", `${fmt(Math.round(loss * 10) / 10)} Tsd. €`],
      ],
      note: "Nachfrage 180 − 6 · Preis, Inlandsangebot 4 · Preis. Liegt der Preis mit Zoll über dem Preis ohne Außenhandel (18 €), wird nicht mehr importiert.",
    };
  },
};

/** Nash equilibria and Pareto-optimal cells of the symmetric trade game. */
export function tradeGame(t: number, r: number, p: number, s: number) {
  // Cells: [row, col] with 0 = Freihandel, 1 = Zoll; payoff of the row country first.
  const pay = (a: number, b: number): [number, number] => {
    if (a === 0 && b === 0) return [r, r];
    if (a === 1 && b === 0) return [t, s];
    if (a === 0 && b === 1) return [s, t];
    return [p, p];
  };
  const cells = [[0, 0], [0, 1], [1, 0], [1, 1]] as const;
  const nash = cells.filter(([a, b]) => pay(a, b)[0] >= pay(1 - a, b)[0] && pay(a, b)[1] >= pay(a, 1 - b)[1]);
  const pareto = cells.filter(([a, b]) => {
    const [u, v] = pay(a, b);
    return !cells.some(([c, d]) => {
      const [w, z] = pay(c, d);
      return w >= u && z >= v && (w > u || z > v);
    });
  });
  const key = ([a, b]: readonly [number, number]) => `${a}${b}`;
  return {
    pay,
    nash: nash.map(key),
    pareto: pareto.map(key),
    dilemma: t > r && r > p && p > s,
    freeDominant: r > t && s > p,
    coordination: r > t && p > s,
  };
}

export const ZOLLSPIEL: LabDef = {
  kind: "zollspiel",
  title: "Das Zollspiel",
  intro: "Zwei gleich große Länder wählen Freihandel oder Zoll. Lege die Auszahlungen fest; das Modell sucht Nash-Gleichgewichte und Pareto-Optima.",
  sliders: [
    slider("t", "Eigener Zoll, Partner frei", "", 3, 0, 5, 1),
    slider("r", "Beide frei", "", 3, 0, 5, 1),
    slider("p", "Beide Zoll", "", 1, 0, 5, 1),
    slider("s", "Eigener Freihandel, Partner Zoll", "", 1, 0, 5, 1),
  ],
  selects: [],
  goals: [
    { id: "dilemma", text: "Baue ein Gefangenendilemma: Zoll ist dominant, beide stünden mit Freihandel besser.", test: ({ t, r, p, s }) => tradeGame(t, r, p, s).dilemma },
    { id: "frei", text: "Mache Freihandel für beide Länder zur dominanten Strategie.", test: ({ t, r, p, s }) => tradeGame(t, r, p, s).freeDominant },
    { id: "zwei", text: "Erzeuge zwei Nash-Gleichgewichte, ein gutes und ein schlechtes.", test: ({ t, r, p, s }) => tradeGame(t, r, p, s).coordination },
  ],
  witness: { dilemma: { t: 4, r: 3, p: 2, s: 1 }, frei: { t: 2, r: 4, p: 1, s: 2 }, zwei: { t: 2, r: 4, p: 2, s: 1 } },
  view: ({ t, r, p, s }) => {
    const game = tradeGame(t, r, p, s);
    const label = ["Freihandel", "Zoll"];
    const cell = (a: number, b: number) => {
      const [u, v] = game.pay(a, b);
      const id = `${a}${b}`;
      const nash = game.nash.includes(id);
      const pareto = game.pareto.includes(id);
      const x = 170 + b * 150;
      const yy = 60 + a * 80;
      return `<rect x="${x}" y="${yy}" width="140" height="70" rx="8" class="${nash ? "lab-zone-yes" : pareto ? "lab-zone-maybe" : "lab-track"}"/>
        <text x="${x + 70}" y="${yy + 32}" text-anchor="middle" style="font-size:18px">${fmt(u)} | ${fmt(v)}</text>
        <text x="${x + 70}" y="${yy + 56}" text-anchor="middle">${[nash ? "Nash" : "", pareto ? "Pareto" : ""].filter(Boolean).join(" · ")}</text>`;
    };
    return {
      figure: svg(
        "Auszahlungsmatrix des Zollspiels",
        `<text x="320" y="24" text-anchor="middle">Land B</text>
        ${label.map((l, b) => `<text x="${240 + b * 150}" y="48" text-anchor="middle">${l}</text>`).join("")}
        <text x="20" y="40">Land A</text>
        ${label.map((l, a) => `<text x="160" y="${100 + a * 80}" text-anchor="end">${l}</text>`).join("")}
        ${[0, 1].flatMap((a) => [0, 1].map((b) => cell(a, b))).join("")}`,
        480,
        230,
      ),
      readouts: [
        ["Nash-Gleichgewichte", game.nash.length ? game.nash.map((id) => `${label[Number(id[0])]}/${label[Number(id[1])]}`).join(", ") : "keines in reinen Strategien"],
        ["Spieltyp", game.dilemma ? "Gefangenendilemma" : game.freeDominant ? "Freihandel dominant" : game.coordination ? "Koordinationsspiel" : "anderer Spieltyp"],
      ],
      note: "Links steht die Auszahlung von Land A, rechts die von Land B. Grün: Nash-Gleichgewicht, Gelb: Pareto-optimal, aber kein Gleichgewicht.",
    };
  },
};

