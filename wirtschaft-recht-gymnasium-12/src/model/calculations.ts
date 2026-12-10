export const profit = (quantity: number, price: number, variable: number, fixed: number) =>
  quantity * (price - variable) - fixed;

export const breakEven = (price: number, variable: number, fixed: number) =>
  price > variable ? fixed / (price - variable) : null;

export const percentage = (part: number, whole: number) => (100 * part) / whole;

export const capitalValue = (purchase: number, ratePercent: number, payments: number[]) =>
  payments.reduce(
    (total, payment, i) => total + payment / (1 + ratePercent / 100) ** (i + 1),
    -purchase,
  );

export const gdp = (
  consumption: number,
  investment: number,
  government: number,
  exports: number,
  imports: number,
) => consumption + investment + government + exports - imports;

export const financingBalance = (
  workers: number,
  contribution: number,
  recipients: number,
  benefit: number,
) => workers * contribution - recipients * benefit;
