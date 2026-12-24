import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { D, type YearResult } from '@taxplan/engine';

export const fmt = (v: string | number | undefined, unit: string = 'money'): string => {
  if (v === undefined || v === '') return '—';
  const n = Number(v);
  if (unit === 'rate') return `${(n * 100).toFixed(2).replace(/\.?0+$/, '')}%`;
  if (unit === 'flag') return n > 0 ? 'Yes' : 'No';
  if (unit === 'count') return String(n);
  const r = Math.round(n);
  return r < 0 ? `(${Math.abs(r).toLocaleString('en-US')})` : r.toLocaleString('en-US');
};
export const delta = (a: string | number, b: string | number): string => {
  const d = Math.round(Number(b) - Number(a));
  return d === 0 ? '' : `${d > 0 ? '+' : '−'}${Math.abs(d).toLocaleString('en-US')}`;
};

export interface TraceTarget { result: YearResult; id: string; scenarioName: string }
export const TraceCtx = createContext<(t: TraceTarget) => void>(() => {});

/** A number that opens its trace when clicked. */
export function Num({ r, id, scenarioName = '', className = '' }: { r: YearResult | undefined; id: string; scenarioName?: string; className?: string }) {
  const open = useContext(TraceCtx);
  const n = r?.nodes[id];
  const cur = n?.value;
  const prev = useRef(cur);
  const [flash, setFlash] = useState(0);
  useEffect(() => { if (prev.current !== cur) { prev.current = cur; setFlash((f) => f + 1); } }, [cur]);
  if (!r || !n) return <span className="muted">—</span>;
  return (
    <button key={flash} className={`num ${flash ? 'flash' : ''} ${n.override ? 'overridden' : ''} ${n.error ? 'err' : ''} ${className}`} title={n.error ? n.error : `${n.label} — click to see how this was computed`} onClick={() => open({ result: r, id, scenarioName })}>
      {n.error ? 'unverified' : fmt(n.value, n.unit)}{n.override ? <sup title="Preparer override"> ✎</sup> : null}
    </button>
  );
}
export const v = (r: YearResult | undefined, id: string): number => { const n = r?.nodes[id]; return n && !n.error && n.value !== '' ? D(n.value).toNumber() : 0; };

const GLOSSARY: Record<string, string> = {
  QBI: 'Qualified business income deduction: a deduction of up to 20% of the profit from a pass-through business, with limits that depend on income, wages paid and the type of business.',
  AGI: 'Adjusted gross income: total income minus a short list of adjustments. Many limits and phase-outs are measured against it.',
  PTET: 'Pass-through entity tax: the business pays the state income tax itself, which makes it deductible federally without the personal cap on state tax deductions.',
  NIIT: 'Net investment income tax: an extra 3.8% on investment income for higher-income households.',
  AMT: 'Alternative minimum tax: a second tax calculation with fewer deductions; you pay whichever is higher.',
  IRMAA: 'A surcharge on Medicare premiums for higher-income retirees, based on income from two years earlier.',
  'K-1': 'The form a partnership or S corporation gives each owner showing their share of income to report on their own return.',
  SSTB: 'Specified service trade or business: fields such as health, law, accounting and consulting. Their QBI deduction phases out at higher incomes.',
  NOL: 'Net operating loss: a business loss larger than the year’s other income, carried forward to reduce taxable income in later years.',
  RMD: 'Required minimum distribution: the amount the law requires you to withdraw from retirement accounts each year once you reach a certain age.',
  SALT: 'State and local taxes. The federal deduction for them is capped on a personal return.',
  'Sec. 179': 'An election to deduct the full cost of equipment in the year it is bought instead of depreciating it over several years.',
  UBIA: 'The original cost of the business’s depreciable property; it can raise the QBI wage limit.',
  'Safe harbor': 'The amount of tax you must have paid in during the year to avoid an underpayment penalty.',
};
export function Term({ t, children }: { t: keyof typeof GLOSSARY | string; children?: ReactNode }) {
  return <abbr className="term" title={GLOSSARY[t] ?? ''} tabIndex={0}>{children ?? t}</abbr>;
}
export { GLOSSARY };
