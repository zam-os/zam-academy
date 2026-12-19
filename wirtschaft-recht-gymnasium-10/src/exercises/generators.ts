import { euro, fmt, money } from "../format";
import type { Exercise, Level, NumericField, PracticeKind } from "../model/types";
import type { Rng } from "./rng";
import { NEW_KINDS, makeNewExercise } from "./grade10";

const pick = <T>(rng: Rng, list: readonly T[]): T => list[rng.int(0, list.length - 1)];
const e = (value: number) => euro(money(value));
const pct = (value: number) => fmt(money(value));
const euros = (label: string, answer: number): NumericField => ({ label, answer, unit: "€" });

const CRITERIA = ["Preis", "Qualität", "Nachhaltigkeit", "Design", "Haltbarkeit", "Service"] as const;
const PRODUCTS = ["Rucksack", "Fahrradhelm", "Schulranzen", "Sportschuh", "Wasserkocher"] as const;

/** Tasks ported from Wirtschaft und Recht 8 (household) and 9 (business), plus the new families of grade 10. */
export function makeExercise(kind: PracticeKind, rng: Rng, level: Level): Exercise {
  if (NEW_KINDS.includes(kind)) return makeNewExercise(kind, rng, level);
  switch (kind) {
    case "nutzwert":
    case "kaufkraft":
    case "ratenkauf":
      return household(kind, rng, level);
    case "preis": {
      const quantity = rng.int(3, 10) * 5;
      const fixedShare = rng.int(2, 6);
      const fixed = fixedShare * quantity;
      const material = rng.int(6, 12);
      const cost = fixedShare + material;
      if (level === 1)
        return {
          prompt: `Rechne bei ${fmt(fixed)} € Fixkosten, ${quantity} Aufträgen und ${material} € Material je Auftrag.`,
          hint: "Verteile die Fixkosten und addiere das Material.",
          fields: [euros("Stückkosten", cost), euros("Gesamtkosten", cost * quantity)],
          solution: `${fmt(fixed)} € : ${quantity} = ${fixedShare} € Fixkosten je Auftrag. Mit Material sind es ${cost} € je Auftrag und insgesamt ${fmt(cost * quantity)} €.`,
        };
      const extra = rng.int(2, 9);
      const price = material + extra;
      return {
        prompt: `Der Reparaturpreis beträgt ${price} €, das Material je Auftrag kostet ${material} €. Pro Woche fallen ${fmt(fixed)} € Fixkosten an. Bestimme das Ergebnis bei ${quantity} Aufträgen und die kleinste kostendeckende Auftragszahl.`,
        hint: "Bestimme, was je Auftrag nach dem Material übrig bleibt. Runde die benötigte Anzahl auf ganze Aufträge auf.",
        fields: [
          euros("Ergebnis", quantity * extra - fixed),
          {
            label: "Kleinste kostendeckende Anzahl",
            answer: Math.ceil(fixed / extra),
            unit: "Aufträge",
          },
        ],
        solution: `Je Auftrag bleiben ${extra} €. Das Ergebnis nach Fixkosten beträgt ${quantity} · ${extra} € − ${fmt(fixed)} € = ${fmt(quantity * extra - fixed)} €. Für Kostendeckung brauchst du aufgerundet ${Math.ceil(fixed / extra)} Aufträge.`,
      };
    }
    case "kapital": {
      const tools = rng.int(10, 20) * 40;
      const stock = rng.int(3, 6) * 20;
      const reserve = rng.int(4, 8) * 20;
      const need = tools + stock + reserve;
      const gap = rng.int(5, 14) * 20;
      const equity = need - gap;
      if (level === 1)
        return {
          prompt: `Werkzeug ${fmt(tools)} €, Vorrat ${stock} €, Reserve ${reserve} €, eigene Mittel ${fmt(equity)} €. Berechne Bedarf und Lücke.`,
          hint: "Bedarfspositionen addieren. Davon die eigenen Mittel abziehen.",
          fields: [euros("Kapitalbedarf", need), euros("Finanzierungslücke", gap)],
          solution: `Die drei Positionen ergeben ${fmt(need)} €. Abzüglich ${fmt(equity)} € fehlen ${gap} €.`,
        };
      const limit = gap - rng.int(1, 4) * 20;
      return {
        prompt: `Die Werkstatt hat ${fmt(equity)} € eigene Mittel und bekommt höchstens ${limit} € Kredit. Für Vorräte und die Reserve sind ${stock + reserve} € fest verplant. Wie viel darf Werkzeug höchstens kosten? Wie viel müsst ihr gegenüber dem ursprünglichen Werkzeugangebot von ${tools} € sparen?`,
        hint: "Stelle zuerst die verfügbaren Mittel der festen Verwendung gegenüber.",
        fields: [
          euros("Höchstpreis Werkzeug", equity + limit - stock - reserve),
          euros("Nötige Ersparnis", gap - limit),
        ],
        solution: `Eigene Mittel und Kredit ergeben ${fmt(equity + limit)} €. Nach Vorräten und Reserve bleiben ${equity + limit - stock - reserve} € für Werkzeug. Die Abweichung vom Angebot beträgt ${gap - limit} €.`,
      };
    }
    case "bilanz": {
      const assets = rng.int(10, 22) * 40;
      const stock = rng.int(2, 7) * 20;
      const bank = rng.int(4, 10) * 40;
      const total = assets + stock + bank;
      const debt = rng.int(6, 12) * 40;
      if (level === 1)
        return {
          prompt: `Werkzeug ${assets} €, Vorräte ${stock} €, Bank ${bank} €, Verbindlichkeiten ${debt} €. Bestimme Bilanzsumme und Eigenkapital.`,
          hint: "Die Aktivposten bestimmen die Summe. Fremdkapital abziehen.",
          fields: [euros("Bilanzsumme", total), euros("Eigenkapital", total - debt)],
          solution: `Die Aktivposten ergeben zusammen ${fmt(total)} €. Eigenkapital = ${fmt(total)} € − ${debt} € = ${fmt(total - debt)} €.`,
        };
      const repayment = rng.int(2, 6) * 20;
      return {
        prompt: `Aktiva: Werkzeug ${assets} €, Vorräte ${stock} €, Bank ${bank} €. Offene Verbindlichkeiten: ${debt} €. Jetzt bezahlt die Werkstatt ${repayment} € davon mit Bankguthaben. Bestimme die neue Bilanzsumme und die verbleibenden Verbindlichkeiten.`,
        hint: "Verfolge die Änderung auf beiden Bilanzseiten.",
        fields: [
          euros("Neue Bilanzsumme", total - repayment),
          euros("Verbleibende Verbindlichkeiten", debt - repayment),
        ],
        solution: `Bank und Verbindlichkeiten sinken je um ${repayment} €. Neue Bilanzsumme: ${fmt(total - repayment)} €. Schulden: ${debt - repayment} €.`,
      };
    }
    default:
      throw new Error(`Unknown practice kind ${kind}`);
  }
}

function household(kind: "nutzwert" | "kaufkraft" | "ratenkauf", rng: Rng, level: Level): Exercise {
  const task: Exercise = { prompt: "", hint: "", fields: [], solution: "" };
  const field = (label: string, answer: number, unit: string) => task.fields.push({ label, answer: money(answer), unit });
  switch (kind) {
    case "nutzwert": {
      const product = pick(rng, PRODUCTS);
      const first = rng.int(0, CRITERIA.length - 3);
      const criteria = CRITERIA.slice(first, first + 3);
      if (level === 1) {
        const weights = criteria.map(() => rng.int(1, 5));
        const a = criteria.map(() => rng.int(1, 5));
        const b = criteria.map(() => rng.int(1, 5));
        const sum = (r: number[]) => r.reduce((s, v, i) => s + v * weights[i], 0);
        task.table = { head: ["Kriterium", "Gewicht", "Angebot A", "Angebot B"], rows: criteria.map((c, i) => [c, weights[i], a[i], b[i]]) };
        task.prompt = `Du vergleichst zwei Angebote für einen ${product}. Die Bewertungen reichen von 1 (schwach) bis 5 (stark). Berechne für jedes Angebot die gewichtete Punktsumme der Entscheidungsmatrix.`;
        task.hint = "Multipliziere jede Bewertung mit dem Gewicht ihres Kriteriums und addiere die Produkte eines Angebots.";
        field("Punktsumme Angebot A", sum(a), "Punkte");
        field("Punktsumme Angebot B", sum(b), "Punkte");
        task.solution = `A: ${criteria.map((_, i) => `${weights[i]} · ${a[i]}`).join(" + ")} = ${sum(a)} Punkte. B: ${criteria.map((_, i) => `${weights[i]} · ${b[i]}`).join(" + ")} = ${sum(b)} Punkte. ${sum(a) === sum(b) ? "Gleichstand: Ein weiteres Kriterium muss entscheiden." : `Angebot ${sum(a) > sum(b) ? "A" : "B"} hat den höheren Nutzwert.`}`;
      } else {
        const weights = pick(rng, [[50, 30, 20], [40, 40, 20], [60, 25, 15], [45, 35, 20], [35, 35, 30]] as const);
        let ratings: number[][] = [];
        let scores: number[] = [];
        for (let tries = 0; tries < 50; tries++) {
          ratings = [0, 1, 2].map(() => criteria.map(() => rng.int(1, 5)));
          scores = ratings.map((r) => r.reduce((s, v, i) => s + (v * weights[i]) / 100, 0));
          const sorted = [...scores].sort((x, y) => y - x);
          if (sorted[0] - sorted[1] > 0.04) break;
        }
        const ranked = [...scores].sort((x, y) => y - x);
        if (ranked[0] - ranked[1] <= 0.04) {
          // Fallback after 50 tries: a fixed set with a clear leader.
          ratings = [[5, 4, 3], [3, 3, 3], [2, 3, 4]];
          scores = ratings.map((r) => r.reduce((s, v, i) => s + (v * weights[i]) / 100, 0));
        }
        const order = scores.map((s, i) => [s, i] as const).sort((x, y) => y[0] - x[0]);
        const names = ["A", "B", "C"];
        task.table = {
          head: ["Kriterium", "Gewicht", "A", "B", "C"],
          rows: criteria.map((c, i) => [c, `${weights[i]} %`, ratings[0][i], ratings[1][i], ratings[2][i]]),
        };
        task.prompt = `Drei Angebote für einen ${product} sind von 1 bis 5 bewertet, die Gewichte sind in Prozent angegeben. Bestimme den Nutzwert des besten Angebots und seinen Vorsprung vor dem zweitbesten.`;
        task.hint = "Nutzwert = Summe aus Gewicht · Bewertung, mit dem Gewicht als Dezimalzahl (50 % = 0,5).";
        field("Nutzwert des besten Angebots", order[0][0], "Punkte");
        field("Vorsprung vor dem zweitbesten", order[0][0] - order[1][0], "Punkte");
        task.solution = `${names.map((n, k) => `${n}: ${criteria.map((_, i) => `${fmt(weights[i] / 100)} · ${ratings[k][i]}`).join(" + ")} = ${pct(scores[k])}`).join(". ")}. Bestes Angebot: ${names[order[0][1]]} mit ${pct(order[0][0])} Punkten, Vorsprung ${pct(order[0][0] - order[1][0])} Punkte.`;
      }
      break;
    }
    case "kaufkraft": {
      if (level === 1) {
        const price = rng.int(8, 30) * 10;
        const rate = pick(rng, [2, 3, 4, 5, 6, 8] as const);
        const next = (price * (100 + rate)) / 100;
        task.prompt = `Ein Warenkorb mit Lebensmitteln kostet heute ${e(price)} €. Die Inflationsrate beträgt ${rate} % im Jahr. Wie viel kostet derselbe Warenkorb in einem Jahr, und um wie viel Euro ist er teurer geworden?`;
        task.hint = `Neuer Preis = alter Preis · (1 + ${rate} : 100).`;
        field("Preis in einem Jahr", next, "€");
        field("Preisanstieg", next - price, "€");
        task.solution = `${e(price)} € · ${fmt(1 + rate / 100)} = ${e(next)} €. Der Warenkorb wird um ${e(next - price)} € teurer. Für dasselbe Geld bekommst du also weniger.`;
      } else {
        const capital = rng.int(5, 30) * 100;
        const zins = pick(rng, [0.5, 1, 1.5, 2, 2.5, 3] as const);
        const infl = pick(rng, [2, 3, 4, 5, 6] as const);
        const balance = (capital * (100 + zins)) / 100;
        const real = balance / (1 + infl / 100);
        task.prompt = `Mia legt ${e(capital)} € für ein Jahr zu ${fmt(zins)} % Zinsen an. Die Inflationsrate liegt im selben Jahr bei ${infl} %. Wie hoch ist ihr Kontostand nach einem Jahr, und was ist er in Preisen von heute wert?`;
        task.hint = `Kontostand = Betrag · (1 + Zinssatz). Kaufkraft in Preisen von heute = Kontostand : (1 + ${infl} : 100). Runde auf Cent.`;
        field("Kontostand nach einem Jahr", balance, "€");
        field("Kaufkraft in Preisen von heute", real, "€");
        task.solution = `Kontostand: ${e(capital)} € · ${fmt(1 + zins / 100)} = ${e(balance)} €. Kaufkraft: ${e(balance)} € : ${fmt(1 + infl / 100)} ≈ ${e(real)} €. ${zins < infl ? "Trotz Zinsen hat Mia real an Kaufkraft verloren." : zins === infl ? "Zins und Inflationsrate sind gleich hoch: Die Kaufkraft bleibt gleich." : "Mia hat real an Kaufkraft gewonnen."}`;
      }
      break;
    }
    case "ratenkauf": {
      const price = rng.int(4, 24) * 50;
      const months = pick(rng, [6, 10, 12, 18, 24] as const);
      const down = pick(rng, [0, 0.1, 0.2] as const) * price;
      const markup = pick(rng, [0.06, 0.08, 0.1, 0.12, 0.15] as const);
      const rate = Math.ceil(((price - down) * (1 + markup)) / months);
      const total = down + months * rate;
      const extra = total - price;
      const item = pick(rng, ["Laptop", "Fernseher", "Tablet", "Smartphone"] as const);
      if (level === 1) {
        task.prompt = `Ein ${item} kostet bar ${e(price)} €. Beim Ratenkauf zahlst du ${down ? `${e(down)} € an und dann ` : ""}${months} Monatsraten zu je ${e(rate)} €. Wie viel zahlst du insgesamt, und wie hoch sind die Mehrkosten gegenüber dem Barkauf?`;
        task.hint = "Gesamtpreis = Anzahlung + Zahl der Raten · Rate. Mehrkosten = Gesamtpreis minus Barpreis.";
        field("Gesamtpreis beim Ratenkauf", total, "€");
        field("Mehrkosten", extra, "€");
        task.solution = `${down ? `${e(down)} + ` : ""}${months} · ${e(rate)} = ${e(total)} €. Mehrkosten: ${e(total)} − ${e(price)} = ${e(extra)} €.`;
      } else {
        task.prompt = `Ein Händler wirbt: „${item} für nur ${e(rate)} € im Monat!“ Im Kleingedruckten steht: ${down ? `Anzahlung ${e(down)} €, ` : ""}${months} Raten. Bar kostet das Gerät ${e(price)} €. Berechne die Mehrkosten in Euro und in Prozent des Barpreises.`;
        task.hint = "Rechne zuerst den Gesamtpreis aus. Mehrkosten in Prozent = Mehrkosten : Barpreis · 100, auf zwei Nachkommastellen gerundet.";
        field("Mehrkosten", extra, "€");
        field("Mehrkosten in Prozent des Barpreises", (extra / price) * 100, "%");
        task.solution = `Gesamtpreis: ${down ? `${e(down)} + ` : ""}${months} · ${e(rate)} = ${e(total)} €. Mehrkosten: ${e(extra)} €. ${e(extra)} : ${e(price)} · 100 ≈ ${pct((extra / price) * 100)} %. Die kleine Monatsrate verdeckt die Gesamtkosten.`;
      }
      break;
    }
  }
  return task;
}
