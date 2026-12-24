import type { Household, YearFacts } from '@taxplan/engine';

/** Household 4: S corp + 50% partnership + two rentals + an outside K-1. Aggregation, passive losses by activity, an imported override. */
const year = (y: 2025 | 2026): YearFacts => ({
  year: y, filingStatus: 'single', residency: [{ state: 'KS' }],
  people: [{ id: 'priya', name: 'Priya Fictiva', ssn: '000-14-0001', dob: '1975-05-17', role: 'taxpayer' }],
  interest: [{ id: 'int1', payer: 'Prairie Sample Bank', amount: 5200 }],
  dividends: [{ id: 'div1', payer: 'Fictional Dividend Fund', ordinary: 8800, qualified: 7900, sec199A: 600 }],
  entities: [
    {
      id: 'fictiva', kind: 'scorp', name: 'Fictiva Dental Lab, Inc.', ein: '00-1000004', sstb: false, state: 'KS', aggregationGroup: '1',
      pnl: { grossReceipts: y === 2025 ? 1620000 : 1700000, cogs: y === 2025 ? 540000 : 566000, wages: y === 2025 ? 385000 : 398000, payrollTaxes: y === 2025 ? 35400 : 36600,
        employeeBenefits: 26000, rent: 96000, insurance: 21000, otherExpenses: y === 2025 ? 74000 : 78000, depreciation: 28000 },
      officers: [{ id: 'priya', wages: y === 2025 ? 130000 : 135000, fedWithholding: y === 2025 ? 26000 : 27000, stateWithholding: 6800, deferral: 23500, employerRetirement: 20000, healthInsurance: 8400, workState: 'KS' }],
      owners: [{ id: 'priya', inHousehold: true, pct: 1, materialParticipation: true, distributions: y === 2025 ? 210000 : 220000 }],
      sutaRate: '0.027', sutaWageBase: 14000, ubia: 240000,
    },
    {
      id: 'twinoaks', kind: 'partnership', name: 'Twin Oaks Ventures LLC', ein: '00-1000005', sstb: false, state: 'KS', aggregationGroup: '1',
      pnl: { grossReceipts: y === 2025 ? 410000 : 432000, wages: 48000, payrollTaxes: 4400, otherExpenses: y === 2025 ? 61000 : 64000, depreciation: 52000, interest: 38000 },
      owners: [
        { id: 'priya', inHousehold: true, pct: 0.5, materialParticipation: true, seSubject: true, guaranteedPayment: 24000, distributions: 60000 },
        { id: 'partner-b', name: 'Outside Partner (fictional)', inHousehold: false, pct: 0.5 },
      ],
      ubia: 1450000,
    },
    {
      id: 'maple', kind: 'rental', name: 'Rental: 12 Maple Street duplex', state: 'KS', propertyType: 'residential', activeParticipation: true, qbiEligible: false,
      pnl: { grossReceipts: 31200, taxes: 5900, insurance: 2600, repairs: y === 2025 ? 9800 : 4200, interest: 14800, otherExpenses: 2100, depreciation: 11600 },
    },
    {
      id: 'oak', kind: 'rental', name: 'Rental: 400 Oak Avenue office suite', state: 'KS', propertyType: 'commercial', activeParticipation: true, qbiEligible: true,
      pnl: { grossReceipts: 58800, taxes: 9200, insurance: 3100, repairs: 2700, interest: 12400, otherExpenses: 1800, depreciation: 14300 },
      ubia: 560000,
    },
    {
      id: 'medinvest', kind: 'externalK1', name: 'Sample Medical Investors LP', ein: '00-1000006', entityType: 'partnership', ownerId: 'priya', passive: true, pnl: {},
      k1: { ordinary: y === 2025 ? -9400 : -3800, interest: 310, qbi: y === 2025 ? -9400 : -3800, w2Wages: 2100, ubia: 18000 },
    },
  ],
  itemized: { realEstateTax: 8900, mortgageInterest: 16400, charityCash: 12000 },
  payments: { fedEstimates: y === 2025 ? [16000, 16000, 16000, 16000] : [17000, 17000, 17000, 0], stateEstimates: { KS: y === 2025 ? [4500, 4500, 4500, 4500] : [4800, 4800, 4800, 0] } },
  priorYear: y === 2025 ? { agi: 561000, totalTax: 131500 } : undefined,
  attributes: y === 2025 ? [
    { id: 'fictiva-stock', kind: 'stockBasis', activityId: 'fictiva', originYear: 2024, amount: 195000 },
    { id: 'twinoaks-basis', kind: 'partnerBasis', activityId: 'twinoaks', originYear: 2024, amount: 310000 },
    { id: 'medinvest-basis', kind: 'partnerBasis', activityId: 'medinvest', originYear: 2024, amount: 61000 },
    { id: 'maple-pal-2023', kind: 'passive', activityId: 'maple', originYear: 2023, amount: 7400, qbi: 0 },
    { id: 'maple-pal-2024', kind: 'passive', activityId: 'maple', originYear: 2024, amount: 12900, qbi: 0 },
    { id: 'medinvest-pal-2024', kind: 'passive', activityId: 'medinvest', originYear: 2024, amount: 6200, qbi: 6200 },
  ] : undefined,
  overrides: y === 2025 ? [{ nodeId: 'act[twinoaks].w2Wages', value: '26500', reason: 'Preparer override on the filed return: W-2 wages per the partnership’s corrected sec. 199A statement', user: 'Imported from tax software', at: '2026-03-28', source: 'import' }] : undefined,
});

export const priya: Household = {
  id: 'priya', name: 'Priya Fictiva',
  story: 'Priya owns Fictiva Dental Lab, Inc. (fictional), half of Twin Oaks Ventures LLC, which owns the lab’s equipment and building, and two rental properties in Lawrence, Kansas. She also holds a small investment in a medical partnership she does not run. Her return has five separate activities, each with its own rules for losses and for the 20% business deduction.',
  question: 'Should the lab and Twin Oaks be treated as one business for the QBI deduction, and when will her suspended rental losses become usable?',
  baseYear: 2025, planYear: 2026, state: 'KS',
  years: { 2025: year(2025), 2026: year(2026) },
  projection: { incomeGrowth: '0.03' },
};
