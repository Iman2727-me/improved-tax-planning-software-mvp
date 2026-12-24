/**
 * Estimated payments: one computation used everywhere (card, bottom line, client report).
 * Federal and state, counting withholding and estimates already paid or scheduled, with the
 * annualized income installment method (Form 2210 Schedule AI, simplified) for income that lands late in the year.
 */
import { projectHousehold, val, type Change, type Household, type YearFacts, type YearResult } from '@taxplan/engine';
import { lawFor } from '@taxplan/law';
import { Num, v } from './ui.tsx';

const m = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
export const DUE = (y: number) => [`April 15, ${y}`, `June 15, ${y}`, `September 15, ${y}`, `January 15, ${y + 1}`];

export interface PayGuide {
  required: number; paid: number; stillSafeHarbor: number; balanceDue: number;
  states: Array<{ st: string; name: string; tax: number; required: number; paid: number; stillSafeHarbor: number; balanceDue: number }>;
}
/** The single source for payment guidance. "Paid" always includes withholding and every estimate already entered. */
export function payGuide(r: YearResult): PayGuide {
  const paid = v(r, 'f1040.withholding') + v(r, 'f1040.estimatedPayments');
  const required = v(r, 'est.requiredAnnualPayment');
  return {
    required, paid, stillSafeHarbor: Math.max(0, required - paid), balanceDue: v(r, 'f1040.balanceDue'),
    states: ['KS', 'MO'].filter((st) => r.nodes[`st[${st}].tax`]).map((st) => ({ st, name: st === 'KS' ? 'Kansas' : 'Missouri', tax: v(r, `st[${st}].tax`), required: v(r, `st[${st}].safeHarbor`), paid: v(r, `st[${st}].paid`), stillSafeHarbor: v(r, `st[${st}].estShortfall`), balanceDue: v(r, `st[${st}].balanceDue`) })),
  };
}
export function payGuideText(r: YearResult): string[] {
  const g = payGuide(r);
  const out = [g.stillSafeHarbor > 0
    ? `Federal: pay ${m(g.stillSafeHarbor)} more by ${DUE(r.year)[3]} to avoid an underpayment penalty (required ${m(g.required)}, already paid or scheduled ${m(g.paid)}).`
    : `Federal: no further estimated payment is needed to avoid a penalty (required ${m(g.required)}, already paid or scheduled ${m(g.paid)}).`,
  g.balanceDue > 0 ? `Federal: ${m(g.balanceDue)} will still be due with the return on April 15, ${r.year + 1}. Paying it by ${DUE(r.year)[3]} instead means nothing is owed in April.` : `Federal: a refund of ${m(-g.balanceDue)} is expected.`];
  for (const s of g.states) out.push(s.stillSafeHarbor > 0
    ? `${s.name}: pay ${m(s.stillSafeHarbor)} more by ${DUE(r.year)[3]} to avoid a penalty; ${s.balanceDue > 0 ? `${m(s.balanceDue)} in total will be due for the year.` : ''}`
    : `${s.name}: no further estimated payment is needed to avoid a penalty (required ${m(s.required)}, paid ${m(s.paid)}). ${s.balanceDue > 0 ? `${m(s.balanceDue)} will be due with the return on April 15, ${r.year + 1}.` : `A refund of ${m(-s.balanceDue)} is expected.`}`);
  return out;
}

export function PaymentsCard({ h, r, facts, name, changes, baseYearRefund, onEdit, onSetEstimates }: {
  h: Household; r: YearResult; facts: YearFacts; name: string; changes: Change[]; baseYearRefund: number;
  onEdit: (path: string, value: number, label: string) => void; onSetEstimates: (q: number[], label: string) => void;
}) {
  const g = payGuide(r);
  const est = [0, 1, 2, 3].map((i) => Number(facts.payments?.fedEstimates?.[i] ?? 0));
  const applied = Number(facts.payments?.priorYearOverpaymentApplied ?? 0);
  const sale = (facts.sales ?? []).find((s) => s.saleYear === r.year);
  // Annualized method (simplified): the sale closes late in the year, so the first three installments are figured without it.
  let ai: null | { rows: Array<{ due: string; regular: number; annual: number; required: number; paid: number }>; taxNoSale: number } = null;
  if (sale) {
    try {
      const none = projectHousehold(h, lawFor, { id: 'ai', name: 'ai', changes: [...changes.filter((c) => c.path !== `sales[${sale.id}]`), { id: 'x', label: '', op: 'remove', path: `sales[${sale.id}]`, fromYear: h.planYear }] }, { count: 1 }).results[0]!;
      const t0 = val(none, 'f1040.totalTax').toNumber(), t1 = v(r, 'f1040.totalTax'), wh = v(r, 'f1040.withholding');
      const rows = [0, 1, 2, 3].map((i) => {
        const regular = g.required * (i + 1) / 4;
        const annual = i < 3 ? t0 * 0.225 * (i + 1) : t1 * 0.9;
        const paid = wh * (i + 1) / 4 + applied + est.slice(0, i + 1).reduce((a, x) => a + x, 0);
        return { due: DUE(r.year)[i]!, regular, annual, required: Math.min(regular, annual), paid };
      });
      ai = { rows, taxNoSale: t0 };
    } catch { ai = null; }
  }
  const setQ4 = (target: number, why: string) => { const q4 = Math.max(0, Math.ceil(est[3]! + target)); onSetEstimates([est[0]!, est[1]!, est[2]!, q4], `Federal Q4 estimate ${m(q4)} (${why})`); };
  return (<div className="card">
    <div className="stepno">Estimated payments for {r.year}</div>
    <h3 style={{ marginBottom: 6 }}>What to pay, and when</h3>
    <ul className="plainlist">{payGuideText(r).map((t, i) => <li key={i}>{t}</li>)}</ul>
    <div style={{ overflow: 'auto' }}><table><thead><tr><th /><th>Federal</th>{g.states.map((s) => <th key={s.st}>{s.name}</th>)}</tr></thead><tbody>
      <tr><td>Tax for the year</td><td><Num r={r} id="f1040.totalTax" scenarioName={name} /></td>{g.states.map((s) => <td key={s.st}><Num r={r} id={`st[${s.st}].tax`} scenarioName={name} /></td>)}</tr>
      <tr><td>Required during the year to avoid a penalty (safe harbor)</td><td><Num r={r} id="est.requiredAnnualPayment" scenarioName={name} /></td>{g.states.map((s) => <td key={s.st}><Num r={r} id={`st[${s.st}].safeHarbor`} scenarioName={name} /></td>)}</tr>
      <tr><td>Withholding</td><td><Num r={r} id="f1040.withholding" scenarioName={name} /></td>{g.states.map((s) => <td key={s.st} rowSpan={2} style={{ verticalAlign: 'middle' }}><Num r={r} id={`st[${s.st}].paid`} scenarioName={name} /></td>)}</tr>
      <tr><td>Estimates paid or scheduled{applied > 0 ? ' (including last year’s refund applied)' : ''}</td><td><Num r={r} id="f1040.estimatedPayments" scenarioName={name} /></td></tr>
      <tr className="strong"><td>Still to pay for safe harbor</td><td>{m(g.stillSafeHarbor)}</td>{g.states.map((s) => <td key={s.st}><Num r={r} id={`st[${s.st}].estShortfall`} scenarioName={name} /></td>)}</tr>
      <tr className="strong"><td>Balance due with the return (refund if negative)</td><td><Num r={r} id="f1040.balanceDue" scenarioName={name} /></td>{g.states.map((s) => <td key={s.st}><Num r={r} id={`st[${s.st}].balanceDue`} scenarioName={name} /></td>)}</tr>
    </tbody></table></div>
    <p className="muted small">Due dates, federal and both states: {DUE(r.year).join(', ')}. Safe harbor, federal: the smaller of 90% of this year’s tax and 100% of last year’s (110% when last year’s AGI was over $150,000). Kansas and Missouri: the smaller of 90% of this year’s tax and 100% of last year’s.</p>
    <div className="noprint" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '4px 0 10px' }}>
      <button className="btn small" disabled={g.stillSafeHarbor <= 0} title={g.stillSafeHarbor <= 0 ? 'Safe harbor is already met' : ''} onClick={() => setQ4(g.stillSafeHarbor, 'reach safe harbor')}>Add the safe-harbor amount to the Q4 estimate</button>
      <button className="btn small" disabled={g.balanceDue <= 0} title={g.balanceDue <= 0 ? 'Nothing is owed' : ''} onClick={() => setQ4(g.balanceDue, 'owe nothing in April')}>Add the full balance to the Q4 estimate</button>
    </div>
    {baseYearRefund > 0 && <div className="flag info">Last year’s return shows a refund of {m(baseYearRefund)}. {applied > 0 ? `${m(applied)} of it is applied to ${r.year} estimated tax and is counted above.` : `It is treated as refunded to the client, so it is not counted as a ${r.year} payment.`}
      <span className="noprint"> <button className="btn small" onClick={() => onEdit('payments.priorYearOverpaymentApplied', applied > 0 ? 0 : baseYearRefund, applied > 0 ? 'Last year’s refund: refunded to the client' : `Last year’s refund of ${m(baseYearRefund)} applied to ${r.year} estimates`)}>{applied > 0 ? 'Treat it as refunded instead' : `Apply it to ${r.year} instead`}</button></span></div>}
    {ai && <details className="about" open><summary>Annualized income method: this year’s sale closes late in the year</summary>
      <p className="muted small" style={{ margin: '6px 0' }}>Under the regular method, a quarter of the year’s required payment is due each quarter, even though the sale had not happened yet. The annualized income installment method (Form 2210 Schedule AI) bases each installment on income received so far. Simplified here: the sale is treated as received in the last period and all other income as earned evenly. Each quarter’s requirement is the smaller of the two methods.</p>
      <div style={{ overflow: 'auto' }}><table><thead><tr><th>Due</th><th>Regular method, cumulative</th><th>Annualized, cumulative</th><th>Required, cumulative</th><th>Paid by then</th><th>Short (over)</th></tr></thead><tbody>
        {ai.rows.map((x) => <tr key={x.due}><td>{x.due}</td><td>{m(x.regular)}</td><td>{m(x.annual)}</td><td>{m(x.required)}</td><td>{m(x.paid)}</td><td className={x.required - x.paid > 0 ? 'bad' : 'good'}>{x.required - x.paid > 0 ? m(x.required - x.paid) : `(${m(x.paid - x.required)})`}</td></tr>)}
      </tbody></table></div>
      <p className="muted small">Tax without the sale: {m(ai.taxNoSale)}. Withholding is counted evenly through the year, as the law treats it. A full Schedule AI uses actual income by period; this version is a planning estimate.</p>
    </details>}
  </div>);
}
