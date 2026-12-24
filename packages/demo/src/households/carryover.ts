import type { Household, YearFacts } from '@taxplan/engine';

/** Household 7: a bad 2025 leaves an NOL and a QBI loss carryforward into 2026. */
const y2025: YearFacts = {
  year: 2025, filingStatus: 'single', residency: [{ state: 'MO' }],
  people: [{ id: 'robin', name: 'Robin Carryover', ssn: '000-17-0001', dob: '1988-08-16', role: 'taxpayer' }],
  interest: [{ id: 'int1', payer: 'Show-Me Sample Credit Union', amount: 3900 }],
  entities: [{
    id: 'roasters', kind: 'soleProp', name: 'Carryover Coffee Roasters', ein: '00-1000008', ownerId: 'robin', sstb: false, state: 'MO',
    pnl: { grossReceipts: 388000, cogs: 251000, wages: 96000, payrollTaxes: 8800, rent: 54000, insurance: 9200, repairs: 21500, interest: 14200, otherExpenses: 39300, depreciation: 22000 },
    healthInsurance: 6600, retirement: { plan: 'none' }, ubia: 185000,
  }],
  priorYear: { agi: 71000, totalTax: 14200 },
};
const y2026: YearFacts = {
  ...structuredClone(y2025), year: 2026,
  interest: [{ id: 'int1', payer: 'Show-Me Sample Credit Union', amount: 2100 }],
  entities: [{
    id: 'roasters', kind: 'soleProp', name: 'Carryover Coffee Roasters', ein: '00-1000008', ownerId: 'robin', sstb: false, state: 'MO',
    pnl: { grossReceipts: 700000, cogs: 345000, wages: 104000, payrollTaxes: 9500, rent: 54000, insurance: 9600, repairs: 6800, interest: 12100, otherExpenses: 41000, depreciation: 19000 },
    healthInsurance: 7200, retirement: { plan: 'sep', employerContribution: 0 }, ubia: 185000,
  }],
  payments: { fedEstimates: [0, 0, 1500, 0], stateEstimates: { MO: [0, 0, 300, 0] } },
  priorYear: undefined,
};

export const carryover: Household = {
  id: 'carryover', name: 'Robin Carryover',
  story: 'Robin owns Carryover Coffee Roasters (fictional), a sole proprietorship in Columbia, Missouri. A roaster fire and a lost wholesale contract produced a large loss in 2025. 2026 is a strong recovery year. The 2025 loss carries forward in two separate ways: as a net operating loss that reduces 2026 income tax, and as a QBI loss that reduces the 2026 business deduction.',
  question: 'How much of the 2025 loss is used in 2026, what is left, and would the business be better off as an S corporation?',
  baseYear: 2025, planYear: 2026, state: 'MO',
  years: { 2025: y2025, 2026: y2026 },
  projection: { incomeGrowth: '0.04' },
};
