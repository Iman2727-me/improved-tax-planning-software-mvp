import type { Household, YearFacts } from '@taxplan/engine';

/** Household 3: contractor couple with an S corp (not a service business) buying a $150,000 truck. */
const year = (y: 2025 | 2026): YearFacts => ({
  year: y, filingStatus: 'mfj', residency: [{ state: 'KS' }],
  people: [
    { id: 'marco', name: 'Marco Buildwell', ssn: '000-13-0001', dob: '1978-11-08', role: 'taxpayer' },
    { id: 'elena', name: 'Elena Buildwell', ssn: '000-13-0002', dob: '1980-02-21', role: 'spouse' },
    { id: 'kid1', name: 'Nico Buildwell', ssn: '000-13-0003', dob: '2010-07-30', role: 'dependent' },
  ],
  interest: [{ id: 'int1', payer: 'Prairie Sample Bank', amount: 3100 }],
  entities: [{
    id: 'buildwell', kind: 'scorp', name: 'Buildwell Contracting, Inc.', ein: '00-1000003', sstb: false, state: 'KS',
    pnl: {
      grossReceipts: y === 2025 ? 2350000 : 2480000, cogs: y === 2025 ? 1290000 : 1355000,
      wages: y === 2025 ? 412000 : 428000, payrollTaxes: y === 2025 ? 37900 : 39400, employeeBenefits: 31000,
      rent: 54000, insurance: 48000, repairs: 22000, interest: 9500, otherExpenses: y === 2025 ? 86000 : 91000,
      depreciation: y === 2025 ? 41000 : 36000, charitable: 2500,
    },
    officers: [
      { id: 'marco', wages: y === 2025 ? 92000 : 95000, fedWithholding: y === 2025 ? 15500 : 16000, stateWithholding: 4400, deferral: 12000, healthInsurance: 14400, workState: 'KS' },
      { id: 'elena', wages: y === 2025 ? 44000 : 45000, fedWithholding: 6200, stateWithholding: 1900, workState: 'KS' },
    ],
    owners: [
      { id: 'marco', inHousehold: true, pct: 0.6, materialParticipation: true, distributions: y === 2025 ? 132000 : 138000 },
      { id: 'elena', inHousehold: true, pct: 0.4, materialParticipation: true, distributions: y === 2025 ? 88000 : 92000 },
    ],
    sutaRate: '0.027', sutaWageBase: 14000,
    ubia: 615000,
  }],
  itemized: { realEstateTax: 7400, mortgageInterest: 11800, charityCash: 6000 },
  payments: { fedEstimates: y === 2025 ? [9000, 9000, 9000, 9000] : [10000, 10000, 10000, 0], stateEstimates: { KS: y === 2025 ? [3000, 3000, 3000, 3000] : [3200, 3200, 3200, 0] } },
  priorYear: y === 2025 ? { agi: 372000, totalTax: 58400 } : undefined,
  attributes: y === 2025 ? [{ id: 'buildwell-stock', kind: 'stockBasis', activityId: 'buildwell', originYear: 2024, amount: 286000 }] : undefined,
});

export const buildwell: Household = {
  id: 'buildwell', name: 'Marco & Elena Buildwell',
  story: 'Marco and Elena own Buildwell Contracting, Inc. (fictional), a residential remodeling company in Wichita, Kansas with about ten employees. Business is up, and they plan to buy a $150,000 heavy-duty truck before year-end.',
  question: 'Should they expense the truck right away (Sec. 179 or bonus depreciation) or spread it out, and what does each choice do to their estimated tax payments?',
  baseYear: 2025, planYear: 2026, state: 'KS',
  years: { 2025: year(2025), 2026: year(2026) },
  projection: { incomeGrowth: '0.04' },
};
