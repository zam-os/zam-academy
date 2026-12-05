function decimalRatio(value: number): [bigint, bigint] {
  if (!Number.isFinite(value)) throw new Error("Zahlenwerte müssen endlich sein.");
  const [mantissa, exponent = "0"] = String(value).split("e");
  const [integer, fraction = ""] = mantissa.split(".");
  const units = BigInt(integer + fraction);
  const places = fraction.length - Number(exponent);
  return places >= 0 ? [units, 10n ** BigInt(places)] : [units * 10n ** BigInt(-places), 1n];
}

function roundQuotient(numerator: bigint, denominator: bigint): number {
  if (denominator < 0n) return roundQuotient(-numerator, -denominator);
  const sign = numerator < 0n ? -1n : 1n;
  return Number(sign * ((sign * numerator * 2n + denominator) / (denominator * 2n)));
}

/** Commercial rounding to cents without binary floating-point drift (2,675 → 2,68). */
export const money = (value: number): number => {
  const [units, scale] = decimalRatio(value);
  return roundQuotient(units * 100n, scale) / 100;
};

export function fmt(value: number, digits = 2): string {
  const clean = Math.abs(value) < 0.0005 ? 0 : value;
  return new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
    .format(clean)
    .replace("-", "−");
}

export function fmtInt(value: number): string {
  const clean = Math.abs(value) < 0.5 ? 0 : Math.round(value);
  return new Intl.NumberFormat("de-DE", {
    maximumFractionDigits: 0,
  })
    .format(clean)
    .replace("-", "−");
}

/** Nutzwertanalyse: Punkte (1–5) mal Gewicht in Prozent, Summe je Möglichkeit. */
export function weightedScore(points: number[], weightsPct: number[]): number {
  return money(points.reduce((sum, p, i) => sum + (p * (weightsPct[i] ?? 0)) / 100, 0));
}

/** Projektzeitplan: Arbeitspakete plus Zeitpuffer gegen die verfügbaren Projektwochen. */
export function projectSchedule(
  planHours: number,
  execHours: number,
  closeHours: number,
  bufferPct: number,
  hoursPerWeek: number,
  weeksAvailable: number,
) {
  const workHours = money(planHours + execHours + closeHours);
  const bufferHours = money(workHours * (bufferPct / 100));
  const totalHours = money(workHours + bufferHours);
  const weeksNeeded = hoursPerWeek > 0 ? Math.ceil(money(totalHours / hoursPerWeek)) : Infinity;
  const fits = weeksNeeded <= weeksAvailable;
  const spareWeeks = Number.isFinite(weeksNeeded) ? weeksAvailable - weeksNeeded : -weeksAvailable;
  return { workHours, bufferHours, totalHours, weeksNeeded, fits, spareWeeks };
}

/** Soll-Ist-Vergleich (Kontrolle): Abweichung in Euro und Prozent. */
export function budgetDeviation(plan: number, actual: number) {
  const deviation = money(actual - plan);
  const pct = plan !== 0 ? money((deviation / plan) * 100) : 0;
  return { deviation, pct };
}

/** Anteile der drei Wirtschaftssektoren an allen Erwerbstätigen in Prozent. */
export function sectorShares(primary: number, secondary: number, tertiary: number) {
  const total = primary + secondary + tertiary;
  const pct = (x: number) => (total > 0 ? money((x / total) * 100) : 0);
  return { total, primary: pct(primary), secondary: pct(secondary), tertiary: pct(tertiary) };
}

/** Angebots-Nachfrage-Relation: Ausbildungsangebote je 100 Nachfragende. */
export const supplyDemandRatio = (offers: number, demand: number): number =>
  demand > 0 ? money((offers / demand) * 100) : 0;

/** Veränderung in Prozent: (neu − alt) : alt · 100. */
export const changePct = (oldValue: number, newValue: number): number =>
  oldValue !== 0 ? money(((newValue - oldValue) / oldValue) * 100) : 0;

/**
 * Lernmodell eines Betriebs mit 50 Stellen für einfache Tätigkeiten und 50 Fachkraftstellen:
 * Automatisierung ersetzt einfache Tätigkeiten, schafft aber neue Fachkraftstellen; wer
 * weitergebildet ist, kann sie besetzen. (Wiederholung aus WiB 9, LB Arbeit.)
 */
export function automationShift(automationPct: number, retrainPct: number, newJobsPer10: number) {
  const removed = Math.round((50 * automationPct) / 100);
  const newSkilled = Math.round((removed * newJobsPer10) / 10);
  const retrained = Math.round((removed * retrainPct) / 100);
  const filledInternally = Math.min(retrained, newSkilled);
  const vacancies = newSkilled - filledInternally;
  const reorient = removed - filledInternally;
  const simpleAfter = 50 - removed;
  const skilledAfter = 50 + newSkilled;
  const jobsAfter = simpleAfter + skilledAfter;
  const skilledShare = jobsAfter > 0 ? money((skilledAfter / jobsAfter) * 100) : 0;
  return { removed, newSkilled, retrained, filledInternally, vacancies, reorient, simpleAfter, skilledAfter, jobsAfter, skilledShare };
}

/**
 * Gründung im Lernmodell: Fixkosten je Monat, Preis und variable Kosten je Stück.
 * Deckungsbeitrag = Preis − variable Kosten; Break-even = Fixkosten : Deckungsbeitrag (aufrunden).
 */
export function startupPlan(fixedCosts: number, price: number, variableCost: number, quantity: number) {
  const contribution = money(price - variableCost);
  const breakEvenUnits = contribution > 0 ? Math.ceil(money(fixedCosts / contribution)) : Infinity;
  const revenue = money(quantity * price);
  const totalCost = money(fixedCosts + quantity * variableCost);
  const profit = money(revenue - totalCost);
  return { contribution, breakEvenUnits, revenue, totalCost, profit, profitable: profit > 0 };
}

/** Standortvergleich: zwei Standorte mit festen Punkten (1–5) in vier Kriterien. */
export const LOCATION_CRITERIA = ["Verkehrsanbindung", "Fachkräfteangebot", "Flächenkosten", "Freizeit und Image"] as const;
export const LOCATION_POINTS: Array<{ name: string; points: [number, number, number, number] }> = [
  { name: "Standort A (Stadt)", points: [5, 5, 2, 3] },
  { name: "Standort B (Land)", points: [3, 3, 5, 5] },
];

export function locationCompare(weightsPct: [number, number, number, number]) {
  const sum = weightsPct.reduce((a, b) => a + b, 0);
  const ranking = LOCATION_POINTS.map((p) => ({ ...p, score: weightedScore(p.points, weightsPct) })).sort(
    (a, b) => b.score - a.score,
  );
  const valid = sum === 100 && weightsPct.every((w) => w >= 10);
  const unique = ranking.length < 2 || ranking[0].score > ranking[1].score;
  return { sum, ranking, valid, winner: unique ? ranking[0].name : "Gleichstand" };
}

/** Exportquote: Anteil der Produktion, der ins Ausland verkauft wird, in Prozent. */
export const exportQuote = (exports: number, production: number): number =>
  production > 0 ? money((exports / production) * 100) : 0;

/** Amortisation einer Innovation: Entwicklungskosten : jährlicher Netto-Mehrerlös (aufrunden). */
export function innovationPayoff(devCost: number, extraRevenue: number, extraCost: number) {
  const netPerYear = money(extraRevenue - extraCost);
  const years = netPerYear > 0 ? Math.ceil(money(devCost / netPerYear)) : Infinity;
  return { netPerYear, years };
}

/** Mindestkapital der Kapitalgesellschaften (GmbHG § 5, AktG § 7). */
export const GMBH_MIN_CAPITAL = 25000;
export const AG_MIN_CAPITAL = 50000;

/** Aktienkauf: Stückzahl mal Kurs plus Ordergebühr; Dividende und Dividendenrendite. */
export function stockTrade(shares: number, price: number, fee: number, dividendPerShare: number) {
  const volume = money(shares * price);
  const total = money(volume + fee);
  const dividends = money(shares * dividendPerShare);
  const yieldPct = price > 0 ? money((dividendPerShare / price) * 100) : 0;
  return { volume, total, dividends, yieldPct };
}

/** Erfundener Zehnjahres-Kursverlauf einer Modellaktie (Lernmodell, keine echten Kurse). */
export const STOCK_COURSE = [42, 38, 45, 51, 47, 55, 60, 52, 63, 70] as const;

/** Langfristiges Beobachten: Kursgewinn plus Dividenden über die Haltedauer, in Prozent. */
export function stockCourse(buyYear: number, sellYear: number, dividendPerYear: number) {
  const years = Math.max(0, sellYear - buyYear);
  const buyPrice = STOCK_COURSE[Math.min(Math.max(buyYear, 1), 10) - 1];
  const sellPrice = STOCK_COURSE[Math.min(Math.max(sellYear, 1), 10) - 1];
  const priceGain = money(sellPrice - buyPrice);
  const priceChangePct = changePct(buyPrice, sellPrice);
  const dividends = money(dividendPerYear * years);
  const totalReturnPct = buyPrice > 0 && years > 0 ? money(((priceGain + dividends) / buyPrice) * 100) : 0;
  return { years, buyPrice, sellPrice, priceGain, priceChangePct, dividends, totalReturnPct };
}

/** Angenommene Modellwerte je Anlage: erwartete Rendite und schlechtes Jahr (keine Prognose). */
export const STOCK_ASSETS = [
  { name: "Einzelaktie", expected: 8, worst: -35 },
  { name: "Aktienfonds", expected: 6, worst: -20 },
  { name: "Tagesgeld", expected: 2, worst: 2 },
] as const;

export function aktienMix(singlePct: number, fundPct: number, dayPct: number) {
  const shares = [singlePct, fundPct, dayPct];
  const sum = singlePct + fundPct + dayPct;
  const expected = money(shares.reduce((s, p, i) => s + (p * STOCK_ASSETS[i].expected) / 100, 0));
  const worst = money(shares.reduce((s, p, i) => s + (p * STOCK_ASSETS[i].worst) / 100, 0));
  return { sum, expected, worst, liquid: dayPct };
}

/**
 * Gerichtskosten nach GKG (Anlage 2, Fundstelle BGBl. 2025 I Nr. 109): 1,0-Gebühr je Streitwert.
 * Klage im ersten Rechtszug: 3,0 (KV 1210). Mahnverfahren: 0,5, mindestens 38 € (KV 1100).
 */
export const GKG_FEES: Array<[number, number]> = [
  [500, 40],
  [1000, 61],
  [1500, 82],
  [2000, 103],
  [3000, 125.5],
  [4000, 148],
  [5000, 170.5],
];
export const courtFee1 = (disputeValue: number): number =>
  GKG_FEES.find(([limit]) => disputeValue <= limit)?.[1] ?? GKG_FEES[GKG_FEES.length - 1][1];
export const klageCost = (disputeValue: number): number => money(3 * courtFee1(disputeValue));
export const mahnCost = (disputeValue: number): number => Math.max(38, money(0.5 * courtFee1(disputeValue)));

/** Kaufvertrag: Menge mal Preis, minus Rabatt, plus Versand. */
export function contractSum(quantity: number, price: number, discountPct: number, shipping: number) {
  const net = money(quantity * price);
  const discount = money((net * discountPct) / 100);
  const total = money(net - discount + shipping);
  return { net, discount, total };
}

/** Produktivität: Stück je Stunde; Stückkosten der Arbeit = Stundenlohn : Stück je Stunde. */
export const productivity = (output: number, hours: number): number =>
  hours > 0 ? money(output / hours) : 0;
export const unitLaborCost = (hourlyWage: number, outputPerHour: number): number =>
  outputPerHour > 0 ? money(hourlyWage / outputPerHour) : 0;
