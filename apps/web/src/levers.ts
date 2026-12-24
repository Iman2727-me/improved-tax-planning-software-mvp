/** Guided levers for the nine planning questions. Each lever turns a few answers into named, reversible changes. */
import type { Change, Entity, Household, YearFacts } from '@taxplan/engine';

export interface Field { key: string; label: string; type: 'money' | 'number' | 'select' | 'bool' | 'text'; options?: Array<{ value: string; label: string }>; default: unknown; help?: string }
export interface LeverDef {
  id: string; n: number; title: string; question: string; rules: string; fields: Field[];
  build: (v: Record<string, any>) => Change[];
  optimize?: { path: string; min: number; max: number; step: number; label: string; current: number };
  /** After a trial run, the amounts the engine actually allowed (so the change list never shows a requested placeholder). */
  actual?: (r: import('@taxplan/engine').YearResult) => Record<string, number>;
}
const uid = () => Math.random().toString(36).slice(2, 9);
const money = (n: unknown) => `$${Math.round(Number(n ?? 0)).toLocaleString('en-US')}`;
const ch = (label: string, path: string, value: unknown, extra: Partial<Change> = {}): Change => ({ id: uid(), label, path, op: 'set', value, ...extra });

export function leversFor(h: Household): LeverDef[] {
  const y = h.planYear;
  const f: YearFacts = h.years[y]!;
  const out: LeverDef[] = [];
  const ents = (f.entities ?? []) as Entity[];
  const biz = ents.filter((e) => e.kind === 'scorp' || e.kind === 'partnership' || e.kind === 'soleProp');

  for (const e of ents) if (e.kind === 'scorp') for (const o of e.officers) {
    const who = f.people.find((p) => p.id === o.id)?.name ?? o.id;
    const path = `entities[${e.id}].officers[${o.id}].wages`;
    const cur = Number(o.wages);
    out.push({
      id: `salary-${e.id}-${o.id}`, n: 1, title: `S corp salary: ${who}`, question: 'What salary minimizes total tax (income tax + payroll tax, including the QBI effect)?',
      rules: 'Salary must be reasonable compensation for the work done; you set the range. Salary is subject to Social Security and Medicare tax; profit left in the company is not, but salary also counts as W-2 wages for the QBI wage limit.',
      fields: [{ key: 'wages', label: `Salary for ${y}`, type: 'money', default: cur }],
      build: (v) => [ch(`${who} salary ${money(v.wages)}`, path, Number(v.wages), { lever: 'salary' })],
      optimize: { path, min: Math.max(20000, Math.round(cur * 0.5 / 5000) * 5000), max: Math.round(cur * 1.8 / 5000) * 5000, step: 5000, label: `${who} salary`, current: cur },
    });
  }

  for (const e of biz) out.push({
    id: `purchase-${e.id}`, n: 2, title: `Equipment purchase: ${e.name}`, question: 'Sec. 179, bonus depreciation, or regular depreciation on a purchase, and how much?',
    rules: 'Sec. 179 is limited to business income and an annual dollar cap; any excess carries forward. Bonus depreciation is 100% for property acquired after January 19, 2025 and has no income limit. Regular depreciation spreads the cost over the recovery period.',
    fields: [
      { key: 'description', label: 'What is being bought', type: 'text', default: 'Heavy-duty truck' },
      { key: 'cost', label: 'Cost', type: 'money', default: 150000 },
      { key: 'cls', label: 'Recovery period', type: 'select', default: '5', options: [{ value: '5', label: '5-year (vehicles, computers)' }, { value: '7', label: '7-year (equipment, furniture)' }, { value: '15', label: '15-year (improvements)' }] },
      { key: 'method', label: 'How to write it off', type: 'select', default: 'sec179', options: [{ value: 'regular', label: 'Regular depreciation' }, { value: 'sec179', label: 'Sec. 179 (amount below)' }, { value: 'bonus', label: 'Bonus depreciation' }] },
      { key: 'sec179', label: 'Sec. 179 amount', type: 'money', default: 150000, help: 'Used only when Sec. 179 is chosen' },
    ],
    build: (v) => [{ id: uid(), lever: 'purchase', op: 'append', path: `entities[${e.id}].assets`, year: y,
      label: `${v.description} ${money(v.cost)}: ${v.method === 'sec179' ? `Sec. 179 ${money(v.sec179)}` : v.method === 'bonus' ? 'bonus depreciation' : 'regular depreciation'}`,
      value: { id: `a${uid()}`, description: String(v.description), cost: Number(v.cost), placedInService: `${y}-11-15`, recoveryClass: v.cls, acquiredAfterJan192025: true, sec179: v.method === 'sec179' ? Number(v.sec179) : 0, bonus: v.method === 'bonus' } }],
  });

  for (const p of f.people.filter((p) => p.role !== 'dependent')) {
    const bal = (f.retirement?.accounts ?? []).filter((a) => a.personId === p.id && a.kind === 'traditionalIra').reduce((s, a) => s + Number(a.balanceStart), 0);
    if (bal <= 0) continue;
    out.push({
      id: `roth-${p.id}`, n: 3, title: `Roth conversion: ${p.name}`, question: 'How much to convert this year and over the next several years?',
      rules: `Converted amounts are ordinary income in the year converted. They can raise the taxable share of Social Security and, two years later, Medicare premiums (IRMAA). Traditional IRA balance: ${money(bal)}.`,
      fields: [{ key: 'amount', label: 'Convert each year', type: 'money', default: 50000 }, { key: 'years', label: 'Number of years', type: 'number', default: 5 }],
      build: (v) => Array.from({ length: Math.max(1, Math.min(10, Number(v.years))) }, (_, i) => ({ id: uid(), lever: 'roth', op: 'append' as const, path: 'retirement.conversions', year: y + i,
        label: `Roth convert ${money(v.amount)} in ${y + i} (${p.name})`, value: { id: `conv-${p.id}-${y + i}-${uid()}`, personId: p.id, amount: Number(v.amount) } })),
    });
  }

  const cash = Number(f.itemized?.charityCash ?? 0);
  out.push({
    id: 'giving', n: 4, title: 'Itemize, bunch gifts, donor-advised fund', question: 'Itemize or take the standard deduction? Bunch two years of gifts into one?',
    rules: 'A gift to a donor-advised fund is deductible in the year it is made, even if the fund pays the charities later. Cash gifts are limited to 60% of AGI; from 2026 the first 0.5% of AGI is not deductible, and non-itemizers may deduct up to $1,000 ($2,000 joint).',
    fields: [
      { key: 'thisYear', label: `Cash gifts in ${y}`, type: 'money', default: cash * 2 },
      { key: 'nextYear', label: `Cash gifts in ${y + 1}`, type: 'money', default: 0 },
      { key: 'election', label: 'Deduction method', type: 'select', default: 'auto', options: [{ value: 'auto', label: 'Whichever is larger' }, { value: 'itemize', label: 'Force itemized' }, { value: 'standard', label: 'Force standard' }] },
    ],
    build: (v) => [
      ch(`Cash gifts ${money(v.thisYear)} in ${y}`, 'itemized.charityCash', Number(v.thisYear), { year: y, lever: 'giving' }),
      ch(`Cash gifts ${money(v.nextYear)} in ${y + 1}`, 'itemized.charityCash', Number(v.nextYear), { year: y + 1, lever: 'giving' }),
      ...(v.election !== 'auto' ? [ch(`Deduction method: ${v.election}`, 'itemized.election', v.election, { year: y, lever: 'giving' })] : []),
    ],
  });

  for (const e of ents) if (e.kind === 'scorp' || e.kind === 'partnership') out.push({
    id: `ptet-${e.id}`, n: 5, title: `State entity-level tax (PTET): ${e.name}`, question: 'Should the entity elect to pay state income tax itself?',
    rules: 'With the election the business pays the state tax and deducts it federally, outside the personal SALT cap; the owner gets a state credit. Kansas: 5.58%, refundable credit; a Kansas resident can have 100% of their share taxed. Missouri: 4.7% of Missouri-source income after a 20% deduction; the credit is not refundable.',
    fields: [{ key: 'KS', label: 'Elect in Kansas', type: 'bool', default: !!e.ptet?.KS?.elected }, { key: 'MO', label: 'Elect in Missouri', type: 'bool', default: !!e.ptet?.MO?.elected }],
    build: (v) => (['KS', 'MO'] as const).map((st) => ch(`${st} PTET ${v[st] ? 'elected' : 'not elected'} (${e.name})`, `entities[${e.id}].ptet.${st}`, { elected: !!v[st] }, { lever: 'ptet' })),
  });

  for (const e of ents) if (e.kind === 'soleProp') {
    out.push({
      id: `entity-${e.id}`, n: 6, title: `Entity type: ${e.name}`, question: 'Should this business be an S corporation?',
      rules: 'A sole proprietor pays self-employment tax on all profit. An S corporation pays payroll tax only on the owner’s salary, but must pay a reasonable salary, run payroll, and file its own return. The QBI deduction changes too, because salary is not QBI.',
      fields: [{ key: 'wages', label: 'Owner salary if S corp', type: 'money', default: 60000 }, { key: 'cost', label: 'Added yearly cost (payroll service, return)', type: 'money', default: 3000 }],
      build: (v) => [{ id: uid(), lever: 'entityType', op: 'set', path: `entities[${e.id}]`, label: `${e.name} taxed as an S corporation, salary ${money(v.wages)}`,
        value: { id: e.id, kind: 'scorp', name: e.name, ein: e.ein, sstb: e.sstb, state: e.state, ubia: e.ubia, assets: e.assets, aggregationGroup: e.aggregationGroup,
          pnl: { ...e.pnl, otherExpenses: Number(e.pnl.otherExpenses ?? 0) + Number(v.cost) },
          officers: [{ id: e.ownerId, wages: Number(v.wages), healthInsurance: Number(e.healthInsurance ?? 0), workState: e.state }],
          owners: [{ id: e.ownerId, inHousehold: true, pct: 1, materialParticipation: true }] } }],
    });
  }

  for (const e of ents) {
    if (e.kind === 'scorp') for (const o of e.officers) {
      const who = f.people.find((p) => p.id === o.id)?.name ?? o.id;
      out.push({
        id: `ret-${e.id}-${o.id}`, n: 7, title: `Retirement plan: ${who}`, question: 'How much to contribute, and what does it do to QBI?',
        rules: 'Employee 401(k) deferrals reduce W-2 wages. Employer contributions (up to 25% of salary) are deducted by the company, so they reduce K-1 income and QBI. Both are capped by annual limits; the engine applies the caps.',
        fields: [{ key: 'deferral', label: 'Employee 401(k) deferral', type: 'money', default: Number(o.deferral ?? 0) }, { key: 'employer', label: 'Employer contribution', type: 'money', default: Number(o.employerRetirement ?? 0) }, { key: 'db', label: 'Defined benefit plan contribution', type: 'money', default: Number(e.definedBenefit ?? 0) }],
        actual: (r) => ({ deferral: Number(r.nodes[`off[${e.id}:${o.id}].deferral`]?.value ?? 0), employer: Number(r.nodes[`off[${e.id}:${o.id}].employerRetirement`]?.value ?? 0) }),
        build: (v) => [ch(`${who} 401(k) deferral ${money(v.deferral)}`, `entities[${e.id}].officers[${o.id}].deferral`, Number(v.deferral), { lever: 'retirement' }),
          ch(`${who} employer contribution ${money(v.employer)}`, `entities[${e.id}].officers[${o.id}].employerRetirement`, Number(v.employer), { lever: 'retirement' }),
          ch(`Defined benefit contribution ${money(v.db)}`, `entities[${e.id}].definedBenefit`, Number(v.db), { lever: 'retirement' })],
      });
    }
    if (e.kind === 'soleProp') out.push({
      id: `ret-${e.id}`, n: 7, title: `Retirement plan: ${e.name}`, question: 'Solo 401(k), SEP, or defined benefit: how much, and what does it do to QBI?',
      rules: 'A SEP allows about 20% of net self-employment earnings. A solo 401(k) adds an employee deferral on top. Self-employed retirement deductions reduce QBI dollar for dollar.',
      fields: [{ key: 'plan', label: 'Plan type', type: 'select', default: 'solo401k', options: [{ value: 'sep', label: 'SEP' }, { value: 'solo401k', label: 'Solo 401(k)' }, { value: 'definedBenefit', label: 'Defined benefit' }, { value: 'none', label: 'None' }] },
        { key: 'deferral', label: 'Employee deferral (solo 401(k))', type: 'money', default: 24500 }, { key: 'employer', label: 'Employer contribution requested', type: 'money', default: 100000, help: 'The engine caps this at the legal maximum' }, { key: 'db', label: 'Defined benefit contribution', type: 'money', default: 0 }],
      actual: (r) => ({ deferral: Number(r.nodes[`ret[${e.id}].deferral`]?.value ?? 0), employer: Number(r.nodes[`ret[${e.id}].employerMax`]?.value ?? 0) }),
      build: (v) => [ch(`${e.name}: ${v.plan} plan, deferral ${money(v.deferral)}, employer ${money(v.employer)}`, `entities[${e.id}].retirement`, { plan: v.plan, employeeDeferral: Number(v.deferral), employerContribution: Number(v.employer), definedBenefit: Number(v.db) }, { lever: 'retirement' })],
    });
  }

  if (biz.length) out.push({
    id: 'timing', n: 8, title: 'Timing: shift income between years', question: 'Accelerate or defer income and deductions?',
    rules: 'Moves business receipts from one year to the other. A positive amount defers income from this year to next; a negative amount pulls next year’s income into this year.',
    fields: [{ key: 'entity', label: 'Business', type: 'select', default: biz[0]!.id, options: biz.map((e) => ({ value: e.id, label: e.name })) }, { key: 'amount', label: `Defer from ${y} to ${y + 1}`, type: 'money', default: 50000 }],
    build: (v) => [{ id: uid(), lever: 'timing', op: 'add', path: `entities[${v.entity}].pnl.grossReceipts`, value: -Number(v.amount), year: y, label: `Defer ${money(v.amount)} of receipts out of ${y}` },
      { id: uid(), lever: 'timing', op: 'add', path: `entities[${v.entity}].pnl.grossReceipts`, value: Number(v.amount), year: y + 1, label: `…into ${y + 1}` }],
  });
  out.push({
    id: 'harvest', n: 8, title: 'Capital gain or loss harvesting', question: 'Realize gains while in a low bracket, or losses to offset gains?',
    rules: 'Long-term gains are taxed at 0%, 15% or 20% depending on taxable income, plus 3.8% net investment income tax above the threshold. Net losses are limited to $3,000 a year; the rest carries forward.',
    fields: [{ key: 'gain', label: 'Long-term gain (negative for a loss)', type: 'money', default: 20000 }],
    build: (v) => [{ id: uid(), lever: 'harvest', op: 'append', path: 'capitalTxns', year: y, label: `Realize long-term ${Number(v.gain) >= 0 ? 'gain' : 'loss'} of ${money(Math.abs(Number(v.gain)))}`,
      value: { id: `h${uid()}`, description: 'Harvested position', term: 'long', proceeds: Math.max(0, Number(v.gain)) + 100000, basis: 100000 + Math.max(0, -Number(v.gain)) } }],
  });

  out.push({
    id: 'estimates', n: 9, title: 'Estimated payments', question: 'What should the remaining estimated payments be?',
    rules: 'No underpayment penalty if payments reach the smaller of 90% of this year’s tax or 100% of last year’s (110% if last year’s AGI was over $150,000). Use the buttons on the Estimates card to fill these from the computed safe harbor.',
    fields: [1, 2, 3, 4].map((q) => ({ key: `q${q}`, label: `Federal Q${q}`, type: 'money' as const, default: Number(f.payments?.fedEstimates?.[q - 1] ?? 0) })),
    build: (v) => [ch(`Federal estimates ${[1, 2, 3, 4].map((q) => money(v[`q${q}`])).join(' / ')}`, 'payments.fedEstimates', [1, 2, 3, 4].map((q) => Number(v[`q${q}`])), { year: y, lever: 'estimates' })],
  });
  return out.sort((a, b) => a.n - b.n);
}
