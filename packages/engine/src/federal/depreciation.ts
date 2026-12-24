/**
 * Asset-level depreciation, simplified for planning: sec. 179, bonus, then MACRS with the
 * half-year convention (mid-month for buildings). The mid-quarter convention, listed-property caps
 * and the AMT depreciation adjustment are not computed. Source tables: IRS Pub. 946 Appendix A.
 */
import { D, Decimal, ZERO, min, pos, sum } from '../decimal.ts';
import type { Graph } from '../graph.ts';
import type { Asset } from '../types.ts';
import type { Ctx } from './ctx.ts';

const pisYear = (a: Asset) => Number(a.placedInService.slice(0, 4));
const pisMonth = (a: Asset) => Number(a.placedInService.slice(5, 7));
const isReal = (a: Asset) => a.recoveryClass === '27.5' || a.recoveryClass === '39';
/** Bonus percentage in the year the asset was placed in service (IRC 168(k) as amended by P.L. 119-21). */
function bonusPctFor(g: Graph, a: Asset, year: number): Decimal {
  const after = a.acquiredAfterJan192025 ?? a.placedInService > '2025-01-19';
  if (after) return D(1);
  if (pisYear(a) === year) return g.lawv('bonus.pctAcquiredBefore');
  const sched: Record<number, string> = { 2023: '0.80', 2024: '0.60', 2025: '0.40', 2026: '0.20' };
  return D(sched[pisYear(a)] ?? (pisYear(a) < 2023 ? '1' : '0'));
}

export function defineDepreciation(g: Graph, c: Ctx): void {
  for (const e of c.entities) {
    const assets = (e.assets ?? []).filter((a) => !a.disposed && pisYear(a) <= c.year);
    if (!(e.assets ?? []).length) continue;
    const pre = `entities[${e.id}].assets`;
    for (const a of assets) {
      const k = `asset[${e.id}:${a.id}]`;
      const first = pisYear(a) === c.year;
      const cost = (g: Graph) => g.in(`${pre}[${a.id}].cost`, `${a.description}: cost`);
      const s179 = (g: Graph) => (isReal(a) ? ZERO : min(g.in(`${pre}[${a.id}].sec179`, `${a.description}: sec. 179 elected`), cost(g), a.suv ? g.lawv('sec179.suvLimit') : cost(g)));
      g.def(`${k}.sec179`, { label: `${a.description}: sec. 179 expense`, form: '4562', cite: 'Form 4562 Part I; IRC 179', formula: 'Amount elected in the year placed in service (not more than cost; SUV limit applies to flagged vehicles)' },
        (g) => (first ? s179(g) : ZERO));
      const bonusAmt = (g: Graph) => (a.bonus && !isReal(a) ? cost(g).minus(s179(g)).times(bonusPctFor(g, a, c.year)) : ZERO);
      g.def(`${k}.bonus`, { label: `${a.description}: bonus depreciation`, form: '4562', cite: 'Form 4562 line 14; IRC 168(k)', formula: '(Cost − sec. 179) × the bonus percentage, in the year placed in service: 100% for property acquired after January 19, 2025' },
        (g) => (first ? bonusAmt(g) : ZERO));
      g.def(`${k}.macrs`, { label: `${a.description}: regular MACRS depreciation`, form: '4562', cite: 'Form 4562 Part III; Pub. 946 Table A-1 (half-year), A-6 and A-7a (buildings)', formula: '(Cost − sec. 179 − bonus) × the table percentage for the recovery class and year' },
        (g) => {
          const idx = c.year - pisYear(a);
          const basis = pos(cost(g).minus(s179(g)).minus(bonusAmt(g)));
          let row: string[] | undefined;
          if (a.recoveryClass === '27.5') row = g.lawTable<Record<string, string[]>>('macrs.residential27_5')[String(pisMonth(a))];
          else if (a.recoveryClass === '39') row = g.lawTable<Record<string, string[]>>('macrs.nonresidential39')[String(pisMonth(a))];
          else row = g.lawTable<Record<string, string[]>>('macrs.halfYear')[a.recoveryClass];
          return basis.times(D(row?.[idx] ?? 0));
        });
    }
    g.def(`dep[${e.id}].sec179`, { label: `${e.name}: sec. 179 elected on assets`, form: '4562', cite: 'Form 4562 line 12', formula: 'Sum over assets placed in service this year, not more than the annual dollar limit' },
      (g) => min(sum(assets.map((a) => g.v(`asset[${e.id}:${a.id}].sec179`))), g.lawv('sec179.limit')));
    g.def(`dep[${e.id}].federal`, { label: `${e.name}: depreciation from the asset register`, form: '4562', cite: 'Form 4562 line 22', formula: 'Bonus depreciation + regular MACRS, all assets' },
      (g) => sum(assets.map((a) => g.v(`asset[${e.id}:${a.id}].bonus`).plus(g.v(`asset[${e.id}:${a.id}].macrs`)))));
    g.def(`dep[${e.id}].ubia`, { label: `${e.name}: UBIA from the asset register`, form: '8995-A', cite: 'Treas. Reg. 1.199A-2(c)', formula: 'Cost of assets still within the later of 10 years or their recovery period' },
      (g) => sum(assets.filter((a) => c.year - pisYear(a) < Math.max(10, Math.ceil(Number(a.recoveryClass)))).map((a) => g.in(`${pre}[${a.id}].cost`, `${a.description}: cost`))));
  }
}
