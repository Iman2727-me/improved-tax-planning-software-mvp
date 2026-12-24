/**
 * Versioned tax law. Enacted years are data files with a citation on every value.
 * Later years are projected from the last enacted year with an explicit, labeled inflation assumption.
 */
import { lawFromObject, type LawLeaf, type LawYear } from '@taxplan/engine';
import p2025 from '../2025/params.json' with { type: 'json' };
import p2026 from '../2026/params.json' with { type: 'json' };
import p2027 from '../2027/params.json' with { type: 'json' };

const ENACTED: Record<number, any> = { 2025: p2025.params, 2026: p2026.params, 2027: p2027.params };
export const ENACTED_YEARS = [2025, 2026, 2027] as const;
export const LAST_ENACTED_YEAR = 2027;
export const DEFAULT_INFLATION = '0.025';

export interface LawOptions {
  /** Annual inflation assumption for years after the last enacted year, as a decimal string. */
  inflation?: string;
}

const isLeaf = (x: any): x is LawLeaf => x && typeof x === 'object' && !Array.isArray(x) && 'v' in x && 'src' in x;

/** Keys whose dollar amounts are indexed for inflation by statute. Everything else is carried forward unchanged. */
const INDEXED: Array<{ match: RegExp; roundTo: number }> = [
  { match: /^brackets\./, roundTo: 50 },
  { match: /^stdDeduction\./, roundTo: 50 },
  { match: /^stdAdditional\./, roundTo: 50 },
  { match: /^capGains\./, roundTo: 50 },
  { match: /^amt\.(exemption|phaseoutStart|rate28Threshold)\./, roundTo: 100 },
  { match: /^qbi\.threshold\./, roundTo: 50 },
  { match: /^qbi\.(minDeduction|minQbiForMinDeduction)$/, roundTo: 5 },
  { match: /^ctc\.(perChild|refundableMax)$/, roundTo: 100 },
  { match: /^sec179\./, roundTo: 10000 },
  { match: /^excessBusinessLoss\./, roundTo: 1000 },
  { match: /^qcdLimit$/, roundTo: 1000 },
  { match: /^ss\.wageBase$/, roundTo: 300 },
  { match: /^retirement\.(deferral401k|catchUp50|catchUp60to63|iraLimit)$/, roundTo: 500 },
  { match: /^retirement\.(limit415c|limit415b)$/, roundTo: 1000 },
  { match: /^retirement\.compCap$/, roundTo: 5000 },
  { match: /^hsa\.(selfOnly|family)$/, roundTo: 50 },
];

function roundTo(x: number, step: number): number {
  return Math.round(x / step) * step;
}

function project(year: number, infl: number): any {
  const base = ENACTED[LAST_ENACTED_YEAR];
  const n = year - LAST_ENACTED_YEAR;
  const factor = Math.pow(1 + infl, n);
  const label = `Projected: ${LAST_ENACTED_YEAR} amount indexed ${(infl * 100).toFixed(1)}% a year (assumption, not enacted)`;
  const walk = (node: any, path: string): any => {
    if (isLeaf(node)) {
      const rule = INDEXED.find((r) => r.match.test(path));
      const out: LawLeaf = { ...node };
      delete (out as any).quote;
      if (rule && node.v !== null) {
        if (typeof node.v === 'number') out.v = roundTo(node.v * factor, rule.roundTo);
        else if (Array.isArray(node.v)) out.v = node.v.map(([upper, rate]: [number | null, string]) => [upper === null ? null : roundTo(upper * factor, rule.roundTo), rate]);
        out.assumption = label;
      } else {
        out.assumption = `Carried forward from ${LAST_ENACTED_YEAR} unchanged (not indexed by statute)`;
      }
      return out;
    }
    if (node && typeof node === 'object' && !Array.isArray(node)) {
      const o: any = {};
      for (const [k, v] of Object.entries(node)) o[k] = walk(v, path ? `${path}.${k}` : k);
      return o;
    }
    return node;
  };
  const p = walk(base, '');

  // SALT cap: statutory schedule, not inflation (IRC 164(b)(6)-(7) as amended by P.L. 119-21).
  // +1% a year through 2029; from 2030 the cap is $10,000 ($5,000 MFS) with no phase-down.
  const saltSrc = base.salt.cap.src;
  const set = (k: string, v: number, how: string) => { p.salt[k] = { ...p.salt[k], v, src: saltSrc, assumption: how }; };
  if (year <= 2029) {
    const f1 = Math.pow(1.01, n);
    const how = 'Statutory schedule: 101% of the prior year’s amount through 2029';
    set('cap', Math.round(base.salt.cap.v * f1 * 100) / 100, how);
    set('capMfs', Math.round(base.salt.capMfs.v * f1 * 100) / 100, how);
    set('phaseDownMagiStart', Math.round(base.salt.phaseDownMagiStart.v * f1 * 100) / 100, how);
    set('phaseDownMagiStartMfs', Math.round(base.salt.phaseDownMagiStartMfs.v * f1 * 100) / 100, how);
  } else {
    const how = 'Statutory reversion: $10,000 ($5,000 married filing separately) for 2030 and later, no phase-down';
    set('cap', 10000, how); set('capMfs', 5000, how);
    p.salt.phaseDownRate = { ...p.salt.phaseDownRate, v: '0', assumption: how };
  }
  // Senior deduction expires after its last year.
  if (year > (base.seniorDeduction.lastYear.v as number)) p.seniorDeduction.amount = { ...p.seniorDeduction.amount, v: null, assumption: 'Expired by statute' };
  // IRMAA tiers: thresholds and premiums indexed from the last published table.
  const t = base.irmaaLookahead.tiers;
  const idx = (x: number | null) => (x === null ? null : roundTo(x * factor, 1000));
  const tiers: any = {};
  for (const [status, rows] of Object.entries(t.v as Record<string, any[]>)) {
    tiers[status] = rows.map((r) => ({ ...r, magiOver: idx(r.magiOver), magiUpTo: r.magiUpTo !== null && r.magiUpTo >= 500000 ? r.magiUpTo : idx(r.magiUpTo),
      partBMonthly: Math.round(r.partBMonthly * factor * 10) / 10, partDSurchargeMonthly: Math.round(r.partDSurchargeMonthly * factor * 10) / 10 }));
  }
  p.irmaaLookahead = { tiers: { ...t, v: tiers, assumption: label } };
  return p;
}

const cache = new Map<string, LawYear>();

export function lawFor(year: number, opts: LawOptions = {}): LawYear {
  const infl = opts.inflation ?? DEFAULT_INFLATION;
  const key = `${year}|${infl}`;
  let law = cache.get(key);
  if (!law) {
    if (year < ENACTED_YEARS[0]) throw new Error(`Tax year ${year} is not supported (earliest is ${ENACTED_YEARS[0]})`);
    const tree = ENACTED[year] ?? project(year, Number(infl));
    law = lawFromObject(year, tree);
    cache.set(key, law);
  }
  return law;
}

/** Flat list of every law value for a year, for the Law table page and the schema test. */
export function lawTable(year: number, opts: LawOptions = {}): Array<{ key: string } & LawLeaf> {
  const law = lawFor(year, opts);
  return law.keys().map((key) => ({ key, ...(law.get(key) as LawLeaf) }));
}
