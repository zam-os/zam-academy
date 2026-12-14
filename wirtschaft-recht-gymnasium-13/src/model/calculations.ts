/** Default interest under § 288 BGB for `days` of a 365-day year. */
export const defaultInterest = (amount: number, basePercent: number, surcharge: number, days: number) =>
  (amount * (basePercent + surcharge) * days) / 36500;

/** § 441 Abs. 3 BGB: the price falls in the ratio of the defective to the defect-free value. */
export const reducedPrice = (price: number, valueWithoutDefect: number, actualValue: number) =>
  (price * actualValue) / valueWithoutDefect;

/** § 40 StGB in its usual form: a day's net income, with the statutory bounds of 1 € and 30 000 €. */
export const dailyRate = (monthlyNetIncome: number) =>
  Math.min(30000, Math.max(1, Math.floor(monthlyNetIncome / 30)));

/** Percentage change between two index values or prices. */
export const rateOfChange = (before: number, after: number) => (100 * (after - before)) / before;

/** A weighted basket: each share in percent of spending times its price change in percent. */
export const basketInflation = (items: Array<[weightPercent: number, changePercent: number]>) =>
  items.reduce((sum, [weight, change]) => sum + (weight * change) / 100, 0);

/** Exact real interest rate from nominal rate and inflation, both in percent. */
export const realRate = (nominalPercent: number, inflationPercent: number) =>
  100 * ((1 + nominalPercent / 100) / (1 + inflationPercent / 100) - 1);

/** Current account balance from its four sub-balances (all in the same unit). */
export const currentAccount = (goods: number, services: number, primary: number, secondary: number) =>
  goods + services + primary + secondary;

/** Price in euro of a good quoted in US dollars, with the rate in dollars per euro. */
export const euroPrice = (dollars: number, dollarsPerEuro: number) => dollars / dollarsPerEuro;

/** Linear market with demand a − b·p and supply c + d·p, opened to a world price plus tariff. */
export function tariffMarket(a: number, b: number, c: number, d: number, world: number, tariff: number) {
  const price = world + tariff;
  const demand = Math.max(0, a - b * price);
  const supply = Math.max(0, c + d * price);
  const autarky = (a - c) / (b + d);
  const closed = price >= autarky;
  const imports = closed ? 0 : demand - supply;
  return {
    price: closed ? autarky : price,
    demand: closed ? a - b * autarky : demand,
    supply: closed ? c + d * autarky : supply,
    imports,
    revenue: imports * tariff,
    autarky,
  };
}
