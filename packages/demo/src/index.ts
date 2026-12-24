import type { Household } from '@taxplan/engine';
import { sampleton } from './households/sampleton.ts';
import { dana } from './households/dana.ts';
import { buildwell } from './households/buildwell.ts';
import { priya } from './households/priya.ts';
import { placeholder } from './households/placeholder.ts';
import { stateline } from './households/stateline.ts';
import { carryover } from './households/carryover.ts';
import { exitman } from './households/exitman.ts';

/** The eight sample households, in display order. All people and companies are fictional. */
export const DEEP_HOUSEHOLDS: Household[] = [exitman, dana, buildwell, priya, stateline, carryover, placeholder, sampleton];
export const householdById = (id: string): Household | undefined => DEEP_HOUSEHOLDS.find((h) => h.id === id);

import filedRaw from './filed-2025.json' with { type: 'json' };
/**
 * Key lines of each sample household's 2025 return "as filed". In this demo they come from
 * worksheets an AI model prepared from the IRS forms without reading the engine
 * (tests/golden/hand-worksheets.md), so the base-year tie-out compares two separate calculations.
 * They are not real filed returns and no CPA has reviewed them.
 */
export const FILED_LINES: Array<[string, string, string]> = [
  ['wages', 'f1040.wages', 'Wages'], ['taxableInterest', 'f1040.taxableInterest', 'Taxable interest'], ['ordinaryDividends', 'f1040.ordinaryDividends', 'Ordinary dividends'],
  ['iraTaxable', 'f1040.iraTaxable', 'Taxable IRA distributions'], ['pensionsTaxable', 'f1040.pensionsTaxable', 'Taxable pensions'], ['ssTaxable', 'f1040.ssTaxable', 'Taxable Social Security'],
  ['capitalGain', 'f1040.capitalGain', 'Capital gain or loss'], ['schC', 'sch1.schC', 'Schedule C'], ['schE', 'sch1.schE', 'Schedule E'], ['adjustments', 'f1040.adjustments', 'Adjustments'],
  ['agi', 'f1040.agi', 'Adjusted gross income'], ['tiBeforeQbi', 'qbi.tiBefore', 'Taxable income before QBI'], ['qbiDeduction', 'qbi.deduction', 'QBI deduction'], ['taxableIncome', 'f1040.taxableIncome', 'Taxable income'],
  ['regularTax', 'f1040.tax', 'Income tax'], ['amt', 'amt.tax', 'Alternative minimum tax'], ['ctcNonrefundable', 'ctc.nonrefundable', 'Child tax credit'], ['seTax', 'sch2.seTax', 'Self-employment tax'],
  ['addlMedicare', 'f8959.tax', 'Additional Medicare Tax'], ['niit', 'niit.tax', 'Net investment income tax'], ['totalTax', 'f1040.totalTax', 'Total tax'], ['withholding', 'f1040.withholding', 'Withholding'],
  ['estimates', 'f1040.estimatedPayments', 'Estimated payments'], ['balanceDue', 'f1040.balanceDue', 'Balance due (refund)'], ['nolCarryforward', 'nol.carryforward', 'NOL carried to next year'], ['qbiLossCarryforward', 'qbi.lossCarryforward', 'QBI loss carried to next year'],
];
export const filedFor = (householdId: string, year: number): Record<string, number> | undefined => (filedRaw as any)[householdId]?.[String(year)];
