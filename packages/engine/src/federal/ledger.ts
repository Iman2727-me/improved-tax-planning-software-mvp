/**
 * Tax attributes ledger: closing balances for every carryforward, by activity and origin year.
 * The engine reads opening rows from the facts and emits closing rows; multi-year projection feeds
 * each year's closing rows into the next year's facts.
 */
import { D, Decimal, ZERO, min, pos, sum } from '../decimal.ts';
import type { Graph } from '../graph.ts';
import type { AttrKind, AttrRow } from '../types.ts';
import type { Ctx } from './ctx.ts';

export function defineLedger(g: Graph, c: Ctx): void {
  // Capital Loss Carryover Worksheet (Schedule D instructions).
  const worksheet = (g: Graph) => {
    const l2 = pos(g.v('f1040.capitalGain').neg());
    const l1 = g.v('f1040.agi').minus(g.v('f1040.deductions'));
    const l3 = pos(l1.plus(l2));
    const l4 = min(l2, l3);
    const st = g.v('schD.shortTerm'), lt = g.v('schD.longTerm');
    const l5 = pos(st.neg());
    const l7 = l4.plus(pos(lt));
    const l8 = pos(l5.minus(l7));
    const l9 = pos(lt.neg());
    const l12 = pos(st).plus(pos(l4.minus(l5)));
    const l13 = pos(l9.minus(l12));
    return { short: l8, long: l13 };
  };
  g.def('schD.carryoverShort', { label: 'Short-term capital loss carried to next year', form: 'Schedule D', cite: 'Capital Loss Carryover Worksheet line 8', formula: 'Short-term loss not used against long-term gain or the capital loss deduction' },
    (g) => (g.v('schD.net').gte(0) ? ZERO : worksheet(g).short));
  g.def('schD.carryoverLong', { label: 'Long-term capital loss carried to next year', form: 'Schedule D', cite: 'Capital Loss Carryover Worksheet line 13', formula: 'Long-term loss not used against short-term gain or the capital loss deduction' },
    (g) => (g.v('schD.net').gte(0) ? ZERO : worksheet(g).long));
  g.def('credits.amtCreditCarryforward', { label: 'Minimum tax credit carried to next year', form: '8801', cite: 'Form 8801 line 26; IRC 53(b)', formula: 'Credit carried in − credit used + AMT paid this year (treated as arising from timing items; exclusion items are not separated)' },
    (g) => c.attrSum(g, 'amtCredit').minus(g.v('credits.amtCredit')).plus(g.v('amt.tax')));
}

/** Reduce opening rows oldest-first by the amount used; keeps origin years and logs usage. */
function consumeFifo(rows: AttrRow[], used: Decimal, year: number): AttrRow[] {
  let left = used;
  const out: AttrRow[] = [];
  for (const r of [...rows].sort((a, b) => a.originYear - b.originYear)) {
    const amt = D(r.amount);
    const take = min(amt, left);
    left = left.minus(take);
    const remaining = amt.minus(take);
    const usedLog = take.gt(0) ? [...(r.used ?? []), { year, amount: take.toString() }] : r.used;
    if (remaining.gt(0)) {
      const ratio = amt.gt(0) ? remaining.div(amt) : ZERO;
      out.push({ ...r, amount: remaining.toFixed(2), ...(r.qbi !== undefined ? { qbi: D(r.qbi).times(ratio).toFixed(2) } : {}), used: usedLog });
    }
  }
  return out;
}

const fmt = (x: Decimal) => x.toDecimalPlaces(2).toString();

export function closingAttributes(g: Graph, c: Ctx): AttrRow[] {
  const year = c.year;
  const out: AttrRow[] = [];
  const val = (id: string) => { try { return g.v(id); } catch { return ZERO; } };
  const rollPool = (kind: AttrKind, activityId: string | undefined, closing: Decimal, closingQbi?: Decimal) => {
    const opening = c.attrs(kind, activityId);
    const openTotal = sum(opening.map((r) => D(r.amount)));
    if (closing.lte(0)) return;
    if (closing.lte(openTotal)) {
      // Net usage: consume oldest first.
      const rows = consumeFifo(opening, openTotal.minus(closing), year);
      if (closingQbi !== undefined && rows.length) {
        const tot = sum(rows.map((r) => D(r.amount)));
        for (const r of rows) r.qbi = fmt(tot.gt(0) ? closingQbi.times(D(r.amount)).div(tot) : ZERO);
      }
      out.push(...rows);
    } else {
      // Net addition: keep the old rows and add a row for this year.
      const added = closing.minus(openTotal);
      const openQbi = sum(opening.map((r) => D(r.qbi ?? 0)));
      out.push(...opening.map((r) => ({ ...r })));
      out.push({
        id: `${kind}-${activityId ?? 'hh'}-${year}`, kind, activityId, originYear: year, amount: fmt(added),
        ...(closingQbi !== undefined ? { qbi: fmt(pos(closingQbi.minus(openQbi))) } : {}),
      });
    }
  };

  rollPool('nol', undefined, val('nol.carryforward'));
  rollPool('qbiLoss', undefined, val('qbi.lossCarryforward'));
  rollPool('reitPtpLoss', undefined, val('qbi.reitPtpCarryforward'));
  rollPool('charitable', undefined, val('schA.charityCarryforward'));
  rollPool('capLossShort', undefined, val('schD.carryoverShort'));
  rollPool('capLossLong', undefined, val('schD.carryoverLong'));
  rollPool('amtCredit', undefined, val('credits.amtCreditCarryforward'));

  for (const e of c.entities) {
    const a = e.id;
    rollPool('passive', a, val(`passive[${a}].suspended`), val(`passive[${a}].suspendedQbi`));
    rollPool('basisSuspended', a, val(`basis[${a}].suspended`), val(`basis[${a}].suspendedQbi`));
    rollPool('atRiskSuspended', a, val(`atRisk[${a}].suspended`), val(`atRisk[${a}].suspendedQbi`));
    const s179 = val(`act[${a}].sec179`).plus(sum(c.attrs('sec179', a).map((r) => D(r.amount)))).minus(val(`act[${a}].sec179Allowed`));
    rollPool('sec179', a, s179);
    // Basis and at-risk are balances, not pools: one row each, restated every year.
    const setBalance = (kind: AttrKind, v: Decimal) => {
      const opening = c.attrs(kind, a);
      if (!opening.length) return;
      out.push({ id: opening[0]!.id, kind, activityId: a, originYear: year, amount: fmt(v) });
    };
    if (e.kind !== 'soleProp' && e.kind !== 'rental') {
      const stockKind: AttrKind = e.kind === 'scorp' || (e.kind === 'externalK1' && e.entityType === 'scorp') ? 'stockBasis' : 'partnerBasis';
      setBalance(stockKind, val(`basis[${a}].end`));
      if (stockKind === 'stockBasis') setBalance('debtBasis', val(`basis[${a}].debtEnd`));
    }
    setBalance('atRisk', val(`atRisk[${a}].end`));
  }
  return out;
}
