/**
 * Money math helpers. All engine arithmetic goes through decimal.js.
 * Never use JavaScript number arithmetic for money in this package.
 */
import { Decimal } from 'decimal.js';

Decimal.set({ precision: 40, rounding: Decimal.ROUND_HALF_UP });

export { Decimal };
export type Num = number | string;

export const ZERO = new Decimal(0);
export const ONE = new Decimal(1);

export function D(x: Decimal.Value | null | undefined): Decimal {
  if (x === null || x === undefined || x === '') return ZERO;
  return new Decimal(x);
}
export const max = (...xs: Decimal.Value[]): Decimal => Decimal.max(...xs);
export const min = (...xs: Decimal.Value[]): Decimal => Decimal.min(...xs);
/** max(x, 0): the IRS "if zero or less, enter -0-". */
export const pos = (x: Decimal.Value): Decimal => Decimal.max(x, 0);
export const sum = (xs: Decimal.Value[]): Decimal => xs.reduce<Decimal>((a, b) => a.plus(b), ZERO);
/** Round to whole dollars, 50 cents and over rounds up (Form 1040 instructions, "Rounding Off to Whole Dollars"). */
export const roundDollar = (x: Decimal): Decimal => x.toDecimalPlaces(0, Decimal.ROUND_HALF_UP);
export const roundCent = (x: Decimal): Decimal => x.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);

export type Rounding = 'dollar' | 'cent' | 'none';
export function applyRounding(x: Decimal, r: Rounding): Decimal {
  return r === 'dollar' ? roundDollar(x) : r === 'cent' ? roundCent(x) : x;
}

/** Tax from a bracket schedule: rows of [upper limit or null for the top bracket, rate]. */
export function taxFromBrackets(income: Decimal, brackets: Array<[number | string | null, string]>): Decimal {
  let tax = ZERO;
  let lower = ZERO;
  for (const [upper, rate] of brackets) {
    if (income.lte(lower)) break;
    const top = upper === null ? income : min(income, upper);
    tax = tax.plus(top.minus(lower).times(rate));
    if (upper === null) break;
    lower = D(upper);
  }
  return tax;
}
