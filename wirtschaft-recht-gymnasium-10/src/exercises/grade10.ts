import { euro, fmt, money } from "../format";
import type { Exercise, Level, PracticeKind } from "../model/types";
import type { Rng } from "./rng";

const pick = <T>(rng: Rng, list: readonly T[]): T => list[rng.int(0, list.length - 1)];
const e = (value: number) => euro(money(value));
const n = (value: number) => fmt(money(value));
/** "a − b" with the real minus sign, also for a negative b. */
const minus = (a: number) => (a < 0 ? `− ${n(-a)}` : `+ ${n(a)}`);
/** The sentence follows the actual change: with −0,8 and +25 % the revenue stays exactly the same. */
const revenueVerdict = (change: number) =>
  change > 0
    ? "Der Umsatz steigt: Der höhere Preis gleicht den Rückgang der Menge mehr als aus."
    : change < 0
      ? "Der Umsatz sinkt: Der Rückgang der Menge wiegt schwerer als der höhere Preis."
      : "Der Umsatz bleibt gleich: Preisanstieg und Mengenrückgang gleichen sich genau aus.";
/** Growth factors such as 1,005 keep their third decimal. */
const factor = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 4 });

export const NEW_KINDS: PracticeKind[] = ["markt", "anteile", "rahmen", "elastizitaet", "erwartungswert", "zinsen"];

const GOODS = ["Konzertkarten", "gebrauchte Fahrräder", "Nachhilfestunden", "Sneaker", "Bio-Äpfel in Kisten"] as const;

export function makeNewExercise(kind: PracticeKind, rng: Rng, level: Level): Exercise {
  const task: Exercise = { prompt: "", hint: "", fields: [], solution: "" };
  const field = (label: string, answer: number, unit: string) => task.fields.push({ label, answer: money(answer), unit });
  switch (kind) {
    case "markt": {
      const good = pick(rng, GOODS);
      const price = rng.int(8, 30);
      const b = rng.int(2, 6);
      // Supply starts above a minimum price (x = c · p − d with d ≥ 10), so nothing is offered for free.
      const c = Math.max(rng.int(2, 6), Math.ceil(40 / price));
      const quantity = rng.int(3, Math.min(12, Math.floor((c * price - 10) / 10))) * 10;
      const a = quantity + b * price;
      const d = c * price - quantity;
      const qd = (p: number) => a - b * p;
      const qs = (p: number) => c * p - d;
      const equations = `Nachfrage: x = ${a} − ${b} · p, Angebot: x = ${c} · p ${minus(-d)} (p in €, x in Stück)`;
      if (level === 1) {
        const prices = [price - 4, price - 2, price, price + 2, price + 4].filter((p) => qs(p) >= 0 && qd(p) >= 0);
        task.table = { head: ["Preis in €", "Nachfrage in Stück", "Angebot in Stück"], rows: prices.map((p) => [p, qd(p), qs(p)]) };
        task.prompt = `Auf einem Markt für ${good} gilt: ${equations}. Lies aus der Tabelle Gleichgewichtspreis und Gleichgewichtsmenge ab und prüfe sie mit den Gleichungen.`;
        task.hint = "Im Gleichgewicht ist die nachgefragte Menge genauso groß wie die angebotene.";
        field("Gleichgewichtspreis", price, "€");
        field("Gleichgewichtsmenge", quantity, "Stück");
        task.solution = `Bei ${price} € werden ${a} − ${b} · ${price} = ${quantity} Stück nachgefragt und ${c} · ${price} ${minus(-d)} = ${quantity} Stück angeboten. Der Markt ist geräumt.`;
      } else {
        const k = rng.int(2, Math.min(5, Math.floor((quantity - 10) / c)));
        const cap = price - k;
        task.prompt = `Auf einem Markt für ${good} gilt: ${equations}. Der Staat legt einen Höchstpreis von ${cap} € fest. Berechne den Nachfrageüberhang und die Menge, die tatsächlich verkauft wird.`;
        task.hint = "Setze den Höchstpreis in beide Gleichungen ein. Verkauft wird nur, was angeboten wird.";
        field("Nachfrageüberhang", qd(cap) - qs(cap), "Stück");
        field("Verkaufte Menge", qs(cap), "Stück");
        task.solution = `Bei ${cap} € werden ${qd(cap)} Stück nachgefragt, aber nur ${qs(cap)} Stück angeboten. Der Nachfrageüberhang beträgt ${qd(cap) - qs(cap)} Stück; verkauft werden ${qs(cap)} Stück. Der Höchstpreis liegt unter dem Gleichgewichtspreis von ${price} € und führt zu Knappheit.`;
      }
      break;
    }
    case "anteile": {
      const firms = [rng.int(300, 420), rng.int(50, 90), rng.int(10, 25), rng.int(3, 8)];
      const staff = [rng.int(6, 10) * 100, rng.int(8, 14) * 100, rng.int(9, 15) * 100, rng.int(16, 30) * 100];
      const sales = [rng.int(4, 9) * 10, rng.int(8, 16) * 10, rng.int(15, 25) * 10, rng.int(45, 90) * 10];
      const total = (list: number[]) => list.reduce((s, v) => s + v, 0);
      task.table = {
        head: ["Größenklasse", "Unternehmen", "Beschäftigte", "Umsatz in Mio. €"],
        rows: ["Kleinst", "Klein", "Mittel", "Groß"].map((name, i) => [name, firms[i], staff[i], sales[i]]),
      };
      if (level === 1) {
        task.prompt = "Die Tabelle zeigt die Unternehmen einer Modellregion. Berechne den Anteil der Kleinstunternehmen an allen Unternehmen und den Anteil der großen Unternehmen an allen Beschäftigten, jeweils in Prozent auf zwei Nachkommastellen.";
        task.hint = "Anteil = Teil : Summe · 100. Addiere zuerst die Spalte.";
        field("Anteil der Kleinstunternehmen an den Unternehmen", (firms[0] / total(firms)) * 100, "%");
        field("Anteil der großen Unternehmen an den Beschäftigten", (staff[3] / total(staff)) * 100, "%");
        task.solution = `${firms[0]} : ${total(firms)} · 100 ≈ ${n((firms[0] / total(firms)) * 100)} %. ${staff[3]} : ${total(staff)} · 100 ≈ ${n((staff[3] / total(staff)) * 100)} %. Wenige große Unternehmen beschäftigen einen großen Teil der Menschen.`;
      } else {
        const share = (sales[3] / total(sales)) * 100;
        const firmShare = (firms[3] / total(firms)) * 100;
        task.prompt = "Ein Verband schreibt: „Große Unternehmen sind in unserer Region bedeutungslos, es gibt ja kaum welche.“ Prüfe die Aussage: Berechne den Umsatzanteil der großen Unternehmen in Prozent und den Unterschied zu ihrem Anteil an der Zahl der Unternehmen in Prozentpunkten.";
        task.hint = "Berechne beide Anteile auf zwei Nachkommastellen und ziehe sie voneinander ab.";
        field("Umsatzanteil der großen Unternehmen", share, "%");
        field("Unterschied in Prozentpunkten", money(share) - money(firmShare), "Prozentpunkte");
        task.solution = `Umsatzanteil: ${sales[3]} : ${total(sales)} · 100 ≈ ${n(share)} %. Anteil an den Unternehmen: ${firms[3]} : ${total(firms)} · 100 ≈ ${n(firmShare)} %. Unterschied: ${n(money(share) - money(firmShare))} Prozentpunkte. Die Aussage stimmt nicht: Wer nur die Zahl der Unternehmen betrachtet, übersieht ihr wirtschaftliches Gewicht.`;
      }
      break;
    }
    case "rahmen": {
      const tax = pick(rng, [15, 20, 25, 30, 35] as const);
      if (level === 1) {
        const profit = rng.int(8, 40) * 5000;
        const taxes = (profit * tax) / 100;
        task.prompt = `Ein Betrieb erzielt ${e(profit)} € Gewinn vor Steuern. Im Modell beträgt der Steuersatz auf den Gewinn ${tax} %. Berechne die Steuern und den Gewinn nach Steuern.`;
        task.hint = `Steuern = Gewinn · ${tax} : 100. Gewinn nach Steuern = Gewinn − Steuern.`;
        field("Steuern", taxes, "€");
        field("Gewinn nach Steuern", profit - taxes, "€");
        task.solution = `${e(profit)} € · ${fmt(tax / 100)} = ${e(taxes)} € Steuern. Es bleiben ${e(profit)} € − ${e(taxes)} € = ${e(profit - taxes)} €.`;
      } else {
        const surplus = rng.int(30, 60) * 10000;
        const payroll = rng.int(10, 25) * 10000;
        const rate = pick(rng, [18, 19, 20, 21, 22] as const);
        const filter = rng.int(2, 6) * 10000;
        const social = (payroll * rate) / 100;
        const before = surplus - social - filter;
        const after = (before * (100 - tax)) / 100;
        task.prompt = `Ein Betrieb hat vor Sozialabgaben, Auflagen und Steuern einen Überschuss von ${e(surplus)} €. Die Lohnsumme beträgt ${e(payroll)} €, der Arbeitgeberanteil zur Sozialversicherung im Modell ${rate} %. Eine neue Umweltauflage kostet ${e(filter)} € im Jahr, der Steuersatz beträgt ${tax} %. Berechne die Sozialabgaben des Arbeitgebers und den Gewinn nach Steuern.`;
        task.hint = "Ziehe Sozialabgaben und Auflagenkosten vom Überschuss ab. Erst auf den Rest werden Steuern berechnet.";
        field("Arbeitgeberanteil Sozialabgaben", social, "€");
        field("Gewinn nach Steuern", after, "€");
        task.solution = `Sozialabgaben: ${e(payroll)} € · ${fmt(rate / 100)} = ${e(social)} €. Gewinn vor Steuern: ${e(surplus)} € − ${e(social)} € − ${e(filter)} € = ${e(before)} €. Nach Steuern: ${e(before)} € · ${fmt(1 - tax / 100)} = ${e(after)} €.`;
      }
      break;
    }
    case "elastizitaet": {
      const elasticity = pick(rng, [-0.2, -0.4, -0.5, -0.8, -1.2, -1.5, -2] as const);
      const change = pick(rng, [5, 10, 20, 25] as const);
      const price = pick(rng, [2, 4, 5, 8, 10, 12, 20] as const);
      const quantity = rng.int(2, 9) * 200;
      const newPrice = (price * (100 + change)) / 100;
      const newQuantity = quantity * (1 + (elasticity * change) / 100);
      const before = price * quantity;
      const after = newPrice * newQuantity;
      const good = pick(rng, ["Kinokarten", "Brote", "Schwimmbadkarten", "Busfahrkarten", "Pizzen"] as const);
      if (level === 1) {
        task.prompt = `Der Preis für ${good} steigt von ${e(price)} € auf ${e(newPrice)} €. Die verkaufte Menge sinkt von ${fmt(quantity)} auf ${fmt(newQuantity)} Stück. Berechne die prozentuale Mengenänderung und die Preiselastizität der Nachfrage.`;
        task.hint = "Prozentuale Änderung = (neu − alt) : alt · 100. Elastizität = Mengenänderung in % : Preisänderung in %.";
        field("Mengenänderung", elasticity * change, "%");
        field("Preiselastizität", elasticity, "");
        task.solution = `Preisänderung: +${change} %. Mengenänderung: (${fmt(newQuantity)} − ${fmt(quantity)}) : ${fmt(quantity)} · 100 = ${n(elasticity * change)} %. Elastizität: ${n(elasticity * change)} : ${change} = ${n(elasticity)}. Die Nachfrage ist ${Math.abs(elasticity) > 1 ? "elastisch" : "unelastisch"}.`;
      } else {
        task.prompt = `Ein Anbieter von ${good} verkauft ${fmt(quantity)} Stück zu ${e(price)} €. Die Preiselastizität der Nachfrage beträgt ${n(elasticity)}. Er erhöht den Preis um ${change} %. Berechne die neue Absatzmenge und die Änderung des Umsatzes in Euro.`;
        task.hint = "Mengenänderung in % = Elastizität · Preisänderung in %. Umsatz = Preis · Menge.";
        field("Neue Absatzmenge", newQuantity, "Stück");
        field("Umsatzänderung", after - before, "€");
        task.solution = `Die Menge ändert sich um ${n(elasticity)} · ${change} % = ${n(elasticity * change)} % auf ${fmt(newQuantity)} Stück. Umsatz vorher: ${e(before)} €, nachher: ${e(newPrice)} € · ${fmt(newQuantity)} = ${e(after)} €. Änderung: ${e(after - before)} €. ${revenueVerdict(money(after) - money(before))}`;
      }
      break;
    }
    case "erwartungswert": {
      if (level === 1) {
        const p = pick(rng, [10, 20, 25, 40, 50] as const);
        // A ticket costs 1 to 5 €, the prize 20 to 100 €: the stake stays below the prize.
        const prize = rng.int(4, 20) * 5;
        const stake = rng.int(1, 5);
        const ev = (p / 100) * prize;
        task.prompt = `Bei einem Losstand gewinnst du mit ${p} % Wahrscheinlichkeit ${e(prize)} €, sonst nichts. Ein Los kostet ${e(stake)} €. Berechne den Erwartungswert des Gewinns und den erwarteten Gewinn oder Verlust nach Abzug des Einsatzes.`;
        task.hint = "Erwartungswert = Wahrscheinlichkeit · Gewinn. Ziehe dann den Einsatz ab; ein Verlust ist negativ.";
        field("Erwartungswert des Gewinns", ev, "€");
        field("Erwartetes Ergebnis nach Einsatz", ev - stake, "€");
        task.solution = `${fmt(p / 100)} · ${e(prize)} € = ${e(ev)} €. Nach Abzug des Einsatzes: ${e(ev)} € − ${e(stake)} € = ${e(ev - stake)} €. ${ev > stake ? "Im Durchschnitt lohnt sich das Los." : ev === stake ? "Im Durchschnitt ist das Spiel fair." : "Im Durchschnitt verlierst du Geld."}`;
      } else {
        const loss = rng.int(2, 10) * 5;
        const gain = loss + rng.int(1, 6) * 5;
        const ev = 0.5 * gain - 0.5 * loss;
        const felt = 0.5 * gain - 0.5 * 2 * loss;
        task.prompt = `Ein Münzwurf: Bei Kopf gewinnst du ${e(gain)} €, bei Zahl verlierst du ${e(loss)} €. Berechne den Erwartungswert. Berechne dann den „gefühlten Wert“ nach der Prospect-Theorie, wenn Verluste doppelt so schwer wiegen wie Gewinne.`;
        task.hint = "Erwartungswert = 0,5 · Gewinn − 0,5 · Verlust. Für den gefühlten Wert verdoppelst du den Verlust.";
        field("Erwartungswert", ev, "€");
        field("Gefühlter Wert", felt, "€");
        task.solution = `Erwartungswert: 0,5 · ${e(gain)} € − 0,5 · ${e(loss)} € = ${e(ev)} €. Gefühlter Wert: 0,5 · ${e(gain)} € − 0,5 · 2 · ${e(loss)} € = ${e(felt)} €. ${felt < 0 ? "Obwohl der Erwartungswert positiv ist, fühlt sich das Spiel wie ein Verlust an; viele lehnen ab." : "Hier ist der mögliche Gewinn groß genug, dass sich das Spiel trotz Verlustaversion lohnend anfühlt."}`;
      }
      break;
    }
    case "zinsen": {
      const capital = rng.int(4, 40) * 50;
      const rate = pick(rng, [0.5, 1, 1.5, 2, 2.5, 3, 3.5] as const);
      if (level === 1) {
        const interest = (capital * rate) / 100;
        task.prompt = `Du legst ${e(capital)} € für ein Jahr auf ein Tagesgeldkonto mit ${fmt(rate)} % Zinsen im Jahr. Wie viel Zinsen bekommst du, und wie hoch ist der Kontostand nach einem Jahr?`;
        task.hint = "Zinsen = Kapital · Zinssatz : 100.";
        field("Zinsen", interest, "€");
        field("Kontostand nach einem Jahr", capital + interest, "€");
        task.solution = `${e(capital)} € · ${fmt(rate)} : 100 = ${e(interest)} €. Kontostand: ${e(capital + interest)} €.`;
      } else {
        const years = rng.int(2, 6);
        const end = capital * (1 + rate / 100) ** years;
        task.prompt = `Du legst ${e(capital)} € als Festgeld für ${years} Jahre zu ${fmt(rate)} % Zinsen im Jahr an. Die Zinsen werden jedes Jahr mitverzinst. Berechne den Kontostand am Ende und die Zinsen insgesamt. Runde erst am Ende auf Cent.`;
        task.hint = `Kontostand = Kapital · (1 + ${fmt(rate)} : 100) hoch ${years}.`;
        field("Kontostand am Ende", end, "€");
        field("Zinsen insgesamt", money(end) - capital, "€");
        task.solution = `${e(capital)} € · ${factor.format(1 + rate / 100)}^${years} ≈ ${e(end)} €. Zinsen: ${e(end)} € − ${e(capital)} € = ${e(money(end) - capital)} €. Durch den Zinseszins wächst das Geld jedes Jahr etwas schneller.`;
      }
      break;
    }
    default:
      throw new Error(`Unknown practice kind ${kind}`);
  }
  return task;
}
