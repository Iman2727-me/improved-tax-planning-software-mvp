import type { Household, YearFacts } from '@taxplan/engine';

/** Household 8: owner selling the business in 2026. Large capital gain, NIIT, installment sale vs. lump sum. */
const people: YearFacts['people'] = [
  { id: 'morgan', name: 'Morgan Exitman', ssn: '000-18-0001', dob: '1968-02-14', role: 'taxpayer' },
  { id: 'pat', name: 'Pat Exitman', ssn: '000-18-0002', dob: '1970-06-30', role: 'spouse' },
];
const corp = (y: number): NonNullable<YearFacts['entities']>[number] => ({
  id: 'exitsoft', kind: 'scorp', name: 'Exitman Software, Inc.', ein: '00-1000009', sstb: false, state: 'KS',
  pnl: { grossReceipts: y === 2025 ? 3150000 : 3320000, wages: y === 2025 ? 1480000 : 1540000, payrollTaxes: y === 2025 ? 121000 : 126000, employeeBenefits: 168000,
    rent: 132000, insurance: 38000, otherExpenses: y === 2025 ? 402000 : 421000, depreciation: 24000 },
  officers: [{ id: 'morgan', wages: y === 2025 ? 210000 : 220000, fedWithholding: y === 2025 ? 46000 : 48000, stateWithholding: 11000, deferral: y === 2025 ? 31000 : 32500, employerRetirement: 30000, healthInsurance: 16800, workState: 'KS' }],
  owners: [{ id: 'morgan', inHousehold: true, pct: 1, materialParticipation: true, distributions: y === 2025 ? 420000 : 440000 }],
  sutaRate: '0.027', sutaWageBase: 14000, ubia: 190000,
  disposedThisYear: y === 2026,
});
const year = (y: 2025 | 2026): YearFacts => ({
  year: y, filingStatus: 'mfj', residency: [{ state: 'KS' }], people,
  interest: [{ id: 'int1', payer: 'Prairie Sample Bank', amount: y === 2025 ? 11200 : 12400 }],
  dividends: [{ id: 'div1', payer: 'Fictional Growth Fund', ordinary: 26500, qualified: 24100, capGainDist: 7800 }],
  capitalTxns: y === 2025 ? [{ id: 'cg1', description: 'Fictional Growth Fund shares', term: 'long', proceeds: 64000, basis: 41000 }] : [],
  entities: [corp(y)],
  sales: y === 2026 ? [{
    id: 'stocksale', description: 'Sale of Exitman Software, Inc. stock', saleYear: 2026, sellingPrice: 6000000, basis: 380000, sellingExpenses: 180000,
    method: 'lump', downPayment: 1500000, noteYears: 5, noteRate: '0.06', niitExempt: true, state: 'KS',
  }] : [],
  itemized: { realEstateTax: 14200, mortgageInterest: 21800, charityCash: 30000 },
  payments: { fedEstimates: y === 2025 ? [32000, 32000, 32000, 32000] : [34000, 34000, 34000, 0], stateEstimates: { KS: y === 2025 ? [9000, 9000, 9000, 9000] : [9500, 9500, 9500, 0] } },
  priorYear: y === 2025 ? { agi: 868000, totalTax: 236000 } : undefined,
  attributes: y === 2025 ? [{ id: 'exitsoft-stock', kind: 'stockBasis', activityId: 'exitsoft', originYear: 2024, amount: 310000 }] : undefined,
});

export const exitman: Household = {
  id: 'exitman', name: 'Morgan & Pat Exitman',
  story: 'Morgan founded Exitman Software, Inc. (fictional) in Overland Park, Kansas and has agreed to sell all of the stock for $6,000,000, closing on December 30, 2026. The buyer will pay either everything at closing or $1,500,000 at closing and the rest over five years with interest.',
  question: 'Lump sum or installment sale: which leaves more after tax, and what estimated payment is due for the sale?',
  baseYear: 2025, planYear: 2026, state: 'KS',
  years: { 2025: year(2025), 2026: year(2026) },
  projection: { incomeGrowth: '0.02' },
};
