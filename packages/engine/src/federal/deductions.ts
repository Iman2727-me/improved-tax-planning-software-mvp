/**
 * Deductions: standard deduction, Schedule A (with the SALT cap phase-down and, from 2026, the
 * 0.5% charitable floor and the sec. 68 overall limitation), Schedule 1-A (senior deduction),
 * the net operating loss deduction, and taxable income.
 */
import { D, Decimal, ZERO, max, min, pos, sum } from '../decimal.ts';
import type { Graph } from '../graph.ts';
import type { Ctx } from './ctx.ts';
import { isPassive } from './entities.ts';

/** Start of the top (37%) bracket: the upper limit of the bracket below it. */
export function topBracketStart(g: Graph, c: Ctx): Decimal {
  const rows = g.lawTable<Array<[number | null, string]>>(`brackets.${c.fs}`);
  const below = rows[rows.length - 2];
  return D(below?.[0] ?? 0);
}

export function defineDeductions(g: Graph, c: Ctx): void {
  const f = c.facts;
  const married = c.fs === 'mfj' || c.fs === 'mfs';

  // ---- Standard deduction -----------------------------------------------------------------------
  g.def('std.basic', { label: 'Standard deduction, basic amount', form: '1040', cite: 'Form 1040 line 12e; IRC 63(c)(2)', formula: 'Amount for the filing status' },
    (g) => g.lawv(`stdDeduction.${c.fs}`));
  g.def('std.additional', { label: 'Additional standard deduction for age 65 or blindness', form: '1040', cite: 'IRC 63(f); Standard Deduction Chart for People Born Before January 2, 1961, or Blind', formula: 'Per-box amount × number of boxes checked (age 65 or older, blind) for the taxpayer and spouse' },
    (g) => {
      const boxes = c.filers.reduce((n, p) => n + (c.age(p) >= 65 ? 1 : 0) + (p.blind ? 1 : 0), 0);
      return boxes === 0 ? ZERO : g.lawv(`stdAdditional.${married ? 'married' : 'unmarried'}`).times(boxes);
    });
  g.def('std.total', { label: 'Standard deduction', form: '1040', cite: 'Form 1040 line 12e', formula: 'Basic amount + additional amounts' },
    (g) => g.v('std.basic').plus(g.v('std.additional')));

  // ---- Schedule A -------------------------------------------------------------------------------
  g.def('schA.medical', { label: 'Medical and dental expenses deductible', form: 'Schedule A', cite: 'Schedule A lines 1–4; IRC 213(a)', formula: 'Medical expenses − 7.5% of AGI (not below zero)' },
    (g) => pos(g.in('itemized.medical', 'Medical and dental expenses').minus(g.v('f1040.agi').times(g.lawv('itemized.medicalFloorPct')))));
  g.def('schA.stateIncomeTax', { label: 'State and local income taxes paid', form: 'Schedule A', cite: 'Schedule A line 5a', formula: 'State withholding (W-2s, officer W-2s, retirement payers) + state estimated payments + other state income tax paid during the year' },
    (g) => sum((f.w2s ?? []).map((w) => g.in(`w2s[${w.id}].stateWithholding`, `State withholding: ${w.employer}`)))
      .plus(sum(c.scorps.flatMap((e) => e.officers.map((o) => g.in(`entities[${e.id}].officers[${o.id}].stateWithholding`, `${e.name}: state withholding on officer salary`)))))
      .plus(sum((f.retirement?.distributions ?? []).map((d) => g.in(`retirement.distributions[${d.id}].stateWithholding`, 'State withholding on retirement distribution'))))
      .plus(sum(Object.entries(f.payments?.stateEstimates ?? {}).flatMap(([st, qs]) => qs.map((_, i) => g.in(`payments.stateEstimates.${st}.${i}`, `${st} estimated payment Q${i + 1}`)))))
      .plus(g.in('itemized.stateIncomeTaxOther', 'Other state income tax paid during the year')));
  g.def('schA.saltBeforeCap', { label: 'State and local taxes before the cap', form: 'Schedule A', cite: 'Schedule A line 5d', formula: 'State income tax + real estate tax + personal property tax' },
    (g) => g.v('schA.stateIncomeTax').plus(g.in('itemized.realEstateTax', 'Real estate taxes')).plus(g.in('itemized.personalPropertyTax', 'Personal property taxes')));
  g.def('schA.saltCap', {
    label: 'State and local tax deduction cap', form: 'Schedule A', cite: 'IRC 164(b)(6)–(7) as amended by P.L. 119-21; State and Local Tax Deduction Worksheet',
    formula: 'The cap for the year, reduced by the phase-down rate times modified AGI over the threshold, but not below the floor (halved for married filing separately)',
  }, (g) => {
    // IRS worksheet order: full cap − rate × (MAGI over the threshold, halved threshold if MFS), floor, then halve if MFS.
    const over = pos(g.v('f1040.agi').minus(g.lawv(c.fs === 'mfs' ? 'salt.phaseDownMagiStartMfs' : 'salt.phaseDownMagiStart')));
    const full = max(g.lawv('salt.floor'), g.lawv('salt.cap').minus(over.times(g.lawv('salt.phaseDownRate'))));
    return c.fs === 'mfs' ? full.div(2) : full;
  });
  g.def('schA.salt', { label: 'State and local taxes deductible', form: 'Schedule A', cite: 'Schedule A lines 5e and 7', formula: 'Smaller of taxes paid and the cap' },
    (g) => min(g.v('schA.saltBeforeCap'), g.v('schA.saltCap')));
  g.def('schA.interest', { label: 'Interest deductible', form: 'Schedule A', cite: 'Schedule A line 10', formula: 'Home mortgage interest + investment interest, as entered' },
    (g) => g.in('itemized.mortgageInterest', 'Home mortgage interest').plus(g.in('itemized.investmentInterest', 'Investment interest')));

  g.def('schA.charityAvailable', { label: 'Charitable gifts available to deduct', form: 'Schedule A', cite: 'Schedule A lines 11–13; IRC 170', formula: 'Cash gifts + non-cash gifts + gifts passed through on K-1s + carryover from earlier years' },
    (g) => g.in('itemized.charityCash', 'Charitable gifts: cash').plus(g.in('itemized.charityNonCash', 'Charitable gifts: non-cash'))
      .plus(sum(c.entities.map((e) => g.v(`act[${e.id}].charitable`)))).plus(c.attrSum(g, 'charitable')));
  g.def('schA.charityLimit', { label: 'Charitable deduction AGI limit', form: 'Schedule A', cite: 'IRC 170(b)(1)(G), (b)(1)(C); Pub. 526', formula: 'Cash gifts up to 60% of AGI; non-cash (capital gain property) up to 30% of AGI; total not over 60% of AGI' },
    (g) => {
      const agi = pos(g.v('f1040.agi'));
      const nonCash = min(g.in('itemized.charityNonCash', 'Charitable gifts: non-cash'), agi.times('0.30'));
      const cashAvail = g.v('schA.charityAvailable').minus(g.in('itemized.charityNonCash', 'Charitable gifts: non-cash'));
      const cash = min(cashAvail, pos(agi.times(g.lawv('itemized.cashCharityAgiLimitPct')).minus(nonCash)));
      return nonCash.plus(cash);
    });
  g.def('schA.charityFloor', { label: 'Charitable deduction floor', form: 'Schedule A', cite: 'IRC 170(b)(1)(I) as added by P.L. 119-21 (tax years after 2025)', formula: '0.5% of AGI is not deductible, starting in 2026. Zero for 2025.' },
    (g) => (g.lawHas('itemized.charitableFloorPctAgi') ? pos(g.v('f1040.agi')).times(g.lawv('itemized.charitableFloorPctAgi')) : ZERO));
  g.def('schA.charity', { label: 'Gifts to charity deductible', form: 'Schedule A', cite: 'Schedule A line 14', formula: 'Gifts within the AGI limit − the 0.5% floor (not below zero)' },
    (g) => pos(g.v('schA.charityLimit').minus(g.v('schA.charityFloor'))));
  g.def('schA.charityCarryforward', { label: 'Charitable gifts carried to next year', form: 'Schedule A', cite: 'IRC 170(d)(1); Pub. 526', formula: 'Gifts available − gifts within the AGI limit (the carryover applies whether or not the taxpayer itemizes)' },
    (g) => pos(g.v('schA.charityAvailable').minus(g.v('schA.charityLimit'))));

  g.def('schA.totalBeforeLimit', { label: 'Itemized deductions before the overall limit', form: 'Schedule A', cite: 'Schedule A lines 4, 7, 10, 14, 15, 16', formula: 'Medical + taxes + interest + charity + other' },
    (g) => g.v('schA.medical').plus(g.v('schA.salt')).plus(g.v('schA.interest')).plus(g.v('schA.charity')).plus(g.in('itemized.other', 'Other itemized deductions')));
  g.def('schA.overallLimit', {
    label: 'Overall limit on itemized deductions (top bracket)', form: 'Schedule A', cite: 'IRC 68 as amended by P.L. 119-21 (tax years after 2025)',
    formula: '2/37 of the smaller of (a) itemized deductions or (b) taxable income before this limit plus itemized deductions, over the start of the 37% bracket. Zero for 2025.',
  }, (g) => {
    if (!g.lawHas('itemized.sec68Numerator')) return ZERO;
    const start = topBracketStart(g, c);
    if (g.v('f1040.agi').lte(start)) return ZERO;
    const item = g.v('schA.totalBeforeLimit');
    // Taxable income without regard to sec. 68, plus itemized deductions = AGI − other below-the-line deductions.
    const base = g.v('f1040.agi').minus(g.v('sch1A.total')).minus(g.v('qbi.deduction'));
    return min(item, pos(base.minus(start))).times(g.lawv('itemized.sec68Numerator')).div(g.lawv('itemized.sec68Denominator'));
  });
  g.def('schA.total', { label: 'Total itemized deductions', form: 'Schedule A', cite: 'Schedule A line 17 (2025) / line 18 (2026)', formula: 'Itemized deductions − overall limit' },
    (g) => g.v('schA.totalBeforeLimit').minus(g.v('schA.overallLimit')));

  g.def('ded.itemizing', {
    label: 'Itemizing deductions (1 = yes)', unit: 'flag', form: '1040', cite: 'Form 1040 line 12e; IRC 63(e)',
    formula: 'Yes when total itemized deductions exceed the standard deduction, unless the preparer elected otherwise',
  }, (g) => {
    const el = f.itemized?.election ?? 'auto';
    if (el === 'itemize') return D(1);
    if (el === 'standard') return ZERO;
    const std = g.v('std.total');
    // From 2026 the overall limit depends on the QBI deduction, which depends on this choice:
    // compare using a first pass that assumes itemizing.
    const itemized = g.lawHas('itemized.sec68Numerator') && g.v('f1040.agi').gt(topBracketStart(g, c))
      ? g.withAssumed({ 'ded.itemizing': '1' }, 'schA.total')
      : g.v('schA.totalBeforeLimit');
    return itemized.gt(std) ? D(1) : ZERO;
  });
  g.def('f1040.standardOrItemized', { label: 'Standard deduction or itemized deductions', form: '1040', cite: 'Form 1040 line 12e', formula: 'Itemized deductions if itemizing, otherwise the standard deduction' },
    (g) => (g.v('ded.itemizing').gt(0) ? g.v('schA.total') : g.v('std.total')));
  g.def('f1040.nonItemizerCharity', { label: 'Charitable deduction for non-itemizers', form: '1040', cite: 'Form 1040 line 12f (2026); IRC 170(p) as amended by P.L. 119-21', formula: 'From 2026, cash gifts up to the limit when taking the standard deduction. Zero for 2025.' },
    (g) => {
      if (!g.lawHas(`itemized.nonItemizerCharitable.${c.mfjOrOther}`) || g.v('ded.itemizing').gt(0)) return ZERO;
      return min(g.in('itemized.charityCash', 'Charitable gifts: cash'), g.lawv(`itemized.nonItemizerCharitable.${c.mfjOrOther}`));
    });

  // ---- Schedule 1-A: senior deduction -------------------------------------------------------------
  g.def('sch1A.senior', {
    label: 'Enhanced deduction for seniors', form: 'Schedule 1-A', cite: 'Schedule 1-A Part V; IRC 151(d)(5)(C) as added by P.L. 119-21',
    formula: 'For each taxpayer or spouse age 65 or older: the deduction amount − the phase-out rate × modified AGI over the threshold (not below zero). Not allowed when married filing separately.',
  }, (g) => {
    if (!g.lawHas('seniorDeduction.amount') || c.fs === 'mfs') return ZERO;
    const n = c.filers.filter((p) => c.age(p) >= 65).length;
    if (n === 0) return ZERO;
    const start = g.lawv(c.fs === 'mfj' ? 'seniorDeduction.phaseoutStartMfj' : 'seniorDeduction.phaseoutStartOther');
    const each = pos(g.lawv('seniorDeduction.amount').minus(pos(g.v('f1040.agi').minus(start)).times(g.lawv('seniorDeduction.phaseoutRate'))));
    return each.times(n);
  });
  g.def('sch1A.total', { label: 'Additional deductions from Schedule 1-A', form: 'Schedule 1-A', cite: 'Form 1040 line 13b (2025) / line 13a (2026)', formula: 'Senior deduction (tips, overtime and car loan interest deductions are not modeled)' },
    (g) => g.v('sch1A.senior'));

  // ---- Net operating loss -------------------------------------------------------------------------
  g.def('nol.available', { label: 'Net operating loss carried in', form: '1040', cite: 'IRC 172(b)(1)(A); Form 172', formula: 'Opening balances from the attributes ledger' },
    (g) => c.attrSum(g, 'nol'));
  g.def('nol.deduction', {
    label: 'Net operating loss deduction', form: 'Schedule 1', cite: 'Schedule 1 line 8a; IRC 172(a)(2)',
    formula: 'Smaller of the NOL carried in and 80% of taxable income figured without the NOL deduction and without the QBI deduction',
  }, (g) => {
    const avail = g.v('nol.available');
    if (avail.lte(0)) return ZERO;
    const tiWithout = g.withAssumed({ 'nol.deduction': '0' }, 'qbi.tiBefore');
    return min(avail, pos(tiWithout).times(g.lawv('nol.limitPct')));
  });

  // ---- Excess business loss -----------------------------------------------------------------------
  g.def('ebl.netBusiness', { label: 'Net income or loss from all trades or businesses', form: '461', cite: 'Form 461 lines 9–12; IRC 461(l)(3)', formula: 'Business income and losses allowed after the passive limits + guaranteed payments (wages are not included)' },
    (g) => sum(c.entities.map((e) => g.v(`act[${e.id}].taxable`).plus(g.v(`act[${e.id}].guaranteed`)))).plus(min(g.v('f4797.net1231'), 0)));
  g.def('ebl.disallowed', { label: 'Excess business loss disallowed', form: '461', cite: 'Form 461 line 16; IRC 461(l)(1)(B)', formula: 'Net business loss over the threshold. Added back to income this year and carried forward as a net operating loss.' },
    (g) => pos(g.v('ebl.netBusiness').neg().minus(g.lawv(`excessBusinessLoss.${c.mfjOrOther}`))));

  // ---- Taxable income -----------------------------------------------------------------------------
  g.def('qbi.tiBefore', {
    label: 'Taxable income before the QBI deduction', form: '8995-A', cite: 'Form 8995 line 11 / Form 8995-A line 33; IRC 199A(e)(1)',
    formula: 'AGI − standard or itemized deductions − Schedule 1-A deductions − non-itemizer charity. From 2026, itemized deductions are taken before the sec. 68 overall limit.',
  }, (g) => g.v('f1040.agi')
    .minus(g.v('ded.itemizing').gt(0) ? g.v('schA.totalBeforeLimit') : g.v('std.total'))
    .minus(g.v('f1040.nonItemizerCharity')).minus(g.v('sch1A.total')));
  g.def('f1040.deductions', { label: 'Total deductions', form: '1040', cite: 'Form 1040 line 14', formula: 'Standard or itemized + non-itemizer charity + Schedule 1-A deductions + QBI deduction' },
    (g) => g.v('f1040.standardOrItemized').plus(g.v('f1040.nonItemizerCharity')).plus(g.v('sch1A.total')).plus(g.v('qbi.deduction')));
  g.def('f1040.taxableIncome', { label: 'Taxable income', form: '1040', cite: 'Form 1040 line 15', formula: 'AGI − total deductions (not below zero)' },
    (g) => pos(g.v('f1040.agi').minus(g.v('f1040.deductions'))));

  g.def('nol.generated', {
    label: 'Net operating loss created this year', form: '172', cite: 'Form 172 Part I; IRC 172(c), (d)',
    formula: 'The loss for the year, after adding back: the NOL deduction, the capital loss deduction, the QBI deduction, and personal (non-business) deductions that exceed non-business income',
  }, (g) => {
    const tiBefore = g.v('qbi.tiBefore'); // may be negative; already excludes the QBI deduction
    if (tiBefore.gte(0)) return ZERO;
    const capLossAddback = pos(g.v('f1040.capitalGain').neg());
    const nonBizDeductions = (g.v('ded.itemizing').gt(0) ? g.v('schA.totalBeforeLimit') : g.v('std.total')).plus(g.v('sch1A.total')).plus(g.v('f1040.nonItemizerCharity'))
      .plus(g.v('sch1.hsa')).plus(g.v('sch1.iraDeduction')).plus(g.v('sch1.otherAdjustments'));
    const nonBizIncome = g.v('f1040.taxableInterest').plus(g.v('f1040.ordinaryDividends')).plus(pos(g.v('f1040.capitalGain')))
      .plus(g.v('f1040.iraTaxable')).plus(g.v('f1040.pensionsTaxable')).plus(g.v('f1040.ssTaxable'))
      .plus(sum((f.otherIncome ?? []).map((o) => g.in(`otherIncome[${o.id}].amount`, `Other income: ${o.description}`))));
    const excessNonBiz = pos(nonBizDeductions.minus(nonBizIncome));
    return pos(tiBefore.plus(g.v('nol.deduction')).plus(capLossAddback).plus(excessNonBiz).neg());
  });
  g.def('nol.carryforward', { label: 'Net operating loss carried to next year', form: '172', cite: 'IRC 172(b)(1)(A)(ii), 461(l)(2)', formula: 'NOL carried in − NOL deduction + NOL created this year + excess business loss disallowed' },
    (g) => g.v('nol.available').minus(g.v('nol.deduction')).plus(g.v('nol.generated')).plus(g.v('ebl.disallowed')));
  // Note: with the excess added back to income above, nol.generated no longer contains it; the two do not overlap.
}
export { isPassive };
