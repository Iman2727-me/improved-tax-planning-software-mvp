/**
 * Multi-year projection. The same computeYear is called for every year; each
 * year's closing carryforwards and basis become the next year's opening balances.
 */
import { D, Decimal } from '../decimal.ts';
import { computeYear, val, type YearResult } from '../compute.ts';
import type { LawYear } from '../law.ts';
import type { Entity, Pnl, YearFacts } from '../types.ts';
import type { Household } from './household.ts';
import { applyScenario, type Scenario } from './scenario.ts';

export type LawProvider = (year: number, opts: { inflation?: string }) => LawYear;

const grow = (x: unknown, f: Decimal): any => (x === undefined || x === null || x === '' ? x : Number(D(x as any).times(f).toDecimalPlaces(0)));
const PNL_GROW: Array<keyof Pnl> = ['grossReceipts', 'returns', 'cogs', 'otherIncome', 'wages', 'payrollTaxes', 'employeeBenefits', 'rent', 'interest', 'taxes', 'insurance', 'repairs', 'otherExpenses', 'interestIncome', 'ordinaryDividends', 'qualifiedDividends'];

/** Next year's facts when the household file has none: this year's facts grown by the stated assumptions. One-time items are dropped. */
export function rollForward(prev: YearFacts, prevResult: YearResult, h: Household): YearFacts {
  const g = D(1).plus(h.projection?.incomeGrowth ?? '0.03');
  const inv = D(1).plus(h.projection?.investmentReturn ?? '0.05');
  const cola = D(1).plus(h.projection?.socialSecurityCola ?? '0.025');
  const f: YearFacts = structuredClone(prev);
  f.year = prev.year + 1;
  for (const w of f.w2s ?? []) { w.wages = grow(w.wages, g); w.fedWithholding = grow(w.fedWithholding, g); w.stateWithholding = grow(w.stateWithholding, g); w.ssWages = grow(w.ssWages, g); w.medicareWages = grow(w.medicareWages, g); w.stateWages = grow(w.stateWages, g); }
  for (const i of f.interest ?? []) i.amount = grow(i.amount, g);
  for (const d of f.dividends ?? []) { d.ordinary = grow(d.ordinary, g); d.qualified = grow(d.qualified, g); d.capGainDist = grow(d.capGainDist, g); }
  for (const s of f.socialSecurity ?? []) { s.benefits = grow(s.benefits, cola); s.fedWithholding = grow(s.fedWithholding, cola); }
  // A business sold in full last year is gone this year.
  f.entities = (f.entities ?? []).filter((e) => !e.disposedThisYear);
  for (const e of (f.entities ?? []) as Entity[]) {
    for (const k of PNL_GROW) if (e.pnl[k] !== undefined) (e.pnl as any)[k] = grow(e.pnl[k], g);
    e.pnl.sec179 = 0; e.pnl.capGainLong = 0; e.pnl.capGainShort = 0; e.pnl.sec1231 = 0;
    e.disposedThisYear = false;
    if (e.kind === 'scorp') for (const o of e.officers) { o.wages = grow(o.wages, g); o.fedWithholding = grow(o.fedWithholding, g); o.stateWithholding = grow(o.stateWithholding, g); }
    if (e.kind === 'scorp' || e.kind === 'partnership') for (const o of e.owners) { o.distributions = grow(o.distributions, g); o.contributions = 0; o.liabilityChange = 0; o.guaranteedPayment = grow(o.guaranteedPayment, g); }
    if (e.kind === 'externalK1') { e.k1.ordinary = grow(e.k1.ordinary, g); e.k1.qbi = grow(e.k1.qbi, g); e.k1.w2Wages = grow(e.k1.w2Wages, g); e.k1.capGainLong = 0; e.k1.capGainShort = 0; e.k1.sec1231 = 0; e.k1.sec179 = 0; }
    for (const a of e.assets ?? []) { a.sec179 = a.sec179; }
  }
  // Retirement accounts: last year's balance less what came out, grown by the assumed return.
  const r = f.retirement;
  if (r) {
    for (const a of r.accounts ?? []) {
      const p = a.personId;
      if (a.kind === 'traditionalIra') {
        const mine = (r.accounts ?? []).filter((x) => x.personId === p && x.kind === 'traditionalIra');
        const total = mine.reduce((s, x) => s.plus(D(x.balanceStart)), D(0));
        const out = val(prevResult, `ira[${p}].distributions`).plus(val(prevResult, `ira[${p}].conversions`));
        const share = total.gt(0) ? D(a.balanceStart).div(total) : D(0);
        const recovered = val(prevResult, `ira[${p}].basisRecovered`).times(share);
        a.balanceStart = Number(Decimal.max(0, D(a.balanceStart).minus(out.times(share))).times(inv).toDecimalPlaces(0));
        if (a.basis !== undefined) a.basis = Number(Decimal.max(0, D(a.basis).minus(recovered)).toDecimalPlaces(0));
        delete a.balanceEnd;
      } else if (a.kind === 'rothIra') {
        const mineRoth = (r.accounts ?? []).filter((x) => x.personId === p && x.kind === 'rothIra');
        const add = mineRoth[0] === a ? val(prevResult, `ira[${p}].conversions`) : D(0);
        a.balanceStart = Number(D(a.balanceStart).plus(add).times(inv).toDecimalPlaces(0));
      } else a.balanceStart = grow(a.balanceStart, inv);
    }
    r.conversions = [];
    // Recurring withdrawals and pensions continue; pensions grow with the cost-of-living assumption.
    for (const d of r.distributions ?? []) if (d.kind === 'pension') { d.gross = grow(d.gross, cola); d.taxable = grow(d.taxable, cola); }
    r.autoRmd = true;
  }
  f.capitalTxns = [];
  f.otherIncome = (f.otherIncome ?? []).filter((o) => !/one-time/i.test(o.description));
  f.payments = { fedEstimates: [0, 0, 0, 0], stateEstimates: Object.fromEntries(Object.keys(prev.payments?.stateEstimates ?? {}).map((s) => [s, [0, 0, 0, 0]])) };
  f.overrides = [];
  delete f.filed;
  return f;
}

export interface Projection {
  household: Household;
  scenario: Scenario | undefined;
  years: number[];
  facts: YearFacts[];
  results: YearResult[];
}

/**
 * Compute `count` years starting at `startYear` (default: the plan year, with the base year computed
 * first so its carryforwards flow in). Results are returned for startYear onward.
 */
export function projectHousehold(h: Household, law: LawProvider, scenario?: Scenario, opts: { startYear?: number; count?: number } = {}): Projection {
  const startYear = opts.startYear ?? h.planYear;
  const count = opts.count ?? 1;
  const endYear = startYear + count - 1;
  const lawOpts = { inflation: h.projection?.inflation };
  const out: Projection = { household: h, scenario, years: [], facts: [], results: [] };
  let prevFacts: YearFacts | undefined;
  let prevResult: YearResult | undefined;
  for (let y = h.baseYear; y <= endYear; y++) {
    let base: YearFacts;
    if (h.years[y]) base = structuredClone(h.years[y]!);
    else if (prevFacts && prevResult) base = rollForward(prevFacts, prevResult, h);
    else throw new Error(`No facts for ${y}`);
    if (prevResult && y > h.baseYear) {
      // Chain: opening carryforwards and basis are last year's closing; safe harbor uses last year's tax.
      base.attributes = structuredClone(prevResult.closing);
      const stateTax: Record<string, string> = {};
      for (const st of ['KS', 'MO']) if (prevResult.nodes[`st[${st}].tax`]) stateTax[st] = Decimal.max(0, val(prevResult, `st[${st}].tax`)).toString();
      base.priorYear = { ...(base.priorYear ?? {}), agi: val(prevResult, 'f1040.agi').toString(), totalTax: val(prevResult, 'f1040.totalTax').toString(), stateTax };
    }
    const facts = y >= h.planYear ? applyScenario(base, scenario, h.planYear) : base;
    const result = computeYear(facts, law(y, lawOpts));
    if (y >= startYear) { out.years.push(y); out.facts.push(facts); out.results.push(result); }
    prevFacts = facts; prevResult = result;
  }
  return out;
}
