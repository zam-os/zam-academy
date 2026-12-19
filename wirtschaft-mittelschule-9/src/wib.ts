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

/** Allgemeiner gesetzlicher Mindestlohn seit 1. Januar 2026 (BMAS, abgerufen am 3. Dezember 2026). */
export const MINIMUM_WAGE = 13.9;

/**
 * Geringfügigkeitsgrenze nach § 8 Abs. 1a SGB IV: Mindestlohn · 130 : 3, auf volle Euro
 * aufgerundet (zehn Wochenstunden zum Mindestlohn). Bei 13,90 € sind das 603 €.
 */
export const minijobLimit = (wage: number): number => Math.ceil(money((wage * 130) / 3));
export const MINIJOB_LIMIT = minijobLimit(MINIMUM_WAGE);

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

/** Projekt Wohnen: Wandfläche eines Zimmers streichen (Fläche, Farbmenge, ganze Eimer, Kosten). */
export function paintJob(
  lengthM: number,
  widthM: number,
  heightM: number,
  openingsM2: number,
  coats: number,
  coverageM2PerLitre: number,
  bucketLitres: number,
  bucketPrice: number,
) {
  const wallArea = money(2 * (lengthM + widthM) * heightM - openingsM2);
  const litres = money((wallArea * coats) / coverageM2PerLitre);
  const buckets = Math.ceil(money(litres / bucketLitres));
  const cost = money(buckets * bucketPrice);
  return { wallArea, litres, buckets, cost };
}

/** Drei Testprodukte mit Punkten (1–5, 5 am besten) in Klang, Akku, Verarbeitung, Preis. */
export const TEST_PRODUCTS: Array<{ name: string; points: [number, number, number, number] }> = [
  { name: "Kopfhörer A", points: [5, 3, 4, 2] },
  { name: "Kopfhörer B", points: [3, 5, 3, 4] },
  { name: "Kopfhörer C", points: [4, 4, 5, 3] },
];
export const TEST_CRITERIA = ["Klang", "Akku", "Verarbeitung", "Preis"] as const;

export function productTest(weightsPct: [number, number, number, number]) {
  const sum = weightsPct.reduce((a, b) => a + b, 0);
  const ranking = TEST_PRODUCTS.map((p) => ({ ...p, score: weightedScore(p.points, weightsPct) })).sort(
    (a, b) => b.score - a.score,
  );
  const valid = sum === 100 && weightsPct.every((w) => w >= 10);
  const unique = ranking.length < 2 || ranking[0].score > ranking[1].score;
  return { sum, ranking, valid, winner: unique ? ranking[0].name : "Gleichstand" };
}

/** Anteile der drei Wirtschaftssektoren an allen Erwerbstätigen in Prozent. */
export function sectorShares(primary: number, secondary: number, tertiary: number) {
  const total = primary + secondary + tertiary;
  const pct = (x: number) => (total > 0 ? money((x / total) * 100) : 0);
  return { total, primary: pct(primary), secondary: pct(secondary), tertiary: pct(tertiary) };
}

/**
 * Lernmodell eines Betriebs mit 50 Stellen für einfache Tätigkeiten und 50 Fachkraftstellen:
 * Automatisierung ersetzt einfache Tätigkeiten, schafft aber neue Fachkraftstellen; wer
 * weitergebildet ist, kann sie besetzen.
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

/** Pendelzeit pro Woche in Stunden (hin und zurück). */
export const commuteHours = (minutesOneWay: number, days: number): number =>
  money((minutesOneWay * 2 * days) / 60);

/** Arbeitslosenquote vereinfacht: Arbeitslose : (Erwerbstätige + Arbeitslose) · 100. */
export const unemploymentRate = (unemployed: number, employed: number): number =>
  unemployed + employed > 0 ? money((unemployed / (unemployed + employed)) * 100) : 0;

export interface CareerTarget {
  name: string;
  body: string;
  /** Anforderungen: Technik/Handwerk, Kommunikation, Sorgfalt, Rechnen/Logik (je 1–6). */
  weights: [number, number, number, number];
}

export const CAREER_TARGETS: CareerTarget[] = [
  { name: "Elektroniker/in für Energie- und Gebäudetechnik", body: "HWK", weights: [6, 3, 5, 5] },
  { name: "Medizinische/r Fachangestellte/r", body: "Ärztekammer", weights: [2, 6, 6, 3] },
  { name: "Fachkraft für Lagerlogistik", body: "IHK", weights: [4, 3, 5, 3] },
];

/** Passung in Prozent: 100 % minus Abstand (Summe der Punktabweichungen, höchstens 20) in Prozent. */
export function careerProfileMatch(tech: number, social: number, care: number, logic: number) {
  const profile = [tech, social, care, logic];
  return CAREER_TARGETS.map((target) => {
    const distance = target.weights.reduce(
      (sum, req, idx) => sum + Math.abs(req - profile[idx]),
      0,
    );
    const fitPct = money(Math.max(0, 100 - (distance / 20) * 100));
    return { ...target, distance, fitPct };
  }).sort((a, b) => b.fitPct - a.fitPct);
}

/** Angebots-Nachfrage-Relation: Ausbildungsangebote je 100 Nachfragende. */
export const supplyDemandRatio = (offers: number, demand: number): number =>
  demand > 0 ? money((offers / demand) * 100) : 0;

/** Soll-Ist-Vergleich der Verwaltung (Kontrolle): Abweichung in Euro und Prozent. */
export function budgetDeviation(plan: number, actual: number) {
  const deviation = money(actual - plan);
  const pct = plan !== 0 ? money((deviation / plan) * 100) : 0;
  return { deviation, pct };
}

/** Personalkosten eines Monats: Bruttolohn plus Arbeitgeberanteil (angenommener Prozentsatz). */
export const employerCost = (gross: number, employerPct: number): number =>
  money(gross * (1 + employerPct / 100));

/** Personalbedarf: benötigte Arbeitsstunden : verfügbare Stunden je Person, aufgerundet. */
export function personnelPlan(
  orderHours: number,
  hoursPerPerson: number,
  absencePct: number,
  staff: number,
  hires: number,
  gross: number,
  employerPct: number,
) {
  const productive = money(hoursPerPerson * (1 - absencePct / 100));
  const need = productive > 0 ? Math.ceil(money(orderHours / productive)) : Infinity;
  const have = staff + hires;
  const gap = Number.isFinite(need) ? need - have : Infinity;
  const costPerPerson = employerCost(gross, employerPct);
  const cost = money(have * costPerPerson);
  return { productive, need, have, gap, costPerPerson, cost, covered: gap <= 0 };
}

/** Zinsgeschäft einer Bank für ein Jahr: Zinsen der Kreditnehmer minus Zinsen an die Sparer. */
export function interestMargin(deposits: number, depositRate: number, loans: number, loanRate: number) {
  const paid = money((deposits * depositRate) / 100);
  const received = money((loans * loanRate) / 100);
  return { paid, received, margin: money(received - paid) };
}

/** Ein Monat auf dem Girokonto eines Auszubildenden (Lernmodell). */
export function giroMonth(
  start: number,
  income: number,
  rent: number,
  saving: number,
  debits: number,
  card: number,
  dispoRatePct = 12,
) {
  const outgoing = money(rent + saving + debits + card);
  const end = money(start + income - outgoing);
  const dispoInterest = end < 0 ? money((-end * dispoRatePct) / 100 / 12) : 0;
  return { outgoing, end, dispoInterest, overdrawn: end < 0 };
}

/** Jahreszinsen: Z = K · p : 100 (für Monate anteilig · Monate : 12). */
export const simpleInterest = (capital: number, ratePct: number, months = 12): number =>
  money((capital * ratePct * months) / 100 / 12);

/** Zinseszins mit jährlicher Gutschrift; jede Gutschrift wird auf Cent gerundet. */
export function compoundInterest(capital: number, ratePct: number, years: number) {
  const balances: number[] = [];
  let k = capital;
  for (let y = 0; y < years; y++) {
    k = money(k + (k * ratePct) / 100);
    balances.push(k);
  }
  return { balances, final: k, interest: money(k - capital) };
}

/** Angenommene Modellwerte je Anlage: erwartete Rendite, schlechtes Jahr, sofort verfügbar. */
export const INVESTMENTS = [
  { name: "Tagesgeld", expected: 1.5, worst: 1.5, liquid: true },
  { name: "Festgeld (2 Jahre)", expected: 2.5, worst: 2.5, liquid: false },
  { name: "Aktienfonds", expected: 6, worst: -25, liquid: false },
] as const;

export function investmentMix(dayPct: number, fixedPct: number, stockPct: number) {
  const shares = [dayPct, fixedPct, stockPct];
  const sum = dayPct + fixedPct + stockPct;
  const expected = money(shares.reduce((s, p, i) => s + (p * INVESTMENTS[i].expected) / 100, 0));
  const worst = money(shares.reduce((s, p, i) => s + (p * INVESTMENTS[i].worst) / 100, 0));
  return { sum, expected, worst, liquid: dayPct };
}

/**
 * Ratenkredit mit gleichbleibender Monatsrate (Annuität) zum effektiven Jahreszins.
 * Der Effektivzins nach § 16 PAngV ist ein Jahreszins mit monatlicher Verzinsung:
 * Monatszins i = (1 + p/100)^(1/12) − 1, nicht p/12 (das wäre der nominale Sollzins).
 */
export function loanPlan(amount: number, months: number, ratePct: number) {
  if (months <= 0) return { payment: amount, total: amount, interest: 0 };
  const q = (1 + ratePct / 100) ** (1 / 12);
  const payment =
    ratePct === 0 ? money(amount / months) : money((amount * q ** months * (q - 1)) / (q ** months - 1));
  const total = money(payment * months);
  return { payment, total, interest: money(total - amount) };
}

/** Kaufmännische Zinsformel für den Dispo: Z = K · p · t : (100 · 360). */
export const dayInterest = (capital: number, ratePct: number, days: number): number =>
  money((capital * ratePct * days) / (100 * 360));

/** Arbeitslosengeld: 60 % (mit Kind 67 %) des Leistungsentgelts (§ 149 SGB III). */
export const unemploymentBenefit = (benefitBase: number, child: boolean): number =>
  money((benefitBase * (child ? 67 : 60)) / 100);

/**
 * Umlageverfahren im Lernmodell: Die Beiträge der Beschäftigten zahlen die Renten, soweit
 * der Bundeszuschuss sie nicht deckt. Beitragssatz = gedeckter Rentenbetrag : Lohnsumme.
 */
export function pensionBalance(
  contributorsMio: number,
  pensionersMio: number,
  avgPension: number,
  avgWage: number,
  federalPct: number,
) {
  const pensions = money(pensionersMio * avgPension);
  const fromContributions = money(pensions * (1 - federalPct / 100));
  const wageSum = money(contributorsMio * avgWage);
  const rate = wageSum > 0 ? money((fromContributions / wageSum) * 100) : Infinity;
  const ratio = pensionersMio > 0 ? money(contributorsMio / pensionersMio) : Infinity;
  return { pensions, fromContributions, wageSum, rate, ratio };
}

/** Veränderung in Prozent: (neu − alt) : alt · 100. */
export const changePct = (oldValue: number, newValue: number): number =>
  oldValue !== 0 ? money(((newValue - oldValue) / oldValue) * 100) : 0;

/** Kaufkraft: Ersparnis mit Zinseszins, umgerechnet in Preise von heute. */
export function purchasingPower(amount: number, interestPct: number, inflationPct: number, years: number) {
  const nominal = money(amount * (1 + interestPct / 100) ** years);
  const real = money(amount * ((1 + interestPct / 100) / (1 + inflationPct / 100)) ** years);
  return { nominal, real, loss: money(amount - real) };
}

/**
 * Wochenplan eines Auszubildenden in einer Bäckerei nach dem JArbSchG (Lernmodell):
 * § 8 (8 Std. täglich, 40 Std. wöchentlich), § 9 (Berufsschultag mit mehr als fünf
 * Unterrichtsstunden einmal pro Woche mit der durchschnittlichen täglichen Arbeitszeit
 * angerechnet, hier 8 Std.), § 11 (Pausen), § 12 (Schichtzeit 10 Std.), § 14 (Bäckerei ab 16
 * Jahren ab 5 Uhr, ab 17 Jahren ab 4 Uhr, sonst ab 6 Uhr), § 15 (fünf Tage).
 */
export function apprenticeWeek(
  age: number,
  startHour: number,
  dailyHours: number,
  companyDays: number,
  longSchoolDay: boolean,
) {
  const pause = dailyHours > 6 ? 60 : dailyHours > 4.5 ? 30 : 0;
  const endHour = money(startHour + dailyHours + pause / 60);
  const shift = money(endHour - startHour);
  const schoolCredit = longSchoolDay ? 8 : 0;
  const weekly = money(companyDays * dailyHours + schoolCredit);
  const days = companyDays + (longSchoolDay ? 1 : 0);
  const earliest = age >= 17 ? 4 : age >= 16 ? 5 : 6;
  const checks = {
    start: startHour >= earliest,
    end: endHour <= 20,
    daily: dailyHours <= 8,
    weekly: weekly <= 40,
    shift: shift <= 10,
    days: days <= 5,
  };
  const violations: string[] = [];
  if (!checks.start) violations.push(`Beginn frühestens ${earliest} Uhr (§ 14 JArbSchG)`);
  if (!checks.end) violations.push("Ende spätestens 20 Uhr (§ 14 Abs. 1 JArbSchG)");
  if (!checks.daily) violations.push("Höchstens 8 Std. täglich; 8,5 Std. nur als Ausgleich für kürzere Tage derselben Woche (§ 8 JArbSchG)");
  if (!checks.weekly) violations.push("Höchstens 40 Std. wöchentlich (§ 8 Abs. 1 mit § 9 Abs. 2 JArbSchG)");
  if (!checks.shift) violations.push("Schichtzeit höchstens 10 Std. (§ 12 JArbSchG)");
  if (!checks.days) violations.push("Höchstens fünf Tage pro Woche (§ 15 JArbSchG)");
  return { pause, endHour, shift, weekly, days, earliest, checks, violations, allowed: violations.length === 0 };
}

/** Urlaub nach § 19 Abs. 2 JArbSchG (Alter zu Beginn des Kalenderjahres), sonst § 3 BUrlG. */
export const vacationDays = (ageAtStartOfYear: number): number =>
  ageAtStartOfYear < 16 ? 30 : ageAtStartOfYear < 17 ? 27 : ageAtStartOfYear < 18 ? 25 : 24;

/** Jahreskosten eines Girokontos: Grundpreis, Buchungen und Kartenentgelt. */
export const accountYearCost = (
  monthly: number,
  perBooking: number,
  bookingsPerMonth: number,
  cardPerYear: number,
): number => money(12 * monthly + 12 * bookingsPerMonth * perBooking + cardPerYear);

/** Streichen mit Rolle oder Farbsprühgerät: Zeit und Kosten (Lernmodell). */
export function toolCompare(
  areaM2: number,
  rollerRate: number,
  sprayRate: number,
  setupHours: number,
  rentPerDay: number,
  paintPerM2: number,
  oversprayPct: number,
) {
  const rollerHours = money(areaM2 / rollerRate);
  const sprayHours = money(areaM2 / sprayRate + setupHours);
  const rollerCost = money(areaM2 * paintPerM2);
  const sprayCost = money(areaM2 * paintPerM2 * (1 + oversprayPct / 100) + rentPerDay);
  const hoursSaved = money(rollerHours - sprayHours);
  const extraCost = money(sprayCost - rollerCost);
  const costPerHourSaved = hoursSaved > 0 ? money(extraCost / hoursSaved) : Infinity;
  return { rollerHours, sprayHours, rollerCost, sprayCost, hoursSaved, extraCost, costPerHourSaved };
}

/** Feste Stichprobe von 20 Abweichungen (in Vielfachen der Streuung) für die Qualitätskontrolle. */
export const SAMPLE_PATTERN = [
  -1.6, -1.2, -0.9, -0.7, -0.5, -0.4, -0.2, -0.1, 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.1, 1.3, 1.7,
] as const;

/** Abfüllung von Müslipackungen: Sollwert 500 g, Toleranz ± tolerance g, Stichprobe von 20 Packungen. */
export function qualitySample(setpoint: number, spread: number, target = 500, tolerance = 5) {
  const values = SAMPLE_PATTERN.map((z) => money(setpoint + spread * z));
  const defects = values.filter((v) => Math.abs(money(v - target)) > tolerance).length;
  const mean = money(values.reduce((s, v) => s + v, 0) / values.length);
  const defectPct = money((defects / values.length) * 100);
  return { values, defects, mean, defectPct };
}
