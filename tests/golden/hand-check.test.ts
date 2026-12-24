/**
 * Engine vs. independent hand worksheets (tests/golden/hand-worksheets.md) for the eight sample
 * households, 2025 and 2026. The worksheets were prepared by an AI model from the IRS forms without
 * reading the engine. Tolerance is $2: the worksheets use the IRS Tax Table ($50 rows) under $100,000 of taxable
 * income, the engine uses the exact rate schedule. Not reviewed by a CPA; sign-off table is in the worksheet file.
 */
import { describe, expect, it } from 'vitest';
import { projectHousehold, val } from '@taxplan/engine';
import { lawFor } from '@taxplan/law';
import { DEEP_HOUSEHOLDS } from '@taxplan/demo';
import hand from './hand-values.json' with { type: 'json' };

const MAP: Record<string, string> = {
  wages: 'f1040.wages', taxableInterest: 'f1040.taxableInterest', ordinaryDividends: 'f1040.ordinaryDividends', qualifiedDividends: 'f1040.qualifiedDividends',
  iraTaxable: 'f1040.iraTaxable', pensionsTaxable: 'f1040.pensionsTaxable', ssTaxable: 'f1040.ssTaxable', capitalGain: 'f1040.capitalGain', schC: 'sch1.schC', schE: 'sch1.schE',
  seTax: 'sch2.seTax', halfSeTax: 'sch1.halfSeTax', seHealth: 'sch1.seHealth', totalIncome: 'f1040.totalIncome', adjustments: 'f1040.adjustments', agi: 'f1040.agi',
  standardDeduction: 'std.total', itemizing: 'ded.itemizing', seniorDeduction: 'sch1A.senior', nolDeduction: 'nol.deduction', tiBeforeQbi: 'qbi.tiBefore', qbiDeduction: 'qbi.deduction',
  taxableIncome: 'f1040.taxableIncome', regularTax: 'f1040.tax', amt: 'amt.tax', ctcNonrefundable: 'ctc.nonrefundable', ctcRefundable: 'ctc.refundable', addlMedicare: 'f8959.tax',
  niit: 'niit.tax', totalTax: 'f1040.totalTax', withholding: 'f1040.withholding', estimates: 'f1040.estimatedPayments', balanceDue: 'f1040.balanceDue',
  nolCarryforward: 'nol.carryforward', qbiLossCarryforward: 'qbi.lossCarryforward',
};

describe('engine agrees with the independent hand worksheets', () => {
  for (const h of DEEP_HOUSEHOLDS) {
    const p = projectHousehold(h, lawFor, undefined, { startYear: 2025, count: 2 });
    for (const r of p.results) {
      it(`${h.name} ${r.year}`, () => {
        const exp = (hand as any)[h.id]?.[String(r.year)] ?? {};
        const diffs: string[] = [];
        let checked = 0;
        for (const [k, node] of Object.entries(MAP)) {
          if (typeof exp[k] !== 'number') continue;
          checked++;
          const got = val(r, node).toNumber();
          if (Math.abs(got - exp[k]) > 2) diffs.push(`${k}: engine ${got}, hand ${exp[k]}`);
        }
        expect(checked).toBeGreaterThan(15);
        expect(diffs).toEqual([]);
      });
    }
  }
});
