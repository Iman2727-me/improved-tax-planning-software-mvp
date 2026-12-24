import type { Household, YearFacts } from '@taxplan/engine';

/** Household 6: Kansas resident whose S corp operates in Missouri. PTET election and multi-state. */
const year = (y: 2025 | 2026): YearFacts => ({
  year: y, filingStatus: 'single', residency: [{ state: 'KS' }],
  people: [{ id: 'casey', name: 'Casey Stateline', ssn: '000-16-0001', dob: '1979-12-03', role: 'taxpayer' }],
  interest: [{ id: 'int1', payer: 'Prairie Sample Bank', amount: 4300 }],
  dividends: [{ id: 'div1', payer: 'Fictional Index Fund', ordinary: 6100, qualified: 5600 }],
  entities: [{
    id: 'stateline', kind: 'scorp', name: 'Stateline Fabrication, Inc.', ein: '00-1000007', sstb: false, state: 'MO',
    apportionment: { MO: 1 },
    ptet: { MO: { elected: false }, KS: { elected: false } },
    pnl: { grossReceipts: y === 2025 ? 1840000 : 1920000, cogs: y === 2025 ? 905000 : 942000, wages: y === 2025 ? 268000 : 277000, payrollTaxes: y === 2025 ? 24700 : 25500,
      employeeBenefits: 19000, rent: 66000, insurance: 24000, repairs: 11000, otherExpenses: y === 2025 ? 58000 : 61000, depreciation: 47000 },
    officers: [{ id: 'casey', wages: y === 2025 ? 115000 : 120000, fedWithholding: y === 2025 ? 21000 : 22000, stateWithholding: y === 2025 ? 4900 : 5100, deferral: 23500, healthInsurance: 7800, workState: 'MO' }],
    owners: [{ id: 'casey', inHousehold: true, pct: 1, materialParticipation: true, distributions: y === 2025 ? 240000 : 250000 }],
    sutaRate: '0.02376', sutaWageBase: 9500, ubia: 520000,
  }],
  itemized: { realEstateTax: 6900, mortgageInterest: 12300, charityCash: 5000 },
  payments: { fedEstimates: y === 2025 ? [18000, 18000, 18000, 18000] : [19000, 19000, 19000, 0], stateEstimates: { MO: y === 2025 ? [3500, 3500, 3500, 3500] : [3700, 3700, 3700, 0], KS: y === 2025 ? [1200, 1200, 1200, 1200] : [1300, 1300, 1300, 0] } },
  priorYear: y === 2025 ? { agi: 498000, totalTax: 124000 } : undefined,
  attributes: y === 2025 ? [{ id: 'stateline-stock', kind: 'stockBasis', activityId: 'stateline', originYear: 2024, amount: 402000 }] : undefined,
});

export const stateline: Household = {
  id: 'stateline', name: 'Casey Stateline',
  story: 'Casey lives in Leawood, Kansas and owns Stateline Fabrication, Inc. (fictional), a metal fabrication shop across the state line in Kansas City, Missouri. All of the company’s work happens in Missouri, so Casey files a Missouri nonresident return and a Kansas resident return. State income tax is large, and the federal deduction for it is capped on a personal return.',
  question: 'Should the company elect to pay state income tax itself (the pass-through entity tax) in Missouri, in Kansas, or both?',
  baseYear: 2025, planYear: 2026, state: 'KS',
  years: { 2025: year(2025), 2026: year(2026) },
  projection: { incomeGrowth: '0.03' },
};
