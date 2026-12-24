/**
 * Builds packages/law/<year>/params.json from the cited research files in packages/law/research.
 * Run: npm run law:build
 *
 * The research files hold values read from official sources (each leaf: v, src, url, quote, verified).
 * This script only reshapes them and adds a few engine keys that restate a researched value in a
 * directly usable form; each such key cites the leaf it came from.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const read = (f: string) => JSON.parse(readFileSync(join(here, 'research', f), 'utf8'));
const income = read('fed-income.json');
const payroll = read('fed-payroll-retirement.json');
const macrs = read('macrs.json');
const states = read('states-ks-mo.json');
const YEARS = ['2025', '2026', '2027'] as const;

type Leaf = { v: unknown; src: string; url?: string; quote?: string; verified: boolean; note?: string };
const leaf = (v: unknown, from: Leaf, extra: string): Leaf => ({ v, src: `${from.src} (${extra})`, url: from.url, verified: from.verified === true, note: from.note });

const MFS_QBI: Record<string, number> = { '2025': 197300, '2026': 201775, '2027': 208325 };

for (const y of YEARS) {
  const p: any = { ...structuredClone(income[y]), ...structuredClone(payroll[y]) };

  // QBI threshold for married filing separately (stated in the note of qbi.threshold.other).
  p.qbi.threshold.mfs = leaf(MFS_QBI[y], p.qbi.threshold.other, 'married filing separately amount');

  // Sec. 68 overall limitation on itemized deductions: the statutory fraction 2/37, from 2026.
  const rule: Leaf = p.itemized.overallLimitRule;
  const on = Number(y) >= 2026;
  p.itemized.sec68Numerator = leaf(on ? 2 : null, rule, 'numerator of the statutory fraction');
  p.itemized.sec68Denominator = leaf(on ? 37 : null, rule, 'denominator of the statutory fraction');

  // Senior deduction: only for the years the statute covers.
  const first = p.seniorDeduction.firstYear.v as number, last = p.seniorDeduction.lastYear.v as number;
  if (Number(y) < first || Number(y) > last) p.seniorDeduction.amount.v = null;

  // RMD: required beginning age and the Uniform Lifetime Table (not year-specific).
  const rmd = payroll.allYears.rmd;
  p.rmd = {
    startAge: leaf(rmd.startAge.v.born1951Through1958, rmd.startAge, 'born 1951–1959'),
    startAgeBorn1960Plus: leaf(rmd.startAge.v.born1960OrLater, rmd.startAge, 'born 1960 or later'),
    uniformLifetimeTable: rmd.uniformLifetimeTable,
  };

  // IRMAA: this year's income sets the premium two years later. Use the published table for that
  // premium year when it exists; otherwise the latest published table, labeled as an assumption.
  const premiumYear = String(Number(y) + 2);
  const src: Leaf = payroll[premiumYear]?.irmaa ?? payroll['2027'].irmaa;
  p.irmaaLookahead = {
    tiers: {
      v: (src.v as any).tiers, src: src.src, url: src.url, verified: src.verified === true,
      ...(payroll[premiumYear] ? {} : { assumption: `Premium year ${premiumYear} is not published; the 2027 CMS table is used unchanged` }),
    },
  };

  // MACRS percentage tables (Pub. 946 Appendix A) and bonus depreciation percentages.
  const mm = macrs._meta ?? {};
  const msrc = { src: 'IRS Pub. 946 (2025), Appendix A, Tables A-1, A-6, A-7a', url: 'https://www.irs.gov/pub/irs-pdf/p946.pdf', verified: true };
  p.macrs = { halfYear: { v: macrs.halfYear, ...msrc }, residential27_5: { v: macrs.residential27_5, ...msrc }, nonresidential39: { v: macrs.nonresidential39, ...msrc } };
  const oldPct: Record<string, string> = { '2025': '0.40', '2026': '0.20', '2027': '0' };
  p.bonus.pctAcquiredAfterJan192025 = leaf('1.00', p.bonus.rule, 'property acquired after January 19, 2025');
  p.bonus.pctAcquiredBefore = leaf(oldPct[y], p.bonus.rule, 'property acquired on or before January 19, 2025');

  // States (Kansas and Missouri). 2027 uses the 2026 state values, labeled as an assumption.
  const sy = states.KS[y] ? y : '2026';
  p.states = {};
  for (const st of ['KS', 'MO']) {
    const node = structuredClone(states[st][sy]);
    if (sy !== y) (function mark(n: any) { if (n && typeof n === 'object') { if ('v' in n && 'src' in n) n.assumption = `${y} state law not published; ${sy} values used`; else Object.values(n).forEach(mark); } })(node);
    p.states[st] = node;
  }
  p.states.MO.businessIncomeDeduction.pct = leaf('0.20', p.states.MO.businessIncomeDeduction.rule, 'deduction percentage');

  mkdirSync(join(here, y), { recursive: true });
  writeFileSync(join(here, y, 'params.json'), JSON.stringify({ year: Number(y), builtFrom: ['research/fed-income.json', 'research/fed-payroll-retirement.json'], params: p }, null, 1) + '\n');
  console.log(`wrote ${y}/params.json`);
}
