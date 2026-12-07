import { esc, euro, fmt } from "../format";
import { type LabDef, type LabState, mapRange, points, svg } from "./engine";

const options = (labels: string[]) => labels.map((label, value) => ({ value, label }));
/** One decimal; adding 0 turns a rounded −0 into 0, which Intl would print as "−0". */
const pct = (value: number) => `${fmt(Math.round(value * 10) / 10 + 0)} %`;

/** A straight arrow with its head drawn as a small triangle, so no SVG ids are needed. The label sits at (lx, ly). */
function arrow(x1: number, y1: number, x2: number, y2: number, cls: string, label = "", lx = 0, ly = 0, anchor = "middle") {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = (a: number) => [x2 - 11 * Math.cos(angle + a), y2 - 11 * Math.sin(angle + a)] as [number, number];
  const text = label
    ? `<text class="lab-text lab-text-strong" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(label)}</text>`
    : "";
  return `<line class="lab-flow ${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><polygon class="lab-arrow-head" points="${points([[x2, y2], head(0.45), head(-0.45)])}"/>${text}`;
}

const box = (x: number, y: number, w: number, label: string, cls = "lab-node-a", off = false) =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="34" rx="9" ${off ? 'opacity="0.25"' : ""}/><text class="lab-node-text" x="${x + w / 2}" y="${y + 22}" text-anchor="middle" style="font-size:13px">${esc(label)}</text>`;

/* ------------------------------------------------------------------ */
/* Güterarten: rivalry and excludability decide who provides a good.  */

const GOOD_TYPES = [
  { name: "Privates Gut", example: "Pausenbrot, Fahrrad, Kinokarte", rival: 0, exclude: 0 },
  { name: "Allmendegut", example: "Fischbestand im Meer, freie Parkplätze", rival: 0, exclude: 1 },
  { name: "Klubgut", example: "Streamingdienst, Fitnessstudio, Mautstraße", rival: 1, exclude: 0 },
  { name: "Öffentliches Gut", example: "Deich, Straßenbeleuchtung, Landesverteidigung", rival: 1, exclude: 1 },
];
export const goodType = (s: LabState) =>
  GOOD_TYPES.find((type) => type.rival === s.rival && type.exclude === s.exclude) ?? GOOD_TYPES[0];

export const GUETER: LabDef = {
  kind: "gueter",
  title: "Güterarten: Wer stellt das Gut bereit?",
  intro:
    "Zwei Fragen entscheiden, ob ein Markt ein Gut bereitstellt: Nimmt mein Konsum anderen etwas weg (Rivalität)? Kann man Nichtzahler ausschließen? Stelle beide Eigenschaften ein.",
  sliders: [],
  selects: [
    { key: "rival", label: "Rivalität im Konsum", options: options(["ja: was ich nutze, fehlt anderen", "nein: alle können es gleichzeitig nutzen"]), value: 0 },
    { key: "exclude", label: "Ausschluss von Nichtzahlern", options: options(["möglich", "nicht möglich"]), value: 0 },
  ],
  goals: [
    { id: "oeffentlich", text: "Stelle ein öffentliches Gut ein.", test: (s) => goodType(s).name === "Öffentliches Gut" },
    { id: "allmende", text: "Stelle ein Gut ein, das übernutzt zu werden droht.", test: (s) => goodType(s).name === "Allmendegut" },
    { id: "klub", text: "Stelle ein Gut ein, das ein Unternehmen gegen Gebühr anbieten kann, ohne dass es knapp wird.", test: (s) => goodType(s).name === "Klubgut" },
  ],
  witness: { oeffentlich: { rival: 1, exclude: 1 }, allmende: { rival: 0, exclude: 1 }, klub: { rival: 1, exclude: 0 } },
  view(s) {
    const type = goodType(s);
    const cells = GOOD_TYPES.map((t, i) => {
      const x = 120 + t.rival * 170;
      const y = 40 + t.exclude * 120;
      const on = t === type;
      return `<rect class="lab-quad lab-quad-${i}${on ? " lab-quad-on" : ""}" x="${x}" y="${y}" width="164" height="112" rx="8"/><text class="lab-text lab-text-strong" x="${x + 82}" y="${y + 30}" text-anchor="middle" style="font-size:14px">${esc(t.name)}</text>${t.example
        .split(", ")
        .map((e, j) => `<text class="lab-text lab-text-muted" x="${x + 82}" y="${y + 54 + j * 17}" text-anchor="middle">${esc(e)}</text>`)
        .join("")}`;
    }).join("");
    const body = `${cells}
      <text class="lab-text lab-text-strong" x="202" y="28" text-anchor="middle">rival</text><text class="lab-text lab-text-strong" x="372" y="28" text-anchor="middle">nicht rival</text>
      <text class="lab-text lab-text-strong" x="110" y="100" text-anchor="end">Ausschluss</text><text class="lab-text lab-text-strong" x="110" y="116" text-anchor="end">möglich</text>
      <text class="lab-text lab-text-strong" x="110" y="220" text-anchor="end">Ausschluss</text><text class="lab-text lab-text-strong" x="110" y="236" text-anchor="end">nicht möglich</text>`;
    const notes: Record<string, string> = {
      "Privates Gut": "Ein privates Gut stellt der Markt gut bereit: Wer zahlt, bekommt es, und was einer verbraucht, fehlt den anderen.",
      Allmendegut:
        "Niemand kann ausgeschlossen werden, aber jeder Fang fehlt den anderen. Jeder nutzt so viel er kann, das Gut droht übernutzt zu werden. Hier helfen Fangquoten oder Gebühren.",
      Klubgut:
        "Nichtzahler lassen sich ausschließen, die Nutzung kostet zusätzliche Nutzer aber fast nichts. Ein Unternehmen kann das Gut gegen Gebühr anbieten.",
      "Öffentliches Gut":
        "Niemand kann vom Deich ausgeschlossen werden, und er schützt alle gleichzeitig. Wer nicht zahlt, ist trotzdem geschützt: Trittbrettfahrer machen ein privates Angebot unrentabel. Deshalb stellt der Staat solche Güter bereit und finanziert sie über Steuern.",
    };
    return {
      figure: svg("Vierfeldertafel der Güterarten nach Rivalität und Ausschließbarkeit", body, 470, 290),
      readouts: [
        ["Güterart", type.name],
        ["Beispiele", type.example],
        ["Bereitstellung", type.name === "Öffentliches Gut" ? "meist durch den Staat" : type.name === "Allmendegut" ? "Markt mit Regeln" : "Markt"],
      ],
      note: notes[type.name],
    };
  },
};

/* ------------------------------------------------------------------ */
/* Externe Effekte: Qd = 120 − 2p, private Qs = 2(p − t) − 20, damage 10 € per unit. */

export const EXTERNAL_COST = 10;
/** Market result with a tax t per unit paid by the producers: p = 35 + t/2, x = 50 − t. */
export const externality = (t: number) => {
  const p = 35 + t / 2;
  const q = 120 - 2 * p;
  return { p, q, revenue: t * q, damage: EXTERNAL_COST * q, surplus: q - 40 };
};

export const EXTERNALITAET: LabDef = {
  kind: "externalitaet",
  title: "Externe Kosten: ein Markt für Einwegverpackungen",
  intro:
    "Jede verkaufte Packung verursacht 10 € Umweltschaden, den weder Käufer noch Hersteller bezahlen. Die orange Linie zeigt die Kosten der Hersteller, die rote gestrichelte die Kosten für die Gesellschaft. Lege eine Steuer je Packung fest.",
  sliders: [{ key: "t", label: "Steuer je Packung", min: 0, max: 20, step: 2, unit: "€", value: 0 }],
  selects: [],
  goals: [
    {
      id: "internalisiert",
      text: "Wähle die Steuer, bei der die Hersteller den Schaden voll einrechnen.",
      test: (s) => s.t === EXTERNAL_COST,
    },
    {
      id: "zu-hoch",
      text: "Zeige, dass eine zu hohe Steuer die Menge unter das gesellschaftlich beste Maß drückt.",
      test: (s) => externality(s.t).q <= 36,
    },
  ],
  witness: { internalisiert: { t: 10 }, "zu-hoch": { t: 14 } },
  view(s) {
    const r = externality(s.t);
    const x = (q: number) => mapRange(q, [0, 70], [56, 456]);
    const y = (p: number) => mapRange(p, [0, 64], [262, 18]);
    const line = (f: (q: number) => number) => points([0, 70].map((q) => [x(q), y(f(q))] as [number, number]));
    const ticks = [0, 20, 40, 60]
      .map((p) => `<line class="lab-gridline" x1="56" y1="${y(p)}" x2="456" y2="${y(p)}"/><text class="lab-text lab-text-muted" x="48" y="${y(p) + 4}" text-anchor="end">${p}</text>`)
      .join("") +
      [0, 20, 40, 60].map((q) => `<text class="lab-text lab-text-muted" x="${x(q)}" y="280" text-anchor="middle">${q}</text>`).join("");
    const body = `${ticks}
      <line class="lab-axis" x1="56" y1="262" x2="460" y2="262"/><line class="lab-axis" x1="56" y1="262" x2="56" y2="14"/>
      <text class="lab-text lab-text-muted" x="12" y="12">Preis in €</text><text class="lab-text lab-text-muted" x="456" y="298" text-anchor="end">Menge in Tausend Packungen</text>
      <polyline class="lab-line lab-line-demand" points="${line((q) => 60 - q / 2)}"/>
      <polyline class="lab-line lab-line-supply" points="${line((q) => 10 + q / 2)}"/>
      <polyline class="lab-line lab-line-supply lab-dashed" style="stroke:var(--bad)" points="${line((q) => 20 + q / 2)}"/>
      ${s.t > 0 ? `<polyline class="lab-line lab-line-supply" style="opacity:0.55" points="${line((q) => 10 + s.t + q / 2)}"/>` : ""}
      <line class="lab-guide" x1="${x(40)}" y1="262" x2="${x(40)}" y2="${y(40)}"/>
      <circle class="lab-eq" cx="${x(r.q)}" cy="${y(r.p)}" r="9"/>
      <text class="lab-text lab-text-demand lab-text-strong" x="${x(66)}" y="${y(60 - 33) - 8}" text-anchor="end">Nachfrage</text>
      <text class="lab-text lab-text-supply lab-text-strong" x="${x(68)}" y="${y(10 + 34) + 18}" text-anchor="end">Kosten der Hersteller</text>
      <text class="lab-text lab-text-leak lab-text-strong" x="${x(44)}" y="${y(20 + 22) - 10}" text-anchor="end">Kosten für alle</text>
      <text class="lab-text lab-text-muted" x="${x(40) + 4}" y="256">Optimum 40</text>`;
    return {
      figure: svg("Angebot, Nachfrage und gesellschaftliche Kosten mit einstellbarer Steuer", body, 470, 304),
      readouts: [
        ["Preis für Käufer", `${euro(r.p)} €`],
        ["Menge", `${fmt(r.q)} Tsd. Packungen`],
        ["Umweltschaden", `${fmt(r.damage)} Tsd. €`],
        ["Steuereinnahmen", `${fmt(r.revenue)} Tsd. €`],
        ["Abweichung vom Optimum", `${r.surplus > 0 ? "+" : ""}${fmt(r.surplus)} Tsd. Packungen`],
      ],
      note:
        s.t === 0
          ? "Ohne Steuer rechnen die Hersteller nur ihre eigenen Kosten. Der Markt verkauft 50 000 Packungen, 10 000 mehr als gesellschaftlich sinnvoll: Der Schaden trifft Dritte."
          : s.t === EXTERNAL_COST
            ? "Die Steuer entspricht genau dem Schaden je Packung. Die Hersteller rechnen ihn ein, der Preis steigt auf 40 €, die Menge sinkt auf das Optimum von 40 000 Packungen. Der externe Effekt ist internalisiert."
            : s.t < EXTERNAL_COST
              ? "Die Steuer deckt nur einen Teil des Schadens. Die Menge sinkt, liegt aber noch über dem Optimum."
              : "Die Steuer ist höher als der Schaden je Packung. Jetzt wird weniger verkauft, als für die Gesellschaft gut wäre: Auch Käufer, denen eine Packung mehr nützt, als sie allen schadet, verzichten.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Einkommensteuer: a stepped model tariff, not the real formula of § 32a EStG. */

/** Upper bounds and marginal rates of the model tariff. */
export const TARIFF = [
  { from: 0, rate: 0 },
  { from: 12000, rate: 15 },
  { from: 30000, rate: 30 },
  { from: 60000, rate: 42 },
];
export const incomeTax = (income: number) =>
  TARIFF.reduce((sum, zone, i) => {
    const to = TARIFF[i + 1]?.from ?? Infinity;
    return sum + (Math.max(0, Math.min(income, to) - zone.from) * zone.rate) / 100;
  }, 0);
/** The rate on the next euro above `income`. */
export const marginalRate = (income: number) => [...TARIFF].reverse().find((zone) => income >= zone.from)?.rate ?? 0;
export const averageRate = (income: number) => (income > 0 ? (incomeTax(income) / income) * 100 : 0);

export const STEUER: LabDef = {
  kind: "steuer",
  title: "Modelltarif: Grenz- und Durchschnittssteuersatz",
  intro:
    "Ein vereinfachter Stufentarif: Bis 12 000 € bleibt das Einkommen steuerfrei, jeder Euro darüber wird mit 15 %, ab 30 000 € mit 30 % und ab 60 000 € mit 42 % besteuert. Der echte Tarif steigt in seinen Zonen gleitend an. Verändere das zu versteuernde Einkommen.",
  sliders: [
    {
      key: "y",
      label: "Zu versteuerndes Einkommen",
      min: 0,
      max: 100000,
      step: 2000,
      unit: "€",
      value: 40000,
      show: (v) => fmt(v),
    },
  ],
  selects: [],
  goals: [
    { id: "frei", text: "Finde ein Einkommen, auf das keine Einkommensteuer fällt.", test: (s) => incomeTax(s.y) === 0 },
    {
      id: "spitze",
      text: "Erreiche den Spitzensteuersatz des Modells und lies ab, wie hoch der Durchschnittssteuersatz dann ist.",
      test: (s) => marginalRate(s.y) === 42,
    },
    {
      id: "abstand",
      text: "Zeige ein Einkommen, bei dem der nächste Euro mit 30 % belastet wird, das ganze Einkommen aber mit weniger als 10 %.",
      test: (s) => marginalRate(s.y) === 30 && averageRate(s.y) < 10,
    },
  ],
  witness: { frei: { y: 10000 }, spitze: { y: 70000 }, abstand: { y: 30000 } },
  view(s) {
    const tax = incomeTax(s.y);
    const x = (v: number) => mapRange(v, [0, 100000], [60, 456]);
    const y = (r: number) => mapRange(r, [0, 45], [250, 24]);
    const steps: Array<[number, number]> = [];
    TARIFF.forEach((zone, i) => {
      const to = TARIFF[i + 1]?.from ?? 100000;
      steps.push([x(zone.from), y(zone.rate)], [x(to), y(zone.rate)]);
    });
    const avg: Array<[number, number]> = [];
    for (let v = 0; v <= 100000; v += 2000) avg.push([x(v), y(averageRate(v))]);
    const ticks = [0, 15, 30, 42]
      .map((r) => `<line class="lab-gridline" x1="60" y1="${y(r)}" x2="456" y2="${y(r)}"/><text class="lab-text lab-text-muted" x="52" y="${y(r) + 4}" text-anchor="end">${r} %</text>`)
      .join("") +
      [0, 30000, 60000, 90000].map((v) => `<text class="lab-text lab-text-muted" x="${x(v)}" y="268" text-anchor="middle">${fmt(v / 1000)} Tsd.</text>`).join("");
    const body = `${ticks}<line class="lab-axis" x1="60" y1="250" x2="460" y2="250"/><line class="lab-axis" x1="60" y1="250" x2="60" y2="18"/>
      <polyline class="lab-line lab-line-supply" points="${points(steps)}"/>
      <polyline class="lab-line lab-line-demand" points="${points(avg)}"/>
      <line class="lab-marker" x1="${x(s.y)}" y1="20" x2="${x(s.y)}" y2="250"/>
      <circle class="lab-dot-supply" cx="${x(s.y)}" cy="${y(marginalRate(s.y))}" r="6"/><circle class="lab-dot-demand" cx="${x(s.y)}" cy="${y(averageRate(s.y))}" r="6"/>
      <text class="lab-text lab-text-supply lab-text-strong" x="456" y="${y(42) - 8}" text-anchor="end">Grenzsteuersatz</text>
      <text class="lab-text lab-text-demand lab-text-strong" x="456" y="${y(averageRate(100000)) + 18}" text-anchor="end">Durchschnittssteuersatz</text>
      <text class="lab-text lab-text-muted" x="456" y="292" text-anchor="end">zu versteuerndes Einkommen in €</text>`;
    return {
      figure: svg("Stufen des Grenzsteuersatzes und Kurve des Durchschnittssteuersatzes", body, 470, 300),
      readouts: [
        ["Einkommensteuer", `${euro(tax)} €`],
        ["Grenzsteuersatz", `${marginalRate(s.y)} %`],
        ["Durchschnittssteuersatz", pct(averageRate(s.y))],
        ["Nach Steuer", `${euro(s.y - tax)} €`],
      ],
      note:
        tax === 0
          ? "Das Einkommen liegt im Grundfreibetrag: Das Existenzminimum bleibt steuerfrei."
          : `Der nächste verdiente Euro wird mit ${marginalRate(s.y)} % besteuert, das ganze Einkommen im Durchschnitt nur mit ${pct(averageRate(s.y))}: Die höheren Sätze gelten nur für die Euro oberhalb der Stufengrenzen. Wer mehr verdient, zahlt absolut und anteilig mehr Steuern; das ist Progression.`,
    };
  },
};

/* ------------------------------------------------------------------ */
/* Wirtschaftskreislauf: Y = C + I + G + (X − M), S = Y − C − T.        */

export const circularFlow = (s: LabState) => {
  const open = s.offen === 1;
  const x = open ? s.x : 0;
  const m = open ? s.m : 0;
  const y = s.c + s.i + s.g + x - m;
  const saving = y - s.c - s.t;
  return { open, x, m, y, saving, budget: s.t - s.g, trade: x - m };
};

export const KREISLAUF: LabDef = {
  kind: "kreislauf",
  title: "Wirtschaftskreislauf mit Staat, Banken und Ausland",
  intro:
    "Die Pfeile zeigen Geldströme in Mrd. € je Jahr. Haushalte erhalten ihr Einkommen von den Unternehmen und verwenden es für Konsum, Steuern und Ersparnis. Banken (Vermögensänderung) leiten die Ersparnis weiter. Verändere die Ströme und beobachte, wie sich die Ersparnis anpasst.",
  sliders: [
    { key: "c", label: "Konsum der Haushalte (C)", min: 150, max: 300, step: 10, unit: "Mrd. €", value: 200 },
    { key: "i", label: "Investitionen (I)", min: 20, max: 100, step: 10, unit: "Mrd. €", value: 40 },
    { key: "g", label: "Staatsausgaben (G)", min: 40, max: 140, step: 10, unit: "Mrd. €", value: 80 },
    { key: "t", label: "Steuern und Abgaben (T)", min: 40, max: 140, step: 10, unit: "Mrd. €", value: 80 },
    { key: "x", label: "Exporte (X)", min: 0, max: 120, step: 10, unit: "Mrd. €", value: 60 },
    { key: "m", label: "Importe (M)", min: 0, max: 120, step: 10, unit: "Mrd. €", value: 60 },
  ],
  selects: [{ key: "offen", label: "Volkswirtschaft", options: options(["geschlossen (ohne Ausland)", "offen (mit Ausland)"]), value: 0 }],
  goals: [
    {
      id: "defizit",
      text: "Geschlossene Volkswirtschaft: Lass den Staat mindestens 20 Mrd. € mehr ausgeben, als er einnimmt.",
      test: (s) => s.offen === 0 && s.g - s.t >= 20,
    },
    {
      id: "ausgeglichen",
      text: "Geschlossene Volkswirtschaft: Gleiche den Staatshaushalt aus und lass mindestens 60 Mrd. € investieren.",
      test: (s) => s.offen === 0 && s.g === s.t && s.i >= 60,
    },
    {
      id: "export",
      text: "Offene Volkswirtschaft: Erzeuge einen Exportüberschuss von mindestens 30 Mrd. €.",
      test: (s) => s.offen === 1 && s.x - s.m >= 30,
    },
    {
      id: "import",
      text: "Offene Volkswirtschaft: Lass bei ausgeglichenem Staatshaushalt mindestens 20 Mrd. € mehr importieren als exportieren.",
      test: (s) => s.offen === 1 && s.g === s.t && s.m - s.x >= 20,
    },
  ],
  witness: {
    defizit: { offen: 0, g: 100, t: 80 },
    ausgeglichen: { offen: 0, i: 60 },
    export: { offen: 1, x: 90, m: 60 },
    import: { offen: 1, x: 40, m: 60 },
  },
  view(s) {
    const f = circularFlow(s);
    const off = !f.open;
    const body = `
      ${box(10, 148, 120, "Haushalte")}${box(290, 148, 120, "Unternehmen", "lab-node-b")}
      ${box(150, 12, 120, "Staat", "lab-node-a")}${box(150, 284, 120, "Banken", "lab-node-b")}
      ${box(440, 148, 74, "Ausland", "lab-node-a", off)}
      ${arrow(290, 158, 130, 158, "lab-flow-money", `Einkommen ${fmt(f.y)}`, 210, 151)}
      ${arrow(130, 174, 290, 174, "lab-flow-goods", `Konsum ${fmt(s.c)}`, 210, 192)}
      ${arrow(70, 148, 150, 30, "lab-flow-money", `Steuern ${fmt(s.t)}`, 72, 85)}
      ${arrow(270, 30, 350, 148, "lab-flow-money", `Staatsausgaben ${fmt(s.g)}`, 358, 85)}
      ${arrow(70, 182, 150, 300, f.saving < 0 ? "lab-flow-leak" : "lab-flow-money", `Ersparnis ${fmt(f.saving)}`, 70, 245)}
      ${arrow(270, 300, 350, 182, "lab-flow-money", `Investitionen ${fmt(s.i)}`, 360, 245)}
      ${f.budget < 0 ? arrow(160, 284, 160, 46, "lab-flow-leak", `Kredit ${fmt(-f.budget)}`, 168, 112, "start") : ""}
      ${f.budget > 0 ? arrow(260, 46, 260, 284, "lab-flow-money", `Überschuss ${fmt(f.budget)}`, 252, 112, "end") : ""}
      ${f.open ? `${arrow(440, 158, 410, 158, "lab-flow-money", `X ${fmt(f.x)}`, 477, 138)}${arrow(410, 174, 440, 174, "lab-flow-leak", `M ${fmt(f.m)}`, 477, 202)}` : ""}
      ${f.open && f.trade > 0 ? arrow(270, 300, 470, 182, "lab-flow-money", `Kredite ans Ausland ${fmt(f.trade)}`, 430, 268) : ""}
      ${f.open && f.trade < 0 ? arrow(470, 182, 270, 300, "lab-flow-leak", `Kredite vom Ausland ${fmt(-f.trade)}`, 430, 268) : ""}`;
    const balance = `${fmt(f.saving)} = ${fmt(s.i)} ${f.budget <= 0 ? "+" : "−"} ${fmt(Math.abs(f.budget))}${f.open ? ` ${f.trade >= 0 ? "+" : "−"} ${fmt(Math.abs(f.trade))}` : ""}`;
    return {
      figure: svg("Wirtschaftskreislauf mit den eingestellten Geldströmen", body, 520, 320),
      readouts: [
        ["Einkommen (Y)", `${fmt(f.y)} Mrd. €`],
        ["Ersparnis (S)", `${fmt(f.saving)} Mrd. €`],
        ["Staatshaushalt T − G", `${f.budget > 0 ? "+" : ""}${fmt(f.budget)} Mrd. €`],
        ...(f.open ? ([["Außenbeitrag X − M", `${f.trade > 0 ? "+" : ""}${fmt(f.trade)} Mrd. €`]] as Array<[string, string]>) : []),
        ["Probe S = I + (G − T)" + (f.open ? " + (X − M)" : ""), balance],
      ],
      note:
        f.saving < 0
          ? "Die Haushalte geben mehr aus, als sie nach Steuern verdienen: Sie entsparen, also lösen sie Ersparnisse auf oder nehmen Kredite auf."
          : f.open && f.trade > 0
            ? "Das Inland verkauft mehr ans Ausland, als es von dort kauft. Die Ersparnis ist größer als Investitionen und Staatsdefizit zusammen: Der Rest fließt als Kredit ins Ausland."
            : f.open && f.trade < 0
              ? "Das Inland kauft mehr im Ausland, als es dorthin verkauft. Das Ausland gibt Kredit: Die inländische Ersparnis ist kleiner als Investitionen und Staatsdefizit zusammen."
              : f.budget < 0
                ? "Der Staat gibt mehr aus, als er einnimmt, und leiht sich die Differenz bei den Banken. Die Investitionen stellst du selbst ein: Die Ersparnis ist um das Defizit größer als die Investitionen, denn die Staatsausgaben erhöhen auch das Einkommen. Ob ein hoher Kreditbedarf des Staates in Wirklichkeit private Investitionen verdrängt, bildet dieses Modell nicht ab."
                : f.budget > 0
                  ? "Der Staat nimmt mehr ein, als er ausgibt. Sein Überschuss steht über die Banken für Investitionen bereit: Die Ersparnis der Haushalte ist um den Überschuss kleiner als die Investitionen."
                  : "Jeder Euro, den die Haushalte nicht konsumieren und nicht als Steuer zahlen, wird gespart. Bei ausgeglichenem Staatshaushalt und Außenhandel wird diese Ersparnis über die Banken genau zu den Investitionen: S = I.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Sparen und Investieren: Y = 0,5 · K, K wächst um s · Y und verliert 5 % Abschreibung. */

export const growthPath = (rate: number, years = 10) => {
  let capital = 200;
  const output: number[] = [];
  for (let year = 0; year <= years; year++) {
    output.push(capital * 0.5);
    capital = capital * 0.95 + (rate / 100) * capital * 0.5;
  }
  return output;
};

export const WACHSTUM: LabDef = {
  kind: "wachstum",
  title: "Sparen heute, Wachstum morgen",
  intro:
    "Eine Modellwirtschaft produziert mit ihrem Kapitalstock (Maschinen, Gebäude, Netze) jedes Jahr Güter im Wert der Hälfte des Kapitals. Jedes Jahr nutzen sich 5 % des Kapitals ab. Was nicht konsumiert wird, wird gespart und investiert. Stelle die Sparquote ein.",
  sliders: [{ key: "s", label: "Sparquote", min: 0, max: 30, step: 2, unit: "%", value: 12 }],
  selects: [],
  goals: [
    {
      id: "wachstum",
      text: "Lass die Produktion in zehn Jahren um mindestens 20 % wachsen.",
      test: (s) => growthPath(s.s)[10] >= 120,
    },
    { id: "stillstand", text: "Finde die Sparquote, bei der die Investitionen gerade die Abnutzung ersetzen.", test: (s) => s.s === 10 },
    {
      id: "schrumpfen",
      text: "Zeige, wie die Produktion schrumpft, wenn zu wenig gespart wird: mindestens 10 % weniger nach zehn Jahren.",
      test: (s) => growthPath(s.s)[10] <= 90,
    },
  ],
  witness: { wachstum: { s: 14 }, stillstand: { s: 10 }, schrumpfen: { s: 6 } },
  view(s) {
    const path = growthPath(s.s);
    const top = Math.max(140, ...path);
    const y = (v: number) => mapRange(v, [0, top], [250, 24]);
    const bars = path
      .map((v, year) => {
        const x = 64 + year * 36;
        const consumption = v * (1 - s.s / 100);
        return `<rect class="lab-bar-1" x="${x}" y="${y(v)}" width="26" height="${250 - y(v)}" rx="3"/><rect class="lab-bar-0" x="${x}" y="${y(consumption)}" width="26" height="${250 - y(consumption)}" rx="3"/><text class="lab-text lab-text-muted" x="${x + 13}" y="268" text-anchor="middle">${year}</text>`;
      })
      .join("");
    const body = `<line class="lab-gridline" x1="56" y1="${y(100)}" x2="460" y2="${y(100)}"/><text class="lab-text lab-text-muted" x="50" y="${y(100) + 4}" text-anchor="end">100</text>
      <line class="lab-axis" x1="56" y1="250" x2="460" y2="250"/>${bars}
      <rect class="lab-bar-0" x="70" y="10" width="12" height="12"/><text class="lab-text" x="88" y="21">Konsum</text>
      <rect class="lab-bar-1" x="160" y="10" width="12" height="12"/><text class="lab-text" x="178" y="21">Investition (gespart)</text>
      <text class="lab-text lab-text-muted" x="456" y="290" text-anchor="end">Jahr</text>`;
    const growth = (path[1] / path[0] - 1) * 100;
    return {
      figure: svg("Produktion und Konsum der Modellwirtschaft über zehn Jahre", body, 470, 296),
      readouts: [
        ["Konsum im Jahr 0", `${fmt(Math.round(path[0] * (1 - s.s / 100) * 10) / 10)} Mrd. €`],
        ["Wachstum je Jahr", pct(growth)],
        ["Produktion im Jahr 10", `${fmt(Math.round(path[10] * 10) / 10)} Mrd. €`],
        ["Konsum im Jahr 10", `${fmt(Math.round(path[10] * (1 - s.s / 100) * 10) / 10)} Mrd. €`],
      ],
      note:
        s.s < 10
          ? "Die Investitionen ersetzen nicht einmal die abgenutzten Maschinen. Der Kapitalstock schrumpft und mit ihm die Produktion."
          : s.s === 10
            ? "Die Investitionen ersetzen genau die Abnutzung. Kapitalstock und Produktion bleiben gleich."
            : "Wer heute auf Konsum verzichtet, finanziert Investitionen. Der Kapitalstock wächst, und in einigen Jahren ist auch der Konsum höher als bei niedriger Sparquote. Im Modell wächst die Produktion gleichmäßig; in der Wirklichkeit bringen zusätzliche Maschinen immer weniger, und auch Bildung und technischer Fortschritt treiben das Wachstum.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Nominales und reales BIP: base year 4 000 Mrd. €.                    */

export const gdp = (prices: number, quantities: number) => {
  const nominal = 4000 * (1 + prices / 100) * (1 + quantities / 100);
  const real = 4000 * (1 + quantities / 100);
  return { nominal, real, nominalGrowth: (nominal / 4000 - 1) * 100, realGrowth: quantities };
};

export const BIP: LabDef = {
  kind: "bip",
  title: "Nominal oder real: Ist die Wirtschaft gewachsen?",
  intro:
    "Im Basisjahr hat eine Modellvolkswirtschaft Waren und Dienstleistungen im Wert von 4 000 Mrd. € hergestellt. Stelle ein, wie sich im Folgejahr die Preise und die hergestellten Mengen verändern.",
  sliders: [
    { key: "preise", label: "Veränderung der Preise", min: -4, max: 10, step: 1, unit: "%", value: 4 },
    { key: "mengen", label: "Veränderung der Mengen", min: -4, max: 6, step: 1, unit: "%", value: 1 },
  ],
  selects: [],
  goals: [
    {
      id: "schein",
      text: "Lass das nominale BIP steigen, obwohl weniger hergestellt wird.",
      test: (s) => gdp(s.preise, s.mengen).nominalGrowth > 0 && s.mengen < 0,
    },
    {
      id: "gleich",
      text: "Lass nominales und reales Wachstum gleich groß sein, bei mindestens 2 % mehr Gütern.",
      test: (s) => s.preise === 0 && s.mengen >= 2,
    },
    {
      id: "deflation",
      text: "Zeige ein Jahr, in dem das reale BIP stärker wächst als das nominale.",
      test: (s) => s.preise < 0 && s.mengen > 0,
    },
  ],
  witness: { schein: { preise: 5, mengen: -2 }, gleich: { preise: 0, mengen: 2 }, deflation: { preise: -2, mengen: 3 } },
  view(s) {
    const r = gdp(s.preise, s.mengen);
    const y = (v: number) => mapRange(v, [0, 4800], [250, 30]);
    const bar = (x: number, v: number, cls: string, label: string) =>
      `<rect class="${cls}" x="${x}" y="${y(v)}" width="90" height="${250 - y(v)}" rx="4"/><text class="lab-text lab-text-strong" x="${x + 45}" y="${y(v) - 8}" text-anchor="middle">${fmt(Math.round(v))}</text><text class="lab-text lab-text-muted" x="${x + 45}" y="270" text-anchor="middle">${label}</text>`;
    const body = `<line class="lab-gridline" x1="40" y1="${y(4000)}" x2="460" y2="${y(4000)}"/>
      <line class="lab-axis" x1="40" y1="250" x2="460" y2="250"/>
      ${bar(60, 4000, "lab-bar-0", "Basisjahr")}${bar(200, r.nominal, "lab-bar-2", "Folgejahr nominal")}${bar(340, r.real, "lab-bar-1", "Folgejahr real")}
      <text class="lab-text lab-text-muted" x="12" y="18">BIP in Mrd. €</text>
      <text class="lab-text lab-text-muted" x="385" y="290" text-anchor="middle">in Preisen des Basisjahres</text>`;
    return {
      figure: svg("Balken für das BIP im Basisjahr, nominal und real im Folgejahr", body, 470, 296),
      readouts: [
        ["Nominales BIP", `${fmt(Math.round(r.nominal * 10) / 10)} Mrd. €`],
        ["Reales BIP", `${fmt(Math.round(r.real * 10) / 10)} Mrd. €`],
        ["Nominales Wachstum", pct(r.nominalGrowth)],
        ["Reales Wachstum", pct(r.realGrowth)],
      ],
      note:
        s.mengen < 0 && r.nominalGrowth > 0
          ? "Das nominale BIP steigt nur, weil alles teurer wurde. Es wurden weniger Güter hergestellt: Real ist die Wirtschaft geschrumpft."
          : s.preise < 0
            ? "Sinkende Preise drücken das nominale BIP. Das reale BIP, gemessen in Preisen des Basisjahres, zeigt das tatsächliche Mengenwachstum."
            : s.preise === 0
              ? "Ohne Preisänderung stimmen nominales und reales Wachstum überein."
              : "Das nominale BIP misst in Preisen des jeweiligen Jahres und enthält deshalb Preissteigerungen. Für den Vergleich über Jahre nimmt man das reale BIP: Es rechnet mit festen Preisen und zeigt, ob mehr hergestellt wurde.",
    };
  },
};

/* ------------------------------------------------------------------ */
/* Achsenwahl: how a cut axis changes the message of a bar chart.       */

const YEARS = [2022, 2023, 2024, 2025];
/** Spending of a model state on schools, in million euro. */
export const SPENDING = [96, 98, 101, 104];
export const apparentGrowth = (start: number) => (SPENDING[3] - start) / (SPENDING[0] - start) - 1;

export const ACHSE: LabDef = {
  kind: "achse",
  title: "Achsenwerkstatt: dieselben Zahlen, andere Botschaft",
  intro:
    "Ein Modellland erhöht seine Ausgaben für Schulen von 96 auf 104 Mio. €. Stelle ein, wo die Größenachse beginnt und ob ein Achsenbruch gekennzeichnet ist.",
  sliders: [{ key: "start", label: "Achse beginnt bei", min: 0, max: 95, step: 5, unit: "Mio. €", value: 50 }],
  selects: [{ key: "bruch", label: "Kennzeichnung", options: options(["kein Hinweis", "Achsenbruch deutlich markiert"]), value: 0 }],
  goals: [
    {
      id: "dramatisch",
      text: "Lass die Ausgaben ohne Hinweis so aussehen, als hätten sie sich mindestens verdoppelt.",
      test: (s) => s.bruch === 0 && apparentGrowth(s.start) >= 1,
    },
    { id: "ehrlich", text: "Stelle die Größenverhältnisse unverzerrt dar.", test: (s) => s.start === 0 },
    {
      id: "offen",
      text: "Vergrößere die Unterschiede mit einer abgeschnittenen Achse, aber fair gekennzeichnet.",
      test: (s) => s.bruch === 1 && s.start >= 90,
    },
  ],
  witness: {
    dramatisch: { start: 90, bruch: 0 },
    ehrlich: { start: 0, bruch: 0 },
    offen: { start: 90, bruch: 1 },
  },
  view(s) {
    const top = 108;
    const y = (v: number) => mapRange(v, [s.start, top], [250, 30]);
    const bars = SPENDING.map(
      (v, i) =>
        `<rect class="lab-bar-1" x="${90 + i * 90}" y="${y(v)}" width="56" height="${250 - y(v)}" rx="3"/><text class="lab-text lab-text-strong" x="${118 + i * 90}" y="${y(v) - 6}" text-anchor="middle">${v}</text><text class="lab-text lab-text-muted" x="${118 + i * 90}" y="268" text-anchor="middle">${YEARS[i]}</text>`,
    ).join("");
    const ticks = [s.start, (s.start + top) / 2, top]
      .map((v) => `<text class="lab-text lab-text-muted" x="62" y="${y(v) + 4}" text-anchor="end">${fmt(Math.round(v))}</text>`)
      .join("");
    const mark =
      s.bruch === 1 && s.start > 0
        ? `<polyline class="lab-cut" points="58,238 74,232 58,226 74,220"/><text class="lab-text lab-text-leak" x="80" y="292">Achse beginnt bei ${s.start} Mio. €</text>`
        : "";
    const body = `<text class="lab-text lab-text-strong" x="10" y="16">Ausgaben für Schulen in Mio. €</text>${ticks}
      <line class="lab-axis" x1="66" y1="250" x2="450" y2="250"/><line class="lab-axis" x1="66" y1="250" x2="66" y2="26"/>${bars}${mark}`;
    const seeming = apparentGrowth(s.start);
    return {
      figure: svg("Balkendiagramm der Ausgaben mit einstellbarer Achse", body, 470, 300),
      readouts: [
        ["Echter Anstieg", `${fmt(Math.round(((104 - 96) / 96) * 1000) / 10)} %`],
        ["Scheinbarer Anstieg", `${fmt(Math.round(seeming * 1000) / 10)} %`],
        ["Achsenbeginn", `${s.start} Mio. €`],
      ],
      note:
        s.start === 0
          ? "Bei einer Achse ab null entsprechen die Balkenhöhen den Werten: Der Anstieg wirkt so groß, wie er ist."
          : s.bruch === 1
            ? "Der Achsenbruch warnt die Leser: Die Unterschiede sind vergrößert dargestellt. So bleibt die Grafik fair."
            : "Ohne Hinweis erzeugt die abgeschnittene Achse einen falschen Eindruck: Die Balken wachsen viel stärker als die Ausgaben.",
    };
  },
};
