/**
 * Qualified business income deduction (IRC 199A): Forms 8995 and 8995-A with Schedules A–D.
 *
 * Order of operations follows Treas. Reg. 1.199A-1(d)(2) and the face of the forms:
 *   1. QBI, W-2 wages and UBIA per trade or business (after loss limits and owner-level deductions)
 *   2. Schedule A: SSTB applicable percentage (inside the phase-in range; excluded above it)
 *   3. Schedule B: aggregation (one column per aggregated group)
 *   4. Schedule C: loss netting and the prior-year carryforward
 *   5. Parts II and III: W-2 wage / UBIA limit and its phase-in, per business
 *   6. Schedule D: patron reduction
 *   7. Part IV: REIT/PTP component and the overall income limit
 *   8. From 2026: the minimum deduction for active QBI (IRC 199A(i))
 * Line-by-line reference: packages/law/research/qbi-form-reference.md
 */
import { D, Decimal, ZERO, ONE, max, min, pos, sum } from '../decimal.ts';
import type { Graph } from '../graph.ts';
import type { Entity } from '../types.ts';
import type { Ctx } from './ctx.ts';
import { isPassive, isQbiEligible } from './entities.ts';

export interface QbiUnit { id: string; name: string; members: Entity[]; sstb: boolean; aggregated: boolean }

/** One column of Form 8995-A per trade or business, or per aggregated group (SSTBs cannot be aggregated). */
export function qbiUnits(c: Ctx): QbiUnit[] {
  const units: QbiUnit[] = [];
  const groups = new Map<string, Entity[]>();
  for (const e of c.entities) {
    if (!isQbiEligible(e)) continue;
    if (e.aggregationGroup && !e.sstb) {
      const list = groups.get(e.aggregationGroup) ?? [];
      list.push(e);
      groups.set(e.aggregationGroup, list);
    } else {
      units.push({ id: e.id, name: e.name, members: [e], sstb: !!e.sstb, aggregated: false });
    }
  }
  for (const [gid, members] of groups) {
    if (members.length === 1) units.push({ id: members[0]!.id, name: members[0]!.name, members, sstb: false, aggregated: false });
    else units.push({ id: `agg-${gid}`, name: `Aggregation ${gid} (${members.map((m) => m.name).join(' + ')})`, members, sstb: false, aggregated: true });
  }
  return units;
}

export function defineQbi(g: Graph, c: Ctx): void {
  const f = c.facts;
  const units = qbiUnits(c);
  const eligible = c.entities.filter(isQbiEligible);

  // ---- Step 1: QBI per business after owner-level deductions --------------------------------------
  for (const e of eligible) {
    g.def(`qbiE[${e.id}].ownerDeductions`, {
      label: `${e.name}: owner-level deductions that reduce QBI`, form: '8995-A', cite: 'Treas. Reg. 1.199A-3(b)(1)(vi); Form 8995 instructions, "Determining Your Qualified Business Income"',
      formula: e.kind === 'scorp'
        ? 'Shareholder’s self-employed health insurance deduction for premiums paid by this corporation (IRS QBI FAQ A39; a documented position that can be turned off)'
        : 'Deductible half of self-employment tax + self-employed health insurance + self-employed retirement deduction attributable to this business',
    }, (g) => {
      if (e.kind === 'soleProp') return g.v(`ent[${e.id}].halfSeTax`).plus(g.v(`sehi[${e.id}].deduction`)).plus(g.v(`ret[${e.id}].deduction`));
      if (e.kind === 'partnership') return g.v(`ent[${e.id}].halfSeTax`).plus(sum(c.hhOwners(e).map((o) => g.v(`sehi[${e.id}:${o.id}].deduction`))));
      if (e.kind === 'scorp') {
        if (f.positions?.sCorpHealthInsuranceReducesQbi === false) return ZERO;
        return sum(e.officers.map((o) => g.v(`sehi[${e.id}:${o.id}].deduction`)));
      }
      return ZERO;
    });
    g.def(`qbiE[${e.id}].qbi`, {
      label: `${e.name}: qualified business income`, form: '8995-A', cite: 'Form 8995 line 1(c) / Form 8995-A line 2; IRC 199A(c)',
      formula: 'QBI after loss limits − owner-level deductions',
    }, (g) => g.v(`act[${e.id}].qbi`).minus(g.v(`qbiE[${e.id}].ownerDeductions`)));
  }

  // ---- Thresholds and the phase-in percentage ------------------------------------------------------
  const statusKey = c.fs === 'mfj' ? 'mfj' : c.fs === 'mfs' && g.lawHas('qbi.threshold.mfs') ? 'mfs' : 'other';
  g.def('qbi.threshold', { label: 'QBI threshold amount', form: '8995-A', cite: 'IRC 199A(e)(2); Form 8995-A line 21', formula: 'Indexed amount for the filing status' },
    (g) => g.lawv(`qbi.threshold.${statusKey}`));
  g.def('qbi.phaseInRange', { label: 'QBI phase-in range', form: '8995-A', cite: 'IRC 199A(b)(3)(B), (d)(3); Form 8995-A line 23', formula: '$50,000 ($100,000 joint) through 2025; $75,000 ($150,000 joint) from 2026' },
    (g) => g.lawv(`qbi.phaseInRange.${c.mfjOrOther}`));
  g.def('qbi.phaseInPct', {
    label: 'QBI phase-in percentage', unit: 'rate', form: '8995-A', cite: 'Form 8995-A line 24; Schedule A line 9',
    formula: '(Taxable income before QBI − threshold) ÷ phase-in range, between 0% and 100%',
  }, (g) => min(ONE, pos(g.v('qbi.tiBefore').minus(g.v('qbi.threshold'))).div(g.v('qbi.phaseInRange'))));
  g.def('qbi.sstbApplicablePct', {
    label: 'Applicable percentage for specified service businesses', unit: 'rate', form: '8995-A Schedule A', cite: 'Schedule A (Form 8995-A) line 10; IRC 199A(d)(3)(B)',
    formula: '100% − phase-in percentage. Above the range a specified service business does not qualify at all.',
  }, (g) => ONE.minus(g.v('qbi.phaseInPct')));

  // ---- Steps 2–3: per column, after the SSTB reduction and aggregation ------------------------------
  for (const u of units) {
    const k = `qbiU[${u.id}]`;
    const scale = (g: Graph, x: Decimal) => (u.sstb ? x.times(g.v('qbi.sstbApplicablePct')) : x);
    g.def(`${k}.qbi`, {
      label: `${u.name}: QBI entering loss netting`, form: u.sstb ? '8995-A Schedule A' : u.aggregated ? '8995-A Schedule B' : '8995-A',
      cite: u.sstb ? 'Schedule A (Form 8995-A) line 11' : u.aggregated ? 'Schedule B (Form 8995-A) line 4(c)' : 'Schedule C (Form 8995-A) line 1(a)',
      formula: u.sstb ? 'QBI × applicable percentage' : u.aggregated ? 'Sum of the members’ QBI, losses included' : 'QBI of the business',
    }, (g) => scale(g, sum(u.members.map((m) => g.v(`qbiE[${m.id}].qbi`)))));
    g.def(`${k}.w2Wages`, {
      label: `${u.name}: W-2 wages`, form: '8995-A', cite: u.sstb ? 'Schedule A (Form 8995-A) line 12' : 'Form 8995-A line 4',
      formula: u.sstb ? 'W-2 wages × applicable percentage' : 'Household share of W-2 wages (all members of an aggregation, including loss members)',
    }, (g) => scale(g, sum(u.members.map((m) => g.v(`act[${m.id}].w2Wages`)))));
    g.def(`${k}.ubia`, {
      label: `${u.name}: UBIA of qualified property`, form: '8995-A', cite: u.sstb ? 'Schedule A (Form 8995-A) line 13' : 'Form 8995-A line 7',
      formula: u.sstb ? 'UBIA × applicable percentage' : 'Household share of UBIA',
    }, (g) => scale(g, sum(u.members.map((m) => g.v(`act[${m.id}].ubia`)))));
  }

  // ---- Step 4: Schedule C loss netting ---------------------------------------------------------------
  g.def('qbi.carryforwardIn', {
    label: 'QBI loss carried in', form: '8995-A Schedule C', cite: 'Schedule C (Form 8995-A) line 2 / Form 8995 line 3',
    formula: 'Prior-year QBI loss carryforward + the QBI part of previously suspended losses released this year',
  }, (g) => c.attrSum(g, 'qbiLoss').plus(sum(eligible.map((e) => g.v(`act[${e.id}].qbiReleased`)))));
  g.def('qbi.totalLosses', { label: 'Total QBI losses to net', form: '8995-A Schedule C', cite: 'Schedule C (Form 8995-A) line 3', formula: 'Losses of businesses with negative QBI + loss carried in (as a positive number)' },
    (g) => sum(units.map((u) => pos(g.v(`qbiU[${u.id}].qbi`).neg()))).plus(g.v('qbi.carryforwardIn')));
  g.def('qbi.totalPositive', { label: 'Total QBI of businesses with income', form: '8995-A Schedule C', cite: 'Schedule C (Form 8995-A) line 4', formula: 'Sum of positive QBI amounts' },
    (g) => sum(units.map((u) => pos(g.v(`qbiU[${u.id}].qbi`)))));
  g.def('qbi.lossesNetted', { label: 'Losses netted against income', form: '8995-A Schedule C', cite: 'Schedule C (Form 8995-A) line 5', formula: 'Smaller of total losses and total positive QBI' },
    (g) => min(g.v('qbi.totalLosses'), g.v('qbi.totalPositive')));
  g.def('qbi.lossCarryforward', { label: 'QBI loss carried to next year', form: '8995-A Schedule C', cite: 'Schedule C (Form 8995-A) line 6 / Form 8995 line 16', formula: 'Total losses − losses netted this year' },
    (g) => g.v('qbi.totalLosses').minus(g.v('qbi.lossesNetted')));

  // ---- Step 5: Parts II and III per column --------------------------------------------------------------
  for (const u of units) {
    const k = `qbiU[${u.id}]`;
    g.def(`${k}.adjustedQbi`, {
      label: `${u.name}: QBI after loss netting`, form: '8995-A', cite: 'Schedule C (Form 8995-A) line 1(c); Form 8995-A line 2',
      formula: 'Positive QBI − its share of the netted losses (share = this QBI ÷ total positive QBI). Zero for a loss business.',
    }, (g) => {
      const q = g.v(`${k}.qbi`);
      const totalPos = g.v('qbi.totalPositive');
      if (q.lte(0) || totalPos.isZero()) return ZERO;
      return pos(q.minus(g.v('qbi.lossesNetted').times(q).div(totalPos)));
    });
    g.def(`${k}.twentyPct`, { label: `${u.name}: 20% of QBI`, form: '8995-A', cite: 'Form 8995-A line 3', formula: 'QBI after loss netting × 20%' },
      (g) => g.v(`${k}.adjustedQbi`).times('0.20'));
    g.def(`${k}.wageLimit`, {
      label: `${u.name}: W-2 wage and property limit`, form: '8995-A', cite: 'Form 8995-A lines 4–10; IRC 199A(b)(2)(B)',
      formula: 'Greater of 50% of W-2 wages, or 25% of W-2 wages + 2.5% of UBIA. Zero when the business has no QBI after netting.',
    }, (g) => {
      if (g.v(`${k}.adjustedQbi`).lte(0)) return ZERO;
      const w = g.v(`${k}.w2Wages`);
      return max(w.times('0.50'), w.times('0.25').plus(g.v(`${k}.ubia`).times('0.025')));
    });
    g.def(`${k}.phaseInReduction`, {
      label: `${u.name}: phased-in reduction`, form: '8995-A', cite: 'Form 8995-A Part III lines 17–25; IRC 199A(b)(3)(B)',
      formula: 'Inside the phase-in range, when the wage limit is below 20% of QBI: (20% of QBI − wage limit) × phase-in percentage',
    }, (g) => {
      const pct = g.v('qbi.phaseInPct');
      if (pct.lte(0)) return ZERO;
      const excess = pos(g.v(`${k}.twentyPct`).minus(g.v(`${k}.wageLimit`)));
      return excess.times(pct); // at 100% this equals the full wage limit
    });
    g.def(`${k}.patronReduction`, {
      label: `${u.name}: patron reduction`, form: '8995-A Schedule D', cite: 'Schedule D (Form 8995-A) lines 1–6; IRC 199A(b)(7)',
      formula: 'Smaller of 9% of QBI allocable to cooperative payments and 50% of W-2 wages allocable to them',
    }, (g) => sum(u.members.filter((m) => m.patron).map((m) => min(
      g.in(`entities[${m.id}].patron.qbiFromCoop`, `${m.name}: QBI from cooperative payments`).times('0.09'),
      g.in(`entities[${m.id}].patron.w2FromCoop`, `${m.name}: W-2 wages allocable to cooperative payments`).times('0.50')))));
    g.def(`${k}.component`, {
      label: `${u.name}: QBI component`, form: '8995-A', cite: 'Form 8995-A lines 11–15 (Form 8995 line 5 when at or below the threshold)',
      formula: '20% of QBI − phased-in reduction − patron reduction (not below zero)',
    }, (g) => pos(g.v(`${k}.twentyPct`).minus(g.v(`${k}.phaseInReduction`)).minus(g.v(`${k}.patronReduction`))));
  }
  g.def('qbi.componentTotal', { label: 'Total QBI component', form: '8995-A', cite: 'Form 8995-A lines 16 and 27 / Form 8995 line 5', formula: 'Sum of the QBI component of every business' },
    (g) => sum(units.map((u) => g.v(`qbiU[${u.id}].component`))));

  // ---- Step 7: REIT dividends and PTP income -----------------------------------------------------------
  g.def('qbi.reitPtpIncome', { label: 'Qualified REIT dividends and PTP income', form: '8995-A', cite: 'Form 8995-A line 28 / Form 8995 line 6', formula: 'Sec. 199A dividends (Form 1099-DIV box 5) + K-1 REIT dividends and PTP income' },
    (g) => sum((f.dividends ?? []).map((d) => g.in(`dividends[${d.id}].sec199A`, `Sec. 199A dividends: ${d.payer}`)))
      .plus(sum(c.externals.map((e) => g.in(`entities[${e.id}].k1.reitDividends`, `${e.name} K-1: REIT dividends`).plus(g.in(`entities[${e.id}].k1.ptpIncome`, `${e.name} K-1: PTP income`))))));
  g.def('qbi.reitPtpNet', { label: 'REIT and PTP income after carryforward', form: '8995-A', cite: 'Form 8995-A line 30 / Form 8995 line 8', formula: 'REIT/PTP income − REIT/PTP loss carried in (not below zero)' },
    (g) => pos(g.v('qbi.reitPtpIncome').minus(c.attrSum(g, 'reitPtpLoss'))));
  g.def('qbi.reitPtpCarryforward', { label: 'REIT/PTP loss carried to next year', form: '8995-A', cite: 'Form 8995-A line 40 / Form 8995 line 17', formula: 'Loss carried in − REIT/PTP income, if positive' },
    (g) => pos(c.attrSum(g, 'reitPtpLoss').minus(g.v('qbi.reitPtpIncome'))));
  g.def('qbi.reitPtpComponent', { label: 'REIT and PTP component', form: '8995-A', cite: 'Form 8995-A line 31 / Form 8995 line 9', formula: 'REIT and PTP income after carryforward × 20%' },
    (g) => g.v('qbi.reitPtpNet').times('0.20'));

  // ---- Overall income limit ------------------------------------------------------------------------------
  g.def('qbi.beforeIncomeLimit', { label: 'QBI deduction before the income limit', form: '8995-A', cite: 'Form 8995-A line 32 / Form 8995 line 10', formula: 'QBI component + REIT and PTP component' },
    (g) => g.v('qbi.componentTotal').plus(g.v('qbi.reitPtpComponent')));
  g.def('qbi.netCapitalGain', { label: 'Net capital gain plus qualified dividends', form: '8995-A', cite: 'Form 8995-A line 34 / Form 8995 line 12; Treas. Reg. 1.199A-1(b)(3)', formula: 'Qualified dividends + the smaller of net long-term gain and overall net gain (only when both are gains)' },
    (g) => g.v('f1040.qualifiedDividends').plus(g.v('schD.netCapitalGain')));
  g.def('qbi.incomeLimit', {
    label: 'QBI income limit (the overall cap)', form: '8995-A', cite: 'Form 8995-A lines 35–36 / Form 8995 lines 13–14; IRC 199A(a)(2)',
    formula: '20% × (taxable income before the QBI deduction − net capital gain), not below zero',
  }, (g) => pos(g.v('qbi.tiBefore').minus(g.v('qbi.netCapitalGain'))).times('0.20'));
  g.def('qbi.beforeMinimum', { label: 'QBI deduction before the minimum deduction', form: '8995-A', cite: 'Form 8995-A line 37 (2026 draft line 39) / Form 8995 line 15', formula: 'Smaller of the deduction before the income limit and the income limit' },
    (g) => min(g.v('qbi.beforeIncomeLimit'), g.v('qbi.incomeLimit')));

  // ---- Step 8: 2026 minimum deduction for active QBI -----------------------------------------------------
  g.def('qbi.activeQbi', {
    label: 'QBI from businesses the taxpayer materially participates in', form: '8995-A', cite: 'IRC 199A(i)(2) as added by P.L. 119-21; 2026 draft Form 8995 line 16 instructions',
    formula: 'Current-year QBI of qualified businesses with material participation, before the carryforward. Passive activities and (by default) rentals are excluded; a specified service business counts at its applicable percentage.',
  }, (g) => sum(eligible.filter((e) => {
    if (isPassive(c, e)) return false;
    if (e.kind === 'rental') return f.positions?.rentalCountsAsActiveQbi === true;
    if (e.kind === 'externalK1') return e.passive === false;
    return true;
  }).map((e) => (e.sstb ? g.v(`qbiE[${e.id}].qbi`).times(g.v('qbi.sstbApplicablePct')) : g.v(`qbiE[${e.id}].qbi`)))));
  g.def('qbi.minimum', {
    label: 'Minimum deduction for active QBI', form: '8995-A', cite: 'IRC 199A(i)(1) as added by P.L. 119-21; 2026 draft Form 8995 line 16 / Form 8995-A line 40',
    formula: 'From 2026: the minimum amount ($400 for 2026) when active QBI is at least the floor ($1,000 for 2026). Zero for 2025.',
  }, (g) => {
    if (!g.lawHas('qbi.minDeduction')) return ZERO;
    return g.v('qbi.activeQbi').gte(g.lawv('qbi.minQbiForMinDeduction')) ? g.lawv('qbi.minDeduction') : ZERO;
  });
  g.def('qbi.deduction', {
    label: 'Qualified business income deduction', form: '1040', cite: 'Form 1040 line 13a (2025) / 13b (2026); Form 8995 line 15 (2026 draft line 17) / Form 8995-A line 39 (2026 draft line 41)',
    formula: 'Greater of the deduction after the income limit and the minimum deduction',
  }, (g) => max(g.v('qbi.beforeMinimum'), g.v('qbi.minimum')));
  g.def('qbi.usesForm8995A', { label: 'Form 8995-A required (1 = yes)', unit: 'flag', form: '8995-A', cite: 'Form 8995 instructions, "Who Can Use Form 8995"', formula: 'Yes when taxable income before QBI is above the threshold, or the taxpayer is a cooperative patron' },
    (g) => (g.v('qbi.tiBefore').gt(g.v('qbi.threshold')) || c.entities.some((e) => e.patron) ? D(1) : ZERO));
}
