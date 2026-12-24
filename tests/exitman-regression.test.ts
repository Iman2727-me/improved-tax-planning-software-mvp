/**
 * Locks the figures of the Exitman business sale so an engine change cannot move them unnoticed.
 * These are regression values, not CPA-reviewed results. Also locks the rule that a comparison never leaves out years in which installment payments are still taxed.
 */
import { describe, expect, it } from 'vitest';
import { projectHousehold, val, type Scenario } from '@taxplan/engine';
import { lawFor } from '@taxplan/law';
import { householdById } from '@taxplan/demo';
import { analyzeSale } from '../apps/web/src/sale.tsx';
import { payGuide } from '../apps/web/src/payments.tsx';
import { scanIdeas } from '../apps/web/src/ideas.ts';

const h = householdById('exitman')!;
const sale = h.years[2026]!.sales![0]!;
const installment: Scenario = { id: 'i', name: 'Installment', changes: [{ id: '1', label: 'installment', path: 'sales[stocksale]', op: 'set', value: { ...sale, method: 'installment' }, fromYear: 2026 }] };
const n = (r: any, id: string) => val(r, id).toNumber();

describe('Exitman sale: locked results', () => {
  const lump = projectHousehold(h, lawFor, undefined, { count: 7 });
  const inst = projectHousehold(h, lawFor, installment, { count: 7 });
  it('federal safe harbor based on last year is 110% of $140,735', () => expect(n(lump.results[0], 'est.priorYearSafeHarbor')).toBe(154809));
  it('2/37 limit on itemized deductions in the installment option: $50,883 to $48,133', () => { expect(n(inst.results[0], 'schA.totalBeforeLimit')).toBe(50883); expect(n(inst.results[0], 'schA.total')).toBe(48133); });
  it('2026 AMT of $16,352 comes back as a credit: $7,477 in 2027 and $8,875 in 2028', () => { expect(n(inst.results[0], 'amt.tax')).toBe(16352); expect(n(inst.results[1], 'credits.amtCredit')).toBe(7477); expect(n(inst.results[2], 'credits.amtCredit')).toBe(8875); });
  it('over every year with installment income, the installment sale costs more tax, not less', () => {
    const total = (p: typeof lump) => p.results.reduce((a, r) => a + n(r, 'plan.totalTax'), 0);
    expect(total(inst) - total(lump)).toBe(19807);
  });
  it('the sale analysis covers every payment year and compares after-tax cash', () => {
    const a = analyzeSale(h, [], sale, { down: 1500000, years: 5, ratePct: 6, assetSale: false, ordinary: 0 }, { reinvestPct: 4, discountPct: 4, defaultPct: 0 });
    expect(a.years).toEqual([2026, 2027, 2028, 2029, 2030, 2031]);
    expect(Math.round(a.inst.totalTax - a.lump.totalTax)).toBe(19807);
    expect(a.inst.totalCash).toBeGreaterThan(a.lump.totalCash); // the note pays interest
    expect(Number.isFinite(a.lump.endValue) && Number.isFinite(a.inst.endValue)).toBe(true);
  });
  it('payment guidance counts estimates already scheduled, and includes Kansas', () => {
    const g = payGuide(lump.results[0]!);
    expect(g.paid).toBe(n(lump.results[0], 'f1040.withholding') + n(lump.results[0], 'f1040.estimatedPayments'));
    expect(g.stillSafeHarbor).toBe(Math.max(0, 154809 - g.paid));
    expect(g.states.map((s) => s.st)).toEqual(['KS']);
    expect(g.states[0]!.required).toBeGreaterThan(0);
  });
  it('the sale year carries the warnings a preparer needs', () => {
    const codes = inst.results[0]!.flags.map((f) => f.code);
    for (const c of ['SEC_453A_CHECKED', 'AFR_NOT_CHECKED', 'ELECT_OUT', 'NIIT_ASSUMPTION', 'STOCK_SALE']) expect(codes).toContain(c);
  });
  it('ideas never show a placeholder amount, and each PTET idea names only its own state', () => {
    const ideas = scanIdeas(h);
    for (const i of ideas) for (const c of i.changes) expect(c.label).not.toMatch(/1,000,000/);
    const ks = ideas.find((i) => /PTET election in Kansas:/.test(i.title));
    if (ks) expect(ks.check).not.toMatch(/Missouri/);
  });
});
