import type { Household, YearFacts } from '@taxplan/engine';

/** Household 2: solo S corp consultant (a specified service business) inside the QBI phase-in range. */
const year = (y: 2025 | 2026): YearFacts => ({
  year: y,
  filingStatus: 'single',
  residency: [{ state: 'KS' }],
  people: [{ id: 'dana', name: 'Dana Whitfield-Demo', ssn: '000-12-0002', dob: '1984-03-14', role: 'taxpayer' }],
  interest: [{ id: 'int1', payer: 'Prairie Sample Bank', amount: y === 2025 ? 1850 : 2100 }],
  dividends: [{ id: 'div1', payer: 'Fictional Index Fund', ordinary: y === 2025 ? 3200 : 3400, qualified: y === 2025 ? 2900 : 3100 }],
  entities: [{
    id: 'whitfield', kind: 'scorp', name: 'Whitfield Advisory Group, Inc.', ein: '00-1000002', sstb: true, state: 'KS',
    pnl: {
      grossReceipts: y === 2025 ? 330000 : 350000,
      rent: 18000, insurance: 4200,
      otherExpenses: y === 2025 ? 36500 : 38000,
      depreciation: 1300,
    },
    officers: [{
      id: 'dana', wages: y === 2025 ? 100000 : 110000, fedWithholding: y === 2025 ? 17000 : 19000, stateWithholding: y === 2025 ? 4300 : 4700,
      deferral: y === 2025 ? 23500 : 24500, healthInsurance: 9600, workState: 'KS',
    }],
    owners: [{ id: 'dana', inHousehold: true, pct: 1, materialParticipation: true, distributions: y === 2025 ? 120000 : 125000 }],
    sutaRate: '0.027', sutaWageBase: 14000,
    ubia: 6500,
  }],
  itemized: { realEstateTax: 3900, mortgageInterest: 7800, charityCash: 2500 },
  payments: { fedEstimates: y === 2025 ? [6000, 6000, 6000, 6000] : [6500, 6500, 6500, 0], stateEstimates: { KS: y === 2025 ? [1500, 1500, 1500, 1500] : [1600, 1600, 1600, 0] } },
  priorYear: y === 2025 ? { agi: 214000, totalTax: 38900 } : undefined,
  attributes: [{ id: 'whitfield-stock', kind: 'stockBasis', activityId: 'whitfield', originYear: y - 1, amount: y === 2025 ? 48000 : 0 }],
});

export const dana: Household = {
  id: 'dana', name: 'Dana Whitfield-Demo',
  story: 'Dana is a single management consultant in Overland Park, Kansas. She runs Whitfield Advisory Group, Inc. (fictional), an S corporation with no employees. Consulting is a "specified service" business, and her income sits inside the range where the 20% business deduction (QBI) is being phased out, so small changes in salary move her tax in ways that are hard to see.',
  question: 'What salary should she pay herself?',
  baseYear: 2025, planYear: 2026, state: 'KS',
  years: { 2025: year(2025), 2026: year(2026) },
  projection: { incomeGrowth: '0.03' },
};
