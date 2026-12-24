/** Every lever, with its default answers, on every sample client, projected ten years: must compute with no errors. */
import { describe, expect, it } from 'vitest';
import { projectHousehold, val, type Scenario } from '@taxplan/engine';
import { lawFor } from '@taxplan/law';
import { DEEP_HOUSEHOLDS } from '@taxplan/demo';
import { leversFor } from '../apps/web/src/levers.ts';

describe('levers on every sample client', () => {
  for (const h of DEEP_HOUSEHOLDS) {
    it(`${h.name}: current path, 10 years`, () => {
      const p = projectHousehold(h, lawFor, undefined, { count: 10 });
      for (const r of p.results) expect(r.flags.filter((f) => f.level === 'error').map((f) => `${r.year} ${f.message}`)).toEqual([]);
    });
    for (const l of leversFor(h)) {
      it(`${h.name}: ${l.title}`, () => {
        const sc: Scenario = { id: 's', name: 's', changes: l.build(Object.fromEntries(l.fields.map((f) => [f.key, f.default]))) };
        const p = projectHousehold(h, lawFor, sc, { count: 10 });
        for (const r of p.results) {
          expect(r.flags.filter((f) => f.level === 'error').map((f) => `${r.year} ${f.message}`)).toEqual([]);
          expect(Number.isFinite(val(r, 'plan.totalTax').toNumber())).toBe(true);
          // QBI invariant: never negative, never above the cap (or the statutory minimum).
          const d = val(r, 'qbi.deduction'), cap = val(r, 'qbi.incomeLimit'), min = val(r, 'qbi.minimum');
          expect(d.gte(0)).toBe(true);
          expect(d.lte(cap.gt(min) ? cap : min)).toBe(true);
        }
      });
    }
  }
});
