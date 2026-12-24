/**
 * Command line: print any demo household's results, and the trace behind any line.
 *   npm run tax -- list
 *   npm run tax -- show <household> [--year 2026] [--all] [--trace <nodeId>] [--depth 4]
 */
import { computeYear, traceTree, type TraceNode } from './index.ts';

const KEY_LINES = [
  'f1040.wages', 'f1040.taxableInterest', 'f1040.ordinaryDividends', 'f1040.iraTaxable', 'f1040.pensionsTaxable', 'f1040.ssTaxable', 'f1040.capitalGain',
  'sch1.schC', 'sch1.schE', 'f1040.totalIncome', 'f1040.adjustments', 'f1040.agi', 'f1040.standardOrItemized', 'sch1A.total', 'qbi.tiBefore',
  'qbi.componentTotal', 'qbi.incomeLimit', 'qbi.deduction', 'f1040.taxableIncome', 'f1040.tax', 'amt.tax', 'f1040.nonrefundableCredits',
  'sch2.seTax', 'f8959.tax', 'niit.tax', 'f1040.totalTax', 'f1040.totalPayments', 'f1040.balanceDue', 'plan.entityPayrollTax', 'plan.stateTax', 'plan.totalTax', 'irmaa.annual',
];

async function main() {
  const [cmd, id, ...rest] = process.argv.slice(2);
  const { DEEP_HOUSEHOLDS, householdById } = await import('@taxplan/demo');
  const { lawFor } = await import('@taxplan/law');
  if (!cmd || cmd === 'list') {
    for (const h of DEEP_HOUSEHOLDS) console.log(`${h.id.padEnd(12)} ${h.name} — ${h.question}`);
    return;
  }
  if (cmd !== 'show' || !id) { console.error('Usage: npm run tax -- show <household> [--year N] [--all] [--trace <node>] [--depth N]'); process.exit(1); }
  const h = householdById(id);
  if (!h) { console.error(`No household "${id}". Try: npm run tax -- list`); process.exit(1); }
  const arg = (name: string) => { const i = rest.indexOf(`--${name}`); return i >= 0 ? rest[i + 1] : undefined; };
  const year = Number(arg('year') ?? h.planYear);
  const facts = h.years[year];
  if (!facts) { console.error(`No facts for ${year}. Years: ${Object.keys(h.years).join(', ')}`); process.exit(1); }
  const r = computeYear(facts, lawFor(year, { inflation: h.projection?.inflation }));
  const trace = arg('trace');
  if (trace) { console.log(traceTree(r.nodes, trace, Number(arg('depth') ?? 4))); return; }
  console.log(`${h.name} — tax year ${year}\n${h.question}\n`);
  const show = (n: TraceNode) => console.log(`${(n.error ? 'ERROR' : Number(n.value).toLocaleString('en-US')).padStart(14)}  ${n.label}${n.override ? ' [OVERRIDDEN]' : ''}  <${n.id}>`);
  if (rest.includes('--all')) Object.values(r.nodes).filter((n) => n.kind === 'calc').forEach(show);
  else KEY_LINES.forEach((k) => r.nodes[k] && show(r.nodes[k]!));
  if (r.flags.length) { console.log('\nFlags:'); r.flags.forEach((f) => console.log(`  [${f.level}] ${f.message}`)); }
  if (r.closing.length) { console.log('\nCarryforwards and balances to next year:'); r.closing.forEach((a) => console.log(`  ${a.kind.padEnd(16)} ${String(a.activityId ?? '').padEnd(12)} ${a.amount}${a.qbi !== undefined ? ` (QBI part ${a.qbi})` : ''}  from ${a.originYear}`)); }
}
main();
