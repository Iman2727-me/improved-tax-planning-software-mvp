/**
 * One call computes a household-year: builds the graph, evaluates every node, and returns values,
 * traces and closing carryforwards. The same function serves the base year "as filed", every
 * scenario and every projected year.
 */
import { Decimal, D, ZERO } from './decimal.ts';
import { Graph, templateOf, UnverifiedLawError, type GraphOptions, type TraceNode } from './graph.ts';
import type { LawYear } from './law.ts';
import type { AttrRow, YearFacts } from './types.ts';
import { makeCtx, type Ctx } from './federal/ctx.ts';
import { defineEntities, defineActivityShares } from './federal/entities.ts';
import { defineLosses } from './federal/losses.ts';
import { defineIncome } from './federal/income.ts';
import { defineDeductions } from './federal/deductions.ts';
import { defineQbi } from './federal/qbi.ts';
import { defineTax } from './federal/tax.ts';
import { defineLedger, closingAttributes } from './federal/ledger.ts';
import { defineDepreciation } from './federal/depreciation.ts';
import { defineStates } from './state/index.ts';

export interface Flag { level: 'info' | 'warn' | 'error'; code: string; message: string; nodeId?: string }

export interface YearResult {
  year: number;
  /** Every evaluated node: computed, input and law. */
  nodes: Record<string, TraceNode>;
  closing: AttrRow[];
  flags: Flag[];
  /** Node templates defined and evaluated, for coverage tracking. */
  coverage: { defined: string[]; evaluated: string[] };
}

export function buildGraph(facts: YearFacts, law: LawYear, opts: GraphOptions = {}): { g: Graph; c: Ctx } {
  const c = makeCtx(facts);
  const builder = (g: Graph) => {
    defineEntities(g, c);
    defineActivityShares(g, c);
    defineDepreciation(g, c);
    defineLosses(g, c);
    defineIncome(g, c);
    defineDeductions(g, c);
    defineQbi(g, c);
    defineTax(g, c);
    defineStates(g, c);
    defineLedger(g, c);
  };
  const g = new Graph(facts, law, opts, builder);
  builder(g);
  return { g, c };
}

export function computeYear(facts: YearFacts, law: LawYear, opts: GraphOptions = {}): YearResult {
  const { g, c } = buildGraph(facts, law, opts);
  g.evaluateAll();
  const nodes = g.snapshot();
  const flags: Flag[] = [];
  for (const n of Object.values(nodes)) {
    if (n.error) {
      const unverified = n.error.startsWith('Unverified law');
      flags.push({ level: 'error', code: unverified ? 'UNVERIFIED_LAW' : 'CALC_ERROR', message: `${n.label}: ${n.error}`, nodeId: n.id });
    }
    if (n.override) flags.push({ level: 'info', code: 'OVERRIDE', message: `${n.label} is overridden (${n.override.value}; computed ${n.computed}). Reason: ${n.override.reason}`, nodeId: n.id });
  }
  for (const nm of facts.notModeled ?? []) flags.push({ level: 'warn', code: 'NOT_MODELED', message: `Not modeled: ${nm.item}${nm.detail ? ` — ${nm.detail}` : ''}` });
  for (const e of c.externals) flags.push({ level: 'info', code: 'EXTERNAL_K1', message: `${e.name}: K-1 amounts are inputs from a third-party entity, not computed here.` });
  for (const p of c.filers) {
    const short = nodes[`ira[${p.id}].rmdShortfall`];
    if (short && !short.error && D(short.value).gt(0)) flags.push({ level: 'warn', code: 'RMD_SHORTFALL', message: `${p.name} has not taken the full required minimum distribution (short by ${short.value}).`, nodeId: short.id });
  }
  const usd = (x: Decimal) => `$${x.toDecimalPlaces(0).toNumber().toLocaleString('en-US')}`;
  for (const s of facts.sales ?? []) {
    if (s.saleYear !== facts.year) continue;
    const note = D(s.sellingPrice).minus(D(s.downPayment ?? 0));
    if (s.method === 'installment') {
      if (note.gt(5000000)) flags.push({ level: 'warn', code: 'SEC_453A', message: `${s.description}: the installment note of ${usd(note)} is over $5,000,000, so the IRC 453A interest charge on the deferred tax applies. That charge is NOT computed here.` });
      else flags.push({ level: 'info', code: 'SEC_453A_CHECKED', message: `${s.description}: checked the IRC 453A interest charge. The installment note of ${usd(note)} is not over $5,000,000, so no interest charge applies (assuming no other installment obligations arose this year).` });
      flags.push({ level: 'warn', code: 'AFR_NOT_CHECKED', message: `${s.description}: NOT checked: the note rate of ${D(s.noteRate ?? 0).times(100).toFixed(2)}% must be at least the applicable federal rate (AFR) for the month of sale, or part of each payment is recharacterized as interest (IRC 483, 1274). AFR tables are not in this build.` });
      flags.push({ level: 'info', code: 'ELECT_OUT', message: `${s.description}: the installment method applies unless the seller elects out on a timely filed return (IRC 453(d)). Electing out taxes the whole gain in ${s.saleYear}; compare with the lump-sum option.` });
    }
    if (s.niitExempt) flags.push({ level: 'warn', code: 'NIIT_ASSUMPTION', message: `${s.description}: ASSUMPTION: the gain is excluded from the 3.8% net investment income tax because the seller materially participates in the business (IRC 1411(c)(4)). If the seller is passive, the gain is subject to the tax. Interest on the note is subject to it either way.` });
    if (s.assetSaleElection) flags.push({ level: 'warn', code: 'ASSET_SALE', message: `${s.description}: modeled as a stock sale taxed as an asset sale (IRC 338(h)(10), 336(e) or an F-reorganization). ${usd(D(s.recapture ?? 0))} is taxed as ordinary income in the year of sale. NOT computed: the purchase price allocation by asset class, built-in gains tax, and state entity-level tax on the deemed sale.` });
    else flags.push({ level: 'info', code: 'STOCK_SALE', message: `${s.description}: modeled as a stock sale: the whole gain is capital gain and there is no depreciation recapture. If the buyer requires a 338(h)(10) or 336(e) election or an F-reorganization, use the asset-sale setting.` });
  }
  return {
    year: facts.year, nodes, flags,
    closing: closingAttributes(g, c),
    coverage: { defined: [...g.definedTemplates()], evaluated: [...g.evaluatedTemplates()] },
  };
}

/** Numeric value of a node in a result (zero when missing or errored). */
export function val(r: YearResult, id: string): Decimal {
  const n = r.nodes[id];
  if (!n || n.error || n.value === '') return ZERO;
  return D(n.value);
}
export { templateOf, UnverifiedLawError };
