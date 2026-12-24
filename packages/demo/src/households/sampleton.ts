import type { Household, YearFacts } from '@taxplan/engine';

/** Household 1: W-2 couple with three kids who itemize. */
const year = (y: 2025 | 2026): YearFacts => ({
  year: y, filingStatus: 'mfj', residency: [{ state: 'KS' }],
  people: [
    { id: 'sam', name: 'Sam Sampleton', ssn: '000-11-0001', dob: '1983-06-02', role: 'taxpayer' },
    { id: 'alex', name: 'Alex Sampleton', ssn: '000-11-0002', dob: '1985-09-19', role: 'spouse' },
    { id: 'kid1', name: 'Jordan Sampleton', ssn: '000-11-0003', dob: '2012-04-11', role: 'dependent' },
    { id: 'kid2', name: 'Riley Sampleton', ssn: '000-11-0004', dob: '2015-01-27', role: 'dependent' },
    { id: 'kid3', name: 'Casey Sampleton', ssn: '000-11-0005', dob: '2019-08-05', role: 'dependent' },
  ],
  w2s: [
    { id: 'w2sam', personId: 'sam', employer: 'Fictional Regional Hospital', wages: y === 2025 ? 162000 : 168000, fedWithholding: y === 2025 ? 21500 : 22400, state: 'KS', stateWithholding: y === 2025 ? 7900 : 8200 },
    { id: 'w2alex', personId: 'alex', employer: 'Sample School District 000', wages: y === 2025 ? 94000 : 97000, fedWithholding: y === 2025 ? 10800 : 11200, state: 'KS', stateWithholding: y === 2025 ? 4300 : 4450 },
  ],
  interest: [{ id: 'int1', payer: 'Prairie Sample Bank', amount: y === 2025 ? 2400 : 2600 }],
  dividends: [{ id: 'div1', payer: 'Fictional Total Market Fund', ordinary: y === 2025 ? 4100 : 4300, qualified: y === 2025 ? 3800 : 4000, capGainDist: 900 }],
  itemized: { realEstateTax: 6800, personalPropertyTax: 950, mortgageInterest: y === 2025 ? 14600 : 14200, charityCash: 9000, charityNonCash: 1200, medical: 5200 },
  priorYear: y === 2025 ? { agi: 248000, totalTax: 31800 } : undefined,
});

export const sampleton: Household = {
  id: 'sampleton', name: 'Sam & Alex Sampleton',
  story: 'Sam is a hospital administrator and Alex teaches. They have three children and a mortgage in Olathe, Kansas, and give about $10,000 a year to their church and a food bank. Their itemized deductions are only a little above the standard deduction, so most of their giving produces no extra tax benefit.',
  question: 'Should they itemize or take the standard deduction, and would giving two years of gifts in one year (through a donor-advised fund) save tax?',
  baseYear: 2025, planYear: 2026, state: 'KS',
  years: { 2025: year(2025), 2026: year(2026) },
  projection: { incomeGrowth: '0.03' },
};
