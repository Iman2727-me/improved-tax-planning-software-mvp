/** Rule-based "ideas to review": each candidate is run through the engine and reported with its estimated saving. Nothing here is advice; every idea needs preparer review. */
import { optimizeLever, projectHousehold, val, type Change, type Household } from '@taxplan/engine';
import { lawFor } from '@taxplan/law';
import { leversFor } from './levers.ts';

export interface Idea { title: string; detail: string; saving: number; years: number; changes: Change[]; check: string }

export function scanIdeas(h: Household): Idea[] {
  const levers = leversFor(h);
  const total = (changes: Change[] | undefined, years: number) => projectHousehold(h, lawFor, changes ? { id: 'i', name: 'i', changes } : undefined, { count: years }).results.reduce((a, r) => a + val(r, 'plan.totalTax').toNumber(), 0);
  const base: Record<number, number> = {};
  const baseFor = (y: number) => (base[y] ??= total(undefined, y));
  const ideas: Idea[] = [];
  const consider = (title: string, detail: string, changes: Change[], check: string, years = 1) => {
    try { const saving = baseFor(years) - total(changes, years); if (saving > 250) ideas.push({ title, detail, saving, years, changes, check }); } catch { /* candidate does not apply to this client */ }
  };
  // Ask for the maximum, read back what the engine allowed, and build the change with those real amounts.
  const capped = (l: (typeof levers)[number], ask: Record<string, any>): Change[] => {
    if (!l.actual) return l.build(ask);
    const r = projectHousehold(h, lawFor, { id: 'cap', name: 'cap', changes: l.build(ask) }).results[0]!;
    return l.build({ ...ask, ...l.actual(r) });
  };
  const defaults = (l: (typeof levers)[number]) => Object.fromEntries(l.fields.map((f) => [f.key, f.default]));
  for (const l of levers) {
    const d = defaults(l);
    if (l.optimize) {
      // Stay close to the current salary: the idea is a nudge inside a defensible range, not the mathematical minimum.
      const cur = l.optimize.current, lo = Math.round(cur * 0.8 / 5000) * 5000, hi = Math.round(cur * 1.2 / 5000) * 5000;
      const o = optimizeLever(h, lawFor, undefined, { path: l.optimize.path, min: lo, max: hi, step: 5000 });
      if (o.best.x !== cur) consider(`${l.title}: $${o.best.x.toLocaleString()}`, `Lowest total tax within 20% of the current salary of $${cur.toLocaleString()}. Use the salary lever to test a wider range.`, l.build({ ...d, [l.fields[0]!.key]: o.best.x }), 'Salary must be reasonable compensation for the services performed. Document the basis for the figure.');
    } else if (l.id.startsWith('ptet-')) {
      // Report only the best election for this entity.
      const before = ideas.length;
      for (const [ks, mo, name] of [[true, false, 'Kansas'], [false, true, 'Missouri'], [true, true, 'Kansas and Missouri']] as const)
        consider(`${l.title.replace('State entity-level tax (PTET): ', 'PTET election in ' + name + ': ')}`, 'The business pays state income tax and deducts it federally; the owner takes a state credit.', l.build({ KS: ks, MO: mo }), `Confirm the election deadline and mechanics and that every owner is eligible.${ks ? ' Kansas: the entity must make estimated payments; the owner’s credit is refundable.' : ''}${mo ? ' Missouri: the owner’s credit is not refundable; any excess carries forward.' : ''}`);
      const mine = ideas.splice(before);
      if (mine.length) ideas.push(mine.reduce((m, x) => (x.saving > m.saving + 1 ? x : m), mine[0]!));
    } else if (l.id.startsWith('ret-') && l.fields.some((f) => f.key === 'plan')) {
      consider(`${l.title}: maximum solo 401(k)`, 'Employee deferral plus the largest employer contribution the law allows.', capped(l, { plan: 'solo401k', deferral: 1000000, employer: 1000000, db: 0 }), 'Plan must be adopted by year-end; contribution requires the cash. QBI falls dollar for dollar.');
    } else if (l.id.startsWith('ret-')) {
      consider(`${l.title}: maximum 401(k) deferral and employer contribution`, 'Employee deferral at the limit and an employer contribution of 25% of salary.', capped(l, { deferral: 1000000, employer: 1000000, db: d.db ?? 0 }), 'Requires a plan document and nondiscrimination testing if there are employees. Employer contributions reduce QBI.');
    } else if (l.id.startsWith('entity-')) {
      const profit = val(projectHousehold(h, lawFor).results[0]!, 'sch1.schC').toNumber();
      if (profit > 40000) consider(`${l.title}: elect S corporation status`, `Salary of $${(Math.round(profit * 0.4 / 5000) * 5000).toLocaleString()} (40% of profit) with the rest as distributions.`, l.build({ wages: Math.round(profit * 0.4 / 5000) * 5000, cost: 3000 }), 'Salary must be reasonable. Adds payroll filings and a separate return; check state-level costs.');
    } else if (l.id === 'giving') {
      consider('Bunch two years of charitable gifts into this year', `Give $${Number(d.thisYear).toLocaleString()} this year (for example to a donor-advised fund) and none next year.`, l.build(d), 'Client must be able to fund two years of gifts now. Compare over both years, as shown.', 2);
    }
  }
  return ideas.sort((a, b) => b.saving - a.saving);
}

/** Tax on the next $1,000 of ordinary income, all taxes in the plan. */
export function marginalRate(h: Household, changes: Change[]): number {
  const run = (extra: Change[]) => val(projectHousehold(h, lawFor, { id: 'm', name: 'm', changes: [...changes, ...extra] }).results[0]!, 'plan.totalTax').toNumber();
  return (run([{ id: 'm1', label: '', op: 'append', path: 'otherIncome', year: h.planYear, value: { id: 'marginal', description: 'marginal', amount: 1000 } }]) - run([])) / 1000;
}
