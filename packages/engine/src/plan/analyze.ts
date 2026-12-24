/** Comparison, "what drove the difference", and single-lever optimization. */
import { D, Decimal } from '../decimal.ts';
import { val, type YearResult } from '../compute.ts';
import type { TraceNode } from '../graph.ts';
import type { Household } from './household.ts';
import { projectHousehold, type LawProvider } from './project.ts';
import type { Scenario } from './scenario.ts';

export interface LineDiff { id: string; label: string; form?: string; kind: TraceNode['kind']; a: string; b: string; delta: string }

/** Every node whose value differs between two results of the same year. */
export function diffResults(a: YearResult, b: YearResult): LineDiff[] {
  const out: LineDiff[] = [];
  const ids = new Set([...Object.keys(a.nodes), ...Object.keys(b.nodes)]);
  for (const id of ids) {
    const na = a.nodes[id], nb = b.nodes[id];
    const n = nb ?? na!;
    if (n.kind === 'law' && n.unit === 'count') continue;
    const va = na && !na.error && na.value !== '' ? D(na.value) : D(0);
    const vb = nb && !nb.error && nb.value !== '' ? D(nb.value) : D(0);
    if (!va.eq(vb)) out.push({ id, label: n.label, form: n.form, kind: n.kind, a: va.toString(), b: vb.toString(), delta: vb.minus(va).toString() });
  }
  return out.sort((x, y) => D(y.delta).abs().cmp(D(x.delta).abs()));
}

const DRIVER_LINES: Array<[string, string]> = [
  ['f1040.wages', 'W-2 wages'], ['sch1.schE', 'Business and rental income (Schedule E)'], ['sch1.schC', 'Sole proprietor income'],
  ['f1040.capitalGain', 'Capital gains'], ['f1040.iraTaxable', 'Taxable IRA income'], ['f1040.ssTaxable', 'Taxable Social Security'],
  ['f1040.agi', 'Adjusted gross income'], ['f1040.standardOrItemized', 'Standard or itemized deductions'], ['qbi.deduction', 'QBI deduction'],
  ['f1040.taxableIncome', 'Taxable income'], ['f1040.tax', 'Income tax'], ['amt.tax', 'Alternative minimum tax'], ['sch2.seTax', 'Self-employment tax'],
  ['niit.tax', 'Net investment income tax'], ['f8959.tax', 'Additional Medicare Tax'], ['f1040.nonrefundableCredits', 'Credits'],
  ['f1040.totalTax', 'Federal tax'], ['plan.entityPayrollTax', 'Payroll tax on officer salary'], ['plan.stateTax', 'State income tax'],
  ['plan.entityLevelTax', 'State entity-level tax (PTET)'], ['plan.totalTax', 'Total tax cost'], ['irmaa.annual', 'Medicare surcharge (two years later)'],
];

export interface DriverExplanation { inputsChanged: LineDiff[]; steps: Array<{ id: string; label: string; a: string; b: string; delta: string }>; summary: string }

/** Plain-language account of why scenario B's tax differs from A's, built from the two traces. */
export function explainDifference(a: YearResult, b: YearResult): DriverExplanation {
  const diffs = diffResults(a, b);
  const inputsChanged = diffs.filter((d) => d.kind === 'input');
  const steps = DRIVER_LINES.map(([id, label]) => ({ id, label, a: val(a, id).toString(), b: val(b, id).toString(), delta: val(b, id).minus(val(a, id)).toString() })).filter((s) => !D(s.delta).isZero());
  const total = val(b, 'plan.totalTax').minus(val(a, 'plan.totalTax'));
  const money = (x: Decimal) => `$${x.abs().toDecimalPlaces(0).toNumber().toLocaleString('en-US')}`;
  const parts = steps.filter((s) => ['f1040.totalTax', 'plan.entityPayrollTax', 'plan.stateTax', 'plan.entityLevelTax'].includes(s.id))
    .map((s) => `${s.label.toLowerCase()} ${D(s.delta).gt(0) ? 'rises' : 'falls'} ${money(D(s.delta))}`);
  const summary = total.isZero() ? 'The total tax is the same as doing nothing.'
    : `Why: ${parts.length ? parts.join(', ') : 'the pieces offset each other'}. Net: ${money(total)} ${total.gt(0) ? 'more' : 'less'} tax.`;
  return { inputsChanged, steps, summary };
}

export interface CurvePoint { x: number; objective: string; parts: Record<string, string> }
export interface OptimizeResult { path: string; year: number; points: CurvePoint[]; best: CurvePoint; current?: CurvePoint }

/**
 * Sweep one input across a range and report the objective at each point (default: total tax cost).
 * The preparer sets the range (e.g. the reasonable-compensation range); the curve is returned, not just the minimum.
 */
export function optimizeLever(h: Household, law: LawProvider, scenario: Scenario | undefined, o: {
  path: string; min: number; max: number; step: number; year?: number; objective?: string; partNodes?: string[]; currentValue?: number;
}): OptimizeResult {
  const year = o.year ?? h.planYear;
  const objective = o.objective ?? 'plan.totalTax';
  const partNodes = o.partNodes ?? ['f1040.totalTax', 'plan.entityPayrollTax', 'plan.stateTax', 'plan.entityLevelTax', 'qbi.deduction'];
  const evalAt = (x: number): CurvePoint => {
    const sc: Scenario = { id: 'sweep', name: 'sweep', changes: [...(scenario?.changes ?? []), { id: 'sweep', label: 'sweep', path: o.path, op: 'set', value: x, year }] };
    const r = projectHousehold(h, law, sc, { startYear: year, count: 1 }).results[0]!;
    return { x, objective: val(r, objective).toString(), parts: Object.fromEntries(partNodes.map((n) => [n, val(r, n).toString()])) };
  };
  const points: CurvePoint[] = [];
  for (let x = o.min; x <= o.max + 1e-9; x += o.step) points.push(evalAt(Math.round(x)));
  const best = points.reduce((m, p) => (D(p.objective).lt(m.objective) ? p : m), points[0]!);
  return { path: o.path, year, points, best, current: o.currentValue !== undefined ? evalAt(o.currentValue) : undefined };
}
