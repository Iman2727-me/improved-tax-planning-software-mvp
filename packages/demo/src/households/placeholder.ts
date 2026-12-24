import type { Household, YearFacts } from '@taxplan/engine';

/** Household 5: retired couple. Roth conversions, Social Security taxability, IRMAA, RMDs, gifts from an IRA. */
const year = (y: 2025 | 2026): YearFacts => ({
  year: y, filingStatus: 'mfj', residency: [{ state: 'KS' }],
  people: [
    { id: 'harold', name: 'Harold Placeholder', ssn: '000-15-0001', dob: '1952-04-09', role: 'taxpayer', onMedicare: true },
    { id: 'june', name: 'June Placeholder', ssn: '000-15-0002', dob: '1955-10-23', role: 'spouse', onMedicare: true },
  ],
  interest: [{ id: 'int1', payer: 'Prairie Sample Bank', amount: y === 2025 ? 8600 : 9100 }, { id: 'int2', payer: 'Sample City Municipal Bonds', amount: 0, taxExempt: 6400 }],
  dividends: [{ id: 'div1', payer: 'Fictional Balanced Fund', ordinary: y === 2025 ? 21500 : 22400, qualified: y === 2025 ? 17800 : 18500, capGainDist: 5200 }],
  socialSecurity: [
    { id: 'ss-harold', personId: 'harold', benefits: y === 2025 ? 38400 : 39500, fedWithholding: 3800 },
    { id: 'ss-june', personId: 'june', benefits: y === 2025 ? 23800 : 24500 },
  ],
  retirement: {
    accounts: [
      { id: 'ira-harold', personId: 'harold', kind: 'traditionalIra', balanceStart: y === 2025 ? 1380000 : 1412000 },
      { id: 'ira-june', personId: 'june', kind: 'traditionalIra', balanceStart: y === 2025 ? 590000 : 606000 },
      { id: 'roth-harold', personId: 'harold', kind: 'rothIra', balanceStart: y === 2025 ? 148000 : 156000 },
    ],
    distributions: [
      { id: 'pension-june', personId: 'june', kind: 'pension', payer: 'Sample Teachers Retirement System', gross: y === 2025 ? 29400 : 30100, fedWithholding: 3000 },
      { id: 'iradist-harold', personId: 'harold', kind: 'ira', payer: 'Fictional Custodian', gross: y === 2025 ? 36000 : 40000, fedWithholding: y === 2025 ? 5400 : 6000, qcd: 10000 },
    ],
  },
  itemized: { realEstateTax: 5600, charityCash: 4000, medical: 9800 },
  payments: { fedEstimates: y === 2025 ? [1500, 1500, 1500, 1500] : [1800, 1800, 1800, 0] },
  priorYear: y === 2025 ? { agi: 139000, totalTax: 15900 } : undefined,
});

export const placeholder: Household = {
  id: 'placeholder', name: 'Harold & June Placeholder',
  story: 'Harold and June are retired in Topeka, Kansas. Most of their savings is in traditional IRAs, which will force larger and larger taxable withdrawals as they age. Harold must already take required minimum distributions; June’s start in 2028. They give about $14,000 a year to charity, part of it straight from Harold’s IRA.',
  question: 'How much should they move from traditional IRAs to Roth IRAs each year over the next ten years, without pushing up their Medicare premiums?',
  baseYear: 2025, planYear: 2026, state: 'KS',
  years: { 2025: year(2025), 2026: year(2026) },
  projection: { incomeGrowth: '0.02', investmentReturn: '0.05', socialSecurityCola: '0.025' },
};
