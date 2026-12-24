/**
 * The return, form by form, in form line order. Entered amounts are editable in place (blue);
 * computed lines are clickable to see how they were calculated. An edit flows through every
 * form below it: entity return -> K-1 -> Form 1040 -> state return.
 */
import { Fragment, useEffect, useState } from 'react';
import { readPath, type Entity, type Household, type YearFacts, type YearResult } from '@taxplan/engine';
import { Num, fmt, v } from './ui.tsx';
import { DUE, payGuide } from './payments.tsx';

export type OnEdit = (path: string, value: number, label: string) => void;
export interface DetailRow { d: string; a: number }
export type Details = Record<string, DetailRow[]>;
export type SetDetail = (path: string, rows: DetailRow[] | null) => void;
export type OnAppend = (path: string, value: unknown, label: string) => void;
export type OnRemove = (path: string, label: string) => void;
export type OnText = (path: string, value: string) => void;

/** Standard sub-fields behind a field, by the last part of its path. The existing amount goes on the line marked '*'. */
const YTD = ['*Year-to-date actual', 'Estimate for the rest of the year', 'Adjustment'];
const TEMPLATES: Record<string, string[]> = {
  grossReceipts: ['*Year-to-date actual (books)', 'Estimate for the rest of the year', 'Accounts receivable or deferral adjustment'],
  cogs: ['*Purchases and materials', 'Subcontractors', 'Direct labor', 'Change in inventory'],
  otherExpenses: ['Accounting and legal', 'Advertising', 'Bank and merchant fees', 'Dues and subscriptions', 'Meals (50% deductible)', 'Office expense and supplies', 'Software', 'Telephone and internet', 'Travel', 'Utilities', 'Vehicle expense', '*Other'],
  taxes: ['State and local business taxes', 'Licenses and permits', 'Property taxes', '*Other taxes'],
  insurance: ['General liability', 'Workers’ compensation', 'Property', '*Other insurance'],
  employeeBenefits: ['Health insurance', 'Retirement plan match', '*Other benefits'],
  repairs: ['*Building', 'Equipment', 'Vehicles'],
  interest: ['*Loans and lines of credit', 'Mortgage', 'Other interest'],
  rent: ['*Building or office', 'Equipment'],
  charityCash: ['*Church or place of worship', 'Other public charities', 'Donor-advised fund'],
  medical: ['*Insurance premiums', 'Doctors and hospitals', 'Prescriptions', 'Long-term care'],
  realEstateTax: ['*Primary home', 'Second home or land'],
  distributions: ['*Distributions taken year to date', 'Planned for the rest of the year'],
};
function templateFor(path: string, label: string, current: number): DetailRow[] {
  const key = path.split('.').pop()!.replace(/\[.*$/, '');
  const names = TEMPLATES[key] ?? (/^\d+$/.test(key) ? ['*' + label] : YTD);
  return names.map((nm) => (nm.startsWith('*') ? { d: nm.slice(1), a: current } : { d: nm, a: 0 }));
}
interface Line { remove?: string; textPath?: string; note?: string; no?: string; label: string; node?: string; path?: string; plain?: number; strong?: boolean; indent?: boolean; head?: boolean; hideZero?: boolean }

function Cell({ facts, path, label, onEdit, edited, locked }: { facts: YearFacts; path: string; label: string; onEdit: OnEdit; edited: boolean; locked?: boolean }) {
  const cur = Number(readPath(facts, path) ?? 0);
  const show = (n: number) => (Number.isInteger(n) || Math.abs(n) >= 100 ? Math.round(n).toLocaleString('en-US') : String(n));
  const [txt, setTxt] = useState(show(cur));
  useEffect(() => setTxt(show(cur)), [cur]);
  const commit = () => { const n = Number(txt.replace(/[$,\s]/g, '')); if (!Number.isFinite(n)) { setTxt(show(cur)); return; } if (n !== cur) onEdit(path, n, label); else setTxt(show(cur)); };
  if (locked) return <span className="cell sum" title="This amount is the total of the detail lines below it">{show(cur)}</span>;
  return <input className={`cell ${edited ? 'edited' : ''}`} inputMode="decimal" value={txt} aria-label={label} title="Type your own estimate and press Enter. Everything below recalculates."
    onChange={(e) => setTxt(e.target.value)} onBlur={commit} onFocus={(e) => e.target.select()} onKeyDown={(e) => {
      if (e.key === 'Escape') { setTxt(show(cur)); return; }
      if (e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        // Spreadsheet-style entry: commit and move to the next (or previous) entry field.
        e.preventDefault();
        const all = [...document.querySelectorAll<HTMLInputElement>('.taxform input.cell')];
        const i = all.indexOf(e.currentTarget) + (e.key === 'ArrowUp' ? -1 : 1);
        e.currentTarget.blur();
        setTimeout(() => { const again = [...document.querySelectorAll<HTMLInputElement>('.taxform input.cell')]; again[Math.max(0, Math.min(again.length - 1, i))]?.focus(); }, 0);
      }
    }} />;
}

function TextCell({ facts, path, onText }: { facts: YearFacts; path: string; onText: OnText }) {
  const cur = String(readPath(facts, path) ?? '');
  const [txt, setTxt] = useState(cur);
  useEffect(() => setTxt(cur), [cur]);
  return <input className="tcell" value={txt} aria-label="Name" onChange={(e) => setTxt(e.target.value)} onBlur={() => { if (txt !== cur) onText(path, txt); }} onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }} />;
}

function DetailRows({ path, label, rows, facts, onEdit, setDetail }: { path: string; label: string; rows: DetailRow[]; facts: YearFacts; onEdit: OnEdit; setDetail: SetDetail }) {
  const save = (next: DetailRow[]) => { setDetail(path, next); const total = next.reduce((a, x) => a + (Number(x.a) || 0), 0); if (total !== Number(readPath(facts, path) ?? 0)) onEdit(path, total, label); };
  return (<>
    {rows.map((row, i) => (<tr key={i} className="detail"><td className="lno" /><td className="ind2"><input className="dtext" value={row.d} aria-label="Detail description" placeholder="Description" onChange={(e) => setDetail(path, rows.map((x, j) => (j === i ? { ...x, d: e.target.value } : x)))} /></td>
      <td><DetailAmt value={row.a} onCommit={(n) => save(rows.map((x, j) => (j === i ? { ...x, a: n } : x)))} /><button className="xbtn" title="Remove this line" onClick={() => save(rows.filter((_, j) => j !== i))}>×</button></td></tr>))}
    <tr className="detail"><td className="lno" /><td className="ind2"><button className="btn small" onClick={() => setDetail(path, [...rows, { d: '', a: 0 }])}>+ Add a line</button> <button className="btn small" onClick={() => setDetail(path, null)} title="Go back to a single amount; the total stays">Remove detail</button></td><td className="muted" style={{ fontSize: 12 }}>adds up to line above</td></tr>
  </>);
}
function DetailAmt({ value, onCommit }: { value: number; onCommit: (n: number) => void }) {
  const show = (n: number) => Math.round(n).toLocaleString('en-US');
  const [txt, setTxt] = useState(show(value));
  useEffect(() => setTxt(show(value)), [value]);
  return <input className="cell" inputMode="decimal" value={txt} aria-label="Detail amount" onChange={(e) => setTxt(e.target.value)} onFocus={(e) => e.target.select()}
    onBlur={() => { const n = Number(txt.replace(/[$,\s]/g, '')); if (Number.isFinite(n)) { if (n !== value) onCommit(n); else setTxt(show(value)); } else setTxt(show(value)); }} onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }} />;
}

function FormTable({ formId, title, sub, lines, r, facts, name, onEdit, edited, details, setDetail, base, hl, onRemove, onText }: { onRemove: OnRemove; onText: OnText; formId: string; title: string; sub?: string; lines: Line[]; r: YearResult; facts: YearFacts; name: string; onEdit: OnEdit; edited: Set<string>; details: Details; setDetail: SetDetail; base?: { r: YearResult; facts: YearFacts }; hl?: number }) {
  const was = (l: Line): { a: number; b: number } | null => {
    if (!base) return null;
    if (l.path !== undefined) return { a: Number(readPath(base.facts, l.path) ?? 0), b: Number(readPath(facts, l.path) ?? 0) };
    if (l.node) return { a: v(base.r, l.node), b: v(r, l.node) };
    return null;
  };
  return (<div className={`taxform ${base ? 'cmp' : ''}`}><div className="formhead"><b>{title}</b>{sub ? <span>{sub}</span> : null}</div>
    <table>{base ? <thead><tr><th /><th /><th>No changes</th><th>{name}</th><th>Change</th></tr></thead> : null}<tbody>{lines.map((l, i) => {
      if (l.head) return <tr key={i} className="fsec" id={`sec-${formId}-${i}`}><td colSpan={base ? 5 : 3}>{l.label}</td></tr>;
      const w = was(l); const dlt = w ? Math.round(w.b - w.a) : 0;
      if (l.hideZero && l.node && v(r, l.node) === 0) return null;
      if (l.node && !r.nodes[l.node] && l.path === undefined) return null;
      if (l.textPath !== undefined) return <tr key={i} className="docrow"><td className="lno">{l.no ?? ''}</td><td colSpan={base ? 4 : 2}><span className="muted" style={{ marginRight: 8 }}>{l.label}</span><TextCell facts={facts} path={l.textPath} onText={onText} />{l.remove ? <button className="xbtn noprint" title="Remove this document" onClick={() => onRemove(l.remove!, 'Removed a document')}>× remove</button> : null}</td></tr>;
      if (!l.node && l.path === undefined && l.plain === undefined) return <tr key={i}><td className="lno">{l.no ?? ''}</td><td colSpan={base ? 4 : 2}>{l.label}{l.note ? <div className="lnote">{l.note}</div> : null}</td></tr>;
      const det = l.path !== undefined ? details[l.path] : undefined;
      return (<Fragment key={i}><tr id={`ln-${formId}-${i}`} className={`${l.strong ? 'strong' : ''} ${hl === i ? 'hl' : ''} ${dlt !== 0 ? 'moved' : ''}`}><td className="lno">{l.no ?? ''}</td>
        <td className={l.indent ? 'ind' : ''}>{l.label}{l.note ? <div className="lnote">{l.note}</div> : null}{l.path !== undefined && !det ? <button className="dbtn noprint" title="Break this amount into detail lines that add up to it" onClick={() => setDetail(l.path!, templateFor(l.path!, l.label, Number(readPath(facts, l.path!) ?? 0)))}>+ detail</button> : null}</td>
        {base ? <td className="wascol">{w ? fmt(w.a, l.node ? r.nodes[l.node]?.unit : 'money') : ''}</td> : null}
        <td>{l.path !== undefined ? <Cell facts={facts} path={l.path} label={l.label} onEdit={onEdit} edited={edited.has(l.path)} locked={!!det} /> : l.node ? <Num r={r} id={l.node} scenarioName={name} /> : <span>{fmt(l.plain)}</span>}</td>
        {base ? <td className={`dcol ${dlt > 0 ? 'up' : dlt < 0 ? 'down' : ''}`}>{dlt === 0 || (l.node && r.nodes[l.node]?.unit !== 'money' && r.nodes[l.node]?.unit !== undefined) ? '' : `${dlt > 0 ? '+' : '−'}${Math.abs(dlt).toLocaleString('en-US')}`}</td> : null}</tr>
        {det && l.path !== undefined ? <DetailRows path={l.path} label={l.label} rows={det} facts={facts} onEdit={onEdit} setDetail={setDetail} /> : null}</Fragment>);
    })}</tbody></table></div>);
}

function entityLines(e: Entity, facts: YearFacts): { title: string; sub: string; lines: Line[] } {
  const p = `entities[${e.id}]`, pn = `${p}.pnl`, n = `ent[${e.id}]`;
  const who = (id: string) => facts.people.find((x) => x.id === id)?.name ?? id;
  const common: Line[] = [
    { no: '', label: 'Depreciation entered directly', path: `${pn}.depreciation`, indent: true },
  ];
  if (e.kind === 'scorp') return { title: `Form 1120-S — ${e.name}`, sub: 'U.S. Income Tax Return for an S Corporation', lines: [
    { head: true, label: 'Income' },
    { no: '1a', label: 'Gross receipts or sales', path: `${pn}.grossReceipts` }, { no: '1b', label: 'Returns and allowances', path: `${pn}.returns` }, { no: '2', label: 'Cost of goods sold', path: `${pn}.cogs` },
    { no: '5', label: 'Other income', path: `${pn}.otherIncome` }, { no: '6', label: 'Total income', node: `${n}.grossProfit`, strong: true },
    { head: true, label: 'Deductions' },
    { no: '7', label: 'Compensation of officers', node: `${n}.officerComp` },
    ...e.officers.flatMap((o): Line[] => [
      { label: `${who(o.id)}: salary`, path: `${p}.officers[${o.id}].wages`, indent: true },
      { label: `${who(o.id)}: health insurance paid by the company`, path: `${p}.officers[${o.id}].healthInsurance`, indent: true },
    ]),
    { no: '8', label: 'Salaries and wages (employees)', path: `${pn}.wages` }, { no: '9', label: 'Repairs and maintenance', path: `${pn}.repairs` }, { no: '11', label: 'Rents', path: `${pn}.rent` },
    { no: '12', label: 'Taxes and licenses', path: `${pn}.taxes` },
    { label: 'Payroll taxes on employee wages', path: `${pn}.payrollTaxes`, indent: true }, { label: 'Employer payroll taxes on officer salaries', node: `${n}.officerPayrollTax`, indent: true }, { label: 'State pass-through entity tax (PTET)', node: `${n}.ptetDeduction`, indent: true, hideZero: true },
    { no: '13', label: 'Interest', path: `${pn}.interest` }, { no: '14', label: 'Depreciation', node: `${n}.depreciation` }, ...common,
    { no: '17', label: 'Pension, profit-sharing plans', node: `${n}.retirement` },
    ...e.officers.flatMap((o): Line[] => [{ label: `${who(o.id)}: employer contribution requested`, path: `${p}.officers[${o.id}].employerRetirement`, indent: true }]),
    { no: '18', label: 'Employee benefit programs', path: `${pn}.employeeBenefits` }, { no: '19', label: 'Insurance', path: `${pn}.insurance` }, { no: '20', label: 'Other deductions', path: `${pn}.otherExpenses` },
    { no: '21', label: 'Total deductions', node: `${n}.totalDeductions`, strong: true }, { no: '22', label: 'Ordinary business income (loss)', node: `${n}.ordinaryIncome`, strong: true },
    { head: true, label: 'Schedule K and the owners’ K-1s' },
    { no: 'K-11', label: 'Section 179 deduction', node: `${n}.sec179` }, { label: 'Section 179 entered directly', path: `${pn}.sec179`, indent: true },
    { no: 'K-12a', label: 'Charitable contributions', path: `${pn}.charitable` },
    ...e.owners.filter((o) => o.inHousehold).flatMap((o): Line[] => [
      { no: 'K-1', label: `${who(o.id)}: share of ordinary income (box 1)`, node: `k1[${e.id}:${o.id}].ordinary` },
      { label: `${who(o.id)}: distributions (box 16D)`, path: `${p}.owners[${o.id}].distributions`, indent: true },
    ]),
    ...e.officers.flatMap((o): Line[] => [{ no: 'W-2', label: `${who(o.id)}: box 1 wages`, node: `off[${e.id}:${o.id}].box1` }, { label: `${who(o.id)}: 401(k) deferral requested`, path: `${p}.officers[${o.id}].deferral`, indent: true }, { label: `${who(o.id)}: federal income tax withheld`, path: `${p}.officers[${o.id}].fedWithholding`, indent: true }]),
    { no: '199A', label: 'W-2 wages for the QBI limit', node: `${n}.w2Wages` }, { no: '199A', label: 'UBIA of qualified property', node: `${n}.ubia` },
    { head: true, label: 'What reaches the owner’s Form 1040' },
    { label: 'W-2 wages (Form 1040 line 1a)', node: 'f1040.wages' }, { label: 'K-1 income after loss limits (Schedule E, Schedule 1 line 5)', node: `act[${e.id}].taxable`, strong: true }, { label: 'Qualified business income (Form 8995-A)', node: `qbiE[${e.id}].qbi` }, { label: 'Stock basis at year end (Form 7203)', node: `basis[${e.id}].end` },
  ] };
  if (e.kind === 'partnership') return { title: `Form 1065 — ${e.name}`, sub: 'U.S. Return of Partnership Income', lines: [
    { head: true, label: 'Income' },
    { no: '1a', label: 'Gross receipts or sales', path: `${pn}.grossReceipts` }, { no: '1b', label: 'Returns and allowances', path: `${pn}.returns` }, { no: '2', label: 'Cost of goods sold', path: `${pn}.cogs` },
    { no: '7', label: 'Other income', path: `${pn}.otherIncome` }, { no: '8', label: 'Total income', node: `${n}.grossProfit`, strong: true },
    { head: true, label: 'Deductions' },
    { no: '9', label: 'Salaries and wages', path: `${pn}.wages` }, { no: '10', label: 'Guaranteed payments to partners', node: `${n}.guaranteedPayments` },
    ...e.owners.flatMap((o): Line[] => [{ label: `${o.inHousehold ? who(o.id) : o.name ?? o.id}: guaranteed payment`, path: `${p}.owners[${o.id}].guaranteedPayment`, indent: true }]),
    { no: '11', label: 'Repairs and maintenance', path: `${pn}.repairs` }, { no: '13', label: 'Rent', path: `${pn}.rent` }, { no: '14', label: 'Taxes and licenses', path: `${pn}.taxes` },
    { label: 'Payroll taxes', path: `${pn}.payrollTaxes`, indent: true }, { label: 'State pass-through entity tax (PTET)', node: `${n}.ptetDeduction`, indent: true, hideZero: true },
    { no: '15', label: 'Interest', path: `${pn}.interest` }, { no: '16', label: 'Depreciation', node: `${n}.depreciation` }, ...common,
    { no: '19', label: 'Employee benefit programs', path: `${pn}.employeeBenefits` }, { no: '20', label: 'Insurance', path: `${pn}.insurance` }, { no: '21', label: 'Other deductions', path: `${pn}.otherExpenses` },
    { no: '22', label: 'Total deductions', node: `${n}.totalDeductions`, strong: true }, { no: '23', label: 'Ordinary business income (loss)', node: `${n}.ordinaryIncome`, strong: true },
    { head: true, label: 'Schedule K and the partners’ K-1s' },
    { no: 'K-12', label: 'Section 179 deduction', node: `${n}.sec179` }, { label: 'Section 179 entered directly', path: `${pn}.sec179`, indent: true },
    ...e.owners.filter((o) => o.inHousehold).flatMap((o): Line[] => [
      { no: 'K-1', label: `${who(o.id)}: profit share (decimal)`, path: `${p}.owners[${o.id}].pct` }, { no: 'K-1', label: `${who(o.id)}: ordinary income (box 1)`, node: `k1[${e.id}:${o.id}].ordinary` },
      { no: 'K-1', label: `${who(o.id)}: guaranteed payments (box 4)`, node: `k1[${e.id}:${o.id}].guaranteed` }, { no: 'K-1', label: `${who(o.id)}: self-employment earnings (box 14)`, node: `k1[${e.id}:${o.id}].seEarnings` },
      { label: `${who(o.id)}: distributions (box 19)`, path: `${p}.owners[${o.id}].distributions`, indent: true },
    ]),
    { no: '199A', label: 'W-2 wages for the QBI limit', node: `${n}.w2Wages` }, { no: '199A', label: 'UBIA of qualified property', node: `${n}.ubia` },
    { head: true, label: 'What reaches the owner’s Form 1040' },
    { label: 'K-1 income after loss limits (Schedule E, Schedule 1 line 5)', node: `act[${e.id}].taxable`, strong: true }, { label: 'Guaranteed payments (Schedule E)', node: `act[${e.id}].guaranteed` }, { label: 'Qualified business income (Form 8995-A)', node: `qbiE[${e.id}].qbi` }, { label: 'Partner basis at year end', node: `basis[${e.id}].end` },
  ] };
  if (e.kind === 'soleProp' && e.farm) {
    const fi = `${pn}.farmIncome`, fe = `${pn}.farmExpenses`;
    return { title: `Schedule F — ${e.name}`, sub: 'Profit or Loss From Farming (cash method)', lines: [
      { head: true, label: 'Part I · Farm income' },
      { no: '1a', label: 'Sales of livestock and other resale items', path: `${fi}.resaleSales` }, { no: '1b', label: 'Cost or other basis of those items', path: `${fi}.costOfResale` },
      { no: '2', label: 'Sales of livestock, produce, grains and other products you raised', path: `${fi}.raisedSales` }, { no: '3a', label: 'Cooperative distributions (Form 1099-PATR)', path: `${fi}.coopDistributions` },
      { no: '4a', label: 'Agricultural program payments (Form 1099-G)', path: `${fi}.programPayments` }, { no: '5a', label: 'Commodity Credit Corporation loans reported under election', path: `${fi}.cccLoans` },
      { no: '6a', label: 'Crop insurance proceeds and federal crop disaster payments', path: `${fi}.cropInsurance` }, { no: '7', label: 'Custom hire (machine work) income', path: `${fi}.customHireIncome` },
      { no: '8', label: 'Other income (fuel tax credits, bartering, other)', path: `${fi}.other` },
      { no: '9', label: 'Gross income', node: `${n}.grossProfit`, strong: true },
      { head: true, label: 'Part II · Farm expenses' },
      { no: '10', label: 'Car and truck expenses', path: `${fe}.carTruck` }, { no: '11', label: 'Chemicals', path: `${fe}.chemicals` }, { no: '12', label: 'Conservation expenses', path: `${fe}.conservation` }, { no: '13', label: 'Custom hire (machine work)', path: `${fe}.customHire` },
      { no: '14', label: 'Depreciation and section 179', node: `${n}.depreciation` }, { label: 'Depreciation entered directly', path: `${pn}.depreciation`, indent: true }, { label: 'Section 179 entered directly', path: `${pn}.sec179`, indent: true },
      { no: '15', label: 'Employee benefit programs', path: `${pn}.employeeBenefits` }, { no: '16', label: 'Feed', path: `${fe}.feed` }, { no: '17', label: 'Fertilizers and lime', path: `${fe}.fertilizer` }, { no: '18', label: 'Freight and trucking', path: `${fe}.freight` },
      { no: '19', label: 'Gasoline, fuel and oil', path: `${fe}.fuel` }, { no: '20', label: 'Insurance (other than health)', path: `${pn}.insurance` }, { no: '21a', label: 'Interest: mortgage', path: `${pn}.interest` }, { no: '21b', label: 'Interest: other', path: `${fe}.otherInterest` },
      { no: '22', label: 'Labor hired', path: `${pn}.wages` }, { label: 'Payroll taxes on hired labor', path: `${pn}.payrollTaxes`, indent: true }, { no: '24a', label: 'Rent or lease: vehicles, machinery, equipment', path: `${fe}.rentEquipment` }, { no: '24b', label: 'Rent or lease: land, animals, other', path: `${pn}.rent` },
      { no: '25', label: 'Repairs and maintenance', path: `${pn}.repairs` }, { no: '26', label: 'Seeds and plants', path: `${fe}.seeds` }, { no: '27', label: 'Storage and warehousing', path: `${fe}.storage` }, { no: '28', label: 'Supplies', path: `${fe}.supplies` },
      { no: '29', label: 'Taxes', path: `${pn}.taxes` }, { no: '30', label: 'Utilities', path: `${fe}.utilities` }, { no: '31', label: 'Veterinary, breeding and medicine', path: `${fe}.veterinary` }, { no: '32', label: 'Other expenses', path: `${pn}.otherExpenses` },
      { no: '33', label: 'Total expenses before depreciation', node: `${n}.operatingExpenses`, strong: true }, { no: '34', label: 'Net farm profit or (loss) before section 179', node: `${n}.ordinaryIncome`, strong: true },
      { head: true, label: 'Owner items and what reaches Form 1040' },
      { label: 'Health insurance premiums', path: `${p}.healthInsurance` }, { label: 'Self-employed retirement deduction', node: `ret[${e.id}].deduction` }, { label: 'Net farm profit reported (Schedule 1 line 6)', node: `act[${e.id}].taxable`, strong: true }, { label: 'Qualified business income', node: `qbiE[${e.id}].qbi` },
    ] };
  }
  if (e.kind === 'soleProp') return { title: `${e.farm ? 'Schedule F' : 'Schedule C'} — ${e.name}`, sub: e.farm ? 'Profit or Loss From Farming (simplified: same lines as a business schedule)' : 'Profit or Loss From Business', lines: [
    { head: true, label: 'Income' },
    { no: '1', label: 'Gross receipts or sales', path: `${pn}.grossReceipts` }, { no: '2', label: 'Returns and allowances', path: `${pn}.returns` }, { no: '4', label: 'Cost of goods sold', path: `${pn}.cogs` },
    { no: '6', label: 'Other income', path: `${pn}.otherIncome` }, { no: '7', label: 'Gross income', node: `${n}.grossProfit`, strong: true },
    { head: true, label: 'Expenses' },
    { no: '13', label: 'Depreciation and section 179', node: `${n}.depreciation` }, ...common, { label: 'Section 179 entered directly', path: `${pn}.sec179`, indent: true },
    { no: '14', label: 'Employee benefit programs', path: `${pn}.employeeBenefits` }, { no: '15', label: 'Insurance', path: `${pn}.insurance` }, { no: '16', label: 'Interest', path: `${pn}.interest` },
    { no: '20', label: 'Rent or lease', path: `${pn}.rent` }, { no: '21', label: 'Repairs and maintenance', path: `${pn}.repairs` }, { no: '23', label: 'Taxes and licenses', path: `${pn}.taxes` },
    { label: 'Payroll taxes', path: `${pn}.payrollTaxes`, indent: true }, { no: '26', label: 'Wages', path: `${pn}.wages` }, { no: '27a', label: 'Other expenses', path: `${pn}.otherExpenses` },
    { no: '28', label: 'Total expenses before depreciation', node: `${n}.operatingExpenses` }, { no: '31', label: 'Net profit (loss) before section 179', node: `${n}.ordinaryIncome`, strong: true },
    { head: true, label: 'Owner items' },
    { label: 'Health insurance premiums', path: `${p}.healthInsurance` }, { label: 'Self-employed retirement deduction', node: `ret[${e.id}].deduction` }, { label: 'Net profit reported (Schedule 1 line 3)', node: `act[${e.id}].taxable`, strong: true },
  ] };
  if (e.kind === 'rental') return { title: `Schedule E — ${e.name}`, sub: 'Rental real estate', lines: [
    { no: '3', label: 'Rents received', path: `${pn}.grossReceipts` }, { no: '9', label: 'Insurance', path: `${pn}.insurance` }, { no: '12', label: 'Mortgage interest', path: `${pn}.interest` }, { no: '14', label: 'Repairs', path: `${pn}.repairs` },
    { no: '16', label: 'Taxes', path: `${pn}.taxes` }, { no: '19', label: 'Other', path: `${pn}.otherExpenses` }, { no: '18', label: 'Depreciation', path: `${pn}.depreciation` },
    { no: '21', label: 'Income or (loss)', node: `${n}.ordinaryIncome`, strong: true }, { no: '22', label: 'Loss allowed after passive limits (Form 8582)', node: `passive[${e.id}].lossAllowed` },
    { label: 'Loss suspended, carried forward', node: `passive[${e.id}].suspended`, indent: true }, { no: '26', label: 'Reported on the return', node: `act[${e.id}].taxable`, strong: true },
  ] };
  const k = `${p}.k1`;
  return { title: `Schedule K-1 received — ${e.name}`, sub: 'From an entity this firm does not prepare (amounts are entered, not computed)', lines: [
    { no: '1', label: 'Ordinary business income (loss)', path: `${k}.ordinary` }, { no: '2', label: 'Net rental real estate income (loss)', path: `${k}.rentalRealEstate` }, { no: '5', label: 'Interest income', path: `${k}.interest` },
    { no: '6a', label: 'Ordinary dividends', path: `${k}.ordinaryDividends` }, { no: '9a', label: 'Net long-term capital gain', path: `${k}.capGainLong` }, { no: '12', label: 'Section 179 deduction', path: `${k}.sec179` },
    { no: '20Z', label: 'Section 199A: qualified business income', path: `${k}.qbi` }, { no: '20Z', label: 'Section 199A: W-2 wages', path: `${k}.w2Wages` }, { no: '20Z', label: 'Section 199A: UBIA', path: `${k}.ubia` },
    { label: 'Loss allowed after basis and passive limits', node: `passive[${e.id}].lossAllowed` }, { label: 'Reported on the return', node: `act[${e.id}].taxable`, strong: true },
  ] };
}

function f1040Lines(f: YearFacts): Line[] {
  const L: Line[] = [{ head: true, label: 'Income' }, { no: '1a', label: 'Wages, salaries, tips (Form W-2, box 1)', node: 'f1040.wages' }];
  for (const w of f.w2s ?? []) L.push({ label: `${w.employer}: wages`, path: `w2s[${w.id}].wages`, indent: true }, { label: `${w.employer}: federal tax withheld`, path: `w2s[${w.id}].fedWithholding`, indent: true });
  L.push({ no: '2a', label: 'Tax-exempt interest', node: 'f1040.taxExemptInterest', hideZero: true }, { no: '2b', label: 'Taxable interest', node: 'f1040.taxableInterest' });
  for (const i of f.interest ?? []) L.push({ label: i.payer, path: `interest[${i.id}].amount`, indent: true });
  L.push({ no: '3a', label: 'Qualified dividends', node: 'f1040.qualifiedDividends' }, { no: '3b', label: 'Ordinary dividends', node: 'f1040.ordinaryDividends' });
  for (const d of f.dividends ?? []) L.push({ label: `${d.payer}: ordinary`, path: `dividends[${d.id}].ordinary`, indent: true }, { label: `${d.payer}: qualified`, path: `dividends[${d.id}].qualified`, indent: true });
  L.push({ no: '4a', label: 'IRA distributions', node: 'f1040.iraGross', hideZero: true }, { no: '4b', label: 'IRA distributions, taxable amount', node: 'f1040.iraTaxable', hideZero: true });
  for (const d of f.retirement?.distributions ?? []) L.push({ label: `${d.payer ?? (d.kind === 'ira' ? 'IRA' : 'Pension')}: gross distribution`, path: `retirement.distributions[${d.id}].gross`, indent: true }, ...(d.kind === 'ira' ? [{ label: 'of which given directly to charity (QCD)', path: `retirement.distributions[${d.id}].qcd`, indent: true }] : []));
  for (const c of f.retirement?.conversions ?? []) L.push({ label: 'Roth conversion', path: `retirement.conversions[${c.id}].amount`, indent: true });
  L.push({ no: '5b', label: 'Pensions and annuities, taxable amount', node: 'f1040.pensionsTaxable', hideZero: true }, { no: '6a', label: 'Social Security benefits', node: 'f1040.ssGross', hideZero: true });
  for (const s of f.socialSecurity ?? []) L.push({ label: 'Benefits (SSA-1099 box 5)', path: `socialSecurity[${s.id}].benefits`, indent: true });
  L.push({ no: '6b', label: 'Social Security benefits, taxable amount', node: 'f1040.ssTaxable', hideZero: true }, { no: '7a', label: 'Capital gain or (loss)', node: 'f1040.capitalGain' });
  for (const t of f.capitalTxns ?? []) L.push({ label: `${t.description}: proceeds`, path: `capitalTxns[${t.id}].proceeds`, indent: true }, { label: `${t.description}: cost basis`, path: `capitalTxns[${t.id}].basis`, indent: true });
  for (const s of f.sales ?? []) L.push({ label: `${s.description}: selling price`, path: `sales[${s.id}].sellingPrice`, indent: true }, { label: 'Gain taxed this year', node: `sale[${s.id}].gainRecognized`, indent: true });
  L.push({ no: '8', label: 'Additional income from Schedule 1, line 10', node: 'sch1.additionalIncome' },
    { label: 'Business and farm income (Schedules C and F)', node: 'sch1.schC', indent: true, hideZero: true }, { label: 'Rentals, partnerships, S corporations (Schedule E)', node: 'sch1.schE', indent: true, hideZero: true }, { label: 'Other gains (Form 4797)', node: 'sch1.otherGains', indent: true, hideZero: true }, { label: 'Other income, net of NOL deduction', node: 'sch1.otherIncome', indent: true, hideZero: true },
    { no: '9', label: 'Total income', node: 'f1040.totalIncome', strong: true },
    { no: '10', label: 'Adjustments to income from Schedule 1, line 26', node: 'f1040.adjustments' },
    { label: 'Deductible part of self-employment tax', node: 'sch1.halfSeTax', indent: true, hideZero: true }, { label: 'Self-employed retirement plans', node: 'sch1.seRetirement', indent: true, hideZero: true }, { label: 'Self-employed health insurance', node: 'sch1.seHealth', indent: true, hideZero: true },
    { label: 'Health savings account', path: 'adjustments.hsa', indent: true }, { label: 'IRA deduction', path: 'adjustments.iraDeduction', indent: true },
    { no: '11', label: 'Adjusted gross income', node: 'f1040.agi', strong: true },
    { head: true, label: 'Deductions' },
    { no: '12e', label: 'Standard deduction or itemized deductions', node: 'f1040.standardOrItemized' }, { label: 'Standard deduction', node: 'std.total', indent: true }, { label: 'Itemized deductions (Schedule A)', node: 'schA.total', indent: true },
    { label: 'Charitable deduction for non-itemizers', node: 'f1040.nonItemizerCharity', indent: true, hideZero: true },
    { no: '13a', label: 'Qualified business income deduction (Form 8995 / 8995-A)', node: 'qbi.deduction' }, { no: '13b', label: 'Additional deductions from Schedule 1-A', node: 'sch1A.total', hideZero: true },
    { no: '14', label: 'Total deductions', node: 'f1040.deductions' }, { no: '15', label: 'Taxable income', node: 'f1040.taxableIncome', strong: true },
    { head: true, label: 'Tax and credits' },
    { no: '16', label: 'Tax', node: 'f1040.tax' }, { no: '17', label: 'Alternative minimum tax (Schedule 2)', node: 'amt.tax' }, { no: '19', label: 'Child tax credit and credit for other dependents', node: 'ctc.nonrefundable', hideZero: true },
    { no: '20', label: 'Other credits (Schedule 3)', path: 'credits.otherNonrefundable' }, { no: '22', label: 'Tax after credits', node: 'f1040.taxAfterCredits' },
    { no: '23', label: 'Other taxes (Schedule 2)', node: 'f1040.otherTaxes' }, { label: 'Self-employment tax', node: 'sch2.seTax', indent: true, hideZero: true }, { label: 'Additional Medicare Tax', node: 'f8959.tax', indent: true, hideZero: true }, { label: 'Net investment income tax', node: 'niit.tax', indent: true, hideZero: true },
    { no: '24', label: 'Total tax', node: 'f1040.totalTax', strong: true },
    { head: true, label: 'Payments' },
    { no: '25d', label: 'Federal income tax withheld', node: 'f1040.withholding' }, { no: '26', label: 'Estimated tax payments', node: 'f1040.estimatedPayments' },
    ...[0, 1, 2, 3].map((q): Line => ({ label: `Quarter ${q + 1} estimate`, path: `payments.fedEstimates.${q}`, indent: true })),
    { label: 'Last year’s overpayment applied to this year', path: 'payments.priorYearOverpaymentApplied', indent: true },
    { no: '28', label: 'Additional child tax credit', node: 'ctc.refundable', hideZero: true }, { no: '33', label: 'Total payments', node: 'f1040.totalPayments' }, { no: '34/37', label: 'TAX OWED with the return (refund if negative)', node: 'f1040.balanceDue', strong: true });
  return L;
}

const SCH_A: Line[] = [
  { no: '1', label: 'Medical and dental expenses', path: 'itemized.medical' }, { no: '4', label: 'Deductible medical (over 7.5% of AGI)', node: 'schA.medical' },
  { no: '5a', label: 'State and local income taxes', node: 'schA.stateIncomeTax' }, { label: 'Other state income tax paid this year', path: 'itemized.stateIncomeTaxOther', indent: true },
  { no: '5b', label: 'Real estate taxes', path: 'itemized.realEstateTax' }, { no: '5c', label: 'Personal property taxes', path: 'itemized.personalPropertyTax' }, { no: '5d', label: 'Total state and local taxes', node: 'schA.saltBeforeCap' },
  { label: 'SALT cap for this income', node: 'schA.saltCap', indent: true }, { no: '7', label: 'Taxes deductible', node: 'schA.salt' },
  { no: '8', label: 'Home mortgage interest', path: 'itemized.mortgageInterest' }, { no: '10', label: 'Interest deductible', node: 'schA.interest' },
  { no: '11', label: 'Gifts to charity: cash', path: 'itemized.charityCash' }, { no: '12', label: 'Gifts to charity: other than cash', path: 'itemized.charityNonCash' }, { no: '14', label: 'Gifts deductible', node: 'schA.charity' },
  { no: '16', label: 'Other itemized deductions', path: 'itemized.other' }, { no: '17', label: 'Total itemized deductions', node: 'schA.total', strong: true }, { label: 'Standard deduction, for comparison', node: 'std.total', indent: true },
];

function docLines(f: YearFacts): Line[] {
  const L: Line[] = [];
  const sec = (label: string, n: number) => L.push({ head: true, label: `${label}${n ? ` (${n})` : ''}` });
  sec('Form W-2 · Wages', (f.w2s ?? []).length);
  for (const w of f.w2s ?? []) L.push({ label: 'Employer', textPath: `w2s[${w.id}].employer`, remove: `w2s[${w.id}]` }, { no: '1', label: 'Wages', path: `w2s[${w.id}].wages`, indent: true }, { no: '2', label: 'Federal income tax withheld', path: `w2s[${w.id}].fedWithholding`, indent: true }, { no: '17', label: 'State income tax withheld', path: `w2s[${w.id}].stateWithholding`, indent: true });
  sec('Form 1099-INT · Interest', (f.interest ?? []).length);
  for (const i of f.interest ?? []) L.push({ label: 'Payer', textPath: `interest[${i.id}].payer`, remove: `interest[${i.id}]` }, { no: '1', label: 'Interest income', path: `interest[${i.id}].amount`, indent: true }, { no: '8', label: 'Tax-exempt interest', path: `interest[${i.id}].taxExempt`, indent: true });
  sec('Form 1099-DIV · Dividends', (f.dividends ?? []).length);
  for (const d of f.dividends ?? []) L.push({ label: 'Payer', textPath: `dividends[${d.id}].payer`, remove: `dividends[${d.id}]` }, { no: '1a', label: 'Total ordinary dividends', path: `dividends[${d.id}].ordinary`, indent: true }, { no: '1b', label: 'Qualified dividends', path: `dividends[${d.id}].qualified`, indent: true },
    { no: '2a', label: 'Total capital gain distributions', path: `dividends[${d.id}].capGainDist`, indent: true }, { no: '5', label: 'Section 199A dividends', path: `dividends[${d.id}].sec199A`, indent: true });
  sec('Form 1099-B · Sales of securities', (f.capitalTxns ?? []).length);
  for (const t of f.capitalTxns ?? []) L.push({ label: `Description (${t.term}-term)`, textPath: `capitalTxns[${t.id}].description`, remove: `capitalTxns[${t.id}]` }, { no: '1d', label: 'Proceeds', path: `capitalTxns[${t.id}].proceeds`, indent: true }, { no: '1e', label: 'Cost or other basis', path: `capitalTxns[${t.id}].basis`, indent: true });
  const dist = f.retirement?.distributions ?? [];
  sec('Form 1099-R · Retirement distributions', dist.length);
  for (const d of dist) L.push({ label: `Payer (${d.kind === 'ira' ? 'IRA' : 'pension'})`, textPath: `retirement.distributions[${d.id}].payer`, remove: `retirement.distributions[${d.id}]` }, { no: '1', label: 'Gross distribution', path: `retirement.distributions[${d.id}].gross`, indent: true }, { no: '4', label: 'Federal income tax withheld', path: `retirement.distributions[${d.id}].fedWithholding`, indent: true },
    ...(d.kind === 'ira' ? [{ label: 'Of which sent directly to charity (QCD)', path: `retirement.distributions[${d.id}].qcd`, indent: true }] : []));
  sec('Form SSA-1099 · Social Security', (f.socialSecurity ?? []).length);
  for (const x of f.socialSecurity ?? []) L.push({ no: '5', label: 'Net benefits', path: `socialSecurity[${x.id}].benefits`, remove: `socialSecurity[${x.id}]` }, { no: '6', label: 'Federal income tax withheld', path: `socialSecurity[${x.id}].fedWithholding`, indent: true });
  sec('Form 1099-MISC, 1099-G and other income', (f.otherIncome ?? []).length);
  for (const o of f.otherIncome ?? []) L.push({ label: 'Description', textPath: `otherIncome[${o.id}].description`, remove: `otherIncome[${o.id}]` }, { label: 'Amount', path: `otherIncome[${o.id}].amount`, indent: true });
  L.push({ head: true, label: 'Form 1099-NEC and 1099-K · Self-employment' }, { label: 'Nonemployee compensation and payment-card receipts are business income. Use “+ 1099-NEC” to add a Schedule C for the payer; its receipts and expenses are entered on that schedule.' });
  L.push({ head: true, label: 'Where these land' },
    { label: 'Wages (Form 1040 line 1a)', node: 'f1040.wages', strong: true }, { label: 'Taxable interest (line 2b)', node: 'f1040.taxableInterest' }, { label: 'Ordinary dividends (line 3b)', node: 'f1040.ordinaryDividends' }, { label: 'Capital gain or loss (line 7a)', node: 'f1040.capitalGain' },
    { label: 'Taxable IRA and pension income (lines 4b, 5b)', node: 'f1040.iraTaxable' }, { label: 'Taxable Social Security (line 6b)', node: 'f1040.ssTaxable' }, { label: 'Federal income tax withheld (line 25)', node: 'f1040.withholding', strong: true });
  return L;
}

function schDLines(f: YearFacts, r: YearResult): Line[] {
  const L: Line[] = [];
  const st = (f.capitalTxns ?? []).filter((t) => t.term === 'short'), lt = (f.capitalTxns ?? []).filter((t) => t.term !== 'short');
  const ents = ((f.entities ?? []) as Entity[]).filter((e) => e.kind !== 'rental');
  const any = (ids: string[]) => ids.some((id) => v(r, id) !== 0);
  L.push({ head: true, label: 'Part I · Short-term (held one year or less)' });
  for (const t of st) L.push({ no: '1', label: `${t.description}: proceeds`, path: `capitalTxns[${t.id}].proceeds` }, { label: 'Cost basis', path: `capitalTxns[${t.id}].basis`, indent: true });
  for (const e of ents) L.push({ no: '5', label: `${e.name}: short-term gain from K-1`, node: `act[${e.id}].capGainShort`, hideZero: true });
  if (!st.length && !any(ents.map((e) => `act[${e.id}].capGainShort`))) L.push({ label: 'No short-term sales. Use “+ Add a sale” in the index to enter one.' });
  L.push({ no: '7', label: 'Net short-term capital gain or (loss)', node: 'schD.shortTerm', strong: true });
  L.push({ head: true, label: 'Part II · Long-term (held more than one year)' });
  for (const t of lt) L.push({ no: '8', label: `${t.description}: proceeds`, path: `capitalTxns[${t.id}].proceeds` }, { label: 'Cost basis', path: `capitalTxns[${t.id}].basis`, indent: true });
  for (const x of f.sales ?? []) L.push({ no: '11', label: `${x.description}: gain taxed this year (Form 6252 / 8949)`, node: `sale[${x.id}].gainRecognized` });
  for (const e of ents) L.push({ no: '11', label: `${e.name}: section 1231 gain (Form 4797)`, node: `act[${e.id}].sec1231`, hideZero: true }, { no: '11', label: `${e.name}: gain from distributions over basis`, node: `basis[${e.id}].distributionGain`, hideZero: true });
  for (const e of ents) L.push({ no: '12', label: `${e.name}: long-term gain from K-1`, node: `act[${e.id}].capGainLong`, hideZero: true });
  for (const d of f.dividends ?? []) L.push({ no: '13', label: `${d.payer}: capital gain distributions`, path: `dividends[${d.id}].capGainDist` });
  L.push({ no: '15', label: 'Net long-term capital gain or (loss)', node: 'schD.longTerm', strong: true });
  L.push({ head: true, label: 'Part III · Summary' },
    { no: '16', label: 'Net capital gain or (loss)', node: 'schD.net', strong: true },
    { no: '18', label: '28% rate gain', node: 'schD.gain28', hideZero: true }, { no: '19', label: 'Unrecaptured section 1250 gain', node: 'schD.unrecaptured1250', hideZero: true },
    { no: '21', label: 'To Form 1040 line 7a (a net loss is limited to $3,000)', node: 'f1040.capitalGain', strong: true },
    { label: 'Short-term loss carried to next year', node: 'schD.carryoverShort', hideZero: true }, { label: 'Long-term loss carried to next year', node: 'schD.carryoverLong', hideZero: true });
  return L;
}

function creditLines(f: YearFacts, r: YearResult, age: (dob: string) => number): Line[] {
  const kids = f.people.filter((p) => p.role === 'dependent');
  const under17 = kids.filter((k) => age(k.dob) < 17).length;
  const under13 = kids.filter((k) => age(k.dob) < 13).length;
  const earned = v(r, 'ctc.earnedIncome');
  return [
    { head: true, label: 'Checked and computed from this client’s data' },
    { no: '19', label: 'Child tax credit and credit for other dependents', node: 'ctc.nonrefundable', note: kids.length ? `${under17} child${under17 === 1 ? '' : 'ren'} under 17 and ${kids.length - under17} other dependent${kids.length - under17 === 1 ? '' : 's'}. ${v(r, 'ctc.beforePhaseout') > v(r, 'ctc.afterPhaseout') ? 'Reduced by the income phase-out.' : 'Not reduced by the income phase-out.'}` : 'Not eligible: no dependents on the return.' },
    { label: 'Credit before the income phase-out', node: 'ctc.beforePhaseout', indent: true }, { label: 'Credit after the phase-out', node: 'ctc.afterPhaseout', indent: true },
    { no: '28', label: 'Additional child tax credit (refundable)', node: 'ctc.refundable', note: under17 ? (v(r, 'ctc.refundable') > 0 ? 'Eligible: part of the child credit exceeds the tax and earned income is over $2,500.' : 'Not needed: the child credit is fully used against tax.') : 'Not eligible: no child under 17.' },
    { label: 'Credit for prior-year minimum tax (Form 8801)', node: 'credits.amtCredit', note: 'Uses any minimum tax credit carried in when regular tax exceeds tentative minimum tax.' },
    { label: 'Excess Social Security tax withheld', node: 'f1040.excessSocialSecurity', hideZero: true },
    { head: true, label: 'Screened here, amount entered by the preparer' },
    { label: 'Child and dependent care credit (Form 2441)', note: under13 && earned > 0 ? `May qualify: ${under13} child${under13 === 1 ? '' : 'ren'} under 13 and earned income. Needs care expenses paid so the taxpayer (and spouse) could work. Enter the credit below.` : 'Does not appear to qualify: needs a child under 13 (or a disabled dependent) and earned income.' },
    { label: 'Education credits (Form 8863)', note: 'Cannot be screened from the data on file: needs tuition paid for the taxpayer, spouse or a dependent (Form 1098-T). Income limits apply. Enter the credit below if it applies.' },
    { label: 'Earned income credit', note: v(r, 'f1040.agi') > 70000 || v(r, 'f1040.taxableInterest') + v(r, 'f1040.ordinaryDividends') + Math.max(0, v(r, 'f1040.capitalGain')) > 11000 ? 'Not eligible: income or investment income is over the limit.' : 'May qualify based on income. Not computed in this build: enter the amount under refundable credits.' },
    { label: 'Retirement savings contributions credit (Form 8880)', note: v(r, 'f1040.agi') > 80000 ? 'Not eligible: income is over the limit.' : 'May qualify if retirement contributions were made. Enter the credit below.' },
    { label: 'Residential energy and clean vehicle credits', note: 'Cannot be screened from the data on file. Several of these credits ended for property placed in service after 2025; confirm before using.' },
    { no: 'Sch 3-1', label: 'Foreign tax credit', path: 'credits.foreignTax', note: 'Foreign tax paid on investments (Form 1099-DIV box 7). Entered, not computed.' },
    { no: 'Sch 3', label: 'Other nonrefundable credits (total of the credits above that apply)', path: 'credits.otherNonrefundable' },
    { no: 'Sch 3', label: 'Other refundable credits', path: 'credits.otherRefundable' },
    { head: true, label: 'Total' },
    { no: '21', label: 'Total nonrefundable credits used', node: 'f1040.nonrefundableCredits', strong: true },
  ];
}

function bottomLines(r: YearResult, f: YearFacts, states: string[]): Line[] {
  const need = Math.max(0, v(r, 'est.requiredAnnualPayment') - v(r, 'f1040.withholding'));
  const full = Math.max(0, v(r, 'f1040.totalTax') - v(r, 'f1040.withholding'));
  const L: Line[] = [
    { head: true, label: 'Federal' },
    { label: 'Total income', node: 'f1040.totalIncome' }, { label: 'Less: adjustments', node: 'f1040.adjustments' }, { label: 'Less: standard or itemized deduction', node: 'f1040.standardOrItemized' }, { label: 'Less: QBI deduction', node: 'qbi.deduction' },
    { label: 'Taxable income', node: 'f1040.taxableIncome', strong: true },
    { label: 'Income tax at the year’s rates', node: 'f1040.tax' }, { label: 'Plus: alternative minimum tax', node: 'amt.tax', hideZero: true }, { label: 'Less: credits', node: 'f1040.nonrefundableCredits', hideZero: true }, { label: 'Plus: self-employment, Medicare and investment income taxes', node: 'f1040.otherTaxes', hideZero: true },
    { label: 'Total federal tax', node: 'f1040.totalTax', strong: true },
    { label: 'Less: withheld from paychecks and other income', node: 'f1040.withholding' }, { label: 'Less: estimated payments already scheduled', node: 'f1040.estimatedPayments' }, { label: 'Less: refundable credits', node: 'ctc.refundable', hideZero: true },
    { label: v(r, 'f1040.balanceDue') >= 0 ? 'FEDERAL TAX OWED with the return' : 'FEDERAL REFUND (shown as a negative)', node: 'f1040.balanceDue', strong: true },
  ];
  for (const st of states) L.push({ head: true, label: st === 'KS' ? 'Kansas' : 'Missouri' }, { label: 'State tax after credits', node: `st[${st}].tax` }, { label: 'Less: withholding and estimates paid', node: `st[${st}].paid` },
    { label: `${st === 'KS' ? 'KANSAS' : 'MISSOURI'} ${v(r, `st[${st}].balanceDue`) >= 0 ? 'TAX OWED' : 'REFUND (shown as a negative)'}`, node: `st[${st}].balanceDue`, strong: true });
  const pg = payGuide(r);
  L.push({ head: true, label: 'Estimated payments: what is still to pay' },
    { label: 'Federal: required during the year to avoid a penalty (safe harbor)', node: 'est.requiredAnnualPayment' },
    { label: 'Federal: already paid or scheduled (withholding and estimates)', plain: pg.paid },
    { label: 'Federal: still to pay for safe harbor', plain: pg.stillSafeHarbor, strong: true },
    { label: 'Federal: still to pay to owe nothing in April', plain: Math.max(0, pg.balanceDue), strong: true });
  for (const st of pg.states) L.push(
    { label: `${st.name}: required during the year to avoid a penalty`, node: `st[${st.st}].safeHarbor` }, { label: `${st.name}: already paid or scheduled`, node: `st[${st.st}].paid` },
    { label: `${st.name}: still to pay for safe harbor`, node: `st[${st.st}].estShortfall`, strong: true }, { label: `${st.name}: still to pay to owe nothing in April`, plain: Math.max(0, st.balanceDue), strong: true });
  L.push({ label: `Due dates: ${DUE(r.year).join(', ')}. These are the same figures as the Estimated payments card.` });
  return L;
}

function stateLines(st: string, r: YearResult, f: YearFacts): { title: string; sub: string; lines: Line[] } {
  const k = `st[${st}]`;
  const mods = v(r, `${k}.agi`) - v(r, 'f1040.agi');
  const est: Line[] = (f.payments?.stateEstimates?.[st] ?? []).map((_, q): Line => ({ label: `Quarter ${q + 1} estimate`, path: `payments.stateEstimates.${st}.${q}`, indent: true }));
  if (st === 'KS') return { title: 'Kansas Form K-40', sub: 'Individual Income Tax', lines: [
    { no: '1', label: 'Federal adjusted gross income', node: 'f1040.agi' }, { no: '2', label: 'Modifications (Schedule S)', plain: mods }, { label: 'State taxes deducted by pass-through entities, added back', node: `${k}.taxAddback`, indent: true, hideZero: true },
    { no: '3', label: 'Kansas adjusted gross income', node: `${k}.agi`, strong: true }, { no: '4–5', label: 'Standard or itemized deduction, and exemptions', node: `${k}.deductions` }, { no: '7', label: 'Taxable income', node: `${k}.taxableIncome`, strong: true },
    { no: '8', label: 'Tax', node: `${k}.taxAllIncome` }, { no: '9', label: 'Nonresident allocation percentage', node: `${k}.allocationPct` }, { no: '12', label: 'Total income tax', node: `${k}.taxBeforeCredits` },
    { no: '13', label: 'Credit for taxes paid to other states', node: `${k}.otherStateCredit` }, { no: '25', label: 'Credit for pass-through entity tax paid (refundable)', node: `${k}.ptetCredit` }, { no: '18', label: 'Tax after credits', node: `${k}.tax`, strong: true },
    { no: '19–20', label: 'Kansas withholding and estimated tax paid', node: `${k}.paid` }, ...est, { no: '28', label: 'Balance due (refund if negative)', node: `${k}.balanceDue`, strong: true },
    { head: true, label: 'Estimated tax (Form K-40ES)' }, { label: 'Required during the year to avoid a penalty', node: `${k}.safeHarbor` }, { label: 'Still to pay for safe harbor', node: `${k}.estShortfall`, strong: true },
  ] };
  return { title: 'Missouri Form MO-1040', sub: 'Individual Income Tax', lines: [
    { no: '1', label: 'Federal adjusted gross income', node: 'f1040.agi' }, { no: '2–4', label: 'Additions and subtractions (Form MO-A)', plain: mods }, { label: 'State taxes deducted by pass-through entities, added back', node: `${k}.taxAddback`, indent: true, hideZero: true },
    { no: '6', label: 'Missouri adjusted gross income', node: `${k}.agi`, strong: true }, { no: '9–14', label: 'Federal tax deduction and standard or itemized deduction', node: `${k}.deductions` }, { no: '29', label: 'Taxable income', node: `${k}.taxableIncome`, strong: true },
    { no: '30', label: 'Tax', node: `${k}.taxAllIncome` }, { no: '32', label: 'Missouri income percentage (Form MO-NRI)', node: `${k}.allocationPct` }, { no: '33', label: 'Tax on Missouri income', node: `${k}.taxBeforeCredits` },
    { no: '31', label: 'Resident credit (Form MO-CR)', node: `${k}.otherStateCredit` }, { no: '42', label: 'SALT Parity Act credit (Form MO-TC)', node: `${k}.ptetCredit` }, { no: '36', label: 'Tax after credits', node: `${k}.tax`, strong: true },
    { no: '37–38', label: 'Missouri withholding and estimated tax paid', node: `${k}.paid` }, ...est, { no: '49', label: 'Balance due (refund if negative)', node: `${k}.balanceDue`, strong: true },
    { head: true, label: 'Estimated tax (Form MO-1040ES)' }, { label: 'Required during the year to avoid a penalty', node: `${k}.safeHarbor` }, { label: 'Still to pay for safe harbor', node: `${k}.estShortfall`, strong: true },
  ] };
}

export function Forms({ h, r, facts, name, onEdit, edited, details, setDetail, onAppend, base, onRemove, onText }: { onRemove: OnRemove; onText: OnText; base?: { r: YearResult; facts: YearFacts }; h: Household; r: YearResult; facts: YearFacts; name: string; onEdit: OnEdit; edited: Set<string>; details: Details; setDetail: SetDetail; onAppend: OnAppend }) {
  const ents = (facts.entities ?? []) as Entity[];
  const states = ['MO', 'KS'].filter((s) => r.nodes[`st[${s}].tax`]).sort((a) => (a === h.state ? 1 : -1));
  const nm = (e: Entity) => e.name.replace(/^Rental: /, '').split(',')[0];
  const short = (e: Entity) => (e.kind === 'scorp' ? `Schedule E · K-1 from ${nm(e)} (1120-S)` : e.kind === 'partnership' ? `Schedule E · K-1 from ${nm(e)} (1065)` : e.kind === 'soleProp' ? `${e.farm ? 'Schedule F' : 'Schedule C'} · ${nm(e)}` : e.kind === 'rental' ? `Schedule E · Rental ${nm(e)}` : `Schedule E · K-1 received, ${nm(e)}`);
  const age = (dob: string) => r.year - Number(dob.slice(0, 4));
  const G1 = 'Individual return', G2 = 'Income schedules (flow into Form 1040)', G3 = 'Deductions and credits', G4 = 'State returns';
  const forms: Array<{ id: string; label: string; group: string; title: string; sub: string; lines: Line[] }> = [
    { id: 'bottom', label: 'Bottom line: what is owed', group: G1, title: `Bottom line — ${h.name}, ${r.year}`, sub: 'Income, deductions, tax, payments, and what is owed. Tax owed is the last line of each block.', lines: bottomLines(r, facts, states) },
    { id: 'docs', label: 'W-2s and 1099s', group: G1, title: 'Income documents — W-2s, 1099s and other statements', sub: 'Enter each document as it arrives. Use “+ detail” on any amount to split it into received to date and expected for the rest of the year.', lines: docLines(facts) },
    { id: '1040', label: 'Form 1040', group: G1, title: `Form 1040 — ${h.name}`, sub: `U.S. Individual Income Tax Return, ${r.year} projection (2025 line numbers)`, lines: f1040Lines(facts) },
    ...ents.map((e) => { const d = entityLines(e, facts); return { id: `e:${e.id}`, label: short(e), group: G2, ...d }; }),
    { id: 'D', label: 'Schedule D · Capital gains', group: G2, title: 'Schedule D — Capital Gains and Losses', sub: 'Gains entered here plus gains flowing in from Schedules C, E and F and from K-1s', lines: schDLines(facts, r) },
    { id: 'A', label: 'Schedule A · Itemized', group: G3, title: 'Schedule A — Itemized Deductions', sub: v(r, 'ded.itemizing') ? 'Itemizing this year' : 'Not itemizing this year: the standard deduction is larger', lines: SCH_A },
    { id: 'credits', label: 'Credits', group: G3, title: 'Credits — eligibility and amounts', sub: 'Each credit is checked against this client’s data. Computed where the build supports it; otherwise screened and entered.', lines: creditLines(facts, r, age) },
    ...states.map((st) => ({ id: `s:${st}`, label: st === 'KS' ? 'Kansas K-40' : 'Missouri MO-1040', group: G4, ...stateLines(st, r, facts) })),
  ];
  const [tab, setTab] = useState('bottom');
  // Keyboard: "/" jumps to the line search; Alt+Up / Alt+Down moves between forms.
  useEffect(() => { const on = (e: KeyboardEvent) => {
    const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement;
    if (e.key === '/' && !typing) { e.preventDefault(); document.querySelector<HTMLInputElement>('.fsearch')?.focus(); }
    if (e.altKey && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); setTab((t) => { const i = forms.findIndex((f) => f.id === t); return forms[Math.max(0, Math.min(forms.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]!.id; }); }
  }; window.addEventListener('keydown', on); return () => window.removeEventListener('keydown', on); });
  const [mode, setMode] = useState<'forms' | 'inputs'>('forms');
  const [q, setQ] = useState('');
  const [hl, setHl] = useState<{ form: string; line: number } | null>(null);
  const cur = forms.find((f) => f.id === tab) ?? forms[0]!;
  const hits = q.trim().length < 2 ? [] : forms.flatMap((f) => f.lines.map((l, i) => ({ f, l, i })).filter(({ l }) => !l.head && (l.label + ' ' + (l.no ?? '')).toLowerCase().includes(q.trim().toLowerCase()))).slice(0, 14);
  const jump = (form: string, line: number) => { setMode('forms'); setTab(form); setHl({ form, line }); setQ(''); setTimeout(() => { const el = document.getElementById(`ln-${form}-${line}`); el?.scrollIntoView({ block: 'center', behavior: 'smooth' }); el?.querySelector<HTMLInputElement>('input.cell')?.focus(); }, 40); };
  const go = (id: string, sec?: number) => { setTab(id); if (sec !== undefined) setTimeout(() => document.getElementById(`sec-${id}-${sec}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 30); };
  const groups = [G1, G2, G3, G4].filter((g) => forms.some((f) => f.group === g));
  const inputsIn = (f: (typeof forms)[number], from: number) => { let n = 0; for (let i = from + 1; i < f.lines.length && !f.lines[i]!.head; i++) if (f.lines[i]!.path !== undefined) n++; return n; };
  const owner = facts.people.find((p) => p.role === 'taxpayer')?.id ?? facts.people[0]!.id;
  const addDoc = (kind: string) => {
    const id = `new${Date.now().toString(36)}`;
    if (kind === 'W-2') onAppend('w2s', { id, personId: owner, employer: 'New employer', wages: 0, fedWithholding: 0, stateWithholding: 0, state: h.state }, 'Added a W-2');
    else if (kind === '1099-INT') onAppend('interest', { id, payer: 'New payer', amount: 0, taxExempt: 0 }, 'Added a 1099-INT');
    else if (kind === '1099-DIV') onAppend('dividends', { id, payer: 'New payer', ordinary: 0, qualified: 0, capGainDist: 0, sec199A: 0 }, 'Added a 1099-DIV');
    else if (kind === '1099-B long') onAppend('capitalTxns', { id, description: 'New sale', term: 'long', proceeds: 0, basis: 0 }, 'Added a 1099-B (long-term)');
    else if (kind === '1099-B short') onAppend('capitalTxns', { id, description: 'New sale', term: 'short', proceeds: 0, basis: 0 }, 'Added a 1099-B (short-term)');
    else if (kind === '1099-R IRA') onAppend('retirement.distributions', { id, personId: owner, kind: 'ira', payer: 'New custodian', gross: 0, fedWithholding: 0, qcd: 0 }, 'Added a 1099-R (IRA)');
    else if (kind === '1099-R pension') onAppend('retirement.distributions', { id, personId: owner, kind: 'pension', payer: 'New plan', gross: 0, fedWithholding: 0 }, 'Added a 1099-R (pension)');
    else if (kind === 'SSA-1099') onAppend('socialSecurity', { id, personId: owner, benefits: 0, fedWithholding: 0 }, 'Added an SSA-1099');
    else if (kind === '1099-MISC / G') onAppend('otherIncome', { id, description: 'Other income', amount: 0 }, 'Added other income');
    else if (kind === '1099-NEC') { add('C'); return; }
    go('docs');
  };
  const add = (kind: 'C' | 'F' | 'E' | 'sale') => {
    const id = `new${Date.now().toString(36)}`;
    if (kind === 'sale') { onAppend('capitalTxns', { id, description: 'New sale', term: 'long', proceeds: 0, basis: 0 }, 'Added a capital sale'); go('D'); return; }
    if (kind === 'E') onAppend('entities', { id, kind: 'rental', name: 'Rental: New property', state: h.state, activeParticipation: true, qbiEligible: false, pnl: { grossReceipts: 0, insurance: 0, interest: 0, repairs: 0, taxes: 0, otherExpenses: 0, depreciation: 0 } }, 'Added a rental (Schedule E)');
    else onAppend('entities', { id, kind: 'soleProp', farm: kind === 'F', name: kind === 'F' ? 'New farm' : 'New business', ownerId: owner, state: h.state, sstb: false, healthInsurance: 0, retirement: { plan: 'none' }, pnl: kind === 'F' ? { wages: 0, payrollTaxes: 0, employeeBenefits: 0, rent: 0, insurance: 0, interest: 0, repairs: 0, taxes: 0, otherExpenses: 0, depreciation: 0, sec179: 0,
        farmIncome: { resaleSales: 0, costOfResale: 0, raisedSales: 0, coopDistributions: 0, programPayments: 0, cccLoans: 0, cropInsurance: 0, customHireIncome: 0, other: 0 },
        farmExpenses: { carTruck: 0, chemicals: 0, conservation: 0, customHire: 0, feed: 0, fertilizer: 0, freight: 0, fuel: 0, otherInterest: 0, rentEquipment: 0, seeds: 0, storage: 0, supplies: 0, utilities: 0, veterinary: 0 } }
        : { grossReceipts: 0, cogs: 0, wages: 0, rent: 0, insurance: 0, interest: 0, repairs: 0, taxes: 0, otherExpenses: 0, depreciation: 0 } }, kind === 'F' ? 'Added a farm (Schedule F)' : 'Added a business (Schedule C)');
    go(`e:${id}`);
  };
  return (<div className="formwrap">
    <nav className="findex noprint" aria-label="Forms and inputs">
      <input className="fsearch" placeholder="Find a line… (salary, QBI, 1a)" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Find a line on any form" onKeyDown={(e) => { if (e.key === 'Enter' && hits[0]) jump(hits[0].f.id, hits[0].i); if (e.key === 'Escape') setQ(''); }} />
      {hits.length > 0 && <div className="fhits">{hits.map(({ f, l, i }) => <button key={f.id + i} onClick={() => jump(f.id, i)}><b>{l.label}</b><span>{f.label}{l.path !== undefined ? ' · entry' : ''}</span></button>)}</div>}
      {q.trim().length >= 2 && hits.length === 0 && <div className="fhits"><span className="muted" style={{ padding: 6, fontSize: 12 }}>No line matches “{q}”.</span></div>}
      <div className="fmode"><button className={mode === 'forms' ? 'on' : ''} onClick={() => setMode('forms')} title="Every line of each form, in form order">Forms</button><button className={mode === 'inputs' ? 'on' : ''} onClick={() => setMode('inputs')} title="Only the amounts you enter, grouped by form and section">Inputs</button></div>
      {groups.map((g) => (<div key={g}><div className="fgroup">{g}</div>
        {forms.filter((f) => f.group === g).map((f) => (<div key={f.id}>
          <button className={`fitem ${g === G2 ? 'nested' : ''} ${cur.id === f.id ? 'on' : ''}`} onClick={() => go(f.id)}>{f.label}</button>
          {cur.id === f.id && f.lines.map((l, i) => (l.head ? <button key={i} className="fsub" onClick={() => go(f.id, i)}>{l.label}<span>{inputsIn(f, i) || ''}</span></button> : null))}
        </div>))}
        {g === G1 && cur.id === 'docs' && <div className="fadd">{['W-2', '1099-INT', '1099-DIV', '1099-B long', '1099-B short', '1099-R IRA', '1099-R pension', 'SSA-1099', '1099-MISC / G', '1099-NEC'].map((k) => <button key={k} onClick={() => addDoc(k)}>+ {k}</button>)}</div>}
        {g === G2 && <div className="fadd"><button onClick={() => add('C')}>+ Schedule C</button><button onClick={() => add('E')}>+ Schedule E rental</button><button onClick={() => add('F')}>+ Schedule F</button><button onClick={() => add('sale')}>+ Add a sale</button></div>}
      </div>))}
      <div className="fkey"><span className="bluekey">Blue</span> = entered, type to change<br /><u>Underlined</u> = calculated, click to see how<br /><b>+ detail</b> = break a field into lines that add up to it<br /><b>/</b> find a line · <b>Enter</b> next field · <b>Alt+↑↓</b> next form</div>
    </nav>
    <div className="fbody"><FormTable formId={cur.id} title={mode === 'inputs' ? `Inputs — ${cur.label}` : cur.title} sub={mode === 'inputs' ? 'Entered amounts only. Bold lines are the form totals they feed.' : cur.sub}
      lines={mode === 'inputs' ? cur.lines.filter((l, i, all) => (l.head ? all.slice(i + 1, (() => { const n = all.slice(i + 1).findIndex((x) => x.head); return n < 0 ? all.length : i + 1 + n; })()).some((x) => x.path !== undefined) : l.path !== undefined || l.strong)).map((l) => (l.path !== undefined ? { ...l, indent: false } : l)) : cur.lines}
      r={r} facts={facts} name={name} onEdit={onEdit} edited={edited} details={details} setDetail={setDetail} base={mode === 'forms' ? base : undefined} hl={hl && hl.form === cur.id && mode === 'forms' ? hl.line : undefined} onRemove={onRemove} onText={onText} /></div>
  </div>);
}
