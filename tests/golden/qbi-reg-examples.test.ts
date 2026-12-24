/**
 * QBI golden tests from the Treasury Regulations' own worked examples.
 * Source for every expected value: Treas. Reg. 1.199A-1(c)(3) and (d)(4), as mapped to form lines in
 * packages/law/research/qbi-form-reference.md section 10. The examples use 2018 thresholds
 * ($157,500 single / $315,000 joint; range $50,000 / $100,000), so the 2025 law is used with those four
 * values swapped in. Taxable income and net capital gain are pinned with overrides because the examples state them directly.
 *
 * CPA sign-off: not yet reviewed by a CPA. Reviewer: ____________  Date: ________
 */
import { describe, expect, it } from 'vitest';
import { computeYear, val, type Entity, type LawYear, type YearFacts, type Override, type AttrRow } from '@taxplan/engine';
import { lawFor } from '@taxplan/law';

const base = lawFor(2025);
const swap: Record<string, number> = { 'qbi.threshold.mfj': 315000, 'qbi.threshold.other': 157500, 'qbi.threshold.mfs': 157500, 'qbi.phaseInRange.mfj': 100000, 'qbi.phaseInRange.other': 50000 };
const law2018: LawYear = { year: 2025, keys: () => base.keys(), get: (k) => (k in swap ? { ...base.get(k)!, v: swap[k] } : base.get(k)) };

const biz = (id: string, qbi: number, w2 = 0, ubia = 0, extra: Partial<Entity> = {}): Entity => ({
  id, name: id, kind: 'externalK1', entityType: 'partnership', ownerId: 'tp', passive: false, pnl: {},
  k1: { ordinary: qbi, qbi, w2Wages: w2, ubia }, ...extra,
} as Entity);
const pin = (nodeId: string, value: number): Override => ({ nodeId, value: String(value), reason: 'Stated in the regulation example', user: 'test', at: '2026-11-23' });

function run(o: { fs?: 'single' | 'mfj'; ti: number; ncg?: number; entities: Entity[]; attrs?: AttrRow[]; reit?: number; ptp?: number }) {
  const ents = [...o.entities];
  if (o.ptp !== undefined) ents.push({ id: 'ptp', name: 'PTP', kind: 'externalK1', entityType: 'partnership', ownerId: 'tp', passive: true, qbiEligible: false, pnl: {}, k1: { ptpIncome: o.ptp } } as Entity);
  const facts: YearFacts = {
    year: 2025, filingStatus: o.fs ?? 'single',
    people: [{ id: 'tp', name: 'Taxpayer', dob: '1980-05-05', role: 'taxpayer' }],
    entities: ents, attributes: o.attrs,
    dividends: o.reit ? [{ id: 'reit', payer: 'REIT', ordinary: o.reit, sec199A: o.reit }] : [],
    overrides: [pin('qbi.tiBefore', o.ti), pin('qbi.netCapitalGain', o.ncg ?? 0)],
  };
  return computeYear(facts, law2018);
}
const ded = (r: ReturnType<typeof run>) => val(r, 'qbi.deduction').toNumber();

describe('QBI: Treasury Regulation examples', () => {
  it('G-1 below threshold, income limit binds: $16,200', () => expect(ded(run({ ti: 81000, entities: [biz('a', 100000)] }))).toBe(16200));
  it('G-2 below threshold with net capital gain: $13,400', () => expect(ded(run({ ti: 74000, ncg: 7000, entities: [biz('a', 100000)] }))).toBe(13400));
  it('G-3 REIT dividends and PTP income: $20,300', () => expect(ded(run({ fs: 'mfj', ti: 271500, entities: [biz('a', 100000)], reit: 1000, ptp: 500 }))).toBe(20300));
  it('G-4 above the range, wage limit binds: $150,000', () => expect(ded(run({ ti: 880000, entities: [biz('a', 900000, 300000, 30000)] }))).toBe(150000));
  it('G-5 UBIA-only limit: $250,000', () => expect(ded(run({ ti: 3980000, entities: [biz('a', 4000000, 0, 10000000)] }))).toBe(250000));
  it('G-6 income limit binds, PTP loss carried forward: $376,000 and ($10,000)', () => {
    const r = run({ ti: 1880000, entities: [biz('a', 3000000, 1000000, 100000)], ptp: -10000 });
    expect(ded(r)).toBe(376000);
    expect(val(r, 'qbi.reitPtpCarryforward').toNumber()).toBe(10000);
    expect(val(r, 'qbi.componentTotal').toNumber()).toBe(500000);
  });
  it('G-7 wage-limit phase-in: $36,000', () => {
    const r = run({ fs: 'mfj', ti: 375000, entities: [biz('a', 300000, 40000)] });
    expect(val(r, 'qbi.phaseInPct').toNumber()).toBe(0.6);
    expect(val(r, 'qbiU[a].phaseInReduction').toNumber()).toBe(24000);
    expect(ded(r)).toBe(36000);
  });
  it('G-8 SSTB inside the phase-in range (double reduction): $14,400', () => {
    const r = run({ fs: 'mfj', ti: 375000, entities: [biz('a', 300000, 40000, 0, { sstb: true })] });
    expect(val(r, 'qbiU[a].qbi').toNumber()).toBe(120000);
    expect(val(r, 'qbiU[a].w2Wages').toNumber()).toBe(16000);
    expect(ded(r)).toBe(14400);
  });
  const xyz = (z: number, agg?: string) => [biz('x', 1000000, 500000, 0, { aggregationGroup: agg }), biz('y', 1000000, 0, 0, { aggregationGroup: agg }), biz('z', z, 500000, 0, { aggregationGroup: agg })];
  it('G-9 multiple businesses, no aggregation: $200,400', () => expect(ded(run({ ti: 2722000, entities: xyz(2000) }))).toBe(200400));
  it('G-10 aggregation: $400,400', () => expect(ded(run({ ti: 2722000, entities: xyz(2000, '1') }))).toBe(400400));
  it('G-11 loss netting, no aggregation: $140,000, no carryforward', () => {
    const r = run({ ti: 2120000, entities: xyz(-600000) });
    expect(val(r, 'qbiU[x].adjustedQbi').toNumber()).toBe(700000);
    expect(ded(r)).toBe(140000);
    expect(val(r, 'qbi.lossCarryforward').toNumber()).toBe(0);
  });
  it('G-12 loss netting with aggregation: $280,000', () => expect(ded(run({ ti: 2120000, entities: xyz(-600000, '1') }))).toBe(280000));
  it('G-13 year 1: negative total QBI, deduction $0, carryforward ($150,000)', () => {
    const r = run({ ti: 500000, entities: xyz(-2150000) });
    expect(ded(r)).toBe(0);
    expect(val(r, 'qbi.lossCarryforward').toNumber()).toBe(150000);
    expect(r.closing.find((a) => a.kind === 'qbiLoss')?.amount).toBe('150000');
  });
  it('G-13 year 2: carryforward netted pro rata: $9,144 in the regulation (exact arithmetic $9,143)', () => {
    const r = run({ ti: 960000, entities: [biz('x', 200000, 100000), biz('y', 150000, 0), biz('z', -120000, 500)], attrs: [{ id: 'q', kind: 'qbiLoss', originYear: 2024, amount: 150000 }] });
    // The regulation rounds the allocation percentages to two decimals; exact proportional allocation differs by about $1.
    expect(Math.abs(ded(r) - 9144)).toBeLessThanOrEqual(2);
    expect(val(r, 'qbi.lossCarryforward').toNumber()).toBe(0);
  });
  it('G-14 year 2: aggregated group with carryforward: $16,000', () => {
    const r = run({ ti: 960000, entities: [biz('x', 230000, 100500, 0)], attrs: [{ id: 'q', kind: 'qbiLoss', originYear: 2024, amount: 150000 }] });
    expect(ded(r)).toBe(16000);
  });
});
