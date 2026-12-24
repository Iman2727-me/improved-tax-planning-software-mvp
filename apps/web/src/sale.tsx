/**
 * Sale decision: lump sum vs. installment, compared on the after-tax cash the client keeps,
 * not on tax alone. Every tax figure comes from the engine (each case is a full projection).
 * The reinvestment return, discount rate and default risk are the preparer's assumptions.
 */
import { useMemo, useState } from 'react';
import { projectHousehold, val, type BusinessSale, type Change, type Household } from '@taxplan/engine';
import { lawFor } from '@taxplan/law';

export interface SaleTerms { down: number; years: number; ratePct: number; assetSale: boolean; ordinary: number }
export interface SaleAssumptions { reinvestPct: number; discountPct: number; defaultPct: number }
interface Case { label: string; cash: number[]; tax: number[]; net: number[]; totalCash: number; totalTax: number; totalNet: number; endValue: number; pv: number }
export interface SaleAnalysis { years: number[]; lump: Case; inst: Case; better: 'lump' | 'inst'; diffEnd: number; diffPv: number }

const m = (n: number) => `$${Math.round(Math.abs(n)).toLocaleString('en-US')}`;
export const saleObject = (s: BusinessSale, method: 'lump' | 'installment', t: SaleTerms): BusinessSale => ({ ...s, method, downPayment: t.down, noteYears: t.years, noteRate: String(t.ratePct / 100), assetSaleElection: t.assetSale, recapture: t.assetSale ? t.ordinary : 0 });
export const saleChange = (s: BusinessSale, method: 'lump' | 'installment', t: SaleTerms): Change => ({
  id: `sale-${method}-${Date.now().toString(36)}`, lever: 'sale', op: 'set', path: `sales[${s.id}]`, fromYear: s.saleYear, value: saleObject(s, method, t),
  label: method === 'lump' ? `${s.description}: all cash at closing${t.assetSale ? ' (taxed as an asset sale)' : ''}` : `${s.description}: installment, ${m(t.down)} at closing, rest over ${t.years} years at ${t.ratePct}%${t.assetSale ? ' (taxed as an asset sale)' : ''}`,
});
export const termsName = (method: 'lump' | 'installment', t: SaleTerms) => (method === 'lump' ? 'Lump sum at closing' : `Installment: ${m(t.down)} down, ${t.years} yrs at ${t.ratePct}%`);

/** Other changes in the option are kept; only the sale terms differ between the two cases. */
export function analyzeSale(h: Household, others: Change[], s: BusinessSale, t: SaleTerms, a: SaleAssumptions): SaleAnalysis {
  const count = Math.max(1, t.years) + 1 + (s.saleYear - h.planYear);
  const run = (extra: Change[]) => projectHousehold(h, lawFor, { id: 'sale', name: 'sale', changes: [...others.filter((c) => c.path !== `sales[${s.id}]`), ...extra] }, { count });
  const none = run([{ id: 'x', label: '', op: 'remove', path: `sales[${s.id}]`, fromYear: h.planYear }]);
  const price = Number(s.sellingPrice), exp = Number(s.sellingExpenses ?? 0);
  const r = a.reinvestPct / 100, k = a.discountPct / 100, d = a.defaultPct / 100;
  const build = (label: string, method: 'lump' | 'installment'): Case => {
    const p = run([saleChange(s, method, t)]);
    const cash: number[] = [], tax: number[] = [], net: number[] = [];
    p.results.forEach((res, i) => {
      const n = res.year - s.saleYear;
      let c = 0;
      if (n >= 0) {
        const principal = val(res, `sale[${s.id}].payments`).toNumber();
        const interest = val(res, `sale[${s.id}].interestIncome`).toNumber();
        // Payments after closing depend on the buyer: weight them by the chance the buyer is still paying.
        c = (principal + interest) * (n === 0 ? 1 : Math.pow(1 - d, n)) - (n === 0 ? exp : 0);
      }
      const tx = val(res, 'plan.totalTax').toNumber() - val(none.results[i]!, 'plan.totalTax').toNumber();
      cash.push(c); tax.push(tx); net.push(c - tx);
    });
    const N = net.length - 1;
    return { label, cash, tax, net, totalCash: cash.reduce((x, y) => x + y, 0), totalTax: tax.reduce((x, y) => x + y, 0), totalNet: net.reduce((x, y) => x + y, 0),
      endValue: net.reduce((acc, x, i) => acc + x * Math.pow(1 + r, N - i), 0), pv: net.reduce((acc, x, i) => acc + x / Math.pow(1 + k, i), 0) };
  };
  const lump = build('Lump sum at closing', 'lump');
  const inst = build('Installment sale', 'installment');
  void price;
  return { years: none.years, lump, inst, better: lump.endValue >= inst.endValue ? 'lump' : 'inst', diffEnd: Math.abs(lump.endValue - inst.endValue), diffPv: Math.abs(lump.pv - inst.pv) };
}

export function saleConclusion(a: SaleAnalysis, asm: SaleAssumptions): string {
  const last = a.years[a.years.length - 1];
  const w = a.better === 'lump' ? a.lump : a.inst, l = a.better === 'lump' ? a.inst : a.lump;
  const taxNote = a.inst.totalTax > a.lump.totalTax
    ? `The installment sale costs ${m(a.inst.totalTax - a.lump.totalTax)} more tax in total, because the note interest is taxed as ordinary income`
    : `The installment sale costs ${m(a.lump.totalTax - a.inst.totalTax)} less tax in total`;
  return `${w.label} leaves about ${m(a.diffEnd)} more after tax by the end of ${last} (${m(w.endValue)} vs. ${m(l.endValue)}), assuming cash on hand earns ${asm.reinvestPct}% a year after tax${asm.defaultPct > 0 ? ` and a ${asm.defaultPct}% chance each year that the buyer stops paying` : ' and the buyer pays in full'}. ${taxNote}. The installment sale mostly moves tax to later years; it does not remove it.`;
}

export function SaleCard({ h, sale, others, activeName, onCreate }: { h: Household; sale: BusinessSale; others: Change[]; activeName: string; onCreate: (opts: Array<{ name: string; changes: Change[] }>) => void }) {
  const [t, setT] = useState<SaleTerms>({ down: Number(sale.downPayment ?? 0), years: sale.noteYears ?? 5, ratePct: Math.round(Number(sale.noteRate ?? 0.06) * 10000) / 100, assetSale: !!sale.assetSaleElection, ordinary: Number(sale.recapture ?? 0) });
  const [a, setA] = useState<SaleAssumptions>({ reinvestPct: 4, discountPct: 4, defaultPct: 0 });
  const ok = t.years >= 1 && t.years <= 9 && t.down >= 0 && t.down <= Number(sale.sellingPrice) && t.ratePct >= 0;
  const an = useMemo(() => { try { return ok ? analyzeSale(h, others, sale, t, a) : null; } catch { return null; } }, [h, others, sale, t, a, ok]);
  const num = (label: string, value: number, set: (n: number) => void, suffix = '', help = '') => (
    <label title={help}>{label}<div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><input type="number" value={value} onChange={(e) => set(e.target.value === '' ? 0 : Number(e.target.value))} />{suffix && <span>{suffix}</span>}</div></label>);
  const row = (label: string, f: (c: Case) => number, strong = false, lowerIsBetter = false) => an && <tr className={strong ? 'strong' : ''}><td>{label}</td><td>{m(f(an.lump))}</td><td>{m(f(an.inst))}</td><td className={f(an.inst) === f(an.lump) ? '' : (f(an.inst) > f(an.lump)) !== lowerIsBetter ? 'good' : 'bad'}>{f(an.inst) - f(an.lump) >= 0 ? '+' : '−'}{m(f(an.inst) - f(an.lump))}</td></tr>;
  return (<div className="card callout">
    <div className="stepno">The client’s question · {sale.description}</div>
    <h3 style={{ marginBottom: 4 }}>Lump sum or installment sale: which leaves more after tax?</h3>
    <p className="muted" style={{ marginTop: 0 }}>Selling price {m(Number(sale.sellingPrice))}, basis {m(Number(sale.basis))}, selling expenses {m(Number(sale.sellingExpenses ?? 0))}. You are viewing “{activeName}”, which is {sale.method === 'lump' ? 'a lump sum' : 'an installment sale'}. The comparison below always shows both.</p>
    <div className="fields">
      {num('Cash at closing (installment)', t.down, (n) => setT({ ...t, down: n }), '$')}
      {num('Years of payments after closing', t.years, (n) => setT({ ...t, years: Math.round(n) }))}
      {num('Interest rate on the note', t.ratePct, (n) => setT({ ...t, ratePct: n }), '%', 'Enter 6 for 6%')}
      {num('After-tax return on cash in hand', a.reinvestPct, (n) => setA({ ...a, reinvestPct: n }), '%', 'What the client earns, after tax, on money once received')}
      {num('Discount rate for present value', a.discountPct, (n) => setA({ ...a, discountPct: n }), '%')}
      {num('Chance each year the buyer stops paying', a.defaultPct, (n) => setA({ ...a, defaultPct: n }), '%', 'Applied to every payment after closing')}
    </div>
    <div className="fields">
      <label><input type="checkbox" style={{ width: 'auto' }} checked={t.assetSale} onChange={(e) => setT({ ...t, assetSale: e.target.checked })} /> Stock sale taxed as an asset sale (338(h)(10), 336(e) or F-reorganization)</label>
      {t.assetSale && num('Part of the gain taxed as ordinary income (recapture, inventory, receivables)', t.ordinary, (n) => setT({ ...t, ordinary: n }), '$', 'Taxed in the year of sale even on the installment method')}
    </div>
    {!ok && <div className="flag error">Check the terms: years must be 1 to 9, and cash at closing cannot exceed the price.</div>}
    {an && <>
      <div className="why" style={{ marginTop: 6 }}><b>Answer under these assumptions:</b> {saleConclusion(an, a)}</div>
      <div style={{ overflow: 'auto', marginTop: 10 }}><table><thead><tr><th>{an.years[0]}–{an.years[an.years.length - 1]}</th><th>Lump sum</th><th>Installment</th><th>Installment vs. lump</th></tr></thead><tbody>
        {row(`Cash received (price and note interest${a.defaultPct > 0 ? ', weighted for default risk' : ''}, less selling expenses)`, (c) => c.totalCash)}
        {row('Tax caused by the sale, all years (federal and state)', (c) => c.totalTax, false, true)}
        {row('After-tax cash kept', (c) => c.totalNet, true)}
        {row(`Value at the end of ${an.years[an.years.length - 1]} with cash reinvested`, (c) => c.endValue, true)}
        {row(`Present value at ${a.discountPct}%`, (c) => c.pv)}
      </tbody></table></div>
      <details className="about" style={{ marginTop: 8 }}><summary>Year by year</summary><div style={{ overflow: 'auto' }}><table><thead><tr><th>Year</th><th>Lump: cash</th><th>Lump: tax</th><th>Installment: cash</th><th>Installment: tax</th></tr></thead><tbody>
        {an.years.map((y, i) => <tr key={y}><td>{y}</td><td>{m(an.lump.cash[i]!)}</td><td>{m(an.lump.tax[i]!)}</td><td>{m(an.inst.cash[i]!)}</td><td>{m(an.inst.tax[i]!)}</td></tr>)}
      </tbody></table></div></details>
      <p className="muted small" style={{ marginBottom: 8 }}>“Tax caused by the sale” is the client’s total tax with the sale minus total tax without it, each year, from the full return. Not included: any return the buyer’s note security provides, state tax on reinvestment income, and estate planning effects. See Warnings for the rules checked and the assumptions made.</p>
      <div className="noprint" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button className="btn primary" onClick={() => onCreate([{ name: termsName('lump', t), changes: [saleChange(sale, 'lump', t)] }, { name: termsName('installment', t), changes: [saleChange(sale, 'installment', t)] }])}>Create both as options to compare</button>
      </div>
    </>}
  </div>);
}
