/**
 * State returns and pass-through entity tax, simplified for planning.
 * Kansas (K-40) and Missouri (MO-1040): resident and nonresident, credit for tax paid to the other
 * state, and each state's PTET election. Computation outline and sources:
 * packages/law/research/states-ks-mo-notes.md. Not computed: part-year returns, city earnings taxes,
 * Missouri's separate per-spouse computation, pension exemptions other than Social Security.
 */
import { D, Decimal, ZERO, max, min, pos, sum, taxFromBrackets } from '../decimal.ts';
import type { Graph } from '../graph.ts';
import type { Entity, StateCode } from '../types.ts';
import type { Ctx } from '../federal/ctx.ts';

const SUPPORTED = ['KS', 'MO'];
const NAME: Record<string, string> = { KS: 'Kansas', MO: 'Missouri' };

export function defineStates(g: Graph, c: Ctx): void {
  const f = c.facts;
  const home: StateCode | undefined = f.residency?.[0]?.state;
  const pass = c.entities.filter((e): e is Extract<Entity, { kind: 'scorp' | 'partnership' }> => e.kind === 'scorp' || e.kind === 'partnership');
  const share = (e: Entity, st: StateCode): Decimal => {
    const ap = e.apportionment ?? (e.state ? { [e.state]: 1 } : home ? { [home]: 1 } : {});
    return D(ap[st] ?? 0);
  };

  // ---- Entity-level PTET -------------------------------------------------------------------------
  for (const e of pass) {
    g.def(`ptet[${e.id}].incomeBeforeTax`, { label: `${e.name}: income before the entity-level state tax`, form: 'PTET', cite: 'K-120S; MO-PTE', formula: 'Ordinary business income before deducting PTET' },
      (g) => g.v(`ent[${e.id}].grossProfit`).minus(g.v(`ent[${e.id}].operatingExpenses`)).minus(g.v(`ent[${e.id}].depreciation`))
        .minus(e.kind === 'scorp' ? g.v(`ent[${e.id}].officerComp`).plus(g.v(`ent[${e.id}].officerPayrollTax`)).plus(g.v(`ent[${e.id}].retirement`)) : g.v(`ent[${e.id}].guaranteedPayments`)));
    const elected = SUPPORTED.filter((st) => e.ptet?.[st]?.elected);
    for (const st of elected) {
      g.def(`ptet[${e.id}:${st}].tax`, {
        label: `${e.name}: ${NAME[st]} pass-through entity tax`, form: st === 'KS' ? 'K-120S' : 'MO-PTE',
        cite: st === 'KS' ? 'K.S.A. 79-32,284 et seq.; Form K-120S lines 27–32' : 'RSMo 143.436; Form MO-PTE, Schedule PTE-BD',
        formula: st === 'KS'
          ? 'Top Kansas rate × (income attributable to Kansas, or 100% of a Kansas-resident owner’s share when the business is outside Kansas)'
          : 'Top Missouri rate × Missouri-source income after the 20% business income deduction',
      }, (g) => {
        const inc = pos(g.v(`ptet[${e.id}].incomeBeforeTax`));
        const rate = g.lawv(`states.${st}.ptet.rate`);
        if (st === 'KS') {
          const frac = home === 'KS' ? max(share(e, 'KS'), g.v(`act[${e.id}].pct`)) : share(e, 'KS');
          return inc.times(frac).times(rate);
        }
        return inc.times(share(e, 'MO')).times(D(1).minus(g.lawv('states.MO.businessIncomeDeduction.pct'))).times(rate);
      });
      g.def(`ptet[${e.id}:${st}].paid`, { label: `${e.name}: ${NAME[st]} PTET paid during the year`, form: 'PTET', cite: 'IRS Notice 2020-75 (deductible when paid)', formula: 'Amount entered by the preparer, or the computed tax when none is entered' },
        (g) => (e.ptet?.[st]?.paidInYear !== undefined ? g.in(`entities[${e.id}].ptet.${st}.paidInYear`, `${e.name}: ${st} PTET paid`) : g.v(`ptet[${e.id}:${st}].tax`)));
    }
    g.def(`ptet[${e.id}].paidTotal`, { label: `${e.name}: total state entity-level tax paid`, form: 'PTET', cite: 'IRS Notice 2020-75', formula: 'Sum over electing states' },
      (g) => sum(elected.map((st) => g.v(`ptet[${e.id}:${st}].paid`))));
  }
  const hhPtet = (g: Graph, st: StateCode) => sum(pass.filter((e) => e.ptet?.[st]?.elected).map((e) => g.v(`ptet[${e.id}:${st}].paid`).times(g.v(`act[${e.id}].pct`))));

  // ---- Which states need a return ----------------------------------------------------------------
  const wagesIn = (g: Graph, st: StateCode) => sum((f.w2s ?? []).filter((w) => (w.state ?? home) === st).map((w) => g.in(`w2s[${w.id}].wages`, `W-2 wages: ${w.employer}`)))
    .plus(sum(c.scorps.flatMap((e) => e.officers.filter((o) => (o.workState ?? e.state ?? home) === st).map((o) => g.v(`off[${e.id}:${o.id}].box1`)))));
  const bizIn = (g: Graph, st: StateCode) => sum(c.entities.map((e) => g.v(`act[${e.id}].taxable`).plus(g.v(`act[${e.id}].guaranteed`)).times(share(e, st))));
  const touched = new Set<StateCode>();
  if (home) touched.add(home);
  for (const e of c.entities) for (const st of Object.keys(e.apportionment ?? (e.state ? { [e.state]: 1 } : {}))) touched.add(st);
  for (const w of f.w2s ?? []) if (w.state) touched.add(w.state);
  for (const e of c.scorps) for (const o of e.officers) if (o.workState) touched.add(o.workState);
  const states = [...touched].filter((s) => SUPPORTED.includes(s));
  // Nonresident states first, so the resident state can credit their tax.
  states.sort((a, b) => (a === home ? 1 : 0) - (b === home ? 1 : 0));
  const married = c.fs === 'mfj' || c.fs === 'mfs';
  const agedBlind = c.filers.reduce((n, p) => n + (c.age(p) >= 65 ? 1 : 0) + (p.blind ? 1 : 0), 0);

  for (const st of states) {
    const k = `st[${st}]`;
    const L = (key: string) => `states.${st}.${key}`;
    const resident = st === home;
    const form = st === 'KS' ? 'K-40' : 'MO-1040';
    g.def(`${k}.sourceIncome`, { label: `${NAME[st]}-source income`, form, cite: st === 'KS' ? 'Schedule S Part B' : 'Form MO-NRI Part B', formula: `Wages for work in ${NAME[st]} + business and rental income apportioned to ${NAME[st]}` },
      (g) => wagesIn(g, st).plus(bizIn(g, st)));
    g.def(`${k}.taxAddback`, { label: `${NAME[st]}: state taxes deducted by pass-through entities, added back`, form, cite: st === 'KS' ? 'Schedule S line A8; K.S.A. 79-32,117(b)' : 'MO-A Part 1 line 2', formula: 'Household share of all states’ PTET deducted on the federal entity returns' },
      (g) => sum(pass.map((e) => g.v(`ptet[${e.id}].paidTotal`).times(g.v(`act[${e.id}].pct`)))));
    g.def(`${k}.agi`, {
      label: `${NAME[st]} adjusted gross income`, form, cite: st === 'KS' ? 'K-40 line 3' : 'MO-1040 line 6',
      formula: st === 'KS' ? 'Federal AGI + state tax addback − Social Security included in federal AGI'
        : 'Federal AGI + state tax addback − capital gain (2025 law) − 20% of Missouri-source business income − Social Security (age 62 or older)',
    }, (g) => {
      const base = g.v('f1040.agi').plus(g.v(`${k}.taxAddback`));
      if (st === 'KS') return base.minus(g.v('f1040.ssTaxable'));
      const bid = pos(sum(c.entities.filter((e) => e.kind !== 'rental').map((e) => g.v(`act[${e.id}].taxable`).times(share(e, 'MO'))))).times(g.lawv('states.MO.businessIncomeDeduction.pct'));
      const ss = c.filers.some((p) => c.age(p) >= 62) ? g.v('f1040.ssTaxable') : ZERO;
      return pos(base.minus(pos(g.v('f1040.capitalGain'))).minus(bid).minus(ss));
    });
    g.def(`${k}.deductions`, {
      label: `${NAME[st]} deductions and exemptions`, form, cite: st === 'KS' ? 'K-40 lines 4–5; Kansas Schedule A' : 'MO-1040 lines 9–14; MO-A Part 2',
      formula: st === 'KS' ? 'Larger of the Kansas standard deduction or Kansas itemized deductions (no state income tax, no SALT cap) + personal and dependent exemptions'
        : 'Federal income tax deduction (a percentage of federal tax by Missouri AGI, capped) + larger of the federal standard deduction or Missouri itemized deductions (only if itemizing federally)',
    }, (g) => {
      if (st === 'KS') {
        const std = g.lawv(L(`stdDeduction.${c.fs}`)).plus(D(g.lawTable<Record<string, number>>(L('stdAdditionalAgedBlind'))[c.fs] ?? 0).times(agedBlind));
        const item = g.v('schA.medical').plus(g.in('itemized.realEstateTax', 'Real estate taxes')).plus(g.in('itemized.personalPropertyTax', 'Personal property taxes')).plus(g.v('schA.interest')).plus(g.v('schA.charityLimit'));
        const ex = D(g.lawTable<Record<string, number>>(L('exemption.perFiler'))[c.fs] ?? 0).plus(g.lawv(L('exemption.perDependent')).times(c.dependents.length + (c.fs === 'hoh' ? 1 : 0)));
        return max(std, item).plus(ex);
      }
      const ftd = g.lawTable<{ maxSingle: number; maxMfj: number; phaseout: Array<{ agiUpTo: number | null; pct: string }> }>(L('federalTaxDeduction'));
      const agi = g.v(`${k}.agi`);
      const tier = ftd.phaseout.find((t) => t.agiUpTo === null || agi.lte(t.agiUpTo))!;
      const fedDed = min(g.v('f1040.taxAfterCredits').times(tier.pct), married ? ftd.maxMfj : ftd.maxSingle);
      const before = g.v('schA.saltBeforeCap');
      const stateTaxDeducted = before.isZero() ? ZERO : g.v('schA.salt').times(g.v('schA.stateIncomeTax')).div(before);
      const item = g.v('ded.itemizing').gt(0) ? g.v('schA.total').minus(stateTaxDeducted) : ZERO;
      return fedDed.plus(max(g.v('std.total'), item)).plus(c.fs === 'hoh' ? 1400 : 0);
    });
    g.def(`${k}.taxableIncome`, { label: `${NAME[st]} taxable income`, form, cite: st === 'KS' ? 'K-40 line 7' : 'MO-1040 line 29', formula: 'State AGI − deductions and exemptions (not below zero)' },
      (g) => pos(g.v(`${k}.agi`).minus(g.v(`${k}.deductions`))));
    g.def(`${k}.taxAllIncome`, { label: `${NAME[st]} tax on all income`, form, cite: st === 'KS' ? 'K-40 line 8; K.S.A. 79-32,110' : 'MO-1040 line 30; RSMo 143.011', formula: 'Taxable income through the state rate schedule' },
      (g) => taxFromBrackets(g.v(`${k}.taxableIncome`), g.lawTable<Array<[number | null, string]>>(L(`brackets.${c.fs}`))));
    g.def(`${k}.allocationPct`, { label: `${NAME[st]} income percentage`, unit: 'rate', form, cite: st === 'KS' ? 'Schedule S line B23; K-40 line 9' : 'Form MO-NRI Part C; MO-1040 line 32', formula: resident ? 'Residents are taxed on all income: 100%' : `${NAME[st]}-source income ÷ state AGI, not over 100%` },
      (g) => {
        if (resident) return D(1);
        const agi = g.v(`${k}.agi`);
        const pct = agi.lte(0) ? ZERO : min(1, pos(g.v(`${k}.sourceIncome`).plus(st === 'MO' ? ZERO : ZERO)).div(agi));
        return st === 'MO' ? pct.toDecimalPlaces(2) : pct.toDecimalPlaces(6);
      });
    g.def(`${k}.taxBeforeCredits`, { label: `${NAME[st]} income tax before credits`, form, cite: st === 'KS' ? 'K-40 line 12' : 'MO-1040 line 33', formula: 'Tax on all income × income percentage' },
      (g) => g.v(`${k}.taxAllIncome`).times(g.v(`${k}.allocationPct`)));
    g.def(`${k}.otherStateCredit`, {
      label: `${NAME[st]} credit for tax paid to other states`, form, cite: st === 'KS' ? 'K-40 line 13; K.S.A. 79-32,111' : 'Form MO-CR; MO-1040 line 31',
      formula: 'Residents only. For each other state: smaller of tax paid there (individual tax plus the owner’s share of that state’s PTET) and this state’s tax × that state’s income ÷ state AGI',
    }, (g) => {
      if (!resident) return ZERO;
      const agi = g.v(`${k}.agi`);
      return sum(states.filter((o) => o !== st).map((o) => {
        const paid = pos(g.v(`st[${o}].taxBeforeCredits`).minus(g.v(`st[${o}].ptetCredit`))).plus(hhPtet(g, o));
        const limit = agi.lte(0) ? ZERO : g.v(`${k}.taxBeforeCredits`).times(min(1, pos(g.v(`st[${o}].sourceIncome`)).div(agi)));
        return min(paid, limit);
      }));
    });
    g.def(`${k}.ptetCredit`, {
      label: `${NAME[st]} credit for entity-level tax paid`, form, cite: st === 'KS' ? 'K-40 line 25; Form K-9 (refundable)' : 'Form MO-TC code SPA (not refundable; excess carries forward)',
      formula: st === 'KS' ? 'Owner’s share of Kansas PTET paid (refundable)' : 'Owner’s share of Missouri PTET paid, not more than Missouri tax',
    }, (g) => (st === 'KS' ? hhPtet(g, st) : min(hhPtet(g, st), g.v(`${k}.taxBeforeCredits`))));
    g.def(`${k}.tax`, { label: `${NAME[st]} individual income tax after credits`, form, cite: st === 'KS' ? 'K-40 lines 18 and 25' : 'MO-1040 line 36 less line 42', formula: 'Tax before credits − other-state credit − entity-level tax credit (Kansas: can be a refund)' },
      (g) => {
        const t = pos(g.v(`${k}.taxBeforeCredits`).minus(g.v(`${k}.otherStateCredit`))).minus(g.v(`${k}.ptetCredit`));
        return st === 'KS' ? t : pos(t);
      });
    g.def(`${k}.paid`, { label: `${NAME[st]} withholding and estimates paid`, form, cite: st === 'KS' ? 'K-40 lines 19–20' : 'MO-1040 lines 37–38', formula: 'State withholding on wages for work in the state + estimated payments to the state' },
      (g) => sum((f.w2s ?? []).filter((w) => (w.state ?? home) === st).map((w) => g.in(`w2s[${w.id}].stateWithholding`, `State withholding: ${w.employer}`)))
        .plus(sum(c.scorps.flatMap((e) => e.officers.filter((o) => (o.workState ?? e.state ?? home) === st).map((o) => g.in(`entities[${e.id}].officers[${o.id}].stateWithholding`, `${e.name}: state withholding`)))))
        .plus(st === home ? sum((f.retirement?.distributions ?? []).map((d) => g.in(`retirement.distributions[${d.id}].stateWithholding`, 'State withholding on retirement distribution'))) : ZERO)
        .plus(sum((f.payments?.stateEstimates?.[st] ?? []).map((_, i) => g.in(`payments.stateEstimates.${st}.${i}`, `${st} estimated payment Q${i + 1}`)))));
    g.def(`${k}.safeHarbor`, {
      label: `${NAME[st]} estimated tax: required to avoid a penalty`, form: st === 'KS' ? 'K-40ES' : 'MO-1040ES',
      cite: st === 'KS' ? 'Form K-40ES instructions (2026): smaller of 90% of this year’s tax or 100% of last year’s' : 'Form MO-1040ES instructions (2026): smaller of last year’s tax or 90% of this year’s',
      formula: 'Smaller of 90% of this year’s state tax and 100% of last year’s state tax (the 90% test alone when last year’s tax is not on file)',
    }, (g) => {
      g.lawTable(L('estimatedTax.safeHarbor'));
      const cur = pos(g.v(`${k}.tax`)).times('0.9');
      if (f.priorYear?.stateTax?.[st] === undefined) return cur;
      return min(cur, pos(g.in(`priorYear.stateTax.${st}`, `Prior-year ${NAME[st]} tax`)));
    });
    g.def(`${k}.estShortfall`, { label: `${NAME[st]} estimated tax still needed for safe harbor`, form: st === 'KS' ? 'K-40ES' : 'MO-1040ES', cite: st === 'KS' ? 'Form K-40ES' : 'Form MO-1040ES', formula: 'Required payment − state withholding and estimates already paid or scheduled (not below zero)' },
      (g) => pos(g.v(`${k}.safeHarbor`).minus(g.v(`${k}.paid`))));
    g.def(`${k}.balanceDue`, { label: `${NAME[st]} balance due (refund if negative)`, form, cite: st === 'KS' ? 'K-40 line 28 / 33' : 'MO-1040 line 49 / 51', formula: 'Tax after credits − withholding and estimates' },
      (g) => g.v(`${k}.tax`).minus(g.v(`${k}.paid`)));
  }
  g.def('state.totalTax', { label: 'State income tax, all states', form: 'State', cite: 'K-40; MO-1040', formula: 'Sum of each state’s individual income tax after credits' },
    (g) => sum(states.map((st) => g.v(`st[${st}].tax`))));
  const unsupported = [...touched].filter((s) => !SUPPORTED.includes(s));
  if (unsupported.length) (f.notModeled ??= []).push(...unsupported.filter((s) => !(f.notModeled ?? []).some((n) => n.item.includes(s))).map((s) => ({ item: `${s} state income tax`, detail: 'Only Kansas and Missouri are computed in this build' })));
}
