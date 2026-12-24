/** Per-year context derived from the facts: who is in the household and which entities they own. */
import { D, Decimal, ZERO } from '../decimal.ts';
import type { Graph } from '../graph.ts';
import type { AttrKind, AttrRow, Entity, ExternalK1, Owner, Partnership, Person, Rental, SCorp, SoleProp, YearFacts } from '../types.ts';

export interface Ctx {
  facts: YearFacts;
  year: number;
  fs: YearFacts['filingStatus'];
  /** Filing-status key used by thresholds that only distinguish joint from everyone else. */
  mfjOrOther: 'mfj' | 'other';
  filers: Person[];
  dependents: Person[];
  /** Age at the end of the tax year. A person born January 1 is treated as reaching the age the day before (IRS rule). */
  age(p: Person): number;
  entities: Entity[];
  scorps: SCorp[];
  partnerships: Partnership[];
  soleProps: SoleProp[];
  rentals: Rental[];
  externals: ExternalK1[];
  /** Owners of a pass-through who are in the household. */
  hhOwners(e: SCorp | Partnership): Owner[];
  /** Household's total ownership fraction of an entity. */
  hhPct(e: Entity): Decimal;
  attrs(kind: AttrKind, activityId?: string): AttrRow[];
  /** Sum of opening ledger rows of a kind, read through the graph so they appear in traces. */
  attrSum(g: Graph, kind: AttrKind, activityId?: string, field?: 'amount' | 'qbi' | 'amt'): Decimal;
}

export function ageAtYearEnd(dob: string, year: number): number {
  const [y, m, d] = dob.split('-').map(Number) as [number, number, number];
  let age = year - y;
  // Born on January 1: considered to attain the age on December 31 of the prior year.
  if (m === 1 && d === 1) age += 1;
  return age;
}

export function makeCtx(facts: YearFacts): Ctx {
  const entities = facts.entities ?? [];
  const inHh = new Set(facts.people.map((p) => p.id));
  const byKind = <T extends Entity>(k: Entity['kind']) => entities.filter((e) => e.kind === k) as T[];
  const hhOwners = (e: SCorp | Partnership) => e.owners.filter((o) => o.inHousehold && inHh.has(o.id));
  const attrs = (kind: AttrKind, activityId?: string) =>
    (facts.attributes ?? []).filter((r) => r.kind === kind && (activityId === undefined || r.activityId === activityId));
  return {
    facts,
    year: facts.year,
    fs: facts.filingStatus,
    mfjOrOther: facts.filingStatus === 'mfj' ? 'mfj' : 'other',
    filers: facts.people.filter((p) => p.role !== 'dependent'),
    dependents: facts.people.filter((p) => p.role === 'dependent'),
    age: (p) => ageAtYearEnd(p.dob, facts.year),
    entities,
    scorps: byKind<SCorp>('scorp'),
    partnerships: byKind<Partnership>('partnership'),
    soleProps: byKind<SoleProp>('soleProp'),
    rentals: byKind<Rental>('rental'),
    externals: byKind<ExternalK1>('externalK1'),
    hhOwners,
    hhPct: (e) => {
      if (e.kind === 'scorp' || e.kind === 'partnership') return hhOwners(e).reduce((a, o) => a.plus(D(o.pct)), ZERO);
      if (e.kind === 'rental') return D(e.ownerPct ?? 1);
      return D(1);
    },
    attrs,
    attrSum: (g, kind, activityId, field = 'amount') =>
      attrs(kind, activityId).reduce((a, r) => a.plus(g.in(`attributes[${r.id}].${field}`, `${labelForAttr(kind)} carried in from ${r.originYear}${field === 'qbi' ? ' (QBI part)' : ''}`)), ZERO),
  };
}

export function labelForAttr(kind: AttrKind): string {
  const m: Record<AttrKind, string> = {
    nol: 'Net operating loss', passive: 'Suspended passive loss', basisSuspended: 'Loss suspended by basis',
    atRiskSuspended: 'Loss suspended by at-risk rules', qbiLoss: 'QBI loss', reitPtpLoss: 'REIT/PTP loss',
    charitable: 'Charitable contribution', sec179: 'Sec. 179 deduction', capLossShort: 'Short-term capital loss',
    capLossLong: 'Long-term capital loss', amtCredit: 'Minimum tax credit', stockBasis: 'Stock basis', debtBasis: 'Debt basis',
    partnerBasis: 'Partner basis', atRisk: 'Amount at risk',
  };
  return m[kind];
}

/** Sum of the ordinary expense lines of a P&L, each read as a traced input. */
export const PNL_EXPENSE_FIELDS = ['wages', 'payrollTaxes', 'employeeBenefits', 'rent', 'interest', 'taxes', 'insurance', 'repairs', 'depreciation', 'otherExpenses'] as const;
export const PNL_LABEL: Record<string, string> = {
  grossReceipts: 'Gross receipts', returns: 'Returns and allowances', cogs: 'Cost of goods sold', otherIncome: 'Other income',
  wages: 'Wages to employees (not officers)', payrollTaxes: 'Employer payroll taxes on employee wages', employeeBenefits: 'Employee benefits',
  rent: 'Rent', interest: 'Interest expense', taxes: 'Taxes and licenses', insurance: 'Insurance', repairs: 'Repairs',
  depreciation: 'Depreciation (not in asset register)', sec179: 'Sec. 179 expense elected', otherExpenses: 'Other deductions',
  interestIncome: 'Interest income', ordinaryDividends: 'Ordinary dividends', qualifiedDividends: 'Qualified dividends',
  capGainShort: 'Short-term capital gain', capGainLong: 'Long-term capital gain', sec1231: 'Net sec. 1231 gain', charitable: 'Charitable contributions',
  nondeductible: 'Nondeductible expenses', taxExemptIncome: 'Tax-exempt income',
};
